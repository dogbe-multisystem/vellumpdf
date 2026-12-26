import type { StepsParOutil } from './toolsteps-types'
/**
 * Modes d'emploi, fichier 9 : creer-facture
 * — ajouté le 09.12.2026. Voir `toolsteps-types.ts` pour la règle de rédaction.
 */
export const toolSteps9: StepsParOutil = {
  'creer-facture': {
    fr: {
      titre: 'Comment créer une facture suisse avec QR-facture, étape par étape',
      intro:
        'La facture et sa section paiement QR sont calculées dans votre navigateur ; rien n’est envoyé.',
      steps: [
        {
          titre: 'Indiquez vos coordonnées et votre compte',
          texte:
            'Nom, rue, numéro, NPA, localité et pays, puis l’IBAN ou le QR-IBAN. Laissez « Assujetti à la TVA » coché si vous l’êtes, et ajoutez votre numéro TVA.',
        },
        {
          titre: 'Indiquez le client et la facture',
          texte:
            'Son nom et son adresse, puis le numéro de facture, la date et le délai de paiement en jours.',
        },
        {
          titre: 'Ajoutez les prestations',
          texte:
            'Une ligne par prestation : description, quantité, prix unitaire hors TVA et taux de TVA. « Ajouter une ligne » en crée une autre ; le sous-total, la TVA et le total se mettent à jour pendant la saisie.',
        },
        {
          titre: 'Cliquez sur « Créer la facture PDF »',
          texte:
            'Choisissez avant la monnaie, la langue de la facture et les lignes de découpe. Si un champ manque ou ne respecte pas la norme, la liste des corrections s’affiche.',
        },
      ],
      note:
        'Avant un premier envoi en nombre, scannez la section paiement avec l’application de votre banque : c’est le contrôle qui fait foi.',
    },
    de: {
      titre: 'Schweizer Rechnung mit QR-Rechnung erstellen, Schritt für Schritt',
      intro:
        'Rechnung und QR-Zahlteil werden in Ihrem Browser berechnet; nichts wird gesendet.',
      steps: [
        {
          titre: 'Geben Sie Ihre Angaben und Ihr Konto ein',
          texte:
            'Name, Strasse, Nummer, PLZ, Ort und Land, dann die IBAN oder QR-IBAN. Lassen Sie «Mehrwertsteuerpflichtig» angekreuzt, wenn Sie es sind, und ergänzen Sie Ihre MWST-Nummer.',
        },
        {
          titre: 'Geben Sie den Kunden und die Rechnung an',
          texte:
            'Seinen Namen und seine Adresse, dann Rechnungsnummer, Datum und Zahlungsfrist in Tagen.',
        },
        {
          titre: 'Erfassen Sie die Leistungen',
          texte:
            'Eine Zeile pro Leistung: Beschreibung, Menge, Einzelpreis ohne MWST und MWST-Satz. «Zeile hinzufügen» legt eine weitere an; Zwischentotal, MWST und Total werden während der Eingabe aktualisiert.',
        },
        {
          titre: 'Klicken Sie auf «Rechnung als PDF erstellen»',
          texte:
            'Wählen Sie vorher Währung, Sprache der Rechnung und Trennlinien. Fehlt ein Feld oder entspricht es nicht der Norm, erscheint die Liste der Korrekturen.',
        },
      ],
      note:
        'Scannen Sie vor einem ersten Massenversand den Zahlteil mit der App Ihrer Bank: Diese Prüfung ist massgebend.',
    },
    it: {
      titre: 'Come creare una fattura svizzera con QR-fattura, passo dopo passo',
      intro:
        'La fattura e la sezione pagamento QR sono calcolate nel Suo browser; nulla viene inviato.',
      steps: [
        {
          titre: 'Indichi i Suoi dati e il Suo conto',
          texte:
            'Nome, via, numero, NPA, località e paese, poi l’IBAN o il QR-IBAN. Lasci spuntato «Assoggettato all’IVA» se lo è, e aggiunga il Suo numero IVA.',
        },
        {
          titre: 'Indichi il cliente e la fattura',
          texte:
            'Il suo nome e il suo indirizzo, poi il numero di fattura, la data e il termine di pagamento in giorni.',
        },
        {
          titre: 'Aggiunga le prestazioni',
          texte:
            'Una riga per prestazione: descrizione, quantità, prezzo unitario IVA esclusa e aliquota IVA. «Aggiungere una riga» ne crea un’altra; subtotale, IVA e totale si aggiornano durante l’inserimento.',
        },
        {
          titre: 'Clicchi su «Creare la fattura PDF»',
          texte:
            'Scelga prima la moneta, la lingua della fattura e le linee di taglio. Se un campo manca o non rispetta la norma, appare l’elenco delle correzioni.',
        },
      ],
      note:
        'Prima di un primo invio in serie, scansioni la sezione pagamento con l’app della Sua banca: è il controllo che fa fede.',
    },
    en: {
      titre: 'How to create a Swiss invoice with a QR-bill, step by step',
      intro:
        'The invoice and its QR payment part are calculated in your browser; nothing is sent.',
      steps: [
        {
          titre: 'Enter your details and account',
          texte:
            'Name, street, number, postcode, town and country, then the IBAN or QR-IBAN. Leave “Registered for VAT” ticked if you are, and add your VAT number.',
        },
        {
          titre: 'Enter the customer and the invoice',
          texte:
            'Their name and address, then the invoice number, the date and the payment terms in days.',
        },
        {
          titre: 'Add the items',
          texte:
            'One line per item: description, quantity, unit price excluding VAT and VAT rate. “Add a line” creates another; the subtotal, VAT and total update as you type.',
        },
        {
          titre: 'Click “Create the PDF invoice”',
          texte:
            'First choose the currency, the invoice language and the cutting lines. If a field is missing or does not meet the standard, the list of corrections appears.',
        },
      ],
      note:
        'Before a first bulk mailing, scan the payment part with your bank’s app: that is the check that counts.',
    },
    es: {
      titre: 'Cómo crear una factura suiza con factura QR, paso a paso',
      intro:
        'La factura y su sección de pago QR se calculan en su navegador; no se envía nada.',
      steps: [
        {
          titre: 'Introduzca sus datos y su cuenta',
          texte:
            'Nombre, calle, número, código postal, localidad y país, y después el IBAN o QR-IBAN. Deje marcado «Sujeto a IVA» si lo está, y añada su número de IVA.',
        },
        {
          titre: 'Introduzca el cliente y la factura',
          texte:
            'Su nombre y dirección, y después el número de factura, la fecha y el plazo de pago en días.',
        },
        {
          titre: 'Añada las líneas',
          texte:
            'Una línea por concepto: descripción, cantidad, precio unitario sin IVA y tipo de IVA. «Añadir una línea» crea otra; el subtotal, el IVA y el total se actualizan mientras escribe.',
        },
        {
          titre: 'Pulse «Crear la factura PDF»',
          texte:
            'Antes elija la moneda, el idioma de la factura y las líneas de corte. Si falta un campo o no cumple la norma, aparece la lista de correcciones.',
        },
      ],
      note:
        'Antes de un primer envío masivo, escanee la sección de pago con la app de su banco: esa es la comprobación que cuenta.',
    },
    pt: {
      titre: 'Como criar uma fatura suíça com fatura QR, passo a passo',
      intro:
        'A fatura e a sua secção de pagamento QR são calculadas no seu navegador; nada é enviado.',
      steps: [
        {
          titre: 'Introduza os seus dados e a sua conta',
          texte:
            'Nome, rua, número, código postal, localidade e país, e depois o IBAN ou QR-IBAN. Deixe «Sujeito a IVA» marcado se o estiver, e acrescente o seu número de IVA.',
        },
        {
          titre: 'Introduza o cliente e a fatura',
          texte:
            'O nome e a morada do cliente, e depois o número da fatura, a data e o prazo de pagamento em dias.',
        },
        {
          titre: 'Acrescente as linhas',
          texte:
            'Uma linha por item: descrição, quantidade, preço unitário sem IVA e taxa de IVA. «Acrescentar uma linha» cria outra; o subtotal, o IVA e o total atualizam-se à medida que escreve.',
        },
        {
          titre: 'Clique em «Criar a fatura PDF»',
          texte:
            'Escolha primeiro a moeda, o idioma da fatura e as linhas de corte. Se faltar um campo ou se não cumprir a norma, aparece a lista de correções.',
        },
      ],
      note:
        'Antes de um primeiro envio em massa, leia a secção de pagamento com a aplicação do seu banco: é essa a verificação que conta.',
    },
    hi: {
      titre: 'QR-बिल के साथ स्विस इनवॉइस कैसे बनाएँ, क़दम दर क़दम',
      intro:
        'इनवॉइस और उसका QR भुगतान भाग आपके ब्राउज़र में बनते हैं; कुछ भी नहीं भेजा जाता।',
      steps: [
        {
          titre: 'अपना विवरण और खाता भरें',
          texte:
            'नाम, सड़क, नंबर, पिन कोड, शहर और देश, फिर IBAN या QR-IBAN। अगर आप VAT में पंजीकृत हैं तो “VAT में पंजीकृत” पर निशान रहने दें और अपना VAT नंबर जोड़ें।',
        },
        {
          titre: 'ग्राहक और इनवॉइस भरें',
          texte:
            'उनका नाम और पता, फिर इनवॉइस नंबर, तारीख़ और भुगतान की अवधि दिनों में।',
        },
        {
          titre: 'आइटम जोड़ें',
          texte:
            'हर आइटम के लिए एक पंक्ति: विवरण, मात्रा, VAT के बिना इकाई मूल्य और VAT दर। “पंक्ति जोड़ें” एक और पंक्ति बनाता है; उप-कुल, VAT और कुल टाइप करते ही बदलते रहते हैं।',
        },
        {
          titre: '“PDF इनवॉइस बनाएँ” पर क्लिक करें',
          texte:
            'पहले मुद्रा, इनवॉइस की भाषा और कटाई की रेखाएँ चुनें। अगर कोई फ़ील्ड खाली है या मानक के अनुरूप नहीं है, तो सुधारों की सूची दिखाई देगी।',
        },
      ],
      note:
        'पहली बार थोक में भेजने से पहले भुगतान भाग को अपने बैंक के ऐप से स्कैन करें: असली जाँच वही है।',
    },
    ar: {
      titre: 'كيف تنشئ فاتورة سويسرية مع فاتورة QR، خطوة بخطوة',
      intro:
        'تُحسب الفاتورة وقسم الدفع QR في متصفحك، ولا يُرسل أي شيء.',
      steps: [
        {
          titre: 'أدخل بياناتك وحسابك',
          texte:
            'الاسم والشارع والرقم والرمز البريدي والبلدة والبلد، ثم IBAN أو QR-IBAN. أبقِ «خاضع لضريبة القيمة المضافة» محدَّدًا إذا كنت مسجَّلًا، وأضف رقمك الضريبي.',
        },
        {
          titre: 'أدخل بيانات العميل والفاتورة',
          texte:
            'اسم العميل وعنوانه، ثم رقم الفاتورة وتاريخها ومهلة الدفع بالأيام.',
        },
        {
          titre: 'أضف البنود',
          texte:
            'سطر لكل بند: الوصف والكمية وسعر الوحدة دون الضريبة ونسبة الضريبة. يضيف «إضافة سطر» سطرًا آخر؛ ويتحدّث المجموع الفرعي والضريبة والإجمالي أثناء الكتابة.',
        },
        {
          titre: 'انقر «إنشاء فاتورة PDF»',
          texte:
            'اختر أولًا العملة ولغة الفاتورة وخطوط القص. إذا كان هناك حقل ناقص أو لا يستوفي المعيار، تظهر قائمة التصحيحات.',
        },
      ],
      note:
        'قبل أول إرسال بالجملة، امسح قسم الدفع بتطبيق مصرفك: فهذا هو الفحص الذي يُعتدّ به.',
    },
    th: {
      titre: 'วิธีสร้างใบแจ้งหนี้สวิสพร้อม QR-bill ทีละขั้นตอน',
      intro:
        'ใบแจ้งหนี้และส่วนการชำระเงิน QR ถูกคำนวณในเบราว์เซอร์ของคุณ ไม่มีการส่งข้อมูลใดออกไป',
      steps: [
        {
          titre: 'กรอกข้อมูลและบัญชีของคุณ',
          texte:
            'ชื่อ ถนน เลขที่ รหัสไปรษณีย์ ท้องถิ่น และประเทศ แล้วจึงกรอก IBAN หรือ QR-IBAN หากคุณจดทะเบียนภาษีมูลค่าเพิ่ม ให้เลือก “จดทะเบียนภาษีมูลค่าเพิ่ม” ไว้ และกรอกหมายเลขภาษีมูลค่าเพิ่ม',
        },
        {
          titre: 'กรอกข้อมูลลูกค้าและใบแจ้งหนี้',
          texte:
            'ชื่อและที่อยู่ของลูกค้า แล้วจึงกรอกเลขที่ใบแจ้งหนี้ วันที่ และกำหนดชำระเงินเป็นจำนวนวัน',
        },
        {
          titre: 'เพิ่มรายการ',
          texte:
            'หนึ่งบรรทัดต่อหนึ่งรายการ ได้แก่ คำอธิบาย จำนวน ราคาต่อหน่วยไม่รวมภาษีมูลค่าเพิ่ม และอัตราภาษี คลิก “เพิ่มบรรทัด” เพื่อเพิ่มอีกบรรทัด ยอดรวมย่อย ภาษี และยอดรวมจะอัปเดตทันทีที่คุณพิมพ์',
        },
        {
          titre: 'คลิก “สร้างใบแจ้งหนี้ PDF”',
          texte:
            'เลือกสกุลเงิน ภาษาของใบแจ้งหนี้ และเส้นตัดก่อน หากมีช่องที่ยังไม่ได้กรอกหรือไม่เป็นไปตามมาตรฐาน รายการที่ต้องแก้ไขจะปรากฏขึ้น',
        },
      ],
      note:
        'ก่อนส่งใบแจ้งหนี้จำนวนมากเป็นครั้งแรก ให้ลองสแกนส่วนการชำระเงินด้วยแอปของธนาคาร นี่คือการตรวจสอบที่เชื่อถือได้ที่สุด',
    },
    ja: {
      titre: 'QR請求書付きのスイスの請求書を作成する手順',
      intro:
        '請求書とQR支払部は、お使いのブラウザー内で作成されます。何も送信されません。',
      steps: [
        {
          titre: 'ご自身の情報と口座を入力する',
          texte:
            '氏名、通り、番地、郵便番号、市区町村、国を入力し、続けてIBANまたはQR-IBANを入力します。登録事業者の場合は「消費税の登録事業者」にチェックを入れたままにし、消費税番号を入力してください。',
        },
        {
          titre: 'お客様と請求書の情報を入力する',
          texte:
            'お客様の氏名と住所、続けて請求書番号、日付、支払期限（日数）を入力します。',
        },
        {
          titre: '明細を追加する',
          texte:
            '1項目につき1行で、内容、数量、消費税抜きの単価、消費税率を入力します。「行を追加」で行が増え、小計、消費税、合計は入力に合わせて更新されます。',
        },
        {
          titre: '「PDF請求書を作成」をクリックする',
          texte:
            '先に、通貨、請求書の言語、切り取り線を選んでください。未入力の項目や、規格に合わない項目がある場合は、修正が必要な点が一覧で表示されます。',
        },
      ],
      note:
        '初めてまとめて送る前に、銀行のアプリで支払部を読み取ってみてください。いちばん確かな確認方法です。',
    },
    uk: {
      titre: 'Як створити швейцарський рахунок із QR-рахунком: крок за кроком',
      intro:
        'Рахунок і його платіжна частина з QR-кодом обчислюються у Вашому браузері; нічого не надсилається.',
      steps: [
        {
          titre: 'Введіть свої дані та рахунок',
          texte:
            'Імʼя, вулиця, номер, поштовий індекс, населений пункт і країна, потім IBAN або QR-IBAN. Залиште позначку «Платник ПДВ», якщо Ви є платником, і вкажіть свій номер ПДВ.',
        },
        {
          titre: 'Введіть клієнта й дані рахунку',
          texte:
            'Імʼя та адреса клієнта, потім номер рахунку, дата і строк оплати в днях.',
        },
        {
          titre: 'Додайте позиції',
          texte:
            'Один рядок на позицію: опис, кількість, ціна за одиницю без ПДВ і ставка ПДВ. Кнопка «Додати рядок» створює новий; проміжний підсумок, ПДВ і підсумок оновлюються під час введення.',
        },
        {
          titre: 'Натисніть «Створити PDF-рахунок»',
          texte:
            'Спершу виберіть валюту, мову рахунку й лінії розрізання. Якщо поле не заповнено або не відповідає стандарту, зʼявиться список виправлень.',
        },
      ],
      note:
        'Перед першою масовою розсилкою відскануйте платіжну частину застосунком Вашого банку: саме ця перевірка має значення.',
    },
    ko: {
      titre: 'QR 청구서가 포함된 스위스 청구서를 만드는 방법, 단계별 안내',
      intro:
        '청구서와 QR 결제 부분은 브라우저 안에서 계산되며 아무것도 전송되지 않습니다.',
      steps: [
        {
          titre: '본인 정보와 계좌 입력하기',
          texte:
            '이름, 도로명, 번호, 우편번호, 지역, 국가를 입력한 다음 IBAN 또는 QR-IBAN을 입력하세요. 부가세 등록 사업자라면 “부가세 등록 사업자”를 선택한 상태로 두고 부가세 번호를 입력하세요.',
        },
        {
          titre: '고객과 청구서 정보 입력하기',
          texte:
            '고객의 이름과 주소를 입력한 다음 청구서 번호, 날짜, 결제 기한(일 수)을 입력하세요.',
        },
        {
          titre: '항목 추가하기',
          texte:
            '항목마다 한 줄씩 설명, 수량, 부가세 별도 단가, 부가세율을 입력하세요. “줄 추가”를 누르면 줄이 하나 더 생기며, 소계, 부가세, 합계는 입력하는 대로 갱신됩니다.',
        },
        {
          titre: '“PDF 청구서 만들기” 누르기',
          texte:
            '먼저 통화, 청구서 언어, 절취선을 선택하세요. 비어 있거나 표준에 맞지 않는 입력란이 있으면 고쳐야 할 내용이 목록으로 나타납니다.',
        },
      ],
      note:
        '처음 여러 건을 보내기 전에 은행 앱으로 결제 부분을 스캔해 보세요. 가장 확실한 확인 방법입니다.',
    },
    ru: {
      titre: 'Как создать швейцарский счёт с QR-счётом: шаг за шагом',
      intro:
        'Счёт и его платёжная часть с QR-кодом рассчитываются в вашем браузере; ничего не отправляется.',
      steps: [
        {
          titre: 'Введите свои данные и счёт',
          texte:
            'Имя, улица, номер дома, индекс, город и страна, затем IBAN или QR-IBAN. Оставьте отметку «Плательщик НДС», если вы им являетесь, и укажите свой номер НДС.',
        },
        {
          titre: 'Введите клиента и данные счёта',
          texte:
            'Имя и адрес клиента, затем номер счёта, дату и срок оплаты в днях.',
        },
        {
          titre: 'Добавьте позиции',
          texte:
            'Одна строка на позицию: описание, количество, цена за единицу без НДС и ставка НДС. Кнопка «Добавить строку» создаёт новую; промежуточный итог, НДС и итог обновляются по мере ввода.',
        },
        {
          titre: 'Нажмите «Создать PDF-счёт»',
          texte:
            'Сначала выберите валюту, язык счёта и линии отреза. Если поле не заполнено или не соответствует стандарту, появится список исправлений.',
        },
      ],
      note:
        'Перед первой массовой рассылкой отсканируйте платёжную часть приложением вашего банка: именно эта проверка имеет значение.',
    },
    zh: {
      titre: '如何创建带 QR 账单的瑞士发票，分步说明',
      intro:
        '账单和 QR 付款部分都在您的浏览器中计算，不会发送任何内容。',
      steps: [
        {
          titre: '输入您的信息和账户',
          texte:
            '姓名、街道、门牌号、邮政编码、城市和国家，然后是 IBAN 或 QR-IBAN。如果您已登记增值税，请保持“已登记增值税”处于勾选状态，并填写增值税号。',
        },
        {
          titre: '输入客户和账单信息',
          texte:
            '客户的姓名和地址，然后是账单编号、日期和付款期限（天数）。',
        },
        {
          titre: '添加明细',
          texte:
            '每项一行：描述、数量、不含增值税的单价和增值税税率。点击“添加一行”可新增一行；小计、增值税和总额会随着输入实时更新。',
        },
        {
          titre: '点击“创建 PDF 账单”',
          texte:
            '请先选择币种、账单语言和裁切线。如果有字段缺失或不符合标准，会显示需要更正的列表。',
        },
      ],
      note:
        '在首次大批量寄出之前，请用您银行的 App 扫描付款部分：这才是真正管用的检查。',
    },
    pl: {
      titre: 'Jak utworzyć szwajcarską fakturę z kodem QR, krok po kroku',
      intro:
        'Faktura i jej sekcja płatności QR są obliczane w Twojej przeglądarce; nic nie jest wysyłane.',
      steps: [
        {
          titre: 'Wpisz swoje dane i konto',
          texte:
            'Imię i nazwisko lub nazwa firmy, ulica, numer, kod pocztowy, miejscowość i kraj, a potem IBAN lub QR-IBAN. Zostaw zaznaczone „Płatnik VAT”, jeśli nim jesteś, i dodaj swój numer VAT.',
        },
        {
          titre: 'Wpisz klienta i fakturę',
          texte:
            'Nazwę i adres klienta, potem numer faktury, datę i termin płatności w dniach.',
        },
        {
          titre: 'Dodaj pozycje',
          texte:
            'Jedna linia na pozycję: opis, ilość, cena jednostkowa bez VAT i stawka VAT. „Dodaj pozycję” tworzy kolejną; suma częściowa, VAT i suma końcowa aktualizują się podczas pisania.',
        },
        {
          titre: 'Kliknij „Utwórz fakturę PDF”',
          texte:
            'Najpierw wybierz walutę, język faktury i linie cięcia. Jeśli brakuje pola lub nie spełnia ono normy, pojawi się lista poprawek.',
        },
      ],
      note:
        'Przed pierwszą masową wysyłką zeskanuj sekcję płatności aplikacją swojego banku: to ta kontrola się liczy.',
    },
    tr: {
      titre: 'QR faturalı İsviçre faturası nasıl oluşturulur, adım adım',
      intro:
        'Fatura ve QR ödeme bölümü tarayıcınızda hesaplanır; hiçbir şey gönderilmez.',
      steps: [
        {
          titre: 'Bilgilerinizi ve hesabınızı girin',
          texte:
            'Ad veya unvan, cadde, numara, posta kodu, şehir ve ülke; ardından IBAN veya QR-IBAN. KDV mükellefiyseniz “KDV mükellefi” işaretli kalsın ve KDV numaranızı ekleyin.',
        },
        {
          titre: 'Müşteriyi ve faturayı girin',
          texte:
            'Müşterinin adı ve adresi, ardından fatura numarası, tarih ve gün olarak ödeme süresi.',
        },
        {
          titre: 'Kalemleri ekleyin',
          texte:
            'Her kalem için bir satır: açıklama, miktar, KDV hariç birim fiyat ve KDV oranı. “Satır ekle” yeni bir satır açar; ara toplam, KDV ve toplam siz yazdıkça güncellenir.',
        },
        {
          titre: '“PDF faturayı oluştur” düğmesine tıklayın',
          texte:
            'Önce para birimini, faturanın dilini ve kesim çizgilerini seçin. Bir alan eksikse veya standarda uymuyorsa düzeltme listesi görünür.',
        },
      ],
      note:
        'İlk toplu gönderimden önce ödeme bölümünü bankanızın uygulamasıyla okutun: geçerli olan kontrol budur.',
    },
    id: {
      titre: 'Cara membuat faktur Swiss dengan QR-bill, langkah demi langkah',
      intro:
        'Faktur dan bagian pembayaran QR-nya dihitung di browser Anda; tidak ada yang dikirim.',
      steps: [
        {
          titre: 'Isi data dan rekening Anda',
          texte:
            'Nama, jalan, nomor, kode pos, kota, dan negara, lalu IBAN atau QR-IBAN. Biarkan “Terdaftar PPN” tercentang jika Anda terdaftar, dan isi nomor PPN Anda.',
        },
        {
          titre: 'Isi data pelanggan dan faktur',
          texte:
            'Nama dan alamat pelanggan, lalu nomor faktur, tanggal, dan batas waktu pembayaran dalam hari.',
        },
        {
          titre: 'Tambahkan item',
          texte:
            'Satu baris per item: deskripsi, jumlah, harga satuan tanpa PPN, dan tarif PPN. “Tambah baris” membuat baris lain; subtotal, PPN, dan total diperbarui saat Anda mengetik.',
        },
        {
          titre: 'Klik “Buat faktur PDF”',
          texte:
            'Pilih dulu mata uang, bahasa faktur, dan garis potong. Jika ada kolom yang belum diisi atau tidak memenuhi standar, daftar perbaikan akan muncul.',
        },
      ],
      note:
        'Sebelum pengiriman massal pertama, pindai bagian pembayaran dengan aplikasi bank Anda: itulah pemeriksaan yang menentukan.',
    },
    nl: {
      titre: 'Zo maakt u een Zwitserse factuur met QR-factuur, stap voor stap',
      intro:
        'De factuur en het QR-betalingsgedeelte worden in uw browser berekend; er wordt niets verzonden.',
      steps: [
        {
          titre: 'Vul uw gegevens en rekening in',
          texte:
            'Naam, straat, nummer, postcode, plaats en land, en daarna de IBAN of QR-IBAN. Laat “Btw-plichtig” aangevinkt als dat voor u geldt en voeg uw btw-nummer toe.',
        },
        {
          titre: 'Vul de klant en de factuur in',
          texte:
            'Naam en adres van de klant, daarna het factuurnummer, de datum en de betalingstermijn in dagen.',
        },
        {
          titre: 'Voeg de regels toe',
          texte:
            'Eén regel per onderdeel: omschrijving, aantal, eenheidsprijs excl. btw en btw-tarief. Met “Regel toevoegen” maakt u een nieuwe regel; subtotaal, btw en totaal worden bijgewerkt terwijl u typt.',
        },
        {
          titre: 'Klik op “PDF-factuur maken”',
          texte:
            'Kies eerst de valuta, de taal van de factuur en de snijlijnen. Ontbreekt er een veld of voldoet iets niet aan de norm, dan verschijnt de lijst met correcties.',
        },
      ],
      note:
        'Scan het betalingsgedeelte vóór een eerste massale verzending met de app van uw bank: die controle telt.',
    },
    vi: {
      titre: 'Cách tạo hóa đơn Thụy Sĩ có QR-bill, từng bước',
      intro:
        'Hóa đơn và phần thanh toán QR của nó được tính toán trong trình duyệt của bạn; không có gì được gửi đi.',
      steps: [
        {
          titre: 'Nhập thông tin và tài khoản của bạn',
          texte:
            'Tên, đường, số nhà, mã bưu chính, địa phương và quốc gia, sau đó là IBAN hoặc QR-IBAN. Giữ nguyên dấu chọn “Có đăng ký VAT” nếu bạn thuộc diện này, và nhập mã số VAT của bạn.',
        },
        {
          titre: 'Nhập khách hàng và hóa đơn',
          texte:
            'Tên và địa chỉ khách hàng, sau đó là số hóa đơn, ngày lập và thời hạn thanh toán tính bằng ngày.',
        },
        {
          titre: 'Thêm các khoản mục',
          texte:
            'Mỗi khoản mục một dòng: mô tả, số lượng, đơn giá chưa gồm VAT và thuế suất VAT. “Thêm một dòng” tạo thêm dòng mới; tạm tính, VAT và tổng cập nhật ngay khi bạn nhập.',
        },
        {
          titre: 'Nhấp “Tạo hóa đơn PDF”',
          texte:
            'Trước tiên hãy chọn đơn vị tiền tệ, ngôn ngữ hóa đơn và các đường cắt. Nếu thiếu một trường hoặc trường đó không đạt chuẩn, danh sách các điểm cần sửa sẽ hiện ra.',
        },
      ],
      note:
        'Trước khi gửi hàng loạt lần đầu, hãy quét phần thanh toán bằng ứng dụng ngân hàng của bạn: đó mới là phép kiểm tra có giá trị.',
    },
  },
}
