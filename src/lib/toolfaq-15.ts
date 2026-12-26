import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/** FAQ de creer-formulaire, odt-vers-pdf, markdown-vers-pdf, epub-vers-pdf et rtf-vers-pdf, ajoutés le 27.09.2026. */
export const toolFaq15: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'creer-formulaire': {
    fr: [
      {
        q: 'La détection automatique des champs est-elle payante ?',
        a: 'Non. « Détecter les champs » est gratuit et travaille sur votre appareil : le PDF n’est envoyé à aucun serveur. Relisez tout de même les noms et positions proposés avant d’enregistrer.',
      },
      {
        q: 'Comment proposer des choix qui s’excluent, comme Oui / Non ?',
        a: 'Avec l’outil « Choix unique », posez chaque option : les options d’un même groupe s’excluent. Le groupe se règle dans les propriétés, et une option peut être « Coché par défaut ».',
      },
      {
        q: 'Les dates saisies sont-elles contrôlées ?',
        a: 'Un champ « Date » porte son format (31.12.2026, 31/12/2026, 2026-12-31 ou 12/31/2026). Acrobat Reader et les lecteurs qui exécutent les scripts de formulaire vérifient et mettent en forme la date à la saisie ; les autres l’acceptent comme un texte ordinaire.',
      },
      {
        q: 'Peut-on ajouter un bouton pour imprimer ou envoyer le formulaire ?',
        a: 'Oui. L’outil « Bouton » pose un bouton dont vous choisissez le « Libellé du bouton » et l’« Action du bouton » : « Imprimer », « Effacer le formulaire » ou « Envoyer par e-mail ». Dans ce dernier cas, le formulaire rempli part en pièce jointe PDF vers l’« Adresse e-mail de destination », depuis la messagerie de la personne qui le remplit. Ces actions fonctionnent dans Acrobat Reader ; d’autres lecteurs peuvent les ignorer.',
      },
      {
        q: 'Les cases vides d’un tableau sont-elles détectées ?',
        a: 'Oui. « Détecter les champs » repère la grille d’un tableau, dessinée par des traits ou des rectangles, et pose un champ texte dans chaque cellule vide, nommé d’après l’en-tête de colonne et le libellé de ligne. Les cellules d’en-tête et celles qui contiennent déjà du texte restent libres. Sur un tableau aux cellules fusionnées, vérifiez le résultat.',
      },
    ],
    de: [
      {
        q: 'Kostet die automatische Felderkennung etwas?',
        a: 'Nein. «Felder erkennen» ist kostenlos und arbeitet auf Ihrem Gerät: Das PDF wird an keinen Server gesendet. Prüfen Sie die vorgeschlagenen Namen und Positionen trotzdem vor dem Speichern.',
      },
      {
        q: 'Wie biete ich Auswahlmöglichkeiten an, die sich ausschliessen, etwa Ja / Nein?',
        a: 'Setzen Sie mit dem Werkzeug «Einfachauswahl» jede Option: Die Optionen einer Gruppe schliessen sich aus. Die Gruppe legen Sie in den Eigenschaften fest, und eine Option kann «Standardmässig ausgewählt» sein.',
      },
      {
        q: 'Werden eingegebene Daten geprüft?',
        a: 'Ein Feld «Datum» trägt sein Format (31.12.2026, 31/12/2026, 2026-12-31 oder 12/31/2026). Acrobat Reader und Programme, die Formularskripte ausführen, prüfen und formatieren das Datum bei der Eingabe; andere nehmen es als gewöhnlichen Text an.',
      },
      {
        q: 'Lässt sich eine Schaltfläche zum Drucken oder Senden des Formulars einfügen?',
        a: 'Ja. Das Werkzeug «Schaltfläche» setzt eine Schaltfläche, deren «Beschriftung der Schaltfläche» und «Aktion der Schaltfläche» Sie wählen: «Drucken», «Formular leeren» oder «Per E-Mail senden». Im letzten Fall geht das ausgefüllte Formular als PDF-Anhang an die «E-Mail-Adresse des Empfängers», über das E-Mail-Programm der ausfüllenden Person. Diese Aktionen funktionieren im Acrobat Reader; andere Programme können sie ignorieren.',
      },
      {
        q: 'Werden die leeren Zellen einer Tabelle erkannt?',
        a: 'Ja. «Felder erkennen» findet das Raster einer Tabelle, gezeichnet mit Linien oder Rechtecken, und setzt in jede leere Zelle ein Textfeld, benannt nach Spaltenkopf und Zeilenbeschriftung. Kopfzellen und Zellen, die schon Text enthalten, bleiben frei. Bei einer Tabelle mit verbundenen Zellen prüfen Sie das Ergebnis.',
      },
    ],
    it: [
      {
        q: 'Il rilevamento automatico dei campi è a pagamento?',
        a: 'No. «Rileva i campi» è gratuito e lavora sul Suo dispositivo: il PDF non viene inviato ad alcun server. Riveda comunque nomi e posizioni proposti prima di salvare.',
      },
      {
        q: 'Come proporre scelte che si escludono, come Sì / No?',
        a: 'Con lo strumento «Scelta singola», posi ogni opzione: le opzioni di uno stesso gruppo si escludono. Il gruppo si regola nelle proprietà, e un’opzione può essere «Selezionato per impostazione predefinita».',
      },
      {
        q: 'Le date inserite vengono controllate?',
        a: 'Un campo «Data» porta il suo formato (31.12.2026, 31/12/2026, 2026-12-31 o 12/31/2026). Acrobat Reader e i programmi che eseguono gli script dei moduli verificano e formattano la data durante l’inserimento; gli altri la accettano come testo normale.',
      },
      {
        q: 'Si può aggiungere un pulsante per stampare o inviare il modulo?',
        a: 'Sì. Lo strumento «Pulsante» posa un pulsante di cui sceglie l’«Etichetta del pulsante» e l’«Azione del pulsante»: «Stampa», «Svuota il modulo» o «Invia per e-mail». In quest’ultimo caso il modulo compilato parte come allegato PDF verso l’«Indirizzo e-mail di destinazione», dalla posta di chi lo compila. Queste azioni funzionano in Acrobat Reader; altri lettori possono ignorarle.',
      },
      {
        q: 'Le celle vuote di una tabella vengono rilevate?',
        a: 'Sì. «Rileva i campi» individua la griglia di una tabella, disegnata con linee o rettangoli, e posa un campo di testo in ogni cella vuota, chiamato secondo l’intestazione di colonna e l’etichetta di riga. Le celle di intestazione e quelle che contengono già del testo restano libere. Su una tabella con celle unite, controlli il risultato.',
      },
    ],
    en: [
      {
        q: 'Is automatic field detection a paid feature?',
        a: 'No. “Detect fields” is free and runs on your device: the PDF is not sent to any server. Still, check the suggested names and positions before saving.',
      },
      {
        q: 'How do I offer choices that exclude each other, such as Yes / No?',
        a: 'Place each option with the “Single choice” tool: options in the same group exclude each other. The group is set in the properties, and one option can be “Ticked by default”.',
      },
      {
        q: 'Are the dates people type checked?',
        a: 'A “Date” field carries its format (31.12.2026, 31/12/2026, 2026-12-31 or 12/31/2026). Acrobat Reader and readers that run form scripts check and format the date as it is typed; other readers accept it as plain text.',
      },
      {
        q: 'Can I add a button to print or send the form?',
        a: 'Yes. The “Button” tool places a button whose “Button caption” and “Button action” you choose: “Print”, “Clear the form” or “Send by email”. In the last case, the filled-in form goes as a PDF attachment to the “Destination email address”, from the email app of whoever fills it in. These actions work in Acrobat Reader; other readers may ignore them.',
      },
      {
        q: 'Are empty table cells detected?',
        a: 'Yes. “Detect fields” finds a table’s grid, drawn with lines or rectangles, and places a text field in each empty cell, named after the column header and the row label. Header cells and cells that already hold text are left alone. On a table with merged cells, check the result.',
      },
    ],
    es: [
      {
        q: '¿La detección automática de campos es de pago?',
        a: 'No. «Detectar los campos» es gratuito y funciona en su dispositivo: el PDF no se envía a ningún servidor. Aun así, revise los nombres y posiciones propuestos antes de guardar.',
      },
      {
        q: '¿Cómo ofrecer opciones que se excluyen, como Sí / No?',
        a: 'Con la herramienta «Opción única», coloque cada opción: las opciones de un mismo grupo se excluyen. El grupo se ajusta en las propiedades, y una opción puede estar «Marcado por defecto».',
      },
      {
        q: '¿Se comprueban las fechas introducidas?',
        a: 'Un campo «Fecha» lleva su formato (31.12.2026, 31/12/2026, 2026-12-31 o 12/31/2026). Acrobat Reader y los lectores que ejecutan los scripts de formulario comprueban y dan formato a la fecha al escribirla; los demás la aceptan como texto normal.',
      },
      {
        q: '¿Se puede añadir un botón para imprimir o enviar el formulario?',
        a: 'Sí. La herramienta «Botón» coloca un botón cuyo «Texto del botón» y «Acción del botón» usted elige: «Imprimir», «Borrar el formulario» o «Enviar por correo electrónico». En este último caso, el formulario rellenado sale como adjunto PDF hacia la «Dirección de correo de destino», desde el correo de quien lo rellena. Estas acciones funcionan en Acrobat Reader; otros lectores pueden ignorarlas.',
      },
      {
        q: '¿Se detectan las celdas vacías de una tabla?',
        a: 'Sí. «Detectar los campos» localiza la cuadrícula de una tabla, dibujada con líneas o rectángulos, y coloca un campo de texto en cada celda vacía, con el nombre del encabezado de columna y de la etiqueta de fila. Las celdas de encabezado y las que ya contienen texto quedan libres. En una tabla con celdas combinadas, revise el resultado.',
      },
    ],
    pt: [
      {
        q: 'A detecção automática de campos é paga?',
        a: 'Não. «Detectar os campos» é gratuito e funciona no seu aparelho: o PDF não é enviado a nenhum servidor. Mesmo assim, confira os nomes e posições propostos antes de salvar.',
      },
      {
        q: 'Como oferecer escolhas que se excluem, como Sim / Não?',
        a: 'Com a ferramenta «Escolha única», coloque cada opção: as opções de um mesmo grupo se excluem. O grupo é ajustado nas propriedades, e uma opção pode ficar «Marcado por padrão».',
      },
      {
        q: 'As datas digitadas são verificadas?',
        a: 'Um campo «Data» leva o seu formato (31.12.2026, 31/12/2026, 2026-12-31 ou 12/31/2026). O Acrobat Reader e os leitores que executam os scripts de formulário verificam e formatam a data durante a digitação; os outros a aceitam como texto comum.',
      },
      {
        q: 'É possível adicionar um botão para imprimir ou enviar o formulário?',
        a: 'Sim. A ferramenta «Botão» coloca um botão cujo «Texto do botão» e «Ação do botão» você escolhe: «Imprimir», «Limpar o formulário» ou «Enviar por e-mail». Neste último caso, o formulário preenchido sai como anexo PDF para o «Endereço de e-mail de destino», a partir do e-mail de quem o preenche. Essas ações funcionam no Acrobat Reader; outros leitores podem ignorá-las.',
      },
      {
        q: 'As células vazias de uma tabela são detectadas?',
        a: 'Sim. «Detectar os campos» localiza a grade de uma tabela, desenhada com linhas ou retângulos, e coloca um campo de texto em cada célula vazia, nomeado pelo cabeçalho da coluna e pelo rótulo da linha. As células de cabeçalho e as que já têm texto ficam livres. Em uma tabela com células mescladas, confira o resultado.',
      },
    ],
    hi: [
      {
        q: 'क्या फ़ील्ड की स्वचालित पहचान सशुल्क है?',
        a: 'नहीं। “फ़ील्ड पहचानें” मुफ़्त है और आपके डिवाइस पर काम करता है: PDF किसी सर्वर को नहीं भेजी जाती। फिर भी सहेजने से पहले सुझाए गए नाम और स्थान दोबारा जाँच लें।',
      },
      {
        q: 'हाँ / नहीं जैसे एक-दूसरे को बाहर करने वाले विकल्प कैसे दें?',
        a: '“एक विकल्प” टूल से हर विकल्प रखें: एक ही समूह के विकल्प एक-दूसरे को बाहर करते हैं। समूह गुणों में तय होता है, और कोई विकल्प “डिफ़ॉल्ट रूप से चुना हुआ” हो सकता है।',
      },
      {
        q: 'क्या लिखी गई तारीख़ें जाँची जाती हैं?',
        a: '“तारीख़” फ़ील्ड अपना फ़ॉर्मेट रखता है (31.12.2026, 31/12/2026, 2026-12-31 या 12/31/2026)। Acrobat Reader और फ़ॉर्म स्क्रिप्ट चलाने वाले रीडर तारीख़ लिखते समय उसे जाँचते और सजाते हैं; बाकी उसे सामान्य टेक्स्ट की तरह स्वीकार कर लेते हैं।',
      },
      {
        q: 'क्या फ़ॉर्म प्रिंट करने या भेजने के लिए बटन जोड़ा जा सकता है?',
        a: 'हाँ। “बटन” टूल एक बटन रखता है जिसका “बटन का नाम” और “बटन की क्रिया” आप चुनते हैं: “प्रिंट करें”, “फ़ॉर्म मिटाएँ” या “ईमेल से भेजें”। आख़िरी स्थिति में, भरा हुआ फ़ॉर्म PDF अटैचमेंट के रूप में “गंतव्य ईमेल पता” पर जाता है, उसे भरने वाले व्यक्ति के मेल ऐप से। ये क्रियाएँ Acrobat Reader में चलती हैं; दूसरे रीडर उन्हें अनदेखा कर सकते हैं।',
      },
      {
        q: 'क्या तालिका के खाली खाने पहचाने जाते हैं?',
        a: 'हाँ। “फ़ील्ड पहचानें” रेखाओं या आयतों से बनी तालिका के ग्रिड को पहचानता है, और हर खाली सेल में एक टेक्स्ट फ़ील्ड रखता है, जिसका नाम स्तंभ के शीर्षक और पंक्ति के नाम से बनता है। शीर्षक वाले सेल और जिनमें पहले से टेक्स्ट है, वे खाली रहते हैं। मर्ज किए गए सेल वाली तालिका पर नतीजा जाँच लें।',
      },
    ],
    ar: [
      {
        q: 'هل الاكتشاف التلقائي للحقول مدفوع؟',
        a: 'لا. «اكتشاف الحقول» مجاني ويعمل على جهازك: ولا يُرسل ملف PDF إلى أي خادم. ومع ذلك أعد قراءة الأسماء والمواضع المقترحة قبل الحفظ.',
      },
      {
        q: 'كيف أقترح خيارات يستبعد بعضها بعضًا، مثل نعم / لا؟',
        a: 'بأداة «اختيار واحد»، ضع كل خيار: فتستبعد خيارات المجموعة الواحدة بعضها بعضًا. وتُضبط المجموعة في الخصائص، ويمكن أن يكون الخيار «محدَّدًا افتراضيًا».',
      },
      {
        q: 'هل تُراقَب التواريخ المُدخَلة؟',
        a: 'يحمل حقل «تاريخ» صيغته (31.12.2026 أو 31/12/2026 أو 2026-12-31 أو 12/31/2026). ويتحقق Acrobat Reader والقارئات التي تنفّذ برامج النماذج النصية من التاريخ وتنسّقه لحظة الإدخال؛ أما الأخرى فتقبله كنص عادي.',
      },
      {
        q: 'هل يمكن إضافة زر لطباعة النموذج أو إرساله؟',
        a: 'نعم. تضع أداة «زر» زرًا تختار «تسمية الزر» و«إجراء الزر» له: «طباعة» أو «مسح النموذج» أو «إرسال بالبريد الإلكتروني». وفي الحالة الأخيرة، ينطلق النموذج المعبّأ كمرفق PDF إلى «عنوان البريد الإلكتروني للوجهة»، من برنامج بريد الشخص الذي يملؤه. وتعمل هذه الإجراءات في Acrobat Reader؛ وقد تتجاهلها قارئات أخرى.',
      },
      {
        q: 'هل تُكتشف الخانات الفارغة في الجدول؟',
        a: 'نعم. يرصد «اكتشاف الحقول» شبكة الجدول، المرسومة بخطوط أو مستطيلات، ويضع حقل نص في كل خلية فارغة، يُسمّى بحسب عنوان العمود وعنوان السطر. وتبقى خلايا العناوين والخلايا التي تحتوي على نص أصلًا حرة. وفي جدول بخلايا مدمجة، تحقق من النتيجة.',
      },
    ],
    th: [
      {
        q: 'การตรวจจับช่องอัตโนมัติเสียค่าใช้จ่ายหรือไม่',
        a: 'ไม่ “ตรวจจับช่อง” ฟรีและทำงานบนอุปกรณ์ของคุณ PDF ไม่ถูกส่งไปยังเซิร์ฟเวอร์ใด อย่างไรก็ตาม โปรดตรวจทานชื่อและตำแหน่งที่เสนอก่อนบันทึก',
      },
      {
        q: 'เสนอตัวเลือกที่เลือกพร้อมกันไม่ได้ เช่น ใช่ / ไม่ใช่ ได้อย่างไร',
        a: 'ใช้เครื่องมือ “ตัวเลือกเดียว” วางแต่ละตัวเลือก ตัวเลือกในกลุ่มเดียวกันเลือกพร้อมกันไม่ได้ กลุ่มตั้งค่าได้ในคุณสมบัติ และตัวเลือกหนึ่งตั้งเป็น “ทำเครื่องหมายไว้เป็นค่าเริ่มต้น” ได้',
      },
      {
        q: 'วันที่ที่กรอกถูกตรวจสอบหรือไม่',
        a: 'ช่อง “วันที่” มีรูปแบบของตนเอง (31.12.2026, 31/12/2026, 2026-12-31 หรือ 12/31/2026) Acrobat Reader และโปรแกรมอ่านที่รันสคริปต์ของแบบฟอร์มจะตรวจสอบและจัดรูปแบบวันที่ขณะกรอก ส่วนโปรแกรมอื่นรับเป็นข้อความธรรมดา',
      },
      {
        q: 'เพิ่มปุ่มสำหรับพิมพ์หรือส่งแบบฟอร์มได้หรือไม่',
        a: 'ได้ เครื่องมือ “ปุ่ม” วางปุ่มที่คุณเลือก “ป้ายกำกับของปุ่ม” และ “การดำเนินการของปุ่ม” ได้ คือ “พิมพ์” “ล้างแบบฟอร์ม” หรือ “ส่งทางอีเมล” ในกรณีหลัง แบบฟอร์มที่กรอกแล้วจะออกไปเป็นไฟล์แนบ PDF ถึง “ที่อยู่อีเมลปลายทาง” จากโปรแกรมอีเมลของผู้กรอก การดำเนินการเหล่านี้ทำงานใน Acrobat Reader โปรแกรมอ่านอื่นอาจไม่สนใจ',
      },
      {
        q: 'ตรวจจับช่องว่างของตารางหรือไม่',
        a: 'ตรวจ “ตรวจจับช่อง” หาตารางที่วาดด้วยเส้นหรือสี่เหลี่ยม และวางช่องข้อความในทุกเซลล์ว่าง ตั้งชื่อตามหัวคอลัมน์และป้ายกำกับของแถว เซลล์หัวตารางและเซลล์ที่มีข้อความอยู่แล้วจะเป็นอิสระ กับตารางที่มีเซลล์ผสาน โปรดตรวจสอบผลลัพธ์',
      },
    ],
    ja: [
      {
        q: '項目の自動検出は、有料ですか？',
        a: 'いいえ。「項目を検出」は無料で、お使いの端末で動作します。PDFがサーバーに送られることはありません。それでも、保存する前に、提案された名前と位置をご確認ください。',
      },
      {
        q: '「はい」/「いいえ」のように、どちらか一方しか選べない選択肢は、どうやって用意しますか？',
        a: '「ラジオボタン」ツールで、各選択肢を置きます。同じグループの選択肢は、互いに排他的です。グループはプロパティで設定し、選択肢の1つを「既定でチェックする」ことができます。',
      },
      {
        q: '入力された日付は、検証されますか？',
        a: '「日付」の項目には、その書式（31.12.2026、31/12/2026、2026-12-31、または12/31/2026）が付きます。Acrobat Readerや、フォームのスクリプトを実行するビューアーは、入力中に日付を検証して整えます。ほかのビューアーは、ふつうのテキストとして受け付けます。',
      },
      {
        q: 'フォームを印刷したり送信したりするボタンを、追加できますか？',
        a: 'はい。「ボタン」ツールが、ボタンを置き、その「ボタンのテキスト」と「ボタンの動作」を選べます。「印刷」、「フォームを消去」、「メールで送信」です。最後の場合、入力済みのフォームは、記入する人のメールソフトから、PDFの添付として、「送信先のメールアドレス」宛てに出されます。これらの動作は、Acrobat Readerで動作します。ほかのビューアーでは、無視されることがあります。',
      },
      {
        q: '表の空のセルは、検出されますか？',
        a: 'はい。「項目を検出」は、線や四角形で描かれた表の格子を見つけ、空のセルごとにテキスト項目を置き、列の見出しと行のラベルから名前を付けます。見出しのセルや、すでにテキストのあるセルは、そのままです。結合セルのある表では、結果をご確認ください。',
      },
    ],
    uk: [
      {
        q: 'Чи автоматичне виявлення полів платне?',
        a: 'Ні. «Виявити поля» безкоштовне й працює на Вашому пристрої: PDF не надсилається на жоден сервер. Усе ж перечитайте запропоновані імена й положення перед збереженням.',
      },
      {
        q: 'Як запропонувати варіанти, що виключають один одного, як-от «Так» / «Ні»?',
        a: 'За допомогою інструмента «Єдиний вибір» розмістіть кожен варіант: варіанти однієї групи виключають один одного. Групу налаштовують у властивостях, а варіант може бути «Позначено за замовчуванням».',
      },
      {
        q: 'Чи введені дати перевіряються?',
        a: 'Поле «Дата» має свій формат (31.12.2026, 31/12/2026, 2026-12-31 чи 12/31/2026). Acrobat Reader і програми, що виконують скрипти форм, перевіряють і форматують дату під час введення; інші приймають її як звичайний текст.',
      },
      {
        q: 'Чи можна додати кнопку для друку чи надсилання форми?',
        a: 'Так. Інструмент «Кнопка» розміщує кнопку, для якої Ви обираєте «Текст кнопки» та «Дію кнопки»: «Друкувати», «Очистити форму» чи «Надіслати електронною поштою». В останньому випадку заповнена форма йде вкладенням PDF на «Адресу електронної пошти призначення», з поштової програми того, хто її заповнює. Ці дії працюють в Acrobat Reader; інші програми можуть їх ігнорувати.',
      },
      {
        q: 'Чи виявляються порожні клітинки таблиці?',
        a: 'Так. «Виявити поля» знаходить сітку таблиці, намальовану лініями чи прямокутниками, і ставить текстове поле в кожну порожню комірку, назване за заголовком стовпця й підписом рядка. Комірки заголовка та ті, що вже містять текст, залишаються вільними. У таблиці з обʼєднаними комірками перевірте результат.',
      },
    ],
    ko: [
      {
        q: '필드 자동 감지는 유료인가요?',
        a: '아니요. 「필드 자동 감지」는 무료이며 사용자의 기기에서 작동합니다. PDF는 어떤 서버로도 전송되지 않습니다. 그래도 저장하기 전에 제안된 이름과 위치를 확인하세요.',
      },
      {
        q: '예 / 아니요처럼 서로 배타적인 선택지는 어떻게 제공하나요?',
        a: '「단일 선택」 도구로 각 선택 항목을 놓으세요. 같은 그룹의 선택 항목은 서로 배타적입니다. 그룹은 속성에서 정하며, 선택 항목 하나를 「기본으로 선택됨」으로 둘 수 있습니다.',
      },
      {
        q: '입력한 날짜는 검증되나요?',
        a: '「날짜」 필드에는 형식(31.12.2026, 31/12/2026, 2026-12-31 또는 12/31/2026)이 지정됩니다. Acrobat Reader와 양식 스크립트를 실행하는 뷰어는 입력하는 동안 날짜를 검증하고 서식을 맞추며, 그 밖의 뷰어는 일반 텍스트로 받아들입니다.',
      },
      {
        q: '양식을 인쇄하거나 보내는 버튼을 추가할 수 있나요?',
        a: '네. 「버튼」 도구가 「버튼 텍스트」와 「버튼 동작」을 선택할 수 있는 버튼을 놓습니다: 「인쇄」, 「양식 지우기」, 「이메일로 보내기」입니다. 마지막 경우에는 양식을 작성한 사람의 이메일에서 「받는 이메일 주소」로 작성된 양식이 PDF 첨부 파일로 나갑니다. 이 동작들은 Acrobat Reader에서 작동하며, 다른 뷰어는 무시할 수 있습니다.',
      },
      {
        q: '표의 빈 셀도 감지되나요?',
        a: '네. 「필드 자동 감지」는 선이나 사각형으로 그려진 표의 격자를 찾아 비어 있는 각 셀에 텍스트 필드를 놓으며, 열 머리글과 행 라벨로 이름을 붙입니다. 머리글 셀과 이미 텍스트가 있는 셀은 그대로 둡니다. 병합된 셀이 있는 표에서는 결과를 확인하세요.',
      },
    ],
    ru: [
      {
        q: 'Платное ли автоматическое определение полей?',
        a: 'Нет. «Найти поля» бесплатно и работает на вашем устройстве: PDF не отправляется ни на один сервер. Тем не менее перечитайте предложенные имена и положения перед сохранением.',
      },
      {
        q: 'Как предложить взаимоисключающие варианты, например «Да» / «Нет»?',
        a: 'С помощью инструмента «Единственный выбор» расставьте каждый вариант: варианты одной группы исключают друг друга. Группа настраивается в свойствах, а вариант может быть «Отмечено по умолчанию».',
      },
      {
        q: 'Проверяются ли вводимые даты?',
        a: 'У поля «Дата» есть свой формат (31.12.2026, 31/12/2026, 2026-12-31 или 12/31/2026). Acrobat Reader и программы просмотра, выполняющие скрипты форм, проверяют и форматируют дату при вводе; остальные принимают её как обычный текст.',
      },
      {
        q: 'Можно ли добавить кнопку для печати или отправки формы?',
        a: 'Да. Инструмент «Кнопка» ставит кнопку, для которой вы выбираете «Подпись на кнопке» и «Действие кнопки»: «Печать», «Очистить форму» или «Отправить по электронной почте». В последнем случае заполненная форма уходит вложением PDF на «Адрес электронной почты получателя» из почтовой программы человека, который её заполняет. Эти действия работают в Acrobat Reader; другие программы просмотра могут их игнорировать.',
      },
      {
        q: 'Определяются ли пустые клетки таблицы?',
        a: 'Да. «Найти поля» находит сетку таблицы, нарисованную линиями или прямоугольниками, и ставит текстовое поле в каждую пустую ячейку, называя его по заголовку столбца и подписи строки. Ячейки заголовков и те, где уже есть текст, остаются свободными. В таблице с объединёнными ячейками проверьте результат.',
      },
    ],
    zh: [
      {
        q: '自动检测字段是收费的吗？',
        a: '不是。“检测字段”是免费的，并且在您的设备上运行：PDF 不会被发送到任何服务器。不过，在保存之前，请核对所建议的名称和位置。',
      },
      {
        q: '如何提供互斥的选项，例如“是 / 否”？',
        a: '使用“单选项”工具，依次放置每个选项：同一组的选项互斥。分组在属性中设置，某个选项可以设为“默认勾选”。',
      },
      {
        q: '输入的日期会被检查吗？',
        a: '“日期”字段带有其格式（31.12.2026、31/12/2026、2026-12-31 或 12/31/2026）。Acrobat Reader 以及会执行表单脚本的阅读器，会在输入时检查并格式化日期；其他阅读器则把它当作普通文本接受。',
      },
      {
        q: '可以添加用于打印或发送表单的按钮吗？',
        a: '可以。“按钮”工具会放置一个按钮，您可以选择它的“按钮标签”和“按钮操作”：“打印”“清空表单”或“通过电子邮件发送”。在最后一种情况下，填写好的表单，会作为 PDF 附件，从填写者的邮件程序，发往“收件人电子邮件地址”。这些操作在 Acrobat Reader 中有效；其他阅读器可能会忽略它们。',
      },
      {
        q: '表格中的空白格会被检测到吗？',
        a: '会的。“检测字段”会找出由线条或矩形绘制的表格网格，并在每个空白单元格中放置一个文本字段，根据列标题和行标签命名。表头单元格，以及已经含有文字的单元格，则保持空闲。对于带有合并单元格的表格，请核对结果。',
      },
    ],
    pl: [
      {
        q: 'Czy automatyczne wykrywanie pól jest płatne?',
        a: 'Nie. „Wykryj pola” jest darmowe i działa na Twoim urządzeniu: plik PDF nie jest wysyłany na żaden serwer. Mimo to sprawdź proponowane nazwy i pozycje przed zapisem.',
      },
      {
        q: 'Jak zaoferować wykluczające się wybory, jak Tak / Nie?',
        a: 'Narzędziem „Wybór jednokrotny” umieść każdą opcję: opcje tej samej grupy wykluczają się wzajemnie. Grupa jest ustawiana we właściwościach, a jedna opcja może być „Domyślnie zaznaczona”.',
      },
      {
        q: 'Czy wpisywane daty są weryfikowane?',
        a: 'Pole „Data” przyjmuje swój format (31.12.2026, 31/12/2026, 2026-12-31 albo 12/31/2026). Acrobat Reader i czytniki wykonujące skrypty formularza weryfikują i formatują datę podczas wpisywania; pozostałe akceptują ją jak zwykły tekst.',
      },
      {
        q: 'Czy można dodać przycisk do wydrukowania albo wysłania formularza?',
        a: 'Tak. Narzędzie „Przycisk” umieszcza przycisk, którego „Tekst przycisku” i „Akcję przycisku” wybierasz: „Drukuj”, „Wyczyść formularz” albo „Wyślij e-mailem”. W tym ostatnim przypadku wypełniony formularz wychodzi jako załącznik PDF na „Docelowy adres e-mail”, z e-maila osoby wypełniającej. Te akcje działają w Acrobat Reader; inne czytniki mogą je pomijać.',
      },
      {
        q: 'Czy puste komórki tabeli są wykrywane?',
        a: 'Tak. „Wykryj pola” lokalizuje siatkę tabeli, narysowaną liniami lub prostokątami, i umieszcza pole tekstowe w każdej pustej komórce, nazwane nagłówkiem kolumny i etykietą wiersza. Komórki nagłówkowe i te, które już mają tekst, pozostają wolne. W tabeli ze scalonymi komórkami sprawdź wynik.',
      },
    ],
    tr: [
      {
        q: 'Otomatik alan tespiti ücretli mi?',
        a: 'Hayır. «Alanları tespit et» ücretsizdir ve cihazınızda çalışır: PDF hiçbir sunucuya gönderilmez. Yine de kaydetmeden önce önerilen adları ve konumları kontrol edin.',
      },
      {
        q: 'Evet / Hayır gibi birbirini dışlayan seçenekleri nasıl sunarım?',
        a: '«Tekli seçim» aracıyla her seçeneği yerleştirin: aynı gruptaki seçenekler birbirini dışlar. Grup özelliklerde ayarlanır ve bir seçenek «Varsayılan olarak işaretli» olabilir.',
      },
      {
        q: 'Girilen tarihler kontrol ediliyor mu?',
        a: 'Bir «Tarih» alanı kendi biçimini taşır (31.12.2026, 31/12/2026, 2026-12-31 veya 12/31/2026). Acrobat Reader ve form betiklerini çalıştıran okuyucular, tarihi yazarken kontrol eder ve biçimlendirir; diğerleri onu sade metin olarak kabul eder.',
      },
      {
        q: 'Formu yazdırmak veya göndermek için bir düğme eklenebilir mi?',
        a: 'Evet. «Düğme» aracı, «Düğme metni» ve «Düğme eylemi»ni seçtiğiniz bir düğme yerleştirir: «Yazdır», «Formu temizle» veya «E-posta ile gönder». Son durumda, doldurulan form, onu dolduran kişinin e-posta uygulamasından, «Hedef e-posta adresi»ne bir PDF eki olarak gider. Bu eylemler Acrobat Reader’da çalışır; diğer okuyucular bunları göz ardı edebilir.',
      },
      {
        q: 'Bir tablonun boş hücreleri tespit ediliyor mu?',
        a: 'Evet. «Alanları tespit et», çizgiler veya dikdörtgenlerle çizilmiş bir tablonun ızgarasını bulur ve sütun başlığı ile satır etiketine göre adlandırılmış bir metin alanını her boş hücreye yerleştirir. Başlık hücreleri ve zaten metin içeren hücreler boş bırakılır. Birleştirilmiş hücreli bir tabloda sonucu kontrol edin.',
      },
    ],
    id: [
      {
        q: 'Apakah deteksi otomatis kolom berbayar?',
        a: 'Tidak. «Deteksi kolom» gratis dan bekerja di perangkat Anda: PDF tidak dikirim ke server mana pun. Tetap periksa kembali nama dan posisi yang diusulkan sebelum menyimpan.',
      },
      {
        q: 'Bagaimana cara menawarkan pilihan yang saling meniadakan, seperti Ya / Tidak?',
        a: 'Dengan alat «Pilihan tunggal», tempatkan setiap opsi: opsi dalam kelompok yang sama saling meniadakan. Kelompoknya diatur pada properti, dan sebuah opsi dapat diberi «Tercentang secara baku».',
      },
      {
        q: 'Apakah tanggal yang dimasukkan diperiksa?',
        a: 'Kolom «Tanggal» memiliki formatnya sendiri (31.12.2026, 31/12/2026, 2026-12-31, atau 12/31/2026). Acrobat Reader dan pembaca yang menjalankan skrip formulir memeriksa dan memformat tanggal saat dimasukkan; pembaca lain menerimanya sebagai teks biasa.',
      },
      {
        q: 'Bisakah tombol untuk mencetak atau mengirim formulir ditambahkan?',
        a: 'Bisa. Alat «Tombol» menempatkan sebuah tombol yang «Label tombol»-nya dan «Tindakan tombol»-nya Anda pilih sendiri: «Cetak», «Kosongkan formulir», atau «Kirim lewat e-mail». Pada pilihan terakhir, formulir yang telah diisi dikirim sebagai lampiran PDF ke «Alamat e-mail tujuan», dari aplikasi surel milik orang yang mengisinya. Tindakan ini berfungsi di Acrobat Reader; pembaca lain mungkin mengabaikannya.',
      },
      {
        q: 'Apakah kotak kosong pada tabel terdeteksi?',
        a: 'Bisa. «Deteksi kolom» mengenali kisi tabel, yang digambar dengan garis atau persegi, dan menempatkan kolom teks pada setiap sel kosong, dinamai berdasarkan judul kolom dan label baris. Sel judul dan sel yang sudah berisi teks dibiarkan bebas. Pada tabel dengan sel yang digabung, periksa kembali hasilnya.',
      },
    ],
    nl: [
      {
        q: 'Is de automatische veldherkenning betaald?',
        a: 'Nee. “Velden detecteren” is gratis en werkt op uw apparaat: de PDF wordt naar geen enkele server verzonden. Controleer de voorgestelde namen en posities toch voordat u opslaat.',
      },
      {
        q: 'Hoe bied ik keuzes aan die elkaar uitsluiten, zoals Ja / Nee?',
        a: 'Plaats elke optie met de tool “Enkele keuze”: de opties binnen dezelfde groep sluiten elkaar uit. De groep wordt ingesteld in de eigenschappen, en één optie kan “Standaard aangevinkt” zijn.',
      },
      {
        q: 'Worden ingevoerde datums gecontroleerd?',
        a: 'Een veld “Datum” draagt zijn eigen formaat (31.12.2026, 31/12/2026, 2026-12-31 of 12/31/2026). Acrobat Reader en lezers die formulierscripts uitvoeren, controleren en formatteren de datum tijdens het typen; andere lezers accepteren hem als gewone tekst.',
      },
      {
        q: 'Kan er een knop worden toegevoegd om het formulier af te drukken of te versturen?',
        a: 'Ja. De tool “Knop” plaatst een knop waarvan u het “Bijschrift van de knop” en de “Actie van de knop” kiest: “Afdrukken”, “Formulier wissen” of “Verzenden per e-mail”. In dat laatste geval gaat het ingevulde formulier als PDF-bijlage naar het “E-mailadres van bestemming”, vanuit het e-mailprogramma van de invuller. Deze acties werken in Acrobat Reader; andere lezers kunnen ze negeren.',
      },
      {
        q: 'Worden lege tabelcellen gedetecteerd?',
        a: 'Ja. “Velden detecteren” herkent het rooster van een tabel, getekend met lijnen of rechthoeken, en plaatst een tekstveld in elke lege cel, genoemd naar de kolomkop en het rijlabel. Kopcellen en cellen die al tekst bevatten, blijven vrij. Controleer bij een tabel met samengevoegde cellen het resultaat.',
      },
    ],
    vi: [
      {
        q: 'Việc tự động phát hiện ô điền có mất phí không?',
        a: 'Không. «Phát hiện các ô điền» miễn phí và chạy ngay trên thiết bị của bạn: tệp PDF không được gửi đến bất kỳ máy chủ nào. Dù vậy, hãy kiểm tra lại tên và vị trí được đề xuất trước khi lưu.',
      },
      {
        q: 'Làm sao để đưa ra các lựa chọn loại trừ lẫn nhau, như Có / Không?',
        a: 'Dùng công cụ «Chọn một» để đặt từng lựa chọn: các lựa chọn trong cùng một nhóm sẽ loại trừ lẫn nhau. Nhóm được thiết lập trong phần thuộc tính, và một lựa chọn có thể được đặt «Chọn sẵn theo mặc định».',
      },
      {
        q: 'Ngày tháng được nhập vào có được kiểm tra không?',
        a: 'Một ô «Ngày tháng» mang theo định dạng riêng (31.12.2026, 31/12/2026, 2026-12-31 hoặc 12/31/2026). Acrobat Reader và các trình đọc thực thi script biểu mẫu sẽ kiểm tra và định dạng lại ngày tháng ngay khi nhập; các trình đọc khác coi nó như văn bản thông thường.',
      },
      {
        q: 'Có thể thêm một nút để in hoặc gửi biểu mẫu không?',
        a: 'Có. Công cụ «Nút bấm» đặt một nút mà bạn chọn «Nhãn của nút» và «Hành động của nút»: «In», «Xóa biểu mẫu» hoặc «Gửi qua email». Trong trường hợp cuối, biểu mẫu đã điền sẽ được gửi dưới dạng tệp đính kèm PDF đến «Địa chỉ email nhận», từ ứng dụng email của người điền biểu mẫu. Các hành động này hoạt động trong Acrobat Reader; các trình đọc khác có thể bỏ qua chúng.',
      },
      {
        q: 'Các ô trống trong bảng có được phát hiện không?',
        a: 'Có. «Phát hiện các ô điền» nhận ra lưới của một bảng, được vẽ bằng đường kẻ hoặc hình chữ nhật, và đặt một ô điền văn bản vào mỗi ô trống, đặt tên theo tiêu đề cột và nhãn hàng. Các ô tiêu đề và những ô đã có sẵn văn bản thì được để yên. Với một bảng có ô gộp, hãy kiểm tra lại kết quả.',
      },
    ],
  },
  'odt-vers-pdf': {
    fr: [
      {
        q: 'Faut-il installer LibreOffice pour convertir un ODT en PDF ?',
        a: 'Non. VellumPDF lit lui-même le fichier OpenDocument et compose le PDF dans le navigateur : aucun logiciel n’est installé et le document n’est envoyé nulle part.',
      },
      {
        q: 'Les en-têtes, pieds de page et numéros de page sont-ils repris ?',
        a: 'Oui. L’en-tête et le pied de page du style de page sont reproduits sur chaque page, avec le numéro de page et le nombre total de pages recalculés pour le PDF. Les notes de bas de page sont regroupées à la fin du document.',
      },
      {
        q: 'Et un classeur .ods ou une présentation .odp ?',
        a: 'Chaque feuille non vide d’un classeur commence sur une nouvelle page, en paysage si elle est large ; les formules sont remplacées par leur dernier résultat. Une présentation donne une page par diapositive, avec ses textes et ses images ; graphiques et tableaux intégrés ne sont pas repris.',
      },
    ],
    de: [
      {
        q: 'Muss man LibreOffice installieren, um ODT in PDF umzuwandeln?',
        a: 'Nein. VellumPDF liest die OpenDocument-Datei selbst und setzt das PDF im Browser: Es wird keine Software installiert und das Dokument nirgendwohin gesendet.',
      },
      {
        q: 'Werden Kopf- und Fusszeilen und Seitenzahlen übernommen?',
        a: 'Ja. Kopf- und Fusszeile der Seitenvorlage erscheinen auf jeder Seite, Seitenzahl und Gesamtseitenzahl werden für das PDF neu berechnet. Fussnoten werden am Ende des Dokuments gesammelt.',
      },
      {
        q: 'Und eine Tabelle .ods oder eine Präsentation .odp?',
        a: 'Jedes nicht leere Tabellenblatt beginnt auf einer neuen Seite, im Querformat, wenn es breit ist; Formeln werden durch ihr letztes Ergebnis ersetzt. Eine Präsentation ergibt eine Seite pro Folie, mit Texten und Bildern; eingebettete Diagramme und Tabellen werden nicht übernommen.',
      },
    ],
    it: [
      {
        q: 'Serve installare LibreOffice per convertire un ODT in PDF?',
        a: 'No. VellumPDF legge da sé il file OpenDocument e compone il PDF nel browser: nessun programma viene installato e il documento non viene inviato da nessuna parte.',
      },
      {
        q: 'Intestazioni, piè di pagina e numeri di pagina vengono ripresi?',
        a: 'Sì. L’intestazione e il piè di pagina dello stile di pagina compaiono su ogni pagina, con il numero di pagina e il totale ricalcolati per il PDF. Le note a piè di pagina sono raccolte alla fine del documento.',
      },
      {
        q: 'E un foglio di calcolo .ods o una presentazione .odp?',
        a: 'Ogni foglio non vuoto inizia su una nuova pagina, orizzontale se è largo; le formule sono sostituite dal loro ultimo risultato. Una presentazione dà una pagina per diapositiva, con testi e immagini; grafici e tabelle incorporati non vengono ripresi.',
      },
    ],
    en: [
      {
        q: 'Do I need to install LibreOffice to convert ODT to PDF?',
        a: 'No. VellumPDF reads the OpenDocument file itself and lays out the PDF in the browser: no software is installed and the document is not sent anywhere.',
      },
      {
        q: 'Are headers, footers and page numbers carried over?',
        a: 'Yes. The page style’s header and footer appear on every page, with the page number and page count recalculated for the PDF. Footnotes are gathered at the end of the document.',
      },
      {
        q: 'What about an .ods spreadsheet or an .odp presentation?',
        a: 'Each non-empty sheet starts on a new page, in landscape if it is wide; formulas are replaced by their last result. A presentation gives one page per slide, with its text and images; embedded charts and tables are not carried over.',
      },
    ],
    es: [
      {
        q: '¿Hay que instalar LibreOffice para convertir un ODT a PDF?',
        a: 'No. VellumPDF lee por sí mismo el archivo OpenDocument y compone el PDF en el navegador: no se instala ningún programa y el documento no se envía a ningún sitio.',
      },
      {
        q: '¿Se conservan los encabezados, pies de página y números de página?',
        a: 'Sí. El encabezado y el pie del estilo de página aparecen en cada página, con el número de página y el total recalculados para el PDF. Las notas al pie se agrupan al final del documento.',
      },
      {
        q: '¿Y una hoja de cálculo .ods o una presentación .odp?',
        a: 'Cada hoja no vacía empieza en una página nueva, en horizontal si es ancha; las fórmulas se sustituyen por su último resultado. Una presentación da una página por diapositiva, con sus textos e imágenes; los gráficos y tablas incrustados no se conservan.',
      },
    ],
    pt: [
      {
        q: 'É preciso instalar o LibreOffice para converter ODT em PDF?',
        a: 'Não. O VellumPDF lê sozinho o arquivo OpenDocument e monta o PDF no navegador: nenhum programa é instalado e o documento não é enviado a lugar nenhum.',
      },
      {
        q: 'Os cabeçalhos, rodapés e números de página são mantidos?',
        a: 'Sim. O cabeçalho e o rodapé do estilo de página aparecem em cada página, com o número da página e o total recalculados para o PDF. As notas de rodapé são reunidas no fim do documento.',
      },
      {
        q: 'E uma planilha .ods ou uma apresentação .odp?',
        a: 'Cada planilha não vazia começa em uma nova página, em paisagem se for larga; as fórmulas são substituídas pelo último resultado. Uma apresentação dá uma página por slide, com textos e imagens; gráficos e tabelas incorporados não são mantidos.',
      },
    ],
    hi: [
      {
        q: 'ODT को PDF में बदलने के लिए क्या LibreOffice इंस्टॉल करना पड़ता है?',
        a: 'नहीं। VellumPDF खुद OpenDocument फ़ाइल पढ़ता है और ब्राउज़र में PDF बनाता है: कोई सॉफ़्टवेयर इंस्टॉल नहीं होता और दस्तावेज़ कहीं नहीं भेजा जाता।',
      },
      {
        q: 'क्या हेडर, फ़ुटर और पृष्ठ संख्याएँ ली जाती हैं?',
        a: 'हाँ। पृष्ठ शैली का हेडर और फ़ुटर हर पृष्ठ पर दोहराया जाता है, पृष्ठ संख्या और कुल पृष्ठों की संख्या PDF के लिए दोबारा निकालकर। फ़ुटनोट दस्तावेज़ के अंत में इकट्ठा किए जाते हैं।',
      },
      {
        q: 'और .ods स्प्रेडशीट या .odp प्रेज़ेंटेशन?',
        a: 'स्प्रेडशीट की हर गैर-खाली शीट एक नए पृष्ठ पर शुरू होती है, चौड़ी हो तो लैंडस्केप में; फ़ॉर्मूले की जगह उनका आख़िरी नतीजा रखा जाता है। प्रेज़ेंटेशन से हर स्लाइड का एक पृष्ठ बनता है, उसके टेक्स्ट और इमेज के साथ; जड़े चार्ट और तालिकाएँ नहीं लिए जाते।',
      },
    ],
    ar: [
      {
        q: 'هل يجب تثبيت LibreOffice لتحويل ODT إلى PDF؟',
        a: 'لا. يقرأ VellumPDF ملف OpenDocument بنفسه ويركّب ملف PDF في المتصفح: فلا يُثبَّت أي برنامج ولا يُرسل المستند إلى أي مكان.',
      },
      {
        q: 'هل تُنقل الترويسات وتذييلات الصفحات وأرقام الصفحات؟',
        a: 'نعم. تُستنسخ ترويسة نمط الصفحة وتذييلها في كل صفحة، مع إعادة حساب رقم الصفحة والعدد الإجمالي للصفحات لملف PDF. وتُجمع حواشي أسفل الصفحة في نهاية المستند.',
      },
      {
        q: 'وماذا عن مصنف .ods أو عرض تقديمي .odp؟',
        a: 'تبدأ كل ورقة غير فارغة من المصنف على صفحة جديدة، أفقية إذا كانت عريضة؛ وتُستبدل الصيغ بآخر نتيجة لها. ويعطي العرض التقديمي صفحة لكل شريحة، بنصوصها وصورها؛ ولا تُنقل الرسوم البيانية والجداول المضمّنة.',
      },
    ],
    th: [
      {
        q: 'ต้องติดตั้ง LibreOffice เพื่อแปลง ODT เป็น PDF หรือไม่',
        a: 'ไม่ VellumPDF อ่านไฟล์ OpenDocument เองและประกอบ PDF ในเบราว์เซอร์ ไม่มีซอฟต์แวร์ใดถูกติดตั้ง และเอกสารไม่ถูกส่งไปที่ไหน',
      },
      {
        q: 'ส่วนหัว ส่วนท้าย และเลขหน้าถูกนำมาหรือไม่',
        a: 'ใช่ ส่วนหัวและส่วนท้ายของสไตล์หน้าถูกทำซ้ำในทุกหน้า โดยเลขหน้าและจำนวนหน้าทั้งหมดถูกคำนวณใหม่สำหรับ PDF เชิงอรรถถูกรวมไว้ท้ายเอกสาร',
      },
      {
        q: 'แล้วสมุดงาน .ods หรืองานนำเสนอ .odp ล่ะ',
        a: 'ชีตที่ไม่ว่างแต่ละชีตของสมุดงานเริ่มบนหน้าใหม่ เป็นแนวนอนหากกว้าง สูตรถูกแทนที่ด้วยผลลัพธ์ล่าสุด งานนำเสนอให้หนึ่งหน้าต่อสไลด์ พร้อมข้อความและรูปภาพ กราฟและตารางที่ฝังไม่ถูกนำมา',
      },
    ],
    ja: [
      {
        q: 'ODTをPDFに変換するのに、LibreOfficeをインストールする必要がありますか？',
        a: 'いいえ。VellumPDFが、OpenDocumentのファイルを自分で読み取り、ブラウザー内でPDFを組み立てます。ソフトをインストールする必要はなく、ドキュメントがどこかに送られることもありません。',
      },
      {
        q: 'ヘッダー、フッター、ページ番号は、保たれますか？',
        a: 'はい。ページスタイルのヘッダーとフッターが、各ページに現れ、ページ番号と総数は、PDF用に再計算されます。脚注は、ドキュメントの末尾にまとめられます。',
      },
      {
        q: '.odsの表計算や、.odpのプレゼンテーションは、どうなりますか？',
        a: '空でない各シートは、新しいページから始まり、幅が広ければ横向きになります。数式は、最後の計算結果に置き換えられます。プレゼンテーションは、スライドごとに1ページになり、テキストと画像が含まれます。埋め込まれたグラフや表は保たれません。',
      },
    ],
    uk: [
      {
        q: 'Чи треба встановлювати LibreOffice, щоб конвертувати ODT у PDF?',
        a: 'Ні. VellumPDF сам читає файл OpenDocument і складає PDF у браузері: жодної програми не встановлюється, а документ нікуди не надсилається.',
      },
      {
        q: 'Чи переносяться колонтитули та номери сторінок?',
        a: 'Так. Верхній і нижній колонтитули стилю сторінки відтворюються на кожній сторінці, а номер сторінки та загальна кількість сторінок перераховуються для PDF. Виноски збираються наприкінці документа.',
      },
      {
        q: 'А книга .ods чи презентація .odp?',
        a: 'Кожен непорожній аркуш книги починається на новій сторінці, альбомній, якщо він широкий; формули замінюються їхнім останнім результатом. Презентація дає одну сторінку на слайд, із текстами та зображеннями; вбудовані діаграми й таблиці не переносяться.',
      },
    ],
    ko: [
      {
        q: 'ODT를 PDF로 변환하려면 LibreOffice를 설치해야 하나요?',
        a: '아니요. VellumPDF가 OpenDocument 파일을 직접 읽고 브라우저에서 PDF를 만듭니다. 설치되는 프로그램도 없고 문서가 어디로도 전송되지 않습니다.',
      },
      {
        q: '머리글, 바닥글, 페이지 번호는 유지되나요?',
        a: '네. 페이지 스타일의 머리글과 바닥글이 각 페이지에 나타나며, 페이지 번호와 전체 페이지 수는 PDF에 맞게 다시 계산됩니다. 각주는 문서 끝에 모입니다.',
      },
      {
        q: '.ods 스프레드시트나 .odp 프레젠테이션은 어떤가요?',
        a: '비어 있지 않은 각 시트는 새 페이지에서 시작하며 폭이 넓으면 가로 방향이 됩니다. 수식은 마지막 결과로 대체됩니다. 프레젠테이션은 슬라이드마다 한 페이지씩이며 텍스트와 이미지가 들어가고, 포함된 차트와 표는 유지되지 않습니다.',
      },
    ],
    ru: [
      {
        q: 'Нужно ли устанавливать LibreOffice, чтобы преобразовать ODT в PDF?',
        a: 'Нет. VellumPDF сам читает файл OpenDocument и собирает PDF в браузере: никакая программа не устанавливается, а документ никуда не отправляется.',
      },
      {
        q: 'Переносятся ли верхние и нижние колонтитулы и номера страниц?',
        a: 'Да. Верхний и нижний колонтитулы стиля страницы воспроизводятся на каждой странице, а номер страницы и общее число страниц пересчитываются для PDF. Сноски собираются в конце документа.',
      },
      {
        q: 'А таблица .ods или презентация .odp?',
        a: 'Каждый непустой лист таблицы начинается с новой страницы, альбомной, если он широкий; формулы заменяются их последним результатом. Презентация даёт страницу на слайд с его текстами и изображениями; встроенные диаграммы и таблицы не переносятся.',
      },
    ],
    zh: [
      {
        q: '把 ODT 转换为 PDF，需要安装 LibreOffice 吗？',
        a: '不需要。VellumPDF 自己读取 OpenDocument 文件，并在浏览器中生成 PDF：无需安装任何软件，文档也不会被发送到任何地方。',
      },
      {
        q: '页眉、页脚和页码会保留吗？',
        a: '会的。页面样式中的页眉和页脚，会在每一页上重现，其中的页码和总页数，会针对 PDF 重新计算。脚注会集中放在文档末尾。',
      },
      {
        q: '那 .ods 工作簿或 .odp 演示文稿呢？',
        a: '工作簿中每个非空的工作表，都从新的一页开始，如果表格较宽，则采用横向；公式会被替换为其最近一次的结果。演示文稿每张幻灯片对应一页，带有其文字和图片；嵌入的图表和表格不会保留。',
      },
    ],
    pl: [
      {
        q: 'Czy trzeba instalować LibreOffice, aby przekonwertować ODT na PDF?',
        a: 'Nie. VellumPDF sam odczytuje plik OpenDocument i składa plik PDF w przeglądarce: żaden program nie jest instalowany, a dokument nigdzie nie jest wysyłany.',
      },
      {
        q: 'Czy nagłówki, stopki i numery stron są zachowywane?',
        a: 'Tak. Nagłówek i stopka stylu strony pojawiają się na każdej stronie, z numerem strony i sumą przeliczoną dla pliku PDF. Przypisy dolne są zbierane na końcu dokumentu.',
      },
      {
        q: 'A arkusz .ods albo prezentacja .odp?',
        a: 'Każdy niepusty arkusz zaczyna się na nowej stronie, poziomej, jeśli jest szeroki; formuły są zastępowane ostatnim wynikiem. Prezentacja daje jedną stronę na slajd, z tekstami i obrazami; wbudowane wykresy i tabele nie są zachowywane.',
      },
    ],
    tr: [
      {
        q: 'ODT’yi PDF’e dönüştürmek için LibreOffice kurmak gerekir mi?',
        a: 'Hayır. VellumPDF, OpenDocument dosyasını kendisi okur ve PDF’i tarayıcıda oluşturur: hiçbir yazılım kurulmaz ve belge hiçbir yere gönderilmez.',
      },
      {
        q: 'Üst bilgiler, alt bilgiler ve sayfa numaraları korunuyor mu?',
        a: 'Evet. Sayfa stilinin üst ve alt bilgisi her sayfada görünür, PDF için yeniden hesaplanan sayfa numarası ve toplam sayfa sayısıyla birlikte. Dipnotlar belgenin sonunda toplanır.',
      },
      {
        q: 'Peki bir .ods elektronik tablosu veya bir .odp sunumu?',
        a: 'Boş olmayan her sayfa yeni bir sayfada başlar, genişse yatay olarak; formüller son sonuçlarıyla değiştirilir. Bir sunum, metni ve görselleriyle slayt başına bir sayfa verir; gömülü grafikler ve tablolar korunmaz.',
      },
    ],
    id: [
      {
        q: 'Perlukah memasang LibreOffice untuk mengonversi ODT ke PDF?',
        a: 'Tidak. VellumPDF sendiri yang membaca berkas OpenDocument dan menyusun PDF di peramban: tidak ada perangkat lunak yang dipasang dan dokumen tidak dikirim ke mana pun.',
      },
      {
        q: 'Apakah header, footer, dan nomor halaman dipertahankan?',
        a: 'Ya. Header dan footer dari gaya halaman direproduksi di setiap halaman, dengan nomor halaman dan jumlah total halaman dihitung ulang untuk PDF. Catatan kaki dikumpulkan di akhir dokumen.',
      },
      {
        q: 'Bagaimana dengan berkas .ods atau presentasi .odp?',
        a: 'Setiap lembar yang tidak kosong pada berkas kerja dimulai di halaman baru, dalam lanskap jika lebar; rumus digantikan oleh hasil terakhirnya. Presentasi menghasilkan satu halaman per slide, dengan teks dan gambarnya; grafik dan tabel tertanam tidak dipertahankan.',
      },
    ],
    nl: [
      {
        q: 'Moet u LibreOffice installeren om een ODT-bestand naar PDF om te zetten?',
        a: 'Nee. VellumPDF leest het OpenDocument-bestand zelf en stelt de PDF samen in de browser: er wordt geen enkel programma geïnstalleerd en het document wordt nergens naartoe verzonden.',
      },
      {
        q: 'Blijven de koptekst, voettekst en paginanummers behouden?',
        a: 'Ja. De koptekst en voettekst van de paginastijl verschijnen op elke pagina, met het paginanummer en het totaal opnieuw berekend voor de PDF. De voetnoten worden verzameld aan het einde van het document.',
      },
      {
        q: 'En een .ods-rekenblad of een .odp-presentatie?',
        a: 'Elk niet-leeg werkblad begint op een nieuwe pagina, liggend als het breed is; formules worden vervangen door het laatst berekende resultaat. Een presentatie levert één pagina per dia op, met teksten en afbeeldingen; ingesloten grafieken en tabellen blijven niet behouden.',
      },
    ],
    vi: [
      {
        q: 'Có cần cài LibreOffice để chuyển ODT sang PDF không?',
        a: 'Không. VellumPDF tự đọc tệp OpenDocument và dàn trang PDF ngay trong trình duyệt: không có phần mềm nào được cài đặt và tài liệu không được gửi đi đâu cả.',
      },
      {
        q: 'Đầu trang, chân trang và số trang có được giữ lại không?',
        a: 'Có. Đầu trang và chân trang của kiểu trang xuất hiện trên mọi trang, cùng với số trang và tổng số trang được tính lại cho tệp PDF. Các chú thích cuối trang được gom lại ở cuối tài liệu.',
      },
      {
        q: 'Còn với một bảng tính .ods hay một bản trình bày .odp thì sao?',
        a: 'Mỗi trang tính không trống bắt đầu trên một trang mới, theo hướng ngang nếu nó rộng; các công thức được thay bằng kết quả cuối cùng của chúng. Một bản trình bày cho ra một trang cho mỗi slide, cùng với văn bản và hình ảnh của nó; biểu đồ và bảng được nhúng thì không được giữ lại.',
      },
    ],
  },
  'markdown-vers-pdf': {
    fr: [
      {
        q: 'Quelle syntaxe Markdown est comprise ?',
        a: 'Celle de GitHub : titres, gras, italique, texte barré, listes, listes de tâches, tableaux avec alignement, citations, blocs de code, liens et liens automatiques. Un en-tête YAML en tête de fichier est retiré, et son titre devient celui du PDF. Les formules mathématiques et les notes de bas de page ne sont pas interprétées.',
      },
      {
        q: 'Pourquoi mes images n’apparaissent-elles pas ?',
        a: 'Une image citée par un chemin (images/plan.png) n’est reprise que si vous la déposez avec le fichier Markdown : VellumPDF la retrouve par son nom. Une image en ligne n’est jamais téléchargée ; son texte de remplacement s’affiche à sa place.',
      },
      {
        q: 'Les caractères grecs, cyrilliques, arabes, chinois ou les émojis passent-ils ?',
        a: 'Oui pour le grec, le cyrillique et les lettres d’Europe centrale et orientale (polonais, tchèque, roumain, turc, hongrois…) : VellumPDF embarque la police Noto de la même famille, en romain, gras et italique. Oui aussi pour l’arabe, le persan et l’hébreu, écrits de droite à gauche avec les lettres liées, et pour le chinois, le japonais et le coréen, coupés entre les caractères selon les règles de ponctuation. Les polices arabe et hébraïque viennent de VellumPDF ; celle du chinois, du japonais ou du coréen (10 à 18 Mo) est téléchargée une fois depuis GitHub, annoncée avant la conversion, puis gardée dans le navigateur. Le thaï, le hindi et les autres langues en devanagari, l’arménien et le géorgien passent aussi, avec leurs polices Noto servies par VellumPDF. Les émojis sont retirés ; les écritures restantes (bengali, tamoul, birman…) sont remplacées par un point d’interrogation, avec un avertissement.',
      },
    ],
    de: [
      {
        q: 'Welche Markdown-Syntax wird verstanden?',
        a: 'Die von GitHub: Überschriften, fett, kursiv, durchgestrichen, Listen, Aufgabenlisten, Tabellen mit Ausrichtung, Zitate, Codeblöcke, Links und automatische Links. Ein YAML-Kopf am Dateianfang wird entfernt, sein Titel wird zum Titel des PDF. Mathematische Formeln und Fussnoten werden nicht ausgewertet.',
      },
      {
        q: 'Warum erscheinen meine Bilder nicht?',
        a: 'Ein über einen Pfad eingebundenes Bild (images/plan.png) wird nur übernommen, wenn Sie es zusammen mit der Markdown-Datei ablegen: VellumPDF findet es über seinen Namen. Ein Online-Bild wird nie geladen; an seiner Stelle steht sein Alternativtext.',
      },
      {
        q: 'Funktionieren griechische, kyrillische, arabische oder chinesische Zeichen und Emojis?',
        a: 'Ja für Griechisch, Kyrillisch und die Buchstaben Mittel- und Osteuropas (Polnisch, Tschechisch, Rumänisch, Türkisch, Ungarisch …): VellumPDF bettet die Noto-Schrift derselben Familie ein, normal, fett und kursiv. Ja auch für Arabisch, Persisch und Hebräisch, von rechts nach links und mit verbundenen Buchstaben, sowie für Chinesisch, Japanisch und Koreanisch, umbrochen zwischen den Zeichen nach den Satzzeichenregeln. Die arabische und die hebräische Schrift kommen von VellumPDF; die chinesische, japanische oder koreanische Schrift (10 bis 18 MB) wird einmal von GitHub geladen, vor der Umwandlung angekündigt und dann im Browser gespeichert. Thai, Hindi und die anderen Sprachen in Devanagari, Armenisch und Georgisch werden ebenfalls gesetzt, mit ihren von VellumPDF gelieferten Noto-Schriften. Emojis werden entfernt; die übrigen Schriften (Bengalisch, Tamil, Birmanisch …) werden durch ein Fragezeichen ersetzt, mit einem Hinweis.',
      },
    ],
    it: [
      {
        q: 'Quale sintassi Markdown è compresa?',
        a: 'Quella di GitHub: titoli, grassetto, corsivo, barrato, elenchi, elenchi di attività, tabelle con allineamento, citazioni, blocchi di codice, link e link automatici. Un’intestazione YAML all’inizio del file viene rimossa e il suo titolo diventa quello del PDF. Formule matematiche e note a piè di pagina non vengono interpretate.',
      },
      {
        q: 'Perché le mie immagini non compaiono?',
        a: 'Un’immagine indicata da un percorso (images/plan.png) viene ripresa solo se la deposita con il file Markdown: VellumPDF la ritrova dal nome. Un’immagine online non viene mai scaricata; al suo posto compare il testo alternativo.',
      },
      {
        q: 'I caratteri greci, cirillici, arabi, cinesi o gli emoji passano?',
        a: 'Sì per il greco, il cirillico e le lettere dell’Europa centrale e orientale (polacco, ceco, rumeno, turco, ungherese…): VellumPDF incorpora il carattere Noto della stessa famiglia, in tondo, grassetto e corsivo. Sì anche per l’arabo, il persiano e l’ebraico, scritti da destra a sinistra con le lettere legate, e per il cinese, il giapponese e il coreano, a capo tra un carattere e l’altro secondo le regole di punteggiatura. I caratteri arabo ed ebraico arrivano da VellumPDF; quello cinese, giapponese o coreano (da 10 a 18 MB) viene scaricato una volta da GitHub, annunciato prima della conversione, poi conservato nel browser. Passano anche il thai, l’hindi e le altre lingue in devanagari, l’armeno e il georgiano, con i loro caratteri Noto forniti da VellumPDF. Gli emoji vengono rimossi; le scritture restanti (bengalese, tamil, birmano…) sono sostituite da un punto interrogativo, con un avviso.',
      },
    ],
    en: [
      {
        q: 'Which Markdown syntax is understood?',
        a: 'GitHub’s: headings, bold, italics, strikethrough, lists, task lists, tables with alignment, quotes, code blocks, links and autolinks. A YAML header at the top of the file is removed, and its title becomes the PDF’s title. Maths formulas and footnotes are not interpreted.',
      },
      {
        q: 'Why don’t my images show up?',
        a: 'An image referenced by a path (images/plan.png) is only included if you drop it with the Markdown file: VellumPDF finds it by name. An online image is never downloaded; its alt text is shown in its place.',
      },
      {
        q: 'Do Greek, Cyrillic, Arabic or Chinese characters and emoji work?',
        a: 'Yes for Greek, Cyrillic and the letters of Central and Eastern Europe (Polish, Czech, Romanian, Turkish, Hungarian…): VellumPDF embeds the Noto font of the same family, in regular, bold and italic. Yes too for Arabic, Persian and Hebrew, written right to left with joined letters, and for Chinese, Japanese and Korean, wrapped between characters following the punctuation rules. The Arabic and Hebrew fonts come from VellumPDF; the Chinese, Japanese or Korean font (10 to 18 MB) is downloaded once from GitHub, announced before the conversion, then kept in your browser. Thai, Hindi and the other Devanagari languages, Armenian and Georgian work too, with their Noto fonts served by VellumPDF. Emoji are removed; the remaining scripts (Bengali, Tamil, Burmese…) are replaced with a question mark, with a notice.',
      },
    ],
    es: [
      {
        q: '¿Qué sintaxis Markdown se entiende?',
        a: 'La de GitHub: títulos, negrita, cursiva, tachado, listas, listas de tareas, tablas con alineación, citas, bloques de código, enlaces y enlaces automáticos. Un encabezado YAML al principio del archivo se elimina, y su título pasa a ser el del PDF. Las fórmulas matemáticas y las notas al pie no se interpretan.',
      },
      {
        q: '¿Por qué no aparecen mis imágenes?',
        a: 'Una imagen citada por una ruta (images/plan.png) solo se incluye si la suelta con el archivo Markdown: VellumPDF la encuentra por su nombre. Una imagen en línea nunca se descarga; en su lugar aparece su texto alternativo.',
      },
      {
        q: '¿Funcionan los caracteres griegos, cirílicos, árabes, chinos o los emojis?',
        a: 'Sí para el griego, el cirílico y las letras de Europa central y oriental (polaco, checo, rumano, turco, húngaro…): VellumPDF incorpora la fuente Noto de la misma familia, en redonda, negrita y cursiva. Sí también para el árabe, el persa y el hebreo, escritos de derecha a izquierda con las letras enlazadas, y para el chino, el japonés y el coreano, cortados entre caracteres según las reglas de puntuación. Las fuentes árabe y hebrea vienen de VellumPDF; la china, japonesa o coreana (de 10 a 18 MB) se descarga una vez desde GitHub, se anuncia antes de la conversión y luego se guarda en el navegador. El tailandés, el hindi y las demás lenguas en devanagari, el armenio y el georgiano también pasan, con sus fuentes Noto servidas por VellumPDF. Los emojis se eliminan; las escrituras restantes (bengalí, tamil, birmano…) se sustituyen por un signo de interrogación, con un aviso.',
      },
    ],
    pt: [
      {
        q: 'Qual sintaxe Markdown é entendida?',
        a: 'A do GitHub: títulos, negrito, itálico, tachado, listas, listas de tarefas, tabelas com alinhamento, citações, blocos de código, links e links automáticos. Um cabeçalho YAML no início do arquivo é removido, e o título dele vira o do PDF. Fórmulas matemáticas e notas de rodapé não são interpretadas.',
      },
      {
        q: 'Por que as minhas imagens não aparecem?',
        a: 'Uma imagem citada por um caminho (images/plan.png) só é incluída se você a soltar com o arquivo Markdown: o VellumPDF a encontra pelo nome. Uma imagem on-line nunca é baixada; o texto alternativo aparece no lugar dela.',
      },
      {
        q: 'Caracteres gregos, cirílicos, árabes, chineses ou emojis funcionam?',
        a: 'Sim para o grego, o cirílico e as letras da Europa central e oriental (polonês, tcheco, romeno, turco, húngaro…): o VellumPDF incorpora a fonte Noto da mesma família, em regular, negrito e itálico. Sim também para o árabe, o persa e o hebraico, escritos da direita para a esquerda com as letras ligadas, e para o chinês, o japonês e o coreano, quebrados entre os caracteres segundo as regras de pontuação. As fontes árabe e hebraica vêm do VellumPDF; a chinesa, japonesa ou coreana (de 10 a 18 MB) é baixada uma vez do GitHub, anunciada antes da conversão e depois guardada no navegador. O tailandês, o híndi e as outras línguas em devanágari, o armênio e o georgiano também passam, com as suas fontes Noto servidas pelo VellumPDF. Os emojis são removidos; as escritas restantes (bengali, tâmil, birmanês…) são substituídas por um ponto de interrogação, com um aviso.',
      },
    ],
    hi: [
      {
        q: 'कौन-सा Markdown सिंटैक्स समझा जाता है?',
        a: 'GitHub का: शीर्षक, बोल्ड, इटैलिक, कटा हुआ टेक्स्ट, सूचियाँ, टास्क सूचियाँ, संरेखण वाली तालिकाएँ, उद्धरण, कोड ब्लॉक, लिंक और स्वचालित लिंक। फ़ाइल के शुरू में YAML हेडर हटा दिया जाता है, और उसका शीर्षक PDF का शीर्षक बन जाता है। गणितीय सूत्र और फ़ुटनोट नहीं समझे जाते।',
      },
      {
        q: 'मेरी इमेज क्यों नहीं दिख रहीं?',
        a: 'किसी पथ (images/plan.png) से उद्धृत इमेज तभी ली जाती है जब आप उसे Markdown फ़ाइल के साथ डालें: VellumPDF उसे उसके नाम से खोज लेता है। ऑनलाइन इमेज कभी डाउनलोड नहीं होती; उसकी जगह उसका वैकल्पिक टेक्स्ट दिखता है।',
      },
      {
        q: 'क्या ग्रीक, सिरिलिक, अरबी, चीनी अक्षर या इमोजी चलते हैं?',
        a: 'ग्रीक, सिरिलिक और मध्य व पूर्वी यूरोप के अक्षरों (पोलिश, चेक, रोमानियाई, तुर्की, हंगेरियन…) के लिए हाँ: VellumPDF उसी परिवार का Noto फ़ॉन्ट रोमन, बोल्ड और इटैलिक में जोड़ता है। अरबी, फ़ारसी और हिब्रू के लिए भी हाँ, जो जुड़े अक्षरों के साथ दाएँ से बाएँ लिखे जाते हैं, और चीनी, जापानी और कोरियाई के लिए भी, विराम-चिह्न के नियमों के अनुसार अक्षरों के बीच काटे जाते हुए। अरबी और हिब्रू फ़ॉन्ट VellumPDF से आते हैं; चीनी, जापानी या कोरियाई का फ़ॉन्ट (10 से 18 MB) GitHub से एक बार डाउनलोड होता है, रूपांतरण से पहले बताया जाता है, फिर ब्राउज़र में रखा जाता है। थाई, हिन्दी और देवनागरी में लिखी बाकी भाषाएँ, आर्मेनियाई और जॉर्जियाई भी चलती हैं, उनके Noto फ़ॉन्ट के साथ जो VellumPDF परोसता है। इमोजी हटा दिए जाते हैं; बाकी लिपियाँ (बंगाली, तमिल, बर्मी…) चेतावनी के साथ प्रश्नचिह्न से बदल दी जाती हैं।',
      },
    ],
    ar: [
      {
        q: 'ما صياغة Markdown المفهومة؟',
        a: 'صياغة GitHub: العناوين، والخط الغامق، والمائل، والنص المشطوب، والقوائم، وقوائم المهام، والجداول بالمحاذاة، والاقتباسات، وكتل الشيفرة، والروابط والروابط التلقائية. ويُزال ترويسة YAML في رأس الملف، ويصبح عنوانها عنوان ملف PDF. ولا تُفسَّر الصيغ الرياضية ولا حواشي أسفل الصفحة.',
      },
      {
        q: 'لماذا لا تظهر صوري؟',
        a: 'لا تُنقل الصورة المشار إليها بمسار (images/plan.png) إلا إذا أفلتّها مع ملف Markdown: فيعثر عليها VellumPDF باسمها. أما الصورة الموجودة على الإنترنت فلا تُنزَّل أبدًا؛ ويظهر نصها البديل في مكانها.',
      },
      {
        q: 'هل تمر الأحرف اليونانية والسيريلية والعربية والصينية والرموز التعبيرية؟',
        a: 'نعم بالنسبة إلى اليونانية والسيريلية وحروف أوروبا الوسطى والشرقية (البولندية والتشيكية والرومانية والتركية والمجرية…): يضمّن VellumPDF خط Noto من العائلة نفسها، بالنمط العادي والغامق والمائل. ونعم أيضًا للعربية والفارسية والعبرية، المكتوبة من اليمين إلى اليسار بحروف متصلة، وللصينية واليابانية والكورية، المقطَّعة بين الأحرف وفق قواعد الترقيم. وخطا العربية والعبرية يأتيان من VellumPDF؛ أما خط الصينية أو اليابانية أو الكورية (10 إلى 18 م.ب) فيُنزَّل مرة واحدة من GitHub، ويُعلَن عنه قبل التحويل، ثم يُحفظ في المتصفح. وتمر أيضًا التايلاندية والهندية وسائر لغات الديفاناغري والأرمنية والجورجية، بخطوط Noto التي يقدّمها VellumPDF. وتُزال الرموز التعبيرية؛ وتُستبدل الكتابات المتبقية (البنغالية والتاميلية والبورمية…) بعلامة استفهام، مع تنبيه.',
      },
    ],
    th: [
      {
        q: 'รองรับไวยากรณ์ Markdown แบบใด',
        a: 'แบบของ GitHub ได้แก่ หัวเรื่อง ตัวหนา ตัวเอียง ข้อความขีดฆ่า รายการ รายการงาน ตารางที่จัดแนว การอ้างอิง บล็อกโค้ด ลิงก์ และลิงก์อัตโนมัติ ส่วนหัว YAML ที่ต้นไฟล์จะถูกนำออก และชื่อเรื่องของส่วนหัวกลายเป็นชื่อเรื่องของ PDF สูตรคณิตศาสตร์และเชิงอรรถไม่ถูกตีความ',
      },
      {
        q: 'ทำไมรูปภาพของฉันไม่ปรากฏ',
        a: 'รูปภาพที่อ้างด้วยเส้นทางไฟล์ (images/plan.png) จะถูกนำมาก็ต่อเมื่อคุณวางพร้อมกับไฟล์ Markdown VellumPDF จะหาจากชื่อไฟล์ รูปภาพออนไลน์ไม่เคยถูกดาวน์โหลด ข้อความแทนของรูปจะแสดงในตำแหน่งนั้น',
      },
      {
        q: 'ตัวอักษรกรีก ซีริลลิก อาหรับ จีน หรืออีโมจิใช้ได้หรือไม่',
        a: 'ได้สำหรับกรีก ซีริลลิก และอักษรของยุโรปกลางและตะวันออก (โปแลนด์ เช็ก โรมาเนีย ตุรกี ฮังการี และอื่น ๆ) VellumPDF ฝังแบบอักษร Noto ในตระกูลเดียวกัน ทั้งตัวตรง ตัวหนา และตัวเอียง ได้เช่นกันสำหรับอาหรับ เปอร์เซีย และฮีบรู ที่เขียนจากขวาไปซ้ายพร้อมตัวอักษรที่เชื่อมต่อกัน และสำหรับจีน ญี่ปุ่น และเกาหลี ซึ่งตัดบรรทัดระหว่างอักขระตามกฎเครื่องหมายวรรคตอน แบบอักษรอาหรับและฮีบรูมาจาก VellumPDF ส่วนแบบอักษรจีน ญี่ปุ่น หรือเกาหลี (10 ถึง 18 MB) ดาวน์โหลดหนึ่งครั้งจาก GitHub แจ้งก่อนการแปลง แล้วเก็บไว้ในเบราว์เซอร์ ภาษาไทย ฮินดี และภาษาอื่นที่ใช้เทวนาครี อาร์เมเนีย และจอร์เจียก็ใช้ได้ด้วยแบบอักษร Noto ที่ VellumPDF ให้บริการ อีโมจิถูกนำออก ระบบการเขียนที่เหลือ (เบงกอล ทมิฬ พม่า และอื่น ๆ) ถูกแทนที่ด้วยเครื่องหมายคำถาม พร้อมคำเตือน',
      },
    ],
    ja: [
      {
        q: 'どのMarkdownの構文が解釈されますか？',
        a: 'GitHubのものです。見出し、太字、斜体、取り消し線、リスト、タスクリスト、配置指定付きの表、引用、コードブロック、リンク、自動リンクです。ファイルの先頭にあるYAMLヘッダーは取り除かれ、そのタイトルがPDFのタイトルになります。数式と脚注は、解釈されません。',
      },
      {
        q: '画像が表示されないのは、なぜですか？',
        a: 'パス（images/plan.png）で参照された画像は、Markdownファイルと一緒にドロップした場合にだけ含まれます。VellumPDFが、名前で見つけます。オンライン上の画像は、決してダウンロードされません。その代わりに、代替テキストが表示されます。',
      },
      {
        q: 'ギリシャ文字、キリル文字、アラビア文字、中国語、絵文字は使えますか？',
        a: 'ギリシャ文字、キリル文字、中央・東ヨーロッパの文字（ポーランド語、チェコ語、ルーマニア語、トルコ語、ハンガリー語など）は使えます。VellumPDFが、同じ系統のNotoフォントを、標準、太字、斜体で埋め込みます。アラビア語、ペルシア語、ヘブライ語も使えます。右から左へ、つなげ字で書かれます。中国語、日本語、韓国語も使え、約物の規則に従って、文字の間で改行されます。アラビア語とヘブライ語のフォントは、VellumPDFから届きます。中国語、日本語、韓国語のフォント（10〜18 MB）は、GitHubから1回だけダウンロードされ、変換の前に告知され、そのあとブラウザーに保存されます。タイ語、ヒンディー語などのデーヴァナーガリー、アルメニア語、ジョージア語も、VellumPDFが提供するNotoフォントで通ります。絵文字は取り除かれます。残りの文字体系（ベンガル語、タミル語、ビルマ語など）は、警告とともに、疑問符に置き換えられます。',
      },
    ],
    uk: [
      {
        q: 'Який синтаксис Markdown розуміється?',
        a: 'Синтаксис GitHub: заголовки, напівжирний, курсив, закреслений текст, списки, списки завдань, таблиці з вирівнюванням, цитати, блоки коду, посилання та автоматичні посилання. Заголовок YAML на початку файлу прибирається, а його заголовок стає заголовком PDF. Математичні формули та виноски не інтерпретуються.',
      },
      {
        q: 'Чому мої зображення не зʼявляються?',
        a: 'Зображення, указане за шляхом (images/plan.png), переноситься лише якщо Ви перетягнете його разом із файлом Markdown: VellumPDF знаходить його за назвою. Онлайн-зображення ніколи не завантажується; замість нього зʼявляється його альтернативний текст.',
      },
      {
        q: 'Чи проходять грецькі, кириличні, арабські, китайські символи чи емодзі?',
        a: 'Так для грецької, кирилиці та літер Центральної й Східної Європи (польська, чеська, румунська, турецька, угорська…): VellumPDF вбудовує шрифт Noto того самого сімейства, прямий, напівжирний і курсив. Так і для арабської, перської та івриту, що пишуться справа наліво із зʼєднаними літерами, і для китайської, японської та корейської, із розривами між символами за правилами пунктуації. Шрифти арабської та івриту надходять із VellumPDF; шрифт китайської, японської чи корейської (10–18 МБ) завантажується один раз із GitHub, про що повідомляється перед конвертацією, а потім зберігається в браузері. Тайська, гінді та інші мови на деванагарі, вірменська й грузинська також проходять, зі шрифтами Noto, які обслуговує VellumPDF. Емодзі прибираються; решта писемностей (бенгальська, тамільська, бірманська…) замінюються знаком питання, із попередженням.',
      },
    ],
    ko: [
      {
        q: '어떤 Markdown 문법을 이해하나요?',
        a: 'GitHub 문법입니다: 제목, 굵게, 기울임, 취소선, 목록, 할 일 목록, 정렬이 있는 표, 인용문, 코드 블록, 링크, 자동 링크입니다. 파일 앞부분의 YAML 머리말은 제거되며 그 제목이 PDF의 제목이 됩니다. 수학 수식과 각주는 해석되지 않습니다.',
      },
      {
        q: '이미지가 나타나지 않는 이유는 무엇인가요?',
        a: '경로로 지정된 이미지(images/plan.png)는 Markdown 파일과 함께 놓았을 때만 포함됩니다. VellumPDF가 이름으로 찾습니다. 온라인 이미지는 절대 내려받지 않으며, 그 자리에 대체 텍스트가 표시됩니다.',
      },
      {
        q: '그리스 문자, 키릴 문자, 아랍 문자, 한자, 이모지도 지원되나요?',
        a: '그리스어, 키릴 문자, 중부 및 동유럽 문자(폴란드어, 체코어, 루마니아어, 튀르키예어, 헝가리어 등)는 지원됩니다. VellumPDF가 같은 계열인 Noto 글꼴을 보통, 굵게, 기울임으로 포함합니다. 아랍어, 페르시아어, 히브리어도 글자를 이어 오른쪽에서 왼쪽으로 쓰며 지원되고, 중국어, 일본어, 한국어도 문장 부호 규칙에 따라 글자 사이에서 줄바꿈되며 지원됩니다. 아랍어와 히브리어 글꼴은 VellumPDF에서 제공하며, 중국어, 일본어, 한국어 글꼴(10~18 MB)은 변환 전에 안내한 뒤 GitHub에서 한 번 내려받아 브라우저에 보관합니다. 태국어, 힌디어와 기타 데바나가리 문자 언어, 아르메니아어, 조지아어도 VellumPDF가 제공하는 Noto 글꼴로 지원됩니다. 이모지는 제거되며, 나머지 문자 체계(벵골어, 타밀어, 버마어 등)는 경고와 함께 물음표로 대체됩니다.',
      },
    ],
    ru: [
      {
        q: 'Какой синтаксис Markdown понимается?',
        a: 'Синтаксис GitHub: заголовки, полужирное начертание, курсив, зачёркнутый текст, списки, списки задач, таблицы с выравниванием, цитаты, блоки кода, ссылки и автоматические ссылки. Заголовок YAML в начале файла убирается, а его название становится названием PDF. Математические формулы и сноски не интерпретируются.',
      },
      {
        q: 'Почему мои изображения не появляются?',
        a: 'Изображение, указанное путём (images/plan.png), переносится, только если вы загрузите его вместе с файлом Markdown: VellumPDF находит его по имени. Изображение из интернета никогда не загружается; вместо него показывается его альтернативный текст.',
      },
      {
        q: 'Проходят ли греческие, кириллические, арабские, китайские символы или эмодзи?',
        a: 'Да для греческого, кириллицы и букв Центральной и Восточной Европы (польский, чешский, румынский, турецкий, венгерский…): VellumPDF встраивает шрифт Noto того же семейства — прямой, полужирный и курсив. Да также для арабского, персидского и иврита, пишущихся справа налево со связными буквами, а также для китайского, японского и корейского, разрываемых между символами по правилам пунктуации. Арабский и ивритский шрифты берутся у VellumPDF; шрифт для китайского, японского или корейского (10–18 МБ) загружается один раз с GitHub, о чём сообщается до преобразования, а затем хранится в браузере. Тайский, хинди и другие языки на деванагари, армянский и грузинский тоже проходят, с их шрифтами Noto, которые отдаёт VellumPDF. Эмодзи убираются; остальные письменности (бенгальская, тамильская, бирманская…) заменяются вопросительным знаком, с предупреждением.',
      },
    ],
    zh: [
      {
        q: '支持哪些 Markdown 语法？',
        a: 'GitHub 的语法：标题、粗体、斜体、删除线、列表、任务列表、带对齐的表格、引用、代码块、链接和自动链接。文件开头的 YAML 头部会被移除，其中的标题会成为 PDF 的标题。数学公式和脚注不会被解析。',
      },
      {
        q: '为什么我的图片没有显示？',
        a: '通过路径引用的图片（images/plan.png），只有在您把它与 Markdown 文件一起放入时才会被采用：VellumPDF 会根据名称找到它。在线图片绝不会被下载；它们的替代文字会显示在原处。',
      },
      {
        q: '希腊文、西里尔文、阿拉伯文、中文字符或表情符号，能通过吗？',
        a: '希腊文、西里尔文，以及中欧和东欧的字母（波兰语、捷克语、罗马尼亚语、土耳其语、匈牙利语……），可以：VellumPDF 会嵌入同一字体族的 Noto 字体，包括常规、粗体和斜体。阿拉伯文、波斯文和希伯来文也可以，从右向左书写，字母连写；中文、日文和韩文也可以，按标点规则在字符之间断行。阿拉伯文和希伯来文的字体来自 VellumPDF；中文、日文或韩文的字体（10 至 18 MB），会从 GitHub 下载一次，在转换之前给出提示，然后保存在浏览器中。泰文、印地文及其他天城文语言、亚美尼亚文和格鲁吉亚文也可以，它们的 Noto 字体由 VellumPDF 提供。表情符号会被移除；其余的文字（孟加拉文、泰米尔文、缅甸文……）会被替换为问号，并给出警告。',
      },
    ],
    pl: [
      {
        q: 'Jaka składnia Markdown jest rozumiana?',
        a: 'Ta z GitHub: nagłówki, pogrubienie, kursywa, przekreślenie, listy, listy zadań, tabele z wyrównaniem, cytaty, bloki kodu, linki i automatyczne linki. Nagłówek YAML na początku pliku jest usuwany, a jego tytuł staje się tytułem pliku PDF. Wzory matematyczne i przypisy dolne nie są interpretowane.',
      },
      {
        q: 'Dlaczego moje obrazy się nie pojawiają?',
        a: 'Obraz przywołany przez ścieżkę (images/plan.png) jest dołączany tylko wtedy, gdy umieścisz go razem z plikiem Markdown: VellumPDF znajduje go po nazwie. Obraz online nigdy nie jest pobierany; w jego miejscu pojawia się tekst alternatywny.',
      },
      {
        q: 'Czy działają znaki greckie, cyrylica, arabskie, chińskie albo emoji?',
        a: 'Tak dla greckiego, cyrylicy i liter Europy Środkowej i Wschodniej (polski, czeski, rumuński, turecki, węgierski…): VellumPDF osadza czcionkę Noto tej samej rodziny, w wersji regularnej, pogrubionej i kursywnej. Tak też dla arabskiego, perskiego i hebrajskiego, pisanych od prawej do lewej z łączonymi literami, oraz dla chińskiego, japońskiego i koreańskiego, łamanych między znakami według zasad interpunkcji. Czcionki arabska i hebrajska pochodzą z VellumPDF; chińska, japońska lub koreańska (od 10 do 18 MB) jest pobierana raz z GitHub, zapowiadana przed konwersją, a następnie zapisywana w przeglądarce. Tajski, hindi i inne języki w dewanagari, ormiański i gruziński również działają, z ich czcionkami Noto dostarczanymi przez VellumPDF. Emoji są usuwane; pozostałe pisma (bengalski, tamilski, birmański…) są zastępowane znakiem zapytania, z ostrzeżeniem.',
      },
    ],
    tr: [
      {
        q: 'Hangi Markdown söz dizimi anlaşılır?',
        a: 'GitHub’ınki: başlıklar, kalın, italik, üstü çizili metin, listeler, yapılacaklar listeleri, hizalamalı tablolar, alıntılar, kod blokları, bağlantılar ve otomatik bağlantılar. Dosyanın başındaki bir YAML üst bilgisi kaldırılır ve başlığı PDF’in başlığı olur. Matematik formülleri ve dipnotlar yorumlanmaz.',
      },
      {
        q: 'Görsellerim neden görünmüyor?',
        a: 'Bir yolla belirtilen bir görsel (images/plan.png) yalnızca onu Markdown dosyasıyla birlikte bırakırsanız dahil edilir: VellumPDF onu adından bulur. Çevrimiçi bir görsel asla indirilmez; yerine alternatif metni gösterilir.',
      },
      {
        q: 'Yunanca, Kiril, Arapça, Çince karakterler veya emojiler çalışıyor mu?',
        a: 'Yunanca, Kiril ve Orta ve Doğu Avrupa harfleri (Lehçe, Çekçe, Rumence, Türkçe, Macarca…) için evet: VellumPDF aynı ailenin Noto yazı tipini normal, kalın ve italik olarak gömer. Sağdan sola, bağlı harflerle yazılan Arapça, Farsça ve İbranice için de evet, ve noktalama kurallarına göre karakterler arasında bölünen Çince, Japonca ve Korece için de evet. Arapça ve İbranice yazı tipleri VellumPDF’den gelir; Çince, Japonca veya Korece yazı tipi (10 ila 18 MB) GitHub’dan bir kez indirilir, dönüştürmeden önce duyurulur, ardından tarayıcıda saklanır. Tayca, Hintçe ve diğer Devanagari dilleri, Ermenice ve Gürcüce de VellumPDF tarafından sunulan Noto yazı tipleriyle çalışır. Emojiler kaldırılır; kalan yazı sistemleri (Bengalce, Tamilce, Birmanca…) bir uyarıyla birlikte bir soru işaretiyle değiştirilir.',
      },
    ],
    id: [
      {
        q: 'Sintaks Markdown apa yang dipahami?',
        a: 'Sintaks GitHub: judul, tebal, miring, teks dicoret, daftar, daftar tugas, tabel dengan perataan, kutipan, blok kode, tautan, dan tautan otomatis. Header YAML di awal berkas dihapus, dan judulnya menjadi judul PDF. Rumus matematika dan catatan kaki tidak diinterpretasikan.',
      },
      {
        q: 'Mengapa gambar saya tidak muncul?',
        a: 'Gambar yang dirujuk lewat jalur (images/plan.png) hanya dipertahankan jika Anda mengunggahnya bersama berkas Markdown: VellumPDF menemukannya lewat namanya. Gambar daring tidak pernah diunduh; teks penggantinya ditampilkan sebagai gantinya.',
      },
      {
        q: 'Apakah karakter Yunani, Sirilik, Arab, Tionghoa, atau emoji dapat ditampilkan?',
        a: 'Ya untuk Yunani, Sirilik, dan huruf Eropa Tengah serta Timur (Polandia, Ceko, Rumania, Turki, Hongaria…): VellumPDF menyematkan font Noto dari keluarga yang sama, dalam bentuk romawi, tebal, dan miring. Ya juga untuk Arab, Persia, dan Ibrani, ditulis dari kanan ke kiri dengan huruf tersambung, serta untuk Tionghoa, Jepang, dan Korea, dipotong antar karakter sesuai aturan tanda baca. Font Arab dan Ibrani berasal dari VellumPDF; font Tionghoa, Jepang, atau Korea (10 hingga 18 MB) diunduh sekali dari GitHub, diumumkan sebelum konversi, lalu disimpan di peramban. Thai, Hindi dan bahasa lain beraksara Devanagari, Armenia, dan Georgia juga dapat ditampilkan, dengan font Noto yang disediakan VellumPDF. Emoji dihapus; aksara lainnya (Bengali, Tamil, Burma…) digantikan tanda tanya, disertai peringatan.',
      },
    ],
    nl: [
      {
        q: 'Welke Markdown-syntaxis wordt begrepen?',
        a: 'Die van GitHub: titels, vet, cursief, doorgehaald, lijsten, taaklijsten, tabellen met uitlijning, citaten, codeblokken, links en automatische links. Een YAML-koptekst bovenaan het bestand wordt verwijderd, en de titel ervan wordt die van de PDF. Wiskundige formules en voetnoten worden niet geïnterpreteerd.',
      },
      {
        q: 'Waarom verschijnen mijn afbeeldingen niet?',
        a: 'Een afbeelding die met een pad wordt aangehaald (images/plan.png) wordt alleen opgenomen als u haar samen met het Markdown-bestand plaatst: VellumPDF vindt haar via de bestandsnaam. Een online afbeelding wordt nooit gedownload; de alternatieve tekst verschijnt in haar plaats.',
      },
      {
        q: 'Werken Griekse, cyrillische, Arabische, Chinese tekens of emoji’s?',
        a: 'Ja voor het Grieks, het Cyrillisch en de letters van Midden- en Oost-Europa (Pools, Tsjechisch, Roemeens, Turks, Hongaars…): VellumPDF sluit het Noto-lettertype van dezelfde familie in, in regular, vet en cursief. Ja ook voor het Arabisch, het Perzisch en het Hebreeuws, van rechts naar links geschreven met verbonden letters, en voor het Chinees, Japans en Koreaans, afgebroken tussen de tekens volgens de interpunctieregels. De Arabische en Hebreeuwse lettertypen komen van VellumPDF; het Chinese, Japanse of Koreaanse lettertype (10 tot 18 MB) wordt eenmalig van GitHub gedownload, aangekondigd vóór de conversie, en daarna in de browser bewaard. Het Thais, Hindi en de andere talen in devanagari, het Armeens en het Georgisch werken ook, met hun Noto-lettertypen geleverd door VellumPDF. Emoji’s worden verwijderd; de overige schriften (Bengaals, Tamil, Birmees…) worden vervangen door een vraagteken, met een waarschuwing.',
      },
    ],
    vi: [
      {
        q: 'Cú pháp Markdown nào được hỗ trợ?',
        a: 'Cú pháp theo chuẩn GitHub: tiêu đề, chữ đậm, chữ nghiêng, gạch ngang, danh sách, danh sách công việc, bảng có căn chỉnh, trích dẫn, khối mã, liên kết và liên kết tự động. Phần tiêu đề YAML ở đầu tệp bị loại bỏ, và tiêu đề trong đó trở thành tiêu đề của PDF. Công thức toán học và chú thích cuối trang không được diễn giải.',
      },
      {
        q: 'Vì sao hình ảnh của tôi không hiển thị?',
        a: 'Một hình ảnh được tham chiếu qua đường dẫn (images/plan.png) chỉ được đưa vào nếu bạn thả nó cùng với tệp Markdown: VellumPDF tìm nó theo tên. Một hình ảnh trực tuyến không bao giờ được tải xuống; văn bản thay thế của nó sẽ hiển thị ở vị trí đó.',
      },
      {
        q: 'Các ký tự tiếng Hy Lạp, Kirin, Ả Rập, Trung Quốc hay emoji có hiển thị được không?',
        a: 'Có, với tiếng Hy Lạp, chữ Kirin và các chữ cái của Trung và Đông Âu (Ba Lan, Séc, Romania, Thổ Nhĩ Kỳ, Hungary…): VellumPDF nhúng sẵn phông chữ Noto cùng họ, ở kiểu thường, đậm và nghiêng. Cũng có với tiếng Ả Rập, tiếng Ba Tư và tiếng Do Thái, viết từ phải sang trái với các chữ cái nối liền, và với tiếng Trung, tiếng Nhật và tiếng Hàn, xuống dòng giữa các ký tự theo đúng quy tắc dấu câu. Phông chữ Ả Rập và Do Thái đến từ VellumPDF; phông chữ Trung, Nhật hoặc Hàn (10 đến 18 MB) được tải xuống một lần từ GitHub, được thông báo trước khi chuyển đổi, rồi được giữ lại trong trình duyệt. Tiếng Thái, tiếng Hindi và các ngôn ngữ khác dùng chữ Devanagari, tiếng Armenia và tiếng Gruzia cũng hiển thị được, với các phông chữ Noto do VellumPDF cung cấp. Emoji bị loại bỏ; các hệ chữ viết còn lại (Bengal, Tamil, Miến Điện…) được thay bằng dấu chấm hỏi, kèm cảnh báo.',
      },
    ],
  },
  'epub-vers-pdf': {
    fr: [
      {
        q: 'Un livre acheté en librairie en ligne peut-il être converti ?',
        a: 'Seulement s’il n’est pas protégé par DRM. Les livres vendus avec une protection (Adobe DRM, Kindle) sont chiffrés : VellumPDF ne les déchiffre pas et le signale. Les livres sans DRM, ceux du domaine public ou ceux que vous avez écrits se convertissent normalement.',
      },
      {
        q: 'Pourquoi A5 par défaut ?',
        a: 'Parce que c’est le format d’un livre de poche : une ligne de texte y garde une longueur confortable à lire. Pour imprimer sur une imprimante de bureau, choisissez A4 ou Letter dans « Format du papier ».',
      },
      {
        q: 'Le livre est-il envoyé sur un serveur ?',
        a: 'Non. Le fichier EPUB est ouvert et mis en pages dans votre navigateur ; rien n’est transmis, pas même le titre du livre.',
      },
    ],
    de: [
      {
        q: 'Lässt sich ein online gekauftes Buch umwandeln?',
        a: 'Nur wenn es nicht DRM-geschützt ist. Mit Schutz verkaufte Bücher (Adobe DRM, Kindle) sind verschlüsselt: VellumPDF entschlüsselt sie nicht und weist darauf hin. Bücher ohne DRM, gemeinfreie Werke oder Ihre eigenen Texte werden normal umgewandelt.',
      },
      {
        q: 'Warum standardmässig A5?',
        a: 'Weil es das Format eines Taschenbuchs ist: Eine Textzeile behält dort eine angenehme Leselänge. Zum Drucken auf einem Bürodrucker wählen Sie A4 oder Letter unter «Papierformat».',
      },
      {
        q: 'Wird das Buch an einen Server gesendet?',
        a: 'Nein. Die EPUB-Datei wird in Ihrem Browser geöffnet und gesetzt; nichts wird übertragen, nicht einmal der Buchtitel.',
      },
    ],
    it: [
      {
        q: 'Un libro acquistato online può essere convertito?',
        a: 'Solo se non è protetto da DRM. I libri venduti con protezione (Adobe DRM, Kindle) sono cifrati: VellumPDF non li decifra e lo segnala. I libri senza DRM, quelli di pubblico dominio o quelli scritti da Lei si convertono normalmente.',
      },
      {
        q: 'Perché A5 di default?',
        a: 'Perché è il formato di un tascabile: una riga di testo mantiene una lunghezza comoda da leggere. Per stampare con una stampante da ufficio, scelga A4 o Letter in «Formato della carta».',
      },
      {
        q: 'Il libro viene inviato a un server?',
        a: 'No. Il file EPUB viene aperto e impaginato nel Suo browser; nulla viene trasmesso, nemmeno il titolo del libro.',
      },
    ],
    en: [
      {
        q: 'Can a book bought from an online store be converted?',
        a: 'Only if it is not DRM-protected. Books sold with protection (Adobe DRM, Kindle) are encrypted: VellumPDF does not decrypt them and says so. DRM-free books, public-domain works and books you wrote yourself convert normally.',
      },
      {
        q: 'Why A5 by default?',
        a: 'Because it is the size of a paperback: a line of text keeps a comfortable reading length. To print on an office printer, choose A4 or Letter under “Paper size”.',
      },
      {
        q: 'Is the book sent to a server?',
        a: 'No. The EPUB file is opened and laid out in your browser; nothing is transmitted, not even the book’s title.',
      },
    ],
    es: [
      {
        q: '¿Se puede convertir un libro comprado en una tienda en línea?',
        a: 'Solo si no está protegido con DRM. Los libros vendidos con protección (Adobe DRM, Kindle) están cifrados: VellumPDF no los descifra y lo indica. Los libros sin DRM, los de dominio público o los que usted escribió se convierten con normalidad.',
      },
      {
        q: '¿Por qué A5 por defecto?',
        a: 'Porque es el formato de un libro de bolsillo: una línea de texto mantiene una longitud cómoda de leer. Para imprimir en una impresora de oficina, elija A4 o Letter en «Tamaño del papel».',
      },
      {
        q: '¿Se envía el libro a un servidor?',
        a: 'No. El archivo EPUB se abre y se maqueta en su navegador; no se transmite nada, ni siquiera el título del libro.',
      },
    ],
    pt: [
      {
        q: 'Um livro comprado em uma loja on-line pode ser convertido?',
        a: 'Só se não estiver protegido por DRM. Os livros vendidos com proteção (Adobe DRM, Kindle) são criptografados: o VellumPDF não os descriptografa e avisa. Livros sem DRM, de domínio público ou escritos por você são convertidos normalmente.',
      },
      {
        q: 'Por que A5 por padrão?',
        a: 'Porque é o formato de um livro de bolso: uma linha de texto mantém um comprimento confortável de ler. Para imprimir em uma impressora de escritório, escolha A4 ou Letter em «Tamanho do papel».',
      },
      {
        q: 'O livro é enviado a um servidor?',
        a: 'Não. O arquivo EPUB é aberto e diagramado no seu navegador; nada é transmitido, nem mesmo o título do livro.',
      },
    ],
    hi: [
      {
        q: 'क्या ऑनलाइन किताबों की दुकान से ख़रीदी किताब बदली जा सकती है?',
        a: 'सिर्फ़ तभी जब वह DRM से सुरक्षित न हो। सुरक्षा के साथ बिकी किताबें (Adobe DRM, Kindle) एन्क्रिप्टेड होती हैं: VellumPDF उन्हें डिक्रिप्ट नहीं करता और यह बता देता है। बिना DRM वाली किताबें, सार्वजनिक क्षेत्र की किताबें या जो आपने खुद लिखी हैं, सामान्य रूप से बदल जाती हैं।',
      },
      {
        q: 'डिफ़ॉल्ट रूप से A5 क्यों?',
        a: 'क्योंकि यह पॉकेट बुक का आकार है: टेक्स्ट की एक पंक्ति पढ़ने के लिए आरामदेह लंबाई में रहती है। ऑफ़िस प्रिंटर पर प्रिंट करने के लिए, “कागज़ का आकार” में A4 या Letter चुनें।',
      },
      {
        q: 'क्या किताब किसी सर्वर पर भेजी जाती है?',
        a: 'नहीं। EPUB फ़ाइल आपके ब्राउज़र में खोली और पृष्ठों में सजाई जाती है; कुछ भी नहीं भेजा जाता, किताब का शीर्षक भी नहीं।',
      },
    ],
    ar: [
      {
        q: 'هل يمكن تحويل كتاب اشتُري من مكتبة عبر الإنترنت؟',
        a: 'فقط إذا لم يكن محميًا بتقنية DRM. فالكتب المباعة بحماية (Adobe DRM وKindle) مشفّرة: ولا يفك VellumPDF تشفيرها ويشير إلى ذلك. أما الكتب الخالية من DRM، أو التابعة للملك العام، أو التي كتبتها أنت، فتُحوَّل بشكل طبيعي.',
      },
      {
        q: 'لماذا A5 افتراضيًا؟',
        a: 'لأنه مقاس كتاب الجيب: يحتفظ فيه سطر النص بطول مريح للقراءة. وللطباعة على طابعة مكتبية، اختر A4 أو Letter في «مقاس الورق».',
      },
      {
        q: 'هل يُرسل الكتاب إلى خادم؟',
        a: 'لا. يُفتح ملف EPUB ويُنسَّق في متصفحك؛ ولا يُرسل شيء، ولا حتى عنوان الكتاب.',
      },
    ],
    th: [
      {
        q: 'หนังสือที่ซื้อจากร้านหนังสือออนไลน์แปลงได้หรือไม่',
        a: 'เฉพาะเมื่อไม่ได้ป้องกันด้วย DRM หนังสือที่ขายพร้อมการป้องกัน (Adobe DRM, Kindle) ถูกเข้ารหัส VellumPDF ไม่ถอดรหัสให้และแจ้งเรื่องนี้ หนังสือที่ไม่มี DRM หนังสือที่เป็นสาธารณสมบัติ หรือหนังสือที่คุณเขียนเอง แปลงได้ตามปกติ',
      },
      {
        q: 'ทำไมค่าเริ่มต้นจึงเป็น A5',
        a: 'เพราะเป็นขนาดของหนังสือพกพา บรรทัดข้อความยาวพอเหมาะที่จะอ่านสบาย หากต้องการพิมพ์บนเครื่องพิมพ์สำนักงาน ให้เลือก A4 หรือ Letter ใน “ขนาดกระดาษ”',
      },
      {
        q: 'หนังสือถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ ไฟล์ EPUB ถูกเปิดและจัดหน้าในเบราว์เซอร์ของคุณ ไม่มีสิ่งใดถูกส่ง แม้แต่ชื่อหนังสือ',
      },
    ],
    ja: [
      {
        q: 'オンラインストアで購入した本を、変換できますか？',
        a: 'DRMで保護されていない場合に限ります。保護付きで販売されている本（Adobe DRM、Kindle）は、暗号化されています。VellumPDFはそれを解除せず、そのことを警告します。DRMのない本、パブリックドメインの本、ご自身で書いた本は、問題なく変換されます。',
      },
      {
        q: '既定がA5なのは、なぜですか？',
        a: '文庫本の形式だからです。1行のテキストが、読みやすい長さに保たれます。事務用のプリンターで印刷するなら、「用紙サイズ」で、A4やLetterを選んでください。',
      },
      {
        q: '本は、サーバーに送られますか？',
        a: 'いいえ。EPUBファイルは、お使いのブラウザー内で開かれ、レイアウトされます。何も送信されません。本のタイトルさえも、です。',
      },
    ],
    uk: [
      {
        q: 'Чи можна конвертувати книгу, куплену в онлайн-книгарні?',
        a: 'Лише якщо вона не захищена DRM. Книги, продані із захистом (Adobe DRM, Kindle), зашифровані: VellumPDF їх не розшифровує й повідомляє про це. Книги без DRM, із суспільного надбання чи ті, що Ви написали самі, конвертуються нормально.',
      },
      {
        q: 'Чому за замовчуванням A5?',
        a: 'Тому що це формат кишенькової книги: рядок тексту в ньому зберігає зручну для читання довжину. Щоб друкувати на офісному принтері, оберіть A4 чи Letter в «Розмір паперу».',
      },
      {
        q: 'Чи книга надсилається на сервер?',
        a: 'Ні. Файл EPUB відкривається й верстається у Вашому браузері; нічого не передається, навіть назва книги.',
      },
    ],
    ko: [
      {
        q: '온라인 서점에서 구입한 책도 변환할 수 있나요?',
        a: 'DRM으로 보호되지 않은 경우에만 가능합니다. 보호가 적용되어 판매되는 책(Adobe DRM, Kindle)은 암호화되어 있으며, VellumPDF는 이를 해제하지 않고 알려 드립니다. DRM이 없는 책, 퍼블릭 도메인 책, 직접 쓴 책은 정상적으로 변환됩니다.',
      },
      {
        q: '왜 기본값이 A5인가요?',
        a: '문고본의 크기이기 때문입니다. 텍스트 한 줄이 읽기 편한 길이를 유지합니다. 사무용 프린터로 인쇄하려면 「용지 크기」에서 A4나 Letter를 선택하세요.',
      },
      {
        q: '책이 서버로 전송되나요?',
        a: '아니요. EPUB 파일은 브라우저에서 열려 조판됩니다. 책의 제목조차 전송되지 않습니다.',
      },
    ],
    ru: [
      {
        q: 'Можно ли преобразовать книгу, купленную в онлайн-магазине?',
        a: 'Только если она не защищена DRM. Книги, продаваемые с защитой (Adobe DRM, Kindle), зашифрованы: VellumPDF их не расшифровывает и сообщает об этом. Книги без DRM, из общественного достояния или те, что вы написали сами, преобразуются как обычно.',
      },
      {
        q: 'Почему по умолчанию A5?',
        a: 'Потому что это формат карманной книги: строка текста в нём остаётся комфортной для чтения длины. Чтобы печатать на офисном принтере, выберите A4 или Letter в «Формат бумаги».',
      },
      {
        q: 'Отправляется ли книга на сервер?',
        a: 'Нет. Файл EPUB открывается и верстается в вашем браузере; ничего не передаётся, даже название книги.',
      },
    ],
    zh: [
      {
        q: '在在线书店购买的书，可以转换吗？',
        a: '只有在没有 DRM 保护的情况下才可以。带有保护销售的书（Adobe DRM、Kindle）是加密的：VellumPDF 不会对其解密，并会指出这一点。没有 DRM 的书、公有领域的书，或者您自己写的书，都可以正常转换。',
      },
      {
        q: '为什么默认是 A5？',
        a: '因为这是口袋书的尺寸：一行文字在这里长度适中，读起来舒服。如果要用办公室的打印机打印，请在“纸张尺寸”中选择 A4 或 Letter。',
      },
      {
        q: '这本书会被发送到服务器吗？',
        a: '不会。EPUB 文件在您的浏览器中被打开并排版；不会传输任何内容，甚至连书名也不会。',
      },
    ],
    pl: [
      {
        q: 'Czy książkę kupioną w sklepie internetowym można przekonwertować?',
        a: 'Tylko jeśli nie jest zabezpieczona DRM. Książki sprzedawane z zabezpieczeniem (Adobe DRM, Kindle) są zaszyfrowane: VellumPDF ich nie odszyfrowuje i ostrzega o tym. Książki bez DRM, z domeny publicznej albo napisane przez Ciebie, są konwertowane normalnie.',
      },
      {
        q: 'Dlaczego domyślnie A5?',
        a: 'Ponieważ to format książki kieszonkowej: linia tekstu zachowuje wygodną do czytania długość. Aby wydrukować na drukarce biurowej, wybierz A4 lub Letter w „Rozmiarze papieru”.',
      },
      {
        q: 'Czy książka jest wysyłana na serwer?',
        a: 'Nie. Plik EPUB jest otwierany i składany w Twojej przeglądarce; nic nie jest przekazywane, nawet tytuł książki.',
      },
    ],
    tr: [
      {
        q: 'Çevrimiçi bir mağazadan satın alınan bir kitap dönüştürülebilir mi?',
        a: 'Yalnızca DRM korumalı değilse. Koruma ile satılan kitaplar (Adobe DRM, Kindle) şifrelidir: VellumPDF onları çözmez ve bunu belirtir. DRM içermeyen kitaplar, kamu malı eserler veya sizin yazdığınız kitaplar normal şekilde dönüştürülür.',
      },
      {
        q: 'Varsayılan olarak neden A5?',
        a: 'Çünkü bu bir cep kitabının boyutudur: bir metin satırı orada rahat okunabilir bir uzunlukta kalır. Bir ofis yazıcısında yazdırmak için, «Kağıt boyutu»nda A4 veya Letter seçin.',
      },
      {
        q: 'Kitap bir sunucuya mı gönderiliyor?',
        a: 'Hayır. EPUB dosyası tarayıcınızda açılır ve sayfalanır; hiçbir şey iletilmez, kitabın başlığı bile.',
      },
    ],
    id: [
      {
        q: 'Bisakah buku yang dibeli di toko buku daring dikonversi?',
        a: 'Hanya jika tidak dilindungi DRM. Buku yang dijual dengan perlindungan (Adobe DRM, Kindle) terenkripsi: VellumPDF tidak dapat mendekripsinya dan akan memberi tahu. Buku tanpa DRM, buku domain publik, atau buku yang Anda tulis sendiri dapat dikonversi secara normal.',
      },
      {
        q: 'Mengapa A5 menjadi format baku?',
        a: 'Karena itu adalah format buku saku: satu baris teks memiliki panjang yang nyaman dibaca di dalamnya. Untuk mencetak di printer kantor, pilih A4 atau Letter pada «Ukuran kertas».',
      },
      {
        q: 'Apakah buku dikirim ke server?',
        a: 'Tidak. Berkas EPUB dibuka dan ditata di peramban Anda; tidak ada yang dikirim, bahkan judul bukunya sekalipun.',
      },
    ],
    nl: [
      {
        q: 'Kan een in een online winkel gekocht boek worden geconverteerd?',
        a: 'Alleen als het niet door DRM is beveiligd. Boeken die met beveiliging worden verkocht (Adobe DRM, Kindle) zijn versleuteld: VellumPDF ontsleutelt ze niet en meldt dit. Boeken zonder DRM, boeken uit het publieke domein of boeken die u zelf hebt geschreven worden normaal geconverteerd.',
      },
      {
        q: 'Waarom standaard A5?',
        a: 'Omdat dat het formaat van een pocketboek is: een tekstregel behoudt een aangename leeslengte. Om af te drukken op een kantoorprinter kiest u A4 of Letter bij “Papierformaat”.',
      },
      {
        q: 'Wordt het boek naar een server verzonden?',
        a: 'Nee. Het EPUB-bestand wordt in uw browser geopend en opgemaakt; er wordt niets verzonden, zelfs niet de titel van het boek.',
      },
    ],
    vi: [
      {
        q: 'Một cuốn sách mua từ hiệu sách trực tuyến có chuyển đổi được không?',
        a: 'Chỉ khi nó không được bảo vệ bằng DRM. Những cuốn sách bán kèm bảo vệ (Adobe DRM, Kindle) đã được mã hóa: VellumPDF không giải mã chúng và sẽ báo điều đó. Sách không có DRM, sách thuộc phạm vi công cộng hoặc sách do chính bạn viết thì chuyển đổi bình thường.',
      },
      {
        q: 'Vì sao khổ mặc định là A5?',
        a: 'Vì đó là khổ của một cuốn sách bỏ túi: một dòng văn bản ở khổ này có độ dài thoải mái để đọc. Để in trên máy in văn phòng, hãy chọn A4 hoặc Letter trong «Khổ giấy».',
      },
      {
        q: 'Cuốn sách có được gửi lên máy chủ không?',
        a: 'Không. Tệp EPUB được mở và dàn trang ngay trong trình duyệt của bạn; không có gì được truyền đi, kể cả tên cuốn sách.',
      },
    ],
  },
  'rtf-vers-pdf': {
    fr: [
      {
        q: 'Faut-il Word ou WordPad pour convertir un RTF en PDF ?',
        a: 'Non. VellumPDF lit lui-même le fichier RTF et compose le PDF dans le navigateur : aucun logiciel n’est installé et le document n’est envoyé nulle part.',
      },
      {
        q: 'Qu’est-ce qui est repris du document ?',
        a: 'Les polices (ramenées à Helvetica, Times ou Courier selon leur famille), le gras, l’italique, le soulignement, les couleurs, les alignements et retraits, les listes, les tableaux simples, les images et les liens. Le texte est décodé selon le jeu de caractères de chaque police, comme Word l’écrit : polonais, grec, russe, arabe et hébreu (de droite à gauche), chinois, japonais et coréen passent. Ce qui ne peut pas être repris est listé après la conversion.',
      },
      {
        q: 'Peut-on convertir plusieurs fichiers RTF d’un coup ?',
        a: 'Oui. Déposez-les ensemble : chacun devient un PDF, et l’ensemble se télécharge dans une archive ZIP.',
      },
    ],
    de: [
      {
        q: 'Braucht man Word oder WordPad, um RTF in PDF umzuwandeln?',
        a: 'Nein. VellumPDF liest die RTF-Datei selbst und setzt das PDF im Browser: Es wird keine Software installiert und das Dokument nirgendwohin gesendet.',
      },
      {
        q: 'Was wird aus dem Dokument übernommen?',
        a: 'Die Schriften (je nach Familie auf Helvetica, Times oder Courier abgebildet), Fett- und Kursivschrift, Unterstreichung, Farben, Ausrichtungen und Einzüge, Listen, einfache Tabellen, Bilder und Links. Der Text wird nach dem Zeichensatz jeder Schrift entschlüsselt, so wie Word ihn schreibt: Polnisch, Griechisch, Russisch, Arabisch und Hebräisch (von rechts nach links), Chinesisch, Japanisch und Koreanisch funktionieren. Was nicht übernommen werden kann, wird nach der Umwandlung aufgelistet.',
      },
      {
        q: 'Lassen sich mehrere RTF-Dateien auf einmal umwandeln?',
        a: 'Ja. Legen Sie sie zusammen ab: Jede wird zu einem PDF, und alles wird als ZIP-Archiv heruntergeladen.',
      },
    ],
    it: [
      {
        q: 'Servono Word o WordPad per convertire un RTF in PDF?',
        a: 'No. VellumPDF legge da sé il file RTF e compone il PDF nel browser: non viene installato alcun software e il documento non viene inviato da nessuna parte.',
      },
      {
        q: 'Che cosa viene ripreso dal documento?',
        a: 'I caratteri (ricondotti a Helvetica, Times o Courier secondo la famiglia), grassetto, corsivo, sottolineatura, colori, allineamenti e rientri, elenchi, tabelle semplici, immagini e link. Il testo viene decodificato secondo il set di caratteri di ogni carattere tipografico, come lo scrive Word: polacco, greco, russo, arabo ed ebraico (da destra a sinistra), cinese, giapponese e coreano passano. Ciò che non può essere ripreso viene elencato dopo la conversione.',
      },
      {
        q: 'Si possono convertire più file RTF in una volta?',
        a: 'Sì. Li depositi insieme: ciascuno diventa un PDF e l’insieme si scarica in un archivio ZIP.',
      },
    ],
    en: [
      {
        q: 'Do I need Word or WordPad to convert RTF to PDF?',
        a: 'No. VellumPDF reads the RTF file itself and builds the PDF in the browser: no software is installed and the document is sent nowhere.',
      },
      {
        q: 'What is carried over from the document?',
        a: 'Fonts (mapped to Helvetica, Times or Courier by family), bold, italics, underline, colours, alignment and indents, lists, simple tables, images and links. Text is decoded according to each font’s character set, the way Word writes it: Polish, Greek, Russian, Arabic and Hebrew (right to left), Chinese, Japanese and Korean all come through. Whatever cannot be carried over is listed after the conversion.',
      },
      {
        q: 'Can several RTF files be converted at once?',
        a: 'Yes. Drop them together: each one becomes a PDF, and the set downloads as a ZIP archive.',
      },
    ],
    es: [
      {
        q: '¿Hace falta Word o WordPad para convertir un RTF a PDF?',
        a: 'No. VellumPDF lee el archivo RTF por sí mismo y compone el PDF en el navegador: no se instala ningún programa y el documento no se envía a ninguna parte.',
      },
      {
        q: '¿Qué se conserva del documento?',
        a: 'Las fuentes (asignadas a Helvetica, Times o Courier según su familia), la negrita, la cursiva, el subrayado, los colores, las alineaciones y sangrías, las listas, las tablas sencillas, las imágenes y los enlaces. El texto se descodifica según el juego de caracteres de cada fuente, tal como lo escribe Word: polaco, griego, ruso, árabe y hebreo (de derecha a izquierda), chino, japonés y coreano se conservan. Lo que no se puede conservar se indica tras la conversión.',
      },
      {
        q: '¿Se pueden convertir varios archivos RTF a la vez?',
        a: 'Sí. Suéltelos juntos: cada uno se convierte en un PDF y el conjunto se descarga en un archivo ZIP.',
      },
    ],
    pt: [
      {
        q: 'É preciso o Word ou o WordPad para converter RTF em PDF?',
        a: 'Não. O VellumPDF lê o arquivo RTF sozinho e compõe o PDF no navegador: nenhum programa é instalado e o documento não é enviado a lugar nenhum.',
      },
      {
        q: 'O que é mantido do documento?',
        a: 'As fontes (associadas a Helvetica, Times ou Courier conforme a família), negrito, itálico, sublinhado, cores, alinhamentos e recuos, listas, tabelas simples, imagens e links. O texto é decodificado conforme o conjunto de caracteres de cada fonte, como o Word o escreve: polonês, grego, russo, árabe e hebraico (da direita para a esquerda), chinês, japonês e coreano passam. O que não puder ser mantido é listado após a conversão.',
      },
      {
        q: 'É possível converter vários arquivos RTF de uma vez?',
        a: 'Sim. Solte-os juntos: cada um vira um PDF, e o conjunto é baixado em um arquivo ZIP.',
      },
    ],
    hi: [
      {
        q: 'RTF को PDF में बदलने के लिए क्या Word या WordPad चाहिए?',
        a: 'नहीं। VellumPDF खुद RTF फ़ाइल पढ़ता है और ब्राउज़र में PDF बनाता है: कोई सॉफ़्टवेयर इंस्टॉल नहीं होता और दस्तावेज़ कहीं नहीं भेजा जाता।',
      },
      {
        q: 'दस्तावेज़ का क्या-क्या लिया जाता है?',
        a: 'फ़ॉन्ट (अपने परिवार के अनुसार Helvetica, Times या Courier में बदले हुए), बोल्ड, इटैलिक, अंडरलाइन, रंग, संरेखण और इंडेंट, सूचियाँ, सरल तालिकाएँ, इमेज और लिंक। टेक्स्ट हर फ़ॉन्ट के कैरेक्टर सेट के अनुसार डिकोड किया जाता है, जैसे Word उसे लिखता है: पोलिश, ग्रीक, रूसी, अरबी और हिब्रू (दाएँ से बाएँ), चीनी, जापानी और कोरियाई चलते हैं। जो नहीं लिया जा सकता, उसकी सूची रूपांतरण के बाद दी जाती है।',
      },
      {
        q: 'क्या एक साथ कई RTF फ़ाइलें बदली जा सकती हैं?',
        a: 'हाँ। उन्हें साथ में डालें: हर एक PDF बन जाती है, और पूरा सेट एक ZIP आर्काइव में डाउनलोड होता है।',
      },
    ],
    ar: [
      {
        q: 'هل يلزم Word أو WordPad لتحويل RTF إلى PDF؟',
        a: 'لا. يقرأ VellumPDF ملف RTF بنفسه ويركّب ملف PDF في المتصفح: فلا يُثبَّت أي برنامج ولا يُرسل المستند إلى أي مكان.',
      },
      {
        q: 'ما الذي يُنقل من المستند؟',
        a: 'الخطوط (مردودة إلى Helvetica أو Times أو Courier بحسب عائلتها)، والخط الغامق والمائل والتسطير، والألوان، والمحاذاة والإزاحات، والقوائم، والجداول البسيطة، والصور، والروابط. ويُفك ترميز النص بحسب مجموعة أحرف كل خط، كما يكتبها Word: فتمر البولندية واليونانية والروسية والعربية والعبرية (من اليمين إلى اليسار) والصينية واليابانية والكورية. وما لا يمكن نقله يُدرج بعد التحويل.',
      },
      {
        q: 'هل يمكن تحويل عدة ملفات RTF دفعة واحدة؟',
        a: 'نعم. أفلتها معًا: يصبح كل منها ملف PDF، وتُنزَّل المجموعة في أرشيف ZIP.',
      },
    ],
    th: [
      {
        q: 'ต้องมี Word หรือ WordPad เพื่อแปลง RTF เป็น PDF หรือไม่',
        a: 'ไม่ VellumPDF อ่านไฟล์ RTF เองและประกอบ PDF ในเบราว์เซอร์ ไม่มีซอฟต์แวร์ใดถูกติดตั้ง และเอกสารไม่ถูกส่งไปที่ไหน',
      },
      {
        q: 'อะไรบ้างที่ถูกนำมาจากเอกสาร',
        a: 'แบบอักษร (ปรับเป็น Helvetica, Times หรือ Courier ตามตระกูล) ตัวหนา ตัวเอียง ขีดเส้นใต้ สี การจัดแนวและการย่อหน้า รายการ ตารางอย่างง่าย รูปภาพ และลิงก์ ข้อความถูกถอดรหัสตามชุดอักขระของแต่ละแบบอักษร เหมือนที่ Word เขียน รองรับโปแลนด์ กรีก รัสเซีย อาหรับ และฮีบรู (จากขวาไปซ้าย) จีน ญี่ปุ่น และเกาหลี สิ่งที่นำมาไม่ได้จะแสดงเป็นรายการหลังการแปลง',
      },
      {
        q: 'แปลงไฟล์ RTF หลายไฟล์พร้อมกันได้หรือไม่',
        a: 'ได้ วางพร้อมกัน แต่ละไฟล์กลายเป็น PDF และทั้งหมดดาวน์โหลดในไฟล์ ZIP',
      },
    ],
    ja: [
      {
        q: 'RTFをPDFに変換するのに、WordやWordPadは必要ですか？',
        a: 'いいえ。VellumPDFが、RTFファイルを自分で読み取り、ブラウザー内でPDFを組み立てます。ソフトをインストールする必要はなく、ドキュメントがどこかに送られることもありません。',
      },
      {
        q: 'ドキュメントの何が保たれますか？',
        a: 'フォント（系統に応じてHelvetica、Times、Courierに対応づけ）、太字、斜体、下線、色、配置とインデント、リスト、簡単な表、画像、リンクです。テキストは、Wordが書き込むとおり、各フォントの文字セットに従ってデコードされます。ポーランド語、ギリシャ語、ロシア語、アラビア語、ヘブライ語（右から左へ）、中国語、日本語、韓国語が通ります。保てなかったものは、変換のあとに一覧表示されます。',
      },
      {
        q: '複数のRTFファイルを、一度に変換できますか？',
        a: 'はい。まとめてドロップしてください。それぞれが1つのPDFになり、全体が、ZIPファイルでダウンロードされます。',
      },
    ],
    uk: [
      {
        q: 'Чи потрібен Word чи WordPad, щоб конвертувати RTF у PDF?',
        a: 'Ні. VellumPDF сам читає файл RTF і складає PDF у браузері: жодної програми не встановлюється, а документ нікуди не надсилається.',
      },
      {
        q: 'Що переноситься з документа?',
        a: 'Шрифти (зведені до Helvetica, Times чи Courier залежно від сімейства), напівжирний, курсив, підкреслення, кольори, вирівнювання й відступи, списки, прості таблиці, зображення та посилання. Текст декодується за набором символів кожного шрифту, як його записує Word: польська, грецька, російська, арабська й іврит (справа наліво), китайська, японська та корейська проходять. Те, що не можна перенести, перелічується після конвертації.',
      },
      {
        q: 'Чи можна конвертувати кілька файлів RTF одразу?',
        a: 'Так. Перетягніть їх разом: кожен стає PDF, а все разом завантажується в архіві ZIP.',
      },
    ],
    ko: [
      {
        q: 'RTF를 PDF로 변환하려면 Word나 WordPad가 필요한가요?',
        a: '아니요. VellumPDF가 RTF 파일을 직접 읽고 브라우저에서 PDF를 구성합니다. 설치되는 프로그램도 없고 문서가 어디로도 전송되지 않습니다.',
      },
      {
        q: '문서에서 무엇이 유지되나요?',
        a: '글꼴(계열에 따라 Helvetica, Times 또는 Courier에 대응), 굵게, 기울임, 밑줄, 색상, 정렬과 들여쓰기, 목록, 단순한 표, 이미지, 링크입니다. 텍스트는 Word가 쓰는 방식대로 각 글꼴의 문자 집합에 따라 디코딩됩니다. 폴란드어, 그리스어, 러시아어, 아랍어, 히브리어(오른쪽에서 왼쪽), 중국어, 일본어, 한국어도 지원됩니다. 유지할 수 없는 것은 변환 후에 나열됩니다.',
      },
      {
        q: '여러 RTF 파일을 한 번에 변환할 수 있나요?',
        a: '네. 함께 놓으세요. 각 파일이 PDF 하나가 되고 전체가 ZIP 파일 하나로 내려받아집니다.',
      },
    ],
    ru: [
      {
        q: 'Нужен ли Word или WordPad, чтобы преобразовать RTF в PDF?',
        a: 'Нет. VellumPDF сам читает файл RTF и собирает PDF в браузере: никакая программа не устанавливается, а документ никуда не отправляется.',
      },
      {
        q: 'Что переносится из документа?',
        a: 'Шрифты (сводимые к Helvetica, Times или Courier по семейству), полужирное начертание, курсив, подчёркивание, цвета, выравнивание и отступы, списки, простые таблицы, изображения и ссылки. Текст декодируется по набору символов каждого шрифта так, как его записывает Word: польский, греческий, русский, арабский и иврит (справа налево), китайский, японский и корейский проходят. То, что перенести нельзя, перечисляется после преобразования.',
      },
      {
        q: 'Можно ли преобразовать сразу несколько файлов RTF?',
        a: 'Да. Загрузите их вместе: каждый становится PDF, а всё вместе скачивается в ZIP-архиве.',
      },
    ],
    zh: [
      {
        q: '把 RTF 转换为 PDF，需要 Word 或 WordPad 吗？',
        a: '不需要。VellumPDF 自己读取 RTF 文件，并在浏览器中生成 PDF：无需安装任何软件，文档也不会被发送到任何地方。',
      },
      {
        q: '文档中的哪些内容会被保留？',
        a: '字体（按其字体族，归并为 Helvetica、Times 或 Courier）、粗体、斜体、下划线、颜色、对齐方式和缩进、列表、简单表格、图片和链接。文字会按每种字体的字符集解码，就像 Word 写入时那样：波兰语、希腊语、俄语、阿拉伯语和希伯来语（从右向左）、中文、日文和韩文都可以通过。无法保留的内容，会在转换之后列出。',
      },
      {
        q: '可以一次转换多个 RTF 文件吗？',
        a: '可以。把它们一起放入：每个文件都会变成一个 PDF，全部放在一个 ZIP 压缩包中下载。',
      },
    ],
    pl: [
      {
        q: 'Czy potrzebny jest Word albo WordPad, aby przekonwertować RTF na PDF?',
        a: 'Nie. VellumPDF sam odczytuje plik RTF i składa plik PDF w przeglądarce: żaden program nie jest instalowany, a dokument nigdzie nie jest wysyłany.',
      },
      {
        q: 'Co jest zachowywane z dokumentu?',
        a: 'Czcionki (przypisane do Helvetica, Times lub Courier zależnie od rodziny), pogrubienie, kursywa, podkreślenie, kolory, wyrównania i wcięcia, listy, proste tabele, obrazy i linki. Tekst jest dekodowany zgodnie z zestawem znaków każdej czcionki, tak jak zapisuje go Word: polski, grecki, rosyjski, arabski i hebrajski (od prawej do lewej), chiński, japoński i koreański działają. To, czego nie da się zachować, jest wymienione po konwersji.',
      },
      {
        q: 'Czy można przekonwertować kilka plików RTF naraz?',
        a: 'Tak. Umieść je razem: każdy zamienia się w plik PDF, a całość jest pobierana w pliku ZIP.',
      },
    ],
    tr: [
      {
        q: 'RTF’yi PDF’e dönüştürmek için Word veya WordPad gerekir mi?',
        a: 'Hayır. VellumPDF, RTF dosyasını kendisi okur ve PDF’i tarayıcıda oluşturur: hiçbir yazılım kurulmaz ve belge hiçbir yere gönderilmez.',
      },
      {
        q: 'Belgeden ne korunur?',
        a: 'Yazı tipleri (aileye göre Helvetica, Times veya Courier’e eşlenir), kalın, italik, altı çizili, renkler, hizalamalar ve girintiler, listeler, basit tablolar, görseller ve bağlantılar. Metin, Word’ün yazdığı şekilde, her yazı tipinin karakter kümesine göre çözülür: Lehçe, Yunanca, Rusça, Arapça ve İbranice (sağdan sola), Çince, Japonca ve Korece hepsi geçer. Korunamayan her şey dönüştürmeden sonra listelenir.',
      },
      {
        q: 'Birden çok RTF dosyası tek seferde dönüştürülebilir mi?',
        a: 'Evet. Onları birlikte bırakın: her biri bir PDF’e dönüşür ve grup bir ZIP arşivi olarak indirilir.',
      },
    ],
    id: [
      {
        q: 'Perlukah Word atau WordPad untuk mengonversi RTF ke PDF?',
        a: 'Tidak. VellumPDF sendiri yang membaca berkas RTF dan menyusun PDF di peramban: tidak ada perangkat lunak yang dipasang dan dokumen tidak dikirim ke mana pun.',
      },
      {
        q: 'Apa saja yang dipertahankan dari dokumen?',
        a: 'Font (disesuaikan menjadi Helvetica, Times, atau Courier sesuai keluarganya), tebal, miring, garis bawah, warna, perataan dan indentasi, daftar, tabel sederhana, gambar, dan tautan. Teks didekode sesuai jenis karakter setiap font, seperti yang ditulis Word: Polandia, Yunani, Rusia, Arab, dan Ibrani (dari kanan ke kiri), Tionghoa, Jepang, dan Korea dapat ditampilkan. Yang tidak dapat dipertahankan didaftar setelah konversi.',
      },
      {
        q: 'Bisakah beberapa berkas RTF dikonversi sekaligus?',
        a: 'Bisa. Unggah semuanya bersamaan: masing-masing menjadi satu PDF, dan semuanya diunduh dalam satu arsip ZIP.',
      },
    ],
    nl: [
      {
        q: 'Is Word of WordPad nodig om een RTF-bestand naar PDF om te zetten?',
        a: 'Nee. VellumPDF leest het RTF-bestand zelf en stelt de PDF samen in de browser: er wordt geen enkel programma geïnstalleerd en het document wordt nergens naartoe verzonden.',
      },
      {
        q: 'Wat wordt er van het document behouden?',
        a: 'De lettertypen (teruggebracht tot Helvetica, Times of Courier naargelang hun familie), vet, cursief, onderstreping, kleuren, uitlijningen en inspringingen, lijsten, eenvoudige tabellen, afbeeldingen en links. De tekst wordt gedecodeerd volgens de tekenset van elk lettertype, zoals Word die schrijft: Pools, Grieks, Russisch, Arabisch en Hebreeuws (van rechts naar links), Chinees, Japans en Koreaans werken. Wat niet kan worden behouden, wordt na de conversie vermeld.',
      },
      {
        q: 'Kunnen meerdere RTF-bestanden in één keer worden geconverteerd?',
        a: 'Ja. Plaats ze samen: elk wordt een PDF, en het geheel wordt gedownload in een ZIP-archief.',
      },
    ],
    vi: [
      {
        q: 'Có cần Word hay WordPad để chuyển RTF sang PDF không?',
        a: 'Không. VellumPDF tự đọc tệp RTF và dựng tệp PDF ngay trong trình duyệt: không có phần mềm nào được cài đặt và tài liệu không được gửi đi đâu cả.',
      },
      {
        q: 'Những gì được giữ lại từ tài liệu gốc?',
        a: 'Phông chữ (được quy về Helvetica, Times hoặc Courier tùy theo họ phông chữ), chữ đậm, chữ nghiêng, gạch chân, màu sắc, canh lề và thụt đầu dòng, danh sách, bảng đơn giản, hình ảnh và liên kết. Văn bản được giải mã theo bộ ký tự của từng phông chữ, đúng như cách Word ghi lại: tiếng Ba Lan, Hy Lạp, Nga, Ả Rập và Do Thái (từ phải sang trái), tiếng Trung, Nhật và Hàn đều hiển thị được. Những gì không thể giữ lại sẽ được liệt kê sau khi chuyển đổi.',
      },
      {
        q: 'Có thể chuyển đổi nhiều tệp RTF cùng một lúc không?',
        a: 'Có. Hãy thả chúng vào cùng nhau: mỗi tệp trở thành một PDF, và toàn bộ được tải xuống trong một tệp nén ZIP.',
      },
    ],
  },
}
