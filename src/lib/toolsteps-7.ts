import type { StepsParOutil } from './toolsteps-types'
/**
 * Modes d'emploi, fichier 7 : creer-formulaire, odt-vers-pdf, markdown-vers-pdf,
 * epub-vers-pdf, rtf-vers-pdf
 * — ajoutés le 27.09.2026. Voir `toolsteps-types.ts` pour la règle de rédaction.
 */
export const toolSteps7: StepsParOutil = {
  'creer-formulaire': {
    fr: {
      titre: 'Comment créer un formulaire PDF à remplir, étape par étape',
      intro:
        'Un formulaire imprimable devient un formulaire que l’on remplit à l’écran : les champs sont posés sur le PDF, dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez le PDF, ou partez d’une page blanche',
          texte:
            'Glissez le formulaire imprimable dans la zone de dépôt. Pour composer un formulaire de zéro, cliquez sur « Partir d’une page blanche ».',
        },
        {
          titre: 'Laissez VellumPDF repérer les champs',
          texte:
            '« Détecter les champs » cherche les suites de soulignés ou de points, les traits, les petites cases et les cadres vides, et nomme chaque champ d’après son libellé. Une date ou une signature est reconnue à son libellé. Les cellules vides d’un tableau reçoivent aussi un champ, nommé d’après l’en-tête de colonne et le libellé de ligne.',
        },
        {
          titre: 'Ajoutez ou corrigez à la main',
          texte:
            'Choisissez un type (« Texte », « Zone de texte », « Case à cocher », « Choix unique », « Liste déroulante », « Liste à choix multiples », « Date », « Signature », « Bouton ») puis tracez le champ sur la page. En « Sélection », un clic sur un champ ouvre ses propriétés : nom, « Obligatoire », valeur par défaut, taille du texte, « Un caractère par case ».',
        },
        {
          titre: 'Enregistrez le formulaire',
          texte:
            'Choisissez l’apparence des champs (« Surligné », « Encadré » ou « Invisible »), puis cliquez sur « Enregistrer le formulaire ». Le PDF se remplit dans Acrobat Reader, l’aperçu de macOS ou un navigateur.',
        },
      ],
      note:
        'La détection se fie à ce qui est écrit ou dessiné sur la page : relisez les champs proposés, surtout dans un tableau aux cellules fusionnées, où elle suppose une grille régulière. Les actions d’un bouton (imprimer, effacer, envoyer par e-mail) fonctionnent dans Acrobat Reader ; d’autres lecteurs peuvent les ignorer.',
    },
    de: {
      titre: 'Ausfüllbares PDF-Formular erstellen: Schritt für Schritt',
      intro:
        'Aus einem Formular zum Ausdrucken wird ein Formular, das am Bildschirm ausgefüllt wird: Die Felder werden in Ihrem Browser auf das PDF gesetzt.',
      steps: [
        {
          titre: 'Legen Sie das PDF ab oder beginnen Sie mit einer leeren Seite',
          texte:
            'Ziehen Sie das Formular in das Ablagefeld. Um ein Formular von Grund auf zu gestalten, klicken Sie auf «Mit einer leeren Seite beginnen».',
        },
        {
          titre: 'Lassen Sie VellumPDF die Felder finden',
          texte:
            '«Felder erkennen» sucht Unterstrich- und Punktreihen, Linien, kleine Kästchen und leere Rahmen und benennt jedes Feld nach seiner Beschriftung. Ein Datum oder eine Unterschrift wird an der Beschriftung erkannt. Auch die leeren Zellen einer Tabelle erhalten ein Feld, benannt nach Spaltenkopf und Zeilenbeschriftung.',
        },
        {
          titre: 'Ergänzen oder korrigieren Sie von Hand',
          texte:
            'Wählen Sie einen Typ («Text», «Textbereich», «Kontrollkästchen», «Einfachauswahl», «Dropdown-Liste», «Mehrfachauswahlliste», «Datum», «Unterschrift», «Schaltfläche») und ziehen Sie das Feld auf der Seite auf. Unter «Auswahl» öffnet ein Klick auf ein Feld seine Eigenschaften: Name, «Pflichtfeld», Standardwert, Schriftgrösse, «Ein Zeichen pro Kästchen».',
        },
        {
          titre: 'Speichern Sie das Formular',
          texte:
            'Wählen Sie das Aussehen der Felder («Hervorgehoben», «Umrandet» oder «Unsichtbar») und klicken Sie auf «Formular speichern». Das PDF lässt sich in Acrobat Reader, in der macOS-Vorschau oder im Browser ausfüllen.',
        },
      ],
      note:
        'Die Erkennung stützt sich auf das, was auf der Seite geschrieben oder gezeichnet ist: Prüfen Sie die vorgeschlagenen Felder, besonders in einer Tabelle mit verbundenen Zellen, wo sie ein regelmässiges Raster annimmt. Die Aktionen einer Schaltfläche (Drucken, Leeren, per E-Mail senden) funktionieren im Acrobat Reader; andere Programme können sie ignorieren.',
    },
    it: {
      titre: 'Come creare un modulo PDF compilabile, passo dopo passo',
      intro:
        'Un modulo da stampare diventa un modulo da compilare sullo schermo: i campi vengono posati sul PDF, nel Suo browser.',
      steps: [
        {
          titre: 'Depositi il PDF, oppure parta da una pagina bianca',
          texte:
            'Trascini il modulo nell’area di deposito. Per comporre un modulo da zero, clicchi su «Partire da una pagina bianca».',
        },
        {
          titre: 'Lasci che VellumPDF individui i campi',
          texte:
            '«Rileva i campi» cerca le serie di trattini bassi o di punti, le linee, le piccole caselle e i riquadri vuoti, e dà a ogni campo il nome della sua etichetta. Una data o una firma vengono riconosciute dall’etichetta. Anche le celle vuote di una tabella ricevono un campo, chiamato secondo l’intestazione di colonna e l’etichetta di riga.',
        },
        {
          titre: 'Aggiunga o corregga a mano',
          texte:
            'Scelga un tipo («Testo», «Area di testo», «Casella di controllo», «Scelta singola», «Elenco a discesa», «Elenco a scelta multipla», «Data», «Firma», «Pulsante») e tracci il campo sulla pagina. In «Selezione», un clic su un campo apre le sue proprietà: nome, «Obbligatorio», valore predefinito, dimensione del testo, «Un carattere per casella».',
        },
        {
          titre: 'Salvi il modulo',
          texte:
            'Scelga l’aspetto dei campi («Evidenziato», «Bordato» o «Invisibile») e clicchi su «Salva il modulo». Il PDF si compila con Acrobat Reader, l’anteprima di macOS o un browser.',
        },
      ],
      note:
        'Il rilevamento si basa su ciò che è scritto o disegnato sulla pagina: ricontrolli i campi proposti, soprattutto in una tabella con celle unite, dove presuppone una griglia regolare. Le azioni di un pulsante (stampare, svuotare, inviare per e-mail) funzionano in Acrobat Reader; altri lettori possono ignorarle.',
    },
    en: {
      titre: 'How to create a fillable PDF form, step by step',
      intro:
        'A printable form becomes a form people fill in on screen: the fields are placed on the PDF, in your browser.',
      steps: [
        {
          titre: 'Drop the PDF, or start from a blank page',
          texte:
            'Drag the printable form into the drop area. To build a form from scratch, click “Start from a blank page”.',
        },
        {
          titre: 'Let VellumPDF find the fields',
          texte:
            '“Detect fields” looks for runs of underscores or dots, lines, small boxes and empty frames, and names each field after its label. A date or a signature is recognised from its label. Empty table cells get a field too, named after the column header and the row label.',
        },
        {
          titre: 'Add or fix fields by hand',
          texte:
            'Pick a type (“Text”, “Text area”, “Checkbox”, “Single choice”, “Drop-down list”, “Multi-select list”, “Date”, “Signature”, “Button”) and drag the field on the page. In “Select” mode, clicking a field opens its properties: name, “Required”, default value, text size, “One character per box”.',
        },
        {
          titre: 'Save the form',
          texte:
            'Choose the field appearance (“Highlighted”, “Outlined” or “Invisible”), then click “Save the form”. The PDF can be filled in with Acrobat Reader, macOS Preview or a web browser.',
        },
      ],
      note:
        'Detection relies on what is written or drawn on the page: check the proposed fields, especially in a table with merged cells, where it assumes a regular grid. A button’s actions (print, clear, send by email) work in Acrobat Reader; other readers may ignore them.',
    },
    es: {
      titre: 'Cómo crear un formulario PDF rellenable, paso a paso',
      intro:
        'Un formulario para imprimir se convierte en un formulario que se rellena en pantalla: los campos se colocan sobre el PDF, en su navegador.',
      steps: [
        {
          titre: 'Suelte el PDF, o empiece con una página en blanco',
          texte:
            'Arrastre el formulario a la zona de depósito. Para crear un formulario desde cero, haga clic en «Empezar con una página en blanco».',
        },
        {
          titre: 'Deje que VellumPDF localice los campos',
          texte:
            '«Detectar los campos» busca series de guiones bajos o de puntos, líneas, casillas pequeñas y recuadros vacíos, y nombra cada campo según su etiqueta. Una fecha o una firma se reconocen por su etiqueta. Las celdas vacías de una tabla también reciben un campo, con el nombre del encabezado de columna y de la etiqueta de fila.',
        },
        {
          titre: 'Añada o corrija a mano',
          texte:
            'Elija un tipo («Texto», «Área de texto», «Casilla», «Opción única», «Lista desplegable», «Lista de selección múltiple», «Fecha», «Firma», «Botón») y dibuje el campo en la página. En «Selección», un clic en un campo abre sus propiedades: nombre, «Obligatorio», valor predeterminado, tamaño del texto, «Un carácter por casilla».',
        },
        {
          titre: 'Guarde el formulario',
          texte:
            'Elija el aspecto de los campos («Resaltado», «Con borde» o «Invisible») y haga clic en «Guardar el formulario». El PDF se rellena con Acrobat Reader, la vista previa de macOS o un navegador.',
        },
      ],
      note:
        'La detección se basa en lo que está escrito o dibujado en la página: revise los campos propuestos, sobre todo en una tabla con celdas combinadas, donde supone una cuadrícula regular. Las acciones de un botón (imprimir, borrar, enviar por correo) funcionan en Acrobat Reader; otros lectores pueden ignorarlas.',
    },
    pt: {
      titre: 'Como criar um formulário PDF preenchível, passo a passo',
      intro:
        'Um formulário para imprimir vira um formulário preenchido na tela: os campos são colocados no PDF, no seu navegador.',
      steps: [
        {
          titre: 'Solte o PDF, ou comece com uma página em branco',
          texte:
            'Arraste o formulário para a área de envio. Para criar um formulário do zero, clique em «Começar com uma página em branco».',
        },
        {
          titre: 'Deixe o VellumPDF encontrar os campos',
          texte:
            '«Detectar os campos» procura sequências de sublinhados ou de pontos, linhas, caixinhas e quadros vazios, e dá a cada campo o nome do seu rótulo. Uma data ou uma assinatura é reconhecida pelo rótulo. As células vazias de uma tabela também recebem um campo, nomeado pelo cabeçalho da coluna e pelo rótulo da linha.',
        },
        {
          titre: 'Acrescente ou corrija à mão',
          texte:
            'Escolha um tipo («Texto», «Área de texto», «Caixa de seleção», «Escolha única», «Lista suspensa», «Lista de seleção múltipla», «Data», «Assinatura», «Botão») e desenhe o campo na página. Em «Seleção», um clique em um campo abre as propriedades: nome, «Obrigatório», valor padrão, tamanho do texto, «Um caractere por caixa».',
        },
        {
          titre: 'Salve o formulário',
          texte:
            'Escolha a aparência dos campos («Destacado», «Com borda» ou «Invisível») e clique em «Salvar o formulário». O PDF é preenchido no Acrobat Reader, na pré-visualização do macOS ou em um navegador.',
        },
      ],
      note:
        'A detecção se baseia no que está escrito ou desenhado na página: revise os campos propostos, sobretudo em uma tabela com células mescladas, onde ela supõe uma grade regular. As ações de um botão (imprimir, limpar, enviar por e-mail) funcionam no Acrobat Reader; outros leitores podem ignorá-las.',
    },
    hi: {
      titre: 'भरने योग्य PDF फ़ॉर्म कैसे बनाएँ, चरण-दर-चरण',
      intro:
        'प्रिंट करने योग्य फ़ॉर्म स्क्रीन पर भरे जाने वाला फ़ॉर्म बन जाता है: फ़ील्ड आपके ब्राउज़र में PDF पर रखे जाते हैं।',
      steps: [
        {
          titre: 'PDF छोड़ें, या खाली पृष्ठ से शुरू करें',
          texte:
            'प्रिंट करने योग्य फ़ॉर्म को छोड़ने वाले क्षेत्र में खींचें। शून्य से फ़ॉर्म बनाने के लिए “खाली पृष्ठ से शुरू करें” पर क्लिक करें।',
        },
        {
          titre: 'VellumPDF को फ़ील्ड पहचानने दें',
          texte:
            '“फ़ील्ड पहचानें” रेखाओं या बिंदुओं की कतारें, लकीरें, छोटे खाने और खाली फ़्रेम खोजता है, और हर फ़ील्ड का नाम उसके लेबल से रखता है। तारीख़ या हस्ताक्षर उसके लेबल से पहचाना जाता है। तालिका के खाली सेल में भी एक फ़ील्ड रखा जाता है, जिसका नाम स्तंभ के शीर्षक और पंक्ति के नाम से बनता है।',
        },
        {
          titre: 'हाथ से जोड़ें या सुधारें',
          texte:
            'कोई प्रकार चुनें (“टेक्स्ट”, “टेक्स्ट क्षेत्र”, “चेकबॉक्स”, “एक विकल्प”, “ड्रॉपडाउन सूची”, “बहु-विकल्प सूची”, “तारीख़”, “हस्ताक्षर”, “बटन”) फिर पृष्ठ पर फ़ील्ड खींचें। “चयन” में किसी फ़ील्ड पर क्लिक करने से उसके गुण खुलते हैं: नाम, “अनिवार्य”, डिफ़ॉल्ट मान, टेक्स्ट का आकार, “हर खाने में एक अक्षर”।',
        },
        {
          titre: 'फ़ॉर्म सहेजें',
          texte:
            'फ़ील्ड का रूप चुनें (“हाइलाइट किया हुआ”, “फ़्रेम वाला” या “अदृश्य”), फिर “फ़ॉर्म सहेजें” पर क्लिक करें। PDF Acrobat Reader, macOS के प्रीव्यू या किसी ब्राउज़र में भरी जाती है।',
        },
      ],
      note:
        'पहचान उस पर निर्भर है जो पृष्ठ पर लिखा या खींचा गया है: सुझाए गए फ़ील्ड फिर पढ़ लें, ख़ासकर मर्ज किए सेल वाली तालिका में, जहाँ वह नियमित ग्रिड मानकर चलती है। बटन की क्रियाएँ (प्रिंट, मिटाना, ईमेल से भेजना) Acrobat Reader में चलती हैं; दूसरे रीडर उन्हें अनदेखा कर सकते हैं।',
    },
    ar: {
      titre: 'كيف تنشئ نموذج PDF قابلًا للتعبئة، خطوة بخطوة',
      intro:
        'يصبح النموذج القابل للطباعة نموذجًا يُملأ على الشاشة: تُوضع الحقول على ملف PDF، داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملف PDF، أو ابدأ من صفحة بيضاء',
          texte:
            'اسحب النموذج القابل للطباعة إلى منطقة الإفلات. ولتصميم نموذج من الصفر، انقر على «البدء من صفحة بيضاء».',
        },
        {
          titre: 'دع VellumPDF يرصد الحقول',
          texte:
            'يبحث «اكتشاف الحقول» عن متتاليات الخطوط السفلية أو النقاط، والخطوط، والخانات الصغيرة، والإطارات الفارغة، ويسمّي كل حقل بحسب عنوانه. ويُتعرَّف على التاريخ أو التوقيع من عنوانه. وتتلقى الخلايا الفارغة في الجدول أيضًا حقلًا، يُسمّى بحسب عنوان العمود وعنوان السطر.',
        },
        {
          titre: 'أضف أو صحّح يدويًا',
          texte:
            'اختر نوعًا («نص» أو «منطقة نص» أو «خانة اختيار» أو «اختيار واحد» أو «قائمة منسدلة» أو «قائمة متعددة الاختيارات» أو «تاريخ» أو «توقيع» أو «زر») ثم ارسم الحقل على الصفحة. وفي «تحديد»، تفتح نقرة على حقل خصائصه: الاسم، و«إلزامي»، والقيمة الافتراضية، وحجم النص، و«حرف واحد في كل خانة».',
        },
        {
          titre: 'احفظ النموذج',
          texte:
            'اختر مظهر الحقول («مظلَّل» أو «بإطار» أو «غير مرئي»)، ثم انقر على «حفظ النموذج». ويُملأ ملف PDF في Acrobat Reader أو معاينة macOS أو أي متصفح.',
        },
      ],
      note:
        'يعتمد الاكتشاف على ما هو مكتوب أو مرسوم في الصفحة: فأعد قراءة الحقول المقترحة، خصوصًا في جدول بخلايا مدمجة، حيث يفترض شبكة منتظمة. وتعمل إجراءات الزر (طباعة، ومسح، وإرسال بالبريد الإلكتروني) في Acrobat Reader؛ وقد تتجاهلها قارئات أخرى.',
    },
    th: {
      titre: 'วิธีสร้างแบบฟอร์ม PDF ที่กรอกได้ทีละขั้นตอน',
      intro:
        'แบบฟอร์มที่พิมพ์ได้กลายเป็นแบบฟอร์มที่กรอกบนหน้าจอ ช่องต่าง ๆ ถูกวางบน PDF ในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วาง PDF หรือเริ่มจากหน้าว่าง',
          texte:
            'ลากแบบฟอร์มที่พิมพ์ได้มาวางในพื้นที่วางไฟล์ หากต้องการสร้างแบบฟอร์มตั้งแต่ต้น ให้คลิก “เริ่มจากหน้าว่าง”',
        },
        {
          titre: 'ให้ VellumPDF ตรวจหาช่อง',
          texte:
            '“ตรวจจับช่อง” ค้นหาเส้นขีดล่างหรือจุดต่อเนื่อง เส้น ช่องสี่เหลี่ยมเล็ก และกรอบว่าง แล้วตั้งชื่อแต่ละช่องตามป้ายกำกับของช่องนั้น วันที่หรือลายเซ็นจะรู้จำได้จากป้ายกำกับ เซลล์ว่างของตารางก็ได้ช่องเช่นกัน โดยตั้งชื่อตามหัวคอลัมน์และป้ายกำกับของแถว',
        },
        {
          titre: 'เพิ่มหรือแก้ไขด้วยมือ',
          texte:
            'เลือกประเภท (“ข้อความ” “กล่องข้อความ” “ช่องทำเครื่องหมาย” “ตัวเลือกเดียว” “รายการแบบเลื่อนลง” “รายการเลือกได้หลายข้อ” “วันที่” “ลายเซ็น” “ปุ่ม”) แล้ววาดช่องบนหน้า ใน “เลือก” การคลิกช่องจะเปิดคุณสมบัติของช่อง ได้แก่ ชื่อ “จำเป็นต้องกรอก” ค่าเริ่มต้น ขนาดข้อความ “หนึ่งอักขระต่อหนึ่งช่อง”',
        },
        {
          titre: 'บันทึกแบบฟอร์ม',
          texte:
            'เลือกรูปลักษณ์ของช่อง (“ไฮไลต์” “มีกรอบ” หรือ “มองไม่เห็น”) แล้วคลิก “บันทึกแบบฟอร์ม” PDF กรอกได้ใน Acrobat Reader, ตัวอย่างของ macOS หรือเบราว์เซอร์',
        },
      ],
      note:
        'การตรวจจับอาศัยสิ่งที่เขียนหรือวาดไว้บนหน้า โปรดตรวจทานช่องที่เสนอ โดยเฉพาะในตารางที่มีเซลล์ผสาน ซึ่งระบบสันนิษฐานว่าเป็นตารางสม่ำเสมอ การดำเนินการของปุ่ม (พิมพ์ ล้าง ส่งทางอีเมล) ทำงานใน Acrobat Reader โปรแกรมอ่านอื่นอาจไม่สนใจ',
    },
    ja: {
      titre: '入力できるPDFフォームを作成する手順',
      intro:
        '印刷用の書式が、画面で入力できるフォームになります。項目は、お使いのブラウザー内で、PDFに配置されます。',
      steps: [
        {
          titre: 'PDFをドロップするか、白紙のページから始める',
          texte:
            '書式を、ドロップ領域にドラッグします。ゼロからフォームを作るには、「白紙のページから始める」をクリックします。',
        },
        {
          titre: 'VellumPDFに項目を見つけさせる',
          texte:
            '「項目を検出」は、下線やドットの並び、線、小さな枠、空の枠を探し、各項目に、そのラベルの名前を付けます。日付や署名は、ラベルから判別されます。表の空のセルにも項目が付けられ、列の見出しと行のラベルから名前が付きます。',
        },
        {
          titre: '手作業で追加や修正をする',
          texte:
            '種類（「テキスト」「テキストエリア」「チェックボックス」「ラジオボタン」「ドロップダウンリスト」「複数選択リスト」「日付」「署名」「ボタン」）を選び、ページ上に項目を描きます。「選択」で項目をクリックすると、プロパティが開きます。名前、「必須」、既定値、文字サイズ、「1マスに1文字」などです。',
        },
        {
          titre: 'フォームを保存する',
          texte:
            '項目の見た目（「強調表示」「枠付き」「透明」）を選び、「フォームを保存」をクリックします。PDFは、Acrobat Reader、macOSのプレビュー、またはブラウザーで入力できます。',
        },
      ],
      note:
        '検出は、ページに書かれた、または描かれたものにもとづきます。提案された項目をご確認ください。特に、結合セルのある表では、規則的な格子を仮定するため、注意が必要です。ボタンの動作（印刷、消去、メールで送信）は、Acrobat Readerで動作します。ほかのビューアーでは、無視されることがあります。',
    },
    uk: {
      titre: 'Як створити PDF-форму для заповнення, крок за кроком',
      intro:
        'Форма для друку стає формою, яку заповнюють на екрані: поля розміщуються на PDF у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть PDF або почніть із порожньої сторінки',
          texte:
            'Перетягніть форму для друку в зону перетягування. Щоб скласти форму з нуля, натисніть «Почати з порожньої сторінки».',
        },
        {
          titre: 'Дозвольте VellumPDF знайти поля',
          texte:
            '«Виявити поля» шукає послідовності підкреслень чи крапок, лінії, маленькі клітинки й порожні рамки та називає кожне поле за його підписом. Дата чи підпис розпізнаються за підписом. Порожні комірки таблиці також отримують поле, назване за заголовком стовпця й підписом рядка.',
        },
        {
          titre: 'Додайте або виправте вручну',
          texte:
            'Оберіть тип («Текст», «Текстова ділянка», «Прапорець», «Єдиний вибір», «Випадний список», «Список множинного вибору», «Дата», «Підпис», «Кнопка»), а потім окресліть поле на сторінці. У режимі «Вибір» натискання на поле відкриває його властивості: імʼя, «Обовʼязкове», значення за замовчуванням, розмір тексту, «Один символ на клітинку».',
        },
        {
          titre: 'Збережіть форму',
          texte:
            'Оберіть вигляд полів («Підсвічений», «З рамкою» чи «Невидимий»), а потім натисніть «Зберегти форму». PDF заповнюється в Acrobat Reader, у «Перегляді» macOS чи в браузері.',
        },
      ],
      note:
        'Виявлення спирається на те, що написано чи намальовано на сторінці: перечитайте запропоновані поля, особливо в таблиці з обʼєднаними комірками, де воно припускає регулярну сітку. Дії кнопки (друкувати, очистити, надіслати електронною поштою) працюють в Acrobat Reader; інші програми можуть їх ігнорувати.',
    },
    ko: {
      titre: '입력 가능한 PDF 양식을 만드는 방법, 단계별 안내',
      intro:
        '인쇄용 양식이 화면에서 작성하는 양식으로 바뀝니다. 필드는 브라우저에서 PDF에 놓입니다.',
      steps: [
        {
          titre: 'PDF를 놓거나 빈 페이지로 시작하세요',
          texte:
            '양식을 업로드 영역으로 끌어다 놓으세요. 양식을 처음부터 만들려면 「빈 페이지로 시작하기」를 클릭하세요.',
        },
        {
          titre: 'VellumPDF가 필드를 찾게 하세요',
          texte:
            '「필드 자동 감지」는 밑줄이나 점의 연속, 선, 작은 칸, 비어 있는 상자를 찾아 각 필드에 그 라벨의 이름을 붙입니다. 날짜나 서명은 라벨로 인식됩니다. 표의 빈 셀에도 필드가 놓이며, 열 머리글과 행 라벨로 이름이 붙습니다.',
        },
        {
          titre: '직접 추가하거나 고치세요',
          texte:
            '유형(「텍스트」, 「텍스트 영역」, 「체크박스」, 「단일 선택」, 「드롭다운 목록」, 「다중 선택 목록」, 「날짜」, 「서명」, 「버튼」)을 고르고 페이지에 필드를 그리세요. 「선택」에서 필드를 클릭하면 속성이 열립니다: 이름, 「필수」, 기본값, 텍스트 크기, 「칸마다 한 글자」입니다.',
        },
        {
          titre: '양식을 저장하세요',
          texte:
            '필드의 모양(「배경 강조」, 「테두리」, 「보이지 않음」)을 고른 다음 「양식 저장」을 클릭하세요. PDF는 Acrobat Reader, macOS 미리보기 또는 브라우저에서 작성됩니다.',
        },
      ],
      note:
        '감지는 페이지에 쓰이거나 그려진 내용을 바탕으로 합니다. 제안된 필드를 검토하세요. 특히 병합된 셀이 있는 표에서는 규칙적인 격자를 가정하므로 더욱 그렇습니다. 버튼의 동작(인쇄, 지우기, 이메일로 보내기)은 Acrobat Reader에서 작동하며, 다른 뷰어는 무시할 수 있습니다.',
    },
    ru: {
      titre: 'Как создать заполняемую PDF-форму, шаг за шагом',
      intro:
        'Печатная форма становится формой, которую заполняют на экране: поля помещаются на PDF прямо в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите PDF или начните с пустой страницы',
          texte:
            'Перетащите печатную форму в область загрузки. Чтобы составить форму с нуля, нажмите «Начать с пустой страницы».',
        },
        {
          titre: 'Позвольте VellumPDF найти поля',
          texte:
            '«Найти поля» ищет ряды подчёркиваний или точек, линии, маленькие клетки и пустые рамки и называет каждое поле по его подписи. Дата или подпись распознаются по подписи. Пустые ячейки таблицы тоже получают поле, названное по заголовку столбца и подписи строки.',
        },
        {
          titre: 'Добавляйте или исправляйте вручную',
          texte:
            'Выберите тип («Текст», «Текстовая область», «Флажок», «Единственный выбор», «Выпадающий список», «Список с множественным выбором», «Дата», «Подпись», «Кнопка»), затем обведите поле на странице. В режиме «Выделение» щелчок по полю открывает его свойства: имя, «Обязательное», значение по умолчанию, размер текста, «Один символ в клетке».',
        },
        {
          titre: 'Сохраните форму',
          texte:
            'Выберите вид полей («Подсвеченный», «С рамкой» или «Невидимый»), затем нажмите «Сохранить форму». PDF заполняется в Acrobat Reader, в просмотре macOS или в браузере.',
        },
      ],
      note:
        'Поиск опирается на то, что написано или нарисовано на странице: перечитайте предложенные поля, особенно в таблице с объединёнными ячейками, где он предполагает регулярную сетку. Действия кнопки (печать, очистка, отправка по электронной почте) работают в Acrobat Reader; другие программы просмотра могут их игнорировать.',
    },
    zh: {
      titre: '如何创建可填写的 PDF 表单，一步一步来',
      intro:
        '可打印的表格，变成可以在屏幕上填写的表单：字段在您的浏览器中放置到 PDF 上。',
      steps: [
        {
          titre: '放入 PDF，或从空白页开始',
          texte:
            '把可打印的表格拖入放置区。如果要从零开始制作表单，请点击“从空白页开始”。',
        },
        {
          titre: '让 VellumPDF 找出字段',
          texte:
            '“检测字段”会查找成串的下划线或点、横线、小方框和空白框，并根据标签为每个字段命名。日期或签名，会根据其标签被识别出来。表格中的空白单元格也会得到一个字段，并根据列标题和行标签命名。',
        },
        {
          titre: '手动添加或更正',
          texte:
            '选择一种类型（“文本”“文本区域”“复选框”“单选项”“下拉列表”“多选列表”“日期”“签名”“按钮”），然后在页面上划出字段。在“选择”状态下，点击某个字段会打开它的属性：名称、“必填”、默认值、文字大小、“每格一个字符”。',
        },
        {
          titre: '保存表单',
          texte:
            '选择字段的外观（“高亮”“边框”或“隐形”），然后点击“保存表单”。这个 PDF 可以在 Acrobat Reader、macOS 的预览或浏览器中填写。',
        },
      ],
      note:
        '检测依据的是页面上写下或画出的内容：请核对建议的字段，尤其是在带有合并单元格的表格中，因为那里它假定的是规则的网格。按钮的操作（打印、清空、通过电子邮件发送）在 Acrobat Reader 中有效；其他阅读器可能会忽略它们。',
    },
    pl: {
      titre: 'Jak utworzyć wypełnialny formularz PDF, krok po kroku',
      intro:
        'Formularz do wydruku zamienia się w formularz wypełniony na ekranie: pola są umieszczane w pliku PDF, w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Upuść plik PDF, albo zacznij od pustej strony',
          texte:
            'Przeciągnij formularz do strefy przesyłania. Aby utworzyć formularz od zera, kliknij „Zacznij od pustej strony”.',
        },
        {
          titre: 'Pozwól VellumPDF znaleźć pola',
          texte:
            '„Wykryj pola” szuka ciągów podkreśleń lub kropek, linii, małych pól i pustych ramek, i nadaje każdemu polu nazwę jego etykiety. Data albo podpis są rozpoznawane po etykiecie. Puste komórki tabeli również otrzymują pole, nazwane nagłówkiem kolumny i etykietą wiersza.',
        },
        {
          titre: 'Dodaj lub popraw ręcznie',
          texte:
            'Wybierz typ („Tekst”, „Obszar tekstowy”, „Pole wyboru”, „Wybór jednokrotny”, „Lista rozwijana”, „Lista wielokrotnego wyboru”, „Data”, „Podpis”, „Przycisk”) i narysuj pole na stronie. W trybie „Zaznaczenie” kliknięcie pola otwiera właściwości: nazwę, „Wymagane”, wartość domyślną, rozmiar tekstu, „Jeden znak na pole”.',
        },
        {
          titre: 'Zapisz formularz',
          texte:
            'Wybierz wygląd pól („Wyróżnione”, „Z obramowaniem” albo „Niewidoczne”) i kliknij „Zapisz formularz”. Plik PDF wypełnia się w Acrobat Reader, w Podglądzie macOS albo w przeglądarce.',
        },
      ],
      note:
        'Wykrywanie opiera się na tym, co jest zapisane lub narysowane na stronie: sprawdź zaproponowane pola, zwłaszcza w tabeli ze scalonymi komórkami, gdzie narzędzie zakłada regularną siatkę. Działania przycisku (drukuj, wyczyść, wyślij e-mailem) działają w Acrobat Reader; inne czytniki mogą je pomijać.',
    },
    tr: {
      titre: 'Doldurulabilir bir PDF formu nasıl oluşturulur, adım adım',
      intro:
        'Yazdırılabilir bir form, ekranda doldurulan bir forma dönüşür: alanlar tarayıcınızda PDF’in üzerine yerleştirilir.',
      steps: [
        {
          titre: 'PDF’i bırakın veya boş bir sayfadan başlayın',
          texte:
            'Yazdırılabilir formu bırakma alanına sürükleyin. Sıfırdan bir form oluşturmak için «Boş bir sayfadan başla»ya tıklayın.',
        },
        {
          titre: 'VellumPDF’in alanları bulmasına izin verin',
          texte:
            '«Alanları algıla», alt çizgi veya nokta dizilerini, çizgileri, küçük kutucukları ve boş çerçeveleri arar ve her alanı etiketine göre adlandırır. Bir tarih veya imza, etiketinden tanınır. Bir tablonun boş hücreleri de sütun başlığına ve satır etiketine göre adlandırılan bir alan alır.',
        },
        {
          titre: 'Elle ekleyin veya düzeltin',
          texte:
            'Bir tür seçin («Metin», «Metin alanı», «Onay kutusu», «Tek seçim», «Açılır liste», «Çoklu seçim listesi», «Tarih», «İmza», «Düğme»), ardından alanı sayfa üzerinde çizin. «Seçim» modunda bir alana tıklamak özelliklerini açar: ad, «Zorunlu», varsayılan değer, metin boyutu, «Kutu başına bir karakter».',
        },
        {
          titre: 'Formu kaydedin',
          texte:
            'Alanların görünümünü seçin («Vurgulanmış», «Çerçeveli» veya «Görünmez»), ardından «Formu kaydet»e tıklayın. PDF, Acrobat Reader’da, macOS önizlemesinde veya bir tarayıcıda doldurulabilir.',
        },
      ],
      note:
        'Algılama, sayfada yazılı veya çizili olana dayanır: önerilen alanları, özellikle birleştirilmiş hücreli bir tabloda yeniden gözden geçirin; bu durumda düzenli bir ızgara varsayılır. Bir düğmenin eylemleri (yazdırma, temizleme, e-posta ile gönderme) Acrobat Reader’da çalışır; diğer okuyucular bunları yok sayabilir.',
    },
    id: {
      titre: 'Cara membuat formulir PDF yang dapat diisi, langkah demi langkah',
      intro:
        'Formulir yang biasanya dicetak menjadi formulir yang diisi langsung di layar: kolom-kolomnya ditempatkan pada PDF, di peramban Anda.',
      steps: [
        {
          titre: 'Letakkan PDF, atau mulai dari halaman kosong',
          texte:
            'Seret formulir yang dapat dicetak ke area penempatan. Untuk menyusun formulir dari awal, klik «Mulai dari halaman kosong».',
        },
        {
          titre: 'Biarkan VellumPDF mengenali kolom',
          texte:
            '«Deteksi kolom» mencari deretan garis bawah atau titik, garis, kotak kecil, dan bingkai kosong, lalu menamai setiap kolom sesuai labelnya. Tanggal atau tanda tangan dikenali dari labelnya. Sel kosong pada tabel juga mendapat kolom, dinamai sesuai judul kolom dan label barisnya.',
        },
        {
          titre: 'Tambahkan atau perbaiki secara manual',
          texte:
            'Pilih jenis («Teks», «Area teks», «Kotak centang», «Pilihan tunggal», «Daftar tarik-turun», «Daftar pilihan ganda», «Tanggal», «Tanda tangan», «Tombol»), lalu gambar kolomnya pada halaman. Pada «Pilihan», klik pada suatu kolom membuka propertinya: nama, «Wajib diisi», nilai bawaan, ukuran teks, «Satu karakter per kotak».',
        },
        {
          titre: 'Simpan formulir',
          texte:
            'Pilih tampilan kolom («Disorot», «Berbingkai», atau «Tak terlihat»), lalu klik «Simpan formulir». PDF dapat diisi di Acrobat Reader, pratinjau macOS, atau peramban.',
        },
      ],
      note:
        'Deteksi mengandalkan apa yang tertulis atau tergambar pada halaman: periksa kembali kolom yang diusulkan, terutama pada tabel dengan sel yang digabung, karena deteksi mengasumsikan kisi yang teratur. Aksi tombol (cetak, hapus, kirim lewat e-mail) berfungsi di Acrobat Reader; pembaca lain mungkin mengabaikannya.',
    },
    nl: {
      titre: 'Hoe u een invulbaar PDF-formulier maakt, stap voor stap',
      intro:
        'Een af te drukken formulier wordt een op het scherm ingevuld formulier: de velden worden in de PDF geplaatst, in uw browser.',
      steps: [
        {
          titre: 'Sleep de PDF hierheen, of begin met een lege pagina',
          texte:
            'Sleep het formulier naar het invoervak. Om een formulier vanaf nul te maken, klikt u op «Beginnen met een lege pagina».',
        },
        {
          titre: 'Laat VellumPDF de velden vinden',
          texte:
            '«Velden detecteren» zoekt naar reeksen onderstrepingstekens of punten, lijnen, vakjes en lege kaders, en geeft elk veld de naam van het bijbehorende label. Een datum of een handtekening wordt herkend aan het label. De lege cellen van een tabel krijgen ook een veld, genoemd naar de kolomkop en het rijlabel.',
        },
        {
          titre: 'Voeg toe of corrigeer met de hand',
          texte:
            'Kies een type («Tekst», «Tekstvak», «Selectievakje», «Enkele keuze», «Keuzelijst», «Lijst met meerdere selecties», «Datum», «Handtekening», «Knop») en teken het veld op de pagina. In «Selectie» opent een klik op een veld de eigenschappen: naam, «Verplicht», standaardwaarde, tekstgrootte, «Eén teken per vakje».',
        },
        {
          titre: 'Sla het formulier op',
          texte:
            'Kies het uiterlijk van de velden («Gemarkeerd», «Met rand» of «Onzichtbaar») en klik op «Formulier opslaan». De PDF wordt ingevuld in Acrobat Reader, de voorvertoning van macOS of een browser.',
        },
      ],
      note:
        'De detectie is gebaseerd op wat er op de pagina geschreven of getekend staat: controleer de voorgestelde velden, vooral bij een tabel met samengevoegde cellen, waar een regelmatig rooster wordt verondersteld. De acties van een knop (afdrukken, wissen, per e-mail verzenden) werken in Acrobat Reader; andere lezers kunnen ze negeren.',
    },
    vi: {
      titre: 'Cách tạo biểu mẫu PDF có thể điền, từng bước',
      intro:
        'Một biểu mẫu để in trở thành biểu mẫu điền ngay trên màn hình: các ô điền được đặt lên tệp PDF, ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Thả tệp PDF vào, hoặc bắt đầu từ trang trắng',
          texte:
            'Kéo biểu mẫu cần in vào khu vực thả. Để tạo biểu mẫu từ đầu, nhấp vào «Bắt đầu từ trang trắng».',
        },
        {
          titre: 'Để VellumPDF tự tìm các ô điền',
          texte:
            '«Phát hiện các ô điền» tìm các dãy gạch dưới hoặc dấu chấm, các đường kẻ, ô vuông nhỏ và khung trống, rồi đặt tên cho mỗi ô theo nhãn của nó. Một ngày tháng hoặc chữ ký được nhận ra nhờ nhãn của nó. Các ô trống trong bảng cũng được gán một ô điền, đặt tên theo tiêu đề cột và nhãn hàng.',
        },
        {
          titre: 'Thêm hoặc chỉnh sửa thủ công',
          texte:
            'Chọn một loại («Văn bản», «Vùng văn bản», «Hộp kiểm», «Chọn một», «Danh sách thả xuống», «Danh sách chọn nhiều», «Ngày tháng», «Chữ ký», «Nút bấm») rồi vẽ ô điền lên trang. Ở chế độ «Chọn», nhấp vào một ô điền sẽ mở thuộc tính của nó: tên, «Bắt buộc», giá trị mặc định, cỡ chữ, «Một ký tự mỗi ô».',
        },
        {
          titre: 'Lưu biểu mẫu',
          texte:
            'Chọn hình thức của các ô điền («Tô sáng», «Có khung viền» hoặc «Vô hình»), rồi nhấp vào «Lưu biểu mẫu». Tệp PDF điền được trong Acrobat Reader, ứng dụng xem trước của macOS hoặc một trình duyệt.',
        },
      ],
      note:
        'Việc phát hiện dựa trên những gì được viết hoặc vẽ trên trang: hãy kiểm tra lại các ô được đề xuất, đặc biệt trong một bảng có ô gộp, nơi hệ thống giả định một lưới đều đặn. Các hành động của nút bấm (in, xóa, gửi qua email) hoạt động trong Acrobat Reader; các trình đọc khác có thể bỏ qua chúng.',
    },
  },
  'odt-vers-pdf': {
    fr: {
      titre: 'Comment convertir un fichier ODT en PDF, étape par étape',
      intro:
        'Un document LibreOffice ou OpenOffice devient un PDF sans installer de logiciel : le fichier est lu et recomposé dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez vos fichiers OpenDocument',
          texte:
            'Glissez un ou plusieurs fichiers .odt, .ods ou .odp dans la zone de dépôt, ou cliquez pour les choisir. Leurs modèles (.ott, .ots, .otp) sont acceptés aussi.',
        },
        {
          titre: 'Gardez ou retirez les signets',
          texte:
            'La case « Signets d’après les titres », cochée par défaut, transforme les titres du document en table des matières cliquable du PDF.',
        },
        {
          titre: 'Cliquez sur « Convertir en PDF »',
          texte:
            'Chaque fichier devient un PDF au vrai texte, sélectionnable et cherchable ; plusieurs fichiers sont réunis dans une archive ZIP.',
        },
        {
          titre: 'Lisez la liste des adaptations',
          texte:
            'Sous le bouton de téléchargement, une liste signale ce qui a été adapté : notes regroupées à la fin, polices remplacées, graphiques ou formes non repris.',
        },
      ],
      note:
        'La mise en page est reconstruite, pas copiée au pixel près : un courrier, un rapport ou un tableau sortent fidèles, une maquette élaborée bouge. Les polices du document sont remplacées par Helvetica, Times ou Courier selon leur famille.',
    },
    de: {
      titre: 'ODT in PDF umwandeln: Schritt für Schritt',
      intro:
        'Ein LibreOffice- oder OpenOffice-Dokument wird zum PDF, ohne Software zu installieren: Die Datei wird in Ihrem Browser gelesen und neu aufgebaut.',
      steps: [
        {
          titre: 'Legen Sie Ihre OpenDocument-Dateien ab',
          texte:
            'Ziehen Sie eine oder mehrere .odt-, .ods- oder .odp-Dateien in das Ablagefeld oder klicken Sie, um sie auszuwählen. Auch ihre Vorlagen (.ott, .ots, .otp) werden angenommen.',
        },
        {
          titre: 'Behalten oder entfernen Sie die Lesezeichen',
          texte:
            'Das standardmässig aktivierte Feld «Lesezeichen aus den Überschriften» macht die Überschriften des Dokuments zum anklickbaren Inhaltsverzeichnis des PDF.',
        },
        {
          titre: 'Klicken Sie auf «In PDF umwandeln»',
          texte:
            'Jede Datei wird zu einem PDF mit echtem, markier- und durchsuchbarem Text; mehrere Dateien werden in einem ZIP-Archiv zusammengefasst.',
        },
        {
          titre: 'Lesen Sie die Liste der Anpassungen',
          texte:
            'Unter dem Download-Knopf zeigt eine Liste, was angepasst wurde: Fussnoten am Ende gesammelt, Schriften ersetzt, Diagramme oder Formen nicht übernommen.',
        },
      ],
      note:
        'Das Layout wird neu aufgebaut, nicht pixelgenau kopiert: Brief, Bericht oder Tabelle bleiben originalgetreu, aufwendige Gestaltungen verschieben sich. Die Schriften des Dokuments werden je nach Familie durch Helvetica, Times oder Courier ersetzt.',
    },
    it: {
      titre: 'Come convertire un file ODT in PDF, passo dopo passo',
      intro:
        'Un documento LibreOffice o OpenOffice diventa un PDF senza installare programmi: il file viene letto e ricomposto nel Suo browser.',
      steps: [
        {
          titre: 'Depositi i Suoi file OpenDocument',
          texte:
            'Trascini uno o più file .odt, .ods o .odp nell’area di deposito, oppure clicchi per sceglierli. Sono accettati anche i relativi modelli (.ott, .ots, .otp).',
        },
        {
          titre: 'Tenga o tolga i segnalibri',
          texte:
            'La casella «Segnalibri dai titoli», attiva per impostazione predefinita, trasforma i titoli del documento nell’indice cliccabile del PDF.',
        },
        {
          titre: 'Clicchi su «Converti in PDF»',
          texte:
            'Ogni file diventa un PDF con testo vero, selezionabile e ricercabile; più file vengono riuniti in un archivio ZIP.',
        },
        {
          titre: 'Legga l’elenco degli adattamenti',
          texte:
            'Sotto il pulsante di download, un elenco segnala ciò che è stato adattato: note raccolte alla fine, caratteri sostituiti, grafici o forme non ripresi.',
        },
      ],
      note:
        'L’impaginazione è ricostruita, non copiata al pixel: una lettera, un rapporto o una tabella restano fedeli, un layout elaborato si sposta. I caratteri del documento sono sostituiti da Helvetica, Times o Courier secondo la loro famiglia.',
    },
    en: {
      titre: 'How to convert an ODT file to PDF, step by step',
      intro:
        'A LibreOffice or OpenOffice document becomes a PDF without installing software: the file is read and rebuilt in your browser.',
      steps: [
        {
          titre: 'Drop your OpenDocument files',
          texte:
            'Drag one or more .odt, .ods or .odp files into the drop area, or click to choose them. Their templates (.ott, .ots, .otp) are accepted too.',
        },
        {
          titre: 'Keep or drop the bookmarks',
          texte:
            'The “Bookmarks from headings” box, ticked by default, turns the document’s headings into the PDF’s clickable outline.',
        },
        {
          titre: 'Click “Convert to PDF”',
          texte:
            'Each file becomes a PDF with real, selectable and searchable text; several files are bundled into a ZIP archive.',
        },
        {
          titre: 'Read the list of adjustments',
          texte:
            'Below the download button, a list shows what was adjusted: footnotes gathered at the end, fonts replaced, charts or shapes not carried over.',
        },
      ],
      note:
        'The layout is rebuilt, not copied pixel for pixel: a letter, a report or a spreadsheet stay faithful, an elaborate design shifts. The document’s fonts are replaced with Helvetica, Times or Courier depending on their family.',
    },
    es: {
      titre: 'Cómo convertir un archivo ODT a PDF, paso a paso',
      intro:
        'Un documento de LibreOffice u OpenOffice se convierte en PDF sin instalar programas: el archivo se lee y se recompone en su navegador.',
      steps: [
        {
          titre: 'Suelte sus archivos OpenDocument',
          texte:
            'Arrastre uno o varios archivos .odt, .ods u .odp a la zona de depósito, o haga clic para elegirlos. También se aceptan sus plantillas (.ott, .ots, .otp).',
        },
        {
          titre: 'Conserve o quite los marcadores',
          texte:
            'La casilla «Marcadores a partir de los títulos», marcada por defecto, convierte los títulos del documento en el índice pulsable del PDF.',
        },
        {
          titre: 'Haga clic en «Convertir a PDF»',
          texte:
            'Cada archivo se convierte en un PDF con texto real, seleccionable y buscable; varios archivos se reúnen en un archivo ZIP.',
        },
        {
          titre: 'Lea la lista de adaptaciones',
          texte:
            'Bajo el botón de descarga, una lista indica lo que se adaptó: notas agrupadas al final, fuentes sustituidas, gráficos o formas no conservados.',
        },
      ],
      note:
        'El diseño se reconstruye, no se copia píxel a píxel: una carta, un informe o una hoja de cálculo salen fieles, una maqueta elaborada se mueve. Las fuentes del documento se sustituyen por Helvetica, Times o Courier según su familia.',
    },
    pt: {
      titre: 'Como converter um arquivo ODT para PDF, passo a passo',
      intro:
        'Um documento do LibreOffice ou OpenOffice vira PDF sem instalar programas: o arquivo é lido e recomposto no seu navegador.',
      steps: [
        {
          titre: 'Solte os seus arquivos OpenDocument',
          texte:
            'Arraste um ou mais arquivos .odt, .ods ou .odp para a área de envio, ou clique para escolhê-los. Os modelos (.ott, .ots, .otp) também são aceitos.',
        },
        {
          titre: 'Mantenha ou retire os marcadores',
          texte:
            'A caixa «Marcadores a partir dos títulos», marcada por padrão, transforma os títulos do documento no sumário clicável do PDF.',
        },
        {
          titre: 'Clique em «Converter para PDF»',
          texte:
            'Cada arquivo vira um PDF com texto de verdade, selecionável e pesquisável; vários arquivos são reunidos em um arquivo ZIP.',
        },
        {
          titre: 'Leia a lista de adaptações',
          texte:
            'Abaixo do botão de download, uma lista indica o que foi adaptado: notas reunidas no fim, fontes substituídas, gráficos ou formas não mantidos.',
        },
      ],
      note:
        'O layout é reconstruído, não copiado pixel a pixel: uma carta, um relatório ou uma planilha saem fiéis, uma diagramação elaborada se desloca. As fontes do documento são substituídas por Helvetica, Times ou Courier conforme a família.',
    },
    hi: {
      titre: 'ODT फ़ाइल को PDF में कैसे बदलें, चरण-दर-चरण',
      intro:
        'LibreOffice या OpenOffice का दस्तावेज़ बिना कोई सॉफ़्टवेयर इंस्टॉल किए PDF बन जाता है: फ़ाइल आपके ब्राउज़र में पढ़ी और दोबारा बनाई जाती है।',
      steps: [
        {
          titre: 'अपनी OpenDocument फ़ाइलें छोड़ें',
          texte:
            'एक या कई .odt, .ods या .odp फ़ाइलें छोड़ने वाले क्षेत्र में खींचें, या उन्हें चुनने के लिए क्लिक करें। उनके टेम्पलेट (.ott, .ots, .otp) भी स्वीकार हैं।',
        },
        {
          titre: 'बुकमार्क रखें या हटाएँ',
          texte:
            '“शीर्षकों के आधार पर बुकमार्क” वाला खाना, जो डिफ़ॉल्ट रूप से चुना रहता है, दस्तावेज़ के शीर्षकों को PDF की क्लिक करने योग्य विषय-सूची बना देता है।',
        },
        {
          titre: '“PDF में बदलें” पर क्लिक करें',
          texte:
            'हर फ़ाइल असली टेक्स्ट वाली PDF बन जाती है, जिसे चुना और खोजा जा सकता है; कई फ़ाइलें एक ZIP आर्काइव में जोड़ी जाती हैं।',
        },
        {
          titre: 'अनुकूलनों की सूची पढ़ें',
          texte:
            'डाउनलोड बटन के नीचे की सूची बताती है कि क्या अनुकूलित हुआ: अंत में इकट्ठा किए फ़ुटनोट, बदले गए फ़ॉन्ट, न लिए गए चार्ट या आकृतियाँ।',
        },
      ],
      note:
        'लेआउट दोबारा बनाया जाता है, पिक्सेल-दर-पिक्सेल कॉपी नहीं होता: पत्र, रिपोर्ट या तालिका हू-ब-हू निकलते हैं, कोई विस्तृत डिज़ाइन खिसकता है। दस्तावेज़ के फ़ॉन्ट अपने परिवार के अनुसार Helvetica, Times या Courier से बदल दिए जाते हैं।',
    },
    ar: {
      titre: 'كيف تحوّل ملف ODT إلى PDF، خطوة بخطوة',
      intro:
        'يصبح مستند LibreOffice أو OpenOffice ملف PDF دون تثبيت أي برنامج: فيُقرأ الملف ويُعاد تركيبه داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملفات OpenDocument',
          texte:
            'اسحب ملفًا أو عدة ملفات .odt أو .ods أو .odp إلى منطقة الإفلات، أو انقر لاختيارها. وتُقبل قوالبها (.ott و.ots و.otp) أيضًا.',
        },
        {
          titre: 'أبقِ الإشارات المرجعية أو أزلها',
          texte:
            'تحوّل الخانة «إشارات مرجعية بحسب العناوين»، المحدَّدة افتراضيًا، عناوين المستند إلى جدول المحتويات القابل للنقر في ملف PDF.',
        },
        {
          titre: 'انقر على «التحويل إلى PDF»',
          texte:
            'يصبح كل ملف PDF بنص حقيقي، قابلًا للتحديد والبحث؛ وتُجمَّع عدة ملفات في أرشيف ZIP.',
        },
        {
          titre: 'اقرأ قائمة التعديلات',
          texte:
            'تحت زر التنزيل، تشير قائمة إلى ما جرى تكييفه: حواشٍ مجمَّعة في النهاية، وخطوط مستبدلة، ورسوم بيانية أو أشكال لم تُنقل.',
        },
      ],
      note:
        'يُعاد بناء التنسيق ولا يُنسخ بدقة البكسل: فالرسالة أو التقرير أو الجدول تخرج أمينة، أما التصميم المعقّد فيتحرك. وتُستبدل خطوط المستند بـHelvetica أو Times أو Courier بحسب عائلتها.',
    },
    th: {
      titre: 'วิธีแปลงไฟล์ ODT เป็น PDF ทีละขั้นตอน',
      intro:
        'เอกสาร LibreOffice หรือ OpenOffice กลายเป็น PDF โดยไม่ต้องติดตั้งซอฟต์แวร์ ไฟล์ถูกอ่านและจัดวางใหม่ในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วางไฟล์ OpenDocument ของคุณ',
          texte:
            'ลากไฟล์ .odt, .ods หรือ .odp หนึ่งไฟล์หรือมากกว่ามาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก แม่แบบของไฟล์เหล่านี้ (.ott, .ots, .otp) ก็รับด้วย',
        },
        {
          titre: 'เก็บหรือนำบุ๊กมาร์กออก',
          texte:
            'ช่อง “บุ๊กมาร์กตามหัวเรื่อง” ซึ่งเลือกไว้ตามค่าเริ่มต้น เปลี่ยนหัวเรื่องของเอกสารเป็นสารบัญที่คลิกได้ของ PDF',
        },
        {
          titre: 'คลิก “แปลงเป็น PDF”',
          texte:
            'แต่ละไฟล์กลายเป็น PDF ที่มีข้อความจริง เลือกและค้นหาได้ หลายไฟล์จะรวมอยู่ในไฟล์ ZIP',
        },
        {
          titre: 'อ่านรายการสิ่งที่ปรับ',
          texte:
            'ใต้ปุ่มดาวน์โหลด รายการจะแจ้งสิ่งที่ถูกปรับ ได้แก่ เชิงอรรถที่รวมไว้ท้ายเอกสาร แบบอักษรที่ถูกแทนที่ กราฟหรือรูปทรงที่ไม่ถูกนำมา',
        },
      ],
      note:
        'เลย์เอาต์ถูกสร้างขึ้นใหม่ ไม่ได้คัดลอกตรงทุกพิกเซล จดหมาย รายงาน หรือตารางจะออกมาตรงต้นฉบับ แต่แบบที่ซับซ้อนอาจขยับ แบบอักษรของเอกสารถูกแทนที่ด้วย Helvetica, Times หรือ Courier ตามตระกูลของแบบอักษร',
    },
    ja: {
      titre: 'ODTファイルをPDFに変換する手順',
      intro:
        'LibreOfficeやOpenOfficeのドキュメントが、ソフトをインストールせずにPDFになります。ファイルは、お使いのブラウザー内で読み取られ、組み直されます。',
      steps: [
        {
          titre: 'OpenDocumentのファイルをドロップする',
          texte:
            '.odt、.ods、.odpのファイルを1つまたは複数、ドロップ領域にドラッグするか、クリックして選択します。テンプレート（.ott、.ots、.otp）にも対応しています。',
        },
        {
          titre: 'しおりを残すか、外すかを選ぶ',
          texte:
            '「見出しからしおりを作成」のチェックは、既定でオンになっており、ドキュメントの見出しを、PDFのクリックできる目次にします。',
        },
        {
          titre: '「PDFに変換」をクリックする',
          texte:
            '各ファイルが、選択でき検索できる、本物のテキスト付きのPDFになります。複数のファイルは、ZIPファイルにまとめられます。',
        },
        {
          titre: '調整の一覧を読む',
          texte:
            'ダウンロードボタンの下に、調整された内容の一覧が表示されます。末尾にまとめた脚注、置き換えたフォント、保持されなかったグラフや図形などです。',
        },
      ],
      note:
        'レイアウトは、再構成されるもので、ピクセル単位のコピーではありません。手紙、報告書、表計算は忠実に仕上がり、凝ったレイアウトはずれることがあります。ドキュメントのフォントは、系統に応じて、Helvetica、Times、Courierに置き換えられます。',
    },
    uk: {
      titre: 'Як конвертувати файл ODT у PDF, крок за кроком',
      intro:
        'Документ LibreOffice чи OpenOffice стає PDF без встановлення програм: файл читається й перескладається у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть Ваші файли OpenDocument',
          texte:
            'Перетягніть один чи кілька файлів .odt, .ods або .odp у зону перетягування або натисніть, щоб їх вибрати. Їхні шаблони (.ott, .ots, .otp) також приймаються.',
        },
        {
          titre: 'Залиште чи приберіть закладки',
          texte:
            'Прапорець «Закладки із заголовків», позначений за замовчуванням, перетворює заголовки документа на клікабельний зміст PDF.',
        },
        {
          titre: 'Натисніть «Конвертувати в PDF»',
          texte:
            'Кожен файл стає PDF зі справжнім текстом, придатним для виділення й пошуку; кілька файлів обʼєднуються в архів ZIP.',
        },
        {
          titre: 'Прочитайте список адаптацій',
          texte:
            'Під кнопкою завантаження список вказує, що було адаптовано: виноски, зібрані наприкінці, замінені шрифти, не перенесені діаграми чи фігури.',
        },
      ],
      note:
        'Верстка відтворюється, а не копіюється з точністю до пікселя: лист, звіт чи таблиця виходять вірними, складний макет зміщується. Шрифти документа замінюються на Helvetica, Times чи Courier залежно від їхнього сімейства.',
    },
    ko: {
      titre: 'ODT 파일을 PDF로 변환하는 방법, 단계별 안내',
      intro:
        'LibreOffice나 OpenOffice 문서가 프로그램을 설치하지 않고 PDF가 됩니다. 파일은 사용자의 브라우저에서 읽히고 다시 구성됩니다.',
      steps: [
        {
          titre: 'OpenDocument 파일을 놓으세요',
          texte:
            '.odt, .ods, .odp 파일을 하나 이상 업로드 영역으로 끌어다 놓거나 클릭하여 선택하세요. 서식 파일(.ott, .ots, .otp)도 지원됩니다.',
        },
        {
          titre: '책갈피를 유지하거나 빼세요',
          texte:
            '기본으로 선택되어 있는 「제목에서 책갈피 만들기」 체크 박스는 문서의 제목을 PDF의 클릭 가능한 목차로 만듭니다.',
        },
        {
          titre: '「PDF로 변환」을 클릭하세요',
          texte:
            '각 파일이 선택하고 검색할 수 있는 실제 텍스트가 있는 PDF가 되며, 여러 파일은 ZIP 파일 하나로 모입니다.',
        },
        {
          titre: '조정 목록을 읽으세요',
          texte:
            '내려받기 버튼 아래의 목록이 조정된 내용을 알려 줍니다: 끝에 모인 각주, 대체된 글꼴, 유지되지 않은 차트나 도형입니다.',
        },
      ],
      note:
        '레이아웃은 픽셀 단위로 복사되는 것이 아니라 다시 구성됩니다. 편지, 보고서, 스프레드시트는 충실하게 나오고 정교한 편집 디자인은 달라집니다. 문서의 글꼴은 계열에 따라 Helvetica, Times 또는 Courier로 대체됩니다.',
    },
    ru: {
      titre: 'Как преобразовать файл ODT в PDF, шаг за шагом',
      intro:
        'Документ LibreOffice или OpenOffice становится PDF без установки программ: файл читается и пересобирается в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите ваши файлы OpenDocument',
          texte:
            'Перетащите один или несколько файлов .odt, .ods или .odp в область загрузки или нажмите, чтобы выбрать их. Их шаблоны (.ott, .ots, .otp) тоже принимаются.',
        },
        {
          titre: 'Оставьте или уберите закладки',
          texte:
            'Флажок «Закладки по заголовкам», по умолчанию отмеченный, превращает заголовки документа в кликабельное оглавление PDF.',
        },
        {
          titre: 'Нажмите «Преобразовать в PDF»',
          texte:
            'Каждый файл становится PDF с настоящим текстом, который можно выделять и искать; несколько файлов собираются в ZIP-архив.',
        },
        {
          titre: 'Прочтите список адаптаций',
          texte:
            'Под кнопкой скачивания список указывает, что было адаптировано: сноски, собранные в конце, замена шрифтов, не перенесённые диаграммы или фигуры.',
        },
      ],
      note:
        'Вёрстка воссоздаётся, а не копируется с точностью до пикселя: письмо, отчёт или таблица получаются точными, сложный макет смещается. Шрифты документа заменяются на Helvetica, Times или Courier в зависимости от их семейства.',
    },
    zh: {
      titre: '如何把 ODT 文件转换为 PDF，一步一步来',
      intro:
        'LibreOffice 或 OpenOffice 文档无需安装任何软件，就能变成 PDF：文件在您的浏览器中被读取并重新排版。',
      steps: [
        {
          titre: '放入您的 OpenDocument 文件',
          texte:
            '把一个或多个 .odt、.ods 或 .odp 文件拖入放置区，或点击选择它们。它们的模板（.ott、.ots、.otp）同样支持。',
        },
        {
          titre: '保留或取消书签',
          texte:
            '“根据标题生成书签”这一选项默认已勾选，它会把文档中的标题变成 PDF 中可点击的目录。',
        },
        {
          titre: '点击“转换为 PDF”',
          texte:
            '每个文件都会变成带真实文字、可选中、可搜索的 PDF；多个文件会合并放入一个 ZIP 压缩包。',
        },
        {
          titre: '查看调整清单',
          texte:
            '在下载按钮下方，有一份清单指出哪些内容做了调整：集中放在末尾的注释、被替换的字体、没有保留的图表或形状。',
        },
      ],
      note:
        '版式是重新构建的，而不是精确到像素的复制：信函、报告或表格还原得很忠实，精心设计的版面则会有偏差。文档中的字体会按其字体族，替换为 Helvetica、Times 或 Courier。',
    },
    pl: {
      titre: 'Jak przekonwertować plik ODT na PDF, krok po kroku',
      intro:
        'Dokument LibreOffice lub OpenOffice zamienia się w PDF bez instalowania programów: plik jest odczytywany i składany na nowo w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Upuść swoje pliki OpenDocument',
          texte:
            'Przeciągnij jeden lub kilka plików .odt, .ods lub .odp do strefy przesyłania, albo kliknij, aby je wybrać. Szablony (.ott, .ots, .otp) są też akceptowane.',
        },
        {
          titre: 'Zachowaj lub usuń zakładki',
          texte:
            'Pole „Zakładki na podstawie nagłówków”, domyślnie zaznaczone, zamienia nagłówki dokumentu w klikalny spis treści pliku PDF.',
        },
        {
          titre: 'Kliknij „Przekonwertuj na PDF”',
          texte:
            'Każdy plik zamienia się w plik PDF z prawdziwym tekstem, zaznaczalnym i przeszukiwalnym; kilka plików jest zbieranych w jeden plik ZIP.',
        },
        {
          titre: 'Przeczytaj listę dostosowań',
          texte:
            'Pod przyciskiem pobierania lista wskazuje, co zostało dostosowane: przypisy zebrane na końcu, zastąpione czcionki, niezachowane wykresy lub kształty.',
        },
      ],
      note:
        'Układ jest odtwarzany, a nie kopiowany piksel w piksel: list, raport lub arkusz wychodzą wiernie, rozbudowany skład się przesuwa. Czcionki dokumentu są zastępowane przez Helvetica, Times lub Courier, zależnie od rodziny.',
    },
    tr: {
      titre: 'Bir ODT dosyası PDF’e nasıl dönüştürülür, adım adım',
      intro:
        'Bir LibreOffice veya OpenOffice belgesi, yazılım kurmadan bir PDF’e dönüşür: dosya tarayıcınızda okunur ve yeniden oluşturulur.',
      steps: [
        {
          titre: 'OpenDocument dosyalarınızı bırakın',
          texte:
            'Bir veya birden fazla .odt, .ods ya da .odp dosyasını bırakma alanına sürükleyin ya da seçmek için tıklayın. Bunların şablonları (.ott, .ots, .otp) da kabul edilir.',
        },
        {
          titre: 'Yer imlerini koruyun veya kaldırın',
          texte:
            'Varsayılan olarak işaretli olan «Başlıklara göre yer imleri» kutusu, belgenin başlıklarını PDF’in tıklanabilir içindekiler listesine dönüştürür.',
        },
        {
          titre: '«PDF’e dönüştür»e tıklayın',
          texte:
            'Her dosya, seçilebilir ve aranabilir gerçek metinli bir PDF’e dönüşür; birden fazla dosya bir ZIP arşivinde birleştirilir.',
        },
        {
          titre: 'Uyarlamalar listesini okuyun',
          texte:
            'İndirme düğmesinin altında bir liste nelerin uyarlandığını belirtir: sonunda toplanan notlar, değiştirilen yazı tipleri, aktarılmayan grafikler veya şekiller.',
        },
      ],
      note:
        'Sayfa düzeni piksel piksel kopyalanmaz, yeniden oluşturulur: bir mektup, bir rapor veya bir tablo aslına sadık çıkar, ayrıntılı bir tasarım kayar. Belgenin yazı tipleri, ailelerine göre Helvetica, Times veya Courier ile değiştirilir.',
    },
    id: {
      titre: 'Cara mengonversi berkas ODT ke PDF, langkah demi langkah',
      intro:
        'Dokumen LibreOffice atau OpenOffice menjadi PDF tanpa memasang perangkat lunak: berkas dibaca dan disusun ulang di peramban Anda.',
      steps: [
        {
          titre: 'Letakkan berkas OpenDocument Anda',
          texte:
            'Seret satu atau beberapa berkas .odt, .ods, atau .odp ke area penempatan, atau klik untuk memilihnya. Templatnya (.ott, .ots, .otp) juga diterima.',
        },
        {
          titre: 'Simpan atau hapus penanda',
          texte:
            'Kotak centang «Penanda dari judul», yang tercentang secara bawaan, mengubah judul-judul dokumen menjadi daftar isi PDF yang dapat diklik.',
        },
        {
          titre: 'Klik «Konversi ke PDF»',
          texte:
            'Setiap berkas menjadi PDF dengan teks asli, dapat dipilih dan dicari; beberapa berkas digabungkan dalam satu arsip ZIP.',
        },
        {
          titre: 'Baca daftar penyesuaian',
          texte:
            'Di bawah tombol unduh, sebuah daftar menunjukkan apa yang disesuaikan: catatan kaki dikumpulkan di akhir, font diganti, grafik atau bentuk yang tidak dipertahankan.',
        },
      ],
      note:
        'Tata letak disusun ulang, bukan disalin persis piksel demi piksel: surat, laporan, atau tabel keluar sesuai aslinya, sedangkan rancangan yang rumit dapat bergeser. Font dokumen diganti dengan Helvetica, Times, atau Courier sesuai keluarganya.',
    },
    nl: {
      titre: 'Hoe u een ODT-bestand omzet naar PDF, stap voor stap',
      intro:
        'Een document van LibreOffice of OpenOffice wordt PDF zonder programma’s te installeren: het bestand wordt gelezen en herbouwd in uw browser.',
      steps: [
        {
          titre: 'Sleep uw OpenDocument-bestanden hierheen',
          texte:
            'Sleep een of meerdere .odt-, .ods- of .odp-bestanden naar het invoervak, of klik om ze te kiezen. De sjablonen (.ott, .ots, .otp) worden ook geaccepteerd.',
        },
        {
          titre: 'Behoud of verwijder de bladwijzers',
          texte:
            'Het vakje «Bladwijzers op basis van de titels», standaard aangevinkt, zet de titels van het document om in de klikbare inhoudsopgave van de PDF.',
        },
        {
          titre: 'Klik op «Omzetten naar PDF»',
          texte:
            'Elk bestand wordt een PDF met echte, selecteerbare en doorzoekbare tekst; meerdere bestanden worden samengevoegd in een ZIP-bestand.',
        },
        {
          titre: 'Lees de lijst met aanpassingen',
          texte:
            'Onder de downloadknop geeft een lijst aan wat is aangepast: voetnoten samengevoegd aan het einde, vervangen lettertypen, niet-behouden grafieken of vormen.',
        },
      ],
      note:
        'De opmaak wordt herbouwd, niet pixel voor pixel gekopieerd: een brief, een verslag of een spreadsheet komen er getrouw uit, een uitgewerkte lay-out verschuift. De lettertypen van het document worden vervangen door Helvetica, Times of Courier naargelang de familie.',
    },
    vi: {
      titre: 'Cách chuyển tệp ODT sang PDF, từng bước',
      intro:
        'Một tài liệu LibreOffice hoặc OpenOffice trở thành PDF mà không cần cài phần mềm nào: tệp được đọc và dựng lại ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Thả tệp OpenDocument của bạn vào',
          texte:
            'Kéo một hoặc nhiều tệp .odt, .ods hay .odp vào khu vực thả, hoặc nhấp để chọn. Các mẫu tương ứng (.ott, .ots, .otp) cũng được chấp nhận.',
        },
        {
          titre: 'Giữ lại hoặc bỏ dấu trang',
          texte:
            'Ô «Dấu trang theo tiêu đề», được chọn sẵn theo mặc định, biến các tiêu đề của tài liệu thành mục lục có thể nhấp trong PDF.',
        },
        {
          titre: 'Nhấp vào «Chuyển sang PDF»',
          texte:
            'Mỗi tệp trở thành một PDF với văn bản thật, có thể chọn và tìm kiếm được; nhiều tệp được gộp vào một tệp nén ZIP.',
        },
        {
          titre: 'Đọc danh sách các thay đổi',
          texte:
            'Bên dưới nút tải xuống, một danh sách cho biết những gì đã được điều chỉnh: chú thích được gom lại ở cuối, phông chữ được thay thế, biểu đồ hoặc hình dạng không được giữ nguyên.',
        },
      ],
      note:
        'Bố cục được dựng lại chứ không sao chép từng điểm ảnh: một lá thư, một báo cáo hay một bảng tính ra kết quả trung thực, còn một bản thiết kế cầu kỳ thì có thể xê dịch. Phông chữ của tài liệu được thay bằng Helvetica, Times hoặc Courier tùy theo họ phông chữ gốc.',
    },
  },
  'markdown-vers-pdf': {
    fr: {
      titre: 'Comment convertir un fichier Markdown en PDF, étape par étape',
      intro:
        'Un fichier .md, ou un texte copié depuis un éditeur, devient un PDF mis en page, sans installer Pandoc ni envoyer le texte.',
      steps: [
        {
          titre: 'Déposez le fichier ou collez le texte',
          texte:
            'En « Fichiers », glissez un ou plusieurs fichiers .md ou .txt, avec les images qu’ils citent. En « Texte collé », collez votre Markdown dans la zone prévue.',
        },
        {
          titre: 'Réglez la mise en page',
          texte:
            'Choisissez le « Format du papier » (A4, Letter, A5), l’orientation, les « Marges », la « Police » (Helvetica, Times ou Courier) et la « Taille du texte ».',
        },
        {
          titre: 'Numérotez et gardez les signets',
          texte:
            '« Numéroter les pages » inscrit « 1 / 12 » en bas de chaque page ; « Signets d’après les titres » transforme les titres #, ## et ### en table des matières cliquable.',
        },
        {
          titre: 'Cliquez sur « Convertir en PDF »',
          texte:
            'Le PDF garde les tableaux, les blocs de code, les listes de tâches et les liens cliquables. Plusieurs fichiers sont réunis dans une archive ZIP.',
        },
      ],
      note:
        'Les images en ligne ne sont pas téléchargées, par principe : rien ne sort de l’appareil. Leur texte de remplacement s’affiche à leur place ; déposez les images avec le fichier pour les inclure.',
    },
    de: {
      titre: 'Markdown in PDF umwandeln: Schritt für Schritt',
      intro:
        'Eine .md-Datei oder aus einem Editor kopierter Text wird zu einem gesetzten PDF, ohne Pandoc zu installieren und ohne den Text hochzuladen.',
      steps: [
        {
          titre: 'Legen Sie die Datei ab oder fügen Sie den Text ein',
          texte:
            'Unter «Dateien» ziehen Sie eine oder mehrere .md- oder .txt-Dateien samt den darin verwendeten Bildern ins Ablagefeld. Unter «Eingefügter Text» fügen Sie Ihr Markdown in das vorgesehene Feld ein.',
        },
        {
          titre: 'Legen Sie das Seitenlayout fest',
          texte:
            'Wählen Sie das «Papierformat» (A4, Letter, A5), die Ausrichtung, die «Ränder», die «Schrift» (Helvetica, Times oder Courier) und die «Schriftgrösse».',
        },
        {
          titre: 'Nummerieren Sie und behalten Sie die Lesezeichen',
          texte:
            '«Seiten nummerieren» setzt «1 / 12» unten auf jede Seite; «Lesezeichen aus den Überschriften» macht aus den Überschriften #, ## und ### ein anklickbares Inhaltsverzeichnis.',
        },
        {
          titre: 'Klicken Sie auf «In PDF umwandeln»',
          texte:
            'Das PDF behält Tabellen, Codeblöcke, Aufgabenlisten und anklickbare Links. Mehrere Dateien werden in einem ZIP-Archiv zusammengefasst.',
        },
      ],
      note:
        'Online-Bilder werden grundsätzlich nicht geladen: Nichts verlässt das Gerät. An ihrer Stelle steht ihr Alternativtext; legen Sie die Bilder mit der Datei ab, um sie einzubinden.',
    },
    it: {
      titre: 'Come convertire un file Markdown in PDF, passo dopo passo',
      intro:
        'Un file .md, o un testo copiato da un editor, diventa un PDF impaginato, senza installare Pandoc né inviare il testo.',
      steps: [
        {
          titre: 'Depositi il file o incolli il testo',
          texte:
            'In «File», trascini uno o più file .md o .txt, con le immagini che citano. In «Testo incollato», incolli il Suo Markdown nell’area prevista.',
        },
        {
          titre: 'Regoli l’impaginazione',
          texte:
            'Scelga il «Formato della carta» (A4, Letter, A5), l’orientamento, i «Margini», il «Carattere» (Helvetica, Times o Courier) e la «Dimensione del testo».',
        },
        {
          titre: 'Numeri le pagine e tenga i segnalibri',
          texte:
            '«Numerare le pagine» scrive «1 / 12» in fondo a ogni pagina; «Segnalibri dai titoli» trasforma i titoli #, ## e ### in un indice cliccabile.',
        },
        {
          titre: 'Clicchi su «Converti in PDF»',
          texte:
            'Il PDF conserva tabelle, blocchi di codice, elenchi di attività e link cliccabili. Più file vengono riuniti in un archivio ZIP.',
        },
      ],
      note:
        'Le immagini online non vengono scaricate, per principio: nulla esce dal dispositivo. Al loro posto compare il testo alternativo; depositi le immagini con il file per includerle.',
    },
    en: {
      titre: 'How to convert a Markdown file to PDF, step by step',
      intro:
        'A .md file, or text copied from an editor, becomes a laid-out PDF, without installing Pandoc or uploading the text.',
      steps: [
        {
          titre: 'Drop the file or paste the text',
          texte:
            'Under “Files”, drag one or more .md or .txt files, together with the images they reference. Under “Pasted text”, paste your Markdown into the box.',
        },
        {
          titre: 'Set the page layout',
          texte:
            'Choose the “Paper size” (A4, Letter, A5), the orientation, the “Margins”, the “Font” (Helvetica, Times or Courier) and the “Text size”.',
        },
        {
          titre: 'Number the pages and keep the bookmarks',
          texte:
            '“Number the pages” writes “1 / 12” at the bottom of each page; “Bookmarks from headings” turns #, ## and ### headings into a clickable outline.',
        },
        {
          titre: 'Click “Convert to PDF”',
          texte:
            'The PDF keeps tables, code blocks, task lists and clickable links. Several files are bundled into a ZIP archive.',
        },
      ],
      note:
        'Online images are never downloaded, on principle: nothing leaves the device. Their alt text is shown instead; drop the images with the file to include them.',
    },
    es: {
      titre: 'Cómo convertir un archivo Markdown a PDF, paso a paso',
      intro:
        'Un archivo .md, o un texto copiado desde un editor, se convierte en un PDF maquetado, sin instalar Pandoc ni enviar el texto.',
      steps: [
        {
          titre: 'Suelte el archivo o pegue el texto',
          texte:
            'En «Archivos», arrastre uno o varios archivos .md o .txt, con las imágenes que citan. En «Texto pegado», pegue su Markdown en la zona prevista.',
        },
        {
          titre: 'Ajuste el diseño de página',
          texte:
            'Elija el «Tamaño del papel» (A4, Letter, A5), la orientación, los «Márgenes», la «Fuente» (Helvetica, Times o Courier) y el «Tamaño del texto».',
        },
        {
          titre: 'Numere las páginas y conserve los marcadores',
          texte:
            '«Numerar las páginas» escribe «1 / 12» al pie de cada página; «Marcadores a partir de los títulos» convierte los títulos #, ## y ### en un índice pulsable.',
        },
        {
          titre: 'Haga clic en «Convertir a PDF»',
          texte:
            'El PDF conserva tablas, bloques de código, listas de tareas y enlaces pulsables. Varios archivos se reúnen en un archivo ZIP.',
        },
      ],
      note:
        'Las imágenes en línea no se descargan, por principio: nada sale del dispositivo. En su lugar aparece su texto alternativo; suelte las imágenes con el archivo para incluirlas.',
    },
    pt: {
      titre: 'Como converter um arquivo Markdown para PDF, passo a passo',
      intro:
        'Um arquivo .md, ou um texto copiado de um editor, vira um PDF diagramado, sem instalar o Pandoc nem enviar o texto.',
      steps: [
        {
          titre: 'Solte o arquivo ou cole o texto',
          texte:
            'Em «Arquivos», arraste um ou mais arquivos .md ou .txt, com as imagens que eles citam. Em «Texto colado», cole o seu Markdown na área prevista.',
        },
        {
          titre: 'Ajuste o layout da página',
          texte:
            'Escolha o «Tamanho do papel» (A4, Letter, A5), a orientação, as «Margens», a «Fonte» (Helvetica, Times ou Courier) e o «Tamanho do texto».',
        },
        {
          titre: 'Numere as páginas e mantenha os marcadores',
          texte:
            '«Numerar as páginas» escreve «1 / 12» no rodapé de cada página; «Marcadores a partir dos títulos» transforma os títulos #, ## e ### em um sumário clicável.',
        },
        {
          titre: 'Clique em «Converter para PDF»',
          texte:
            'O PDF mantém tabelas, blocos de código, listas de tarefas e links clicáveis. Vários arquivos são reunidos em um arquivo ZIP.',
        },
      ],
      note:
        'As imagens on-line não são baixadas, por princípio: nada sai do aparelho. O texto alternativo aparece no lugar delas; solte as imagens com o arquivo para incluí-las.',
    },
    hi: {
      titre: 'Markdown फ़ाइल को PDF में कैसे बदलें, चरण-दर-चरण',
      intro:
        '.md फ़ाइल, या किसी एडिटर से कॉपी किया गया टेक्स्ट, सजे हुए लेआउट वाली PDF बन जाता है, बिना Pandoc इंस्टॉल किए और बिना टेक्स्ट भेजे।',
      steps: [
        {
          titre: 'फ़ाइल छोड़ें या टेक्स्ट पेस्ट करें',
          texte:
            '“फ़ाइलें” में एक या कई .md या .txt फ़ाइलें, उनमें उद्धृत इमेज के साथ, खींचें। “पेस्ट किया गया टेक्स्ट” में अपना Markdown दिए गए क्षेत्र में पेस्ट करें।',
        },
        {
          titre: 'लेआउट तय करें',
          texte:
            '“कागज़ का आकार” (A4, Letter, A5), ओरिएंटेशन, “हाशिये”, “फ़ॉन्ट” (Helvetica, Times या Courier) और “टेक्स्ट का आकार” चुनें।',
        },
        {
          titre: 'नंबर डालें और बुकमार्क रखें',
          texte:
            '“पृष्ठ संख्या डालें” हर पृष्ठ के नीचे “1 / 12” लिखता है; “शीर्षकों के आधार पर बुकमार्क” #, ## और ### शीर्षकों को क्लिक करने योग्य विषय-सूची बना देता है।',
        },
        {
          titre: '“PDF में बदलें” पर क्लिक करें',
          texte:
            'PDF तालिकाएँ, कोड ब्लॉक, टास्क सूचियाँ और क्लिक करने योग्य लिंक बनाए रखती है। कई फ़ाइलें एक ZIP आर्काइव में जोड़ी जाती हैं।',
        },
      ],
      note:
        'ऑनलाइन इमेज सिद्धांत रूप में डाउनलोड नहीं की जातीं: कुछ भी डिवाइस से बाहर नहीं जाता। उनकी जगह उनका वैकल्पिक टेक्स्ट दिखता है; उन्हें शामिल करने के लिए इमेज फ़ाइल के साथ डालें।',
    },
    ar: {
      titre: 'كيف تحوّل ملف Markdown إلى PDF، خطوة بخطوة',
      intro:
        'يصبح ملف .md، أو نص منسوخ من محرر، ملف PDF منسّقًا، دون تثبيت Pandoc ودون إرسال النص.',
      steps: [
        {
          titre: 'أفلت الملف أو الصق النص',
          texte:
            'في «ملفات»، اسحب ملفًا أو عدة ملفات .md أو .txt، مع الصور التي تشير إليها. وفي «نص ملصوق»، الصق نص Markdown في المنطقة المخصصة.',
        },
        {
          titre: 'اضبط التنسيق',
          texte:
            'اختر «مقاس الورق» (A4 أو Letter أو A5) والاتجاه و«الهوامش» و«الخط» (Helvetica أو Times أو Courier) و«حجم النص».',
        },
        {
          titre: 'رقّم وأبقِ الإشارات المرجعية',
          texte:
            'يكتب «ترقيم الصفحات» «1 / 12» أسفل كل صفحة؛ ويحوّل «إشارات مرجعية بحسب العناوين» العناوين #، ##، ### إلى جدول محتويات قابل للنقر.',
        },
        {
          titre: 'انقر على «التحويل إلى PDF»',
          texte:
            'يحتفظ ملف PDF بالجداول وكتل الشيفرة وقوائم المهام والروابط القابلة للنقر. وتُجمَّع عدة ملفات في أرشيف ZIP.',
        },
      ],
      note:
        'لا تُنزَّل الصور الموجودة على الإنترنت، من حيث المبدأ: فلا شيء يغادر الجهاز. ويظهر نصها البديل في مكانها؛ وأفلت الصور مع الملف لتضمينها.',
    },
    th: {
      titre: 'วิธีแปลงไฟล์ Markdown เป็น PDF ทีละขั้นตอน',
      intro:
        'ไฟล์ .md หรือข้อความที่คัดลอกจากโปรแกรมแก้ไขกลายเป็น PDF ที่จัดหน้าแล้ว โดยไม่ต้องติดตั้ง Pandoc และไม่ต้องส่งข้อความออกไป',
      steps: [
        {
          titre: 'วางไฟล์หรือวางข้อความ',
          texte:
            'ใน “ไฟล์” ลากไฟล์ .md หรือ .txt หนึ่งไฟล์หรือมากกว่ามาวาง พร้อมรูปภาพที่ไฟล์เหล่านั้นอ้างถึง ใน “ข้อความที่วาง” ให้วาง Markdown ของคุณลงในพื้นที่ที่เตรียมไว้',
        },
        {
          titre: 'ตั้งค่าการจัดหน้า',
          texte:
            'เลือก “ขนาดกระดาษ” (A4, Letter, A5) ทิศทาง “ระยะขอบ” “แบบอักษร” (Helvetica, Times หรือ Courier) และ “ขนาดข้อความ”',
        },
        {
          titre: 'ใส่เลขหน้าและเก็บบุ๊กมาร์ก',
          texte:
            '“ใส่เลขหน้า” เขียน “1 / 12” ที่ด้านล่างของทุกหน้า “บุ๊กมาร์กตามหัวเรื่อง” เปลี่ยนหัวเรื่อง #, ## และ ### เป็นสารบัญที่คลิกได้',
        },
        {
          titre: 'คลิก “แปลงเป็น PDF”',
          texte:
            'PDF คงตาราง บล็อกโค้ด รายการงาน และลิงก์ที่คลิกได้ไว้ หลายไฟล์จะรวมอยู่ในไฟล์ ZIP',
        },
      ],
      note:
        'รูปภาพออนไลน์จะไม่ถูกดาวน์โหลดโดยหลักการ เพราะไม่มีสิ่งใดออกจากอุปกรณ์ ข้อความแทนของรูปจะแสดงในตำแหน่งนั้น หากต้องการรวมรูปภาพ ให้วางรูปภาพพร้อมกับไฟล์',
    },
    ja: {
      titre: 'MarkdownファイルをPDFに変換する手順',
      intro:
        '.mdファイル、またはエディターからコピーしたテキストが、Pandocをインストールせず、テキストを送信することもなく、レイアウトされたPDFになります。',
      steps: [
        {
          titre: 'ファイルをドロップするか、テキストを貼り付ける',
          texte:
            '「ファイル」では、.mdまたは.txtのファイルを1つまたは複数、参照している画像と一緒にドラッグします。「貼り付けたテキスト」では、用意された欄に、Markdownを貼り付けます。',
        },
        {
          titre: 'ページのレイアウトを調整する',
          texte:
            '「用紙サイズ」（A4、Letter、A5）、向き、「余白」、「フォント」（Helvetica、Times、Courier）、「文字サイズ」を選びます。',
        },
        {
          titre: 'ページ番号を付け、しおりを残す',
          texte:
            '「ページ番号を付ける」は、各ページのフッターに「1 / 12」と書き込みます。「見出しからしおりを作成」は、#、##、###の見出しを、クリックできる目次にします。',
        },
        {
          titre: '「PDFに変換」をクリックする',
          texte:
            'PDFには、表、コードブロック、タスクリスト、クリックできるリンクが保たれます。複数のファイルは、ZIPファイルにまとめられます。',
        },
      ],
      note:
        'オンライン上の画像は、原則としてダウンロードされません。何もデバイスの外に出ないためです。その代わりに代替テキストが表示されます。画像を含めたいときは、ファイルと一緒に画像をドロップしてください。',
    },
    uk: {
      titre: 'Як конвертувати файл Markdown у PDF, крок за кроком',
      intro:
        'Файл .md чи текст, скопійований із редактора, стає зверстаним PDF, без встановлення Pandoc і без надсилання тексту.',
      steps: [
        {
          titre: 'Перетягніть файл або вставте текст',
          texte:
            'У «Файли» перетягніть один чи кілька файлів .md чи .txt разом із зображеннями, на які вони посилаються. У «Вставлений текст» вставте Ваш Markdown у передбачену ділянку.',
        },
        {
          titre: 'Налаштуйте верстку',
          texte:
            'Оберіть «Розмір паперу» (A4, Letter, A5), орієнтацію, «Поля», «Шрифт» (Helvetica, Times чи Courier) і «Розмір тексту».',
        },
        {
          titre: 'Пронумеруйте й залиште закладки',
          texte:
            '«Нумерувати сторінки» вписує «1 / 12» унизу кожної сторінки; «Закладки із заголовків» перетворює заголовки #, ## і ### на клікабельний зміст.',
        },
        {
          titre: 'Натисніть «Конвертувати в PDF»',
          texte:
            'PDF зберігає таблиці, блоки коду, списки завдань і клікабельні посилання. Кілька файлів обʼєднуються в архів ZIP.',
        },
      ],
      note:
        'Онлайн-зображення принципово не завантажуються: нічого не залишає пристрою. Замість них зʼявляється їхній альтернативний текст; перетягніть зображення разом із файлом, щоб їх включити.',
    },
    ko: {
      titre: 'Markdown 파일을 PDF로 변환하는 방법, 단계별 안내',
      intro:
        '.md 파일이나 편집기에서 복사한 텍스트가 Pandoc을 설치하거나 텍스트를 전송하지 않고 조판된 PDF가 됩니다.',
      steps: [
        {
          titre: '파일을 놓거나 텍스트를 붙여넣으세요',
          texte:
            '「파일」에서는 .md 또는 .txt 파일을 하나 이상, 그 안에서 언급하는 이미지와 함께 끌어다 놓으세요. 「붙여넣은 텍스트」에서는 마련된 영역에 Markdown을 붙여넣으세요.',
        },
        {
          titre: '페이지 레이아웃을 조정하세요',
          texte:
            '「용지 크기」(A4, Letter, A5), 방향, 「여백」, 「글꼴」(Helvetica, Times 또는 Courier), 「텍스트 크기」를 선택하세요.',
        },
        {
          titre: '페이지 번호를 매기고 책갈피를 유지하세요',
          texte:
            '「페이지 번호 매기기」는 각 페이지 하단에 「1 / 12」를 쓰고, 「제목에서 책갈피 만들기」는 #, ##, ### 제목을 클릭 가능한 목차로 만듭니다.',
        },
        {
          titre: '「PDF로 변환」을 클릭하세요',
          texte:
            'PDF는 표, 코드 블록, 할 일 목록, 클릭 가능한 링크를 유지합니다. 여러 파일은 ZIP 파일 하나로 모입니다.',
        },
      ],
      note:
        '온라인 이미지는 원칙적으로 내려받지 않습니다. 아무것도 기기 밖으로 나가지 않습니다. 그 자리에 대체 텍스트가 나타나며, 이미지를 포함하려면 Markdown 파일과 함께 놓으세요.',
    },
    ru: {
      titre: 'Как преобразовать файл Markdown в PDF, шаг за шагом',
      intro:
        'Файл .md или текст, скопированный из редактора, становится PDF с вёрсткой — без установки Pandoc и без отправки текста.',
      steps: [
        {
          titre: 'Перетащите файл или вставьте текст',
          texte:
            'В режиме «Файлы» перетащите один или несколько файлов .md или .txt вместе с изображениями, на которые они ссылаются. В режиме «Вставленный текст» вставьте ваш Markdown в предназначенную область.',
        },
        {
          titre: 'Настройте вёрстку',
          texte:
            'Выберите «Формат бумаги» (A4, Letter, A5), ориентацию, «Поля», «Шрифт» (Helvetica, Times или Courier) и «Размер текста».',
        },
        {
          titre: 'Пронумеруйте и оставьте закладки',
          texte:
            '«Нумеровать страницы» проставляет «1 / 12» внизу каждой страницы; «Закладки по заголовкам» превращает заголовки #, ## и ### в кликабельное оглавление.',
        },
        {
          titre: 'Нажмите «Преобразовать в PDF»',
          texte:
            'PDF сохраняет таблицы, блоки кода, списки задач и кликабельные ссылки. Несколько файлов собираются в ZIP-архив.',
        },
      ],
      note:
        'Изображения из интернета принципиально не загружаются: ничего не покидает устройство. Вместо них показывается их альтернативный текст; загрузите изображения вместе с файлом, чтобы включить их.',
    },
    zh: {
      titre: '如何把 Markdown 文件转换为 PDF，一步一步来',
      intro:
        '一个 .md 文件，或从编辑器中复制的文字，变成排好版的 PDF，无需安装 Pandoc，也无需发送文字。',
      steps: [
        {
          titre: '放入文件或粘贴文字',
          texte:
            '在“文件”中，拖入一个或多个 .md 或 .txt 文件，以及它们所引用的图片。在“粘贴的文字”中，把您的 Markdown 粘贴到指定的区域里。',
        },
        {
          titre: '设置版式',
          texte:
            '选择“纸张尺寸”（A4、Letter、A5）、方向、“页边距”、“字体”（Helvetica、Times 或 Courier）和“文字大小”。',
        },
        {
          titre: '添加页码并保留书签',
          texte:
            '“添加页码”会在每一页的底部写上“1 / 12”；“根据标题生成书签”会把 #、## 和 ### 标题变成可点击的目录。',
        },
        {
          titre: '点击“转换为 PDF”',
          texte:
            'PDF 会保留表格、代码块、任务列表和可点击的链接。多个文件会合并放入一个 ZIP 压缩包。',
        },
      ],
      note:
        '在线图片按原则不会被下载：任何内容都不会离开设备。它们的替代文字会显示在原处；请把图片与文件一起放入，以便包含它们。',
    },
    pl: {
      titre: 'Jak przekonwertować plik Markdown na PDF, krok po kroku',
      intro:
        'Plik .md, albo tekst skopiowany z edytora, zamienia się w złożony plik PDF, bez instalowania Pandoc ani wysyłania tekstu.',
      steps: [
        {
          titre: 'Upuść plik albo wklej tekst',
          texte:
            'W zakładce „Pliki” przeciągnij jeden lub kilka plików .md lub .txt, wraz z obrazami, do których się odwołują. W zakładce „Wklejony tekst” wklej swój Markdown w przewidzianym polu.',
        },
        {
          titre: 'Dostosuj układ strony',
          texte:
            'Wybierz „Rozmiar papieru” (A4, Letter, A5), orientację, „Marginesy”, „Czcionkę” (Helvetica, Times lub Courier) i „Rozmiar tekstu”.',
        },
        {
          titre: 'Ponumeruj strony i zachowaj zakładki',
          texte:
            '„Numeruj strony” zapisuje „1 / 12” w stopce każdej strony; „Zakładki na podstawie nagłówków” zamienia nagłówki #, ## i ### w klikalny spis treści.',
        },
        {
          titre: 'Kliknij „Przekonwertuj na PDF”',
          texte:
            'Plik PDF zachowuje tabele, bloki kodu, listy zadań i klikalne linki. Kilka plików jest zbieranych w jeden plik ZIP.',
        },
      ],
      note:
        'Obrazy online z założenia nie są pobierane: nic nie opuszcza urządzenia. Tekst alternatywny pojawia się w ich miejsce; upuść obrazy razem z plikiem, aby je uwzględnić.',
    },
    tr: {
      titre: 'Bir Markdown dosyası PDF’e nasıl dönüştürülür, adım adım',
      intro:
        'Bir .md dosyası veya bir editörden kopyalanan bir metin, Pandoc kurmadan ve metni göndermeden sayfa düzenli bir PDF’e dönüşür.',
      steps: [
        {
          titre: 'Dosyayı bırakın veya metni yapıştırın',
          texte:
            '«Dosyalar» sekmesinde, bir veya birden fazla .md ya da .txt dosyasını, içlerinde belirtilen görsellerle birlikte sürükleyin. «Yapıştırılan metin» sekmesinde, Markdown’ınızı ilgili alana yapıştırın.',
        },
        {
          titre: 'Sayfa düzenini ayarlayın',
          texte:
            '«Kağıt boyutu»nu (A4, Letter, A5), yönü, «Kenar boşlukları»nı, «Yazı tipi»ni (Helvetica, Times veya Courier) ve «Metin boyutu»nu seçin.',
        },
        {
          titre: 'Sayfaları numaralandırın ve yer imlerini koruyun',
          texte:
            '«Sayfaları numaralandır», her sayfanın altına «1 / 12» yazar; «Başlıklara göre yer imleri», #, ## ve ### başlıklarını tıklanabilir bir içindekiler listesine dönüştürür.',
        },
        {
          titre: '«PDF’e dönüştür»e tıklayın',
          texte:
            'PDF, tabloları, kod bloklarını, görev listelerini ve tıklanabilir bağlantıları korur. Birden fazla dosya bir ZIP arşivinde birleştirilir.',
        },
      ],
      note:
        'Çevrimiçi görseller ilke gereği indirilmez: cihazdan hiçbir şey çıkmaz. Bunların yerine alternatif metinleri görüntülenir; görselleri dahil etmek için dosyayla birlikte bırakın.',
    },
    id: {
      titre: 'Cara mengonversi berkas Markdown ke PDF, langkah demi langkah',
      intro:
        'Berkas .md, atau teks yang disalin dari editor, menjadi PDF yang tertata rapi, tanpa memasang Pandoc atau mengirim teksnya.',
      steps: [
        {
          titre: 'Letakkan berkas atau tempel teks',
          texte:
            'Pada «Berkas», seret satu atau beberapa berkas .md atau .txt, beserta gambar yang dirujuknya. Pada «Teks tempel», tempel Markdown Anda ke area yang disediakan.',
        },
        {
          titre: 'Atur tata letak halaman',
          texte:
            'Pilih «Ukuran kertas» (A4, Letter, A5), orientasi, «Margin», «Font» (Helvetica, Times, atau Courier), dan «Ukuran teks».',
        },
        {
          titre: 'Beri nomor halaman dan simpan penanda',
          texte:
            '«Beri nomor halaman» menuliskan «1 / 12» di bagian bawah setiap halaman; «Penanda dari judul» mengubah judul #, ##, dan ### menjadi daftar isi yang dapat diklik.',
        },
        {
          titre: 'Klik «Konversi ke PDF»',
          texte:
            'PDF mempertahankan tabel, blok kode, daftar tugas, dan tautan yang dapat diklik. Beberapa berkas digabungkan dalam satu arsip ZIP.',
        },
      ],
      note:
        'Gambar daring tidak diunduh, atas dasar prinsip: tidak ada apa pun yang keluar dari perangkat. Teks penggantinya ditampilkan di tempatnya; sertakan gambar bersama berkasnya agar ikut dimasukkan.',
    },
    nl: {
      titre: 'Hoe u een Markdown-bestand omzet naar PDF, stap voor stap',
      intro:
        'Een .md-bestand, of tekst gekopieerd uit een editor, wordt een opgemaakte PDF, zonder Pandoc te installeren of de tekst te versturen.',
      steps: [
        {
          titre: 'Sleep het bestand hierheen of plak de tekst',
          texte:
            'Sleep bij «Bestanden» een of meerdere .md- of .txt-bestanden, met de afbeeldingen waarnaar ze verwijzen. Plak bij «Geplakte tekst» uw Markdown in het daarvoor bestemde vak.',
        },
        {
          titre: 'Pas de paginalay-out aan',
          texte:
            'Kies het «Papierformaat» (A4, Letter, A5), de oriëntatie, de «Marges», het «Lettertype» (Helvetica, Times of Courier) en de «Tekstgrootte».',
        },
        {
          titre: 'Nummer de pagina’s en behoud de bladwijzers',
          texte:
            '«Pagina’s nummeren» schrijft «1 / 12» onderaan elke pagina; «Bladwijzers op basis van de titels» zet de titels #, ## en ### om in een klikbare inhoudsopgave.',
        },
        {
          titre: 'Klik op «Omzetten naar PDF»',
          texte:
            'De PDF behoudt tabellen, codeblokken, takenlijsten en klikbare links. Meerdere bestanden worden samengevoegd in een ZIP-bestand.',
        },
      ],
      note:
        'Online afbeeldingen worden principieel niet gedownload: er verlaat niets uw apparaat. In plaats daarvan verschijnt de alternatieve tekst; sleep de afbeeldingen samen met het bestand om ze op te nemen.',
    },
    vi: {
      titre: 'Cách chuyển tệp Markdown sang PDF, từng bước',
      intro:
        'Một tệp .md, hoặc văn bản sao chép từ trình soạn thảo, trở thành một PDF được dàn trang, mà không cần cài Pandoc hay gửi văn bản đi đâu cả.',
      steps: [
        {
          titre: 'Thả tệp vào hoặc dán văn bản',
          texte:
            'Ở mục «Tệp», kéo một hoặc nhiều tệp .md hay .txt, cùng với các hình ảnh mà chúng tham chiếu tới. Ở mục «Văn bản đã dán», dán nội dung Markdown của bạn vào khung được dành sẵn.',
        },
        {
          titre: 'Chỉnh bố cục trang',
          texte:
            'Chọn «Khổ giấy» (A4, Letter, A5), hướng trang, «Lề», «Phông chữ» (Helvetica, Times hoặc Courier) và «Cỡ chữ».',
        },
        {
          titre: 'Đánh số trang và giữ dấu trang',
          texte:
            '«Đánh số trang» ghi «1 / 12» ở cuối mỗi trang; «Dấu trang theo tiêu đề» biến các tiêu đề #, ## và ### thành mục lục có thể nhấp.',
        },
        {
          titre: 'Nhấp vào «Chuyển sang PDF»',
          texte:
            'Tệp PDF giữ nguyên bảng, khối mã, danh sách công việc và các liên kết có thể nhấp. Nhiều tệp được gộp vào một tệp nén ZIP.',
        },
      ],
      note:
        'Về nguyên tắc, hình ảnh trực tuyến không được tải xuống: không có gì rời khỏi thiết bị. Văn bản thay thế của chúng hiển thị ở vị trí đó; hãy thả kèm hình ảnh cùng tệp để đưa chúng vào tài liệu.',
    },
  },
  'epub-vers-pdf': {
    fr: {
      titre: 'Comment convertir un EPUB en PDF, étape par étape',
      intro:
        'Un livre numérique devient un PDF paginé, prêt à imprimer ou à annoter : il est lu et mis en pages dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez vos livres EPUB',
          texte:
            'Glissez un ou plusieurs fichiers .epub dans la zone de dépôt, ou cliquez pour les choisir.',
        },
        {
          titre: 'Réglez la mise en page',
          texte:
            '« Format du papier » vaut A5 par défaut, comme un livre de poche ; A4 et Letter conviennent mieux pour imprimer. Choisissez aussi l’orientation, les marges, la police (Times par défaut) et la taille du texte.',
        },
        {
          titre: 'Gardez la numérotation et les signets',
          texte:
            '« Numéroter les pages » et « Signets par chapitre » sont cochés par défaut : la table des matières du livre devient celle, cliquable, du PDF.',
        },
        {
          titre: 'Cliquez sur « Convertir en PDF »',
          texte:
            'Chaque livre devient un PDF au vrai texte ; plusieurs livres sont réunis dans une archive ZIP.',
        },
      ],
      note:
        'La mise en forme propre à l’éditeur (polices, couleurs, feuilles de style) n’est pas reprise : le livre est recomposé avec la police choisie. Un livre protégé par DRM ne peut pas être converti.',
    },
    de: {
      titre: 'EPUB in PDF umwandeln: Schritt für Schritt',
      intro:
        'Ein E-Book wird zu einem paginierten PDF, bereit zum Drucken oder Kommentieren: Es wird in Ihrem Browser gelesen und gesetzt.',
      steps: [
        {
          titre: 'Legen Sie Ihre EPUB-Bücher ab',
          texte:
            'Ziehen Sie eine oder mehrere .epub-Dateien in das Ablagefeld oder klicken Sie, um sie auszuwählen.',
        },
        {
          titre: 'Stellen Sie das Seitenlayout ein',
          texte:
            '«Papierformat» steht standardmässig auf A5 wie ein Taschenbuch; A4 und Letter eignen sich besser zum Drucken. Wählen Sie auch Ausrichtung, Ränder, Schrift (standardmässig Times) und Schriftgrösse.',
        },
        {
          titre: 'Behalten Sie Nummerierung und Lesezeichen',
          texte:
            '«Seiten nummerieren» und «Lesezeichen pro Kapitel» sind standardmässig aktiviert: Das Inhaltsverzeichnis des Buches wird zum anklickbaren Inhaltsverzeichnis des PDF.',
        },
        {
          titre: 'Klicken Sie auf «In PDF umwandeln»',
          texte:
            'Jedes Buch wird zu einem PDF mit echtem Text; mehrere Bücher werden in einem ZIP-Archiv zusammengefasst.',
        },
      ],
      note:
        'Die eigene Gestaltung des Verlags (Schriften, Farben, Stylesheets) wird nicht übernommen: Das Buch wird mit der gewählten Schrift neu gesetzt. Ein DRM-geschütztes Buch lässt sich nicht umwandeln.',
    },
    it: {
      titre: 'Come convertire un EPUB in PDF, passo dopo passo',
      intro:
        'Un libro digitale diventa un PDF impaginato, pronto da stampare o annotare: viene letto e impaginato nel Suo browser.',
      steps: [
        {
          titre: 'Depositi i Suoi libri EPUB',
          texte:
            'Trascini uno o più file .epub nella zona di deposito, o clicchi per sceglierli.',
        },
        {
          titre: 'Regoli l’impaginazione',
          texte:
            '«Formato della carta» è A5 di default, come un tascabile; A4 e Letter sono più adatti alla stampa. Scelga anche orientamento, margini, carattere (Times di default) e dimensione del testo.',
        },
        {
          titre: 'Mantenga numerazione e segnalibri',
          texte:
            '«Numerare le pagine» e «Segnalibri per capitolo» sono selezionati di default: l’indice del libro diventa l’indice cliccabile del PDF.',
        },
        {
          titre: 'Clicchi su «Converti in PDF»',
          texte:
            'Ogni libro diventa un PDF con testo vero; più libri vengono riuniti in un archivio ZIP.',
        },
      ],
      note:
        'L’impaginazione propria dell’editore (caratteri, colori, fogli di stile) non viene ripresa: il libro viene ricomposto con il carattere scelto. Un libro protetto da DRM non può essere convertito.',
    },
    en: {
      titre: 'How to convert an EPUB to PDF, step by step',
      intro:
        'An ebook becomes a paginated PDF, ready to print or annotate: it is read and laid out in your browser.',
      steps: [
        {
          titre: 'Drop your EPUB books',
          texte:
            'Drag one or more .epub files into the drop zone, or click to choose them.',
        },
        {
          titre: 'Set the page layout',
          texte:
            '“Paper size” is A5 by default, like a paperback; A4 and Letter suit printing better. Also choose the orientation, margins, font (Times by default) and text size.',
        },
        {
          titre: 'Keep numbering and bookmarks',
          texte:
            '“Number the pages” and “Bookmarks per chapter” are ticked by default: the book’s table of contents becomes the PDF’s clickable outline.',
        },
        {
          titre: 'Click “Convert to PDF”',
          texte:
            'Each book becomes a PDF with real text; several books are gathered in a ZIP archive.',
        },
      ],
      note:
        'The publisher’s own styling (fonts, colours, style sheets) is not carried over: the book is typeset again in the chosen font. A DRM-protected book cannot be converted.',
    },
    es: {
      titre: 'Cómo convertir un EPUB a PDF, paso a paso',
      intro:
        'Un libro electrónico se convierte en un PDF paginado, listo para imprimir o anotar: se lee y se maqueta en su navegador.',
      steps: [
        {
          titre: 'Suelte sus libros EPUB',
          texte:
            'Arrastre uno o varios archivos .epub a la zona de depósito, o haga clic para elegirlos.',
        },
        {
          titre: 'Ajuste el diseño de página',
          texte:
            '«Tamaño del papel» es A5 por defecto, como un libro de bolsillo; A4 y Letter son mejores para imprimir. Elija también la orientación, los márgenes, la fuente (Times por defecto) y el tamaño del texto.',
        },
        {
          titre: 'Mantenga la numeración y los marcadores',
          texte:
            '«Numerar las páginas» y «Marcadores por capítulo» están marcados por defecto: el índice del libro se convierte en el índice con enlaces del PDF.',
        },
        {
          titre: 'Haga clic en «Convertir a PDF»',
          texte:
            'Cada libro se convierte en un PDF con texto real; varios libros se reúnen en un archivo ZIP.',
        },
      ],
      note:
        'El diseño propio de la editorial (fuentes, colores, hojas de estilo) no se conserva: el libro se vuelve a componer con la fuente elegida. Un libro protegido con DRM no se puede convertir.',
    },
    pt: {
      titre: 'Como converter um EPUB em PDF, passo a passo',
      intro:
        'Um livro digital vira um PDF paginado, pronto para imprimir ou anotar: ele é lido e diagramado no seu navegador.',
      steps: [
        {
          titre: 'Solte os seus livros EPUB',
          texte:
            'Arraste um ou mais arquivos .epub para a área de depósito, ou clique para escolhê-los.',
        },
        {
          titre: 'Ajuste o layout da página',
          texte:
            '«Tamanho do papel» é A5 por padrão, como um livro de bolso; A4 e Letter servem melhor para imprimir. Escolha também a orientação, as margens, a fonte (Times por padrão) e o tamanho do texto.',
        },
        {
          titre: 'Mantenha a numeração e os marcadores',
          texte:
            '«Numerar as páginas» e «Marcadores por capítulo» vêm marcados por padrão: o sumário do livro vira o sumário clicável do PDF.',
        },
        {
          titre: 'Clique em «Converter para PDF»',
          texte:
            'Cada livro vira um PDF com texto de verdade; vários livros são reunidos em um arquivo ZIP.',
        },
      ],
      note:
        'O layout próprio da editora (fontes, cores, folhas de estilo) não é mantido: o livro é recomposto com a fonte escolhida. Um livro protegido por DRM não pode ser convertido.',
    },
    hi: {
      titre: 'EPUB को PDF में कैसे बदलें, चरण-दर-चरण',
      intro:
        'ई-बुक पृष्ठों में बँटी PDF बन जाती है, प्रिंट या एनोटेट करने के लिए तैयार: वह आपके ब्राउज़र में पढ़ी और पृष्ठों में सजाई जाती है।',
      steps: [
        {
          titre: 'अपनी EPUB किताबें छोड़ें',
          texte:
            'एक या कई .epub फ़ाइलें छोड़ने वाले क्षेत्र में खींचें, या उन्हें चुनने के लिए क्लिक करें।',
        },
        {
          titre: 'लेआउट तय करें',
          texte:
            '“कागज़ का आकार” डिफ़ॉल्ट रूप से A5 होता है, पॉकेट बुक की तरह; प्रिंट के लिए A4 और Letter बेहतर हैं। ओरिएंटेशन, हाशिये, फ़ॉन्ट (डिफ़ॉल्ट Times) और टेक्स्ट का आकार भी चुनें।',
        },
        {
          titre: 'नंबरिंग और बुकमार्क रखें',
          texte:
            '“पृष्ठ संख्या डालें” और “अध्यायों के अनुसार बुकमार्क” डिफ़ॉल्ट रूप से चुने रहते हैं: किताब की विषय-सूची PDF की क्लिक करने योग्य विषय-सूची बन जाती है।',
        },
        {
          titre: '“PDF में बदलें” पर क्लिक करें',
          texte:
            'हर किताब असली टेक्स्ट वाली PDF बन जाती है; कई किताबें एक ZIP आर्काइव में जोड़ी जाती हैं।',
        },
      ],
      note:
        'प्रकाशक का अपना फ़ॉर्मेट (फ़ॉन्ट, रंग, स्टाइलशीट) नहीं लिया जाता: किताब चुने हुए फ़ॉन्ट से दोबारा सजाई जाती है। DRM से सुरक्षित किताब को बदला नहीं जा सकता।',
    },
    ar: {
      titre: 'كيف تحوّل EPUB إلى PDF، خطوة بخطوة',
      intro:
        'يصبح الكتاب الإلكتروني ملف PDF مقسّمًا إلى صفحات، جاهزًا للطباعة أو التعليق: فيُقرأ ويُنسَّق داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت كتب EPUB',
          texte:
            'اسحب ملفًا أو عدة ملفات .epub إلى منطقة الإفلات، أو انقر لاختيارها.',
        },
        {
          titre: 'اضبط التنسيق',
          texte:
            'يكون «مقاس الورق» A5 افتراضيًا، كما في كتاب الجيب؛ ويناسب A4 وLetter الطباعة أكثر. واختر أيضًا الاتجاه والهوامش والخط (Times افتراضيًا) وحجم النص.',
        },
        {
          titre: 'أبقِ الترقيم والإشارات المرجعية',
          texte:
            'الخياران «ترقيم الصفحات» و«إشارات مرجعية لكل فصل» محدَّدان افتراضيًا: فيصبح جدول محتويات الكتاب هو جدول محتويات ملف PDF القابل للنقر.',
        },
        {
          titre: 'انقر على «التحويل إلى PDF»',
          texte:
            'يصبح كل كتاب ملف PDF بنص حقيقي؛ وتُجمَّع عدة كتب في أرشيف ZIP.',
        },
      ],
      note:
        'لا يُنقل التنسيق الخاص بالناشر (الخطوط والألوان وأوراق الأنماط): فيُعاد تركيب الكتاب بالخط المختار. ولا يمكن تحويل كتاب محمي بتقنية DRM.',
    },
    th: {
      titre: 'วิธีแปลง EPUB เป็น PDF ทีละขั้นตอน',
      intro:
        'หนังสืออิเล็กทรอนิกส์กลายเป็น PDF ที่แบ่งหน้า พร้อมพิมพ์หรือใส่คำอธิบายประกอบ ถูกอ่านและจัดหน้าในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วางหนังสือ EPUB ของคุณ',
          texte:
            'ลากไฟล์ .epub หนึ่งไฟล์หรือมากกว่ามาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก',
        },
        {
          titre: 'ตั้งค่าการจัดหน้า',
          texte:
            '“ขนาดกระดาษ” เป็น A5 ตามค่าเริ่มต้น เหมือนหนังสือพกพา A4 และ Letter เหมาะกับการพิมพ์มากกว่า เลือกทิศทาง ระยะขอบ แบบอักษร (ค่าเริ่มต้นคือ Times) และขนาดข้อความด้วย',
        },
        {
          titre: 'เก็บการใส่เลขหน้าและบุ๊กมาร์กไว้',
          texte:
            '“ใส่เลขหน้า” และ “บุ๊กมาร์กตามบท” เลือกไว้ตามค่าเริ่มต้น สารบัญของหนังสือกลายเป็นสารบัญที่คลิกได้ของ PDF',
        },
        {
          titre: 'คลิก “แปลงเป็น PDF”',
          texte:
            'หนังสือแต่ละเล่มกลายเป็น PDF ที่มีข้อความจริง หลายเล่มจะรวมอยู่ในไฟล์ ZIP',
        },
      ],
      note:
        'การจัดรูปแบบเฉพาะของสำนักพิมพ์ (แบบอักษร สี ชีตสไตล์) ไม่ถูกนำมา หนังสือถูกจัดวางใหม่ด้วยแบบอักษรที่เลือก หนังสือที่ป้องกันด้วย DRM แปลงไม่ได้',
    },
    ja: {
      titre: 'EPUBをPDFに変換する手順',
      intro:
        '電子書籍が、印刷や書き込みにすぐ使える、ページ分割されたPDFになります。お使いのブラウザー内で、読み取られ、レイアウトされます。',
      steps: [
        {
          titre: 'EPUBの本をドロップする',
          texte:
            '.epubファイルを1つまたは複数、ドロップ領域にドラッグするか、クリックして選択します。',
        },
        {
          titre: 'ページのレイアウトを調整する',
          texte:
            '「用紙サイズ」は、既定で、文庫本のようなA5です。印刷にはA4やLetterの方が向いています。向き、余白、フォント（既定はTimes）、文字サイズも選べます。',
        },
        {
          titre: '番号としおりを残す',
          texte:
            '「ページ番号を付ける」と「章ごとのしおり」は、既定でオンです。本の目次が、PDFのクリックできる目次になります。',
        },
        {
          titre: '「PDFに変換」をクリックする',
          texte:
            '各本が、本物のテキスト付きのPDFになります。複数の本は、ZIPファイルにまとめられます。',
        },
      ],
      note:
        '出版社独自のレイアウト（フォント、色、スタイルシート）は保持されません。本は、選んだフォントで組み直されます。DRMで保護された本は変換できません。',
    },
    uk: {
      titre: 'Як конвертувати EPUB у PDF, крок за кроком',
      intro:
        'Електронна книга стає PDF зі сторінками, готовим до друку чи приміток: її читають і верстають у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть Ваші книги EPUB',
          texte:
            'Перетягніть один чи кілька файлів .epub у зону перетягування або натисніть, щоб їх вибрати.',
        },
        {
          titre: 'Налаштуйте верстку',
          texte:
            '«Розмір паперу» за замовчуванням A5, як кишенькова книга; A4 і Letter краще підходять для друку. Оберіть також орієнтацію, поля, шрифт (за замовчуванням Times) і розмір тексту.',
        },
        {
          titre: 'Залиште нумерацію та закладки',
          texte:
            '«Нумерувати сторінки» і «Закладки за розділами» позначені за замовчуванням: зміст книги стає клікабельним змістом PDF.',
        },
        {
          titre: 'Натисніть «Конвертувати в PDF»',
          texte:
            'Кожна книга стає PDF зі справжнім текстом; кілька книг обʼєднуються в архів ZIP.',
        },
      ],
      note:
        'Власне оформлення видавця (шрифти, кольори, таблиці стилів) не зберігається: книгу перескладено обраним шрифтом. Книгу, захищену DRM, конвертувати не можна.',
    },
    ko: {
      titre: 'EPUB을 PDF로 변환하는 방법, 단계별 안내',
      intro:
        '전자책이 인쇄하거나 메모하기 좋은 페이지 구성의 PDF가 됩니다. 책은 사용자의 브라우저에서 읽히고 조판됩니다.',
      steps: [
        {
          titre: 'EPUB 전자책을 놓으세요',
          texte:
            '.epub 파일을 하나 이상 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요.',
        },
        {
          titre: '페이지 레이아웃을 조정하세요',
          texte:
            '「용지 크기」는 문고본처럼 기본값이 A5이며, 인쇄에는 A4와 Letter가 더 알맞습니다. 방향, 여백, 글꼴(기본값은 Times), 텍스트 크기도 선택하세요.',
        },
        {
          titre: '번호 매기기와 책갈피를 유지하세요',
          texte:
            '「페이지 번호 매기기」와 「장별 책갈피」는 기본으로 선택되어 있습니다. 책의 목차가 PDF의 클릭 가능한 목차가 됩니다.',
        },
        {
          titre: '「PDF로 변환」을 클릭하세요',
          texte:
            '각 책이 실제 텍스트가 살아 있는 PDF가 되며, 여러 권은 ZIP 파일 하나로 모입니다.',
        },
      ],
      note:
        '출판사 고유의 레이아웃(글꼴, 색상, 스타일 시트)은 유지되지 않습니다. 책은 선택한 글꼴로 다시 구성됩니다. DRM으로 보호된 책은 변환할 수 없습니다.',
    },
    ru: {
      titre: 'Как преобразовать EPUB в PDF, шаг за шагом',
      intro:
        'Электронная книга становится PDF с разбивкой на страницы, готовым к печати или пометкам: она читается и верстается в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите ваши книги EPUB',
          texte:
            'Перетащите один или несколько файлов .epub в область загрузки или нажмите, чтобы выбрать их.',
        },
        {
          titre: 'Настройте вёрстку',
          texte:
            '«Формат бумаги» по умолчанию A5, как у карманной книги; для печати лучше подходят A4 и Letter. Выберите также ориентацию, поля, шрифт (по умолчанию Times) и размер текста.',
        },
        {
          titre: 'Оставьте нумерацию и закладки',
          texte:
            '«Нумеровать страницы» и «Закладки по главам» отмечены по умолчанию: оглавление книги становится кликабельным оглавлением PDF.',
        },
        {
          titre: 'Нажмите «Преобразовать в PDF»',
          texte:
            'Каждая книга становится PDF с настоящим текстом; несколько книг собираются в ZIP-архив.',
        },
      ],
      note:
        'Оформление, заданное издателем (шрифты, цвета, таблицы стилей), не переносится: книга заново верстается выбранным шрифтом. Книга, защищённая DRM, не может быть преобразована.',
    },
    zh: {
      titre: '如何把 EPUB 转换为 PDF，一步一步来',
      intro:
        '电子书变成分页的 PDF，可以直接打印或批注：它在您的浏览器中被读取并排版。',
      steps: [
        {
          titre: '放入您的 EPUB 书籍',
          texte:
            '把一个或多个 .epub 文件拖入放置区，或点击选择它们。',
        },
        {
          titre: '设置版式',
          texte:
            '“纸张尺寸”默认是 A5，如同口袋书；A4 和 Letter 更适合打印。还可以选择方向、页边距、字体（默认为 Times）和文字大小。',
        },
        {
          titre: '保留页码和书签',
          texte:
            '“添加页码”和“按章节生成书签”默认都已勾选：书中的目录会变成 PDF 中可点击的目录。',
        },
        {
          titre: '点击“转换为 PDF”',
          texte:
            '每本书都会变成带真实文字的 PDF；多本书会合并放入一个 ZIP 压缩包。',
        },
      ],
      note:
        '出版方自带的格式（字体、颜色、样式表）不会保留：书籍会用所选的字体重新排版。受 DRM 保护的书籍无法转换。',
    },
    pl: {
      titre: 'Jak przekonwertować plik EPUB na PDF, krok po kroku',
      intro:
        'E-book zamienia się w spaginowany plik PDF, gotowy do druku lub adnotacji: jest odczytywany i składany w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Upuść swoje książki EPUB',
          texte:
            'Przeciągnij jeden lub kilka plików .epub do strefy upuszczania, albo kliknij, aby je wybrać.',
        },
        {
          titre: 'Dostosuj układ strony',
          texte:
            '„Rozmiar papieru” to domyślnie A5, jak książka kieszonkowa; A4 i Letter lepiej nadają się do druku. Wybierz też orientację, marginesy, czcionkę (domyślnie Times) i rozmiar tekstu.',
        },
        {
          titre: 'Zachowaj numerację i zakładki',
          texte:
            '„Numeruj strony” i „Zakładki dla każdego rozdziału” są domyślnie zaznaczone: spis treści książki zamienia się w klikalny spis treści pliku PDF.',
        },
        {
          titre: 'Kliknij „Przekonwertuj na PDF”',
          texte:
            'Każda książka zamienia się w plik PDF z prawdziwym tekstem; kilka książek jest zbieranych w jeden plik ZIP.',
        },
      ],
      note:
        'Własny układ wydawcy (czcionki, kolory, arkusze stylów) nie jest zachowany: książka jest składana na nowo wybraną czcionką. Książki zabezpieczonej DRM nie można przekonwertować.',
    },
    tr: {
      titre: 'Bir EPUB PDF’e nasıl dönüştürülür, adım adım',
      intro:
        'Dijital bir kitap, yazdırmaya veya not almaya hazır, sayfalanmış bir PDF’e dönüşür: tarayıcınızda okunur ve sayfalara dökülür.',
      steps: [
        {
          titre: 'EPUB kitaplarınızı bırakın',
          texte:
            'Bir veya birden fazla .epub dosyasını bırakma alanına sürükleyin ya da seçmek için tıklayın.',
        },
        {
          titre: 'Sayfa düzenini ayarlayın',
          texte:
            '«Kağıt boyutu» varsayılan olarak bir cep kitabı gibi A5’tir; yazdırmak için A4 ve Letter daha uygundur. Ayrıca yönü, kenar boşluklarını, yazı tipini (varsayılan olarak Times) ve metin boyutunu seçin.',
        },
        {
          titre: 'Numaralandırmayı ve yer imlerini koruyun',
          texte:
            '«Sayfaları numaralandır» ve «Bölüme göre yer imleri» varsayılan olarak işaretlidir: kitabın içindekiler listesi, PDF’in tıklanabilir içindekiler listesi olur.',
        },
        {
          titre: '«PDF’e dönüştür»e tıklayın',
          texte:
            'Her kitap, gerçek metinli bir PDF’e dönüşür; birden fazla kitap bir ZIP arşivinde birleştirilir.',
        },
      ],
      note:
        'Yayınevine özgü biçimlendirme (yazı tipleri, renkler, stil sayfaları) korunmaz: kitap, seçilen yazı tipiyle yeniden dizilir. DRM korumalı bir kitap dönüştürülemez.',
    },
    id: {
      titre: 'Cara mengonversi EPUB ke PDF, langkah demi langkah',
      intro:
        'Buku digital menjadi PDF berhalaman, siap dicetak atau diberi catatan: buku dibaca dan ditata di peramban Anda.',
      steps: [
        {
          titre: 'Letakkan buku EPUB Anda',
          texte:
            'Seret satu atau beberapa berkas .epub ke area penempatan, atau klik untuk memilihnya.',
        },
        {
          titre: 'Atur tata letak halaman',
          texte:
            '«Ukuran kertas» bernilai A5 secara bawaan, seperti buku saku; A4 dan Letter lebih cocok untuk dicetak. Pilih juga orientasi, margin, font (Times secara bawaan), dan ukuran teks.',
        },
        {
          titre: 'Pertahankan penomoran dan penanda',
          texte:
            '«Beri nomor halaman» dan «Penanda per bab» tercentang secara bawaan: daftar isi buku menjadi daftar isi PDF yang dapat diklik.',
        },
        {
          titre: 'Klik «Konversi ke PDF»',
          texte:
            'Setiap buku menjadi PDF dengan teks asli; beberapa buku digabungkan dalam satu arsip ZIP.',
        },
      ],
      note:
        'Gaya tampilan khas penerbit (font, warna, lembar gaya) tidak dipertahankan: buku ditata ulang dengan font yang dipilih. Buku yang dilindungi DRM tidak dapat dikonversi.',
    },
    nl: {
      titre: 'Hoe u een EPUB omzet naar PDF, stap voor stap',
      intro:
        'Een e-book wordt een gepagineerde PDF, klaar om af te drukken of te annoteren: het wordt gelezen en opgemaakt in uw browser.',
      steps: [
        {
          titre: 'Sleep uw EPUB-boeken hierheen',
          texte:
            'Sleep een of meerdere .epub-bestanden naar het invoervak, of klik om ze te kiezen.',
        },
        {
          titre: 'Pas de paginalay-out aan',
          texte:
            '«Papierformaat» is standaard A5, zoals een pocketboek; A4 en Letter zijn beter geschikt om af te drukken. Kies ook de oriëntatie, de marges, het lettertype (standaard Times) en de tekstgrootte.',
        },
        {
          titre: 'Behoud de nummering en de bladwijzers',
          texte:
            '«Pagina’s nummeren» en «Bladwijzers per hoofdstuk» staan standaard aangevinkt: de inhoudsopgave van het boek wordt de klikbare inhoudsopgave van de PDF.',
        },
        {
          titre: 'Klik op «Omzetten naar PDF»',
          texte:
            'Elk boek wordt een PDF met echte tekst; meerdere boeken worden samengevoegd in een ZIP-bestand.',
        },
      ],
      note:
        'De eigen opmaak van de uitgever (lettertypen, kleuren, stijlbladen) blijft niet behouden: het boek wordt herbouwd met het gekozen lettertype. Een met DRM beveiligd boek kan niet worden omgezet.',
    },
    vi: {
      titre: 'Cách chuyển EPUB sang PDF, từng bước',
      intro:
        'Một cuốn sách điện tử trở thành PDF phân trang, sẵn sàng để in hoặc ghi chú: sách được đọc và dàn trang ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Thả các cuốn sách EPUB của bạn vào',
          texte:
            'Kéo một hoặc nhiều tệp .epub vào khu vực thả, hoặc nhấp để chọn.',
        },
        {
          titre: 'Chỉnh bố cục trang',
          texte:
            '«Khổ giấy» mặc định là A5, giống một cuốn sách bỏ túi; A4 và Letter phù hợp hơn để in. Hãy chọn thêm hướng trang, lề, phông chữ (mặc định là Times) và cỡ chữ.',
        },
        {
          titre: 'Giữ đánh số và dấu trang',
          texte:
            '«Đánh số trang» và «Dấu trang theo chương» được chọn sẵn theo mặc định: mục lục của cuốn sách trở thành mục lục có thể nhấp của PDF.',
        },
        {
          titre: 'Nhấp vào «Chuyển sang PDF»',
          texte:
            'Mỗi cuốn sách trở thành một PDF với văn bản thật; nhiều cuốn sách được gộp vào một tệp nén ZIP.',
        },
      ],
      note:
        'Kiểu trình bày riêng của nhà xuất bản (phông chữ, màu sắc, bảng định kiểu) không được giữ lại: cuốn sách được dàn trang lại với phông chữ đã chọn. Một cuốn sách được bảo vệ bằng DRM không thể chuyển đổi được.',
    },
  },
  'rtf-vers-pdf': {
    fr: {
      titre: 'Comment convertir un fichier RTF en PDF, étape par étape',
      intro:
        'Un document RTF devient un PDF sans installer de logiciel : le fichier est lu et recomposé dans votre navigateur.',
      steps: [
        {
          titre: 'Déposez vos fichiers RTF',
          texte:
            'Glissez un ou plusieurs fichiers .rtf dans la zone de dépôt, ou cliquez pour les choisir. Les documents Word et OpenDocument sont acceptés aussi.',
        },
        {
          titre: 'Gardez ou retirez les signets',
          texte:
            'La case « Signets d’après les titres », cochée par défaut, transforme les titres du document en table des matières cliquable du PDF. Seuls les titres marqués comme tels par Word (Titre 1, Titre 2…) le deviennent ; un RTF de TextEdit ou de WordPad n’en contient en général pas.',
        },
        {
          titre: 'Cliquez sur « Convertir en PDF »',
          texte:
            'Chaque fichier devient un PDF au vrai texte, sélectionnable et cherchable ; plusieurs fichiers sont réunis dans une archive ZIP.',
        },
        {
          titre: 'Lisez la liste des adaptations',
          texte:
            'Sous le bouton de téléchargement, une liste signale ce qui a été adapté, par exemple des polices remplacées.',
        },
      ],
      note:
        'La mise en page est reconstruite, pas copiée au pixel près : un courrier ou une note sortent fidèles, une maquette élaborée bouge. Les polices du document sont remplacées par Helvetica, Times ou Courier selon leur famille.',
    },
    de: {
      titre: 'RTF in PDF umwandeln: Schritt für Schritt',
      intro:
        'Ein RTF-Dokument wird zum PDF, ohne Software zu installieren: Die Datei wird in Ihrem Browser gelesen und neu aufgebaut.',
      steps: [
        {
          titre: 'Legen Sie Ihre RTF-Dateien ab',
          texte:
            'Ziehen Sie eine oder mehrere .rtf-Dateien in das Ablagefeld oder klicken Sie, um sie auszuwählen. Word- und OpenDocument-Dateien werden ebenfalls angenommen.',
        },
        {
          titre: 'Behalten oder entfernen Sie die Lesezeichen',
          texte:
            'Das standardmässig aktivierte Feld «Lesezeichen aus den Überschriften» macht die Überschriften des Dokuments zum anklickbaren Inhaltsverzeichnis des PDF. Nur die von Word als solche ausgezeichneten Überschriften (Überschrift 1, Überschrift 2 …) werden dazu; ein RTF aus TextEdit oder WordPad enthält meist keine.',
        },
        {
          titre: 'Klicken Sie auf «In PDF umwandeln»',
          texte:
            'Jede Datei wird zu einem PDF mit echtem Text, markierbar und durchsuchbar; mehrere Dateien werden in einem ZIP-Archiv zusammengefasst.',
        },
        {
          titre: 'Lesen Sie die Liste der Anpassungen',
          texte:
            'Unter der Download-Schaltfläche zeigt eine Liste, was angepasst wurde, zum Beispiel ersetzte Schriften.',
        },
      ],
      note:
        'Das Layout wird neu aufgebaut, nicht pixelgenau kopiert: Ein Brief oder eine Notiz bleiben originalgetreu, eine aufwendige Gestaltung verschiebt sich. Die Schriften des Dokuments werden je nach Familie durch Helvetica, Times oder Courier ersetzt.',
    },
    it: {
      titre: 'Come convertire un file RTF in PDF, passo dopo passo',
      intro:
        'Un documento RTF diventa un PDF senza installare software: il file viene letto e ricomposto nel Suo browser.',
      steps: [
        {
          titre: 'Depositi i Suoi file RTF',
          texte:
            'Trascini uno o più file .rtf nella zona di deposito, o clicchi per sceglierli. Sono accettati anche documenti Word e OpenDocument.',
        },
        {
          titre: 'Mantenga o tolga i segnalibri',
          texte:
            'La casella «Segnalibri dai titoli», selezionata di default, trasforma i titoli del documento nell’indice cliccabile del PDF. Lo diventano solo i titoli marcati come tali da Word (Titolo 1, Titolo 2…); un RTF di TextEdit o WordPad di solito non ne contiene.',
        },
        {
          titre: 'Clicchi su «Converti in PDF»',
          texte:
            'Ogni file diventa un PDF con testo vero, selezionabile e ricercabile; più file vengono riuniti in un archivio ZIP.',
        },
        {
          titre: 'Legga l’elenco degli adattamenti',
          texte:
            'Sotto il pulsante di download, un elenco segnala ciò che è stato adattato, per esempio caratteri sostituiti.',
        },
      ],
      note:
        'L’impaginazione viene ricostruita, non copiata al pixel: una lettera o una nota restano fedeli, un layout elaborato si sposta. I caratteri del documento sono sostituiti da Helvetica, Times o Courier secondo la loro famiglia.',
    },
    en: {
      titre: 'How to convert an RTF file to PDF, step by step',
      intro:
        'An RTF document becomes a PDF without installing software: the file is read and typeset again in your browser.',
      steps: [
        {
          titre: 'Drop your RTF files',
          texte:
            'Drag one or more .rtf files into the drop zone, or click to choose them. Word and OpenDocument files are accepted too.',
        },
        {
          titre: 'Keep or remove bookmarks',
          texte:
            'The “Bookmarks from headings” box, ticked by default, turns the document’s headings into the PDF’s clickable outline. Only headings marked as such by Word (Heading 1, Heading 2…) become entries; an RTF from TextEdit or WordPad usually has none.',
        },
        {
          titre: 'Click “Convert to PDF”',
          texte:
            'Each file becomes a PDF with real text, selectable and searchable; several files are gathered in a ZIP archive.',
        },
        {
          titre: 'Read the list of adjustments',
          texte:
            'Below the download button, a list shows what was adjusted, for instance replaced fonts.',
        },
      ],
      note:
        'The layout is rebuilt, not copied pixel for pixel: a letter or a memo come out faithful, an elaborate design shifts. The document’s fonts are replaced with Helvetica, Times or Courier according to their family.',
    },
    es: {
      titre: 'Cómo convertir un archivo RTF a PDF, paso a paso',
      intro:
        'Un documento RTF se convierte en PDF sin instalar programas: el archivo se lee y se vuelve a componer en su navegador.',
      steps: [
        {
          titre: 'Suelte sus archivos RTF',
          texte:
            'Arrastre uno o varios archivos .rtf a la zona de depósito, o haga clic para elegirlos. También se aceptan documentos de Word y OpenDocument.',
        },
        {
          titre: 'Conserve o quite los marcadores',
          texte:
            'La casilla «Marcadores a partir de los títulos», marcada por defecto, convierte los títulos del documento en el índice pulsable del PDF. Solo lo hacen los títulos marcados como tales por Word (Título 1, Título 2…); un RTF de TextEdit o WordPad no suele tenerlos.',
        },
        {
          titre: 'Haga clic en «Convertir a PDF»',
          texte:
            'Cada archivo se convierte en un PDF con texto real, seleccionable y buscable; varios archivos se reúnen en un archivo ZIP.',
        },
        {
          titre: 'Lea la lista de adaptaciones',
          texte:
            'Bajo el botón de descarga, una lista indica lo que se adaptó, por ejemplo fuentes sustituidas.',
        },
      ],
      note:
        'El diseño se reconstruye, no se copia píxel a píxel: una carta o una nota salen fieles, una maqueta elaborada se desplaza. Las fuentes del documento se sustituyen por Helvetica, Times o Courier según su familia.',
    },
    pt: {
      titre: 'Como converter um arquivo RTF em PDF, passo a passo',
      intro:
        'Um documento RTF vira PDF sem instalar programas: o arquivo é lido e recomposto no seu navegador.',
      steps: [
        {
          titre: 'Solte os seus arquivos RTF',
          texte:
            'Arraste um ou mais arquivos .rtf para a área de depósito, ou clique para escolhê-los. Documentos do Word e OpenDocument também são aceitos.',
        },
        {
          titre: 'Mantenha ou retire os marcadores',
          texte:
            'A caixa «Marcadores a partir dos títulos», marcada por padrão, transforma os títulos do documento no sumário clicável do PDF. Só viram marcadores os títulos marcados como tais pelo Word (Título 1, Título 2…); um RTF do TextEdit ou do WordPad em geral não os tem.',
        },
        {
          titre: 'Clique em «Converter para PDF»',
          texte:
            'Cada arquivo vira um PDF com texto de verdade, selecionável e pesquisável; vários arquivos são reunidos em um arquivo ZIP.',
        },
        {
          titre: 'Leia a lista de adaptações',
          texte:
            'Abaixo do botão de download, uma lista indica o que foi adaptado, por exemplo fontes substituídas.',
        },
      ],
      note:
        'O layout é reconstruído, não copiado pixel a pixel: uma carta ou uma nota saem fiéis, uma diagramação elaborada se desloca. As fontes do documento são substituídas por Helvetica, Times ou Courier conforme a sua família.',
    },
    hi: {
      titre: 'RTF फ़ाइल को PDF में कैसे बदलें, चरण-दर-चरण',
      intro:
        'RTF दस्तावेज़ बिना कोई सॉफ़्टवेयर इंस्टॉल किए PDF बन जाता है: फ़ाइल आपके ब्राउज़र में पढ़ी और दोबारा बनाई जाती है।',
      steps: [
        {
          titre: 'अपनी RTF फ़ाइलें छोड़ें',
          texte:
            'एक या कई .rtf फ़ाइलें छोड़ने वाले क्षेत्र में खींचें, या उन्हें चुनने के लिए क्लिक करें। Word और OpenDocument दस्तावेज़ भी स्वीकार हैं।',
        },
        {
          titre: 'बुकमार्क रखें या हटाएँ',
          texte:
            '“शीर्षकों के आधार पर बुकमार्क” वाला खाना, जो डिफ़ॉल्ट रूप से चुना रहता है, दस्तावेज़ के शीर्षकों को PDF की क्लिक करने योग्य विषय-सूची बना देता है। सिर्फ़ वही शीर्षक बनते हैं जिन्हें Word ने शीर्षक के रूप में चिह्नित किया है (Heading 1, Heading 2…); TextEdit या WordPad की RTF में आम तौर पर ऐसे नहीं होते।',
        },
        {
          titre: '“PDF में बदलें” पर क्लिक करें',
          texte:
            'हर फ़ाइल असली टेक्स्ट वाली PDF बन जाती है, जिसे चुना और खोजा जा सकता है; कई फ़ाइलें एक ZIP आर्काइव में जोड़ी जाती हैं।',
        },
        {
          titre: 'अनुकूलनों की सूची पढ़ें',
          texte:
            'डाउनलोड बटन के नीचे की सूची बताती है कि क्या अनुकूलित हुआ, जैसे बदले गए फ़ॉन्ट।',
        },
      ],
      note:
        'लेआउट दोबारा बनाया जाता है, पिक्सेल-दर-पिक्सेल कॉपी नहीं होता: पत्र या नोट हू-ब-हू निकलते हैं, कोई विस्तृत डिज़ाइन खिसकता है। दस्तावेज़ के फ़ॉन्ट अपने परिवार के अनुसार Helvetica, Times या Courier से बदल दिए जाते हैं।',
    },
    ar: {
      titre: 'كيف تحوّل ملف RTF إلى PDF، خطوة بخطوة',
      intro:
        'يصبح مستند RTF ملف PDF دون تثبيت أي برنامج: فيُقرأ الملف ويُعاد تركيبه داخل متصفحك.',
      steps: [
        {
          titre: 'أفلت ملفات RTF',
          texte:
            'اسحب ملفًا أو عدة ملفات .rtf إلى منطقة الإفلات، أو انقر لاختيارها. وتُقبل أيضًا مستندات Word وOpenDocument.',
        },
        {
          titre: 'أبقِ الإشارات المرجعية أو أزلها',
          texte:
            'تحوّل الخانة «إشارات مرجعية بحسب العناوين»، المحدَّدة افتراضيًا، عناوين المستند إلى جدول المحتويات القابل للنقر في ملف PDF. ولا يصبح كذلك سوى العناوين الموسومة على هذا النحو في Word (عنوان 1، عنوان 2…)؛ أما RTF من TextEdit أو WordPad فلا يحتوي عمومًا على أي منها.',
        },
        {
          titre: 'انقر على «التحويل إلى PDF»',
          texte:
            'يصبح كل ملف PDF بنص حقيقي، قابلًا للتحديد والبحث؛ وتُجمَّع عدة ملفات في أرشيف ZIP.',
        },
        {
          titre: 'اقرأ قائمة التعديلات',
          texte:
            'تحت زر التنزيل، تشير قائمة إلى ما جرى تكييفه، مثل الخطوط المستبدلة.',
        },
      ],
      note:
        'يُعاد بناء التنسيق ولا يُنسخ بدقة البكسل: فالرسالة أو المذكرة تخرج أمينة، أما التصميم المعقّد فيتحرك. وتُستبدل خطوط المستند بـHelvetica أو Times أو Courier بحسب عائلتها.',
    },
    th: {
      titre: 'วิธีแปลงไฟล์ RTF เป็น PDF ทีละขั้นตอน',
      intro:
        'เอกสาร RTF กลายเป็น PDF โดยไม่ต้องติดตั้งซอฟต์แวร์ ไฟล์ถูกอ่านและจัดวางใหม่ในเบราว์เซอร์ของคุณ',
      steps: [
        {
          titre: 'วางไฟล์ RTF ของคุณ',
          texte:
            'ลากไฟล์ .rtf หนึ่งไฟล์หรือมากกว่ามาวางในพื้นที่วางไฟล์ หรือคลิกเพื่อเลือก เอกสาร Word และ OpenDocument ก็รับด้วย',
        },
        {
          titre: 'เก็บหรือนำบุ๊กมาร์กออก',
          texte:
            'ช่อง “บุ๊กมาร์กตามหัวเรื่อง” ซึ่งเลือกไว้ตามค่าเริ่มต้น เปลี่ยนหัวเรื่องของเอกสารเป็นสารบัญที่คลิกได้ของ PDF เฉพาะหัวเรื่องที่ Word ทำเครื่องหมายไว้ (หัวเรื่อง 1 หัวเรื่อง 2 และอื่น ๆ) เท่านั้นที่เป็น RTF จาก TextEdit หรือ WordPad โดยทั่วไปไม่มี',
        },
        {
          titre: 'คลิก “แปลงเป็น PDF”',
          texte:
            'แต่ละไฟล์กลายเป็น PDF ที่มีข้อความจริง เลือกและค้นหาได้ หลายไฟล์จะรวมอยู่ในไฟล์ ZIP',
        },
        {
          titre: 'อ่านรายการสิ่งที่ปรับ',
          texte:
            'ใต้ปุ่มดาวน์โหลด รายการจะแจ้งสิ่งที่ถูกปรับ เช่น แบบอักษรที่ถูกแทนที่',
        },
      ],
      note:
        'เลย์เอาต์ถูกสร้างขึ้นใหม่ ไม่ได้คัดลอกตรงทุกพิกเซล จดหมายหรือบันทึกจะออกมาตรงต้นฉบับ แต่แบบที่ซับซ้อนอาจขยับ แบบอักษรของเอกสารถูกแทนที่ด้วย Helvetica, Times หรือ Courier ตามตระกูลของแบบอักษร',
    },
    ja: {
      titre: 'RTFファイルをPDFに変換する手順',
      intro:
        'RTFドキュメントが、ソフトをインストールせずにPDFになります。ファイルは、お使いのブラウザー内で読み取られ、組み直されます。',
      steps: [
        {
          titre: 'RTFファイルをドロップする',
          texte:
            '.rtfファイルを1つまたは複数、ドロップ領域にドラッグするか、クリックして選択します。WordやOpenDocumentのドキュメントにも対応しています。',
        },
        {
          titre: 'しおりを残すか、外すかを選ぶ',
          texte:
            '「見出しからしおりを作成」のチェックは、既定でオンになっており、ドキュメントの見出しを、PDFのクリックできる目次にします。しおりになるのは、Wordで見出しとして設定されたもの（見出し1、見出し2…）だけです。TextEditやWordPadのRTFには、たいていそれがありません。',
        },
        {
          titre: '「PDFに変換」をクリックする',
          texte:
            '各ファイルが、選択でき検索できる、本物のテキスト付きのPDFになります。複数のファイルは、ZIPファイルにまとめられます。',
        },
        {
          titre: '調整の一覧を読む',
          texte:
            'ダウンロードボタンの下に、調整された内容の一覧が表示されます。たとえば、置き換えられたフォントです。',
        },
      ],
      note:
        'レイアウトは、再構成されるもので、ピクセル単位のコピーではありません。手紙やメモは忠実に仕上がり、凝ったレイアウトはずれることがあります。ドキュメントのフォントは、系統に応じて、Helvetica、Times、Courierに置き換えられます。',
    },
    uk: {
      titre: 'Як конвертувати файл RTF у PDF, крок за кроком',
      intro:
        'Документ RTF стає PDF без встановлення програм: файл читається й перескладається у Вашому браузері.',
      steps: [
        {
          titre: 'Перетягніть Ваші файли RTF',
          texte:
            'Перетягніть один чи кілька файлів .rtf у зону перетягування або натисніть, щоб їх вибрати. Документи Word і OpenDocument також приймаються.',
        },
        {
          titre: 'Залиште чи приберіть закладки',
          texte:
            'Прапорець «Закладки із заголовків», позначений за замовчуванням, перетворює заголовки документа на клікабельний зміст PDF. Такими стають лише заголовки, позначені як такі у Word («Заголовок 1», «Заголовок 2»…); RTF із TextEdit чи WordPad зазвичай їх не містить.',
        },
        {
          titre: 'Натисніть «Конвертувати в PDF»',
          texte:
            'Кожен файл стає PDF зі справжнім текстом, придатним для виділення й пошуку; кілька файлів обʼєднуються в архів ZIP.',
        },
        {
          titre: 'Прочитайте список адаптацій',
          texte:
            'Під кнопкою завантаження список вказує, що було адаптовано, наприклад замінені шрифти.',
        },
      ],
      note:
        'Верстка відтворюється, а не копіюється з точністю до пікселя: лист чи нотатка виходять вірними, складний макет зміщується. Шрифти документа замінюються на Helvetica, Times чи Courier залежно від їхнього сімейства.',
    },
    ko: {
      titre: 'RTF 파일을 PDF로 변환하는 방법, 단계별 안내',
      intro:
        'RTF 문서가 프로그램을 설치하지 않고 PDF가 됩니다. 파일은 사용자의 브라우저에서 읽히고 다시 구성됩니다.',
      steps: [
        {
          titre: 'RTF 파일을 놓으세요',
          texte:
            '.rtf 파일을 하나 이상 놓는 영역으로 끌어다 놓거나 클릭하여 선택하세요. Word와 OpenDocument 문서도 지원됩니다.',
        },
        {
          titre: '책갈피를 유지하거나 빼세요',
          texte:
            '기본으로 선택되어 있는 「제목에서 책갈피 만들기」 체크 박스는 문서의 제목을 PDF의 클릭 가능한 목차로 만듭니다. Word에서 제목으로 지정한 항목(제목 1, 제목 2…)만 책갈피가 되며, TextEdit나 WordPad의 RTF에는 보통 이런 항목이 없습니다.',
        },
        {
          titre: '「PDF로 변환」을 클릭하세요',
          texte:
            '각 파일이 선택하고 검색할 수 있는 실제 텍스트가 있는 PDF가 되며, 여러 파일은 ZIP 파일 하나로 모입니다.',
        },
        {
          titre: '조정 목록을 읽으세요',
          texte:
            '내려받기 버튼 아래의 목록이 대체된 글꼴 등 조정된 내용을 알려 줍니다.',
        },
      ],
      note:
        '레이아웃은 픽셀 단위로 복사되는 것이 아니라 다시 구성됩니다. 편지나 메모는 충실하게 나오고 정교한 편집 디자인은 달라집니다. 문서의 글꼴은 계열에 따라 Helvetica, Times 또는 Courier로 대체됩니다.',
    },
    ru: {
      titre: 'Как преобразовать файл RTF в PDF, шаг за шагом',
      intro:
        'Документ RTF становится PDF без установки программ: файл читается и пересобирается в вашем браузере.',
      steps: [
        {
          titre: 'Перетащите ваши файлы RTF',
          texte:
            'Перетащите один или несколько файлов .rtf в область загрузки или нажмите, чтобы выбрать их. Документы Word и OpenDocument тоже принимаются.',
        },
        {
          titre: 'Оставьте или уберите закладки',
          texte:
            'Флажок «Закладки по заголовкам», по умолчанию отмеченный, превращает заголовки документа в кликабельное оглавление PDF. Заголовками становятся только те, которые помечены как таковые в Word («Заголовок 1», «Заголовок 2»…); в RTF из TextEdit или WordPad их, как правило, нет.',
        },
        {
          titre: 'Нажмите «Преобразовать в PDF»',
          texte:
            'Каждый файл становится PDF с настоящим текстом, который можно выделять и искать; несколько файлов собираются в ZIP-архив.',
        },
        {
          titre: 'Прочтите список адаптаций',
          texte:
            'Под кнопкой скачивания список указывает, что было адаптировано, например заменённые шрифты.',
        },
      ],
      note:
        'Вёрстка воссоздаётся, а не копируется с точностью до пикселя: письмо или заметка получаются точными, сложный макет смещается. Шрифты документа заменяются на Helvetica, Times или Courier в зависимости от их семейства.',
    },
    zh: {
      titre: '如何把 RTF 文件转换为 PDF，一步一步来',
      intro:
        'RTF 文档无需安装任何软件，就能变成 PDF：文件在您的浏览器中被读取并重新排版。',
      steps: [
        {
          titre: '放入您的 RTF 文件',
          texte:
            '把一个或多个 .rtf 文件拖入放置区，或点击选择它们。Word 和 OpenDocument 文档同样支持。',
        },
        {
          titre: '保留或取消书签',
          texte:
            '“根据标题生成书签”这一选项默认已勾选，它会把文档中的标题变成 PDF 中可点击的目录。只有被 Word 标记为标题的内容（标题 1、标题 2……）才会变成书签；TextEdit 或 WordPad 的 RTF 通常不含这样的标题。',
        },
        {
          titre: '点击“转换为 PDF”',
          texte:
            '每个文件都会变成带真实文字、可选中、可搜索的 PDF；多个文件会合并放入一个 ZIP 压缩包。',
        },
        {
          titre: '查看调整清单',
          texte:
            '在下载按钮下方，有一份清单指出哪些内容做了调整，例如被替换的字体。',
        },
      ],
      note:
        '版式是重新构建的，而不是精确到像素的复制：信函或便条还原得很忠实，精心设计的版面则会有偏差。文档中的字体会按其字体族，替换为 Helvetica、Times 或 Courier。',
    },
    pl: {
      titre: 'Jak przekonwertować plik RTF na PDF, krok po kroku',
      intro:
        'Dokument RTF zamienia się w PDF bez instalowania programów: plik jest odczytywany i składany na nowo w Twojej przeglądarce.',
      steps: [
        {
          titre: 'Upuść swoje pliki RTF',
          texte:
            'Przeciągnij jeden lub kilka plików .rtf do strefy upuszczania, albo kliknij, aby je wybrać. Dokumenty Word i OpenDocument są też akceptowane.',
        },
        {
          titre: 'Zachowaj lub usuń zakładki',
          texte:
            'Pole „Zakładki na podstawie nagłówków”, domyślnie zaznaczone, zamienia nagłówki dokumentu w klikalny spis treści pliku PDF. W zakładki zamieniają się tylko nagłówki oznaczone jako takie przez Word (Nagłówek 1, Nagłówek 2…); RTF z TextEdit lub WordPada zwykle ich nie ma.',
        },
        {
          titre: 'Kliknij „Przekonwertuj na PDF”',
          texte:
            'Każdy plik zamienia się w plik PDF z prawdziwym tekstem, zaznaczalnym i przeszukiwalnym; kilka plików jest zbieranych w jeden plik ZIP.',
        },
        {
          titre: 'Przeczytaj listę dostosowań',
          texte:
            'Pod przyciskiem pobierania lista wskazuje, co zostało dostosowane, na przykład zastąpione czcionki.',
        },
      ],
      note:
        'Układ jest odtwarzany, a nie kopiowany piksel w piksel: list lub notatka wychodzą wiernie, rozbudowany skład się przesuwa. Czcionki dokumentu są zastępowane przez Helvetica, Times lub Courier, zależnie od ich rodziny.',
    },
    tr: {
      titre: 'Bir RTF dosyası PDF’e nasıl dönüştürülür, adım adım',
      intro:
        'Bir RTF belgesi, yazılım kurmadan bir PDF’e dönüşür: dosya tarayıcınızda okunur ve yeniden oluşturulur.',
      steps: [
        {
          titre: 'RTF dosyalarınızı bırakın',
          texte:
            'Bir veya birden fazla .rtf dosyasını bırakma alanına sürükleyin ya da seçmek için tıklayın. Word ve OpenDocument belgeleri de kabul edilir.',
        },
        {
          titre: 'Yer imlerini koruyun veya kaldırın',
          texte:
            'Varsayılan olarak işaretli olan «Başlıklara göre yer imleri» kutusu, belgenin başlıklarını PDF’in tıklanabilir içindekiler listesine dönüştürür. Yalnızca Word tarafından bu şekilde işaretlenmiş başlıklar (Başlık 1, Başlık 2…) yer imi olur; TextEdit veya WordPad’den gelen bir RTF genellikle bunları içermez.',
        },
        {
          titre: '«PDF’e dönüştür»e tıklayın',
          texte:
            'Her dosya, seçilebilir ve aranabilir gerçek metinli bir PDF’e dönüşür; birden fazla dosya bir ZIP arşivinde birleştirilir.',
        },
        {
          titre: 'Uyarlamalar listesini okuyun',
          texte:
            'İndirme düğmesinin altında bir liste nelerin uyarlandığını belirtir, örneğin değiştirilen yazı tipleri.',
        },
      ],
      note:
        'Sayfa düzeni piksel piksel kopyalanmaz, yeniden oluşturulur: bir mektup veya bir not aslına sadık çıkar, ayrıntılı bir tasarım kayar. Belgenin yazı tipleri, ailelerine göre Helvetica, Times veya Courier ile değiştirilir.',
    },
    id: {
      titre: 'Cara mengonversi berkas RTF ke PDF, langkah demi langkah',
      intro:
        'Dokumen RTF menjadi PDF tanpa memasang perangkat lunak: berkas dibaca dan disusun ulang di peramban Anda.',
      steps: [
        {
          titre: 'Letakkan berkas RTF Anda',
          texte:
            'Seret satu atau beberapa berkas .rtf ke area penempatan, atau klik untuk memilihnya. Dokumen Word dan OpenDocument juga diterima.',
        },
        {
          titre: 'Simpan atau hapus penanda',
          texte:
            'Kotak centang «Penanda dari judul», yang tercentang secara bawaan, mengubah judul-judul dokumen menjadi daftar isi PDF yang dapat diklik. Hanya judul yang ditandai sebagai judul oleh Word (Judul 1, Judul 2…) yang menjadi penanda; RTF dari TextEdit atau WordPad umumnya tidak memilikinya.',
        },
        {
          titre: 'Klik «Konversi ke PDF»',
          texte:
            'Setiap berkas menjadi PDF dengan teks asli, dapat dipilih dan dicari; beberapa berkas digabungkan dalam satu arsip ZIP.',
        },
        {
          titre: 'Baca daftar penyesuaian',
          texte:
            'Di bawah tombol unduh, sebuah daftar menunjukkan apa yang disesuaikan, misalnya font yang diganti.',
        },
      ],
      note:
        'Tata letak disusun ulang, bukan disalin persis piksel demi piksel: surat atau catatan keluar sesuai aslinya, sedangkan rancangan yang rumit dapat bergeser. Font dokumen diganti dengan Helvetica, Times, atau Courier sesuai keluarganya.',
    },
    nl: {
      titre: 'Hoe u een RTF-bestand omzet naar PDF, stap voor stap',
      intro:
        'Een RTF-document wordt PDF zonder programma’s te installeren: het bestand wordt gelezen en herbouwd in uw browser.',
      steps: [
        {
          titre: 'Sleep uw RTF-bestanden hierheen',
          texte:
            'Sleep een of meerdere .rtf-bestanden naar het invoervak, of klik om ze te kiezen. Word- en OpenDocument-documenten worden ook geaccepteerd.',
        },
        {
          titre: 'Behoud of verwijder de bladwijzers',
          texte:
            'Het vakje «Bladwijzers op basis van de titels», standaard aangevinkt, zet de titels van het document om in de klikbare inhoudsopgave van de PDF. Alleen titels die door Word als zodanig zijn gemarkeerd (Kop 1, Kop 2…) worden bladwijzers; een RTF uit TextEdit of WordPad heeft die doorgaans niet.',
        },
        {
          titre: 'Klik op «Omzetten naar PDF»',
          texte:
            'Elk bestand wordt een PDF met echte, selecteerbare en doorzoekbare tekst; meerdere bestanden worden samengevoegd in een ZIP-bestand.',
        },
        {
          titre: 'Lees de lijst met aanpassingen',
          texte:
            'Onder de downloadknop geeft een lijst aan wat is aangepast, bijvoorbeeld vervangen lettertypen.',
        },
      ],
      note:
        'De opmaak wordt herbouwd, niet pixel voor pixel gekopieerd: een brief of een notitie komen er getrouw uit, een uitgewerkte lay-out verschuift. De lettertypen van het document worden vervangen door Helvetica, Times of Courier naargelang hun familie.',
    },
    vi: {
      titre: 'Cách chuyển tệp RTF sang PDF, từng bước',
      intro:
        'Một tài liệu RTF trở thành PDF mà không cần cài phần mềm nào: tệp được đọc và dựng lại ngay trong trình duyệt của bạn.',
      steps: [
        {
          titre: 'Thả các tệp RTF của bạn vào',
          texte:
            'Kéo một hoặc nhiều tệp .rtf vào khu vực thả, hoặc nhấp để chọn. Các tài liệu Word và OpenDocument cũng được chấp nhận.',
        },
        {
          titre: 'Giữ lại hoặc bỏ dấu trang',
          texte:
            'Ô «Dấu trang theo tiêu đề», được chọn sẵn theo mặc định, biến các tiêu đề của tài liệu thành mục lục có thể nhấp trong PDF. Chỉ những tiêu đề được Word đánh dấu đúng kiểu (Heading 1, Heading 2…) mới trở thành mục lục; một tệp RTF từ TextEdit hay WordPad thường không có tiêu đề kiểu này.',
        },
        {
          titre: 'Nhấp vào «Chuyển sang PDF»',
          texte:
            'Mỗi tệp trở thành một PDF với văn bản thật, có thể chọn và tìm kiếm được; nhiều tệp được gộp vào một tệp nén ZIP.',
        },
        {
          titre: 'Đọc danh sách các thay đổi',
          texte:
            'Bên dưới nút tải xuống, một danh sách cho biết những gì đã được điều chỉnh, chẳng hạn như phông chữ được thay thế.',
        },
      ],
      note:
        'Bố cục được dựng lại chứ không sao chép từng điểm ảnh: một lá thư hay một ghi chú ra kết quả trung thực, còn một bản thiết kế cầu kỳ thì có thể xê dịch. Phông chữ của tài liệu được thay bằng Helvetica, Times hoặc Courier tùy theo họ phông chữ gốc.',
    },
  },
}
