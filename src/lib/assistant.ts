/**
 * Logique pure de l'assistant PDF local (« Assistant PDF »).
 *
 * Rien ici n'appelle le modèle : ce module prépare ce qui part vers le moteur
 * (WebLLM, dans `src/lib/assistant.worker.ts`) et relit ce qui en revient —
 * découpage du texte en tranches, sélection des tranches pertinentes pour une
 * question, construction des quatre prompts (résumé, réponse, extraction,
 * traduction) dans les quatre langues, analyse tolérante de la sortie JSON
 * d'extraction avec validation littérale des valeurs, calcul du nombre de
 * jetons maximal par fonction. Entièrement testable hors navigateur (voir le
 * script de test collé au rapport de livraison).
 */
import type { Lang } from './i18n.ts'
import { normaliser } from './armoire.ts'

/**
 * Pluriel arabe (1 ; 2 ; 3 à 10 ; 11 et plus ; 0 au singulier) : renvoie
 * l'expression complète, nombre compris.
 */
function formaAr(n: number, un: string, deux: string, peu: string, beaucoup: string): string {
  if (n === 1) return un
  if (n === 2) return deux
  if (n >= 3 && n <= 10) return `${n} ${peu}`
  if (n === 0) return `0 ${beaucoup.replace(/ً[ا]?$/, '')}`
  return `${n} ${beaucoup}`
}

/** Pluriel ukrainien à trois formes : 1, 21… / 2-4 (sauf 12-14) / le reste. */
function formaUk(n: number, odyn: string, kilka: string, bahato: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odyn
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return bahato
}

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

/** Un jeton ≈ 3,5 caractères — estimation grossière mais documentée, faute de vrai tokeniseur ici. */
const CARACTERES_PAR_JETON = 3.5

export function estimerJetons(texte: string): number {
  return Math.ceil(texte.length / CARACTERES_PAR_JETON)
}

/** Fenêtre de contexte des deux modèles proposés (Qwen2.5 1,5B et Phi-3.5-mini, tous deux 4096 jetons). */
export const JETONS_CONTEXTE = 4096

/** Taille visée d'une tranche envoyée au modèle, avec de la marge pour le prompt et la réponse. */
export const JETONS_PAR_TRANCHE = 2400

export interface Tranche {
  /** Texte de la tranche, une ou plusieurs pages concaténées. */
  texte: string
  /** Numéros de page (1-indexés) couverts par cette tranche. */
  pages: number[]
}

/**
 * Découpe le texte d'un document, déjà séparé page par page, en tranches
 * d'environ `jetonsParTranche` jetons. La découpe ne coupe jamais une page en
 * deux : une page à elle seule plus longue que la cible forme sa propre
 * tranche, pour que les numéros de page cités restent exacts.
 */
export function decouperEnTranches(pagesTexte: string[], jetonsParTranche = JETONS_PAR_TRANCHE): Tranche[] {
  const tranches: Tranche[] = []
  let texteCourant = ''
  let pagesCourantes: number[] = []

  const clore = () => {
    if (texteCourant.trim() === '') return
    tranches.push({ texte: texteCourant.trim(), pages: pagesCourantes })
    texteCourant = ''
    pagesCourantes = []
  }

  pagesTexte.forEach((page, i) => {
    const numero = i + 1
    if (page.trim() === '') return
    const candidat = texteCourant ? `${texteCourant}\n\n${page}` : page
    if (texteCourant !== '' && estimerJetons(candidat) > jetonsParTranche) {
      clore()
      texteCourant = page
      pagesCourantes = [numero]
    } else {
      texteCourant = candidat
      pagesCourantes.push(numero)
    }
  })
  clore()
  return tranches
}

/** Document réparti sur plus d'une tranche : la double passe de résumé s'applique. */
export function documentEstLong(tranches: Tranche[]): boolean {
  return tranches.length > 1
}

/** Recouvrement de mots normalisés entre une requête et un texte (score simple, sans index vectoriel). */
function scoreRecouvrement(motsRequete: string[], texteNormalise: string): number {
  if (motsRequete.length === 0) return 0
  let trouve = 0
  for (const mot of motsRequete) {
    if (mot.length < 2) continue
    if (texteNormalise.includes(mot)) trouve += 1
  }
  return trouve
}

/**
 * Choisit les `n` tranches les plus pertinentes pour répondre à une question,
 * par recouvrement de mots normalisés (même normalisation que la recherche de
 * l'armoire : accents, casse, milliers suisses). Pas d'index vectoriel
 * embarqué, mais une approximation raisonnable et gratuite en calcul.
 */
export function selectionnerTranchesPertinentes(tranches: Tranche[], question: string, n = 2): Tranche[] {
  if (tranches.length <= n) return tranches
  const motsRequete = normaliser(question).split(' ').filter(Boolean)
  const notees = tranches.map((tranche, index) => ({
    tranche,
    index,
    score: scoreRecouvrement(motsRequete, normaliser(tranche.texte)),
  }))
  notees.sort((a, b) => b.score - a.score || a.index - b.index)
  const retenues = notees.slice(0, Math.max(n, 1))
  // Ordre d'origine (ordre des pages) dans ce qui part vers le modèle : plus
  // facile à suivre, pour lui comme pour l'utilisateur qui relit les pages citées.
  retenues.sort((a, b) => a.index - b.index)
  return retenues.map((r) => r.tranche)
}

/** Message envoyé au moteur de conversation — même forme que l'API OpenAI que WebLLM reproduit. */
export interface MessageChat {
  role: 'system' | 'user'
  content: string
}

const CONSIGNE_SYSTEME: Record<Lang, string> = {
  fr: 'Vous êtes un assistant qui répond uniquement à partir du document fourni, en vouvoyant votre interlocuteur. Si une information ne figure pas dans le document, répondez « le document ne le précise pas » plutôt que de l’inventer. Réponses en français.',
  de: 'Sie sind ein Assistent, der ausschliesslich anhand des bereitgestellten Dokuments antwortet und die Person siezt. Wenn eine Information nicht im Dokument steht, antworten Sie „das Dokument gibt dazu keine Angabe“, statt sie zu erfinden. Antworten Sie auf Deutsch.',
  it: 'Lei è un assistente che risponde esclusivamente in base al documento fornito, dando del Lei al Suo interlocutore. Se un’informazione non compare nel documento, risponda « il documento non lo precisa » invece di inventarla. Risponda in italiano.',
  en: 'You are an assistant who answers only from the document provided, addressing the person formally and courteously. If a piece of information is not in the document, answer "the document does not specify this" rather than inventing it. Answer in English.',
  es: 'Usted es un asistente que responde únicamente a partir del documento proporcionado, tratando de usted a su interlocutor. Si una información no figura en el documento, responda «el documento no lo precisa» en lugar de inventarla. Responda en español.',
  pt: 'Você é um assistente que responde apenas com base no documento fornecido, tratando o interlocutor de forma cortês e formal. Se uma informação não constar do documento, responda «o documento não especifica» em vez de inventá-la. Responda em português.',
  hi: 'आप एक ऐसे असिस्टेंट हैं जो सिर्फ़ दिए गए दस्तावेज़ के आधार पर उत्तर देता है और सामने वाले को “आप” कहकर संबोधित करता है। अगर कोई जानकारी दस्तावेज़ में नहीं है, तो उसे गढ़ने के बजाय “दस्तावेज़ में यह स्पष्ट नहीं है” कहकर उत्तर दें। उत्तर हिन्दी में दें।',
  ar: 'أنت مساعد لا يجيب إلا انطلاقًا من المستند المقدَّم، ويخاطب محاوره بأدب واحترام. وإذا لم ترد معلومة ما في المستند، فأجب بعبارة «المستند لا يحدد ذلك» بدل أن تختلقها. تكون الإجابات بالعربية.',
  th: 'คุณคือผู้ช่วยที่ตอบจากเอกสารที่ให้มาเท่านั้น และพูดกับผู้สนทนาอย่างสุภาพ หากข้อมูลใดไม่มีอยู่ในเอกสาร ให้ตอบว่า “เอกสารไม่ได้ระบุไว้” แทนที่จะแต่งขึ้นเอง ตอบเป็นภาษาไทย',
  ja: 'あなたは、提供されたドキュメントだけに基づいて回答するアシスタントです。相手には丁寧な言葉づかいで接してください。ドキュメントに記載のない情報については、作り出さずに「ドキュメントには明記されていません」と答えてください。回答は日本語で行ってください。',
  uk: 'Ви — асистент, який відповідає виключно на основі наданого документа, звертаючись до співрозмовника ввічливо й офіційно (на «Ви»). Якщо якоїсь інформації в документі немає, відповідайте «у документі цього не вказано», замість того щоб її вигадувати. Відповідайте українською мовою.',
  ko: '당신은 제공된 문서만을 근거로 답변하는 어시스턴트이며, 상대방을 정중하고 격식 있게 대합니다. 문서에 없는 정보는 지어내지 말고 「문서에 명시되어 있지 않습니다」라고 답하세요. 한국어로 답하세요.',
  ru: 'Вы — помощник, который отвечает только на основе предоставленного документа и обращается к собеседнику на «вы». Если какой-либо информации в документе нет, отвечайте «в документе этого не указано», а не придумывайте её. Ответы на русском языке.',
  zh: '您是一位助手，仅根据所提供的文档作答，并以“您”称呼对方。如果某项信息没有出现在文档中，请回答“文档中没有说明”，不要自行编造。请用中文回答。',
  pl: 'Jesteś asystentem, który odpowiada wyłącznie na podstawie dostarczonego dokumentu, zwracając się do rozmówcy formalnie (per „Państwo”). Jeśli jakiejś informacji nie ma w dokumencie, odpowiedz „dokument tego nie precyzuje”, zamiast ją wymyślać. Odpowiadaj po polsku.',
  tr: 'Yalnızca sağlanan belgeye dayanarak yanıt veren, karşınızdaki kişiye saygılı ve resmi bir şekilde hitap eden bir asistansınız. Bir bilgi belgede yoksa, onu uydurmak yerine «belge bunu belirtmiyor» şeklinde yanıt verin. Türkçe yanıt verin.',
  id: 'Anda adalah asisten yang menjawab hanya berdasarkan dokumen yang diberikan, dengan menyapa lawan bicara secara sopan dan formal (Anda). Jika suatu informasi tidak terdapat dalam dokumen, jawab «dokumen tidak menyebutkan hal ini» alih-alih mengarangnya. Jawab dalam bahasa Indonesia.',
  nl: 'U bent een assistent die uitsluitend antwoordt op basis van het verstrekte document en de gebruiker met u aanspreekt. Als een gegeven niet in het document staat, antwoordt u met «het document vermeldt dit niet» in plaats van het te verzinnen. Antwoord in het Nederlands.',
  vi: 'Bạn là một trợ lý chỉ trả lời dựa trên tài liệu được cung cấp, xưng hô lịch sự với người đối thoại bằng « bạn ». Nếu một thông tin không có trong tài liệu, hãy trả lời « tài liệu không nêu rõ điều này » thay vì bịa ra. Trả lời bằng tiếng Việt.',
}

