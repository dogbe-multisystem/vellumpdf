import type { StepsParOutil } from './toolsteps-types'

/**
 * Modes d'emploi, fichier 1 sur 4 (découpage par groupes d'outils, pour que
 * quatre rédactions se mènent en parallèle sans se marcher dessus).
 * Voir `toolsteps-types.ts` pour la règle de rédaction, et `toolsteps-2.ts`
 * (entrée `caviarder`) pour le modèle de référence.
 *
 * Groupe de ce fichier : lire, fusionner, diviser, extraire-pages,
 * supprimer-pages, organiser, pivoter, redimensionner, livret, poster,
 * imprimerie, pdf-vers-images, extraire-images, images-vers-pdf, ocr.
 */
export const toolSteps1: StepsParOutil = {
  lire: {
    fr: {
      titre: 'Comment ouvrir un PDF, étape par étape',
      intro:
        'VellumPDF ouvre le document dans votre propre navigateur, page par page, sans jamais l’envoyer à un serveur. Voici comment vous en servir comme d’une visionneuse complète.',
      steps: [
        {
          titre: 'Déposez le PDF à consulter',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour parcourir vos fichiers. La première page s’affiche aussitôt, avec la taille du fichier et le nombre de pages.',
        },
        {
          titre: 'Saisissez le mot de passe si le document en demande un',
          texte:
            'Un PDF protégé fait apparaître un champ dédié à la place du document. Le nombre d’essais n’est pas limité : le fichier ne s’ouvre qu’avec le mot de passe exact, et rien n’est envoyé pendant ces tentatives.',
        },
        {
          titre: 'Naviguez, zoomez, tournez l’affichage',
          texte:
            'Les flèches ou le champ de numéro changent de page, les boutons + et − ajustent le zoom, et « Ajuster à la largeur » ou « Page entière » cadrent la vue. Le bouton de rotation ne tourne que l’affichage : le fichier téléchargé garde son orientation d’origine.',
        },
        {
          titre: 'Recherchez un mot dans le document',
          texte:
            'Tapez un terme dans le champ de recherche : VellumPDF indique le nombre d’occurrences et de pages concernées, avec des boutons pour sauter d’un résultat à l’autre. La recherche ne fonctionne que sur du texte réel, pas sur un scan.',
        },
        {
          titre: 'Imprimez ou téléchargez le document d’origine',
          texte:
            'Les deux boutons agissent sur le fichier original, jamais modifié par le zoom ou la rotation d’affichage. Le bouton « Ouvrir un autre PDF » remet l’outil à zéro.',
        },
      ],
      note:
        'Le panneau de vignettes ne s’affiche pas sur petit écran, et chaque vignette se génère au moment où le panneau s’ouvre, page après page — pas toutes d’un coup à l’ouverture du document.',
    },
    de: {
      titre: 'PDF öffnen: Schritt für Schritt',
      intro:
        'VellumPDF öffnet das Dokument in Ihrem eigenen Browser, Seite für Seite, ohne es je an einen Server zu senden. So nutzen Sie es als vollwertigen Betrachter.',
      steps: [
        {
          titre: 'Legen Sie das zu betrachtende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um Ihre Dateien zu durchsuchen. Die erste Seite erscheint sofort, mit Dateigrösse und Seitenzahl.',
        },
        {
          titre: 'Geben Sie das Passwort ein, falls verlangt',
          texte:
            'Ein geschütztes PDF zeigt statt des Dokuments ein eigenes Feld. Die Anzahl Versuche ist unbegrenzt: Die Datei öffnet sich erst mit dem richtigen Passwort, und währenddessen wird nichts gesendet.',
        },
        {
          titre: 'Navigieren, zoomen, Ansicht drehen',
          texte:
            'Die Pfeile oder das Seitenzahlfeld wechseln die Seite, + und − passen den Zoom an, «An Breite anpassen» oder «Ganze Seite» rahmen die Ansicht. Der Dreh-Button dreht nur die Anzeige: Die heruntergeladene Datei behält ihre ursprüngliche Ausrichtung.',
        },
        {
          titre: 'Suchen Sie ein Wort im Dokument',
          texte:
            'Geben Sie einen Begriff in das Suchfeld ein: VellumPDF zeigt die Anzahl Treffer und betroffener Seiten, mit Buttons, um zwischen den Ergebnissen zu springen. Die Suche funktioniert nur bei echtem Text, nicht bei einem Scan.',
        },
        {
          titre: 'Drucken oder laden Sie das Originaldokument herunter',
          texte:
            'Beide Buttons wirken auf die unveränderte Originaldatei, die von Zoom oder Anzeige-Drehung nicht betroffen ist. Der Button «Anderes PDF öffnen» setzt das Werkzeug zurück.',
        },
      ],
      note:
        'Das Miniaturenpanel wird auf kleinen Bildschirmen nicht angezeigt, und jede Miniatur wird erst beim Öffnen des Panels erzeugt, Seite für Seite — nicht alle auf einmal beim Öffnen des Dokuments.',
    },
    it: {
      titre: 'Come aprire un PDF, passo dopo passo',
      intro:
        'VellumPDF apre il documento nel Suo browser, pagina dopo pagina, senza mai inviarlo a un server. Ecco come usarlo come un visualizzatore completo.',
      steps: [
        {
          titre: 'Depositi il PDF da consultare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliare i Suoi file. La prima pagina appare subito, con la dimensione del file e il numero di pagine.',
        },
        {
          titre: 'Inserisca la password se richiesta',
          texte:
            'Un PDF protetto mostra un campo dedicato al posto del documento. Il numero di tentativi non è limitato: il file si apre solo con la password esatta, e nulla viene inviato durante i tentativi.',
        },
        {
          titre: 'Navighi, ingrandisca, ruoti la visualizzazione',
          texte:
            'Le frecce o il campo del numero di pagina cambiano pagina, i pulsanti + e − regolano lo zoom, e «Adatta alla larghezza» o «Pagina intera» inquadrano la vista. Il pulsante di rotazione ruota solo la visualizzazione: il file scaricato mantiene il suo orientamento originale.',
        },
        {
          titre: 'Cerchi una parola nel documento',
          texte:
            'Digiti un termine nel campo di ricerca: VellumPDF indica il numero di occorrenze e di pagine coinvolte, con pulsanti per passare da un risultato all’altro. La ricerca funziona solo su testo reale, non su una scansione.',
        },
        {
          titre: 'Stampi o scarichi il documento originale',
          texte:
            'Entrambi i pulsanti agiscono sul file originale, mai toccato da zoom o rotazione della visualizzazione. Il pulsante «Aprire un altro PDF» azzera lo strumento.',
        },
      ],
      note:
        'Il pannello delle miniature non compare su schermi piccoli, e ogni miniatura viene generata solo quando il pannello si apre, pagina dopo pagina — non tutte insieme all’apertura del documento.',
    },
    en: {
      titre: 'How to open a PDF, step by step',
      intro:
        'VellumPDF opens the document in your own browser, page by page, without ever sending it to a server. Here is how to use it as a full-featured viewer.',
      steps: [
        {
          titre: 'Drop in the PDF you want to read',
          texte:
            'Drag the file onto the drop area, or click to browse your files. The first page appears immediately, along with the file size and page count.',
        },
        {
          titre: 'Enter the password if one is required',
          texte:
            'A protected PDF shows a dedicated field instead of the document. There is no limit on attempts: the file only opens with the exact password, and nothing is sent while you try.',
        },
        {
          titre: 'Navigate, zoom, and rotate the view',
          texte:
            'The arrows or the page-number field change pages, the + and − buttons adjust the zoom, and “Fit to width” or “Fit page” frame the view. The rotate button only turns the display: the downloaded file keeps its original orientation.',
        },
        {
          titre: 'Search for a word in the document',
          texte:
            'Type a term into the search field: VellumPDF reports how many matches it found and on how many pages, with buttons to jump between results. Search only works on real text, not on a scan.',
        },
        {
          titre: 'Print or download the original document',
          texte:
            'Both buttons act on the unchanged original file, unaffected by zoom or display rotation. An “Open another PDF” button resets the tool.',
        },
      ],
      note:
        'The thumbnails panel does not appear on small screens, and each thumbnail is generated only once the panel opens, page by page — not all at once when the document loads.',
    },
    es: {
      titre: 'Cómo abrir un PDF, paso a paso',
      intro:
        'VellumPDF abre el documento en su propio navegador, página por página, sin enviarlo nunca a un servidor. Así se usa como un visor completo.',
      steps: [
        {
          titre: 'Suelte el PDF que quiere consultar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para explorar sus archivos. La primera página se muestra de inmediato, con el tamaño del archivo y el número de páginas.',
        },
        {
          titre: 'Escriba la contraseña si el documento la pide',
          texte:
            'Un PDF protegido muestra un campo específico en lugar del documento. No hay límite de intentos: el archivo solo se abre con la contraseña exacta, y nada se envía durante los intentos.',
        },
        {
          titre: 'Navegue, haga zoom y gire la vista',
          texte:
            'Las flechas o el campo de número de página cambian de página, los botones + y − ajustan el zoom, y «Ajustar al ancho» o «Página completa» encuadran la vista. El botón de rotación solo gira la visualización: el archivo descargado conserva su orientación original.',
        },
        {
          titre: 'Busque una palabra en el documento',
          texte:
            'Escriba un término en el campo de búsqueda: VellumPDF indica el número de coincidencias y de páginas afectadas, con botones para saltar de un resultado a otro. La búsqueda solo funciona sobre texto real, no sobre un escaneo.',
        },
        {
          titre: 'Imprima o descargue el documento original',
          texte:
            'Ambos botones actúan sobre el archivo original, nunca modificado por el zoom o la rotación de la vista. El botón «Abrir otro PDF» reinicia la herramienta.',
        },
      ],
      note:
        'El panel de miniaturas no se muestra en pantallas pequeñas, y cada miniatura se genera en el momento en que se abre el panel, página a página — no todas de golpe al abrir el documento.',
    },
    pt: {
      titre: 'Como abrir um PDF, passo a passo',
      intro:
        'O VellumPDF abre o documento no seu próprio navegador, página por página, sem nunca enviá-lo a um servidor. Veja como usá-lo como um visualizador completo.',
      steps: [
        {
          titre: 'Solte o PDF que quer consultar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurar nos seus arquivos. A primeira página é exibida na hora, com o tamanho do arquivo e o número de páginas.',
        },
        {
          titre: 'Digite a senha se o documento pedir',
          texte:
            'Um PDF protegido exibe um campo específico no lugar do documento. Não há limite de tentativas: o arquivo só abre com a senha exata, e nada é enviado durante as tentativas.',
        },
        {
          titre: 'Navegue, dê zoom e gire a visualização',
          texte:
            'As setas ou o campo de número de página mudam de página, os botões + e − ajustam o zoom, e «Ajustar à largura» ou «Página inteira» enquadram a visualização. O botão de rotação só gira a exibição: o arquivo baixado mantém a orientação original.',
        },
        {
          titre: 'Procure uma palavra no documento',
          texte:
            'Digite um termo no campo de busca: o VellumPDF indica o número de ocorrências e de páginas afetadas, com botões para pular de um resultado a outro. A busca só funciona em texto real, não em uma digitalização.',
        },
        {
          titre: 'Imprima ou baixe o documento original',
          texte:
            'Os dois botões atuam sobre o arquivo original, nunca alterado pelo zoom ou pela rotação da visualização. O botão «Abrir outro PDF» reinicia a ferramenta.',
        },
      ],
      note:
        'O painel de miniaturas não aparece em telas pequenas, e cada miniatura é gerada no momento em que o painel é aberto, página por página — não todas de uma vez ao abrir o documento.',
    },
    hi: {
      titre: 'PDF कैसे खोलें, चरण-दर-चरण',
      intro:
        'VellumPDF दस्तावेज़ को आपके अपने ब्राउज़र में, पृष्ठ-दर-पृष्ठ खोलता है, उसे कभी किसी सर्वर को भेजे बिना। यहाँ बताया गया है कि इसे एक पूरे व्यूअर की तरह कैसे इस्तेमाल करें।',
      steps: [
        {
          titre: 'देखने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें। पहला पृष्ठ तुरंत दिखता है, फ़ाइल के आकार और पृष्ठों की संख्या के साथ।',
        },
        {
          titre: 'अगर दस्तावेज़ पासवर्ड माँगे तो पासवर्ड डालें',
          texte:
            'सुरक्षित PDF में दस्तावेज़ की जगह एक अलग फ़ील्ड दिखता है। कोशिशों की संख्या सीमित नहीं है: फ़ाइल सिर्फ़ सही पासवर्ड से खुलती है, और इन कोशिशों के दौरान कुछ भी नहीं भेजा जाता।',
        },
        {
          titre: 'घूमें, ज़ूम करें, व्यू घुमाएँ',
          texte:
            'तीर या नंबर वाला फ़ील्ड पृष्ठ बदलता है, + और − बटन ज़ूम ठीक करते हैं, और “चौड़ाई के अनुसार” या “पूरा पृष्ठ” व्यू को बैठाते हैं। घुमाव का बटन सिर्फ़ व्यू घुमाता है: डाउनलोड की गई फ़ाइल अपना मूल ओरिएंटेशन रखती है।',
        },
        {
          titre: 'दस्तावेज़ में कोई शब्द खोजें',
          texte:
            'खोज वाले फ़ील्ड में कोई शब्द लिखें: VellumPDF बताता है कि वह कितनी बार और कितने पृष्ठों में मिला, एक नतीजे से दूसरे पर कूदने के बटनों के साथ। खोज सिर्फ़ असली टेक्स्ट पर काम करती है, स्कैन पर नहीं।',
        },
        {
          titre: 'मूल दस्तावेज़ प्रिंट या डाउनलोड करें',
          texte:
            'दोनों बटन मूल फ़ाइल पर काम करते हैं, जिसे ज़ूम या व्यू के घुमाव से कभी बदला नहीं जाता। “दूसरी PDF खोलें” बटन टूल को शून्य पर ले जाता है।',
        },
      ],
      note:
        'थंबनेल पैनल छोटी स्क्रीन पर नहीं दिखता, और हर थंबनेल तब बनता है जब पैनल खुलता है, पृष्ठ-दर-पृष्ठ — दस्तावेज़ खुलते ही सब एक साथ नहीं।',
    },
    ar: {
      titre: 'كيف تفتح ملف PDF، خطوة بخطوة',
      intro:
        'يفتح VellumPDF المستند في متصفحك أنت، صفحة بصفحة، دون أن يرسله أبدًا إلى خادم. وإليك كيف تستخدمه كعارض متكامل.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد الاطلاع عليه',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراض ملفاتك. تظهر الصفحة الأولى فورًا، مع حجم الملف وعدد الصفحات.',
        },
        {
          titre: 'أدخل كلمة المرور إذا طلبها المستند',
          texte:
            'يُظهر ملف PDF المحمي حقلًا مخصصًا بدل المستند. وعدد المحاولات غير محدود: لا يُفتح الملف إلا بكلمة المرور الصحيحة تمامًا، ولا يُرسل أي شيء خلال هذه المحاولات.',
        },
        {
          titre: 'تنقّل وكبّر وصغّر ودوّر العرض',
          texte:
            'تغيّر الأسهم أو حقل الرقم الصفحة، وتضبط الأزرار + و− التكبير، وتضبط «ملاءمة العرض» أو «الصفحة كاملة» إطار الرؤية. أما زر التدوير فلا يدوّر سوى العرض: يحتفظ الملف المنزَّل باتجاهه الأصلي.',
        },
        {
          titre: 'ابحث عن كلمة في المستند',
          texte:
            'اكتب مصطلحًا في حقل البحث: يبيّن VellumPDF عدد مرات ورود الكلمة وعدد الصفحات المعنية، مع أزرار للانتقال من نتيجة إلى أخرى. ولا يعمل البحث إلا على نص حقيقي، لا على مسح ضوئي.',
        },
        {
          titre: 'اطبع المستند الأصلي أو نزّله',
          texte:
            'يعمل الزران على الملف الأصلي، الذي لا يعدّله تكبير العرض ولا تدويره. ويعيد زر «فتح ملف PDF آخر» الأداة إلى نقطة البداية.',
        },
      ],
      note:
        'لا تظهر لوحة الصور المصغّرة على الشاشة الصغيرة، وتُنشأ كل صورة مصغّرة لحظة فتح اللوحة، صفحة بعد صفحة — لا دفعة واحدة عند فتح المستند.',
    },
    th: {
      titre: 'วิธีเปิด PDF ทีละขั้นตอน',
      intro:
        'VellumPDF เปิดเอกสารในเบราว์เซอร์ของคุณเอง ทีละหน้า โดยไม่ส่งไปยังเซิร์ฟเวอร์เลย ต่อไปนี้คือวิธีใช้เป็นโปรแกรมดูไฟล์ที่ครบครัน',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการดู',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือกไฟล์ของคุณ หน้าแรกจะแสดงทันที พร้อมขนาดไฟล์และจำนวนหน้า',
        },
        {
          titre: 'ป้อนรหัสผ่านหากเอกสารต้องใช้',
          texte:
            'PDF ที่ป้องกันไว้จะมีช่องสำหรับรหัสผ่านปรากฏแทนเอกสาร ไม่จำกัดจำนวนครั้งที่ลอง ไฟล์จะเปิดได้ด้วยรหัสผ่านที่ถูกต้องเท่านั้น และไม่มีสิ่งใดถูกส่งออกไประหว่างการลอง',
        },
        {
          titre: 'เลื่อนดู ซูม และหมุนมุมมอง',
          texte:
            'ลูกศรหรือช่องเลขหน้าใช้เปลี่ยนหน้า ปุ่ม + และ − ปรับการซูม และ “พอดีความกว้าง” หรือ “ทั้งหน้า” ปรับกรอบการมอง ปุ่มหมุนหมุนเฉพาะมุมมอง ไฟล์ที่ดาวน์โหลดยังคงทิศทางเดิม',
        },
        {
          titre: 'ค้นหาคำในเอกสาร',
          texte:
            'พิมพ์คำในช่องค้นหา VellumPDF จะบอกจำนวนตำแหน่งและหน้าที่เกี่ยวข้อง พร้อมปุ่มสำหรับข้ามจากผลลัพธ์หนึ่งไปอีกผลลัพธ์หนึ่ง การค้นหาใช้ได้กับข้อความจริงเท่านั้น ไม่ใช่ภาพสแกน',
        },
        {
          titre: 'พิมพ์หรือดาวน์โหลดเอกสารต้นฉบับ',
          texte:
            'ปุ่มทั้งสองทำงานกับไฟล์ต้นฉบับ ซึ่งไม่เคยถูกแก้ไขจากการซูมหรือการหมุนมุมมอง ปุ่ม “เปิด PDF อื่น” จะรีเซ็ตเครื่องมือ',
        },
      ],
      note:
        'แผงภาพขนาดย่อไม่แสดงบนหน้าจอเล็ก และแต่ละภาพขนาดย่อจะถูกสร้างขณะที่แผงเปิด ทีละหน้า ไม่ใช่ทั้งหมดพร้อมกันตอนเปิดเอกสาร',
    },
    ja: {
      titre: 'PDFを開く手順',
      intro:
        'VellumPDFは、ドキュメントを、お使いのブラウザー内で1ページずつ開き、サーバーに送信することは決してありません。本格的なビューアーとして使う方法を説明します。',
      steps: [
        {
          titre: '見たいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして、手持ちのファイルから選びます。1ページ目がすぐに表示され、ファイルサイズとページ数も表示されます。',
        },
        {
          titre: 'ドキュメントが求めたら、パスワードを入力する',
          texte:
            '保護されたPDFでは、ドキュメントの代わりに、専用の入力欄が表示されます。試行回数に制限はありません。正確なパスワードでなければファイルは開かず、試している間に、何も送信されることはありません。',
        },
        {
          titre: '移動し、ズームし、表示を回転する',
          texte:
            '矢印かページ番号の欄でページを移動し、+と−のボタンでズームを調整し、「幅に合わせる」または「ページ全体」で表示を整えます。回転ボタンが回すのは表示だけです。ダウンロードしたファイルは、元の向きを保ちます。',
        },
        {
          titre: 'ドキュメント内の言葉を検索する',
          texte:
            '検索欄に語句を入力すると、VellumPDFが、一致する件数と該当するページ数を示し、結果から結果へ移動するボタンが表示されます。検索できるのは、本物のテキストだけで、スキャンした画像は対象外です。',
        },
        {
          titre: '元のドキュメントを印刷またはダウンロードする',
          texte:
            '2つのボタンは、元のファイルに対して働きます。表示のズームや回転で、ファイルが変わることはありません。「別のPDFを開く」ボタンで、ツールを最初に戻します。',
        },
      ],
      note:
        'サムネイルのパネルは、小さな画面では表示されません。また、各サムネイルは、パネルを開いたときに、1ページずつ作られます。ドキュメントを開いたときに、すべてが一度に作られるわけではありません。',
    },
    uk: {
      titre: 'Як відкрити PDF, крок за кроком',
      intro:
        'VellumPDF відкриває документ у Вашому власному браузері, сторінка за сторінкою, ніколи не надсилаючи його на сервер. Ось як користуватися ним як повноцінним переглядачем.',
      steps: [
        {
          titre: 'Перетягніть PDF, який хочете переглянути',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати файли. Перша сторінка зʼявляється одразу, разом із розміром файлу та кількістю сторінок.',
        },
        {
          titre: 'Введіть пароль, якщо документ його вимагає',
          texte:
            'Захищений PDF замість документа показує окреме поле. Кількість спроб не обмежена: файл відкривається лише з точним паролем, а під час цих спроб нічого не надсилається.',
        },
        {
          titre: 'Гортайте, масштабуйте, повертайте вигляд',
          texte:
            'Стрілки чи поле з номером змінюють сторінку, кнопки + і − регулюють масштаб, а «Підігнати за шириною» чи «Уся сторінка» вирівнюють вигляд. Кнопка повороту повертає лише відображення: завантажений файл зберігає свою початкову орієнтацію.',
        },
        {
          titre: 'Знайдіть слово в документі',
          texte:
            'Введіть слово в поле пошуку: VellumPDF покаже кількість збігів і сторінок, де вони є, із кнопками для переходу від одного результату до іншого. Пошук працює лише зі справжнім текстом, а не зі сканом.',
        },
        {
          titre: 'Друкуйте або завантажуйте початковий документ',
          texte:
            'Обидві кнопки діють на оригінальний файл, який масштаб чи поворот відображення ніколи не змінюють. Кнопка «Відкрити інший PDF» повертає інструмент до початку.',
        },
      ],
      note:
        'Панель мініатюр не показується на малому екрані, а кожна мініатюра створюється в момент відкриття панелі, сторінка за сторінкою, а не всі одразу під час відкриття документа.',
    },
    ko: {
      titre: 'PDF를 여는 방법, 단계별 안내',
      intro:
        'VellumPDF는 문서를 서버로 전송하지 않고 사용자의 브라우저에서 페이지별로 엽니다. 완전한 뷰어로 사용하는 방법을 안내합니다.',
      steps: [
        {
          titre: '보려는 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나, 클릭하여 파일을 찾아보세요. 첫 페이지가 파일 크기, 페이지 수와 함께 바로 표시됩니다.',
        },
        {
          titre: '문서가 요구하면 비밀번호를 입력하세요',
          texte:
            '보호된 PDF는 문서 대신 전용 입력란을 표시합니다. 시도 횟수에는 제한이 없습니다. 정확한 비밀번호가 있어야만 파일이 열리며, 시도하는 동안 아무것도 전송되지 않습니다.',
        },
        {
          titre: '이동하고, 확대하고, 보기를 회전하세요',
          texte:
            '화살표나 페이지 번호 입력란으로 페이지를 바꾸고, + 와 − 버튼으로 확대·축소하며, 「너비에 맞추기」나 「페이지 전체」로 보기를 맞춥니다. 회전 버튼은 화면 표시만 돌릴 뿐이며, 내려받은 파일은 원래 방향을 유지합니다.',
        },
        {
          titre: '문서에서 단어를 검색하세요',
          texte:
            '검색란에 단어를 입력하면 VellumPDF가 해당 단어가 나타나는 횟수와 페이지 수를 알려 주며, 결과 사이를 이동하는 버튼이 제공됩니다. 검색은 스캔본이 아니라 실제 텍스트에서만 작동합니다.',
        },
        {
          titre: '원본 문서를 인쇄하거나 내려받으세요',
          texte:
            '두 버튼은 확대·축소나 보기 회전의 영향을 받지 않은 원본 파일에 작동합니다. 「다른 PDF 열기」 버튼은 도구를 처음 상태로 되돌립니다.',
        },
      ],
      note:
        '작은 화면에서는 축소판 패널이 나타나지 않으며, 각 축소판은 문서를 열 때 한꺼번에가 아니라 패널을 열 때 페이지별로 만들어집니다.',
    },
    ru: {
      titre: 'Как открыть PDF, шаг за шагом',
      intro:
        'VellumPDF открывает документ в вашем собственном браузере, страница за страницей, ни разу не отправляя его на сервер. Вот как пользоваться им как полноценным просмотрщиком.',
      steps: [
        {
          titre: 'Перетащите PDF для просмотра',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Первая страница сразу отображается вместе с размером файла и числом страниц.',
        },
        {
          titre: 'Введите пароль, если документ его запрашивает',
          texte:
            'У защищённого PDF вместо документа появляется специальное поле. Число попыток не ограничено: файл открывается только с точным паролем, и во время этих попыток ничего не отправляется.',
        },
        {
          titre: 'Листайте, масштабируйте, поворачивайте изображение',
          texte:
            'Стрелки или поле с номером переключают страницу, кнопки + и − меняют масштаб, а «По ширине» или «Страница целиком» подгоняют вид. Кнопка поворота поворачивает только изображение: скачанный файл сохраняет исходную ориентацию.',
        },
        {
          titre: 'Найдите слово в документе',
          texte:
            'Введите слово в поле поиска: VellumPDF покажет число вхождений и страниц, где они встречаются, с кнопками для перехода от одного результата к другому. Поиск работает только по настоящему тексту, а не по скану.',
        },
        {
          titre: 'Напечатайте или скачайте исходный документ',
          texte:
            'Обе кнопки работают с оригинальным файлом, который никогда не изменяется масштабом или поворотом изображения. Кнопка «Открыть другой PDF» возвращает инструмент в исходное состояние.',
        },
      ],
      note:
        'Панель миниатюр не показывается на маленьком экране, а каждая миниатюра создаётся в момент открытия панели, страница за страницей, а не все сразу при открытии документа.',
    },
    zh: {
      titre: '如何打开 PDF，一步一步来',
      intro:
        'VellumPDF 在您自己的浏览器中，逐页打开文档，绝不会把它发送到服务器。下面介绍如何把它当作功能完整的阅读器来使用。',
      steps: [
        {
          titre: '放入要查阅的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览您的文件。第一页会立刻显示出来，并附有文件大小和页数。',
        },
        {
          titre: '如果文档需要密码，请输入密码',
          texte:
            '受保护的 PDF 会在文档的位置出现一个专用的输入框。尝试次数不受限制：只有输入正确的密码，文件才会打开，而在这些尝试期间，不会发送任何内容。',
        },
        {
          titre: '翻页、缩放、旋转视图',
          texte:
            '箭头或页码输入框可以切换页面，+ 和 − 按钮调整缩放，“适合宽度”或“整页显示”可以调整视图的取景。旋转按钮只旋转显示：下载的文件仍保持其原有的方向。',
        },
        {
          titre: '在文档中搜索词语',
          texte:
            '在搜索框中输入一个词：VellumPDF 会给出出现的次数和涉及的页数，并提供用来在各个结果之间跳转的按钮。搜索只对真实文字有效，对扫描件无效。',
        },
        {
          titre: '打印或下载原始文档',
          texte:
            '这两个按钮作用于原始文件，它绝不会因缩放或视图旋转而被修改。“打开另一个 PDF”按钮会让工具恢复到初始状态。',
        },
      ],
      note:
        '缩略图面板在小屏幕上不会显示，而且每张缩略图是在面板打开时逐页生成的——而不是在打开文档时一次性全部生成。',
    },
    pl: {
      titre: 'Jak otworzyć plik PDF, krok po kroku',
      intro:
        'VellumPDF otwiera dokument w Twojej własnej przeglądarce, strona po stronie, nigdy nie wysyłając go na serwer. Oto jak używać go jako pełnoprawnej przeglądarki.',
      steps: [
        {
          titre: 'Upuść plik PDF, który chcesz przejrzeć',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby przeszukać swoje pliki. Pierwsza strona wyświetla się od razu, z rozmiarem pliku i liczbą stron.',
        },
        {
          titre: 'Wpisz hasło, jeśli dokument go wymaga',
          texte:
            'Zabezpieczony plik PDF wyświetla specjalne pole w miejscu dokumentu. Liczba prób nie jest ograniczona: plik otwiera się tylko z dokładnym hasłem, a podczas prób nic nie jest wysyłane.',
        },
        {
          titre: 'Nawiguj, powiększaj i obracaj widok',
          texte:
            'Strzałki lub pole numeru strony zmieniają stronę, przyciski + i − dostosowują powiększenie, a „Dopasuj do szerokości” lub „Cała strona” kadrują widok. Przycisk obrotu obraca tylko wyświetlanie: pobrany plik zachowuje oryginalną orientację.',
        },
        {
          titre: 'Wyszukaj słowo w dokumencie',
          texte:
            'Wpisz termin w polu wyszukiwania: VellumPDF wskazuje liczbę wystąpień i stron, których dotyczą, z przyciskami do przechodzenia między wynikami. Wyszukiwanie działa tylko na prawdziwym tekście, nie na skanie.',
        },
        {
          titre: 'Wydrukuj lub pobierz oryginalny dokument',
          texte:
            'Oba przyciski działają na oryginalnym pliku, nigdy nie zmienionym przez powiększenie czy obrót widoku. Przycisk „Otwórz inny plik PDF” resetuje narzędzie.',
        },
      ],
      note:
        'Panel miniatur nie wyświetla się na małych ekranach, a każda miniatura jest generowana w momencie otwarcia panelu, strona po stronie — nie wszystkie naraz przy otwarciu dokumentu.',
    },
    tr: {
      titre: 'PDF nasıl açılır, adım adım',
      intro:
        'VellumPDF, belgeyi kendi tarayıcınızda, sayfa sayfa açar ve onu hiçbir zaman bir sunucuya göndermez. İşte onu eksiksiz bir görüntüleyici olarak nasıl kullanacağınız.',
      steps: [
        {
          titre: 'İncelemek istediğiniz PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya dosyalarınıza göz atmak için tıklayın. İlk sayfa, dosya boyutu ve sayfa sayısıyla birlikte hemen görüntülenir.',
        },
        {
          titre: 'Belge isterse şifreyi girin',
          texte:
            'Korumalı bir PDF, belge yerine özel bir alan gösterir. Deneme sayısı sınırlı değildir: dosya yalnızca doğru şifreyle açılır ve denemeler sırasında hiçbir şey gönderilmez.',
        },
        {
          titre: 'Görünümde gezinin, yakınlaştırın, döndürün',
          texte:
            'Oklar veya sayfa numarası alanı sayfayı değiştirir, + ve − düğmeleri yakınlaştırmayı ayarlar, «Genişliğe sığdır» veya «Tam sayfa» görünümü çerçeveler. Döndürme düğmesi yalnızca görüntüyü döndürür: indirilen dosya özgün yönünü korur.',
        },
        {
          titre: 'Belgede bir kelime arayın',
          texte:
            'Arama alanına bir terim yazın: VellumPDF kaç eşleşme bulunduğunu ve kaç sayfayı etkilediğini belirtir, sonuçlar arasında atlamak için düğmeler sunar. Arama yalnızca gerçek metinde çalışır, bir taramada değil.',
        },
        {
          titre: 'Özgün belgeyi yazdırın veya indirin',
          texte:
            'Her iki düğme de, yakınlaştırma veya görüntü döndürmesinden hiç etkilenmeyen özgün dosya üzerinde çalışır. «Başka bir PDF aç» düğmesi aracı sıfırlar.',
        },
      ],
      note:
        'Küçük resim paneli küçük ekranlarda görünmez ve her küçük resim, panel açıldığında, sayfa sayfa oluşturulur — belge açılırken hepsi bir anda değil.',
    },
    id: {
      titre: 'Cara membuka PDF, langkah demi langkah',
      intro:
        'VellumPDF membuka dokumen di peramban Anda sendiri, halaman demi halaman, tanpa pernah mengirimkannya ke server. Berikut cara menggunakannya sebagai pembaca lengkap.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin dibuka',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusuri berkas Anda. Halaman pertama langsung ditampilkan, beserta ukuran berkas dan jumlah halaman.',
        },
        {
          titre: 'Masukkan kata sandi jika dokumen memintanya',
          texte:
            'PDF yang dilindungi menampilkan kolom khusus menggantikan dokumen. Jumlah percobaan tidak dibatasi: berkas hanya terbuka dengan kata sandi yang tepat, dan tidak ada yang dikirim selama percobaan tersebut.',
        },
        {
          titre: 'Jelajahi, perbesar, putar tampilan',
          texte:
            'Panah atau kolom nomor mengganti halaman, tombol + dan − mengatur zoom, dan «Sesuaikan lebar» atau «Halaman penuh» mengatur tampilan. Tombol rotasi hanya memutar tampilan: berkas yang diunduh mempertahankan orientasi aslinya.',
        },
        {
          titre: 'Cari kata dalam dokumen',
          texte:
            'Ketik istilah pada kolom pencarian: VellumPDF menunjukkan jumlah kemunculan dan halaman terkait, dengan tombol untuk melompat dari satu hasil ke hasil lain. Pencarian hanya berfungsi pada teks sungguhan, bukan pada hasil pindai.',
        },
        {
          titre: 'Cetak atau unduh dokumen asli',
          texte:
            'Kedua tombol bekerja pada berkas asli, yang tidak pernah diubah oleh zoom atau rotasi tampilan. Tombol «Buka PDF lain» mengatur ulang alat ke awal.',
        },
      ],
      note:
        'Panel miniatur tidak ditampilkan pada layar kecil, dan setiap miniatur dibuat saat panel dibuka, halaman demi halaman — bukan semuanya sekaligus saat dokumen dibuka.',
    },
    nl: {
      titre: 'Hoe u een PDF opent, stap voor stap',
      intro:
        'VellumPDF opent het document in uw eigen browser, pagina voor pagina, zonder het ooit naar een server te sturen. Zo gebruikt u het als een volwaardige viewer.',
      steps: [
        {
          titre: 'Sleep de PDF die u wilt bekijken hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om uw bestanden te doorzoeken. De eerste pagina wordt meteen weergegeven, met de bestandsgrootte en het aantal pagina’s.',
        },
        {
          titre: 'Voer het wachtwoord in als het document dat vraagt',
          texte:
            'Een beveiligd PDF-bestand toont een apart veld in plaats van het document. Het aantal pogingen is onbeperkt: het bestand opent pas met het juiste wachtwoord, en tijdens de pogingen wordt niets verzonden.',
        },
        {
          titre: 'Navigeer, zoom in en draai de weergave',
          texte:
            'De pijlen of het paginanummerveld wisselen van pagina, de knoppen + en − passen de zoom aan, en «Aan breedte aanpassen» of «Volledige pagina» kadreren de weergave. De draaiknop draait alleen de weergave: het gedownloade bestand behoudt zijn oorspronkelijke oriëntatie.',
        },
        {
          titre: 'Zoek een woord in het document',
          texte:
            'Typ een term in het zoekveld: VellumPDF toont het aantal treffers en betrokken pagina’s, met knoppen om van het ene resultaat naar het andere te springen. Zoeken werkt alleen op echte tekst, niet op een scan.',
        },
        {
          titre: 'Druk het originele document af of download het',
          texte:
            'Beide knoppen werken op het originele bestand, dat nooit wordt aangepast door zoom of weergaverotatie. De knop «Andere PDF openen» zet de tool terug op nul.',
        },
      ],
      note:
        'Het miniaturenpaneel wordt op kleine schermen niet weergegeven, en elke miniatuur wordt pas gegenereerd op het moment dat het paneel wordt geopend, pagina na pagina — niet allemaal tegelijk bij het openen van het document.',
    },
    vi: {
      titre: 'Cách mở PDF, từng bước một',
      intro:
        'VellumPDF mở tài liệu ngay trong trình duyệt của bạn, từng trang một, không bao giờ gửi tài liệu lên máy chủ. Đây là cách dùng nó như một trình xem PDF đầy đủ tính năng.',
      steps: [
        {
          titre: 'Thả PDF cần xem vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt tệp trên máy. Trang đầu tiên hiện ra ngay lập tức, cùng với dung lượng tệp và số trang.',
        },
        {
          titre: 'Nhập mật khẩu nếu tài liệu yêu cầu',
          texte:
            'Một PDF được bảo vệ sẽ hiện một ô riêng thay cho tài liệu. Số lần thử không giới hạn: tệp chỉ mở khi nhập đúng mật khẩu, và không có gì được gửi đi trong lúc thử.',
        },
        {
          titre: 'Di chuyển, phóng to, xoay hiển thị',
          texte:
            'Các mũi tên hoặc ô số trang giúp chuyển trang, các nút + và − chỉnh mức phóng, và «Vừa chiều rộng» hoặc «Cả trang» canh khung xem. Nút xoay chỉ xoay phần hiển thị: tệp tải xuống vẫn giữ nguyên hướng gốc.',
        },
        {
          titre: 'Tìm một từ trong tài liệu',
          texte:
            'Gõ một từ vào ô tìm kiếm: VellumPDF cho biết số lần xuất hiện và số trang liên quan, kèm các nút để chuyển giữa các kết quả. Tìm kiếm chỉ hoạt động trên văn bản thật, không hoạt động trên bản scan.',
        },
        {
          titre: 'In hoặc tải xuống tài liệu gốc',
          texte:
            'Cả hai nút đều tác động lên tệp gốc, không hề bị thay đổi bởi việc phóng to hay xoay hiển thị. Nút «Mở PDF khác» đưa công cụ về trạng thái ban đầu.',
        },
      ],
      note:
        'Bảng hình thu nhỏ không hiện trên màn hình nhỏ, và mỗi hình thu nhỏ chỉ được tạo khi bảng này mở ra, từng trang một — không phải tất cả cùng lúc khi mở tài liệu.',
    },
  },

  fusionner: {
    fr: {
      titre: 'Comment fusionner des PDF, étape par étape',
      intro:
        'Fusionner assemble plusieurs fichiers — PDF, images ou documents Office — en un seul PDF, dans l’ordre que vous choisissez. Tout se calcule dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez vos fichiers',
          texte:
            'Glissez tous les fichiers à assembler dans la zone de dépôt, ou cliquez pour les parcourir : des PDF, des images JPG, PNG ou WEBP, des documents Word, Excel ou PowerPoint. Chaque fichier apparaît dans une liste, avec une vignette, sa taille et son nombre de pages.',
        },
        {
          titre: 'Ordonnez la liste',
          texte:
            'Par défaut, le tri est « Manuel » : utilisez les flèches monter et descendre de chaque ligne pour placer les fichiers dans l’ordre voulu. Les options « Par nom » et « Par date » trient automatiquement toute la liste.',
        },
        {
          titre: 'Ajoutez ou retirez un fichier',
          texte:
            'La zone de dépôt reste active pour ajouter d’autres fichiers à tout moment. L’icône de corbeille de chaque ligne retire le fichier correspondant avant de lancer la fusion.',
        },
        {
          titre: 'Réglez page par page si besoin',
          texte:
            'Le choix « Par page » affiche une vignette pour chaque page de chaque fichier. Faites glisser une vignette, ou utilisez ses flèches, pour la placer où vous voulez, même entre les pages d’un autre fichier ; la flèche circulaire la tourne d’un quart de tour, la corbeille la retire du document final, et un clic sur une page retirée la remet. Le bouton « + Page blanche » ajoute une page vide, à placer où vous voulez.',
        },
        {
          titre: 'Cliquez sur « Fusionner N documents » ou « Fusionner N pages »',
          texte:
            'En vue « Par fichier », le bouton n’apparaît qu’à partir de deux fichiers et affiche leur nombre en temps réel ; en vue « Par page », il affiche le nombre de pages gardées. VellumPDF convertit les images et les documents Office en pages PDF, puis assemble toutes les pages, dans l’ordre de la liste, en un document unique à télécharger.',
        },
      ],
      note:
        'En vue « Par fichier », le bouton de fusion ne s’affiche qu’à partir de deux fichiers. En vue « Par page », un seul fichier suffit dès qu’une de ses pages a été retirée, tournée ou déplacée : l’outil sert alors aussi à remettre un document en ordre.',
    },
    de: {
      titre: 'PDF zusammenfügen: Schritt für Schritt',
      intro:
        'Zusammenfügen vereint mehrere Dateien — PDF, Bilder oder Office-Dokumente — in einem einzigen PDF, in der von Ihnen gewählten Reihenfolge. Alles wird in Ihrem Browser berechnet.',
      steps: [
        {
          titre: 'Legen Sie Ihre Dateien ab',
          texte:
            'Ziehen Sie alle zusammenzuführenden Dateien in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen: PDF, Bilder im Format JPG, PNG oder WEBP, Word-, Excel- oder PowerPoint-Dokumente. Jede Datei erscheint in einer Liste, mit Vorschaubild, Grösse und Seitenzahl.',
        },
        {
          titre: 'Ordnen Sie die Liste',
          texte:
            'Standardmässig ist die Sortierung «Manuell»: Nutzen Sie die Pfeile nach oben und unten bei jeder Zeile, um die Dateien in die gewünschte Reihenfolge zu bringen. Die Optionen «Nach Name» und «Nach Datum» sortieren die ganze Liste automatisch.',
        },
        {
          titre: 'Fügen Sie Dateien hinzu oder entfernen Sie sie',
          texte:
            'Das Ablagefeld bleibt aktiv, um jederzeit weitere Dateien hinzuzufügen. Das Papierkorb-Symbol bei jeder Zeile entfernt die entsprechende Datei vor dem Start der Zusammenführung.',
        },
        {
          titre: 'Passen Sie bei Bedarf Seite für Seite an',
          texte:
            'Die Ansicht «Nach Seite» zeigt ein Vorschaubild für jede Seite jeder Datei. Ziehen Sie ein Vorschaubild oder nutzen Sie seine Pfeile, um es an die gewünschte Stelle zu setzen, auch zwischen die Seiten einer anderen Datei; der runde Pfeil dreht es um eine Vierteldrehung, der Papierkorb entfernt es aus dem fertigen Dokument, und ein Klick auf eine entfernte Seite holt sie zurück. Die Schaltfläche «+ Leere Seite» fügt eine leere Seite hinzu, die Sie beliebig platzieren.',
        },
        {
          titre: 'Klicken Sie auf «N Dokumente zusammenführen» oder «N Seiten zusammenführen»',
          texte:
            'In der Ansicht «Nach Datei» erscheint der Button erst ab zwei Dateien und zeigt deren Anzahl laufend an; in der Ansicht «Nach Seite» zeigt er die Zahl der behaltenen Seiten. VellumPDF wandelt Bilder und Office-Dokumente in PDF-Seiten um und fügt dann alle Seiten, in der Reihenfolge der Liste, zu einem einzigen Dokument zum Herunterladen zusammen.',
        },
      ],
      note:
        'In der Ansicht «Nach Datei» erscheint der Button erst ab zwei Dateien. In der Ansicht «Nach Seite» genügt eine einzige Datei, sobald eine ihrer Seiten entfernt, gedreht oder verschoben wurde: Das Werkzeug bringt dann auch ein einzelnes Dokument in Ordnung.',
    },
    it: {
      titre: 'Come unire più PDF, passo dopo passo',
      intro:
        'Unire assembla più file — PDF, immagini o documenti Office — in un unico PDF, nell’ordine che Lei sceglie. Tutto viene calcolato nel Suo browser.',
      steps: [
        {
          titre: 'Depositi i Suoi file',
          texte:
            'Trascini tutti i file da unire nell’area di deposito, oppure clicchi per sfogliarli: PDF, immagini JPG, PNG o WEBP, documenti Word, Excel o PowerPoint. Ogni file compare in un elenco, con anteprima, dimensione e numero di pagine.',
        },
        {
          titre: 'Ordini l’elenco',
          texte:
            'Di default l’ordinamento è «Manuale»: usi le frecce su e giù di ogni riga per collocare i file nell’ordine voluto. Le opzioni «Per nome» e «Per data» ordinano automaticamente tutto l’elenco.',
        },
        {
          titre: 'Aggiunga o tolga un file',
          texte:
            'L’area di deposito resta attiva per aggiungere altri file in qualsiasi momento. L’icona del cestino su ogni riga toglie il file corrispondente prima di avviare l’unione.',
        },
        {
          titre: 'Regoli pagina per pagina se serve',
          texte:
            'La visualizzazione «Per pagina» mostra una miniatura per ogni pagina di ogni file. Trascini una miniatura, oppure usi le sue frecce, per collocarla dove vuole, anche tra le pagine di un altro file; la freccia circolare la ruota di un quarto di giro, il cestino la toglie dal documento finale, e un clic su una pagina tolta la rimette. Il pulsante «+ Pagina bianca» aggiunge una pagina vuota, da collocare dove vuole.',
        },
        {
          titre: 'Clicchi su «Unisci N documenti» o «Unisci N pagine»',
          texte:
            'Nella visualizzazione «Per file» il pulsante compare solo a partire da due file e ne mostra il numero in tempo reale; nella visualizzazione «Per pagina» mostra il numero di pagine tenute. VellumPDF converte immagini e documenti Office in pagine PDF, poi unisce tutte le pagine, nell’ordine dell’elenco, in un documento unico da scaricare.',
        },
      ],
      note:
        'Nella visualizzazione «Per file» il pulsante compare solo a partire da due file. Nella visualizzazione «Per pagina» basta un solo file, appena una delle sue pagine è stata tolta, ruotata o spostata: lo strumento serve allora anche a riordinare un singolo documento.',
    },
    en: {
      titre: 'How to merge PDFs, step by step',
      intro:
        'Merging combines several files — PDFs, images or Office documents — into a single PDF, in the order you choose. Everything is computed in your own browser.',
      steps: [
        {
          titre: 'Drop in your files',
          texte:
            'Drag every file you want to combine onto the drop area, or click to browse for them: PDFs, JPG, PNG or WEBP images, Word, Excel or PowerPoint documents. Each file appears in a list, with a thumbnail, its size and its page count.',
        },
        {
          titre: 'Order the list',
          texte:
            'Sorting defaults to “Manual”: use the up and down arrows on each row to place the files where you want. The “By name” and “By date” options sort the whole list automatically.',
        },
        {
          titre: 'Add or remove a file',
          texte:
            'The drop area stays active so you can add more files at any time. The bin icon on each row removes that file before you start the merge.',
        },
        {
          titre: 'Adjust page by page if needed',
          texte:
            'The “By page” view shows a thumbnail for every page of every file. Drag a thumbnail, or use its arrows, to place it wherever you want, even between the pages of another file; the circular arrow turns it a quarter turn, the bin removes it from the final document, and clicking a removed page puts it back. The “+ Blank page” button adds an empty page to place wherever you like.',
        },
        {
          titre: 'Click “Merge N documents” or “Merge N pages”',
          texte:
            'In the “By file” view, the button only appears once there are two files or more, and its count updates live; in the “By page” view, it shows the number of pages kept. VellumPDF turns images and Office documents into PDF pages, then combines every page, in the list’s order, into a single document ready to download.',
        },
      ],
      note:
        'In the “By file” view, the merge button only appears once there are two files. In the “By page” view, a single file is enough as soon as one of its pages has been removed, rotated or moved: the tool then also tidies up a single document.',
    },
    es: {
      titre: 'Cómo unir PDF, paso a paso',
      intro:
        'Unir combina varios archivos — PDF, imágenes o documentos de Office — en un solo PDF, en el orden que usted elija. Todo se calcula en su propio navegador.',
      steps: [
        {
          titre: 'Suelte sus archivos',
          texte:
            'Arrastre todos los archivos que quiera combinar a la zona de depósito, o haga clic para buscarlos: PDF, imágenes JPG, PNG o WEBP, documentos Word, Excel o PowerPoint. Cada archivo aparece en una lista, con una miniatura, su tamaño y su número de páginas.',
        },
        {
          titre: 'Ordene la lista',
          texte:
            'Por defecto, el orden es «Manual»: use las flechas de subir y bajar de cada fila para colocar los archivos en el orden deseado. Las opciones «Por nombre» y «Por fecha» ordenan automáticamente toda la lista.',
        },
        {
          titre: 'Añada o retire un archivo',
          texte:
            'La zona de depósito sigue activa para añadir más archivos en cualquier momento. El icono de papelera de cada fila retira el archivo correspondiente antes de iniciar la unión.',
        },
        {
          titre: 'Ajuste página por página si hace falta',
          texte:
            'La vista «Por página» muestra una miniatura de cada página de cada archivo. Arrastre una miniatura, o use sus flechas, para colocarla donde quiera, incluso entre las páginas de otro archivo; la flecha circular la gira un cuarto de vuelta, la papelera la quita del documento final, y un clic en una página quitada la vuelve a poner. El botón «+ Página en blanco» añade una página vacía para colocarla donde quiera.',
        },
        {
          titre: 'Haga clic en «Unir N documentos» o «Unir N páginas»',
          texte:
            'En la vista «Por archivo», el botón solo aparece a partir de dos archivos y muestra su número en tiempo real; en la vista «Por página», muestra el número de páginas conservadas. VellumPDF convierte las imágenes y los documentos de Office en páginas PDF y luego une todas las páginas, en el orden de la lista, en un único documento para descargar.',
        },
      ],
      note:
        'En la vista «Por archivo», el botón solo aparece a partir de dos archivos. En la vista «Por página» basta un solo archivo en cuanto una de sus páginas se ha quitado, girado o movido: la herramienta sirve entonces también para ordenar un único documento.',
    },
    pt: {
      titre: 'Como juntar PDF, passo a passo',
      intro:
        'Juntar combina vários arquivos — PDF, imagens ou documentos do Office — em um único PDF, na ordem que você escolher. Tudo é calculado no seu próprio navegador.',
      steps: [
        {
          titre: 'Solte os seus arquivos',
          texte:
            'Arraste todos os arquivos que quer combinar para a zona de depósito, ou clique para procurá-los: PDF, imagens JPG, PNG ou WEBP, documentos Word, Excel ou PowerPoint. Cada arquivo aparece em uma lista, com uma miniatura, o tamanho e o número de páginas.',
        },
        {
          titre: 'Ordene a lista',
          texte:
            'Por padrão, a ordem é «Manual»: use as setas para cima e para baixo de cada linha para colocar os arquivos na ordem desejada. As opções «Por nome» e «Por data» ordenam automaticamente a lista inteira.',
        },
        {
          titre: 'Acrescente ou retire um arquivo',
          texte:
            'A zona de depósito continua ativa para acrescentar mais arquivos a qualquer momento. O ícone de lixeira de cada linha retira o arquivo correspondente antes de iniciar a junção.',
        },
        {
          titre: 'Ajuste página a página se necessário',
          texte:
            'A exibição «Por página» mostra uma miniatura de cada página de cada arquivo. Arraste uma miniatura, ou use as suas setas, para colocá-la onde quiser, mesmo entre as páginas de outro arquivo; a seta circular gira-a um quarto de volta, a lixeira retira-a do documento final, e um clique numa página retirada a repõe. O botão «+ Página em branco» acrescenta uma página vazia para colocar onde quiser.',
        },
        {
          titre: 'Clique em «Juntar N documentos» ou «Juntar N páginas»',
          texte:
            'Na exibição «Por arquivo», o botão só aparece a partir de dois arquivos e mostra o número deles em tempo real; na exibição «Por página», mostra o número de páginas mantidas. O VellumPDF converte as imagens e os documentos do Office em páginas PDF e depois junta todas as páginas, na ordem da lista, em um único documento para baixar.',
        },
      ],
      note:
        'Na exibição «Por arquivo», o botão só aparece a partir de dois arquivos. Na exibição «Por página» basta um único arquivo assim que uma das suas páginas foi retirada, girada ou movida: a ferramenta serve então também para arrumar um único documento.',
    },
    hi: {
      titre: 'PDF मर्ज कैसे करें, चरण-दर-चरण',
      intro:
        'मर्ज कई फ़ाइलों — PDF, इमेज या Office दस्तावेज़ों — को आपके चुने क्रम में एक ही PDF में जोड़ता है। सब कुछ आपके ब्राउज़र में तैयार होता है।',
      steps: [
        {
          titre: 'अपनी फ़ाइलें छोड़ें',
          texte:
            'जोड़ने वाली सभी फ़ाइलें छोड़ने वाले क्षेत्र में खींचें, या उन्हें ब्राउज़ करने के लिए क्लिक करें: PDF, JPG, PNG या WEBP इमेज, Word, Excel या PowerPoint दस्तावेज़। हर फ़ाइल एक सूची में दिखती है, थंबनेल, आकार और पृष्ठों की संख्या के साथ।',
        },
        {
          titre: 'सूची का क्रम तय करें',
          texte:
            'डिफ़ॉल्ट रूप से क्रम “मैन्युअल” है: हर पंक्ति के ऊपर और नीचे के तीरों से फ़ाइलों को मनचाहे क्रम में रखें। “नाम के अनुसार” और “तारीख़ के अनुसार” विकल्प पूरी सूची को अपने आप छाँट देते हैं।',
        },
        {
          titre: 'कोई फ़ाइल जोड़ें या हटाएँ',
          texte:
            'छोड़ने वाला क्षेत्र कभी भी और फ़ाइलें जोड़ने के लिए सक्रिय रहता है। हर पंक्ति का कचरे का आइकन मर्ज शुरू करने से पहले उस फ़ाइल को हटा देता है।',
        },
        {
          titre: 'ज़रूरत हो तो पृष्ठ-दर-पृष्ठ तय करें',
          texte:
            '“पृष्ठ के अनुसार” विकल्प हर फ़ाइल के हर पृष्ठ का एक थंबनेल दिखाता है। किसी थंबनेल को खींचें, या उसके तीर इस्तेमाल करें, उसे जहाँ चाहें रखने के लिए, किसी दूसरी फ़ाइल के पृष्ठों के बीच भी; गोल तीर उसे चौथाई घुमाव देता है, कचरा उसे अंतिम दस्तावेज़ से हटाता है, और हटाए गए पृष्ठ पर क्लिक उसे वापस ले आता है। “+ खाली पृष्ठ” बटन एक खाली पृष्ठ जोड़ता है, जिसे आप जहाँ चाहें रख सकते हैं।',
        },
        {
          titre: '“N दस्तावेज़ मर्ज करें” या “N पृष्ठ मर्ज करें” पर क्लिक करें',
          texte:
            '“फ़ाइल के अनुसार” दृश्य में बटन दो फ़ाइलों से ही दिखता है और उनकी संख्या तुरंत दिखाता है; “पृष्ठ के अनुसार” दृश्य में वह रखे गए पृष्ठों की संख्या दिखाता है। VellumPDF इमेज और Office दस्तावेज़ों को PDF पृष्ठों में बदलता है, फिर सभी पृष्ठों को सूची के क्रम में एक अकेले दस्तावेज़ में जोड़ता है, जिसे डाउनलोड किया जा सकता है।',
        },
      ],
      note:
        '“फ़ाइल के अनुसार” दृश्य में मर्ज का बटन दो फ़ाइलों से ही दिखता है। “पृष्ठ के अनुसार” दृश्य में, एक अकेली फ़ाइल काफ़ी है जैसे ही उसका कोई पृष्ठ हटाया, घुमाया या हिलाया गया हो: तब टूल किसी दस्तावेज़ को फिर से क्रम में लाने के भी काम आता है।',
    },
    ar: {
      titre: 'كيف تدمج ملفات PDF، خطوة بخطوة',
      intro:
        'يجمع الدمج عدة ملفات — PDF أو صور أو مستندات Office — في ملف PDF واحد، بالترتيب الذي تختاره. ويُحسب كل شيء داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملفاتك',
          texte:
            'اسحب كل الملفات المراد جمعها إلى منطقة الإفلات، أو انقر لاستعراضها: ملفات PDF أو صور JPG وPNG وWEBP أو مستندات Word وExcel وPowerPoint. يظهر كل ملف في قائمة، مع صورة مصغّرة وحجمه وعدد صفحاته.',
        },
        {
          titre: 'رتّب القائمة',
          texte:
            'الترتيب الافتراضي «يدوي»: استخدم سهمي التحريك لأعلى ولأسفل في كل سطر لوضع الملفات بالترتيب المطلوب. أما الخياران «حسب الاسم» و«حسب التاريخ» فيرتّبان القائمة كلها تلقائيًا.',
        },
        {
          titre: 'أضف ملفًا أو أزله',
          texte:
            'تبقى منطقة الإفلات نشطة لإضافة ملفات أخرى في أي وقت. وتزيل أيقونة سلة المهملات في كل سطر الملف المقابل قبل بدء الدمج.',
        },
        {
          titre: 'اضبط صفحة بصفحة عند الحاجة',
          texte:
            'يعرض خيار «حسب الصفحة» صورة مصغّرة لكل صفحة من كل ملف. اسحب صورة مصغّرة، أو استخدم أسهمها، لوضعها حيث تشاء، حتى بين صفحات ملف آخر؛ ويدوّرها السهم الدائري ربع دورة، وتزيلها السلة من المستند النهائي، وتعيدها نقرة على صفحة محذوفة. ويضيف الزر «+ صفحة فارغة» صفحة فارغة، توضع حيث تشاء.',
        },
        {
          titre: 'انقر على «دمج N مستندات» أو «دمج N صفحات»',
          texte:
            'في عرض «حسب الملف»، لا يظهر الزر إلا ابتداءً من ملفين، ويعرض عددهما لحظيًا؛ وفي عرض «حسب الصفحة»، يعرض عدد الصفحات المحتفَظ بها. يحوّل VellumPDF الصور ومستندات Office إلى صفحات PDF، ثم يجمع كل الصفحات، بترتيب القائمة، في مستند واحد للتنزيل.',
        },
      ],
      note:
        'في عرض «حسب الملف»، لا يظهر زر الدمج إلا ابتداءً من ملفين. وفي عرض «حسب الصفحة»، يكفي ملف واحد متى حُذفت إحدى صفحاته أو دُوّرت أو نُقلت: فتصلح الأداة حينئذ أيضًا لإعادة ترتيب مستند.',
    },
    th: {
      titre: 'วิธีรวม PDF ทีละขั้นตอน',
      intro:
        'การรวมประกอบหลายไฟล์ ทั้ง PDF รูปภาพ หรือเอกสาร Office ให้เป็น PDF เดียว ตามลำดับที่คุณเลือก ทุกอย่างคำนวณในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วางไฟล์ของคุณ',
          texte:
            'ลากไฟล์ทั้งหมดที่ต้องการประกอบมาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก ได้แก่ PDF รูปภาพ JPG, PNG หรือ WEBP เอกสาร Word, Excel หรือ PowerPoint แต่ละไฟล์จะปรากฏในรายการ พร้อมภาพขนาดย่อ ขนาด และจำนวนหน้า',
        },
        {
          titre: 'จัดลำดับรายการ',
          texte:
            'ตามค่าเริ่มต้นการเรียงเป็น “ด้วยตนเอง” ใช้ลูกศรเลื่อนขึ้นและเลื่อนลงของแต่ละแถวเพื่อวางไฟล์ตามลำดับที่ต้องการ ตัวเลือก “ตามชื่อ” และ “ตามวันที่” เรียงทั้งรายการโดยอัตโนมัติ',
        },
        {
          titre: 'เพิ่มหรือนำไฟล์ออก',
          texte:
            'พื้นที่วางไฟล์ยังใช้งานได้เพื่อเพิ่มไฟล์อื่นได้ทุกเมื่อ ไอคอนถังขยะของแต่ละแถวนำไฟล์นั้นออกก่อนเริ่มรวม',
        },
        {
          titre: 'ปรับทีละหน้าหากต้องการ',
          texte:
            'ตัวเลือก “ตามหน้า” แสดงภาพขนาดย่อของทุกหน้าในทุกไฟล์ ลากภาพขนาดย่อ หรือใช้ลูกศรของภาพนั้น เพื่อวางไว้ที่ใดก็ได้ แม้อยู่ระหว่างหน้าของไฟล์อื่น ลูกศรวงกลมหมุนหน้าหนึ่งในสี่รอบ ถังขยะนำหน้าออกจากเอกสารสุดท้าย และการคลิกหน้าที่นำออกแล้วจะใส่กลับ ปุ่ม “+ หน้าว่าง” เพิ่มหน้าว่างที่วางที่ใดก็ได้',
        },
        {
          titre: 'คลิก “รวม N เอกสาร” หรือ “รวม N หน้า”',
          texte:
            'ในมุมมอง “ตามไฟล์” ปุ่มจะปรากฏเมื่อมีตั้งแต่สองไฟล์ขึ้นไปและแสดงจำนวนแบบเรียลไทม์ ในมุมมอง “ตามหน้า” ปุ่มแสดงจำนวนหน้าที่เก็บไว้ VellumPDF แปลงรูปภาพและเอกสาร Office เป็นหน้า PDF แล้วประกอบทุกหน้าตามลำดับในรายการ เป็นเอกสารเดียวให้ดาวน์โหลด',
        },
      ],
      note:
        'ในมุมมอง “ตามไฟล์” ปุ่มรวมจะแสดงเมื่อมีตั้งแต่สองไฟล์ขึ้นไป ในมุมมอง “ตามหน้า” เพียงไฟล์เดียวก็พอทันทีที่หน้าใดหน้าหนึ่งถูกนำออก หมุน หรือย้าย เครื่องมือจึงใช้จัดเอกสารให้เรียงลำดับใหม่ได้ด้วย',
    },
    ja: {
      titre: 'PDFを結合する手順',
      intro:
        '結合は、複数のファイル（PDF、画像、Officeドキュメント）を、選んだ順序で、1つのPDFにまとめます。すべての計算は、お使いのブラウザー内で行われます。',
      steps: [
        {
          titre: 'ファイルをドロップする',
          texte:
            '結合したいファイルをすべて、ドロップ領域にドラッグするか、クリックして選びます。PDF、JPG・PNG・WEBPの画像、Word・Excel・PowerPointのドキュメントに対応しています。各ファイルは、サムネイル、サイズ、ページ数とともに、一覧に表示されます。',
        },
        {
          titre: '一覧を並べ替える',
          texte:
            '既定の順序は「手動」です。各行の上下の矢印を使って、ファイルを好みの順序に並べます。「名前順」と「日付順」は、一覧全体を自動で並べ替えます。',
        },
        {
          titre: 'ファイルを追加する、または取り除く',
          texte:
            'ドロップ領域は、いつでも、さらにファイルを追加できる状態のままです。各行のごみ箱のアイコンで、結合を始める前に、そのファイルを取り除けます。',
        },
        {
          titre: '必要なら、ページ単位で調整する',
          texte:
            '「ページごと」の表示では、各ファイルの各ページが、サムネイルで表示されます。サムネイルをドラッグするか、矢印を使って、好きな場所に置けます。ほかのファイルのページの間にも置けます。円形の矢印で90度回転し、ごみ箱で最終的なドキュメントから除外し、除外したページをクリックすると元に戻ります。「+ 白紙ページ」ボタンで、空白のページを追加し、好きな場所に置けます。',
        },
        {
          titre: '「N件のドキュメントを結合」または「Nページを結合」をクリックする',
          texte:
            '「ファイルごと」の表示では、ボタンは2つ以上のファイルがあるときに表示され、その数がリアルタイムで示されます。「ページごと」の表示では、残すページ数が示されます。VellumPDFは、画像とOfficeドキュメントをPDFのページに変換し、そのあと、一覧の順序で、すべてのページを1つのドキュメントにつなげて、ダウンロードできるようにします。',
        },
      ],
      note:
        '「ファイルごと」の表示では、ボタンは2つ以上のファイルがあるときにだけ表示されます。「ページごと」の表示では、ページが1つ除外された、回転された、または移動された時点で、ファイルが1つでも足ります。つまり、このツールは、1つのドキュメントを整えるのにも使えます。',
    },
    uk: {
      titre: 'Як обʼєднати PDF, крок за кроком',
      intro:
        'Обʼєднання збирає кілька файлів (PDF, зображення чи документи Office) в один PDF, у порядку, який Ви обираєте. Усе обчислюється у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть Ваші файли',
          texte:
            'Перетягніть усі файли для обʼєднання в зону перетягування або натисніть, щоб їх вибрати: PDF, зображення JPG, PNG чи WEBP, документи Word, Excel чи PowerPoint. Кожен файл зʼявляється в списку з мініатюрою, розміром і кількістю сторінок.',
        },
        {
          titre: 'Упорядкуйте список',
          texte:
            'За замовчуванням сортування «Вручну»: скористайтеся стрілками вгору й вниз у кожному рядку, щоб розмістити файли в потрібному порядку. Опції «За назвою» і «За датою» автоматично сортують увесь список.',
        },
        {
          titre: 'Додайте або приберіть файл',
          texte:
            'Зона перетягування залишається активною, щоб будь-коли додати інші файли. Значок кошика в кожному рядку прибирає відповідний файл перед запуском обʼєднання.',
        },
        {
          titre: 'За потреби налаштуйте сторінка за сторінкою',
          texte:
            'Вибір «За сторінками» показує мініатюру для кожної сторінки кожного файлу. Перетягніть мініатюру або скористайтеся її стрілками, щоб розмістити її де завгодно, навіть між сторінками іншого файлу; кругова стрілка повертає її на чверть оберту, кошик прибирає її з підсумкового документа, а натискання на прибрану сторінку повертає її. Кнопка «+ Порожня сторінка» додає порожню сторінку, яку можна розмістити де завгодно.',
        },
        {
          titre: 'Натисніть «Обʼєднати N документів» або «Обʼєднати N сторінок»',
          texte:
            'У вигляді «За файлами» кнопка зʼявляється лише від двох файлів і показує їхню кількість у реальному часі; у вигляді «За сторінками» вона показує кількість збережених сторінок. VellumPDF конвертує зображення та документи Office у PDF-сторінки, а потім збирає всі сторінки в порядку списку в один документ для завантаження.',
        },
      ],
      note:
        'У вигляді «За файлами» кнопка обʼєднання зʼявляється лише від двох файлів. У вигляді «За сторінками» достатньо одного файлу, щойно одну з його сторінок прибрано, повернуто чи переміщено: тоді інструмент слугує й для впорядкування документа.',
    },
    ko: {
      titre: 'PDF를 병합하는 방법, 단계별 안내',
      intro:
        '병합은 PDF, 이미지, Office 문서 등 여러 파일을 선택한 순서대로 하나의 PDF로 합칩니다. 모든 계산은 사용자의 브라우저에서 이루어집니다.',
      steps: [
        {
          titre: '파일을 놓으세요',
          texte:
            '합치려는 모든 파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요: PDF, JPG, PNG, WEBP 이미지, Word, Excel, PowerPoint 문서가 가능합니다. 각 파일은 축소판, 용량, 페이지 수와 함께 목록에 표시됩니다.',
        },
        {
          titre: '목록의 순서를 정하세요',
          texte:
            '기본 순서는 「직접 정렬」입니다. 각 줄의 위/아래 화살표로 파일을 원하는 순서로 놓으세요. 「이름순」과 「날짜순」 옵션은 목록 전체를 자동으로 정렬합니다.',
        },
        {
          titre: '파일을 추가하거나 제거하세요',
          texte:
            '파일을 놓는 영역은 언제든지 파일을 더 추가할 수 있도록 계속 활성화되어 있습니다. 각 줄의 휴지통 아이콘은 병합을 시작하기 전에 해당 파일을 제거합니다.',
        },
        {
          titre: '필요하면 페이지 단위로 조정하세요',
          texte:
            '「페이지별」 보기는 각 파일의 각 페이지를 축소판으로 보여 줍니다. 축소판을 끌거나 화살표 버튼을 사용하여 다른 파일의 페이지 사이를 포함해 원하는 위치에 놓으세요. 둥근 화살표는 90도 회전하고, 휴지통은 최종 문서에서 제외하며, 제외된 페이지를 클릭하면 되돌립니다. 「+ 빈 페이지」 버튼은 원하는 곳에 놓을 빈 페이지를 추가합니다.',
        },
        {
          titre: '「문서 N개 병합」 또는 「N페이지 병합」을 클릭하세요',
          texte:
            '「파일별」 보기에서는 파일이 둘 이상일 때부터 버튼이 나타나며 파일 수가 실시간으로 표시됩니다. 「페이지별」 보기에서는 유지되는 페이지 수가 표시됩니다. VellumPDF는 이미지와 Office 문서를 PDF 페이지로 변환한 다음, 목록의 순서대로 모든 페이지를 내려받을 수 있는 문서 하나로 병합합니다.',
        },
      ],
      note:
        '「파일별」 보기에서는 파일이 둘 이상일 때부터 버튼이 나타납니다. 「페이지별」 보기에서는 페이지 하나를 제외하거나, 회전하거나, 옮긴 즉시 파일 하나만으로도 충분합니다. 그러면 이 도구는 문서 하나를 정리하는 용도로도 쓰입니다.',
    },
    ru: {
      titre: 'Как объединить PDF, шаг за шагом',
      intro:
        'Объединение собирает несколько файлов — PDF, изображения или документы Office — в один PDF в выбранном вами порядке. Всё вычисляется в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите ваши файлы',
          texte:
            'Перетащите все файлы для сборки в область загрузки или нажмите, чтобы выбрать их: PDF, изображения JPG, PNG или WEBP, документы Word, Excel или PowerPoint. Каждый файл появляется в списке с миниатюрой, размером и числом страниц.',
        },
        {
          titre: 'Упорядочьте список',
          texte:
            'По умолчанию сортировка «Вручную»: используйте стрелки вверх и вниз в каждой строке, чтобы расставить файлы в нужном порядке. Варианты «По имени» и «По дате» автоматически сортируют весь список.',
        },
        {
          titre: 'Добавьте или уберите файл',
          texte:
            'Область загрузки остаётся активной, чтобы в любой момент добавить другие файлы. Значок корзины в каждой строке убирает соответствующий файл до запуска объединения.',
        },
        {
          titre: 'При необходимости настройте постранично',
          texte:
            'Вариант «По страницам» показывает миниатюру каждой страницы каждого файла. Перетащите миниатюру или используйте её стрелки, чтобы поместить её куда угодно, даже между страницами другого файла; круговая стрелка поворачивает её на четверть оборота, корзина убирает её из итогового документа, а щелчок по убранной странице возвращает её. Кнопка «+ Пустая страница» добавляет пустую страницу, которую можно поместить куда угодно.',
        },
        {
          titre: 'Нажмите «Объединить N документов» или «Объединить N страниц»',
          texte:
            'В виде «По файлам» кнопка появляется только начиная с двух файлов и показывает их число в реальном времени; в виде «По страницам» она показывает число оставленных страниц. VellumPDF преобразует изображения и документы Office в страницы PDF, а затем собирает все страницы в порядке списка в один документ для скачивания.',
        },
      ],
      note:
        'В виде «По файлам» кнопка объединения появляется только начиная с двух файлов. В виде «По страницам» достаточно одного файла, как только одна из его страниц убрана, повёрнута или перемещена: тогда инструмент служит и для наведения порядка в документе.',
    },
    zh: {
      titre: '如何合并 PDF，一步一步来',
      intro:
        '合并会把多个文件——PDF、图片或 Office 文档——按您选择的顺序，组装成一个 PDF。一切都在您的浏览器中计算。',
      steps: [
        {
          titre: '放入您的文件',
          texte:
            '把所有要合并的文件拖入放置区，或点击浏览：PDF、JPG、PNG 或 WEBP 图片、Word、Excel 或 PowerPoint 文档。每个文件都会出现在一个列表中，附有缩略图、大小和页数。',
        },
        {
          titre: '调整列表的顺序',
          texte:
            '默认的排序是“手动”：使用每一行的上移和下移箭头，把文件放到想要的顺序。“按名称”和“按日期”选项会自动对整个列表排序。',
        },
        {
          titre: '添加或移除文件',
          texte:
            '放置区始终有效，随时可以添加更多文件。每一行的垃圾桶图标，会在开始合并之前，移除对应的文件。',
        },
        {
          titre: '如有需要，逐页调整',
          texte:
            '选择“按页面”，会为每个文件的每一页显示一张缩略图。拖动缩略图，或使用它的箭头，把它放到您想要的位置，甚至可以放在另一个文件的页面之间；圆形箭头会把它旋转四分之一圈，垃圾桶会把它从最终文档中移除，点击一个已移除的页面，又会把它放回来。“+ 空白页”按钮会添加一张空白页，可以放在您想要的位置。',
        },
        {
          titre: '点击“合并 N 个文档”或“合并 N 页”',
          texte:
            '在“按文件”视图中，按钮只在有两个以上的文件时才会出现，并实时显示文件数量；在“按页面”视图中，它显示保留的页数。VellumPDF 会把图片和 Office 文档转换为 PDF 页面，然后按列表的顺序，把所有页面组装成一个可以下载的文档。',
        },
      ],
      note:
        '在“按文件”视图中，合并按钮只在有两个以上的文件时才会显示。在“按页面”视图中，只要其中一个文件的某一页被移除、旋转或移动，一个文件就够了：这时，这个工具也可以用来把一个文档重新整理好。',
    },
    pl: {
      titre: 'Jak połączyć pliki PDF, krok po kroku',
      intro:
        'Łączenie zespala kilka plików — PDF, obrazy lub dokumenty Office — w jeden plik PDF, w wybranej przez Ciebie kolejności. Wszystko jest obliczane w Twojej własnej przeglądarce.',
      steps: [
        {
          titre: 'Upuść swoje pliki',
          texte:
            'Przeciągnij wszystkie pliki, które chcesz połączyć, do strefy upuszczania, albo kliknij, aby je wyszukać: PDF, obrazy JPG, PNG lub WEBP, dokumenty Word, Excel lub PowerPoint. Każdy plik pojawia się na liście, z miniaturą, rozmiarem i liczbą stron.',
        },
        {
          titre: 'Uporządkuj listę',
          texte:
            'Domyślnie kolejność to „Ręcznie”: użyj strzałek w górę i w dół każdego wiersza, aby ustawić pliki w wybranej kolejności. Opcje „Według nazwy” i „Według daty” automatycznie sortują całą listę.',
        },
        {
          titre: 'Dodaj lub usuń plik',
          texte:
            'Strefa upuszczania pozostaje aktywna, aby w każdej chwili dodać kolejne pliki. Ikona kosza w każdym wierszu usuwa odpowiedni plik przed rozpoczęciem łączenia.',
        },
        {
          titre: 'W razie potrzeby dostosuj strona po stronie',
          texte:
            'Widok „Według strony” pokazuje miniaturę każdej strony każdego pliku. Przeciągnij miniaturę albo użyj jej strzałek, aby umieścić ją tam, gdzie chcesz, nawet między stronami innego pliku; okrągła strzałka obraca ją o ćwierć obrotu, kosz usuwa ją z dokumentu końcowego, a kliknięcie usuniętej strony ją przywraca. Blok „+ Pusta strona” dodaje pustą stronę w wybranym miejscu.',
        },
        {
          titre: 'Kliknij „Połącz N dokumentów” albo „Połącz N stron”',
          texte:
            'W widoku „Według pliku” przycisk pojawia się dopiero od dwóch plików i pokazuje ich liczbę na bieżąco; w widoku „Według strony” pokazuje liczbę zachowanych stron. VellumPDF konwertuje obrazy i dokumenty Office na strony PDF, a następnie łączy wszystkie strony, w kolejności listy, w jeden dokument do pobrania.',
        },
      ],
      note:
        'W widoku „Według pliku” przycisk pojawia się dopiero od dwóch plików. W widoku „Według strony” wystarczy jeden plik, gdy tylko jedna z jego stron została usunięta, obrócona lub przeniesiona: narzędzie służy więc także do uporządkowania pojedynczego dokumentu.',
    },
    tr: {
      titre: 'PDF’ler nasıl birleştirilir, adım adım',
      intro:
        'Birleştir, birden çok dosyayı — PDF, görsel veya Office belgesi — seçtiğiniz sırayla tek bir PDF’de bir araya getirir. Her şey tarayıcınızda hesaplanır.',
      steps: [
        {
          titre: 'Dosyalarınızı bırakın',
          texte:
            'Birleştirmek istediğiniz tüm dosyaları bırakma alanına sürükleyin veya göz atmak için tıklayın: PDF’ler, JPG, PNG veya WEBP görselleri, Word, Excel veya PowerPoint belgeleri. Her dosya bir listede, küçük resmi, boyutu ve sayfa sayısıyla birlikte görünür.',
        },
        {
          titre: 'Listeyi sıralayın',
          texte:
            'Varsayılan sıralama «Elle»dir: dosyaları istediğiniz sıraya koymak için her satırın yukarı ve aşağı oklarını kullanın. «Ada göre» ve «Tarihe göre» seçenekleri tüm listeyi otomatik olarak sıralar.',
        },
        {
          titre: 'Bir dosya ekleyin veya çıkarın',
          texte:
            'Bırakma alanı, dilediğiniz zaman başka dosyalar eklemek için etkin kalır. Her satırdaki çöp kutusu simgesi, birleştirmeyi başlatmadan önce ilgili dosyayı çıkarır.',
        },
        {
          titre: 'Gerekirse sayfa sayfa ayarlayın',
          texte:
            '«Sayfaya göre» seçeneği her dosyanın her sayfası için bir küçük resim gösterir. Bir küçük resmi sürükleyin veya oklarını kullanarak istediğiniz yere, hatta başka bir dosyanın sayfaları arasına yerleştirin; dairesel ok onu çeyrek tur döndürür, çöp kutusu onu son belgeden çıkarır ve çıkarılmış bir sayfaya tıklamak onu geri koyar. «+ Boş sayfa» düğmesi, istediğiniz yere yerleştirilecek boş bir sayfa ekler.',
        },
        {
          titre: '«N Belgeyi Birleştir» veya «N Sayfayı Birleştir» düğmesine tıklayın',
          texte:
            '«Dosyaya göre» görünümünde düğme yalnızca iki dosyadan itibaren belirir ve sayılarını gerçek zamanlı gösterir; «Sayfaya göre» görünümünde ise korunan sayfa sayısını gösterir. VellumPDF, görselleri ve Office belgelerini PDF sayfalarına dönüştürür, ardından tüm sayfaları listedeki sırayla indirilebilir tek bir belgede birleştirir.',
        },
      ],
      note:
        '«Dosyaya göre» görünümünde birleştirme düğmesi yalnızca iki dosyadan itibaren görünür. «Sayfaya göre» görünümünde ise, sayfalarından biri çıkarılmış, döndürülmüş veya taşınmış olduğunda tek bir dosya yeterlidir: araç bu durumda bir belgeyi düzene sokmaya da yarar.',
    },
    id: {
      titre: 'Cara menggabungkan PDF, langkah demi langkah',
      intro:
        'Menggabungkan menyatukan beberapa berkas — PDF, gambar, atau dokumen Office — menjadi satu PDF, dalam urutan yang Anda pilih. Semuanya dihitung di peramban Anda.',
      steps: [
        {
          titre: 'Unggah berkas Anda',
          texte:
            'Seret semua berkas yang ingin digabungkan ke area unggah, atau klik untuk menelusurinya: PDF, gambar JPG, PNG, atau WEBP, dokumen Word, Excel, atau PowerPoint. Setiap berkas muncul dalam daftar, dengan miniatur, ukuran, dan jumlah halamannya.',
        },
        {
          titre: 'Susun daftar',
          texte:
            'Secara baku, urutannya «Manual»: gunakan panah naik dan turun pada setiap baris untuk menempatkan berkas sesuai urutan yang diinginkan. Opsi «Berdasarkan nama» dan «Berdasarkan tanggal» mengurutkan seluruh daftar secara otomatis.',
        },
        {
          titre: 'Tambah atau hapus berkas',
          texte:
            'Area unggah tetap aktif untuk menambahkan berkas lain kapan saja. Ikon tempat sampah pada setiap baris menghapus berkas yang bersangkutan sebelum penggabungan dimulai.',
        },
        {
          titre: 'Atur per halaman jika perlu',
          texte:
            'Pilihan «Per halaman» menampilkan miniatur untuk setiap halaman dari setiap berkas. Seret miniatur, atau gunakan panahnya, untuk menempatkannya di mana pun Anda inginkan, bahkan di antara halaman dari berkas lain; panah melingkar memutarnya seperempat putaran, tempat sampah menghapusnya dari dokumen akhir, dan klik pada halaman yang dihapus mengembalikannya. Tombol «+ Halaman kosong» menambahkan halaman kosong, yang dapat ditempatkan di mana saja.',
        },
        {
          titre: 'Klik «Gabungkan N dokumen» atau «Gabungkan N halaman»',
          texte:
            'Pada tampilan «Per berkas», tombol hanya muncul mulai dari dua berkas dan menampilkan jumlahnya secara langsung; pada tampilan «Per halaman», tombol menampilkan jumlah halaman yang dipertahankan. VellumPDF mengonversi gambar dan dokumen Office menjadi halaman PDF, lalu menggabungkan semua halaman, sesuai urutan daftar, menjadi satu dokumen yang siap diunduh.',
        },
      ],
      note:
        'Pada tampilan «Per berkas», tombol penggabungan hanya muncul mulai dari dua berkas. Pada tampilan «Per halaman», satu berkas saja sudah cukup begitu salah satu halamannya dihapus, diputar, atau dipindahkan: alat ini juga berguna untuk menyusun ulang sebuah dokumen.',
    },
    nl: {
      titre: 'Hoe u PDF-bestanden samenvoegt, stap voor stap',
      intro:
        'Samenvoegen combineert meerdere bestanden — PDF, afbeeldingen of Office-documenten — tot één enkele PDF, in de volgorde die u kiest. Alles wordt berekend in uw eigen browser.',
      steps: [
        {
          titre: 'Sleep uw bestanden hierheen',
          texte:
            'Sleep alle bestanden die u wilt combineren naar het invoervak, of klik om ze te doorzoeken: PDF, JPG-, PNG- of WEBP-afbeeldingen, Word-, Excel- of PowerPoint-documenten. Elk bestand verschijnt in een lijst, met een miniatuur, de grootte en het aantal pagina’s.',
        },
        {
          titre: 'Orden de lijst',
          texte:
            'Standaard is de volgorde «Handmatig»: gebruik de pijlen omhoog en omlaag van elke regel om de bestanden in de gewenste volgorde te zetten. De opties «Op naam» en «Op datum» ordenen de hele lijst automatisch.',
        },
        {
          titre: 'Voeg een bestand toe of verwijder er een',
          texte:
            'Het invoervak blijft actief om op elk moment extra bestanden toe te voegen. Het prullenbakicoon van elke regel verwijdert het betreffende bestand voordat de samenvoeging start.',
        },
        {
          titre: 'Pas indien nodig pagina voor pagina aan',
          texte:
            'De weergave «Per pagina» toont een miniatuur van elke pagina van elk bestand. Sleep een miniatuur, of gebruik de bijbehorende pijlen, om ze te plaatsen waar u wilt, zelfs tussen de pagina’s van een ander bestand; de ronde pijl draait de pagina een kwartslag, de prullenbak verwijdert ze uit het einddocument, en een klik op een verwijderde pagina zet ze terug. De knop «+ Lege pagina» voegt een lege pagina toe waar u wilt.',
        },
        {
          titre: 'Klik op «N documenten samenvoegen» of «N pagina’s samenvoegen»',
          texte:
            'In de weergave «Per bestand» verschijnt de knop pas vanaf twee bestanden en toont hij hun aantal in real time; in de weergave «Per pagina» toont hij het aantal behouden pagina’s. VellumPDF zet de afbeeldingen en Office-documenten om in PDF-pagina’s en voegt daarna alle pagina’s, in de volgorde van de lijst, samen tot één document om te downloaden.',
        },
      ],
      note:
        'In de weergave «Per bestand» verschijnt de knop pas vanaf twee bestanden. In de weergave «Per pagina» volstaat één enkel bestand zodra een van de pagina’s ervan is verwijderd, gedraaid of verplaatst: de tool dient dan ook om een enkel document te herschikken.',
    },
    vi: {
      titre: 'Cách gộp PDF, từng bước một',
      intro:
        'Gộp sẽ ghép nhiều tệp — PDF, hình ảnh hoặc tài liệu Office — thành một PDF duy nhất, theo thứ tự bạn chọn. Mọi tính toán đều diễn ra ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Thả các tệp của bạn vào',
          texte:
            'Kéo tất cả các tệp cần ghép vào khu vực thả, hoặc nhấp để duyệt: PDF, hình ảnh JPG, PNG hoặc WEBP, tài liệu Word, Excel hoặc PowerPoint. Mỗi tệp hiện trong một danh sách, kèm hình thu nhỏ, dung lượng và số trang.',
        },
        {
          titre: 'Sắp xếp danh sách',
          texte:
            'Mặc định, kiểu sắp xếp là «Thủ công»: dùng các mũi tên lên xuống của từng dòng để đặt các tệp theo thứ tự mong muốn. Các tùy chọn «Theo tên» và «Theo ngày» tự động sắp xếp toàn bộ danh sách.',
        },
        {
          titre: 'Thêm hoặc bỏ một tệp',
          texte:
            'Khu vực thả vẫn hoạt động để thêm tệp bất cứ lúc nào. Biểu tượng thùng rác ở mỗi dòng loại bỏ tệp tương ứng trước khi bắt đầu gộp.',
        },
        {
          titre: 'Chỉnh từng trang nếu cần',
          texte:
            'Lựa chọn «Theo trang» hiển thị một hình thu nhỏ cho mỗi trang của mỗi tệp. Kéo một hình thu nhỏ, hoặc dùng các mũi tên của nó, để đặt vào vị trí mong muốn, kể cả xen giữa các trang của một tệp khác; mũi tên tròn xoay nó một phần tư vòng, thùng rác loại nó khỏi tài liệu cuối cùng, và nhấp vào một trang đã loại bỏ sẽ đưa nó trở lại. Nút «+ Trang trắng» thêm một trang trống, để đặt ở vị trí tùy ý.',
        },
        {
          titre: 'Nhấp «Gộp N tài liệu» hoặc «Gộp N trang»',
          texte:
            'Ở chế độ xem «Theo tệp», nút chỉ xuất hiện từ hai tệp trở lên và hiển thị số lượng theo thời gian thực; ở chế độ xem «Theo trang», nút hiển thị số trang được giữ lại. VellumPDF chuyển hình ảnh và tài liệu Office thành các trang PDF, rồi ghép tất cả các trang, theo thứ tự trong danh sách, thành một tài liệu duy nhất để tải xuống.',
        },
      ],
      note:
        'Ở chế độ xem «Theo tệp», nút gộp chỉ xuất hiện từ hai tệp trở lên. Ở chế độ xem «Theo trang», chỉ cần một tệp là đủ, ngay khi một trang của nó đã bị loại bỏ, xoay hoặc di chuyển: khi đó công cụ cũng dùng để sắp xếp lại một tài liệu.',
    },
  },

  diviser: {
    fr: {
      titre: 'Comment diviser un PDF, étape par étape',
      intro:
        'Diviser transforme un PDF en plusieurs documents distincts : par plages de pages, une page à la fois, par paquets de N pages ou en séparant pages impaires et paires. Le calcul reste sur votre appareil.',
      steps: [
        {
          titre: 'Déposez le PDF à diviser',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Le nombre de pages et la taille du fichier s’affichent aussitôt.',
        },
        {
          titre: 'Choisissez le mode de division',
          texte:
            '« Par plages » sépare le document selon les groupes que vous saisissez ; « Une page par PDF » crée un fichier par page ; « Toutes les N pages » découpe en paquets réguliers ; « Pages impaires / paires » produit deux fichiers.',
        },
        {
          titre: 'Saisissez les plages, si ce mode est choisi',
          texte:
            'Séparez chaque futur document par une virgule, par exemple « 1-3, 4-6, 7 ». Un message indique en direct combien de documents seront créés. Vous pouvez aussi cliquer sur les ciseaux d’une vignette pour couper le document après cette page : le champ se remplit tout seul. En mode « Toutes les N pages », indiquez plutôt le « Nombre de pages par document ».',
        },
        {
          titre: 'Cliquez sur « Diviser le PDF »',
          texte:
            'Un seul groupe télécharge directement un PDF ; deux groupes ou plus sont livrés dans une archive ZIP, un fichier par groupe.',
        },
      ],
      note:
        'Dans l’archive ZIP, les fichiers sont nommés « partie-1.pdf », « partie-2.pdf », etc., dans l’ordre des groupes saisis — pas d’après les numéros de page d’origine.',
    },
    de: {
      titre: 'PDF teilen: Schritt für Schritt',
      intro:
        'Teilen macht aus einem PDF mehrere eigenständige Dokumente: nach Seitenbereichen, Seite für Seite, in Paketen zu N Seiten oder getrennt nach ungeraden und geraden Seiten. Die Berechnung bleibt auf Ihrem Gerät.',
      steps: [
        {
          titre: 'Legen Sie das zu teilende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Seitenzahl und Dateigrösse erscheinen sofort.',
        },
        {
          titre: 'Wählen Sie den Modus der Teilung',
          texte:
            '«Nach Seitenbereichen» trennt das Dokument nach den von Ihnen erfassten Gruppen; «Eine Seite pro PDF» erzeugt eine Datei pro Seite; «Alle N Seiten» teilt in gleich grosse Pakete; «Ungerade / gerade Seiten» erzeugt zwei Dateien.',
        },
        {
          titre: 'Geben Sie die Bereiche ein, falls dieser Modus gewählt ist',
          texte:
            'Trennen Sie jedes künftige Dokument mit einem Komma, zum Beispiel «1-3, 4-6, 7». Eine Meldung zeigt laufend an, wie viele Dokumente entstehen werden. Sie können auch auf die Schere eines Vorschaubilds klicken, um das Dokument nach dieser Seite zu trennen: Das Feld füllt sich von selbst. Im Modus «Alle N Seiten» geben Sie stattdessen die «Anzahl Seiten pro Dokument» an.',
        },
        {
          titre: 'Klicken Sie auf «PDF teilen»',
          texte:
            'Eine einzelne Gruppe lädt direkt ein PDF herunter; zwei oder mehr Gruppen werden in einem ZIP-Archiv geliefert, eine Datei pro Gruppe.',
        },
      ],
      note:
        'Im ZIP-Archiv werden die Dateien «partie-1.pdf», «partie-2.pdf» usw. benannt, in der Reihenfolge der eingegebenen Gruppen — nicht nach den ursprünglichen Seitenzahlen.',
    },
    it: {
      titre: 'Come dividere un PDF, passo dopo passo',
      intro:
        'Dividere trasforma un PDF in più documenti distinti: per intervalli di pagine, una pagina alla volta, a blocchi di N pagine o separando pagine dispari e pari. Il calcolo resta sul Suo dispositivo.',
      steps: [
        {
          titre: 'Depositi il PDF da dividere',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Il numero di pagine e la dimensione del file appaiono subito.',
        },
        {
          titre: 'Scelga la modalità di divisione',
          texte:
            '«Per intervalli» separa il documento secondo i gruppi che inserisce; «Una pagina per PDF» crea un file per pagina; «Ogni N pagine» divide in blocchi regolari; «Pagine dispari / pari» produce due file.',
        },
        {
          titre: 'Inserisca gli intervalli, se questa modalità è scelta',
          texte:
            'Separi ogni futuro documento con una virgola, per esempio «1-3, 4-6, 7». Un messaggio indica in tempo reale quanti documenti saranno creati. Può anche cliccare sulle forbici di una miniatura per dividere il documento dopo quella pagina: il campo si compila da solo. In modalità «Ogni N pagine», indichi invece il «Numero di pagine per documento».',
        },
        {
          titre: 'Clicchi su «Dividi il PDF»',
          texte:
            'Un solo gruppo scarica direttamente un PDF; due o più gruppi vengono consegnati in un archivio ZIP, un file per gruppo.',
        },
      ],
      note:
        'Nell’archivio ZIP i file sono denominati «partie-1.pdf», «partie-2.pdf» e così via, nell’ordine dei gruppi inseriti — non secondo i numeri di pagina originali.',
    },
    en: {
      titre: 'How to split a PDF, step by step',
      intro:
        'Split turns one PDF into several separate documents: by page ranges, one page at a time, in batches of N pages or by separating odd and even pages. The work stays on your device.',
      steps: [
        {
          titre: 'Drop in the PDF to split',
          texte:
            'Drag the file onto the drop area, or click to browse for it. The page count and file size appear right away.',
        },
        {
          titre: 'Choose the split mode',
          texte:
            '“By page ranges” splits the document into the groups you type; “One page per PDF” creates one file per page; “Every N pages” cuts regular batches; “Odd / even pages” produces two files.',
        },
        {
          titre: 'Enter the ranges, if that mode is chosen',
          texte:
            'Separate each future document with a comma, e.g. “1-3, 4-6, 7”. A message updates live to show how many documents will be created. You can also click a thumbnail’s scissors to split the document after that page: the field fills itself in. In “Every N pages” mode, enter the “Number of pages per document” instead.',
        },
        {
          titre: 'Click “Split PDF”',
          texte:
            'A single group downloads one PDF directly; two or more groups are delivered in a ZIP archive, one file per group.',
        },
      ],
      note:
        'Inside the ZIP archive, files are named “partie-1.pdf”, “partie-2.pdf”, and so on, in the order of the groups you typed — not after the original page numbers.',
    },
    es: {
      titre: 'Cómo dividir un PDF, paso a paso',
      intro:
        'Dividir convierte un PDF en varios documentos distintos: por intervalos de páginas, una página cada vez, en bloques de N páginas o separando páginas impares y pares. El cálculo se queda en su dispositivo.',
      steps: [
        {
          titre: 'Suelte el PDF que quiere dividir',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. El número de páginas y el tamaño del archivo se muestran de inmediato.',
        },
        {
          titre: 'Elija el modo de división',
          texte:
            '«Por intervalos» separa el documento según los grupos que escriba; «Una página por PDF» crea un archivo por página; «Cada N páginas» corta en bloques regulares; «Páginas impares / pares» genera dos archivos.',
        },
        {
          titre: 'Escriba los intervalos, si elige ese modo',
          texte:
            'Separe cada futuro documento con una coma, por ejemplo «1-3, 4-6, 7». Un mensaje indica en tiempo real cuántos documentos se crearán. También puede hacer clic en las tijeras de una miniatura para dividir el documento después de esa página: el campo se rellena solo. En el modo «Cada N páginas», indique en su lugar el «Número de páginas por documento».',
        },
        {
          titre: 'Haga clic en «Dividir el PDF»',
          texte:
            'Un solo grupo descarga directamente un PDF; dos grupos o más se entregan en un archivo ZIP, un archivo por grupo.',
        },
      ],
      note:
        'En el archivo ZIP, los archivos se llaman «partie-1.pdf», «partie-2.pdf», etc., en el orden de los grupos escritos — no según los números de página originales.',
    },
    pt: {
      titre: 'Como dividir um PDF, passo a passo',
      intro:
        'Dividir transforma um PDF em vários documentos distintos: por intervalos de páginas, uma página por vez, em blocos de N páginas ou separando páginas ímpares e pares. O cálculo fica no seu dispositivo.',
      steps: [
        {
          titre: 'Solte o PDF que quer dividir',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O número de páginas e o tamanho do arquivo aparecem na hora.',
        },
        {
          titre: 'Escolha o modo de divisão',
          texte:
            '«Por intervalos» separa o documento conforme os grupos que você digitar; «Uma página por PDF» cria um arquivo por página; «A cada N páginas» corta em blocos regulares; «Páginas ímpares / pares» gera dois arquivos.',
        },
        {
          titre: 'Digite os intervalos, se escolher esse modo',
          texte:
            'Separe cada futuro documento com uma vírgula, por exemplo «1-3, 4-6, 7». Uma mensagem indica em tempo real quantos documentos serão criados. Também pode clicar na tesoura de uma miniatura para dividir o documento depois dessa página: o campo preenche-se sozinho. No modo «A cada N páginas», informe em vez disso o «Número de páginas por documento».',
        },
        {
          titre: 'Clique em «Dividir o PDF»',
          texte:
            'Um único grupo baixa diretamente um PDF; dois grupos ou mais são entregues em um arquivo ZIP, um arquivo por grupo.',
        },
      ],
      note:
        'No arquivo ZIP, os arquivos se chamam «partie-1.pdf», «partie-2.pdf» etc., na ordem dos grupos digitados — não segundo os números de página originais.',
    },
    hi: {
      titre: 'PDF विभाजित कैसे करें, चरण-दर-चरण',
      intro:
        'विभाजन एक PDF को कई अलग दस्तावेज़ों में बदलता है: पृष्ठ-सीमाओं से, एक बार में एक पृष्ठ, N पृष्ठों के समूहों में, या विषम और सम पृष्ठ अलग करके। गणना आपके डिवाइस पर ही रहती है।',
      steps: [
        {
          titre: 'विभाजित करने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। पृष्ठों की संख्या और फ़ाइल का आकार तुरंत दिखाई देते हैं।',
        },
        {
          titre: 'विभाजन का तरीका चुनें',
          texte:
            '“पृष्ठ-सीमाओं से” दस्तावेज़ को आपके लिखे समूहों के अनुसार अलग करता है; “हर पृष्ठ की एक PDF” हर पृष्ठ की एक फ़ाइल बनाता है; “हर N पृष्ठ पर” नियमित समूहों में काटता है; “विषम / सम पृष्ठ” दो फ़ाइलें बनाता है।',
        },
        {
          titre: 'अगर यह तरीका चुना है तो सीमाएँ लिखें',
          texte:
            'हर भावी दस्तावेज़ को अल्पविराम से अलग करें, जैसे “1-3, 4-6, 7”। एक संदेश सीधे बताता है कि कितने दस्तावेज़ बनेंगे। आप किसी थंबनेल की कैंची पर क्लिक करके दस्तावेज़ को उस पृष्ठ के बाद भी काट सकते हैं: फ़ील्ड अपने आप भर जाता है। “हर N पृष्ठ पर” मोड में, इसके बजाय “प्रति दस्तावेज़ पृष्ठों की संख्या” बताएँ।',
        },
        {
          titre: '“PDF विभाजित करें” पर क्लिक करें',
          texte:
            'सिर्फ़ एक समूह हो तो एक PDF सीधे डाउनलोड होती है; दो या ज़्यादा समूह एक ZIP आर्काइव में दिए जाते हैं, हर समूह की एक फ़ाइल।',
        },
      ],
      note:
        'ZIP आर्काइव में फ़ाइलों के नाम “partie-1.pdf”, “partie-2.pdf” आदि होते हैं, आपके लिखे समूहों के क्रम में — मूल पृष्ठ संख्याओं के अनुसार नहीं।',
    },
    ar: {
      titre: 'كيف تقسّم ملف PDF، خطوة بخطوة',
      intro:
        'يحوّل التقسيم ملف PDF إلى عدة مستندات منفصلة: بحسب نطاقات الصفحات، أو صفحة واحدة في كل مرة، أو بحزم من N صفحة، أو بفصل الصفحات الفردية عن الزوجية. ويبقى الحساب على جهازك.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تقسيمه',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يظهر عدد الصفحات وحجم الملف فورًا.',
        },
        {
          titre: 'اختر وضع التقسيم',
          texte:
            'يفصل «حسب النطاقات» المستند بحسب المجموعات التي تدخلها؛ وينشئ «ملف PDF لكل صفحة» ملفًا لكل صفحة؛ ويقطّع «كل N صفحة» إلى حزم منتظمة؛ وينتج «الصفحات الفردية / الزوجية» ملفين.',
        },
        {
          titre: 'أدخل النطاقات، إذا اخترت هذا الوضع',
          texte:
            'افصل بين كل مستند مستقبلي بفاصلة، مثل «1-3, 4-6, 7». وتبيّن رسالة مباشرة عدد المستندات التي ستُنشأ. ويمكنك أيضًا النقر على المقص في صورة مصغّرة لقص المستند بعد هذه الصفحة: فيمتلئ الحقل من تلقاء نفسه. وفي وضع «كل N صفحة»، أدخل بدلًا من ذلك «عدد الصفحات في كل مستند».',
        },
        {
          titre: 'انقر على «تقسيم ملف PDF»',
          texte:
            'تؤدي مجموعة واحدة إلى تنزيل ملف PDF مباشرة؛ أما مجموعتان أو أكثر فتُسلَّم في أرشيف ZIP، بملف لكل مجموعة.',
        },
      ],
      note:
        'داخل أرشيف ZIP، تُسمّى الملفات «partie-1.pdf» و«partie-2.pdf» وهكذا، بترتيب المجموعات المُدخَلة — لا بحسب أرقام الصفحات الأصلية.',
    },
    th: {
      titre: 'วิธีแยก PDF ทีละขั้นตอน',
      intro:
        'การแยกเปลี่ยน PDF เป็นหลายเอกสารที่แยกจากกัน ตามช่วงหน้า ทีละหน้า เป็นชุด N หน้า หรือแยกหน้าคี่และหน้าคู่ การคำนวณยังอยู่บนอุปกรณ์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการแยก',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก จำนวนหน้าและขนาดไฟล์จะแสดงทันที',
        },
        {
          titre: 'เลือกโหมดการแยก',
          texte:
            '“ตามช่วงหน้า” แยกเอกสารตามกลุ่มที่คุณป้อน “หนึ่งหน้าต่อหนึ่ง PDF” สร้างหนึ่งไฟล์ต่อหน้า “ทุก N หน้า” แบ่งเป็นชุดสม่ำเสมอ “หน้าคี่ / หน้าคู่” ให้สองไฟล์',
        },
        {
          titre: 'ป้อนช่วงหน้า หากเลือกโหมดนี้',
          texte:
            'คั่นแต่ละเอกสารที่จะได้ด้วยเครื่องหมายจุลภาค เช่น “1-3, 4-6, 7” ข้อความจะบอกแบบสดว่าจะสร้างกี่เอกสาร คุณยังคลิกที่กรรไกรบนภาพขนาดย่อเพื่อตัดเอกสารหลังหน้านั้นได้ ช่องจะกรอกเอง ในโหมด “ทุก N หน้า” ให้ระบุ “จำนวนหน้าต่อเอกสาร” แทน',
        },
        {
          titre: 'คลิก “แยก PDF”',
          texte:
            'หากมีเพียงหนึ่งกลุ่ม จะดาวน์โหลด PDF โดยตรง หากมีสองกลุ่มขึ้นไป จะส่งมอบเป็นไฟล์ ZIP หนึ่งไฟล์ต่อกลุ่ม',
        },
      ],
      note:
        'ในไฟล์ ZIP ไฟล์ถูกตั้งชื่อว่า “partie-1.pdf”, “partie-2.pdf” และต่อไปตามลำดับของกลุ่มที่ป้อน ไม่ได้ตั้งตามเลขหน้าเดิม',
    },
    ja: {
      titre: 'PDFを分割する手順',
      intro:
        '分割は、1つのPDFを、複数の別々のドキュメントにします。ページ範囲ごと、1ページずつ、Nページのまとまりごと、または奇数と偶数のページに分けます。計算は、お使いのデバイス上で行われます。',
      steps: [
        {
          titre: '分割したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。ページ数とファイルサイズが、すぐに表示されます。',
        },
        {
          titre: '分割のモードを選ぶ',
          texte:
            '「範囲を指定」は、入力したグループに従ってドキュメントを分けます。「1ページにつき1つのPDF」は、ページごとに1つのファイルを作ります。「Nページごと」は、一定のまとまりで切ります。「奇数 / 偶数ページ」は、2つのファイルを作ります。',
        },
        {
          titre: 'そのモードを選んだ場合は、範囲を入力する',
          texte:
            '将来のドキュメントごとに、カンマで区切ります。たとえば「1-3, 4-6, 7」です。メッセージが、作成されるドキュメントの数を、リアルタイムで示します。サムネイルのはさみをクリックして、そのページのあとでドキュメントを分割することもできます。欄は自動で埋まります。「Nページごと」のモードでは、代わりに「1つのドキュメントあたりのページ数」を入力します。',
        },
        {
          titre: '「PDFを分割」をクリックする',
          texte:
            'グループが1つなら、PDFがそのままダウンロードされます。2つ以上なら、ZIPファイルで届き、グループごとに1つのファイルが入っています。',
        },
      ],
      note:
        'ZIPファイルの中のファイルは、「partie-1.pdf」「partie-2.pdf」などの名前になり、元のページ番号ではなく、入力したグループの順序に従います。',
    },
    uk: {
      titre: 'Як розділити PDF, крок за кроком',
      intro:
        'Розділення перетворює PDF на кілька окремих документів: за діапазонами сторінок, по одній сторінці, пакетами по N сторінок чи відокремлюючи непарні й парні сторінки. Обчислення залишається на Вашому пристрої.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба розділити',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Кількість сторінок і розмір файлу зʼявляються одразу.',
        },
        {
          titre: 'Оберіть режим розділення',
          texte:
            '«За діапазонами» розділяє документ за групами, які Ви вводите; «Одна сторінка на PDF» створює файл на кожну сторінку; «Кожні N сторінок» розрізає на регулярні пакети; «Непарні / парні сторінки» дає два файли.',
        },
        {
          titre: 'Введіть діапазони, якщо обрано цей режим',
          texte:
            'Відокремлюйте кожен майбутній документ комою, наприклад «1-3, 4-6, 7». Повідомлення в реальному часі показує, скільки документів буде створено. Ви також можете натиснути на ножиці мініатюри, щоб розрізати документ після цієї сторінки: поле заповниться саме. У режимі «Кожні N сторінок» вкажіть натомість «Кількість сторінок на документ».',
        },
        {
          titre: 'Натисніть «Розділити PDF»',
          texte:
            'Одна група завантажує PDF безпосередньо; дві чи більше груп надаються в архіві ZIP, по одному файлу на групу.',
        },
      ],
      note:
        'В архіві ZIP файли мають назви «partie-1.pdf», «partie-2.pdf» тощо, у порядку введених груп, а не за початковими номерами сторінок.',
    },
    ko: {
      titre: 'PDF를 분할하는 방법, 단계별 안내',
      intro:
        '분할은 PDF 하나를 여러 개의 개별 문서로 만듭니다. 페이지 범위별, 한 페이지씩, N페이지 묶음별, 또는 홀수와 짝수 페이지 분리 방식이 있습니다. 계산은 사용자의 기기에서 이루어집니다.',
      steps: [
        {
          titre: '나눌 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 페이지 수와 파일 크기가 바로 표시됩니다.',
        },
        {
          titre: '분할 방식을 선택하세요',
          texte:
            '「범위별」은 입력한 그룹대로 문서를 나누고, 「페이지마다 PDF 하나」는 페이지마다 파일을 하나씩 만들고, 「N페이지마다」는 일정한 묶음으로 자르며, 「홀수 / 짝수 페이지」는 파일 두 개를 만듭니다.',
        },
        {
          titre: '범위별 방식을 선택했다면 범위를 입력하세요',
          texte:
            '앞으로 만들어질 문서마다 쉼표로 구분하세요. 예: 「1-3, 4-6, 7」. 메시지가 만들어질 문서의 수를 실시간으로 알려 줍니다. 축소판의 가위를 클릭하여 그 페이지 뒤에서 문서를 나눌 수도 있으며, 이때 입력란이 저절로 채워집니다. 「N페이지마다」 방식에서는 대신 「문서당 페이지 수」를 입력하세요.',
        },
        {
          titre: '「PDF 분할」을 클릭하세요',
          texte:
            '그룹이 하나면 PDF가 바로 내려받아지고, 그룹이 둘 이상이면 그룹마다 파일 하나씩 ZIP 파일로 제공됩니다.',
        },
      ],
      note:
        'ZIP 파일 안의 파일 이름은 「partie-1.pdf」, 「partie-2.pdf」 등으로, 원래 페이지 번호가 아니라 입력한 그룹의 순서를 따릅니다.',
    },
    ru: {
      titre: 'Как разделить PDF, шаг за шагом',
      intro:
        'Разделение превращает один PDF в несколько отдельных документов: по диапазонам страниц, по одной странице, группами по N страниц или с разделением нечётных и чётных страниц. Вычисления остаются на вашем устройстве.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно разделить',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Число страниц и размер файла сразу отображаются.',
        },
        {
          titre: 'Выберите режим разделения',
          texte:
            '«По диапазонам» разделяет документ по группам, которые вы вводите; «Одна страница — один PDF» создаёт файл на каждую страницу; «Каждые N страниц» режет на равные группы; «Нечётные / чётные страницы» даёт два файла.',
        },
        {
          titre: 'Введите диапазоны, если выбран этот режим',
          texte:
            'Разделяйте каждый будущий документ запятой, например «1-3, 4-6, 7». Сообщение показывает в реальном времени, сколько документов будет создано. Можно также нажать на ножницы на миниатюре, чтобы разрезать документ после этой страницы: поле заполнится само. В режиме «Каждые N страниц» вместо этого укажите «Число страниц в одном документе».',
        },
        {
          titre: 'Нажмите «Разделить PDF»',
          texte:
            'Если группа одна, сразу скачивается один PDF; если групп две или больше, они поставляются в ZIP-архиве, по одному файлу на группу.',
        },
      ],
      note:
        'В ZIP-архиве файлы называются «partie-1.pdf», «partie-2.pdf» и т. д., в порядке введённых групп, а не по исходным номерам страниц.',
    },
    zh: {
      titre: '如何拆分 PDF，一步一步来',
      intro:
        '拆分会把一个 PDF 变成多个独立的文档：按页码范围、一次一页、每 N 页一组，或把奇数页和偶数页分开。计算始终留在您的设备上。',
      steps: [
        {
          titre: '放入要拆分的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。页数和文件大小会立刻显示出来。',
        },
        {
          titre: '选择拆分方式',
          texte:
            '“按页码范围”会按您输入的分组来拆分文档；“每页一个 PDF”会为每一页生成一个文件；“每 N 页一个”会按固定的页数切分；“奇数页 / 偶数页”会生成两个文件。',
        },
        {
          titre: '如果选择了按范围，请输入页码范围',
          texte:
            '请用逗号分隔每一个将要生成的文档，例如“1-3, 4-6, 7”。一条消息会实时说明将创建多少个文档。您也可以点击缩略图上的剪刀，在该页之后把文档拆开：输入框会自动填好。在“每 N 页一个”模式下，请改为填写“每个文档的页数”。',
        },
        {
          titre: '点击“拆分 PDF”',
          texte:
            '只有一组时，会直接下载一个 PDF；有两组或更多组时，会放在一个 ZIP 压缩包中交付，每组一个文件。',
        },
      ],
      note:
        '在 ZIP 压缩包中，文件被命名为“partie-1.pdf”“partie-2.pdf”等，按您输入的分组顺序排列——而不是按原始的页码。',
    },
    pl: {
      titre: 'Jak podzielić plik PDF, krok po kroku',
      intro:
        'Podział zamienia plik PDF w kilka osobnych dokumentów: według zakresów stron, po jednej stronie naraz, w blokach po N stron albo rozdzielając strony nieparzyste i parzyste. Obliczenia pozostają na Twoim urządzeniu.',
      steps: [
        {
          titre: 'Upuść plik PDF, który chcesz podzielić',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Liczba stron i rozmiar pliku pojawiają się od razu.',
        },
        {
          titre: 'Wybierz tryb podziału',
          texte:
            '„Według zakresów” rozdziela dokument zgodnie z wpisanymi grupami; „Jedna strona na plik PDF” tworzy plik na każdą stronę; „Co N stron” dzieli na regularne bloki; „Strony nieparzyste / parzyste” tworzy dwa pliki.',
        },
        {
          titre: 'Wpisz zakresy, jeśli wybierzesz ten tryb',
          texte:
            'Oddziel każdy przyszły dokument przecinkiem, na przykład „1-3, 4-6, 7”. Komunikat na bieżąco wskazuje, ile dokumentów zostanie utworzonych. Możesz też kliknąć nożyczki na miniaturze, aby podzielić dokument po tej stronie: pole wypełni się samo. W trybie „Co N stron” podaj zamiast tego „Liczbę stron na dokument”.',
        },
        {
          titre: 'Kliknij „Podziel plik PDF”',
          texte:
            'Jedna grupa pobiera bezpośrednio plik PDF; dwie grupy lub więcej są dostarczane w pliku ZIP, jeden plik na grupę.',
        },
      ],
      note:
        'W pliku ZIP pliki nazywają się „partie-1.pdf”, „partie-2.pdf” itd., w kolejności wpisanych grup — a nie według oryginalnych numerów stron.',
    },
    tr: {
      titre: 'PDF nasıl bölünür, adım adım',
      intro:
        'Böl, bir PDF’i birkaç ayrı belgeye dönüştürür: sayfa aralıklarına göre, birer birer, N sayfalık paketler hâlinde veya tek ve çift sayfaları ayırarak. Hesaplama cihazınızda kalır.',
      steps: [
        {
          titre: 'Bölünecek PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Sayfa sayısı ve dosya boyutu hemen görüntülenir.',
        },
        {
          titre: 'Bölme kipini seçin',
          texte:
            '«Aralıklara göre» belgeyi girdiğiniz gruplara ayırır; «PDF başına bir sayfa» sayfa başına bir dosya oluşturur; «Her N sayfada bir» düzenli paketler hâlinde keser; «Tek / çift sayfalar» iki dosya üretir.',
        },
        {
          titre: 'Bu kip seçiliyse aralıkları girin',
          texte:
            'Oluşacak her belgeyi virgülle ayırın, örneğin «1-3, 4-6, 7». Bir mesaj, kaç belge oluşturulacağını gerçek zamanlı gösterir. Bir küçük resmin makasına tıklayarak da belgeyi o sayfadan sonra bölebilirsiniz: alan kendiliğinden dolar. «Her N sayfada bir» kipinde, bunun yerine «Belge başına sayfa sayısı»nı belirtin.',
        },
        {
          titre: '«PDF’i Böl» düğmesine tıklayın',
          texte:
            'Tek bir grup doğrudan bir PDF indirir; iki veya daha çok grup ise grup başına bir dosya olacak şekilde bir ZIP arşivinde teslim edilir.',
        },
      ],
      note:
        'ZIP arşivinde dosyalar, girilen grupların sırasına göre «partie-1.pdf», «partie-2.pdf» vb. adlandırılır — özgün sayfa numaralarına göre değil.',
    },
    id: {
      titre: 'Cara membagi PDF, langkah demi langkah',
      intro:
        'Membagi mengubah PDF menjadi beberapa dokumen terpisah: berdasarkan rentang halaman, satu halaman sekaligus, per kelompok N halaman, atau dengan memisahkan halaman ganjil dan genap. Perhitungan tetap berada di perangkat Anda.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin dibagi',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Jumlah halaman dan ukuran berkas langsung ditampilkan.',
        },
        {
          titre: 'Pilih mode pembagian',
          texte:
            '«Berdasarkan rentang» memisahkan dokumen sesuai kelompok yang Anda masukkan; «Satu halaman per PDF» membuat satu berkas per halaman; «Setiap N halaman» membagi menjadi kelompok teratur; «Halaman ganjil / genap» menghasilkan dua berkas.',
        },
        {
          titre: 'Masukkan rentang, jika mode ini dipilih',
          texte:
            'Pisahkan setiap dokumen mendatang dengan koma, misalnya «1-3, 4-6, 7». Sebuah pesan menunjukkan secara langsung berapa dokumen yang akan dibuat. Anda juga dapat mengklik gunting pada miniatur untuk memotong dokumen setelah halaman itu: kolomnya terisi otomatis. Pada mode «Setiap N halaman», masukkan «Jumlah halaman per dokumen» sebagai gantinya.',
        },
        {
          titre: 'Klik «Bagi PDF»',
          texte:
            'Satu kelompok langsung mengunduh satu PDF; dua kelompok atau lebih dikirim dalam satu arsip ZIP, satu berkas per kelompok.',
        },
      ],
      note:
        'Dalam arsip ZIP, berkas diberi nama «partie-1.pdf», «partie-2.pdf», dan seterusnya, sesuai urutan kelompok yang dimasukkan — bukan berdasarkan nomor halaman aslinya.',
    },
    nl: {
      titre: 'Hoe u een PDF splitst, stap voor stap',
      intro:
        'Splitsen zet een PDF om in meerdere afzonderlijke documenten: per paginabereik, één pagina per keer, in blokken van N pagina’s of door oneven en even pagina’s te scheiden. De berekening blijft op uw apparaat.',
      steps: [
        {
          titre: 'Sleep de PDF die u wilt splitsen hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Het aantal pagina’s en de bestandsgrootte verschijnen meteen.',
        },
        {
          titre: 'Kies de splitsmethode',
          texte:
            '«Per bereik» splitst het document volgens de groepen die u invoert; «Eén pagina per PDF» maakt één bestand per pagina; «Elke N pagina’s» knipt in regelmatige blokken; «Oneven / even pagina’s» genereert twee bestanden.',
        },
        {
          titre: 'Voer de bereiken in als u voor die methode kiest',
          texte:
            'Scheid elk toekomstig document met een komma, bijvoorbeeld «1-3, 4-6, 7». Een melding toont in real time hoeveel documenten er worden aangemaakt. U kunt ook op het schaartje van een miniatuur klikken om het document na die pagina te splitsen: het veld vult zichzelf in. Geef in de modus «Elke N pagina’s» in plaats daarvan het «Aantal pagina’s per document» op.',
        },
        {
          titre: 'Klik op «PDF splitsen»',
          texte:
            'Eén enkele groep downloadt rechtstreeks een PDF; twee of meer groepen worden geleverd in een ZIP-bestand, één bestand per groep.',
        },
      ],
      note:
        'In het ZIP-bestand heten de bestanden «partie-1.pdf», «partie-2.pdf» enzovoort, in de volgorde van de ingevoerde groepen — niet volgens de oorspronkelijke paginanummers.',
    },
    vi: {
      titre: 'Cách tách PDF, từng bước một',
      intro:
        'Tách biến một PDF thành nhiều tài liệu riêng biệt: theo khoảng trang, từng trang một, theo từng nhóm N trang, hoặc bằng cách tách trang lẻ và trang chẵn. Việc tính toán vẫn diễn ra trên thiết bị của bạn.',
      steps: [
        {
          titre: 'Thả PDF cần tách vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Số trang và dung lượng tệp hiện ra ngay lập tức.',
        },
        {
          titre: 'Chọn chế độ tách',
          texte:
            '«Theo khoảng» tách tài liệu theo các nhóm bạn nhập vào; «Mỗi trang một PDF» tạo một tệp cho mỗi trang; «Mỗi N trang» cắt thành các nhóm đều nhau; «Trang lẻ / chẵn» tạo ra hai tệp.',
        },
        {
          titre: 'Nhập các khoảng, nếu chọn chế độ này',
          texte:
            'Ngăn cách mỗi tài liệu tương lai bằng dấu phẩy, ví dụ «1-3, 4-6, 7». Một thông báo cho biết ngay có bao nhiêu tài liệu sẽ được tạo. Bạn cũng có thể nhấp vào biểu tượng kéo trên một hình thu nhỏ để tách tài liệu sau trang đó: ô nhập sẽ tự điền. Ở chế độ «Mỗi N trang», hãy nhập «Số trang mỗi tài liệu» thay vào đó.',
        },
        {
          titre: 'Nhấp «Tách PDF»',
          texte:
            'Một nhóm duy nhất tải xuống trực tiếp một PDF; hai nhóm trở lên được giao trong một tệp ZIP, mỗi nhóm một tệp.',
        },
      ],
      note:
        'Trong tệp ZIP, các tệp được đặt tên «partie-1.pdf», «partie-2.pdf», v.v., theo thứ tự các nhóm đã nhập — không theo số trang gốc.',
    },
  },

  'extraire-pages': {
    fr: {
      titre: 'Comment extraire des pages d’un PDF, étape par étape',
      intro:
        'Extraire des pages copie une sélection de pages dans un nouveau document, sans toucher au fichier d’origine.',
      steps: [
        {
          titre: 'Déposez le PDF source',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Le nombre de pages s’affiche dès l’ouverture.',
        },
        {
          titre: 'Saisissez les pages à garder',
          texte:
            'Le champ « Pages à extraire » accepte des numéros isolés et des plages, séparés par des virgules — par exemple « 1, 3, 5-8 ». L’ordre de saisie n’a pas d’importance : les pages sortent toujours dans l’ordre du document. Vous pouvez aussi cliquer sur les vignettes des pages : le champ se remplit tout seul, et Maj+clic choisit toute une plage.',
        },
        {
          titre: 'Vérifiez le compte de pages',
          texte:
            'Un message annonce combien de pages seront extraites, ou signale qu’aucune ne correspond à la plage saisie.',
        },
        {
          titre: 'Cliquez sur « Extraire les pages »',
          texte:
            'VellumPDF copie uniquement les pages sélectionnées dans un nouveau PDF téléchargeable.',
        },
      ],
      note:
        'Le fichier téléchargé reprend le nom du document d’origine, précédé de « extrait- ». Pour obtenir un fichier séparé par groupe de pages plutôt qu’un seul document, utilisez l’outil de division.',
    },
    de: {
      titre: 'PDF-Seiten extrahieren: Schritt für Schritt',
      intro:
        'Seiten extrahieren kopiert eine Auswahl von Seiten in ein neues Dokument, ohne die Ausgangsdatei zu verändern.',
      steps: [
        {
          titre: 'Legen Sie das Quell-PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Die Seitenzahl erscheint direkt beim Öffnen.',
        },
        {
          titre: 'Geben Sie die zu behaltenden Seiten ein',
          texte:
            'Das Feld «Zu extrahierende Seiten» akzeptiert einzelne Zahlen und Bereiche, durch Kommas getrennt — zum Beispiel «1, 3, 5-8». Die Eingabereihenfolge spielt keine Rolle: Die Seiten kommen immer in der Reihenfolge des Dokuments heraus. Sie können auch auf die Vorschaubilder der Seiten klicken: Das Feld füllt sich von selbst, und Umschalt+Klick wählt einen ganzen Bereich.',
        },
        {
          titre: 'Prüfen Sie die Seitenanzahl',
          texte:
            'Eine Meldung zeigt an, wie viele Seiten extrahiert werden, oder weist darauf hin, dass keine Seite dem eingegebenen Bereich entspricht.',
        },
        {
          titre: 'Klicken Sie auf «Seiten extrahieren»',
          texte:
            'VellumPDF kopiert nur die gewählten Seiten in ein neues, herunterladbares PDF.',
        },
      ],
      note:
        'Die heruntergeladene Datei übernimmt den Namen des Ausgangsdokuments, mit dem Zusatz «extrait-» davor. Für eine eigene Datei je Seitengruppe statt eines einzigen Dokuments eignet sich das Werkzeug zum Teilen.',
    },
    it: {
      titre: 'Come estrarre pagine da un PDF, passo dopo passo',
      intro:
        'Estrarre pagine copia una selezione di pagine in un nuovo documento, senza toccare il file d’origine.',
      steps: [
        {
          titre: 'Depositi il PDF sorgente',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Il numero di pagine appare subito all’apertura.',
        },
        {
          titre: 'Inserisca le pagine da conservare',
          texte:
            'Il campo «Pagine da estrarre» accetta numeri singoli e intervalli, separati da virgole — per esempio «1, 3, 5-8». L’ordine di inserimento non conta: le pagine escono sempre nell’ordine del documento. Può anche cliccare sulle miniature delle pagine: il campo si compila da solo, e Maiusc+clic sceglie un intero intervallo.',
        },
        {
          titre: 'Verifichi il conteggio delle pagine',
          texte:
            'Un messaggio indica quante pagine saranno estratte, oppure segnala che nessuna corrisponde all’intervallo inserito.',
        },
        {
          titre: 'Clicchi su «Estrarre le pagine»',
          texte:
            'VellumPDF copia solo le pagine selezionate in un nuovo PDF scaricabile.',
        },
      ],
      note:
        'Il file scaricato riprende il nome del documento d’origine, preceduto da «extrait-». Per ottenere un file separato per ogni gruppo di pagine invece di un solo documento, usi lo strumento di divisione.',
    },
    en: {
      titre: 'How to extract pages from a PDF, step by step',
      intro:
        'Extracting pages copies a selection of pages into a new document, without touching the original file.',
      steps: [
        {
          titre: 'Drop in the source PDF',
          texte:
            'Drag the file onto the drop area, or click to browse for it. The page count appears as soon as it opens.',
        },
        {
          titre: 'Enter the pages to keep',
          texte:
            'The “Pages to extract” field accepts single numbers and ranges, separated by commas — for example “1, 3, 5-8”. The order you type them in doesn’t matter: pages always come out in the document’s own order. You can also click the page thumbnails: the field fills itself in, and Shift+click chooses a whole range.',
        },
        {
          titre: 'Check the page count',
          texte:
            'A message reports how many pages will be extracted, or flags that none match the range you entered.',
        },
        {
          titre: 'Click “Extract pages”',
          texte:
            'VellumPDF copies only the selected pages into a new, downloadable PDF.',
        },
      ],
      note:
        'The downloaded file keeps the original document’s name, with an “extrait-” prefix added. For a separate file per group of pages instead of one document, use the split tool.',
    },
    es: {
      titre: 'Cómo extraer páginas de un PDF, paso a paso',
      intro:
        'Extraer páginas copia una selección de páginas en un nuevo documento, sin tocar el archivo original.',
      steps: [
        {
          titre: 'Suelte el PDF de origen',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. El número de páginas se muestra en cuanto se abre.',
        },
        {
          titre: 'Escriba las páginas que quiere conservar',
          texte:
            'El campo «Páginas a extraer» acepta números aislados y rangos, separados por comas — por ejemplo «1, 3, 5-8». El orden en que los escriba no importa: las páginas salen siempre en el orden del documento. También puede hacer clic en las miniaturas de las páginas: el campo se rellena solo, y Mayús+clic elige todo un intervalo.',
        },
        {
          titre: 'Compruebe el recuento de páginas',
          texte:
            'Un mensaje anuncia cuántas páginas se extraerán, o señala que ninguna corresponde al rango indicado.',
        },
        {
          titre: 'Haga clic en «Extraer las páginas»',
          texte:
            'VellumPDF copia únicamente las páginas seleccionadas en un nuevo PDF descargable.',
        },
      ],
      note:
        'El archivo descargado conserva el nombre del documento original, precedido de «extrait-». Para obtener un archivo separado por grupo de páginas en lugar de un solo documento, use la herramienta de división.',
    },
    pt: {
      titre: 'Como extrair páginas de um PDF, passo a passo',
      intro:
        'Extrair páginas copia uma seleção de páginas para um novo documento, sem tocar no arquivo original.',
      steps: [
        {
          titre: 'Solte o PDF de origem',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O número de páginas aparece assim que ele é aberto.',
        },
        {
          titre: 'Digite as páginas que quer manter',
          texte:
            'O campo «Páginas a extrair» aceita números soltos e intervalos, separados por vírgulas — por exemplo «1, 3, 5-8». A ordem em que você os digita não importa: as páginas saem sempre na ordem do documento. Também pode clicar nas miniaturas das páginas: o campo preenche-se sozinho, e Shift+clique escolhe um intervalo inteiro.',
        },
        {
          titre: 'Confira a contagem de páginas',
          texte:
            'Uma mensagem anuncia quantas páginas serão extraídas, ou indica que nenhuma corresponde ao intervalo informado.',
        },
        {
          titre: 'Clique em «Extrair as páginas»',
          texte:
            'O VellumPDF copia apenas as páginas selecionadas para um novo PDF, pronto para baixar.',
        },
      ],
      note:
        'O arquivo baixado mantém o nome do documento original, precedido de «extrait-». Para obter um arquivo separado por grupo de páginas em vez de um único documento, use a ferramenta de divisão.',
    },
    hi: {
      titre: 'PDF से पृष्ठ कैसे निकालें, चरण-दर-चरण',
      intro:
        'पृष्ठ निकालना चुने हुए पृष्ठों को एक नए दस्तावेज़ में कॉपी करता है, मूल फ़ाइल को छुए बिना।',
      steps: [
        {
          titre: 'स्रोत PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। खुलते ही पृष्ठों की संख्या दिखती है।',
        },
        {
          titre: 'रखने वाले पृष्ठ लिखें',
          texte:
            '“निकालने वाले पृष्ठ” फ़ील्ड अलग-अलग नंबर और सीमाएँ स्वीकार करता है, अल्पविराम से अलग — जैसे “1, 3, 5-8”। लिखने का क्रम मायने नहीं रखता: पृष्ठ हमेशा दस्तावेज़ के क्रम में निकलते हैं। आप पृष्ठों के थंबनेल पर भी क्लिक कर सकते हैं: फ़ील्ड अपने आप भर जाता है, और Shift+क्लिक पूरी सीमा चुन लेता है।',
        },
        {
          titre: 'पृष्ठों की गिनती जाँचें',
          texte:
            'एक संदेश बताता है कि कितने पृष्ठ निकाले जाएँगे, या यह कि लिखी गई सीमा से कोई पृष्ठ मेल नहीं खाता।',
        },
        {
          titre: '“पृष्ठ निकालें” पर क्लिक करें',
          texte:
            'VellumPDF सिर्फ़ चुने हुए पृष्ठों को एक नई, डाउनलोड होने वाली PDF में कॉपी करता है।',
        },
      ],
      note:
        'डाउनलोड की गई फ़ाइल मूल दस्तावेज़ का नाम रखती है, जिसके आगे “extrait-” लगा होता है। पृष्ठों के हर समूह की अलग फ़ाइल पाने के लिए, एक अकेले दस्तावेज़ के बजाय, विभाजन टूल इस्तेमाल करें।',
    },
    ar: {
      titre: 'كيف تستخرج صفحات من ملف PDF، خطوة بخطوة',
      intro:
        'ينسخ استخراج الصفحات مجموعة مختارة من الصفحات إلى مستند جديد، دون المساس بالملف الأصلي.',
      steps: [
        {
          titre: 'أفلت ملف PDF المصدر',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يظهر عدد الصفحات فور الفتح.',
        },
        {
          titre: 'أدخل الصفحات التي تريد الاحتفاظ بها',
          texte:
            'يقبل الحقل «الصفحات المراد استخراجها» أرقامًا منفردة ونطاقات، تفصل بينها فواصل — مثل «1, 3, 5-8». ولا أهمية لترتيب الإدخال: تخرج الصفحات دائمًا بترتيب المستند. ويمكنك أيضًا النقر على الصور المصغّرة للصفحات: فيمتلئ الحقل من تلقاء نفسه، ويختار النقر مع Shift نطاقًا كاملًا.',
        },
        {
          titre: 'تحقق من عدد الصفحات',
          texte:
            'تعلن رسالة عدد الصفحات التي ستُستخرج، أو تشير إلى أنه لا توجد صفحة تطابق النطاق المُدخَل.',
        },
        {
          titre: 'انقر على «استخراج الصفحات»',
          texte:
            'ينسخ VellumPDF الصفحات المحددة وحدها إلى ملف PDF جديد قابل للتنزيل.',
        },
      ],
      note:
        'يحمل الملف المنزَّل اسم المستند الأصلي، مسبوقًا بـ«extrait-». وللحصول على ملف منفصل لكل مجموعة صفحات بدل مستند واحد، استخدم أداة التقسيم.',
    },
    th: {
      titre: 'วิธีดึงหน้าจาก PDF ทีละขั้นตอน',
      intro:
        'การดึงหน้าคัดลอกหน้าที่เลือกไปเป็นเอกสารใหม่ โดยไม่แตะต้องไฟล์ต้นฉบับ',
      steps: [
        {
          titre: 'วาง PDF ต้นฉบับ',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก จำนวนหน้าจะแสดงทันทีที่เปิด',
        },
        {
          titre: 'ป้อนหน้าที่ต้องการเก็บ',
          texte:
            'ช่อง “หน้าที่ต้องการดึง” รับเลขหน้าเดี่ยวและช่วงหน้า คั่นด้วยเครื่องหมายจุลภาค เช่น “1, 3, 5-8” ลำดับที่ป้อนไม่สำคัญ หน้าจะออกมาตามลำดับของเอกสารเสมอ คุณยังคลิกภาพขนาดย่อของหน้าได้ ช่องจะกรอกเอง และ Shift แล้วคลิกจะเลือกทั้งช่วง',
        },
        {
          titre: 'ตรวจสอบจำนวนหน้า',
          texte:
            'ข้อความจะบอกว่าจะดึงกี่หน้า หรือแจ้งว่าไม่มีหน้าใดตรงกับช่วงที่ป้อน',
        },
        {
          titre: 'คลิก “ดึงหน้า”',
          texte:
            'VellumPDF คัดลอกเฉพาะหน้าที่เลือกไปเป็น PDF ใหม่ที่ดาวน์โหลดได้',
        },
      ],
      note:
        'ไฟล์ที่ดาวน์โหลดใช้ชื่อของเอกสารเดิมโดยมี “extrait-” นำหน้า หากต้องการไฟล์แยกตามกลุ่มหน้าแทนที่จะเป็นเอกสารเดียว ให้ใช้เครื่องมือแยก',
    },
    ja: {
      titre: 'PDFからページを抽出する手順',
      intro:
        'ページの抽出は、選んだページを、新しいドキュメントにコピーします。元のファイルには、手を加えません。',
      steps: [
        {
          titre: '元のPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。ファイルが開くと、ページ数が表示されます。',
        },
        {
          titre: '残したいページを入力する',
          texte:
            '「抽出するページ」の欄には、単独の番号と範囲を、カンマで区切って入力できます。たとえば「1, 3, 5-8」です。入力する順序は関係ありません。ページは、常にドキュメントの順序で出力されます。ページのサムネイルをクリックすることもできます。欄は自動で埋まり、Shiftキーを押しながらクリックすると、範囲をまとめて選べます。',
        },
        {
          titre: 'ページ数を確認する',
          texte:
            'メッセージが、抽出されるページ数を知らせます。入力した範囲に該当するページがない場合は、そのことが示されます。',
        },
        {
          titre: '「ページを抽出」をクリックする',
          texte:
            'VellumPDFは、選んだページだけを、新しいPDFにコピーします。そのままダウンロードできます。',
        },
      ],
      note:
        'ダウンロードされるファイルは、元のドキュメントの名前を保ち、前に「extrait-」が付きます。1つのドキュメントではなく、ページのグループごとに別のファイルを得たいときは、分割のツールを使ってください。',
    },
    uk: {
      titre: 'Як витягти сторінки з PDF, крок за кроком',
      intro:
        'Витягнення сторінок копіює вибір сторінок у новий документ, не торкаючись початкового файлу.',
      steps: [
        {
          titre: 'Перетягніть вихідний PDF',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Кількість сторінок зʼявляється одразу після відкриття.',
        },
        {
          titre: 'Введіть сторінки, які треба залишити',
          texte:
            'Поле «Сторінки для витягнення» приймає окремі номери та діапазони, розділені комами, наприклад «1, 3, 5-8». Порядок введення не має значення: сторінки завжди виходять у порядку документа. Ви також можете натискати на мініатюри сторінок: поле заповниться саме, а Shift+клік вибирає цілий діапазон.',
        },
        {
          titre: 'Перевірте кількість сторінок',
          texte:
            'Повідомлення вказує, скільки сторінок буде витягнуто, або повідомляє, що жодна не відповідає введеному діапазону.',
        },
        {
          titre: 'Натисніть «Витягти сторінки»',
          texte:
            'VellumPDF копіює лише вибрані сторінки в новий PDF, який можна завантажити.',
        },
      ],
      note:
        'Завантажений файл зберігає назву початкового документа, перед якою стоїть «extrait-». Щоб отримати окремий файл на кожну групу сторінок, а не один документ, скористайтеся інструментом розділення.',
    },
    ko: {
      titre: 'PDF에서 페이지를 추출하는 방법, 단계별 안내',
      intro:
        '페이지 추출은 원본 파일을 건드리지 않고 선택한 페이지를 새 문서로 복사합니다.',
      steps: [
        {
          titre: '원본 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 열리는 즉시 페이지 수가 표시됩니다.',
        },
        {
          titre: '남기려는 페이지를 입력하세요',
          texte:
            '「추출할 페이지」 입력란은 쉼표로 구분한 낱개 번호와 범위를 받습니다. 예: 「1, 3, 5-8」. 입력한 순서는 상관없으며, 페이지는 항상 문서의 순서대로 나옵니다. 페이지 축소판을 클릭해도 되며, 입력란이 저절로 채워지고 Shift+클릭으로 범위 전체를 선택할 수 있습니다.',
        },
        {
          titre: '페이지 수를 확인하세요',
          texte:
            '메시지가 추출될 페이지 수를 알려 주거나, 입력한 범위에 해당하는 페이지가 없다고 알려 줍니다.',
        },
        {
          titre: '「페이지 추출」을 클릭하세요',
          texte:
            'VellumPDF가 선택한 페이지만 새 PDF로 복사하여 바로 내려받을 수 있게 합니다.',
        },
      ],
      note:
        '내려받은 파일은 원본 문서의 이름 앞에 「extrait-」가 붙은 이름을 갖습니다. 하나의 문서가 아니라 페이지 그룹마다 별도의 파일을 받으려면 분할 도구를 사용하세요.',
    },
    ru: {
      titre: 'Как извлечь страницы из PDF, шаг за шагом',
      intro:
        'Извлечение страниц копирует выбранные страницы в новый документ, не затрагивая исходный файл.',
      steps: [
        {
          titre: 'Перетащите исходный PDF',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Число страниц отображается сразу после открытия.',
        },
        {
          titre: 'Введите страницы, которые нужно оставить',
          texte:
            'Поле «Страницы для извлечения» принимает отдельные номера и диапазоны через запятую — например «1, 3, 5-8». Порядок ввода не важен: страницы всегда выдаются в порядке документа. Можно также нажимать на миниатюры страниц: поле заполнится само, а Shift+щелчок выбирает целый диапазон.',
        },
        {
          titre: 'Проверьте число страниц',
          texte:
            'Сообщение сообщает, сколько страниц будет извлечено, или предупреждает, что введённому диапазону не соответствует ни одна страница.',
        },
        {
          titre: 'Нажмите «Извлечь страницы»',
          texte:
            'VellumPDF копирует только выбранные страницы в новый PDF, который можно скачать.',
        },
      ],
      note:
        'Скачанный файл сохраняет имя исходного документа с приставкой «extrait-». Чтобы получить отдельный файл на каждую группу страниц, а не один документ, воспользуйтесь инструментом разделения.',
    },
    zh: {
      titre: '如何提取 PDF 中的页面，一步一步来',
      intro:
        '提取页面，是把所选的页面复制到一个新文档中，而不触及原始文件。',
      steps: [
        {
          titre: '放入源 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。打开时就会显示页数。',
        },
        {
          titre: '输入要保留的页面',
          texte:
            '“要提取的页面”输入框接受单独的页码和页码范围，用逗号分隔——例如“1, 3, 5-8”。输入的顺序无关紧要：页面始终按文档中的顺序输出。您也可以点击页面的缩略图：输入框会自动填好，按住 Shift 点击，可选择一整段页面。',
        },
        {
          titre: '核对页数',
          texte:
            '一条消息会说明将提取多少页，或者指出没有任何页面符合所输入的范围。',
        },
        {
          titre: '点击“提取页面”',
          texte:
            'VellumPDF 只会把所选的页面复制到一个可以下载的新 PDF 中。',
        },
      ],
      note:
        '下载的文件沿用原始文档的名称，前面加上“extrait-”。如果想要按页面分组得到多个单独的文件，而不是一个文档，请使用拆分工具。',
    },
    pl: {
      titre: 'Jak wyodrębnić strony z pliku PDF, krok po kroku',
      intro:
        'Wyodrębnianie stron kopiuje wybrane strony do nowego dokumentu, nie dotykając oryginalnego pliku.',
      steps: [
        {
          titre: 'Upuść źródłowy plik PDF',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Liczba stron pojawia się zaraz po otwarciu.',
        },
        {
          titre: 'Wpisz strony, które chcesz zachować',
          texte:
            'Pole „Strony do wyodrębnienia” akceptuje pojedyncze numery i zakresy, oddzielone przecinkami — na przykład „1, 3, 5-8”. Kolejność wpisywania nie ma znaczenia: strony zawsze wychodzą w kolejności dokumentu. Możesz też kliknąć miniatury stron: pole wypełni się samo, a Shift+klik wybiera cały zakres.',
        },
        {
          titre: 'Sprawdź liczbę stron',
          texte:
            'Komunikat informuje, ile stron zostanie wyodrębnionych, albo wskazuje, że żadna nie odpowiada podanemu zakresowi.',
        },
        {
          titre: 'Kliknij „Wyodrębnij strony”',
          texte:
            'VellumPDF kopiuje tylko wybrane strony do nowego pliku PDF, gotowego do pobrania.',
        },
      ],
      note:
        'Pobrany plik zachowuje nazwę oryginalnego dokumentu, poprzedzoną „extrait-”. Aby uzyskać osobny plik dla każdej grupy stron zamiast jednego dokumentu, użyj narzędzia podziału.',
    },
    tr: {
      titre: 'Bir PDF’ten sayfalar nasıl çıkarılır, adım adım',
      intro:
        'Sayfa çıkarma, özgün dosyaya dokunmadan seçili sayfaları yeni bir belgeye kopyalar.',
      steps: [
        {
          titre: 'Kaynak PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Sayfa sayısı açılır açılmaz görüntülenir.',
        },
        {
          titre: 'Tutulacak sayfaları girin',
          texte:
            '«Çıkarılacak sayfalar» alanı, virgülle ayrılmış tek numaraları ve aralıkları kabul eder — örneğin «1, 3, 5-8». Girme sırası önemli değildir: sayfalar her zaman belgenin kendi sırasıyla çıkar. Sayfa küçük resimlerine de tıklayabilirsiniz: alan kendiliğinden dolar, Shift+tıklama ise bütün bir aralığı seçer.',
        },
        {
          titre: 'Sayfa sayısını kontrol edin',
          texte:
            'Bir mesaj, kaç sayfanın çıkarılacağını bildirir veya girilen aralığa hiçbir sayfanın uymadığını belirtir.',
        },
        {
          titre: '«Sayfaları Çıkar» düğmesine tıklayın',
          texte:
            'VellumPDF yalnızca seçili sayfaları indirilebilir yeni bir PDF’e kopyalar.',
        },
      ],
      note:
        'İndirilen dosya, özgün belgenin adını «extrait-» ön ekiyle korur. Tek bir belge yerine sayfa grubu başına ayrı bir dosya elde etmek için bölme aracını kullanın.',
    },
    id: {
      titre: 'Cara mengekstrak halaman dari PDF, langkah demi langkah',
      intro:
        'Mengekstrak halaman menyalin sekumpulan halaman terpilih ke dokumen baru, tanpa menyentuh berkas aslinya.',
      steps: [
        {
          titre: 'Unggah PDF sumber',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Jumlah halaman ditampilkan segera setelah dibuka.',
        },
        {
          titre: 'Masukkan halaman yang ingin dipertahankan',
          texte:
            'Kolom «Halaman yang diekstrak» menerima nomor tunggal dan rentang, dipisahkan koma — misalnya «1, 3, 5-8». Urutan pemasukan tidak penting: halaman selalu keluar sesuai urutan dokumen. Anda juga dapat mengklik miniatur halaman: kolomnya terisi otomatis, dan Shift+klik memilih seluruh rentang.',
        },
        {
          titre: 'Periksa jumlah halaman',
          texte:
            'Sebuah pesan mengumumkan berapa halaman yang akan diekstrak, atau menandakan bahwa tidak ada yang sesuai dengan rentang yang dimasukkan.',
        },
        {
          titre: 'Klik «Ekstrak halaman»',
          texte:
            'VellumPDF hanya menyalin halaman terpilih ke dalam PDF baru yang dapat diunduh.',
        },
      ],
      note:
        'Berkas yang diunduh menyandang nama dokumen asli, didahului «extrait-». Untuk mendapatkan berkas terpisah per kelompok halaman alih-alih satu dokumen, gunakan alat pembagian.',
    },
    nl: {
      titre: 'Hoe u pagina’s uit een PDF haalt, stap voor stap',
      intro:
        'Pagina’s halen kopieert een selectie pagina’s naar een nieuw document, zonder het originele bestand aan te raken.',
      steps: [
        {
          titre: 'Sleep de brondocument-PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Het aantal pagina’s verschijnt zodra het bestand is geopend.',
        },
        {
          titre: 'Voer de pagina’s in die u wilt behouden',
          texte:
            'Het veld «Te extraheren pagina’s» accepteert losse nummers en bereiken, gescheiden door komma’s — bijvoorbeeld «1, 3, 5-8». De volgorde waarin u ze invoert maakt niet uit: de pagina’s komen altijd in de documentvolgorde naar buiten. U kunt ook op de miniaturen van de pagina’s klikken: het veld vult zichzelf in, en Shift+klik selecteert een heel bereik.',
        },
        {
          titre: 'Controleer het aantal pagina’s',
          texte:
            'Een melding geeft aan hoeveel pagina’s worden geëxtraheerd, of meldt dat geen enkele overeenkomt met het opgegeven bereik.',
        },
        {
          titre: 'Klik op «Pagina’s extraheren»',
          texte:
            'VellumPDF kopieert alleen de geselecteerde pagina’s naar een nieuwe PDF, klaar om te downloaden.',
        },
      ],
      note:
        'Het gedownloade bestand behoudt de naam van het originele document, voorafgegaan door «extrait-». Wilt u een apart bestand per groep pagina’s in plaats van één document, gebruik dan de splitstool.',
    },
    vi: {
      titre: 'Cách trích trang từ PDF, từng bước một',
      intro:
        'Trích trang sao chép một số trang được chọn vào một tài liệu mới, không hề đụng đến tệp gốc.',
      steps: [
        {
          titre: 'Thả PDF gốc vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Số trang hiện ra ngay khi mở tệp.',
        },
        {
          titre: 'Nhập các trang cần giữ',
          texte:
            'Ô «Trang cần trích» chấp nhận số lẻ và các khoảng, ngăn cách bằng dấu phẩy — ví dụ «1, 3, 5-8». Thứ tự nhập không quan trọng: các trang luôn ra theo đúng thứ tự trong tài liệu. Bạn cũng có thể nhấp vào hình thu nhỏ của các trang: ô nhập sẽ tự điền, và Shift+nhấp chọn cả một khoảng.',
        },
        {
          titre: 'Kiểm tra số trang',
          texte:
            'Một thông báo cho biết sẽ trích ra bao nhiêu trang, hoặc báo rằng không trang nào khớp với khoảng đã nhập.',
        },
        {
          titre: 'Nhấp «Trích các trang»',
          texte:
            'VellumPDF chỉ sao chép các trang đã chọn vào một PDF mới, sẵn sàng tải xuống.',
        },
      ],
      note:
        'Tệp tải xuống giữ tên của tài liệu gốc, kèm tiền tố «extrait-» phía trước. Để có một tệp riêng cho mỗi nhóm trang thay vì một tài liệu duy nhất, hãy dùng công cụ tách.',
    },
  },

  'supprimer-pages': {
    fr: {
      titre: 'Comment supprimer des pages d’un PDF, étape par étape',
      intro:
        'Supprimer des pages retire une sélection du document et conserve le reste dans son ordre d’origine.',
      steps: [
        {
          titre: 'Déposez le PDF à modifier',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Le nombre de pages s’affiche dès l’ouverture.',
        },
        {
          titre: 'Saisissez les pages à retirer',
          texte:
            'Le champ « Pages à supprimer » accepte des numéros isolés et des plages séparés par des virgules, par exemple « 1, 3, 5-8 ». Vous pouvez aussi cliquer sur les vignettes des pages : le champ se remplit tout seul, et Maj+clic choisit toute une plage.',
        },
        {
          titre: 'Lisez le résumé avant de continuer',
          texte:
            'Un message annonce combien de pages seront supprimées et combien resteront. Si la sélection effacerait tout le document, un message le signale et le bouton reste désactivé.',
        },
        {
          titre: 'Cliquez sur « Supprimer les pages »',
          texte:
            'VellumPDF reconstruit le document avec les seules pages conservées, dans leur ordre d’origine, prêt à télécharger.',
        },
      ],
      note:
        'Le fichier téléchargé porte le nom d’origine suivi de « -pages-supprimees », quelle que soit la langue de l’interface.',
    },
    de: {
      titre: 'PDF-Seiten entfernen: Schritt für Schritt',
      intro:
        'Seiten entfernen löscht eine Auswahl aus dem Dokument und behält den Rest in seiner ursprünglichen Reihenfolge.',
      steps: [
        {
          titre: 'Legen Sie das zu bearbeitende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Die Seitenzahl erscheint direkt beim Öffnen.',
        },
        {
          titre: 'Geben Sie die zu entfernenden Seiten ein',
          texte:
            'Das Feld «Zu löschende Seiten» akzeptiert einzelne Zahlen und Bereiche, durch Kommas getrennt, zum Beispiel «1, 3, 5-8». Sie können auch auf die Vorschaubilder der Seiten klicken: Das Feld füllt sich von selbst, und Umschalt+Klick wählt einen ganzen Bereich.',
        },
        {
          titre: 'Lesen Sie die Zusammenfassung, bevor Sie fortfahren',
          texte:
            'Eine Meldung zeigt an, wie viele Seiten entfernt werden und wie viele übrig bleiben. Würde die Auswahl das ganze Dokument löschen, weist eine Meldung darauf hin und der Button bleibt deaktiviert.',
        },
        {
          titre: 'Klicken Sie auf «Seiten löschen»',
          texte:
            'VellumPDF baut das Dokument mit nur den verbleibenden Seiten neu auf, in ihrer ursprünglichen Reihenfolge, bereit zum Herunterladen.',
        },
      ],
      note:
        'Die heruntergeladene Datei trägt den Ausgangsnamen mit dem Zusatz «-pages-supprimees» — unabhängig von der Sprache der Oberfläche.',
    },
    it: {
      titre: 'Come rimuovere pagine da un PDF, passo dopo passo',
      intro:
        'Rimuovere pagine toglie una selezione dal documento e conserva il resto nel suo ordine originale.',
      steps: [
        {
          titre: 'Depositi il PDF da modificare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Il numero di pagine appare subito all’apertura.',
        },
        {
          titre: 'Inserisca le pagine da togliere',
          texte:
            'Il campo «Pagine da eliminare» accetta numeri singoli e intervalli separati da virgole, per esempio «1, 3, 5-8». Può anche cliccare sulle miniature delle pagine: il campo si compila da solo, e Maiusc+clic sceglie un intero intervallo.',
        },
        {
          titre: 'Legga il riepilogo prima di proseguire',
          texte:
            'Un messaggio indica quante pagine saranno eliminate e quante resteranno. Se la selezione cancellerebbe l’intero documento, un messaggio lo segnala e il pulsante resta disattivato.',
        },
        {
          titre: 'Clicchi su «Eliminare le pagine»',
          texte:
            'VellumPDF ricostruisce il documento con le sole pagine conservate, nel loro ordine originale, pronto da scaricare.',
        },
      ],
      note:
        'Il file scaricato porta il nome d’origine seguito da «-pages-supprimees», indipendentemente dalla lingua dell’interfaccia.',
    },
    en: {
      titre: 'How to remove pages from a PDF, step by step',
      intro:
        'Removing pages takes a selection out of the document and keeps the rest in its original order.',
      steps: [
        {
          titre: 'Drop in the PDF to edit',
          texte:
            'Drag the file onto the drop area, or click to browse for it. The page count appears as soon as it opens.',
        },
        {
          titre: 'Enter the pages to remove',
          texte:
            'The “Pages to remove” field accepts single numbers and ranges separated by commas, for example “1, 3, 5-8”. You can also click the page thumbnails: the field fills itself in, and Shift+click chooses a whole range.',
        },
        {
          titre: 'Read the summary before continuing',
          texte:
            'A message reports how many pages will be removed and how many will remain. If the selection would wipe out the whole document, a message says so and the button stays disabled.',
        },
        {
          titre: 'Click “Remove pages”',
          texte:
            'VellumPDF rebuilds the document with only the pages you kept, in their original order, ready to download.',
        },
      ],
      note:
        'The downloaded file keeps the original name followed by “-pages-supprimees”, regardless of the interface language.',
    },
    es: {
      titre: 'Cómo eliminar páginas de un PDF, paso a paso',
      intro:
        'Eliminar páginas retira una selección del documento y conserva el resto en su orden original.',
      steps: [
        {
          titre: 'Suelte el PDF a modificar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. El número de páginas se muestra en cuanto se abre.',
        },
        {
          titre: 'Escriba las páginas a retirar',
          texte:
            'El campo «Páginas por eliminar» acepta números aislados y rangos separados por comas, por ejemplo «1, 3, 5-8». También puede hacer clic en las miniaturas de las páginas: el campo se rellena solo, y Mayús+clic elige todo un intervalo.',
        },
        {
          titre: 'Lea el resumen antes de continuar',
          texte:
            'Un mensaje anuncia cuántas páginas se eliminarán y cuántas quedarán. Si la selección borraría todo el documento, un mensaje lo señala y el botón permanece desactivado.',
        },
        {
          titre: 'Haga clic en «Eliminar las páginas»',
          texte:
            'VellumPDF reconstruye el documento solo con las páginas conservadas, en su orden original, listo para descargar.',
        },
      ],
      note:
        'El archivo descargado lleva el nombre original seguido de «-pages-supprimees», sea cual sea el idioma de la interfaz.',
    },
    pt: {
      titre: 'Como excluir páginas de um PDF, passo a passo',
      intro:
        'Excluir páginas retira uma seleção do documento e mantém o resto na ordem original.',
      steps: [
        {
          titre: 'Solte o PDF a alterar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O número de páginas aparece assim que ele é aberto.',
        },
        {
          titre: 'Digite as páginas a retirar',
          texte:
            'O campo «Páginas a excluir» aceita números soltos e intervalos separados por vírgulas, por exemplo «1, 3, 5-8». Também pode clicar nas miniaturas das páginas: o campo preenche-se sozinho, e Shift+clique escolhe um intervalo inteiro.',
        },
        {
          titre: 'Leia o resumo antes de continuar',
          texte:
            'Uma mensagem anuncia quantas páginas serão excluídas e quantas vão ficar. Se a seleção apagaria o documento inteiro, uma mensagem avisa e o botão continua desativado.',
        },
        {
          titre: 'Clique em «Excluir as páginas»',
          texte:
            'O VellumPDF reconstrói o documento só com as páginas mantidas, na ordem original, pronto para baixar.',
        },
      ],
      note:
        'O arquivo baixado leva o nome original seguido de «-pages-supprimees», qualquer que seja o idioma da interface.',
    },
    hi: {
      titre: 'PDF से पृष्ठ कैसे हटाएँ, चरण-दर-चरण',
      intro:
        'पृष्ठ हटाना दस्तावेज़ से चुने हुए पृष्ठ निकालता है और बाकी को उनके मूल क्रम में रखता है।',
      steps: [
        {
          titre: 'बदलने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। खुलते ही पृष्ठों की संख्या दिखती है।',
        },
        {
          titre: 'हटाने वाले पृष्ठ लिखें',
          texte:
            '“हटाने वाले पृष्ठ” फ़ील्ड अल्पविराम से अलग अलग-अलग नंबर और सीमाएँ स्वीकार करता है, जैसे “1, 3, 5-8”। आप पृष्ठों के थंबनेल पर भी क्लिक कर सकते हैं: फ़ील्ड अपने आप भर जाता है, और Shift+क्लिक पूरी सीमा चुन लेता है।',
        },
        {
          titre: 'आगे बढ़ने से पहले सारांश पढ़ें',
          texte:
            'एक संदेश बताता है कि कितने पृष्ठ हटाए जाएँगे और कितने बचेंगे। अगर चयन पूरा दस्तावेज़ मिटा देता, तो संदेश यह बता देता है और बटन निष्क्रिय रहता है।',
        },
        {
          titre: '“पृष्ठ हटाएँ” पर क्लिक करें',
          texte:
            'VellumPDF दस्तावेज़ को सिर्फ़ रखे गए पृष्ठों से, उनके मूल क्रम में, दोबारा बनाता है, डाउनलोड के लिए तैयार।',
        },
      ],
      note:
        'डाउनलोड की गई फ़ाइल मूल नाम रखती है, जिसके बाद “-pages-supprimees” लगा होता है, इंटरफ़ेस की भाषा चाहे जो हो।',
    },
    ar: {
      titre: 'كيف تحذف صفحات من ملف PDF، خطوة بخطوة',
      intro:
        'يزيل حذف الصفحات مجموعة مختارة من المستند ويحتفظ بالباقي بترتيبه الأصلي.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تعديله',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يظهر عدد الصفحات فور الفتح.',
        },
        {
          titre: 'أدخل الصفحات المراد إزالتها',
          texte:
            'يقبل الحقل «الصفحات المراد حذفها» أرقامًا منفردة ونطاقات تفصل بينها فواصل، مثل «1, 3, 5-8». ويمكنك أيضًا النقر على الصور المصغّرة للصفحات: فيمتلئ الحقل من تلقاء نفسه، ويختار النقر مع Shift نطاقًا كاملًا.',
        },
        {
          titre: 'اقرأ الملخص قبل المتابعة',
          texte:
            'تعلن رسالة عدد الصفحات التي ستُحذف وعدد التي ستبقى. وإذا كان التحديد سيمحو المستند كله، فتنبّه رسالة إلى ذلك ويبقى الزر معطّلًا.',
        },
        {
          titre: 'انقر على «حذف الصفحات»',
          texte:
            'يعيد VellumPDF بناء المستند بالصفحات المحتفَظ بها وحدها، بترتيبها الأصلي، جاهزًا للتنزيل.',
        },
      ],
      note:
        'يحمل الملف المنزَّل الاسم الأصلي متبوعًا بـ«-pages-supprimees»، أيًّا كانت لغة الواجهة.',
    },
    th: {
      titre: 'วิธีลบหน้าจาก PDF ทีละขั้นตอน',
      intro:
        'การลบหน้านำหน้าที่เลือกออกจากเอกสาร และเก็บส่วนที่เหลือไว้ตามลำดับเดิม',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการแก้ไข',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก จำนวนหน้าจะแสดงทันทีที่เปิด',
        },
        {
          titre: 'ป้อนหน้าที่ต้องการนำออก',
          texte:
            'ช่อง “หน้าที่ต้องการลบ” รับเลขหน้าเดี่ยวและช่วงหน้า คั่นด้วยเครื่องหมายจุลภาค เช่น “1, 3, 5-8” คุณยังคลิกภาพขนาดย่อของหน้าได้ ช่องจะกรอกเอง และ Shift แล้วคลิกจะเลือกทั้งช่วง',
        },
        {
          titre: 'อ่านสรุปก่อนดำเนินการต่อ',
          texte:
            'ข้อความจะบอกว่าจะลบกี่หน้าและเหลืออยู่กี่หน้า หากการเลือกจะลบทั้งเอกสาร จะมีข้อความแจ้งและปุ่มจะยังกดไม่ได้',
        },
        {
          titre: 'คลิก “ลบหน้า”',
          texte:
            'VellumPDF สร้างเอกสารใหม่จากหน้าที่เก็บไว้เท่านั้น ตามลำดับเดิม พร้อมดาวน์โหลด',
        },
      ],
      note:
        'ไฟล์ที่ดาวน์โหลดใช้ชื่อเดิมตามด้วย “-pages-supprimees” ไม่ว่าอินเทอร์เฟซจะเป็นภาษาใด',
    },
    ja: {
      titre: 'PDFからページを削除する手順',
      intro:
        'ページの削除は、選んだページをドキュメントから取り除き、残りを元の順序のまま保ちます。',
      steps: [
        {
          titre: '変更したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。ファイルが開くと、ページ数が表示されます。',
        },
        {
          titre: '取り除くページを入力する',
          texte:
            '「削除するページ」の欄には、単独の番号と範囲を、カンマで区切って入力できます。たとえば「1, 3, 5-8」です。ページのサムネイルをクリックすることもできます。欄は自動で埋まり、Shiftキーを押しながらクリックすると、範囲をまとめて選べます。',
        },
        {
          titre: '続ける前に、概要を読む',
          texte:
            'メッセージが、削除されるページ数と、残るページ数を知らせます。指定すると、ドキュメント全体が消えてしまう場合は、メッセージで警告され、ボタンは無効のままです。',
        },
        {
          titre: '「ページを削除」をクリックする',
          texte:
            'VellumPDFは、残すページだけで、元の順序のまま、ドキュメントを再構築します。そのままダウンロードできます。',
        },
      ],
      note:
        'ダウンロードされるファイルは、元の名前の後ろに「-pages-supprimees」が付きます。インターフェースの言語は関係ありません。',
    },
    uk: {
      titre: 'Як видалити сторінки з PDF, крок за кроком',
      intro:
        'Видалення сторінок прибирає вибір із документа й зберігає решту в початковому порядку.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба змінити',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Кількість сторінок зʼявляється одразу після відкриття.',
        },
        {
          titre: 'Введіть сторінки, які треба прибрати',
          texte:
            'Поле «Сторінки для видалення» приймає окремі номери та діапазони, розділені комами, наприклад «1, 3, 5-8». Ви також можете натискати на мініатюри сторінок: поле заповниться саме, а Shift+клік вибирає цілий діапазон.',
        },
        {
          titre: 'Прочитайте підсумок, перш ніж продовжити',
          texte:
            'Повідомлення вказує, скільки сторінок буде видалено й скільки залишиться. Якщо вибір стер би весь документ, повідомлення про це зʼявляється, а кнопка залишається неактивною.',
        },
        {
          titre: 'Натисніть «Видалити сторінки»',
          texte:
            'VellumPDF відтворює документ лише зі збереженими сторінками, у їхньому початковому порядку, готовий до завантаження.',
        },
      ],
      note:
        'Завантажений файл має початкову назву, за якою йде «-pages-supprimees», незалежно від мови інтерфейсу.',
    },
    ko: {
      titre: 'PDF에서 페이지를 삭제하는 방법, 단계별 안내',
      intro:
        '페이지 삭제는 선택한 페이지를 문서에서 제거하고 나머지는 원래 순서를 유지합니다.',
      steps: [
        {
          titre: '수정할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 열리는 즉시 페이지 수가 표시됩니다.',
        },
        {
          titre: '제거할 페이지를 입력하세요',
          texte:
            '「삭제할 페이지」 입력란은 쉼표로 구분한 낱개 번호와 범위를 받습니다. 예: 「1, 3, 5-8」. 페이지 축소판을 클릭해도 되며, 입력란이 저절로 채워지고 Shift+클릭으로 범위 전체를 선택할 수 있습니다.',
        },
        {
          titre: '계속하기 전에 요약을 읽어 보세요',
          texte:
            '메시지가 삭제될 페이지 수와 남을 페이지 수를 알려 줍니다. 선택하면 문서 전체가 지워지게 될 경우 메시지가 경고하며 버튼은 계속 비활성화됩니다.',
        },
        {
          titre: '「페이지 삭제」를 클릭하세요',
          texte:
            'VellumPDF가 유지되는 페이지만으로 원래 순서대로 문서를 다시 만들어 내려받을 수 있게 합니다.',
        },
      ],
      note:
        '내려받은 파일은 인터페이스 언어와 관계없이 원래 이름 뒤에 「-pages-supprimees」가 붙은 이름을 갖습니다.',
    },
    ru: {
      titre: 'Как удалить страницы из PDF, шаг за шагом',
      intro:
        'Удаление страниц убирает выбранные страницы из документа, а остальные сохраняет в исходном порядке.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно изменить',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Число страниц отображается сразу после открытия.',
        },
        {
          titre: 'Введите страницы, которые нужно убрать',
          texte:
            'Поле «Страницы для удаления» принимает отдельные номера и диапазоны через запятую, например «1, 3, 5-8». Можно также нажимать на миниатюры страниц: поле заполнится само, а Shift+щелчок выбирает целый диапазон.',
        },
        {
          titre: 'Прочтите сводку, прежде чем продолжить',
          texte:
            'Сообщение показывает, сколько страниц будет удалено и сколько останется. Если выбор стёр бы весь документ, сообщение об этом предупредит, а кнопка останется неактивной.',
        },
        {
          titre: 'Нажмите «Удалить страницы»',
          texte:
            'VellumPDF заново собирает документ только из оставшихся страниц в их исходном порядке, готовый к скачиванию.',
        },
      ],
      note:
        'Скачанный файл носит исходное имя с добавлением «-pages-supprimees», на каком бы языке ни был интерфейс.',
    },
    zh: {
      titre: '如何删除 PDF 中的页面，一步一步来',
      intro:
        '删除页面会从文档中移除所选的内容，其余部分保持其原有的顺序。',
      steps: [
        {
          titre: '放入要修改的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。打开时就会显示页数。',
        },
        {
          titre: '输入要移除的页面',
          texte:
            '“要删除的页面”输入框接受单独的页码和页码范围，用逗号分隔，例如“1, 3, 5-8”。您也可以点击页面的缩略图：输入框会自动填好，按住 Shift 点击，可选择一整段页面。',
        },
        {
          titre: '继续之前，先看一下摘要',
          texte:
            '一条消息会说明将删除多少页，以及会剩下多少页。如果所选内容会把整个文档都删光，会有消息提示，并且按钮保持禁用。',
        },
        {
          titre: '点击“删除页面”',
          texte:
            'VellumPDF 会用保留的页面重建文档，保持其原有的顺序，随时可以下载。',
        },
      ],
      note:
        '无论界面是什么语言，下载的文件都使用原始名称，后面加上“-pages-supprimees”。',
    },
    pl: {
      titre: 'Jak usunąć strony z pliku PDF, krok po kroku',
      intro:
        'Usuwanie stron odrzuca wybrane strony z dokumentu i zachowuje resztę w oryginalnej kolejności.',
      steps: [
        {
          titre: 'Upuść plik PDF do zmiany',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Liczba stron pojawia się zaraz po otwarciu.',
        },
        {
          titre: 'Wpisz strony do usunięcia',
          texte:
            'Pole „Strony do usunięcia” akceptuje pojedyncze numery i zakresy oddzielone przecinkami, na przykład „1, 3, 5-8”. Możesz też kliknąć miniatury stron: pole wypełni się samo, a Shift+klik wybiera cały zakres.',
        },
        {
          titre: 'Przeczytaj podsumowanie przed kontynuacją',
          texte:
            'Komunikat informuje, ile stron zostanie usuniętych i ile pozostanie. Jeśli wybór usunąłby cały dokument, pojawia się ostrzeżenie, a przycisk pozostaje wyłączony.',
        },
        {
          titre: 'Kliknij „Usuń strony”',
          texte:
            'VellumPDF odbudowuje dokument tylko z zachowanych stron, w oryginalnej kolejności, gotowy do pobrania.',
        },
      ],
      note:
        'Pobrany plik nosi oryginalną nazwę, po której następuje „-pages-supprimees”, niezależnie od języka interfejsu.',
    },
    tr: {
      titre: 'Bir PDF’ten sayfalar nasıl silinir, adım adım',
      intro:
        'Sayfa silme, belgeden bir seçimi çıkarır ve geri kalanını özgün sırasında korur.',
      steps: [
        {
          titre: 'Değiştirilecek PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Sayfa sayısı açılır açılmaz görüntülenir.',
        },
        {
          titre: 'Çıkarılacak sayfaları girin',
          texte:
            '«Silinecek sayfalar» alanı, virgülle ayrılmış tek numaraları ve aralıkları kabul eder, örneğin «1, 3, 5-8». Sayfa küçük resimlerine de tıklayabilirsiniz: alan kendiliğinden dolar, Shift+tıklama ise bütün bir aralığı seçer.',
        },
        {
          titre: 'Devam etmeden önce özeti okuyun',
          texte:
            'Bir mesaj, kaç sayfanın silineceğini ve kaç sayfanın kalacağını bildirir. Seçim belgenin tamamını silecekse bir mesaj bunu bildirir ve düğme devre dışı kalır.',
        },
        {
          titre: '«Sayfaları Sil» düğmesine tıklayın',
          texte:
            'VellumPDF, yalnızca korunan sayfalarla, özgün sıralarında, indirilmeye hazır belgeyi yeniden oluşturur.',
        },
      ],
      note:
        'İndirilen dosya, arayüz dili ne olursa olsun, özgün adın ardından «-pages-supprimees» ekini taşır.',
    },
    id: {
      titre: 'Cara menghapus halaman dari PDF, langkah demi langkah',
      intro:
        'Menghapus halaman menyingkirkan sekumpulan halaman terpilih dari dokumen dan mempertahankan sisanya sesuai urutan aslinya.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diubah',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Jumlah halaman ditampilkan segera setelah dibuka.',
        },
        {
          titre: 'Masukkan halaman yang ingin dihapus',
          texte:
            'Kolom «Halaman yang dihapus» menerima nomor tunggal dan rentang dipisahkan koma, misalnya «1, 3, 5-8». Anda juga dapat mengklik miniatur halaman: kolomnya terisi otomatis, dan Shift+klik memilih seluruh rentang.',
        },
        {
          titre: 'Baca ringkasan sebelum melanjutkan',
          texte:
            'Sebuah pesan mengumumkan berapa halaman yang akan dihapus dan berapa yang akan tersisa. Jika pilihan akan menghapus seluruh dokumen, sebuah pesan menandakannya dan tombolnya tetap dinonaktifkan.',
        },
        {
          titre: 'Klik «Hapus halaman»',
          texte:
            'VellumPDF membangun ulang dokumen hanya dengan halaman yang dipertahankan, sesuai urutan aslinya, siap diunduh.',
        },
      ],
      note:
        'Berkas yang diunduh menyandang nama asli diikuti «-pages-supprimees», apa pun bahasa antarmukanya.',
    },
    nl: {
      titre: 'Hoe u pagina’s uit een PDF verwijdert, stap voor stap',
      intro:
        'Pagina’s verwijderen haalt een selectie uit het document en behoudt de rest in de oorspronkelijke volgorde.',
      steps: [
        {
          titre: 'Sleep de aan te passen PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Het aantal pagina’s verschijnt zodra het bestand is geopend.',
        },
        {
          titre: 'Voer de te verwijderen pagina’s in',
          texte:
            'Het veld «Te verwijderen pagina’s» accepteert losse nummers en bereiken gescheiden door komma’s, bijvoorbeeld «1, 3, 5-8». U kunt ook op de miniaturen van de pagina’s klikken: het veld vult zichzelf in, en Shift+klik selecteert een heel bereik.',
        },
        {
          titre: 'Lees de samenvatting voordat u doorgaat',
          texte:
            'Een melding geeft aan hoeveel pagina’s worden verwijderd en hoeveel er overblijven. Zou de selectie het hele document wissen, dan verschijnt een waarschuwing en blijft de knop uitgeschakeld.',
        },
        {
          titre: 'Klik op «Pagina’s verwijderen»',
          texte:
            'VellumPDF bouwt het document opnieuw op, alleen met de behouden pagina’s, in de oorspronkelijke volgorde, klaar om te downloaden.',
        },
      ],
      note:
        'Het gedownloade bestand krijgt de oorspronkelijke naam gevolgd door «-pages-supprimees», ongeacht de taal van de interface.',
    },
    vi: {
      titre: 'Cách xóa trang khỏi PDF, từng bước một',
      intro:
        'Xóa trang loại bỏ một số trang được chọn khỏi tài liệu và giữ nguyên phần còn lại theo đúng thứ tự gốc.',
      steps: [
        {
          titre: 'Thả PDF cần chỉnh sửa vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Số trang hiện ra ngay khi mở tệp.',
        },
        {
          titre: 'Nhập các trang cần xóa',
          texte:
            'Ô «Trang cần xóa» chấp nhận số lẻ và các khoảng ngăn cách bằng dấu phẩy, ví dụ «1, 3, 5-8». Bạn cũng có thể nhấp vào hình thu nhỏ của các trang: ô nhập sẽ tự điền, và Shift+nhấp chọn cả một khoảng.',
        },
        {
          titre: 'Đọc phần tóm tắt trước khi tiếp tục',
          texte:
            'Một thông báo cho biết sẽ xóa bao nhiêu trang và còn lại bao nhiêu trang. Nếu lựa chọn sẽ xóa hết toàn bộ tài liệu, một thông báo sẽ báo điều đó và nút vẫn bị vô hiệu hóa.',
        },
        {
          titre: 'Nhấp «Xóa các trang»',
          texte:
            'VellumPDF dựng lại tài liệu chỉ với các trang được giữ lại, theo đúng thứ tự gốc, sẵn sàng tải xuống.',
        },
      ],
      note:
        'Tệp tải xuống mang tên gốc kèm theo «-pages-supprimees», bất kể ngôn ngữ giao diện là gì.',
    },
  },

  organiser: {
    fr: {
      titre: 'Comment réorganiser les pages d’un PDF, étape par étape',
      intro:
        'Organiser affiche chaque page en vignette pour la déplacer ou la supprimer visuellement, avant d’exporter le résultat.',
      steps: [
        {
          titre: 'Déposez le PDF à réorganiser',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Une vignette apparaît pour chaque page, générée progressivement.',
        },
        {
          titre: 'Déplacez, tournez, complétez',
          texte:
            'Faites glisser une vignette à sa nouvelle place, ou utilisez ses deux flèches. « Inverser l’ordre » retourne le document entier ; le bouton de rotation tourne une page d’un quart de tour, et le bouton d’ajout insère une page blanche après elle. La tuile « Ajouter un PDF » ajoute à la fin les pages d’un autre document.',
        },
        {
          titre: 'Marquez les pages à écarter',
          texte:
            'Un clic sur la corbeille grise la vignette et la marque comme supprimée, sans effacer immédiatement la page. Un second clic sur la vignette la restaure.',
        },
        {
          titre: 'Cliquez sur « Exporter N pages »',
          texte:
            'Le bouton indique le nombre de pages conservées et reste désactivé si toutes les pages sont marquées comme supprimées. VellumPDF reconstruit le document dans l’ordre affiché, sans les pages écartées.',
        },
      ],
      note:
        'Si les vignettes ne se génèrent pas (fichier abîmé), la réorganisation et l’export restent possibles : seul l’aperçu manque.',
    },
    de: {
      titre: 'PDF-Seiten neu anordnen: Schritt für Schritt',
      intro:
        'Organisieren zeigt jede Seite als Miniatur, um sie visuell zu verschieben oder zu löschen, bevor Sie das Ergebnis exportieren.',
      steps: [
        {
          titre: 'Legen Sie das neu anzuordnende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Für jede Seite erscheint nach und nach eine Miniatur.',
        },
        {
          titre: 'Verschieben, drehen, ergänzen',
          texte:
            'Ziehen Sie eine Miniatur an ihren neuen Platz oder verwenden Sie ihre beiden Pfeile. «Reihenfolge umkehren» dreht das ganze Dokument um; der Drehknopf dreht eine Seite um eine Vierteldrehung, und der Einfügeknopf setzt danach eine Leerseite ein. Die Kachel «PDF hinzufügen» fügt am Ende die Seiten eines anderen Dokuments an.',
        },
        {
          titre: 'Markieren Sie die auszuschliessenden Seiten',
          texte:
            'Ein Klick auf den Papierkorb graut die Miniatur aus und markiert sie als gelöscht, ohne die Seite sofort zu entfernen. Ein zweiter Klick auf die Miniatur stellt sie wieder her.',
        },
        {
          titre: 'Klicken Sie auf «Exportieren (N Seiten)»',
          texte:
            'Der Button zeigt die Anzahl der behaltenen Seiten an und bleibt deaktiviert, wenn alle Seiten als gelöscht markiert sind. VellumPDF baut das Dokument in der angezeigten Reihenfolge neu auf, ohne die ausgeschlossenen Seiten.',
        },
      ],
      note:
        'Werden die Miniaturen nicht erzeugt (beschädigte Datei), bleiben Neuanordnen und Export trotzdem möglich: Es fehlt nur die Vorschau.',
    },
    it: {
      titre: 'Come riordinare le pagine di un PDF, passo dopo passo',
      intro:
        'Organizzare mostra ogni pagina in miniatura per spostarla o eliminarla visivamente, prima di esportare il risultato.',
      steps: [
        {
          titre: 'Depositi il PDF da riordinare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Per ogni pagina compare progressivamente una miniatura.',
        },
        {
          titre: 'Sposti, ruoti, completi',
          texte:
            'Trascini una miniatura al suo nuovo posto, oppure usi le sue due frecce. «Invertire l’ordine» capovolge l’intero documento; il pulsante di rotazione ruota una pagina di un quarto di giro e quello di aggiunta inserisce una pagina bianca dopo di essa. Il riquadro «Aggiungi un PDF» aggiunge alla fine le pagine di un altro documento.',
        },
        {
          titre: 'Contrassegni le pagine da escludere',
          texte:
            'Un clic sul cestino rende grigia la miniatura e la contrassegna come eliminata, senza togliere subito la pagina. Un secondo clic sulla miniatura la ripristina.',
        },
        {
          titre: 'Clicchi su «Esporta N pagine»',
          texte:
            'Il pulsante indica il numero di pagine conservate e resta disattivato se tutte le pagine sono contrassegnate come eliminate. VellumPDF ricostruisce il documento nell’ordine mostrato, senza le pagine escluse.',
        },
      ],
      note:
        'Se le miniature non vengono generate (file danneggiato), riordinare ed esportare restano comunque possibili: manca solo l’anteprima.',
    },
    en: {
      titre: 'How to reorder the pages of a PDF, step by step',
      intro:
        'Organizing shows every page as a thumbnail so you can move or delete it visually, before exporting the result.',
      steps: [
        {
          titre: 'Drop in the PDF to reorganize',
          texte:
            'Drag the file onto the drop area, or click to browse for it. A thumbnail appears for each page, generated progressively.',
        },
        {
          titre: 'Move, rotate, add',
          texte:
            'Drag a thumbnail to its new place, or use its two arrows. “Reverse the order” flips the whole document; the rotate button turns a page a quarter turn, and the add button inserts a blank page after it. The “Add a PDF” tile appends the pages of another document.',
        },
        {
          titre: 'Mark the pages to leave out',
          texte:
            'Clicking the trash icon greys out the thumbnail and marks it as deleted, without removing the page right away. Clicking the thumbnail again restores it.',
        },
        {
          titre: 'Click “Export N pages”',
          texte:
            'The button shows how many pages are kept and stays disabled if every page is marked as deleted. VellumPDF rebuilds the document in the order shown, leaving out the discarded pages.',
        },
      ],
      note:
        'If the thumbnails fail to generate (a damaged file), reordering and exporting still work — only the preview is missing.',
    },
    es: {
      titre: 'Cómo reordenar las páginas de un PDF, paso a paso',
      intro:
        'Organizar muestra cada página en miniatura para moverla o eliminarla visualmente, antes de exportar el resultado.',
      steps: [
        {
          titre: 'Suelte el PDF a reorganizar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. Aparece una miniatura para cada página, generada progresivamente.',
        },
        {
          titre: 'Mueva, gire, complete',
          texte:
            'Arrastre una miniatura a su nuevo lugar, o use sus dos flechas. «Invertir el orden» da la vuelta al documento entero; el botón de giro gira una página un cuarto de vuelta, y el botón de añadir inserta una página en blanco después de ella. El recuadro «Añadir un PDF» añade al final las páginas de otro documento.',
        },
        {
          titre: 'Marque las páginas a descartar',
          texte:
            'Un clic en la papelera pone en gris la miniatura y la marca como eliminada, sin borrar la página de inmediato. Un segundo clic en la miniatura la restaura.',
        },
        {
          titre: 'Haga clic en «Exportar N páginas»',
          texte:
            'El botón indica el número de páginas conservadas y permanece desactivado si todas las páginas están marcadas como eliminadas. VellumPDF reconstruye el documento en el orden mostrado, sin las páginas descartadas.',
        },
      ],
      note:
        'Si las miniaturas no se generan (archivo dañado), reorganizar y exportar siguen siendo posibles: solo falta la vista previa.',
    },
    pt: {
      titre: 'Como reordenar as páginas de um PDF, passo a passo',
      intro:
        'Organizar mostra cada página em miniatura para movê-la ou excluí-la visualmente, antes de exportar o resultado.',
      steps: [
        {
          titre: 'Solte o PDF a reorganizar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. Uma miniatura aparece para cada página, gerada aos poucos.',
        },
        {
          titre: 'Mova, gire, complete',
          texte:
            'Arraste uma miniatura para o novo lugar, ou use as duas setas. «Inverter a ordem» vira o documento inteiro; o botão de girar gira uma página um quarto de volta, e o botão de acrescentar insere uma página em branco depois dela. O bloco «Adicionar um PDF» adiciona no fim as páginas de outro documento.',
        },
        {
          titre: 'Marque as páginas a descartar',
          texte:
            'Um clique na lixeira deixa a miniatura em cinza e a marca como excluída, sem apagar a página na hora. Um segundo clique na miniatura a restaura.',
        },
        {
          titre: 'Clique em «Exportar N páginas»',
          texte:
            'O botão indica o número de páginas mantidas e continua desativado se todas as páginas estiverem marcadas como excluídas. O VellumPDF reconstrói o documento na ordem exibida, sem as páginas descartadas.',
        },
      ],
      note:
        'Se as miniaturas não forem geradas (arquivo danificado), reorganizar e exportar continuam possíveis: só falta a pré-visualização.',
    },
    hi: {
      titre: 'PDF के पृष्ठों को दोबारा कैसे व्यवस्थित करें, चरण-दर-चरण',
      intro:
        'व्यवस्थित करना हर पृष्ठ को थंबनेल में दिखाता है, ताकि नतीजा एक्सपोर्ट करने से पहले उसे हिलाया या दृश्य रूप से हटाया जा सके।',
      steps: [
        {
          titre: 'दोबारा व्यवस्थित करने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। हर पृष्ठ के लिए एक थंबनेल दिखता है, जो धीरे-धीरे बनता है।',
        },
        {
          titre: 'हिलाएँ, घुमाएँ, जोड़ें',
          texte:
            'किसी थंबनेल को उसकी नई जगह पर खींचें, या उसके दो तीर इस्तेमाल करें। “क्रम उलटें” पूरे दस्तावेज़ को पलट देता है; घुमाव का बटन किसी पृष्ठ को चौथाई घुमाव देता है, और जोड़ने का बटन उसके बाद एक खाली पृष्ठ डालता है। “PDF जोड़ें” वाला खाना किसी दूसरे दस्तावेज़ के पृष्ठ अंत में जोड़ देता है।',
        },
        {
          titre: 'हटाने वाले पृष्ठों को चिह्नित करें',
          texte:
            'कचरे पर एक क्लिक थंबनेल को धुँधला कर देता है और उसे हटाया हुआ चिह्नित करता है, पृष्ठ को तुरंत मिटाए बिना। थंबनेल पर दूसरा क्लिक उसे वापस ले आता है।',
        },
        {
          titre: '“एक्सपोर्ट करें (N पृष्ठ)” पर क्लिक करें',
          texte:
            'बटन रखे गए पृष्ठों की संख्या बताता है और तब निष्क्रिय रहता है जब सभी पृष्ठ हटाए हुए चिह्नित हों। VellumPDF दस्तावेज़ को दिखाए गए क्रम में, हटाए पृष्ठों के बिना, दोबारा बनाता है।',
        },
      ],
      note:
        'अगर थंबनेल नहीं बनते (खराब फ़ाइल), तब भी दोबारा व्यवस्थित करना और एक्सपोर्ट करना संभव रहता है: सिर्फ़ प्रीव्यू नहीं मिलता।',
    },
    ar: {
      titre: 'كيف تعيد ترتيب صفحات ملف PDF، خطوة بخطوة',
      intro:
        'يعرض التنظيم كل صفحة في صورة مصغّرة لنقلها أو حذفها بصريًا، قبل تصدير النتيجة.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد إعادة ترتيبه',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. تظهر صورة مصغّرة لكل صفحة، تُنشأ تدريجيًا.',
        },
        {
          titre: 'انقل ودوّر وأكمل',
          texte:
            'اسحب صورة مصغّرة إلى مكانها الجديد، أو استخدم سهميها. ويعكس «عكس الترتيب» المستند كله؛ ويدوّر زر التدوير صفحة ربع دورة، ويُدرج زر الإضافة صفحة فارغة بعدها. وتضيف البلاطة «إضافة ملف PDF» في النهاية صفحات مستند آخر.',
        },
        {
          titre: 'علّم الصفحات المراد استبعادها',
          texte:
            'تؤدي النقرة على سلة المهملات إلى تعتيم الصورة المصغّرة ووسمها محذوفة، دون محو الصفحة فورًا. وتعيدها نقرة ثانية على الصورة المصغّرة.',
        },
        {
          titre: 'انقر على «تصدير N صفحات»',
          texte:
            'يبيّن الزر عدد الصفحات المحتفَظ بها، ويبقى معطّلًا إذا وُسمت كل الصفحات محذوفة. ويعيد VellumPDF بناء المستند بالترتيب المعروض، دون الصفحات المستبعدة.',
        },
      ],
      note:
        'إذا تعذّر إنشاء الصور المصغّرة (ملف تالف)، يبقى ممكنًا إعادة الترتيب والتصدير: لا تغيب سوى المعاينة.',
    },
    th: {
      titre: 'วิธีจัดเรียงหน้าของ PDF ใหม่ทีละขั้นตอน',
      intro:
        'การจัดระเบียบแสดงแต่ละหน้าเป็นภาพขนาดย่อ เพื่อย้ายหรือลบด้วยสายตา ก่อนส่งออกผลลัพธ์',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการจัดเรียงใหม่',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก ภาพขนาดย่อจะปรากฏสำหรับแต่ละหน้า สร้างขึ้นทีละน้อย',
        },
        {
          titre: 'ย้าย หมุน เพิ่มเติม',
          texte:
            'ลากภาพขนาดย่อไปยังตำแหน่งใหม่ หรือใช้ลูกศรสองปุ่มของภาพนั้น “กลับลำดับ” พลิกทั้งเอกสาร ปุ่มหมุนหมุนหน้าหนึ่งในสี่รอบ และปุ่มเพิ่มแทรกหน้าว่างต่อจากหน้านั้น ช่อง “เพิ่ม PDF” เพิ่มหน้าของเอกสารอื่นต่อท้าย',
        },
        {
          titre: 'ทำเครื่องหมายหน้าที่ต้องการตัดออก',
          texte:
            'การคลิกถังขยะจะทำให้ภาพขนาดย่อเป็นสีเทาและทำเครื่องหมายว่าลบแล้ว โดยยังไม่ลบหน้านั้นทันที การคลิกภาพขนาดย่อครั้งที่สองจะกู้คืน',
        },
        {
          titre: 'คลิก “ส่งออก N หน้า”',
          texte:
            'ปุ่มแสดงจำนวนหน้าที่เก็บไว้ และจะกดไม่ได้หากทุกหน้าถูกทำเครื่องหมายว่าลบ VellumPDF สร้างเอกสารใหม่ตามลำดับที่แสดง โดยไม่มีหน้าที่ตัดออก',
        },
      ],
      note:
        'หากสร้างภาพขนาดย่อไม่ได้ (ไฟล์เสียหาย) ยังจัดเรียงใหม่และส่งออกได้ เพียงแต่ไม่มีตัวอย่าง',
    },
    ja: {
      titre: 'PDFのページを並べ替える手順',
      intro:
        'ページの整理は、各ページをサムネイルで表示し、結果を書き出す前に、見ながら移動や削除ができます。',
      steps: [
        {
          titre: '並べ替えたいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。各ページのサムネイルが、少しずつ作られて表示されます。',
        },
        {
          titre: '移動し、回転し、補う',
          texte:
            'サムネイルを新しい位置にドラッグするか、2つの矢印を使います。「順序を逆にする」は、ドキュメント全体をひっくり返します。回転ボタンは、1ページを90度回し、追加ボタンは、そのあとに白紙のページを挿入します。「PDFを追加」のブロックは、別のドキュメントのページを、末尾に追加します。',
        },
        {
          titre: '捨てるページに印を付ける',
          texte:
            'ごみ箱を1回クリックすると、サムネイルが灰色になり、削除対象の印が付きます。ページは、すぐには消えません。サムネイルをもう一度クリックすると、元に戻ります。',
        },
        {
          titre: '「書き出す（Nページ）」をクリックする',
          texte:
            'ボタンには、残すページ数が示され、すべてのページが削除対象になっている場合は、無効のままです。VellumPDFは、表示された順序で、捨てたページを除いて、ドキュメントを再構築します。',
        },
      ],
      note:
        'サムネイルが作れなくても（ファイルが破損しているなど）、並べ替えと書き出しはできます。プレビューだけが、なくなります。',
    },
    uk: {
      titre: 'Як змінити порядок сторінок PDF, крок за кроком',
      intro:
        'Впорядкування показує кожну сторінку мініатюрою, щоб візуально перемістити чи видалити її перед експортом результату.',
      steps: [
        {
          titre: 'Перетягніть PDF, у якому треба змінити порядок',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Для кожної сторінки зʼявляється мініатюра, що створюється поступово.',
        },
        {
          titre: 'Переміщуйте, повертайте, доповнюйте',
          texte:
            'Перетягніть мініатюру на нове місце або скористайтеся її двома стрілками. «Змінити порядок на зворотний» перевертає весь документ; кнопка повороту повертає сторінку на чверть оберту, а кнопка додавання вставляє після неї порожню сторінку. Плитка «Додати PDF» додає наприкінці сторінки іншого документа.',
        },
        {
          titre: 'Позначте сторінки, які треба відкинути',
          texte:
            'Натискання на кошик робить мініатюру сірою й позначає її як видалену, не стираючи сторінку негайно. Друге натискання на мініатюру відновлює її.',
        },
        {
          titre: 'Натисніть «Експортувати N сторінок»',
          texte:
            'Кнопка вказує кількість збережених сторінок і залишається неактивною, якщо всі сторінки позначено як видалені. VellumPDF відтворює документ у показаному порядку, без відкинутих сторінок.',
        },
      ],
      note:
        'Якщо мініатюри не створюються (пошкоджений файл), зміна порядку й експорт залишаються можливими: бракує лише попереднього перегляду.',
    },
    ko: {
      titre: 'PDF의 페이지 순서를 바꾸는 방법, 단계별 안내',
      intro:
        '페이지 정리는 결과를 내보내기 전에 각 페이지를 축소판으로 보여 주어 눈으로 보면서 옮기거나 삭제할 수 있게 합니다.',
      steps: [
        {
          titre: '다시 정리할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 각 페이지의 축소판이 차례로 만들어져 나타납니다.',
        },
        {
          titre: '옮기고, 회전하고, 보충하세요',
          texte:
            '축소판을 새 위치로 끌거나 화살표 두 개를 사용하세요. 「순서 뒤집기」는 문서 전체를 뒤집고, 회전 버튼은 페이지를 90도 돌리며, 추가 버튼은 그 뒤에 빈 페이지를 삽입합니다. 「PDF 추가」 블록은 다른 문서의 페이지를 끝에 추가합니다.',
        },
        {
          titre: '버릴 페이지를 표시하세요',
          texte:
            '휴지통을 한 번 클릭하면 축소판이 회색이 되며 삭제로 표시되지만 페이지가 바로 지워지지는 않습니다. 축소판을 한 번 더 클릭하면 복원됩니다.',
        },
        {
          titre: '「N페이지 내보내기」를 클릭하세요',
          texte:
            '버튼에는 유지되는 페이지 수가 표시되며, 모든 페이지가 삭제로 표시되어 있으면 비활성화된 채로 남습니다. VellumPDF가 버려진 페이지를 뺀, 화면에 표시된 순서대로 문서를 다시 만듭니다.',
        },
      ],
      note:
        '축소판이 만들어지지 않더라도(손상된 파일) 순서 바꾸기와 내보내기는 가능합니다. 미리보기만 없을 뿐입니다.',
    },
    ru: {
      titre: 'Как изменить порядок страниц в PDF, шаг за шагом',
      intro:
        '«Упорядочить страницы» показывает каждую страницу миниатюрой, чтобы переместить или удалить её наглядно, прежде чем экспортировать результат.',
      steps: [
        {
          titre: 'Перетащите PDF, порядок страниц в котором нужно изменить',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Для каждой страницы появляется миниатюра, создаваемая постепенно.',
        },
        {
          titre: 'Перемещайте, поворачивайте, дополняйте',
          texte:
            'Перетащите миниатюру на новое место или используйте две её стрелки. «Обратить порядок» переворачивает весь документ; кнопка поворота поворачивает страницу на четверть оборота, а кнопка добавления вставляет после неё пустую страницу. Плитка «Добавить PDF» добавляет в конец страницы другого документа.',
        },
        {
          titre: 'Отметьте страницы, которые нужно убрать',
          texte:
            'Нажатие на корзину делает миниатюру серой и помечает её как удалённую, не стирая страницу сразу. Повторное нажатие на миниатюру возвращает её.',
        },
        {
          titre: 'Нажмите «Экспортировать»',
          texte:
            'Кнопка показывает число сохраняемых страниц и остаётся неактивной, если все страницы помечены как удалённые. VellumPDF заново собирает документ в показанном порядке, без убранных страниц.',
        },
      ],
      note:
        'Если миниатюры не создаются (файл повреждён), изменить порядок и экспортировать всё равно можно: недоступен только предварительный просмотр.',
    },
    zh: {
      titre: '如何重新整理 PDF 的页面，一步一步来',
      intro:
        '整理会把每一页显示为缩略图，让您在导出结果之前，通过可视化的方式移动或删除页面。',
      steps: [
        {
          titre: '放入要重新整理的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。每一页都会出现一张缩略图，逐步生成。',
        },
        {
          titre: '移动、旋转、补充',
          texte:
            '把缩略图拖到新的位置，或使用它的两个箭头。“反转顺序”会把整个文档倒过来；旋转按钮会把一页旋转四分之一圈，添加按钮会在它之后插入一张空白页。“添加 PDF”磁贴会把另一个文档的页面添加到末尾。',
        },
        {
          titre: '标记要舍弃的页面',
          texte:
            '点击垃圾桶，会把缩略图变灰，并标记为已删除，但不会立即清除该页。再点击一次缩略图，就能恢复它。',
        },
        {
          titre: '点击“导出 N 页”',
          texte:
            '按钮会显示保留的页数；如果所有页面都被标记为已删除，则保持禁用。VellumPDF 会按所显示的顺序重建文档，不含被舍弃的页面。',
        },
      ],
      note:
        '如果缩略图无法生成（文件损坏），仍然可以重新整理和导出：只是缺少预览。',
    },
    pl: {
      titre: 'Jak zmienić kolejność stron w pliku PDF, krok po kroku',
      intro:
        'Porządkowanie pokazuje każdą stronę w miniaturze, aby wizualnie ją przenieść lub usunąć, przed wyeksportowaniem wyniku.',
      steps: [
        {
          titre: 'Upuść plik PDF do uporządkowania',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Miniatura pojawia się dla każdej strony, generowana stopniowo.',
        },
        {
          titre: 'Przenoś, obracaj, uzupełniaj',
          texte:
            'Przeciągnij miniaturę w nowe miejsce albo użyj dwóch strzałek. „Odwróć kolejność” obraca cały dokument; przycisk obrotu obraca stronę o ćwierć obrotu, a przycisk dodawania wstawia pustą stronę po niej. Blok „Dodaj plik PDF” dołącza na końcu strony innego dokumentu.',
        },
        {
          titre: 'Oznacz strony do odrzucenia',
          texte:
            'Kliknięcie kosza wyszarza miniaturę i oznacza ją jako usuniętą, nie usuwając strony od razu. Drugie kliknięcie miniatury ją przywraca.',
        },
        {
          titre: 'Kliknij „Eksportuj N stron”',
          texte:
            'Przycisk wskazuje liczbę zachowanych stron i pozostaje wyłączony, jeśli wszystkie strony są oznaczone jako usunięte. VellumPDF odbudowuje dokument w wyświetlonej kolejności, bez odrzuconych stron.',
        },
      ],
      note:
        'Jeśli miniatury się nie wygenerują (uszkodzony plik), porządkowanie i eksportowanie nadal są możliwe: brakuje jedynie podglądu.',
    },
    tr: {
      titre: 'Bir PDF’in sayfaları nasıl yeniden düzenlenir, adım adım',
      intro:
        'Düzenle, sonucu dışa aktarmadan önce her sayfayı küçük resim olarak gösterir; böylece sayfaları görsel olarak taşıyabilir veya silebilirsiniz.',
      steps: [
        {
          titre: 'Yeniden düzenlenecek PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Her sayfa için, aşamalı olarak oluşturulan bir küçük resim belirir.',
        },
        {
          titre: 'Taşıyın, döndürün, tamamlayın',
          texte:
            'Bir küçük resmi yeni yerine sürükleyin veya iki okunu kullanın. «Sırayı ters çevir» belgenin tamamını tersine çevirir; döndürme düğmesi bir sayfayı çeyrek tur döndürür, ekleme düğmesi ise ondan sonra boş bir sayfa ekler. «Bir PDF ekle» kutusu, başka bir belgenin sayfalarını sona ekler.',
        },
        {
          titre: 'Bırakılacak sayfaları işaretleyin',
          texte:
            'Çöp kutusuna tıklamak, sayfayı hemen silmeden küçük resmi grileştirir ve onu silinmiş olarak işaretler. Küçük resme ikinci kez tıklamak onu geri getirir.',
        },
        {
          titre: '«N Sayfayı Dışa Aktar» düğmesine tıklayın',
          texte:
            'Düğme, korunan sayfa sayısını gösterir ve tüm sayfalar silinmiş olarak işaretliyse devre dışı kalır. VellumPDF, belgeyi gösterilen sırayla, bırakılan sayfalar olmadan yeniden oluşturur.',
        },
      ],
      note:
        'Küçük resimler oluşmazsa (bozuk bir dosya), yeniden düzenleme ve dışa aktarma yine de mümkündür: yalnızca önizleme eksik kalır.',
    },
    id: {
      titre: 'Cara menyusun ulang halaman PDF, langkah demi langkah',
      intro:
        'Menyusun menampilkan setiap halaman sebagai miniatur untuk dipindahkan atau dihapus secara visual, sebelum hasilnya diekspor.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin disusun ulang',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Sebuah miniatur muncul untuk setiap halaman, dihasilkan secara bertahap.',
        },
        {
          titre: 'Pindahkan, putar, lengkapi',
          texte:
            'Seret miniatur ke posisi barunya, atau gunakan kedua panahnya. «Balik urutan» membalik seluruh dokumen; tombol rotasi memutar satu halaman seperempat putaran, dan tombol tambah menyisipkan halaman kosong setelahnya. Ubin «Tambahkan PDF» menambahkan halaman dari dokumen lain di akhir.',
        },
        {
          titre: 'Tandai halaman yang akan disingkirkan',
          texte:
            'Klik pada tempat sampah membuat miniatur berwarna abu-abu dan menandainya sebagai dihapus, tanpa langsung menghapus halamannya. Klik kedua pada miniatur itu memulihkannya.',
        },
        {
          titre: 'Klik «Ekspor N halaman»',
          texte:
            'Tombol menunjukkan jumlah halaman yang dipertahankan dan tetap dinonaktifkan jika semua halaman ditandai sebagai dihapus. VellumPDF membangun ulang dokumen sesuai urutan yang ditampilkan, tanpa halaman yang disingkirkan.',
        },
      ],
      note:
        'Jika miniatur tidak muncul (berkas rusak), penyusunan ulang dan ekspor tetap dapat dilakukan: hanya pratinjaunya yang tidak ada.',
    },
    nl: {
      titre: 'Hoe u de pagina’s van een PDF opnieuw ordent, stap voor stap',
      intro:
        'Ordenen toont elke pagina als miniatuur, zodat u ze visueel kunt verplaatsen of verwijderen voordat u het resultaat exporteert.',
      steps: [
        {
          titre: 'Sleep de te ordenen PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Voor elke pagina verschijnt een miniatuur, geleidelijk gegenereerd.',
        },
        {
          titre: 'Verplaats, draai, vul aan',
          texte:
            'Sleep een miniatuur naar de nieuwe plek, of gebruik de twee pijlen. «Volgorde omkeren» keert het hele document om; de draaiknop draait een pagina een kwartslag, en de toevoegknop voegt er een lege pagina na in. Het blok «Een PDF toevoegen» voegt de pagina’s van een ander document aan het einde toe.',
        },
        {
          titre: 'Markeer de te verwijderen pagina’s',
          texte:
            'Een klik op de prullenbak zet de miniatuur op grijs en markeert de pagina als verwijderd, zonder de pagina meteen te wissen. Een tweede klik op de miniatuur herstelt ze.',
        },
        {
          titre: 'Klik op «N pagina’s exporteren»',
          texte:
            'De knop toont het aantal behouden pagina’s en blijft uitgeschakeld als alle pagina’s als verwijderd zijn gemarkeerd. VellumPDF bouwt het document opnieuw op in de weergegeven volgorde, zonder de verwijderde pagina’s.',
        },
      ],
      note:
        'Worden de miniaturen niet gegenereerd (beschadigd bestand), dan blijven ordenen en exporteren mogelijk: alleen de voorvertoning ontbreekt.',
    },
    vi: {
      titre: 'Cách sắp xếp lại trang PDF, từng bước một',
      intro:
        'Sắp xếp hiển thị mỗi trang dưới dạng hình thu nhỏ để bạn di chuyển hoặc xóa một cách trực quan, trước khi xuất kết quả.',
      steps: [
        {
          titre: 'Thả PDF cần sắp xếp lại vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Một hình thu nhỏ xuất hiện cho mỗi trang, được tạo dần dần.',
        },
        {
          titre: 'Di chuyển, xoay, bổ sung',
          texte:
            'Kéo một hình thu nhỏ đến vị trí mới, hoặc dùng hai mũi tên của nó. «Đảo ngược thứ tự» lật toàn bộ tài liệu; nút xoay xoay một trang một phần tư vòng, và nút thêm chèn một trang trắng ngay sau nó. Ô «Thêm một PDF» thêm vào cuối các trang của một tài liệu khác.',
        },
        {
          titre: 'Đánh dấu các trang cần loại bỏ',
          texte:
            'Nhấp vào thùng rác làm mờ hình thu nhỏ và đánh dấu nó là đã xóa, mà không xóa ngay lập tức. Nhấp lần thứ hai vào hình thu nhỏ sẽ khôi phục nó.',
        },
        {
          titre: 'Nhấp «Xuất N trang»',
          texte:
            'Nút cho biết số trang được giữ lại và vẫn bị vô hiệu hóa nếu tất cả các trang đều bị đánh dấu xóa. VellumPDF dựng lại tài liệu theo thứ tự hiển thị, không có các trang đã loại bỏ.',
        },
      ],
      note:
        'Nếu hình thu nhỏ không tạo được (tệp bị hỏng), việc sắp xếp lại và xuất tài liệu vẫn thực hiện được: chỉ thiếu phần xem trước.',
    },
  },

  pivoter: {
    fr: {
      titre: 'Comment pivoter un PDF, étape par étape',
      intro:
        'Pivoter tourne les pages d’un document par pas de 90°, toutes ensemble ou seulement celles que vous choisissez.',
      steps: [
        {
          titre: 'Déposez le PDF à pivoter',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Des vignettes apparaissent pour chaque page.',
        },
        {
          titre: 'Choisissez l’angle de rotation',
          texte:
            'Trois options sont proposées : 90° dans un sens, 180°, ou 90° dans l’autre. L’angle choisi s’ajoute à la rotation déjà présente sur la page, il ne la remplace pas.',
        },
        {
          titre: 'Indiquez les pages concernées',
          texte:
            'Cliquez sur les vignettes des pages voulues, ou remplissez le champ « Pages à pivoter » : vide pour tout le document, ou une plage comme « 1-3, 5, 8-10 ». Le filtre « Pages concernées » limite ensuite la rotation aux pages en portrait, en paysage, paires ou impaires, et une ligne indique combien de pages seront pivotées.',
        },
        {
          titre: 'Cliquez sur « Appliquer la rotation »',
          texte:
            'VellumPDF enregistre la nouvelle orientation dans le document, sans redessiner les pages : le texte reste du texte, les images gardent leur résolution.',
        },
      ],
      note:
        'Le bouton « Appliquer la rotation » reste désactivé tant qu’aucune page valide n’est ciblée ; un champ resté vide vise par défaut l’ensemble du document.',
    },
    de: {
      titre: 'PDF drehen: Schritt für Schritt',
      intro:
        'Drehen dreht die Seiten eines Dokuments in 90°-Schritten, alle zusammen oder nur die von Ihnen gewählten.',
      steps: [
        {
          titre: 'Legen Sie das zu drehende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Für jede Seite erscheint eine Miniatur.',
        },
        {
          titre: 'Wählen Sie den Drehwinkel',
          texte:
            'Drei Optionen stehen zur Wahl: 90° in eine Richtung, 180°, oder 90° in die andere. Der gewählte Winkel wird zur bereits vorhandenen Drehung der Seite addiert, statt sie zu ersetzen.',
        },
        {
          titre: 'Geben Sie die betroffenen Seiten an',
          texte:
            'Klicken Sie auf die Miniaturen der gewünschten Seiten oder füllen Sie das Feld «Zu drehende Seiten» aus: leer für das ganze Dokument oder ein Bereich wie «1-3, 5, 8-10». Der Filter «Betroffene Seiten» beschränkt die Drehung dann auf Hochformat-, Querformat-, gerade oder ungerade Seiten, und eine Zeile zeigt, wie viele Seiten gedreht werden.',
        },
        {
          titre: 'Klicken Sie auf «Drehung anwenden»',
          texte:
            'VellumPDF speichert die neue Ausrichtung im Dokument, ohne die Seiten neu zu zeichnen: Der Text bleibt Text, die Bilder behalten ihre Auflösung.',
        },
      ],
      note:
        'Der Button «Drehung anwenden» bleibt deaktiviert, solange keine gültige Seite anvisiert ist; ein leer gelassenes Feld zielt standardmässig auf das ganze Dokument.',
    },
    it: {
      titre: 'Come ruotare un PDF, passo dopo passo',
      intro:
        'Ruotare gira le pagine di un documento a passi di 90°, tutte insieme o solo quelle scelte da Lei.',
      steps: [
        {
          titre: 'Depositi il PDF da ruotare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Per ogni pagina compare una miniatura.',
        },
        {
          titre: 'Scelga l’angolo di rotazione',
          texte:
            'Sono proposte tre opzioni: 90° in un verso, 180°, o 90° nell’altro. L’angolo scelto si somma alla rotazione già presente sulla pagina, non la sostituisce.',
        },
        {
          titre: 'Indichi le pagine interessate',
          texte:
            'Clicchi sulle miniature delle pagine desiderate, o compili il campo «Pagine da ruotare»: vuoto per tutto il documento, o un intervallo come «1-3, 5, 8-10». Il filtro «Pagine interessate» limita poi la rotazione alle pagine verticali, orizzontali, pari o dispari, e una riga indica quante pagine saranno ruotate.',
        },
        {
          titre: 'Clicchi su «Applica la rotazione»',
          texte:
            'VellumPDF registra il nuovo orientamento nel documento, senza ridisegnare le pagine: il testo resta testo, le immagini mantengono la loro risoluzione.',
        },
      ],
      note:
        'Il pulsante «Applica la rotazione» resta disattivato finché nessuna pagina valida è selezionata; un campo lasciato vuoto punta di default all’intero documento.',
    },
    en: {
      titre: 'How to rotate a PDF, step by step',
      intro:
        'Rotating turns a document’s pages in 90-degree steps, either all of them or only the ones you choose.',
      steps: [
        {
          titre: 'Drop in the PDF to rotate',
          texte:
            'Drag the file onto the drop area, or click to browse for it. A thumbnail appears for every page.',
        },
        {
          titre: 'Choose the rotation angle',
          texte:
            'Three options are offered: 90 degrees one way, 180 degrees, or 90 degrees the other way. The chosen angle adds to whatever rotation the page already has, rather than replacing it.',
        },
        {
          titre: 'Specify which pages are affected',
          texte:
            'Click the thumbnails of the pages you want, or fill in the “Pages to rotate” field: empty for the whole document, or a range such as “1-3, 5, 8-10”. The “Pages affected” filter then limits the rotation to portrait, landscape, even or odd pages, and a line shows how many pages will be rotated.',
        },
        {
          titre: 'Click “Apply rotation”',
          texte:
            'VellumPDF saves the new orientation in the document without redrawing the pages: text stays text, and images keep their resolution.',
        },
      ],
      note:
        'The “Apply rotation” button stays disabled until at least one valid page is targeted; an empty field targets the whole document by default.',
    },
    es: {
      titre: 'Cómo rotar un PDF, paso a paso',
      intro:
        'Rotar gira las páginas de un documento en pasos de 90°, todas juntas o solo las que usted elija.',
      steps: [
        {
          titre: 'Suelte el PDF a rotar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. Aparece una miniatura para cada página.',
        },
        {
          titre: 'Elija el ángulo de rotación',
          texte:
            'Se proponen tres opciones: 90° en un sentido, 180°, o 90° en el otro. El ángulo elegido se suma a la rotación ya presente en la página, no la sustituye.',
        },
        {
          titre: 'Indique las páginas afectadas',
          texte:
            'Haga clic en las miniaturas de las páginas deseadas o rellene el campo «Páginas por rotar»: vacío para todo el documento, o un intervalo como «1-3, 5, 8-10». El filtro «Páginas afectadas» limita luego la rotación a las páginas verticales, horizontales, pares o impares, y una línea indica cuántas páginas se girarán.',
        },
        {
          titre: 'Haga clic en «Aplicar la rotación»',
          texte:
            'VellumPDF guarda la nueva orientación en el documento, sin volver a dibujar las páginas: el texto sigue siendo texto, y las imágenes conservan su resolución.',
        },
      ],
      note:
        'El botón «Aplicar la rotación» permanece desactivado mientras no se señale ninguna página válida; un campo dejado en blanco apunta por defecto a todo el documento.',
    },
    pt: {
      titre: 'Como girar um PDF, passo a passo',
      intro:
        'Girar vira as páginas de um documento em passos de 90°, todas juntas ou só as que você escolher.',
      steps: [
        {
          titre: 'Solte o PDF a girar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. Uma miniatura aparece para cada página.',
        },
        {
          titre: 'Escolha o ângulo de rotação',
          texte:
            'São oferecidas três opções: 90° em um sentido, 180°, ou 90° no outro. O ângulo escolhido se soma à rotação já presente na página, não a substitui.',
        },
        {
          titre: 'Indique as páginas afetadas',
          texte:
            'Clique nas miniaturas das páginas desejadas ou preencha o campo «Páginas a girar»: vazio para o documento inteiro, ou um intervalo como «1-3, 5, 8-10». O filtro «Páginas afetadas» limita depois a rotação às páginas em retrato, em paisagem, pares ou ímpares, e uma linha indica quantas páginas serão giradas.',
        },
        {
          titre: 'Clique em «Aplicar a rotação»',
          texte:
            'O VellumPDF registra a nova orientação no documento, sem redesenhar as páginas: o texto continua sendo texto, e as imagens mantêm a resolução.',
        },
      ],
      note:
        'O botão «Aplicar a rotação» continua desativado enquanto nenhuma página válida for indicada; um campo deixado em branco abrange por padrão o documento inteiro.',
    },
    hi: {
      titre: 'PDF को कैसे घुमाएँ, चरण-दर-चरण',
      intro:
        'घुमाना किसी दस्तावेज़ के पृष्ठों को 90° के कदमों में घुमाता है, सब एक साथ या सिर्फ़ वे जो आप चुनें।',
      steps: [
        {
          titre: 'घुमाने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। हर पृष्ठ के थंबनेल दिखते हैं।',
        },
        {
          titre: 'घुमाव का कोण चुनें',
          texte:
            'तीन विकल्प मिलते हैं: एक दिशा में 90°, 180°, या दूसरी दिशा में 90°। चुना गया कोण पृष्ठ पर पहले से मौजूद घुमाव में जुड़ता है, उसकी जगह नहीं लेता।',
        },
        {
          titre: 'संबंधित पृष्ठ बताएँ',
          texte:
            'मनचाहे पृष्ठों के थंबनेल पर क्लिक करें, या “घुमाने वाले पृष्ठ” फ़ील्ड भरें: पूरे दस्तावेज़ के लिए खाली, या कोई सीमा जैसे “1-3, 5, 8-10”। “संबंधित पृष्ठ” फ़िल्टर फिर घुमाव को पोर्ट्रेट, लैंडस्केप, सम या विषम पृष्ठों तक सीमित करता है, और एक पंक्ति बताती है कि कितने पृष्ठ घुमाए जाएँगे।',
        },
        {
          titre: '“घुमाव लागू करें” पर क्लिक करें',
          texte:
            'VellumPDF नया ओरिएंटेशन दस्तावेज़ में दर्ज करता है, पृष्ठों को दोबारा बनाए बिना: टेक्स्ट टेक्स्ट ही रहता है, इमेज अपना रिज़ॉल्यूशन रखती हैं।',
        },
      ],
      note:
        '“घुमाव लागू करें” बटन तब तक निष्क्रिय रहता है जब तक कोई सही पृष्ठ चुना न गया हो; खाली छोड़ा गया फ़ील्ड डिफ़ॉल्ट रूप से पूरे दस्तावेज़ को निशाना बनाता है।',
    },
    ar: {
      titre: 'كيف تدوّر ملف PDF، خطوة بخطوة',
      intro:
        'يدوّر التدوير صفحات مستند بخطوات من 90°، كلها معًا أو الصفحات التي تختارها فقط.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تدويره',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. تظهر صور مصغّرة لكل صفحة.',
        },
        {
          titre: 'اختر زاوية التدوير',
          texte:
            'تُعرض ثلاثة خيارات: 90° في اتجاه، أو 180°، أو 90° في الاتجاه الآخر. وتُضاف الزاوية المختارة إلى التدوير الموجود أصلًا في الصفحة، ولا تحل محله.',
        },
        {
          titre: 'حدّد الصفحات المعنية',
          texte:
            'انقر على الصور المصغّرة للصفحات المطلوبة، أو املأ الحقل «الصفحات المراد تدويرها»: فارغًا للمستند كله، أو نطاقًا مثل «1-3, 5, 8-10». ثم يحصر المرشّح «الصفحات المعنية» التدوير في الصفحات العمودية أو الأفقية أو الزوجية أو الفردية، ويبيّن سطر عدد الصفحات التي ستُدوَّر.',
        },
        {
          titre: 'انقر على «تطبيق التدوير»',
          texte:
            'يسجّل VellumPDF الاتجاه الجديد في المستند، دون إعادة رسم الصفحات: يبقى النص نصًا، وتحتفظ الصور بدقتها.',
        },
      ],
      note:
        'يبقى الزر «تطبيق التدوير» معطّلًا ما دامت لا توجد صفحة صالحة مستهدفة؛ ويستهدف الحقل الفارغ المستند كله افتراضيًا.',
    },
    th: {
      titre: 'วิธีหมุน PDF ทีละขั้นตอน',
      intro:
        'การหมุนหมุนหน้าของเอกสารทีละ 90° ทั้งหมดพร้อมกัน หรือเฉพาะหน้าที่คุณเลือก',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการหมุน',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก ภาพขนาดย่อจะปรากฏสำหรับแต่ละหน้า',
        },
        {
          titre: 'เลือกมุมการหมุน',
          texte:
            'มีให้เลือกสามตัวเลือก คือ 90° ไปทางหนึ่ง 180° หรือ 90° ไปอีกทาง มุมที่เลือกจะบวกกับการหมุนที่หน้านั้นมีอยู่แล้ว ไม่ได้แทนที่',
        },
        {
          titre: 'ระบุหน้าที่เกี่ยวข้อง',
          texte:
            'คลิกภาพขนาดย่อของหน้าที่ต้องการ หรือกรอกช่อง “หน้าที่ต้องการหมุน” โดยเว้นว่างสำหรับทั้งเอกสาร หรือระบุช่วง เช่น “1-3, 5, 8-10” ตัวกรอง “หน้าที่เกี่ยวข้อง” จะจำกัดการหมุนให้เฉพาะหน้าแนวตั้ง แนวนอน หน้าคู่ หรือหน้าคี่ และมีบรรทัดแจ้งว่าจะหมุนกี่หน้า',
        },
        {
          titre: 'คลิก “ใช้การหมุน”',
          texte:
            'VellumPDF บันทึกทิศทางใหม่ลงในเอกสาร โดยไม่วาดหน้าใหม่ ข้อความยังเป็นข้อความ รูปภาพคงความละเอียดเดิม',
        },
      ],
      note:
        'ปุ่ม “ใช้การหมุน” จะกดไม่ได้ตราบที่ยังไม่มีหน้าที่ถูกต้องเป็นเป้าหมาย ช่องที่เว้นว่างไว้จะหมายถึงทั้งเอกสารโดยค่าเริ่มต้น',
    },
    ja: {
      titre: 'PDFを回転する手順',
      intro:
        '回転は、ドキュメントのページを90°ずつ回します。すべてのページをまとめて、または選んだページだけを回せます。',
      steps: [
        {
          titre: '回転したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。各ページのサムネイルが表示されます。',
        },
        {
          titre: '回転角度を選ぶ',
          texte:
            '3つの選択肢があります。ある方向に90°、180°、または反対方向に90°です。選んだ角度は、ページがすでに持っている回転に加わります。置き換えるのではありません。',
        },
        {
          titre: '対象のページを指定する',
          texte:
            '対象にしたいページのサムネイルをクリックするか、「回転するページ」の欄に入力します。空欄ならドキュメント全体、または「1-3, 5, 8-10」のような範囲です。「対象のページ」のフィルターで、縦向き、横向き、偶数、奇数のページだけに回転を絞ることもできます。1行の表示が、回転されるページ数を示します。',
        },
        {
          titre: '「回転を適用」をクリックする',
          texte:
            'VellumPDFは、ページを描き直さずに、新しい向きをドキュメントに記録します。テキストはテキストのままで、画像の解像度も保たれます。',
        },
      ],
      note:
        '有効なページが指定されていない間、「回転を適用」ボタンは無効のままです。欄を空欄にすると、既定でドキュメント全体が対象になります。',
    },
    uk: {
      titre: 'Як повернути PDF, крок за кроком',
      intro:
        'Поворот обертає сторінки документа кроками по 90°, усі разом або лише ті, які Ви виберете.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба повернути',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Для кожної сторінки зʼявляються мініатюри.',
        },
        {
          titre: 'Оберіть кут повороту',
          texte:
            'Пропонуються три варіанти: 90° в один бік, 180° або 90° в інший. Обраний кут додається до повороту, що вже є на сторінці, а не замінює його.',
        },
        {
          titre: 'Вкажіть, яких сторінок це стосується',
          texte:
            'Натисніть на мініатюри потрібних сторінок або заповніть поле «Сторінки для повороту»: порожнє для всього документа або діапазон на кшталт «1-3, 5, 8-10». Фільтр «Охоплені сторінки» потім обмежує поворот книжковими, альбомними, парними чи непарними сторінками, а рядок вказує, скільки сторінок буде повернуто.',
        },
        {
          titre: 'Натисніть «Застосувати поворот»',
          texte:
            'VellumPDF записує нову орієнтацію в документ, не перемальовуючи сторінок: текст залишається текстом, зображення зберігають свою роздільну здатність.',
        },
      ],
      note:
        'Кнопка «Застосувати поворот» залишається неактивною, доки не вибрано жодної дійсної сторінки; порожнє поле за замовчуванням охоплює весь документ.',
    },
    ko: {
      titre: 'PDF를 회전하는 방법, 단계별 안내',
      intro:
        '회전은 문서의 페이지를 90° 단위로 돌립니다. 모든 페이지를 함께, 또는 선택한 페이지만 돌릴 수 있습니다.',
      steps: [
        {
          titre: '회전할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 각 페이지의 축소판이 나타납니다.',
        },
        {
          titre: '회전 각도를 선택하세요',
          texte:
            '세 가지 옵션이 제공됩니다: 한쪽 방향으로 90°, 180°, 또는 반대쪽으로 90°입니다. 선택한 각도는 페이지에 이미 있는 회전에 더해지며 대체하지 않습니다.',
        },
        {
          titre: '대상 페이지를 지정하세요',
          texte:
            '원하는 페이지의 축소판을 클릭하거나 「회전할 페이지」 입력란을 채우세요. 비워 두면 문서 전체이고, 「1-3, 5, 8-10」 같은 범위도 가능합니다. 「대상 페이지」 필터는 이어서 회전을 세로 페이지, 가로 페이지, 짝수 페이지, 홀수 페이지로 제한하며, 몇 페이지가 회전되는지 한 줄로 알려 줍니다.',
        },
        {
          titre: '「회전 적용」을 클릭하세요',
          texte:
            'VellumPDF는 페이지를 다시 그리지 않고 새 방향을 문서에 기록합니다. 텍스트는 그대로 텍스트이고 이미지는 해상도를 유지합니다.',
        },
      ],
      note:
        '유효한 페이지를 지정하기 전까지 「회전 적용」 버튼은 비활성화된 채로 남습니다. 비워 둔 입력란은 기본적으로 문서 전체를 뜻합니다.',
    },
    ru: {
      titre: 'Как повернуть PDF, шаг за шагом',
      intro:
        'Поворот поворачивает страницы документа с шагом 90°, все сразу или только те, которые вы выберете.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно повернуть',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Для каждой страницы появляются миниатюры.',
        },
        {
          titre: 'Выберите угол поворота',
          texte:
            'Предлагаются три варианта: 90° в одну сторону, 180° или 90° в другую. Выбранный угол прибавляется к уже имеющемуся повороту страницы, а не заменяет его.',
        },
        {
          titre: 'Укажите нужные страницы',
          texte:
            'Нажмите на миниатюры нужных страниц или заполните поле «Страницы для поворота»: пусто — весь документ, либо диапазон вроде «1-3, 5, 8-10». Фильтр «Какие страницы» затем ограничивает поворот книжными, альбомными, чётными или нечётными страницами, а строка показывает, сколько страниц будет повёрнуто.',
        },
        {
          titre: 'Нажмите «Применить поворот»',
          texte:
            'VellumPDF записывает новую ориентацию в документ, не перерисовывая страницы: текст остаётся текстом, изображения сохраняют своё разрешение.',
        },
      ],
      note:
        'Кнопка «Применить поворот» остаётся неактивной, пока не выбрана ни одна допустимая страница; пустое поле по умолчанию означает весь документ.',
    },
    zh: {
      titre: '如何旋转 PDF，一步一步来',
      intro:
        '旋转会以 90° 为单位旋转文档的页面，可以全部一起转，也可以只转您选择的页面。',
      steps: [
        {
          titre: '放入要旋转的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。每一页都会出现缩略图。',
        },
        {
          titre: '选择旋转角度',
          texte:
            '提供三个选项：朝一个方向转 90°，转 180°，或朝另一个方向转 90°。所选的角度会叠加到页面上已有的旋转上，而不是取代它。',
        },
        {
          titre: '指明涉及的页面',
          texte:
            '点击想要的页面缩略图，或者填写“要旋转的页面”输入框：留空表示整个文档，也可以填写例如“1-3, 5, 8-10”的范围。随后，“涉及的页面”筛选器会把旋转限定在纵向、横向、偶数或奇数页面上，并有一行文字说明将旋转多少页。',
        },
        {
          titre: '点击“应用旋转”',
          texte:
            'VellumPDF 会把新的方向记录在文档中，而不重新绘制页面：文字依然是文字，图片保持其分辨率。',
        },
      ],
      note:
        '只要没有选中任何有效的页面，“应用旋转”按钮就保持禁用；输入框留空时，默认针对整个文档。',
    },
    pl: {
      titre: 'Jak obrócić plik PDF, krok po kroku',
      intro:
        'Obracanie zmienia ustawienie stron dokumentu krokami po 90°, wszystkich naraz albo tylko wybranych.',
      steps: [
        {
          titre: 'Upuść plik PDF do obrócenia',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Miniatura pojawia się dla każdej strony.',
        },
        {
          titre: 'Wybierz kąt obrotu',
          texte:
            'Dostępne są trzy opcje: 90° w jedną stronę, 180°, albo 90° w drugą stronę. Wybrany kąt dodaje się do obrotu już obecnego na stronie, nie zastępuje go.',
        },
        {
          titre: 'Wskaż strony, których to dotyczy',
          texte:
            'Kliknij miniatury wybranych stron albo wypełnij pole „Strony do obrócenia”: puste dla całego dokumentu, albo zakres taki jak „1-3, 5, 8-10”. Filtr „Strony objęte zmianą” ogranicza potem obrót do stron pionowych, poziomych, parzystych lub nieparzystych, a linijka wskazuje, ile stron zostanie obróconych.',
        },
        {
          titre: 'Kliknij „Zastosuj obrót”',
          texte:
            'VellumPDF zapisuje nową orientację w dokumencie, bez przerysowywania stron: tekst pozostaje tekstem, a obrazy zachowują rozdzielczość.',
        },
      ],
      note:
        'Przycisk „Zastosuj obrót” pozostaje wyłączony, dopóki nie wskażesz żadnej prawidłowej strony; pozostawione puste pole domyślnie obejmuje cały dokument.',
    },
    tr: {
      titre: 'Bir PDF nasıl döndürülür, adım adım',
      intro:
        'Döndür, bir belgenin sayfalarını 90°’lik adımlarla döndürür — ya hepsini birden ya da yalnızca seçtiklerinizi.',
      steps: [
        {
          titre: 'Döndürülecek PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Her sayfa için bir küçük resim belirir.',
        },
        {
          titre: 'Döndürme açısını seçin',
          texte:
            'Üç seçenek sunulur: bir yönde 90°, 180° veya diğer yönde 90°. Seçilen açı, sayfada zaten var olan döndürmenin yerine geçmez, ona eklenir.',
        },
        {
          titre: 'İlgili sayfaları belirtin',
          texte:
            'İstediğiniz sayfaların küçük resimlerine tıklayın veya «Döndürülecek sayfalar» alanını doldurun: tüm belge için boş bırakın, ya da «1-3, 5, 8-10» gibi bir aralık girin. «İlgili sayfalar» filtresi, döndürmeyi ardından dikey, yatay, çift veya tek sayfalarla sınırlar ve bir satır, kaç sayfanın döndürüleceğini gösterir.',
        },
        {
          titre: '«Döndürmeyi Uygula» düğmesine tıklayın',
          texte:
            'VellumPDF, sayfaları yeniden çizmeden yeni yönlendirmeyi belgeye kaydeder: metin metin olarak kalır, görseller çözünürlüklerini korur.',
        },
      ],
      note:
        'Geçerli hiçbir sayfa hedeflenmediği sürece «Döndürmeyi Uygula» düğmesi devre dışı kalır; boş bırakılan bir alan varsayılan olarak belgenin tamamını hedefler.',
    },
    id: {
      titre: 'Cara memutar PDF, langkah demi langkah',
      intro:
        'Memutar mengubah orientasi halaman dokumen dengan kelipatan 90°, untuk semua halaman sekaligus atau hanya yang Anda pilih.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diputar',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Miniatur muncul untuk setiap halaman.',
        },
        {
          titre: 'Pilih sudut rotasi',
          texte:
            'Tiga opsi ditawarkan: 90° ke satu arah, 180°, atau 90° ke arah lain. Sudut yang dipilih ditambahkan pada rotasi yang sudah ada pada halaman, bukan menggantikannya.',
        },
        {
          titre: 'Tentukan halaman yang terpengaruh',
          texte:
            'Klik miniatur halaman yang diinginkan, atau isi kolom «Halaman yang diputar»: kosongkan untuk seluruh dokumen, atau isi rentang seperti «1-3, 5, 8-10». Filter «Halaman terkait» kemudian membatasi rotasi hanya pada halaman potret, lanskap, genap, atau ganjil, dan satu baris menunjukkan berapa halaman yang akan diputar.',
        },
        {
          titre: 'Klik «Terapkan rotasi»',
          texte:
            'VellumPDF menyimpan orientasi baru dalam dokumen, tanpa menggambar ulang halamannya: teks tetap teks, gambar mempertahankan resolusinya.',
        },
      ],
      note:
        'Tombol «Terapkan rotasi» tetap dinonaktifkan selama tidak ada halaman valid yang ditargetkan; kolom yang dibiarkan kosong secara baku menargetkan seluruh dokumen.',
    },
    nl: {
      titre: 'Hoe u een PDF draait, stap voor stap',
      intro:
        'Draaien kantelt de pagina’s van een document in stappen van 90°, allemaal tegelijk of alleen de pagina’s die u kiest.',
      steps: [
        {
          titre: 'Sleep de te draaien PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Voor elke pagina verschijnt een miniatuur.',
        },
        {
          titre: 'Kies de draaihoek',
          texte:
            'Er zijn drie opties: 90° in de ene richting, 180°, of 90° in de andere richting. De gekozen hoek telt op bij de rotatie die al op de pagina staat, en vervangt die niet.',
        },
        {
          titre: 'Geef de betrokken pagina’s op',
          texte:
            'Klik op de miniaturen van de gewenste pagina’s of vul het veld «Te draaien pagina’s» in: leeg voor het hele document, of een bereik zoals «1-3, 5, 8-10». Het filter «Betrokken pagina’s» beperkt de draaiing vervolgens tot pagina’s in staand, liggend, even of oneven formaat, en een regel toont hoeveel pagina’s worden gedraaid.',
        },
        {
          titre: 'Klik op «Rotatie toepassen»',
          texte:
            'VellumPDF legt de nieuwe oriëntatie in het document vast, zonder de pagina’s opnieuw te tekenen: de tekst blijft tekst, en de afbeeldingen behouden hun resolutie.',
        },
      ],
      note:
        'De knop «Rotatie toepassen» blijft uitgeschakeld zolang geen enkele geldige pagina is opgegeven; een leeg veld dekt standaard het hele document.',
    },
    vi: {
      titre: 'Cách xoay PDF, từng bước một',
      intro:
        'Xoay quay các trang của tài liệu theo từng bước 90°, tất cả cùng lúc hoặc chỉ những trang bạn chọn.',
      steps: [
        {
          titre: 'Thả PDF cần xoay vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Hình thu nhỏ xuất hiện cho mỗi trang.',
        },
        {
          titre: 'Chọn góc xoay',
          texte:
            'Có ba tùy chọn: 90° theo một chiều, 180°, hoặc 90° theo chiều ngược lại. Góc đã chọn được cộng thêm vào độ xoay hiện có của trang, chứ không thay thế nó.',
        },
        {
          titre: 'Chỉ định các trang liên quan',
          texte:
            'Nhấp vào hình thu nhỏ của các trang mong muốn, hoặc điền vào ô «Trang cần xoay»: để trống nghĩa là toàn bộ tài liệu, hoặc một khoảng như «1-3, 5, 8-10». Bộ lọc «Trang liên quan» sau đó giới hạn việc xoay chỉ ở các trang dọc, ngang, chẵn hoặc lẻ, và một dòng cho biết sẽ xoay bao nhiêu trang.',
        },
        {
          titre: 'Nhấp «Áp dụng xoay»',
          texte:
            'VellumPDF lưu hướng mới vào tài liệu mà không vẽ lại các trang: văn bản vẫn là văn bản, hình ảnh vẫn giữ nguyên độ phân giải.',
        },
      ],
      note:
        'Nút «Áp dụng xoay» vẫn bị vô hiệu hóa chừng nào chưa có trang hợp lệ nào được chọn; một ô để trống mặc định nhắm vào toàn bộ tài liệu.',
    },
  },

  redimensionner: {
    fr: {
      titre: 'Comment redimensionner un PDF, étape par étape',
      intro:
        'Redimensionner ramène toutes les pages à un même format, normalisé ou sur mesure, ou les met à l’échelle, en conservant ou en imposant leur orientation.',
      steps: [
        {
          titre: 'Déposez le PDF à redimensionner',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. VellumPDF détecte le format de la première page : un format normalisé de l’A0 à l’A6, Letter, Legal, ou un format personnalisé en millimètres.',
        },
        {
          titre: 'Choisissez le mode',
          texte:
            '« Format cible » propose une liste de formats standards ; « Échelle libre » accepte un pourcentage entre 10 % et 400 % de la taille d’origine.',
        },
        {
          titre: 'Sélectionnez le format ou l’échelle',
          texte:
            'La liste va de l’A0 à l’A6 et comprend Letter et Legal ; « Personnalisé » ouvre les champs « Largeur (mm) » et « Hauteur (mm) ». Le réglage « Orientation » garde le sens de chaque page (« Comme l’original ») ou impose « Portrait » ou « Paysage » à toutes.',
        },
        {
          titre: 'Cliquez sur « Redimensionner »',
          texte:
            'VellumPDF met à l’échelle le contenu de chaque page sans le déformer ni le rogner, et le centre dans le nouveau format. Le résultat affiche la taille de départ et la taille finale.',
        },
      ],
      note:
        'Le format « détecté » affiché ne porte que sur la première page : si les pages ont des tailles différentes, chacune est tout de même redimensionnée selon son propre format d’origine.',
    },
    de: {
      titre: 'PDF-Format ändern: Schritt für Schritt',
      intro:
        'Grösse ändern bringt alle Seiten auf ein einheitliches Format, genormt oder nach Mass, oder skaliert sie, wobei die Ausrichtung erhalten oder vorgegeben wird.',
      steps: [
        {
          titre: 'Legen Sie das anzupassende PDF ab',
          texte:
            'Ziehen Sie die Datei in die Ablagezone oder klicken Sie, um sie auszuwählen. VellumPDF erkennt das Format der ersten Seite: ein Normformat von A0 bis A6, Letter, Legal oder ein eigenes Format in Millimetern.',
        },
        {
          titre: 'Wählen Sie den Modus',
          texte:
            '«Zielformat» bietet eine Liste von Standardformaten; «Freier Massstab» akzeptiert einen Prozentwert zwischen 10 % und 400 % der Originalgrösse.',
        },
        {
          titre: 'Wählen Sie das Format oder den Massstab',
          texte:
            'Die Liste reicht von A0 bis A6 und umfasst Letter und Legal; «Benutzerdefiniert» öffnet die Felder «Breite (mm)» und «Höhe (mm)». Die Einstellung «Ausrichtung» behält die Lage jeder Seite bei («Wie das Original») oder erzwingt «Hochformat» oder «Querformat» für alle.',
        },
        {
          titre: 'Klicken Sie auf «Grösse ändern»',
          texte:
            'VellumPDF skaliert den Inhalt jeder Seite, ohne ihn zu verzerren oder zu beschneiden, und zentriert ihn im neuen Format. Das Ergebnis zeigt die Ausgangs- und die Endgrösse an.',
        },
      ],
      note:
        'Das angezeigte «erkannte» Format bezieht sich nur auf die erste Seite: Haben die Seiten unterschiedliche Grössen, wird trotzdem jede nach ihrem eigenen Ausgangsformat angepasst.',
    },
    it: {
      titre: 'Come ridimensionare un PDF, passo dopo passo',
      intro:
        'Ridimensionare porta tutte le pagine allo stesso formato, normalizzato o su misura, o le scala, mantenendo o imponendo il loro orientamento.',
      steps: [
        {
          titre: 'Depositi il PDF da ridimensionare',
          texte:
            'Trascini il file nella zona di deposito, o clicchi per sfogliarlo. VellumPDF rileva il formato della prima pagina: un formato normalizzato dall’A0 all’A6, Letter, Legal, o un formato personalizzato in millimetri.',
        },
        {
          titre: 'Scelga la modalità',
          texte:
            '«Formato di destinazione» propone un elenco di formati standard; «Scala libera» accetta una percentuale tra il 10 % e il 400 % della dimensione originale.',
        },
        {
          titre: 'Selezioni il formato o la scala',
          texte:
            'L’elenco va dall’A0 all’A6 e comprende Letter e Legal; «Personalizzato» apre i campi «Larghezza (mm)» e «Altezza (mm)». L’impostazione «Orientamento» mantiene il verso di ogni pagina («Come l’originale») o impone «Verticale» o «Orizzontale» a tutte.',
        },
        {
          titre: 'Clicchi su «Ridimensioni»',
          texte:
            'VellumPDF scala il contenuto di ogni pagina senza deformarlo né tagliarlo, e lo centra nel nuovo formato. Il risultato mostra la dimensione di partenza e quella finale.',
        },
      ],
      note:
        'Il formato «rilevato» mostrato riguarda solo la prima pagina: se le pagine hanno dimensioni diverse, ciascuna viene comunque ridimensionata secondo il proprio formato originale.',
    },
    en: {
      titre: 'How to resize a PDF, step by step',
      intro:
        'Resize brings every page to the same size, standard or made to measure, or scales them, keeping or forcing their orientation.',
      steps: [
        {
          titre: 'Drop in the PDF to resize',
          texte:
            'Drag the file into the drop zone, or click to browse. VellumPDF detects the size of the first page: a standard size from A0 to A6, Letter, Legal, or a custom size in millimetres.',
        },
        {
          titre: 'Choose the mode',
          texte:
            '“Target format” offers a list of standard formats; “Free scale” accepts a percentage between 10% and 400% of the original size.',
        },
        {
          titre: 'Pick the format or the scale',
          texte:
            'The list runs from A0 to A6 and includes Letter and Legal; “Custom” opens the “Width (mm)” and “Height (mm)” fields. The “Orientation” setting keeps each page’s direction (“Same as original”) or forces “Portrait” or “Landscape” on all of them.',
        },
        {
          titre: 'Click “Resize”',
          texte:
            'VellumPDF scales every page’s content without distorting or cropping it, and centers it on the new format. The result shows the starting size and the final one.',
        },
      ],
      note:
        'The “detected” format shown only looks at the first page: if pages have different sizes, each one is still resized according to its own original format.',
    },
    es: {
      titre: 'Cómo redimensionar un PDF, paso a paso',
      intro:
        'Redimensionar lleva todas las páginas a un mismo formato, normalizado o a medida, o las escala, conservando o imponiendo su orientación.',
      steps: [
        {
          titre: 'Suelte el PDF a redimensionar',
          texte:
            'Arrastre el archivo a la zona de depósito o haga clic para buscarlo. VellumPDF detecta el formato de la primera página: un formato normalizado del A0 al A6, Letter, Legal, o un formato personalizado en milímetros.',
        },
        {
          titre: 'Elija el modo',
          texte:
            '«Formato de destino» propone una lista de formatos estándar; «Escala libre» acepta un porcentaje entre 10 % y 400 % del tamaño original.',
        },
        {
          titre: 'Seleccione el formato o la escala',
          texte:
            'La lista va del A0 al A6 e incluye Letter y Legal; «Personalizado» abre los campos «Ancho (mm)» y «Alto (mm)». El ajuste «Orientación» conserva el sentido de cada página («Como el original») o impone «Vertical» u «Horizontal» a todas.',
        },
        {
          titre: 'Haga clic en «Redimensionar»',
          texte:
            'VellumPDF escala el contenido de cada página sin deformarlo ni recortarlo, y lo centra en el nuevo formato. El resultado muestra el tamaño de partida y el tamaño final.',
        },
      ],
      note:
        'El formato «detectado» que se muestra se refiere solo a la primera página: si las páginas tienen tamaños distintos, cada una se redimensiona igualmente según su propio formato original.',
    },
    pt: {
      titre: 'Como redimensionar um PDF, passo a passo',
      intro:
        'Redimensionar leva todas as páginas a um mesmo formato, padronizado ou sob medida, ou as coloca em escala, mantendo ou impondo a sua orientação.',
      steps: [
        {
          titre: 'Solte o PDF a redimensionar',
          texte:
            'Arraste o arquivo para a área de depósito ou clique para procurá-lo. O VellumPDF detecta o formato da primeira página: um formato padronizado do A0 ao A6, Letter, Legal, ou um formato personalizado em milímetros.',
        },
        {
          titre: 'Escolha o modo',
          texte:
            '«Formato de destino» oferece uma lista de formatos padrão; «Escala livre» aceita uma porcentagem entre 10 % e 400 % do tamanho original.',
        },
        {
          titre: 'Selecione o formato ou a escala',
          texte:
            'A lista vai do A0 ao A6 e inclui Letter e Legal; «Personalizado» abre os campos «Largura (mm)» e «Altura (mm)». O ajuste «Orientação» mantém o sentido de cada página («Como o original») ou impõe «Retrato» ou «Paisagem» a todas.',
        },
        {
          titre: 'Clique em «Redimensionar»',
          texte:
            'O VellumPDF escala o conteúdo de cada página sem deformá-lo nem cortá-lo, e o centraliza no novo formato. O resultado mostra o tamanho de partida e o tamanho final.',
        },
      ],
      note:
        'O formato «detectado» exibido se refere só à primeira página: se as páginas tiverem tamanhos diferentes, cada uma é redimensionada mesmo assim segundo o seu próprio formato original.',
    },
    hi: {
      titre: 'PDF का आकार कैसे बदलें, चरण-दर-चरण',
      intro:
        'आकार बदलना सभी पृष्ठों को एक ही आकार में लाता है, मानक या मनचाहा, या उन्हें स्केल पर रखता है, ओरिएंटेशन को बनाए रखते हुए या थोपते हुए।',
      steps: [
        {
          titre: 'आकार बदलने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। VellumPDF पहले पृष्ठ का आकार पहचानता है: A0 से A6 तक का कोई मानक आकार, Letter, Legal, या मिलीमीटर में कोई कस्टम आकार।',
        },
        {
          titre: 'तरीका चुनें',
          texte:
            '“लक्ष्य आकार” मानक आकारों की एक सूची देता है; “मनचाहा स्केल” मूल आकार के 10% से 400% के बीच कोई प्रतिशत स्वीकार करता है।',
        },
        {
          titre: 'आकार या स्केल चुनें',
          texte:
            'सूची A0 से A6 तक जाती है और Letter तथा Legal शामिल करती है; “कस्टम” “चौड़ाई (मिमी)” और “ऊँचाई (मिमी)” फ़ील्ड खोलता है। “ओरिएंटेशन” की सेटिंग हर पृष्ठ की दिशा रखती है (“मूल जैसा”) या सभी पर “पोर्ट्रेट” या “लैंडस्केप” थोपती है।',
        },
        {
          titre: '“आकार बदलें” पर क्लिक करें',
          texte:
            'VellumPDF हर पृष्ठ की सामग्री को बिगाड़े या काटे बिना स्केल करता है, और उसे नए आकार में बीच में रखता है। नतीजा शुरुआती और अंतिम आकार दिखाता है।',
        },
      ],
      note:
        'दिखाया गया “पहचाना” आकार सिर्फ़ पहले पृष्ठ का है: अगर पृष्ठों के आकार अलग हों, तो हर एक का फिर भी अपने मूल आकार के अनुसार आकार बदला जाता है।',
    },
    ar: {
      titre: 'كيف تغيّر حجم ملف PDF، خطوة بخطوة',
      intro:
        'يعيد تغيير الحجم كل الصفحات إلى مقاس واحد، قياسي أو مخصّص، أو يغيّر مقياسها، مع الحفاظ على اتجاهها أو فرضه.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تغيير حجمه',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يكتشف VellumPDF مقاس الصفحة الأولى: مقاسًا قياسيًا من A0 إلى A6، أو Letter أو Legal، أو مقاسًا مخصّصًا بالمليمتر.',
        },
        {
          titre: 'اختر الوضع',
          texte:
            'يعرض «المقاس المستهدف» قائمة بالمقاسات القياسية؛ ويقبل «مقياس حر» نسبة مئوية بين 10% و400% من الحجم الأصلي.',
        },
        {
          titre: 'اختر المقاس أو المقياس',
          texte:
            'تمتد القائمة من A0 إلى A6 وتشمل Letter وLegal؛ ويفتح «مخصّص» الحقلين «العرض (مم)» و«الارتفاع (مم)». ويحافظ الضبط «الاتجاه» على اتجاه كل صفحة («مثل الأصل») أو يفرض «عمودي» أو «أفقي» على الجميع.',
        },
        {
          titre: 'انقر على «تغيير الحجم»',
          texte:
            'يغيّر VellumPDF مقياس محتوى كل صفحة دون تشويهه ولا قصه، ويوسّطه في المقاس الجديد. وتعرض النتيجة الحجم الأولي والحجم النهائي.',
        },
      ],
      note:
        'لا يخص المقاس «المكتشف» المعروض سوى الصفحة الأولى: وإذا كانت للصفحات أحجام مختلفة، فيُغيَّر حجم كل منها مع ذلك بحسب مقاسها الأصلي.',
    },
    th: {
      titre: 'วิธีปรับขนาด PDF ทีละขั้นตอน',
      intro:
        'การปรับขนาดทำให้ทุกหน้ามีขนาดเดียวกัน ทั้งขนาดมาตรฐานหรือขนาดกำหนดเอง หรือปรับสัดส่วนของหน้า โดยคงหรือบังคับทิศทางของหน้า',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการปรับขนาด',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก VellumPDF ตรวจหาขนาดของหน้าแรก ได้แก่ ขนาดมาตรฐาน A0 ถึง A6, Letter, Legal หรือขนาดกำหนดเองเป็นมิลลิเมตร',
        },
        {
          titre: 'เลือกโหมด',
          texte:
            '“ขนาดเป้าหมาย” มีรายการขนาดมาตรฐานให้เลือก “อัตราส่วนอิสระ” รับเปอร์เซ็นต์ระหว่าง 10% ถึง 400% ของขนาดเดิม',
        },
        {
          titre: 'เลือกขนาดหรืออัตราส่วน',
          texte:
            'รายการตั้งแต่ A0 ถึง A6 และมี Letter กับ Legal “กำหนดเอง” เปิดช่อง “ความกว้าง (มม.)” และ “ความสูง (มม.)” การตั้งค่า “ทิศทาง” คงทิศทางของแต่ละหน้า (“ตามต้นฉบับ”) หรือบังคับ “แนวตั้ง” หรือ “แนวนอน” กับทุกหน้า',
        },
        {
          titre: 'คลิก “ปรับขนาด”',
          texte:
            'VellumPDF ปรับสัดส่วนเนื้อหาของแต่ละหน้าโดยไม่ทำให้บิดเบี้ยวและไม่ตัด แล้ววางกึ่งกลางในขนาดใหม่ ผลลัพธ์แสดงขนาดเริ่มต้นและขนาดสุดท้าย',
        },
      ],
      note:
        'ขนาดที่ “ตรวจพบ” ที่แสดงเป็นของหน้าแรกเท่านั้น หากแต่ละหน้ามีขนาดต่างกัน ทุกหน้ายังถูกปรับตามขนาดเดิมของตนเอง',
    },
    ja: {
      titre: 'PDFのサイズを変更する手順',
      intro:
        'サイズの変更は、すべてのページを、規格どおりまたは指定の同じ用紙サイズにそろえます。あるいは倍率で拡大縮小し、向きを保つか、指定します。',
      steps: [
        {
          titre: 'サイズを変更したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。VellumPDFが、1ページ目の用紙サイズを検出します。A0〜A6の規格サイズ、Letter、Legal、またはミリメートルで指定するカスタムサイズです。',
        },
        {
          titre: 'モードを選ぶ',
          texte:
            '「用紙サイズを指定」は、標準サイズの一覧を提示します。「倍率を指定」は、元のサイズの10％〜400％の割合を受け付けます。',
        },
        {
          titre: '用紙サイズまたは倍率を選ぶ',
          texte:
            '一覧は、A0からA6まで、LetterとLegalを含みます。「カスタム」を選ぶと、「幅（mm）」と「高さ（mm）」の欄が開きます。「向き」の設定では、各ページの向きを保つ（「元のまま」）か、すべてに「縦」または「横」を指定できます。',
        },
        {
          titre: '「サイズを変更」をクリックする',
          texte:
            'VellumPDFは、各ページの内容を、変形も切り取りもせずに拡大縮小し、新しい用紙サイズの中央に配置します。結果には、元のサイズと変更後のサイズが表示されます。',
        },
      ],
      note:
        '表示される「検出された」用紙サイズは、1ページ目だけのものです。ページのサイズが違っていても、それぞれのページは、その元のサイズに従って、サイズが変更されます。',
    },
    uk: {
      titre: 'Як змінити розмір PDF, крок за кроком',
      intro:
        'Зміна розміру приводить усі сторінки до одного формату, стандартного чи довільного, або масштабує їх, зберігаючи чи накладаючи їхню орієнтацію.',
      steps: [
        {
          titre: 'Перетягніть PDF, розмір якого треба змінити',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. VellumPDF визначає формат першої сторінки: стандартний формат від A0 до A6, Letter, Legal або довільний формат у міліметрах.',
        },
        {
          titre: 'Оберіть режим',
          texte:
            '«Цільовий формат» пропонує список стандартних форматів; «Вільний масштаб» приймає відсоток від 10 % до 400 % початкового розміру.',
        },
        {
          titre: 'Виберіть формат чи масштаб',
          texte:
            'Список іде від A0 до A6 і містить Letter та Legal; «Довільний» відкриває поля «Ширина (мм)» і «Висота (мм)». Налаштування «Орієнтація» зберігає напрям кожної сторінки («Як в оригіналі») або накладає «Книжкова» чи «Альбомна» на всі.',
        },
        {
          titre: 'Натисніть «Змінити розмір»',
          texte:
            'VellumPDF масштабує вміст кожної сторінки, не деформуючи й не обрізаючи його, і центрує в новому форматі. Результат показує початковий і остаточний розмір.',
        },
      ],
      note:
        'Показаний «виявлений» формат стосується лише першої сторінки: якщо сторінки мають різні розміри, кожна все одно змінюється за власним початковим форматом.',
    },
    ko: {
      titre: 'PDF 크기를 조정하는 방법, 단계별 안내',
      intro:
        '크기 조정은 모든 페이지를 표준 크기나 맞춤 크기로 통일하거나 배율에 맞추며, 방향을 유지하거나 지정할 수 있습니다.',
      steps: [
        {
          titre: '크기를 조정할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. VellumPDF가 첫 페이지의 크기를 감지합니다: A0부터 A6까지의 표준 크기, Letter, Legal, 또는 밀리미터 단위의 사용자 지정 크기입니다.',
        },
        {
          titre: '방식을 선택하세요',
          texte:
            '「목표 크기」는 표준 크기 목록을 제공하고, 「자유 배율」은 원래 크기의 10 %에서 400 % 사이의 백분율을 받습니다.',
        },
        {
          titre: '크기 또는 배율을 선택하세요',
          texte:
            '목록은 A0부터 A6까지이며 Letter와 Legal이 포함됩니다. 「사용자 지정」은 「가로(mm)」와 「세로(mm)」 입력란을 엽니다. 「방향」 설정은 각 페이지의 방향을 유지하거나(「원본과 동일」), 모든 페이지에 「세로」 또는 「가로」를 적용합니다.',
        },
        {
          titre: '「크기 조정」을 클릭하세요',
          texte:
            'VellumPDF는 각 페이지의 내용을 변형하거나 자르지 않고 배율을 조정하여 새 크기의 가운데에 놓습니다. 결과에는 처음 용량과 최종 용량이 표시됩니다.',
        },
      ],
      note:
        '표시되는 「감지된」 크기는 첫 페이지에만 해당합니다. 페이지 크기가 서로 다르면 각 페이지는 자신의 원래 크기에 따라 각각 크기가 조정됩니다.',
    },
    ru: {
      titre: 'Как изменить размер PDF, шаг за шагом',
      intro:
        'Изменение размера приводит все страницы к одному формату — стандартному или произвольному — либо масштабирует их, сохраняя или задавая ориентацию.',
      steps: [
        {
          titre: 'Перетащите PDF, размер которого нужно изменить',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. VellumPDF определяет формат первой страницы: стандартный от A0 до A6, Letter, Legal или произвольный в миллиметрах.',
        },
        {
          titre: 'Выберите режим',
          texte:
            '«Целевой формат» предлагает список стандартных форматов; «Свободный масштаб» принимает процент от 10 % до 400 % исходного размера.',
        },
        {
          titre: 'Выберите формат или масштаб',
          texte:
            'Список идёт от A0 до A6 и включает Letter и Legal; «Свой» открывает поля «Ширина (мм)» и «Высота (мм)». Параметр «Ориентация» сохраняет направление каждой страницы («Как в оригинале») или задаёт «Книжная» либо «Альбомная» для всех.',
        },
        {
          titre: 'Нажмите «Изменить размер»',
          texte:
            'VellumPDF масштабирует содержимое каждой страницы, не искажая и не обрезая его, и центрирует в новом формате. Результат показывает исходный и итоговый размер.',
        },
      ],
      note:
        'Показанный «определённый» формат относится только к первой странице: если у страниц разные размеры, каждая всё равно изменяется по собственному исходному формату.',
    },
    zh: {
      titre: '如何调整 PDF 的尺寸，一步一步来',
      intro:
        '调整尺寸，会把所有页面统一为同一种尺寸，标准的或自定义的均可，或者按比例缩放，并保持或强制应用其方向。',
      steps: [
        {
          titre: '放入要调整尺寸的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。VellumPDF 会检测第一页的尺寸：从 A0 到 A6 的标准尺寸、Letter、Legal，或以毫米为单位的自定义尺寸。',
        },
        {
          titre: '选择模式',
          texte:
            '“目标尺寸”提供一份标准尺寸的列表；“自由比例”接受相当于原始大小 10% 至 400% 的百分比。',
        },
        {
          titre: '选择尺寸或比例',
          texte:
            '列表从 A0 到 A6，并包含 Letter 和 Legal；“自定义”会打开“宽度（mm）”和“高度（mm）”输入框。“方向”设置可以保持每一页的方向（“与原件一致”），也可以对所有页面强制使用“纵向”或“横向”。',
        },
        {
          titre: '点击“调整尺寸”',
          texte:
            'VellumPDF 会按比例缩放每一页的内容，不使其变形，也不裁切，并把它居中放入新的尺寸中。结果会显示原始大小和最终大小。',
        },
      ],
      note:
        '所显示的“检测到的”尺寸只针对第一页：如果各页的尺寸不同，每一页仍会按其各自原有的尺寸来调整。',
    },
    pl: {
      titre: 'Jak zmienić rozmiar pliku PDF, krok po kroku',
      intro:
        'Zmiana rozmiaru sprowadza wszystkie strony do tego samego formatu, standardowego lub na miarę, albo skaluje je, zachowując lub narzucając ich orientację.',
      steps: [
        {
          titre: 'Upuść plik PDF do zmiany rozmiaru',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. VellumPDF wykrywa format pierwszej strony: standardowy format od A0 do A6, Letter, Legal, albo niestandardowy format w milimetrach.',
        },
        {
          titre: 'Wybierz tryb',
          texte:
            '„Format docelowy” oferuje listę standardowych formatów; „Dowolna skala” akceptuje procent od 10% do 400% oryginalnego rozmiaru.',
        },
        {
          titre: 'Wybierz format lub skalę',
          texte:
            'Lista obejmuje formaty od A0 do A6 oraz Letter i Legal; „Niestandardowy” otwiera pola „Szerokość (mm)” i „Wysokość (mm)”. Ustawienie „Orientacja” zachowuje kierunek każdej strony („Jak w oryginale”) albo narzuca „Pionową” lub „Poziomą” wszystkim.',
        },
        {
          titre: 'Kliknij „Zmień rozmiar”',
          texte:
            'VellumPDF skaluje treść każdej strony bez jej deformowania ani przycinania i wyśrodkowuje ją w nowym formacie. Wynik pokazuje rozmiar początkowy i końcowy.',
        },
      ],
      note:
        'Wyświetlony „wykryty” format odnosi się tylko do pierwszej strony: jeśli strony mają różne rozmiary, każda z nich jest mimo to skalowana według swojego własnego oryginalnego formatu.',
    },
    tr: {
      titre: 'Bir PDF nasıl yeniden boyutlandırılır, adım adım',
      intro:
        'Yeniden boyutlandır, tüm sayfaları standart veya özel tek bir boyuta getirir ya da yönlerini koruyarak veya zorunlu kılarak ölçeklendirir.',
      steps: [
        {
          titre: 'Yeniden boyutlandırılacak PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. VellumPDF, ilk sayfanın boyutunu algılar: A0’dan A6’ya standart bir boyut, Letter, Legal veya milimetre cinsinden özel bir boyut.',
        },
        {
          titre: 'Kipi seçin',
          texte:
            '«Hedef biçim» standart biçimlerden oluşan bir liste sunar; «Serbest ölçek» özgün boyutun %10 ile %400’ü arasında bir yüzde kabul eder.',
        },
        {
          titre: 'Biçimi veya ölçeği seçin',
          texte:
            'Liste A0’dan A6’ya kadar uzanır ve Letter ile Legal’i de içerir; «Özel» seçeneği «Genişlik (mm)» ve «Yükseklik (mm)» alanlarını açar. «Yönlendirme» ayarı, her sayfanın yönünü korur («Özgün gibi») veya hepsine «Dikey» ya da «Yatay» yönü zorunlu kılar.',
        },
        {
          titre: '«Yeniden Boyutlandır» düğmesine tıklayın',
          texte:
            'VellumPDF, her sayfanın içeriğini deforme etmeden veya kırpmadan ölçeklendirir ve yeni biçimin ortasına yerleştirir. Sonuç, başlangıç boyutunu ve son boyutu gösterir.',
        },
      ],
      note:
        'Görüntülenen «algılanan» biçim yalnızca ilk sayfaya bakar: sayfalar farklı boyutlardaysa, her biri yine de kendi özgün biçimine göre yeniden boyutlandırılır.',
    },
    id: {
      titre: 'Cara mengubah ukuran PDF, langkah demi langkah',
      intro:
        'Mengubah ukuran menyamakan semua halaman ke satu format, standar atau khusus, atau menskalakannya, sambil mempertahankan atau memaksakan orientasinya.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diubah ukurannya',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. VellumPDF mendeteksi format halaman pertama: format standar dari A0 hingga A6, Letter, Legal, atau format kustom dalam milimeter.',
        },
        {
          titre: 'Pilih mode',
          texte:
            '«Format target» menawarkan daftar format standar; «Skala bebas» menerima persentase antara 10 % dan 400 % dari ukuran asli.',
        },
        {
          titre: 'Pilih format atau skalanya',
          texte:
            'Daftar berkisar dari A0 hingga A6 dan mencakup Letter dan Legal; «Kustom» membuka kolom «Lebar (mm)» dan «Tinggi (mm)». Pengaturan «Orientasi» mempertahankan arah setiap halaman («Seperti aslinya») atau memaksakan «Potret» atau «Lanskap» pada semuanya.',
        },
        {
          titre: 'Klik «Ubah ukuran»',
          texte:
            'VellumPDF menskalakan isi setiap halaman tanpa mengubah bentuk atau memotongnya, dan menengahkannya dalam format baru. Hasilnya menampilkan ukuran awal dan ukuran akhir.',
        },
      ],
      note:
        'Format «terdeteksi» yang ditampilkan hanya berlaku untuk halaman pertama: jika halaman memiliki ukuran berbeda-beda, masing-masing tetap diubah ukurannya sesuai format aslinya sendiri.',
    },
    nl: {
      titre: 'Hoe u een PDF van formaat verandert, stap voor stap',
      intro:
        'Formaat wijzigen brengt alle pagina’s naar hetzelfde formaat, standaard of op maat, of schaalt ze, met behoud of oplegging van de oriëntatie.',
      steps: [
        {
          titre: 'Sleep de PDF waarvan u het formaat wilt wijzigen hierheen',
          texte:
            'Sleep het bestand naar het invoervak of klik om het te doorzoeken. VellumPDF herkent het formaat van de eerste pagina: een standaardformaat van A0 tot A6, Letter, Legal, of een aangepast formaat in millimeter.',
        },
        {
          titre: 'Kies de modus',
          texte:
            '«Doelformaat» biedt een lijst met standaardformaten; «Vrije schaal» accepteert een percentage tussen 10% en 400% van de oorspronkelijke grootte.',
        },
        {
          titre: 'Selecteer het formaat of de schaal',
          texte:
            'De lijst loopt van A0 tot A6 en omvat Letter en Legal; «Aangepast» opent de velden «Breedte (mm)» en «Hoogte (mm)». De instelling «Oriëntatie» behoudt de richting van elke pagina («Zoals het origineel») of legt «Staand» of «Liggend» op voor alle pagina’s.',
        },
        {
          titre: 'Klik op «Formaat wijzigen»',
          texte:
            'VellumPDF schaalt de inhoud van elke pagina zonder te vervormen of bij te snijden, en centreert deze in het nieuwe formaat. Het resultaat toont de begingrootte en de eindgrootte.',
        },
      ],
      note:
        'Het weergegeven «gedetecteerde» formaat verwijst alleen naar de eerste pagina: hebben de pagina’s verschillende afmetingen, dan wordt elke pagina toch aangepast volgens haar eigen oorspronkelijke formaat.',
    },
    vi: {
      titre: 'Cách thay đổi kích thước PDF, từng bước một',
      intro:
        'Thay đổi kích thước đưa tất cả các trang về cùng một khổ, chuẩn hoặc theo yêu cầu, hoặc thu phóng chúng, trong khi giữ nguyên hoặc áp đặt hướng trang.',
      steps: [
        {
          titre: 'Thả PDF cần thay đổi kích thước vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. VellumPDF phát hiện khổ của trang đầu tiên: một khổ chuẩn từ A0 đến A6, Letter, Legal, hoặc một khổ tùy chỉnh theo milimét.',
        },
        {
          titre: 'Chọn chế độ',
          texte:
            '«Khổ đích» đưa ra danh sách các khổ chuẩn; «Tỷ lệ tự do» chấp nhận tỷ lệ phần trăm từ 10 % đến 400 % so với kích thước gốc.',
        },
        {
          titre: 'Chọn khổ hoặc tỷ lệ',
          texte:
            'Danh sách trải từ A0 đến A6 và bao gồm Letter và Legal; «Tùy chỉnh» mở ra các ô «Chiều rộng (mm)» và «Chiều cao (mm)». Mục «Hướng trang» giữ nguyên hướng của mỗi trang («Như bản gốc») hoặc áp đặt «Dọc» hoặc «Ngang» cho tất cả.',
        },
        {
          titre: 'Nhấp «Thay đổi kích thước»',
          texte:
            'VellumPDF thu phóng nội dung của mỗi trang mà không làm biến dạng hay cắt xén, và căn giữa nội dung trong khổ mới. Kết quả hiển thị kích thước ban đầu và kích thước cuối cùng.',
        },
      ],
      note:
        'Khổ «đã phát hiện» hiển thị chỉ dựa trên trang đầu tiên: nếu các trang có kích thước khác nhau, mỗi trang vẫn được thay đổi kích thước theo khổ gốc riêng của nó.',
    },
  },

  livret: {
    fr: {
      titre: 'Comment imprimer un PDF en livret, étape par étape',
      intro:
        'Livret dispose plusieurs pages sur chaque feuille : en cahier à plier, avec l’ordre de pliage déjà calculé, ou simplement plusieurs pages côte à côte.',
      steps: [
        {
          titre: 'Déposez le PDF à mettre en page',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Le nombre de pages du document s’affiche aussitôt.',
        },
        {
          titre: 'Choisissez le mode',
          texte:
            '« Livret » impose deux pages par face dans l’ordre calculé pour le pliage — la disposition est alors fixe. « Plusieurs pages par feuille » propose de choisir librement 2, 4, 6, 8, 9 ou 16 pages par feuille.',
        },
        {
          titre: 'Réglez le format et l’orientation, si la disposition le permet',
          texte:
            'Pour les grilles de 6, 8, 9 ou 16 pages, un format de feuille (A4, A3, Letter) et une orientation portrait ou paysage s’ajoutent, avec un espace entre les pages et un cadre fin optionnel.',
        },
        {
          titre: 'Ajustez la marge autour de chaque page',
          texte:
            'Un champ en millimètres définit la marge de chaque case ; une marge trop grande pour la case déclenche un message et bloque le bouton de génération.',
        },
        {
          titre: 'Cliquez sur « Générer les feuilles »',
          texte:
            'En mode livret, un encadré rappelle d’imprimer en recto-verso avec retournement sur le bord court, puis de plier la pile au milieu pour retrouver les pages dans l’ordre de lecture.',
        },
      ],
      note:
        'En mode livret, le nombre de pages est complété à un multiple de quatre par des cases blanches si nécessaire — c’est normal, la disposition l’exige pour un pliage correct.',
    },
    de: {
      titre: 'PDF als Broschüre drucken: Schritt für Schritt',
      intro:
        'Livret ordnet mehrere Seiten auf jedem Blatt an: als zu faltendes Heft, mit bereits berechneter Falzreihenfolge, oder einfach mehrere Seiten nebeneinander.',
      steps: [
        {
          titre: 'Legen Sie das umzubauende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Die Seitenzahl des Dokuments erscheint sofort.',
        },
        {
          titre: 'Wählen Sie den Modus',
          texte:
            '«Broschüre» legt zwei Seiten pro Blattseite in der für das Falten berechneten Reihenfolge fest — die Anordnung ist dann fix. «Mehrere Seiten pro Blatt» lässt frei zwischen 2, 4, 6, 8, 9 oder 16 Seiten pro Blatt wählen.',
        },
        {
          titre: 'Stellen Sie Format und Ausrichtung ein, sofern die Anordnung es erlaubt',
          texte:
            'Bei den Rastern mit 6, 8, 9 oder 16 Seiten kommen ein Blattformat (A4, A3, Letter) und eine Ausrichtung — Hoch- oder Querformat — hinzu, mit einem Abstand zwischen den Seiten und einem optionalen feinen Rahmen.',
        },
        {
          titre: 'Passen Sie den Rand um jede Seite an',
          texte:
            'Ein Feld in Millimetern legt den Rand jedes Feldes fest; ein für das Feld zu grosser Rand löst eine Meldung aus und blockiert den Button zum Erstellen.',
        },
        {
          titre: 'Klicken Sie auf «Seiten erstellen»',
          texte:
            'Im Broschüren-Modus erinnert ein Hinweisfeld daran, beidseitig mit Wenden an der kurzen Kante zu drucken und anschliessend den Stapel in der Mitte zu falten, damit die Seiten in der Lesereihenfolge folgen.',
        },
      ],
      note:
        'Im Broschüren-Modus wird die Seitenzahl bei Bedarf mit leeren Feldern auf ein Vielfaches von vier ergänzt — das ist normal, die Anordnung braucht das für ein korrektes Falten.',
    },
    it: {
      titre: 'Come stampare un PDF come libretto, passo dopo passo',
      intro:
        'Livret dispone più pagine su ogni foglio: come fascicolo da piegare, con l’ordine di piegatura già calcolato, oppure semplicemente più pagine affiancate.',
      steps: [
        {
          titre: 'Depositi il PDF da impaginare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Il numero di pagine del documento appare subito.',
        },
        {
          titre: 'Scelga la modalità',
          texte:
            '«Libretto» impone due pagine per facciata nell’ordine calcolato per la piegatura — la disposizione è allora fissa. «Più pagine per foglio» permette di scegliere liberamente 2, 4, 6, 8, 9 o 16 pagine per foglio.',
        },
        {
          titre: 'Regoli formato e orientamento, se la disposizione lo consente',
          texte:
            'Per le griglie a 6, 8, 9 o 16 pagine si aggiungono un formato del foglio (A4, A3, Letter) e un orientamento verticale o orizzontale, con uno spazio tra le pagine e una sottile cornice opzionale.',
        },
        {
          titre: 'Regoli il margine attorno a ogni pagina',
          texte:
            'Un campo in millimetri definisce il margine di ogni cella; un margine troppo grande per la cella genera un messaggio e blocca il pulsante di generazione.',
        },
        {
          titre: 'Clicchi su «Generi le pagine»',
          texte:
            'In modalità libretto, un riquadro ricorda di stampare fronte-retro con rotazione sul lato corto e poi di piegare la pila al centro, per ritrovare le pagine nell’ordine di lettura.',
        },
      ],
      note:
        'In modalità libretto, il numero di pagine viene completato a un multiplo di quattro con celle bianche se necessario — è normale, la disposizione lo richiede per una piegatura corretta.',
    },
    en: {
      titre: 'How to print a PDF as a booklet, step by step',
      intro:
        'Booklet lays out several pages on each sheet: as a fold-and-staple booklet with the folding order already worked out, or simply several pages side by side.',
      steps: [
        {
          titre: 'Drop in the PDF to lay out',
          texte:
            'Drag the file onto the drop area, or click to browse for it. The document’s page count appears right away.',
        },
        {
          titre: 'Choose the mode',
          texte:
            '“Booklet” fixes two pages per side in the order required for folding — the layout is then fixed. “Multiple pages per sheet” lets you freely pick 2, 4, 6, 8, 9, or 16 pages per sheet.',
        },
        {
          titre: 'Set the sheet format and orientation, if the layout allows it',
          texte:
            'For the 6-, 8-, 9-, or 16-page grids, a sheet format (A4, A3, Letter) and an orientation — portrait or landscape — are added, along with spacing between pages and an optional thin frame.',
        },
        {
          titre: 'Adjust the margin around each page',
          texte:
            'A field in millimetres sets the margin of every cell; a margin too large for the cell triggers a message and blocks the generate button.',
        },
        {
          titre: 'Click “Generate sheets”',
          texte:
            'In booklet mode, a hint box reminds you to print double-sided flipping on the short edge, then fold the stack in the middle so the pages follow in reading order.',
        },
      ],
      note:
        'In booklet mode, the page count is padded up to a multiple of four with blank cells when needed — that is expected, the layout requires it for correct folding.',
    },
    es: {
      titre: 'Cómo imprimir un PDF como folleto, paso a paso',
      intro:
        'Folleto coloca varias páginas en cada hoja: como cuadernillo para plegar, con el orden de plegado ya calculado, o simplemente varias páginas una junto a otra.',
      steps: [
        {
          titre: 'Suelte el PDF a maquetar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. El número de páginas del documento se muestra de inmediato.',
        },
        {
          titre: 'Elija el modo',
          texte:
            '«Folleto» impone dos páginas por cara en el orden calculado para el plegado — la disposición es entonces fija. «Varias páginas por hoja» permite elegir libremente 2, 4, 6, 8, 9 o 16 páginas por hoja.',
        },
        {
          titre: 'Ajuste el formato y la orientación, si la disposición lo permite',
          texte:
            'Para las cuadrículas de 6, 8, 9 o 16 páginas, se añaden un formato de hoja (A4, A3, Letter) y una orientación vertical u horizontal, con un espacio entre páginas y un marco fino opcional.',
        },
        {
          titre: 'Ajuste el margen alrededor de cada página',
          texte:
            'Un campo en milímetros define el margen de cada casilla; un margen demasiado grande para la casilla genera un mensaje y bloquea el botón de generación.',
        },
        {
          titre: 'Haga clic en «Generar las hojas»',
          texte:
            'En modo folleto, un recuadro recuerda que hay que imprimir a doble cara volteando por el borde corto, y luego plegar la pila por la mitad para recuperar las páginas en el orden de lectura.',
        },
      ],
      note:
        'En modo folleto, el número de páginas se completa hasta un múltiplo de cuatro con casillas en blanco si es necesario — es normal, la disposición lo exige para un plegado correcto.',
    },
    pt: {
      titre: 'Como imprimir um PDF como livreto, passo a passo',
      intro:
        'Livreto coloca várias páginas em cada folha: como caderno para dobrar, com a ordem de dobra já calculada, ou simplesmente várias páginas lado a lado.',
      steps: [
        {
          titre: 'Solte o PDF a diagramar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O número de páginas do documento aparece na hora.',
        },
        {
          titre: 'Escolha o modo',
          texte:
            '«Livreto» impõe duas páginas por face na ordem calculada para a dobra — a disposição fica então fixa. «Várias páginas por folha» permite escolher livremente 2, 4, 6, 8, 9 ou 16 páginas por folha.',
        },
        {
          titre: 'Ajuste o formato e a orientação, se a disposição permitir',
          texte:
            'Para as grades de 6, 8, 9 ou 16 páginas, somam-se um formato de folha (A4, A3, Letter) e uma orientação retrato ou paisagem, com um espaço entre as páginas e uma moldura fina opcional.',
        },
        {
          titre: 'Ajuste a margem em volta de cada página',
          texte:
            'Um campo em milímetros define a margem de cada célula; uma margem grande demais para a célula gera uma mensagem e bloqueia o botão de geração.',
        },
        {
          titre: 'Clique em «Gerar as folhas»',
          texte:
            'No modo livreto, um quadro lembra que é preciso imprimir frente e verso virando pela borda curta, e depois dobrar a pilha ao meio para recuperar as páginas na ordem de leitura.',
        },
      ],
      note:
        'No modo livreto, o número de páginas é completado até um múltiplo de quatro com células em branco, se necessário — é normal, a disposição exige isso para uma dobra correta.',
    },
    hi: {
      titre: 'PDF को बुकलेट के रूप में कैसे प्रिंट करें, चरण-दर-चरण',
      intro:
        'बुकलेट हर शीट पर कई पृष्ठ रखती है: मोड़ने वाली कॉपी की तरह, मोड़ने का क्रम पहले से निकाला हुआ, या बस कई पृष्ठ अगल-बगल।',
      steps: [
        {
          titre: 'लेआउट बनाने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। दस्तावेज़ के पृष्ठों की संख्या तुरंत दिखती है।',
        },
        {
          titre: 'तरीका चुनें',
          texte:
            '“बुकलेट (मोड़ने के लिए)” हर तरफ़ दो पृष्ठ रखता है, मोड़ने के लिए निकाले गए क्रम में — तब लेआउट तय रहता है। “प्रति शीट कई पृष्ठ” में प्रति शीट 2, 4, 6, 8, 9 या 16 पृष्ठ खुलकर चुने जा सकते हैं।',
        },
        {
          titre: 'अगर लेआउट इजाज़त दे तो आकार और ओरिएंटेशन तय करें',
          texte:
            '6, 8, 9 या 16 पृष्ठों के ग्रिड के लिए, शीट का आकार (A4, A3, Letter) और पोर्ट्रेट या लैंडस्केप ओरिएंटेशन जुड़ जाते हैं, पृष्ठों के बीच जगह और एक वैकल्पिक पतले फ़्रेम के साथ।',
        },
        {
          titre: 'हर पृष्ठ के चारों ओर का हाशिया ठीक करें',
          texte:
            'मिलीमीटर में एक फ़ील्ड हर खाने का हाशिया तय करता है; खाने के लिए बहुत बड़ा हाशिया एक संदेश देता है और बनाने का बटन रोक देता है।',
        },
        {
          titre: '“शीट बनाएँ” पर क्लिक करें',
          texte:
            'बुकलेट मोड में, एक बॉक्स याद दिलाता है कि दोनों तरफ़ प्रिंट करें, छोटे किनारे से पलटते हुए, फिर ढेर को बीच से मोड़ें ताकि पृष्ठ पढ़ने के क्रम में मिलें।',
        },
      ],
      note:
        'बुकलेट मोड में, पृष्ठों की संख्या ज़रूरत पड़ने पर खाली खानों से चार के गुणज तक पूरी की जाती है — यह सामान्य है, सही मोड़ाई के लिए लेआउट को इसकी ज़रूरत होती है।',
    },
    ar: {
      titre: 'كيف تطبع ملف PDF على شكل كتيّب، خطوة بخطوة',
      intro:
        'يرتّب الكتيّب عدة صفحات على كل ورقة: في دفتر للطي، بترتيب الطي المحسوب سلفًا، أو ببساطة عدة صفحات جنبًا إلى جنب.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تنسيقه',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يظهر عدد صفحات المستند فورًا.',
        },
        {
          titre: 'اختر الوضع',
          texte:
            'يفرض «كتيّب (للطي)» صفحتين في كل وجه بالترتيب المحسوب للطي — فيكون التخطيط ثابتًا. ويتيح «عدة صفحات في الورقة» أن تختار بحرية 2 أو 4 أو 6 أو 8 أو 9 أو 16 صفحة في الورقة.',
        },
        {
          titre: 'اضبط المقاس والاتجاه، إذا سمح التخطيط بذلك',
          texte:
            'في الشبكات من 6 أو 8 أو 9 أو 16 صفحة، يُضاف مقاس للورقة (A4 أو A3 أو Letter) واتجاه عمودي أو أفقي، مع مسافة بين الصفحات وإطار رفيع اختياري.',
        },
        {
          titre: 'اضبط الهامش حول كل صفحة',
          texte:
            'يحدد حقل بالمليمتر هامش كل خانة؛ وإذا كان الهامش كبيرًا جدًا بالنسبة إلى الخانة، فتظهر رسالة ويُعطَّل زر الإنشاء.',
        },
        {
          titre: 'انقر على «إنشاء الأوراق»',
          texte:
            'في وضع الكتيّب، يذكّر إطار بالطباعة على الوجهين مع القلب على الحافة القصيرة، ثم بطي الرزمة من المنتصف لتجد الصفحات بترتيب القراءة.',
        },
      ],
      note:
        'في وضع الكتيّب، يُكمَّل عدد الصفحات إلى مضاعف للأربعة بخانات فارغة عند الحاجة — وهذا طبيعي، فالتخطيط يتطلب ذلك لطي صحيح.',
    },
    th: {
      titre: 'วิธีพิมพ์ PDF เป็นสมุดเล่มเล็กทีละขั้นตอน',
      intro:
        'สมุดเล่มเล็กจัดหลายหน้าไว้บนกระดาษแต่ละแผ่น เป็นเล่มที่พับได้ โดยคำนวณลำดับการพับไว้แล้ว หรือเพียงวางหลายหน้าเคียงกัน',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการจัดหน้า',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก จำนวนหน้าของเอกสารจะแสดงทันที',
        },
        {
          titre: 'เลือกโหมด',
          texte:
            '“สมุดเล่มเล็ก” บังคับสองหน้าต่อด้านตามลำดับที่คำนวณไว้สำหรับการพับ การจัดวางจึงคงที่ “หลายหน้าต่อแผ่น” ให้เลือกได้อิสระ 2, 4, 6, 8, 9 หรือ 16 หน้าต่อแผ่น',
        },
        {
          titre: 'ตั้งค่าขนาดและทิศทาง หากการจัดวางอนุญาต',
          texte:
            'สำหรับตาราง 6, 8, 9 หรือ 16 หน้า จะมีขนาดแผ่น (A4, A3, Letter) และทิศทางแนวตั้งหรือแนวนอนเพิ่มเข้ามา พร้อมระยะห่างระหว่างหน้าและกรอบบางที่เลือกใช้ได้',
        },
        {
          titre: 'ปรับระยะขอบรอบแต่ละหน้า',
          texte:
            'ช่องที่เป็นมิลลิเมตรกำหนดระยะขอบของแต่ละช่อง หากระยะขอบใหญ่เกินไปสำหรับช่อง จะมีข้อความแจ้งและปุ่มสร้างจะกดไม่ได้',
        },
        {
          titre: 'คลิก “สร้างแผ่น”',
          texte:
            'ในโหมดสมุดเล่มเล็ก จะมีกรอบเตือนให้พิมพ์สองหน้าโดยพลิกตามขอบสั้น แล้วพับกองกระดาษตรงกลางเพื่อให้หน้าเรียงตามลำดับการอ่าน',
        },
      ],
      note:
        'ในโหมดสมุดเล่มเล็ก จำนวนหน้าจะถูกเติมให้เป็นทวีคูณของสี่ด้วยช่องว่างหากจำเป็น ซึ่งเป็นเรื่องปกติ เพราะการจัดวางต้องการเพื่อให้พับได้ถูกต้อง',
    },
    ja: {
      titre: 'PDFを小冊子として印刷する手順',
      intro:
        '小冊子は、1枚の用紙に複数のページを配置します。折りたたんで使う冊子として、折り順を計算済みで配置することも、単にページを並べることもできます。',
      steps: [
        {
          titre: '割り付けたいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。ドキュメントのページ数が、すぐに表示されます。',
        },
        {
          titre: 'モードを選ぶ',
          texte:
            '「小冊子（折りたたみ用）」は、折りたたみ用に計算された順序で、1面に2ページを配置します。そのため、レイアウトは固定です。「1枚に複数ページ」では、1枚あたり2、4、6、8、9、16ページを自由に選べます。',
        },
        {
          titre: 'レイアウトが許す場合は、用紙サイズと向きを調整する',
          texte:
            '6、8、9、16ページのグリッドでは、用紙サイズ（A4、A3、Letter）と、縦または横の向きが加わります。ページ間の間隔や、任意の細い枠も設定できます。',
        },
        {
          titre: '各ページの周囲の余白を調整する',
          texte:
            'ミリメートルで指定する欄が、各セルの余白を決めます。セルに対して大きすぎる余白を指定すると、メッセージが表示され、作成ボタンがロックされます。',
        },
        {
          titre: '「用紙を作成」をクリックする',
          texte:
            '小冊子モードでは、枠の中に、短辺をとじて両面印刷してから、束を半分に折ると、ページが読む順序に戻る、という案内が表示されます。',
        },
      ],
      note:
        '小冊子モードでは、必要に応じて、ページ数が4の倍数になるまで、白紙のセルで補われます。正しく折れるために、このレイアウトが必要とするもので、正常な動作です。',
    },
    uk: {
      titre: 'Як надрукувати PDF буклетом, крок за кроком',
      intro:
        'Буклет розміщує кілька сторінок на кожному аркуші: зошитом для складання з уже обчисленим порядком складання або просто кількома сторінками поруч.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба зверстати',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Кількість сторінок документа зʼявляється одразу.',
        },
        {
          titre: 'Оберіть режим',
          texte:
            '«Буклет» накладає дві сторінки на сторону в порядку, обчисленому для складання: розташування тоді фіксоване. «Кілька сторінок на аркуші» дає змогу вільно обрати 2, 4, 6, 8, 9 чи 16 сторінок на аркуші.',
        },
        {
          titre: 'Налаштуйте формат і орієнтацію, якщо розташування це дозволяє',
          texte:
            'Для сіток із 6, 8, 9 чи 16 сторінок додаються формат аркуша (A4, A3, Letter) і книжкова чи альбомна орієнтація, із проміжком між сторінками та необовʼязковою тонкою рамкою.',
        },
        {
          titre: 'Налаштуйте поле навколо кожної сторінки',
          texte:
            'Поле в міліметрах задає поле кожної клітинки; надто велике для клітинки поле викликає повідомлення й блокує кнопку створення.',
        },
        {
          titre: 'Натисніть «Створити аркуші»',
          texte:
            'У режимі буклета рамка нагадує друкувати з двох боків, перегортаючи по короткому краю, а потім скласти стос навпіл, щоб сторінки опинилися в порядку читання.',
        },
      ],
      note:
        'У режимі буклета кількість сторінок за потреби доповнюється порожніми клітинками до кратної чотирьом: це нормально, розташування вимагає цього для правильного складання.',
    },
    ko: {
      titre: 'PDF를 소책자로 인쇄하는 방법, 단계별 안내',
      intro:
        '소책자는 한 장에 여러 페이지를 배치합니다. 접는 책자로서 접는 순서가 이미 계산된 방식이거나, 단순히 여러 페이지를 나란히 놓는 방식입니다.',
      steps: [
        {
          titre: '배치할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 문서의 페이지 수가 바로 표시됩니다.',
        },
        {
          titre: '모드를 선택하세요',
          texte:
            '「소책자」는 접는 순서에 맞게 계산된 순서로 한 면에 두 페이지를 배치하며, 이때 배치는 고정됩니다. 「한 장에 여러 페이지」는 한 장에 2, 4, 6, 8, 9, 16페이지 중에서 자유롭게 선택할 수 있습니다.',
        },
        {
          titre: '배치가 허용하면 용지 크기와 방향을 조정하세요',
          texte:
            '6, 8, 9, 16페이지 격자에는 용지 크기(A4, A3, Letter)와 세로 또는 가로 방향이 더해지며, 페이지 사이의 간격과 선택 사항인 가는 테두리도 지정할 수 있습니다.',
        },
        {
          titre: '각 페이지 둘레의 여백을 조정하세요',
          texte:
            '밀리미터 단위의 입력란이 각 칸의 여백을 정합니다. 칸에 비해 너무 큰 여백은 메시지를 띄우고 생성 버튼을 막습니다.',
        },
        {
          titre: '「용지 만들기」를 클릭하세요',
          texte:
            '소책자 모드에서는 짧은 변 기준으로 넘기는 양면 인쇄를 한 뒤 묶음을 반으로 접어야 페이지가 읽는 순서대로 맞춰진다는 안내가 표시됩니다.',
        },
      ],
      note:
        '소책자 모드에서는 필요하면 페이지 수가 4의 배수가 되도록 빈 칸이 채워집니다. 올바르게 접으려면 배치에 필요한 정상적인 동작입니다.',
    },
    ru: {
      titre: 'Как напечатать PDF буклетом, шаг за шагом',
      intro:
        '«Буклет» размещает несколько страниц на каждом листе: в виде тетради для сгибания, с уже рассчитанным порядком сгибания, или просто несколько страниц рядом.',
      steps: [
        {
          titre: 'Перетащите PDF для вёрстки',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Число страниц документа сразу отображается.',
        },
        {
          titre: 'Выберите режим',
          texte:
            '«Буклет (для сгибания)» задаёт две страницы на стороне в порядке, рассчитанном для сгибания, — раскладка при этом фиксирована. «Несколько страниц на листе» позволяет свободно выбрать 2, 4, 6, 8, 9 или 16 страниц на листе.',
        },
        {
          titre: 'Настройте формат и ориентацию, если раскладка это позволяет',
          texte:
            'Для сеток из 6, 8, 9 или 16 страниц добавляются формат листа (A4, A3, Letter) и книжная или альбомная ориентация, а также промежуток между страницами и необязательная тонкая рамка.',
        },
        {
          titre: 'Подберите поле вокруг каждой страницы',
          texte:
            'Поле в миллиметрах задаёт отступ каждой ячейки; слишком большое для ячейки поле вызывает сообщение и блокирует кнопку создания.',
        },
        {
          titre: 'Нажмите «Создать листы»',
          texte:
            'В режиме буклета рамка напоминает печатать с двух сторон с переворотом по короткому краю, а затем согнуть стопку посередине, чтобы страницы шли в порядке чтения.',
        },
      ],
      note:
        'В режиме буклета число страниц при необходимости дополняется пустыми ячейками до кратного четырём — это нормально, раскладка требует этого для правильного сгибания.',
    },
    zh: {
      titre: '如何把 PDF 打印成小册子，一步一步来',
      intro:
        '小册子会在每张纸上排布多页：可以是需要折叠的册子，折叠顺序已经算好，也可以只是把多页并排放置。',
      steps: [
        {
          titre: '放入要排版的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。文档的页数会立刻显示出来。',
        },
        {
          titre: '选择模式',
          texte:
            '“小册子（需折叠）”规定每面两页，按折叠所需的顺序排列——这时版式是固定的。“每张纸多页”则可以自由选择每张纸 2、4、6、8、9 或 16 页。',
        },
        {
          titre: '在版式允许时，设置纸张尺寸和方向',
          texte:
            '对于 6、8、9 或 16 页的网格，会增加纸张尺寸（A4、A3、Letter）和纵向或横向的选择，以及页面之间的间距和可选的细边框。',
        },
        {
          titre: '调整每页周围的边距',
          texte:
            '一个以毫米为单位的输入框，设定每个单元的边距；如果边距对单元来说太大，会出现提示，并禁用生成按钮。',
        },
        {
          titre: '点击“生成页面”',
          texte:
            '在小册子模式下，会有一个提示框提醒您：请双面打印并沿短边翻转，然后把这叠纸从中间对折，这样页面就会按阅读顺序排列。',
        },
      ],
      note:
        '在小册子模式下，如有必要，页数会用空白单元补足到四的倍数——这是正常的，版式要求这样才能正确折叠。',
    },
    pl: {
      titre: 'Jak wydrukować plik PDF jako broszurę, krok po kroku',
      intro:
        'Broszura umieszcza kilka stron na każdym arkuszu: jak zeszyt do złożenia, z już obliczoną kolejnością złożenia, albo po prostu kilka stron obok siebie.',
      steps: [
        {
          titre: 'Upuść plik PDF do złożenia',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Liczba stron dokumentu pojawia się od razu.',
        },
        {
          titre: 'Wybierz tryb',
          texte:
            '„Broszura” narzuca dwie strony na stronę arkusza w kolejności obliczonej pod złożenie — układ jest wtedy stały. „Kilka stron na arkuszu” pozwala swobodnie wybrać 2, 4, 6, 8, 9 lub 16 stron na arkusz.',
        },
        {
          titre: 'Dostosuj format i orientację, jeśli układ na to pozwala',
          texte:
            'Dla siatek 6, 8, 9 lub 16 stron dochodzi format arkusza (A4, A3, Letter) i orientacja pionowa lub pozioma, z odstępem między stronami i opcjonalną cienką ramką.',
        },
        {
          titre: 'Dostosuj margines wokół każdej strony',
          texte:
            'Pole w milimetrach określa margines każdej komórki; margines zbyt duży dla komórki generuje komunikat i blokuje przycisk generowania.',
        },
        {
          titre: 'Kliknij „Utwórz arkusze”',
          texte:
            'W trybie broszury ramka przypomina, że trzeba wydrukować dwustronnie, odwracając przy krótkiej krawędzi, a następnie złożyć stos na pół, aby odzyskać strony w kolejności czytania.',
        },
      ],
      note:
        'W trybie broszury liczba stron jest w razie potrzeby uzupełniana do wielokrotności czterech pustymi komórkami — to normalne, układ tego wymaga dla prawidłowego złożenia.',
    },
    tr: {
      titre: 'Bir PDF kitapçık olarak nasıl yazdırılır, adım adım',
      intro:
        'Kitapçık, her yaprağa birden çok sayfa yerleştirir: katlama sırası önceden hesaplanmış, katlanacak bir defter olarak ya da yalnızca yan yana birkaç sayfa olarak.',
      steps: [
        {
          titre: 'Sayfa düzeni yapılacak PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Belgenin sayfa sayısı hemen görüntülenir.',
        },
        {
          titre: 'Kipi seçin',
          texte:
            '«Kitapçık», katlama için hesaplanan sırayla her yüze iki sayfa yerleştirir — düzen bu durumda sabittir. «Yaprak başına birden çok sayfa» ise yaprak başına serbestçe 2, 4, 6, 8, 9 veya 16 sayfa seçmeyi önerir.',
        },
        {
          titre: 'Düzen izin veriyorsa biçimi ve yönlendirmeyi ayarlayın',
          texte:
            '6, 8, 9 veya 16 sayfalık ızgaralarda, bir yaprak biçimi (A4, A3, Letter) ve dikey ya da yatay bir yönlendirme eklenir; sayfalar arasında bir boşluk ve isteğe bağlı ince bir çerçeve de bulunur.',
        },
        {
          titre: 'Her sayfanın çevresindeki kenar boşluğunu ayarlayın',
          texte:
            'Milimetre cinsinden bir alan, her kutunun kenar boşluğunu belirler; kutu için çok büyük bir kenar boşluğu bir mesaj tetikler ve oluşturma düğmesini engeller.',
        },
        {
          titre: '«Yaprakları Oluştur» düğmesine tıklayın',
          texte:
            'Kitapçık kipinde bir bilgi kutusu, kısa kenardan çevirerek çift taraflı yazdırmayı, ardından sayfaları okuma sırasına göre bulmak için yığını ortadan katlamayı hatırlatır.',
        },
      ],
      note:
        'Kitapçık kipinde, gerekirse sayfa sayısı boş kutularla dörde bölünebilir bir sayıya tamamlanır — bu normaldir, düzen doğru bir katlama için bunu gerektirir.',
    },
    id: {
      titre: 'Cara mencetak PDF sebagai buklet, langkah demi langkah',
      intro:
        'Buklet menata beberapa halaman pada setiap lembar: sebagai bundel yang dilipat, dengan urutan lipatan yang sudah dihitung, atau sekadar beberapa halaman berdampingan.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin ditata',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Jumlah halaman dokumen langsung ditampilkan.',
        },
        {
          titre: 'Pilih mode',
          texte:
            '«Buklet» memaksakan dua halaman per sisi dalam urutan yang dihitung untuk pelipatan — tata letaknya tetap. «Beberapa halaman per lembar» menawarkan pilihan bebas 2, 4, 6, 8, 9, atau 16 halaman per lembar.',
        },
        {
          titre: 'Atur format dan orientasi, jika tata letaknya memungkinkan',
          texte:
            'Untuk kisi 6, 8, 9, atau 16 halaman, format lembar (A4, A3, Letter) dan orientasi potret atau lanskap ditambahkan, dengan ruang antar halaman dan bingkai tipis opsional.',
        },
        {
          titre: 'Sesuaikan margin di sekeliling setiap halaman',
          texte:
            'Sebuah kolom dalam milimeter menentukan margin setiap kotak; margin yang terlalu besar untuk kotaknya memicu pesan dan memblokir tombol pembuatan.',
        },
        {
          titre: 'Klik «Buat lembar»',
          texte:
            'Pada mode buklet, sebuah kotak mengingatkan untuk mencetak bolak-balik dengan pembalikan pada sisi pendek, lalu melipat tumpukan di tengah untuk mendapatkan halaman sesuai urutan baca.',
        },
      ],
      note:
        'Pada mode buklet, jumlah halaman dilengkapi menjadi kelipatan empat dengan kotak kosong jika perlu — ini normal, tata letaknya mensyaratkan hal ini untuk pelipatan yang benar.',
    },
    nl: {
      titre: 'Hoe u een PDF als boekje afdrukt, stap voor stap',
      intro:
        'Boekje plaatst meerdere pagina’s op elk vel: als katern om te vouwen, met de vouwvolgorde al berekend, of gewoon meerdere pagina’s naast elkaar.',
      steps: [
        {
          titre: 'Sleep de op te maken PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Het aantal pagina’s van het document verschijnt meteen.',
        },
        {
          titre: 'Kies de modus',
          texte:
            '«Boekje» legt twee pagina’s per zijde op in de berekende vouwvolgorde — de indeling ligt dan vast. «Meerdere pagina’s per vel» laat u vrij kiezen tussen 2, 4, 6, 8, 9 of 16 pagina’s per vel.',
        },
        {
          titre: 'Pas het formaat en de oriëntatie aan, indien de indeling dat toelaat',
          texte:
            'Bij de roosters van 6, 8, 9 of 16 pagina’s komen daar een velformaat (A4, A3, Letter) en een staande of liggende oriëntatie bij, met een ruimte tussen de pagina’s en een optioneel dun kader.',
        },
        {
          titre: 'Pas de marge rond elke pagina aan',
          texte:
            'Een veld in millimeter bepaalt de marge van elke cel; een marge die te groot is voor de cel geeft een melding en blokkeert de genereerknop.',
        },
        {
          titre: 'Klik op «Vellen genereren»',
          texte:
            'In de boekjesmodus herinnert een kader eraan dat u dubbelzijdig moet afdrukken met omslag over de korte rand, en de stapel daarna in het midden moet vouwen om de pagina’s in leesvolgorde terug te krijgen.',
        },
      ],
      note:
        'In de boekjesmodus wordt het aantal pagina’s indien nodig aangevuld tot een veelvoud van vier met lege cellen — dat is normaal, de indeling vereist dit voor een correcte vouw.',
    },
    vi: {
      titre: 'Cách in PDF dạng tập gấp, từng bước một',
      intro:
        'Tập gấp sắp xếp nhiều trang trên mỗi tờ giấy: dưới dạng tập sách để gấp, với thứ tự gấp đã được tính sẵn, hoặc đơn giản là nhiều trang đặt cạnh nhau.',
      steps: [
        {
          titre: 'Thả PDF cần dàn trang vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Số trang của tài liệu hiện ra ngay lập tức.',
        },
        {
          titre: 'Chọn chế độ',
          texte:
            '«Tập gấp» áp đặt hai trang mỗi mặt theo thứ tự đã tính cho việc gấp — bố cục lúc này cố định. «Nhiều trang mỗi tờ» cho phép tự do chọn 2, 4, 6, 8, 9 hoặc 16 trang mỗi tờ.',
        },
        {
          titre: 'Chỉnh khổ giấy và hướng giấy, nếu bố cục cho phép',
          texte:
            'Với các lưới 6, 8, 9 hoặc 16 trang, có thêm khổ giấy (A4, A3, Letter) và hướng dọc hoặc ngang, cùng khoảng cách giữa các trang và một khung viền mỏng tùy chọn.',
        },
        {
          titre: 'Chỉnh lề quanh mỗi trang',
          texte:
            'Một ô nhập theo milimét xác định lề của mỗi ô lưới; lề quá lớn so với ô lưới sẽ kích hoạt một thông báo và khóa nút tạo tệp.',
        },
        {
          titre: 'Nhấp «Tạo các tờ giấy»',
          texte:
            'Ở chế độ tập gấp, một khung ghi chú nhắc bạn in hai mặt lật theo cạnh ngắn, rồi gấp đôi chồng giấy lại để các trang trở về đúng thứ tự đọc.',
        },
      ],
      note:
        'Ở chế độ tập gấp, số trang được bổ sung cho đủ bội số của bốn bằng các ô trắng nếu cần — đây là điều bình thường, bố cục đòi hỏi vậy để gấp đúng cách.',
    },
  },

  poster: {
    fr: {
      titre: 'Comment imprimer un PDF en poster, étape par étape',
      intro:
        'Poster éclate une page sur plusieurs feuilles A4, A3 ou Letter à assembler après impression, sans perte de qualité.',
      steps: [
        {
          titre: 'Déposez le PDF à agrandir',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Le nombre de pages du document s’affiche.',
        },
        {
          titre: 'Choisissez la page à agrandir, si le document en compte plusieurs',
          texte:
            '« Une seule page » demande son numéro ; « Toutes les pages » agrandit chacune séparément.',
        },
        {
          titre: 'Réglez le format des feuilles et l’orientation',
          texte:
            'Choisissez A4, A3 ou Letter, puis portrait ou paysage pour les feuilles produites.',
        },
        {
          titre: 'Définissez la taille de l’affiche',
          texte:
            '« Par échelle » accepte un pourcentage de 100 % à 1000 % ; « Par nombre de feuilles » fixe directement le nombre de feuilles en largeur et en hauteur.',
        },
        {
          titre: 'Ajustez le recouvrement et les repères',
          texte:
            'Le recouvrement entre feuilles, en millimètres, sert à les coller après découpe. Les repères de découpe et l’étiquette lettre-numéro de chaque feuille facilitent l’assemblage, visible dans l’aperçu avant de lancer.',
        },
        {
          titre: 'Cliquez sur « Générer le poster »',
          texte:
            'VellumPDF découpe la page agrandie en une feuille par case de la grille, sans jamais transformer le contenu en image : la qualité ne se dégrade pas, même à 1000 %.',
        },
      ],
      note:
        'Un recouvrement trop grand pour le format de feuille choisi bloque la génération : réduisez-le pour continuer.',
    },
    de: {
      titre: 'PDF als Poster drucken: Schritt für Schritt',
      intro:
        'Poster teilt eine Seite auf mehrere A4-, A3- oder Letter-Blätter auf, die Sie nach dem Druck zusammenkleben, ohne Qualitätsverlust.',
      steps: [
        {
          titre: 'Legen Sie das zu vergrössernde PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Die Seitenzahl des Dokuments erscheint.',
        },
        {
          titre: 'Wählen Sie die zu vergrössernde Seite, falls das Dokument mehrere hat',
          texte:
            '«Nur eine Seite» verlangt deren Nummer; «Alle Seiten» vergrössert jede einzeln.',
        },
        {
          titre: 'Stellen Sie Blattformat und Ausrichtung ein',
          texte:
            'Wählen Sie A4, A3 oder Letter, dann Hoch- oder Querformat für die erzeugten Blätter.',
        },
        {
          titre: 'Legen Sie die Postergrösse fest',
          texte:
            '«Nach Massstab» akzeptiert einen Prozentwert von 100 % bis 1000 %; «Nach Blattanzahl» legt direkt die Anzahl Blätter in Breite und Höhe fest.',
        },
        {
          titre: 'Passen Sie Überlappung und Marken an',
          texte:
            'Die Überlappung zwischen den Blättern, in Millimetern, dient zum Kleben nach dem Zuschnitt. Schnittmarken und die Buchstabe-Zahl-Beschriftung jedes Blatts erleichtern das Zusammensetzen, sichtbar in der Vorschau vor dem Start.',
        },
        {
          titre: 'Klicken Sie auf «Poster erstellen»',
          texte:
            'VellumPDF teilt die vergrösserte Seite in ein Blatt je Rasterfeld auf, ohne den Inhalt je in ein Bild umzuwandeln: Die Qualität leidet nicht, selbst bei 1000 %.',
        },
      ],
      note:
        'Eine für das gewählte Blattformat zu grosse Überlappung blockiert die Erstellung: Verringern Sie sie, um fortzufahren.',
    },
    it: {
      titre: 'Come stampare un PDF come poster, passo dopo passo',
      intro:
        'Poster suddivide una pagina su più fogli A4, A3 o Letter da assemblare dopo la stampa, senza perdita di qualità.',
      steps: [
        {
          titre: 'Depositi il PDF da ingrandire',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Il numero di pagine del documento appare.',
        },
        {
          titre: 'Scelga la pagina da ingrandire, se il documento ne ha più di una',
          texte:
            '«Una sola pagina» richiede il suo numero; «Tutte le pagine» ingrandisce ciascuna separatamente.',
        },
        {
          titre: 'Regoli il formato dei fogli e l’orientamento',
          texte:
            'Scelga A4, A3 o Letter, poi verticale o orizzontale per i fogli prodotti.',
        },
        {
          titre: 'Definisca la dimensione del manifesto',
          texte:
            '«Per scala» accetta una percentuale dal 100 % al 1000 %; «Per numero di fogli» fissa direttamente il numero di fogli in larghezza e altezza.',
        },
        {
          titre: 'Regoli la sovrapposizione e i crocini',
          texte:
            'La sovrapposizione tra i fogli, in millimetri, serve a incollarli dopo il taglio. I crocini di taglio e l’etichetta lettera-numero di ogni foglio facilitano l’assemblaggio, visibile nell’anteprima prima di avviare.',
        },
        {
          titre: 'Clicchi su «Generi il poster»',
          texte:
            'VellumPDF suddivide la pagina ingrandita in un foglio per ogni cella della griglia, senza mai trasformare il contenuto in immagine: la qualità non peggiora, anche al 1000 %.',
        },
      ],
      note:
        'Una sovrapposizione troppo grande per il formato di foglio scelto blocca la generazione: la riduca per proseguire.',
    },
    en: {
      titre: 'How to print a PDF as a poster, step by step',
      intro:
        'Poster splits a page across several A4, A3, or Letter sheets to glue together after printing, without any loss of quality.',
      steps: [
        {
          titre: 'Drop in the PDF to enlarge',
          texte:
            'Drag the file onto the drop area, or click to browse for it. The document’s page count appears.',
        },
        {
          titre: 'Choose which page to enlarge, if the document has more than one',
          texte:
            '“A single page” asks for its number; “All pages” enlarges each one separately.',
        },
        {
          titre: 'Set the sheet format and orientation',
          texte:
            'Choose A4, A3, or Letter, then portrait or landscape for the resulting sheets.',
        },
        {
          titre: 'Define the poster size',
          texte:
            '“By scale” accepts a percentage from 100% to 1000%; “By number of sheets” sets the sheet count across and down directly.',
        },
        {
          titre: 'Adjust the overlap and the marks',
          texte:
            'The overlap between sheets, in millimetres, is there to glue them after cutting. Cutting marks and each sheet’s letter-number label make assembly easier, visible in the preview before you start.',
        },
        {
          titre: 'Click “Generate the poster”',
          texte:
            'VellumPDF splits the enlarged page into one sheet per grid cell, without ever turning the content into an image: quality does not degrade, even at 1000%.',
        },
      ],
      note:
        'An overlap too large for the chosen sheet format blocks the generation — reduce it to continue.',
    },
    es: {
      titre: 'Cómo imprimir un PDF como póster, paso a paso',
      intro:
        'Póster divide una página en varias hojas A4, A3 o Letter para pegar después de la impresión, sin pérdida de calidad.',
      steps: [
        {
          titre: 'Suelte el PDF a ampliar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. Se muestra el número de páginas del documento.',
        },
        {
          titre: 'Elija la página a ampliar, si el documento tiene varias',
          texte:
            '«Una sola página» pide su número; «Todas las páginas» amplía cada una por separado.',
        },
        {
          titre: 'Ajuste el formato de las hojas y la orientación',
          texte:
            'Elija A4, A3 o Letter, y luego vertical u horizontal para las hojas producidas.',
        },
        {
          titre: 'Defina el tamaño del cartel',
          texte:
            '«Por escala» acepta un porcentaje de 100 % a 1000 %; «Por número de hojas» fija directamente el número de hojas a lo ancho y a lo alto.',
        },
        {
          titre: 'Ajuste el solape y las marcas',
          texte:
            'El solape entre hojas, en milímetros, sirve para pegarlas después de recortar. Las marcas de corte y la etiqueta letra-número de cada hoja facilitan el montaje, visible en la vista previa antes de iniciar.',
        },
        {
          titre: 'Haga clic en «Generar el póster»',
          texte:
            'VellumPDF divide la página ampliada en una hoja por celda de la cuadrícula, sin convertir nunca el contenido en imagen: la calidad no se degrada, ni siquiera al 1000 %.',
        },
      ],
      note:
        'Un solape demasiado grande para el formato de hoja elegido bloquea la generación: redúzcalo para continuar.',
    },
    pt: {
      titre: 'Como imprimir um PDF como pôster, passo a passo',
      intro:
        'Pôster divide uma página em várias folhas A4, A3 ou Letter para colar depois da impressão, sem perda de qualidade.',
      steps: [
        {
          titre: 'Solte o PDF a ampliar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O número de páginas do documento é exibido.',
        },
        {
          titre: 'Escolha a página a ampliar, se o documento tiver várias',
          texte:
            '«Uma única página» pede o número dela; «Todas as páginas» amplia cada uma separadamente.',
        },
        {
          titre: 'Ajuste o formato das folhas e a orientação',
          texte:
            'Escolha A4, A3 ou Letter, e depois retrato ou paisagem para as folhas produzidas.',
        },
        {
          titre: 'Defina o tamanho do cartaz',
          texte:
            '«Por escala» aceita uma porcentagem de 100 % a 1000 %; «Por número de folhas» define diretamente o número de folhas na largura e na altura.',
        },
        {
          titre: 'Ajuste a sobreposição e as marcas',
          texte:
            'A sobreposição entre folhas, em milímetros, serve para colá-las depois do corte. As marcas de corte e a etiqueta letra-número de cada folha facilitam a montagem, visível na pré-visualização antes de iniciar.',
        },
        {
          titre: 'Clique em «Gerar o pôster»',
          texte:
            'O VellumPDF divide a página ampliada em uma folha por célula da grade, sem nunca converter o conteúdo em imagem: a qualidade não se degrada, nem mesmo a 1000 %.',
        },
      ],
      note:
        'Uma sobreposição grande demais para o formato de folha escolhido bloqueia a geração: reduza-a para continuar.',
    },
    hi: {
      titre: 'PDF को पोस्टर के रूप में कैसे प्रिंट करें, चरण-दर-चरण',
      intro:
        'पोस्टर एक पृष्ठ को कई A4, A3 या Letter शीट पर बाँटता है, जिन्हें प्रिंट के बाद जोड़ना होता है, गुणवत्ता खोए बिना।',
      steps: [
        {
          titre: 'बड़ी करने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। दस्तावेज़ के पृष्ठों की संख्या दिखती है।',
        },
        {
          titre: 'अगर दस्तावेज़ में कई पृष्ठ हों, तो बड़ा करने वाला पृष्ठ चुनें',
          texte:
            '“सिर्फ़ एक पृष्ठ” उसका नंबर पूछता है; “सभी पृष्ठ” हर एक को अलग-अलग बड़ा करता है।',
        },
        {
          titre: 'शीट का आकार और ओरिएंटेशन तय करें',
          texte:
            'A4, A3 या Letter चुनें, फिर बनने वाली शीटों के लिए पोर्ट्रेट या लैंडस्केप।',
        },
        {
          titre: 'पोस्टर का आकार तय करें',
          texte:
            '“स्केल से” 100% से 1000% तक का प्रतिशत स्वीकार करता है; “शीट की संख्या से” चौड़ाई और ऊँचाई में शीटों की संख्या सीधे तय करता है।',
        },
        {
          titre: 'ओवरलैप और निशान ठीक करें',
          texte:
            'शीटों के बीच का ओवरलैप, मिलीमीटर में, कटाई के बाद उन्हें चिपकाने के काम आता है। कटाई के निशान और हर शीट का अक्षर-संख्या लेबल जोड़ने में मदद करते हैं, जो शुरू करने से पहले प्रीव्यू में दिखता है।',
        },
        {
          titre: '“पोस्टर बनाएँ” पर क्लिक करें',
          texte:
            'VellumPDF बड़े किए गए पृष्ठ को ग्रिड के हर खाने के लिए एक शीट में काटता है, सामग्री को कभी इमेज में बदले बिना: 1000% पर भी गुणवत्ता नहीं घटती।',
        },
      ],
      note:
        'चुने गए शीट के आकार के लिए बहुत बड़ा ओवरलैप बनाना रोक देता है: जारी रखने के लिए उसे घटाएँ।',
    },
    ar: {
      titre: 'كيف تطبع ملف PDF على شكل ملصق، خطوة بخطوة',
      intro:
        'يوزّع الملصق صفحة واحدة على عدة أوراق A4 أو A3 أو Letter لتجميعها بعد الطباعة، دون فقدان في الجودة.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تكبيره',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يظهر عدد صفحات المستند.',
        },
        {
          titre: 'اختر الصفحة المراد تكبيرها، إذا كان المستند يضم عدة صفحات',
          texte:
            'يطلب «صفحة واحدة فقط» رقمها؛ ويكبّر «كل الصفحات» كل صفحة على حدة.',
        },
        {
          titre: 'اضبط مقاس الأوراق والاتجاه',
          texte:
            'اختر A4 أو A3 أو Letter، ثم عموديًا أو أفقيًا للأوراق الناتجة.',
        },
        {
          titre: 'حدّد حجم الملصق',
          texte:
            'يقبل «حسب المقياس» نسبة من 100% إلى 1000%؛ ويحدد «حسب عدد الأوراق» مباشرة عدد الأوراق بالعرض وبالارتفاع.',
        },
        {
          titre: 'اضبط التداخل والعلامات',
          texte:
            'يُستخدم التداخل بين الأوراق، بالمليمتر، للصقها بعد القص. وتسهّل علامات القص والملصق التعريفي رقم-حرف على كل ورقة التجميع، وهي ظاهرة في المعاينة قبل البدء.',
        },
        {
          titre: 'انقر على «إنشاء الملصق»',
          texte:
            'يقطّع VellumPDF الصفحة المكبّرة إلى ورقة لكل خانة من الشبكة، دون أن يحوّل المحتوى إلى صورة أبدًا: فلا تتدهور الجودة، حتى عند 1000%.',
        },
      ],
      note:
        'يؤدي تداخل كبير جدًا بالنسبة إلى مقاس الورقة المختار إلى منع الإنشاء: قلّله للمتابعة.',
    },
    th: {
      titre: 'วิธีพิมพ์ PDF เป็นโปสเตอร์ทีละขั้นตอน',
      intro:
        'โปสเตอร์กระจายหนึ่งหน้าลงบนกระดาษ A4, A3 หรือ Letter หลายแผ่น เพื่อนำมาต่อกันหลังพิมพ์ โดยไม่สูญเสียคุณภาพ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการขยาย',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก จำนวนหน้าของเอกสารจะแสดง',
        },
        {
          titre: 'เลือกหน้าที่ต้องการขยาย หากเอกสารมีหลายหน้า',
          texte:
            '“หน้าเดียว” ต้องระบุเลขหน้า “ทุกหน้า” ขยายแต่ละหน้าแยกกัน',
        },
        {
          titre: 'ตั้งค่าขนาดของแผ่นและทิศทาง',
          texte:
            'เลือก A4, A3 หรือ Letter จากนั้นเลือกแนวตั้งหรือแนวนอนสำหรับแผ่นที่สร้างขึ้น',
        },
        {
          titre: 'กำหนดขนาดของโปสเตอร์',
          texte:
            '“ตามอัตราส่วน” รับเปอร์เซ็นต์ตั้งแต่ 100% ถึง 1000% ส่วน “ตามจำนวนแผ่น” กำหนดจำนวนแผ่นตามความกว้างและความสูงโดยตรง',
        },
        {
          titre: 'ปรับส่วนเหลื่อมและเครื่องหมาย',
          texte:
            'ส่วนเหลื่อมระหว่างแผ่น เป็นมิลลิเมตร ใช้สำหรับติดกาวหลังตัด เครื่องหมายตัดและป้ายกำกับตัวอักษรกับเลขของแต่ละแผ่นช่วยให้ประกอบง่ายขึ้น เห็นได้ในตัวอย่างก่อนเริ่ม',
        },
        {
          titre: 'คลิก “สร้างโปสเตอร์”',
          texte:
            'VellumPDF แบ่งหน้าที่ขยายแล้วเป็นหนึ่งแผ่นต่อหนึ่งช่องของตาราง โดยไม่เปลี่ยนเนื้อหาเป็นรูปภาพ คุณภาพจึงไม่ลดลง แม้ที่ 1000%',
        },
      ],
      note:
        'ส่วนเหลื่อมที่ใหญ่เกินไปสำหรับขนาดแผ่นที่เลือกจะขัดขวางการสร้าง โปรดลดลงเพื่อดำเนินการต่อ',
    },
    ja: {
      titre: 'PDFをポスターとして印刷する手順',
      intro:
        'ポスターは、1ページを複数枚のA4、A3、Letterに分けて印刷し、あとで貼り合わせられるようにします。画質は劣化しません。',
      steps: [
        {
          titre: '拡大したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。ドキュメントのページ数が表示されます。',
        },
        {
          titre: 'ドキュメントに複数のページがある場合は、拡大するページを選ぶ',
          texte:
            '「1ページのみ」は、そのページ番号を尋ねます。「すべてのページ」は、各ページを別々に拡大します。',
        },
        {
          titre: '用紙サイズと向きを調整する',
          texte:
            'A4、A3、Letterのいずれかを選び、次に、作られる用紙の縦または横を選びます。',
        },
        {
          titre: 'ポスターのサイズを決める',
          texte:
            '「倍率で指定」は、100％〜1000％の割合を受け付けます。「用紙の枚数で指定」は、横と縦の枚数を直接決めます。',
        },
        {
          titre: '重なりとマークを調整する',
          texte:
            '用紙どうしの重なり（ミリメートル）は、切り取ったあとに貼り合わせるためのものです。トンボと、各用紙の「文字＋数字」のラベルが、組み立てを助けます。開始前のプレビューで確認できます。',
        },
        {
          titre: '「ポスターを作成」をクリックする',
          texte:
            'VellumPDFは、拡大したページを、グリッドのセルごとに1枚の用紙に分割します。内容を画像に変換することは決してないので、1000％でも、画質は劣化しません。',
        },
      ],
      note:
        '選んだ用紙サイズに対して大きすぎる重なりは、作成をブロックします。続けるには、小さくしてください。',
    },
    uk: {
      titre: 'Як надрукувати PDF як постер, крок за кроком',
      intro:
        'Постер розбиває сторінку на кілька аркушів A4, A3 чи Letter, які складають докупи після друку, без втрати якості.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба збільшити',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Кількість сторінок документа зʼявляється.',
        },
        {
          titre: 'Оберіть сторінку для збільшення, якщо в документі їх кілька',
          texte:
            '«Лише одна сторінка» запитує її номер; «Усі сторінки» збільшує кожну окремо.',
        },
        {
          titre: 'Налаштуйте формат аркушів і орієнтацію',
          texte:
            'Оберіть A4, A3 чи Letter, а потім книжкову чи альбомну орієнтацію для створених аркушів.',
        },
        {
          titre: 'Визначте розмір плаката',
          texte:
            '«За масштабом» приймає відсоток від 100 % до 1000 %; «За кількістю аркушів» напряму задає кількість аркушів по ширині й по висоті.',
        },
        {
          titre: 'Налаштуйте перекриття та позначки',
          texte:
            'Перекриття між аркушами в міліметрах слугує для склеювання після розрізання. Позначки розрізання й мітка «літера-число» кожного аркуша полегшують складання, видиме в попередньому перегляді перед запуском.',
        },
        {
          titre: 'Натисніть «Створити постер»',
          texte:
            'VellumPDF розрізає збільшену сторінку на один аркуш на клітинку сітки, ніколи не перетворюючи вміст на зображення: якість не погіршується, навіть за 1000 %.',
        },
      ],
      note:
        'Надто велике для обраного формату аркуша перекриття блокує створення: зменште його, щоб продовжити.',
    },
    ko: {
      titre: 'PDF를 포스터로 인쇄하는 방법, 단계별 안내',
      intro:
        '포스터는 한 페이지를 여러 장의 A4, A3 또는 Letter 용지로 나누어, 인쇄 후 이어 붙일 수 있게 하며 화질 손실이 없습니다.',
      steps: [
        {
          titre: '확대할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 문서의 페이지 수가 표시됩니다.',
        },
        {
          titre: '문서에 페이지가 여러 개라면 확대할 페이지를 선택하세요',
          texte:
            '「한 페이지만」은 그 페이지 번호를 묻고, 「모든 페이지」는 각 페이지를 따로 확대합니다.',
        },
        {
          titre: '용지 크기와 방향을 조정하세요',
          texte:
            'A4, A3 또는 Letter를 선택한 다음, 만들어지는 용지의 세로 또는 가로 방향을 선택하세요.',
        },
        {
          titre: '포스터 크기를 정하세요',
          texte:
            '「배율로」는 100 %에서 1000 %까지의 백분율을 받고, 「용지 수로」는 가로와 세로의 용지 수를 직접 정합니다.',
        },
        {
          titre: '겹침과 표시를 조정하세요',
          texte:
            '밀리미터 단위의 용지 간 겹침은 자른 뒤 이어 붙이는 데 쓰입니다. 재단선과 각 용지의 문자·숫자 라벨은 조립을 쉽게 해 주며, 시작하기 전에 미리보기에서 볼 수 있습니다.',
        },
        {
          titre: '「포스터 만들기」를 클릭하세요',
          texte:
            'VellumPDF는 확대한 페이지를 격자의 칸마다 용지 한 장으로 나누며, 내용을 이미지로 변환하지 않으므로 1000 %에서도 화질이 떨어지지 않습니다.',
        },
      ],
      note:
        '선택한 용지 크기에 비해 겹침이 너무 크면 생성이 막힙니다. 계속하려면 값을 줄이세요.',
    },
    ru: {
      titre: 'Как напечатать PDF в виде плаката, шаг за шагом',
      intro:
        '«Печать плаката» разбивает страницу на несколько листов A4, A3 или Letter, которые нужно склеить после печати, без потери качества.',
      steps: [
        {
          titre: 'Перетащите PDF, который нужно увеличить',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Число страниц документа отображается.',
        },
        {
          titre: 'Выберите страницу для увеличения, если в документе их несколько',
          texte:
            '«Только одна страница» запрашивает её номер; «Все страницы» увеличивает каждую отдельно.',
        },
        {
          titre: 'Настройте формат листов и ориентацию',
          texte:
            'Выберите A4, A3 или Letter, а затем книжную или альбомную ориентацию для создаваемых листов.',
        },
        {
          titre: 'Задайте размер плаката',
          texte:
            '«По масштабу» принимает процент от 100 % до 1000 %; «По числу листов» напрямую задаёт число листов по ширине и по высоте.',
        },
        {
          titre: 'Настройте перекрытие и метки',
          texte:
            'Перекрытие между листами, в миллиметрах, нужно, чтобы склеить их после нарезки. Метки реза и подпись буква-номер на каждом листе облегчают сборку; она видна в предварительном просмотре перед запуском.',
        },
        {
          titre: 'Нажмите «Создать плакат»',
          texte:
            'VellumPDF разрезает увеличенную страницу на лист на каждую ячейку сетки, ни разу не превращая содержимое в изображение: качество не ухудшается даже при 1000 %.',
        },
      ],
      note:
        'Слишком большое для выбранного формата листа перекрытие блокирует создание: уменьшите его, чтобы продолжить.',
    },
    zh: {
      titre: '如何把 PDF 打印成海报，一步一步来',
      intro:
        '海报会把一页拆分到多张 A4、A3 或 Letter 纸上，打印后拼合，不损失任何质量。',
      steps: [
        {
          titre: '放入要放大的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。文档的页数会显示出来。',
        },
        {
          titre: '如果文档有多页，请选择要放大的页面',
          texte:
            '“仅一页”需要填写它的页码；“所有页面”会分别放大每一页。',
        },
        {
          titre: '设置纸张尺寸和方向',
          texte:
            '选择 A4、A3 或 Letter，然后选择生成的纸张是纵向还是横向。',
        },
        {
          titre: '设定海报的尺寸',
          texte:
            '“按比例”接受 100% 至 1000% 的百分比；“按纸张数量”则直接设定横向和纵向的纸张数。',
        },
        {
          titre: '调整重叠区域和标记',
          texte:
            '纸张之间的重叠区域，以毫米为单位，用于裁切后粘贴。裁切标记，以及每张纸上的字母加编号标签，有助于拼合，在开始之前，预览中就能看到。',
        },
        {
          titre: '点击“生成海报”',
          texte:
            'VellumPDF 会把放大后的页面，按网格中的每个单元切成一张纸，绝不会把内容转换为图像：即使放大到 1000%，质量也不会下降。',
        },
      ],
      note:
        '如果重叠区域对所选的纸张尺寸来说太大，就无法生成：请调小它，然后继续。',
    },
    pl: {
      titre: 'Jak wydrukować plik PDF jako plakat, krok po kroku',
      intro:
        'Plakat dzieli stronę na kilka arkuszy A4, A3 lub Letter do sklejenia po wydrukowaniu, bez utraty jakości.',
      steps: [
        {
          titre: 'Upuść plik PDF do powiększenia',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Liczba stron dokumentu jest wyświetlana.',
        },
        {
          titre: 'Wybierz stronę do powiększenia, jeśli dokument ma ich kilka',
          texte:
            '„Jedna strona” wymaga podania jej numeru; „Wszystkie strony” powiększa każdą osobno.',
        },
        {
          titre: 'Dostosuj format arkuszy i orientację',
          texte:
            'Wybierz A4, A3 lub Letter, a potem pionową lub poziomą orientację dla wytwarzanych arkuszy.',
        },
        {
          titre: 'Określ rozmiar plakatu',
          texte:
            '„Według skali” akceptuje procent od 100% do 1000%; „Według liczby arkuszy” bezpośrednio określa liczbę arkuszy wszerz i wzdłuż.',
        },
        {
          titre: 'Dostosuj zakładkę i linie',
          texte:
            'Zakładka między arkuszami, w milimetrach, służy do ich sklejenia po wycięciu. Linie cięcia i etykieta litera-cyfra każdego arkusza ułatwiają montaż, widoczny na podglądzie przed rozpoczęciem.',
        },
        {
          titre: 'Kliknij „Utwórz plakat”',
          texte:
            'VellumPDF dzieli powiększoną stronę na jeden arkusz na komórkę siatki, nigdy nie konwertując treści na obraz: jakość nie pogarsza się, nawet przy 1000%.',
        },
      ],
      note:
        'Zbyt duża zakładka dla wybranego formatu arkusza blokuje generowanie: zmniejsz ją, aby kontynuować.',
    },
    tr: {
      titre: 'Bir PDF poster olarak nasıl yazdırılır, adım adım',
      intro:
        'Poster, kalite kaybı olmadan yazdırıldıktan sonra birleştirilecek birkaç A4, A3 veya Letter yaprağa bir sayfayı böler.',
      steps: [
        {
          titre: 'Büyütülecek PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Belgenin sayfa sayısı görüntülenir.',
        },
        {
          titre: 'Belgede birden çok sayfa varsa büyütülecek sayfayı seçin',
          texte:
            '«Tek bir sayfa» numarasını ister; «Tüm sayfalar» her birini ayrı ayrı büyütür.',
        },
        {
          titre: 'Yaprak biçimini ve yönlendirmeyi ayarlayın',
          texte:
            'A4, A3 veya Letter’i seçin, ardından üretilecek yapraklar için dikey veya yatay yönü belirleyin.',
        },
        {
          titre: 'Poster boyutunu belirleyin',
          texte:
            '«Ölçeğe göre» %100 ile %1000 arasında bir yüzde kabul eder; «Yaprak sayısına göre» ise genişlikteki ve yükseklikteki yaprak sayısını doğrudan belirler.',
        },
        {
          titre: 'Bindirmeyi ve işaretleri ayarlayın',
          texte:
            'Milimetre cinsinden yapraklar arası bindirme, kesimden sonra onları yapıştırmaya yarar. Kesim işaretleri ve her yaprağın harf-numara etiketi, başlatmadan önce önizlemede görülebilen montajı kolaylaştırır.',
        },
        {
          titre: '«Posteri Oluştur» düğmesine tıklayın',
          texte:
            'VellumPDF, büyütülmüş sayfayı ızgaranın her kutusu için bir yaprağa böler ve içeriği hiçbir zaman görsele dönüştürmez: kalite, %1000’de bile bozulmaz.',
        },
      ],
      note:
        'Seçilen yaprak biçimi için çok büyük bir bindirme oluşturmayı engeller: devam etmek için onu azaltın.',
    },
    id: {
      titre: 'Cara mencetak PDF sebagai poster, langkah demi langkah',
      intro:
        'Poster memecah satu halaman menjadi beberapa lembar A4, A3, atau Letter untuk disatukan setelah dicetak, tanpa kehilangan kualitas.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin diperbesar',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Jumlah halaman dokumen ditampilkan.',
        },
        {
          titre: 'Pilih halaman yang akan diperbesar, jika dokumen memiliki beberapa',
          texte:
            '«Satu halaman saja» meminta nomornya; «Semua halaman» memperbesar setiap halaman secara terpisah.',
        },
        {
          titre: 'Atur format lembar dan orientasi',
          texte:
            'Pilih A4, A3, atau Letter, lalu potret atau lanskap untuk lembar yang dihasilkan.',
        },
        {
          titre: 'Tentukan ukuran poster',
          texte:
            '«Berdasarkan skala» menerima persentase dari 100 % hingga 1000 %; «Berdasarkan jumlah lembar» langsung menetapkan jumlah lembar dalam lebar dan tinggi.',
        },
        {
          titre: 'Sesuaikan tumpang tindih dan tanda',
          texte:
            'Tumpang tindih antar lembar, dalam milimeter, digunakan untuk merekatkannya setelah dipotong. Tanda potong dan label huruf-angka setiap lembar memudahkan penyusunan, terlihat pada pratinjau sebelum memulai.',
        },
        {
          titre: 'Klik «Buat poster»',
          texte:
            'VellumPDF memotong halaman yang diperbesar menjadi satu lembar per kotak kisi, tanpa pernah mengubah isi menjadi gambar: kualitas tidak menurun, bahkan pada 1000 %.',
        },
      ],
      note:
        'Tumpang tindih yang terlalu besar untuk format lembar yang dipilih memblokir pembuatan: kurangi nilainya untuk melanjutkan.',
    },
    nl: {
      titre: 'Hoe u een PDF als poster afdrukt, stap voor stap',
      intro:
        'Poster verdeelt een pagina over meerdere A4-, A3- of Letter-vellen om na het afdrukken aan elkaar te plakken, zonder kwaliteitsverlies.',
      steps: [
        {
          titre: 'Sleep de te vergroten PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Het aantal pagina’s van het document wordt weergegeven.',
        },
        {
          titre: 'Kies de te vergroten pagina, als het document er meerdere heeft',
          texte:
            '«Eén enkele pagina» vraagt om het nummer ervan; «Alle pagina’s» vergroot elke pagina afzonderlijk.',
        },
        {
          titre: 'Pas het velformaat en de oriëntatie aan',
          texte:
            'Kies A4, A3 of Letter, en vervolgens staand of liggend voor de geproduceerde vellen.',
        },
        {
          titre: 'Bepaal de grootte van de poster',
          texte:
            '«Op schaal» accepteert een percentage van 100% tot 1000%; «Op aantal vellen» bepaalt rechtstreeks het aantal vellen in breedte en hoogte.',
        },
        {
          titre: 'Pas de overlap en de markeringen aan',
          texte:
            'De overlap tussen de vellen, in millimeter, dient om ze na het uitknippen aan elkaar te plakken. De snijmarkeringen en het letter-cijferlabel van elk vel vergemakkelijken de montage, zichtbaar in de voorvertoning voordat u start.',
        },
        {
          titre: 'Klik op «Poster genereren»',
          texte:
            'VellumPDF verdeelt de vergrote pagina over één vel per rastercel, zonder de inhoud ooit om te zetten in een afbeelding: de kwaliteit vermindert niet, zelfs niet bij 1000%.',
        },
      ],
      note:
        'Een overlap die te groot is voor het gekozen velformaat blokkeert het genereren: verklein deze om verder te gaan.',
    },
    vi: {
      titre: 'Cách in PDF dạng áp phích, từng bước một',
      intro:
        'Áp phích chia một trang thành nhiều tờ A4, A3 hoặc Letter để ghép lại sau khi in, không làm giảm chất lượng.',
      steps: [
        {
          titre: 'Thả PDF cần phóng to vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Số trang của tài liệu hiện ra.',
        },
        {
          titre: 'Chọn trang cần phóng to, nếu tài liệu có nhiều trang',
          texte:
            '«Chỉ một trang» yêu cầu số trang đó; «Tất cả các trang» phóng to từng trang riêng biệt.',
        },
        {
          titre: 'Chỉnh khổ giấy và hướng giấy',
          texte:
            'Chọn A4, A3 hoặc Letter, rồi chọn dọc hoặc ngang cho các tờ giấy được tạo ra.',
        },
        {
          titre: 'Xác định kích thước áp phích',
          texte:
            '«Theo tỷ lệ» chấp nhận tỷ lệ phần trăm từ 100 % đến 1000 %; «Theo số tờ giấy» đặt trực tiếp số tờ giấy theo chiều ngang và chiều dọc.',
        },
        {
          titre: 'Chỉnh phần chồng mép và các dấu canh',
          texte:
            'Phần chồng mép giữa các tờ giấy, tính theo milimét, dùng để dán chúng lại sau khi cắt. Các dấu cắt và nhãn chữ-số của mỗi tờ giúp việc ghép dễ dàng hơn, có thể thấy trong bản xem trước khi bắt đầu.',
        },
        {
          titre: 'Nhấp «Tạo áp phích»',
          texte:
            'VellumPDF chia trang đã phóng to thành một tờ giấy cho mỗi ô lưới, không bao giờ chuyển nội dung thành hình ảnh: chất lượng không hề giảm, kể cả ở mức 1000 %.',
        },
      ],
      note:
        'Phần chồng mép quá lớn so với khổ giấy đã chọn sẽ khóa việc tạo tệp: hãy giảm bớt để tiếp tục.',
    },
  },

  imprimerie: {
    fr: {
      titre: 'Comment préparer un PDF pour l’imprimerie, étape par étape',
      intro:
        'Imprimerie ajoute le fond perdu et les repères qu’un imprimeur professionnel attend, sans quitter votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF à préparer',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. Le nombre de pages s’affiche.',
        },
        {
          titre: 'Réglez le fond perdu',
          texte:
            'Indiquez sa largeur en millimètres sur chaque bord — 3 mm est une valeur courante — puis choisissez son contenu : un miroir du bord de la page, ou une couleur unie à définir.',
        },
        {
          titre: 'Activez les repères nécessaires',
          texte:
            'Les repères de coupe marquent les quatre coins hors de la zone imprimée ; les repères de registre ajoutent une croix dans un cercle au milieu de chaque bord pour vérifier l’alignement des couleurs ; la barre de couleurs ajoute une rangée de teintes indicatives sous la page.',
        },
        {
          titre: 'Vérifiez le résumé des dimensions',
          texte:
            'Une ligne rappelle le format final et la largeur de fond perdu appliquée sur chaque bord avant de lancer la préparation.',
        },
        {
          titre: 'Cliquez sur « Préparer le PDF »',
          texte:
            'VellumPDF ajoute fond perdu et repères aux dimensions choisies et produit un nouveau PDF prêt à envoyer à l’imprimeur.',
        },
      ],
      note:
        'Le fond perdu accepte des valeurs de 0 à 20 mm. Par défaut, les repères de coupe sont activés et les repères de registre ainsi que la barre de couleurs sont désactivés — à vous de les ajouter selon les exigences de votre imprimeur.',
    },
    de: {
      titre: 'PDF für den Druck vorbereiten: Schritt für Schritt',
      intro:
        'Druckvorbereitung fügt die Beschnittzugabe und die Marken hinzu, die eine professionelle Druckerei erwartet, ganz in Ihrem Browser.',
      steps: [
        {
          titre: 'Legen Sie das vorzubereitende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Die Seitenzahl erscheint.',
        },
        {
          titre: 'Stellen Sie die Beschnittzugabe ein',
          texte:
            'Geben Sie ihre Breite in Millimetern an jedem Rand an — 3 mm ist ein gängiger Wert — und wählen Sie dann den Inhalt: eine Spiegelung des Seitenrands, oder eine festzulegende Volltonfarbe.',
        },
        {
          titre: 'Aktivieren Sie die nötigen Marken',
          texte:
            'Schnittmarken markieren die vier Ecken ausserhalb der bedruckten Fläche; Passermarken fügen ein Kreuz in einem Kreis in der Mitte jedes Rands hinzu, um die Farbausrichtung zu prüfen; die Farbkontrollleiste fügt eine Reihe indikativer Farbtöne unterhalb der Seite hinzu.',
        },
        {
          titre: 'Prüfen Sie die Massübersicht',
          texte:
            'Eine Zeile nennt das Endformat und die auf jedem Rand angewendete Breite der Beschnittzugabe, bevor Sie die Vorbereitung starten.',
        },
        {
          titre: 'Klicken Sie auf «PDF vorbereiten»',
          texte:
            'VellumPDF fügt Beschnitt und Marken in den gewählten Massen hinzu und erzeugt ein neues, versandbereites PDF für die Druckerei.',
        },
      ],
      note:
        'Die Beschnittzugabe akzeptiert Werte von 0 bis 20 mm. Standardmässig sind die Schnittmarken aktiviert, während Passermarken und Farbkontrollleiste deaktiviert sind — Sie schalten sie je nach Anforderung Ihrer Druckerei selbst zu.',
    },
    it: {
      titre: 'Come preparare un PDF per la stampa professionale, passo dopo passo',
      intro:
        'Tipografia aggiunge l’abbondanza al vivo e i crocini che una tipografia professionale si aspetta, senza uscire dal Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF da preparare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. Il numero di pagine appare.',
        },
        {
          titre: 'Regoli l’abbondanza al vivo',
          texte:
            'Indichi la sua larghezza in millimetri su ogni bordo — 3 mm è un valore comune — poi scelga il contenuto: uno specchio del bordo della pagina, oppure una tinta unita da definire.',
        },
        {
          titre: 'Attivi i crocini necessari',
          texte:
            'I crocini di taglio segnano i quattro angoli fuori dall’area stampata; i crocini di registro aggiungono una croce in un cerchio al centro di ogni bordo per verificare l’allineamento dei colori; la barra colore aggiunge una fila di tinte indicative sotto la pagina.',
        },
        {
          titre: 'Verifichi il riepilogo delle dimensioni',
          texte:
            'Una riga ricorda il formato finale e la larghezza di abbondanza applicata su ogni bordo prima di avviare la preparazione.',
        },
        {
          titre: 'Clicchi su «Prepari il PDF»',
          texte:
            'VellumPDF aggiunge abbondanza e crocini nelle dimensioni scelte e produce un nuovo PDF pronto da inviare alla tipografia.',
        },
      ],
      note:
        'L’abbondanza al vivo accetta valori da 0 a 20 mm. Di default i crocini di taglio sono attivi, mentre i crocini di registro e la barra colore sono disattivati — li attivi Lei secondo le esigenze della Sua tipografia.',
    },
    en: {
      titre: 'How to prepare a PDF for the print shop, step by step',
      intro:
        'Print-shop preparation adds the bleed and marks a professional printer expects, entirely inside your browser.',
      steps: [
        {
          titre: 'Drop in the PDF to prepare',
          texte:
            'Drag the file onto the drop area, or click to browse for it. The page count appears.',
        },
        {
          titre: 'Set the bleed',
          texte:
            'Enter its width in millimetres on every edge — 3 mm is a common value — then choose its content: a mirror of the page edge, or a flat colour you define.',
        },
        {
          titre: 'Turn on the marks you need',
          texte:
            'Crop marks appear at the four corners outside the printed area; registration marks add a cross in a circle at the middle of each edge to check colour alignment; the colour bar adds a row of indicative swatches below the page.',
        },
        {
          titre: 'Check the dimensions summary',
          texte:
            'A line states the final size and the bleed width applied to every edge before you start the preparation.',
        },
        {
          titre: 'Click “Prepare the PDF”',
          texte:
            'VellumPDF adds the bleed and marks at the chosen dimensions and produces a new PDF ready to send to the print shop.',
        },
      ],
      note:
        'Bleed accepts values from 0 to 20 mm. By default, crop marks are turned on while registration marks and the colour bar are off — turn them on yourself according to your print shop’s requirements.',
    },
    es: {
      titre: 'Cómo preparar un PDF para imprenta, paso a paso',
      intro:
        'Imprenta añade el sangrado y las marcas que espera un impresor profesional, sin salir de su navegador.',
      steps: [
        {
          titre: 'Suelte el PDF a preparar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. Se muestra el número de páginas.',
        },
        {
          titre: 'Ajuste el sangrado',
          texte:
            'Indique su anchura en milímetros en cada borde — 3 mm es un valor habitual — y luego elija su contenido: un espejo del borde de la página, o un color liso a definir.',
        },
        {
          titre: 'Active las marcas necesarias',
          texte:
            'Las marcas de corte señalan las cuatro esquinas fuera de la zona impresa; las marcas de registro añaden una cruz dentro de un círculo en el centro de cada borde para comprobar la alineación de los colores; la barra de color añade una fila de tonos indicativos bajo la página.',
        },
        {
          titre: 'Compruebe el resumen de las dimensiones',
          texte:
            'Una línea recuerda el formato final y la anchura de sangrado aplicada en cada borde antes de iniciar la preparación.',
        },
        {
          titre: 'Haga clic en «Preparar el PDF»',
          texte:
            'VellumPDF añade sangrado y marcas con las dimensiones elegidas y produce un nuevo PDF listo para enviar a la imprenta.',
        },
      ],
      note:
        'El sangrado acepta valores de 0 a 20 mm. Por defecto, las marcas de corte están activadas y las marcas de registro y la barra de color están desactivadas — actívelas usted según las exigencias de su imprenta.',
    },
    pt: {
      titre: 'Como preparar um PDF para a gráfica, passo a passo',
      intro:
        'Gráfica acrescenta a sangria e as marcas que uma gráfica profissional espera, sem sair do seu navegador.',
      steps: [
        {
          titre: 'Solte o PDF a preparar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O número de páginas é exibido.',
        },
        {
          titre: 'Ajuste a sangria',
          texte:
            'Indique a largura dela em milímetros em cada borda — 3 mm é um valor comum — e depois escolha o conteúdo: um espelho da borda da página, ou uma cor chapada a definir.',
        },
        {
          titre: 'Ative as marcas necessárias',
          texte:
            'As marcas de corte indicam os quatro cantos fora da zona impressa; as marcas de registro acrescentam uma cruz dentro de um círculo no meio de cada borda para conferir o alinhamento das cores; a barra de cor acrescenta uma fileira de tons indicativos embaixo da página.',
        },
        {
          titre: 'Confira o resumo das dimensões',
          texte:
            'Uma linha lembra o formato final e a largura de sangria aplicada em cada borda antes de iniciar a preparação.',
        },
        {
          titre: 'Clique em «Preparar o PDF»',
          texte:
            'O VellumPDF acrescenta sangria e marcas nas dimensões escolhidas e produz um novo PDF pronto para enviar à gráfica.',
        },
      ],
      note:
        'A sangria aceita valores de 0 a 20 mm. Por padrão, as marcas de corte estão ativadas e as marcas de registro e a barra de cor estão desativadas — ative-as conforme as exigências da sua gráfica.',
    },
    hi: {
      titre: 'PDF को प्रिंटिंग प्रेस के लिए कैसे तैयार करें, चरण-दर-चरण',
      intro:
        'प्रिंटिंग प्रेस के लिए तैयारी ब्लीड और वे निशान जोड़ती है जिनकी एक पेशेवर प्रिंटर अपेक्षा करता है, आपका ब्राउज़र छोड़े बिना।',
      steps: [
        {
          titre: 'तैयार करने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। पृष्ठों की संख्या दिखती है।',
        },
        {
          titre: 'ब्लीड तय करें',
          texte:
            'हर किनारे पर उसकी चौड़ाई मिलीमीटर में बताएँ — 3 मिमी आम मान है — फिर उसकी सामग्री चुनें: पृष्ठ के किनारे का प्रतिबिंब, या तय किया जाने वाला एक रंग।',
        },
        {
          titre: 'ज़रूरी निशान चालू करें',
          texte:
            'कटिंग मार्क प्रिंट होने वाले क्षेत्र के बाहर चारों कोनों को चिह्नित करते हैं; रजिस्ट्रेशन मार्क रंगों का मेल जाँचने के लिए हर किनारे के बीच में गोले के अंदर क्रॉस जोड़ते हैं; कलर बार पृष्ठ के नीचे सांकेतिक रंगों की एक पंक्ति जोड़ता है।',
        },
        {
          titre: 'आयामों का सारांश जाँचें',
          texte:
            'तैयारी शुरू करने से पहले एक पंक्ति अंतिम आकार और हर किनारे पर लगाई गई ब्लीड की चौड़ाई याद दिलाती है।',
        },
        {
          titre: '“PDF तैयार करें” पर क्लिक करें',
          texte:
            'VellumPDF चुने गए आयामों में ब्लीड और निशान जोड़ता है और प्रिंटर को भेजने के लिए तैयार एक नई PDF बनाता है।',
        },
      ],
      note:
        'ब्लीड 0 से 20 मिमी तक के मान स्वीकार करता है। डिफ़ॉल्ट रूप से, कटिंग मार्क चालू हैं और रजिस्ट्रेशन मार्क तथा कलर बार बंद — उन्हें अपने प्रिंटर की ज़रूरत के अनुसार आप जोड़ें।',
    },
    ar: {
      titre: 'كيف تجهّز ملف PDF للمطبعة، خطوة بخطوة',
      intro:
        'يضيف التحضير للمطبعة هامش الزيادة والعلامات التي ينتظرها صاحب المطبعة المحترف، دون أن تغادر متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تجهيزه',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يظهر عدد الصفحات.',
        },
        {
          titre: 'اضبط هامش الزيادة',
          texte:
            'حدّد عرضه بالمليمتر على كل حافة — وتُعد 3 مم قيمة شائعة — ثم اختر محتواه: انعكاس لحافة الصفحة، أو لونًا موحّدًا تحدده.',
        },
        {
          titre: 'فعّل العلامات اللازمة',
          texte:
            'تحدد علامات القص الزوايا الأربع خارج المنطقة المطبوعة؛ وتضيف علامات التسجيل علامة × داخل دائرة في منتصف كل حافة للتحقق من محاذاة الألوان؛ ويضيف شريط الألوان صفًا من الدرجات اللونية الإرشادية تحت الصفحة.',
        },
        {
          titre: 'تحقق من ملخص الأبعاد',
          texte:
            'يذكّر سطر بالمقاس النهائي وبعرض هامش الزيادة المطبَّق على كل حافة قبل بدء التحضير.',
        },
        {
          titre: 'انقر على «تجهيز ملف PDF»',
          texte:
            'يضيف VellumPDF هامش الزيادة والعلامات بالأبعاد المختارة وينتج ملف PDF جديدًا جاهزًا للإرسال إلى المطبعة.',
        },
      ],
      note:
        'يقبل هامش الزيادة قيمًا من 0 إلى 20 مم. وافتراضيًا، تكون علامات القص مفعّلة وتكون علامات التسجيل وشريط الألوان معطّلين — وعليك أنت إضافتهما بحسب متطلبات مطبعتك.',
    },
    th: {
      titre: 'วิธีเตรียม PDF สำหรับโรงพิมพ์ทีละขั้นตอน',
      intro:
        'เครื่องมือเตรียมสำหรับโรงพิมพ์เพิ่มส่วนเผื่อตัดและเครื่องหมายที่โรงพิมพ์มืออาชีพต้องการ โดยไม่ต้องออกจากเบราว์เซอร์',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการเตรียม',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก จำนวนหน้าจะแสดง',
        },
        {
          titre: 'ตั้งค่าส่วนเผื่อตัด',
          texte:
            'ระบุความกว้างเป็นมิลลิเมตรที่แต่ละขอบ โดย 3 มม. เป็นค่าที่ใช้กันทั่วไป จากนั้นเลือกเนื้อหาของส่วนเผื่อตัด คือกระจกของขอบหน้า หรือสีพื้นที่กำหนดเอง',
        },
        {
          titre: 'เปิดใช้เครื่องหมายที่จำเป็น',
          texte:
            'เครื่องหมายตัดทำเครื่องหมายสี่มุมนอกพื้นที่พิมพ์ เครื่องหมายเรียงสีเพิ่มกากบาทในวงกลมที่กึ่งกลางของแต่ละขอบ เพื่อตรวจสอบการเรียงสี และแถบสีเพิ่มแถวสีตัวอย่างใต้หน้ากระดาษ',
        },
        {
          titre: 'ตรวจสอบสรุปขนาด',
          texte:
            'บรรทัดหนึ่งแจ้งขนาดสุดท้ายและความกว้างของส่วนเผื่อตัดที่ใช้ที่แต่ละขอบ ก่อนเริ่มการเตรียม',
        },
        {
          titre: 'คลิก “เตรียม PDF”',
          texte:
            'VellumPDF เพิ่มส่วนเผื่อตัดและเครื่องหมายตามขนาดที่เลือก และสร้าง PDF ใหม่พร้อมส่งให้โรงพิมพ์',
        },
      ],
      note:
        'ส่วนเผื่อตัดรับค่า 0 ถึง 20 มม. ตามค่าเริ่มต้น เครื่องหมายตัดเปิดอยู่ ส่วนเครื่องหมายเรียงสีและแถบสีปิดอยู่ คุณเป็นผู้เพิ่มตามข้อกำหนดของโรงพิมพ์',
    },
    ja: {
      titre: '印刷所向けにPDFを準備する手順',
      intro:
        '印刷所向けの準備は、プロの印刷所が期待する塗り足しとマークを、お使いのブラウザーの中で追加します。',
      steps: [
        {
          titre: '準備したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。ページ数が表示されます。',
        },
        {
          titre: '塗り足しを調整する',
          texte:
            '各辺の幅をミリメートルで指定します。3 mmが一般的な値です。そのあと、内容を選びます。ページの縁を鏡像で延長するか、指定するベタ塗りの色です。',
        },
        {
          titre: '必要なマークを有効にする',
          texte:
            '裁ちトンボは、印刷範囲の外側の四隅を示します。見当トンボは、各辺の中央に、円の中に十字を入れた印を加え、色の位置合わせを確認できるようにします。カラーバーは、ページの下に、色見本の列を加えます。',
        },
        {
          titre: '寸法の概要を確認する',
          texte:
            '準備を始める前に、1行で、仕上がりサイズと、各辺に適用される塗り足しの幅が示されます。',
        },
        {
          titre: '「PDFを準備」をクリックする',
          texte:
            'VellumPDFは、選んだ寸法で塗り足しとマークを加え、印刷所にそのまま渡せる、新しいPDFを作ります。',
        },
      ],
      note:
        '塗り足しは、0〜20 mmの値を受け付けます。既定では、裁ちトンボはオン、見当トンボとカラーバーはオフです。印刷所の要件に応じて、有効にしてください。',
    },
    uk: {
      titre: 'Як підготувати PDF до друкарні, крок за кроком',
      intro:
        'Друкарня додає випуск під обрізання та позначки, яких очікує професійний друкар, не виходячи з Вашого браузера.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба підготувати',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Кількість сторінок зʼявляється.',
        },
        {
          titre: 'Налаштуйте випуск під обрізання',
          texte:
            'Вкажіть його ширину в міліметрах з кожного краю (3 мм — звична величина), а потім оберіть його вміст: дзеркало краю сторінки або суцільний колір, який треба задати.',
        },
        {
          titre: 'Увімкніть потрібні позначки',
          texte:
            'Позначки розрізання позначають чотири кути за межами друкованої ділянки; позначки суміщення додають хрест у колі посередині кожного краю, щоб перевіряти суміщення кольорів; кольорова шкала додає рядок орієнтовних відтінків під сторінкою.',
        },
        {
          titre: 'Перевірте підсумок розмірів',
          texte:
            'Рядок нагадує остаточний формат і ширину випуску, застосованого з кожного краю, перед запуском підготовки.',
        },
        {
          titre: 'Натисніть «Підготувати PDF»',
          texte:
            'VellumPDF додає випуск і позначки обраних розмірів та створює новий PDF, готовий до надсилання друкареві.',
        },
      ],
      note:
        'Випуск приймає значення від 0 до 20 мм. За замовчуванням позначки розрізання ввімкнено, а позначки суміщення й кольорову шкалу вимкнено: додавайте їх за вимогами Вашого друкаря.',
    },
    ko: {
      titre: 'PDF를 인쇄소용으로 준비하는 방법, 단계별 안내',
      intro:
        '인쇄소용 준비는 전문 인쇄소가 기대하는 도련과 표시를 브라우저를 떠나지 않고 추가합니다.',
      steps: [
        {
          titre: '준비할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 페이지 수가 표시됩니다.',
        },
        {
          titre: '도련을 조정하세요',
          texte:
            '각 가장자리의 폭을 밀리미터 단위로 입력하세요. 3 mm가 일반적인 값입니다. 그런 다음 내용을 선택하세요: 페이지 가장자리의 거울 복사, 또는 지정할 단색입니다.',
        },
        {
          titre: '필요한 표시를 켜세요',
          texte:
            '재단선은 인쇄 영역 밖의 네 모서리를 표시하고, 등록 표시는 색상 정렬을 확인할 수 있도록 각 가장자리 가운데에 원 안의 십자 표시를 더하며, 컬러 바는 페이지 아래에 참고용 색조 줄을 추가합니다.',
        },
        {
          titre: '크기 요약을 확인하세요',
          texte:
            '준비를 시작하기 전에 한 줄이 최종 크기와 각 가장자리에 적용되는 도련 폭을 알려 줍니다.',
        },
        {
          titre: '「PDF 준비」를 클릭하세요',
          texte:
            'VellumPDF는 선택한 크기로 도련과 표시를 추가하여 인쇄소에 보낼 수 있는 새 PDF를 만듭니다.',
        },
      ],
      note:
        '도련에는 0에서 20 mm까지의 값을 쓸 수 있습니다. 기본적으로 재단선은 켜져 있고 등록 표시와 컬러 바는 꺼져 있습니다. 인쇄소의 요구 사항에 따라 켜세요.',
    },
    ru: {
      titre: 'Как подготовить PDF к типографии, шаг за шагом',
      intro:
        '«Подготовка к типографии» добавляет вылеты и метки, которых ждёт профессиональная типография, не покидая ваш браузер.',
      steps: [
        {
          titre: 'Перетащите PDF для подготовки',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Число страниц отображается.',
        },
        {
          titre: 'Настройте вылеты',
          texte:
            'Укажите их ширину в миллиметрах с каждого края — 3 мм — обычное значение — затем выберите их содержимое: зеркало края страницы или сплошной цвет, который нужно задать.',
        },
        {
          titre: 'Включите нужные метки',
          texte:
            'Метки реза отмечают четыре угла за пределами печатной области; метки совмещения добавляют крест в круге посередине каждого края для проверки совмещения красок; цветовая шкала добавляет ряд ориентировочных оттенков под страницей.',
        },
        {
          titre: 'Проверьте сводку размеров',
          texte:
            'Строка напоминает итоговый формат и ширину вылетов, применённую к каждому краю, перед запуском подготовки.',
        },
        {
          titre: 'Нажмите «Подготовить PDF»',
          texte:
            'VellumPDF добавляет вылеты и метки выбранных размеров и создаёт новый PDF, готовый к отправке в типографию.',
        },
      ],
      note:
        'Вылеты принимают значения от 0 до 20 мм. По умолчанию метки реза включены, а метки совмещения и цветовая шкала отключены — добавляйте их в соответствии с требованиями вашей типографии.',
    },
    zh: {
      titre: '如何为印刷厂准备 PDF，一步一步来',
      intro:
        '印刷前准备会添加专业印刷厂所期望的出血和标记，而不必离开您的浏览器。',
      steps: [
        {
          titre: '放入要准备的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。页数会显示出来。',
        },
        {
          titre: '设置出血',
          texte:
            '指明每条边的出血宽度，以毫米为单位——3 mm 是常用的数值——然后选择其内容：页面边缘的镜像，或者需要设定的纯色。',
        },
        {
          titre: '启用所需的标记',
          texte:
            '裁切标记会标在印刷区域之外的四个角上；套准标记会在每条边中间添加一个圆中十字，用于检查各色的对位；色标会在页面下方添加一排示意色块。',
        },
        {
          titre: '核对尺寸摘要',
          texte:
            '在开始准备之前，一行文字会说明成品尺寸，以及每条边上所应用的出血宽度。',
        },
        {
          titre: '点击“准备 PDF”',
          texte:
            'VellumPDF 会按所选的尺寸添加出血和标记，生成一个可以直接发给印刷厂的新 PDF。',
        },
      ],
      note:
        '出血接受 0 至 20 mm 的数值。默认启用裁切标记，而套准标记和色标则默认关闭——请根据您印刷厂的要求自行添加。',
    },
    pl: {
      titre: 'Jak przygotować plik PDF do druku offsetowego, krok po kroku',
      intro:
        'Druk offsetowy dodaje spad i linie, których oczekuje profesjonalna drukarnia, bez opuszczania Twojej przeglądarki.',
      steps: [
        {
          titre: 'Upuść plik PDF do przygotowania',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Liczba stron jest wyświetlana.',
        },
        {
          titre: 'Dostosuj spad',
          texte:
            'Podaj jego szerokość w milimetrach na każdej krawędzi — 3 mm to typowa wartość — a następnie wybierz zawartość: lustrzane odbicie krawędzi strony albo jednolity kolor do zdefiniowania.',
        },
        {
          titre: 'Włącz potrzebne linie',
          texte:
            'Linie cięcia wskazują cztery rogi poza obszarem druku; pasery dodają krzyż wewnątrz koła na środku każdej krawędzi, aby sprawdzić wyrównanie kolorów; pasek kolorów dodaje rząd orientacyjnych odcieni pod stroną.',
        },
        {
          titre: 'Sprawdź podsumowanie wymiarów',
          texte:
            'Linijka przypomina format końcowy i szerokość spadu zastosowaną na każdej krawędzi przed rozpoczęciem przygotowania.',
        },
        {
          titre: 'Kliknij „Przygotuj plik PDF”',
          texte:
            'VellumPDF dodaje spad i linie w wybranych wymiarach i tworzy nowy plik PDF gotowy do wysłania do drukarni.',
        },
      ],
      note:
        'Spad akceptuje wartości od 0 do 20 mm. Domyślnie linie cięcia są włączone, a pasery i pasek kolorów wyłączone — włącz je zgodnie z wymaganiami Twojej drukarni.',
    },
    tr: {
      titre: 'Bir PDF matbaa için nasıl hazırlanır, adım adım',
      intro:
        'Matbaa, profesyonel bir matbaanın beklediği taşma payını ve işaretleri, tarayıcınızdan hiç çıkmadan ekler.',
      steps: [
        {
          titre: 'Hazırlanacak PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Sayfa sayısı görüntülenir.',
        },
        {
          titre: 'Taşma payını ayarlayın',
          texte:
            'Her kenarda milimetre cinsinden genişliğini belirtin — 3 mm sık kullanılan bir değerdir — ardından içeriğini seçin: sayfa kenarının bir yansıması ya da tanımlanacak düz bir renk.',
        },
        {
          titre: 'Gerekli işaretleri etkinleştirin',
          texte:
            'Kesim işaretleri, yazdırılan alanın dışında dört köşeyi işaretler; hizalama işaretleri, renk hizalamasını kontrol etmek için her kenarın ortasına bir daire içinde çarpı ekler; renk çubuğu, sayfanın altına gösterge niteliğinde bir tonlar sırası ekler.',
        },
        {
          titre: 'Boyut özetini kontrol edin',
          texte:
            'Hazırlığı başlatmadan önce bir satır, son biçimi ve her kenara uygulanan taşma payı genişliğini hatırlatır.',
        },
        {
          titre: '«PDF’i Hazırla» düğmesine tıklayın',
          texte:
            'VellumPDF, seçilen boyutlarda taşma payı ve işaretler ekler ve matbaaya göndermeye hazır yeni bir PDF üretir.',
        },
      ],
      note:
        'Taşma payı 0 ile 20 mm arasında değerler kabul eder. Varsayılan olarak kesim işaretleri etkin, hizalama işaretleri ve renk çubuğu ise devre dışıdır — bunları matbaanızın gereksinimlerine göre siz etkinleştirirsiniz.',
    },
    id: {
      titre: 'Cara menyiapkan PDF untuk percetakan, langkah demi langkah',
      intro:
        'Percetakan menambahkan bleed dan tanda yang diharapkan oleh percetakan profesional, tanpa meninggalkan peramban Anda.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin disiapkan',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Jumlah halaman ditampilkan.',
        },
        {
          titre: 'Atur bleed',
          texte:
            'Tentukan lebarnya dalam milimeter di setiap tepi — 3 mm adalah nilai umum — lalu pilih isinya: cerminan tepi halaman, atau warna polos yang ditentukan.',
        },
        {
          titre: 'Aktifkan tanda yang diperlukan',
          texte:
            'Tanda potong menandai keempat sudut di luar area cetak; tanda register menambahkan tanda silang dalam lingkaran di tengah setiap tepi untuk memeriksa keselarasan warna; bilah warna menambahkan satu baris warna indikatif di bawah halaman.',
        },
        {
          titre: 'Periksa ringkasan dimensi',
          texte:
            'Sebuah baris mengingatkan format akhir dan lebar bleed yang diterapkan pada setiap tepi sebelum memulai persiapan.',
        },
        {
          titre: 'Klik «Siapkan PDF»',
          texte:
            'VellumPDF menambahkan bleed dan tanda sesuai dimensi yang dipilih dan menghasilkan PDF baru yang siap dikirim ke percetakan.',
        },
      ],
      note:
        'Bleed menerima nilai dari 0 hingga 20 mm. Secara baku, tanda potong diaktifkan sedangkan tanda register dan bilah warna dinonaktifkan — Anda dapat menambahkannya sesuai persyaratan percetakan Anda.',
    },
    nl: {
      titre: 'Hoe u een PDF voorbereidt voor de drukker, stap voor stap',
      intro:
        'Drukkerij voegt de afloop en de markeringen toe die een professionele drukker verwacht, zonder uw browser te verlaten.',
      steps: [
        {
          titre: 'Sleep de voor te bereiden PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. Het aantal pagina’s wordt weergegeven.',
        },
        {
          titre: 'Pas de afloop aan',
          texte:
            'Geef de breedte ervan in millimeter op voor elke rand — 3 mm is een gangbare waarde — en kies vervolgens de inhoud: een spiegeling van de paginarand, of een effen kleur naar keuze.',
        },
        {
          titre: 'Activeer de benodigde markeringen',
          texte:
            'De snijmarkeringen geven de vier hoeken buiten de bedrukte zone aan; de paskruizen voegen een kruis binnen een cirkel toe in het midden van elke rand om de uitlijning van de kleuren te controleren; de kleurenbalk voegt een rij aanwijzende tinten onderaan de pagina toe.',
        },
        {
          titre: 'Controleer de samenvatting van de afmetingen',
          texte:
            'Een regel herinnert aan het eindformaat en de toegepaste afloopbreedte op elke rand voordat de voorbereiding start.',
        },
        {
          titre: 'Klik op «PDF voorbereiden»',
          texte:
            'VellumPDF voegt afloop en markeringen toe in de gekozen afmetingen en produceert een nieuwe PDF, klaar om naar de drukker te sturen.',
        },
      ],
      note:
        'De afloop accepteert waarden van 0 tot 20 mm. Standaard staan de snijmarkeringen aan en de paskruizen en de kleurenbalk uit — activeer ze naar gelang de eisen van uw drukker.',
    },
    vi: {
      titre: 'Cách chuẩn bị PDF cho nhà in, từng bước một',
      intro:
        'Nhà in thêm phần cắt xén tràn lề và các dấu canh mà một nhà in chuyên nghiệp yêu cầu, ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Thả PDF cần chuẩn bị vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Số trang hiện ra.',
        },
        {
          titre: 'Chỉnh phần tràn lề',
          texte:
            'Nhập chiều rộng của nó theo milimét trên mỗi cạnh — 3 mm là giá trị thường dùng — rồi chọn nội dung của nó: hình phản chiếu của mép trang, hoặc một màu đơn sắc do bạn xác định.',
        },
        {
          titre: 'Bật các dấu canh cần thiết',
          texte:
            'Dấu cắt đánh dấu bốn góc bên ngoài vùng in; dấu canh màu thêm một hình chữ thập trong vòng tròn ở giữa mỗi cạnh để kiểm tra sự canh chỉnh màu; thanh màu thêm một hàng các sắc màu tham khảo bên dưới trang.',
        },
        {
          titre: 'Kiểm tra bảng tóm tắt kích thước',
          texte:
            'Một dòng nhắc lại khổ cuối cùng và chiều rộng tràn lề áp dụng trên mỗi cạnh trước khi bắt đầu chuẩn bị.',
        },
        {
          titre: 'Nhấp «Chuẩn bị PDF»',
          texte:
            'VellumPDF thêm phần tràn lề và các dấu canh theo kích thước đã chọn, và tạo ra một PDF mới sẵn sàng gửi cho nhà in.',
        },
      ],
      note:
        'Phần tràn lề chấp nhận giá trị từ 0 đến 20 mm. Theo mặc định, dấu cắt được bật, còn dấu canh màu và thanh màu bị tắt — bạn tự bật chúng tùy theo yêu cầu của nhà in.',
    },
  },

  'pdf-vers-images': {
    fr: {
      titre: 'Comment convertir un PDF en images, étape par étape',
      intro:
        'PDF vers images exporte chaque page choisie en fichier PNG ou JPG, calculé entièrement sur votre appareil.',
      steps: [
        {
          titre: 'Déposez le PDF à convertir',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. La taille du fichier et le nombre de pages s’affichent.',
        },
        {
          titre: 'Choisissez le format et la résolution',
          texte:
            'PNG ou JPG pour le format ; Standard, Haute ou Maximale pour la résolution, affichée en dpi : plus elle est élevée, plus les fichiers produits sont lourds. En JPG, « Qualité JPEG » règle la compression ; « Niveaux de gris » convertit les images. « Personnalisée » accepte une valeur de 72 à 600 dpi ; sur une très grande page, elle peut être réduite pour rester dans les limites du navigateur.',
        },
        {
          titre: 'Limitez la plage de pages, si besoin',
          texte:
            'Le champ accepte une plage comme « 1-3, 5, 8-10 » ; laissé vide, il convertit toutes les pages du document. Vous pouvez aussi cliquer sur les vignettes des pages : le champ se remplit tout seul, et Maj+clic choisit toute une plage.',
        },
        {
          titre: 'Cliquez sur « Convertir en images »',
          texte:
            'Une seule page produit directement un fichier image ; plusieurs pages sont livrées dans une archive ZIP, une image par page, avec une barre de progression pendant le rendu.',
        },
      ],
      note:
        'Dans l’archive ZIP, chaque image porte un nom du type « page-01.png », numéroté sur deux chiffres selon l’ordre des pages exportées.',
    },
    de: {
      titre: 'PDF in Bilder umwandeln: Schritt für Schritt',
      intro:
        'PDF in Bilder exportiert jede gewählte Seite als PNG- oder JPG-Datei, vollständig auf Ihrem Gerät berechnet.',
      steps: [
        {
          titre: 'Legen Sie das umzuwandelnde PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Dateigrösse und Seitenzahl erscheinen.',
        },
        {
          titre: 'Wählen Sie Format und Auflösung',
          texte:
            'PNG oder JPG als Format; Standard, Hoch oder Maximal als Auflösung, in dpi angezeigt: Je höher sie ist, desto schwerer die Dateien. Bei JPG regelt «JPEG-Qualität» die Komprimierung; «Graustufen» wandelt die Bilder um. «Benutzerdefiniert» akzeptiert 72 bis 600 dpi; bei einer sehr grossen Seite kann der Wert verringert werden, damit er in den Grenzen des Browsers bleibt.',
        },
        {
          titre: 'Grenzen Sie bei Bedarf den Seitenbereich ein',
          texte:
            'Das Feld akzeptiert einen Bereich wie «1-3, 5, 8-10»; leer gelassen, werden alle Seiten des Dokuments umgewandelt. Sie können auch auf die Vorschaubilder der Seiten klicken: Das Feld füllt sich von selbst, und Umschalt+Klick wählt einen ganzen Bereich.',
        },
        {
          titre: 'Klicken Sie auf «In Bilder umwandeln»',
          texte:
            'Eine einzelne Seite erzeugt direkt eine Bilddatei; mehrere Seiten werden in einem ZIP-Archiv geliefert, ein Bild je Seite, mit einem Fortschrittsbalken während der Umwandlung.',
        },
      ],
      note:
        'Im ZIP-Archiv trägt jedes Bild einen Namen wie «page-01.png», zweistellig nummeriert nach der Reihenfolge der exportierten Seiten.',
    },
    it: {
      titre: 'Come convertire un PDF in immagini, passo dopo passo',
      intro:
        'Da PDF a immagini esporta ogni pagina scelta come file PNG o JPG, calcolato interamente sul Suo dispositivo.',
      steps: [
        {
          titre: 'Depositi il PDF da convertire',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. La dimensione del file e il numero di pagine appaiono.',
        },
        {
          titre: 'Scelga il formato e la risoluzione',
          texte:
            'PNG o JPG per il formato; Standard, Alta o Massima per la risoluzione, indicata in dpi: più è alta, più i file prodotti sono pesanti. In JPG, «Qualità JPEG» regola la compressione; «Scala di grigi» converte le immagini. «Personalizzata» accetta un valore da 72 a 600 dpi; su una pagina molto grande può essere ridotto per restare nei limiti del browser.',
        },
        {
          titre: 'Limiti l’intervallo di pagine, se necessario',
          texte:
            'Il campo accetta un intervallo come «1-3, 5, 8-10»; lasciato vuoto, converte tutte le pagine del documento. Può anche cliccare sulle miniature delle pagine: il campo si compila da solo, e Maiusc+clic sceglie un intero intervallo.',
        },
        {
          titre: 'Clicchi su «Converti in immagini»',
          texte:
            'Una sola pagina produce direttamente un file immagine; più pagine vengono consegnate in un archivio ZIP, un’immagine per pagina, con una barra di avanzamento durante la conversione.',
        },
      ],
      note:
        'Nell’archivio ZIP ogni immagine porta un nome come «page-01.png», numerato su due cifre secondo l’ordine delle pagine esportate.',
    },
    en: {
      titre: 'How to convert a PDF to images, step by step',
      intro:
        'PDF to images exports every chosen page as a PNG or JPG file, computed entirely on your own device.',
      steps: [
        {
          titre: 'Drop in the PDF to convert',
          texte:
            'Drag the file onto the drop area, or click to browse for it. The file size and page count appear.',
        },
        {
          titre: 'Choose the format and resolution',
          texte:
            'PNG or JPG for the format; Standard, High or Maximum for the resolution, shown in dpi: the higher it is, the heavier the files. For JPG, “JPEG quality” sets the compression; “Grayscale” converts the images. “Custom” accepts 72 to 600 dpi; on a very large page it may be lowered to stay within the browser’s limits.',
        },
        {
          titre: 'Narrow the page range, if needed',
          texte:
            'The field accepts a range like “1-3, 5, 8-10”; left blank, it converts every page in the document. You can also click the page thumbnails: the field fills itself in, and Shift+click chooses a whole range.',
        },
        {
          titre: 'Click “Convert to images”',
          texte:
            'A single page downloads directly as one image file; several pages are delivered in a ZIP archive, one image per page, with a progress bar during conversion.',
        },
      ],
      note:
        'Inside the ZIP archive, each image is named like “page-01.png”, numbered with two digits following the order of the exported pages.',
    },
    es: {
      titre: 'Cómo convertir un PDF en imágenes, paso a paso',
      intro:
        'PDF a imágenes exporta cada página elegida como archivo PNG o JPG, calculado íntegramente en su dispositivo.',
      steps: [
        {
          titre: 'Suelte el PDF a convertir',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. Se muestran el tamaño del archivo y el número de páginas.',
        },
        {
          titre: 'Elija el formato y la resolución',
          texte:
            'PNG o JPG para el formato; Estándar, Alta o Máxima para la resolución, indicada en dpi: cuanto más alta, más pesados los archivos. En JPG, «Calidad JPEG» ajusta la compresión; «Escala de grises» convierte las imágenes. «Personalizada» acepta de 72 a 600 dpi; en una página muy grande puede reducirse para no superar los límites del navegador.',
        },
        {
          titre: 'Limite el intervalo de páginas, si lo necesita',
          texte:
            'El campo acepta un intervalo como «1-3, 5, 8-10»; dejado en blanco, convierte todas las páginas del documento. También puede hacer clic en las miniaturas de las páginas: el campo se rellena solo, y Mayús+clic elige todo un intervalo.',
        },
        {
          titre: 'Haga clic en «Convertir en imágenes»',
          texte:
            'Una sola página produce directamente un archivo de imagen; varias páginas se entregan en un archivo ZIP, una imagen por página, con una barra de progreso durante la conversión.',
        },
      ],
      note:
        'En el archivo ZIP, cada imagen lleva un nombre del tipo «page-01.png», numerado con dos cifras según el orden de las páginas exportadas.',
    },
    pt: {
      titre: 'Como converter um PDF em imagens, passo a passo',
      intro:
        'PDF para imagens exporta cada página escolhida como arquivo PNG ou JPG, calculado inteiramente no seu dispositivo.',
      steps: [
        {
          titre: 'Solte o PDF a converter',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O tamanho do arquivo e o número de páginas são exibidos.',
        },
        {
          titre: 'Escolha o formato e a resolução',
          texte:
            'PNG ou JPG para o formato; Padrão, Alta ou Máxima para a resolução, exibida em dpi: quanto mais alta, mais pesados os arquivos. Em JPG, «Qualidade JPEG» ajusta a compressão; «Escala de cinza» converte as imagens. «Personalizada» aceita de 72 a 600 dpi; em uma página muito grande, pode ser reduzida para ficar dentro dos limites do navegador.',
        },
        {
          titre: 'Limite o intervalo de páginas, se precisar',
          texte:
            'O campo aceita um intervalo como «1-3, 5, 8-10»; em branco, converte todas as páginas do documento. Também pode clicar nas miniaturas das páginas: o campo preenche-se sozinho, e Shift+clique escolhe um intervalo inteiro.',
        },
        {
          titre: 'Clique em «Converter em imagens»',
          texte:
            'Uma única página produz diretamente um arquivo de imagem; várias páginas são entregues em um arquivo ZIP, uma imagem por página, com uma barra de progresso durante a conversão.',
        },
      ],
      note:
        'No arquivo ZIP, cada imagem leva um nome do tipo «page-01.png», numerado com dois dígitos segundo a ordem das páginas exportadas.',
    },
    hi: {
      titre: 'PDF को इमेज में कैसे बदलें, चरण-दर-चरण',
      intro:
        'PDF से इमेज हर चुने हुए पृष्ठ को PNG या JPG फ़ाइल में एक्सपोर्ट करता है, पूरी तरह आपके डिवाइस पर तैयार।',
      steps: [
        {
          titre: 'बदलने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। फ़ाइल का आकार और पृष्ठों की संख्या दिखती है।',
        },
        {
          titre: 'फ़ॉर्मेट और रिज़ॉल्यूशन चुनें',
          texte:
            'फ़ॉर्मेट के लिए PNG या JPG; रिज़ॉल्यूशन के लिए सामान्य, उच्च या अधिकतम, dpi में दिखाया गया: वह जितना ऊँचा, बनने वाली फ़ाइलें उतनी भारी। JPG में, “JPEG गुणवत्ता” कंप्रेशन तय करती है; “ग्रेस्केल” इमेज को बदल देता है। “कस्टम” 72 से 600 dpi का मान स्वीकार करता है; बहुत बड़े पृष्ठ पर, ब्राउज़र की सीमाओं के भीतर रहने के लिए उसे घटाया जा सकता है।',
        },
        {
          titre: 'ज़रूरत हो तो पृष्ठ-सीमा तय करें',
          texte:
            'फ़ील्ड “1-3, 5, 8-10” जैसी सीमा स्वीकार करता है; खाली छोड़ने पर वह दस्तावेज़ के सभी पृष्ठ बदलता है। आप पृष्ठों के थंबनेल पर भी क्लिक कर सकते हैं: फ़ील्ड अपने आप भर जाता है, और Shift+क्लिक पूरी सीमा चुन लेता है।',
        },
        {
          titre: '“इमेज में बदलें” पर क्लिक करें',
          texte:
            'एक ही पृष्ठ सीधे एक इमेज फ़ाइल देता है; कई पृष्ठ एक ZIP आर्काइव में दिए जाते हैं, हर पृष्ठ की एक इमेज, रेंडरिंग के दौरान प्रगति पट्टी के साथ।',
        },
      ],
      note:
        'ZIP आर्काइव में हर इमेज का नाम “page-01.png” जैसा होता है, एक्सपोर्ट किए गए पृष्ठों के क्रम में दो अंकों में क्रमांकित।',
    },
    ar: {
      titre: 'كيف تحوّل ملف PDF إلى صور، خطوة بخطوة',
      intro:
        'يصدّر «PDF إلى صور» كل صفحة مختارة في ملف PNG أو JPG، يُحسب بالكامل على جهازك.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تحويله',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يظهر حجم الملف وعدد الصفحات.',
        },
        {
          titre: 'اختر الصيغة والدقة',
          texte:
            'PNG أو JPG للصيغة؛ وقياسية أو عالية أو قصوى للدقة، المعروضة بوحدة dpi: وكلما ارتفعت زادت أحجام الملفات الناتجة. وفي JPG، يضبط «جودة JPEG» الضغط؛ ويحوّل «تدرجات الرمادي» الصور. وتقبل «مخصّصة» قيمة من 72 إلى 600 dpi؛ وفي صفحة كبيرة جدًا، قد تُخفَّض لتبقى ضمن حدود المتصفح.',
        },
        {
          titre: 'حدّد نطاق الصفحات، عند الحاجة',
          texte:
            'يقبل الحقل نطاقًا مثل «1-3, 5, 8-10»؛ وإذا تُرك فارغًا حوّل كل صفحات المستند. ويمكنك أيضًا النقر على الصور المصغّرة للصفحات: فيمتلئ الحقل من تلقاء نفسه، ويختار النقر مع Shift نطاقًا كاملًا.',
        },
        {
          titre: 'انقر على «التحويل إلى صور»',
          texte:
            'تنتج صفحة واحدة ملف صورة مباشرة؛ أما عدة صفحات فتُسلَّم في أرشيف ZIP، بصورة لكل صفحة، مع شريط تقدّم أثناء الرسم.',
        },
      ],
      note:
        'داخل أرشيف ZIP، تحمل كل صورة اسمًا من نوع «page-01.png»، مرقَّمًا برقمين بحسب ترتيب الصفحات المصدَّرة.',
    },
    th: {
      titre: 'วิธีแปลง PDF เป็นรูปภาพทีละขั้นตอน',
      intro:
        'PDF เป็นรูปภาพ ส่งออกแต่ละหน้าที่เลือกเป็นไฟล์ PNG หรือ JPG คำนวณทั้งหมดบนอุปกรณ์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการแปลง',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก ขนาดไฟล์และจำนวนหน้าจะแสดง',
        },
        {
          titre: 'เลือกรูปแบบและความละเอียด',
          texte:
            'PNG หรือ JPG สำหรับรูปแบบ มาตรฐาน สูง หรือสูงสุดสำหรับความละเอียด แสดงเป็น dpi ยิ่งสูง ไฟล์ที่สร้างยิ่งใหญ่ ใน JPG “คุณภาพ JPEG” ปรับการบีบอัด “ระดับสีเทา” แปลงรูปภาพ “กำหนดเอง” รับค่า 72 ถึง 600 dpi บนหน้าที่ใหญ่มาก ค่านี้อาจถูกลดลงเพื่อให้อยู่ในขีดจำกัดของเบราว์เซอร์',
        },
        {
          titre: 'จำกัดช่วงหน้า หากต้องการ',
          texte:
            'ช่องรับช่วง เช่น “1-3, 5, 8-10” หากเว้นว่าง จะแปลงทุกหน้าของเอกสาร คุณยังคลิกภาพขนาดย่อของหน้าได้ ช่องจะกรอกเอง และ Shift แล้วคลิกจะเลือกทั้งช่วง',
        },
        {
          titre: 'คลิก “แปลงเป็นรูปภาพ”',
          texte:
            'หนึ่งหน้าจะได้ไฟล์รูปภาพโดยตรง หลายหน้าจะส่งมอบเป็นไฟล์ ZIP หนึ่งรูปภาพต่อหน้า พร้อมแถบความคืบหน้าระหว่างการเรนเดอร์',
        },
      ],
      note:
        'ในไฟล์ ZIP แต่ละรูปภาพใช้ชื่อลักษณะ “page-01.png” ใส่เลขสองหลักตามลำดับของหน้าที่ส่งออก',
    },
    ja: {
      titre: 'PDFを画像に変換する手順',
      intro:
        'PDFを画像に変換は、選んだ各ページを、PNGまたはJPGのファイルとして書き出します。計算は、すべてお使いのデバイス上で行われます。',
      steps: [
        {
          titre: '変換したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。ファイルサイズとページ数が表示されます。',
        },
        {
          titre: '形式と解像度を選ぶ',
          texte:
            '形式は、PNGまたはJPGです。解像度は、「標準」「高」「最高」で、dpiで表示されます。高いほど、ファイルは重くなります。JPGでは、「JPEG品質」が圧縮を調整し、「グレースケール」が画像を変換します。「カスタム」は、72〜600 dpiを受け付けます。非常に大きなページでは、ブラウザーの制限に収まるよう、下げられることがあります。',
        },
        {
          titre: '必要なら、ページ範囲を絞る',
          texte:
            '欄には、「1-3, 5, 8-10」のような範囲を入力できます。空欄なら、ドキュメントのすべてのページを変換します。ページのサムネイルをクリックすることもできます。欄は自動で埋まり、Shiftキーを押しながらクリックすると、範囲をまとめて選べます。',
        },
        {
          titre: '「画像に変換」をクリックする',
          texte:
            '1ページなら、画像ファイルがそのまま出力されます。複数ページなら、ZIPファイルで届き、1ページにつき1枚の画像が入っています。変換中は、進行状況のバーが表示されます。',
        },
      ],
      note:
        'ZIPファイルの中では、各画像に「page-01.png」のような名前が付き、書き出したページの順序に従って、2桁の番号が振られます。',
    },
    uk: {
      titre: 'Як конвертувати PDF у зображення, крок за кроком',
      intro:
        'PDF у зображення експортує кожну обрану сторінку у файл PNG чи JPG, що обчислюється цілком на Вашому пристрої.',
      steps: [
        {
          titre: 'Перетягніть PDF, який треба конвертувати',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. Розмір файлу та кількість сторінок зʼявляються.',
        },
        {
          titre: 'Оберіть формат і роздільну здатність',
          texte:
            'PNG чи JPG для формату; «Стандартна», «Висока» чи «Максимальна» для роздільної здатності, показаної в dpi: що вона вища, то важчі створені файли. У JPG «Якість JPEG» регулює стиснення; «Відтінки сірого» конвертує зображення. «Власна» приймає значення від 72 до 600 dpi; на дуже великій сторінці її може бути зменшено, щоб не виходити за обмеження браузера.',
        },
        {
          titre: 'За потреби обмежте діапазон сторінок',
          texte:
            'Поле приймає діапазон на кшталт «1-3, 5, 8-10»; якщо залишити його порожнім, конвертуються всі сторінки документа. Ви також можете натискати на мініатюри сторінок: поле заповниться саме, а Shift+клік вибирає цілий діапазон.',
        },
        {
          titre: 'Натисніть «Конвертувати в зображення»',
          texte:
            'Одна сторінка дає безпосередньо файл зображення; кілька сторінок надаються в архіві ZIP, по одному зображенню на сторінку, із індикатором прогресу під час відтворення.',
        },
      ],
      note:
        'В архіві ZIP кожне зображення має назву на кшталт «page-01.png», пронумеровану двома цифрами за порядком експортованих сторінок.',
    },
    ko: {
      titre: 'PDF를 이미지로 변환하는 방법, 단계별 안내',
      intro:
        'PDF를 이미지로는 선택한 각 페이지를 PNG 또는 JPG 파일로 내보내며, 모든 계산은 사용자의 기기에서 이루어집니다.',
      steps: [
        {
          titre: '변환할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 파일 크기와 페이지 수가 표시됩니다.',
        },
        {
          titre: '형식과 해상도를 선택하세요',
          texte:
            '형식은 PNG 또는 JPG, 해상도는 표준, 높음, 최대 중에서 선택하며 dpi로 표시됩니다. 높을수록 파일이 더 무거워집니다. JPG에서는 「JPEG 화질」이 압축을 조절하고 「회색조」가 이미지를 변환합니다. 「사용자 지정」은 72~600 dpi를 받으며, 매우 큰 페이지에서는 브라우저의 제한 안에 들도록 낮춰질 수 있습니다.',
        },
        {
          titre: '필요하면 페이지 범위를 제한하세요',
          texte:
            '입력란은 「1-3, 5, 8-10」 같은 범위를 받으며, 비워 두면 문서의 모든 페이지를 변환합니다. 페이지 축소판을 클릭해도 되며, 입력란이 저절로 채워지고 Shift+클릭으로 범위 전체를 선택할 수 있습니다.',
        },
        {
          titre: '「이미지로 변환」을 클릭하세요',
          texte:
            '페이지가 하나면 이미지 파일이 바로 만들어지고, 여러 페이지면 페이지마다 이미지 하나가 들어 있는 ZIP 파일로 제공되며, 변환하는 동안 진행 표시줄이 나타납니다.',
        },
      ],
      note:
        'ZIP 파일 안에서 각 이미지는 내보낸 페이지 순서에 따라 두 자리 숫자로 번호가 매겨진 「page-01.png」 같은 이름을 갖습니다.',
    },
    ru: {
      titre: 'Как преобразовать PDF в изображения, шаг за шагом',
      intro:
        '«PDF в изображения» экспортирует каждую выбранную страницу в файл PNG или JPG, целиком вычисляемый на вашем устройстве.',
      steps: [
        {
          titre: 'Перетащите PDF для преобразования',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Размер файла и число страниц отображаются.',
        },
        {
          titre: 'Выберите формат и разрешение',
          texte:
            'PNG или JPG — формат; «Стандартное», «Высокое» или «Максимальное» — разрешение, показанное в dpi: чем оно выше, тем тяжелее получаемые файлы. Для JPG «Качество JPEG» задаёт сжатие; «Оттенки серого» преобразует изображения. «Своё» принимает значение от 72 до 600 dpi; на очень большой странице оно может быть уменьшено, чтобы уложиться в ограничения браузера.',
        },
        {
          titre: 'При необходимости ограничьте диапазон страниц',
          texte:
            'Поле принимает диапазон вроде «1-3, 5, 8-10»; если оставить его пустым, преобразуются все страницы документа. Можно также нажимать на миниатюры страниц: поле заполнится само, а Shift+щелчок выбирает целый диапазон.',
        },
        {
          titre: 'Нажмите «Преобразовать в изображения»',
          texte:
            'Одна страница сразу даёт файл-изображение; несколько страниц поставляются в ZIP-архиве, по одному изображению на страницу, с индикатором хода выполнения во время отрисовки.',
        },
      ],
      note:
        'В ZIP-архиве каждое изображение носит имя вида «page-01.png», пронумерованное двумя цифрами в порядке экспортируемых страниц.',
    },
    zh: {
      titre: '如何把 PDF 转换为图片，一步一步来',
      intro:
        'PDF 转图片会把每一页所选的页面，导出为 PNG 或 JPG 文件，完全在您的设备上计算。',
      steps: [
        {
          titre: '放入要转换的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。文件大小和页数会显示出来。',
        },
        {
          titre: '选择格式和分辨率',
          texte:
            '格式可选 PNG 或 JPG；分辨率可选“标准”“高”或“最高”，以 dpi 显示：越高，生成的文件越大。选择 JPG 时，“JPEG 质量”调整压缩程度；“灰度”会转换图片。“自定义”接受 72 至 600 dpi 的数值；在非常大的页面上，它可能会被调低，以保持在浏览器的限制之内。',
        },
        {
          titre: '如有需要，限定页码范围',
          texte:
            '输入框接受例如“1-3, 5, 8-10”的范围；留空则转换文档中的所有页面。您也可以点击页面的缩略图：输入框会自动填好，按住 Shift 点击，可选择一整段页面。',
        },
        {
          titre: '点击“转换为图片”',
          texte:
            '只有一页时，会直接生成一个图像文件；有多页时，会放在一个 ZIP 压缩包中交付，每页一张图片，渲染期间会有进度条。',
        },
      ],
      note:
        '在 ZIP 压缩包中，每张图片的名称形如“page-01.png”，按所导出页面的顺序，用两位数字编号。',
    },
    pl: {
      titre: 'Jak przekonwertować plik PDF na obrazy, krok po kroku',
      intro:
        'PDF na obrazy eksportuje każdą wybraną stronę jako plik PNG lub JPG, obliczany całkowicie na Twoim urządzeniu.',
      steps: [
        {
          titre: 'Upuść plik PDF do przekonwertowania',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. Rozmiar pliku i liczba stron są wyświetlane.',
        },
        {
          titre: 'Wybierz format i rozdzielczość',
          texte:
            'PNG lub JPG jako format; Standardowa, Wysoka lub Maksymalna jako rozdzielczość, wyświetlana w dpi: im wyższa, tym cięższe pliki. W JPG „Jakość JPEG” dostosowuje kompresję; „Skala szarości” konwertuje obrazy. „Niestandardowa” akceptuje od 72 do 600 dpi; na bardzo dużej stronie może zostać zmniejszona, aby zmieścić się w limitach przeglądarki.',
        },
        {
          titre: 'W razie potrzeby ogranicz zakres stron',
          texte:
            'Pole akceptuje zakres taki jak „1-3, 5, 8-10”; puste konwertuje wszystkie strony dokumentu. Możesz też kliknąć miniatury stron: pole wypełni się samo, a Shift+klik wybiera cały zakres.',
        },
        {
          titre: 'Kliknij „Przekonwertuj na obrazy”',
          texte:
            'Jedna strona daje bezpośrednio plik obrazu; kilka stron jest dostarczanych w pliku ZIP, jeden obraz na stronę, z paskiem postępu podczas konwersji.',
        },
      ],
      note:
        'W pliku ZIP każdy obraz nosi nazwę typu „page-01.png”, numerowaną dwoma cyframi zgodnie z kolejnością wyeksportowanych stron.',
    },
    tr: {
      titre: 'Bir PDF görsellere nasıl dönüştürülür, adım adım',
      intro:
        'PDF’ten görsellere, seçilen her sayfayı, tamamen cihazınızda hesaplanmış bir PNG veya JPG dosyası olarak dışa aktarır.',
      steps: [
        {
          titre: 'Dönüştürülecek PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. Dosya boyutu ve sayfa sayısı görüntülenir.',
        },
        {
          titre: 'Biçimi ve çözünürlüğü seçin',
          texte:
            'Biçim için PNG veya JPG; çözünürlük için Standart, Yüksek veya Maksimum, dpi olarak gösterilir: ne kadar yüksekse üretilen dosyalar o kadar büyür. JPG’de «JPEG kalitesi» sıkıştırmayı ayarlar; «Gri tonlama» görselleri dönüştürür. «Özel» 72 ile 600 dpi arasında bir değer kabul eder; çok büyük bir sayfada, tarayıcının sınırları içinde kalmak için bu değer düşürülebilir.',
        },
        {
          titre: 'Gerekirse sayfa aralığını sınırlayın',
          texte:
            'Alan, «1-3, 5, 8-10» gibi bir aralığı kabul eder; boş bırakılırsa belgenin tüm sayfaları dönüştürülür. Sayfa küçük resimlerine de tıklayabilirsiniz: alan kendiliğinden dolar, Shift+tıklama ise bütün bir aralığı seçer.',
        },
        {
          titre: '«Görsellere Dönüştür» düğmesine tıklayın',
          texte:
            'Tek bir sayfa doğrudan bir görsel dosyası üretir; birden çok sayfa ise, dönüştürme sırasında bir ilerleme çubuğuyla birlikte, sayfa başına bir görsel olacak şekilde bir ZIP arşivinde teslim edilir.',
        },
      ],
      note:
        'ZIP arşivinde her görsel, dışa aktarılan sayfaların sırasına göre iki haneli numaralandırılmış «page-01.png» türünde bir ad taşır.',
    },
    id: {
      titre: 'Cara mengonversi PDF menjadi gambar, langkah demi langkah',
      intro:
        'PDF ke gambar mengekspor setiap halaman terpilih menjadi berkas PNG atau JPG, dihitung sepenuhnya di perangkat Anda.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin dikonversi',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. Ukuran berkas dan jumlah halaman ditampilkan.',
        },
        {
          titre: 'Pilih format dan resolusi',
          texte:
            'PNG atau JPG untuk formatnya; Standar, Tinggi, atau Maksimal untuk resolusi, ditampilkan dalam dpi: semakin tinggi, semakin berat berkas yang dihasilkan. Pada JPG, «Kualitas JPEG» mengatur kompresi; «Skala abu-abu» mengonversi gambar. «Kustom» menerima nilai dari 72 hingga 600 dpi; pada halaman yang sangat besar, nilai ini dapat dikurangi agar tetap dalam batas peramban.',
        },
        {
          titre: 'Batasi rentang halaman, jika perlu',
          texte:
            'Kolom ini menerima rentang seperti «1-3, 5, 8-10»; jika dibiarkan kosong, semua halaman dokumen dikonversi. Anda juga dapat mengklik miniatur halaman: kolomnya terisi otomatis, dan Shift+klik memilih seluruh rentang.',
        },
        {
          titre: 'Klik «Konversi ke gambar»',
          texte:
            'Satu halaman langsung menghasilkan satu berkas gambar; beberapa halaman dikirim dalam satu arsip ZIP, satu gambar per halaman, dengan bilah kemajuan selama proses render.',
        },
      ],
      note:
        'Dalam arsip ZIP, setiap gambar diberi nama seperti «page-01.png», dinomori dengan dua digit sesuai urutan halaman yang diekspor.',
    },
    nl: {
      titre: 'Hoe u een PDF omzet in afbeeldingen, stap voor stap',
      intro:
        'PDF naar afbeeldingen exporteert elke gekozen pagina als PNG- of JPG-bestand, volledig berekend op uw apparaat.',
      steps: [
        {
          titre: 'Sleep de om te zetten PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. De bestandsgrootte en het aantal pagina’s worden weergegeven.',
        },
        {
          titre: 'Kies het formaat en de resolutie',
          texte:
            'PNG of JPG voor het formaat; Standaard, Hoog of Maximaal voor de resolutie, weergegeven in dpi: hoe hoger, hoe zwaarder de bestanden. Bij JPG regelt «JPEG-kwaliteit» de compressie; «Grijswaarden» zet de afbeeldingen om. «Aangepast» accepteert 72 tot 600 dpi; bij een zeer grote pagina kan dit worden verlaagd om binnen de grenzen van de browser te blijven.',
        },
        {
          titre: 'Beperk het paginabereik, indien nodig',
          texte:
            'Het veld accepteert een bereik zoals «1-3, 5, 8-10»; leeg gelaten, worden alle pagina’s van het document omgezet. U kunt ook op de miniaturen van de pagina’s klikken: het veld vult zichzelf in, en Shift+klik selecteert een heel bereik.',
        },
        {
          titre: 'Klik op «Omzetten in afbeeldingen»',
          texte:
            'Eén enkele pagina levert rechtstreeks een afbeeldingsbestand op; meerdere pagina’s worden geleverd in een ZIP-bestand, één afbeelding per pagina, met een voortgangsbalk tijdens de omzetting.',
        },
      ],
      note:
        'In het ZIP-bestand krijgt elke afbeelding een naam van het type «page-01.png», genummerd met twee cijfers volgens de volgorde van de geëxporteerde pagina’s.',
    },
    vi: {
      titre: 'Cách chuyển PDF thành hình ảnh, từng bước một',
      intro:
        'PDF sang hình ảnh xuất mỗi trang được chọn thành tệp PNG hoặc JPG, tính toán hoàn toàn trên thiết bị của bạn.',
      steps: [
        {
          titre: 'Thả PDF cần chuyển đổi vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. Dung lượng tệp và số trang hiện ra.',
        },
        {
          titre: 'Chọn định dạng và độ phân giải',
          texte:
            'PNG hoặc JPG cho định dạng; Chuẩn, Cao hoặc Tối đa cho độ phân giải, hiển thị theo dpi: càng cao, tệp tạo ra càng nặng. Với JPG, «Chất lượng JPEG» chỉnh mức nén; «Thang xám» chuyển đổi hình ảnh. «Tùy chỉnh» chấp nhận giá trị từ 72 đến 600 dpi; với một trang rất lớn, giá trị này có thể được giảm để nằm trong giới hạn của trình duyệt.',
        },
        {
          titre: 'Giới hạn khoảng trang, nếu cần',
          texte:
            'Ô nhập chấp nhận một khoảng như «1-3, 5, 8-10»; để trống thì tất cả các trang của tài liệu đều được chuyển đổi. Bạn cũng có thể nhấp vào hình thu nhỏ của các trang: ô nhập sẽ tự điền, và Shift+nhấp chọn cả một khoảng.',
        },
        {
          titre: 'Nhấp «Chuyển thành hình ảnh»',
          texte:
            'Một trang duy nhất tạo trực tiếp một tệp hình ảnh; nhiều trang được giao trong một tệp ZIP, mỗi trang một hình ảnh, kèm thanh tiến trình trong lúc xử lý.',
        },
      ],
      note:
        'Trong tệp ZIP, mỗi hình ảnh mang tên dạng «page-01.png», đánh số hai chữ số theo thứ tự các trang đã xuất.',
    },
  },

  'extraire-images': {
    fr: {
      titre: 'Comment extraire les images d’un PDF, étape par étape',
      intro:
        'Extraire les images récupère les images réellement intégrées dans un PDF, chacune dans son propre fichier — pas les pages elles-mêmes.',
      steps: [
        {
          titre: 'Déposez le PDF à analyser',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le parcourir. VellumPDF parcourt chaque page à la recherche d’images intégrées.',
        },
        {
          titre: 'Laissez l’analyse se terminer',
          texte:
            'Une barre de progression indique la page en cours pendant l’examen du document, avant d’afficher le nombre d’images trouvées.',
        },
        {
          titre: 'Parcourez les images trouvées',
          texte:
            'Chaque image apparaît avec ses dimensions en pixels et un bouton de téléchargement individuel.',
        },
        {
          titre: 'Téléchargez tout ou une seule image',
          texte:
            'Un bouton télécharge toutes les images d’un coup dans une archive ZIP ; chaque image dispose aussi de son propre bouton de téléchargement individuel.',
        },
      ],
      note:
        'Une image de moins de 16 pixels de côté est ignorée : il s’agit presque toujours d’un artefact de mise en page (un dégradé étiré, une puce vectorielle) plutôt que d’une vraie image à extraire. Si aucune image n’est trouvée, c’est que le document ne contient que du texte, ou que ses pages sont elles-mêmes de simples images — un scan, par exemple —, auquel cas l’outil « PDF vers images » est le bon choix.',
    },
    de: {
      titre: 'PDF-Bilder extrahieren: Schritt für Schritt',
      intro:
        'Bilder extrahieren holt die tatsächlich in ein PDF eingebetteten Bilder heraus, jedes in seine eigene Datei — nicht die Seiten selbst.',
      steps: [
        {
          titre: 'Legen Sie das zu analysierende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. VellumPDF durchsucht jede Seite nach eingebetteten Bildern.',
        },
        {
          titre: 'Lassen Sie die Analyse abschliessen',
          texte:
            'Ein Fortschrittsbalken zeigt die aktuelle Seite während der Prüfung des Dokuments an, bevor die Anzahl gefundener Bilder erscheint.',
        },
        {
          titre: 'Durchsuchen Sie die gefundenen Bilder',
          texte:
            'Jedes Bild erscheint mit seinen Abmessungen in Pixel und einem eigenen Download-Button.',
        },
        {
          titre: 'Laden Sie alles oder ein einzelnes Bild herunter',
          texte:
            'Ein Button lädt alle Bilder auf einmal als ZIP-Archiv herunter; jedes Bild hat zudem einen eigenen individuellen Download-Button.',
        },
      ],
      note:
        'Ein Bild mit weniger als 16 Pixeln Kantenlänge wird ignoriert: Es handelt sich fast immer um ein Layout-Artefakt (ein gestreckter Verlauf, ein rasterisiertes Aufzählungszeichen) statt um ein echtes zu extrahierendes Bild. Wird kein Bild gefunden, enthält das Dokument entweder nur Text, oder seine Seiten sind selbst schlicht Bilder — zum Beispiel ein Scan —, wofür das Werkzeug «PDF in Bilder umwandeln» die richtige Wahl ist.',
    },
    it: {
      titre: 'Come estrarre le immagini da un PDF, passo dopo passo',
      intro:
        'Estrarre le immagini recupera le immagini realmente incorporate in un PDF, ciascuna nel proprio file — non le pagine stesse.',
      steps: [
        {
          titre: 'Depositi il PDF da analizzare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sfogliarlo. VellumPDF esamina ogni pagina alla ricerca di immagini incorporate.',
        },
        {
          titre: 'Lasci terminare l’analisi',
          texte:
            'Una barra di avanzamento indica la pagina in corso durante l’esame del documento, prima di mostrare il numero di immagini trovate.',
        },
        {
          titre: 'Sfogli le immagini trovate',
          texte:
            'Ogni immagine appare con le sue dimensioni in pixel e un pulsante di download individuale.',
        },
        {
          titre: 'Scarichi tutto o una sola immagine',
          texte:
            'Un pulsante scarica tutte le immagini in una volta in un archivio ZIP; ogni immagine dispone anche di un proprio pulsante di download individuale.',
        },
      ],
      note:
        'Un’immagine con meno di 16 pixel di lato viene ignorata: si tratta quasi sempre di un artefatto di impaginazione (un gradiente allungato, un punto elenco vettoriale) piuttosto che di una vera immagine da estrarre. Se non viene trovata alcuna immagine, significa che il documento contiene solo testo, oppure che le sue pagine sono esse stesse semplici immagini — una scansione, per esempio —, nel qual caso lo strumento «Da PDF a immagini» è quello giusto.',
    },
    en: {
      titre: 'How to extract images from a PDF, step by step',
      intro:
        'Extracting images recovers the images actually embedded in a PDF, each into its own file — not the pages themselves.',
      steps: [
        {
          titre: 'Drop in the PDF to analyze',
          texte:
            'Drag the file onto the drop area, or click to browse for it. VellumPDF scans every page looking for embedded images.',
        },
        {
          titre: 'Let the analysis finish',
          texte:
            'A progress bar shows the current page while the document is being examined, before the number of images found is displayed.',
        },
        {
          titre: 'Browse the images found',
          texte:
            'Each image appears with its dimensions in pixels and its own individual download button.',
        },
        {
          titre: 'Download all of them or just one',
          texte:
            'One button downloads every image at once as a ZIP archive; each image also has its own individual download button.',
        },
      ],
      note:
        'An image smaller than 16 pixels on a side is ignored: it is almost always a layout artifact (a stretched gradient, a rasterized bullet point) rather than a genuine image worth extracting. If no image is found, the document either contains only text, or its pages are themselves plain images — a scan, for example — in which case the “PDF to images” tool is the right one to use.',
    },
    es: {
      titre: 'Cómo extraer las imágenes de un PDF, paso a paso',
      intro:
        'Extraer las imágenes recupera las imágenes realmente incrustadas en un PDF, cada una en su propio archivo — no las páginas en sí.',
      steps: [
        {
          titre: 'Suelte el PDF a analizar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para buscarlo. VellumPDF recorre cada página en busca de imágenes incrustadas.',
        },
        {
          titre: 'Deje que el análisis termine',
          texte:
            'Una barra de progreso indica la página en curso durante el examen del documento, antes de mostrar el número de imágenes encontradas.',
        },
        {
          titre: 'Recorra las imágenes encontradas',
          texte:
            'Cada imagen aparece con sus dimensiones en píxeles y un botón de descarga individual.',
        },
        {
          titre: 'Descargue todas o solo una imagen',
          texte:
            'Un botón descarga todas las imágenes de una vez en un archivo ZIP; cada imagen dispone también de su propio botón de descarga individual.',
        },
      ],
      note:
        'Una imagen de menos de 16 píxeles de lado se ignora: casi siempre se trata de un artefacto de maquetación (un degradado estirado, una viñeta vectorial) más que de una imagen real que valga la pena extraer. Si no se encuentra ninguna imagen, es que el documento solo contiene texto, o que sus páginas son en sí mismas simples imágenes — un escaneo, por ejemplo —, en cuyo caso la herramienta «PDF a imágenes» es la adecuada.',
    },
    pt: {
      titre: 'Como extrair as imagens de um PDF, passo a passo',
      intro:
        'Extrair as imagens recupera as imagens realmente incorporadas a um PDF, cada uma no seu próprio arquivo — não as páginas em si.',
      steps: [
        {
          titre: 'Solte o PDF a analisar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para procurá-lo. O VellumPDF percorre cada página em busca de imagens incorporadas.',
        },
        {
          titre: 'Deixe a análise terminar',
          texte:
            'Uma barra de progresso indica a página em curso durante o exame do documento, antes de exibir o número de imagens encontradas.',
        },
        {
          titre: 'Percorra as imagens encontradas',
          texte:
            'Cada imagem aparece com as dimensões em pixels e um botão de download individual.',
        },
        {
          titre: 'Baixe todas ou só uma imagem',
          texte:
            'Um botão baixa todas as imagens de uma vez em um arquivo ZIP; cada imagem também tem o seu próprio botão de download individual.',
        },
      ],
      note:
        'Uma imagem com menos de 16 pixels de lado é ignorada: quase sempre se trata de um artefato de diagramação (um degradê esticado, um marcador vetorial) mais do que de uma imagem real que valha a pena extrair. Se nenhuma imagem for encontrada, é porque o documento só contém texto, ou porque as páginas dele são em si simples imagens — uma digitalização, por exemplo —, caso em que a ferramenta «PDF para imagens» é a adequada.',
    },
    hi: {
      titre: 'PDF से इमेज कैसे निकालें, चरण-दर-चरण',
      intro:
        'इमेज निकालना PDF में असल में जड़ी इमेज को वापस लेता है, हर एक को उसकी अपनी फ़ाइल में — पृष्ठों को नहीं।',
      steps: [
        {
          titre: 'विश्लेषण वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें। VellumPDF जड़ी इमेज की तलाश में हर पृष्ठ देखता है।',
        },
        {
          titre: 'विश्लेषण पूरा होने दें',
          texte:
            'दस्तावेज़ की जाँच के दौरान एक प्रगति पट्टी चालू पृष्ठ बताती है, फिर मिली इमेज की संख्या दिखाती है।',
        },
        {
          titre: 'मिली इमेज देखें',
          texte:
            'हर इमेज अपने आयामों के साथ पिक्सेल में दिखती है, और उसके साथ एक अलग डाउनलोड बटन होता है।',
        },
        {
          titre: 'सब कुछ या कोई एक इमेज डाउनलोड करें',
          texte:
            'एक बटन सभी इमेज को एक ZIP आर्काइव में एक साथ डाउनलोड करता है; हर इमेज का अपना अलग डाउनलोड बटन भी होता है।',
        },
      ],
      note:
        'जिस इमेज की भुजा 16 पिक्सेल से कम हो, उसे छोड़ दिया जाता है: वह लगभग हमेशा लेआउट की कोई उपज होती है (खिंचा हुआ ग्रेडिएंट, वेक्टर बुलेट), निकालने लायक असली इमेज नहीं। अगर कोई इमेज नहीं मिलती, तो या तो दस्तावेज़ में सिर्फ़ टेक्स्ट है, या उसके पृष्ठ खुद सादी इमेज हैं — जैसे कोई स्कैन —, और तब “PDF से इमेज” टूल सही चुनाव है।',
    },
    ar: {
      titre: 'كيف تستخرج الصور من ملف PDF، خطوة بخطوة',
      intro:
        'يسترجع «استخراج الصور» الصور المضمّنة فعليًا في ملف PDF، كلًّا في ملف مستقل — لا الصفحات نفسها.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد تحليله',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاستعراضه. يمرّ VellumPDF على كل صفحة بحثًا عن صور مضمّنة.',
        },
        {
          titre: 'دع التحليل ينتهي',
          texte:
            'يبيّن شريط تقدّم الصفحة الجارية أثناء فحص المستند، قبل عرض عدد الصور التي عُثر عليها.',
        },
        {
          titre: 'تصفّح الصور التي عُثر عليها',
          texte:
            'تظهر كل صورة بأبعادها بالبكسل وزر تنزيل مستقل.',
        },
        {
          titre: 'نزّل الكل أو صورة واحدة',
          texte:
            'ينزّل زر كل الصور دفعة واحدة في أرشيف ZIP؛ ولكل صورة أيضًا زر تنزيل مستقل خاص بها.',
        },
      ],
      note:
        'تُتجاهل أي صورة يقل ضلعها عن 16 بكسلًا: فهي في الغالب أثر من آثار التنسيق (تدرّج ممتد، أو نقطة متجهة) لا صورة حقيقية تستحق الاستخراج. وإذا لم يُعثر على أي صورة، فلأن المستند لا يحتوي إلا على نص، أو لأن صفحاته نفسها مجرد صور — مسح ضوئي مثلًا —، وفي هذه الحالة تكون أداة «PDF إلى صور» هي الخيار الصحيح.',
    },
    th: {
      titre: 'วิธีดึงรูปภาพจาก PDF ทีละขั้นตอน',
      intro:
        'การดึงรูปภาพเก็บรูปภาพที่ฝังอยู่จริงใน PDF โดยแต่ละรูปอยู่ในไฟล์ของตัวเอง ไม่ใช่ตัวหน้า',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการวิเคราะห์',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก VellumPDF ไล่ดูแต่ละหน้าเพื่อค้นหารูปภาพที่ฝังอยู่',
        },
        {
          titre: 'รอให้การวิเคราะห์เสร็จ',
          texte:
            'แถบความคืบหน้าแสดงหน้าที่กำลังตรวจสอบ ก่อนแสดงจำนวนรูปภาพที่พบ',
        },
        {
          titre: 'ดูรูปภาพที่พบ',
          texte:
            'แต่ละรูปภาพปรากฏพร้อมขนาดเป็นพิกเซลและปุ่มดาวน์โหลดแยกต่างหาก',
        },
        {
          titre: 'ดาวน์โหลดทั้งหมดหรือรูปเดียว',
          texte:
            'ปุ่มหนึ่งดาวน์โหลดรูปภาพทั้งหมดพร้อมกันในไฟล์ ZIP นอกจากนี้แต่ละรูปภาพยังมีปุ่มดาวน์โหลดของตนเองด้วย',
        },
      ],
      note:
        'รูปภาพที่มีด้านใดด้านหนึ่งสั้นกว่า 16 พิกเซลจะถูกข้าม เพราะแทบทุกครั้งเป็นอาร์ติแฟกต์ของเลย์เอาต์ (ไล่สีที่ยืด สัญลักษณ์เวกเตอร์) ไม่ใช่รูปภาพจริงที่ควรดึง หากไม่พบรูปภาพ แสดงว่าเอกสารมีเพียงข้อความ หรือหน้าของเอกสารเป็นเพียงรูปภาพเอง เช่น ภาพสแกน ซึ่งในกรณีนั้นเครื่องมือ “PDF เป็นรูปภาพ” คือตัวเลือกที่ถูกต้อง',
    },
    ja: {
      titre: 'PDFから画像を抽出する手順',
      intro:
        '画像の抽出は、PDFに実際に埋め込まれている画像を、それぞれ別のファイルとして取り出します。ページそのものではありません。',
      steps: [
        {
          titre: '解析したいPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選びます。VellumPDFは、各ページを調べて、埋め込まれた画像を探します。',
        },
        {
          titre: '解析が終わるのを待つ',
          texte:
            'ドキュメントを調べている間、進行状況のバーが、処理中のページを示します。そのあと、見つかった画像の数が表示されます。',
        },
        {
          titre: '見つかった画像を確認する',
          texte:
            '各画像は、ピクセル単位の寸法と、個別のダウンロードボタンとともに表示されます。',
        },
        {
          titre: 'すべての画像、または1枚だけをダウンロードする',
          texte:
            'ボタン1つで、すべての画像を、ZIPファイルにまとめてダウンロードできます。各画像にも、個別のダウンロードボタンがあります。',
        },
      ],
      note:
        '1辺が16ピクセル未満の画像は、無視されます。実際に取り出す価値のある画像というより、レイアウト上の副産物（引き伸ばされたグラデーション、ベクターのマーカー）であることがほとんどだからです。画像が1枚も見つからない場合は、ドキュメントがテキストだけか、そのページ自体が単なる画像（たとえばスキャン）であるかのどちらかです。後者の場合は、「PDFを画像に変換」ツールが適しています。',
    },
    uk: {
      titre: 'Як витягти зображення з PDF, крок за кроком',
      intro:
        'Витягнення зображень відновлює зображення, справді вбудовані в PDF, кожне у власному файлі, а не самі сторінки.',
      steps: [
        {
          titre: 'Перетягніть PDF для аналізу',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб вибрати його. VellumPDF проходить кожну сторінку в пошуках вбудованих зображень.',
        },
        {
          titre: 'Дайте аналізові завершитися',
          texte:
            'Індикатор прогресу показує поточну сторінку під час перевірки документа, перш ніж показати кількість знайдених зображень.',
        },
        {
          titre: 'Перегляньте знайдені зображення',
          texte:
            'Кожне зображення зʼявляється зі своїми розмірами в пікселях і кнопкою окремого завантаження.',
        },
        {
          titre: 'Завантажте все або лише одне зображення',
          texte:
            'Одна кнопка завантажує всі зображення одразу в архіві ZIP; кожне зображення також має власну кнопку окремого завантаження.',
        },
      ],
      note:
        'Зображення із стороною менш ніж 16 пікселів ігнорується: це майже завжди артефакт верстки (розтягнутий градієнт, векторний маркер), а не справжнє зображення для витягнення. Якщо жодного зображення не знайдено, це означає, що документ містить лише текст або що його сторінки самі є простими зображеннями (наприклад, скан); тоді правильний вибір — інструмент «PDF у зображення».',
    },
    ko: {
      titre: 'PDF에서 이미지를 추출하는 방법, 단계별 안내',
      intro:
        '이미지 추출은 PDF에 실제로 포함된 이미지를 각각 별도의 파일로 가져옵니다. 페이지 자체가 아닙니다.',
      steps: [
        {
          titre: '분석할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. VellumPDF가 각 페이지를 훑으며 포함된 이미지를 찾습니다.',
        },
        {
          titre: '분석이 끝날 때까지 기다리세요',
          texte:
            '문서를 검사하는 동안 진행 표시줄이 처리 중인 페이지를 알려 주며, 그다음에 찾은 이미지 수가 표시됩니다.',
        },
        {
          titre: '찾은 이미지를 살펴보세요',
          texte:
            '각 이미지는 픽셀 단위의 크기와 개별 내려받기 버튼과 함께 표시됩니다.',
        },
        {
          titre: '모든 이미지 또는 하나만 내려받으세요',
          texte:
            '버튼 하나로 모든 이미지를 ZIP 파일 하나로 한꺼번에 내려받을 수 있으며, 각 이미지에도 자신의 개별 내려받기 버튼이 있습니다.',
        },
      ],
      note:
        '한 변이 16픽셀 미만인 이미지는 무시됩니다. 추출할 가치가 있는 실제 이미지라기보다 거의 항상 레이아웃의 부산물(늘어난 그라데이션, 벡터 표시)이기 때문입니다. 이미지가 하나도 발견되지 않으면 문서에 텍스트만 있거나, 페이지 자체가 이미지(예: 스캔본)이기 때문입니다. 이 경우에는 「PDF를 이미지로」 도구가 알맞습니다.',
    },
    ru: {
      titre: 'Как извлечь изображения из PDF, шаг за шагом',
      intro:
        '«Извлечь изображения» достаёт изображения, реально встроенные в PDF, каждое в отдельный файл, — а не сами страницы.',
      steps: [
        {
          titre: 'Перетащите PDF для анализа',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. VellumPDF просматривает каждую страницу в поисках встроенных изображений.',
        },
        {
          titre: 'Дождитесь окончания анализа',
          texte:
            'Индикатор хода выполнения показывает текущую страницу во время просмотра документа, прежде чем отобразить число найденных изображений.',
        },
        {
          titre: 'Просмотрите найденные изображения',
          texte:
            'Каждое изображение появляется с размерами в пикселях и отдельной кнопкой скачивания.',
        },
        {
          titre: 'Скачайте все изображения или одно',
          texte:
            'Одна кнопка скачивает все изображения сразу в ZIP-архиве; у каждого изображения есть и собственная кнопка скачивания.',
        },
      ],
      note:
        'Изображение со стороной менее 16 пикселей пропускается: это почти всегда артефакт вёрстки (растянутый градиент, векторный маркер), а не настоящее изображение, которое стоит извлекать. Если ни одного изображения не найдено, значит, в документе только текст или сами его страницы — просто изображения, например скан, и тогда правильный выбор — инструмент «PDF в изображения».',
    },
    zh: {
      titre: '如何提取 PDF 中的图片，一步一步来',
      intro:
        '提取图片会取出 PDF 中真正嵌入的图片，每张都放在各自的文件里——而不是页面本身。',
      steps: [
        {
          titre: '放入要分析的 PDF',
          texte:
            '把文件拖入放置区，或点击浏览。VellumPDF 会逐页查找嵌入的图片。',
        },
        {
          titre: '等待分析完成',
          texte:
            '在检查文档期间，进度条会显示当前正在处理的页面，然后才会显示找到的图片数量。',
        },
        {
          titre: '浏览找到的图片',
          texte:
            '每张图片都会连同以像素为单位的尺寸，以及一个单独的下载按钮一起出现。',
        },
        {
          titre: '下载全部图片，或只下载其中一张',
          texte:
            '有一个按钮可以一次性把所有图片下载到一个 ZIP 压缩包中；每张图片也有自己单独的下载按钮。',
        },
      ],
      note:
        '边长不到 16 像素的图片会被忽略：这几乎总是排版的产物（被拉伸的渐变、矢量项目符号），而不是真正需要提取的图片。如果没有找到任何图片，说明文档只包含文字，或者它的页面本身就是简单的图片——例如扫描件——这时，应当选择“PDF 转图片”工具。',
    },
    pl: {
      titre: 'Jak wyodrębnić obrazy z pliku PDF, krok po kroku',
      intro:
        'Wyodrębnianie obrazów odzyskuje obrazy rzeczywiście osadzone w pliku PDF, każdy w swoim własnym pliku — nie same strony.',
      steps: [
        {
          titre: 'Upuść plik PDF do przeanalizowania',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wyszukać. VellumPDF przeszukuje każdą stronę w poszukiwaniu osadzonych obrazów.',
        },
        {
          titre: 'Poczekaj na zakończenie analizy',
          texte:
            'Pasek postępu wskazuje bieżącą stronę podczas przeglądania dokumentu, zanim wyświetli liczbę znalezionych obrazów.',
        },
        {
          titre: 'Przejrzyj znalezione obrazy',
          texte:
            'Każdy obraz pojawia się z wymiarami w pikselach i przyciskiem do pobrania pojedynczo.',
        },
        {
          titre: 'Pobierz wszystkie albo tylko jeden obraz',
          texte:
            'Jeden przycisk pobiera wszystkie obrazy naraz w pliku ZIP; każdy obraz ma też swój własny przycisk do pobrania pojedynczo.',
        },
      ],
      note:
        'Obraz o boku mniejszym niż 16 pikseli jest pomijany: niemal zawsze to artefakt składu (rozciągnięty gradient, znacznik wektorowy) raczej niż prawdziwy obraz wart wyodrębnienia. Jeśli nie znaleziono żadnego obrazu, to dlatego że dokument zawiera tylko tekst albo że jego strony same są zwykłymi obrazami — na przykład skan — w takim przypadku odpowiednim narzędziem jest „PDF na obrazy”.',
    },
    tr: {
      titre: 'Bir PDF’ten görseller nasıl çıkarılır, adım adım',
      intro:
        'Görsel çıkarma, bir PDF’e gerçekten gömülü olan görselleri, her birini kendi dosyasında olmak üzere geri alır — sayfaların kendisini değil.',
      steps: [
        {
          titre: 'Analiz edilecek PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya göz atmak için tıklayın. VellumPDF, gömülü görseller aramak için her sayfayı tarar.',
        },
        {
          titre: 'Analizin bitmesini bekleyin',
          texte:
            'Belge incelenirken bir ilerleme çubuğu geçerli sayfayı gösterir; ardından bulunan görsel sayısı görüntülenir.',
        },
        {
          titre: 'Bulunan görsellere göz atın',
          texte:
            'Her görsel, piksel cinsinden boyutlarıyla ve kendine ait bir indirme düğmesiyle birlikte belirir.',
        },
        {
          titre: 'Hepsini veya tek bir görseli indirin',
          texte:
            'Bir düğme tüm görselleri tek seferde bir ZIP arşivi olarak indirir; her görselin de kendine özel bir indirme düğmesi vardır.',
        },
      ],
      note:
        'Kenarı 16 pikselden küçük bir görsel yok sayılır: bu neredeyse her zaman gerçekten çıkarılmaya değer bir görsel değil, bir sayfa düzeni artefaktıdır (gerilmiş bir geçiş, vektörel bir madde işareti). Hiçbir görsel bulunmazsa, ya belge yalnızca metin içeriyordur ya da sayfalarının kendisi — örneğin bir tarama gibi — birer düz görseldir; bu durumda doğru araç «PDF’ten görsellere» aracıdır.',
    },
    id: {
      titre: 'Cara mengekstrak gambar dari PDF, langkah demi langkah',
      intro:
        'Mengekstrak gambar mengambil gambar yang benar-benar tertanam dalam PDF, masing-masing dalam berkasnya sendiri — bukan halamannya sendiri.',
      steps: [
        {
          titre: 'Unggah PDF yang ingin dianalisis',
          texte:
            'Seret berkas ke area unggah, atau klik untuk menelusurinya. VellumPDF menelusuri setiap halaman untuk mencari gambar yang tertanam.',
        },
        {
          titre: 'Biarkan analisis selesai',
          texte:
            'Sebuah bilah kemajuan menunjukkan halaman yang sedang diperiksa selama pemeriksaan dokumen, sebelum menampilkan jumlah gambar yang ditemukan.',
        },
        {
          titre: 'Telusuri gambar yang ditemukan',
          texte:
            'Setiap gambar muncul dengan dimensinya dalam piksel dan tombol unduh individual.',
        },
        {
          titre: 'Unduh semuanya atau satu gambar saja',
          texte:
            'Sebuah tombol mengunduh semua gambar sekaligus dalam satu arsip ZIP; setiap gambar juga memiliki tombol unduh individualnya sendiri.',
        },
      ],
      note:
        'Gambar dengan sisi kurang dari 16 piksel diabaikan: hampir selalu itu adalah artefak tata letak (gradasi yang diregangkan, bulet vektor) alih-alih gambar sungguhan yang perlu diekstrak. Jika tidak ada gambar yang ditemukan, berarti dokumen hanya berisi teks, atau halamannya sendiri berupa gambar sederhana — hasil pindai, misalnya —, dalam hal ini alat «PDF ke gambar» adalah pilihan yang tepat.',
    },
    nl: {
      titre: 'Hoe u de afbeeldingen uit een PDF haalt, stap voor stap',
      intro:
        'Afbeeldingen extraheren haalt de afbeeldingen die werkelijk in een PDF zijn ingebed terug op, elk in een eigen bestand — niet de pagina’s zelf.',
      steps: [
        {
          titre: 'Sleep de te analyseren PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te doorzoeken. VellumPDF doorzoekt elke pagina naar ingebedde afbeeldingen.',
        },
        {
          titre: 'Wacht tot de analyse klaar is',
          texte:
            'Een voortgangsbalk toont de huidige pagina tijdens het onderzoek van het document, voordat het aantal gevonden afbeeldingen wordt weergegeven.',
        },
        {
          titre: 'Doorloop de gevonden afbeeldingen',
          texte:
            'Elke afbeelding verschijnt met de afmetingen in pixels en een aparte downloadknop.',
        },
        {
          titre: 'Download alle afbeeldingen of slechts één',
          texte:
            'Eén knop downloadt alle afbeeldingen in één keer als ZIP-bestand; elke afbeelding heeft ook een eigen individuele downloadknop.',
        },
      ],
      note:
        'Een afbeelding van minder dan 16 pixels aan een zijde wordt genegeerd: het gaat vrijwel altijd om een opmaakartefact (een uitgerekt kleurverloop, een vectormarkering) eerder dan om een echte afbeelding die de moeite van extraheren waard is. Wordt geen enkele afbeelding gevonden, dan bevat het document alleen tekst, of zijn de pagina’s ervan zelf eenvoudige afbeeldingen — bijvoorbeeld een scan —, in welk geval de tool «PDF naar afbeeldingen» de juiste is.',
    },
    vi: {
      titre: 'Cách trích hình ảnh từ PDF, từng bước một',
      intro:
        'Trích hình ảnh lấy ra các hình ảnh thực sự được nhúng trong PDF, mỗi hình vào một tệp riêng — không phải chính các trang.',
      steps: [
        {
          titre: 'Thả PDF cần phân tích vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để duyệt. VellumPDF rà soát từng trang để tìm các hình ảnh được nhúng.',
        },
        {
          titre: 'Đợi quá trình phân tích hoàn tất',
          texte:
            'Một thanh tiến trình cho biết trang đang được xử lý trong lúc kiểm tra tài liệu, trước khi hiển thị số hình ảnh tìm thấy.',
        },
        {
          titre: 'Xem qua các hình ảnh tìm thấy',
          texte:
            'Mỗi hình ảnh hiện ra kèm kích thước tính theo pixel và một nút tải xuống riêng.',
        },
        {
          titre: 'Tải xuống tất cả hoặc một hình ảnh',
          texte:
            'Một nút tải xuống tất cả hình ảnh cùng lúc trong một tệp ZIP; mỗi hình ảnh cũng có nút tải xuống riêng của mình.',
        },
      ],
      note:
        'Một hình ảnh có cạnh nhỏ hơn 16 pixel sẽ bị bỏ qua: đó gần như luôn là một tì vết dàn trang (một dải màu chuyển kéo giãn, một dấu đầu dòng dạng vector) chứ không phải một hình ảnh thật sự đáng trích. Nếu không tìm thấy hình ảnh nào, nghĩa là tài liệu chỉ chứa văn bản, hoặc các trang của nó tự thân đã là hình ảnh — chẳng hạn một bản scan —, trong trường hợp đó công cụ «PDF sang hình ảnh» mới là lựa chọn phù hợp.',
    },
  },

  'images-vers-pdf': {
    fr: {
      titre: 'Comment convertir des images en PDF, étape par étape',
      intro:
        'Images vers PDF assemble vos photos ou scans en un seul document, dans l’ordre que vous choisissez.',
      steps: [
        {
          titre: 'Déposez vos images',
          texte:
            'Glissez vos fichiers JPEG, PNG ou WEBP dans la zone de dépôt, ou cliquez pour les parcourir. Chacune apparaît dans une liste.',
        },
        {
          titre: 'Ordonnez et complétez la liste',
          texte:
            'Les flèches monter et descendre de chaque ligne changent l’ordre des pages ; la zone de dépôt reste active pour ajouter d’autres images.',
        },
        {
          titre: 'Choisissez la mise en page',
          texte:
            '« Page ajustée à l’image » donne à chaque page les dimensions exactes de la photo ; A4, Letter, A3, A5 ou A6 placent chaque image sur une page standard, avec une « Orientation » et une « Marge » réglables. « Un PDF par image » livre une archive ZIP au lieu d’un seul document. « Personnalisé » applique une largeur et une hauteur en millimètres, telles quelles.',
        },
        {
          titre: 'Cliquez sur « Générer le PDF »',
          texte:
            'Le bouton indique le nombre d’images à assembler. VellumPDF crée une page par image, dans l’ordre de la liste, en un document téléchargeable. Avec « Un PDF par image », il devient « Générer l’archive ZIP ».',
        },
      ],
      note:
        'En A4, Letter, A3, A5 ou A6, une photo n’est jamais pivotée : en orientation « Portrait », une photo en paysage est seulement réduite et centrée ; « Automatique » tourne plutôt la page dans le sens de l’image.',
    },
    de: {
      titre: 'Bilder in ein PDF umwandeln: Schritt für Schritt',
      intro:
        'Bilder in PDF fügt Ihre Fotos oder Scans zu einem einzigen Dokument zusammen, in der von Ihnen gewählten Reihenfolge.',
      steps: [
        {
          titre: 'Legen Sie Ihre Bilder ab',
          texte:
            'Ziehen Sie Ihre JPEG-, PNG- oder WEBP-Dateien in das Ablagefeld, oder klicken Sie, um sie zu durchsuchen. Jedes erscheint in einer Liste.',
        },
        {
          titre: 'Ordnen und ergänzen Sie die Liste',
          texte:
            'Die Pfeile nach oben und unten bei jeder Zeile ändern die Seitenreihenfolge; das Ablagefeld bleibt aktiv, um weitere Bilder hinzuzufügen.',
        },
        {
          titre: 'Wählen Sie das Seitenlayout',
          texte:
            '«Seite an Bild angepasst» gibt jeder Seite genau die Masse des Fotos; A4, Letter, A3, A5 oder A6 setzen jedes Bild auf eine Standardseite, mit einstellbarer «Ausrichtung» und einstellbarem «Rand». «Ein PDF pro Bild» liefert ein ZIP-Archiv statt eines einzigen Dokuments. «Benutzerdefiniert» übernimmt Breite und Höhe in Millimetern unverändert.',
        },
        {
          titre: 'Klicken Sie auf «PDF erstellen»',
          texte:
            'Der Button zeigt die Anzahl der zusammenzufügenden Bilder an. VellumPDF erstellt eine Seite je Bild, in der Reihenfolge der Liste, als herunterladbares Dokument. Mit «Ein PDF pro Bild» wird daraus «ZIP-Archiv erstellen».',
        },
      ],
      note:
        'Bei A4, Letter, A3, A5 oder A6 wird ein Foto nie gedreht: In der Ausrichtung «Hochformat» wird ein Querformat-Foto nur verkleinert und zentriert; «Automatisch» dreht stattdessen die Seite in die Lage des Bildes.',
    },
    it: {
      titre: 'Come convertire immagini in PDF, passo dopo passo',
      intro:
        'Immagini in PDF unisce le Sue foto o scansioni in un unico documento, nell’ordine che sceglie.',
      steps: [
        {
          titre: 'Depositi le Sue immagini',
          texte:
            'Trascini i Suoi file JPEG, PNG o WEBP nell’area di deposito, oppure clicchi per sfogliarli. Ognuna appare in un elenco.',
        },
        {
          titre: 'Ordini e completi l’elenco',
          texte:
            'Le frecce su e giù di ogni riga cambiano l’ordine delle pagine; l’area di deposito resta attiva per aggiungere altre immagini.',
        },
        {
          titre: 'Scelga l’impaginazione',
          texte:
            '«Pagina adattata all’immagine» dà a ogni pagina le dimensioni esatte della foto; A4, Letter, A3, A5 o A6 collocano ogni immagine su una pagina standard, con «Orientamento» e «Margine» regolabili. «Un PDF per immagine» consegna un archivio ZIP invece di un unico documento. «Personalizzato» applica larghezza e altezza in millimetri così come sono.',
        },
        {
          titre: 'Clicchi su «Genera il PDF»',
          texte:
            'Il pulsante indica il numero di immagini da unire. VellumPDF crea una pagina per immagine, nell’ordine dell’elenco, in un documento scaricabile. Con «Un PDF per immagine» diventa «Genera l’archivio ZIP».',
        },
      ],
      note:
        'In A4, Letter, A3, A5 o A6 una foto non viene mai ruotata: con orientamento «Verticale», una foto orizzontale è solo ridotta e centrata; «Automatico» gira invece la pagina nel verso dell’immagine.',
    },
    en: {
      titre: 'How to convert images to a PDF, step by step',
      intro:
        'Images to PDF combines your photos or scans into a single document, in the order you choose.',
      steps: [
        {
          titre: 'Drop in your images',
          texte:
            'Drag your JPEG, PNG, or WEBP files onto the drop area, or click to browse for them. Each one appears in a list.',
        },
        {
          titre: 'Order and complete the list',
          texte:
            'The up and down arrows on each row change the page order; the drop area stays active so you can add more images.',
        },
        {
          titre: 'Choose the page layout',
          texte:
            '“Page fitted to image” gives each page the exact dimensions of the photo; A4, Letter, A3, A5 or A6 put each image on a standard page, with adjustable “Orientation” and “Margin”. “One PDF per image” delivers a ZIP archive instead of a single document. “Custom” applies a width and height in millimetres exactly as typed.',
        },
        {
          titre: 'Click “Generate PDF”',
          texte:
            'The button shows how many images will be combined. VellumPDF creates one page per image, in the list’s order, as a downloadable document. With “One PDF per image”, it becomes “Generate ZIP archive”.',
        },
      ],
      note:
        'With A4, Letter, A3, A5 or A6, a photo is never rotated: in “Portrait” orientation, a landscape photo is only scaled down and centred; “Automatic” turns the page to match the image instead.',
    },
    es: {
      titre: 'Cómo convertir imágenes en PDF, paso a paso',
      intro:
        'Imagen a PDF une sus fotos o escaneos en un solo documento, en el orden que usted elija.',
      steps: [
        {
          titre: 'Suelte sus imágenes',
          texte:
            'Arrastre sus archivos JPEG, PNG o WEBP a la zona de depósito, o haga clic para buscarlos. Cada uno aparece en una lista.',
        },
        {
          titre: 'Ordene y complete la lista',
          texte:
            'Las flechas de subir y bajar de cada fila cambian el orden de las páginas; la zona de depósito sigue activa para añadir más imágenes.',
        },
        {
          titre: 'Elija la maquetación',
          texte:
            '«Página ajustada a la imagen» da a cada página las dimensiones exactas de la foto; A4, Letter, A3, A5 o A6 colocan cada imagen en una página estándar, con «Orientación» y «Margen» ajustables. «Un PDF por imagen» entrega un archivo ZIP en lugar de un único documento. «Personalizado» aplica un ancho y un alto en milímetros tal cual.',
        },
        {
          titre: 'Haga clic en «Generar el PDF»',
          texte:
            'El botón indica el número de imágenes a unir. VellumPDF crea una página por imagen, en el orden de la lista, en un documento descargable. Con «Un PDF por imagen», pasa a ser «Generar el archivo ZIP».',
        },
      ],
      note:
        'En A4, Letter, A3, A5 o A6, una foto nunca se gira: en orientación «Vertical», una foto horizontal solo se reduce y se centra; «Automática» gira en cambio la página en el sentido de la imagen.',
    },
    pt: {
      titre: 'Como converter imagens em PDF, passo a passo',
      intro:
        'Imagem para PDF junta as suas fotos ou digitalizações em um único documento, na ordem que você escolher.',
      steps: [
        {
          titre: 'Solte as suas imagens',
          texte:
            'Arraste os seus arquivos JPEG, PNG ou WEBP para a zona de depósito, ou clique para procurá-los. Cada um aparece em uma lista.',
        },
        {
          titre: 'Ordene e complete a lista',
          texte:
            'As setas para cima e para baixo de cada linha mudam a ordem das páginas; a zona de depósito continua ativa para acrescentar mais imagens.',
        },
        {
          titre: 'Escolha a diagramação',
          texte:
            '«Página ajustada à imagem» dá a cada página as dimensões exatas da foto; A4, Letter, A3, A5 ou A6 colocam cada imagem em uma página padrão, com «Orientação» e «Margem» ajustáveis. «Um PDF por imagem» entrega um arquivo ZIP em vez de um único documento. «Personalizado» aplica uma largura e uma altura em milímetros tal como digitadas.',
        },
        {
          titre: 'Clique em «Gerar o PDF»',
          texte:
            'O botão indica o número de imagens a juntar. O VellumPDF cria uma página por imagem, na ordem da lista, em um documento para baixar. Com «Um PDF por imagem», ele passa a ser «Gerar o arquivo ZIP».',
        },
      ],
      note:
        'Em A4, Letter, A3, A5 ou A6, uma foto nunca é girada: na orientação «Retrato», uma foto em paisagem é apenas reduzida e centralizada; «Automática» gira, em vez disso, a página no sentido da imagem.',
    },
    hi: {
      titre: 'इमेज को PDF में कैसे बदलें, चरण-दर-चरण',
      intro:
        'इमेज से PDF आपकी फ़ोटो या स्कैन को आपके चुने क्रम में एक ही दस्तावेज़ में जोड़ता है।',
      steps: [
        {
          titre: 'अपनी इमेज छोड़ें',
          texte:
            'अपनी JPEG, PNG या WEBP फ़ाइलें छोड़ने वाले क्षेत्र में खींचें, या उन्हें ब्राउज़ करने के लिए क्लिक करें। हर एक सूची में दिखती है।',
        },
        {
          titre: 'सूची का क्रम तय करें और उसे पूरा करें',
          texte:
            'हर पंक्ति के ऊपर और नीचे के तीर पृष्ठों का क्रम बदलते हैं; छोड़ने वाला क्षेत्र और इमेज जोड़ने के लिए सक्रिय रहता है।',
        },
        {
          titre: 'लेआउट चुनें',
          texte:
            '“इमेज के आकार का पृष्ठ” हर पृष्ठ को फ़ोटो के ठीक वही आयाम देता है; A4, Letter, A3, A5 या A6 हर इमेज को एक मानक पृष्ठ पर रखते हैं, “ओरिएंटेशन” और “हाशिया” बदले जा सकने वाले। “हर इमेज की एक PDF” एक अकेले दस्तावेज़ के बजाय एक ZIP आर्काइव देता है। “कस्टम” मिलीमीटर में चौड़ाई और ऊँचाई जस की तस लागू करता है।',
        },
        {
          titre: '“PDF बनाएँ” पर क्लिक करें',
          texte:
            'बटन जोड़ी जाने वाली इमेज की संख्या बताता है। VellumPDF हर इमेज के लिए एक पृष्ठ बनाता है, सूची के क्रम में, एक डाउनलोड होने वाले दस्तावेज़ में। “हर इमेज की एक PDF” के साथ, वह “ZIP आर्काइव बनाएँ” बन जाता है।',
        },
      ],
      note:
        'A4, Letter, A3, A5 या A6 में, फ़ोटो कभी घुमाई नहीं जाती: “पोर्ट्रेट” ओरिएंटेशन में, लैंडस्केप फ़ोटो सिर्फ़ छोटी और बीच में रखी जाती है; “ऑटो” इसके बजाय पृष्ठ को इमेज की दिशा में घुमा देता है।',
    },
    ar: {
      titre: 'كيف تحوّل الصور إلى ملف PDF، خطوة بخطوة',
      intro:
        'تجمع أداة «الصور إلى PDF» صورك أو مسوحاتك الضوئية في مستند واحد، بالترتيب الذي تختاره.',
      steps: [
        {
          titre: 'أفلت صورك',
          texte:
            'اسحب ملفات JPEG أو PNG أو WEBP إلى منطقة الإفلات، أو انقر لاستعراضها. تظهر كل منها في قائمة.',
        },
        {
          titre: 'رتّب القائمة وأكملها',
          texte:
            'يغيّر سهما التحريك لأعلى ولأسفل في كل سطر ترتيب الصفحات؛ وتبقى منطقة الإفلات نشطة لإضافة صور أخرى.',
        },
        {
          titre: 'اختر التنسيق',
          texte:
            'يعطي «صفحة مطابقة للصورة» كل صفحة الأبعاد الدقيقة للصورة؛ وتضع A4 وLetter وA3 وA5 وA6 كل صورة على صفحة قياسية، مع «الاتجاه» و«الهامش» القابلين للضبط. ويسلّم «ملف PDF لكل صورة» أرشيف ZIP بدل مستند واحد. ويطبّق «مخصّص» عرضًا وارتفاعًا بالمليمتر كما هما.',
        },
        {
          titre: 'انقر على «إنشاء ملف PDF»',
          texte:
            'يبيّن الزر عدد الصور المراد جمعها. وينشئ VellumPDF صفحة لكل صورة، بترتيب القائمة، في مستند قابل للتنزيل. ومع «ملف PDF لكل صورة»، يصبح «إنشاء أرشيف ZIP».',
        },
      ],
      note:
        'في A4 وLetter وA3 وA5 وA6، لا تُدوَّر الصورة أبدًا: ففي الاتجاه «عمودي»، تُصغَّر صورة أفقية وتُوسَّط فحسب؛ أما «تلقائي» فيدوّر الصفحة في اتجاه الصورة.',
    },
    th: {
      titre: 'วิธีแปลงรูปภาพเป็น PDF ทีละขั้นตอน',
      intro:
        'รูปภาพเป็น PDF ประกอบรูปถ่ายหรือภาพสแกนของคุณเป็นเอกสารเดียว ตามลำดับที่คุณเลือก',
      steps: [
        {
          titre: 'วางรูปภาพของคุณ',
          texte:
            'ลากไฟล์ JPEG, PNG หรือ WEBP มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก แต่ละไฟล์จะปรากฏในรายการ',
        },
        {
          titre: 'จัดลำดับและเพิ่มรายการ',
          texte:
            'ลูกศรเลื่อนขึ้นและเลื่อนลงของแต่ละแถวเปลี่ยนลำดับหน้า พื้นที่วางไฟล์ยังใช้งานได้เพื่อเพิ่มรูปภาพอื่น',
        },
        {
          titre: 'เลือกการจัดหน้า',
          texte:
            '“ปรับหน้าตามรูปภาพ” ทำให้แต่ละหน้ามีขนาดตรงกับรูปถ่ายทุกประการ A4, Letter, A3, A5 หรือ A6 วางแต่ละรูปภาพบนหน้ามาตรฐาน โดยปรับ “ทิศทาง” และ “ระยะขอบ” ได้ “หนึ่ง PDF ต่อหนึ่งรูปภาพ” ส่งมอบไฟล์ ZIP แทนเอกสารเดียว “กำหนดเอง” ใช้ความกว้างและความสูงเป็นมิลลิเมตรตามที่ระบุ',
        },
        {
          titre: 'คลิก “สร้าง PDF”',
          texte:
            'ปุ่มแสดงจำนวนรูปภาพที่จะประกอบ VellumPDF สร้างหนึ่งหน้าต่อหนึ่งรูปภาพ ตามลำดับในรายการ เป็นเอกสารที่ดาวน์โหลดได้ เมื่อเลือก “หนึ่ง PDF ต่อหนึ่งรูปภาพ” ปุ่มจะกลายเป็น “สร้างไฟล์ ZIP”',
        },
      ],
      note:
        'ใน A4, Letter, A3, A5 หรือ A6 รูปถ่ายจะไม่ถูกหมุน ในทิศทาง “แนวตั้ง” รูปถ่ายแนวนอนจะถูกย่อและวางกึ่งกลางเท่านั้น ส่วน “อัตโนมัติ” จะหมุนหน้าตามทิศทางของรูปภาพแทน',
    },
    ja: {
      titre: '画像をPDFに変換する手順',
      intro:
        '画像をPDFに変換は、写真やスキャンを、選んだ順序で、1つのドキュメントにまとめます。',
      steps: [
        {
          titre: '画像をドロップする',
          texte:
            'JPEG、PNG、WEBPのファイルを、ドロップ領域にドラッグするか、クリックして選びます。それぞれが、一覧に表示されます。',
        },
        {
          titre: '一覧を並べ替えて、補う',
          texte:
            '各行の上下の矢印が、ページの順序を変えます。ドロップ領域は、さらに画像を追加できる状態のままです。',
        },
        {
          titre: 'レイアウトを選ぶ',
          texte:
            '「画像に合わせたページ」は、各ページに、写真と同じ寸法を与えます。A4、Letter、A3、A5、A6は、各画像を標準サイズのページに置き、「向き」と「余白」を調整できます。「画像ごとに1つのPDF」は、1つのドキュメントではなく、ZIPファイルを出力します。「カスタム」は、ミリメートルで入力した幅と高さを、そのまま適用します。',
        },
        {
          titre: '「PDFを作成」をクリックする',
          texte:
            'ボタンには、結合する画像の数が示されます。VellumPDFは、一覧の順序で、画像1枚につき1ページを作り、ダウンロードできる1つのドキュメントにします。「画像ごとに1つのPDF」にすると、ボタンは「ZIPファイルを作成」になります。',
        },
      ],
      note:
        'A4、Letter、A3、A5、A6では、写真が回転されることはありません。「縦」の向きでは、横長の写真は、縮小されて中央に置かれるだけです。「自動」では、代わりに、画像の向きに合わせて、ページが回転します。',
    },
    uk: {
      titre: 'Як конвертувати зображення у PDF, крок за кроком',
      intro:
        'Зображення у PDF збирає Ваші фото чи скани в один документ у порядку, який Ви обираєте.',
      steps: [
        {
          titre: 'Перетягніть Ваші зображення',
          texte:
            'Перетягніть Ваші файли JPEG, PNG чи WEBP у зону перетягування або натисніть, щоб вибрати їх. Кожне зʼявляється в списку.',
        },
        {
          titre: 'Упорядкуйте й доповніть список',
          texte:
            'Стрілки вгору й вниз у кожному рядку змінюють порядок сторінок; зона перетягування залишається активною, щоб додати інші зображення.',
        },
        {
          titre: 'Оберіть верстку',
          texte:
            '«Сторінка за розміром зображення» надає кожній сторінці точні розміри фото; A4, Letter, A3, A5 чи A6 розміщують кожне зображення на стандартній сторінці, із налаштовуваними «Орієнтацією» й «Полем». «Один PDF на зображення» дає архів ZIP замість одного документа. «Довільний» застосовує ширину й висоту в міліметрах як є.',
        },
        {
          titre: 'Натисніть «Створити PDF»',
          texte:
            'Кнопка вказує кількість зображень для обʼєднання. VellumPDF створює одну сторінку на зображення, у порядку списку, в одному документі для завантаження. З «Один PDF на зображення» вона стає «Створити архів ZIP».',
        },
      ],
      note:
        'В A4, Letter, A3, A5 чи A6 фото ніколи не повертається: в орієнтації «Книжкова» альбомне фото лише зменшується й центрується; «Автоматична» натомість повертає сторінку в напрямі зображення.',
    },
    ko: {
      titre: '이미지를 PDF로 변환하는 방법, 단계별 안내',
      intro:
        '이미지를 PDF로는 사진이나 스캔본을 선택한 순서대로 문서 하나로 합칩니다.',
      steps: [
        {
          titre: '이미지를 놓으세요',
          texte:
            'JPEG, PNG 또는 WEBP 파일을 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요. 각 파일이 목록에 나타납니다.',
        },
        {
          titre: '목록의 순서를 정하고 보충하세요',
          texte:
            '각 줄의 위/아래 화살표가 페이지 순서를 바꿉니다. 파일을 놓는 영역은 이미지를 더 추가할 수 있도록 계속 활성화되어 있습니다.',
        },
        {
          titre: '레이아웃을 선택하세요',
          texte:
            '「이미지에 맞춘 페이지」는 각 페이지에 사진의 정확한 크기를 부여합니다. A4, Letter, A3, A5, A6는 각 이미지를 표준 페이지에 놓으며 「방향」과 「여백」을 조정할 수 있습니다. 「이미지마다 PDF 하나」는 문서 하나 대신 ZIP 파일을 제공합니다. 「사용자 지정」은 입력한 가로와 세로(밀리미터)를 그대로 적용합니다.',
        },
        {
          titre: '「PDF 만들기」를 클릭하세요',
          texte:
            '버튼에 합칠 이미지 수가 표시됩니다. VellumPDF는 목록의 순서대로 이미지마다 한 페이지씩, 내려받을 문서 하나를 만듭니다. 「이미지마다 PDF 하나」를 선택하면 「ZIP 파일 만들기」로 바뀝니다.',
        },
      ],
      note:
        'A4, Letter, A3, A5, A6에서 사진은 절대 회전되지 않습니다. 「세로」 방향에서 가로 사진은 축소되어 가운데에 놓일 뿐이며, 「자동」은 대신 이미지의 방향에 맞게 페이지를 돌립니다.',
    },
    ru: {
      titre: 'Как преобразовать изображения в PDF, шаг за шагом',
      intro:
        '«Изображения в PDF» собирает ваши фотографии или сканы в один документ в выбранном вами порядке.',
      steps: [
        {
          titre: 'Перетащите ваши изображения',
          texte:
            'Перетащите файлы JPEG, PNG или WEBP в область загрузки или нажмите, чтобы выбрать их. Каждое появляется в списке.',
        },
        {
          titre: 'Упорядочьте и дополните список',
          texte:
            'Стрелки вверх и вниз в каждой строке меняют порядок страниц; область загрузки остаётся активной, чтобы добавлять другие изображения.',
        },
        {
          titre: 'Выберите вёрстку',
          texte:
            '«Страница по размеру изображения» задаёт каждой странице точные размеры фотографии; A4, Letter, A3, A5 или A6 размещают каждое изображение на стандартной странице с настраиваемыми «Ориентацией» и «Полем». «Один PDF на изображение» выдаёт ZIP-архив вместо одного документа. «Свой» применяет ширину и высоту в миллиметрах как есть.',
        },
        {
          titre: 'Нажмите «Создать PDF»',
          texte:
            'Кнопка показывает число изображений для сборки. VellumPDF создаёт по странице на изображение в порядке списка в виде одного документа, который можно скачать. При «Один PDF на изображение» она превращается в «Создать ZIP-архив».',
        },
      ],
      note:
        'В A4, Letter, A3, A5 или A6 фотография никогда не поворачивается: при «Книжной» ориентации альбомная фотография только уменьшается и центрируется; «Автоматически» вместо этого поворачивает страницу в направлении изображения.',
    },
    zh: {
      titre: '如何把图片转换为 PDF，一步一步来',
      intro:
        '图片转 PDF 会把您的照片或扫描件，按您选择的顺序，合并成一个文档。',
      steps: [
        {
          titre: '放入您的图片',
          texte:
            '把您的 JPEG、PNG 或 WEBP 文件拖入放置区，或点击浏览。每一张都会出现在列表中。',
        },
        {
          titre: '调整顺序并补充列表',
          texte:
            '每一行的上移和下移箭头，可以改变页面的顺序；放置区始终有效，可以添加更多图片。',
        },
        {
          titre: '选择版式',
          texte:
            '“页面贴合图片”会让每一页的尺寸与照片完全一致；A4、Letter、A3、A5 或 A6 会把每张图片放在标准页面上，“方向”和“页边距”可调。“每张图片生成一个 PDF”会交付一个 ZIP 压缩包，而不是单个文档。“自定义”则原样采用以毫米为单位的宽度和高度。',
        },
        {
          titre: '点击“生成 PDF”',
          texte:
            '按钮会显示要合并的图片数量。VellumPDF 会按列表的顺序，为每张图片创建一页，生成一个可以下载的文档。选择“每张图片生成一个 PDF”时，按钮会变成“生成 ZIP 压缩包”。',
        },
      ],
      note:
        '在 A4、Letter、A3、A5 或 A6 下，照片绝不会被旋转：在“纵向”方向下，横向的照片只会被缩小并居中；而“自动”则会让页面跟随图片的方向旋转。',
    },
    pl: {
      titre: 'Jak przekonwertować obrazy na PDF, krok po kroku',
      intro:
        'Obrazy na PDF łączy Twoje zdjęcia lub skany w jeden dokument, w wybranej przez Ciebie kolejności.',
      steps: [
        {
          titre: 'Upuść swoje obrazy',
          texte:
            'Przeciągnij swoje pliki JPEG, PNG lub WEBP do strefy upuszczania albo kliknij, aby je wyszukać. Każdy pojawia się na liście.',
        },
        {
          titre: 'Uporządkuj i uzupełnij listę',
          texte:
            'Strzałki w górę i w dół każdego wiersza zmieniają kolejność stron; strefa upuszczania pozostaje aktywna, aby dodać kolejne obrazy.',
        },
        {
          titre: 'Wybierz układ',
          texte:
            '„Strona dopasowana do obrazu” nadaje każdej stronie dokładne wymiary zdjęcia; A4, Letter, A3, A5 lub A6 umieszczają każdy obraz na standardowej stronie, z regulowaną „Orientacją” i „Marginesem”. „Jeden plik PDF na obraz” dostarcza plik ZIP zamiast jednego dokumentu. „Niestandardowy” stosuje szerokość i wysokość w milimetrach dokładnie tak, jak wpisane.',
        },
        {
          titre: 'Kliknij „Utwórz plik PDF”',
          texte:
            'Przycisk wskazuje liczbę obrazów do połączenia. VellumPDF tworzy jedną stronę na obraz, w kolejności listy, w dokumencie do pobrania. Przy „Jeden plik PDF na obraz” zmienia się na „Utwórz plik ZIP”.',
        },
      ],
      note:
        'W A4, Letter, A3, A5 lub A6 zdjęcie nigdy nie jest obracane: przy orientacji „Pionowa” zdjęcie poziome jest po prostu zmniejszane i wyśrodkowywane; „Automatyczna” zamiast tego obraca stronę zgodnie z kierunkiem obrazu.',
    },
    tr: {
      titre: 'Görseller PDF’e nasıl dönüştürülür, adım adım',
      intro:
        'Görsellerden PDF’e, fotoğraflarınızı veya taramalarınızı seçtiğiniz sırayla tek bir belgede birleştirir.',
      steps: [
        {
          titre: 'Görsellerinizi bırakın',
          texte:
            'JPEG, PNG veya WEBP dosyalarınızı bırakma alanına sürükleyin veya göz atmak için tıklayın. Her biri bir listede görünür.',
        },
        {
          titre: 'Listeyi sıralayın ve tamamlayın',
          texte:
            'Her satırın yukarı ve aşağı okları sayfa sırasını değiştirir; bırakma alanı, başka görseller eklemek için etkin kalır.',
        },
        {
          titre: 'Sayfa düzenini seçin',
          texte:
            '«Görsele uydurulmuş sayfa», her sayfaya fotoğrafın tam boyutlarını verir; A4, Letter, A3, A5 veya A6 her görseli, ayarlanabilir bir «Yönlendirme» ve «Kenar boşluğu» ile standart bir sayfaya yerleştirir. «Görsel başına bir PDF», tek bir belge yerine bir ZIP arşivi teslim eder. «Özel», milimetre cinsinden bir genişlik ve yüksekliği olduğu gibi uygular.',
        },
        {
          titre: '«PDF Oluştur» düğmesine tıklayın',
          texte:
            'Düğme, birleştirilecek görsel sayısını gösterir. VellumPDF, listedeki sırayla, görsel başına bir sayfa oluşturarak indirilebilir bir belge üretir. «Görsel başına bir PDF» seçiliyken düğme «ZIP Arşivi Oluştur» adını alır.',
        },
      ],
      note:
        'A4, Letter, A3, A5 veya A6’da bir fotoğraf hiçbir zaman döndürülmez: «Dikey» yönlendirmede, yatay bir fotoğraf yalnızca küçültülür ve ortalanır; «Otomatik» ise sayfayı bunun yerine görselin yönünde döndürür.',
    },
    id: {
      titre: 'Cara mengonversi gambar menjadi PDF, langkah demi langkah',
      intro:
        'Gambar ke PDF menggabungkan foto atau hasil pindai Anda menjadi satu dokumen, sesuai urutan yang Anda pilih.',
      steps: [
        {
          titre: 'Unggah gambar Anda',
          texte:
            'Seret berkas JPEG, PNG, atau WEBP Anda ke area unggah, atau klik untuk menelusurinya. Setiap berkas muncul dalam daftar.',
        },
        {
          titre: 'Susun dan lengkapi daftar',
          texte:
            'Panah naik dan turun pada setiap baris mengubah urutan halaman; area unggah tetap aktif untuk menambahkan gambar lain.',
        },
        {
          titre: 'Pilih tata letak',
          texte:
            '«Halaman menyesuaikan gambar» memberikan setiap halaman dimensi persis foto tersebut; A4, Letter, A3, A5, atau A6 menempatkan setiap gambar pada halaman standar, dengan «Orientasi» dan «Margin» yang dapat diatur. «Satu PDF per gambar» menghasilkan satu arsip ZIP alih-alih satu dokumen tunggal. «Kustom» menerapkan lebar dan tinggi dalam milimeter, apa adanya.',
        },
        {
          titre: 'Klik «Buat PDF»',
          texte:
            'Tombol menunjukkan jumlah gambar yang akan digabungkan. VellumPDF membuat satu halaman per gambar, sesuai urutan daftar, menjadi satu dokumen yang dapat diunduh. Dengan «Satu PDF per gambar», tombolnya menjadi «Buat arsip ZIP».',
        },
      ],
      note:
        'Pada A4, Letter, A3, A5, atau A6, foto tidak pernah diputar: pada orientasi «Potret», foto berorientasi lanskap hanya diperkecil dan ditengahkan; «Otomatis» justru memutar halaman mengikuti arah gambar.',
    },
    nl: {
      titre: 'Hoe u afbeeldingen omzet in PDF, stap voor stap',
      intro:
        'Afbeelding naar PDF voegt uw foto’s of scans samen tot één document, in de volgorde die u kiest.',
      steps: [
        {
          titre: 'Sleep uw afbeeldingen hierheen',
          texte:
            'Sleep uw JPEG-, PNG- of WEBP-bestanden naar het invoervak, of klik om ze te doorzoeken. Elk bestand verschijnt in een lijst.',
        },
        {
          titre: 'Orden en vul de lijst aan',
          texte:
            'De pijlen omhoog en omlaag van elke regel wijzigen de paginavolgorde; het invoervak blijft actief om meer afbeeldingen toe te voegen.',
        },
        {
          titre: 'Kies de opmaak',
          texte:
            '«Pagina aangepast aan de afbeelding» geeft elke pagina exact de afmetingen van de foto; A4, Letter, A3, A5 of A6 plaatsen elke afbeelding op een standaardpagina, met aanpasbare «Oriëntatie» en «Marge». «Eén PDF per afbeelding» levert een ZIP-bestand in plaats van één document. «Aangepast» past een breedte en hoogte toe in millimeter, precies zoals ingevoerd.',
        },
        {
          titre: 'Klik op «PDF genereren»',
          texte:
            'De knop toont het aantal samen te voegen afbeeldingen. VellumPDF maakt één pagina per afbeelding, in de volgorde van de lijst, in een document om te downloaden. Bij «Eén PDF per afbeelding» wordt dit «ZIP-bestand genereren».',
        },
      ],
      note:
        'Bij A4, Letter, A3, A5 of A6 wordt een foto nooit gedraaid: in de oriëntatie «Staand» wordt een liggende foto alleen verkleind en gecentreerd; «Automatisch» draait in plaats daarvan de pagina in de richting van de afbeelding.',
    },
    vi: {
      titre: 'Cách chuyển hình ảnh thành PDF, từng bước một',
      intro:
        'Hình ảnh sang PDF ghép các ảnh chụp hoặc bản scan của bạn thành một tài liệu duy nhất, theo thứ tự bạn chọn.',
      steps: [
        {
          titre: 'Thả các hình ảnh của bạn vào',
          texte:
            'Kéo các tệp JPEG, PNG hoặc WEBP của bạn vào khu vực thả, hoặc nhấp để duyệt. Mỗi tệp hiện trong một danh sách.',
        },
        {
          titre: 'Sắp xếp và bổ sung danh sách',
          texte:
            'Các mũi tên lên xuống của mỗi dòng thay đổi thứ tự trang; khu vực thả vẫn hoạt động để thêm hình ảnh khác.',
        },
        {
          titre: 'Chọn cách dàn trang',
          texte:
            '«Trang vừa khít ảnh» cho mỗi trang đúng kích thước của bức ảnh; A4, Letter, A3, A5 hoặc A6 đặt mỗi hình ảnh lên một trang chuẩn, với «Hướng trang» và «Lề» có thể chỉnh. «Mỗi ảnh một PDF» giao một tệp ZIP thay vì một tài liệu duy nhất. «Tùy chỉnh» áp dụng chiều rộng và chiều cao theo milimét, đúng như đã nhập.',
        },
        {
          titre: 'Nhấp «Tạo PDF»',
          texte:
            'Nút cho biết số hình ảnh sẽ được ghép. VellumPDF tạo một trang cho mỗi hình ảnh, theo thứ tự trong danh sách, thành một tài liệu có thể tải xuống. Với «Mỗi ảnh một PDF», nút trở thành «Tạo tệp ZIP».',
        },
      ],
      note:
        'Với A4, Letter, A3, A5 hoặc A6, một bức ảnh không bao giờ bị xoay: ở hướng «Dọc», một ảnh ngang chỉ được thu nhỏ và căn giữa; «Tự động» sẽ xoay trang theo hướng của ảnh thay vì làm vậy.',
    },
  },

  ocr: {
    fr: {
      titre: 'Comment reconnaître le texte d’un PDF scanné, étape par étape',
      intro:
        'L’OCR transforme un scan en texte exploitable, en chargeant un moteur de reconnaissance directement dans votre navigateur : le document ne part jamais en ligne.',
      steps: [
        {
          titre: 'Déposez un PDF scanné ou une photo',
          texte:
            'Glissez un PDF ou une image JPG/PNG dans la zone de dépôt, ou cliquez pour la parcourir.',
        },
        {
          titre: 'Choisissez la langue du document',
          texte:
            'Choisissez-la dans « Langue du document » : les langues du site en tête, puis plus de cent autres, dont le modèle est téléchargé au premier usage. La reconnaissance est nettement moins fiable si la langue choisie ne correspond pas au texte réel ; « Deuxième langue » sert aux documents bilingues.',
        },
        {
          titre: 'Limitez la plage de pages, si le fichier est un PDF',
          texte:
            'Le champ accepte une plage comme « 1-3, 5, 8-10 » ; laissé vide, toutes les pages sont analysées.',
        },
        {
          titre: 'Cliquez sur « Lancer la reconnaissance »',
          texte:
            'Le moteur de reconnaissance (environ 4 Mo) se télécharge une seule fois depuis nos serveurs, avec le modèle de la langue ; pour une langue non incluse, le poids du modèle est annoncé avant le lancement. L’analyse elle-même se déroule ensuite entièrement sur votre appareil.',
        },
        {
          titre: 'Lisez le résultat et son niveau de confiance',
          texte:
            'Le texte reconnu s’affiche avec le nombre de mots et une confiance moyenne ; une confiance basse signale un scan probablement incliné ou de mauvaise qualité.',
        },
        {
          titre: 'Téléchargez le texte ou le PDF cherchable',
          texte:
            'Le fichier .txt contient le texte brut ; le PDF cherchable garde la mise en page d’origine avec une couche de texte invisible par-dessus, qui rend le document sélectionnable et cherchable par mots-clés.',
        },
      ],
      note:
        'Dans le PDF cherchable, une page scannée garde son image d’origine et reçoit une couche de texte invisible valable pour toutes les écritures, grec, cyrillique, arabe ou chinois compris ; une page qui contenait déjà du texte est recomposée en image pour ne pas porter deux couches.',
    },
    de: {
      titre: 'PDF-Text erkennen (OCR): Schritt für Schritt',
      intro:
        'OCR verwandelt einen Scan in nutzbaren Text, indem eine Erkennungs-Engine direkt in Ihrem Browser geladen wird: Das Dokument wird nie online übertragen.',
      steps: [
        {
          titre: 'Legen Sie ein gescanntes PDF oder ein Foto ab',
          texte:
            'Ziehen Sie ein PDF oder ein JPG/PNG-Bild in das Ablagefeld, oder klicken Sie, um es zu durchsuchen.',
        },
        {
          titre: 'Wählen Sie die Sprache des Dokuments',
          texte:
            'Wählen Sie sie unter «Sprache des Dokuments»: zuerst die Sprachen der Website, dann über hundert weitere, deren Modell bei der ersten Nutzung heruntergeladen wird. Die Erkennung ist deutlich weniger zuverlässig, wenn die gewählte Sprache nicht zum Text passt; «Zweite Sprache» dient zweisprachigen Dokumenten.',
        },
        {
          titre: 'Grenzen Sie bei einem PDF den Seitenbereich ein',
          texte:
            'Das Feld akzeptiert einen Bereich wie «1-3, 5, 8-10»; leer gelassen, werden alle Seiten analysiert.',
        },
        {
          titre: 'Klicken Sie auf «Erkennung starten»',
          texte:
            'Die Erkennungssoftware (rund 4 MB) wird einmal von unseren Servern geladen, zusammen mit dem Sprachmodell; bei einer nicht enthaltenen Sprache wird das Gewicht des Modells vor dem Start angezeigt. Die Analyse selbst läuft danach vollständig auf Ihrem Gerät.',
        },
        {
          titre: 'Lesen Sie das Ergebnis und seine Vertrauenswürdigkeit',
          texte:
            'Der erkannte Text erscheint mit der Wortzahl und einer durchschnittlichen Erkennungssicherheit; ein niedriger Wert deutet auf einen vermutlich schiefen oder schlechten Scan hin.',
        },
        {
          titre: 'Laden Sie den Text oder das durchsuchbare PDF herunter',
          texte:
            'Die .txt-Datei enthält den reinen Text; das durchsuchbare PDF behält das ursprüngliche Layout mit einer unsichtbaren Textebene darüber, die das Dokument auswählbar und nach Stichwörtern durchsuchbar macht.',
        },
      ],
      note:
        'Im durchsuchbaren PDF behält eine gescannte Seite ihr Originalbild und erhält eine unsichtbare Textebene, die für alle Schriften gilt, auch Griechisch, Kyrillisch, Arabisch oder Chinesisch; eine Seite, die bereits Text enthielt, wird als Bild neu aufgebaut, damit sie keine zwei Ebenen trägt.',
    },
    it: {
      titre: 'Come riconoscere il testo di un PDF scansionato (OCR), passo dopo passo',
      intro:
        'L’OCR trasforma una scansione in testo utilizzabile, caricando un motore di riconoscimento direttamente nel Suo browser: il documento non viene mai inviato online.',
      steps: [
        {
          titre: 'Depositi un PDF scansionato o una foto',
          texte:
            'Trascini un PDF o un’immagine JPG/PNG nell’area di deposito, oppure clicchi per sfogliarla.',
        },
        {
          titre: 'Scelga la lingua del documento',
          texte:
            'La scelga in «Lingua del documento»: prima le lingue del sito, poi più di cento altre, il cui modello viene scaricato al primo utilizzo. Il riconoscimento è molto meno affidabile se la lingua scelta non corrisponde al testo reale; «Seconda lingua» serve ai documenti bilingui.',
        },
        {
          titre: 'Limiti l’intervallo di pagine, se il file è un PDF',
          texte:
            'Il campo accetta un intervallo come «1-3, 5, 8-10»; lasciato vuoto, vengono analizzate tutte le pagine.',
        },
        {
          titre: 'Clicchi su «Avvia il riconoscimento»',
          texte:
            'Il motore di riconoscimento (circa 4 MB) si scarica una sola volta dai nostri server, insieme al modello della lingua; per una lingua non inclusa, il peso del modello è indicato prima dell’avvio. L’analisi vera e propria si svolge poi interamente sul Suo dispositivo.',
        },
        {
          titre: 'Legga il risultato e la sua affidabilità',
          texte:
            'Il testo riconosciuto appare con il numero di parole e un’affidabilità media; un valore basso segnala una scansione probabilmente storta o di scarsa qualità.',
        },
        {
          titre: 'Scarichi il testo o il PDF ricercabile',
          texte:
            'Il file .txt contiene il testo puro; il PDF ricercabile mantiene l’impaginazione originale con uno strato di testo invisibile sopra, che rende il documento selezionabile e ricercabile per parole chiave.',
        },
      ],
      note:
        'Nel PDF ricercabile, una pagina scansionata conserva la sua immagine d’origine e riceve un livello di testo invisibile valido per tutte le scritture, greco, cirillico, arabo o cinese compresi; una pagina che conteneva già del testo viene ricomposta come immagine, per non avere due livelli.',
    },
    en: {
      titre: 'How to recognize text in a scanned PDF (OCR), step by step',
      intro:
        'OCR turns a scan into usable text by loading a recognition engine directly in your browser: the document is never sent online.',
      steps: [
        {
          titre: 'Drop in a scanned PDF or a photo',
          texte:
            'Drag a PDF or a JPG/PNG image onto the drop area, or click to browse for it.',
        },
        {
          titre: 'Choose the document’s language',
          texte:
            'Pick it under “Document language”: the site’s languages first, then more than a hundred others, whose model is downloaded on first use. Recognition is far less reliable if the chosen language does not match the actual text; “Second language” is for bilingual documents.',
        },
        {
          titre: 'Narrow the page range, for a PDF',
          texte:
            'The field accepts a range like “1-3, 5, 8-10”; left blank, every page is analyzed.',
        },
        {
          titre: 'Click “Start recognition”',
          texte:
            'The recognition engine (about 4 MB) downloads once from our servers, along with the language model; for a language that is not included, the model’s size is shown before you start. The analysis itself then runs entirely on your device.',
        },
        {
          titre: 'Read the result and its confidence level',
          texte:
            'The recognized text appears with a word count and an average confidence score; a low score points to a scan that is probably skewed or poor quality.',
        },
        {
          titre: 'Download the text or the searchable PDF',
          texte:
            'The .txt file holds the plain text; the searchable PDF keeps the original layout with an invisible text layer on top, which makes the document selectable and searchable by keyword.',
        },
      ],
      note:
        'In the searchable PDF, a scanned page keeps its original image and gets an invisible text layer that works for every script, Greek, Cyrillic, Arabic or Chinese included; a page that already held text is rebuilt as an image so that it does not carry two layers.',
    },
    es: {
      titre: 'Cómo reconocer el texto de un PDF escaneado (OCR), paso a paso',
      intro:
        'El OCR convierte un escaneo en texto utilizable, cargando un motor de reconocimiento directamente en su navegador: el documento nunca se envía en línea.',
      steps: [
        {
          titre: 'Suelte un PDF escaneado o una foto',
          texte:
            'Arrastre un PDF o una imagen JPG/PNG a la zona de depósito, o haga clic para buscarla.',
        },
        {
          titre: 'Elija el idioma del documento',
          texte:
            'Elíjalo en «Idioma del documento»: primero los idiomas del sitio, luego más de cien otros, cuyo modelo se descarga en el primer uso. El reconocimiento es mucho menos fiable si el idioma elegido no corresponde al texto real; «Segundo idioma» sirve para documentos bilingües.',
        },
        {
          titre: 'Limite el intervalo de páginas, si el archivo es un PDF',
          texte:
            'El campo acepta un intervalo como «1-3, 5, 8-10»; dejado en blanco, se analizan todas las páginas.',
        },
        {
          titre: 'Haga clic en «Iniciar el reconocimiento»',
          texte:
            'El motor de reconocimiento (unos 4 MB) se descarga una sola vez desde nuestros servidores, junto con el modelo del idioma; para un idioma no incluido, el peso del modelo se indica antes de empezar. El análisis se realiza después íntegramente en su dispositivo.',
        },
        {
          titre: 'Lea el resultado y su nivel de confianza',
          texte:
            'El texto reconocido se muestra con el número de palabras y una confianza media; una confianza baja indica un escaneo probablemente torcido o de mala calidad.',
        },
        {
          titre: 'Descargue el texto o el PDF con texto buscable',
          texte:
            'El archivo .txt contiene el texto puro; el PDF con texto buscable conserva la maquetación original con una capa de texto invisible encima, que hace el documento seleccionable y buscable por palabras clave.',
        },
      ],
      note:
        'En el PDF buscable, una página escaneada conserva su imagen original y recibe una capa de texto invisible válida para todas las escrituras, griego, cirílico, árabe o chino incluidos; una página que ya contenía texto se recompone como imagen para no llevar dos capas.',
    },
    pt: {
      titre: 'Como reconhecer o texto de um PDF digitalizado (OCR), passo a passo',
      intro:
        'O OCR transforma uma digitalização em texto utilizável, carregando um motor de reconhecimento diretamente no seu navegador: o documento nunca é enviado on-line.',
      steps: [
        {
          titre: 'Solte um PDF digitalizado ou uma foto',
          texte:
            'Arraste um PDF ou uma imagem JPG/PNG para a zona de depósito, ou clique para procurá-la.',
        },
        {
          titre: 'Escolha o idioma do documento',
          texte:
            'Escolha-o em «Idioma do documento»: primeiro os idiomas do site, depois mais de cem outros, cujo modelo é baixado no primeiro uso. O reconhecimento fica bem menos confiável se o idioma escolhido não corresponder ao texto real; «Segunda língua» serve para documentos bilíngues.',
        },
        {
          titre: 'Limite o intervalo de páginas, se o arquivo for um PDF',
          texte:
            'O campo aceita um intervalo como «1-3, 5, 8-10»; em branco, todas as páginas são analisadas.',
        },
        {
          titre: 'Clique em «Iniciar o reconhecimento»',
          texte:
            'O motor de reconhecimento (cerca de 4 MB) é baixado uma única vez dos nossos servidores, junto com o modelo do idioma; para um idioma não incluído, o peso do modelo é informado antes de começar. A análise em si acontece depois inteiramente no seu dispositivo.',
        },
        {
          titre: 'Leia o resultado e o nível de confiança',
          texte:
            'O texto reconhecido é exibido com o número de palavras e uma confiança média; uma confiança baixa indica uma digitalização provavelmente torta ou de má qualidade.',
        },
        {
          titre: 'Baixe o texto ou o PDF com texto pesquisável',
          texte:
            'O arquivo .txt contém o texto puro; o PDF com texto pesquisável mantém a diagramação original com uma camada de texto invisível por cima, que torna o documento selecionável e pesquisável por palavras-chave.',
        },
      ],
      note:
        'No PDF pesquisável, uma página digitalizada mantém a imagem original e recebe uma camada de texto invisível válida para todas as escritas, grego, cirílico, árabe ou chinês incluídos; uma página que já tinha texto é recomposta como imagem para não ficar com duas camadas.',
    },
    hi: {
      titre: 'स्कैन की हुई PDF का टेक्स्ट कैसे पहचानें, चरण-दर-चरण',
      intro:
        'OCR किसी स्कैन को इस्तेमाल योग्य टेक्स्ट में बदलता है, एक पहचान इंजन को सीधे आपके ब्राउज़र में लोड करके: दस्तावेज़ कभी ऑनलाइन नहीं जाता।',
      steps: [
        {
          titre: 'स्कैन की हुई PDF या फ़ोटो छोड़ें',
          texte:
            'कोई PDF या JPG/PNG इमेज छोड़ने वाले क्षेत्र में खींचें, या उसे ब्राउज़ करने के लिए क्लिक करें।',
        },
        {
          titre: 'दस्तावेज़ की भाषा चुनें',
          texte:
            'उसे “दस्तावेज़ की भाषा” में चुनें: साइट की भाषाएँ सबसे ऊपर, फिर सौ से ज़्यादा और, जिनका मॉडल पहली बार इस्तेमाल पर डाउनलोड होता है। अगर चुनी हुई भाषा असली टेक्स्ट से मेल न खाए तो पहचान काफ़ी कम भरोसेमंद होती है; “दूसरी भाषा” द्विभाषी दस्तावेज़ों के लिए है।',
        },
        {
          titre: 'अगर फ़ाइल PDF है तो पृष्ठ-सीमा तय करें',
          texte:
            'फ़ील्ड “1-3, 5, 8-10” जैसी सीमा स्वीकार करता है; खाली छोड़ने पर सभी पृष्ठों का विश्लेषण होता है।',
        },
        {
          titre: '“पहचान शुरू करें” पर क्लिक करें',
          texte:
            'पहचान इंजन (लगभग 4 MB) भाषा के मॉडल के साथ हमारे सर्वरों से एक ही बार डाउनलोड होता है; जो भाषा शामिल नहीं है उसके लिए, शुरू करने से पहले मॉडल का आकार बताया जाता है। विश्लेषण खुद उसके बाद पूरी तरह आपके डिवाइस पर होता है।',
        },
        {
          titre: 'नतीजा और उसका भरोसे का स्तर पढ़ें',
          texte:
            'पहचाना गया टेक्स्ट शब्दों की संख्या और औसत भरोसे के साथ दिखता है; कम भरोसा संकेत देता है कि स्कैन शायद तिरछा या खराब गुणवत्ता का है।',
        },
        {
          titre: 'टेक्स्ट या खोजने योग्य PDF डाउनलोड करें',
          texte:
            '.txt फ़ाइल में सादा टेक्स्ट होता है; खोजने योग्य PDF मूल लेआउट बनाए रखती है और उसके ऊपर एक अदृश्य टेक्स्ट परत रखती है, जो दस्तावेज़ को चुनने योग्य और कीवर्ड से खोजने योग्य बनाती है।',
        },
      ],
      note:
        'खोजने योग्य PDF में, स्कैन किया हुआ पृष्ठ अपनी मूल इमेज रखता है और सभी लिपियों के लिए मान्य एक अदृश्य टेक्स्ट परत पाता है, ग्रीक, सिरिलिक, अरबी या चीनी समेत; जिस पृष्ठ में पहले से टेक्स्ट था, उसे इमेज के रूप में दोबारा बनाया जाता है ताकि उस पर दो परतें न हों।',
    },
    ar: {
      titre: 'كيف تتعرّف على نص ملف PDF ممسوح ضوئيًا، خطوة بخطوة',
      intro:
        'يحوّل OCR مسحًا ضوئيًا إلى نص قابل للاستغلال، بتحميل محرك تعرّف مباشرة داخل متصفحك: فلا يغادر المستند جهازك إلى الإنترنت أبدًا.',
      steps: [
        {
          titre: 'أفلت ملف PDF ممسوحًا ضوئيًا أو صورة',
          texte:
            'اسحب ملف PDF أو صورة JPG/PNG إلى منطقة الإفلات، أو انقر لاستعراضها.',
        },
        {
          titre: 'اختر لغة المستند',
          texte:
            'اخترها من «لغة المستند»: لغات الموقع في المقدمة، ثم أكثر من مئة لغة أخرى يُنزَّل نموذجها عند أول استخدام. ويقل التعرّف موثوقية بوضوح إذا لم تطابق اللغة المختارة النص الفعلي؛ ويُستخدم «اللغة الثانية» للمستندات ثنائية اللغة.',
        },
        {
          titre: 'حدّد نطاق الصفحات، إذا كان الملف PDF',
          texte:
            'يقبل الحقل نطاقًا مثل «1-3, 5, 8-10»؛ وإذا تُرك فارغًا حُلِّلت كل الصفحات.',
        },
        {
          titre: 'انقر على «بدء التعرّف»',
          texte:
            'يُنزَّل محرك التعرّف (نحو 4 م.ب) مرة واحدة فقط من خوادمنا، مع نموذج اللغة؛ وفي لغة غير مضمّنة، يُعلَن حجم النموذج قبل البدء. ثم يجري التحليل نفسه بالكامل على جهازك.',
        },
        {
          titre: 'اقرأ النتيجة ومستوى الثقة فيها',
          texte:
            'يظهر النص المتعرَّف عليه مع عدد الكلمات ومتوسط الثقة؛ وتدل ثقة منخفضة على مسح ضوئي مائل غالبًا أو رديء الجودة.',
        },
        {
          titre: 'نزّل النص أو ملف PDF القابل للبحث',
          texte:
            'يحتوي ملف .txt على النص الخام؛ أما ملف PDF القابل للبحث فيحتفظ بالتنسيق الأصلي مع طبقة نص غير مرئية فوقه، تجعل المستند قابلًا للتحديد والبحث بالكلمات المفتاحية.',
        },
      ],
      note:
        'في ملف PDF القابل للبحث، تحتفظ الصفحة الممسوحة ضوئيًا بصورتها الأصلية وتتلقى طبقة نص غير مرئية صالحة لكل الكتابات، بما فيها اليونانية والسيريلية والعربية والصينية؛ أما الصفحة التي كانت تحتوي على نص أصلًا فتُعاد تركيبها كصورة حتى لا تحمل طبقتين.',
    },
    th: {
      titre: 'วิธีรู้จำข้อความจาก PDF ที่สแกนทีละขั้นตอน',
      intro:
        'OCR เปลี่ยนภาพสแกนเป็นข้อความที่ใช้งานได้ โดยโหลดเครื่องมือรู้จำข้อความในเบราว์เซอร์ของคุณโดยตรง เอกสารไม่เคยถูกส่งออนไลน์',
      steps: [
        {
          titre: 'วาง PDF ที่สแกนหรือรูปถ่าย',
          texte:
            'ลาก PDF หรือรูปภาพ JPG/PNG มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'เลือกภาษาของเอกสาร',
          texte:
            'เลือกใน “ภาษาของเอกสาร” โดยภาษาของเว็บไซต์อยู่ต้นรายการ ตามด้วยอีกกว่าร้อยภาษา ซึ่งดาวน์โหลดโมเดลเมื่อใช้ครั้งแรก การรู้จำจะแม่นยำน้อยลงมากหากภาษาที่เลือกไม่ตรงกับข้อความจริง “ภาษาที่สอง” ใช้กับเอกสารสองภาษา',
        },
        {
          titre: 'จำกัดช่วงหน้า หากไฟล์เป็น PDF',
          texte:
            'ช่องรับช่วง เช่น “1-3, 5, 8-10” หากเว้นว่าง จะวิเคราะห์ทุกหน้า',
        },
        {
          titre: 'คลิก “เริ่มการรู้จำข้อความ”',
          texte:
            'เครื่องมือรู้จำข้อความ (ประมาณ 4 MB) ดาวน์โหลดเพียงครั้งเดียวจากเซิร์ฟเวอร์ของเรา พร้อมโมเดลของภาษานั้น สำหรับภาษาที่ไม่ได้รวมไว้ จะแจ้งขนาดของโมเดลก่อนเริ่ม จากนั้นการวิเคราะห์เองเกิดขึ้นทั้งหมดบนอุปกรณ์ของคุณ',
        },
        {
          titre: 'อ่านผลลัพธ์และระดับความมั่นใจ',
          texte:
            'ข้อความที่รู้จำได้จะแสดงพร้อมจำนวนคำและความมั่นใจเฉลี่ย ความมั่นใจต่ำบ่งชี้ว่าภาพสแกนน่าจะเอียงหรือคุณภาพไม่ดี',
        },
        {
          titre: 'ดาวน์โหลดข้อความหรือ PDF ที่ค้นหาได้',
          texte:
            'ไฟล์ .txt มีข้อความธรรมดา ส่วน PDF ที่ค้นหาได้คงเลย์เอาต์เดิมไว้ พร้อมชั้นข้อความที่มองไม่เห็นซ้อนอยู่ด้านบน ทำให้เอกสารเลือกข้อความและค้นหาด้วยคำสำคัญได้',
        },
      ],
      note:
        'ใน PDF ที่ค้นหาได้ หน้าที่สแกนยังคงรูปภาพเดิมและได้ชั้นข้อความที่มองไม่เห็นซึ่งใช้ได้กับทุกระบบการเขียน รวมถึงกรีก ซีริลลิก อาหรับ และจีน ส่วนหน้าที่มีข้อความอยู่แล้วจะถูกจัดวางใหม่เป็นรูปภาพ เพื่อไม่ให้มีสองชั้น',
    },
    ja: {
      titre: 'スキャンしたPDFの文字を認識する（OCR）手順',
      intro:
        'OCR（文字認識）は、認識エンジンをブラウザー内に直接読み込んで、スキャンを使えるテキストにします。ドキュメントがオンラインに送信されることは、ありません。',
      steps: [
        {
          titre: 'スキャンしたPDFまたは写真をドロップする',
          texte:
            'PDFまたはJPG/PNGの画像を、ドロップ領域にドラッグするか、クリックして選びます。',
        },
        {
          titre: 'ドキュメントの言語を選ぶ',
          texte:
            '「ドキュメントの言語」で選びます。最初にサイトの言語が並び、そのあとに100を超えるほかの言語が続きます。その言語のモデルは、初回の使用時にダウンロードされます。選んだ言語が実際のテキストと合っていないと、認識の信頼性は、大きく下がります。「第2言語」は、2か国語のドキュメント向けです。',
        },
        {
          titre: 'ファイルがPDFなら、ページ範囲を絞る',
          texte:
            '欄には、「1-3, 5, 8-10」のような範囲を入力できます。空欄なら、すべてのページが解析されます。',
        },
        {
          titre: '「文字認識を開始」をクリックする',
          texte:
            '認識エンジン（約4 MB）は、当社のサーバーから、言語モデルと一緒に、1回だけダウンロードされます。サイトに含まれていない言語では、開始する前に、モデルのサイズが知らされます。解析そのものは、そのあと、すべてお使いのデバイス上で行われます。',
        },
        {
          titre: '結果と信頼度を確認する',
          texte:
            '認識されたテキストが、単語数と平均の信頼度とともに表示されます。信頼度が低い場合は、スキャンが傾いているか、品質が悪い可能性が高いことを示します。',
        },
        {
          titre: 'テキスト、または検索できるテキスト付きのPDFをダウンロードする',
          texte:
            '.txtファイルには、プレーンテキストが入ります。検索できるテキスト付きのPDFは、元のレイアウトを保ったまま、その上に見えないテキストレイヤーを重ねます。これにより、ドキュメントのテキストを選択でき、キーワードで検索できるようになります。',
        },
      ],
      note:
        '検索できるPDFでは、スキャンしたページは、元の画像を保ち、ギリシャ文字、キリル文字、アラビア文字、中国語を含む、すべての文字体系に有効な、見えないテキストレイヤーが付きます。すでにテキストのあったページは、2つのレイヤーが残らないよう、画像として組み直されます。',
    },
    uk: {
      titre: 'Як розпізнати текст відсканованого PDF, крок за кроком',
      intro:
        'OCR перетворює скан на текст, придатний до використання, завантажуючи рушій розпізнавання безпосередньо у Ваш браузер: документ ніколи не йде в інтернет.',
      steps: [
        {
          titre: 'Перетягніть відсканований PDF чи фото',
          texte:
            'Перетягніть PDF чи зображення JPG/PNG у зону перетягування або натисніть, щоб вибрати його.',
        },
        {
          titre: 'Оберіть мову документа',
          texte:
            'Оберіть її в «Мова документа»: спершу мови сайту, потім понад сотня інших, модель яких завантажується під час першого використання. Розпізнавання помітно менш надійне, якщо обрана мова не відповідає справжньому тексту; «Друга мова» слугує для двомовних документів.',
        },
        {
          titre: 'Обмежте діапазон сторінок, якщо файл є PDF',
          texte:
            'Поле приймає діапазон на кшталт «1-3, 5, 8-10»; якщо залишити його порожнім, аналізуються всі сторінки.',
        },
        {
          titre: 'Натисніть «Почати розпізнавання»',
          texte:
            'Рушій розпізнавання (близько 4 МБ) завантажується лише один раз із наших серверів, разом із моделлю мови; для мови, яку не включено, вагу моделі повідомляють перед запуском. Сам аналіз потім відбувається цілком на Вашому пристрої.',
        },
        {
          titre: 'Прочитайте результат і рівень упевненості',
          texte:
            'Розпізнаний текст зʼявляється з кількістю слів і середньою впевненістю; низька впевненість указує на скан, імовірно, нахилений чи поганої якості.',
        },
        {
          titre: 'Завантажте текст або PDF, придатний для пошуку',
          texte:
            'Файл .txt містить простий текст; PDF, придатний для пошуку, зберігає початкову верстку з невидимим текстовим шаром поверх, який робить документ придатним для виділення й пошуку за ключовими словами.',
        },
      ],
      note:
        'У PDF, придатному для пошуку, відсканована сторінка зберігає своє початкове зображення й отримує невидимий текстовий шар, чинний для всіх писемностей, зокрема грецької, кирилиці, арабської чи китайської; сторінка, що вже містила текст, перескладається як зображення, щоб не мати двох шарів.',
    },
    ko: {
      titre: '스캔한 PDF의 텍스트를 인식하는 방법(OCR), 단계별 안내',
      intro:
        'OCR은 브라우저에서 인식 엔진을 직접 불러와 스캔본을 활용할 수 있는 텍스트로 바꿉니다. 문서는 온라인으로 전송되지 않습니다.',
      steps: [
        {
          titre: '스캔한 PDF 또는 사진을 놓으세요',
          texte:
            'PDF 또는 JPG/PNG 이미지를 놓는 영역으로 끌어다 놓거나 클릭하여 찾아보세요.',
        },
        {
          titre: '문서 언어를 선택하세요',
          texte:
            '「문서 언어」에서 선택하세요. 먼저 사이트가 지원하는 언어, 그다음 100개가 넘는 다른 언어가 나오며, 그 모델은 처음 사용할 때 내려받습니다. 선택한 언어가 실제 텍스트와 맞지 않으면 인식 신뢰도가 크게 떨어집니다. 「두 번째 언어」는 이중 언어 문서용입니다.',
        },
        {
          titre: '파일이 PDF라면 필요에 따라 페이지 범위를 제한하세요',
          texte:
            '입력란은 「1-3, 5, 8-10」 같은 범위를 받으며, 비워 두면 모든 페이지를 분석합니다.',
        },
        {
          titre: '「인식 시작」을 클릭하세요',
          texte:
            '인식 엔진(약 4 MB)은 언어 모델과 함께 저희 서버에서 한 번만 내려받습니다. 포함되지 않은 언어는 시작하기 전에 모델 용량이 안내됩니다. 이후 분석 자체는 전적으로 사용자의 기기에서 이루어집니다.',
        },
        {
          titre: '결과와 신뢰도를 확인하세요',
          texte:
            '인식된 텍스트가 단어 수와 평균 신뢰도와 함께 표시됩니다. 신뢰도가 낮으면 스캔본이 비뚤어졌거나 품질이 낮을 가능성이 높다는 뜻입니다.',
        },
        {
          titre: '텍스트 또는 검색 가능한 텍스트가 있는 PDF를 내려받으세요',
          texte:
            '.txt 파일에는 순수한 텍스트가 들어 있습니다. 검색 가능한 PDF는 원래 레이아웃을 유지하면서 그 위에 보이지 않는 텍스트 레이어를 얹어 문서를 선택하고 키워드로 검색할 수 있게 합니다.',
        },
      ],
      note:
        '검색 가능한 PDF에서 스캔한 페이지는 원본 이미지를 유지하고, 그리스어, 키릴 문자, 아랍어, 중국어를 포함한 모든 문자 체계에서 유효한 보이지 않는 텍스트 레이어를 받습니다. 이미 텍스트가 있던 페이지는 레이어가 두 겹이 되지 않도록 이미지로 다시 구성됩니다.',
    },
    ru: {
      titre: 'Как распознать текст в отсканированном PDF, шаг за шагом',
      intro:
        'OCR превращает скан в пригодный для работы текст, загружая движок распознавания прямо в ваш браузер: документ никогда не уходит в сеть.',
      steps: [
        {
          titre: 'Перетащите отсканированный PDF или фото',
          texte:
            'Перетащите PDF или изображение JPG/PNG в область загрузки или нажмите, чтобы выбрать его.',
        },
        {
          titre: 'Выберите язык документа',
          texte:
            'Выберите его в «Язык документа»: сначала языки сайта, затем более сотни других, модель которых загружается при первом использовании. Распознавание заметно менее надёжно, если выбранный язык не соответствует реальному тексту; «Второй язык» нужен для двуязычных документов.',
        },
        {
          titre: 'Ограничьте диапазон страниц, если файл — PDF',
          texte:
            'Поле принимает диапазон вроде «1-3, 5, 8-10»; если оставить его пустым, анализируются все страницы.',
        },
        {
          titre: 'Нажмите «Запустить распознавание»',
          texte:
            'Движок распознавания (около 4 МБ) загружается один раз с наших серверов вместе с моделью языка; для языка, не входящего в набор, размер модели объявляется перед запуском. Сам анализ затем полностью выполняется на вашем устройстве.',
        },
        {
          titre: 'Прочтите результат и уровень достоверности',
          texte:
            'Распознанный текст отображается с числом слов и средней достоверностью; низкая достоверность указывает на скан, скорее всего, наклонный или плохого качества.',
        },
        {
          titre: 'Скачайте текст или PDF с поиском',
          texte:
            'Файл .txt содержит простой текст; PDF с поиском сохраняет исходную вёрстку с невидимым текстовым слоем поверх, благодаря которому документ можно выделять и искать по ключевым словам.',
        },
      ],
      note:
        'В PDF с поиском отсканированная страница сохраняет своё исходное изображение и получает невидимый текстовый слой, пригодный для всех письменностей, включая греческую, кириллицу, арабскую или китайскую; страница, которая уже содержала текст, заново собирается как изображение, чтобы не нести два слоя.',
    },
    zh: {
      titre: '如何识别扫描 PDF 中的文字，一步一步来',
      intro:
        'OCR 会把扫描件变成可用的文字，识别引擎直接加载到您的浏览器中：文档绝不会被发送到网上。',
      steps: [
        {
          titre: '放入扫描的 PDF 或照片',
          texte:
            '把 PDF 或 JPG/PNG 图片拖入放置区，或点击浏览。',
        },
        {
          titre: '选择文档的语言',
          texte:
            '请在“文档语言”中选择：本站提供的语言排在最前，随后是一百多种其他语言，其模型在首次使用时下载。如果所选语言与实际文字不符，识别的可靠性会大幅下降；“第二语言”用于双语文档。',
        },
        {
          titre: '如果文件是 PDF，可以限定页码范围',
          texte:
            '输入框接受例如“1-3, 5, 8-10”的范围；留空则分析所有页面。',
        },
        {
          titre: '点击“开始识别”',
          texte:
            '识别引擎（约 4 MB）只会从我们的服务器下载一次，连同该语言的模型；对于未内置的语言，在开始之前，会先告知模型的大小。之后，分析本身完全在您的设备上进行。',
        },
        {
          titre: '查看结果及其置信度',
          texte:
            '识别出的文字会连同词数和平均置信度一起显示；置信度较低，说明扫描件可能有倾斜，或质量较差。',
        },
        {
          titre: '下载文字或可搜索的 PDF',
          texte:
            '.txt 文件包含纯文本；可搜索的 PDF 保留原有的版式，并在其上叠加一层不可见的文字层，使文档可以选中，也可以按关键词搜索。',
        },
      ],
      note:
        '在可搜索的 PDF 中，扫描的页面保留其原有的图像，并获得一层适用于所有文字（包括希腊文、西里尔文、阿拉伯文或中文）的不可见文字层；已经包含文字的页面，则会被重新生成为图像，以免带有两层文字。',
    },
    pl: {
      titre: 'Jak rozpoznać tekst zeskanowanego pliku PDF (OCR), krok po kroku',
      intro:
        'OCR zamienia skan w użyteczny tekst, wczytując silnik rozpoznawania bezpośrednio w Twojej przeglądarce: dokument nigdy nie jest wysyłany online.',
      steps: [
        {
          titre: 'Upuść zeskanowany plik PDF albo zdjęcie',
          texte:
            'Przeciągnij plik PDF albo obraz JPG/PNG do strefy upuszczania albo kliknij, aby go wyszukać.',
        },
        {
          titre: 'Wybierz język dokumentu',
          texte:
            'Wybierz go w polu „Język dokumentu”: najpierw języki serwisu, potem ponad sto innych, których model jest pobierany przy pierwszym użyciu. Rozpoznawanie jest znacznie mniej wiarygodne, jeśli wybrany język nie odpowiada prawdziwemu tekstowi; „Drugi język” służy do dokumentów dwujęzycznych.',
        },
        {
          titre: 'Jeśli plik jest plikiem PDF, ogranicz zakres stron',
          texte:
            'Pole akceptuje zakres taki jak „1-3, 5, 8-10”; puste oznacza analizę wszystkich stron.',
        },
        {
          titre: 'Kliknij „Rozpocznij rozpoznawanie”',
          texte:
            'Silnik rozpoznawania (około 4 MB) jest pobierany tylko raz z naszych serwerów, razem z modelem języka; dla języka niewbudowanego waga modelu jest podawana przed rozpoczęciem. Sama analiza odbywa się potem całkowicie na Twoim urządzeniu.',
        },
        {
          titre: 'Przeczytaj wynik i poziom pewności',
          texte:
            'Rozpoznany tekst jest wyświetlany z liczbą słów i średnią pewnością; niska pewność wskazuje na prawdopodobnie przekrzywiony lub słabej jakości skan.',
        },
        {
          titre: 'Pobierz tekst albo plik PDF z przeszukiwalnym tekstem',
          texte:
            'Plik .txt zawiera czysty tekst; plik PDF z przeszukiwalnym tekstem zachowuje oryginalny układ z niewidoczną warstwą tekstu na wierzchu, która czyni dokument zaznaczalnym i przeszukiwalnym pod kątem słów kluczowych.',
        },
      ],
      note:
        'W przeszukiwalnym pliku PDF zeskanowana strona zachowuje oryginalny obraz i otrzymuje niewidoczną warstwę tekstu ważną dla wszystkich pism, w tym greckiego, cyrylicy, arabskiego czy chińskiego; strona, która już miała tekst, jest składana na nowo jako obraz, aby nie mieć dwóch warstw.',
    },
    tr: {
      titre: 'Taranmış bir PDF’in metni nasıl tanınır, adım adım',
      intro:
        'OCR, tarayıcınıza doğrudan bir tanıma motoru yükleyerek bir taramayı kullanılabilir metne dönüştürür: belge hiçbir zaman çevrimiçi gönderilmez.',
      steps: [
        {
          titre: 'Taranmış bir PDF veya bir fotoğraf bırakın',
          texte:
            'Bir PDF veya bir JPG/PNG görselini bırakma alanına sürükleyin, ya da göz atmak için tıklayın.',
        },
        {
          titre: 'Belgenin dilini seçin',
          texte:
            '«Belge dili» alanından seçin: önce sitenin dilleri, ardından modeli ilk kullanımda indirilen yüzden fazla başka dil. Seçilen dil gerçek metne uymuyorsa tanıma belirgin şekilde daha az güvenilir olur; «İkinci dil» iki dilli belgeler içindir.',
        },
        {
          titre: 'Dosya bir PDF ise sayfa aralığını sınırlayın',
          texte:
            'Alan, «1-3, 5, 8-10» gibi bir aralığı kabul eder; boş bırakılırsa tüm sayfalar analiz edilir.',
        },
        {
          titre: '«Tanımayı Başlat» düğmesine tıklayın',
          texte:
            'Tanıma motoru (yaklaşık 4 MB), dil modeliyle birlikte sunucularımızdan yalnızca bir kez indirilir; dahil olmayan bir dil için, modelin boyutu başlatmadan önce bildirilir. Analizin kendisi ise ardından tamamen cihazınızda gerçekleşir.',
        },
        {
          titre: 'Sonucu ve güven düzeyini okuyun',
          texte:
            'Tanınan metin, kelime sayısıyla ve ortalama bir güven değeriyle birlikte görüntülenir; düşük bir güven değeri, muhtemelen eğik veya kalitesi düşük bir taramaya işaret eder.',
        },
        {
          titre: 'Metni veya aranabilir PDF’i indirin',
          texte:
            '.txt dosyası ham metni içerir; aranabilir PDF ise özgün sayfa düzenini, belgeyi seçilebilir ve anahtar kelimelerle aranabilir kılan görünmez bir metin katmanıyla birlikte korur.',
        },
      ],
      note:
        'Aranabilir PDF’te, taranmış bir sayfa özgün görselini korur ve Yunanca, Kiril, Arapça veya Çince dahil tüm yazı sistemleri için geçerli görünmez bir metin katmanı alır; zaten metin içeren bir sayfa ise, iki katman taşımaması için görsel olarak yeniden oluşturulur.',
    },
    id: {
      titre: 'Cara mengenali teks dari PDF hasil pindai, langkah demi langkah',
      intro:
        'OCR mengubah hasil pindai menjadi teks yang dapat digunakan, dengan memuat mesin pengenalan langsung di peramban Anda: dokumen tidak pernah dikirim secara daring.',
      steps: [
        {
          titre: 'Unggah PDF hasil pindai atau sebuah foto',
          texte:
            'Seret PDF atau gambar JPG/PNG ke area unggah, atau klik untuk menelusurinya.',
        },
        {
          titre: 'Pilih bahasa dokumen',
          texte:
            'Pilih pada «Bahasa dokumen»: bahasa-bahasa situs ini berada di bagian atas, lalu lebih dari seratus bahasa lainnya, yang modelnya diunduh saat pertama kali digunakan. Pengenalan jauh lebih tidak akurat jika bahasa yang dipilih tidak sesuai dengan teks sesungguhnya; «Bahasa kedua» digunakan untuk dokumen dwibahasa.',
        },
        {
          titre: 'Batasi rentang halaman, jika berkasnya PDF',
          texte:
            'Kolom ini menerima rentang seperti «1-3, 5, 8-10»; jika dibiarkan kosong, semua halaman dianalisis.',
        },
        {
          titre: 'Klik «Mulai pengenalan»',
          texte:
            'Mesin pengenalan (sekitar 4 MB) diunduh satu kali dari server kami, bersama model bahasanya; untuk bahasa yang tidak disertakan, ukuran modelnya diumumkan sebelum dimulai. Analisis itu sendiri kemudian berlangsung sepenuhnya di perangkat Anda.',
        },
        {
          titre: 'Baca hasil dan tingkat keyakinannya',
          texte:
            'Teks yang dikenali ditampilkan dengan jumlah kata dan keyakinan rata-rata; keyakinan yang rendah menandakan pindaian yang mungkin miring atau berkualitas buruk.',
        },
        {
          titre: 'Unduh teks atau PDF yang dapat dicari',
          texte:
            'Berkas .txt berisi teks mentah; PDF yang dapat dicari mempertahankan tata letak asli dengan lapisan teks tak terlihat di atasnya, yang membuat dokumen dapat dipilih dan dicari berdasarkan kata kunci.',
        },
      ],
      note:
        'Pada PDF yang dapat dicari, halaman hasil pindai mempertahankan gambar aslinya dan menerima lapisan teks tak terlihat yang berlaku untuk semua aksara, termasuk Yunani, Sirilik, Arab, atau Tionghoa; halaman yang sudah memiliki teks disusun ulang menjadi gambar agar tidak membawa dua lapisan.',
    },
    nl: {
      titre: 'Hoe u de tekst van een gescande PDF herkent (OCR), stap voor stap',
      intro:
        'OCR zet een scan om in bruikbare tekst door een herkenningsmotor rechtstreeks in uw browser te laden: het document wordt nooit online verzonden.',
      steps: [
        {
          titre: 'Sleep een gescande PDF of een foto hierheen',
          texte:
            'Sleep een PDF of een JPG/PNG-afbeelding naar het invoervak, of klik om het te doorzoeken.',
        },
        {
          titre: 'Kies de taal van het document',
          texte:
            'Kies deze bij «Taal van het document»: eerst de talen van de site, daarna meer dan honderd andere, waarvan het model bij het eerste gebruik wordt gedownload. De herkenning is aanzienlijk minder betrouwbaar als de gekozen taal niet overeenkomt met de werkelijke tekst; «Tweede taal» is bedoeld voor tweetalige documenten.',
        },
        {
          titre: 'Beperk het paginabereik, als het bestand een PDF is',
          texte:
            'Het veld accepteert een bereik zoals «1-3, 5, 8-10»; leeg gelaten, worden alle pagina’s geanalyseerd.',
        },
        {
          titre: 'Klik op «Herkenning starten»',
          texte:
            'De herkenningsmotor (ongeveer 4 MB) wordt eenmalig van onze servers gedownload, samen met het taalmodel; voor een niet-meegeleverde taal wordt de omvang van het model vooraf gemeld. De eigenlijke analyse gebeurt daarna volledig op uw apparaat.',
        },
        {
          titre: 'Lees het resultaat en het betrouwbaarheidsniveau',
          texte:
            'De herkende tekst wordt weergegeven met het aantal woorden en een gemiddelde betrouwbaarheid; een lage betrouwbaarheid wijst op een waarschijnlijk scheve of slecht gescande pagina.',
        },
        {
          titre: 'Download de tekst of de doorzoekbare PDF',
          texte:
            'Het .txt-bestand bevat de pure tekst; de doorzoekbare PDF behoudt de oorspronkelijke opmaak met daaroverheen een onzichtbare tekstlaag, waardoor het document selecteerbaar en doorzoekbaar wordt op trefwoorden.',
        },
      ],
      note:
        'In de doorzoekbare PDF behoudt een gescande pagina de originele afbeelding en krijgt een onzichtbare tekstlaag die geldig is voor alle schriften, Grieks, Cyrillisch, Arabisch of Chinees inbegrepen; een pagina die al tekst bevatte, wordt herschreven als afbeelding om niet met twee lagen te blijven zitten.',
    },
    vi: {
      titre: 'Cách nhận dạng văn bản trong PDF đã scan, từng bước một',
      intro:
        'OCR biến một bản scan thành văn bản có thể sử dụng được, bằng cách tải một bộ máy nhận dạng ngay trong trình duyệt của bạn: tài liệu không bao giờ được gửi lên mạng.',
      steps: [
        {
          titre: 'Thả một PDF đã scan hoặc một ảnh chụp vào',
          texte:
            'Kéo một PDF hoặc một hình ảnh JPG/PNG vào khu vực thả, hoặc nhấp để duyệt.',
        },
        {
          titre: 'Chọn ngôn ngữ của tài liệu',
          texte:
            'Chọn trong mục «Ngôn ngữ tài liệu»: các ngôn ngữ của trang đứng đầu danh sách, sau đó là hơn một trăm ngôn ngữ khác, có mô hình được tải xuống khi dùng lần đầu. Việc nhận dạng sẽ kém tin cậy hơn hẳn nếu ngôn ngữ chọn không khớp với văn bản thật; «Ngôn ngữ thứ hai» dùng cho tài liệu song ngữ.',
        },
        {
          titre: 'Giới hạn khoảng trang, nếu tệp là PDF',
          texte:
            'Ô nhập chấp nhận một khoảng như «1-3, 5, 8-10»; để trống thì tất cả các trang đều được phân tích.',
        },
        {
          titre: 'Nhấp «Bắt đầu nhận dạng»',
          texte:
            'Bộ máy nhận dạng (khoảng 4 MB) được tải xuống từ máy chủ của chúng tôi đúng một lần, cùng với mô hình ngôn ngữ; với một ngôn ngữ chưa có sẵn, dung lượng của mô hình được thông báo trước khi bắt đầu. Việc phân tích sau đó diễn ra hoàn toàn trên thiết bị của bạn.',
        },
        {
          titre: 'Đọc kết quả và mức độ tin cậy của nó',
          texte:
            'Văn bản nhận dạng được hiển thị cùng số từ và một độ tin cậy trung bình; độ tin cậy thấp cho thấy bản scan có thể bị nghiêng hoặc chất lượng kém.',
        },
        {
          titre: 'Tải xuống văn bản hoặc PDF có thể tìm kiếm',
          texte:
            'Tệp .txt chứa văn bản thuần; PDF có thể tìm kiếm giữ nguyên bố cục gốc với một lớp văn bản vô hình phủ lên trên, giúp tài liệu có thể chọn và tìm kiếm theo từ khóa.',
        },
      ],
      note:
        'Trong PDF có thể tìm kiếm, một trang đã scan giữ nguyên hình ảnh gốc và nhận một lớp văn bản vô hình phù hợp với mọi hệ chữ viết, kể cả Hy Lạp, Kirin, Ả Rập hay Trung Quốc; một trang vốn đã có văn bản sẽ được dựng lại thành hình ảnh để không mang hai lớp cùng lúc.',
    },
  },
}
