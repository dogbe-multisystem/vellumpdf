import type { Lang } from './i18n'

export interface ToolFaqEntry {
  q: string
  a: string
}

/** Rempli par la fournee SEO — vide tant que la redaction n est pas livree. */
export const toolFaq2: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'pdf-vers-images': {
    fr: [
      {
        q: 'Dans quels formats puis-je exporter les pages d’un PDF en images ?',
        a: 'VellumPDF exporte chaque page en PNG ou en JPG, selon votre choix. Le PNG convient mieux au texte net et aux captures d’écran, le JPG donne des fichiers plus légers pour les photos, avec une « Qualité JPEG » réglable. Trois résolutions sont proposées, de 108 à 288 dpi, du partage rapide à l’impression.',
      },
      {
        q: 'Comment récupérer les images de plusieurs pages en une fois ?',
        a: 'Une fois la conversion lancée, toutes les pages converties sont regroupées automatiquement dans une archive ZIP, prête à télécharger en un seul fichier. Vous n’avez pas besoin de récupérer chaque image une par une.',
      },
      {
        q: 'Mon PDF est-il envoyé sur un serveur pour être converti en images ?',
        a: 'Non, la conversion s’exécute entièrement dans votre navigateur, sur votre propre appareil. L’outil est gratuit, sans compte à créer et sans limite de nombre de pages.',
      },
          {
        q: 'Que signifient concrètement les trois niveaux de résolution proposés ?',
        a: 'Chaque niveau applique un facteur d’échelle au rendu de la page : 1,5× en standard (108 dpi), 2,5× en haute résolution (180 dpi), 4× en maximale (288 dpi), par rapport à la taille native du PDF. Plus le facteur est élevé, plus l’image est grande et nette, mais aussi plus le fichier est lourd. En JPG, le curseur « Qualité JPEG » (de 50 à 100 %, 92 % par défaut) règle en plus le compromis entre netteté et poids. « Personnalisée » accepte une valeur de 72 à 600 dpi ; sur une très grande page, elle peut être réduite pour rester dans les limites du navigateur.',
      },
      {
        q: 'Que se passe-t-il si je dépose un PDF protégé par un mot de passe ?',
        a: 'La conversion est refusée d’emblée, avec un message expliquant que le fichier est protégé et ne peut pas être traité. Il faut d’abord retirer la protection du PDF avant de le déposer ici.',
      },
      {
        q: 'Puis-je ne convertir que certaines pages du document ?',
        a: 'Oui, une plage de pages se saisit comme 1-3, 5, 8-10 ; laissée vide, toutes les pages sont converties. S’il n’y a qu’une seule page à convertir, vous obtenez directement le fichier image ; à partir de deux pages, le résultat est une archive ZIP contenant une image par page.',
      },
      {
        q: 'Peut-on exporter les pages en noir et blanc ?',
        a: 'Oui, en niveaux de gris : cochez « Niveaux de gris » et chaque image exportée est convertie, en PNG comme en JPG. C’est pratique pour une impression en noir ou une pièce jointe sobre.',
      },
    ],
    de: [
      {
        q: 'In welchen Formaten kann ich die Seiten eines PDF als Bild exportieren?',
        a: 'VellumPDF exportiert jede Seite nach Wahl als PNG oder JPG. PNG eignet sich besser für scharfen Text und Bildschirmfotos, JPG ergibt leichtere Dateien für Fotos, mit einstellbarer «JPEG-Qualität». Drei Auflösungen von 108 bis 288 dpi stehen zur Wahl, vom schnellen Teilen bis zum Druck.',
      },
      {
        q: 'Wie erhalte ich die Bilder mehrerer Seiten auf einmal?',
        a: 'Nach der Umwandlung werden alle konvertierten Seiten automatisch in einem ZIP-Archiv gesammelt, das Sie als eine einzige Datei herunterladen. Sie müssen die Bilder nicht einzeln abrufen.',
      },
      {
        q: 'Wird mein PDF zur Umwandlung an einen Server gesendet?',
        a: 'Nein, die Umwandlung läuft vollständig in Ihrem Browser, auf Ihrem eigenen Gerät. Das Werkzeug ist kostenlos, ohne Konto und ohne Begrenzung der Seitenzahl.',
      },
          {
        q: 'Was bedeuten die drei angebotenen Auflösungsstufen konkret?',
        a: 'Jede Stufe wendet einen Skalierungsfaktor auf die Darstellung der Seite an: 1,5× bei Standard (108 dpi), 2,5× bei Hoch (180 dpi), 4× bei Maximal (288 dpi), bezogen auf die native Grösse des PDF. Je höher der Faktor, desto grösser und schärfer das Bild, aber auch desto schwerer die Datei. Bei JPG regelt der Schieberegler «JPEG-Qualität» (50 bis 100 %, standardmässig 92 %) zusätzlich den Kompromiss zwischen Schärfe und Gewicht. «Benutzerdefiniert» akzeptiert 72 bis 600 dpi; bei einer sehr grossen Seite kann der Wert verringert werden, damit er in den Grenzen des Browsers bleibt.',
      },
      {
        q: 'Was passiert, wenn ich ein passwortgeschütztes PDF hier ablege?',
        a: 'Die Umwandlung wird sofort verweigert, mit einem Hinweis, dass die Datei geschützt ist und nicht verarbeitet werden kann. Der Schutz des PDF muss zuerst entfernt werden, bevor Sie es hier ablegen.',
      },
      {
        q: 'Kann ich nur bestimmte Seiten des Dokuments umwandeln?',
        a: 'Ja, ein Seitenbereich lässt sich wie 1-3, 5, 8-10 eingeben; leer gelassen werden alle Seiten umgewandelt. Ist nur eine einzige Seite zu konvertieren, erhalten Sie direkt die Bilddatei; ab zwei Seiten liegt das Ergebnis als ZIP-Archiv mit je einem Bild pro Seite vor.',
      },
      {
        q: 'Lassen sich die Seiten schwarz-weiss exportieren?',
        a: 'Ja, in Graustufen: Kreuzen Sie «Graustufen» an, und jedes exportierte Bild wird umgewandelt, als PNG wie als JPG. Praktisch für einen Schwarz-Weiss-Druck oder einen schlichten Anhang.',
      },
    ],
    it: [
      {
        q: 'In quali formati posso esportare le pagine di un PDF come immagini?',
        a: 'VellumPDF esporta ogni pagina in PNG o in JPG, a Sua scelta. Il PNG è più adatto al testo nitido e alle schermate, il JPG dà file più leggeri per le foto, con una «Qualità JPEG» regolabile. Sono proposte tre risoluzioni, da 108 a 288 dpi, dalla condivisione rapida alla stampa.',
      },
      {
        q: 'Come recupero le immagini di più pagine in una sola volta?',
        a: 'Una volta avviata la conversione, tutte le pagine convertite vengono raccolte automaticamente in un archivio ZIP, pronto da scaricare in un unico file. Non deve recuperare le immagini una per una.',
      },
      {
        q: 'Il mio PDF viene inviato a un server per essere convertito in immagini?',
        a: 'No, la conversione avviene interamente nel Suo browser, sul Suo dispositivo. Lo strumento è gratuito, senza creazione di account e senza limite al numero di pagine.',
      },
          {
        q: 'Cosa significano concretamente i tre livelli di risoluzione proposti?',
        a: 'Ogni livello applica un fattore di scala al rendering della pagina: 1,5× in standard (108 dpi), 2,5× in alta risoluzione (180 dpi), 4× in massima (288 dpi), rispetto alla dimensione nativa del PDF. Più il fattore è alto, più l’immagine è grande e nitida, ma anche più il file è pesante. In JPG, il cursore «Qualità JPEG» (da 50 a 100 %, 92 % di default) regola inoltre il compromesso tra nitidezza e peso. «Personalizzata» accetta un valore da 72 a 600 dpi; su una pagina molto grande può essere ridotto per restare nei limiti del browser.',
      },
      {
        q: 'Cosa succede se deposito un PDF protetto da password?',
        a: 'La conversione viene rifiutata subito, con un messaggio che spiega che il file è protetto e non può essere elaborato. Occorre prima rimuovere la protezione del PDF prima di depositarlo qui.',
      },
      {
        q: 'Posso convertire solo alcune pagine del documento?',
        a: 'Sì, un intervallo di pagine si inserisce come 1-3, 5, 8-10; lasciato vuoto, vengono convertite tutte le pagine. Se c’è una sola pagina da convertire, ottiene direttamente il file immagine; da due pagine in su, il risultato è un archivio ZIP con un’immagine per pagina.',
      },
      {
        q: 'Si possono esportare le pagine in bianco e nero?',
        a: 'Sì, in scala di grigi: selezioni «Scala di grigi» e ogni immagine esportata viene convertita, in PNG come in JPG. È comodo per una stampa in bianco e nero o un allegato sobrio.',
      },
    ],
    en: [
      {
        q: 'What image formats can I export the pages of a PDF to?',
        a: 'VellumPDF exports each page as PNG or JPG, as you choose. PNG suits sharp text and screenshots best, JPG gives lighter files for photos, with an adjustable “JPEG quality”. Three resolutions are offered, from 108 to 288 dpi, from quick sharing to printing.',
      },
      {
        q: 'How do I get the images for several pages at once?',
        a: 'Once the conversion runs, every converted page is automatically bundled into a ZIP archive, ready to download as a single file. You don’t need to retrieve each image one by one.',
      },
      {
        q: 'Is my PDF sent to a server to be converted into images?',
        a: 'No, the conversion runs entirely in your browser, on your own device. The tool is free, requires no account, and has no limit on the number of pages.',
      },
          {
        q: 'What do the three resolution levels actually mean?',
        a: 'Each level applies a scale factor to the page rendering: 1.5× for standard (108 dpi), 2.5× for high (180 dpi), 4× for maximum (288 dpi), relative to the PDF’s native size. The higher the factor, the larger and sharper the image, but also the heavier the file. For JPG, the “JPEG quality” slider (50 to 100 %, 92 % by default) also sets the balance between sharpness and weight. “Custom” accepts 72 to 600 dpi; on a very large page it may be lowered to stay within the browser’s limits.',
      },
      {
        q: 'What happens if I drop in a password-protected PDF?',
        a: 'Conversion is refused outright, with a message explaining that the file is protected and cannot be processed. The PDF’s protection needs to be removed before dropping it in here.',
      },
      {
        q: 'Can I convert only certain pages of the document?',
        a: 'Yes, a page range can be entered like 1-3, 5, 8-10; left empty, every page is converted. If there is only a single page to convert, you get the image file directly; from two pages on, the result is a ZIP archive with one image per page.',
      },
      {
        q: 'Can the pages be exported in black and white?',
        a: 'Yes, in grayscale: tick “Grayscale” and every exported image is converted, in PNG as in JPG. Handy for black-and-white printing or a plain attachment.',
      },
    ],
    es: [
      {
        q: '¿En qué formatos puedo exportar las páginas de un PDF como imágenes?',
        a: 'VellumPDF exporta cada página en PNG o en JPG, a su elección. El PNG conviene más al texto nítido y a las capturas de pantalla, el JPG da archivos más ligeros para las fotos, con una «Calidad JPEG» ajustable. Se proponen tres resoluciones, de 108 a 288 dpi, del envío rápido a la impresión.',
      },
      {
        q: '¿Cómo recupero las imágenes de varias páginas a la vez?',
        a: 'Una vez lanzada la conversión, todas las páginas convertidas se agrupan automáticamente en un archivo ZIP, listo para descargar en un solo archivo. No necesita recuperar cada imagen una por una.',
      },
      {
        q: '¿Se envía mi PDF a un servidor para convertirlo en imágenes?',
        a: 'No, la conversión se ejecuta enteramente en su navegador, en su propio equipo. La herramienta es gratuita, sin necesidad de crear una cuenta y sin límite de número de páginas.',
      },
      {
        q: '¿Qué significan en concreto los tres niveles de resolución propuestos?',
        a: 'Cada nivel aplica un factor de escala al renderizado de la página: 1,5× en estándar (108 dpi), 2,5× en alta (180 dpi), 4× en máxima (288 dpi), respecto al tamaño nativo del PDF. Cuanto mayor es el factor, más grande y nítida es la imagen, pero también más pesado el archivo. En JPG, el control «Calidad JPEG» (de 50 a 100 %, 92 % por defecto) ajusta además el compromiso entre nitidez y peso. «Personalizada» acepta de 72 a 600 dpi; en una página muy grande puede reducirse para no superar los límites del navegador.',
      },
      {
        q: '¿Qué ocurre si deposito un PDF protegido con contraseña?',
        a: 'La conversión se rechaza de inmediato, con un mensaje que explica que el archivo está protegido y no puede procesarse. Primero hay que retirar la protección del PDF antes de depositarlo aquí.',
      },
      {
        q: '¿Puedo convertir solo algunas páginas del documento?',
        a: 'Sí, un rango de páginas se indica como 1-3, 5, 8-10; dejado vacío, se convierten todas las páginas. Si solo hay una página que convertir, obtiene directamente el archivo de imagen; a partir de dos páginas, el resultado es un archivo ZIP con una imagen por página.',
      },
      {
        q: '¿Se pueden exportar las páginas en blanco y negro?',
        a: 'Sí, en escala de grises: marque «Escala de grises» y cada imagen exportada se convierte, en PNG como en JPG. Resulta práctico para imprimir en blanco y negro o para un adjunto sobrio.',
      },
    ],
    pt: [
      {
        q: 'Em que formatos posso exportar as páginas de um PDF como imagens?',
        a: 'O VellumPDF exporta cada página em PNG ou em JPG, à sua escolha. O PNG é mais adequado a texto nítido e capturas de tela, o JPG gera arquivos mais leves para fotos, com uma «Qualidade JPEG» ajustável. São propostas três resoluções, de 108 a 288 dpi, do compartilhamento rápido à impressão.',
      },
      {
        q: 'Como recupero as imagens de várias páginas de uma vez?',
        a: 'Depois de iniciada a conversão, todas as páginas convertidas são reunidas automaticamente em um arquivo ZIP, pronto para baixar em um único arquivo. Você não precisa recuperar cada imagem uma a uma.',
      },
      {
        q: 'O meu PDF é enviado a um servidor para ser convertido em imagens?',
        a: 'Não, a conversão é executada inteiramente no seu navegador, no seu próprio computador. A ferramenta é gratuita, sem precisar criar uma conta e sem limite de número de páginas.',
      },
      {
        q: 'O que significam, na prática, os três níveis de resolução oferecidos?',
        a: 'Cada nível aplica um fator de escala à renderização da página: 1,5× no padrão (108 dpi), 2,5× na alta (180 dpi), 4× na máxima (288 dpi), em relação ao tamanho nativo do PDF. Quanto maior o fator, maior e mais nítida a imagem, mas também mais pesado o arquivo. Em JPG, o controle «Qualidade JPEG» (de 50 a 100 %, 92 % por padrão) ajusta ainda o equilíbrio entre nitidez e peso. «Personalizada» aceita de 72 a 600 dpi; em uma página muito grande, pode ser reduzida para ficar dentro dos limites do navegador.',
      },
      {
        q: 'O que acontece se eu depositar um PDF protegido por senha?',
        a: 'A conversão é recusada imediatamente, com uma mensagem que explica que o arquivo está protegido e não pode ser processado. Primeiro é preciso remover a proteção do PDF antes de depositá-lo aqui.',
      },
      {
        q: 'Posso converter só algumas páginas do documento?',
        a: 'Sim, um intervalo de páginas é indicado como 1-3, 5, 8-10; se ficar vazio, todas as páginas são convertidas. Se houver só uma página a converter, você recebe diretamente o arquivo de imagem; a partir de duas páginas, o resultado é um arquivo ZIP com uma imagem por página.',
      },
      {
        q: 'É possível exportar as páginas em preto e branco?',
        a: 'Sim, em escala de cinza: marque «Escala de cinza» e cada imagem exportada é convertida, em PNG ou em JPG. É prático para imprimir em preto e branco ou para um anexo sóbrio.',
      },
    ],
    hi: [
      {
        q: 'PDF के पृष्ठों को इमेज के रूप में मैं किन फ़ॉर्मैट में एक्सपोर्ट कर सकता हूँ?',
        a: 'VellumPDF हर पृष्ठ को आपकी पसंद के अनुसार PNG या JPG में एक्सपोर्ट करता है। साफ़ टेक्स्ट और स्क्रीनशॉट के लिए PNG बेहतर है, जबकि फ़ोटो के लिए JPG हल्की फ़ाइलें देता है, जिसमें “JPEG गुणवत्ता” बदली जा सकती है। तीन रिज़ॉल्यूशन मिलते हैं, 108 से 288 dpi तक, तेज़ साझा करने से लेकर प्रिंट तक।',
      },
      {
        q: 'कई पृष्ठों की इमेज एक साथ कैसे पाएँ?',
        a: 'रूपांतरण शुरू होने के बाद सभी बदले हुए पृष्ठ अपने आप एक ZIP आर्काइव में जुड़ जाते हैं, जो एक ही फ़ाइल के रूप में डाउनलोड के लिए तैयार रहती है। हर इमेज को एक-एक करके उठाने की ज़रूरत नहीं।',
      },
      {
        q: 'क्या मेरी PDF को इमेज में बदलने के लिए सर्वर पर भेजा जाता है?',
        a: 'नहीं, रूपांतरण पूरी तरह आपके ब्राउज़र में, आपके अपने डिवाइस पर चलता है। टूल मुफ़्त है, खाता बनाने की ज़रूरत नहीं और पृष्ठों की संख्या की कोई सीमा नहीं।',
      },
      {
        q: 'पेश किए गए तीनों रिज़ॉल्यूशन स्तरों का ठोस मतलब क्या है?',
        a: 'हर स्तर पृष्ठ के रेंडर पर एक स्केल गुणक लगाता है: मानक में 1,5× (108 dpi), उच्च रिज़ॉल्यूशन में 2,5× (180 dpi), अधिकतम में 4× (288 dpi), PDF के मूल आकार की तुलना में। गुणक जितना बड़ा, इमेज उतनी बड़ी और साफ़, पर फ़ाइल भी उतनी भारी। JPG में “JPEG गुणवत्ता” स्लाइडर (50 से 100 %, डिफ़ॉल्ट 92 %) साफ़पन और वज़न के बीच का समझौता भी तय करता है। “कस्टम” 72 से 600 dpi का मान लेता है; बहुत बड़े पृष्ठ पर ब्राउज़र की सीमाओं में रहने के लिए उसे घटाया जा सकता है।',
      },
      {
        q: 'अगर मैं पासवर्ड से सुरक्षित PDF छोड़ूँ तो क्या होता है?',
        a: 'रूपांतरण शुरू में ही मना हो जाता है, एक संदेश के साथ जो बताता है कि फ़ाइल सुरक्षित है और संसाधित नहीं हो सकती। यहाँ छोड़ने से पहले PDF की सुरक्षा हटानी होगी।',
      },
      {
        q: 'क्या मैं दस्तावेज़ के सिर्फ़ कुछ पृष्ठ बदल सकता हूँ?',
        a: 'हाँ, पृष्ठों की सीमा 1-3, 5, 8-10 की तरह लिखी जाती है; खाली छोड़ने पर सभी पृष्ठ बदले जाते हैं। अगर बदलने को सिर्फ़ एक पृष्ठ हो तो इमेज फ़ाइल सीधे मिलती है; दो पृष्ठों से ऊपर नतीजा एक ZIP आर्काइव होता है, हर पृष्ठ की एक इमेज के साथ।',
      },
      {
        q: 'क्या पृष्ठ श्वेत-श्याम में एक्सपोर्ट हो सकते हैं?',
        a: 'हाँ, ग्रे के स्तरों में: “ग्रे स्केल” पर निशान लगाएँ और हर एक्सपोर्ट की गई इमेज बदल जाती है, PNG में भी और JPG में भी। यह काले रंग में प्रिंट या सादे अटैचमेंट के लिए सुविधाजनक है।',
      },
    ],
    ar: [
      {
        q: 'بأي صيغ يمكنني تصدير صفحات ملف PDF كصور؟',
        a: 'يصدّر VellumPDF كل صفحة بصيغة PNG أو JPG بحسب اختيارك. وتناسب PNG النص الواضح ولقطات الشاشة، أما JPG فيعطي ملفات أخف للصور الفوتوغرافية، مع «جودة JPEG» قابلة للضبط. وتُعرض ثلاث دقات، من 108 إلى 288 dpi، من المشاركة السريعة إلى الطباعة.',
      },
      {
        q: 'كيف أسترجع صور عدة صفحات دفعة واحدة؟',
        a: 'بمجرد بدء التحويل، تُجمَّع كل الصفحات المحوَّلة تلقائيًا في أرشيف ZIP، جاهز للتنزيل في ملف واحد. ولا حاجة إلى استرجاع كل صورة على حدة.',
      },
      {
        q: 'هل يُرسل ملف PDF الخاص بي إلى خادم ليُحوَّل إلى صور؟',
        a: 'لا، يجري التحويل بالكامل داخل متصفحك، على جهازك أنت. والأداة مجانية، وبلا حساب يجب إنشاؤه وبلا حد لعدد الصفحات.',
      },
      {
        q: 'ماذا تعني عمليًا مستويات الدقة الثلاثة المعروضة؟',
        a: 'يطبّق كل مستوى معامل مقياس على عرض الصفحة: 1.5× في المستوى القياسي (108 dpi)، و2.5× في الدقة العالية (180 dpi)، و4× في القصوى (288 dpi)، قياسًا إلى الحجم الأصلي لملف PDF. وكلما ارتفع المعامل صارت الصورة أكبر وأوضح، لكن الملف يصبح أثقل. وفي JPG، يضبط المنزلق «جودة JPEG» (من 50 إلى 100%، و92% افتراضيًا) المفاضلة بين الوضوح والوزن. وتقبل «مخصّصة» قيمة من 72 إلى 600 dpi؛ وفي صفحة كبيرة جدًا، قد تُخفَّض لتبقى ضمن حدود المتصفح.',
      },
      {
        q: 'ماذا يحدث إذا أفلتّ ملف PDF محميًا بكلمة مرور؟',
        a: 'يُرفض التحويل فورًا، برسالة تشرح أن الملف محمي ولا يمكن معالجته. فيجب أولًا إزالة الحماية عن ملف PDF قبل إفلاته هنا.',
      },
      {
        q: 'هل يمكنني تحويل بعض صفحات المستند فقط؟',
        a: 'نعم، يُدخل نطاق الصفحات مثل 1-3, 5, 8-10؛ وإذا تُرك فارغًا حُوِّلت كل الصفحات. وإذا لم تكن هناك سوى صفحة واحدة للتحويل، حصلت مباشرة على ملف الصورة؛ وابتداءً من صفحتين، تكون النتيجة أرشيف ZIP يحوي صورة لكل صفحة.',
      },
      {
        q: 'هل يمكن تصدير الصفحات بالأبيض والأسود؟',
        a: 'نعم، بتدرجات الرمادي: حدّد «تدرجات الرمادي» فتُحوَّل كل صورة مصدَّرة، سواء بصيغة PNG أو JPG. وهذا عملي للطباعة بالأسود أو لمرفق بسيط.',
      },
    ],
    th: [
      {
        q: 'ส่งออกหน้าของ PDF เป็นรูปภาพได้ในรูปแบบใดบ้าง',
        a: 'VellumPDF ส่งออกแต่ละหน้าเป็น PNG หรือ JPG ตามที่คุณเลือก PNG เหมาะกับข้อความที่คมชัดและภาพแคปเจอร์หน้าจอ JPG ให้ไฟล์ที่เบากว่าสำหรับรูปถ่าย โดยปรับ “คุณภาพ JPEG” ได้ มีความละเอียดสามระดับ ตั้งแต่ 108 ถึง 288 dpi ตั้งแต่แชร์อย่างรวดเร็วไปจนถึงการพิมพ์',
      },
      {
        q: 'เก็บรูปภาพของหลายหน้าในครั้งเดียวได้อย่างไร',
        a: 'เมื่อเริ่มการแปลง ทุกหน้าที่แปลงจะถูกรวมในไฟล์ ZIP โดยอัตโนมัติ พร้อมดาวน์โหลดเป็นไฟล์เดียว ไม่ต้องเก็บรูปภาพทีละรูป',
      },
      {
        q: 'PDF ของฉันถูกส่งไปยังเซิร์ฟเวอร์เพื่อแปลงเป็นรูปภาพหรือไม่',
        a: 'ไม่ การแปลงทำงานทั้งหมดในเบราว์เซอร์ของคุณ บนอุปกรณ์ของคุณเอง เครื่องมือนี้ฟรี ไม่ต้องสร้างบัญชี และไม่จำกัดจำนวนหน้า',
      },
      {
        q: 'ความละเอียดสามระดับที่เสนอหมายความว่าอย่างไรในทางปฏิบัติ',
        a: 'แต่ละระดับใช้ตัวคูณสัดส่วนกับการเรนเดอร์หน้า คือ 1.5 เท่าในระดับมาตรฐาน (108 dpi) 2.5 เท่าในความละเอียดสูง (180 dpi) 4 เท่าในระดับสูงสุด (288 dpi) เทียบกับขนาดดั้งเดิมของ PDF ตัวคูณยิ่งสูง ภาพยิ่งใหญ่และคมชัด แต่ไฟล์ก็ยิ่งหนัก ใน JPG แถบเลื่อน “คุณภาพ JPEG” (50 ถึง 100% ค่าเริ่มต้น 92%) ยังปรับข้อแลกเปลี่ยนระหว่างความคมชัดกับน้ำหนักได้ “กำหนดเอง” รับค่า 72 ถึง 600 dpi บนหน้าที่ใหญ่มาก ค่านี้อาจถูกลดลงเพื่อให้อยู่ในขีดจำกัดของเบราว์เซอร์',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากฉันวาง PDF ที่ป้องกันด้วยรหัสผ่าน',
        a: 'การแปลงถูกปฏิเสธทันที พร้อมข้อความอธิบายว่าไฟล์ถูกป้องกันและประมวลผลไม่ได้ ต้องลบการป้องกันของ PDF ก่อนวางที่นี่',
      },
      {
        q: 'แปลงเฉพาะบางหน้าของเอกสารได้หรือไม่',
        a: 'ได้ ป้อนช่วงหน้าเช่น 1-3, 5, 8-10 หากเว้นว่าง จะแปลงทุกหน้า หากมีเพียงหน้าเดียวที่ต้องแปลง จะได้ไฟล์รูปภาพโดยตรง ตั้งแต่สองหน้าขึ้นไป ผลลัพธ์เป็นไฟล์ ZIP ที่มีหนึ่งรูปภาพต่อหน้า',
      },
      {
        q: 'ส่งออกหน้าเป็นขาวดำได้หรือไม่',
        a: 'ได้ เป็นระดับสีเทา เลือก “ระดับสีเทา” แล้วทุกรูปภาพที่ส่งออกจะถูกแปลง ทั้งใน PNG และ JPG สะดวกสำหรับการพิมพ์ขาวดำหรือไฟล์แนบที่เรียบง่าย',
      },
    ],
    ja: [
      {
        q: 'PDFのページを、どの形式の画像で書き出せますか？',
        a: 'VellumPDFは、各ページを、PNGまたはJPGで、お好みに応じて書き出します。PNGは、鮮明なテキストやスクリーンショットに向いています。JPGは、写真向きに軽いファイルを作り、「JPEG品質」を調整できます。解像度は3段階で、108〜288 dpiの範囲です。手軽な共有から、印刷までに対応します。',
      },
      {
        q: '複数のページの画像を、まとめて取り出すには？',
        a: '変換を始めると、変換されたすべてのページが、自動的に1つのZIPファイルにまとめられ、1つのファイルとして、すぐにダウンロードできます。画像を1枚ずつ取り出す必要はありません。',
      },
      {
        q: '画像に変換するために、PDFはサーバーに送られますか？',
        a: 'いいえ。変換は、すべて、お使いのブラウザー内の、お使いのパソコン上で実行されます。ツールは無料で、アカウントの作成も不要で、ページ数の制限もありません。',
      },
      {
        q: '3つの解像度のレベルは、実際には、どういう意味ですか？',
        a: '各レベルは、ページの描画に倍率をかけます。標準は1.5倍（108 dpi）、高は2.5倍（180 dpi）、最高は4倍（288 dpi）で、PDF本来のサイズが基準です。倍率が高いほど、画像は大きく鮮明になりますが、ファイルも重くなります。JPGでは、「JPEG品質」の調整（50〜100％、既定は92％）が、鮮明さと重さのバランスをさらに調整します。「カスタム」は72〜600 dpiを受け付けます。非常に大きなページでは、ブラウザーの制限に収まるよう、下げられることがあります。',
      },
      {
        q: 'パスワードで保護されたPDFをドロップすると、どうなりますか？',
        a: '変換はすぐに拒否され、ファイルが保護されていて処理できないことを説明するメッセージが表示されます。先に、PDFの保護を外してから、ここにドロップする必要があります。',
      },
      {
        q: 'ドキュメントの一部のページだけを変換できますか？',
        a: 'はい。ページ範囲は「1-3, 5, 8-10」のように指定します。空欄の場合は、すべてのページが変換されます。変換するページが1つだけなら、画像ファイルがそのまま届きます。2ページ以上になると、結果は、1ページにつき1枚の画像を含むZIPファイルになります。',
      },
      {
        q: 'ページを白黒で書き出せますか？',
        a: 'はい。グレースケールで可能です。「グレースケール」にチェックを入れると、書き出される各画像が、PNGでもJPGでも変換されます。白黒で印刷するときや、落ち着いた添付ファイルにするときに便利です。',
      },
    ],
    uk: [
      {
        q: 'У яких форматах можна експортувати сторінки PDF у зображення?',
        a: 'VellumPDF експортує кожну сторінку у PNG чи JPG на Ваш вибір. PNG краще підходить для чіткого тексту й знімків екрана, JPG дає легші файли для фотографій, із налаштовуваною «Якістю JPEG». Пропонуються три роздільні здатності, від 108 до 288 dpi, від швидкого поширення до друку.',
      },
      {
        q: 'Як забрати зображення кількох сторінок за один раз?',
        a: 'Після запуску конвертації всі конвертовані сторінки автоматично збираються в архів ZIP, готовий до завантаження одним файлом. Вам не потрібно забирати кожне зображення по одному.',
      },
      {
        q: 'Чи мій PDF надсилається на сервер, щоб конвертуватися в зображення?',
        a: 'Ні, конвертація виконується цілком у Вашому браузері, на Вашому власному пристрої. Інструмент безкоштовний, без облікового запису й без обмеження кількості сторінок.',
      },
      {
        q: 'Що конкретно означають три запропоновані рівні роздільної здатності?',
        a: 'Кожен рівень застосовує коефіцієнт масштабу до відтворення сторінки: 1,5× у стандартному (108 dpi), 2,5× у високій роздільній здатності (180 dpi), 4× у максимальній (288 dpi), порівняно з рідним розміром PDF. Що вищий коефіцієнт, то більше й чіткіше зображення, але й важчий файл. У JPG повзунок «Якість JPEG» (від 50 до 100 %, за замовчуванням 92 %) додатково регулює компроміс між чіткістю та вагою. «Власна» приймає значення від 72 до 600 dpi; на дуже великій сторінці її може бути зменшено, щоб не виходити за обмеження браузера.',
      },
      {
        q: 'Що буде, якщо я перетягну PDF, захищений паролем?',
        a: 'Конвертацію відхиляють одразу, із повідомленням, що файл захищений і його не можна обробити. Спершу треба зняти захист із PDF, перш ніж перетягувати його сюди.',
      },
      {
        q: 'Чи можна конвертувати лише деякі сторінки документа?',
        a: 'Так, діапазон сторінок вводиться як 1-3, 5, 8-10; якщо залишити його порожнім, конвертуються всі сторінки. Якщо конвертувати треба лише одну сторінку, Ви одразу отримуєте файл зображення; від двох сторінок результатом є архів ZIP, що містить по одному зображенню на сторінку.',
      },
      {
        q: 'Чи можна експортувати сторінки чорно-білими?',
        a: 'Так, у відтінках сірого: позначте «Відтінки сірого», і кожне експортоване зображення конвертується, і в PNG, і в JPG. Це зручно для друку чорним чи для стриманого вкладення.',
      },
    ],
    ko: [
      {
        q: 'PDF 페이지를 어떤 형식의 이미지로 내보낼 수 있나요?',
        a: 'VellumPDF는 각 페이지를 PNG 또는 JPG 중 원하는 형식으로 내보냅니다. PNG는 선명한 텍스트와 화면 캡처에 적합하고, JPG는 사진에 맞게 파일이 더 가벼우며 「JPEG 화질」을 조절할 수 있습니다. 빠른 공유부터 인쇄까지, 108~288 dpi의 해상도 세 가지가 제공됩니다.',
      },
      {
        q: '여러 페이지의 이미지를 한꺼번에 받으려면 어떻게 하나요?',
        a: '변환을 시작하면 변환된 모든 페이지가 자동으로 ZIP 파일 하나에 모여 한 번에 내려받을 수 있습니다. 이미지를 하나씩 받을 필요가 없습니다.',
      },
      {
        q: '이미지로 변환하기 위해 PDF가 서버로 전송되나요?',
        a: '아니요, 변환은 전적으로 사용자의 브라우저, 사용자의 컴퓨터에서 실행됩니다. 도구는 무료이며 계정을 만들 필요도, 페이지 수 제한도 없습니다.',
      },
      {
        q: '제공되는 세 가지 해상도 수준은 실제로 무엇을 의미하나요?',
        a: '각 수준은 페이지 렌더링에 배율을 적용합니다. PDF 원래 크기를 기준으로 표준은 1.5배(108 dpi), 높음은 2.5배(180 dpi), 최대는 4배(288 dpi)입니다. 배율이 클수록 이미지가 더 크고 선명하지만 파일도 더 무거워집니다. JPG에서는 「JPEG 화질」 조절(50~100 %, 기본 92 %)로 선명도와 용량의 균형을 추가로 맞출 수 있습니다. 「사용자 지정」은 72~600 dpi를 받으며, 매우 큰 페이지에서는 브라우저의 제한 안에 들도록 낮춰질 수 있습니다.',
      },
      {
        q: '비밀번호로 보호된 PDF를 올리면 어떻게 되나요?',
        a: '변환이 즉시 거부되며, 파일이 보호되어 있어 처리할 수 없다는 메시지가 나타납니다. 이곳에 올리기 전에 먼저 PDF의 보호를 해제해야 합니다.',
      },
      {
        q: '문서의 일부 페이지만 변환할 수 있나요?',
        a: '네, 페이지 범위는 1-3, 5, 8-10처럼 입력하며, 비워 두면 모든 페이지가 변환됩니다. 변환할 페이지가 하나뿐이면 이미지 파일을 바로 받고, 두 페이지 이상이면 페이지마다 이미지 하나가 들어 있는 ZIP 파일을 받습니다.',
      },
      {
        q: '페이지를 흑백으로 내보낼 수 있나요?',
        a: '네, 회색조로 가능합니다. 「회색조」를 선택하면 내보내는 각 이미지가 PNG든 JPG든 변환됩니다. 흑백으로 인쇄하거나 차분한 첨부 파일이 필요할 때 편리합니다.',
      },
    ],
    ru: [
      {
        q: 'В каких форматах можно экспортировать страницы PDF в изображения?',
        a: 'VellumPDF экспортирует каждую страницу в PNG или JPG на ваш выбор. PNG лучше подходит для чёткого текста и снимков экрана, JPG даёт более лёгкие файлы для фотографий, с настраиваемым «Качеством JPEG». Предлагаются три разрешения, от 108 до 288 dpi — от быстрой отправки до печати.',
      },
      {
        q: 'Как получить изображения сразу с нескольких страниц?',
        a: 'После запуска преобразования все преобразованные страницы автоматически собираются в ZIP-архив, готовый к скачиванию одним файлом. Не нужно забирать каждое изображение по одному.',
      },
      {
        q: 'Отправляется ли мой PDF на сервер для преобразования в изображения?',
        a: 'Нет, преобразование полностью выполняется в вашем браузере, на вашем собственном устройстве. Инструмент бесплатный, без необходимости создавать аккаунт и без ограничения числа страниц.',
      },
      {
        q: 'Что на самом деле означают три предлагаемых уровня разрешения?',
        a: 'Каждый уровень применяет коэффициент масштаба к отрисовке страницы: 1,5× в стандартном (108 dpi), 2,5× в высоком (180 dpi), 4× в максимальном (288 dpi) относительно исходного размера PDF. Чем выше коэффициент, тем больше и чётче изображение, но и тяжелее файл. Для JPG ползунок «Качество JPEG» (от 50 до 100 %, по умолчанию 92 %) дополнительно настраивает компромисс между чёткостью и весом. «Своё» принимает значение от 72 до 600 dpi; на очень большой странице оно может быть уменьшено, чтобы уложиться в ограничения браузера.',
      },
      {
        q: 'Что будет, если загрузить PDF, защищённый паролем?',
        a: 'Преобразование сразу отклоняется с сообщением о том, что файл защищён и не может быть обработан. Сначала нужно снять защиту с PDF, а затем загрузить его сюда.',
      },
      {
        q: 'Можно ли преобразовать только некоторые страницы документа?',
        a: 'Да, диапазон страниц вводится как 1-3, 5, 8-10; если оставить пустым, преобразуются все страницы. Если нужно преобразовать всего одну страницу, вы сразу получаете файл-изображение; начиная с двух страниц результат — ZIP-архив с одним изображением на страницу.',
      },
      {
        q: 'Можно ли экспортировать страницы в чёрно-белом виде?',
        a: 'Да, в оттенках серого: отметьте «Оттенки серого», и каждое экспортируемое изображение будет преобразовано — и в PNG, и в JPG. Это удобно для печати в чёрном цвете или сдержанного вложения.',
      },
    ],
    zh: [
      {
        q: '我可以把 PDF 的页面导出为哪些图片格式？',
        a: 'VellumPDF 可以把每一页导出为 PNG 或 JPG，由您选择。PNG 更适合清晰的文字和屏幕截图，JPG 生成的文件更小，适合照片，并带有可调的“JPEG 质量”。提供三种分辨率，从 108 到 288 dpi，从快速分享到打印。',
      },
      {
        q: '如何一次取回多页的图片？',
        a: '一旦开始转换，所有转换后的页面都会自动打包到一个 ZIP 压缩包中，作为一个文件即可下载。您不需要逐张取回每一张图片。',
      },
      {
        q: '我的 PDF 会被发送到服务器，来转换为图片吗？',
        a: '不会，转换完全在您的浏览器中、在您自己的设备上进行。这个工具免费，无需创建账号，也不限制页数。',
      },
      {
        q: '所提供的三个分辨率级别，具体是什么意思？',
        a: '每个级别都会对页面的渲染应用一个缩放系数：标准为 1.5 倍（108 dpi），高分辨率为 2.5 倍（180 dpi），最高为 4 倍（288 dpi），以 PDF 的原生尺寸为基准。系数越高，图像越大、越清晰，但文件也越大。选择 JPG 时，“JPEG 质量”滑块（50% 至 100%，默认 92%）还会进一步调节清晰度与大小之间的取舍。“自定义”接受 72 至 600 dpi 的数值；在非常大的页面上，它可能会被调低，以保持在浏览器的限制之内。',
      },
      {
        q: '如果我放入一个受密码保护的 PDF，会怎样？',
        a: '转换会被直接拒绝，并给出一条消息，说明该文件受到保护，无法处理。需要先移除 PDF 的保护，再放到这里。',
      },
      {
        q: '可以只转换文档中的某几页吗？',
        a: '可以，页码范围可以这样输入：1-3, 5, 8-10；留空则转换所有页面。如果只有一页要转换，会直接得到图像文件；两页或以上时，结果是一个 ZIP 压缩包，每页一张图片。',
      },
      {
        q: '可以把页面导出为黑白的吗？',
        a: '可以，用灰度：勾选“灰度”，每张导出的图片都会被转换，无论是 PNG 还是 JPG。这对黑白打印或朴素的附件很方便。',
      },
    ],
    pl: [
      {
        q: 'W jakich formatach mogę eksportować strony pliku PDF jako obrazy?',
        a: 'VellumPDF eksportuje każdą stronę w formacie PNG lub JPG, według wyboru. PNG lepiej nadaje się do ostrego tekstu i zrzutów ekranu, JPG tworzy lżejsze pliki dla zdjęć, z regulowaną „Jakością JPEG”. Proponowane są trzy rozdzielczości, od 108 do 288 dpi, od szybkiego udostępnienia po druk.',
      },
      {
        q: 'Jak odzyskuję obrazy z kilku stron naraz?',
        a: 'Po rozpoczęciu konwersji wszystkie przekonwertowane strony są automatycznie zbierane w plik ZIP, gotowy do pobrania w jednym pliku. Nie musisz odzyskiwać każdego obrazu osobno.',
      },
      {
        q: 'Czy mój plik PDF jest wysyłany na serwer, aby zostać przekonwertowanym na obrazy?',
        a: 'Nie, konwersja odbywa się w całości w Twojej przeglądarce, na Twoim własnym komputerze. Narzędzie jest darmowe, bez konieczności zakładania konta i bez limitu liczby stron.',
      },
      {
        q: 'Co w praktyce oznaczają trzy oferowane poziomy rozdzielczości?',
        a: 'Każdy poziom stosuje współczynnik skali do renderowania strony: 1,5× w wersji standardowej (108 dpi), 2,5× w wysokiej (180 dpi), 4× w maksymalnej (288 dpi), względem natywnego rozmiaru pliku PDF. Im większy współczynnik, tym większy i ostrzejszy obraz, ale też cięższy plik. W formacie JPG regulacja „Jakość JPEG” (od 50 do 100%, domyślnie 92%) dodatkowo dostosowuje równowagę między ostrością a wagą pliku. „Niestandardowa” akceptuje od 72 do 600 dpi; przy bardzo dużej stronie może zostać zmniejszona, aby zmieścić się w limitach przeglądarki.',
      },
      {
        q: 'Co się dzieje, jeśli umieszczę plik PDF zabezpieczony hasłem?',
        a: 'Konwersja jest natychmiast odrzucana, z komunikatem wyjaśniającym, że plik jest zabezpieczony i nie może zostać przetworzony. Najpierw trzeba usunąć zabezpieczenie pliku PDF, zanim się go tu umieści.',
      },
      {
        q: 'Czy mogę przekonwertować tylko niektóre strony dokumentu?',
        a: 'Tak, zakres stron wskazuje się jako 1-3, 5, 8-10; jeśli pozostanie pusty, konwertowane są wszystkie strony. Jeśli do konwersji jest tylko jedna strona, otrzymujesz bezpośrednio plik obrazu; od dwóch stron wynikiem jest plik ZIP z jednym obrazem na stronę.',
      },
      {
        q: 'Czy można eksportować strony w czerni i bieli?',
        a: 'Tak, w skali szarości: zaznacz „Skala szarości”, a każdy eksportowany obraz zostaje przekonwertowany, w formacie PNG lub JPG. Jest to przydatne do druku czarno-białego albo do skromnego załącznika.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’in sayfalarını hangi biçimlerde görsel olarak dışa aktarabilirim?',
        a: 'VellumPDF, seçiminize göre her sayfayı PNG veya JPG olarak dışa aktarır. PNG net metin ve ekran görüntüleri için daha uygundur, JPG fotoğraflar için daha hafif dosyalar verir, ayarlanabilir bir «JPEG kalitesi» ile. Hızlı paylaşımdan yazdırmaya, 108’den 288 dpi’ye kadar üç çözünürlük sunulur.',
      },
      {
        q: 'Birden çok sayfanın görsellerini tek seferde nasıl alırım?',
        a: 'Dönüştürme başladığında, dönüştürülen tüm sayfalar otomatik olarak tek bir dosya olarak indirmeye hazır bir ZIP arşivinde toplanır. Her görseli tek tek almanıza gerek yoktur.',
      },
      {
        q: 'PDF’im görsellere dönüştürülmek için bir sunucuya mı gönderiliyor?',
        a: 'Hayır, dönüştürme tamamen tarayıcınızda, kendi cihazınızda gerçekleşir. Araç ücretsizdir, hesap oluşturmayı gerektirmez ve sayfa sayısında sınır yoktur.',
      },
      {
        q: 'Sunulan üç çözünürlük düzeyi pratikte ne anlama geliyor?',
        a: 'Her düzey, sayfa görüntüsüne PDF’in yerel boyutuna göre bir ölçek faktörü uygular: standartta 1,5× (108 dpi), yüksekte 2,5× (180 dpi), azamide 4× (288 dpi). Faktör ne kadar yüksekse, görsel o kadar büyük ve net olur, ama dosya da o kadar ağırlaşır. JPG’de, «JPEG kalitesi» kaydırıcısı (%50 ile %100 arası, varsayılan %92) netlik ve ağırlık arasındaki dengeyi ayrıca ayarlar. «Özel», 72 ile 600 dpi arasında bir değeri kabul eder; çok büyük bir sayfada, tarayıcının sınırları içinde kalmak için düşürülebilir.',
      },
      {
        q: 'Parola korumalı bir PDF bırakırsam ne olur?',
        a: 'Dönüştürme hemen reddedilir, dosyanın korumalı olduğunu ve işlenemeyeceğini açıklayan bir mesajla birlikte. Buraya bırakmadan önce PDF’in korumasını kaldırmanız gerekir.',
      },
      {
        q: 'Belgenin yalnızca bazı sayfalarını dönüştürebilir miyim?',
        a: 'Evet, bir sayfa aralığı 1-3, 5, 8-10 şeklinde girilebilir; boş bırakılırsa tüm sayfalar dönüştürülür. Dönüştürülecek tek bir sayfa varsa, doğrudan görsel dosyasını alırsınız; iki sayfadan itibaren, sonuç sayfa başına bir görsel içeren bir ZIP arşividir.',
      },
      {
        q: 'Sayfalar siyah beyaz olarak dışa aktarılabilir mi?',
        a: 'Evet, gri tonlamada: «Gri tonlama»yı işaretleyin ve dışa aktarılan her görsel, PNG’de olduğu gibi JPG’de de dönüştürülür. Siyah beyaz bir baskı veya sade bir ek için kullanışlıdır.',
      },
    ],
    id: [
      {
        q: 'Dalam format apa saya dapat mengekspor halaman PDF menjadi gambar?',
        a: 'VellumPDF mengekspor setiap halaman dalam PNG atau JPG, sesuai pilihan Anda. PNG lebih cocok untuk teks tajam dan tangkapan layar, JPG menghasilkan berkas lebih ringan untuk foto, dengan «Kualitas JPEG» yang dapat diatur. Tiga resolusi ditawarkan, dari 108 hingga 288 dpi, dari berbagi cepat hingga pencetakan.',
      },
      {
        q: 'Bagaimana cara mendapatkan gambar dari beberapa halaman sekaligus?',
        a: 'Setelah konversi dimulai, semua halaman yang dikonversi dikelompokkan secara otomatis dalam satu arsip ZIP, siap diunduh dalam satu berkas. Anda tidak perlu mengambil setiap gambar satu per satu.',
      },
      {
        q: 'Apakah PDF saya dikirim ke server untuk dikonversi menjadi gambar?',
        a: 'Tidak, konversi berjalan sepenuhnya di peramban Anda, di perangkat Anda sendiri. Alat ini gratis, tanpa perlu membuat akun, dan tanpa batas jumlah halaman.',
      },
      {
        q: 'Apa arti sebenarnya dari tiga tingkat resolusi yang ditawarkan?',
        a: 'Setiap tingkat menerapkan faktor skala pada render halaman: 1,5× pada standar (108 dpi), 2,5× pada resolusi tinggi (180 dpi), 4× pada maksimal (288 dpi), dibandingkan dengan ukuran asli PDF. Semakin tinggi faktornya, semakin besar dan tajam gambarnya, tetapi berkasnya juga semakin berat. Pada JPG, penggeser «Kualitas JPEG» (dari 50 hingga 100 %, 92 % secara baku) mengatur tambahan kompromi antara ketajaman dan ukuran. «Kustom» menerima nilai dari 72 hingga 600 dpi; pada halaman yang sangat besar, nilai ini dapat dikurangi agar tetap dalam batas peramban.',
      },
      {
        q: 'Apa yang terjadi jika saya mengunggah PDF yang dilindungi kata sandi?',
        a: 'Konversi langsung ditolak, dengan pesan yang menjelaskan bahwa berkas tersebut dilindungi dan tidak dapat diproses. Anda perlu menghapus perlindungan PDF terlebih dahulu sebelum mengunggahnya di sini.',
      },
      {
        q: 'Bisakah saya hanya mengonversi halaman tertentu dari dokumen?',
        a: 'Bisa, rentang halaman dimasukkan seperti 1-3, 5, 8-10; jika dibiarkan kosong, semua halaman dikonversi. Jika hanya ada satu halaman yang dikonversi, Anda langsung mendapatkan berkas gambar; mulai dari dua halaman, hasilnya berupa arsip ZIP berisi satu gambar per halaman.',
      },
      {
        q: 'Bisakah halaman diekspor dalam hitam putih?',
        a: 'Bisa, dalam skala abu-abu: centang «Skala abu-abu» dan setiap gambar yang diekspor akan dikonversi, baik dalam PNG maupun JPG. Ini berguna untuk pencetakan hitam atau lampiran yang sederhana.',
      },
    ],
    nl: [
      {
        q: 'In welke formaten kan ik de pagina’s van een PDF als afbeelding exporteren?',
        a: 'VellumPDF exporteert elke pagina als PNG of als JPG, naar keuze. PNG is geschikter voor scherpe tekst en schermafbeeldingen, JPG levert lichtere bestanden op voor foto’s, met een instelbare “JPEG-kwaliteit”. Er worden drie resoluties aangeboden, van 108 tot 288 dpi, van snel delen tot afdrukken.',
      },
      {
        q: 'Hoe krijg ik de afbeeldingen van meerdere pagina’s in één keer?',
        a: 'Zodra de conversie is gestart, worden alle geconverteerde pagina’s automatisch gebundeld in een ZIP-archief, klaar om als één bestand te downloaden. U hoeft niet elke afbeelding afzonderlijk op te halen.',
      },
      {
        q: 'Wordt mijn PDF naar een server gestuurd om naar afbeeldingen te worden geconverteerd?',
        a: 'Nee, de conversie gebeurt volledig in uw browser, op uw eigen apparaat. De tool is gratis, zonder dat u een account hoeft aan te maken en zonder limiet op het aantal pagina’s.',
      },
      {
        q: 'Wat betekenen de drie aangeboden resolutieniveaus concreet?',
        a: 'Elk niveau past een schaalfactor toe op de weergave van de pagina: 1,5× bij standaard (108 dpi), 2,5× bij hoge resolutie (180 dpi), 4× bij maximaal (288 dpi), ten opzichte van de oorspronkelijke grootte van de PDF. Hoe hoger de factor, hoe groter en scherper de afbeelding, maar ook hoe zwaarder het bestand. Bij JPG regelt de schuifregelaar “JPEG-kwaliteit” (van 50 tot 100%, standaard 92%) bovendien het compromis tussen scherpte en bestandsgrootte. “Aangepast” accepteert een waarde van 72 tot 600 dpi; bij een zeer grote pagina kan deze worden verlaagd om binnen de grenzen van de browser te blijven.',
      },
      {
        q: 'Wat gebeurt er als ik een met wachtwoord beveiligde PDF plaats?',
        a: 'De conversie wordt meteen geweigerd, met een bericht dat uitlegt dat het bestand beveiligd is en niet kan worden verwerkt. U moet eerst de beveiliging van de PDF verwijderen voordat u haar hier plaatst.',
      },
      {
        q: 'Kan ik alleen bepaalde pagina’s van het document converteren?',
        a: 'Ja, een paginabereik kan worden ingevoerd als 1-3, 5, 8-10; leeg gelaten worden alle pagina’s geconverteerd. Is er maar één pagina te converteren, dan krijgt u rechtstreeks het afbeeldingsbestand; vanaf twee pagina’s is het resultaat een ZIP-archief met één afbeelding per pagina.',
      },
      {
        q: 'Kunnen de pagina’s in zwart-wit worden geëxporteerd?',
        a: 'Ja, in grijstinten: vink “Grijstinten” aan en elke geëxporteerde afbeelding wordt geconverteerd, zowel in PNG als in JPG. Handig voor een zwart-witafdruk of een sobere bijlage.',
      },
    ],
    vi: [
      {
        q: 'Tôi có thể xuất các trang PDF sang những định dạng ảnh nào?',
        a: 'VellumPDF xuất mỗi trang sang PNG hoặc JPG, tùy bạn chọn. PNG phù hợp hơn với văn bản sắc nét và ảnh chụp màn hình, JPG cho tệp nhẹ hơn với ảnh chụp, kèm « Chất lượng JPEG » có thể điều chỉnh. Có ba mức độ phân giải, từ 108 đến 288 dpi, từ chia sẻ nhanh đến in ấn.',
      },
      {
        q: 'Làm sao để lấy ảnh của nhiều trang cùng một lúc?',
        a: 'Sau khi chuyển đổi, mọi trang đã chuyển đều được tự động gộp vào một tệp ZIP, sẵn sàng tải xuống dưới dạng một tệp duy nhất. Bạn không cần lấy từng ảnh một.',
      },
      {
        q: 'PDF của tôi có bị gửi đến máy chủ để chuyển thành ảnh không?',
        a: 'Không, việc chuyển đổi diễn ra hoàn toàn trên trình duyệt của bạn, trên chính thiết bị của bạn. Công cụ miễn phí, không cần tạo tài khoản và không giới hạn số trang.',
      },
      {
        q: 'Ba mức độ phân giải được đề xuất thực chất có ý nghĩa gì?',
        a: 'Mỗi mức áp dụng một hệ số thu phóng lên bản dựng của trang: 1,5× ở mức tiêu chuẩn (108 dpi), 2,5× ở mức phân giải cao (180 dpi), 4× ở mức tối đa (288 dpi), so với kích thước gốc của PDF. Hệ số càng cao, ảnh càng lớn và sắc nét, nhưng tệp cũng càng nặng. Với JPG, thanh trượt « Chất lượng JPEG » (từ 50 đến 100%, mặc định 92%) còn điều chỉnh sự cân bằng giữa độ sắc nét và dung lượng. « Tùy chỉnh » chấp nhận giá trị từ 72 đến 600 dpi; với một trang rất lớn, có thể cần giảm xuống để nằm trong giới hạn của trình duyệt.',
      },
      {
        q: 'Điều gì xảy ra nếu tôi thả vào một PDF được bảo vệ bằng mật khẩu?',
        a: 'Việc chuyển đổi bị từ chối ngay lập tức, kèm thông báo giải thích rằng tệp được bảo vệ và không thể xử lý. Bạn cần gỡ bảo vệ của PDF trước khi thả nó vào đây.',
      },
      {
        q: 'Tôi có thể chỉ chuyển đổi một số trang nhất định của tài liệu không?',
        a: 'Có, một khoảng trang được nhập theo dạng 1-3, 5, 8-10; để trống, mọi trang sẽ được chuyển đổi. Nếu chỉ có một trang cần chuyển, bạn nhận được trực tiếp tệp ảnh; từ hai trang trở lên, kết quả là một tệp ZIP chứa một ảnh cho mỗi trang.',
      },
      {
        q: 'Có thể xuất các trang sang đen trắng không?',
        a: 'Có, dưới dạng thang xám: đánh dấu « Thang xám » và mỗi ảnh được xuất sẽ được chuyển đổi, cả ở PNG lẫn JPG. Điều này tiện lợi cho việc in đen trắng hay một tệp đính kèm giản dị.',
      },
    ],
  },
  'extraire-images': {
    fr: [
      {
        q: 'Quelle différence entre extraire les images et convertir le PDF en images ?',
        a: 'Extraire les images récupère uniquement les images déjà intégrées dans le PDF — photos, logos, illustrations — telles qu’elles y ont été insérées. Convertir le PDF en images, à l’inverse, transforme chaque page entière, texte compris, en une image de rendu.',
      },
      {
        q: 'Dans quel format sont enregistrées les images extraites ?',
        a: 'Chaque image récupérée est exportée en fichier PNG, quel que soit son format d’origine dans le document. Toutes les images extraites d’un même PDF sont regroupées dans une archive ZIP téléchargeable.',
      },
      {
        q: 'Cet outil est-il gratuit et le PDF reste-t-il sur mon appareil ?',
        a: 'Oui, l’extraction est gratuite, sans limite de fichiers, et s’exécute entièrement dans votre navigateur. Le PDF n’est jamais transmis à un serveur.',
      },
          {
        q: 'Un logo présent sur toutes les pages ressort-il cent fois ?',
        a: 'Non, l’outil dédoublonne : une image réutilisée d’une page à l’autre n’est exportée qu’une fois. Le dédoublonnage s’appuie sur l’identité de l’objet dans le fichier ; les rares images qui n’en portent pas peuvent ressortir en plusieurs exemplaires.',
      },
      {
        q: 'Dans quelle qualité les images sont-elles exportées ?',
        a: 'Telles qu’elles sont stockées dans le PDF, sans réencodage destructeur : l’outil ne remonte pas une définition qui n’existe pas, et ne dégrade pas ce qui est là. Chaque image est exportée en PNG, quelle que soit sa taille.',
      },
      {
        q: 'Que se passe-t-il si une image refuse de s’extraire ?',
        a: 'Elle est simplement omise du résultat, sans message d’erreur bloquant : certains formats internes rares ou des images générées à la volée ne se laissent pas récupérer proprement. Si le nombre d’images trouvées vous semble trop faible, convertir la page entière en image reste la solution de repli.',
      },
    ],
    de: [
      {
        q: 'Was ist der Unterschied zwischen Bilder extrahieren und PDF in Bilder umwandeln?',
        a: 'Beim Extrahieren werden nur die bereits im PDF eingebetteten Bilder geholt — Fotos, Logos, Illustrationen — so wie sie eingefügt wurden. Die Umwandlung des PDF in Bilder verwandelt dagegen jede ganze Seite, samt Text, in ein gerendertes Bild.',
      },
      {
        q: 'In welchem Format werden die extrahierten Bilder gespeichert?',
        a: 'Jedes gefundene Bild wird als PNG-Datei exportiert, unabhängig vom ursprünglichen Format im Dokument. Alle aus demselben PDF extrahierten Bilder werden in einem herunterladbaren ZIP-Archiv gesammelt.',
      },
      {
        q: 'Ist das Werkzeug kostenlos und bleibt das PDF auf meinem Gerät?',
        a: 'Ja, die Extraktion ist kostenlos, ohne Begrenzung der Dateianzahl, und läuft vollständig in Ihrem Browser. Das PDF wird nie an einen Server übermittelt.',
      },
          {
        q: 'Kommt ein Logo, das auf allen Seiten steht, hundertmal heraus?',
        a: 'Nein, das Werkzeug entfernt Doubletten: Ein von Seite zu Seite wiederverwendetes Bild wird nur einmal exportiert. Die Entdoppelung stützt sich auf die Objektidentität in der Datei; die seltenen Bilder ohne solche Kennung können mehrfach erscheinen.',
      },
      {
        q: 'In welcher Qualität werden die Bilder exportiert?',
        a: 'So, wie sie im PDF gespeichert sind, ohne verlustbehaftete Neukodierung: Das Werkzeug erfindet keine Auflösung, die es nicht gibt, und verschlechtert nicht, was vorhanden ist. Jedes Bild wird unabhängig von seiner Grösse als PNG exportiert.',
      },
      {
        q: 'Was passiert, wenn sich ein Bild nicht extrahieren lässt?',
        a: 'Es wird einfach nicht ins Ergebnis aufgenommen, ohne blockierende Fehlermeldung: Manche seltenen internen Formate oder zur Laufzeit erzeugte Bilder lassen sich nicht sauber herausholen. Wirkt die gefundene Anzahl zu gering, bleibt als Ausweg, die ganze Seite in ein Bild umzuwandeln.',
      },
    ],
    it: [
      {
        q: 'Qual è la differenza tra estrarre le immagini e convertire il PDF in immagini?',
        a: 'Estrarre le immagini recupera solo le immagini già incorporate nel PDF — foto, loghi, illustrazioni — così come sono state inserite. Convertire il PDF in immagini, al contrario, trasforma ogni pagina intera, testo compreso, in un’immagine renderizzata.',
      },
      {
        q: 'In quale formato vengono salvate le immagini estratte?',
        a: 'Ogni immagine recuperata viene esportata come file PNG, qualunque sia il suo formato originale nel documento. Tutte le immagini estratte dallo stesso PDF vengono raccolte in un archivio ZIP scaricabile.',
      },
      {
        q: 'Lo strumento è gratuito e il PDF resta sul mio dispositivo?',
        a: 'Sì, l’estrazione è gratuita, senza limite al numero di file, e avviene interamente nel Suo browser. Il PDF non viene mai trasmesso a un server.',
      },
          {
        q: 'Un logo presente su tutte le pagine esce cento volte?',
        a: 'No, lo strumento elimina i doppioni: un’immagine riutilizzata da una pagina all’altra viene esportata una sola volta. La deduplicazione si basa sull’identità dell’oggetto nel file; le rare immagini che non ne hanno una possono uscire in più copie.',
      },
      {
        q: 'Con quale qualità vengono esportate le immagini?',
        a: 'Così come sono memorizzate nel PDF, senza ricodifica distruttiva: lo strumento non inventa una definizione che non esiste, e non degrada ciò che c’è. Ogni immagine viene esportata in PNG, indipendentemente dalle sue dimensioni.',
      },
      {
        q: 'Cosa succede se un’immagine non si lascia estrarre?',
        a: 'Viene semplicemente omessa dal risultato, senza un messaggio di errore bloccante: alcuni formati interni rari o immagini generate al volo non si recuperano in modo pulito. Se il numero di immagini trovate Le sembra troppo basso, convertire l’intera pagina in immagine resta la soluzione di ripiego.',
      },
    ],
    en: [
      {
        q: 'What is the difference between extracting images and converting a PDF to images?',
        a: 'Extracting images pulls out only the images already embedded in the PDF — photos, logos, illustrations — as they were inserted. Converting the PDF to images, by contrast, turns each whole page, text included, into a rendered image.',
      },
      {
        q: 'What format are the extracted images saved in?',
        a: 'Every recovered image is exported as a PNG file, whatever its original format inside the document. All the images extracted from a given PDF are bundled into a downloadable ZIP archive.',
      },
      {
        q: 'Is this tool free, and does the PDF stay on my device?',
        a: 'Yes, extraction is free, with no limit on the number of files, and it runs entirely in your browser. The PDF is never sent to a server.',
      },
          {
        q: 'Does a logo on every page come out a hundred times?',
        a: 'No, the tool de-duplicates: an image reused from page to page is exported once. De-duplication relies on the object’s identity inside the file; the rare images that carry none may come out more than once.',
      },
      {
        q: 'At what quality are the images exported?',
        a: 'As they are stored inside the PDF, with no lossy re-encoding: the tool does not invent a resolution that is not there, and does not degrade what is. Every image is exported as PNG, regardless of its size.',
      },
      {
        q: 'What happens if an image refuses to extract?',
        a: 'It is simply left out of the results, with no blocking error message: some rare internal formats, or images generated on the fly, cannot be pulled out cleanly. If the number of images found seems too low, converting the whole page to an image is the fallback.',
      },
    ],
    es: [
      {
        q: '¿Qué diferencia hay entre extraer las imágenes y convertir el PDF en imágenes?',
        a: 'Extraer las imágenes recupera únicamente las imágenes ya integradas en el PDF — fotos, logotipos, ilustraciones — tal como fueron insertadas. Convertir el PDF en imágenes, en cambio, transforma cada página entera, texto incluido, en una imagen renderizada.',
      },
      {
        q: '¿En qué formato se guardan las imágenes extraídas?',
        a: 'Cada imagen recuperada se exporta como archivo PNG, sea cual sea su formato original en el documento. Todas las imágenes extraídas de un mismo PDF se agrupan en un archivo ZIP descargable.',
      },
      {
        q: '¿Esta herramienta es gratuita y el PDF permanece en mi dispositivo?',
        a: 'Sí, la extracción es gratuita, sin límite de archivos, y se ejecuta enteramente en su navegador. El PDF nunca se transmite a un servidor.',
      },
      {
        q: '¿Un logotipo presente en todas las páginas sale cien veces?',
        a: 'No, la herramienta elimina duplicados: una imagen reutilizada de una página a otra solo se exporta una vez. La eliminación de duplicados se basa en la identidad del objeto dentro del archivo; las raras imágenes que no la llevan pueden salir en varios ejemplares.',
      },
      {
        q: '¿Con qué calidad se exportan las imágenes?',
        a: 'Tal como están almacenadas en el PDF, sin recodificación destructiva: la herramienta no inventa una resolución que no existe, y no degrada lo que ya está ahí. Cada imagen se exporta en PNG, sea cual sea su tamaño.',
      },
      {
        q: '¿Qué ocurre si una imagen se niega a extraerse?',
        a: 'Simplemente se omite del resultado, sin mensaje de error bloqueante: algunos formatos internos raros o imágenes generadas al vuelo no se dejan recuperar limpiamente. Si el número de imágenes encontradas le parece demasiado bajo, convertir la página entera en imagen sigue siendo la solución alternativa.',
      },
    ],
    pt: [
      {
        q: 'Qual a diferença entre extrair as imagens e converter o PDF em imagens?',
        a: 'Extrair as imagens recupera apenas as imagens já integradas ao PDF — fotos, logotipos, ilustrações — tal como foram inseridas. Converter o PDF em imagens, por outro lado, transforma cada página inteira, texto incluído, em uma imagem renderizada.',
      },
      {
        q: 'Em que formato as imagens extraídas são salvas?',
        a: 'Cada imagem recuperada é exportada como arquivo PNG, qualquer que seja o formato original no documento. Todas as imagens extraídas de um mesmo PDF são reunidas em um arquivo ZIP para baixar.',
      },
      {
        q: 'Esta ferramenta é gratuita e o PDF permanece no meu dispositivo?',
        a: 'Sim, a extração é gratuita, sem limite de arquivos, e é executada inteiramente no seu navegador. O PDF nunca é transmitido a um servidor.',
      },
      {
        q: 'Um logotipo presente em todas as páginas sai cem vezes?',
        a: 'Não, a ferramenta elimina duplicatas: uma imagem reutilizada de uma página para outra só é exportada uma vez. A eliminação de duplicatas se baseia na identidade do objeto dentro do arquivo; as raras imagens que não a têm podem sair em vários exemplares.',
      },
      {
        q: 'Com que qualidade as imagens são exportadas?',
        a: 'Tal como estão armazenadas no PDF, sem recodificação destrutiva: a ferramenta não inventa uma resolução que não existe e não degrada o que já está lá. Cada imagem é exportada em PNG, qualquer que seja o tamanho.',
      },
      {
        q: 'O que acontece se uma imagem se recusar a ser extraída?',
        a: 'Ela é simplesmente omitida do resultado, sem mensagem de erro bloqueante: alguns formatos internos raros ou imagens geradas na hora não se deixam recuperar de forma limpa. Se o número de imagens encontradas parecer baixo demais, converter a página inteira em imagem continua sendo a solução alternativa.',
      },
    ],
    hi: [
      {
        q: 'इमेज निकालने और PDF को इमेज में बदलने में क्या फ़र्क़ है?',
        a: 'इमेज निकालना सिर्फ़ वही इमेज उठाता है जो PDF में पहले से जुड़ी हैं — फ़ोटो, लोगो, चित्र — ठीक वैसी जैसी वे डाली गई थीं। PDF को इमेज में बदलना इसके उलट हर पूरे पृष्ठ को, टेक्स्ट समेत, एक रेंडर की हुई इमेज में बदल देता है।',
      },
      {
        q: 'निकाली गई इमेज किस फ़ॉर्मैट में सहेजी जाती हैं?',
        a: 'हर उठाई गई इमेज PNG फ़ाइल के रूप में एक्सपोर्ट होती है, दस्तावेज़ में उसका मूल फ़ॉर्मैट जो भी हो। एक ही PDF से निकाली गई सारी इमेज एक डाउनलोड होने वाली ZIP आर्काइव में जुड़ जाती हैं।',
      },
      {
        q: 'क्या यह टूल मुफ़्त है और PDF मेरे डिवाइस पर ही रहती है?',
        a: 'हाँ, इमेज निकालना मुफ़्त है, फ़ाइलों की सीमा के बिना, और पूरी तरह आपके ब्राउज़र में चलता है। PDF कभी किसी सर्वर को नहीं भेजी जाती।',
      },
      {
        q: 'क्या हर पृष्ठ पर मौजूद लोगो सौ बार निकलता है?',
        a: 'नहीं, टूल दोहराव हटाता है: जो इमेज एक पृष्ठ से दूसरे पर दोबारा इस्तेमाल हुई हो वह सिर्फ़ एक बार एक्सपोर्ट होती है। यह छँटाई फ़ाइल में वस्तु की पहचान पर टिकी है; जिन कुछ इमेज में वह पहचान नहीं होती, वे कई प्रतियों में निकल सकती हैं।',
      },
      {
        q: 'इमेज किस गुणवत्ता में एक्सपोर्ट होती हैं?',
        a: 'जैसी वे PDF में रखी हैं, बिना बिगाड़ने वाली दोबारा एनकोडिंग के: टूल उस रिज़ॉल्यूशन को नहीं बढ़ाता जो है ही नहीं, और जो है उसे बिगाड़ता नहीं। हर इमेज PNG में एक्सपोर्ट होती है, उसका आकार जो भी हो।',
      },
      {
        q: 'अगर कोई इमेज निकलने से इनकार कर दे तो क्या होता है?',
        a: 'उसे नतीजे से बस छोड़ दिया जाता है, रोकने वाला कोई त्रुटि संदेश नहीं आता: कुछ दुर्लभ आंतरिक फ़ॉर्मैट या उसी समय बनाई गई इमेज ठीक से निकल नहीं पातीं। अगर मिली इमेज की संख्या आपको बहुत कम लगे तो पूरे पृष्ठ को इमेज में बदलना ही विकल्प बचता है।',
      },
    ],
    ar: [
      {
        q: 'ما الفرق بين استخراج الصور وتحويل ملف PDF إلى صور؟',
        a: 'لا يسترجع استخراج الصور سوى الصور المضمّنة أصلًا في ملف PDF — صور فوتوغرافية وشعارات ورسومًا توضيحية — كما أُدرجت فيه. أما تحويل ملف PDF إلى صور فيحوّل، على العكس، كل صفحة كاملة، بنصها، إلى صورة عرض.',
      },
      {
        q: 'بأي صيغة تُحفظ الصور المستخرجة؟',
        a: 'تُصدَّر كل صورة مسترجعة في ملف PNG، أيًّا كانت صيغتها الأصلية في المستند. وتُجمَّع كل الصور المستخرجة من ملف PDF واحد في أرشيف ZIP قابل للتنزيل.',
      },
      {
        q: 'هل هذه الأداة مجانية وهل يبقى ملف PDF على جهازي؟',
        a: 'نعم، الاستخراج مجاني، وبلا حد للملفات، ويجري بالكامل داخل متصفحك. ولا يُرسل ملف PDF إلى أي خادم أبدًا.',
      },
      {
        q: 'هل يخرج شعار موجود في كل الصفحات مئة مرة؟',
        a: 'لا، تزيل الأداة التكرار: فالصورة المعاد استخدامها من صفحة إلى أخرى لا تُصدَّر إلا مرة واحدة. ويعتمد إزالة التكرار على هوية الكائن في الملف؛ وقد تخرج الصور القليلة التي لا تحملها في عدة نسخ.',
      },
      {
        q: 'بأي جودة تُصدَّر الصور؟',
        a: 'كما هي مخزَّنة في ملف PDF، دون إعادة ترميز مُتلِفة: فلا ترفع الأداة دقة غير موجودة، ولا تُضعف ما هو موجود. وتُصدَّر كل صورة بصيغة PNG، أيًّا كان حجمها.',
      },
      {
        q: 'ماذا يحدث إذا رفضت صورة أن تُستخرج؟',
        a: 'تُحذف ببساطة من النتيجة، دون رسالة خطأ معطِّلة: فبعض الصيغ الداخلية النادرة أو الصور المولَّدة لحظيًا لا تقبل الاسترجاع بشكل سليم. وإذا بدا لك عدد الصور التي عُثر عليها ضئيلًا، فيبقى تحويل الصفحة كاملة إلى صورة هو الحل البديل.',
      },
    ],
    th: [
      {
        q: 'การดึงรูปภาพต่างจากการแปลง PDF เป็นรูปภาพอย่างไร',
        a: 'การดึงรูปภาพเก็บเฉพาะรูปภาพที่ฝังอยู่ใน PDF แล้ว เช่น รูปถ่าย โลโก้ ภาพประกอบ ตามที่ถูกแทรกไว้ ส่วนการแปลง PDF เป็นรูปภาพ ตรงกันข้าม จะเปลี่ยนทั้งหน้า รวมข้อความ เป็นรูปภาพที่เรนเดอร์',
      },
      {
        q: 'รูปภาพที่ดึงออกมาบันทึกในรูปแบบใด',
        a: 'ทุกรูปภาพที่เก็บมาถูกส่งออกเป็นไฟล์ PNG ไม่ว่ารูปแบบเดิมในเอกสารจะเป็นอะไร รูปภาพทั้งหมดที่ดึงจาก PDF เดียวกันถูกรวมในไฟล์ ZIP ที่ดาวน์โหลดได้',
      },
      {
        q: 'เครื่องมือนี้ฟรีและ PDF อยู่บนอุปกรณ์ของฉันหรือไม่',
        a: 'ใช่ การดึงรูปภาพฟรี ไม่จำกัดจำนวนไฟล์ และทำงานทั้งหมดในเบราว์เซอร์ของคุณ PDF ไม่เคยถูกส่งไปยังเซิร์ฟเวอร์',
      },
      {
        q: 'โลโก้ที่อยู่ในทุกหน้าจะออกมาร้อยครั้งหรือไม่',
        a: 'ไม่ เครื่องมือตัดรายการซ้ำ รูปภาพที่ใช้ซ้ำจากหน้าหนึ่งไปอีกหน้าหนึ่งจะส่งออกเพียงครั้งเดียว การตัดซ้ำอาศัยตัวตนของวัตถุในไฟล์ รูปภาพบางรูปที่หายากซึ่งไม่มีตัวตนนี้อาจออกมาหลายสำเนา',
      },
      {
        q: 'รูปภาพถูกส่งออกในคุณภาพใด',
        a: 'ตามที่เก็บไว้ใน PDF โดยไม่เข้ารหัสใหม่แบบทำลายคุณภาพ เครื่องมือไม่ได้สร้างความละเอียดที่ไม่มีอยู่ และไม่ทำให้สิ่งที่มีอยู่เสียหาย ทุกรูปภาพถูกส่งออกเป็น PNG ไม่ว่าขนาดเท่าใด',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากรูปภาพใดดึงออกไม่ได้',
        a: 'รูปภาพนั้นจะถูกข้ามจากผลลัพธ์ โดยไม่มีข้อความผิดพลาดที่ขัดขวาง รูปแบบภายในที่พบน้อยบางแบบหรือรูปภาพที่สร้างขึ้นทันทีดึงออกอย่างสะอาดไม่ได้ หากจำนวนรูปภาพที่พบดูน้อยเกินไป การแปลงทั้งหน้าเป็นรูปภาพยังเป็นทางออกสำรอง',
      },
    ],
    ja: [
      {
        q: '画像を抽出することと、PDFを画像に変換することは、どう違いますか？',
        a: '画像の抽出は、PDFにすでに組み込まれている画像（写真、ロゴ、イラスト）だけを、挿入されたままの形で取り出します。一方、PDFを画像に変換は、各ページ全体を、テキストも含めて、描画した1枚の画像にします。',
      },
      {
        q: '抽出した画像は、どの形式で保存されますか？',
        a: '取り出した各画像は、ドキュメント内での元の形式にかかわらず、PNGファイルとして書き出されます。1つのPDFから抽出されたすべての画像は、ダウンロードできる1つのZIPファイルにまとめられます。',
      },
      {
        q: 'このツールは無料で、PDFはお使いのデバイスに残りますか？',
        a: 'はい。抽出は無料で、ファイル数の制限もなく、すべてお使いのブラウザー内で実行されます。PDFがサーバーに送信されることは、決してありません。',
      },
      {
        q: 'すべてのページにあるロゴは、100回も出力されますか？',
        a: 'いいえ。ツールは重複を取り除きます。ページをまたいで再利用されている画像は、1回だけ書き出されます。この重複の除去は、ファイル内でのオブジェクトの同一性にもとづきます。それを持たないまれな画像は、複数のコピーとして出力されることがあります。',
      },
      {
        q: '画像は、どの画質で書き出されますか？',
        a: 'PDFに保存されているままの状態で、劣化を伴う再エンコードはしません。ツールは、存在しない解像度を作り出すことも、すでにあるものを劣化させることもしません。各画像は、サイズにかかわらず、PNGで書き出されます。',
      },
      {
        q: '画像の抽出が拒否された場合は、どうなりますか？',
        a: '結果から、単に省かれ、処理を止めるエラーメッセージは出ません。まれな内部形式や、その場で生成された画像は、きれいに取り出せないことがあります。見つかった画像の数が少なすぎると感じたら、ページ全体を画像に変換するのが、代わりの手段として使えます。',
      },
    ],
    uk: [
      {
        q: 'Яка різниця між витягненням зображень і конвертацією PDF у зображення?',
        a: 'Витягнення зображень відновлює лише ті зображення, що вже вбудовані в PDF (фото, логотипи, ілюстрації), у тому вигляді, в якому їх вставили. Конвертація PDF у зображення, навпаки, перетворює кожну цілу сторінку, разом із текстом, на зображення відтворення.',
      },
      {
        q: 'У якому форматі зберігаються витягнуті зображення?',
        a: 'Кожне відновлене зображення експортується у файл PNG, незалежно від його початкового формату в документі. Усі зображення, витягнуті з одного PDF, збираються в архів ZIP, що завантажується.',
      },
      {
        q: 'Чи цей інструмент безкоштовний і чи PDF залишається на моєму пристрої?',
        a: 'Так, витягнення безкоштовне, без обмеження кількості файлів і виконується цілком у Вашому браузері. PDF ніколи не передається на сервер.',
      },
      {
        q: 'Чи логотип, присутній на всіх сторінках, виходить сто разів?',
        a: 'Ні, інструмент прибирає дублікати: зображення, повторно використане від сторінки до сторінки, експортується лише один раз. Усунення дублікатів спирається на ідентичність обʼєкта у файлі; рідкісні зображення, що її не мають, можуть вийти в кількох примірниках.',
      },
      {
        q: 'У якій якості експортуються зображення?',
        a: 'Такими, якими вони збережені в PDF, без руйнівного перекодування: інструмент не піднімає роздільну здатність, якої не існує, і не погіршує те, що є. Кожне зображення експортується у PNG, незалежно від розміру.',
      },
      {
        q: 'Що буде, якщо зображення відмовляється витягатися?',
        a: 'Його просто пропускають у результаті, без блокувального повідомлення про помилку: деякі рідкісні внутрішні формати чи зображення, створені на льоту, не піддаються чистому відновленню. Якщо кількість знайдених зображень здається Вам замалою, запасним рішенням залишається конвертація цілої сторінки в зображення.',
      },
    ],
    ko: [
      {
        q: '이미지 추출과 PDF를 이미지로 변환하는 것은 무엇이 다른가요?',
        a: '이미지 추출은 PDF에 이미 포함된 이미지(사진, 로고, 일러스트)만 삽입된 그대로 가져옵니다. 반면 PDF를 이미지로 변환하면 텍스트를 포함한 각 페이지 전체가 렌더링된 이미지 하나가 됩니다.',
      },
      {
        q: '추출한 이미지는 어떤 형식으로 저장되나요?',
        a: '복구한 각 이미지는 문서에 있던 원래 형식과 관계없이 PNG 파일로 내보냅니다. 같은 PDF에서 추출한 모든 이미지는 내려받을 수 있는 ZIP 파일 하나에 모입니다.',
      },
      {
        q: '이 도구는 무료이며 PDF가 기기에 그대로 있나요?',
        a: '네, 추출은 무료이고 파일 수 제한이 없으며 전적으로 브라우저에서 실행됩니다. PDF는 서버로 전송되지 않습니다.',
      },
      {
        q: '모든 페이지에 있는 로고가 백 번 나오나요?',
        a: '아니요, 도구가 중복을 제거합니다. 페이지마다 다시 쓰인 이미지는 한 번만 내보냅니다. 중복 제거는 파일 안의 개체 식별자를 기준으로 하므로, 식별자가 없는 드문 이미지는 여러 장 나올 수 있습니다.',
      },
      {
        q: '이미지는 어떤 화질로 내보내나요?',
        a: 'PDF에 저장된 그대로, 손실이 생기는 재인코딩 없이 내보냅니다. 도구는 존재하지 않는 해상도를 만들어 내지 않으며 이미 있는 것을 훼손하지도 않습니다. 각 이미지는 크기에 관계없이 PNG로 내보냅니다.',
      },
      {
        q: '이미지 하나가 추출되지 않으면 어떻게 되나요?',
        a: '결과에서 조용히 빠지며, 작업을 막는 오류 메시지는 나타나지 않습니다. 드문 내부 형식이나 즉석에서 생성된 이미지는 깔끔하게 복구되지 않을 수 있습니다. 찾은 이미지 수가 너무 적어 보이면 페이지 전체를 이미지로 변환하는 방법이 대안으로 남아 있습니다.',
      },
    ],
    ru: [
      {
        q: 'В чём разница между извлечением изображений и преобразованием PDF в изображения?',
        a: 'Извлечение изображений достаёт только те изображения, которые уже встроены в PDF, — фотографии, логотипы, иллюстрации, — в том виде, в каком они были вставлены. Преобразование PDF в изображения, напротив, превращает каждую страницу целиком, вместе с текстом, в изображение-отрисовку.',
      },
      {
        q: 'В каком формате сохраняются извлечённые изображения?',
        a: 'Каждое извлечённое изображение экспортируется в файл PNG, каким бы ни был его исходный формат в документе. Все изображения, извлечённые из одного PDF, собираются в ZIP-архив, который можно скачать.',
      },
      {
        q: 'Этот инструмент бесплатный, и остаётся ли PDF на моём устройстве?',
        a: 'Да, извлечение бесплатное, без ограничения числа файлов и полностью выполняется в вашем браузере. PDF никогда не передаётся на сервер.',
      },
      {
        q: 'Логотип, присутствующий на всех страницах, выходит сто раз?',
        a: 'Нет, инструмент убирает дубликаты: изображение, повторяющееся от страницы к странице, экспортируется один раз. Удаление дубликатов опирается на идентичность объекта в файле; редкие изображения, у которых её нет, могут выйти в нескольких экземплярах.',
      },
      {
        q: 'В каком качестве экспортируются изображения?',
        a: 'Такими, какими они хранятся в PDF, без разрушающего перекодирования: инструмент не поднимает разрешение, которого нет, и не ухудшает то, что есть. Каждое изображение экспортируется в PNG, каким бы ни был его размер.',
      },
      {
        q: 'Что будет, если какое-то изображение не удаётся извлечь?',
        a: 'Оно просто пропускается в результате, без блокирующего сообщения об ошибке: некоторые редкие внутренние форматы или изображения, создаваемые на лету, не поддаются аккуратному извлечению. Если число найденных изображений кажется вам слишком малым, запасной вариант — преобразовать всю страницу в изображение.',
      },
    ],
    zh: [
      {
        q: '提取图片和把 PDF 转换为图片，有什么区别？',
        a: '提取图片，只会取出 PDF 中已经嵌入的图片——照片、徽标、插图——保持它们当初插入时的样子。而把 PDF 转换为图片，则相反，会把整个页面，包括文字，变成一张渲染图像。',
      },
      {
        q: '提取出的图片以什么格式保存？',
        a: '无论文档中原来的格式是什么，取回的每张图片都会导出为 PNG 文件。从同一个 PDF 中提取出的所有图片，会打包到一个可下载的 ZIP 压缩包中。',
      },
      {
        q: '这个工具免费吗，PDF 会留在我的设备上吗？',
        a: '是的，提取免费，不限文件数量，并且完全在您的浏览器中进行。PDF 绝不会被传输到服务器。',
      },
      {
        q: '每一页都有的徽标，会被导出一百次吗？',
        a: '不会，工具会去重：在不同页面之间重复使用的图片，只会导出一次。去重依据的是文件中该对象的标识；少数没有标识的图片，可能会出现多份。',
      },
      {
        q: '图片以什么质量导出？',
        a: '保持它们在 PDF 中存储的样子，不做破坏性的重新编码：工具不会凭空提高并不存在的分辨率，也不会损伤现有的内容。每张图片都导出为 PNG，无论大小。',
      },
      {
        q: '如果有张图片拒绝被提取，会怎样？',
        a: '它会被直接从结果中略去，不会出现阻断性的错误消息：某些罕见的内部格式，或即时生成的图片，无法被干净地取回。如果找到的图片数量看起来太少，把整页转换为图片仍然是备用的办法。',
      },
    ],
    pl: [
      {
        q: 'Jaka jest różnica między wyodrębnianiem obrazów a konwertowaniem pliku PDF na obrazy?',
        a: 'Wyodrębnianie obrazów odzyskuje tylko obrazy już wbudowane w plik PDF — zdjęcia, logotypy, ilustracje — dokładnie tak, jak zostały wstawione. Konwertowanie pliku PDF na obrazy natomiast zamienia każdą całą stronę, wraz z tekstem, w renderowany obraz.',
      },
      {
        q: 'W jakim formacie są zapisywane wyodrębnione obrazy?',
        a: 'Każdy odzyskany obraz jest eksportowany jako plik PNG, niezależnie od oryginalnego formatu w dokumencie. Wszystkie obrazy wyodrębnione z tego samego pliku PDF są zbierane w pliku ZIP do pobrania.',
      },
      {
        q: 'Czy to narzędzie jest darmowe, a plik PDF pozostaje na moim urządzeniu?',
        a: 'Tak, wyodrębnianie jest darmowe, bez limitu plików, i odbywa się w całości w Twojej przeglądarce. Plik PDF nigdy nie jest przekazywany na serwer.',
      },
      {
        q: 'Czy logo obecne na wszystkich stronach wychodzi sto razy?',
        a: 'Nie, narzędzie eliminuje duplikaty: obraz powtórzony na kilku stronach jest eksportowany tylko raz. Eliminacja duplikatów opiera się na tożsamości obiektu w pliku; rzadkie obrazy bez niej mogą wyjść w kilku egzemplarzach.',
      },
      {
        q: 'W jakiej jakości eksportowane są obrazy?',
        a: 'Dokładnie tak, jak są przechowywane w pliku PDF, bez niszczącej rekompresji: narzędzie nie wymyśla rozdzielczości, której nie ma, i nie degraduje tego, co już tam jest. Każdy obraz jest eksportowany w formacie PNG, niezależnie od rozmiaru.',
      },
      {
        q: 'Co się dzieje, jeśli obraz odmawia wyodrębnienia?',
        a: 'Jest po prostu pomijany w wyniku, bez blokującego komunikatu błędu: niektóre rzadkie formaty wewnętrzne albo obrazy generowane na bieżąco nie dają się odzyskać w czysty sposób. Jeśli liczba znalezionych obrazów wydaje się zbyt niska, przekonwertowanie całej strony na obraz pozostaje rozwiązaniem zastępczym.',
      },
    ],
    tr: [
      {
        q: 'Görselleri çıkarmak ile PDF’i görsellere dönüştürmek arasındaki fark nedir?',
        a: 'Görselleri çıkarmak, yalnızca PDF’e zaten gömülü olan görselleri — fotoğraflar, logolar, çizimler — eklendikleri haliyle alır. PDF’i görsellere dönüştürmek ise, tam tersine, metin dahil her sayfanın tamamını oluşturulan bir görüntüye dönüştürür.',
      },
      {
        q: 'Çıkarılan görseller hangi biçimde kaydedilir?',
        a: 'Kurtarılan her görsel, belgedeki orijinal biçimi ne olursa olsun, bir PNG dosyası olarak dışa aktarılır. Aynı PDF’ten çıkarılan tüm görseller, indirilebilir bir ZIP arşivinde toplanır.',
      },
      {
        q: 'Bu araç ücretsiz mi ve PDF cihazımda mı kalıyor?',
        a: 'Evet, çıkarma ücretsizdir, dosya sınırı yoktur ve tamamen tarayıcınızda çalışır. PDF hiçbir zaman bir sunucuya iletilmez.',
      },
      {
        q: 'Her sayfada bulunan bir logo yüz kez mi çıkıyor?',
        a: 'Hayır, araç yinelenenleri kaldırır: sayfadan sayfaya yeniden kullanılan bir görsel yalnızca bir kez dışa aktarılır. Yinelenen kaldırma, dosyadaki nesnenin kimliğine dayanır; bunu taşımayan nadir görseller birden fazla kez çıkabilir.',
      },
      {
        q: 'Görseller hangi kalitede dışa aktarılır?',
        a: 'PDF’te saklandıkları şekilde, kayıplı bir yeniden kodlama olmadan: araç var olmayan bir çözünürlük icat etmez ve var olanı bozmaz. Her görsel, boyutu ne olursa olsun PNG olarak dışa aktarılır.',
      },
      {
        q: 'Bir görsel çıkarılmayı reddederse ne olur?',
        a: 'Engelleyici bir hata mesajı olmadan basitçe sonuçtan atlanır: bazı nadir dahili biçimler veya anında oluşturulan görseller temiz bir şekilde kurtarılamaz. Bulunan görsel sayısı çok düşük görünüyorsa, tüm sayfayı bir görsele dönüştürmek yedek çözüm olarak kalır.',
      },
    ],
    id: [
      {
        q: 'Apa perbedaan antara mengekstrak gambar dan mengonversi PDF menjadi gambar?',
        a: 'Mengekstrak gambar hanya mengambil gambar yang sudah tertanam dalam PDF — foto, logo, ilustrasi — persis seperti saat disisipkan. Mengonversi PDF menjadi gambar, sebaliknya, mengubah seluruh halaman, termasuk teks, menjadi satu gambar hasil render.',
      },
      {
        q: 'Dalam format apa gambar yang diekstrak disimpan?',
        a: 'Setiap gambar yang diambil diekspor sebagai berkas PNG, apa pun format aslinya dalam dokumen. Semua gambar yang diekstrak dari satu PDF dikelompokkan dalam satu arsip ZIP yang dapat diunduh.',
      },
      {
        q: 'Apakah alat ini gratis dan apakah PDF tetap berada di perangkat saya?',
        a: 'Ya, ekstraksi gratis, tanpa batas jumlah berkas, dan berjalan sepenuhnya di peramban Anda. PDF tidak pernah dikirim ke server.',
      },
      {
        q: 'Apakah logo yang muncul di semua halaman akan keluar seratus kali?',
        a: 'Tidak, alat ini menghapus duplikat: gambar yang digunakan berulang dari satu halaman ke halaman lain hanya diekspor sekali. Penghapusan duplikat bergantung pada identitas objek dalam berkas; gambar langka yang tidak memilikinya bisa keluar dalam beberapa salinan.',
      },
      {
        q: 'Dalam kualitas apa gambar-gambar itu diekspor?',
        a: 'Sebagaimana tersimpan dalam PDF, tanpa pengodean ulang yang merusak: alat ini tidak menaikkan resolusi yang tidak ada, dan tidak menurunkan kualitas yang sudah ada. Setiap gambar diekspor sebagai PNG, apa pun ukurannya.',
      },
      {
        q: 'Apa yang terjadi jika sebuah gambar gagal diekstrak?',
        a: 'Gambar itu hanya dilewati dari hasil, tanpa pesan kesalahan yang menghentikan proses: beberapa format internal yang langka atau gambar yang dibuat secara dinamis tidak dapat diambil dengan baik. Jika jumlah gambar yang ditemukan terasa terlalu sedikit, mengonversi seluruh halaman menjadi gambar tetap menjadi solusi cadangan.',
      },
    ],
    nl: [
      {
        q: 'Wat is het verschil tussen afbeeldingen extraheren en de PDF naar afbeeldingen converteren?',
        a: 'Afbeeldingen extraheren haalt alleen de afbeeldingen op die al in de PDF zijn opgenomen — foto’s, logo’s, illustraties — zoals ze zijn ingevoegd. De PDF naar afbeeldingen converteren zet daarentegen elke volledige pagina, inclusief tekst, om in een gerenderde afbeelding.',
      },
      {
        q: 'In welk formaat worden de geëxtraheerde afbeeldingen opgeslagen?',
        a: 'Elke opgehaalde afbeelding wordt geëxporteerd als PNG-bestand, ongeacht het oorspronkelijke formaat in het document. Alle afbeeldingen die uit dezelfde PDF zijn geëxtraheerd, worden gebundeld in een downloadbaar ZIP-archief.',
      },
      {
        q: 'Is deze tool gratis en blijft de PDF op mijn apparaat?',
        a: 'Ja, de extractie is gratis, zonder limiet op het aantal bestanden, en gebeurt volledig in uw browser. De PDF wordt nooit naar een server verzonden.',
      },
      {
        q: 'Komt een logo dat op elke pagina staat honderd keer terug?',
        a: 'Nee, de tool verwijdert duplicaten: een afbeelding die op meerdere pagina’s wordt hergebruikt, wordt maar één keer geëxporteerd. Deze deduplicatie is gebaseerd op de identiteit van het object binnen het bestand; de zeldzame afbeeldingen die deze niet hebben, kunnen in meerdere exemplaren verschijnen.',
      },
      {
        q: 'Met welke kwaliteit worden de afbeeldingen geëxporteerd?',
        a: 'Precies zoals ze in de PDF zijn opgeslagen, zonder destructieve herencodering: de tool verzint geen resolutie die niet bestaat en verslechtert niets wat er al is. Elke afbeelding wordt geëxporteerd in PNG, ongeacht het formaat.',
      },
      {
        q: 'Wat gebeurt er als een afbeelding niet kan worden geëxtraheerd?',
        a: 'Ze wordt gewoon weggelaten uit het resultaat, zonder blokkerende foutmelding: enkele zeldzame interne formaten of ter plekke gegenereerde afbeeldingen laten zich niet netjes ophalen. Lijkt het aantal gevonden afbeeldingen te laag, dan blijft de hele pagina naar afbeelding converteren de alternatieve oplossing.',
      },
    ],
    vi: [
      {
        q: 'Khác biệt giữa trích xuất hình ảnh và chuyển PDF thành ảnh là gì?',
        a: 'Trích xuất hình ảnh chỉ lấy lại những hình ảnh đã được nhúng sẵn trong PDF — ảnh chụp, logo, minh họa — đúng như khi chúng được chèn vào. Ngược lại, chuyển PDF thành ảnh sẽ biến toàn bộ mỗi trang, kể cả văn bản, thành một ảnh dựng sẵn.',
      },
      {
        q: 'Hình ảnh trích xuất được lưu theo định dạng nào?',
        a: 'Mỗi hình ảnh lấy lại được xuất thành tệp PNG, bất kể định dạng gốc của nó trong tài liệu. Mọi hình ảnh trích từ cùng một PDF được gộp trong một tệp ZIP có thể tải xuống.',
      },
      {
        q: 'Công cụ này có miễn phí và PDF có ở lại trên thiết bị của tôi không?',
        a: 'Có, việc trích xuất miễn phí, không giới hạn số tệp, và diễn ra hoàn toàn trên trình duyệt của bạn. PDF không bao giờ được truyền đến máy chủ.',
      },
      {
        q: 'Một logo có mặt trên mọi trang có bị xuất ra một trăm lần không?',
        a: 'Không, công cụ loại bỏ trùng lặp: một hình ảnh được tái sử dụng từ trang này sang trang khác chỉ được xuất một lần. Việc loại trùng dựa trên danh tính của đối tượng trong tệp; những hình ảnh hiếm không mang danh tính đó có thể xuất hiện thành nhiều bản.',
      },
      {
        q: 'Hình ảnh được xuất với chất lượng như thế nào?',
        a: 'Đúng như cách chúng được lưu trong PDF, không mã hóa lại gây mất dữ liệu: công cụ không tự tạo ra một độ phân giải không tồn tại, và không làm giảm chất lượng những gì đã có. Mỗi hình ảnh được xuất dưới dạng PNG, bất kể kích thước của nó.',
      },
      {
        q: 'Điều gì xảy ra nếu một hình ảnh không thể trích xuất?',
        a: 'Nó đơn giản bị bỏ qua khỏi kết quả, không có thông báo lỗi chặn quá trình: một số định dạng nội bộ hiếm hoặc hình ảnh được tạo ra tức thời không thể lấy lại một cách sạch sẽ. Nếu số lượng hình ảnh tìm thấy có vẻ quá ít, chuyển cả trang thành ảnh vẫn là giải pháp thay thế.',
      },
    ],
  },
  'images-vers-pdf': {
    fr: [
      {
        q: 'Quels formats d’image puis-je assembler en PDF ?',
        a: 'Vous pouvez déposer des fichiers JPG et PNG, dans n’importe quelle combinaison. Chaque image devient une page du PDF final.',
      },
      {
        q: 'Puis-je changer l’ordre des images avant de créer le PDF ?',
        a: 'Oui, une fois vos images déposées, vous les réordonnez librement pour qu’elles apparaissent dans le bon ordre dans le document final. Le PDF est généré uniquement une fois l’ordre validé.',
      },
      {
        q: 'Y a-t-il une limite au nombre de photos ou de scans que je peux assembler ?',
        a: 'Non, l’outil est gratuit et sans limite de nombre d’images. Tout l’assemblage se fait dans votre navigateur, sans transfert vers un service tiers.',
      },
          {
        q: 'VellumPDF accepte-t-il aussi les images au format WEBP, en plus du JPG et du PNG ?',
        a: 'Oui : les fichiers WEBP sont acceptés au dépôt. Comme la bibliothèque qui construit le PDF ne sait pas les intégrer directement, VellumPDF les convertit d’abord en PNG via un canevas caché, sans perte visible, avant de les assembler. Les JPG et PNG, eux, sont intégrés tels quels, sans passer par cette conversion intermédiaire.',
      },
      {
        q: 'Quelles mises en page sont proposées pour les pages ?',
        a: '« Page ajustée à l’image », le réglage par défaut, donne à chaque page les dimensions exactes de l’image. Les formats A4, Letter, A3, A5 et A6 placent l’image au centre d’une page standard, réduite si besoin pour tenir dans la marge ; l’« Orientation » (« Automatique », « Portrait » ou « Paysage ») et la « Marge » se règlent alors. Une photo n’est jamais pivotée : en « Automatique », c’est la page qui suit le sens de chaque image. « Personnalisé » applique une largeur et une hauteur en millimètres, telles quelles.',
      },
      {
        q: 'Mes photos sont-elles recompressées lors de l’assemblage, avec une perte de qualité ?',
        a: 'Non, pour les JPG et les PNG : les octets du fichier d’origine sont intégrés tels quels dans le PDF, sans recompression. Seules les images WEBP passent par une conversion en PNG avant intégration, ce qui n’introduit pas de perte supplémentaire perceptible.',
      },
      {
        q: 'Peut-on obtenir un PDF séparé pour chaque image ?',
        a: 'Oui : cochez « Un PDF par image ». VellumPDF produit alors une archive ZIP contenant un PDF par image, dans l’ordre de la liste, au lieu d’un seul document.',
      },
    ],
    de: [
      {
        q: 'Welche Bildformate kann ich zu einem PDF zusammenfügen?',
        a: 'Sie können JPG- und PNG-Dateien ablegen, in beliebiger Kombination. Jedes Bild wird zu einer Seite im fertigen PDF.',
      },
      {
        q: 'Kann ich die Reihenfolge der Bilder vor der PDF-Erstellung ändern?',
        a: 'Ja, nach dem Ablegen Ihrer Bilder können Sie deren Reihenfolge frei anpassen, damit sie im richtigen Ablauf im fertigen Dokument erscheinen. Das PDF wird erst erstellt, nachdem Sie die Reihenfolge bestätigt haben.',
      },
      {
        q: 'Gibt es eine Grenze für die Anzahl der Fotos oder Scans, die ich zusammenfügen kann?',
        a: 'Nein, das Werkzeug ist kostenlos und ohne Begrenzung der Bildanzahl. Der gesamte Zusammenbau erfolgt in Ihrem Browser, ohne Übertragung an einen Drittdienst.',
      },
          {
        q: 'Akzeptiert VellumPDF auch Bilder im WEBP-Format, zusätzlich zu JPG und PNG?',
        a: 'Ja, WEBP-Dateien können abgelegt werden. Da die Bibliothek, die das PDF erstellt, sie nicht direkt einbetten kann, wandelt VellumPDF sie zunächst über eine verdeckte Zeichenfläche verlustfrei in PNG um, bevor sie zusammengefügt werden. JPG und PNG dagegen werden unverändert eingebettet, ohne diesen Zwischenschritt.',
      },
      {
        q: 'Welche Seitenlayouts stehen zur Wahl?',
        a: '«Seite an Bild angepasst», die Voreinstellung, gibt jeder Seite genau die Masse des Bildes. Die Formate A4, Letter, A3, A5 und A6 setzen das Bild in die Mitte einer Standardseite, bei Bedarf verkleinert, damit es in den Rand passt; «Ausrichtung» («Automatisch», «Hochformat» oder «Querformat») und «Rand» lassen sich dann einstellen. Ein Foto wird nie gedreht: Bei «Automatisch» folgt die Seite der Lage jedes Bildes. «Benutzerdefiniert» übernimmt Breite und Höhe in Millimetern unverändert.',
      },
      {
        q: 'Werden meine Fotos beim Zusammenfügen neu komprimiert, mit Qualitätsverlust?',
        a: 'Bei JPG und PNG nicht: Die Bytes der Originaldatei werden unverändert ins PDF eingebettet, ohne erneute Komprimierung. Nur WEBP-Bilder durchlaufen vor der Einbettung eine Umwandlung in PNG, was keinen spürbaren zusätzlichen Verlust verursacht.',
      },
      {
        q: 'Lässt sich für jedes Bild ein eigenes PDF erzeugen?',
        a: 'Ja: Kreuzen Sie «Ein PDF pro Bild» an. VellumPDF erzeugt dann ein ZIP-Archiv mit einem PDF pro Bild, in der Reihenfolge der Liste, statt eines einzigen Dokuments.',
      },
    ],
    it: [
      {
        q: 'Quali formati di immagine posso assemblare in un PDF?',
        a: 'Può depositare file JPG e PNG, in qualsiasi combinazione. Ogni immagine diventa una pagina del PDF finale.',
      },
      {
        q: 'Posso cambiare l’ordine delle immagini prima di creare il PDF?',
        a: 'Sì, una volta depositate le Sue immagini, può riordinarle liberamente perché appaiano nella sequenza corretta nel documento finale. Il PDF viene generato solo dopo aver confermato l’ordine.',
      },
      {
        q: 'C’è un limite al numero di foto o scansioni che posso assemblare?',
        a: 'No, lo strumento è gratuito e senza limite al numero di immagini. Tutto l’assemblaggio avviene nel Suo browser, senza trasferimento verso un servizio terzo.',
      },
          {
        q: 'VellumPDF accetta anche immagini in formato WEBP, oltre a JPG e PNG?',
        a: 'Sì, può depositare anche file WEBP. Poiché la libreria che genera il PDF non è in grado di incorporarli direttamente, VellumPDF li converte prima in PNG tramite un’area di disegno nascosta, senza perdita visibile, prima di assemblarli. I file JPG e PNG, invece, vengono incorporati così come sono, senza questo passaggio intermedio.',
      },
      {
        q: 'Quali impaginazioni sono proposte per le pagine?',
        a: '«Pagina adattata all’immagine», l’impostazione predefinita, dà a ogni pagina le dimensioni esatte dell’immagine. I formati A4, Letter, A3, A5 e A6 collocano l’immagine al centro di una pagina standard, ridotta se serve per stare nel margine; si regolano allora l’«Orientamento» («Automatico», «Verticale» o «Orizzontale») e il «Margine». Una foto non viene mai ruotata: in «Automatico» è la pagina a seguire il verso di ogni immagine. «Personalizzato» applica larghezza e altezza in millimetri così come sono.',
      },
      {
        q: 'Le mie foto vengono ricompresse durante l’assemblaggio, con perdita di qualità?',
        a: 'No, per i file JPG e PNG: i byte del file originale vengono incorporati così come sono nel PDF, senza ricompressione. Solo le immagini WEBP passano per una conversione in PNG prima dell’incorporazione, il che non introduce una perdita aggiuntiva percepibile.',
      },
      {
        q: 'Si può ottenere un PDF separato per ogni immagine?',
        a: 'Sì: selezioni «Un PDF per immagine». VellumPDF produce allora un archivio ZIP con un PDF per immagine, nell’ordine dell’elenco, invece di un unico documento.',
      },
    ],
    en: [
      {
        q: 'What image formats can I combine into a PDF?',
        a: 'You can drop in JPG and PNG files, in any combination. Each image becomes one page of the final PDF.',
      },
      {
        q: 'Can I change the order of the images before creating the PDF?',
        a: 'Yes, once your images are added you can freely reorder them so they appear in the right sequence in the final document. The PDF is only generated once you have confirmed the order.',
      },
      {
        q: 'Is there a limit to how many photos or scans I can combine?',
        a: 'No, the tool is free with no limit on the number of images. The whole assembly happens in your browser, with no transfer to a third-party service.',
      },
          {
        q: 'Does VellumPDF also accept WEBP images, alongside JPG and PNG?',
        a: 'Yes, WEBP files can be dropped in as well. Since the library that builds the PDF cannot embed them directly, VellumPDF first converts them to PNG through a hidden canvas, with no visible loss, before assembling the pages. JPG and PNG files, by contrast, are embedded as-is, without that extra conversion step.',
      },
      {
        q: 'Which page layouts are offered?',
        a: '“Page fitted to image”, the default, gives each page the exact dimensions of the image. The A4, Letter, A3, A5 and A6 sizes place the image in the centre of a standard page, scaled down if needed to fit within the margin; the “Orientation” (“Automatic”, “Portrait” or “Landscape”) and the “Margin” can then be set. A photo is never rotated: with “Automatic”, the page follows the direction of each image. “Custom” applies a width and height in millimetres exactly as typed.',
      },
      {
        q: 'Are my photos recompressed during assembly, with a loss of quality?',
        a: 'Not for JPG and PNG: the original file’s bytes are embedded into the PDF as-is, with no recompression. Only WEBP images go through a conversion to PNG before embedding, which introduces no noticeable extra loss.',
      },
      {
        q: 'Can I get a separate PDF for each image?',
        a: 'Yes: tick “One PDF per image”. VellumPDF then produces a ZIP archive with one PDF per image, in the order of the list, instead of a single document.',
      },
    ],
    es: [
      {
        q: '¿Qué formatos de imagen puedo unir en un PDF?',
        a: 'Puede depositar archivos JPG y PNG, en cualquier combinación. Cada imagen se convierte en una página del PDF final.',
      },
      {
        q: '¿Puedo cambiar el orden de las imágenes antes de crear el PDF?',
        a: 'Sí, una vez depositadas sus imágenes, puede reordenarlas libremente para que aparezcan en el orden correcto en el documento final. El PDF se genera solo una vez validado el orden.',
      },
      {
        q: '¿Hay un límite al número de fotos o escaneos que puedo unir?',
        a: 'No, la herramienta es gratuita y sin límite de número de imágenes. Todo el ensamblaje se realiza en su navegador, sin transferencia a un servicio externo.',
      },
      {
        q: '¿VellumPDF también acepta imágenes en formato WEBP, además de JPG y PNG?',
        a: 'Sí: los archivos WEBP se aceptan al depositarlos. Como la biblioteca que construye el PDF no puede integrarlos directamente, VellumPDF los convierte primero a PNG mediante un lienzo oculto, sin pérdida visible, antes de unirlos. Los JPG y PNG, en cambio, se integran tal cual, sin pasar por esta conversión intermedia.',
      },
      {
        q: '¿Qué maquetaciones se proponen para las páginas?',
        a: '«Página ajustada a la imagen», el ajuste por defecto, da a cada página las dimensiones exactas de la imagen. Los formatos A4, Letter, A3, A5 y A6 colocan la imagen en el centro de una página estándar, reducida si hace falta para caber en el margen; se ajustan entonces la «Orientación» («Automática», «Vertical» u «Horizontal») y el «Margen». Una foto nunca se gira: en «Automática», es la página la que sigue el sentido de cada imagen. «Personalizado» aplica un ancho y un alto en milímetros tal cual.',
      },
      {
        q: '¿Se recomprimen mis fotos durante el ensamblaje, con pérdida de calidad?',
        a: 'No, para los JPG y los PNG: los bytes del archivo original se integran tal cual en el PDF, sin recompresión. Solo las imágenes WEBP pasan por una conversión a PNG antes de integrarse, lo que no introduce ninguna pérdida adicional perceptible.',
      },
      {
        q: '¿Se puede obtener un PDF separado para cada imagen?',
        a: 'Sí: marque «Un PDF por imagen». VellumPDF genera entonces un archivo ZIP con un PDF por imagen, en el orden de la lista, en lugar de un único documento.',
      },
    ],
    pt: [
      {
        q: 'Quais formatos de imagem posso juntar em um PDF?',
        a: 'Você pode depositar arquivos JPG e PNG, em qualquer combinação. Cada imagem vira uma página do PDF final.',
      },
      {
        q: 'Posso mudar a ordem das imagens antes de criar o PDF?',
        a: 'Sim, depois de depositar as suas imagens, você pode reordená-las livremente para que apareçam na ordem certa no documento final. O PDF só é gerado depois que a ordem é validada.',
      },
      {
        q: 'Há um limite para o número de fotos ou digitalizações que posso juntar?',
        a: 'Não, a ferramenta é gratuita e sem limite de número de imagens. Toda a montagem é feita no seu navegador, sem transferência a um serviço externo.',
      },
      {
        q: 'O VellumPDF também aceita imagens em formato WEBP, além de JPG e PNG?',
        a: 'Sim: os arquivos WEBP são aceitos no depósito. Como a biblioteca que constrói o PDF não consegue integrá-los diretamente, o VellumPDF os converte primeiro para PNG por meio de uma tela oculta, sem perda visível, antes de juntá-los. Os JPG e PNG, por outro lado, são integrados como estão, sem passar por essa conversão intermediária.',
      },
      {
        q: 'Quais diagramações são propostas para as páginas?',
        a: '«Página ajustada à imagem», o ajuste padrão, dá a cada página as dimensões exatas da imagem. Os formatos A4, Letter, A3, A5 e A6 colocam a imagem no centro de uma página padrão, reduzida se preciso para caber na margem; ajustam-se então a «Orientação» («Automática», «Retrato» ou «Paisagem») e a «Margem». Uma foto nunca é girada: em «Automática», é a página que segue o sentido de cada imagem. «Personalizado» aplica uma largura e uma altura em milímetros tal como digitadas.',
      },
      {
        q: 'As minhas fotos são recomprimidas durante a montagem, com perda de qualidade?',
        a: 'Não, para os JPG e os PNG: os bytes do arquivo original são integrados ao PDF como estão, sem recompressão. Só as imagens WEBP passam por uma conversão para PNG antes de serem integradas, o que não introduz nenhuma perda adicional perceptível.',
      },
      {
        q: 'É possível obter um PDF separado para cada imagem?',
        a: 'Sim: marque «Um PDF por imagem». O VellumPDF gera então um arquivo ZIP com um PDF por imagem, na ordem da lista, em vez de um único documento.',
      },
    ],
    hi: [
      {
        q: 'PDF में जोड़ने के लिए मैं किन इमेज फ़ॉर्मैट का इस्तेमाल कर सकता हूँ?',
        a: 'आप JPG और PNG फ़ाइलें, किसी भी मिश्रण में, छोड़ सकते हैं। हर इमेज अंतिम PDF का एक पृष्ठ बन जाती है।',
      },
      {
        q: 'क्या PDF बनाने से पहले इमेज का क्रम बदला जा सकता है?',
        a: 'हाँ, इमेज छोड़ने के बाद आप उन्हें खुलकर दोबारा क्रम दे सकते हैं ताकि वे अंतिम दस्तावेज़ में सही क्रम में आएँ। PDF तभी बनती है जब क्रम पक्का कर दिया जाए।',
      },
      {
        q: 'क्या जोड़ी जा सकने वाली फ़ोटो या स्कैन की कोई सीमा है?',
        a: 'नहीं, टूल मुफ़्त है और इमेज की संख्या की कोई सीमा नहीं। पूरा जोड़ना आपके ब्राउज़र में होता है, किसी तीसरी सेवा को भेजे बिना।',
      },
      {
        q: 'क्या VellumPDF JPG और PNG के अलावा WEBP फ़ॉर्मैट की इमेज भी स्वीकार करता है?',
        a: 'हाँ: WEBP फ़ाइलें छोड़ते समय स्वीकार होती हैं। चूँकि PDF बनाने वाली लाइब्रेरी उन्हें सीधे नहीं जोड़ पाती, VellumPDF पहले उन्हें एक छिपे कैनवस से PNG में बदलता है, बिना दिखने वाली क्षति के, फिर जोड़ता है। JPG और PNG इस बीच के रूपांतरण से गुज़रे बिना जैसे हैं वैसे ही जुड़ते हैं।',
      },
      {
        q: 'पृष्ठों के लिए कौन-से लेआउट मिलते हैं?',
        a: '“पृष्ठ इमेज के माप में”, जो डिफ़ॉल्ट सेटिंग है, हर पृष्ठ को इमेज के ठीक वही आयाम देती है। A4, Letter, A3, A5 और A6 आकार इमेज को मानक पृष्ठ के बीच में रखते हैं, ज़रूरत हो तो हाशिये में समाने के लिए छोटी करके; तब “ओरिएंटेशन” (“स्वचालित”, “पोर्ट्रेट” या “लैंडस्केप”) और “हाशिया” बदले जा सकते हैं। फ़ोटो को कभी घुमाया नहीं जाता: “स्वचालित” में पृष्ठ हर इमेज की दिशा के पीछे चलता है। “कस्टम” मिलीमीटर में चौड़ाई और ऊँचाई जैसी है वैसी लागू करता है।',
      },
      {
        q: 'क्या जोड़ते समय मेरी फ़ोटो दोबारा कंप्रेस होती हैं, गुणवत्ता घटाते हुए?',
        a: 'नहीं, JPG और PNG के लिए: मूल फ़ाइल के बाइट PDF में जैसे हैं वैसे जोड़े जाते हैं, दोबारा कंप्रेस किए बिना। सिर्फ़ WEBP इमेज जोड़ने से पहले PNG में बदलती हैं, जिससे कोई अतिरिक्त दिखने लायक क्षति नहीं होती।',
      },
      {
        q: 'क्या हर इमेज के लिए अलग PDF मिल सकती है?',
        a: 'हाँ: “हर इमेज की एक PDF” पर निशान लगाएँ। तब VellumPDF एक ही दस्तावेज़ के बजाय सूची के क्रम में, हर इमेज की एक PDF वाली एक ZIP आर्काइव बनाता है।',
      },
    ],
    ar: [
      {
        q: 'ما صيغ الصور التي يمكنني جمعها في ملف PDF؟',
        a: 'يمكنك إفلات ملفات JPG وPNG، بأي مزيج. وتصبح كل صورة صفحة في ملف PDF النهائي.',
      },
      {
        q: 'هل يمكنني تغيير ترتيب الصور قبل إنشاء ملف PDF؟',
        a: 'نعم، بعد إفلات صورك، تعيد ترتيبها بحرية لتظهر بالترتيب الصحيح في المستند النهائي. ولا يُنشأ ملف PDF إلا بعد اعتماد الترتيب.',
      },
      {
        q: 'هل هناك حد لعدد الصور أو المسوحات التي يمكنني جمعها؟',
        a: 'لا، الأداة مجانية وبلا حد لعدد الصور. ويجري التجميع كله داخل متصفحك، دون نقل إلى أي خدمة تابعة لطرف ثالث.',
      },
      {
        q: 'هل يقبل VellumPDF أيضًا الصور بصيغة WEBP، إضافة إلى JPG وPNG؟',
        a: 'نعم: تُقبل ملفات WEBP عند الإفلات. ولأن المكتبة التي تبني ملف PDF لا تعرف تضمينها مباشرة، يحوّلها VellumPDF أولًا إلى PNG عبر لوحة رسم مخفية، دون فقدان ظاهر، قبل جمعها. أما JPG وPNG فتُضمَّن كما هي، دون المرور بهذا التحويل الوسيط.',
      },
      {
        q: 'ما التنسيقات المقترحة للصفحات؟',
        a: 'تعطي «صفحة مطابقة للصورة»، وهي الضبط الافتراضي، كل صفحة الأبعاد الدقيقة للصورة. وتضع المقاسات A4 وLetter وA3 وA5 وA6 الصورة في وسط صفحة قياسية، مصغَّرة عند الحاجة لتتسع في الهامش؛ ويُضبط عندئذ «الاتجاه» («تلقائي» أو «عمودي» أو «أفقي») و«الهامش». ولا تُدوَّر الصورة أبدًا: ففي «تلقائي»، الصفحة هي التي تتبع اتجاه كل صورة. ويطبّق «مخصّص» عرضًا وارتفاعًا بالمليمتر كما هما.',
      },
      {
        q: 'هل تُعاد ضغط صوري أثناء التجميع، مع فقدان في الجودة؟',
        a: 'لا، بالنسبة إلى JPG وPNG: تُضمَّن بايتات الملف الأصلي كما هي في ملف PDF، دون إعادة ضغط. ولا تمر سوى صور WEBP بتحويل إلى PNG قبل التضمين، مما لا يُدخل أي فقدان إضافي ملحوظ.',
      },
      {
        q: 'هل يمكن الحصول على ملف PDF منفصل لكل صورة؟',
        a: 'نعم: حدّد «ملف PDF لكل صورة». فينتج VellumPDF حينئذ أرشيف ZIP يحوي ملف PDF لكل صورة، بترتيب القائمة، بدل مستند واحد.',
      },
    ],
    th: [
      {
        q: 'ประกอบรูปภาพรูปแบบใดเป็น PDF ได้บ้าง',
        a: 'วางไฟล์ JPG และ PNG ได้ ในการผสมใดก็ได้ แต่ละรูปภาพกลายเป็นหนึ่งหน้าของ PDF สุดท้าย',
      },
      {
        q: 'เปลี่ยนลำดับรูปภาพก่อนสร้าง PDF ได้หรือไม่',
        a: 'ได้ เมื่อวางรูปภาพแล้ว คุณจัดลำดับใหม่ได้อย่างอิสระเพื่อให้ปรากฏตามลำดับที่ถูกต้องในเอกสารสุดท้าย PDF จะถูกสร้างหลังยืนยันลำดับแล้วเท่านั้น',
      },
      {
        q: 'มีขีดจำกัดจำนวนรูปถ่ายหรือภาพสแกนที่ประกอบได้หรือไม่',
        a: 'ไม่ เครื่องมือฟรีและไม่จำกัดจำนวนรูปภาพ การประกอบทั้งหมดทำในเบราว์เซอร์ของคุณ โดยไม่ส่งไปยังบริการของบุคคลที่สาม',
      },
      {
        q: 'VellumPDF รับรูปภาพ WEBP ด้วยหรือไม่ นอกจาก JPG และ PNG',
        a: 'ใช่ ไฟล์ WEBP รับได้ตอนวาง เนื่องจากไลบรารีที่สร้าง PDF ฝังไฟล์เหล่านี้โดยตรงไม่ได้ VellumPDF จึงแปลงเป็น PNG ก่อนผ่านแคนวาสที่ซ่อนอยู่ โดยไม่สูญเสียคุณภาพที่เห็นได้ แล้วจึงประกอบ ส่วน JPG และ PNG ถูกฝังตามที่เป็น โดยไม่ผ่านการแปลงขั้นกลางนี้',
      },
      {
        q: 'มีการจัดหน้าแบบใดให้เลือกสำหรับหน้า',
        a: '“ปรับหน้าตามรูปภาพ” ซึ่งเป็นค่าเริ่มต้น ทำให้แต่ละหน้ามีขนาดตรงกับรูปภาพทุกประการ ขนาด A4, Letter, A3, A5 และ A6 วางรูปภาพไว้กึ่งกลางหน้ามาตรฐาน ย่อหากจำเป็นเพื่อให้พอดีกับระยะขอบ จากนั้นปรับ “ทิศทาง” (“อัตโนมัติ” “แนวตั้ง” หรือ “แนวนอน”) และ “ระยะขอบ” ได้ รูปถ่ายไม่ถูกหมุน ในโหมด “อัตโนมัติ” หน้าเองที่ตามทิศทางของแต่ละรูปภาพ “กำหนดเอง” ใช้ความกว้างและความสูงเป็นมิลลิเมตรตามที่ระบุ',
      },
      {
        q: 'รูปถ่ายของฉันถูกบีบอัดซ้ำตอนประกอบจนคุณภาพลดลงหรือไม่',
        a: 'ไม่ สำหรับ JPG และ PNG ไบต์ของไฟล์ต้นฉบับถูกฝังลงใน PDF ตามที่เป็น โดยไม่บีบอัดซ้ำ มีเพียงรูปภาพ WEBP ที่ผ่านการแปลงเป็น PNG ก่อนฝัง ซึ่งไม่ก่อให้เกิดการสูญเสียเพิ่มเติมที่รับรู้ได้',
      },
      {
        q: 'ได้ PDF แยกสำหรับแต่ละรูปภาพหรือไม่',
        a: 'ได้ เลือก “หนึ่ง PDF ต่อหนึ่งรูปภาพ” VellumPDF จะสร้างไฟล์ ZIP ที่มีหนึ่ง PDF ต่อหนึ่งรูปภาพ ตามลำดับในรายการ แทนเอกสารเดียว',
      },
    ],
    ja: [
      {
        q: 'どの画像形式を、PDFにまとめられますか？',
        a: 'JPGとPNGのファイルを、どんな組み合わせでもドロップできます。各画像が、最終的なPDFの1ページになります。',
      },
      {
        q: 'PDFを作る前に、画像の順序を変えられますか？',
        a: 'はい。画像をドロップしたあと、最終的なドキュメントで正しい順序で現れるよう、自由に並べ替えられます。PDFは、順序を確定してからはじめて作成されます。',
      },
      {
        q: 'まとめられる写真やスキャンの数に、上限はありますか？',
        a: 'いいえ。ツールは無料で、画像の数に上限はありません。組み立てはすべてお使いのブラウザー内で行われ、外部のサービスへの転送はありません。',
      },
      {
        q: 'VellumPDFは、JPGとPNGのほかに、WEBP形式の画像も受け付けますか？',
        a: 'はい。WEBPのファイルも、ドロップで受け付けます。PDFを作るライブラリが、それを直接組み込めないため、VellumPDFは、まず非表示のキャンバスを使って、見た目の劣化なくPNGに変換してから、まとめます。一方、JPGとPNGは、この中間の変換を通さず、そのまま組み込まれます。',
      },
      {
        q: 'ページには、どんなレイアウトが提案されますか？',
        a: '既定の「画像に合わせたページ」は、各ページに、画像そのままの寸法を与えます。A4、Letter、A3、A5、A6は、画像を標準サイズのページの中央に置き、必要なら余白に収まるよう縮小します。そのうえで、「向き」（「自動」「縦」「横」）と「余白」を調整できます。写真が回転されることは決してありません。「自動」では、各画像の向きに合わせて、ページのほうが回転します。「カスタム」は、ミリメートルで入力した幅と高さを、そのまま適用します。',
      },
      {
        q: '写真は、まとめる際に再圧縮されて、画質が落ちますか？',
        a: 'JPGとPNGでは、落ちません。元のファイルのバイト列が、再圧縮なしで、そのままPDFに組み込まれます。WEBPの画像だけが、組み込む前にPNGへ変換されますが、それによる目立つ追加の劣化はありません。',
      },
      {
        q: '画像ごとに、別々のPDFを得られますか？',
        a: 'はい。「画像ごとに1つのPDF」にチェックを入れてください。VellumPDFは、1つのドキュメントの代わりに、一覧の順序で、画像1枚につき1つのPDFを含むZIPファイルを作ります。',
      },
    ],
    uk: [
      {
        q: 'Які формати зображень можна зібрати в PDF?',
        a: 'Можна перетягувати файли JPG і PNG у будь-якому поєднанні. Кожне зображення стає сторінкою підсумкового PDF.',
      },
      {
        q: 'Чи можна змінити порядок зображень перед створенням PDF?',
        a: 'Так, щойно Ваші зображення перетягнуто, Ви вільно змінюєте їхній порядок, щоб вони зʼявилися в потрібному порядку в підсумковому документі. PDF створюється лише після підтвердження порядку.',
      },
      {
        q: 'Чи є обмеження на кількість фото чи сканів, які можна зібрати?',
        a: 'Ні, інструмент безкоштовний і без обмеження кількості зображень. Усе збирання відбувається у Вашому браузері, без передавання стороннім сервісам.',
      },
      {
        q: 'Чи приймає VellumPDF також зображення у форматі WEBP, окрім JPG і PNG?',
        a: 'Так: файли WEBP приймаються під час перетягування. Оскільки бібліотека, що будує PDF, не вміє вбудовувати їх безпосередньо, VellumPDF спершу конвертує їх у PNG через прихований елемент canvas без помітних втрат, перш ніж зібрати. JPG і PNG, натомість, вбудовуються як є, без цієї проміжної конвертації.',
      },
      {
        q: 'Які верстки сторінок пропонуються?',
        a: '«Сторінка за розміром зображення», налаштування за замовчуванням, надає кожній сторінці точні розміри зображення. Формати A4, Letter, A3, A5 та A6 розміщують зображення по центру стандартної сторінки, за потреби зменшене, щоб вміститися в поле; тоді налаштовуються «Орієнтація» («Автоматична», «Книжкова» чи «Альбомна») і «Поле». Фото ніколи не повертається: в «Автоматична» сторінка йде за напрямом кожного зображення. «Довільний» застосовує ширину й висоту в міліметрах як є.',
      },
      {
        q: 'Чи мої фото повторно стискаються під час збирання, з втратою якості?',
        a: 'Ні, для JPG і PNG: байти початкового файлу вбудовуються в PDF як є, без повторного стиснення. Лише зображення WEBP проходять конвертацію в PNG перед вбудовуванням, що не вносить додаткових помітних втрат.',
      },
      {
        q: 'Чи можна отримати окремий PDF для кожного зображення?',
        a: 'Так: позначте «Один PDF на зображення». Тоді VellumPDF створює архів ZIP, що містить по одному PDF на зображення, у порядку списку, замість одного документа.',
      },
    ],
    ko: [
      {
        q: '어떤 이미지 형식을 PDF로 합칠 수 있나요?',
        a: 'JPG와 PNG 파일을 어떤 조합으로든 놓을 수 있습니다. 각 이미지가 최종 PDF의 한 페이지가 됩니다.',
      },
      {
        q: 'PDF를 만들기 전에 이미지 순서를 바꿀 수 있나요?',
        a: '네, 이미지를 놓은 뒤 자유롭게 순서를 바꿔 최종 문서에서 올바른 순서로 나오게 할 수 있습니다. PDF는 순서를 확정한 뒤에야 만들어집니다.',
      },
      {
        q: '합칠 수 있는 사진이나 스캔본의 수에 제한이 있나요?',
        a: '아니요, 도구는 무료이며 이미지 수에 제한이 없습니다. 모든 조립은 외부 서비스로 옮기지 않고 브라우저에서 이루어집니다.',
      },
      {
        q: 'VellumPDF는 JPG와 PNG 외에 WEBP 형식 이미지도 지원하나요?',
        a: '네, WEBP 파일도 올릴 수 있습니다. PDF를 만드는 라이브러리가 이를 직접 삽입하지 못하므로, VellumPDF는 합치기 전에 숨겨진 캔버스를 통해 눈에 띄는 손실 없이 먼저 PNG로 변환합니다. 반면 JPG와 PNG는 이런 중간 변환을 거치지 않고 그대로 삽입됩니다.',
      },
      {
        q: '페이지에는 어떤 레이아웃이 제공되나요?',
        a: '기본 설정인 「이미지에 맞춘 페이지」는 각 페이지에 이미지의 정확한 크기를 부여합니다. A4, Letter, A3, A5, A6 크기는 이미지를 표준 페이지 가운데에 놓으며, 필요하면 여백에 맞도록 축소합니다. 이때 「방향」(「자동」, 「세로」, 「가로」)과 「여백」을 조정할 수 있습니다. 사진은 절대 회전되지 않으며, 「자동」에서는 각 이미지의 방향을 페이지가 따릅니다. 「사용자 지정」은 입력한 가로와 세로(밀리미터)를 그대로 적용합니다.',
      },
      {
        q: '조립하는 동안 사진이 다시 압축되어 화질이 떨어지나요?',
        a: 'JPG와 PNG는 그렇지 않습니다. 원본 파일의 바이트가 재압축 없이 그대로 PDF에 삽입됩니다. WEBP 이미지만 삽입하기 전에 PNG로 변환되며, 이로 인한 추가적인 눈에 띄는 손실은 없습니다.',
      },
      {
        q: '이미지마다 별도의 PDF를 받을 수 있나요?',
        a: '네, 「이미지마다 PDF 하나」를 선택하세요. 그러면 VellumPDF가 문서 하나가 아니라 이미지마다 PDF 하나가 목록 순서대로 들어 있는 ZIP 파일을 만듭니다.',
      },
    ],
    ru: [
      {
        q: 'Какие форматы изображений можно собрать в PDF?',
        a: 'Можно загружать файлы JPG и PNG в любом сочетании. Каждое изображение становится страницей итогового PDF.',
      },
      {
        q: 'Можно ли изменить порядок изображений перед созданием PDF?',
        a: 'Да, после загрузки изображений вы свободно меняете их порядок, чтобы они шли в нужном порядке в итоговом документе. PDF создаётся только после подтверждения порядка.',
      },
      {
        q: 'Есть ли предел числу фотографий или сканов, которые можно собрать?',
        a: 'Нет, инструмент бесплатный и без ограничения числа изображений. Вся сборка происходит в вашем браузере, без передачи сторонней службе.',
      },
      {
        q: 'Принимает ли VellumPDF также изображения WEBP, помимо JPG и PNG?',
        a: 'Да: файлы WEBP принимаются при загрузке. Поскольку библиотека, которая создаёт PDF, не умеет встраивать их напрямую, VellumPDF сначала преобразует их в PNG через скрытый холст, без видимых потерь, а затем собирает. JPG и PNG встраиваются как есть, без этого промежуточного преобразования.',
      },
      {
        q: 'Какие варианты вёрстки предлагаются для страниц?',
        a: '«Страница по размеру изображения», настройка по умолчанию, задаёт каждой странице точные размеры изображения. Форматы A4, Letter, A3, A5 и A6 помещают изображение по центру стандартной страницы, уменьшая при необходимости, чтобы оно уместилось в поле; при этом настраиваются «Ориентация» («Автоматически», «Книжная» или «Альбомная») и «Поле». Фотография никогда не поворачивается: при «Автоматически» страница следует направлению каждого изображения. «Свой» применяет ширину и высоту в миллиметрах как есть.',
      },
      {
        q: 'Пережимаются ли мои фотографии при сборке с потерей качества?',
        a: 'Нет, для JPG и PNG: байты исходного файла встраиваются в PDF как есть, без повторного сжатия. Только изображения WEBP перед встраиванием преобразуются в PNG, что не вносит заметной дополнительной потери.',
      },
      {
        q: 'Можно ли получить отдельный PDF на каждое изображение?',
        a: 'Да: отметьте «Один PDF на изображение». Тогда VellumPDF создаёт ZIP-архив с одним PDF на изображение, в порядке списка, вместо одного документа.',
      },
    ],
    zh: [
      {
        q: '我可以把哪些图片格式合并成 PDF？',
        a: '您可以放入 JPG 和 PNG 文件，任意组合。每张图片都会成为最终 PDF 的一页。',
      },
      {
        q: '在创建 PDF 之前，我可以更改图片的顺序吗？',
        a: '可以，放入图片之后，您可以自由地重新排列它们，使它们在最终文档中的顺序正确。只有在顺序确认之后，才会生成 PDF。',
      },
      {
        q: '可以合并的照片或扫描件的数量有上限吗？',
        a: '没有，这个工具免费，不限图片数量。整个合并过程都在您的浏览器中进行，不会传输给第三方服务。',
      },
      {
        q: '除了 JPG 和 PNG，VellumPDF 也接受 WEBP 格式的图片吗？',
        a: '接受：放入时，WEBP 文件会被接受。由于生成 PDF 的库无法直接嵌入它们，VellumPDF 会先通过一个隐藏的画布，把它们转换为 PNG，肉眼看不出损失，然后再合并。而 JPG 和 PNG，则原样嵌入，不经过这一中间转换。',
      },
      {
        q: '页面提供哪些版式？',
        a: '“页面贴合图片”是默认设置，它让每一页的尺寸与图片完全一致。A4、Letter、A3、A5 和 A6 会把图片放在标准页面的中央，必要时缩小以适应页边距；这时可以设置“方向”（“自动”“纵向”或“横向”）和“页边距”。照片绝不会被旋转：在“自动”下，是页面跟随每张图片的方向。“自定义”则原样采用以毫米为单位的宽度和高度。',
      },
      {
        q: '合并时，我的照片会被重新压缩，造成质量损失吗？',
        a: '对于 JPG 和 PNG，不会：原始文件的字节会原样嵌入 PDF，不重新压缩。只有 WEBP 图片，在嵌入之前会经过转换为 PNG 的过程，这不会带来可察觉的额外损失。',
      },
      {
        q: '可以为每张图片得到一个单独的 PDF 吗？',
        a: '可以：勾选“每张图片生成一个 PDF”。这时，VellumPDF 会生成一个 ZIP 压缩包，其中每张图片一个 PDF，按列表的顺序排列，而不是一个单独的文档。',
      },
    ],
    pl: [
      {
        q: 'Jakie formaty obrazów mogę połączyć w plik PDF?',
        a: 'Możesz umieścić pliki JPG i PNG, w dowolnej kombinacji. Każdy obraz staje się stroną końcowego pliku PDF.',
      },
      {
        q: 'Czy mogę zmienić kolejność obrazów przed utworzeniem pliku PDF?',
        a: 'Tak, po umieszczeniu swoich obrazów możesz swobodnie zmienić ich kolejność, aby pojawiły się we właściwej kolejności w dokumencie końcowym. Plik PDF jest tworzony dopiero po zatwierdzeniu kolejności.',
      },
      {
        q: 'Czy istnieje limit liczby zdjęć lub skanów, które mogę połączyć?',
        a: 'Nie, narzędzie jest darmowe i bez limitu liczby obrazów. Całe składanie odbywa się w Twojej przeglądarce, bez przesyłania do zewnętrznej usługi.',
      },
      {
        q: 'Czy VellumPDF akceptuje też obrazy w formacie WEBP, oprócz JPG i PNG?',
        a: 'Tak: pliki WEBP są akceptowane przy umieszczaniu. Ponieważ biblioteka tworząca plik PDF nie potrafi ich zintegrować bezpośrednio, VellumPDF konwertuje je najpierw na PNG za pomocą ukrytego płótna, bez widocznej straty, przed połączeniem. Pliki JPG i PNG natomiast są integrowane bez zmian, bez tej pośredniej konwersji.',
      },
      {
        q: 'Jakie układy są proponowane dla stron?',
        a: '„Strona dopasowana do obrazu”, domyślne ustawienie, nadaje każdej stronie dokładne wymiary obrazu. Formaty A4, Letter, A3, A5 i A6 umieszczają obraz na środku standardowej strony, w razie potrzeby zmniejszony, aby zmieścić się w marginesie; dostosowuje się wtedy „Orientację” („Automatyczna”, „Pionowa” lub „Pozioma”) oraz „Margines”. Zdjęcie nigdy nie jest obracane: w trybie „Automatyczna” to strona dostosowuje się do kierunku każdego obrazu. „Niestandardowy” stosuje szerokość i wysokość w milimetrach dokładnie tak, jak zostały wpisane.',
      },
      {
        q: 'Czy moje zdjęcia są rekompresowane podczas składania, ze stratą jakości?',
        a: 'Nie, w przypadku JPG i PNG: bajty oryginalnego pliku są integrowane z plikiem PDF bez zmian, bez rekompresji. Tylko obrazy WEBP przechodzą konwersję na PNG przed integracją, co nie wprowadza żadnej dodatkowej zauważalnej straty.',
      },
      {
        q: 'Czy można uzyskać osobny plik PDF dla każdego obrazu?',
        a: 'Tak: zaznacz „Jeden plik PDF na obraz”. VellumPDF tworzy wtedy plik ZIP z jednym plikiem PDF na obraz, w kolejności listy, zamiast jednego dokumentu.',
      },
    ],
    tr: [
      {
        q: 'Hangi görsel biçimlerini bir PDF’te birleştirebilirim?',
        a: 'JPG ve PNG dosyalarını, herhangi bir kombinasyonda bırakabilirsiniz. Her görsel, nihai PDF’in bir sayfası olur.',
      },
      {
        q: 'PDF’i oluşturmadan önce görsellerin sırasını değiştirebilir miyim?',
        a: 'Evet, görselleriniz eklendikten sonra, nihai belgede doğru sırada görünmeleri için onları serbestçe yeniden sıralayabilirsiniz. PDF, yalnızca sırayı onayladıktan sonra oluşturulur.',
      },
      {
        q: 'Birleştirebileceğim fotoğraf veya tarama sayısında bir sınır var mı?',
        a: 'Hayır, araç ücretsizdir ve görsel sayısında sınır yoktur. Tüm birleştirme, üçüncü bir tarafa aktarım olmadan tarayıcınızda gerçekleşir.',
      },
      {
        q: 'VellumPDF, JPG ve PNG’ye ek olarak WEBP biçimindeki görselleri de kabul ediyor mu?',
        a: 'Evet: WEBP dosyaları bırakıldığında kabul edilir. PDF’i oluşturan kütüphane bunları doğrudan gömemediğinden, VellumPDF önce onları gizli bir tuval aracılığıyla görünür bir kayıp olmadan PNG’ye dönüştürür, ardından birleştirir. JPG ve PNG ise, bu ara dönüştürmeden geçmeden oldukları gibi gömülür.',
      },
      {
        q: 'Sayfalar için hangi düzenler sunuluyor?',
        a: '«Görsele uyan sayfa», varsayılan ayar, her sayfaya görselin tam boyutlarını verir. A4, Letter, A3, A5 ve A6 biçimleri görseli standart bir sayfanın ortasına yerleştirir, gerekirse kenar boşluğuna sığması için küçültülür; «Yönlendirme» («Otomatik», «Dikey» veya «Yatay») ve «Kenar boşluğu» o zaman ayarlanabilir. Bir fotoğraf asla döndürülmez: «Otomatik»te, sayfa her görselin yönünü izler. «Özel», milimetre cinsinden bir genişlik ve yüksekliği olduğu gibi uygular.',
      },
      {
        q: 'Fotoğraflarım birleştirme sırasında kalite kaybıyla yeniden mi sıkıştırılıyor?',
        a: 'JPG ve PNG için hayır: orijinal dosyanın baytları, yeniden sıkıştırma olmadan PDF’e oldukları gibi gömülür. Yalnızca WEBP görselleri, gömülmeden önce PNG’ye bir dönüştürmeden geçer, bu da fark edilir bir ek kayıp getirmez.',
      },
      {
        q: 'Her görsel için ayrı bir PDF elde edebilir miyim?',
        a: 'Evet: «Görsel başına bir PDF»i işaretleyin. VellumPDF o zaman tek bir belge yerine, listenin sırasına göre görsel başına bir PDF içeren bir ZIP arşivi üretir.',
      },
    ],
    id: [
      {
        q: 'Format gambar apa saja yang dapat saya gabungkan menjadi PDF?',
        a: 'Anda dapat mengunggah berkas JPG dan PNG, dalam kombinasi apa pun. Setiap gambar menjadi satu halaman pada PDF akhir.',
      },
      {
        q: 'Bisakah saya mengubah urutan gambar sebelum membuat PDF?',
        a: 'Bisa, setelah gambar Anda diunggah, Anda dapat menyusun ulang urutannya secara bebas agar muncul dalam urutan yang benar pada dokumen akhir. PDF baru dibuat setelah urutan dikonfirmasi.',
      },
      {
        q: 'Apakah ada batas jumlah foto atau hasil pindai yang dapat saya gabungkan?',
        a: 'Tidak, alat ini gratis dan tanpa batas jumlah gambar. Seluruh penggabungan dilakukan di peramban Anda, tanpa pengiriman ke layanan pihak ketiga.',
      },
      {
        q: 'VellumPDF menerima juga gambar berformat WEBP, selain JPG dan PNG?',
        a: 'Ya: berkas WEBP diterima saat diunggah. Karena pustaka yang membangun PDF tidak dapat menyisipkannya secara langsung, VellumPDF terlebih dahulu mengonversinya menjadi PNG melalui kanvas tersembunyi, tanpa kehilangan kualitas yang terlihat, sebelum digabungkan. JPG dan PNG, di sisi lain, disisipkan apa adanya, tanpa melalui konversi perantara ini.',
      },
      {
        q: 'Tata letak apa saja yang ditawarkan untuk halaman?',
        a: '«Halaman menyesuaikan gambar», pengaturan baku, memberikan setiap halaman dimensi persis gambar tersebut. Format A4, Letter, A3, A5, dan A6 menempatkan gambar di tengah halaman standar, diperkecil jika perlu agar muat dalam margin; «Orientasi» («Otomatis», «Potret», atau «Lanskap») dan «Margin» kemudian dapat diatur. Foto tidak pernah diputar: pada «Otomatis», halamanlah yang mengikuti arah setiap gambar. «Kustom» menerapkan lebar dan tinggi dalam milimeter, apa adanya.',
      },
      {
        q: 'Apakah foto saya dikompresi ulang saat penggabungan, dengan penurunan kualitas?',
        a: 'Tidak, untuk JPG dan PNG: byte berkas asli disisipkan apa adanya ke dalam PDF, tanpa kompresi ulang. Hanya gambar WEBP yang melalui konversi ke PNG sebelum disisipkan, yang tidak menimbulkan kehilangan tambahan yang terlihat.',
      },
      {
        q: 'Bisakah saya mendapatkan PDF terpisah untuk setiap gambar?',
        a: 'Bisa: centang «Satu PDF per gambar». VellumPDF kemudian menghasilkan satu arsip ZIP berisi satu PDF per gambar, sesuai urutan daftar, alih-alih satu dokumen tunggal.',
      },
    ],
    nl: [
      {
        q: 'Welke afbeeldingsformaten kan ik in een PDF samenvoegen?',
        a: 'U kunt JPG- en PNG-bestanden plaatsen, in elke combinatie. Elke afbeelding wordt een pagina van de uiteindelijke PDF.',
      },
      {
        q: 'Kan ik de volgorde van de afbeeldingen wijzigen voordat de PDF wordt gemaakt?',
        a: 'Ja, nadat u uw afbeeldingen hebt geplaatst, kunt u ze vrij herordenen zodat ze in de juiste volgorde in het uiteindelijke document verschijnen. De PDF wordt pas gegenereerd nadat de volgorde is bevestigd.',
      },
      {
        q: 'Is er een limiet op het aantal foto’s of scans dat ik kan samenvoegen?',
        a: 'Nee, de tool is gratis en zonder limiet op het aantal afbeeldingen. Het hele samenstellingsproces gebeurt in uw browser, zonder overdracht naar een externe dienst.',
      },
      {
        q: 'Accepteert VellumPDF naast JPG en PNG ook afbeeldingen in WEBP-formaat?',
        a: 'Ja: WEBP-bestanden worden bij het plaatsen geaccepteerd. Omdat de bibliotheek die de PDF opbouwt ze niet rechtstreeks kan verwerken, zet VellumPDF ze eerst om naar PNG via een verborgen canvas, zonder zichtbaar kwaliteitsverlies, voordat ze worden samengevoegd. JPG- en PNG-bestanden worden daarentegen ongewijzigd opgenomen, zonder deze tussenconversie.',
      },
      {
        q: 'Welke pagina-indelingen worden voor de pagina’s aangeboden?',
        a: '“Pagina aangepast aan afbeelding”, de standaardinstelling, geeft elke pagina precies de afmetingen van de afbeelding. De formaten A4, Letter, A3, A5 en A6 plaatsen de afbeelding in het midden van een standaardpagina, indien nodig verkleind om binnen de marge te passen; daarbij zijn “Oriëntatie” (“Automatisch”, “Staand” of “Liggend”) en “Marge” instelbaar. Een foto wordt nooit gedraaid: bij “Automatisch” is het de pagina die de richting van elke afbeelding volgt. “Aangepast” past een breedte en hoogte in millimeter toe, precies zoals ingevoerd.',
      },
      {
        q: 'Worden mijn foto’s tijdens het samenstellen opnieuw gecomprimeerd, met kwaliteitsverlies?',
        a: 'Nee, voor JPG en PNG: de bytes van het oorspronkelijke bestand worden ongewijzigd in de PDF opgenomen, zonder herencodering. Alleen WEBP-afbeeldingen ondergaan een conversie naar PNG voordat ze worden opgenomen, wat geen merkbaar extra kwaliteitsverlies geeft.',
      },
      {
        q: 'Is het mogelijk om een aparte PDF per afbeelding te krijgen?',
        a: 'Ja: vink “Eén PDF per afbeelding” aan. VellumPDF genereert dan een ZIP-archief met één PDF per afbeelding, in de volgorde van de lijst, in plaats van één enkel document.',
      },
    ],
    vi: [
      {
        q: 'Tôi có thể ghép những định dạng ảnh nào thành PDF?',
        a: 'Bạn có thể thả vào các tệp JPG và PNG, ở bất kỳ tổ hợp nào. Mỗi ảnh sẽ trở thành một trang của PDF cuối cùng.',
      },
      {
        q: 'Tôi có thể đổi thứ tự các ảnh trước khi tạo PDF không?',
        a: 'Có, sau khi thả ảnh vào, bạn có thể tự do sắp xếp lại chúng để chúng xuất hiện đúng thứ tự trong tài liệu cuối cùng. PDF chỉ được tạo sau khi bạn xác nhận thứ tự.',
      },
      {
        q: 'Có giới hạn số lượng ảnh chụp hay bản quét mà tôi có thể ghép không?',
        a: 'Không, công cụ miễn phí và không giới hạn số lượng ảnh. Toàn bộ việc ghép diễn ra trên trình duyệt của bạn, không truyền đến dịch vụ bên ngoài.',
      },
      {
        q: 'VellumPDF có chấp nhận cả ảnh định dạng WEBP, ngoài JPG và PNG không?',
        a: 'Có: các tệp WEBP được chấp nhận khi thả vào. Vì thư viện dựng PDF không thể nhúng trực tiếp chúng, VellumPDF sẽ chuyển chúng sang PNG trước qua một khung vẽ ẩn, không mất chất lượng thấy được, trước khi ghép. Còn JPG và PNG được nhúng nguyên trạng, không qua bước chuyển đổi trung gian này.',
      },
      {
        q: 'Những cách dàn trang nào được đề xuất cho các trang?',
        a: '« Trang khớp theo ảnh », tùy chọn mặc định, cho mỗi trang đúng kích thước của ảnh. Các khổ A4, Letter, A3, A5 và A6 đặt ảnh vào giữa một trang chuẩn, thu nhỏ nếu cần để vừa trong lề; khi đó « Hướng trang » (« Tự động », « Dọc » hay « Ngang ») và « Lề » có thể điều chỉnh. Một ảnh không bao giờ bị xoay: ở chế độ « Tự động », chính trang sẽ theo hướng của mỗi ảnh. « Tùy chỉnh » áp dụng một chiều rộng và chiều cao tính bằng milimét, đúng như đã nhập.',
      },
      {
        q: 'Ảnh của tôi có bị nén lại khi ghép, làm giảm chất lượng không?',
        a: 'Không, với JPG và PNG: các byte của tệp gốc được nhúng nguyên trạng vào PDF, không nén lại. Chỉ ảnh WEBP mới qua một lượt chuyển sang PNG trước khi nhúng, điều này không gây thêm mất chất lượng đáng kể.',
      },
      {
        q: 'Có thể tạo một PDF riêng cho mỗi ảnh không?',
        a: 'Có: đánh dấu « Một PDF cho mỗi ảnh ». Khi đó VellumPDF tạo ra một tệp ZIP chứa một PDF cho mỗi ảnh, theo thứ tự trong danh sách, thay vì một tài liệu duy nhất.',
      },
    ],
  },
  ocr: {
    fr: [
      {
        q: 'L’OCR de VellumPDF accepte-t-il aussi bien les PDF que les photos ?',
        a: 'Oui, vous pouvez déposer un PDF scanné ou directement une image au format JPG ou PNG. Dans les deux cas, l’outil produit un PDF cherchable dont le texte peut être sélectionné et copié.',
      },
      {
        q: 'Dans quelles langues la reconnaissance de texte fonctionne-t-elle ?',
        a: 'Plus de cent langues. Les langues du site sont incluses et servies par VellumPDF ; les autres (tchèque, grec, hébreu, persan…) se choisissent dans la même liste « Langue du document », et leur modèle est téléchargé une fois, au premier usage. « Deuxième langue » traite un document bilingue. Choisir la bonne langue améliore nettement la fiabilité du résultat.',
      },
      {
        q: 'Mon document scanné est-il envoyé à un service d’intelligence artificielle en ligne ?',
        a: 'Non. Le moteur de reconnaissance s’exécute dans votre navigateur. Pour les langues du site, ses fichiers viennent du domaine de VellumPDF ; pour une autre langue, seul son modèle est téléchargé depuis raw.githubusercontent.com, le dépôt public du projet Tesseract, après une annonce à l’écran. Ce téléchargement va dans un seul sens : le document ne quitte pas votre appareil et aucun service d’intelligence artificielle n’est appelé.',
      },
          {
        q: 'Le modèle de reconnaissance est-il téléchargé à chaque utilisation, et quel poids cela représente-t-il ?',
        a: 'Chaque langue a son propre modèle. Pour les langues du site, hébergées par VellumPDF : de 0,4 à 3 Mo compressés selon la langue (environ 700 Ko pour le français, près de 3 Mo pour l’anglais) ; le cache habituel du navigateur évite de les retélécharger. Pour les autres langues, entre 0,4 et 12 Mo selon la langue, poids affiché avant le lancement ; une fois téléchargé, le modèle est gardé par le navigateur et le deuxième usage ne télécharge plus rien.',
      },
      {
        q: 'Comment savoir si le résultat est fiable, par exemple sur un scan de travers ou de mauvaise qualité ?',
        a: 'Un pourcentage de confiance moyen s’affiche avec le résultat, calculé sur l’ensemble des mots reconnus. En dessous de 70 %, un avertissement signale que la reconnaissance est incertaine et que le scan est peut-être incliné ou de faible qualité — c’est le signal pour reprendre la numérisation plutôt que de faire confiance au texte obtenu.',
      },
      {
        q: 'Que se passe-t-il si je dépose un PDF protégé par un mot de passe ?',
        a: 'La reconnaissance est refusée d’emblée, avec un message expliquant qu’un PDF chiffré ne peut pas être océrisé. Il faut d’abord retirer la protection du document avant de le déposer ici.',
      },
      {
        q: 'Peut-on faire l’OCR de plusieurs documents en une seule fois ?',
        a: 'Non, l’outil traite un fichier à la fois — un PDF scanné ou une image. Pour plusieurs documents, il faut reprendre l’opération pour chacun d’eux.',
      },
    ],
    de: [
      {
        q: 'Akzeptiert die VellumPDF-OCR sowohl PDF als auch Fotos?',
        a: 'Ja, Sie können ein gescanntes PDF oder direkt ein Bild im JPG- oder PNG-Format hier ablegen. In beiden Fällen erzeugt das Werkzeug ein durchsuchbares PDF, dessen Text markiert und kopiert werden kann.',
      },
      {
        q: 'In welchen Sprachen funktioniert die Texterkennung?',
        a: 'Über hundert Sprachen. Die Sprachen der Website sind enthalten und werden von VellumPDF bereitgestellt; die übrigen (Tschechisch, Griechisch, Hebräisch, Persisch …) wählen Sie in derselben Liste «Sprache des Dokuments», ihr Modell wird einmal bei der ersten Nutzung heruntergeladen. «Zweite Sprache» verarbeitet ein zweisprachiges Dokument. Die richtige Sprache verbessert die Zuverlässigkeit deutlich.',
      },
      {
        q: 'Wird mein gescanntes Dokument an einen KI-Dienst im Internet gesendet?',
        a: 'Nein. Die Texterkennung läuft in Ihrem Browser. Für die Sprachen der Website stammen ihre Dateien von der Domain von VellumPDF; für eine andere Sprache wird nur deren Modell von raw.githubusercontent.com, dem öffentlichen Archiv des Tesseract-Projekts, heruntergeladen, nach einem Hinweis auf dem Bildschirm. Dieser Download geht nur in eine Richtung: Das Dokument verlässt Ihr Gerät nicht, und kein KI-Dienst wird aufgerufen.',
      },
          {
        q: 'Wird das Erkennungsmodell bei jeder Nutzung neu heruntergeladen, und wie gross ist es?',
        a: 'Jede Sprache hat ihr eigenes Modell. Für die Sprachen der Website, bei VellumPDF gehostet: 0,4 bis 3 MB komprimiert je nach Sprache (rund 700 KB für Französisch, knapp 3 MB für Englisch); der übliche Browser-Cache vermeidet ein erneutes Herunterladen. Für die übrigen Sprachen je nach Sprache 0,4 bis 12 MB, das Gewicht wird vor dem Start angezeigt; einmal heruntergeladen, behält der Browser das Modell, und die zweite Nutzung lädt nichts mehr herunter.',
      },
      {
        q: 'Woran erkenne ich, ob das Ergebnis zuverlässig ist, etwa bei einem schiefen oder schlecht lesbaren Scan?',
        a: 'Zusammen mit dem Ergebnis wird ein durchschnittlicher Vertrauenswert in Prozent angezeigt, berechnet über alle erkannten Wörter. Unter 70 % erscheint ein Hinweis, dass die Erkennung unsicher ist und der Scan möglicherweise schief oder von geringer Qualität ist — ein Signal, die Vorlage neu einzuscannen, statt dem erhaltenen Text blind zu vertrauen.',
      },
      {
        q: 'Was passiert, wenn ich ein passwortgeschütztes PDF hier ablege?',
        a: 'Die Erkennung wird sofort verweigert, mit einem Hinweis, dass ein verschlüsseltes PDF nicht mit OCR bearbeitet werden kann. Der Schutz des Dokuments muss zuerst entfernt werden, bevor Sie es hier ablegen.',
      },
    ],
    it: [
      {
        q: 'L’OCR di VellumPDF accetta sia PDF che foto?',
        a: 'Sì, può depositare un PDF scansionato oppure direttamente un’immagine in formato JPG o PNG. In entrambi i casi, lo strumento produce un PDF ricercabile il cui testo può essere selezionato e copiato.',
      },
      {
        q: 'In quali lingue funziona il riconoscimento del testo?',
        a: 'Più di cento lingue. Le lingue del sito sono incluse e fornite da VellumPDF; le altre (ceco, greco, ebraico, persiano…) si scelgono nello stesso elenco «Lingua del documento», e il loro modello viene scaricato una volta, al primo utilizzo. «Seconda lingua» tratta un documento bilingue. Scegliere la lingua giusta migliora nettamente l’affidabilità del risultato.',
      },
      {
        q: 'Il mio documento scansionato viene inviato a un servizio di intelligenza artificiale online?',
        a: 'No. Il motore di riconoscimento funziona nel Suo browser. Per le lingue del sito i suoi file provengono dal dominio di VellumPDF; per un’altra lingua viene scaricato solo il suo modello da raw.githubusercontent.com, l’archivio pubblico del progetto Tesseract, dopo un avviso sullo schermo. Questo download va in un solo senso: il documento non lascia il Suo dispositivo e nessun servizio di intelligenza artificiale viene chiamato.',
      },
          {
        q: 'Il modello di riconoscimento viene scaricato a ogni utilizzo, e quanto pesa?',
        a: 'Ogni lingua ha il proprio modello. Per le lingue del sito, ospitate da VellumPDF: da 0,4 a 3 MB compressi a seconda della lingua (circa 700 KB per il francese, quasi 3 MB per l’inglese); la normale cache del browser evita di riscaricarli. Per le altre lingue, tra 0,4 e 12 MB secondo la lingua, peso mostrato prima dell’avvio; una volta scaricato, il modello viene conservato dal browser e il secondo utilizzo non scarica più nulla.',
      },
      {
        q: 'Come faccio a sapere se il risultato è affidabile, per esempio su una scansione storta o di scarsa qualità?',
        a: 'Insieme al risultato viene mostrata una percentuale di affidabilità media, calcolata su tutte le parole riconosciute. Sotto il 70 % compare un avviso che segnala un riconoscimento incerto e una scansione forse inclinata o di bassa qualità — il segnale per rifare la scansione piuttosto che fidarsi del testo ottenuto.',
      },
      {
        q: 'Cosa succede se deposito un PDF protetto da password?',
        a: 'Il riconoscimento viene rifiutato subito, con un messaggio che spiega che un PDF cifrato non può essere sottoposto a OCR. È necessario prima rimuovere la protezione del documento prima di depositarlo qui.',
      },
    ],
    en: [
      {
        q: 'Does VellumPDF’s OCR accept both PDFs and photos?',
        a: 'Yes, you can drop in a scanned PDF or a JPG or PNG image directly. Either way, the tool produces a searchable PDF whose text can be selected and copied.',
      },
      {
        q: 'What languages does the text recognition support?',
        a: 'More than a hundred languages. The site’s languages are included and served by VellumPDF; the others (Czech, Greek, Hebrew, Persian…) are picked from the same “Document language” list, and their model is downloaded once, on first use. “Second language” handles a bilingual document. Choosing the right language clearly improves the result.',
      },
      {
        q: 'Is my scanned document sent to an online artificial intelligence service?',
        a: 'No. The recognition engine runs in your browser. For the site’s languages, its files come from VellumPDF’s own domain; for any other language, only that language’s model is downloaded from raw.githubusercontent.com, the Tesseract project’s public repository, after a notice on screen. That download goes one way only: the document never leaves your device and no artificial intelligence service is called.',
      },
          {
        q: 'Is the recognition model downloaded every time I use the tool, and how large is it?',
        a: 'Each language has its own model. For the site’s languages, hosted by VellumPDF: 0.4 to 3 MB compressed depending on the language (about 700 KB for French, nearly 3 MB for English); the browser’s usual cache avoids downloading them again. For the other languages, between 0.4 and 12 MB depending on the language, with the size shown before you start; once downloaded, the model is kept by the browser and the second use downloads nothing.',
      },
      {
        q: 'How can I tell if the result is reliable, for instance on a skewed or poor-quality scan?',
        a: 'An average confidence percentage is shown alongside the result, calculated across every recognized word. Below 70 %, a warning flags the recognition as uncertain and the scan as possibly skewed or low quality — a cue to rescan rather than trust the text as-is.',
      },
      {
        q: 'What happens if I drop in a password-protected PDF?',
        a: 'Recognition is refused outright, with a message explaining that an encrypted PDF cannot be run through OCR. The protection needs to be removed from the document first, before dropping it in here.',
      },
    ],
    es: [
      {
        q: '¿El OCR de VellumPDF acepta tanto PDF como fotos?',
        a: 'Sí, puede depositar un PDF escaneado o directamente una imagen en formato JPG o PNG. En ambos casos, la herramienta produce un PDF buscable cuyo texto puede seleccionarse y copiarse.',
      },
      {
        q: '¿En qué idiomas funciona el reconocimiento de texto?',
        a: 'Más de cien idiomas. Los idiomas del sitio están incluidos y los sirve VellumPDF; los demás (checo, griego, hebreo, persa…) se eligen en la misma lista «Idioma del documento», y su modelo se descarga una vez, en el primer uso. «Segundo idioma» trata un documento bilingüe. Elegir el idioma correcto mejora claramente la fiabilidad del resultado.',
      },
      {
        q: '¿Se envía mi documento escaneado a un servicio de inteligencia artificial en línea?',
        a: 'No. El motor de reconocimiento se ejecuta en su navegador. Para los idiomas del sitio, sus archivos vienen del dominio de VellumPDF; para otro idioma, solo se descarga su modelo desde raw.githubusercontent.com, el repositorio público del proyecto Tesseract, tras un aviso en pantalla. Esta descarga va en un solo sentido: el documento no sale de su dispositivo y no se llama a ningún servicio de inteligencia artificial.',
      },
      {
        q: '¿Se descarga el modelo de reconocimiento en cada uso, y cuánto pesa eso?',
        a: 'Cada idioma tiene su propio modelo. Para los idiomas del sitio, alojados por VellumPDF: de 0,4 a 3 MB comprimidos según el idioma (unos 700 KB para el francés, casi 3 MB para el inglés); la caché habitual del navegador evita volver a descargarlos. Para los demás idiomas, entre 0,4 y 12 MB según el idioma, peso indicado antes de empezar; una vez descargado, el navegador conserva el modelo y el segundo uso ya no descarga nada.',
      },
      {
        q: '¿Cómo saber si el resultado es fiable, por ejemplo en un escaneo torcido o de mala calidad?',
        a: 'Se muestra un porcentaje de confianza medio junto con el resultado, calculado sobre el conjunto de palabras reconocidas. Por debajo del 70 %, una advertencia señala que el reconocimiento es incierto y que el escaneo quizás esté inclinado o sea de baja calidad — es la señal para volver a escanear en lugar de confiar en el texto obtenido.',
      },
      {
        q: '¿Qué ocurre si deposito un PDF protegido con contraseña?',
        a: 'El reconocimiento se rechaza de inmediato, con un mensaje que explica que un PDF cifrado no puede someterse a OCR. Primero hay que retirar la protección del documento antes de depositarlo aquí.',
      },
    ],
    pt: [
      {
        q: 'O OCR do VellumPDF aceita tanto PDF quanto fotos?',
        a: 'Sim, você pode depositar um PDF digitalizado ou diretamente uma imagem em formato JPG ou PNG. Nos dois casos, a ferramenta produz um PDF pesquisável cujo texto pode ser selecionado e copiado.',
      },
      {
        q: 'Em que idiomas o reconhecimento de texto funciona?',
        a: 'Mais de cem idiomas. Os idiomas do site estão incluídos e são servidos pelo VellumPDF; os demais (tcheco, grego, hebraico, persa…) são escolhidos na mesma lista «Idioma do documento», e o modelo deles é baixado uma vez, no primeiro uso. «Segunda língua» trata um documento bilíngue. Escolher o idioma certo melhora bastante a confiabilidade do resultado.',
      },
      {
        q: 'O meu documento digitalizado é enviado a um serviço de inteligência artificial on-line?',
        a: 'Não. O motor de reconhecimento é executado no seu navegador. Para os idiomas do site, os arquivos vêm do domínio do VellumPDF; para outro idioma, só o modelo dele é baixado de raw.githubusercontent.com, o repositório público do projeto Tesseract, após um aviso na tela. Esse download vai num único sentido: o documento não sai do seu dispositivo e nenhum serviço de inteligência artificial é chamado.',
      },
      {
        q: 'O modelo de reconhecimento é baixado a cada uso, e quanto ele pesa?',
        a: 'Cada idioma tem o seu próprio modelo. Para os idiomas do site, hospedados pelo VellumPDF: de 0,4 a 3 MB comprimidos conforme o idioma (cerca de 700 KB para o francês, quase 3 MB para o inglês); o cache habitual do navegador evita baixá-los de novo. Para os demais idiomas, entre 0,4 e 12 MB conforme o idioma, peso exibido antes de começar; depois de baixado, o modelo fica guardado no navegador e o segundo uso não baixa mais nada.',
      },
      {
        q: 'Como saber se o resultado é confiável, por exemplo em uma digitalização torta ou de má qualidade?',
        a: 'Uma porcentagem de confiança média é exibida junto com o resultado, calculada sobre o conjunto das palavras reconhecidas. Abaixo de 70 %, um aviso indica que o reconhecimento é incerto e que a digitalização talvez esteja inclinada ou seja de baixa qualidade — é o sinal para digitalizar de novo em vez de confiar no texto obtido.',
      },
      {
        q: 'O que acontece se eu depositar um PDF protegido por senha?',
        a: 'O reconhecimento é recusado imediatamente, com uma mensagem que explica que um PDF criptografado não pode passar por OCR. Primeiro é preciso remover a proteção do documento antes de depositá-lo aqui.',
      },
    ],
    hi: [
      {
        q: 'क्या VellumPDF का OCR PDF और फ़ोटो दोनों स्वीकार करता है?',
        a: 'हाँ, आप स्कैन की गई PDF या सीधे JPG या PNG फ़ॉर्मैट की इमेज छोड़ सकते हैं। दोनों मामलों में टूल एक खोजने योग्य PDF बनाता है जिसका टेक्स्ट चुना और कॉपी किया जा सकता है।',
      },
      {
        q: 'टेक्स्ट की पहचान किन भाषाओं में काम करती है?',
        a: 'सौ से ज़्यादा भाषाओं में। साइट की भाषाएँ शामिल हैं और VellumPDF खुद उन्हें परोसता है; बाकी (चेक, यूनानी, हिब्रू, फ़ारसी…) इसी “दस्तावेज़ की भाषा” सूची में चुनी जाती हैं, और उनका मॉडल पहली बार इस्तेमाल पर एक बार डाउनलोड होता है। “दूसरी भाषा” द्विभाषी दस्तावेज़ को संभालती है। सही भाषा चुनने से नतीजे की विश्वसनीयता साफ़ बढ़ती है।',
      },
      {
        q: 'क्या मेरा स्कैन किया दस्तावेज़ किसी ऑनलाइन आर्टिफ़िशियल इंटेलिजेंस सेवा को भेजा जाता है?',
        a: 'नहीं। पहचान का इंजन आपके ब्राउज़र में चलता है। साइट की भाषाओं के लिए उसकी फ़ाइलें VellumPDF के डोमेन से आती हैं; किसी दूसरी भाषा के लिए सिर्फ़ उसका मॉडल raw.githubusercontent.com से, यानी Tesseract प्रोजेक्ट के सार्वजनिक रिपॉज़िटरी से, स्क्रीन पर सूचना के बाद डाउनलोड होता है। यह डाउनलोड एक ही दिशा में जाता है: दस्तावेज़ आपका डिवाइस नहीं छोड़ता और किसी आर्टिफ़िशियल इंटेलिजेंस सेवा को नहीं बुलाया जाता।',
      },
      {
        q: 'क्या पहचान का मॉडल हर इस्तेमाल पर डाउनलोड होता है, और उसका वज़न कितना है?',
        a: 'हर भाषा का अपना मॉडल है। VellumPDF द्वारा परोसी जाने वाली साइट की भाषाओं के लिए: भाषा के अनुसार कंप्रेस होकर 0,4 से 3 MB (फ़्रेंच के लिए लगभग 700 KB, अंग्रेज़ी के लिए क़रीब 3 MB); ब्राउज़र की सामान्य कैश उन्हें दोबारा डाउनलोड होने से बचाती है। दूसरी भाषाओं के लिए भाषा के अनुसार 0,4 से 12 MB, जिसका वज़न शुरू करने से पहले दिखता है; एक बार डाउनलोड होने पर मॉडल ब्राउज़र में रहता है और दूसरी बार कुछ डाउनलोड नहीं होता।',
      },
      {
        q: 'कैसे जानें कि नतीजा भरोसेमंद है, जैसे टेढ़े या ख़राब स्कैन पर?',
        a: 'नतीजे के साथ पहचाने गए सारे शब्दों पर निकाला औसत विश्वास प्रतिशत दिखता है। 70 % से नीचे एक चेतावनी बताती है कि पहचान अनिश्चित है और स्कैन शायद तिरछा या कम गुणवत्ता का है — यह संकेत है कि मिले टेक्स्ट पर भरोसा करने के बजाय स्कैन दोबारा करें।',
      },
      {
        q: 'अगर मैं पासवर्ड से सुरक्षित PDF छोड़ूँ तो क्या होता है?',
        a: 'पहचान शुरू में ही मना हो जाती है, एक संदेश के साथ जो बताता है कि एन्क्रिप्टेड PDF पर OCR नहीं हो सकता। यहाँ छोड़ने से पहले दस्तावेज़ की सुरक्षा हटानी होगी।',
      },
      {
        q: 'क्या कई दस्तावेज़ों का OCR एक साथ हो सकता है?',
        a: 'नहीं, टूल एक बार में एक फ़ाइल संसाधित करता है — एक स्कैन की गई PDF या एक इमेज। कई दस्तावेज़ों के लिए क्रिया हर एक पर दोहरानी होगी।',
      },
    ],
    ar: [
      {
        q: 'هل يقبل OCR في VellumPDF ملفات PDF والصور الفوتوغرافية على حد سواء؟',
        a: 'نعم، يمكنك إفلات ملف PDF ممسوح ضوئيًا أو صورة مباشرة بصيغة JPG أو PNG. وفي الحالتين، تنتج الأداة ملف PDF قابلًا للبحث يمكن تحديد نصه ونسخه.',
      },
      {
        q: 'بأي لغات يعمل التعرّف على النص؟',
        a: 'أكثر من مئة لغة. فلغات الموقع مضمّنة ويقدّمها VellumPDF؛ أما الأخرى (التشيكية واليونانية والعبرية والفارسية…) فتُختار من القائمة نفسها «لغة المستند»، ويُنزَّل نموذجها مرة واحدة، عند أول استخدام. وتعالج «اللغة الثانية» مستندًا ثنائي اللغة. واختيار اللغة الصحيحة يحسّن موثوقية النتيجة بوضوح.',
      },
      {
        q: 'هل يُرسل مستندي الممسوح ضوئيًا إلى خدمة ذكاء اصطناعي عبر الإنترنت؟',
        a: 'لا. يعمل محرك التعرّف داخل متصفحك. فبالنسبة إلى لغات الموقع، تأتي ملفاته من نطاق VellumPDF؛ وبالنسبة إلى لغة أخرى، لا يُنزَّل سوى نموذجها من raw.githubusercontent.com، المستودع العام لمشروع Tesseract، بعد إعلان على الشاشة. ويسير هذا التنزيل في اتجاه واحد: فلا يغادر المستند جهازك ولا يُستدعى أي خدمة ذكاء اصطناعي.',
      },
      {
        q: 'هل يُنزَّل نموذج التعرّف عند كل استخدام، وكم يزن؟',
        a: 'لكل لغة نموذجها الخاص. فبالنسبة إلى لغات الموقع، التي يستضيفها VellumPDF: من 0.4 إلى 3 م.ب مضغوطة بحسب اللغة (نحو 700 ك.ب للفرنسية، ونحو 3 م.ب للإنجليزية)؛ وتجنّب ذاكرة التخزين المؤقت المعتادة في المتصفح إعادة تنزيلها. وبالنسبة إلى اللغات الأخرى، بين 0.4 و12 م.ب بحسب اللغة، ويُعرض الوزن قبل البدء؛ وبعد التنزيل، يحتفظ المتصفح بالنموذج ولا ينزّل الاستخدام الثاني أي شيء.',
      },
      {
        q: 'كيف أعرف هل النتيجة موثوقة، مثلًا في مسح ضوئي مائل أو رديء الجودة؟',
        a: 'تظهر نسبة ثقة متوسطة مع النتيجة، تُحسب على مجموع الكلمات المتعرَّف عليها. وتحت 70%، ينبّه تحذير إلى أن التعرّف غير مؤكد وأن المسح الضوئي ربما كان مائلًا أو منخفض الجودة — وهذه إشارة لإعادة المسح بدل الوثوق بالنص المحصَّل.',
      },
      {
        q: 'ماذا يحدث إذا أفلتّ ملف PDF محميًا بكلمة مرور؟',
        a: 'يُرفض التعرّف فورًا، برسالة تشرح أن ملف PDF المشفّر لا يمكن تطبيق OCR عليه. فيجب أولًا إزالة الحماية عن المستند قبل إفلاته هنا.',
      },
      {
        q: 'هل يمكن إجراء OCR على عدة مستندات دفعة واحدة؟',
        a: 'لا، تعالج الأداة ملفًا واحدًا في كل مرة — ملف PDF ممسوحًا ضوئيًا أو صورة. ولعدة مستندات، يجب إعادة العملية لكل منها.',
      },
    ],
    th: [
      {
        q: 'OCR ของ VellumPDF รับทั้ง PDF และรูปถ่ายหรือไม่',
        a: 'ใช่ วาง PDF ที่สแกนหรือรูปภาพรูปแบบ JPG หรือ PNG โดยตรงได้ ในทั้งสองกรณี เครื่องมือสร้าง PDF ที่ค้นหาได้ซึ่งเลือกและคัดลอกข้อความได้',
      },
      {
        q: 'การรู้จำข้อความทำงานกับภาษาใดบ้าง',
        a: 'กว่าร้อยภาษา ภาษาของเว็บไซต์รวมอยู่และ VellumPDF ให้บริการเอง ภาษาอื่น (เช็ก กรีก ฮีบรู เปอร์เซีย และอื่น ๆ) เลือกจากรายการเดียวกัน “ภาษาของเอกสาร” และโมเดลของภาษานั้นดาวน์โหลดหนึ่งครั้งเมื่อใช้ครั้งแรก “ภาษาที่สอง” ใช้กับเอกสารสองภาษา การเลือกภาษาที่ถูกต้องช่วยให้ผลลัพธ์น่าเชื่อถือขึ้นอย่างมาก',
      },
      {
        q: 'เอกสารที่สแกนของฉันถูกส่งไปยังบริการปัญญาประดิษฐ์ออนไลน์หรือไม่',
        a: 'ไม่ เครื่องมือรู้จำข้อความทำงานในเบราว์เซอร์ของคุณ สำหรับภาษาของเว็บไซต์ ไฟล์ของเครื่องมือมาจากโดเมนของ VellumPDF สำหรับภาษาอื่น มีเพียงโมเดลที่ถูกดาวน์โหลดจาก raw.githubusercontent.com ซึ่งเป็นคลังสาธารณะของโครงการ Tesseract หลังมีประกาศบนหน้าจอ การดาวน์โหลดนี้ไปทางเดียว เอกสารไม่ออกจากอุปกรณ์ของคุณ และไม่มีการเรียกบริการปัญญาประดิษฐ์ใด',
      },
      {
        q: 'โมเดลรู้จำข้อความถูกดาวน์โหลดทุกครั้งที่ใช้หรือไม่ และมีน้ำหนักเท่าใด',
        a: 'แต่ละภาษามีโมเดลของตัวเอง สำหรับภาษาของเว็บไซต์ที่ VellumPDF โฮสต์ไว้ ตั้งแต่ 0.4 ถึง 3 MB แบบบีบอัดตามภาษา (ประมาณ 700 KB สำหรับฝรั่งเศส เกือบ 3 MB สำหรับอังกฤษ) แคชปกติของเบราว์เซอร์ช่วยไม่ให้ต้องดาวน์โหลดซ้ำ สำหรับภาษาอื่น ระหว่าง 0.4 ถึง 12 MB ตามภาษา โดยแสดงน้ำหนักก่อนเริ่ม เมื่อดาวน์โหลดแล้ว เบราว์เซอร์เก็บโมเดลไว้ และการใช้ครั้งที่สองไม่ดาวน์โหลดอะไรอีก',
      },
      {
        q: 'จะรู้ได้อย่างไรว่าผลลัพธ์เชื่อถือได้ เช่น กับภาพสแกนที่เอียงหรือคุณภาพไม่ดี',
        a: 'เปอร์เซ็นต์ความมั่นใจเฉลี่ยแสดงพร้อมผลลัพธ์ คำนวณจากทุกคำที่รู้จำได้ หากต่ำกว่า 70% จะมีคำเตือนว่าการรู้จำไม่แน่นอนและภาพสแกนอาจเอียงหรือคุณภาพต่ำ ซึ่งเป็นสัญญาณให้สแกนใหม่ แทนที่จะเชื่อข้อความที่ได้',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากฉันวาง PDF ที่ป้องกันด้วยรหัสผ่าน',
        a: 'การรู้จำข้อความถูกปฏิเสธทันที พร้อมข้อความอธิบายว่า PDF ที่เข้ารหัสทำ OCR ไม่ได้ ต้องลบการป้องกันของเอกสารก่อนวางที่นี่',
      },
      {
        q: 'ทำ OCR หลายเอกสารในครั้งเดียวได้หรือไม่',
        a: 'ไม่ เครื่องมือประมวลผลทีละไฟล์ ได้แก่ PDF ที่สแกนหรือรูปภาพ หากมีหลายเอกสาร ต้องทำซ้ำสำหรับแต่ละฉบับ',
      },
    ],
    ja: [
      {
        q: 'VellumPDFのOCRは、PDFと写真の両方に対応していますか？',
        a: 'はい。スキャンしたPDF、またはJPGやPNG形式の画像を、そのままドロップできます。どちらの場合も、ツールは、テキストを選択してコピーできる、検索可能なPDFを作ります。',
      },
      {
        q: '文字認識は、どの言語で使えますか？',
        a: '100を超える言語です。サイトの言語は含まれており、VellumPDFが提供します。ほかの言語（チェコ語、ギリシャ語、ヘブライ語、ペルシア語など）は、同じ「ドキュメントの言語」の一覧から選び、そのモデルは、初回の使用時に1回だけダウンロードされます。「第2言語」は、2か国語のドキュメントを扱います。正しい言語を選ぶと、結果の信頼性が大きく上がります。',
      },
      {
        q: 'スキャンしたドキュメントは、オンラインの人工知能サービスに送られますか？',
        a: 'いいえ。認識エンジンは、お使いのブラウザー内で動きます。サイトの言語については、ファイルはVellumPDFのドメインから届きます。ほかの言語では、そのモデルだけが、画面に通知が出たあとで、Tesseractプロジェクトの公開リポジトリであるraw.githubusercontent.comからダウンロードされます。このダウンロードは一方向です。ドキュメントがデバイスの外に出ることはなく、人工知能のサービスが呼び出されることもありません。',
      },
      {
        q: '認識モデルは、使うたびにダウンロードされますか？ サイズはどのくらいですか？',
        a: '言語ごとに、専用のモデルがあります。VellumPDFがホスティングするサイトの言語は、言語により圧縮時に0.4〜3 MBです（フランス語で約700 KB、英語で約3 MB）。ブラウザーの通常のキャッシュにより、再ダウンロードは避けられます。ほかの言語は、言語により0.4〜12 MBで、開始する前にサイズが表示されます。ダウンロードしたモデルは、ブラウザーに保管され、2回目以降は、何もダウンロードされません。',
      },
      {
        q: 'たとえば傾いた、または画質の悪いスキャンで、結果が信頼できるかどうかは、どうやってわかりますか？',
        a: '認識されたすべての単語をもとに計算した、平均の信頼度のパーセンテージが、結果と一緒に表示されます。70％を下回ると、認識が不確かで、スキャンが傾いているか、画質が低い可能性があるという警告が出ます。得られたテキストを信用するのではなく、スキャンし直すべき合図です。',
      },
      {
        q: 'パスワードで保護されたPDFをドロップすると、どうなりますか？',
        a: '認識はすぐに拒否され、暗号化されたPDFにはOCRを実行できないことを説明するメッセージが表示されます。先に、ドキュメントの保護を外してから、ここにドロップする必要があります。',
      },
    ],
    uk: [
      {
        q: 'Чи OCR VellumPDF приймає і PDF, і фото?',
        a: 'Так, можна перетягнути відсканований PDF або безпосередньо зображення у форматі JPG чи PNG. В обох випадках інструмент створює PDF, придатний для пошуку, текст якого можна виділяти й копіювати.',
      },
      {
        q: 'Якими мовами працює розпізнавання тексту?',
        a: 'Понад сотнею мов. Мови сайту включено й обслуговуються VellumPDF; інші (чеська, грецька, іврит, перська…) обираються в тому самому списку «Мова документа», а їхня модель завантажується один раз, під час першого використання. «Друга мова» обробляє двомовний документ. Вибір правильної мови помітно підвищує надійність результату.',
      },
      {
        q: 'Чи мій відсканований документ надсилається до онлайн-сервісу штучного інтелекту?',
        a: 'Ні. Рушій розпізнавання виконується у Вашому браузері. Для мов сайту його файли надходять з домену VellumPDF; для іншої мови завантажується лише її модель із raw.githubusercontent.com, публічного репозиторію проєкту Tesseract, після повідомлення на екрані. Це завантаження відбувається лише в один бік: документ не залишає Вашого пристрою, і жоден сервіс штучного інтелекту не викликається.',
      },
      {
        q: 'Чи модель розпізнавання завантажується під час кожного використання і яку вагу це становить?',
        a: 'Кожна мова має власну модель. Для мов сайту, розміщених VellumPDF: від 0,4 до 3 МБ у стиснутому вигляді залежно від мови (близько 700 КБ для французької, майже 3 МБ для англійської); звичайний кеш браузера уникає повторного завантаження. Для інших мов від 0,4 до 12 МБ залежно від мови, вага показується перед запуском; після завантаження модель зберігається браузером, і друге використання вже нічого не завантажує.',
      },
      {
        q: 'Як дізнатися, чи результат надійний, наприклад, на кривому чи низькоякісному скані?',
        a: 'Разом з результатом показується відсоток середньої впевненості, обчислений за всіма розпізнаними словами. Нижче 70 % попередження вказує, що розпізнавання непевне, а скан, можливо, нахилений чи низької якості: це сигнал перескантувати, а не довіряти отриманому тексту.',
      },
      {
        q: 'Що буде, якщо я перетягну PDF, захищений паролем?',
        a: 'Розпізнавання відхиляють одразу, із повідомленням, що зашифрований PDF не можна обробити OCR. Спершу треба зняти захист із документа, перш ніж перетягувати його сюди.',
      },
      {
        q: 'Чи можна виконати OCR кількох документів за один раз?',
        a: 'Ні, інструмент обробляє один файл за раз: відсканований PDF чи зображення. Для кількох документів операцію треба повторити для кожного з них.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF의 OCR은 PDF와 사진을 모두 지원하나요?',
        a: '네, 스캔한 PDF를 올리거나 JPG 또는 PNG 형식의 이미지를 바로 올릴 수 있습니다. 두 경우 모두 도구가 텍스트를 선택하고 복사할 수 있는 검색 가능한 PDF를 만듭니다.',
      },
      {
        q: '텍스트 인식은 어떤 언어를 지원하나요?',
        a: '100개가 넘는 언어를 지원합니다. 사이트가 지원하는 언어는 포함되어 있으며 VellumPDF가 직접 제공합니다. 나머지(체코어, 그리스어, 히브리어, 페르시아어 등)는 같은 「문서 언어」 목록에서 선택하며, 해당 모델은 처음 사용할 때 한 번 내려받습니다. 「두 번째 언어」는 이중 언어 문서를 처리합니다. 올바른 언어를 선택하면 결과의 신뢰도가 크게 높아집니다.',
      },
      {
        q: '스캔한 문서가 온라인 인공지능 서비스로 전송되나요?',
        a: '아니요. 인식 엔진은 사용자의 브라우저에서 실행됩니다. 사이트가 지원하는 언어의 파일은 VellumPDF의 도메인에서 오고, 다른 언어는 화면에 안내가 표시된 뒤 Tesseract 프로젝트의 공개 저장소인 raw.githubusercontent.com에서 해당 모델만 내려받습니다. 이 내려받기는 한 방향으로만 이루어집니다. 문서는 기기 밖으로 나가지 않으며 어떤 인공지능 서비스도 호출되지 않습니다.',
      },
      {
        q: '인식 모델은 사용할 때마다 내려받나요? 용량은 얼마나 되나요?',
        a: '언어마다 고유한 모델이 있습니다. VellumPDF가 호스팅하는 사이트 지원 언어는 언어에 따라 압축 상태로 0.4~3 MB입니다(프랑스어는 약 700 KB, 영어는 거의 3 MB). 브라우저의 일반 캐시가 다시 내려받는 일을 막아 줍니다. 그 밖의 언어는 언어에 따라 0.4~12 MB이며 시작하기 전에 용량이 표시됩니다. 한 번 내려받은 모델은 브라우저에 보관되므로 두 번째 사용부터는 아무것도 내려받지 않습니다.',
      },
      {
        q: '비뚤어졌거나 화질이 나쁜 스캔본에서 결과를 믿을 수 있는지 어떻게 알 수 있나요?',
        a: '결과와 함께 인식된 모든 단어에서 계산한 평균 신뢰도(%)가 표시됩니다. 70 % 미만이면 인식이 불확실하며 스캔본이 기울어졌거나 화질이 낮을 수 있다는 경고가 나타납니다. 얻은 텍스트를 믿는 대신 다시 스캔하라는 신호입니다.',
      },
      {
        q: '비밀번호로 보호된 PDF를 올리면 어떻게 되나요?',
        a: '인식이 즉시 거부되며, 암호화된 PDF는 OCR을 실행할 수 없다는 메시지가 나타납니다. 이곳에 올리기 전에 먼저 문서의 보호를 해제해야 합니다.',
      },
    ],
    ru: [
      {
        q: 'Принимает ли OCR VellumPDF и PDF, и фотографии?',
        a: 'Да, можно загрузить отсканированный PDF или сразу изображение в формате JPG или PNG. В обоих случаях инструмент создаёт PDF с поиском, текст в котором можно выделять и копировать.',
      },
      {
        q: 'На каких языках работает распознавание текста?',
        a: 'Более чем на ста языках. Языки сайта включены и отдаются самим VellumPDF; остальные (чешский, греческий, иврит, персидский…) выбираются в том же списке «Язык документа», а их модель загружается один раз, при первом использовании. «Второй язык» обрабатывает двуязычный документ. Выбор правильного языка заметно повышает надёжность результата.',
      },
      {
        q: 'Отправляется ли мой отсканированный документ в онлайн-службу искусственного интеллекта?',
        a: 'Нет. Движок распознавания работает в вашем браузере. Для языков сайта его файлы берутся с домена VellumPDF; для другого языка с raw.githubusercontent.com, публичного репозитория проекта Tesseract, загружается только его модель — после объявления на экране. Эта загрузка идёт только в одну сторону: документ не покидает ваше устройство, и никакая служба искусственного интеллекта не вызывается.',
      },
      {
        q: 'Загружается ли модель распознавания при каждом использовании и сколько она весит?',
        a: 'У каждого языка своя модель. Для языков сайта, которые размещены у VellumPDF: от 0,4 до 3 МБ в сжатом виде в зависимости от языка (около 700 КБ для французского, почти 3 МБ для английского); обычный кэш браузера избавляет от повторной загрузки. Для остальных языков — от 0,4 до 12 МБ в зависимости от языка, размер показывается перед запуском; после загрузки модель хранится браузером, и при втором использовании ничего больше не загружается.',
      },
      {
        q: 'Как понять, надёжен ли результат, например на скане, наклонном или плохого качества?',
        a: 'Вместе с результатом показывается средний процент достоверности, вычисленный по всем распознанным словам. Ниже 70 % предупреждение сообщает, что распознавание ненадёжно, а скан, возможно, наклонён или низкого качества — это сигнал переделать сканирование, а не доверять полученному тексту.',
      },
      {
        q: 'Что будет, если загрузить PDF, защищённый паролем?',
        a: 'Распознавание сразу отклоняется с сообщением о том, что зашифрованный PDF нельзя распознать. Сначала нужно снять защиту с документа, а затем загрузить его сюда.',
      },
      {
        q: 'Можно ли выполнить OCR для нескольких документов за один раз?',
        a: 'Нет, инструмент обрабатывает один файл за раз — отсканированный PDF или изображение. Для нескольких документов операцию нужно повторить для каждого из них.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 的 OCR 既接受 PDF，也接受照片吗？',
        a: '是的，您可以放入扫描的 PDF，或者直接放入 JPG 或 PNG 格式的图片。无论哪种情况，工具都会生成可搜索的 PDF，其中的文字可以选中和复制。',
      },
      {
        q: '文字识别支持哪些语言？',
        a: '一百多种语言。本站提供的语言已包含在内，由 VellumPDF 提供；其他语言（捷克语、希腊语、希伯来语、波斯语……）可以在同一个“文档语言”列表中选择，其模型在首次使用时下载一次。“第二语言”用于处理双语文档。选对语言，能显著提高结果的可靠性。',
      },
      {
        q: '我扫描的文档会被发送到在线人工智能服务吗？',
        a: '不会。识别引擎在您的浏览器中运行。对于本站提供的语言，其文件来自 VellumPDF 的域名；对于其他语言，只有它的模型，在屏幕上给出提示之后，才会从 Tesseract 项目的公共仓库 raw.githubusercontent.com 下载。这次下载只有一个方向：文档不会离开您的设备，也不会调用任何人工智能服务。',
      },
      {
        q: '识别模型是每次使用时都要下载吗？它有多大？',
        a: '每种语言都有自己的模型。对于由 VellumPDF 托管的本站语言：压缩后为 0.4 到 3 MB，视语言而定（法语约 700 KB，英语近 3 MB）；浏览器常规的缓存，可以避免重复下载。对于其他语言，在 0.4 到 12 MB 之间，视语言而定，大小会在开始之前显示；模型下载之后，浏览器会保留它，第二次使用时就不再下载任何内容。',
      },
      {
        q: '如何判断结果是否可靠，例如对于歪斜或质量较差的扫描件？',
        a: '结果旁会显示一个平均置信度百分比，根据所有被识别的词计算得出。低于 70% 时，会有警告提示识别结果不确定，扫描件可能有倾斜或质量较低——这就是该重新扫描的信号，而不是去相信所得到的文字。',
      },
      {
        q: '如果我放入一个受密码保护的 PDF，会怎样？',
        a: '识别会被直接拒绝，并给出一条消息，说明已加密的 PDF 无法进行 OCR。需要先移除文档的保护，再放到这里。',
      },
      {
        q: '可以一次对多个文档进行 OCR 吗？',
        a: '不可以，工具一次只处理一个文件——一个扫描的 PDF 或一张图片。对于多个文档，需要对每一个重新操作一次。',
      },
    ],
    pl: [
      {
        q: 'Czy OCR VellumPDF akceptuje zarówno pliki PDF, jak i zdjęcia?',
        a: 'Tak, możesz umieścić zeskanowany plik PDF albo bezpośrednio obraz w formacie JPG lub PNG. W obu przypadkach narzędzie tworzy przeszukiwalny plik PDF, którego tekst można zaznaczyć i skopiować.',
      },
      {
        q: 'W jakich językach działa rozpoznawanie tekstu?',
        a: 'W ponad stu językach. Języki serwisu są dołączone i obsługiwane przez VellumPDF; pozostałe (czeski, grecki, hebrajski, perski…) wybiera się z tej samej listy „Język dokumentu”, a ich model jest pobierany raz, przy pierwszym użyciu. „Drugi język” obsługuje dokument dwujęzyczny. Wybór właściwego języka znacznie poprawia wiarygodność wyniku.',
      },
      {
        q: 'Czy mój zeskanowany dokument jest wysyłany do internetowej usługi sztucznej inteligencji?',
        a: 'Nie. Silnik rozpoznawania działa w Twojej przeglądarce. Dla języków serwisu pliki pochodzą z domeny VellumPDF; dla innego języka pobierany jest tylko jego model z raw.githubusercontent.com, publicznego repozytorium projektu Tesseract, po ostrzeżeniu na ekranie. To pobieranie jest jednokierunkowe: dokument nie opuszcza Twojego urządzenia i żadna usługa sztucznej inteligencji nie jest wywoływana.',
      },
      {
        q: 'Czy model rozpoznawania jest pobierany przy każdym użyciu i ile waży?',
        a: 'Każdy język ma swój własny model. Dla języków serwisu, hostowanych przez VellumPDF: od 0,4 do 3 MB po kompresji, zależnie od języka (około 700 KB dla francuskiego, niemal 3 MB dla angielskiego); zwykły cache przeglądarki pozwala uniknąć ponownego pobierania. Dla pozostałych języków od 0,4 do 12 MB zależnie od języka, waga wyświetlana przed rozpoczęciem; po pobraniu model zostaje zapisany w przeglądarce, a drugie użycie już niczego nie pobiera.',
      },
      {
        q: 'Jak sprawdzić, czy wynik jest wiarygodny, na przykład przy przekrzywionym lub słabej jakości skanie?',
        a: 'Wyświetlana jest średnia wartość procentowa pewności wraz z wynikiem, obliczona na podstawie wszystkich rozpoznanych słów. Poniżej 70% pojawia się ostrzeżenie, że rozpoznanie jest niepewne i że skan może być przekrzywiony albo niskiej jakości — to sygnał, by zeskanować ponownie zamiast ufać uzyskanemu tekstowi.',
      },
      {
        q: 'Co się dzieje, jeśli umieszczę plik PDF zabezpieczony hasłem?',
        a: 'Rozpoznawanie jest natychmiast odrzucane, z komunikatem wyjaśniającym, że zaszyfrowany plik PDF nie może przejść przez OCR. Najpierw trzeba usunąć zabezpieczenie dokumentu, zanim się go tu umieści.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF’in OCR’ı hem PDF’leri hem de fotoğrafları kabul eder mi?',
        a: 'Evet, taranmış bir PDF veya doğrudan JPG ya da PNG biçiminde bir görsel bırakabilirsiniz. Her iki durumda da araç, metni seçilebilir ve kopyalanabilir aranabilir bir PDF üretir.',
      },
      {
        q: 'Metin tanıma hangi dillerde çalışır?',
        a: 'Yüzden fazla dil. Sitenin dilleri dahildir ve VellumPDF tarafından sunulur; diğerleri (Çekçe, Yunanca, İbranice, Farsça…) aynı «Belge dili» listesinden seçilir ve modelleri ilk kullanımda bir kez indirilir. «İkinci dil», iki dilli bir belgeyi işler. Doğru dili seçmek, sonucun güvenilirliğini büyük ölçüde artırır.',
      },
      {
        q: 'Taranmış belgem çevrimiçi bir yapay zeka hizmetine mi gönderiliyor?',
        a: 'Hayır. Tanıma motoru tarayıcınızda çalışır. Sitenin dilleri için dosyaları VellumPDF alan adından gelir; başka bir dil için, yalnızca modeli, ekranda bir duyurudan sonra Tesseract projesinin genel deposu olan raw.githubusercontent.com’dan indirilir. Bu indirme tek yönlüdür: belge cihazınızdan çıkmaz ve hiçbir yapay zeka hizmeti çağrılmaz.',
      },
      {
        q: 'Tanıma modeli her kullanımda mı indiriliyor, ve bu ne kadar bir ağırlık temsil ediyor?',
        a: 'Her dilin kendi modeli vardır. VellumPDF tarafından barındırılan sitenin dilleri için: dile göre sıkıştırılmış 0,4 ile 3 MB arası (Fransızca için yaklaşık 700 KB, İngilizce için neredeyse 3 MB); tarayıcının olağan önbelleği bunları yeniden indirmeyi önler. Diğer diller için, dile göre 0,4 ile 12 MB arası, başlamadan önce gösterilen bir ağırlık; indirildikten sonra, model tarayıcıda saklanır ve ikinci kullanım hiçbir şey indirmez.',
      },
      {
        q: 'Örneğin eğik veya düşük kaliteli bir taramada, sonucun güvenilir olduğu nasıl anlaşılır?',
        a: 'Tanınan tüm kelimeler üzerinden hesaplanan ortalama bir güven yüzdesi, sonuçla birlikte gösterilir. %70’in altında, tanımanın belirsiz olduğunu ve taramanın belki eğik veya düşük kaliteli olduğunu belirten bir uyarı çıkar — bu, elde edilen metne güvenmek yerine taramayı yeniden yapmanın sinyalidir.',
      },
      {
        q: 'Parola korumalı bir PDF bırakırsam ne olur?',
        a: 'Tanıma hemen reddedilir, şifrelenmiş bir PDF’in OCR’dan geçirilemeyeceğini açıklayan bir mesajla birlikte. Buraya bırakmadan önce belgenin korumasını kaldırmanız gerekir.',
      },
    ],
    id: [
      {
        q: 'Apakah OCR VellumPDF menerima PDF maupun foto?',
        a: 'Ya, Anda dapat mengunggah PDF hasil pindai atau langsung gambar berformat JPG atau PNG. Dalam kedua kasus, alat ini menghasilkan PDF yang dapat dicari, yang teksnya dapat dipilih dan disalin.',
      },
      {
        q: 'Dalam bahasa apa saja pengenalan teks berfungsi?',
        a: 'Lebih dari seratus bahasa. Bahasa-bahasa situs ini termasuk dan dilayani oleh VellumPDF; bahasa lainnya (Ceko, Yunani, Ibrani, Persia…) dipilih dari daftar «Bahasa dokumen» yang sama, dan modelnya diunduh sekali, saat pertama kali digunakan. «Bahasa kedua» menangani dokumen dwibahasa. Memilih bahasa yang tepat meningkatkan keandalan hasil secara signifikan.',
      },
      {
        q: 'Apakah dokumen hasil pindai saya dikirim ke layanan kecerdasan buatan daring?',
        a: 'Tidak. Mesin pengenalan berjalan di peramban Anda. Untuk bahasa-bahasa situs ini, berkasnya berasal dari domain VellumPDF; untuk bahasa lain, hanya modelnya yang diunduh dari raw.githubusercontent.com, repositori publik proyek Tesseract, setelah ada pemberitahuan di layar. Unduhan ini hanya satu arah: dokumen tidak meninggalkan perangkat Anda dan tidak ada layanan kecerdasan buatan yang dipanggil.',
      },
      {
        q: 'Apakah model pengenalan diunduh setiap kali digunakan, dan berapa ukurannya?',
        a: 'Setiap bahasa memiliki modelnya sendiri. Untuk bahasa-bahasa situs ini, dihosting oleh VellumPDF: 0,4 hingga 3 MB terkompresi tergantung bahasanya (sekitar 700 KB untuk bahasa Prancis, hampir 3 MB untuk bahasa Inggris); tembolok peramban biasa menghindari pengunduhan ulang. Untuk bahasa lain, antara 0,4 dan 12 MB tergantung bahasa, ukurannya ditampilkan sebelum dimulai; setelah diunduh, model disimpan oleh peramban dan penggunaan kedua tidak mengunduh apa pun lagi.',
      },
      {
        q: 'Bagaimana cara mengetahui apakah hasilnya dapat diandalkan, misalnya pada pindaian yang miring atau berkualitas buruk?',
        a: 'Persentase keyakinan rata-rata ditampilkan bersama hasil, dihitung dari seluruh kata yang dikenali. Di bawah 70 %, sebuah peringatan menandakan bahwa pengenalan tidak pasti dan pindaian mungkin miring atau berkualitas rendah — inilah sinyal untuk memindai ulang alih-alih memercayai teks yang diperoleh.',
      },
      {
        q: 'Apa yang terjadi jika saya mengunggah PDF yang dilindungi kata sandi?',
        a: 'Pengenalan langsung ditolak, dengan pesan yang menjelaskan bahwa PDF terenkripsi tidak dapat di-OCR. Anda perlu menghapus perlindungan dokumen terlebih dahulu sebelum mengunggahnya di sini.',
      },
      {
        q: 'Bisakah OCR dilakukan pada beberapa dokumen sekaligus?',
        a: 'Tidak, alat ini memproses satu berkas pada satu waktu — PDF hasil pindai atau gambar. Untuk beberapa dokumen, ulangi operasi untuk masing-masing.',
      },
    ],
    nl: [
      {
        q: 'Accepteert de OCR van VellumPDF zowel PDF’s als foto’s?',
        a: 'Ja, u kunt een gescande PDF of rechtstreeks een afbeelding in JPG- of PNG-formaat plaatsen. In beide gevallen levert de tool een doorzoekbare PDF op waarvan de tekst kan worden geselecteerd en gekopieerd.',
      },
      {
        q: 'In welke talen werkt de tekstherkenning?',
        a: 'In meer dan honderd talen. De talen van de site zijn inbegrepen en worden door VellumPDF geleverd; de overige talen (Tsjechisch, Grieks, Hebreeuws, Perzisch…) worden gekozen uit dezelfde lijst “Documenttaal”, en het bijbehorende model wordt bij het eerste gebruik eenmalig gedownload. “Tweede taal” behandelt een tweetalig document. De juiste taal kiezen verbetert de betrouwbaarheid van het resultaat aanzienlijk.',
      },
      {
        q: 'Wordt mijn gescand document naar een online AI-dienst verzonden?',
        a: 'Nee. De herkenningsmotor draait in uw browser. Voor de talen van de site komen de bestanden van het domein van VellumPDF; voor een andere taal wordt alleen het bijbehorende model gedownload van raw.githubusercontent.com, de openbare repository van het Tesseract-project, na een melding op het scherm. Deze download gaat maar één kant op: het document verlaat uw apparaat niet en er wordt geen enkele AI-dienst aangeroepen.',
      },
      {
        q: 'Wordt het herkenningsmodel bij elk gebruik gedownload, en hoe groot is het?',
        a: 'Elke taal heeft zijn eigen model. Voor de talen van de site, gehost door VellumPDF: 0,4 tot 3 MB gecomprimeerd, afhankelijk van de taal (ongeveer 700 kB voor het Frans, bijna 3 MB voor het Engels); de gebruikelijke browsercache voorkomt dat ze opnieuw worden gedownload. Voor de overige talen tussen 0,4 en 12 MB naargelang de taal, met de bestandsgrootte getoond vóór het starten; na het downloaden blijft het model in de browser bewaard en wordt er bij het tweede gebruik niets meer gedownload.',
      },
      {
        q: 'Hoe weet u of het resultaat betrouwbaar is, bijvoorbeeld bij een scheve of slechte scan?',
        a: 'Een gemiddeld betrouwbaarheidspercentage wordt samen met het resultaat getoond, berekend over alle herkende woorden. Onder 70% geeft een melding aan dat de herkenning onzeker is en dat de scan mogelijk scheef of van lage kwaliteit is — dat is het signaal om opnieuw te scannen in plaats van op de verkregen tekst te vertrouwen.',
      },
      {
        q: 'Wat gebeurt er als ik een met wachtwoord beveiligde PDF plaats?',
        a: 'De herkenning wordt meteen geweigerd, met een bericht dat uitlegt dat een versleutelde PDF niet door OCR kan gaan. U moet eerst de beveiliging van het document verwijderen voordat u het hier plaatst.',
      },
    ],
    vi: [
      {
        q: 'OCR của VellumPDF có nhận cả PDF lẫn ảnh chụp không?',
        a: 'Có, bạn có thể thả vào một PDF đã quét hoặc trực tiếp một ảnh định dạng JPG hay PNG. Trong cả hai trường hợp, công cụ tạo ra một PDF có thể tìm kiếm, với phần văn bản có thể chọn và sao chép.',
      },
      {
        q: 'Tính năng nhận dạng văn bản hoạt động với những ngôn ngữ nào?',
        a: 'Hơn một trăm ngôn ngữ. Các ngôn ngữ của trang được tích hợp sẵn và do VellumPDF cung cấp; các ngôn ngữ khác (Séc, Hy Lạp, Do Thái, Ba Tư…) được chọn trong cùng danh sách « Ngôn ngữ tài liệu », và mô hình của chúng được tải về một lần, ở lần dùng đầu tiên. « Ngôn ngữ thứ hai » xử lý một tài liệu song ngữ. Chọn đúng ngôn ngữ giúp cải thiện rõ rệt độ tin cậy của kết quả.',
      },
      {
        q: 'Tài liệu đã quét của tôi có được gửi đến một dịch vụ trí tuệ nhân tạo trực tuyến không?',
        a: 'Không. Công cụ nhận dạng chạy ngay trên trình duyệt của bạn. Với các ngôn ngữ của trang, các tệp của chúng đến từ chính tên miền của VellumPDF; với một ngôn ngữ khác, chỉ mô hình của ngôn ngữ đó được tải về từ raw.githubusercontent.com, kho lưu trữ công khai của dự án Tesseract, sau một thông báo trên màn hình. Lượt tải này chỉ theo một chiều: tài liệu không bao giờ rời khỏi thiết bị của bạn và không có dịch vụ trí tuệ nhân tạo nào được gọi tới.',
      },
      {
        q: 'Mô hình nhận dạng có được tải lại mỗi lần sử dụng không, và dung lượng của nó là bao nhiêu?',
        a: 'Mỗi ngôn ngữ có mô hình riêng. Với các ngôn ngữ của trang, do VellumPDF lưu trữ: từ 0,4 đến 3 MB đã nén tùy ngôn ngữ (khoảng 700 KB cho tiếng Pháp, gần 3 MB cho tiếng Anh); bộ nhớ đệm thông thường của trình duyệt giúp tránh tải lại. Với các ngôn ngữ khác, từ 0,4 đến 12 MB tùy ngôn ngữ, dung lượng được hiển thị trước khi bắt đầu; một khi đã tải về, mô hình được trình duyệt lưu giữ và lần dùng thứ hai sẽ không tải gì thêm.',
      },
      {
        q: 'Làm sao biết được kết quả có đáng tin không, chẳng hạn với một bản quét bị lệch hoặc chất lượng kém?',
        a: 'Một tỷ lệ phần trăm độ tin cậy trung bình được hiển thị cùng kết quả, tính trên toàn bộ các từ đã nhận dạng được. Dưới 70%, một cảnh báo cho biết việc nhận dạng không chắc chắn và bản quét có thể bị lệch hoặc chất lượng thấp — đó là tín hiệu để quét lại thay vì tin tưởng vào văn bản thu được.',
      },
      {
        q: 'Điều gì xảy ra nếu tôi thả vào một PDF được bảo vệ bằng mật khẩu?',
        a: 'Việc nhận dạng bị từ chối ngay lập tức, kèm thông báo giải thích rằng một PDF đã mã hóa không thể xử lý OCR. Bạn cần gỡ bảo vệ của tài liệu trước khi thả nó vào đây.',
      },
    ],
  },
  'pdf-vers-texte': {
    fr: [
      {
        q: 'Comment se présente le texte extrait d’un PDF ?',
        a: 'Le texte est restitué dans un fichier .txt, organisé page par page, réutilisable dans un traitement de texte ou tout autre outil. C’est le texte réellement présent dans le fichier qui est récupéré, sans mise en forme.',
      },
      {
        q: 'L’outil fonctionne-t-il sur un PDF scanné ?',
        a: 'Non, l’extraction repose uniquement sur le texte déjà présent dans le fichier PDF, pas sur une reconnaissance d’image. Si le document est un scan sans texte sous-jacent, aucun texte n’en ressortira : passez-le d’abord par l’outil OCR de VellumPDF.',
      },
      {
        q: 'Ce service est-il gratuit et le document est-il envoyé en ligne ?',
        a: 'Oui, l’outil est gratuit et sans limite d’usage. L’extraction se déroule entièrement dans votre navigateur, sans envoi du PDF à un serveur.',
      },
          {
        q: 'Le texte extrait garde-t-il la mise en page ?',
        a: 'Non, et c’est le propre du format : vous récupérez le texte, pas la mise en page. Les colonnes se déroulent l’une après l’autre, les tableaux perdent leur grille. Si la structure compte, l’export en Markdown conserve au moins les titres ; si c’est la mise en page qui compte, c’est l’export vers Word qu’il faut.',
      },
      {
        q: 'Dans quel ordre le texte sort-il d’une page à deux colonnes ?',
        a: 'Dans l’ordre où il est déclaré dans le fichier, qui suit en général la lecture naturelle mais pas toujours. Sur une brochure ou un journal, il arrive qu’un encadré s’intercale au milieu d’un paragraphe. Une relecture rapide suffit à le repérer.',
      },
      {
        q: 'Pourquoi l’extraction ne rend-elle rien sur certains fichiers ?',
        a: 'Parce que le document n’a pas de couche de texte : c’est une image de page, typiquement un scan ou une photo. Il n’y a alors rien à extraire, littéralement. Passez d’abord le fichier à la reconnaissance de caractères, qui ajoute cette couche, puis relancez l’extraction.',
      },
    ],
    de: [
      {
        q: 'Wie sieht der aus einem PDF extrahierte Text aus?',
        a: 'Der Text wird als .txt-Datei ausgegeben, Seite für Seite gegliedert, zur Weiterverwendung in einer Textverarbeitung oder einem anderen Werkzeug. Es wird der tatsächlich in der Datei vorhandene Text übernommen, ohne Formatierung.',
      },
      {
        q: 'Funktioniert das Werkzeug bei einem gescannten PDF?',
        a: 'Nein, die Extraktion stützt sich ausschliesslich auf den bereits im PDF vorhandenen Text, nicht auf eine Bilderkennung. Handelt es sich um einen Scan ohne hinterlegten Text, wird kein Text geliefert: Führen Sie das Dokument zuerst durch die OCR von VellumPDF.',
      },
      {
        q: 'Ist dieser Dienst kostenlos und wird das Dokument online versendet?',
        a: 'Ja, das Werkzeug ist kostenlos und ohne Nutzungsbegrenzung. Die Extraktion läuft vollständig in Ihrem Browser, ohne das PDF an einen Server zu senden.',
      },
          {
        q: 'Behält der extrahierte Text das Layout?',
        a: 'Nein, und das liegt am Format: Sie erhalten den Text, nicht das Layout. Spalten laufen nacheinander ab, Tabellen verlieren ihr Raster. Zählt die Struktur, bewahrt der Markdown-Export wenigstens die Überschriften; zählt das Layout, führt der Weg über den Word-Export.',
      },
      {
        q: 'In welcher Reihenfolge kommt der Text einer zweispaltigen Seite heraus?',
        a: 'In der Reihenfolge, in der er in der Datei deklariert ist, die meist der natürlichen Lesefolge entspricht, aber nicht immer. Bei einer Broschüre oder Zeitung schiebt sich mitunter ein Kasten mitten in einen Absatz. Ein kurzes Gegenlesen genügt, um das zu bemerken.',
      },
      {
        q: 'Warum liefert die Extraktion bei manchen Dateien nichts?',
        a: 'Weil das Dokument keine Textebene hat: Es ist ein Seitenbild, typischerweise ein Scan oder ein Foto. Dann gibt es buchstäblich nichts zu extrahieren. Lassen Sie die Datei zuerst durch die Texterkennung laufen, die diese Ebene ergänzt, und starten Sie die Extraktion erneut.',
      },
    ],
    it: [
      {
        q: 'Come si presenta il testo estratto da un PDF?',
        a: 'Il testo viene restituito in un file .txt, organizzato pagina per pagina, riutilizzabile in un programma di scrittura o in un altro strumento. Viene recuperato il testo realmente presente nel file, senza formattazione.',
      },
      {
        q: 'Lo strumento funziona su un PDF scansionato?',
        a: 'No, l’estrazione si basa esclusivamente sul testo già presente nel file PDF, non su un riconoscimento dell’immagine. Se il documento è una scansione priva di testo sottostante, non ne uscirà alcun testo: lo passi prima attraverso lo strumento OCR di VellumPDF.',
      },
      {
        q: 'Questo servizio è gratuito e il documento viene inviato online?',
        a: 'Sì, lo strumento è gratuito e senza limiti d’uso. L’estrazione avviene interamente nel Suo browser, senza inviare il PDF a un server.',
      },
          {
        q: 'Il testo estratto conserva l’impaginazione?',
        a: 'No, ed è proprio del formato: recupera il testo, non l’impaginazione. Le colonne si srotolano una dopo l’altra, le tabelle perdono la griglia. Se conta la struttura, l’esportazione in Markdown conserva almeno i titoli; se conta l’impaginazione, serve l’esportazione verso Word.',
      },
      {
        q: 'In quale ordine esce il testo di una pagina a due colonne?',
        a: 'Nell’ordine in cui è dichiarato nel file, che di solito segue la lettura naturale ma non sempre. Su un opuscolo o un giornale capita che un riquadro si inserisca a metà di un paragrafo. Una rilettura rapida basta a individuarlo.',
      },
      {
        q: 'Perché su certi file l’estrazione non restituisce nulla?',
        a: 'Perché il documento non ha uno strato di testo: è un’immagine di pagina, tipicamente una scansione o una foto. Non c’è letteralmente nulla da estrarre. Passi prima il file al riconoscimento del testo, che aggiunge quello strato, poi rilanci l’estrazione.',
      },
    ],
    en: [
      {
        q: 'What does the text extracted from a PDF look like?',
        a: 'The text is returned as a .txt file, organized page by page, ready to reuse in a word processor or any other tool. It is the text actually present in the file that gets pulled out, with no formatting.',
      },
      {
        q: 'Does the tool work on a scanned PDF?',
        a: 'No, extraction relies solely on text already present in the PDF file, not on image recognition. If the document is a scan with no underlying text, nothing will come out: run it through VellumPDF’s OCR tool first.',
      },
      {
        q: 'Is this service free, and is the document sent online?',
        a: 'Yes, the tool is free with no usage limit. Extraction runs entirely in your browser, without sending the PDF to a server.',
      },
          {
        q: 'Does the extracted text keep the layout?',
        a: 'No, and that is the nature of the format: you get the text, not the layout. Columns unroll one after the other, tables lose their grid. If structure matters, the Markdown export at least keeps the headings; if layout matters, the Word export is the one you want.',
      },
      {
        q: 'In what order does text come out of a two-column page?',
        a: 'In the order it is declared in the file, which usually follows natural reading but not always. On a brochure or a newspaper, a sidebar sometimes slips into the middle of a paragraph. A quick read-through is enough to spot it.',
      },
      {
        q: 'Why does extraction return nothing on some files?',
        a: 'Because the document has no text layer: it is a page image, typically a scan or a photo. There is then literally nothing to extract. Run the file through text recognition first, which adds that layer, then extract again.',
      },
    ],
    es: [
      {
        q: '¿Cómo se presenta el texto extraído de un PDF?',
        a: 'El texto se entrega en un archivo .txt, organizado página por página, reutilizable en un procesador de textos o cualquier otra herramienta. Es el texto realmente presente en el archivo el que se recupera, sin formato.',
      },
      {
        q: '¿Funciona la herramienta con un PDF escaneado?',
        a: 'No, la extracción se basa únicamente en el texto ya presente en el archivo PDF, no en un reconocimiento de imagen. Si el documento es un escaneo sin texto subyacente, no saldrá ningún texto: páselo primero por la herramienta OCR de VellumPDF.',
      },
      {
        q: '¿Este servicio es gratuito y se envía el documento en línea?',
        a: 'Sí, la herramienta es gratuita y sin límite de uso. La extracción se desarrolla enteramente en su navegador, sin enviar el PDF a un servidor.',
      },
      {
        q: '¿El texto extraído conserva la maquetación?',
        a: 'No, y eso es propio del formato: recupera el texto, no la maquetación. Las columnas se despliegan una tras otra, las tablas pierden su cuadrícula. Si la estructura importa, la exportación a Markdown conserva al menos los títulos; si lo que importa es la maquetación, hay que usar la exportación a Word.',
      },
      {
        q: '¿En qué orden sale el texto de una página a dos columnas?',
        a: 'En el orden en que está declarado en el archivo, que en general sigue la lectura natural pero no siempre. En un folleto o un periódico, a veces un recuadro se intercala en medio de un párrafo. Una relectura rápida basta para detectarlo.',
      },
      {
        q: '¿Por qué la extracción no devuelve nada en algunos archivos?',
        a: 'Porque el documento no tiene una capa de texto: es una imagen de página, típicamente un escaneo o una foto. Entonces no hay literalmente nada que extraer. Pase primero el archivo por el reconocimiento de caracteres, que añade esa capa, y luego relance la extracción.',
      },
    ],
    pt: [
      {
        q: 'Como o texto extraído de um PDF é apresentado?',
        a: 'O texto é entregue em um arquivo .txt, organizado página por página, reutilizável em um editor de texto ou em qualquer outra ferramenta. É o texto realmente presente no arquivo que é recuperado, sem formatação.',
      },
      {
        q: 'A ferramenta funciona com um PDF digitalizado?',
        a: 'Não, a extração se baseia apenas no texto já presente no arquivo PDF, não em um reconhecimento de imagem. Se o documento for uma digitalização sem texto subjacente, nenhum texto sairá: passe-o antes pela ferramenta de OCR do VellumPDF.',
      },
      {
        q: 'Este serviço é gratuito e o documento é enviado on-line?',
        a: 'Sim, a ferramenta é gratuita e sem limite de uso. A extração acontece inteiramente no seu navegador, sem enviar o PDF a um servidor.',
      },
      {
        q: 'O texto extraído mantém a diagramação?',
        a: 'Não, e isso é próprio do formato: você recupera o texto, não a diagramação. As colunas se desdobram uma após a outra, as tabelas perdem a grade. Se a estrutura importar, a exportação para Markdown mantém pelo menos os títulos; se o que importa é a diagramação, é preciso usar a exportação para Word.',
      },
      {
        q: 'Em que ordem sai o texto de uma página em duas colunas?',
        a: 'Na ordem em que está declarado no arquivo, que em geral segue a leitura natural, mas nem sempre. Em um folheto ou um jornal, às vezes um quadro se intercala no meio de um parágrafo. Uma releitura rápida basta para perceber.',
      },
      {
        q: 'Por que a extração não retorna nada em alguns arquivos?',
        a: 'Porque o documento não tem camada de texto: é uma imagem de página, tipicamente uma digitalização ou uma foto. Então não há literalmente nada a extrair. Passe antes o arquivo pelo reconhecimento de caracteres, que acrescenta essa camada, e depois execute a extração de novo.',
      },
    ],
    hi: [
      {
        q: 'PDF से निकाला गया टेक्स्ट कैसा दिखता है?',
        a: 'टेक्स्ट एक .txt फ़ाइल में मिलता है, पृष्ठ-दर-पृष्ठ व्यवस्थित, जिसे वर्ड प्रोसेसर या किसी भी दूसरे टूल में दोबारा इस्तेमाल किया जा सकता है। फ़ाइल में असल में मौजूद टेक्स्ट ही उठाया जाता है, बिना फ़ॉर्मैटिंग के।',
      },
      {
        q: 'क्या टूल स्कैन की गई PDF पर काम करता है?',
        a: 'नहीं, निकालना सिर्फ़ PDF फ़ाइल में पहले से मौजूद टेक्स्ट पर टिका है, इमेज की पहचान पर नहीं। अगर दस्तावेज़ ऐसा स्कैन है जिसके नीचे कोई टेक्स्ट नहीं, तो कुछ भी बाहर नहीं आएगा: पहले उसे VellumPDF के OCR टूल से गुज़ारें।',
      },
      {
        q: 'क्या यह सेवा मुफ़्त है और क्या दस्तावेज़ ऑनलाइन भेजा जाता है?',
        a: 'हाँ, टूल मुफ़्त है और उपयोग की सीमा के बिना। निकालना पूरी तरह आपके ब्राउज़र में होता है, PDF किसी सर्वर को भेजे बिना।',
      },
      {
        q: 'क्या निकाला गया टेक्स्ट पृष्ठ का लेआउट रखता है?',
        a: 'नहीं, और यह इस फ़ॉर्मैट की प्रकृति है: आपको टेक्स्ट मिलता है, लेआउट नहीं। स्तंभ एक के बाद एक खुलते जाते हैं, तालिकाएँ अपनी ग्रिड खो देती हैं। अगर संरचना मायने रखती है तो Markdown में एक्सपोर्ट कम-से-कम शीर्षक बचाकर रखता है; अगर लेआउट मायने रखता है तो Word में एक्सपोर्ट चाहिए।',
      },
      {
        q: 'दो स्तंभों वाले पृष्ठ से टेक्स्ट किस क्रम में निकलता है?',
        a: 'उसी क्रम में जिसमें वह फ़ाइल में घोषित है, जो आम तौर पर स्वाभाविक पढ़ाई का पालन करता है पर हमेशा नहीं। किसी ब्रोशर या अख़बार में कभी कोई बॉक्स किसी अनुच्छेद के बीच में आ जाता है। एक तेज़ दोबारा पढ़ाई से यह पकड़ में आ जाता है।',
      },
      {
        q: 'कुछ फ़ाइलों पर निकालना कुछ क्यों नहीं देता?',
        a: 'क्योंकि दस्तावेज़ में टेक्स्ट की परत नहीं है: वह पृष्ठ की इमेज है, आम तौर पर स्कैन या फ़ोटो। तब निकालने को सचमुच कुछ नहीं होता। पहले फ़ाइल को अक्षर पहचान से गुज़ारें, जो यह परत जोड़ती है, फिर निकालना दोबारा चलाएँ।',
      },
    ],
    ar: [
      {
        q: 'كيف يظهر النص المستخرج من ملف PDF؟',
        a: 'يُعاد النص في ملف .txt، منظَّمًا صفحة بصفحة، قابلًا للاستخدام في معالج نصوص أو أي أداة أخرى. والمسترجَع هو النص الموجود فعلًا في الملف، دون تنسيق.',
      },
      {
        q: 'هل تعمل الأداة على ملف PDF ممسوح ضوئيًا؟',
        a: 'لا، يعتمد الاستخراج حصرًا على النص الموجود أصلًا في ملف PDF، لا على تعرّف على الصور. وإذا كان المستند مسحًا ضوئيًا بلا نص كامن، فلن يخرج منه أي نص: مرّره أولًا على أداة OCR في VellumPDF.',
      },
      {
        q: 'هل هذه الخدمة مجانية وهل يُرسل المستند عبر الإنترنت؟',
        a: 'نعم، الأداة مجانية وبلا حد للاستخدام. ويجري الاستخراج بالكامل داخل متصفحك، دون إرسال ملف PDF إلى خادم.',
      },
      {
        q: 'هل يحتفظ النص المستخرج بتنسيق الصفحة؟',
        a: 'لا، وهذه طبيعة الصيغة: فأنت تسترجع النص لا التنسيق. فتتتابع الأعمدة واحدًا بعد الآخر، وتفقد الجداول شبكتها. وإذا كانت البنية مهمة، فإن التصدير إلى Markdown يحفظ العناوين على الأقل؛ وإذا كان التنسيق هو المهم، فالتصدير إلى Word هو المطلوب.',
      },
      {
        q: 'بأي ترتيب يخرج النص من صفحة بعمودين؟',
        a: 'بالترتيب الذي أُعلن به في الملف، وهو يتبع عمومًا القراءة الطبيعية لكن ليس دائمًا. وفي كتيّب أو جريدة، قد يقع إطار وسط فقرة. وتكفي إعادة قراءة سريعة لرصده.',
      },
      {
        q: 'لماذا لا يعيد الاستخراج شيئًا في بعض الملفات؟',
        a: 'لأن المستند لا يملك طبقة نص: إنه صورة لصفحة، وهو عادةً مسح ضوئي أو صورة فوتوغرافية. فلا شيء للاستخراج حرفيًا. مرّر الملف أولًا على التعرّف على الحروف، الذي يضيف هذه الطبقة، ثم أعد تشغيل الاستخراج.',
      },
    ],
    th: [
      {
        q: 'ข้อความที่ดึงจาก PDF อยู่ในรูปแบบใด',
        a: 'ข้อความถูกส่งให้ในไฟล์ .txt จัดเรียงทีละหน้า นำไปใช้ต่อในโปรแกรมประมวลผลคำหรือเครื่องมืออื่นได้ ข้อความที่เก็บคือข้อความที่มีอยู่จริงในไฟล์ โดยไม่มีการจัดรูปแบบ',
      },
      {
        q: 'เครื่องมือนี้ใช้กับ PDF ที่สแกนได้หรือไม่',
        a: 'ไม่ การดึงข้อความอาศัยข้อความที่มีอยู่ในไฟล์ PDF แล้วเท่านั้น ไม่ใช่การรู้จำภาพ หากเอกสารเป็นภาพสแกนที่ไม่มีข้อความอยู่ข้างใต้ จะไม่ได้ข้อความใดเลย โปรดนำไปผ่านเครื่องมือ OCR ของ VellumPDF ก่อน',
      },
      {
        q: 'บริการนี้ฟรีหรือไม่ และเอกสารถูกส่งออนไลน์หรือไม่',
        a: 'ใช่ เครื่องมือฟรีและไม่จำกัดการใช้งาน การดึงข้อความเกิดขึ้นทั้งหมดในเบราว์เซอร์ของคุณ โดยไม่ส่ง PDF ไปยังเซิร์ฟเวอร์',
      },
      {
        q: 'ข้อความที่ดึงออกมายังคงเลย์เอาต์หรือไม่',
        a: 'ไม่ และเป็นลักษณะของรูปแบบนี้ คุณได้ข้อความ ไม่ใช่เลย์เอาต์ คอลัมน์ไล่ต่อกันทีละคอลัมน์ ตารางสูญเสียเส้นตาราง หากโครงสร้างสำคัญ การส่งออกเป็น Markdown จะคงหัวเรื่องไว้อย่างน้อย หากเลย์เอาต์สำคัญ ต้องส่งออกไปยัง Word',
      },
      {
        q: 'ข้อความจากหน้าสองคอลัมน์ออกมาตามลำดับใด',
        a: 'ตามลำดับที่ประกาศไว้ในไฟล์ ซึ่งโดยทั่วไปตามการอ่านตามธรรมชาติ แต่ไม่เสมอไป ในโบรชัวร์หรือหนังสือพิมพ์ บางครั้งกล่องข้อความแทรกอยู่กลางย่อหน้า การอ่านทบทวนอย่างรวดเร็วก็พอจะสังเกตเห็น',
      },
      {
        q: 'ทำไมการดึงข้อความจึงไม่ได้อะไรเลยกับบางไฟล์',
        a: 'เพราะเอกสารไม่มีชั้นข้อความ เป็นภาพของหน้า โดยทั่วไปเป็นภาพสแกนหรือรูปถ่าย จึงไม่มีสิ่งใดให้ดึง จริง ๆ แล้ว ให้นำไฟล์ไปผ่านการรู้จำอักขระก่อน ซึ่งเพิ่มชั้นนี้ แล้วเริ่มการดึงข้อความใหม่',
      },
    ],
    ja: [
      {
        q: 'PDFから取り出したテキストは、どのように提供されますか？',
        a: 'テキストは、ページごとに整理された.txtファイルで届き、テキストエディターや、ほかのどのツールでも再利用できます。ファイルに実際にあるテキストが、書式なしで取り出されます。',
      },
      {
        q: 'このツールは、スキャンしたPDFでも使えますか？',
        a: 'いいえ。取り出しは、PDFファイルにすでにあるテキストだけにもとづくもので、画像の認識ではありません。ドキュメントが、下にテキストのないスキャンなら、何も取り出せません。先に、VellumPDFのOCRツールに通してください。',
      },
      {
        q: 'このサービスは無料ですか？ ドキュメントはオンラインに送られますか？',
        a: 'はい、ツールは無料で、利用に制限もありません。取り出しは、すべてお使いのブラウザー内で行われ、PDFがサーバーに送られることはありません。',
      },
      {
        q: '取り出したテキストは、レイアウトを保ちますか？',
        a: 'いいえ。これは、形式そのものの性質です。取り出せるのはテキストで、レイアウトではありません。段組みは順に連なって展開され、表は格子を失います。構造が大切なら、Markdownへの書き出しが、少なくとも見出しを保ちます。レイアウトが大切なら、Wordへの書き出しを使う必要があります。',
      },
      {
        q: '2段組みのページのテキストは、どの順序で出てきますか？',
        a: 'ファイルの中で宣言されている順序です。たいていは自然な読み順に沿いますが、常にそうとは限りません。パンフレットや新聞では、段落の途中に、囲みの記事が割り込むことがあります。ざっと読み直せば、すぐ気づけます。',
      },
      {
        q: '一部のファイルで、取り出しが何も返さないのは、なぜですか？',
        a: 'ドキュメントに、テキストのレイヤーがないためです。ページの画像で、たいていはスキャンや写真です。そのため、取り出すものが文字どおり何もありません。先に、そのレイヤーを加える文字認識にファイルを通してから、もう一度取り出しを実行してください。',
      },
    ],
    uk: [
      {
        q: 'Як виглядає текст, витягнутий із PDF?',
        a: 'Текст надається у файлі .txt, упорядкованому сторінка за сторінкою, придатному для повторного використання в текстовому редакторі чи будь-якому іншому інструменті. Відновлюється текст, який справді є у файлі, без форматування.',
      },
      {
        q: 'Чи працює інструмент на відсканованому PDF?',
        a: 'Ні, витягнення спирається лише на текст, що вже є у файлі PDF, а не на розпізнавання зображення. Якщо документ є сканом без тексту під ним, текст не вийде: спершу пропустіть його через інструмент OCR VellumPDF.',
      },
      {
        q: 'Чи ця послуга безкоштовна і чи документ надсилається в інтернет?',
        a: 'Так, інструмент безкоштовний і без обмежень використання. Витягнення відбувається цілком у Вашому браузері, без надсилання PDF на сервер.',
      },
      {
        q: 'Чи витягнутий текст зберігає верстку?',
        a: 'Ні, і це особливість формату: Ви отримуєте текст, а не верстку. Колонки розгортаються одна за одною, таблиці втрачають свою сітку. Якщо важлива структура, експорт у Markdown зберігає принаймні заголовки; якщо важлива верстка, потрібен експорт у Word.',
      },
      {
        q: 'У якому порядку виходить текст зі сторінки з двома колонками?',
        a: 'У порядку, в якому він оголошений у файлі, що зазвичай відповідає природному читанню, але не завжди. У брошурі чи газеті буває, що врізка вклинюється посеред абзацу. Швидкого перечитування достатньо, щоб це помітити.',
      },
      {
        q: 'Чому на деяких файлах витягнення нічого не дає?',
        a: 'Тому що в документа немає текстового шару: це зображення сторінки, зазвичай скан чи фото. Тоді буквально нічого витягати. Спершу пропустіть файл через розпізнавання символів, яке додає цей шар, а потім знову запустіть витягнення.',
      },
    ],
    ko: [
      {
        q: 'PDF에서 추출한 텍스트는 어떤 형태로 제공되나요?',
        a: '텍스트는 페이지별로 정리된 .txt 파일로 제공되어 텍스트 편집기나 다른 어떤 도구에서도 다시 쓸 수 있습니다. 서식 없이, 파일에 실제로 들어 있는 텍스트가 그대로 복구됩니다.',
      },
      {
        q: '이 도구는 스캔한 PDF에서도 작동하나요?',
        a: '아니요, 추출은 이미지 인식이 아니라 PDF 파일에 이미 들어 있는 텍스트만을 기반으로 합니다. 문서가 바탕 텍스트가 없는 스캔본이라면 텍스트가 나오지 않으니, 먼저 VellumPDF의 OCR 도구로 처리하세요.',
      },
      {
        q: '이 서비스는 무료이며 문서가 온라인으로 전송되나요?',
        a: '네, 도구는 무료이며 사용 제한이 없습니다. 추출은 PDF를 서버로 보내지 않고 전적으로 브라우저에서 이루어집니다.',
      },
      {
        q: '추출한 텍스트는 레이아웃을 유지하나요?',
        a: '아니요. 형식 자체의 특성입니다. 텍스트를 복구하는 것이지 레이아웃을 복구하는 것이 아닙니다. 단은 차례로 펼쳐지고 표는 격자를 잃습니다. 구조가 중요하다면 Markdown으로 내보내면 적어도 제목은 유지되며, 레이아웃이 중요하다면 Word로 내보내야 합니다.',
      },
      {
        q: '두 단으로 된 페이지의 텍스트는 어떤 순서로 나오나요?',
        a: '파일에 선언된 순서대로 나오며, 보통은 자연스러운 읽기 순서를 따르지만 항상 그렇지는 않습니다. 안내 책자나 신문에서는 문단 한가운데에 박스가 끼어들기도 합니다. 빠르게 다시 읽어 보면 알 수 있습니다.',
      },
      {
        q: '어떤 파일에서는 추출 결과가 아무것도 나오지 않는 이유는 무엇인가요?',
        a: '문서에 텍스트 레이어가 없기 때문입니다. 보통 스캔본이나 사진인 페이지 이미지입니다. 그러면 추출할 것이 말 그대로 없습니다. 먼저 문자 인식으로 파일을 처리하여 텍스트 레이어를 추가한 다음, 추출을 다시 실행하세요.',
      },
    ],
    ru: [
      {
        q: 'В каком виде представляется текст, извлечённый из PDF?',
        a: 'Текст выдаётся в файле .txt, организованном постранично, пригодном для текстового редактора или любого другого инструмента. Извлекается текст, реально имеющийся в файле, без оформления.',
      },
      {
        q: 'Работает ли инструмент на отсканированном PDF?',
        a: 'Нет, извлечение опирается только на текст, уже имеющийся в файле PDF, а не на распознавание изображения. Если документ — скан без нижележащего текста, никакого текста не получится: сначала пропустите его через инструмент OCR VellumPDF.',
      },
      {
        q: 'Эта служба бесплатная, и отправляется ли документ в сеть?',
        a: 'Да, инструмент бесплатный и без ограничений на использование. Извлечение полностью происходит в вашем браузере, без отправки PDF на сервер.',
      },
      {
        q: 'Сохраняет ли извлечённый текст вёрстку?',
        a: 'Нет, и это свойство самого формата: вы получаете текст, а не вёрстку. Колонки идут одна за другой, таблицы теряют сетку. Если важна структура, экспорт в Markdown сохраняет хотя бы заголовки; если важна вёрстка, нужен экспорт в Word.',
      },
      {
        q: 'В каком порядке выходит текст со страницы с двумя колонками?',
        a: 'В том порядке, в каком он объявлен в файле, который обычно следует естественному чтению, но не всегда. В брошюре или газете случается, что врезка вклинивается посреди абзаца. Быстрой вычитки достаточно, чтобы это заметить.',
      },
      {
        q: 'Почему извлечение ничего не даёт на некоторых файлах?',
        a: 'Потому что у документа нет текстового слоя: это изображение страницы, как правило, скан или фотография. Тогда извлекать буквально нечего. Сначала пропустите файл через распознавание символов, которое добавляет этот слой, а затем снова запустите извлечение.',
      },
    ],
    zh: [
      {
        q: '从 PDF 中提取的文字是什么样子的？',
        a: '文字会以 .txt 文件的形式呈现，按页组织，可以在文字处理软件或任何其他工具中重复使用。取回的是文件中真实存在的文字，不带任何格式。',
      },
      {
        q: '这个工具对扫描的 PDF 有效吗？',
        a: '无效，提取只依据 PDF 文件中已有的文字，而不是对图像的识别。如果文档是没有底层文字的扫描件，就不会提取出任何文字：请先用 VellumPDF 的 OCR 工具处理。',
      },
      {
        q: '这项服务免费吗，文档会被发送到网上吗？',
        a: '是的，这个工具免费，使用不受限制。提取完全在您的浏览器中进行，不会把 PDF 发送到服务器。',
      },
      {
        q: '提取出的文字会保留版式吗？',
        a: '不会，这正是这种格式的特点：您取回的是文字，而不是版式。各栏会一栏接一栏地依次展开，表格会失去它的网格。如果结构很重要，导出为 Markdown 至少能保留标题；如果版式很重要，就该导出为 Word。',
      },
      {
        q: '对于两栏的页面，文字会按什么顺序输出？',
        a: '按它在文件中声明的顺序，这通常符合自然的阅读顺序，但并不总是如此。在宣传册或报纸上，有时会有一个文本框插在一个段落的中间。快速浏览一遍，就能发现。',
      },
      {
        q: '为什么对某些文件，提取不出任何内容？',
        a: '因为文档没有文字层：它是一张页面图像，通常是扫描件或照片。这时确实没有任何东西可以提取。请先把文件交给字符识别，它会添加这一层，然后再重新开始提取。',
      },
    ],
    pl: [
      {
        q: 'Jak jest prezentowany tekst wyodrębniony z pliku PDF?',
        a: 'Tekst jest dostarczany w pliku .txt, uporządkowanym strona po stronie, gotowym do ponownego użycia w edytorze tekstu lub w dowolnym innym narzędziu. Odzyskiwany jest tekst rzeczywiście obecny w pliku, bez formatowania.',
      },
      {
        q: 'Czy narzędzie działa z zeskanowanym plikiem PDF?',
        a: 'Nie, wyodrębnianie opiera się wyłącznie na tekście już obecnym w pliku PDF, a nie na rozpoznawaniu obrazu. Jeśli dokument jest skanem bez leżącego pod spodem tekstu, żaden tekst nie zostanie zwrócony: przepuść go najpierw przez narzędzie OCR VellumPDF.',
      },
      {
        q: 'Czy ta usługa jest darmowa, a dokument wysyłany online?',
        a: 'Tak, narzędzie jest darmowe i bez limitu użycia. Wyodrębnianie odbywa się w całości w Twojej przeglądarce, bez wysyłania pliku PDF na serwer.',
      },
      {
        q: 'Czy wyodrębniony tekst zachowuje układ strony?',
        a: 'Nie, i to jest właściwość tego formatu: odzyskujesz tekst, a nie układ. Kolumny rozwijają się jedna po drugiej, tabele tracą siatkę. Jeśli struktura ma znaczenie, eksport do Markdown zachowuje przynajmniej nagłówki; jeśli liczy się układ, trzeba użyć eksportu do Worda.',
      },
      {
        q: 'W jakiej kolejności wychodzi tekst strony w dwóch kolumnach?',
        a: 'W kolejności, w jakiej jest zapisany w pliku, co zwykle odpowiada naturalnemu czytaniu, ale nie zawsze. W ulotce albo gazecie czasem ramka wstawia się w środek akapitu. Szybkie ponowne przeczytanie wystarczy, by to zauważyć.',
      },
      {
        q: 'Dlaczego wyodrębnianie niczego nie zwraca w niektórych plikach?',
        a: 'Ponieważ dokument nie ma warstwy tekstu: to obraz strony, zwykle skan albo zdjęcie. Wtedy dosłownie nie ma nic do wyodrębnienia. Przepuść najpierw plik przez rozpoznawanie znaków, które dodaje tę warstwę, a potem wykonaj wyodrębnianie ponownie.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’ten çıkarılan metin nasıl sunulur?',
        a: 'Metin, bir metin işlemcide veya başka herhangi bir araçta yeniden kullanılabilecek, sayfa sayfa düzenlenmiş bir .txt dosyasında teslim edilir. Kurtarılan şey, dosyada gerçekten bulunan metindir, biçimlendirme olmadan.',
      },
      {
        q: 'Araç taranmış bir PDF ile çalışır mı?',
        a: 'Hayır, çıkarma yalnızca PDF dosyasında zaten bulunan metne dayanır, bir görüntü tanımaya değil. Belge, altında metin olmayan bir tarama ise, hiçbir metin çıkmaz: önce VellumPDF’in OCR aracından geçirin.',
      },
      {
        q: 'Bu hizmet ücretsiz mi ve belge çevrimiçi mi gönderiliyor?',
        a: 'Evet, araç ücretsizdir ve kullanım sınırı yoktur. Çıkarma tamamen tarayıcınızda gerçekleşir, PDF’i bir sunucuya göndermeden.',
      },
      {
        q: 'Çıkarılan metin sayfa düzenini korur mu?',
        a: 'Hayır, ve bu biçimin doğasında var: metni geri alırsınız, sayfa düzenini değil. Sütunlar art arda açılır, tablolar ızgarasını kaybeder. Yapı önemliyse, Markdown’a dışa aktarma en azından başlıkları korur; önemli olan sayfa düzeniyse, Word’e dışa aktarma kullanılmalıdır.',
      },
      {
        q: 'İki sütunlu bir sayfanın metni hangi sırayla çıkar?',
        a: 'Genellikle doğal okumayı izleyen ancak her zaman değil, dosyada belirtildiği sırayla. Bir broşürde veya bir gazetede, bazen bir kutu bir paragrafın ortasına yerleşir. Hızlı bir yeniden okuma bunu fark etmek için yeterlidir.',
      },
      {
        q: 'Çıkarma neden bazı dosyalarda hiçbir şey döndürmüyor?',
        a: 'Çünkü belgenin metin katmanı yok: bu bir sayfa görüntüsü, genellikle bir tarama veya bir fotoğraf. Dolayısıyla gerçek anlamda çıkarılacak hiçbir şey yok. Önce dosyayı bu katmanı ekleyen karakter tanımadan geçirin, ardından çıkarmayı yeniden çalıştırın.',
      },
    ],
    id: [
      {
        q: 'Bagaimana bentuk teks yang diekstrak dari PDF?',
        a: 'Teks disajikan dalam berkas .txt, disusun per halaman, dapat digunakan kembali dalam pengolah kata atau alat lainnya. Yang diambil adalah teks yang benar-benar ada dalam berkas, tanpa pemformatan.',
      },
      {
        q: 'Apakah alat ini berfungsi pada PDF hasil pindai?',
        a: 'Tidak, ekstraksi hanya bergantung pada teks yang sudah ada dalam berkas PDF, bukan pengenalan gambar. Jika dokumen adalah pindaian tanpa teks yang mendasarinya, tidak ada teks yang akan dihasilkan: jalankan dokumen itu terlebih dahulu melalui alat OCR VellumPDF.',
      },
      {
        q: 'Apakah layanan ini gratis dan apakah dokumen dikirim secara daring?',
        a: 'Ya, alat ini gratis dan tanpa batas penggunaan. Ekstraksi dilakukan sepenuhnya di peramban Anda, tanpa mengirim PDF ke server.',
      },
      {
        q: 'Apakah teks yang diekstrak mempertahankan tata letak?',
        a: 'Tidak, dan itu memang sifat dasar formatnya: Anda mendapatkan teksnya, bukan tata letaknya. Kolom-kolom akan berjajar berurutan satu demi satu, tabel kehilangan kisi-kisinya. Jika strukturnya penting, ekspor ke Markdown setidaknya mempertahankan judul; jika tata letaknya yang penting, gunakan ekspor ke Word.',
      },
      {
        q: 'Dalam urutan apa teks keluar dari halaman dua kolom?',
        a: 'Sesuai urutan yang tercantum dalam berkas, yang umumnya mengikuti alur baca alami tetapi tidak selalu. Pada brosur atau surat kabar, terkadang ada kotak sisipan di tengah paragraf. Pembacaan ulang sekilas cukup untuk mengenalinya.',
      },
      {
        q: 'Mengapa ekstraksi tidak menghasilkan apa pun pada beberapa berkas?',
        a: 'Karena dokumen itu tidak memiliki lapisan teks: itu adalah gambar halaman, biasanya hasil pindai atau foto. Tidak ada apa pun untuk diekstrak, secara harfiah. Jalankan berkas itu terlebih dahulu melalui pengenalan karakter, yang menambahkan lapisan tersebut, lalu ulangi ekstraksi.',
      },
    ],
    nl: [
      {
        q: 'Hoe wordt de uit een PDF geëxtraheerde tekst gepresenteerd?',
        a: 'De tekst wordt geleverd in een .txt-bestand, per pagina georganiseerd, herbruikbaar in een tekstverwerker of elke andere tool. Het gaat om de tekst die daadwerkelijk in het bestand aanwezig is, zonder opmaak.',
      },
      {
        q: 'Werkt de tool met een gescande PDF?',
        a: 'Nee, de extractie is alleen gebaseerd op de tekst die al in het PDF-bestand aanwezig is, niet op beeldherkenning. Is het document een scan zonder onderliggende tekst, dan komt er geen tekst uit: laat het document eerst door de OCR-tool van VellumPDF gaan.',
      },
      {
        q: 'Is deze dienst gratis en wordt het document online verzonden?',
        a: 'Ja, de tool is gratis en zonder gebruikslimiet. De extractie gebeurt volledig in uw browser, zonder de PDF naar een server te sturen.',
      },
      {
        q: 'Blijft de opmaak van de geëxtraheerde tekst behouden?',
        a: 'Nee, en dat is inherent aan het formaat: u krijgt de tekst, niet de opmaak. Kolommen worden na elkaar uitgevouwen, tabellen verliezen hun rasterindeling. Is de structuur belangrijk, dan behoudt de export naar Markdown ten minste de titels; is de opmaak belangrijk, dan moet u de export naar Word gebruiken.',
      },
      {
        q: 'In welke volgorde komt de tekst van een pagina met twee kolommen eruit?',
        a: 'In de volgorde waarin ze in het bestand is vastgelegd, wat meestal de natuurlijke leesvolgorde volgt, maar niet altijd. In een folder of een krant komt soms een kader midden in een alinea terecht. Een korte controle achteraf volstaat om dit op te merken.',
      },
      {
        q: 'Waarom levert de extractie bij sommige bestanden niets op?',
        a: 'Omdat het document geen tekstlaag heeft: het is een afbeelding van een pagina, doorgaans een scan of een foto. Er valt dan letterlijk niets te extraheren. Laat het bestand eerst door de tekstherkenning gaan, die deze laag toevoegt, en voer de extractie daarna opnieuw uit.',
      },
    ],
    vi: [
      {
        q: 'Văn bản trích xuất từ một PDF trông như thế nào?',
        a: 'Văn bản được trả về trong một tệp .txt, sắp xếp theo từng trang, có thể dùng lại trong trình xử lý văn bản hoặc bất kỳ công cụ nào khác. Đây là phần văn bản thực sự có trong tệp được lấy ra, không kèm định dạng.',
      },
      {
        q: 'Công cụ này có hoạt động với một PDF đã quét không?',
        a: 'Không, việc trích xuất chỉ dựa vào văn bản đã có sẵn trong tệp PDF, không dựa vào nhận dạng ảnh. Nếu tài liệu là một bản quét không có văn bản bên dưới, sẽ không có văn bản nào được trích ra: hãy cho nó qua công cụ OCR của VellumPDF trước.',
      },
      {
        q: 'Dịch vụ này có miễn phí không, và tài liệu có được gửi trực tuyến không?',
        a: 'Có, công cụ miễn phí và không giới hạn số lần dùng. Việc trích xuất diễn ra hoàn toàn trên trình duyệt của bạn, không gửi PDF đến máy chủ nào.',
      },
      {
        q: 'Văn bản trích xuất có giữ nguyên bố cục không?',
        a: 'Không, và đó là đặc điểm của định dạng này: bạn nhận được văn bản, không phải bố cục. Các cột được trải ra lần lượt, các bảng mất khung lưới. Nếu cấu trúc quan trọng, bản xuất sang Markdown ít nhất giữ lại các tiêu đề; nếu bố cục quan trọng, bạn cần bản xuất sang Word.',
      },
      {
        q: 'Văn bản của một trang hai cột được xuất ra theo thứ tự nào?',
        a: 'Theo thứ tự được khai báo trong tệp, thường theo trình tự đọc tự nhiên nhưng không phải lúc nào cũng vậy. Trên một tờ rơi hay một tờ báo, đôi khi một khung thông tin chen vào giữa một đoạn văn. Chỉ cần đọc lại nhanh là nhận ra.',
      },
      {
        q: 'Vì sao việc trích xuất không cho ra gì với một số tệp?',
        a: 'Vì tài liệu không có lớp văn bản: đó là một ảnh trang, thường là một bản quét hoặc một ảnh chụp. Khi đó không có gì để trích xuất, theo đúng nghĩa đen. Hãy cho tệp qua nhận dạng ký tự trước, việc này thêm lớp văn bản đó, rồi trích xuất lại.',
      },
    ],
  },
  'pdf-vers-markdown': {
    fr: [
      {
        q: 'Comment VellumPDF détermine-t-il les titres dans le fichier Markdown ?',
        a: 'L’outil analyse la taille des polices du PDF pour repérer une hiérarchie visuelle et en déduire des titres de niveau 1, 2 ou 3. Sur un document sans hiérarchie typographique claire, le résultat reste du texte plat.',
      },
      {
        q: 'Les tableaux et les mises en page à colonnes sont-ils conservés ?',
        a: 'Non, les tableaux ne sont pas reconstruits en Markdown et une mise en page à plusieurs colonnes peut être lue dans un ordre imprévu, car l’analyse se fait ligne par ligne et non par région de page. Le résultat convient mieux à un document au flux de texte simple.',
      },
      {
        q: 'Que se passe-t-il si mon PDF est un document scanné ?',
        a: 'Si aucun texte ne peut être extrait, c’est probablement que le PDF est composé d’images issues d’un scan. Il faut d’abord le passer par l’outil OCR de VellumPDF avant de le convertir en Markdown. La conversion elle-même est gratuite et se fait dans votre navigateur.',
      },
          {
        q: 'Sur quels signaux les titres sont-ils reconnus ?',
        a: 'Un PDF ne déclare jamais « ceci est un titre » : il faut le deviner. L’outil ne se fie qu’à un seul signal, la taille de police, comparée à la taille dominante du corps de texte sur l’ensemble du document. Les tailles nettement plus grandes (au moins 15 % de plus) forment des paliers de titres : la plus grande devient un titre de niveau 1, la suivante de niveau 2, toutes les autres de niveau 3. L’outil ne regarde ni la graisse, ni la position sur la page, ni des mots comme « Chapitre » ou « Article ».',
      },
      {
        q: 'Puis-je corriger la hiérarchie proposée ?',
        a: 'Pas dans l’outil : VellumPDF produit le Markdown en une seule passe, sans liste de titres à retoucher avant l’export. La détection donne un point de départ, et la correction se fait ensuite dans n’importe quel éditeur de texte — c’est précisément l’intérêt du format. La conversion démarre automatiquement dès le dépôt du fichier ; le seul réglage existant, affiché une fois le résultat prêt, est la case à cocher qui ajoute ou retire une ligne --- entre les pages.',
      },
      {
        q: 'À quoi sert d’exporter un PDF en Markdown ?',
        a: 'À récupérer le texte dans une forme qui garde la structure et qui se relit partout : un dépôt de code, un carnet de notes, un générateur de site, un modèle de langage. Contrairement à un export en texte brut, les titres restent des titres, donc le plan du document survit.',
      },
    ],
    de: [
      {
        q: 'Wie bestimmt VellumPDF die Überschriften in der Markdown-Datei?',
        a: 'Das Werkzeug analysiert die Schriftgrössen im PDF, um eine visuelle Hierarchie zu erkennen und daraus Überschriften der Ebene 1, 2 oder 3 abzuleiten. Bei einem Dokument ohne klare typografische Hierarchie bleibt das Ergebnis reiner Fliesstext.',
      },
      {
        q: 'Bleiben Tabellen und mehrspaltige Layouts erhalten?',
        a: 'Nein, Tabellen werden nicht als Markdown nachgebaut, und ein mehrspaltiges Layout kann in unerwarteter Reihenfolge gelesen werden, da die Analyse zeilenweise erfolgt und nicht nach Seitenbereichen. Das Ergebnis eignet sich besser für Dokumente mit einfachem Textfluss.',
      },
      {
        q: 'Was passiert, wenn mein PDF ein gescanntes Dokument ist?',
        a: 'Lässt sich kein Text extrahieren, besteht das PDF wahrscheinlich aus gescannten Bildern. Führen Sie es zuerst durch die OCR von VellumPDF, bevor Sie es in Markdown umwandeln. Die Umwandlung selbst ist kostenlos und läuft in Ihrem Browser.',
      },
          {
        q: 'An welchen Signalen werden die Titel erkannt?',
        a: 'Ein PDF erklärt nie «dies ist eine Überschrift»: Man muss es erraten. Das Werkzeug stützt sich auf ein einziges Signal, die Schriftgrösse, verglichen mit der häufigsten Grösse des Fliesstexts im gesamten Dokument. Deutlich grössere Schriften (mindestens 15 % mehr) bilden Überschriftsstufen: Die grösste wird zu einer Überschrift der Ebene 1, die nächste zu Ebene 2, alle übrigen zu Ebene 3. Das Werkzeug prüft weder die Strichstärke noch die Position auf der Seite noch Wörter wie «Kapitel» oder «Artikel».',
      },
      {
        q: 'Kann ich die vorgeschlagene Hierarchie korrigieren?',
        a: 'Nicht im Werkzeug selbst: VellumPDF erzeugt das Markdown in einem einzigen Durchgang, ohne Titelliste, die sich vor dem Export anpassen liesse. Die Erkennung liefert einen Ausgangspunkt, die Korrektur erfolgt danach in einem beliebigen Texteditor — genau dafür ist das Format gemacht. Die Umwandlung startet automatisch, sobald die Datei abgelegt wird; die einzige vorhandene Einstellung, die nach der Umwandlung angezeigt wird, ist das Kontrollkästchen, das eine Trennlinie --- zwischen den Seiten hinzufügt oder entfernt.',
      },
      {
        q: 'Wozu exportiert man ein PDF nach Markdown?',
        a: 'Um den Text in einer Form zurückzubekommen, die die Struktur bewahrt und sich überall weiterlesen lässt: ein Code-Repository, ein Notizbuch, ein Website-Generator, ein Sprachmodell. Anders als beim Export in reinen Text bleiben Überschriften Überschriften, die Gliederung überlebt also.',
      },
    ],
    it: [
      {
        q: 'Come determina VellumPDF i titoli nel file Markdown?',
        a: 'Lo strumento analizza la dimensione dei caratteri del PDF per individuare una gerarchia visiva e dedurne titoli di livello 1, 2 o 3. Su un documento privo di una chiara gerarchia tipografica, il risultato resta testo semplice.',
      },
      {
        q: 'Le tabelle e le impaginazioni a colonne vengono conservate?',
        a: 'No, le tabelle non vengono ricostruite in Markdown e un’impaginazione a più colonne può essere letta in un ordine imprevisto, perché l’analisi avviene riga per riga e non per area di pagina. Il risultato è più adatto a un documento con un flusso di testo semplice.',
      },
      {
        q: 'Cosa succede se il mio PDF è un documento scansionato?',
        a: 'Se non è possibile estrarre alcun testo, probabilmente il PDF è composto da immagini di una scansione. Deve prima passarlo attraverso lo strumento OCR di VellumPDF prima di convertirlo in Markdown. La conversione in sé è gratuita e avviene nel Suo browser.',
      },
          {
        q: 'In base a quali segnali vengono riconosciuti i titoli?',
        a: 'Un PDF non dichiara mai «questo è un titolo»: bisogna indovinarlo. Lo strumento si basa su un solo segnale, la dimensione del carattere, confrontata con quella dominante del corpo del testo nell’intero documento. Le dimensioni nettamente più grandi (almeno il 15 % in più) formano livelli di titolo: la più grande diventa un titolo di livello 1, la successiva di livello 2, tutte le altre di livello 3. Lo strumento non considera né lo spessore, né la posizione nella pagina, né parole come «Capitolo» o «Articolo».',
      },
      {
        q: 'Posso correggere la gerarchia proposta?',
        a: 'Non nello strumento: VellumPDF produce il Markdown in un solo passaggio, senza un elenco di titoli da ritoccare prima dell’esportazione. Il rilevamento dà un punto di partenza e la correzione avviene poi in un qualsiasi editor di testo — è proprio il vantaggio di questo formato. La conversione parte automaticamente non appena depositato il file; l’unica impostazione esistente, mostrata una volta pronto il risultato, è la casella che aggiunge o rimuove una riga --- tra le pagine.',
      },
      {
        q: 'A cosa serve esportare un PDF in Markdown?',
        a: 'A recuperare il testo in una forma che conserva la struttura e si rilegge ovunque: un repository di codice, un quaderno di appunti, un generatore di siti, un modello linguistico. A differenza di un’esportazione in testo semplice, i titoli restano titoli, quindi la struttura del documento sopravvive.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF decide on the headings in the Markdown file?',
        a: 'The tool analyzes the font sizes in the PDF to spot a visual hierarchy and infer level 1, 2 or 3 headings from it. On a document without a clear typographic hierarchy, the result stays plain text.',
      },
      {
        q: 'Are tables and multi-column layouts preserved?',
        a: 'No, tables are not rebuilt as Markdown, and a multi-column layout may be read in an unexpected order, since the analysis works line by line rather than by page region. The result works best for a document with a simple text flow.',
      },
      {
        q: 'What happens if my PDF is a scanned document?',
        a: 'If no text can be extracted, the PDF is probably made up of scanned images. Run it through VellumPDF’s OCR tool first before converting it to Markdown. The conversion itself is free and runs in your browser.',
      },
          {
        q: 'Which signals are headings recognised from?',
        a: 'A PDF never declares “this is a heading”: it has to be guessed. The tool relies on a single signal, font size, compared with the dominant body-text size across the whole document. Sizes that are clearly larger (at least 15% more) form heading tiers: the largest becomes a level-1 heading, the next a level-2, and all the rest level-3. The tool does not look at font weight, position on the page, or words like “Chapter” or “Article”.',
      },
      {
        q: 'Can I correct the suggested hierarchy?',
        a: 'Not inside the tool: VellumPDF produces the Markdown in a single pass, with no list of headings to adjust before export. Detection gives a starting point, and corrections happen afterwards in any text editor — which is exactly what the format is for. Conversion starts automatically as soon as the file is dropped; the only setting that exists, shown once the result is ready, is the checkbox that adds or removes a --- line between pages.',
      },
      {
        q: 'What is the point of exporting a PDF to Markdown?',
        a: 'To get the text back in a form that keeps the structure and can be read anywhere: a code repository, a note-taking app, a site generator, a language model. Unlike a plain-text export, headings stay headings, so the document’s outline survives.',
      },
    ],
    es: [
      {
        q: '¿Cómo determina VellumPDF los títulos en el archivo Markdown?',
        a: 'La herramienta analiza el tamaño de las fuentes del PDF para detectar una jerarquía visual y deducir de ella títulos de nivel 1, 2 o 3. En un documento sin jerarquía tipográfica clara, el resultado sigue siendo texto plano.',
      },
      {
        q: '¿Se conservan las tablas y las maquetaciones a columnas?',
        a: 'No, las tablas no se reconstruyen en Markdown y una maquetación a varias columnas puede leerse en un orden imprevisto, porque el análisis se hace línea por línea y no por región de página. El resultado conviene mejor a un documento con un flujo de texto simple.',
      },
      {
        q: '¿Qué ocurre si mi PDF es un documento escaneado?',
        a: 'Si no se puede extraer ningún texto, probablemente el PDF esté compuesto de imágenes provenientes de un escaneo. Hay que pasarlo primero por la herramienta OCR de VellumPDF antes de convertirlo a Markdown. La conversión en sí es gratuita y se hace en su navegador.',
      },
      {
        q: '¿Con qué señales se reconocen los títulos?',
        a: 'Un PDF nunca declara «esto es un título»: hay que adivinarlo. La herramienta solo se fía de una señal, el tamaño de fuente, comparado con el tamaño dominante del cuerpo de texto en todo el documento. Los tamaños netamente mayores (al menos un 15 % más) forman niveles de título: el mayor se convierte en un título de nivel 1, el siguiente de nivel 2, todos los demás de nivel 3. La herramienta no observa ni el grosor, ni la posición en la página, ni palabras como «Capítulo» o «Artículo».',
      },
      {
        q: '¿Puedo corregir la jerarquía propuesta?',
        a: 'No dentro de la herramienta: VellumPDF produce el Markdown en una sola pasada, sin lista de títulos que retocar antes de la exportación. La detección da un punto de partida, y la corrección se hace después en cualquier editor de texto — es precisamente la ventaja del formato. La conversión se inicia automáticamente en cuanto se deposita el archivo; el único ajuste existente, mostrado una vez listo el resultado, es la casilla que añade o retira una línea --- entre las páginas.',
      },
      {
        q: '¿Para qué sirve exportar un PDF a Markdown?',
        a: 'Para recuperar el texto en una forma que conserve la estructura y se pueda releer en cualquier parte: un repositorio de código, un cuaderno de notas, un generador de sitios, un modelo de lenguaje. A diferencia de una exportación a texto plano, los títulos siguen siendo títulos, así que el esquema del documento sobrevive.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF determina os títulos no arquivo Markdown?',
        a: 'A ferramenta analisa o tamanho das fontes do PDF para detectar uma hierarquia visual e deduzir dela títulos de nível 1, 2 ou 3. Em um documento sem hierarquia tipográfica clara, o resultado continua sendo texto simples.',
      },
      {
        q: 'As tabelas e as diagramações em colunas são mantidas?',
        a: 'Não, as tabelas não são reconstruídas em Markdown e uma diagramação em várias colunas pode ser lida em uma ordem inesperada, porque a análise é feita linha por linha e não por região da página. O resultado se presta melhor a um documento com um fluxo de texto simples.',
      },
      {
        q: 'O que acontece se o meu PDF for um documento digitalizado?',
        a: 'Se nenhum texto puder ser extraído, o PDF provavelmente é composto de imagens vindas de uma digitalização. É preciso passá-lo antes pela ferramenta de OCR do VellumPDF antes de convertê-lo para Markdown. A conversão em si é gratuita e acontece no seu navegador.',
      },
      {
        q: 'Por quais sinais os títulos são reconhecidos?',
        a: 'Um PDF nunca declara «isto é um título»: é preciso adivinhar. A ferramenta só confia em um sinal, o tamanho da fonte, comparado com o tamanho dominante do corpo de texto em todo o documento. Os tamanhos claramente maiores (pelo menos 15 % a mais) formam níveis de título: o maior vira um título de nível 1, o seguinte de nível 2, todos os outros de nível 3. A ferramenta não observa nem o peso da fonte, nem a posição na página, nem palavras como «Capítulo» ou «Artigo».',
      },
      {
        q: 'Posso corrigir a hierarquia proposta?',
        a: 'Não dentro da ferramenta: o VellumPDF produz o Markdown em uma única passagem, sem lista de títulos a retocar antes da exportação. A detecção dá um ponto de partida, e a correção é feita depois em qualquer editor de texto — é justamente a vantagem do formato. A conversão começa automaticamente assim que o arquivo é depositado; o único ajuste existente, exibido quando o resultado fica pronto, é a caixa que acrescenta ou retira uma linha --- entre as páginas.',
      },
      {
        q: 'Para que serve exportar um PDF para Markdown?',
        a: 'Para recuperar o texto de uma forma que preserve a estrutura e possa ser relida em qualquer lugar: um repositório de código, um caderno de notas, um gerador de sites, um modelo de linguagem. Ao contrário de uma exportação em texto simples, os títulos continuam sendo títulos, então o esquema do documento sobrevive.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF Markdown फ़ाइल में शीर्षक कैसे तय करता है?',
        a: 'टूल PDF के फ़ॉन्ट आकार जाँचकर दृश्य पदानुक्रम पहचानता है और उससे स्तर 1, 2 या 3 के शीर्षक निकालता है। जिस दस्तावेज़ में साफ़ टाइपोग्राफ़िक पदानुक्रम नहीं, वहाँ नतीजा सपाट टेक्स्ट ही रहता है।',
      },
      {
        q: 'क्या तालिकाएँ और स्तंभों वाले लेआउट बचे रहते हैं?',
        a: 'नहीं, तालिकाएँ Markdown में दोबारा नहीं बनाई जातीं और कई स्तंभों वाला लेआउट अनपेक्षित क्रम में पढ़ा जा सकता है, क्योंकि विश्लेषण पंक्ति-दर-पंक्ति होता है, पृष्ठ के क्षेत्रों के अनुसार नहीं। नतीजा सादे टेक्स्ट-प्रवाह वाले दस्तावेज़ के लिए ज़्यादा ठीक है।',
      },
      {
        q: 'अगर मेरी PDF स्कैन किया हुआ दस्तावेज़ हो तो क्या होता है?',
        a: 'अगर कोई टेक्स्ट नहीं निकाला जा सकता तो संभवतः PDF स्कैन से बनी इमेज की है। उसे Markdown में बदलने से पहले VellumPDF के OCR टूल से गुज़ारना होगा। रूपांतरण ख़ुद मुफ़्त है और आपके ब्राउज़र में होता है।',
      },
      {
        q: 'शीर्षक किन संकेतों से पहचाने जाते हैं?',
        a: 'PDF कभी यह घोषित नहीं करती कि “यह शीर्षक है”: इसका अंदाज़ा लगाना पड़ता है। टूल सिर्फ़ एक संकेत पर भरोसा करता है, फ़ॉन्ट का आकार, जिसकी तुलना पूरे दस्तावेज़ में मुख्य पाठ के प्रचलित आकार से होती है। साफ़ तौर पर बड़े आकार (कम-से-कम 15 % ज़्यादा) शीर्षकों के पायदान बनाते हैं: सबसे बड़ा स्तर 1 का शीर्षक बनता है, उसके बाद वाला स्तर 2 का, बाकी सब स्तर 3 के। टूल न मोटाई देखता है, न पृष्ठ पर स्थान, न “अध्याय” या “अनुच्छेद” जैसे शब्द।',
      },
      {
        q: 'क्या मैं सुझाए गए पदानुक्रम को सुधार सकता हूँ?',
        a: 'टूल में नहीं: VellumPDF Markdown एक ही बार में बनाता है, एक्सपोर्ट से पहले छेड़ने के लिए शीर्षकों की कोई सूची नहीं। पहचान एक शुरुआती बिंदु देती है, और सुधार बाद में किसी भी टेक्स्ट एडिटर में होता है — यही इस फ़ॉर्मैट की ख़ूबी है। रूपांतरण फ़ाइल छोड़ते ही अपने आप शुरू होता है; नतीजा तैयार होने पर दिखने वाली एकमात्र सेटिंग वह चेकबॉक्स है जो पृष्ठों के बीच --- वाली एक पंक्ति जोड़ता या हटाता है।',
      },
      {
        q: 'PDF को Markdown में एक्सपोर्ट करने का क्या फ़ायदा है?',
        a: 'टेक्स्ट को ऐसे रूप में पाना जो संरचना बचाए रखता है और हर जगह दोबारा पढ़ा जा सकता है: कोड रिपॉज़िटरी, नोट्स की कॉपी, साइट जनरेटर, भाषा मॉडल। सादे टेक्स्ट एक्सपोर्ट के उलट यहाँ शीर्षक शीर्षक ही रहते हैं, इसलिए दस्तावेज़ की रूपरेखा बची रहती है।',
      },
    ],
    ar: [
      {
        q: 'كيف يحدد VellumPDF العناوين في ملف Markdown؟',
        a: 'تحلل الأداة حجم خطوط ملف PDF لرصد تسلسل بصري هرمي واستنتاج عناوين من المستوى 1 أو 2 أو 3. وفي مستند بلا تسلسل طباعي واضح، تبقى النتيجة نصًا مسطحًا.',
      },
      {
        q: 'هل تُحفظ الجداول والتنسيقات ذات الأعمدة؟',
        a: 'لا، فالجداول لا تُعاد بناؤها في Markdown، وقد يُقرأ تنسيق متعدد الأعمدة بترتيب غير متوقع، لأن التحليل يجري سطرًا بسطر لا بحسب منطقة الصفحة. وتناسب النتيجة أكثر مستندًا ذا تدفق نصي بسيط.',
      },
      {
        q: 'ماذا يحدث إذا كان ملف PDF الخاص بي مستندًا ممسوحًا ضوئيًا؟',
        a: 'إذا تعذّر استخراج أي نص، فالأرجح أن ملف PDF مكوّن من صور ناتجة عن مسح ضوئي. فيجب أولًا تمريره على أداة OCR في VellumPDF قبل تحويله إلى Markdown. أما التحويل نفسه فمجاني ويجري داخل متصفحك.',
      },
      {
        q: 'على أي إشارات تُعرَف العناوين؟',
        a: 'لا يعلن ملف PDF أبدًا «هذا عنوان»: فيجب تخمينه. ولا تعتمد الأداة إلا على إشارة واحدة، هي حجم الخط، مقارنةً بالحجم السائد لمتن النص في المستند كله. وتشكّل الأحجام الأكبر بوضوح (بنسبة 15% أو أكثر) درجات عناوين: فالأكبر يصبح عنوانًا من المستوى 1، والتالي من المستوى 2، وكل الباقي من المستوى 3. ولا تنظر الأداة إلى سماكة الخط، ولا إلى الموضع في الصفحة، ولا إلى كلمات مثل «فصل» أو «مادة».',
      },
      {
        q: 'هل يمكنني تصحيح التسلسل الهرمي المقترح؟',
        a: 'ليس داخل الأداة: فينتج VellumPDF ملف Markdown في مرحلة واحدة، دون قائمة عناوين تُنقَّح قبل التصدير. ويعطي الاكتشاف نقطة انطلاق، ويجري التصحيح بعد ذلك في أي محرر نصوص — وهذا بالضبط جدوى الصيغة. ويبدأ التحويل تلقائيًا بمجرد إفلات الملف؛ والضبط الوحيد الموجود، المعروض بعد أن تصبح النتيجة جاهزة، هو الخانة التي تضيف سطر --- بين الصفحات أو تزيله.',
      },
      {
        q: 'ما فائدة تصدير ملف PDF إلى Markdown؟',
        a: 'لاسترجاع النص بصيغة تحفظ البنية ويمكن قراءتها في كل مكان: مستودع شيفرة، أو دفتر ملاحظات، أو مولّد مواقع، أو نموذج لغوي. وبخلاف التصدير إلى نص خام، تبقى العناوين عناوين، فتنجو خطة المستند.',
      },
    ],
    th: [
      {
        q: 'VellumPDF กำหนดหัวเรื่องในไฟล์ Markdown อย่างไร',
        a: 'เครื่องมือวิเคราะห์ขนาดแบบอักษรของ PDF เพื่อหาลำดับชั้นทางสายตาและอนุมานหัวเรื่องระดับ 1, 2 หรือ 3 กับเอกสารที่ไม่มีลำดับชั้นของตัวอักษรที่ชัดเจน ผลลัพธ์จะยังเป็นข้อความธรรมดา',
      },
      {
        q: 'ตารางและเลย์เอาต์หลายคอลัมน์ยังคงอยู่หรือไม่',
        a: 'ไม่ ตารางไม่ถูกสร้างใหม่เป็น Markdown และเลย์เอาต์หลายคอลัมน์อาจถูกอ่านในลำดับที่คาดไม่ถึง เพราะการวิเคราะห์ทำทีละบรรทัด ไม่ใช่ตามบริเวณของหน้า ผลลัพธ์เหมาะกับเอกสารที่มีกระแสข้อความเรียบง่ายมากกว่า',
      },
      {
        q: 'จะเกิดอะไรขึ้นหาก PDF ของฉันเป็นเอกสารที่สแกน',
        a: 'หากดึงข้อความไม่ได้เลย น่าจะเป็นเพราะ PDF ประกอบด้วยรูปภาพจากการสแกน ต้องนำไปผ่านเครื่องมือ OCR ของ VellumPDF ก่อนแปลงเป็น Markdown ส่วนการแปลงเองฟรีและทำในเบราว์เซอร์ของคุณ',
      },
      {
        q: 'ระบบรู้จำหัวเรื่องจากสัญญาณใด',
        a: 'PDF ไม่เคยประกาศว่า “นี่คือหัวเรื่อง” ต้องเดา เครื่องมือเชื่อสัญญาณเดียวเท่านั้น คือขนาดแบบอักษร เทียบกับขนาดหลักของเนื้อหาทั่วทั้งเอกสาร ขนาดที่ใหญ่กว่าอย่างชัดเจน (อย่างน้อย 15% ขึ้นไป) ก่อตัวเป็นขั้นของหัวเรื่อง ขั้นที่ใหญ่ที่สุดกลายเป็นหัวเรื่องระดับ 1 ขั้นถัดไประดับ 2 และที่เหลือทั้งหมดระดับ 3 เครื่องมือไม่ดูน้ำหนักตัวอักษร ตำแหน่งบนหน้า หรือคำอย่าง “Chapitre” หรือ “Article”',
      },
      {
        q: 'แก้ไขลำดับชั้นที่เสนอได้หรือไม่',
        a: 'ไม่ได้ในเครื่องมือ VellumPDF สร้าง Markdown ในรอบเดียว โดยไม่มีรายการหัวเรื่องให้แก้ก่อนส่งออก การตรวจจับให้จุดเริ่มต้น และการแก้ไขทำภายหลังในโปรแกรมแก้ไขข้อความใดก็ได้ ซึ่งเป็นประโยชน์ของรูปแบบนี้โดยตรง การแปลงเริ่มโดยอัตโนมัติทันทีที่วางไฟล์ การตั้งค่าเดียวที่มี ซึ่งแสดงเมื่อผลลัพธ์พร้อม คือช่องทำเครื่องหมายที่เพิ่มหรือนำบรรทัด --- ระหว่างหน้าออก',
      },
      {
        q: 'การส่งออก PDF เป็น Markdown มีไว้ทำอะไร',
        a: 'เพื่อเก็บข้อความในรูปแบบที่คงโครงสร้างและอ่านได้ทุกที่ เช่น คลังโค้ด สมุดบันทึก ตัวสร้างเว็บไซต์ โมเดลภาษา ต่างจากการส่งออกเป็นข้อความธรรมดา หัวเรื่องยังเป็นหัวเรื่อง โครงร่างของเอกสารจึงอยู่รอด',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、Markdownファイルの見出しを、どう判定しますか？',
        a: 'ツールは、PDFのフォントサイズを解析して、視覚的な階層を検出し、そこからレベル1、2、3の見出しを推定します。文字の大きさなどによる階層がはっきりしていないドキュメントでは、結果はプレーンテキストのままです。',
      },
      {
        q: '表や、段組みのレイアウトは、保たれますか？',
        a: 'いいえ。表はMarkdownとして再構成されず、複数の段組みのレイアウトは、予想と違う順序で読まれることがあります。解析が、ページの領域ごとではなく、1行ずつ行われるためです。結果は、単純なテキストの流れでできたドキュメントのほうが向いています。',
      },
      {
        q: '私のPDFがスキャンしたドキュメントだった場合は、どうなりますか？',
        a: 'テキストを取り出せなければ、そのPDFは、おそらくスキャンによる画像で構成されています。Markdownに変換する前に、VellumPDFのOCRツールに通す必要があります。変換そのものは無料で、お使いのブラウザー内で行われます。',
      },
      {
        q: '見出しは、どんな手がかりで認識されますか？',
        a: 'PDFは、「これは見出しです」とは決して宣言しません。推測するしかありません。ツールが頼るのは、手がかり1つだけで、フォントサイズを、ドキュメント全体で支配的な本文のサイズと比べます。はっきり大きいサイズ（少なくとも15％大きい）が見出しの階層になります。最も大きいものがレベル1、次がレベル2、そのほかはすべてレベル3です。ツールは、フォントの太さも、ページ内の位置も、「章」や「条」のような言葉も、見ていません。',
      },
      {
        q: '提案された階層を、直せますか？',
        a: 'ツールの中ではできません。VellumPDFは、1回の処理でMarkdownを作り、書き出す前に直すための見出しの一覧はありません。検出は出発点を与えるもので、修正は、あとで、どんなテキストエディターでもできます。それこそが、この形式の強みです。変換は、ファイルをドロップするとすぐに自動で始まります。結果が出たときに表示される、唯一の調整は、ページの間に --- の行を加えるか外すかのチェックボックスです。',
      },
      {
        q: 'PDFをMarkdownに書き出すと、何の役に立ちますか？',
        a: '構造を保ち、どこでも読み直せる形で、テキストを取り戻すためです。コードのリポジトリ、ノート、サイトジェネレーター、言語モデルなどです。プレーンテキストの書き出しと違って、見出しが見出しのまま残るので、ドキュメントの構成が保たれます。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF визначає заголовки у файлі Markdown?',
        a: 'Інструмент аналізує розміри шрифтів PDF, щоб виявити візуальну ієрархію й вивести з неї заголовки рівня 1, 2 чи 3. У документі без чіткої типографської ієрархії результат залишається плоским текстом.',
      },
      {
        q: 'Чи зберігаються таблиці та верстка з колонками?',
        a: 'Ні, таблиці не відтворюються в Markdown, а верстка з кількома колонками може читатися в непередбачуваному порядку, адже аналіз виконується рядок за рядком, а не за ділянками сторінки. Результат краще підходить для документа з простим потоком тексту.',
      },
      {
        q: 'Що буде, якщо мій PDF є відсканованим документом?',
        a: 'Якщо жодного тексту не вдалося витягти, імовірно, PDF складений із зображень зі скану. Спершу його треба пропустити через інструмент OCR VellumPDF, а потім конвертувати в Markdown. Сама конвертація безкоштовна й відбувається у Вашому браузері.',
      },
      {
        q: 'За якими сигналами розпізнаються заголовки?',
        a: 'PDF ніколи не оголошує «це заголовок»: це доводиться вгадувати. Інструмент спирається лише на один сигнал, розмір шрифту, порівняний із домінівним розміром основного тексту в усьому документі. Розміри, помітно більші (щонайменше на 15 %), утворюють щаблі заголовків: найбільший стає заголовком рівня 1, наступний рівня 2, усі інші рівня 3. Інструмент не дивиться ні на насиченість, ні на положення на сторінці, ні на слова на кшталт «Розділ» чи «Стаття».',
      },
      {
        q: 'Чи можна виправити запропоновану ієрархію?',
        a: 'Не в інструменті: VellumPDF створює Markdown за один прохід, без списку заголовків, які треба підкоригувати перед експортом. Виявлення дає відправну точку, а виправлення потім робиться в будь-якому текстовому редакторі: саме в цьому й сенс формату. Конвертація починається автоматично щойно файл перетягнуто; єдине наявне налаштування, що зʼявляється, коли результат готовий, — це прапорець, який додає чи прибирає рядок --- між сторінками.',
      },
      {
        q: 'Навіщо експортувати PDF у Markdown?',
        a: 'Щоб відновити текст у формі, що зберігає структуру й читається всюди: репозиторій коду, блокнот нотаток, генератор сайтів, мовна модель. На відміну від експорту в простий текст, заголовки залишаються заголовками, отже, план документа зберігається.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 Markdown 파일의 제목을 어떻게 판단하나요?',
        a: '도구는 PDF의 글꼴 크기를 분석하여 시각적인 위계를 감지하고, 거기서 1, 2, 3단계 제목을 추정합니다. 글꼴 서식에 뚜렷한 위계가 없는 문서에서는 결과가 일반 텍스트가 됩니다.',
      },
      {
        q: '표와 다단 레이아웃은 유지되나요?',
        a: '아니요, 표는 Markdown으로 다시 구성되지 않으며, 분석이 페이지 영역 단위가 아니라 줄 단위로 이루어지므로 다단 레이아웃은 예상치 못한 순서로 읽힐 수 있습니다. 결과는 단순한 텍스트 흐름의 문서에 더 알맞습니다.',
      },
      {
        q: 'PDF가 스캔한 문서라면 어떻게 되나요?',
        a: '추출할 수 있는 텍스트가 없다면 그 PDF는 스캔에서 나온 이미지로 이루어졌을 가능성이 높습니다. Markdown으로 변환하기 전에 먼저 VellumPDF의 OCR 도구로 처리해야 합니다. 변환 자체는 무료이며 브라우저에서 이루어집니다.',
      },
      {
        q: '제목은 어떤 신호로 인식하나요?',
        a: 'PDF는 「이것은 제목입니다」라고 선언하지 않으므로 추측해야 합니다. 도구는 오직 글꼴 크기라는 하나의 신호만 사용하며, 문서 전체에서 가장 많은 본문의 크기와 비교합니다. 눈에 띄게 큰 크기(최소 15 % 이상)가 제목 단계를 이룹니다. 가장 큰 것은 1단계 제목, 그다음은 2단계, 나머지는 모두 3단계 제목이 됩니다. 도구는 글꼴의 굵기도, 페이지에서의 위치도, 「Chapter」나 「Article」 같은 단어도 보지 않습니다.',
      },
      {
        q: '제안된 위계를 수정할 수 있나요?',
        a: '도구 안에서는 할 수 없습니다. VellumPDF는 Markdown을 한 번에 만들며, 내보내기 전에 손볼 제목 목록이 없습니다. 감지는 출발점을 제공하고, 수정은 나중에 어떤 텍스트 편집기에서든 할 수 있습니다. 바로 이것이 이 형식의 장점입니다. 파일을 놓으면 변환이 자동으로 시작되며, 결과가 준비되었을 때 표시되는 유일한 설정은 페이지 사이에 --- 줄을 넣거나 빼는 체크 박스입니다.',
      },
      {
        q: 'PDF를 Markdown으로 내보내면 어디에 쓸모가 있나요?',
        a: '구조를 보존하여 어디서든 다시 읽을 수 있는 방식으로 텍스트를 가져오기 위해서입니다. 코드 저장소, 노트 앱, 사이트 생성기, 언어 모델 등에서 쓸 수 있습니다. 일반 텍스트 내보내기와 달리 제목이 제목으로 남으므로 문서의 개요가 유지됩니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF определяет заголовки в файле Markdown?',
        a: 'Инструмент анализирует размеры шрифтов PDF, чтобы найти визуальную иерархию и вывести из неё заголовки уровня 1, 2 или 3. В документе без чёткой типографской иерархии результат остаётся простым текстом.',
      },
      {
        q: 'Сохраняются ли таблицы и вёрстка в колонки?',
        a: 'Нет, таблицы не восстанавливаются в Markdown, а вёрстка в несколько колонок может читаться в непредвиденном порядке, поскольку анализ идёт построчно, а не по областям страницы. Результат лучше подходит для документа с простым потоком текста.',
      },
      {
        q: 'Что будет, если мой PDF — отсканированный документ?',
        a: 'Если текст извлечь не удаётся, вероятно, PDF состоит из изображений скана. Его нужно сначала пропустить через инструмент OCR VellumPDF, прежде чем преобразовывать в Markdown. Само преобразование бесплатное и выполняется в вашем браузере.',
      },
      {
        q: 'По каким признакам распознаются заголовки?',
        a: 'PDF никогда не объявляет «это заголовок»: приходится угадывать. Инструмент опирается лишь на один признак — размер шрифта, сравниваемый с преобладающим размером основного текста по всему документу. Размеры заметно крупнее (минимум на 15 % больше) образуют ступени заголовков: самый крупный становится заголовком уровня 1, следующий — уровня 2, все остальные — уровня 3. Инструмент не смотрит ни на насыщенность шрифта, ни на положение на странице, ни на слова вроде «Глава» или «Статья».',
      },
      {
        q: 'Можно ли исправить предложенную иерархию?',
        a: 'Не в самом инструменте: VellumPDF создаёт Markdown за один проход, без списка заголовков, который можно поправить перед экспортом. Обнаружение даёт отправную точку, а исправление выполняется затем в любом текстовом редакторе — в этом и смысл формата. Преобразование начинается автоматически сразу после загрузки файла; единственная настройка, показываемая, когда результат готов, — флажок, добавляющий или убирающий строку --- между страницами.',
      },
      {
        q: 'Зачем экспортировать PDF в Markdown?',
        a: 'Чтобы получить текст в форме, которая сохраняет структуру и читается везде: репозиторий кода, блокнот заметок, генератор сайтов, языковая модель. В отличие от экспорта в простой текст, заголовки остаются заголовками, поэтому план документа сохраняется.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何确定 Markdown 文件中的标题？',
        a: '工具会分析 PDF 中的字号，找出视觉上的层级，并据此推断出 1、2 或 3 级标题。对于没有清晰字体层级的文档，结果仍然是平铺的文字。',
      },
      {
        q: '表格和分栏的版式会保留吗？',
        a: '不会，表格不会被重建为 Markdown，而分栏的版式，可能会按出乎意料的顺序被读取，因为分析是逐行进行的，而不是按页面区域进行的。结果更适合文字流简单的文档。',
      },
      {
        q: '如果我的 PDF 是扫描的文档，会怎样？',
        a: '如果无法提取任何文字，很可能是因为这个 PDF 由扫描得来的图像组成。需要先用 VellumPDF 的 OCR 工具处理，然后再转换为 Markdown。转换本身是免费的，并且在您的浏览器中进行。',
      },
      {
        q: '标题是根据哪些信号识别出来的？',
        a: 'PDF 从不声明“这是一个标题”：只能去猜。工具只依据一个信号，即字号，并与整份文档中占主导的正文字号相比较。明显更大的字号（至少大 15%）会形成标题的档次：最大的变成 1 级标题，其次的变成 2 级标题，其他所有的变成 3 级标题。工具既不看字重，也不看页面上的位置，也不看“Chapitre”或“Article”这类词。',
      },
      {
        q: '我可以更正所建议的层级吗？',
        a: '在工具里不行：VellumPDF 一遍就生成 Markdown，在导出之前，没有需要修饰的标题列表。检测给出一个起点，之后的更正，在任何文本编辑器中进行——这恰恰是这种格式的价值所在。转换会在文件放入时自动开始；唯一存在的设置，在结果就绪之后显示，是一个复选框，用来在页面之间添加或移除一行 ---。',
      },
      {
        q: '把 PDF 导出为 Markdown 有什么用？',
        a: '用来以保留结构、并且在任何地方都能重新阅读的形式，取回文字：代码仓库、笔记本、站点生成器、语言模型。与导出为纯文本不同，标题仍然是标题，因此文档的大纲得以保留。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF ustala nagłówki w pliku Markdown?',
        a: 'Narzędzie analizuje rozmiar czcionek w pliku PDF, aby wykryć wizualną hierarchię i wywnioskować z niej nagłówki poziomu 1, 2 lub 3. W dokumencie bez wyraźnej hierarchii typograficznej wynik pozostaje zwykłym tekstem.',
      },
      {
        q: 'Czy tabele i układy w kolumnach są zachowywane?',
        a: 'Nie, tabele nie są odtwarzane w Markdown, a układ w kilku kolumnach może zostać odczytany w nieoczekiwanej kolejności, ponieważ analiza jest wykonywana wiersz po wierszu, a nie według obszaru strony. Wynik lepiej sprawdza się w dokumencie o prostym przepływie tekstu.',
      },
      {
        q: 'Co się dzieje, jeśli mój plik PDF jest zeskanowanym dokumentem?',
        a: 'Jeśli żaden tekst nie może zostać wyodrębniony, plik PDF prawdopodobnie składa się z obrazów pochodzących ze skanu. Trzeba go najpierw przepuścić przez narzędzie OCR VellumPDF, zanim przekonwertuje się go na Markdown. Sama konwersja jest darmowa i odbywa się w Twojej przeglądarce.',
      },
      {
        q: 'Po jakich sygnałach rozpoznawane są nagłówki?',
        a: 'Plik PDF nigdy nie deklaruje „to jest nagłówek”: trzeba to odgadnąć. Narzędzie opiera się tylko na jednym sygnale, rozmiarze czcionki, porównanym z dominującym rozmiarem tekstu głównego w całym dokumencie. Wyraźnie większe rozmiary (co najmniej 15% więcej) tworzą poziomy nagłówków: największy staje się nagłówkiem poziomu 1, kolejny poziomu 2, wszystkie pozostałe poziomu 3. Narzędzie nie bierze pod uwagę ani grubości czcionki, ani pozycji na stronie, ani słów typu „Rozdział” czy „Artykuł”.',
      },
      {
        q: 'Czy mogę poprawić zaproponowaną hierarchię?',
        a: 'Nie w samym narzędziu: VellumPDF tworzy Markdown w jednym przebiegu, bez listy nagłówków do poprawienia przed eksportem. Wykrywanie daje punkt wyjścia, a poprawka jest robiona potem w dowolnym edytorze tekstu — to właśnie zaleta tego formatu. Konwersja zaczyna się automatycznie, gdy tylko plik zostanie umieszczony; jedyne istniejące ustawienie, widoczne po przygotowaniu wyniku, to pole dodające lub usuwające linię --- między stronami.',
      },
      {
        q: 'Do czego służy eksportowanie pliku PDF do Markdown?',
        a: 'Do odzyskania tekstu w formie, która zachowuje strukturę i może zostać ponownie odczytana wszędzie: repozytorium kodu, notatniku, generatorze stron, modelu językowym. W przeciwieństwie do eksportu w zwykłym tekście, nagłówki pozostają nagłówkami, więc schemat dokumentu przetrwa.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF, Markdown dosyasındaki başlıkları nasıl belirler?',
        a: 'Araç, görsel bir hiyerarşiyi tespit etmek ve ondan 1, 2 veya 3. düzey başlıkları çıkarmak için PDF’in yazı tipi boyutlarını analiz eder. Net bir tipografik hiyerarşisi olmayan bir belgede, sonuç sade metin olarak kalır.',
      },
      {
        q: 'Tablolar ve sütunlu sayfa düzenleri korunuyor mu?',
        a: 'Hayır, tablolar Markdown’da yeniden oluşturulmaz ve çok sütunlu bir sayfa düzeni beklenmedik bir sırada okunabilir, çünkü analiz sayfanın bir bölgesine göre değil, satır satır yapılır. Sonuç, basit bir metin akışına sahip bir belge için daha uygundur.',
      },
      {
        q: 'PDF’im taranmış bir belgeyse ne olur?',
        a: 'Hiçbir metin çıkarılamazsa, PDF muhtemelen bir taramadan gelen görsellerden oluşuyordur. Markdown’a dönüştürmeden önce onu VellumPDF’in OCR aracından geçirmeniz gerekir. Dönüştürmenin kendisi ücretsizdir ve tarayıcınızda gerçekleşir.',
      },
      {
        q: 'Başlıklar hangi işaretlerle tanınır?',
        a: 'Bir PDF asla «bu bir başlıktır» demez: tahmin edilmesi gerekir. Araç yalnızca tek bir işarete güvenir, yazı tipi boyutuna, tüm belgedeki metin gövdesinin baskın boyutuyla karşılaştırılarak. Belirgin şekilde daha büyük boyutlar (en az %15 fazla) başlık düzeyleri oluşturur: en büyüğü 1. düzey başlık olur, sonraki 2. düzey, diğer hepsi 3. düzey. Araç, ne yazı tipi ağırlığını, ne sayfadaki konumu, ne de «Bölüm» veya «Madde» gibi kelimeleri gözlemler.',
      },
      {
        q: 'Önerilen hiyerarşiyi düzeltebilir miyim?',
        a: 'Araç içinde değil: VellumPDF, Markdown’ı tek bir geçişte üretir, dışa aktarmadan önce düzeltilecek bir başlık listesi olmadan. Tespit bir başlangıç noktası verir ve düzeltme daha sonra herhangi bir metin editöründe yapılır — bu tam olarak biçimin avantajıdır. Dosya bırakılır bırakılmaz dönüştürme otomatik olarak başlar; sonuç hazır olduğunda gösterilen tek mevcut ayar, sayfalar arasına bir --- çizgisi ekleyen veya kaldıran kutudur.',
      },
      {
        q: 'Bir PDF’i Markdown’a dışa aktarmak ne işe yarar?',
        a: 'Metni, yapıyı koruyan ve her yerde yeniden okunabilen bir biçimde geri almak için: bir kod deposu, bir not defteri, bir site oluşturucu, bir dil modeli. Sade metin olarak bir dışa aktarmanın aksine, başlıklar başlık olarak kalır, böylece belgenin planı hayatta kalır.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF menentukan judul dalam berkas Markdown?',
        a: 'Alat ini menganalisis ukuran font PDF untuk mengenali hierarki visual dan menyimpulkan judul tingkat 1, 2, atau 3. Pada dokumen tanpa hierarki tipografi yang jelas, hasilnya tetap berupa teks datar.',
      },
      {
        q: 'Apakah tabel dan tata letak berkolom dipertahankan?',
        a: 'Tidak, tabel tidak dibangun ulang dalam Markdown dan tata letak berkolom banyak bisa dibaca dalam urutan yang tidak terduga, karena analisisnya dilakukan baris demi baris, bukan per wilayah halaman. Hasilnya lebih cocok untuk dokumen dengan alur teks sederhana.',
      },
      {
        q: 'Apa yang terjadi jika PDF saya adalah dokumen hasil pindai?',
        a: 'Jika tidak ada teks yang dapat diekstrak, kemungkinan besar PDF tersebut terdiri dari gambar hasil pindai. Jalankan terlebih dahulu melalui alat OCR VellumPDF sebelum mengonversinya menjadi Markdown. Konversi itu sendiri gratis dan dilakukan di peramban Anda.',
      },
      {
        q: 'Berdasarkan sinyal apa judul-judul dikenali?',
        a: 'PDF tidak pernah menyatakan «ini adalah judul»: itu harus ditebak. Alat ini hanya mengandalkan satu sinyal, ukuran font, dibandingkan dengan ukuran dominan isi teks pada keseluruhan dokumen. Ukuran yang jauh lebih besar (setidaknya 15 % lebih besar) membentuk tingkatan judul: yang terbesar menjadi judul tingkat 1, berikutnya tingkat 2, semua yang lain tingkat 3. Alat ini tidak memperhatikan ketebalan, posisi pada halaman, maupun kata seperti «Bab» atau «Pasal».',
      },
      {
        q: 'Bisakah saya memperbaiki hierarki yang diusulkan?',
        a: 'Tidak di dalam alat ini: VellumPDF menghasilkan Markdown dalam satu langkah, tanpa daftar judul yang bisa disunting sebelum diekspor. Deteksi ini memberikan titik awal, dan koreksi dilakukan setelahnya di editor teks mana pun — itulah justru manfaat dari format ini. Konversi dimulai secara otomatis begitu berkas diunggah; satu-satunya pengaturan yang ada, ditampilkan setelah hasil siap, adalah kotak centang yang menambahkan atau menghapus baris --- di antara halaman.',
      },
      {
        q: 'Apa gunanya mengekspor PDF menjadi Markdown?',
        a: 'Untuk mendapatkan teks dalam bentuk yang mempertahankan struktur dan dapat dibaca ulang di mana saja: repositori kode, buku catatan, generator situs, model bahasa. Berbeda dengan ekspor teks biasa, judul-judul tetap menjadi judul, sehingga kerangka dokumen tetap terjaga.',
      },
    ],
    nl: [
      {
        q: 'Hoe bepaalt VellumPDF de titels in het Markdown-bestand?',
        a: 'De tool analyseert de lettergroottes van de PDF om een visuele hiërarchie te detecteren en daaruit titels van niveau 1, 2 of 3 af te leiden. Bij een document zonder duidelijke typografische hiërarchie blijft het resultaat gewone tekst.',
      },
      {
        q: 'Blijven tabellen en indelingen met kolommen behouden?',
        a: 'Nee, tabellen worden niet in Markdown gereconstrueerd, en een indeling met meerdere kolommen kan in een onverwachte volgorde worden gelezen, omdat de analyse regel voor regel gebeurt en niet per gebied van de pagina. Het resultaat leent zich beter voor een document met een eenvoudige, doorlopende tekststroom.',
      },
      {
        q: 'Wat gebeurt er als mijn PDF een gescand document is?',
        a: 'Kan er geen tekst worden geëxtraheerd, dan bestaat de PDF waarschijnlijk uit afbeeldingen afkomstig van een scan. U moet het document dan eerst door de OCR-tool van VellumPDF laten gaan voordat u het naar Markdown converteert. De conversie zelf is gratis en gebeurt in uw browser.',
      },
      {
        q: 'Aan welke signalen worden de titels herkend?',
        a: 'Een PDF geeft nooit aan “dit is een titel”: dat moet worden geraden. De tool vertrouwt slechts op één signaal, de lettergrootte, vergeleken met de dominante grootte van de hoofdtekst in het hele document. Duidelijk grotere groottes (minstens 15% meer) vormen titelniveaus: de grootste wordt een titel van niveau 1, de volgende van niveau 2, alle andere van niveau 3. De tool let noch op het lettergewicht, noch op de positie op de pagina, noch op woorden zoals “Hoofdstuk” of “Artikel”.',
      },
      {
        q: 'Kan ik de voorgestelde hiërarchie corrigeren?',
        a: 'Niet binnen de tool: VellumPDF produceert de Markdown in één keer, zonder titellijst om vóór de export bij te werken. De detectie biedt een uitgangspunt, en de correctie gebeurt daarna in elke gewenste teksteditor — dat is nu net het voordeel van dit formaat. De conversie start automatisch zodra het bestand is geplaatst; de enige beschikbare instelling, getoond zodra het resultaat klaar is, is het vakje dat een lijn --- tussen de pagina’s toevoegt of verwijdert.',
      },
      {
        q: 'Waarvoor dient het exporteren van een PDF naar Markdown?',
        a: 'Om de tekst terug te krijgen op een manier die de structuur behoudt en overal opnieuw kan worden gelezen: een coderepository, een notitieblok, een sitegenerator, een taalmodel. In tegenstelling tot een export naar platte tekst blijven titels titels, waardoor de opbouw van het document behouden blijft.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF xác định các tiêu đề trong tệp Markdown như thế nào?',
        a: 'Công cụ phân tích cỡ chữ trong PDF để phát hiện một hệ thống phân cấp thị giác và suy ra từ đó các tiêu đề cấp 1, 2 hoặc 3. Với một tài liệu không có hệ thống phân cấp kiểu chữ rõ ràng, kết quả vẫn chỉ là văn bản thuần.',
      },
      {
        q: 'Các bảng và bố cục nhiều cột có được giữ lại không?',
        a: 'Không, các bảng không được dựng lại trong Markdown, và một bố cục nhiều cột có thể được đọc theo thứ tự không như mong đợi, vì việc phân tích diễn ra theo từng dòng chứ không theo vùng trang. Kết quả phù hợp hơn với một tài liệu có dòng chảy văn bản đơn giản.',
      },
      {
        q: 'Điều gì xảy ra nếu PDF của tôi là một tài liệu đã quét?',
        a: 'Nếu không thể trích xuất được văn bản nào, nhiều khả năng PDF được tạo từ các ảnh quét. Bạn cần cho nó qua công cụ OCR của VellumPDF trước khi chuyển sang Markdown. Bản thân việc chuyển đổi là miễn phí và diễn ra trên trình duyệt của bạn.',
      },
      {
        q: 'Các tiêu đề được nhận ra dựa trên tín hiệu nào?',
        a: 'Một PDF không bao giờ khai báo « đây là một tiêu đề »: phải đoán ra điều đó. Công cụ chỉ dựa vào một tín hiệu duy nhất, cỡ chữ, so với cỡ chữ chiếm ưu thế của phần nội dung trên toàn tài liệu. Các cỡ chữ lớn hơn rõ rệt (ít nhất 15% trở lên) tạo thành các bậc tiêu đề: cỡ lớn nhất trở thành tiêu đề cấp 1, cỡ tiếp theo là cấp 2, tất cả các cỡ còn lại là cấp 3. Công cụ không xem xét độ đậm, vị trí trên trang, hay các từ như « Chương » hoặc « Điều ».',
      },
      {
        q: 'Tôi có thể chỉnh sửa hệ thống phân cấp được đề xuất không?',
        a: 'Không thể làm điều đó trong công cụ: VellumPDF tạo ra Markdown trong một lượt duy nhất, không có danh sách tiêu đề để chỉnh sửa trước khi xuất. Việc nhận dạng chỉ cho một điểm khởi đầu, còn việc chỉnh sửa diễn ra sau đó trong bất kỳ trình soạn thảo văn bản nào — đó chính là lợi thế của định dạng này. Quá trình chuyển đổi bắt đầu tự động ngay khi tệp được thả vào; tùy chọn duy nhất tồn tại, hiển thị khi kết quả đã sẵn sàng, là ô đánh dấu để thêm hoặc bỏ dòng --- giữa các trang.',
      },
      {
        q: 'Xuất một PDF sang Markdown để làm gì?',
        a: 'Để lấy lại văn bản dưới một dạng vẫn giữ cấu trúc và có thể đọc lại ở bất cứ đâu: một kho mã nguồn, một ứng dụng ghi chú, một trình tạo trang web, một mô hình ngôn ngữ. Khác với xuất sang văn bản thuần, các tiêu đề vẫn là tiêu đề, nên dàn ý của tài liệu được giữ nguyên.',
      },
    ],
  },
  'pdf-vers-word': {
    fr: [
      {
        q: 'Le PDF converti en Word garde-t-il exactement la même mise en page ?',
        a: 'Non, il s’agit d’un export du contenu, pas d’une copie fidèle de la mise en page : les colonnes, les tableaux, les images et le positionnement exact ne sont pas reproduits. VellumPDF récupère en revanche le texte et en déduit une structure — niveaux de titre, paragraphes, gras et italique — avec un saut de page entre chaque page du PDF.',
      },
      {
        q: 'Le fichier obtenu s’ouvre-t-il dans Word ou faut-il un logiciel spécifique ?',
        a: 'Le fichier produit est un .docx standard, directement modifiable dans Microsoft Word, LibreOffice ou Pages. Aucun logiciel supplémentaire n’est nécessaire.',
      },
      {
        q: 'VellumPDF propose-t-il aussi la conversion inverse, de Word vers PDF ?',
        a: 'Oui, avec un outil distinct : Office vers PDF, qui convertit les fichiers .docx, .xlsx et .pptx en PDF, toujours dans votre navigateur. L’outil présent ne fait que le sens PDF vers Word.',
      },
          {
        q: 'Que se passe-t-il si je convertis un PDF scanné, sans texte sélectionnable ?',
        a: 'La conversion s’arrête avec un message expliquant qu’aucun texte n’a pu être extrait, probablement parce qu’il s’agit d’un document composé d’images. Un lien mène directement à l’outil de reconnaissance de texte (OCR) : une fois le PDF rendu cherchable, vous pouvez revenir ici et relancer la conversion.',
      },
      {
        q: 'Puis-je convertir seulement certaines pages plutôt que tout le document ?',
        a: 'Oui, un champ de plage de pages permet d’indiquer par exemple 1-3, 5, 8-10 ; laissé vide, il convertit l’ensemble du document. La progression affiche la page en cours pendant l’extraction, avant la composition du fichier Word.',
      },
      {
        q: 'Comment VellumPDF décide-t-il qu’une ligne devient un titre plutôt qu’un simple paragraphe ?',
        a: 'La taille de police est comparée à celle du corps de texte le plus fréquent du document : une ligne nettement plus grande, sur l’un des trois paliers détectés, devient un titre du niveau correspondant. Les lignes consécutives de même taille et proches les unes des autres sont recollées en un seul paragraphe, pour ne pas fragmenter une phrase qui déborde sur plusieurs lignes.',
      },
    ],
    de: [
      {
        q: 'Behält das in Word umgewandelte PDF genau dieselbe Seitengestaltung?',
        a: 'Nein, es handelt sich um einen Export des Inhalts, nicht um eine originalgetreue Kopie des Layouts: Spalten, Tabellen, Bilder und die genaue Positionierung werden nicht übernommen. VellumPDF übernimmt dagegen den Text und leitet daraus eine Struktur ab — Überschriftenebenen, Absätze, Fett und Kursiv — mit einem Seitenumbruch zwischen jeder PDF-Seite.',
      },
      {
        q: 'Lässt sich die erhaltene Datei in Word öffnen, oder braucht es eine bestimmte Software?',
        a: 'Die erzeugte Datei ist ein Standard-.docx, direkt bearbeitbar in Microsoft Word, LibreOffice oder Pages. Es ist keine zusätzliche Software erforderlich.',
      },
      {
        q: 'Bietet VellumPDF auch die umgekehrte Umwandlung, von Word zu PDF, an?',
        a: 'Ja, mit einem eigenen Werkzeug: «Office in PDF» wandelt .docx-, .xlsx- und .pptx-Dateien in PDF um, ebenfalls in Ihrem Browser. Das vorliegende Werkzeug arbeitet nur in Richtung PDF zu Word.',
      },
          {
        q: 'Was passiert, wenn ich ein gescanntes PDF ohne auswählbaren Text umwandle?',
        a: 'Die Umwandlung bricht mit einem Hinweis ab, dass kein Text extrahiert werden konnte, wahrscheinlich weil es sich um ein aus Bildern bestehendes Dokument handelt. Ein Link führt direkt zur Texterkennung (OCR): Sobald das PDF durchsuchbar gemacht wurde, können Sie hierher zurückkehren und die Umwandlung erneut starten.',
      },
      {
        q: 'Kann ich nur bestimmte Seiten statt des ganzen Dokuments umwandeln?',
        a: 'Ja, ein Feld für den Seitenbereich erlaubt zum Beispiel die Eingabe 1-3, 5, 8-10; leer gelassen wird das gesamte Dokument umgewandelt. Während der Extraktion zeigt der Fortschritt die jeweils aktuelle Seite an, bevor die Word-Datei zusammengestellt wird.',
      },
      {
        q: 'Wie entscheidet VellumPDF, ob eine Zeile zu einer Überschrift wird statt zu einem einfachen Absatz?',
        a: 'Die Schriftgrösse wird mit der häufigsten Grösse des Fliesstexts im Dokument verglichen: Eine deutlich grössere Zeile, auf einer von drei erkannten Stufen, wird zur Überschrift der entsprechenden Ebene. Aufeinanderfolgende Zeilen gleicher Grösse, die nahe beieinander stehen, werden zu einem einzigen Absatz zusammengefügt, damit ein über mehrere Zeilen laufender Satz nicht zerstückelt wird.',
      },
    ],
    it: [
      {
        q: 'Il PDF convertito in Word mantiene esattamente la stessa impaginazione?',
        a: 'No, si tratta di un’esportazione del contenuto, non di una copia fedele dell’impaginazione: colonne, tabelle, immagini e posizionamento esatto non vengono riprodotti. VellumPDF recupera invece il testo e ne deduce una struttura — livelli di titolo, paragrafi, grassetto e corsivo — con un’interruzione di pagina tra ogni pagina del PDF.',
      },
      {
        q: 'Il file ottenuto si apre in Word o serve un software specifico?',
        a: 'Il file prodotto è un .docx standard, direttamente modificabile in Microsoft Word, LibreOffice o Pages. Non serve alcun software aggiuntivo.',
      },
      {
        q: 'VellumPDF offre anche la conversione inversa, da Word a PDF?',
        a: 'Sì, con uno strumento distinto: «Office in PDF» converte i file .docx, .xlsx e .pptx in PDF, sempre nel Suo browser. Questo strumento lavora solo nel senso da PDF a Word.',
      },
          {
        q: 'Cosa succede se converto un PDF scansionato, senza testo selezionabile?',
        a: 'La conversione si interrompe con un messaggio che spiega che non è stato possibile estrarre alcun testo, probabilmente perché si tratta di un documento composto da immagini. Un link porta direttamente allo strumento di riconoscimento del testo (OCR): una volta reso ricercabile il PDF, può tornare qui e riavviare la conversione.',
      },
      {
        q: 'Posso convertire solo alcune pagine invece dell’intero documento?',
        a: 'Sì, un campo per l’intervallo di pagine permette di indicare ad esempio 1-3, 5, 8-10; lasciato vuoto, converte l’intero documento. L’avanzamento mostra la pagina in corso durante l’estrazione, prima della composizione del file Word.',
      },
      {
        q: 'Come decide VellumPDF che una riga diventa un titolo invece di un semplice paragrafo?',
        a: 'La dimensione del carattere viene confrontata con quella del corpo di testo più frequente nel documento: una riga nettamente più grande, su uno dei tre livelli rilevati, diventa un titolo del livello corrispondente. Le righe consecutive della stessa dimensione e vicine tra loro vengono riunite in un unico paragrafo, per non frammentare una frase che continua su più righe.',
      },
    ],
    en: [
      {
        q: 'Does the PDF converted to Word keep exactly the same layout?',
        a: 'No, this is an export of the content, not a faithful copy of the layout: columns, tables, images and exact positioning are not reproduced. VellumPDF instead takes the text and infers a structure from it — heading levels, paragraphs, bold and italic — with a page break between each PDF page.',
      },
      {
        q: 'Does the resulting file open in Word, or do I need specific software?',
        a: 'The file produced is a standard .docx, directly editable in Microsoft Word, LibreOffice or Pages. No extra software is required.',
      },
      {
        q: 'Does VellumPDF also offer the reverse conversion, from Word to PDF?',
        a: 'Yes, with a separate tool: Office to PDF converts .docx, .xlsx and .pptx files to PDF, again inside your browser. This tool only works in the PDF-to-Word direction.',
      },
          {
        q: 'What happens if I convert a scanned PDF with no selectable text?',
        a: 'The conversion stops with a message explaining that no text could be extracted, likely because the document is made of images. A link leads straight to the text recognition (OCR) tool — once the PDF has been made searchable, you can come back here and run the conversion again.',
      },
      {
        q: 'Can I convert only certain pages instead of the whole document?',
        a: 'Yes, a page range field lets you enter something like 1-3, 5, 8-10; left empty, it converts the whole document. Progress shows the current page during extraction, before the Word file is composed.',
      },
      {
        q: 'How does VellumPDF decide that a line becomes a heading rather than a plain paragraph?',
        a: 'Font size is compared against the most common size in the document’s body text: a line that is noticeably larger, matching one of three detected tiers, becomes a heading at the corresponding level. Consecutive lines of the same size that sit close together are merged back into a single paragraph, so a sentence wrapping across several lines isn’t fragmented.',
      },
    ],
    es: [
      {
        q: '¿El PDF convertido a Word conserva exactamente la misma maquetación?',
        a: 'No, se trata de una exportación del contenido, no de una copia fiel de la maquetación: las columnas, las tablas, las imágenes y la posición exacta no se reproducen. VellumPDF, en cambio, recupera el texto y deduce de él una estructura — niveles de título, párrafos, negrita y cursiva — con un salto de página entre cada página del PDF.',
      },
      {
        q: '¿El archivo obtenido se abre en Word o hace falta un software específico?',
        a: 'El archivo producido es un .docx estándar, directamente editable en Microsoft Word, LibreOffice o Pages. No hace falta ningún software adicional.',
      },
      {
        q: '¿VellumPDF también ofrece la conversión inversa, de Word a PDF?',
        a: 'Sí, con una herramienta distinta: «Office a PDF» convierte los archivos .docx, .xlsx y .pptx en PDF, también en su navegador. Esta herramienta solo trabaja en el sentido de PDF a Word.',
      },
      {
        q: '¿Qué ocurre si convierto un PDF escaneado, sin texto seleccionable?',
        a: 'La conversión se detiene con un mensaje que explica que no se pudo extraer ningún texto, probablemente porque se trata de un documento compuesto de imágenes. Un enlace lleva directamente a la herramienta de reconocimiento de texto (OCR): una vez que el PDF se haya vuelto buscable, puede volver aquí y relanzar la conversión.',
      },
      {
        q: '¿Puedo convertir solo algunas páginas en lugar de todo el documento?',
        a: 'Sí, un campo de rango de páginas permite indicar por ejemplo 1-3, 5, 8-10; dejado vacío, convierte todo el documento. El progreso muestra la página en curso durante la extracción, antes de la composición del archivo Word.',
      },
      {
        q: '¿Cómo decide VellumPDF que una línea se convierte en un título en lugar de un simple párrafo?',
        a: 'El tamaño de fuente se compara con el del cuerpo de texto más frecuente del documento: una línea netamente mayor, en uno de los tres niveles detectados, se convierte en un título del nivel correspondiente. Las líneas consecutivas del mismo tamaño y próximas entre sí se vuelven a unir en un solo párrafo, para no fragmentar una frase que se extiende en varias líneas.',
      },
    ],
    pt: [
      {
        q: 'O PDF convertido para Word mantém exatamente a mesma diagramação?',
        a: 'Não, trata-se de uma exportação do conteúdo, não de uma cópia fiel da diagramação: as colunas, as tabelas, as imagens e a posição exata não são reproduzidas. O VellumPDF, por outro lado, recupera o texto e deduz dele uma estrutura — níveis de título, parágrafos, negrito e itálico — com uma quebra de página entre cada página do PDF.',
      },
      {
        q: 'O arquivo obtido abre no Word ou é preciso um programa específico?',
        a: 'O arquivo produzido é um .docx padrão, diretamente editável no Microsoft Word, no LibreOffice ou no Pages. Nenhum programa adicional é necessário.',
      },
      {
        q: 'O VellumPDF também oferece a conversão inversa, de Word para PDF?',
        a: 'Sim, com uma ferramenta separada: «Office para PDF» converte os arquivos .docx, .xlsx e .pptx em PDF, também no seu navegador. Esta ferramenta só trabalha no sentido de PDF para Word.',
      },
      {
        q: 'O que acontece se eu converter um PDF digitalizado, sem texto selecionável?',
        a: 'A conversão para com uma mensagem que explica que nenhum texto pôde ser extraído, provavelmente porque se trata de um documento composto de imagens. Um link leva diretamente à ferramenta de reconhecimento de texto (OCR): depois que o PDF se tornar pesquisável, você pode voltar aqui e executar a conversão de novo.',
      },
      {
        q: 'Posso converter só algumas páginas em vez do documento inteiro?',
        a: 'Sim, um campo de intervalo de páginas permite indicar, por exemplo, 1-3, 5, 8-10; se ficar vazio, o documento inteiro é convertido. O progresso mostra a página em curso durante a extração, antes da composição do arquivo Word.',
      },
      {
        q: 'Como o VellumPDF decide que uma linha vira um título em vez de um simples parágrafo?',
        a: 'O tamanho da fonte é comparado com o do corpo de texto mais frequente do documento: uma linha claramente maior, em um dos três níveis detectados, vira um título do nível correspondente. As linhas consecutivas do mesmo tamanho e próximas entre si são reunidas em um único parágrafo, para não fragmentar uma frase que se estende por várias linhas.',
      },
    ],
    hi: [
      {
        q: 'क्या Word में बदली गई PDF ठीक वही लेआउट रखती है?',
        a: 'नहीं, यह सामग्री का एक्सपोर्ट है, लेआउट की हूबहू प्रति नहीं: स्तंभ, तालिकाएँ, इमेज और सटीक स्थान दोबारा नहीं बनते। इसके बदले VellumPDF टेक्स्ट उठाता है और उससे एक संरचना निकालता है — शीर्षक के स्तर, अनुच्छेद, बोल्ड और इटैलिक — PDF के हर पृष्ठ के बीच एक पृष्ठ-विराम के साथ।',
      },
      {
        q: 'क्या मिली फ़ाइल Word में खुलती है या किसी ख़ास सॉफ़्टवेयर की ज़रूरत है?',
        a: 'बनी फ़ाइल एक मानक .docx है, जो Microsoft Word, LibreOffice या Pages में सीधे संपादित होती है। किसी अतिरिक्त सॉफ़्टवेयर की ज़रूरत नहीं।',
      },
      {
        q: 'क्या VellumPDF उलटा रूपांतरण, Word से PDF, भी देता है?',
        a: 'हाँ, एक अलग टूल के साथ: Office से PDF, जो .docx, .xlsx और .pptx फ़ाइलों को PDF में बदलता है, हमेशा आपके ब्राउज़र में। यह वाला टूल सिर्फ़ PDF से Word की दिशा में काम करता है।',
      },
      {
        q: 'अगर मैं स्कैन की गई PDF बदलूँ, जिसमें चुनने लायक टेक्स्ट नहीं, तो क्या होता है?',
        a: 'रूपांतरण एक संदेश के साथ रुक जाता है जो बताता है कि कोई टेक्स्ट नहीं निकल सका, संभवतः इसलिए कि दस्तावेज़ इमेज से बना है। एक लिंक सीधे टेक्स्ट पहचान (OCR) टूल तक ले जाता है: PDF खोजने योग्य हो जाने के बाद आप यहाँ लौटकर रूपांतरण दोबारा चला सकते हैं।',
      },
      {
        q: 'क्या मैं पूरे दस्तावेज़ के बजाय सिर्फ़ कुछ पृष्ठ बदल सकता हूँ?',
        a: 'हाँ, पृष्ठ-सीमा का एक फ़ील्ड आपको 1-3, 5, 8-10 जैसा कुछ बताने देता है; खाली छोड़ने पर वह पूरे दस्तावेज़ को बदलता है। निकालते समय प्रगति चल रहे पृष्ठ को दिखाती है, Word फ़ाइल बनने से पहले।',
      },
      {
        q: 'VellumPDF कैसे तय करता है कि कोई पंक्ति शीर्षक बने, सादा अनुच्छेद नहीं?',
        a: 'फ़ॉन्ट आकार की तुलना दस्तावेज़ के सबसे आम मुख्य पाठ से की जाती है: जो पंक्ति साफ़ तौर पर बड़ी हो, पहचाने गए तीन पायदानों में से किसी पर, वह उसी स्तर का शीर्षक बनती है। एक ही आकार की और एक-दूसरे के पास की लगातार पंक्तियाँ एक ही अनुच्छेद में जोड़ दी जाती हैं, ताकि कई पंक्तियों में फैला वाक्य टुकड़ों में न बँटे।',
      },
    ],
    ar: [
      {
        q: 'هل يحتفظ ملف PDF المحوَّل إلى Word بالتنسيق نفسه تمامًا؟',
        a: 'لا، فهو تصدير للمحتوى لا نسخة أمينة من التنسيق: فلا تُستنسخ الأعمدة والجداول والصور والمواضع الدقيقة. أما VellumPDF فيسترجع النص ويستنتج منه بنية — مستويات العناوين والفقرات والخط الغامق والمائل — مع فاصل صفحة بين كل صفحة من ملف PDF.',
      },
      {
        q: 'هل يُفتح الملف الناتج في Word أم يلزم برنامج مخصص؟',
        a: 'الملف الناتج هو .docx قياسي، قابل للتعديل مباشرة في Microsoft Word أو LibreOffice أو Pages. ولا يلزم أي برنامج إضافي.',
      },
      {
        q: 'هل يوفّر VellumPDF أيضًا التحويل العكسي، من Word إلى PDF؟',
        a: 'نعم، بأداة منفصلة: Office إلى PDF، التي تحوّل ملفات .docx و.xlsx و.pptx إلى PDF، دائمًا داخل متصفحك. أما الأداة الحالية فلا تؤدي سوى الاتجاه من PDF إلى Word.',
      },
      {
        q: 'ماذا يحدث إذا حوّلت ملف PDF ممسوحًا ضوئيًا، بلا نص قابل للتحديد؟',
        a: 'يتوقف التحويل برسالة تشرح أنه تعذّر استخراج أي نص، على الأرجح لأن المستند مكوّن من صور. ويقود رابط مباشرة إلى أداة التعرّف على النص (OCR): فبعد أن يصبح ملف PDF قابلًا للبحث، يمكنك العودة إلى هنا وإعادة تشغيل التحويل.',
      },
      {
        q: 'هل يمكنني تحويل بعض الصفحات فقط بدل المستند كله؟',
        a: 'نعم، يتيح حقل نطاق الصفحات إدخال مثلًا 1-3, 5, 8-10؛ وإذا تُرك فارغًا حوّل المستند كله. ويعرض التقدّم الصفحة الجارية أثناء الاستخراج، قبل تركيب ملف Word.',
      },
      {
        q: 'كيف يقرر VellumPDF أن سطرًا يصبح عنوانًا لا مجرد فقرة؟',
        a: 'يُقارَن حجم الخط بحجم متن النص الأكثر شيوعًا في المستند: فالسطر الأكبر بوضوح، على إحدى الدرجات الثلاث المرصودة، يصبح عنوانًا من المستوى المقابل. وتُلصَق الأسطر المتتالية بالحجم نفسه والقريبة من بعضها في فقرة واحدة، حتى لا تتجزأ جملة تمتد على عدة أسطر.',
      },
    ],
    th: [
      {
        q: 'PDF ที่แปลงเป็น Word คงเลย์เอาต์เดิมทุกประการหรือไม่',
        a: 'ไม่ เป็นการส่งออกเนื้อหา ไม่ใช่การคัดลอกเลย์เอาต์ที่ตรงต้นฉบับ คอลัมน์ ตาราง รูปภาพ และตำแหน่งที่แน่นอนจะไม่ถูกทำซ้ำ แต่ VellumPDF เก็บข้อความและอนุมานโครงสร้าง ได้แก่ ระดับหัวเรื่อง ย่อหน้า ตัวหนาและตัวเอียง โดยมีการขึ้นหน้าใหม่ระหว่างแต่ละหน้าของ PDF',
      },
      {
        q: 'ไฟล์ที่ได้เปิดใน Word ได้หรือต้องใช้ซอฟต์แวร์เฉพาะ',
        a: 'ไฟล์ที่สร้างเป็น .docx มาตรฐาน แก้ไขได้โดยตรงใน Microsoft Word, LibreOffice หรือ Pages ไม่ต้องใช้ซอฟต์แวร์เพิ่มเติม',
      },
      {
        q: 'VellumPDF มีการแปลงย้อนกลับ จาก Word เป็น PDF ด้วยหรือไม่',
        a: 'มี ด้วยเครื่องมือแยกต่างหาก คือ Office เป็น PDF ซึ่งแปลงไฟล์ .docx, .xlsx และ .pptx เป็น PDF ในเบราว์เซอร์ของคุณเช่นกัน เครื่องมือนี้ทำเฉพาะทิศทาง PDF เป็น Word',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากฉันแปลง PDF ที่สแกนซึ่งเลือกข้อความไม่ได้',
        a: 'การแปลงหยุดพร้อมข้อความอธิบายว่าดึงข้อความไม่ได้ น่าจะเป็นเพราะเอกสารประกอบด้วยรูปภาพ มีลิงก์ไปยังเครื่องมือรู้จำข้อความ (OCR) โดยตรง เมื่อ PDF ค้นหาได้แล้ว คุณกลับมาที่นี่และเริ่มการแปลงใหม่ได้',
      },
      {
        q: 'แปลงเฉพาะบางหน้าแทนที่จะแปลงทั้งเอกสารได้หรือไม่',
        a: 'ได้ ช่องช่วงหน้าให้ระบุเช่น 1-3, 5, 8-10 หากเว้นว่าง จะแปลงทั้งเอกสาร ความคืบหน้าแสดงหน้าที่กำลังดึงข้อความ ก่อนประกอบไฟล์ Word',
      },
      {
        q: 'VellumPDF ตัดสินว่าบรรทัดใดเป็นหัวเรื่องแทนที่จะเป็นย่อหน้าธรรมดาอย่างไร',
        a: 'ขนาดแบบอักษรถูกเทียบกับขนาดของเนื้อหาที่พบบ่อยที่สุดของเอกสาร บรรทัดที่ใหญ่กว่าอย่างชัดเจน ในหนึ่งในสามขั้นที่ตรวจพบ กลายเป็นหัวเรื่องของระดับที่ตรงกัน บรรทัดต่อเนื่องที่มีขนาดเดียวกันและอยู่ใกล้กันถูกต่อเป็นย่อหน้าเดียว เพื่อไม่ให้ประโยคที่ล้นไปหลายบรรทัดถูกแตกเป็นชิ้น',
      },
    ],
    ja: [
      {
        q: 'Wordに変換したPDFは、まったく同じレイアウトを保ちますか？',
        a: 'いいえ。これは、内容の書き出しで、レイアウトの忠実なコピーではありません。段組み、表、画像、正確な位置は、再現されません。一方、VellumPDFは、テキストを取り出し、そこから構造（見出しの階層、段落、太字、斜体）を推定します。PDFの各ページの間には、改ページが入ります。',
      },
      {
        q: '得られたファイルは、Wordで開けますか？ それとも特別なソフトが必要ですか？',
        a: '作成されるファイルは、標準的な.docxで、Microsoft Word、LibreOffice、Pagesで、そのまま編集できます。追加のソフトは要りません。',
      },
      {
        q: 'VellumPDFには、逆方向の変換（WordからPDF）もありますか？',
        a: 'はい。別のツールで、「OfficeをPDFに変換」が、.docx、.xlsx、.pptxファイルを、同じくお使いのブラウザー内でPDFに変換します。このツールが扱うのは、PDFからWordへの方向だけです。',
      },
      {
        q: '選択できるテキストのない、スキャンしたPDFを変換すると、どうなりますか？',
        a: '変換は、テキストを取り出せなかったという説明のメッセージとともに止まります。おそらく、画像で構成されたドキュメントだからです。リンクが、文字認識（OCR）のツールに直接つながっています。PDFが検索可能になったら、ここに戻って、もう一度変換を実行できます。',
      },
      {
        q: 'ドキュメント全体ではなく、一部のページだけを変換できますか？',
        a: 'はい。ページ範囲の欄に、たとえば「1-3, 5, 8-10」と指定できます。空欄の場合は、ドキュメント全体が変換されます。Wordファイルを組み立てる前の取り出しの間、進行状況に、処理中のページが表示されます。',
      },
      {
        q: 'VellumPDFは、どうやって、ある行を、単なる段落ではなく見出しだと判断しますか？',
        a: 'フォントサイズを、ドキュメントで最も多い本文のサイズと比べます。検出した3つの階層のどれかで、はっきり大きい行は、対応する階層の見出しになります。同じサイズで、互いに近い連続した行は、1つの段落にまとめられ、複数行にまたがる1つの文が、ばらばらにならないようにします。',
      },
    ],
    uk: [
      {
        q: 'Чи PDF, конвертований у Word, зберігає точно ту саму верстку?',
        a: 'Ні, це експорт вмісту, а не вірна копія верстки: колонки, таблиці, зображення та точне розташування не відтворюються. Натомість VellumPDF відновлює текст і виводить із нього структуру (рівні заголовків, абзаци, напівжирний і курсив) із розривом сторінки між кожною сторінкою PDF.',
      },
      {
        q: 'Чи отриманий файл відкривається у Word, чи потрібна окрема програма?',
        a: 'Створений файл — це стандартний .docx, який безпосередньо можна редагувати в Microsoft Word, LibreOffice чи Pages. Жодної додаткової програми не потрібно.',
      },
      {
        q: 'Чи пропонує VellumPDF також зворотну конвертацію, із Word у PDF?',
        a: 'Так, окремим інструментом: «Office у PDF», який конвертує файли .docx, .xlsx і .pptx у PDF, також у Вашому браузері. Цей інструмент робить лише напрям PDF у Word.',
      },
      {
        q: 'Що буде, якщо я конвертую відсканований PDF без тексту, придатного для виділення?',
        a: 'Конвертація зупиняється з повідомленням, що жодного тексту не вдалося витягти, імовірно, тому що це документ, складений із зображень. Посилання веде безпосередньо до інструмента розпізнавання тексту (OCR): коли PDF стане придатним для пошуку, Ви можете повернутися сюди й знову запустити конвертацію.',
      },
      {
        q: 'Чи можна конвертувати лише деякі сторінки, а не весь документ?',
        a: 'Так, поле діапазону сторінок дає змогу вказати, наприклад, 1-3, 5, 8-10; якщо залишити порожнім, воно конвертує весь документ. Прогрес показує поточну сторінку під час витягнення, перед складанням файлу Word.',
      },
      {
        q: 'Як VellumPDF вирішує, що рядок стає заголовком, а не просто абзацом?',
        a: 'Розмір шрифту порівнюється з розміром найпоширенішого основного тексту документа: рядок, помітно більший, на одному з трьох виявлених щаблів, стає заголовком відповідного рівня. Послідовні рядки однакового розміру, що близько розташовані, склеюються в один абзац, щоб не дробити речення, яке переходить на кілька рядків.',
      },
    ],
    ko: [
      {
        q: 'Word로 변환한 PDF는 레이아웃이 완전히 똑같이 유지되나요?',
        a: '아니요, 레이아웃을 충실하게 복사하는 것이 아니라 내용을 내보내는 것입니다. 단, 표, 이미지, 정확한 위치는 재현되지 않습니다. 대신 VellumPDF는 텍스트를 가져와서 제목 단계, 문단, 굵게, 기울임 같은 구조를 추정하며, PDF의 각 페이지 사이에 페이지 나누기를 넣습니다.',
      },
      {
        q: '만들어진 파일은 Word에서 열리나요, 아니면 별도의 프로그램이 필요한가요?',
        a: '만들어지는 파일은 표준 .docx이며 Microsoft Word, LibreOffice, Pages에서 바로 편집할 수 있습니다. 추가 프로그램은 필요 없습니다.',
      },
      {
        q: 'VellumPDF는 Word를 PDF로 바꾸는 반대 방향 변환도 제공하나요?',
        a: '네, 별도의 도구로 제공합니다. 「Office를 PDF로」는 .docx, .xlsx, .pptx 파일을 마찬가지로 브라우저에서 PDF로 변환합니다. 이 도구는 PDF에서 Word 방향으로만 작동합니다.',
      },
      {
        q: '선택할 수 있는 텍스트가 없는 스캔한 PDF를 변환하면 어떻게 되나요?',
        a: '변환이 중단되며, 이미지로 이루어진 문서일 가능성이 높아 텍스트를 추출할 수 없었다는 메시지가 나타납니다. 링크를 따라 텍스트 인식(OCR) 도구로 바로 이동할 수 있으며, PDF를 검색 가능하게 만든 뒤 이곳으로 돌아와 변환을 다시 실행하면 됩니다.',
      },
      {
        q: '문서 전체가 아니라 일부 페이지만 변환할 수 있나요?',
        a: '네, 페이지 범위 입력란에 예를 들어 1-3, 5, 8-10을 입력할 수 있으며, 비워 두면 문서 전체가 변환됩니다. 진행 상황에는 Word 파일을 구성하기 전 추출 단계에서 처리 중인 페이지가 표시됩니다.',
      },
      {
        q: 'VellumPDF는 어떤 줄을 단순한 문단이 아니라 제목으로 판단하나요?',
        a: '글꼴 크기를 문서에서 가장 많은 본문의 크기와 비교합니다. 감지된 세 단계 중 하나에 해당하는, 눈에 띄게 큰 줄이 해당 단계의 제목이 됩니다. 크기가 같고 서로 가까이 있는 연속된 줄은 하나의 문단으로 묶여, 여러 줄에 걸친 문장이 쪼개지지 않게 합니다.',
      },
    ],
    ru: [
      {
        q: 'Сохраняет ли PDF, преобразованный в Word, ту же самую вёрстку?',
        a: 'Нет, это экспорт содержимого, а не точная копия вёрстки: колонки, таблицы, изображения и точное расположение не воспроизводятся. VellumPDF же извлекает текст и выводит из него структуру — уровни заголовков, абзацы, полужирное начертание и курсив — с разрывом страницы между страницами PDF.',
      },
      {
        q: 'Открывается ли полученный файл в Word или нужна специальная программа?',
        a: 'Созданный файл — стандартный .docx, который напрямую редактируется в Microsoft Word, LibreOffice или Pages. Никаких дополнительных программ не требуется.',
      },
      {
        q: 'Предлагает ли VellumPDF и обратное преобразование — из Word в PDF?',
        a: 'Да, отдельным инструментом: «Office в PDF», который преобразует файлы .docx, .xlsx и .pptx в PDF, тоже в вашем браузере. Этот инструмент делает только направление «PDF в Word».',
      },
      {
        q: 'Что будет, если преобразовать отсканированный PDF без выделяемого текста?',
        a: 'Преобразование останавливается с сообщением о том, что извлечь текст не удалось, вероятно, потому что документ состоит из изображений. Ссылка ведёт прямо к инструменту распознавания текста (OCR): когда PDF станет доступным для поиска, можно вернуться сюда и снова запустить преобразование.',
      },
      {
        q: 'Можно ли преобразовать только некоторые страницы, а не весь документ?',
        a: 'Да, поле диапазона страниц позволяет указать, например, 1-3, 5, 8-10; если оставить пустым, преобразуется весь документ. Ход выполнения показывает текущую страницу во время извлечения, до сборки файла Word.',
      },
      {
        q: 'Как VellumPDF решает, что строка становится заголовком, а не просто абзацем?',
        a: 'Размер шрифта сравнивается с размером наиболее частого основного текста документа: строка заметно крупнее, на одной из трёх найденных ступеней, становится заголовком соответствующего уровня. Последовательные строки одного размера, расположенные близко друг к другу, склеиваются в один абзац, чтобы не дробить фразу, которая переходит на несколько строк.',
      },
    ],
    zh: [
      {
        q: '转换为 Word 的 PDF，会保持完全相同的版式吗？',
        a: '不会，这只是对内容的导出，而不是对版式的忠实复制：分栏、表格、图片和精确的定位都不会被还原。不过，VellumPDF 会取回文字，并从中推断出结构——标题级别、段落、粗体和斜体——并且在 PDF 的每一页之间，加上分页符。',
      },
      {
        q: '得到的文件能在 Word 中打开吗，还是需要特定的软件？',
        a: '生成的文件是标准的 .docx，可以直接在 Microsoft Word、LibreOffice 或 Pages 中修改。无需任何额外的软件。',
      },
      {
        q: 'VellumPDF 也提供反向转换，即从 Word 转为 PDF 吗？',
        a: '提供，用另一个独立的工具：“Office 转 PDF”，它会把 .docx、.xlsx 和 .pptx 文件转换为 PDF，同样在您的浏览器中进行。当前这个工具只做从 PDF 到 Word 的方向。',
      },
      {
        q: '如果我转换的是没有可选中文字的扫描 PDF，会怎样？',
        a: '转换会停止，并给出一条消息，说明无法提取任何文字，很可能是因为文档由图像组成。一个链接会直接指向文字识别（OCR）工具：让 PDF 变得可以搜索之后，您就可以回到这里，重新开始转换。',
      },
      {
        q: '我可以只转换某几页，而不是整个文档吗？',
        a: '可以，一个页码范围输入框，可以填写例如 1-3, 5, 8-10；留空则转换整个文档。在提取期间，进度会显示当前的页面，之后才会生成 Word 文件。',
      },
      {
        q: 'VellumPDF 如何决定一行文字是标题，而不是普通的段落？',
        a: '字号会与文档中最常见的正文字号相比较：明显更大、且属于所检测到的三个档次之一的一行，会变成相应级别的标题。连续的、字号相同且彼此靠近的行，会被重新粘合成一个段落，以免把跨了好几行的一个句子拆碎。',
      },
    ],
    pl: [
      {
        q: 'Czy plik PDF przekonwertowany na Word zachowuje dokładnie ten sam układ?',
        a: 'Nie, to eksport treści, a nie wierna kopia układu: kolumny, tabele, obrazy i dokładna pozycja nie są odtwarzane. VellumPDF natomiast odzyskuje tekst i wnioskuje z niego strukturę — poziomy nagłówków, akapity, pogrubienie i kursywę — z podziałem strony między każdą stroną pliku PDF.',
      },
      {
        q: 'Czy uzyskany plik otwiera się w Wordzie, czy potrzebny jest specjalny program?',
        a: 'Uzyskany plik to standardowy .docx, bezpośrednio edytowalny w Microsoft Word, LibreOffice lub Pages. Żaden dodatkowy program nie jest potrzebny.',
      },
      {
        q: 'Czy VellumPDF oferuje też odwrotną konwersję, z Worda na PDF?',
        a: 'Tak, osobnym narzędziem: „Office na PDF” konwertuje pliki .docx, .xlsx i .pptx na PDF, również w Twojej przeglądarce. To narzędzie działa tylko w kierunku z PDF na Word.',
      },
      {
        q: 'Co się dzieje, jeśli przekonwertuję zeskanowany plik PDF, bez zaznaczalnego tekstu?',
        a: 'Konwersja zatrzymuje się z komunikatem wyjaśniającym, że żaden tekst nie mógł zostać wyodrębniony, prawdopodobnie dlatego, że to dokument złożony z obrazów. Link prowadzi bezpośrednio do narzędzia rozpoznawania tekstu (OCR): gdy plik PDF stanie się przeszukiwalny, możesz tu wrócić i ponownie wykonać konwersję.',
      },
      {
        q: 'Czy mogę przekonwertować tylko niektóre strony zamiast całego dokumentu?',
        a: 'Tak, pole zakresu stron pozwala wskazać na przykład 1-3, 5, 8-10; jeśli pozostanie puste, konwertowany jest cały dokument. Postęp pokazuje bieżącą stronę podczas wyodrębniania, przed złożeniem pliku Word.',
      },
      {
        q: 'Jak VellumPDF decyduje, że linia staje się nagłówkiem, a nie zwykłym akapitem?',
        a: 'Rozmiar czcionki jest porównywany z najczęstszym rozmiarem tekstu głównego dokumentu: linia wyraźnie większa, w jednym z trzech wykrytych poziomów, staje się nagłówkiem odpowiedniego poziomu. Kolejne linie tego samego rozmiaru i blisko siebie są łączone w jeden akapit, aby nie fragmentować zdania rozciągniętego na kilka linii.',
      },
    ],
    tr: [
      {
        q: 'Word’e dönüştürülen PDF tam olarak aynı sayfa düzenini koruyor mu?',
        a: 'Hayır, bu içeriğin bir dışa aktarımıdır, sayfa düzeninin sadık bir kopyası değil: sütunlar, tablolar, görseller ve tam konum yeniden üretilmez. VellumPDF ise, metni kurtarır ve ondan bir yapı çıkarır — başlık düzeyleri, paragraflar, kalın ve italik — PDF’in her sayfası arasında bir sayfa sonuyla birlikte.',
      },
      {
        q: 'Elde edilen dosya Word’de açılır mı yoksa özel bir program mı gerekir?',
        a: 'Üretilen dosya, Microsoft Word’de, LibreOffice’te veya Pages’te doğrudan düzenlenebilir standart bir .docx’tir. Ek bir program gerekmez.',
      },
      {
        q: 'VellumPDF, Word’den PDF’e ters dönüştürmeyi de sunuyor mu?',
        a: 'Evet, ayrı bir araçla: «Office’ten PDF’e», .docx, .xlsx ve .pptx dosyalarını da tarayıcınızda PDF’e dönüştürür. Bu araç yalnızca PDF’ten Word’e yönünde çalışır.',
      },
      {
        q: 'Seçilebilir metni olmayan, taranmış bir PDF’i dönüştürürsem ne olur?',
        a: 'Dönüştürme, muhtemelen görüntülerden oluşan bir belge olduğu için hiçbir metnin çıkarılamadığını açıklayan bir mesajla durur. Bir bağlantı doğrudan metin tanıma (OCR) aracına götürür: PDF aranabilir hale geldikten sonra buraya dönüp dönüştürmeyi yeniden çalıştırabilirsiniz.',
      },
      {
        q: 'Tüm belge yerine yalnızca bazı sayfaları dönüştürebilir miyim?',
        a: 'Evet, bir sayfa aralığı alanı örneğin 1-3, 5, 8-10 belirtmenize izin verir; boş bırakılırsa tüm belge dönüştürülür. İlerleme, Word dosyası oluşturulmadan önce, çıkarma sırasında geçerli sayfayı gösterir.',
      },
      {
        q: 'VellumPDF bir satırın basit bir paragraf yerine bir başlığa dönüşmesine nasıl karar verir?',
        a: 'Yazı tipi boyutu, belgenin en sık görülen metin gövdesininkiyle karşılaştırılır: tespit edilen üç düzeyden birinde belirgin şekilde daha büyük bir satır, karşılık gelen düzeyde bir başlığa dönüşür. Aynı boyutta ve birbirine yakın ardışık satırlar, birkaç satıra yayılan bir cümleyi parçalamamak için tek bir paragrafta birleştirilir.',
      },
    ],
    id: [
      {
        q: 'Apakah PDF yang dikonversi menjadi Word mempertahankan tata letak yang persis sama?',
        a: 'Tidak, ini adalah ekspor isi, bukan salinan tata letak yang setia: kolom, tabel, gambar, dan posisi persisnya tidak direproduksi. VellumPDF, sebaliknya, mengambil teksnya dan menyimpulkan strukturnya — tingkat judul, paragraf, tebal dan miring — dengan pemisah halaman di antara setiap halaman PDF.',
      },
      {
        q: 'Apakah berkas yang dihasilkan terbuka di Word atau memerlukan perangkat lunak khusus?',
        a: 'Berkas yang dihasilkan adalah .docx standar, dapat langsung diubah di Microsoft Word, LibreOffice, atau Pages. Tidak ada perangkat lunak tambahan yang diperlukan.',
      },
      {
        q: 'Apakah VellumPDF juga menyediakan konversi sebaliknya, dari Word ke PDF?',
        a: 'Ya, dengan alat terpisah: Office ke PDF, yang mengonversi berkas .docx, .xlsx, dan .pptx menjadi PDF, tetap di peramban Anda. Alat ini hanya melakukan arah PDF ke Word.',
      },
      {
        q: 'Apa yang terjadi jika saya mengonversi PDF hasil pindai, tanpa teks yang dapat dipilih?',
        a: 'Konversi berhenti dengan pesan yang menjelaskan bahwa tidak ada teks yang dapat diekstrak, kemungkinan karena dokumen tersebut terdiri dari gambar. Sebuah tautan mengarah langsung ke alat pengenalan teks (OCR): setelah PDF dapat dicari, Anda dapat kembali ke sini dan mengulangi konversi.',
      },
      {
        q: 'Bisakah saya hanya mengonversi halaman tertentu, bukan seluruh dokumen?',
        a: 'Bisa, kolom rentang halaman memungkinkan Anda menuliskan misalnya 1-3, 5, 8-10; jika dibiarkan kosong, seluruh dokumen dikonversi. Progres menampilkan halaman yang sedang diproses selama ekstraksi, sebelum penyusunan berkas Word.',
      },
      {
        q: 'Bagaimana VellumPDF memutuskan bahwa sebuah baris menjadi judul dan bukan sekadar paragraf biasa?',
        a: 'Ukuran font dibandingkan dengan ukuran isi teks yang paling sering muncul dalam dokumen: baris yang jauh lebih besar, pada salah satu dari tiga tingkatan yang terdeteksi, menjadi judul pada tingkat yang sesuai. Baris-baris berurutan dengan ukuran sama dan berdekatan digabungkan menjadi satu paragraf, agar kalimat yang melampaui beberapa baris tidak terpecah.',
      },
    ],
    nl: [
      {
        q: 'Behoudt de naar Word geconverteerde PDF exact dezelfde opmaak?',
        a: 'Nee, het gaat om een export van de inhoud, niet om een getrouwe kopie van de opmaak: kolommen, tabellen, afbeeldingen en de exacte positie worden niet gereproduceerd. VellumPDF haalt daarentegen de tekst op en leidt daaruit een structuur af — titelniveaus, alinea’s, vet en cursief — met een pagina-einde tussen elke pagina van de PDF.',
      },
      {
        q: 'Opent het verkregen bestand in Word, of is er een specifiek programma nodig?',
        a: 'Het geproduceerde bestand is een standaard .docx-bestand, rechtstreeks te bewerken in Microsoft Word, LibreOffice of Pages. Er is geen extra programma nodig.',
      },
      {
        q: 'Biedt VellumPDF ook de omgekeerde conversie aan, van Word naar PDF?',
        a: 'Ja, met een aparte tool: “Office naar PDF” zet .docx-, .xlsx- en .pptx-bestanden om naar PDF, eveneens in uw browser. Deze tool werkt alleen in de richting van PDF naar Word.',
      },
      {
        q: 'Wat gebeurt er als ik een gescande PDF converteer, zonder selecteerbare tekst?',
        a: 'De conversie stopt met een bericht dat uitlegt dat er geen tekst kon worden geëxtraheerd, waarschijnlijk omdat het om een document bestaande uit afbeeldingen gaat. Een link leidt rechtstreeks naar de tool voor tekstherkenning (OCR): zodra de PDF doorzoekbaar is geworden, kunt u hierheen terugkeren en de conversie opnieuw uitvoeren.',
      },
      {
        q: 'Kan ik alleen bepaalde pagina’s converteren in plaats van het hele document?',
        a: 'Ja, met een veld voor het paginabereik kunt u bijvoorbeeld 1-3, 5, 8-10 opgeven; blijft het leeg, dan wordt het hele document geconverteerd. De voortgang toont de lopende pagina tijdens de extractie, vóór het samenstellen van het Word-bestand.',
      },
      {
        q: 'Hoe bepaalt VellumPDF dat een regel een titel wordt in plaats van een gewone alinea?',
        a: 'De lettergrootte wordt vergeleken met die van de meest voorkomende hoofdtekst van het document: een duidelijk grotere regel, op een van de drie gedetecteerde niveaus, wordt een titel van het overeenkomstige niveau. Opeenvolgende regels van dezelfde grootte die dicht bij elkaar staan, worden samengevoegd tot één alinea, om een zin die over meerdere regels loopt niet te versnipperen.',
      },
    ],
    vi: [
      {
        q: 'PDF sau khi chuyển sang Word có giữ nguyên y hệt bố cục không?',
        a: 'Không, đây là bản xuất nội dung, không phải bản sao chính xác của bố cục: các cột, bảng, hình ảnh và vị trí chính xác không được tái tạo. Thay vào đó, VellumPDF lấy văn bản và suy ra từ đó một cấu trúc — các cấp tiêu đề, đoạn văn, in đậm và in nghiêng — kèm ngắt trang giữa mỗi trang PDF.',
      },
      {
        q: 'Tệp thu được có mở được trong Word không, hay cần phần mềm riêng?',
        a: 'Tệp tạo ra là một tệp .docx chuẩn, có thể chỉnh sửa trực tiếp trong Microsoft Word, LibreOffice hay Pages. Không cần thêm phần mềm nào khác.',
      },
      {
        q: 'VellumPDF có cung cấp chiều chuyển đổi ngược, từ Word sang PDF, không?',
        a: 'Có, với một công cụ riêng: Office sang PDF, chuyển các tệp .docx, .xlsx và .pptx sang PDF, cũng ngay trên trình duyệt của bạn. Công cụ hiện tại chỉ hoạt động theo chiều PDF sang Word.',
      },
      {
        q: 'Điều gì xảy ra nếu tôi chuyển đổi một PDF đã quét, không có văn bản có thể chọn?',
        a: 'Việc chuyển đổi dừng lại với một thông báo giải thích rằng không thể trích xuất được văn bản nào, có thể vì tài liệu được tạo từ các ảnh. Một liên kết dẫn thẳng đến công cụ nhận dạng văn bản (OCR): một khi PDF đã có thể tìm kiếm được, bạn có thể quay lại đây và chạy lại việc chuyển đổi.',
      },
      {
        q: 'Tôi có thể chỉ chuyển đổi một số trang thay vì toàn bộ tài liệu không?',
        a: 'Có, một ô nhập khoảng trang cho phép bạn ghi ví dụ như 1-3, 5, 8-10; để trống, toàn bộ tài liệu sẽ được chuyển đổi. Thanh tiến trình hiển thị trang đang xử lý trong lúc trích xuất, trước khi tệp Word được tạo ra.',
      },
      {
        q: 'VellumPDF quyết định một dòng trở thành tiêu đề thay vì một đoạn văn thường như thế nào?',
        a: 'Cỡ chữ được so sánh với cỡ chữ phổ biến nhất của phần nội dung trong tài liệu: một dòng lớn hơn rõ rệt, khớp với một trong ba bậc được phát hiện, trở thành tiêu đề ở cấp tương ứng. Các dòng liên tiếp có cùng cỡ chữ và nằm gần nhau được ghép lại thành một đoạn văn duy nhất, để tránh chia nhỏ một câu trải dài trên nhiều dòng.',
      },
    ],
  },
  'pdf-vers-excel': {
    fr: [
      {
        q: 'Comment VellumPDF détecte-t-il les tableaux dans un PDF ?',
        a: 'L’outil repère les colonnes à partir de la position des textes sur la page, en particulier les gouttières qui se répètent d’une ligne à l’autre. Un aperçu affiche les rangées détectées avant le téléchargement, pour vérifier le résultat.',
      },
      {
        q: 'Puis-je obtenir un fichier CSV plutôt qu’un fichier Excel ?',
        a: 'Oui, vous choisissez entre un classeur Excel (.xlsx), avec une feuille par page du PDF, ou un fichier CSV utilisant le point-virgule attendu par Excel en Suisse. Les montants écrits à la suisse, comme 1’234.50, sont reconnus comme des nombres.',
      },
      {
        q: 'Que se passe-t-il si mon PDF ne contient pas un vrai tableau avec des lignes bien alignées ?',
        a: 'Un document sans grille régulière peut être exporté ligne par ligne plutôt qu’en colonnes précises. La détection reste locale, gratuite et sans envoi du fichier à un serveur, quel que soit le résultat obtenu.',
      },
          {
        q: 'Que se passe-t-il si le tableau que je veux extraire provient d’un PDF scanné ?',
        a: 'Si le PDF ne contient aucun texte sélectionnable — un scan composé d’images —, l’analyse s’arrête avec un message l’indiquant : aucune donnée ne peut être extraite sans couche de texte. Il faut d’abord passer le document par la reconnaissance de texte (OCR), puis revenir ici avec le PDF rendu cherchable.',
      },
      {
        q: 'Une cellule fusionnée ou une rangée écrite sur deux lignes peut-elle perturber le résultat ?',
        a: 'Oui : les colonnes sont reconnues quand un même alignement revient sur au moins 30 % des lignes de la page, avec une tolérance de quelques points. Une cellule fusionnée casse cette répétition, et un enregistrement qui déborde sur deux lignes de texte devient deux rangées distinctes dans l’export — l’aperçu avant téléchargement sert justement à repérer ce genre de découpage.',
      },
      {
        q: 'Puis-je inclure dans l’export les pages où aucun tableau n’a été détecté ?',
        a: 'Quand certaines pages contiennent un tableau reconnu et d’autres non, une case à cocher apparaît pour ajouter ces dernières à l’export, reprises ligne par ligne plutôt qu’en colonnes. Sans cette case cochée, seules les pages avec un tableau détecté sont exportées.',
      },
    ],
    de: [
      {
        q: 'Wie erkennt VellumPDF Tabellen in einem PDF?',
        a: 'Das Werkzeug ermittelt die Spalten anhand der Textpositionen auf der Seite, insbesondere der Zwischenräume, die sich von Zeile zu Zeile wiederholen. Eine Vorschau zeigt die erkannten Zeilen vor dem Herunterladen, damit Sie das Ergebnis prüfen können.',
      },
      {
        q: 'Kann ich eine CSV-Datei statt einer Excel-Datei erhalten?',
        a: 'Ja, Sie wählen zwischen einer Excel-Arbeitsmappe (.xlsx) mit einem Blatt pro PDF-Seite oder einer CSV-Datei mit dem in der Schweiz üblichen Semikolon. Beträge in Schweizer Schreibweise, wie 1’234.50, werden als Zahlen erkannt.',
      },
      {
        q: 'Was passiert, wenn mein PDF keine echte Tabelle mit sauber ausgerichteten Zeilen enthält?',
        a: 'Ein Dokument ohne regelmässiges Raster kann Zeile für Zeile statt in präzisen Spalten exportiert werden. Die Erkennung bleibt in jedem Fall lokal, kostenlos und ohne Versand der Datei an einen Server.',
      },
          {
        q: 'Was passiert, wenn die Tabelle, die ich extrahieren möchte, aus einem gescannten PDF stammt?',
        a: 'Enthält das PDF keinen auswählbaren Text — ein aus Bildern bestehender Scan —, bricht die Analyse mit einem entsprechenden Hinweis ab: Ohne Textebene können keine Daten extrahiert werden. Das Dokument muss zuerst durch die Texterkennung (OCR) laufen; danach kehren Sie mit dem durchsuchbar gemachten PDF hierher zurück.',
      },
      {
        q: 'Kann eine verbundene Zelle oder ein auf zwei Zeilen geschriebener Datensatz das Ergebnis stören?',
        a: 'Ja: Spalten werden erkannt, wenn sich dieselbe Ausrichtung auf mindestens 30 % der Zeilen einer Seite wiederholt, mit einer Toleranz von wenigen Punkten. Eine verbundene Zelle unterbricht diese Wiederholung, und ein Datensatz, der sich über zwei Textzeilen erstreckt, wird im Export zu zwei getrennten Zeilen — die Vorschau vor dem Herunterladen dient genau dazu, solche Fehlaufteilungen zu erkennen.',
      },
      {
        q: 'Kann ich Seiten ohne erkannte Tabelle in den Export aufnehmen?',
        a: 'Enthalten manche Seiten eine erkannte Tabelle und andere nicht, erscheint ein Kontrollkästchen, um Letztere zusätzlich in den Export aufzunehmen, Zeile für Zeile statt in Spalten. Ohne dieses Häkchen werden nur die Seiten mit erkannter Tabelle exportiert.',
      },
    ],
    it: [
      {
        q: 'Come rileva VellumPDF le tabelle in un PDF?',
        a: 'Lo strumento individua le colonne dalla posizione dei testi sulla pagina, in particolare dagli spazi che si ripetono da una riga all’altra. Un’anteprima mostra le righe rilevate prima del download, per verificare il risultato.',
      },
      {
        q: 'Posso ottenere un file CSV invece di un file Excel?',
        a: 'Sì, può scegliere tra una cartella di lavoro Excel (.xlsx), con un foglio per ogni pagina del PDF, oppure un file CSV con il punto e virgola atteso da Excel in Svizzera. Gli importi scritti alla svizzera, come 1’234.50, vengono riconosciuti come numeri.',
      },
      {
        q: 'Cosa succede se il mio PDF non contiene una vera tabella con righe ben allineate?',
        a: 'Un documento privo di una griglia regolare può essere esportato riga per riga anziché in colonne precise. Il rilevamento resta comunque locale, gratuito e senza invio del file a un server, qualunque sia il risultato ottenuto.',
      },
          {
        q: 'Cosa succede se la tabella che voglio estrarre proviene da un PDF scansionato?',
        a: 'Se il PDF non contiene testo selezionabile — una scansione composta da immagini —, l’analisi si interrompe con un messaggio che lo segnala: senza uno strato di testo non è possibile estrarre alcun dato. Occorre prima far passare il documento dal riconoscimento del testo (OCR) e poi tornare qui con il PDF reso ricercabile.',
      },
      {
        q: 'Una cella unita o una riga scritta su due righe di testo possono compromettere il risultato?',
        a: 'Sì: le colonne vengono riconosciute quando lo stesso allineamento si ripete su almeno il 30 % delle righe della pagina, con una tolleranza di pochi punti. Una cella unita interrompe questa ripetizione, e un record che si estende su due righe di testo diventa due righe distinte nell’esportazione — l’anteprima prima del download serve proprio a individuare questo tipo di suddivisione errata.',
      },
      {
        q: 'Posso includere nell’esportazione le pagine dove non è stata rilevata alcuna tabella?',
        a: 'Quando alcune pagine contengono una tabella riconosciuta e altre no, compare una casella da spuntare per aggiungere queste ultime all’esportazione, riprese riga per riga anziché in colonne. Senza spuntare questa casella, vengono esportate solo le pagine con una tabella rilevata.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF detect tables inside a PDF?',
        a: 'The tool identifies columns from where the text sits on the page, particularly the gutters that repeat from one line to the next. A preview shows the detected rows before download, so you can check the result.',
      },
      {
        q: 'Can I get a CSV file instead of an Excel file?',
        a: 'Yes, you can choose between an Excel workbook (.xlsx), with one sheet per PDF page, or a CSV file using the semicolon Excel expects in Switzerland. Amounts written the Swiss way, such as 1’234.50, are recognized as numbers.',
      },
      {
        q: 'What happens if my PDF doesn’t contain a real table with cleanly aligned rows?',
        a: 'A document without a regular grid can be exported line by line instead of in precise columns. Detection remains local, free and with no file ever sent to a server, whatever the result turns out to be.',
      },
          {
        q: 'What happens if the table I want to extract comes from a scanned PDF?',
        a: 'If the PDF has no selectable text — a scan made of images —, analysis stops with a message saying so: no data can be extracted without a text layer. The document needs to go through text recognition (OCR) first, then come back here once the PDF has been made searchable.',
      },
      {
        q: 'Can a merged cell or a record written across two lines throw off the result?',
        a: 'Yes: columns are recognized when the same alignment repeats across at least 30 % of a page’s lines, with a tolerance of a few points. A merged cell breaks that repetition, and a record spanning two lines of text becomes two separate rows in the export — the preview before download exists precisely to catch this kind of misalignment.',
      },
      {
        q: 'Can I include pages where no table was detected in the export?',
        a: 'When some pages contain a recognized table and others don’t, a checkbox appears to add the latter to the export, taken line by line instead of in columns. Without checking it, only pages with a detected table are exported.',
      },
    ],
    es: [
      {
        q: '¿Cómo detecta VellumPDF las tablas en un PDF?',
        a: 'La herramienta identifica las columnas a partir de la posición de los textos en la página, en particular los pasillos que se repiten de una línea a otra. Una vista previa muestra las filas detectadas antes de la descarga, para verificar el resultado.',
      },
      {
        q: '¿Puedo obtener un archivo CSV en lugar de un archivo Excel?',
        a: 'Sí, puede elegir entre un libro Excel (.xlsx), con una hoja por página del PDF, o un archivo CSV que usa el punto y coma esperado por Excel en Suiza. Los importes escritos a la suiza, como 1’234.50, se reconocen como números.',
      },
      {
        q: '¿Qué ocurre si mi PDF no contiene una tabla real con filas bien alineadas?',
        a: 'Un documento sin una cuadrícula regular puede exportarse línea por línea en lugar de en columnas precisas. La detección sigue siendo local, gratuita y sin envío del archivo a un servidor, sea cual sea el resultado obtenido.',
      },
      {
        q: '¿Qué ocurre si la tabla que quiero extraer proviene de un PDF escaneado?',
        a: 'Si el PDF no contiene ningún texto seleccionable — un escaneo compuesto de imágenes —, el análisis se detiene con un mensaje que lo indica: no se puede extraer ningún dato sin una capa de texto. Hay que pasar primero el documento por el reconocimiento de texto (OCR), y luego volver aquí con el PDF vuelto buscable.',
      },
      {
        q: '¿Una celda combinada o una fila escrita en dos líneas puede alterar el resultado?',
        a: 'Sí: las columnas se reconocen cuando una misma alineación se repite en al menos el 30 % de las líneas de la página, con una tolerancia de unos pocos puntos. Una celda combinada rompe esa repetición, y un registro que se extiende en dos líneas de texto se convierte en dos filas distintas en la exportación — la vista previa antes de la descarga sirve precisamente para detectar este tipo de división.',
      },
      {
        q: '¿Puedo incluir en la exportación las páginas donde no se detectó ninguna tabla?',
        a: 'Cuando algunas páginas contienen una tabla reconocida y otras no, aparece una casilla para añadir estas últimas a la exportación, tomadas línea por línea en lugar de en columnas. Sin marcar esta casilla, solo se exportan las páginas con una tabla detectada.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF detecta as tabelas em um PDF?',
        a: 'A ferramenta identifica as colunas a partir da posição dos textos na página, em especial os corredores que se repetem de uma linha para outra. Uma pré-visualização mostra as linhas detectadas antes do download, para conferir o resultado.',
      },
      {
        q: 'Posso obter um arquivo CSV em vez de um arquivo Excel?',
        a: 'Sim, você pode escolher entre uma pasta de trabalho Excel (.xlsx), com uma planilha por página do PDF, ou um arquivo CSV que usa o ponto e vírgula esperado pelo Excel na Suíça. Os valores escritos no padrão suíço, como 1’234.50, são reconhecidos como números.',
      },
      {
        q: 'O que acontece se o meu PDF não tiver uma tabela de verdade, com linhas bem alinhadas?',
        a: 'Um documento sem uma grade regular pode ser exportado linha por linha em vez de em colunas precisas. A detecção continua local, gratuita e sem envio do arquivo a um servidor, qualquer que seja o resultado obtido.',
      },
      {
        q: 'O que acontece se a tabela que quero extrair vier de um PDF digitalizado?',
        a: 'Se o PDF não tiver nenhum texto selecionável — uma digitalização composta de imagens —, a análise para com uma mensagem que indica isso: nenhum dado pode ser extraído sem uma camada de texto. É preciso passar antes o documento pelo reconhecimento de texto (OCR) e depois voltar aqui com o PDF já pesquisável.',
      },
      {
        q: 'Uma célula mesclada ou uma linha escrita em duas linhas pode alterar o resultado?',
        a: 'Sim: as colunas são reconhecidas quando um mesmo alinhamento se repete em pelo menos 30 % das linhas da página, com uma tolerância de alguns pontos. Uma célula mesclada quebra essa repetição, e um registro que se estende por duas linhas de texto vira duas linhas distintas na exportação — a pré-visualização antes do download serve justamente para perceber esse tipo de divisão.',
      },
      {
        q: 'Posso incluir na exportação as páginas em que nenhuma tabela foi detectada?',
        a: 'Quando algumas páginas contêm uma tabela reconhecida e outras não, aparece uma caixa para acrescentar estas últimas à exportação, lidas linha por linha em vez de em colunas. Sem marcar essa caixa, só as páginas com uma tabela detectada são exportadas.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF PDF में तालिकाएँ कैसे पहचानता है?',
        a: 'टूल पृष्ठ पर टेक्स्ट की स्थिति से स्तंभ पहचानता है, ख़ास तौर पर उन ख़ाली गलियारों से जो एक पंक्ति से दूसरी पंक्ति में दोहराए जाते हैं। डाउनलोड से पहले एक पूर्वावलोकन पहचानी गई पंक्तियाँ दिखाता है, ताकि नतीजा जाँचा जा सके।',
      },
      {
        q: 'क्या मैं Excel फ़ाइल के बजाय CSV फ़ाइल पा सकता हूँ?',
        a: 'हाँ, आप Excel वर्कबुक (.xlsx), PDF के हर पृष्ठ के लिए एक शीट के साथ, या ऐसी CSV फ़ाइल में से चुन सकते हैं जो स्विट्ज़रलैंड में Excel की अपेक्षा वाला अर्धविराम इस्तेमाल करती है। स्विस ढंग से लिखी राशियाँ, जैसे 1’234.50, संख्या के रूप में पहचानी जाती हैं।',
      },
      {
        q: 'अगर मेरी PDF में सही-सही सधी पंक्तियों वाली असली तालिका न हो तो क्या होता है?',
        a: 'नियमित ग्रिड के बिना दस्तावेज़ सटीक स्तंभों के बजाय पंक्ति-दर-पंक्ति एक्सपोर्ट हो सकता है। नतीजा जो भी हो, पहचान स्थानीय, मुफ़्त और फ़ाइल किसी सर्वर को भेजे बिना रहती है।',
      },
      {
        q: 'अगर जिस तालिका को निकालना है वह स्कैन की गई PDF से आई हो तो क्या होता है?',
        a: 'अगर PDF में चुनने लायक कोई टेक्स्ट नहीं — इमेज से बना स्कैन —, तो विश्लेषण इस बात के संदेश के साथ रुक जाता है: टेक्स्ट की परत के बिना कोई डेटा नहीं निकाला जा सकता। पहले दस्तावेज़ को टेक्स्ट पहचान (OCR) से गुज़ारना होगा, फिर खोजने योग्य बनी PDF के साथ यहाँ लौटना होगा।',
      },
      {
        q: 'क्या मिली हुई सेल या दो पंक्तियों में लिखी कोई प्रविष्टि नतीजे को बिगाड़ सकती है?',
        a: 'हाँ: स्तंभ तब पहचाने जाते हैं जब एक ही संरेखण पृष्ठ की कम-से-कम 30 % पंक्तियों पर लौटता है, कुछ बिंदुओं की सहनशीलता के साथ। मिली हुई सेल इस दोहराव को तोड़ती है, और टेक्स्ट की दो पंक्तियों में फैला रिकॉर्ड एक्सपोर्ट में दो अलग पंक्तियाँ बन जाता है — डाउनलोड से पहले का पूर्वावलोकन ठीक ऐसे बँटवारे पकड़ने के लिए है।',
      },
      {
        q: 'क्या मैं उन पृष्ठों को भी एक्सपोर्ट में शामिल कर सकता हूँ जिनमें कोई तालिका नहीं मिली?',
        a: 'जब कुछ पृष्ठों में पहचानी गई तालिका हो और कुछ में नहीं, तो उन बाद वाले पृष्ठों को एक्सपोर्ट में जोड़ने के लिए एक चेकबॉक्स दिखता है, जिन्हें स्तंभों के बजाय पंक्ति-दर-पंक्ति लिया जाता है। यह निशान लगाए बिना सिर्फ़ वही पृष्ठ एक्सपोर्ट होते हैं जिनमें तालिका मिली।',
      },
    ],
    ar: [
      {
        q: 'كيف يكتشف VellumPDF الجداول في ملف PDF؟',
        a: 'ترصد الأداة الأعمدة انطلاقًا من موضع النصوص في الصفحة، وبخاصة الفراغات التي تتكرر من سطر إلى آخر. وتعرض معاينة الصفوف المكتشفة قبل التنزيل، للتحقق من النتيجة.',
      },
      {
        q: 'هل يمكنني الحصول على ملف CSV بدل ملف Excel؟',
        a: 'نعم، تختار بين مصنف Excel (.xlsx)، بورقة لكل صفحة من ملف PDF، أو ملف CSV يستخدم الفاصلة المنقوطة التي ينتظرها Excel في سويسرا. وتُعتبر المبالغ المكتوبة على الطريقة السويسرية، مثل 1’234.50، أرقامًا.',
      },
      {
        q: 'ماذا يحدث إذا لم يحتوِ ملف PDF الخاص بي على جدول حقيقي بأسطر منسَّقة جيدًا؟',
        a: 'قد يُصدَّر المستند الذي لا شبكة منتظمة فيه سطرًا بسطر بدل أعمدة دقيقة. ويبقى الاكتشاف محليًا ومجانيًا ودون إرسال الملف إلى خادم، أيًّا كانت النتيجة.',
      },
      {
        q: 'ماذا يحدث إذا كان الجدول الذي أريد استخراجه من ملف PDF ممسوح ضوئيًا؟',
        a: 'إذا لم يحتوِ ملف PDF على أي نص قابل للتحديد — مسح ضوئي مكوّن من صور —، توقف التحليل برسالة تشير إلى ذلك: فلا يمكن استخراج أي بيانات من دون طبقة نص. فيجب أولًا تمرير المستند على التعرّف على النص (OCR)، ثم العودة إلى هنا بملف PDF صار قابلًا للبحث.',
      },
      {
        q: 'هل يمكن أن تربك خلية مدمجة أو صف مكتوب على سطرين النتيجة؟',
        a: 'نعم: تُعرَف الأعمدة حين تتكرر المحاذاة نفسها في 30% على الأقل من أسطر الصفحة، بتسامح من بضع نقاط. وتكسر الخلية المدمجة هذا التكرار، ويصبح السجل الذي يمتد على سطرين من النص صفين منفصلين في التصدير — والمعاينة قبل التنزيل مخصصة بالضبط لرصد هذا النوع من التقطيع.',
      },
      {
        q: 'هل يمكنني تضمين الصفحات التي لم يُكتشف فيها أي جدول في التصدير؟',
        a: 'حين تحتوي بعض الصفحات على جدول معروف وأخرى لا، تظهر خانة اختيار لإضافة الأخيرة إلى التصدير، مأخوذة سطرًا بسطر بدل أعمدة. ومن دون تحديد هذه الخانة، لا تُصدَّر إلا الصفحات التي اكتُشف فيها جدول.',
      },
    ],
    th: [
      {
        q: 'VellumPDF ตรวจจับตารางใน PDF ได้อย่างไร',
        a: 'เครื่องมือหาคอลัมน์จากตำแหน่งของข้อความบนหน้า โดยเฉพาะช่องว่างระหว่างคอลัมน์ที่ซ้ำกันจากบรรทัดหนึ่งไปอีกบรรทัดหนึ่ง ตัวอย่างแสดงแถวที่ตรวจพบก่อนดาวน์โหลด เพื่อตรวจสอบผลลัพธ์',
      },
      {
        q: 'ได้ไฟล์ CSV แทนไฟล์ Excel ได้หรือไม่',
        a: 'ได้ คุณเลือกระหว่างสมุดงาน Excel (.xlsx) หนึ่งชีตต่อหน้าของ PDF หรือไฟล์ CSV ที่ใช้อัฒภาคตามที่ Excel ในสวิตเซอร์แลนด์ต้องการ จำนวนเงินที่เขียนแบบสวิส เช่น 1’234.50 จะถูกรู้จำเป็นตัวเลข',
      },
      {
        q: 'จะเกิดอะไรขึ้นหาก PDF ของฉันไม่มีตารางจริงที่มีบรรทัดจัดแนวเรียบร้อย',
        a: 'เอกสารที่ไม่มีเส้นตารางสม่ำเสมอส่งออกทีละบรรทัดได้ แทนที่จะเป็นคอลัมน์ที่แน่นอน การตรวจจับยังคงทำในเครื่อง ฟรี และไม่ส่งไฟล์ไปยังเซิร์ฟเวอร์ ไม่ว่าผลลัพธ์จะเป็นอย่างไร',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากตารางที่ต้องการดึงมาจาก PDF ที่สแกน',
        a: 'หาก PDF ไม่มีข้อความที่เลือกได้เลย ซึ่งเป็นภาพสแกนที่ประกอบด้วยรูปภาพ การวิเคราะห์จะหยุดพร้อมข้อความแจ้ง จะดึงข้อมูลไม่ได้หากไม่มีชั้นข้อความ ต้องนำเอกสารไปผ่านการรู้จำข้อความ (OCR) ก่อน แล้วกลับมาที่นี่พร้อม PDF ที่ค้นหาได้แล้ว',
      },
      {
        q: 'เซลล์ที่ผสานหรือแถวที่เขียนสองบรรทัดรบกวนผลลัพธ์ได้หรือไม่',
        a: 'ได้ คอลัมน์ถูกรู้จำเมื่อแนวเดียวกันกลับมาซ้ำในอย่างน้อย 30% ของบรรทัดบนหน้า โดยมีค่าคลาดเคลื่อนไม่กี่พอยต์ เซลล์ที่ผสานทำลายการซ้ำนี้ และระเบียนที่ล้นไปสองบรรทัดข้อความจะกลายเป็นสองแถวแยกกันในการส่งออก ตัวอย่างก่อนดาวน์โหลดมีไว้เพื่อสังเกตการแบ่งเช่นนี้',
      },
      {
        q: 'รวมหน้าที่ไม่พบตารางไว้ในการส่งออกได้หรือไม่',
        a: 'เมื่อบางหน้ามีตารางที่รู้จำได้และบางหน้าไม่มี จะมีช่องทำเครื่องหมายปรากฏเพื่อเพิ่มหน้าหลังเข้าไปในการส่งออก โดยนำมาทีละบรรทัดแทนที่จะเป็นคอลัมน์ หากไม่เลือกช่องนี้ จะส่งออกเฉพาะหน้าที่ตรวจพบตาราง',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、PDFの表を、どうやって検出しますか？',
        a: 'ツールは、ページ上のテキストの位置から、とくに行から行へ繰り返される空白の通り道から、列を見つけます。ダウンロードの前に、検出された行がプレビューに表示され、結果を確認できます。',
      },
      {
        q: 'Excelファイルの代わりに、CSVファイルを得られますか？',
        a: 'はい。PDFの1ページにつき1シートのExcelブック（.xlsx）か、スイスでExcelが想定するセミコロン区切りのCSVファイルを選べます。1’234.50のようなスイス式の書き方の値は、数値として認識されます。',
      },
      {
        q: 'PDFに、きれいにそろった線のある本物の表がない場合は、どうなりますか？',
        a: '規則的な格子のないドキュメントは、正確な列ではなく、1行ずつ書き出されることがあります。結果がどうであれ、検出はローカルで、無料で、ファイルがサーバーに送られることはありません。',
      },
      {
        q: '取り出したい表が、スキャンしたPDFのものだった場合は、どうなりますか？',
        a: 'PDFに選択できるテキストがまったくない（画像で構成されたスキャン）場合、解析は、それを示すメッセージとともに止まります。テキストのレイヤーがなければ、データは何も取り出せません。先にドキュメントを文字認識（OCR）に通してから、検索可能になったPDFで、ここに戻ってください。',
      },
      {
        q: '結合セルや、2行にまたがって書かれた行は、結果に影響しますか？',
        a: 'はい。列は、同じ位置の揃いが、ページの行の少なくとも30％で繰り返されたときに認識されます。数ポイントの許容があります。結合セルは、その繰り返しを崩し、2行のテキストにまたがる記録は、書き出しで2つの別々の行になります。ダウンロードの前のプレビューは、まさにこの種の分割に気づくためにあります。',
      },
      {
        q: '表が検出されなかったページも、書き出しに含められますか？',
        a: '表が認識されたページと、そうでないページが混在する場合に、後者を書き出しに加えるチェックボックスが表示されます。それらは、列ではなく、1行ずつ読み取られます。そのチェックを入れなければ、表が検出されたページだけが書き出されます。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF виявляє таблиці в PDF?',
        a: 'Інструмент знаходить стовпці за положенням текстів на сторінці, зокрема за проміжками, що повторюються від рядка до рядка. Попередній перегляд показує виявлені рядки перед завантаженням, щоб перевірити результат.',
      },
      {
        q: 'Чи можна отримати файл CSV замість файлу Excel?',
        a: 'Так, Ви обираєте між книгою Excel (.xlsx), із одним аркушем на сторінку PDF, або файлом CSV із крапкою з комою, якої очікує Excel у Швейцарії. Суми, записані за швейцарським стандартом, як 1’234.50, розпізнаються як числа.',
      },
      {
        q: 'Що буде, якщо мій PDF не містить справжньої таблиці з добре вирівняними рядками?',
        a: 'Документ без регулярної сітки можна експортувати рядок за рядком, а не точними стовпцями. Виявлення залишається локальним, безкоштовним і без надсилання файлу на сервер, незалежно від отриманого результату.',
      },
      {
        q: 'Що буде, якщо таблиця, яку я хочу витягти, походить із відсканованого PDF?',
        a: 'Якщо PDF не містить жодного тексту, придатного для виділення (скан, складений із зображень), аналіз зупиняється з повідомленням про це: жодних даних не можна витягти без текстового шару. Спершу треба пропустити документ через розпізнавання тексту (OCR), а потім повернутися сюди з PDF, що став придатним для пошуку.',
      },
      {
        q: 'Чи може обʼєднана комірка або запис у два рядки зіпсувати результат?',
        a: 'Так: стовпці розпізнаються, коли те саме вирівнювання повторюється принаймні на 30 % рядків сторінки, із допуском у кілька пунктів. Обʼєднана комірка порушує це повторення, а запис, що переходить на два рядки тексту, стає двома окремими рядками в експорті: попередній перегляд перед завантаженням слугує саме для того, щоб помітити такий поділ.',
      },
      {
        q: 'Чи можна включити в експорт сторінки, на яких таблицю не виявлено?',
        a: 'Коли деякі сторінки містять розпізнану таблицю, а інші ні, зʼявляється прапорець, щоб додати останні до експорту, перенесені рядок за рядком, а не стовпцями. Без цього прапорця експортуються лише сторінки з виявленою таблицею.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 PDF에서 표를 어떻게 감지하나요?',
        a: '도구는 페이지에서 텍스트가 놓인 위치, 특히 줄마다 반복되는 공백 통로를 바탕으로 열을 식별합니다. 내려받기 전에 미리보기로 감지된 줄을 보여 주므로 결과를 확인할 수 있습니다.',
      },
      {
        q: 'Excel 파일 대신 CSV 파일로 받을 수 있나요?',
        a: '네, PDF 페이지마다 시트 하나가 있는 Excel 통합 문서(.xlsx)와, 스위스에서 Excel이 기대하는 세미콜론을 쓰는 CSV 파일 중에서 선택할 수 있습니다. 1’234.50처럼 스위스식으로 쓴 값은 숫자로 인식됩니다.',
      },
      {
        q: 'PDF에 줄이 잘 맞춰진 진짜 표가 없으면 어떻게 되나요?',
        a: '규칙적인 격자가 없는 문서는 정확한 열이 아니라 줄 단위로 내보내질 수 있습니다. 어떤 결과가 나오든 감지는 로컬에서 이루어지며 무료이고 파일을 서버로 보내지 않습니다.',
      },
      {
        q: '추출하려는 표가 스캔한 PDF에 있다면 어떻게 되나요?',
        a: 'PDF에 선택할 수 있는 텍스트가 없으면(이미지로 이루어진 스캔본) 이를 알리는 메시지와 함께 분석이 중단됩니다. 텍스트 레이어가 없으면 어떤 데이터도 추출할 수 없습니다. 먼저 문서를 텍스트 인식(OCR)으로 처리한 다음, 이미 검색 가능해진 PDF로 이곳에 돌아오세요.',
      },
      {
        q: '병합된 셀이나 두 줄에 걸쳐 쓰인 행이 결과에 영향을 줄 수 있나요?',
        a: '네. 열은 페이지의 줄 중 최소 30 %에서 같은 정렬이 몇 포인트의 허용 오차 안에서 반복될 때 인식됩니다. 병합된 셀은 이 반복을 깨뜨리고, 텍스트 두 줄에 걸친 항목은 내보낼 때 서로 다른 두 행이 됩니다. 내려받기 전의 미리보기가 바로 이런 종류의 나뉨을 알아채기 위한 것입니다.',
      },
      {
        q: '표가 감지되지 않은 페이지도 내보내기에 포함할 수 있나요?',
        a: '일부 페이지에서는 표가 인식되고 다른 페이지에서는 인식되지 않을 때, 후자를 내보내기에 추가하는 체크 박스가 나타납니다. 이 페이지들은 열이 아니라 줄 단위로 읽힙니다. 이 체크 박스를 선택하지 않으면 표가 감지된 페이지만 내보내집니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF находит таблицы в PDF?',
        a: 'Инструмент определяет столбцы по положению текста на странице, в частности по промежуткам, повторяющимся от строки к строке. Предварительный просмотр показывает найденные строки до скачивания, чтобы проверить результат.',
      },
      {
        q: 'Можно ли получить файл CSV вместо файла Excel?',
        a: 'Да, вы выбираете между книгой Excel (.xlsx), с листом на каждую страницу PDF, и файлом CSV с точкой с запятой, которую ждёт Excel в Швейцарии. Суммы, записанные по-швейцарски, например 1’234.50, распознаются как числа.',
      },
      {
        q: 'Что будет, если в моём PDF нет настоящей таблицы с хорошо выровненными линиями?',
        a: 'Документ без регулярной сетки можно экспортировать построчно, а не в точные столбцы. Обнаружение остаётся локальным, бесплатным и без отправки файла на сервер, каким бы ни был результат.',
      },
      {
        q: 'Что будет, если таблица, которую я хочу извлечь, находится в отсканированном PDF?',
        a: 'Если в PDF нет выделяемого текста — скан, состоящий из изображений, — анализ останавливается с сообщением об этом: без текстового слоя никакие данные извлечь нельзя. Сначала нужно пропустить документ через распознавание текста (OCR), а затем вернуться сюда с PDF, в котором работает поиск.',
      },
      {
        q: 'Может ли объединённая ячейка или строка, записанная на двух линиях, испортить результат?',
        a: 'Да: столбцы распознаются, когда одно и то же выравнивание повторяется как минимум на 30 % строк страницы, с допуском в несколько пунктов. Объединённая ячейка нарушает это повторение, а запись, переходящая на две строки текста, становится двумя отдельными строками экспорта — предварительный просмотр перед скачиванием как раз служит для того, чтобы заметить такое разбиение.',
      },
      {
        q: 'Можно ли включить в экспорт страницы, на которых таблица не найдена?',
        a: 'Когда на одних страницах есть распознанная таблица, а на других нет, появляется флажок для добавления последних в экспорт — построчно, а не в столбцах. Если этот флажок не отмечен, экспортируются только страницы с обнаруженной таблицей.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何检测 PDF 中的表格？',
        a: '工具根据文字在页面上的位置来识别各列，尤其是逐行重复出现的空白间隙。在下载之前，预览会显示检测到的各行，以便核对结果。',
      },
      {
        q: '我可以得到 CSV 文件，而不是 Excel 文件吗？',
        a: '可以，您可以在 Excel 工作簿（.xlsx，PDF 的每一页对应一个工作表）和使用瑞士的 Excel 所期望的分号的 CSV 文件之间选择。按瑞士写法书写的金额，例如 1’234.50，会被识别为数字。',
      },
      {
        q: '如果我的 PDF 中没有真正的、对齐整齐的表格，会怎样？',
        a: '没有规则网格的文档，可以逐行导出，而不是分成精确的列。无论得到什么结果，检测始终是在本地进行的，免费，不会把文件发送到服务器。',
      },
      {
        q: '如果我想提取的表格来自扫描的 PDF，会怎样？',
        a: '如果 PDF 不包含任何可选中的文字——由图像组成的扫描件——分析会停止，并给出一条消息指出这一点：没有文字层，就无法提取任何数据。需要先对文档进行文字识别（OCR），然后带着已经可以搜索的 PDF 回到这里。',
      },
      {
        q: '合并单元格，或者写成两行的一行记录，会干扰结果吗？',
        a: '会的：当同一种对齐方式，在页面至少 30% 的行上重复出现，且容差为几个点时，各列才会被识别出来。合并单元格会打破这种重复，而跨了两行文字的一条记录，在导出中会变成两个独立的行——下载之前的预览，正是用来发现这类切分的。',
      },
      {
        q: '我可以在导出中，包含没有检测到表格的页面吗？',
        a: '当某些页面含有被识别的表格，而另一些没有时，会出现一个复选框，用来把后者也加入导出，它们会逐行取用，而不是分成列。如果不勾选这个复选框，只有检测到表格的页面才会被导出。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF wykrywa tabele w pliku PDF?',
        a: 'Narzędzie identyfikuje kolumny na podstawie pozycji tekstów na stronie, zwłaszcza powtarzających się przerw między wierszami. Podgląd pokazuje wykryte wiersze przed pobraniem, aby sprawdzić wynik.',
      },
      {
        q: 'Czy mogę uzyskać plik CSV zamiast pliku Excel?',
        a: 'Tak, możesz wybrać między skoroszytem Excel (.xlsx), z jednym arkuszem na stronę pliku PDF, a plikiem CSV używającym średnika oczekiwanego przez polski Excel. Wartości zapisane w polskim standardzie, jak 1 234,50, są rozpoznawane jako liczby.',
      },
      {
        q: 'Co się dzieje, jeśli mój plik PDF nie ma prawdziwej tabeli, z dobrze wyrównanymi wierszami?',
        a: 'Dokument bez regularnej siatki może zostać wyeksportowany wiersz po wierszu zamiast w precyzyjnych kolumnach. Wykrywanie pozostaje lokalne, darmowe i bez wysyłania pliku na serwer, niezależnie od uzyskanego wyniku.',
      },
      {
        q: 'Co się dzieje, jeśli tabela, którą chcę wyodrębnić, pochodzi z zeskanowanego pliku PDF?',
        a: 'Jeśli plik PDF nie ma żadnego zaznaczalnego tekstu — skan złożony z obrazów — analiza zatrzymuje się z komunikatem informującym o tym: żadne dane nie mogą zostać wyodrębnione bez warstwy tekstu. Trzeba najpierw przepuścić dokument przez rozpoznawanie tekstu (OCR), a potem wrócić tu z już przeszukiwalnym plikiem PDF.',
      },
      {
        q: 'Czy scalona komórka albo wiersz zapisany w dwóch liniach może zmienić wynik?',
        a: 'Tak: kolumny są rozpoznawane, gdy to samo wyrównanie powtarza się w co najmniej 30% wierszy strony, z tolerancją kilku punktów. Scalona komórka przerywa tę powtarzalność, a rekord rozciągnięty na dwie linie tekstu staje się dwoma osobnymi wierszami w eksporcie — podgląd przed pobraniem służy właśnie do zauważenia tego typu podziału.',
      },
      {
        q: 'Czy mogę uwzględnić w eksporcie strony, na których nie wykryto żadnej tabeli?',
        a: 'Gdy niektóre strony zawierają rozpoznaną tabelę, a inne nie, pojawia się pole umożliwiające dodanie tych ostatnich do eksportu, odczytanych wiersz po wierszu zamiast w kolumnach. Bez zaznaczenia tego pola eksportowane są tylko strony z wykrytą tabelą.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF bir PDF’teki tabloları nasıl tespit eder?',
        a: 'Araç, sütunları sayfadaki metinlerin konumundan, özellikle bir satırdan diğerine tekrarlanan koridorlardan tanımlar. Bir önizleme, sonucu kontrol etmek için indirmeden önce tespit edilen satırları gösterir.',
      },
      {
        q: 'Excel dosyası yerine bir CSV dosyası elde edebilir miyim?',
        a: 'Evet, PDF’in sayfası başına bir çalışma sayfası içeren bir Excel çalışma kitabı (.xlsx) veya İsviçre’de Excel’in beklediği noktalı virgülü kullanan bir CSV dosyası arasında seçim yapabilirsiniz. 1’234.50 gibi İsviçre standardında yazılan değerler sayı olarak tanınır.',
      },
      {
        q: 'PDF’imde iyi hizalanmış satırlarla gerçek bir tablo yoksa ne olur?',
        a: 'Düzenli bir ızgarası olmayan bir belge, hassas sütunlar yerine satır satır dışa aktarılabilir. Elde edilen sonuç ne olursa olsun, tespit yerel, ücretsiz kalır ve dosya bir sunucuya gönderilmez.',
      },
      {
        q: 'Çıkarmak istediğim tablo taranmış bir PDF’ten geliyorsa ne olur?',
        a: 'PDF’te hiçbir seçilebilir metin yoksa — görüntülerden oluşan bir tarama — analiz bunu belirten bir mesajla durur: bir metin katmanı olmadan hiçbir veri çıkarılamaz. Önce belgeyi metin tanımadan (OCR) geçirip ardından PDF aranabilir hale geldiğinde buraya dönmeniz gerekir.',
      },
      {
        q: 'Birleştirilmiş bir hücre veya iki satıra yazılmış bir satır sonucu değiştirebilir mi?',
        a: 'Evet: sütunlar, aynı hizalama sayfanın satırlarının en az %30’unda birkaç punto toleransla tekrarlandığında tanınır. Birleştirilmiş bir hücre bu tekrarı bozar ve iki metin satırına yayılan bir kayıt, dışa aktarımda iki farklı satıra dönüşür — indirmeden önceki önizleme tam olarak bu tür bölünmeleri fark etmeye yarar.',
      },
      {
        q: 'Hiçbir tablo tespit edilmeyen sayfaları dışa aktarıma dahil edebilir miyim?',
        a: 'Bazı sayfalar tanınan bir tablo içerip diğerleri içermediğinde, sonuncuları sütunlar yerine satır satır okunarak dışa aktarıma eklemek için bir kutu görünür. Bu kutuyu işaretlemeden, yalnızca tespit edilen bir tabloya sahip sayfalar dışa aktarılır.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF mendeteksi tabel dalam PDF?',
        a: 'Alat ini mengenali kolom berdasarkan posisi teks pada halaman, khususnya celah yang berulang dari satu baris ke baris lain. Pratinjau menampilkan baris yang terdeteksi sebelum diunduh, untuk memeriksa hasilnya.',
      },
      {
        q: 'Bisakah saya mendapatkan berkas CSV alih-alih berkas Excel?',
        a: 'Bisa, Anda dapat memilih antara buku kerja Excel (.xlsx), dengan satu lembar per halaman PDF, atau berkas CSV menggunakan titik koma seperti yang diharapkan Excel di Swiss. Jumlah yang ditulis dengan gaya Swiss, seperti 1’234.50, dikenali sebagai angka.',
      },
      {
        q: 'Apa yang terjadi jika PDF saya tidak berisi tabel sungguhan dengan baris yang sejajar rapi?',
        a: 'Dokumen tanpa kisi yang teratur dapat diekspor baris demi baris alih-alih dalam kolom yang presisi. Deteksinya tetap lokal, gratis, dan tanpa mengirim berkas ke server, apa pun hasil yang diperoleh.',
      },
      {
        q: 'Apa yang terjadi jika tabel yang ingin saya ekstrak berasal dari PDF hasil pindai?',
        a: 'Jika PDF tidak mengandung teks yang dapat dipilih — pindaian berupa gambar —, analisis berhenti dengan pesan yang menjelaskannya: tidak ada data yang dapat diekstrak tanpa lapisan teks. Jalankan dokumen terlebih dahulu melalui pengenalan teks (OCR), lalu kembali ke sini dengan PDF yang sudah dapat dicari.',
      },
      {
        q: 'Bisakah sel yang digabung atau baris yang ditulis dalam dua baris teks mengganggu hasil?',
        a: 'Bisa: kolom dikenali ketika perataan yang sama muncul pada setidaknya 30 % baris halaman, dengan toleransi beberapa poin. Sel yang digabung memutus pola berulang ini, dan satu entri yang melampaui dua baris teks menjadi dua baris terpisah dalam hasil ekspor — pratinjau sebelum unduhan justru berguna untuk mengenali jenis pemisahan ini.',
      },
      {
        q: 'Bisakah saya menyertakan dalam ekspor halaman yang tidak terdeteksi tabelnya?',
        a: 'Ketika sebagian halaman mengandung tabel yang terdeteksi dan sebagian lain tidak, sebuah kotak centang muncul untuk menambahkan halaman-halaman tersebut ke ekspor, disajikan baris demi baris alih-alih dalam kolom. Tanpa kotak ini dicentang, hanya halaman dengan tabel terdeteksi yang diekspor.',
      },
    ],
    nl: [
      {
        q: 'Hoe detecteert VellumPDF de tabellen in een PDF?',
        a: 'De tool identificeert de kolommen op basis van de positie van de tekst op de pagina, met name de tussenruimtes die zich van regel tot regel herhalen. Een voorvertoning toont de gedetecteerde regels vóór het downloaden, zodat u het resultaat kunt controleren.',
      },
      {
        q: 'Kan ik een CSV-bestand krijgen in plaats van een Excel-bestand?',
        a: 'Ja, u kunt kiezen tussen een Excel-werkboek (.xlsx), met één werkblad per pagina van de PDF, of een CSV-bestand dat de puntkomma gebruikt die Excel in Zwitserland verwacht. Waarden geschreven in de Zwitserse notatie, zoals 1’234.50, worden als getallen herkend.',
      },
      {
        q: 'Wat gebeurt er als mijn PDF geen echte tabel heeft, met goed uitgelijnde regels?',
        a: 'Een document zonder regelmatig rooster kan regel voor regel worden geëxporteerd in plaats van in nauwkeurige kolommen. De detectie blijft lokaal, gratis en zonder het bestand naar een server te sturen, ongeacht het verkregen resultaat.',
      },
      {
        q: 'Wat gebeurt er als de tabel die ik wil extraheren uit een gescande PDF komt?',
        a: 'Heeft de PDF geen enkele selecteerbare tekst — een scan bestaande uit afbeeldingen —, dan stopt de analyse met een bericht dat dit aangeeft: zonder tekstlaag kunnen geen gegevens worden geëxtraheerd. Laat het document eerst door de tekstherkenning (OCR) gaan en kom daarna terug met de al doorzoekbare PDF.',
      },
      {
        q: 'Kan een samengevoegde cel of een over twee regels geschreven regel het resultaat veranderen?',
        a: 'Ja: kolommen worden herkend wanneer dezelfde uitlijning zich herhaalt in minstens 30% van de regels van de pagina, met een tolerantie van enkele punten. Een samengevoegde cel doorbreekt die herhaling, en een gegeven dat over twee tekstregels loopt, wordt in de export twee afzonderlijke regels — de voorvertoning vóór het downloaden dient juist om dit soort splitsing op te merken.',
      },
      {
        q: 'Kan ik de pagina’s waarop geen tabel is gedetecteerd, in de export opnemen?',
        a: 'Wanneer sommige pagina’s een herkende tabel bevatten en andere niet, verschijnt een vakje om de laatste ook aan de export toe te voegen, gelezen regel voor regel in plaats van in kolommen. Zonder dit vakje aan te vinken, worden alleen de pagina’s met een gedetecteerde tabel geëxporteerd.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF phát hiện các bảng trong một PDF như thế nào?',
        a: 'Công cụ xác định các cột dựa trên vị trí của văn bản trên trang, đặc biệt là các khoảng trống lặp lại từ dòng này sang dòng khác. Một bản xem trước hiển thị các hàng đã phát hiện trước khi tải xuống, để bạn kiểm tra kết quả.',
      },
      {
        q: 'Tôi có thể nhận một tệp CSV thay vì tệp Excel không?',
        a: 'Có, bạn có thể chọn giữa một sổ làm việc Excel (.xlsx), với một trang tính cho mỗi trang PDF, hoặc một tệp CSV dùng dấu chấm phẩy mà Excel ở Thụy Sĩ yêu cầu. Các số tiền viết theo kiểu Thụy Sĩ, như 1’234.50, được nhận dạng là số.',
      },
      {
        q: 'Điều gì xảy ra nếu PDF của tôi không chứa một bảng thực sự với các hàng được canh chỉnh gọn gàng?',
        a: 'Một tài liệu không có lưới đều đặn có thể được xuất theo từng dòng thay vì theo các cột chính xác. Việc phát hiện luôn diễn ra cục bộ, miễn phí và không gửi tệp đến máy chủ nào, dù kết quả ra sao.',
      },
      {
        q: 'Điều gì xảy ra nếu bảng tôi muốn trích xuất đến từ một PDF đã quét?',
        a: 'Nếu PDF không chứa văn bản nào có thể chọn được — một bản quét được tạo từ các ảnh —, việc phân tích dừng lại với một thông báo cho biết điều đó: không thể trích xuất dữ liệu nào nếu thiếu lớp văn bản. Bạn cần cho tài liệu qua nhận dạng văn bản (OCR) trước, rồi quay lại đây với PDF đã có thể tìm kiếm được.',
      },
      {
        q: 'Một ô đã gộp hay một dòng dữ liệu viết trên hai dòng có thể làm sai lệch kết quả không?',
        a: 'Có: các cột được nhận ra khi cùng một cách canh chỉnh lặp lại trên ít nhất 30% số dòng của trang, với dung sai vài điểm. Một ô đã gộp phá vỡ sự lặp lại đó, và một mục dữ liệu trải trên hai dòng văn bản trở thành hai hàng riêng biệt trong bản xuất — bản xem trước trước khi tải xuống chính là để phát hiện kiểu chia sai này.',
      },
      {
        q: 'Tôi có thể đưa vào bản xuất những trang không phát hiện được bảng nào không?',
        a: 'Khi một số trang chứa bảng được nhận dạng còn số khác thì không, một ô đánh dấu xuất hiện để thêm những trang đó vào bản xuất, lấy theo từng dòng thay vì theo cột. Nếu không đánh dấu ô này, chỉ những trang có bảng được phát hiện mới được xuất.',
      },
    ],
  },
  scanner: {
    fr: [
      {
        q: 'Comment scanner un document avec cet outil ?',
        a: 'Autorisez l’accès à la caméra de votre téléphone ou de votre ordinateur, puis photographiez chaque page : elle s’ajoute à une liste que vous pouvez réordonner ou retoucher avant de générer le PDF final, multi-pages.',
      },
      {
        q: 'Que se passe-t-il si ma caméra n’est pas accessible ?',
        a: 'La caméra nécessite une connexion sécurisée en HTTPS et votre autorisation explicite. Si l’une des deux manque, ou que l’appareil n’a pas de caméra, l’outil bascule sur l’import direct d’une photo déjà prise.',
      },
      {
        q: 'Mes photos sont-elles envoyées quelque part pour créer le PDF ?',
        a: 'Non, aucune image ne quitte votre appareil : tout le traitement, y compris le nettoyage automatique du fond et du contraste, a lieu dans le navigateur. L’outil est gratuit et ne nécessite aucune application à installer.',
      },
          {
        q: 'Faut-il une application ou un scanner pour s’en servir ?',
        a: 'Ni l’un ni l’autre : la caméra du téléphone ou de l’ordinateur suffit, dans le navigateur. C’est utile quand il faut rendre un document signé dans l’heure et qu’on n’a ni scanner ni imprimante sous la main — le cas le plus fréquent d’un formulaire à renvoyer.',
      },
      {
        q: 'Comment obtenir une page lisible plutôt qu’une photo de travers ?',
        a: 'Trois gestes suffisent : poser la feuille à plat sur un fond contrasté, éviter l’ombre portée de la main ou du téléphone, et cadrer large quitte à recadrer ensuite. Une photo prise de biais reste redressable, et une ombre s’efface avec « Rendre un document lisible », tant que le texte s’y devine encore. Les outils de redressement et d’amélioration prennent le relais après coup.',
      },
      {
        q: 'Plusieurs photos donnent-elles un seul PDF ?',
        a: 'Oui, les prises se suivent dans l’ordre où vous les faites et forment un document unique, une photo par page. Vous pouvez reprendre une page ratée avant de produire le fichier, ce qui évite de tout recommencer pour une seule feuille floue.',
      },
    ],
    de: [
      {
        q: 'Wie scanne ich ein Dokument mit diesem Werkzeug?',
        a: 'Erlauben Sie den Zugriff auf die Kamera Ihres Telefons oder Computers und fotografieren Sie dann jede Seite: Sie wird einer Liste hinzugefügt, die Sie umsortieren oder bearbeiten können, bevor Sie das fertige, mehrseitige PDF erstellen.',
      },
      {
        q: 'Was passiert, wenn meine Kamera nicht zugänglich ist?',
        a: 'Die Kamera erfordert eine sichere HTTPS-Verbindung und Ihre ausdrückliche Erlaubnis. Fehlt eines der beiden, oder besitzt das Gerät keine Kamera, wechselt das Werkzeug automatisch zum direkten Import eines bereits aufgenommenen Fotos.',
      },
      {
        q: 'Werden meine Fotos irgendwohin gesendet, um das PDF zu erstellen?',
        a: 'Nein, kein Bild verlässt Ihr Gerät: Die gesamte Verarbeitung, einschliesslich der automatischen Bereinigung von Hintergrund und Kontrast, findet im Browser statt. Das Werkzeug ist kostenlos und erfordert keine zu installierende App.',
      },
          {
        q: 'Braucht es eine App oder einen Scanner dafür?',
        a: 'Weder noch: Die Kamera des Telefons oder des Computers genügt, im Browser. Das hilft, wenn ein unterschriebenes Dokument innerhalb einer Stunde zurückmuss und weder Scanner noch Drucker greifbar sind — der häufigste Fall bei einem Formular, das zurückgeschickt werden soll.',
      },
      {
        q: 'Wie erhält man eine lesbare Seite statt eines schiefen Fotos?',
        a: 'Drei Handgriffe genügen: das Blatt flach auf einen kontrastreichen Untergrund legen, den Schatten von Hand oder Telefon vermeiden und eher weit fassen, um später zuzuschneiden. Ein schräg aufgenommenes Foto lässt sich geraderichten, und ein Schatten verschwindet mit «Dokument lesbar machen», solange der Text darin noch zu erkennen ist. Die Werkzeuge zum Geraderichten und Verbessern übernehmen danach.',
      },
      {
        q: 'Ergeben mehrere Fotos ein einziges PDF?',
        a: 'Ja, die Aufnahmen folgen in der Reihenfolge, in der Sie sie machen, und bilden ein einziges Dokument, ein Foto je Seite. Eine misslungene Seite können Sie vor der Erzeugung der Datei wiederholen, statt wegen eines unscharfen Blattes alles neu zu machen.',
      },
    ],
    it: [
      {
        q: 'Come scansiono un documento con questo strumento?',
        a: 'Autorizzi l’accesso alla fotocamera del Suo telefono o computer, poi fotografi ogni pagina: si aggiunge a un elenco che può riordinare o correggere prima di generare il PDF finale, multipagina.',
      },
      {
        q: 'Cosa succede se la mia fotocamera non è accessibile?',
        a: 'La fotocamera richiede una connessione sicura in HTTPS e la Sua autorizzazione esplicita. Se manca uno dei due, o il dispositivo non ha una fotocamera, lo strumento passa automaticamente all’importazione diretta di una foto già scattata.',
      },
      {
        q: 'Le mie foto vengono inviate da qualche parte per creare il PDF?',
        a: 'No, nessuna immagine lascia il Suo dispositivo: l’intera elaborazione, compresa la pulizia automatica dello sfondo e del contrasto, avviene nel browser. Lo strumento è gratuito e non richiede alcuna app da installare.',
      },
          {
        q: 'Serve un’applicazione o uno scanner per usarlo?',
        a: 'Né l’uno né l’altro: basta la fotocamera del telefono o del computer, nel browser. È utile quando bisogna restituire un documento firmato entro un’ora e non si ha né scanner né stampante a portata di mano — il caso più frequente di un modulo da rispedire.',
      },
      {
        q: 'Come ottenere una pagina leggibile invece di una foto storta?',
        a: 'Bastano tre gesti: appoggiare il foglio in piano su uno sfondo contrastato, evitare l’ombra della mano o del telefono, e inquadrare largo salvo ritagliare dopo. Una foto scattata di sbieco si raddrizza, e un’ombra si elimina con «Rendere leggibile un documento», finché il testo vi si intravede ancora. Gli strumenti di raddrizzamento e miglioramento subentrano dopo.',
      },
      {
        q: 'Più foto danno un solo PDF?',
        a: 'Sì, gli scatti si susseguono nell’ordine in cui li fa e formano un documento unico, una foto per pagina. Può rifare una pagina venuta male prima di produrre il file, evitando di ricominciare tutto per un solo foglio sfocato.',
      },
    ],
    en: [
      {
        q: 'How do I scan a document with this tool?',
        a: 'Allow access to your phone’s or computer’s camera, then photograph each page: it is added to a list you can reorder or edit before generating the final, multi-page PDF.',
      },
      {
        q: 'What happens if my camera isn’t accessible?',
        a: 'The camera requires a secure HTTPS connection and your explicit permission. If either is missing, or the device has no camera, the tool falls back to directly importing a photo you already took.',
      },
      {
        q: 'Are my photos sent anywhere to create the PDF?',
        a: 'No, no image ever leaves your device: all the processing, including automatic background and contrast cleanup, happens in the browser. The tool is free and requires no app to install.',
      },
          {
        q: 'Do I need an app or a scanner to use it?',
        a: 'Neither: the camera on your phone or computer is enough, in the browser. That helps when a signed document has to go back within the hour and there is no scanner or printer at hand — the most common case with a form to return.',
      },
      {
        q: 'How do I get a readable page rather than a crooked photo?',
        a: 'Three habits are enough: lay the sheet flat on a contrasting background, avoid the shadow of your hand or phone, and frame wide, cropping later. A photo taken at an angle can be straightened; a shadow can be removed with “Make a document readable”, as long as the text can still be made out. The deskew and enhance tools take over afterwards.',
      },
      {
        q: 'Do several photos make a single PDF?',
        a: 'Yes, the shots follow in the order you take them and form one document, one photo per page. You can redo a bad page before producing the file, rather than starting over because of a single blurred sheet.',
      },
    ],
    es: [
      {
        q: '¿Cómo escaneo un documento con esta herramienta?',
        a: 'Autorice el acceso a la cámara de su teléfono o de su computadora, luego fotografíe cada página: se añade a una lista que puede reordenar o retocar antes de generar el PDF final, de varias páginas.',
      },
      {
        q: '¿Qué ocurre si mi cámara no es accesible?',
        a: 'La cámara requiere una conexión segura en HTTPS y su autorización explícita. Si falta una de las dos, o el dispositivo no tiene cámara, la herramienta pasa a la importación directa de una foto ya tomada.',
      },
      {
        q: '¿Se envían mis fotos a algún sitio para crear el PDF?',
        a: 'No, ninguna imagen sale de su dispositivo: todo el procesamiento, incluida la limpieza automática del fondo y del contraste, ocurre en el navegador. La herramienta es gratuita y no requiere ninguna aplicación que instalar.',
      },
      {
        q: '¿Hace falta una aplicación o un escáner para usarla?',
        a: 'Ni lo uno ni lo otro: la cámara del teléfono o de la computadora basta, en el navegador. Es útil cuando hay que devolver un documento firmado en menos de una hora y no se tiene ni escáner ni impresora a mano — el caso más frecuente de un formulario que hay que reenviar.',
      },
      {
        q: '¿Cómo obtener una página legible en lugar de una foto torcida?',
        a: 'Tres gestos bastan: colocar la hoja plana sobre un fondo contrastado, evitar la sombra proyectada de la mano o del teléfono, y encuadrar amplio aunque haya que recortar después. Una foto tomada en ángulo se puede enderezar, y una sombra se elimina con «Hacer legible un documento», siempre que el texto todavía se distinga. Las herramientas de enderezado y mejora se encargan del resto después.',
      },
      {
        q: '¿Varias fotos dan un solo PDF?',
        a: 'Sí, las tomas se suceden en el orden en que las hace y forman un documento único, una foto por página. Puede repetir una página fallida antes de producir el archivo, lo que evita empezar todo de nuevo por una sola hoja borrosa.',
      },
    ],
    pt: [
      {
        q: 'Como digitalizo um documento com esta ferramenta?',
        a: 'Autorize o acesso à câmera do seu celular ou do seu computador e depois fotografe cada página: ela é acrescentada a uma lista que você pode reordenar ou retocar antes de gerar o PDF final, com várias páginas.',
      },
      {
        q: 'O que acontece se a minha câmera não estiver acessível?',
        a: 'A câmera exige uma conexão segura em HTTPS e a sua autorização explícita. Se faltar uma das duas, ou se o dispositivo não tiver câmera, a ferramenta passa para a importação direta de uma foto já tirada.',
      },
      {
        q: 'As minhas fotos são enviadas a algum lugar para criar o PDF?',
        a: 'Não, nenhuma imagem sai do seu dispositivo: todo o processamento, incluindo a limpeza automática do fundo e do contraste, acontece no navegador. A ferramenta é gratuita e não exige nenhum aplicativo a instalar.',
      },
      {
        q: 'É preciso um aplicativo ou um scanner para usá-la?',
        a: 'Nem um nem outro: a câmera do celular ou do computador basta, no navegador. É útil quando é preciso devolver um documento assinado em menos de uma hora e não se tem nem scanner nem impressora à mão — o caso mais frequente de um formulário a reenviar.',
      },
      {
        q: 'Como obter uma página legível em vez de uma foto torta?',
        a: 'Três gestos bastam: colocar a folha plana sobre um fundo contrastante, evitar a sombra projetada da mão ou do celular e enquadrar com folga, mesmo que seja preciso cortar depois. Uma foto tirada em ângulo pode ser endireitada, e uma sombra sai com «Tornar um documento legível», desde que o texto ainda se distinga. As ferramentas de endireitamento e melhoria cuidam do resto depois.',
      },
      {
        q: 'Várias fotos geram um único PDF?',
        a: 'Sim, as tomadas se sucedem na ordem em que você as faz e formam um documento único, uma foto por página. Você pode refazer uma página malsucedida antes de produzir o arquivo, o que evita recomeçar tudo por causa de uma única folha borrada.',
      },
    ],
    hi: [
      {
        q: 'इस टूल से दस्तावेज़ कैसे स्कैन करें?',
        a: 'अपने फ़ोन या कंप्यूटर के कैमरे की अनुमति दें, फिर हर पृष्ठ की फ़ोटो लें: वह एक सूची में जुड़ता जाता है जिसे आप अंतिम, बहु-पृष्ठीय PDF बनाने से पहले दोबारा क्रम दे सकते हैं या सुधार सकते हैं।',
      },
      {
        q: 'अगर मेरा कैमरा उपलब्ध न हो तो क्या होता है?',
        a: 'कैमरे के लिए HTTPS का सुरक्षित कनेक्शन और आपकी स्पष्ट अनुमति चाहिए। अगर इनमें से कोई न हो, या डिवाइस में कैमरा ही न हो, तो टूल पहले से ली गई फ़ोटो को सीधे आयात करने पर आ जाता है।',
      },
      {
        q: 'क्या PDF बनाने के लिए मेरी फ़ोटो कहीं भेजी जाती हैं?',
        a: 'नहीं, कोई इमेज आपका डिवाइस नहीं छोड़ती: पूरी प्रक्रिया, बैकग्राउंड और कंट्रास्ट की स्वचालित सफ़ाई समेत, ब्राउज़र में होती है। टूल मुफ़्त है और इंस्टॉल करने को कोई ऐप नहीं।',
      },
      {
        q: 'क्या इसके लिए ऐप या स्कैनर चाहिए?',
        a: 'न एक, न दूसरा: ब्राउज़र में फ़ोन या कंप्यूटर का कैमरा काफ़ी है। यह तब काम आता है जब हस्ताक्षर किया दस्तावेज़ घंटे भर में लौटाना हो और हाथ में न स्कैनर हो न प्रिंटर — लौटाए जाने वाले फ़ॉर्म का सबसे आम मामला।',
      },
      {
        q: 'टेढ़ी फ़ोटो के बजाय पढ़ने लायक पृष्ठ कैसे पाएँ?',
        a: 'तीन काम काफ़ी हैं: काग़ज़ को ऐसी पृष्ठभूमि पर सीधा रखें जो उससे अलग दिखे, हाथ या फ़ोन की पड़ती परछाईं से बचें, और बाद में छाँटने की गुंजाइश रखकर खुला फ़्रेम लें। तिरछी ली गई फ़ोटो सीधी की जा सकती है, और परछाईं “दस्तावेज़ को पढ़ने योग्य बनाएँ” से हट जाती है, जब तक नीचे का टेक्स्ट दिखता हो। सीधा करने और बेहतर बनाने वाले टूल बाद में काम संभाल लेते हैं।',
      },
      {
        q: 'क्या कई फ़ोटो से एक ही PDF बनती है?',
        a: 'हाँ, तस्वीरें उसी क्रम में चलती हैं जिसमें आप उन्हें लेते हैं और एक अकेला दस्तावेज़ बनाती हैं, हर पृष्ठ पर एक फ़ोटो। फ़ाइल बनाने से पहले आप बिगड़ा हुआ पृष्ठ दोबारा ले सकते हैं, जिससे एक धुँधले पन्ने के लिए सब कुछ दोबारा शुरू नहीं करना पड़ता।',
      },
    ],
    ar: [
      {
        q: 'كيف أمسح مستندًا ضوئيًا بهذه الأداة؟',
        a: 'اسمح بالوصول إلى كاميرا هاتفك أو حاسوبك، ثم صوّر كل صفحة: فتُضاف إلى قائمة يمكنك إعادة ترتيبها أو تعديلها قبل إنشاء ملف PDF النهائي المتعدد الصفحات.',
      },
      {
        q: 'ماذا يحدث إذا لم تكن الكاميرا متاحة؟',
        a: 'تتطلب الكاميرا اتصالًا آمنًا عبر HTTPS وإذنك الصريح. وإذا غاب أحدهما، أو لم يكن في الجهاز كاميرا، انتقلت الأداة إلى الاستيراد المباشر لصورة سبق التقاطها.',
      },
      {
        q: 'هل تُرسل صوري إلى مكان ما لإنشاء ملف PDF؟',
        a: 'لا، لا تغادر أي صورة جهازك: فالمعالجة كلها، بما فيها التنظيف التلقائي للخلفية والتباين، تجري في المتصفح. والأداة مجانية ولا تتطلب تثبيت أي تطبيق.',
      },
      {
        q: 'هل يلزم تطبيق أو ماسح ضوئي لاستخدامها؟',
        a: 'لا هذا ولا ذاك: تكفي كاميرا الهاتف أو الحاسوب، في المتصفح. وهذا مفيد حين يجب تسليم مستند موقَّع خلال ساعة ولا يتوفر ماسح ولا طابعة — وهي أكثر حالات النموذج الواجب إعادته شيوعًا.',
      },
      {
        q: 'كيف أحصل على صفحة مقروءة بدل صورة مائلة؟',
        a: 'تكفي ثلاث حركات: وضع الورقة مسطحة على خلفية متباينة، وتجنب ظل اليد أو الهاتف، والتأطير الواسع ولو لزم الاقتصاص لاحقًا. فالصورة الملتقطة بشكل مائل تبقى قابلة للتقويم، ويُزال الظل بأداة «جعل المستند مقروءًا» ما دام النص لا يزال يُرى تحته. وتتولى أدوات التقويم والتحسين الأمر بعد ذلك.',
      },
      {
        q: 'هل تعطي عدة صور ملف PDF واحدًا؟',
        a: 'نعم، تتتابع اللقطات بالترتيب الذي تلتقطه فيه وتشكّل مستندًا واحدًا، بصورة لكل صفحة. ويمكنك إعادة صفحة فاشلة قبل إنتاج الملف، مما يجنّب البدء من جديد بسبب ورقة واحدة غير واضحة.',
      },
    ],
    th: [
      {
        q: 'สแกนเอกสารด้วยเครื่องมือนี้ได้อย่างไร',
        a: 'อนุญาตการเข้าถึงกล้องของโทรศัพท์หรือคอมพิวเตอร์ แล้วถ่ายภาพแต่ละหน้า หน้านั้นจะถูกเพิ่มลงในรายการที่คุณเรียงลำดับใหม่หรือแต่งได้ก่อนสร้าง PDF สุดท้ายที่มีหลายหน้า',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากเข้าถึงกล้องของฉันไม่ได้',
        a: 'กล้องต้องใช้การเชื่อมต่อที่ปลอดภัยแบบ HTTPS และการอนุญาตจากคุณอย่างชัดเจน หากขาดอย่างใดอย่างหนึ่ง หรืออุปกรณ์ไม่มีกล้อง เครื่องมือจะสลับไปใช้การนำเข้ารูปถ่ายที่ถ่ายไว้แล้วโดยตรง',
      },
      {
        q: 'รูปถ่ายของฉันถูกส่งไปที่ไหนเพื่อสร้าง PDF หรือไม่',
        a: 'ไม่ ไม่มีรูปภาพใดออกจากอุปกรณ์ของคุณ การประมวลผลทั้งหมด รวมถึงการทำความสะอาดพื้นหลังและคอนทราสต์อัตโนมัติ เกิดขึ้นในเบราว์เซอร์ เครื่องมือฟรีและไม่ต้องติดตั้งแอปพลิเคชันใด',
      },
      {
        q: 'ต้องมีแอปพลิเคชันหรือเครื่องสแกนเพื่อใช้หรือไม่',
        a: 'ไม่ต้องทั้งสองอย่าง กล้องของโทรศัพท์หรือคอมพิวเตอร์ในเบราว์เซอร์ก็เพียงพอ มีประโยชน์เมื่อต้องส่งเอกสารที่ลงนามภายในหนึ่งชั่วโมงและไม่มีเครื่องสแกนหรือเครื่องพิมพ์อยู่ใกล้มือ ซึ่งเป็นกรณีที่พบบ่อยที่สุดของแบบฟอร์มที่ต้องส่งกลับ',
      },
      {
        q: 'จะได้หน้าที่อ่านง่ายแทนรูปถ่ายเอียงได้อย่างไร',
        a: 'ทำสามอย่างก็พอ วางกระดาษให้แบนบนพื้นหลังที่ตัดกัน หลีกเลี่ยงเงาของมือหรือโทรศัพท์ และจัดเฟรมให้กว้างไว้ก่อนแล้วค่อยครอบตัดทีหลัง ภาพที่ถ่ายเอียงยังปรับให้ตรงได้ และลบเงาได้ด้วย “ทำให้เอกสารอ่านออก” ตราบใดที่ยังพอมองเห็นข้อความใต้เงา เครื่องมือปรับให้ตรงและปรับปรุงจะรับช่วงต่อภายหลัง',
      },
      {
        q: 'รูปถ่ายหลายรูปได้ PDF ไฟล์เดียวหรือไม่',
        a: 'ได้ ภาพที่ถ่ายเรียงต่อกันตามลำดับที่คุณถ่ายและรวมเป็นเอกสารเดียว หนึ่งรูปถ่ายต่อหนึ่งหน้า คุณถ่ายหน้าที่เสียใหม่ได้ก่อนสร้างไฟล์ ซึ่งช่วยไม่ให้ต้องเริ่มทั้งหมดใหม่เพราะกระดาษแผ่นเดียวที่เบลอ',
      },
    ],
    ja: [
      {
        q: 'このツールで、書類をスキャンするには？',
        a: 'スマートフォンまたはパソコンのカメラへのアクセスを許可し、各ページを撮影します。撮影したページは一覧に追加され、複数ページの最終的なPDFを作る前に、並べ替えたり、手直ししたりできます。',
      },
      {
        q: 'カメラにアクセスできない場合は、どうなりますか？',
        a: 'カメラには、HTTPSの安全な接続と、あなたの明示的な許可が必要です。どちらかが欠けている場合や、デバイスにカメラがない場合、ツールは、すでに撮った写真を、直接読み込む方法に切り替わります。',
      },
      {
        q: 'PDFを作るために、写真はどこかに送られますか？',
        a: 'いいえ。画像は、1枚もデバイスの外に出ません。背景とコントラストの自動補正を含め、処理はすべてブラウザー内で行われます。ツールは無料で、アプリのインストールも不要です。',
      },
      {
        q: '使うのに、アプリやスキャナーが必要ですか？',
        a: 'どちらも要りません。ブラウザー上で、スマートフォンかパソコンのカメラがあれば足ります。署名した書類を1時間以内に返さなければならないのに、スキャナーもプリンターも手元にないとき、つまり、書式を送り直すときの、いちばんよくある場面で役立ちます。',
      },
      {
        q: '傾いた写真ではなく、読みやすいページを得るには？',
        a: '3つの操作で足ります。紙を、コントラストのある背景に平らに置く、手やスマートフォンが落とす影を避ける、あとで切り取ることになってもよいので、余裕をもって収める、です。傾いた写真は、まっすぐに直せます。影も、下の文字がまだ見えるなら、「書類を読みやすくする」で消せます。残りは、傾き補正とスキャン補正のツールが、あとで引き受けます。',
      },
      {
        q: '複数の写真から、1つのPDFができますか？',
        a: 'はい。撮影した順に、1枚ずつ続いて、1つのドキュメントになります。ファイルを作る前に、失敗したページを撮り直せるので、ぼやけた1枚のために、最初からやり直す必要がありません。',
      },
    ],
    uk: [
      {
        q: 'Як відсканувати документ цим інструментом?',
        a: 'Дозвольте доступ до камери Вашого телефона чи компʼютера, а потім сфотографуйте кожну сторінку: вона додається до списку, який можна переупорядкувати чи підправити перед створенням підсумкового багатосторінкового PDF.',
      },
      {
        q: 'Що буде, якщо моя камера недоступна?',
        a: 'Камера потребує безпечного зʼєднання HTTPS і Вашого явного дозволу. Якщо чогось із двох бракує або пристрій не має камери, інструмент перемикається на пряме імпортування вже зробленого фото.',
      },
      {
        q: 'Чи мої фото кудись надсилаються, щоб створити PDF?',
        a: 'Ні, жодне зображення не залишає Вашого пристрою: уся обробка, зокрема автоматичне очищення тла й контрасту, відбувається в браузері. Інструмент безкоштовний і не потребує встановлення жодного застосунку.',
      },
      {
        q: 'Чи потрібен застосунок або сканер, щоб ним користуватися?',
        a: 'Ні те, ні інше: достатньо камери телефона чи компʼютера, у браузері. Це корисно, коли треба повернути підписаний документ протягом години, а ні сканера, ні принтера під рукою немає: найчастіший випадок форми, яку треба надіслати назад.',
      },
      {
        q: 'Як отримати читабельну сторінку, а не криве фото?',
        a: 'Достатньо трьох дій: покласти аркуш рівно на контрастне тло, уникати тіні від руки чи телефона й кадрувати з запасом, навіть якщо потім доведеться обрізати. Фото, зроблене навскіс, можна вирівняти, а тінь прибирає «Зробити документ читабельним», доки текст під нею ще видно. Інструменти вирівнювання та покращення підхоплюють після цього.',
      },
      {
        q: 'Чи кілька фото дають один PDF?',
        a: 'Так, знімки йдуть у порядку, в якому Ви їх робите, й утворюють один документ, одне фото на сторінку. Ви можете перезняти невдалу сторінку перед створенням файлу, що уникає необхідності все починати заново через один розмитий аркуш.',
      },
    ],
    ko: [
      {
        q: '이 도구로 문서를 스캔하려면 어떻게 하나요?',
        a: '휴대폰이나 컴퓨터의 카메라 접근을 허용한 다음 각 페이지를 촬영하세요. 페이지는 목록에 추가되며, 여러 페이지짜리 최종 PDF를 만들기 전에 순서를 바꾸거나 손볼 수 있습니다.',
      },
      {
        q: '카메라에 접근할 수 없으면 어떻게 되나요?',
        a: '카메라를 사용하려면 HTTPS 보안 연결과 사용자의 명시적인 허용이 필요합니다. 둘 중 하나가 없거나 기기에 카메라가 없으면 도구가 이미 찍어 둔 사진을 바로 가져오는 방식으로 전환됩니다.',
      },
      {
        q: 'PDF를 만들기 위해 사진이 어딘가로 전송되나요?',
        a: '아니요, 어떤 이미지도 기기 밖으로 나가지 않습니다. 배경과 대비의 자동 정리를 포함한 모든 처리는 브라우저에서 이루어집니다. 도구는 무료이며 설치할 앱이 필요 없습니다.',
      },
      {
        q: '사용하려면 앱이나 스캐너가 필요한가요?',
        a: '둘 다 필요 없습니다. 브라우저에서 휴대폰이나 컴퓨터의 카메라만 있으면 됩니다. 스캐너도 프린터도 가까이에 없는데 한 시간 안에 서명한 문서를 돌려보내야 할 때 유용하며, 다시 보내야 하는 양식에서 가장 흔한 경우입니다.',
      },
      {
        q: '비뚤어진 사진 대신 읽기 좋은 페이지를 얻으려면 어떻게 하나요?',
        a: '세 가지만 지키면 됩니다. 용지를 대비되는 배경 위에 평평하게 놓고, 손이나 휴대폰의 그림자가 지지 않도록 하고, 나중에 잘라 내더라도 여유를 두고 촬영하세요. 비스듬히 찍은 사진은 바로잡을 수 있고, 그림자도 아래 글자가 아직 보인다면 「문서를 읽기 쉽게 만들기」로 없앨 수 있습니다. 나머지는 이후에 방향 바로잡기와 개선 도구가 처리합니다.',
      },
      {
        q: '사진 여러 장이 PDF 하나가 되나요?',
        a: '네, 촬영한 순서대로 이어져 사진 한 장당 한 페이지인 하나의 문서가 됩니다. 파일을 만들기 전에 잘못 찍은 페이지를 다시 찍을 수 있으므로, 흐릿한 한 장 때문에 모든 것을 처음부터 다시 하지 않아도 됩니다.',
      },
    ],
    ru: [
      {
        q: 'Как отсканировать документ с помощью этого инструмента?',
        a: 'Разрешите доступ к камере вашего телефона или компьютера, а затем сфотографируйте каждую страницу: она добавляется в список, порядок которого можно изменить или который можно поправить перед созданием итогового многостраничного PDF.',
      },
      {
        q: 'Что будет, если моя камера недоступна?',
        a: 'Для камеры нужно защищённое соединение по HTTPS и ваше явное разрешение. Если одного из двух не хватает или у устройства нет камеры, инструмент переключается на прямую загрузку уже сделанной фотографии.',
      },
      {
        q: 'Отправляются ли мои фотографии куда-либо для создания PDF?',
        a: 'Нет, ни одно изображение не покидает ваше устройство: вся обработка, включая автоматическую очистку фона и контраста, происходит в браузере. Инструмент бесплатный и не требует установки приложения.',
      },
      {
        q: 'Нужны ли для этого приложение или сканер?',
        a: 'Ни то, ни другое: достаточно камеры телефона или компьютера в браузере. Это удобно, когда нужно в течение часа вернуть подписанный документ, а под рукой нет ни сканера, ни принтера, — самый частый случай формы, которую нужно отправить обратно.',
      },
      {
        q: 'Как получить читаемую страницу, а не перекошенное фото?',
        a: 'Достаточно трёх действий: положить лист ровно на контрастный фон, избегать тени от руки или телефона и снимать с запасом, даже если потом придётся обрезать. Фотографию, снятую под углом, можно выровнять, а тень убирает «Сделать документ читаемым», пока текст под ней ещё различим. Инструменты выравнивания и улучшения подхватывают работу после этого.',
      },
      {
        q: 'Даёт ли несколько фотографий один PDF?',
        a: 'Да, снимки идут в том порядке, в каком вы их делаете, и образуют единый документ, по одной фотографии на страницу. Неудавшуюся страницу можно переснять до создания файла, что избавляет от необходимости начинать всё заново из-за одного размытого листа.',
      },
    ],
    zh: [
      {
        q: '如何用这个工具扫描文档？',
        a: '允许访问您手机或电脑的相机，然后拍摄每一页：它会被添加到一个列表中，在生成最终的多页 PDF 之前，您可以重新排序或修饰。',
      },
      {
        q: '如果我的相机无法访问，会怎样？',
        a: '使用相机需要 HTTPS 安全连接和您的明确授权。如果缺少其中之一，或者设备没有相机，工具会切换到直接导入已经拍好的照片。',
      },
      {
        q: '我的照片会被发送到什么地方来创建 PDF 吗？',
        a: '不会，没有任何图像离开您的设备：全部处理，包括背景和对比度的自动清理，都在浏览器中进行。这个工具免费，无需安装任何应用。',
      },
      {
        q: '使用它需要应用或扫描仪吗？',
        a: '两者都不需要：手机或电脑的相机，在浏览器中就足够了。当需要在一小时内交回一份已签名的文档，而手边既没有扫描仪也没有打印机时，这很有用——这是需要寄回的表格最常见的情形。',
      },
      {
        q: '如何得到一页清晰可读的页面，而不是一张歪斜的照片？',
        a: '做到三点就够了：把纸平放在对比鲜明的背景上，避免手或手机投下的阴影，取景宽一些，之后再裁剪。斜着拍的照片仍然可以摆正，阴影也可以用“让文档变得清晰可读”去除，只要下面的文字还能辨认。校正和优化的工具，会在事后接手。',
      },
      {
        q: '多张照片会合成一个 PDF 吗？',
        a: '会的，各次拍摄按您拍摄的顺序依次排列，形成一个单独的文档，每张照片一页。在生成文件之前，您可以重拍一页拍坏的页面，这样就不必为了一张模糊的纸而全部重来。',
      },
    ],
    pl: [
      {
        q: 'Jak zeskanować dokument tym narzędziem?',
        a: 'Zezwól na dostęp do kamery telefonu lub komputera, a następnie sfotografuj każdą stronę: zostaje dodana do listy, którą możesz uporządkować lub poprawić przed utworzeniem końcowego, wielostronicowego pliku PDF.',
      },
      {
        q: 'Co się dzieje, jeśli moja kamera nie jest dostępna?',
        a: 'Kamera wymaga bezpiecznego połączenia HTTPS i Twojej wyraźnej zgody. Jeśli brakuje jednego z tych dwóch warunków, albo urządzenie nie ma kamery, narzędzie przechodzi do bezpośredniego importu już zrobionego zdjęcia.',
      },
      {
        q: 'Czy moje zdjęcia są gdzieś wysyłane, aby utworzyć plik PDF?',
        a: 'Nie, żaden obraz nie opuszcza Twojego urządzenia: całe przetwarzanie, w tym automatyczne czyszczenie tła i kontrastu, odbywa się w przeglądarce. Narzędzie jest darmowe i nie wymaga instalowania żadnej aplikacji.',
      },
      {
        q: 'Czy potrzebna jest aplikacja lub skaner, aby z niego korzystać?',
        a: 'Ani jedno, ani drugie: wystarczy kamera telefonu lub komputera, w przeglądarce. Jest to przydatne, gdy trzeba odesłać podpisany dokument w mniej niż godzinę, a nie ma pod ręką ani skanera, ani drukarki — najczęstszy przypadek formularza do odesłania.',
      },
      {
        q: 'Jak uzyskać czytelną stronę zamiast przekrzywionego zdjęcia?',
        a: 'Wystarczą trzy gesty: położyć kartkę płasko na kontrastowym tle, unikać cienia rzucanego przez rękę lub telefon i kadrować z zapasem, nawet jeśli trzeba będzie potem przyciąć. Zdjęcie zrobione pod kątem można wyprostować, a cień usunie „Popraw czytelność dokumentu”, o ile tekst pod nim jest jeszcze widoczny. Narzędzia do prostowania i poprawy jakości zajmują się resztą później.',
      },
      {
        q: 'Czy kilka zdjęć tworzy jeden plik PDF?',
        a: 'Tak, kolejne zdjęcia następują po sobie w kolejności robienia i tworzą jeden dokument, jedno zdjęcie na stronę. Możesz powtórzyć nieudaną stronę przed utworzeniem pliku, co pozwala uniknąć zaczynania wszystkiego od nowa z powodu jednej rozmazanej kartki.',
      },
    ],
    tr: [
      {
        q: 'Bu araçla bir belge nasıl taranır?',
        a: 'Telefonunuzun veya bilgisayarınızın kamerasına erişime izin verin, ardından her sayfayı fotoğraflayın: sayfa, nihai, çok sayfalı PDF’i oluşturmadan önce yeniden sıralayabileceğiniz veya rötuşlayabileceğiniz bir listeye eklenir.',
      },
      {
        q: 'Kameram erişilebilir değilse ne olur?',
        a: 'Kamera, güvenli bir HTTPS bağlantısı ve açık izninizi gerektirir. İkisinden biri eksikse, veya cihazın kamerası yoksa, araç zaten çekilmiş bir fotoğrafın doğrudan içe aktarılmasına geçer.',
      },
      {
        q: 'Fotoğraflarım PDF’i oluşturmak için bir yere mi gönderiliyor?',
        a: 'Hayır, hiçbir görsel cihazınızdan çıkmaz: arka planın ve kontrastın otomatik temizlenmesi dahil tüm işlem tarayıcıda gerçekleşir. Araç ücretsizdir ve kurulacak bir uygulama gerektirmez.',
      },
      {
        q: 'Kullanmak için bir uygulama veya bir tarayıcı gerekir mi?',
        a: 'Ne biri ne diğeri: tarayıcıdaki telefon veya bilgisayar kamerası yeterlidir. İmzalı bir belgeyi bir saatten kısa sürede geri göndermeniz gerektiğinde ve elinizde ne tarayıcı ne yazıcı olduğunda kullanışlıdır — yeniden gönderilecek bir formun en yaygın durumu.',
      },
      {
        q: 'Eğik bir fotoğraf yerine okunaklı bir sayfa nasıl elde edilir?',
        a: 'Üç hareket yeterlidir: yaprağı kontrastlı bir zeminin üzerine düz koymak, elin veya telefonun düşen gölgesinden kaçınmak ve sonradan kesmek gerekse bile bol bir çerçeveyle çekmek. Açılı çekilmiş bir fotoğraf düzeltilebilir, gölge de, altındaki metin hâlâ seçilebiliyorsa «Belgeyi okunaklı hale getir» ile silinir. Düzeltme ve iyileştirme araçları geri kalanını sonra halleder.',
      },
      {
        q: 'Birden çok fotoğraf tek bir PDF mi oluşturur?',
        a: 'Evet, çekimler yaptığınız sırayla art arda gelir ve tek bir belge oluşturur, sayfa başına bir fotoğraf. Dosyayı oluşturmadan önce başarısız bir sayfayı yeniden çekebilirsiniz, bu da tek bir bulanık sayfa yüzünden her şeye yeniden başlamayı önler.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara memindai dokumen dengan alat ini?',
        a: 'Izinkan akses ke kamera ponsel atau komputer Anda, lalu foto setiap halaman: halaman itu ditambahkan ke daftar yang dapat Anda susun ulang atau perbaiki sebelum menghasilkan PDF akhir multi-halaman.',
      },
      {
        q: 'Apa yang terjadi jika kamera saya tidak dapat diakses?',
        a: 'Kamera memerlukan koneksi aman HTTPS dan izin eksplisit dari Anda. Jika salah satunya tidak ada, atau perangkat tidak memiliki kamera, alat ini beralih ke impor langsung foto yang sudah diambil.',
      },
      {
        q: 'Apakah foto saya dikirim ke suatu tempat untuk membuat PDF?',
        a: 'Tidak, tidak ada gambar yang meninggalkan perangkat Anda: seluruh pemrosesan, termasuk pembersihan otomatis latar belakang dan kontras, terjadi di peramban. Alat ini gratis dan tidak memerlukan aplikasi apa pun untuk dipasang.',
      },
      {
        q: 'Apakah diperlukan aplikasi atau pemindai untuk menggunakannya?',
        a: 'Tidak keduanya: kamera ponsel atau komputer sudah cukup, di dalam peramban. Ini berguna saat Anda harus mengembalikan dokumen yang sudah ditandatangani dalam waktu satu jam dan tidak punya pemindai atau printer di tangan — kasus paling umum dari formulir yang perlu dikirim balik.',
      },
      {
        q: 'Bagaimana cara mendapatkan halaman yang terbaca, bukan foto yang miring?',
        a: 'Tiga langkah sudah cukup: letakkan lembaran rata di atas latar belakang yang kontras, hindari bayangan tangan atau ponsel, dan ambil gambar dengan sudut lebar meskipun perlu dipotong ulang nanti. Foto yang diambil miring masih bisa diluruskan, dan bayangan dapat dihapus dengan «Jadikan dokumen mudah dibaca», selama teks di bawahnya masih terlihat. Alat perataan dan peningkatan kualitas mengambil alih setelahnya.',
      },
      {
        q: 'Apakah beberapa foto menghasilkan satu PDF?',
        a: 'Ya, pengambilan gambar mengikuti urutan saat Anda memotretnya dan membentuk satu dokumen tunggal, satu foto per halaman. Anda dapat mengulang halaman yang gagal sebelum menghasilkan berkas, sehingga tidak perlu mengulang semuanya hanya karena satu lembar buram.',
      },
    ],
    nl: [
      {
        q: 'Hoe scan ik een document met deze tool?',
        a: 'Geef toegang tot de camera van uw telefoon of computer en fotografeer daarna elke pagina: ze wordt toegevoegd aan een lijst die u kunt herordenen of bijwerken voordat u de uiteindelijke PDF met meerdere pagina’s genereert.',
      },
      {
        q: 'Wat gebeurt er als mijn camera niet toegankelijk is?',
        a: 'De camera vereist een beveiligde HTTPS-verbinding en uw expliciete toestemming. Ontbreekt een van beide, of heeft het apparaat geen camera, dan schakelt de tool over op het rechtstreeks importeren van een al gemaakte foto.',
      },
      {
        q: 'Worden mijn foto’s ergens naartoe gestuurd om de PDF te maken?',
        a: 'Nee, geen enkele afbeelding verlaat uw apparaat: de hele verwerking, inclusief het automatisch opschonen van achtergrond en contrast, gebeurt in de browser. De tool is gratis en vereist geen enkele te installeren app.',
      },
      {
        q: 'Is er een app of een scanner nodig om deze te gebruiken?',
        a: 'Geen van beide: de camera van de telefoon of computer volstaat, in de browser. Handig wanneer u binnen een uur een ondertekend document moet terugsturen en geen scanner of printer bij de hand hebt — het meest voorkomende geval van een formulier dat opnieuw moet worden verzonden.',
      },
      {
        q: 'Hoe krijgt u een leesbare pagina in plaats van een scheve foto?',
        a: 'Drie gebaren volstaan: het vel plat op een contrasterende ondergrond leggen, de geworpen schaduw van de hand of de telefoon vermijden en ruim in beeld brengen, ook al moet er achteraf worden bijgesneden. Een foto die schuin is genomen kan worden rechtgetrokken, en een schaduw verdwijnt met «Een document leesbaar maken», zolang de tekst eronder nog te zien is. De tools voor rechttrekken en verbeteren zorgen daarna voor de rest.',
      },
      {
        q: 'Leveren meerdere foto’s één enkele PDF op?',
        a: 'Ja, de opnames volgen elkaar op in de volgorde waarin u ze maakt en vormen één document, één foto per pagina. U kunt een mislukte pagina overnieuw doen voordat u het bestand produceert, wat voorkomt dat u alles opnieuw moet beginnen vanwege één wazig vel.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để quét một tài liệu bằng công cụ này?',
        a: 'Cho phép truy cập camera của điện thoại hoặc máy tính, rồi chụp từng trang: mỗi trang được thêm vào một danh sách mà bạn có thể sắp xếp lại hoặc chỉnh sửa trước khi tạo ra tệp PDF hoàn chỉnh, nhiều trang.',
      },
      {
        q: 'Điều gì xảy ra nếu camera của tôi không truy cập được?',
        a: 'Camera cần một kết nối HTTPS an toàn và sự cho phép rõ ràng của bạn. Nếu thiếu một trong hai điều đó, hoặc thiết bị không có camera, công cụ sẽ chuyển sang nhập trực tiếp một ảnh đã chụp sẵn.',
      },
      {
        q: 'Ảnh của tôi có được gửi đi đâu đó để tạo PDF không?',
        a: 'Không, không có ảnh nào rời khỏi thiết bị của bạn: toàn bộ quá trình xử lý, bao gồm cả việc làm sạch nền và tương phản tự động, diễn ra ngay trên trình duyệt. Công cụ miễn phí và không cần cài đặt ứng dụng nào.',
      },
      {
        q: 'Có cần một ứng dụng hay một máy quét để dùng công cụ này không?',
        a: 'Không cần cái nào cả: chỉ cần camera của điện thoại hoặc máy tính, ngay trên trình duyệt. Điều này hữu ích khi bạn phải gửi trả một tài liệu đã ký trong vòng một giờ mà không có máy quét hay máy in trong tay — trường hợp thường gặp nhất với một biểu mẫu cần gửi lại.',
      },
      {
        q: 'Làm sao để có một trang dễ đọc thay vì một tấm ảnh chụp lệch?',
        a: 'Chỉ cần ba thao tác: đặt tờ giấy nằm phẳng trên một nền tương phản, tránh bóng đổ của tay hay điện thoại, và chụp rộng để có thể cắt lại sau. Một tấm ảnh chụp nghiêng vẫn có thể làm thẳng lại, còn bóng đổ thì xóa được bằng «Làm rõ tài liệu khó đọc», miễn là chữ bên dưới vẫn còn nhìn ra. Các công cụ làm thẳng và cải thiện sẽ đảm nhận phần còn lại sau đó.',
      },
      {
        q: 'Nhiều ảnh có tạo ra một PDF duy nhất không?',
        a: 'Có, các lượt chụp nối tiếp nhau theo thứ tự bạn chụp và tạo thành một tài liệu duy nhất, mỗi trang một ảnh. Bạn có thể chụp lại một trang bị hỏng trước khi tạo tệp, tránh phải làm lại từ đầu chỉ vì một tờ bị mờ.',
      },
    ],
  },
}