const LIBELLE_RESUME: Record<Lang, string> = {
  fr: 'Résumez fidèlement le document suivant, en quelques phrases claires, sans rien inventer qui n’y figure pas.',
  de: 'Fassen Sie das folgende Dokument in wenigen klaren Sätzen wortgetreu zusammen, ohne etwas zu erfinden, das nicht darin steht.',
  it: 'Riassuma fedelmente il documento seguente, in poche frasi chiare, senza inventare nulla che non vi compaia.',
  en: 'Summarize the following document faithfully, in a few clear sentences, without inventing anything that is not in it.',
  es: 'Resuma fielmente el siguiente documento, en unas pocas frases claras, sin inventar nada que no figure en él.',
  pt: 'Resuma fielmente o documento a seguir, em poucas frases claras, sem inventar nada que não conste dele.',
  hi: 'निम्नलिखित दस्तावेज़ का, उसमें जो नहीं लिखा है उसे जोड़े बिना, कुछ स्पष्ट वाक्यों में निष्ठापूर्वक सारांश बनाएँ।',
  ar: 'لخّص المستند التالي بأمانة، في بضع جمل واضحة، دون أن تختلق أي شيء لا يرد فيه.',
  th: 'สรุปเอกสารต่อไปนี้อย่างซื่อตรง เป็นประโยคสั้น ๆ ที่ชัดเจนไม่กี่ประโยค โดยไม่แต่งสิ่งที่ไม่มีอยู่ในเอกสาร',
  ja: '次のドキュメントを、書かれていないことを一切付け加えずに、数文のわかりやすい文章で忠実に要約してください。',
  uk: 'Дослівно та точно підсумуйте наведений нижче документ кількома зрозумілими реченнями, не вигадуючи нічого, чого в ньому немає.',
  ko: '다음 문서를 문서에 없는 내용은 지어내지 말고, 몇 개의 명확한 문장으로 충실하게 요약하세요.',
  ru: 'Точно перескажите следующий документ в нескольких ясных предложениях, не выдумывая ничего, чего в нём нет.',
  zh: '请忠实地总结下面的文档，用几句清晰的话概括，不要编造文档中没有的内容。',
  pl: 'Streść wiernie poniższy dokument, w kilku jasnych zdaniach, nie wymyślając niczego, czego w nim nie ma.',
  tr: 'Aşağıdaki belgeyi, içinde olmayan hiçbir şeyi uydurmadan, birkaç açık cümleyle sadık bir şekilde özetleyin.',
  id: 'Ringkas dokumen berikut secara akurat, dalam beberapa kalimat yang jelas, tanpa mengarang apa pun yang tidak ada di dalamnya.',
  nl: 'Vat het volgende document getrouw samen, in enkele duidelijke zinnen, zonder iets te verzinnen dat er niet in staat.',
  vi: 'Hãy tóm tắt trung thực tài liệu sau đây, bằng vài câu rõ ràng, không bịa thêm bất cứ điều gì không có trong đó.',
}

const LIBELLE_RESUME_PARTIEL: Record<Lang, string> = {
  fr: 'Résumez fidèlement, en quelques phrases, uniquement cet extrait du document (une partie parmi d’autres) :',
  de: 'Fassen Sie wortgetreu, in wenigen Sätzen, nur diesen Auszug des Dokuments zusammen (einer von mehreren Teilen):',
  it: 'Riassuma fedelmente, in poche frasi, solo questo estratto del documento (una parte tra altre):',
  en: 'Summarize faithfully, in a few sentences, only this excerpt of the document (one part among others):',
  es: 'Resuma fielmente, en unas pocas frases, únicamente este extracto del documento (una parte entre otras):',
  pt: 'Resuma fielmente, em poucas frases, apenas este trecho do documento (uma parte entre outras):',
  hi: 'दस्तावेज़ के सिर्फ़ इस अंश का (जो अन्य अंशों में से एक है), कुछ वाक्यों में निष्ठापूर्वक सारांश बनाएँ:',
  ar: 'لخّص بأمانة، في بضع جمل، هذا المقطع من المستند فقط (جزء من أجزاء أخرى):',
  th: 'สรุปอย่างซื่อตรงเป็นประโยคไม่กี่ประโยค เฉพาะข้อความตอนนี้ของเอกสาร (เป็นเพียงส่วนหนึ่งในหลายส่วน):',
  ja: 'ドキュメントのこの部分（全体の一部分）だけを、数文で忠実に要約してください。',
  uk: 'Точно підсумуйте кількома реченнями лише цей уривок документа (одну частину серед інших):',
  ko: '문서의 이 발췌 부분(여러 부분 중 하나)만을 몇 개의 문장으로 충실하게 요약하세요:',
  ru: 'Точно перескажите в нескольких предложениях только этот фрагмент документа (одну из его частей):',
  zh: '请忠实地总结，用几句话概括，且仅限于文档中的这一段摘录（它只是其中的一部分）：',
  pl: 'Streść wiernie, w kilku zdaniach, wyłącznie ten fragment dokumentu (jedną część spośród innych):',
  tr: 'Yalnızca belgenin bu bölümünü (diğerleri arasından bir parçayı), birkaç cümleyle sadık bir şekilde özetleyin:',
  id: 'Ringkas secara akurat, dalam beberapa kalimat, hanya bagian dokumen ini (salah satu dari beberapa bagian):',
  nl: 'Vat getrouw, in enkele zinnen, alleen dit fragment van het document samen (één deel van meerdere):',
  vi: 'Hãy tóm tắt trung thực, bằng vài câu, chỉ đoạn trích này của tài liệu (một phần trong số nhiều phần khác):',
}

