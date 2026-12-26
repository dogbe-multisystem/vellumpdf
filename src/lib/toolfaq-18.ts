import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/** FAQ de compter-mots (compter les mots d’un PDF), ajouté le 09.12.2026. */
export const toolFaq18: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'compter-mots': {
    fr: [
      {
        q: 'Comment compter les mots d’un PDF gratuitement ?',
        a: 'Déposez le PDF dans la zone prévue : le nombre de mots, de caractères avec et sans espaces, de pages et le temps de lecture s’affichent aussitôt, avec le détail page par page. C’est gratuit, sans inscription, et le fichier reste sur votre appareil.',
      },
      {
        q: 'Comment compter les mots sans la page de titre ni la bibliographie ?',
        a: 'Sous « Compter seulement certaines pages », indiquez la première et la dernière page à prendre en compte. Les totaux se recalculent aussitôt, et les pages laissées de côté apparaissent en gris dans le « Détail par page ».',
      },
      {
        q: 'Le résultat est-il le même que dans Word ?',
        a: 'La règle est la même : un mot est une suite de caractères sans espace qui contient au moins une lettre ou un chiffre, si bien que « l’école », « état-major » ou « 2026 » comptent pour un mot. Un écart de quelques mots reste possible, car le PDF contient aussi les en-têtes, les pieds de page, les numéros de page et les notes, que Word compte ou non selon vos réglages.',
      },
      {
        q: 'Pourquoi certaines pages affichent-elles zéro mot ?',
        a: 'Ces pages ne contiennent pas de texte, seulement des images : c’est le cas d’une page scannée ou photographiée. L’outil les signale sous « Pages sans texte ». Passez le PDF par la reconnaissance de texte (OCR) de VellumPDF, puis comptez à nouveau.',
      },
      {
        q: 'Comment le temps de lecture est-il estimé ?',
        a: 'Le temps de lecture suppose 230 mots par minute, la vitesse moyenne d’un adulte qui lit en silence. Le temps de parole suppose 130 mots par minute, un rythme posé pour un exposé ou une présentation orale. Les deux sont arrondis à la minute supérieure.',
      },
      {
        q: 'Mon document est-il envoyé sur un serveur ?',
        a: 'Non. Le texte est lu et compté par votre navigateur ; le PDF ne quitte pas votre appareil, ce qui convient à un mémoire non publié ou à un document confidentiel.',
      },
    ],
    de: [
      {
        q: 'Wie zähle ich die Wörter eines PDF kostenlos?',
        a: 'Legen Sie das PDF im vorgesehenen Feld ab: Wörter, Zeichen mit und ohne Leerzeichen, Seiten und Lesezeit erscheinen sofort, mit der Aufstellung Seite für Seite. Das ist kostenlos, ohne Anmeldung, und die Datei bleibt auf Ihrem Gerät.',
      },
      {
        q: 'Wie zähle ich die Wörter ohne Titelblatt und Literaturverzeichnis?',
        a: 'Geben Sie unter «Nur bestimmte Seiten zählen» die erste und die letzte zu berücksichtigende Seite an. Die Summen werden sofort neu berechnet, und die ausgelassenen Seiten erscheinen in der «Aufstellung pro Seite» grau.',
      },
      {
        q: 'Ist das Ergebnis dasselbe wie in Word?',
        a: 'Die Regel ist dieselbe: Ein Wort ist eine Zeichenfolge ohne Leerzeichen mit mindestens einem Buchstaben oder einer Ziffer, sodass «Bahnhofstrasse», «E-Mail» oder «2026» als ein Wort zählen. Eine Abweichung um einige Wörter ist möglich, weil das PDF auch Kopf- und Fusszeilen, Seitenzahlen und Fussnoten enthält, die Word je nach Einstellung mitzählt oder nicht.',
      },
      {
        q: 'Warum zeigen manche Seiten null Wörter?',
        a: 'Diese Seiten enthalten keinen Text, nur Bilder: So ist es bei einer gescannten oder fotografierten Seite. Das Werkzeug meldet sie unter «Seiten ohne Text». Lassen Sie das PDF durch die Texterkennung (OCR) von VellumPDF laufen und zählen Sie danach erneut.',
      },
      {
        q: 'Wie wird die Lesezeit geschätzt?',
        a: 'Die Lesezeit geht von 230 Wörtern pro Minute aus, dem Durchschnitt eines Erwachsenen beim stillen Lesen. Die Sprechzeit geht von 130 Wörtern pro Minute aus, einem ruhigen Tempo für ein Referat oder eine Präsentation. Beide werden auf die nächste Minute aufgerundet.',
      },
      {
        q: 'Wird mein Dokument auf einen Server hochgeladen?',
        a: 'Nein. Der Text wird von Ihrem Browser gelesen und gezählt; das PDF verlässt Ihr Gerät nicht. Das eignet sich für eine unveröffentlichte Arbeit oder ein vertrauliches Dokument.',
      },
    ],
    it: [
      {
        q: 'Come contare gratis le parole di un PDF?',
        a: 'Depositi il PDF nell’apposita area: parole, caratteri con e senza spazi, pagine e tempo di lettura compaiono subito, con il dettaglio pagina per pagina. È gratuito, senza registrazione, e il file resta sul suo dispositivo.',
      },
      {
        q: 'Come contare le parole senza frontespizio né bibliografia?',
        a: 'Sotto «Contare solo alcune pagine», indichi la prima e l’ultima pagina da considerare. I totali si ricalcolano subito, e le pagine escluse appaiono in grigio nel «Dettaglio per pagina».',
      },
      {
        q: 'Il risultato è lo stesso di Word?',
        a: 'La regola è la stessa: una parola è una sequenza di caratteri senza spazi che contiene almeno una lettera o una cifra, perciò «l’università», «e-mail» o «2026» contano come una parola. Resta possibile uno scarto di qualche parola, perché il PDF contiene anche intestazioni, piè di pagina, numeri di pagina e note, che Word conta o meno secondo le impostazioni.',
      },
      {
        q: 'Perché alcune pagine mostrano zero parole?',
        a: 'Quelle pagine non contengono testo, solo immagini: è il caso di una pagina scansionata o fotografata. Lo strumento le segnala sotto «Pagine senza testo». Passi il PDF dal riconoscimento del testo (OCR) di VellumPDF, poi conti di nuovo.',
      },
      {
        q: 'Come viene stimato il tempo di lettura?',
        a: 'Il tempo di lettura presuppone 230 parole al minuto, la velocità media di un adulto che legge in silenzio. Il tempo di esposizione presuppone 130 parole al minuto, un ritmo pacato per una presentazione orale. Entrambi sono arrotondati al minuto superiore.',
      },
      {
        q: 'Il mio documento viene inviato a un server?',
        a: 'No. Il testo è letto e contato dal suo browser; il PDF non lascia il suo dispositivo, il che si addice a una tesi non pubblicata o a un documento riservato.',
      },
    ],
    en: [
      {
        q: 'How do I count the words in a PDF for free?',
        a: 'Drop the PDF into the upload area: the number of words, characters with and without spaces, pages and the reading time appear at once, with a page-by-page breakdown. It is free, needs no sign-up, and the file stays on your device.',
      },
      {
        q: 'How do I count words without the title page or the bibliography?',
        a: 'Under “Count only some pages”, enter the first and last page to include. The totals update at once, and the pages left out are greyed in the “Page-by-page breakdown”.',
      },
      {
        q: 'Is the result the same as in Word?',
        a: 'The rule is the same: a word is a run of characters without a space that contains at least one letter or digit, so “well-known”, “don’t” or “2026” each count as one word. A difference of a few words is still possible, because the PDF also holds headers, footers, page numbers and footnotes, which Word counts or not depending on your settings.',
      },
      {
        q: 'Why do some pages show zero words?',
        a: 'Those pages hold no text, only images: that is the case for a scanned or photographed page. The tool lists them under “Pages without text”. Run the PDF through VellumPDF’s text recognition (OCR), then count again.',
      },
      {
        q: 'How is the reading time estimated?',
        a: 'Reading time assumes 230 words per minute, the average pace of an adult reading silently. Speaking time assumes 130 words per minute, a steady pace for a talk or presentation. Both are rounded up to the next minute.',
      },
      {
        q: 'Is my document uploaded to a server?',
        a: 'No. The text is read and counted by your browser; the PDF never leaves your device, which suits an unpublished thesis or a confidential document.',
      },
    ],
    es: [
      {
        q: '¿Cómo contar las palabras de un PDF gratis?',
        a: 'Suelte el PDF en la zona de carga: el número de palabras, de caracteres con y sin espacios, de páginas y el tiempo de lectura aparecen al instante, con el detalle página por página. Es gratis, no requiere registro y el archivo no sale de su dispositivo.',
      },
      {
        q: '¿Cómo contar las palabras sin la portada ni la bibliografía?',
        a: 'En «Contar solo algunas páginas», indique la primera y la última página que desea incluir. Los totales se actualizan al instante y las páginas excluidas se atenúan en «Detalle página por página».',
      },
      {
        q: '¿El resultado es el mismo que en Word?',
        a: 'La regla es la misma: una palabra es una secuencia de caracteres sin espacio que contiene al menos una letra o un dígito, de modo que e-mail o 2026 cuentan cada uno como una palabra. Aun así, puede haber una diferencia de unas pocas palabras, porque el PDF también incluye encabezados, pies de página, números de página y notas al pie, que Word cuenta o no según su configuración.',
      },
      {
        q: '¿Por qué algunas páginas muestran cero palabras?',
        a: 'Esas páginas no tienen texto, solo imágenes: es el caso de una página escaneada o fotografiada. La herramienta las enumera en «Páginas sin texto». Pase el PDF por el reconocimiento de texto (OCR) de VellumPDF y vuelva a contar.',
      },
      {
        q: '¿Cómo se estima el tiempo de lectura?',
        a: 'El tiempo de lectura se calcula a 230 palabras por minuto, el ritmo medio de un adulto que lee en silencio. El tiempo de exposición oral se calcula a 130 palabras por minuto, un ritmo cómodo para una charla o una presentación. Ambos se redondean al minuto siguiente.',
      },
      {
        q: '¿Mi documento se sube a un servidor?',
        a: 'No. Su navegador lee y cuenta el texto; el PDF nunca sale de su dispositivo, lo que resulta adecuado para una tesis inédita o un documento confidencial.',
      },
    ],
    pt: [
      {
        q: 'Como contar as palavras de um PDF de graça?',
        a: 'Solte o PDF na área de envio: o número de palavras, de caracteres com e sem espaços, de páginas e o tempo de leitura aparecem na hora, com o detalhe página a página. É grátis, não exige cadastro e o arquivo não sai do seu dispositivo.',
      },
      {
        q: 'Como contar as palavras sem a capa nem a bibliografia?',
        a: 'Em «Contar apenas algumas páginas», indique a primeira e a última página a incluir. Os totais são atualizados na hora e as páginas excluídas ficam esmaecidas em «Detalhe página a página».',
      },
      {
        q: 'O resultado é o mesmo do Word?',
        a: 'A regra é a mesma: uma palavra é uma sequência de caracteres sem espaço que contém pelo menos uma letra ou um algarismo, de modo que e-mail ou 2026 contam cada um como uma palavra. Ainda assim, pode haver uma diferença de poucas palavras, porque o PDF também inclui cabeçalhos, rodapés, números de página e notas de rodapé, que o Word conta ou não conforme as suas definições.',
      },
      {
        q: 'Por que algumas páginas mostram zero palavras?',
        a: 'Essas páginas não têm texto, apenas imagens: é o caso de uma página digitalizada ou fotografada. A ferramenta lista-as em «Páginas sem texto». Passe o PDF pelo reconhecimento de texto (OCR) da VellumPDF e volte a contar.',
      },
      {
        q: 'Como é estimado o tempo de leitura?',
        a: 'O tempo de leitura considera 230 palavras por minuto, o ritmo médio de um adulto que lê em silêncio. O tempo de apresentação oral considera 130 palavras por minuto, um ritmo confortável para uma palestra ou apresentação. Ambos são arredondados para o minuto seguinte.',
      },
      {
        q: 'O meu documento é enviado para um servidor?',
        a: 'Não. O seu navegador lê e conta o texto; o PDF nunca sai do seu dispositivo, o que é adequado para uma tese inédita ou um documento confidencial.',
      },
    ],
    hi: [
      {
        q: 'PDF में शब्द मुफ़्त में कैसे गिनें?',
        a: 'PDF को अपलोड क्षेत्र में छोड़ें: शब्द, स्पेस सहित और स्पेस के बिना अक्षर, पेज और पढ़ने का समय तुरंत दिख जाते हैं, साथ में पेज-दर-पेज ब्योरा भी। यह मुफ़्त है, साइन-अप नहीं चाहिए, और फ़ाइल आपके डिवाइस पर ही रहती है।',
      },
      {
        q: 'कवर पेज या संदर्भ-सूची के बिना शब्द कैसे गिनें?',
        a: '“केवल कुछ पेज गिनें” में शामिल करने के लिए पहला और अंतिम पेज भरें। कुल संख्या तुरंत बदल जाती है, और छोड़े गए पेज “पेज-दर-पेज ब्योरा” में धूसर दिखते हैं।',
      },
      {
        q: 'क्या नतीजा Word जैसा ही आता है?',
        a: 'नियम वही है: शब्द बिना स्पेस वाले अक्षरों का वह समूह है जिसमें कम से कम एक अक्षर या अंक हो, इसलिए “माँ-बाप” या “2026” हर एक एक शब्द गिना जाता है। कुछ शब्दों का फ़र्क फिर भी संभव है, क्योंकि PDF में हेडर, फ़ुटर, पेज नंबर और फ़ुटनोट भी होते हैं, जिन्हें Word आपकी सेटिंग के अनुसार गिनता है या नहीं गिनता।',
      },
      {
        q: 'कुछ पेजों पर शून्य शब्द क्यों दिखते हैं?',
        a: 'उन पेजों में पाठ नहीं, केवल चित्र होते हैं: स्कैन किए या फ़ोटो खींचे गए पेजों में ऐसा होता है। टूल उन्हें “बिना पाठ वाले पेज:” में सूचीबद्ध करता है। PDF को VellumPDF के पाठ-पहचान (OCR) टूल से गुज़ारें, फिर दोबारा गिनें।',
      },
      {
        q: 'पढ़ने का समय कैसे आँका जाता है?',
        a: 'पढ़ने का समय 230 शब्द प्रति मिनट मानकर निकाला जाता है, जो मन में पढ़ने वाले वयस्क की औसत गति है। बोलने का समय 130 शब्द प्रति मिनट मानकर निकाला जाता है, जो भाषण या प्रस्तुति की स्थिर गति है। दोनों को अगले पूरे मिनट तक ऊपर की ओर पूर्णांकित किया जाता है।',
      },
      {
        q: 'क्या मेरा दस्तावेज़ किसी सर्वर पर अपलोड होता है?',
        a: 'नहीं। पाठ आपका ब्राउज़र ही पढ़ता और गिनता है; PDF कभी आपके डिवाइस से बाहर नहीं जाती, जो अप्रकाशित थीसिस या गोपनीय दस्तावेज़ के लिए उपयुक्त है।',
      },
    ],
    ar: [
      {
        q: 'كيف أعدّ كلمات ملف PDF مجانًا؟',
        a: 'أفلِت ملف PDF في منطقة الرفع، فتظهر فورًا أعداد الكلمات والأحرف مع المسافات وبدونها والصفحات ووقت القراءة، مع تفصيل صفحة بصفحة. الأداة مجانية ولا تتطلب تسجيلًا، ويبقى الملف على جهازك.',
      },
      {
        q: 'كيف أعدّ الكلمات دون صفحة الغلاف أو قائمة المراجع؟',
        a: 'ضمن «عدّ بعض الصفحات فقط» أدخل أول صفحة وآخر صفحة تريد تضمينهما. تتحدّث المجاميع فورًا، وتظهر الصفحات المستبعدة باللون الرمادي في «التفاصيل صفحة بصفحة».',
      },
      {
        q: 'هل النتيجة مطابقة لنتيجة Word؟',
        a: 'القاعدة واحدة: الكلمة سلسلة أحرف بلا مسافة تحتوي على حرف أو رقم واحد على الأقل، فتُحسب «2026» أو «ثنائي-اللغة» كلمة واحدة لكل منهما. وقد يبقى فرق بسيط في العدد، لأن ملف PDF يتضمن أيضًا الرؤوس والتذييلات وأرقام الصفحات والحواشي، وWord يحتسبها أو لا يحتسبها بحسب إعداداتك.',
      },
      {
        q: 'لماذا تظهر بعض الصفحات بصفر كلمات؟',
        a: 'لأن هذه الصفحات لا تحتوي على نص بل على صور فقط، وهذا شأن الصفحة الممسوحة ضوئيًا أو المصوَّرة. تسردها الأداة تحت «صفحات بلا نص:». مرِّر ملف PDF عبر أداة التعرّف على النص (OCR) في VellumPDF، ثم أعد العدّ.',
      },
      {
        q: 'كيف يُقدَّر وقت القراءة؟',
        a: 'يفترض وقت القراءة 230 كلمة في الدقيقة، وهي السرعة المتوسطة لشخص بالغ يقرأ بصمت. ويفترض وقت الإلقاء 130 كلمة في الدقيقة، وهي وتيرة مستقرة لمحاضرة أو عرض تقديمي. ويُقرَّب كلاهما إلى الدقيقة التالية.',
      },
      {
        q: 'هل يُرفع مستندي إلى خادم؟',
        a: 'لا. يقرأ متصفحك النص ويعدّه، ولا يغادر ملف PDF جهازك، وهذا يناسب أطروحة غير منشورة أو مستندًا سريًا.',
      },
    ],
    th: [
      {
        q: 'นับคำใน PDF ฟรีได้อย่างไร',
        a: 'วาง PDF ลงในพื้นที่อัปโหลด จำนวนคำ ตัวอักษรทั้งแบบรวมและไม่รวมช่องว่าง จำนวนหน้า และเวลาอ่านจะแสดงทันที พร้อมรายละเอียดทีละหน้า ใช้ฟรี ไม่ต้องสมัคร และไฟล์อยู่ในอุปกรณ์ของคุณตลอด',
      },
      {
        q: 'นับคำโดยไม่รวมหน้าปกหรือบรรณานุกรมได้อย่างไร',
        a: 'ที่ “นับเฉพาะบางหน้า” ให้ใส่หน้าแรกและหน้าสุดท้ายที่ต้องการนับ ยอดรวมจะอัปเดตทันที และหน้าที่ถูกข้ามจะแสดงเป็นสีเทาใน “รายละเอียดทีละหน้า”',
      },
      {
        q: 'ผลที่ได้ตรงกับ Word หรือไม่',
        a: 'หลักการนับคล้ายกัน คือคำหนึ่งคำเป็นกลุ่มอักขระที่ไม่มีช่องว่างและมีตัวอักษรหรือตัวเลขอย่างน้อยหนึ่งตัว เช่น “well-known” หรือ “2026” นับเป็นหนึ่งคำ ส่วนภาษาไทยที่เขียนติดกันไม่เว้นวรรค เบราว์เซอร์จะตัดคำด้วยพจนานุกรมในตัว จึงอาจได้ตัวเลขต่างจากโปรแกรมอื่นเล็กน้อย นอกจากนี้ PDF ยังมีส่วนหัว ส่วนท้าย เลขหน้า และเชิงอรรถ ซึ่ง Word อาจนับหรือไม่นับแล้วแต่การตั้งค่า',
      },
      {
        q: 'ทำไมบางหน้าแสดงจำนวนคำเป็นศูนย์',
        a: 'หน้าเหล่านั้นไม่มีข้อความ มีแต่รูปภาพ ซึ่งเป็นกรณีของหน้าที่สแกนหรือถ่ายภาพ เครื่องมือจะแสดงรายการไว้ใต้ “หน้าที่ไม่มีข้อความ:” ให้นำ PDF ไปผ่านการจดจำข้อความ (OCR) ของ VellumPDF แล้วนับอีกครั้ง',
      },
      {
        q: 'เวลาอ่านประเมินอย่างไร',
        a: 'เวลาอ่านคำนวณที่ 230 คำต่อนาที ซึ่งเป็นความเร็วเฉลี่ยของผู้ใหญ่ที่อ่านในใจ ส่วนเวลาพูดคำนวณที่ 130 คำต่อนาที ซึ่งเป็นจังหวะที่สม่ำเสมอสำหรับการบรรยายหรือนำเสนอ ทั้งสองค่าปัดขึ้นเป็นนาทีถัดไป',
      },
      {
        q: 'เอกสารของฉันถูกอัปโหลดไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ การอ่านและนับข้อความทำในเบราว์เซอร์ของคุณ PDF ไม่ออกจากอุปกรณ์ จึงเหมาะกับวิทยานิพนธ์ที่ยังไม่เผยแพร่หรือเอกสารที่เป็นความลับ',
      },
    ],
    ja: [
      {
        q: 'PDFの文字数を無料で数えるには？',
        a: 'アップロード欄にPDFをドロップするだけで、単語数、文字数（スペースを含む・除く）、ページ数、読む時間がすぐに表示され、ページごとの内訳も確認できます。無料で、登録は不要で、ファイルは端末の外に出ません。',
      },
      {
        q: '表紙や参考文献を除いて文字数を数えるには？',
        a: '「一部のページだけ数える」で、数えたい最初のページと最後のページを入力します。合計はすぐに更新され、除外したページは「ページごとの内訳」でグレーに表示されます。',
      },
      {
        q: 'Wordの文字数と同じ結果になりますか？',
        a: '文字数は、PDFから取り出したテキストの文字を数えたもので、日本語では通常この文字数（文字数カウント）が目安になります。単語数は、スペースで区切る言語ではスペースで区切られ文字か数字を1つ以上含む連なりを1語と数えます。日本語や中国語のようにスペースのない文章は、ブラウザーに内蔵された辞書で単語に区切るため、他のツールと単語数が異なる場合があります。また、PDFにはヘッダー、フッター、ページ番号、脚注も含まれ、Wordでは設定によって数に含めたり除いたりするため、数字にわずかな差が出ることがあります。',
      },
      {
        q: '単語数や文字数が0のページがあるのはなぜですか？',
        a: 'そのページにはテキストがなく、画像だけが入っています。スキャンや撮影で作られたページが当てはまります。該当するページは「テキストのないページ：」に一覧表示されます。VellumPDFのテキスト認識（OCR）を実行してから、もう一度数えてください。',
      },
      {
        q: '読む時間と話す時間はどのように計算していますか？',
        a: '読む時間は、大人が黙読するときの平均的な速さである1分あたり230語で計算します。話す時間は、講演や発表で落ち着いて話す速さの1分あたり130語で計算します。どちらも次の1分に切り上げて表示します。',
      },
      {
        q: 'PDFはサーバーにアップロードされますか？',
        a: 'いいえ。テキストの読み取りとカウントはすべてブラウザーで行われ、PDFが端末の外に出ることはありません。未発表の論文や機密文書にも安心してお使いいただけます。',
      },
    ],
    uk: [
      {
        q: 'Як безкоштовно порахувати слова в PDF?',
        a: 'Перетягніть PDF в область завантаження: одразу з’являться кількість слів, символів з пробілами та без них, кількість сторінок і час читання, а також підрахунок по сторінках. Це безкоштовно, без реєстрації, а файл залишається на вашому пристрої.',
      },
      {
        q: 'Як порахувати слова без титульної сторінки та списку літератури?',
        a: 'У блоці «Рахувати лише деякі сторінки» вкажіть першу й останню сторінку, які потрібно врахувати. Підсумки оновляться одразу, а виключені сторінки буде виділено сірим у розділі «Підрахунок по сторінках».',
      },
      {
        q: 'Чи збігається результат із Word?',
        a: 'Правило те саме: слово — це послідовність символів без пробілу, що містить принаймні одну літеру або цифру, тому «хто-небудь» чи «2026» рахуються як одне слово кожне. Різниця в кілька слів усе ж можлива: у PDF є колонтитули, номери сторінок і виноски, які Word враховує або ні залежно від налаштувань.',
      },
      {
        q: 'Чому на деяких сторінках нуль слів?',
        a: 'На таких сторінках немає тексту, лише зображення: так буває зі скануваннями чи сфотографованими сторінками. Інструмент перелічує їх у рядку «Сторінки без тексту:». Пропустіть PDF через розпізнавання тексту (OCR) у VellumPDF і порахуйте знову.',
      },
      {
        q: 'Як оцінюється час читання?',
        a: 'Час читання розраховано з 230 слів на хвилину — середній темп дорослої людини, яка читає подумки. Час мовлення розраховано зі 130 слів на хвилину — спокійний темп для доповіді чи презентації. Обидва значення округлюються вгору до наступної хвилини.',
      },
      {
        q: 'Чи завантажується мій документ на сервер?',
        a: 'Ні. Текст читається й підраховується вашим браузером, PDF не залишає вашого пристрою. Це зручно для неопублікованої дисертації чи конфіденційного документа.',
      },
    ],
    ko: [
      {
        q: 'PDF 글자수를 무료로 세려면 어떻게 하나요?',
        a: '업로드 영역에 PDF를 놓으면 단어 수, 글자 수(공백 포함·제외), 페이지 수, 읽는 시간이 바로 표시되고 페이지별 내역도 함께 나옵니다. 무료이며 가입이 필요 없고 파일은 기기 밖으로 나가지 않습니다.',
      },
      {
        q: '표지나 참고문헌을 빼고 세려면 어떻게 하나요?',
        a: '「일부 페이지만 세기」에서 포함할 첫 페이지와 마지막 페이지를 입력하세요. 합계가 바로 갱신되고, 제외된 페이지는 「페이지별 내역」에서 회색으로 표시됩니다.',
      },
      {
        q: 'Word의 글자 수와 결과가 같나요?',
        a: '규칙은 같습니다. 띄어쓰기로 구분되고 글자나 숫자가 하나 이상 들어 있는 덩어리를 한 단어로 세므로, “대한민국”, “well-known”, “2026”은 각각 한 단어입니다. 다만 PDF에는 머리글, 바닥글, 페이지 번호, 각주도 들어 있고 Word는 설정에 따라 이를 포함하거나 제외하므로 몇 단어 정도 차이가 날 수 있습니다.',
      },
      {
        q: '일부 페이지의 단어 수가 0으로 나오는 이유는 무엇인가요?',
        a: '그 페이지에는 텍스트가 없고 이미지만 들어 있기 때문입니다. 스캔하거나 사진으로 찍은 페이지가 그렇습니다. 이런 페이지는 「텍스트가 없는 페이지:」에 표시됩니다. VellumPDF의 텍스트 인식(OCR)을 거친 다음 다시 세어 보세요.',
      },
      {
        q: '읽는 시간은 어떻게 추정하나요?',
        a: '읽는 시간은 성인이 눈으로 읽는 평균 속도인 분당 230단어를 기준으로 합니다. 말하는 시간은 발표나 강연에서 차분하게 말하는 속도인 분당 130단어를 기준으로 합니다. 둘 다 다음 분 단위로 올림합니다.',
      },
      {
        q: '제 문서가 서버에 업로드되나요?',
        a: '아니요. 텍스트를 읽고 세는 일은 모두 브라우저가 처리하며 PDF는 기기 밖으로 나가지 않습니다. 발표 전 논문이나 기밀 문서에도 안심하고 쓸 수 있습니다.',
      },
    ],
    ru: [
      {
        q: 'Как бесплатно посчитать слова в PDF?',
        a: 'Перетащите PDF в область загрузки: сразу появятся количество слов, символов с пробелами и без них, число страниц и время чтения, а также подсчёт по страницам. Это бесплатно, без регистрации, а файл остаётся на вашем устройстве.',
      },
      {
        q: 'Как посчитать слова без титульного листа и списка литературы?',
        a: 'В блоке «Считать только некоторые страницы» укажите первую и последнюю страницу, которые нужно учесть. Итоги обновятся сразу, а исключённые страницы будут выделены серым в разделе «Подсчёт по страницам».',
      },
      {
        q: 'Совпадает ли результат с Word?',
        a: 'Правило то же: слово — это последовательность символов без пробела, содержащая хотя бы одну букву или цифру, поэтому «кто-нибудь» или «2026» считаются одним словом каждое. Разница в несколько слов всё же возможна: в PDF есть колонтитулы, номера страниц и сноски, которые Word учитывает или нет в зависимости от настроек.',
      },
      {
        q: 'Почему на некоторых страницах ноль слов?',
        a: 'На таких страницах нет текста, только изображения: так бывает со сканированными или сфотографированными страницами. Инструмент перечисляет их в строке «Страницы без текста:». Пропустите PDF через распознавание текста (OCR) в VellumPDF и посчитайте заново.',
      },
      {
        q: 'Как оценивается время чтения?',
        a: 'Время чтения рассчитано из 230 слов в минуту — средний темп взрослого человека при чтении про себя. Время речи рассчитано из 130 слов в минуту — спокойный темп для доклада или презентации. Оба значения округляются вверх до следующей минуты.',
      },
      {
        q: 'Загружается ли мой документ на сервер?',
        a: 'Нет. Текст читается и подсчитывается вашим браузером, PDF не покидает ваше устройство. Это удобно для неопубликованной диссертации или конфиденциального документа.',
      },
    ],
    zh: [
      {
        q: '如何免费统计 PDF 的字数？',
        a: '将 PDF 拖放到上传区域，单词数、字数（含空格与不含空格）、页数和阅读时间会立即显示，并附有逐页明细。免费，无需注册，文件始终留在您的设备上。',
      },
      {
        q: '如何去掉封面或参考文献后再统计？',
        a: '在“只统计部分页面”中，输入要统计的起始页和结束页。合计会立即更新，被排除的页面在“逐页明细”中显示为灰色。',
      },
      {
        q: '结果与 Word 的字数一致吗？',
        a: '字数是按从 PDF 中提取的文字逐字统计的，对中文来说通常以字数为准。单词数则按空格分隔的规则计算：以空格隔开、至少含一个字母或数字的一段连续字符算作一个单词。中文、日文这类词间没有空格的文字，由浏览器内置的词典切分成词，所以单词数可能与其他工具不一致。此外，PDF 还包含页眉、页脚、页码和脚注，而 Word 会根据设置决定是否计入，数字可能略有出入。',
      },
      {
        q: '为什么有些页面显示为零？',
        a: '这些页面没有文字，只有图片，扫描或拍照得到的页面就是这种情况。工具会把它们列在“没有文字的页面：”之下。请先用 VellumPDF 的文字识别（OCR）处理这个 PDF，然后再统计一次。',
      },
      {
        q: '阅读时间是如何估算的？',
        a: '阅读时间按每分钟 230 个单词计算，这是成年人默读的平均速度。演讲时间按每分钟 130 个单词计算，这是演讲或报告时较从容的语速。两者都向上取整到下一分钟。',
      },
      {
        q: '我的文档会上传到服务器吗？',
        a: '不会。文字的读取和统计都在您的浏览器中完成，PDF 不会离开您的设备，适合尚未发表的论文或保密文件。',
      },
    ],
    pl: [
      {
        q: 'Jak policzyć słowa w pliku PDF za darmo?',
        a: 'Wystarczy upuścić plik PDF w polu przesyłania: liczba słów, znaków ze spacjami i bez, stron oraz czas czytania pojawią się od razu, wraz z zestawieniem strona po stronie. Usługa jest bezpłatna, nie wymaga rejestracji, a plik pozostaje na urządzeniu.',
      },
      {
        q: 'Jak policzyć słowa bez strony tytułowej i bibliografii?',
        a: 'W sekcji „Policz tylko wybrane strony” należy wpisać pierwszą i ostatnią stronę, które mają zostać uwzględnione. Sumy aktualizują się od razu, a pominięte strony są wyszarzone w zestawieniu „Zestawienie strona po stronie”.',
      },
      {
        q: 'Czy wynik jest taki sam jak w Wordzie?',
        a: 'Zasada jest ta sama: słowem jest ciąg znaków bez spacji, zawierający co najmniej jedną literę lub cyfrę, więc e-mail czy 2026 liczą się jako jedno słowo. Różnica kilku słów jest jednak możliwa, ponieważ plik PDF zawiera także nagłówki, stopki, numery stron i przypisy, które Word liczy lub nie, zależnie od ustawień.',
      },
      {
        q: 'Dlaczego niektóre strony mają zero słów?',
        a: 'Takie strony nie zawierają tekstu, tylko obrazy: tak jest w przypadku strony zeskanowanej lub sfotografowanej. Narzędzie wymienia je w sekcji „Strony bez tekstu”. Należy przepuścić plik PDF przez rozpoznawanie tekstu (OCR) VellumPDF, a potem policzyć słowa ponownie.',
      },
      {
        q: 'Jak szacowany jest czas czytania?',
        a: 'Czas czytania zakłada 230 słów na minutę, czyli średnie tempo dorosłej osoby czytającej po cichu. Czas wystąpienia zakłada 130 słów na minutę, czyli spokojne tempo przemówienia lub prezentacji. Oba wyniki są zaokrąglane w górę do pełnej minuty.',
      },
      {
        q: 'Czy mój dokument jest przesyłany na serwer?',
        a: 'Nie. Tekst jest odczytywany i liczony przez przeglądarkę; plik PDF nigdy nie opuszcza urządzenia, co sprawdza się przy niepublikowanej pracy dyplomowej lub poufnym dokumencie.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’teki kelimeler ücretsiz nasıl sayılır?',
        a: 'PDF’i yükleme alanına bırakın: kelime, boşluklu ve boşluksuz karakter ve sayfa sayısı ile okuma süresi sayfa sayfa dökümle birlikte hemen görünür. Hizmet ücretsizdir, kayıt gerektirmez ve dosya cihazınızdan çıkmaz.',
      },
      {
        q: 'Kapak sayfası ve kaynakça olmadan kelimeler nasıl sayılır?',
        a: '«Yalnızca belirli sayfaları sayın» bölümüne dahil edilecek ilk ve son sayfayı yazın. Toplamlar anında güncellenir ve dışarıda bırakılan sayfalar «Sayfa sayfa döküm» bölümünde soluk gösterilir.',
      },
      {
        q: 'Sonuç Word’dekiyle aynı mı?',
        a: 'Kural aynıdır: kelime, en az bir harf veya rakam içeren, boşluksuz bir karakter dizisidir; bu yüzden e-posta ya da 2026 birer kelime sayılır. Yine de birkaç kelimelik bir fark olabilir, çünkü PDF üst bilgileri, alt bilgileri, sayfa numaralarını ve dipnotları da içerir; Word bunları ayarlarınıza göre sayar ya da saymaz.',
      },
      {
        q: 'Bazı sayfalar neden sıfır kelime gösteriyor?',
        a: 'Bu sayfalarda metin yoktur, yalnızca görüntü vardır: taranmış veya fotoğrafı çekilmiş bir sayfada durum budur. Araç bunları «Metni olmayan sayfalar» başlığı altında listeler. PDF’i VellumPDF’in metin tanıma (OCR) aracından geçirin, ardından yeniden sayın.',
      },
      {
        q: 'Okuma süresi nasıl tahmin ediliyor?',
        a: 'Okuma süresi, bir yetişkinin sessiz okuma hızı olan dakikada 230 kelimeye göre hesaplanır. Konuşma süresi, bir konuşma veya sunum için dengeli bir tempo olan dakikada 130 kelimeye göre hesaplanır. İkisi de bir sonraki dakikaya yuvarlanır.',
      },
      {
        q: 'Belgem bir sunucuya yükleniyor mu?',
        a: 'Hayır. Metni tarayıcınız okur ve sayar; PDF cihazınızdan asla çıkmaz. Bu, yayımlanmamış bir tez veya gizli bir belge için uygundur.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menghitung kata di PDF secara gratis?',
        a: 'Letakkan PDF di area unggah: jumlah kata, karakter dengan dan tanpa spasi, jumlah halaman, dan waktu baca langsung muncul, lengkap dengan rincian per halaman. Gratis, tanpa daftar, dan file tetap berada di perangkat Anda.',
      },
      {
        q: 'Bagaimana cara menghitung kata tanpa halaman sampul atau daftar pustaka?',
        a: 'Di bagian “Hitung hanya sebagian halaman”, isi halaman pertama dan terakhir yang ingin disertakan. Total langsung diperbarui, dan halaman yang dilewati diberi warna abu-abu di “Rincian per halaman”.',
      },
      {
        q: 'Apakah hasilnya sama dengan Word?',
        a: 'Aturannya sama: kata adalah rangkaian karakter tanpa spasi yang memuat setidaknya satu huruf atau angka, jadi “sehari-hari” atau “2026” masing-masing dihitung satu kata. Selisih beberapa kata tetap mungkin terjadi, karena PDF juga memuat header, footer, nomor halaman, dan catatan kaki, yang oleh Word dihitung atau tidak sesuai pengaturan Anda.',
      },
      {
        q: 'Mengapa beberapa halaman menunjukkan nol kata?',
        a: 'Halaman itu tidak berisi teks, hanya gambar: biasanya halaman hasil pindai atau foto. Alat ini mencantumkannya di “Halaman tanpa teks:”. Jalankan PDF melalui pengenalan teks (OCR) VellumPDF, lalu hitung lagi.',
      },
      {
        q: 'Bagaimana waktu baca diperkirakan?',
        a: 'Waktu baca mengasumsikan 230 kata per menit, kecepatan rata-rata orang dewasa yang membaca dalam hati. Waktu bicara mengasumsikan 130 kata per menit, kecepatan yang stabil untuk presentasi atau pidato. Keduanya dibulatkan ke atas ke menit berikutnya.',
      },
      {
        q: 'Apakah dokumen saya diunggah ke server?',
        a: 'Tidak. Teks dibaca dan dihitung oleh browser Anda; PDF tidak pernah meninggalkan perangkat Anda, cocok untuk skripsi yang belum dipublikasikan atau dokumen rahasia.',
      },
    ],
    nl: [
      {
        q: 'Hoe tel ik gratis de woorden in een PDF?',
        a: 'Sleep de PDF naar het uploadvak: het aantal woorden, tekens met en zonder spaties, pagina’s en de leestijd verschijnen direct, met een overzicht per pagina. Het is gratis, u hoeft geen account aan te maken en het bestand blijft op uw apparaat.',
      },
      {
        q: 'Hoe tel ik woorden zonder titelpagina of literatuurlijst?',
        a: 'Vul onder „Alleen bepaalde pagina’s tellen” de eerste en de laatste pagina in die moeten meetellen. De totalen worden direct bijgewerkt en de buiten beschouwing gelaten pagina’s worden grijs weergegeven in het „Overzicht per pagina”.',
      },
      {
        q: 'Is het resultaat hetzelfde als in Word?',
        a: 'De regel is dezelfde: een woord is een reeks tekens zonder spatie met minstens één letter of cijfer, dus e-mail of 2026 tellen elk als één woord. Een verschil van enkele woorden is toch mogelijk, omdat de PDF ook kop- en voetteksten, paginanummers en voetnoten bevat, die Word naargelang uw instellingen wel of niet meetelt.',
      },
      {
        q: 'Waarom tonen sommige pagina’s nul woorden?',
        a: 'Die pagina’s bevatten geen tekst, alleen afbeeldingen: dat is het geval bij een gescande of gefotografeerde pagina. De tool toont ze onder „Pagina’s zonder tekst”. Laat de PDF eerst door de tekstherkenning (OCR) van VellumPDF gaan en tel daarna opnieuw.',
      },
      {
        q: 'Hoe wordt de leestijd berekend?',
        a: 'De leestijd gaat uit van 230 woorden per minuut, het gemiddelde tempo van een volwassene die stil leest. De spreektijd gaat uit van 130 woorden per minuut, een rustig tempo voor een lezing of presentatie. Beide worden naar boven afgerond op de volgende minuut.',
      },
      {
        q: 'Wordt mijn document naar een server geüpload?',
        a: 'Nee. Uw browser leest en telt de tekst; de PDF verlaat uw apparaat nooit, wat handig is voor een niet-gepubliceerde scriptie of een vertrouwelijk document.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để đếm từ trong PDF miễn phí?',
        a: 'Thả tệp PDF vào khu vực tải lên: số từ, số ký tự có và không có dấu cách, số trang và thời gian đọc hiện ra ngay, kèm bảng chi tiết theo từng trang. Hoàn toàn miễn phí, không cần đăng ký, và tệp vẫn nằm trên thiết bị của bạn.',
      },
      {
        q: 'Làm thế nào để đếm từ mà không tính trang bìa hay danh mục tài liệu tham khảo?',
        a: 'Trong mục “Chỉ đếm một số trang”, nhập trang đầu và trang cuối cần tính. Tổng số cập nhật ngay, và các trang bị bỏ qua được làm xám trong “Chi tiết theo từng trang”.',
      },
      {
        q: 'Kết quả có giống Word không?',
        a: 'Cách đếm giống nhau: một từ là chuỗi ký tự không có dấu cách và chứa ít nhất một chữ cái hoặc chữ số. Tiếng Việt viết mỗi âm tiết cách nhau bằng dấu cách, nên công cụ đếm từng âm tiết tách bằng dấu cách là một từ, giống như Word. Vẫn có thể lệch vài từ, vì PDF còn chứa đầu trang, chân trang, số trang và chú thích cuối trang, mà Word tính hay không tùy cài đặt của bạn.',
      },
      {
        q: 'Vì sao một số trang hiện 0 từ?',
        a: 'Những trang đó không có văn bản mà chỉ có ảnh, thường là trang quét hoặc chụp. Công cụ liệt kê chúng ở mục “Trang không có văn bản:”. Hãy chạy PDF qua chức năng nhận dạng văn bản (OCR) của VellumPDF rồi đếm lại.',
      },
      {
        q: 'Thời gian đọc được ước tính như thế nào?',
        a: 'Thời gian đọc tính theo 230 từ mỗi phút, tốc độ trung bình của người lớn khi đọc thầm. Thời gian nói tính theo 130 từ mỗi phút, tốc độ đều đặn cho một bài thuyết trình hay bài phát biểu. Cả hai đều được làm tròn lên đến phút kế tiếp.',
      },
      {
        q: 'Tài liệu của tôi có bị tải lên máy chủ không?',
        a: 'Không. Trình duyệt của bạn đọc và đếm văn bản; tệp PDF không bao giờ rời khỏi thiết bị, phù hợp với luận văn chưa công bố hoặc tài liệu mật.',
      },
    ],
  },
}
