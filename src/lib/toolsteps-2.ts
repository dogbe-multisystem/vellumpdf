import type { StepsParOutil } from './toolsteps-types'

/**
 * Modes d'emploi, fichier 2 sur 4 (découpage par groupes d'outils, pour que
 * quatre rédactions se mènent en parallèle sans se marcher dessus).
 * Voir `toolsteps-types.ts` pour la règle de rédaction.
 *
 * `caviarder` sert de modèle aux trois autres fichiers : titre qui reprend la
 * requête telle qu'elle est tapée, étapes écrites d'après les libellés réels
 * de `src/pages/tools/RedactPdf.tsx`, et une note qui dit la contrepartie au
 * lieu de la taire.
 */
export const toolSteps2: StepsParOutil = {
  caviarder: {
    fr: {
      titre: 'Comment caviarder un PDF, étape par étape',
      intro:
        'Caviarder, ce n’est pas poser un rectangle noir par-dessus un passage : c’est retirer ce passage du fichier. Voici la manœuvre complète dans VellumPDF, où tout se calcule sur votre appareil.',
      steps: [
        {
          titre: 'Déposez le PDF à caviarder',
          texte:
            'Glissez le document dans la zone de dépôt, ou cliquez pour parcourir vos fichiers. La première page s’affiche aussitôt. Un fichier protégé par mot de passe est refusé avec un message clair : il faut d’abord passer par l’outil de déverrouillage.',
        },
        {
          titre: 'Tracez les zones à masquer sur l’aperçu',
          texte:
            'Cliquez-glissez directement sur la page affichée pour dessiner un rectangle sur chaque passage à retirer. Le compteur indique combien de zones sont posées sur la page courante et combien au total. « Annuler la dernière », « Tout effacer » et la croix de chaque zone corrigent une erreur de tracé.',
        },
        {
          titre: 'Laissez les motifs proposer les zones répétitives',
          texte:
            'Le panneau « Caviarder par motif » cherche dans tout le document les numéros AVS, IBAN, adresses e-mail, téléphones suisses, dates, montants en francs ou en euros, un texte libre, ou une expression régulière de votre choix. Les correspondances sont proposées sur l’aperçu, jamais appliquées d’office.',
        },
        {
          titre: 'Vérifiez page par page avant d’appliquer',
          texte:
            'Parcourez les pages avec les flèches et relisez chaque zone, proposée ou tracée à la main. Une zone de trop se retire d’un clic, et « Retirer les zones proposées » annule d’un coup toute la détection automatique.',
        },
        {
          titre: 'Cliquez sur « Caviarder et télécharger »',
          texte:
            'VellumPDF reconstruit le document sans le contenu masqué, puis le télécharge. Un copier-coller sur la zone caviardée ne renvoie plus rien, et la recherche de votre lecteur ne trouve plus le mot : c’est le test qu’un rectangle noir échoue immédiatement.',
        },
      ],
      note: 'La contrepartie est assumée : chaque page caviardée est reconstruite en image, donc son texte n’est plus sélectionnable ; les autres pages gardent le leur, sauf si vous cochez « Convertir toutes les pages en images ». S’il vous faut un fichier cherchable, repassez le résultat par la reconnaissance de caractères. Et sur un scan sans couche de texte, la détection par motif ne trouve rien — faites l’OCR d’abord, ou tracez les zones à la main.',
    },
    de: {
      titre: 'PDF schwärzen: Schritt für Schritt',
      intro:
        'Schwärzen heisst nicht, ein schwarzes Rechteck über eine Stelle zu legen, sondern diese Stelle aus der Datei zu entfernen. So gehen Sie in VellumPDF vor — alles wird auf Ihrem Gerät berechnet.',
      steps: [
        {
          titre: 'Legen Sie das zu schwärzende PDF ab',
          texte:
            'Ziehen Sie das Dokument in das Ablagefeld oder klicken Sie, um Ihre Dateien zu durchsuchen. Die erste Seite erscheint sofort. Eine passwortgeschützte Datei wird mit einer klaren Meldung abgelehnt: Entsperren Sie sie zuerst mit dem entsprechenden Werkzeug.',
        },
        {
          titre: 'Zeichnen Sie die Zonen auf der Vorschau',
          texte:
            'Klicken und ziehen Sie direkt über die angezeigte Seite, um über jede zu entfernende Stelle ein Rechteck zu legen. Die Anzeige nennt die Anzahl Zonen auf der aktuellen Seite und insgesamt. «Letzte rückgängig machen», «Alles löschen» und das Kreuz jeder Zone korrigieren einen Fehlgriff.',
        },
        {
          titre: 'Lassen Sie Muster die wiederkehrenden Stellen vorschlagen',
          texte:
            'Das Feld «Nach Muster schwärzen» durchsucht das ganze Dokument nach AHV-Nummern, IBAN, E-Mail-Adressen, Schweizer Telefonnummern, Daten, Beträgen in Franken oder Euro, einem freien Text oder einem regulären Ausdruck Ihrer Wahl. Die Treffer werden auf der Vorschau vorgeschlagen, nie von selbst angewendet.',
        },
        {
          titre: 'Prüfen Sie Seite für Seite, bevor Sie anwenden',
          texte:
            'Blättern Sie mit den Pfeilen durch die Seiten und lesen Sie jede Zone nach, ob vorgeschlagen oder von Hand gezeichnet. Eine Zone zu viel entfernen Sie mit einem Klick, und «Vorgeschlagene Zonen entfernen» hebt die ganze automatische Erkennung auf einmal auf.',
        },
        {
          titre: 'Klicken Sie auf «Schwärzen und herunterladen»',
          texte:
            'VellumPDF baut das Dokument ohne den verdeckten Inhalt neu auf und lädt es herunter. Kopieren und Einfügen auf der geschwärzten Stelle gibt nichts mehr zurück, und die Suche Ihres Lesegeräts findet das Wort nicht mehr — der Test, an dem ein schwarzes Rechteck sofort scheitert.',
        },
      ],
      note: 'Der Preis dafür wird offen genannt: Jede geschwärzte Seite wird als Bild neu aufgebaut, ihr Text ist also nicht mehr auswählbar; die übrigen Seiten behalten ihren Text, ausser Sie aktivieren «Alle Seiten in Bilder umwandeln». Brauchen Sie eine durchsuchbare Datei, schicken Sie das Ergebnis durch die Texterkennung. Und bei einem Scan ohne Textebene findet die Mustersuche nichts — führen Sie zuerst die OCR aus oder zeichnen Sie die Zonen von Hand.',
    },
    it: {
      titre: 'Come oscurare un PDF, passo dopo passo',
      intro:
        'Oscurare non significa posare un rettangolo nero sopra un passaggio: significa togliere quel passaggio dal file. Ecco la procedura completa in VellumPDF, dove tutto viene calcolato sul suo dispositivo.',
      steps: [
        {
          titre: 'Depositi il PDF da oscurare',
          texte:
            'Trascini il documento nell’area di deposito, oppure clicchi per sfogliare i suoi file. La prima pagina appare subito. Un file protetto da password viene rifiutato con un messaggio chiaro: occorre prima passare dallo strumento di sblocco.',
        },
        {
          titre: 'Tracci le zone da mascherare sull’anteprima',
          texte:
            'Clicchi e trascini direttamente sulla pagina visualizzata per disegnare un rettangolo su ogni passaggio da togliere. Il contatore indica quante zone sono poste sulla pagina corrente e quante in tutto. «Annulla l’ultima», «Cancella tutto» e la crocetta di ogni zona correggono un tracciato sbagliato.',
        },
        {
          titre: 'Lasci che i modelli propongano le zone ripetitive',
          texte:
            'Il pannello «Oscura per motivo» cerca in tutto il documento numeri AVS, IBAN, indirizzi e-mail, telefoni svizzeri, date, importi in franchi o in euro, un testo libero o un’espressione regolare a sua scelta. Le corrispondenze vengono proposte sull’anteprima, mai applicate d’ufficio.',
        },
        {
          titre: 'Verifichi pagina per pagina prima di applicare',
          texte:
            'Scorra le pagine con le frecce e rilegga ogni zona, proposta o tracciata a mano. Una zona di troppo si toglie con un clic, e «Rimuovi le zone proposte» annulla in un colpo solo tutto il rilevamento automatico.',
        },
        {
          titre: 'Clicchi su «Oscura e scarica»',
          texte:
            'VellumPDF ricostruisce il documento senza il contenuto mascherato, poi lo scarica. Un copia-incolla sulla zona oscurata non restituisce più nulla, e la ricerca del suo lettore non trova più la parola: è la prova che un rettangolo nero fallisce immediatamente.',
        },
      ],
      note: 'La contropartita è dichiarata: ogni pagina oscurata viene ricostruita come immagine, quindi il suo testo non è più selezionabile; le altre pagine conservano il loro, salvo se attiva «Convertire tutte le pagine in immagini». Se le serve un file ricercabile, ripassi il risultato dal riconoscimento dei caratteri. E su una scansione senza livello di testo il rilevamento per modello non trova nulla — esegua prima l’OCR, oppure tracci le zone a mano.',
    },
    en: {
      titre: 'How to redact a PDF, step by step',
      intro:
        'Redacting is not drawing a black rectangle over a passage: it is removing that passage from the file. Here is the full procedure in VellumPDF, where everything is computed on your own device.',
      steps: [
        {
          titre: 'Drop in the PDF you want to redact',
          texte:
            'Drag the document onto the drop area, or click to browse your files. The first page appears straight away. A password-protected file is refused with a plain message: unlock it first with the dedicated tool.',
        },
        {
          titre: 'Draw the areas to mask on the preview',
          texte:
            'Click and drag directly on the displayed page to draw a rectangle over each passage to remove. A counter shows how many areas sit on the current page and how many in total. “Undo last”, “Clear all” and the cross on each area fix a mis-drawn box.',
        },
        {
          titre: 'Let patterns propose the repetitive areas',
          texte:
            'The “Redact by pattern” panel searches the whole document for AHV numbers, IBANs, e-mail addresses, Swiss phone numbers, dates, amounts in francs or euros, a free text, or a regular expression of your own. Matches are proposed on the preview, never applied on their own.',
        },
        {
          titre: 'Check page by page before applying',
          texte:
            'Move through the pages with the arrows and read every area again, proposed or hand-drawn. One area too many is removed with a click, and “Remove proposed zones” cancels the whole automatic detection at once.',
        },
        {
          titre: 'Click “Redact and download”',
          texte:
            'VellumPDF rebuilds the document without the masked content, then downloads it. Copying and pasting over the redacted area returns nothing, and your reader’s search no longer finds the word — the test a black rectangle fails immediately.',
        },
      ],
      note: 'The trade-off is stated openly: every redacted page is rebuilt as an image, so its text is no longer selectable; the other pages keep theirs unless you tick “Turn every page into an image”. If you need a searchable file, run the result through character recognition. And on a scan with no text layer, pattern detection finds nothing — run OCR first, or draw the areas by hand.',
    },
    es: {
      titre: 'Cómo censurar un PDF, paso a paso',
      intro:
        'Censurar no es poner un rectángulo negro sobre un pasaje: es eliminar ese pasaje del archivo. Aquí tiene el procedimiento completo en VellumPDF, donde todo se calcula en su dispositivo.',
      steps: [
        {
          titre: 'Suba el PDF que desea censurar',
          texte:
            'Arrastre el documento a la zona de depósito, o haga clic para explorar sus archivos. La primera página aparece de inmediato. Un archivo protegido con contraseña se rechaza con un mensaje claro: primero debe pasar por la herramienta de desbloqueo.',
        },
        {
          titre: 'Trace las zonas que desea ocultar sobre la vista previa',
          texte:
            'Haga clic y arrastre directamente sobre la página mostrada para dibujar un rectángulo sobre cada pasaje que desea eliminar. El contador indica cuántas zonas hay en la página actual y cuántas en total. «Deshacer la última», «Borrar todo» y la cruz de cada zona corrigen un trazado erróneo.',
        },
        {
          titre: 'Deje que los patrones propongan las zonas repetitivas',
          texte:
            'El panel «Censurar por patrón» busca en todo el documento números AVS (seguro social suizo), IBAN, direcciones de correo electrónico, teléfonos suizos, fechas, importes en francos o en euros, un texto libre, o una expresión regular de su elección. Las coincidencias se proponen sobre la vista previa, nunca se aplican de forma automática.',
        },
        {
          titre: 'Verifique página por página antes de aplicar',
          texte:
            'Recorra las páginas con las flechas y vuelva a leer cada zona, propuesta o trazada a mano. Una zona de más se retira con un clic, y «Quitar las zonas propuestas» anula de golpe toda la detección automática.',
        },
        {
          titre: 'Haga clic en «Censurar y descargar»',
          texte:
            'VellumPDF reconstruye el documento sin el contenido oculto y luego lo descarga. Copiar y pegar sobre la zona censurada ya no devuelve nada, y la búsqueda de su lector ya no encuentra la palabra: esa es la prueba de que un rectángulo negro falla de inmediato.',
        },
      ],
      note: 'La contrapartida se asume abiertamente: cada página censurada se reconstruye como imagen, por lo que su texto ya no es seleccionable; las demás páginas conservan el suyo, salvo si marca «Convertir todas las páginas en imágenes». Si necesita un archivo con texto localizable, vuelva a pasar el resultado por el reconocimiento de caracteres. Y en un escaneo sin capa de texto, la detección por patrón no encuentra nada: haga primero el OCR, o trace las zonas a mano.',
    },
    pt: {
      titre: 'Como ocultar um PDF, passo a passo',
      intro:
        'Ocultar não é colocar um retângulo preto sobre um trecho: é remover esse trecho do arquivo. Veja o procedimento completo no VellumPDF, onde tudo é calculado no seu dispositivo.',
      steps: [
        {
          titre: 'Envie o PDF que deseja ocultar',
          texte:
            'Arraste o documento para a zona de depósito, ou clique para procurar nos seus arquivos. A primeira página aparece na hora. Um arquivo protegido por senha é recusado com uma mensagem clara: primeiro ele deve passar pela ferramenta de desbloqueio.',
        },
        {
          titre: 'Trace as zonas a esconder sobre a pré-visualização',
          texte:
            'Clique e arraste diretamente sobre a página exibida para desenhar um retângulo sobre cada trecho que deseja remover. O contador indica quantas zonas há na página atual e quantas no total. «Desfazer a última», «Apagar tudo» e o X de cada zona corrigem um traçado errado.',
        },
        {
          titre: 'Deixe os padrões proporem as zonas repetitivas',
          texte:
            'O painel «Ocultar por padrão» procura em todo o documento números AVS (previdência social suíça), IBAN, endereços de e-mail, telefones suíços, datas, valores em francos ou em euros, um texto livre ou uma expressão regular de sua escolha. As ocorrências são propostas sobre a pré-visualização, nunca aplicadas automaticamente.',
        },
        {
          titre: 'Confira página por página antes de aplicar',
          texte:
            'Percorra as páginas com as setas e releia cada zona, proposta ou traçada à mão. Uma zona a mais é retirada com um clique, e «Remover as áreas propostas» anula de uma vez toda a detecção automática.',
        },
        {
          titre: 'Clique em «Ocultar e baixar»',
          texte:
            'O VellumPDF reconstrói o documento sem o conteúdo escondido e depois o baixa. Copiar e colar sobre a zona ocultada não retorna mais nada, e a busca do seu leitor não encontra mais a palavra: é justamente o teste em que um retângulo preto falha na hora.',
        },
      ],
      note: 'A contrapartida é assumida abertamente: cada página ocultada é reconstruída como imagem, então o texto dela deixa de ser selecionável; as outras páginas mantêm o delas, a não ser que você marque «Converter todas as páginas em imagens». Se você precisar de um arquivo com texto pesquisável, passe o resultado de novo pelo reconhecimento de caracteres. E em uma digitalização sem camada de texto, a detecção por padrão não encontra nada: faça primeiro o OCR, ou trace as zonas à mão.',
    },
    hi: {
      titre: 'PDF को रिडैक्ट कैसे करें, चरण-दर-चरण',
      intro:
        'रिडैक्ट करना किसी अंश पर काला आयत रख देना नहीं है: यह उस अंश को फ़ाइल से हटाना है। यहाँ VellumPDF में पूरी प्रक्रिया है, जहाँ सब कुछ आपके डिवाइस पर तैयार होता है।',
      steps: [
        {
          titre: 'रिडैक्ट करने वाली PDF छोड़ें',
          texte:
            'दस्तावेज़ को छोड़ने वाले क्षेत्र में खींचें, या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें। पहला पृष्ठ तुरंत दिखता है। पासवर्ड से सुरक्षित फ़ाइल एक साफ़ संदेश के साथ अस्वीकार की जाती है: पहले अनलॉक टूल से गुज़रना पड़ता है।',
        },
        {
          titre: 'प्रीव्यू पर छिपाने वाले हिस्से खींचें',
          texte:
            'दिख रहे पृष्ठ पर सीधे क्लिक करके खींचें, हर उस अंश पर एक आयत बनाने के लिए जिसे हटाना है। काउंटर बताता है कि मौजूदा पृष्ठ पर कितने हिस्से रखे हैं और कुल कितने। “आख़िरी वाला रद्द करें”, “सब मिटाएँ” और हर हिस्से का क्रॉस खींचने की गलती सुधारते हैं।',
        },
        {
          titre: 'दोहराए जाने वाले हिस्से पैटर्न से सुझाने दें',
          texte:
            '“पैटर्न से रिडैक्ट करें” पैनल पूरे दस्तावेज़ में AVS नंबर, IBAN, ईमेल पते, स्विस फ़ोन नंबर, तारीख़ें, फ़्रैंक या यूरो में राशियाँ, कोई मनचाहा टेक्स्ट, या आपकी पसंद का रेगुलर एक्सप्रेशन खोजता है। मेल खाते हिस्से प्रीव्यू पर सुझाए जाते हैं, अपने आप कभी लागू नहीं होते।',
        },
        {
          titre: 'लागू करने से पहले पृष्ठ-दर-पृष्ठ जाँचें',
          texte:
            'तीरों से पृष्ठों में घूमें और हर हिस्से को दोबारा पढ़ें, चाहे सुझाया गया हो या हाथ से खींचा। फ़ालतू हिस्सा एक क्लिक से हटता है, और “सुझाए गए हिस्से हटाएँ” पूरी स्वचालित पहचान को एक साथ रद्द कर देता है।',
        },
        {
          titre: '“रिडैक्ट करें और डाउनलोड करें” पर क्लिक करें',
          texte:
            'VellumPDF दस्तावेज़ को छिपाई गई सामग्री के बिना दोबारा बनाता है, फिर उसे डाउनलोड करता है। रिडैक्ट किए हिस्से पर कॉपी-पेस्ट अब कुछ नहीं देता, और आपके रीडर की खोज शब्द को नहीं पाती: यही वह परीक्षण है जिसमें काला आयत तुरंत फेल हो जाता है।',
        },
      ],
      note: 'कीमत स्वीकार की गई है: हर रिडैक्ट किया गया पृष्ठ इमेज के रूप में दोबारा बनाया जाता है, इसलिए उसका टेक्स्ट चुना नहीं जा सकता; बाकी पृष्ठ अपना टेक्स्ट रखते हैं, जब तक आप “सभी पृष्ठ इमेज में बदलें” न चुनें। अगर आपको खोजने योग्य फ़ाइल चाहिए, तो नतीजे को फिर अक्षर पहचान से गुज़ारें। और बिना टेक्स्ट परत वाले स्कैन पर पैटर्न से पहचान कुछ नहीं पाती — पहले OCR करें, या हिस्से हाथ से खींचें।',
    },
    ar: {
      titre: 'كيف تسوّد ملف PDF، خطوة بخطوة',
      intro:
        'التسويد ليس وضع مستطيل أسود فوق مقطع: بل إزالة هذا المقطع من الملف. وإليك العملية كاملة في VellumPDF، حيث يُحسب كل شيء على جهازك.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تسويده',
          texte:
            'اسحب المستند إلى منطقة الإفلات، أو انقر لاستعراض ملفاتك. تظهر الصفحة الأولى فورًا. ويُرفض الملف المحمي بكلمة مرور برسالة واضحة: فيجب أولًا المرور بأداة إزالة كلمة المرور.',
        },
        {
          titre: 'ارسم المناطق المراد إخفاؤها على المعاينة',
          texte:
            'انقر واسحب مباشرة على الصفحة المعروضة لرسم مستطيل على كل مقطع يجب إزالته. ويبيّن العدّاد كم منطقة وُضعت على الصفحة الحالية وكم في المجموع. وتصحّح «التراجع عن الأخيرة» و«مسح الكل» وعلامة × في كل منطقة أي خطأ في الرسم.',
        },
        {
          titre: 'دع الأنماط تقترح المناطق المتكررة',
          texte:
            'تبحث اللوحة «التسويد بحسب النمط» في المستند كله عن أرقام AVS وIBAN وعناوين البريد الإلكتروني والهواتف السويسرية والتواريخ والمبالغ بالفرنك أو باليورو، أو نص حر، أو تعبير نمطي من اختيارك. وتُقترح التطابقات على المعاينة، ولا تُطبَّق من تلقاء نفسها أبدًا.',
        },
        {
          titre: 'تحقق صفحة بصفحة قبل التطبيق',
          texte:
            'تصفّح الصفحات بالأسهم وأعد قراءة كل منطقة، سواء اقتُرحت أو رُسمت يدويًا. وتُزال المنطقة الزائدة بنقرة، وتلغي «إزالة المناطق المقترحة» الاكتشاف التلقائي كله دفعة واحدة.',
        },
        {
          titre: 'انقر على «تسويد وتنزيل»',
          texte:
            'يعيد VellumPDF بناء المستند دون المحتوى المخفي، ثم ينزّله. ولا يعيد النسخ واللصق على المنطقة المسوَّدة أي شيء، ولا يجد بحث قارئك الكلمة بعد الآن: وهذا الاختبار الذي يفشل فيه المستطيل الأسود فورًا.',
        },
      ],
      note: 'المقابل معلن: كل صفحة مسوَّدة تُعاد بناؤها كصورة، فلا يبقى نصها قابلًا للتحديد؛ وتحتفظ الصفحات الأخرى بنصها، إلا إذا حدّدت «تحويل كل الصفحات إلى صور». وإذا احتجت إلى ملف قابل للبحث، فمرّر النتيجة من جديد على التعرّف على الحروف. وفي مسح ضوئي بلا طبقة نص، لا يجد الاكتشاف بالنمط شيئًا — فأجرِ OCR أولًا، أو ارسم المناطق يدويًا.',
    },
    th: {
      titre: 'วิธีปกปิดข้อมูลใน PDF ทีละขั้นตอน',
      intro:
        'การปกปิดข้อมูลไม่ใช่การวางสี่เหลี่ยมสีดำทับข้อความ แต่คือการนำข้อความนั้นออกจากไฟล์ ต่อไปนี้คือขั้นตอนทั้งหมดใน VellumPDF ซึ่งคำนวณทุกอย่างบนอุปกรณ์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการปกปิดข้อมูล',
          texte:
            'ลากเอกสารมาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือกไฟล์ของคุณ หน้าแรกจะแสดงทันที ไฟล์ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธพร้อมข้อความที่ชัดเจน ต้องผ่านเครื่องมือปลดล็อกก่อน',
        },
        {
          titre: 'วาดพื้นที่ที่ต้องการซ่อนบนตัวอย่าง',
          texte:
            'คลิกแล้วลากบนหน้าที่แสดงโดยตรง เพื่อวาดสี่เหลี่ยมทับแต่ละข้อความที่ต้องการนำออก ตัวนับแสดงจำนวนพื้นที่บนหน้าปัจจุบันและจำนวนรวม “ยกเลิกรายการล่าสุด” “ล้างทั้งหมด” และกากบาทของแต่ละพื้นที่ใช้แก้ข้อผิดพลาดในการวาด',
        },
        {
          titre: 'ให้รูปแบบเสนอพื้นที่ที่ซ้ำกัน',
          texte:
            'แผง “ปกปิดข้อมูลตามรูปแบบ” ค้นหาทั่วทั้งเอกสารหาเลข AVS, IBAN, ที่อยู่อีเมล หมายเลขโทรศัพท์สวิส วันที่ จำนวนเงินเป็นฟรังก์หรือยูโร ข้อความอิสระ หรือนิพจน์ปรกติที่คุณเลือก สิ่งที่ตรงกันจะถูกเสนอบนตัวอย่าง ไม่เคยถูกใช้โดยอัตโนมัติ',
        },
        {
          titre: 'ตรวจสอบทีละหน้าก่อนใช้',
          texte:
            'ไล่ดูหน้าด้วยลูกศรและตรวจทุกพื้นที่ ทั้งที่ระบบเสนอและที่วาดด้วยมือ พื้นที่ที่เกินมาเอาออกได้ในคลิกเดียว และ “นำพื้นที่ที่เสนอออก” ยกเลิกการตรวจจับอัตโนมัติทั้งหมดในครั้งเดียว',
        },
        {
          titre: 'คลิก “ปกปิดข้อมูลและดาวน์โหลด”',
          texte:
            'VellumPDF สร้างเอกสารใหม่โดยไม่มีเนื้อหาที่ปกปิด แล้วดาวน์โหลด การคัดลอกแล้ววางบนพื้นที่ที่ปกปิดจะไม่ได้อะไรกลับมา และการค้นหาของโปรแกรมอ่านก็ไม่พบคำนั้นอีก นี่คือการทดสอบที่สี่เหลี่ยมสีดำล้มเหลวทันที',
        },
      ],
      note: 'ข้อแลกเปลี่ยนเป็นสิ่งที่ยอมรับ แต่ละหน้าที่ปกปิดข้อมูลจะถูกสร้างใหม่เป็นรูปภาพ ข้อความของหน้านั้นจึงเลือกไม่ได้อีก ส่วนหน้าอื่นคงข้อความของตนไว้ เว้นแต่คุณเลือก “แปลงทุกหน้าเป็นรูปภาพ” หากต้องการไฟล์ที่ค้นหาได้ ให้นำผลลัพธ์ไปผ่านการรู้จำอักขระอีกครั้ง และกับภาพสแกนที่ไม่มีชั้นข้อความ การตรวจจับตามรูปแบบจะไม่พบสิ่งใด ให้ทำ OCR ก่อน หรือวาดพื้นที่ด้วยมือ',
    },
    ja: {
      titre: 'PDFを墨消しする手順',
      intro:
        '墨消しとは、ある箇所の上に黒い四角形を置くことではありません。その箇所をファイルから取り除くことです。VellumPDFでの手順をひととおり説明します。すべての計算は、お使いのデバイス上で行われます。',
      steps: [
        {
          titre: '墨消ししたいPDFを送る',
          texte:
            'ドキュメントをドロップ領域にドラッグするか、クリックして、手持ちのファイルから選びます。1ページ目がすぐに表示されます。パスワードで保護されたファイルは、わかりやすいメッセージとともに拒否されます。先に、ロック解除のツールを通す必要があります。',
        },
        {
          titre: 'プレビュー上で、隠す範囲を指定する',
          texte:
            '表示されたページ上でクリックしてドラッグし、取り除きたい箇所ごとに四角形を描きます。カウンターが、現在のページにある範囲の数と、合計の数を示します。「最後の操作を取り消す」「すべて消去」、そして各範囲の×印で、描き間違いを直せます。',
        },
        {
          titre: '繰り返し出てくる範囲を、パターンに提案させる',
          texte:
            '「パターンで墨消し」のパネルは、ドキュメント全体から、AVS番号（スイスの社会保険番号）、IBAN、メールアドレス、スイスの電話番号、日付、フランやユーロの金額、フリーテキスト、または選んだ正規表現を探します。見つかったものは、プレビュー上に提案されるだけで、自動で適用されることは決してありません。',
        },
        {
          titre: '適用する前に、ページごとに確認する',
          texte:
            '矢印でページをたどり、提案されたもの、手で描いたものを問わず、各範囲を読み直します。余分な範囲は、クリック1回で外せます。「提案された範囲を削除」を使うと、自動検出の結果を、一度にすべて取り消せます。',
        },
        {
          titre: '「墨消ししてダウンロード」をクリックする',
          texte:
            'VellumPDFは、隠した内容を除いてドキュメントを再構築し、ダウンロードします。墨消しした範囲でコピーして貼り付けても、何も出てきません。お使いのビューアーの検索でも、その言葉は見つかりません。黒い四角形が、その場で失敗するのが、まさにこのテストです。',
        },
      ],
      note: '代償は、はっきりお伝えします。墨消ししたページは、画像として組み直されるため、そのテキストは選択できなくなります。ほかのページは、「すべてのページを画像に変換」にチェックを入れない限り、そのまま保たれます。検索できるテキストを持つファイルが必要なら、結果をもう一度、文字認識に通してください。また、テキストレイヤーのないスキャンでは、パターンによる検出では何も見つかりません。先にOCRを行うか、範囲を手で描いてください。',
    },
    uk: {
      titre: 'Як приховати дані в PDF, крок за кроком',
      intro:
        'Приховати дані — це не накласти чорний прямокутник на фрагмент, а прибрати цей фрагмент із файлу. Ось повна послідовність дій у VellumPDF, де все обчислюється на Вашому пристрої.',
      steps: [
        {
          titre: 'Перетягніть PDF, у якому треба приховати дані',
          texte:
            'Перетягніть документ у зону перетягування або натисніть, щоб вибрати файли. Перша сторінка зʼявляється одразу. Файл, захищений паролем, відхиляється зі зрозумілим повідомленням: спершу треба скористатися інструментом розблокування.',
        },
        {
          titre: 'Окресліть ділянки для приховування на попередньому перегляді',
          texte:
            'Натисніть і перетягніть безпосередньо по показаній сторінці, щоб намалювати прямокутник над кожним фрагментом, який треба прибрати. Лічильник показує, скільки ділянок розміщено на поточній сторінці й скільки всього. «Скасувати останню», «Стерти все» та хрестик кожної ділянки виправляють помилку окреслення.',
        },
        {
          titre: 'Дозвольте шаблонам запропонувати ділянки, що повторюються',
          texte:
            'Панель «Приховати за шаблоном» шукає в усьому документі номери AVS, IBAN, адреси електронної пошти, швейцарські телефони, дати, суми у франках чи євро, довільний текст або регулярний вираз на Ваш вибір. Збіги пропонуються на попередньому перегляді, але ніколи не застосовуються самі.',
        },
        {
          titre: 'Перевірте сторінка за сторінкою, перш ніж застосувати',
          texte:
            'Проглядайте сторінки стрілками й перечитуйте кожну ділянку, запропоновану чи окреслену вручну. Зайву ділянку можна прибрати одним натисканням, а «Видалити запропоновані ділянки» одразу скасовує все автоматичне виявлення.',
        },
        {
          titre: 'Натисніть «Приховати й завантажити»',
          texte:
            'VellumPDF відтворює документ без прихованого вмісту, а потім завантажує його. Копіювання та вставлення на приховану ділянку більше нічого не повертає, а пошук у Вашій програмі переглядача більше не знаходить слова: саме цей тест чорний прямокутник провалює одразу.',
        },
      ],
      note: 'Зворотний бік відомий: кожна приховувана сторінка відтворюється як зображення, тож її текст більше не придатний для виділення; інші сторінки зберігають свій, якщо Ви не позначите «Конвертувати всі сторінки в зображення». Якщо Вам потрібен файл, придатний для пошуку, знову пропустіть результат через розпізнавання символів. А на скані без текстового шару виявлення за шаблоном нічого не знаходить: спершу виконайте OCR або окресліть ділянки вручну.',
    },
    ko: {
      titre: 'PDF의 민감 정보를 가리는 방법, 단계별 안내',
      intro:
        '가리기는 문구 위에 검은 사각형을 올리는 것이 아니라 그 문구를 파일에서 제거하는 것입니다. 모든 계산이 사용자의 기기에서 이루어지는 VellumPDF에서의 전체 절차를 안내합니다.',
      steps: [
        {
          titre: '가릴 PDF를 올리세요',
          texte:
            '문서를 놓는 영역으로 끌어다 놓거나, 클릭하여 파일을 찾아보세요. 첫 페이지가 바로 나타납니다. 비밀번호로 보호된 파일은 분명한 메시지와 함께 거부되며, 먼저 잠금 해제 도구를 거쳐야 합니다.',
        },
        {
          titre: '미리보기 위에서 숨길 영역을 그리세요',
          texte:
            '표시된 페이지 위에서 직접 클릭한 채로 끌어, 제거하려는 각 문구 위에 사각형을 그리세요. 카운터가 현재 페이지의 영역 수와 전체 영역 수를 알려 줍니다. 「마지막 영역 취소」, 「모두 지우기」, 각 영역의 X 버튼으로 잘못 그린 영역을 바로잡을 수 있습니다.',
        },
        {
          titre: '패턴이 반복되는 영역을 제안하도록 하세요',
          texte:
            '「패턴으로 가리기」 패널은 문서 전체에서 AVS 번호(스위스 사회보장 번호), IBAN, 이메일 주소, 스위스 전화번호, 날짜, 프랑이나 유로 금액, 자유 텍스트, 또는 직접 지정한 정규식을 찾습니다. 일치하는 부분은 미리보기에 제안될 뿐 자동으로 적용되지는 않습니다.',
        },
        {
          titre: '적용하기 전에 페이지별로 확인하세요',
          texte:
            '화살표로 페이지를 넘기며 제안되었거나 직접 그린 각 영역을 다시 읽어 보세요. 불필요한 영역은 클릭 한 번으로 제거하며, 「제안된 영역 제거」는 자동 감지 결과 전체를 한꺼번에 취소합니다.',
        },
        {
          titre: '「가리고 내려받기」를 클릭하세요',
          texte:
            'VellumPDF가 숨겨진 내용이 없는 문서를 다시 만들어 내려받게 합니다. 가려진 영역에서 복사하여 붙여넣기를 해도 더 이상 아무것도 나오지 않으며, 뷰어의 검색에서도 그 단어를 더는 찾을 수 없습니다. 검은 사각형이 즉시 실패하는 바로 그 시험입니다.',
        },
      ],
      note: '그 대가는 숨김없이 밝힙니다. 가려진 각 페이지는 이미지로 다시 만들어지므로 그 페이지의 텍스트는 더 이상 선택할 수 없습니다. 다른 페이지는 「모든 페이지를 이미지로 변환」을 선택하지 않는 한 텍스트를 유지합니다. 검색 가능한 텍스트가 있는 파일이 필요하다면 결과를 다시 문자 인식으로 처리하세요. 텍스트 레이어가 없는 스캔본에서는 패턴 감지가 아무것도 찾지 못합니다. 먼저 OCR을 하거나 영역을 직접 그리세요.',
    },
    ru: {
      titre: 'Как скрыть данные в PDF, шаг за шагом',
      intro:
        'Скрыть данные — это не положить чёрный прямоугольник поверх фрагмента, а убрать этот фрагмент из файла. Вот полная последовательность действий в VellumPDF, где всё вычисляется на вашем устройстве.',
      steps: [
        {
          titre: 'Перетащите PDF, в котором нужно скрыть данные',
          texte:
            'Перетащите документ в область загрузки или нажмите, чтобы выбрать файлы. Первая страница сразу отображается. Файл, защищённый паролем, отклоняется с понятным сообщением: сначала нужно воспользоваться инструментом снятия защиты.',
        },
        {
          titre: 'Обведите области для скрытия на предварительном просмотре',
          texte:
            'Нажмите и проведите прямо по отображённой странице, чтобы нарисовать прямоугольник на каждом фрагменте, который нужно убрать. Счётчик показывает, сколько областей поставлено на текущей странице и сколько всего. «Отменить последнюю», «Стереть всё» и крестик у каждой области исправляют ошибку обводки.',
        },
        {
          titre: 'Позвольте шаблонам предложить повторяющиеся области',
          texte:
            'Панель «Скрыть по шаблону» ищет по всему документу номера AVS, IBAN, адреса электронной почты, швейцарские телефоны, даты, суммы во франках или евро, произвольный текст или регулярное выражение по вашему выбору. Совпадения предлагаются на предварительном просмотре и никогда не применяются сами.',
        },
        {
          titre: 'Проверьте постранично перед применением',
          texte:
            'Листайте страницы стрелками и перечитайте каждую область — предложенную или обведённую вручную. Лишняя область убирается одним щелчком, а «Убрать предложенные области» разом отменяет всё автоматическое обнаружение.',
        },
        {
          titre: 'Нажмите «Скрыть данные и скачать»',
          texte:
            'VellumPDF заново собирает документ без скрытого содержимого, а затем скачивает его. Копирование и вставка из скрытой области больше ничего не возвращает, и поиск в вашей программе просмотра больше не находит слово: именно этот тест чёрный прямоугольник проваливает сразу.',
        },
      ],
      note: 'Оборотная сторона известна: каждая страница со скрытыми данными пересобирается как изображение, поэтому её текст больше не выделяется; остальные страницы сохраняют свой, если только вы не отметите «Преобразовать все страницы в изображения». Если нужен файл с поиском, снова пропустите результат через распознавание символов. А на скане без текстового слоя поиск по шаблону ничего не находит — сначала выполните OCR или обведите области вручную.',
    },
    zh: {
      titre: '如何涂黑 PDF，一步一步来',
      intro:
        '涂黑，不是在一段文字上盖一个黑色矩形：而是把这段文字从文件中去除。下面是在 VellumPDF 中的完整操作，一切都在您的设备上计算。',
      steps: [
        {
          titre: '放入要涂黑的 PDF',
          texte:
            '把文档拖入放置区，或点击浏览您的文件。第一页会立刻显示出来。受密码保护的文件会被拒绝，并给出清晰的提示：必须先通过解除密码的工具处理。',
        },
        {
          titre: '在预览上划出要遮盖的区域',
          texte:
            '直接在显示的页面上点击并拖动，在每一段要去除的内容上画一个矩形。计数器会显示当前页面上放置了多少个区域，以及总共有多少个。“撤销最后一个”“全部清除”以及每个区域上的叉号，都可以纠正画错的地方。',
        },
        {
          titre: '让模式来建议重复出现的区域',
          texte:
            '“按模式涂黑”面板会在整个文档中，查找瑞士社保号（AVS）、IBAN、电子邮件地址、瑞士电话号码、日期、瑞士法郎或欧元的金额、一段自由文本，或者您自选的正则表达式。匹配的内容会在预览上给出建议，绝不会自动应用。',
        },
        {
          titre: '应用之前，逐页核对',
          texte:
            '用箭头浏览各页，核对每个区域，无论是建议的，还是手动划出的。多出来的区域，一次点击即可移除，而“移除建议的区域”则可以一次性撤销全部自动检测。',
        },
        {
          titre: '点击“涂黑并下载”',
          texte:
            'VellumPDF 会重建不含被遮盖内容的文档，然后下载。在被涂黑的区域上复制粘贴，不会再得到任何内容，您阅读器中的搜索也找不到这个词：这正是黑色矩形立刻就会失败的检验。',
        },
      ],
      note: '其代价是明确的：每一个被涂黑的页面，都会被重建为图像，因此其中的文字不能再被选中；其他页面保留自己的文字，除非您勾选了“将所有页面转换为图片”。如果您需要一个可搜索的文件，请把结果再交给字符识别处理。而对于没有文字层的扫描件，按模式检测什么也找不到——请先进行 OCR，或者手动划出区域。',
    },
    pl: {
      titre: 'Jak zaczernić plik PDF, krok po kroku',
      intro:
        'Zaczernienie to nie umieszczenie czarnego prostokąta na fragmencie: to usunięcie tego fragmentu z pliku. Zobacz pełną procedurę w VellumPDF, gdzie wszystko jest obliczane na Twoim urządzeniu.',
      steps: [
        {
          titre: 'Wyślij plik PDF, który chcesz zaczernić',
          texte:
            'Przeciągnij dokument do strefy upuszczania albo kliknij, aby przeszukać swoje pliki. Pierwsza strona pojawia się od razu. Plik zabezpieczony hasłem jest odrzucany z jasnym komunikatem: najpierw musi przejść przez narzędzie odblokowania.',
        },
        {
          titre: 'Zaznacz obszary do ukrycia na podglądzie',
          texte:
            'Kliknij i przeciągnij bezpośrednio po wyświetlonej stronie, aby narysować prostokąt na każdym fragmencie, który chcesz usunąć. Licznik wskazuje, ile obszarów jest na bieżącej stronie i ile łącznie. „Cofnij ostatni”, „Wyczyść wszystko” i X przy każdym obszarze poprawiają błędne zaznaczenie.',
        },
        {
          titre: 'Pozwól wzorcom zaproponować powtarzalne obszary',
          texte:
            'Panel „Zaczernij według wzorca” przeszukuje cały dokument w poszukiwaniu numerów AVS (szwajcarskie ubezpieczenie społeczne), IBAN, adresów e-mail, szwajcarskich numerów telefonu, dat, kwot we frankach lub euro, dowolnego tekstu albo wybranego przez Ciebie wyrażenia regularnego. Wystąpienia są proponowane na podglądzie, nigdy nie stosowane automatycznie.',
        },
        {
          titre: 'Sprawdź stronę po stronie przed zastosowaniem',
          texte:
            'Przejrzyj strony strzałkami i przeczytaj ponownie każdy obszar, zaproponowany albo narysowany ręcznie. Zbędny obszar usuwa się jednym kliknięciem, a „Usuń zaproponowane obszary” od razu anuluje całe automatyczne wykrywanie.',
        },
        {
          titre: 'Kliknij „Zaczernij i pobierz”',
          texte:
            'VellumPDF odbudowuje dokument bez ukrytej treści, a następnie go pobiera. Kopiuj-wklej na zaczernionym obszarze nic już nie zwraca, a wyszukiwanie w Twoim czytniku nie znajduje już słowa: to właśnie test, w którym czarny prostokąt zawodzi natychmiast.',
        },
      ],
      note:
        'Cena jest jasno przyjęta: każda zaczerniona strona jest odbudowywana jako obraz, więc jej tekst przestaje być zaznaczalny; pozostałe strony zachowują swój, chyba że zaznaczysz „Przekonwertuj wszystkie strony na obrazy”. Jeśli potrzebujesz pliku z przeszukiwalnym tekstem, przepuść wynik ponownie przez rozpoznawanie znaków. A w skanie bez warstwy tekstu wykrywanie według wzorca nic nie znajdzie: wykonaj najpierw OCR albo zaznacz obszary ręcznie.',
    },
    tr: {
      titre: 'PDF nasıl karartılır, adım adım',
      intro:
        'Karartma, bir bölümün üzerine siyah bir dikdörtgen koymak değildir; o bölümü dosyadan tamamen kaldırmaktır. Her şeyin cihazınızda hesaplandığı VellumPDF’teki tüm işlem adımları aşağıdadır.',
      steps: [
        {
          titre: 'Karartılacak PDF’yi yükleyin',
          texte:
            'Belgeyi bırakma alanına sürükleyin veya dosyalarınıza göz atmak için tıklayın. İlk sayfa hemen görüntülenir. Parola korumalı bir dosya net bir mesajla reddedilir: önce kilit açma aracından geçirmeniz gerekir.',
        },
        {
          titre: 'Gizlenecek alanları önizleme üzerinde çizin',
          texte:
            'Kaldırmak istediğiniz her bölümün üzerine bir dikdörtgen çizmek için görüntülenen sayfanın üzerinde doğrudan tıklayıp sürükleyin. Sayaç, geçerli sayfada ve toplamda kaç alan bulunduğunu gösterir. «Sonuncuyu geri al», «Tümünü sil» ve her alanın çarpı işareti hatalı bir çizimi düzeltmenizi sağlar.',
        },
        {
          titre: 'Yinelenen alanları desenlerin önermesine bırakın',
          texte:
            '«Desene göre karart» paneli, tüm belgede AVS numaralarını (İsviçre sosyal sigorta numarası), IBAN’ları, e-posta adreslerini, İsviçre telefon numaralarını, tarihleri, frank veya euro cinsinden tutarları, serbest bir metni ya da seçtiğiniz bir düzenli ifadeyi arar. Eşleşmeler önizleme üzerinde önerilir, asla otomatik olarak uygulanmaz.',
        },
        {
          titre: 'Uygulamadan önce sayfa sayfa kontrol edin',
          texte:
            'Oklarla sayfalar arasında gezinin ve önerilen ya da elle çizilen her alanı yeniden gözden geçirin. Fazladan bir alan tek tıkla kaldırılır, «Önerilen alanları kaldır» ise otomatik tespitin tamamını tek seferde iptal eder.',
        },
        {
          titre: '«Karart ve indir»e tıklayın',
          texte:
            'VellumPDF, gizlenen içerik olmadan belgeyi yeniden oluşturur ve ardından indirir. Karartılan alanın üzerinde kopyala-yapıştır artık hiçbir şey döndürmez, okuyucunuzun arama işlevi de kelimeyi bulamaz: bir siyah dikdörtgenin hemen başarısız olduğu test tam olarak budur.',
        },
      ],
      note: 'Karşılığı açıkça kabul edilir: karartılan her sayfa görüntü olarak yeniden oluşturulur, dolayısıyla o sayfanın metni artık seçilemez; «Tüm sayfaları görüntüye dönüştür» seçeneğini işaretlemediğiniz sürece diğer sayfalar kendi metinlerini korur. Aranabilir bir dosyaya ihtiyacınız varsa sonucu tekrar karakter tanımadan geçirin. Metin katmanı olmayan bir taramada ise desene göre tespit hiçbir şey bulamaz: önce OCR yapın ya da alanları elle çizin.',
    },
    id: {
      titre: 'Cara menyensor PDF, langkah demi langkah',
      intro:
        'Menyensor bukan berarti menempatkan persegi hitam di atas suatu bagian: itu berarti menghapus bagian itu dari berkas. Berikut langkah lengkapnya di VellumPDF, di mana semuanya dihitung di perangkat Anda.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin disensor',
          texte:
            'Seret dokumen ke area unggah, atau klik untuk menelusuri berkas Anda. Halaman pertama langsung ditampilkan. Berkas yang dilindungi kata sandi ditolak dengan pesan yang jelas: Anda perlu melalui alat buka kunci terlebih dahulu.',
        },
        {
          titre: 'Gambar area yang ingin disembunyikan pada pratinjau',
          texte:
            'Klik-seret langsung pada halaman yang ditampilkan untuk menggambar persegi pada setiap bagian yang ingin dihapus. Penghitung menunjukkan berapa area yang ditempatkan pada halaman saat ini dan berapa totalnya. «Batalkan yang terakhir», «Hapus semua», dan tanda silang pada setiap area memperbaiki kesalahan gambar.',
        },
        {
          titre: 'Biarkan pola mengusulkan area yang berulang',
          texte:
            'Panel «Sensor berdasarkan pola» mencari di seluruh dokumen nomor AVS, IBAN, alamat e-mail, telepon Swiss, tanggal, jumlah dalam franc atau euro, teks bebas, atau ekspresi reguler pilihan Anda. Kecocokan diusulkan pada pratinjau, tidak pernah diterapkan secara otomatis.',
        },
        {
          titre: 'Periksa halaman demi halaman sebelum menerapkan',
          texte:
            'Telusuri halaman dengan panah dan tinjau ulang setiap area, baik yang diusulkan maupun yang digambar manual. Area yang berlebih dihapus dengan satu klik, dan «Hapus area yang diusulkan» membatalkan sekaligus seluruh deteksi otomatis.',
        },
        {
          titre: 'Klik «Sensor dan unduh»',
          texte:
            'VellumPDF membangun ulang dokumen tanpa isi yang disembunyikan, lalu mengunduhnya. Salin-tempel pada area yang disensor tidak lagi menghasilkan apa pun, dan pencarian pada pembaca Anda tidak lagi menemukan kata itu: inilah pengujian yang langsung gagal pada persegi hitam biasa.',
        },
      ],
      note:
        'Konsekuensinya disadari sepenuhnya: setiap halaman yang disensor dibangun ulang menjadi gambar, sehingga teksnya tidak lagi dapat dipilih; halaman lain tetap mempertahankan teksnya, kecuali Anda mencentang «Ubah semua halaman menjadi gambar». Jika Anda memerlukan berkas yang dapat dicari, jalankan kembali hasilnya melalui pengenalan karakter. Dan pada pindaian tanpa lapisan teks, deteksi berdasarkan pola tidak menemukan apa pun — lakukan OCR terlebih dahulu, atau gambar area secara manual.',
    },
    nl: {
      titre: 'Hoe u een PDF zwartlakt, stap voor stap',
      intro:
        'Zwartlakken is niet zomaar een zwart vlak over een fragment leggen: het verwijdert dat fragment uit het bestand. Bekijk hieronder de volledige procedure in VellumPDF, waarbij alles op uw apparaat wordt berekend.',
      steps: [
        {
          titre: 'Stuur de PDF die u wilt zwartlakken',
          texte:
            'Sleep het document naar het invoervak, of klik om uw bestanden te doorzoeken. De eerste pagina verschijnt meteen. Een bestand dat met een wachtwoord is beveiligd, wordt met een duidelijke melding geweigerd: het moet eerst door de ontgrendeltool.',
        },
        {
          titre: 'Teken de te verbergen zones op de voorvertoning',
          texte:
            'Klik en sleep rechtstreeks op de weergegeven pagina om een rechthoek te tekenen over elk fragment dat u wilt verwijderen. De teller toont hoeveel zones er op de huidige pagina staan en hoeveel er in totaal zijn. «Laatste ongedaan maken», «Alles wissen» en het kruisje van elke zone corrigeren een verkeerde tekening.',
        },
        {
          titre: 'Laat de patronen de terugkerende zones voorstellen',
          texte:
            'Het paneel «Zwartlakken op patroon» doorzoekt het hele document op AVS-nummers (Zwitserse sociale zekerheid), IBAN, e-mailadressen, Zwitserse telefoonnummers, datums, bedragen in frank of euro, vrije tekst of een reguliere expressie naar keuze. De overeenkomsten worden voorgesteld op de voorvertoning, nooit automatisch toegepast.',
        },
        {
          titre: 'Controleer pagina voor pagina voordat u toepast',
          texte:
            'Doorloop de pagina’s met de pijlen en herbekijk elke zone, voorgesteld of met de hand getekend. Een overbodige zone verwijdert u met een klik, en «Voorgestelde zones verwijderen» annuleert in één keer de hele automatische detectie.',
        },
        {
          titre: 'Klik op «Zwartlakken en downloaden»',
          texte:
            'VellumPDF bouwt het document opnieuw op zonder de verborgen inhoud en downloadt het daarna. Kopiëren en plakken op de zwartgelakte zone levert niets meer op, en de zoekfunctie van uw lezer vindt het woord niet meer: precies de test waarop een zwart vlak faalt.',
        },
      ],
      note:
        'De tegenprestatie wordt openlijk erkend: elke zwartgelakte pagina wordt herbouwd als afbeelding, waardoor de tekst ervan niet meer selecteerbaar is; de andere pagina’s behouden de hunne, tenzij u «Alle pagina’s omzetten in afbeeldingen» aanvinkt. Hebt u een bestand met doorzoekbare tekst nodig, laat het resultaat dan opnieuw door de tekstherkenning gaan. En bij een scan zonder tekstlaag vindt de patroonherkenning niets: doe eerst de OCR, of teken de zones met de hand.',
    },
    vi: {
      titre: 'Cách bôi đen một PDF, từng bước',
      intro:
        'Bôi đen không phải là đặt một hình chữ nhật đen lên trên một đoạn văn bản: đó là loại bỏ hẳn đoạn đó khỏi tệp. Đây là toàn bộ quy trình trong VellumPDF, nơi mọi thứ được tính toán ngay trên thiết bị của bạn.',
      steps: [
        {
          titre: 'Tải PDF cần bôi đen lên',
          texte:
            'Kéo tài liệu vào khu vực tải lên, hoặc nhấp để duyệt tệp của bạn. Trang đầu tiên hiện ra ngay lập tức. Một tệp được bảo vệ bằng mật khẩu sẽ bị từ chối kèm thông báo rõ ràng: trước tiên bạn cần dùng công cụ mở khóa.',
        },
        {
          titre: 'Vẽ các vùng cần che lên bản xem trước',
          texte:
            'Nhấp và kéo trực tiếp trên trang đang hiển thị để vẽ một hình chữ nhật lên mỗi đoạn cần loại bỏ. Bộ đếm cho biết có bao nhiêu vùng trên trang hiện tại và tổng cộng bao nhiêu vùng. “Hoàn tác vùng cuối”, “Xóa tất cả” và dấu X trên mỗi vùng giúp sửa một nét vẽ sai.',
        },
        {
          titre: 'Để công cụ theo mẫu đề xuất các vùng lặp lại',
          texte:
            'Bảng “Bôi đen theo mẫu” tìm trong toàn bộ tài liệu các số AVS, IBAN, địa chỉ e-mail, số điện thoại Thụy Sĩ, ngày tháng, số tiền bằng franc hoặc euro, một đoạn văn bản tự do, hoặc một biểu thức chính quy tùy chọn. Các kết quả trùng khớp chỉ được đề xuất trên bản xem trước, không bao giờ tự động áp dụng.',
        },
        {
          titre: 'Kiểm tra từng trang trước khi áp dụng',
          texte:
            'Duyệt qua các trang bằng mũi tên và xem lại từng vùng, dù là đề xuất hay tự vẽ tay. Một vùng thừa được gỡ bằng một cú nhấp, và “Gỡ các vùng đề xuất” hủy toàn bộ kết quả nhận diện tự động chỉ trong một lần.',
        },
        {
          titre: 'Nhấp vào “Bôi đen và tải xuống”',
          texte:
            'VellumPDF dựng lại tài liệu mà không có nội dung bị che, rồi tải xuống. Sao chép và dán lên vùng đã bôi đen không còn trả về gì nữa, và tính năng tìm kiếm của trình đọc cũng không còn tìm thấy từ đó nữa: đó chính là phép thử mà một hình chữ nhật đen thất bại ngay lập tức.',
        },
      ],
      note: 'Cái giá phải trả được nói rõ: mỗi trang đã bôi đen được dựng lại thành hình ảnh, nên văn bản của trang đó không còn chọn được nữa; các trang khác vẫn giữ nguyên văn bản của mình, trừ khi bạn chọn “Chuyển tất cả các trang thành hình ảnh”. Nếu cần một tệp có thể tìm kiếm được, hãy đưa kết quả qua bước nhận diện ký tự. Và với một bản scan không có lớp văn bản, việc nhận diện theo mẫu sẽ không tìm thấy gì — hãy chạy OCR trước, hoặc tự vẽ tay các vùng.',
    },
  },

  'pdf-vers-texte': {
    fr: {
      titre: 'Comment extraire le texte d’un PDF, étape par étape',
      intro:
        'L’outil récupère le texte réellement présent dans le fichier, page par page, pour le relire ou le réutiliser ailleurs. Rien n’est envoyé en dehors de votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour parcourir vos fichiers. L’extraction démarre aussitôt, sans bouton à cliquer.',
        },
        {
          titre: 'Laissez VellumPDF parcourir chaque page',
          texte:
            'Le texte de chaque page est récupéré puis relié au suivant par un repère « ———— Page n ———— », dans l’ordre où il apparaît dans le fichier.',
        },
        {
          titre: 'Relisez le résultat affiché',
          texte:
            'Le texte complet apparaît dans un cadre déroulant, avec le nombre de caractères et de mots juste au-dessus.',
        },
        {
          titre: 'Téléchargez ou copiez le texte',
          texte:
            '« Télécharger .txt » enregistre un fichier texte nommé comme le PDF d’origine ; « Copier » place le résultat dans le presse-papiers pour le coller ailleurs.',
        },
      ],
      note: 'Un PDF protégé par mot de passe est refusé d’emblée, avec un message dédié : il faut d’abord retirer la protection avec l’outil de déverrouillage avant de revenir ici.',
    },
    de: {
      titre: 'PDF-Text extrahieren: Schritt für Schritt',
      intro:
        'Das Werkzeug liest den tatsächlich in der Datei vorhandenen Text aus, Seite für Seite, damit Sie ihn weiterlesen oder anderswo verwenden können. Dabei verlässt nichts Ihren Browser.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um Ihre Dateien zu durchsuchen. Die Extraktion beginnt sofort, ohne dass Sie etwas anklicken müssen.',
        },
        {
          titre: 'Lassen Sie VellumPDF jede Seite durchgehen',
          texte:
            'Der Text jeder Seite wird ausgelesen und mit dem nächsten durch die Markierung «———— Seite n ————» verbunden, in der Reihenfolge, in der er in der Datei erscheint.',
        },
        {
          titre: 'Lesen Sie das angezeigte Ergebnis',
          texte:
            'Der vollständige Text erscheint in einem durchlaufenden Feld, mit der Anzahl Zeichen und Wörter direkt darüber.',
        },
        {
          titre: 'Laden Sie den Text herunter oder kopieren Sie ihn',
          texte:
            '«.txt herunterladen» speichert eine Textdatei mit dem Namen des ursprünglichen PDF; «Kopieren» legt das Ergebnis in die Zwischenablage, um es anderswo einzufügen.',
        },
      ],
      note: 'Ein passwortgeschütztes PDF wird sofort mit einer eigenen Meldung abgelehnt: Entfernen Sie zuerst den Schutz mit dem Entsperren-Werkzeug, bevor Sie hierher zurückkehren.',
    },
    it: {
      titre: 'Come estrarre il testo da un PDF, passo dopo passo',
      intro:
        'Lo strumento recupera il testo realmente presente nel file, pagina per pagina, per rileggerlo o riutilizzarlo altrove. Nulla esce dal Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliare i Suoi file. L’estrazione parte subito, senza alcun pulsante da cliccare.',
        },
        {
          titre: 'Lasci che VellumPDF scorra ogni pagina',
          texte:
            'Il testo di ogni pagina viene recuperato e collegato al successivo da un indicatore «———— Pagina n ————», nell’ordine in cui compare nel file.',
        },
        {
          titre: 'Rilegga il risultato mostrato',
          texte:
            'Il testo completo appare in un riquadro scorrevole, con il numero di caratteri e di parole appena sopra.',
        },
        {
          titre: 'Scarichi o copi il testo',
          texte:
            '«Scarica .txt» salva un file di testo con lo stesso nome del PDF originale; «Copia» mette il risultato negli appunti per incollarlo altrove.',
        },
      ],
      note: 'Un PDF protetto da password viene rifiutato subito, con un messaggio dedicato: occorre prima togliere la protezione con lo strumento di sblocco, poi tornare qui.',
    },
    en: {
      titre: 'How to extract text from a PDF, step by step',
      intro:
        'The tool pulls out the text actually present in the file, page by page, so you can read it or reuse it elsewhere. Nothing leaves your browser.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'Drag the file onto the drop area, or click to browse your files. Extraction starts immediately, with no button to click.',
        },
        {
          titre: 'Let VellumPDF go through every page',
          texte:
            'Each page’s text is pulled out and linked to the next with a “———— Page n ————” marker, in the order it appears in the file.',
        },
        {
          titre: 'Read the result shown on screen',
          texte:
            'The full text appears in a scrolling box, with the character and word count just above it.',
        },
        {
          titre: 'Download or copy the text',
          texte:
            '“Download .txt” saves a text file named after the original PDF; “Copy” places the result on the clipboard to paste elsewhere.',
        },
      ],
      note: 'A password-protected PDF is refused right away, with a dedicated message: remove the protection first with the unlock tool, then come back here.',
    },
    es: {
      titre: 'Cómo extraer el texto de un PDF, paso a paso',
      intro:
        'La herramienta recupera el texto realmente presente en el archivo, página por página, para volver a leerlo o reutilizarlo en otro lugar. Nada sale de su navegador.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para explorar sus archivos. La extracción empieza de inmediato, sin necesidad de hacer clic en ningún botón.',
        },
        {
          titre: 'Deje que VellumPDF recorra cada página',
          texte:
            'El texto de cada página se recupera y se enlaza con el siguiente mediante una marca «———— Página n ————», en el orden en que aparece en el archivo.',
        },
        {
          titre: 'Relea el resultado mostrado',
          texte:
            'El texto completo aparece en un cuadro desplazable, con el número de caracteres y de palabras justo encima.',
        },
        {
          titre: 'Descargue o copie el texto',
          texte:
            '«Descargar .txt» guarda un archivo de texto con el mismo nombre que el PDF original; «Copiar» coloca el resultado en el portapapeles para pegarlo en otro lugar.',
        },
      ],
      note: 'Un PDF protegido con contraseña se rechaza de inmediato, con un mensaje dedicado: primero debe retirar la protección con la herramienta de desbloqueo antes de volver aquí.',
    },
    pt: {
      titre: 'Como extrair o texto de um PDF, passo a passo',
      intro:
        'A ferramenta recupera o texto realmente presente no arquivo, página por página, para relê-lo ou reutilizá-lo em outro lugar. Nada sai do seu navegador.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurar nos seus arquivos. A extração começa na hora, sem precisar clicar em nenhum botão.',
        },
        {
          titre: 'Deixe o VellumPDF percorrer cada página',
          texte:
            'O texto de cada página é recuperado e ligado ao seguinte por uma marca «———— Página n ————», na ordem em que aparece no arquivo.',
        },
        {
          titre: 'Releia o resultado exibido',
          texte:
            'O texto completo aparece em um quadro com rolagem, com o número de caracteres e de palavras logo acima.',
        },
        {
          titre: 'Baixe ou copie o texto',
          texte:
            '«Baixar .txt» salva um arquivo de texto com o mesmo nome do PDF original; «Copiar» coloca o resultado na área de transferência para colá-lo em outro lugar.',
        },
      ],
      note: 'Um PDF protegido por senha é recusado na hora, com uma mensagem própria: primeiro remova a proteção com a ferramenta de desbloqueio antes de voltar aqui.',
    },
    hi: {
      titre: 'PDF से टेक्स्ट कैसे निकालें, चरण-दर-चरण',
      intro:
        'टूल फ़ाइल में असल में मौजूद टेक्स्ट को पृष्ठ-दर-पृष्ठ निकालता है, उसे दोबारा पढ़ने या कहीं और इस्तेमाल करने के लिए। आपके ब्राउज़र के बाहर कुछ भी नहीं भेजा जाता।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें। निकालना तुरंत शुरू हो जाता है, किसी बटन पर क्लिक किए बिना।',
        },
        {
          titre: 'VellumPDF को हर पृष्ठ देखने दें',
          texte:
            'हर पृष्ठ का टेक्स्ट निकाला जाता है, फिर अगले से एक “———— पृष्ठ n ————” चिह्न से जोड़ा जाता है, उसी क्रम में जिसमें वह फ़ाइल में आता है।',
        },
        {
          titre: 'दिखाया गया नतीजा दोबारा पढ़ें',
          texte:
            'पूरा टेक्स्ट एक स्क्रॉल होने वाले फ़्रेम में दिखता है, ठीक ऊपर अक्षरों और शब्दों की संख्या के साथ।',
        },
        {
          titre: 'टेक्स्ट डाउनलोड या कॉपी करें',
          texte:
            '“.txt डाउनलोड करें” मूल PDF के नाम वाली एक टेक्स्ट फ़ाइल सहेजता है; “कॉपी करें” नतीजे को क्लिपबोर्ड में रखता है ताकि उसे कहीं और पेस्ट किया जा सके।',
        },
      ],
      note: 'पासवर्ड से सुरक्षित PDF को शुरू में ही एक अलग संदेश के साथ अस्वीकार कर दिया जाता है: यहाँ लौटने से पहले अनलॉक टूल से सुरक्षा हटानी होगी।',
    },
    ar: {
      titre: 'كيف تستخرج النص من ملف PDF، خطوة بخطوة',
      intro:
        'تسترجع الأداة النص الموجود فعلًا في الملف، صفحة بصفحة، لإعادة قراءته أو استخدامه في مكان آخر. ولا يُرسل شيء خارج متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراض ملفاتك. يبدأ الاستخراج فورًا، دون زر يجب النقر عليه.',
        },
        {
          titre: 'دع VellumPDF يمرّ على كل صفحة',
          texte:
            'يُسترجع نص كل صفحة ثم يُوصَل بالتالي بعلامة «———— الصفحة n ————»، بالترتيب الذي يرد به في الملف.',
        },
        {
          titre: 'أعد قراءة النتيجة المعروضة',
          texte:
            'يظهر النص كاملًا في إطار قابل للتمرير، مع عدد الأحرف والكلمات فوقه مباشرة.',
        },
        {
          titre: 'نزّل النص أو انسخه',
          texte:
            'يحفظ «تنزيل .txt» ملفًا نصيًا يحمل اسم ملف PDF الأصلي؛ وتضع «نسخ» النتيجة في الحافظة للصقها في مكان آخر.',
        },
      ],
      note: 'يُرفض ملف PDF المحمي بكلمة مرور فورًا، برسالة مخصصة: فيجب أولًا إزالة الحماية بأداة إزالة كلمة المرور قبل العودة إلى هنا.',
    },
    th: {
      titre: 'วิธีดึงข้อความจาก PDF ทีละขั้นตอน',
      intro:
        'เครื่องมือเก็บข้อความที่มีอยู่จริงในไฟล์ ทีละหน้า เพื่ออ่านซ้ำหรือนำไปใช้ที่อื่น ไม่มีสิ่งใดถูกส่งออกนอกเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือกไฟล์ของคุณ การดึงข้อความเริ่มทันที โดยไม่มีปุ่มให้คลิก',
        },
        {
          titre: 'ให้ VellumPDF ไล่อ่านทุกหน้า',
          texte:
            'ข้อความของแต่ละหน้าถูกเก็บแล้วเชื่อมกับหน้าถัดไปด้วยเครื่องหมาย “———— หน้า n ————” ตามลำดับที่ปรากฏในไฟล์',
        },
        {
          titre: 'ตรวจทานผลลัพธ์ที่แสดง',
          texte:
            'ข้อความทั้งหมดปรากฏในกรอบที่เลื่อนได้ พร้อมจำนวนอักขระและจำนวนคำอยู่ด้านบน',
        },
        {
          titre: 'ดาวน์โหลดหรือคัดลอกข้อความ',
          texte:
            '“ดาวน์โหลด .txt” บันทึกไฟล์ข้อความที่ตั้งชื่อตาม PDF ต้นฉบับ “คัดลอก” วางผลลัพธ์ในคลิปบอร์ดเพื่อนำไปวางที่อื่น',
        },
      ],
      note: 'PDF ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธทันทีพร้อมข้อความเฉพาะ ต้องลบการป้องกันด้วยเครื่องมือปลดล็อกก่อนจึงกลับมาที่นี่',
    },
    ja: {
      titre: 'PDFからテキストを取り出す手順',
      intro:
        'このツールは、ファイルに実際にあるテキストを、ページごとに取り出します。読み直したり、別の場所で再利用したりするためです。何も、お使いのブラウザーの外に出ません。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして、手持ちのファイルから選びます。取り出しは、ボタンをクリックしなくても、すぐに始まります。',
        },
        {
          titre: 'VellumPDFに、各ページをたどらせる',
          texte:
            '各ページのテキストが取り出され、ファイルに現れる順序で、「———— nページ ————」という印で次のページにつながれます。',
        },
        {
          titre: '表示された結果を読み直す',
          texte:
            '完全なテキストが、スクロールできる枠の中に表示され、そのすぐ上に、文字数と語数が示されます。',
        },
        {
          titre: 'テキストをダウンロードまたはコピーする',
          texte:
            '「.txtをダウンロード」は、元のPDFと同じ名前のテキストファイルを保存します。「コピー」は、結果をクリップボードに入れ、別の場所に貼り付けられるようにします。',
        },
      ],
      note: 'パスワードで保護されたPDFは、専用のメッセージとともに、すぐに拒否されます。先に、ロック解除のツールで保護を外してから、ここに戻ってください。',
    },
    uk: {
      titre: 'Як витягти текст із PDF, крок за кроком',
      intro:
        'Інструмент відновлює текст, який справді міститься у файлі, сторінка за сторінкою, щоб перечитати його чи використати деінде. Нічого не надсилається за межі Вашого браузера.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати файли. Витягнення починається одразу, без кнопки, на яку треба натискати.',
        },
        {
          titre: 'Дозвольте VellumPDF пройти кожну сторінку',
          texte:
            'Текст кожної сторінки відновлюється, а потім зʼєднується з наступним позначкою «———— Сторінка n ————», у порядку, в якому він зʼявляється у файлі.',
        },
        {
          titre: 'Перечитайте показаний результат',
          texte:
            'Повний текст зʼявляється в рамці з прокручуванням, із кількістю символів і слів безпосередньо над нею.',
        },
        {
          titre: 'Завантажте або скопіюйте текст',
          texte:
            '«Завантажити .txt» зберігає текстовий файл із назвою, як у початкового PDF; «Копіювати» поміщає результат у буфер обміну, щоб вставити його деінде.',
        },
      ],
      note: 'PDF, захищений паролем, відхиляється одразу з окремим повідомленням: спершу треба зняти захист інструментом розблокування, а потім повернутися сюди.',
    },
    ko: {
      titre: 'PDF에서 텍스트를 추출하는 방법, 단계별 안내',
      intro:
        '도구는 파일에 실제로 들어 있는 텍스트를 페이지별로 가져와 다시 읽거나 다른 곳에서 다시 쓸 수 있게 합니다. 아무것도 브라우저를 떠나지 않습니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나, 클릭하여 파일을 찾아보세요. 버튼을 클릭할 필요 없이 추출이 바로 시작됩니다.',
        },
        {
          titre: 'VellumPDF가 각 페이지를 훑게 하세요',
          texte:
            '각 페이지의 텍스트가 가져와져, 파일에 나타나는 순서대로 「———— n페이지 ————」 표시로 다음 페이지와 이어집니다.',
        },
        {
          titre: '표시된 결과를 다시 읽어 보세요',
          texte:
            '전체 텍스트가 스크롤할 수 있는 상자에 나타나며, 바로 위에 글자 수와 단어 수가 표시됩니다.',
        },
        {
          titre: '텍스트를 내려받거나 복사하세요',
          texte:
            '「.txt 내려받기」는 원본 PDF와 같은 이름의 텍스트 파일을 저장하고, 「복사」는 결과를 클립보드에 넣어 다른 곳에 붙여넣을 수 있게 합니다.',
        },
      ],
      note: '비밀번호로 보호된 PDF는 전용 메시지와 함께 즉시 거부됩니다. 이곳으로 돌아오기 전에 먼저 잠금 해제 도구로 보호를 해제하세요.',
    },
    ru: {
      titre: 'Как извлечь текст из PDF, шаг за шагом',
      intro:
        'Инструмент достаёт текст, реально имеющийся в файле, страница за страницей, чтобы перечитать его или использовать в другом месте. Ничего не отправляется за пределы вашего браузера.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать файлы. Извлечение начинается сразу, без нажатия кнопки.',
        },
        {
          titre: 'Позвольте VellumPDF пройти по каждой странице',
          texte:
            'Текст каждой страницы извлекается, а затем соединяется со следующим меткой «———— Страница n ————», в порядке, в котором он идёт в файле.',
        },
        {
          titre: 'Перечитайте показанный результат',
          texte:
            'Полный текст появляется в прокручиваемой рамке, а чуть выше показано число символов и слов.',
        },
        {
          titre: 'Скачайте или скопируйте текст',
          texte:
            '«Скачать .txt» сохраняет текстовый файл с тем же именем, что и исходный PDF; «Копировать» помещает результат в буфер обмена, чтобы вставить его в другом месте.',
        },
      ],
      note: 'PDF, защищённый паролем, сразу отклоняется с отдельным сообщением: сначала нужно снять защиту инструментом снятия пароля, а затем вернуться сюда.',
    },
    zh: {
      titre: '如何提取 PDF 中的文字，一步一步来',
      intro:
        '该工具会逐页取出文件中真实存在的文字，以便重新阅读，或在别处重复使用。任何内容都不会发送到您的浏览器之外。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '把文件拖入放置区，或点击浏览您的文件。提取会立刻开始，无需点击任何按钮。',
        },
        {
          titre: '让 VellumPDF 遍历每一页',
          texte:
            '每一页的文字都会被取出，然后按它在文件中出现的顺序，用“———— 第 n 页 ————”的标记与下一页连接起来。',
        },
        {
          titre: '查看显示的结果',
          texte:
            '完整的文字会出现在一个可滚动的框中，正上方是字符数和词数。',
        },
        {
          titre: '下载或复制文字',
          texte:
            '“下载 .txt”会保存一个与原始 PDF 同名的文本文件；“复制”会把结果放入剪贴板，以便粘贴到别处。',
        },
      ],
      note: '受密码保护的 PDF 会被直接拒绝，并给出专门的提示：必须先用解除密码的工具移除保护，然后再回到这里。',
    },
    pl: {
      titre: 'Jak wyodrębnić tekst z pliku PDF, krok po kroku',
      intro:
        'Narzędzie odzyskuje tekst rzeczywiście obecny w pliku, strona po stronie, aby ponownie go przeczytać lub wykorzystać gdzie indziej. Nic nie opuszcza Twojej przeglądarki.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby przeszukać swoje pliki. Wyodrębnianie zaczyna się od razu, bez potrzeby klikania żadnego przycisku.',
        },
        {
          titre: 'Pozwól VellumPDF przejrzeć każdą stronę',
          texte:
            'Tekst każdej strony jest odzyskiwany i łączony z następną znacznikiem „———— Strona n ————”, w kolejności, w jakiej pojawia się w pliku.',
        },
        {
          titre: 'Przeczytaj wyświetlony wynik',
          texte:
            'Pełny tekst pojawia się w przewijanym oknie, z liczbą znaków i słów tuż powyżej.',
        },
        {
          titre: 'Pobierz albo skopiuj tekst',
          texte:
            '„Pobierz .txt” zapisuje plik tekstowy pod tą samą nazwą co oryginalny PDF; „Kopiuj” umieszcza wynik w schowku, aby wkleić go gdzie indziej.',
        },
      ],
      note: 'Plik PDF zabezpieczony hasłem jest odrzucany od razu, z własnym komunikatem: najpierw usuń zabezpieczenie narzędziem odblokowania, zanim tu wrócisz.',
    },
    tr: {
      titre: 'Bir PDF’den metin nasıl çıkarılır, adım adım',
      intro:
        'Bu araç, dosyada gerçekten bulunan metni sayfa sayfa geri alır; böylece onu yeniden okuyabilir ya da başka bir yerde kullanabilirsiniz. Hiçbir şey tarayıcınızdan dışarı çıkmaz.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya dosyalarınıza göz atmak için tıklayın. Çıkarma işlemi, hiçbir düğmeye tıklamanıza gerek kalmadan hemen başlar.',
        },
        {
          titre: 'VellumPDF’in her sayfayı taramasına izin verin',
          texte:
            'Her sayfanın metni geri alınır ve dosyada göründüğü sırayla «———— Sayfa n ————» işaretiyle bir sonrakine bağlanır.',
        },
        {
          titre: 'Görüntülenen sonucu yeniden okuyun',
          texte:
            'Tam metin, hemen üzerinde karakter ve kelime sayısıyla birlikte kaydırılabilir bir çerçevede görünür.',
        },
        {
          titre: 'Metni indirin veya kopyalayın',
          texte:
            '«.txt indir», orijinal PDF ile aynı adı taşıyan bir metin dosyası kaydeder; «Kopyala» ise sonucu başka bir yere yapıştırmak üzere panoya koyar.',
        },
      ],
      note: 'Parola korumalı bir PDF, kendine özgü bir mesajla hemen reddedilir: buraya dönmeden önce korumayı kilit açma aracıyla kaldırmanız gerekir.',
    },
    id: {
      titre: 'Cara mengekstrak teks dari PDF, langkah demi langkah',
      intro:
        'Alat ini mengambil teks yang benar-benar ada dalam berkas, halaman demi halaman, untuk dibaca ulang atau digunakan kembali di tempat lain. Tidak ada yang dikirim keluar dari peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusuri berkas Anda. Ekstraksi langsung dimulai, tanpa tombol yang perlu diklik.',
        },
        {
          titre: 'Biarkan VellumPDF menelusuri setiap halaman',
          texte:
            'Teks setiap halaman diambil lalu disambungkan dengan halaman berikutnya menggunakan penanda «———— Halaman n ————», sesuai urutan kemunculannya dalam berkas.',
        },
        {
          titre: 'Tinjau ulang hasil yang ditampilkan',
          texte:
            'Teks lengkap muncul dalam bingkai yang dapat digulir, dengan jumlah karakter dan kata tepat di atasnya.',
        },
        {
          titre: 'Unduh atau salin teksnya',
          texte:
            '«Unduh .txt» menyimpan berkas teks bernama sesuai PDF asli; «Salin» menempatkan hasilnya di papan klip untuk ditempelkan di tempat lain.',
        },
      ],
      note:
        'PDF yang dilindungi kata sandi langsung ditolak, dengan pesan khusus: Anda perlu menghapus perlindungannya terlebih dahulu dengan alat buka kunci sebelum kembali ke sini.',
    },
    nl: {
      titre: 'Hoe u de tekst uit een PDF haalt, stap voor stap',
      intro:
        'De tool haalt de tekst terug die daadwerkelijk in het bestand aanwezig is, pagina voor pagina, om deze elders te herlezen of te hergebruiken. Er verlaat niets uw browser.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Sleep het bestand naar het invoervak, of klik om uw bestanden te doorzoeken. De extractie begint meteen, zonder dat u op een knop hoeft te klikken.',
        },
        {
          titre: 'Laat VellumPDF elke pagina doorlopen',
          texte:
            'De tekst van elke pagina wordt teruggehaald en met de volgende verbonden door een markering «———— Pagina n ————», in de volgorde waarin ze in het bestand voorkomen.',
        },
        {
          titre: 'Herlees het weergegeven resultaat',
          texte:
            'De volledige tekst verschijnt in een scrollbaar kader, met het aantal tekens en woorden erboven.',
        },
        {
          titre: 'Download of kopieer de tekst',
          texte:
            '«.txt downloaden» slaat een tekstbestand op met dezelfde naam als de oorspronkelijke PDF; «Kopiëren» plaatst het resultaat op het klembord om het elders te plakken.',
        },
      ],
      note:
        'Een met wachtwoord beveiligde PDF wordt meteen geweigerd, met een eigen melding: verwijder eerst de beveiliging met de ontgrendeltool voordat u hierheen terugkeert.',
    },
    vi: {
      titre: 'Cách trích xuất văn bản từ một PDF, từng bước',
      intro:
        'Công cụ lấy ra phần văn bản thực sự có trong tệp, theo từng trang, để bạn đọc lại hoặc dùng ở nơi khác. Không có gì rời khỏi trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte:
            'Kéo tệp vào khu vực tải lên, hoặc nhấp để duyệt tệp của bạn. Quá trình trích xuất bắt đầu ngay lập tức, không cần nhấp nút nào.',
        },
        {
          titre: 'Để VellumPDF duyệt qua từng trang',
          texte:
            'Văn bản của mỗi trang được lấy ra rồi nối với trang tiếp theo bằng một dấu mốc “———— Trang n ————”, theo đúng thứ tự xuất hiện trong tệp.',
        },
        {
          titre: 'Xem lại kết quả hiển thị',
          texte: 'Toàn bộ văn bản hiện ra trong một khung cuộn, với số ký tự và số từ ngay phía trên.',
        },
        {
          titre: 'Tải xuống hoặc sao chép văn bản',
          texte:
            '“Tải xuống .txt” lưu một tệp văn bản mang tên như PDF gốc; “Sao chép” đặt kết quả vào bộ nhớ tạm để dán ở nơi khác.',
        },
      ],
      note: 'Một PDF được bảo vệ bằng mật khẩu bị từ chối ngay lập tức, kèm thông báo riêng: bạn cần gỡ bảo vệ trước bằng công cụ mở khóa, rồi quay lại đây.',
    },
  },

  'pdf-vers-markdown': {
    fr: {
      titre: 'Comment convertir un PDF en Markdown, étape par étape',
      intro:
        'Le texte du PDF est reconstruit en Markdown à partir de sa mise en forme visuelle — tailles de police, listes à puces ou numérotées — directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour parcourir vos fichiers. La conversion démarre automatiquement, page après page.',
        },
        {
          titre: 'Suivez la progression',
          texte:
            'Un message indique la page en cours de traitement (« Page n sur total ») pendant que VellumPDF regroupe le texte en titres, listes et paragraphes.',
        },
        {
          titre: 'Choisissez si les pages sont séparées',
          texte:
            'La case « Séparer les pages par une ligne --- », cochée par défaut, insère une ligne de séparation entre chaque page ; décochez-la pour un document continu, sans repère de page.',
        },
        {
          titre: 'Relisez le Markdown affiché',
          texte:
            'Le résultat apparaît dans un cadre déroulant, avec le nombre de caractères juste au-dessus.',
        },
        {
          titre: 'Téléchargez ou copiez le résultat',
          texte:
            '« Télécharger .md » enregistre un fichier Markdown ; « Copier » le place dans le presse-papiers.',
        },
      ],
      note: 'Comme pour l’extraction de texte simple, un PDF protégé par mot de passe est refusé d’emblée : retirez d’abord la protection avec l’outil de déverrouillage.',
    },
    de: {
      titre: 'PDF in Markdown umwandeln: Schritt für Schritt',
      intro:
        'Der Text des PDF wird anhand seiner visuellen Formatierung — Schriftgrössen, Aufzählungs- oder Nummerierungszeichen — direkt in Ihrem Browser in Markdown umgewandelt.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um Ihre Dateien zu durchsuchen. Die Umwandlung beginnt automatisch, Seite für Seite.',
        },
        {
          titre: 'Verfolgen Sie den Fortschritt',
          texte:
            'Eine Meldung zeigt die gerade verarbeitete Seite («Seite n von total»), während VellumPDF den Text zu Überschriften, Listen und Absätzen zusammenfasst.',
        },
        {
          titre: 'Entscheiden Sie, ob die Seiten getrennt werden',
          texte:
            'Das standardmässig aktivierte Kästchen «Seiten mit einer Linie --- trennen» fügt zwischen jeder Seite eine Trennlinie ein; deaktivieren Sie es für ein durchgehendes Dokument ohne Seitenmarkierung.',
        },
        {
          titre: 'Lesen Sie das angezeigte Markdown',
          texte:
            'Das Ergebnis erscheint in einem durchlaufenden Feld, mit der Zeichenzahl direkt darüber.',
        },
        {
          titre: 'Laden Sie das Ergebnis herunter oder kopieren Sie es',
          texte:
            '«.md herunterladen» speichert eine Markdown-Datei; «Kopieren» legt sie in die Zwischenablage.',
        },
      ],
      note: 'Wie bei der einfachen Textextraktion wird ein passwortgeschütztes PDF sofort abgelehnt: Entfernen Sie zuerst den Schutz mit dem Entsperren-Werkzeug.',
    },
    it: {
      titre: 'Come convertire un PDF in Markdown, passo dopo passo',
      intro:
        'Il testo del PDF viene ricostruito in Markdown a partire dalla sua formattazione visiva — dimensioni dei caratteri, elenchi puntati o numerati — direttamente nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliare i Suoi file. La conversione parte automaticamente, pagina dopo pagina.',
        },
        {
          titre: 'Segua l’avanzamento',
          texte:
            'Un messaggio indica la pagina in corso di elaborazione («Pagina n di totale») mentre VellumPDF raggruppa il testo in titoli, elenchi e paragrafi.',
        },
        {
          titre: 'Scelga se separare le pagine',
          texte:
            'La casella «Separi le pagine con una riga ---», selezionata per impostazione predefinita, inserisce una riga di separazione tra ogni pagina; la deselezioni per un documento continuo, senza indicatore di pagina.',
        },
        {
          titre: 'Rilegga il Markdown mostrato',
          texte:
            'Il risultato appare in un riquadro scorrevole, con il numero di caratteri appena sopra.',
        },
        {
          titre: 'Scarichi o copi il risultato',
          texte:
            '«Scarica .md» salva un file Markdown; «Copia» lo mette negli appunti.',
        },
      ],
      note: 'Come per l’estrazione di testo semplice, un PDF protetto da password viene rifiutato subito: tolga prima la protezione con lo strumento di sblocco.',
    },
    en: {
      titre: 'How to convert a PDF to Markdown, step by step',
      intro:
        'The PDF’s text is rebuilt as Markdown from its visual formatting — font sizes, bullet or numbered lines — directly in your browser.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'Drag the file onto the drop area, or click to browse your files. Conversion starts automatically, page by page.',
        },
        {
          titre: 'Watch the progress',
          texte:
            'A message shows the page currently being processed (“Page n of total”) while VellumPDF groups the text into headings, lists and paragraphs.',
        },
        {
          titre: 'Choose whether pages are separated',
          texte:
            'The “Separate pages with a --- line” checkbox, on by default, inserts a separator line between each page; turn it off for a continuous document with no page markers.',
        },
        {
          titre: 'Read the Markdown shown on screen',
          texte:
            'The result appears in a scrolling box, with the character count just above it.',
        },
        {
          titre: 'Download or copy the result',
          texte:
            '“Download .md” saves a Markdown file; “Copy” places it on the clipboard.',
        },
      ],
      note: 'As with plain text extraction, a password-protected PDF is refused right away: remove the protection first with the unlock tool.',
    },
    es: {
      titre: 'Cómo convertir un PDF a Markdown, paso a paso',
      intro:
        'El texto del PDF se reconstruye en Markdown a partir de su formato visual — tamaños de fuente, listas con viñetas o numeradas — directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para explorar sus archivos. La conversión empieza automáticamente, página tras página.',
        },
        {
          titre: 'Siga el progreso',
          texte:
            'Un mensaje indica la página en curso de procesamiento («Página n de total») mientras VellumPDF agrupa el texto en títulos, listas y párrafos.',
        },
        {
          titre: 'Decida si separa las páginas',
          texte:
            'La casilla «Separar las páginas con una línea ---», marcada por defecto, inserta una línea de separación entre cada página; desmárquela para un documento continuo, sin marca de página.',
        },
        {
          titre: 'Relea el Markdown mostrado',
          texte:
            'El resultado aparece en un cuadro desplazable, con el número de caracteres justo encima.',
        },
        {
          titre: 'Descargue o copie el resultado',
          texte: '«Descargar .md» guarda un archivo Markdown; «Copiar» lo coloca en el portapapeles.',
        },
      ],
      note: 'Al igual que en la extracción de texto simple, un PDF protegido con contraseña se rechaza de inmediato: retire primero la protección con la herramienta de desbloqueo.',
    },
    pt: {
      titre: 'Como converter um PDF em Markdown, passo a passo',
      intro:
        'O texto do PDF é reconstruído em Markdown a partir da sua formatação visual — tamanhos de fonte, listas com marcadores ou numeradas — diretamente no seu navegador.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurar nos seus arquivos. A conversão começa automaticamente, página após página.',
        },
        {
          titre: 'Acompanhe o progresso',
          texte:
            'Uma mensagem indica a página em processamento («Página n de total») enquanto o VellumPDF agrupa o texto em títulos, listas e parágrafos.',
        },
        {
          titre: 'Decida se separa as páginas',
          texte:
            'A caixa «Separar as páginas com uma linha ---», marcada por padrão, insere uma linha de separação entre cada página; desmarque-a para um documento contínuo, sem marca de página.',
        },
        {
          titre: 'Releia o Markdown exibido',
          texte:
            'O resultado aparece em um quadro com rolagem, com o número de caracteres logo acima.',
        },
        {
          titre: 'Baixe ou copie o resultado',
          texte: '«Baixar .md» salva um arquivo Markdown; «Copiar» o coloca na área de transferência.',
        },
      ],
      note: 'Assim como na extração de texto simples, um PDF protegido por senha é recusado na hora: remova primeiro a proteção com a ferramenta de desbloqueio.',
    },
    hi: {
      titre: 'PDF को Markdown में कैसे बदलें, चरण-दर-चरण',
      intro:
        'PDF का टेक्स्ट उसके दृश्य फ़ॉर्मेट — फ़ॉन्ट के आकार, बुलेट वाली या क्रमांकित सूचियाँ — से सीधे आपके ब्राउज़र में Markdown के रूप में दोबारा बनाया जाता है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें। रूपांतरण अपने आप शुरू हो जाता है, पृष्ठ-दर-पृष्ठ।',
        },
        {
          titre: 'प्रगति देखें',
          texte:
            'एक संदेश उस पृष्ठ को बताता है जिसकी प्रोसेसिंग चल रही है (“पृष्ठ n / कुल”), जबकि VellumPDF टेक्स्ट को शीर्षकों, सूचियों और अनुच्छेदों में समूहित करता है।',
        },
        {
          titre: 'चुनें कि पृष्ठ अलग किए जाएँ या नहीं',
          texte:
            '“पृष्ठों को --- वाली पंक्ति से अलग करें” वाला खाना, जो डिफ़ॉल्ट रूप से चुना रहता है, हर पृष्ठ के बीच एक विभाजक पंक्ति डालता है; बिना पृष्ठ-चिह्न वाले लगातार दस्तावेज़ के लिए उसे हटा दें।',
        },
        {
          titre: 'दिखाया गया Markdown दोबारा पढ़ें',
          texte:
            'नतीजा एक स्क्रॉल होने वाले फ़्रेम में दिखता है, ठीक ऊपर अक्षरों की संख्या के साथ।',
        },
        {
          titre: 'नतीजा डाउनलोड या कॉपी करें',
          texte:
            '“.md डाउनलोड करें” एक Markdown फ़ाइल सहेजता है; “कॉपी करें” उसे क्लिपबोर्ड में रखता है।',
        },
      ],
      note: 'सादे टेक्स्ट निकालने की तरह, पासवर्ड से सुरक्षित PDF को शुरू में ही अस्वीकार कर दिया जाता है: पहले अनलॉक टूल से सुरक्षा हटाएँ।',
    },
    ar: {
      titre: 'كيف تحوّل ملف PDF إلى Markdown، خطوة بخطوة',
      intro:
        'يُعاد بناء نص ملف PDF بصيغة Markdown انطلاقًا من تنسيقه البصري — أحجام الخطوط والقوائم النقطية أو المرقَّمة — مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراض ملفاتك. يبدأ التحويل تلقائيًا، صفحة بعد صفحة.',
        },
        {
          titre: 'تابع التقدّم',
          texte:
            'تبيّن رسالة الصفحة الجاري معالجتها («الصفحة n من total») بينما يجمّع VellumPDF النص في عناوين وقوائم وفقرات.',
        },
        {
          titre: 'اختر هل تُفصل الصفحات',
          texte:
            'تدرج الخانة «فصل الصفحات بسطر ---»، المحدَّدة افتراضيًا، سطر فصل بين كل صفحة؛ ألغِ تحديدها لمستند متواصل، بلا علامات للصفحات.',
        },
        {
          titre: 'أعد قراءة Markdown المعروض',
          texte:
            'تظهر النتيجة في إطار قابل للتمرير، مع عدد الأحرف فوقه مباشرة.',
        },
        {
          titre: 'نزّل النتيجة أو انسخها',
          texte:
            'يحفظ «تنزيل .md» ملف Markdown؛ وتضعه «نسخ» في الحافظة.',
        },
      ],
      note: 'كما في استخراج النص البسيط، يُرفض ملف PDF المحمي بكلمة مرور فورًا: أزل الحماية أولًا بأداة إزالة كلمة المرور.',
    },
    th: {
      titre: 'วิธีแปลง PDF เป็น Markdown ทีละขั้นตอน',
      intro:
        'ข้อความของ PDF ถูกสร้างขึ้นใหม่เป็น Markdown จากการจัดรูปแบบทางสายตา ได้แก่ ขนาดแบบอักษร รายการแบบจุดหรือแบบมีเลขลำดับ โดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือกไฟล์ของคุณ การแปลงเริ่มโดยอัตโนมัติ ทีละหน้า',
        },
        {
          titre: 'ติดตามความคืบหน้า',
          texte:
            'ข้อความจะบอกหน้าที่กำลังประมวลผล (“หน้า n จาก total”) ขณะที่ VellumPDF จัดกลุ่มข้อความเป็นหัวเรื่อง รายการ และย่อหน้า',
        },
        {
          titre: 'เลือกว่าจะแยกหน้าหรือไม่',
          texte:
            'ช่องทำเครื่องหมาย “คั่นหน้าด้วยบรรทัด ---” ซึ่งเลือกไว้ตามค่าเริ่มต้น จะแทรกเส้นคั่นระหว่างแต่ละหน้า ยกเลิกการเลือกสำหรับเอกสารต่อเนื่องที่ไม่มีเครื่องหมายแบ่งหน้า',
        },
        {
          titre: 'ตรวจทาน Markdown ที่แสดง',
          texte:
            'ผลลัพธ์ปรากฏในกรอบที่เลื่อนได้ พร้อมจำนวนอักขระอยู่ด้านบน',
        },
        {
          titre: 'ดาวน์โหลดหรือคัดลอกผลลัพธ์',
          texte:
            '“ดาวน์โหลด .md” บันทึกไฟล์ Markdown “คัดลอก” วางลงในคลิปบอร์ด',
        },
      ],
      note: 'เช่นเดียวกับการดึงข้อความธรรมดา PDF ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธทันที ให้ลบการป้องกันด้วยเครื่องมือปลดล็อกก่อน',
    },
    ja: {
      titre: 'PDFをMarkdownに変換する手順',
      intro:
        'PDFのテキストは、見た目の書式（フォントサイズ、箇条書きや番号付きのリスト）から、お使いのブラウザー内で直接、Markdownに組み直されます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして、手持ちのファイルから選びます。変換は、ページごとに、自動で始まります。',
        },
        {
          titre: '進み具合を見る',
          texte:
            'VellumPDFが、テキストを見出し、リスト、段落にまとめている間、処理中のページが、メッセージで示されます（「全ページ数中のnページ目」）。',
        },
        {
          titre: 'ページを区切るかどうかを決める',
          texte:
            '「ページの区切りに --- の行を入れる」のチェックは、既定でオンになっており、各ページの間に区切りの行を入れます。ページの目印のない、つながったドキュメントにするには、チェックを外してください。',
        },
        {
          titre: '表示されたMarkdownを読み直す',
          texte:
            '結果が、スクロールできる枠の中に表示され、そのすぐ上に、文字数が示されます。',
        },
        {
          titre: '結果をダウンロードまたはコピーする',
          texte: '「.mdをダウンロード」は、Markdownファイルを保存します。「コピー」は、それをクリップボードに入れます。',
        },
      ],
      note: 'プレーンテキストの取り出しと同じく、パスワードで保護されたPDFは、すぐに拒否されます。先に、ロック解除のツールで保護を外してください。',
    },
    uk: {
      titre: 'Як конвертувати PDF у Markdown, крок за кроком',
      intro:
        'Текст PDF відтворюється в Markdown за його візуальним форматуванням (розмірами шрифтів, маркованими чи нумерованими списками) безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати файли. Конвертація починається автоматично, сторінка за сторінкою.',
        },
        {
          titre: 'Стежте за прогресом',
          texte:
            'Повідомлення вказує сторінку, що обробляється («Сторінка n із total»), поки VellumPDF групує текст у заголовки, списки й абзаци.',
        },
        {
          titre: 'Оберіть, чи розділяти сторінки',
          texte:
            'Прапорець «Розділяти сторінки рядком ---», позначений за замовчуванням, вставляє розділювальний рядок між кожною сторінкою; зніміть його для суцільного документа без позначок сторінок.',
        },
        {
          titre: 'Перечитайте показаний Markdown',
          texte:
            'Результат зʼявляється в рамці з прокручуванням, із кількістю символів безпосередньо над нею.',
        },
        {
          titre: 'Завантажте або скопіюйте результат',
          texte:
            '«Завантажити .md» зберігає файл Markdown; «Копіювати» поміщає його в буфер обміну.',
        },
      ],
      note: 'Як і для витягнення простого тексту, PDF, захищений паролем, відхиляється одразу: спершу зніміть захист інструментом розблокування.',
    },
    ko: {
      titre: 'PDF를 Markdown으로 변환하는 방법, 단계별 안내',
      intro:
        'PDF의 텍스트는 글꼴 크기, 글머리 기호나 번호 목록 같은 시각적 서식을 바탕으로 브라우저에서 바로 Markdown으로 다시 구성됩니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나, 클릭하여 파일을 찾아보세요. 변환이 페이지별로 자동으로 시작됩니다.',
        },
        {
          titre: '진행 상황을 확인하세요',
          texte:
            'VellumPDF가 텍스트를 제목, 목록, 문단으로 묶는 동안 메시지가 처리 중인 페이지(「전체 중 n페이지」)를 알려 줍니다.',
        },
        {
          titre: '페이지를 구분할지 정하세요',
          texte:
            '기본으로 선택되어 있는 「페이지를 --- 줄로 구분」 체크 박스는 페이지 사이에 구분선을 넣습니다. 페이지 표시 없이 이어지는 문서를 원하면 선택을 해제하세요.',
        },
        {
          titre: '표시된 Markdown을 다시 읽어 보세요',
          texte:
            '결과가 스크롤할 수 있는 상자에 나타나며, 바로 위에 글자 수가 표시됩니다.',
        },
        {
          titre: '결과를 내려받거나 복사하세요',
          texte: '「.md 내려받기」는 Markdown 파일을 저장하고, 「복사」는 클립보드에 넣습니다.',
        },
      ],
      note: '일반 텍스트 추출과 마찬가지로 비밀번호로 보호된 PDF는 즉시 거부됩니다. 먼저 잠금 해제 도구로 보호를 해제하세요.',
    },
    ru: {
      titre: 'Как преобразовать PDF в Markdown, шаг за шагом',
      intro:
        'Текст PDF заново собирается в Markdown по его визуальному оформлению — размерам шрифтов, маркированным или нумерованным спискам — прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать файлы. Преобразование начинается автоматически, страница за страницей.',
        },
        {
          titre: 'Следите за ходом выполнения',
          texte:
            'Сообщение показывает обрабатываемую страницу («Страница n из total»), пока VellumPDF группирует текст в заголовки, списки и абзацы.',
        },
        {
          titre: 'Выберите, разделять ли страницы',
          texte:
            'Флажок «Разделять страницы строкой ---», по умолчанию отмеченный, вставляет разделительную строку между страницами; снимите его для сплошного документа без отметок страниц.',
        },
        {
          titre: 'Перечитайте показанный Markdown',
          texte:
            'Результат появляется в прокручиваемой рамке, а чуть выше показано число символов.',
        },
        {
          titre: 'Скачайте или скопируйте результат',
          texte:
            '«Скачать .md» сохраняет файл Markdown; «Копировать» помещает его в буфер обмена.',
        },
      ],
      note: 'Как и при простом извлечении текста, PDF, защищённый паролем, сразу отклоняется: сначала снимите защиту инструментом снятия пароля.',
    },
    zh: {
      titre: '如何把 PDF 转换为 Markdown，一步一步来',
      intro:
        'PDF 中的文字，根据其视觉排版——字号、项目符号列表或编号列表——直接在您的浏览器中重建为 Markdown。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '把文件拖入放置区，或点击浏览您的文件。转换会自动开始，逐页进行。',
        },
        {
          titre: '查看进度',
          texte:
            '在 VellumPDF 把文字归并为标题、列表和段落的同时，一条消息会显示当前正在处理的页面（“第 n 页，共 total 页”）。',
        },
        {
          titre: '选择是否分隔各页',
          texte:
            '“用一行 --- 分隔各页”这一选项默认已勾选，它会在每一页之间插入一行分隔线；若想得到没有页面标记的连续文档，请取消勾选。',
        },
        {
          titre: '查看显示的 Markdown',
          texte:
            '结果会出现在一个可滚动的框中，正上方是字符数。',
        },
        {
          titre: '下载或复制结果',
          texte:
            '“下载 .md”会保存一个 Markdown 文件；“复制”会把它放入剪贴板。',
        },
      ],
      note: '与简单的文字提取一样，受密码保护的 PDF 会被直接拒绝：请先用解除密码的工具移除保护。',
    },
    pl: {
      titre: 'Jak przekonwertować plik PDF na Markdown, krok po kroku',
      intro:
        'Tekst pliku PDF jest odtwarzany jako Markdown na podstawie jego wizualnego formatowania — rozmiarów czcionek, list punktowanych lub numerowanych — bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby przeszukać swoje pliki. Konwersja zaczyna się automatycznie, strona po stronie.',
        },
        {
          titre: 'Śledź postęp',
          texte:
            'Komunikat wskazuje przetwarzaną stronę („Strona n z całkowitej liczby”), podczas gdy VellumPDF grupuje tekst w nagłówki, listy i akapity.',
        },
        {
          titre: 'Zdecyduj, czy rozdzielić strony',
          texte:
            'Pole „Rozdziel strony linią ---”, domyślnie zaznaczone, wstawia linię rozdzielającą między każdą stroną; odznacz je dla ciągłego dokumentu, bez oznaczeń stron.',
        },
        {
          titre: 'Przeczytaj wyświetlony Markdown',
          texte:
            'Wynik pojawia się w przewijanym oknie, z liczbą znaków tuż powyżej.',
        },
        {
          titre: 'Pobierz albo skopiuj wynik',
          texte: '„Pobierz .md” zapisuje plik Markdown; „Kopiuj” umieszcza go w schowku.',
        },
      ],
      note: 'Podobnie jak przy zwykłym wyodrębnianiu tekstu, plik PDF zabezpieczony hasłem jest odrzucany od razu: najpierw usuń zabezpieczenie narzędziem odblokowania.',
    },
    tr: {
      titre: 'Bir PDF Markdown’a nasıl dönüştürülür, adım adım',
      intro:
        'PDF’in metni, görsel biçimlendirmesinden yola çıkılarak — yazı tipi boyutları, madde işaretli veya numaralı listeler — doğrudan tarayıcınızda Markdown olarak yeniden oluşturulur.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya dosyalarınıza göz atmak için tıklayın. Dönüştürme, sayfa sayfa otomatik olarak başlar.',
        },
        {
          titre: 'İlerlemeyi izleyin',
          texte:
            'VellumPDF metni başlıklara, listelere ve paragraflara ayırırken bir mesaj, işlenmekte olan sayfayı («Toplam sayfanın n. sayfası») gösterir.',
        },
        {
          titre: 'Sayfaların ayrılıp ayrılmayacağına karar verin',
          texte:
            'Varsayılan olarak işaretli olan «Sayfaları --- çizgisiyle ayır» kutusu her sayfa arasına bir ayraç çizgisi ekler; sayfa işareti olmayan sürekli bir belge için bu seçeneği kaldırın.',
        },
        {
          titre: 'Görüntülenen Markdown’ı yeniden okuyun',
          texte:
            'Sonuç, hemen üzerinde karakter sayısıyla birlikte kaydırılabilir bir çerçevede görünür.',
        },
        {
          titre: 'Sonucu indirin veya kopyalayın',
          texte: '«.md indir» bir Markdown dosyası kaydeder; «Kopyala» ise sonucu panoya koyar.',
        },
      ],
      note: 'Basit metin çıkarmada olduğu gibi, parola korumalı bir PDF hemen reddedilir: önce korumayı kilit açma aracıyla kaldırın.',
    },
    id: {
      titre: 'Cara mengonversi PDF menjadi Markdown, langkah demi langkah',
      intro:
        'Teks PDF dibangun ulang menjadi Markdown berdasarkan format visualnya — ukuran font, daftar berpoin atau bernomor — langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusuri berkas Anda. Konversi dimulai secara otomatis, halaman demi halaman.',
        },
        {
          titre: 'Ikuti perkembangannya',
          texte:
            'Sebuah pesan menunjukkan halaman yang sedang diproses («Halaman n dari total») saat VellumPDF mengelompokkan teks menjadi judul, daftar, dan paragraf.',
        },
        {
          titre: 'Pilih apakah halaman dipisahkan',
          texte:
            'Kotak «Pisahkan halaman dengan garis ---», tercentang secara baku, menyisipkan garis pemisah di antara setiap halaman; batalkan centangnya untuk dokumen yang berkelanjutan, tanpa penanda halaman.',
        },
        {
          titre: 'Tinjau ulang Markdown yang ditampilkan',
          texte:
            'Hasilnya muncul dalam bingkai yang dapat digulir, dengan jumlah karakter tepat di atasnya.',
        },
        {
          titre: 'Unduh atau salin hasilnya',
          texte:
            '«Unduh .md» menyimpan berkas Markdown; «Salin» menempatkannya di papan klip.',
        },
      ],
      note:
        'Sama seperti ekstraksi teks sederhana, PDF yang dilindungi kata sandi langsung ditolak: hapus perlindungannya terlebih dahulu dengan alat buka kunci.',
    },
    nl: {
      titre: 'Hoe u een PDF omzet in Markdown, stap voor stap',
      intro:
        'De tekst van de PDF wordt herbouwd in Markdown op basis van de visuele opmaak — lettergroottes, opsommings- of genummerde lijsten — rechtstreeks in uw browser.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Sleep het bestand naar het invoervak, of klik om uw bestanden te doorzoeken. De omzetting begint automatisch, pagina na pagina.',
        },
        {
          titre: 'Volg de voortgang',
          texte:
            'Een melding toont de pagina die wordt verwerkt («Pagina n van totaal») terwijl VellumPDF de tekst groepeert in titels, lijsten en alinea’s.',
        },
        {
          titre: 'Beslis of u de pagina’s scheidt',
          texte:
            'Het vakje «Pagina’s scheiden met een lijn ---», standaard aangevinkt, voegt een scheidingslijn in tussen elke pagina; vink het uit voor een doorlopend document, zonder paginamarkering.',
        },
        {
          titre: 'Herlees de weergegeven Markdown',
          texte:
            'Het resultaat verschijnt in een scrollbaar kader, met het aantal tekens erboven.',
        },
        {
          titre: 'Download of kopieer het resultaat',
          texte:
            '«.md downloaden» slaat een Markdown-bestand op; «Kopiëren» plaatst het op het klembord.',
        },
      ],
      note:
        'Net als bij de eenvoudige tekstextractie wordt een met wachtwoord beveiligde PDF meteen geweigerd: verwijder eerst de beveiliging met de ontgrendeltool.',
    },
    vi: {
      titre: 'Cách chuyển một PDF sang Markdown, từng bước',
      intro:
        'Văn bản của PDF được dựng lại thành Markdown dựa trên định dạng hiển thị của nó — cỡ chữ, danh sách gạch đầu dòng hoặc đánh số — ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte:
            'Kéo tệp vào khu vực tải lên, hoặc nhấp để duyệt tệp của bạn. Quá trình chuyển đổi bắt đầu tự động, từng trang một.',
        },
        {
          titre: 'Theo dõi tiến trình',
          texte:
            'Một thông báo cho biết trang đang được xử lý (“Trang n trên tổng”) trong khi VellumPDF nhóm văn bản thành tiêu đề, danh sách và đoạn văn.',
        },
        {
          titre: 'Chọn có tách các trang hay không',
          texte:
            'Ô “Tách các trang bằng một dòng ---”, được chọn sẵn theo mặc định, chèn một dòng phân cách giữa mỗi trang; bỏ chọn để có một tài liệu liền mạch, không có dấu mốc trang.',
        },
        {
          titre: 'Xem lại Markdown hiển thị',
          texte: 'Kết quả hiện ra trong một khung cuộn, với số ký tự ngay phía trên.',
        },
        {
          titre: 'Tải xuống hoặc sao chép kết quả',
          texte: '“Tải xuống .md” lưu một tệp Markdown; “Sao chép” đặt kết quả vào bộ nhớ tạm.',
        },
      ],
      note: 'Cũng như với việc trích xuất văn bản thuần, một PDF được bảo vệ bằng mật khẩu bị từ chối ngay: hãy gỡ bảo vệ trước bằng công cụ mở khóa.',
    },
  },

  assistant: {
    fr: {
      titre: 'Comment interroger un PDF avec l’assistant, étape par étape',
      intro:
        'L’assistant fait tourner un petit modèle de langue directement sur la carte graphique de votre appareil, pour résumer, questionner, extraire ou traduire un passage d’un PDF, ou en tirer des fiches de révision.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Le texte de chaque page est extrait dans votre navigateur, comme pour l’outil d’extraction de texte. Si trop peu de pages contiennent du texte, le document est traité comme un scan et l’assistant reste indisponible.',
        },
        {
          titre: 'Choisissez et téléchargez un modèle',
          texte:
            'Si votre navigateur expose WebGPU, choisissez entre le modèle « Standard » (≈ 850 Mo) et « Plus précis » (≈ 2,2 Go, proposé seulement si la carte graphique dispose d’assez de mémoire) ; le téléchargement affiche sa progression et reste ensuite dans le cache du navigateur.',
        },
        {
          titre: 'Choisissez une fonction',
          texte:
            'Quatre onglets sont proposés : Résumer, Poser une question, Dates et montants, Traduire.',
        },
        {
          titre: 'Pour réviser, choisissez « Fiches de révision »',
          texte:
            'Le bouton « Créer les fiches » tire du document des questions et leurs réponses. Chaque réponse est comparée au texte : celles qui n’y figurent pas sont marquées « à vérifier dans le cours ». « Télécharger pour Anki (.txt) » les exporte, une fiche par ligne.',
        },
        {
          titre: 'Lancez et lisez la réponse',
          texte:
            'Le texte de la réponse s’affiche au fur et à mesure qu’il est généré ; un bouton « Arrêter » interrompt la génération en cours à tout moment.',
        },
        {
          titre: 'Supprimez le modèle si besoin',
          texte:
            '« Supprimer le modèle de cet appareil » retire le fichier téléchargé du cache du navigateur.',
        },
      ],
      note: 'Un PDF protégé par mot de passe est refusé, comme partout ailleurs dans VellumPDF. Pour l’extraction de dates et de montants, tout élément proposé par le modèle mais introuvable mot pour mot dans le document est automatiquement écarté avant l’affichage.',
    },
    de: {
      titre: 'PDF mit dem Assistenten auswerten: Schritt für Schritt',
      intro:
        'Der Assistent lässt ein kleines Sprachmodell direkt auf der Grafikkarte Ihres Geräts laufen, um einen Abschnitt eines PDF zusammenzufassen, zu befragen, daraus zu extrahieren oder zu übersetzen, oder um daraus Lernkarten zu erstellen.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Der Text jeder Seite wird in Ihrem Browser ausgelesen, wie beim Textextraktions-Werkzeug. Enthalten zu wenige Seiten Text, gilt das Dokument als Scan, und der Assistent bleibt nicht verfügbar.',
        },
        {
          titre: 'Wählen und laden Sie ein Modell',
          texte:
            'Bietet Ihr Browser WebGPU, wählen Sie zwischen dem Modell «Standard» (≈ 850 MB) und «Präziser» (≈ 2,2 GB, nur angeboten, wenn die Grafikkarte genügend Speicher hat); der Download zeigt seinen Fortschritt und bleibt danach im Browser-Cache.',
        },
        {
          titre: 'Wählen Sie eine Funktion',
          texte:
            'Vier Reiter stehen zur Verfügung: Zusammenfassen, Frage stellen, Daten und Beträge, Übersetzen.',
        },
        {
          titre: 'Wählen Sie zum Lernen «Lernkarten»',
          texte:
            'Die Schaltfläche «Lernkarten erstellen» zieht Fragen und Antworten aus dem Dokument. Jede Antwort wird mit dem Text verglichen: Antworten, die nicht darin stehen, werden mit «im Kurs prüfen» markiert. «Für Anki herunterladen (.txt)» exportiert sie, eine Karte pro Zeile.',
        },
        {
          titre: 'Starten Sie und lesen Sie die Antwort',
          texte:
            'Der Antworttext erscheint, während er erzeugt wird; eine Schaltfläche «Stopp» unterbricht die laufende Erzeugung jederzeit.',
        },
        {
          titre: 'Löschen Sie das Modell bei Bedarf',
          texte:
            '«Modell von diesem Gerät entfernen» entfernt die heruntergeladene Datei aus dem Browser-Cache.',
        },
      ],
      note: 'Ein passwortgeschütztes PDF wird abgelehnt, wie überall sonst in VellumPDF. Bei der Extraktion von Daten und Beträgen wird jedes vom Modell vorgeschlagene Element, das sich nicht wortwörtlich im Dokument findet, vor der Anzeige automatisch verworfen.',
    },
    it: {
      titre: 'Come interrogare un PDF con l’assistente, passo dopo passo',
      intro:
        'L’assistente fa girare un piccolo modello linguistico direttamente sulla scheda grafica del Suo dispositivo, per riassumere, interrogare, estrarre o tradurre un passaggio di un PDF, o per ricavarne schede di ripasso.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Il testo di ogni pagina viene estratto nel Suo browser, come per lo strumento di estrazione del testo. Se troppo poche pagine contengono testo, il documento viene trattato come una scansione e l’assistente resta non disponibile.',
        },
        {
          titre: 'Scelga e scarichi un modello',
          texte:
            'Se il Suo browser espone WebGPU, scelga tra il modello «Standard» (≈ 850 MB) e «Più preciso» (≈ 2,2 GB, proposto solo se la scheda grafica dispone di memoria sufficiente); il download mostra il suo avanzamento e resta poi nella cache del browser.',
        },
        {
          titre: 'Scelga una funzione',
          texte:
            'Sono proposte quattro schede: Riassumere, Fare una domanda, Date e importi, Tradurre.',
        },
        {
          titre: 'Per ripassare, scelga «Schede di ripasso»',
          texte:
            'Il pulsante «Creare le schede» ricava dal documento domande e risposte. Ogni risposta è confrontata con il testo: quelle che non vi compaiono sono segnate «da verificare nel corso». «Scaricare per Anki (.txt)» le esporta, una scheda per riga.',
        },
        {
          titre: 'Avvii e legga la risposta',
          texte:
            'Il testo della risposta appare man mano che viene generato; un pulsante «Fermare» interrompe in qualsiasi momento la generazione in corso.',
        },
        {
          titre: 'Elimini il modello se necessario',
          texte:
            '«Eliminare il modello da questo dispositivo» toglie il file scaricato dalla cache del browser.',
        },
      ],
      note: 'Un PDF protetto da password viene rifiutato, come ovunque in VellumPDF. Per l’estrazione di date e importi, ogni elemento proposto dal modello ma non ritrovato letteralmente nel documento viene scartato automaticamente prima della visualizzazione.',
    },
    en: {
      titre: 'How to use the assistant on a PDF, step by step',
      intro:
        'The assistant runs a small language model directly on your device’s graphics card, to summarize, answer questions about, extract from, or translate a passage of a PDF, or to turn it into flashcards.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'Each page’s text is extracted in your browser, as with the text-extraction tool. If too few pages contain text, the document is treated as a scan and the assistant stays unavailable.',
        },
        {
          titre: 'Choose and download a model',
          texte:
            'If your browser exposes WebGPU, choose between the “Standard” model (≈850 MB) and “More precise” (≈2.2 GB, offered only if the graphics card has enough memory); the download shows its progress and then stays in the browser cache.',
        },
        {
          titre: 'Choose a function',
          texte:
            'Four tabs are on offer: Summarize, Ask a question, Dates and amounts, Translate.',
        },
        {
          titre: 'To revise, choose “Flashcards”',
          texte:
            'The “Make flashcards” button draws questions and their answers from the document. Each answer is checked against the text: those not found in it are marked “check in your notes”. “Download for Anki (.txt)” exports them, one card per line.',
        },
        {
          titre: 'Run it and read the answer',
          texte:
            'The answer text appears as it is generated; a “Stop” button interrupts the ongoing generation at any time.',
        },
        {
          titre: 'Delete the model if needed',
          texte:
            '“Delete the model from this device” removes the downloaded file from the browser cache.',
        },
      ],
      note: 'A password-protected PDF is refused, as everywhere else in VellumPDF. For date and amount extraction, any item the model proposes that cannot be found word for word in the document is automatically discarded before it is shown.',
    },
    es: {
      titre: 'Cómo consultar un PDF con el asistente, paso a paso',
      intro:
        'El asistente ejecuta un pequeño modelo de lenguaje directamente en la tarjeta gráfica de su dispositivo, para resumir, responder preguntas, extraer o traducir un pasaje de un PDF, o para sacar de él fichas de repaso.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'El texto de cada página se extrae en su navegador, igual que en la herramienta de extracción de texto. Si muy pocas páginas contienen texto, el documento se trata como un escaneo y el asistente permanece no disponible.',
        },
        {
          titre: 'Elija y descargue un modelo',
          texte:
            'Si su navegador expone WebGPU, elija entre el modelo «Estándar» (≈ 850 MB) y «Más preciso» (≈ 2,2 GB, propuesto solo si la tarjeta gráfica dispone de memoria suficiente); la descarga muestra su progreso y luego permanece en la caché del navegador.',
        },
        {
          titre: 'Elija una función',
          texte: 'Se proponen cuatro pestañas: Resumir, Hacer una pregunta, Fechas e importes, Traducir.',
        },
        {
          titre: 'Para repasar, elija «Fichas de repaso»',
          texte:
            'El botón «Crear las fichas» saca del documento preguntas y sus respuestas. Cada respuesta se compara con el texto: las que no figuran en él se marcan «a verificar en el curso». «Descargar para Anki (.txt)» las exporta, una ficha por línea.',
        },
        {
          titre: 'Inicie y lea la respuesta',
          texte:
            'El texto de la respuesta se muestra a medida que se genera; un botón «Detener» interrumpe la generación en curso en cualquier momento.',
        },
        {
          titre: 'Elimine el modelo si es necesario',
          texte:
            '«Eliminar el modelo de este dispositivo» retira el archivo descargado de la caché del navegador.',
        },
      ],
      note: 'Un PDF protegido con contraseña se rechaza, como en cualquier otro lugar de VellumPDF. Para la extracción de fechas e importes, todo elemento propuesto por el modelo pero no encontrado palabra por palabra en el documento se descarta automáticamente antes de mostrarse.',
    },
    pt: {
      titre: 'Como consultar um PDF com o assistente, passo a passo',
      intro:
        'O assistente executa um pequeno modelo de linguagem diretamente na placa de vídeo do seu dispositivo, para resumir, responder a perguntas, extrair ou traduzir um trecho de um PDF, ou para tirar dele fichas de revisão.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'O texto de cada página é extraído no seu navegador, como na ferramenta de extração de texto. Se pouquíssimas páginas tiverem texto, o documento é tratado como uma digitalização e o assistente fica indisponível.',
        },
        {
          titre: 'Escolha e baixe um modelo',
          texte:
            'Se o seu navegador oferecer WebGPU, escolha entre o modelo «Padrão» (≈ 850 MB) e «Mais preciso» (≈ 2,2 GB, oferecido só se a placa de vídeo tiver memória suficiente); o download mostra o progresso e depois fica no cache do navegador.',
        },
        {
          titre: 'Escolha uma função',
          texte: 'São oferecidas quatro abas: Resumir, Fazer uma pergunta, Datas e valores, Traduzir.',
        },
        {
          titre: 'Para revisar, escolha «Fichas de revisão»',
          texte:
            'O botão «Criar as fichas» tira do documento perguntas e as respostas. Cada resposta é comparada com o texto: as que não constam dele são marcadas «a verificar no curso». «Baixar para o Anki (.txt)» exporta-as, uma ficha por linha.',
        },
        {
          titre: 'Inicie e leia a resposta',
          texte:
            'O texto da resposta é exibido à medida que é gerado; um botão «Parar» interrompe a geração em curso a qualquer momento.',
        },
        {
          titre: 'Exclua o modelo, se necessário',
          texte:
            '«Excluir o modelo deste dispositivo» retira o arquivo baixado do cache do navegador.',
        },
      ],
      note: 'Um PDF protegido por senha é recusado, como em qualquer outro lugar do VellumPDF. Na extração de datas e valores, todo elemento proposto pelo modelo, mas não encontrado palavra por palavra no documento, é descartado automaticamente antes de ser exibido.',
    },
    hi: {
      titre: 'असिस्टेंट से PDF से सवाल कैसे पूछें, चरण-दर-चरण',
      intro:
        'असिस्टेंट एक छोटा भाषा मॉडल सीधे आपके डिवाइस के ग्राफ़िक्स कार्ड पर चलाता है, PDF के किसी अंश का सारांश बनाने, उससे सवाल पूछने, कुछ निकालने या अनुवाद करने के लिए, या उससे रिवीज़न कार्ड बनाने के लिए।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'हर पृष्ठ का टेक्स्ट आपके ब्राउज़र में निकाला जाता है, टेक्स्ट निकालने वाले टूल की तरह। अगर बहुत कम पृष्ठों में टेक्स्ट हो, तो दस्तावेज़ को स्कैन माना जाता है और असिस्टेंट उपलब्ध नहीं रहता।',
        },
        {
          titre: 'कोई मॉडल चुनें और डाउनलोड करें',
          texte:
            'अगर आपका ब्राउज़र WebGPU देता है, तो “सामान्य” (≈ 850 MB) और “ज़्यादा सटीक” (≈ 2.2 GB, सिर्फ़ तब सुझाया जाता है जब ग्राफ़िक्स कार्ड में पर्याप्त मेमोरी हो) में से चुनें; डाउनलोड अपनी प्रगति दिखाता है और फिर ब्राउज़र के कैश में रहता है।',
        },
        {
          titre: 'कोई कार्य चुनें',
          texte:
            'चार टैब मिलते हैं: सारांश, सवाल पूछें, तारीख़ें और राशियाँ, अनुवाद।',
        },
        {
          titre: 'दोहराने के लिए “रिवीज़न कार्ड” चुनें',
          texte:
            '“कार्ड बनाएँ” बटन दस्तावेज़ से सवाल और उनके जवाब निकालता है। हर जवाब की तुलना टेक्स्ट से की जाती है: जो उसमें नहीं मिलते उन्हें “पाठ्यक्रम में जाँचें” चिह्नित किया जाता है। “Anki के लिए डाउनलोड करें (.txt)” उन्हें, हर पंक्ति में एक कार्ड, एक्सपोर्ट करता है।',
        },
        {
          titre: 'चलाएँ और जवाब पढ़ें',
          texte:
            'जवाब का टेक्स्ट बनते-बनते दिखता जाता है; “रोकें” बटन चल रहे निर्माण को किसी भी समय रोक देता है।',
        },
        {
          titre: 'ज़रूरत हो तो मॉडल हटाएँ',
          texte:
            '“इस डिवाइस से मॉडल हटाएँ” डाउनलोड की गई फ़ाइल को ब्राउज़र के कैश से हटा देता है।',
        },
      ],
      note: 'पासवर्ड से सुरक्षित PDF को अस्वीकार किया जाता है, जैसे VellumPDF में हर जगह। तारीख़ें और राशियाँ निकालने में, मॉडल द्वारा सुझाया गया जो भी तत्व दस्तावेज़ में शब्दशः नहीं मिलता, उसे दिखाने से पहले अपने आप हटा दिया जाता है।',
    },
    ar: {
      titre: 'كيف تستجوب ملف PDF بالمساعد، خطوة بخطوة',
      intro:
        'يشغّل المساعد نموذجًا لغويًا صغيرًا مباشرة على البطاقة الرسومية لجهازك، لتلخيص مقطع من ملف PDF أو طرح أسئلة عليه أو استخراج بيانات منه أو ترجمته، أو استخراج بطاقات مراجعة منه.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'يُستخرج نص كل صفحة في متصفحك، كما في أداة استخراج النص. وإذا كان عدد قليل جدًا من الصفحات يحتوي على نص، عُومل المستند كمسح ضوئي وبقي المساعد غير متاح.',
        },
        {
          titre: 'اختر نموذجًا ونزّله',
          texte:
            'إذا كان متصفحك يتيح WebGPU، فاختر بين النموذج «قياسي» (≈ 850 م.ب) و«أكثر دقة» (≈ 2.2 غيغابايت، ولا يُعرض إلا إذا كانت للبطاقة الرسومية ذاكرة كافية)؛ ويعرض التنزيل تقدّمه، ثم يبقى بعد ذلك في ذاكرة التخزين المؤقت للمتصفح.',
        },
        {
          titre: 'اختر وظيفة',
          texte:
            'تُعرض أربع علامات تبويب: تلخيص، طرح سؤال، التواريخ والمبالغ، ترجمة.',
        },
        {
          titre: 'للمراجعة، اختر «بطاقات مراجعة»',
          texte:
            'يستخرج الزر «إنشاء البطاقات» من المستند أسئلة وأجوبتها. وتُقارَن كل إجابة بالنص: وتُوسَم الإجابات غير الموجودة فيه بعبارة «للتحقق منها في الدرس». ويصدّرها «تنزيل لـ Anki (.txt)»، بطاقة في كل سطر.',
        },
        {
          titre: 'شغّل واقرأ الإجابة',
          texte:
            'يظهر نص الإجابة تباعًا أثناء توليده؛ ويوقف الزر «إيقاف» التوليد الجاري في أي لحظة.',
        },
        {
          titre: 'احذف النموذج عند الحاجة',
          texte:
            'يزيل «حذف النموذج من هذا الجهاز» الملف المنزَّل من ذاكرة التخزين المؤقت للمتصفح.',
        },
      ],
      note: 'يُرفض ملف PDF المحمي بكلمة مرور، كما في كل مكان آخر في VellumPDF. وفي استخراج التواريخ والمبالغ، يُستبعد تلقائيًا قبل العرض كل عنصر اقترحه النموذج ولم يُعثر عليه كلمة بكلمة في المستند.',
    },
    th: {
      titre: 'วิธีถามเกี่ยวกับ PDF กับผู้ช่วยทีละขั้นตอน',
      intro:
        'ผู้ช่วยรันโมเดลภาษาขนาดเล็กบนการ์ดจอของอุปกรณ์คุณโดยตรง เพื่อสรุป ถามคำถาม ดึงข้อมูล หรือแปลข้อความบางตอนของ PDF หรือทำการ์ดทบทวนจากเอกสาร',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ข้อความของแต่ละหน้าถูกดึงในเบราว์เซอร์ของคุณ เหมือนเครื่องมือดึงข้อความ หากมีหน้าที่มีข้อความน้อยเกินไป เอกสารจะถูกถือว่าเป็นภาพสแกนและผู้ช่วยจะใช้ไม่ได้',
        },
        {
          titre: 'เลือกและดาวน์โหลดโมเดล',
          texte:
            'หากเบราว์เซอร์ของคุณรองรับ WebGPU ให้เลือกระหว่างโมเดล “มาตรฐาน” (ประมาณ 850 MB) และ “แม่นยำกว่า” (ประมาณ 2.2 GB เสนอให้เมื่อการ์ดจอมีหน่วยความจำพอเท่านั้น) การดาวน์โหลดแสดงความคืบหน้า และจากนั้นอยู่ในแคชของเบราว์เซอร์',
        },
        {
          titre: 'เลือกฟังก์ชัน',
          texte:
            'มีสี่แท็บให้เลือก คือ สรุป ถามคำถาม วันที่และจำนวนเงิน แปล',
        },
        {
          titre: 'หากต้องการทบทวน ให้เลือก “การ์ดทบทวน”',
          texte:
            'ปุ่ม “สร้างการ์ด” ดึงคำถามและคำตอบจากเอกสาร แต่ละคำตอบถูกเทียบกับข้อความ คำตอบที่ไม่มีอยู่ในข้อความจะถูกทำเครื่องหมาย “ควรตรวจสอบกับเนื้อหาบทเรียน” “ดาวน์โหลดสำหรับ Anki (.txt)” ส่งออกการ์ด หนึ่งบรรทัดต่อหนึ่งการ์ด',
        },
        {
          titre: 'เริ่มและอ่านคำตอบ',
          texte:
            'ข้อความของคำตอบแสดงทีละน้อยตามที่สร้างขึ้น ปุ่ม “หยุด” ขัดจังหวะการสร้างที่กำลังดำเนินอยู่ได้ทุกเมื่อ',
        },
        {
          titre: 'ลบโมเดลหากต้องการ',
          texte:
            '“ลบโมเดลออกจากอุปกรณ์นี้” นำไฟล์ที่ดาวน์โหลดไว้ออกจากแคชของเบราว์เซอร์',
        },
      ],
      note: 'PDF ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ เหมือนที่อื่นทั่ว VellumPDF สำหรับการดึงวันที่และจำนวนเงิน รายการใดที่โมเดลเสนอแต่ไม่พบตรงตามคำในเอกสาร จะถูกตัดออกโดยอัตโนมัติก่อนแสดงผล',
    },
    ja: {
      titre: 'アシスタントでPDFを調べる手順',
      intro:
        'アシスタントは、小さな言語モデルを、お使いのデバイスのグラフィックカード上で直接実行して、PDFの要約、質問への回答、一部の抽出や翻訳、そして復習カードの作成を行います。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            '各ページのテキストが、テキスト抽出ツールと同じように、お使いのブラウザー内で取り出されます。テキストのあるページが、ごくわずかしかない場合、ドキュメントはスキャンとして扱われ、アシスタントは使えません。',
        },
        {
          titre: 'モデルを選んで、ダウンロードする',
          texte:
            'お使いのブラウザーがWebGPUに対応していれば、「標準」（約850 MB）と「高精度」（約2.2 GB。グラフィックカードに十分なメモリがある場合にのみ提示されます）から選びます。ダウンロードの進み具合が表示され、そのあとは、ブラウザーのキャッシュに保存されます。',
        },
        {
          titre: '機能を選ぶ',
          texte: '4つのタブが用意されています。要約、質問する、日付と金額、翻訳です。',
        },
        {
          titre: '復習するには、「復習カード」を選ぶ',
          texte:
            '「カードを作成」のボタンが、ドキュメントから問いと答えを作ります。各答えは、テキストと照合されます。テキストにないものには、「授業の内容で要確認」の印が付きます。「Anki用にダウンロード（.txt）」は、それらを、1行に1枚のカードで書き出します。',
        },
        {
          titre: '開始して、回答を読む',
          texte:
            '回答のテキストは、生成されるにつれて表示されます。「停止」ボタンで、進行中の生成を、いつでも止められます。',
        },
        {
          titre: '必要なら、モデルを削除する',
          texte:
            '「このデバイスからモデルを削除」は、ダウンロードしたファイルを、ブラウザーのキャッシュから取り除きます。',
        },
      ],
      note: 'パスワードで保護されたPDFは、VellumPDFのほかの場所と同じく、拒否されます。日付と金額の抽出では、モデルが提案したもののうち、ドキュメントに一語一句そのままの形で見つからなかったものは、表示される前に、自動的に除外されます。',
    },
    uk: {
      titre: 'Як поставити запитання до PDF за допомогою асистента, крок за кроком',
      intro:
        'Асистент запускає невелику мовну модель безпосередньо на відеокарті Вашого пристрою, щоб резюмувати, ставити запитання, витягати чи перекладати уривок PDF або складати з нього картки для повторення.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Текст кожної сторінки витягується у Вашому браузері, як в інструменті витягнення тексту. Якщо замало сторінок містять текст, документ обробляється як скан, і асистент залишається недоступним.',
        },
        {
          titre: 'Оберіть і завантажте модель',
          texte:
            'Якщо Ваш браузер підтримує WebGPU, оберіть між моделлю «Стандартна» (≈ 850 МБ) і «Точніша» (≈ 2,2 ГБ, пропонується лише якщо відеокарта має достатньо памʼяті); завантаження показує свій прогрес і потім залишається в кеші браузера.',
        },
        {
          titre: 'Оберіть функцію',
          texte:
            'Пропонуються чотири вкладки: «Резюмувати», «Поставити запитання», «Дати та суми», «Перекласти».',
        },
        {
          titre: 'Для повторення оберіть «Картки для повторення»',
          texte:
            'Кнопка «Створити картки» складає з документа запитання та відповіді до них. Кожну відповідь порівнюють із текстом: ті, яких у ньому немає, позначаються «перевірити за конспектом». «Завантажити для Anki (.txt)» експортує їх, одна картка в рядку.',
        },
        {
          titre: 'Запустіть і прочитайте відповідь',
          texte:
            'Текст відповіді зʼявляється в міру створення; кнопка «Зупинити» у будь-який момент перериває поточне створення.',
        },
        {
          titre: 'За потреби видаліть модель',
          texte:
            '«Видалити модель із цього пристрою» прибирає завантажений файл із кешу браузера.',
        },
      ],
      note: 'PDF, захищений паролем, відхиляється, як і скрізь у VellumPDF. Для витягнення дат і сум будь-який елемент, запропонований моделлю, але не знайдений слово в слово в документі, автоматично відкидається перед показом.',
    },
    ko: {
      titre: '어시스턴트로 PDF를 살펴보는 방법, 단계별 안내',
      intro:
        '어시스턴트는 기기의 그래픽 카드에서 직접 소형 언어 모델을 실행하여, PDF를 요약하고, 질문에 답하고, 일부를 추출하거나 번역하고, 복습 카드를 만듭니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '각 페이지의 텍스트는 텍스트 추출 도구와 마찬가지로 브라우저에서 추출됩니다. 텍스트가 있는 페이지가 아주 적으면 문서를 스캔본으로 간주하며 어시스턴트는 사용할 수 없게 됩니다.',
        },
        {
          titre: '모델을 선택하고 내려받으세요',
          texte:
            '브라우저가 WebGPU를 지원하면 「표준」 모델(약 850 MB)과 「더 정확함」 모델(약 2.2 GB, 그래픽 카드의 메모리가 충분할 때만 제공) 중에서 선택하세요. 내려받는 동안 진행 상황이 표시되며, 이후 브라우저 캐시에 보관됩니다.',
        },
        {
          titre: '기능을 선택하세요',
          texte: '네 개의 탭이 제공됩니다: 요약, 질문하기, 날짜와 금액, 번역.',
        },
        {
          titre: '복습하려면 「복습 카드」를 선택하세요',
          texte:
            '「카드 만들기」 버튼은 문서에서 질문과 답을 뽑습니다. 각 답은 텍스트와 대조되며, 텍스트에 없는 답에는 「교재에서 확인 필요」가 표시됩니다. 「Anki용으로 내려받기(.txt)」는 카드를 한 줄에 하나씩 내보냅니다.',
        },
        {
          titre: '시작하고 답변을 읽으세요',
          texte:
            '답변의 텍스트는 생성되는 대로 표시되며, 「중지」 버튼으로 진행 중인 생성을 언제든 멈출 수 있습니다.',
        },
        {
          titre: '필요하면 모델을 삭제하세요',
          texte:
            '「이 기기에서 모델 삭제」는 내려받은 파일을 브라우저 캐시에서 제거합니다.',
        },
      ],
      note: '비밀번호로 보호된 PDF는 VellumPDF의 다른 모든 곳과 마찬가지로 거부됩니다. 날짜와 금액 추출에서는 모델이 제안했지만 문서에서 글자 그대로 찾지 못한 항목은 표시되기 전에 자동으로 제외됩니다.',
    },
    ru: {
      titre: 'Как задавать вопросы к PDF с помощью помощника, шаг за шагом',
      intro:
        'Помощник запускает небольшую языковую модель прямо на видеокарте вашего устройства, чтобы кратко пересказать, задать вопрос, извлечь или перевести фрагмент PDF либо составить из него карточки для повторения.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Текст каждой страницы извлекается в вашем браузере — так же, как в инструменте извлечения текста. Если на слишком малом числе страниц есть текст, документ считается сканом, и помощник остаётся недоступным.',
        },
        {
          titre: 'Выберите и загрузите модель',
          texte:
            'Если ваш браузер поддерживает WebGPU, выберите между моделью «Стандартная» (≈ 850 МБ) и «Более точная» (≈ 2,2 ГБ, предлагается только если у видеокарты достаточно памяти); загрузка показывает ход выполнения и затем остаётся в кэше браузера.',
        },
        {
          titre: 'Выберите функцию',
          texte:
            'Предлагаются четыре вкладки: «Краткое содержание», «Задать вопрос», «Даты и суммы», «Перевести».',
        },
        {
          titre: 'Для повторения выберите «Карточки для повторения»',
          texte:
            'Кнопка «Создать карточки» берёт из документа вопросы и ответы. Каждый ответ сверяется с текстом: те, которых в нём нет, помечаются «проверьте по конспекту». «Скачать для Anki (.txt)» экспортирует их по одной карточке на строку.',
        },
        {
          titre: 'Запустите и прочтите ответ',
          texte:
            'Текст ответа показывается по мере создания; кнопка «Остановить» в любой момент прерывает текущее создание.',
        },
        {
          titre: 'При необходимости удалите модель',
          texte:
            '«Удалить модель с этого устройства» убирает загруженный файл из кэша браузера.',
        },
      ],
      note: 'PDF, защищённый паролем, отклоняется, как и везде в VellumPDF. При извлечении дат и сумм любой элемент, предложенный моделью, но не найденный в документе слово в слово, автоматически отбрасывается до показа.',
    },
    zh: {
      titre: '如何用助手向 PDF 提问，一步一步来',
      intro:
        '助手会直接在您设备的显卡上，运行一个小型语言模型，用来总结、提问、提取或翻译 PDF 中的一段文字，或者从中生成复习卡片。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '每一页的文字都在您的浏览器中提取，与文字提取工具相同。如果包含文字的页面太少，文档就会被当作扫描件处理，助手也就无法使用。',
        },
        {
          titre: '选择并下载一个模型',
          texte:
            '如果您的浏览器支持 WebGPU，请在“标准”模型（约 850 MB）和“更精确”模型（约 2.2 GB，仅在显卡内存足够时才提供）之间选择；下载会显示进度，之后保留在浏览器的缓存中。',
        },
        {
          titre: '选择一项功能',
          texte:
            '提供四个标签页：总结、提问、日期和金额、翻译。',
        },
        {
          titre: '要复习，请选择“复习卡片”',
          texte:
            '“制作卡片”按钮会从文档中提取问题及其答案。每个答案都会与文字进行比对：文中没有出现的，会被标为“请对照教材核实”。“下载为 Anki 文件（.txt）”会把它们导出，每行一张卡片。',
        },
        {
          titre: '开始，并查看回答',
          texte:
            '回答的文字会在生成的同时逐步显示；“停止”按钮可以随时中断正在进行的生成。',
        },
        {
          titre: '如有需要，删除模型',
          texte:
            '“从此设备上删除模型”会把已下载的文件从浏览器的缓存中移除。',
        },
      ],
      note: '受密码保护的 PDF 会被拒绝，这在 VellumPDF 的任何地方都一样。对于日期和金额的提取，凡是模型提出、但在文档中无法逐字找到的内容，在显示之前都会被自动舍弃。',
    },
    pl: {
      titre: 'Jak skonsultować plik PDF z asystentem, krok po kroku',
      intro:
        'Asystent uruchamia mały model językowy bezpośrednio na karcie graficznej Twojego urządzenia, aby podsumować, odpowiadać na pytania, wyodrębniać lub tłumaczyć fragment pliku PDF, albo tworzyć z niego fiszki do nauki.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Tekst każdej strony jest wyodrębniany w Twojej przeglądarce, tak jak w narzędziu do wyodrębniania tekstu. Jeśli bardzo mało stron ma tekst, dokument jest traktowany jako skan, a asystent staje się niedostępny.',
        },
        {
          titre: 'Wybierz i pobierz model',
          texte:
            'Jeśli Twoja przeglądarka oferuje WebGPU, wybierz między modelem „Standardowy” (≈ 850 MB) a „Dokładniejszy” (≈ 2,2 GB, oferowanym tylko jeśli karta graficzna ma wystarczającą pamięć); pobieranie pokazuje postęp, a następnie zostaje w pamięci podręcznej przeglądarki.',
        },
        {
          titre: 'Wybierz funkcję',
          texte: 'Dostępne są cztery zakładki: Podsumuj, Zadaj pytanie, Daty i kwoty, Przetłumacz.',
        },
        {
          titre: 'Aby powtórzyć materiał, wybierz „Fiszki do nauki”',
          texte:
            'Przycisk „Utwórz fiszki” tworzy z dokumentu pytania i odpowiedzi. Każda odpowiedź jest porównywana z tekstem: te, których w nim nie ma, są oznaczone „do sprawdzenia w materiale”. „Pobierz dla Anki (.txt)” eksportuje je, jedna fiszka na wiersz.',
        },
        {
          titre: 'Rozpocznij i przeczytaj odpowiedź',
          texte:
            'Tekst odpowiedzi wyświetla się w miarę generowania; przycisk „Zatrzymaj” przerywa trwające generowanie w dowolnym momencie.',
        },
        {
          titre: 'W razie potrzeby usuń model',
          texte:
            '„Usuń model z tego urządzenia” usuwa pobrany plik z pamięci podręcznej przeglądarki.',
        },
      ],
      note: 'Plik PDF zabezpieczony hasłem jest odrzucany, tak jak wszędzie w VellumPDF. Przy wyodrębnianiu dat i kwot każdy element zaproponowany przez model, ale nieznaleziony dosłownie w dokumencie, jest automatycznie odrzucany przed wyświetleniem.',
    },
    tr: {
      titre: 'Asistan ile bir PDF nasıl sorgulanır, adım adım',
      intro:
        'Asistan, cihazınızın grafik kartında doğrudan çalışan küçük bir dil modelidir; bir PDF’in bir bölümünü özetlemek, hakkında soru sormak, ondan bilgi çıkarmak ya da çevirmek, veya ondan çalışma kartları üretmek için kullanılır.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte:
            'Metin çıkarma aracında olduğu gibi, her sayfanın metni tarayıcınızda çıkarılır. Çok az sayfada metin varsa belge tarama olarak kabul edilir ve asistan kullanılamaz duruma geçer.',
        },
        {
          titre: 'Bir model seçin ve indirin',
          texte:
            'Tarayıcınız WebGPU sunuyorsa «Standart» modeli (≈ 850 MB) ile «Daha hassas» modeli (≈ 2,2 GB, yalnızca grafik kartında yeterli bellek varsa sunulur) arasında seçim yapın; indirme işlemi ilerlemesini gösterir ve ardından tarayıcı önbelleğinde kalır.',
        },
        {
          titre: 'Bir işlev seçin',
          texte: 'Dört sekme sunulur: Özetle, Soru sor, Tarihler ve tutarlar, Çevir.',
        },
        {
          titre: 'Çalışmak için «Çalışma kartları»nı seçin',
          texte:
            '«Kartları oluştur» düğmesi belgeden soruları ve yanıtlarını çıkarır. Her yanıt metinle karşılaştırılır: metinde bulunmayanlar «derste kontrol edilmeli» olarak işaretlenir. «Anki için indir (.txt)» bunları, her satırda bir kart olacak şekilde dışa aktarır.',
        },
        {
          titre: 'Başlatın ve yanıtı okuyun',
          texte:
            'Yanıt metni, üretildikçe ekranda görüntülenir; bir «Durdur» düğmesi devam eden üretimi istediğiniz anda keser.',
        },
        {
          titre: 'Gerekirse modeli silin',
          texte:
            '«Modeli bu cihazdan sil» seçeneği, indirilen dosyayı tarayıcı önbelleğinden kaldırır.',
        },
      ],
      note: 'VellumPDF’in her yerinde olduğu gibi, parola korumalı bir PDF reddedilir. Tarihler ve tutarların çıkarılmasında, model tarafından önerilen ancak belgede kelimesi kelimesine bulunamayan her öğe, görüntülenmeden önce otomatik olarak elenir.',
    },
    id: {
      titre: 'Cara bertanya kepada PDF dengan asisten, langkah demi langkah',
      intro:
        'Asisten menjalankan model bahasa kecil langsung pada kartu grafis perangkat Anda, untuk meringkas, menjawab pertanyaan, mengekstrak, atau menerjemahkan bagian dari PDF, atau membuat kartu belajar darinya.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Teks setiap halaman diekstrak di peramban Anda, seperti pada alat ekstraksi teks. Jika terlalu sedikit halaman yang mengandung teks, dokumen diperlakukan sebagai hasil pindai dan asisten tetap tidak tersedia.',
        },
        {
          titre: 'Pilih dan unduh sebuah model',
          texte:
            'Jika peramban Anda mendukung WebGPU, pilih antara model «Standar» (≈ 850 MB) dan «Lebih akurat» (≈ 2,2 GB, hanya ditawarkan jika kartu grafis memiliki cukup memori); unduhan menampilkan kemajuannya dan kemudian tetap berada dalam tembolok peramban.',
        },
        {
          titre: 'Pilih sebuah fungsi',
          texte:
            'Empat tab ditawarkan: Ringkas, Ajukan pertanyaan, Tanggal dan jumlah, Terjemahkan.',
        },
        {
          titre: 'Untuk belajar, pilih «Kartu belajar»',
          texte:
            'Tombol «Buat kartu» mengambil pertanyaan dan jawabannya dari dokumen. Setiap jawaban dibandingkan dengan teksnya: yang tidak ditemukan ditandai «perlu diperiksa dalam materi». «Unduh untuk Anki (.txt)» mengekspornya, satu kartu per baris.',
        },
        {
          titre: 'Mulai dan baca jawabannya',
          texte:
            'Teks jawaban ditampilkan seiring dihasilkan; tombol «Hentikan» menghentikan proses pembuatan kapan pun.',
        },
        {
          titre: 'Hapus model jika perlu',
          texte:
            '«Hapus model dari perangkat ini» menghapus berkas yang diunduh dari tembolok peramban.',
        },
      ],
      note:
        'PDF yang dilindungi kata sandi ditolak, seperti di semua tempat lain di VellumPDF. Untuk ekstraksi tanggal dan jumlah, setiap elemen yang diusulkan model tetapi tidak ditemukan kata demi kata dalam dokumen secara otomatis disingkirkan sebelum ditampilkan.',
    },
    nl: {
      titre: 'Hoe u een PDF raadpleegt met de assistent, stap voor stap',
      intro:
        'De assistent voert een klein taalmodel rechtstreeks uit op de grafische kaart van uw apparaat, om een fragment van een PDF samen te vatten, vragen erover te beantwoorden, gegevens te extraheren of te vertalen, of er studiefiches uit te halen.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'De tekst van elke pagina wordt in uw browser geëxtraheerd, zoals bij de teksttool. Bevatten maar heel weinig pagina’s tekst, dan wordt het document als een scan behandeld en is de assistent niet beschikbaar.',
        },
        {
          titre: 'Kies en download een model',
          texte:
            'Biedt uw browser WebGPU aan, kies dan tussen het model «Standaard» (± 850 MB) en «Nauwkeuriger» (± 2,2 GB, alleen aangeboden als de grafische kaart genoeg geheugen heeft); de download toont de voortgang en blijft daarna in de cache van de browser.',
        },
        {
          titre: 'Kies een functie',
          texte:
            'Er zijn vier tabbladen: Samenvatten, Een vraag stellen, Datums en bedragen, Vertalen.',
        },
        {
          titre: 'Kies voor herhalen «Studiefiches»',
          texte:
            'De knop «Fiches maken» haalt vragen en antwoorden uit het document. Elk antwoord wordt vergeleken met de tekst: antwoorden die er niet in voorkomen, worden gemarkeerd als «te verifiëren in de cursus». «Downloaden voor Anki (.txt)» exporteert ze, één fiche per regel.',
        },
        {
          titre: 'Start en lees het antwoord',
          texte:
            'De tekst van het antwoord wordt getoond terwijl deze wordt gegenereerd; een knop «Stoppen» onderbreekt de lopende generatie op elk moment.',
        },
        {
          titre: 'Verwijder het model, indien nodig',
          texte:
            '«Het model op dit apparaat verwijderen» haalt het gedownloade bestand uit de cache van de browser.',
        },
      ],
      note:
        'Een met wachtwoord beveiligde PDF wordt geweigerd, zoals overal elders in VellumPDF. Bij het extraheren van datums en bedragen wordt elk element dat het model voorstelt maar niet woordelijk in het document wordt teruggevonden, automatisch verworpen voordat het wordt getoond.',
    },
    vi: {
      titre: 'Cách hỏi đáp với một PDF bằng trợ lý, từng bước',
      intro:
        'Trợ lý chạy một mô hình ngôn ngữ nhỏ trực tiếp trên card đồ họa của thiết bị bạn, để tóm tắt, hỏi đáp, trích xuất hoặc dịch một đoạn của PDF, hoặc để rút ra từ đó các thẻ ôn tập.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte:
            'Văn bản của mỗi trang được trích xuất ngay trong trình duyệt của bạn, giống như với công cụ trích xuất văn bản. Nếu quá ít trang có văn bản, tài liệu được coi là một bản scan và trợ lý sẽ không khả dụng.',
        },
        {
          titre: 'Chọn và tải xuống một mô hình',
          texte:
            'Nếu trình duyệt của bạn hỗ trợ WebGPU, hãy chọn giữa mô hình “Tiêu chuẩn” (≈ 850 MB) và “Chính xác hơn” (≈ 2,2 GB, chỉ được đề xuất nếu card đồ họa có đủ bộ nhớ); quá trình tải xuống hiển thị tiến trình và sau đó được giữ trong bộ nhớ đệm của trình duyệt.',
        },
        {
          titre: 'Chọn một chức năng',
          texte: 'Bốn thẻ được cung cấp: Tóm tắt, Đặt câu hỏi, Ngày tháng và số tiền, Dịch.',
        },
        {
          titre: 'Để ôn tập, chọn “Thẻ ôn tập”',
          texte:
            'Nút “Tạo thẻ” rút ra từ tài liệu các câu hỏi và câu trả lời của chúng. Mỗi câu trả lời được đối chiếu với văn bản: những câu không có trong đó được đánh dấu “cần kiểm tra lại trong bài học”. “Tải xuống cho Anki (.txt)” xuất chúng ra, mỗi thẻ một dòng.',
        },
        {
          titre: 'Chạy và đọc câu trả lời',
          texte:
            'Văn bản của câu trả lời hiện dần ra khi được tạo; nút “Dừng” ngắt quá trình tạo đang diễn ra bất cứ lúc nào.',
        },
        {
          titre: 'Xóa mô hình nếu cần',
          texte: '“Xóa mô hình khỏi thiết bị này” gỡ tệp đã tải xuống khỏi bộ nhớ đệm của trình duyệt.',
        },
      ],
      note: 'Một PDF được bảo vệ bằng mật khẩu bị từ chối, như ở mọi nơi khác trong VellumPDF. Đối với việc trích xuất ngày tháng và số tiền, mọi kết quả do mô hình đề xuất nhưng không tìm thấy nguyên văn trong tài liệu đều tự động bị loại bỏ trước khi hiển thị.',
    },
  },

  'modifier-texte': {
    fr: {
      titre: 'Comment modifier le texte d’un PDF, étape par étape',
      intro:
        'Chaque passage cliqué devient un champ modifiable directement sur la page ; l’ancien texte est retiré du fichier, pas seulement recouvert.',
      steps: [
        {
          titre: 'Déposez le PDF à modifier',
          texte:
            'Glissez le fichier dans la zone de dépôt ou cliquez pour le choisir. Si aucun texte n’est détectable sur aucune page, un message oriente vers l’outil OCR.',
        },
        {
          titre: 'Naviguez jusqu’à la bonne page',
          texte:
            'Les flèches gauche et droite font défiler les pages ; l’indicateur « Page x / y » montre la position courante. Changer de page valide automatiquement la modification en cours.',
        },
        {
          titre: 'Cliquez sur le passage à corriger',
          texte:
            'Le fragment cliqué devient un champ de saisie. Retapez le texte, puis validez avec Entrée, en cliquant sur la coche, ou en cliquant ailleurs ; Échap annule la modification en cours sans la garder.',
        },
        {
          titre: 'Vérifiez la liste des modifications en attente',
          texte:
            'Chaque modification affiche l’ancien texte barré et le nouveau ; une croix retire une ligne, « Tout annuler » vide la liste entière.',
        },
        {
          titre: 'Cliquez sur « Appliquer et télécharger »',
          texte:
            'Le bouton reste désactivé tant qu’aucune modification n’est en attente ; une fois cliqué, le fichier corrigé se télécharge.',
        },
      ],
      note: 'Un PDF protégé par mot de passe est refusé dès le dépôt, avec un message dédié qui empêche toute édition.',
    },
    de: {
      titre: 'PDF-Text ändern: Schritt für Schritt',
      intro:
        'Jede angeklickte Textstelle wird direkt auf der Seite bearbeitbar; der alte Text wird aus der Datei entfernt, nicht nur überdeckt.',
      steps: [
        {
          titre: 'Legen Sie das zu ändernde PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie auszuwählen. Wird auf keiner Seite Text erkannt, verweist eine Meldung auf das OCR-Werkzeug.',
        },
        {
          titre: 'Blättern Sie zur richtigen Seite',
          texte:
            'Die Pfeile links und rechts blättern durch die Seiten; die Anzeige «Seite x / y» zeigt die aktuelle Position. Beim Seitenwechsel wird eine laufende Änderung automatisch übernommen.',
        },
        {
          titre: 'Klicken Sie auf die zu korrigierende Textstelle',
          texte:
            'Das angeklickte Element wird zum Eingabefeld. Tippen Sie den neuen Text ein und bestätigen Sie mit Enter, per Klick auf das Häkchen, oder durch einen Klick daneben; Esc verwirft die laufende Änderung, ohne sie zu übernehmen.',
        },
        {
          titre: 'Prüfen Sie die Liste der ausstehenden Änderungen',
          texte:
            'Jede Änderung zeigt den durchgestrichenen alten Text und den neuen; ein Kreuz entfernt eine Zeile, «Alle verwerfen» leert die ganze Liste.',
        },
        {
          titre: 'Klicken Sie auf «Anwenden und herunterladen»',
          texte:
            'Die Schaltfläche bleibt deaktiviert, solange keine Änderung aussteht; nach dem Klick wird die korrigierte Datei heruntergeladen.',
        },
      ],
      note: 'Ein passwortgeschütztes PDF wird bereits beim Ablegen mit einer eigenen Meldung abgelehnt, die jede Bearbeitung verhindert.',
    },
    it: {
      titre: 'Come modificare il testo di un PDF, passo dopo passo',
      intro:
        'Ogni passaggio cliccato diventa un campo modificabile direttamente sulla pagina; il vecchio testo viene tolto dal file, non semplicemente coperto.',
      steps: [
        {
          titre: 'Depositi il PDF da modificare',
          texte:
            'Trascini il file nell’area di deposito o clicchi per sceglierlo. Se non viene rilevato testo su nessuna pagina, un messaggio La indirizza verso lo strumento OCR.',
        },
        {
          titre: 'Scorra fino alla pagina giusta',
          texte:
            'Le frecce a sinistra e a destra scorrono le pagine; l’indicatore «Pagina x / y» mostra la posizione corrente. Cambiare pagina conferma automaticamente la modifica in corso.',
        },
        {
          titre: 'Clicchi sul passaggio da correggere',
          texte:
            'Il frammento cliccato diventa un campo di digitazione. Riscriva il testo, poi confermi con Invio, cliccando sul segno di spunta, o cliccando altrove; Esc annulla la modifica in corso senza conservarla.',
        },
        {
          titre: 'Verifichi l’elenco delle modifiche in sospeso',
          texte:
            'Ogni modifica mostra il vecchio testo barrato e il nuovo; una crocetta toglie una riga, «Annullare tutto» svuota l’intero elenco.',
        },
        {
          titre: 'Clicchi su «Applicare e scaricare»',
          texte:
            'Il pulsante resta disattivato finché nessuna modifica è in sospeso; una volta cliccato, il file corretto viene scaricato.',
        },
      ],
      note: 'Un PDF protetto da password viene rifiutato già al momento del deposito, con un messaggio dedicato che impedisce qualsiasi modifica.',
    },
    en: {
      titre: 'How to edit text in a PDF, step by step',
      intro:
        'Every passage you click becomes an editable field right on the page; the old text is removed from the file, not just covered up.',
      steps: [
        {
          titre: 'Drop in the PDF you want to edit',
          texte:
            'Drag the file onto the drop area or click to choose it. If no text is detected on any page, a message points you to the OCR tool.',
        },
        {
          titre: 'Navigate to the right page',
          texte:
            'The left and right arrows move through the pages; the “Page x / y” indicator shows the current position. Changing pages automatically confirms an edit in progress.',
        },
        {
          titre: 'Click the passage you want to fix',
          texte:
            'The clicked fragment turns into an input field. Retype the text, then confirm with Enter, by clicking the checkmark, or by clicking elsewhere; Escape cancels the edit in progress without keeping it.',
        },
        {
          titre: 'Check the list of pending edits',
          texte:
            'Each edit shows the struck-through old text and the new one; a cross removes one line, “Cancel all” clears the whole list.',
        },
        {
          titre: 'Click “Apply and download”',
          texte:
            'The button stays disabled until at least one edit is pending; once clicked, the corrected file downloads.',
        },
      ],
      note: 'A password-protected PDF is refused right at the drop step, with a dedicated message that blocks any editing.',
    },
    es: {
      titre: 'Cómo modificar el texto de un PDF, paso a paso',
      intro:
        'Cada pasaje en el que hace clic se convierte en un campo editable directamente en la página; el texto antiguo se elimina del archivo, no solo se cubre.',
      steps: [
        {
          titre: 'Suba el PDF que desea modificar',
          texte:
            'Arrastre el archivo a la zona de depósito o haga clic para elegirlo. Si no se detecta texto en ninguna página, un mensaje le orienta hacia la herramienta de OCR.',
        },
        {
          titre: 'Navegue hasta la página correcta',
          texte:
            'Las flechas izquierda y derecha recorren las páginas; el indicador «Página x / y» muestra la posición actual. Cambiar de página confirma automáticamente la modificación en curso.',
        },
        {
          titre: 'Haga clic en el pasaje que desea corregir',
          texte:
            'El fragmento en el que hace clic se convierte en un campo de escritura. Vuelva a escribir el texto y confirme con Entrar, haciendo clic en la marca de verificación, o haciendo clic en otro lugar; Escape anula la modificación en curso sin conservarla.',
        },
        {
          titre: 'Verifique la lista de modificaciones pendientes',
          texte:
            'Cada modificación muestra el texto antiguo tachado y el nuevo; una cruz retira una línea, «Cancelar todo» vacía toda la lista.',
        },
        {
          titre: 'Haga clic en «Aplicar y descargar»',
          texte:
            'El botón permanece desactivado mientras no haya ninguna modificación pendiente; una vez presionado, el archivo corregido se descarga.',
        },
      ],
      note: 'Un PDF protegido con contraseña se rechaza desde el momento del depósito, con un mensaje dedicado que impide cualquier edición.',
    },
    pt: {
      titre: 'Como alterar o texto de um PDF, passo a passo',
      intro:
        'Cada trecho em que você clica vira um campo editável diretamente na página; o texto antigo é removido do arquivo, não apenas coberto.',
      steps: [
        {
          titre: 'Envie o PDF que deseja alterar',
          texte:
            'Arraste o arquivo para a zona de depósito ou clique para escolhê-lo. Se nenhum texto for detectado em nenhuma página, uma mensagem orienta você para a ferramenta de OCR.',
        },
        {
          titre: 'Navegue até a página certa',
          texte:
            'As setas para a esquerda e para a direita percorrem as páginas; o indicador «Página x / y» mostra a posição atual. Mudar de página confirma automaticamente a alteração em curso.',
        },
        {
          titre: 'Clique no trecho que deseja corrigir',
          texte:
            'O fragmento em que você clica vira um campo de escrita. Digite de novo o texto e confirme com Enter, clicando na marca de confirmação ou clicando em outro lugar; Esc cancela a alteração em curso sem mantê-la.',
        },
        {
          titre: 'Confira a lista de alterações pendentes',
          texte:
            'Cada alteração mostra o texto antigo riscado e o novo; um X retira uma linha, «Cancelar tudo» esvazia a lista inteira.',
        },
        {
          titre: 'Clique em «Aplicar e baixar»',
          texte:
            'O botão continua desativado enquanto não houver nenhuma alteração pendente; depois de clicado, o arquivo corrigido é baixado.',
        },
      ],
      note: 'Um PDF protegido por senha é recusado já no depósito, com uma mensagem própria que impede qualquer edição.',
    },
    hi: {
      titre: 'PDF का टेक्स्ट कैसे बदलें, चरण-दर-चरण',
      intro:
        'क्लिक किया गया हर अंश पृष्ठ पर सीधे संपादित करने योग्य फ़ील्ड बन जाता है; पुराना टेक्स्ट फ़ाइल से हटा दिया जाता है, सिर्फ़ ढका नहीं जाता।',
      steps: [
        {
          titre: 'बदलने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें या उसे चुनने के लिए क्लिक करें। अगर किसी भी पृष्ठ पर कोई टेक्स्ट नहीं मिलता, तो एक संदेश OCR टूल की ओर भेजता है।',
        },
        {
          titre: 'सही पृष्ठ तक जाएँ',
          texte:
            'बाएँ और दाएँ तीर पृष्ठ पलटते हैं; “पृष्ठ x / y” सूचक मौजूदा स्थिति दिखाता है। पृष्ठ बदलने से चल रहा बदलाव अपने आप पक्का हो जाता है।',
        },
        {
          titre: 'जिस अंश को सुधारना है उस पर क्लिक करें',
          texte:
            'क्लिक किया गया टुकड़ा लिखने वाला फ़ील्ड बन जाता है। टेक्स्ट फिर से लिखें, फिर Enter से, सही के निशान पर क्लिक करके, या कहीं और क्लिक करके पक्का करें; Esc चल रहे बदलाव को रखे बिना रद्द कर देता है।',
        },
        {
          titre: 'प्रतीक्षा में पड़े बदलावों की सूची जाँचें',
          texte:
            'हर बदलाव पुराना टेक्स्ट कटा हुआ और नया टेक्स्ट दिखाता है; क्रॉस एक पंक्ति हटाता है, “सब रद्द करें” पूरी सूची खाली कर देता है।',
        },
        {
          titre: '“लागू करें और डाउनलोड करें” पर क्लिक करें',
          texte:
            'जब तक कोई बदलाव प्रतीक्षा में न हो, बटन निष्क्रिय रहता है; क्लिक के बाद सुधारी हुई फ़ाइल डाउनलोड होती है।',
        },
      ],
      note: 'पासवर्ड से सुरक्षित PDF को जमा करते ही एक अलग संदेश के साथ अस्वीकार कर दिया जाता है, जो हर संपादन को रोक देता है।',
    },
    ar: {
      titre: 'كيف تعدّل نص ملف PDF، خطوة بخطوة',
      intro:
        'يصبح كل مقطع تنقر عليه حقلًا قابلًا للتعديل مباشرة على الصفحة؛ ويُزال النص القديم من الملف، ولا يُغطّى فحسب.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تعديله',
          texte:
            'اسحب الملف إلى منطقة الإفلات أو انقر لاختياره. وإذا لم يُرصد أي نص في أي صفحة، وجّهتك رسالة إلى أداة OCR.',
        },
        {
          titre: 'تنقّل إلى الصفحة المطلوبة',
          texte:
            'يقلّب السهمان الأيسر والأيمن الصفحات؛ ويبيّن المؤشر «الصفحة x / y» الموضع الحالي. ويؤكد تغيير الصفحة التعديل الجاري تلقائيًا.',
        },
        {
          titre: 'انقر على المقطع المراد تصحيحه',
          texte:
            'يصبح المقطع الذي نقرت عليه حقل إدخال. أعد كتابة النص، ثم أكّده بالضغط على Enter، أو بالنقر على علامة الصح، أو بالنقر في مكان آخر؛ ويلغي Esc التعديل الجاري دون الاحتفاظ به.',
        },
        {
          titre: 'تحقق من قائمة التعديلات قيد الانتظار',
          texte:
            'يعرض كل تعديل النص القديم مشطوبًا والنص الجديد؛ وتزيل علامة × سطرًا، ويفرغ «إلغاء الكل» القائمة بأكملها.',
        },
        {
          titre: 'انقر على «تطبيق وتنزيل»',
          texte:
            'يبقى الزر معطّلًا ما دام لا يوجد تعديل قيد الانتظار؛ وبمجرد النقر عليه، يُنزَّل الملف المصحَّح.',
        },
      ],
      note: 'يُرفض ملف PDF المحمي بكلمة مرور منذ الإفلات، برسالة مخصصة تمنع أي تحرير.',
    },
    th: {
      titre: 'วิธีแก้ไขข้อความใน PDF ทีละขั้นตอน',
      intro:
        'ทุกข้อความที่คลิกจะกลายเป็นช่องที่แก้ไขได้โดยตรงบนหน้า ข้อความเดิมถูกนำออกจากไฟล์ ไม่ใช่เพียงถูกปิดทับ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการแก้ไข',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก หากตรวจไม่พบข้อความในหน้าใดเลย จะมีข้อความแนะนำไปยังเครื่องมือ OCR',
        },
        {
          titre: 'ไปที่หน้าที่ถูกต้อง',
          texte:
            'ลูกศรซ้ายและขวาเลื่อนดูหน้า ตัวบอก “หน้า x / y” แสดงตำแหน่งปัจจุบัน การเปลี่ยนหน้าจะยืนยันการแก้ไขที่กำลังทำอยู่โดยอัตโนมัติ',
        },
        {
          titre: 'คลิกที่ข้อความที่ต้องการแก้',
          texte:
            'ส่วนข้อความที่คลิกจะกลายเป็นช่องป้อนข้อมูล พิมพ์ข้อความใหม่ แล้วยืนยันด้วย Enter คลิกเครื่องหมายถูก หรือคลิกที่อื่น กด Esc เพื่อยกเลิกการแก้ไขที่กำลังทำอยู่โดยไม่เก็บไว้',
        },
        {
          titre: 'ตรวจสอบรายการแก้ไขที่รอดำเนินการ',
          texte:
            'การแก้ไขแต่ละรายการแสดงข้อความเดิมที่ขีดฆ่าและข้อความใหม่ กากบาทนำหนึ่งบรรทัดออก “ยกเลิกทั้งหมด” ล้างทั้งรายการ',
        },
        {
          titre: 'คลิก “ใช้และดาวน์โหลด”',
          texte:
            'ปุ่มจะกดไม่ได้ตราบที่ไม่มีการแก้ไขที่รอดำเนินการ เมื่อคลิกแล้ว ไฟล์ที่แก้ไขจะถูกดาวน์โหลด',
        },
      ],
      note: 'PDF ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธทันทีที่วาง พร้อมข้อความเฉพาะที่ห้ามการแก้ไข',
    },
    ja: {
      titre: 'PDFのテキストを変更する手順',
      intro:
        'クリックした各箇所が、ページ上で直接編集できる欄になります。古いテキストは、覆われるだけでなく、ファイルから取り除かれます。',
      steps: [
        {
          titre: '変更したいPDFを送る',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。どのページからもテキストが検出されなければ、メッセージが、OCRツールへ案内します。',
        },
        {
          titre: '目的のページに移動する',
          texte:
            '左右の矢印でページをたどります。「x / yページ」の表示が、現在の位置を示します。ページを移動すると、進行中の変更は自動で確定されます。',
        },
        {
          titre: '直したい箇所をクリックする',
          texte:
            'クリックした断片が、書き込める欄になります。テキストを入力し直し、Enterキー、確定のマークのクリック、またはほかの場所のクリックで確定します。Escキーを押すと、進行中の変更が、反映されずに取り消されます。',
        },
        {
          titre: '保留中の変更の一覧を確認する',
          texte:
            '各変更では、古いテキストに取り消し線が付き、新しいテキストが並んで表示されます。×印で1行を外し、「すべて取り消す」で一覧全体を空にします。',
        },
        {
          titre: '「適用してダウンロード」をクリックする',
          texte:
            '保留中の変更が1つもない間、ボタンは無効のままです。クリックすると、修正したファイルがダウンロードされます。',
        },
      ],
      note: 'パスワードで保護されたPDFは、ドロップした時点で、専用のメッセージとともに拒否され、編集はできません。',
    },
    uk: {
      titre: 'Як змінити текст PDF, крок за кроком',
      intro:
        'Кожен фрагмент, на який натиснули, стає полем, придатним для редагування безпосередньо на сторінці; старий текст прибирається з файлу, а не просто закривається.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба змінити',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Якщо на жодній сторінці не вдається виявити текст, повідомлення спрямовує до інструмента OCR.',
        },
        {
          titre: 'Перейдіть до потрібної сторінки',
          texte:
            'Стрілки ліворуч і праворуч гортають сторінки; індикатор «Сторінка x / y» показує поточне положення. Зміна сторінки автоматично підтверджує поточну зміну.',
        },
        {
          titre: 'Натисніть на фрагмент, який треба виправити',
          texte:
            'Фрагмент, на який натиснули, стає полем введення. Введіть текст заново, а потім підтвердіть клавішею Enter, натисканням на галочку чи натисканням деінде; Esc скасовує поточну зміну, не зберігаючи її.',
        },
        {
          titre: 'Перевірте список змін, що очікують',
          texte:
            'Кожна зміна показує старий текст закресленим і новий; хрестик прибирає рядок, «Скасувати все» очищає весь список.',
        },
        {
          titre: 'Натисніть «Застосувати й завантажити»',
          texte:
            'Кнопка залишається неактивною, доки жодна зміна не очікує; після натискання виправлений файл завантажується.',
        },
      ],
      note: 'PDF, захищений паролем, відхиляється одразу після перетягування, з окремим повідомленням, що унеможливлює будь-яке редагування.',
    },
    ko: {
      titre: 'PDF의 텍스트를 수정하는 방법, 단계별 안내',
      intro:
        '클릭한 각 문구가 페이지에서 바로 편집할 수 있는 입력란이 되며, 이전 텍스트는 덮이는 것이 아니라 파일에서 제거됩니다.',
      steps: [
        {
          titre: '수정할 PDF를 올리세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요. 어떤 페이지에서도 텍스트가 감지되지 않으면 메시지가 OCR 도구로 안내합니다.',
        },
        {
          titre: '해당 페이지로 이동하세요',
          texte:
            '왼쪽과 오른쪽 화살표로 페이지를 넘기며, 「x / y페이지」 표시가 현재 위치를 알려 줍니다. 페이지를 바꾸면 진행 중인 수정이 자동으로 확정됩니다.',
        },
        {
          titre: '고치려는 문구를 클릭하세요',
          texte:
            '클릭한 조각이 입력란이 됩니다. 텍스트를 다시 입력한 다음 Enter 키, 확정 표시 클릭, 또는 다른 곳 클릭으로 확정하세요. Esc 키는 진행 중인 수정을 유지하지 않고 취소합니다.',
        },
        {
          titre: '대기 중인 수정 목록을 확인하세요',
          texte:
            '각 수정에는 이전 텍스트가 취소선으로, 새 텍스트가 함께 표시됩니다. X 버튼은 한 줄을 제거하고 「모두 취소」는 목록 전체를 비웁니다.',
        },
        {
          titre: '「적용하고 내려받기」를 클릭하세요',
          texte:
            '대기 중인 수정이 없으면 버튼은 비활성화된 채로 남습니다. 클릭하면 수정된 파일이 내려받아집니다.',
        },
      ],
      note: '비밀번호로 보호된 PDF는 올리는 즉시 전용 메시지와 함께 거부되며, 어떤 편집도 할 수 없습니다.',
    },
    ru: {
      titre: 'Как изменить текст в PDF, шаг за шагом',
      intro:
        'Каждый фрагмент, на который вы нажали, становится полем, которое можно изменить прямо на странице; прежний текст удаляется из файла, а не просто закрывается.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно изменить',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Если ни на одной странице текст обнаружить не удалось, сообщение направит к инструменту OCR.',
        },
        {
          titre: 'Перейдите к нужной странице',
          texte:
            'Стрелки влево и вправо листают страницы; индикатор «Страница x / y» показывает текущее положение. Смена страницы автоматически подтверждает текущее изменение.',
        },
        {
          titre: 'Нажмите на фрагмент, который нужно исправить',
          texte:
            'Выбранный фрагмент становится полем ввода. Введите текст заново, затем подтвердите клавишей Enter, нажав на галочку или щёлкнув в другом месте; Esc отменяет текущее изменение, не сохраняя его.',
        },
        {
          titre: 'Проверьте список ожидающих изменений',
          texte:
            'Каждое изменение показывает прежний текст зачёркнутым и новый; крестик убирает строку, «Отменить все» очищает весь список.',
        },
        {
          titre: 'Нажмите «Применить и скачать»',
          texte:
            'Кнопка остаётся неактивной, пока нет ожидающих изменений; после нажатия исправленный файл скачивается.',
        },
      ],
      note: 'PDF, защищённый паролем, отклоняется сразу при загрузке с отдельным сообщением, которое не позволяет редактировать.',
    },
    zh: {
      titre: '如何修改 PDF 中的文字，一步一步来',
      intro:
        '您点击的每一段文字，都会在页面上直接变成可以修改的字段；旧文字会从文件中被移除，而不是仅仅被盖住。',
      steps: [
        {
          titre: '放入要修改的 PDF',
          texte:
            '把文件拖入放置区，或点击选择它。如果在任何一页上都检测不到文字，会有一条消息引导您去使用 OCR 工具。',
        },
        {
          titre: '翻到正确的页面',
          texte:
            '左右箭头可以翻页；“第 x / y 页”的指示器显示当前的位置。切换页面时，会自动确认正在进行的修改。',
        },
        {
          titre: '点击需要更正的文字',
          texte:
            '被点击的片段会变成一个输入框。重新输入文字，然后按回车键、点击对勾，或者点击别处来确认；按 Esc 键会取消正在进行的修改，而不保留它。',
        },
        {
          titre: '检查待应用的修改清单',
          texte:
            '每一处修改都会显示带删除线的旧文字和新文字；点击叉号会移除一行，“全部取消”会清空整个清单。',
        },
        {
          titre: '点击“应用并下载”',
          texte:
            '只要没有待应用的修改，按钮就保持禁用；点击之后，更正后的文件会被下载。',
        },
      ],
      note: '受密码保护的 PDF，一放入就会被拒绝，并给出专门的提示，使任何编辑都无法进行。',
    },
    pl: {
      titre: 'Jak zmienić tekst w pliku PDF, krok po kroku',
      intro:
        'Każdy fragment, w który klikniesz, staje się edytowalnym polem bezpośrednio na stronie; stary tekst jest usuwany z pliku, a nie tylko zakrywany.',
      steps: [
        {
          titre: 'Wyślij plik PDF, który chcesz zmienić',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać. Jeśli na żadnej stronie nie wykryto tekstu, komunikat kieruje Cię do narzędzia OCR.',
        },
        {
          titre: 'Przejdź do właściwej strony',
          texte:
            'Strzałki w lewo i w prawo przechodzą między stronami; wskaźnik „Strona x / y” pokazuje aktualną pozycję. Zmiana strony automatycznie zatwierdza trwającą zmianę.',
        },
        {
          titre: 'Kliknij fragment, który chcesz poprawić',
          texte:
            'Fragment, w który klikniesz, staje się polem do pisania. Wpisz tekst ponownie i zatwierdź klawiszem Enter, klikając znacznik zatwierdzenia albo klikając gdzie indziej; Esc anuluje trwającą zmianę bez jej zachowania.',
        },
        {
          titre: 'Sprawdź listę oczekujących zmian',
          texte:
            'Każda zmiana pokazuje przekreślony stary tekst i nowy; X usuwa jeden wiersz, „Anuluj wszystko” opróżnia całą listę.',
        },
        {
          titre: 'Kliknij „Zastosuj i pobierz”',
          texte:
            'Przycisk pozostaje wyłączony, dopóki nie ma żadnej oczekującej zmiany; po kliknięciu poprawiony plik zostaje pobrany.',
        },
      ],
      note: 'Plik PDF zabezpieczony hasłem jest odrzucany już przy przesyłaniu, z własnym komunikatem, który uniemożliwia jakąkolwiek edycję.',
    },
    tr: {
      titre: 'Bir PDF’in metni nasıl değiştirilir, adım adım',
      intro:
        'Tıkladığınız her bölüm doğrudan sayfa üzerinde düzenlenebilir bir alana dönüşür; eski metin yalnızca örtülmez, dosyadan tamamen kaldırılır.',
      steps: [
        {
          titre: 'Değiştirmek istediğiniz PDF’yi yükleyin',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın. Hiçbir sayfada metin tespit edilmezse bir mesaj sizi OCR aracına yönlendirir.',
        },
        {
          titre: 'Doğru sayfaya gidin',
          texte:
            'Sol ve sağ oklar sayfalar arasında gezinir; «Sayfa x / y» göstergesi geçerli konumu gösterir. Sayfa değiştirmek, sürmekte olan değişikliği otomatik olarak onaylar.',
        },
        {
          titre: 'Düzeltmek istediğiniz bölüme tıklayın',
          texte:
            'Tıkladığınız parça bir yazma alanına dönüşür. Metni yeniden yazın, ardından Enter tuşuna basarak, onay işaretine tıklayarak ya da başka bir yere tıklayarak onaylayın; Esc tuşu, sürmekte olan değişikliği korumadan iptal eder.',
        },
        {
          titre: 'Bekleyen değişikliklerin listesini kontrol edin',
          texte:
            'Her değişiklik, üzeri çizili eski metni ve yenisini gösterir; bir çarpı işareti bir satırı kaldırır, «Tümünü iptal et» ise listenin tamamını boşaltır.',
        },
        {
          titre: '«Uygula ve indir»e tıklayın',
          texte:
            'En az bir değişiklik bekleyene kadar düğme devre dışı kalır; tıklandıktan sonra düzeltilmiş dosya indirilir.',
        },
      ],
      note: 'Parola korumalı bir PDF, yüklendiği anda her türlü düzenlemeyi engelleyen kendine özgü bir mesajla reddedilir.',
    },
    id: {
      titre: 'Cara mengubah teks PDF, langkah demi langkah',
      intro:
        'Setiap bagian yang diklik menjadi kolom yang dapat diedit langsung pada halaman; teks lama dihapus dari berkas, bukan hanya ditutupi.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diubah',
          texte:
            'Seret berkas ke area unggah atau klik untuk memilihnya. Jika tidak ada teks yang terdeteksi pada halaman mana pun, sebuah pesan mengarahkan ke alat OCR.',
        },
        {
          titre: 'Jelajahi hingga halaman yang tepat',
          texte:
            'Panah kiri dan kanan menggulir halaman; indikator «Halaman x / y» menunjukkan posisi saat ini. Berpindah halaman otomatis mengonfirmasi perubahan yang sedang berlangsung.',
        },
        {
          titre: 'Klik bagian yang ingin diperbaiki',
          texte:
            'Bagian yang diklik menjadi kolom masukan. Ketik ulang teksnya, lalu konfirmasi dengan Enter, dengan mengklik tanda centang, atau dengan mengklik di tempat lain; Esc membatalkan perubahan yang sedang berlangsung tanpa menyimpannya.',
        },
        {
          titre: 'Periksa daftar perubahan yang menunggu',
          texte:
            'Setiap perubahan menampilkan teks lama yang dicoret dan teks baru; tanda silang menghapus satu baris, «Batalkan semua» mengosongkan seluruh daftar.',
        },
        {
          titre: 'Klik «Terapkan dan unduh»',
          texte:
            'Tombol tetap dinonaktifkan selama tidak ada perubahan yang menunggu; setelah diklik, berkas yang telah diperbaiki diunduh.',
        },
      ],
      note:
        'PDF yang dilindungi kata sandi ditolak sejak diunggah, dengan pesan khusus yang mencegah pengeditan apa pun.',
    },
    nl: {
      titre: 'Hoe u de tekst van een PDF wijzigt, stap voor stap',
      intro:
        'Elk fragment waarop u klikt, wordt rechtstreeks op de pagina een bewerkbaar veld; de oude tekst wordt uit het bestand verwijderd, niet alleen bedekt.',
      steps: [
        {
          titre: 'Stuur de PDF die u wilt wijzigen',
          texte:
            'Sleep het bestand naar het invoervak of klik om het te kiezen. Wordt op geen enkele pagina tekst gedetecteerd, dan verwijst een melding u naar de OCR-tool.',
        },
        {
          titre: 'Navigeer naar de juiste pagina',
          texte:
            'De pijlen naar links en rechts doorlopen de pagina’s; de aanduiding «Pagina x / y» toont de huidige positie. Van pagina wisselen bevestigt automatisch de lopende wijziging.',
        },
        {
          titre: 'Klik op het fragment dat u wilt corrigeren',
          texte:
            'Het fragment waarop u klikt, wordt een schrijfveld. Typ de tekst opnieuw en bevestig met Enter, door op het bevestigingsteken te klikken of ergens anders te klikken; Esc annuleert de lopende wijziging zonder deze te behouden.',
        },
        {
          titre: 'Controleer de lijst met openstaande wijzigingen',
          texte:
            'Elke wijziging toont de doorgestreepte oude tekst en de nieuwe; een kruisje verwijdert een regel, «Alles annuleren» maakt de hele lijst leeg.',
        },
        {
          titre: 'Klik op «Toepassen en downloaden»',
          texte:
            'De knop blijft uitgeschakeld zolang er geen enkele openstaande wijziging is; na het klikken wordt het gecorrigeerde bestand gedownload.',
        },
      ],
      note:
        'Een met wachtwoord beveiligde PDF wordt al bij het invoervak geweigerd, met een eigen melding die elke bewerking verhindert.',
    },
    vi: {
      titre: 'Cách chỉnh sửa văn bản của một PDF, từng bước',
      intro:
        'Mỗi đoạn văn bản được nhấp vào trở thành một ô có thể chỉnh sửa ngay trên trang; văn bản cũ bị loại bỏ khỏi tệp, không chỉ đơn thuần bị che lại.',
      steps: [
        {
          titre: 'Tải PDF cần chỉnh sửa lên',
          texte:
            'Kéo tệp vào khu vực tải lên hoặc nhấp để chọn tệp. Nếu không phát hiện được văn bản nào trên bất kỳ trang nào, một thông báo sẽ hướng bạn đến công cụ OCR.',
        },
        {
          titre: 'Di chuyển đến đúng trang',
          texte:
            'Mũi tên trái và phải cuộn qua các trang; chỉ báo “Trang x / y” cho biết vị trí hiện tại. Chuyển trang sẽ tự động xác nhận chỉnh sửa đang thực hiện.',
        },
        {
          titre: 'Nhấp vào đoạn cần sửa',
          texte:
            'Đoạn được nhấp vào trở thành một ô nhập liệu. Gõ lại văn bản, sau đó xác nhận bằng phím Enter, bằng cách nhấp vào dấu tích, hoặc bằng cách nhấp ra chỗ khác; phím Esc hủy chỉnh sửa đang thực hiện mà không lưu lại.',
        },
        {
          titre: 'Kiểm tra danh sách các thay đổi đang chờ',
          texte:
            'Mỗi thay đổi hiển thị văn bản cũ bị gạch ngang và văn bản mới; dấu X gỡ một dòng, “Hủy tất cả” xóa trống toàn bộ danh sách.',
        },
        {
          titre: 'Nhấp vào “Áp dụng và tải xuống”',
          texte:
            'Nút này vẫn bị vô hiệu hóa chừng nào chưa có thay đổi nào đang chờ; sau khi nhấp, tệp đã sửa sẽ được tải xuống.',
        },
      ],
      note: 'Một PDF được bảo vệ bằng mật khẩu bị từ chối ngay từ bước tải lên, kèm thông báo riêng ngăn mọi chỉnh sửa.',
    },
  },

  editer: {
    fr: {
      titre: 'Comment annoter un PDF, étape par étape',
      intro:
        'Huit outils permettent d’ajouter du texte, un surlignage, un dessin à main levée, des formes, des coches, des croix ou une image sur les pages d’un PDF, directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF à éditer',
          texte: 'Glissez le fichier dans la zone de dépôt ou cliquez pour le choisir.',
        },
        {
          titre: 'Choisissez un outil dans la barre',
          texte:
            'Sélection, Texte, Surligner, Dessin, Forme, Coche, Croix ou Image ; une phrase d’aide sous la barre rappelle le geste attendu pour l’outil actif.',
        },
        {
          titre: 'Posez vos éléments sur la page',
          texte:
            'Cliquez pour écrire du texte, glissez pour surligner ou dessiner, ou choisissez une image qui se dépose au centre de la page ; les chevrons font défiler les pages.',
        },
        {
          titre: 'Réglez police, taille et couleur',
          texte:
            'Pour le texte : police (Helvetica, Times, Courier), gras et taille (6 à 72 pt). Pour le texte, le dessin, les formes, les coches et les croix : une des quatre couleurs ou une couleur libre ; le dessin et les formes ont trois épaisseurs, le surlignage quatre couleurs. Changer un réglage pendant qu’un élément est sélectionné le lui applique aussi.',
        },
        {
          titre: 'Corrigez si besoin',
          texte:
            'Avec l’outil Sélection, Texte, Coche ou Croix, cliquez un élément déjà posé pour le sélectionner : glissez-le pour le déplacer, double-cliquez un texte pour le corriger. Une petite barre s’affiche près de lui pour changer sa taille ou sa couleur ; sa corbeille, ou la touche Suppr, supprime ce seul élément.',
        },
        {
          titre: 'Cliquez sur « Appliquer et télécharger »',
          texte:
            'Le fichier annoté se télécharge ; « Continuer l’édition » revient ensuite à l’écran d’édition sans redéposer le fichier.',
        },
      ],
      note: '« Tout effacer sur la page » ne vide que la page actuellement affichée — contrairement à « Annuler », qui retire le tout dernier élément ajouté, même s’il se trouve sur une autre page.',
    },
    de: {
      titre: 'PDF annotieren: Schritt für Schritt',
      intro:
        'Acht Werkzeuge fügen Text, Markierungen, Freihandzeichnungen, Formen, Häkchen, Kreuze oder ein Bild auf den Seiten eines PDF ein, direkt in Ihrem Browser.',
      steps: [
        {
          titre: 'Legen Sie das zu bearbeitende PDF ab',
          texte: 'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie auszuwählen.',
        },
        {
          titre: 'Wählen Sie ein Werkzeug in der Leiste',
          texte:
            'Auswahl, Text, Markieren, Zeichnen, Form, Häkchen, Kreuz oder Bild; ein Hilfesatz unter der Leiste erinnert an die Geste des aktiven Werkzeugs.',
        },
        {
          titre: 'Setzen Sie Ihre Elemente auf die Seite',
          texte:
            'Klicken Sie, um Text zu schreiben, ziehen Sie, um zu markieren oder zu zeichnen, oder wählen Sie ein Bild, das in der Mitte der Seite abgelegt wird; die Pfeile blättern durch die Seiten.',
        },
        {
          titre: 'Stellen Sie Schrift, Grösse und Farbe ein',
          texte:
            'Für Text: Schrift (Helvetica, Times, Courier), Fett und Grösse (6 bis 72 pt). Für Text, Zeichnung, Formen, Häkchen und Kreuze: eine der vier Farben oder eine freie Farbe; Zeichnung und Formen haben drei Strichstärken, die Markierung vier Farben. Eine Änderung bei ausgewähltem Element gilt auch für dieses.',
        },
        {
          titre: 'Korrigieren Sie bei Bedarf',
          texte:
            'Mit dem Werkzeug Auswahl, Text, Häkchen oder Kreuz klicken Sie ein bereits gesetztes Element an, um es auszuwählen: Ziehen Sie es, um es zu verschieben; ein Doppelklick auf einen Text öffnet ihn zur Korrektur. Eine kleine Leiste neben dem Element ändert Grösse oder Farbe; ihr Papierkorb oder die Entf-Taste löscht nur dieses eine Element.',
        },
        {
          titre: 'Klicken Sie auf «Anwenden und herunterladen»',
          texte:
            'Die kommentierte Datei wird heruntergeladen; «Bearbeitung fortsetzen» kehrt danach zum Bearbeitungsbildschirm zurück, ohne die Datei erneut abzulegen.',
        },
      ],
      note: '«Seite vollständig leeren» leert nur die gerade angezeigte Seite — anders als «Rückgängig», das stets das allerletzte hinzugefügte Element entfernt, selbst wenn es auf einer anderen Seite liegt.',
    },
    it: {
      titre: 'Come annotare un PDF, passo dopo passo',
      intro:
        'Otto strumenti permettono di aggiungere testo, evidenziazioni, disegni a mano libera, forme, segni di spunta, croci o un’immagine sulle pagine di un PDF, direttamente nel browser.',
      steps: [
        {
          titre: 'Depositi il PDF da modificare',
          texte: 'Trascini il file nell’area di deposito o clicchi per sceglierlo.',
        },
        {
          titre: 'Scelga uno strumento nella barra',
          texte:
            'Selezione, Testo, Evidenziare, Disegno, Forma, Segno di spunta, Croce o Immagine; una frase d’aiuto sotto la barra ricorda il gesto previsto per lo strumento attivo.',
        },
        {
          titre: 'Posizioni i Suoi elementi sulla pagina',
          texte:
            'Clicchi per scrivere del testo, trascini per evidenziare o disegnare, oppure scelga un’immagine che si deposita al centro della pagina; le frecce scorrono le pagine.',
        },
        {
          titre: 'Regoli carattere, dimensione e colore',
          texte:
            'Per il testo: carattere (Helvetica, Times, Courier), grassetto e dimensione (da 6 a 72 pt). Per testo, disegno, forme, segni di spunta e croci: uno dei quattro colori o un colore libero; disegno e forme hanno tre spessori, l’evidenziazione quattro colori. Un’impostazione cambiata con un elemento selezionato si applica anche a quello.',
        },
        {
          titre: 'Corregga se necessario',
          texte:
            'Con lo strumento Selezione, Testo, Segno di spunta o Croce, clicchi un elemento già inserito per selezionarlo: lo trascini per spostarlo, faccia doppio clic su un testo per correggerlo. Accanto all’elemento compare una piccola barra per cambiarne dimensione o colore; il suo cestino, o il tasto Canc, elimina solo quell’elemento.',
        },
        {
          titre: 'Clicchi su «Applicare e scaricare»',
          texte:
            'Il file annotato viene scaricato; «Continuare la modifica» torna poi alla schermata di modifica senza dover ridepositare il file.',
        },
      ],
      note: '«Cancellare tutto nella pagina» svuota solo la pagina attualmente visualizzata — a differenza di «Annullare», che toglie sempre l’ultimissimo elemento aggiunto, anche se si trova su un’altra pagina.',
    },
    en: {
      titre: 'How to annotate a PDF, step by step',
      intro:
        'Eight tools add text, highlighting, freehand drawing, shapes, check marks, crosses or an image to the pages of a PDF, right in your browser.',
      steps: [
        {
          titre: 'Drop in the PDF to edit',
          texte: 'Drag the file onto the drop area, or click to choose it.',
        },
        {
          titre: 'Pick a tool from the toolbar',
          texte:
            'Select, Text, Highlight, Draw, Shape, Check mark, Cross or Image; a help line under the bar recalls the gesture expected by the active tool.',
        },
        {
          titre: 'Place your elements on the page',
          texte:
            'Click to type text, drag to highlight or draw, or choose an image that lands centered on the page; the arrows move between pages.',
        },
        {
          titre: 'Set font, size and colour',
          texte:
            'For text: font (Helvetica, Times, Courier), bold and size (6 to 72 pt). For text, drawing, shapes, check marks and crosses: one of the four colours or a free colour; drawing and shapes have three stroke widths, highlighting four colours. Changing a setting while an element is selected applies it to that element too.',
        },
        {
          titre: 'Fix things up as needed',
          texte:
            'With the Select, Text, Check mark or Cross tool, click an element already on the page to select it: drag it to move it, double-click a text to correct it. A small bar appears next to it to change its size or colour; its trash can, or the Delete key, removes that element alone.',
        },
        {
          titre: 'Click “Apply and download”',
          texte:
            'The annotated file downloads; “Continue editing” then returns to the editing screen without dropping the file again.',
        },
      ],
      note: '“Clear everything on the page” only empties the page currently shown — unlike “Undo”, which always removes the very last element added, even if it sits on another page.',
    },
    es: {
      titre: 'Cómo anotar un PDF, paso a paso',
      intro:
        'Ocho herramientas permiten añadir texto, resaltado, dibujo a mano alzada, formas, marcas, cruces o una imagen en las páginas de un PDF, directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el PDF que desea editar',
          texte: 'Arrastre el archivo a la zona de depósito o haga clic para elegirlo.',
        },
        {
          titre: 'Elija una herramienta en la barra',
          texte:
            'Selección, Texto, Resaltar, Dibujo, Forma, Marca de verificación, Cruz o Imagen; una frase de ayuda bajo la barra recuerda el gesto esperado para la herramienta activa.',
        },
        {
          titre: 'Coloque sus elementos en la página',
          texte:
            'Haga clic para escribir texto, arrastre para resaltar o dibujar, o elija una imagen que se coloca en el centro de la página; las flechas recorren las páginas.',
        },
        {
          titre: 'Ajuste fuente, tamaño y color',
          texte:
            'Para el texto: fuente (Helvetica, Times, Courier), negrita y tamaño (de 6 a 72 pt). Para texto, dibujo, formas, marcas y cruces: uno de los cuatro colores o un color libre; el dibujo y las formas tienen tres grosores, el resaltado cuatro colores. Cambiar un ajuste con un elemento seleccionado también se lo aplica.',
        },
        {
          titre: 'Corrija si es necesario',
          texte:
            'Con la herramienta Selección, Texto, Marca de verificación o Cruz, haga clic en un elemento ya colocado para seleccionarlo: arrástrelo para moverlo, haga doble clic en un texto para corregirlo. Junto a él aparece una pequeña barra para cambiar su tamaño o su color; su papelera, o la tecla Supr, elimina solo ese elemento.',
        },
        {
          titre: 'Haga clic en «Aplicar y descargar»',
          texte:
            'El archivo anotado se descarga; «Continuar editando» vuelve luego a la pantalla de edición sin tener que subir el archivo de nuevo.',
        },
      ],
      note: '«Borrar todo en la página» solo vacía la página mostrada actualmente — a diferencia de «Deshacer», que retira siempre el último elemento añadido, aunque se encuentre en otra página.',
    },
    pt: {
      titre: 'Como anotar um PDF, passo a passo',
      intro:
        'Oito ferramentas permitem acrescentar texto, destaque, desenho à mão livre, formas, marcas, cruzes ou uma imagem às páginas de um PDF, direto no seu navegador.',
      steps: [
        {
          titre: 'Envie o PDF que deseja editar',
          texte: 'Arraste o arquivo para a zona de depósito ou clique para escolhê-lo.',
        },
        {
          titre: 'Escolha uma ferramenta na barra',
          texte:
            'Seleção, Texto, Destacar, Desenho, Forma, Marca de verificação, Cruz ou Imagem; uma frase de ajuda abaixo da barra lembra o gesto esperado para a ferramenta ativa.',
        },
        {
          titre: 'Coloque os seus elementos na página',
          texte:
            'Clique para escrever texto, arraste para destacar ou desenhar, ou escolha uma imagem que é colocada no centro da página; as setas percorrem as páginas.',
        },
        {
          titre: 'Ajuste fonte, tamanho e cor',
          texte:
            'Para o texto: fonte (Helvetica, Times, Courier), negrito e tamanho (de 6 a 72 pt). Para texto, desenho, formas, marcas e cruzes: uma das quatro cores ou uma cor livre; o desenho e as formas têm três espessuras, o destaque quatro cores. Mudar um ajuste com um elemento selecionado também o aplica a ele.',
        },
        {
          titre: 'Corrija, se necessário',
          texte:
            'Com a ferramenta Seleção, Texto, Marca de verificação ou Cruz, clique em um elemento já colocado para selecioná-lo: arraste-o para movê-lo, clique duas vezes em um texto para corrigi-lo. Uma pequena barra aparece ao lado dele para mudar o tamanho ou a cor; a lixeira dessa barra, ou a tecla Delete, exclui somente esse elemento.',
        },
        {
          titre: 'Clique em «Aplicar e baixar»',
          texte:
            'O arquivo anotado é baixado; «Continuar editando» volta depois à tela de edição sem precisar enviar o arquivo de novo.',
        },
      ],
      note: '«Apagar tudo na página» só esvazia a página exibida no momento — ao contrário de «Desfazer», que retira sempre o último elemento acrescentado, mesmo que esteja em outra página.',
    },
    hi: {
      titre: 'PDF पर एनोटेशन कैसे करें, चरण-दर-चरण',
      intro:
        'आठ टूल PDF के पृष्ठों पर टेक्स्ट, हाइलाइट, हाथ से बनाया चित्र, आकृतियाँ, सही के निशान, क्रॉस या इमेज जोड़ने देते हैं, सीधे आपके ब्राउज़र में।',
      steps: [
        {
          titre: 'संपादित करने वाली PDF छोड़ें',
          texte: 'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें या उसे चुनने के लिए क्लिक करें।',
        },
        {
          titre: 'पट्टी से कोई टूल चुनें',
          texte:
            'चयन, टेक्स्ट, हाइलाइट, ड्रॉइंग, आकृति, सही का निशान, क्रॉस या इमेज; पट्टी के नीचे एक सहायता-वाक्य चालू टूल के लिए अपेक्षित क्रिया याद दिलाता है।',
        },
        {
          titre: 'अपने तत्व पृष्ठ पर रखें',
          texte:
            'टेक्स्ट लिखने के लिए क्लिक करें, हाइलाइट या ड्रॉ करने के लिए खींचें, या कोई इमेज चुनें जो पृष्ठ के बीच में रखी जाती है; शेवरॉन पृष्ठ बदलते हैं।',
        },
        {
          titre: 'फ़ॉन्ट, आकार और रंग तय करें',
          texte:
            'टेक्स्ट के लिए: फ़ॉन्ट (Helvetica, Times, Courier), बोल्ड और आकार (6 से 72 pt)। टेक्स्ट, ड्रॉइंग, आकृतियों, सही के निशान और क्रॉस के लिए: चार रंगों में से एक या कोई मनचाहा रंग; ड्रॉइंग और आकृतियों की तीन मोटाइयाँ हैं, हाइलाइट के चार रंग। किसी तत्व के चुने रहते कोई सेटिंग बदलने से वह उस पर भी लागू हो जाती है।',
        },
        {
          titre: 'ज़रूरत हो तो सुधारें',
          texte:
            'चयन, टेक्स्ट, सही का निशान या क्रॉस टूल के साथ, पहले से रखे किसी तत्व को चुनने के लिए उस पर क्लिक करें: हिलाने के लिए उसे खींचें, किसी टेक्स्ट को सुधारने के लिए उस पर डबल-क्लिक करें। उसके पास एक छोटी पट्टी दिखती है, जिससे उसका आकार या रंग बदला जा सकता है; उसका कूड़ेदान, या Delete कुंजी, केवल उसी तत्व को हटाती है।',
        },
        {
          titre: '“लागू करें और डाउनलोड करें” पर क्लिक करें',
          texte:
            'एनोटेट की गई फ़ाइल डाउनलोड होती है; “संपादन जारी रखें” फिर फ़ाइल दोबारा छोड़े बिना संपादन स्क्रीन पर लौटा देता है।',
        },
      ],
      note: '“पृष्ठ का सब कुछ मिटाएँ” सिर्फ़ मौजूदा दिख रहे पृष्ठ को खाली करता है — “पूर्ववत करें” के उलट, जो सबसे आख़िर में जोड़ा गया तत्व हटाता है, भले ही वह किसी दूसरे पृष्ठ पर हो।',
    },
    ar: {
      titre: 'كيف تعلّق على ملف PDF، خطوة بخطوة',
      intro:
        'تتيح ثماني أدوات إضافة نص أو تظليل أو رسم حر أو أشكال أو علامات صح أو علامات × أو صورة إلى صفحات ملف PDF، مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تحريره',
          texte: 'اسحب الملف إلى منطقة الإفلات أو انقر لاختياره.',
        },
        {
          titre: 'اختر أداة من الشريط',
          texte:
            'تحديد، نص، تظليل، رسم، شكل، علامة صح، علامة × أو صورة؛ وتذكّر جملة مساعدة تحت الشريط بالحركة المنتظرة للأداة النشطة.',
        },
        {
          titre: 'ضع عناصرك على الصفحة',
          texte:
            'انقر لكتابة نص، واسحب للتظليل أو الرسم، أو اختر صورة توضع في وسط الصفحة؛ وتقلّب الأسهم الصغيرة الصفحات.',
        },
        {
          titre: 'اضبط الخط والحجم واللون',
          texte:
            'بالنسبة إلى النص: الخط (Helvetica أو Times أو Courier)، والغامق، والحجم (من 6 إلى 72 نقطة). وللنص والرسم والأشكال وعلامات الصح وعلامات ×: أحد الألوان الأربعة أو لون حر؛ وللرسم والأشكال ثلاثة سماكات، وللتظليل أربعة ألوان. وتغيير أحد الإعدادات أثناء تحديد عنصر يطبّقه عليه أيضًا.',
        },
        {
          titre: 'صحّح عند الحاجة',
          texte:
            'باستخدام أداة «تحديد» أو «نص» أو «علامة صح» أو «علامة ×»، انقر على عنصر موضوع مسبقًا لتحديده: اسحبه لنقله، وانقر نقرًا مزدوجًا على نص لتصحيحه. يظهر بجانبه شريط صغير لتغيير حجمه أو لونه؛ وسلة المهملات فيه، أو مفتاح Delete، تحذف هذا العنصر وحده.',
        },
        {
          titre: 'انقر على «تطبيق وتنزيل»',
          texte:
            'يُنزَّل الملف المعلَّق عليه؛ ثم يعيدك «متابعة التحرير» إلى شاشة التحرير دون إعادة إفلات الملف.',
        },
      ],
      note: 'لا يفرغ «مسح كل شيء في الصفحة» سوى الصفحة المعروضة حاليًا — بخلاف «التراجع»، الذي يزيل آخر عنصر أُضيف، حتى لو كان على صفحة أخرى.',
    },
    th: {
      titre: 'วิธีใส่คำอธิบายประกอบใน PDF ทีละขั้นตอน',
      intro:
        'มีเครื่องมือแปดอย่างสำหรับเพิ่มข้อความ ไฮไลต์ ภาพวาดอิสระ รูปทรง เครื่องหมายถูก กากบาท หรือรูปภาพลงบนหน้าของ PDF โดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการแก้ไข',
          texte: 'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'เลือกเครื่องมือจากแถบ',
          texte:
            'เลือก ข้อความ ไฮไลต์ วาด รูปทรง เครื่องหมายถูก กากบาท หรือรูปภาพ ประโยคช่วยเหลือใต้แถบเตือนถึงการกระทำที่คาดหวังสำหรับเครื่องมือที่ใช้อยู่',
        },
        {
          titre: 'วางองค์ประกอบของคุณบนหน้า',
          texte:
            'คลิกเพื่อเขียนข้อความ ลากเพื่อไฮไลต์หรือวาด หรือเลือกรูปภาพที่จะถูกวางกึ่งกลางหน้า ลูกศรเลื่อนดูหน้า',
        },
        {
          titre: 'ตั้งค่าแบบอักษร ขนาด และสี',
          texte:
            'สำหรับข้อความ ได้แก่ แบบอักษร (Helvetica, Times, Courier) ตัวหนา และขนาด (6 ถึง 72 พอยต์) สำหรับข้อความ ภาพวาด รูปทรง เครื่องหมายถูก และกากบาท มีสีให้เลือกสี่สีหรือสีอิสระ ภาพวาดและรูปทรงมีความหนาสามระดับ ไฮไลต์มีสีสี่สี การเปลี่ยนการตั้งค่าขณะที่เลือกองค์ประกอบอยู่จะมีผลกับองค์ประกอบนั้นด้วย',
        },
        {
          titre: 'แก้ไขหากต้องการ',
          texte:
            'เมื่อใช้เครื่องมือเลือก ข้อความ เครื่องหมายถูก หรือกากบาท ให้คลิกองค์ประกอบที่วางไว้แล้วเพื่อเลือก ลากเพื่อย้าย ดับเบิลคลิกข้อความเพื่อแก้ไข แถบเล็ก ๆ จะปรากฏข้างองค์ประกอบเพื่อเปลี่ยนขนาดหรือสี ถังขยะในแถบนั้นหรือปุ่ม Delete จะลบเฉพาะองค์ประกอบนั้น',
        },
        {
          titre: 'คลิก “ใช้และดาวน์โหลด”',
          texte:
            'ไฟล์ที่ใส่คำอธิบายประกอบจะถูกดาวน์โหลด จากนั้น “แก้ไขต่อ” กลับไปที่หน้าจอแก้ไขโดยไม่ต้องวางไฟล์ใหม่',
        },
      ],
      note: '“ล้างทั้งหมดบนหน้า” ล้างเฉพาะหน้าที่แสดงอยู่ ต่างจาก “ยกเลิก” ซึ่งนำองค์ประกอบสุดท้ายที่เพิ่มออก แม้จะอยู่บนหน้าอื่น',
    },
    ja: {
      titre: 'PDFに注釈を加える手順',
      intro:
        '8つのツールで、PDFのページに、テキスト、ハイライト、手描き、図形、チェックマーク、×印、画像を、お使いのブラウザー内で直接追加できます。',
      steps: [
        {
          titre: '編集したいPDFを送る',
          texte: 'ファイルをドロップ領域にドラッグするか、クリックして選びます。',
        },
        {
          titre: 'バーからツールを選ぶ',
          texte:
            '選択、テキスト、ハイライト、描画、図形、チェックマーク、×印、画像のいずれかです。バーの下の一文が、有効なツールで期待される操作を、思い出させてくれます。',
        },
        {
          titre: 'ページ上に、要素を置く',
          texte:
            'クリックしてテキストを書き、ドラッグしてハイライトや描画をします。画像は、選ぶとページの中央に置かれます。矢印でページをたどります。',
        },
        {
          titre: 'フォント、サイズ、色を調整する',
          texte:
            'テキストでは、フォント（Helvetica、Times、Courier）、太字、サイズ（6〜72 pt）です。テキスト、描画、図形、チェックマーク、×印では、4色のうちの1つか、自由な色です。描画と図形には3種類の太さがあり、ハイライトには4色があります。要素を選択しているときに設定を変えると、その要素にも適用されます。',
        },
        {
          titre: '必要なら、直す',
          texte:
            '「選択」「テキスト」「チェックマーク」「×印」のいずれかのツールで、配置済みの要素をクリックすると選択できます。ドラッグで移動し、テキストはダブルクリックで修正できます。要素のそばに小さなバーが表示され、サイズや色を変えられます。バーのごみ箱ボタンかDeleteキーで、その要素だけを削除します。',
        },
        {
          titre: '「適用してダウンロード」をクリックする',
          texte:
            '注釈付きのファイルがダウンロードされます。そのあと、「編集を続ける」で、ファイルを送り直さずに、編集画面に戻れます。',
        },
      ],
      note: '「ページ上のものをすべて消去」は、そのとき表示しているページだけを空にします。「取り消す」は、別のページにあっても、最後に追加した要素を、常に取り除きます。この点が違います。',
    },
    uk: {
      titre: 'Як робити примітки в PDF, крок за кроком',
      intro:
        'Вісім інструментів дають змогу додавати текст, виділення, малюнок від руки, фігури, галочки, хрестики чи зображення на сторінки PDF безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF для редагування',
          texte: 'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його.',
        },
        {
          titre: 'Оберіть інструмент на панелі',
          texte:
            '«Вибір», «Текст», «Виділення», «Малюнок», «Фігура», «Галочка», «Хрестик» чи «Зображення»; фраза-підказка під панеллю нагадує очікуваний жест для активного інструмента.',
        },
        {
          titre: 'Розмістіть Ваші елементи на сторінці',
          texte:
            'Натисніть, щоб писати текст, перетягніть, щоб виділяти чи малювати, або оберіть зображення, яке розміщується по центру сторінки; шеврони гортають сторінки.',
        },
        {
          titre: 'Налаштуйте шрифт, розмір і колір',
          texte:
            'Для тексту: шрифт (Helvetica, Times, Courier), напівжирний і розмір (від 6 до 72 пт). Для тексту, малюнка, фігур, галочок і хрестиків: один із чотирьох кольорів або довільний колір; малюнок і фігури мають три товщини, виділення має чотири кольори. Зміна налаштування, поки елемент вибрано, застосовує її й до нього.',
        },
        {
          titre: 'За потреби виправте',
          texte:
            'З інструментом «Вибір», «Текст», «Галочка» чи «Хрестик» натисніть на вже розміщений елемент, щоб вибрати його: перетягніть, щоб перемістити, двічі клацніть текст, щоб виправити його. Поруч з елементом зʼявляється невелика панель, яка змінює його розмір чи колір; її кошик або клавіша Delete видаляє лише цей елемент.',
        },
        {
          titre: 'Натисніть «Застосувати й завантажити»',
          texte:
            'Файл із примітками завантажується; «Продовжити редагування» потім повертає на екран редагування без повторного перетягування файлу.',
        },
      ],
      note: '«Стерти все на сторінці» очищає лише сторінку, що показується зараз, на відміну від «Скасувати», який прибирає останній доданий елемент, навіть якщо він на іншій сторінці.',
    },
    ko: {
      titre: 'PDF에 주석을 다는 방법, 단계별 안내',
      intro:
        '여덟 가지 도구로 PDF 페이지에 텍스트, 강조, 자유 그리기, 도형, 표시, 가위표, 이미지를 브라우저에서 바로 추가할 수 있습니다.',
      steps: [
        {
          titre: '편집할 PDF를 올리세요',
          texte: '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요.',
        },
        {
          titre: '도구 모음에서 도구를 선택하세요',
          texte:
            '선택, 텍스트, 강조, 그리기, 도형, 체크 표시, 가위표, 이미지 중에서 고르세요. 도구 모음 아래의 안내 문구가 활성 도구에서 기대되는 동작을 알려 줍니다.',
        },
        {
          titre: '페이지에 요소를 놓으세요',
          texte:
            '클릭하여 텍스트를 쓰고, 끌어서 강조하거나 그리고, 또는 이미지를 선택하면 페이지 가운데에 놓입니다. 화살표로 페이지를 넘깁니다.',
        },
        {
          titre: '글꼴, 크기, 색상을 조정하세요',
          texte:
            '텍스트는 글꼴(Helvetica, Times, Courier), 굵게, 크기(6~72pt)를 조정합니다. 텍스트, 그리기, 도형, 표시, 가위표에는 네 가지 색 중 하나 또는 자유 색상을 쓸 수 있으며, 그리기와 도형에는 세 가지 두께가, 강조에는 네 가지 색이 있습니다. 요소가 선택된 상태에서 설정을 바꾸면 그 요소에도 적용됩니다.',
        },
        {
          titre: '필요하면 바로잡으세요',
          texte:
            '선택, 텍스트, 체크 표시, 가위표 도구 중 하나로 이미 놓은 요소를 클릭하면 선택됩니다. 끌어서 이동하고, 텍스트는 두 번 클릭하여 수정하세요. 요소 옆에 작은 막대가 나타나 크기나 색상을 바꿀 수 있으며, 막대의 휴지통 버튼이나 Delete 키는 그 요소만 삭제합니다.',
        },
        {
          titre: '「적용하고 내려받기」를 클릭하세요',
          texte:
            '주석이 달린 파일이 내려받아지며, 이후 「계속 편집」을 누르면 파일을 다시 올리지 않고 편집 화면으로 돌아갑니다.',
        },
      ],
      note: '「페이지의 모든 요소 지우기」는 현재 표시된 페이지만 비웁니다. 「실행 취소」는 다른 페이지에 있더라도 항상 마지막으로 추가한 요소를 되돌린다는 점이 다릅니다.',
    },
    ru: {
      titre: 'Как аннотировать PDF, шаг за шагом',
      intro:
        'Восемь инструментов позволяют добавлять на страницы PDF текст, выделение, рисунок от руки, фигуры, галочки, крестики или изображение — прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF для редактирования',
          texte: 'Перетащите файл в область загрузки или нажмите, чтобы выбрать его.',
        },
        {
          titre: 'Выберите инструмент на панели',
          texte:
            'Выделение, Текст, Выделить маркером, Рисунок, Фигура, Галочка, Крестик или Изображение; подсказка под панелью напоминает, какого действия ждёт активный инструмент.',
        },
        {
          titre: 'Расставьте элементы на странице',
          texte:
            'Нажмите, чтобы написать текст, проведите, чтобы выделить или нарисовать, либо выберите изображение, которое помещается в центр страницы; стрелки листают страницы.',
        },
        {
          titre: 'Настройте шрифт, размер и цвет',
          texte:
            'Для текста: шрифт (Helvetica, Times, Courier), полужирное начертание и размер (от 6 до 72 пт). Для текста, рисунка, фигур, галочек и крестиков: один из четырёх цветов или свой цвет; у рисунка и фигур три толщины, у выделения — четыре цвета. Изменение настройки при выбранном элементе применяется и к нему.',
        },
        {
          titre: 'При необходимости исправьте',
          texte:
            'С инструментом «Выделение», «Текст», «Галочка» или «Крестик» нажмите на уже размещённый элемент, чтобы выбрать его: перетащите, чтобы переместить, дважды щёлкните текст, чтобы исправить его. Рядом с элементом появляется небольшая панель, которая меняет его размер или цвет; её корзина или клавиша Delete удаляет только этот элемент.',
        },
        {
          titre: 'Нажмите «Применить и скачать»',
          texte:
            'Аннотированный файл скачивается; «Продолжить редактирование» затем возвращает на экран редактирования, не требуя загружать файл заново.',
        },
      ],
      note: '«Стереть всё на странице» очищает только отображаемую в данный момент страницу — в отличие от «Отменить последнее действие», которое убирает самый последний добавленный элемент, даже если он находится на другой странице.',
    },
    zh: {
      titre: '如何批注 PDF，一步一步来',
      intro:
        '八种工具，可以直接在您的浏览器中，在 PDF 的页面上添加文字、高亮、徒手绘图、形状、对勾、叉号或图片。',
      steps: [
        {
          titre: '放入要编辑的 PDF',
          texte: '把文件拖入放置区，或点击选择它。',
        },
        {
          titre: '在工具栏中选择一种工具',
          texte:
            '选择、文字、高亮、绘图、形状、对勾、叉号或图片；工具栏下方的一句提示，会说明当前工具所期望的操作。',
        },
        {
          titre: '把您的元素放到页面上',
          texte:
            '点击即可输入文字，拖动即可高亮或绘图，也可以选择一张图片，它会被放在页面中央；人字箭头可以翻页。',
        },
        {
          titre: '设置字体、大小和颜色',
          texte:
            '对于文字：字体（Helvetica、Times、Courier）、粗体和大小（6 至 72 磅）。对于文字、绘图、形状、对勾和叉号：四种颜色之一，或自选颜色；绘图和形状有三种粗细，高亮有四种颜色。在选中某个元素时更改设置，也会应用到它身上。',
        },
        {
          titre: '如有需要，进行更正',
          texte:
            '使用“选择”“文字”“对勾”或“叉号”工具时，点击已放置的元素即可选中：拖动可移动，双击文字可修改。元素旁会出现一个小工具条，可调整大小或颜色；点击其中的垃圾桶或按 Delete 键，只会删除这一个元素。',
        },
        {
          titre: '点击“应用并下载”',
          texte:
            '带有批注的文件会被下载；之后，“继续编辑”会回到编辑界面，而无需重新放入文件。',
        },
      ],
      note: '“清除本页的全部内容”只会清空当前显示的页面——而“撤销”则不同，它会移除最后添加的那个元素，即使它在另一页上。',
    },
    pl: {
      titre: 'Jak dodać adnotacje do pliku PDF, krok po kroku',
      intro:
        'Osiem narzędzi pozwala dodać tekst, zakreślenie, rysunek odręczny, kształty, znaczniki, krzyżyki albo obraz do stron pliku PDF, bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij plik PDF, który chcesz edytować',
          texte: 'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać.',
        },
        {
          titre: 'Wybierz narzędzie na pasku',
          texte:
            'Zaznaczenie, Tekst, Zakreślacz, Rysunek, Kształt, Znacznik wyboru, Krzyżyk albo Obraz; zdanie pomocnicze pod paskiem przypomina oczekiwany gest dla aktywnego narzędzia.',
        },
        {
          titre: 'Umieść swoje elementy na stronie',
          texte:
            'Kliknij, aby napisać tekst, przeciągnij, aby zakreślić lub rysować, albo wybierz obraz, który zostaje umieszczony na środku strony; strzałki przechodzą między stronami.',
        },
        {
          titre: 'Dostosuj czcionkę, rozmiar i kolor',
          texte:
            'Dla tekstu: czcionka (Helvetica, Times, Courier), pogrubienie i rozmiar (od 6 do 72 pt). Dla tekstu, rysunku, kształtów, znaczników i krzyżyków: jeden z czterech kolorów albo dowolny kolor; rysunek i kształty mają trzy grubości, zakreślenie cztery kolory. Zmiana ustawienia przy zaznaczonym elemencie stosuje ją też do niego.',
        },
        {
          titre: 'W razie potrzeby popraw',
          texte:
            'Z narzędziem Zaznaczenie, Tekst, Znacznik wyboru lub Krzyżyk kliknij wstawiony już element, aby go zaznaczyć: przeciągnij go, aby go przenieść, kliknij dwukrotnie tekst, aby go poprawić. Obok elementu pojawia się mały pasek do zmiany rozmiaru lub koloru; jego kosz albo klawisz Delete usuwa tylko ten jeden element.',
        },
        {
          titre: 'Kliknij „Zastosuj i pobierz”',
          texte:
            'Plik z adnotacjami zostaje pobrany; „Kontynuuj edycję” wraca potem do ekranu edycji bez potrzeby ponownego przesyłania pliku.',
        },
      ],
      note: '„Wyczyść wszystko na stronie” opróżnia tylko aktualnie wyświetlaną stronę — w przeciwieństwie do „Cofnij”, który zawsze usuwa ostatnio dodany element, nawet jeśli znajduje się na innej stronie.',
    },
    tr: {
      titre: 'Bir PDF nasıl işaretlenir, adım adım',
      intro:
        'Sekiz araç, bir PDF’in sayfalarına doğrudan tarayıcınızda metin, vurgu, serbest çizim, şekil, işaret, çarpı ya da bir görsel eklemenizi sağlar.',
      steps: [
        {
          titre: 'Düzenlemek istediğiniz PDF’yi yükleyin',
          texte: 'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın.',
        },
        {
          titre: 'Araç çubuğundan bir araç seçin',
          texte:
            'Seçim, Metin, Vurgu, Çizim, Şekil, Onay işareti, Çarpı ya da Görsel; araç çubuğunun altındaki bir yardım cümlesi, etkin araç için beklenen hareketi hatırlatır.',
        },
        {
          titre: 'Öğelerinizi sayfaya yerleştirin',
          texte:
            'Metin yazmak için tıklayın, vurgulamak ya da çizmek için sürükleyin, ya da sayfanın ortasına yerleştirilen bir görsel seçin; oklar sayfalar arasında gezinmenizi sağlar.',
        },
        {
          titre: 'Yazı tipini, boyutu ve rengi ayarlayın',
          texte:
            'Metin için: yazı tipi (Helvetica, Times, Courier), kalın ve boyut (6 ile 72 pt arası). Metin, çizim, şekil, işaret ve çarpılar için: dört renkten biri ya da serbest bir renk; çizim ve şekillerin üç kalınlığı, vurgunun ise dört rengi vardır. Seçili bir öğedeyken bir ayarı değiştirmek, bu ayarı o öğeye de uygular.',
        },
        {
          titre: 'Gerekirse düzeltin',
          texte:
            'Seçim, Metin, Onay işareti veya Çarpı aracıyla, yerleştirilmiş bir öğeyi seçmek için ona tıklayın: taşımak için sürükleyin, bir metni düzeltmek için çift tıklayın. Öğenin yanında, boyutunu veya rengini değiştiren küçük bir çubuk belirir; çubuktaki çöp kutusu ya da Delete tuşu yalnızca o öğeyi siler.',
        },
        {
          titre: '«Uygula ve indir»e tıklayın',
          texte:
            'İşaretlenmiş dosya indirilir; «Düzenlemeye devam et» ise dosyayı yeniden yüklemenize gerek kalmadan düzenleme ekranına geri döner.',
        },
      ],
      note: '«Sayfadaki her şeyi sil», her zaman en son eklenen öğeyi kaldıran «Geri al»ın aksine, yalnızca o an görüntülenen sayfayı boşaltır — bu öğe başka bir sayfada olsa bile.',
    },
    id: {
      titre: 'Cara memberi anotasi pada PDF, langkah demi langkah',
      intro:
        'Delapan alat memungkinkan Anda menambahkan teks, sorotan, gambar tangan bebas, bentuk, tanda centang, tanda silang, atau gambar pada halaman PDF, langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diberi anotasi',
          texte:
            'Seret berkas ke area unggah atau klik untuk memilihnya.',
        },
        {
          titre: 'Pilih sebuah alat pada bilah',
          texte:
            'Pilih, Teks, Sorot, Gambar, Bentuk, Centang, Silang, atau Gambar; sebuah kalimat bantuan di bawah bilah mengingatkan gerakan yang diharapkan untuk alat yang aktif.',
        },
        {
          titre: 'Tempatkan elemen Anda pada halaman',
          texte:
            'Klik untuk menulis teks, seret untuk menyorot atau menggambar, atau pilih gambar yang akan ditempatkan di tengah halaman; tanda panah menggulir halaman.',
        },
        {
          titre: 'Atur font, ukuran, dan warna',
          texte:
            'Untuk teks: font (Helvetica, Times, Courier), tebal, dan ukuran (6 hingga 72 pt). Untuk teks, gambar, bentuk, centang, dan silang: salah satu dari empat warna atau warna bebas; gambar dan bentuk memiliki tiga ketebalan, sorotan memiliki empat warna. Mengubah pengaturan saat sebuah elemen terpilih juga menerapkannya pada elemen itu.',
        },
        {
          titre: 'Perbaiki jika perlu',
          texte:
            'Dengan alat Pilih, Teks, Tanda centang, atau Silang, klik elemen yang sudah ditempatkan untuk memilihnya: seret untuk memindahkannya, klik dua kali sebuah teks untuk memperbaikinya. Bilah kecil muncul di dekatnya untuk mengubah ukuran atau warnanya; ikon tempat sampah di bilah itu, atau tombol Delete, hanya menghapus elemen tersebut.',
        },
        {
          titre: 'Klik «Terapkan dan unduh»',
          texte:
            'Berkas beranotasi diunduh; «Lanjutkan pengeditan» kembali ke layar pengeditan tanpa perlu mengunggah ulang berkasnya.',
        },
      ],
      note:
        '«Hapus semua di halaman» hanya mengosongkan halaman yang sedang ditampilkan — berbeda dengan «Batalkan», yang menghapus elemen paling terakhir yang ditambahkan, bahkan jika berada di halaman lain.',
    },
    nl: {
      titre: 'Hoe u een PDF annoteert, stap voor stap',
      intro:
        'Acht tools maken het mogelijk tekst, markering, vrije tekening, vormen, vinkjes, kruisjes of een afbeelding toe te voegen aan de pagina’s van een PDF, rechtstreeks in uw browser.',
      steps: [
        {
          titre: 'Stuur de PDF die u wilt bewerken',
          texte:
            'Sleep het bestand naar het invoervak of klik om het te kiezen.',
        },
        {
          titre: 'Kies een tool in de balk',
          texte:
            'Selectie, Tekst, Markeren, Tekening, Vorm, Vinkje, Kruisje of Afbeelding; een hulpzin onder de balk herinnert aan het verwachte gebaar voor de actieve tool.',
        },
        {
          titre: 'Plaats uw elementen op de pagina',
          texte:
            'Klik om tekst te schrijven, sleep om te markeren of te tekenen, of kies een afbeelding die in het midden van de pagina wordt geplaatst; de pijlen doorlopen de pagina’s.',
        },
        {
          titre: 'Pas lettertype, grootte en kleur aan',
          texte:
            'Voor tekst: lettertype (Helvetica, Times, Courier), vet en grootte (van 6 tot 72 pt). Voor tekst, tekening, vormen, vinkjes en kruisjes: een van de vier kleuren of een vrije kleur; tekening en vormen hebben drie diktes, markering vier kleuren. Een instelling wijzigen bij een geselecteerd element past deze ook daarop toe.',
        },
        {
          titre: 'Corrigeer indien nodig',
          texte:
            'Klik met het gereedschap Selectie, Tekst, Vinkje of Kruis op een geplaatst element om het te selecteren: sleep het om het te verplaatsen, dubbelklik op een tekst om die te verbeteren. Naast het element verschijnt een kleine balk om de grootte of de kleur te wijzigen; de prullenbak in die balk, of de Delete-toets, verwijdert alleen dat ene element.',
        },
        {
          titre: 'Klik op «Toepassen en downloaden»',
          texte:
            'Het geannoteerde bestand wordt gedownload; «Verder bewerken» keert daarna terug naar het bewerkingsscherm zonder het bestand opnieuw te hoeven versturen.',
        },
      ],
      note:
        '«Alles op de pagina wissen» maakt alleen de op dat moment weergegeven pagina leeg — in tegenstelling tot «Ongedaan maken», dat altijd het laatst toegevoegde element verwijdert, ook al staat dit op een andere pagina.',
    },
    vi: {
      titre: 'Cách chú thích một PDF, từng bước',
      intro:
        'Tám công cụ cho phép thêm văn bản, tô sáng, vẽ tay tự do, hình dạng, dấu tích, dấu X hoặc một hình ảnh lên các trang của một PDF, ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải PDF cần chỉnh sửa lên',
          texte: 'Kéo tệp vào khu vực tải lên hoặc nhấp để chọn tệp.',
        },
        {
          titre: 'Chọn một công cụ trên thanh công cụ',
          texte:
            'Chọn, Văn bản, Tô sáng, Vẽ, Hình dạng, Dấu tích, Dấu X hoặc Hình ảnh; một dòng trợ giúp bên dưới thanh công cụ nhắc lại thao tác cần làm với công cụ đang chọn.',
        },
        {
          titre: 'Đặt các phần tử lên trang',
          texte:
            'Nhấp để gõ văn bản, kéo để tô sáng hoặc vẽ, hoặc chọn một hình ảnh sẽ đặt vào giữa trang; các mũi tên di chuyển giữa các trang.',
        },
        {
          titre: 'Chỉnh phông chữ, cỡ chữ và màu sắc',
          texte:
            'Đối với văn bản: phông chữ (Helvetica, Times, Courier), in đậm và cỡ chữ (6 đến 72 pt). Đối với văn bản, hình vẽ, hình dạng, dấu tích và dấu X: một trong bốn màu hoặc một màu tự chọn; hình vẽ và hình dạng có ba độ dày nét, phần tô sáng có bốn màu. Thay đổi một thiết lập khi một phần tử đang được chọn sẽ áp dụng luôn cho phần tử đó.',
        },
        {
          titre: 'Sửa lại nếu cần',
          texte:
            'Với công cụ Chọn, Văn bản, Dấu tích hoặc Dấu X, nhấp vào một phần tử đã đặt để chọn: kéo để di chuyển, nhấp đúp vào văn bản để sửa. Một thanh nhỏ hiện ra bên cạnh để đổi kích thước hoặc màu sắc; biểu tượng thùng rác trên thanh đó, hoặc phím Delete, chỉ xóa riêng phần tử ấy.',
        },
        {
          titre: 'Nhấp vào “Áp dụng và tải xuống”',
          texte:
            'Tệp đã chú thích được tải xuống; “Tiếp tục chỉnh sửa” sau đó quay lại màn hình chỉnh sửa mà không cần tải lại tệp.',
        },
      ],
      note: '“Xóa hết trên trang” chỉ xóa trống trang đang hiển thị — khác với “Hoàn tác”, luôn gỡ phần tử được thêm gần nhất, kể cả khi phần tử đó nằm trên một trang khác.',
    },
  },

  filigrane: {
    fr: {
      titre: 'Comment ajouter un filigrane à un PDF, étape par étape',
      intro:
        'Un texte ou une image, réglables en taille, opacité, angle, couleur, police, position et calque, sont posés sur les pages choisies, directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte: 'Glissez le fichier dans la zone de dépôt, ou cliquez pour le choisir.',
        },
        {
          titre: 'Saisissez le texte du filigrane',
          texte:
            'Un texte par défaut (« CONFIDENTIEL ») est proposé ; remplacez-le par celui de votre choix, ou laissez-le tel quel.',
        },
        {
          titre: 'Réglez la taille et l’opacité',
          texte:
            'La taille va de 12 à 144 points ; le curseur d’opacité va de 5 à 100 %, avec le pourcentage affiché en direct.',
        },
        {
          titre: 'Choisissez l’angle et la couleur',
          texte:
            'Diagonale, Horizontal, Vertical ou Libre pour l’angle ; gris, or, rouge ou une couleur personnalisée ; Helvetica, Times ou Courier, en gras ou en italique si besoin ; une des neuf positions ou la Mosaïque.',
        },
        {
          titre: 'Cliquez sur « Appliquer le filigrane »',
          texte:
            'Le filigrane est incrusté sur toutes les pages, ou sur celles du champ « Pages », par-dessus le contenu ou « Sous le contenu ».',
        },
      ],
      note:
        'Un angle proche de la verticale combiné à une position de coin peut faire déborder un long texte hors de la page : vérifiez le résultat, ou préférez une position centrale.',
    },
    de: {
      titre: 'PDF mit einem Wasserzeichen versehen: Schritt für Schritt',
      intro:
        'Ein Text oder ein Bild, einstellbar in Grösse, Deckkraft, Winkel, Farbe, Schrift, Position und Ebene, wird auf die gewählten Seiten gesetzt, direkt in Ihrem Browser.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte: 'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie auszuwählen.',
        },
        {
          titre: 'Geben Sie den Text des Wasserzeichens ein',
          texte:
            'Ein Standardtext («VERTRAULICH») wird vorgeschlagen; ersetzen Sie ihn durch Ihren eigenen, oder lassen Sie ihn stehen.',
        },
        {
          titre: 'Stellen Sie Grösse und Deckkraft ein',
          texte:
            'Die Grösse reicht von 12 bis 144 Punkt; der Deckkraft-Regler von 5 bis 100 %, mit Live-Anzeige des Prozentwerts.',
        },
        {
          titre: 'Wählen Sie Winkel und Farbe',
          texte:
            'Diagonal, Horizontal, Vertikal oder Frei für den Winkel; Grau, Gold, Rot oder eine freie Farbe; Helvetica, Times oder Courier, bei Bedarf fett oder kursiv; eine der neun Positionen oder das Kachelmuster.',
        },
        {
          titre: 'Klicken Sie auf «Wasserzeichen anwenden»',
          texte:
            'Das Wasserzeichen wird auf allen Seiten eingefügt oder auf denen im Feld «Seiten», über dem Inhalt oder «Unter dem Inhalt».',
        },
      ],
      note:
        'Ein fast senkrechter Winkel zusammen mit einer Eckposition kann einen langen Text über den Seitenrand hinausschieben: Prüfen Sie das Ergebnis oder wählen Sie eine mittlere Position.',
    },
    it: {
      titre: 'Come aggiungere una filigrana a un PDF, passo dopo passo',
      intro:
        'Un testo o un’immagine, regolabili per dimensione, opacità, angolo, colore, carattere, posizione e livello, vengono posati sulle pagine scelte, direttamente nel browser.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte: 'Trascini il file nell’area di deposito, oppure clicchi per sceglierlo.',
        },
        {
          titre: 'Digiti il testo della filigrana',
          texte:
            'Viene proposto un testo predefinito («RISERVATO»); lo sostituisca con quello desiderato, oppure lo lasci invariato.',
        },
        {
          titre: 'Regoli dimensione e opacità',
          texte:
            'La dimensione va da 12 a 144 punti; il cursore dell’opacità va dal 5 al 100%, con la percentuale mostrata in tempo reale.',
        },
        {
          titre: 'Scelga angolo e colore',
          texte:
            'Diagonale, Orizzontale, Verticale o Libero per l’angolo; grigio, oro, rosso o un colore personalizzato; Helvetica, Times o Courier, in grassetto o corsivo se serve; una delle nove posizioni o il Mosaico.',
        },
        {
          titre: 'Clicchi su «Applica la filigrana»',
          texte:
            'La filigrana viene incorporata su tutte le pagine, o su quelle del campo «Pagine», sopra il contenuto o «Sotto il contenuto».',
        },
      ],
      note:
        'Un angolo quasi verticale insieme a una posizione d’angolo può far uscire un testo lungo dalla pagina: controlli il risultato, o preferisca una posizione centrale.',
    },
    en: {
      titre: 'How to add a watermark to a PDF, step by step',
      intro:
        'A text or an image, with adjustable size, opacity, angle, colour, font, position and layer, is placed on the chosen pages, right in your browser.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte: 'Drag the file onto the drop area, or click to choose it.',
        },
        {
          titre: 'Type the watermark text',
          texte:
            'A default text (“CONFIDENTIAL”) is pre-filled; replace it with your own, or leave it as is.',
        },
        {
          titre: 'Set the size and opacity',
          texte:
            'Size ranges from 12 to 144 points; the opacity slider from 5 to 100%, with the percentage shown live.',
        },
        {
          titre: 'Choose the angle and color',
          texte:
            'Diagonal, Horizontal, Vertical or Custom for the angle; grey, gold, red or a custom colour; Helvetica, Times or Courier, bold or italic if needed; one of nine positions or Tiled.',
        },
        {
          titre: 'Click “Apply watermark”',
          texte:
            'The watermark is stamped on every page, or on those in the “Pages” field, over the content or “Under the content”.',
        },
      ],
      note:
        'A near-vertical angle combined with a corner position can push a long text off the page: check the result, or prefer a central position.',
    },
    es: {
      titre: 'Cómo añadir una marca de agua a un PDF, paso a paso',
      intro:
        'Un texto o una imagen, con tamaño, opacidad, ángulo, color, fuente, posición y capa ajustables, se coloca en las páginas elegidas, directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte: 'Arrastre el archivo a la zona de depósito, o haga clic para elegirlo.',
        },
        {
          titre: 'Escriba el texto de la marca de agua',
          texte:
            'Se propone un texto por defecto («CONFIDENCIAL»); sustitúyalo por el que desee, o déjelo tal cual.',
        },
        {
          titre: 'Ajuste el tamaño y la opacidad',
          texte:
            'El tamaño va de 12 a 144 puntos; el control deslizante de opacidad va del 5 al 100 %, con el porcentaje mostrado en tiempo real.',
        },
        {
          titre: 'Elija el ángulo y el color',
          texte:
            'Diagonal, Horizontal, Vertical o Personalizado para el ángulo; gris, oro, rojo o un color personalizado; Helvetica, Times o Courier, en negrita o cursiva si hace falta; una de las nueve posiciones o el Mosaico.',
        },
        {
          titre: 'Haga clic en «Aplicar la marca de agua»',
          texte:
            'La marca de agua se incrusta en todas las páginas, o en las del campo «Páginas», encima del contenido o «Debajo del contenido».',
        },
      ],
      note:
        'Un ángulo casi vertical combinado con una posición de esquina puede hacer que un texto largo se salga de la página: compruebe el resultado o prefiera una posición central.',
    },
    pt: {
      titre: 'Como acrescentar uma marca d’água a um PDF, passo a passo',
      intro:
        'Um texto ou uma imagem, com tamanho, opacidade, ângulo, cor, fonte, posição e camada ajustáveis, é colocado nas páginas escolhidas, direto no seu navegador.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte: 'Arraste o arquivo para a zona de depósito, ou clique para escolhê-lo.',
        },
        {
          titre: 'Digite o texto da marca d’água',
          texte:
            'Um texto padrão é proposto («CONFIDENCIAL»); substitua-o pelo que quiser, ou deixe-o como está.',
        },
        {
          titre: 'Ajuste o tamanho e a opacidade',
          texte:
            'O tamanho vai de 12 a 144 pontos; o controle deslizante de opacidade vai de 5 a 100 %, com a porcentagem exibida em tempo real.',
        },
        {
          titre: 'Escolha o ângulo e a cor',
          texte:
            'Diagonal, Horizontal, Vertical ou Personalizado para o ângulo; cinza, dourado, vermelho ou uma cor personalizada; Helvetica, Times ou Courier, em negrito ou itálico se precisar; uma das nove posições ou o Mosaico.',
        },
        {
          titre: 'Clique em «Aplicar a marca d’água»',
          texte:
            'A marca d’água é incorporada em todas as páginas, ou nas do campo «Páginas», por cima do conteúdo ou «Por baixo do conteúdo».',
        },
      ],
      note:
        'Um ângulo quase vertical combinado com uma posição de canto pode fazer um texto longo sair da página: confira o resultado ou prefira uma posição central.',
    },
    hi: {
      titre: 'PDF में वॉटरमार्क कैसे जोड़ें, चरण-दर-चरण',
      intro:
        'कोई टेक्स्ट या इमेज, आकार, अपारदर्शिता, कोण, रंग, फ़ॉन्ट, स्थिति और परत के हिसाब से बदली जा सकने वाली, चुने हुए पृष्ठों पर रखी जाती है, सीधे आपके ब्राउज़र में।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte: 'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे चुनने के लिए क्लिक करें।',
        },
        {
          titre: 'वॉटरमार्क का टेक्स्ट लिखें',
          texte:
            'एक डिफ़ॉल्ट टेक्स्ट (“गोपनीय”) सुझाया जाता है; उसकी जगह अपना टेक्स्ट लिखें, या उसे जैसा है वैसा रहने दें।',
        },
        {
          titre: 'आकार और अपारदर्शिता तय करें',
          texte:
            'आकार 12 से 144 पॉइंट तक जाता है; अपारदर्शिता का स्लाइडर 5 से 100% तक जाता है, प्रतिशत सीधे दिखता है।',
        },
        {
          titre: 'कोण और रंग चुनें',
          texte:
            'कोण के लिए तिरछा, क्षैतिज, ऊर्ध्वाधर या मनचाहा; ग्रे, सुनहरा, लाल या कोई कस्टम रंग; Helvetica, Times या Courier, ज़रूरत हो तो बोल्ड या इटैलिक में; नौ स्थितियों में से एक या टाइल पैटर्न।',
        },
        {
          titre: '“वॉटरमार्क लगाएँ” पर क्लिक करें',
          texte:
            'वॉटरमार्क सभी पृष्ठों पर, या “पृष्ठ” फ़ील्ड के पृष्ठों पर, सामग्री के ऊपर या “सामग्री के नीचे” जड़ दिया जाता है।',
        },
      ],
      note:
        'ऊर्ध्वाधर के क़रीब कोण और किसी कोने की स्थिति का मेल लंबे टेक्स्ट को पृष्ठ से बाहर निकाल सकता है: नतीजा जाँच लें, या बीच की स्थिति चुनें।',
    },
    ar: {
      titre: 'كيف تضيف علامة مائية إلى ملف PDF، خطوة بخطوة',
      intro:
        'يوضع نص أو صورة، قابلان للضبط في الحجم والشفافية والزاوية واللون والخط والموضع والطبقة، على الصفحات المختارة، مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte: 'اسحب الملف إلى منطقة الإفلات، أو انقر لاختياره.',
        },
        {
          titre: 'أدخل نص العلامة المائية',
          texte:
            'يُقترح نص افتراضي («سري»)؛ استبدله بالنص الذي تختاره، أو اتركه كما هو.',
        },
        {
          titre: 'اضبط الحجم والشفافية',
          texte:
            'يمتد الحجم من 12 إلى 144 نقطة؛ ويمتد منزلق الشفافية من 5 إلى 100%، مع النسبة المعروضة مباشرة.',
        },
        {
          titre: 'اختر الزاوية واللون',
          texte:
            'قطري أو أفقي أو عمودي أو حر للزاوية؛ ورمادي أو ذهبي أو أحمر أو لون مخصّص؛ وHelvetica أو Times أو Courier، بخط غامق أو مائل عند الحاجة؛ وأحد المواضع التسعة أو التبليط.',
        },
        {
          titre: 'انقر على «تطبيق العلامة المائية»',
          texte:
            'تُدمج العلامة المائية في كل الصفحات، أو في صفحات الحقل «الصفحات»، فوق المحتوى أو «تحت المحتوى».',
        },
      ],
      note:
        'قد تؤدي زاوية قريبة من العمودية مع موضع في الزاوية إلى أن يتجاوز نص طويل حدود الصفحة: تحقق من النتيجة، أو فضّل موضعًا في الوسط.',
    },
    th: {
      titre: 'วิธีเพิ่มลายน้ำให้ PDF ทีละขั้นตอน',
      intro:
        'ข้อความหรือรูปภาพ ที่ปรับขนาด ความทึบ มุม สี แบบอักษร ตำแหน่ง และเลเยอร์ได้ จะถูกวางบนหน้าที่เลือก โดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF',
          texte: 'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'ป้อนข้อความของลายน้ำ',
          texte:
            'มีข้อความเริ่มต้นให้ (“ข้อมูลลับ”) แทนที่ด้วยข้อความที่คุณเลือก หรือปล่อยไว้ตามเดิม',
        },
        {
          titre: 'ตั้งค่าขนาดและความทึบ',
          texte:
            'ขนาดอยู่ระหว่าง 12 ถึง 144 พอยต์ แถบเลื่อนความทึบอยู่ระหว่าง 5 ถึง 100% โดยแสดงเปอร์เซ็นต์สด',
        },
        {
          titre: 'เลือกมุมและสี',
          texte:
            'แนวทแยง แนวนอน แนวตั้ง หรืออิสระสำหรับมุม เทา ทอง แดง หรือสีที่กำหนดเอง Helvetica, Times หรือ Courier เป็นตัวหนาหรือตัวเอียงหากต้องการ หนึ่งในเก้าตำแหน่งหรือแบบเรียงซ้ำ',
        },
        {
          titre: 'คลิก “ใส่ลายน้ำ”',
          texte:
            'ลายน้ำถูกฝังบนทุกหน้า หรือบนหน้าที่ระบุในช่อง “หน้า” เหนือเนื้อหาหรือ “ใต้เนื้อหา”',
        },
      ],
      note:
        'มุมที่ใกล้แนวตั้งรวมกับตำแหน่งมุมอาจทำให้ข้อความยาวล้นออกนอกหน้า โปรดตรวจสอบผลลัพธ์ หรือเลือกตำแหน่งกึ่งกลางแทน',
    },
    ja: {
      titre: 'PDFに透かしを入れる手順',
      intro:
        'テキストまたは画像を、サイズ、不透明度、角度、色、フォント、位置、レイヤーを調整して、選んだページに、お使いのブラウザー内で直接配置します。',
      steps: [
        {
          titre: 'PDFを送る',
          texte: 'ファイルをドロップ領域にドラッグするか、クリックして選びます。',
        },
        {
          titre: '透かしのテキストを入力する',
          texte:
            '既定のテキスト（「社外秘」）が提示されます。好きなものに置き換えるか、そのままにしてください。',
        },
        {
          titre: 'サイズと不透明度を調整する',
          texte:
            'サイズは12〜144ポイントです。不透明度のスライダーは5〜100％で、割合がリアルタイムで表示されます。',
        },
        {
          titre: '角度と色を選ぶ',
          texte:
            '角度は、斜め、水平、垂直、カスタムから選びます。色は、グレー、ゴールド、赤、またはカスタムカラーです。フォントは、Helvetica、Times、Courierで、必要なら太字や斜体にできます。位置は、9つの位置のいずれか、またはタイル状です。',
        },
        {
          titre: '「透かしを適用」をクリックする',
          texte:
            '透かしは、すべてのページ、または「ページ」の欄で指定したページに、コンテンツの上、または「コンテンツの下」に組み込まれます。',
        },
      ],
      note:
        '垂直に近い角度と、隅の位置を組み合わせると、長いテキストがページからはみ出すことがあります。結果をご確認いただくか、中央の位置を選んでください。',
    },
    uk: {
      titre: 'Як додати водяний знак до PDF, крок за кроком',
      intro:
        'Текст чи зображення з налаштовуваними розміром, прозорістю, кутом, кольором, шрифтом, положенням і шаром розміщуються на обраних сторінках безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte: 'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його.',
        },
        {
          titre: 'Введіть текст водяного знака',
          texte:
            'Пропонується текст за замовчуванням («КОНФІДЕНЦІЙНО»); замініть його на текст за Вашим вибором або залиште як є.',
        },
        {
          titre: 'Налаштуйте розмір і прозорість',
          texte:
            'Розмір — від 12 до 144 пунктів; повзунок прозорості — від 5 до 100 %, відсоток показується наживо.',
        },
        {
          titre: 'Оберіть кут і колір',
          texte:
            '«По діагоналі», «Горизонтально», «Вертикально» чи «Власний» для кута; сірий, золотистий, червоний чи власний колір; Helvetica, Times чи Courier, за потреби напівжирним чи курсивом; одне з девʼяти положень або «Мозаїка».',
        },
        {
          titre: 'Натисніть «Застосувати водяний знак»',
          texte:
            'Водяний знак вбудовується на всіх сторінках або на тих, що вказано в полі «Сторінки», поверх вмісту чи «Під вмістом».',
        },
      ],
      note:
        'Кут, близький до вертикального, у поєднанні з кутовим положенням може призвести до виходу довгого тексту за межі сторінки: перевірте результат або віддайте перевагу центральному положенню.',
    },
    ko: {
      titre: 'PDF에 워터마크를 넣는 방법, 단계별 안내',
      intro:
        '크기, 불투명도, 각도, 색상, 글꼴, 위치, 레이어를 조정할 수 있는 텍스트나 이미지가 선택한 페이지에 브라우저에서 바로 놓입니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte: '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요.',
        },
        {
          titre: '워터마크 텍스트를 입력하세요',
          texte:
            '기본 텍스트(「대외비」)가 제안됩니다. 원하는 내용으로 바꾸거나 그대로 두세요.',
        },
        {
          titre: '크기와 불투명도를 조정하세요',
          texte:
            '크기는 12~144포인트이며, 불투명도 슬라이더는 5~100 %이고 백분율이 실시간으로 표시됩니다.',
        },
        {
          titre: '각도와 색상을 선택하세요',
          texte:
            '각도는 대각선, 가로, 세로, 사용자 지정 중에서, 색상은 회색, 금색, 빨강 또는 사용자 지정 색상 중에서 고릅니다. 글꼴은 Helvetica, Times, Courier이며 필요하면 굵게나 기울임을 쓸 수 있고, 위치는 아홉 곳 중 하나 또는 타일 배열입니다.',
        },
        {
          titre: '「워터마크 적용」을 클릭하세요',
          texte:
            '워터마크가 모든 페이지 또는 「페이지」 입력란의 페이지에, 콘텐츠 위나 「콘텐츠 아래」에 삽입됩니다.',
        },
      ],
      note:
        '거의 세로에 가까운 각도에 모서리 위치를 함께 쓰면 긴 텍스트가 페이지 밖으로 나갈 수 있습니다. 결과를 확인하거나 가운데 위치를 선택하세요.',
    },
    ru: {
      titre: 'Как добавить водяной знак в PDF, шаг за шагом',
      intro:
        'Текст или изображение с настраиваемыми размером, непрозрачностью, углом, цветом, шрифтом, положением и слоем накладываются на выбранные страницы прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte: 'Перетащите файл в область загрузки или нажмите, чтобы выбрать его.',
        },
        {
          titre: 'Введите текст водяного знака',
          texte:
            'Предлагается текст по умолчанию («КОНФИДЕНЦИАЛЬНО»); замените его на свой или оставьте как есть.',
        },
        {
          titre: 'Настройте размер и непрозрачность',
          texte:
            'Размер — от 12 до 144 пунктов; ползунок непрозрачности — от 5 до 100 %, процент показывается в реальном времени.',
        },
        {
          titre: 'Выберите угол и цвет',
          texte:
            '«По диагонали», «По горизонтали», «По вертикали» или «Произвольный» для угла; серый, золотой, красный или свой цвет; Helvetica, Times или Courier, при необходимости полужирным или курсивом; одно из девяти положений или «Мозаика».',
        },
        {
          titre: 'Нажмите «Нанести водяной знак»',
          texte:
            'Водяной знак встраивается на всех страницах или на страницах из поля «Страницы», поверх содержимого или «Под содержимым».',
        },
      ],
      note:
        'Угол, близкий к вертикальному, в сочетании с положением в углу может увести длинный текст за пределы страницы: проверьте результат или выберите положение по центру.',
    },
    zh: {
      titre: '如何为 PDF 添加水印，一步一步来',
      intro:
        '一段文字或一张图片，大小、不透明度、角度、颜色、字体、位置和图层均可调，直接在您的浏览器中，放到所选的页面上。',
      steps: [
        {
          titre: '放入 PDF',
          texte: '把文件拖入放置区，或点击选择它。',
        },
        {
          titre: '输入水印文字',
          texte:
            '系统给出了一段默认文字（“机密”）；您可以把它换成自己选择的文字，也可以保持原样。',
        },
        {
          titre: '设置大小和不透明度',
          texte:
            '大小范围是 12 至 144 磅；不透明度滑块范围是 5% 至 100%，百分比会实时显示。',
        },
        {
          titre: '选择角度和颜色',
          texte:
            '角度可选对角线、水平、垂直或自由；颜色可选灰色、金色、红色或自定义颜色；字体可选 Helvetica、Times 或 Courier，需要时可设为粗体或斜体；位置可选九个位置之一，或平铺。',
        },
        {
          titre: '点击“添加水印”',
          texte:
            '水印会嵌入到所有页面，或“页面”输入框所指定的页面上，位于内容上方，或“在内容下方”。',
        },
      ],
      note:
        '接近垂直的角度，再加上角落的位置，可能会让较长的文字超出页面：请检查结果，或者改用居中的位置。',
    },
    pl: {
      titre: 'Jak dodać znak wodny do pliku PDF, krok po kroku',
      intro:
        'Tekst albo obraz, z regulowanym rozmiarem, przezroczystością, kątem, kolorem, czcionką, pozycją i warstwą, jest umieszczany na wybranych stronach, bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte: 'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać.',
        },
        {
          titre: 'Wpisz tekst znaku wodnego',
          texte:
            'Proponowany jest domyślny tekst („POUFNE”); zastąp go dowolnym innym albo zostaw bez zmian.',
        },
        {
          titre: 'Dostosuj rozmiar i przezroczystość',
          texte:
            'Rozmiar wynosi od 12 do 144 punktów; suwak przezroczystości od 5 do 100%, z procentem wyświetlanym na bieżąco.',
        },
        {
          titre: 'Wybierz kąt i kolor',
          texte:
            'Przekątna, Pozioma, Pionowa albo Niestandardowy dla kąta; szary, złoty, czerwony albo kolor niestandardowy; Helvetica, Times lub Courier, pogrubione lub kursywą w razie potrzeby; jedna z dziewięciu pozycji albo Mozaika.',
        },
        {
          titre: 'Kliknij „Zastosuj znak wodny”',
          texte:
            'Znak wodny zostaje osadzony na wszystkich stronach albo tych z pola „Strony”, na wierzchu treści albo „Pod treścią”.',
        },
      ],
      note:
        'Kąt bliski pionowemu połączony z pozycją w rogu może sprawić, że długi tekst wyjdzie poza stronę: sprawdź wynik albo wybierz pozycję centralną.',
    },
    tr: {
      titre: 'Bir PDF’e filigran nasıl eklenir, adım adım',
      intro:
        'Boyutu, saydamlığı, açısı, rengi, yazı tipi, konumu ve katmanı ayarlanabilen bir metin ya da görsel, doğrudan tarayıcınızda seçtiğiniz sayfalara yerleştirilir.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte: 'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın.',
        },
        {
          titre: 'Filigran metnini yazın',
          texte:
            'Varsayılan bir metin önerilir («GİZLİ»); istediğiniz metinle değiştirin ya da olduğu gibi bırakın.',
        },
        {
          titre: 'Boyutu ve saydamlığı ayarlayın',
          texte:
            'Boyut 12 ile 144 punto arasında değişir; saydamlık kaydırıcısı %5 ile %100 arasında olup yüzdeyi anlık olarak gösterir.',
        },
        {
          titre: 'Açıyı ve rengi seçin',
          texte:
            'Açı için Çapraz, Yatay, Dikey ya da Özel; gri, altın rengi, kırmızı ya da özel bir renk; gerekirse kalın veya italik olacak şekilde Helvetica, Times ya da Courier; dokuz konumdan biri ya da Mozaik.',
        },
        {
          titre: '«Filigranı uygula»ya tıklayın',
          texte:
            'Filigran, tüm sayfalara ya da «Sayfalar» alanında belirtilenlere, içeriğin üzerine veya «İçeriğin altına» eklenir.',
        },
      ],
      note:
        'Neredeyse dikey bir açı, köşe konumuyla birleştiğinde uzun bir metnin sayfadan taşmasına yol açabilir: sonucu kontrol edin ya da merkezi bir konumu tercih edin.',
    },
    id: {
      titre: 'Cara menambahkan tanda air ke PDF, langkah demi langkah',
      intro:
        'Teks atau gambar, dengan ukuran, opasitas, sudut, warna, font, posisi, dan lapisan yang dapat diatur, ditempatkan pada halaman terpilih, langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Seret berkas ke area unggah, atau klik untuk memilihnya.',
        },
        {
          titre: 'Masukkan teks tanda air',
          texte:
            'Sebuah teks baku («RAHASIA») diusulkan; ganti dengan teks pilihan Anda, atau biarkan apa adanya.',
        },
        {
          titre: 'Atur ukuran dan opasitas',
          texte:
            'Ukuran berkisar dari 12 hingga 144 poin; penggeser opasitas berkisar dari 5 hingga 100 %, dengan persentase ditampilkan secara langsung.',
        },
        {
          titre: 'Pilih sudut dan warna',
          texte:
            'Diagonal, Horizontal, Vertikal, atau Bebas untuk sudutnya; abu-abu, emas, merah, atau warna khusus; Helvetica, Times, atau Courier, tebal atau miring jika perlu; salah satu dari sembilan posisi atau Mosaik.',
        },
        {
          titre: 'Klik «Terapkan tanda air»',
          texte:
            'Tanda air disisipkan pada semua halaman, atau pada halaman yang ditentukan di kolom «Halaman», di atas isi atau «Di bawah isi».',
        },
      ],
      note:
        'Sudut yang mendekati vertikal digabungkan dengan posisi sudut dapat membuat teks yang panjang melampaui batas halaman: periksa hasilnya, atau pilih posisi tengah.',
    },
    nl: {
      titre: 'Hoe u een watermerk aan een PDF toevoegt, stap voor stap',
      intro:
        'Een tekst of afbeelding, met instelbare grootte, dekking, hoek, kleur, lettertype, positie en laag, wordt op de gekozen pagina’s geplaatst, rechtstreeks in uw browser.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te kiezen.',
        },
        {
          titre: 'Typ de tekst van het watermerk',
          texte:
            'Er wordt een standaardtekst voorgesteld («VERTROUWELIJK»); vervang deze door wat u wilt, of laat hem staan.',
        },
        {
          titre: 'Pas de grootte en dekking aan',
          texte:
            'De grootte loopt van 12 tot 144 punten; de schuifregelaar voor dekking loopt van 5 tot 100%, met het percentage in real time weergegeven.',
        },
        {
          titre: 'Kies de hoek en de kleur',
          texte:
            'Diagonaal, Horizontaal, Verticaal of Aangepast voor de hoek; grijs, goud, rood of een aangepaste kleur; Helvetica, Times of Courier, vet of cursief indien gewenst; een van de negen posities of Mozaïek.',
        },
        {
          titre: 'Klik op «Watermerk toepassen»',
          texte:
            'Het watermerk wordt op alle pagina’s ingevoegd, of op de pagina’s uit het veld «Pagina’s», boven op de inhoud of «Onder de inhoud».',
        },
      ],
      note:
        'Een bijna verticale hoek gecombineerd met een hoekpositie kan een lange tekst buiten de pagina laten vallen: controleer het resultaat of geef de voorkeur aan een middenpositie.',
    },
    vi: {
      titre: 'Cách thêm hình mờ vào một PDF, từng bước',
      intro:
        'Một đoạn văn bản hoặc một hình ảnh, có thể điều chỉnh cỡ, độ mờ, góc, màu sắc, phông chữ, vị trí và lớp, được đặt lên các trang bạn chọn, ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte: 'Kéo tệp vào khu vực tải lên, hoặc nhấp để chọn tệp.',
        },
        {
          titre: 'Nhập văn bản của hình mờ',
          texte:
            'Một văn bản mặc định (“BẢO MẬT”) được đề xuất sẵn; thay bằng văn bản bạn chọn, hoặc giữ nguyên như vậy.',
        },
        {
          titre: 'Điều chỉnh cỡ và độ mờ',
          texte:
            'Cỡ chữ dao động từ 12 đến 144 điểm; thanh trượt độ mờ từ 5 đến 100%, với tỷ lệ phần trăm hiển thị theo thời gian thực.',
        },
        {
          titre: 'Chọn góc và màu sắc',
          texte:
            'Chéo, Ngang, Dọc hoặc Tùy chỉnh cho góc; xám, vàng kim, đỏ hoặc một màu tùy chọn; Helvetica, Times hoặc Courier, in đậm hoặc in nghiêng nếu cần; một trong chín vị trí hoặc kiểu Lặp kín trang.',
        },
        {
          titre: 'Nhấp vào “Áp dụng hình mờ”',
          texte:
            'Hình mờ được đóng lên mọi trang, hoặc lên các trang trong ô “Trang”, phía trên nội dung hoặc “Phía dưới nội dung”.',
        },
      ],
      note:
        'Một góc gần như thẳng đứng kết hợp với vị trí ở góc trang có thể khiến một văn bản dài tràn ra ngoài trang: hãy kiểm tra kết quả, hoặc ưu tiên một vị trí ở giữa.',
    },
  },

  superposer: {
    fr: {
      titre: 'Comment superposer deux PDF, étape par étape',
      intro:
        'Un second PDF — papier à en-tête, cadre ou tampon — se superpose à toutes les pages d’un document, directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le document de base et le calque',
          texte:
            'Deux zones de dépôt distinctes accueillent chaque fichier ; le nombre de pages de chacun s’affiche une fois chargé.',
        },
        {
          titre: 'Choisissez la position',
          texte:
            '« Par-dessus » ou « En dessous » ; une indication sous le réglage suggère lequel convient à un papier à en-tête ou à un tampon. Le calque est toujours mis à l’échelle pour tenir dans la page et centré.',
        },
        {
          titre: 'Choisissez le mode du calque, si besoin',
          texte:
            'Quand le calque compte plusieurs pages, un réglage apparaît : « Répéter la première page » ou « Page à page ».',
        },
        {
          titre: 'Cliquez sur « Superposer »',
          texte: 'La superposition s’applique en une fois à toutes les pages du document de base.',
        },
      ],
      note: 'Si l’un des deux fichiers est protégé par mot de passe, le message d’erreur affiché désigne toujours le document de base, même quand c’est le calque qui pose problème.',
    },
    de: {
      titre: 'Zwei PDF überlagern: Schritt für Schritt',
      intro:
        'Ein zweites PDF — Briefpapier, Rahmen oder Stempel — wird über alle Seiten eines Dokuments gelegt, direkt in Ihrem Browser.',
      steps: [
        {
          titre: 'Legen Sie Basisdokument und Ebene ab',
          texte:
            'Zwei getrennte Ablagefelder nehmen je eine Datei auf; die Seitenzahl jeder Datei erscheint, sobald sie geladen ist.',
        },
        {
          titre: 'Wählen Sie die Position',
          texte:
            '«Darüber» oder «Darunter»; ein Hinweis unter der Einstellung schlägt vor, was sich für Briefpapier oder einen Stempel eignet. Die Ebene wird stets so skaliert, dass sie auf die Seite passt, und zentriert.',
        },
        {
          titre: 'Wählen Sie bei Bedarf den Ebenenmodus',
          texte:
            'Hat die Ebene mehrere Seiten, erscheint eine Option: «Erste Seite wiederholen» oder «Seite für Seite».',
        },
        {
          titre: 'Klicken Sie auf «Überlagern»',
          texte:
            'Die Überlagerung wird auf einmal auf alle Seiten des Basisdokuments angewendet.',
        },
      ],
      note: 'Ist eine der beiden Dateien passwortgeschützt, nennt die Fehlermeldung stets das Basisdokument, selbst wenn eigentlich die Ebene das Problem ist.',
    },
    it: {
      titre: 'Come sovrapporre due PDF, passo dopo passo',
      intro:
        'Un secondo PDF — carta intestata, cornice o timbro — viene sovrapposto a tutte le pagine di un documento, direttamente nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il documento di base e il livello',
          texte:
            'Due aree di deposito distinte accolgono ciascun file; il numero di pagine di ognuno appare una volta caricato.',
        },
        {
          titre: 'Scelga la posizione',
          texte:
            '«Sopra» oppure «Sotto»; un’indicazione sotto il campo suggerisce cosa conviene per una carta intestata o per un timbro. Il livello viene sempre ridimensionato per stare nella pagina e centrato.',
        },
        {
          titre: 'Scelga la modalità del livello, se necessario',
          texte:
            'Quando il livello ha più pagine, appare un’opzione: «Ripeti la prima pagina» oppure «Pagina per pagina».',
        },
        {
          titre: 'Clicchi su «Sovrapponga»',
          texte: 'La sovrapposizione si applica in un’unica volta a tutte le pagine del documento di base.',
        },
      ],
      note: 'Se uno dei due file è protetto da password, il messaggio d’errore indica sempre il documento di base, anche quando il problema riguarda il livello.',
    },
    en: {
      titre: 'How to overlay two PDFs, step by step',
      intro:
        'A second PDF — letterhead, a frame, or a stamp — is layered onto every page of a document, directly in your browser.',
      steps: [
        {
          titre: 'Drop in the base document and the layer',
          texte:
            'Two separate drop areas each take one file; each one’s page count appears once it is loaded.',
        },
        {
          titre: 'Choose the position',
          texte:
            '“On top” or “Underneath”; a note under the setting suggests which suits letterhead or a stamp. The layer is always scaled to fit the page and centered.',
        },
        {
          titre: 'Choose the layer mode, if needed',
          texte:
            'When the layer has more than one page, a setting appears: “Repeat the first page” or “Page by page”.',
        },
        {
          titre: 'Click “Overlay”',
          texte: 'The overlay is applied at once to every page of the base document.',
        },
      ],
      note: 'If either file is password-protected, the error message always names the base document, even when the layer is actually the one at fault.',
    },
    es: {
      titre: 'Cómo superponer dos PDF, paso a paso',
      intro:
        'Un segundo PDF — papel con membrete, marco o sello — se superpone a todas las páginas de un documento, directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el documento base y la capa',
          texte:
            'Dos zonas de depósito distintas reciben cada archivo; el número de páginas de cada uno se muestra una vez cargado.',
        },
        {
          titre: 'Elija la posición',
          texte:
            '«Encima» o «Debajo»; una indicación bajo el ajuste sugiere cuál conviene para un papel con membrete o para un sello. La capa siempre se escala para caber en la página y se centra.',
        },
        {
          titre: 'Elija el modo de la capa, si es necesario',
          texte:
            'Cuando la capa tiene varias páginas, aparece un ajuste: «Repetir la primera página» o «Página por página».',
        },
        {
          titre: 'Haga clic en «Superponer»',
          texte: 'La superposición se aplica de una sola vez a todas las páginas del documento base.',
        },
      ],
      note: 'Si alguno de los dos archivos está protegido con contraseña, el mensaje de error mostrado siempre señala al documento base, aunque el problema esté en la capa.',
    },
    pt: {
      titre: 'Como sobrepor dois PDF, passo a passo',
      intro:
        'Um segundo PDF — papel timbrado, moldura ou carimbo — é sobreposto a todas as páginas de um documento, diretamente no seu navegador.',
      steps: [
        {
          titre: 'Envie o documento base e a camada',
          texte:
            'Duas zonas de depósito distintas recebem cada arquivo; o número de páginas de cada um é exibido depois de carregado.',
        },
        {
          titre: 'Escolha a posição',
          texte:
            '«Por cima» ou «Por baixo»; uma indicação embaixo do ajuste sugere qual convém para um papel timbrado ou para um carimbo. A camada é sempre escalada para caber na página e centralizada.',
        },
        {
          titre: 'Escolha o modo da camada, se necessário',
          texte:
            'Quando a camada tem várias páginas, aparece um ajuste: «Repetir a primeira página» ou «Página por página».',
        },
        {
          titre: 'Clique em «Sobrepor»',
          texte: 'A sobreposição é aplicada de uma só vez a todas as páginas do documento base.',
        },
      ],
      note: 'Se algum dos dois arquivos estiver protegido por senha, a mensagem de erro exibida sempre aponta o documento base, mesmo que o problema esteja na camada.',
    },
    hi: {
      titre: 'दो PDF कैसे ओवरले करें, चरण-दर-चरण',
      intro:
        'कोई दूसरी PDF — लेटरहेड, फ़्रेम या मुहर — किसी दस्तावेज़ के सभी पृष्ठों पर चढ़ाई जाती है, सीधे आपके ब्राउज़र में।',
      steps: [
        {
          titre: 'मूल दस्तावेज़ और परत छोड़ें',
          texte:
            'दो अलग छोड़ने वाले क्षेत्र हर फ़ाइल को लेते हैं; लोड होने के बाद हर एक के पृष्ठों की संख्या दिखती है।',
        },
        {
          titre: 'स्थिति चुनें',
          texte:
            '“ऊपर” या “नीचे”; सेटिंग के नीचे एक संकेत बताता है कि लेटरहेड या मुहर के लिए कौन-सा ठीक है। परत को हमेशा पृष्ठ में समाने लायक स्केल करके बीच में रखा जाता है।',
        },
        {
          titre: 'ज़रूरत हो तो परत का मोड चुनें',
          texte:
            'जब परत में कई पृष्ठ हों, तब एक सेटिंग दिखती है: “पहला पृष्ठ दोहराएँ” या “पृष्ठ-दर-पृष्ठ”।',
        },
        {
          titre: '“ओवरले करें” पर क्लिक करें',
          texte: 'ओवरले मूल दस्तावेज़ के सभी पृष्ठों पर एक साथ लागू होता है।',
        },
      ],
      note: 'अगर दोनों में से कोई फ़ाइल पासवर्ड से सुरक्षित है, तो दिखाया गया त्रुटि-संदेश हमेशा मूल दस्तावेज़ का नाम बताता है, भले ही समस्या परत की हो।',
    },
    ar: {
      titre: 'كيف تراكب ملفي PDF، خطوة بخطوة',
      intro:
        'يُراكَب ملف PDF ثانٍ — ورقة بترويسة أو إطار أو ختم — على كل صفحات مستند، مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت المستند الأساسي والطبقة',
          texte:
            'تستقبل منطقتا إفلات منفصلتان كل ملف؛ ويظهر عدد صفحات كل منهما بعد تحميله.',
        },
        {
          titre: 'اختر الموضع',
          texte:
            '«فوق» أو «تحت»؛ وتوحي إشارة تحت الضبط بأيهما يناسب ورقة بترويسة أو ختمًا. وتُغيَّر الطبقة دائمًا إلى مقياس يتسع في الصفحة وتُوسَّط.',
        },
        {
          titre: 'اختر وضع الطبقة، عند الحاجة',
          texte:
            'عندما تضم الطبقة عدة صفحات، يظهر ضبط: «تكرار الصفحة الأولى» أو «صفحة بصفحة».',
        },
        {
          titre: 'انقر على «تراكب»',
          texte: 'يُطبَّق التراكب دفعة واحدة على كل صفحات المستند الأساسي.',
        },
      ],
      note: 'إذا كان أحد الملفين محميًا بكلمة مرور، فإن رسالة الخطأ المعروضة تشير دائمًا إلى المستند الأساسي، حتى حين تكون الطبقة هي المشكلة.',
    },
    th: {
      titre: 'วิธีซ้อน PDF สองไฟล์ทีละขั้นตอน',
      intro:
        'PDF ไฟล์ที่สอง ไม่ว่าจะเป็นกระดาษหัวจดหมาย กรอบ หรือตราประทับ ซ้อนทับทุกหน้าของเอกสาร โดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วางเอกสารหลักและเลเยอร์',
          texte:
            'มีพื้นที่วางไฟล์แยกกันสองแห่งสำหรับแต่ละไฟล์ จำนวนหน้าของแต่ละไฟล์จะแสดงเมื่อโหลดเสร็จ',
        },
        {
          titre: 'เลือกตำแหน่ง',
          texte:
            '“ทับด้านบน” หรือ “รองด้านล่าง” คำแนะนำใต้การตั้งค่าบอกว่าแบบใดเหมาะกับกระดาษหัวจดหมายหรือตราประทับ เลเยอร์จะถูกปรับสัดส่วนให้พอดีหน้าและวางกึ่งกลางเสมอ',
        },
        {
          titre: 'เลือกโหมดของเลเยอร์ หากต้องการ',
          texte:
            'เมื่อเลเยอร์มีหลายหน้า จะมีการตั้งค่าปรากฏขึ้น คือ “ใช้หน้าแรกซ้ำ” หรือ “ทีละหน้า”',
        },
        {
          titre: 'คลิก “ซ้อน”',
          texte: 'การซ้อนมีผลกับทุกหน้าของเอกสารหลักในครั้งเดียว',
        },
      ],
      note: 'หากไฟล์ใดไฟล์หนึ่งป้องกันด้วยรหัสผ่าน ข้อความผิดพลาดที่แสดงจะชี้ไปที่เอกสารหลักเสมอ แม้ว่าปัญหาจะอยู่ที่เลเยอร์ก็ตาม',
    },
    ja: {
      titre: '2つのPDFを重ねる手順',
      intro:
        '2つ目のPDF（レターヘッド、枠、スタンプ）を、ドキュメントのすべてのページに重ねます。お使いのブラウザー内で直接行われます。',
      steps: [
        {
          titre: '元のドキュメントと、レイヤーを送る',
          texte:
            '2つの別々のドロップ領域が、それぞれのファイルを受け取ります。読み込まれると、それぞれのページ数が表示されます。',
        },
        {
          titre: '位置を選ぶ',
          texte:
            '「上に重ねる」または「下に敷く」です。設定の下の説明が、レターヘッドにはどちら、スタンプにはどちらが向いているかを示します。レイヤーは、常にページに収まるよう拡大縮小され、中央に配置されます。',
        },
        {
          titre: '必要なら、レイヤーのモードを選ぶ',
          texte:
            'レイヤーに複数のページがある場合は、設定が表示されます。「最初のページを繰り返す」または「ページごとに対応」です。',
        },
        {
          titre: '「重ねる」をクリックする',
          texte: '重ね合わせは、元のドキュメントのすべてのページに、一度に適用されます。',
        },
      ],
      note: '2つのファイルのどちらかがパスワードで保護されている場合、表示されるエラーメッセージは、問題がレイヤー側にあっても、常に元のドキュメントを指します。',
    },
    uk: {
      titre: 'Як накласти два PDF, крок за кроком',
      intro:
        'Другий PDF (фірмовий бланк, рамка чи штамп) накладається на всі сторінки документа безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть базовий документ і шар',
          texte:
            'Дві окремі зони перетягування приймають кожен файл; кількість сторінок кожного зʼявляється після завантаження.',
        },
        {
          titre: 'Оберіть положення',
          texte:
            '«Поверх» чи «Під»; підказка під налаштуванням радить, яке підходить для фірмового бланка чи штампа. Шар завжди масштабується, щоб поміститися на сторінці, і центрується.',
        },
        {
          titre: 'За потреби оберіть режим шару',
          texte:
            'Коли шар має кілька сторінок, зʼявляється налаштування: «Повторювати першу сторінку» чи «Сторінка за сторінкою».',
        },
        {
          titre: 'Натисніть «Накласти»',
          texte: 'Накладання застосовується одразу до всіх сторінок базового документа.',
        },
      ],
      note: 'Якщо один із двох файлів захищено паролем, показане повідомлення про помилку завжди вказує на базовий документ, навіть коли проблема в шарі.',
    },
    ko: {
      titre: 'PDF 두 개를 겹치는 방법, 단계별 안내',
      intro:
        '두 번째 PDF(레터헤드, 테두리 또는 스탬프)가 문서의 모든 페이지에 브라우저에서 바로 겹쳐집니다.',
      steps: [
        {
          titre: '기본 문서와 레이어를 올리세요',
          texte:
            '서로 다른 두 개의 놓는 영역이 각각의 파일을 받으며, 불러온 뒤에 각 파일의 페이지 수가 표시됩니다.',
        },
        {
          titre: '위치를 선택하세요',
          texte:
            '「위에」 또는 「아래에」 중에서 고릅니다. 설정 아래의 안내가 레터헤드나 스탬프에는 어느 쪽이 알맞은지 알려 줍니다. 레이어는 항상 페이지에 맞게 배율이 조정되고 가운데에 놓입니다.',
        },
        {
          titre: '필요하면 레이어 모드를 선택하세요',
          texte:
            '레이어가 여러 페이지일 때 설정이 나타납니다: 「첫 페이지 반복」 또는 「페이지별로」입니다.',
        },
        {
          titre: '「겹치기」를 클릭하세요',
          texte: '겹치기는 기본 문서의 모든 페이지에 한 번에 적용됩니다.',
        },
      ],
      note: '두 파일 중 하나가 비밀번호로 보호되어 있으면, 문제가 레이어에 있더라도 표시되는 오류 메시지는 항상 기본 문서를 가리킵니다.',
    },
    ru: {
      titre: 'Как наложить два PDF, шаг за шагом',
      intro:
        'Второй PDF — фирменный бланк, рамка или штамп — накладывается на все страницы документа прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите основной документ и слой',
          texte:
            'Для каждого файла есть отдельная область загрузки; число страниц каждого показывается после загрузки.',
        },
        {
          titre: 'Выберите положение',
          texte:
            '«Поверх» или «Под»; подсказка под настройкой подсказывает, что подходит для фирменного бланка или штампа. Слой всегда масштабируется, чтобы поместиться на странице, и центрируется.',
        },
        {
          titre: 'При необходимости выберите режим слоя',
          texte:
            'Когда в слое несколько страниц, появляется настройка: «Повторять первую страницу» или «Страница за страницей».',
        },
        {
          titre: 'Нажмите «Наложить»',
          texte: 'Наложение применяется сразу ко всем страницам основного документа.',
        },
      ],
      note: 'Если один из двух файлов защищён паролем, сообщение об ошибке всегда указывает на основной документ, даже когда проблема со слоем.',
    },
    zh: {
      titre: '如何叠加两个 PDF，一步一步来',
      intro:
        '第二个 PDF——信笺抬头、边框或印章——会直接在您的浏览器中，叠加到文档的所有页面上。',
      steps: [
        {
          titre: '放入基础文档和图层',
          texte:
            '两个独立的放置区分别接收各自的文件；每个文件加载之后，会显示其页数。',
        },
        {
          titre: '选择位置',
          texte:
            '“在上方”或“在下方”；设置下方的一条提示，会建议哪一种适合信笺抬头或印章。图层始终会被缩放到能放进页面，并居中。',
        },
        {
          titre: '如有需要，选择图层的模式',
          texte:
            '当图层有多页时，会出现一项设置：“重复第一页”或“逐页对应”。',
        },
        {
          titre: '点击“叠加”',
          texte: '叠加会一次性应用到基础文档的所有页面。',
        },
      ],
      note: '如果两个文件中有一个受密码保护，显示的错误消息始终指向基础文档，即使出问题的是图层。',
    },
    pl: {
      titre: 'Jak nałożyć dwa pliki PDF, krok po kroku',
      intro:
        'Drugi plik PDF — papier firmowy, ramka albo pieczątka — zostaje nałożony na wszystkie strony dokumentu, bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij dokument bazowy i warstwę',
          texte:
            'Dwie osobne strefy upuszczania odbierają każdy plik; liczba stron każdego z nich jest wyświetlana po wczytaniu.',
        },
        {
          titre: 'Wybierz pozycję',
          texte:
            '„Na wierzchu” albo „Pod spodem”; wskazówka pod ustawieniem sugeruje, co pasuje do papieru firmowego, a co do pieczątki. Warstwa jest zawsze skalowana, by zmieścić się na stronie, i wyśrodkowana.',
        },
        {
          titre: 'W razie potrzeby wybierz tryb warstwy',
          texte:
            'Gdy warstwa ma kilka stron, pojawia się ustawienie: „Powtarzaj pierwszą stronę” albo „Strona po stronie”.',
        },
        {
          titre: 'Kliknij „Nałóż”',
          texte: 'Nałożenie jest stosowane od razu do wszystkich stron dokumentu bazowego.',
        },
      ],
      note: 'Jeśli jeden z dwóch plików jest zabezpieczony hasłem, wyświetlony komunikat błędu zawsze wskazuje dokument bazowy, nawet jeśli problem dotyczy warstwy.',
    },
    tr: {
      titre: 'İki PDF nasıl üst üste bindirilir, adım adım',
      intro:
        'İkinci bir PDF — antetli kâğıt, çerçeve ya da damga — bir belgenin tüm sayfalarının üzerine, doğrudan tarayıcınızda bindirilir.',
      steps: [
        {
          titre: 'Ana belgeyi ve katmanı yükleyin',
          texte:
            'İki ayrı bırakma alanı her bir dosyayı alır; her biri yüklendikten sonra sayfa sayısı görüntülenir.',
        },
        {
          titre: 'Konumu seçin',
          texte:
            '«Üstte» ya da «Altta»; ayarın altındaki bir ipucu, antetli kâğıt için mi yoksa damga için mi hangisinin uygun olduğunu önerir. Katman her zaman sayfaya sığacak şekilde ölçeklenir ve ortalanır.',
        },
        {
          titre: 'Gerekirse katman modunu seçin',
          texte:
            'Katmanın birden fazla sayfası olduğunda bir ayar görünür: «İlk sayfayı tekrarla» ya da «Sayfa sayfa».',
        },
        {
          titre: '«Üst üste bindir»e tıklayın',
          texte: 'Bindirme, ana belgenin tüm sayfalarına tek seferde uygulanır.',
        },
      ],
      note: 'İki dosyadan biri parola korumalıysa görüntülenen hata mesajı, sorun katmanda olsa bile her zaman ana belgeyi işaret eder.',
    },
    id: {
      titre: 'Cara menumpangkan dua PDF, langkah demi langkah',
      intro:
        'PDF kedua — kop surat, bingkai, atau stempel — ditumpangkan pada semua halaman sebuah dokumen, langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah dokumen dasar dan lapisannya',
          texte:
            'Dua area unggah terpisah menerima masing-masing berkas; jumlah halaman keduanya ditampilkan setelah dimuat.',
        },
        {
          titre: 'Pilih posisinya',
          texte:
            '«Di atas» atau «Di bawah»; sebuah petunjuk di bawah pengaturan menyarankan mana yang cocok untuk kop surat atau stempel. Lapisan selalu diskalakan agar muat dalam halaman dan ditengahkan.',
        },
        {
          titre: 'Pilih mode lapisan, jika perlu',
          texte:
            'Ketika lapisan memiliki beberapa halaman, sebuah pengaturan muncul: «Ulangi halaman pertama» atau «Halaman per halaman».',
        },
        {
          titre: 'Klik «Tumpangkan»',
          texte:
            'Penumpangan diterapkan sekaligus ke semua halaman dokumen dasar.',
        },
      ],
      note:
        'Jika salah satu dari kedua berkas dilindungi kata sandi, pesan kesalahan yang ditampilkan selalu menunjuk dokumen dasar, bahkan ketika sebenarnya lapisanlah yang bermasalah.',
    },
    nl: {
      titre: 'Hoe u twee PDF’s over elkaar legt, stap voor stap',
      intro:
        'Een tweede PDF — briefpapier, kader of stempel — wordt over alle pagina’s van een document gelegd, rechtstreeks in uw browser.',
      steps: [
        {
          titre: 'Stuur het basisdocument en de laag',
          texte:
            'Twee aparte invoervakken ontvangen elk bestand; het aantal pagina’s van elk wordt getoond zodra het is geladen.',
        },
        {
          titre: 'Kies de positie',
          texte:
            '«Erboven» of «Eronder»; een aanwijzing onder de instelling suggereert wat geschikt is voor briefpapier of voor een stempel. De laag wordt altijd geschaald om op de pagina te passen en gecentreerd.',
        },
        {
          titre: 'Kies de modus van de laag, indien nodig',
          texte:
            'Heeft de laag meerdere pagina’s, dan verschijnt een instelling: «Eerste pagina herhalen» of «Pagina voor pagina».',
        },
        {
          titre: 'Klik op «Over elkaar leggen»',
          texte:
            'De overlay wordt in één keer toegepast op alle pagina’s van het basisdocument.',
        },
      ],
      note:
        'Is een van beide bestanden met een wachtwoord beveiligd, dan wijst de weergegeven foutmelding altijd naar het basisdocument, ook al ligt het probleem bij de laag.',
    },
    vi: {
      titre: 'Cách chồng hai PDF lên nhau, từng bước',
      intro:
        'Một PDF thứ hai — giấy tiêu đề, khung viền hoặc con dấu — được chồng lên mọi trang của một tài liệu, ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải tài liệu gốc và lớp chồng lên',
          texte:
            'Hai khu vực tải lên riêng biệt, mỗi khu vực nhận một tệp; số trang của mỗi tệp hiện ra ngay khi tải xong.',
        },
        {
          titre: 'Chọn vị trí',
          texte:
            '“Phía trên” hoặc “Phía dưới”; một gợi ý dưới thiết lập cho biết lựa chọn nào phù hợp với giấy tiêu đề hoặc con dấu. Lớp chồng luôn được co giãn để vừa trang và được căn giữa.',
        },
        {
          titre: 'Chọn chế độ của lớp chồng, nếu cần',
          texte:
            'Khi lớp chồng có nhiều trang, một thiết lập sẽ xuất hiện: “Lặp lại trang đầu tiên” hoặc “Từng trang một”.',
        },
        {
          titre: 'Nhấp vào “Chồng lớp”',
          texte: 'Việc chồng lớp được áp dụng cùng lúc cho mọi trang của tài liệu gốc.',
        },
      ],
      note: 'Nếu một trong hai tệp được bảo vệ bằng mật khẩu, thông báo lỗi hiển thị luôn chỉ đích danh tài liệu gốc, ngay cả khi chính lớp chồng mới là nguyên nhân gây lỗi.',
    },
  },

  numeroter: {
    fr: {
      titre: 'Comment numéroter les pages d’un PDF, étape par étape',
      intro:
        'Un numéro est inséré sur chaque page à partir d’un point de départ choisi, directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte: 'Glissez le fichier dans la zone de dépôt, ou cliquez pour le choisir.',
        },
        {
          titre: 'Choisissez la position',
          texte:
            'Six positions : en haut ou en bas, à gauche, au centre ou à droite. La « Marge » règle la distance au bord en millimètres, et « Pages en vis-à-vis » met les pages paires en miroir.',
        },
        {
          titre: 'Choisissez le format',
          texte:
            '« 1 », « 1 / N », « Page 1 sur N » ou « Personnalisé », où {n} devient le numéro et {total} le nombre de pages du document ; police Helvetica, Times ou Courier, couleur libre.',
        },
        {
          titre: 'Réglez la taille et le point de départ',
          texte:
            'La taille va de 6 à 48 points ; « Commencer à la page » laisse les pages précédentes sans numéro, et « Premier numéro » choisit le chiffre affiché sur cette première page numérotée.',
        },
        {
          titre: 'Cliquez sur « Numéroter les pages »',
          texte: 'Le numéro s’insère sur chaque page concernée, jusqu’à la fin du document.',
        },
      ],
      note: 'Le champ « Premier numéro » accepte de taper 0, mais le fichier généré commence toujours à 1 au minimum : ce n’est pas un moyen de numéroter à partir de zéro.',
    },
    de: {
      titre: 'PDF-Seiten nummerieren: Schritt für Schritt',
      intro:
        'Auf jeder Seite wird ab einem gewählten Startpunkt eine Nummer eingefügt, direkt in Ihrem Browser.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte: 'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie auszuwählen.',
        },
        {
          titre: 'Wählen Sie die Position',
          texte:
            'Sechs Positionen: oben oder unten, links, Mitte oder rechts. Der «Rand» legt den Abstand zur Kante in Millimetern fest, und «Gegenüberliegende Seiten» spiegelt die geraden Seiten.',
        },
        {
          titre: 'Wählen Sie das Format',
          texte:
            '«1», «1 / N», «Seite 1 von N» oder «Benutzerdefiniert», wobei {n} zur Nummer und {total} zur Seitenzahl des Dokuments wird; Schrift Helvetica, Times oder Courier, freie Farbe.',
        },
        {
          titre: 'Stellen Sie Grösse und Startpunkt ein',
          texte:
            'Die Grösse reicht von 6 bis 48 Punkt; «Beginnen ab Seite» lässt die vorherigen Seiten ohne Nummer, und «Erste Nummer» bestimmt die Zahl auf dieser ersten nummerierten Seite.',
        },
        {
          titre: 'Klicken Sie auf «Seiten nummerieren»',
          texte: 'Die Nummer wird auf jeder betroffenen Seite eingefügt, bis zum Ende des Dokuments.',
        },
      ],
      note: 'Das Feld «Erste Nummer» lässt die Eingabe von 0 zu, doch die erzeugte Datei beginnt stets mindestens bei 1: Ein Start bei null ist damit nicht möglich.',
    },
    it: {
      titre: 'Come numerare le pagine di un PDF, passo dopo passo',
      intro:
        'Un numero viene inserito su ogni pagina a partire da un punto di partenza scelto, direttamente nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte: 'Trascini il file nell’area di deposito, oppure clicchi per sceglierlo.',
        },
        {
          titre: 'Scelga la posizione',
          texte:
            'Sei posizioni: in alto o in basso, a sinistra, al centro o a destra. Il «Margine» regola la distanza dal bordo in millimetri, e «Pagine affiancate» mette in specchio le pagine pari.',
        },
        {
          titre: 'Scelga il formato',
          texte:
            '«1», «1 / N», «Pagina 1 di N» o «Personalizzato», dove {n} diventa il numero e {total} il numero di pagine del documento; carattere Helvetica, Times o Courier, colore libero.',
        },
        {
          titre: 'Regoli dimensione e punto di partenza',
          texte:
            'La dimensione va da 6 a 48 punti; «Inizia dalla pagina» lascia senza numero le pagine precedenti, e «Primo numero» sceglie la cifra mostrata su questa prima pagina numerata.',
        },
        {
          titre: 'Clicchi su «Numera le pagine»',
          texte: 'Il numero viene inserito su ogni pagina interessata, fino alla fine del documento.',
        },
      ],
      note: 'Il campo «Primo numero» accetta di digitare 0, ma il file generato inizia sempre almeno da 1: non è un modo per numerare a partire da zero.',
    },
    en: {
      titre: 'How to number the pages of a PDF, step by step',
      intro:
        'A number is inserted on every page from a chosen starting point, directly in your browser.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte: 'Drag the file onto the drop area, or click to choose it.',
        },
        {
          titre: 'Choose the position',
          texte:
            'Six positions: top or bottom, left, centre or right. “Margin” sets the distance from the edge in millimetres, and “Facing pages” mirrors the even pages.',
        },
        {
          titre: 'Choose the format',
          texte:
            '“1”, “1 / N”, “Page 1 of N” or “Custom”, where {n} becomes the number and {total} the document’s page count; Helvetica, Times or Courier, any colour.',
        },
        {
          titre: 'Set the size and the starting point',
          texte:
            'Size ranges from 6 to 48 points; “Start at page” leaves the earlier pages unnumbered, and “First number” picks the digit shown on that first numbered page.',
        },
        {
          titre: 'Click “Number the pages”',
          texte: 'The number is inserted on every page from there to the end of the document.',
        },
      ],
      note: 'The “First number” field accepts typing 0, but the generated file always starts at 1 at the very least — it is not a way to number from zero.',
    },
    es: {
      titre: 'Cómo numerar las páginas de un PDF, paso a paso',
      intro:
        'Se inserta un número en cada página a partir de un punto de partida elegido, directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte: 'Arrastre el archivo a la zona de depósito, o haga clic para elegirlo.',
        },
        {
          titre: 'Elija la posición',
          texte:
            'Seis posiciones: arriba o abajo, a la izquierda, en el centro o a la derecha. El «Margen» ajusta la distancia al borde en milímetros, y «Páginas enfrentadas» refleja las páginas pares.',
        },
        {
          titre: 'Elija el formato',
          texte:
            '«1», «1 / N», «Página 1 de N» o «Personalizado», donde {n} se convierte en el número y {total} en el número de páginas del documento; fuente Helvetica, Times o Courier, color libre.',
        },
        {
          titre: 'Ajuste el tamaño y el punto de partida',
          texte:
            'El tamaño va de 6 a 48 puntos; «Comenzar en la página» deja sin número las páginas anteriores, y «Primer número» elige la cifra mostrada en esa primera página numerada.',
        },
        {
          titre: 'Haga clic en «Numerar las páginas»',
          texte: 'El número se inserta en cada página correspondiente, hasta el final del documento.',
        },
      ],
      note: 'El campo «Primer número» permite escribir 0, pero el archivo generado siempre empieza como mínimo en 1: no es una forma de numerar desde cero.',
    },
    pt: {
      titre: 'Como numerar as páginas de um PDF, passo a passo',
      intro:
        'Um número é inserido em cada página a partir de um ponto de partida escolhido, diretamente no seu navegador.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte: 'Arraste o arquivo para a zona de depósito, ou clique para escolhê-lo.',
        },
        {
          titre: 'Escolha a posição',
          texte:
            'Seis posições: em cima ou embaixo, à esquerda, no centro ou à direita. A «Margem» ajusta a distância até a borda em milímetros, e «Páginas frente a frente» espelha as páginas pares.',
        },
        {
          titre: 'Escolha o formato',
          texte:
            '«1», «1 / N», «Página 1 de N» ou «Personalizado», em que {n} vira o número e {total} o número de páginas do documento; fonte Helvetica, Times ou Courier, cor livre.',
        },
        {
          titre: 'Ajuste o tamanho e o ponto de partida',
          texte:
            'O tamanho vai de 6 a 48 pontos; «Começar na página» deixa sem número as páginas anteriores, e «Primeiro número» escolhe o algarismo exibido nessa primeira página numerada.',
        },
        {
          titre: 'Clique em «Numerar as páginas»',
          texte: 'O número é inserido em cada página correspondente, até o fim do documento.',
        },
      ],
      note: 'O campo «Primeiro número» permite digitar 0, mas o arquivo gerado sempre começa no mínimo em 1: não é uma forma de numerar a partir de zero.',
    },
    hi: {
      titre: 'PDF के पृष्ठों पर नंबर कैसे डालें, चरण-दर-चरण',
      intro:
        'चुने हुए शुरुआती बिंदु से हर पृष्ठ पर एक नंबर डाला जाता है, सीधे आपके ब्राउज़र में।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte: 'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे चुनने के लिए क्लिक करें।',
        },
        {
          titre: 'स्थिति चुनें',
          texte:
            'छह स्थितियाँ: ऊपर या नीचे, बाएँ, बीच में या दाएँ। “हाशिया” किनारे से दूरी मिलीमीटर में तय करता है, और “आमने-सामने के पृष्ठ” सम पृष्ठों को प्रतिबिंबित स्थिति में रखता है।',
        },
        {
          titre: 'फ़ॉर्मेट चुनें',
          texte:
            '“1”, “1 / N”, “पृष्ठ 1 / N” या “कस्टम”, जहाँ {n} पृष्ठ का नंबर बन जाता है और {total} दस्तावेज़ के पृष्ठों की संख्या; फ़ॉन्ट Helvetica, Times या Courier, रंग मनचाहा।',
        },
        {
          titre: 'आकार और शुरुआती बिंदु तय करें',
          texte:
            'आकार 6 से 48 पॉइंट तक जाता है; “इस पृष्ठ से शुरू करें” पहले के पृष्ठों को बिना नंबर के छोड़ता है, और “पहला नंबर” उस पहले नंबर वाले पृष्ठ पर दिखने वाला अंक तय करता है।',
        },
        {
          titre: '“पृष्ठ संख्या डालें” पर क्लिक करें',
          texte: 'नंबर हर संबंधित पृष्ठ पर डाला जाता है, दस्तावेज़ के अंत तक।',
        },
      ],
      note: '“पहला नंबर” फ़ील्ड में 0 लिखा जा सकता है, पर बनने वाली फ़ाइल हमेशा कम से कम 1 से शुरू होती है: यह शून्य से नंबर डालने का तरीका नहीं है।',
    },
    ar: {
      titre: 'كيف ترقّم صفحات ملف PDF، خطوة بخطوة',
      intro:
        'يُدرج رقم في كل صفحة ابتداءً من نقطة بداية مختارة، مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte: 'اسحب الملف إلى منطقة الإفلات، أو انقر لاختياره.',
        },
        {
          titre: 'اختر الموضع',
          texte:
            'ستة مواضع: في الأعلى أو الأسفل، على اليسار أو في الوسط أو على اليمين. ويضبط «الهامش» المسافة من الحافة بالمليمتر، وتجعل «صفحات متقابلة» الصفحات الزوجية معكوسة.',
        },
        {
          titre: 'اختر الصيغة',
          texte:
            '«1» أو «1 / N» أو «الصفحة 1 من N» أو «مخصّص»، حيث يصبح {n} رقم الصفحة و{total} عدد صفحات المستند؛ وخط Helvetica أو Times أو Courier، ولون حر.',
        },
        {
          titre: 'اضبط الحجم ونقطة البداية',
          texte:
            'يمتد الحجم من 6 إلى 48 نقطة؛ ويترك «البدء من الصفحة» الصفحات السابقة بلا رقم، ويختار «الرقم الأول» الرقم المعروض على أول صفحة مرقَّمة.',
        },
        {
          titre: 'انقر على «ترقيم الصفحات»',
          texte: 'يُدرج الرقم في كل صفحة معنية، حتى نهاية المستند.',
        },
      ],
      note: 'يقبل الحقل «الرقم الأول» كتابة 0، لكن الملف المُنشأ يبدأ دائمًا من 1 على الأقل: وليست هذه وسيلة للترقيم ابتداءً من الصفر.',
    },
    th: {
      titre: 'วิธีใส่เลขหน้าให้ PDF ทีละขั้นตอน',
      intro:
        'เลขหน้าถูกแทรกลงในทุกหน้าโดยเริ่มจากจุดที่เลือก โดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF',
          texte: 'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'เลือกตำแหน่ง',
          texte:
            'หกตำแหน่ง ได้แก่ ด้านบนหรือด้านล่าง ซ้าย กึ่งกลาง หรือขวา “ระยะขอบ” ปรับระยะห่างจากขอบเป็นมิลลิเมตร และ “หน้าคู่ตรงข้าม” ทำให้หน้าคู่เป็นตำแหน่งสะท้อนกลับ',
        },
        {
          titre: 'เลือกรูปแบบ',
          texte:
            '“1”, “1 / N”, “หน้า 1 จาก N” หรือ “กำหนดเอง” ซึ่ง {n} กลายเป็นเลขหน้าและ {total} เป็นจำนวนหน้าของเอกสาร แบบอักษร Helvetica, Times หรือ Courier สีอิสระ',
        },
        {
          titre: 'ตั้งค่าขนาดและจุดเริ่มต้น',
          texte:
            'ขนาดอยู่ระหว่าง 6 ถึง 48 พอยต์ “เริ่มที่หน้า” ปล่อยหน้าก่อนหน้านั้นไม่ใส่เลข และ “เลขแรก” เลือกตัวเลขที่แสดงบนหน้าแรกที่ใส่เลข',
        },
        {
          titre: 'คลิก “ใส่เลขหน้า”',
          texte: 'เลขหน้าถูกแทรกลงในทุกหน้าที่เกี่ยวข้อง จนถึงท้ายเอกสาร',
        },
      ],
      note: 'ช่อง “เลขแรก” ให้พิมพ์ 0 ได้ แต่ไฟล์ที่สร้างจะเริ่มที่ 1 เป็นอย่างน้อยเสมอ จึงไม่ใช่วิธีใส่เลขหน้าเริ่มจากศูนย์',
    },
    ja: {
      titre: 'PDFにページ番号を付ける手順',
      intro:
        '選んだ開始位置から、各ページに番号が挿入されます。お使いのブラウザー内で直接行われます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte: 'ファイルをドロップ領域にドラッグするか、クリックして選びます。',
        },
        {
          titre: '位置を選ぶ',
          texte:
            '6つの位置があります。上または下で、左、中央、右です。「余白」は、端からの距離をミリメートルで調整し、「見開きページ」は、偶数ページを左右反転します。',
        },
        {
          titre: '書式を選ぶ',
          texte:
            '「1」、「1 / N」、「1/Nページ」、または「カスタム」です。カスタムでは、{n}がページ番号に、{total}がドキュメントの総ページ数になります。フォントはHelvetica、Times、Courier、色は自由です。',
        },
        {
          titre: 'サイズと開始位置を調整する',
          texte:
            'サイズは6〜48ポイントです。「開始ページ」は、それより前のページを番号なしのままにし、「最初の番号」は、番号を付ける最初のページに表示する数字を選びます。',
        },
        {
          titre: '「ページ番号を付ける」をクリックする',
          texte: '該当する各ページに、ドキュメントの終わりまで、番号が挿入されます。',
        },
      ],
      note: '「最初の番号」の欄には0を入力できますが、作成されるファイルは、必ず1以上から始まります。0から番号を振る方法ではありません。',
    },
    uk: {
      titre: 'Як пронумерувати сторінки PDF, крок за кроком',
      intro:
        'Номер вставляється на кожну сторінку, починаючи з обраної вихідної точки, безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte: 'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його.',
        },
        {
          titre: 'Оберіть положення',
          texte:
            'Шість положень: угорі чи внизу, ліворуч, по центру чи праворуч. «Поле» регулює відстань до краю в міліметрах, а «Розвороти» дзеркально розташовує парні сторінки.',
        },
        {
          titre: 'Оберіть формат',
          texte:
            '«1», «1 / N», «Сторінка 1 із N» чи «Власний», де {n} стає номером, а {total} кількістю сторінок документа; шрифт Helvetica, Times чи Courier, довільний колір.',
        },
        {
          titre: 'Налаштуйте розмір і вихідну точку',
          texte:
            'Розмір — від 6 до 48 пунктів; «Почати зі сторінки» залишає попередні сторінки без номера, а «Перший номер» обирає цифру, що показується на цій першій пронумерованій сторінці.',
        },
        {
          titre: 'Натисніть «Пронумерувати сторінки»',
          texte: 'Номер вставляється на кожну відповідну сторінку, до кінця документа.',
        },
      ],
      note: 'У поле «Перший номер» можна ввести 0, але створений файл завжди починається щонайменше з 1: це не спосіб нумерувати з нуля.',
    },
    ko: {
      titre: 'PDF에 페이지 번호를 매기는 방법, 단계별 안내',
      intro:
        '선택한 시작 지점부터 각 페이지에 번호가 브라우저에서 바로 삽입됩니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte: '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요.',
        },
        {
          titre: '위치를 선택하세요',
          texte:
            '여섯 가지 위치가 있습니다: 위 또는 아래, 왼쪽, 가운데, 오른쪽입니다. 「여백」은 가장자리까지의 거리를 밀리미터 단위로 조정하고, 「마주 보는 페이지」는 짝수 페이지를 좌우 대칭으로 만듭니다.',
        },
        {
          titre: '형식을 선택하세요',
          texte:
            '「1」, 「1 / N」, 「N페이지 중 1페이지」 또는 「사용자 지정」을 고릅니다. 사용자 지정에서는 {n}이 번호가, {total}이 문서의 페이지 수가 됩니다. 글꼴은 Helvetica, Times, Courier이며 색상은 자유롭게 정할 수 있습니다.',
        },
        {
          titre: '크기와 시작 지점을 조정하세요',
          texte:
            '크기는 6~48포인트입니다. 「시작할 페이지」는 이전 페이지에 번호를 매기지 않고, 「첫 번호」는 번호가 매겨진 첫 페이지에 표시할 숫자를 정합니다.',
        },
        {
          titre: '「페이지 번호 매기기」를 클릭하세요',
          texte: '문서 끝까지, 해당하는 각 페이지에 번호가 삽입됩니다.',
        },
      ],
      note: '「첫 번호」 입력란에는 0을 입력할 수 있지만, 만들어진 파일은 항상 최소 1부터 시작합니다. 0부터 번호를 매기는 방법이 아닙니다.',
    },
    ru: {
      titre: 'Как пронумеровать страницы PDF, шаг за шагом',
      intro:
        'Номер вставляется на каждую страницу, начиная с выбранной точки, прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte: 'Перетащите файл в область загрузки или нажмите, чтобы выбрать его.',
        },
        {
          titre: 'Выберите положение',
          texte:
            'Шесть положений: вверху или внизу, слева, по центру или справа. «Отступ» задаёт расстояние до края в миллиметрах, а «Разворот» отражает чётные страницы зеркально.',
        },
        {
          titre: 'Выберите формат',
          texte:
            '«1», «1 / N», «Страница 1 из N» или «Свой формат», где {n} становится номером, а {total} — числом страниц документа; шрифт Helvetica, Times или Courier, цвет свободный.',
        },
        {
          titre: 'Настройте размер и начальную точку',
          texte:
            'Размер — от 6 до 48 пунктов; «Начать со страницы» оставляет предыдущие страницы без номера, а «Первый номер» задаёт цифру, показываемую на этой первой пронумерованной странице.',
        },
        {
          titre: 'Нажмите «Пронумеровать страницы»',
          texte: 'Номер вставляется на каждую нужную страницу до конца документа.',
        },
      ],
      note: 'В поле «Первый номер» можно ввести 0, но создаваемый файл всегда начинается минимум с 1: это не способ нумеровать с нуля.',
    },
    zh: {
      titre: '如何为 PDF 添加页码，一步一步来',
      intro:
        '从您选定的起点开始，在每一页上插入页码，直接在您的浏览器中完成。',
      steps: [
        {
          titre: '放入 PDF',
          texte: '把文件拖入放置区，或点击选择它。',
        },
        {
          titre: '选择位置',
          texte:
            '六个位置：顶部或底部，靠左、居中或靠右。“边距”以毫米为单位，设定距页面边缘的距离，“对页排版”会让偶数页的位置镜像对称。',
        },
        {
          titre: '选择格式',
          texte:
            '“1”“1 / N”“第 1 页，共 N 页”或“自定义”，其中 {n} 会变成页码，{total} 会变成文档的总页数；字体可选 Helvetica、Times 或 Courier，颜色可自选。',
        },
        {
          titre: '设置大小和起点',
          texte:
            '大小范围是 6 至 48 磅；“从第几页开始”会让之前的页面不加页码，“起始页码”则选择在第一个带页码的页面上显示的数字。',
        },
        {
          titre: '点击“添加页码”',
          texte: '页码会插入每一个涉及的页面，一直到文档末尾。',
        },
      ],
      note: '“起始页码”输入框可以输入 0，但生成的文件始终至少从 1 开始：这并不是从零开始编号的办法。',
    },
    pl: {
      titre: 'Jak ponumerować strony pliku PDF, krok po kroku',
      intro:
        'Numer jest wstawiany na każdej stronie od wybranego punktu początkowego, bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte: 'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać.',
        },
        {
          titre: 'Wybierz pozycję',
          texte:
            'Sześć pozycji: u góry albo na dole, po lewej, na środku albo po prawej. „Margines” dostosowuje odległość od krawędzi w milimetrach, a „Strony naprzeciwległe” odbija lustrzanie strony parzyste.',
        },
        {
          titre: 'Wybierz format',
          texte:
            '„1”, „1 / N”, „Strona 1 z N” albo „Niestandardowy”, w którym {n} staje się numerem, a {total} liczbą stron dokumentu; czcionka Helvetica, Times lub Courier, dowolny kolor.',
        },
        {
          titre: 'Dostosuj rozmiar i punkt początkowy',
          texte:
            'Rozmiar wynosi od 6 do 48 punktów; „Zacznij od strony” pozostawia bez numeru wcześniejsze strony, a „Pierwszy numer” wybiera cyfrę wyświetlaną na tej pierwszej ponumerowanej stronie.',
        },
        {
          titre: 'Kliknij „Numeruj strony”',
          texte: 'Numer jest wstawiany na każdej odpowiedniej stronie, aż do końca dokumentu.',
        },
      ],
      note: 'Pole „Pierwszy numer” pozwala wpisać 0, ale wygenerowany plik zawsze zaczyna się co najmniej od 1: to nie jest sposób na numerowanie od zera.',
    },
    tr: {
      titre: 'Bir PDF’in sayfaları nasıl numaralandırılır, adım adım',
      intro:
        'Seçtiğiniz bir başlangıç noktasından itibaren her sayfaya doğrudan tarayıcınızda bir sayfa numarası eklenir.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte: 'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın.',
        },
        {
          titre: 'Konumu seçin',
          texte:
            'Altı konum: üstte ya da altta, solda, ortada ya da sağda. «Kenar boşluğu», kenara olan mesafeyi milimetre cinsinden ayarlar; «Karşılıklı sayfalar» ise çift sayfaları ayna gibi çevirir.',
        },
        {
          titre: 'Biçimi seçin',
          texte:
            '«1», «1 / N», «Sayfa 1 / N» ya da «Özel»; burada {n} sayfa numarasına, {total} ise belgenin sayfa sayısına dönüşür; Helvetica, Times ya da Courier yazı tipi, serbest renk.',
        },
        {
          titre: 'Boyutu ve başlangıç noktasını ayarlayın',
          texte:
            'Boyut 6 ile 48 punto arasında değişir; «Şu sayfadan başla», önceki sayfaları numarasız bırakır, «İlk numara» ise bu ilk numaralı sayfada görüntülenecek rakamı belirler.',
        },
        {
          titre: '«Sayfaları numaralandır»a tıklayın',
          texte: 'Sayfa numarası, belgenin sonuna kadar ilgili her sayfaya eklenir.',
        },
      ],
      note: '«İlk numara» alanına 0 yazılabilir, ancak oluşturulan dosya her zaman en az 1’den başlar: bu, sıfırdan numaralandırma yapmanın bir yolu değildir.',
    },
    id: {
      titre: 'Cara menomori halaman PDF, langkah demi langkah',
      intro:
        'Sebuah nomor disisipkan pada setiap halaman mulai dari titik awal pilihan Anda, langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Seret berkas ke area unggah, atau klik untuk memilihnya.',
        },
        {
          titre: 'Pilih posisinya',
          texte:
            'Enam posisi: atas atau bawah, kiri, tengah, atau kanan. «Margin» mengatur jarak ke tepi dalam milimeter, dan «Halaman berhadapan» mencerminkan halaman genap.',
        },
        {
          titre: 'Pilih formatnya',
          texte:
            '«1», «1 / N», «Halaman 1 dari N», atau «Kustom», di mana {n} menjadi nomornya dan {total} jumlah halaman dokumen; font Helvetica, Times, atau Courier, warna bebas.',
        },
        {
          titre: 'Atur ukuran dan titik awal',
          texte:
            'Ukuran berkisar dari 6 hingga 48 poin; «Mulai dari halaman» membiarkan halaman sebelumnya tanpa nomor, dan «Nomor pertama» memilih angka yang ditampilkan pada halaman bernomor pertama ini.',
        },
        {
          titre: 'Klik «Nomori halaman»',
          texte:
            'Nomor disisipkan pada setiap halaman terkait, hingga akhir dokumen.',
        },
      ],
      note:
        'Kolom «Nomor pertama» menerima angka 0, tetapi berkas yang dihasilkan selalu dimulai minimal dari 1: ini bukan cara untuk menomori mulai dari nol.',
    },
    nl: {
      titre: 'Hoe u de pagina’s van een PDF nummert, stap voor stap',
      intro:
        'Een nummer wordt op elke pagina ingevoegd vanaf een gekozen startpunt, rechtstreeks in uw browser.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te kiezen.',
        },
        {
          titre: 'Kies de positie',
          texte:
            'Zes posities: boven of onder, links, in het midden of rechts. «Marge» past de afstand tot de rand aan in millimeter, en «Tegenover elkaar liggende pagina’s» spiegelt de even pagina’s.',
        },
        {
          titre: 'Kies het formaat',
          texte:
            '«1», «1 / N», «Pagina 1 van N» of «Aangepast», waarbij {n} het nummer wordt en {total} het aantal pagina’s van het document; lettertype Helvetica, Times of Courier, vrije kleur.',
        },
        {
          titre: 'Pas de grootte en het startpunt aan',
          texte:
            'De grootte loopt van 6 tot 48 punten; «Beginnen op pagina» laat de voorgaande pagina’s zonder nummer, en «Eerste nummer» kiest het cijfer dat op die eerste genummerde pagina wordt getoond.',
        },
        {
          titre: 'Klik op «Pagina’s nummeren»',
          texte:
            'Het nummer wordt op elke overeenkomstige pagina ingevoegd, tot het einde van het document.',
        },
      ],
      note:
        'Het veld «Eerste nummer» laat u 0 invoeren, maar het gegenereerde bestand begint altijd minimaal bij 1: het is geen manier om vanaf nul te nummeren.',
    },
    vi: {
      titre: 'Cách đánh số trang cho một PDF, từng bước',
      intro: 'Một số được chèn vào mỗi trang bắt đầu từ một điểm xuất phát bạn chọn, ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte: 'Kéo tệp vào khu vực tải lên, hoặc nhấp để chọn tệp.',
        },
        {
          titre: 'Chọn vị trí',
          texte:
            'Sáu vị trí: trên cùng hoặc dưới cùng, bên trái, giữa hoặc bên phải. “Lề” chỉnh khoảng cách đến mép trang tính bằng milimét, và “Trang đối xứng” lật gương các trang chẵn.',
        },
        {
          titre: 'Chọn định dạng',
          texte:
            '“1”, “1 / N”, “Trang 1 trên N” hoặc “Tùy chỉnh”, trong đó {n} trở thành số trang và {total} là tổng số trang của tài liệu; phông chữ Helvetica, Times hoặc Courier, màu tùy chọn.',
        },
        {
          titre: 'Điều chỉnh cỡ chữ và điểm bắt đầu',
          texte:
            'Cỡ chữ dao động từ 6 đến 48 điểm; “Bắt đầu từ trang” để các trang trước đó không có số, và “Số đầu tiên” chọn chữ số hiển thị trên trang đánh số đầu tiên đó.',
        },
        {
          titre: 'Nhấp vào “Đánh số trang”',
          texte: 'Số được chèn vào mỗi trang liên quan, cho đến hết tài liệu.',
        },
      ],
      note: 'Ô “Số đầu tiên” cho phép gõ số 0, nhưng tệp được tạo ra luôn bắt đầu từ 1 trở lên: đây không phải là cách để đánh số bắt đầu từ 0.',
    },
  },

  signer: {
    fr: {
      titre: 'Comment signer un PDF, étape par étape',
      intro:
        'Une signature dessinée à l’écran est intégrée comme une image sur la page de votre choix, directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF à signer',
          texte: 'Glissez le fichier dans la zone de dépôt ou cliquez pour le choisir.',
        },
        {
          titre: 'Dessinez votre signature',
          texte:
            'Tracez-la à la souris, au doigt ou au stylet dans le cadre prévu, en noir ou en bleu ; « Effacer » reprend à zéro, « Valider la signature » n’est actif qu’une fois un trait dessiné. Vous pouvez aussi choisir « Taper » ou « Importer une image » dans « Comment obtenir votre signature ».',
        },
        {
          titre: 'Placez-la sur la page',
          texte:
            'Choisissez la page et la largeur de la signature (10 à 60 % de la largeur de page), puis cliquez à l’endroit voulu sur l’aperçu pour la positionner ; « Recommencer » revient à l’étape précédente. « Où signer » propose aussi « Toutes les pages » et « Pages choisies » ; « Ajouter la date » inscrit la date du jour sous la signature.',
        },
        {
          titre: 'Cliquez sur « Appliquer et télécharger »',
          texte: 'La signature est intégrée à la page choisie, et le fichier signé se télécharge.',
        },
      ],
      note: 'À l’ouverture du fichier, c’est la dernière page du document qui s’affiche par défaut pour le placement, pas la première : changez de page si votre signature doit aller ailleurs.',
    },
    de: {
      titre: 'PDF signieren: Schritt für Schritt',
      intro:
        'Eine am Bildschirm gezeichnete Unterschrift wird als Bild auf die von Ihnen gewählte Seite eingefügt, direkt in Ihrem Browser.',
      steps: [
        {
          titre: 'Legen Sie das zu signierende PDF ab',
          texte: 'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie auszuwählen.',
        },
        {
          titre: 'Zeichnen Sie Ihre Unterschrift',
          texte:
            'Zeichnen Sie sie mit Maus, Finger oder Stift im vorgesehenen Feld, in Schwarz oder Blau; «Löschen» beginnt von vorn, «Unterschrift übernehmen» wird erst aktiv, sobald ein Strich gezeichnet ist. Sie können auch «Eingeben» oder «Bild importieren» unter «Wie möchten Sie Ihre Unterschrift erstellen» wählen.',
        },
        {
          titre: 'Platzieren Sie sie auf der Seite',
          texte:
            'Wählen Sie die Seite und die Breite der Unterschrift (10 bis 60 % der Seitenbreite), und klicken Sie dann in der Vorschau an die gewünschte Stelle, um sie zu positionieren; «Neu beginnen» geht zum vorherigen Schritt zurück. «Wo signieren» bietet auch «Alle Seiten» und «Gewählte Seiten»; «Datum hinzufügen» schreibt das heutige Datum unter die Unterschrift.',
        },
        {
          titre: 'Klicken Sie auf «Anwenden und herunterladen»',
          texte: 'Die Unterschrift wird in die gewählte Seite eingefügt, und die signierte Datei wird heruntergeladen.',
        },
      ],
      note: 'Beim Öffnen der Datei wird für die Platzierung standardmässig die letzte Seite des Dokuments angezeigt, nicht die erste: Wechseln Sie die Seite, wenn Ihre Unterschrift woanders hin soll.',
    },
    it: {
      titre: 'Come firmare un PDF, passo dopo passo',
      intro:
        'Una firma disegnata a schermo viene inserita come immagine nella pagina scelta, direttamente nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF da firmare',
          texte: 'Trascini il file nell’area di deposito o clicchi per sceglierlo.',
        },
        {
          titre: 'Disegni la Sua firma',
          texte:
            'La tracci con mouse, dito o penna nel riquadro previsto, in nero o in blu; «Cancellare» riparte da zero, «Confermare la firma» diventa attivo solo dopo aver disegnato un tratto. Può anche scegliere «Digitare» o «Importare un’immagine» in «Come vuole ottenere la Sua firma».',
        },
        {
          titre: 'La posizioni sulla pagina',
          texte:
            'Scelga la pagina e la larghezza della firma (dal 10 al 60% della larghezza della pagina), poi clicchi nel punto desiderato dell’anteprima per posizionarla; «Ricominciare» torna al passaggio precedente. «Dove firmare» propone anche «Tutte le pagine» e «Pagine scelte»; «Aggiungere la data» scrive la data del giorno sotto la firma.',
        },
        {
          titre: 'Clicchi su «Applicare e scaricare»',
          texte: 'La firma viene inserita nella pagina scelta e il file firmato viene scaricato.',
        },
      ],
      note: 'All’apertura del file, per il posizionamento viene mostrata per impostazione predefinita l’ultima pagina del documento, non la prima: cambi pagina se la Sua firma deve andare altrove.',
    },
    en: {
      titre: 'How to sign a PDF, step by step',
      intro:
        'A signature drawn on screen is embedded as an image on the page of your choice, directly in your browser.',
      steps: [
        {
          titre: 'Drop in the PDF you want to sign',
          texte: 'Drag the file onto the drop area or click to choose it.',
        },
        {
          titre: 'Draw your signature',
          texte:
            'Trace it with a mouse, finger, or stylus in the box provided, in black or blue; “Clear” starts over, “Confirm signature” only becomes active once a stroke has been drawn. You can also choose “Type” or “Import an image” under “How to get your signature”.',
        },
        {
          titre: 'Place it on the page',
          texte:
            'Choose the page and the signature’s width (10 to 60% of the page width), then click where you want it on the preview to position it; “Start over” goes back to the previous step. “Where to sign” also offers “All pages” and “Chosen pages”; “Add the date” writes today’s date under the signature.',
        },
        {
          titre: 'Click “Apply and download”',
          texte: 'The signature is embedded on the chosen page, and the signed file downloads.',
        },
      ],
      note: 'When the file is opened, the last page of the document is shown by default for placement, not the first: change pages if your signature needs to go elsewhere.',
    },
    es: {
      titre: 'Cómo firmar un PDF, paso a paso',
      intro:
        'Una firma dibujada en pantalla se incorpora como una imagen en la página que elija, directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el PDF que desea firmar',
          texte: 'Arrastre el archivo a la zona de depósito o haga clic para elegirlo.',
        },
        {
          titre: 'Dibuje su firma',
          texte:
            'Trácela con el mouse, el dedo o un lápiz óptico en el recuadro previsto, en negro o en azul; «Borrar» empieza de cero, «Confirmar la firma» solo se activa una vez trazado un rasgo. También puede elegir «Escribir» o «Importar una imagen» en «Cómo desea obtener su firma».',
        },
        {
          titre: 'Colóquela en la página',
          texte:
            'Elija la página y el ancho de la firma (del 10 al 60 % del ancho de página), luego haga clic en el lugar deseado de la vista previa para posicionarla; «Empezar de nuevo» regresa al paso anterior. «Dónde firmar» ofrece también «Todas las páginas» y «Páginas elegidas»; «Añadir la fecha» escribe la fecha del día bajo la firma.',
        },
        {
          titre: 'Haga clic en «Aplicar y descargar»',
          texte: 'La firma se incorpora a la página elegida, y el archivo firmado se descarga.',
        },
      ],
      note: 'Al abrir el archivo, la página que se muestra por defecto para el posicionamiento es la última del documento, no la primera: cambie de página si su firma debe ir en otro lugar.',
    },
    pt: {
      titre: 'Como assinar um PDF, passo a passo',
      intro:
        'Uma assinatura desenhada na tela é incorporada como imagem na página que você escolher, diretamente no seu navegador.',
      steps: [
        {
          titre: 'Envie o PDF que deseja assinar',
          texte: 'Arraste o arquivo para a zona de depósito ou clique para escolhê-lo.',
        },
        {
          titre: 'Desenhe a sua assinatura',
          texte:
            'Trace-a com o mouse, o dedo ou uma caneta no quadro previsto, em preto ou em azul; «Apagar» recomeça do zero, «Confirmar a assinatura» só fica ativo depois que um traço é feito. Também pode escolher «Digitar» ou «Importar uma imagem» em «Como deseja obter a sua assinatura».',
        },
        {
          titre: 'Posicione-a na página',
          texte:
            'Escolha a página e a largura da assinatura (de 10 a 60 % da largura da página), e depois clique no lugar desejado da pré-visualização para posicioná-la; «Recomeçar» volta à etapa anterior. «Onde assinar» oferece também «Todas as páginas» e «Páginas escolhidas»; «Adicionar a data» escreve a data do dia abaixo da assinatura.',
        },
        {
          titre: 'Clique em «Aplicar e baixar»',
          texte: 'A assinatura é incorporada à página escolhida, e o arquivo assinado é baixado.',
        },
      ],
      note: 'Ao abrir o arquivo, a página exibida por padrão para o posicionamento é a última do documento, não a primeira: mude de página se a sua assinatura precisar ir em outro lugar.',
    },
    hi: {
      titre: 'PDF पर हस्ताक्षर कैसे करें, चरण-दर-चरण',
      intro:
        'स्क्रीन पर बनाया गया हस्ताक्षर आपके चुने पृष्ठ पर एक इमेज की तरह जोड़ा जाता है, सीधे आपके ब्राउज़र में।',
      steps: [
        {
          titre: 'हस्ताक्षर करने वाली PDF छोड़ें',
          texte: 'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें या उसे चुनने के लिए क्लिक करें।',
        },
        {
          titre: 'अपना हस्ताक्षर बनाएँ',
          texte:
            'उसे माउस, उँगली या स्टाइलस से दिए गए फ़्रेम में काले या नीले रंग में खींचें; “मिटाएँ” शून्य से शुरू करता है, “हस्ताक्षर की पुष्टि करें” तभी सक्रिय होता है जब कोई रेखा खींची गई हो। आप “अपना हस्ताक्षर कैसे बनाएँ” में “टाइप करें” या “इमेज इंपोर्ट करें” भी चुन सकते हैं।',
        },
        {
          titre: 'उसे पृष्ठ पर रखें',
          texte:
            'पृष्ठ और हस्ताक्षर की चौड़ाई (पृष्ठ की चौड़ाई का 10 से 60%) चुनें, फिर उसे रखने के लिए प्रीव्यू पर मनचाही जगह क्लिक करें; “फिर से शुरू करें” पिछले चरण पर लौटाता है। “कहाँ हस्ताक्षर करें” में “सभी पृष्ठ” और “चुने हुए पृष्ठ” भी मिलते हैं; “तारीख़ जोड़ें” हस्ताक्षर के नीचे आज की तारीख़ लिख देता है।',
        },
        {
          titre: '“लागू करें और डाउनलोड करें” पर क्लिक करें',
          texte: 'हस्ताक्षर चुने हुए पृष्ठ में जोड़ दिया जाता है, और हस्ताक्षरित फ़ाइल डाउनलोड होती है।',
        },
      ],
      note: 'फ़ाइल खुलने पर, रखने के लिए डिफ़ॉल्ट रूप से दस्तावेज़ का आख़िरी पृष्ठ दिखता है, पहला नहीं: अगर आपका हस्ताक्षर कहीं और जाना है तो पृष्ठ बदल लें।',
    },
    ar: {
      titre: 'كيف توقّع ملف PDF، خطوة بخطوة',
      intro:
        'يُدمج توقيع مرسوم على الشاشة كصورة في الصفحة التي تختارها، مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد توقيعه',
          texte: 'اسحب الملف إلى منطقة الإفلات أو انقر لاختياره.',
        },
        {
          titre: 'ارسم توقيعك',
          texte:
            'ارسمه بالفأرة أو بالإصبع أو بالقلم في الإطار المخصص، بالأسود أو بالأزرق؛ ويعيد «مسح» البدء من الصفر، ولا يكون «اعتماد التوقيع» فعّالًا إلا بعد رسم خط. ويمكنك أيضًا اختيار «كتابة» أو «استيراد صورة» ضمن «كيف تحصل على توقيعك».',
        },
        {
          titre: 'ضعه على الصفحة',
          texte:
            'اختر الصفحة وعرض التوقيع (من 10 إلى 60% من عرض الصفحة)، ثم انقر على الموضع المطلوب في المعاينة لتحديد مكانه؛ ويعيدك «البدء من جديد» إلى الخطوة السابقة. ويقترح «أين توقّع» أيضًا «كل الصفحات» و«صفحات مختارة»؛ وتكتب «إضافة التاريخ» تاريخ اليوم تحت التوقيع.',
        },
        {
          titre: 'انقر على «تطبيق وتنزيل»',
          texte: 'يُدمج التوقيع في الصفحة المختارة، ويُنزَّل الملف الموقَّع.',
        },
      ],
      note: 'عند فتح الملف، تُعرض افتراضيًا آخر صفحة في المستند لتحديد الموضع، لا الأولى: غيّر الصفحة إذا كان توقيعك يجب أن يوضع في مكان آخر.',
    },
    th: {
      titre: 'วิธีลงนามใน PDF ทีละขั้นตอน',
      intro:
        'ลายเซ็นที่วาดบนหน้าจอถูกฝังเป็นรูปภาพบนหน้าที่คุณเลือก โดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการลงนาม',
          texte: 'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'วาดลายเซ็นของคุณ',
          texte:
            'วาดด้วยเมาส์ นิ้ว หรือปากกาสไตลัสในกรอบที่เตรียมไว้ เป็นสีดำหรือน้ำเงิน “ล้าง” เริ่มใหม่ตั้งแต่ต้น “ยืนยันลายเซ็น” ใช้ได้เมื่อวาดเส้นแล้วเท่านั้น คุณยังเลือก “พิมพ์” หรือ “นำเข้ารูปภาพ” ได้ใน “วิธีสร้างลายเซ็นของคุณ”',
        },
        {
          titre: 'วางตำแหน่งบนหน้า',
          texte:
            'เลือกหน้าและความกว้างของลายเซ็น (10 ถึง 60% ของความกว้างหน้า) จากนั้นคลิกตำแหน่งที่ต้องการบนตัวอย่างเพื่อวาง “เริ่มใหม่” กลับไปขั้นตอนก่อนหน้า “ลงนามที่ไหน” ยังมี “ทุกหน้า” และ “หน้าที่เลือก” ให้เลือก “เพิ่มวันที่” ใส่วันที่ปัจจุบันใต้ลายเซ็น',
        },
        {
          titre: 'คลิก “ใช้และดาวน์โหลด”',
          texte: 'ลายเซ็นถูกฝังลงในหน้าที่เลือก และไฟล์ที่ลงนามแล้วจะถูกดาวน์โหลด',
        },
      ],
      note: 'เมื่อเปิดไฟล์ หน้าสุดท้ายของเอกสารคือหน้าที่แสดงตามค่าเริ่มต้นสำหรับการวางตำแหน่ง ไม่ใช่หน้าแรก โปรดเปลี่ยนหน้าหากลายเซ็นของคุณต้องอยู่ที่อื่น',
    },
    ja: {
      titre: 'PDFに署名する手順',
      intro:
        '画面上で描いた署名が、選んだページに、画像として組み込まれます。お使いのブラウザー内で直接行われます。',
      steps: [
        {
          titre: '署名したいPDFを送る',
          texte: 'ファイルをドロップ領域にドラッグするか、クリックして選びます。',
        },
        {
          titre: '署名を描く',
          texte:
            '用意された枠の中に、マウス、指、ペンで、黒または青で描きます。「消去」でやり直せます。「署名を確定」は、線を1本描いたあとにだけ有効になります。「署名の作り方」で、「入力」や「画像を読み込む」を選ぶこともできます。',
        },
        {
          titre: 'ページ上に配置する',
          texte:
            'ページと署名の幅（ページ幅の10〜60％）を選び、そのあと、プレビュー上の希望する場所をクリックして配置します。「やり直す」で、前の段階に戻ります。「署名する場所」には、「すべてのページ」と「選択したページ」もあります。「日付を追加」は、署名の下に、その日の日付を書き込みます。',
        },
        {
          titre: '「適用してダウンロード」をクリックする',
          texte: '署名は、選んだページに組み込まれ、署名済みのファイルがダウンロードされます。',
        },
      ],
      note: 'ファイルを開いたとき、配置のために既定で表示されるページは、最初ではなく、ドキュメントの最後のページです。署名を別の場所に置く必要があるなら、ページを移動してください。',
    },
    uk: {
      titre: 'Як підписати PDF, крок за кроком',
      intro:
        'Підпис, намальований на екрані, вбудовується як зображення на сторінці за Вашим вибором безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба підписати',
          texte: 'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його.',
        },
        {
          titre: 'Намалюйте Ваш підпис',
          texte:
            'Окресліть його мишею, пальцем чи стилусом у передбаченій рамці, чорним чи синім; «Стерти» починає з нуля, «Підтвердити підпис» активний лише після того, як намальовано штрих. Ви також можете обрати «Ввести» чи «Імпортувати зображення» в «Як Ви хочете отримати свій підпис».',
        },
        {
          titre: 'Розмістіть його на сторінці',
          texte:
            'Оберіть сторінку та ширину підпису (від 10 до 60 % ширини сторінки), а потім натисніть на потрібне місце на попередньому перегляді, щоб його розташувати; «Почати спочатку» повертає до попереднього кроку. «Де підписати» також пропонує «Усі сторінки» та «Обрані сторінки»; «Додати дату» вписує сьогоднішню дату під підписом.',
        },
        {
          titre: 'Натисніть «Застосувати й завантажити»',
          texte: 'Підпис вбудовується в обрану сторінку, а підписаний файл завантажується.',
        },
      ],
      note: 'Під час відкриття файлу для розміщення за замовчуванням показується остання сторінка документа, а не перша: змініть сторінку, якщо Ваш підпис має бути деінде.',
    },
    ko: {
      titre: 'PDF에 서명하는 방법, 단계별 안내',
      intro:
        '화면에서 그린 서명이 선택한 페이지에 이미지로 브라우저에서 바로 삽입됩니다.',
      steps: [
        {
          titre: '서명할 PDF를 올리세요',
          texte: '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요.',
        },
        {
          titre: '서명을 그리세요',
          texte:
            '마련된 상자에 마우스, 손가락 또는 펜으로 검정이나 파랑으로 그리세요. 「지우기」는 처음부터 다시 시작하고, 「서명 확정」은 획을 하나 그린 뒤에야 활성화됩니다. 「서명을 어떻게 만드시겠습니까?」에서 「입력하기」나 「이미지 가져오기」를 선택할 수도 있습니다.',
        },
        {
          titre: '페이지에 위치를 지정하세요',
          texte:
            '페이지와 서명의 너비(페이지 너비의 10~60 %)를 선택한 다음, 미리보기에서 원하는 곳을 클릭하여 위치를 지정하세요. 「다시 시작」은 이전 단계로 돌아갑니다. 「서명할 위치」에는 「모든 페이지」와 「선택한 페이지」도 있으며, 「날짜 추가」는 서명 아래에 오늘 날짜를 씁니다.',
        },
        {
          titre: '「적용하고 내려받기」를 클릭하세요',
          texte: '서명이 선택한 페이지에 삽입되고 서명된 파일이 내려받아집니다.',
        },
      ],
      note: '파일을 열면 위치 지정에 기본으로 표시되는 페이지는 첫 페이지가 아니라 문서의 마지막 페이지입니다. 서명을 다른 곳에 넣어야 한다면 페이지를 바꾸세요.',
    },
    ru: {
      titre: 'Как подписать PDF, шаг за шагом',
      intro:
        'Подпись, нарисованная на экране, встраивается как изображение на выбранную вами страницу прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно подписать',
          texte: 'Перетащите файл в область загрузки или нажмите, чтобы выбрать его.',
        },
        {
          titre: 'Нарисуйте вашу подпись',
          texte:
            'Начертите её мышью, пальцем или стилусом в предусмотренной рамке, чёрным или синим; «Стереть» начинает с нуля, «Подтвердить подпись» активна только после того, как проведена линия. Можно также выбрать «Напечатать» или «Загрузить изображение» в разделе «Как получить вашу подпись».',
        },
        {
          titre: 'Разместите её на странице',
          texte:
            'Выберите страницу и ширину подписи (от 10 до 60 % ширины страницы), затем нажмите на нужное место на предварительном просмотре, чтобы разместить её; «Начать заново» возвращает к предыдущему шагу. «Где подписать» предлагает также «Все страницы» и «Выбранные страницы»; «Добавить дату» вписывает сегодняшнюю дату под подписью.',
        },
        {
          titre: 'Нажмите «Применить и скачать»',
          texte: 'Подпись встраивается в выбранную страницу, и подписанный файл скачивается.',
        },
      ],
      note: 'При открытии файла для размещения по умолчанию показывается последняя страница документа, а не первая: смените страницу, если подпись должна быть в другом месте.',
    },
    zh: {
      titre: '如何签名 PDF，一步一步来',
      intro:
        '在屏幕上绘制的签名，会作为图片，直接在您的浏览器中，嵌入您选定的页面。',
      steps: [
        {
          titre: '放入要签名的 PDF',
          texte: '把文件拖入放置区，或点击选择它。',
        },
        {
          titre: '绘制您的签名',
          texte:
            '在指定的框内，用鼠标、手指或触控笔绘制，颜色可选黑色或蓝色；“清除”会从头开始，只有画出笔迹之后，“确认签名”才可用。您也可以在“如何获得您的签名”中，选择“输入”或“导入图片”。',
        },
        {
          titre: '把它放到页面上',
          texte:
            '选择页码和签名的宽度（占页面宽度的 10% 至 60%），然后在预览上点击想要的位置，把它放上去；“重新开始”会回到上一步。“在哪里签名”还提供“所有页面”和“指定的页面”；“添加日期”会在签名下方写上当天的日期。',
        },
        {
          titre: '点击“应用并下载”',
          texte: '签名会嵌入所选的页面，签好名的文件随即下载。',
        },
      ],
      note: '打开文件时，放置签名默认显示的是文档的最后一页，而不是第一页：如果您的签名要放在别处，请切换页面。',
    },
    pl: {
      titre: 'Jak podpisać plik PDF, krok po kroku',
      intro:
        'Podpis narysowany na ekranie jest osadzany jako obraz na wybranej przez Ciebie stronie, bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij plik PDF, który chcesz podpisać',
          texte: 'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać.',
        },
        {
          titre: 'Narysuj swój podpis',
          texte:
            'Narysuj go myszą, palcem lub piórem w przewidzianej ramce, na czarno lub na niebiesko; „Wyczyść” zaczyna od nowa, „Zatwierdź podpis” staje się aktywny dopiero po narysowaniu kreski. Możesz też wybrać „Wpisz” albo „Zaimportuj obraz” w polu „Jak chcesz uzyskać swój podpis”.',
        },
        {
          titre: 'Umieść go na stronie',
          texte:
            'Wybierz stronę i szerokość podpisu (od 10 do 60% szerokości strony), a następnie kliknij w wybrane miejsce na podglądzie, aby go umieścić; „Zacznij od nowa” wraca do poprzedniego kroku. „Gdzie podpisać” oferuje też „Wszystkie strony” i „Wybrane strony”; „Dodaj datę” zapisuje dzisiejszą datę pod podpisem.',
        },
        {
          titre: 'Kliknij „Zastosuj i pobierz”',
          texte: 'Podpis zostaje osadzony na wybranej stronie, a podpisany plik zostaje pobrany.',
        },
      ],
      note: 'Po otwarciu pliku strona domyślnie wyświetlana do umieszczenia podpisu to ostatnia strona dokumentu, a nie pierwsza: zmień stronę, jeśli Twój podpis ma trafić gdzie indziej.',
    },
    tr: {
      titre: 'Bir PDF nasıl imzalanır, adım adım',
      intro:
        'Ekranda çizilen bir imza, seçtiğiniz sayfaya doğrudan tarayıcınızda görsel olarak eklenir.',
      steps: [
        {
          titre: 'İmzalamak istediğiniz PDF’yi yükleyin',
          texte: 'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın.',
        },
        {
          titre: 'İmzanızı çizin',
          texte:
            'Belirlenen alanda fare, parmak ya da kalemle siyah ya da mavi renkte çizin; «Sil» sıfırdan başlar, «İmzayı onayla» ise ancak bir çizgi çizildikten sonra etkinleşir. «İmzanızı nasıl eklemek istersiniz» bölümünde «Yazarak gir» ya da «Bir görsel içe aktar» seçeneklerini de kullanabilirsiniz.',
        },
        {
          titre: 'Sayfaya yerleştirin',
          texte:
            'Sayfayı ve imzanın genişliğini seçin (sayfa genişliğinin %10 ile %60’ı arasında), ardından imzayı yerleştirmek için önizlemede istediğiniz yere tıklayın; «Yeniden başla», önceki adıma döner. «Nereye imzalanacak» bölümü ayrıca «Tüm sayfalar» ve «Seçilen sayfalar» seçeneklerini de sunar; «Tarihi ekle» imzanın altına o günün tarihini yazar.',
        },
        {
          titre: '«Uygula ve indir»e tıklayın',
          texte: 'İmza seçilen sayfaya eklenir ve imzalanmış dosya indirilir.',
        },
      ],
      note: 'Dosya açıldığında, konumlandırma için varsayılan olarak görüntülenen sayfa belgenin ilk sayfası değil son sayfasıdır: imzanızın başka bir yere gitmesi gerekiyorsa sayfayı değiştirin.',
    },
    id: {
      titre: 'Cara menandatangani PDF, langkah demi langkah',
      intro:
        'Tanda tangan yang digambar di layar disematkan sebagai gambar pada halaman pilihan Anda, langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin ditandatangani',
          texte:
            'Seret berkas ke area unggah atau klik untuk memilihnya.',
        },
        {
          titre: 'Gambar tanda tangan Anda',
          texte:
            'Gambar dengan mouse, jari, atau stylus dalam bingkai yang disediakan, dalam warna hitam atau biru; «Hapus» memulai dari awal, «Konfirmasi tanda tangan» hanya aktif setelah satu goresan digambar. Anda juga dapat memilih «Ketik» atau «Impor gambar» pada «Cara mendapatkan tanda tangan Anda».',
        },
        {
          titre: 'Tempatkan pada halaman',
          texte:
            'Pilih halaman dan lebar tanda tangan (10 hingga 60 % dari lebar halaman), lalu klik pada tempat yang diinginkan di pratinjau untuk memosisikannya; «Mulai lagi» kembali ke langkah sebelumnya. «Di mana menandatangani» juga menawarkan «Semua halaman» dan «Halaman terpilih»; «Tambahkan tanggal» mencantumkan tanggal hari ini di bawah tanda tangan.',
        },
        {
          titre: 'Klik «Terapkan dan unduh»',
          texte:
            'Tanda tangan disematkan pada halaman terpilih, dan berkas yang ditandatangani diunduh.',
        },
      ],
      note:
        'Saat berkas dibuka, halaman terakhir dokumenlah yang ditampilkan secara baku untuk penempatan, bukan halaman pertama: pindah halaman jika tanda tangan Anda perlu ditempatkan di tempat lain.',
    },
    nl: {
      titre: 'Hoe u een PDF ondertekent, stap voor stap',
      intro:
        'Een op het scherm getekende handtekening wordt als afbeelding ingevoegd op de pagina die u kiest, rechtstreeks in uw browser.',
      steps: [
        {
          titre: 'Stuur de PDF die u wilt ondertekenen',
          texte:
            'Sleep het bestand naar het invoervak of klik om het te kiezen.',
        },
        {
          titre: 'Teken uw handtekening',
          texte:
            'Teken deze met de muis, uw vinger of een stylus in het daarvoor bestemde vak, in zwart of blauw; «Wissen» begint opnieuw vanaf nul, «Handtekening bevestigen» wordt pas actief zodra er een streek is gezet. U kunt ook «Typen» of «Een afbeelding importeren» kiezen bij «Hoe wilt u uw handtekening verkrijgen».',
        },
        {
          titre: 'Plaats haar op de pagina',
          texte:
            'Kies de pagina en de breedte van de handtekening (van 10 tot 60% van de paginabreedte), en klik daarna op de gewenste plek in de voorvertoning om haar te positioneren; «Opnieuw beginnen» keert terug naar de vorige stap. «Waar ondertekenen» biedt ook «Alle pagina’s» en «Gekozen pagina’s»; «Datum toevoegen» schrijft de datum van vandaag onder de handtekening.',
        },
        {
          titre: 'Klik op «Toepassen en downloaden»',
          texte:
            'De handtekening wordt op de gekozen pagina ingevoegd, en het ondertekende bestand wordt gedownload.',
        },
      ],
      note:
        'Bij het openen van het bestand is de standaard getoonde pagina voor de positionering de laatste van het document, niet de eerste: wissel van pagina als uw handtekening elders moet komen.',
    },
    vi: {
      titre: 'Cách ký một PDF, từng bước',
      intro:
        'Một chữ ký được vẽ trên màn hình được chèn vào như một hình ảnh trên trang bạn chọn, ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải PDF cần ký lên',
          texte: 'Kéo tệp vào khu vực tải lên hoặc nhấp để chọn tệp.',
        },
        {
          titre: 'Vẽ chữ ký của bạn',
          texte:
            'Vẽ chữ ký bằng chuột, ngón tay hoặc bút cảm ứng trong khung được cung cấp, màu đen hoặc xanh dương; “Xóa” bắt đầu lại từ đầu, “Xác nhận chữ ký” chỉ hoạt động sau khi đã vẽ một nét. Bạn cũng có thể chọn “Gõ chữ” hoặc “Nhập hình ảnh” trong mục “Bạn muốn tạo chữ ký bằng cách nào”.',
        },
        {
          titre: 'Đặt chữ ký lên trang',
          texte:
            'Chọn trang và chiều rộng của chữ ký (10 đến 60% chiều rộng trang), sau đó nhấp vào vị trí mong muốn trên bản xem trước để đặt chữ ký; “Làm lại từ đầu” quay lại bước trước đó. “Ký ở đâu” cũng cung cấp lựa chọn “Tất cả các trang” và “Các trang đã chọn”; “Thêm ngày tháng” ghi ngày hôm nay bên dưới chữ ký.',
        },
        {
          titre: 'Nhấp vào “Áp dụng và tải xuống”',
          texte: 'Chữ ký được chèn vào trang đã chọn, và tệp đã ký được tải xuống.',
        },
      ],
      note: 'Khi mở tệp, trang cuối cùng của tài liệu là trang hiển thị mặc định để đặt chữ ký, không phải trang đầu tiên: hãy chuyển trang nếu chữ ký của bạn cần đặt ở nơi khác.',
    },
  },

  formulaire: {
    fr: {
      titre: 'Comment remplir un formulaire PDF, étape par étape',
      intro:
        'Les champs interactifs d’un formulaire PDF — texte, cases, boutons radio, listes — deviennent modifiables directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le formulaire PDF',
          texte:
            'Glissez le fichier dans la zone de dépôt ou cliquez pour le choisir ; les champs détectés s’affichent avec leur nombre.',
        },
        {
          titre: 'Remplissez les champs affichés',
          texte:
            'Chaque champ apparaît selon son type — texte, case à cocher, bouton radio, liste déroulante ou liste à options ; un champ marqué « Lecture seule » reste désactivé.',
        },
        {
          titre: 'Verrouillez les réponses si besoin',
          texte:
            'La case « Verrouiller les champs après remplissage » fige le formulaire avant de le générer, pour qu’il ne puisse plus être modifié ensuite.',
        },
        {
          titre: 'Cliquez sur « Remplir et télécharger »',
          texte: 'Le fichier rempli se télécharge.',
        },
      ],
      note: 'Si un champ ne peut pas être écrit — police absente, structure inhabituelle — il n’interrompt pas le traitement des autres : son nom apparaît dans une note finale, sous la forme « Champs non modifiables, laissés tels quels : … ».',
    },
    de: {
      titre: 'PDF-Formular ausfüllen: Schritt für Schritt',
      intro:
        'Die interaktiven Felder eines PDF-Formulars — Text, Kästchen, Optionsfelder, Listen — werden direkt in Ihrem Browser ausfüllbar.',
      steps: [
        {
          titre: 'Legen Sie das PDF-Formular ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie auszuwählen; die erkannten Felder werden mit ihrer Anzahl angezeigt.',
        },
        {
          titre: 'Füllen Sie die angezeigten Felder aus',
          texte:
            'Jedes Feld erscheint entsprechend seinem Typ — Text, Kontrollkästchen, Optionsfeld, Auswahlliste oder Listenfeld; ein mit «Schreibgeschützt» markiertes Feld bleibt deaktiviert.',
        },
        {
          titre: 'Sperren Sie die Antworten bei Bedarf',
          texte:
            'Das Kästchen «Felder nach dem Ausfüllen sperren» friert das Formular vor der Erstellung ein, damit es danach nicht mehr geändert werden kann.',
        },
        {
          titre: 'Klicken Sie auf «Ausfüllen und herunterladen»',
          texte: 'Die ausgefüllte Datei wird heruntergeladen.',
        },
      ],
      note: 'Kann ein Feld nicht beschrieben werden — fehlende Schriftart, ungewöhnliche Struktur —, unterbricht das nicht die Verarbeitung der übrigen: Sein Name erscheint in einem abschliessenden Hinweis der Form «Nicht änderbare Felder, unverändert übernommen: …».',
    },
    it: {
      titre: 'Come compilare un modulo PDF, passo dopo passo',
      intro:
        'I campi interattivi di un modulo PDF — testo, caselle, pulsanti di scelta, elenchi — diventano compilabili direttamente nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il modulo PDF',
          texte:
            'Trascini il file nell’area di deposito o clicchi per sceglierlo; i campi rilevati appaiono con il loro numero.',
        },
        {
          titre: 'Compili i campi mostrati',
          texte:
            'Ogni campo appare secondo il suo tipo — testo, casella di controllo, pulsante di scelta, elenco a discesa o elenco a opzioni; un campo contrassegnato «Sola lettura» resta disattivato.',
        },
        {
          titre: 'Blocchi le risposte se necessario',
          texte:
            'La casella «Bloccare i campi dopo la compilazione» irrigidisce il modulo prima di generarlo, così da non poter più essere modificato in seguito.',
        },
        {
          titre: 'Clicchi su «Compilare e scaricare»',
          texte: 'Il file compilato viene scaricato.',
        },
      ],
      note: 'Se un campo non può essere scritto — font assente, struttura insolita — non interrompe l’elaborazione degli altri: il suo nome compare in una nota finale, del tipo «Campi non modificabili, lasciati invariati: …».',
    },
    en: {
      titre: 'How to fill in a PDF form, step by step',
      intro:
        'A PDF form’s interactive fields — text, checkboxes, radio buttons, lists — become fillable directly in your browser.',
      steps: [
        {
          titre: 'Drop in the PDF form',
          texte:
            'Drag the file onto the drop area or click to choose it; the detected fields are shown along with their count.',
        },
        {
          titre: 'Fill in the fields shown',
          texte:
            'Each field appears according to its type — text, checkbox, radio button, dropdown, or option list; a field marked “Read-only” stays disabled.',
        },
        {
          titre: 'Lock the answers if needed',
          texte:
            'The “Lock the fields after filling in” checkbox freezes the form before it is generated, so it cannot be changed afterwards.',
        },
        {
          titre: 'Click “Fill in and download”',
          texte: 'The completed file downloads.',
        },
      ],
      note: 'If a field cannot be written to — a missing font, an unusual structure — it does not stop the rest from being processed: its name appears in a final note, worded “Fields that cannot be edited, left as is: …”.',
    },
    es: {
      titre: 'Cómo rellenar un formulario PDF, paso a paso',
      intro:
        'Los campos interactivos de un formulario PDF — texto, casillas, botones de opción, listas — se vuelven editables directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el formulario PDF',
          texte:
            'Arrastre el archivo a la zona de depósito o haga clic para elegirlo; los campos detectados se muestran junto con su número.',
        },
        {
          titre: 'Rellene los campos mostrados',
          texte:
            'Cada campo aparece según su tipo — texto, casilla de verificación, botón de opción, lista desplegable o lista de opciones; un campo marcado «Solo lectura» permanece desactivado.',
        },
        {
          titre: 'Bloquee las respuestas si es necesario',
          texte:
            'La casilla «Bloquear los campos después de rellenar» congela el formulario antes de generarlo, para que ya no pueda modificarse después.',
        },
        {
          titre: 'Haga clic en «Rellenar y descargar»',
          texte: 'El archivo rellenado se descarga.',
        },
      ],
      note: 'Si un campo no puede escribirse — falta de fuente, estructura inusual — esto no interrumpe el procesamiento de los demás: su nombre aparece en una nota final, con el texto «Campos no modificables, dejados tal cual: …».',
    },
    pt: {
      titre: 'Como preencher um formulário PDF, passo a passo',
      intro:
        'Os campos interativos de um formulário PDF — texto, caixas, botões de opção, listas — ficam editáveis diretamente no seu navegador.',
      steps: [
        {
          titre: 'Envie o formulário PDF',
          texte:
            'Arraste o arquivo para a zona de depósito ou clique para escolhê-lo; os campos detectados são exibidos com o número deles.',
        },
        {
          titre: 'Preencha os campos exibidos',
          texte:
            'Cada campo aparece segundo o seu tipo — texto, caixa de seleção, botão de opção, lista suspensa ou lista de opções; um campo marcado «Somente leitura» continua desativado.',
        },
        {
          titre: 'Bloqueie as respostas, se necessário',
          texte:
            'A caixa «Bloquear os campos após o preenchimento» congela o formulário antes de gerá-lo, para que não possa mais ser alterado depois.',
        },
        {
          titre: 'Clique em «Preencher e baixar»',
          texte: 'O arquivo preenchido é baixado.',
        },
      ],
      note: 'Se um campo não puder ser escrito — falta de fonte, estrutura incomum — isso não interrompe o processamento dos demais: o nome dele aparece em uma nota final, com o texto «Campos não modificáveis, deixados como estão: …».',
    },
    hi: {
      titre: 'PDF फ़ॉर्म कैसे भरें, चरण-दर-चरण',
      intro:
        'PDF फ़ॉर्म के इंटरैक्टिव फ़ील्ड — टेक्स्ट, खाने, रेडियो बटन, सूचियाँ — सीधे आपके ब्राउज़र में संपादित करने योग्य बन जाते हैं।',
      steps: [
        {
          titre: 'PDF फ़ॉर्म छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें या उसे चुनने के लिए क्लिक करें; पहचाने गए फ़ील्ड अपनी संख्या के साथ दिखते हैं।',
        },
        {
          titre: 'दिखाए गए फ़ील्ड भरें',
          texte:
            'हर फ़ील्ड अपने प्रकार के अनुसार दिखता है — टेक्स्ट, चेकबॉक्स, रेडियो बटन, ड्रॉपडाउन सूची या विकल्पों वाली सूची; “सिर्फ़ पढ़ने के लिए” चिह्नित फ़ील्ड निष्क्रिय रहता है।',
        },
        {
          titre: 'ज़रूरत हो तो उत्तर लॉक करें',
          texte:
            '“भरने के बाद फ़ील्ड लॉक करें” वाला खाना बनाने से पहले फ़ॉर्म को स्थिर कर देता है, ताकि वह बाद में बदला न जा सके।',
        },
        {
          titre: '“भरें और डाउनलोड करें” पर क्लिक करें',
          texte: 'भरी हुई फ़ाइल डाउनलोड होती है।',
        },
      ],
      note: 'अगर कोई फ़ील्ड लिखा नहीं जा सकता — फ़ॉन्ट गायब, असामान्य संरचना — तो वह बाकी की प्रोसेसिंग नहीं रोकता: उसका नाम एक अंतिम नोट में दिखता है, “जो फ़ील्ड बदले नहीं जा सकते, वे जस के तस छोड़े गए: …” के रूप में।',
    },
    ar: {
      titre: 'كيف تملأ نموذج PDF، خطوة بخطوة',
      intro:
        'تصبح الحقول التفاعلية في نموذج PDF — النص والخانات وأزرار الاختيار والقوائم — قابلة للتعديل مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت نموذج PDF',
          texte:
            'اسحب الملف إلى منطقة الإفلات أو انقر لاختياره؛ وتظهر الحقول المكتشفة مع عددها.',
        },
        {
          titre: 'املأ الحقول المعروضة',
          texte:
            'يظهر كل حقل بحسب نوعه — نص أو خانة اختيار أو زر اختيار أو قائمة منسدلة أو قائمة خيارات؛ ويبقى الحقل الموسوم «للقراءة فقط» معطّلًا.',
        },
        {
          titre: 'اقفل الإجابات عند الحاجة',
          texte:
            'تثبّت الخانة «قفل الحقول بعد التعبئة» النموذج قبل إنشائه، حتى لا يعود قابلًا للتعديل بعد ذلك.',
        },
        {
          titre: 'انقر على «تعبئة وتنزيل»',
          texte: 'يُنزَّل الملف المعبّأ.',
        },
      ],
      note: 'إذا تعذّرت الكتابة في حقل — خط غائب أو بنية غير معتادة — فلا يوقف ذلك معالجة الحقول الأخرى: ويظهر اسمه في ملاحظة أخيرة، بصيغة «حقول غير قابلة للتعديل، تُركت كما هي: …».',
    },
    th: {
      titre: 'วิธีกรอกแบบฟอร์ม PDF ทีละขั้นตอน',
      intro:
        'ช่องโต้ตอบของแบบฟอร์ม PDF ทั้งข้อความ ช่องทำเครื่องหมาย ปุ่มตัวเลือก และรายการ กลายเป็นช่องที่แก้ไขได้โดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วางแบบฟอร์ม PDF',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก ช่องที่ตรวจพบจะแสดงพร้อมจำนวน',
        },
        {
          titre: 'กรอกช่องที่แสดง',
          texte:
            'แต่ละช่องปรากฏตามประเภท ได้แก่ ข้อความ ช่องทำเครื่องหมาย ปุ่มตัวเลือก รายการแบบเลื่อนลง หรือรายการตัวเลือก ช่องที่ทำเครื่องหมาย “อ่านอย่างเดียว” จะยังกดไม่ได้',
        },
        {
          titre: 'ล็อกคำตอบหากต้องการ',
          texte:
            'ช่องทำเครื่องหมาย “ล็อกช่องหลังกรอกเสร็จ” ตรึงแบบฟอร์มก่อนสร้างไฟล์ เพื่อไม่ให้แก้ไขได้อีกภายหลัง',
        },
        {
          titre: 'คลิก “กรอกและดาวน์โหลด”',
          texte: 'ไฟล์ที่กรอกแล้วจะถูกดาวน์โหลด',
        },
      ],
      note: 'หากช่องใดเขียนไม่ได้ เช่น ไม่มีแบบอักษรหรือโครงสร้างผิดปกติ จะไม่ขัดจังหวะการประมวลผลช่องอื่น ชื่อช่องนั้นจะปรากฏในหมายเหตุสุดท้าย ในรูปแบบ “ช่องที่แก้ไขไม่ได้ คงไว้ตามเดิม: …”',
    },
    ja: {
      titre: 'PDFフォームに入力する手順',
      intro:
        'PDFフォームのインタラクティブな項目（テキスト、チェックボックス、ラジオボタン、リスト）を、お使いのブラウザー内で直接、編集できるようにします。',
      steps: [
        {
          titre: 'PDFフォームを送る',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。検出された項目が、その数とともに表示されます。',
        },
        {
          titre: '表示された項目に入力する',
          texte:
            '各項目は、その種類（テキスト、チェックボックス、ラジオボタン、ドロップダウンリスト、選択肢のリスト）に応じて表示されます。「読み取り専用」と表示された項目は、無効のままです。',
        },
        {
          titre: '必要なら、回答をロックする',
          texte:
            '「入力後に項目をロックする」にチェックを入れると、作成する前にフォームを固定し、あとから変更できなくなります。',
        },
        {
          titre: '「入力してダウンロード」をクリックする',
          texte: '入力済みのファイルがダウンロードされます。',
        },
      ],
      note: '書き込めない項目があっても（フォントがない、構造が普通でないなど）、ほかの項目の処理は止まりません。その項目の名前が、最後の注記に、「変更できない項目は、そのままにしました：…」というテキストとともに表示されます。',
    },
    uk: {
      titre: 'Як заповнити PDF-форму, крок за кроком',
      intro:
        'Інтерактивні поля PDF-форми (текст, прапорці, перемикачі, списки) стають придатними для редагування безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF-форму',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його; виявлені поля показуються з їхньою кількістю.',
        },
        {
          titre: 'Заповніть показані поля',
          texte:
            'Кожне поле зʼявляється відповідно до свого типу: текст, прапорець, перемикач, випадний список чи список варіантів; поле з позначкою «Лише для читання» залишається неактивним.',
        },
        {
          titre: 'За потреби заблокуйте відповіді',
          texte:
            'Прапорець «Заблокувати поля після заповнення» фіксує форму перед створенням, щоб її більше не можна було змінити.',
        },
        {
          titre: 'Натисніть «Заповнити й завантажити»',
          texte: 'Заповнений файл завантажується.',
        },
      ],
      note: 'Якщо поле не вдається записати (відсутній шрифт, незвична структура), це не перериває обробку інших: його назва зʼявляється в заключній примітці у вигляді «Поля, які не можна змінити, залишено як є: …».',
    },
    ko: {
      titre: 'PDF 양식을 작성하는 방법, 단계별 안내',
      intro:
        'PDF 양식의 대화형 필드(텍스트, 체크박스, 라디오 버튼, 목록)를 브라우저에서 바로 편집할 수 있습니다.',
      steps: [
        {
          titre: 'PDF 양식을 올리세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요. 감지된 필드가 그 수와 함께 표시됩니다.',
        },
        {
          titre: '표시된 필드를 채우세요',
          texte:
            '각 필드는 유형에 따라 나타납니다: 텍스트, 체크박스, 라디오 버튼, 드롭다운 목록, 선택 목록입니다. 「읽기 전용」으로 표시된 필드는 비활성화된 채로 남습니다.',
        },
        {
          titre: '필요하면 답변을 잠그세요',
          texte:
            '「작성 후 필드 잠그기」 체크 박스는 양식을 만들기 전에 고정하여 나중에 더 이상 수정할 수 없게 합니다.',
        },
        {
          titre: '「작성하고 내려받기」를 클릭하세요',
          texte: '작성된 파일이 내려받아집니다.',
        },
      ],
      note: '필드 하나를 쓸 수 없는 경우(글꼴 없음, 특이한 구조)에도 나머지 필드의 처리는 중단되지 않습니다. 그 필드의 이름이 마지막 안내에 「수정할 수 없는 필드는 그대로 두었습니다: …」라는 문구와 함께 나타납니다.',
    },
    ru: {
      titre: 'Как заполнить PDF-форму, шаг за шагом',
      intro:
        'Интерактивные поля PDF-формы — текст, флажки, переключатели, списки — становятся редактируемыми прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF-форму',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его; обнаруженные поля отображаются с их числом.',
        },
        {
          titre: 'Заполните показанные поля',
          texte:
            'Каждое поле показывается согласно своему типу — текст, флажок, переключатель, выпадающий список или список с вариантами; поле с пометкой «Только чтение» остаётся недоступным.',
        },
        {
          titre: 'При необходимости заблокируйте ответы',
          texte:
            'Флажок «Заблокировать поля после заполнения» фиксирует форму перед созданием, чтобы затем её нельзя было изменить.',
        },
        {
          titre: 'Нажмите «Заполнить и скачать»',
          texte: 'Заполненный файл скачивается.',
        },
      ],
      note: 'Если поле не удаётся записать — нет шрифта, необычная структура, — это не прерывает обработку остальных: его имя появляется в итоговой заметке в виде «Неизменяемые поля оставлены как есть: …».',
    },
    zh: {
      titre: '如何填写 PDF 表单，一步一步来',
      intro:
        'PDF 表单中的交互字段——文本、复选框、单选按钮、列表——可以直接在您的浏览器中修改。',
      steps: [
        {
          titre: '放入 PDF 表单',
          texte:
            '把文件拖入放置区，或点击选择它；检测到的字段会连同数量一起显示出来。',
        },
        {
          titre: '填写显示出来的字段',
          texte:
            '每个字段按其类型显示——文本、复选框、单选按钮、下拉列表或选项列表；标有“只读”的字段保持禁用。',
        },
        {
          titre: '如有需要，锁定答案',
          texte:
            '“填写后锁定字段”这一选项会在生成表单之前将其定稿，使它之后不能再被修改。',
        },
        {
          titre: '点击“填写并下载”',
          texte: '填写好的文件随即下载。',
        },
      ],
      note: '如果某个字段无法写入——缺少字体、结构特殊——它不会中断其他字段的处理：它的名称会出现在最后的一条提示中，形如“以下字段不可修改，已保持原样：……”。',
    },
    pl: {
      titre: 'Jak wypełnić formularz PDF, krok po kroku',
      intro:
        'Interaktywne pola formularza PDF — tekst, pola wyboru, przyciski opcji, listy — stają się edytowalne bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij formularz PDF',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać; wykryte pola są wyświetlane wraz z ich liczbą.',
        },
        {
          titre: 'Wypełnij wyświetlone pola',
          texte:
            'Każde pole pojawia się zgodnie ze swoim typem — tekst, pole wyboru, przycisk opcji, lista rozwijana albo lista opcji; pole oznaczone „Tylko do odczytu” pozostaje wyłączone.',
        },
        {
          titre: 'W razie potrzeby zablokuj odpowiedzi',
          texte:
            'Pole „Zablokuj pola po wypełnieniu” utrwala formularz przed jego utworzeniem, aby nie można było go już zmienić.',
        },
        {
          titre: 'Kliknij „Wypełnij i pobierz”',
          texte: 'Wypełniony plik zostaje pobrany.',
        },
      ],
      note: 'Jeśli jakiegoś pola nie da się zapisać — brak czcionki, nietypowa struktura — nie przerywa to przetwarzania pozostałych: jego nazwa pojawia się w końcowej notatce, z tekstem „Pola niemodyfikowalne, pozostawione bez zmian: …”.',
    },
    tr: {
      titre: 'Bir PDF formu nasıl doldurulur, adım adım',
      intro:
        'Bir PDF formunun etkileşimli alanları — metin, kutucuklar, seçenek düğmeleri, listeler — doğrudan tarayıcınızda düzenlenebilir hale gelir.',
      steps: [
        {
          titre: 'PDF formunu yükleyin',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın; tespit edilen alanlar sayılarıyla birlikte görüntülenir.',
        },
        {
          titre: 'Görüntülenen alanları doldurun',
          texte:
            'Her alan kendi türüne göre görünür — metin, onay kutusu, seçenek düğmesi, açılır liste ya da seçenek listesi; «Salt okunur» olarak işaretlenmiş bir alan devre dışı kalmaya devam eder.',
        },
        {
          titre: 'Gerekirse yanıtları kilitleyin',
          texte:
            '«Doldurulduktan sonra alanları kilitle» kutusu, formu oluşturmadan önce dondurur; böylece daha sonra değiştirilemez.',
        },
        {
          titre: '«Doldur ve indir»e tıklayın',
          texte: 'Doldurulmuş dosya indirilir.',
        },
      ],
      note: 'Bir alan yazılamıyorsa — yazı tipi eksikliği, alışılmadık bir yapı — bu, diğerlerinin işlenmesini engellemez: adı, «Değiştirilemeyen ve olduğu gibi bırakılan alanlar: …» metniyle son bir notta görünür.',
    },
    id: {
      titre: 'Cara mengisi formulir PDF, langkah demi langkah',
      intro:
        'Kolom interaktif formulir PDF — teks, kotak, tombol radio, daftar — menjadi dapat diisi langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah formulir PDF',
          texte:
            'Seret berkas ke area unggah atau klik untuk memilihnya; kolom yang terdeteksi ditampilkan beserta jumlahnya.',
        },
        {
          titre: 'Isi kolom yang ditampilkan',
          texte:
            'Setiap kolom muncul sesuai jenisnya — teks, kotak centang, tombol radio, daftar drop-down, atau daftar pilihan; kolom yang ditandai «Hanya baca» tetap dinonaktifkan.',
        },
        {
          titre: 'Kunci jawaban jika perlu',
          texte:
            'Kotak «Kunci kolom setelah diisi» membekukan formulir sebelum menghasilkannya, sehingga tidak dapat diubah lagi setelahnya.',
        },
        {
          titre: 'Klik «Isi dan unduh»',
          texte:
            'Berkas yang telah diisi diunduh.',
        },
      ],
      note:
        'Jika sebuah kolom tidak dapat ditulis — font tidak ada, struktur tidak biasa — hal itu tidak menghentikan pemrosesan kolom lain: namanya muncul dalam catatan akhir, dengan format «Kolom yang tidak dapat diubah, dibiarkan apa adanya: …».',
    },
    nl: {
      titre: 'Hoe u een PDF-formulier invult, stap voor stap',
      intro:
        'De interactieve velden van een PDF-formulier — tekst, vakjes, keuzerondjes, lijsten — worden rechtstreeks in uw browser bewerkbaar.',
      steps: [
        {
          titre: 'Stuur het PDF-formulier',
          texte:
            'Sleep het bestand naar het invoervak of klik om het te kiezen; de gedetecteerde velden worden getoond met hun aantal.',
        },
        {
          titre: 'Vul de weergegeven velden in',
          texte:
            'Elk veld verschijnt volgens zijn type — tekst, selectievakje, keuzerondje, keuzelijst of lijst met opties; een veld gemarkeerd als «Alleen-lezen» blijft uitgeschakeld.',
        },
        {
          titre: 'Vergrendel de antwoorden, indien nodig',
          texte:
            'Het vakje «Velden vergrendelen na het invullen» bevriest het formulier voordat het wordt gegenereerd, zodat het daarna niet meer kan worden gewijzigd.',
        },
        {
          titre: 'Klik op «Invullen en downloaden»',
          texte:
            'Het ingevulde bestand wordt gedownload.',
        },
      ],
      note:
        'Kan een veld niet worden beschreven — ontbrekend lettertype, ongebruikelijke structuur — dan onderbreekt dit de verwerking van de andere velden niet: de naam ervan verschijnt in een eindmelding, met de tekst «Niet-wijzigbare velden, ongewijzigd gelaten: …».',
    },
    vi: {
      titre: 'Cách điền một biểu mẫu PDF, từng bước',
      intro:
        'Các trường tương tác của một biểu mẫu PDF — văn bản, ô đánh dấu, nút chọn, danh sách — trở nên có thể điền được ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải biểu mẫu PDF lên',
          texte:
            'Kéo tệp vào khu vực tải lên hoặc nhấp để chọn tệp; các trường được phát hiện hiện ra cùng với số lượng của chúng.',
        },
        {
          titre: 'Điền vào các trường hiển thị',
          texte:
            'Mỗi trường hiện ra theo đúng loại của nó — văn bản, ô đánh dấu, nút chọn, danh sách thả xuống hoặc danh sách tùy chọn; một trường được đánh dấu “Chỉ đọc” vẫn ở trạng thái vô hiệu hóa.',
        },
        {
          titre: 'Khóa các câu trả lời nếu cần',
          texte:
            'Ô “Khóa các trường sau khi điền” cố định biểu mẫu trước khi tạo tệp, để nó không thể bị chỉnh sửa sau đó nữa.',
        },
        {
          titre: 'Nhấp vào “Điền và tải xuống”',
          texte: 'Tệp đã điền được tải xuống.',
        },
      ],
      note: 'Nếu một trường không thể ghi được — thiếu phông chữ, cấu trúc bất thường — điều đó không làm gián đoạn việc xử lý các trường khác: tên trường đó xuất hiện trong một ghi chú cuối cùng, dưới dạng “Các trường không thể chỉnh sửa, được giữ nguyên: …”.',
    },
  },

  metadonnees: {
    fr: {
      titre: 'Comment modifier les métadonnées d’un PDF, étape par étape',
      intro:
        'Les informations internes d’un PDF — titre, auteur, langue déclarée — se corrigent directement dans votre navigateur, sans toucher au contenu des pages.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Les métadonnées existantes s’affichent aussitôt, avec le nombre de pages, la taille et le logiciel producteur juste au-dessus.',
        },
        {
          titre: 'Corrigez les champs de texte',
          texte:
            'Titre, Auteur, Sujet, Mots-clés (séparés par des virgules) et Créateur sont modifiables, ou peuvent être vidés. « Tout effacer » les vide tous et prévoit, à l’enregistrement, le retrait du producteur, des dates et des métadonnées XMP.',
        },
        {
          titre: 'Réglez les deux options d’accessibilité',
          texte:
            'La langue du document (lue par les lecteurs d’écran) se choisit dans une liste ; « Afficher le titre plutôt que le nom du fichier » fait apparaître le titre renseigné dans la barre du lecteur PDF, au lieu du nom de fichier.',
        },
        {
          titre: 'Cliquez sur « Enregistrer les métadonnées »',
          texte: 'Le fichier mis à jour se télécharge, avec les nouvelles valeurs.',
        },
      ],
      note:
        'Le logiciel producteur affiché en haut ne se modifie pas, mais « Tout effacer » le retire du fichier enregistré ; laisser la langue vide n’écrit rien, plutôt qu’une valeur creuse.',
    },
    de: {
      titre: 'PDF-Metadaten bearbeiten: Schritt für Schritt',
      intro:
        'Die internen Angaben eines PDF — Titel, Autor, deklarierte Sprache — lassen sich direkt in Ihrem Browser korrigieren, ohne den Seiteninhalt anzurühren.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Die vorhandenen Metadaten erscheinen sofort, mit Seitenzahl, Grösse und dem erstellenden Programm direkt darüber.',
        },
        {
          titre: 'Korrigieren Sie die Textfelder',
          texte:
            'Titel, Autor, Betreff, Schlagwörter (durch Kommas getrennt) und Ersteller lassen sich ändern oder leeren. «Alles löschen» leert sie alle und entfernt beim Speichern auch Hersteller, Datumsangaben und XMP-Metadaten.',
        },
        {
          titre: 'Stellen Sie die beiden Barrierefreiheits-Optionen ein',
          texte:
            'Die Sprache des Dokuments (von Screenreadern ausgelesen) wird aus einer Liste gewählt; «Titel statt Dateiname anzeigen» lässt den eingetragenen Titel in der Leiste des PDF-Programms erscheinen, statt des Dateinamens.',
        },
        {
          titre: 'Klicken Sie auf «Metadaten speichern»',
          texte: 'Die aktualisierte Datei wird mit den neuen Werten heruntergeladen.',
        },
      ],
      note:
        'Das oben angezeigte Hersteller-Programm lässt sich nicht bearbeiten, «Alles löschen» entfernt es aber aus der gespeicherten Datei; eine leer gelassene Sprache schreibt nichts statt eines leeren Werts.',
    },
    it: {
      titre: 'Come modificare i metadati di un PDF, passo dopo passo',
      intro:
        'Le informazioni interne di un PDF — titolo, autore, lingua dichiarata — si correggono direttamente nel Suo browser, senza toccare il contenuto delle pagine.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'I metadati esistenti appaiono subito, con numero di pagine, dimensione e programma produttore appena sopra.',
        },
        {
          titre: 'Corregga i campi di testo',
          texte:
            'Titolo, Autore, Oggetto, Parole chiave (separate da virgole) e Creatore sono modificabili, o possono essere svuotati. «Cancella tutto» li svuota tutti e, al salvataggio, rimuove anche produttore, date e metadati XMP.',
        },
        {
          titre: 'Regoli le due opzioni di accessibilità',
          texte:
            'La lingua del documento (letta dai lettori di schermo) si sceglie da un elenco; «Mostrare il titolo anziché il nome del file» fa comparire il titolo inserito nella barra del lettore PDF, al posto del nome del file.',
        },
        {
          titre: 'Clicchi su «Salva i metadati»',
          texte: 'Il file aggiornato viene scaricato, con i nuovi valori.',
        },
      ],
      note:
        'Il programma produttore mostrato in alto non si modifica, ma «Cancella tutto» lo rimuove dal file salvato; lasciare vuota la lingua non scrive nulla, anziché un valore vuoto.',
    },
    en: {
      titre: 'How to edit a PDF’s metadata, step by step',
      intro:
        'A PDF’s internal details — title, author, declared language — get corrected directly in your browser, without touching the page content.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'The existing metadata appears right away, with the page count, size, and producing software shown just above.',
        },
        {
          titre: 'Correct the text fields',
          texte:
            'Title, Author, Subject, Keywords (comma-separated), and Creator can be edited or cleared. “Clear all” empties them all and, on save, also removes the producer, the dates and the XMP metadata.',
        },
        {
          titre: 'Set the two accessibility options',
          texte:
            'The document’s language (read by screen readers) is picked from a list; “Show the title instead of the file name” makes the entered title appear in the PDF reader’s title bar instead of the file name.',
        },
        {
          titre: 'Click “Save metadata”',
          texte: 'The updated file downloads with the new values.',
        },
      ],
      note:
        'The producing software shown at the top cannot be edited, but “Clear all” removes it from the saved file; leaving the language empty writes nothing rather than a hollow value.',
    },
    es: {
      titre: 'Cómo modificar los metadatos de un PDF, paso a paso',
      intro:
        'La información interna de un PDF — título, autor, idioma declarado — se corrige directamente en su navegador, sin tocar el contenido de las páginas.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Los metadatos existentes se muestran de inmediato, con el número de páginas, el tamaño y el software productor justo encima.',
        },
        {
          titre: 'Corrija los campos de texto',
          texte:
            'Título, Autor, Asunto, Palabras clave (separadas por comas) y Creador son editables, o pueden vaciarse. «Borrar todo» los vacía todos y, al guardar, retira también el productor, las fechas y los metadatos XMP.',
        },
        {
          titre: 'Ajuste las dos opciones de accesibilidad',
          texte:
            'El idioma del documento (leído por los lectores de pantalla) se elige de una lista; «Mostrar el título en lugar del nombre del archivo» hace aparecer el título indicado en la barra del lector de PDF, en lugar del nombre del archivo.',
        },
        {
          titre: 'Haga clic en «Guardar los metadatos»',
          texte: 'El archivo actualizado se descarga, con los nuevos valores.',
        },
      ],
      note:
        'El programa productor que aparece arriba no se modifica, pero «Borrar todo» lo retira del archivo guardado; dejar el idioma vacío no escribe nada, en lugar de un valor hueco.',
    },
    pt: {
      titre: 'Como alterar os metadados de um PDF, passo a passo',
      intro:
        'As informações internas de um PDF — título, autor, idioma declarado — são corrigidas diretamente no seu navegador, sem tocar no conteúdo das páginas.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Os metadados existentes são exibidos na hora, com o número de páginas, o tamanho e o programa produtor logo acima.',
        },
        {
          titre: 'Corrija os campos de texto',
          texte:
            'Título, Autor, Assunto, Palavras-chave (separadas por vírgulas) e Criador podem ser editados ou esvaziados. «Apagar tudo» esvazia todos eles e, ao salvar, remove também o produtor, as datas e os metadados XMP.',
        },
        {
          titre: 'Ajuste as duas opções de acessibilidade',
          texte:
            'O idioma do documento (lido pelos leitores de tela) é escolhido em uma lista; «Exibir o título em vez do nome do arquivo» faz aparecer o título informado na barra do leitor de PDF, no lugar do nome do arquivo.',
        },
        {
          titre: 'Clique em «Salvar os metadados»',
          texte: 'O arquivo atualizado é baixado, com os novos valores.',
        },
      ],
      note:
        'O programa produtor exibido no topo não pode ser editado, mas «Apagar tudo» o remove do arquivo salvo; deixar o idioma vazio não grava nada, em vez de um valor oco.',
    },
    hi: {
      titre: 'PDF का मेटाडेटा कैसे बदलें, चरण-दर-चरण',
      intro:
        'PDF की आंतरिक जानकारी — शीर्षक, लेखक, घोषित भाषा — पृष्ठों की सामग्री को छुए बिना सीधे आपके ब्राउज़र में सुधारी जाती है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'मौजूदा मेटाडेटा तुरंत दिखता है, ठीक ऊपर पृष्ठों की संख्या, आकार और निर्माता सॉफ़्टवेयर के साथ।',
        },
        {
          titre: 'टेक्स्ट फ़ील्ड सुधारें',
          texte:
            'शीर्षक, लेखक, विषय, कीवर्ड (अल्पविराम से अलग) और निर्माता बदले जा सकते हैं, या खाली किए जा सकते हैं। “सब मिटाएँ” उन सबको खाली करता है और सहेजते समय निर्माता (producer), तारीख़ों और XMP मेटाडेटा को हटाने का इंतज़ाम करता है।',
        },
        {
          titre: 'दो सुगम्यता विकल्प तय करें',
          texte:
            'दस्तावेज़ की भाषा (जिसे स्क्रीन रीडर पढ़ते हैं) एक सूची में चुनी जाती है; “फ़ाइल के नाम के बजाय शीर्षक दिखाएँ” भरे हुए शीर्षक को PDF रीडर की बार में फ़ाइल के नाम की जगह दिखाता है।',
        },
        {
          titre: '“मेटाडेटा सहेजें” पर क्लिक करें',
          texte: 'अद्यतन फ़ाइल डाउनलोड होती है, नए मानों के साथ।',
        },
      ],
      note:
        'ऊपर दिखाया गया निर्माता सॉफ़्टवेयर बदला नहीं जाता, पर “सब मिटाएँ” उसे सहेजी गई फ़ाइल से हटा देता है; भाषा को खाली छोड़ने पर कोई खोखला मान लिखने के बजाय कुछ भी नहीं लिखा जाता।',
    },
    ar: {
      titre: 'كيف تعدّل البيانات الوصفية لملف PDF، خطوة بخطوة',
      intro:
        'تُصحَّح المعلومات الداخلية لملف PDF — العنوان والمؤلف واللغة المعلنة — مباشرة داخل متصفحك، دون المساس بمحتوى الصفحات.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'تظهر البيانات الوصفية الموجودة فورًا، مع عدد الصفحات والحجم والبرنامج المنتِج فوقها مباشرة.',
        },
        {
          titre: 'صحّح حقول النص',
          texte:
            'العنوان والمؤلف والموضوع والكلمات المفتاحية (تفصل بينها فواصل) والمنشئ قابلة للتعديل، أو يمكن تفريغها. ويفرّغها «مسح الكل» جميعًا ويقرر، عند الحفظ، إزالة جهة الإنتاج والتواريخ وبيانات XMP الوصفية.',
        },
        {
          titre: 'اضبط خياري إمكانية الوصول',
          texte:
            'تُختار لغة المستند (التي تقرؤها قارئات الشاشة) من قائمة؛ ويُظهر «عرض العنوان بدل اسم الملف» العنوان المُدخَل في شريط قارئ PDF بدل اسم الملف.',
        },
        {
          titre: 'انقر على «حفظ البيانات الوصفية»',
          texte: 'يُنزَّل الملف المحدَّث، بالقيم الجديدة.',
        },
      ],
      note:
        'لا يمكن تعديل البرنامج المنتِج المعروض في الأعلى، لكن «مسح الكل» يزيله من الملف المحفوظ؛ ويؤدي ترك اللغة فارغة إلى ألا يُكتب شيء، بدل قيمة جوفاء.',
    },
    th: {
      titre: 'วิธีแก้ไขเมทาดาทาของ PDF ทีละขั้นตอน',
      intro:
        'ข้อมูลภายในของ PDF ทั้งชื่อเรื่อง ผู้เขียน และภาษาที่ระบุ แก้ไขได้โดยตรงในเบราว์เซอร์ของคุณ โดยไม่แตะต้องเนื้อหาของหน้า',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'เมทาดาทาที่มีอยู่จะแสดงทันที พร้อมจำนวนหน้า ขนาด และซอฟต์แวร์ผู้ผลิตอยู่ด้านบน',
        },
        {
          titre: 'แก้ไขช่องข้อความ',
          texte:
            'ชื่อเรื่อง ผู้เขียน หัวข้อ คำสำคัญ (คั่นด้วยเครื่องหมายจุลภาค) และผู้สร้าง แก้ไขได้หรือล้างให้ว่างได้ “ล้างทั้งหมด” ล้างทุกช่อง และเมื่อบันทึก จะลบผู้ผลิต วันที่ และเมทาดาทา XMP ด้วย',
        },
        {
          titre: 'ตั้งค่าสองตัวเลือกด้านการเข้าถึง',
          texte:
            'ภาษาของเอกสาร (ที่โปรแกรมอ่านหน้าจออ่าน) เลือกจากรายการ “แสดงชื่อเรื่องแทนชื่อไฟล์” ทำให้ชื่อเรื่องที่ใส่ไว้ปรากฏในแถบของโปรแกรมอ่าน PDF แทนชื่อไฟล์',
        },
        {
          titre: 'คลิก “บันทึกเมทาดาทา”',
          texte: 'ไฟล์ที่อัปเดตจะถูกดาวน์โหลด พร้อมค่าใหม่',
        },
      ],
      note:
        'ซอฟต์แวร์ผู้ผลิตที่แสดงด้านบนแก้ไขไม่ได้ แต่ “ล้างทั้งหมด” จะลบออกจากไฟล์ที่บันทึก หากเว้นภาษาว่างไว้ จะไม่มีการเขียนค่าใด แทนที่จะเป็นค่าว่างเปล่า',
    },
    ja: {
      titre: 'PDFのメタデータを変更する手順',
      intro:
        'PDFの内部情報（タイトル、作成者、宣言された言語）を、ページの内容に手を加えずに、お使いのブラウザー内で直接修正します。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            '既存のメタデータが、すぐに表示されます。そのすぐ上に、ページ数、サイズ、作成したソフトが示されます。',
        },
        {
          titre: 'テキストの欄を修正する',
          texte:
            'タイトル、作成者、件名、キーワード（カンマ区切り）、作成アプリは、編集することも、空にすることもできます。「すべて消去」は、そのすべてを空にし、保存すると、PDF変換ソフト、日付、XMPメタデータも取り除きます。',
        },
        {
          titre: '2つのアクセシビリティの設定を調整する',
          texte:
            'ドキュメントの言語（スクリーンリーダーが読み取ります）は、一覧から選びます。「ファイル名の代わりにタイトルを表示」は、PDFビューアーのバーに、ファイル名の代わりに、入力したタイトルを表示させます。',
        },
        {
          titre: '「メタデータを保存」をクリックする',
          texte: '新しい値が反映された、更新後のファイルがダウンロードされます。',
        },
      ],
      note:
        '上部に表示される作成したソフトは、編集できませんが、「すべて消去」は、保存するファイルからそれを取り除きます。言語を空にしたときは、空の値ではなく、何も書き込まれません。',
    },
    uk: {
      titre: 'Як змінити метадані PDF, крок за кроком',
      intro:
        'Внутрішні відомості PDF (заголовок, автор, оголошена мова) виправляються безпосередньо у Вашому браузері, не торкаючись вмісту сторінок.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Наявні метадані зʼявляються одразу, з кількістю сторінок, розміром і програмою-виробником безпосередньо над ними.',
        },
        {
          titre: 'Виправте текстові поля',
          texte:
            '«Заголовок», «Автор», «Тема», «Ключові слова» (розділені комами) та «Творець» можна змінювати або очищати. «Стерти все» очищає їх усі й передбачає під час збереження видалення виробника, дат і метаданих XMP.',
        },
        {
          titre: 'Налаштуйте дві опції доступності',
          texte:
            'Мова документа (яку читають програми екранного читання) обирається зі списку; «Показувати заголовок замість імені файлу» робить так, що вказаний заголовок зʼявляється в рядку програми для PDF замість імені файлу.',
        },
        {
          titre: 'Натисніть «Зберегти метадані»',
          texte: 'Оновлений файл завантажується з новими значеннями.',
        },
      ],
      note:
        'Показану вгорі програму-виробника змінити не можна, але «Стерти все» прибирає її зі збереженого файлу; якщо залишити мову порожньою, нічого не записується, замість порожнього значення.',
    },
    ko: {
      titre: 'PDF의 메타데이터를 수정하는 방법, 단계별 안내',
      intro:
        'PDF의 내부 정보(제목, 작성자, 선언된 언어)를 페이지 내용은 건드리지 않고 브라우저에서 바로 수정합니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '기존 메타데이터가 바로 표시되며, 바로 위에 페이지 수, 용량, 생성 프로그램이 나타납니다.',
        },
        {
          titre: '텍스트 필드를 수정하세요',
          texte:
            '제목, 작성자, 주제, 키워드(쉼표로 구분), 작성 프로그램을 편집하거나 비울 수 있습니다. 「모두 지우기」는 이 필드를 모두 비우며, 저장할 때 생성 프로그램, 날짜, XMP 메타데이터도 함께 제거합니다.',
        },
        {
          titre: '접근성 옵션 두 가지를 조정하세요',
          texte:
            '문서의 언어(화면 낭독기가 읽음)는 목록에서 선택합니다. 「파일 이름 대신 제목 표시」를 선택하면 파일 이름 대신 입력한 제목이 PDF 뷰어의 표시줄에 나타납니다.',
        },
        {
          titre: '「메타데이터 저장」을 클릭하세요',
          texte: '새 값이 반영된 갱신된 파일이 내려받아집니다.',
        },
      ],
      note:
        '맨 위에 표시되는 생성 프로그램은 편집할 수 없지만 「모두 지우기」는 저장된 파일에서 이를 제거합니다. 언어를 비워 두면 빈 값이 아니라 아무것도 기록하지 않습니다.',
    },
    ru: {
      titre: 'Как изменить метаданные PDF, шаг за шагом',
      intro:
        'Внутренние сведения PDF — название, автор, указанный язык — исправляются прямо в вашем браузере, не затрагивая содержимое страниц.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Имеющиеся метаданные сразу отображаются, а чуть выше показаны число страниц, размер и программа-производитель.',
        },
        {
          titre: 'Исправьте текстовые поля',
          texte:
            'Название, Автор, Тема, Ключевые слова (через запятую) и Создатель можно изменять или очищать. «Стереть всё» очищает их все и предусматривает при сохранении удаление производителя, дат и метаданных XMP.',
        },
        {
          titre: 'Настройте два параметра доступности',
          texte:
            'Язык документа (его читают программы чтения с экрана) выбирается из списка; «Показывать название вместо имени файла» выводит заданное название в строке программы просмотра PDF вместо имени файла.',
        },
        {
          titre: 'Нажмите «Сохранить метаданные»',
          texte: 'Обновлённый файл скачивается с новыми значениями.',
        },
      ],
      note:
        'Показанную вверху программу-производителя изменить нельзя, но «Стереть всё» убирает её из сохраняемого файла; если оставить язык пустым, ничего не записывается, а не пустое значение.',
    },
    zh: {
      titre: '如何修改 PDF 的元数据，一步一步来',
      intro:
        'PDF 的内部信息——标题、作者、声明的语言——可以直接在您的浏览器中更正，而不触及页面的内容。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '已有的元数据会立刻显示出来，正上方是页数、大小和生成程序。',
        },
        {
          titre: '更正文本字段',
          texte:
            '标题、作者、主题、关键词（用逗号分隔）和创建程序都可以修改，也可以清空。“全部清除”会把它们全部清空，并在保存时，一并移除生成程序、日期和 XMP 元数据。',
        },
        {
          titre: '设置两项无障碍选项',
          texte:
            '文档的语言（屏幕阅读器会读取）从一个列表中选择；“显示标题，而不是文件名”会让所填的标题，显示在 PDF 阅读器的标题栏中，而不是文件名。',
        },
        {
          titre: '点击“保存元数据”',
          texte: '更新后的文件会带着新的值被下载。',
        },
      ],
      note:
        '顶部显示的生成程序不能修改，但“全部清除”会把它从保存的文件中移除；语言留空，就不会写入任何内容，而不是写入一个空洞的值。',
    },
    pl: {
      titre: 'Jak zmienić metadane pliku PDF, krok po kroku',
      intro:
        'Wewnętrzne informacje pliku PDF — tytuł, autor, zadeklarowany język — są poprawiane bezpośrednio w Twojej przeglądarce, bez dotykania treści stron.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Istniejące metadane są wyświetlane od razu, wraz z liczbą stron, rozmiarem i programem producenta tuż powyżej.',
        },
        {
          titre: 'Popraw pola tekstowe',
          texte:
            'Tytuł, Autor, Temat, Słowa kluczowe (oddzielone przecinkami) i Twórca można edytować albo opróżnić. „Wyczyść wszystko” opróżnia je wszystkie i przy zapisie usuwa też producenta, daty i metadane XMP.',
        },
        {
          titre: 'Dostosuj dwie opcje dostępności',
          texte:
            'Język dokumentu (odczytywany przez czytniki ekranu) wybiera się z listy; „Wyświetlaj tytuł zamiast nazwy pliku” sprawia, że podany tytuł pojawia się na pasku czytnika PDF, zamiast nazwy pliku.',
        },
        {
          titre: 'Kliknij „Zapisz metadane”',
          texte: 'Zaktualizowany plik zostaje pobrany, z nowymi wartościami.',
        },
      ],
      note:
        'Wyświetlony u góry program producenta nie może być edytowany, ale „Wyczyść wszystko” usuwa go z zapisanego pliku; pozostawienie pustego języka niczego nie zapisuje, zamiast pustej wartości.',
    },
    tr: {
      titre: 'Bir PDF’in meta verileri nasıl değiştirilir, adım adım',
      intro:
        'Bir PDF’in iç bilgileri — başlık, yazar, bildirilen dil — sayfaların içeriğine dokunmadan doğrudan tarayıcınızda düzeltilir.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte:
            'Mevcut meta veriler, hemen üzerinde sayfa sayısı, boyut ve üreten programla birlikte anında görüntülenir.',
        },
        {
          titre: 'Metin alanlarını düzeltin',
          texte:
            'Başlık, Yazar, Konu, Anahtar kelimeler (virgülle ayrılmış) ve Oluşturan düzenlenebilir ya da boşaltılabilir. «Tümünü sil» hepsini boşaltır ve kaydedildiğinde üreten programı, tarihleri ve XMP meta verilerini de kaldırır.',
        },
        {
          titre: 'İki erişilebilirlik seçeneğini ayarlayın',
          texte:
            'Belgenin dili (ekran okuyucular tarafından okunur) bir listeden seçilir; «Dosya adı yerine başlığı göster» seçeneği, PDF okuyucunun çubuğunda dosya adı yerine belirtilen başlığın görünmesini sağlar.',
        },
        {
          titre: '«Meta verileri kaydet»e tıklayın',
          texte: 'Güncellenmiş dosya, yeni değerlerle birlikte indirilir.',
        },
      ],
      note:
        'En üstte görüntülenen üreten program düzenlenemez, ancak «Tümünü sil» onu kaydedilen dosyadan kaldırır; dili boş bırakmak boş bir değer yazmak yerine hiçbir şey kaydetmez.',
    },
    id: {
      titre: 'Cara mengubah metadata PDF, langkah demi langkah',
      intro:
        'Informasi internal PDF — judul, penulis, bahasa yang tercantum — diperbaiki langsung di peramban Anda, tanpa menyentuh isi halaman.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Metadata yang ada langsung ditampilkan, dengan jumlah halaman, ukuran, dan perangkat lunak pembuatnya tepat di atasnya.',
        },
        {
          titre: 'Perbaiki kolom teks',
          texte:
            'Judul, Penulis, Subjek, Kata kunci (dipisahkan koma), dan Pembuat dapat diubah, atau dikosongkan. «Hapus semua» mengosongkan semuanya sekaligus dan, saat disimpan, juga menghapus produser, tanggal, dan metadata XMP.',
        },
        {
          titre: 'Atur dua opsi aksesibilitas',
          texte:
            'Bahasa dokumen (dibaca oleh pembaca layar) dipilih dari daftar; «Tampilkan judul alih-alih nama berkas» menampilkan judul yang diisi pada bilah pembaca PDF, alih-alih nama berkasnya.',
        },
        {
          titre: 'Klik «Simpan metadata»',
          texte:
            'Berkas yang diperbarui diunduh, dengan nilai-nilai barunya.',
        },
      ],
      note:
        'Perangkat lunak pembuat yang ditampilkan di atas tidak dapat diubah, tetapi «Hapus semua» menghapusnya dari berkas yang disimpan; membiarkan bahasa kosong tidak menuliskan apa pun, alih-alih nilai kosong.',
    },
    nl: {
      titre: 'Hoe u de metagegevens van een PDF wijzigt, stap voor stap',
      intro:
        'De interne informatie van een PDF — titel, auteur, opgegeven taal — wordt rechtstreeks in uw browser gecorrigeerd, zonder de inhoud van de pagina’s aan te raken.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'De bestaande metagegevens worden meteen getoond, met het aantal pagina’s, de grootte en het producerende programma erboven.',
        },
        {
          titre: 'Corrigeer de tekstvelden',
          texte:
            'Titel, Auteur, Onderwerp, Trefwoorden (gescheiden door komma’s) en Maker kunnen worden bewerkt of leeggemaakt. «Alles wissen» maakt ze allemaal leeg en verwijdert bij het opslaan ook de producent, de datums en de XMP-metagegevens.',
        },
        {
          titre: 'Pas de twee toegankelijkheidsopties aan',
          texte:
            'De taal van het document (gelezen door schermlezers) wordt in een lijst gekozen; «Titel tonen in plaats van de bestandsnaam» zorgt dat de opgegeven titel verschijnt in de balk van de PDF-lezer, in plaats van de bestandsnaam.',
        },
        {
          titre: 'Klik op «Metagegevens opslaan»',
          texte:
            'Het bijgewerkte bestand wordt gedownload, met de nieuwe waarden.',
        },
      ],
      note:
        'Het bovenaan getoonde producerende programma kan niet worden bewerkt, maar «Alles wissen» verwijdert het uit het opgeslagen bestand; de taal leeg laten slaat niets op, in plaats van een lege waarde.',
    },
    vi: {
      titre: 'Cách chỉnh sửa siêu dữ liệu của một PDF, từng bước',
      intro:
        'Các thông tin nội bộ của một PDF — tiêu đề, tác giả, ngôn ngữ khai báo — được sửa trực tiếp trong trình duyệt của bạn, mà không đụng đến nội dung các trang.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte:
            'Siêu dữ liệu hiện có hiện ra ngay lập tức, cùng với số trang, dung lượng và phần mềm tạo ra tệp ngay phía trên.',
        },
        {
          titre: 'Sửa các trường văn bản',
          texte:
            'Tiêu đề, Tác giả, Chủ đề, Từ khóa (cách nhau bằng dấu phẩy) và Người tạo đều có thể chỉnh sửa hoặc xóa trống. “Xóa hết” làm trống tất cả các trường này và, khi lưu, cũng loại bỏ luôn phần mềm tạo, các ngày tháng và siêu dữ liệu XMP.',
        },
        {
          titre: 'Điều chỉnh hai tùy chọn hỗ trợ tiếp cận',
          texte:
            'Ngôn ngữ của tài liệu (được các trình đọc màn hình sử dụng) được chọn từ một danh sách; “Hiển thị tiêu đề thay vì tên tệp” khiến tiêu đề đã nhập hiện ra trên thanh tiêu đề của trình đọc PDF, thay cho tên tệp.',
        },
        {
          titre: 'Nhấp vào “Lưu siêu dữ liệu”',
          texte: 'Tệp đã cập nhật được tải xuống cùng với các giá trị mới.',
        },
      ],
      note:
        'Phần mềm tạo hiển thị ở phía trên không thể chỉnh sửa được, nhưng “Xóa hết” sẽ loại bỏ nó khỏi tệp đã lưu; để trống ngôn ngữ sẽ không ghi gì cả, thay vì ghi một giá trị rỗng.',
    },
  },

  deverrouiller: {
    fr: {
      titre: 'Comment déverrouiller un PDF, étape par étape',
      intro:
        'La protection d’un PDF dont vous connaissez le mot de passe, ou qui n’en exige aucun pour être lu, est retirée directement dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Un badge indique si un chiffrement est détecté ; VellumPDF tente aussitôt un déverrouillage sans mot de passe.',
        },
        {
          titre: 'Saisissez le mot de passe si demandé',
          texte:
            'Si le document exige son mot de passe d’ouverture, un champ dédié apparaît ; « Mot de passe incorrect » s’affiche en cas d’erreur.',
        },
        {
          titre: 'Cliquez sur « Déverrouiller »',
          texte: 'Le bouton reste désactivé tant qu’aucun mot de passe n’est saisi.',
        },
        {
          titre: 'Téléchargez le fichier obtenu',
          texte:
            'Le message final précise si un vrai mot de passe a été retiré, ou si seules des restrictions (impression, copie, modification) limitaient le fichier sans mot de passe d’ouverture.',
        },
      ],
      note: 'Il n’y a aucune limite au nombre de tentatives de mot de passe : le formulaire réapparaît autant de fois que nécessaire après un mot de passe incorrect, sans blocage temporaire.',
    },
    de: {
      titre: 'PDF entsperren: Schritt für Schritt',
      intro:
        'Der Schutz eines PDF, dessen Passwort Sie kennen, oder das gar keines zum Lesen verlangt, wird direkt in Ihrem Browser entfernt.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Ein Abzeichen zeigt an, ob eine Verschlüsselung erkannt wurde; VellumPDF versucht sofort eine Entsperrung ohne Passwort.',
        },
        {
          titre: 'Geben Sie das Passwort ein, falls verlangt',
          texte:
            'Verlangt das Dokument sein Öffnungspasswort, erscheint ein eigenes Feld; «Falsches Passwort» wird bei einem Fehler angezeigt.',
        },
        {
          titre: 'Klicken Sie auf «Entsperren»',
          texte: 'Die Schaltfläche bleibt deaktiviert, solange kein Passwort eingegeben ist.',
        },
        {
          titre: 'Laden Sie die erhaltene Datei herunter',
          texte:
            'Die Abschlussmeldung gibt an, ob ein echtes Passwort entfernt wurde, oder ob nur Einschränkungen (Drucken, Kopieren, Bearbeiten) die Datei ohne Öffnungspasswort begrenzten.',
        },
      ],
      note: 'Es gibt keine Begrenzung der Passwortversuche: Das Formular erscheint nach einem falschen Passwort so oft wie nötig erneut, ohne vorübergehende Sperre.',
    },
    it: {
      titre: 'Come sbloccare un PDF, passo dopo passo',
      intro:
        'La protezione di un PDF di cui conosce la password, o che non ne richiede alcuna per la lettura, viene tolta direttamente nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Un distintivo indica se viene rilevata una cifratura; VellumPDF tenta subito uno sblocco senza password.',
        },
        {
          titre: 'Digiti la password se richiesta',
          texte:
            'Se il documento richiede la sua password di apertura, appare un campo dedicato; «Password errata» viene mostrato in caso di errore.',
        },
        {
          titre: 'Clicchi su «Sblocca»',
          texte: 'Il pulsante resta disattivato finché non viene digitata alcuna password.',
        },
        {
          titre: 'Scarichi il file ottenuto',
          texte:
            'Il messaggio finale precisa se è stata tolta una vera password, oppure se solo alcune restrizioni (stampa, copia, modifica) limitavano il file senza una password di apertura.',
        },
      ],
      note: 'Non esiste alcun limite al numero di tentativi di password: il modulo ricompare tutte le volte necessarie dopo una password errata, senza alcun blocco temporaneo.',
    },
    en: {
      titre: 'How to unlock a PDF, step by step',
      intro:
        'The protection on a PDF whose password you know, or one that requires none to be read, is removed directly in your browser.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'A badge shows whether encryption is detected; VellumPDF immediately tries to unlock it with no password.',
        },
        {
          titre: 'Enter the password if asked',
          texte:
            'If the document requires its opening password, a dedicated field appears; “Incorrect password” is shown on a mistake.',
        },
        {
          titre: 'Click “Unlock”',
          texte: 'The button stays disabled until a password has been typed.',
        },
        {
          titre: 'Download the resulting file',
          texte:
            'The final message states whether a real password was removed, or only restrictions (printing, copying, editing) limited the file with no opening password.',
        },
      ],
      note: 'There is no limit on password attempts: the form reappears as many times as needed after an incorrect password, with no temporary lockout.',
    },
    es: {
      titre: 'Cómo desbloquear un PDF, paso a paso',
      intro:
        'La protección de un PDF cuya contraseña conoce, o que no exige ninguna para leerse, se retira directamente en su navegador.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Un distintivo indica si se detecta un cifrado; VellumPDF intenta de inmediato un desbloqueo sin contraseña.',
        },
        {
          titre: 'Escriba la contraseña si se solicita',
          texte:
            'Si el documento exige su contraseña de apertura, aparece un campo específico; «Contraseña incorrecta» se muestra en caso de error.',
        },
        {
          titre: 'Haga clic en «Desbloquear»',
          texte: 'El botón permanece desactivado mientras no se haya escrito ninguna contraseña.',
        },
        {
          titre: 'Descargue el archivo obtenido',
          texte:
            'El mensaje final precisa si se retiró una contraseña real, o si solo algunas restricciones (impresión, copia, modificación) limitaban el archivo sin contraseña de apertura.',
        },
      ],
      note: 'No hay ningún límite en el número de intentos de contraseña: el formulario reaparece tantas veces como sea necesario tras una contraseña incorrecta, sin bloqueo temporal.',
    },
    pt: {
      titre: 'Como desbloquear um PDF, passo a passo',
      intro:
        'A proteção de um PDF cuja senha você conhece, ou que não exige nenhuma para ser lido, é removida diretamente no seu navegador.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Um selo indica se uma criptografia foi detectada; o VellumPDF tenta na hora um desbloqueio sem senha.',
        },
        {
          titre: 'Digite a senha, se for pedida',
          texte:
            'Se o documento exigir a senha de abertura, aparece um campo específico; «Senha incorreta» é exibido em caso de erro.',
        },
        {
          titre: 'Clique em «Desbloquear»',
          texte: 'O botão continua desativado enquanto nenhuma senha for digitada.',
        },
        {
          titre: 'Baixe o arquivo obtido',
          texte:
            'A mensagem final informa se uma senha real foi removida, ou se só algumas restrições (impressão, cópia, modificação) limitavam o arquivo sem senha de abertura.',
        },
      ],
      note: 'Não há nenhum limite para o número de tentativas de senha: o formulário reaparece quantas vezes forem necessárias depois de uma senha incorreta, sem bloqueio temporário.',
    },
    hi: {
      titre: 'PDF को अनलॉक कैसे करें, चरण-दर-चरण',
      intro:
        'किसी ऐसी PDF की सुरक्षा, जिसका पासवर्ड आप जानते हैं या जिसे पढ़ने के लिए पासवर्ड नहीं चाहिए, सीधे आपके ब्राउज़र में हटाई जाती है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'एक बैज बताता है कि एन्क्रिप्शन मिला या नहीं; VellumPDF तुरंत बिना पासवर्ड के अनलॉक करने की कोशिश करता है।',
        },
        {
          titre: 'अगर माँगा जाए तो पासवर्ड डालें',
          texte:
            'अगर दस्तावेज़ को खोलने के लिए उसका पासवर्ड चाहिए, तो एक अलग फ़ील्ड दिखता है; गलती होने पर “पासवर्ड गलत है” दिखता है।',
        },
        {
          titre: '“अनलॉक करें” पर क्लिक करें',
          texte: 'जब तक कोई पासवर्ड नहीं लिखा जाता, बटन निष्क्रिय रहता है।',
        },
        {
          titre: 'बनी हुई फ़ाइल डाउनलोड करें',
          texte:
            'अंतिम संदेश बताता है कि कोई असली पासवर्ड हटाया गया, या फ़ाइल को सिर्फ़ कुछ पाबंदियाँ (प्रिंट, कॉपी, बदलाव) बिना खोलने के पासवर्ड के सीमित कर रही थीं।',
        },
      ],
      note: 'पासवर्ड की कोशिशों की कोई सीमा नहीं है: गलत पासवर्ड के बाद फ़ॉर्म जितनी बार ज़रूरी हो दोबारा दिखता है, बिना किसी अस्थायी रोक के।',
    },
    ar: {
      titre: 'كيف تزيل كلمة مرور ملف PDF، خطوة بخطوة',
      intro:
        'تُزال حماية ملف PDF تعرف كلمة مروره، أو لا يتطلب أي كلمة مرور لقراءته، مباشرة داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'تشير شارة إلى ما إذا رُصد تشفير؛ ويحاول VellumPDF فورًا فتح القفل دون كلمة مرور.',
        },
        {
          titre: 'أدخل كلمة المرور إذا طُلبت',
          texte:
            'إذا كان المستند يتطلب كلمة مرور الفتح، يظهر حقل مخصص؛ وتظهر عبارة «كلمة المرور غير صحيحة» في حالة الخطأ.',
        },
        {
          titre: 'انقر على «إزالة كلمة المرور»',
          texte: 'يبقى الزر معطّلًا ما دامت لم تُدخَل كلمة مرور.',
        },
        {
          titre: 'نزّل الملف الناتج',
          texte:
            'تحدد الرسالة الأخيرة ما إذا أُزيلت كلمة مرور فعلية، أو ما إذا كانت قيود فقط (الطباعة والنسخ والتعديل) تحدّ من الملف دون كلمة مرور للفتح.',
        },
      ],
      note: 'لا يوجد أي حد لعدد محاولات كلمة المرور: يظهر النموذج من جديد بقدر ما يلزم بعد كلمة مرور خاطئة، دون أي حجب مؤقت.',
    },
    th: {
      titre: 'วิธีปลดล็อก PDF ทีละขั้นตอน',
      intro:
        'การป้องกันของ PDF ที่คุณทราบรหัสผ่าน หรือที่ไม่ต้องใช้รหัสผ่านเพื่ออ่าน จะถูกลบโดยตรงในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ป้ายแสดงว่าตรวจพบการเข้ารหัสหรือไม่ VellumPDF จะลองปลดล็อกโดยไม่ใช้รหัสผ่านทันที',
        },
        {
          titre: 'ป้อนรหัสผ่านหากถูกขอ',
          texte:
            'หากเอกสารต้องใช้รหัสผ่านสำหรับเปิดไฟล์ จะมีช่องเฉพาะปรากฏขึ้น “รหัสผ่านไม่ถูกต้อง” จะแสดงเมื่อป้อนผิด',
        },
        {
          titre: 'คลิก “ปลดล็อก”',
          texte: 'ปุ่มจะกดไม่ได้ตราบที่ยังไม่ได้ป้อนรหัสผ่าน',
        },
        {
          titre: 'ดาวน์โหลดไฟล์ที่ได้',
          texte:
            'ข้อความสุดท้ายระบุว่ารหัสผ่านจริงถูกลบหรือไม่ หรือมีเพียงข้อจำกัด (การพิมพ์ การคัดลอก การแก้ไข) ที่จำกัดไฟล์โดยไม่มีรหัสผ่านสำหรับเปิดไฟล์',
        },
      ],
      note: 'ไม่มีขีดจำกัดจำนวนครั้งที่ลองรหัสผ่าน แบบฟอร์มจะปรากฏอีกกี่ครั้งก็ได้หลังป้อนรหัสผ่านผิด โดยไม่ถูกบล็อกชั่วคราว',
    },
    ja: {
      titre: 'PDFのロックを解除する手順',
      intro:
        'パスワードをご存じのPDF、または読むのにパスワードを必要としないPDFの保護を、お使いのブラウザー内で直接、取り除きます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            'バッジが、暗号化が検出されたかどうかを示します。VellumPDFは、すぐに、パスワードなしでのロック解除を試みます。',
        },
        {
          titre: '求められたら、パスワードを入力する',
          texte:
            'ドキュメントが、開くためのパスワードを求める場合は、専用の入力欄が表示されます。間違えると、「パスワードが違います」と表示されます。',
        },
        {
          titre: '「ロックを解除」をクリックする',
          texte: 'パスワードが入力されていない間、ボタンは無効のままです。',
        },
        {
          titre: '得られたファイルをダウンロードする',
          texte:
            '最後のメッセージが、実際のパスワードを取り除いたのか、それとも、開くためのパスワードのないファイルを、いくつかの制限（印刷、コピー、変更）が縛っていただけなのかを、知らせます。',
        },
      ],
      note: 'パスワードの試行回数に、制限はありません。間違えたあとは、必要なだけ何度でも、フォームが再表示されます。一時的なロックもありません。',
    },
    uk: {
      titre: 'Як зняти пароль із PDF, крок за кроком',
      intro:
        'Захист PDF, пароль до якого Ви знаєте або для читання якого пароль не потрібен, знімається безпосередньо у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Значок показує, чи виявлено шифрування; VellumPDF одразу намагається розблокувати без пароля.',
        },
        {
          titre: 'Введіть пароль, якщо його запитано',
          texte:
            'Якщо документ вимагає пароль для відкриття, зʼявляється окреме поле; у разі помилки показується «Неправильний пароль».',
        },
        {
          titre: 'Натисніть «Розблокувати»',
          texte: 'Кнопка залишається неактивною, доки не введено жодного пароля.',
        },
        {
          titre: 'Завантажте отриманий файл',
          texte:
            'Заключне повідомлення уточнює, чи було знято справжній пароль, чи лише обмеження (друк, копіювання, зміна) обмежували файл без пароля для відкриття.',
        },
      ],
      note: 'Кількість спроб введення пароля не обмежена: форма зʼявляється стільки разів, скільки потрібно після неправильного пароля, без тимчасового блокування.',
    },
    ko: {
      titre: 'PDF의 잠금을 해제하는 방법, 단계별 안내',
      intro:
        '비밀번호를 알고 있거나, 읽는 데 비밀번호가 필요하지 않은 PDF의 보호를 브라우저에서 바로 제거합니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '배지가 암호화가 감지되었는지 알려 주며, VellumPDF가 즉시 비밀번호 없이 잠금 해제를 시도합니다.',
        },
        {
          titre: '요청되면 비밀번호를 입력하세요',
          texte:
            '문서가 열기 비밀번호를 요구하면 전용 입력란이 나타나며, 오류가 나면 「비밀번호가 올바르지 않습니다」가 표시됩니다.',
        },
        {
          titre: '「잠금 해제」를 클릭하세요',
          texte: '비밀번호를 입력하기 전까지 버튼은 비활성화된 채로 남습니다.',
        },
        {
          titre: '만들어진 파일을 내려받으세요',
          texte:
            '마지막 메시지가 실제 비밀번호가 제거되었는지, 아니면 열기 비밀번호 없이 일부 제한(인쇄, 복사, 수정)만 파일에 걸려 있었는지 알려 줍니다.',
        },
      ],
      note: '비밀번호 시도 횟수에는 제한이 없습니다. 비밀번호가 틀려도 일시적인 차단 없이 필요한 만큼 입력란이 다시 나타납니다.',
    },
    ru: {
      titre: 'Как снять пароль с PDF, шаг за шагом',
      intro:
        'Защита PDF, пароль от которого вам известен или для чтения которого пароль не нужен, снимается прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Значок показывает, обнаружено ли шифрование; VellumPDF сразу пробует снять защиту без пароля.',
        },
        {
          titre: 'Введите пароль, если он запрошен',
          texte:
            'Если документ требует пароль на открытие, появляется специальное поле; при ошибке отображается «Неверный пароль».',
        },
        {
          titre: 'Нажмите «Снять защиту»',
          texte: 'Кнопка остаётся неактивной, пока не введён пароль.',
        },
        {
          titre: 'Скачайте полученный файл',
          texte:
            'Итоговое сообщение уточняет, был ли снят настоящий пароль или файл без пароля на открытие ограничивали только запреты (печать, копирование, изменение).',
        },
      ],
      note: 'Число попыток ввода пароля не ограничено: после неверного пароля форма появляется снова столько раз, сколько нужно, без временной блокировки.',
    },
    zh: {
      titre: '如何解除 PDF 的密码，一步一步来',
      intro:
        '对于您知道密码、或者无需密码就能阅读的 PDF，其保护会直接在您的浏览器中被移除。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '一个徽标会说明是否检测到加密；VellumPDF 会立刻尝试不用密码来解除。',
        },
        {
          titre: '如果需要，请输入密码',
          texte:
            '如果文档需要打开密码，会出现一个专用的输入框；出错时，会显示“密码不正确”。',
        },
        {
          titre: '点击“解除密码”',
          texte: '只要没有输入任何密码，按钮就保持禁用。',
        },
        {
          titre: '下载得到的文件',
          texte:
            '最后的消息会说明：是真正移除了一个密码，还是文件没有打开密码，只是受到一些限制（打印、复制、修改）。',
        },
      ],
      note: '密码的尝试次数没有任何限制：输入错误的密码之后，表单会根据需要反复出现，不会有临时的锁定。',
    },
    pl: {
      titre: 'Jak odblokować plik PDF, krok po kroku',
      intro:
        'Zabezpieczenie pliku PDF, którego hasło znasz, albo który nie wymaga żadnego do odczytania, jest usuwane bezpośrednio w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Odznaka wskazuje, czy wykryto szyfrowanie; VellumPDF od razu próbuje odblokowania bez hasła.',
        },
        {
          titre: 'Wpisz hasło, jeśli jest wymagane',
          texte:
            'Jeśli dokument wymaga hasła otwarcia, pojawia się specjalne pole; w razie błędu wyświetla się „Nieprawidłowe hasło”.',
        },
        {
          titre: 'Kliknij „Odblokuj”',
          texte: 'Przycisk pozostaje wyłączony, dopóki nie wpiszesz żadnego hasła.',
        },
        {
          titre: 'Pobierz uzyskany plik',
          texte:
            'Końcowy komunikat informuje, czy usunięto prawdziwe hasło, czy tylko pewne ograniczenia (drukowanie, kopiowanie, modyfikacja) ograniczały plik bez hasła otwarcia.',
        },
      ],
      note: 'Nie ma żadnego limitu liczby prób hasła: formularz pojawia się ponownie tyle razy, ile potrzeba po nieprawidłowym haśle, bez tymczasowej blokady.',
    },
    tr: {
      titre: 'Bir PDF’in kilidi nasıl açılır, adım adım',
      intro:
        'Parolasını bildiğiniz ya da okunması için hiçbir parola gerektirmeyen bir PDF’in koruması, doğrudan tarayıcınızda kaldırılır.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte:
            'Bir rozet, şifreleme tespit edilip edilmediğini gösterir; VellumPDF hemen parolasız bir kilit açma dener.',
        },
        {
          titre: 'İstenirse parolayı girin',
          texte:
            'Belge açılış parolası gerektiriyorsa özel bir alan görünür; hata durumunda «Yanlış parola» görüntülenir.',
        },
        {
          titre: '«Kilidi aç»a tıklayın',
          texte: 'Hiçbir parola girilmediği sürece düğme devre dışı kalır.',
        },
        {
          titre: 'Elde edilen dosyayı indirin',
          texte:
            'Son mesaj, gerçek bir parolanın kaldırılıp kaldırılmadığını ya da açılış parolası olmayan dosyayı yalnızca bazı kısıtlamaların (yazdırma, kopyalama, değiştirme) sınırlandırıp sınırlandırmadığını bildirir.',
        },
      ],
      note: 'Parola denemelerinin sayısında hiçbir sınır yoktur: yanlış bir paroladan sonra form, geçici bir engelleme olmadan gerektiği kadar tekrar görünür.',
    },
    id: {
      titre: 'Cara membuka kunci PDF, langkah demi langkah',
      intro:
        'Perlindungan PDF yang kata sandinya Anda ketahui, atau yang tidak memerlukan kata sandi untuk dibaca, dihapus langsung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Sebuah lencana menunjukkan apakah enkripsi terdeteksi; VellumPDF langsung mencoba membuka kunci tanpa kata sandi.',
        },
        {
          titre: 'Masukkan kata sandi jika diminta',
          texte:
            'Jika dokumen memerlukan kata sandi pembukanya, kolom khusus muncul; «Kata sandi salah» ditampilkan jika terjadi kesalahan.',
        },
        {
          titre: 'Klik «Buka kunci»',
          texte:
            'Tombol tetap dinonaktifkan selama tidak ada kata sandi yang dimasukkan.',
        },
        {
          titre: 'Unduh berkas yang dihasilkan',
          texte:
            'Pesan akhir menjelaskan apakah kata sandi sungguhan telah dihapus, atau apakah hanya pembatasan (pencetakan, penyalinan, pengeditan) yang membatasi berkas tanpa kata sandi pembuka.',
        },
      ],
      note:
        'Tidak ada batas jumlah percobaan kata sandi: formulir muncul kembali sebanyak yang diperlukan setelah kata sandi yang salah, tanpa pemblokiran sementara.',
    },
    nl: {
      titre: 'Hoe u een PDF ontgrendelt, stap voor stap',
      intro:
        'De beveiliging van een PDF waarvan u het wachtwoord kent, of die geen enkel wachtwoord vereist om te lezen, wordt rechtstreeks in uw browser verwijderd.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Een label geeft aan of er versleuteling is gedetecteerd; VellumPDF probeert meteen een ontgrendeling zonder wachtwoord.',
        },
        {
          titre: 'Voer het wachtwoord in, indien gevraagd',
          texte:
            'Vereist het document een openingswachtwoord, dan verschijnt een specifiek veld; bij een fout wordt «Onjuist wachtwoord» getoond.',
        },
        {
          titre: 'Klik op «Ontgrendelen»',
          texte:
            'De knop blijft uitgeschakeld zolang er geen wachtwoord is ingevoerd.',
        },
        {
          titre: 'Download het verkregen bestand',
          texte:
            'De eindmelding geeft aan of er een echt wachtwoord is verwijderd, of dat er alleen enkele beperkingen (afdrukken, kopiëren, wijzigen) golden voor het bestand zonder openingswachtwoord.',
        },
      ],
      note:
        'Er is geen enkele limiet op het aantal wachtwoordpogingen: het formulier verschijnt zo vaak als nodig opnieuw na een onjuist wachtwoord, zonder tijdelijke blokkering.',
    },
    vi: {
      titre: 'Cách mở khóa một PDF, từng bước',
      intro:
        'Lớp bảo vệ của một PDF mà bạn biết mật khẩu, hoặc không cần mật khẩu nào để đọc, được gỡ bỏ trực tiếp trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte:
            'Một huy hiệu cho biết có phát hiện mã hóa hay không; VellumPDF lập tức thử mở khóa mà không cần mật khẩu.',
        },
        {
          titre: 'Nhập mật khẩu nếu được yêu cầu',
          texte:
            'Nếu tài liệu yêu cầu mật khẩu mở tệp, một ô nhập liệu riêng sẽ hiện ra; “Sai mật khẩu” hiển thị khi có lỗi.',
        },
        {
          titre: 'Nhấp vào “Mở khóa”',
          texte: 'Nút này vẫn bị vô hiệu hóa chừng nào chưa nhập mật khẩu.',
        },
        {
          titre: 'Tải xuống tệp thu được',
          texte:
            'Thông báo cuối cùng cho biết liệu một mật khẩu thực sự đã được gỡ bỏ, hay chỉ có các hạn chế (in, sao chép, chỉnh sửa) giới hạn tệp mà không cần mật khẩu mở tệp.',
        },
      ],
      note: 'Không có giới hạn nào về số lần thử mật khẩu: biểu mẫu hiện lại bao nhiêu lần cũng được sau một mật khẩu sai, không hề bị khóa tạm thời.',
    },
  },

  proteger: {
    fr: {
      titre: 'Comment protéger un PDF par mot de passe, étape par étape',
      intro:
        'Un mot de passe chiffre le document en AES-256, directement dans votre navigateur ; des droits d’usage peuvent en plus être restreints.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Si le fichier est déjà chiffré, l’outil le signale et propose de le déverrouiller d’abord ; sinon, le formulaire de mot de passe apparaît.',
        },
        {
          titre: 'Choisissez un mot de passe',
          texte:
            'Un indicateur à trois barres classe sa robustesse en direct — faible, correct ou solide — au fur et à mesure de la saisie.',
        },
        {
          titre: 'Confirmez le mot de passe',
          texte:
            'Retapez-le dans le second champ ; un message signale immédiatement s’il ne correspond pas au premier.',
        },
        {
          titre: 'Restreignez les droits, si besoin',
          texte:
            'La section « Restreindre les droits », repliée par défaut, règle l’impression, la copie, la modification, les commentaires, le remplissage des formulaires et l’assemblage des pages, avec un mot de passe de propriétaire facultatif. « Aucun mot de passe d’ouverture » laisse le document s’ouvrir librement.',
        },
        {
          titre: 'Cliquez sur « Protéger le document »',
          texte:
            'Le bouton reste désactivé tant que les deux mots de passe ne sont pas identiques. Si « Aucun mot de passe d’ouverture » est coché, cette condition ne s’applique pas.',
        },
        {
          titre: 'Notez le mot de passe avant de fermer l’onglet',
          texte:
            'Le fichier chiffré se télécharge avec un rappel : sans ce mot de passe, personne — pas même VellumPDF — ne peut récupérer le contenu.',
        },
      ],
      note: 'Un document déjà chiffré ne peut pas être protégé une seconde fois : l’outil bloque l’opération et propose de passer d’abord par le déverrouillage.',
    },
    de: {
      titre: 'PDF mit einem Passwort schützen: Schritt für Schritt',
      intro:
        'Ein Passwort verschlüsselt das Dokument mit AES-256, direkt in Ihrem Browser; zusätzlich lassen sich Nutzungsrechte einschränken.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Ist die Datei bereits verschlüsselt, weist das Werkzeug darauf hin und schlägt vor, sie zuerst zu entsperren; andernfalls erscheint das Passwortformular.',
        },
        {
          titre: 'Wählen Sie ein Passwort',
          texte:
            'Eine Anzeige mit drei Balken stuft seine Stärke live ein — schwach, passend oder stark — während Sie tippen.',
        },
        {
          titre: 'Bestätigen Sie das Passwort',
          texte:
            'Tippen Sie es im zweiten Feld erneut ein; eine Meldung zeigt sofort an, wenn es nicht mit dem ersten übereinstimmt.',
        },
        {
          titre: 'Schränken Sie bei Bedarf die Rechte ein',
          texte:
            'Der standardmässig eingeklappte Bereich «Rechte einschränken» regelt Drucken, Kopieren, Ändern, Kommentare, das Ausfüllen von Formularen und das Zusammenstellen der Seiten, mit einem freiwilligen Eigentümer-Passwort. «Kein Passwort zum Öffnen» lässt das Dokument frei öffnen.',
        },
        {
          titre: 'Klicken Sie auf «Dokument schützen»',
          texte:
            'Die Schaltfläche bleibt deaktiviert, solange die beiden Passwörter nicht identisch sind. Ist «Kein Passwort zum Öffnen» angekreuzt, entfällt diese Bedingung.',
        },
        {
          titre: 'Notieren Sie sich das Passwort, bevor Sie den Tab schliessen',
          texte:
            'Die verschlüsselte Datei wird mit einem Hinweis heruntergeladen: Ohne dieses Passwort kann niemand — auch VellumPDF nicht — den Inhalt wiederherstellen.',
        },
      ],
      note: 'Ein bereits verschlüsseltes Dokument kann nicht ein zweites Mal geschützt werden: Das Werkzeug blockiert den Vorgang und schlägt vor, zuerst zu entsperren.',
    },
    it: {
      titre: 'Come proteggere un PDF con una password, passo dopo passo',
      intro:
        'Una password cifra il documento in AES-256, direttamente nel Suo browser; in più si possono limitare i diritti d’uso.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Se il file è già cifrato, lo strumento lo segnala e propone di sbloccarlo prima; altrimenti appare il modulo della password.',
        },
        {
          titre: 'Scelga una password',
          texte:
            'Un indicatore a tre barre ne classifica la robustezza in tempo reale — debole, corretta o robusta — mentre digita.',
        },
        {
          titre: 'Confermi la password',
          texte:
            'La ridigiti nel secondo campo; un messaggio segnala subito se non corrisponde alla prima.',
        },
        {
          titre: 'Limiti i diritti, se serve',
          texte:
            'La sezione «Limiti i diritti», chiusa di norma, regola stampa, copia, modifica, commenti, compilazione dei moduli e assemblaggio delle pagine, con una password del proprietario facoltativa. «Nessuna password di apertura» lascia che il documento si apra liberamente.',
        },
        {
          titre: 'Clicchi su «Proteggi il documento»',
          texte:
            'Il pulsante resta disattivato finché le due password non sono identiche. Se «Nessuna password di apertura» è selezionata, questa condizione non vale.',
        },
        {
          titre: 'Annoti la password prima di chiudere la scheda',
          texte:
            'Il file cifrato viene scaricato con un promemoria: senza questa password, nessuno — nemmeno VellumPDF — può recuperare il contenuto.',
        },
      ],
      note: 'Un documento già cifrato non può essere protetto una seconda volta: lo strumento blocca l’operazione e propone di passare prima dallo sblocco.',
    },
    en: {
      titre: 'How to protect a PDF with a password, step by step',
      intro:
        'A password encrypts the document with AES-256, right in your browser; usage rights can be restricted as well.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte:
            'If the file is already encrypted, the tool points this out and suggests unlocking it first; otherwise, the password form appears.',
        },
        {
          titre: 'Choose a password',
          texte:
            'A three-bar indicator ranks its strength live — weak, fair, or strong — as you type.',
        },
        {
          titre: 'Confirm the password',
          texte:
            'Retype it in the second field; a message flags right away if it doesn’t match the first.',
        },
        {
          titre: 'Restrict rights, if needed',
          texte:
            'The “Restrict rights” section, collapsed by default, controls printing, copying, editing, comments, form filling and page assembly, with an optional owner password. “No password to open” lets the document open freely.',
        },
        {
          titre: 'Click “Protect the document”',
          texte:
            'The button stays disabled until the two passwords match. When “No password to open” is ticked, this condition does not apply.',
        },
        {
          titre: 'Write the password down before closing the tab',
          texte:
            'The encrypted file downloads with a reminder: without this password, no one — not even VellumPDF — can recover the content.',
        },
      ],
      note: 'A document that is already encrypted cannot be protected a second time: the tool blocks the operation and suggests unlocking it first.',
    },
    es: {
      titre: 'Cómo proteger un PDF con contraseña, paso a paso',
      intro:
        'Una contraseña cifra el documento en AES-256, directamente en su navegador; además, se pueden restringir los derechos de uso.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Si el archivo ya está cifrado, la herramienta lo indica y propone desbloquearlo primero; en caso contrario, aparece el formulario de contraseña.',
        },
        {
          titre: 'Elija una contraseña',
          texte:
            'Un indicador de tres barras clasifica su solidez en tiempo real — débil, aceptable o sólida — a medida que escribe.',
        },
        {
          titre: 'Confirme la contraseña',
          texte:
            'Vuelva a escribirla en el segundo campo; un mensaje avisa de inmediato si no coincide con la primera.',
        },
        {
          titre: 'Restrinja los derechos, si hace falta',
          texte:
            'La sección «Restringir los derechos», plegada por defecto, regula la impresión, la copia, la modificación, los comentarios, el relleno de formularios y la composición de las páginas, con una contraseña de propietario opcional. «Sin contraseña de apertura» deja que el documento se abra libremente.',
        },
        {
          titre: 'Haga clic en «Proteger el documento»',
          texte:
            'El botón permanece desactivado mientras las dos contraseñas no sean idénticas. Si «Sin contraseña de apertura» está marcada, esta condición no se aplica.',
        },
        {
          titre: 'Anote la contraseña antes de cerrar la pestaña',
          texte:
            'El archivo cifrado se descarga con un recordatorio: sin esta contraseña, nadie — ni siquiera VellumPDF — puede recuperar el contenido.',
        },
      ],
      note: 'Un documento ya cifrado no puede protegerse una segunda vez: la herramienta bloquea la operación y propone pasar primero por el desbloqueo.',
    },
    pt: {
      titre: 'Como proteger um PDF com senha, passo a passo',
      intro:
        'Uma senha criptografa o documento em AES-256, direto no seu navegador; além disso, é possível restringir os direitos de uso.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Se o arquivo já estiver criptografado, a ferramenta avisa e sugere desbloqueá-lo primeiro; caso contrário, aparece o formulário de senha.',
        },
        {
          titre: 'Escolha uma senha',
          texte:
            'Um indicador de três barras classifica a força dela em tempo real — fraca, razoável ou forte — à medida que você digita.',
        },
        {
          titre: 'Confirme a senha',
          texte:
            'Digite-a de novo no segundo campo; uma mensagem avisa na hora se ela não coincidir com a primeira.',
        },
        {
          titre: 'Restrinja os direitos, se precisar',
          texte:
            'A seção «Restringir os direitos», recolhida por padrão, regula a impressão, a cópia, a modificação, os comentários, o preenchimento de formulários e a montagem das páginas, com uma senha de proprietário opcional. «Sem senha de abertura» deixa o documento abrir livremente.',
        },
        {
          titre: 'Clique em «Proteger o documento»',
          texte:
            'O botão continua desativado enquanto as duas senhas não forem idênticas. Se «Sem senha de abertura» estiver marcada, essa condição não se aplica.',
        },
        {
          titre: 'Anote a senha antes de fechar a aba',
          texte:
            'O arquivo criptografado é baixado com um lembrete: sem essa senha, ninguém — nem mesmo o VellumPDF — consegue recuperar o conteúdo.',
        },
      ],
      note: 'Um documento já criptografado não pode ser protegido uma segunda vez: a ferramenta bloqueia a operação e sugere passar primeiro pelo desbloqueio.',
    },
    hi: {
      titre: 'PDF को पासवर्ड से कैसे सुरक्षित करें, चरण-दर-चरण',
      intro:
        'पासवर्ड दस्तावेज़ को सीधे आपके ब्राउज़र में AES-256 में एन्क्रिप्ट करता है; इसके अलावा इस्तेमाल के अधिकार भी सीमित किए जा सकते हैं।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'अगर फ़ाइल पहले से एन्क्रिप्टेड है, तो टूल यह बताता है और पहले उसे अनलॉक करने का सुझाव देता है; वरना पासवर्ड का फ़ॉर्म दिखता है।',
        },
        {
          titre: 'कोई पासवर्ड चुनें',
          texte:
            'तीन पट्टियों वाला सूचक लिखते-लिखते उसकी मज़बूती को सीधे आँकता है — कमज़ोर, ठीक-ठाक या मज़बूत।',
        },
        {
          titre: 'पासवर्ड की पुष्टि करें',
          texte:
            'उसे दूसरे फ़ील्ड में फिर लिखें; अगर वह पहले से मेल न खाए तो एक संदेश तुरंत बताता है।',
        },
        {
          titre: 'ज़रूरत हो तो अधिकार सीमित करें',
          texte:
            '“अधिकार सीमित करें” खंड, जो डिफ़ॉल्ट रूप से सिमटा रहता है, प्रिंट, कॉपी, बदलाव, टिप्पणियाँ, फ़ॉर्म भरना और पृष्ठों को जोड़ना तय करता है, एक वैकल्पिक मालिक-पासवर्ड के साथ। “खोलने के लिए कोई पासवर्ड नहीं” दस्तावेज़ को आसानी से खुलने देता है।',
        },
        {
          titre: '“दस्तावेज़ सुरक्षित करें” पर क्लिक करें',
          texte:
            'जब तक दोनों पासवर्ड एक जैसे न हों, बटन निष्क्रिय रहता है। अगर “खोलने के लिए कोई पासवर्ड नहीं” चुना है, तो यह शर्त लागू नहीं होती।',
        },
        {
          titre: 'टैब बंद करने से पहले पासवर्ड लिख लें',
          texte:
            'एन्क्रिप्टेड फ़ाइल एक याद-दिलाने वाले संदेश के साथ डाउनलोड होती है: इस पासवर्ड के बिना कोई भी — VellumPDF भी नहीं — सामग्री वापस नहीं ला सकता।',
        },
      ],
      note: 'पहले से एन्क्रिप्टेड दस्तावेज़ को दूसरी बार सुरक्षित नहीं किया जा सकता: टूल यह क्रिया रोक देता है और पहले अनलॉक से गुज़रने का सुझाव देता है।',
    },
    ar: {
      titre: 'كيف تحمي ملف PDF بكلمة مرور، خطوة بخطوة',
      intro:
        'تشفّر كلمة المرور المستند بمعيار AES-256، مباشرة داخل متصفحك؛ ويمكن إضافة قيود على حقوق الاستخدام.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'إذا كان الملف مشفّرًا بالفعل، تنبّه الأداة إلى ذلك وتقترح إزالة الحماية أولًا؛ وإلا ظهر نموذج كلمة المرور.',
        },
        {
          titre: 'اختر كلمة مرور',
          texte:
            'يصنّف مؤشر من ثلاثة أشرطة متانتها مباشرة — ضعيفة أو مقبولة أو قوية — أثناء الكتابة.',
        },
        {
          titre: 'أكّد كلمة المرور',
          texte:
            'أعد كتابتها في الحقل الثاني؛ وتنبّه رسالة فورًا إذا لم تطابق الأولى.',
        },
        {
          titre: 'قيّد الحقوق، عند الحاجة',
          texte:
            'يضبط القسم «تقييد الحقوق»، المطوي افتراضيًا، الطباعة والنسخ والتعديل والتعليقات وتعبئة النماذج وتجميع الصفحات، مع كلمة مرور مالك اختيارية. ويترك «بدون كلمة مرور للفتح» المستند يُفتح بحرية.',
        },
        {
          titre: 'انقر على «حماية المستند»',
          texte:
            'يبقى الزر معطّلًا ما دامت كلمتا المرور غير متطابقتين. وإذا حُدِّد «بدون كلمة مرور للفتح»، فلا ينطبق هذا الشرط.',
        },
        {
          titre: 'دوّن كلمة المرور قبل إغلاق علامة التبويب',
          texte:
            'يُنزَّل الملف المشفّر مع تذكير: بدون كلمة المرور هذه، لا يستطيع أحد — ولا حتى VellumPDF — استرجاع المحتوى.',
        },
      ],
      note: 'لا يمكن حماية مستند مشفّر بالفعل مرة ثانية: تمنع الأداة العملية وتقترح المرور أولًا بإزالة كلمة المرور.',
    },
    th: {
      titre: 'วิธีป้องกัน PDF ด้วยรหัสผ่านทีละขั้นตอน',
      intro:
        'รหัสผ่านเข้ารหัสเอกสารด้วย AES-256 โดยตรงในเบราว์เซอร์ของคุณ และยังจำกัดสิทธิ์การใช้งานเพิ่มเติมได้',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'หากไฟล์ถูกเข้ารหัสแล้ว เครื่องมือจะแจ้งและเสนอให้ปลดล็อกก่อน หากไม่ จะแสดงแบบฟอร์มรหัสผ่าน',
        },
        {
          titre: 'ตั้งรหัสผ่าน',
          texte:
            'ตัวบอกสามแถบจัดระดับความแข็งแรงแบบสดขณะพิมพ์ คือ อ่อน พอใช้ หรือแข็งแรง',
        },
        {
          titre: 'ยืนยันรหัสผ่าน',
          texte:
            'พิมพ์อีกครั้งในช่องที่สอง ข้อความจะแจ้งทันทีหากไม่ตรงกับช่องแรก',
        },
        {
          titre: 'จำกัดสิทธิ์ หากต้องการ',
          texte:
            'ส่วน “จำกัดสิทธิ์” ซึ่งพับไว้ตามค่าเริ่มต้น ตั้งค่าการพิมพ์ การคัดลอก การแก้ไข ความคิดเห็น การกรอกแบบฟอร์ม และการประกอบหน้า พร้อมรหัสผ่านเจ้าของที่ไม่บังคับ “ไม่มีรหัสผ่านสำหรับเปิดไฟล์” ปล่อยให้เอกสารเปิดได้อย่างอิสระ',
        },
        {
          titre: 'คลิก “ป้องกันเอกสาร”',
          texte:
            'ปุ่มจะกดไม่ได้ตราบที่รหัสผ่านสองช่องไม่เหมือนกัน หากเลือก “ไม่มีรหัสผ่านสำหรับเปิดไฟล์” เงื่อนไขนี้จะไม่ใช้',
        },
        {
          titre: 'จดรหัสผ่านก่อนปิดแท็บ',
          texte:
            'ไฟล์ที่เข้ารหัสจะถูกดาวน์โหลดพร้อมข้อความเตือน หากไม่มีรหัสผ่านนี้ ไม่มีใคร แม้แต่ VellumPDF ก็กู้คืนเนื้อหาไม่ได้',
        },
      ],
      note: 'เอกสารที่เข้ารหัสแล้วป้องกันซ้ำเป็นครั้งที่สองไม่ได้ เครื่องมือจะบล็อกการดำเนินการและเสนอให้ผ่านการปลดล็อกก่อน',
    },
    ja: {
      titre: 'PDFをパスワードで保護する手順',
      intro:
        'パスワードが、ドキュメントをAES-256で暗号化します。お使いのブラウザー内で直接行われ、さらに、使用の権限を制限することもできます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            'ファイルがすでに暗号化されている場合、ツールがそれを知らせ、先にロックを解除することを提案します。そうでなければ、パスワードのフォームが表示されます。',
        },
        {
          titre: 'パスワードを決める',
          texte:
            '3本の棒でできたインジケーターが、入力するにつれて、その強さを、弱い、まずまず、強い、の3段階でリアルタイムに示します。',
        },
        {
          titre: 'パスワードを確認する',
          texte:
            '2つ目の欄に、もう一度入力します。1つ目と一致しなければ、すぐにメッセージで知らされます。',
        },
        {
          titre: '必要なら、権限を制限する',
          texte:
            '「権限を制限」のセクションは、既定では折りたたまれており、印刷、コピー、変更、コメント、フォームへの入力、ページの組み替えを調整できます。所有者パスワードは任意です。「開くためのパスワードなし」にすると、ドキュメントは自由に開けます。',
        },
        {
          titre: '「ドキュメントを保護」をクリックする',
          texte:
            '2つのパスワードが同じになるまで、ボタンは無効のままです。「開くためのパスワードなし」にチェックが入っている場合、この条件は適用されません。',
        },
        {
          titre: 'タブを閉じる前に、パスワードを控える',
          texte:
            '暗号化されたファイルは、注意書きとともにダウンロードされます。このパスワードがなければ、誰も（VellumPDFでさえも）、内容を取り戻せません。',
        },
      ],
      note: 'すでに暗号化されているドキュメントを、もう一度保護することはできません。ツールはこの操作をブロックし、先にロック解除を通すよう提案します。',
    },
    uk: {
      titre: 'Як захистити PDF паролем, крок за кроком',
      intro:
        'Пароль шифрує документ в AES-256 безпосередньо у Вашому браузері; крім того, можна обмежити права використання.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Якщо файл уже зашифровано, інструмент повідомляє про це й пропонує спершу його розблокувати; інакше зʼявляється форма пароля.',
        },
        {
          titre: 'Оберіть пароль',
          texte:
            'Індикатор із трьох смуг у реальному часі оцінює його надійність (слабкий, прийнятний чи надійний) в міру введення.',
        },
        {
          titre: 'Підтвердьте пароль',
          texte:
            'Введіть його знову в друге поле; повідомлення одразу сигналізує, якщо він не збігається з першим.',
        },
        {
          titre: 'За потреби обмежте права',
          texte:
            'Розділ «Обмежити права», за замовчуванням згорнутий, регулює друк, копіювання, зміну, коментарі, заповнення форм і складання сторінок, із необовʼязковим паролем власника. «Без пароля для відкриття» дозволяє документу відкриватися вільно.',
        },
        {
          titre: 'Натисніть «Захистити документ»',
          texte:
            'Кнопка залишається неактивною, доки обидва паролі не збігаються. Якщо позначено «Без пароля для відкриття», ця умова не застосовується.',
        },
        {
          titre: 'Запишіть пароль, перш ніж закрити вкладку',
          texte:
            'Зашифрований файл завантажується з нагадуванням: без цього пароля ніхто, навіть VellumPDF, не може відновити вміст.',
        },
      ],
      note: 'Уже зашифрований документ не можна захистити вдруге: інструмент блокує операцію й пропонує спершу виконати розблокування.',
    },
    ko: {
      titre: 'PDF를 비밀번호로 보호하는 방법, 단계별 안내',
      intro:
        '비밀번호가 브라우저에서 바로 문서를 AES-256으로 암호화하며, 사용 권한을 추가로 제한할 수도 있습니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '파일이 이미 암호화되어 있으면 도구가 알려 주고 먼저 잠금을 해제하라고 안내합니다. 그렇지 않으면 비밀번호 양식이 나타납니다.',
        },
        {
          titre: '비밀번호를 정하세요',
          texte:
            '입력하는 동안 막대 세 개의 표시기가 약함, 보통, 강함으로 강도를 실시간으로 분류합니다.',
        },
        {
          titre: '비밀번호를 확인하세요',
          texte:
            '두 번째 입력란에 다시 입력하세요. 첫 번째와 일치하지 않으면 메시지가 바로 알려 줍니다.',
        },
        {
          titre: '필요하면 권한을 제한하세요',
          texte:
            '기본적으로 접혀 있는 「권한 제한」 섹션에서 인쇄, 복사, 수정, 댓글, 양식 작성, 페이지 구성을 조절하며, 선택 사항인 소유자 비밀번호를 지정할 수 있습니다. 「열기 비밀번호 없음」을 선택하면 문서가 자유롭게 열립니다.',
        },
        {
          titre: '「문서 보호」를 클릭하세요',
          texte:
            '두 비밀번호가 같지 않으면 버튼은 비활성화된 채로 남습니다. 「열기 비밀번호 없음」을 선택했다면 이 조건은 적용되지 않습니다.',
        },
        {
          titre: '탭을 닫기 전에 비밀번호를 적어 두세요',
          texte:
            '암호화된 파일이 안내 문구와 함께 내려받아집니다. 이 비밀번호가 없으면 누구도, VellumPDF조차도 내용을 되살릴 수 없습니다.',
        },
      ],
      note: '이미 암호화된 문서는 두 번 보호할 수 없습니다. 도구가 작업을 막고 먼저 잠금 해제를 거치라고 안내합니다.',
    },
    ru: {
      titre: 'Как защитить PDF паролем, шаг за шагом',
      intro:
        'Пароль шифрует документ по стандарту AES-256 прямо в вашем браузере; дополнительно можно ограничить права на использование.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Если файл уже зашифрован, инструмент сообщает об этом и предлагает сначала снять защиту; в противном случае появляется форма пароля.',
        },
        {
          titre: 'Придумайте пароль',
          texte:
            'Индикатор из трёх полос оценивает его надёжность в реальном времени — слабый, приемлемый или надёжный — по мере ввода.',
        },
        {
          titre: 'Подтвердите пароль',
          texte:
            'Введите его заново во втором поле; сообщение сразу предупредит, если он не совпадает с первым.',
        },
        {
          titre: 'При необходимости ограничьте права',
          texte:
            'Раздел «Ограничить права», по умолчанию свёрнутый, настраивает печать, копирование, изменение, комментарии, заполнение форм и сборку страниц с необязательным паролем владельца. «Без пароля на открытие» позволяет документу открываться свободно.',
        },
        {
          titre: 'Нажмите «Защитить документ»',
          texte:
            'Кнопка остаётся неактивной, пока два пароля не совпадут. Если отмечено «Без пароля на открытие», это условие не применяется.',
        },
        {
          titre: 'Запишите пароль, прежде чем закрывать вкладку',
          texte:
            'Зашифрованный файл скачивается с напоминанием: без этого пароля никто — даже VellumPDF — не сможет восстановить содержимое.',
        },
      ],
      note: 'Уже зашифрованный документ нельзя защитить повторно: инструмент блокирует операцию и предлагает сначала снять защиту.',
    },
    zh: {
      titre: '如何用密码保护 PDF，一步一步来',
      intro:
        '密码会用 AES-256 加密文档，直接在您的浏览器中完成；此外，还可以限制使用权限。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '如果文件已经加密，工具会指出这一点，并建议先解除密码；否则，会出现密码表单。',
        },
        {
          titre: '设置密码',
          texte:
            '随着您的输入，一个三格的指示条会实时给出强度等级——弱、中或强。',
        },
        {
          titre: '确认密码',
          texte:
            '在第二个输入框中再输入一次；如果与第一个不一致，会立刻有消息提示。',
        },
        {
          titre: '如有需要，限制权限',
          texte:
            '“限制权限”部分默认是折叠的，可设置打印、复制、修改、评论、填写表单和组合页面，并可设置可选的所有者密码。“不设打开密码”则让文档可以直接打开。',
        },
        {
          titre: '点击“保护文档”',
          texte:
            '只要两个密码不一致，按钮就保持禁用。如果勾选了“不设打开密码”，这一条件就不适用。',
        },
        {
          titre: '在关闭标签页之前，请记下密码',
          texte:
            '加密后的文件会连同一条提醒一起被下载：没有这个密码，任何人——甚至 VellumPDF——都无法找回其中的内容。',
        },
      ],
      note: '已经加密的文档不能再被保护第二次：工具会阻止这一操作，并建议先通过解除密码来处理。',
    },
    pl: {
      titre: 'Jak zabezpieczyć plik PDF hasłem, krok po kroku',
      intro:
        'Hasło szyfruje dokument w standardzie AES-256, bezpośrednio w Twojej przeglądarce; dodatkowo można ograniczyć prawa użytkowania.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Jeśli plik jest już zaszyfrowany, narzędzie ostrzega i sugeruje najpierw go odblokować; w przeciwnym razie pojawia się formularz hasła.',
        },
        {
          titre: 'Wybierz hasło',
          texte:
            'Wskaźnik trzech pasków klasyfikuje jego siłę na bieżąco — słabe, wystarczające albo silne — w miarę pisania.',
        },
        {
          titre: 'Potwierdź hasło',
          texte:
            'Wpisz je ponownie w drugim polu; komunikat od razu ostrzega, jeśli nie zgadza się z pierwszym.',
        },
        {
          titre: 'W razie potrzeby ogranicz prawa',
          texte:
            'Sekcja „Ograniczyć uprawnienia”, domyślnie zwinięta, reguluje drukowanie, kopiowanie, modyfikację, komentarze, wypełnianie formularzy i montaż stron, z opcjonalnym hasłem właściciela. „Bez hasła otwarcia” pozwala dokumentowi otwierać się swobodnie.',
        },
        {
          titre: 'Kliknij „Zabezpiecz dokument”',
          texte:
            'Przycisk pozostaje wyłączony, dopóki oba hasła nie są identyczne. Jeśli zaznaczono „Bez hasła otwarcia”, ten warunek nie ma zastosowania.',
        },
        {
          titre: 'Zapisz hasło przed zamknięciem karty',
          texte:
            'Zaszyfrowany plik zostaje pobrany z przypomnieniem: bez tego hasła nikt — nawet VellumPDF — nie może odzyskać treści.',
        },
      ],
      note: 'Już zaszyfrowanego dokumentu nie można zabezpieczyć po raz drugi: narzędzie blokuje operację i sugeruje najpierw przejść przez odblokowanie.',
    },
    tr: {
      titre: 'Bir PDF parolayla nasıl korunur, adım adım',
      intro:
        'Bir parola, belgeyi doğrudan tarayıcınızda AES-256 ile şifreler; ayrıca kullanım haklarını da kısıtlayabilirsiniz.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte:
            'Dosya zaten şifreliyse araç sizi uyarır ve önce kilidini açmanızı önerir; aksi hâlde parola formu görünür.',
        },
        {
          titre: 'Bir parola seçin',
          texte:
            'Yazdıkça üç çubuklu bir gösterge, parolanın gücünü — zayıf, makul ya da güçlü — anlık olarak sınıflandırır.',
        },
        {
          titre: 'Parolayı onaylayın',
          texte:
            'İkinci alana aynı parolayı yeniden yazın; ilkiyle eşleşmezse bir mesaj hemen uyarır.',
        },
        {
          titre: 'Gerekirse hakları kısıtlayın',
          texte:
            'Varsayılan olarak kapalı olan «Hakları kısıtla» bölümü; yazdırmayı, kopyalamayı, değiştirmeyi, yorumları, form doldurmayı ve sayfa düzenlemeyi, isteğe bağlı bir sahip parolasıyla denetler. «Açılış parolası yok» seçeneği belgenin serbestçe açılmasını sağlar.',
        },
        {
          titre: '«Belgeyi koru»ya tıklayın',
          texte:
            'İki parola aynı olmadığı sürece düğme devre dışı kalır. «Açılış parolası yok» işaretliyse bu koşul geçerli değildir.',
        },
        {
          titre: 'Sekmeyi kapatmadan önce parolayı not edin',
          texte:
            'Şifrelenmiş dosya bir hatırlatmayla birlikte indirilir: bu parola olmadan hiç kimse — VellumPDF bile — içeriği geri alamaz.',
        },
      ],
      note: 'Zaten şifreli bir belge ikinci kez korunamaz: araç işlemi engeller ve önce kilit açma işleminden geçmenizi önerir.',
    },
    id: {
      titre: 'Cara melindungi PDF dengan kata sandi, langkah demi langkah',
      intro:
        'Kata sandi mengenkripsi dokumen dengan AES-256, langsung di peramban Anda; hak penggunaan juga dapat dibatasi.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Jika berkas sudah terenkripsi, alat ini menandainya dan menawarkan untuk membuka kuncinya terlebih dahulu; jika tidak, formulir kata sandi muncul.',
        },
        {
          titre: 'Pilih kata sandi',
          texte:
            'Indikator tiga bilah mengelompokkan kekuatannya secara langsung — lemah, cukup, atau kuat — seiring pengetikan.',
        },
        {
          titre: 'Konfirmasi kata sandi',
          texte:
            'Ketik ulang pada kolom kedua; sebuah pesan langsung menandakan jika tidak sesuai dengan yang pertama.',
        },
        {
          titre: 'Batasi hak, jika perlu',
          texte:
            'Bagian «Batasi hak», tertutup secara baku, mengatur pencetakan, penyalinan, pengeditan, komentar, pengisian formulir, dan penggabungan halaman, dengan kata sandi pemilik yang opsional. «Tanpa kata sandi pembuka» membiarkan dokumen terbuka secara bebas.',
        },
        {
          titre: 'Klik «Lindungi dokumen»',
          texte:
            'Tombol tetap dinonaktifkan selama kedua kata sandi belum identik. Jika «Tanpa kata sandi pembuka» dicentang, syarat ini tidak berlaku.',
        },
        {
          titre: 'Catat kata sandinya sebelum menutup tab',
          texte:
            'Berkas terenkripsi diunduh dengan sebuah pengingat: tanpa kata sandi ini, tidak ada yang bisa — bahkan VellumPDF sekalipun — memulihkan isinya.',
        },
      ],
      note:
        'Dokumen yang sudah terenkripsi tidak dapat dilindungi untuk kedua kalinya: alat ini memblokir operasi tersebut dan menyarankan untuk membuka kuncinya terlebih dahulu.',
    },
    nl: {
      titre: 'Hoe u een PDF met een wachtwoord beveiligt, stap voor stap',
      intro:
        'Een wachtwoord versleutelt het document in AES-256, rechtstreeks in uw browser; bovendien kunt u de gebruiksrechten beperken.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Is het bestand al versleuteld, dan waarschuwt de tool en stelt voor het eerst te ontgrendelen; anders verschijnt het wachtwoordformulier.',
        },
        {
          titre: 'Kies een wachtwoord',
          texte:
            'Een indicator met drie balkjes beoordeelt de sterkte ervan in real time — zwak, redelijk of sterk — terwijl u typt.',
        },
        {
          titre: 'Bevestig het wachtwoord',
          texte:
            'Typ het opnieuw in het tweede veld; een melding waarschuwt meteen als het niet overeenkomt met het eerste.',
        },
        {
          titre: 'Beperk de rechten, indien nodig',
          texte:
            'Het gedeelte «Rechten beperken», standaard ingeklapt, regelt afdrukken, kopiëren, wijzigen, opmerkingen, het invullen van formulieren en het samenvoegen van pagina’s, met een optioneel eigenaarswachtwoord. «Geen openingswachtwoord» laat het document vrij openen.',
        },
        {
          titre: 'Klik op «Document beveiligen»',
          texte:
            'De knop blijft uitgeschakeld zolang de twee wachtwoorden niet identiek zijn. Is «Geen openingswachtwoord» aangevinkt, dan geldt die voorwaarde niet.',
        },
        {
          titre: 'Noteer het wachtwoord voordat u het tabblad sluit',
          texte:
            'Het versleutelde bestand wordt gedownload met een herinnering: zonder dit wachtwoord kan niemand — zelfs VellumPDF niet — de inhoud terughalen.',
        },
      ],
      note:
        'Een al versleuteld document kan niet nogmaals worden beveiligd: de tool blokkeert de bewerking en stelt voor eerst te ontgrendelen.',
    },
    vi: {
      titre: 'Cách bảo vệ một PDF bằng mật khẩu, từng bước',
      intro:
        'Một mật khẩu mã hóa tài liệu bằng AES-256, ngay trong trình duyệt của bạn; các quyền sử dụng cũng có thể bị giới hạn thêm.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte:
            'Nếu tệp đã được mã hóa từ trước, công cụ sẽ báo và đề xuất mở khóa trước; nếu không, biểu mẫu nhập mật khẩu sẽ hiện ra.',
        },
        {
          titre: 'Chọn một mật khẩu',
          texte:
            'Một chỉ báo gồm ba vạch xếp hạng độ mạnh của mật khẩu theo thời gian thực — yếu, tạm được hoặc mạnh — khi bạn gõ.',
        },
        {
          titre: 'Xác nhận mật khẩu',
          texte: 'Gõ lại mật khẩu vào ô thứ hai; một thông báo báo ngay nếu nó không khớp với mật khẩu đầu tiên.',
        },
        {
          titre: 'Giới hạn các quyền, nếu cần',
          texte:
            'Phần “Giới hạn các quyền”, thu gọn theo mặc định, điều chỉnh việc in, sao chép, chỉnh sửa, bình luận, điền biểu mẫu và ghép trang, kèm một mật khẩu chủ sở hữu tùy chọn. “Không có mật khẩu mở tệp” cho phép tài liệu mở tự do.',
        },
        {
          titre: 'Nhấp vào “Bảo vệ tài liệu”',
          texte:
            'Nút này vẫn bị vô hiệu hóa chừng nào hai mật khẩu chưa giống nhau. Nếu “Không có mật khẩu mở tệp” được chọn, điều kiện này không áp dụng.',
        },
        {
          titre: 'Ghi lại mật khẩu trước khi đóng thẻ trình duyệt',
          texte:
            'Tệp đã mã hóa được tải xuống kèm một lời nhắc: nếu không có mật khẩu này, không ai — kể cả VellumPDF — có thể khôi phục lại nội dung.',
        },
      ],
      note: 'Một tài liệu đã được mã hóa từ trước không thể được bảo vệ thêm lần nữa: công cụ sẽ chặn thao tác này và đề xuất mở khóa trước.',
    },
  },

  nettoyer: {
    fr: {
      titre: 'Comment nettoyer un PDF, étape par étape',
      intro:
        'Les mécanismes d’automatisation qu’un PDF peut contenir — scripts, actions à l’ouverture — sont retirés directement dans votre navigateur, sans toucher au contenu visible.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Un fichier protégé par mot de passe est refusé, avec un renvoi vers l’outil de déverrouillage.',
        },
        {
          titre: 'Vérifiez le fichier chargé',
          texte: 'Le nom, le nombre de pages et la taille s’affichent avant tout traitement.',
        },
        {
          titre: 'Cliquez sur « Nettoyer »',
          texte:
            'VellumPDF retire l’action jouée à l’ouverture, les actions additionnelles du catalogue et des pages, les scripts embarqués et les actions de script posées sur les annotations.',
        },
        {
          titre: 'Lisez le résumé et téléchargez',
          texte:
            'Une phrase précise ce qui a été retiré, puis le fichier nettoyé se télécharge.',
        },
      ],
      note: 'Si aucun élément actif n’est trouvé, le message l’indique plutôt que d’inventer un résultat : « Aucun élément actif trouvé : ce document était déjà inerte. » Les métadonnées du document (titre, auteur, producteur…) ne sont pas concernées par ce nettoyage — c’est l’outil de métadonnées qui s’en charge.',
    },
    de: {
      titre: 'PDF bereinigen: Schritt für Schritt',
      intro:
        'Automatisierungsmechanismen, die ein PDF enthalten kann — Skripte, beim Öffnen ausgelöste Aktionen — werden direkt in Ihrem Browser entfernt, ohne den sichtbaren Inhalt anzurühren.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte: 'Eine passwortgeschützte Datei wird abgelehnt, mit einem Verweis auf das Entsperren-Werkzeug.',
        },
        {
          titre: 'Prüfen Sie die geladene Datei',
          texte: 'Name, Seitenzahl und Grösse werden vor jeder Verarbeitung angezeigt.',
        },
        {
          titre: 'Klicken Sie auf «Bereinigen»',
          texte:
            'VellumPDF entfernt die beim Öffnen ausgelöste Aktion, die zusätzlichen Aktionen des Katalogs und der Seiten, eingebettete Skripte und Skriptaktionen an Anmerkungen.',
        },
        {
          titre: 'Lesen Sie die Zusammenfassung und laden Sie herunter',
          texte: 'Ein Satz nennt genau, was entfernt wurde, dann wird die bereinigte Datei heruntergeladen.',
        },
      ],
      note: 'Wird kein aktives Element gefunden, sagt die Meldung das offen, statt ein Ergebnis zu erfinden: «Keine aktiven Elemente gefunden: Dieses Dokument war bereits inaktiv.» Die Metadaten des Dokuments (Titel, Autor, erstellendes Programm …) sind von dieser Bereinigung nicht betroffen — dafür ist das Metadaten-Werkzeug zuständig.',
    },
    it: {
      titre: 'Come ripulire un PDF, passo dopo passo',
      intro:
        'I meccanismi di automazione che un PDF può contenere — script, azioni all’apertura — vengono rimossi direttamente nel Suo browser, senza toccare il contenuto visibile.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte: 'Un file protetto da password viene rifiutato, con un rimando allo strumento di sblocco.',
        },
        {
          titre: 'Verifichi il file caricato',
          texte: 'Nome, numero di pagine e dimensione vengono mostrati prima di qualsiasi elaborazione.',
        },
        {
          titre: 'Clicchi su «Ripulire»',
          texte:
            'VellumPDF rimuove l’azione eseguita all’apertura, le azioni aggiuntive del catalogo e delle pagine, gli script incorporati e le azioni di script poste sulle annotazioni.',
        },
        {
          titre: 'Legga il riepilogo e scarichi',
          texte: 'Una frase precisa cosa è stato rimosso, poi il file ripulito viene scaricato.',
        },
      ],
      note: 'Se non viene trovato alcun elemento attivo, il messaggio lo dichiara invece di inventare un risultato: «Nessun elemento attivo trovato: questo documento era già inerte.» I metadati del documento (titolo, autore, produttore…) non sono interessati da questa pulizia — se ne occupa lo strumento dedicato ai metadati.',
    },
    en: {
      titre: 'How to sanitize a PDF, step by step',
      intro:
        'Automation mechanisms a PDF can carry — scripts, actions that run on opening — are removed directly in your browser, without touching the visible content.',
      steps: [
        {
          titre: 'Drop in the PDF',
          texte: 'A password-protected file is refused, with a pointer to the unlock tool.',
        },
        {
          titre: 'Check the loaded file',
          texte: 'The name, page count, and size are shown before any processing happens.',
        },
        {
          titre: 'Click “Sanitize”',
          texte:
            'VellumPDF removes the action that runs on opening, the extra actions on the catalog and pages, embedded scripts, and script actions placed on annotations.',
        },
        {
          titre: 'Read the summary and download',
          texte: 'A sentence states exactly what was removed, then the sanitized file downloads.',
        },
      ],
      note: 'If no active elements are found, the message says so plainly instead of inventing a result: “No active elements found: this document was already inert.” The document’s metadata (title, author, producer…) is not touched by this cleanup — that is the metadata tool’s job.',
    },
    es: {
      titre: 'Cómo limpiar un PDF, paso a paso',
      intro:
        'Los mecanismos de automatización que puede contener un PDF — scripts, acciones al abrirse — se retiran directamente en su navegador, sin tocar el contenido visible.',
      steps: [
        {
          titre: 'Suba el PDF',
          texte:
            'Un archivo protegido con contraseña se rechaza, con una remisión a la herramienta de desbloqueo.',
        },
        {
          titre: 'Verifique el archivo cargado',
          texte: 'El nombre, el número de páginas y el tamaño se muestran antes de cualquier procesamiento.',
        },
        {
          titre: 'Haga clic en «Limpiar»',
          texte:
            'VellumPDF retira la acción ejecutada al abrir, las acciones adicionales del catálogo y de las páginas, los scripts incrustados y las acciones de script colocadas en las anotaciones.',
        },
        {
          titre: 'Lea el resumen y descargue',
          texte: 'Una frase precisa qué se ha retirado, y luego el archivo limpio se descarga.',
        },
      ],
      note: 'Si no se encuentra ningún elemento activo, el mensaje lo indica en lugar de inventar un resultado: «No se ha encontrado ningún elemento activo: este documento ya estaba inerte.» Los metadatos del documento (título, autor, productor…) no se ven afectados por esta limpieza — de eso se encarga la herramienta de metadatos.',
    },
    pt: {
      titre: 'Como limpar um PDF, passo a passo',
      intro:
        'Os mecanismos de automação que um PDF pode conter — scripts, ações ao abrir — são removidos diretamente no seu navegador, sem tocar no conteúdo visível.',
      steps: [
        {
          titre: 'Envie o PDF',
          texte:
            'Um arquivo protegido por senha é recusado, com um encaminhamento para a ferramenta de desbloqueio.',
        },
        {
          titre: 'Confira o arquivo carregado',
          texte: 'O nome, o número de páginas e o tamanho são exibidos antes de qualquer processamento.',
        },
        {
          titre: 'Clique em «Limpar»',
          texte:
            'O VellumPDF remove a ação executada ao abrir, as ações adicionais do catálogo e das páginas, os scripts incorporados e as ações de script colocadas nas anotações.',
        },
        {
          titre: 'Leia o resumo e baixe',
          texte: 'Uma frase informa o que foi removido, e depois o arquivo limpo é baixado.',
        },
      ],
      note: 'Se nenhum elemento ativo for encontrado, a mensagem diz isso em vez de inventar um resultado: «Nenhum elemento ativo encontrado: este documento já estava inerte.» Os metadados do documento (título, autor, produtor…) não são afetados por esta limpeza — disso cuida a ferramenta de metadados.',
    },
    hi: {
      titre: 'PDF को साफ़ कैसे करें, चरण-दर-चरण',
      intro:
        'PDF में हो सकने वाले स्वचालन के तंत्र — स्क्रिप्ट, खुलते समय की क्रियाएँ — सीधे आपके ब्राउज़र में हटाए जाते हैं, दिखने वाली सामग्री को छुए बिना।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'पासवर्ड से सुरक्षित फ़ाइल अस्वीकार कर दी जाती है, अनलॉक टूल का संकेत देकर।',
        },
        {
          titre: 'लोड की गई फ़ाइल जाँचें',
          texte: 'किसी भी प्रोसेसिंग से पहले नाम, पृष्ठों की संख्या और आकार दिखते हैं।',
        },
        {
          titre: '“साफ़ करें” पर क्लिक करें',
          texte:
            'VellumPDF खुलते समय चलने वाली क्रिया, कैटलॉग और पृष्ठों की अतिरिक्त क्रियाएँ, जड़ी स्क्रिप्ट और एनोटेशन पर लगी स्क्रिप्ट क्रियाएँ हटा देता है।',
        },
        {
          titre: 'सारांश पढ़ें और डाउनलोड करें',
          texte:
            'एक वाक्य बताता है कि क्या हटाया गया, फिर साफ़ की गई फ़ाइल डाउनलोड होती है।',
        },
      ],
      note: 'अगर कोई सक्रिय तत्व नहीं मिलता, तो संदेश कोई नतीजा गढ़ने के बजाय यही बताता है: “कोई सक्रिय तत्व नहीं मिला: यह दस्तावेज़ पहले से ही निष्क्रिय था।” दस्तावेज़ का मेटाडेटा (शीर्षक, लेखक, निर्माता…) इस सफ़ाई में नहीं आता — उसका ज़िम्मा मेटाडेटा टूल के पास है।',
    },
    ar: {
      titre: 'كيف تنظّف ملف PDF، خطوة بخطوة',
      intro:
        'تُزال آليات الأتمتة التي قد يحتويها ملف PDF — البرامج النصية والإجراءات عند الفتح — مباشرة داخل متصفحك، دون المساس بالمحتوى المرئي.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'يُرفض الملف المحمي بكلمة مرور، مع إحالة إلى أداة إزالة كلمة المرور.',
        },
        {
          titre: 'تحقق من الملف المحمَّل',
          texte: 'يظهر الاسم وعدد الصفحات والحجم قبل أي معالجة.',
        },
        {
          titre: 'انقر على «تنظيف»',
          texte:
            'يزيل VellumPDF الإجراء المنفَّذ عند الفتح، والإجراءات الإضافية في الفهرس الأساسي وفي الصفحات، والبرامج النصية المضمّنة، وإجراءات البرامج النصية الموضوعة على التعليقات.',
        },
        {
          titre: 'اقرأ الملخص ونزّل',
          texte:
            'تحدد جملة ما أُزيل، ثم يُنزَّل الملف المنظَّف.',
        },
      ],
      note: 'إذا لم يُعثر على أي عنصر نشط، تذكر الرسالة ذلك بدل اختلاق نتيجة: «لم يُعثر على أي عنصر نشط: كان هذا المستند خاملًا بالفعل.» ولا يخص هذا التنظيف البيانات الوصفية للمستند (العنوان والمؤلف والمنتِج…) — فأداة البيانات الوصفية هي التي تتولى ذلك.',
    },
    th: {
      titre: 'วิธีล้างข้อมูลอันตรายใน PDF ทีละขั้นตอน',
      intro:
        'กลไกอัตโนมัติที่ PDF อาจมี เช่น สคริปต์และการดำเนินการเมื่อเปิดไฟล์ จะถูกลบโดยตรงในเบราว์เซอร์ของคุณ โดยไม่แตะต้องเนื้อหาที่มองเห็น',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ไฟล์ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ พร้อมลิงก์ไปยังเครื่องมือปลดล็อก',
        },
        {
          titre: 'ตรวจสอบไฟล์ที่โหลด',
          texte: 'ชื่อ จำนวนหน้า และขนาดจะแสดงก่อนการประมวลผลใด ๆ',
        },
        {
          titre: 'คลิก “ล้างข้อมูลอันตราย”',
          texte:
            'VellumPDF ลบการดำเนินการที่ทำงานเมื่อเปิดไฟล์ การดำเนินการเพิ่มเติมของแคตตาล็อกและหน้า สคริปต์ที่ฝังอยู่ และการดำเนินการสคริปต์ที่วางบนคำอธิบายประกอบ',
        },
        {
          titre: 'อ่านสรุปและดาวน์โหลด',
          texte:
            'ประโยคหนึ่งระบุสิ่งที่ถูกลบ จากนั้นไฟล์ที่ล้างแล้วจะถูกดาวน์โหลด',
        },
      ],
      note: 'หากไม่พบองค์ประกอบที่ทำงานได้ ข้อความจะแจ้งเช่นนั้น แทนที่จะแต่งผลลัพธ์ขึ้น “ไม่พบองค์ประกอบที่ทำงานได้ เอกสารนี้ปลอดภัยอยู่แล้ว” เมทาดาทาของเอกสาร (ชื่อเรื่อง ผู้เขียน ผู้ผลิต และอื่น ๆ) ไม่เกี่ยวกับการล้างนี้ เป็นหน้าที่ของเครื่องมือเมทาดาทา',
    },
    ja: {
      titre: 'PDFをクリーンアップする手順',
      intro:
        'PDFに含まれうる自動化の仕組み（スクリプト、開いたときのアクション）を、見える内容に手を加えずに、お使いのブラウザー内で直接、取り除きます。',
      steps: [
        {
          titre: 'PDFを送る',
          texte:
            'パスワードで保護されたファイルは拒否され、ロック解除のツールへ案内されます。',
        },
        {
          titre: '読み込んだファイルを確認する',
          texte: '処理の前に、名前、ページ数、サイズが表示されます。',
        },
        {
          titre: '「クリーンアップ」をクリックする',
          texte:
            'VellumPDFは、開いたときに実行されるアクション、カタログとページの追加のアクション、埋め込まれたスクリプト、注釈に置かれたスクリプトのアクションを、取り除きます。',
        },
        {
          titre: '概要を読んで、ダウンロードする',
          texte: '何を取り除いたかが、一文で知らされます。そのあと、クリーンアップしたファイルがダウンロードされます。',
        },
      ],
      note: '有効な要素が見つからなかった場合、メッセージは、結果を作り出す代わりに、そのとおりに伝えます。「有効な要素は見つかりませんでした。このドキュメントは、もともと無害でした。」このクリーンアップは、ドキュメントのメタデータ（タイトル、作成者、PDF変換ソフトなど）には影響しません。それは、メタデータのツールの役目です。',
    },
    uk: {
      titre: 'Як очистити PDF, крок за кроком',
      intro:
        'Механізми автоматизації, які може містити PDF (скрипти, дії під час відкриття), видаляються безпосередньо у Вашому браузері, не торкаючись видимого вмісту.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Файл, захищений паролем, відхиляється з відсиланням до інструмента розблокування.',
        },
        {
          titre: 'Перевірте завантажений файл',
          texte: 'Назва, кількість сторінок і розмір показуються перед будь-якою обробкою.',
        },
        {
          titre: 'Натисніть «Очистити»',
          texte:
            'VellumPDF прибирає дію, що виконується під час відкриття, додаткові дії каталогу та сторінок, вбудовані скрипти й дії скриптів, поставлені на анотації.',
        },
        {
          titre: 'Прочитайте підсумок і завантажте',
          texte:
            'Одне речення уточнює, що було видалено, а потім очищений файл завантажується.',
        },
      ],
      note: 'Якщо активних елементів не знайдено, повідомлення про це говорить, замість того щоб вигадувати результат: «Активних елементів не знайдено: цей документ уже був інертним.» Метадані документа (заголовок, автор, виробник…) цього очищення не стосуються: ними займається інструмент метаданих.',
    },
    ko: {
      titre: 'PDF를 정리하는 방법, 단계별 안내',
      intro:
        'PDF에 들어 있을 수 있는 자동 실행 메커니즘(스크립트, 열 때의 동작)을 보이는 내용은 건드리지 않고 브라우저에서 바로 제거합니다.',
      steps: [
        {
          titre: 'PDF를 올리세요',
          texte:
            '비밀번호로 보호된 파일은 거부되며 잠금 해제 도구로 안내됩니다.',
        },
        {
          titre: '불러온 파일을 확인하세요',
          texte: '처리하기 전에 이름, 페이지 수, 용량이 표시됩니다.',
        },
        {
          titre: '「정리」를 클릭하세요',
          texte:
            'VellumPDF는 열 때 실행되는 동작, 카탈로그와 페이지의 추가 동작, 포함된 스크립트, 주석에 놓인 스크립트 동작을 제거합니다.',
        },
        {
          titre: '요약을 읽고 내려받으세요',
          texte: '한 문장이 제거된 항목을 알려 주고, 이어서 정리된 파일이 내려받아집니다.',
        },
      ],
      note: '실행 가능한 요소가 하나도 발견되지 않으면 메시지는 결과를 꾸며 내지 않고 그대로 알려 줍니다: 「실행 가능한 요소를 찾지 못했습니다. 이 문서는 이미 무해한 상태였습니다.」 문서의 메타데이터(제목, 작성자, 생성 프로그램 등)는 이 정리의 영향을 받지 않습니다. 그것은 메타데이터 도구의 몫입니다.',
    },
    ru: {
      titre: 'Как очистить PDF, шаг за шагом',
      intro:
        'Механизмы автоматизации, которые может содержать PDF, — скрипты, действия при открытии — удаляются прямо в вашем браузере, не затрагивая видимое содержимое.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Файл, защищённый паролем, отклоняется со ссылкой на инструмент снятия защиты.',
        },
        {
          titre: 'Проверьте загруженный файл',
          texte: 'Имя, число страниц и размер показываются до любой обработки.',
        },
        {
          titre: 'Нажмите «Очистить»',
          texte:
            'VellumPDF удаляет действие, выполняемое при открытии, дополнительные действия каталога и страниц, встроенные скрипты и действия-скрипты, заданные на аннотациях.',
        },
        {
          titre: 'Прочтите сводку и скачайте',
          texte:
            'Одна фраза уточняет, что было удалено, а затем очищенный файл скачивается.',
        },
      ],
      note: 'Если активных элементов не найдено, сообщение так и говорит, а не выдумывает результат: «Активных элементов не найдено: этот документ уже был безопасен.» Метаданные документа (название, автор, производитель…) эта очистка не затрагивает — ими занимается инструмент метаданных.',
    },
    zh: {
      titre: '如何清理 PDF，一步一步来',
      intro:
        'PDF 中可能包含的自动化机制——脚本、打开时的操作——会直接在您的浏览器中被移除，而不触及可见的内容。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '受密码保护的文件会被拒绝，并指向解除密码的工具。',
        },
        {
          titre: '核对已加载的文件',
          texte: '在任何处理之前，会先显示名称、页数和大小。',
        },
        {
          titre: '点击“清理”',
          texte:
            'VellumPDF 会移除打开时执行的操作、目录和页面上的附加操作、内嵌的脚本，以及设在批注上的脚本操作。',
        },
        {
          titre: '查看摘要并下载',
          texte:
            '一句话会说明移除了什么，随后清理后的文件被下载。',
        },
      ],
      note: '如果没有找到任何活动元素，消息会如实说明，而不是编造一个结果：“没有发现任何活动元素：此文档本来就是无害的。”文档的元数据（标题、作者、生成程序……）不在这次清理的范围内——那是元数据工具的事。',
    },
    pl: {
      titre: 'Jak wyczyścić plik PDF, krok po kroku',
      intro:
        'Mechanizmy automatyzacji, które może zawierać plik PDF — skrypty, akcje przy otwarciu — są usuwane bezpośrednio w Twojej przeglądarce, bez dotykania widocznej treści.',
      steps: [
        {
          titre: 'Wyślij plik PDF',
          texte:
            'Plik zabezpieczony hasłem jest odrzucany, z przekierowaniem do narzędzia odblokowania.',
        },
        {
          titre: 'Sprawdź wczytany plik',
          texte: 'Nazwa, liczba stron i rozmiar są wyświetlane przed jakimkolwiek przetwarzaniem.',
        },
        {
          titre: 'Kliknij „Wyczyść”',
          texte:
            'VellumPDF usuwa akcję wykonywaną przy otwarciu, dodatkowe akcje katalogu i stron, osadzone skrypty oraz akcje skryptowe umieszczone w adnotacjach.',
        },
        {
          titre: 'Przeczytaj podsumowanie i pobierz',
          texte: 'Zdanie informuje, co zostało usunięte, a następnie wyczyszczony plik zostaje pobrany.',
        },
      ],
      note:
        'Jeśli nie znaleziono żadnego aktywnego elementu, komunikat mówi to wprost, zamiast wymyślać wynik: „Nie znaleziono żadnego aktywnego elementu: ten dokument już był nieszkodliwy.” Metadane dokumentu (tytuł, autor, producent…) nie są dotknięte tym czyszczeniem — tym zajmuje się narzędzie metadanych.',
    },
    tr: {
      titre: 'Bir PDF nasıl temizlenir, adım adım',
      intro:
        'Bir PDF’in içerebileceği otomasyon mekanizmaları — betikler, açılışta çalışan eylemler — görünür içeriğe dokunmadan doğrudan tarayıcınızda kaldırılır.',
      steps: [
        {
          titre: 'PDF’yi yükleyin',
          texte:
            'Parola korumalı bir dosya, kilit açma aracına yönlendirilerek reddedilir.',
        },
        {
          titre: 'Yüklenen dosyayı kontrol edin',
          texte: 'Herhangi bir işlem yapılmadan önce dosya adı, sayfa sayısı ve boyut görüntülenir.',
        },
        {
          titre: '«Temizle»ye tıklayın',
          texte:
            'VellumPDF, açılışta çalıştırılan eylemi, katalog ve sayfalara ait ek eylemleri, gömülü betikleri ve açıklamalara yerleştirilmiş betik eylemlerini kaldırır.',
        },
        {
          titre: 'Özeti okuyun ve indirin',
          texte: 'Bir cümle neyin kaldırıldığını bildirir, ardından temizlenmiş dosya indirilir.',
        },
      ],
      note: 'Hiçbir etkin öğe bulunmazsa mesaj bir sonuç uydurmak yerine bunu belirtir: «Etkin bir öğe bulunamadı: bu belge zaten devre dışıydı.» Belgenin meta verileri (başlık, yazar, üreten program…) bu temizlikten etkilenmez — bunu meta veri aracı halleder.',
    },
    id: {
      titre: 'Cara membersihkan PDF, langkah demi langkah',
      intro:
        'Mekanisme otomasi yang mungkin terkandung dalam PDF — skrip, tindakan saat dibuka — dihapus langsung di peramban Anda, tanpa menyentuh isi yang terlihat.',
      steps: [
        {
          titre: 'Unggah PDF',
          texte:
            'Berkas yang dilindungi kata sandi ditolak, dengan arahan ke alat buka kunci.',
        },
        {
          titre: 'Periksa berkas yang dimuat',
          texte:
            'Nama, jumlah halaman, dan ukuran ditampilkan sebelum pemrosesan apa pun.',
        },
        {
          titre: 'Klik «Bersihkan»',
          texte:
            'VellumPDF menghapus tindakan yang dijalankan saat dibuka, tindakan tambahan pada katalog dan halaman, skrip tertanam, dan tindakan skrip yang ditempatkan pada anotasi.',
        },
        {
          titre: 'Baca ringkasan dan unduh',
          texte:
            'Sebuah kalimat menjelaskan apa yang telah dihapus, lalu berkas yang telah dibersihkan diunduh.',
        },
      ],
      note:
        'Jika tidak ditemukan elemen aktif apa pun, pesan menyatakannya alih-alih mengarang hasil: «Tidak ditemukan elemen aktif: dokumen ini sudah tidak berbahaya.» Metadata dokumen (judul, penulis, produser…) tidak terpengaruh oleh pembersihan ini — itu urusan alat metadata.',
    },
    nl: {
      titre: 'Hoe u een PDF opschoont, stap voor stap',
      intro:
        'De automatiseringsmechanismen die een PDF kan bevatten — scripts, acties bij het openen — worden rechtstreeks in uw browser verwijderd, zonder de zichtbare inhoud aan te raken.',
      steps: [
        {
          titre: 'Stuur de PDF',
          texte:
            'Een met wachtwoord beveiligd bestand wordt geweigerd, met een verwijzing naar de ontgrendeltool.',
        },
        {
          titre: 'Controleer het geladen bestand',
          texte:
            'De naam, het aantal pagina’s en de grootte worden getoond voordat er iets wordt verwerkt.',
        },
        {
          titre: 'Klik op «Opschonen»',
          texte:
            'VellumPDF verwijdert de actie die bij het openen wordt uitgevoerd, de extra acties van de catalogus en de pagina’s, de ingebedde scripts en de scriptacties in de annotaties.',
        },
        {
          titre: 'Lees de samenvatting en download',
          texte:
            'Een zin meldt wat er is verwijderd, en daarna wordt het opgeschoonde bestand gedownload.',
        },
      ],
      note:
        'Wordt geen enkel actief element gevonden, dan zegt de melding dat in plaats van een resultaat te verzinnen: «Geen actief element gevonden: dit document was al inert.» De metagegevens van het document (titel, auteur, producent…) worden door deze opschoning niet beïnvloed — daarvoor is de metagegevenstool bedoeld.',
    },
    vi: {
      titre: 'Cách làm sạch một PDF, từng bước',
      intro:
        'Các cơ chế tự động hóa mà một PDF có thể chứa — script, hành động khi mở tệp — được gỡ bỏ trực tiếp trong trình duyệt của bạn, mà không đụng đến nội dung hiển thị.',
      steps: [
        {
          titre: 'Tải PDF lên',
          texte: 'Một tệp được bảo vệ bằng mật khẩu sẽ bị từ chối, kèm hướng dẫn đến công cụ mở khóa.',
        },
        {
          titre: 'Kiểm tra tệp đã tải lên',
          texte: 'Tên tệp, số trang và dung lượng hiện ra trước khi có bất kỳ xử lý nào.',
        },
        {
          titre: 'Nhấp vào “Làm sạch”',
          texte:
            'VellumPDF gỡ bỏ hành động chạy khi mở tệp, các hành động bổ sung của danh mục và của các trang, các script được nhúng, và các hành động script gắn trên chú thích.',
        },
        {
          titre: 'Đọc bản tóm tắt và tải xuống',
          texte: 'Một câu cho biết chính xác những gì đã được gỡ bỏ, rồi tệp đã làm sạch được tải xuống.',
        },
      ],
      note: 'Nếu không tìm thấy phần tử hoạt động nào, thông báo sẽ nói rõ điều đó thay vì bịa ra một kết quả: “Không tìm thấy phần tử hoạt động nào: tài liệu này vốn đã trơ.” Siêu dữ liệu của tài liệu (tiêu đề, tác giả, phần mềm tạo…) không bị ảnh hưởng bởi việc làm sạch này — đó là việc của công cụ siêu dữ liệu.',
    },
  },
}