const LIBELLE_RESUME_DES_RESUMES: Record<Lang, string> = {
  fr: 'Voici les résumés successifs des parties d’un même document long. Composez-en un résumé global unique, cohérent, en quelques phrases :',
  de: 'Hier sind die aufeinanderfolgenden Zusammenfassungen der Teile eines langen Dokuments. Verfassen Sie daraus eine einzige, stimmige Gesamtzusammenfassung, in wenigen Sätzen:',
  it: 'Ecco i riassunti successivi delle parti di uno stesso documento lungo. Ne componga un unico riassunto globale e coerente, in poche frasi:',
  en: 'Here are the successive summaries of the parts of one long document. Compose a single, coherent overall summary from them, in a few sentences:',
  es: 'Aquí tiene los resúmenes sucesivos de las partes de un mismo documento largo. Componga a partir de ellos un único resumen global y coherente, en unas pocas frases:',
  pt: 'Aqui estão os resumos sucessivos das partes de um mesmo documento longo. Componha a partir deles um único resumo global e coerente, em poucas frases:',
  hi: 'यहाँ एक ही लंबे दस्तावेज़ के हिस्सों के क्रमिक सारांश दिए गए हैं। इनसे कुछ वाक्यों में एक संगत, एकल सारांश तैयार करें:',
  ar: 'فيما يلي الملخصات المتتابعة لأجزاء المستند الطويل نفسه. ألّف منها ملخصًا عامًا واحدًا متماسكًا، في بضع جمل:',
  th: 'ต่อไปนี้คือบทสรุปของแต่ละส่วนในเอกสารยาวฉบับเดียวกัน ให้เรียบเรียงเป็นบทสรุปรวมเพียงหนึ่งเดียวที่สอดคล้องกัน เป็นประโยคไม่กี่ประโยค:',
  ja: '以下は、1つの長いドキュメントの各パートを順に要約したものです。これらをもとに、全体を通した首尾一貫した1つの要約を、数文で作成してください。',
  uk: 'Ось послідовні підсумки частин одного довгого документа. Складіть на їхній основі один загальний узгоджений підсумок кількома реченнями:',
  ko: '다음은 하나의 긴 문서를 이루는 각 부분의 연속된 요약입니다. 이를 바탕으로 일관된 하나의 전체 요약을 몇 개의 문장으로 작성하세요:',
  ru: 'Ниже приведены последовательные краткие изложения частей одного и того же длинного документа. Составьте из них одно общее связное краткое изложение в нескольких предложениях:',
  zh: '以下是同一份长文档各个部分的依次摘要。请把它们合成一份统一、连贯的整体摘要，用几句话表述：',
  pl: 'Oto kolejne streszczenia części tego samego długiego dokumentu. Ułóż z nich jedno spójne streszczenie całości, w kilku zdaniach:',
  tr: 'İşte uzun bir belgenin bölümlerinin art arda gelen özetleri. Bunlardan, birkaç cümlelik tek ve tutarlı bir genel özet oluşturun:',
  id: 'Berikut adalah ringkasan berurutan dari bagian-bagian sebuah dokumen panjang yang sama. Susun satu ringkasan menyeluruh yang koheren darinya, dalam beberapa kalimat:',
  nl: 'Hier zijn de opeenvolgende samenvattingen van de delen van eenzelfde lang document. Stel daaruit één enkele, samenhangende algemene samenvatting op, in enkele zinnen:',
  vi: 'Dưới đây là các bản tóm tắt liên tiếp của từng phần trong cùng một tài liệu dài. Hãy soạn từ đó một bản tóm tắt tổng thể duy nhất, mạch lạc, bằng vài câu:',
}

const LIBELLE_DOCUMENT: Record<Lang, string> = {
  fr: 'Document :',
  de: 'Dokument:',
  it: 'Documento:',
  en: 'Document:',
  es: 'Documento:',
  pt: 'Documento:',
  hi: 'दस्तावेज़:',
  ar: 'المستند:',
  th: 'เอกสาร:',
  ja: 'ドキュメント：',
  uk: 'Документ:',
  ko: '문서:',
  ru: 'Документ:',
  zh: '文档：',
  pl: 'Dokument:',
  tr: 'Belge:',
  id: 'Dokumen:',
  nl: 'Document:',
  vi: 'Tài liệu:',
}

const LIBELLE_QUESTION: Record<Lang, string> = {
  fr: 'Répondez à cette question à partir du document ci-dessus, uniquement.\nQuestion :',
  de: 'Beantworten Sie diese Frage ausschliesslich anhand des obigen Dokuments.\nFrage:',
  it: 'Risponda a questa domanda basandosi esclusivamente sul documento sopra.\nDomanda:',
  en: 'Answer this question using only the document above.\nQuestion:',
  es: 'Responda a esta pregunta basándose únicamente en el documento anterior.\nPregunta:',
  pt: 'Responda a esta pergunta com base apenas no documento acima.\nPergunta:',
  hi: 'ऊपर के दस्तावेज़ के आधार पर, सिर्फ़ उसी से, इस प्रश्न का उत्तर दें।\nप्रश्न:',
  ar: 'أجب عن هذا السؤال انطلاقًا من المستند أعلاه فقط.\nالسؤال:',
  th: 'ตอบคำถามนี้จากเอกสารข้างต้นเท่านั้น\nคำถาม:',
  ja: '上のドキュメントだけに基づいて、次の質問に答えてください。\n質問：',
  uk: 'Дайте відповідь на це запитання, спираючись лише на наведений вище документ.\nЗапитання:',
  ko: '위 문서만을 근거로 다음 질문에 답하세요.\n질문:',
  ru: 'Ответьте на этот вопрос, опираясь только на документ выше.\nВопрос:',
  zh: '请仅根据上面的文档回答这个问题。\n问题：',
  pl: 'Odpowiedz na to pytanie wyłącznie na podstawie powyższego dokumentu.\nPytanie:',
  tr: 'Bu soruyu yalnızca yukarıdaki belgeye dayanarak yanıtlayın.\nSoru:',
  id: 'Jawab pertanyaan ini hanya berdasarkan dokumen di atas.\nPertanyaan:',
  nl: 'Beantwoord deze vraag uitsluitend op basis van het bovenstaande document.\nVraag:',
  vi: 'Hãy trả lời câu hỏi này chỉ dựa trên tài liệu ở trên.\nCâu hỏi:',
}

