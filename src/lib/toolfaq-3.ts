import type { Lang } from './i18n'

export interface ToolFaqEntry {
  q: string
  a: string
}

/**
 * FAQ par outil — catégorie « Éditer & signer ».
 * 3 questions par langue, alignées sur les capacités décrites dans seo.ts (resume)
 * et tools.ts (name/short/tagline). Aucune capacité non sourcée n’est affirmée.
 */
export const toolFaq3: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'modifier-texte': {
    fr: [
      {
        q: 'Comment supprimer ou effacer du texte dans un PDF ?',
        a: 'Cliquez sur le passage, videz le champ, puis validez : le passage apparaît comme « (supprimé) » dans la liste des modifications. Cliquez ensuite sur « Appliquer et télécharger ». Le texte effacé disparaît réellement du fichier, il n’est pas caché sous un rectangle blanc.',
      },
      {
        q: 'Comment écrire un nouveau texte sur un PDF ?',
        a: 'Cet outil corrige le texte déjà présent. Pour écrire à un endroit vide de la page, utilisez l’outil « Annoter PDF », gratuit lui aussi : il ajoute du texte par-dessus le document.',
      },
      {
        q: 'Comment modifier un texte déjà écrit dans un PDF ?',
        a: 'Ouvrez le PDF dans l’outil et cliquez sur le passage à corriger : il devient un champ modifiable. Retapez le texte souhaité, puis téléchargez le fichier corrigé — le texte d’origine est supprimé du document, pas seulement recouvert.',
      },
      {
        q: 'Le texte d’origine reste-t-il récupérable après la modification ?',
        a: 'Non. Contrairement à un rectangle blanc posé par-dessus, l’outil retire réellement l’ancien texte du flux de contenu du PDF avant d’insérer le nouveau. Rien ne subsiste à copier ou à extraire.',
      },
      {
        q: 'Mon document est-il envoyé sur un serveur pour être modifié ?',
        a: 'Non, tout le traitement a lieu localement dans votre navigateur. Le PDF ne quitte jamais votre appareil, ce qui convient aux documents confidentiels, et l’outil est gratuit à l’usage.',
      },
          {
        q: 'Le texte corrigé sera-t-il exactement dans la même police que le texte d’origine ?',
        a: 'Non, la police d’origine n’est jamais réutilisée telle quelle : l’outil choisit la police standard la plus proche (Helvetica, Times ou Courier, avec gras et italique détectés d’après le nom de la police déclarée). Le rendu s’en approche, sans l’égaler parfaitement.',
      },
      {
        q: 'Si je corrige un seul mot sur une page, le reste de la page change-t-il de nature ?',
        a: 'Oui, dès qu’un mot change sur une page, toute la page est transformée en image pour garantir que l’ancien texte a réellement disparu, puis une couche de texte invisible est reconstruite par-dessus pour rester copiable et cherchable. Les pages que vous ne touchez pas restent, elles, en texte vectoriel intact.',
      },
      {
        q: 'Que se passe-t-il si je dépose un PDF scanné, composé uniquement d’images ?',
        a: 'L’outil détecte qu’aucun texte n’est repérable sur aucune page et vous oriente vers l’outil OCR pour rendre le document reconnaissable avant d’y revenir pour corriger le texte.',
      },
    ],
    de: [
      {
        q: 'Wie ändert man bereits geschriebenen Text in einem PDF?',
        a: 'Öffnen Sie das PDF im Werkzeug und klicken Sie auf die zu korrigierende Textstelle: Sie wird bearbeitbar. Tippen Sie den gewünschten Text neu ein und laden Sie das korrigierte PDF herunter — der ursprüngliche Text wird aus dem Dokument entfernt, nicht nur überdeckt.',
      },
      {
        q: 'Bleibt der ursprüngliche Text nach der Änderung noch auffindbar?',
        a: 'Nein. Anders als ein weisses Rechteck, das nur darübergelegt wird, entfernt das Werkzeug den alten Text tatsächlich aus dem Inhaltsstrom des PDF, bevor der neue eingefügt wird. Es bleibt nichts zum Kopieren oder Extrahieren übrig.',
      },
      {
        q: 'Wird mein Dokument zur Bearbeitung an einen Server gesendet?',
        a: 'Nein, die gesamte Verarbeitung erfolgt lokal in Ihrem Browser. Das PDF verlässt Ihr Gerät nie, was sich für vertrauliche Dokumente eignet, und das Werkzeug ist kostenlos nutzbar.',
      },
          {
        q: 'Wird der korrigierte Text genau in derselben Schriftart wie das Original erscheinen?',
        a: 'Nein, die ursprüngliche Schriftart wird nie unverändert weiterverwendet: Das Werkzeug wählt die nächstliegende Standardschrift (Helvetica, Times oder Courier, mit Fett und Kursiv, die anhand des angegebenen Schriftnamens erkannt werden). Das Ergebnis kommt ihr nahe, ohne sie perfekt zu treffen.',
      },
      {
        q: 'Wenn ich nur ein Wort auf einer Seite korrigiere, verändert sich dann die ganze Seite?',
        a: 'Ja, sobald sich ein Wort auf einer Seite ändert, wird die gesamte Seite in ein Bild umgewandelt, um sicherzustellen, dass der alte Text wirklich verschwunden ist; darüber wird dann eine unsichtbare Textebene rekonstruiert, damit die Seite kopierbar und durchsuchbar bleibt. Seiten, die Sie nicht anfassen, bleiben dagegen als intakter Vektortext erhalten.',
      },
      {
        q: 'Was passiert, wenn ich ein gescanntes PDF ablege, das nur aus Bildern besteht?',
        a: 'Das Werkzeug erkennt, dass auf keiner Seite Text auffindbar ist, und verweist Sie auf das OCR-Werkzeug, um das Dokument zunächst erkennbar zu machen, bevor Sie hierher zurückkehren, um den Text zu korrigieren.',
      },
    ],
    it: [
      {
        q: 'Come si modifica un testo già scritto in un PDF?',
        a: 'Apra il PDF nello strumento e clicchi sul passaggio da correggere: diventerà modificabile. Riscriva il testo desiderato e scarichi il file corretto — il testo originale viene eliminato dal documento, non semplicemente coperto.',
      },
      {
        q: 'Il testo originale resta recuperabile dopo la modifica?',
        a: 'No. A differenza di un semplice rettangolo bianco sovrapposto, lo strumento rimuove realmente il vecchio testo dal flusso di contenuto del PDF prima di inserire quello nuovo. Non resta nulla da copiare o estrarre.',
      },
      {
        q: 'Il documento viene inviato a un server per essere modificato?',
        a: 'No, l’intera elaborazione avviene localmente nel Suo browser. Il PDF non lascia mai il Suo dispositivo, il che lo rende adatto a documenti riservati, e lo strumento è gratuito.',
      },
          {
        q: 'Il testo corretto sarà esattamente nello stesso font del testo originale?',
        a: 'No, il font originale non viene mai riutilizzato com’è: lo strumento sceglie il font standard più vicino (Helvetica, Times o Courier, con grassetto e corsivo rilevati dal nome del font dichiarato). Il risultato vi si avvicina, senza eguagliarlo perfettamente.',
      },
      {
        q: 'Se correggo una sola parola su una pagina, il resto della pagina cambia natura?',
        a: 'Sì, non appena una parola cambia su una pagina, l’intera pagina viene trasformata in un’immagine per garantire che il vecchio testo sia davvero scomparso, dopodiché viene ricostruito sopra uno strato di testo invisibile per restare copiabile e ricercabile. Le pagine che non tocca restano invece testo vettoriale intatto.',
      },
      {
        q: 'Cosa succede se deposito un PDF scansionato, composto solo da immagini?',
        a: 'Lo strumento rileva che non c’è testo individuabile su nessuna pagina e La indirizza verso lo strumento OCR per rendere il documento riconoscibile, prima di tornare qui per correggerne il testo.',
      },
    ],
    en: [
      {
        q: 'How do you edit text that’s already written in a PDF?',
        a: 'Open the PDF in the tool and click the passage you want to correct: it becomes an editable field. Retype the text, then download the corrected file — the original text is deleted from the document, not just covered up.',
      },
      {
        q: 'Does the original text stay recoverable after editing?',
        a: 'No. Unlike a plain white box placed on top, the tool actually removes the old text from the PDF’s content stream before inserting the new one. There’s nothing left to copy or extract.',
      },
      {
        q: 'Is the document uploaded to a server to be edited?',
        a: 'No, all processing happens locally in your browser. The PDF never leaves your device, which suits confidential documents, and the tool is free to use.',
      },
          {
        q: 'Will the corrected text be in exactly the same font as the original?',
        a: 'No, the original font is never reused as-is: the tool picks the closest standard font (Helvetica, Times, or Courier, with bold and italic detected from the declared font name). The result comes close without matching it perfectly.',
      },
      {
        q: 'If I fix just one word on a page, does the rest of the page change in nature?',
        a: 'Yes, as soon as one word changes on a page, the whole page is turned into an image to guarantee the old text is genuinely gone, and an invisible text layer is then rebuilt on top of it so the page stays copyable and searchable. Pages you don’t touch stay as intact vector text.',
      },
      {
        q: 'What happens if I drop in a scanned PDF made up only of images?',
        a: 'The tool detects that no text can be found on any page and points you to the OCR tool to make the document recognizable first, before you come back here to fix its text.',
      },
    ],
    es: [
      {
        q: '¿Cómo modificar un texto ya escrito en un PDF?',
        a: 'Abra el PDF en la herramienta y haga clic en el pasaje a corregir: se convierte en un campo editable. Vuelva a escribir el texto deseado y luego descargue el archivo corregido — el texto original se elimina del documento, no solo se cubre.',
      },
      {
        q: '¿El texto original sigue siendo recuperable después de la modificación?',
        a: 'No. A diferencia de un rectángulo blanco colocado por encima, la herramienta retira realmente el texto antiguo del flujo de contenido del PDF antes de insertar el nuevo. No queda nada que copiar ni extraer.',
      },
      {
        q: '¿Se envía mi documento a un servidor para modificarlo?',
        a: 'No, todo el procesamiento se realiza localmente en su navegador. El PDF nunca sale de su dispositivo, lo que conviene para documentos confidenciales, y la herramienta es gratuita de usar.',
      },
      {
        q: '¿El texto corregido tendrá exactamente la misma fuente que el texto original?',
        a: 'No, la fuente original nunca se reutiliza tal cual: la herramienta elige la fuente estándar más cercana (Helvetica, Times o Courier, con negrita y cursiva detectadas según el nombre de la fuente declarada). El resultado se aproxima, sin igualarla perfectamente.',
      },
      {
        q: 'Si corrijo una sola palabra en una página, ¿cambia de naturaleza el resto de la página?',
        a: 'Sí, en cuanto una palabra cambia en una página, toda la página se transforma en imagen para garantizar que el texto antiguo realmente ha desaparecido, y luego se reconstruye una capa de texto invisible por encima para que siga siendo copiable y buscable. Las páginas que no toca permanecen en texto vectorial intacto.',
      },
      {
        q: '¿Qué ocurre si deposito un PDF escaneado, compuesto únicamente de imágenes?',
        a: 'La herramienta detecta que no se localiza ningún texto en ninguna página y le orienta hacia la herramienta OCR para hacer el documento reconocible antes de volver aquí a corregir el texto.',
      },
    ],
    pt: [
      {
        q: 'Como alterar um texto já escrito em um PDF?',
        a: 'Abra o PDF na ferramenta e clique no trecho a corrigir: ele vira um campo editável. Digite de novo o texto desejado e depois baixe o arquivo corrigido — o texto original é removido do documento, não apenas coberto.',
      },
      {
        q: 'O texto original continua recuperável depois da alteração?',
        a: 'Não. Ao contrário de um retângulo branco colocado por cima, a ferramenta retira de verdade o texto antigo do fluxo de conteúdo do PDF antes de inserir o novo. Não sobra nada a copiar nem a extrair.',
      },
      {
        q: 'O meu documento é enviado a um servidor para ser alterado?',
        a: 'Não, todo o processamento é feito localmente no seu navegador. O PDF nunca sai do seu dispositivo, o que convém a documentos confidenciais, e a ferramenta é gratuita.',
      },
      {
        q: 'O texto corrigido terá exatamente a mesma fonte que o texto original?',
        a: 'Não, a fonte original nunca é reutilizada como está: a ferramenta escolhe a fonte padrão mais próxima (Helvetica, Times ou Courier, com negrito e itálico detectados pelo nome da fonte declarada). O resultado se aproxima, sem igualá-la perfeitamente.',
      },
      {
        q: 'Se eu corrigir uma única palavra em uma página, o resto da página muda de natureza?',
        a: 'Sim, assim que uma palavra muda em uma página, a página inteira é transformada em imagem para garantir que o texto antigo realmente desapareceu, e depois uma camada de texto invisível é reconstruída por cima para que continue copiável e pesquisável. As páginas em que você não mexe permanecem em texto vetorial intacto.',
      },
      {
        q: 'O que acontece se eu depositar um PDF digitalizado, composto só de imagens?',
        a: 'A ferramenta detecta que nenhum texto foi localizado em nenhuma página e orienta você para a ferramenta de OCR, para tornar o documento reconhecível antes de voltar aqui e corrigir o texto.',
      },
    ],
    hi: [
      {
        q: 'PDF में पहले से लिखा टेक्स्ट कैसे बदलें?',
        a: 'PDF को टूल में खोलें और जिस अंश को सुधारना है उस पर क्लिक करें: वह संपादित होने वाला फ़ील्ड बन जाता है। मनचाहा टेक्स्ट दोबारा लिखें, फिर सुधरी हुई फ़ाइल डाउनलोड करें — मूल टेक्स्ट दस्तावेज़ से हटा दिया जाता है, सिर्फ़ ढका नहीं जाता।',
      },
      {
        q: 'क्या बदलने के बाद मूल टेक्स्ट वापस पाया जा सकता है?',
        a: 'नहीं। ऊपर रखे सफ़ेद आयत के उलट, टूल नया टेक्स्ट डालने से पहले पुराना टेक्स्ट PDF की सामग्री-धारा से सचमुच हटा देता है। कॉपी या निकालने को कुछ नहीं बचता।',
      },
      {
        q: 'क्या मेरा दस्तावेज़ बदलने के लिए किसी सर्वर को भेजा जाता है?',
        a: 'नहीं, सारी प्रक्रिया स्थानीय रूप से आपके ब्राउज़र में होती है। PDF कभी आपका डिवाइस नहीं छोड़ती, जो गोपनीय दस्तावेज़ों के लिए ठीक है, और टूल उपयोग में मुफ़्त है।',
      },
      {
        q: 'क्या सुधारा गया टेक्स्ट ठीक मूल टेक्स्ट वाले फ़ॉन्ट में होगा?',
        a: 'नहीं, मूल फ़ॉन्ट जैसा है वैसा कभी दोबारा इस्तेमाल नहीं होता: टूल सबसे नज़दीकी मानक फ़ॉन्ट चुनता है (Helvetica, Times या Courier, घोषित फ़ॉन्ट के नाम से पहचाने गए बोल्ड और इटैलिक के साथ)। रेंडर उसके पास पहुँचता है, पर उसकी बराबरी पूरी तरह नहीं करता।',
      },
      {
        q: 'अगर मैं पृष्ठ पर सिर्फ़ एक शब्द सुधारूँ तो क्या बाकी पृष्ठ की प्रकृति बदल जाती है?',
        a: 'हाँ, पृष्ठ पर एक भी शब्द बदलते ही पूरा पृष्ठ इमेज में बदल दिया जाता है ताकि पक्का हो कि पुराना टेक्स्ट सचमुच ग़ायब हो गया, फिर उसके ऊपर एक अदृश्य टेक्स्ट परत दोबारा बनाई जाती है ताकि वह कॉपी और खोजने योग्य रहे। जिन पृष्ठों को आप नहीं छूते वे वेक्टर टेक्स्ट में जस के तस रहते हैं।',
      },
      {
        q: 'अगर मैं सिर्फ़ इमेज से बनी स्कैन की हुई PDF छोड़ूँ तो क्या होता है?',
        a: 'टूल पहचान लेता है कि किसी भी पृष्ठ पर कोई टेक्स्ट नहीं मिला और आपको OCR टूल की ओर भेजता है, ताकि दस्तावेज़ पहचाने जाने योग्य बने और फिर आप टेक्स्ट सुधारने लौट सकें।',
      },
    ],
    ar: [
      {
        q: 'كيف أعدّل نصًا مكتوبًا أصلًا في ملف PDF؟',
        a: 'افتح ملف PDF في الأداة وانقر على المقطع المراد تصحيحه: فيصبح حقلًا قابلًا للتعديل. أعد كتابة النص المطلوب، ثم نزّل الملف المصحَّح — فيُحذف النص الأصلي من المستند، لا يُغطّى فحسب.',
      },
      {
        q: 'هل يبقى النص الأصلي قابلًا للاسترجاع بعد التعديل؟',
        a: 'لا. فبخلاف مستطيل أبيض موضوع فوقه، تزيل الأداة النص القديم فعليًا من تدفق محتوى ملف PDF قبل إدراج الجديد. فلا يبقى شيء يُنسخ أو يُستخرج.',
      },
      {
        q: 'هل يُرسل مستندي إلى خادم ليُعدَّل؟',
        a: 'لا، تجري المعالجة كلها محليًا داخل متصفحك. ولا يغادر ملف PDF جهازك أبدًا، وهذا يناسب المستندات السرية، والأداة مجانية الاستخدام.',
      },
      {
        q: 'هل سيكون النص المصحَّح بالخط نفسه تمامًا للنص الأصلي؟',
        a: 'لا، فلا يُعاد استخدام الخط الأصلي كما هو أبدًا: تختار الأداة أقرب خط قياسي (Helvetica أو Times أو Courier، مع رصد الخط الغامق والمائل من اسم الخط المعلن). ويقترب العرض منه دون أن يطابقه تمامًا.',
      },
      {
        q: 'إذا صحّحت كلمة واحدة في صفحة، فهل تتغير طبيعة بقية الصفحة؟',
        a: 'نعم، بمجرد أن تتغير كلمة في صفحة، تُحوَّل الصفحة كلها إلى صورة لضمان أن النص القديم اختفى فعلًا، ثم تُعاد بناء طبقة نص غير مرئية فوقها لتبقى قابلة للنسخ والبحث. أما الصفحات التي لا تلمسها فتبقى بنص متجهي سليم.',
      },
      {
        q: 'ماذا يحدث إذا أفلتّ ملف PDF ممسوحًا ضوئيًا، مكوّنًا من صور فقط؟',
        a: 'ترصد الأداة أنه لا يوجد أي نص يمكن رصده في أي صفحة وتوجّهك إلى أداة OCR لجعل المستند قابلًا للتعرّف قبل العودة إلى هنا لتصحيح النص.',
      },
    ],
    th: [
      {
        q: 'แก้ไขข้อความที่เขียนไว้แล้วใน PDF ได้อย่างไร',
        a: 'เปิด PDF ในเครื่องมือ แล้วคลิกที่ข้อความที่ต้องการแก้ ข้อความนั้นจะกลายเป็นช่องที่แก้ไขได้ พิมพ์ข้อความที่ต้องการ แล้วดาวน์โหลดไฟล์ที่แก้ไขแล้ว ข้อความเดิมถูกลบออกจากเอกสาร ไม่ใช่เพียงถูกปิดทับ',
      },
      {
        q: 'ข้อความเดิมยังกู้คืนได้หรือไม่หลังแก้ไข',
        a: 'ไม่ ต่างจากสี่เหลี่ยมสีขาวที่วางทับ เครื่องมือนำข้อความเดิมออกจากสตรีมเนื้อหาของ PDF จริงก่อนแทรกข้อความใหม่ ไม่เหลืออะไรให้คัดลอกหรือดึงออก',
      },
      {
        q: 'เอกสารของฉันถูกส่งไปยังเซิร์ฟเวอร์เพื่อแก้ไขหรือไม่',
        a: 'ไม่ การประมวลผลทั้งหมดเกิดขึ้นในเครื่องของคุณในเบราว์เซอร์ PDF ไม่เคยออกจากอุปกรณ์ จึงเหมาะกับเอกสารลับ และเครื่องมือนี้ใช้ฟรี',
      },
      {
        q: 'ข้อความที่แก้จะใช้แบบอักษรเดียวกับข้อความเดิมทุกประการหรือไม่',
        a: 'ไม่ แบบอักษรเดิมไม่เคยถูกนำมาใช้ซ้ำตามที่เป็น เครื่องมือเลือกแบบอักษรมาตรฐานที่ใกล้เคียงที่สุด (Helvetica, Times หรือ Courier โดยตรวจจับตัวหนาและตัวเอียงจากชื่อแบบอักษรที่ระบุ) ผลลัพธ์ใกล้เคียง แต่ไม่เหมือนทุกประการ',
      },
      {
        q: 'หากฉันแก้เพียงคำเดียวในหน้า ส่วนที่เหลือของหน้าเปลี่ยนลักษณะหรือไม่',
        a: 'ใช่ เมื่อคำใดคำหนึ่งในหน้าเปลี่ยน ทั้งหน้าจะถูกแปลงเป็นรูปภาพ เพื่อรับประกันว่าข้อความเดิมหายไปจริง จากนั้นสร้างชั้นข้อความที่มองไม่เห็นซ้อนไว้ด้านบนเพื่อให้คัดลอกและค้นหาได้ ส่วนหน้าที่คุณไม่ได้แตะต้องยังคงเป็นข้อความเวกเตอร์เดิม',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากฉันวาง PDF ที่สแกนซึ่งประกอบด้วยรูปภาพเท่านั้น',
        a: 'เครื่องมือตรวจพบว่าไม่มีข้อความในหน้าใดเลย และแนะนำให้ไปที่เครื่องมือ OCR เพื่อทำให้เอกสารรู้จำได้ก่อน แล้วกลับมาแก้ไขข้อความ',
      },
    ],
    ja: [
      {
        q: 'PDFにすでに書かれているテキストを、変更するには？',
        a: 'ツールでPDFを開き、直したい箇所をクリックします。そこが編集できる欄になります。必要なテキストを入力し直して、修正したファイルをダウンロードしてください。元のテキストは、覆われるだけでなく、ドキュメントから取り除かれます。',
      },
      {
        q: '変更したあとも、元のテキストは復元できますか？',
        a: 'いいえ。上に置いた白い四角形と違って、ツールは、新しいテキストを挿入する前に、PDFのコンテンツストリームから、古いテキストを本当に取り除きます。コピーも抽出もできるものは、何も残りません。',
      },
      {
        q: '変更のために、ドキュメントはサーバーに送られますか？',
        a: 'いいえ。処理はすべて、お使いのブラウザーでローカルに行われます。PDFがデバイスの外に出ることは決してなく、機密性の高いドキュメントに向いています。ツールは無料です。',
      },
      {
        q: '修正したテキストは、元のテキストとまったく同じフォントになりますか？',
        a: 'いいえ。元のフォントが、そのまま再利用されることはありません。ツールは、最も近い標準フォント（Helvetica、Times、Courier）を選びます。太字と斜体は、宣言されているフォント名から検出されます。結果は近いものになりますが、完全に同じにはなりません。',
      },
      {
        q: 'ページの中の1語だけを直した場合、そのページの残りの性質も変わりますか？',
        a: 'はい。ページの中の1語が変わると、古いテキストが本当に消えたことを確実にするため、ページ全体が画像に変換されます。そのあと、見えないテキストレイヤーが上に再構築され、コピーも検索もできるままになります。手を加えなかったページは、そのまま、ベクターのテキストとして残ります。',
      },
      {
        q: '画像だけで構成された、スキャンしたPDFをドロップすると、どうなりますか？',
        a: 'ツールは、どのページにもテキストが見つからなかったことを検出し、OCRツールへ案内します。ドキュメントを認識できる状態にしてから、ここに戻って、テキストを修正してください。',
      },
    ],
    uk: [
      {
        q: 'Як змінити текст, що вже написаний у PDF?',
        a: 'Відкрийте PDF в інструменті й натисніть на фрагмент, який треба виправити: він стає полем, придатним для редагування. Введіть потрібний текст заново, а потім завантажте виправлений файл: початковий текст видаляється з документа, а не просто закривається.',
      },
      {
        q: 'Чи початковий текст залишається відновлюваним після зміни?',
        a: 'Ні. На відміну від білого прямокутника, накладеного зверху, інструмент справді прибирає старий текст із потоку вмісту PDF перед вставленням нового. Нічого не залишається, щоб скопіювати чи витягти.',
      },
      {
        q: 'Чи мій документ надсилається на сервер, щоб його змінити?',
        a: 'Ні, уся обробка відбувається локально у Вашому браузері. PDF ніколи не залишає Вашого пристрою, що підходить для конфіденційних документів, а інструмент безкоштовний у користуванні.',
      },
      {
        q: 'Чи виправлений текст буде точно тим самим шрифтом, що й початковий?',
        a: 'Ні, початковий шрифт ніколи не використовується повторно як є: інструмент обирає найближчий стандартний шрифт (Helvetica, Times чи Courier, із напівжирним і курсивом, виявленими за назвою оголошеного шрифту). Вигляд наближається до нього, не збігаючись ідеально.',
      },
      {
        q: 'Якщо я виправлю лише одне слово на сторінці, чи змінить решта сторінки свою природу?',
        a: 'Так, щойно на сторінці змінюється слово, уся сторінка перетворюється на зображення, щоб гарантувати, що старий текст справді зник, а потім поверх відновлюється невидимий текстовий шар, щоб залишатися придатною для копіювання й пошуку. Сторінки, яких Ви не торкаєтеся, залишаються з недоторканим векторним текстом.',
      },
      {
        q: 'Що буде, якщо я перетягну відсканований PDF, складений лише із зображень?',
        a: 'Інструмент виявляє, що на жодній сторінці немає тексту, і спрямовує Вас до інструмента OCR, щоб зробити документ розпізнаваним, перш ніж повернутися сюди виправляти текст.',
      },
    ],
    ko: [
      {
        q: 'PDF에 이미 쓰여 있는 텍스트를 수정하려면 어떻게 하나요?',
        a: '도구에서 PDF를 열고 고치려는 문구를 클릭하세요. 편집할 수 있는 입력란으로 바뀝니다. 원하는 텍스트를 다시 입력한 뒤 수정된 파일을 내려받으세요. 원본 텍스트는 단순히 덮이는 것이 아니라 문서에서 제거됩니다.',
      },
      {
        q: '수정한 뒤에도 원본 텍스트를 되살릴 수 있나요?',
        a: '아니요. 위에 흰색 사각형을 올리는 방식과 달리, 도구는 새 텍스트를 넣기 전에 PDF의 콘텐츠 스트림에서 이전 텍스트를 실제로 제거합니다. 복사하거나 추출할 것이 남지 않습니다.',
      },
      {
        q: '문서를 수정하기 위해 서버로 전송되나요?',
        a: '아니요, 모든 처리는 브라우저에서 로컬로 이루어집니다. PDF는 기기 밖으로 나가지 않으므로 기밀 문서에 적합하며, 도구는 무료입니다.',
      },
      {
        q: '수정한 텍스트는 원본 텍스트와 정확히 같은 글꼴이 되나요?',
        a: '아니요, 원래 글꼴을 그대로 다시 사용하지는 않습니다. 도구는 가장 가까운 표준 글꼴(Helvetica, Times 또는 Courier이며, 굵게와 기울임은 선언된 글꼴 이름으로 감지)을 선택합니다. 결과는 비슷하지만 완전히 같지는 않습니다.',
      },
      {
        q: '한 페이지에서 단어 하나만 고쳐도 페이지의 나머지 부분의 성격이 바뀌나요?',
        a: '네, 한 페이지에서 단어 하나라도 바뀌면 이전 텍스트가 실제로 사라졌음을 보장하기 위해 페이지 전체가 이미지로 변환되고, 그 위에 보이지 않는 텍스트 레이어가 다시 만들어져 복사하고 검색할 수 있게 유지됩니다. 손대지 않은 페이지는 벡터 텍스트 그대로 유지됩니다.',
      },
      {
        q: '이미지로만 이루어진 스캔한 PDF를 올리면 어떻게 되나요?',
        a: '도구가 어떤 페이지에서도 텍스트를 찾지 못했음을 감지하고, 문서를 인식할 수 있게 만든 뒤 이곳으로 돌아와 텍스트를 수정할 수 있도록 OCR 도구로 안내합니다.',
      },
    ],
    ru: [
      {
        q: 'Как изменить текст, уже написанный в PDF?',
        a: 'Откройте PDF в инструменте и нажмите на фрагмент, который нужно исправить: он становится редактируемым полем. Введите нужный текст заново, затем скачайте исправленный файл — исходный текст удаляется из документа, а не просто закрывается.',
      },
      {
        q: 'Можно ли восстановить исходный текст после изменения?',
        a: 'Нет. В отличие от белого прямоугольника, положенного поверх, инструмент действительно убирает прежний текст из потока содержимого PDF, прежде чем вставить новый. Ничего не остаётся, что можно было бы скопировать или извлечь.',
      },
      {
        q: 'Отправляется ли мой документ на сервер для изменения?',
        a: 'Нет, вся обработка происходит локально в вашем браузере. PDF никогда не покидает ваше устройство, что подходит для конфиденциальных документов, а инструмент бесплатен в использовании.',
      },
      {
        q: 'Будет ли исправленный текст набран точно тем же шрифтом, что и исходный?',
        a: 'Нет, исходный шрифт никогда не используется повторно как есть: инструмент выбирает ближайший стандартный шрифт (Helvetica, Times или Courier, с полужирным начертанием и курсивом, определяемыми по названию объявленного шрифта). Результат близок к нему, но не совпадает полностью.',
      },
      {
        q: 'Если я исправлю одно слово на странице, изменится ли характер остальной части страницы?',
        a: 'Да, как только на странице меняется слово, вся страница превращается в изображение, чтобы гарантировать, что прежний текст действительно исчез, а затем поверх заново создаётся невидимый текстовый слой, чтобы текст оставался копируемым и доступным для поиска. Страницы, которых вы не касаетесь, остаются нетронутым векторным текстом.',
      },
      {
        q: 'Что будет, если загрузить отсканированный PDF, состоящий только из изображений?',
        a: 'Инструмент определяет, что ни на одной странице не найдено текста, и направляет вас к инструменту OCR, чтобы сделать документ распознаваемым, а затем вернуться сюда исправлять текст.',
      },
    ],
    zh: [
      {
        q: '如何修改 PDF 中已经写好的文字？',
        a: '在工具中打开 PDF，点击需要更正的文字：它会变成可以修改的输入框。重新输入想要的文字，然后下载更正后的文件——原有的文字会从文档中被删除，而不是仅仅被盖住。',
      },
      {
        q: '修改之后，原有的文字还能被找回吗？',
        a: '不能。与盖在上面的白色矩形不同，工具会在插入新文字之前，真正把旧文字从 PDF 的内容流中移除。没有任何东西留下来可供复制或提取。',
      },
      {
        q: '我的文档会被发送到服务器来修改吗？',
        a: '不会，全部处理都在您浏览器的本地进行。PDF 绝不会离开您的设备，这适合保密的文档，而且这个工具使用免费。',
      },
      {
        q: '更正后的文字，会和原来的文字使用完全相同的字体吗？',
        a: '不会，原有的字体从不会被原样重新使用：工具会选择最接近的标准字体（Helvetica、Times 或 Courier，粗体和斜体根据所声明的字体名称检测）。效果接近，但无法完全等同。',
      },
      {
        q: '如果我只改页面上的一个词，页面的其余部分会改变性质吗？',
        a: '会的，只要页面上有一个词发生变化，整页就会被转换为图像，以确保旧文字真正消失，然后在其上重建一层不可见的文字层，使其仍可复制和搜索。而您没有触及的页面，则保持完好的矢量文字。',
      },
      {
        q: '如果我放入的是只由图像组成的扫描 PDF，会怎样？',
        a: '工具会检测到在任何一页上都没有可识别的文字，并引导您去使用 OCR 工具，让文档变得可以识别，然后再回到这里更正文字。',
      },
    ],
    pl: [
      {
        q: 'Jak zmienić tekst już zapisany w pliku PDF?',
        a: 'Otwórz plik PDF w narzędziu i kliknij fragment do poprawienia: zamienia się w edytowalne pole. Wpisz ponownie żądany tekst, a następnie pobierz poprawiony plik — oryginalny tekst zostaje usunięty z dokumentu, a nie tylko zakryty.',
      },
      {
        q: 'Czy oryginalny tekst pozostaje odzyskiwalny po zmianie?',
        a: 'Nie. W przeciwieństwie do białego prostokąta nałożonego na wierzch, narzędzie naprawdę usuwa stary tekst ze strumienia treści pliku PDF, zanim wstawi nowy. Nic nie zostaje do skopiowania ani do wyodrębnienia.',
      },
      {
        q: 'Czy mój dokument jest wysyłany na serwer, aby zostać zmienionym?',
        a: 'Nie, całe przetwarzanie odbywa się lokalnie w Twojej przeglądarce. Plik PDF nigdy nie opuszcza Twojego urządzenia, co jest odpowiednie dla dokumentów poufnych, a narzędzie jest darmowe.',
      },
      {
        q: 'Czy poprawiony tekst będzie miał dokładnie tę samą czcionkę co oryginalny?',
        a: 'Nie, oryginalna czcionka nigdy nie jest ponownie użyta w niezmienionej postaci: narzędzie wybiera najbliższą czcionkę standardową (Helvetica, Times lub Courier, z pogrubieniem i kursywą wykrywanymi po nazwie zadeklarowanej czcionki). Wynik jest zbliżony, ale nie identyczny.',
      },
      {
        q: 'Jeśli poprawię jedno słowo na stronie, czy reszta strony zmienia charakter?',
        a: 'Tak, gdy tylko jedno słowo zmienia się na stronie, cała strona zostaje przekształcona w obraz, aby zagwarantować, że stary tekst naprawdę zniknął, a następnie na wierzchu odtwarzana jest niewidoczna warstwa tekstu, aby pozostała kopiowalna i przeszukiwalna. Strony, których nie dotykasz, pozostają w niezmienionym tekście wektorowym.',
      },
      {
        q: 'Co się dzieje, jeśli umieszczę zeskanowany plik PDF, złożony tylko z obrazów?',
        a: 'Narzędzie wykrywa, że żaden tekst nie został znaleziony na żadnej stronie, i kieruje Cię do narzędzia OCR, aby uczynić dokument rozpoznawalnym, zanim wrócisz tu poprawić tekst.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’te zaten yazılmış bir metin nasıl değiştirilir?',
        a: 'PDF’i araçta açın ve düzeltilecek bölüme tıklayın: düzenlenebilir bir alana dönüşür. İstenen metni yeniden yazın, ardından düzeltilmiş dosyayı indirin — orijinal metin, yalnızca kapatılmak yerine belgeden kaldırılır.',
      },
      {
        q: 'Değişiklikten sonra orijinal metin kurtarılabilir kalıyor mu?',
        a: 'Hayır. Üzerine yerleştirilen beyaz bir dikdörtgenin aksine, araç yenisini eklemeden önce eski metni PDF’in içerik akışından gerçekten kaldırır. Kopyalanacak veya çıkarılacak hiçbir şey kalmaz.',
      },
      {
        q: 'Belgem değiştirilmek için bir sunucuya mı gönderiliyor?',
        a: 'Hayır, tüm işlem tarayıcınızda yerel olarak yapılır. PDF cihazınızdan asla çıkmaz, bu da gizli belgeler için uygundur, ve araç ücretsizdir.',
      },
      {
        q: 'Düzeltilen metin, orijinal metinle tam olarak aynı yazı tipine sahip olacak mı?',
        a: 'Hayır, orijinal yazı tipi hiçbir zaman olduğu gibi yeniden kullanılmaz: araç en yakın standart yazı tipini seçer (Helvetica, Times veya Courier, bildirilen yazı tipi adından tespit edilen kalın ve italikle birlikte). Sonuç ona yaklaşır, tam olarak eşleşmeden.',
      },
      {
        q: 'Bir sayfada tek bir kelimeyi düzeltirsem, sayfanın geri kalanının doğası değişir mi?',
        a: 'Evet, bir sayfada bir kelime değiştiği anda, eski metnin gerçekten kaybolduğunu garanti etmek için tüm sayfa bir görüntüye dönüştürülür, ardından kopyalanabilir ve aranabilir kalması için üzerine görünmez bir metin katmanı yeniden oluşturulur. Dokunmadığınız sayfalar bozulmamış vektörel metin olarak kalır.',
      },
      {
        q: 'Yalnızca görsellerden oluşan, taranmış bir PDF bırakırsam ne olur?',
        a: 'Araç, hiçbir sayfada metin bulunamadığını tespit eder ve belgeyi tanınabilir hale getirmek için sizi OCR aracına yönlendirir, ardından buraya dönüp metni düzeltebilirsiniz.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara mengubah teks yang sudah tertulis dalam PDF?',
        a: 'Buka PDF di alat ini dan klik bagian yang ingin diperbaiki: bagian itu menjadi kolom yang dapat diedit. Ketik ulang teks yang diinginkan, lalu unduh berkas yang telah diperbaiki — teks aslinya dihapus dari dokumen, bukan hanya ditutupi.',
      },
      {
        q: 'Apakah teks asli masih dapat dipulihkan setelah diubah?',
        a: 'Tidak. Berbeda dengan persegi putih yang ditempelkan di atasnya, alat ini benar-benar menghapus teks lama dari alur isi PDF sebelum menyisipkan yang baru. Tidak ada yang tersisa untuk disalin atau diekstrak.',
      },
      {
        q: 'Apakah dokumen saya dikirim ke server untuk diubah?',
        a: 'Tidak, seluruh pemrosesan berlangsung secara lokal di peramban Anda. PDF tidak pernah meninggalkan perangkat Anda, yang cocok untuk dokumen rahasia, dan alat ini gratis digunakan.',
      },
      {
        q: 'Apakah teks yang diperbaiki akan menggunakan font yang persis sama dengan teks asli?',
        a: 'Tidak, font asli tidak pernah digunakan kembali persis: alat ini memilih font standar yang paling mendekati (Helvetica, Times, atau Courier, dengan tebal dan miring terdeteksi dari nama font yang tercantum). Tampilannya mendekati, tanpa menyamai sepenuhnya.',
      },
      {
        q: 'Jika saya memperbaiki satu kata saja pada suatu halaman, apakah sisa halaman ikut berubah sifatnya?',
        a: 'Ya, begitu satu kata berubah pada suatu halaman, seluruh halaman diubah menjadi gambar untuk memastikan teks lama benar-benar hilang, lalu lapisan teks tak terlihat dibangun kembali di atasnya agar tetap dapat disalin dan dicari. Halaman yang tidak Anda sentuh tetap berupa teks vektor utuh.',
      },
      {
        q: 'Apa yang terjadi jika saya mengunggah PDF hasil pindai, yang hanya terdiri dari gambar?',
        a: 'Alat ini mendeteksi bahwa tidak ada teks yang dapat dikenali pada halaman mana pun dan mengarahkan Anda ke alat OCR untuk membuat dokumen dapat dikenali sebelum kembali ke sini untuk memperbaiki teksnya.',
      },
    ],
    nl: [
      {
        q: 'Hoe wijzig ik tekst die al in een PDF is geschreven?',
        a: 'Open de PDF in de tool en klik op het te corrigeren gedeelte: het wordt een bewerkbaar veld. Typ de gewenste tekst opnieuw in en download vervolgens het gecorrigeerde bestand — de oorspronkelijke tekst wordt uit het document verwijderd, niet alleen bedekt.',
      },
      {
        q: 'Blijft de oorspronkelijke tekst na de wijziging terug te vinden?',
        a: 'Nee. In tegenstelling tot een wit vlak dat er gewoon overheen wordt geplaatst, verwijdert de tool de oude tekst daadwerkelijk uit de inhoudsstroom van de PDF voordat de nieuwe wordt ingevoegd. Er blijft niets over om te kopiëren of te extraheren.',
      },
      {
        q: 'Wordt mijn document naar een server verzonden om te worden gewijzigd?',
        a: 'Nee, de hele verwerking gebeurt lokaal in uw browser. De PDF verlaat uw apparaat nooit, wat geschikt is voor vertrouwelijke documenten, en de tool is gratis te gebruiken.',
      },
      {
        q: 'Wordt de gecorrigeerde tekst in exact hetzelfde lettertype als het origineel weergegeven?',
        a: 'Nee, het oorspronkelijke lettertype wordt nooit ongewijzigd hergebruikt: de tool kiest het dichtstbijzijnde standaardlettertype (Helvetica, Times of Courier, met vet en cursief gedetecteerd aan de hand van de opgegeven lettertypenaam). Het resultaat komt dichtbij, zonder het perfect te evenaren.',
      },
      {
        q: 'Als ik maar één woord op een pagina corrigeer, verandert dan de aard van de rest van de pagina?',
        a: 'Ja, zodra één woord op een pagina verandert, wordt de hele pagina omgezet in een afbeelding om te garanderen dat de oude tekst echt verdwenen is, waarna daarboven een onzichtbare tekstlaag wordt gereconstrueerd zodat de pagina kopieerbaar en doorzoekbaar blijft. Pagina’s die u niet aanraakt, blijven intacte vectortekst.',
      },
      {
        q: 'Wat gebeurt er als ik een gescande PDF plaats, die alleen uit afbeeldingen bestaat?',
        a: 'De tool detecteert dat op geen enkele pagina tekst te vinden is en verwijst u naar de OCR-tool om het document eerst herkenbaar te maken, voordat u hierheen terugkeert om de tekst te corrigeren.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để sửa một đoạn văn bản đã có sẵn trong PDF?',
        a: 'Mở tệp PDF trong công cụ và nhấp vào đoạn cần sửa: đoạn đó trở thành một trường có thể chỉnh sửa. Gõ lại văn bản mong muốn, sau đó tải xuống tệp đã sửa — văn bản gốc bị xóa khỏi tài liệu, chứ không chỉ bị che đi.',
      },
      {
        q: 'Văn bản gốc có còn khôi phục được sau khi sửa không?',
        a: 'Không. Khác với việc chỉ đặt một hình chữ nhật trắng đè lên trên, công cụ thực sự loại bỏ văn bản cũ khỏi luồng nội dung của PDF trước khi chèn văn bản mới. Không còn gì để sao chép hay trích xuất.',
      },
      {
        q: 'Tài liệu của tôi có bị gửi lên máy chủ để chỉnh sửa không?',
        a: 'Không, toàn bộ quá trình xử lý diễn ra cục bộ ngay trong trình duyệt của bạn. Tệp PDF không bao giờ rời khỏi thiết bị của bạn, phù hợp với tài liệu bảo mật, và công cụ này miễn phí sử dụng.',
      },
      {
        q: 'Văn bản đã sửa có dùng chính xác cùng phông chữ với văn bản gốc không?',
        a: 'Không, phông chữ gốc không bao giờ được tái sử dụng nguyên trạng: công cụ chọn phông chữ chuẩn gần nhất (Helvetica, Times hoặc Courier, với chữ đậm và chữ nghiêng được nhận diện theo tên phông chữ khai báo). Kết quả hiển thị gần giống nhưng không hoàn toàn khớp.',
      },
      {
        q: 'Nếu tôi chỉ sửa một từ trên một trang, phần còn lại của trang đó có thay đổi bản chất không?',
        a: 'Có, ngay khi một từ trên trang thay đổi, cả trang được chuyển thành hình ảnh để đảm bảo văn bản cũ thực sự biến mất, sau đó một lớp văn bản vô hình được dựng lại phía trên để trang vẫn có thể sao chép và tìm kiếm được. Còn những trang bạn không đụng đến vẫn giữ nguyên dạng văn bản vector.',
      },
      {
        q: 'Điều gì xảy ra nếu tôi thả vào một PDF đã quét, chỉ gồm toàn hình ảnh?',
        a: 'Công cụ phát hiện không có văn bản nào có thể nhận dạng trên bất kỳ trang nào và hướng bạn đến công cụ OCR để làm cho tài liệu có thể nhận dạng được, trước khi quay lại đây để sửa văn bản.',
      },
    ],
  },
  editer: {
    fr: [
      {
        q: 'Quels types d’annotations puis-je ajouter à un PDF avec cet outil ?',
        a: 'Du texte libre à un endroit précis (Helvetica, Times ou Courier, en gras si besoin), du surlignage en quatre couleurs, du dessin à main levée, des formes (rectangle, ellipse, ligne, flèche), des coches et des croix pour remplir un formulaire papier, et une image en guise de tampon. Tout se fait directement à l’écran, sans logiciel à installer.',
      },
      {
        q: 'Puis-je surligner un contrat ou annoter un devis avant de le renvoyer ?',
        a: 'Oui, c’est un usage courant : surlignez les clauses à discuter, ajoutez des commentaires en marge ou tamponnez un logo, puis téléchargez le PDF annoté prêt à partager.',
      },
      {
        q: 'Le document annoté est-il envoyé vers un serveur, et l’outil est-il gratuit ?',
        a: 'Non, l’annotation est calculée entièrement dans votre navigateur, sans envoi du fichier à un serveur, et l’outil est gratuit.',
      },
          {
        q: 'Le bouton « Annuler » défait-il la dernière action de la page affichée, ou la toute dernière action dans le document ?',
        a: 'La toute dernière action, toutes pages confondues. Si vous avez changé de page après votre dernière modification, « Annuler » la défera sur l’autre page, pas sur la page actuellement affichée.',
      },
      {
        q: 'Puis-je choisir une couleur personnalisée pour le texte ou le dessin ?',
        a: 'Oui. En plus des quatre couleurs proposées, un sélecteur de couleur libre s’applique au texte, au dessin, aux formes, aux coches et aux croix ; le surlignage a ses propres couleurs (jaune, vert, rose, bleu).',
      },
      {
        q: 'Puis-je écrire en grec, en russe, en arabe ou en chinois ?',
        a: 'Oui. Le texte en français, allemand, italien, anglais, espagnol ou portugais reste dans la police standard choisie (Helvetica, Times ou Courier). Une ligne dans un autre alphabet passe par une police libre adaptée (Noto, IBM Plex pour l’arabe) : grec, cyrillique, lettres d’Europe centrale, arabe et hébreu (de droite à gauche), chinois, japonais et coréen — la police de ces trois dernières langues est téléchargée une fois depuis GitHub. Seul ce qu’aucune police ne dessine (émojis, écritures rares) devient un point d’interrogation.',
      },
      {
        q: 'Que peut-on annuler ?',
        a: 'Toute modification : un ajout (texte, surlignage, dessin, forme, coche, croix, image), un déplacement, un redimensionnement, une suppression, « Tout effacer sur la page », une correction de texte ou un changement de couleur, de taille, de police ou d’épaisseur. Les boutons Annuler et Rétablir de la barre d’outils défont et refont ces étapes, jusqu’à cinquante. Un simple clic qui ne déplace rien ne compte pas. Ctrl+Z (Cmd+Z sur Mac), Ctrl+Maj+Z et Ctrl+Y fonctionnent aussi, sauf pendant la saisie d’un texte.',
      },
    ],
    de: [
      {
        q: 'Welche Arten von Anmerkungen kann ich einem PDF mit diesem Werkzeug hinzufügen?',
        a: 'Freien Text an einer bestimmten Stelle (Helvetica, Times oder Courier, bei Bedarf fett), Markierungen in vier Farben, Freihandzeichnungen, Formen (Rechteck, Ellipse, Linie, Pfeil), Häkchen und Kreuze zum Ausfüllen eines Papierformulars sowie ein Bild als Stempel. Alles geschieht direkt am Bildschirm, ohne Software zu installieren.',
      },
      {
        q: 'Kann ich einen Vertrag markieren oder ein Angebot kommentieren, bevor ich es zurücksende?',
        a: 'Ja, das ist ein gängiger Anwendungsfall: markieren Sie zu besprechende Klauseln, fügen Sie Randbemerkungen hinzu oder stempeln Sie ein Logo ein, und laden Sie anschliessend das kommentierte PDF herunter.',
      },
      {
        q: 'Wird das kommentierte Dokument an einen Server gesendet, und ist das Werkzeug kostenlos?',
        a: 'Nein, die Bearbeitung erfolgt vollständig in Ihrem Browser, ohne Versand der Datei an einen Server, und das Werkzeug ist kostenlos.',
      },
          {
        q: 'Macht die Schaltfläche „Rückgängig“ die letzte Aktion der angezeigten Seite rückgängig oder die allerletzte im ganzen Dokument?',
        a: 'Die allerletzte Aktion, seitenübergreifend. Haben Sie nach Ihrer letzten Änderung die Seite gewechselt, macht „Rückgängig“ sie auf der anderen Seite rückgängig, nicht auf der gerade angezeigten.',
      },
      {
        q: 'Kann ich eine eigene Farbe für Text oder Zeichnung wählen?',
        a: 'Ja. Zusätzlich zu den vier vorgeschlagenen Farben gilt eine frei wählbare Farbe für Text, Zeichnung, Formen, Häkchen und Kreuze; die Markierung hat eigene Farben (Gelb, Grün, Rosa, Blau).',
      },
      {
        q: 'Kann ich auf Griechisch, Russisch, Arabisch oder Chinesisch schreiben?',
        a: 'Ja. Text auf Deutsch, Französisch, Italienisch, Englisch, Spanisch oder Portugiesisch bleibt in der gewählten Standardschrift (Helvetica, Times oder Courier). Eine Zeile in einem anderen Alphabet erhält eine passende freie Schrift (Noto, IBM Plex für Arabisch): Griechisch, Kyrillisch, Buchstaben Mitteleuropas, Arabisch und Hebräisch (von rechts nach links), Chinesisch, Japanisch und Koreanisch — die Schrift dieser drei Sprachen wird einmal von GitHub geladen. Nur was keine Schrift darstellt (Emojis, seltene Schriften), wird zum Fragezeichen.',
      },
      {
        q: 'Was lässt sich rückgängig machen?',
        a: 'Jede Änderung: eine Ergänzung (Text, Hervorhebung, Zeichnung, Form, Häkchen, Kreuz, Bild), ein Verschieben, eine Grössenänderung, ein Löschen, „Seite vollständig leeren“, eine Textkorrektur oder eine Änderung von Farbe, Grösse, Schrift oder Strichstärke. Die Schaltflächen Rückgängig und Wiederherstellen in der Werkzeugleiste machen diese Schritte rückgängig oder stellen sie wieder her, bis zu fünfzig. Ein blosser Klick, der nichts verschiebt, zählt nicht. Ctrl+Z (Cmd+Z auf dem Mac), Ctrl+Umschalt+Z und Ctrl+Y funktionieren ebenfalls, ausser während der Eingabe eines Textes.',
      },
    ],
    it: [
      {
        q: 'Che tipo di annotazioni posso aggiungere a un PDF con questo strumento?',
        a: 'Testo libero in un punto preciso (Helvetica, Times o Courier, in grassetto se serve), evidenziazioni in quattro colori, disegno a mano libera, forme (rettangolo, ellisse, linea, freccia), segni di spunta e croci per compilare un modulo cartaceo, e un’immagine come timbro. Tutto avviene direttamente sullo schermo, senza installare programmi.',
      },
      {
        q: 'Posso evidenziare un contratto o annotare un preventivo prima di rispedirlo?',
        a: 'Sì, è un uso comune: evidenzi le clausole da discutere, aggiunga commenti a margine o applichi un timbro con un logo, poi scarichi il PDF annotato pronto da condividere.',
      },
      {
        q: 'Il documento annotato viene inviato a un server, e lo strumento è gratuito?',
        a: 'No, l’annotazione viene calcolata interamente nel Suo browser, senza invio del file a un server, e lo strumento è gratuito.',
      },
          {
        q: 'Il pulsante «Annulla» annulla l’ultima azione della pagina visualizzata, o l’ultimissima nell’intero documento?',
        a: 'L’ultimissima azione, indipendentemente dalla pagina. Se dopo l’ultima modifica ha cambiato pagina, «Annulla» la annullerà sull’altra pagina, non sulla pagina attualmente visualizzata.',
      },
      {
        q: 'Posso scegliere un colore personalizzato per il testo o il disegno?',
        a: 'Sì. Oltre ai quattro colori proposti, un selettore di colore libero vale per testo, disegno, forme, segni di spunta e croci; l’evidenziazione ha i propri colori (giallo, verde, rosa, blu).',
      },
      {
        q: 'Posso scrivere in greco, russo, arabo o cinese?',
        a: 'Sì. Il testo in italiano, francese, tedesco, inglese, spagnolo o portoghese resta nel carattere standard scelto (Helvetica, Times o Courier). Una riga in un altro alfabeto passa per un carattere libero adatto (Noto, IBM Plex per l’arabo): greco, cirillico, lettere dell’Europa centrale, arabo ed ebraico (da destra a sinistra), cinese, giapponese e coreano — il carattere di queste tre lingue viene scaricato una volta da GitHub. Solo ciò che nessun carattere disegna (emoji, scritture rare) diventa un punto interrogativo.',
      },
      {
        q: 'Che cosa si può annullare?',
        a: 'Qualsiasi modifica: un’aggiunta (testo, evidenziazione, disegno, forma, spunta, croce, immagine), uno spostamento, un ridimensionamento, un’eliminazione, «Cancellare tutto nella pagina», una correzione del testo o un cambio di colore, dimensione, carattere o spessore. I pulsanti Annulla e Ripristina della barra degli strumenti annullano e ripristinano questi passi, fino a cinquanta. Un semplice clic che non sposta nulla non conta. Funzionano anche Ctrl+Z (Cmd+Z su Mac), Ctrl+Maiusc+Z e Ctrl+Y, tranne durante la digitazione di un testo.',
      },
    ],
    en: [
      {
        q: 'What kinds of annotations can I add to a PDF with this tool?',
        a: 'Free text at a precise spot (Helvetica, Times or Courier, bold if needed), highlighting in four colours, freehand drawing, shapes (rectangle, ellipse, line, arrow), check marks and crosses to fill in a paper form, and an image as a stamp. Everything happens on screen, with no software to install.',
      },
      {
        q: 'Can I highlight a contract or annotate a quote before sending it back?',
        a: 'Yes, that’s a common use: highlight the clauses to discuss, add margin comments or stamp a logo, then download the annotated PDF ready to share.',
      },
      {
        q: 'Is the annotated document sent to a server, and is the tool free?',
        a: 'No, annotation is computed entirely in your browser, with nothing uploaded to a server, and the tool is free.',
      },
          {
        q: 'Does the “Undo” button undo the last action on the displayed page, or the very last one anywhere in the document?',
        a: 'The very last action, across all pages. If you switched pages after your last change, “Undo” will undo it on the other page, not on the page currently shown.',
      },
      {
        q: 'Can I pick a custom color for text or drawing?',
        a: 'Yes. On top of the four suggested colours, a free colour picker applies to text, drawing, shapes, check marks and crosses; highlighting has its own colours (yellow, green, pink, blue).',
      },
      {
        q: 'Can I write in Greek, Russian, Arabic or Chinese?',
        a: 'Yes. Text in English, French, German, Italian, Spanish or Portuguese stays in the standard font you chose (Helvetica, Times or Courier). A line in another alphabet goes through a suitable open font (Noto, IBM Plex for Arabic): Greek, Cyrillic, Central European letters, Arabic and Hebrew (right to left), Chinese, Japanese and Korean — the font for these last three is downloaded once from GitHub. Only what no font can draw (emoji, rare scripts) becomes a question mark.',
      },
      {
        q: 'What can be undone?',
        a: 'Any change: an addition (text, highlight, drawing, shape, tick, cross, image), a move, a resize, a deletion, “Clear everything on the page”, a text correction or a change of colour, size, font or thickness. The Undo and Redo buttons in the toolbar undo and redo these steps, up to fifty. A plain click that moves nothing does not count. Ctrl+Z (Cmd+Z on a Mac), Ctrl+Shift+Z and Ctrl+Y work too, except while typing text.',
      },
    ],
    es: [
      {
        q: '¿Qué tipos de anotaciones puedo añadir a un PDF con esta herramienta?',
        a: 'Texto libre en un lugar preciso (Helvetica, Times o Courier, en negrita si hace falta), resaltado en cuatro colores, dibujo a mano alzada, formas (rectángulo, elipse, línea, flecha), marcas de verificación y cruces para rellenar un formulario en papel, y una imagen a modo de sello. Todo se hace directamente en la pantalla, sin instalar programas.',
      },
      {
        q: '¿Puedo resaltar un contrato o anotar un presupuesto antes de devolverlo?',
        a: 'Sí, es un uso habitual: resalte las cláusulas a discutir, añada comentarios al margen o selle un logotipo, y luego descargue el PDF anotado listo para compartir.',
      },
      {
        q: '¿Se envía el documento anotado a un servidor, y es gratuita la herramienta?',
        a: 'No, la anotación se calcula enteramente en su navegador, sin envío del archivo a un servidor, y la herramienta es gratuita.',
      },
      {
        q: '¿El botón «Deshacer» deshace la última acción de la página mostrada, o la última de todo el documento?',
        a: 'La última acción, en todas las páginas. Si cambió de página después de su última modificación, «Deshacer» la deshará en la otra página, no en la página actualmente mostrada.',
      },
      {
        q: '¿Puedo elegir un color personalizado para el texto o el dibujo?',
        a: 'Sí. Además de los cuatro colores propuestos, un selector de color libre se aplica al texto, al dibujo, a las formas, a las marcas y a las cruces; el resaltado tiene sus propios colores (amarillo, verde, rosa, azul).',
      },
      {
        q: '¿Puedo escribir en griego, ruso, árabe o chino?',
        a: 'Sí. El texto en español, francés, alemán, italiano, inglés o portugués se queda en la fuente estándar elegida (Helvetica, Times o Courier). Una línea en otro alfabeto pasa por una fuente libre adecuada (Noto, IBM Plex para el árabe): griego, cirílico, letras de Europa central, árabe y hebreo (de derecha a izquierda), chino, japonés y coreano; la fuente de estos tres últimos idiomas se descarga una vez desde GitHub. Solo lo que ninguna fuente dibuja (emojis, escrituras poco comunes) se convierte en un signo de interrogación.',
      },
      {
        q: '¿Qué se puede deshacer?',
        a: 'Cualquier cambio: un añadido (texto, resaltado, dibujo, forma, marca, cruz, imagen), un desplazamiento, un cambio de tamaño, una eliminación, «Borrar todo en la página», una corrección de texto o un cambio de color, tamaño, fuente o grosor. Los botones Deshacer y Rehacer de la barra de herramientas deshacen y rehacen estos pasos, hasta cincuenta. Un simple clic que no mueve nada no cuenta. Ctrl+Z (Cmd+Z en Mac), Ctrl+Mayús+Z y Ctrl+Y también funcionan, salvo mientras se escribe un texto.',
      },
    ],
    pt: [
      {
        q: 'Que tipos de anotação posso acrescentar a um PDF com esta ferramenta?',
        a: 'Texto livre em um lugar preciso (Helvetica, Times ou Courier, em negrito se precisar), destaque em quatro cores, desenho à mão livre, formas (retângulo, elipse, linha, seta), marcas de verificação e cruzes para preencher um formulário de papel, e uma imagem como carimbo. Tudo é feito direto na tela, sem instalar programas.',
      },
      {
        q: 'Posso destacar um contrato ou anotar um orçamento antes de devolvê-lo?',
        a: 'Sim, é um uso comum: destaque as cláusulas a discutir, acrescente comentários na margem ou carimbe um logotipo, e depois baixe o PDF anotado, pronto para compartilhar.',
      },
      {
        q: 'O documento anotado é enviado a um servidor, e a ferramenta é gratuita?',
        a: 'Não, a anotação é calculada inteiramente no seu navegador, sem envio do arquivo a um servidor, e a ferramenta é gratuita.',
      },
      {
        q: 'O botão «Desfazer» desfaz a última ação da página exibida ou a última de todo o documento?',
        a: 'A última ação, em todas as páginas. Se você mudou de página depois da última alteração, «Desfazer» vai desfazê-la na outra página, não na página exibida no momento.',
      },
      {
        q: 'Posso escolher uma cor personalizada para o texto ou o desenho?',
        a: 'Sim. Além das quatro cores propostas, um seletor de cor livre vale para o texto, o desenho, as formas, as marcas e as cruzes; o destaque tem as suas próprias cores (amarelo, verde, rosa, azul).',
      },
      {
        q: 'Posso escrever em grego, russo, árabe ou chinês?',
        a: 'Sim. O texto em português, francês, alemão, italiano, inglês ou espanhol fica na fonte padrão escolhida (Helvetica, Times ou Courier). Uma linha em outro alfabeto passa por uma fonte livre adequada (Noto, IBM Plex para o árabe): grego, cirílico, letras da Europa central, árabe e hebraico (da direita para a esquerda), chinês, japonês e coreano; a fonte destes três últimos idiomas é baixada uma vez do GitHub. Só o que nenhuma fonte desenha (emojis, escritas raras) vira um ponto de interrogação.',
      },
      {
        q: 'O que é possível desfazer?',
        a: 'Qualquer alteração: um acréscimo (texto, destaque, desenho, forma, visto, cruz, imagem), um deslocamento, um redimensionamento, uma exclusão, «Apagar tudo na página», uma correção de texto ou uma mudança de cor, tamanho, fonte ou espessura. Os botões Desfazer e Refazer da barra de ferramentas desfazem e refazem essas etapas, até cinquenta. Um simples clique que não move nada não conta. Ctrl+Z (Cmd+Z no Mac), Ctrl+Shift+Z e Ctrl+Y também funcionam, exceto durante a digitação de um texto.',
      },
    ],
    hi: [
      {
        q: 'इस टूल से PDF में मैं किस तरह की टिप्पणियाँ जोड़ सकता हूँ?',
        a: 'किसी ख़ास जगह पर मुक्त टेक्स्ट (Helvetica, Times या Courier, ज़रूरत हो तो बोल्ड), चार रंगों में हाइलाइट, हाथ से बनी रेखाएँ, आकृतियाँ (आयत, दीर्घवृत्त, रेखा, तीर), काग़ज़ी फ़ॉर्म भरने के लिए सही और क्रॉस के निशान, और मोहर की तरह एक इमेज। सब कुछ सीधे स्क्रीन पर होता है, बिना कोई सॉफ़्टवेयर इंस्टॉल किए।',
      },
      {
        q: 'क्या मैं अनुबंध पर हाइलाइट या कोटेशन पर टिप्पणी करके उसे वापस भेज सकता हूँ?',
        a: 'हाँ, यह एक आम उपयोग है: चर्चा वाली धाराओं को हाइलाइट करें, हाशिये में टिप्पणियाँ जोड़ें या लोगो की मोहर लगाएँ, फिर साझा करने के लिए तैयार टिप्पणी वाली PDF डाउनलोड करें।',
      },
      {
        q: 'क्या टिप्पणी किया दस्तावेज़ किसी सर्वर को भेजा जाता है, और क्या टूल मुफ़्त है?',
        a: 'नहीं, टिप्पणियाँ पूरी तरह आपके ब्राउज़र में बनती हैं, फ़ाइल किसी सर्वर को भेजे बिना, और टूल मुफ़्त है।',
      },
      {
        q: 'क्या “पूर्ववत” बटन दिखाए जा रहे पृष्ठ की आख़िरी क्रिया पलटता है, या दस्तावेज़ की सबसे आख़िरी क्रिया?',
        a: 'सबसे आख़िरी क्रिया, सभी पृष्ठों को मिलाकर। अगर आपने अपने आख़िरी बदलाव के बाद पृष्ठ बदल लिया है तो “पूर्ववत” उसे दूसरे पृष्ठ पर पलटेगा, अभी दिख रहे पृष्ठ पर नहीं।',
      },
      {
        q: 'क्या मैं टेक्स्ट या रेखाओं के लिए अपनी पसंद का रंग चुन सकता हूँ?',
        a: 'हाँ। दिए गए चार रंगों के अलावा एक मुक्त रंग-चयनकर्ता टेक्स्ट, रेखाओं, आकृतियों, सही और क्रॉस के निशानों पर लागू होता है; हाइलाइट के अपने रंग हैं (पीला, हरा, गुलाबी, नीला)।',
      },
      {
        q: 'क्या मैं यूनानी, रूसी, अरबी या चीनी में लिख सकता हूँ?',
        a: 'हाँ। फ़्रेंच, जर्मन, इतालवी, अंग्रेज़ी, स्पैनिश या पुर्तगाली में टेक्स्ट चुने हुए मानक फ़ॉन्ट (Helvetica, Times या Courier) में रहता है। किसी दूसरी लिपि की पंक्ति एक उपयुक्त मुक्त फ़ॉन्ट (Noto, अरबी के लिए IBM Plex) से गुज़रती है: यूनानी, सिरिलिक, मध्य यूरोप के अक्षर, अरबी और हिब्रू (दाएँ से बाएँ), चीनी, जापानी और कोरियाई — इन आख़िरी तीन भाषाओं का फ़ॉन्ट GitHub से एक बार डाउनलोड होता है। सिर्फ़ वही जो कोई फ़ॉन्ट नहीं बनाता (इमोजी, दुर्लभ लिपियाँ) प्रश्नचिह्न बन जाता है।',
      },
      {
        q: 'क्या-क्या पूर्ववत किया जा सकता है?',
        a: 'हर बदलाव: कोई जोड़ना (टेक्स्ट, हाइलाइट, रेखा, आकृति, सही का निशान, क्रॉस, इमेज), हिलाना, आकार बदलना, हटाना, “पृष्ठ पर सब मिटाएँ”, टेक्स्ट का सुधार, या रंग, आकार, फ़ॉन्ट या मोटाई का बदलाव। टूलबार के पूर्ववत और फिर से करें बटन इन चरणों को पचास तक पलटते और दोहराते हैं। कोई साधारण क्लिक जो कुछ नहीं हिलाता, गिना नहीं जाता। Ctrl+Z (Mac पर Cmd+Z), Ctrl+Shift+Z और Ctrl+Y भी काम करते हैं, सिर्फ़ टेक्स्ट लिखते समय को छोड़कर।',
      },
    ],
    ar: [
      {
        q: 'ما أنواع التعليقات التي يمكنني إضافتها إلى ملف PDF بهذه الأداة؟',
        a: 'نص حر في موضع محدد (Helvetica أو Times أو Courier، بخط غامق عند الحاجة)، وتظليل بأربعة ألوان، ورسم حر، وأشكال (مستطيل وشكل بيضاوي وخط وسهم)، وعلامات صح وعلامات × لملء نموذج ورقي، وصورة كختم. ويجري كل شيء مباشرة على الشاشة، دون برنامج يجب تثبيته.',
      },
      {
        q: 'هل يمكنني تظليل عقد أو التعليق على عرض سعر قبل إعادته؟',
        a: 'نعم، وهذا استخدام شائع: ظلّل البنود المراد مناقشتها، وأضف تعليقات في الهامش أو ضع ختم شعار، ثم نزّل ملف PDF المعلَّق عليه جاهزًا للمشاركة.',
      },
      {
        q: 'هل يُرسل المستند المعلَّق عليه إلى خادم، وهل الأداة مجانية؟',
        a: 'لا، يُحسب التعليق بالكامل داخل متصفحك، دون إرسال الملف إلى خادم، والأداة مجانية.',
      },
      {
        q: 'هل يلغي زر «التراجع» آخر إجراء في الصفحة المعروضة، أم آخر إجراء في المستند كله؟',
        a: 'آخر إجراء على الإطلاق، في كل الصفحات. فإذا غيّرت الصفحة بعد آخر تعديل لك، فسيلغيه «التراجع» في الصفحة الأخرى، لا في الصفحة المعروضة حاليًا.',
      },
      {
        q: 'هل يمكنني اختيار لون مخصّص للنص أو الرسم؟',
        a: 'نعم. إضافة إلى الألوان الأربعة المقترحة، يُطبَّق منتقي لون حر على النص والرسم والأشكال وعلامات الصح وعلامات ×؛ وللتظليل ألوانه الخاصة (الأصفر والأخضر والوردي والأزرق).',
      },
      {
        q: 'هل يمكنني الكتابة باليونانية أو الروسية أو العربية أو الصينية؟',
        a: 'نعم. يبقى النص بالفرنسية أو الألمانية أو الإيطالية أو الإنجليزية أو الإسبانية أو البرتغالية بالخط القياسي المختار (Helvetica أو Times أو Courier). أما سطر بأبجدية أخرى فيمر عبر خط حر مناسب (Noto، وIBM Plex للعربية): اليونانية والسيريلية وحروف أوروبا الوسطى والعربية والعبرية (من اليمين إلى اليسار) والصينية واليابانية والكورية — ويُنزَّل خط هذه اللغات الثلاث الأخيرة مرة واحدة من GitHub. ولا يصبح علامة استفهام إلا ما لا يرسمه أي خط (الرموز التعبيرية والكتابات النادرة).',
      },
      {
        q: 'ما الذي يمكن التراجع عنه؟',
        a: 'كل تعديل: إضافة (نص أو تظليل أو رسم أو شكل أو علامة صح أو علامة × أو صورة)، أو نقل، أو تغيير حجم، أو حذف، أو «مسح كل شيء في الصفحة»، أو تصحيح نص، أو تغيير لون أو حجم أو خط أو سُمك. وتتراجع أزرار التراجع والإعادة في شريط الأدوات عن هذه الخطوات وتعيدها، حتى خمسين خطوة. والنقرة البسيطة التي لا تنقل شيئًا لا تُحتسب. ويعمل أيضًا Ctrl+Z (وCmd+Z على Mac) وCtrl+Shift+Z وCtrl+Y، إلا أثناء كتابة نص.',
      },
    ],
    th: [
      {
        q: 'เพิ่มคำอธิบายประกอบประเภทใดลงใน PDF ด้วยเครื่องมือนี้ได้บ้าง',
        a: 'ข้อความอิสระ ณ ตำแหน่งที่แน่นอน (Helvetica, Times หรือ Courier เป็นตัวหนาหากต้องการ) ไฮไลต์สี่สี ภาพวาดอิสระ รูปทรง (สี่เหลี่ยม วงรี เส้น ลูกศร) เครื่องหมายถูกและกากบาทสำหรับกรอกแบบฟอร์มกระดาษ และรูปภาพเป็นตราประทับ ทุกอย่างทำบนหน้าจอโดยตรง ไม่ต้องติดตั้งซอฟต์แวร์',
      },
      {
        q: 'ไฮไลต์สัญญาหรือใส่คำอธิบายประกอบใบเสนอราคาก่อนส่งกลับได้หรือไม่',
        a: 'ได้ เป็นการใช้งานทั่วไป ไฮไลต์ข้อที่ต้องหารือ เพิ่มความคิดเห็นที่ขอบ หรือประทับโลโก้ แล้วดาวน์โหลด PDF ที่มีคำอธิบายประกอบพร้อมแชร์',
      },
      {
        q: 'เอกสารที่มีคำอธิบายประกอบถูกส่งไปยังเซิร์ฟเวอร์หรือไม่ และเครื่องมือฟรีหรือไม่',
        a: 'ไม่ การใส่คำอธิบายประกอบคำนวณทั้งหมดในเบราว์เซอร์ของคุณ โดยไม่ส่งไฟล์ไปยังเซิร์ฟเวอร์ และเครื่องมือฟรี',
      },
      {
        q: 'ปุ่ม “ยกเลิก” ยกเลิกการกระทำล่าสุดของหน้าที่แสดงอยู่ หรือการกระทำล่าสุดในเอกสารทั้งหมด',
        a: 'การกระทำล่าสุดรวมทุกหน้า หากคุณเปลี่ยนหน้าหลังการแก้ไขครั้งล่าสุด “ยกเลิก” จะยกเลิกบนหน้าอื่น ไม่ใช่บนหน้าที่แสดงอยู่ตอนนี้',
      },
      {
        q: 'เลือกสีที่กำหนดเองสำหรับข้อความหรือภาพวาดได้หรือไม่',
        a: 'ได้ นอกเหนือจากสีที่เสนอสี่สี ตัวเลือกสีอิสระใช้กับข้อความ ภาพวาด รูปทรง เครื่องหมายถูก และกากบาท ส่วนไฮไลต์มีสีของตนเอง (เหลือง เขียว ชมพู น้ำเงิน)',
      },
      {
        q: 'เขียนเป็นภาษากรีก รัสเซีย อาหรับ หรือจีนได้หรือไม่',
        a: 'ได้ ข้อความภาษาฝรั่งเศส เยอรมัน อิตาลี อังกฤษ สเปน หรือโปรตุเกสอยู่ในแบบอักษรมาตรฐานที่เลือก (Helvetica, Times หรือ Courier) บรรทัดในอักษรอื่นผ่านแบบอักษรเสรีที่เหมาะสม (Noto, IBM Plex สำหรับอาหรับ) ได้แก่ กรีก ซีริลลิก อักษรยุโรปกลาง อาหรับและฮีบรู (จากขวาไปซ้าย) จีน ญี่ปุ่น และเกาหลี แบบอักษรของสามภาษาหลังดาวน์โหลดหนึ่งครั้งจาก GitHub เฉพาะสิ่งที่ไม่มีแบบอักษรใดวาดได้ (อีโมจิ ระบบการเขียนที่หายาก) จะกลายเป็นเครื่องหมายคำถาม',
      },
      {
        q: 'ยกเลิกอะไรได้บ้าง',
        a: 'ทุกการแก้ไข ได้แก่ การเพิ่ม (ข้อความ ไฮไลต์ ภาพวาด รูปทรง เครื่องหมายถูก กากบาท รูปภาพ) การย้าย การปรับขนาด การลบ “ล้างทั้งหมดบนหน้า” การแก้ไขข้อความ หรือการเปลี่ยนสี ขนาด แบบอักษร หรือความหนา ปุ่มยกเลิกและทำซ้ำของแถบเครื่องมือย้อนและทำซ้ำขั้นตอนเหล่านี้ได้ถึงห้าสิบครั้ง การคลิกเฉย ๆ ที่ไม่ได้ย้ายอะไรไม่นับ Ctrl+Z (Cmd+Z บน Mac), Ctrl+Shift+Z และ Ctrl+Y ก็ใช้ได้เช่นกัน ยกเว้นขณะพิมพ์ข้อความ',
      },
    ],
    ja: [
      {
        q: 'このツールで、PDFにどんな種類の注釈を加えられますか？',
        a: '正確な位置への自由なテキスト（Helvetica、Times、Courier、必要なら太字）、4色のハイライト、手描き、図形（四角形、楕円、線、矢印）、紙の書式に記入するためのチェックマークと×印、スタンプとしての画像です。すべて画面上で直接行え、ソフトのインストールは要りません。',
      },
      {
        q: '契約書にハイライトを引いたり、見積書に書き込んだりしてから、返送できますか？',
        a: 'はい。よくある使い方です。話し合うべき条項にハイライトを引き、余白にコメントを書き、ロゴのスタンプを押してから、注釈付きのPDFをダウンロードして、そのまま共有できます。',
      },
      {
        q: '注釈を加えたドキュメントは、サーバーに送られますか？ ツールは無料ですか？',
        a: 'いいえ。注釈は、すべてお使いのブラウザー内で計算され、ファイルがサーバーに送られることはありません。ツールは無料です。',
      },
      {
        q: '「取り消す」ボタンは、表示しているページの直前の操作を取り消しますか、それともドキュメント全体の直前の操作ですか？',
        a: 'すべてのページを通じた、直前の操作です。直前の変更のあとに、ページを移動していた場合、「取り消す」は、いま表示しているページではなく、別のページでの変更を取り消します。',
      },
      {
        q: 'テキストや描画に、カスタムカラーを選べますか？',
        a: 'はい。提示された4色のほかに、自由な色のピッカーが、テキスト、描画、図形、チェックマーク、×印で使えます。ハイライトには、専用の色（黄、緑、ピンク、青）があります。',
      },
      {
        q: 'ギリシャ語、ロシア語、アラビア語、中国語で書き込めますか？',
        a: 'はい。ポルトガル語、フランス語、ドイツ語、イタリア語、英語、スペイン語のテキストは、選んだ標準フォント（Helvetica、Times、Courier）のままです。ほかの文字体系の行は、適した自由なフォント（Noto、アラビア語にはIBM Plex）で描かれます。対象は、ギリシャ文字、キリル文字、中央ヨーロッパの文字、アラビア語とヘブライ語（右から左へ）、中国語、日本語、韓国語です。この3言語のフォントは、GitHubから1回だけダウンロードされます。どのフォントでも描けないもの（絵文字、まれな文字体系）だけが、疑問符になります。',
      },
      {
        q: '何を取り消せますか？',
        a: 'あらゆる変更です。追加（テキスト、ハイライト、描画、図形、チェック、×印、画像）、移動、サイズ変更、削除、「ページ上のものをすべて消去」、テキストの修正、色、サイズ、フォント、太さの変更です。ツールバーの「取り消す」と「やり直す」のボタンで、それらの段階を、最大50まで取り消したりやり直したりできます。何も動かさないただのクリックは、数えられません。Ctrl+Z（MacではCmd+Z）、Ctrl+Shift+Z、Ctrl+Yも使えます。ただし、テキストの入力中は除きます。',
      },
    ],
    uk: [
      {
        q: 'Які типи анотацій можна додати до PDF цим інструментом?',
        a: 'Вільний текст у точному місці (Helvetica, Times чи Courier, за потреби напівжирним), виділення у чотирьох кольорах, малюнок від руки, фігури (прямокутник, еліпс, лінія, стрілка), галочки та хрестики для заповнення паперової форми й зображення як штамп. Усе робиться безпосередньо на екрані, без встановлення програм.',
      },
      {
        q: 'Чи можна виділити договір чи зробити примітки до кошторису, перш ніж повернути його?',
        a: 'Так, це поширене використання: виділіть застереження для обговорення, додайте коментарі на полях чи поставте штамп-логотип, а потім завантажте PDF із примітками, готовий до поширення.',
      },
      {
        q: 'Чи документ із примітками надсилається на сервер і чи інструмент безкоштовний?',
        a: 'Ні, анотування обчислюється цілком у Вашому браузері, без надсилання файлу на сервер, а інструмент безкоштовний.',
      },
      {
        q: 'Чи кнопка «Скасувати» скасовує останню дію на показаній сторінці чи взагалі останню дію в документі?',
        a: 'Взагалі останню дію, на всіх сторінках. Якщо після останньої зміни Ви перейшли на іншу сторінку, «Скасувати» скасує її на іншій сторінці, а не на сторінці, що показується зараз.',
      },
      {
        q: 'Чи можна обрати власний колір для тексту чи малюнка?',
        a: 'Так. Окрім чотирьох запропонованих кольорів, вільний вибір кольору застосовується до тексту, малюнка, фігур, галочок і хрестиків; виділення має власні кольори (жовтий, зелений, рожевий, синій).',
      },
      {
        q: 'Чи можна писати українською, грецькою, арабською чи китайською?',
        a: 'Так. Текст французькою, німецькою, італійською, англійською, іспанською чи португальською залишається в обраному стандартному шрифті (Helvetica, Times чи Courier). Рядок в іншій абетці проходить через відповідний вільний шрифт (Noto, IBM Plex для арабської): грецька, кирилиця, літери Центральної Європи, арабська й іврит (справа наліво), китайська, японська та корейська; шрифт для цих трьох останніх мов завантажується один раз із GitHub. Лише те, чого жоден шрифт не малює (емодзі, рідкісні писемності), стає знаком питання.',
      },
      {
        q: 'Що можна скасувати?',
        a: 'Будь-яку зміну: додавання (текст, виділення, малюнок, фігуру, галочку, хрестик, зображення), переміщення, зміну розміру, видалення, «Стерти все на сторінці», виправлення тексту чи зміну кольору, розміру, шрифту або товщини. Кнопки «Скасувати» й «Повторити» на панелі інструментів скасовують і повторюють ці кроки, до пʼятдесяти. Просте натискання, що нічого не переміщує, не враховується. Ctrl+Z (Cmd+Z на Mac), Ctrl+Shift+Z і Ctrl+Y також працюють, окрім часу введення тексту.',
      },
    ],
    ko: [
      {
        q: '이 도구로 PDF에 어떤 종류의 주석을 추가할 수 있나요?',
        a: '정확한 위치에 쓰는 자유 텍스트(Helvetica, Times 또는 Courier, 필요하면 굵게), 네 가지 색의 강조, 자유 그리기, 도형(사각형, 타원, 선, 화살표), 종이 양식을 채우는 체크 표시와 가위표, 스탬프로 쓰는 이미지가 있습니다. 모두 프로그램 설치 없이 화면에서 바로 이루어집니다.',
      },
      {
        q: '계약서를 강조하거나 견적서에 메모를 달아 돌려보낼 수 있나요?',
        a: '네, 흔한 용도입니다. 논의할 조항을 강조하고, 여백에 의견을 적거나 로고를 찍은 다음, 주석이 달린 PDF를 내려받아 바로 공유하세요.',
      },
      {
        q: '주석을 단 문서가 서버로 전송되나요? 도구는 무료인가요?',
        a: '아니요, 주석은 전적으로 브라우저에서 계산되며 파일을 서버로 보내지 않습니다. 도구는 무료입니다.',
      },
      {
        q: '「실행 취소」 버튼은 표시된 페이지의 마지막 동작을 취소하나요, 문서 전체의 마지막 동작을 취소하나요?',
        a: '모든 페이지를 통틀어 마지막 동작입니다. 마지막 변경 후에 다른 페이지로 이동했다면 「실행 취소」는 현재 표시된 페이지가 아니라 다른 페이지에서 그 변경을 취소합니다.',
      },
      {
        q: '텍스트나 그림에 사용자 지정 색상을 선택할 수 있나요?',
        a: '네. 제안되는 네 가지 색 외에 자유 색상 선택기를 텍스트, 그림, 도형, 표시, 가위표에 사용할 수 있습니다. 강조에는 고유한 색(노랑, 초록, 분홍, 파랑)이 있습니다.',
      },
      {
        q: '그리스어, 러시아어, 아랍어, 중국어로 쓸 수 있나요?',
        a: '네. 포르투갈어, 프랑스어, 독일어, 이탈리아어, 영어, 스페인어 텍스트는 선택한 표준 글꼴(Helvetica, Times 또는 Courier)로 유지됩니다. 다른 문자 체계의 줄은 알맞은 자유 글꼴(Noto, 아랍어는 IBM Plex)을 거칩니다: 그리스어, 키릴 문자, 중부 유럽 문자, 아랍어와 히브리어(오른쪽에서 왼쪽), 중국어, 일본어, 한국어입니다. 마지막 세 언어의 글꼴은 GitHub에서 한 번 내려받습니다. 어떤 글꼴도 그리지 못하는 것(이모지, 드문 문자 체계)만 물음표가 됩니다.',
      },
      {
        q: '무엇을 되돌릴 수 있나요?',
        a: '모든 변경입니다. 추가(텍스트, 강조, 그리기, 도형, 체크 표시, 가위표, 이미지), 이동, 크기 조정, 삭제, 「페이지의 모든 요소 지우기」, 텍스트 수정, 색상, 크기, 글꼴, 두께 변경을 모두 되돌릴 수 있습니다. 도구 모음의 실행 취소와 다시 실행 버튼으로 이 단계를 최대 50번까지 되돌리거나 다시 실행합니다. 아무것도 움직이지 않는 단순한 클릭은 세지 않습니다. Ctrl+Z(Mac에서는 Cmd+Z), Ctrl+Shift+Z, Ctrl+Y도 작동하지만, 텍스트를 입력하는 중에는 작동하지 않습니다.',
      },
    ],
    ru: [
      {
        q: 'Какие виды аннотаций можно добавить в PDF этим инструментом?',
        a: 'Произвольный текст в нужном месте (Helvetica, Times или Courier, при необходимости полужирным), выделение четырьмя цветами, рисунок от руки, фигуры (прямоугольник, эллипс, линия, стрелка), галочки и крестики для заполнения бумажной формы и изображение в качестве штампа. Всё делается прямо на экране, без установки программ.',
      },
      {
        q: 'Можно ли выделить договор или сделать пометки на смете перед отправкой обратно?',
        a: 'Да, это обычное использование: выделите пункты, которые нужно обсудить, добавьте комментарии на полях или поставьте логотип-штамп, а затем скачайте аннотированный PDF, готовый к отправке.',
      },
      {
        q: 'Отправляется ли аннотированный документ на сервер, и бесплатный ли инструмент?',
        a: 'Нет, аннотирование вычисляется целиком в вашем браузере, без отправки файла на сервер, а инструмент бесплатный.',
      },
      {
        q: 'Отменяет ли кнопка «Отмена» последнее действие на отображаемой странице или самое последнее действие во всём документе?',
        a: 'Самое последнее действие, по всем страницам. Если после последнего изменения вы сменили страницу, «Отмена» отменит его на другой странице, а не на той, что отображается сейчас.',
      },
      {
        q: 'Можно ли выбрать свой цвет для текста или рисунка?',
        a: 'Да. Помимо четырёх предлагаемых цветов, текст, рисунок, фигуры, галочки и крестики поддерживают выбор произвольного цвета; у выделения свои цвета (жёлтый, зелёный, розовый, синий).',
      },
      {
        q: 'Можно ли писать на греческом, русском, арабском или китайском?',
        a: 'Да. Текст на французском, немецком, итальянском, английском, испанском или португальском остаётся в выбранном стандартном шрифте (Helvetica, Times или Courier). Строка на другой письменности проходит через подходящий свободный шрифт (Noto, IBM Plex для арабского): греческий, кириллица, буквы Центральной Европы, арабский и иврит (справа налево), китайский, японский и корейский — шрифт для этих трёх последних языков загружается один раз с GitHub. Только то, что не рисует ни один шрифт (эмодзи, редкие письменности), становится вопросительным знаком.',
      },
      {
        q: 'Что можно отменить?',
        a: 'Любое изменение: добавление (текст, выделение, рисунок, фигура, галочка, крестик, изображение), перемещение, изменение размера, удаление, «Стереть всё на странице», исправление текста или смену цвета, размера, шрифта либо толщины. Кнопки «Отменить» и «Вернуть» на панели инструментов отменяют и возвращают эти шаги — до пятидесяти. Простой щелчок, который ничего не перемещает, не считается. Ctrl+Z (Cmd+Z на Mac), Ctrl+Shift+Z и Ctrl+Y тоже работают, кроме времени ввода текста.',
      },
    ],
    zh: [
      {
        q: '用这个工具，可以给 PDF 添加哪些类型的批注？',
        a: '在指定位置添加的自由文字（Helvetica、Times 或 Courier，需要时可设为粗体），四种颜色的高亮，徒手绘图，形状（矩形、椭圆、直线、箭头），用于填写纸质表格的对勾和叉号，以及作为印章的图片。一切都直接在屏幕上完成，无需安装任何软件。',
      },
      {
        q: '我可以在退回合同之前高亮它，或批注报价单吗？',
        a: '可以，这是常见的用法：高亮需要商讨的条款，在页边添加评论，或者盖上一个徽标印章，然后下载带有批注、可以直接分享的 PDF。',
      },
      {
        q: '带有批注的文档会被发送到服务器吗？这个工具免费吗？',
        a: '不会，批注完全在您的浏览器中计算，不会把文件发送到服务器，而且这个工具免费。',
      },
      {
        q: '“撤销”按钮撤销的是当前页面的上一个操作，还是整个文档中的最后一个操作？',
        a: '是最后一个操作，不分页面。如果您在上一次修改之后切换了页面，“撤销”会在另一页上撤销它，而不是在当前显示的页面上。',
      },
      {
        q: '我可以为文字或绘图选择自定义颜色吗？',
        a: '可以。除了提供的四种颜色之外，一个自由取色器适用于文字、绘图、形状、对勾和叉号；高亮有它自己的颜色（黄色、绿色、粉色、蓝色）。',
      },
      {
        q: '我可以用希腊文、俄文、阿拉伯文或中文书写吗？',
        a: '可以。法语、德语、意大利语、英语、西班牙语或葡萄牙语的文字，保持所选的标准字体（Helvetica、Times 或 Courier）。使用其他字母表的一行，会采用合适的免费字体（Noto，阿拉伯文用 IBM Plex）：希腊文、西里尔文、中欧字母、阿拉伯文和希伯来文（从右向左）、中文、日文和韩文——后三种语言的字体，会从 GitHub 下载一次。只有任何字体都画不出来的内容（表情符号、罕见的文字）才会变成问号。',
      },
      {
        q: '哪些操作可以撤销？',
        a: '任何修改：添加（文字、高亮、绘图、形状、对勾、叉号、图片）、移动、调整大小、删除、“清除本页的全部内容”、文字更正，或者颜色、大小、字体或粗细的更改。工具栏上的撤销和恢复按钮，可以撤销和重做这些步骤，最多五十步。没有移动任何东西的一次简单点击，不计入其中。Ctrl+Z（Mac 上为 Cmd+Z）、Ctrl+Shift+Z 和 Ctrl+Y 也同样有效，输入文字期间除外。',
      },
    ],
    pl: [
      {
        q: 'Jakie typy adnotacji mogę dodać do pliku PDF tym narzędziem?',
        a: 'Dowolny tekst w wybranym miejscu (Helvetica, Times lub Courier, pogrubiony w razie potrzeby), wyróżnienie w czterech kolorach, rysunek odręczny, kształty (prostokąt, elipsa, linia, strzałka), znaczniki i krzyżyki do wypełnienia papierowego formularza oraz obraz jako pieczątka. Wszystko odbywa się bezpośrednio na ekranie, bez instalowania programów.',
      },
      {
        q: 'Czy mogę wyróżnić umowę albo opatrzyć notatkami budżet przed jego odesłaniem?',
        a: 'Tak, to powszechne zastosowanie: wyróżnij klauzule do przedyskutowania, dodaj komentarze na marginesie albo przybij logo jako pieczątkę, a następnie pobierz plik PDF z adnotacjami, gotowy do udostępnienia.',
      },
      {
        q: 'Czy dokument z adnotacjami jest wysyłany na serwer, a narzędzie jest darmowe?',
        a: 'Nie, adnotacja jest obliczana w całości w Twojej przeglądarce, bez wysyłania pliku na serwer, a narzędzie jest darmowe.',
      },
      {
        q: 'Czy przycisk „Cofnij” cofa ostatnią akcję na wyświetlanej stronie, czy ostatnią w całym dokumencie?',
        a: 'Ostatnią akcję, na wszystkich stronach. Jeśli zmieniłeś stronę po ostatniej zmianie, „Cofnij” cofnie ją na tamtej innej stronie, a nie na aktualnie wyświetlanej.',
      },
      {
        q: 'Czy mogę wybrać niestandardowy kolor dla tekstu lub rysunku?',
        a: 'Tak. Oprócz czterech proponowanych kolorów, dowolny selektor koloru działa dla tekstu, rysunku, kształtów, znaczników i krzyżyków; wyróżnienie ma swoje własne kolory (żółty, zielony, różowy, niebieski).',
      },
      {
        q: 'Czy mogę pisać po grecku, rosyjsku, arabsku albo chińsku?',
        a: 'Tak. Tekst po polsku, francusku, niemiecku, włosku, angielsku lub hiszpańsku pozostaje w wybranej czcionce standardowej (Helvetica, Times lub Courier). Linia w innym alfabecie przechodzi przez odpowiednią czcionkę swobodną (Noto, IBM Plex dla arabskiego): grecki, cyrylica, litery Europy Środkowej, arabski i hebrajski (od prawej do lewej), chiński, japoński i koreański; czcionka tych trzech ostatnich języków jest pobierana raz z GitHub. Tylko to, czego żadna czcionka nie rysuje (emoji, rzadkie pisma), zamienia się w znak zapytania.',
      },
      {
        q: 'Co można cofnąć?',
        a: 'Każdą zmianę: dodanie (tekst, wyróżnienie, rysunek, kształt, znacznik, krzyżyk, obraz), przesunięcie, zmianę rozmiaru, usunięcie, „Wyczyść wszystko na stronie”, poprawkę tekstu albo zmianę koloru, rozmiaru, czcionki lub grubości. Przyciski Cofnij i Ponów na pasku narzędzi cofają i ponawiają te kroki, do pięćdziesięciu. Zwykłe kliknięcie, które niczego nie przesuwa, się nie liczy. Ctrl+Z (Cmd+Z na Macu), Ctrl+Shift+Z i Ctrl+Y też działają, poza czasem pisania tekstu.',
      },
    ],
    tr: [
      {
        q: 'Bu araçla bir PDF’e ne tür notlar ekleyebilirim?',
        a: 'Hassas bir yerde serbest metin (Helvetica, Times veya Courier, gerekirse kalın), dört renkte vurgulama, serbest el çizimi, şekiller (dikdörtgen, elips, çizgi, ok), kağıt bir formu doldurmak için onay işaretleri ve çarpılar, ve damga olarak bir görsel. Her şey doğrudan ekranda, program kurmadan yapılır.',
      },
      {
        q: 'Geri göndermeden önce bir sözleşmeyi vurgulayabilir veya bir teklifi notlandırabilir miyim?',
        a: 'Evet, bu yaygın bir kullanımdır: tartışılacak maddeleri vurgulayın, kenar boşluğuna yorumlar ekleyin veya bir logo damgalayın, ardından paylaşmaya hazır, notlu PDF’i indirin.',
      },
      {
        q: 'Notlu belge bir sunucuya mı gönderiliyor, ve araç ücretsiz mi?',
        a: 'Hayır, not ekleme tamamen tarayıcınızda hesaplanır, dosya bir sunucuya gönderilmeden, ve araç ücretsizdir.',
      },
      {
        q: '«Geri al» düğmesi görüntülenen sayfanın son işlemini mi yoksa tüm belgenin son işlemini mi geri alır?',
        a: 'Tüm sayfalardaki son işlemi. Son değişiklikten sonra sayfa değiştirdiyseniz, «Geri al» onu, o anda görüntülenen sayfada değil, diğer sayfada geri alacaktır.',
      },
      {
        q: 'Metin veya çizim için özel bir renk seçebilir miyim?',
        a: 'Evet. Önerilen dört renge ek olarak, serbest bir renk seçici metin, çizim, şekiller, işaretler ve çarpılar için geçerlidir; vurgulamanın kendi renkleri vardır (sarı, yeşil, pembe, mavi).',
      },
      {
        q: 'Yunanca, Rusça, Arapça veya Çince yazabilir miyim?',
        a: 'Evet. Portekizce, Fransızca, Almanca, İtalyanca, İngilizce veya İspanyolca metin, seçilen standart yazı tipinde (Helvetica, Times veya Courier) kalır. Başka bir alfabedeki bir satır, uygun ücretsiz bir yazı tipinden geçer (Noto, Arapça için IBM Plex): Yunanca, Kiril, Orta Avrupa harfleri, Arapça ve İbranice (sağdan sola), Çince, Japonca ve Korece; bu son üç dilin yazı tipi GitHub’dan bir kez indirilir. Yalnızca hiçbir yazı tipinin çizmediği şey (emojiler, nadir yazı sistemleri) bir soru işaretine dönüşür.',
      },
      {
        q: 'Neler geri alınabilir?',
        a: 'Her türlü değişiklik: bir ekleme (metin, vurgu, çizim, şekil, işaret, çarpı, görsel), bir taşıma, bir yeniden boyutlandırma, bir silme, «Sayfadaki her şeyi sil», bir metin düzeltmesi veya bir renk, boyut, yazı tipi ya da kalınlık değişikliği. Araç çubuğundaki Geri al ve Yinele düğmeleri bu adımları elliye kadar geri alır ve yineler. Hiçbir şeyi hareket ettirmeyen basit bir tıklama sayılmaz. Ctrl+Z (Mac’te Cmd+Z), Ctrl+Shift+Z ve Ctrl+Y da çalışır, bir metin yazarken hariç.',
      },
    ],
    id: [
      {
        q: 'Jenis anotasi apa saja yang dapat saya tambahkan ke PDF dengan alat ini?',
        a: 'Teks bebas di lokasi tertentu (Helvetica, Times, atau Courier, tebal jika perlu), sorotan dalam empat warna, gambar tangan bebas, bentuk (persegi, elips, garis, panah), tanda centang dan silang untuk mengisi formulir kertas, dan gambar sebagai stempel. Semuanya dilakukan langsung di layar, tanpa perlu memasang perangkat lunak.',
      },
      {
        q: 'Bisakah saya menyorot kontrak atau memberi catatan pada penawaran sebelum mengirimnya kembali?',
        a: 'Bisa, ini penggunaan yang umum: sorot klausul yang perlu dibahas, tambahkan komentar di margin, atau bubuhkan logo sebagai stempel, lalu unduh PDF beranotasi yang siap dibagikan.',
      },
      {
        q: 'Apakah dokumen beranotasi dikirim ke server, dan apakah alat ini gratis?',
        a: 'Tidak, anotasi dihitung sepenuhnya di peramban Anda, tanpa mengirim berkas ke server, dan alat ini gratis.',
      },
      {
        q: 'Apakah tombol «Batalkan» membatalkan tindakan terakhir pada halaman yang ditampilkan, atau tindakan paling terakhir dalam dokumen?',
        a: 'Tindakan paling terakhir, di semua halaman. Jika Anda berpindah halaman setelah perubahan terakhir, «Batalkan» akan membatalkannya di halaman lain itu, bukan di halaman yang sedang ditampilkan.',
      },
      {
        q: 'Bisakah saya memilih warna khusus untuk teks atau gambar?',
        a: 'Bisa. Selain empat warna yang ditawarkan, pemilih warna bebas berlaku untuk teks, gambar, bentuk, tanda centang, dan silang; sorotan memiliki warnanya sendiri (kuning, hijau, merah muda, biru).',
      },
      {
        q: 'Bisakah saya menulis dalam bahasa Yunani, Rusia, Arab, atau Tionghoa?',
        a: 'Bisa. Teks dalam bahasa Prancis, Jerman, Italia, Inggris, Spanyol, atau Portugis tetap menggunakan font standar yang dipilih (Helvetica, Times, atau Courier). Baris dalam alfabet lain menggunakan font bebas yang sesuai (Noto, IBM Plex untuk Arab): Yunani, Sirilik, huruf Eropa Tengah, Arab dan Ibrani (dari kanan ke kiri), Tionghoa, Jepang, dan Korea — font untuk tiga bahasa terakhir ini diunduh sekali dari GitHub. Hanya yang tidak dapat digambar oleh font mana pun (emoji, aksara langka) yang menjadi tanda tanya.',
      },
      {
        q: 'Apa saja yang dapat dibatalkan?',
        a: 'Setiap perubahan: penambahan (teks, sorotan, gambar, bentuk, centang, silang, gambar), pemindahan, pengubahan ukuran, penghapusan, «Hapus semua di halaman», perbaikan teks, atau perubahan warna, ukuran, font, atau ketebalan. Tombol Batalkan dan Ulangi pada bilah alat membatalkan dan mengulangi langkah-langkah ini, hingga lima puluh kali. Satu klik yang tidak memindahkan apa pun tidak dihitung. Ctrl+Z (Cmd+Z di Mac), Ctrl+Shift+Z, dan Ctrl+Y juga berfungsi, kecuali saat sedang mengetik teks.',
      },
    ],
    nl: [
      {
        q: 'Welke soorten aantekeningen kan ik met deze tool aan een PDF toevoegen?',
        a: 'Vrije tekst op een precieze plek (Helvetica, Times of Courier, vet indien nodig), markering in vier kleuren, vrije tekening, vormen (rechthoek, ellips, lijn, pijl), vinkjes en kruisjes om een papieren formulier in te vullen, en een afbeelding als stempel. Alles gebeurt rechtstreeks op het scherm, zonder software te installeren.',
      },
      {
        q: 'Kan ik een contract markeren of een offerte annoteren voordat ik hem terugstuur?',
        a: 'Ja, dat is een veelvoorkomend gebruik: markeer de te bespreken clausules, voeg opmerkingen in de kantlijn toe of stempel een logo, en download daarna de geannoteerde PDF, klaar om te delen.',
      },
      {
        q: 'Wordt het geannoteerde document naar een server verzonden, en is de tool gratis?',
        a: 'Nee, de annotatie wordt volledig in uw browser berekend, zonder het bestand naar een server te sturen, en de tool is gratis.',
      },
      {
        q: 'Maakt de knop “Ongedaan maken” de laatste actie op de weergegeven pagina ongedaan, of de laatste van het hele document?',
        a: 'De laatste actie, op alle pagina’s. Bent u van pagina gewisseld na de laatste wijziging, dan maakt “Ongedaan maken” die wijziging ongedaan op de andere pagina, niet op de op dat moment weergegeven pagina.',
      },
      {
        q: 'Kan ik een aangepaste kleur kiezen voor de tekst of de tekening?',
        a: 'Ja. Naast de vier voorgestelde kleuren geldt een vrije kleurkiezer voor de tekst, de tekening, de vormen, de vinkjes en de kruisjes; de markering heeft zijn eigen kleuren (geel, groen, roze, blauw).',
      },
      {
        q: 'Kan ik in het Grieks, Russisch, Arabisch of Chinees schrijven?',
        a: 'Ja. Tekst in het Nederlands, Frans, Duits, Italiaans, Engels of Spaans gebruikt het gekozen standaardlettertype (Helvetica, Times of Courier). Een regel in een ander alfabet gebruikt een geschikt vrij lettertype (Noto, IBM Plex voor het Arabisch): Grieks, Cyrillisch, letters van Midden-Europa, Arabisch en Hebreeuws (van rechts naar links), Chinees, Japans en Koreaans; het lettertype van deze laatste drie talen wordt eenmalig van GitHub gedownload. Alleen wat geen enkel lettertype kan tekenen (emoji’s, zeldzame schriften) wordt een vraagteken.',
      },
      {
        q: 'Wat kan er ongedaan worden gemaakt?',
        a: 'Elke wijziging: een toevoeging (tekst, markering, tekening, vorm, vinkje, kruisje, afbeelding), een verplaatsing, een formaatwijziging, een verwijdering, “Alles op de pagina wissen”, een tekstcorrectie of een wijziging van kleur, grootte, lettertype of dikte. De knoppen Ongedaan maken en Opnieuw uitvoeren van de werkbalk maken deze stappen ongedaan en voeren ze opnieuw uit, tot vijftig stappen terug. Een enkele klik die niets verplaatst, telt niet mee. Ctrl+Z (Cmd+Z op Mac), Ctrl+Shift+Z en Ctrl+Y werken ook, behalve tijdens het typen van tekst.',
      },
    ],
    vi: [
      {
        q: 'Tôi có thể thêm những loại chú thích nào vào PDF bằng công cụ này?',
        a: 'Văn bản tự do tại một vị trí chính xác (Helvetica, Times hoặc Courier, in đậm nếu cần), tô sáng với bốn màu, vẽ tay tự do, các hình dạng (hình chữ nhật, hình elip, đường thẳng, mũi tên), dấu tích và dấu gạch chéo để điền một biểu mẫu giấy, và một hình ảnh dùng làm con dấu. Mọi thứ được thực hiện trực tiếp trên màn hình, không cần cài đặt phần mềm.',
      },
      {
        q: 'Tôi có thể tô sáng một hợp đồng hoặc chú thích một bản báo giá trước khi gửi lại không?',
        a: 'Có, đây là cách dùng phổ biến: tô sáng các điều khoản cần trao đổi, thêm nhận xét ở lề hoặc đóng dấu logo, rồi tải xuống PDF đã chú thích, sẵn sàng để chia sẻ.',
      },
      {
        q: 'Tài liệu đã chú thích có được gửi lên máy chủ không, và công cụ này có miễn phí không?',
        a: 'Không, việc chú thích được tính toán hoàn toàn trong trình duyệt của bạn, không gửi tệp lên máy chủ, và công cụ này miễn phí.',
      },
      {
        q: 'Nút « Hoàn tác » sẽ hoàn tác thao tác cuối cùng của trang đang hiển thị, hay thao tác cuối cùng trong toàn bộ tài liệu?',
        a: 'Là thao tác cuối cùng, tính trên tất cả các trang. Nếu bạn đã chuyển sang trang khác sau lần sửa cuối cùng, « Hoàn tác » sẽ hoàn tác thao tác đó trên trang kia, chứ không phải trên trang đang hiển thị.',
      },
      {
        q: 'Tôi có thể chọn một màu tùy chỉnh cho văn bản hoặc hình vẽ không?',
        a: 'Có. Ngoài bốn màu được đề xuất, một bộ chọn màu tự do áp dụng cho văn bản, hình vẽ, hình dạng, dấu tích và dấu gạch chéo; phần tô sáng có bộ màu riêng (vàng, xanh lá, hồng, xanh dương).',
      },
      {
        q: 'Tôi có thể viết bằng tiếng Hy Lạp, tiếng Nga, tiếng Ả Rập hoặc tiếng Trung không?',
        a: 'Có. Văn bản bằng tiếng Việt, tiếng Pháp, tiếng Đức, tiếng Ý, tiếng Anh, tiếng Tây Ban Nha hoặc tiếng Bồ Đào Nha vẫn giữ phông chữ chuẩn đã chọn (Helvetica, Times hoặc Courier). Một dòng chữ ở bảng chữ cái khác sẽ dùng phông chữ mở phù hợp (Noto, IBM Plex cho tiếng Ả Rập): tiếng Hy Lạp, chữ Kirin, các chữ cái Trung Âu, tiếng Ả Rập và tiếng Do Thái (viết từ phải sang trái), tiếng Trung, tiếng Nhật và tiếng Hàn — phông chữ cho ba ngôn ngữ cuối này được tải về một lần từ GitHub. Chỉ những gì không phông chữ nào vẽ được (biểu tượng cảm xúc, chữ viết hiếm) mới hiện thành dấu chấm hỏi.',
      },
      {
        q: 'Những thao tác nào có thể hoàn tác?',
        a: 'Mọi thay đổi: một lần thêm (văn bản, tô sáng, hình vẽ, hình dạng, dấu tích, dấu gạch chéo, hình ảnh), một lần di chuyển, một lần đổi kích thước, một lần xóa, « Xóa toàn bộ trên trang », một lần sửa văn bản hoặc một lần đổi màu, kích thước, phông chữ hay độ dày. Các nút Hoàn tác và Làm lại trên thanh công cụ hoàn tác và làm lại các bước này, tối đa năm mươi bước. Một cú nhấp chuột đơn thuần không di chuyển gì thì không được tính. Ctrl+Z (Cmd+Z trên Mac), Ctrl+Shift+Z và Ctrl+Y cũng hoạt động, trừ khi đang gõ văn bản.',
      },
    ],
  },
  filigrane: {
    fr: [
      {
        q: 'Comment ajouter un filigrane texte sur toutes les pages d’un PDF ?',
        a: 'Déposez le PDF, saisissez le texte du filigrane (par exemple « CONFIDENTIEL » ou « BROUILLON ») ou choisissez une image (logo, tampon), puis réglez la taille, l’opacité, l’angle, la couleur, la police et la position. Le filigrane s’applique à toutes les pages, ou aux seules pages indiquées dans « Pages ».',
      },
      {
        q: 'Puis-je régler l’opacité pour que le filigrane ne gêne pas la lecture ?',
        a: 'Oui, l’opacité est réglable de 5 à 100 %, et le filigrane peut passer « Sous le contenu » : il reste visible dans les marges et les zones claires sans recouvrir le texte.',
      },
      {
        q: 'Le PDF est-il transmis à un serveur pour recevoir le filigrane, et est-ce gratuit ?',
        a: 'Non, le filigrane est incrusté directement dans votre navigateur, sans envoi du document, et l’outil est gratuit.',
      },
          {
        q: 'Le filigrane est-il répété plusieurs fois sur la page, façon mosaïque ?',
        a: 'Oui, avec « Mosaïque » : le filigrane est répété en quinconce sur toute la surface de la page. Les neuf autres positions le posent une seule fois (coin, bord ou centre).',
      },
      {
        q: 'Puis-je choisir un angle de rotation libre pour le filigrane ?',
        a: 'Oui. En plus de Diagonale, Horizontal et Vertical, « Libre » accepte n’importe quel angle de -180° à 180°.',
      },
      {
        q: 'Le filigrane empêche-t-il que mon PDF soit copié ou réutilisé ?',
        a: 'Non, c’est une marque visuelle dessinée sur le rendu de chaque page, sans aucun effet sur les droits de copie, d’impression ou d’extraction du texte. Pour restreindre ces actions, utilisez un outil de protection par mot de passe, pas un filigrane.',
      },
      {
        q: 'Le filigrane peut-il être en russe, en arabe ou en chinois ?',
        a: 'Oui. Un texte en français, allemand, italien, anglais, espagnol ou portugais reste dans la police standard choisie. Un texte dans un autre alphabet passe par une police libre adaptée : grec, cyrillique, lettres d’Europe centrale, arabe et hébreu (lettres liées, de droite à gauche), chinois, japonais et coréen — la police de ces trois dernières langues est téléchargée une fois depuis GitHub, annoncée sous le champ. Il en va de même pour le format personnalisé des numéros de page et le préfixe de la numérotation Bates.',
      },
    ],
    de: [
      {
        q: 'Wie fügt man ein Text-Wasserzeichen auf allen Seiten eines PDF ein?',
        a: 'Legen Sie das PDF ab, geben Sie den Text des Wasserzeichens ein (zum Beispiel «VERTRAULICH» oder «ENTWURF») oder wählen Sie ein Bild (Logo, Stempel), und stellen Sie Grösse, Deckkraft, Winkel, Farbe, Schrift und Position ein. Das Wasserzeichen gilt für alle Seiten oder nur für die unter «Seiten» angegebenen.',
      },
      {
        q: 'Kann ich die Deckkraft so einstellen, dass das Wasserzeichen die Lesbarkeit nicht stört?',
        a: 'Ja, die Deckkraft lässt sich von 5 bis 100 % einstellen, und das Wasserzeichen kann «Unter dem Inhalt» liegen: Es bleibt an den Rändern und in hellen Bereichen sichtbar, ohne den Text zu überdecken.',
      },
      {
        q: 'Wird das PDF für das Wasserzeichen an einen Server übertragen, und ist es kostenlos?',
        a: 'Nein, das Wasserzeichen wird direkt in Ihrem Browser eingebettet, ohne Versand des Dokuments, und das Werkzeug ist kostenlos.',
      },
          {
        q: 'Wird das Wasserzeichen mehrfach auf der Seite wiederholt, wie ein Muster?',
        a: 'Ja, mit «Kachelmuster»: Das Wasserzeichen wird versetzt über die ganze Seite wiederholt. Die neun anderen Positionen setzen es einmal (Ecke, Rand oder Mitte).',
      },
      {
        q: 'Kann ich einen frei wählbaren Rotationswinkel für das Wasserzeichen einstellen?',
        a: 'Ja. Neben Diagonal, Horizontal und Vertikal akzeptiert «Frei» jeden Winkel von -180° bis 180°.',
      },
      {
        q: 'Verhindert das Wasserzeichen, dass mein PDF kopiert oder weiterverwendet wird?',
        a: 'Nein, es handelt sich um eine visuelle Markierung, die auf die Darstellung jeder Seite gezeichnet wird, ohne jede Auswirkung auf das Kopieren, Drucken oder Extrahieren von Text. Um diese Handlungen einzuschränken, verwenden Sie ein Werkzeug zum Passwortschutz, kein Wasserzeichen.',
      },
      {
        q: 'Kann das Wasserzeichen auf Russisch, Arabisch oder Chinesisch sein?',
        a: 'Ja. Ein Text auf Deutsch, Französisch, Italienisch, Englisch, Spanisch oder Portugiesisch bleibt in der gewählten Standardschrift. Ein Text in einem anderen Alphabet erhält eine passende freie Schrift: Griechisch, Kyrillisch, Buchstaben Mitteleuropas, Arabisch und Hebräisch (verbundene Buchstaben, von rechts nach links), Chinesisch, Japanisch und Koreanisch — die Schrift dieser drei Sprachen wird einmal von GitHub geladen und unter dem Feld angekündigt. Dasselbe gilt für das eigene Format der Seitenzahlen und das Präfix der Bates-Nummerierung.',
      },
    ],
    it: [
      {
        q: 'Come si aggiunge una filigrana testuale su tutte le pagine di un PDF?',
        a: 'Depositi il PDF, digiti il testo della filigrana (per esempio «CONFIDENZIALE» o «BOZZA») oppure scelga un’immagine (logo, timbro), poi regoli dimensione, opacità, angolo, colore, carattere e posizione. La filigrana si applica a tutte le pagine o solo a quelle indicate in «Pagine».',
      },
      {
        q: 'Posso regolare l’opacità perché la filigrana non disturbi la lettura?',
        a: 'Sì, l’opacità si regola dal 5 al 100 %, e la filigrana può stare «Sotto il contenuto»: resta visibile nei margini e nelle zone chiare senza coprire il testo.',
      },
      {
        q: 'Il PDF viene trasmesso a un server per ricevere la filigrana, ed è gratuito?',
        a: 'No, la filigrana viene incorporata direttamente nel Suo browser, senza invio del documento, e lo strumento è gratuito.',
      },
          {
        q: 'La filigrana viene ripetuta più volte sulla pagina, a mo’ di motivo?',
        a: 'Sì, con «Mosaico»: la filigrana viene ripetuta a quinconce su tutta la pagina. Le altre nove posizioni la collocano una sola volta (angolo, bordo o centro).',
      },
      {
        q: 'Posso scegliere un angolo di rotazione libero per la filigrana?',
        a: 'Sì. Oltre a Diagonale, Orizzontale e Verticale, «Libero» accetta qualsiasi angolo da -180° a 180°.',
      },
      {
        q: 'La filigrana impedisce che il mio PDF venga copiato o riutilizzato?',
        a: 'No, è un segno visivo disegnato sul rendering di ogni pagina, senza alcun effetto sui diritti di copia, stampa o estrazione del testo. Per limitare queste azioni, utilizzi uno strumento di protezione con password, non una filigrana.',
      },
      {
        q: 'La filigrana può essere in russo, arabo o cinese?',
        a: 'Sì. Un testo in italiano, francese, tedesco, inglese, spagnolo o portoghese resta nel carattere standard scelto. Un testo in un altro alfabeto passa per un carattere libero adatto: greco, cirillico, lettere dell’Europa centrale, arabo ed ebraico (lettere legate, da destra a sinistra), cinese, giapponese e coreano — il carattere di queste tre lingue viene scaricato una volta da GitHub, annunciato sotto il campo. Lo stesso vale per il formato personalizzato dei numeri di pagina e per il prefisso della numerazione Bates.',
      },
    ],
    en: [
      {
        q: 'How do you add a text watermark across every page of a PDF?',
        a: 'Drop the PDF, type the watermark text (for example “CONFIDENTIAL” or “DRAFT”) or choose an image (logo, stamp), then set the size, opacity, angle, colour, font and position. The watermark goes on every page, or only on the pages listed under “Pages”.',
      },
      {
        q: 'Can I adjust the opacity so the watermark doesn’t interfere with reading?',
        a: 'Yes, opacity can be set from 5 to 100 %, and the watermark can sit “Under the content”: it stays visible in margins and light areas without covering the text.',
      },
      {
        q: 'Is the PDF uploaded to a server to receive the watermark, and is it free?',
        a: 'No, the watermark is burned in directly inside your browser, with no upload of the document, and the tool is free.',
      },
          {
        q: 'Is the watermark repeated multiple times across the page, like a pattern?',
        a: 'Yes, with “Tiled”: the watermark is repeated in a staggered pattern across the whole page. The nine other positions place it once (corner, edge or centre).',
      },
      {
        q: 'Can I choose a free rotation angle for the watermark?',
        a: 'Yes. Besides Diagonal, Horizontal and Vertical, “Custom” accepts any angle from -180° to 180°.',
      },
      {
        q: 'Does the watermark stop my PDF from being copied or reused?',
        a: 'No, it’s a visual mark drawn onto each page’s rendering, with no effect on the right to copy, print, or extract text. To restrict those actions, use a password-protection tool, not a watermark.',
      },
      {
        q: 'Can the watermark be in Russian, Arabic or Chinese?',
        a: 'Yes. Text in English, French, German, Italian, Spanish or Portuguese stays in the standard font you chose. Text in another alphabet goes through a suitable open font: Greek, Cyrillic, Central European letters, Arabic and Hebrew (joined letters, right to left), Chinese, Japanese and Korean — the font for these last three is downloaded once from GitHub, announced under the field. The same applies to the custom page-number format and the Bates numbering prefix.',
      },
    ],
    es: [
      {
        q: '¿Cómo añadir una marca de agua de texto en todas las páginas de un PDF?',
        a: 'Suelte el PDF, escriba el texto de la marca de agua (por ejemplo «CONFIDENCIAL» o «BORRADOR») o elija una imagen (logotipo, sello), y ajuste tamaño, opacidad, ángulo, color, fuente y posición. La marca de agua se aplica a todas las páginas o solo a las indicadas en «Páginas».',
      },
      {
        q: '¿Puedo ajustar la opacidad para que la marca de agua no dificulte la lectura?',
        a: 'Sí, la opacidad se ajusta del 5 al 100 %, y la marca de agua puede quedar «Debajo del contenido»: sigue visible en los márgenes y las zonas claras sin tapar el texto.',
      },
      {
        q: '¿Se transmite el PDF a un servidor para recibir la marca de agua, y es gratis?',
        a: 'No, la marca de agua se incrusta directamente en su navegador, sin envío del documento, y la herramienta es gratuita.',
      },
      {
        q: '¿Se repite la marca de agua varias veces en la página, a modo de mosaico?',
        a: 'Sí, con «Mosaico»: la marca de agua se repite al tresbolillo por toda la página. Las otras nueve posiciones la colocan una sola vez (esquina, borde o centro).',
      },
      {
        q: '¿Puedo elegir un ángulo de rotación libre para la marca de agua?',
        a: 'Sí. Además de Diagonal, Horizontal y Vertical, «Personalizado» acepta cualquier ángulo de -180° a 180°.',
      },
      {
        q: '¿La marca de agua impide que mi PDF sea copiado o reutilizado?',
        a: 'No, es una marca visual dibujada sobre el renderizado de cada página, sin ningún efecto sobre los derechos de copia, impresión o extracción del texto. Para restringir esas acciones, use una herramienta de protección con contraseña, no una marca de agua.',
      },
      {
        q: '¿Puede la marca de agua estar en ruso, árabe o chino?',
        a: 'Sí. Un texto en español, francés, alemán, italiano, inglés o portugués se queda en la fuente estándar elegida. Un texto en otro alfabeto pasa por una fuente libre adecuada: griego, cirílico, letras de Europa central, árabe y hebreo (letras enlazadas, de derecha a izquierda), chino, japonés y coreano; la fuente de estos tres últimos idiomas se descarga una vez desde GitHub y se anuncia bajo el campo. Lo mismo vale para el formato personalizado de los números de página y el prefijo de la numeración Bates.',
      },
    ],
    pt: [
      {
        q: 'Como acrescentar uma marca d’água de texto em todas as páginas de um PDF?',
        a: 'Solte o PDF, digite o texto da marca d’água (por exemplo «CONFIDENCIAL» ou «RASCUNHO») ou escolha uma imagem (logotipo, carimbo), e ajuste tamanho, opacidade, ângulo, cor, fonte e posição. A marca d’água vale para todas as páginas ou só para as indicadas em «Páginas».',
      },
      {
        q: 'Posso ajustar a opacidade para que a marca d’água não atrapalhe a leitura?',
        a: 'Sim, a opacidade vai de 5 a 100 %, e a marca d’água pode ficar «Por baixo do conteúdo»: continua visível nas margens e nas áreas claras sem cobrir o texto.',
      },
      {
        q: 'O PDF é transmitido a um servidor para receber a marca d’água, e é gratuito?',
        a: 'Não, a marca d’água é incorporada diretamente no seu navegador, sem envio do documento, e a ferramenta é gratuita.',
      },
      {
        q: 'A marca d’água se repete várias vezes na página, em mosaico?',
        a: 'Sim, com «Mosaico»: a marca d’água é repetida em quincôncio por toda a página. As outras nove posições a colocam uma única vez (canto, borda ou centro).',
      },
      {
        q: 'Posso escolher um ângulo de rotação livre para a marca d’água?',
        a: 'Sim. Além de Diagonal, Horizontal e Vertical, «Personalizado» aceita qualquer ângulo de -180° a 180°.',
      },
      {
        q: 'A marca d’água impede que o meu PDF seja copiado ou reutilizado?',
        a: 'Não, é uma marca visual desenhada sobre a renderização de cada página, sem nenhum efeito sobre os direitos de cópia, impressão ou extração do texto. Para restringir essas ações, use uma ferramenta de proteção por senha, não uma marca d’água.',
      },
      {
        q: 'A marca d’água pode estar em russo, árabe ou chinês?',
        a: 'Sim. Um texto em português, francês, alemão, italiano, inglês ou espanhol fica na fonte padrão escolhida. Um texto em outro alfabeto passa por uma fonte livre adequada: grego, cirílico, letras da Europa central, árabe e hebraico (letras ligadas, da direita para a esquerda), chinês, japonês e coreano; a fonte destes três últimos idiomas é baixada uma vez do GitHub e anunciada sob o campo. O mesmo vale para o formato personalizado dos números de página e o prefixo da numeração Bates.',
      },
    ],
    hi: [
      {
        q: 'PDF के सभी पृष्ठों पर टेक्स्ट वॉटरमार्क कैसे जोड़ें?',
        a: 'PDF छोड़ें, वॉटरमार्क का टेक्स्ट लिखें (जैसे “गोपनीय” या “ड्राफ़्ट”) या कोई इमेज (लोगो, मोहर) चुनें, फिर आकार, पारदर्शिता, कोण, रंग, फ़ॉन्ट और स्थान तय करें। वॉटरमार्क सभी पृष्ठों पर लगता है, या सिर्फ़ उन पृष्ठों पर जो “पृष्ठ” में बताए गए हों।',
      },
      {
        q: 'क्या मैं पारदर्शिता ऐसी तय कर सकता हूँ कि वॉटरमार्क पढ़ने में बाधा न बने?',
        a: 'हाँ, पारदर्शिता 5 से 100 % तक बदली जा सकती है, और वॉटरमार्क “सामग्री के नीचे” जा सकता है: वह हाशियों और हल्के हिस्सों में दिखता रहता है बिना टेक्स्ट को ढके।',
      },
      {
        q: 'क्या वॉटरमार्क लगाने के लिए PDF किसी सर्वर को भेजी जाती है, और क्या यह मुफ़्त है?',
        a: 'नहीं, वॉटरमार्क सीधे आपके ब्राउज़र में जड़ा जाता है, दस्तावेज़ भेजे बिना, और टूल मुफ़्त है।',
      },
      {
        q: 'क्या वॉटरमार्क पृष्ठ पर कई बार दोहराया जाता है, मोज़ेक की तरह?',
        a: 'हाँ, “मोज़ेक” के साथ: वॉटरमार्क पृष्ठ की पूरी सतह पर तिरछी पाँतों में दोहराया जाता है। बाकी नौ स्थान उसे सिर्फ़ एक बार रखते हैं (कोने, किनारे या बीच में)।',
      },
      {
        q: 'क्या मैं वॉटरमार्क के लिए घुमाव का कोई भी कोण चुन सकता हूँ?',
        a: 'हाँ। तिरछा, क्षैतिज और ऊर्ध्वाधर के अलावा, “मुक्त” -180° से 180° तक कोई भी कोण लेता है।',
      },
      {
        q: 'क्या वॉटरमार्क मेरी PDF को कॉपी या दोबारा इस्तेमाल होने से रोकता है?',
        a: 'नहीं, यह हर पृष्ठ के रेंडर पर बनाया गया एक दृश्य चिह्न है, जिसका टेक्स्ट कॉपी करने, प्रिंट करने या निकालने के अधिकारों पर कोई असर नहीं। इन क्रियाओं को सीमित करने के लिए वॉटरमार्क नहीं, पासवर्ड से सुरक्षा का टूल इस्तेमाल करें।',
      },
      {
        q: 'क्या वॉटरमार्क रूसी, अरबी या चीनी में हो सकता है?',
        a: 'हाँ। फ़्रेंच, जर्मन, इतालवी, अंग्रेज़ी, स्पैनिश या पुर्तगाली का टेक्स्ट चुने हुए मानक फ़ॉन्ट में रहता है। किसी दूसरी लिपि का टेक्स्ट एक उपयुक्त मुक्त फ़ॉन्ट से गुज़रता है: यूनानी, सिरिलिक, मध्य यूरोप के अक्षर, अरबी और हिब्रू (जुड़े अक्षर, दाएँ से बाएँ), चीनी, जापानी और कोरियाई — इन आख़िरी तीन भाषाओं का फ़ॉन्ट GitHub से एक बार डाउनलोड होता है, जिसकी सूचना फ़ील्ड के नीचे दिखती है। यही बात पृष्ठ संख्या के कस्टम फ़ॉर्मैट और Bates संख्या के उपसर्ग पर भी लागू होती है।',
      },
    ],
    ar: [
      {
        q: 'كيف أضيف علامة مائية نصية إلى كل صفحات ملف PDF؟',
        a: 'أفلت ملف PDF، وأدخل نص العلامة المائية (مثل «سري» أو «مسودة») أو اختر صورة (شعارًا أو ختمًا)، ثم اضبط الحجم والشفافية والزاوية واللون والخط والموضع. وتُطبَّق العلامة المائية على كل الصفحات، أو على الصفحات المحددة في «الصفحات» فقط.',
      },
      {
        q: 'هل يمكنني ضبط الشفافية حتى لا تعيق العلامة المائية القراءة؟',
        a: 'نعم، تُضبط الشفافية من 5 إلى 100%، ويمكن وضع العلامة المائية «تحت المحتوى»: فتبقى مرئية في الهوامش والمناطق الفاتحة دون أن تغطي النص.',
      },
      {
        q: 'هل يُرسل ملف PDF إلى خادم لتُضاف إليه العلامة المائية، وهل هذا مجاني؟',
        a: 'لا، تُدمج العلامة المائية مباشرة داخل متصفحك، دون إرسال المستند، والأداة مجانية.',
      },
      {
        q: 'هل تتكرر العلامة المائية عدة مرات في الصفحة، على طريقة التبليط؟',
        a: 'نعم، مع «تبليط»: تتكرر العلامة المائية بالتناوب على كامل سطح الصفحة. أما المواضع التسعة الأخرى فتضعها مرة واحدة (في زاوية أو على حافة أو في الوسط).',
      },
      {
        q: 'هل يمكنني اختيار زاوية تدوير حرة للعلامة المائية؟',
        a: 'نعم. إضافة إلى قطري وأفقي وعمودي، يقبل «حر» أي زاوية من -180° إلى 180°.',
      },
      {
        q: 'هل تمنع العلامة المائية نسخ ملف PDF الخاص بي أو إعادة استخدامه؟',
        a: 'لا، فهي علامة بصرية مرسومة على عرض كل صفحة، دون أي أثر على حقوق النسخ أو الطباعة أو استخراج النص. ولتقييد هذه الإجراءات، استخدم أداة الحماية بكلمة مرور، لا العلامة المائية.',
      },
      {
        q: 'هل يمكن أن تكون العلامة المائية بالروسية أو العربية أو الصينية؟',
        a: 'نعم. يبقى النص بالفرنسية أو الألمانية أو الإيطالية أو الإنجليزية أو الإسبانية أو البرتغالية بالخط القياسي المختار. أما نص بأبجدية أخرى فيمر عبر خط حر مناسب: اليونانية والسيريلية وحروف أوروبا الوسطى والعربية والعبرية (بحروف متصلة، من اليمين إلى اليسار) والصينية واليابانية والكورية — ويُنزَّل خط هذه اللغات الثلاث الأخيرة مرة واحدة من GitHub، ويُعلَن عنه تحت الحقل. والأمر نفسه ينطبق على الصيغة المخصّصة لأرقام الصفحات وعلى بادئة ترقيم Bates.',
      },
    ],
    th: [
      {
        q: 'เพิ่มลายน้ำข้อความลงในทุกหน้าของ PDF ได้อย่างไร',
        a: 'วาง PDF ป้อนข้อความของลายน้ำ (เช่น “ข้อมูลลับ” หรือ “ฉบับร่าง”) หรือเลือกรูปภาพ (โลโก้ ตราประทับ) แล้วตั้งค่าขนาด ความทึบ มุม สี แบบอักษร และตำแหน่ง ลายน้ำใช้กับทุกหน้า หรือเฉพาะหน้าที่ระบุใน “หน้า”',
      },
      {
        q: 'ปรับความทึบเพื่อไม่ให้ลายน้ำรบกวนการอ่านได้หรือไม่',
        a: 'ได้ ความทึบปรับได้ตั้งแต่ 5 ถึง 100% และลายน้ำสามารถอยู่ “ใต้เนื้อหา” ได้ ซึ่งยังมองเห็นได้ที่ขอบและพื้นที่สว่างโดยไม่ทับข้อความ',
      },
      {
        q: 'PDF ถูกส่งไปยังเซิร์ฟเวอร์เพื่อใส่ลายน้ำหรือไม่ และฟรีหรือไม่',
        a: 'ไม่ ลายน้ำถูกฝังโดยตรงในเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสาร และเครื่องมือฟรี',
      },
      {
        q: 'ลายน้ำถูกทำซ้ำหลายครั้งบนหน้าแบบเรียงซ้ำหรือไม่',
        a: 'ใช่ ด้วย “เรียงซ้ำ” ลายน้ำถูกทำซ้ำแบบสลับตำแหน่งทั่วพื้นผิวของหน้า ส่วนอีกเก้าตำแหน่งวางเพียงครั้งเดียว (มุม ขอบ หรือกึ่งกลาง)',
      },
      {
        q: 'เลือกมุมการหมุนของลายน้ำอย่างอิสระได้หรือไม่',
        a: 'ได้ นอกเหนือจากแนวทแยง แนวนอน และแนวตั้ง “อิสระ” รับมุมใดก็ได้ตั้งแต่ -180° ถึง 180°',
      },
      {
        q: 'ลายน้ำป้องกันไม่ให้ PDF ของฉันถูกคัดลอกหรือนำไปใช้ซ้ำหรือไม่',
        a: 'ไม่ เป็นเครื่องหมายทางสายตาที่วาดบนการเรนเดอร์ของแต่ละหน้า โดยไม่มีผลต่อสิทธิ์ในการคัดลอก การพิมพ์ หรือการดึงข้อความ หากต้องการจำกัดการกระทำเหล่านี้ ให้ใช้เครื่องมือป้องกันด้วยรหัสผ่าน ไม่ใช่ลายน้ำ',
      },
      {
        q: 'ลายน้ำเป็นภาษารัสเซีย อาหรับ หรือจีนได้หรือไม่',
        a: 'ได้ ข้อความภาษาฝรั่งเศส เยอรมัน อิตาลี อังกฤษ สเปน หรือโปรตุเกสอยู่ในแบบอักษรมาตรฐานที่เลือก ข้อความในอักษรอื่นผ่านแบบอักษรเสรีที่เหมาะสม ได้แก่ กรีก ซีริลลิก อักษรยุโรปกลาง อาหรับและฮีบรู (ตัวอักษรเชื่อมต่อ จากขวาไปซ้าย) จีน ญี่ปุ่น และเกาหลี แบบอักษรของสามภาษาหลังดาวน์โหลดหนึ่งครั้งจาก GitHub และแจ้งใต้ช่อง เช่นเดียวกันสำหรับรูปแบบที่กำหนดเองของเลขหน้าและคำนำหน้าของการใส่เลข Bates',
      },
    ],
    ja: [
      {
        q: 'PDFのすべてのページに、テキストの透かしを入れるには？',
        a: 'PDFをドロップし、透かしのテキスト（たとえば「社外秘」や「下書き」）を入力するか、画像（ロゴ、スタンプ）を選び、サイズ、不透明度、角度、色、フォント、位置を調整します。透かしは、すべてのページ、または「ページ」で指定したページだけに適用されます。',
      },
      {
        q: '透かしが読みやすさの邪魔にならないよう、不透明度を調整できますか？',
        a: 'はい。不透明度は5〜100％の範囲で、透かしを「コンテンツの下」に置くこともできます。余白や明るい部分では見えたまま、テキストを覆いません。',
      },
      {
        q: '透かしを入れるために、PDFはサーバーに送られますか？ 無料ですか？',
        a: 'いいえ。透かしは、お使いのブラウザー内で直接組み込まれ、ドキュメントが送られることはありません。ツールは無料です。',
      },
      {
        q: '透かしを、ページ上にタイル状に、何度も繰り返せますか？',
        a: 'はい。「タイル状」を選ぶと、透かしがページ全体に、千鳥状に繰り返されます。ほかの9つの位置は、1回だけ置きます（隅、縁、または中央）。',
      },
      {
        q: '透かしの回転角度を、自由に決められますか？',
        a: 'はい。斜め、水平、垂直のほかに、「カスタム」では、-180°〜180°の任意の角度を指定できます。',
      },
      {
        q: '透かしがあると、PDFのコピーや再利用を防げますか？',
        a: 'いいえ。各ページの描画の上に描かれた見た目の印にすぎず、コピー、印刷、テキスト抽出の権利には、何の影響もありません。それらの操作を制限するには、透かしではなく、パスワード保護のツールを使ってください。',
      },
      {
        q: '透かしを、ロシア語、アラビア語、中国語にできますか？',
        a: 'はい。ポルトガル語、フランス語、ドイツ語、イタリア語、英語、スペイン語のテキストは、選んだ標準フォントのままです。ほかの文字体系のテキストは、適した自由なフォントで描かれます。対象は、ギリシャ文字、キリル文字、中央ヨーロッパの文字、アラビア語とヘブライ語（つなげ字、右から左へ）、中国語、日本語、韓国語です。この3言語のフォントは、GitHubから1回だけダウンロードされ、入力欄の下に告知されます。ページ番号のカスタム書式と、ベイツ番号の接頭辞でも、同じです。',
      },
    ],
    uk: [
      {
        q: 'Як додати текстовий водяний знак на всі сторінки PDF?',
        a: 'Перетягніть PDF, введіть текст водяного знака (наприклад, «КОНФІДЕНЦІЙНО» чи «ЧЕРНЕТКА») або оберіть зображення (логотип, штамп), а потім налаштуйте розмір, прозорість, кут, колір, шрифт і положення. Водяний знак застосовується до всіх сторінок або лише до сторінок, указаних у «Сторінки».',
      },
      {
        q: 'Чи можна налаштувати прозорість, щоб водяний знак не заважав читанню?',
        a: 'Так, прозорість налаштовується від 5 до 100 %, а водяний знак може перейти «Під вмістом»: він залишається видимим на полях і світлих ділянках, не закриваючи текст.',
      },
      {
        q: 'Чи PDF передається на сервер, щоб отримати водяний знак, і чи це безкоштовно?',
        a: 'Ні, водяний знак вбудовується безпосередньо у Вашому браузері, без надсилання документа, а інструмент безкоштовний.',
      },
      {
        q: 'Чи водяний знак повторюється кілька разів на сторінці, як мозаїка?',
        a: 'Так, із «Мозаїка»: водяний знак повторюється в шаховому порядку по всій поверхні сторінки. Інші девʼять положень розміщують його один раз (кут, край чи центр).',
      },
      {
        q: 'Чи можна обрати довільний кут повороту для водяного знака?',
        a: 'Так. Окрім «По діагоналі», «Горизонтально» й «Вертикально», «Власний» приймає будь-який кут від -180° до 180°.',
      },
      {
        q: 'Чи водяний знак перешкоджає копіюванню чи повторному використанню мого PDF?',
        a: 'Ні, це візуальна позначка, намальована на відтворенні кожної сторінки, без жодного впливу на права копіювання, друку чи витягнення тексту. Щоб обмежити ці дії, скористайтеся інструментом захисту паролем, а не водяним знаком.',
      },
      {
        q: 'Чи водяний знак може бути українською, арабською чи китайською?',
        a: 'Так. Текст французькою, німецькою, італійською, англійською, іспанською чи португальською залишається в обраному стандартному шрифті. Текст в іншій абетці проходить через відповідний вільний шрифт: грецька, кирилиця, літери Центральної Європи, арабська й іврит (зʼєднані літери, справа наліво), китайська, японська та корейська; шрифт для цих трьох останніх мов завантажується один раз із GitHub, про що повідомляється під полем. Те саме стосується власного формату номерів сторінок і префікса нумерації Бейтса.',
      },
    ],
    ko: [
      {
        q: 'PDF의 모든 페이지에 텍스트 워터마크를 넣으려면 어떻게 하나요?',
        a: 'PDF를 놓고 워터마크 텍스트(예: 「대외비」 또는 「초안」)를 입력하거나 이미지(로고, 스탬프)를 선택한 다음, 크기, 불투명도, 각도, 색상, 글꼴, 위치를 조정하세요. 워터마크는 모든 페이지에 적용되거나, 「페이지」에 지정한 페이지에만 적용됩니다.',
      },
      {
        q: '워터마크가 읽기를 방해하지 않도록 불투명도를 조절할 수 있나요?',
        a: '네, 불투명도는 5 %에서 100 %까지이며, 워터마크를 「콘텐츠 아래」에 둘 수도 있습니다. 텍스트를 가리지 않으면서 여백과 밝은 영역에서 계속 보입니다.',
      },
      {
        q: '워터마크를 넣으려면 PDF를 서버로 전송하나요? 무료인가요?',
        a: '아니요, 워터마크는 문서를 전송하지 않고 브라우저에서 바로 삽입되며, 도구는 무료입니다.',
      },
      {
        q: '워터마크를 페이지에 타일처럼 여러 번 반복할 수 있나요?',
        a: '네, 「타일 배열」을 선택하면 워터마크가 페이지 전체에 어긋나게 반복됩니다. 나머지 아홉 가지 위치는 워터마크를 한 번만(모서리, 가장자리, 가운데) 놓습니다.',
      },
      {
        q: '워터마크의 회전 각도를 자유롭게 정할 수 있나요?',
        a: '네. 대각선, 가로, 세로 외에 「사용자 지정」은 -180°에서 180°까지 모든 각도를 받습니다.',
      },
      {
        q: '워터마크가 PDF의 복사나 재사용을 막나요?',
        a: '아니요, 워터마크는 각 페이지의 렌더링 위에 그려지는 시각적 표시일 뿐이며 복사, 인쇄, 텍스트 추출 권한에는 아무 영향이 없습니다. 이런 동작을 제한하려면 워터마크가 아니라 비밀번호 보호 도구를 사용하세요.',
      },
      {
        q: '워터마크를 러시아어, 아랍어, 중국어로 넣을 수 있나요?',
        a: '네. 포르투갈어, 프랑스어, 독일어, 이탈리아어, 영어, 스페인어 텍스트는 선택한 표준 글꼴로 유지됩니다. 다른 문자 체계의 텍스트는 알맞은 자유 글꼴을 거칩니다: 그리스어, 키릴 문자, 중부 유럽 문자, 아랍어와 히브리어(이어 쓰는 글자, 오른쪽에서 왼쪽), 중국어, 일본어, 한국어입니다. 마지막 세 언어의 글꼴은 GitHub에서 한 번 내려받으며 입력란 아래에 안내됩니다. 페이지 번호의 사용자 지정 형식과 베이츠 번호의 접두어도 마찬가지입니다.',
      },
    ],
    ru: [
      {
        q: 'Как добавить текстовый водяной знак на все страницы PDF?',
        a: 'Перетащите PDF, введите текст водяного знака (например, «КОНФИДЕНЦИАЛЬНО» или «ЧЕРНОВИК») или выберите изображение (логотип, штамп), затем настройте размер, непрозрачность, угол, цвет, шрифт и положение. Водяной знак применяется ко всем страницам либо только к тем, что указаны в «Страницы».',
      },
      {
        q: 'Можно ли настроить непрозрачность, чтобы водяной знак не мешал чтению?',
        a: 'Да, непрозрачность настраивается от 5 до 100 %, а водяной знак можно поместить «Под содержимым»: он остаётся видимым на полях и в светлых областях, не закрывая текст.',
      },
      {
        q: 'Передаётся ли PDF на сервер для нанесения водяного знака, и бесплатно ли это?',
        a: 'Нет, водяной знак встраивается прямо в вашем браузере, без отправки документа, а инструмент бесплатный.',
      },
      {
        q: 'Повторяется ли водяной знак несколько раз на странице, мозаикой?',
        a: 'Да, с «Мозаикой»: водяной знак повторяется в шахматном порядке по всей поверхности страницы. Остальные девять положений ставят его один раз (угол, край или центр).',
      },
      {
        q: 'Можно ли выбрать произвольный угол поворота водяного знака?',
        a: 'Да. Помимо «По диагонали», «По горизонтали» и «По вертикали», «Произвольный» принимает любой угол от -180° до 180°.',
      },
      {
        q: 'Мешает ли водяной знак копированию или повторному использованию моего PDF?',
        a: 'Нет, это визуальная пометка, нарисованная на отрисовке каждой страницы, без какого-либо влияния на права копирования, печати или извлечения текста. Чтобы ограничить эти действия, используйте инструмент защиты паролем, а не водяной знак.',
      },
      {
        q: 'Может ли водяной знак быть на русском, арабском или китайском?',
        a: 'Да. Текст на французском, немецком, итальянском, английском, испанском или португальском остаётся в выбранном стандартном шрифте. Текст на другой письменности проходит через подходящий свободный шрифт: греческий, кириллица, буквы Центральной Европы, арабский и иврит (связные буквы, справа налево), китайский, японский и корейский — шрифт для этих трёх последних языков загружается один раз с GitHub, о чём сообщается под полем. То же относится к своему формату номеров страниц и префиксу нумерации Бейтса.',
      },
    ],
    zh: [
      {
        q: '如何在 PDF 的所有页面上添加文字水印？',
        a: '放入 PDF，输入水印文字（例如“机密”或“草稿”），或选择一张图片（徽标、印章），然后设置大小、不透明度、角度、颜色、字体和位置。水印会应用到所有页面，或者只应用到“页面”中指定的页面。',
      },
      {
        q: '我可以调整不透明度，让水印不妨碍阅读吗？',
        a: '可以，不透明度可在 5% 至 100% 之间调整，而且水印可以设为“在内容下方”：它仍然会在页边和浅色区域中可见，而不会盖住文字。',
      },
      {
        q: '添加水印时，PDF 会被传输到服务器吗？这是免费的吗？',
        a: '不会，水印直接在您的浏览器中嵌入，不会发送文档，而且这个工具免费。',
      },
      {
        q: '水印会像平铺那样，在页面上重复多次吗？',
        a: '会的，选择“平铺”：水印会交错重复，铺满页面的整个表面。其他九个位置，则只放置一次（角落、边缘或中央）。',
      },
      {
        q: '我可以为水印选择任意的旋转角度吗？',
        a: '可以。除了对角线、水平和垂直之外，“自由”接受从 -180° 到 180° 的任意角度。',
      },
      {
        q: '水印能阻止我的 PDF 被复制或再利用吗？',
        a: '不能，它只是画在每页渲染结果上的视觉标记，对复制、打印或提取文字的权限没有任何影响。若要限制这些操作，请使用密码保护工具，而不是水印。',
      },
      {
        q: '水印可以是俄文、阿拉伯文或中文吗？',
        a: '可以。法语、德语、意大利语、英语、西班牙语或葡萄牙语的文字，保持所选的标准字体。使用其他字母表的文字，会采用合适的免费字体：希腊文、西里尔文、中欧字母、阿拉伯文和希伯来文（连写的字母，从右向左）、中文、日文和韩文——后三种语言的字体，会从 GitHub 下载一次，并在输入框下方给出提示。页码的自定义格式，以及 Bates 编号的前缀，也同样如此。',
      },
    ],
    pl: [
      {
        q: 'Jak dodać tekstowy znak wodny na wszystkich stronach pliku PDF?',
        a: 'Upuść plik PDF, wpisz tekst znaku wodnego (na przykład „POUFNE” albo „WERSJA ROBOCZA”) lub wybierz obraz (logo, pieczątkę), i dostosuj rozmiar, przezroczystość, kąt, kolor, czcionkę i pozycję. Znak wodny obejmuje wszystkie strony albo tylko wskazane w polu „Strony”.',
      },
      {
        q: 'Czy mogę dostosować przezroczystość, aby znak wodny nie przeszkadzał w czytaniu?',
        a: 'Tak, przezroczystość waha się od 5 do 100%, a znak wodny może być „Pod treścią”: pozostaje widoczny na marginesach i w jasnych obszarach, nie zasłaniając tekstu.',
      },
      {
        q: 'Czy plik PDF jest przesyłany na serwer, aby otrzymać znak wodny, i czy to darmowe?',
        a: 'Nie, znak wodny jest wbudowywany bezpośrednio w Twojej przeglądarce, bez wysyłania dokumentu, a narzędzie jest darmowe.',
      },
      {
        q: 'Czy znak wodny powtarza się kilka razy na stronie, w mozaikę?',
        a: 'Tak, dzięki „Mozaice”: znak wodny jest powtarzany w układzie przestawnym na całej stronie. Pozostałych dziewięć pozycji umieszcza go raz (róg, krawędź lub środek).',
      },
      {
        q: 'Czy mogę wybrać dowolny kąt obrotu dla znaku wodnego?',
        a: 'Tak. Oprócz „Ukośnie”, „Poziomo” i „Pionowo”, „Niestandardowy” akceptuje dowolny kąt od -180° do 180°.',
      },
      {
        q: 'Czy znak wodny uniemożliwia kopiowanie lub ponowne wykorzystanie mojego pliku PDF?',
        a: 'Nie, to wizualny znak narysowany na renderowaniu każdej strony, bez żadnego wpływu na prawa kopiowania, drukowania czy wyodrębniania tekstu. Aby ograniczyć te działania, użyj narzędzia zabezpieczania hasłem, a nie znaku wodnego.',
      },
      {
        q: 'Czy znak wodny może być po rosyjsku, arabsku lub chińsku?',
        a: 'Tak. Tekst po polsku, francusku, niemiecku, włosku, angielsku lub hiszpańsku pozostaje w wybranej czcionce standardowej. Tekst w innym alfabecie przechodzi przez odpowiednią czcionkę swobodną: grecki, cyrylica, litery Europy Środkowej, arabski i hebrajski (litery łączone, od prawej do lewej), chiński, japoński i koreański; czcionka tych trzech ostatnich języków jest pobierana raz z GitHub i sygnalizowana pod polem. To samo dotyczy niestandardowego formatu numerów stron i prefiksu numeracji Bates.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’in tüm sayfalarına bir metin filigranı nasıl eklenir?',
        a: 'PDF’i bırakın, filigran metnini yazın (örneğin «GİZLİ» veya «TASLAK») veya bir görsel seçin (logo, damga) ve boyutu, opaklığı, açıyı, rengi, yazı tipini ve konumu ayarlayın. Filigran tüm sayfalar için veya yalnızca «Sayfalar»da belirtilenler için geçerlidir.',
      },
      {
        q: 'Filigranın okumaya engel olmaması için opaklığı ayarlayabilir miyim?',
        a: 'Evet, opaklık %5 ile %100 arasında değişir ve filigran «İçeriğin altında» olabilir: kenar boşluklarında ve açık alanlarda metni kapatmadan görünür kalır.',
      },
      {
        q: 'PDF, filigran almak için bir sunucuya mı iletiliyor, ve ücretsiz mi?',
        a: 'Hayır, filigran doğrudan tarayıcınızda dahil edilir, belge gönderilmeden, ve araç ücretsizdir.',
      },
      {
        q: 'Filigran sayfada birden çok kez, mozaik şeklinde tekrarlanıyor mu?',
        a: 'Evet, «Mozaik» ile: filigran tüm sayfa boyunca şaşırtmalı olarak tekrarlanır. Diğer dokuz konum onu yalnızca bir kez yerleştirir (köşe, kenar veya orta).',
      },
      {
        q: 'Filigran için serbest bir döndürme açısı seçebilir miyim?',
        a: 'Evet. Çapraz, Yatay ve Dikey’e ek olarak, «Özel» -180° ile 180° arasında herhangi bir açıyı kabul eder.',
      },
      {
        q: 'Filigran, PDF’imin kopyalanmasını veya yeniden kullanılmasını engeller mi?',
        a: 'Hayır, her sayfanın görüntüsünün üzerine çizilen görsel bir işarettir, metnin kopyalanması, yazdırılması veya çıkarılması hakları üzerinde hiçbir etkisi yoktur. Bu eylemleri kısıtlamak için filigran değil, parola korumalı bir araç kullanın.',
      },
      {
        q: 'Filigran Rusça, Arapça veya Çince olabilir mi?',
        a: 'Evet. Portekizce, Fransızca, Almanca, İtalyanca, İngilizce veya İspanyolca bir metin, seçilen standart yazı tipinde kalır. Başka bir alfabedeki bir metin, uygun ücretsiz bir yazı tipinden geçer: Yunanca, Kiril, Orta Avrupa harfleri, Arapça ve İbranice (bağlı harfler, sağdan sola), Çince, Japonca ve Korece; bu son üç dilin yazı tipi GitHub’dan bir kez indirilir ve alanın altında duyurulur. Aynı durum, sayfa numaralarının özel biçimi ve Bates numaralandırma ön eki için de geçerlidir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menambahkan tanda air teks ke semua halaman PDF?',
        a: 'Unggah PDF, masukkan teks tanda air (misalnya «RAHASIA» atau «DRAF») atau pilih gambar (logo, stempel), lalu atur ukuran, opasitas, sudut, warna, font, dan posisinya. Tanda air diterapkan ke semua halaman, atau hanya halaman yang ditentukan pada «Halaman».',
      },
      {
        q: 'Bisakah saya mengatur opasitas agar tanda air tidak mengganggu pembacaan?',
        a: 'Bisa, opasitas dapat diatur dari 5 hingga 100 %, dan tanda air dapat diposisikan «Di bawah isi»: tetap terlihat di margin dan area terang tanpa menutupi teks.',
      },
      {
        q: 'Apakah PDF dikirim ke server untuk menerima tanda air, dan apakah ini gratis?',
        a: 'Tidak, tanda air disisipkan langsung di peramban Anda, tanpa mengirim dokumen, dan alat ini gratis.',
      },
      {
        q: 'Apakah tanda air diulang beberapa kali di halaman, seperti mosaik?',
        a: 'Bisa, dengan «Mosaik»: tanda air diulang secara berselang-seling di seluruh permukaan halaman. Sembilan posisi lainnya menempatkannya hanya sekali (sudut, tepi, atau tengah).',
      },
      {
        q: 'Bisakah saya memilih sudut rotasi bebas untuk tanda air?',
        a: 'Bisa. Selain Diagonal, Horizontal, dan Vertikal, «Bebas» menerima sudut berapa pun dari -180° hingga 180°.',
      },
      {
        q: 'Apakah tanda air mencegah PDF saya disalin atau digunakan ulang?',
        a: 'Tidak, ini hanya tanda visual yang digambar pada render setiap halaman, tanpa efek apa pun terhadap hak menyalin, mencetak, atau mengekstrak teks. Untuk membatasi tindakan ini, gunakan alat perlindungan kata sandi, bukan tanda air.',
      },
      {
        q: 'Bisakah tanda air ditulis dalam bahasa Rusia, Arab, atau Tionghoa?',
        a: 'Bisa. Teks dalam bahasa Prancis, Jerman, Italia, Inggris, Spanyol, atau Portugis tetap menggunakan font standar yang dipilih. Teks dalam alfabet lain menggunakan font bebas yang sesuai: Yunani, Sirilik, huruf Eropa Tengah, Arab dan Ibrani (huruf tersambung, dari kanan ke kiri), Tionghoa, Jepang, dan Korea — font untuk tiga bahasa terakhir ini diunduh sekali dari GitHub, diumumkan di bawah kolom. Hal yang sama berlaku untuk format kustom nomor halaman dan awalan penomoran Bates.',
      },
    ],
    nl: [
      {
        q: 'Hoe voeg ik een tekstwatermerk toe aan alle pagina’s van een PDF?',
        a: 'Plaats de PDF, typ de tekst van het watermerk (bijvoorbeeld “VERTROUWELIJK” of “CONCEPT”) of kies een afbeelding (logo, stempel), en pas grootte, dekking, hoek, kleur, lettertype en positie aan. Het watermerk geldt voor alle pagina’s of alleen voor de pagina’s die u opgeeft bij “Pagina’s”.',
      },
      {
        q: 'Kan ik de dekking aanpassen zodat het watermerk het lezen niet stoort?',
        a: 'Ja, de dekking loopt van 5 tot 100%, en het watermerk kan “Onder de inhoud” worden geplaatst: het blijft zichtbaar in de marges en lichte gebieden zonder de tekst te bedekken.',
      },
      {
        q: 'Wordt de PDF naar een server verzonden om het watermerk te krijgen, en is de tool gratis?',
        a: 'Nee, het watermerk wordt rechtstreeks in uw browser toegevoegd, zonder het document te verzenden, en de tool is gratis.',
      },
      {
        q: 'Herhaalt het watermerk zich meerdere keren op de pagina, in een patroon?',
        a: 'Ja, met “Mozaïek”: het watermerk wordt in een verspringend patroon over de hele pagina herhaald. De andere negen posities plaatsen het slechts één keer (hoek, rand of midden).',
      },
      {
        q: 'Kan ik een vrije rotatiehoek kiezen voor het watermerk?',
        a: 'Ja. Naast Diagonaal, Horizontaal en Verticaal accepteert “Aangepast” elke hoek van -180° tot 180°.',
      },
      {
        q: 'Verhindert het watermerk dat mijn PDF wordt gekopieerd of hergebruikt?',
        a: 'Nee, het is een visueel merkteken dat over de weergave van elke pagina wordt getekend, zonder enig effect op de rechten om de tekst te kopiëren, af te drukken of te extraheren. Om die handelingen te beperken, gebruikt u een tool voor wachtwoordbeveiliging, geen watermerk.',
      },
      {
        q: 'Kan het watermerk in het Russisch, Arabisch of Chinees staan?',
        a: 'Ja. Tekst in het Nederlands, Frans, Duits, Italiaans, Engels of Spaans gebruikt het gekozen standaardlettertype. Tekst in een ander alfabet gebruikt een geschikt vrij lettertype: Grieks, Cyrillisch, letters van Midden-Europa, Arabisch en Hebreeuws (verbonden letters, van rechts naar links), Chinees, Japans en Koreaans; het lettertype van deze laatste drie talen wordt eenmalig van GitHub gedownload en aangekondigd onder het veld. Hetzelfde geldt voor het aangepaste formaat van de paginanummers en het voorvoegsel van de Bates-nummering.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để thêm hình mờ dạng chữ vào tất cả các trang của một PDF?',
        a: 'Thả tệp PDF vào, nhập văn bản của hình mờ (ví dụ « BẢO MẬT » hoặc « BẢN NHÁP ») hoặc chọn một hình ảnh (logo, con dấu), sau đó chỉnh kích thước, độ mờ, góc xoay, màu sắc, phông chữ và vị trí. Hình mờ được áp dụng cho tất cả các trang, hoặc chỉ những trang được chỉ định trong « Trang ».',
      },
      {
        q: 'Tôi có thể chỉnh độ mờ để hình mờ không gây khó đọc không?',
        a: 'Có, độ mờ có thể chỉnh từ 5 đến 100%, và hình mờ có thể đặt « Dưới nội dung »: nó vẫn hiển thị ở lề và các vùng sáng mà không che văn bản.',
      },
      {
        q: 'Tệp PDF có được gửi lên máy chủ để thêm hình mờ không, và việc này có miễn phí không?',
        a: 'Không, hình mờ được ghép trực tiếp ngay trong trình duyệt của bạn, không gửi tài liệu đi, và công cụ này miễn phí.',
      },
      {
        q: 'Hình mờ có được lặp lại nhiều lần trên trang theo kiểu khảm không?',
        a: 'Có, với « Khảm »: hình mờ được lặp lại so le trên toàn bộ bề mặt trang. Chín vị trí còn lại chỉ đặt hình mờ một lần duy nhất (góc, cạnh hoặc giữa trang).',
      },
      {
        q: 'Tôi có thể chọn góc xoay tự do cho hình mờ không?',
        a: 'Có. Ngoài Chéo, Ngang và Dọc, « Tự do » chấp nhận bất kỳ góc nào từ -180° đến 180°.',
      },
      {
        q: 'Hình mờ có ngăn PDF của tôi bị sao chép hoặc tái sử dụng không?',
        a: 'Không, đây chỉ là một dấu hiệu hình ảnh được vẽ lên phần hiển thị của mỗi trang, không có tác dụng gì đến quyền sao chép, in ấn hay trích xuất văn bản. Để hạn chế những thao tác đó, hãy dùng công cụ bảo vệ bằng mật khẩu, không phải hình mờ.',
      },
      {
        q: 'Hình mờ có thể viết bằng tiếng Nga, tiếng Ả Rập hoặc tiếng Trung không?',
        a: 'Có. Văn bản bằng tiếng Việt, tiếng Pháp, tiếng Đức, tiếng Ý, tiếng Anh, tiếng Tây Ban Nha hoặc tiếng Bồ Đào Nha vẫn giữ phông chữ chuẩn đã chọn. Văn bản ở bảng chữ cái khác sẽ dùng phông chữ mở phù hợp: tiếng Hy Lạp, chữ Kirin, các chữ cái Trung Âu, tiếng Ả Rập và tiếng Do Thái (chữ nối liền, viết từ phải sang trái), tiếng Trung, tiếng Nhật và tiếng Hàn — phông chữ cho ba ngôn ngữ cuối này được tải về một lần từ GitHub, được thông báo bên dưới ô nhập. Điều này cũng áp dụng cho định dạng tùy chỉnh của số trang và tiền tố của đánh số Bates.',
      },
    ],
  },
  'retirer-filigrane': {
    fr: [
      {
        q: 'Cet outil peut-il retirer n’importe quel filigrane d’un PDF ?',
        a: 'Il retire les filigranes posés en surcouche du document — tampons, calques nommés « Brouillon » ou « Filigrane », blocs répétés sur presque chaque page — en les excisant du flux de contenu sans toucher au reste. En revanche, un filigrane fusionné dans l’image d’une page scannée n’est plus un élément séparable : l’outil ne peut pas le retirer.',
      },
      {
        q: 'Ai-je le droit de retirer un filigrane d’un PDF avec cet outil ?',
        a: 'Seulement si vous détenez les droits sur le document. Retirer une mention de propriété, le tampon d’un tiers ou un filigrane de licence sans autorisation peut constituer une atteinte au droit d’auteur ou à un contrat, indépendamment de la faisabilité technique.',
      },
      {
        q: 'Le fichier est-il envoyé sur un serveur pour l’analyse des filigranes ?',
        a: 'Non, la détection et le retrait sont calculés localement dans votre navigateur, sans transmission du PDF, et l’outil est gratuit à l’usage.',
      },
      {
        q: 'Cet outil supprime-t-il aussi une signature électronique du PDF ?',
        a: 'Non. L’outil retire des éléments de dessin en surcouche (tampons, calques, blocs répétés) ; une signature électronique n’en fait pas partie et n’est jamais touchée. Pour vérifier ou gérer une signature, utilisez l’outil dédié « Vérifier une signature ».',
      },
    ],
    de: [
      {
        q: 'Kann dieses Werkzeug jedes Wasserzeichen aus einem PDF entfernen?',
        a: 'Es entfernt Wasserzeichen, die dem Dokument überlagert wurden — Stempel, Ebenen mit Namen wie «Entwurf» oder «Wasserzeichen», auf fast jeder Seite identisch wiederholte Blöcke —, indem es sie aus dem Inhaltsstrom herausschneidet, ohne den Rest zu verändern. Ein Wasserzeichen, das mit dem Seitenbild eines eingescannten Dokuments verschmolzen ist, ist dagegen kein trennbares Element mehr: Das Werkzeug kann es nicht entfernen.',
      },
      {
        q: 'Darf ich mit diesem Werkzeug ein Wasserzeichen aus einem PDF entfernen?',
        a: 'Nur, wenn Sie die Rechte am Dokument besitzen. Einen Eigentumsvermerk, den Stempel eines Dritten oder ein Lizenz-Wasserzeichen ohne Erlaubnis zu entfernen, kann unabhängig von der technischen Machbarkeit einen Verstoss gegen Urheberrecht oder Vertrag darstellen.',
      },
      {
        q: 'Wird die Datei zur Analyse der Wasserzeichen an einen Server gesendet?',
        a: 'Nein, Erkennung und Entfernung werden lokal in Ihrem Browser berechnet, ohne Übertragung des PDF, und das Werkzeug ist kostenlos nutzbar.',
      },
    ],
    it: [
      {
        q: 'Questo strumento può rimuovere qualsiasi filigrana da un PDF?',
        a: 'Rimuove le filigrane sovrapposte al documento — timbri, livelli denominati «Bozza» o «Filigrana», blocchi ripetuti in modo identico su quasi ogni pagina — asportandole dal flusso di contenuto senza alterare il resto. Una filigrana fusa nell’immagine di una pagina scansionata, invece, non è più un elemento separabile: lo strumento non può rimuoverla.',
      },
      {
        q: 'Ho il diritto di rimuovere una filigrana da un PDF con questo strumento?',
        a: 'Solo se detiene i diritti sul documento. Rimuovere una dicitura di proprietà, il timbro di un terzo o una filigrana di licenza senza autorizzazione può costituire una violazione del diritto d’autore o di un contratto, indipendentemente dalla fattibilità tecnica.',
      },
      {
        q: 'Il file viene inviato a un server per l’analisi delle filigrane?',
        a: 'No, il rilevamento e la rimozione vengono calcolati localmente nel Suo browser, senza trasmissione del PDF, e lo strumento è gratuito.',
      },
    ],
    en: [
      {
        q: 'Can this tool remove any watermark from a PDF?',
        a: 'It removes watermarks laid over the document — stamp annotations, layers named “Draft” or “Watermark”, drawing blocks repeated identically on almost every page — by excising them from the content stream without touching the rest. A watermark merged into the page image of a scanned document, though, is no longer a separable element: this tool won’t remove it.',
      },
      {
        q: 'Am I allowed to remove a watermark from a PDF with this tool?',
        a: 'Only if you hold the rights to the document. Removing an ownership mark, a third party’s stamp or a licensing watermark without authorization can amount to a copyright or contract violation, regardless of whether it’s technically possible.',
      },
      {
        q: 'Is the file uploaded to a server for watermark analysis?',
        a: 'No, detection and removal are computed locally in your browser, with no upload of the PDF, and the tool is free to use.',
      },
    ],
    es: [
      {
        q: '¿Puede esta herramienta retirar cualquier marca de agua de un PDF?',
        a: 'Retira las marcas de agua colocadas como capa sobre el documento — sellos, capas llamadas «Borrador» o «Marca de agua», bloques repetidos en casi todas las páginas — extirpándolas del flujo de contenido sin tocar el resto. En cambio, una marca de agua fusionada en la imagen de una página escaneada ya no es un elemento separable: la herramienta no puede retirarla.',
      },
      {
        q: '¿Tengo derecho a retirar una marca de agua de un PDF con esta herramienta?',
        a: 'Solo si posee los derechos sobre el documento. Retirar una mención de propiedad, el sello de un tercero o una marca de agua de licencia sin autorización puede constituir una vulneración del derecho de autor o de un contrato, independientemente de la viabilidad técnica.',
      },
      {
        q: '¿Se envía el archivo a un servidor para el análisis de las marcas de agua?',
        a: 'No, la detección y la eliminación se calculan localmente en su navegador, sin transmisión del PDF, y la herramienta es gratuita de usar.',
      },
    ],
    pt: [
      {
        q: 'Esta ferramenta consegue remover qualquer marca d’água de um PDF?',
        a: 'Ela remove as marcas d’água colocadas como camada sobre o documento — carimbos, camadas chamadas «Rascunho» ou «Marca d’água», blocos repetidos em quase todas as páginas — extirpando-as do fluxo de conteúdo sem tocar no resto. Por outro lado, uma marca d’água fundida na imagem de uma página digitalizada já não é um elemento separável: a ferramenta não consegue removê-la.',
      },
      {
        q: 'Tenho o direito de remover uma marca d’água de um PDF com esta ferramenta?',
        a: 'Só se você detiver os direitos sobre o documento. Remover uma menção de propriedade, o carimbo de um terceiro ou uma marca d’água de licença sem autorização pode constituir uma violação de direito autoral ou de contrato, independentemente da viabilidade técnica.',
      },
      {
        q: 'O arquivo é enviado a um servidor para a análise das marcas d’água?',
        a: 'Não, a detecção e a remoção são calculadas localmente no seu navegador, sem transmissão do PDF, e a ferramenta é gratuita.',
      },
    ],
    hi: [
      {
        q: 'क्या यह टूल PDF से कोई भी वॉटरमार्क हटा सकता है?',
        a: 'यह दस्तावेज़ के ऊपर रखे वॉटरमार्क हटाता है — मोहरें, “ड्राफ़्ट” या “वॉटरमार्क” नाम की परतें, लगभग हर पृष्ठ पर दोहराए गए खंड — उन्हें सामग्री-धारा से काटकर, बाकी को छुए बिना। पर स्कैन किए गए पृष्ठ की इमेज में घुल चुका वॉटरमार्क अब अलग किया जा सकने वाला तत्व नहीं रहा: टूल उसे हटा नहीं सकता।',
      },
      {
        q: 'क्या इस टूल से PDF का वॉटरमार्क हटाने का मुझे अधिकार है?',
        a: 'सिर्फ़ तब जब दस्तावेज़ पर आपके अधिकार हों। स्वामित्व का उल्लेख, किसी तीसरे पक्ष की मोहर या लाइसेंस का वॉटरमार्क बिना अनुमति हटाना कॉपीराइट या अनुबंध का उल्लंघन हो सकता है, तकनीकी रूप से संभव होने से अलग।',
      },
      {
        q: 'क्या वॉटरमार्क के विश्लेषण के लिए फ़ाइल किसी सर्वर को भेजी जाती है?',
        a: 'नहीं, पहचान और हटाना आपके ब्राउज़र में स्थानीय रूप से निकाले जाते हैं, PDF भेजे बिना, और टूल उपयोग में मुफ़्त है।',
      },
      {
        q: 'क्या यह टूल PDF से इलेक्ट्रॉनिक हस्ताक्षर भी हटाता है?',
        a: 'नहीं। टूल ऊपर रखे चित्र-तत्व (मोहरें, परतें, दोहराए खंड) हटाता है; इलेक्ट्रॉनिक हस्ताक्षर उनमें नहीं आता और उसे कभी छुआ नहीं जाता। हस्ताक्षर जाँचने या संभालने के लिए समर्पित टूल “हस्ताक्षर सत्यापित करें” इस्तेमाल करें।',
      },
    ],
    ar: [
      {
        q: 'هل تستطيع هذه الأداة إزالة أي علامة مائية من ملف PDF؟',
        a: 'تزيل العلامات المائية الموضوعة في طبقة علوية فوق المستند — أختام وطبقات تسمى «مسودة» أو «علامة مائية» وكتل متكررة في كل صفحة تقريبًا — باستئصالها من تدفق المحتوى دون المساس بالباقي. أما العلامة المائية المدمجة في صورة صفحة ممسوحة ضوئيًا فلم تعد عنصرًا قابلًا للفصل: ولا تستطيع الأداة إزالتها.',
      },
      {
        q: 'هل يحق لي إزالة علامة مائية من ملف PDF بهذه الأداة؟',
        a: 'فقط إذا كنت تملك الحقوق على المستند. فإزالة إشارة ملكية أو ختم طرف ثالث أو علامة مائية ترخيص دون إذن قد تشكّل مساسًا بحقوق المؤلف أو بعقد، بصرف النظر عن الإمكان التقني.',
      },
      {
        q: 'هل يُرسل الملف إلى خادم لتحليل العلامات المائية؟',
        a: 'لا، يُحسب الاكتشاف والإزالة محليًا داخل متصفحك، دون إرسال ملف PDF، والأداة مجانية الاستخدام.',
      },
      {
        q: 'هل تزيل هذه الأداة أيضًا توقيعًا إلكترونيًا من ملف PDF؟',
        a: 'لا. تزيل الأداة عناصر رسم في طبقة علوية (أختامًا وطبقات وكتلًا متكررة)؛ والتوقيع الإلكتروني ليس منها ولا يُمَسّ أبدًا. وللتحقق من توقيع أو إدارته، استخدم الأداة المخصصة «التحقق من توقيع».',
      },
    ],
    th: [
      {
        q: 'เครื่องมือนี้ลบลายน้ำใดก็ได้ออกจาก PDF หรือไม่',
        a: 'ลบลายน้ำที่วางซ้อนอยู่บนเอกสาร ได้แก่ ตราประทับ เลเยอร์ที่ชื่อ “Brouillon” หรือ “Filigrane” บล็อกที่ซ้ำในแทบทุกหน้า โดยตัดออกจากสตรีมเนื้อหาโดยไม่แตะต้องส่วนที่เหลือ แต่ลายน้ำที่ผสานอยู่ในภาพของหน้าที่สแกนไม่ใช่องค์ประกอบที่แยกออกได้อีก เครื่องมือลบไม่ได้',
      },
      {
        q: 'ฉันมีสิทธิ์ลบลายน้ำออกจาก PDF ด้วยเครื่องมือนี้หรือไม่',
        a: 'เฉพาะเมื่อคุณมีสิทธิ์ในเอกสาร การลบข้อความแสดงความเป็นเจ้าของ ตราประทับของบุคคลที่สาม หรือลายน้ำของใบอนุญาตโดยไม่ได้รับอนุญาตอาจเป็นการละเมิดลิขสิทธิ์หรือสัญญา ไม่ว่าจะทำได้ในทางเทคนิคหรือไม่',
      },
      {
        q: 'ไฟล์ถูกส่งไปยังเซิร์ฟเวอร์เพื่อวิเคราะห์ลายน้ำหรือไม่',
        a: 'ไม่ การตรวจจับและการลบคำนวณในเครื่องในเบราว์เซอร์ของคุณ โดยไม่ส่ง PDF และเครื่องมือใช้ฟรี',
      },
      {
        q: 'เครื่องมือนี้ลบลายมือชื่ออิเล็กทรอนิกส์ออกจาก PDF ด้วยหรือไม่',
        a: 'ไม่ เครื่องมือนำองค์ประกอบภาพวาดที่วางซ้อนออก (ตราประทับ เลเยอร์ บล็อกที่ซ้ำ) ลายมือชื่ออิเล็กทรอนิกส์ไม่อยู่ในนั้นและไม่เคยถูกแตะต้อง หากต้องการตรวจสอบหรือจัดการลายมือชื่อ ให้ใช้เครื่องมือเฉพาะ “ตรวจสอบลายมือชื่อ”',
      },
    ],
    ja: [
      {
        q: 'このツールは、PDFのどんな透かしでも取り除けますか？',
        a: 'ドキュメントに重ねて置かれた透かし（スタンプ、「下書き」や「透かし」という名前のレイヤー、ほぼすべてのページに繰り返されるブロック）を、残りに手を加えずに、コンテンツのストリームから取り除きます。一方、スキャンしたページの画像に溶け込んだ透かしは、もう分離できる要素ではなく、ツールでは取り除けません。',
      },
      {
        q: 'このツールで、PDFの透かしを取り除く権利が、私にありますか？',
        a: 'ドキュメントについて権利をお持ちの場合に限ります。所有者の表示、第三者のスタンプ、ライセンスの透かしを、許可なく取り除くことは、技術的に可能かどうかにかかわらず、著作権や契約の違反にあたるおそれがあります。',
      },
      {
        q: '透かしを解析するために、ファイルはサーバーに送られますか？',
        a: 'いいえ。検出と削除は、お使いのブラウザー内でローカルに計算され、PDFが送信されることはありません。ツールは無料です。',
      },
    ],
    uk: [
      {
        q: 'Чи може цей інструмент прибрати будь-який водяний знак із PDF?',
        a: 'Він прибирає водяні знаки, накладені на документ (штампи, шари з назвою «Чернетка» чи «Водяний знак», блоки, повторені майже на кожній сторінці), вилучаючи їх із потоку вмісту, не чіпаючи решти. Натомість водяний знак, злитий із зображенням відсканованої сторінки, уже не є відокремлюваним елементом: інструмент не може його прибрати.',
      },
      {
        q: 'Чи маю я право видаляти водяний знак із PDF цим інструментом?',
        a: 'Лише якщо Ви маєте права на документ. Видалення позначки про право власності, штампа третьої сторони чи ліцензійного водяного знака без дозволу може порушувати авторське право чи договір, незалежно від технічної здійсненності.',
      },
      {
        q: 'Чи файл надсилається на сервер для аналізу водяних знаків?',
        a: 'Ні, виявлення й видалення обчислюються локально у Вашому браузері, без передавання PDF, а інструмент безкоштовний у користуванні.',
      },
      {
        q: 'Чи цей інструмент також видаляє електронний підпис із PDF?',
        a: 'Ні. Інструмент прибирає елементи малюнка в накладенні (штампи, шари, повторювані блоки); електронний підпис до них не належить і ніколи не зачіпається. Щоб перевірити чи керувати підписом, скористайтеся окремим інструментом «Перевірити підпис».',
      },
    ],
    ko: [
      {
        q: '이 도구로 PDF의 모든 워터마크를 제거할 수 있나요?',
        a: '문서 위에 레이어로 놓인 워터마크, 즉 스탬프, 「초안」이나 「워터마크」라는 이름의 레이어, 거의 모든 페이지에서 반복되는 블록을 나머지는 건드리지 않고 콘텐츠 스트림에서 제거합니다. 반면 스캔한 페이지의 이미지에 합쳐진 워터마크는 더 이상 분리할 수 있는 요소가 아니므로 도구로 제거할 수 없습니다.',
      },
      {
        q: '이 도구로 PDF의 워터마크를 제거할 권리가 있나요?',
        a: '문서에 대한 권리를 가진 경우에만 가능합니다. 소유권 표시, 제3자의 스탬프, 라이선스 워터마크를 허락 없이 제거하면 기술적으로 가능하더라도 저작권이나 계약을 위반할 수 있습니다.',
      },
      {
        q: '워터마크를 분석하기 위해 파일이 서버로 전송되나요?',
        a: '아니요, 감지와 제거는 PDF를 전송하지 않고 브라우저에서 로컬로 계산되며, 도구는 무료입니다.',
      },
    ],
    ru: [
      {
        q: 'Может ли этот инструмент убрать любой водяной знак из PDF?',
        a: 'Он убирает водяные знаки, наложенные поверх документа, — штампы, слои с названиями «Черновик» или «Водяной знак», блоки, повторяющиеся почти на каждой странице, — вырезая их из потока содержимого, не затрагивая остальное. Однако водяной знак, слитый с изображением отсканированной страницы, больше не является отделимым элементом: инструмент не может его убрать.',
      },
      {
        q: 'Имею ли я право убирать водяной знак из PDF этим инструментом?',
        a: 'Только если у вас есть права на документ. Удаление отметки о собственности, штампа третьего лица или лицензионного водяного знака без разрешения может нарушать авторское право или договор, независимо от технической возможности.',
      },
      {
        q: 'Отправляется ли файл на сервер для анализа водяных знаков?',
        a: 'Нет, обнаружение и удаление вычисляются локально в вашем браузере, без передачи PDF, а инструмент бесплатный в использовании.',
      },
      {
        q: 'Удаляет ли этот инструмент и электронную подпись из PDF?',
        a: 'Нет. Инструмент убирает элементы рисунка, наложенные поверх (штампы, слои, повторяющиеся блоки); электронная подпись к ним не относится и никогда не затрагивается. Чтобы проверить или обработать подпись, используйте отдельный инструмент «Проверить подпись».',
      },
    ],
    zh: [
      {
        q: '这个工具能去除 PDF 中的任何水印吗？',
        a: '它会去除叠加在文档之上的水印——印章、名为“草稿”或“水印”的图层、几乎在每一页上都重复的内容块——把它们从内容流中切除，而不触及其余部分。但是，融入扫描页面图像中的水印，已不再是可以分离的元素：工具无法将其去除。',
      },
      {
        q: '我有权用这个工具去除 PDF 中的水印吗？',
        a: '只有在您拥有该文档权利的情况下。未经授权，去除所有权声明、第三方的印章或许可水印，可能构成对著作权或合同的侵犯，这与技术上是否可行无关。',
      },
      {
        q: '分析水印时，文件会被发送到服务器吗？',
        a: '不会，检测和去除都在您浏览器的本地计算，不会传输 PDF，而且这个工具使用免费。',
      },
      {
        q: '这个工具也会删除 PDF 中的电子签名吗？',
        a: '不会。工具去除的是叠加的绘图元素（印章、图层、重复的内容块）；电子签名不属于其中，绝不会被触及。若要验证或管理签名，请使用专用的“验证签名”工具。',
      },
    ],
    pl: [
      {
        q: 'Czy to narzędzie potrafi usunąć każdy znak wodny z pliku PDF?',
        a: 'Usuwa znaki wodne umieszczone jako warstwa na dokumencie — pieczątki, warstwy nazwane „Wersja robocza” lub „Znak wodny”, powtarzające się bloki na niemal wszystkich stronach — wyrywając je ze strumienia treści bez dotykania reszty. Natomiast znak wodny wtopiony w obraz zeskanowanej strony nie jest już elementem odrębnym: narzędzie nie potrafi go usunąć.',
      },
      {
        q: 'Czy mam prawo usunąć znak wodny z pliku PDF tym narzędziem?',
        a: 'Tylko jeśli posiadasz prawa do dokumentu. Usunięcie wzmianki o własności, pieczątki osoby trzeciej albo znaku wodnego licencji bez zgody może stanowić naruszenie prawa autorskiego lub umowy, niezależnie od technicznej wykonalności.',
      },
      {
        q: 'Czy plik jest wysyłany na serwer w celu analizy znaków wodnych?',
        a: 'Nie, wykrywanie i usuwanie są obliczane lokalnie w Twojej przeglądarce, bez przesyłania pliku PDF, a narzędzie jest darmowe.',
      },
    ],
    tr: [
      {
        q: 'Bu araç bir PDF’in herhangi bir filigranını kaldırabilir mi?',
        a: 'Belgenin üzerine katman olarak yerleştirilen filigranları kaldırır — damgalar, «Taslak» veya «Filigran» adlı katmanlar, neredeyse tüm sayfalarda tekrarlanan bloklar — bunları geri kalanına dokunmadan içerik akışından söker. Öte yandan, taranmış bir sayfanın görüntüsüne karışmış bir filigran artık ayrılabilir bir öğe değildir: araç onu kaldıramaz.',
      },
      {
        q: 'Bu araçla bir PDF’in filigranını kaldırma hakkım var mı?',
        a: 'Yalnızca belge üzerinde haklara sahipseniz. İzinsiz bir mülkiyet ifadesini, üçüncü bir tarafın damgasını veya bir lisans filigranını kaldırmak, teknik olarak mümkün olsa bile telif hakkı veya sözleşme ihlali oluşturabilir.',
      },
      {
        q: 'Dosya, filigranların analizi için bir sunucuya mı gönderiliyor?',
        a: 'Hayır, tespit ve kaldırma tarayıcınızda yerel olarak hesaplanır, PDF iletilmeden, ve araç ücretsizdir.',
      },
    ],
    id: [
      {
        q: 'Bisakah alat ini menghapus tanda air apa pun dari PDF?',
        a: 'Alat ini menghapus tanda air yang ditempatkan sebagai lapisan tambahan pada dokumen — stempel, lapisan bernama «Draf» atau «Tanda Air», blok berulang di hampir setiap halaman — dengan mengeluarkannya dari alur isi tanpa menyentuh sisanya. Namun, tanda air yang menyatu dalam gambar halaman hasil pindai bukan lagi elemen yang dapat dipisahkan: alat ini tidak dapat menghapusnya.',
      },
      {
        q: 'Apakah saya berhak menghapus tanda air dari PDF dengan alat ini?',
        a: 'Hanya jika Anda memiliki hak atas dokumen tersebut. Menghapus keterangan kepemilikan, stempel pihak ketiga, atau tanda air lisensi tanpa izin dapat melanggar hak cipta atau kontrak, terlepas dari kemungkinan teknisnya.',
      },
      {
        q: 'Apakah berkas dikirim ke server untuk analisis tanda air?',
        a: 'Tidak, deteksi dan penghapusan dihitung secara lokal di peramban Anda, tanpa mengirim PDF, dan alat ini gratis digunakan.',
      },
      {
        q: 'Apakah alat ini juga menghapus tanda tangan elektronik dari PDF?',
        a: 'Tidak. Alat ini menghapus elemen gambar lapisan tambahan (stempel, lapisan, blok berulang); tanda tangan elektronik bukan bagian dari itu dan tidak pernah disentuh. Untuk memeriksa atau mengelola tanda tangan, gunakan alat khusus «Verifikasi Tanda Tangan».',
      },
    ],
    nl: [
      {
        q: 'Kan deze tool elk watermerk uit een PDF verwijderen?',
        a: 'Hij verwijdert watermerken die als laag over het document zijn geplaatst — stempels, lagen genaamd “Concept” of “Watermerk”, blokken die op bijna alle pagina’s worden herhaald — door ze uit de inhoudsstroom te verwijderen zonder de rest aan te raken. Een watermerk dat versmolten is met de afbeelding van een gescande pagina is echter geen apart element meer: de tool kan het niet verwijderen.',
      },
      {
        q: 'Heb ik het recht om met deze tool een watermerk uit een PDF te verwijderen?',
        a: 'Alleen als u de rechten op het document bezit. Het verwijderen van een eigendomsvermelding, de stempel van een derde of een licentiewatermerk zonder toestemming kan een inbreuk op auteursrecht of contract vormen, ongeacht de technische haalbaarheid.',
      },
      {
        q: 'Wordt het bestand naar een server verzonden voor de analyse van de watermerken?',
        a: 'Nee, de detectie en verwijdering worden lokaal in uw browser berekend, zonder de PDF te verzenden, en de tool is gratis.',
      },
    ],
    vi: [
      {
        q: 'Công cụ này có thể xóa bất kỳ hình mờ nào khỏi PDF không?',
        a: 'Công cụ xóa các hình mờ được đặt như một lớp phủ lên tài liệu — con dấu, lớp có tên « Bản nháp » hoặc « Hình mờ », các khối lặp lại gần như trên mọi trang — bằng cách cắt bỏ chúng khỏi luồng nội dung mà không ảnh hưởng đến phần còn lại. Ngược lại, một hình mờ đã hòa vào hình ảnh của trang được quét thì không còn là một phần tử tách rời được nữa: công cụ không thể xóa nó.',
      },
      {
        q: 'Tôi có quyền xóa hình mờ khỏi PDF bằng công cụ này không?',
        a: 'Chỉ khi bạn nắm giữ quyền đối với tài liệu đó. Việc xóa một ghi chú sở hữu, con dấu của bên thứ ba hoặc hình mờ giấy phép mà không được phép có thể vi phạm quyền tác giả hoặc hợp đồng, bất kể việc đó có khả thi về mặt kỹ thuật hay không.',
      },
      {
        q: 'Tệp có được gửi lên máy chủ để phân tích hình mờ không?',
        a: 'Không, việc phát hiện và xóa được tính toán cục bộ ngay trong trình duyệt của bạn, không truyền tệp PDF đi, và công cụ này miễn phí sử dụng.',
      },
    ],
  },
  superposer: {
    fr: [
      {
        q: 'Comment superposer un papier à en-tête à toutes les pages d’un PDF ?',
        a: 'Déposez le document principal puis le PDF contenant l’en-tête ou le fond, choisissez s’il doit être appliqué au-dessus ou en dessous, et validez : la superposition s’applique en une fois à toutes les pages du document principal.',
      },
      {
        q: 'Puis-je utiliser un fond décoratif plutôt qu’un en-tête ?',
        a: 'Oui, le second PDF peut être n’importe quel gabarit : fond de page, cadre décoratif ou papier à en-tête préimprimé — l’outil reproduit le même effet visuel sur chaque page.',
      },
      {
        q: 'Les deux fichiers sont-ils envoyés à un serveur, et l’outil est-il payant ?',
        a: 'Non, les deux PDF sont traités entièrement dans votre navigateur, sans envoi à un serveur, et l’outil est gratuit.',
      },
          {
        q: 'Faut-il mettre le calque par-dessus ou en dessous ?',
        a: 'En dessous pour un papier à en-tête : le texte du document reste lisible par-dessus le fond. Par-dessus pour un cadre, un tampon ou une mention « copie » : l’élément doit rester visible même là où il recouvre le texte. C’est le seul réglage qui change vraiment le rendu, et il se choisit en un clic.',
      },
      {
        q: 'Que se passe-t-il si le calque a moins de pages que le document ?',
        a: 'Cela dépend du mode. En « répéter la première page », la même page de calque est appliquée partout, quel que soit le nombre de pages du document — c’est le cas normal d’un en-tête. En « page à page », le calque suit page pour page, et les pages du document au-delà du calque restent inchangées.',
      },
      {
        q: 'Peut-on utiliser un fond décoratif plutôt qu’un en-tête ?',
        a: 'Oui, n’importe quel PDF fait office de calque : fond coloré, filigrane graphique, cadre, gabarit d’impression. La seule chose qui compte est le format des pages, car le calque est appliqué sur la page du document telle qu’elle est.',
      },
    ],
    de: [
      {
        q: 'Wie überlagert man einen Briefkopf auf allen Seiten eines PDF?',
        a: 'Legen Sie das Hauptdokument und das PDF mit dem Briefkopf oder Hintergrund ab, wählen Sie, ob es über oder unter jeder Seite liegen soll, und bestätigen Sie: Die Überlagerung wird auf alle Seiten des Hauptdokuments gleichzeitig angewendet.',
      },
      {
        q: 'Kann ich statt eines Briefkopfs einen dekorativen Hintergrund verwenden?',
        a: 'Ja, das zweite PDF kann eine beliebige Vorlage sein: Seitenhintergrund, dekorativer Rahmen oder vorgedruckter Briefkopf — das Werkzeug erzeugt denselben visuellen Effekt auf jeder Seite.',
      },
      {
        q: 'Werden beide Dateien an einen Server gesendet, und ist das Werkzeug kostenpflichtig?',
        a: 'Nein, beide PDF werden vollständig in Ihrem Browser verarbeitet, ohne Versand an einen Server, und das Werkzeug ist kostenlos.',
      },
          {
        q: 'Soll die Ebene darüber oder darunter liegen?',
        a: 'Darunter für einen Briefkopf: Der Text des Dokuments bleibt über dem Hintergrund lesbar. Darüber für einen Rahmen, einen Stempel oder den Vermerk «Kopie»: Das Element soll sichtbar bleiben, auch wo es Text überdeckt. Das ist die einzige Einstellung, die das Ergebnis wirklich verändert, und sie ist ein Klick.',
      },
      {
        q: 'Was passiert, wenn die Ebene weniger Seiten hat als das Dokument?',
        a: 'Das hängt vom Modus ab. Bei «erste Seite wiederholen» wird dieselbe Ebenenseite überall angewendet, unabhängig von der Seitenzahl des Dokuments — der Normalfall für einen Briefkopf. Bei «Seite für Seite» folgt die Ebene Seite um Seite, und die Seiten jenseits der Ebene bleiben unverändert.',
      },
      {
        q: 'Lässt sich auch ein dekorativer Hintergrund statt eines Briefkopfs verwenden?',
        a: 'Ja, jedes PDF taugt als Ebene: farbiger Hintergrund, grafisches Wasserzeichen, Rahmen, Druckvorlage. Entscheidend ist allein das Seitenformat, denn die Ebene wird auf die Dokumentseite gelegt, wie sie ist.',
      },
    ],
    it: [
      {
        q: 'Come si sovrappone una carta intestata a tutte le pagine di un PDF?',
        a: 'Depositi il documento principale e il PDF contenente l’intestazione o lo sfondo, scelga se applicarlo sopra o sotto, e confermi: la sovrapposizione viene applicata in un’unica volta a tutte le pagine del documento principale.',
      },
      {
        q: 'Posso usare uno sfondo decorativo invece di un’intestazione?',
        a: 'Sì, il secondo PDF può essere qualsiasi modello: sfondo di pagina, cornice decorativa o carta intestata prestampata — lo strumento riproduce lo stesso effetto visivo su ogni pagina.',
      },
      {
        q: 'I due file vengono inviati a un server, e lo strumento è a pagamento?',
        a: 'No, entrambi i PDF vengono elaborati interamente nel Suo browser, senza invio a un server, e lo strumento è gratuito.',
      },
          {
        q: 'Meglio mettere il livello sopra o sotto?',
        a: 'Sotto per una carta intestata: il testo del documento resta leggibile sopra lo sfondo. Sopra per una cornice, un timbro o la dicitura «copia»: l’elemento deve restare visibile anche dove copre il testo. È l’unica impostazione che cambia davvero il risultato, e si sceglie con un clic.',
      },
      {
        q: 'Cosa succede se il livello ha meno pagine del documento?',
        a: 'Dipende dalla modalità. Con «ripeti la prima pagina», la stessa pagina di livello viene applicata ovunque, qualunque sia il numero di pagine del documento — il caso normale di un’intestazione. Con «pagina per pagina», il livello segue pagina per pagina, e le pagine del documento oltre il livello restano invariate.',
      },
      {
        q: 'Si può usare uno sfondo decorativo invece di un’intestazione?',
        a: 'Sì, qualsiasi PDF funge da livello: sfondo colorato, filigrana grafica, cornice, modello di stampa. L’unica cosa che conta è il formato delle pagine, perché il livello viene applicato sulla pagina del documento così com’è.',
      },
    ],
    en: [
      {
        q: 'How do you overlay a letterhead onto every page of a PDF?',
        a: 'Drop in the main document and the PDF containing the letterhead or background, choose whether it goes above or below each page, and confirm: the overlay is applied to every page of the main document in one pass.',
      },
      {
        q: 'Can I use a decorative background instead of a letterhead?',
        a: 'Yes, the second PDF can be any template: a page background, a decorative frame or pre-printed letterhead — the tool reproduces the same visual effect on every page.',
      },
      {
        q: 'Are both files uploaded to a server, and does the tool cost anything?',
        a: 'No, both PDFs are processed entirely in your browser, with nothing sent to a server, and the tool is free.',
      },
          {
        q: 'Should the layer go above or below?',
        a: 'Below for a letterhead: the document’s text stays readable over the background. Above for a frame, a stamp or a “copy” mark: the element has to stay visible even where it covers text. It is the only setting that really changes the result, and it is one click.',
      },
      {
        q: 'What happens if the layer has fewer pages than the document?',
        a: 'It depends on the mode. With “repeat the first page”, the same layer page is applied throughout, whatever the document’s page count — the normal case for a letterhead. With “page by page”, the layer follows page for page, and the document’s pages beyond the layer stay unchanged.',
      },
      {
        q: 'Can I use a decorative background rather than a letterhead?',
        a: 'Yes, any PDF works as a layer: a coloured background, a graphic watermark, a frame, a print template. The only thing that matters is the page size, because the layer is applied onto the document page as it is.',
      },
    ],
    es: [
      {
        q: '¿Cómo superponer un papel con membrete en todas las páginas de un PDF?',
        a: 'Deposite el documento principal y luego el PDF que contiene el membrete o el fondo, elija si debe aplicarse por encima o por debajo, y confirme: la superposición se aplica de una vez a todas las páginas del documento principal.',
      },
      {
        q: '¿Puedo usar un fondo decorativo en lugar de un membrete?',
        a: 'Sí, el segundo PDF puede ser cualquier plantilla: fondo de página, marco decorativo o papel con membrete preimpreso — la herramienta reproduce el mismo efecto visual en cada página.',
      },
      {
        q: '¿Se envían ambos archivos a un servidor, y es de pago la herramienta?',
        a: 'No, ambos PDF se procesan enteramente en su navegador, sin envío a un servidor, y la herramienta es gratuita.',
      },
      {
        q: '¿Hay que colocar la capa por encima o por debajo?',
        a: 'Por debajo para un papel con membrete: el texto del documento sigue siendo legible por encima del fondo. Por encima para un marco, un sello o una mención «copia»: el elemento debe permanecer visible incluso donde cubre el texto. Es el único ajuste que realmente cambia el resultado, y se elige con un clic.',
      },
      {
        q: '¿Qué ocurre si la capa tiene menos páginas que el documento?',
        a: 'Depende del modo. En «repetir la primera página», la misma página de capa se aplica en todas partes, sea cual sea el número de páginas del documento — es el caso normal de un membrete. En «Página por página», la capa sigue página a página, y las páginas del documento más allá de la capa permanecen sin cambios.',
      },
      {
        q: '¿Se puede usar un fondo decorativo en lugar de un membrete?',
        a: 'Sí, cualquier PDF sirve como capa: fondo de color, marca de agua gráfica, marco, plantilla de impresión. Lo único que importa es el formato de las páginas, ya que la capa se aplica sobre la página del documento tal cual es.',
      },
    ],
    pt: [
      {
        q: 'Como sobrepor um papel timbrado em todas as páginas de um PDF?',
        a: 'Deposite o documento principal e depois o PDF que contém o timbre ou o fundo, escolha se ele deve ser aplicado por cima ou por baixo e confirme: a sobreposição é aplicada de uma vez a todas as páginas do documento principal.',
      },
      {
        q: 'Posso usar um fundo decorativo em vez de um papel timbrado?',
        a: 'Sim, o segundo PDF pode ser qualquer modelo: fundo de página, moldura decorativa ou papel timbrado pré-impresso — a ferramenta reproduz o mesmo efeito visual em cada página.',
      },
      {
        q: 'Os dois arquivos são enviados a um servidor, e a ferramenta é paga?',
        a: 'Não, os dois PDF são processados inteiramente no seu navegador, sem envio a um servidor, e a ferramenta é gratuita.',
      },
      {
        q: 'A camada deve ficar por cima ou por baixo?',
        a: 'Por baixo para um papel timbrado: o texto do documento continua legível sobre o fundo. Por cima para uma moldura, um carimbo ou uma menção «cópia»: o elemento deve continuar visível mesmo onde cobre o texto. É o único ajuste que realmente muda o resultado, e se escolhe com um clique.',
      },
      {
        q: 'O que acontece se a camada tiver menos páginas que o documento?',
        a: 'Depende do modo. Em «repetir a primeira página», a mesma página de camada é aplicada em todo lugar, qualquer que seja o número de páginas do documento — é o caso normal de um papel timbrado. Em «Página por página», a camada acompanha página a página, e as páginas do documento além da camada permanecem sem mudanças.',
      },
      {
        q: 'Dá para usar um fundo decorativo em vez de um timbre?',
        a: 'Sim, qualquer PDF serve como camada: fundo colorido, marca d’água gráfica, moldura, modelo de impressão. A única coisa que importa é o formato das páginas, já que a camada é aplicada sobre a página do documento tal como ela é.',
      },
    ],
    hi: [
      {
        q: 'PDF के सभी पृष्ठों पर लेटरहेड कैसे चढ़ाएँ?',
        a: 'मुख्य दस्तावेज़ छोड़ें, फिर वह PDF जिसमें हेडर या पृष्ठभूमि है; चुनें कि उसे ऊपर लगाना है या नीचे, और पुष्टि करें: चढ़ाना मुख्य दस्तावेज़ के सभी पृष्ठों पर एक साथ लागू होता है।',
      },
      {
        q: 'क्या मैं हेडर की जगह सजावटी पृष्ठभूमि इस्तेमाल कर सकता हूँ?',
        a: 'हाँ, दूसरी PDF कोई भी टेम्पलेट हो सकती है: पृष्ठ की पृष्ठभूमि, सजावटी चौखटा या पहले से छपा लेटरहेड — टूल हर पृष्ठ पर वही दृश्य प्रभाव दोहराता है।',
      },
      {
        q: 'क्या दोनों फ़ाइलें किसी सर्वर को भेजी जाती हैं, और क्या टूल सशुल्क है?',
        a: 'नहीं, दोनों PDF पूरी तरह आपके ब्राउज़र में संसाधित होती हैं, किसी सर्वर को भेजे बिना, और टूल मुफ़्त है।',
      },
      {
        q: 'परत को ऊपर रखना है या नीचे?',
        a: 'लेटरहेड के लिए नीचे: दस्तावेज़ का टेक्स्ट पृष्ठभूमि के ऊपर पढ़ने लायक रहता है। चौखटे, मोहर या “प्रति” वाले उल्लेख के लिए ऊपर: तत्व को वहाँ भी दिखना है जहाँ वह टेक्स्ट को ढकता है। यही अकेली सेटिंग है जो रेंडर को सचमुच बदलती है, और वह एक क्लिक में चुनी जाती है।',
      },
      {
        q: 'अगर परत में दस्तावेज़ से कम पृष्ठ हों तो क्या होता है?',
        a: 'यह मोड पर निर्भर है। “पहला पृष्ठ दोहराएँ” में परत का वही एक पृष्ठ हर जगह लगता है, दस्तावेज़ के पृष्ठ कितने भी हों — लेटरहेड का सामान्य मामला यही है। “पृष्ठ-दर-पृष्ठ” में परत पृष्ठ से पृष्ठ चलती है, और परत से आगे के दस्तावेज़-पृष्ठ अपरिवर्तित रहते हैं।',
      },
      {
        q: 'क्या हेडर की जगह सजावटी पृष्ठभूमि इस्तेमाल हो सकती है?',
        a: 'हाँ, कोई भी PDF परत का काम करती है: रंगीन पृष्ठभूमि, ग्राफ़िक वॉटरमार्क, चौखटा, प्रिंट टेम्पलेट। सिर्फ़ पृष्ठों का आकार मायने रखता है, क्योंकि परत दस्तावेज़ के पृष्ठ पर जैसा वह है वैसा ही लगाई जाती है।',
      },
    ],
    ar: [
      {
        q: 'كيف أراكب ورقة بترويسة على كل صفحات ملف PDF؟',
        a: 'أفلت المستند الرئيسي ثم ملف PDF الذي يحتوي على الترويسة أو الخلفية، واختر هل يُطبَّق فوق أو تحت، ثم أكّد: يُطبَّق التراكب دفعة واحدة على كل صفحات المستند الرئيسي.',
      },
      {
        q: 'هل يمكنني استخدام خلفية زخرفية بدل ترويسة؟',
        a: 'نعم، يمكن أن يكون ملف PDF الثاني أي قالب: خلفية صفحة أو إطارًا زخرفيًا أو ورقة ترويسة مطبوعة مسبقًا — وتعيد الأداة الأثر البصري نفسه على كل صفحة.',
      },
      {
        q: 'هل يُرسل الملفان إلى خادم، وهل الأداة مدفوعة؟',
        a: 'لا، يُعالَج ملفا PDF بالكامل داخل متصفحك، دون إرسال إلى خادم، والأداة مجانية.',
      },
      {
        q: 'هل أضع الطبقة فوق أم تحت؟',
        a: 'تحت لورقة بترويسة: فيبقى نص المستند مقروءًا فوق الخلفية. وفوق لإطار أو ختم أو عبارة «نسخة»: إذ يجب أن يبقى العنصر مرئيًا حتى حيث يغطي النص. وهذا هو الضبط الوحيد الذي يغيّر العرض فعلًا، ويُختار بنقرة.',
      },
      {
        q: 'ماذا يحدث إذا كانت الطبقة تحتوي على صفحات أقل من المستند؟',
        a: 'يتوقف ذلك على الوضع. ففي «تكرار الصفحة الأولى»، تُطبَّق صفحة الطبقة نفسها في كل مكان، أيًّا كان عدد صفحات المستند — وهذه الحالة العادية لترويسة. وفي «صفحة بصفحة»، تتبع الطبقة صفحة مقابل صفحة، وتبقى صفحات المستند التي تتجاوز الطبقة دون تغيير.',
      },
      {
        q: 'هل يمكن استخدام خلفية زخرفية بدل ترويسة؟',
        a: 'نعم، يصلح أي ملف PDF طبقةً: خلفية ملونة، أو علامة مائية رسومية، أو إطار، أو قالب طباعة. والشيء الوحيد المهم هو مقاس الصفحات، لأن الطبقة تُطبَّق على صفحة المستند كما هي.',
      },
    ],
    th: [
      {
        q: 'ซ้อนกระดาษหัวจดหมายบนทุกหน้าของ PDF ได้อย่างไร',
        a: 'วางเอกสารหลักแล้ววาง PDF ที่มีส่วนหัวหรือพื้นหลัง เลือกว่าจะใช้ทับด้านบนหรือรองด้านล่าง แล้วยืนยัน การซ้อนมีผลกับทุกหน้าของเอกสารหลักในครั้งเดียว',
      },
      {
        q: 'ใช้พื้นหลังตกแต่งแทนส่วนหัวได้หรือไม่',
        a: 'ได้ PDF ไฟล์ที่สองเป็นแม่แบบใดก็ได้ ได้แก่ พื้นหลังหน้า กรอบตกแต่ง หรือกระดาษหัวจดหมายที่พิมพ์ไว้ล่วงหน้า เครื่องมือทำให้เกิดผลทางสายตาเหมือนกันในทุกหน้า',
      },
      {
        q: 'ไฟล์ทั้งสองถูกส่งไปยังเซิร์ฟเวอร์หรือไม่ และเครื่องมือเสียค่าใช้จ่ายหรือไม่',
        a: 'ไม่ PDF ทั้งสองถูกประมวลผลทั้งหมดในเบราว์เซอร์ของคุณ โดยไม่ส่งไปยังเซิร์ฟเวอร์ และเครื่องมือฟรี',
      },
      {
        q: 'ควรวางเลเยอร์ไว้ด้านบนหรือด้านล่าง',
        a: 'ด้านล่างสำหรับกระดาษหัวจดหมาย ข้อความของเอกสารยังอ่านได้เหนือพื้นหลัง ด้านบนสำหรับกรอบ ตราประทับ หรือข้อความ “สำเนา” องค์ประกอบนั้นต้องยังมองเห็นได้แม้ในจุดที่ทับข้อความ นี่คือการตั้งค่าเดียวที่เปลี่ยนผลลัพธ์จริง ๆ และเลือกได้ในคลิกเดียว',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากเลเยอร์มีหน้าน้อยกว่าเอกสาร',
        a: 'ขึ้นอยู่กับโหมด ใน “ใช้หน้าแรกซ้ำ” หน้าของเลเยอร์หน้าเดียวกันถูกใช้ทุกที่ ไม่ว่าเอกสารจะมีกี่หน้า ซึ่งเป็นกรณีปกติของส่วนหัว ใน “ทีละหน้า” เลเยอร์ตามกันทีละหน้า และหน้าของเอกสารที่เกินเลเยอร์จะไม่เปลี่ยนแปลง',
      },
      {
        q: 'ใช้พื้นหลังตกแต่งแทนส่วนหัวได้หรือไม่',
        a: 'ได้ PDF ใดก็ทำหน้าที่เป็นเลเยอร์ได้ ได้แก่ พื้นหลังสี ลายน้ำแบบกราฟิก กรอบ แม่แบบสำหรับพิมพ์ สิ่งเดียวที่สำคัญคือขนาดของหน้า เพราะเลเยอร์ถูกใช้บนหน้าของเอกสารตามที่เป็น',
      },
    ],
    ja: [
      {
        q: 'PDFのすべてのページに、レターヘッドを重ねるには？',
        a: 'メインのドキュメントをドロップし、続けて、レターヘッドや背景を含むPDFをドロップします。上に重ねるか下に敷くかを選んで確定すると、重ね合わせが、メインのドキュメントのすべてのページに、一度に適用されます。',
      },
      {
        q: 'レターヘッドの代わりに、装飾的な背景を使えますか？',
        a: 'はい。2つ目のPDFは、どんなテンプレートでもかまいません。ページの背景、装飾的な枠、印刷済みのレターヘッドなどです。ツールは、各ページに、同じ見た目の効果を再現します。',
      },
      {
        q: '2つのファイルはサーバーに送られますか？ ツールは有料ですか？',
        a: 'いいえ。2つのPDFは、すべてお使いのブラウザー内で処理され、サーバーに送られることはありません。ツールは無料です。',
      },
      {
        q: 'レイヤーは、上に重ねるのと下に敷くのと、どちらがよいですか？',
        a: 'レターヘッドなら、下に敷きます。ドキュメントのテキストが、背景の上で読めるままになります。枠、スタンプ、「コピー」の表示なら、上に重ねます。テキストを覆う場所でも、その要素が見えたままでなければならないからです。結果を実際に変える設定はこれだけで、クリック1回で選べます。',
      },
      {
        q: 'レイヤーのページ数が、ドキュメントより少ない場合は、どうなりますか？',
        a: 'モードによります。「最初のページを繰り返す」では、ドキュメントのページ数にかかわらず、同じレイヤーのページが、あらゆる場所に適用されます。レターヘッドの通常の使い方です。「ページごとに対応」では、レイヤーがページごとに対応し、レイヤーを超えるドキュメントのページは、そのまま残ります。',
      },
      {
        q: 'レターヘッドの代わりに、装飾的な背景を使えますか？',
        a: 'はい。どんなPDFも、レイヤーとして使えます。色付きの背景、図柄の透かし、枠、印刷用のテンプレートなどです。大切なのは、ページの用紙サイズだけです。レイヤーは、ドキュメントのページに、そのままの状態で重ねられるためです。',
      },
    ],
    uk: [
      {
        q: 'Як накласти фірмовий бланк на всі сторінки PDF?',
        a: 'Перетягніть основний документ, а потім PDF із колонтитулом чи тлом, оберіть, чи застосовувати його поверх, чи під, і підтвердіть: накладання застосовується одразу до всіх сторінок основного документа.',
      },
      {
        q: 'Чи можна використати декоративне тло замість колонтитула?',
        a: 'Так, другий PDF може бути будь-яким шаблоном: тло сторінки, декоративна рамка чи заздалегідь надрукований фірмовий бланк: інструмент відтворює той самий візуальний ефект на кожній сторінці.',
      },
      {
        q: 'Чи обидва файли надсилаються на сервер і чи інструмент платний?',
        a: 'Ні, обидва PDF обробляються цілком у Вашому браузері, без надсилання на сервер, а інструмент безкоштовний.',
      },
      {
        q: 'Шар слід розмістити поверх чи під?',
        a: 'Під для фірмового бланка: текст документа залишається читабельним поверх тла. Поверх для рамки, штампа чи позначки «копія»: елемент має залишатися видимим навіть там, де закриває текст. Це єдине налаштування, що справді змінює вигляд, і воно обирається одним натисканням.',
      },
      {
        q: 'Що буде, якщо шар має менше сторінок, ніж документ?',
        a: 'Це залежить від режиму. У «повторювати першу сторінку» та сама сторінка шару застосовується скрізь, незалежно від кількості сторінок документа: це звичайний випадок колонтитула. У «сторінка за сторінкою» шар іде сторінка до сторінки, а сторінки документа за межами шару залишаються без змін.',
      },
      {
        q: 'Чи можна використати декоративне тло замість колонтитула?',
        a: 'Так, будь-який PDF слугує шаром: кольорове тло, графічний водяний знак, рамка, шаблон друку. Важливий лише формат сторінок, адже шар застосовується до сторінки документа такою, якою вона є.',
      },
    ],
    ko: [
      {
        q: 'PDF의 모든 페이지에 레터헤드를 겹치려면 어떻게 하나요?',
        a: '기본 문서를 올린 다음 레터헤드나 배경이 들어 있는 PDF를 올리고, 위에 적용할지 아래에 적용할지 선택한 뒤 확인하세요. 겹치기는 기본 문서의 모든 페이지에 한꺼번에 적용됩니다.',
      },
      {
        q: '레터헤드 대신 장식용 배경을 쓸 수 있나요?',
        a: '네, 두 번째 PDF는 페이지 배경, 장식용 테두리, 미리 인쇄된 레터헤드 등 어떤 서식이든 될 수 있습니다. 도구는 각 페이지에 같은 시각 효과를 재현합니다.',
      },
      {
        q: '두 파일이 서버로 전송되나요? 도구는 유료인가요?',
        a: '아니요, 두 PDF는 모두 서버로 전송되지 않고 전적으로 브라우저에서 처리되며, 도구는 무료입니다.',
      },
      {
        q: '레이어는 위에 두어야 하나요, 아래에 두어야 하나요?',
        a: '레터헤드는 아래에 둡니다. 문서의 텍스트가 배경 위에서도 계속 읽힙니다. 테두리, 스탬프, 「사본」 표시는 위에 둡니다. 텍스트를 덮는 곳에서도 요소가 계속 보여야 하기 때문입니다. 결과를 실제로 바꾸는 유일한 설정이며, 클릭 한 번으로 선택합니다.',
      },
      {
        q: '레이어의 페이지 수가 문서보다 적으면 어떻게 되나요?',
        a: '모드에 따라 다릅니다. 「첫 페이지 반복」에서는 문서의 페이지 수와 관계없이 같은 레이어 페이지가 모든 곳에 적용되며, 레터헤드의 일반적인 경우입니다. 「페이지별로」에서는 레이어가 페이지 단위로 따라가며, 레이어의 페이지 수를 넘는 문서의 페이지는 그대로 유지됩니다.',
      },
      {
        q: '레터헤드 대신 장식용 배경을 쓸 수 있나요?',
        a: '네, 어떤 PDF든 레이어로 쓸 수 있습니다: 색이 있는 배경, 그래픽 워터마크, 테두리, 인쇄 서식 등입니다. 중요한 것은 페이지의 크기뿐입니다. 레이어가 문서 페이지 위에 있는 그대로 적용되기 때문입니다.',
      },
    ],
    ru: [
      {
        q: 'Как наложить фирменный бланк на все страницы PDF?',
        a: 'Перетащите основной документ, затем PDF с колонтитулом или фоном, выберите, накладывать его поверх или под, и подтвердите: наложение применяется сразу ко всем страницам основного документа.',
      },
      {
        q: 'Можно ли использовать декоративный фон вместо колонтитула?',
        a: 'Да, вторым PDF может быть любой шаблон: фон страницы, декоративная рамка или заранее напечатанный фирменный бланк — инструмент воспроизводит тот же визуальный эффект на каждой странице.',
      },
      {
        q: 'Отправляются ли оба файла на сервер, и платный ли инструмент?',
        a: 'Нет, оба PDF обрабатываются целиком в вашем браузере, без отправки на сервер, а инструмент бесплатный.',
      },
      {
        q: 'Нужно ли помещать слой поверх или под?',
        a: 'Под — для фирменного бланка: текст документа остаётся читаемым поверх фона. Поверх — для рамки, штампа или пометки «копия»: элемент должен оставаться видимым даже там, где он закрывает текст. Это единственная настройка, которая по-настоящему меняет вид, и выбирается она одним щелчком.',
      },
      {
        q: 'Что будет, если в слое меньше страниц, чем в документе?',
        a: 'Это зависит от режима. В «Повторять первую страницу» одна и та же страница слоя применяется везде, каким бы ни было число страниц документа, — обычный случай колонтитула. В «Страница за страницей» слой следует постранично, а страницы документа сверх числа страниц слоя остаются без изменений.',
      },
      {
        q: 'Можно ли использовать декоративный фон вместо колонтитула?',
        a: 'Да, слоем может служить любой PDF: цветной фон, графический водяной знак, рамка, шаблон для печати. Важен только формат страниц, поскольку слой накладывается на страницу документа такой, какая она есть.',
      },
    ],
    zh: [
      {
        q: '如何把信笺抬头叠加到 PDF 的所有页面上？',
        a: '放入主文档，再放入包含抬头或背景的 PDF，选择把它应用在上方还是下方，然后确认：叠加会一次性应用到主文档的所有页面。',
      },
      {
        q: '我可以使用装饰性的背景，而不是抬头吗？',
        a: '可以，第二个 PDF 可以是任何模板：页面背景、装饰边框或预印的信笺抬头——工具会在每一页上重现同样的视觉效果。',
      },
      {
        q: '这两个文件会被发送到服务器吗？这个工具收费吗？',
        a: '不会，这两个 PDF 完全在您的浏览器中处理，不发送到服务器，而且这个工具免费。',
      },
      {
        q: '图层应该放在上方还是下方？',
        a: '信笺抬头放在下方：文档的文字叠在背景之上，仍然清晰可读。边框、印章或“副本”字样放在上方：这些元素即使覆盖在文字上，也必须保持可见。这是唯一真正会改变效果的设置，一次点击就能选择。',
      },
      {
        q: '如果图层的页数比文档少，会怎样？',
        a: '这取决于模式。在“重复第一页”下，无论文档有多少页，处处都应用同一页图层——这是抬头的常规情形。在“逐页对应”下，图层一页对一页，而文档中超出图层页数的页面保持不变。',
      },
      {
        q: '可以使用装饰性的背景，而不是抬头吗？',
        a: '可以，任何 PDF 都可以充当图层：彩色背景、图形水印、边框、打印模板。唯一重要的是页面的尺寸，因为图层是按文档页面的原样应用上去的。',
      },
    ],
    pl: [
      {
        q: 'Jak nałożyć papier firmowy na wszystkie strony pliku PDF?',
        a: 'Umieść dokument główny, a następnie plik PDF zawierający nagłówek lub tło, wybierz, czy ma zostać zastosowany na wierzchu czy pod spodem, i zatwierdź: nakładka jest stosowana jednocześnie do wszystkich stron dokumentu głównego.',
      },
      {
        q: 'Czy mogę użyć dekoracyjnego tła zamiast papieru firmowego?',
        a: 'Tak, drugi plik PDF może być dowolnym wzorem: tło strony, dekoracyjna ramka albo wcześniej wydrukowany papier firmowy — narzędzie odtwarza ten sam efekt wizualny na każdej stronie.',
      },
      {
        q: 'Czy oba pliki są wysyłane na serwer, i czy narzędzie jest płatne?',
        a: 'Nie, oba pliki PDF są przetwarzane w całości w Twojej przeglądarce, bez wysyłania na serwer, a narzędzie jest darmowe.',
      },
      {
        q: 'Czy warstwa powinna być na wierzchu czy pod spodem?',
        a: 'Pod spodem dla papieru firmowego: tekst dokumentu pozostaje czytelny na tle. Na wierzchu dla ramki, pieczątki lub napisu „kopia”: element musi pozostać widoczny nawet tam, gdzie zakrywa tekst. To jedyne ustawienie, które naprawdę zmienia wynik, i wybiera się je jednym kliknięciem.',
      },
      {
        q: 'Co się dzieje, jeśli warstwa ma mniej stron niż dokument?',
        a: 'Zależy od trybu. W trybie „powtórz pierwszą stronę” ta sama strona warstwy jest stosowana wszędzie, niezależnie od liczby stron dokumentu — to normalny przypadek papieru firmowego. W trybie „Strona po stronie” warstwa podąża strona po stronie, a strony dokumentu wykraczające poza warstwę pozostają bez zmian.',
      },
      {
        q: 'Czy można użyć dekoracyjnego tła zamiast nagłówka firmowego?',
        a: 'Tak, każdy plik PDF nadaje się jako warstwa: kolorowe tło, graficzny znak wodny, ramka, szablon do druku. Liczy się tylko format stron, ponieważ warstwa jest nakładana na stronę dokumentu dokładnie taką, jaka jest.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’in tüm sayfalarına antetli kağıt nasıl bindirilir?',
        a: 'Ana belgeyi, ardından antet veya arka planı içeren PDF’i bırakın, üstüne mi altına mı uygulanacağını seçin ve onaylayın: bindirme ana belgenin tüm sayfalarına tek seferde uygulanır.',
      },
      {
        q: 'Antetli kağıt yerine dekoratif bir arka plan kullanabilir miyim?',
        a: 'Evet, ikinci PDF herhangi bir model olabilir: sayfa arka planı, dekoratif çerçeve veya önceden basılmış antetli kağıt — araç her sayfada aynı görsel efekti yeniden üretir.',
      },
      {
        q: 'İki dosya da bir sunucuya mı gönderiliyor, ve araç ücretli mi?',
        a: 'Hayır, iki PDF de tamamen tarayıcınızda işlenir, bir sunucuya gönderim olmadan, ve araç ücretsizdir.',
      },
      {
        q: 'Katman üstte mi altta mı olmalı?',
        a: 'Antetli kağıt için altta: belgenin metni arka planın üzerinde okunabilir kalır. Bir çerçeve, damga veya «kopya» ifadesi için üstte: öğe, metnin üzerini kapladığı yerde bile görünür kalmalıdır. Bu, sonucu gerçekten değiştiren tek ayardır ve bir tıklamayla seçilir.',
      },
      {
        q: 'Katmanın belgeden daha az sayfası varsa ne olur?',
        a: 'Moda bağlıdır. «İlk sayfayı tekrarla»da, aynı katman sayfası, belgenin sayfa sayısı ne olursa olsun her yere uygulanır — antetli kağıdın normal durumu budur. «Sayfa sayfa»da, katman sayfa sayfa takip eder ve belgenin katmanı aşan sayfaları değişmeden kalır.',
      },
      {
        q: 'Antet yerine dekoratif bir arka plan kullanılabilir mi?',
        a: 'Evet, herhangi bir PDF katman olarak işe yarar: renkli arka plan, grafik filigran, çerçeve, baskı şablonu. Önemli olan tek şey sayfaların biçimidir, çünkü katman belgenin sayfasına olduğu gibi uygulanır.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menumpangkan kop surat ke semua halaman PDF?',
        a: 'Unggah dokumen utama lalu PDF yang berisi kop surat atau latar belakang, pilih apakah itu diterapkan di atas atau di bawah, dan konfirmasi: penumpangan diterapkan sekaligus ke semua halaman dokumen utama.',
      },
      {
        q: 'Bisakah saya menggunakan latar belakang dekoratif alih-alih kop surat?',
        a: 'Bisa, PDF kedua dapat berupa templat apa pun: latar belakang halaman, bingkai dekoratif, atau kop surat cetak — alat ini mereproduksi efek visual yang sama pada setiap halaman.',
      },
      {
        q: 'Apakah kedua berkas dikirim ke server, dan apakah alat ini berbayar?',
        a: 'Tidak, kedua PDF diproses sepenuhnya di peramban Anda, tanpa dikirim ke server, dan alat ini gratis.',
      },
      {
        q: 'Apakah lapisan harus diletakkan di atas atau di bawah?',
        a: 'Di bawah untuk kop surat: teks dokumen tetap terbaca di atas latar belakang. Di atas untuk bingkai, stempel, atau keterangan «salinan»: elemen itu harus tetap terlihat bahkan di bagian yang menutupi teks. Ini satu-satunya pengaturan yang benar-benar mengubah tampilan, dan dipilih dengan satu klik.',
      },
      {
        q: 'Apa yang terjadi jika lapisan memiliki lebih sedikit halaman daripada dokumen?',
        a: 'Tergantung modenya. Pada «ulangi halaman pertama», halaman lapisan yang sama diterapkan di mana-mana, apa pun jumlah halaman dokumennya — ini kasus normal untuk kop surat. Pada «halaman per halaman», lapisan mengikuti halaman demi halaman, dan halaman dokumen yang melebihi lapisan tetap tidak berubah.',
      },
      {
        q: 'Bisakah latar belakang dekoratif digunakan alih-alih kop surat?',
        a: 'Bisa, PDF apa pun dapat berfungsi sebagai lapisan: latar belakang berwarna, tanda air grafis, bingkai, templat cetak. Satu-satunya hal yang penting adalah format halamannya, karena lapisan diterapkan pada halaman dokumen apa adanya.',
      },
    ],
    nl: [
      {
        q: 'Hoe leg ik briefpapier over alle pagina’s van een PDF?',
        a: 'Plaats eerst het hoofddocument en daarna de PDF met het briefhoofd of de achtergrond, kies of deze boven- of onderop moet worden toegepast, en bevestig: de overlay wordt in één keer op alle pagina’s van het hoofddocument toegepast.',
      },
      {
        q: 'Kan ik een decoratieve achtergrond gebruiken in plaats van briefpapier?',
        a: 'Ja, de tweede PDF kan elke sjabloon zijn: paginaachtergrond, decoratief kader of voorgedrukt briefpapier — de tool reproduceert hetzelfde visuele effect op elke pagina.',
      },
      {
        q: 'Worden de twee bestanden naar een server verzonden, en is de tool betaald?',
        a: 'Nee, de twee PDF’s worden volledig in uw browser verwerkt, zonder naar een server te worden verzonden, en de tool is gratis.',
      },
      {
        q: 'Moet de laag boven- of onderop komen?',
        a: 'Onderop voor briefpapier: de tekst van het document blijft leesbaar boven de achtergrond. Bovenop voor een kader, een stempel of een vermelding “kopie”: het element moet zichtbaar blijven, ook waar het de tekst bedekt. Dit is de enige instelling die het resultaat echt verandert, en wordt met één klik gekozen.',
      },
      {
        q: 'Wat gebeurt er als de laag minder pagina’s heeft dan het document?',
        a: 'Dat hangt van de modus af. Bij “eerste pagina herhalen” wordt dezelfde laagpagina overal toegepast, ongeacht het aantal pagina’s van het document — het gebruikelijke geval voor briefpapier. Bij “Pagina per pagina” volgt de laag pagina voor pagina, en de pagina’s van het document na de laatste laagpagina blijven ongewijzigd.',
      },
      {
        q: 'Kan ik een decoratieve achtergrond gebruiken in plaats van een briefhoofd?',
        a: 'Ja, elke PDF dient als laag: gekleurde achtergrond, grafisch watermerk, kader, afdruksjabloon. Het enige wat telt, is het formaat van de pagina’s, aangezien de laag wordt toegepast over de pagina van het document zoals ze is.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để chồng giấy tiêu đề lên tất cả các trang của một PDF?',
        a: 'Thả tài liệu chính vào, rồi đến tệp PDF chứa tiêu đề hoặc nền, chọn xem lớp đó nên đặt ở trên hay ở dưới, và xác nhận: việc chồng lớp được áp dụng một lần cho tất cả các trang của tài liệu chính.',
      },
      {
        q: 'Tôi có thể dùng nền trang trí thay vì tiêu đề không?',
        a: 'Có, tệp PDF thứ hai có thể là bất kỳ mẫu nào: nền trang, khung trang trí hoặc giấy tiêu đề in sẵn — công cụ tái tạo cùng hiệu ứng hình ảnh đó trên mỗi trang.',
      },
      {
        q: 'Cả hai tệp có được gửi lên máy chủ không, và công cụ này có tính phí không?',
        a: 'Không, cả hai tệp PDF được xử lý hoàn toàn trong trình duyệt của bạn, không gửi đi máy chủ nào, và công cụ này miễn phí.',
      },
      {
        q: 'Có nên đặt lớp phủ ở trên hay ở dưới?',
        a: 'Đặt ở dưới đối với giấy tiêu đề: văn bản của tài liệu vẫn đọc được ở trên nền. Đặt ở trên đối với khung, con dấu hoặc ghi chú « bản sao »: phần tử đó cần vẫn hiển thị ngay cả ở nơi nó che văn bản. Đây là thiết lập duy nhất thực sự làm thay đổi kết quả hiển thị, và chỉ cần chọn bằng một cú nhấp chuột.',
      },
      {
        q: 'Điều gì xảy ra nếu lớp phủ có ít trang hơn tài liệu?',
        a: 'Điều này tùy vào chế độ. Với « lặp lại trang đầu tiên », cùng một trang của lớp phủ được áp dụng cho mọi nơi, bất kể tài liệu có bao nhiêu trang — đây là trường hợp thông thường của giấy tiêu đề. Với « từng trang một », lớp phủ đi theo từng trang một, và các trang của tài liệu vượt quá lớp phủ sẽ giữ nguyên không đổi.',
      },
      {
        q: 'Có thể dùng nền trang trí thay vì tiêu đề không?',
        a: 'Có, bất kỳ tệp PDF nào cũng có thể dùng làm lớp phủ: nền màu, hình mờ đồ họa, khung, mẫu in. Điều duy nhất quan trọng là khổ trang, vì lớp phủ được áp dụng lên trang tài liệu đúng như hiện trạng của nó.',
      },
    ],
  },
  numeroter: {
    fr: [
      {
        q: 'Comment ajouter des numéros de page à un PDF ?',
        a: 'Déposez le document, choisissez une des six positions (haut ou bas, à gauche, au centre ou à droite), le format (« 1 », « 1 / N », « Page 1 sur N » ou un format personnalisé), la première et la dernière page à numéroter, puis générez le PDF numéroté. Rien n’est envoyé : la numérotation est calculée dans votre navigateur.',
      },
      {
        q: 'Puis-je commencer la numérotation à une page autre que la première ?',
        a: 'Oui, la première page de départ est réglable, ce qui permet par exemple d’exclure une page de garde ou un sommaire du comptage.',
      },
      {
        q: 'La numérotation nécessite-t-elle d’envoyer le fichier à un serveur ?',
        a: 'Non, le calcul et l’insertion des numéros ont lieu directement dans votre navigateur, sans envoi du document, et l’outil est gratuit.',
      },
          {
        q: 'Quelles positions puis-je choisir pour les numéros de page ?',
        a: 'Six positions : haut ou bas, à gauche, au centre ou à droite, avec une marge au bord réglable en millimètres. La case « Pages en vis-à-vis » met les pages paires en miroir, pour une impression recto verso. Si la page 1 est une couverture, cochez aussi « Première page = couverture » : l’alternance est décalée d’une page.',
      },
      {
        q: 'Dans un format comme « Page 3 sur 12 », que représente le « 12 » si je ne numérote pas toutes les pages ?',
        a: 'Le nombre total correspond toujours au nombre de pages du document entier, pas au nombre de pages effectivement numérotées. Si vous commencez à la page 5 d’un PDF de 12 pages, la première page numérotée affichera quand même « sur 12 ».',
      },
      {
        q: 'Cet outil peut-il numéroter plusieurs PDF à la suite, comme une numérotation Bates ?',
        a: 'Non, cet outil traite un seul PDF à la fois, avec un format simple (numéro, fraction ou « Page X sur N »). Pour une numérotation continue sur plusieurs fichiers, avec un préfixe comme ABC-000123, utilisez l’outil dédié Numérotation Bates.',
      },
    ],
    de: [
      {
        q: 'Wie fügt man einem PDF Seitenzahlen hinzu?',
        a: 'Legen Sie das Dokument ab, wählen Sie eine der sechs Positionen (oben oder unten, links, Mitte oder rechts), das Format («1», «1 / N», «Seite 1 von N» oder ein eigenes Format), die erste und die letzte zu nummerierende Seite, und erzeugen Sie das nummerierte PDF. Nichts wird gesendet: Die Nummerierung wird in Ihrem Browser berechnet.',
      },
      {
        q: 'Kann ich die Nummerierung erst ab einer späteren Seite beginnen lassen?',
        a: 'Ja, die Startseite ist frei wählbar, sodass sich zum Beispiel ein Deckblatt oder Inhaltsverzeichnis von der Zählung ausschliessen lässt.',
      },
      {
        q: 'Muss die Datei für die Nummerierung an einen Server gesendet werden?',
        a: 'Nein, Berechnung und Einfügung der Seitenzahlen erfolgen direkt in Ihrem Browser, ohne Versand des Dokuments, und das Werkzeug ist kostenlos.',
      },
          {
        q: 'Welche Positionen kann ich für die Seitenzahlen wählen?',
        a: 'Sechs Positionen: oben oder unten, links, Mitte oder rechts, mit einem in Millimetern einstellbaren Abstand zum Rand. Das Feld «Gegenüberliegende Seiten» spiegelt die geraden Seiten, für den beidseitigen Druck. Ist Seite 1 ein Umschlag, kreuzen Sie auch «Erste Seite = Umschlag» an: Der Wechsel wird um eine Seite verschoben.',
      },
      {
        q: 'Was bedeutet die Zahl „12“ in einem Format wie „Seite 3 von 12“, wenn ich nicht alle Seiten nummeriere?',
        a: 'Die Gesamtzahl entspricht immer der Seitenzahl des gesamten Dokuments, nicht der Anzahl der tatsächlich nummerierten Seiten. Beginnen Sie bei Seite 5 eines PDF mit 12 Seiten, zeigt die erste nummerierte Seite trotzdem „von 12“.',
      },
      {
        q: 'Kann dieses Werkzeug mehrere PDF fortlaufend nummerieren, wie eine Bates-Nummerierung?',
        a: 'Nein, dieses Werkzeug verarbeitet jeweils ein einzelnes PDF, mit einem einfachen Format (Nummer, Bruch oder „Seite X von N“). Für eine fortlaufende Nummerierung über mehrere Dateien hinweg, mit einem Präfix wie ABC-000123, nutzen Sie das eigene Werkzeug Bates-Nummerierung.',
      },
    ],
    it: [
      {
        q: 'Come si aggiungono i numeri di pagina a un PDF?',
        a: 'Depositi il documento, scelga una delle sei posizioni (in alto o in basso, a sinistra, al centro o a destra), il formato («1», «1 / N», «Pagina 1 di N» o un formato personalizzato), la prima e l’ultima pagina da numerare, poi generi il PDF numerato. Nulla viene inviato: la numerazione è calcolata nel browser.',
      },
      {
        q: 'Posso far iniziare la numerazione da una pagina diversa dalla prima?',
        a: 'Sì, la pagina di partenza è regolabile, il che consente ad esempio di escludere dal conteggio una copertina o un sommario.',
      },
      {
        q: 'La numerazione richiede l’invio del file a un server?',
        a: 'No, il calcolo e l’inserimento dei numeri avvengono direttamente nel Suo browser, senza invio del documento, e lo strumento è gratuito.',
      },
          {
        q: 'Quali posizioni posso scegliere per i numeri di pagina?',
        a: 'Sei posizioni: in alto o in basso, a sinistra, al centro o a destra, con un margine dal bordo regolabile in millimetri. La casella «Pagine affiancate» mette in specchio le pagine pari, per la stampa fronte-retro. Se la pagina 1 è una copertina, selezioni anche «Prima pagina = copertina»: l’alternanza viene spostata di una pagina.',
      },
      {
        q: 'In un formato come «Pagina 3 di 12», cosa rappresenta il «12» se non numero tutte le pagine?',
        a: 'Il numero totale corrisponde sempre al numero di pagine dell’intero documento, non al numero di pagine effettivamente numerate. Se inizia dalla pagina 5 di un PDF di 12 pagine, la prima pagina numerata mostrerà comunque «di 12».',
      },
      {
        q: 'Questo strumento può numerare più PDF in sequenza, come una numerazione Bates?',
        a: 'No, questo strumento elabora un solo PDF alla volta, con un formato semplice (numero, frazione o «Pagina X di N»). Per una numerazione continua su più file, con un prefisso come ABC-000123, utilizzi lo strumento dedicato Numerazione Bates.',
      },
    ],
    en: [
      {
        q: 'How do you add page numbers to a PDF?',
        a: 'Drop the document, pick one of the six positions (top or bottom, left, centre or right), the format (“1”, “1 / N”, “Page 1 of N” or a custom format), the first and last pages to number, then generate the numbered PDF. Nothing is sent: numbering is worked out in your browser.',
      },
      {
        q: 'Can I start numbering from a page other than the first?',
        a: 'Yes, the starting page is adjustable, which lets you exclude a cover page or table of contents from the count, for example.',
      },
      {
        q: 'Does numbering require uploading the file to a server?',
        a: 'No, the numbers are computed and inserted directly in your browser, with no document upload, and the tool is free.',
      },
          {
        q: 'Which positions can I choose for the page numbers?',
        a: 'Six positions: top or bottom, left, centre or right, with a margin from the edge set in millimetres. The “Facing pages” box mirrors even pages, for double-sided printing. If page 1 is a cover, also tick “First page = cover”: the alternation shifts by one page.',
      },
      {
        q: 'In a format like “Page 3 of 12”, what does the “12” refer to if I don’t number every page?',
        a: 'The total always reflects the whole document’s page count, not the number of pages actually numbered. If you start at page 5 of a 12-page PDF, the first numbered page will still show “of 12”.',
      },
      {
        q: 'Can this tool number several PDFs in sequence, like Bates numbering?',
        a: 'No, this tool processes one PDF at a time, with a simple format (number, fraction, or “Page X of N”). For continuous numbering across multiple files, with a prefix like ABC-000123, use the dedicated Bates Numbering tool.',
      },
    ],
    es: [
      {
        q: '¿Cómo añadir números de página a un PDF?',
        a: 'Suelte el documento, elija una de las seis posiciones (arriba o abajo, a la izquierda, en el centro o a la derecha), el formato («1», «1 / N», «Página 1 de N» o un formato personalizado), la primera y la última página que numerar, y genere el PDF numerado. No se envía nada: la numeración se calcula en su navegador.',
      },
      {
        q: '¿Puedo empezar la numeración en una página distinta de la primera?',
        a: 'Sí, la página de inicio es ajustable, lo que permite por ejemplo excluir del conteo una portada o un sumario.',
      },
      {
        q: '¿La numeración requiere enviar el archivo a un servidor?',
        a: 'No, el cálculo y la inserción de los números tienen lugar directamente en su navegador, sin envío del documento, y la herramienta es gratuita.',
      },
      {
        q: '¿Qué posiciones puedo elegir para los números de página?',
        a: 'Seis posiciones: arriba o abajo, a la izquierda, en el centro o a la derecha, con un margen al borde ajustable en milímetros. La casilla «Páginas enfrentadas» refleja las páginas pares, para imprimir a doble cara. Si la página 1 es una portada, marque también «Primera página = portada»: la alternancia se desplaza una página.',
      },
      {
        q: 'En un formato como «Página 3 de 12», ¿qué representa el «12» si no numero todas las páginas?',
        a: 'El número total corresponde siempre al número de páginas de todo el documento, no al número de páginas efectivamente numeradas. Si empieza en la página 5 de un PDF de 12 páginas, la primera página numerada mostrará igualmente «de 12».',
      },
      {
        q: '¿Puede esta herramienta numerar varios PDF seguidos, como una numeración Bates?',
        a: 'No, esta herramienta procesa un solo PDF a la vez, con un formato simple (número, fracción o «Página X de N»). Para una numeración continua en varios archivos, con un prefijo como ABC-000123, use la herramienta dedicada Numeración Bates.',
      },
    ],
    pt: [
      {
        q: 'Como acrescentar números de página a um PDF?',
        a: 'Solte o documento, escolha uma das seis posições (em cima ou embaixo, à esquerda, no centro ou à direita), o formato («1», «1 / N», «Página 1 de N» ou um formato personalizado), a primeira e a última página a numerar, e gere o PDF numerado. Nada é enviado: a numeração é calculada no seu navegador.',
      },
      {
        q: 'Posso começar a numeração em uma página diferente da primeira?',
        a: 'Sim, a página de início é ajustável, o que permite, por exemplo, excluir da contagem uma capa ou um sumário.',
      },
      {
        q: 'A numeração exige enviar o arquivo a um servidor?',
        a: 'Não, o cálculo e a inserção dos números acontecem diretamente no seu navegador, sem envio do documento, e a ferramenta é gratuita.',
      },
      {
        q: 'Que posições posso escolher para os números de página?',
        a: 'Seis posições: em cima ou embaixo, à esquerda, no centro ou à direita, com uma margem até a borda ajustável em milímetros. A caixa «Páginas frente a frente» espelha as páginas pares, para impressão frente e verso. Se a página 1 for uma capa, marque também «Primeira página = capa»: a alternância é deslocada em uma página.',
      },
      {
        q: 'Em um formato como «Página 3 de 12», o que representa o «12» se eu não numerar todas as páginas?',
        a: 'O número total corresponde sempre ao número de páginas do documento inteiro, não ao número de páginas efetivamente numeradas. Se você começar na página 5 de um PDF de 12 páginas, a primeira página numerada vai mostrar «de 12» mesmo assim.',
      },
      {
        q: 'Esta ferramenta consegue numerar vários PDF em sequência, como uma numeração Bates?',
        a: 'Não, esta ferramenta processa um único PDF de cada vez, com um formato simples (número, fração ou «Página X de N»). Para uma numeração contínua em vários arquivos, com um prefixo como ABC-000123, use a ferramenta dedicada Numeração Bates.',
      },
    ],
    hi: [
      {
        q: 'PDF में पृष्ठ संख्या कैसे जोड़ें?',
        a: 'दस्तावेज़ छोड़ें, छह स्थानों में से एक चुनें (ऊपर या नीचे, बाएँ, बीच में या दाएँ), फ़ॉर्मैट (“1”, “1 / N”, “पृष्ठ 1 / N” या कस्टम फ़ॉर्मैट), संख्या डालने वाला पहला और आख़िरी पृष्ठ, फिर संख्या वाली PDF बनाएँ। कुछ भेजा नहीं जाता: संख्या डालना आपके ब्राउज़र में निकाला जाता है।',
      },
      {
        q: 'क्या मैं पहले पृष्ठ के बजाय किसी और पृष्ठ से संख्या शुरू कर सकता हूँ?',
        a: 'हाँ, शुरुआती पहला पृष्ठ बदला जा सकता है, जिससे जैसे किसी आवरण पृष्ठ या विषय-सूची को गिनती से बाहर रखा जा सकता है।',
      },
      {
        q: 'क्या पृष्ठ संख्या डालने के लिए फ़ाइल किसी सर्वर को भेजनी पड़ती है?',
        a: 'नहीं, संख्याओं की गणना और उन्हें डालना सीधे आपके ब्राउज़र में होता है, दस्तावेज़ भेजे बिना, और टूल मुफ़्त है।',
      },
      {
        q: 'पृष्ठ संख्या के लिए मैं कौन-से स्थान चुन सकता हूँ?',
        a: 'छह स्थान: ऊपर या नीचे, बाएँ, बीच में या दाएँ, किनारे से मिलीमीटर में बदलने योग्य हाशिये के साथ। “आमने-सामने के पृष्ठ” का निशान सम पृष्ठों को दर्पण की तरह उलट देता है, दोनों तरफ़ के प्रिंट के लिए। अगर पृष्ठ 1 आवरण है तो “पहला पृष्ठ = आवरण” पर भी निशान लगाएँ: बारी-बारी का क्रम एक पृष्ठ से खिसक जाता है।',
      },
      {
        q: '“पृष्ठ 3 / 12” जैसे फ़ॉर्मैट में अगर मैं सभी पृष्ठों पर संख्या न डालूँ तो “12” क्या दर्शाता है?',
        a: 'कुल संख्या हमेशा पूरे दस्तावेज़ के पृष्ठों की संख्या होती है, असल में संख्या डाले गए पृष्ठों की नहीं। अगर आप 12 पृष्ठों की PDF में पृष्ठ 5 से शुरू करें तो संख्या वाला पहला पृष्ठ फिर भी “/ 12” दिखाएगा।',
      },
      {
        q: 'क्या यह टूल Bates संख्या की तरह कई PDF को लगातार संख्या दे सकता है?',
        a: 'नहीं, यह टूल एक बार में एक PDF संसाधित करता है, एक सादे फ़ॉर्मैट के साथ (संख्या, भिन्न या “पृष्ठ X / N”)। ABC-000123 जैसे उपसर्ग वाली, कई फ़ाइलों पर लगातार संख्या के लिए समर्पित Bates संख्या टूल इस्तेमाल करें।',
      },
    ],
    ar: [
      {
        q: 'كيف أضيف أرقام الصفحات إلى ملف PDF؟',
        a: 'أفلت المستند، واختر أحد المواضع الستة (في الأعلى أو الأسفل، على اليسار أو في الوسط أو على اليمين)، والصيغة («1» أو «1 / N» أو «الصفحة 1 من N» أو صيغة مخصّصة)، وأول صفحة وآخر صفحة للترقيم، ثم أنشئ ملف PDF المرقَّم. ولا يُرسل شيء: يُحسب الترقيم داخل متصفحك.',
      },
      {
        q: 'هل يمكنني بدء الترقيم من صفحة غير الأولى؟',
        a: 'نعم، فصفحة البداية قابلة للضبط، مما يتيح مثلًا استبعاد صفحة غلاف أو فهرس من العدّ.',
      },
      {
        q: 'هل يتطلب الترقيم إرسال الملف إلى خادم؟',
        a: 'لا، يجري حساب الأرقام وإدراجها مباشرة داخل متصفحك، دون إرسال المستند، والأداة مجانية.',
      },
      {
        q: 'ما المواضع التي يمكنني اختيارها لأرقام الصفحات؟',
        a: 'ستة مواضع: في الأعلى أو الأسفل، على اليسار أو في الوسط أو على اليمين، مع هامش عن الحافة قابل للضبط بالمليمتر. وتجعل الخانة «صفحات متقابلة» الصفحات الزوجية معكوسة، للطباعة على الوجهين. وإذا كانت الصفحة 1 غلافًا، فحدّد أيضًا «الصفحة الأولى = غلاف»: فيُزاح التناوب صفحة واحدة.',
      },
      {
        q: 'في صيغة مثل «الصفحة 3 من 12»، ماذا يمثل «12» إذا لم أرقّم كل الصفحات؟',
        a: 'يطابق العدد الإجمالي دائمًا عدد صفحات المستند كله، لا عدد الصفحات المرقَّمة فعلًا. فإذا بدأت من الصفحة 5 في ملف PDF من 12 صفحة، فستعرض أول صفحة مرقَّمة مع ذلك «من 12».',
      },
      {
        q: 'هل تستطيع هذه الأداة ترقيم عدة ملفات PDF متتالية، كترقيم Bates؟',
        a: 'لا، تعالج هذه الأداة ملف PDF واحدًا في كل مرة، بصيغة بسيطة (رقم أو كسر أو «الصفحة X من N»). ولترقيم متصل على عدة ملفات، ببادئة مثل ABC-000123، استخدم الأداة المخصصة ترقيم Bates.',
      },
    ],
    th: [
      {
        q: 'เพิ่มเลขหน้าให้ PDF ได้อย่างไร',
        a: 'วางเอกสาร เลือกหนึ่งในหกตำแหน่ง (ด้านบนหรือด้านล่าง ซ้าย กึ่งกลาง หรือขวา) รูปแบบ (“1” “1 / N” “หน้า 1 จาก N” หรือรูปแบบที่กำหนดเอง) หน้าแรกและหน้าสุดท้ายที่จะใส่เลข แล้วสร้าง PDF ที่ใส่เลขหน้า ไม่มีสิ่งใดถูกส่งออกไป การใส่เลขหน้าคำนวณในเบราว์เซอร์ของคุณ',
      },
      {
        q: 'เริ่มใส่เลขหน้าที่หน้าอื่นที่ไม่ใช่หน้าแรกได้หรือไม่',
        a: 'ได้ หน้าเริ่มต้นปรับได้ ซึ่งทำให้เช่น ไม่นับหน้าปกหรือสารบัญได้',
      },
      {
        q: 'การใส่เลขหน้าต้องส่งไฟล์ไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ การคำนวณและการแทรกเลขเกิดขึ้นโดยตรงในเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสาร และเครื่องมือฟรี',
      },
      {
        q: 'เลือกตำแหน่งใดสำหรับเลขหน้าได้บ้าง',
        a: 'หกตำแหน่ง คือ ด้านบนหรือด้านล่าง ซ้าย กึ่งกลาง หรือขวา โดยมีระยะขอบจากขอบที่ปรับเป็นมิลลิเมตรได้ ช่อง “หน้าคู่ตรงข้าม” ทำให้หน้าคู่เป็นตำแหน่งสะท้อนกลับ สำหรับการพิมพ์สองหน้า หากหน้า 1 เป็นปก ให้เลือก “หน้าแรก = ปก” ด้วย การสลับจะเลื่อนไปหนึ่งหน้า',
      },
      {
        q: 'ในรูปแบบอย่าง “หน้า 3 จาก 12” เลข “12” หมายถึงอะไรหากฉันไม่ได้ใส่เลขทุกหน้า',
        a: 'จำนวนทั้งหมดคือจำนวนหน้าของเอกสารทั้งฉบับเสมอ ไม่ใช่จำนวนหน้าที่ใส่เลขจริง หากคุณเริ่มที่หน้า 5 ของ PDF 12 หน้า หน้าแรกที่ใส่เลขจะยังแสดง “จาก 12”',
      },
      {
        q: 'เครื่องมือนี้ใส่เลข PDF หลายไฟล์ต่อเนื่องกันแบบเลข Bates ได้หรือไม่',
        a: 'ไม่ เครื่องมือนี้ประมวลผล PDF ครั้งละหนึ่งไฟล์ ด้วยรูปแบบง่าย ๆ (เลข เศษส่วน หรือ “หน้า X จาก N”) หากต้องการใส่เลขต่อเนื่องหลายไฟล์ พร้อมคำนำหน้าอย่าง ABC-000123 ให้ใช้เครื่องมือเฉพาะ การใส่เลข Bates',
      },
    ],
    ja: [
      {
        q: 'PDFにページ番号を追加するには？',
        a: 'ドキュメントをドロップし、6つの位置（上または下で、左、中央、右）、書式（「1」「1 / N」「1/Nページ」またはカスタム書式）、番号を付ける最初と最後のページを選んで、番号付きのPDFを作成します。何も送信されません。番号付けは、お使いのブラウザー内で計算されます。',
      },
      {
        q: '1ページ目とは別のページから、番号を始められますか？',
        a: 'はい。開始ページは調整でき、たとえば、表紙や目次を、数えない対象にできます。',
      },
      {
        q: '番号付けのために、ファイルをサーバーに送る必要がありますか？',
        a: 'いいえ。番号の計算と挿入は、お使いのブラウザー内で直接行われ、ドキュメントは送信されません。ツールは無料です。',
      },
      {
        q: 'ページ番号の位置は、どこを選べますか？',
        a: '6つの位置があります。上または下で、左、中央、右です。端からの余白は、ミリメートルで調整できます。「見開きページ」のチェックは、偶数ページを左右反転します。両面印刷用です。1ページ目が表紙なら、「1ページ目は表紙」にもチェックを入れてください。切り替えが、1ページずれます。',
      },
      {
        q: '「3/12ページ」のような書式で、すべてのページに番号を付けない場合、「12」は何を表しますか？',
        a: '総数は、常に、ドキュメント全体のページ数に対応します。実際に番号を付けたページ数ではありません。12ページのPDFで5ページ目から始めると、番号が付く最初のページにも、「12」と表示されます。',
      },
      {
        q: 'このツールで、ベイツ番号付けのように、複数のPDFに通し番号を付けられますか？',
        a: 'いいえ。このツールは、一度に1つのPDFを、単純な書式（数字、分数、「X/Nページ」）で処理します。ABC-000123のような接頭辞を付けて、複数のファイルにまたがる通し番号を付けるには、専用の「ベイツ番号付け」ツールを使ってください。',
      },
    ],
    uk: [
      {
        q: 'Як додати номери сторінок до PDF?',
        a: 'Перетягніть документ, оберіть одне з шести положень (угорі чи внизу, ліворуч, по центру чи праворуч), формат («1», «1 / N», «Сторінка 1 із N» чи власний), першу й останню сторінку для нумерації, а потім створіть пронумерований PDF. Нічого не надсилається: нумерація обчислюється у Вашому браузері.',
      },
      {
        q: 'Чи можна почати нумерацію з іншої сторінки, а не з першої?',
        a: 'Так, перша сторінка початку налаштовується, що дає змогу, наприклад, не враховувати титульну сторінку чи зміст.',
      },
      {
        q: 'Чи нумерація потребує надсилання файлу на сервер?',
        a: 'Ні, обчислення та вставлення номерів відбуваються безпосередньо у Вашому браузері, без надсилання документа, а інструмент безкоштовний.',
      },
      {
        q: 'Які положення можна обрати для номерів сторінок?',
        a: 'Шість положень: угорі чи внизу, ліворуч, по центру чи праворуч, із налаштовуваним у міліметрах полем до краю. Прапорець «Розвороти» дзеркально розташовує парні сторінки для двостороннього друку. Якщо сторінка 1 — це обкладинка, позначте також «Перша сторінка = обкладинка»: чергування зсувається на одну сторінку.',
      },
      {
        q: 'У форматі на кшталт «Сторінка 3 із 12» що означає «12», якщо я нумерую не всі сторінки?',
        a: 'Загальна кількість завжди відповідає кількості сторінок усього документа, а не кількості фактично пронумерованих сторінок. Якщо Ви починаєте зі сторінки 5 у PDF на 12 сторінок, перша пронумерована сторінка все одно покаже «із 12».',
      },
      {
        q: 'Чи може цей інструмент нумерувати кілька PDF поспіль, як нумерація Бейтса?',
        a: 'Ні, цей інструмент обробляє один PDF за раз, із простим форматом (номер, дріб чи «Сторінка X із N»). Для наскрізної нумерації кількох файлів із префіксом на кшталт ABC-000123 скористайтеся окремим інструментом «Нумерація Бейтса».',
      },
    ],
    ko: [
      {
        q: 'PDF에 페이지 번호를 추가하려면 어떻게 하나요?',
        a: '문서를 놓고, 여섯 가지 위치(위 또는 아래, 왼쪽, 가운데, 오른쪽), 형식(「1」, 「1 / N」, 「N페이지 중 1페이지」 또는 사용자 지정 형식), 번호를 매길 첫 페이지와 마지막 페이지를 선택한 다음 번호가 매겨진 PDF를 만드세요. 아무것도 전송되지 않으며, 번호 매기기는 브라우저에서 계산됩니다.',
      },
      {
        q: '첫 페이지가 아닌 다른 페이지에서 번호 매기기를 시작할 수 있나요?',
        a: '네, 시작 페이지는 조정할 수 있으므로 예를 들어 표지나 목차를 번호 매기기에서 제외할 수 있습니다.',
      },
      {
        q: '번호를 매기려면 파일을 서버로 보내야 하나요?',
        a: '아니요, 번호의 계산과 삽입은 문서를 전송하지 않고 브라우저에서 바로 이루어지며, 도구는 무료입니다.',
      },
      {
        q: '페이지 번호의 위치는 어떤 것을 선택할 수 있나요?',
        a: '여섯 가지 위치입니다: 위 또는 아래, 왼쪽, 가운데, 오른쪽이며 가장자리까지의 여백을 밀리미터 단위로 조정할 수 있습니다. 「마주 보는 페이지」를 선택하면 양면 인쇄를 위해 짝수 페이지가 좌우 대칭이 됩니다. 1페이지가 표지라면 「첫 페이지는 표지」도 선택하세요. 교대 순서가 한 페이지 옮겨집니다.',
      },
      {
        q: '「3 / 12페이지」 같은 형식에서, 모든 페이지에 번호를 매기지 않는다면 「12」는 무엇을 뜻하나요?',
        a: '전체 수는 실제로 번호가 매겨진 페이지 수가 아니라 항상 문서 전체의 페이지 수입니다. 12페이지짜리 PDF에서 5페이지부터 시작하면, 번호가 매겨진 첫 페이지에도 그대로 「12」가 표시됩니다.',
      },
      {
        q: '이 도구로 베이츠 번호처럼 여러 PDF에 연속해서 번호를 매길 수 있나요?',
        a: '아니요, 이 도구는 한 번에 PDF 하나를 단순한 형식(번호, 분수 또는 「N페이지 중 X페이지」)으로 처리합니다. ABC-000123처럼 접두어가 붙은 번호를 여러 파일에 연속해서 매기려면 전용 도구인 베이츠 번호를 사용하세요.',
      },
    ],
    ru: [
      {
        q: 'Как добавить номера страниц в PDF?',
        a: 'Перетащите документ, выберите одно из шести положений (вверху или внизу, слева, по центру или справа), формат («1», «1 / N», «Страница 1 из N» или свой формат), первую и последнюю страницу для нумерации, а затем создайте пронумерованный PDF. Ничего не отправляется: нумерация вычисляется в вашем браузере.',
      },
      {
        q: 'Можно ли начать нумерацию не с первой страницы?',
        a: 'Да, первая страница начала настраивается, что позволяет, например, исключить из подсчёта титульный лист или оглавление.',
      },
      {
        q: 'Нужно ли для нумерации отправлять файл на сервер?',
        a: 'Нет, вычисление и вставка номеров происходят прямо в вашем браузере, без отправки документа, а инструмент бесплатный.',
      },
      {
        q: 'Какие положения можно выбрать для номеров страниц?',
        a: 'Шесть положений: вверху или внизу, слева, по центру или справа, с настраиваемым в миллиметрах отступом от края. Флажок «Разворот» отражает чётные страницы зеркально — для двусторонней печати. Если страница 1 — обложка, отметьте также «Первая страница — обложка»: чередование сдвигается на одну страницу.',
      },
      {
        q: 'В формате вроде «Страница 3 из 12» что означает «12», если я нумерую не все страницы?',
        a: 'Общее число всегда соответствует числу страниц всего документа, а не числу реально пронумерованных страниц. Если вы начинаете со страницы 5 PDF из 12 страниц, первая пронумерованная страница всё равно покажет «из 12».',
      },
      {
        q: 'Может ли этот инструмент нумеровать несколько PDF подряд, как нумерация Бейтса?',
        a: 'Нет, этот инструмент обрабатывает один PDF за раз, с простым форматом (номер, дробь или «Страница X из N»). Для сквозной нумерации по нескольким файлам с префиксом вроде ABC-000123 используйте отдельный инструмент «Нумерация Бейтса».',
      },
    ],
    zh: [
      {
        q: '如何为 PDF 添加页码？',
        a: '放入文档，选择六个位置之一（顶部或底部，靠左、居中或靠右）、格式（“1”“1 / N”“第 1 页，共 N 页”或自定义格式）、要编号的起始页和结束页，然后生成带页码的 PDF。不会发送任何内容：编号在您的浏览器中计算。',
      },
      {
        q: '我可以从第一页之外的页面开始编号吗？',
        a: '可以，起始页是可以设置的，例如，这样就能把封面或目录排除在计数之外。',
      },
      {
        q: '添加页码需要把文件发送到服务器吗？',
        a: '不需要，页码的计算和插入直接在您的浏览器中进行，不会发送文档，而且这个工具免费。',
      },
      {
        q: '页码可以选择哪些位置？',
        a: '六个位置：顶部或底部，靠左、居中或靠右，距边缘的页边距可按毫米设置。“对页排版”选项会让偶数页的位置镜像对称，用于双面打印。如果第 1 页是封面，还请勾选“第一页为封面”：交替顺序会错开一页。',
      },
      {
        q: '在“第 3 页，共 12 页”这样的格式中，如果我没有给所有页面编号，“12”代表什么？',
        a: '总数始终对应整个文档的页数，而不是实际编号的页数。如果您从一份 12 页的 PDF 的第 5 页开始，第一个带页码的页面，仍然会显示“共 12 页”。',
      },
      {
        q: '这个工具可以像 Bates 编号那样，给多个 PDF 连续编号吗？',
        a: '不可以，这个工具一次只处理一个 PDF，格式也比较简单（页码、分数或“第 X 页，共 N 页”）。如果要在多个文件之间连续编号，并带有像 ABC-000123 这样的前缀，请使用专用的 Bates 编号工具。',
      },
    ],
    pl: [
      {
        q: 'Jak dodać numery stron do pliku PDF?',
        a: 'Upuść dokument, wybierz jedną z sześciu pozycji (u góry lub u dołu, po lewej, na środku lub po prawej), format („1”, „1 / N”, „Strona 1 z N” albo niestandardowy format), pierwszą i ostatnią stronę do ponumerowania, i wygeneruj ponumerowany plik PDF. Nic nie jest wysyłane: numeracja jest obliczana w Twojej przeglądarce.',
      },
      {
        q: 'Czy mogę zacząć numerację od innej strony niż pierwsza?',
        a: 'Tak, strona początkowa jest regulowana, co pozwala na przykład wykluczyć z liczenia okładkę lub spis treści.',
      },
      {
        q: 'Czy numeracja wymaga wysłania pliku na serwer?',
        a: 'Nie, obliczanie i wstawianie numerów odbywa się bezpośrednio w Twojej przeglądarce, bez wysyłania dokumentu, a narzędzie jest darmowe.',
      },
      {
        q: 'Jakie pozycje mogę wybrać dla numerów stron?',
        a: 'Sześć pozycji: u góry lub u dołu, po lewej, na środku lub po prawej, z marginesem do krawędzi regulowanym w milimetrach. Pole „Strony naprzeciw siebie” odwzorowuje lustrzanie strony parzyste, do druku dwustronnego. Jeśli strona 1 jest okładką, zaznacz też „Pierwsza strona = okładka”: przesunięcie jest przesunięte o jedną stronę.',
      },
      {
        q: 'W formacie takim jak „Strona 3 z 12”, co przedstawia „12”, jeśli nie numeruję wszystkich stron?',
        a: 'Liczba całkowita zawsze odpowiada liczbie stron całego dokumentu, a nie liczbie stron faktycznie ponumerowanych. Jeśli zaczniesz od strony 5 w 12-stronicowym pliku PDF, pierwsza ponumerowana strona i tak pokaże „z 12”.',
      },
      {
        q: 'Czy to narzędzie potrafi ponumerować kilka plików PDF po kolei, jak numeracja Bates?',
        a: 'Nie, to narzędzie przetwarza jeden plik PDF naraz, w prostym formacie (numer, ułamek albo „Strona X z N”). Do ciągłej numeracji w kilku plikach, z prefiksem takim jak ABC-000123, użyj dedykowanego narzędzia Numeracja Bates.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’e sayfa numaraları nasıl eklenir?',
        a: 'Belgeyi bırakın, altı konumdan birini seçin (üstte veya altta, solda, ortada veya sağda), biçimi («1», «1 / N», «N’den sayfa 1» veya özel bir biçim), numaralandırılacak ilk ve son sayfayı, ve numaralandırılmış PDF’i oluşturun. Hiçbir şey gönderilmez: numaralandırma tarayıcınızda hesaplanır.',
      },
      {
        q: 'Numaralandırmayı ilk sayfadan farklı bir sayfada başlatabilir miyim?',
        a: 'Evet, başlangıç sayfası ayarlanabilir, bu da örneğin bir kapak sayfasını veya bir içindekiler dizinini sayımdan hariç tutmaya olanak tanır.',
      },
      {
        q: 'Numaralandırma dosyanın bir sunucuya gönderilmesini gerektirir mi?',
        a: 'Hayır, hesaplama ve numaraların eklenmesi doğrudan tarayıcınızda gerçekleşir, belgeyi göndermeden, ve araç ücretsizdir.',
      },
      {
        q: 'Sayfa numaraları için hangi konumları seçebilirim?',
        a: 'Altı konum: üstte veya altta, solda, ortada veya sağda, milimetre cinsinden ayarlanabilir bir kenar boşluğuyla. «Karşılıklı sayfalar» kutusu, çift taraflı baskı için çift sayfaları aynalar. Sayfa 1 bir kapaksa, «İlk sayfa = kapak»ı da işaretleyin: dönüşüm bir sayfa kaydırılır.',
      },
      {
        q: '«Sayfa 3 / 12» gibi bir biçimde, tüm sayfaları numaralandırmazsam «12» neyi temsil eder?',
        a: 'Toplam sayı her zaman, gerçekten numaralandırılan sayfa sayısına değil, tüm belgenin sayfa sayısına karşılık gelir. 12 sayfalık bir PDF’in 5. sayfasından başlarsanız, numaralandırılan ilk sayfa yine de «/ 12» gösterecektir.',
      },
      {
        q: 'Bu araç, bir Bates numaralandırması gibi birden çok PDF’i sırayla numaralandırabilir mi?',
        a: 'Hayır, bu araç seferde tek bir PDF’i, basit bir biçimle (sayı, kesir veya «Sayfa X / N») işler. Birden çok dosyada, ABC-000123 gibi bir ön ekle sürekli bir numaralandırma için, özel Bates Numaralandırması aracını kullanın.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menambahkan nomor halaman ke PDF?',
        a: 'Unggah dokumen, pilih salah satu dari enam posisi (atas atau bawah, kiri, tengah, atau kanan), format («1», «1 / N», «Halaman 1 dari N», atau format kustom), halaman pertama dan terakhir yang diberi nomor, lalu hasilkan PDF bernomor. Tidak ada yang dikirim: penomoran dihitung di peramban Anda.',
      },
      {
        q: 'Bisakah saya memulai penomoran dari halaman selain halaman pertama?',
        a: 'Bisa, halaman awal dapat diatur, yang memungkinkan misalnya mengecualikan halaman sampul atau daftar isi dari perhitungan.',
      },
      {
        q: 'Apakah penomoran memerlukan pengiriman berkas ke server?',
        a: 'Tidak, perhitungan dan penyisipan nomor terjadi langsung di peramban Anda, tanpa mengirim dokumen, dan alat ini gratis.',
      },
      {
        q: 'Posisi apa saja yang dapat saya pilih untuk nomor halaman?',
        a: 'Enam posisi: atas atau bawah, kiri, tengah, atau kanan, dengan margin tepi yang dapat diatur dalam milimeter. Kotak «Halaman berhadapan» mencerminkan halaman genap, untuk pencetakan bolak-balik. Jika halaman 1 adalah sampul, centang juga «Halaman pertama = sampul»: pergantiannya digeser satu halaman.',
      },
      {
        q: 'Dalam format seperti «Halaman 3 dari 12», apa yang diwakili oleh «12» jika saya tidak menomori semua halaman?',
        a: 'Jumlah total selalu sesuai dengan jumlah halaman seluruh dokumen, bukan jumlah halaman yang benar-benar diberi nomor. Jika Anda mulai dari halaman 5 pada PDF 12 halaman, halaman bernomor pertama tetap akan menampilkan «dari 12».',
      },
      {
        q: 'Bisakah alat ini menomori beberapa PDF secara berurutan, seperti penomoran Bates?',
        a: 'Tidak, alat ini hanya memproses satu PDF pada satu waktu, dengan format sederhana (nomor, pecahan, atau «Halaman X dari N»). Untuk penomoran berkelanjutan pada beberapa berkas, dengan awalan seperti ABC-000123, gunakan alat khusus Penomoran Bates.',
      },
    ],
    nl: [
      {
        q: 'Hoe voeg ik paginanummers toe aan een PDF?',
        a: 'Plaats het document, kies een van de zes posities (boven of onder, links, in het midden of rechts), het formaat (“1”, “1 / N”, “Pagina 1 van N” of een aangepast formaat), de eerste en de laatste te nummeren pagina, en genereer de genummerde PDF. Er wordt niets verzonden: de nummering wordt in uw browser berekend.',
      },
      {
        q: 'Kan ik de nummering op een andere pagina dan de eerste laten beginnen?',
        a: 'Ja, de beginpagina is instelbaar, waardoor u bijvoorbeeld een omslag of een inhoudsopgave buiten de telling kunt houden.',
      },
      {
        q: 'Vereist het nummeren dat het bestand naar een server wordt verzonden?',
        a: 'Nee, de berekening en het invoegen van de nummers gebeuren rechtstreeks in uw browser, zonder het document te verzenden, en de tool is gratis.',
      },
      {
        q: 'Welke posities kan ik kiezen voor de paginanummers?',
        a: 'Zes posities: boven of onder, links, in het midden of rechts, met een instelbare marge tot de rand in millimeter. Het vakje “Pagina’s tegenover elkaar” spiegelt de even pagina’s, voor dubbelzijdig afdrukken. Is pagina 1 een omslag, vink dan ook “Eerste pagina = omslag” aan: de afwisseling verschuift met één pagina.',
      },
      {
        q: 'Wat stelt de “12” voor in een formaat zoals “Pagina 3 van 12” als ik niet alle pagina’s nummer?',
        a: 'Het totale aantal komt altijd overeen met het aantal pagina’s van het volledige document, niet met het aantal daadwerkelijk genummerde pagina’s. Begint u op pagina 5 van een PDF van 12 pagina’s, dan toont de eerste genummerde pagina toch “van 12”.',
      },
      {
        q: 'Kan deze tool meerdere PDF’s achter elkaar nummeren, zoals een Bates-nummering?',
        a: 'Nee, deze tool verwerkt telkens één enkele PDF, met een eenvoudig formaat (nummer, breuk of “Pagina X van N”). Voor een doorlopende nummering over meerdere bestanden, met een voorvoegsel zoals ABC-000123, gebruikt u de speciale tool Bates-nummering.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để thêm số trang vào một PDF?',
        a: 'Thả tài liệu vào, chọn một trong sáu vị trí (trên cùng hoặc dưới cùng, bên trái, ở giữa hoặc bên phải), định dạng (« 1 », « 1 / N », « Trang 1 trên N » hoặc định dạng tùy chỉnh), trang đầu và trang cuối cần đánh số, rồi tạo PDF đã đánh số. Không có gì được gửi đi: việc đánh số được tính toán ngay trong trình duyệt của bạn.',
      },
      {
        q: 'Tôi có thể bắt đầu đánh số từ một trang khác trang đầu tiên không?',
        a: 'Có, trang bắt đầu có thể tùy chỉnh, giúp bạn loại một trang bìa hoặc mục lục ra khỏi việc đếm số, chẳng hạn.',
      },
      {
        q: 'Việc đánh số có cần gửi tệp lên máy chủ không?',
        a: 'Không, việc tính toán và chèn số được thực hiện trực tiếp trong trình duyệt của bạn, không gửi tài liệu đi, và công cụ này miễn phí.',
      },
      {
        q: 'Tôi có thể chọn những vị trí nào cho số trang?',
        a: 'Sáu vị trí: trên cùng hoặc dưới cùng, bên trái, ở giữa hoặc bên phải, với lề cách mép có thể chỉnh theo milimét. Ô « Trang đối xứng » sẽ lật đối xứng các trang chẵn, phù hợp cho in hai mặt. Nếu trang 1 là trang bìa, hãy tích thêm « Trang đầu = trang bìa »: sự luân phiên sẽ dịch đi một trang.',
      },
      {
        q: 'Trong một định dạng như « Trang 3 trên 12 », số « 12 » đại diện cho điều gì nếu tôi không đánh số tất cả các trang?',
        a: 'Con số tổng luôn tương ứng với tổng số trang của cả tài liệu, chứ không phải số trang thực sự được đánh số. Nếu bạn bắt đầu từ trang 5 của một PDF 12 trang, trang được đánh số đầu tiên vẫn sẽ hiển thị « trên 12 ».',
      },
      {
        q: 'Công cụ này có thể đánh số liên tiếp nhiều PDF, giống như đánh số Bates không?',
        a: 'Không, công cụ này chỉ xử lý một PDF tại một thời điểm, với định dạng đơn giản (số, phân số hoặc « Trang X trên N »). Để đánh số liên tục trên nhiều tệp, với tiền tố như ABC-000123, hãy dùng công cụ chuyên dụng Đánh số Bates.',
      },
    ],
  },
  'numerotation-bates': {
    fr: [
      {
        q: 'Comment appliquer une numérotation Bates continue sur plusieurs PDF ?',
        a: 'Classez vos pièces dans l’ordre souhaité, définissez le préfixe, le nombre de chiffres du compteur et un suffixe optionnel, puis lancez le tampon : le compteur se poursuit sans interruption d’un fichier au suivant, comme l’exige une production de documents en cabinet d’avocat.',
      },
      {
        q: 'Puis-je vérifier les numéros avant de valider le tampon sur toutes les pièces ?',
        a: 'Oui, un aperçu affiche le premier et le dernier numéro de chaque fichier avant confirmation, ce qui permet de repérer une erreur d’ordre ou de format avant le traitement définitif.',
      },
      {
        q: 'Mes pièces, parfois confidentielles, transitent-elles par un serveur ?',
        a: 'Non, la numérotation est calculée directement dans votre navigateur : vos documents ne sont jamais transmis à un serveur, et l’outil est gratuit à l’usage.',
      },
          {
        q: 'Dans quel ordre les pièces sont-elles numérotées ?',
        a: 'Dans l’ordre de la liste, que vous réarrangez avant de tamponner : chaque pièce peut être montée ou descendue. La numérotation court ensuite sans interruption d’un fichier au suivant, comme une pagination unique du dossier. C’est l’ordre de la liste qui fait foi, pas le nom des fichiers.',
      },
      {
        q: 'Comment obtenir des numéros du type ABC-000123 ?',
        a: 'Trois réglages suffisent : le préfixe, qui identifie le lot ; le numéro de départ ; et le nombre de chiffres, qui complète avec des zéros à gauche. Un exemple se met à jour sous les champs au fur et à mesure, pour que vous voyiez exactement ce qui sera tamponné avant de lancer.',
      },
      {
        q: 'Que récupère-t-on quand on dépose plusieurs PDF ?',
        a: 'Une archive ZIP contenant un fichier numéroté par pièce d’origine, chacun sous son nom de départ. Vos fichiers d’origine ne sont pas modifiés. Un PDF protégé par mot de passe est refusé : il faut le déverrouiller d’abord.',
      },
    ],
    de: [
      {
        q: 'Wie bringt man eine fortlaufende Bates-Nummerierung auf mehreren PDF an?',
        a: 'Ordnen Sie Ihre Aktenstücke in der gewünschten Reihenfolge an, legen Sie Präfix, Stellenzahl des Zählers und einen optionalen Suffix fest und starten Sie den Stempel: Der Zähler läuft ohne Unterbruch von einer Datei zur nächsten weiter, wie es bei der Aktenvorlage in Anwaltskanzleien üblich ist.',
      },
      {
        q: 'Kann ich die Nummern prüfen, bevor der Stempel auf allen Aktenstücken angewendet wird?',
        a: 'Ja, eine Vorschau zeigt die erste und letzte Nummer jeder Datei vor der Bestätigung, sodass sich ein Reihenfolge- oder Formatfehler vor der endgültigen Verarbeitung erkennen lässt.',
      },
      {
        q: 'Werden meine teils vertraulichen Aktenstücke an einen Server übertragen?',
        a: 'Nein, die Nummerierung wird direkt in Ihrem Browser berechnet: Ihre Dokumente werden nie an einen Server gesendet, und das Werkzeug ist kostenlos nutzbar.',
      },
          {
        q: 'In welcher Reihenfolge werden die Aktenstücke nummeriert?',
        a: 'In der Reihenfolge der Liste, die Sie vor dem Stempeln umstellen: Jedes Stück lässt sich nach oben oder unten verschieben. Die Nummerierung läuft anschliessend ohne Unterbruch von einer Datei zur nächsten, wie eine durchgehende Paginierung des Dossiers. Massgebend ist die Reihenfolge der Liste, nicht der Dateiname.',
      },
      {
        q: 'Wie erhält man Nummern der Form ABC-000123?',
        a: 'Dafür genügen drei Einstellungen: das Präfix, das die Aktenreihe kennzeichnet; die Startnummer; und die Anzahl Stellen, die links mit Nullen auffüllt. Unter den Feldern aktualisiert sich laufend ein Beispiel, damit Sie vor dem Start genau sehen, was gestempelt wird.',
      },
      {
        q: 'Was erhält man, wenn man mehrere PDF ablegt?',
        a: 'Ein ZIP-Archiv mit einer nummerierten Datei je Ausgangsstück, jeweils unter ihrem ursprünglichen Namen. Ihre Originaldateien bleiben unverändert. Ein passwortgeschütztes PDF wird abgelehnt: Es muss zuerst entsperrt werden.',
      },
    ],
    it: [
      {
        q: 'Come si applica una numerazione Bates continua su più PDF?',
        a: 'Disponga i Suoi atti nell’ordine desiderato, definisca prefisso, numero di cifre del contatore e un suffisso facoltativo, quindi avvii il timbro: il contatore prosegue senza interruzioni da un file all’altro, come richiesto nella produzione di documenti presso uno studio legale.',
      },
      {
        q: 'Posso verificare i numeri prima di confermare il timbro su tutti gli atti?',
        a: 'Sì, un’anteprima mostra il primo e l’ultimo numero di ciascun file prima della conferma, il che consente di individuare un errore di ordine o di formato prima dell’elaborazione definitiva.',
      },
      {
        q: 'I Suoi atti, talvolta riservati, transitano da un server?',
        a: 'No, la numerazione viene calcolata direttamente nel Suo browser: i Suoi documenti non vengono mai inviati a un server, e lo strumento è gratuito.',
      },
          {
        q: 'In quale ordine vengono numerati gli atti?',
        a: 'Nell’ordine della lista, che riorganizza prima di timbrare: ogni atto può essere spostato in alto o in basso. La numerazione prosegue poi senza interruzione da un file al successivo, come una paginazione unica del fascicolo. Fa fede l’ordine della lista, non il nome dei file.',
      },
      {
        q: 'Come ottenere numeri del tipo ABC-000123?',
        a: 'Bastano tre impostazioni: il prefisso, che identifica la serie; il numero di partenza; e il numero di cifre, che completa con zeri a sinistra. Sotto i campi si aggiorna un esempio, così vede esattamente cosa sarà timbrato prima di avviare.',
      },
      {
        q: 'Cosa si ottiene depositando più PDF?',
        a: 'Un archivio ZIP con un file numerato per ogni atto d’origine, ciascuno con il suo nome iniziale. I Suoi file originali non vengono modificati. Un PDF protetto da password viene rifiutato: occorre prima sbloccarlo.',
      },
    ],
    en: [
      {
        q: 'How do you apply continuous Bates numbering across multiple PDFs?',
        a: 'Arrange your exhibits in the order you want, set the prefix, the counter’s fixed digit count and an optional suffix, then run the stamp: the counter continues without interruption from one file to the next, the way document production works in a law firm.',
      },
      {
        q: 'Can I check the numbers before confirming the stamp on all exhibits?',
        a: 'Yes, a preview shows the first and last number of each file before you confirm, so you can catch an ordering or format mistake before final processing.',
      },
      {
        q: 'Do your exhibits, sometimes privileged, pass through a server?',
        a: 'No, numbering is computed directly in your browser: your documents are never sent to a server, and the tool is free to use.',
      },
          {
        q: 'In what order are the exhibits numbered?',
        a: 'In the order of the list, which you rearrange before stamping: each item can be moved up or down. The numbering then runs unbroken from one file to the next, like a single pagination of the whole file. It is the list order that counts, not the file names.',
      },
      {
        q: 'How do I get numbers like ABC-000123?',
        a: 'Three settings are enough: the prefix, which identifies the batch; the starting number; and the number of digits, which pads with leading zeros. An example updates under the fields as you type, so you see exactly what will be stamped before you start.',
      },
      {
        q: 'What do you get back when you drop several PDFs?',
        a: 'A ZIP archive with one numbered file per original exhibit, each under its original name. Your source files are left untouched. A password-protected PDF is refused: it has to be unlocked first.',
      },
    ],
    es: [
      {
        q: '¿Cómo aplicar una numeración Bates continua en varios PDF?',
        a: 'Clasifique sus documentos en el orden deseado, defina el prefijo, el número de cifras del contador y un sufijo opcional, luego lance el sellado: el contador continúa sin interrupción de un archivo al siguiente, tal como exige la producción de documentos en un bufete de abogados.',
      },
      {
        q: '¿Puedo verificar los números antes de confirmar el sello en todos los documentos?',
        a: 'Sí, una vista previa muestra el primer y el último número de cada archivo antes de la confirmación, lo que permite detectar un error de orden o de formato antes del procesamiento definitivo.',
      },
      {
        q: '¿Mis documentos, a veces confidenciales, pasan por un servidor?',
        a: 'No, la numeración se calcula directamente en su navegador: sus documentos nunca se transmiten a un servidor, y la herramienta es gratuita de usar.',
      },
      {
        q: '¿En qué orden se numeran los documentos?',
        a: 'En el orden de la lista, que usted reorganiza antes de sellar: cada documento puede subirse o bajarse. La numeración continúa luego sin interrupción de un archivo al siguiente, como una paginación única del expediente. Es el orden de la lista el que prevalece, no el nombre de los archivos.',
      },
      {
        q: '¿Cómo obtener números del tipo ABC-000123?',
        a: 'Tres ajustes bastan: el prefijo, que identifica el lote; el número de partida; y el número de cifras, que completa con ceros a la izquierda. Un ejemplo se actualiza bajo los campos a medida que escribe, para que vea exactamente qué se sellará antes de lanzar.',
      },
      {
        q: '¿Qué se obtiene al depositar varios PDF?',
        a: 'Un archivo ZIP que contiene un archivo numerado por cada documento de origen, cada uno bajo su nombre inicial. Sus archivos de origen no se modifican. Un PDF protegido con contraseña se rechaza: hay que desbloquearlo primero.',
      },
    ],
    pt: [
      {
        q: 'Como aplicar uma numeração Bates contínua em vários PDF?',
        a: 'Organize os seus documentos na ordem desejada, defina o prefixo, o número de dígitos do contador e um sufixo opcional, e depois inicie a carimbagem: o contador continua sem interrupção de um arquivo para o seguinte, como exige a produção de documentos em um escritório de advocacia.',
      },
      {
        q: 'Posso conferir os números antes de confirmar o carimbo em todos os documentos?',
        a: 'Sim, uma pré-visualização mostra o primeiro e o último número de cada arquivo antes da confirmação, o que permite perceber um erro de ordem ou de formato antes do processamento definitivo.',
      },
      {
        q: 'Os meus documentos, às vezes confidenciais, passam por um servidor?',
        a: 'Não, a numeração é calculada diretamente no seu navegador: os seus documentos nunca são transmitidos a um servidor, e a ferramenta é gratuita.',
      },
      {
        q: 'Em que ordem os documentos são numerados?',
        a: 'Na ordem da lista, que você reorganiza antes de carimbar: cada documento pode subir ou descer. A numeração continua depois sem interrupção de um arquivo para o seguinte, como uma paginação única do processo. É a ordem da lista que prevalece, não o nome dos arquivos.',
      },
      {
        q: 'Como obter números do tipo ABC-000123?',
        a: 'Três ajustes bastam: o prefixo, que identifica o lote; o número inicial; e o número de dígitos, que completa com zeros à esquerda. Um exemplo é atualizado abaixo dos campos à medida que você digita, para que veja exatamente o que será carimbado antes de iniciar.',
      },
      {
        q: 'O que se obtém ao depositar vários PDF?',
        a: 'Um arquivo ZIP que contém um arquivo numerado para cada documento de origem, cada um com o nome inicial. Os seus arquivos de origem não são alterados. Um PDF protegido por senha é recusado: é preciso desbloqueá-lo primeiro.',
      },
    ],
    hi: [
      {
        q: 'कई PDF पर लगातार Bates संख्या कैसे लगाएँ?',
        a: 'अपने दस्तावेज़ मनचाहे क्रम में लगाएँ, उपसर्ग, काउंटर के अंकों की संख्या और एक वैकल्पिक प्रत्यय तय करें, फिर मोहर चलाएँ: काउंटर एक फ़ाइल से अगली तक बिना रुके चलता रहता है, जैसा वकील के दफ़्तर में दस्तावेज़ों के प्रस्तुतीकरण में अपेक्षित होता है।',
      },
      {
        q: 'क्या सभी दस्तावेज़ों पर मोहर पक्की करने से पहले मैं संख्याएँ जाँच सकता हूँ?',
        a: 'हाँ, पुष्टि से पहले एक पूर्वावलोकन हर फ़ाइल की पहली और आख़िरी संख्या दिखाता है, जिससे अंतिम प्रक्रिया से पहले क्रम या फ़ॉर्मैट की चूक पकड़ी जा सकती है।',
      },
      {
        q: 'क्या मेरे दस्तावेज़, जो कभी गोपनीय होते हैं, किसी सर्वर से होकर गुज़रते हैं?',
        a: 'नहीं, संख्या डालना सीधे आपके ब्राउज़र में निकाला जाता है: आपके दस्तावेज़ कभी किसी सर्वर को नहीं भेजे जाते, और टूल उपयोग में मुफ़्त है।',
      },
      {
        q: 'दस्तावेज़ों पर किस क्रम में संख्या डाली जाती है?',
        a: 'सूची के क्रम में, जिसे आप मोहर लगाने से पहले बदल सकते हैं: हर दस्तावेज़ ऊपर या नीचे किया जा सकता है। संख्या फिर एक फ़ाइल से अगली तक बिना रुके चलती है, जैसे पूरी फ़ाइल की एक अकेली पृष्ठ-संख्या। सूची का क्रम ही मान्य है, फ़ाइलों के नाम नहीं।',
      },
      {
        q: 'ABC-000123 जैसी संख्याएँ कैसे पाएँ?',
        a: 'तीन सेटिंग काफ़ी हैं: उपसर्ग, जो खेप की पहचान कराता है; शुरुआती संख्या; और अंकों की संख्या, जो बाईं ओर शून्य से भरती है। फ़ील्ड के नीचे एक उदाहरण साथ-साथ बदलता रहता है, ताकि आप शुरू करने से पहले ठीक वही देख सकें जो मोहर बनकर लगेगा।',
      },
      {
        q: 'कई PDF छोड़ने पर क्या मिलता है?',
        a: 'एक ZIP आर्काइव, जिसमें हर मूल दस्तावेज़ के लिए संख्या वाली एक फ़ाइल होती है, हर एक अपने शुरुआती नाम से। आपकी मूल फ़ाइलें बदली नहीं जातीं। पासवर्ड से सुरक्षित PDF ठुकरा दी जाती है: उसे पहले अनलॉक करना होगा।',
      },
    ],
    ar: [
      {
        q: 'كيف أطبّق ترقيم Bates متصلًا على عدة ملفات PDF؟',
        a: 'رتّب مستنداتك بالترتيب المطلوب، وحدّد البادئة وعدد أرقام العدّاد ولاحقة اختيارية، ثم ابدأ الختم: يتواصل العدّاد دون انقطاع من ملف إلى التالي، كما يتطلب تقديم المستندات في مكتب محاماة.',
      },
      {
        q: 'هل يمكنني التحقق من الأرقام قبل اعتماد الختم على كل المستندات؟',
        a: 'نعم، تعرض معاينة أول رقم وآخر رقم لكل ملف قبل التأكيد، مما يتيح رصد خطأ في الترتيب أو الصيغة قبل المعالجة النهائية.',
      },
      {
        q: 'هل تمر مستنداتي، وهي سرية أحيانًا، عبر خادم؟',
        a: 'لا، يُحسب الترقيم مباشرة داخل متصفحك: ولا تُرسل مستنداتك إلى أي خادم أبدًا، والأداة مجانية الاستخدام.',
      },
      {
        q: 'بأي ترتيب تُرقَّم المستندات؟',
        a: 'بترتيب القائمة، التي تعيد ترتيبها قبل الختم: فيمكن رفع كل مستند أو خفضه. ثم يجري الترقيم دون انقطاع من ملف إلى التالي، كترقيم واحد للملف. والمعتمد هو ترتيب القائمة، لا أسماء الملفات.',
      },
      {
        q: 'كيف أحصل على أرقام من نوع ABC-000123؟',
        a: 'تكفي ثلاثة ضبطات: البادئة، التي تحدد هوية الدفعة؛ ورقم البداية؛ وعدد الأرقام، الذي يكمل بأصفار على اليسار. ويتحدث مثال تحت الحقول تباعًا، لترى بالضبط ما الذي سيُختم قبل البدء.',
      },
      {
        q: 'ماذا نحصل عليه حين نُفلت عدة ملفات PDF؟',
        a: 'أرشيف ZIP يحوي ملفًا مرقَّمًا لكل مستند أصلي، كل منها باسمه الأول. ولا تُعدَّل ملفاتك الأصلية. ويُرفض ملف PDF المحمي بكلمة مرور: فيجب إزالة الحماية عنه أولًا.',
      },
    ],
    th: [
      {
        q: 'ใส่เลข Bates ต่อเนื่องบน PDF หลายไฟล์ได้อย่างไร',
        a: 'จัดลำดับเอกสารหลักฐานตามที่ต้องการ กำหนดคำนำหน้า จำนวนหลักของตัวนับ และคำต่อท้ายที่เลือกใส่ได้ แล้วเริ่มประทับ ตัวนับนับต่อเนื่องจากไฟล์หนึ่งไปอีกไฟล์หนึ่งโดยไม่ขาดตอน ตามที่การส่งมอบเอกสารในสำนักงานทนายความต้องการ',
      },
      {
        q: 'ตรวจสอบเลขก่อนยืนยันการประทับบนเอกสารหลักฐานทั้งหมดได้หรือไม่',
        a: 'ได้ ตัวอย่างแสดงเลขแรกและเลขสุดท้ายของแต่ละไฟล์ก่อนยืนยัน ซึ่งช่วยให้พบข้อผิดพลาดเรื่องลำดับหรือรูปแบบก่อนการประมวลผลขั้นสุดท้าย',
      },
      {
        q: 'เอกสารหลักฐานของฉันซึ่งบางครั้งเป็นความลับ ผ่านเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ การใส่เลขคำนวณโดยตรงในเบราว์เซอร์ของคุณ เอกสารของคุณไม่เคยถูกส่งไปยังเซิร์ฟเวอร์ และเครื่องมือฟรี',
      },
      {
        q: 'เอกสารหลักฐานถูกใส่เลขตามลำดับใด',
        a: 'ตามลำดับของรายการ ซึ่งคุณจัดเรียงใหม่ก่อนประทับ แต่ละรายการเลื่อนขึ้นหรือลงได้ จากนั้นเลขนับต่อเนื่องจากไฟล์หนึ่งไปอีกไฟล์หนึ่งโดยไม่ขาดตอน เหมือนเลขหน้าเดียวของทั้งแฟ้ม ลำดับของรายการเป็นสิ่งที่ยึดถือ ไม่ใช่ชื่อไฟล์',
      },
      {
        q: 'ได้เลขแบบ ABC-000123 ได้อย่างไร',
        a: 'ตั้งค่าสามอย่างก็พอ คือ คำนำหน้า ซึ่งระบุชุดเอกสาร เลขเริ่มต้น และจำนวนหลัก ซึ่งเติมศูนย์ทางซ้าย ตัวอย่างอัปเดตใต้ช่องตามที่คุณทำ เพื่อให้เห็นว่าจะประทับอะไรบ้างอย่างแน่ชัดก่อนเริ่ม',
      },
      {
        q: 'ได้อะไรกลับมาเมื่อวาง PDF หลายไฟล์',
        a: 'ไฟล์ ZIP ที่มีหนึ่งไฟล์ที่ใส่เลขแล้วต่อหนึ่งเอกสารหลักฐานเดิม แต่ละไฟล์ใช้ชื่อเดิม ไฟล์ต้นฉบับของคุณไม่ถูกแก้ไข PDF ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ ต้องปลดล็อกก่อน',
      },
    ],
    ja: [
      {
        q: '複数のPDFに、連続するベイツ番号を付けるには？',
        a: 'ドキュメントを希望の順序に並べ、接頭辞、カウンターの桁数、任意の接尾辞を決めて、スタンプを開始します。カウンターは、ファイルの区切りを越えて、途切れずに続きます。法律事務所での書類の提出に求められる形です。',
      },
      {
        q: 'すべてのドキュメントにスタンプを押す前に、番号を確認できますか？',
        a: 'はい。確定する前に、プレビューが、各ファイルの最初と最後の番号を示します。最終的な処理の前に、順序や書式の誤りに気づけます。',
      },
      {
        q: '機密性の高いこともある私のドキュメントは、サーバーを通りますか？',
        a: 'いいえ。番号付けは、お使いのブラウザー内で直接計算されます。ドキュメントがサーバーに送信されることは決してなく、ツールは無料です。',
      },
      {
        q: 'ドキュメントは、どの順序で番号が付きますか？',
        a: '一覧の順序です。スタンプを押す前に、一覧を並べ替えられ、各ドキュメントを上げ下げできます。番号付けは、そのあと、ファイルの区切りを越えて途切れずに続き、案件の1つの通しページ番号のようになります。優先されるのは、一覧の順序で、ファイル名ではありません。',
      },
      {
        q: 'ABC-000123のような番号を得るには？',
        a: '3つの設定で足ります。バッチを識別する接頭辞、開始番号、そして、左側をゼロで埋める桁数です。入力するにつれて、欄の下の例が更新され、開始する前に、実際に押されるものを確認できます。',
      },
      {
        q: '複数のPDFをドロップすると、何が得られますか？',
        a: '元のドキュメントごとに、番号付きのファイルが1つずつ入ったZIPファイルです。それぞれ、元の名前が付きます。元のファイルは変更されません。パスワードで保護されたPDFは、拒否されます。先にロックを解除してください。',
      },
    ],
    uk: [
      {
        q: 'Як застосувати наскрізну нумерацію Бейтса до кількох PDF?',
        a: 'Розташуйте документи в потрібному порядку, задайте префікс, кількість цифр лічильника та необовʼязковий суфікс, а потім запустіть штампування: лічильник продовжується без перерви з одного файлу на наступний, як цього вимагає подання документів в адвокатському бюро.',
      },
      {
        q: 'Чи можна перевірити номери, перш ніж підтвердити штамп на всіх документах?',
        a: 'Так, попередній перегляд показує перший і останній номер кожного файлу до підтвердження, що дає змогу помітити помилку порядку чи формату перед остаточною обробкою.',
      },
      {
        q: 'Чи мої документи, іноді конфіденційні, проходять через сервер?',
        a: 'Ні, нумерація обчислюється безпосередньо у Вашому браузері: Ваші документи ніколи не передаються на сервер, а інструмент безкоштовний у користуванні.',
      },
      {
        q: 'У якому порядку нумеруються документи?',
        a: 'У порядку списку, який Ви впорядковуєте перед штампуванням: кожен документ можна підняти чи опустити. Нумерація потім іде без перерви з одного файлу на наступний, як єдина пагінація досьє. Вирішальним є порядок списку, а не імена файлів.',
      },
      {
        q: 'Як отримати номери на кшталт ABC-000123?',
        a: 'Достатньо трьох налаштувань: префікса, що позначає пакет; початкового номера; і кількості цифр, яка доповнює нулями зліва. Приклад оновлюється під полями в міру введення, щоб Ви бачили точно, що буде поставлено, перед запуском.',
      },
      {
        q: 'Що отримуємо, коли перетягуємо кілька PDF?',
        a: 'Архів ZIP, що містить по одному пронумерованому файлу на початковий документ, кожен під своєю початковою назвою. Ваші вихідні файли не змінюються. PDF, захищений паролем, відхиляється: його треба спершу розблокувати.',
      },
    ],
    ko: [
      {
        q: '여러 PDF에 연속된 베이츠 번호를 매기려면 어떻게 하나요?',
        a: '문서를 원하는 순서로 정리하고, 접두어, 카운터의 자릿수, 선택 사항인 접미어를 정한 다음 스탬프를 시작하세요. 법률사무소의 문서 제출에서 요구하듯, 카운터는 한 파일에서 다음 파일로 끊김 없이 이어집니다.',
      },
      {
        q: '모든 문서에 스탬프를 확정하기 전에 번호를 확인할 수 있나요?',
        a: '네, 확정하기 전에 각 파일의 첫 번호와 마지막 번호를 보여 주는 미리보기가 있어, 최종 처리 전에 순서나 형식의 오류를 알아챌 수 있습니다.',
      },
      {
        q: '때로는 기밀인 제 문서가 서버를 거치나요?',
        a: '아니요, 번호 매기기는 브라우저에서 바로 계산되며 문서는 서버로 전송되지 않습니다. 도구는 무료입니다.',
      },
      {
        q: '문서는 어떤 순서로 번호가 매겨지나요?',
        a: '스탬프를 찍기 전에 정리한 목록의 순서입니다. 각 문서를 위나 아래로 옮길 수 있습니다. 이후 번호는 한 파일에서 다음 파일로 끊김 없이 이어지며, 소송 서류 전체의 하나의 페이지 번호가 됩니다. 파일 이름이 아니라 목록의 순서가 우선합니다.',
      },
      {
        q: 'ABC-000123 같은 번호는 어떻게 만드나요?',
        a: '세 가지 설정이면 충분합니다. 묶음을 구분하는 접두어, 시작 번호, 그리고 앞을 0으로 채우는 자릿수입니다. 입력란 아래에 입력하는 대로 예시가 갱신되므로, 시작하기 전에 어떤 스탬프가 찍힐지 정확히 볼 수 있습니다.',
      },
      {
        q: 'PDF 여러 개를 올리면 무엇을 받나요?',
        a: '원본 문서마다 번호가 매겨진 파일이 하나씩, 처음 이름 그대로 들어 있는 ZIP 파일입니다. 원본 파일은 변경되지 않습니다. 비밀번호로 보호된 PDF는 거부되므로 먼저 잠금을 해제해야 합니다.',
      },
    ],
    ru: [
      {
        q: 'Как применить сквозную нумерацию Бейтса к нескольким PDF?',
        a: 'Расставьте документы в нужном порядке, задайте префикс, число цифр счётчика и необязательный суффикс, а затем запустите штамп: счётчик продолжается без перерыва от одного файла к следующему, как того требует передача документов в адвокатской конторе.',
      },
      {
        q: 'Можно ли проверить номера до того, как подтвердить штамп на всех документах?',
        a: 'Да, предварительный просмотр показывает первый и последний номер каждого файла до подтверждения, что позволяет заметить ошибку порядка или формата до окончательной обработки.',
      },
      {
        q: 'Проходят ли мои документы, порой конфиденциальные, через сервер?',
        a: 'Нет, нумерация вычисляется прямо в вашем браузере: ваши документы никогда не передаются на сервер, а инструмент бесплатен в использовании.',
      },
      {
        q: 'В каком порядке нумеруются документы?',
        a: 'В порядке списка, который вы переставляете перед нанесением штампа: каждый документ можно поднять или опустить. Нумерация затем идёт без перерыва от одного файла к следующему, как единая нумерация страниц дела. Решает порядок списка, а не имена файлов.',
      },
      {
        q: 'Как получить номера вида ABC-000123?',
        a: 'Достаточно трёх настроек: префикс, обозначающий партию; начальный номер; и число цифр, дополняющее нулями слева. Пример под полями обновляется по ходу ввода, чтобы вы видели, что именно будет проставлено, до запуска.',
      },
      {
        q: 'Что получаешь, когда загружаешь несколько PDF?',
        a: 'ZIP-архив с одним пронумерованным файлом на каждый исходный документ, каждый под своим исходным именем. Ваши исходные файлы не изменяются. PDF, защищённый паролем, отклоняется: сначала его нужно разблокировать.',
      },
    ],
    zh: [
      {
        q: '如何在多个 PDF 上应用连续的 Bates 编号？',
        a: '把您的证据材料按想要的顺序排好，设定前缀、计数的位数和可选的后缀，然后开始加盖：计数在文件与文件之间不间断地延续，正如律师事务所提交文件时所要求的那样。',
      },
      {
        q: '在对所有材料确认盖章之前，我可以先核对编号吗？',
        a: '可以，在确认之前，预览会显示每个文件的第一个和最后一个编号，这样就能在最终处理之前，发现顺序或格式上的错误。',
      },
      {
        q: '我的证据材料，有时是保密的，会经过服务器吗？',
        a: '不会，编号直接在您的浏览器中计算：您的文档绝不会被传输到服务器，而且这个工具使用免费。',
      },
      {
        q: '证据材料按什么顺序编号？',
        a: '按列表的顺序，您可以在盖章之前重新排列：每份材料都可以上移或下移。之后编号会在文件与文件之间不间断地延续，如同案卷的统一页码。具有权威性的是列表的顺序，而不是文件名。',
      },
      {
        q: '如何得到形如 ABC-000123 的编号？',
        a: '三项设置就够了：前缀，用来标识这一批文件；起始编号；以及位数，它会在左边用零补足。输入框下方的一个示例会随着您的设置而更新，让您在开始之前，确切地看到将要盖上的内容。',
      },
      {
        q: '放入多个 PDF 时，会得到什么？',
        a: '一个 ZIP 压缩包，其中每份原始材料对应一个编号后的文件，每个文件仍使用其起始的名称。您的原始文件不会被修改。受密码保护的 PDF 会被拒绝：需要先解除密码。',
      },
    ],
    pl: [
      {
        q: 'Jak zastosować ciągłą numerację Bates w kilku plikach PDF?',
        a: 'Uporządkuj swoje dokumenty w żądanej kolejności, ustaw prefiks, liczbę cyfr licznika i opcjonalny sufiks, a następnie rozpocznij stemplowanie: licznik biegnie bez przerwy z jednego pliku do następnego, tak jak wymaga tego przygotowanie dokumentów w kancelarii prawnej.',
      },
      {
        q: 'Czy mogę sprawdzić numery przed zatwierdzeniem stempla we wszystkich dokumentach?',
        a: 'Tak, podgląd pokazuje pierwszy i ostatni numer każdego pliku przed zatwierdzeniem, co pozwala zauważyć błąd kolejności lub formatu przed ostatecznym przetworzeniem.',
      },
      {
        q: 'Czy moje dokumenty, czasem poufne, przechodzą przez serwer?',
        a: 'Nie, numeracja jest obliczana bezpośrednio w Twojej przeglądarce: Twoje dokumenty nigdy nie są przekazywane na serwer, a narzędzie jest darmowe.',
      },
      {
        q: 'W jakiej kolejności numerowane są dokumenty?',
        a: 'W kolejności listy, którą porządkujesz przed stemplowaniem: każdy dokument może być przesunięty w górę lub w dół. Numeracja biegnie potem bez przerwy z jednego pliku do następnego, jak jedna paginacja całej sprawy. To kolejność listy decyduje, a nie nazwa plików.',
      },
      {
        q: 'Jak uzyskać numery typu ABC-000123?',
        a: 'Wystarczą trzy ustawienia: prefiks, identyfikujący partię; numer początkowy; oraz liczba cyfr, uzupełniana zerami z lewej strony. Przykład aktualizuje się pod polami w miarę wpisywania, abyś dokładnie widział, co zostanie ostemplowane przed rozpoczęciem.',
      },
      {
        q: 'Co się uzyskuje po umieszczeniu kilku plików PDF?',
        a: 'Plik ZIP zawierający ponumerowany plik dla każdego dokumentu źródłowego, każdy z pierwotną nazwą. Twoje pliki źródłowe nie są zmieniane. Plik PDF zabezpieczony hasłem jest odrzucany: trzeba go najpierw odblokować.',
      },
    ],
    tr: [
      {
        q: 'Birden çok PDF’e sürekli bir Bates numaralandırması nasıl uygulanır?',
        a: 'Belgelerinizi istediğiniz sırayla düzenleyin, ön eki, sayacın basamak sayısını ve isteğe bağlı bir son eki belirleyin, ardından damgalamayı başlatın: sayaç, bir avukatlık bürosundaki belge üretiminin gerektirdiği gibi, bir dosyadan diğerine kesintisiz devam eder.',
      },
      {
        q: 'Tüm belgelerde damgayı onaylamadan önce numaraları kontrol edebilir miyim?',
        a: 'Evet, bir önizleme, onaylamadan önce her dosyanın ilk ve son numarasını gösterir, bu da nihai işlemeden önce bir sıra veya biçim hatasını fark etmenizi sağlar.',
      },
      {
        q: 'Bazen gizli olan belgelerim bir sunucudan mı geçiyor?',
        a: 'Hayır, numaralandırma doğrudan tarayıcınızda hesaplanır: belgeleriniz hiçbir zaman bir sunucuya iletilmez, ve araç ücretsizdir.',
      },
      {
        q: 'Belgeler hangi sırayla numaralandırılır?',
        a: 'Damgalamadan önce yeniden düzenlediğiniz liste sırasına göre: her belge yukarı veya aşağı taşınabilir. Numaralandırma daha sonra, işlemin tek bir sayfalandırması gibi, bir dosyadan diğerine kesintisiz devam eder. Belirleyici olan dosyaların adı değil, liste sırasıdır.',
      },
      {
        q: 'ABC-000123 türünde numaralar nasıl elde edilir?',
        a: 'Üç ayar yeterlidir: grubu tanımlayan ön ek; başlangıç numarası; ve solda sıfırlarla tamamlanan basamak sayısı. Tam olarak neyin damgalanacağını başlamadan önce görmeniz için, siz yazarken alanların altında bir örnek güncellenir.',
      },
      {
        q: 'Birden çok PDF bırakıldığında ne elde edilir?',
        a: 'Her kaynak belge için, orijinal adıyla numaralandırılmış bir dosya içeren bir ZIP dosyası. Kaynak dosyalarınız değiştirilmez. Parola korumalı bir PDF reddedilir: önce kilidinin açılması gerekir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menerapkan penomoran Bates berkelanjutan pada beberapa PDF?',
        a: 'Susun berkas Anda dalam urutan yang diinginkan, tentukan awalan, jumlah digit penghitung, dan akhiran opsional, lalu jalankan stempel: penghitung berlanjut tanpa jeda dari satu berkas ke berkas berikutnya, seperti yang disyaratkan dalam produksi dokumen di kantor pengacara.',
      },
      {
        q: 'Bisakah saya memeriksa nomor sebelum mengonfirmasi stempel pada semua berkas?',
        a: 'Bisa, pratinjau menampilkan nomor pertama dan terakhir setiap berkas sebelum konfirmasi, yang memungkinkan Anda mengenali kesalahan urutan atau format sebelum pemrosesan akhir.',
      },
      {
        q: 'Berkas saya, yang terkadang rahasia, apakah melewati server?',
        a: 'Tidak, penomoran dihitung langsung di peramban Anda: dokumen Anda tidak pernah dikirim ke server, dan alat ini gratis digunakan.',
      },
      {
        q: 'Dalam urutan apa berkas diberi nomor?',
        a: 'Sesuai urutan daftar, yang Anda susun ulang sebelum menstempel: setiap berkas dapat dinaikkan atau diturunkan. Penomoran kemudian berjalan tanpa jeda dari satu berkas ke berkas berikutnya, seperti penomoran halaman tunggal untuk seluruh berkas. Urutan daftarlah yang menentukan, bukan nama berkas.',
      },
      {
        q: 'Bagaimana cara mendapatkan nomor seperti ABC-000123?',
        a: 'Tiga pengaturan sudah cukup: awalan, yang mengidentifikasi kelompok; nomor awal; dan jumlah digit, yang dilengkapi dengan nol di depan. Contoh diperbarui di bawah kolom seiring pengisian, sehingga Anda melihat persis apa yang akan distempel sebelum memulai.',
      },
      {
        q: 'Apa yang didapat ketika saya mengunggah beberapa PDF?',
        a: 'Satu arsip ZIP berisi satu berkas bernomor per berkas asal, masing-masing dengan nama awalnya. Berkas asli Anda tidak diubah. PDF yang dilindungi kata sandi ditolak: buka kuncinya terlebih dahulu.',
      },
    ],
    nl: [
      {
        q: 'Hoe pas ik een doorlopende Bates-nummering toe op meerdere PDF’s?',
        a: 'Orden uw documenten in de gewenste volgorde, stel het voorvoegsel in, het aantal cijfers van de teller en een optioneel achtervoegsel, en start daarna het stempelen: de teller loopt zonder onderbreking door van het ene bestand naar het volgende, zoals vereist bij de productie van documenten in een advocatenkantoor.',
      },
      {
        q: 'Kan ik de nummers controleren voordat ik het stempelen op alle documenten bevestig?',
        a: 'Ja, een voorvertoning toont het eerste en het laatste nummer van elk bestand vóór de bevestiging, waardoor u een fout in de volgorde of het formaat kunt opmerken vóór de definitieve verwerking.',
      },
      {
        q: 'Gaan mijn documenten, soms vertrouwelijk, via een server?',
        a: 'Nee, de nummering wordt rechtstreeks in uw browser berekend: uw documenten worden nooit naar een server verzonden, en de tool is gratis.',
      },
      {
        q: 'In welke volgorde worden de documenten genummerd?',
        a: 'In de volgorde van de lijst, die u vóór het stempelen kunt herschikken: elk document kan omhoog of omlaag worden verplaatst. De nummering loopt daarna zonder onderbreking door van het ene bestand naar het volgende, als één doorlopende paginering van het dossier. Het is de volgorde van de lijst die telt, niet de bestandsnaam.',
      },
      {
        q: 'Hoe krijg ik nummers zoals ABC-000123?',
        a: 'Drie instellingen volstaan: het voorvoegsel, dat de partij identificeert; het beginnummer; en het aantal cijfers, dat met voorloopnullen wordt aangevuld. Een voorbeeld wordt onder de velden bijgewerkt terwijl u typt, zodat u precies ziet wat er zal worden gestempeld voordat u begint.',
      },
      {
        q: 'Wat krijgt u als u meerdere PDF’s plaatst?',
        a: 'Een ZIP-bestand met voor elk brondocument een genummerd bestand, elk met de oorspronkelijke naam. Uw bronbestanden worden niet gewijzigd. Een met wachtwoord beveiligde PDF wordt geweigerd: u moet die eerst ontgrendelen.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để áp dụng đánh số Bates liên tục trên nhiều PDF?',
        a: 'Sắp xếp các tài liệu của bạn theo thứ tự mong muốn, thiết lập tiền tố, số chữ số của bộ đếm và một hậu tố tùy chọn, rồi bắt đầu đóng dấu số: bộ đếm tiếp tục không bị gián đoạn từ tệp này sang tệp khác, đúng như yêu cầu khi sản xuất tài liệu tại một văn phòng luật sư.',
      },
      {
        q: 'Tôi có thể kiểm tra các số trước khi xác nhận đóng dấu lên tất cả tài liệu không?',
        a: 'Có, một bản xem trước hiển thị số đầu tiên và số cuối cùng của mỗi tệp trước khi xác nhận, giúp bạn phát hiện lỗi thứ tự hoặc định dạng trước khi xử lý chính thức.',
      },
      {
        q: 'Các tài liệu của tôi, đôi khi mang tính bảo mật, có đi qua máy chủ nào không?',
        a: 'Không, việc đánh số được tính toán trực tiếp trong trình duyệt của bạn: tài liệu của bạn không bao giờ được truyền đến máy chủ nào, và công cụ này miễn phí sử dụng.',
      },
      {
        q: 'Các tài liệu được đánh số theo thứ tự nào?',
        a: 'Theo thứ tự trong danh sách, mà bạn sắp xếp lại trước khi đóng dấu số: mỗi tài liệu có thể được đưa lên hoặc xuống. Việc đánh số sau đó chạy liên tục không gián đoạn từ tệp này sang tệp khác, như một cách đánh số trang duy nhất cho toàn bộ hồ sơ. Thứ tự trong danh sách mới là điều có giá trị, chứ không phải tên tệp.',
      },
      {
        q: 'Làm thế nào để có được các số dạng ABC-000123?',
        a: 'Chỉ cần ba thiết lập: tiền tố, dùng để nhận diện lô tài liệu; số bắt đầu; và số chữ số, dùng để điền thêm số 0 ở phía trước. Một ví dụ minh họa được cập nhật bên dưới các ô nhập ngay khi bạn gõ, để bạn thấy chính xác những gì sẽ được đóng dấu trước khi bắt đầu.',
      },
      {
        q: 'Bạn nhận được gì khi thả vào nhiều tệp PDF?',
        a: 'Một tệp lưu trữ ZIP chứa một tệp đã đánh số cho mỗi tài liệu gốc, mỗi tệp giữ nguyên tên ban đầu. Các tệp gốc của bạn không bị thay đổi. Một PDF được bảo vệ bằng mật khẩu sẽ bị từ chối: bạn cần mở khóa trước.',
      },
    ],
  },
  signer: {
    fr: [
      {
        q: 'Comment signer un PDF sans l’imprimer ni le scanner ?',
        a: 'Dessinez votre signature à l’écran avec la souris, le doigt ou un stylet, tapez votre nom, ou importez l’image d’une signature scannée (dans « Comment obtenir votre signature »), puis positionnez-la à l’endroit voulu sur la page. Le fichier signé est généré directement, sans passer par l’impression et le scanner.',
      },
      {
        q: 'Cette signature a-t-elle la même valeur légale qu’une signature électronique qualifiée ?',
        a: 'Non. Il s’agit d’une signature manuscrite dessinée à l’écran et intégrée à l’image du document, pas d’une signature électronique qualifiée au sens de la SCSE en Suisse ou du règlement eIDAS en Europe, qui repose sur un certificat délivré par un prestataire reconnu. Pour un acte exigeant une signature qualifiée, cet outil ne suffit pas.',
      },
      {
        q: 'Le document signé est-il envoyé sur un serveur ?',
        a: 'Non, la signature est intégrée au fichier directement dans votre navigateur, sans transmission à un serveur externe, et l’outil est gratuit.',
      },
          {
        q: 'Cet outil peut-il apposer ma signature sur toutes les pages du document en une seule fois ?',
        a: 'Oui. Dans « Où signer », « Toutes les pages » pose la même signature, à la même position, sur chaque page — le paraphe d’un contrat — et « Pages choisies » la limite aux pages indiquées. La case « Ajouter la date » inscrit la date du jour en petit sous la signature.',
      },
      {
        q: 'Quelle est la différence entre cet outil et « Signer avec un certificat » ?',
        a: 'Ici, votre signature dessinée est intégrée comme une simple image sur la page, sans valeur cryptographique. « Signer avec un certificat » reprend le même geste de dessin mais le place dans une signature PAdES calculée à partir de votre certificat .p12/.pfx — une signature électronique avancée et vérifiable, pas seulement une image.',
      },
      {
        q: 'Le fond crème du canevas où je dessine se retrouve-t-il dans le PDF final ?',
        a: 'Non, seul le tracé de votre signature est conservé : l’image est rognée à son contour et reconstruite avec un fond entièrement transparent avant d’être posée sur la page.',
      },
    ],
    de: [
      {
        q: 'Wie unterschreibt man ein PDF, ohne es auszudrucken oder einzuscannen?',
        a: 'Zeichnen Sie Ihre Unterschrift am Bildschirm mit Maus, Finger oder Stift, geben Sie Ihren Namen ein oder importieren Sie das Bild einer gescannten Unterschrift (unter «Wie möchten Sie Ihre Unterschrift erstellen»), und platzieren Sie sie an der gewünschten Stelle der Seite. Die unterschriebene Datei entsteht direkt, ohne Drucken und Scannen.',
      },
      {
        q: 'Hat diese Unterschrift denselben rechtlichen Wert wie eine qualifizierte elektronische Signatur?',
        a: 'Nein. Es handelt sich um eine handschriftliche, am Bildschirm gezeichnete Unterschrift, die in das Dokumentbild eingefügt wird — nicht um eine qualifizierte elektronische Signatur im Sinne des Schweizer ZertES oder der europäischen eIDAS-Verordnung, die auf einem Zertifikat eines anerkannten Anbieters beruht. Für Vorgänge, die eine qualifizierte Signatur erfordern, genügt dieses Werkzeug nicht.',
      },
      {
        q: 'Wird das unterschriebene Dokument an einen Server gesendet?',
        a: 'Nein, die Unterschrift wird direkt in Ihrem Browser in die Datei eingefügt, ohne Übertragung an einen externen Server, und das Werkzeug ist kostenlos.',
      },
          {
        q: 'Kann dieses Werkzeug meine Unterschrift auf allen Seiten des Dokuments gleichzeitig anbringen?',
        a: 'Ja. Unter «Wo signieren» setzt «Alle Seiten» dieselbe Unterschrift an derselben Stelle auf jede Seite — das Visum eines Vertrags —, und «Gewählte Seiten» beschränkt sie auf die angegebenen Seiten. Das Feld «Datum hinzufügen» schreibt das heutige Datum klein unter die Unterschrift.',
      },
      {
        q: 'Was unterscheidet dieses Werkzeug von „Mit Zertifikat signieren“?',
        a: 'Hier wird Ihre gezeichnete Unterschrift als einfaches Bild in die Seite eingefügt, ohne kryptografischen Wert. „Mit Zertifikat signieren“ verwendet dieselbe Zeichnung, bettet sie aber in eine PAdES-Signatur ein, die aus Ihrem .p12/.pfx-Zertifikat berechnet wird — eine fortgeschrittene, überprüfbare elektronische Signatur, nicht nur ein Bild.',
      },
      {
        q: 'Erscheint der cremefarbene Hintergrund der Zeichenfläche im fertigen PDF?',
        a: 'Nein, es bleibt nur der Strich Ihrer Unterschrift erhalten: Das Bild wird auf seine Kontur zugeschnitten und mit vollständig transparentem Hintergrund neu aufgebaut, bevor es auf die Seite gesetzt wird.',
      },
    ],
    it: [
      {
        q: 'Come si firma un PDF senza stamparlo né scansionarlo?',
        a: 'Disegni la Sua firma sullo schermo con il mouse, il dito o una penna, digiti il Suo nome oppure importi l’immagine di una firma scansionata (in «Come vuole ottenere la Sua firma»), poi la posizioni nel punto voluto della pagina. Il file firmato viene generato direttamente, senza stampare né scansionare.',
      },
      {
        q: 'Questa firma ha lo stesso valore legale di una firma elettronica qualificata?',
        a: 'No. Si tratta di una firma autografa disegnata a schermo e inserita nell’immagine del documento, non di una firma elettronica qualificata ai sensi della legge svizzera FiEle o del regolamento europeo eIDAS, che si basa su un certificato rilasciato da un prestatore riconosciuto. Per un atto che richiede una firma qualificata, questo strumento non è sufficiente.',
      },
      {
        q: 'Il documento firmato viene inviato a un server?',
        a: 'No, la firma viene integrata nel file direttamente nel Suo browser, senza trasmissione a un server esterno, e lo strumento è gratuito.',
      },
          {
        q: 'Questo strumento può apporre la mia firma su tutte le pagine del documento in un’unica volta?',
        a: 'Sì. In «Dove firmare», «Tutte le pagine» pone la stessa firma, nella stessa posizione, su ogni pagina — la sigla di un contratto — e «Pagine scelte» la limita alle pagine indicate. La casella «Aggiungere la data» scrive in piccolo la data del giorno sotto la firma.',
      },
      {
        q: 'Qual è la differenza tra questo strumento e «Firmare con un certificato»?',
        a: 'Qui la Sua firma disegnata viene inserita come una semplice immagine sulla pagina, senza valore crittografico. «Firmare con un certificato» riprende lo stesso gesto di disegno ma lo colloca in una firma PAdES calcolata a partire dal Suo certificato .p12/.pfx — una firma elettronica avanzata e verificabile, non solo un’immagine.',
      },
      {
        q: 'Lo sfondo color crema del riquadro dove disegno la firma compare nel PDF finale?',
        a: 'No, viene conservato solo il tratto della Sua firma: l’immagine viene ritagliata sul suo contorno e ricostruita con uno sfondo interamente trasparente prima di essere collocata sulla pagina.',
      },
    ],
    en: [
      {
        q: 'How do you sign a PDF without printing or scanning it?',
        a: 'Draw your signature on screen with a mouse, a finger or a stylus, type your name, or import the image of a scanned signature (under “How to get your signature”), then place it where you want on the page. The signed file is produced directly, without printing or scanning.',
      },
      {
        q: 'Does this signature carry the same legal weight as a qualified electronic signature?',
        a: 'No. This is a handwritten signature drawn on screen and embedded into the document’s image, not a qualified electronic signature under Switzerland’s ZertES or the EU’s eIDAS regulation, which rely on a certificate issued by a recognized provider. For a transaction that requires a qualified signature, this tool is not sufficient.',
      },
      {
        q: 'Is the signed document sent to a server?',
        a: 'No, the signature is embedded into the file directly in your browser, with no upload to an external server, and the tool is free.',
      },
          {
        q: 'Can this tool place my signature on every page of the document at once?',
        a: 'Yes. Under “Where to sign”, “All pages” places the same signature in the same position on every page — the initials on each page of a contract — and “Chosen pages” limits it to the pages you list. The “Add the date” box writes today’s date in small type under the signature.',
      },
      {
        q: 'What’s the difference between this tool and “Sign with a certificate”?',
        a: 'Here, your drawn signature is embedded as a plain image on the page, with no cryptographic value. “Sign with a certificate” uses the same drawing gesture but places it inside a PAdES signature computed from your .p12/.pfx certificate — an advanced, verifiable electronic signature, not just an image.',
      },
      {
        q: 'Does the cream-colored background of the drawing canvas end up in the final PDF?',
        a: 'No, only the stroke of your signature is kept: the image is cropped to its outline and rebuilt with a fully transparent background before being placed on the page.',
      },
    ],
    es: [
      {
        q: '¿Cómo firmar un PDF sin imprimirlo ni escanearlo?',
        a: 'Dibuje su firma en la pantalla con el ratón, el dedo o un lápiz, escriba su nombre o importe la imagen de una firma escaneada (en «Cómo desea obtener su firma»), y colóquela donde quiera en la página. El archivo firmado se genera directamente, sin imprimir ni escanear.',
      },
      {
        q: '¿Esta firma tiene el mismo valor legal que una firma electrónica cualificada?',
        a: 'No. Se trata de una firma manuscrita dibujada en pantalla e integrada en la imagen del documento, no de una firma electrónica cualificada en el sentido de la ZertES suiza o del reglamento eIDAS europeo, que se basa en un certificado expedido por un prestador reconocido. Para un acto que exige una firma cualificada, esta herramienta no es suficiente.',
      },
      {
        q: '¿Se envía el documento firmado a un servidor?',
        a: 'No, la firma se integra en el archivo directamente en su navegador, sin transmisión a un servidor externo, y la herramienta es gratuita.',
      },
      {
        q: '¿Puede esta herramienta colocar mi firma en todas las páginas del documento a la vez?',
        a: 'Sí. En «Dónde firmar», «Todas las páginas» coloca la misma firma, en la misma posición, en cada página —la rúbrica de un contrato— y «Páginas elegidas» la limita a las páginas indicadas. La casilla «Añadir la fecha» escribe en pequeño la fecha del día bajo la firma.',
      },
      {
        q: '¿Cuál es la diferencia entre esta herramienta y «Firmar con certificado»?',
        a: 'Aquí, su firma dibujada se integra como una simple imagen sobre la página, sin valor criptográfico. «Firmar con certificado» retoma el mismo gesto de dibujo pero lo coloca en una firma PAdES calculada a partir de su certificado .p12/.pfx — una firma electrónica avanzada y verificable, no solo una imagen.',
      },
      {
        q: '¿El fondo color crema del lienzo donde dibujo se conserva en el PDF final?',
        a: 'No, solo se conserva el trazo de su firma: la imagen se recorta a su contorno y se reconstruye con un fondo totalmente transparente antes de colocarse en la página.',
      },
    ],
    pt: [
      {
        q: 'Como assinar um PDF sem imprimir nem digitalizar?',
        a: 'Desenhe a sua assinatura na tela com o mouse, o dedo ou uma caneta, digite o seu nome ou importe a imagem de uma assinatura digitalizada (em «Como deseja obter a sua assinatura»), e posicione-a onde quiser na página. O arquivo assinado é gerado diretamente, sem imprimir nem digitalizar.',
      },
      {
        q: 'Esta assinatura tem o mesmo valor legal que uma assinatura eletrônica qualificada?',
        a: 'Não. Trata-se de uma assinatura manuscrita desenhada na tela e integrada à imagem do documento, não de uma assinatura eletrônica qualificada no sentido da ZertES suíça ou do regulamento europeu eIDAS, que se baseia em um certificado emitido por um prestador reconhecido. Para um ato que exige uma assinatura qualificada, esta ferramenta não basta.',
      },
      {
        q: 'O documento assinado é enviado a um servidor?',
        a: 'Não, a assinatura é integrada ao arquivo diretamente no seu navegador, sem transmissão a um servidor externo, e a ferramenta é gratuita.',
      },
      {
        q: 'Esta ferramenta consegue colocar a minha assinatura em todas as páginas do documento de uma vez?',
        a: 'Sim. Em «Onde assinar», «Todas as páginas» coloca a mesma assinatura, na mesma posição, em cada página — a rubrica de um contrato — e «Páginas escolhidas» a limita às páginas indicadas. A caixa «Adicionar a data» escreve em pequeno a data do dia abaixo da assinatura.',
      },
      {
        q: 'Qual a diferença entre esta ferramenta e «Assinar com certificado»?',
        a: 'Aqui, a sua assinatura desenhada é integrada como uma simples imagem sobre a página, sem valor criptográfico. «Assinar com certificado» retoma o mesmo gesto de desenho, mas o coloca em uma assinatura PAdES calculada a partir do seu certificado .p12/.pfx — uma assinatura eletrônica avançada e verificável, não apenas uma imagem.',
      },
      {
        q: 'O fundo creme da tela onde desenho é mantido no PDF final?',
        a: 'Não, só o traço da sua assinatura é mantido: a imagem é recortada no contorno dele e reconstruída com um fundo totalmente transparente antes de ser colocada na página.',
      },
    ],
    hi: [
      {
        q: 'PDF पर बिना प्रिंट या स्कैन किए हस्ताक्षर कैसे करें?',
        a: 'माउस, उँगली या स्टाइलस से स्क्रीन पर अपना हस्ताक्षर बनाएँ, अपना नाम लिखें, या स्कैन किए हस्ताक्षर की इमेज आयात करें (“अपना हस्ताक्षर कैसे पाएँ” में), फिर उसे पृष्ठ पर मनचाही जगह रखें। हस्ताक्षर की हुई फ़ाइल सीधे बनती है, प्रिंट और स्कैनर से गुज़रे बिना।',
      },
      {
        q: 'क्या इस हस्ताक्षर का वही क़ानूनी महत्व है जो योग्य इलेक्ट्रॉनिक हस्ताक्षर का होता है?',
        a: 'नहीं। यह स्क्रीन पर बनाया गया हाथ का हस्ताक्षर है जो दस्तावेज़ की इमेज में जोड़ा जाता है, स्विट्ज़रलैंड में SCSE या यूरोप में eIDAS विनियम के अर्थ में योग्य इलेक्ट्रॉनिक हस्ताक्षर नहीं, जो किसी मान्यता प्राप्त प्रदाता के जारी किए प्रमाणपत्र पर टिका होता है। जिस कार्य के लिए योग्य हस्ताक्षर चाहिए, उसके लिए यह टूल काफ़ी नहीं।',
      },
      {
        q: 'क्या हस्ताक्षर किया दस्तावेज़ किसी सर्वर को भेजा जाता है?',
        a: 'नहीं, हस्ताक्षर सीधे आपके ब्राउज़र में फ़ाइल में जोड़ा जाता है, किसी बाहरी सर्वर को भेजे बिना, और टूल मुफ़्त है।',
      },
      {
        q: 'क्या यह टूल मेरा हस्ताक्षर दस्तावेज़ के सभी पृष्ठों पर एक बार में लगा सकता है?',
        a: 'हाँ। “कहाँ हस्ताक्षर करें” में “सभी पृष्ठ” हर पृष्ठ पर, उसी स्थान पर, वही हस्ताक्षर रखता है — अनुबंध के हर पन्ने पर लगने वाले संक्षिप्त हस्ताक्षर की तरह — और “चुने हुए पृष्ठ” उसे बताए गए पृष्ठों तक सीमित करता है। “तारीख़ जोड़ें” का निशान आज की तारीख़ हस्ताक्षर के नीचे छोटे अक्षरों में लिख देता है।',
      },
      {
        q: 'इस टूल और “प्रमाणपत्र से हस्ताक्षर करें” में क्या फ़र्क़ है?',
        a: 'यहाँ आपका बनाया हस्ताक्षर पृष्ठ पर एक सादी इमेज की तरह जुड़ता है, बिना किसी क्रिप्टोग्राफ़िक मूल्य के। “प्रमाणपत्र से हस्ताक्षर करें” उसी चित्र बनाने के काम को लेकर उसे आपके .p12/.pfx प्रमाणपत्र से निकाले गए PAdES हस्ताक्षर में रखता है — एक उन्नत और सत्यापन-योग्य इलेक्ट्रॉनिक हस्ताक्षर, सिर्फ़ इमेज नहीं।',
      },
      {
        q: 'क्या जिस कैनवस पर मैं बनाता हूँ उसकी क्रीम पृष्ठभूमि अंतिम PDF में आ जाती है?',
        a: 'नहीं, सिर्फ़ आपके हस्ताक्षर की लकीर रखी जाती है: इमेज को उसकी रूपरेखा तक काटा जाता है और पृष्ठ पर रखे जाने से पहले पूरी तरह पारदर्शी पृष्ठभूमि के साथ दोबारा बनाया जाता है।',
      },
    ],
    ar: [
      {
        q: 'كيف أوقّع ملف PDF دون طباعته ولا مسحه ضوئيًا؟',
        a: 'ارسم توقيعك على الشاشة بالفأرة أو بالإصبع أو بالقلم، أو اكتب اسمك، أو استورد صورة توقيع ممسوح ضوئيًا (في «كيف تحصل على توقيعك»)، ثم ضعه في الموضع المطلوب على الصفحة. ويُنشأ الملف الموقَّع مباشرة، دون المرور بالطباعة والمسح الضوئي.',
      },
      {
        q: 'هل لهذا التوقيع القيمة القانونية نفسها لتوقيع إلكتروني مؤهَّل؟',
        a: 'لا. إنه توقيع بخط اليد مرسوم على الشاشة ومدمج في صورة المستند، لا توقيع إلكتروني مؤهَّل بمفهوم قانون التوقيع الإلكتروني في سويسرا (SCSE) أو لائحة eIDAS في أوروبا، الذي يقوم على شهادة تصدرها جهة معترف بها. ولعمل يشترط توقيعًا مؤهَّلًا، لا تكفي هذه الأداة.',
      },
      {
        q: 'هل يُرسل المستند الموقَّع إلى خادم؟',
        a: 'لا، يُدمج التوقيع في الملف مباشرة داخل متصفحك، دون إرسال إلى خادم خارجي، والأداة مجانية.',
      },
      {
        q: 'هل تستطيع هذه الأداة وضع توقيعي على كل صفحات المستند دفعة واحدة؟',
        a: 'نعم. ففي «أين توقّع»، يضع «كل الصفحات» التوقيع نفسه، في الموضع نفسه، على كل صفحة — وهو التوقيع المختصر لعقد — ويحصره «صفحات مختارة» في الصفحات المحددة. وتكتب الخانة «إضافة التاريخ» تاريخ اليوم بحروف صغيرة تحت التوقيع.',
      },
      {
        q: 'ما الفرق بين هذه الأداة و«التوقيع بشهادة»؟',
        a: 'هنا، يُدمج توقيعك المرسوم كصورة بسيطة على الصفحة، دون قيمة تشفيرية. أما «التوقيع بشهادة» فيستعيد حركة الرسم نفسها لكنه يضعها في توقيع PAdES يُحسب انطلاقًا من شهادتك .p12/.pfx — توقيع إلكتروني متقدم وقابل للتحقق، لا مجرد صورة.',
      },
      {
        q: 'هل تنتقل الخلفية الكريمية للوحة التي أرسم عليها إلى ملف PDF النهائي؟',
        a: 'لا، لا يُحتفظ إلا بخط توقيعك: تُقتصّ الصورة على حدودها وتُعاد بناؤها بخلفية شفافة تمامًا قبل وضعها على الصفحة.',
      },
    ],
    th: [
      {
        q: 'ลงนามใน PDF โดยไม่ต้องพิมพ์หรือสแกนได้อย่างไร',
        a: 'วาดลายเซ็นบนหน้าจอด้วยเมาส์ นิ้ว หรือปากกาสไตลัส พิมพ์ชื่อของคุณ หรือนำเข้ารูปภาพของลายเซ็นที่สแกน (ใน “วิธีสร้างลายเซ็นของคุณ”) แล้ววางตำแหน่งที่ต้องการบนหน้า ไฟล์ที่ลงนามถูกสร้างโดยตรง โดยไม่ต้องผ่านการพิมพ์และเครื่องสแกน',
      },
      {
        q: 'ลายเซ็นนี้มีผลทางกฎหมายเท่าลายมือชื่ออิเล็กทรอนิกส์ที่ผ่านการรับรองหรือไม่',
        a: 'ไม่ เป็นลายเซ็นเขียนด้วยมือที่วาดบนหน้าจอและฝังในภาพของเอกสาร ไม่ใช่ลายมือชื่ออิเล็กทรอนิกส์ที่ผ่านการรับรองตาม ZertES ในสวิตเซอร์แลนด์หรือข้อบังคับ eIDAS ในยุโรป ซึ่งอาศัยใบรับรองที่ออกโดยผู้ให้บริการที่ได้รับการยอมรับ สำหรับนิติกรรมที่ต้องใช้ลายมือชื่อที่ผ่านการรับรอง เครื่องมือนี้ไม่เพียงพอ',
      },
      {
        q: 'เอกสารที่ลงนามถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ ลายเซ็นถูกฝังลงในไฟล์โดยตรงในเบราว์เซอร์ของคุณ โดยไม่ส่งไปยังเซิร์ฟเวอร์ภายนอก และเครื่องมือฟรี',
      },
      {
        q: 'เครื่องมือนี้ประทับลายเซ็นของฉันบนทุกหน้าของเอกสารในครั้งเดียวได้หรือไม่',
        a: 'ได้ ใน “ลงนามที่ไหน” “ทุกหน้า” วางลายเซ็นเดียวกันที่ตำแหน่งเดียวกันบนทุกหน้า คือลายเซ็นย่อของสัญญา และ “หน้าที่เลือก” จำกัดเฉพาะหน้าที่ระบุ ช่อง “เพิ่มวันที่” เขียนวันที่ปัจจุบันตัวเล็กใต้ลายเซ็น',
      },
      {
        q: 'เครื่องมือนี้ต่างจาก “ลงนามด้วยใบรับรอง” อย่างไร',
        a: 'ที่นี่ลายเซ็นที่วาดของคุณถูกฝังเป็นเพียงรูปภาพบนหน้า โดยไม่มีคุณค่าทางการเข้ารหัสลับ “ลงนามด้วยใบรับรอง” ใช้การวาดแบบเดียวกันแต่ใส่ไว้ในลายมือชื่อ PAdES ที่คำนวณจากใบรับรอง .p12/.pfx ของคุณ ซึ่งเป็นลายมือชื่ออิเล็กทรอนิกส์ขั้นสูงที่ตรวจสอบได้ ไม่ใช่เพียงรูปภาพ',
      },
      {
        q: 'พื้นหลังสีครีมของแคนวาสที่ฉันวาดจะอยู่ใน PDF สุดท้ายหรือไม่',
        a: 'ไม่ เก็บไว้เฉพาะเส้นลายเซ็นของคุณ รูปภาพถูกครอบตามเส้นขอบและสร้างใหม่ด้วยพื้นหลังโปร่งใสทั้งหมดก่อนวางบนหน้า',
      },
    ],
    ja: [
      {
        q: '印刷もスキャンもせずに、PDFに署名するには？',
        a: 'マウス、指、ペンで、画面上に署名を描くか、名前を入力するか、スキャンした署名の画像を読み込み（「署名の作り方」で選びます）、ページ上の好きな場所に配置します。署名済みのファイルは、印刷もスキャンもせずに、そのまま作成されます。',
      },
      {
        q: 'この署名は、適格電子署名と同じ法的な効力がありますか？',
        a: 'いいえ。画面上に描いた手書きの署名を、ドキュメントの画像に組み込んだもので、スイスのZertESやEUのeIDAS規則でいう適格電子署名ではありません。それは、認められた事業者が発行する証明書にもとづくものです。適格署名を求める行為には、このツールでは足りません。',
      },
      {
        q: '署名したドキュメントは、サーバーに送られますか？',
        a: 'いいえ。署名は、お使いのブラウザー内で、ファイルに直接組み込まれ、外部のサーバーに送られることはありません。ツールは無料です。',
      },
      {
        q: 'このツールで、ドキュメントのすべてのページに、一度に署名を置けますか？',
        a: 'はい。「署名する場所」で、「すべてのページ」を選ぶと、同じ署名が、各ページの同じ位置に置かれます。契約書のイニシャルのような使い方です。「選択したページ」は、指定したページだけに限ります。「日付を追加」のチェックは、署名の下に、その日の日付を小さく書き込みます。',
      },
      {
        q: 'このツールと「証明書で署名」は、どう違いますか？',
        a: 'ここでは、描いた署名が、暗号としての価値のない、単なる画像として、ページに組み込まれます。「証明書で署名」は、同じ描く操作を使いますが、それを、お持ちの.p12/.pfx証明書から計算されたPAdES署名の中に収めます。検証できる高度電子署名で、単なる画像ではありません。',
      },
      {
        q: '署名を描く画面のクリーム色の背景は、最終的なPDFにも残りますか？',
        a: 'いいえ。残るのは、署名の線だけです。画像は、その輪郭に沿って切り取られ、完全に透明な背景で再構築されてから、ページに置かれます。',
      },
    ],
    uk: [
      {
        q: 'Як підписати PDF, не друкуючи й не скануючи його?',
        a: 'Намалюйте свій підпис на екрані мишею, пальцем чи стилусом, введіть своє імʼя або імпортуйте зображення відсканованого підпису (в «Як Ви хочете отримати свій підпис»), а потім розмістіть його в потрібному місці сторінки. Підписаний файл створюється безпосередньо, минаючи друк і сканер.',
      },
      {
        q: 'Чи має цей підпис таку саму юридичну силу, як кваліфікований електронний підпис?',
        a: 'Ні. Це рукописний підпис, намальований на екрані й вбудований у зображення документа, а не кваліфікований електронний підпис у розумінні швейцарського ZertES чи європейського регламенту eIDAS, що спирається на сертифікат, виданий визнаним постачальником. Для акта, що вимагає кваліфікованого підпису, цього інструмента недостатньо.',
      },
      {
        q: 'Чи підписаний документ надсилається на сервер?',
        a: 'Ні, підпис вбудовується у файл безпосередньо у Вашому браузері, без передавання на зовнішній сервер, а інструмент безкоштовний.',
      },
      {
        q: 'Чи може цей інструмент поставити мій підпис на всіх сторінках документа за один раз?',
        a: 'Так. У «Де підписати» «Усі сторінки» ставить той самий підпис у тому самому положенні на кожній сторінці, як ініціали договору, а «Обрані сторінки» обмежує його вказаними сторінками. Прапорець «Додати дату» вписує сьогоднішню дату дрібно під підписом.',
      },
      {
        q: 'Яка різниця між цим інструментом і «Підписати сертифікатом»?',
        a: 'Тут Ваш намальований підпис вбудовується як просте зображення на сторінці, без криптографічної сили. «Підписати сертифікатом» повторює той самий жест малювання, але вміщує його в підпис PAdES, обчислений за Вашим сертифікатом .p12/.pfx: розширений електронний підпис, що піддається перевірці, а не лише зображення.',
      },
      {
        q: 'Чи кремове тло полотна, на якому я малюю, потрапляє в остаточний PDF?',
        a: 'Ні, зберігається лише штрих Вашого підпису: зображення обрізається за контуром і перебудовується з повністю прозорим тлом, перш ніж його буде розміщено на сторінці.',
      },
    ],
    ko: [
      {
        q: '인쇄하거나 스캔하지 않고 PDF에 서명하려면 어떻게 하나요?',
        a: '화면에서 마우스, 손가락 또는 펜으로 서명을 그리거나, 이름을 입력하거나, 스캔한 서명의 이미지를 가져온 다음(「서명을 어떻게 만드시겠습니까?」에서), 페이지의 원하는 위치에 놓으세요. 서명된 파일은 인쇄하거나 스캔하지 않고 바로 만들어집니다.',
      },
      {
        q: '이 서명은 적격 전자서명과 같은 법적 효력이 있나요?',
        a: '아니요. 화면에서 그린 손글씨 서명을 문서 이미지에 넣은 것이며, 스위스 ZertES나 유럽 eIDAS 규정의 의미에서 공인된 제공자가 발급한 인증서를 기반으로 하는 적격 전자서명이 아닙니다. 적격 서명이 필요한 행위에는 이 도구만으로는 충분하지 않습니다.',
      },
      {
        q: '서명한 문서가 서버로 전송되나요?',
        a: '아니요, 서명은 외부 서버로 전송하지 않고 브라우저에서 바로 파일에 삽입되며, 도구는 무료입니다.',
      },
      {
        q: '이 도구로 문서의 모든 페이지에 한 번에 서명을 넣을 수 있나요?',
        a: '네. 「서명할 위치」에서 「모든 페이지」를 선택하면 모든 페이지의 같은 위치에 같은 서명, 즉 계약서의 약식 서명이 들어가며, 「선택한 페이지」는 지정한 페이지로 제한합니다. 「날짜 추가」를 선택하면 서명 아래에 오늘 날짜가 작게 적힙니다.',
      },
      {
        q: '이 도구와 「인증서로 서명」은 무엇이 다른가요?',
        a: '여기서는 그린 서명이 암호화 효력이 없는 단순한 이미지로 페이지 위에 삽입됩니다. 「인증서로 서명」은 같은 그리기 동작을 이어받지만, 이를 .p12/.pfx 인증서로 계산한 PAdES 서명에 넣습니다. 단순한 이미지가 아니라 검증할 수 있는 고급 전자서명입니다.',
      },
      {
        q: '그림을 그리는 화면의 크림색 배경이 최종 PDF에도 남나요?',
        a: '아니요, 서명의 획만 유지됩니다. 이미지는 획의 윤곽을 따라 잘리고, 페이지에 놓이기 전에 완전히 투명한 배경으로 다시 만들어집니다.',
      },
    ],
    ru: [
      {
        q: 'Как подписать PDF, не печатая и не сканируя его?',
        a: 'Нарисуйте подпись на экране мышью, пальцем или стилусом, напечатайте своё имя или загрузите изображение отсканированной подписи (в разделе «Как получить вашу подпись»), а затем разместите её в нужном месте страницы. Подписанный файл создаётся сразу, минуя печать и сканер.',
      },
      {
        q: 'Имеет ли эта подпись ту же юридическую силу, что и квалифицированная электронная подпись?',
        a: 'Нет. Это рукописная подпись, нарисованная на экране и встроенная в изображение документа, а не квалифицированная электронная подпись в смысле швейцарского закона об электронной подписи (SCSE) или европейского регламента eIDAS, которая опирается на сертификат, выданный признанным поставщиком. Для акта, требующего квалифицированной подписи, этого инструмента недостаточно.',
      },
      {
        q: 'Отправляется ли подписанный документ на сервер?',
        a: 'Нет, подпись встраивается в файл прямо в вашем браузере, без передачи на внешний сервер, а инструмент бесплатный.',
      },
      {
        q: 'Может ли этот инструмент поставить мою подпись на все страницы документа за один раз?',
        a: 'Да. В разделе «Где подписать» «Все страницы» ставит одну и ту же подпись в одном и том же положении на каждой странице — виза договора, — а «Выбранные страницы» ограничивает её указанными страницами. Флажок «Добавить дату» вписывает сегодняшнюю дату мелким шрифтом под подписью.',
      },
      {
        q: 'Чем этот инструмент отличается от «Подписать сертификатом»?',
        a: 'Здесь нарисованная вами подпись встраивается как простое изображение на страницу, без криптографической ценности. «Подписать сертификатом» берёт тот же жест рисования, но помещает его в подпись PAdES, вычисленную по вашему сертификату .p12/.pfx, — усовершенствованную электронную подпись, которую можно проверить, а не просто изображение.',
      },
      {
        q: 'Попадает ли кремовый фон холста, на котором я рисую, в итоговый PDF?',
        a: 'Нет, сохраняется только штрих вашей подписи: изображение обрезается по контуру и перестраивается с полностью прозрачным фоном, прежде чем быть помещённым на страницу.',
      },
    ],
    zh: [
      {
        q: '如何在不打印、不扫描的情况下签名 PDF？',
        a: '在屏幕上用鼠标、手指或触控笔绘制您的签名，输入您的姓名，或者导入扫描签名的图片（在“如何获得您的签名”中），然后把它放到页面上想要的位置。签好名的文件会直接生成，无需经过打印和扫描。',
      },
      {
        q: '这个签名与合格电子签名具有同样的法律效力吗？',
        a: '没有。这是在屏幕上绘制、并嵌入文档图像中的手写签名，而不是瑞士《电子签名法》（SCSE）或欧盟 eIDAS 条例意义上的合格电子签名，后者依赖于由获认可的服务商颁发的证书。对于需要合格签名的文书，这个工具是不够的。',
      },
      {
        q: '签好名的文档会被发送到服务器吗？',
        a: '不会，签名直接在您的浏览器中嵌入文件，不会传输到外部服务器，而且这个工具免费。',
      },
      {
        q: '这个工具可以一次性把我的签名添加到文档的所有页面上吗？',
        a: '可以。在“在哪里签名”中，选择“所有页面”会把同一个签名，放在每一页的同一个位置——合同上的骑缝签——而“指定的页面”则把它限定在所指明的页面上。“添加日期”选项会在签名下方，用小字写上当天的日期。',
      },
      {
        q: '这个工具与“用证书签名”有什么区别？',
        a: '在这里，您绘制的签名，只是作为一张简单的图片嵌入页面，没有密码学上的效力。“用证书签名”沿用同样的绘制动作，但把它放进了根据您的 .p12/.pfx 证书计算出的 PAdES 签名中——这是一个可以验证的高级电子签名，而不仅仅是一张图片。',
      },
      {
        q: '我绘制签名的画布的米色背景，会出现在最终的 PDF 中吗？',
        a: '不会，只保留您签名的笔迹：图片会被裁到其轮廓，并重建为完全透明的背景，然后再放到页面上。',
      },
    ],
    pl: [
      {
        q: 'Jak podpisać plik PDF bez drukowania ani skanowania?',
        a: 'Narysuj swój podpis na ekranie myszą, palcem lub piórem, wpisz swoje imię i nazwisko albo zaimportuj obraz zeskanowanego podpisu (w polu „Jak chcesz uzyskać swój podpis”), i umieść go w wybranym miejscu na stronie. Podpisany plik jest tworzony bezpośrednio, bez drukowania i skanowania.',
      },
      {
        q: 'Czy ten podpis ma taką samą wartość prawną jak kwalifikowany podpis elektroniczny?',
        a: 'Nie. To odręczny podpis narysowany na ekranie i wbudowany w obraz dokumentu, a nie kwalifikowany podpis elektroniczny w rozumieniu szwajcarskiej ustawy ZertES czy europejskiego rozporządzenia eIDAS, który opiera się na certyfikacie wydanym przez uznanego dostawcę. Do czynności wymagającej kwalifikowanego podpisu to narzędzie nie wystarczy.',
      },
      {
        q: 'Czy podpisany dokument jest wysyłany na serwer?',
        a: 'Nie, podpis jest wbudowywany w plik bezpośrednio w Twojej przeglądarce, bez przekazywania na zewnętrzny serwer, a narzędzie jest darmowe.',
      },
      {
        q: 'Czy to narzędzie potrafi umieścić mój podpis na wszystkich stronach dokumentu naraz?',
        a: 'Tak. W polu „Gdzie podpisać” opcja „Wszystkie strony” umieszcza ten sam podpis, w tym samym miejscu, na każdej stronie — parafka umowy — a „Wybrane strony” ogranicza go do wskazanych stron. Pole „Dodaj datę” zapisuje małą czcionką dzisiejszą datę pod podpisem.',
      },
      {
        q: 'Jaka jest różnica między tym narzędziem a „Podpisz certyfikatem”?',
        a: 'Tutaj Twój narysowany podpis jest wbudowywany jako zwykły obraz na stronie, bez wartości kryptograficznej. „Podpisz certyfikatem” korzysta z tego samego gestu rysowania, ale umieszcza go w podpisie PAdES obliczonym na podstawie Twojego certyfikatu .p12/.pfx — zaawansowanym i weryfikowalnym podpisie elektronicznym, a nie tylko obrazie.',
      },
      {
        q: 'Czy kremowe tło ekranu, na którym rysuję, jest zachowywane w końcowym pliku PDF?',
        a: 'Nie, zachowywana jest tylko linia Twojego podpisu: obraz jest przycinany po jej konturze i odtwarzany z całkowicie przezroczystym tłem, zanim zostanie umieszczony na stronie.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF nasıl yazdırmadan veya taramadan imzalanır?',
        a: 'İmzanızı fare, parmak veya bir kalemle ekranda çizin, adınızı yazın veya taranmış bir imzanın görselini içe aktarın («İmzanızı nasıl elde etmek istiyorsunuz»da) ve sayfada istediğiniz yere yerleştirin. İmzalanan dosya doğrudan, yazdırmadan veya taramadan oluşturulur.',
      },
      {
        q: 'Bu imzanın nitelikli bir elektronik imzayla aynı hukuki değeri var mı?',
        a: 'Hayır. Bu, ekranda çizilen ve belgenin görüntüsüne dahil edilen bir el yazısı imzadır, tanınan bir sağlayıcı tarafından verilen bir sertifikaya dayanan İsviçre ZertES’i veya Avrupa eIDAS yönetmeliği anlamında nitelikli bir elektronik imza değildir. Nitelikli bir imza gerektiren bir işlem için bu araç yeterli değildir.',
      },
      {
        q: 'İmzalanan belge bir sunucuya mı gönderiliyor?',
        a: 'Hayır, imza doğrudan tarayıcınızda dosyaya dahil edilir, harici bir sunucuya iletim olmadan, ve araç ücretsizdir.',
      },
      {
        q: 'Bu araç imzamı belgenin tüm sayfalarına tek seferde yerleştirebilir mi?',
        a: 'Evet. «Nereye imzalanacak»ta, «Tüm sayfalar» aynı imzayı, aynı konumda, her sayfaya yerleştirir — bir sözleşmenin parafı — ve «Seçilen sayfalar» onu belirtilen sayfalarla sınırlar. «Tarihi ekle» kutusu, imzanın altına günün tarihini küçük olarak yazar.',
      },
      {
        q: 'Bu araç ile «Sertifikayla imzala» arasındaki fark nedir?',
        a: 'Burada, çizdiğiniz imza, kriptografik değeri olmayan sayfanın üzerine basit bir görsel olarak dahil edilir. «Sertifikayla imzala» aynı çizim hareketini alır, ama onu .p12/.pfx sertifikanızdan hesaplanan bir PAdES imzasına yerleştirir — yalnızca bir görsel değil, gelişmiş ve doğrulanabilir bir elektronik imza.',
      },
      {
        q: 'Çizim yaptığım ekranın krem rengi arka planı nihai PDF’te korunuyor mu?',
        a: 'Hayır, yalnızca imzanızın izi korunur: görsel, çevresinden kırpılır ve sayfaya yerleştirilmeden önce tamamen saydam bir arka planla yeniden oluşturulur.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menandatangani PDF tanpa mencetak atau memindainya?',
        a: 'Gambar tanda tangan Anda di layar dengan mouse, jari, atau stylus, ketik nama Anda, atau impor gambar tanda tangan hasil pindai (pada «Cara mendapatkan tanda tangan Anda»), lalu posisikan di tempat yang diinginkan pada halaman. Berkas yang ditandatangani langsung dihasilkan, tanpa melalui pencetakan dan pemindaian.',
      },
      {
        q: 'Apakah tanda tangan ini memiliki nilai hukum yang sama dengan tanda tangan elektronik yang memenuhi syarat?',
        a: 'Tidak. Ini adalah tanda tangan tulisan tangan yang digambar di layar dan disematkan ke gambar dokumen, bukan tanda tangan elektronik yang memenuhi syarat sesuai SCSE di Swiss atau regulasi eIDAS di Eropa, yang mengandalkan sertifikat yang diterbitkan oleh penyedia terakreditasi. Untuk dokumen yang mensyaratkan tanda tangan yang memenuhi syarat, alat ini tidak cukup.',
      },
      {
        q: 'Apakah dokumen yang ditandatangani dikirim ke server?',
        a: 'Tidak, tanda tangan disematkan ke berkas langsung di peramban Anda, tanpa dikirim ke server eksternal, dan alat ini gratis.',
      },
      {
        q: 'Bisakah alat ini membubuhkan tanda tangan saya pada semua halaman dokumen sekaligus?',
        a: 'Bisa. Pada «Di mana menandatangani», «Semua halaman» menempatkan tanda tangan yang sama, di posisi yang sama, pada setiap halaman — paraf kontrak — dan «Halaman terpilih» membatasinya hanya pada halaman yang ditentukan. Kotak «Tambahkan tanggal» mencantumkan tanggal hari ini dalam ukuran kecil di bawah tanda tangan.',
      },
      {
        q: 'Apa perbedaan antara alat ini dan «Tanda tangani dengan sertifikat»?',
        a: 'Di sini, tanda tangan gambar Anda disematkan sebagai gambar biasa pada halaman, tanpa nilai kriptografis. «Tanda tangani dengan sertifikat» menggunakan gerakan menggambar yang sama tetapi menempatkannya dalam tanda tangan PAdES yang dihitung dari sertifikat .p12/.pfx Anda — tanda tangan elektronik tingkat lanjut dan dapat diverifikasi, bukan sekadar gambar.',
      },
      {
        q: 'Apakah latar krem pada kanvas tempat saya menggambar ikut muncul di PDF akhir?',
        a: 'Tidak, hanya coretan tanda tangan Anda yang disimpan: gambar dipangkas mengikuti konturnya dan dibangun ulang dengan latar sepenuhnya transparan sebelum ditempatkan pada halaman.',
      },
    ],
    nl: [
      {
        q: 'Hoe onderteken ik een PDF zonder af te drukken of te scannen?',
        a: 'Teken uw handtekening op het scherm met de muis, uw vinger of een pen, typ uw naam in, of importeer de afbeelding van een gescande handtekening (bij “Hoe wilt u uw handtekening verkrijgen”), en plaats haar waar u wilt op de pagina. Het ondertekende bestand wordt rechtstreeks gegenereerd, zonder af te drukken of te scannen.',
      },
      {
        q: 'Heeft deze handtekening dezelfde juridische waarde als een gekwalificeerde elektronische handtekening?',
        a: 'Nee. Het gaat om een handgeschreven handtekening die op het scherm is getekend en in de afbeelding van het document is opgenomen, niet om een gekwalificeerde elektronische handtekening in de zin van de Zwitserse ZertES of de Europese eIDAS-verordening, die berust op een certificaat dat door een erkende aanbieder is uitgegeven. Voor een handeling die een gekwalificeerde handtekening vereist, volstaat deze tool niet.',
      },
      {
        q: 'Wordt het ondertekende document naar een server verzonden?',
        a: 'Nee, de handtekening wordt rechtstreeks in uw browser in het bestand opgenomen, zonder verzending naar een externe server, en de tool is gratis.',
      },
      {
        q: 'Kan deze tool mijn handtekening in één keer op alle pagina’s van het document plaatsen?',
        a: 'Ja. Bij “Waar ondertekenen” plaatst “Alle pagina’s” dezelfde handtekening, op dezelfde positie, op elke pagina — de paraaf van een contract — en “Gekozen pagina’s” beperkt dit tot de opgegeven pagina’s. Het vakje “Datum toevoegen” schrijft de datum van vandaag klein onder de handtekening.',
      },
      {
        q: 'Wat is het verschil tussen deze tool en “Ondertekenen met certificaat”?',
        a: 'Hier wordt uw getekende handtekening als eenvoudige afbeelding op de pagina geplaatst, zonder cryptografische waarde. “Ondertekenen met certificaat” gebruikt hetzelfde tekengebaar, maar plaatst het in een PAdES-handtekening die is berekend op basis van uw .p12/.pfx-certificaat — een geavanceerde, verifieerbare elektronische handtekening, geen loutere afbeelding.',
      },
      {
        q: 'Blijft de crèmekleurige achtergrond van het tekenscherm behouden in de uiteindelijke PDF?',
        a: 'Nee, alleen de lijn van uw handtekening blijft behouden: de afbeelding wordt langs de omtrek ervan uitgesneden en met een volledig transparante achtergrond opnieuw opgebouwd voordat ze op de pagina wordt geplaatst.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để ký một PDF mà không cần in ra hay quét lại?',
        a: 'Vẽ chữ ký của bạn trên màn hình bằng chuột, ngón tay hoặc bút cảm ứng, gõ tên của bạn, hoặc nhập hình ảnh một chữ ký đã quét (trong « Bạn muốn lấy chữ ký của mình bằng cách nào »), rồi đặt chữ ký vào vị trí mong muốn trên trang. Tệp đã ký được tạo ra trực tiếp, không cần qua bước in và quét.',
      },
      {
        q: 'Chữ ký này có giá trị pháp lý giống chữ ký điện tử đủ tiêu chuẩn không?',
        a: 'Không. Đây là một chữ ký viết tay được vẽ trên màn hình và ghép vào hình ảnh của tài liệu, không phải chữ ký điện tử đủ tiêu chuẩn theo luật SCSE của Thụy Sĩ hay quy định eIDAS của châu Âu, vốn dựa trên một chứng chỉ do một nhà cung cấp được công nhận cấp. Đối với một văn bản yêu cầu chữ ký đủ tiêu chuẩn, công cụ này không đủ để đáp ứng.',
      },
      {
        q: 'Tài liệu đã ký có được gửi lên máy chủ không?',
        a: 'Không, chữ ký được ghép vào tệp trực tiếp trong trình duyệt của bạn, không truyền đến máy chủ bên ngoài nào, và công cụ này miễn phí.',
      },
      {
        q: 'Công cụ này có thể đặt chữ ký của tôi lên tất cả các trang của tài liệu cùng một lúc không?',
        a: 'Có. Trong « Ký ở đâu », « Tất cả các trang » đặt cùng một chữ ký, ở cùng một vị trí, trên mỗi trang — như chữ ký tắt của một hợp đồng — và « Trang đã chọn » giới hạn chữ ký ở những trang được chỉ định. Ô « Thêm ngày tháng » ghi ngày hôm đó với cỡ chữ nhỏ bên dưới chữ ký.',
      },
      {
        q: 'Sự khác biệt giữa công cụ này và « Ký bằng chứng chỉ » là gì?',
        a: 'Ở đây, chữ ký bạn vẽ được ghép vào trang chỉ như một hình ảnh đơn thuần, không có giá trị mật mã học. « Ký bằng chứng chỉ » sử dụng cùng thao tác vẽ đó nhưng đặt nó vào một chữ ký PAdES được tính toán từ chứng chỉ .p12/.pfx của bạn — một chữ ký điện tử nâng cao và có thể xác minh được, không chỉ đơn thuần là một hình ảnh.',
      },
      {
        q: 'Nền màu kem của khung vẽ nơi tôi ký có xuất hiện trong PDF cuối cùng không?',
        a: 'Không, chỉ nét vẽ chữ ký của bạn được giữ lại: hình ảnh được cắt theo đường viền của nó và dựng lại với nền hoàn toàn trong suốt trước khi được đặt lên trang.',
      },
    ],
  },
  formulaire: {
    fr: [
      {
        q: 'Comment remplir un formulaire PDF interactif ?',
        a: 'Ouvrez le PDF dans l’outil : les champs de texte, cases à cocher, boutons radio et listes déroulantes du formulaire deviennent disponibles pour la saisie directement dans le navigateur. Une fois complété, téléchargez le fichier rempli.',
      },
      {
        q: 'Puis-je empêcher que mes réponses soient modifiées après l’envoi ?',
        a: 'Oui, une option verrouille les réponses avant de générer le fichier final, ce qui évite qu’un formulaire administratif, un contrat ou un questionnaire RH ne soit altéré après coup.',
      },
      {
        q: 'Mes réponses à un formulaire confidentiel sont-elles envoyées à un serveur ?',
        a: 'Non, tout se passe sur votre appareil : les informations saisies restent locales jusqu’à ce que vous décidiez vous-même d’envoyer le fichier, et l’outil est gratuit.',
      },
          {
        q: 'Mon formulaire est au format XFA (Adobe LiveCycle) : cet outil peut-il le remplir ?',
        a: 'Non. Les formulaires XFA ne peuvent être remplis que par Adobe Acrobat, et VellumPDF ne les traite pas — cela impliquerait d’envoyer votre document ailleurs, ce que l’outil ne fait pas.',
      },
      {
        q: 'Que se passe-t-il si mon PDF ne contient aucun champ de formulaire ?',
        a: 'L’outil vous prévient qu’il s’agit d’une page ordinaire, pas d’un formulaire interactif, et vous propose de passer par l’outil d’édition pour écrire par-dessus.',
      },
      {
        q: 'Le formulaire contient des boutons ou un champ de signature : puis-je les remplir avec cet outil ?',
        a: 'Non, ces éléments sont volontairement ignorés : un bouton ou un champ de signature ne se remplit pas au clavier comme un texte, une case ou une liste. Seuls les champs de texte, cases à cocher, boutons radio, listes déroulantes et listes à options sont proposés.',
      },
      {
        q: 'Puis-je remplir un formulaire en russe, en arabe ou en chinois ?',
        a: 'Oui. Si une valeur saisie sort des caractères latins courants, VellumPDF embarque une police qui la dessine (Noto pour le grec et le cyrillique, IBM Plex pour l’arabe, Noto CJK pour le chinois, le japonais et le coréen, téléchargée une fois depuis GitHub) et recalcule l’apparence des champs avec elle. Ce qu’aucune police ne dessine devient un point d’interrogation, et l’écran le signale.',
      },
    ],
    de: [
      {
        q: 'Wie füllt man ein interaktives PDF-Formular aus?',
        a: 'Öffnen Sie das PDF im Werkzeug: Textfelder, Kontrollkästchen, Optionsfelder und Auswahllisten des Formulars werden direkt im Browser ausfüllbar. Laden Sie nach dem Ausfüllen die vervollständigte Datei herunter.',
      },
      {
        q: 'Kann ich verhindern, dass meine Antworten nach dem Versand verändert werden?',
        a: 'Ja, eine Option sperrt die Antworten vor der Erstellung der Enddatei, sodass ein Behördenformular, ein Vertrag oder ein Personalfragebogen im Nachhinein nicht mehr verändert werden kann.',
      },
      {
        q: 'Werden meine Antworten auf ein vertrauliches Formular an einen Server gesendet?',
        a: 'Nein, alles bleibt auf Ihrem Gerät: Die eingegebenen Angaben bleiben lokal, bis Sie selbst entscheiden, die Datei zu versenden, und das Werkzeug ist kostenlos.',
      },
          {
        q: 'Mein Formular liegt im XFA-Format vor (Adobe LiveCycle): Kann dieses Werkzeug es ausfüllen?',
        a: 'Nein. XFA-Formulare können nur von Adobe Acrobat ausgefüllt werden, und VellumPDF verarbeitet sie nicht — das würde bedeuten, Ihr Dokument woanders hinzuschicken, was das Werkzeug nicht tut.',
      },
      {
        q: 'Was passiert, wenn mein PDF keine Formularfelder enthält?',
        a: 'Das Werkzeug weist darauf hin, dass es sich um eine gewöhnliche Seite und kein interaktives Formular handelt, und schlägt vor, stattdessen das Bearbeitungswerkzeug zu nutzen, um darüber zu schreiben.',
      },
      {
        q: 'Das Formular enthält Schaltflächen oder ein Unterschriftsfeld: Kann ich diese mit diesem Werkzeug ausfüllen?',
        a: 'Nein, diese Elemente werden absichtlich übergangen: Eine Schaltfläche oder ein Unterschriftsfeld lässt sich nicht wie Text, ein Kästchen oder eine Liste über die Tastatur ausfüllen. Angeboten werden nur Textfelder, Kontrollkästchen, Optionsfelder, Auswahllisten und Listenfelder.',
      },
      {
        q: 'Kann ich ein Formular auf Russisch, Arabisch oder Chinesisch ausfüllen?',
        a: 'Ja. Geht ein eingegebener Wert über die gängigen lateinischen Zeichen hinaus, bettet VellumPDF eine Schrift ein, die ihn darstellt (Noto für Griechisch und Kyrillisch, IBM Plex für Arabisch, Noto CJK für Chinesisch, Japanisch und Koreanisch, einmal von GitHub geladen), und berechnet die Darstellung der Felder damit neu. Was keine Schrift darstellt, wird zum Fragezeichen, und die Seite weist darauf hin.',
      },
    ],
    it: [
      {
        q: 'Come si compila un modulo PDF interattivo?',
        a: 'Apra il PDF nello strumento: i campi di testo, le caselle di controllo, i pulsanti di scelta e gli elenchi a discesa del modulo diventano compilabili direttamente nel browser. Una volta completato, scarichi il file compilato.',
      },
      {
        q: 'Posso impedire che le mie risposte vengano modificate dopo l’invio?',
        a: 'Sì, un’opzione blocca le risposte prima di generare il file finale, il che evita che un modulo amministrativo, un contratto o un questionario del personale venga alterato in seguito.',
      },
      {
        q: 'Le mie risposte a un modulo riservato vengono inviate a un server?',
        a: 'No, tutto resta sul Suo dispositivo: le informazioni inserite restano locali finché non decide Lei stesso di inviare il file, e lo strumento è gratuito.',
      },
          {
        q: 'Il mio modulo è in formato XFA (Adobe LiveCycle): questo strumento può compilarlo?',
        a: 'No. I moduli XFA possono essere compilati solo da Adobe Acrobat, e VellumPDF non li elabora — ciò comporterebbe l’invio del Suo documento altrove, cosa che lo strumento non fa.',
      },
      {
        q: 'Cosa succede se il mio PDF non contiene alcun campo modulo?',
        a: 'Lo strumento La avvisa che si tratta di una pagina normale, non di un modulo interattivo, e Le propone di utilizzare lo strumento di modifica per scrivere sopra.',
      },
      {
        q: 'Il modulo contiene pulsanti o un campo firma: posso compilarli con questo strumento?',
        a: 'No, questi elementi sono volutamente ignorati: un pulsante o un campo firma non si compila da tastiera come un testo, una casella o un elenco. Sono proposti solo campi di testo, caselle di controllo, pulsanti di scelta, elenchi a discesa ed elenchi a opzioni.',
      },
      {
        q: 'Posso compilare un modulo in russo, arabo o cinese?',
        a: 'Sì. Se un valore inserito esce dai caratteri latini comuni, VellumPDF incorpora un carattere che lo disegna (Noto per il greco e il cirillico, IBM Plex per l’arabo, Noto CJK per il cinese, il giapponese e il coreano, scaricato una volta da GitHub) e ricalcola con esso l’aspetto dei campi. Ciò che nessun carattere disegna diventa un punto interrogativo, e la pagina lo segnala.',
      },
    ],
    en: [
      {
        q: 'How do you fill in an interactive PDF form?',
        a: 'Open the PDF in the tool: the form’s text fields, checkboxes, radio buttons and dropdown lists become fillable directly in the browser. Once complete, download the filled-in file.',
      },
      {
        q: 'Can I prevent my answers from being changed after sending?',
        a: 'Yes, an option locks the answers before producing the final file, so a government form, a contract or an HR questionnaire can’t be altered afterward.',
      },
      {
        q: 'Are my answers to a confidential form sent to a server?',
        a: 'No, everything stays on your device: what you type remains local until you decide to send the file yourself, and the tool is free.',
      },
          {
        q: 'My form is in XFA format (Adobe LiveCycle): can this tool fill it in?',
        a: 'No. XFA forms can only be filled in by Adobe Acrobat, and VellumPDF doesn’t process them — that would mean sending your document elsewhere, which the tool won’t do.',
      },
      {
        q: 'What happens if my PDF has no form fields at all?',
        a: 'The tool tells you it’s an ordinary page rather than an interactive form, and suggests using the editing tool instead to write over it.',
      },
      {
        q: 'The form has buttons or a signature field: can I fill those in with this tool?',
        a: 'No, those elements are intentionally left out: a button or a signature field can’t be filled in by keyboard the way a text field, checkbox, or list can. Only text fields, checkboxes, radio buttons, dropdowns, and option lists are offered.',
      },
      {
        q: 'Can I fill in a form in Russian, Arabic or Chinese?',
        a: 'Yes. If a value you type goes beyond common Latin characters, VellumPDF embeds a font that can draw it (Noto for Greek and Cyrillic, IBM Plex for Arabic, Noto CJK for Chinese, Japanese and Korean, downloaded once from GitHub) and redraws the fields’ appearance with it. Anything no font can draw becomes a question mark, and the page says so.',
      },
    ],
    es: [
      {
        q: '¿Cómo rellenar un formulario PDF interactivo?',
        a: 'Abra el PDF en la herramienta: los campos de texto, casillas de verificación, botones de radio y listas desplegables del formulario quedan disponibles para rellenarse directamente en el navegador. Una vez completado, descargue el archivo relleno.',
      },
      {
        q: '¿Puedo impedir que mis respuestas se modifiquen después del envío?',
        a: 'Sí, una opción bloquea las respuestas antes de generar el archivo final, lo que evita que un formulario administrativo, un contrato o un cuestionario de RRHH se altere después.',
      },
      {
        q: '¿Se envían mis respuestas a un formulario confidencial a un servidor?',
        a: 'No, todo ocurre en su dispositivo: la información introducida permanece local hasta que usted mismo decida enviar el archivo, y la herramienta es gratuita.',
      },
      {
        q: 'Mi formulario está en formato XFA (Adobe LiveCycle): ¿puede rellenarlo esta herramienta?',
        a: 'No. Los formularios XFA solo pueden rellenarse con Adobe Acrobat, y VellumPDF no los procesa — eso implicaría enviar su documento a otro sitio, algo que la herramienta no hace.',
      },
      {
        q: '¿Qué ocurre si mi PDF no contiene ningún campo de formulario?',
        a: 'La herramienta le avisa de que se trata de una página ordinaria, no de un formulario interactivo, y le propone pasar por la herramienta de edición para escribir encima.',
      },
      {
        q: 'El formulario contiene botones o un campo de firma: ¿puedo rellenarlos con esta herramienta?',
        a: 'No, estos elementos se ignoran a propósito: un botón o un campo de firma no se rellena con el teclado como un texto, una casilla o una lista. Solo se ofrecen campos de texto, casillas de verificación, botones de radio, listas desplegables y listas de opciones.',
      },
      {
        q: '¿Puedo rellenar un formulario en ruso, árabe o chino?',
        a: 'Sí. Si un valor introducido sale de los caracteres latinos habituales, VellumPDF incorpora una fuente que lo dibuja (Noto para el griego y el cirílico, IBM Plex para el árabe, Noto CJK para el chino, el japonés y el coreano, descargada una vez desde GitHub) y vuelve a calcular con ella la apariencia de los campos. Lo que ninguna fuente dibuja se convierte en un signo de interrogación, y la página lo indica.',
      },
    ],
    pt: [
      {
        q: 'Como preencher um formulário PDF interativo?',
        a: 'Abra o PDF na ferramenta: os campos de texto, caixas de seleção, botões de opção e listas suspensas do formulário ficam disponíveis para preenchimento direto no navegador. Depois de completo, baixe o arquivo preenchido.',
      },
      {
        q: 'Posso impedir que as minhas respostas sejam alteradas depois do envio?',
        a: 'Sim, uma opção bloqueia as respostas antes de gerar o arquivo final, o que evita que um formulário administrativo, um contrato ou um questionário de RH seja alterado depois.',
      },
      {
        q: 'As minhas respostas a um formulário confidencial são enviadas a um servidor?',
        a: 'Não, tudo acontece no seu dispositivo: as informações digitadas permanecem locais até que você mesmo decida enviar o arquivo, e a ferramenta é gratuita.',
      },
      {
        q: 'O meu formulário está em formato XFA (Adobe LiveCycle): esta ferramenta consegue preenchê-lo?',
        a: 'Não. Os formulários XFA só podem ser preenchidos com o Adobe Acrobat, e o VellumPDF não os processa — isso exigiria enviar o seu documento para outro lugar, algo que a ferramenta não faz.',
      },
      {
        q: 'O que acontece se o meu PDF não tiver nenhum campo de formulário?',
        a: 'A ferramenta avisa que se trata de uma página comum, não de um formulário interativo, e sugere passar pela ferramenta de edição para escrever por cima.',
      },
      {
        q: 'O formulário tem botões ou um campo de assinatura: posso preenchê-los com esta ferramenta?',
        a: 'Não, esses elementos são ignorados de propósito: um botão ou um campo de assinatura não se preenche pelo teclado como um texto, uma caixa ou uma lista. Só são oferecidos campos de texto, caixas de seleção, botões de opção, listas suspensas e listas de opções.',
      },
      {
        q: 'Posso preencher um formulário em russo, árabe ou chinês?',
        a: 'Sim. Se um valor digitado sai dos caracteres latinos comuns, o VellumPDF incorpora uma fonte que o desenha (Noto para o grego e o cirílico, IBM Plex para o árabe, Noto CJK para o chinês, o japonês e o coreano, baixada uma vez do GitHub) e recalcula com ela a aparência dos campos. O que nenhuma fonte desenha vira um ponto de interrogação, e a página avisa.',
      },
    ],
    hi: [
      {
        q: 'इंटरैक्टिव PDF फ़ॉर्म कैसे भरें?',
        a: 'PDF को टूल में खोलें: फ़ॉर्म के टेक्स्ट फ़ील्ड, चेकबॉक्स, रेडियो बटन और ड्रॉपडाउन सूचियाँ सीधे ब्राउज़र में भरने के लिए उपलब्ध हो जाती हैं। पूरा होने पर भरी हुई फ़ाइल डाउनलोड करें।',
      },
      {
        q: 'क्या मैं भेजने के बाद अपने जवाबों को बदले जाने से रोक सकता हूँ?',
        a: 'हाँ, एक विकल्प अंतिम फ़ाइल बनाने से पहले जवाबों को लॉक कर देता है, जिससे कोई प्रशासनिक फ़ॉर्म, अनुबंध या HR प्रश्नावली बाद में बदली न जा सके।',
      },
      {
        q: 'क्या किसी गोपनीय फ़ॉर्म के मेरे जवाब किसी सर्वर को भेजे जाते हैं?',
        a: 'नहीं, सब कुछ आपके डिवाइस पर होता है: भरी हुई जानकारी तब तक स्थानीय रहती है जब तक आप ख़ुद फ़ाइल भेजने का फ़ैसला न करें, और टूल मुफ़्त है।',
      },
      {
        q: 'मेरा फ़ॉर्म XFA (Adobe LiveCycle) फ़ॉर्मैट में है: क्या यह टूल उसे भर सकता है?',
        a: 'नहीं। XFA फ़ॉर्म सिर्फ़ Adobe Acrobat से भरे जा सकते हैं, और VellumPDF उन्हें संसाधित नहीं करता — इसके लिए आपके दस्तावेज़ को कहीं और भेजना पड़ता, जो टूल नहीं करता।',
      },
      {
        q: 'अगर मेरी PDF में कोई फ़ॉर्म फ़ील्ड ही न हो तो क्या होता है?',
        a: 'टूल आपको चेताता है कि यह एक सामान्य पृष्ठ है, इंटरैक्टिव फ़ॉर्म नहीं, और सुझाता है कि ऊपर से लिखने के लिए संपादन टूल से जाएँ।',
      },
      {
        q: 'फ़ॉर्म में बटन या हस्ताक्षर फ़ील्ड है: क्या मैं उन्हें इस टूल से भर सकता हूँ?',
        a: 'नहीं, इन तत्वों को जान-बूझकर छोड़ा जाता है: बटन या हस्ताक्षर फ़ील्ड कीबोर्ड से टेक्स्ट, चेकबॉक्स या सूची की तरह नहीं भरा जाता। सिर्फ़ टेक्स्ट फ़ील्ड, चेकबॉक्स, रेडियो बटन, ड्रॉपडाउन सूचियाँ और विकल्पों वाली सूचियाँ दी जाती हैं।',
      },
      {
        q: 'क्या मैं रूसी, अरबी या चीनी में फ़ॉर्म भर सकता हूँ?',
        a: 'हाँ। अगर भरा हुआ मान सामान्य लैटिन अक्षरों से बाहर जाता है तो VellumPDF उसे बनाने वाला एक फ़ॉन्ट जोड़ देता है (यूनानी और सिरिलिक के लिए Noto, अरबी के लिए IBM Plex, चीनी, जापानी और कोरियाई के लिए Noto CJK, जो GitHub से एक बार डाउनलोड होता है) और उसी से फ़ील्डों का रूप दोबारा बनाता है। जिसे कोई फ़ॉन्ट नहीं बनाता वह प्रश्नचिह्न बन जाता है, और स्क्रीन उसकी सूचना देती है।',
      },
    ],
    ar: [
      {
        q: 'كيف أملأ نموذج PDF تفاعليًا؟',
        a: 'افتح ملف PDF في الأداة: فتصبح حقول النص وخانات الاختيار وأزرار الاختيار والقوائم المنسدلة في النموذج متاحة للإدخال مباشرة في المتصفح. وبعد إكماله، نزّل الملف المعبّأ.',
      },
      {
        q: 'هل يمكنني منع تعديل إجاباتي بعد الإرسال؟',
        a: 'نعم، يقفل خيار الإجابات قبل إنشاء الملف النهائي، مما يتفادى تعديل نموذج إداري أو عقد أو استبيان موارد بشرية بعد ذلك.',
      },
      {
        q: 'هل تُرسل إجاباتي في نموذج سري إلى خادم؟',
        a: 'لا، يجري كل شيء على جهازك: تبقى المعلومات المُدخَلة محلية إلى أن تقرر أنت إرسال الملف، والأداة مجانية.',
      },
      {
        q: 'نموذجي بصيغة XFA (Adobe LiveCycle): هل تستطيع هذه الأداة ملأه؟',
        a: 'لا. لا يمكن ملء نماذج XFA إلا بواسطة Adobe Acrobat، ولا يعالجها VellumPDF — فذلك يقتضي إرسال مستندك إلى مكان آخر، وهذا ما لا تفعله الأداة.',
      },
      {
        q: 'ماذا يحدث إذا لم يحتوِ ملف PDF الخاص بي على أي حقل نموذج؟',
        a: 'تنبّهك الأداة إلى أنه صفحة عادية لا نموذج تفاعلي، وتقترح عليك المرور بأداة التحرير للكتابة فوقها.',
      },
      {
        q: 'يحتوي النموذج على أزرار أو حقل توقيع: هل يمكنني ملؤها بهذه الأداة؟',
        a: 'لا، تُتجاهل هذه العناصر عمدًا: فلا يُملأ زر أو حقل توقيع بلوحة المفاتيح كما يُملأ نص أو خانة أو قائمة. ولا تُعرض سوى حقول النص وخانات الاختيار وأزرار الاختيار والقوائم المنسدلة وقوائم الخيارات.',
      },
      {
        q: 'هل يمكنني ملء نموذج بالروسية أو العربية أو الصينية؟',
        a: 'نعم. إذا خرجت قيمة مُدخَلة عن الأحرف اللاتينية الشائعة، يضمّن VellumPDF خطًا يرسمها (Noto لليونانية والسيريلية، وIBM Plex للعربية، وNoto CJK للصينية واليابانية والكورية، يُنزَّل مرة واحدة من GitHub) ويعيد حساب مظهر الحقول به. وما لا يرسمه أي خط يصبح علامة استفهام، وتنبّه الشاشة إلى ذلك.',
      },
    ],
    th: [
      {
        q: 'กรอกแบบฟอร์ม PDF แบบโต้ตอบได้อย่างไร',
        a: 'เปิด PDF ในเครื่องมือ ช่องข้อความ ช่องทำเครื่องหมาย ปุ่มตัวเลือก และรายการแบบเลื่อนลงของแบบฟอร์มจะพร้อมให้กรอกโดยตรงในเบราว์เซอร์ เมื่อกรอกเสร็จ ให้ดาวน์โหลดไฟล์ที่กรอกแล้ว',
      },
      {
        q: 'ป้องกันไม่ให้คำตอบของฉันถูกแก้ไขหลังส่งได้หรือไม่',
        a: 'ได้ ตัวเลือกหนึ่งล็อกคำตอบก่อนสร้างไฟล์สุดท้าย ซึ่งช่วยไม่ให้แบบฟอร์มราชการ สัญญา หรือแบบสอบถามฝ่ายบุคคลถูกเปลี่ยนแปลงภายหลัง',
      },
      {
        q: 'คำตอบของฉันในแบบฟอร์มลับถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ ทุกอย่างเกิดขึ้นบนอุปกรณ์ของคุณ ข้อมูลที่กรอกอยู่ในเครื่องจนกว่าคุณจะตัดสินใจส่งไฟล์เอง และเครื่องมือฟรี',
      },
      {
        q: 'แบบฟอร์มของฉันเป็นรูปแบบ XFA (Adobe LiveCycle) เครื่องมือนี้กรอกได้หรือไม่',
        a: 'ไม่ แบบฟอร์ม XFA กรอกได้เฉพาะใน Adobe Acrobat และ VellumPDF ไม่ประมวลผล เพราะต้องส่งเอกสารของคุณไปที่อื่น ซึ่งเครื่องมือไม่ทำ',
      },
      {
        q: 'จะเกิดอะไรขึ้นหาก PDF ของฉันไม่มีช่องแบบฟอร์มเลย',
        a: 'เครื่องมือแจ้งว่าเป็นหน้าธรรมดา ไม่ใช่แบบฟอร์มโต้ตอบ และเสนอให้ไปที่เครื่องมือแก้ไขเพื่อเขียนทับ',
      },
      {
        q: 'แบบฟอร์มมีปุ่มหรือช่องลายเซ็น กรอกด้วยเครื่องมือนี้ได้หรือไม่',
        a: 'ไม่ องค์ประกอบเหล่านี้ถูกข้ามโดยตั้งใจ ปุ่มหรือช่องลายเซ็นไม่ได้กรอกด้วยแป้นพิมพ์เหมือนข้อความ ช่องทำเครื่องหมาย หรือรายการ เสนอเฉพาะช่องข้อความ ช่องทำเครื่องหมาย ปุ่มตัวเลือก รายการแบบเลื่อนลง และรายการตัวเลือก',
      },
      {
        q: 'กรอกแบบฟอร์มเป็นภาษารัสเซีย อาหรับ หรือจีนได้หรือไม่',
        a: 'ได้ หากค่าที่กรอกเกินอักขระละตินทั่วไป VellumPDF จะฝังแบบอักษรที่วาดได้ (Noto สำหรับกรีกและซีริลลิก IBM Plex สำหรับอาหรับ Noto CJK สำหรับจีน ญี่ปุ่น และเกาหลี ดาวน์โหลดหนึ่งครั้งจาก GitHub) และคำนวณรูปลักษณ์ของช่องใหม่ด้วยแบบอักษรนั้น สิ่งที่ไม่มีแบบอักษรใดวาดได้จะกลายเป็นเครื่องหมายคำถาม และหน้าจอแจ้งเรื่องนี้',
      },
    ],
    ja: [
      {
        q: 'インタラクティブなPDFフォームに入力するには？',
        a: 'ツールでPDFを開くと、フォームのテキスト欄、チェックボックス、ラジオボタン、ドロップダウンリストに、ブラウザー上で直接入力できます。入力が終わったら、記入済みのファイルをダウンロードします。',
      },
      {
        q: '送信したあとで、回答が変更されないようにできますか？',
        a: 'はい。最終的なファイルを作る前に、回答をロックするオプションがあります。事務の書式、契約書、人事のアンケートが、あとで変更されるのを防げます。',
      },
      {
        q: '機密性の高いフォームへの回答は、サーバーに送られますか？',
        a: 'いいえ。すべてお使いのデバイス上で行われます。入力した情報は、あなた自身がファイルを送ると決めるまで、ローカルにとどまります。ツールは無料です。',
      },
      {
        q: '私のフォームはXFA形式（Adobe LiveCycle）です。このツールで入力できますか？',
        a: 'いいえ。XFAフォームは、Adobe Acrobatでしか入力できず、VellumPDFでは処理しません。ドキュメントを別の場所に送る必要があり、このツールはそれを行わないためです。',
      },
      {
        q: 'PDFに、フォーム項目がまったくない場合は、どうなりますか？',
        a: 'ツールは、これがインタラクティブなフォームではなく、ふつうのページであることを知らせ、編集のツールで上から書き込むことを提案します。',
      },
      {
        q: 'フォームに、ボタンや署名の項目があります。このツールで入力できますか？',
        a: 'いいえ。それらの要素は、意図的に無視されます。ボタンや署名の項目は、テキスト、チェックボックス、リストのように、キーボードで入力するものではないからです。提供されるのは、テキスト欄、チェックボックス、ラジオボタン、ドロップダウンリスト、選択肢のリストだけです。',
      },
      {
        q: 'ロシア語、アラビア語、中国語のフォームに入力できますか？',
        a: 'はい。入力した値が、一般的なラテン文字の範囲を超える場合、VellumPDFは、それを描くフォントを埋め込み（ギリシャ文字とキリル文字にはNoto、アラビア語にはIBM Plex、中国語、日本語、韓国語にはNoto CJKで、GitHubから1回だけダウンロードされます）、それを使って、項目の見た目を計算し直します。どのフォントでも描けないものは、疑問符になり、ページがそれを警告します。',
      },
    ],
    uk: [
      {
        q: 'Як заповнити інтерактивну PDF-форму?',
        a: 'Відкрийте PDF в інструменті: текстові поля, прапорці, перемикачі та випадні списки форми стають доступними для введення безпосередньо в браузері. Після заповнення завантажте заповнений файл.',
      },
      {
        q: 'Чи можна запобігти зміні моїх відповідей після надсилання?',
        a: 'Так, опція блокує відповіді перед створенням остаточного файлу, що запобігає зміні адміністративної форми, договору чи кадрової анкети згодом.',
      },
      {
        q: 'Чи мої відповіді у конфіденційній формі надсилаються на сервер?',
        a: 'Ні, усе відбувається на Вашому пристрої: введені відомості залишаються локальними, доки Ви самі не вирішите надіслати файл, а інструмент безкоштовний.',
      },
      {
        q: 'Моя форма у форматі XFA (Adobe LiveCycle): чи може цей інструмент її заповнити?',
        a: 'Ні. Форми XFA може заповнювати лише Adobe Acrobat, а VellumPDF їх не обробляє: це означало б надіслати Ваш документ кудись в інше місце, чого інструмент не робить.',
      },
      {
        q: 'Що буде, якщо мій PDF не містить жодного поля форми?',
        a: 'Інструмент попереджає, що це звичайна сторінка, а не інтерактивна форма, і пропонує скористатися інструментом редагування, щоб писати поверх.',
      },
      {
        q: 'Форма містить кнопки чи поле підпису: чи можна заповнити їх цим інструментом?',
        a: 'Ні, ці елементи свідомо ігноруються: кнопку чи поле підпису не заповнюють з клавіатури, як текст, прапорець чи список. Пропонуються лише текстові поля, прапорці, перемикачі, випадні списки та списки варіантів.',
      },
      {
        q: 'Чи можна заповнити форму українською, арабською чи китайською?',
        a: 'Так. Якщо введене значення виходить за межі звичайних латинських символів, VellumPDF вбудовує шрифт, що його малює (Noto для грецької та кирилиці, IBM Plex для арабської, Noto CJK для китайської, японської та корейської, завантажений один раз із GitHub), і перераховує вигляд полів за його допомогою. Те, чого жоден шрифт не малює, стає знаком питання, і екран про це повідомляє.',
      },
    ],
    ko: [
      {
        q: '대화형 PDF 양식을 작성하려면 어떻게 하나요?',
        a: '도구에서 PDF를 여세요. 양식의 텍스트 필드, 체크박스, 라디오 버튼, 드롭다운 목록을 브라우저에서 바로 작성할 수 있습니다. 완성되면 작성된 파일을 내려받으세요.',
      },
      {
        q: '제출한 뒤 제 답변이 수정되지 않게 할 수 있나요?',
        a: '네, 옵션 하나로 최종 파일을 만들기 전에 답변을 잠글 수 있어, 행정 양식, 계약서, 인사 설문이 나중에 수정되는 일을 막을 수 있습니다.',
      },
      {
        q: '기밀 양식에 대한 제 답변이 서버로 전송되나요?',
        a: '아니요, 모든 것이 사용자의 기기에서 이루어집니다. 입력한 정보는 사용자가 직접 파일을 보내기로 결정할 때까지 로컬에 남으며, 도구는 무료입니다.',
      },
      {
        q: '제 양식이 XFA(Adobe LiveCycle) 형식입니다. 이 도구로 작성할 수 있나요?',
        a: '아니요. XFA 양식은 Adobe Acrobat으로만 작성할 수 있으며, VellumPDF는 이를 처리하지 않습니다. 처리하려면 문서를 다른 곳으로 보내야 하는데, 도구는 그렇게 하지 않습니다.',
      },
      {
        q: 'PDF에 양식 필드가 하나도 없으면 어떻게 되나요?',
        a: '도구가 대화형 양식이 아닌 일반 페이지라고 알려 주고, 위에 글을 쓰려면 편집 도구를 이용하라고 안내합니다.',
      },
      {
        q: '양식에 버튼이나 서명 필드가 있습니다. 이 도구로 채울 수 있나요?',
        a: '아니요, 이 요소들은 일부러 무시됩니다. 버튼이나 서명 필드는 텍스트, 체크박스, 목록처럼 키보드로 채우는 것이 아니기 때문입니다. 텍스트 필드, 체크박스, 라디오 버튼, 드롭다운 목록, 선택 목록만 제공됩니다.',
      },
      {
        q: '러시아어, 아랍어, 중국어로 양식을 작성할 수 있나요?',
        a: '네. 입력한 값이 일반적인 라틴 문자를 벗어나면 VellumPDF가 그 값을 그릴 수 있는 글꼴(그리스어와 키릴 문자는 Noto, 아랍어는 IBM Plex, 중국어, 일본어, 한국어는 Noto CJK이며 GitHub에서 한 번 내려받음)을 포함하고, 이 글꼴로 필드의 모양을 다시 계산합니다. 어떤 글꼴도 그리지 못하는 것은 물음표가 되며, 페이지가 이를 알려 줍니다.',
      },
    ],
    ru: [
      {
        q: 'Как заполнить интерактивную PDF-форму?',
        a: 'Откройте PDF в инструменте: текстовые поля, флажки, переключатели и выпадающие списки формы становятся доступны для ввода прямо в браузере. После заполнения скачайте заполненный файл.',
      },
      {
        q: 'Можно ли не допустить изменения моих ответов после отправки?',
        a: 'Да, один из параметров блокирует ответы перед созданием итогового файла, что не позволяет изменить административную форму, договор или кадровую анкету впоследствии.',
      },
      {
        q: 'Отправляются ли мои ответы в конфиденциальной форме на сервер?',
        a: 'Нет, всё происходит на вашем устройстве: введённые сведения остаются локальными, пока вы сами не решите отправить файл, а инструмент бесплатный.',
      },
      {
        q: 'Моя форма в формате XFA (Adobe LiveCycle): может ли этот инструмент её заполнить?',
        a: 'Нет. Формы XFA может заполнять только Adobe Acrobat, а VellumPDF их не обрабатывает — для этого пришлось бы отправить ваш документ куда-то ещё, чего инструмент не делает.',
      },
      {
        q: 'Что будет, если в моём PDF нет ни одного поля формы?',
        a: 'Инструмент предупреждает, что это обычная страница, а не интерактивная форма, и предлагает воспользоваться инструментом редактирования, чтобы писать поверх.',
      },
      {
        q: 'В форме есть кнопки или поле для подписи: можно ли заполнить их этим инструментом?',
        a: 'Нет, эти элементы намеренно игнорируются: кнопка или поле для подписи не заполняется с клавиатуры, как текст, флажок или список. Предлагаются только текстовые поля, флажки, переключатели, выпадающие списки и списки с вариантами.',
      },
      {
        q: 'Можно ли заполнить форму на русском, арабском или китайском?',
        a: 'Да. Если введённое значение выходит за пределы обычных латинских символов, VellumPDF встраивает шрифт, который его рисует (Noto для греческого и кириллицы, IBM Plex для арабского, Noto CJK для китайского, японского и корейского, загружаемый один раз с GitHub), и пересчитывает вид полей с ним. То, что не рисует ни один шрифт, становится вопросительным знаком, и экран об этом сообщает.',
      },
    ],
    zh: [
      {
        q: '如何填写交互式 PDF 表单？',
        a: '在工具中打开 PDF：表单中的文本字段、复选框、单选按钮和下拉列表，就可以直接在浏览器中输入。填写完成后，下载填好的文件。',
      },
      {
        q: '我可以防止我的答案在发送之后被修改吗？',
        a: '可以，有一个选项会在生成最终文件之前锁定答案，这样行政表格、合同或人事问卷，就不会在事后被篡改。',
      },
      {
        q: '我对保密表单的回答，会被发送到服务器吗？',
        a: '不会，一切都在您的设备上进行：所填写的信息一直留在本地，直到您自己决定发送文件，而且这个工具免费。',
      },
      {
        q: '我的表单是 XFA 格式（Adobe LiveCycle）：这个工具能填写它吗？',
        a: '不能。XFA 表单只有 Adobe Acrobat 才能填写，VellumPDF 不处理它们——那意味着要把您的文档发送到别处，而这个工具不会这样做。',
      },
      {
        q: '如果我的 PDF 不含任何表单字段，会怎样？',
        a: '工具会提醒您，这是一页普通的页面，而不是交互式表单，并建议您改用编辑工具，在上面书写。',
      },
      {
        q: '表单中有按钮或签名字段：我可以用这个工具填写它们吗？',
        a: '不可以，这些元素被有意忽略：按钮或签名字段，不能像文本、复选框或列表那样用键盘填写。只提供文本字段、复选框、单选按钮、下拉列表和选项列表。',
      },
      {
        q: '我可以用俄文、阿拉伯文或中文填写表单吗？',
        a: '可以。如果输入的值超出了常见的拉丁字符，VellumPDF 会嵌入一种能绘制它的字体（希腊文和西里尔文用 Noto，阿拉伯文用 IBM Plex，中文、日文和韩文用 Noto CJK，从 GitHub 下载一次），并用它重新计算字段的外观。任何字体都画不出来的内容，会变成问号，屏幕上也会有提示。',
      },
    ],
    pl: [
      {
        q: 'Jak wypełnić interaktywny formularz PDF?',
        a: 'Otwórz plik PDF w narzędziu: pola tekstowe, pola wyboru, przyciski opcji i listy rozwijane formularza są dostępne do bezpośredniego wypełnienia w przeglądarce. Po zakończeniu pobierz wypełniony plik.',
      },
      {
        q: 'Czy mogę uniemożliwić zmianę moich odpowiedzi po wysłaniu?',
        a: 'Tak, opcja blokuje odpowiedzi przed wygenerowaniem pliku końcowego, co zapobiega późniejszej zmianie formularza administracyjnego, umowy albo kwestionariusza kadrowego.',
      },
      {
        q: 'Czy moje odpowiedzi w poufnym formularzu są wysyłane na serwer?',
        a: 'Nie, wszystko odbywa się na Twoim urządzeniu: wpisane informacje pozostają lokalne, dopóki sam nie zdecydujesz wysłać pliku, a narzędzie jest darmowe.',
      },
      {
        q: 'Mój formularz jest w formacie XFA (Adobe LiveCycle): czy to narzędzie potrafi go wypełnić?',
        a: 'Nie. Formularze XFA można wypełnić tylko w Adobe Acrobat, a VellumPDF ich nie przetwarza — wymagałoby to wysłania dokumentu gdzie indziej, czego narzędzie nie robi.',
      },
      {
        q: 'Co się dzieje, jeśli mój plik PDF nie ma żadnego pola formularza?',
        a: 'Narzędzie ostrzega, że to zwykła strona, a nie interaktywny formularz, i sugeruje skorzystanie z narzędzia edycji, aby napisać na wierzchu.',
      },
      {
        q: 'Formularz ma przyciski albo pole podpisu: czy mogę je wypełnić tym narzędziem?',
        a: 'Nie, te elementy są celowo pomijane: przycisku ani pola podpisu nie wypełnia się z klawiatury jak tekstu, pola wyboru czy listy. Oferowane są tylko pola tekstowe, pola wyboru, przyciski opcji, listy rozwijane i listy wielokrotnego wyboru.',
      },
      {
        q: 'Czy mogę wypełnić formularz po rosyjsku, arabsku lub chińsku?',
        a: 'Tak. Jeśli wpisana wartość wykracza poza zwykłe znaki łacińskie, VellumPDF wbudowuje czcionkę, która ją narysuje (Noto dla greckiego i cyrylicy, IBM Plex dla arabskiego, Noto CJK dla chińskiego, japońskiego i koreańskiego, pobierana raz z GitHub) i na jej podstawie przelicza wygląd pól. To, czego żadna czcionka nie narysuje, zamienia się w znak zapytania, a strona ostrzega.',
      },
    ],
    tr: [
      {
        q: 'Etkileşimli bir PDF formu nasıl doldurulur?',
        a: 'PDF’i araçta açın: formun metin alanları, onay kutuları, seçenek düğmeleri ve açılır listeleri, tarayıcıda doğrudan doldurulmaya hazır hale gelir. Tamamlandıktan sonra, doldurulmuş dosyayı indirin.',
      },
      {
        q: 'Gönderimden sonra yanıtlarımın değiştirilmesini engelleyebilir miyim?',
        a: 'Evet, bir seçenek, nihai dosyayı oluşturmadan önce yanıtları kilitler, bu da idari bir formun, bir sözleşmenin veya bir İK anketinin sonradan değiştirilmesini önler.',
      },
      {
        q: 'Gizli bir forma yanıtlarım bir sunucuya mı gönderiliyor?',
        a: 'Hayır, her şey cihazınızda gerçekleşir: girilen bilgiler, siz dosyayı göndermeye karar verene kadar yerel kalır, ve araç ücretsizdir.',
      },
      {
        q: 'Formum XFA biçiminde (Adobe LiveCycle): bu araç onu doldurabilir mi?',
        a: 'Hayır. XFA formları yalnızca Adobe Acrobat ile doldurulabilir ve VellumPDF onları işlemez — bu, belgenizi başka bir yere göndermeyi gerektirir, aracın yapmadığı bir şey.',
      },
      {
        q: 'PDF’imin hiçbir form alanı yoksa ne olur?',
        a: 'Araç, bunun etkileşimli bir form değil sıradan bir sayfa olduğunu bildirir ve üzerine yazmak için düzenleme aracından geçmeyi önerir.',
      },
      {
        q: 'Formda düğmeler veya bir imza alanı var: bunları bu araçla doldurabilir miyim?',
        a: 'Hayır, bu öğeler bilinçli olarak yok sayılır: bir düğme veya bir imza alanı, bir metin, kutu veya liste gibi klavyeyle doldurulmaz. Yalnızca metin alanları, onay kutuları, seçenek düğmeleri, açılır listeler ve çoklu seçim listeleri sunulur.',
      },
      {
        q: 'Rusça, Arapça veya Çince bir form doldurabilir miyim?',
        a: 'Evet. Girilen bir değer sıradan Latin karakterlerin dışına çıkarsa, VellumPDF onu çizen bir yazı tipini gömer (Yunanca ve Kiril için Noto, Arapça için IBM Plex, Çince, Japonca ve Korece için GitHub’dan bir kez indirilen Noto CJK) ve alanların görünümünü onunla yeniden hesaplar. Hiçbir yazı tipinin çizmediği şey bir soru işaretine dönüşür ve sayfa bunu bildirir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara mengisi formulir PDF interaktif?',
        a: 'Buka PDF di alat ini: kolom teks, kotak centang, tombol radio, dan daftar drop-down pada formulir menjadi tersedia untuk diisi langsung di peramban. Setelah selesai, unduh berkas yang telah diisi.',
      },
      {
        q: 'Bisakah saya mencegah jawaban saya diubah setelah dikirim?',
        a: 'Bisa, satu opsi mengunci jawaban sebelum menghasilkan berkas akhir, yang mencegah formulir administratif, kontrak, atau kuesioner SDM diubah setelahnya.',
      },
      {
        q: 'Apakah jawaban saya pada formulir rahasia dikirim ke server?',
        a: 'Tidak, semuanya terjadi di perangkat Anda: informasi yang dimasukkan tetap lokal hingga Anda sendiri memutuskan untuk mengirim berkasnya, dan alat ini gratis.',
      },
      {
        q: 'Formulir saya berformat XFA (Adobe LiveCycle): bisakah alat ini mengisinya?',
        a: 'Tidak. Formulir XFA hanya dapat diisi dengan Adobe Acrobat, dan VellumPDF tidak memprosesnya — ini akan berarti mengirim dokumen Anda ke tempat lain, yang tidak dilakukan alat ini.',
      },
      {
        q: 'Apa yang terjadi jika PDF saya tidak mengandung kolom formulir apa pun?',
        a: 'Alat ini memberi tahu Anda bahwa itu adalah halaman biasa, bukan formulir interaktif, dan menyarankan Anda menggunakan alat penyuntingan untuk menulis di atasnya.',
      },
      {
        q: 'Formulir mengandung tombol atau kolom tanda tangan: bisakah saya mengisinya dengan alat ini?',
        a: 'Tidak, elemen ini sengaja diabaikan: tombol atau kolom tanda tangan tidak dapat diisi dengan keyboard seperti teks, kotak centang, atau daftar. Hanya kolom teks, kotak centang, tombol radio, daftar drop-down, dan daftar pilihan yang ditawarkan.',
      },
      {
        q: 'Bisakah saya mengisi formulir dalam bahasa Rusia, Arab, atau Tionghoa?',
        a: 'Bisa. Jika nilai yang dimasukkan berada di luar karakter Latin umum, VellumPDF menyematkan font yang dapat menggambarnya (Noto untuk Yunani dan Sirilik, IBM Plex untuk Arab, Noto CJK untuk Tionghoa, Jepang, dan Korea, diunduh sekali dari GitHub) dan menghitung ulang tampilan kolom dengannya. Yang tidak dapat digambar oleh font mana pun menjadi tanda tanya, dan layar akan menandainya.',
      },
    ],
    nl: [
      {
        q: 'Hoe vul ik een interactief PDF-formulier in?',
        a: 'Open de PDF in de tool: de tekstvelden, selectievakjes, keuzerondjes en keuzelijsten van het formulier kunnen rechtstreeks in de browser worden ingevuld. Download na het invullen het ingevulde bestand.',
      },
      {
        q: 'Kan ik voorkomen dat mijn antwoorden na het versturen worden gewijzigd?',
        a: 'Ja, een optie vergrendelt de antwoorden vóór het genereren van het uiteindelijke bestand, wat voorkomt dat een administratief formulier, een contract of een HR-vragenlijst achteraf wordt gewijzigd.',
      },
      {
        q: 'Worden mijn antwoorden op een vertrouwelijk formulier naar een server verzonden?',
        a: 'Nee, alles gebeurt op uw apparaat: de ingevoerde gegevens blijven lokaal totdat u zelf besluit het bestand te versturen, en de tool is gratis.',
      },
      {
        q: 'Mijn formulier is in XFA-formaat (Adobe LiveCycle): kan deze tool het invullen?',
        a: 'Nee. XFA-formulieren kunnen alleen met Adobe Acrobat worden ingevuld, en VellumPDF verwerkt ze niet — dat zou vereisen dat uw document ergens anders naartoe wordt gestuurd, iets wat de tool niet doet.',
      },
      {
        q: 'Wat gebeurt er als mijn PDF geen enkel formulierveld heeft?',
        a: 'De tool meldt dat het om een gewone pagina gaat, geen interactief formulier, en stelt voor de bewerkingstool te gebruiken om erop te schrijven.',
      },
      {
        q: 'Het formulier heeft knoppen of een handtekeningveld: kan ik die met deze tool invullen?',
        a: 'Nee, deze elementen worden bewust genegeerd: een knop of een handtekeningveld wordt niet via het toetsenbord ingevuld zoals een tekstveld, een vakje of een lijst. Er worden alleen tekstvelden, selectievakjes, keuzerondjes, keuzelijsten en optielijsten aangeboden.',
      },
      {
        q: 'Kan ik een formulier in het Russisch, Arabisch of Chinees invullen?',
        a: 'Ja. Wijkt een ingevoerde waarde af van de gangbare Latijnse tekens, dan sluit VellumPDF een lettertype in dat deze kan tekenen (Noto voor het Grieks en Cyrillisch, IBM Plex voor het Arabisch, Noto CJK voor het Chinees, Japans en Koreaans, eenmalig van GitHub gedownload) en berekent daarmee de weergave van de velden opnieuw. Wat geen enkel lettertype kan tekenen, wordt een vraagteken, en de pagina waarschuwt hiervoor.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để điền một biểu mẫu PDF tương tác?',
        a: 'Mở tệp PDF trong công cụ: các trường văn bản, hộp kiểm, nút chọn và danh sách thả xuống của biểu mẫu trở nên có thể điền trực tiếp trong trình duyệt. Sau khi hoàn tất, tải xuống tệp đã điền.',
      },
      {
        q: 'Tôi có thể ngăn không cho các câu trả lời của mình bị sửa sau khi gửi không?',
        a: 'Có, một tùy chọn sẽ khóa các câu trả lời trước khi tạo tệp cuối cùng, giúp tránh việc một biểu mẫu hành chính, một hợp đồng hoặc một bảng câu hỏi nhân sự bị chỉnh sửa về sau.',
      },
      {
        q: 'Các câu trả lời của tôi cho một biểu mẫu bảo mật có được gửi lên máy chủ không?',
        a: 'Không, mọi thứ diễn ra trên thiết bị của bạn: thông tin đã nhập vẫn ở cục bộ cho đến khi chính bạn quyết định gửi tệp, và công cụ này miễn phí.',
      },
      {
        q: 'Biểu mẫu của tôi ở định dạng XFA (Adobe LiveCycle): công cụ này có điền được không?',
        a: 'Không. Biểu mẫu XFA chỉ có thể điền bằng Adobe Acrobat, và VellumPDF không xử lý chúng — điều đó đồng nghĩa với việc gửi tài liệu của bạn đi nơi khác, điều mà công cụ này không làm.',
      },
      {
        q: 'Điều gì xảy ra nếu PDF của tôi không có trường biểu mẫu nào?',
        a: 'Công cụ sẽ báo cho bạn biết đó là một trang thông thường, không phải biểu mẫu tương tác, và đề xuất bạn dùng công cụ chỉnh sửa để viết đè lên.',
      },
      {
        q: 'Biểu mẫu có các nút hoặc một trường chữ ký: tôi có thể điền chúng bằng công cụ này không?',
        a: 'Không, những phần tử này bị bỏ qua có chủ đích: một nút hoặc một trường chữ ký không thể điền bằng bàn phím như một văn bản, một hộp kiểm hay một danh sách. Chỉ có các trường văn bản, hộp kiểm, nút chọn, danh sách thả xuống và danh sách tùy chọn được hỗ trợ.',
      },
      {
        q: 'Tôi có thể điền một biểu mẫu bằng tiếng Nga, tiếng Ả Rập hoặc tiếng Trung không?',
        a: 'Có. Nếu một giá trị nhập vào vượt ra ngoài các ký tự Latinh thông thường, VellumPDF sẽ nhúng một phông chữ có thể vẽ được nó (Noto cho tiếng Hy Lạp và chữ Kirin, IBM Plex cho tiếng Ả Rập, Noto CJK cho tiếng Trung, tiếng Nhật và tiếng Hàn, được tải về một lần từ GitHub) và tính toán lại giao diện của các trường bằng phông chữ đó. Những gì không phông chữ nào vẽ được sẽ trở thành dấu chấm hỏi, và màn hình sẽ báo điều đó.',
      },
    ],
  },
  metadonnees: {
    fr: [
      {
        q: 'Comment modifier le titre ou l’auteur d’un PDF ?',
        a: 'Ouvrez le fichier dans l’outil : les métadonnées existantes (titre, auteur, sujet, mots-clés) s’affichent et sont modifiables directement. Corrigez les champs souhaités puis téléchargez le PDF mis à jour.',
      },
      {
        q: 'Puis-je effacer le nom d’un logiciel ou d’un auteur resté par inadvertance dans un PDF ?',
        a: 'Oui. Chaque champ peut être vidé, et le bouton « Tout effacer » vide d’un coup le titre, l’auteur, le sujet, les mots-clés et le créateur. À l’enregistrement, il retire aussi le producteur, les dates de création et de modification, les autres entrées et le flux de métadonnées XMP que Word ou Acrobat ajoutent souvent.',
      },
      {
        q: 'La modification des métadonnées nécessite-t-elle d’envoyer le fichier en ligne ?',
        a: 'Non, la lecture et l’écriture des métadonnées se font dans votre navigateur, sans transmission du document à un tiers, et l’outil est gratuit à l’usage.',
      },
          {
        q: 'Quels champs peut-on modifier ?',
        a: 'Le titre, l’auteur, le sujet, les mots-clés et le créateur, ainsi que la langue déclarée du document et l’option qui affiche ce titre dans le lecteur plutôt que le nom du fichier. Les cinq premiers sont les champs que lisent les moteurs de recherche documentaire, les bibliothèques et la plupart des gestionnaires de documents — d’où l’intérêt de les remplir correctement avant de déposer un mémoire ou de publier un rapport.',
      },
      {
        q: 'Le titre affiché par le lecteur vient-il du nom du fichier ?',
        a: 'Pas toujours, et c’est la source de confusion la plus fréquente. Beaucoup de lecteurs affichent le champ « titre » interne, pas le nom du fichier. Un rapport nommé proprement sur le disque peut donc s’ouvrir sous le titre du modèle Word dont il est issu, parfois celui d’un client précédent.',
      },
      {
        q: 'Modifier les métadonnées suffit-il à anonymiser un document ?',
        a: 'Non. Les champs visibles sont nettoyés, mais le contenu de la page reste tel quel, et d’autres traces peuvent subsister ailleurs dans le fichier. Pour retirer une information du texte, il faut la caviarder ; pour retirer les mécanismes d’automatisation, il faut nettoyer le fichier.',
      },
    ],
    de: [
      {
        q: 'Wie ändert man den Titel oder Autor eines PDF?',
        a: 'Öffnen Sie die Datei im Werkzeug: Die vorhandenen Metadaten (Titel, Autor, Thema, Schlagwörter) werden angezeigt und sind direkt bearbeitbar. Korrigieren Sie die gewünschten Felder und laden Sie das aktualisierte PDF herunter.',
      },
      {
        q: 'Kann ich den Namen einer Software oder eines Autors löschen, der versehentlich im PDF stehen geblieben ist?',
        a: 'Ja. Jedes Feld kann geleert werden, und die Schaltfläche «Alles löschen» leert Titel, Autor, Betreff, Schlagwörter und Ersteller auf einmal. Beim Speichern entfernt sie zudem Hersteller, Erstellungs- und Änderungsdatum, weitere Einträge und den XMP-Metadaten-Stream, den Word oder Acrobat oft hinzufügen.',
      },
      {
        q: 'Muss die Datei zur Änderung der Metadaten online übertragen werden?',
        a: 'Nein, Lesen und Schreiben der Metadaten erfolgen in Ihrem Browser, ohne Übermittlung des Dokuments an Dritte, und das Werkzeug ist kostenlos nutzbar.',
      },
          {
        q: 'Welche Felder lassen sich ändern?',
        a: 'Titel, Autor, Thema, Stichwörter und Ersteller, dazu die angegebene Sprache des Dokuments und die Option, die diesen Titel im Lesegerät statt des Dateinamens anzeigt. Die ersten fünf sind die Felder, die Dokumentsuchmaschinen, Bibliotheken und die meisten Dokumentenverwaltungen auslesen — ein Grund, sie vor der Abgabe einer Arbeit oder der Veröffentlichung eines Berichts sauber auszufüllen.',
      },
      {
        q: 'Stammt der vom Lesegerät angezeigte Titel aus dem Dateinamen?',
        a: 'Nicht immer, und das ist die häufigste Verwechslung. Viele Lesegeräte zeigen das interne Feld «Titel», nicht den Dateinamen. Ein sauber benannter Bericht kann sich also unter dem Titel der Word-Vorlage öffnen, aus der er entstanden ist, mitunter dem eines früheren Kunden.',
      },
      {
        q: 'Genügt das Ändern der Metadaten, um ein Dokument zu anonymisieren?',
        a: 'Nein. Die sichtbaren Felder werden bereinigt, der Seiteninhalt bleibt aber, wie er ist, und anderswo in der Datei können weitere Spuren bleiben. Um eine Information aus dem Text zu entfernen, muss man sie schwärzen; um Automatisierungsmechanismen zu entfernen, muss man die Datei bereinigen.',
      },
    ],
    it: [
      {
        q: 'Come si modifica il titolo o l’autore di un PDF?',
        a: 'Apra il file nello strumento: i metadati esistenti (titolo, autore, oggetto, parole chiave) vengono mostrati e sono modificabili direttamente. Corregga i campi desiderati e scarichi il PDF aggiornato.',
      },
      {
        q: 'Posso cancellare il nome di un software o di un autore rimasto per errore nel PDF?',
        a: 'Sì. Ogni campo può essere svuotato, e il pulsante «Cancella tutto» svuota in un colpo titolo, autore, oggetto, parole chiave e creatore. Al salvataggio rimuove anche il produttore, le date di creazione e di modifica, le altre voci e il flusso di metadati XMP che Word o Acrobat aggiungono spesso.',
      },
      {
        q: 'La modifica dei metadati richiede l’invio del file online?',
        a: 'No, la lettura e la scrittura dei metadati avvengono nel Suo browser, senza trasmissione del documento a terzi, e lo strumento è gratuito.',
      },
          {
        q: 'Quali campi si possono modificare?',
        a: 'Titolo, autore, oggetto, parole chiave e creatore, oltre alla lingua dichiarata del documento e all’opzione che mostra questo titolo nel lettore al posto del nome del file. I primi cinque sono i campi che leggono i motori di ricerca documentale, le biblioteche e la maggior parte dei gestori documentali — da cui l’interesse a compilarli correttamente prima di depositare una tesi o pubblicare un rapporto.',
      },
      {
        q: 'Il titolo mostrato dal lettore viene dal nome del file?',
        a: 'Non sempre, ed è la confusione più frequente. Molti lettori mostrano il campo «titolo» interno, non il nome del file. Un rapporto nominato con cura sul disco può quindi aprirsi con il titolo del modello Word da cui proviene, a volte quello di un cliente precedente.',
      },
      {
        q: 'Modificare i metadati basta ad anonimizzare un documento?',
        a: 'No. I campi visibili vengono puliti, ma il contenuto della pagina resta tale, e altre tracce possono sussistere altrove nel file. Per togliere un’informazione dal testo bisogna oscurarla; per togliere i meccanismi di automazione bisogna pulire il file.',
      },
    ],
    en: [
      {
        q: 'How do you change a PDF’s title or author?',
        a: 'Open the file in the tool: the existing metadata (title, author, subject, keywords) is displayed and directly editable. Correct the fields you want, then download the updated PDF.',
      },
      {
        q: 'Can I erase the name of a piece of software or an author left in a PDF by accident?',
        a: 'Yes. Each field can be emptied, and the “Clear all” button empties the title, author, subject, keywords and creator in one go. On save, it also removes the producer, the creation and modification dates, any other entries and the XMP metadata stream that Word or Acrobat often add.',
      },
      {
        q: 'Does editing metadata require uploading the file online?',
        a: 'No, reading and writing metadata happens in your browser, with no transmission of the document to a third party, and the tool is free to use.',
      },
          {
        q: 'Which fields can be edited?',
        a: 'Title, author, subject, keywords and creator, plus the document’s declared language and the option that shows this title in the reader instead of the file name. The first five are the fields read by document search engines, libraries and most document management systems — a good reason to fill them properly before submitting a thesis or publishing a report.',
      },
      {
        q: 'Does the title a reader displays come from the file name?',
        a: 'Not always, and this is the most common confusion. Many readers show the internal “title” field, not the file name. A neatly named report can therefore open under the title of the Word template it came from, sometimes a previous client’s.',
      },
      {
        q: 'Is editing metadata enough to anonymise a document?',
        a: 'No. The visible fields are cleaned, but the page content stays as it is, and other traces may remain elsewhere in the file. To remove information from the text you have to redact it; to remove automation mechanisms you have to clean the file.',
      },
    ],
    es: [
      {
        q: '¿Cómo modificar el título o el autor de un PDF?',
        a: 'Abra el archivo en la herramienta: los metadatos existentes (título, autor, tema, palabras clave) se muestran y son directamente editables. Corrija los campos deseados y luego descargue el PDF actualizado.',
      },
      {
        q: '¿Puedo borrar el nombre de un software o de un autor que quedó por descuido en un PDF?',
        a: 'Sí. Cada campo puede vaciarse, y el botón «Borrar todo» vacía de una vez el título, el autor, el asunto, las palabras clave y el creador. Al guardar, retira también el productor, las fechas de creación y de modificación, las demás entradas y el flujo de metadatos XMP que Word o Acrobat suelen añadir.',
      },
      {
        q: '¿La modificación de los metadatos requiere enviar el archivo en línea?',
        a: 'No, la lectura y la escritura de los metadatos se hacen en su navegador, sin transmisión del documento a un tercero, y la herramienta es gratuita de usar.',
      },
      {
        q: '¿Qué campos se pueden modificar?',
        a: 'El título, el autor, el tema, las palabras clave y el creador, así como el idioma declarado del documento y la opción que muestra este título en el lector en lugar del nombre del archivo. Los cinco primeros son los campos que leen los motores de búsqueda documental, las bibliotecas y la mayoría de los gestores documentales — de ahí el interés de rellenarlos correctamente antes de entregar una tesis o publicar un informe.',
      },
      {
        q: '¿El título mostrado por el lector proviene del nombre del archivo?',
        a: 'No siempre, y esta es la confusión más frecuente. Muchos lectores muestran el campo interno «título», no el nombre del archivo. Un informe correctamente nombrado en el disco puede así abrirse con el título de la plantilla Word de la que proviene, a veces el de un cliente anterior.',
      },
      {
        q: '¿Basta con modificar los metadatos para anonimizar un documento?',
        a: 'No. Los campos visibles se limpian, pero el contenido de la página permanece tal cual, y pueden subsistir otras huellas en otras partes del archivo. Para retirar una información del texto hay que censurarla; para retirar los mecanismos de automatización hay que limpiar el archivo.',
      },
    ],
    pt: [
      {
        q: 'Como alterar o título ou o autor de um PDF?',
        a: 'Abra o arquivo na ferramenta: os metadados existentes (título, autor, assunto, palavras-chave) são exibidos e diretamente editáveis. Corrija os campos desejados e depois baixe o PDF atualizado.',
      },
      {
        q: 'Posso apagar o nome de um programa ou de um autor que ficou por descuido em um PDF?',
        a: 'Sim. Cada campo pode ser esvaziado, e o botão «Apagar tudo» esvazia de uma vez o título, o autor, o assunto, as palavras-chave e o criador. Ao salvar, ele também remove o produtor, as datas de criação e de modificação, as demais entradas e o fluxo de metadados XMP que o Word ou o Acrobat costumam acrescentar.',
      },
      {
        q: 'A alteração dos metadados exige enviar o arquivo on-line?',
        a: 'Não, a leitura e a escrita dos metadados são feitas no seu navegador, sem transmissão do documento a um terceiro, e a ferramenta é gratuita.',
      },
      {
        q: 'Quais campos podem ser alterados?',
        a: 'O título, o autor, o assunto, as palavras-chave e o criador, além do idioma declarado do documento e da opção que exibe esse título no leitor em vez do nome do arquivo. Os cinco primeiros são os campos lidos pelos mecanismos de busca documental, pelas bibliotecas e pela maioria dos sistemas de gestão de documentos — daí o interesse em preenchê-los corretamente antes de entregar uma tese ou publicar um relatório.',
      },
      {
        q: 'O título exibido pelo leitor vem do nome do arquivo?',
        a: 'Nem sempre, e essa é a confusão mais frequente. Muitos leitores exibem o campo interno «título», não o nome do arquivo. Um relatório com nome correto no disco pode assim abrir com o título do modelo Word de onde veio, às vezes o de um cliente anterior.',
      },
      {
        q: 'Basta alterar os metadados para anonimizar um documento?',
        a: 'Não. Os campos visíveis são limpos, mas o conteúdo da página permanece como está, e outros vestígios podem subsistir em outras partes do arquivo. Para remover uma informação do texto é preciso ocultá-la; para remover os mecanismos de automação é preciso limpar o arquivo.',
      },
    ],
    hi: [
      {
        q: 'PDF का शीर्षक या लेखक कैसे बदलें?',
        a: 'फ़ाइल को टूल में खोलें: मौजूदा मेटाडेटा (शीर्षक, लेखक, विषय, कीवर्ड) दिखते हैं और सीधे बदले जा सकते हैं। मनचाहे फ़ील्ड सुधारें और अपडेट की गई PDF डाउनलोड करें।',
      },
      {
        q: 'क्या मैं PDF में ग़लती से रह गया किसी सॉफ़्टवेयर या लेखक का नाम मिटा सकता हूँ?',
        a: 'हाँ। हर फ़ील्ड ख़ाली किया जा सकता है, और “सब मिटाएँ” बटन शीर्षक, लेखक, विषय, कीवर्ड और निर्माता को एक साथ ख़ाली कर देता है। सहेजते समय वह प्रोड्यूसर, बनाने और बदलने की तारीख़ें, बाकी प्रविष्टियाँ और XMP मेटाडेटा धारा भी हटा देता है, जिसे Word या Acrobat अक्सर जोड़ते हैं।',
      },
      {
        q: 'क्या मेटाडेटा बदलने के लिए फ़ाइल ऑनलाइन भेजनी पड़ती है?',
        a: 'नहीं, मेटाडेटा पढ़ना और लिखना आपके ब्राउज़र में होता है, दस्तावेज़ किसी तीसरे पक्ष को भेजे बिना, और टूल उपयोग में मुफ़्त है।',
      },
      {
        q: 'कौन-से फ़ील्ड बदले जा सकते हैं?',
        a: 'शीर्षक, लेखक, विषय, कीवर्ड और निर्माता, साथ ही दस्तावेज़ की घोषित भाषा और वह विकल्प जो रीडर में फ़ाइल के नाम की जगह यह शीर्षक दिखाता है। पहले पाँच वे फ़ील्ड हैं जिन्हें दस्तावेज़ों की खोज के इंजन, पुस्तकालय और ज़्यादातर दस्तावेज़ प्रबंधक पढ़ते हैं — इसलिए शोध-प्रबंध जमा करने या रिपोर्ट प्रकाशित करने से पहले उन्हें ठीक से भरना काम का है।',
      },
      {
        q: 'क्या रीडर में दिखने वाला शीर्षक फ़ाइल के नाम से आता है?',
        a: 'हमेशा नहीं, और भ्रम का सबसे आम स्रोत यही है। कई रीडर फ़ाइल का नाम नहीं, आंतरिक “शीर्षक” फ़ील्ड दिखाते हैं। इसलिए डिस्क पर साफ़ नाम वाली रिपोर्ट उस Word टेम्पलेट के शीर्षक से खुल सकती है जिससे वह बनी है, कभी-कभी किसी पिछले ग्राहक के शीर्षक से।',
      },
      {
        q: 'क्या मेटाडेटा बदलना दस्तावेज़ को गुमनाम बनाने के लिए काफ़ी है?',
        a: 'नहीं। दिखने वाले फ़ील्ड साफ़ हो जाते हैं, पर पृष्ठ की सामग्री जैसी है वैसी रहती है, और फ़ाइल में कहीं और दूसरे निशान बचे रह सकते हैं। टेक्स्ट से कोई जानकारी हटाने के लिए उसे रिडैक्ट करना होगा; स्वचालन की व्यवस्थाएँ हटाने के लिए फ़ाइल को साफ़ करना होगा।',
      },
    ],
    ar: [
      {
        q: 'كيف أعدّل عنوان ملف PDF أو مؤلفه؟',
        a: 'افتح الملف في الأداة: تظهر البيانات الوصفية الموجودة (العنوان والمؤلف والموضوع والكلمات المفتاحية) وهي قابلة للتعديل مباشرة. صحّح الحقول المطلوبة ثم نزّل ملف PDF المحدَّث.',
      },
      {
        q: 'هل يمكنني محو اسم برنامج أو مؤلف بقي سهوًا في ملف PDF؟',
        a: 'نعم. يمكن تفريغ كل حقل، ويفرّغ الزر «مسح الكل» دفعة واحدة العنوان والمؤلف والموضوع والكلمات المفتاحية والمنشئ. وعند الحفظ، يزيل أيضًا جهة الإنتاج وتواريخ الإنشاء والتعديل والإدخالات الأخرى وتدفق البيانات الوصفية XMP الذي يضيفه Word أو Acrobat غالبًا.',
      },
      {
        q: 'هل يتطلب تعديل البيانات الوصفية إرسال الملف عبر الإنترنت؟',
        a: 'لا، تجري قراءة البيانات الوصفية وكتابتها داخل متصفحك، دون إرسال المستند إلى طرف ثالث، والأداة مجانية الاستخدام.',
      },
      {
        q: 'ما الحقول التي يمكن تعديلها؟',
        a: 'العنوان والمؤلف والموضوع والكلمات المفتاحية والمنشئ، إضافة إلى اللغة المعلنة للمستند والخيار الذي يعرض هذا العنوان في القارئ بدل اسم الملف. والحقول الخمسة الأولى هي التي تقرؤها محركات البحث الوثائقي والمكتبات ومعظم برامج إدارة المستندات — ومن هنا أهمية تعبئتها جيدًا قبل إيداع رسالة أو نشر تقرير.',
      },
      {
        q: 'هل العنوان الذي يعرضه القارئ يأتي من اسم الملف؟',
        a: 'ليس دائمًا، وهذا أكثر مصادر الالتباس شيوعًا. فكثير من القارئات تعرض حقل «العنوان» الداخلي لا اسم الملف. وقد يُفتح تقرير سُمّي بشكل سليم على القرص تحت عنوان قالب Word الذي نشأ منه، وأحيانًا عنوان عميل سابق.',
      },
      {
        q: 'هل يكفي تعديل البيانات الوصفية لإخفاء هوية مستند؟',
        a: 'لا. تُنظَّف الحقول المرئية، لكن محتوى الصفحة يبقى كما هو، وقد تبقى آثار أخرى في أماكن أخرى من الملف. ولإزالة معلومة من النص، يجب تسويدها؛ ولإزالة آليات الأتمتة، يجب تنظيف الملف.',
      },
    ],
    th: [
      {
        q: 'แก้ไขชื่อเรื่องหรือผู้เขียนของ PDF ได้อย่างไร',
        a: 'เปิดไฟล์ในเครื่องมือ เมทาดาทาที่มีอยู่ (ชื่อเรื่อง ผู้เขียน หัวข้อ คำสำคัญ) จะแสดงและแก้ไขได้โดยตรง แก้ช่องที่ต้องการแล้วดาวน์โหลด PDF ที่อัปเดต',
      },
      {
        q: 'ลบชื่อซอฟต์แวร์หรือผู้เขียนที่หลงเหลืออยู่โดยไม่ได้ตั้งใจใน PDF ได้หรือไม่',
        a: 'ได้ แต่ละช่องล้างให้ว่างได้ และปุ่ม “ล้างทั้งหมด” ล้างชื่อเรื่อง ผู้เขียน หัวข้อ คำสำคัญ และผู้สร้างในครั้งเดียว เมื่อบันทึก จะลบผู้ผลิต วันที่สร้างและแก้ไข รายการอื่น ๆ และสตรีมเมทาดาทา XMP ที่ Word หรือ Acrobat มักเพิ่มด้วย',
      },
      {
        q: 'การแก้ไขเมทาดาทาต้องส่งไฟล์ออนไลน์หรือไม่',
        a: 'ไม่ การอ่านและการเขียนเมทาดาทาทำในเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสารให้บุคคลที่สาม และเครื่องมือใช้ฟรี',
      },
      {
        q: 'แก้ไขช่องใดได้บ้าง',
        a: 'ชื่อเรื่อง ผู้เขียน หัวข้อ คำสำคัญ และผู้สร้าง รวมถึงภาษาที่ระบุของเอกสารและตัวเลือกที่แสดงชื่อเรื่องนั้นในโปรแกรมอ่านแทนชื่อไฟล์ ห้าช่องแรกคือช่องที่เสิร์ชเอนจินเอกสาร ห้องสมุด และโปรแกรมจัดการเอกสารส่วนใหญ่อ่าน จึงควรกรอกให้ถูกต้องก่อนยื่นวิทยานิพนธ์หรือเผยแพร่รายงาน',
      },
      {
        q: 'ชื่อเรื่องที่โปรแกรมอ่านแสดงมาจากชื่อไฟล์หรือไม่',
        a: 'ไม่เสมอไป และเป็นต้นเหตุของความสับสนที่พบบ่อยที่สุด โปรแกรมอ่านจำนวนมากแสดงช่อง “ชื่อเรื่อง” ภายใน ไม่ใช่ชื่อไฟล์ รายงานที่ตั้งชื่อเรียบร้อยบนดิสก์จึงอาจเปิดขึ้นมาด้วยชื่อเรื่องของแม่แบบ Word ที่สร้างมา ซึ่งบางครั้งเป็นของลูกค้ารายก่อน',
      },
      {
        q: 'การแก้ไขเมทาดาทาพอที่จะทำให้เอกสารไม่ระบุตัวตนหรือไม่',
        a: 'ไม่ ช่องที่มองเห็นถูกทำความสะอาด แต่เนื้อหาของหน้ายังคงเดิม และร่องรอยอื่นอาจหลงเหลือที่อื่นในไฟล์ หากต้องการนำข้อมูลออกจากข้อความ ต้องปกปิดข้อมูล หากต้องการนำกลไกอัตโนมัติออก ต้องล้างข้อมูลอันตรายของไฟล์',
      },
    ],
    ja: [
      {
        q: 'PDFのタイトルや作成者を変更するには？',
        a: 'ツールでファイルを開くと、既存のメタデータ（タイトル、作成者、件名、キーワード）が表示され、そのまま編集できます。希望する欄を直して、更新後のPDFをダウンロードします。',
      },
      {
        q: 'PDFにうっかり残っている、ソフトの名前や作成者の名前を、消せますか？',
        a: 'はい。各欄は空にでき、「すべて消去」のボタンは、タイトル、作成者、件名、キーワード、作成アプリを、一度に空にします。保存すると、PDF変換ソフト、作成日と更新日、その他の項目、そしてWordやAcrobatがよく付け加えるXMPメタデータのストリームも取り除きます。',
      },
      {
        q: 'メタデータの変更には、ファイルをオンラインに送る必要がありますか？',
        a: 'いいえ。メタデータの読み取りと書き込みは、お使いのブラウザー内で行われ、ドキュメントが第三者に送信されることはありません。ツールは無料です。',
      },
      {
        q: 'どの項目を変更できますか？',
        a: 'タイトル、作成者、件名、キーワード、作成アプリに加えて、ドキュメントの宣言された言語と、ファイル名の代わりにそのタイトルをビューアーに表示させるオプションです。最初の5つは、文書検索エンジン、図書館、そしてほとんどの文書管理システムが読み取る項目です。そのため、論文を提出したり、報告書を公開したりする前に、正しく入力しておくことに意味があります。',
      },
      {
        q: 'ビューアーに表示されるタイトルは、ファイル名から来ますか？',
        a: 'いつもそうとは限らず、これが最もよくある混乱です。多くのビューアーは、ファイル名ではなく、内部の「タイトル」の項目を表示します。ディスク上で正しい名前が付いた報告書が、元になったWordのテンプレートのタイトル、ときには前の顧客のタイトルで開くことがあります。',
      },
      {
        q: 'メタデータを変えるだけで、ドキュメントを匿名にできますか？',
        a: 'いいえ。見える項目はきれいになりますが、ページの内容はそのままで、ほかの痕跡が、ファイルのほかの場所に残っていることがあります。テキストの情報を消すには、墨消しが必要です。自動化の仕組みを取り除くには、ファイルのクリーンアップが必要です。',
      },
    ],
    uk: [
      {
        q: 'Як змінити заголовок чи автора PDF?',
        a: 'Відкрийте файл в інструменті: наявні метадані (заголовок, автор, тема, ключові слова) показуються й безпосередньо піддаються редагуванню. Виправте потрібні поля, а потім завантажте оновлений PDF.',
      },
      {
        q: 'Чи можна стерти імʼя програми чи автора, що залишилося в PDF через недогляд?',
        a: 'Так. Кожне поле можна очистити, а кнопка «Стерти все» одразу очищає заголовок, автора, тему, ключові слова та творця. Під час збереження вона також прибирає виробника, дати створення й зміни, інші записи та потік метаданих XMP, які Word чи Acrobat часто додають.',
      },
      {
        q: 'Чи зміна метаданих потребує надсилання файлу онлайн?',
        a: 'Ні, читання й запис метаданих відбуваються у Вашому браузері, без передавання документа третій стороні, а інструмент безкоштовний у користуванні.',
      },
      {
        q: 'Які поля можна змінювати?',
        a: 'Заголовок, автора, тему, ключові слова та творця, а також оголошену мову документа й опцію, яка показує цей заголовок у переглядачі замість імені файлу. Перші пʼять — це поля, які читають пошукові системи документів, бібліотеки та більшість менеджерів документів, звідси користь від їх правильного заповнення перед поданням дипломної роботи чи публікацією звіту.',
      },
      {
        q: 'Чи заголовок, який показує переглядач, походить від імені файлу?',
        a: 'Не завжди, і це найпоширеніше джерело плутанини. Багато переглядачів показують внутрішнє поле «заголовок», а не імʼя файлу. Тому звіт, охайно названий на диску, може відкритися під заголовком шаблону Word, з якого він походить, іноді навіть попереднього клієнта.',
      },
      {
        q: 'Чи достатньо змінити метадані, щоб анонімізувати документ?',
        a: 'Ні. Видимі поля очищуються, але вміст сторінки залишається як є, а інші сліди можуть зберігатися деінде у файлі. Щоб прибрати відомість із тексту, її треба приховати; щоб прибрати механізми автоматизації, треба очистити файл.',
      },
    ],
    ko: [
      {
        q: 'PDF의 제목이나 작성자를 바꾸려면 어떻게 하나요?',
        a: '도구에서 파일을 여세요. 기존 메타데이터(제목, 작성자, 주제, 키워드)가 표시되며 바로 편집할 수 있습니다. 원하는 필드를 수정한 다음 갱신된 PDF를 내려받으세요.',
      },
      {
        q: 'PDF에 실수로 남은 프로그램 이름이나 작성자 이름을 지울 수 있나요?',
        a: '네. 각 필드를 비울 수 있으며, 「모두 지우기」 버튼은 제목, 작성자, 주제, 키워드, 작성 프로그램을 한꺼번에 비웁니다. 저장할 때 생성 프로그램, 생성 및 수정 날짜, 나머지 항목, 그리고 Word나 Acrobat이 흔히 추가하는 XMP 메타데이터 스트림도 함께 제거합니다.',
      },
      {
        q: '메타데이터를 바꾸려면 파일을 온라인으로 보내야 하나요?',
        a: '아니요, 메타데이터의 읽기와 쓰기는 문서를 제3자에게 전송하지 않고 브라우저에서 이루어지며, 도구는 무료입니다.',
      },
      {
        q: '어떤 필드를 수정할 수 있나요?',
        a: '제목, 작성자, 주제, 키워드, 작성 프로그램과 함께 문서에 선언된 언어, 그리고 뷰어에서 파일 이름 대신 이 제목을 표시하는 옵션입니다. 앞의 다섯 가지는 문서 검색 엔진, 도서관, 대부분의 문서 관리 시스템이 읽는 필드이므로, 논문을 제출하거나 보고서를 게시하기 전에 올바르게 채워 두면 좋습니다.',
      },
      {
        q: '뷰어에 표시되는 제목은 파일 이름에서 오나요?',
        a: '항상 그렇지는 않으며, 가장 흔한 혼동입니다. 많은 뷰어는 파일 이름이 아니라 내부 「제목」 필드를 표시합니다. 디스크에서 이름이 올바른 보고서가 원래 만들어진 Word 서식의 제목, 때로는 이전 고객의 제목으로 열릴 수 있습니다.',
      },
      {
        q: '메타데이터만 바꾸면 문서를 익명화할 수 있나요?',
        a: '아니요. 보이는 필드는 정리되지만 페이지의 내용은 그대로이며, 파일의 다른 부분에 다른 흔적이 남아 있을 수 있습니다. 텍스트에서 정보를 없애려면 가리기를 해야 하고, 자동 실행 기능을 없애려면 파일을 정리해야 합니다.',
      },
    ],
    ru: [
      {
        q: 'Как изменить название или автора PDF?',
        a: 'Откройте файл в инструменте: имеющиеся метаданные (название, автор, тема, ключевые слова) отображаются и редактируются прямо тут. Исправьте нужные поля, затем скачайте обновлённый PDF.',
      },
      {
        q: 'Можно ли стереть имя программы или автора, случайно оставшееся в PDF?',
        a: 'Да. Каждое поле можно очистить, а кнопка «Стереть всё» разом очищает название, автора, тему, ключевые слова и создателя. При сохранении она убирает также производителя, даты создания и изменения, прочие записи и поток метаданных XMP, которые часто добавляют Word или Acrobat.',
      },
      {
        q: 'Нужно ли для изменения метаданных отправлять файл в интернет?',
        a: 'Нет, чтение и запись метаданных выполняются в вашем браузере, без передачи документа третьей стороне, а инструмент бесплатен в использовании.',
      },
      {
        q: 'Какие поля можно изменять?',
        a: 'Название, автора, тему, ключевые слова и создателя, а также указанный язык документа и параметр, который показывает это название в программе просмотра вместо имени файла. Первые пять — это поля, которые читают поисковые системы по документам, библиотеки и большинство менеджеров документов, — отсюда польза от их правильного заполнения перед сдачей дипломной работы или публикацией отчёта.',
      },
      {
        q: 'Берётся ли название, показываемое программой просмотра, из имени файла?',
        a: 'Не всегда, и это самый частый источник путаницы. Многие программы просмотра показывают внутреннее поле «название», а не имя файла. Отчёт, аккуратно названный на диске, может поэтому открываться под названием шаблона Word, из которого он создан, а иногда и под названием предыдущего клиента.',
      },
      {
        q: 'Достаточно ли изменить метаданные, чтобы обезличить документ?',
        a: 'Нет. Видимые поля очищаются, но содержимое страницы остаётся как есть, а другие следы могут сохраняться в другом месте файла. Чтобы убрать сведения из текста, их нужно скрыть; чтобы убрать механизмы автоматизации, нужно очистить файл.',
      },
    ],
    zh: [
      {
        q: '如何修改 PDF 的标题或作者？',
        a: '在工具中打开文件：已有的元数据（标题、作者、主题、关键词）会显示出来，并且可以直接修改。更正想要的字段，然后下载更新后的 PDF。',
      },
      {
        q: '我可以清除不小心留在 PDF 中的软件名称或作者姓名吗？',
        a: '可以。每个字段都可以清空，“全部清除”按钮会一次性清空标题、作者、主题、关键词和创建程序。保存时，它还会移除生成程序、创建和修改日期、其他条目，以及 Word 或 Acrobat 经常添加的 XMP 元数据流。',
      },
      {
        q: '修改元数据需要把文件发送到网上吗？',
        a: '不需要，元数据的读取和写入都在您的浏览器中进行，不会把文档传输给第三方，而且这个工具使用免费。',
      },
      {
        q: '可以修改哪些字段？',
        a: '标题、作者、主题、关键词和创建程序，以及文档所声明的语言，还有一个选项，让阅读器显示这个标题，而不是文件名。前五个字段，是文献检索引擎、图书馆和大多数文档管理器会读取的——因此在提交论文或发布报告之前，正确填写它们很有价值。',
      },
      {
        q: '阅读器显示的标题，是来自文件名吗？',
        a: '不一定，这是最常见的困惑来源。许多阅读器显示的是内部的“标题”字段，而不是文件名。因此，一份在磁盘上命名得很规范的报告，打开时可能显示的是它所来自的 Word 模板的标题，有时甚至是上一位客户的名字。',
      },
      {
        q: '修改元数据，就足以让文档匿名了吗？',
        a: '不够。可见的字段被清理了，但页面的内容保持原样，文件的其他地方可能还留有别的痕迹。要从文字中去除某项信息，必须将其涂黑；要去除自动化机制，必须清理文件。',
      },
    ],
    pl: [
      {
        q: 'Jak zmienić tytuł lub autora pliku PDF?',
        a: 'Otwórz plik w narzędziu: istniejące metadane (tytuł, autor, temat, słowa kluczowe) są wyświetlane i bezpośrednio edytowalne. Popraw żądane pola, a następnie pobierz zaktualizowany plik PDF.',
      },
      {
        q: 'Czy mogę usunąć nazwę programu albo autora, która przypadkowo została w pliku PDF?',
        a: 'Tak. Każde pole można wyczyścić, a przycisk „Wyczyść wszystko” od razu czyści tytuł, autora, temat, słowa kluczowe i twórcę. Przy zapisie usuwa też producenta, daty utworzenia i modyfikacji, pozostałe wpisy oraz strumień metadanych XMP, które Word lub Acrobat zwykle dodają.',
      },
      {
        q: 'Czy zmiana metadanych wymaga wysłania pliku online?',
        a: 'Nie, odczyt i zapis metadanych odbywa się w Twojej przeglądarce, bez przekazywania dokumentu osobie trzeciej, a narzędzie jest darmowe.',
      },
      {
        q: 'Które pola można zmienić?',
        a: 'Tytuł, autora, temat, słowa kluczowe i twórcę, a także zadeklarowany język dokumentu oraz opcję wyświetlającą ten tytuł w czytniku zamiast nazwy pliku. Pierwsze pięć to pola odczytywane przez wyszukiwarki dokumentów, biblioteki i większość systemów zarządzania dokumentami — stąd warto je poprawnie wypełnić przed przekazaniem pracy dyplomowej albo publikacją raportu.',
      },
      {
        q: 'Czy tytuł wyświetlany przez czytnik pochodzi z nazwy pliku?',
        a: 'Nie zawsze, i to najczęstsze nieporozumienie. Wiele czytników wyświetla wewnętrzne pole „tytuł”, a nie nazwę pliku. Raport o poprawnej nazwie na dysku może więc otworzyć się z tytułem szablonu Worda, z którego powstał, czasem tytułem poprzedniego klienta.',
      },
      {
        q: 'Czy wystarczy zmienić metadane, aby zanonimizować dokument?',
        a: 'Nie. Widoczne pola są czyszczone, ale treść strony pozostaje bez zmian, a inne ślady mogą pozostać w innych częściach pliku. Aby usunąć informację z tekstu, trzeba ją zaczernić; aby usunąć mechanizmy automatyzacji, trzeba wyczyścić plik.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’in başlığı veya yazarı nasıl değiştirilir?',
        a: 'Dosyayı araçta açın: mevcut meta veriler (başlık, yazar, konu, anahtar kelimeler) gösterilir ve doğrudan düzenlenebilir. İstenen alanları düzeltin, ardından güncellenmiş PDF’i indirin.',
      },
      {
        q: 'Dikkatsizlikle bir PDF’te kalan bir program veya yazar adını silebilir miyim?',
        a: 'Evet. Her alan boşaltılabilir, ve «Tümünü sil» düğmesi başlığı, yazarı, konuyu, anahtar kelimeleri ve oluşturanı tek seferde boşaltır. Kaydedilirken, Word’ün veya Acrobat’ın genellikle eklediği üreticiyi, oluşturma ve değiştirme tarihlerini, diğer girişleri ve XMP meta veri akışını da kaldırır.',
      },
      {
        q: 'Meta verileri değiştirmek dosyayı çevrimiçi göndermeyi gerektirir mi?',
        a: 'Hayır, meta verilerin okunması ve yazılması tarayıcınızda yapılır, belgenin üçüncü bir tarafa iletimi olmadan, ve araç ücretsizdir.',
      },
      {
        q: 'Hangi alanlar değiştirilebilir?',
        a: 'Başlık, yazar, konu, anahtar kelimeler ve oluşturan, ayrıca belgenin bildirilen dili ve bu başlığı dosya adı yerine okuyucuda gösteren seçenek. İlk beşi, belge arama motorları, kütüphaneler ve çoğu belge yönetim sistemi tarafından okunan alanlardır — bir tezi teslim etmeden veya bir raporu yayımlamadan önce bunları doğru doldurmanın önemi buradan gelir.',
      },
      {
        q: 'Okuyucunun gösterdiği başlık dosya adından mı geliyor?',
        a: 'Her zaman değil, ve bu en yaygın karışıklıktır. Birçok okuyucu, dosya adı yerine dahili «başlık» alanını gösterir. Diskte doğru adı olan bir rapor, böylece geldiği Word şablonunun başlığıyla, bazen önceki bir müşterininkiyle açılabilir.',
      },
      {
        q: 'Bir belgeyi anonimleştirmek için meta verileri değiştirmek yeterli mi?',
        a: 'Hayır. Görünen alanlar temizlenir, ancak sayfanın içeriği olduğu gibi kalır ve dosyanın diğer bölümlerinde başka izler kalabilir. Metinden bir bilgiyi kaldırmak için karartmak gerekir; otomasyon mekanizmalarını kaldırmak için dosyayı temizlemek gerekir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara mengubah judul atau penulis PDF?',
        a: 'Buka berkas di alat ini: metadata yang ada (judul, penulis, subjek, kata kunci) ditampilkan dan dapat langsung diubah. Perbaiki kolom yang diinginkan lalu unduh PDF yang telah diperbarui.',
      },
      {
        q: 'Bisakah saya menghapus nama perangkat lunak atau penulis yang tertinggal secara tidak sengaja dalam PDF?',
        a: 'Bisa. Setiap kolom dapat dikosongkan, dan tombol «Hapus semua» mengosongkan sekaligus judul, penulis, subjek, kata kunci, dan pembuat. Saat disimpan, ini juga menghapus produser, tanggal pembuatan dan modifikasi, entri lain, dan aliran metadata XMP yang sering ditambahkan oleh Word atau Acrobat.',
      },
      {
        q: 'Apakah mengubah metadata memerlukan pengiriman berkas secara daring?',
        a: 'Tidak, pembacaan dan penulisan metadata dilakukan di peramban Anda, tanpa mengirim dokumen ke pihak ketiga, dan alat ini gratis digunakan.',
      },
      {
        q: 'Kolom apa saja yang dapat diubah?',
        a: 'Judul, penulis, subjek, kata kunci, dan pembuat, serta bahasa dokumen yang tercantum dan opsi yang menampilkan judul ini di pembaca alih-alih nama berkas. Lima kolom pertama adalah kolom yang dibaca oleh mesin pencari dokumen, perpustakaan, dan sebagian besar pengelola dokumen — itulah sebabnya penting untuk mengisinya dengan benar sebelum mengunggah tesis atau menerbitkan laporan.',
      },
      {
        q: 'Apakah judul yang ditampilkan pembaca berasal dari nama berkas?',
        a: 'Tidak selalu, dan ini sumber kebingungan yang paling umum. Banyak pembaca menampilkan kolom «judul» internal, bukan nama berkas. Laporan yang dinamai dengan rapi di disk bisa saja terbuka dengan judul templat Word asalnya, terkadang milik klien sebelumnya.',
      },
      {
        q: 'Apakah mengubah metadata sudah cukup untuk menganonimkan dokumen?',
        a: 'Tidak. Kolom yang terlihat dibersihkan, tetapi isi halaman tetap sama, dan jejak lain bisa saja masih ada di tempat lain dalam berkas. Untuk menghapus informasi dari teks, gunakan penyensoran; untuk menghapus mekanisme otomasi, bersihkan berkasnya.',
      },
    ],
    nl: [
      {
        q: 'Hoe wijzig ik de titel of de auteur van een PDF?',
        a: 'Open het bestand in de tool: de bestaande metadata (titel, auteur, onderwerp, trefwoorden) worden getoond en zijn rechtstreeks bewerkbaar. Corrigeer de gewenste velden en download vervolgens de bijgewerkte PDF.',
      },
      {
        q: 'Kan ik de naam van een programma of een auteur wissen die per ongeluk in een PDF is achtergebleven?',
        a: 'Ja. Elk veld kan worden leeggemaakt, en de knop “Alles wissen” maakt in één keer de titel, de auteur, het onderwerp, de trefwoorden en de maker leeg. Bij het opslaan verwijdert hij ook de producent, de aanmaak- en wijzigingsdatums, de overige items en de XMP-metadatastroom die Word of Acrobat vaak toevoegen.',
      },
      {
        q: 'Vereist het wijzigen van de metadata dat het bestand online wordt verzonden?',
        a: 'Nee, het lezen en schrijven van de metadata gebeurt in uw browser, zonder het document naar een derde te verzenden, en de tool is gratis.',
      },
      {
        q: 'Welke velden kunnen worden gewijzigd?',
        a: 'De titel, de auteur, het onderwerp, de trefwoorden en de maker, plus de opgegeven taal van het document en de optie die deze titel in de lezer toont in plaats van de bestandsnaam. De eerste vijf zijn de velden die door documentzoekmachines, bibliotheken en de meeste documentbeheersystemen worden gelezen — vandaar het belang om ze correct in te vullen vóór het indienen van een scriptie of het publiceren van een rapport.',
      },
      {
        q: 'Komt de door de lezer getoonde titel van de bestandsnaam?',
        a: 'Niet altijd, en dat is de meest voorkomende verwarring. Veel lezers tonen het interne veld “titel”, niet de bestandsnaam. Een rapport met de juiste naam op de schijf kan zo openen met de titel van het Word-sjabloon waaruit het is ontstaan, soms die van een eerdere klant.',
      },
      {
        q: 'Volstaat het wijzigen van de metadata om een document te anonimiseren?',
        a: 'Nee. De zichtbare velden worden opgeschoond, maar de inhoud van de pagina blijft zoals ze is, en andere sporen kunnen elders in het bestand achterblijven. Om informatie uit de tekst te verwijderen moet u die zwartlakken; om automatiseringsmechanismen te verwijderen moet u het bestand opschonen.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để sửa tiêu đề hoặc tác giả của một PDF?',
        a: 'Mở tệp trong công cụ: các siêu dữ liệu hiện có (tiêu đề, tác giả, chủ đề, từ khóa) được hiển thị và có thể chỉnh sửa trực tiếp. Sửa các trường mong muốn rồi tải xuống PDF đã cập nhật.',
      },
      {
        q: 'Tôi có thể xóa tên một phần mềm hoặc một tác giả còn sót lại vô tình trong PDF không?',
        a: 'Có. Mỗi trường đều có thể được làm trống, và nút « Xóa tất cả » xóa cùng lúc tiêu đề, tác giả, chủ đề, từ khóa và người tạo. Khi lưu, nó cũng loại bỏ trình tạo, ngày tạo và ngày sửa đổi, các mục khác và luồng siêu dữ liệu XMP mà Word hay Acrobat thường thêm vào.',
      },
      {
        q: 'Việc sửa siêu dữ liệu có cần gửi tệp lên mạng không?',
        a: 'Không, việc đọc và ghi siêu dữ liệu diễn ra trong trình duyệt của bạn, không truyền tài liệu đến bên thứ ba nào, và công cụ này miễn phí sử dụng.',
      },
      {
        q: 'Những trường nào có thể chỉnh sửa?',
        a: 'Tiêu đề, tác giả, chủ đề, từ khóa và người tạo, cùng với ngôn ngữ khai báo của tài liệu và tùy chọn hiển thị tiêu đề này trong trình đọc thay vì tên tệp. Năm trường đầu tiên là những trường mà các công cụ tìm kiếm tài liệu, thư viện và phần lớn các hệ thống quản lý tài liệu đọc được — đó là lý do nên điền chúng đúng cách trước khi nộp một luận văn hoặc xuất bản một báo cáo.',
      },
      {
        q: 'Tiêu đề mà trình đọc hiển thị có phải lấy từ tên tệp không?',
        a: 'Không phải lúc nào cũng vậy, và đây là nguồn nhầm lẫn phổ biến nhất. Nhiều trình đọc hiển thị trường « tiêu đề » nội bộ, chứ không phải tên tệp. Một báo cáo được đặt tên gọn gàng trên ổ đĩa vì thế có thể mở ra với tiêu đề của mẫu Word mà nó xuất phát từ đó, đôi khi là tiêu đề của một khách hàng trước.',
      },
      {
        q: 'Chỉ sửa siêu dữ liệu thôi có đủ để ẩn danh một tài liệu không?',
        a: 'Không. Các trường hiển thị được dọn sạch, nhưng nội dung của trang vẫn giữ nguyên, và các dấu vết khác có thể vẫn còn ở nơi khác trong tệp. Để loại bỏ một thông tin khỏi văn bản, cần phải bôi đen nó; để loại bỏ các cơ chế tự động hóa, cần phải làm sạch tệp.',
      },
    ],
  },
}
