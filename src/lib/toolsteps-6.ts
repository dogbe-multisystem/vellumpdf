import type { StepsParOutil } from './toolsteps-types'
/**
 * Modes d'emploi, fichier 6 : couper-en-deux, optimiser-web (PDF24),
 * pdf-vers-powerpoint (iLovePDF, Adobe) — repris le 27.09.2026. Voir `toolsteps-types.ts` pour la règle de rédaction.
 */
export const toolSteps6: StepsParOutil = {
  'couper-en-deux': {
    fr: {
      titre: 'Comment couper les pages d’un PDF en deux, étape par étape',
      intro:
        'Un scan de livre ouvert tient deux pages sur une seule ; VellumPDF les sépare sans recalculer aucune image.',
      steps: [
        {
          titre: 'Déposez le PDF scanné',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le choisir. Son poids et son nombre de pages s’affichent.',
        },
        {
          titre: 'Choisissez le sens de la coupe',
          texte:
            '« Gauche | droite » sépare les deux pages d’un livre ouvert ; « Haut / bas » sépare une feuille pliée en travers.',
        },
        {
          titre: 'Réglez l’ordre et les pages concernées',
          texte:
            '« Droite puis gauche » sert aux documents lus de droite à gauche. La case « Ne couper que les pages doubles », cochée par défaut, laisse entières les pages qui n’ont pas la forme d’une double page, comme une couverture scannée seule.',
        },
        {
          titre: 'Cliquez sur « Couper les pages »',
          texte:
            'Le bilan indique combien de pages ont été coupées et le nombre de pages avant et après. Le texte reste sélectionnable.',
        },
      ],
      note:
        'Chaque moitié est la page d’origine dont on ne montre qu’une partie : aucune qualité n’est perdue, et une page tournée est coupée selon ce que vous voyez à l’écran.',
    },
    de: {
      titre: 'PDF-Seiten halbieren: Schritt für Schritt',
      intro:
        'Ein aufgeschlagen gescanntes Buch hat zwei Seiten auf einer; VellumPDF trennt sie, ohne ein Bild neu zu berechnen.',
      steps: [
        {
          titre: 'Legen Sie das gescannte PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld oder klicken Sie, um sie auszuwählen. Grösse und Seitenzahl werden angezeigt.',
        },
        {
          titre: 'Wählen Sie die Richtung',
          texte:
            '«Links | rechts» trennt die beiden Seiten eines aufgeschlagenen Buchs; «Oben / unten» trennt ein quer gefaltetes Blatt.',
        },
        {
          titre: 'Legen Sie Reihenfolge und betroffene Seiten fest',
          texte:
            '«Rechts, dann links» dient Dokumenten, die von rechts nach links gelesen werden. Das standardmässig aktivierte Feld «Nur Doppelseiten teilen» lässt Seiten ganz, die keine Doppelseite sind, etwa einen einzeln gescannten Umschlag.',
        },
        {
          titre: 'Klicken Sie auf «Seiten teilen»',
          texte:
            'Die Bilanz zeigt, wie viele Seiten geteilt wurden, und die Seitenzahl vorher und nachher. Der Text bleibt markierbar.',
        },
      ],
      note:
        'Jede Hälfte ist die Originalseite, von der nur ein Teil gezeigt wird: Es geht keine Qualität verloren, und eine gedrehte Seite wird so geteilt, wie Sie sie am Bildschirm sehen.',
    },
    it: {
      titre: 'Come dividere a metà le pagine di un PDF, passo dopo passo',
      intro:
        'La scansione di un libro aperto mette due pagine su una; VellumPDF le separa senza ricalcolare alcuna immagine.',
      steps: [
        {
          titre: 'Depositi il PDF scansionato',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sceglierlo. Compaiono peso e numero di pagine.',
        },
        {
          titre: 'Scelga il senso del taglio',
          texte:
            '«Sinistra | destra» separa le due pagine di un libro aperto; «Alto / basso» separa un foglio piegato di traverso.',
        },
        {
          titre: 'Regoli l’ordine e le pagine interessate',
          texte:
            '«Destra poi sinistra» serve ai documenti letti da destra a sinistra. La casella «Dividere solo le pagine doppie», attiva di default, lascia intere le pagine che non hanno la forma di una pagina doppia, come una copertina scansionata da sola.',
        },
        {
          titre: 'Clicchi su «Dividere le pagine»',
          texte:
            'Il bilancio indica quante pagine sono state divise e il numero di pagine prima e dopo. Il testo resta selezionabile.',
        },
      ],
      note:
        'Ogni metà è la pagina originale di cui si mostra solo una parte: nessuna qualità va persa, e una pagina ruotata viene divisa secondo ciò che vede sullo schermo.',
    },
    en: {
      titre: 'How to split PDF pages in half, step by step',
      intro:
        'A book scanned open holds two pages on one; VellumPDF separates them without recomputing any image.',
      steps: [
        {
          titre: 'Drop the scanned PDF',
          texte:
            'Drag the file onto the drop area, or click to choose it. Its size and page count appear.',
        },
        {
          titre: 'Choose the direction of the cut',
          texte:
            '“Left | right” separates the two pages of an open book; “Top / bottom” separates a sheet folded across.',
        },
        {
          titre: 'Set the order and the pages concerned',
          texte:
            '“Right then left” is for documents read from right to left. The “Only cut double pages” box, ticked by default, leaves whole the pages that are not shaped like a double page, such as a cover scanned on its own.',
        },
        {
          titre: 'Click “Cut the pages”',
          texte:
            'The summary shows how many pages were cut and the page count before and after. The text stays selectable.',
        },
      ],
      note:
        'Each half is the original page with only part of it shown: no quality is lost, and a rotated page is cut according to what you see on screen.',
    },
    es: {
      titre: 'Cómo dividir las páginas de un PDF por la mitad, paso a paso',
      intro:
        'El escaneo de un libro abierto pone dos páginas en una; VellumPDF las separa sin recalcular ninguna imagen.',
      steps: [
        {
          titre: 'Suelte el PDF escaneado',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para elegirlo. Aparecen su peso y su número de páginas.',
        },
        {
          titre: 'Elija el sentido del corte',
          texte:
            '«Izquierda | derecha» separa las dos páginas de un libro abierto; «Arriba / abajo» separa una hoja doblada de través.',
        },
        {
          titre: 'Ajuste el orden y las páginas afectadas',
          texte:
            '«Derecha y luego izquierda» sirve para documentos que se leen de derecha a izquierda. La casilla «Cortar solo las páginas dobles», marcada por defecto, deja enteras las páginas que no tienen forma de página doble, como una portada escaneada sola.',
        },
        {
          titre: 'Haga clic en «Cortar las páginas»',
          texte:
            'El resumen indica cuántas páginas se cortaron y el número de páginas antes y después. El texto sigue siendo seleccionable.',
        },
      ],
      note:
        'Cada mitad es la página original de la que solo se muestra una parte: no se pierde calidad, y una página girada se corta según lo que usted ve en pantalla.',
    },
    pt: {
      titre: 'Como dividir as páginas de um PDF ao meio, passo a passo',
      intro:
        'A digitalização de um livro aberto põe duas páginas numa só; o VellumPDF separa-as sem recalcular nenhuma imagem.',
      steps: [
        {
          titre: 'Solte o PDF digitalizado',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para escolhê-lo. Aparecem o tamanho e o número de páginas.',
        },
        {
          titre: 'Escolha o sentido do corte',
          texte:
            '«Esquerda | direita» separa as duas páginas de um livro aberto; «Em cima / embaixo» separa uma folha dobrada de través.',
        },
        {
          titre: 'Ajuste a ordem e as páginas afetadas',
          texte:
            '«Direita depois esquerda» serve para documentos lidos da direita para a esquerda. A caixa «Cortar só as páginas duplas», marcada por padrão, deixa inteiras as páginas que não têm forma de página dupla, como uma capa digitalizada sozinha.',
        },
        {
          titre: 'Clique em «Cortar as páginas»',
          texte:
            'O resumo indica quantas páginas foram cortadas e o número de páginas antes e depois. O texto continua selecionável.',
        },
      ],
      note:
        'Cada metade é a página original da qual só se mostra uma parte: não se perde qualidade, e uma página girada é cortada conforme o que você vê na tela.',
    },
    hi: {
      titre: 'PDF के पृष्ठों को आधा कैसे काटें, चरण-दर-चरण',
      intro:
        'खुली किताब के स्कैन में एक ही पृष्ठ पर दो पृष्ठ आते हैं; VellumPDF उन्हें किसी इमेज की दोबारा गणना किए बिना अलग कर देता है।',
      steps: [
        {
          titre: 'स्कैन की हुई PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे चुनने के लिए क्लिक करें। उसका आकार और पृष्ठों की संख्या दिखाई देती है।',
        },
        {
          titre: 'कटाई की दिशा चुनें',
          texte:
            '“बाएँ | दाएँ” खुली किताब के दोनों पृष्ठ अलग करता है; “ऊपर / नीचे” आड़ी मुड़ी शीट को अलग करता है।',
        },
        {
          titre: 'क्रम और संबंधित पृष्ठ तय करें',
          texte:
            '“पहले दायाँ, फिर बायाँ” दाएँ से बाएँ पढ़े जाने वाले दस्तावेज़ों के लिए है। “सिर्फ़ दोहरे पृष्ठ काटें” वाला खाना, जो डिफ़ॉल्ट रूप से चुना रहता है, उन पृष्ठों को पूरा छोड़ देता है जो दोहरे पृष्ठ के आकार के नहीं हैं, जैसे अकेला स्कैन किया गया कवर।',
        },
        {
          titre: '“पृष्ठ काटें” पर क्लिक करें',
          texte:
            'सारांश बताता है कि कितने पृष्ठ काटे गए और पहले और बाद में पृष्ठों की संख्या कितनी है। टेक्स्ट चुनने योग्य रहता है।',
        },
      ],
      note:
        'हर आधा हिस्सा मूल पृष्ठ ही है जिसका सिर्फ़ एक भाग दिखाया जाता है: कोई गुणवत्ता नहीं खोती, और घुमाया गया पृष्ठ वैसे काटा जाता है जैसा आप स्क्रीन पर देखते हैं।',
    },
    ar: {
      titre: 'كيف تقصّ صفحات ملف PDF إلى نصفين، خطوة بخطوة',
      intro:
        'يحوي مسح كتاب مفتوح صفحتين في صفحة واحدة؛ ويفصل VellumPDF بينهما دون إعادة حساب أي صورة.',
      steps: [
        {
          titre: 'أفلت ملف PDF الممسوح ضوئيًا',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاختياره. يظهر وزنه وعدد صفحاته.',
        },
        {
          titre: 'اختر اتجاه القص',
          texte:
            'يفصل «يسار | يمين» بين صفحتي كتاب مفتوح؛ ويفصل «أعلى / أسفل» ورقة مطوية بالعرض.',
        },
        {
          titre: 'اضبط الترتيب والصفحات المعنية',
          texte:
            'يُستخدم «اليمين ثم اليسار» للمستندات التي تُقرأ من اليمين إلى اليسار. وتترك الخانة «قص الصفحات المزدوجة فقط»، المحدَّدة افتراضيًا، الصفحات التي ليست بشكل صفحة مزدوجة كاملة، مثل غلاف ممسوح وحده.',
        },
        {
          titre: 'انقر على «قص الصفحات»',
          texte:
            'تبيّن الحصيلة عدد الصفحات التي قُصَّت وعدد الصفحات قبل القص وبعده. ويبقى النص قابلًا للتحديد.',
        },
      ],
      note:
        'كل نصف هو الصفحة الأصلية التي لا يُعرض منها سوى جزء: فلا تضيع أي جودة، وتُقص الصفحة المدوَّرة بحسب ما تراه على الشاشة.',
    },
    th: {
      titre: 'วิธีตัดหน้า PDF ออกเป็นสองส่วนทีละขั้นตอน',
      intro:
        'ภาพสแกนหนังสือที่เปิดอยู่มีสองหน้าอยู่ในหน้าเดียว VellumPDF แยกให้โดยไม่คำนวณภาพใหม่เลย',
      steps: [
        {
          titre: 'วาง PDF ที่สแกน',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก น้ำหนักและจำนวนหน้าจะแสดง',
        },
        {
          titre: 'เลือกทิศทางการตัด',
          texte:
            '“ซ้าย | ขวา” แยกสองหน้าของหนังสือที่เปิดอยู่ “บน / ล่าง” แยกแผ่นที่พับขวาง',
        },
        {
          titre: 'ตั้งค่าลำดับและหน้าที่เกี่ยวข้อง',
          texte:
            '“ขวาแล้วซ้าย” ใช้กับเอกสารที่อ่านจากขวาไปซ้าย ช่อง “ตัดเฉพาะหน้าคู่” ซึ่งเลือกไว้ตามค่าเริ่มต้น จะคงหน้าที่ไม่ใช่รูปแบบหน้าคู่ไว้เต็มหน้า เช่น ปกที่สแกนเดี่ยว',
        },
        {
          titre: 'คลิก “ตัดหน้า”',
          texte:
            'สรุปแจ้งว่าตัดไปกี่หน้า และจำนวนหน้าก่อนและหลัง ข้อความยังเลือกได้',
        },
      ],
      note:
        'แต่ละครึ่งคือหน้าเดิมที่แสดงเพียงบางส่วน จึงไม่สูญเสียคุณภาพ และหน้าที่ถูกหมุนจะถูกตัดตามสิ่งที่คุณเห็นบนหน้าจอ',
    },
    ja: {
      titre: 'PDFのページを半分に分割する手順',
      intro:
        '開いた本のスキャンでは、2ページが1ページにまとまっています。VellumPDFは、画像を一切再計算せずに、これを分けます。',
      steps: [
        {
          titre: 'スキャンしたPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選択します。サイズとページ数が表示されます。',
        },
        {
          titre: '分割の向きを選ぶ',
          texte:
            '「左 | 右」は、開いた本の2ページを分けます。「上 / 下」は、横向きに折った1枚の用紙を分けます。',
        },
        {
          titre: '順序と、対象のページを調整する',
          texte:
            '「右、次に左」は、右から左へ読むドキュメント向けです。「見開きのページだけを分割」のチェックは、既定でオンになっており、単独でスキャンした表紙のように、見開きの形ではないページは、そのまま残します。',
        },
        {
          titre: '「ページを分割」をクリックする',
          texte:
            '概要には、分割したページ数と、分割前後のページ数が表示されます。テキストは、選択できるままです。',
        },
      ],
      note:
        '各半分は、元のページの一部だけを表示したものです。画質は失われません。回転しているページは、画面で見ているとおりの向きで分割されます。',
    },
    uk: {
      titre: 'Як розрізати сторінки PDF навпіл, крок за кроком',
      intro:
        'Скан розкритої книги вміщує дві сторінки на одній; VellumPDF розділяє їх, не обчислюючи жодного зображення заново.',
      steps: [
        {
          titre: 'Перетягніть відсканований PDF',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб його вибрати. Показуються його вага й кількість сторінок.',
        },
        {
          titre: 'Оберіть напрям розрізання',
          texte:
            '«Ліворуч | праворуч» розділяє дві сторінки розкритої книги; «Вгорі / внизу» розділяє аркуш, складений впоперек.',
        },
        {
          titre: 'Налаштуйте порядок і сторінки, яких це стосується',
          texte:
            '«Спершу права, потім ліва» слугує для документів, що читаються справа наліво. Прапорець «Розрізати лише розвороти», позначений за замовчуванням, залишає цілими сторінки, що не мають форми розвороту, як-от окремо відскановану обкладинку.',
        },
        {
          titre: 'Натисніть «Розрізати сторінки»',
          texte:
            'Підсумок вказує, скільки сторінок розрізано, і кількість сторінок до й після. Текст залишається придатним для виділення.',
        },
      ],
      note:
        'Кожна половина — це початкова сторінка, з якої показано лише частину: жодна якість не втрачається, а повернута сторінка розрізається за тим, що Ви бачите на екрані.',
    },
    ko: {
      titre: 'PDF 페이지를 반으로 나누는 방법, 단계별 안내',
      intro:
        '펼친 책을 스캔하면 두 페이지가 한 페이지로 들어갑니다. VellumPDF는 이미지를 하나도 다시 계산하지 않고 이를 분리합니다.',
      steps: [
        {
          titre: '스캔한 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요. 용량과 페이지 수가 나타납니다.',
        },
        {
          titre: '자르는 방향을 선택하세요',
          texte:
            '「왼쪽 | 오른쪽」은 펼친 책의 두 페이지를 분리하고, 「위 / 아래」는 가로로 접은 용지를 분리합니다.',
        },
        {
          titre: '순서와 대상 페이지를 조정하세요',
          texte:
            '「오른쪽, 그다음 왼쪽」은 오른쪽에서 왼쪽으로 읽는 문서에 쓰입니다. 기본으로 선택되어 있는 「양면 페이지만 나누기」 체크 박스는 혼자 스캔된 표지처럼 양면 페이지 모양이 아닌 페이지를 그대로 둡니다.',
        },
        {
          titre: '「페이지 나누기」를 클릭하세요',
          texte:
            '요약이 나눈 페이지 수와 전후의 페이지 수를 알려 줍니다. 텍스트는 계속 선택할 수 있습니다.',
        },
      ],
      note:
        '각 절반은 일부만 보여 주는 원래 페이지이므로 화질 손실이 없으며, 회전된 페이지는 화면에 보이는 모습대로 잘립니다.',
    },
    ru: {
      titre: 'Как разрезать страницы PDF пополам, шаг за шагом',
      intro:
        'Скан раскрытой книги вмещает две страницы в одной; VellumPDF разделяет их, не пересчитывая ни одного изображения.',
      steps: [
        {
          titre: 'Перетащите отсканированный PDF',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Его вес и число страниц отображаются.',
        },
        {
          titre: 'Выберите направление разреза',
          texte:
            '«Слева | справа» разделяет две страницы раскрытой книги; «Сверху / снизу» разделяет лист, сложенный поперёк.',
        },
        {
          titre: 'Настройте порядок и затрагиваемые страницы',
          texte:
            '«Сначала правая, потом левая» нужно для документов, которые читаются справа налево. Флажок «Разрезать только развороты», по умолчанию отмеченный, оставляет целыми страницы, не имеющие формы разворота, например отдельно отсканированную обложку.',
        },
        {
          titre: 'Нажмите «Разрезать страницы»',
          texte:
            'Итог показывает, сколько страниц было разрезано, и число страниц до и после. Текст остаётся доступным для выделения.',
        },
      ],
      note:
        'Каждая половина — это исходная страница, из которой показана лишь часть: качество не теряется, а повёрнутая страница разрезается так, как вы видите её на экране.',
    },
    zh: {
      titre: '如何把 PDF 的页面对半切开，一步一步来',
      intro:
        '摊开书页的扫描件，一页里装着两页；VellumPDF 会把它们分开，而不会重新计算任何图像。',
      steps: [
        {
          titre: '放入扫描的 PDF',
          texte:
            '把文件拖入放置区，或点击选择它。文件大小和页数会显示出来。',
        },
        {
          titre: '选择切开的方向',
          texte:
            '“左 | 右”会把摊开的书页分成两页；“上 / 下”则把横向对折的纸分开。',
        },
        {
          titre: '设置顺序和涉及的页面',
          texte:
            '“先右后左”用于从右向左阅读的文档。“只切开双页”这一选项默认已勾选，它会让不具备双页形状的页面保持完整，例如单独扫描的封面。',
        },
        {
          titre: '点击“切开页面”',
          texte:
            '汇总会说明有多少页被切开，以及切开前后的页数。文字仍可选中。',
        },
      ],
      note:
        '每一半都是原始页面，只是只显示其中的一部分：不会损失任何质量，而且已旋转的页面，会按您在屏幕上看到的样子来切开。',
    },
    pl: {
      titre: 'Jak podzielić strony pliku PDF na pół, krok po kroku',
      intro:
        'Skan otwartej książki łączy dwie strony w jedną; VellumPDF rozdziela je bez przeliczania żadnego obrazu.',
      steps: [
        {
          titre: 'Upuść zeskanowany plik PDF',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać. Pojawiają się rozmiar i liczba stron.',
        },
        {
          titre: 'Wybierz kierunek cięcia',
          texte:
            '„Lewo | prawo” rozdziela dwie strony otwartej książki; „Góra / dół” rozdziela kartkę złożoną w poprzek.',
        },
        {
          titre: 'Dostosuj kolejność i strony, których to dotyczy',
          texte:
            '„Najpierw prawa, potem lewa” nadaje się do dokumentów czytanych od prawej do lewej. Pole „Dziel tylko podwójne strony”, domyślnie zaznaczone, pozostawia w całości strony, które nie mają formy podwójnej strony, jak pojedynczo zeskanowana okładka.',
        },
        {
          titre: 'Kliknij „Podziel strony”',
          texte:
            'Podsumowanie wskazuje, ile stron zostało podzielonych, oraz liczbę stron przed i po. Tekst pozostaje zaznaczalny.',
        },
      ],
      note:
        'Każda połówka to oryginalna strona, z której pokazuje się tylko część: jakość się nie traci, a obrócona strona jest dzielona zgodnie z tym, co widzisz na ekranie.',
    },
    tr: {
      titre: 'Bir PDF’in sayfalarını ikiye nasıl bölersiniz, adım adım',
      intro:
        'Açık bir kitabın taraması tek bir sayfada iki sayfa barındırır; VellumPDF hiçbir görüntüyü yeniden hesaplamadan bunları ayırır.',
      steps: [
        {
          titre: 'Taranmış PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın. Boyutu ve sayfa sayısı görüntülenir.',
        },
        {
          titre: 'Kesim yönünü seçin',
          texte:
            '«Sol | sağ» açık bir kitabın iki sayfasını ayırır; «Üst / alt» enine katlanmış bir yaprağı ayırır.',
        },
        {
          titre: 'Sırayı ve ilgili sayfaları ayarlayın',
          texte:
            '«Önce sağ, sonra sol» sağdan sola okunan belgeler için kullanılır. Varsayılan olarak işaretli olan «Yalnızca çift sayfaları böl» kutusu, tek başına taranmış bir kapak gibi çift sayfa biçiminde olmayan sayfaları bütün bırakır.',
        },
        {
          titre: '«Sayfaları böl»e tıklayın',
          texte:
            'Özet, kaç sayfanın bölündüğünü ve öncesi/sonrası sayfa sayısını gösterir. Metin seçilebilir kalır.',
        },
      ],
      note:
        'Her yarı, yalnızca bir kısmı gösterilen özgün sayfadır: hiçbir kalite kaybı olmaz ve döndürülmüş bir sayfa, ekranda gördüğünüze göre bölünür.',
    },
    id: {
      titre: 'Cara memotong halaman PDF menjadi dua, langkah demi langkah',
      intro:
        'Hasil pindai buku yang terbuka memuat dua halaman dalam satu gambar; VellumPDF memisahkannya tanpa menghitung ulang gambar apa pun.',
      steps: [
        {
          titre: 'Letakkan PDF hasil pindai',
          texte:
            'Seret berkas ke area penempatan, atau klik untuk memilihnya. Ukuran dan jumlah halamannya ditampilkan.',
        },
        {
          titre: 'Pilih arah pemotongan',
          texte:
            '«Kiri | kanan» memisahkan dua halaman buku yang terbuka; «Atas / bawah» memisahkan lembar yang dilipat melintang.',
        },
        {
          titre: 'Atur urutan dan halaman yang terkena',
          texte:
            '«Kanan lalu kiri» digunakan untuk dokumen yang dibaca dari kanan ke kiri. Kotak centang «Hanya potong halaman ganda», yang tercentang secara bawaan, membiarkan utuh halaman yang tidak berbentuk halaman ganda, seperti sampul yang dipindai tersendiri.',
        },
        {
          titre: 'Klik «Potong halaman»',
          texte:
            'Ringkasan menunjukkan berapa banyak halaman yang dipotong serta jumlah halaman sebelum dan sesudahnya. Teks tetap dapat dipilih.',
        },
      ],
      note:
        'Setiap setengah adalah halaman asli yang hanya sebagian ditampilkan: tidak ada kualitas yang hilang, dan halaman yang diputar dipotong sesuai dengan yang terlihat di layar.',
    },
    nl: {
      titre: 'Hoe u de pagina’s van een PDF in tweeën splitst, stap voor stap',
      intro:
        'Een scan van een opengeslagen boek zet twee pagina’s op één blad; VellumPDF scheidt ze zonder enige afbeelding opnieuw te berekenen.',
      steps: [
        {
          titre: 'Sleep de gescande PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te kiezen. De grootte en het aantal pagina’s verschijnen.',
        },
        {
          titre: 'Kies de splitsrichting',
          texte:
            '«Links | rechts» scheidt de twee pagina’s van een opengeslagen boek; «Boven / onder» scheidt een dwars gevouwen blad.',
        },
        {
          titre: 'Pas de volgorde en de betrokken pagina’s aan',
          texte:
            '«Rechts dan links» is bedoeld voor documenten die van rechts naar links worden gelezen. Het vakje «Alleen dubbele pagina’s splitsen», standaard aangevinkt, laat pagina’s die geen dubbele vorm hebben, zoals een op zichzelf gescande omslag, ongewijzigd.',
        },
        {
          titre: 'Klik op «Pagina’s splitsen»',
          texte:
            'De samenvatting geeft aan hoeveel pagina’s zijn gesplitst en het aantal pagina’s voor en na. De tekst blijft selecteerbaar.',
        },
      ],
      note:
        'Elke helft is de originele pagina waarvan alleen een deel wordt getoond: er gaat geen kwaliteit verloren, en een gedraaide pagina wordt gesplitst volgens wat u op het scherm ziet.',
    },
    vi: {
      titre: 'Cách cắt đôi các trang PDF, từng bước',
      intro:
        'Một bản scan sách mở chứa hai trang trên một tờ; VellumPDF tách chúng ra mà không tính lại bất kỳ hình ảnh nào.',
      steps: [
        {
          titre: 'Thả tệp PDF đã scan vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để chọn. Dung lượng và số trang sẽ hiển thị.',
        },
        {
          titre: 'Chọn hướng cắt',
          texte:
            '«Trái | phải» tách hai trang của một cuốn sách mở; «Trên / dưới» tách một tờ giấy gấp ngang.',
        },
        {
          titre: 'Chỉnh thứ tự và các trang liên quan',
          texte:
            '«Phải rồi đến trái» dùng cho tài liệu đọc từ phải sang trái. Ô «Chỉ cắt các trang đôi», được chọn sẵn theo mặc định, giữ nguyên vẹn những trang không có hình dạng trang đôi, chẳng hạn một trang bìa scan riêng lẻ.',
        },
        {
          titre: 'Nhấp vào «Cắt các trang»',
          texte:
            'Bản tổng kết cho biết bao nhiêu trang đã được cắt cùng số trang trước và sau. Văn bản vẫn có thể chọn được.',
        },
      ],
      note:
        'Mỗi nửa chính là trang gốc mà chỉ một phần được hiển thị: không mất chút chất lượng nào, và một trang bị xoay được cắt theo đúng những gì bạn thấy trên màn hình.',
    },
  },
  'optimiser-web': {
    fr: {
      titre: 'Comment optimiser un PDF pour le web, étape par étape',
      intro:
        'La linéarisation réordonne le fichier pour qu’un lecteur en ligne affiche la première page dès les premiers octets.',
      steps: [
        {
          titre: 'Déposez le PDF à publier',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le choisir. VellumPDF indique aussitôt s’il est déjà optimisé pour le web.',
        },
        {
          titre: 'Cliquez sur « Optimiser pour le web »',
          texte:
            'qpdf, exécuté dans votre navigateur, linéarise le fichier et le compacte sans perte.',
        },
        {
          titre: 'Téléchargez le fichier optimisé',
          texte:
            'Le bilan compare le poids avant et après. Mettez ce fichier en ligne à la place de l’ancien.',
        },
      ],
      note:
        'Un PDF protégé par un mot de passe doit d’abord être déverrouillé : la linéarisation réécrit tout le fichier.',
    },
    de: {
      titre: 'PDF fürs Web optimieren: Schritt für Schritt',
      intro:
        'Die Linearisierung ordnet die Datei so um, dass ein Online-Betrachter die erste Seite schon mit den ersten Bytes zeigt.',
      steps: [
        {
          titre: 'Legen Sie das zu veröffentlichende PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld oder klicken Sie, um sie auszuwählen. VellumPDF zeigt sofort, ob sie bereits für das Web optimiert ist.',
        },
        {
          titre: 'Klicken Sie auf «Für das Web optimieren»',
          texte:
            'qpdf, das in Ihrem Browser läuft, linearisiert die Datei und verdichtet sie verlustfrei.',
        },
        {
          titre: 'Laden Sie die optimierte Datei herunter',
          texte:
            'Die Bilanz vergleicht die Grösse vorher und nachher. Stellen Sie diese Datei anstelle der alten online.',
        },
      ],
      note:
        'Ein passwortgeschütztes PDF muss zuerst entsperrt werden: Die Linearisierung schreibt die ganze Datei neu.',
    },
    it: {
      titre: 'Come ottimizzare un PDF per il web, passo dopo passo',
      intro:
        'La linearizzazione riordina il file perché un lettore online mostri la prima pagina fin dai primi byte.',
      steps: [
        {
          titre: 'Depositi il PDF da pubblicare',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sceglierlo. VellumPDF indica subito se è già ottimizzato per il web.',
        },
        {
          titre: 'Clicchi su «Ottimizzare per il web»',
          texte:
            'qpdf, eseguito nel Suo browser, linearizza il file e lo compatta senza perdita.',
        },
        {
          titre: 'Scarichi il file ottimizzato',
          texte:
            'Il bilancio confronta il peso prima e dopo. Pubblichi questo file al posto del vecchio.',
        },
      ],
      note:
        'Un PDF protetto da password va prima sbloccato: la linearizzazione riscrive l’intero file.',
    },
    en: {
      titre: 'How to optimize a PDF for the web, step by step',
      intro:
        'Linearization reorders the file so an online viewer shows the first page from the first bytes.',
      steps: [
        {
          titre: 'Drop the PDF you will publish',
          texte:
            'Drag the file onto the drop area, or click to choose it. VellumPDF shows straight away whether it is already optimized for the web.',
        },
        {
          titre: 'Click “Optimize for the web”',
          texte:
            'qpdf, running in your browser, linearizes the file and compacts it losslessly.',
        },
        {
          titre: 'Download the optimized file',
          texte:
            'The summary compares the size before and after. Put this file online in place of the old one.',
        },
      ],
      note:
        'A password-protected PDF must be unlocked first: linearization rewrites the whole file.',
    },
    es: {
      titre: 'Cómo optimizar un PDF para la web, paso a paso',
      intro:
        'La linealización reordena el archivo para que un visor en línea muestre la primera página desde los primeros bytes.',
      steps: [
        {
          titre: 'Suelte el PDF que va a publicar',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para elegirlo. VellumPDF indica enseguida si ya está optimizado para la web.',
        },
        {
          titre: 'Haga clic en «Optimizar para la web»',
          texte:
            'qpdf, que se ejecuta en su navegador, linealiza el archivo y lo compacta sin pérdida.',
        },
        {
          titre: 'Descargue el archivo optimizado',
          texte:
            'El resumen compara el peso antes y después. Publique este archivo en lugar del antiguo.',
        },
      ],
      note:
        'Un PDF protegido con contraseña debe desbloquearse primero: la linealización reescribe todo el archivo.',
    },
    pt: {
      titre: 'Como otimizar um PDF para a web, passo a passo',
      intro:
        'A linearização reordena o arquivo para que um visualizador online mostre a primeira página desde os primeiros bytes.',
      steps: [
        {
          titre: 'Solte o PDF que vai publicar',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para escolhê-lo. O VellumPDF indica na hora se ele já está otimizado para a web.',
        },
        {
          titre: 'Clique em «Otimizar para a web»',
          texte:
            'O qpdf, executado no seu navegador, lineariza o arquivo e compacta-o sem perda.',
        },
        {
          titre: 'Baixe o arquivo otimizado',
          texte:
            'O resumo compara o tamanho antes e depois. Publique este arquivo no lugar do antigo.',
        },
      ],
      note:
        'Um PDF protegido por senha precisa ser desbloqueado primeiro: a linearização reescreve o arquivo inteiro.',
    },
    hi: {
      titre: 'PDF को वेब के लिए कैसे ऑप्टिमाइज़ करें, चरण-दर-चरण',
      intro:
        'लिनियराइज़ेशन फ़ाइल का क्रम बदलता है ताकि कोई ऑनलाइन रीडर पहले बाइटों से ही पहला पृष्ठ दिखा दे।',
      steps: [
        {
          titre: 'प्रकाशित करने वाली PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे चुनने के लिए क्लिक करें। VellumPDF तुरंत बता देता है कि वह पहले से वेब के लिए ऑप्टिमाइज़ है या नहीं।',
        },
        {
          titre: '“वेब के लिए ऑप्टिमाइज़ करें” पर क्लिक करें',
          texte:
            'आपके ब्राउज़र में चलने वाला qpdf फ़ाइल को लिनियराइज़ करता है और बिना किसी नुकसान के सघन कर देता है।',
        },
        {
          titre: 'ऑप्टिमाइज़ की गई फ़ाइल डाउनलोड करें',
          texte:
            'सारांश पहले और बाद के आकार की तुलना करता है। इस फ़ाइल को पुरानी की जगह ऑनलाइन रखें।',
        },
      ],
      note:
        'पासवर्ड से सुरक्षित PDF को पहले अनलॉक करना होगा: लिनियराइज़ेशन पूरी फ़ाइल को दोबारा लिखता है।',
    },
    ar: {
      titre: 'كيف تحسّن ملف PDF للويب، خطوة بخطوة',
      intro:
        'يعيد الخطّي ترتيب الملف حتى يعرض قارئ عبر الإنترنت الصفحة الأولى منذ البايتات الأولى.',
      steps: [
        {
          titre: 'أفلت ملف PDF المراد نشره',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاختياره. يبيّن VellumPDF فورًا ما إذا كان محسَّنًا للويب بالفعل.',
        },
        {
          titre: 'انقر على «تحسين للويب»',
          texte:
            'يجعل qpdf، المنفَّذ داخل متصفحك، بنية الملف خطية ويضغطه دون فقدان.',
        },
        {
          titre: 'نزّل الملف المحسَّن',
          texte:
            'تقارن الحصيلة الوزن قبل التحسين وبعده. ضع هذا الملف على الإنترنت بدل القديم.',
        },
      ],
      note:
        'يجب أولًا إزالة الحماية عن ملف PDF المحمي بكلمة مرور: فالجعل الخطّي يعيد كتابة الملف كله.',
    },
    th: {
      titre: 'วิธีปรับ PDF ให้เหมาะกับเว็บทีละขั้นตอน',
      intro:
        'การทำ Linearize จัดลำดับไฟล์ใหม่ เพื่อให้โปรแกรมอ่านออนไลน์แสดงหน้าแรกได้ตั้งแต่ไบต์แรก ๆ',
      steps: [
        {
          titre: 'วาง PDF ที่ต้องการเผยแพร่',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก VellumPDF แจ้งทันทีว่าไฟล์ถูกปรับให้เหมาะกับเว็บแล้วหรือไม่',
        },
        {
          titre: 'คลิก “ปรับให้เหมาะกับเว็บ”',
          texte:
            'qpdf ที่ทำงานในเบราว์เซอร์ของคุณ ทำ Linearize ไฟล์และบีบให้กะทัดรัดโดยไม่สูญเสียคุณภาพ',
        },
        {
          titre: 'ดาวน์โหลดไฟล์ที่ปรับแล้ว',
          texte:
            'สรุปเปรียบเทียบน้ำหนักก่อนและหลัง นำไฟล์นี้ขึ้นออนไลน์แทนไฟล์เก่า',
        },
      ],
      note:
        'PDF ที่ป้องกันด้วยรหัสผ่านต้องปลดล็อกก่อน เพราะการทำ Linearize เขียนไฟล์ทั้งไฟล์ใหม่',
    },
    ja: {
      titre: 'Web向けにPDFを最適化する手順',
      intro:
        '線形化は、オンラインのビューアーが、最初の数バイトから最初のページを表示できるよう、ファイルの並びを組み替えます。',
      steps: [
        {
          titre: '公開するPDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選択します。VellumPDFが、すでにWeb向けに最適化されているかどうかを、すぐに示します。',
        },
        {
          titre: '「Web向けに最適化」をクリックする',
          texte:
            'お使いのブラウザー内で動くqpdfが、ファイルを線形化し、劣化なしで圧縮します。',
        },
        {
          titre: '最適化されたファイルをダウンロードする',
          texte:
            '概要で、前後のサイズを比較できます。このファイルを、古いものの代わりに公開してください。',
        },
      ],
      note:
        'パスワードで保護されたPDFは、先にロックを解除する必要があります。線形化は、ファイル全体を書き直すためです。',
    },
    uk: {
      titre: 'Як оптимізувати PDF для вебу, крок за кроком',
      intro:
        'Лінеаризація переупорядковує файл так, щоб онлайн-переглядач показував першу сторінку вже з перших байтів.',
      steps: [
        {
          titre: 'Перетягніть PDF для публікації',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб його вибрати. VellumPDF одразу вказує, чи його вже оптимізовано для вебу.',
        },
        {
          titre: 'Натисніть «Оптимізувати для вебу»',
          texte:
            'qpdf, що виконується у Вашому браузері, лінеаризує файл і ущільнює його без втрат.',
        },
        {
          titre: 'Завантажте оптимізований файл',
          texte:
            'Підсумок порівнює вагу до й після. Розмістіть цей файл в інтернеті замість старого.',
        },
      ],
      note:
        'PDF, захищений паролем, треба спершу розблокувати: лінеаризація перезаписує весь файл.',
    },
    ko: {
      titre: 'PDF를 웹용으로 최적화하는 방법, 단계별 안내',
      intro:
        '선형화는 온라인 뷰어가 처음 받은 바이트부터 첫 페이지를 표시할 수 있도록 파일을 재정렬합니다.',
      steps: [
        {
          titre: '게시할 PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요. VellumPDF가 웹용으로 이미 최적화되어 있는지 바로 알려 줍니다.',
        },
        {
          titre: '「웹용으로 최적화」를 클릭하세요',
          texte:
            '브라우저에서 실행되는 qpdf가 파일을 선형화하고 손실 없이 압축합니다.',
        },
        {
          titre: '최적화된 파일을 내려받으세요',
          texte:
            '요약이 전후의 용량을 비교해 줍니다. 이 파일을 이전 파일 대신 게시하세요.',
        },
      ],
      note:
        '비밀번호로 보호된 PDF는 먼저 잠금을 해제해야 합니다. 선형화는 파일 전체를 다시 쓰기 때문입니다.',
    },
    ru: {
      titre: 'Как оптимизировать PDF для веб, шаг за шагом',
      intro:
        'Линеаризация переупорядочивает файл так, чтобы онлайн-программа просмотра показывала первую страницу уже с первых байтов.',
      steps: [
        {
          titre: 'Перетащите PDF для публикации',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. VellumPDF сразу сообщает, оптимизирован ли он уже для веб.',
        },
        {
          titre: 'Нажмите «Оптимизировать для веб»',
          texte:
            'qpdf, выполняемый в вашем браузере, линеаризует файл и уплотняет его без потерь.',
        },
        {
          titre: 'Скачайте оптимизированный файл',
          texte:
            'Итог сравнивает вес до и после. Разместите этот файл в интернете вместо прежнего.',
        },
      ],
      note:
        'PDF, защищённый паролем, нужно сначала разблокировать: линеаризация переписывает весь файл.',
    },
    zh: {
      titre: '如何为网页优化 PDF，一步一步来',
      intro:
        '线性化会重新排列文件，使在线阅读器在收到最初的几个字节时，就能显示第一页。',
      steps: [
        {
          titre: '放入要发布的 PDF',
          texte:
            '把文件拖入放置区，或点击选择它。VellumPDF 会立刻告诉您，它是否已经为网页优化过。',
        },
        {
          titre: '点击“为网页优化”',
          texte:
            '在您浏览器中运行的 qpdf，会对文件进行线性化，并无损地精简它。',
        },
        {
          titre: '下载优化后的文件',
          texte:
            '汇总会对比处理前后的大小。请用这个文件，替换线上原来的文件。',
        },
      ],
      note:
        '受密码保护的 PDF，必须先解除密码：线性化会重写整个文件。',
    },
    pl: {
      titre: 'Jak zoptymalizować plik PDF pod stronę internetową, krok po kroku',
      intro:
        'Linearyzacja porządkuje plik na nowo, aby przeglądarka online pokazywała pierwszą stronę już od pierwszych bajtów.',
      steps: [
        {
          titre: 'Upuść plik PDF, który chcesz opublikować',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać. VellumPDF od razu wskazuje, czy jest już zoptymalizowany pod stronę internetową.',
        },
        {
          titre: 'Kliknij „Zoptymalizuj pod stronę internetową”',
          texte:
            'Program qpdf, uruchomiony w Twojej przeglądarce, linearyzuje plik i kompresuje go bez strat.',
        },
        {
          titre: 'Pobierz zoptymalizowany plik',
          texte:
            'Podsumowanie porównuje rozmiar przed i po. Opublikuj ten plik zamiast starego.',
        },
      ],
      note:
        'Plik PDF zabezpieczony hasłem trzeba najpierw odblokować: linearyzacja przepisuje cały plik.',
    },
    tr: {
      titre: 'Bir PDF web için nasıl optimize edilir, adım adım',
      intro:
        'Doğrusallaştırma (linearization), çevrimiçi bir görüntüleyicinin ilk sayfayı daha ilk baytlardan göstermesi için dosyayı yeniden düzenler.',
      steps: [
        {
          titre: 'Yayınlayacağınız PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın. VellumPDF, dosyanın web için zaten optimize edilip edilmediğini hemen gösterir.',
        },
        {
          titre: '«Web için optimize et»e tıklayın',
          texte:
            'Tarayıcınızda çalışan qpdf, dosyayı doğrusallaştırır ve kayıpsız olarak sıkıştırır.',
        },
        {
          titre: 'Optimize edilmiş dosyayı indirin',
          texte:
            'Özet, öncesi ve sonrası boyutu karşılaştırır. Bu dosyayı eskisinin yerine yayınlayın.',
        },
      ],
      note:
        'Şifreyle korunan bir PDF’in önce kilidi açılmalıdır: doğrusallaştırma tüm dosyayı yeniden yazar.',
    },
    id: {
      titre: 'Cara mengoptimalkan PDF untuk web, langkah demi langkah',
      intro:
        'Linearisasi menyusun ulang berkas agar penampil daring menampilkan halaman pertama sejak byte pertama.',
      steps: [
        {
          titre: 'Letakkan PDF yang akan dipublikasikan',
          texte:
            'Seret berkas ke area penempatan, atau klik untuk memilihnya. VellumPDF langsung menunjukkan apakah berkas tersebut sudah dioptimalkan untuk web.',
        },
        {
          titre: 'Klik «Optimalkan untuk web»',
          texte:
            'qpdf, yang berjalan di peramban Anda, melinearisasi berkas dan memadatkannya tanpa kehilangan kualitas.',
        },
        {
          titre: 'Unduh berkas yang telah dioptimalkan',
          texte:
            'Ringkasan membandingkan ukuran sebelum dan sesudah. Publikasikan berkas ini menggantikan yang lama.',
        },
      ],
      note:
        'PDF yang dilindungi kata sandi harus dibuka kuncinya terlebih dahulu: linearisasi menulis ulang seluruh berkas.',
    },
    nl: {
      titre: 'Hoe u een PDF optimaliseert voor het web, stap voor stap',
      intro:
        'Linearisatie herordent het bestand zodat een online viewer de eerste pagina al vanaf de eerste bytes toont.',
      steps: [
        {
          titre: 'Sleep de PDF die u wilt publiceren hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te kiezen. VellumPDF geeft meteen aan of het al voor het web is geoptimaliseerd.',
        },
        {
          titre: 'Klik op «Optimaliseren voor het web»',
          texte:
            'Qpdf, uitgevoerd in uw browser, lineariseert het bestand en comprimeert het zonder verlies.',
        },
        {
          titre: 'Download het geoptimaliseerde bestand',
          texte:
            'De samenvatting vergelijkt de grootte voor en na. Publiceer dit bestand in plaats van het oude.',
        },
      ],
      note:
        'Een met wachtwoord beveiligde PDF moet eerst worden ontgrendeld: de linearisatie herschrijft het hele bestand.',
    },
    vi: {
      titre: 'Cách tối ưu hóa PDF cho web, từng bước',
      intro:
        'Việc tuyến tính hóa sắp xếp lại tệp để trình xem trực tuyến hiển thị trang đầu tiên ngay từ những byte đầu tiên.',
      steps: [
        {
          titre: 'Thả tệp PDF cần xuất bản vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để chọn. VellumPDF cho biết ngay liệu tệp đã được tối ưu hóa cho web hay chưa.',
        },
        {
          titre: 'Nhấp vào «Tối ưu hóa cho web»',
          texte:
            'qpdf, chạy ngay trong trình duyệt của bạn, tuyến tính hóa tệp và nén lại mà không mất chất lượng.',
        },
        {
          titre: 'Tải xuống tệp đã tối ưu hóa',
          texte:
            'Bản tổng kết so sánh dung lượng trước và sau. Hãy đăng tệp này lên thay cho tệp cũ.',
        },
      ],
      note:
        'Một tệp PDF được bảo vệ bằng mật khẩu phải được mở khóa trước: việc tuyến tính hóa viết lại toàn bộ tệp.',
    },
  },
  'pdf-vers-powerpoint': {
    fr: {
      titre: 'Comment convertir un PDF en PowerPoint, étape par étape',
      intro:
        'Chaque page choisie devient une diapositive au format de la page ; tout se calcule dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF',
          texte:
            'Glissez le fichier dans la zone de dépôt, ou cliquez pour le choisir. Son poids et son nombre de pages s’affichent.',
        },
        {
          titre: 'Choisissez les pages',
          texte:
            'Laissez le champ « Pages à convertir » vide pour tout convertir, tapez par exemple « 1-3, 5 », ou cliquez sur les vignettes.',
        },
        {
          titre: 'Réglez la netteté et les notes',
          texte:
            '« Standard » suffit pour un écran ; « Haute » pour une projection sur grand écran. La case « Texte des pages dans les notes », cochée par défaut, copie le texte de chaque page dans les notes du présentateur.',
        },
        {
          titre: 'Cliquez sur « Créer N diapositives »',
          texte:
            'Le fichier .pptx s’ouvre dans PowerPoint, Keynote, LibreOffice Impress ou Google Slides.',
        },
      ],
      note:
        'Les diapositives sont des images des pages : le texte ne se modifie pas dans la diapositive. Pour retravailler le texte, passez plutôt par « PDF vers Word ».',
    },
    de: {
      titre: 'PDF in PowerPoint umwandeln: Schritt für Schritt',
      intro:
        'Jede gewählte Seite wird zu einer Folie im Seitenformat; alles wird in Ihrem Browser berechnet.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab',
          texte:
            'Ziehen Sie die Datei in das Ablagefeld oder klicken Sie, um sie auszuwählen. Grösse und Seitenzahl werden angezeigt.',
        },
        {
          titre: 'Wählen Sie die Seiten',
          texte:
            'Lassen Sie das Feld «Umzuwandelnde Seiten» leer, um alles umzuwandeln, tippen Sie zum Beispiel «1-3, 5», oder klicken Sie auf die Vorschaubilder.',
        },
        {
          titre: 'Legen Sie Schärfe und Notizen fest',
          texte:
            '«Standard» genügt für einen Bildschirm; «Hoch» für die Projektion auf grosser Leinwand. Das standardmässig aktivierte Feld «Seitentext in den Notizen» kopiert den Text jeder Seite in die Referentennotizen.',
        },
        {
          titre: 'Klicken Sie auf «N Folien erstellen»',
          texte:
            'Die .pptx-Datei öffnet sich in PowerPoint, Keynote, LibreOffice Impress oder Google Slides.',
        },
      ],
      note:
        'Die Folien sind Bilder der Seiten: Der Text lässt sich auf der Folie nicht bearbeiten. Um den Text zu überarbeiten, nutzen Sie besser «PDF in Word».',
    },
    it: {
      titre: 'Come convertire un PDF in PowerPoint, passo dopo passo',
      intro:
        'Ogni pagina scelta diventa una diapositiva nel formato della pagina; tutto viene calcolato nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF',
          texte:
            'Trascini il file nell’area di deposito, oppure clicchi per sceglierlo. Compaiono peso e numero di pagine.',
        },
        {
          titre: 'Scelga le pagine',
          texte:
            'Lasci vuoto il campo «Pagine da convertire» per convertire tutto, scriva per esempio «1-3, 5», oppure clicchi sulle miniature.',
        },
        {
          titre: 'Regoli nitidezza e note',
          texte:
            '«Standard» basta per uno schermo; «Alta» per una proiezione su grande schermo. La casella «Testo delle pagine nelle note», attiva di default, copia il testo di ogni pagina nelle note del relatore.',
        },
        {
          titre: 'Clicchi su «Creare N diapositive»',
          texte:
            'Il file .pptx si apre in PowerPoint, Keynote, LibreOffice Impress o Google Slides.',
        },
      ],
      note:
        'Le diapositive sono immagini delle pagine: il testo non si modifica nella diapositiva. Per rielaborare il testo, usi piuttosto «PDF in Word».',
    },
    en: {
      titre: 'How to convert a PDF to PowerPoint, step by step',
      intro:
        'Each chosen page becomes a slide in the page’s format; everything is computed in your browser.',
      steps: [
        {
          titre: 'Drop the PDF',
          texte:
            'Drag the file onto the drop area, or click to choose it. Its size and page count appear.',
        },
        {
          titre: 'Choose the pages',
          texte:
            'Leave the “Pages to convert” field blank to convert everything, type for example “1-3, 5”, or click the thumbnails.',
        },
        {
          titre: 'Set sharpness and notes',
          texte:
            '“Standard” is enough for a screen; “High” for projecting on a large screen. The “Page text in the notes” box, ticked by default, copies each page’s text into the speaker notes.',
        },
        {
          titre: 'Click “Create N slides”',
          texte:
            'The .pptx file opens in PowerPoint, Keynote, LibreOffice Impress or Google Slides.',
        },
      ],
      note:
        'The slides are images of the pages: the text cannot be edited on the slide. To rework the text, use “PDF to Word” instead.',
    },
    es: {
      titre: 'Cómo convertir un PDF a PowerPoint, paso a paso',
      intro:
        'Cada página elegida se convierte en una diapositiva con el formato de la página; todo se calcula en su navegador.',
      steps: [
        {
          titre: 'Suelte el PDF',
          texte:
            'Arrastre el archivo a la zona de depósito, o haga clic para elegirlo. Aparecen su peso y su número de páginas.',
        },
        {
          titre: 'Elija las páginas',
          texte:
            'Deje vacío el campo «Páginas que convertir» para convertirlo todo, escriba por ejemplo «1-3, 5», o haga clic en las miniaturas.',
        },
        {
          titre: 'Ajuste la nitidez y las notas',
          texte:
            '«Estándar» basta para una pantalla; «Alta» para proyectar en pantalla grande. La casilla «Texto de las páginas en las notas», marcada por defecto, copia el texto de cada página en las notas del orador.',
        },
        {
          titre: 'Haga clic en «Crear N diapositivas»',
          texte:
            'El archivo .pptx se abre en PowerPoint, Keynote, LibreOffice Impress o Google Slides.',
        },
      ],
      note:
        'Las diapositivas son imágenes de las páginas: el texto no se edita en la diapositiva. Para retocar el texto, use mejor «PDF a Word».',
    },
    pt: {
      titre: 'Como converter um PDF em PowerPoint, passo a passo',
      intro:
        'Cada página escolhida vira um slide no formato da página; tudo é calculado no seu navegador.',
      steps: [
        {
          titre: 'Solte o PDF',
          texte:
            'Arraste o arquivo para a zona de depósito, ou clique para escolhê-lo. Aparecem o tamanho e o número de páginas.',
        },
        {
          titre: 'Escolha as páginas',
          texte:
            'Deixe o campo «Páginas a converter» vazio para converter tudo, escreva por exemplo «1-3, 5», ou clique nas miniaturas.',
        },
        {
          titre: 'Ajuste a nitidez e as anotações',
          texte:
            '«Padrão» basta para uma tela; «Alta» para projetar em tela grande. A caixa «Texto das páginas nas anotações», marcada por padrão, copia o texto de cada página nas anotações do apresentador.',
        },
        {
          titre: 'Clique em «Criar N slides»',
          texte:
            'O arquivo .pptx abre no PowerPoint, Keynote, LibreOffice Impress ou Google Slides.',
        },
      ],
      note:
        'Os slides são imagens das páginas: o texto não se edita no slide. Para retrabalhar o texto, use antes «PDF para Word».',
    },
    hi: {
      titre: 'PDF को PowerPoint में कैसे बदलें, चरण-दर-चरण',
      intro:
        'चुना गया हर पृष्ठ पृष्ठ के आकार की एक स्लाइड बन जाता है; सब कुछ आपके ब्राउज़र में तैयार होता है।',
      steps: [
        {
          titre: 'PDF छोड़ें',
          texte:
            'फ़ाइल को छोड़ने वाले क्षेत्र में खींचें, या उसे चुनने के लिए क्लिक करें। उसका आकार और पृष्ठों की संख्या दिखाई देती है।',
        },
        {
          titre: 'पृष्ठ चुनें',
          texte:
            'सब कुछ बदलने के लिए “बदलने वाले पृष्ठ” को खाली छोड़ें, या जैसे “1-3, 5” लिखें, या थंबनेल पर क्लिक करें।',
        },
        {
          titre: 'स्पष्टता और नोट्स तय करें',
          texte:
            'स्क्रीन के लिए “सामान्य” काफ़ी है; बड़ी स्क्रीन पर दिखाने के लिए “उच्च”। “पृष्ठों का टेक्स्ट नोट्स में” वाला खाना, जो डिफ़ॉल्ट रूप से चुना रहता है, हर पृष्ठ का टेक्स्ट प्रस्तुतकर्ता के नोट्स में कॉपी करता है।',
        },
        {
          titre: '“N स्लाइड बनाएँ” पर क्लिक करें',
          texte:
            '.pptx फ़ाइल PowerPoint, Keynote, LibreOffice Impress या Google Slides में खुलती है।',
        },
      ],
      note:
        'स्लाइडें पृष्ठों की इमेज हैं: स्लाइड में टेक्स्ट बदला नहीं जाता। टेक्स्ट पर दोबारा काम करने के लिए “PDF से Word” का रास्ता लें।',
    },
    ar: {
      titre: 'كيف تحوّل ملف PDF إلى PowerPoint، خطوة بخطوة',
      intro:
        'تصبح كل صفحة مختارة شريحة بمقاس الصفحة؛ ويُحسب كل شيء في متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF',
          texte:
            'اسحب الملف إلى منطقة الإفلات، أو انقر لاختياره. يظهر وزنه وعدد صفحاته.',
        },
        {
          titre: 'اختر الصفحات',
          texte:
            'اترك الحقل «الصفحات المراد تحويلها» فارغًا لتحويل كل شيء، أو اكتب مثلًا «1-3, 5»، أو انقر على الصور المصغّرة.',
        },
        {
          titre: 'اضبط الوضوح والملاحظات',
          texte:
            'يكفي «قياسي» للشاشة؛ و«عالٍ» للعرض على شاشة كبيرة. وتنسخ الخانة «نص الصفحات في الملاحظات»، المحدَّدة افتراضيًا، نص كل صفحة إلى ملاحظات المقدِّم.',
        },
        {
          titre: 'انقر على «إنشاء N شرائح»',
          texte:
            'يُفتح ملف .pptx في PowerPoint أو Keynote أو LibreOffice Impress أو Google Slides.',
        },
      ],
      note:
        'الشرائح صور للصفحات: فلا يُعدَّل النص داخل الشريحة. ولإعادة العمل على النص، مرّ بدلًا من ذلك عبر «PDF إلى Word».',
    },
    th: {
      titre: 'วิธีแปลง PDF เป็น PowerPoint ทีละขั้นตอน',
      intro:
        'แต่ละหน้าที่เลือกกลายเป็นสไลด์ตามขนาดหน้า ทุกอย่างคำนวณในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF',
          texte:
            'ลากไฟล์มาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก น้ำหนักและจำนวนหน้าจะแสดง',
        },
        {
          titre: 'เลือกหน้า',
          texte:
            'เว้นช่อง “หน้าที่ต้องการแปลง” ว่างเพื่อแปลงทั้งหมด พิมพ์เช่น “1-3, 5” หรือคลิกที่ภาพขนาดย่อ',
        },
        {
          titre: 'ตั้งค่าความคมชัดและบันทึกย่อ',
          texte:
            '“มาตรฐาน” เพียงพอสำหรับหน้าจอ “สูง” สำหรับการฉายบนจอใหญ่ ช่อง “ข้อความของหน้าในบันทึกย่อ” ซึ่งเลือกไว้ตามค่าเริ่มต้น คัดลอกข้อความของแต่ละหน้าไปไว้ในบันทึกย่อของผู้นำเสนอ',
        },
        {
          titre: 'คลิก “สร้าง N สไลด์”',
          texte:
            'ไฟล์ .pptx เปิดได้ใน PowerPoint, Keynote, LibreOffice Impress หรือ Google Slides',
        },
      ],
      note:
        'สไลด์เป็นรูปภาพของหน้า ข้อความจึงแก้ไขในสไลด์ไม่ได้ หากต้องการแก้ไขข้อความ ให้ใช้ “PDF เป็น Word” แทน',
    },
    ja: {
      titre: 'PDFをPowerPointに変換する手順',
      intro:
        '選んだ各ページが、ページと同じ形式のスライドになります。すべてお使いのブラウザー内で計算されます。',
      steps: [
        {
          titre: 'PDFをドロップする',
          texte:
            'ファイルをドロップ領域にドラッグするか、クリックして選択します。サイズとページ数が表示されます。',
        },
        {
          titre: 'ページを選ぶ',
          texte:
            '「変換するページ」を空欄にするとすべてを変換します。たとえば「1-3, 5」と入力するか、サムネイルをクリックして選びます。',
        },
        {
          titre: '鮮明さとノートを調整する',
          texte:
            '画面で見るなら「標準」で十分です。大きなスクリーンに投影するなら「高」です。「ページのテキストをノートに入れる」のチェックは、既定でオンになっており、各ページのテキストを、発表者ノートにコピーします。',
        },
        {
          titre: '「N枚のスライドを作成」をクリックする',
          texte:
            '.pptxファイルは、PowerPoint、Keynote、LibreOffice Impress、Googleスライドで開けます。',
        },
      ],
      note:
        'スライドは、ページの画像です。スライド上でテキストを編集することはできません。テキストを直したいときは、先に「PDFをWordに変換」を使ってください。',
    },
    uk: {
      titre: 'Як конвертувати PDF у PowerPoint, крок за кроком',
      intro:
        'Кожна обрана сторінка стає слайдом у форматі сторінки; усе обчислюється у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF',
          texte:
            'Перетягніть файл у зону перетягування або натисніть, щоб його вибрати. Показуються його вага й кількість сторінок.',
        },
        {
          titre: 'Оберіть сторінки',
          texte:
            'Залиште поле «Сторінки для конвертації» порожнім, щоб конвертувати все, введіть, наприклад, «1-3, 5» або натискайте на мініатюри.',
        },
        {
          titre: 'Налаштуйте чіткість і нотатки',
          texte:
            '«Стандартна» достатня для екрана; «Висока» для показу на великому екрані. Прапорець «Текст сторінок у нотатках», позначений за замовчуванням, копіює текст кожної сторінки в нотатки доповідача.',
        },
        {
          titre: 'Натисніть «Створити N слайдів»',
          texte:
            'Файл .pptx відкривається в PowerPoint, Keynote, LibreOffice Impress чи Google Slides.',
        },
      ],
      note:
        'Слайди — це зображення сторінок: текст на слайді не редагується. Щоб доопрацювати текст, скористайтеся «PDF у Word».',
    },
    ko: {
      titre: 'PDF를 PowerPoint로 변환하는 방법, 단계별 안내',
      intro:
        '선택한 각 페이지가 페이지 크기의 슬라이드가 됩니다. 모든 계산은 사용자의 브라우저에서 이루어집니다.',
      steps: [
        {
          titre: 'PDF를 놓으세요',
          texte:
            '파일을 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요. 용량과 페이지 수가 나타납니다.',
        },
        {
          titre: '페이지를 선택하세요',
          texte:
            '「변환할 페이지」 입력란을 비워 두면 전체가 변환되고, 예를 들어 「1-3, 5」처럼 입력하거나 축소판을 클릭할 수도 있습니다.',
        },
        {
          titre: '선명도와 노트를 조정하세요',
          texte:
            '화면에는 「표준」이면 충분하고, 대형 화면에 투사하려면 「높음」입니다. 기본으로 선택되어 있는 「페이지 텍스트를 노트에 넣기」 체크 박스는 각 페이지의 텍스트를 발표자 노트에 복사합니다.',
        },
        {
          titre: '「슬라이드 N개 만들기」를 클릭하세요',
          texte:
            '.pptx 파일은 PowerPoint, Keynote, LibreOffice Impress, Google Slides에서 열립니다.',
        },
      ],
      note:
        '슬라이드는 페이지의 이미지이므로 슬라이드에서 텍스트를 편집할 수 없습니다. 텍스트를 다시 손보려면 「PDF를 Word로」를 사용하세요.',
    },
    ru: {
      titre: 'Как преобразовать PDF в PowerPoint, шаг за шагом',
      intro:
        'Каждая выбранная страница становится слайдом в формате страницы; всё вычисляется в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF',
          texte:
            'Перетащите файл в область загрузки или нажмите, чтобы выбрать его. Его вес и число страниц отображаются.',
        },
        {
          titre: 'Выберите страницы',
          texte:
            'Оставьте поле «Страницы для преобразования» пустым, чтобы преобразовать всё, введите, например, «1-3, 5» или нажмите на миниатюры.',
        },
        {
          titre: 'Настройте чёткость и заметки',
          texte:
            '«Стандартная» достаточна для экрана; «Высокая» — для показа на большом экране. Флажок «Текст страниц в заметках», по умолчанию отмеченный, копирует текст каждой страницы в заметки докладчика.',
        },
        {
          titre: 'Нажмите «Создать N слайдов»',
          texte:
            'Файл .pptx открывается в PowerPoint, Keynote, LibreOffice Impress или Google Slides.',
        },
      ],
      note:
        'Слайды — это изображения страниц: текст на слайде не изменяется. Чтобы дорабатывать текст, воспользуйтесь лучше инструментом «PDF в Word».',
    },
    zh: {
      titre: '如何把 PDF 转换为 PowerPoint，一步一步来',
      intro:
        '所选的每一页，都会变成与该页尺寸一致的幻灯片；一切都在您的浏览器中计算。',
      steps: [
        {
          titre: '放入 PDF',
          texte:
            '把文件拖入放置区，或点击选择它。文件大小和页数会显示出来。',
        },
        {
          titre: '选择页面',
          texte:
            '“要转换的页面”留空表示全部转换，也可以输入例如“1-3, 5”，或者点击缩略图。',
        },
        {
          titre: '设置清晰度和备注',
          texte:
            '“标准”足够在屏幕上使用；“高”适合在大屏幕上放映。“把页面文字放入备注”这一选项默认已勾选，它会把每一页的文字复制到演讲者备注中。',
        },
        {
          titre: '点击“创建 N 张幻灯片”',
          texte:
            '.pptx 文件可以在 PowerPoint、Keynote、LibreOffice Impress 或 Google Slides 中打开。',
        },
      ],
      note:
        '幻灯片是页面的图像：幻灯片中的文字不能修改。如果要重新编辑文字，请改用“PDF 转 Word”。',
    },
    pl: {
      titre: 'Jak przekonwertować plik PDF na PowerPoint, krok po kroku',
      intro:
        'Każda wybrana strona staje się slajdem w formacie strony; wszystko jest obliczane w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Upuść plik PDF',
          texte:
            'Przeciągnij plik do strefy upuszczania albo kliknij, aby go wybrać. Pojawiają się rozmiar i liczba stron.',
        },
        {
          titre: 'Wybierz strony',
          texte:
            'Zostaw pole „Strony do przekonwertowania” puste, aby przekonwertować wszystko, wpisz na przykład „1-3, 5”, albo kliknij miniatury.',
        },
        {
          titre: 'Dostosuj ostrość i notatki',
          texte:
            '„Standardowa” wystarcza na ekran; „Wysoka” do wyświetlania na dużym ekranie. Pole „Tekst stron w notatkach”, domyślnie zaznaczone, kopiuje tekst każdej strony do notatek prelegenta.',
        },
        {
          titre: 'Kliknij „Utwórz N slajdów”',
          texte:
            'Plik .pptx otwiera się w PowerPoint, Keynote, LibreOffice Impress lub Google Slides.',
        },
      ],
      note:
        'Slajdy są obrazami stron: tekstu nie da się edytować na slajdzie. Aby przerobić tekst, użyj wcześniej „PDF na Word”.',
    },
    tr: {
      titre: 'Bir PDF PowerPoint’e nasıl dönüştürülür, adım adım',
      intro:
        'Seçilen her sayfa, sayfanın biçiminde bir slayt hâline gelir; her şey tarayıcınızda hesaplanır.',
      steps: [
        {
          titre: 'PDF’i bırakın',
          texte:
            'Dosyayı bırakma alanına sürükleyin veya seçmek için tıklayın. Boyutu ve sayfa sayısı görüntülenir.',
        },
        {
          titre: 'Sayfaları seçin',
          texte:
            'Her şeyi dönüştürmek için «Dönüştürülecek sayfalar» alanını boş bırakın, örneğin «1-3, 5» yazın veya küçük resimlere tıklayın.',
        },
        {
          titre: 'Netliği ve notları ayarlayın',
          texte:
            'Bir ekran için «Standart» yeterlidir; büyük ekrana yansıtma için «Yüksek» seçin. Varsayılan olarak işaretli olan «Sayfa metnini notlara ekle» kutusu, her sayfanın metnini sunum notlarına kopyalar.',
        },
        {
          titre: '«N slayt oluştur»a tıklayın',
          texte:
            '.pptx dosyası PowerPoint, Keynote, LibreOffice Impress veya Google Slides’ta açılır.',
        },
      ],
      note:
        'Slaytlar sayfaların görüntüleridir: metin slayt üzerinde düzenlenemez. Metni yeniden düzenlemek için «PDF’ten Word’e» aracını kullanın.',
    },
    id: {
      titre: 'Cara mengonversi PDF ke PowerPoint, langkah demi langkah',
      intro:
        'Setiap halaman yang dipilih menjadi slide dengan format halaman tersebut; semuanya dihitung di peramban Anda.',
      steps: [
        {
          titre: 'Letakkan PDF',
          texte:
            'Seret berkas ke area penempatan, atau klik untuk memilihnya. Ukuran dan jumlah halamannya ditampilkan.',
        },
        {
          titre: 'Pilih halaman',
          texte:
            'Biarkan kolom «Halaman yang akan dikonversi» kosong untuk mengonversi semuanya, ketik misalnya «1-3, 5», atau klik gambar mininya.',
        },
        {
          titre: 'Atur ketajaman dan catatan',
          texte:
            '«Standar» sudah cukup untuk layar; «Tinggi» untuk proyeksi di layar besar. Kotak centang «Teks halaman dalam catatan», yang tercentang secara bawaan, menyalin teks setiap halaman ke dalam catatan presenter.',
        },
        {
          titre: 'Klik «Buat N slide»',
          texte:
            'Berkas .pptx terbuka di PowerPoint, Keynote, LibreOffice Impress, atau Google Slides.',
        },
      ],
      note:
        'Slide berupa gambar dari halaman: teksnya tidak dapat diubah di dalam slide. Untuk mengolah kembali teksnya, gunakan «PDF ke Word».',
    },
    nl: {
      titre: 'Hoe u een PDF omzet in PowerPoint, stap voor stap',
      intro:
        'Elke gekozen pagina wordt een dia in het paginaformaat; alles wordt in uw browser berekend.',
      steps: [
        {
          titre: 'Sleep de PDF hierheen',
          texte:
            'Sleep het bestand naar het invoervak, of klik om het te kiezen. De grootte en het aantal pagina’s verschijnen.',
        },
        {
          titre: 'Kies de pagina’s',
          texte:
            'Laat het veld «Om te zetten pagina’s» leeg om alles om te zetten, typ bijvoorbeeld «1-3, 5», of klik op de miniaturen.',
        },
        {
          titre: 'Pas de scherpte en de aantekeningen aan',
          texte:
            '«Standaard» volstaat voor een scherm; «Hoog» voor projectie op een groot scherm. Het vakje «Paginatekst in de aantekeningen», standaard aangevinkt, kopieert de tekst van elke pagina naar de sprekersnotities.',
        },
        {
          titre: 'Klik op «N dia’s maken»',
          texte:
            'Het .pptx-bestand opent in PowerPoint, Keynote, LibreOffice Impress of Google Slides.',
        },
      ],
      note:
        'De dia’s zijn afbeeldingen van de pagina’s: de tekst kan niet op de dia zelf worden bewerkt. Gebruik voor het herwerken van de tekst eerst «PDF naar Word».',
    },
    vi: {
      titre: 'Cách chuyển PDF sang PowerPoint, từng bước',
      intro:
        'Mỗi trang được chọn trở thành một trang chiếu theo đúng khổ trang; mọi thứ được tính toán ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Thả tệp PDF vào',
          texte:
            'Kéo tệp vào khu vực thả, hoặc nhấp để chọn. Dung lượng và số trang sẽ hiển thị.',
        },
        {
          titre: 'Chọn các trang',
          texte:
            'Để trống ô «Các trang cần chuyển đổi» để chuyển tất cả, hoặc nhập ví dụ «1-3, 5», hay nhấp vào các hình thu nhỏ.',
        },
        {
          titre: 'Chỉnh độ nét và ghi chú',
          texte:
            '«Tiêu chuẩn» đủ dùng cho màn hình; «Cao» dành cho trình chiếu trên màn hình lớn. Ô «Văn bản của trang trong ghi chú», được chọn sẵn theo mặc định, sao chép văn bản của mỗi trang vào phần ghi chú của người thuyết trình.',
        },
        {
          titre: 'Nhấp vào «Tạo N trang chiếu»',
          texte:
            'Tệp .pptx mở được trong PowerPoint, Keynote, LibreOffice Impress hoặc Google Slides.',
        },
      ],
      note:
        'Các trang chiếu là hình ảnh của các trang: văn bản không thể chỉnh sửa trên trang chiếu. Để chỉnh sửa văn bản, hãy dùng «PDF sang Word» thay thế.',
    },
  },
  'qr-facture': {
    fr: {
      titre: 'Comment créer une QR-facture suisse, étape par étape',
      intro:
        'La section paiement suit les Swiss Payment Standards ; vos coordonnées bancaires restent sur votre appareil.',
      steps: [
        {
          titre: 'Choisissez l’usage',
          texte:
            '« Créer une QR-facture » produit une page A4 avec le justificatif en bas ; « L’ajouter à ma facture PDF » l’ajoute à une facture existante, sur une nouvelle page ou en bas de la dernière.',
        },
        {
          titre: 'Indiquez votre compte et votre adresse',
          texte:
            'Saisissez l’IBAN ou le QR-IBAN, puis le nom, la rue, le numéro, le NPA, la localité et le pays. « Mémoriser mes coordonnées sur cet appareil » les garde pour la prochaine facture, dans ce navigateur seulement.',
        },
        {
          titre: 'Ajoutez le montant et la référence',
          texte:
            'Le montant est facultatif. Avec un QR-IBAN, une référence QR de 27 chiffres est obligatoire : tapez votre numéro de facture et cliquez sur « Générer la référence ». Avec un IBAN ordinaire, la référence « RF… » est facultative.',
        },
        {
          titre: 'Cliquez sur « Créer la QR-facture »',
          texte:
            'Si un champ ne respecte pas la norme, la liste des corrections s’affiche avant toute création.',
        },
      ],
      note:
        'Avant un premier envoi en nombre, scannez un justificatif avec l’application de votre banque : c’est le contrôle qui fait foi.',
    },
    de: {
      titre: 'Schweizer QR-Rechnung erstellen: Schritt für Schritt',
      intro:
        'Der Zahlteil folgt den Swiss Payment Standards; Ihre Bankangaben bleiben auf Ihrem Gerät.',
      steps: [
        {
          titre: 'Wählen Sie die Verwendung',
          texte:
            '«QR-Rechnung erstellen» erzeugt eine A4-Seite mit dem Beleg unten; «Zu meiner PDF-Rechnung hinzufügen» fügt ihn einer bestehenden Rechnung hinzu, auf einer neuen Seite oder unten auf der letzten.',
        },
        {
          titre: 'Geben Sie Konto und Adresse an',
          texte:
            'Erfassen Sie die IBAN oder QR-IBAN, dann Name, Strasse, Nummer, PLZ, Ort und Land. «Meine Angaben auf diesem Gerät speichern» behält sie für die nächste Rechnung, nur in diesem Browser.',
        },
        {
          titre: 'Ergänzen Sie Betrag und Referenz',
          texte:
            'Der Betrag ist optional. Mit einer QR-IBAN ist eine QR-Referenz mit 27 Ziffern Pflicht: Tippen Sie Ihre Rechnungsnummer ein und klicken Sie auf «Referenz erzeugen». Mit einer gewöhnlichen IBAN ist die Referenz «RF…» optional.',
        },
        {
          titre: 'Klicken Sie auf «QR-Rechnung erstellen»',
          texte:
            'Entspricht ein Feld nicht der Norm, erscheint die Liste der Korrekturen, bevor etwas erstellt wird.',
        },
      ],
      note:
        'Scannen Sie vor einem ersten Massenversand einen Beleg mit der App Ihrer Bank: Diese Prüfung ist massgebend.',
    },
    it: {
      titre: 'Come creare una QR-fattura svizzera, passo dopo passo',
      intro:
        'La sezione pagamento segue gli Swiss Payment Standards; i Suoi dati bancari restano sul Suo dispositivo.',
      steps: [
        {
          titre: 'Scelga l’uso',
          texte:
            '«Creare una QR-fattura» produce una pagina A4 con la ricevuta in basso; «Aggiungerla alla mia fattura PDF» la aggiunge a una fattura esistente, su una nuova pagina o in fondo all’ultima.',
        },
        {
          titre: 'Indichi conto e indirizzo',
          texte:
            'Inserisca l’IBAN o il QR-IBAN, poi nome, via, numero, NPA, località e paese. «Memorizzare i miei dati su questo dispositivo» li conserva per la prossima fattura, solo in questo browser.',
        },
        {
          titre: 'Aggiunga importo e riferimento',
          texte:
            'L’importo è facoltativo. Con un QR-IBAN è obbligatorio un riferimento QR di 27 cifre: scriva il numero della fattura e clicchi su «Generare il riferimento». Con un IBAN ordinario il riferimento «RF…» è facoltativo.',
        },
        {
          titre: 'Clicchi su «Creare la QR-fattura»',
          texte:
            'Se un campo non rispetta la norma, l’elenco delle correzioni compare prima di qualsiasi creazione.',
        },
      ],
      note:
        'Prima di un primo invio in serie, scansioni una ricevuta con l’app della Sua banca: è il controllo che fa fede.',
    },
    en: {
      titre: 'How to create a Swiss QR-bill, step by step',
      intro:
        'The payment part follows the Swiss Payment Standards; your bank details stay on your device.',
      steps: [
        {
          titre: 'Choose what you need',
          texte:
            '“Create a QR-bill” produces an A4 page with the slip at the bottom; “Add it to my PDF invoice” adds it to an existing invoice, on a new page or at the bottom of the last one.',
        },
        {
          titre: 'Enter your account and address',
          texte:
            'Type the IBAN or QR-IBAN, then the name, street, number, postcode, town and country. “Remember my details on this device” keeps them for the next invoice, in this browser only.',
        },
        {
          titre: 'Add the amount and the reference',
          texte:
            'The amount is optional. With a QR-IBAN, a 27-digit QR reference is required: type your invoice number and click “Generate the reference”. With an ordinary IBAN, the “RF…” reference is optional.',
        },
        {
          titre: 'Click “Create the QR-bill”',
          texte:
            'If a field does not meet the standard, the list of corrections appears before anything is created.',
        },
      ],
      note:
        'Before a first bulk mailing, scan a slip with your bank’s app: that is the check that counts.',
    },
    es: {
      titre: 'Cómo crear una factura QR suiza, paso a paso',
      intro:
        'La sección de pago sigue los Swiss Payment Standards; sus datos bancarios se quedan en su dispositivo.',
      steps: [
        {
          titre: 'Elija el uso',
          texte:
            '«Crear una factura QR» produce una página A4 con el justificante abajo; «Añadirla a mi factura PDF» la añade a una factura existente, en una página nueva o al pie de la última.',
        },
        {
          titre: 'Indique su cuenta y su dirección',
          texte:
            'Escriba el IBAN o el QR-IBAN, luego el nombre, la calle, el número, el código postal, la localidad y el país. «Recordar mis datos en este dispositivo» los guarda para la próxima factura, solo en este navegador.',
        },
        {
          titre: 'Añada el importe y la referencia',
          texte:
            'El importe es opcional. Con un QR-IBAN es obligatoria una referencia QR de 27 cifras: escriba su número de factura y haga clic en «Generar la referencia». Con un IBAN ordinario, la referencia «RF…» es opcional.',
        },
        {
          titre: 'Haga clic en «Crear la factura QR»',
          texte:
            'Si un campo no cumple la norma, aparece la lista de correcciones antes de crear nada.',
        },
      ],
      note:
        'Antes de un primer envío masivo, escanee un justificante con la aplicación de su banco: es el control que cuenta.',
    },
    pt: {
      titre: 'Como criar uma fatura QR suíça, passo a passo',
      intro:
        'A secção de pagamento segue os Swiss Payment Standards; os seus dados bancários ficam no seu dispositivo.',
      steps: [
        {
          titre: 'Escolha o uso',
          texte:
            '«Criar uma fatura QR» produz uma página A4 com o comprovativo em baixo; «Acrescentá-la à minha fatura PDF» junta-o a uma fatura existente, numa página nova ou no rodapé da última.',
        },
        {
          titre: 'Indique a conta e o endereço',
          texte:
            'Escreva o IBAN ou o QR-IBAN, depois o nome, a rua, o número, o código postal, a localidade e o país. «Guardar os meus dados neste dispositivo» mantém-nos para a próxima fatura, só neste navegador.',
        },
        {
          titre: 'Acrescente o valor e a referência',
          texte:
            'O valor é opcional. Com um QR-IBAN é obrigatória uma referência QR de 27 dígitos: escreva o número da fatura e clique em «Gerar a referência». Com um IBAN comum, a referência «RF…» é opcional.',
        },
        {
          titre: 'Clique em «Criar a fatura QR»',
          texte:
            'Se um campo não cumprir a norma, a lista de correções aparece antes de criar o que quer que seja.',
        },
      ],
      note:
        'Antes de um primeiro envio em massa, digitalize um comprovativo com a aplicação do seu banco: é o controlo que conta.',
    },
    hi: {
      titre: 'स्विस QR-बिल कैसे बनाएँ, चरण-दर-चरण',
      intro:
        'भुगतान भाग Swiss Payment Standards का पालन करता है; आपका बैंक विवरण आपके डिवाइस पर ही रहता है।',
      steps: [
        {
          titre: 'उपयोग चुनें',
          texte:
            '“QR-बिल बनाएँ” नीचे रसीद के साथ एक A4 पृष्ठ बनाता है; “इसे मेरे PDF बिल में जोड़ें” उसे किसी मौजूदा बिल में जोड़ता है, नए पृष्ठ पर या आख़िरी पृष्ठ के नीचे।',
        },
        {
          titre: 'अपना खाता और पता बताएँ',
          texte:
            'IBAN या QR-IBAN लिखें, फिर नाम, सड़क, नंबर, पिन कोड, शहर और देश। “मेरा विवरण इस डिवाइस पर याद रखें” उन्हें अगले बिल के लिए रखता है, सिर्फ़ इसी ब्राउज़र में।',
        },
        {
          titre: 'राशि और संदर्भ जोड़ें',
          texte:
            'राशि वैकल्पिक है। QR-IBAN के साथ 27 अंकों का QR संदर्भ अनिवार्य है: अपना बिल नंबर लिखें और “संदर्भ बनाएँ” पर क्लिक करें। सामान्य IBAN के साथ “RF…” संदर्भ वैकल्पिक है।',
        },
        {
          titre: '“QR-बिल बनाएँ” पर क्लिक करें',
          texte:
            'अगर कोई फ़ील्ड मानक का पालन नहीं करता, तो कुछ भी बनने से पहले सुधारों की सूची दिखाई देती है।',
        },
      ],
      note:
        'थोक में पहली बार भेजने से पहले, किसी रसीद को अपने बैंक के ऐप से स्कैन करें: वही जाँच मान्य है।',
    },
    ar: {
      titre: 'كيف تنشئ فاتورة QR سويسرية، خطوة بخطوة',
      intro:
        'يتبع قسم الدفع المعايير السويسرية للمدفوعات (Swiss Payment Standards)؛ وتبقى بياناتك المصرفية على جهازك.',
      steps: [
        {
          titre: 'اختر الاستخدام',
          texte:
            'ينتج «إنشاء فاتورة QR» صفحة A4 بالإيصال في أسفلها؛ ويضيفها «إضافتها إلى فاتورتي بصيغة PDF» إلى فاتورة موجودة، على صفحة جديدة أو في أسفل الصفحة الأخيرة.',
        },
        {
          titre: 'أدخل حسابك وعنوانك',
          texte:
            'أدخل IBAN أو QR-IBAN، ثم الاسم والشارع والرقم والرمز البريدي والبلدة والبلد. ويحتفظ «حفظ بياناتي على هذا الجهاز» بها للفاتورة التالية، في هذا المتصفح فقط.',
        },
        {
          titre: 'أضف المبلغ والمرجع',
          texte:
            'المبلغ اختياري. ومع QR-IBAN، يكون مرجع QR المكوّن من 27 رقمًا إلزاميًا: اكتب رقم فاتورتك وانقر على «توليد المرجع». ومع IBAN عادي، يكون المرجع «RF…» اختياريًا.',
        },
        {
          titre: 'انقر على «إنشاء فاتورة QR»',
          texte:
            'إذا كان حقل لا يحترم المعيار، تظهر قائمة التصحيحات قبل أي إنشاء.',
        },
      ],
      note:
        'قبل أول إرسال بكميات، امسح إيصالًا بتطبيق مصرفك: فهذا هو الفحص الذي يُعتدّ به.',
    },
    th: {
      titre: 'วิธีสร้าง QR-bill สวิสทีละขั้นตอน',
      intro:
        'ส่วนการชำระเงินเป็นไปตาม Swiss Payment Standards ข้อมูลบัญชีธนาคารของคุณอยู่บนอุปกรณ์ของคุณ',
      steps: [
        {
          titre: 'เลือกการใช้งาน',
          texte:
            '“สร้าง QR-bill” สร้างหน้า A4 พร้อมใบสำคัญที่ด้านล่าง “เพิ่มลงในใบแจ้งหนี้ PDF ของฉัน” เพิ่มลงในใบแจ้งหนี้ที่มีอยู่ ในหน้าใหม่หรือที่ด้านล่างของหน้าสุดท้าย',
        },
        {
          titre: 'ระบุบัญชีและที่อยู่ของคุณ',
          texte:
            'ป้อน IBAN หรือ QR-IBAN จากนั้นชื่อ ถนน เลขที่ รหัสไปรษณีย์ ท้องถิ่น และประเทศ “จดจำข้อมูลติดต่อของฉันไว้บนอุปกรณ์นี้” เก็บข้อมูลไว้สำหรับใบแจ้งหนี้ฉบับถัดไป ในเบราว์เซอร์นี้เท่านั้น',
        },
        {
          titre: 'เพิ่มจำนวนเงินและเลขอ้างอิง',
          texte:
            'จำนวนเงินไม่บังคับ กับ QR-IBAN ต้องมีเลขอ้างอิง QR 27 หลัก พิมพ์เลขที่ใบแจ้งหนี้ของคุณแล้วคลิก “สร้างเลขอ้างอิง” กับ IBAN ธรรมดา เลขอ้างอิง “RF…” ไม่บังคับ',
        },
        {
          titre: 'คลิก “สร้าง QR-bill”',
          texte:
            'หากช่องใดไม่เป็นไปตามมาตรฐาน รายการสิ่งที่ต้องแก้จะแสดงก่อนสร้างทุกครั้ง',
        },
      ],
      note:
        'ก่อนส่งจำนวนมากครั้งแรก ให้สแกนใบสำคัญด้วยแอปของธนาคารคุณ นี่คือการตรวจสอบที่เป็นที่ยอมรับ',
    },
    ja: {
      titre: 'スイスQR請求書を作成する手順',
      intro:
        '支払部は、Swiss Payment Standardsに従います。銀行の情報は、お使いのデバイスの中にとどまります。',
      steps: [
        {
          titre: '用途を選ぶ',
          texte:
            '「QR請求書を作成」は、下に受領証のあるA4の1ページを作ります。「お手持ちのPDF請求書に追加」は、既存の請求書に、新しいページか、最後のページの下部に、受領証を付け加えます。',
        },
        {
          titre: '口座と住所を入力する',
          texte:
            'IBANまたはQR-IBAN、次に、氏名、通り、番地、郵便番号、市区町村、国を入力します。「このデバイスに、入力内容を保存する」にチェックを入れると、次の請求書のために、このブラウザーの中だけに保持されます。',
        },
        {
          titre: '金額と参照番号を追加する',
          texte:
            '金額は任意です。QR-IBANでは、27桁のQR参照番号が必須です。請求書番号を入力して「参照番号を生成」をクリックしてください。通常のIBANでは、「RF…」の参照番号は任意です。',
        },
        {
          titre: '「QR請求書を作成」をクリックする',
          texte:
            '規格に合わない項目があれば、何かを作成する前に、修正の一覧が表示されます。',
        },
      ],
      note:
        '最初の大量送付の前に、銀行のアプリで、受領証を1枚スキャンしてみてください。それが、いちばん確かな確認です。',
    },
    uk: {
      titre: 'Як створити швейцарський QR-рахунок, крок за кроком',
      intro:
        'Платіжна частина відповідає Swiss Payment Standards; Ваші банківські дані залишаються на Вашому пристрої.',
      steps: [
        {
          titre: 'Оберіть призначення',
          texte:
            '«Створити QR-рахунок» дає сторінку A4 із квитанцією внизу; «Додати його до мого PDF-рахунку» додає його до наявного рахунку на новій сторінці чи внизу останньої.',
        },
        {
          titre: 'Вкажіть Ваш рахунок і адресу',
          texte:
            'Введіть IBAN чи QR-IBAN, а потім імʼя, вулицю, номер, поштовий індекс, населений пункт і країну. «Зберегти мої дані на цьому пристрої» залишає їх для наступного рахунку, лише в цьому браузері.',
        },
        {
          titre: 'Додайте суму та референс',
          texte:
            'Сума необовʼязкова. З QR-IBAN обовʼязковий 27-значний QR-референс: введіть номер Вашого рахунку й натисніть «Створити референс». Зі звичайним IBAN референс «RF…» необовʼязковий.',
        },
        {
          titre: 'Натисніть «Створити QR-рахунок»',
          texte:
            'Якщо поле не відповідає стандарту, перед будь-яким створенням показується список виправлень.',
        },
      ],
      note:
        'Перш ніж надсилати вперше у великій кількості, відскануйте квитанцію застосунком Вашого банку: саме ця перевірка має силу.',
    },
    ko: {
      titre: '스위스 QR 청구서를 만드는 방법, 단계별 안내',
      intro:
        '결제 부분은 Swiss Payment Standards를 따르며, 은행 정보는 사용자의 기기에 남습니다.',
      steps: [
        {
          titre: '용도를 선택하세요',
          texte:
            '「QR 청구서 만들기」는 하단에 영수증이 있는 A4 페이지를 만들고, 「내 PDF 청구서에 추가하기」는 이를 기존 청구서의 새 페이지나 마지막 페이지의 하단에 붙입니다.',
        },
        {
          titre: '계좌와 주소를 입력하세요',
          texte:
            'IBAN 또는 QR-IBAN을 입력한 다음 이름, 도로명, 번호, 우편번호, 지역, 국가를 입력하세요. 「내 정보를 이 기기에 저장」을 선택하면 다음 청구서를 위해 이 브라우저에만 보관됩니다.',
        },
        {
          titre: '금액과 참조번호를 추가하세요',
          texte:
            '금액은 선택 사항입니다. QR-IBAN에서는 27자리 QR 참조번호가 필수입니다. 청구서 번호를 입력하고 「참조번호 생성」을 클릭하세요. 일반 IBAN에서는 「RF…」 참조번호가 선택 사항입니다.',
        },
        {
          titre: '「QR 청구서 만들기」를 클릭하세요',
          texte:
            '필드 하나가 표준을 지키지 않으면, 아무것도 만들기 전에 수정할 항목의 목록이 나타납니다.',
        },
      ],
      note:
        '처음 대량으로 보내기 전에 은행 앱으로 영수증을 스캔해 보세요. 그것이 중요한 확인입니다.',
    },
    ru: {
      titre: 'Как создать швейцарский QR-счёт, шаг за шагом',
      intro:
        'Платёжная часть следует Swiss Payment Standards; ваши банковские реквизиты остаются на вашем устройстве.',
      steps: [
        {
          titre: 'Выберите назначение',
          texte:
            '«Создать QR-счёт» создаёт страницу A4 с квитанцией внизу; «Добавить его к моему PDF-счёту» добавляет её к существующему счёту — на новую страницу или внизу последней.',
        },
        {
          titre: 'Укажите ваш счёт и адрес',
          texte:
            'Введите IBAN или QR-IBAN, затем имя, улицу, номер дома, почтовый индекс (NPA), населённый пункт и страну. «Запомнить мои данные на этом устройстве» сохраняет их для следующего счёта, только в этом браузере.',
        },
        {
          titre: 'Добавьте сумму и референс',
          texte:
            'Сумма необязательна. С QR-IBAN обязателен QR-референс из 27 цифр: введите номер вашего счёта и нажмите «Создать референс». С обычным IBAN референс «RF…» необязателен.',
        },
        {
          titre: 'Нажмите «Создать QR-счёт»',
          texte:
            'Если какое-то поле не соответствует стандарту, список исправлений показывается до любого создания.',
        },
      ],
      note:
        'Перед первой массовой рассылкой отсканируйте квитанцию приложением вашего банка: именно эта проверка имеет значение.',
    },
    zh: {
      titre: '如何创建瑞士 QR 账单，一步一步来',
      intro:
        '付款部分遵循 Swiss Payment Standards；您的银行信息始终留在您的设备上。',
      steps: [
        {
          titre: '选择用途',
          texte:
            '“创建 QR 账单”会生成一张 A4 页面，凭证位于底部；“添加到我的 PDF 账单”则把它添加到已有的账单上，可以放在新的一页，也可以放在最后一页的底部。',
        },
        {
          titre: '填写您的账户和地址',
          texte:
            '输入 IBAN 或 QR-IBAN，然后是姓名、街道、门牌号、邮政编码、城市和国家。“在此设备上记住我的联系信息”会把它们保存下来，供下一张账单使用，仅限于这个浏览器。',
        },
        {
          titre: '添加金额和参考号',
          texte:
            '金额是可选的。使用 QR-IBAN 时，必须填写 27 位数字的 QR 参考号：输入您的账单编号，然后点击“生成参考号”。使用普通 IBAN 时，“RF…”参考号是可选的。',
        },
        {
          titre: '点击“创建 QR 账单”',
          texte:
            '如果某个字段不符合标准，在创建之前，会先显示需要更正的清单。',
        },
      ],
      note:
        '在第一次批量发送之前，请用您银行的应用扫描一份收据联：这才是具有权威性的检验。',
    },
    pl: {
      titre: 'Jak utworzyć szwajcarską fakturę QR, krok po kroku',
      intro:
        'Sekcja płatności jest zgodna ze Swiss Payment Standards; Twoje dane bankowe zostają na Twoim urządzeniu.',
      steps: [
        {
          titre: 'Wybierz zastosowanie',
          texte:
            '„Utworzyć fakturę QR” tworzy stronę A4 z potwierdzeniem u dołu; „Dodać ją do mojej faktury PDF” dołącza ją do istniejącej faktury, na nowej stronie albo w stopce ostatniej.',
        },
        {
          titre: 'Podaj konto i adres',
          texte:
            'Wpisz IBAN albo QR-IBAN, a następnie nazwę, ulicę, numer, kod pocztowy, miejscowość i kraj. „Zapisz moje dane na tym urządzeniu” zachowuje je do następnej faktury, tylko w tej przeglądarce.',
        },
        {
          titre: 'Dodaj kwotę i numer referencyjny',
          texte:
            'Kwota jest opcjonalna. Przy QR-IBAN wymagany jest 27-cyfrowy numer referencyjny QR: wpisz numer faktury i kliknij „Wygeneruj numer referencyjny”. Przy zwykłym IBAN numer referencyjny „RF…” jest opcjonalny.',
        },
        {
          titre: 'Kliknij „Utwórz fakturę QR”',
          texte:
            'Jeśli jakieś pole nie spełnia normy, lista poprawek pojawia się przed utworzeniem czegokolwiek.',
        },
      ],
      note:
        'Przed pierwszą masową wysyłką zeskanuj potwierdzenie aplikacją swojego banku: to najważniejsza kontrola.',
    },
    tr: {
      titre: 'İsviçre QR-faturası nasıl oluşturulur, adım adım',
      intro:
        'Ödeme bölümü Swiss Payment Standards’ı izler; banka bilgileriniz cihazınızda kalır.',
      steps: [
        {
          titre: 'Kullanım amacını seçin',
          texte:
            '«QR-fatura oluştur», altında makbuzu bulunan bir A4 sayfası üretir; «PDF faturama ekle» ise onu mevcut bir faturaya, yeni bir sayfada veya sonuncusunun altına ekler.',
        },
        {
          titre: 'Hesabınızı ve adresinizi belirtin',
          texte:
            'IBAN’ı veya QR-IBAN’ı, ardından adı, sokağı, numarayı, posta kodunu, şehri ve ülkeyi girin. «Bilgilerimi bu cihazda hatırla», yalnızca bu tarayıcıda, bir sonraki fatura için bunları saklar.',
        },
        {
          titre: 'Tutarı ve referansı ekleyin',
          texte:
            'Tutar isteğe bağlıdır. Bir QR-IBAN ile 27 haneli bir QR referansı zorunludur: fatura numaranızı yazın ve «Referansı oluştur»a tıklayın. Sıradan bir IBAN ile «RF…» referansı isteğe bağlıdır.',
        },
        {
          titre: '«QR-faturayı oluştur»a tıklayın',
          texte:
            'Bir alan norma uygun değilse, herhangi bir şey oluşturulmadan önce düzeltmeler listesi görüntülenir.',
        },
      ],
      note:
        'İlk toplu gönderimden önce, bankanızın uygulamasıyla bir makbuzu tarayın: geçerli olan kontrol budur.',
    },
    id: {
      titre: 'Cara membuat faktur QR Swiss, langkah demi langkah',
      intro:
        'Bagian pembayaran mengikuti Swiss Payment Standards; data rekening bank Anda tetap berada di perangkat Anda.',
      steps: [
        {
          titre: 'Pilih kegunaannya',
          texte:
            '«Buat faktur QR» menghasilkan halaman A4 dengan bukti pembayaran di bagian bawah; «Tambahkan ke faktur PDF saya» menambahkannya ke faktur yang sudah ada, di halaman baru atau di bagian bawah halaman terakhir.',
        },
        {
          titre: 'Cantumkan rekening dan alamat Anda',
          texte:
            'Masukkan IBAN atau QR-IBAN, lalu nama, jalan, nomor, kode pos, kota, dan negara. «Ingat data saya di perangkat ini» menyimpannya untuk faktur berikutnya, hanya di peramban ini.',
        },
        {
          titre: 'Tambahkan jumlah dan referensi',
          texte:
            'Jumlahnya bersifat opsional. Dengan QR-IBAN, referensi QR sebanyak 27 digit wajib diisi: ketik nomor faktur Anda dan klik «Buat referensi». Dengan IBAN biasa, referensi «RF…» bersifat opsional.',
        },
        {
          titre: 'Klik «Buat faktur QR»',
          texte:
            'Jika ada kolom yang tidak memenuhi standar, daftar koreksi ditampilkan sebelum apa pun dibuat.',
        },
      ],
      note:
        'Sebelum pengiriman massal pertama, pindai bukti pembayaran dengan aplikasi bank Anda: itulah pemeriksaan yang menjadi acuan.',
    },
    nl: {
      titre: 'Hoe u een Zwitserse QR-factuur maakt, stap voor stap',
      intro:
        'Het betalingsgedeelte volgt de Swiss Payment Standards; uw bankgegevens blijven op uw apparaat.',
      steps: [
        {
          titre: 'Kies het gebruik',
          texte:
            '«Een QR-factuur maken» produceert een A4-pagina met het betaalbewijs onderaan; «Toevoegen aan mijn PDF-factuur» voegt het samen met een bestaande factuur, op een nieuwe pagina of onderaan de laatste.',
        },
        {
          titre: 'Geef de rekening en het adres op',
          texte:
            'Vul het IBAN of het QR-IBAN in, daarna de naam, de straat, het huisnummer, de postcode, de plaats en het land. «Mijn gegevens op dit apparaat bewaren» houdt ze aan voor de volgende factuur, alleen in deze browser.',
        },
        {
          titre: 'Voeg het bedrag en de referentie toe',
          texte:
            'Het bedrag is optioneel. Bij een QR-IBAN is een QR-referentie van 27 cijfers verplicht: typ het factuurnummer en klik op «Referentie genereren». Bij een gewoon IBAN is de referentie «RF…» optioneel.',
        },
        {
          titre: 'Klik op «QR-factuur maken»',
          texte:
            'Voldoet een veld niet aan de norm, dan verschijnt de lijst met correcties voordat er iets wordt gemaakt.',
        },
      ],
      note:
        'Scan vóór een eerste massale verzending een betaalbewijs met de app van uw bank: dat is de controle die telt.',
    },
    vi: {
      titre: 'Cách tạo hóa đơn QR Thụy Sĩ, từng bước',
      intro:
        'Phần thanh toán tuân theo Swiss Payment Standards; thông tin ngân hàng của bạn vẫn nằm trên thiết bị của bạn.',
      steps: [
        {
          titre: 'Chọn mục đích sử dụng',
          texte:
            '«Tạo hóa đơn QR» tạo ra một trang A4 với phần chứng từ ở dưới cùng; «Thêm vào hóa đơn PDF của tôi» thêm vào một hóa đơn đã có, trên một trang mới hoặc ở cuối trang cuối cùng.',
        },
        {
          titre: 'Nhập tài khoản và địa chỉ của bạn',
          texte:
            'Nhập IBAN hoặc QR-IBAN, sau đó là tên, đường, số nhà, mã bưu chính, thành phố và quốc gia. «Ghi nhớ thông tin của tôi trên thiết bị này» giữ lại thông tin cho hóa đơn tiếp theo, chỉ trong trình duyệt này.',
        },
        {
          titre: 'Thêm số tiền và mã tham chiếu',
          texte:
            'Số tiền không bắt buộc. Với QR-IBAN, mã tham chiếu QR gồm 27 chữ số là bắt buộc: nhập số hóa đơn của bạn rồi nhấp vào «Tạo mã tham chiếu». Với IBAN thông thường, mã tham chiếu «RF…» không bắt buộc.',
        },
        {
          titre: 'Nhấp vào «Tạo hóa đơn QR»',
          texte:
            'Nếu một ô không đúng chuẩn, danh sách các lỗi cần sửa sẽ hiển thị trước khi tạo bất cứ điều gì.',
        },
      ],
      note:
        'Trước lần gửi hàng loạt đầu tiên, hãy quét thử một chứng từ bằng ứng dụng ngân hàng của bạn: đó mới là cách kiểm tra đáng tin cậy.',
    },
  },
}