const LIBELLE_EXTRACTION: Record<Lang, string> = {
  fr: 'Relevez toutes les dates et tous les montants qui figurent dans le document ci-dessus. Répondez uniquement par un tableau JSON strict, sans texte autour, de la forme exacte : [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. « valeur » doit être recopiée mot pour mot depuis le document ; « contexte » est une courte phrase du document où elle apparaît. N’inventez aucune valeur absente du document.',
  de: 'Erfassen Sie alle Daten und alle Beträge im obigen Dokument. Antworten Sie ausschliesslich mit einem strikten JSON-Array, ohne Begleittext, in genau dieser Form: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. „valeur“ muss wortwörtlich aus dem Dokument übernommen werden; „contexte“ ist ein kurzer Satz des Dokuments, in dem der Wert vorkommt. Erfinden Sie keinen im Dokument fehlenden Wert.',
  it: 'Rilevi tutte le date e tutti gli importi presenti nel documento sopra. Risponda esclusivamente con un array JSON rigoroso, senza testo intorno, nella forma esatta: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. « valeur » deve essere ricopiato parola per parola dal documento; « contexte » è una breve frase del documento in cui compare. Non inventi alcun valore assente dal documento.',
  en: 'List every date and every amount that appears in the document above. Reply only with a strict JSON array, with no surrounding text, in exactly this form: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. "valeur" must be copied word for word from the document; "contexte" is a short sentence from the document where it appears. Do not invent any value absent from the document.',
  es: 'Enumere todas las fechas y todos los importes que figuren en el documento anterior. Responda únicamente con un array JSON estricto, sin texto alrededor, con esta forma exacta: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. «valeur» debe copiarse palabra por palabra del documento; «contexte» es una frase corta del documento donde aparece. No invente ningún valor ausente del documento.',
  pt: 'Liste todas as datas e todos os valores que constam do documento acima. Responda somente com um array JSON estrito, sem texto em volta, exatamente nesta forma: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. «valeur» deve ser copiado palavra por palavra do documento; «contexte» é uma frase curta do documento em que ele aparece. Não invente nenhum valor ausente do documento.',
  hi: 'ऊपर के दस्तावेज़ में मौजूद सभी तारीख़ें और सभी राशियाँ निकालें। उत्तर सिर्फ़ एक सख़्त JSON ऐरे के रूप में दें, उसके आसपास कोई टेक्स्ट न हो, ठीक इस रूप में: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]। “valeur” दस्तावेज़ से शब्दशः उतारी जानी चाहिए; “contexte” दस्तावेज़ का वह छोटा वाक्य है जिसमें वह मान आता है। दस्तावेज़ में न मौजूद कोई मान न गढ़ें।',
  ar: 'استخرج كل التواريخ وكل المبالغ الواردة في المستند أعلاه. أجب بجدول JSON صارم فقط، دون أي نص حوله، على الصورة الدقيقة التالية: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. يجب نسخ «valeur» كلمة بكلمة من المستند؛ و«contexte» جملة قصيرة من المستند ترد فيها. لا تختلق أي قيمة غير موجودة في المستند.',
  th: 'ระบุวันที่และจำนวนเงินทั้งหมดที่ปรากฏในเอกสารข้างต้น ตอบเป็นอาร์เรย์ JSON ที่ถูกต้องเคร่งครัดเท่านั้น โดยไม่มีข้อความอื่นล้อมรอบ ตามรูปแบบนี้เป๊ะ: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}] ค่าใน “valeur” ต้องคัดลอกจากเอกสารคำต่อคำ และ “contexte” คือประโยคสั้น ๆ จากเอกสารที่ค่านั้นปรากฏอยู่ ห้ามแต่งค่าใดที่ไม่มีอยู่ในเอกสาร',
  ja: '上のドキュメントに記載されているすべての日付とすべての金額を列挙してください。前後に文章を付けず、厳密なJSON配列のみで、次の形式どおりに回答してください：[{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]。「valeur」はドキュメントから一語一句そのままコピーし、「contexte」はそれが登場するドキュメント内の短い一文にしてください。ドキュメントにない値は一切作り出さないでください。',
  uk: 'Перелічіть усі дати й усі суми, що містяться в наведеному вище документі. Відповідайте лише суворим масивом JSON, без жодного тексту навколо, точно в такій формі: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. «valeur» має бути скопійовано слово в слово з документа; «contexte» — це коротке речення з документа, у якому воно зустрічається. Не вигадуйте жодного значення, якого немає в документі.',
  ko: '위 문서에 나오는 모든 날짜와 모든 금액을 나열하세요. 주변에 다른 텍스트 없이, 정확히 다음 형태의 엄격한 JSON 배열로만 답하세요: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. 「valeur」는 문서에서 한 글자도 바꾸지 말고 그대로 복사해야 하며, 「contexte」는 해당 값이 나오는 문서 속 짧은 문장입니다. 문서에 없는 값은 지어내지 마세요.',
  ru: 'Найдите все даты и все суммы, которые указаны в документе выше. Ответьте только строгим массивом JSON, без текста вокруг, точно такой формы: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. Значение «valeur» должно быть переписано из документа слово в слово; «contexte» — короткая фраза из документа, в которой оно встречается. Не выдумывайте никаких значений, которых нет в документе.',
  zh: '请找出上面文档中出现的所有日期和所有金额。只用一个严格的 JSON 数组作答，数组之外不要有任何文字，格式必须完全为：[{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]。“valeur”必须逐字抄自文档；“contexte”是文档中出现该值的一句简短的话。文档中没有的值，一律不要编造。',
  pl: 'Wypisz wszystkie daty i wszystkie kwoty występujące w powyższym dokumencie. Odpowiedz wyłącznie ścisłą tablicą JSON, bez żadnego tekstu wokół, dokładnie w tej postaci: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. „valeur” musi być przepisane słowo w słowo z dokumentu; „contexte” to krótkie zdanie z dokumentu, w którym ta wartość występuje. Nie wymyślaj żadnej wartości nieobecnej w dokumencie.',
  tr: 'Yukarıdaki belgede yer alan tüm tarihleri ve tüm tutarları listeleyin. Yalnızca, tam olarak şu biçimde, etrafında hiçbir metin olmadan katı bir JSON dizisiyle yanıt verin: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. "valeur" belgeden kelimesi kelimesine kopyalanmalıdır; "contexte" değerin göründüğü belgeden kısa bir cümledir. Belgede bulunmayan hiçbir değeri uydurmayın.',
  id: 'Catat semua tanggal dan semua jumlah yang terdapat dalam dokumen di atas. Jawab hanya dengan larik JSON yang ketat, tanpa teks di sekitarnya, dengan bentuk persis berikut: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. «valeur» harus disalin kata demi kata dari dokumen; «contexte» adalah kalimat pendek dari dokumen tempat nilai tersebut muncul. Jangan mengarang nilai apa pun yang tidak ada dalam dokumen.',
  nl: 'Vermeld alle data en alle bedragen die in het bovenstaande document voorkomen. Antwoord uitsluitend met een strikte JSON-array, zonder tekst eromheen, exact in deze vorm: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. «valeur» moet woordelijk uit het document worden overgenomen; «contexte» is een korte zin uit het document waarin de waarde voorkomt. Verzin geen enkele waarde die niet in het document staat.',
  vi: 'Hãy liệt kê tất cả các ngày tháng và số tiền có trong tài liệu ở trên. Chỉ trả lời bằng một mảng JSON nghiêm ngặt, không kèm văn bản nào khác, theo đúng hình thức sau: [{"type":"date","valeur":"...","contexte":"..."},{"type":"montant","valeur":"...","contexte":"..."}]. « valeur » phải được chép lại nguyên văn từ tài liệu; « contexte » là một câu ngắn trong tài liệu nơi giá trị đó xuất hiện. Không bịa ra bất kỳ giá trị nào không có trong tài liệu.',
}

const LIBELLE_TRADUCTION: Record<Lang, string> = {
  fr: 'Traduisez fidèlement le passage suivant, sans commentaire ni ajout, en',
  de: 'Übersetzen Sie den folgenden Abschnitt wortgetreu, ohne Kommentar oder Zusatz, ins',
  it: 'Traduca fedelmente il passaggio seguente, senza commenti né aggiunte, in',
  en: 'Translate the following passage faithfully, with no comment or addition, into',
  es: 'Traduzca fielmente el siguiente pasaje, sin comentario ni añadido, al',
  pt: 'Traduza fielmente o trecho a seguir, sem comentário nem acréscimo, para o',
  hi: 'निम्नलिखित अंश का, बिना किसी टिप्पणी या जोड़ के, निष्ठापूर्वक अनुवाद करें; अनुवाद की भाषा:',
  ar: 'ترجم المقطع التالي بأمانة، دون تعليق ولا إضافة، إلى',
  th: 'แปลข้อความต่อไปนี้อย่างซื่อตรง โดยไม่ใส่ความเห็นหรือเพิ่มเติม เป็น',
  ja: '次の文章を、コメントや追記を加えずに忠実に翻訳してください。翻訳先の言語：',
  uk: 'Перекладіть дослівно наведений нижче уривок, без коментарів і доповнень, на',
  ko: '다음 구절을 설명이나 덧붙임 없이 충실하게 다음 언어로 번역하세요:',
  ru: 'Точно переведите следующий отрывок, без комментариев и дополнений, на',
  zh: '请忠实地翻译下面的段落，不要加评论，也不要添加内容，目标语言：',
  pl: 'Przetłumacz wiernie poniższy fragment, bez komentarza ani dopisków, na',
  tr: 'Aşağıdaki bölümü, hiçbir yorum veya ekleme yapmadan, şu dile sadık bir şekilde çevirin:',
  id: 'Terjemahkan bagian berikut secara akurat, tanpa komentar atau tambahan, ke bahasa',
  nl: 'Vertaal de volgende passage getrouw, zonder commentaar of toevoeging, naar het',
  vi: 'Hãy dịch trung thực đoạn văn sau đây, không bình luận hay thêm thắt, sang tiếng',
}

