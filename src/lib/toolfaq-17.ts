import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/** FAQ de creer-facture (facture suisse avec QR-facture), ajouté le 09.12.2026. */
export const toolFaq17: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'creer-facture': {
    fr: [
      {
        q: 'Comment créer une facture suisse avec QR-facture gratuitement ?',
        a: 'Remplissez vos coordonnées et votre IBAN, l’adresse du client, le numéro de facture et les prestations, puis cliquez sur « Créer la facture PDF ». La facture et sa section paiement QR forment un seul PDF, à télécharger. C’est gratuit et sans inscription.',
      },
      {
        q: 'Comment la TVA est-elle calculée ?',
        a: 'Les prix se saisissent hors TVA. Chaque ligne porte un taux : 8.1 %, 3.8 %, 2.6 % ou 0 %. La TVA est calculée par taux, sur la somme des lignes de ce taux, puis arrondie au centime. Si vous n’êtes pas assujetti, décochez « Assujetti à la TVA » : la facture porte « Non assujetti à la TVA » et aucune TVA n’est ajoutée.',
      },
      {
        q: 'Quelle référence figure dans la section paiement ?',
        a: 'Elle est tirée du numéro de facture. Avec un QR-IBAN, c’est une référence QR de 27 chiffres, construite à partir des chiffres du numéro ; avec un IBAN ordinaire, c’est une référence créancier « RF ». Le montant du code QR est le total de la facture.',
      },
      {
        q: 'Que se passe-t-il si la facture compte beaucoup de lignes ?',
        a: 'Elle continue sur les pages suivantes, avec l’en-tête du tableau répété. La section paiement occupe les 105 mm du bas de la dernière page ; s’il n’y a plus la place, elle part seule sur une nouvelle page.',
      },
      {
        q: 'Mes coordonnées et celles de mes clients sont-elles envoyées quelque part ?',
        a: 'Non. Le PDF est calculé dans votre navigateur et rien n’est envoyé. Si vous cochez « Mémoriser mes coordonnées sur cet appareil », vos coordonnées, votre IBAN et votre numéro TVA sont gardés dans ce navigateur seulement ; les adresses des clients ne sont jamais gardées.',
      },
    ],
    de: [
      {
        q: 'Wie erstelle ich kostenlos eine Schweizer Rechnung mit QR-Rechnung?',
        a: 'Füllen Sie Ihre Angaben und Ihre IBAN, die Adresse des Kunden, die Rechnungsnummer und die Leistungen aus und klicken Sie auf «Rechnung als PDF erstellen». Rechnung und QR-Zahlteil bilden ein einziges PDF zum Herunterladen. Kostenlos und ohne Anmeldung.',
      },
      {
        q: 'Wie wird die MWST berechnet?',
        a: 'Die Preise werden ohne MWST erfasst. Jede Zeile hat einen Satz: 8.1 %, 3.8 %, 2.6 % oder 0 %. Die MWST wird pro Satz auf die Summe der Zeilen dieses Satzes berechnet und auf den Rappen gerundet. Sind Sie nicht steuerpflichtig, entfernen Sie das Häkchen bei «Mehrwertsteuerpflichtig»: Die Rechnung trägt dann «Nicht mehrwertsteuerpflichtig», und es wird keine MWST berechnet.',
      },
      {
        q: 'Welche Referenz steht im Zahlteil?',
        a: 'Sie wird aus der Rechnungsnummer gebildet. Mit einer QR-IBAN ist es eine QR-Referenz mit 27 Ziffern, aus den Ziffern der Nummer berechnet; mit einer gewöhnlichen IBAN eine Creditor Reference «RF». Der Betrag im QR-Code ist das Total der Rechnung.',
      },
      {
        q: 'Was geschieht bei einer Rechnung mit vielen Zeilen?',
        a: 'Sie wird auf den folgenden Seiten fortgesetzt, mit wiederholtem Tabellenkopf. Der Zahlteil belegt die unteren 105 mm der letzten Seite; reicht der Platz nicht, steht er allein auf einer neuen Seite.',
      },
      {
        q: 'Werden meine Angaben oder die meiner Kunden irgendwohin gesendet?',
        a: 'Nein. Das PDF wird in Ihrem Browser berechnet, nichts wird gesendet. Wenn Sie «Meine Angaben auf diesem Gerät speichern» ankreuzen, bleiben Ihre Angaben, Ihre IBAN und Ihre MWST-Nummer nur in diesem Browser gespeichert; die Adressen der Kunden werden nie gespeichert.',
      },
    ],
    it: [
      {
        q: 'Come creare gratuitamente una fattura svizzera con QR-fattura?',
        a: 'Compili i Suoi dati e il Suo IBAN, l’indirizzo del cliente, il numero di fattura e le prestazioni, poi clicchi su «Creare la fattura PDF». La fattura e la sezione pagamento QR formano un solo PDF da scaricare. È gratuito e senza registrazione.',
      },
      {
        q: 'Come viene calcolata l’IVA?',
        a: 'I prezzi si inseriscono IVA esclusa. Ogni riga ha un’aliquota: 8.1 %, 3.8 %, 2.6 % o 0 %. L’IVA è calcolata per aliquota, sulla somma delle righe di quell’aliquota, e arrotondata al centesimo. Se non è assoggettato, tolga la spunta da «Assoggettato all’IVA»: la fattura riporta «Non assoggettato all’IVA» e non viene aggiunta alcuna IVA.',
      },
      {
        q: 'Quale riferimento figura nella sezione pagamento?',
        a: 'È ricavato dal numero di fattura. Con un QR-IBAN è un riferimento QR di 27 cifre, costruito con le cifre del numero; con un IBAN ordinario è un riferimento del creditore «RF». L’importo del codice QR è il totale della fattura.',
      },
      {
        q: 'Cosa succede se la fattura ha molte righe?',
        a: 'Continua sulle pagine seguenti, con l’intestazione della tabella ripetuta. La sezione pagamento occupa i 105 mm in basso dell’ultima pagina; se non c’è più spazio, passa da sola su una nuova pagina.',
      },
      {
        q: 'I miei dati e quelli dei miei clienti vengono inviati da qualche parte?',
        a: 'No. Il PDF è calcolato nel Suo browser e nulla viene inviato. Se spunta «Memorizzare i miei dati su questo dispositivo», i Suoi dati, il Suo IBAN e il Suo numero IVA restano solo in questo browser; gli indirizzi dei clienti non vengono mai memorizzati.',
      },
    ],
    en: [
      {
        q: 'How do I create a Swiss invoice with a QR-bill for free?',
        a: 'Fill in your details and IBAN, the customer’s address, the invoice number and the items, then click “Create the PDF invoice”. The invoice and its QR payment part form a single PDF to download. It is free and needs no sign-up.',
      },
      {
        q: 'How is VAT calculated?',
        a: 'Prices are entered excluding VAT. Each line has a rate: 8.1 %, 3.8 %, 2.6 % or 0 %. VAT is calculated per rate, on the sum of the lines at that rate, then rounded to the centime. If you are not registered for VAT, untick “Registered for VAT”: the invoice reads “Not subject to VAT” and no VAT is added.',
      },
      {
        q: 'Which reference appears in the payment part?',
        a: 'It is derived from the invoice number. With a QR-IBAN it is a 27-digit QR reference built from the digits of the number; with an ordinary IBAN it is a creditor reference “RF”. The amount in the QR code is the invoice total.',
      },
      {
        q: 'What happens if the invoice has many lines?',
        a: 'It continues on the following pages, with the table header repeated. The payment part takes the bottom 105 mm of the last page; if there is no room left, it goes on a new page of its own.',
      },
      {
        q: 'Are my details or my customers’ details sent anywhere?',
        a: 'No. The PDF is calculated in your browser and nothing is sent. If you tick “Remember my details on this device”, your details, IBAN and VAT number are kept in this browser only; customer addresses are never kept.',
      },
    ],
    es: [
      {
        q: '¿Cómo creo gratis una factura suiza con factura QR?',
        a: 'Rellene sus datos y su IBAN, la dirección del cliente, el número de factura y las líneas, y pulse «Crear la factura PDF». La factura y su sección de pago QR forman un único PDF que se descarga. Es gratis y no requiere registro.',
      },
      {
        q: '¿Cómo se calcula el IVA?',
        a: 'Los precios se introducen sin IVA. Cada línea tiene un tipo: 8.1 %, 3.8 %, 2.6 % o 0 %. El IVA se calcula por tipo, sobre la suma de las líneas de ese tipo, y luego se redondea al céntimo. Si no está sujeto a IVA, desmarque «Sujeto a IVA»: la factura indica «No sujeto a IVA» y no se añade IVA.',
      },
      {
        q: '¿Qué referencia aparece en la sección de pago?',
        a: 'Se deriva del número de factura. Con un QR-IBAN es una referencia QR de 27 cifras formada con las cifras del número; con un IBAN ordinario es una referencia de acreedor «RF». El importe del código QR es el total de la factura.',
      },
      {
        q: '¿Qué pasa si la factura tiene muchas líneas?',
        a: 'Continúa en las páginas siguientes, repitiendo el encabezado de la tabla. La sección de pago ocupa los 105 mm inferiores de la última página; si no queda espacio, pasa a una página propia.',
      },
      {
        q: '¿Se envían mis datos o los de mis clientes a algún sitio?',
        a: 'No. El PDF se calcula en su navegador y no se envía nada. Si marca «Recordar mis datos en este dispositivo», sus datos, su IBAN y su número de IVA se guardan solo en este navegador; las direcciones de los clientes no se guardan nunca.',
      },
    ],
    pt: [
      {
        q: 'Como crio gratuitamente uma fatura suíça com fatura QR?',
        a: 'Preencha os seus dados e o seu IBAN, a morada do cliente, o número da fatura e as linhas, e clique em «Criar a fatura PDF». A fatura e a sua secção de pagamento QR formam um único PDF para descarregar. É gratuito e não exige registo.',
      },
      {
        q: 'Como é calculado o IVA?',
        a: 'Os preços são introduzidos sem IVA. Cada linha tem uma taxa: 8.1 %, 3.8 %, 2.6 % ou 0 %. O IVA é calculado por taxa, sobre a soma das linhas dessa taxa, e depois arredondado ao cêntimo. Se não estiver sujeito a IVA, desmarque «Sujeito a IVA»: a fatura indica «Não sujeito a IVA» e não é acrescentado IVA.',
      },
      {
        q: 'Que referência aparece na secção de pagamento?',
        a: 'É derivada do número da fatura. Com um QR-IBAN é uma referência QR de 27 dígitos formada a partir dos dígitos do número; com um IBAN comum é uma referência de credor «RF». O valor do código QR é o total da fatura.',
      },
      {
        q: 'O que acontece se a fatura tiver muitas linhas?',
        a: 'Continua nas páginas seguintes, com o cabeçalho da tabela repetido. A secção de pagamento ocupa os 105 mm inferiores da última página; se não houver espaço, passa para uma página própria.',
      },
      {
        q: 'Os meus dados ou os dos meus clientes são enviados para algum lado?',
        a: 'Não. O PDF é calculado no seu navegador e nada é enviado. Se marcar «Guardar os meus dados neste dispositivo», os seus dados, o IBAN e o número de IVA ficam guardados apenas neste navegador; as moradas dos clientes nunca são guardadas.',
      },
    ],
    hi: [
      {
        q: 'QR-बिल के साथ स्विस इनवॉइस मुफ़्त में कैसे बनाएँ?',
        a: 'अपना विवरण और IBAN, ग्राहक का पता, इनवॉइस नंबर और आइटम भरें, फिर “PDF इनवॉइस बनाएँ” पर क्लिक करें। इनवॉइस और उसका QR भुगतान भाग एक ही PDF में डाउनलोड के लिए मिलते हैं। यह मुफ़्त है और साइन-अप की ज़रूरत नहीं।',
      },
      {
        q: 'VAT की गणना कैसे होती है?',
        a: 'क़ीमतें VAT के बिना भरी जाती हैं। हर पंक्ति की एक दर होती है: 8.1 %, 3.8 %, 2.6 % या 0 %। VAT हर दर के लिए अलग से, उस दर की पंक्तियों के योग पर निकाला जाता है और फिर सेंटाइम तक पूर्णांकित होता है। अगर आप VAT में पंजीकृत नहीं हैं, तो “VAT में पंजीकृत” का निशान हटा दें: इनवॉइस पर “VAT लागू नहीं” लिखा होगा और कोई VAT नहीं जुड़ेगा।',
      },
      {
        q: 'भुगतान भाग में कौन-सा संदर्भ दिखता है?',
        a: 'वह इनवॉइस नंबर से बनता है। QR-IBAN के साथ यह नंबर के अंकों से बना 27 अंकों का QR संदर्भ होता है; सामान्य IBAN के साथ यह लेनदार संदर्भ “RF” होता है। QR कोड में दर्ज राशि इनवॉइस का कुल होती है।',
      },
      {
        q: 'अगर इनवॉइस में बहुत सारी पंक्तियाँ हों तो क्या होता है?',
        a: 'तालिका अगले पृष्ठों पर जारी रहती है और उसका शीर्षक दोहराया जाता है। भुगतान भाग आख़िरी पृष्ठ के नीचे के 105 मिमी में आता है; जगह न बचे तो वह अपने अलग नए पृष्ठ पर चला जाता है।',
      },
      {
        q: 'क्या मेरा या मेरे ग्राहकों का विवरण कहीं भेजा जाता है?',
        a: 'नहीं। PDF आपके ब्राउज़र में बनती है और कुछ भी नहीं भेजा जाता। अगर आप “मेरा विवरण इस डिवाइस पर याद रखें” चुनते हैं, तो आपका विवरण, IBAN और VAT नंबर सिर्फ़ इसी ब्राउज़र में रखे जाते हैं; ग्राहकों के पते कभी नहीं रखे जाते।',
      },
    ],
    ar: [
      {
        q: 'كيف أنشئ فاتورة سويسرية مع فاتورة QR مجانًا؟',
        a: 'أدخل بياناتك ورقم IBAN وعنوان العميل ورقم الفاتورة والبنود، ثم انقر «إنشاء فاتورة PDF». تُدمج الفاتورة وقسم الدفع QR في ملف PDF واحد جاهز للتنزيل. الخدمة مجانية ولا تتطلب تسجيلًا.',
      },
      {
        q: 'كيف تُحسب ضريبة القيمة المضافة؟',
        a: 'تُدخل الأسعار دون الضريبة. لكل سطر نسبة ضريبة: 8.1 % أو 3.8 % أو 2.6 % أو 0 %. تُحسب الضريبة لكل نسبة على حدة، على مجموع السطور التي تحمل تلك النسبة، ثم تُقرَّب إلى السنتيم. إذا لم تكن مسجَّلًا في ضريبة القيمة المضافة، فألغِ تحديد «خاضع لضريبة القيمة المضافة»: تحمل الفاتورة عبارة «Not subject to VAT» (بلغة الفاتورة المختارة) ولا تُضاف أي ضريبة.',
      },
      {
        q: 'أي مرجع يظهر في قسم الدفع؟',
        a: 'يُشتق من رقم الفاتورة. مع QR-IBAN يكون مرجع QR مكوّنًا من 27 رقمًا مبنيًا على أرقام الرقم؛ ومع IBAN عادي يكون مرجع الدائن «RF». أما المبلغ في رمز QR فهو إجمالي الفاتورة.',
      },
      {
        q: 'ماذا يحدث إذا كانت الفاتورة تضم سطورًا كثيرة؟',
        a: 'تستمر على الصفحات التالية مع تكرار رأس الجدول. يشغل قسم الدفع الـ 105 مم السفلية من الصفحة الأخيرة؛ وإذا لم تبقَ مساحة كافية، فيوضع في صفحة جديدة وحده.',
      },
      {
        q: 'هل تُرسل بياناتي أو بيانات عملائي إلى أي جهة؟',
        a: 'لا. يُحسب ملف PDF في متصفحك ولا يُرسل أي شيء. إذا حدّدت «حفظ بياناتي على هذا الجهاز»، فتبقى بياناتك ورقم IBAN ورقم ضريبة القيمة المضافة في هذا المتصفح فقط؛ أما عناوين العملاء فلا تُحفظ أبدًا.',
      },
    ],
    th: [
      {
        q: 'จะสร้างใบแจ้งหนี้สวิสพร้อม QR-bill ฟรีได้อย่างไร',
        a: 'กรอกข้อมูลของคุณและ IBAN ที่อยู่ลูกค้า เลขที่ใบแจ้งหนี้ และรายการ แล้วคลิก “สร้างใบแจ้งหนี้ PDF” ใบแจ้งหนี้และส่วนการชำระเงิน QR จะรวมเป็น PDF ไฟล์เดียวให้ดาวน์โหลด ใช้ฟรีและไม่ต้องสมัครสมาชิก',
      },
      {
        q: 'ภาษีมูลค่าเพิ่มคำนวณอย่างไร',
        a: 'กรอกราคาโดยไม่รวมภาษีมูลค่าเพิ่ม แต่ละบรรทัดมีอัตราภาษี: 8.1 %, 3.8 %, 2.6 % หรือ 0 % ภาษีคำนวณแยกตามอัตรา จากผลรวมของบรรทัดที่ใช้อัตรานั้น แล้วปัดเศษเป็นเซนติม หากคุณไม่ได้จดทะเบียนภาษีมูลค่าเพิ่ม ให้ยกเลิกการเลือก “จดทะเบียนภาษีมูลค่าเพิ่ม” ใบแจ้งหนี้จะระบุว่า “Not subject to VAT” (ในภาษาของใบแจ้งหนี้ที่เลือก) และจะไม่มีการบวกภาษี',
      },
      {
        q: 'ส่วนการชำระเงินแสดงเลขอ้างอิงอะไร',
        a: 'สร้างจากเลขที่ใบแจ้งหนี้ หากใช้ QR-IBAN จะเป็นเลขอ้างอิง QR 27 หลักที่สร้างจากตัวเลขในเลขที่นั้น หากใช้ IBAN ปกติจะเป็นเลขอ้างอิงเจ้าหนี้ที่ขึ้นต้นด้วย “RF” จำนวนเงินใน QR code คือยอดรวมของใบแจ้งหนี้',
      },
      {
        q: 'ถ้าใบแจ้งหนี้มีหลายบรรทัดจะเป็นอย่างไร',
        a: 'รายการจะต่อไปยังหน้าถัดไป โดยแสดงหัวตารางซ้ำ ส่วนการชำระเงินใช้พื้นที่ 105 มม. ด้านล่างของหน้าสุดท้าย หากไม่เหลือที่ว่าง ส่วนนี้จะไปอยู่ในหน้าใหม่ของตัวเอง',
      },
      {
        q: 'ข้อมูลของฉันหรือของลูกค้าถูกส่งไปที่ไหนหรือไม่',
        a: 'ไม่ PDF ถูกคำนวณในเบราว์เซอร์ของคุณ และไม่มีการส่งข้อมูลใดออกไป หากคุณเลือก “จดจำข้อมูลติดต่อของฉันไว้บนอุปกรณ์นี้” ข้อมูลของคุณ IBAN และหมายเลขภาษีมูลค่าเพิ่มจะถูกเก็บไว้ในเบราว์เซอร์นี้เท่านั้น ส่วนที่อยู่ของลูกค้าจะไม่ถูกเก็บไว้เลย',
      },
    ],
    ja: [
      {
        q: 'QR請求書付きのスイスの請求書を無料で作成するには？',
        a: 'ご自身の情報とIBAN、お客様の住所、請求書番号、明細を入力し、「PDF請求書を作成」をクリックします。請求書とQR支払部は1つのPDFになり、ダウンロードできます。無料で、登録は不要です。',
      },
      {
        q: '消費税はどのように計算されますか？',
        a: '価格は消費税抜きで入力します。各行に税率（8.1 %、3.8 %、2.6 %、0 %）を設定します。消費税は税率ごとに、その税率の行の合計額に対して計算され、その後ラッペン単位に丸められます。消費税の登録事業者でない場合は、「消費税の登録事業者」のチェックを外してください。請求書には「Not subject to VAT」と記載され（選んだ請求書の言語で表示されます）、消費税は加算されません。',
      },
      {
        q: '支払部にはどの参照番号が表示されますか？',
        a: '請求書番号から生成されます。QR-IBANの場合は、番号の数字から作られる27桁のQR参照番号、通常のIBANの場合は、「RF」で始まる債権者参照番号です。QRコードに入る金額は、請求書の合計です。',
      },
      {
        q: '明細の行が多い場合はどうなりますか？',
        a: '次のページに続き、表の見出しが繰り返されます。支払部は最後のページの下部105 mmを使います。余白が足りない場合は、支払部だけの新しいページになります。',
      },
      {
        q: 'ご自身やお客様の情報が、どこかに送信されることはありますか？',
        a: 'いいえ。PDFはお使いのブラウザー内で作成され、何も送信されません。「このデバイスに、入力内容を保存する」にチェックを入れた場合、ご自身の情報、IBAN、消費税番号はこのブラウザーにのみ保存されます。お客様の住所は保存されません。',
      },
    ],
    uk: [
      {
        q: 'Як безкоштовно створити швейцарський рахунок із QR-рахунком?',
        a: 'Вкажіть свої дані та IBAN, адресу клієнта, номер рахунку й позиції, потім натисніть «Створити PDF-рахунок». Рахунок і його платіжна частина з QR-кодом зберігаються в одному PDF-файлі. Це безкоштовно й не потребує реєстрації.',
      },
      {
        q: 'Як обчислюється ПДВ?',
        a: 'Ціни вводяться без ПДВ. Кожен рядок має свою ставку: 8.1 %, 3.8 %, 2.6 % або 0 %. ПДВ обчислюється окремо за кожною ставкою від суми рядків із цією ставкою й округлюється до сантима. Якщо Ви не є платником ПДВ, зніміть позначку «Платник ПДВ»: на рахунку буде напис «Не обкладається ПДВ», і ПДВ не додається.',
      },
      {
        q: 'Який референс указується в платіжній частині?',
        a: 'Він створюється з номера рахунку. З QR-IBAN це 27-значний QR-референс, складений із цифр номера; зі звичайним IBAN це референс кредитора «RF». Сума в QR-коді дорівнює підсумку рахунку.',
      },
      {
        q: 'Що буде, якщо в рахунку багато рядків?',
        a: 'Таблиця продовжиться на наступних сторінках, а її заголовок повторюватиметься. Платіжна частина займає нижні 105 мм останньої сторінки; якщо місця бракує, вона розміщується на окремій новій сторінці.',
      },
      {
        q: 'Чи надсилаються кудись мої дані або дані моїх клієнтів?',
        a: 'Ні. PDF створюється у Вашому браузері, нічого не передається. Якщо позначити «Зберегти мої дані на цьому пристрої», Ваші дані, IBAN і номер ПДВ зберігаються лише в цьому браузері; адреси клієнтів не зберігаються ніколи.',
      },
    ],
    ko: [
      {
        q: 'QR 청구서가 포함된 스위스 청구서를 무료로 만들려면 어떻게 하나요?',
        a: '본인 정보와 IBAN, 고객 주소, 청구서 번호, 항목을 입력한 다음 “PDF 청구서 만들기”를 누르세요. 청구서와 QR 결제 부분이 하나의 PDF로 만들어져 내려받을 수 있습니다. 무료이며 가입이 필요 없습니다.',
      },
      {
        q: '부가세는 어떻게 계산되나요?',
        a: '가격은 부가세 별도로 입력합니다. 각 줄에는 세율(8.1 %, 3.8 %, 2.6 %, 0 %)이 있습니다. 부가세는 세율별로, 해당 세율의 줄 합계에 대해 계산한 뒤 상팀 단위로 반올림합니다. 부가세 등록 사업자가 아니라면 “부가세 등록 사업자” 선택을 해제하세요. 청구서에는 “Not subject to VAT”라고 표시되며(선택한 청구서 언어로 표시됩니다) 부가세는 더해지지 않습니다.',
      },
      {
        q: '결제 부분에는 어떤 참조번호가 표시되나요?',
        a: '청구서 번호로부터 만들어집니다. QR-IBAN을 사용하면 번호의 숫자로 구성한 27자리 QR 참조번호가, 일반 IBAN을 사용하면 “RF”로 시작하는 채권자 참조번호가 표시됩니다. QR 코드에 들어가는 금액은 청구서 합계입니다.',
      },
      {
        q: '청구서의 줄이 많으면 어떻게 되나요?',
        a: '다음 페이지로 이어지며 표의 머리글이 반복됩니다. 결제 부분은 마지막 페이지의 하단 105 mm를 차지합니다. 남은 공간이 없으면 결제 부분만 새 페이지에 들어갑니다.',
      },
      {
        q: '내 정보나 고객 정보가 어딘가로 전송되나요?',
        a: '아니요. PDF는 브라우저 안에서 계산되며 아무것도 전송되지 않습니다. “내 정보를 이 기기에 저장”을 선택하면 본인 정보, IBAN, 부가세 번호가 이 브라우저에만 보관됩니다. 고객 주소는 저장되지 않습니다.',
      },
    ],
    ru: [
      {
        q: 'Как бесплатно создать швейцарский счёт с QR-счётом?',
        a: 'Укажите свои данные и IBAN, адрес клиента, номер счёта и позиции, затем нажмите «Создать PDF-счёт». Счёт и его платёжная часть с QR-кодом сохраняются в одном PDF-файле. Это бесплатно и не требует регистрации.',
      },
      {
        q: 'Как рассчитывается НДС?',
        a: 'Цены вводятся без НДС. У каждой строки своя ставка: 8.1 %, 3.8 %, 2.6 % или 0 %. НДС считается отдельно по каждой ставке от суммы строк с этой ставкой и округляется до сантима. Если вы не плательщик НДС, снимите отметку «Плательщик НДС»: на счёте будет надпись «Не облагается НДС», и НДС не добавляется.',
      },
      {
        q: 'Какой референс указывается в платёжной части?',
        a: 'Он создаётся из номера счёта. При QR-IBAN это QR-референс из 27 цифр, составленный из цифр номера; при обычном IBAN это референс кредитора «RF». Сумма в QR-коде равна итогу счёта.',
      },
      {
        q: 'Что будет, если в счёте много строк?',
        a: 'Таблица продолжится на следующих страницах, а её заголовок повторится. Платёжная часть занимает нижние 105 мм последней страницы; если места не хватает, она размещается на отдельной новой странице.',
      },
      {
        q: 'Отправляются ли куда-нибудь мои данные или данные моих клиентов?',
        a: 'Нет. PDF создаётся в вашем браузере, ничего не передаётся. Если отметить «Запомнить мои данные на этом устройстве», ваши данные, IBAN и номер НДС сохраняются только в этом браузере; адреса клиентов не сохраняются никогда.',
      },
    ],
    zh: [
      {
        q: '如何免费创建带 QR 账单的瑞士发票？',
        a: '填写您的信息和 IBAN、客户地址、账单编号以及各项明细，然后点击“创建 PDF 账单”。账单和 QR 付款部分合在一个 PDF 中供您下载。免费，无需注册。',
      },
      {
        q: '增值税是如何计算的？',
        a: '价格按不含增值税输入。每一行都有一个税率：8.1 %、3.8 %、2.6 % 或 0 %。增值税按税率分别计算，以该税率下各行金额之和为基数，再舍入到分。如果您未登记增值税，请取消勾选“已登记增值税”：账单上会注明“Not subject to VAT”（以所选账单语言印出），不会加收增值税。',
      },
      {
        q: '付款部分显示哪一个参考号？',
        a: '它由账单编号生成。使用 QR-IBAN 时，是由编号中的数字构成的 27 位 QR 参考号；使用普通 IBAN 时，则是以“RF”开头的债权人参考号。二维码中的金额即账单总额。',
      },
      {
        q: '明细行很多时会怎样？',
        a: '账单会延续到后续页面，并重复显示表头。付款部分占最后一页底部的 105 mm；如果没有足够空间，则会单独放在新的一页上。',
      },
      {
        q: '我的信息或客户的信息会被发送到别处吗？',
        a: '不会。PDF 在您的浏览器中计算生成，不会发送任何内容。如果您勾选“在此设备上记住我的联系信息”，您的信息、IBAN 和增值税号只会保存在此浏览器中；客户地址则从不保存。',
      },
    ],
    pl: [
      {
        q: 'Jak za darmo utworzyć szwajcarską fakturę z kodem QR?',
        a: 'Wpisz swoje dane i IBAN, adres klienta, numer faktury oraz pozycje, a następnie kliknij „Utwórz fakturę PDF”. Faktura i jej sekcja płatności QR tworzą jeden plik PDF do pobrania. Usługa jest darmowa i nie wymaga rejestracji.',
      },
      {
        q: 'Jak liczony jest VAT?',
        a: 'Ceny wpisuje się bez VAT. Każda pozycja ma stawkę: 8.1 %, 3.8 %, 2.6 % lub 0 %. VAT jest liczony osobno dla każdej stawki, od sumy pozycji z tą stawką, a następnie zaokrąglany do centyma. Jeśli nie jesteś płatnikiem VAT, odznacz „Płatnik VAT”: na fakturze pojawi się „Nie podlega VAT” i nie zostanie naliczony żaden VAT.',
      },
      {
        q: 'Jaki numer referencyjny pojawia się w sekcji płatności?',
        a: 'Wynika on z numeru faktury. Przy QR-IBAN jest to 27-cyfrowy numer referencyjny QR zbudowany z cyfr numeru faktury; przy zwykłym IBAN jest to numer referencyjny wierzyciela „RF”. Kwota w kodzie QR to suma faktury.',
      },
      {
        q: 'Co się dzieje, gdy faktura ma wiele pozycji?',
        a: 'Ciągnie się na kolejne strony, a nagłówek tabeli się powtarza. Sekcja płatności zajmuje dolne 105 mm ostatniej strony; jeśli brakuje miejsca, trafia na osobną stronę.',
      },
      {
        q: 'Czy moje dane lub dane moich klientów są dokądś wysyłane?',
        a: 'Nie. PDF jest obliczany w Twojej przeglądarce i nic nie jest wysyłane. Jeśli zaznaczysz „Zapisz moje dane na tym urządzeniu”, Twoje dane, IBAN i numer VAT zostaną zapamiętane tylko w tej przeglądarce; adresy klientów nigdy nie są zapisywane.',
      },
    ],
    tr: [
      {
        q: 'QR faturalı bir İsviçre faturasını ücretsiz nasıl oluştururum?',
        a: 'Bilgilerinizi ve IBAN’ınızı, müşterinin adresini, fatura numarasını ve kalemleri doldurun, ardından “PDF faturayı oluştur” düğmesine tıklayın. Fatura ve QR ödeme bölümü, indirebileceğiniz tek bir PDF olur. Ücretsizdir ve kayıt gerektirmez.',
      },
      {
        q: 'KDV nasıl hesaplanır?',
        a: 'Fiyatlar KDV hariç girilir. Her kalemin bir oranı vardır: %8.1, %3.8, %2.6 veya %0. KDV, her oran için o orandaki kalemlerin toplamı üzerinden hesaplanır, sonra santime yuvarlanır. KDV mükellefi değilseniz “KDV mükellefi” kutusunun işaretini kaldırın: faturada “KDV’ye tabi değildir” yazar ve KDV eklenmez.',
      },
      {
        q: 'Ödeme bölümünde hangi referans görünür?',
        a: 'Fatura numarasından türetilir. QR-IBAN ile numaranın rakamlarından oluşan 27 haneli bir QR referansıdır; sıradan bir IBAN ile “RF” alacaklı referansıdır. QR koddaki tutar, faturanın toplamıdır.',
      },
      {
        q: 'Faturada çok kalem varsa ne olur?',
        a: 'Sonraki sayfalarda devam eder ve tablo başlığı tekrarlanır. Ödeme bölümü son sayfanın alt 105 mm’sini kaplar; yer kalmadıysa kendi sayfasına geçer.',
      },
      {
        q: 'Bilgilerim veya müşterilerimin bilgileri bir yere gönderiliyor mu?',
        a: 'Hayır. PDF tarayıcınızda hesaplanır ve hiçbir şey gönderilmez. “Verilerimi bu cihazda sakla” seçeneğini işaretlerseniz bilgileriniz, IBAN’ınız ve KDV numaranız yalnızca bu tarayıcıda saklanır; müşteri adresleri hiçbir zaman saklanmaz.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara membuat faktur Swiss dengan QR-bill secara gratis?',
        a: 'Isi data dan IBAN Anda, alamat pelanggan, nomor faktur, dan item, lalu klik “Buat faktur PDF”. Faktur beserta bagian pembayaran QR-nya menjadi satu PDF untuk diunduh. Gratis dan tanpa pendaftaran.',
      },
      {
        q: 'Bagaimana PPN dihitung?',
        a: 'Harga dimasukkan tanpa PPN. Setiap baris memiliki tarif: 8.1 %, 3.8 %, 2.6 % atau 0 %. PPN dihitung per tarif, dari jumlah baris dengan tarif tersebut, lalu dibulatkan ke sentim. Jika Anda tidak terdaftar PPN, hapus centang “Terdaftar PPN”: faktur akan bertuliskan “Tidak dikenai PPN” dan tidak ada PPN yang ditambahkan.',
      },
      {
        q: 'Referensi apa yang tampil di bagian pembayaran?',
        a: 'Referensi diturunkan dari nomor faktur. Dengan QR-IBAN, referensinya berupa referensi QR 27 digit yang dibentuk dari angka pada nomor faktur; dengan IBAN biasa, referensinya berupa referensi kreditor “RF”. Jumlah dalam kode QR adalah total faktur.',
      },
      {
        q: 'Apa yang terjadi jika faktur memiliki banyak baris?',
        a: 'Tabel berlanjut ke halaman berikutnya, dengan judul kolom diulang. Bagian pembayaran menempati 105 mm di bagian bawah halaman terakhir; jika ruangnya tidak cukup, bagian itu ditempatkan di halaman baru tersendiri.',
      },
      {
        q: 'Apakah data saya atau data pelanggan saya dikirim ke suatu tempat?',
        a: 'Tidak. PDF dihitung di browser Anda dan tidak ada yang dikirim. Jika Anda mencentang “Simpan data saya di perangkat ini”, data, IBAN, dan nomor PPN Anda hanya disimpan di browser ini; alamat pelanggan tidak pernah disimpan.',
      },
    ],
    nl: [
      {
        q: 'Hoe maak ik gratis een Zwitserse factuur met QR-factuur?',
        a: 'Vul uw gegevens en IBAN in, het adres van de klant, het factuurnummer en de regels, en klik op “PDF-factuur maken”. De factuur en het QR-betalingsgedeelte vormen samen één PDF om te downloaden. Het is gratis en vereist geen account.',
      },
      {
        q: 'Hoe wordt de btw berekend?',
        a: 'Prijzen voert u in zonder btw. Elke regel heeft een tarief: 8.1 %, 3.8 %, 2.6 % of 0 %. De btw wordt per tarief berekend over de som van de regels met dat tarief en daarna afgerond op de rappen. Bent u niet btw-plichtig, schakel dan “Btw-plichtig” uit: de factuur vermeldt “Niet btw-plichtig” en er wordt geen btw toegevoegd.',
      },
      {
        q: 'Welke referentie staat in het betalingsgedeelte?',
        a: 'Die wordt afgeleid van het factuurnummer. Met een QR-IBAN is het een QR-referentie van 27 cijfers, opgebouwd uit de cijfers van het nummer; met een gewone IBAN is het een crediteurreferentie “RF”. Het bedrag in de QR-code is het factuurtotaal.',
      },
      {
        q: 'Wat gebeurt er als de factuur veel regels heeft?',
        a: 'Ze loopt door op de volgende pagina’s, met herhaling van de tabelkop. Het betalingsgedeelte neemt de onderste 105 mm van de laatste pagina in beslag; is er geen ruimte meer, dan komt het op een eigen pagina.',
      },
      {
        q: 'Worden mijn gegevens of die van mijn klanten ergens naartoe gestuurd?',
        a: 'Nee. De PDF wordt in uw browser berekend en er wordt niets verzonden. Als u “Mijn gegevens op dit apparaat onthouden” aanvinkt, blijven uw gegevens, IBAN en btw-nummer alleen in deze browser bewaard; adressen van klanten worden nooit bewaard.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để tạo hóa đơn Thụy Sĩ có QR-bill miễn phí?',
        a: 'Nhập thông tin và IBAN của bạn, địa chỉ khách hàng, số hóa đơn và các khoản mục, rồi nhấp “Tạo hóa đơn PDF”. Hóa đơn và phần thanh toán QR của nó nằm trong một tệp PDF duy nhất để tải về. Dịch vụ miễn phí và không cần đăng ký.',
      },
      {
        q: 'VAT được tính như thế nào?',
        a: 'Giá được nhập chưa gồm VAT. Mỗi dòng có một mức thuế suất: 8.1 %, 3.8 %, 2.6 % hoặc 0 %. VAT được tính riêng cho từng mức, trên tổng các dòng cùng mức đó, rồi làm tròn đến centime. Nếu bạn không đăng ký VAT, hãy bỏ chọn “Có đăng ký VAT”: hóa đơn sẽ ghi “Không chịu VAT” và không cộng thêm VAT.',
      },
      {
        q: 'Phần thanh toán hiển thị tham chiếu nào?',
        a: 'Tham chiếu được tạo từ số hóa đơn. Với QR-IBAN, đó là tham chiếu QR gồm 27 chữ số lấy từ các chữ số của số hóa đơn; với IBAN thông thường, đó là tham chiếu chủ nợ “RF”. Số tiền trong mã QR là tổng của hóa đơn.',
      },
      {
        q: 'Điều gì xảy ra nếu hóa đơn có nhiều dòng?',
        a: 'Bảng sẽ tiếp tục sang các trang sau, với dòng tiêu đề được lặp lại. Phần thanh toán chiếm 105 mm ở cuối trang cuối cùng; nếu không còn chỗ, nó được đặt sang một trang mới riêng.',
      },
      {
        q: 'Thông tin của tôi hoặc của khách hàng có bị gửi đi đâu không?',
        a: 'Không. Tệp PDF được tính toán trong trình duyệt của bạn và không có gì được gửi đi. Nếu bạn chọn “Lưu thông tin của tôi trên thiết bị này”, thông tin, IBAN và mã số VAT của bạn chỉ được lưu trong trình duyệt này; địa chỉ khách hàng thì không bao giờ được lưu.',
      },
    ],
  },
}
