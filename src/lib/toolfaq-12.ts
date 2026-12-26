import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/**
 * FAQ de l'outil « Rechercher dans des PDF » (l'armoire indexée localement,
 * src/lib/armoire.ts). Réponses écrites depuis le code : ce que l'index
 * contient réellement, ce qu'il ne garde jamais, comment la recherche traite
 * les accents et les nombres suisses.
 */
export const toolFaq12: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  rechercher: {
    fr: [
      {
        q: 'Les PDF eux-mêmes sont-ils envoyés quelque part pour être indexés ?',
        a: 'Non. Chaque page est lue par votre navigateur (pdf.js) et seul le texte qui en ressort est enregistré, dans IndexedDB, une base de données intégrée au navigateur. Le fichier PDF n’est jamais transmis, ni même copié ailleurs sur votre appareil.',
      },
      {
        q: 'Pourquoi l’aperçu d’un résultat n’apparaît-il pas toujours ?',
        a: 'Parce que l’index ne garde que le texte, pas le fichier — c’est ce qui lui permet de rester minuscule face à un dossier de plusieurs centaines de PDF. Tant que le fichier reste ouvert dans l’onglet en cours, son aperçu s’affiche ; après un rechargement de la page, il faut le redéposer pour le revoir.',
      },
      {
        q: 'La recherche tient-elle compte des accents et de la casse ?',
        a: 'Non, volontairement : chercher « geneve » retrouve « Genève », « GENÈVE » ou « genève ». Plusieurs mots dans la même recherche doivent tous se trouver sur la même page, dans n’importe quel ordre.',
      },
      {
        q: 'Un montant comme 1’200 se retrouve-t-il en tapant simplement 1200 ?',
        a: 'Oui. La recherche retire l’apostrophe suisse et l’espace insécable qui séparent les milliers avant de comparer, donc « 1’200 », « 1 200 » et « 1200 » se retrouvent mutuellement, aussi bien dans le texte du document que dans ce que vous tapez.',
      },
      {
        q: 'Que se passe-t-il pour un PDF scanné, sans texte ?',
        a: 'Une page sans aucun texte détecté est comptée et signalée dans le résumé après l’indexation — elle ne provoque pas d’erreur, mais elle restera introuvable par la recherche tant qu’elle n’aura pas été traitée par l’outil de reconnaissance de texte, qui lui ajoute une couche de texte.',
      },
    ],
    de: [
      {
        q: 'Werden die PDF-Dateien selbst irgendwohin gesendet, um sie zu indexieren?',
        a: 'Nein. Jede Seite wird von Ihrem Browser gelesen (pdf.js), und nur der daraus gewonnene Text wird in IndexedDB gespeichert, einer in den Browser eingebauten Datenbank. Die PDF-Datei wird nie übertragen und auch nicht anderswo auf Ihrem Gerät kopiert.',
      },
      {
        q: 'Warum erscheint die Vorschau eines Ergebnisses nicht immer?',
        a: 'Weil der Index nur den Text behält, nicht die Datei — genau das hält ihn winzig, selbst bei einem Ordner mit mehreren Hundert PDF. Solange die Datei im aktuellen Tab noch geöffnet ist, erscheint ihre Vorschau; nach einem Neuladen der Seite muss sie erneut abgelegt werden, um sie wiederzusehen.',
      },
      {
        q: 'Berücksichtigt die Suche Gross-/Kleinschreibung und Akzente?',
        a: 'Nein, absichtlich nicht: Die Suche nach „geneve“ findet auch „Genève“, „GENÈVE“ oder „genève“. Mehrere Wörter in derselben Suche müssen alle auf derselben Seite vorkommen, in beliebiger Reihenfolge.',
      },
      {
        q: 'Findet man einen Betrag wie 1’200, wenn man einfach 1200 eingibt?',
        a: 'Ja. Die Suche entfernt vor dem Vergleich das Schweizer Apostroph und das geschützte Leerzeichen, die Tausender trennen, sodass „1’200“, „1 200“ und „1200“ einander finden — sowohl im Dokumenttext als auch in dem, was Sie eingeben.',
      },
      {
        q: 'Was geschieht bei einem gescannten PDF ohne Text?',
        a: 'Eine Seite ohne erkannten Text wird gezählt und im Bericht nach der Indexierung gemeldet — das löst keinen Fehler aus, aber die Seite bleibt für die Suche unauffindbar, bis sie mit der Texterkennung bearbeitet wurde, die ihr eine Textebene hinzufügt.',
      },
    ],
    it: [
      {
        q: 'I PDF stessi vengono inviati da qualche parte per essere indicizzati?',
        a: 'No. Ogni pagina viene letta dal Suo browser (pdf.js) e solo il testo che ne risulta viene salvato in IndexedDB, un database integrato nel browser. Il file PDF non viene mai trasmesso, né copiato altrove sul Suo dispositivo.',
      },
      {
        q: 'Perché l’anteprima di un risultato non appare sempre?',
        a: 'Perché l’indice conserva solo il testo, non il file — è questo che lo mantiene minuscolo anche davanti a una cartella di centinaia di PDF. Finché il file resta aperto nella scheda in corso, la sua anteprima appare; dopo un ricaricamento della pagina occorre ridepositarlo per rivederla.',
      },
      {
        q: 'La ricerca tiene conto di maiuscole/minuscole e accenti?',
        a: 'No, di proposito: cercare «geneve» trova anche «Genève», «GENÈVE» o «genève». Più parole nella stessa ricerca devono trovarsi tutte sulla stessa pagina, in qualsiasi ordine.',
      },
      {
        q: 'Un importo come 1’200 si trova digitando semplicemente 1200?',
        a: 'Sì. La ricerca toglie l’apostrofo svizzero e lo spazio unificatore che separano le migliaia prima del confronto, quindi «1’200», «1 200» e «1200» si trovano a vicenda, sia nel testo del documento sia in ciò che digita.',
      },
      {
        q: 'Cosa succede con un PDF scansionato, senza testo?',
        a: 'Una pagina senza alcun testo rilevato viene contata e segnalata nel riepilogo dopo l’indicizzazione — non genera un errore, ma resterà introvabile dalla ricerca finché non sarà passata dallo strumento di riconoscimento del testo, che le aggiunge uno strato di testo.',
      },
    ],
    en: [
      {
        q: 'Are the PDFs themselves sent anywhere to be indexed?',
        a: 'No. Each page is read by your browser (pdf.js), and only the text that comes out of it is saved in IndexedDB, a database built into the browser. The PDF file is never transmitted, nor even copied elsewhere on your device.',
      },
      {
        q: 'Why doesn’t a result’s preview always show up?',
        a: 'Because the index keeps only the text, not the file — that is what keeps it tiny even facing a folder of several hundred PDFs. As long as the file is still open in the current tab, its preview shows; after reloading the page, it needs to be dropped again to see it.',
      },
      {
        q: 'Does the search care about case and accents?',
        a: 'No, on purpose: searching for “geneve” also finds “Genève”, “GENÈVE” or “genève”. Several words in the same search must all appear on the same page, in any order.',
      },
      {
        q: 'Does an amount like 1’200 show up when I just type 1200?',
        a: 'Yes. The search strips the Swiss apostrophe and non-breaking space that separate thousands before comparing, so “1’200”, “1 200” and “1200” all find each other — both in the document text and in what you type.',
      },
      {
        q: 'What happens with a scanned PDF that has no text?',
        a: 'A page with no detected text is counted and reported in the summary after indexing — it doesn’t cause an error, but it stays unfindable by search until it has been run through the text recognition tool, which adds it a text layer.',
      },
    ],
    es: [
      {
        q: '¿Los propios PDF se envían a algún sitio para ser indexados?',
        a: 'No. Cada página es leída por su navegador (pdf.js) y solo se guarda el texto resultante, en IndexedDB, una base de datos integrada en el navegador. El archivo PDF nunca se transmite, ni siquiera se copia en otro lugar de su dispositivo.',
      },
      {
        q: '¿Por qué la vista previa de un resultado no siempre aparece?',
        a: 'Porque el índice conserva solo el texto, no el archivo — eso es lo que lo mantiene diminuto incluso frente a una carpeta de varios cientos de PDF. Mientras el archivo siga abierto en la pestaña en curso, su vista previa se muestra; tras recargar la página, hay que volver a depositarlo para verla de nuevo.',
      },
      {
        q: '¿La búsqueda distingue mayúsculas/minúsculas y acentos?',
        a: 'No, deliberadamente: buscar «geneve» encuentra también «Genève», «GENÈVE» o «genève». Varias palabras en la misma búsqueda deben encontrarse todas en la misma página, en cualquier orden.',
      },
      {
        q: '¿Un importe como 1’200 se encuentra escribiendo simplemente 1200?',
        a: 'Sí. La búsqueda retira el apóstrofo suizo y el espacio irrompible que separan los miles antes de comparar, así que «1’200», «1 200» y «1200» se encuentran mutuamente, tanto en el texto del documento como en lo que usted escribe.',
      },
      {
        q: '¿Qué ocurre con un PDF escaneado, sin texto?',
        a: 'Una página sin ningún texto detectado se cuenta y se señala en el resumen tras la indexación — no provoca ningún error, pero seguirá siendo inencontrable por la búsqueda mientras no haya pasado por la herramienta de reconocimiento de texto, que le añade una capa de texto.',
      },
    ],
    pt: [
      {
        q: 'Os próprios PDF são enviados a algum lugar para serem indexados?',
        a: 'Não. Cada página é lida pelo seu navegador (pdf.js) e só o texto resultante é guardado, no IndexedDB, um banco de dados integrado ao navegador. O arquivo PDF nunca é transmitido, nem sequer copiado para outro lugar do seu dispositivo.',
      },
      {
        q: 'Por que a pré-visualização de um resultado nem sempre aparece?',
        a: 'Porque o índice guarda só o texto, não o arquivo — é isso que o mantém minúsculo mesmo diante de uma pasta com várias centenas de PDF. Enquanto o arquivo continuar aberto na aba atual, a pré-visualização dele é exibida; depois de recarregar a página, é preciso depositá-lo de novo para vê-la outra vez.',
      },
      {
        q: 'A busca diferencia maiúsculas/minúsculas e acentos?',
        a: 'Não, de propósito: buscar «geneve» também encontra «Genève», «GENÈVE» ou «genève». Várias palavras na mesma busca precisam ser encontradas todas na mesma página, em qualquer ordem.',
      },
      {
        q: 'Um valor como 1’200 é encontrado digitando simplesmente 1200?',
        a: 'Sim. A busca remove o apóstrofo suíço e o espaço inseparável que separam os milhares antes de comparar, então «1’200», «1 200» e «1200» se encontram mutuamente, tanto no texto do documento quanto no que você digita.',
      },
      {
        q: 'O que acontece com um PDF digitalizado, sem texto?',
        a: 'Uma página sem nenhum texto detectado é contada e sinalizada no resumo depois da indexação — ela não provoca nenhum erro, mas continuará impossível de encontrar pela busca enquanto não passar pela ferramenta de reconhecimento de texto, que acrescenta a ela uma camada de texto.',
      },
    ],
    hi: [
      {
        q: 'क्या PDF फ़ाइलें इंडेक्स करने के लिए कहीं भेजी जाती हैं?',
        a: 'नहीं। हर पृष्ठ को आपका ब्राउज़र (pdf.js) पढ़ता है और उससे निकला सिर्फ़ टेक्स्ट IndexedDB में सहेजा जाता है, जो ब्राउज़र में बना एक डेटाबेस है। PDF फ़ाइल कभी कहीं नहीं भेजी जाती, और आपके डिवाइस पर भी कहीं और कॉपी नहीं की जाती।',
      },
      {
        q: 'किसी नतीजे का प्रीव्यू हमेशा क्यों नहीं दिखता?',
        a: 'क्योंकि इंडेक्स सिर्फ़ टेक्स्ट रखता है, फ़ाइल नहीं — इसी वजह से कई सौ PDF के फ़ोल्डर के सामने भी वह बहुत छोटा रहता है। जब तक फ़ाइल मौजूदा टैब में खुली है, उसका प्रीव्यू दिखता है; पृष्ठ दोबारा लोड होने के बाद उसे फिर देखने के लिए दोबारा छोड़ना पड़ता है।',
      },
      {
        q: 'क्या खोज में उच्चारण-चिह्न और बड़े-छोटे अक्षर का फ़र्क पड़ता है?',
        a: 'नहीं, जानबूझकर: “geneve” खोजने पर “Genève”, “GENÈVE” या “genève” मिल जाते हैं। एक ही खोज में कई शब्द हों तो वे सब एक ही पृष्ठ पर, किसी भी क्रम में, मिलने चाहिए।',
      },
      {
        q: 'क्या 1’200 जैसी राशि सिर्फ़ 1200 टाइप करने से मिल जाती है?',
        a: 'हाँ। तुलना से पहले खोज स्विस अपॉस्ट्रॉफ़ी और हज़ार अलग करने वाला नॉन-ब्रेकिंग स्पेस हटा देती है, इसलिए “1’200”, “1 200” और “1200” एक-दूसरे को मिल जाते हैं, चाहे वे दस्तावेज़ के टेक्स्ट में हों या आपके टाइप किए में।',
      },
      {
        q: 'स्कैन की हुई, बिना टेक्स्ट वाली PDF का क्या होता है?',
        a: 'जिस पृष्ठ में कोई टेक्स्ट नहीं मिलता, उसे गिना जाता है और इंडेक्सिंग के बाद सारांश में बताया जाता है — इससे कोई त्रुटि नहीं होती, लेकिन जब तक उसे टेक्स्ट पहचान टूल से नहीं गुज़ारा जाता, जो उसमें टेक्स्ट की परत जोड़ता है, वह खोज में नहीं मिलेगा।',
      },
    ],
    ar: [
      {
        q: 'هل تُرسل ملفات PDF نفسها إلى مكان ما لفهرستها؟',
        a: 'لا. يقرأ متصفحك (pdf.js) كل صفحة، ولا يُسجَّل سوى النص الخارج منها، في IndexedDB، قاعدة بيانات مدمجة في المتصفح. ولا يُرسل ملف PDF أبدًا، ولا حتى يُنسخ إلى مكان آخر على جهازك.',
      },
      {
        q: 'لماذا لا تظهر معاينة نتيجة دائمًا؟',
        a: 'لأن الفهرس لا يحتفظ إلا بالنص، لا بالملف — وهذا ما يتيح له أن يبقى صغيرًا جدًا أمام مجلد من مئات ملفات PDF. وما دام الملف مفتوحًا في علامة التبويب الجارية، تظهر معاينته؛ وبعد إعادة تحميل الصفحة، يجب إعادة إفلاته لرؤيته من جديد.',
      },
      {
        q: 'هل يراعي البحث علامات التشكيل وحالة الأحرف؟',
        a: 'لا، عن قصد: فالبحث عن «geneve» يعثر على «Genève» و«GENÈVE» و«genève». وعدة كلمات في البحث نفسه يجب أن تتواجد كلها في الصفحة نفسها، بأي ترتيب.',
      },
      {
        q: 'هل يمكن العثور على مبلغ مثل 1’200 بكتابة 1200 ببساطة؟',
        a: 'نعم. يزيل البحث الفاصلة العليا السويسرية والمسافة غير القابلة للكسر اللتين تفصلان الآلاف قبل المقارنة، فيتطابق «1’200» و«1 200» و«1200» بعضها مع بعض، سواء في نص المستند أو فيما تكتبه.',
      },
      {
        q: 'ماذا يحدث لملف PDF ممسوح ضوئيًا، بلا نص؟',
        a: 'تُحصى الصفحة التي لم يُرصد فيها أي نص وتُبلَّغ في الملخص بعد الفهرسة — فلا تسبب خطأ، لكنها ستبقى غير قابلة للعثور عليها بالبحث ما دامت لم تعالَج بأداة التعرّف على النص، التي تضيف إليها طبقة نص.',
      },
    ],
    th: [
      {
        q: 'PDF ถูกส่งไปที่ไหนเพื่อทำดัชนีหรือไม่',
        a: 'ไม่ เบราว์เซอร์ของคุณอ่านแต่ละหน้า (pdf.js) และบันทึกเฉพาะข้อความที่ได้ไว้ใน IndexedDB ซึ่งเป็นฐานข้อมูลในตัวของเบราว์เซอร์ ไฟล์ PDF ไม่ถูกส่ง และไม่ถูกคัดลอกไปที่อื่นบนอุปกรณ์ของคุณด้วยซ้ำ',
      },
      {
        q: 'ทำไมตัวอย่างของผลลัพธ์จึงไม่ปรากฏเสมอไป',
        a: 'เพราะดัชนีเก็บเฉพาะข้อความ ไม่เก็บตัวไฟล์ ซึ่งทำให้ดัชนียังเล็กมากแม้กับโฟลเดอร์ที่มี PDF หลายร้อยไฟล์ ตราบที่ไฟล์ยังเปิดอยู่ในแท็บปัจจุบัน ตัวอย่างจะแสดง หลังโหลดหน้าใหม่ ต้องวางไฟล์ใหม่จึงจะดูได้อีก',
      },
      {
        q: 'การค้นหาคำนึงถึงเครื่องหมายกำกับเสียงและตัวพิมพ์เล็กใหญ่หรือไม่',
        a: 'ไม่ โดยตั้งใจ การค้นหา “geneve” จะพบ “Genève” “GENÈVE” หรือ “genève” หากค้นหาหลายคำพร้อมกัน ทุกคำต้องอยู่ในหน้าเดียวกัน ในลำดับใดก็ได้',
      },
      {
        q: 'จำนวนเงินอย่าง 1’200 ค้นหาเจอเมื่อพิมพ์เพียง 1200 หรือไม่',
        a: 'เจอ การค้นหาตัดเครื่องหมายอัญประกาศแบบสวิสและช่องว่างไม่ตัดคำที่คั่นหลักพันออกก่อนเปรียบเทียบ ดังนั้น “1’200” “1 200” และ “1200” ค้นหากันและกันเจอ ทั้งในข้อความของเอกสารและในสิ่งที่คุณพิมพ์',
      },
      {
        q: 'จะเกิดอะไรขึ้นกับ PDF ที่สแกนและไม่มีข้อความ',
        a: 'หน้าที่ไม่พบข้อความเลยจะถูกนับและแจ้งในสรุปหลังการทำดัชนี ไม่ก่อให้เกิดข้อผิดพลาด แต่จะค้นหาไม่พบจนกว่าจะผ่านเครื่องมือรู้จำข้อความ ซึ่งเพิ่มชั้นข้อความให้',
      },
    ],
    ja: [
      {
        q: 'インデックス化のために、PDFそのものがどこかに送られますか？',
        a: 'いいえ。各ページは、お使いのブラウザー（pdf.js）が読み取り、結果のテキストだけが、ブラウザーに組み込まれたデータベースであるIndexedDBに保存されます。PDFファイルが送信されることも、デバイスの別の場所にコピーされることも、ありません。',
      },
      {
        q: '結果のプレビューが、いつも表示されるとは限らないのは、なぜですか？',
        a: 'インデックスが保存するのは、テキストだけで、ファイルではないからです。数百件のPDFのフォルダーでも、インデックスが小さいままなのは、そのためです。ファイルが現在のタブで開かれたままの間は、そのプレビューが表示されます。ページを再読み込みしたあとは、もう一度見るために、ファイルをドロップし直す必要があります。',
      },
      {
        q: '検索では、大文字と小文字や、アクセント記号は区別されますか？',
        a: 'いいえ。意図的にです。「geneve」を探すと、「Genève」「GENÈVE」「genève」も見つかります。同じ検索に複数の単語を入れた場合は、同じページで、順序を問わず、すべてが見つかる必要があります。',
      },
      {
        q: '1’200のような値は、単に1200と入力しても見つかりますか？',
        a: 'はい。検索は、比較する前に、千の位を区切るスイスのアポストロフィと、分割できない空白を取り除きます。そのため、「1’200」「1 200」「1200」は、ドキュメントのテキストでも入力でも、互いに見つかります。',
      },
      {
        q: 'テキストのない、スキャンしたPDFは、どうなりますか？',
        a: 'テキストが検出されなかったページは、インデックス化のあとの概要で、数えられて示されます。エラーにはなりませんが、テキストレイヤーを加える文字認識のツールに通すまでは、検索では見つからないままです。',
      },
    ],
    uk: [
      {
        q: 'Чи самі PDF надсилаються кудись для індексації?',
        a: 'Ні. Кожну сторінку читає Ваш браузер (pdf.js), і зберігається лише витягнутий із неї текст, в IndexedDB, базі даних, вбудованій у браузер. Файл PDF ніколи не передається і навіть не копіюється деінде на Вашому пристрої.',
      },
      {
        q: 'Чому попередній перегляд результату зʼявляється не завжди?',
        a: 'Тому що індекс зберігає лише текст, а не файл: саме це дає йому залишатися мінімальним навіть для папки з кількома сотнями PDF. Доки файл залишається відкритим у поточній вкладці, його попередній перегляд показується; після перезавантаження сторінки його треба перетягнути знову, щоб побачити його знову.',
      },
      {
        q: 'Чи пошук зважає на діакритику й регістр?',
        a: 'Ні, свідомо: пошук «geneve» знаходить «Genève», «GENÈVE» чи «genève». Кілька слів в одному запиті мають усі знайтися на одній сторінці, в будь-якому порядку.',
      },
      {
        q: 'Чи суму на кшталт 1’200 можна знайти, просто ввівши 1200?',
        a: 'Так. Пошук прибирає швейцарський апостроф і нерозривний пробіл, що відокремлюють тисячі, перед порівнянням, тож «1’200», «1 200» і «1200» знаходять одне одного, і в тексті документа, і в тому, що Ви вводите.',
      },
      {
        q: 'Що буде з відсканованим PDF без тексту?',
        a: 'Сторінка, на якій не виявлено жодного тексту, враховується й позначається в підсумку після індексації: вона не викликає помилки, але залишатиметься неможливою для знаходження пошуком, доки її не буде оброблено інструментом розпізнавання тексту, який додає їй текстовий шар.',
      },
    ],
    ko: [
      {
        q: 'PDF 자체가 색인을 만들기 위해 어딘가로 전송되나요?',
        a: '아니요. 각 페이지는 브라우저(pdf.js)가 읽으며, 그 결과로 나온 텍스트만 브라우저에 내장된 데이터베이스인 IndexedDB에 보관됩니다. PDF 파일은 전송되지 않으며, 기기의 다른 곳으로 복사되지도 않습니다.',
      },
      {
        q: '검색 결과의 미리보기가 항상 표시되지 않는 이유는 무엇인가요?',
        a: '색인에는 파일이 아니라 텍스트만 저장되기 때문입니다. 그래서 수백 개의 PDF가 든 폴더에서도 색인이 아주 작게 유지됩니다. 파일이 현재 탭에 열려 있는 동안에는 미리보기가 표시되고, 페이지를 다시 불러온 뒤에는 다시 보려면 파일을 다시 놓아야 합니다.',
      },
      {
        q: '검색은 대소문자와 악센트를 구별하나요?',
        a: '아니요, 일부러 구별하지 않습니다. 「geneve」를 검색하면 「Genève」, 「GENÈVE」, 「genève」도 찾습니다. 한 번의 검색에 여러 단어를 넣으면 같은 페이지에서 순서에 관계없이 모두 발견되어야 합니다.',
      },
      {
        q: '1’200 같은 값은 1200이라고만 입력해도 찾을 수 있나요?',
        a: '네. 검색은 비교하기 전에 천 단위를 구분하는 스위스식 아포스트로피와 줄바꿈 없는 공백을 제거하므로, 「1’200」, 「1 200」, 「1200」은 문서의 텍스트에서도, 입력하는 검색어에서도 서로 찾아집니다.',
      },
      {
        q: '텍스트가 없는 스캔한 PDF는 어떻게 되나요?',
        a: '텍스트가 감지되지 않은 페이지는 색인을 만든 뒤 요약에 집계되어 표시됩니다. 오류를 일으키지는 않지만, 텍스트 레이어를 추가하는 텍스트 인식 도구로 처리하기 전까지는 검색으로 찾을 수 없는 상태로 남습니다.',
      },
    ],
    ru: [
      {
        q: 'Отправляются ли сами PDF куда-либо для индексирования?',
        a: 'Нет. Каждая страница читается вашим браузером (pdf.js), а сохраняется только полученный из неё текст — в IndexedDB, базе данных, встроенной в браузер. Файл PDF никогда не передаётся и даже не копируется в другое место на вашем устройстве.',
      },
      {
        q: 'Почему предварительный просмотр результата появляется не всегда?',
        a: 'Потому что индекс хранит только текст, а не файл, — именно это позволяет ему оставаться крошечным даже для папки из нескольких сотен PDF. Пока файл остаётся открытым на текущей вкладке, его просмотр показывается; после перезагрузки страницы его нужно загрузить заново, чтобы увидеть снова.',
      },
      {
        q: 'Учитывает ли поиск диакритические знаки и регистр?',
        a: 'Нет, намеренно: поиск «geneve» находит «Genève», «GENÈVE» или «genève». Несколько слов в одном запросе должны все встретиться на одной странице, в любом порядке.',
      },
      {
        q: 'Находится ли сумма вроде 1’200, если просто набрать 1200?',
        a: 'Да. Поиск убирает швейцарский апостроф и неразрывный пробел, разделяющие тысячи, прежде чем сравнивать, поэтому «1’200», «1 200» и «1200» находят друг друга — как в тексте документа, так и в том, что вы вводите.',
      },
      {
        q: 'Что происходит с отсканированным PDF без текста?',
        a: 'Страница, на которой текст не обнаружен, подсчитывается и отмечается в сводке после индексирования — она не вызывает ошибки, но останется недоступной для поиска, пока её не обработает инструмент распознавания текста, который добавит ей текстовый слой.',
      },
    ],
    zh: [
      {
        q: 'PDF 本身会被发送到什么地方去建立索引吗？',
        a: '不会。每一页都由您的浏览器（pdf.js）读取，只有由此得到的文字，才会保存到 IndexedDB 中，这是浏览器内置的数据库。PDF 文件从不会被传输，甚至也不会被复制到您设备上的其他地方。',
      },
      {
        q: '为什么结果的预览并不总是出现？',
        a: '因为索引只保存文字，而不保存文件——这正是它面对包含几百个 PDF 的文件夹时，仍能保持很小的原因。只要文件还在当前标签页中保持打开，它的预览就会显示；页面重新加载之后，需要重新放入，才能再看到它。',
      },
      {
        q: '搜索会区分重音和大小写吗？',
        a: '不会，这是有意为之：搜索“geneve”，可以找到“Genève”“GENÈVE”或“genève”。同一次搜索中的多个词，必须全部出现在同一页上，顺序不限。',
      },
      {
        q: '像 1’200 这样的金额，直接输入 1200 就能找到吗？',
        a: '可以。搜索在比较之前，会去掉分隔千位的瑞士撇号和不间断空格，因此“1’200”“1 200”和“1200”可以互相找到，无论是在文档的文字中，还是在您输入的内容中。',
      },
      {
        q: '对于没有文字的扫描 PDF，会怎样？',
        a: '完全检测不到文字的页面，会在建立索引之后的摘要中被计数并标出——它不会引起错误，但在它被文字识别工具处理、添加文字层之前，搜索永远找不到它。',
      },
    ],
    pl: [
      {
        q: 'Czy same pliki PDF są gdzieś wysyłane do indeksowania?',
        a: 'Nie. Każda strona jest odczytywana przez Twoją przeglądarkę (pdf.js), a zapisywany jest tylko wynikowy tekst, w IndexedDB, bazie danych wbudowanej w przeglądarkę. Plik PDF nigdy nie jest przekazywany, ani nawet kopiowany w inne miejsce na Twoim urządzeniu.',
      },
      {
        q: 'Dlaczego podgląd wyniku nie zawsze się pojawia?',
        a: 'Ponieważ indeks przechowuje tylko tekst, a nie plik — to właśnie utrzymuje go w minimalnym rozmiarze nawet wobec folderu z kilkuset plikami PDF. Dopóki plik pozostaje otwarty w bieżącej karcie, jego podgląd jest wyświetlany; po odświeżeniu strony trzeba go ponownie umieścić, aby zobaczyć go jeszcze raz.',
      },
      {
        q: 'Czy wyszukiwanie rozróżnia wielkość liter i znaki diakrytyczne?',
        a: 'Nie, celowo: wyszukanie „geneve” znajduje też „Genève”, „GENÈVE” albo „genève”. Kilka słów w tym samym wyszukiwaniu musi zostać znalezionych wszystkich na tej samej stronie, w dowolnej kolejności.',
      },
      {
        q: 'Czy wartość taka jak 1’200 znajduje się, wpisując po prostu 1200?',
        a: 'Tak. Wyszukiwanie usuwa szwajcarski apostrof i twardą spację oddzielające tysiące przed porównaniem, więc „1’200”, „1 200” i „1200” odnajdują się nawzajem, zarówno w tekście dokumentu, jak i w tym, co wpisujesz.',
      },
      {
        q: 'Co się dzieje z zeskanowanym plikiem PDF, bez tekstu?',
        a: 'Strona, na której nie wykryto żadnego tekstu, jest liczona i sygnalizowana w podsumowaniu po indeksowaniu — nie powoduje to żadnego błędu, ale pozostanie niemożliwa do znalezienia przez wyszukiwanie, dopóki nie przejdzie przez narzędzie rozpoznawania tekstu, które doda do niej warstwę tekstu.',
      },
    ],
    tr: [
      {
        q: 'Dizinlenmek için PDF’lerin kendisi bir yere mi gönderiliyor?',
        a: 'Hayır. Her sayfa tarayıcınız (pdf.js) tarafından okunur ve yalnızca ondan çıkan metin, tarayıcıya gömülü bir veritabanı olan IndexedDB’de kaydedilir. PDF dosyası hiçbir zaman iletilmez, hatta cihazınızda başka bir yere bile kopyalanmaz.',
      },
      {
        q: 'Bir sonucun önizlemesi neden her zaman görünmüyor?',
        a: 'Çünkü dizin yalnızca metni tutar, dosyayı değil — birkaç yüz PDF içeren bir klasör karşısında bile onu küçük tutan şey budur. Dosya mevcut sekmede açık kaldığı sürece önizlemesi görünür; sayfayı yeniden yükledikten sonra, tekrar görmek için yeniden bırakılması gerekir.',
      },
      {
        q: 'Arama büyük/küçük harf ve aksanları dikkate alıyor mu?',
        a: 'Hayır, bilinçli olarak: «geneve» aramak «Genève», «GENÈVE» veya «genève»yi de bulur. Aynı aramadaki birden çok kelimenin tümü, herhangi bir sırayla, aynı sayfada bulunmalıdır.',
      },
      {
        q: '1’200 gibi bir tutar, yalnızca 1200 yazılarak bulunur mu?',
        a: 'Evet. Arama, karşılaştırmadan önce binlikleri ayıran İsviçre kesme işaretini ve bölünemez boşluğu kaldırır, böylece «1’200», «1 200» ve «1200» hem belgenin metninde hem de yazdığınızda birbirini bulur.',
      },
      {
        q: 'Metni olmayan, taranmış bir PDF’te ne olur?',
        a: 'Hiçbir metin tespit edilmeyen bir sayfa, dizinlemeden sonra özet raporda sayılır ve işaretlenir — bir hataya yol açmaz, ancak ona bir metin katmanı ekleyen metin tanıma aracından geçirilmedikçe arama tarafından bulunamaz kalır.',
      },
    ],
    id: [
      {
        q: 'Apakah berkas PDF itu sendiri dikirim ke suatu tempat untuk diindeks?',
        a: 'Tidak. Setiap halaman dibaca oleh peramban Anda (pdf.js), dan hanya teks hasilnya yang disimpan, di IndexedDB, basis data bawaan peramban. Berkas PDF tidak pernah dikirim, bahkan tidak disalin ke tempat lain di perangkat Anda.',
      },
      {
        q: 'Mengapa pratinjau sebuah hasil pencarian tidak selalu muncul?',
        a: 'Karena indeks hanya menyimpan teks, bukan berkasnya — itulah yang membuatnya tetap sangat kecil bahkan untuk folder berisi ratusan PDF. Selama berkas masih terbuka di tab yang sedang aktif, pratinjaunya ditampilkan; setelah halaman dimuat ulang, berkas perlu dimasukkan kembali untuk melihatnya lagi.',
      },
      {
        q: 'Apakah pencarian memperhatikan huruf besar/kecil dan tanda aksen?',
        a: 'Tidak, dan ini disengaja: mencari «geneve» juga menemukan «Genève», «GENÈVE», atau «genève». Beberapa kata dalam pencarian yang sama harus semuanya ditemukan pada halaman yang sama, dalam urutan apa pun.',
      },
      {
        q: 'Apakah jumlah seperti 1’200 dapat ditemukan hanya dengan mengetik 1200?',
        a: 'Ya. Pencarian menghapus tanda apostrof khas Swiss dan spasi tanpa jeda yang memisahkan ribuan sebelum membandingkan, sehingga «1’200», «1 200», dan «1200» saling ditemukan — baik dalam teks dokumen maupun dalam apa yang Anda ketik.',
      },
      {
        q: 'Apa yang terjadi pada PDF hasil pindai yang tidak memiliki teks?',
        a: 'Halaman tanpa teks yang terdeteksi akan dihitung dan dilaporkan dalam ringkasan setelah pengindeksan — ini tidak menyebabkan kesalahan, tetapi halaman tersebut akan tetap tidak dapat ditemukan oleh pencarian sampai diproses dengan alat pengenalan teks, yang menambahkan lapisan teks padanya.',
      },
    ],
    nl: [
      {
        q: 'Worden de PDF-bestanden zelf ergens naartoe gestuurd om te worden geïndexeerd?',
        a: 'Nee. Elke pagina wordt door uw browser gelezen (pdf.js) en alleen de resulterende tekst wordt opgeslagen, in IndexedDB, een database die in de browser is ingebouwd. Het PDF-bestand wordt nooit verzonden, en zelfs niet naar een andere plek op uw apparaat gekopieerd.',
      },
      {
        q: 'Waarom verschijnt de voorvertoning van een resultaat niet altijd?',
        a: 'Omdat de index alleen de tekst bewaart, niet het bestand — dat is wat de index minuscuul houdt, zelfs bij een map met honderden PDF’s. Zolang het bestand in het huidige tabblad geopend blijft, wordt de voorvertoning ervan getoond; na het herladen van de pagina moet u het opnieuw plaatsen om de voorvertoning weer te zien.',
      },
      {
        q: 'Maakt de zoekfunctie onderscheid tussen hoofdletters/kleine letters en accenten?',
        a: 'Nee, met opzet: zoeken op “geneve” vindt ook “Genève”, “GENÈVE” of “genève”. Meerdere woorden in dezelfde zoekopdracht moeten allemaal op dezelfde pagina worden gevonden, in willekeurige volgorde.',
      },
      {
        q: 'Wordt een waarde zoals 1’200 gevonden als u gewoon 1200 intypt?',
        a: 'Ja. De zoekfunctie verwijdert vóór de vergelijking de Zwitserse apostrof en de onderbrekingsspatie die duizendtallen scheiden, zodat “1’200”, “1 200” en “1200” elkaar vinden, zowel in de tekst van het document als in wat u intypt.',
      },
      {
        q: 'Wat gebeurt er met een gescande PDF zonder tekst?',
        a: 'Een pagina waarop geen enkele tekst is gedetecteerd, wordt na het indexeren geteld en gemeld in de samenvatting — dit veroorzaakt geen fout, maar de pagina blijft onvindbaar via de zoekfunctie zolang ze niet door de tool voor tekstherkenning is gegaan, die er een tekstlaag aan toevoegt.',
      },
    ],
    vi: [
      {
        q: 'Bản thân các tệp PDF có bị gửi đi đâu để lập chỉ mục không?',
        a: 'Không. Mỗi trang được trình duyệt của bạn đọc (pdf.js), và chỉ phần văn bản trích ra từ đó được lưu vào IndexedDB, một cơ sở dữ liệu tích hợp sẵn trong trình duyệt. Tệp PDF không bao giờ được gửi đi, thậm chí cũng không được sao chép sang nơi khác trên thiết bị của bạn.',
      },
      {
        q: 'Vì sao bản xem trước của một kết quả không phải lúc nào cũng hiện ra?',
        a: 'Vì chỉ mục chỉ giữ lại văn bản, không giữ tệp gốc — chính điều đó giúp nó nhỏ gọn ngay cả khi đối diện với một thư mục chứa hàng trăm tệp PDF. Chừng nào tệp còn mở trong thẻ trình duyệt hiện tại, bản xem trước của nó vẫn hiển thị; sau khi tải lại trang, bạn cần thả tệp vào lại để xem lại bản xem trước đó.',
      },
      {
        q: 'Tìm kiếm có phân biệt chữ hoa/thường và dấu không?',
        a: 'Không, đây là điều có chủ đích: tìm «geneve» cũng tìm thấy «Genève», «GENÈVE» hay «genève». Nhiều từ trong cùng một lượt tìm phải cùng xuất hiện trên cùng một trang, theo bất kỳ thứ tự nào.',
      },
      {
        q: 'Một số tiền như 1’200 có được tìm thấy khi chỉ gõ 1200 không?',
        a: 'Có. Trước khi so sánh, tìm kiếm sẽ bỏ dấu phẩy trên kiểu Thụy Sĩ và khoảng trắng không ngắt dùng để phân tách hàng nghìn, vì vậy «1’200», «1 200» và «1200» đều tìm thấy nhau — cả trong văn bản của tài liệu lẫn trong nội dung bạn gõ.',
      },
      {
        q: 'Điều gì xảy ra với một tệp PDF đã scan mà không có văn bản?',
        a: 'Một trang không phát hiện được văn bản nào sẽ được đếm và báo lại trong bản tổng kết sau khi lập chỉ mục — điều này không gây ra lỗi, nhưng trang đó sẽ không thể tìm thấy được cho đến khi được xử lý qua công cụ nhận dạng ký tự, vốn sẽ thêm cho nó một lớp văn bản.',
      },
    ],
  },
}