/** Nom de chaque langue, tel qu'écrit dans chacune des quatre langues d'interface. */
const NOM_LANGUE: Record<Lang, Record<Lang, string>> = {
  fr: { fr: 'français', de: 'allemand', it: 'italien', en: 'anglais', es: 'espagnol', pt: 'portugais', vi: 'vietnamien', nl: 'néerlandais', id: 'indonésien', tr: 'turc', pl: 'polonais', ru: 'russe', uk: 'ukrainien', ja: 'japonais', ko: 'coréen', zh: 'chinois', ar: 'arabe', hi: 'hindi', th: 'thaï' },
  de: { fr: 'Französische', de: 'Deutsche', it: 'Italienische', en: 'Englische', es: 'Spanische', pt: 'Portugiesische', vi: 'Vietnamesische', nl: 'Niederländische', id: 'Indonesische', tr: 'Türkische', pl: 'Polnische', ru: 'Russische', uk: 'Ukrainische', ja: 'Japanische', ko: 'Koreanische', zh: 'Chinesische', ar: 'Arabische', hi: 'Hindi', th: 'Thailändische' },
  it: { fr: 'francese', de: 'tedesco', it: 'italiano', en: 'inglese', es: 'spagnolo', pt: 'portoghese', vi: 'vietnamita', nl: 'olandese', id: 'indonesiano', tr: 'turco', pl: 'polacco', ru: 'russo', uk: 'ucraino', ja: 'giapponese', ko: 'coreano', zh: 'cinese', ar: 'arabo', hi: 'hindi', th: 'thailandese' },
  en: { fr: 'French', de: 'German', it: 'Italian', en: 'English', es: 'Spanish', pt: 'Portuguese', vi: 'Vietnamese', nl: 'Dutch', id: 'Indonesian', tr: 'Turkish', pl: 'Polish', ru: 'Russian', uk: 'Ukrainian', ja: 'Japanese', ko: 'Korean', zh: 'Chinese', ar: 'Arabic', hi: 'Hindi', th: 'Thai' },
  es: { fr: 'francés', de: 'alemán', it: 'italiano', en: 'inglés', es: 'español', pt: 'portugués', vi: 'vietnamita', nl: 'neerlandés', id: 'indonesio', tr: 'turco', pl: 'polaco', ru: 'ruso', uk: 'ucraniano', ja: 'japonés', ko: 'coreano', zh: 'chino', ar: 'árabe', hi: 'hindi', th: 'tailandés' },
  pt: { fr: 'francês', de: 'alemão', it: 'italiano', en: 'inglês', es: 'espanhol', pt: 'português', vi: 'vietnamita', nl: 'neerlandês', id: 'indonésio', tr: 'turco', pl: 'polonês', ru: 'russo', uk: 'ucraniano', ja: 'japonês', ko: 'coreano', zh: 'chinês', ar: 'árabe', hi: 'híndi', th: 'tailandês' },
  vi: { fr: 'tiếng Pháp', de: 'tiếng Đức', it: 'tiếng Ý', en: 'tiếng Anh', es: 'tiếng Tây Ban Nha', pt: 'tiếng Bồ Đào Nha', vi: 'tiếng Việt', nl: 'tiếng Hà Lan', id: 'tiếng Indonesia', tr: 'tiếng Thổ Nhĩ Kỳ', pl: 'tiếng Ba Lan', ru: 'tiếng Nga', uk: 'tiếng Ukraina', ja: 'tiếng Nhật', ko: 'tiếng Hàn', zh: 'tiếng Trung', ar: 'tiếng Ả Rập', hi: 'tiếng Hindi', th: 'tiếng Thái' },
  nl: { fr: 'Frans', de: 'Duits', it: 'Italiaans', en: 'Engels', es: 'Spaans', pt: 'Portugees', vi: 'Vietnamees', nl: 'Nederlands', id: 'Indonesisch', tr: 'Turks', pl: 'Pools', ru: 'Russisch', uk: 'Oekraïens', ja: 'Japans', ko: 'Koreaans', zh: 'Chinees', ar: 'Arabisch', hi: 'Hindi', th: 'Thai' },
  id: { fr: 'bahasa Prancis', de: 'bahasa Jerman', it: 'bahasa Italia', en: 'bahasa Inggris', es: 'bahasa Spanyol', pt: 'bahasa Portugis', vi: 'bahasa Vietnam', nl: 'bahasa Belanda', id: 'bahasa Indonesia', tr: 'bahasa Turki', pl: 'bahasa Polandia', ru: 'bahasa Rusia', uk: 'bahasa Ukraina', ja: 'bahasa Jepang', ko: 'bahasa Korea', zh: 'bahasa Mandarin', ar: 'bahasa Arab', hi: 'bahasa Hindi', th: 'bahasa Thai' },
  tr: { fr: 'Fransızca', de: 'Almanca', it: 'İtalyanca', en: 'İngilizce', es: 'İspanyolca', pt: 'Portekizce', vi: 'Vietnamca', nl: 'Hollandaca', id: 'Endonezce', tr: 'Türkçe', pl: 'Lehçe', ru: 'Rusça', uk: 'Ukraynaca', ja: 'Japonca', ko: 'Korece', zh: 'Çince', ar: 'Arapça', hi: 'Hintçe', th: 'Tayca' },
  pl: { fr: 'francuski', de: 'niemiecki', it: 'włoski', en: 'angielski', es: 'hiszpański', pt: 'portugalski', vi: 'wietnamski', nl: 'niderlandzki', id: 'indonezyjski', tr: 'turecki', pl: 'polski', ru: 'rosyjski', uk: 'ukraiński', ja: 'japoński', ko: 'koreański', zh: 'chiński', ar: 'arabski', hi: 'hindi', th: 'tajski' },
  ru: { fr: 'французский', de: 'немецкий', it: 'итальянский', en: 'английский', es: 'испанский', pt: 'португальский', vi: 'вьетнамский', nl: 'нидерландский', id: 'индонезийский', tr: 'турецкий', pl: 'польский', ru: 'русский', uk: 'украинский', ja: 'японский', ko: 'корейский', zh: 'китайский', ar: 'арабский', hi: 'хинди', th: 'тайский' },
  uk: { fr: 'французька', de: 'німецька', it: 'італійська', en: 'англійська', es: 'іспанська', pt: 'португальська', vi: 'вʼєтнамська', nl: 'нідерландська', id: 'індонезійська', tr: 'турецька', pl: 'польська', ru: 'російська', uk: 'українська', ja: 'японська', ko: 'корейська', zh: 'китайська', ar: 'арабська', hi: 'гінді', th: 'тайська' },
  ja: { fr: 'フランス語', de: 'ドイツ語', it: 'イタリア語', en: '英語', es: 'スペイン語', pt: 'ポルトガル語', vi: 'ベトナム語', nl: 'オランダ語', id: 'インドネシア語', tr: 'トルコ語', pl: 'ポーランド語', ru: 'ロシア語', uk: 'ウクライナ語', ja: '日本語', ko: '韓国語', zh: '中国語', ar: 'アラビア語', hi: 'ヒンディー語', th: 'タイ語' },
  ko: { fr: '프랑스어', de: '독일어', it: '이탈리아어', en: '영어', es: '스페인어', pt: '포르투갈어', vi: '베트남어', nl: '네덜란드어', id: '인도네시아어', tr: '튀르키예어', pl: '폴란드어', ru: '러시아어', uk: '우크라이나어', ja: '일본어', ko: '한국어', zh: '중국어', ar: '아랍어', hi: '힌디어', th: '태국어' },
  zh: { fr: '法语', de: '德语', it: '意大利语', en: '英语', es: '西班牙语', pt: '葡萄牙语', vi: '越南语', nl: '荷兰语', id: '印度尼西亚语', tr: '土耳其语', pl: '波兰语', ru: '俄语', uk: '乌克兰语', ja: '日语', ko: '韩语', zh: '中文', ar: '阿拉伯语', hi: '印地语', th: '泰语' },
  ar: { fr: 'الفرنسية', de: 'الألمانية', it: 'الإيطالية', en: 'الإنجليزية', es: 'الإسبانية', pt: 'البرتغالية', vi: 'الفيتنامية', nl: 'الهولندية', id: 'الإندونيسية', tr: 'التركية', pl: 'البولندية', ru: 'الروسية', uk: 'الأوكرانية', ja: 'اليابانية', ko: 'الكورية', zh: 'الصينية', ar: 'العربية', hi: 'الهندية', th: 'التايلاندية' },
  hi: { fr: 'फ़्रेंच', de: 'जर्मन', it: 'इतालवी', en: 'अंग्रेज़ी', es: 'स्पेनिश', pt: 'पुर्तगाली', vi: 'वियतनामी', nl: 'डच', id: 'इंडोनेशियाई', tr: 'तुर्की', pl: 'पोलिश', ru: 'रूसी', uk: 'यूक्रेनी', ja: 'जापानी', ko: 'कोरियाई', zh: 'चीनी', ar: 'अरबी', hi: 'हिन्दी', th: 'थाई' },
  th: { fr: 'ภาษาฝรั่งเศส', de: 'ภาษาเยอรมัน', it: 'ภาษาอิตาลี', en: 'ภาษาอังกฤษ', es: 'ภาษาสเปน', pt: 'ภาษาโปรตุเกส', vi: 'ภาษาเวียดนาม', nl: 'ภาษาดัตช์', id: 'ภาษาอินโดนีเซีย', tr: 'ภาษาตุรกี', pl: 'ภาษาโปแลนด์', ru: 'ภาษารัสเซีย', uk: 'ภาษายูเครน', ja: 'ภาษาญี่ปุ่น', ko: 'ภาษาเกาหลี', zh: 'ภาษาจีน', ar: 'ภาษาอาหรับ', hi: 'ภาษาฮินดี', th: 'ภาษาไทย' },
}

export function construirePromptResume(lang: Lang, texte: string): MessageChat[] {
  return [
    { role: 'system', content: CONSIGNE_SYSTEME[lang] },
    { role: 'user', content: `${LIBELLE_RESUME[lang]}\n\n${LIBELLE_DOCUMENT[lang]}\n${texte}` },
  ]
}

export function construirePromptResumePartiel(lang: Lang, texte: string): MessageChat[] {
  return [
    { role: 'system', content: CONSIGNE_SYSTEME[lang] },
    { role: 'user', content: `${LIBELLE_RESUME_PARTIEL[lang]}\n\n${texte}` },
  ]
}

export function construirePromptResumeDesResumes(lang: Lang, resumesPartiels: string[]): MessageChat[] {
  const liste = resumesPartiels.map((r, i) => `${i + 1}. ${r}`).join('\n')
  return [
    { role: 'system', content: CONSIGNE_SYSTEME[lang] },
    { role: 'user', content: `${LIBELLE_RESUME_DES_RESUMES[lang]}\n\n${liste}` },
  ]
}

export function construirePromptReponse(lang: Lang, question: string, contexte: string): MessageChat[] {
  return [
    { role: 'system', content: CONSIGNE_SYSTEME[lang] },
    {
      role: 'user',
      content: `${LIBELLE_DOCUMENT[lang]}\n${contexte}\n\n${LIBELLE_QUESTION[lang]} ${question}`,
    },
  ]
}

export function construirePromptExtraction(lang: Lang, texte: string): MessageChat[] {
  return [
    { role: 'system', content: CONSIGNE_SYSTEME[lang] },
    { role: 'user', content: `${LIBELLE_DOCUMENT[lang]}\n${texte}\n\n${LIBELLE_EXTRACTION[lang]}` },
  ]
}

export function construirePromptTraduction(lang: Lang, langueCible: Lang, passage: string): MessageChat[] {
  return [
    { role: 'system', content: CONSIGNE_SYSTEME[lang] },
    {
      role: 'user',
      // Le libellé de certaines langues porte déjà son deux-points (pleine
      // chasse en chinois et en japonais, sans espace avant) : ne pas le doubler.
      content: `${LIBELLE_TRADUCTION[lang]}${LIBELLE_TRADUCTION[lang].endsWith('：') ? '' : ' '}${NOM_LANGUE[lang][langueCible]}${/[:：]$/.test(LIBELLE_TRADUCTION[lang]) ? '' : ' :'}\n\n${passage}`,
    },
  ]
}

/** Nombre maximal de jetons attendus en réponse, par fonction — borne le temps d'attente et les débordements. */
export function maxTokensResume(): number {
  return 350
}

export function maxTokensReponse(): number {
  return 400
}

export function maxTokensExtraction(): number {
  return 500
}

/** 1,3 × la longueur estimée du passage à traduire, plafonné à 700 jetons. */
export function maxTokensTraduction(passage: string): number {
  return Math.min(700, Math.ceil(1.3 * estimerJetons(passage)))
}

export interface ElementExtrait {
  type: 'date' | 'montant'
  valeur: string
  contexte: string
}

export interface ResultatExtraction {
  elements: ElementExtrait[]
  /** Éléments proposés par le modèle mais introuvables mot pour mot dans le document, donc écartés. */
  ecartes: number
}

/**
 * Trouve tous les groupes `{ ... }` équilibrés d'une chaîne, à n'importe
 * quelle profondeur d'imbrication (un groupe par position de `{`, jusqu'à sa
 * fermeture correspondante). Un petit modèle prié de répondre par un tableau
 * plat répond parfois par une structure groupée par type
 * (`{"date": [...], "montant": [...]}`) ou mélange un objet JSON valide et un
 * objet écrit comme un littéral JavaScript (clés non quotées, guillemets
 * simples) dans la même réponse — plutôt que de ne reconnaître que la forme
 * demandée, on cherche chaque groupe candidat où qu'il se trouve.
 */
function extraireGroupesAccolades(texte: string): string[] {
  const groupes: string[] = []
  for (let i = 0; i < texte.length; i++) {
    if (texte[i] !== '{') continue
    let profondeur = 0
    for (let j = i; j < texte.length; j++) {
      if (texte[j] === '{') profondeur += 1
      else if (texte[j] === '}') {
        profondeur -= 1
        if (profondeur === 0) {
          groupes.push(texte.slice(i, j + 1))
          break
        }
      }
    }
  }
  return groupes
}

/**
 * Analyse un groupe `{ ... }` en JSON, avec un repli si ce n'est pas du JSON
 * strict : virgule traînante, clé non quotée (`type: 'date'`, syntaxe d'objet
 * JavaScript plutôt que JSON), guillemets simples autour d'une chaîne.
 * Retourne `null` si le groupe ne se laisse décidément pas analyser — il est
 * alors ignoré, jamais deviné.
 */
function parserObjetTolerant(bloc: string): Record<string, unknown> | null {
  try {
    const valeur: unknown = JSON.parse(bloc)
    return typeof valeur === 'object' && valeur !== null ? (valeur as Record<string, unknown>) : null
  } catch {
    // Repli ci-dessous.
  }
  try {
    const normalise = bloc
      .replace(/,(\s*[}\]])/g, '$1')
      .replace(/([{,]\s*)([A-Za-z_$][\w$]*)\s*:/g, '$1"$2":')
      .replace(/'((?:[^'\\]|\\.)*)'/g, (_, s: string) => JSON.stringify(s))
    const valeur: unknown = JSON.parse(normalise)
    return typeof valeur === 'object' && valeur !== null ? (valeur as Record<string, unknown>) : null
  } catch {
    return null
  }
}

/**
 * Présence d'une valeur dans le texte source, après la même normalisation que
 * la recherche (casse, accents, espaces, séparateurs de milliers suisses) :
 * « CHF 1850 » proposé par le modèle est bien le « CHF 1'850 » du bail. Rien
 * d'autre n'est toléré : une valeur absente du texte reste écartée.
 */
function texteContientValeur(texteSource: string, valeur: string): boolean {
  if (texteSource.includes(valeur)) return true
  const cible = normaliser(valeur)
  return cible.length > 0 && normaliser(texteSource).includes(cible)
}

const MOIS =
  'janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[ûu]t|septembre|octobre|novembre|d[ée]cembre|' +
  'januar|februar|m[äa]rz|april|juni|juli|august|oktober|dezember|' +
  'gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|dicembre|' +
  'january|february|march|june|july|october|december'
const RE_DATES = [
  /\b\d{1,2}[./]\d{1,2}[./](?:\d{4}|\d{2})\b/g,
  /\b\d{4}-\d{2}-\d{2}\b/g,
  new RegExp(`\\b(?:1er|1re|\\d{1,2}\\.?)\\s+(?:${MOIS})\\s+\\d{4}\\b`, 'gi'),
]
const MILLIERS = `\\d{1,3}(?:['’\\u00a0\\u202f ]\\d{3})*(?:[.,]\\d{2}|\\.[–-])?|\\d+(?:[.,]\\d{2})?`
const RE_MONTANTS = [
  new RegExp(`(?:CHF|Fr\\.|EUR|€|USD|\\$)\\s?(?:${MILLIERS})`, 'g'),
  new RegExp(`(?:${MILLIERS})\\s?(?:CHF|francs|EUR|€|euros?)\\b`, 'gi'),
]

/**
 * Relevé déterministe des dates et montants écrits en toutes lettres dans le
 * texte (formats suisses et européens courants, quatre langues). Il ne dépend
 * pas du modèle : un petit modèle oublie ou reformule un montant, une
 * expression régulière non. Les propositions du modèle s'y ajoutent ensuite,
 * validées contre le texte.
 */
export function releverDatesEtMontants(texte: string): ElementExtrait[] {
  const trouves: { position: number; element: ElementExtrait }[] = []
  const vus = new Set<string>()
  const ajouter = (type: ElementExtrait['type'], m: RegExpExecArray) => {
    const valeur = m[0].trim()
    const cle = `${type}|${normaliser(valeur)}`
    if (vus.has(cle)) return
    vus.add(cle)
    // Contexte surtout après la valeur : la cellule commence près d'elle.
    const debut = Math.max(0, m.index - 30)
    const fin = Math.min(texte.length, m.index + m[0].length + 60)
    const contexte = `${debut > 0 ? '…' : ''}${texte.slice(debut, fin).replace(/\s+/g, ' ').trim()}${fin < texte.length ? '…' : ''}`
    trouves.push({ position: m.index, element: { type, valeur, contexte } })
  }
  for (const re of RE_DATES) for (const m of texte.matchAll(re)) ajouter('date', m as RegExpExecArray)
  for (const re of RE_MONTANTS) for (const m of texte.matchAll(re)) ajouter('montant', m as RegExpExecArray)
  return trouves.sort((a, b) => a.position - b.position).map((t) => t.element)
}

/**
 * Fusionne le relevé déterministe et les éléments validés du modèle : même
 * valeur normalisée = même élément (le relevé garde la priorité, il cite le
 * texte exact). Ordre : relevé dans l'ordre du document, puis ajouts du modèle.
 */
export function fusionnerExtractions(releve: ElementExtrait[], modele: ElementExtrait[]): ElementExtrait[] {
  const vus = new Set(releve.map((e) => `${e.type}|${normaliser(e.valeur)}`))
  const ajouts = modele.filter((e) => {
    const cle = `${e.type}|${normaliser(e.valeur)}`
    if (vus.has(cle)) return false
    vus.add(cle)
    return true
  })
  return [...releve, ...ajouts]
}

/**
 * Analyse tolérante de la sortie attendue de l'extraction, puis validation de
 * chaque valeur proposée en la retrouvant littéralement dans le texte source.
 * Une valeur introuvable est écartée et comptée, jamais affichée : c'est la
 * seule façon d'éviter d'afficher un montant ou une date inventés par le
 * modèle. L'analyse cherche chaque groupe `{ "type": ..., "valeur": ... }` où
 * qu'il apparaisse dans la sortie (tableau plat demandé, mais aussi structure
 * groupée par type que renvoient parfois les petits modèles) : un groupe qui
 * n'a pas de clé `type` (l'objet englobant, par exemple) est ignoré sans
 * compter comme écarté, puisqu'il ne s'agit pas d'un élément proposé.
 */
export function parserExtraction(sortieBrute: string, texteSource: string): ResultatExtraction {
  const elements: ElementExtrait[] = []
  const vus = new Set<string>()
  let ecartes = 0
  for (const groupe of extraireGroupesAccolades(sortieBrute)) {
    const item = parserObjetTolerant(groupe)
    if (!item || !('type' in item)) continue
    const { type, valeur, contexte } = item
    if ((type !== 'date' && type !== 'montant') || typeof valeur !== 'string' || valeur.trim() === '') {
      ecartes += 1
      continue
    }
    if (!texteContientValeur(texteSource, valeur)) {
      ecartes += 1
      continue
    }
    const cle = JSON.stringify([type, valeur])
    if (vus.has(cle)) continue
    vus.add(cle)
    elements.push({ type, valeur, contexte: typeof contexte === 'string' ? contexte : '' })
  }
  return { elements, ecartes }
}

/** Phrase affichée à l'utilisateur quand le document a exigé la double passe de résumé. */
const PHRASE_DECOUPAGE: Record<Lang, (n: number) => string> = {
  fr: (n) => `Document long : résumé en deux passes sur ${n} parties.`,
  de: (n) => `Langes Dokument: Zusammenfassung in zwei Durchgängen über ${n} Teile.`,
  it: (n) => `Documento lungo: riassunto in due fasi su ${n} parti.`,
  en: (n) => `Long document: summarized in two passes across ${n} parts.`,
  es: (n) => `Documento largo: resumido en dos pasadas sobre ${n} partes.`,
  pt: (n) => `Documento longo: resumido em duas etapas sobre ${n} partes.`,
  hi: (n) => `लंबा दस्तावेज़: ${n} भागों पर दो चरणों में सारांश।`,
  ar: (n) => `مستند طويل: تلخيص على مرحلتين، عدد الأجزاء: ${n}.`,
  th: (n) => `เอกสารยาว: สรุปสองขั้นตอนจาก ${n} ส่วน`,
  ja: (n) => `長いドキュメントのため、${n}個のパートに分けて2段階で要約しました。`,
  uk: (n) => `Довгий документ: підсумовано у два етапи, частин: ${n}.`,
  ko: (n) => `긴 문서: ${n}개 부분에 걸쳐 두 단계로 요약했습니다.`,
  ru: (n) => `Длинный документ: краткое изложение в два прохода (частей: ${n}).`,
  zh: (n) => `长文档：分两步总结，共 ${n} 个部分。`,
  pl: (n) => {
    const m10 = n % 10
    const m100 = n % 100
    const forma = n === 1 ? 'część' : m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14) ? 'części' : 'części'
    return `Długi dokument: streszczony w dwóch etapach, na ${n} ${forma}.`
  },
  tr: (n) => `Uzun belge: ${n} bölüm üzerinde iki aşamada özetlendi.`,
  id: (n) => `Dokumen panjang: diringkas dalam dua tahap atas ${n} bagian.`,
  nl: (n) => `Lang document: in twee stappen samengevat over ${n} delen.`,
  vi: (n) => `Tài liệu dài: được tóm tắt qua hai bước trên ${n} phần.`,
}

export function phraseDecoupage(lang: Lang, nTranches: number): string {
  return PHRASE_DECOUPAGE[lang](nTranches)
}

/* ------------------------------------------------------------------ */
/* Fiches de révision                                                   */
/* ------------------------------------------------------------------ */

/**
 * Les marqueurs « Q: » et « R: » sont imposés dans toutes les langues : un
 * petit modèle suit mieux un gabarit fixe, et la lecture de sa réponse ne
 * dépend pas de la langue de l'interface.
 */
const LIBELLE_FICHES: Record<Lang, (n: number) => string> = {
  fr: (n) =>
    `À partir du document ci-dessus, rédigez ${n} fiches de révision en français sur ses notions importantes. Chaque fiche tient sur deux lignes : « Q: » suivi d’une question précise, puis « R: » suivi d’une réponse courte, reprise du document. N’inventez rien qui n’y figure pas. Aucun autre texte.`,
  de: (n) =>
    `Verfassen Sie anhand des obigen Dokuments ${n} Lernkarten auf Deutsch zu seinen wichtigen Begriffen. Jede Karte hat zwei Zeilen: «Q:» gefolgt von einer genauen Frage, dann «R:» gefolgt von einer kurzen, aus dem Dokument übernommenen Antwort. Erfinden Sie nichts, was nicht darin steht. Kein weiterer Text.`,
  it: (n) =>
    `In base al documento sopra, rediga ${n} schede di ripasso in italiano sulle sue nozioni importanti. Ogni scheda occupa due righe: «Q:» seguito da una domanda precisa, poi «R:» seguito da una risposta breve, ripresa dal documento. Non inventi nulla che non vi compaia. Nessun altro testo.`,
  en: (n) =>
    `From the document above, write ${n} revision flashcards in English on its key ideas. Each card takes two lines: "Q:" followed by a precise question, then "R:" followed by a short answer taken from the document. Do not invent anything that is not in it. No other text.`,
  es: (n) =>
    `A partir del documento anterior, redacte ${n} fichas de repaso en español sobre sus nociones importantes. Cada ficha ocupa dos líneas: «Q:» seguido de una pregunta precisa, luego «R:» seguido de una respuesta breve, tomada del documento. No invente nada que no figure en él. Ningún otro texto.`,
  pt: (n) =>
    `Com base no documento acima, redija ${n} fichas de revisão em português sobre as suas noções importantes. Cada ficha ocupa duas linhas: «Q:» seguido de uma pergunta precisa, depois «R:» seguido de uma resposta curta, retirada do documento. Não invente nada que não conste dele. Nenhum outro texto.`,
  hi: (n) =>
    `ऊपर के दस्तावेज़ के आधार पर, उसकी महत्वपूर्ण अवधारणाओं पर हिन्दी में ${n} रिवीज़न कार्ड लिखें। हर कार्ड दो पंक्तियों का हो: “Q:” के बाद एक सटीक प्रश्न, फिर “R:” के बाद एक छोटा उत्तर, जो दस्तावेज़ से लिया गया हो। जो उसमें नहीं है, वह कुछ न गढ़ें। कोई और टेक्स्ट नहीं।`,
  ar: (n) =>
    `انطلاقًا من المستند أعلاه، اكتب ${formaAr(n, 'بطاقة مراجعة واحدة', 'بطاقتي مراجعة', 'بطاقات مراجعة', 'بطاقة مراجعة')} بالعربية عن مفاهيمه المهمة. تتألف كل بطاقة من سطرين: «Q:» متبوعة بسؤال دقيق، ثم «R:» متبوعة بإجابة قصيرة مأخوذة من المستند. لا تختلق شيئًا لا يرد فيه. ولا تكتب أي نص آخر.`,
  th: (n) =>
    `จากเอกสารข้างต้น ให้เขียนการ์ดทบทวนจำนวน ${n} ใบเป็นภาษาไทยเกี่ยวกับแนวคิดสำคัญของเอกสาร แต่ละใบมีสองบรรทัด บรรทัดแรกขึ้นต้นด้วย “Q:” ตามด้วยคำถามที่ชัดเจน บรรทัดที่สองขึ้นต้นด้วย “R:” ตามด้วยคำตอบสั้น ๆ ที่นำมาจากเอกสาร ห้ามแต่งสิ่งที่ไม่มีอยู่ในเอกสาร ไม่ต้องมีข้อความอื่น`,
  ja: (n) =>
    `上のドキュメントをもとに、その重要な概念についての復習カードを日本語で${n}枚作成してください。各カードは2行で構成します。「Q:」に続けて的確な質問を書き、次に「R:」に続けて、ドキュメントから取った短い答えを書いてください。ドキュメントにないことは何も作り出さないでください。それ以外の文章は不要です。`,
  uk: (n) =>
    `На основі наведеного вище документа складіть ${n} ${formaUk(n, 'картку', 'картки', 'карток')} для повторення українською мовою щодо його важливих понять. Кожна картка займає два рядки: «Q:» і точне запитання, потім «R:» і коротка відповідь, взята з документа. Не вигадуйте нічого, чого в ньому немає. Жодного іншого тексту.`,
  ko: (n) =>
    `위 문서를 바탕으로, 문서의 중요한 개념에 대한 한국어 복습 카드 ${n}장을 작성하세요. 카드 한 장은 두 줄입니다: 「Q:」 다음에 정확한 질문, 이어서 「R:」 다음에 문서에서 가져온 짧은 답을 쓰세요. 문서에 없는 내용은 지어내지 마세요. 다른 텍스트는 쓰지 마세요.`,
  ru: (n) =>
    `На основе документа выше составьте ${n} ${formaRu(n, 'карточку', 'карточки', 'карточек')} для повторения на русском языке по его важным понятиям. Каждая карточка занимает две строки: «Q:» и точный вопрос, затем «R:» и короткий ответ, взятый из документа. Не выдумывайте ничего, чего в нём нет. Никакого другого текста.`,
  zh: (n) =>
    `请根据上面的文档，用中文就其中的重要概念写 ${n} 张复习卡片。每张卡片占两行：“Q:”后接一个准确的问题，再用“R:”后接一个简短的回答，内容取自文档。不要编造文档中没有的内容。不要输出其他文字。`,
  pl: (n) => {
    const m10 = n % 10
    const m100 = n % 100
    const forma = n === 1 ? 'fiszkę' : m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14) ? 'fiszki' : 'fiszek'
    return `Na podstawie powyższego dokumentu ułóż ${n} ${forma} powtórkowych po polsku, dotyczących jego ważnych pojęć. Każda fiszka zajmuje dwie linijki: „Q:” z dokładnym pytaniem, potem „R:” z krótką odpowiedzią zaczerpniętą z dokumentu. Nie wymyślaj niczego, czego w nim nie ma. Żadnego innego tekstu.`
  },
  tr: (n) =>
    `Yukarıdaki belgeye dayanarak, önemli kavramları hakkında Türkçe ${n} tekrar kartı yazın. Her kart iki satırdan oluşur: «Q:» ardından kesin bir soru, ardından «R:» ve belgeden alınan kısa bir yanıt. İçinde olmayan hiçbir şeyi uydurmayın. Başka hiçbir metin yazmayın.`,
  id: (n) =>
    `Berdasarkan dokumen di atas, susun ${n} kartu belajar dalam bahasa Indonesia tentang konsep-konsep pentingnya. Setiap kartu terdiri dari dua baris: «Q:» diikuti oleh pertanyaan yang tepat, lalu «R:» diikuti oleh jawaban singkat, diambil dari dokumen. Jangan mengarang apa pun yang tidak ada di dalamnya. Tidak ada teks lain.`,
  nl: (n) =>
    `Stel op basis van het bovenstaande document ${n} studiekaartjes op in het Nederlands over de belangrijke begrippen ervan. Elk kaartje beslaat twee regels: «Q:» gevolgd door een precieze vraag, dan «R:» gevolgd door een kort antwoord, overgenomen uit het document. Verzin niets dat er niet in staat. Geen andere tekst.`,
  vi: (n) =>
    `Dựa trên tài liệu ở trên, hãy soạn ${n} thẻ ôn tập bằng tiếng Việt về các nội dung quan trọng của tài liệu. Mỗi thẻ gồm hai dòng: « Q: » theo sau là một câu hỏi rõ ràng, rồi « R: » theo sau là một câu trả lời ngắn gọn, lấy từ tài liệu. Không bịa ra điều gì không có trong đó. Không kèm văn bản nào khác.`,
}

/** Fiches demandées par tranche de document. */
export const FICHES_PAR_TRANCHE = 5
/** Tranches au plus : au-delà, l'attente sur un modèle local devient déraisonnable. */
export const TRANCHES_FICHES_MAX = 4

export function construirePromptFiches(lang: Lang, texte: string, n = FICHES_PAR_TRANCHE): MessageChat[] {
  return [
    { role: 'system', content: CONSIGNE_SYSTEME[lang] },
    { role: 'user', content: `${LIBELLE_DOCUMENT[lang]}\n${texte}\n\n${LIBELLE_FICHES[lang](n)}` },
  ]
}

export function maxTokensFiches(): number {
  return 600
}

export interface Fiche {
  question: string
  reponse: string
  /**
   * Vrai si les mots porteurs de la réponse figurent dans le document : un
   * petit modèle peut reformuler de travers ou inventer, et la fiche le dit
   * au lieu de le taire.
   */
  trouveeDansDocument: boolean
}

const sansAccents = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/** Mots de quatre lettres et plus : les mots outils ne prouvent rien. */
function motsPorteurs(s: string): string[] {
  return sansAccents(s).match(/[\p{L}\p{N}]{4,}/gu) ?? []
}

/**
 * Lit les paires « Q: … / R: … » de la sortie du modèle. Tolère « A: »
 * pour la réponse, la numérotation, les puces et le gras Markdown. Les
 * doublons de question sont écartés.
 */
export function parserFiches(sortieBrute: string, texteSource: string): Fiche[] {
  const source = new Set(motsPorteurs(texteSource))
  const lignes = sortieBrute
    .split('\n')
    .map((l) => l.replace(/^[\s>*\-•\d.)]+/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean)
  const fiches: Fiche[] = []
  const vues = new Set<string>()
  let question: string | null = null
  for (const ligne of lignes) {
    const q = ligne.match(/^(?:Q|Question|Frage|Domanda|Pregunta|Pergunta)\s*[:：]\s*(.+)$/i)
    const r = ligne.match(/^(?:R|A|Réponse|Reponse|Antwort|Risposta|Respuesta|Resposta|Answer)\s*[:：]\s*(.+)$/i)
    if (q) {
      question = q[1].trim()
    } else if (r && question) {
      const reponse = r[1].trim()
      const cle = sansAccents(question)
      if (!vues.has(cle) && reponse) {
        vues.add(cle)
        const mots = motsPorteurs(reponse)
        const presents = mots.filter((m) => source.has(m)).length
        fiches.push({
          question,
          reponse,
          trouveeDansDocument: mots.length > 0 && presents / mots.length >= 0.6,
        })
      }
      question = null
    }
  }
  return fiches
}

/**
 * Export pour Anki (et Quizlet, Mnemosyne) : une fiche par ligne, question
 * et réponse séparées par une tabulation — le format « texte séparé par des
 * tabulations » qu'ils importent tel quel.
 */
export function fichesEnTexteTabule(fiches: Fiche[]): string {
  const propre = (s: string) => s.replace(/[\t\r\n]+/g, ' ').trim()
  return fiches.map((f) => `${propre(f.question)}\t${propre(f.reponse)}`).join('\n') + '\n'
}
