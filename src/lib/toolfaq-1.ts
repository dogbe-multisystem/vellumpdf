import type { Lang } from './i18n'

export interface ToolFaqEntry {
  q: string
  a: string
}

export const toolFaq1: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  lire: {
    fr: [
      {
        q: 'Comment ouvrir un PDF en ligne sans l’envoyer sur un serveur ?',
        a: 'VellumPDF affiche le document directement dans votre navigateur : pages une à une, vignettes de navigation, zoom, rotation de l’affichage et recherche de texte. Le fichier reste sur votre appareil, il n’est ni téléversé ni stocké.',
      },
      {
        q: 'Peut-on ouvrir un PDF protégé par mot de passe avec ce lecteur ?',
        a: 'Oui : il suffit de saisir le mot de passe pour que le document s’affiche normalement. Le document d’origine peut ensuite être imprimé ou téléchargé tel quel, sans modification.',
      },
      {
        q: 'Cette visionneuse PDF en ligne est-elle vraiment gratuite ?',
        a: 'Oui, sans limite de taille ni de nombre d’ouvertures et sans compte à créer. L’affichage étant calculé par votre propre appareil, il n’y a aucun coût de serveur à répercuter sur l’utilisateur.',
      },
          {
        q: 'La recherche fonctionne-t-elle sur un PDF scanné ?',
        a: 'Non. La recherche s’appuie sur le texte présent dans le fichier, pas sur une reconnaissance de l’image. Sur un scan sans couche de texte, elle ne renvoie rien, même si le mot est bien visible à l’écran. Passez d’abord le document à la reconnaissance de caractères.',
      },
      {
        q: 'Le zoom et la rotation modifient-ils le fichier ?',
        a: 'Non, ce sont des réglages d’affichage. Le téléchargement et l’impression utilisent le fichier d’origine, inchangé. Pour faire pivoter un document pour de bon, il faut l’outil de rotation.',
      },
      {
        q: 'Combien d’essais pour un document protégé par mot de passe ?',
        a: 'Autant que nécessaire : la saisie peut être répétée sans limite, et le document ne s’ouvre qu’avec le mot de passe exact. Rien n’est envoyé nulle part pendant ces tentatives, puisque la lecture se fait dans votre navigateur.',
      },
    ],
    de: [
      {
        q: 'Wie öffne ich ein PDF online, ohne es auf einen Server hochzuladen?',
        a: 'VellumPDF zeigt das Dokument direkt in Ihrem Browser an: Seiten einzeln, Miniaturen zur Navigation, Zoom, Drehung der Ansicht und Textsuche. Die Datei bleibt auf Ihrem Gerät, sie wird weder hochgeladen noch gespeichert.',
      },
      {
        q: 'Kann ich mit diesem Betrachter ein passwortgeschütztes PDF öffnen?',
        a: 'Ja, nach Eingabe des Passworts wird das Dokument normal angezeigt. Das Originaldokument lässt sich anschliessend unverändert drucken oder herunterladen.',
      },
      {
        q: 'Ist dieser PDF-Betrachter wirklich kostenlos?',
        a: 'Ja, ohne Grössenbeschränkung, ohne Limit bei der Anzahl Öffnungen und ohne Konto. Da die Darstellung von Ihrem eigenen Gerät berechnet wird, entstehen keine Serverkosten, die weitergegeben werden müssten.',
      },
          {
        q: 'Funktioniert die Suche bei einem gescannten PDF?',
        a: 'Nein. Die Suche stützt sich auf den in der Datei vorhandenen Text, nicht auf eine Bilderkennung. Bei einem Scan ohne Textebene liefert sie nichts, auch wenn das Wort gut sichtbar ist. Lassen Sie das Dokument zuerst durch die Texterkennung laufen.',
      },
      {
        q: 'Verändern Zoom und Drehung die Datei?',
        a: 'Nein, das sind Anzeigeeinstellungen. Herunterladen und Drucken verwenden die unveränderte Originaldatei. Um ein Dokument dauerhaft zu drehen, brauchen Sie das Werkzeug zum Drehen.',
      },
      {
        q: 'Wie viele Versuche hat man bei einem passwortgeschützten Dokument?',
        a: 'So viele wie nötig: Die Eingabe lässt sich unbegrenzt wiederholen, und das Dokument öffnet sich nur mit dem richtigen Passwort. Dabei wird nichts irgendwohin gesendet, denn das Lesen geschieht in Ihrem Browser.',
      },
    ],
    it: [
      {
        q: 'Come si apre un PDF online senza inviarlo a un server?',
        a: 'VellumPDF visualizza il documento direttamente nel Suo browser: pagine una per una, miniature per la navigazione, zoom, rotazione della visualizzazione e ricerca del testo. Il file resta sul Suo dispositivo, non viene caricato né conservato.',
      },
      {
        q: 'È possibile aprire un PDF protetto da password con questo visualizzatore?',
        a: 'Sì: basta inserire la password perché il documento venga visualizzato normalmente. Il documento originale può poi essere stampato o scaricato tale e quale, senza modifiche.',
      },
      {
        q: 'Questo visualizzatore PDF online è davvero gratuito?',
        a: 'Sì, senza limiti di dimensione né di numero di aperture e senza account da creare. Poiché la visualizzazione è calcolata dal Suo stesso dispositivo, non ci sono costi di server da ribaltare sull’utente.',
      },
          {
        q: 'La ricerca funziona su un PDF scansionato?',
        a: 'No. La ricerca si basa sul testo presente nel file, non su un riconoscimento dell’immagine. Su una scansione senza strato di testo non restituisce nulla, anche se la parola è ben visibile. Passi prima il documento al riconoscimento del testo.',
      },
      {
        q: 'Lo zoom e la rotazione modificano il file?',
        a: 'No, sono impostazioni di visualizzazione. Lo scaricamento e la stampa usano il file d’origine, invariato. Per ruotare un documento in modo definitivo serve lo strumento di rotazione.',
      },
      {
        q: 'Quanti tentativi per un documento protetto da password?',
        a: 'Quanti ne servono: l’inserimento può essere ripetuto senza limiti, e il documento si apre solo con la password esatta. Durante questi tentativi nulla viene inviato altrove, poiché la lettura avviene nel Suo browser.',
      },
    ],
    en: [
      {
        q: 'How do I open a PDF online without sending it to a server?',
        a: 'VellumPDF displays the document directly in your browser: pages one at a time, navigation thumbnails, zoom, view rotation and full-text search. The file stays on your device, never uploaded or stored.',
      },
      {
        q: 'Can this viewer open a password-protected PDF?',
        a: 'Yes, simply type the password and the document displays normally. The original file can then be printed or downloaded as is, unchanged.',
      },
      {
        q: 'Is this online PDF viewer really free?',
        a: 'Yes, with no size limit, no cap on how many times you open a file, and no account needed. Since display is computed by your own device, there is no server cost to pass on to you.',
      },
          {
        q: 'Does search work on a scanned PDF?',
        a: 'No. Search relies on the text present in the file, not on image recognition. On a scan with no text layer it returns nothing, even if the word is plainly visible. Run the document through text recognition first.',
      },
      {
        q: 'Do zoom and rotation change the file?',
        a: 'No, those are display settings. Downloading and printing use the original file, unchanged. To rotate a document for good, you need the rotation tool.',
      },
      {
        q: 'How many attempts on a password-protected document?',
        a: 'As many as needed: the entry can be repeated without limit, and the document only opens with the exact password. Nothing is sent anywhere during those attempts, since reading happens in your browser.',
      },
    ],
    es: [
      {
        q: '¿Cómo abrir un PDF en línea sin enviarlo a un servidor?',
        a: 'VellumPDF muestra el documento directamente en su navegador: páginas una a una, miniaturas de navegación, zoom, rotación de la vista y búsqueda de texto. El archivo permanece en su dispositivo, no se sube ni se almacena.',
      },
      {
        q: '¿Se puede abrir un PDF protegido con contraseña con este lector?',
        a: 'Sí: basta con introducir la contraseña para que el documento se muestre con normalidad. El documento original puede después imprimirse o descargarse tal cual, sin modificaciones.',
      },
      {
        q: '¿Este visor de PDF en línea es realmente gratuito?',
        a: 'Sí, sin límite de tamaño ni de número de aperturas y sin necesidad de crear una cuenta. Como la visualización la calcula su propio dispositivo, no hay ningún coste de servidor que repercutir en el usuario.',
      },
      {
        q: '¿La búsqueda funciona en un PDF escaneado?',
        a: 'No. La búsqueda se basa en el texto presente en el archivo, no en un reconocimiento de la imagen. En un escaneo sin capa de texto no devuelve nada, aunque la palabra sea perfectamente visible en pantalla. Pase primero el documento por el reconocimiento de caracteres.',
      },
      {
        q: '¿El zoom y la rotación modifican el archivo?',
        a: 'No, son ajustes de visualización. La descarga y la impresión utilizan el archivo original, sin cambios. Para rotar un documento de forma definitiva hace falta la herramienta de rotación.',
      },
      {
        q: '¿Cuántos intentos se permiten en un documento protegido con contraseña?',
        a: 'Los que hagan falta: la introducción puede repetirse sin límite, y el documento solo se abre con la contraseña exacta. Durante esos intentos no se envía nada a ningún sitio, ya que la lectura se realiza en su navegador.',
      },
    ],
    pt: [
      {
        q: 'Como abrir um PDF on-line sem enviá-lo a um servidor?',
        a: 'O VellumPDF exibe o documento diretamente no seu navegador: páginas uma a uma, miniaturas de navegação, zoom, rotação da visualização e busca de texto. O arquivo permanece no seu dispositivo, não é enviado nem armazenado.',
      },
      {
        q: 'Dá para abrir um PDF protegido por senha com este leitor?',
        a: 'Sim: basta digitar a senha para que o documento seja exibido normalmente. O documento original pode depois ser impresso ou baixado como está, sem alterações.',
      },
      {
        q: 'Este visualizador de PDF on-line é mesmo gratuito?',
        a: 'Sim, sem limite de tamanho nem de número de aberturas e sem precisar criar uma conta. Como a exibição é calculada pelo seu próprio dispositivo, não há nenhum custo de servidor a repassar ao usuário.',
      },
      {
        q: 'A busca funciona em um PDF digitalizado?',
        a: 'Não. A busca se baseia no texto presente no arquivo, não em um reconhecimento da imagem. Em uma digitalização sem camada de texto, ela não retorna nada, mesmo que a palavra esteja bem visível na tela. Passe antes o documento pelo reconhecimento de caracteres.',
      },
      {
        q: 'O zoom e a rotação alteram o arquivo?',
        a: 'Não, são ajustes de exibição. O download e a impressão usam o arquivo original, sem mudanças. Para girar um documento de forma definitiva, é preciso a ferramenta de rotação.',
      },
      {
        q: 'Quantas tentativas são permitidas em um documento protegido por senha?',
        a: 'Quantas forem necessárias: a digitação pode ser repetida sem limite, e o documento só abre com a senha exata. Durante essas tentativas nada é enviado a lugar nenhum, já que a leitura acontece no seu navegador.',
      },
    ],
    hi: [
      {
        q: 'किसी PDF को सर्वर पर भेजे बिना ऑनलाइन कैसे खोलें?',
        a: 'VellumPDF दस्तावेज़ को सीधे आपके ब्राउज़र में दिखाता है: पृष्ठ एक-एक करके, नेविगेशन के थंबनेल, ज़ूम, व्यू का घुमाव और टेक्स्ट की खोज। फ़ाइल आपके डिवाइस पर रहती है, वह न अपलोड होती है न सहेजी जाती है।',
      },
      {
        q: 'क्या इस रीडर से पासवर्ड से सुरक्षित PDF खोली जा सकती है?',
        a: 'हाँ: बस पासवर्ड लिखें और दस्तावेज़ सामान्य रूप से दिखने लगता है। मूल दस्तावेज़ को फिर बिना किसी बदलाव के प्रिंट या डाउनलोड किया जा सकता है।',
      },
      {
        q: 'क्या यह ऑनलाइन PDF व्यूअर सचमुच मुफ़्त है?',
        a: 'हाँ, आकार या खोलने की संख्या की सीमा के बिना और बिना खाते के। चूँकि दिखाने की गणना आपका अपना डिवाइस करता है, उपयोगकर्ता पर डालने के लिए कोई सर्वर लागत है ही नहीं।',
      },
      {
        q: 'क्या खोज स्कैन की हुई PDF पर काम करती है?',
        a: 'नहीं। खोज फ़ाइल में मौजूद टेक्स्ट पर टिकी है, इमेज की पहचान पर नहीं। बिना टेक्स्ट परत वाले स्कैन पर वह कुछ नहीं लौटाती, भले ही शब्द स्क्रीन पर साफ़ दिख रहा हो। पहले दस्तावेज़ को अक्षर पहचान से गुज़ारें।',
      },
      {
        q: 'क्या ज़ूम और घुमाव फ़ाइल को बदलते हैं?',
        a: 'नहीं, ये दिखाने की सेटिंग हैं। डाउनलोड और प्रिंट मूल फ़ाइल, अपरिवर्तित, इस्तेमाल करते हैं। किसी दस्तावेज़ को सचमुच घुमाने के लिए घुमाने वाला टूल चाहिए।',
      },
      {
        q: 'पासवर्ड से सुरक्षित दस्तावेज़ के लिए कितनी कोशिशें मिलती हैं?',
        a: 'जितनी ज़रूरत हो: लिखना बिना सीमा के दोहराया जा सकता है, और दस्तावेज़ सिर्फ़ सही पासवर्ड से खुलता है। इन कोशिशों के दौरान कुछ भी कहीं नहीं भेजा जाता, क्योंकि पढ़ना आपके ब्राउज़र में होता है।',
      },
    ],
    ar: [
      {
        q: 'كيف أفتح ملف PDF عبر الإنترنت دون إرساله إلى خادم؟',
        a: 'يعرض VellumPDF المستند مباشرة داخل متصفحك: الصفحات واحدة واحدة، وصور مصغّرة للتنقل، والتكبير، وتدوير العرض، والبحث في النص. ويبقى الملف على جهازك، فلا يُرفع ولا يُخزَّن.',
      },
      {
        q: 'هل يمكن فتح ملف PDF محمي بكلمة مرور بهذا القارئ؟',
        a: 'نعم: يكفي إدخال كلمة المرور ليُعرض المستند بشكل طبيعي. ويمكن بعد ذلك طباعة المستند الأصلي أو تنزيله كما هو، دون أي تعديل.',
      },
      {
        q: 'هل عارض PDF هذا عبر الإنترنت مجاني فعلًا؟',
        a: 'نعم، بلا حد للحجم ولا لعدد مرات الفتح وبلا حساب يجب إنشاؤه. ولأن العرض يُحسب على جهازك أنت، فلا توجد أي تكلفة خادم تُحمَّل على المستخدم.',
      },
      {
        q: 'هل يعمل البحث على ملف PDF ممسوح ضوئيًا؟',
        a: 'لا. يعتمد البحث على النص الموجود في الملف، لا على تعرّف على الصورة. وفي مسح ضوئي بلا طبقة نص، لا يعيد شيئًا، حتى لو كانت الكلمة ظاهرة بوضوح على الشاشة. مرّر المستند أولًا على التعرّف على الحروف.',
      },
      {
        q: 'هل يعدّل التكبير والتدوير الملف؟',
        a: 'لا، فهما ضبطان للعرض. ويستخدم التنزيل والطباعة الملف الأصلي دون تغيير. ولتدوير مستند فعليًا، يلزم استخدام أداة التدوير.',
      },
      {
        q: 'كم محاولة مسموحة لمستند محمي بكلمة مرور؟',
        a: 'بقدر ما يلزم: يمكن تكرار الإدخال دون حد، ولا يُفتح المستند إلا بكلمة المرور الصحيحة تمامًا. ولا يُرسل شيء إلى أي مكان خلال هذه المحاولات، لأن القراءة تجري في متصفحك.',
      },
    ],
    th: [
      {
        q: 'เปิด PDF ออนไลน์โดยไม่ส่งไปยังเซิร์ฟเวอร์ได้อย่างไร',
        a: 'VellumPDF แสดงเอกสารโดยตรงในเบราว์เซอร์ของคุณ ทีละหน้า มีภาพขนาดย่อสำหรับนำทาง ซูม หมุนมุมมอง และค้นหาข้อความ ไฟล์อยู่บนอุปกรณ์ของคุณ ไม่ถูกอัปโหลดและไม่ถูกจัดเก็บ',
      },
      {
        q: 'เปิด PDF ที่ป้องกันด้วยรหัสผ่านด้วยโปรแกรมอ่านนี้ได้หรือไม่',
        a: 'ได้ เพียงป้อนรหัสผ่านก็แสดงเอกสารตามปกติ จากนั้นพิมพ์หรือดาวน์โหลดเอกสารต้นฉบับได้ตามเดิมโดยไม่มีการแก้ไข',
      },
      {
        q: 'โปรแกรมดู PDF ออนไลน์นี้ฟรีจริงหรือไม่',
        a: 'จริง ไม่จำกัดขนาดหรือจำนวนครั้งที่เปิด และไม่ต้องสร้างบัญชี เนื่องจากการแสดงผลคำนวณโดยอุปกรณ์ของคุณเอง จึงไม่มีต้นทุนเซิร์ฟเวอร์ที่ต้องผลักไปที่ผู้ใช้',
      },
      {
        q: 'การค้นหาใช้กับ PDF ที่สแกนได้หรือไม่',
        a: 'ไม่ การค้นหาอาศัยข้อความที่มีอยู่ในไฟล์ ไม่ใช่การรู้จำภาพ กับภาพสแกนที่ไม่มีชั้นข้อความ จะไม่พบอะไร แม้คำนั้นจะเห็นชัดบนหน้าจอ ให้นำเอกสารไปผ่านการรู้จำอักขระก่อน',
      },
      {
        q: 'การซูมและการหมุนแก้ไขไฟล์หรือไม่',
        a: 'ไม่ เป็นเพียงการตั้งค่าการแสดงผล การดาวน์โหลดและการพิมพ์ใช้ไฟล์ต้นฉบับที่ไม่เปลี่ยนแปลง หากต้องการหมุนเอกสารจริง ๆ ต้องใช้เครื่องมือหมุน',
      },
      {
        q: 'ลองรหัสผ่านของเอกสารที่ป้องกันได้กี่ครั้ง',
        a: 'กี่ครั้งก็ได้ตามที่จำเป็น การป้อนซ้ำได้ไม่จำกัด และเอกสารเปิดได้ด้วยรหัสผ่านที่ถูกต้องเท่านั้น ไม่มีสิ่งใดถูกส่งไปที่ไหนระหว่างการลองเหล่านี้ เพราะการอ่านเกิดขึ้นในเบราว์เซอร์ของคุณ',
      },
    ],
    ja: [
      {
        q: 'PDFをサーバーに送らずに、オンラインで開くには？',
        a: 'VellumPDFは、ドキュメントをお使いのブラウザー内で直接表示します。ページを1枚ずつ、移動用のサムネイル、ズーム、表示の回転、テキスト検索に対応しています。ファイルはお使いのデバイスに残り、送信も保存もされません。',
      },
      {
        q: 'パスワードで保護されたPDFも、このビューアーで開けますか？',
        a: 'はい。パスワードを入力するだけで、ドキュメントは通常どおり表示されます。そのあと、元のドキュメントは、変更されないまま、印刷やダウンロードができます。',
      },
      {
        q: 'このオンラインのPDFビューアーは、本当に無料ですか？',
        a: 'はい。サイズにも開く回数にも制限がなく、アカウントの作成も不要です。表示の計算は、お使いのデバイス自身が行うので、ユーザーに転嫁すべきサーバーの費用がありません。',
      },
      {
        q: 'スキャンしたPDFでも、検索は使えますか？',
        a: 'いいえ。検索は、ファイルに含まれているテキストにもとづくもので、画像を認識するものではありません。テキストレイヤーのないスキャンでは、画面上にはっきり見えている言葉でも、何も見つかりません。先に、ドキュメントを文字認識に通してください。',
      },
      {
        q: 'ズームや回転で、ファイルは変更されますか？',
        a: 'いいえ。表示の調整にすぎません。ダウンロードと印刷には、元のファイルが、そのまま使われます。ドキュメントを恒久的に回転させるには、回転のツールが必要です。',
      },
      {
        q: 'パスワードで保護されたドキュメントで、何回まで試せますか？',
        a: '必要なだけ試せます。入力は、制限なく繰り返せ、ドキュメントは、正確なパスワードでなければ開きません。この試行の間、何もどこにも送信されません。読み取りは、お使いのブラウザー内で行われるためです。',
      },
    ],
    uk: [
      {
        q: 'Як відкрити PDF онлайн, не надсилаючи його на сервер?',
        a: 'VellumPDF показує документ безпосередньо у Вашому браузері: сторінки по одній, мініатюри для навігації, масштаб, поворот відображення та пошук тексту. Файл залишається на Вашому пристрої, його не завантажують і не зберігають.',
      },
      {
        q: 'Чи можна відкрити цим переглядачем PDF, захищений паролем?',
        a: 'Так: достатньо ввести пароль, щоб документ відображався нормально. Початковий документ потім можна надрукувати чи завантажити як є, без змін.',
      },
      {
        q: 'Чи цей онлайн-переглядач PDF справді безкоштовний?',
        a: 'Так, без обмеження розміру чи кількості відкриттів і без облікового запису. Оскільки відображення обчислює Ваш власний пристрій, немає жодних витрат на сервер, які довелося б перекладати на користувача.',
      },
      {
        q: 'Чи працює пошук у відсканованому PDF?',
        a: 'Ні. Пошук спирається на текст, наявний у файлі, а не на розпізнавання зображення. У скані без текстового шару він нічого не повертає, навіть якщо слово чудово видно на екрані. Спершу пропустіть документ через розпізнавання символів.',
      },
      {
        q: 'Чи змінюють масштаб і поворот файл?',
        a: 'Ні, це налаштування відображення. Завантаження й друк використовують початковий файл, без змін. Щоб справді повернути документ, потрібен інструмент повороту.',
      },
      {
        q: 'Скільки спроб для документа, захищеного паролем?',
        a: 'Скільки потрібно: введення можна повторювати без обмежень, а документ відкривається лише з точним паролем. Під час цих спроб нічого нікуди не надсилається, адже читання відбувається у Вашому браузері.',
      },
    ],
    ko: [
      {
        q: '서버로 전송하지 않고 온라인에서 PDF를 여는 방법은 무엇인가요?',
        a: 'VellumPDF는 문서를 브라우저에서 바로 표시합니다. 페이지를 한 장씩 볼 수 있고, 탐색용 축소판, 확대·축소, 보기 회전, 텍스트 검색을 지원합니다. 파일은 사용자의 기기에 그대로 있으며 전송되거나 저장되지 않습니다.',
      },
      {
        q: '이 뷰어로 비밀번호로 보호된 PDF도 열 수 있나요?',
        a: '네, 비밀번호를 입력하면 문서가 정상적으로 표시됩니다. 이후 원본 문서는 수정 없이 그대로 인쇄하거나 내려받을 수 있습니다.',
      },
      {
        q: '이 온라인 PDF 뷰어는 정말 무료인가요?',
        a: '네, 크기 제한도 열기 횟수 제한도 없고 계정을 만들 필요도 없습니다. 화면 표시는 사용자의 기기가 직접 계산하므로 사용자에게 전가할 서버 비용이 없습니다.',
      },
      {
        q: '스캔한 PDF에서도 검색이 되나요?',
        a: '아니요. 검색은 이미지를 인식하는 것이 아니라 파일에 들어 있는 텍스트를 기반으로 합니다. 텍스트 레이어가 없는 스캔본에서는 화면에 단어가 또렷이 보여도 아무것도 찾지 못합니다. 먼저 문서를 문자 인식(OCR)으로 처리하세요.',
      },
      {
        q: '확대·축소와 회전은 파일을 변경하나요?',
        a: '아니요, 화면 표시 설정일 뿐입니다. 내려받기와 인쇄에는 변경되지 않은 원본 파일이 사용됩니다. 문서를 영구적으로 회전하려면 회전 도구가 필요합니다.',
      },
      {
        q: '비밀번호로 보호된 문서는 몇 번까지 시도할 수 있나요?',
        a: '필요한 만큼 가능합니다. 입력은 제한 없이 반복할 수 있으며, 정확한 비밀번호가 있어야만 문서가 열립니다. 읽기는 브라우저에서 이루어지므로 시도하는 동안 어디로도 아무것도 전송되지 않습니다.',
      },
    ],
    ru: [
      {
        q: 'Как открыть PDF онлайн, не отправляя его на сервер?',
        a: 'VellumPDF показывает документ прямо в вашем браузере: страницы по одной, миниатюры для навигации, масштаб, поворот изображения и поиск по тексту. Файл остаётся на вашем устройстве, он не загружается и не хранится.',
      },
      {
        q: 'Можно ли открыть в этой программе просмотра PDF, защищённый паролем?',
        a: 'Да: достаточно ввести пароль, и документ отобразится как обычно. Затем исходный документ можно напечатать или скачать как есть, без изменений.',
      },
      {
        q: 'Этот онлайн-просмотрщик PDF действительно бесплатный?',
        a: 'Да, без ограничений по размеру и числу открытий и без необходимости создавать аккаунт. Поскольку отображение вычисляется вашим собственным устройством, расходов на сервер, которые пришлось бы перекладывать на пользователя, нет.',
      },
      {
        q: 'Работает ли поиск на отсканированном PDF?',
        a: 'Нет. Поиск опирается на текст, имеющийся в файле, а не на распознавание изображения. На скане без текстового слоя он ничего не находит, даже если слово хорошо видно на экране. Сначала пропустите документ через распознавание символов.',
      },
      {
        q: 'Изменяют ли масштаб и поворот сам файл?',
        a: 'Нет, это настройки отображения. Скачивание и печать используют исходный файл без изменений. Чтобы повернуть документ по-настоящему, нужен инструмент поворота.',
      },
      {
        q: 'Сколько попыток дано для документа, защищённого паролем?',
        a: 'Сколько нужно: ввод можно повторять без ограничений, а документ открывается только с точным паролем. Во время этих попыток ничего никуда не отправляется, поскольку чтение происходит в вашем браузере.',
      },
    ],
    zh: [
      {
        q: '如何在线打开 PDF，而不把它发送到服务器？',
        a: 'VellumPDF 直接在您的浏览器中显示文档：逐页显示，带有导航缩略图、缩放、视图旋转和文字搜索。文件始终留在您的设备上，既不会被上传，也不会被存储。',
      },
      {
        q: '用这个阅读器，可以打开受密码保护的 PDF 吗？',
        a: '可以：只要输入密码，文档就会正常显示。之后，原始文档可以原样打印或下载，不会有任何修改。',
      },
      {
        q: '这个在线 PDF 阅读器真的免费吗？',
        a: '是的，不限文件大小，不限打开次数，也无需创建账号。由于显示是由您自己的设备计算的，没有任何服务器成本需要转嫁给用户。',
      },
      {
        q: '搜索功能对扫描的 PDF 有效吗？',
        a: '无效。搜索依据的是文件中存在的文字，而不是对图像的识别。对于没有文字层的扫描件，即使这个词在屏幕上清晰可见，搜索也不会返回任何结果。请先对文档进行字符识别。',
      },
      {
        q: '缩放和旋转会修改文件吗？',
        a: '不会，它们只是显示设置。下载和打印使用的是原始文件，保持不变。若要真正旋转一份文档，需要使用旋转工具。',
      },
      {
        q: '对于受密码保护的文档，可以尝试几次？',
        a: '想试多少次都可以：输入可以不限次数地重复，只有输入准确的密码，文档才会打开。在这些尝试期间，不会向任何地方发送任何内容，因为读取是在您的浏览器中进行的。',
      },
    ],
    pl: [
      {
        q: 'Jak otworzyć plik PDF online bez wysyłania go na serwer?',
        a: 'VellumPDF wyświetla dokument bezpośrednio w Twojej przeglądarce: strony pojedynczo, miniatury nawigacyjne, powiększenie, obrót widoku i wyszukiwanie tekstu. Plik pozostaje na Twoim urządzeniu, nie jest wysyłany ani przechowywany.',
      },
      {
        q: 'Czy można otworzyć tym czytnikiem plik PDF zabezpieczony hasłem?',
        a: 'Tak: wystarczy wpisać hasło, aby dokument wyświetlił się normalnie. Oryginalny dokument można potem wydrukować lub pobrać w niezmienionej postaci.',
      },
      {
        q: 'Czy ta przeglądarka PDF online jest naprawdę darmowa?',
        a: 'Tak, bez limitu rozmiaru ani liczby otwarć i bez konieczności zakładania konta. Ponieważ wyświetlanie jest obliczane przez Twoje własne urządzenie, nie ma żadnego kosztu serwera do przeniesienia na użytkownika.',
      },
      {
        q: 'Czy wyszukiwanie działa w zeskanowanym pliku PDF?',
        a: 'Nie. Wyszukiwanie opiera się na tekście obecnym w pliku, a nie na rozpoznawaniu obrazu. W skanie bez warstwy tekstu nic nie zwraca, nawet jeśli słowo jest dobrze widoczne na ekranie. Przepuść najpierw dokument przez rozpoznawanie znaków.',
      },
      {
        q: 'Czy powiększenie i obrót zmieniają plik?',
        a: 'Nie, to ustawienia wyświetlania. Pobieranie i drukowanie używają oryginalnego pliku, bez zmian. Aby trwale obrócić dokument, potrzebne jest narzędzie obracania.',
      },
      {
        q: 'Ile prób jest dozwolonych przy dokumencie zabezpieczonym hasłem?',
        a: 'Tyle, ile potrzeba: wpisywanie można powtarzać bez ograniczeń, a dokument otwiera się tylko z dokładnym hasłem. Podczas tych prób nic nigdzie nie jest wysyłane, ponieważ odczyt odbywa się w Twojej przeglądarce.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF çevrimiçi nasıl bir sunucuya göndermeden açılır?',
        a: 'VellumPDF belgeyi doğrudan tarayıcınızda gösterir: sayfa sayfa, gezinme küçük resimleri, yakınlaştırma, görüntü döndürme ve metin arama. Dosya cihazınızda kalır, gönderilmez veya depolanmaz.',
      },
      {
        q: 'Bu okuyucuyla parola korumalı bir PDF açılabilir mi?',
        a: 'Evet: belgenin normal şekilde görüntülenmesi için parolayı yazmanız yeterlidir. Orijinal belge daha sonra olduğu gibi yazdırılabilir veya indirilebilir, değişiklik yapılmadan.',
      },
      {
        q: 'Bu çevrimiçi PDF görüntüleyici gerçekten ücretsiz mi?',
        a: 'Evet, boyut sınırı veya açma sayısı sınırı olmadan ve bir hesap oluşturmaya gerek kalmadan. Görüntüleme kendi cihazınız tarafından hesaplandığından, kullanıcıya yansıtılacak hiçbir sunucu maliyeti yoktur.',
      },
      {
        q: 'Arama taranmış bir PDF’te çalışır mı?',
        a: 'Hayır. Arama, bir görüntü tanımasına değil, dosyada bulunan metne dayanır. Metin katmanı olmayan bir taramada, kelime ekranda açıkça görünse bile hiçbir sonuç döndürmez. Belgeyi önce karakter tanımadan geçirin.',
      },
      {
        q: 'Yakınlaştırma ve döndürme dosyayı değiştiriyor mu?',
        a: 'Hayır, bunlar görüntüleme ayarlarıdır. İndirme ve yazdırma orijinal dosyayı kullanır, değişiklik olmadan. Bir belgeyi kalıcı olarak döndürmek için döndürme aracı gerekir.',
      },
      {
        q: 'Parola korumalı bir belgede kaç deneme yapılabilir?',
        a: 'Gerektiği kadar: yazma sınırsız tekrarlanabilir, ve belge yalnızca tam parolayla açılır. Bu denemeler sırasında hiçbir şey hiçbir yere gönderilmez, çünkü okuma tarayıcınızda gerçekleşir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara membuka PDF secara daring tanpa mengirimkannya ke server?',
        a: 'VellumPDF menampilkan dokumen langsung di peramban Anda: halaman satu per satu, miniatur navigasi, zoom, rotasi tampilan, dan pencarian teks. Berkas tetap berada di perangkat Anda, tidak diunggah maupun disimpan.',
      },
      {
        q: 'Bisakah pembaca ini membuka PDF yang dilindungi kata sandi?',
        a: 'Bisa: cukup masukkan kata sandi agar dokumen ditampilkan secara normal. Dokumen asli kemudian dapat dicetak atau diunduh apa adanya, tanpa perubahan.',
      },
      {
        q: 'Apakah pembaca PDF daring ini benar-benar gratis?',
        a: 'Ya, tanpa batas ukuran maupun jumlah pembukaan dan tanpa perlu membuat akun. Karena tampilan dihitung oleh perangkat Anda sendiri, tidak ada biaya server yang perlu dibebankan kepada pengguna.',
      },
      {
        q: 'Apakah pencarian berfungsi pada PDF hasil pindai?',
        a: 'Tidak. Pencarian bergantung pada teks yang ada dalam berkas, bukan pengenalan gambar. Pada pindaian tanpa lapisan teks, pencarian tidak menghasilkan apa pun, meskipun kata itu terlihat jelas di layar. Jalankan dokumen melalui pengenalan karakter terlebih dahulu.',
      },
      {
        q: 'Apakah zoom dan rotasi mengubah berkas?',
        a: 'Tidak, itu hanya pengaturan tampilan. Unduhan dan pencetakan menggunakan berkas asli, tanpa perubahan. Untuk memutar dokumen secara permanen, gunakan alat rotasi.',
      },
      {
        q: 'Berapa kali percobaan untuk dokumen yang dilindungi kata sandi?',
        a: 'Sebanyak yang diperlukan: pemasukan kata sandi dapat diulang tanpa batas, dan dokumen hanya terbuka dengan kata sandi yang tepat. Tidak ada yang dikirim ke mana pun selama percobaan ini, karena pembacaan dilakukan di peramban Anda.',
      },
    ],
    nl: [
      {
        q: 'Hoe open ik een pdf online zonder deze naar een server te sturen?',
        a: 'VellumPDF toont het document rechtstreeks in uw browser: pagina per pagina, miniaturen om te navigeren, zoomen, de weergave draaien en tekst zoeken. Het bestand blijft op uw apparaat, het wordt niet verzonden en niet opgeslagen.',
      },
      {
        q: 'Kan ik met deze lezer een met een wachtwoord beveiligde pdf openen?',
        a: 'Ja: typ gewoon het wachtwoord in en het document wordt normaal weergegeven. Het oorspronkelijke document kan daarna zo worden afgedrukt of gedownload, zonder wijzigingen.',
      },
      {
        q: 'Is deze online pdf-viewer echt gratis?',
        a: 'Ja, zonder limiet op de grootte of het aantal keer openen, en zonder dat u een account hoeft aan te maken. Omdat de weergave door uw eigen apparaat wordt berekend, zijn er geen serverkosten om aan de gebruiker door te berekenen.',
      },
      {
        q: 'Werkt zoeken in een gescande pdf?',
        a: 'Nee. Het zoeken is gebaseerd op de tekst die in het bestand aanwezig is, niet op beeldherkenning. Bij een scan zonder tekstlaag levert het niets op, zelfs als het woord duidelijk zichtbaar is op het scherm. Laat het document eerst door de tekstherkenning lopen.',
      },
      {
        q: 'Wijzigen zoomen en draaien het bestand?',
        a: 'Nee, dat zijn weergave-instellingen. Downloaden en afdrukken gebruiken het oorspronkelijke bestand, zonder wijzigingen. Om een document definitief te draaien, hebt u de draai-tool nodig.',
      },
      {
        q: 'Hoeveel pogingen zijn toegestaan bij een met een wachtwoord beveiligd document?',
        a: 'Zoveel als nodig: u kunt het wachtwoord onbeperkt opnieuw intypen, en het document gaat alleen open met het exacte wachtwoord. Tijdens deze pogingen wordt niets waar dan ook naartoe verzonden, aangezien het lezen in uw browser gebeurt.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để mở một tệp PDF trực tuyến mà không phải gửi nó lên máy chủ?',
        a: 'VellumPDF hiển thị tài liệu ngay trong trình duyệt của bạn: từng trang một, hình thu nhỏ để điều hướng, phóng to, xoay hình hiển thị và tìm kiếm văn bản. Tệp vẫn nằm trên thiết bị của bạn, không bao giờ được tải lên hay lưu trữ ở nơi khác.',
      },
      {
        q: 'Trình xem này có thể mở một tệp PDF được bảo vệ bằng mật khẩu không?',
        a: 'Có: chỉ cần nhập mật khẩu là tài liệu sẽ hiển thị bình thường. Sau đó tệp gốc có thể được in hoặc tải xuống nguyên trạng, không có thay đổi nào.',
      },
      {
        q: 'Trình xem PDF trực tuyến này có thực sự miễn phí không?',
        a: 'Có, không giới hạn dung lượng, không giới hạn số lần mở, và không cần tạo tài khoản. Vì việc hiển thị được tính toán ngay trên thiết bị của chính bạn, nên không có chi phí máy chủ nào cần dồn lên người dùng.',
      },
      {
        q: 'Tính năng tìm kiếm có hoạt động trên một tệp PDF đã scan không?',
        a: 'Không. Tìm kiếm dựa trên văn bản có sẵn trong tệp, chứ không dựa trên việc nhận dạng hình ảnh. Với một bản scan không có lớp văn bản, nó sẽ không trả về kết quả nào, dù từ đó hiển thị rõ ràng trên màn hình. Hãy cho tài liệu đi qua tính năng nhận dạng ký tự trước.',
      },
      {
        q: 'Việc phóng to và xoay có làm thay đổi tệp không?',
        a: 'Không, đó chỉ là các thiết lập hiển thị. Việc tải xuống và in sử dụng tệp gốc, không hề thay đổi. Để xoay một tài liệu vĩnh viễn, bạn cần dùng công cụ xoay trang.',
      },
      {
        q: 'Có thể thử bao nhiêu lần với một tài liệu được bảo vệ bằng mật khẩu?',
        a: 'Bao nhiêu lần tùy ý: việc nhập có thể lặp lại không giới hạn, và tài liệu chỉ mở ra khi đúng mật khẩu. Không có gì được gửi đi đâu trong những lần thử đó, vì việc đọc diễn ra ngay trong trình duyệt của bạn.',
      },
    ],
  },

  fusionner: {
    fr: [
      {
        q: 'Comment fusionner deux PDF gratuitement, sans limite de taille ?',
        a: 'Déposez vos documents dans VellumPDF, ordonnez-les avec les flèches de la liste et obtenez un PDF unique. L’assemblage est réalisé par votre propre appareil, ce qui explique l’absence de limite de taille ou de nombre de fichiers.',
      },
      {
        q: 'Peut-on choisir l’ordre des fichiers avant de les fusionner ?',
        a: 'Oui, chaque document ajouté peut être déplacé librement dans la liste avant l’export ; le PDF final reprend exactement cet ordre.',
      },
      {
        q: 'Mes fichiers sont-ils envoyés sur un serveur pendant la fusion ?',
        a: 'Non. La fusion se déroule entièrement dans votre navigateur, sans téléversement, sans file d’attente et sans compte à créer.',
      },
          {
        q: 'Que faire si l’un des PDF est protégé par mot de passe ?',
        a: 'Un PDF qui ne porte qu’une restriction d’usage (impression ou copie interdite) est déverrouillé automatiquement, sur votre appareil, au moment de la fusion. Un PDF qui demande un mot de passe pour s’ouvrir est signalé dès le dépôt, sur sa ligne : déverrouillez-le d’abord avec l’outil « Déverrouiller PDF », avec votre mot de passe, puis relancez la fusion.',
      },
      {
        q: 'Les métadonnées et les signets des documents d’origine sont-ils conservés ?',
        a: 'Non, seul le contenu des pages est repris. Le document fusionné n’hérite ni du titre, ni de l’auteur, ni des signets des fichiers de départ. Si le résultat doit être archivé, renseignez les métadonnées et recréez un sommaire après coup.',
      },
      {
        q: 'Peut-on retirer un fichier de la liste avant de lancer la fusion ?',
        a: 'Oui, chaque document de la liste s’enlève d’un clic tant que la fusion n’est pas lancée, et l’ordre reste modifiable jusqu’au dernier moment. C’est l’ordre affiché qui fait le document final, pas l’ordre d’ajout.',
      },
    ],
    de: [
      {
        q: 'Wie fügt man mehrere PDF kostenlos zusammen, ohne Grössenbeschränkung?',
        a: 'Legen Sie Ihre Dokumente in VellumPDF ab, ordnen Sie sie mit den Pfeilen der Liste an und erhalten Sie ein einziges PDF. Das Zusammenfügen erledigt Ihr eigenes Gerät, weshalb es keine Grössen- oder Dateianzahlbeschränkung gibt.',
      },
      {
        q: 'Kann ich die Reihenfolge der Dateien vor dem Zusammenfügen festlegen?',
        a: 'Ja, jedes hinzugefügte Dokument lässt sich vor dem Export frei in der Liste verschieben; das fertige PDF übernimmt genau diese Reihenfolge.',
      },
      {
        q: 'Werden meine Dateien beim Zusammenfügen an einen Server gesendet?',
        a: 'Nein. Das Zusammenfügen geschieht vollständig in Ihrem Browser, ohne Hochladen, ohne Warteschlange und ohne Konto.',
      },
          {
        q: 'Was tun, wenn eines der PDF passwortgeschützt ist?',
        a: 'Ein PDF, das nur eine Nutzungsbeschränkung trägt (Drucken oder Kopieren gesperrt), wird beim Zusammenführen automatisch entsperrt, auf Ihrem Gerät. Ein PDF, das zum Öffnen ein Passwort verlangt, wird schon beim Ablegen auf seiner Zeile gemeldet: Entsperren Sie es zuerst mit dem Werkzeug „PDF-Passwort entfernen“ und Ihrem Passwort, und starten Sie dann erneut.',
      },
      {
        q: 'Bleiben Metadaten und Lesezeichen der Ausgangsdokumente erhalten?',
        a: 'Nein, nur der Seiteninhalt wird übernommen. Das zusammengeführte Dokument erbt weder Titel noch Autor noch Lesezeichen der Ausgangsdateien. Soll das Ergebnis archiviert werden, tragen Sie die Metadaten nach und erstellen ein neues Inhaltsverzeichnis.',
      },
      {
        q: 'Kann man eine Datei vor dem Zusammenführen aus der Liste nehmen?',
        a: 'Ja, jedes Dokument der Liste lässt sich mit einem Klick entfernen, solange nicht zusammengeführt wurde, und die Reihenfolge bleibt bis zuletzt änderbar. Massgebend für das Endergebnis ist die angezeigte Reihenfolge, nicht die des Hinzufügens.',
      },
    ],
    it: [
      {
        q: 'Come unire più PDF gratuitamente, senza limiti di dimensione?',
        a: 'Depositi i Suoi documenti in VellumPDF, li ordini con le frecce dell’elenco e ottenga un PDF unico. L’assemblaggio viene realizzato dal Suo stesso dispositivo, per questo non c’è alcun limite di dimensione o di numero di file.',
      },
      {
        q: 'È possibile scegliere l’ordine dei file prima di unirli?',
        a: 'Sì, ogni documento aggiunto può essere spostato liberamente nell’elenco prima dell’esportazione; il PDF finale rispetta esattamente quest’ordine.',
      },
      {
        q: 'I miei file vengono inviati a un server durante l’unione?',
        a: 'No. L’unione avviene interamente nel Suo browser, senza caricamento, senza coda d’attesa e senza account da creare.',
      },
          {
        q: 'Cosa fare se uno dei PDF è protetto da password?',
        a: 'Un PDF che porta solo una restrizione d’uso (stampa o copia vietata) viene sbloccato automaticamente, sul Suo dispositivo, al momento dell’unione. Un PDF che chiede una password per aprirsi viene segnalato già al deposito, sulla sua riga: lo sblocchi prima con lo strumento «Sbloccare PDF» e la Sua password, poi rilanci l’unione.',
      },
      {
        q: 'I metadati e i segnalibri dei documenti d’origine vengono conservati?',
        a: 'No, viene ripreso solo il contenuto delle pagine. Il documento unito non eredita né titolo, né autore, né segnalibri dei file di partenza. Se il risultato deve essere archiviato, compili i metadati e ricrei un sommario in seguito.',
      },
      {
        q: 'Si può togliere un file dall’elenco prima di avviare l’unione?',
        a: 'Sì, ogni documento dell’elenco si rimuove con un clic finché l’unione non è avviata, e l’ordine resta modificabile fino all’ultimo. È l’ordine visualizzato a fare il documento finale, non l’ordine di aggiunta.',
      },
    ],
    en: [
      {
        q: 'How do I merge multiple PDFs for free, with no size limit?',
        a: 'Drop your documents into VellumPDF, put them in order with the list arrows, and get a single PDF. The assembly is done by your own device, which is why there is no size limit or file-count cap.',
      },
      {
        q: 'Can I choose the order of the files before merging them?',
        a: 'Yes, each added document can be moved up or down the list with its arrows before export; the final PDF follows exactly that order.',
      },
      {
        q: 'Are my files sent to a server while merging?',
        a: 'No. The merge happens entirely in your browser, with no upload, no queue, and no account required.',
      },
          {
        q: 'What if one of the PDFs is password-protected?',
        a: 'A PDF that only carries a usage restriction (printing or copying blocked) is unlocked automatically, on your device, when you merge. A PDF that needs a password to open is flagged on its row as soon as you drop it: unlock it first with the “Unlock PDF” tool and your password, then run the merge again.',
      },
      {
        q: 'Are the source documents’ metadata and bookmarks kept?',
        a: 'No, only the page content is carried over. The merged document inherits neither title, nor author, nor bookmarks from the source files. If the result is to be archived, fill in the metadata and rebuild an outline afterwards.',
      },
      {
        q: 'Can a file be taken out of the list before merging?',
        a: 'Yes, each document in the list is removed with a click as long as the merge has not started, and the order stays editable to the last moment. It is the displayed order that makes the final document, not the order you added them in.',
      },
    ],
    es: [
      {
        q: '¿Cómo unir varios PDF gratis, sin límite de tamaño?',
        a: 'Suelte sus documentos en VellumPDF, ordénelos con las flechas de la lista y obtenga un PDF único. El ensamblaje lo realiza su propio dispositivo, lo que explica la ausencia de límite de tamaño o de número de archivos.',
      },
      {
        q: '¿Se puede elegir el orden de los archivos antes de unirlos?',
        a: 'Sí, cada documento añadido puede desplazarse libremente en la lista antes de exportar; el PDF final respeta exactamente ese orden.',
      },
      {
        q: '¿Mis archivos se envían a un servidor durante la unión?',
        a: 'No. La unión se realiza enteramente en su navegador, sin subida, sin cola de espera y sin necesidad de crear una cuenta.',
      },
      {
        q: '¿Qué hacer si uno de los PDF está protegido con contraseña?',
        a: 'Un PDF que solo lleva una restricción de uso (impresión o copia bloqueadas) se desbloquea automáticamente, en su dispositivo, al unir. Un PDF que pide una contraseña para abrirse se señala en su fila en cuanto lo suelta: desbloquéelo primero con la herramienta «Desbloquear PDF» y su contraseña, y vuelva a lanzar la unión.',
      },
      {
        q: '¿Se conservan los metadatos y los marcadores de los documentos de origen?',
        a: 'No, solo se conserva el contenido de las páginas. El documento unido no hereda ni el título, ni el autor, ni los marcadores de los archivos de partida. Si el resultado debe archivarse, rellene los metadatos y vuelva a crear un índice después.',
      },
      {
        q: '¿Se puede quitar un archivo de la lista antes de iniciar la unión?',
        a: 'Sí, cada documento de la lista se elimina con un clic mientras la unión no se haya iniciado, y el orden sigue siendo modificable hasta el último momento. Es el orden mostrado el que determina el documento final, no el orden de adición.',
      },
    ],
    pt: [
      {
        q: 'Como juntar vários PDF de graça, sem limite de tamanho?',
        a: 'Solte os seus documentos no VellumPDF, ordene-os com as setas da lista e obtenha um PDF único. A montagem é feita pelo seu próprio dispositivo, o que explica a ausência de limite de tamanho ou de número de arquivos.',
      },
      {
        q: 'Dá para escolher a ordem dos arquivos antes de juntá-los?',
        a: 'Sim, cada documento adicionado pode ser movido livremente na lista antes de exportar; o PDF final respeita exatamente essa ordem.',
      },
      {
        q: 'Os meus arquivos são enviados a um servidor durante a junção?',
        a: 'Não. A junção acontece inteiramente no seu navegador, sem envio, sem fila de espera e sem precisar criar uma conta.',
      },
      {
        q: 'O que fazer se um dos PDF estiver protegido por senha?',
        a: 'Um PDF que só tem uma restrição de uso (impressão ou cópia bloqueadas) é desbloqueado automaticamente, no seu dispositivo, ao juntar. Um PDF que pede uma senha para abrir é sinalizado na sua linha assim que você o solta: desbloqueie-o primeiro com a ferramenta «Desbloquear PDF» e a sua senha, e volte a iniciar a junção.',
      },
      {
        q: 'Os metadados e os marcadores dos documentos de origem são preservados?',
        a: 'Não, só o conteúdo das páginas é preservado. O documento juntado não herda nem o título, nem o autor, nem os marcadores dos arquivos de partida. Se o resultado precisar ser arquivado, preencha os metadados e recrie um sumário depois.',
      },
      {
        q: 'Dá para tirar um arquivo da lista antes de iniciar a junção?',
        a: 'Sim, cada documento da lista é removido com um clique enquanto a junção não tiver começado, e a ordem continua ajustável até o último momento. É a ordem exibida que determina o documento final, não a ordem em que foram adicionados.',
      },
    ],
    hi: [
      {
        q: 'दो PDF को बिना आकार की सीमा के मुफ़्त में कैसे मर्ज करें?',
        a: 'अपने दस्तावेज़ VellumPDF में डालें, उन्हें सूची के तीरों से क्रम दें और एक अकेली PDF पाएँ। जोड़ना आपका अपना डिवाइस करता है, इसी वजह से आकार या फ़ाइलों की संख्या की कोई सीमा नहीं है।',
      },
      {
        q: 'क्या मर्ज करने से पहले फ़ाइलों का क्रम चुना जा सकता है?',
        a: 'हाँ, जोड़ा गया हर दस्तावेज़ एक्सपोर्ट से पहले सूची में खुलकर हिलाया जा सकता है; अंतिम PDF ठीक वही क्रम लेती है।',
      },
      {
        q: 'क्या मर्ज के दौरान मेरी फ़ाइलें किसी सर्वर को भेजी जाती हैं?',
        a: 'नहीं। मर्ज पूरी तरह आपके ब्राउज़र में होता है, बिना अपलोड, बिना कतार और बिना खाते के।',
      },
      {
        q: 'अगर कोई PDF पासवर्ड से सुरक्षित हो तो क्या करें?',
        a: 'जिस PDF पर सिर्फ़ उपयोग की पाबंदी है (प्रिंट या कॉपी की मनाही), वह मर्ज के समय आपके डिवाइस पर अपने आप अनलॉक हो जाती है। जिस PDF को खोलने के लिए पासवर्ड चाहिए, वह डालते ही उसकी पंक्ति पर चिह्नित हो जाती है: पहले उसे “PDF अनलॉक करें” टूल से, अपने पासवर्ड के साथ, अनलॉक करें, फिर मर्ज दोबारा चलाएँ।',
      },
      {
        q: 'क्या मूल दस्तावेज़ों का मेटाडेटा और बुकमार्क रखे जाते हैं?',
        a: 'नहीं, सिर्फ़ पृष्ठों की सामग्री ली जाती है। मर्ज किया गया दस्तावेज़ शुरुआती फ़ाइलों का शीर्षक, लेखक या बुकमार्क नहीं पाता। अगर नतीजे को संग्रहित करना है, तो मेटाडेटा भरें और बाद में विषय-सूची फिर बनाएँ।',
      },
      {
        q: 'क्या मर्ज शुरू करने से पहले किसी फ़ाइल को सूची से हटाया जा सकता है?',
        a: 'हाँ, जब तक मर्ज शुरू नहीं हुआ, सूची का हर दस्तावेज़ एक क्लिक से हटाया जा सकता है, और क्रम आख़िरी पल तक बदला जा सकता है। अंतिम दस्तावेज़ वही क्रम बनाता है जो दिख रहा है, जोड़ने का क्रम नहीं।',
      },
    ],
    ar: [
      {
        q: 'كيف أدمج ملفي PDF مجانًا، دون حد للحجم؟',
        a: 'أفلت مستنداتك في VellumPDF، ورتّبها بأسهم القائمة واحصل على ملف PDF واحد. ويجري التجميع على جهازك أنت، وهذا ما يفسّر غياب أي حد لحجم الملفات أو عددها.',
      },
      {
        q: 'هل يمكن اختيار ترتيب الملفات قبل دمجها؟',
        a: 'نعم، يمكن نقل كل مستند مضاف بحرية داخل القائمة قبل التصدير؛ ويتبع ملف PDF النهائي هذا الترتيب تمامًا.',
      },
      {
        q: 'هل تُرسل ملفاتي إلى خادم أثناء الدمج؟',
        a: 'لا. يجري الدمج بالكامل داخل متصفحك، دون رفع، ودون طابور انتظار، ودون حساب يجب إنشاؤه.',
      },
      {
        q: 'ماذا أفعل إذا كان أحد ملفات PDF محميًا بكلمة مرور؟',
        a: 'ملف PDF الذي لا يحمل سوى قيد استخدام (الطباعة أو النسخ ممنوعان) تُزال قيوده تلقائيًا، على جهازك، لحظة الدمج. أما ملف PDF الذي يطلب كلمة مرور ليُفتح فيُشار إليه منذ الإفلات، في سطره: أزل الحماية عنه أولًا بأداة «إزالة كلمة مرور PDF»، بكلمة مرورك، ثم أعد تشغيل الدمج.',
      },
      {
        q: 'هل تُحفظ البيانات الوصفية والإشارات المرجعية للمستندات الأصلية؟',
        a: 'لا، فلا يُنقل سوى محتوى الصفحات. ولا يرث المستند المدموج عنوان الملفات الأصلية ولا مؤلفها ولا إشاراتها المرجعية. وإذا كانت النتيجة ستُؤرشف، فأدخل البيانات الوصفية وأعد إنشاء فهرس بعد ذلك.',
      },
      {
        q: 'هل يمكن إزالة ملف من القائمة قبل بدء الدمج؟',
        a: 'نعم، يُزال كل مستند في القائمة بنقرة ما دام الدمج لم يبدأ، ويبقى الترتيب قابلًا للتعديل حتى اللحظة الأخيرة. فالترتيب المعروض هو الذي يكوّن المستند النهائي، لا ترتيب الإضافة.',
      },
    ],
    th: [
      {
        q: 'รวม PDF สองไฟล์ฟรีโดยไม่จำกัดขนาดได้อย่างไร',
        a: 'วางเอกสารของคุณใน VellumPDF จัดลำดับด้วยลูกศรในรายการ แล้วรับ PDF ไฟล์เดียว การประกอบทำโดยอุปกรณ์ของคุณเอง ซึ่งอธิบายว่าทำไมไม่มีขีดจำกัดขนาดหรือจำนวนไฟล์',
      },
      {
        q: 'เลือกลำดับของไฟล์ก่อนรวมได้หรือไม่',
        a: 'ได้ เอกสารที่เพิ่มแต่ละฉบับย้ายได้อย่างอิสระในรายการก่อนส่งออก PDF สุดท้ายใช้ลำดับนั้นทุกประการ',
      },
      {
        q: 'ไฟล์ของฉันถูกส่งไปยังเซิร์ฟเวอร์ระหว่างการรวมหรือไม่',
        a: 'ไม่ การรวมเกิดขึ้นทั้งหมดในเบราว์เซอร์ของคุณ โดยไม่อัปโหลด ไม่มีคิว และไม่ต้องสร้างบัญชี',
      },
      {
        q: 'ควรทำอย่างไรหาก PDF ไฟล์ใดไฟล์หนึ่งป้องกันด้วยรหัสผ่าน',
        a: 'PDF ที่มีเพียงข้อจำกัดการใช้งาน (ห้ามพิมพ์หรือคัดลอก) จะถูกปลดล็อกโดยอัตโนมัติ บนอุปกรณ์ของคุณ ขณะรวม ส่วน PDF ที่ต้องใช้รหัสผ่านเพื่อเปิดจะถูกแจ้งทันทีที่วางบนแถวของมัน ให้ปลดล็อกก่อนด้วยเครื่องมือ “ปลดล็อก PDF” พร้อมรหัสผ่านของคุณ แล้วเริ่มการรวมใหม่',
      },
      {
        q: 'เมทาดาทาและบุ๊กมาร์กของเอกสารต้นฉบับถูกเก็บไว้หรือไม่',
        a: 'ไม่ นำมาเฉพาะเนื้อหาของหน้า เอกสารที่รวมแล้วไม่รับชื่อเรื่อง ผู้เขียน หรือบุ๊กมาร์กของไฟล์ต้นทาง หากต้องเก็บถาวร ให้กรอกเมทาดาทาและสร้างสารบัญใหม่ภายหลัง',
      },
      {
        q: 'นำไฟล์ออกจากรายการก่อนเริ่มการรวมได้หรือไม่',
        a: 'ได้ เอกสารแต่ละฉบับในรายการนำออกได้ในคลิกเดียวตราบที่ยังไม่เริ่มรวม และลำดับยังแก้ไขได้จนวินาทีสุดท้าย ลำดับที่แสดงคือสิ่งที่สร้างเอกสารสุดท้าย ไม่ใช่ลำดับที่เพิ่ม',
      },
    ],
    ja: [
      {
        q: '複数のPDFを、サイズ制限なしで、無料で結合するには？',
        a: 'ドキュメントをVellumPDFにドロップし、一覧の矢印で並べ替えると、1つのPDFが得られます。結合は、お使いのデバイス自身が行うので、サイズやファイル数に上限がありません。',
      },
      {
        q: '結合する前に、ファイルの順序を選べますか？',
        a: 'はい。追加した各ドキュメントは、書き出しの前に、一覧の中で自由に動かせます。最終的なPDFは、その順序を、そのまま守ります。',
      },
      {
        q: '結合の間に、ファイルはサーバーに送られますか？',
        a: 'いいえ。結合は、すべてお使いのブラウザー内で行われます。送信も、順番待ちも、アカウントの作成もありません。',
      },
      {
        q: 'PDFの1つが、パスワードで保護されている場合は？',
        a: '使用に関する制限（印刷やコピーの禁止）だけがあるPDFは、結合の際に、お使いのデバイス上で、自動的にロックが解除されます。開くためにパスワードを求めるPDFは、ドロップした時点で、その行に印が付きます。先に「PDFのロックを解除」ツールで、パスワードを使って解除し、もう一度結合を始めてください。',
      },
      {
        q: '元のドキュメントのメタデータとしおりは、保たれますか？',
        a: 'いいえ。保たれるのは、ページの内容だけです。結合されたドキュメントは、元のファイルのタイトル、作成者、しおりを引き継ぎません。結果を保管する必要があるなら、あとで、メタデータを入力し、目次を作り直してください。',
      },
      {
        q: '結合を始める前に、一覧からファイルを外せますか？',
        a: 'はい。結合が始まるまでは、一覧の各ドキュメントを、クリック1回で外せます。順序も、最後の瞬間まで調整できます。最終的なドキュメントを決めるのは、表示されている順序で、追加した順序ではありません。',
      },
    ],
    uk: [
      {
        q: 'Як безкоштовно обʼєднати два PDF без обмеження розміру?',
        a: 'Перетягніть Ваші документи у VellumPDF, упорядкуйте їх стрілками списку й отримайте один PDF. Збирання виконує Ваш власний пристрій, що пояснює відсутність обмеження розміру чи кількості файлів.',
      },
      {
        q: 'Чи можна обрати порядок файлів перед обʼєднанням?',
        a: 'Так, кожен доданий документ можна вільно переміщувати в списку перед експортом; підсумковий PDF точно повторює цей порядок.',
      },
      {
        q: 'Чи надсилаються мої файли на сервер під час обʼєднання?',
        a: 'Ні. Обʼєднання відбувається цілком у Вашому браузері, без завантаження, без черги й без облікового запису.',
      },
      {
        q: 'Що робити, якщо один із PDF захищений паролем?',
        a: 'PDF, що має лише обмеження використання (заборонено друк чи копіювання), розблоковується автоматично, на Вашому пристрої, у момент обʼєднання. PDF, що вимагає пароль для відкриття, позначається одразу після перетягування, у своєму рядку: спершу розблокуйте його інструментом «Зняти пароль із PDF» за допомогою Вашого пароля, а потім знову запустіть обʼєднання.',
      },
      {
        q: 'Чи зберігаються метадані та закладки початкових документів?',
        a: 'Ні, переноситься лише вміст сторінок. Обʼєднаний документ не успадковує ні заголовка, ні автора, ні закладок вихідних файлів. Якщо результат треба архівувати, заповніть метадані й згодом заново створіть зміст.',
      },
      {
        q: 'Чи можна прибрати файл зі списку перед запуском обʼєднання?',
        a: 'Так, кожен документ списку прибирається одним натисканням, доки обʼєднання не запущено, а порядок можна змінювати до останнього моменту. Підсумковий документ утворює показаний порядок, а не порядок додавання.',
      },
    ],
    ko: [
      {
        q: '크기 제한 없이 여러 PDF를 무료로 병합하려면 어떻게 하나요?',
        a: '문서를 VellumPDF에 놓고, 목록의 화살표로 순서를 정하면 PDF 하나가 만들어집니다. 병합은 사용자의 기기가 직접 처리하므로 크기나 파일 수 제한이 없습니다.',
      },
      {
        q: '병합하기 전에 파일 순서를 정할 수 있나요?',
        a: '네, 추가한 각 문서는 내보내기 전에 목록에서 자유롭게 옮길 수 있으며, 최종 PDF는 그 순서를 정확히 따릅니다.',
      },
      {
        q: '병합하는 동안 파일이 서버로 전송되나요?',
        a: '아니요. 병합은 전적으로 브라우저에서 이루어지며, 전송도, 대기열도, 계정 생성도 필요 없습니다.',
      },
      {
        q: 'PDF 중 하나가 비밀번호로 보호되어 있으면 어떻게 하나요?',
        a: '사용 제한만 있는 PDF(인쇄나 복사가 막힌 경우)는 병합할 때 사용자의 기기에서 자동으로 잠금이 해제됩니다. 열기 비밀번호가 필요한 PDF는 놓는 즉시 해당 줄에 표시됩니다. 먼저 「PDF 잠금 해제」 도구와 비밀번호로 잠금을 해제한 다음 병합을 다시 시작하세요.',
      },
      {
        q: '원본 문서의 메타데이터와 책갈피는 유지되나요?',
        a: '아니요, 페이지 내용만 유지됩니다. 병합된 문서는 원본 파일의 제목, 작성자, 책갈피를 물려받지 않습니다. 결과를 보관해야 한다면 메타데이터를 채우고 목차를 나중에 다시 만드세요.',
      },
      {
        q: '병합을 시작하기 전에 목록에서 파일을 뺄 수 있나요?',
        a: '네, 병합이 시작되기 전에는 목록의 각 문서를 한 번의 클릭으로 제거할 수 있으며, 순서도 마지막 순간까지 조정할 수 있습니다. 최종 문서를 결정하는 것은 추가한 순서가 아니라 화면에 표시된 순서입니다.',
      },
    ],
    ru: [
      {
        q: 'Как бесплатно объединить два PDF без ограничения размера?',
        a: 'Перетащите документы в VellumPDF, расставьте их стрелками списка по порядку и получите один PDF. Сборку выполняет ваше собственное устройство, чем и объясняется отсутствие ограничения по размеру или числу файлов.',
      },
      {
        q: 'Можно ли выбрать порядок файлов перед объединением?',
        a: 'Да, каждый добавленный документ можно свободно переместить в списке перед экспортом; итоговый PDF в точности повторяет этот порядок.',
      },
      {
        q: 'Отправляются ли мои файлы на сервер во время объединения?',
        a: 'Нет. Объединение полностью происходит в вашем браузере, без загрузки на сервер, без очереди и без необходимости создавать аккаунт.',
      },
      {
        q: 'Что делать, если один из PDF защищён паролем?',
        a: 'PDF, на котором есть только ограничение использования (запрет печати или копирования), автоматически разблокируется на вашем устройстве в момент объединения. PDF, для открытия которого нужен пароль, помечается сразу при загрузке, на его строке: сначала снимите защиту инструментом «Снять пароль с PDF», введя ваш пароль, а затем повторите объединение.',
      },
      {
        q: 'Сохраняются ли метаданные и закладки исходных документов?',
        a: 'Нет, переносится только содержимое страниц. Объединённый документ не наследует ни название, ни автора, ни закладки исходных файлов. Если результат нужно архивировать, заполните метаданные и заново создайте оглавление.',
      },
      {
        q: 'Можно ли убрать файл из списка перед запуском объединения?',
        a: 'Да, каждый документ списка убирается одним щелчком, пока объединение не запущено, а порядок можно менять до последней минуты. Итоговый документ определяет показанный порядок, а не порядок добавления.',
      },
    ],
    zh: [
      {
        q: '如何免费合并两个 PDF，且没有大小限制？',
        a: '把您的文档放入 VellumPDF，用列表中的箭头调整顺序，就得到一个完整的 PDF。拼接由您自己的设备完成，这也是没有文件大小或数量限制的原因。',
      },
      {
        q: '合并之前，可以选择文件的顺序吗？',
        a: '可以，添加的每个文档，在导出之前都可以在列表中自由移动；最终的 PDF 会严格按这个顺序排列。',
      },
      {
        q: '合并期间，我的文件会被发送到服务器吗？',
        a: '不会。合并完全在您的浏览器中进行，不上传，不排队，也无需创建账号。',
      },
      {
        q: '如果其中一个 PDF 受密码保护，该怎么办？',
        a: '只带有使用限制（禁止打印或复制）的 PDF，会在合并时自动在您的设备上解除。需要密码才能打开的 PDF，在放入时就会在它所在的那一行被标出：请先用“解除 PDF 密码”工具，输入您的密码将它解除，然后再重新开始合并。',
      },
      {
        q: '原始文档的元数据和书签会保留吗？',
        a: '不会，只保留页面的内容。合并后的文档不会继承起始文件的标题、作者或书签。如果结果需要归档，请填写元数据，并事后重新创建目录。',
      },
      {
        q: '在开始合并之前，可以把某个文件从列表中移除吗？',
        a: '可以，只要还没有开始合并，列表中的每个文档，点击一下就能移除，而且顺序直到最后一刻仍可修改。决定最终文档的，是所显示的顺序，而不是添加的顺序。',
      },
    ],
    pl: [
      {
        q: 'Jak połączyć kilka plików PDF za darmo, bez limitu rozmiaru?',
        a: 'Upuść swoje dokumenty w VellumPDF, uporządkuj je strzałkami na liście i uzyskaj jeden plik PDF. Łączenie wykonuje Twoje własne urządzenie, co tłumaczy brak limitu rozmiaru czy liczby plików.',
      },
      {
        q: 'Czy można wybrać kolejność plików przed połączeniem?',
        a: 'Tak, każdy dodany dokument można swobodnie przenosić na liście przed eksportem; końcowy plik PDF dokładnie zachowuje tę kolejność.',
      },
      {
        q: 'Czy moje pliki są wysyłane na serwer podczas łączenia?',
        a: 'Nie. Łączenie odbywa się całkowicie w Twojej przeglądarce, bez wysyłania, bez kolejki i bez konieczności zakładania konta.',
      },
      {
        q: 'Co zrobić, jeśli jeden z plików PDF jest zabezpieczony hasłem?',
        a: 'Plik PDF mający tylko ograniczenie użytkowania (zablokowane drukowanie lub kopiowanie) jest odblokowywany automatycznie, na Twoim urządzeniu, podczas łączenia. Plik PDF wymagający hasła otwarcia jest sygnalizowany w swoim wierszu zaraz po upuszczeniu: najpierw odblokuj go narzędziem „Odblokuj plik PDF” i swoim hasłem, a następnie ponownie uruchom łączenie.',
      },
      {
        q: 'Czy metadane i zakładki dokumentów źródłowych są zachowywane?',
        a: 'Nie, zachowywana jest tylko treść stron. Połączony dokument nie dziedziczy ani tytułu, ani autora, ani zakładek plików wyjściowych. Jeśli wynik ma być archiwizowany, uzupełnij metadane i odtwórz potem spis treści.',
      },
      {
        q: 'Czy można usunąć plik z listy przed rozpoczęciem łączenia?',
        a: 'Tak, każdy dokument z listy można usunąć jednym kliknięciem, dopóki łączenie się nie rozpoczęło, a kolejność pozostaje regulowalna do ostatniej chwili. To wyświetlana kolejność decyduje o dokumencie końcowym, a nie kolejność dodawania.',
      },
    ],
    tr: [
      {
        q: 'Birden çok PDF nasıl ücretsiz, boyut sınırı olmadan birleştirilir?',
        a: 'Belgelerinizi VellumPDF’e bırakın, listenin oklarıyla sıralayın ve tek bir PDF elde edin. Birleştirme kendi cihazınız tarafından yapılır, bu da boyut veya dosya sayısı sınırının olmamasını açıklar.',
      },
      {
        q: 'Birleştirmeden önce dosyaların sırası seçilebilir mi?',
        a: 'Evet, eklenen her belge dışa aktarmadan önce listede serbestçe taşınabilir; nihai PDF tam olarak bu sırayı takip eder.',
      },
      {
        q: 'Dosyalarım birleştirme sırasında bir sunucuya mı gönderiliyor?',
        a: 'Hayır. Birleştirme tamamen tarayıcınızda gerçekleşir, gönderim olmadan, bekleme kuyruğu olmadan ve hesap oluşturmaya gerek kalmadan.',
      },
      {
        q: 'PDF’lerden biri parola korumalıysa ne yapmalı?',
        a: 'Yalnızca bir kullanım kısıtlaması olan (yazdırma veya kopyalama engellenmiş) bir PDF, birleştirirken cihazınızda otomatik olarak kilidi açılır. Açmak için parola isteyen bir PDF, siz onu bıraktığınız anda satırında işaretlenir: önce «PDF kilidini aç» aracıyla ve parolanızla kilidini açın, ardından birleştirmeyi yeniden başlatın.',
      },
      {
        q: 'Kaynak belgelerin meta verileri ve yer imleri korunuyor mu?',
        a: 'Hayır, yalnızca sayfaların içeriği korunur. Birleştirilen belge, başlangıç dosyalarının ne başlığını, ne yazarını, ne de yer imlerini devralmaz. Sonucun arşivlenmesi gerekiyorsa, meta verileri doldurun ve daha sonra bir içindekiler tekrar oluşturun.',
      },
      {
        q: 'Birleştirme başlamadan önce listeden bir dosya çıkarılabilir mi?',
        a: 'Evet, listedeki her belge, birleştirme başlamadığı sürece bir tıklamayla kaldırılır, ve sıra son ana kadar ayarlanabilir kalır. Nihai belgeyi belirleyen görüntülenen sıradır, eklenme sırası değil.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menggabungkan dua PDF secara gratis, tanpa batas ukuran?',
        a: 'Unggah dokumen Anda ke VellumPDF, atur urutannya dengan panah pada daftar, dan dapatkan satu PDF tunggal. Penggabungan dilakukan oleh perangkat Anda sendiri, itulah sebabnya tidak ada batas ukuran atau jumlah berkas.',
      },
      {
        q: 'Bisakah urutan berkas dipilih sebelum digabungkan?',
        a: 'Bisa, setiap dokumen yang ditambahkan dapat dipindahkan bebas dalam daftar sebelum diekspor; PDF akhir mengikuti urutan tersebut persis.',
      },
      {
        q: 'Apakah berkas saya dikirim ke server saat penggabungan?',
        a: 'Tidak. Penggabungan berlangsung sepenuhnya di peramban Anda, tanpa unggahan, tanpa antrean, dan tanpa perlu membuat akun.',
      },
      {
        q: 'Apa yang harus dilakukan jika salah satu PDF dilindungi kata sandi?',
        a: 'PDF yang hanya memiliki pembatasan penggunaan (larangan mencetak atau menyalin) akan dibuka kuncinya secara otomatis, di perangkat Anda, saat penggabungan. PDF yang meminta kata sandi untuk dibuka akan ditandai segera setelah diunggah, pada barisnya: buka kuncinya terlebih dahulu dengan alat «Buka Kunci PDF» menggunakan kata sandi Anda, lalu ulangi penggabungan.',
      },
      {
        q: 'Apakah metadata dan markah dokumen asli tetap dipertahankan?',
        a: 'Tidak, hanya isi halaman yang dipertahankan. Dokumen gabungan tidak mewarisi judul, penulis, maupun markah dari berkas asal. Jika hasilnya perlu diarsipkan, isi metadata dan buat ulang daftar isi setelahnya.',
      },
      {
        q: 'Bisakah berkas dihapus dari daftar sebelum penggabungan dimulai?',
        a: 'Bisa, setiap dokumen dalam daftar dapat dihapus dengan satu klik selama penggabungan belum dimulai, dan urutannya tetap dapat diubah hingga saat terakhir. Urutan yang ditampilkanlah yang menentukan dokumen akhir, bukan urutan penambahan.',
      },
    ],
    nl: [
      {
        q: 'Hoe voeg ik meerdere pdf’s gratis samen, zonder groottelimiet?',
        a: 'Sleep uw documenten naar VellumPDF, orden ze met de pijltjes in de lijst en krijg één enkele pdf. Het samenvoegen gebeurt door uw eigen apparaat, wat verklaart waarom er geen limiet is op de grootte of het aantal bestanden.',
      },
      {
        q: 'Kan ik de volgorde van de bestanden kiezen voordat ik ze samenvoeg?',
        a: 'Ja, elk toegevoegd document kan vrij worden verplaatst in de lijst voordat u exporteert; de uiteindelijke pdf volgt precies die volgorde.',
      },
      {
        q: 'Worden mijn bestanden tijdens het samenvoegen naar een server verzonden?',
        a: 'Nee. Het samenvoegen gebeurt volledig in uw browser, zonder verzending, zonder wachtrij en zonder dat u een account hoeft aan te maken.',
      },
      {
        q: 'Wat als een van de pdf’s met een wachtwoord beveiligd is?',
        a: 'Een pdf met alleen een gebruiksbeperking (afdrukken of kopiëren geblokkeerd) wordt automatisch ontgrendeld, op uw eigen apparaat, tijdens het samenvoegen. Een pdf die om een wachtwoord vraagt om te openen, wordt gemarkeerd in de rij zodra u hem neerzet: ontgrendel deze eerst met de tool „PDF ontgrendelen” en uw wachtwoord, en start daarna het samenvoegen opnieuw.',
      },
      {
        q: 'Blijven de metadata en de bladwijzers van de brondocumenten behouden?',
        a: 'Nee, alleen de inhoud van de pagina’s blijft behouden. Het samengevoegde document erft noch de titel, noch de auteur, noch de bladwijzers van de oorspronkelijke bestanden. Als het resultaat gearchiveerd moet worden, vult u de metadata in en maakt u achteraf een nieuwe inhoudsopgave.',
      },
      {
        q: 'Kan ik een bestand uit de lijst halen voordat ik het samenvoegen start?',
        a: 'Ja, elk document in de lijst kan met één klik worden verwijderd zolang het samenvoegen nog niet is begonnen, en de volgorde blijft aanpasbaar tot het laatste moment. Het is de weergegeven volgorde die het einddocument bepaalt, niet de volgorde waarin ze zijn toegevoegd.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để gộp nhiều tệp PDF miễn phí, không giới hạn dung lượng?',
        a: 'Thả các tài liệu của bạn vào VellumPDF, sắp xếp chúng bằng các mũi tên trong danh sách và nhận về một tệp PDF duy nhất. Việc gộp được thực hiện ngay trên thiết bị của chính bạn, đó là lý do không có giới hạn dung lượng hay số lượng tệp.',
      },
      {
        q: 'Có thể chọn thứ tự các tệp trước khi gộp không?',
        a: 'Có, mỗi tài liệu được thêm vào đều có thể di chuyển tự do trong danh sách trước khi xuất; tệp PDF cuối cùng sẽ theo đúng thứ tự đó.',
      },
      {
        q: 'Tệp của tôi có bị gửi lên máy chủ trong khi gộp không?',
        a: 'Không. Việc gộp diễn ra hoàn toàn trong trình duyệt của bạn, không có tải lên, không có hàng chờ, và không cần tạo tài khoản.',
      },
      {
        q: 'Phải làm gì nếu một trong các tệp PDF được bảo vệ bằng mật khẩu?',
        a: 'Một tệp PDF chỉ mang giới hạn sử dụng (cấm in hoặc sao chép) sẽ được tự động mở khóa, ngay trên thiết bị của bạn, vào lúc gộp. Một tệp PDF yêu cầu mật khẩu để mở sẽ được đánh dấu ngay trên dòng của nó khi bạn thả vào: hãy mở khóa nó trước bằng công cụ «Mở khóa PDF» cùng mật khẩu của bạn, rồi chạy lại việc gộp.',
      },
      {
        q: 'Siêu dữ liệu và dấu trang của các tài liệu gốc có được giữ lại không?',
        a: 'Không, chỉ nội dung của các trang được giữ lại. Tài liệu đã gộp không kế thừa tiêu đề, tác giả, hay dấu trang từ các tệp gốc ban đầu. Nếu kết quả cần được lưu trữ, hãy điền lại siêu dữ liệu và tạo lại mục lục sau đó.',
      },
      {
        q: 'Có thể loại một tệp khỏi danh sách trước khi bắt đầu gộp không?',
        a: 'Có, mỗi tài liệu trong danh sách có thể bị loại bỏ chỉ bằng một cú nhấp chừng nào việc gộp chưa bắt đầu, và thứ tự vẫn có thể chỉnh sửa đến phút cuối. Chính thứ tự hiển thị mới quyết định tài liệu cuối cùng, chứ không phải thứ tự thêm vào.',
      },
    ],
  },

  diviser: {
    fr: [
      {
        q: 'Comment diviser un PDF en plusieurs fichiers par plages de pages ?',
        a: 'Indiquez les plages voulues, par exemple pages 1 à 3 dans un fichier et 4 à 10 dans un autre : VellumPDF produit un PDF propre et téléchargeable par plage.',
      },
      {
        q: 'Peut-on créer plus de deux documents à partir d’un seul PDF ?',
        a: 'Oui, il n’y a pas de limite au nombre de plages définies : un long rapport peut être découpé en autant de chapitres que nécessaire en une seule opération.',
      },
      {
        q: 'La division d’un PDF est-elle gratuite et sans envoi de fichier ?',
        a: 'Oui, la division s’effectue dans votre navigateur, sans transfert du document vers un serveur, sans limite de taille et sans compte.',
      },
          {
        q: 'Reçoit-on plusieurs fichiers ou une archive ?',
        a: 'Cela dépend du nombre de documents produits. Un seul donne un PDF téléchargé directement ; plusieurs sont livrés dans une archive, un fichier par document. En mode « Par plages », chaque virgule de votre saisie crée donc un document distinct.',
      },
      {
        q: 'Les métadonnées du document d’origine sont-elles conservées ?',
        a: 'Non. Chaque document produit est reconstruit à partir de zéro, et seules les pages sélectionnées y sont copiées. Le titre, l’auteur et les autres champs du fichier source ne sont pas repris — pensez à les renseigner ensuite si le document doit être archivé.',
      },
      {
        q: 'Que se passe-t-il si deux plages se recouvrent ?',
        a: 'Rien ne l’empêche : les pages communes sont dupliquées et apparaissent dans les deux documents produits. Ce n’est pas signalé comme une erreur, parce que c’est parfois voulu — un chapitre qu’on veut à la fois seul et dans un ensemble.',
      },
      {
        q: 'Peut-on couper un PDF toutes les deux pages, ou séparer les pages impaires et paires ?',
        a: 'Oui. « Toutes les N pages » découpe le document en paquets réguliers, selon le « Nombre de pages par document » (2 par défaut) ; le dernier paquet peut être plus court. « Pages impaires / paires » produit deux fichiers, l’un avec les pages impaires, l’autre avec les paires, ce qui aide à imprimer en recto verso sur une imprimante qui ne le fait pas seule.',
      },
    ],
    de: [
      {
        q: 'Wie teilt man ein PDF anhand von Seitenbereichen in mehrere Dateien?',
        a: 'Geben Sie die gewünschten Bereiche an, zum Beispiel Seiten 1 bis 3 in eine Datei und 4 bis 10 in eine andere: VellumPDF erzeugt pro Bereich ein sauberes, herunterladbares PDF.',
      },
      {
        q: 'Kann man aus einem einzigen PDF mehr als zwei Dokumente erstellen?',
        a: 'Ja, die Anzahl der festgelegten Bereiche ist nicht begrenzt: Ein langer Bericht lässt sich in einem Durchgang in beliebig viele Kapitel aufteilen.',
      },
      {
        q: 'Ist das Teilen eines PDF kostenlos und ohne Dateiversand?',
        a: 'Ja, die Teilung erfolgt in Ihrem Browser, ohne Übertragung des Dokuments an einen Server, ohne Grössenbeschränkung und ohne Konto.',
      },
          {
        q: 'Erhält man mehrere Dateien oder ein Archiv?',
        a: 'Das hängt von der Anzahl der erzeugten Dokumente ab. Ein einziges wird direkt als PDF heruntergeladen; mehrere werden in einem Archiv geliefert, eine Datei pro Dokument. Im Modus «Nach Seitenbereichen» erzeugt also jedes Komma Ihrer Eingabe ein eigenes Dokument.',
      },
      {
        q: 'Bleiben die Metadaten des Ausgangsdokuments erhalten?',
        a: 'Nein. Jedes erzeugte Dokument wird von Grund auf neu aufgebaut, und nur die gewählten Seiten werden hineinkopiert. Titel, Autor und weitere Felder der Quelldatei werden nicht übernommen — tragen Sie sie nach, wenn das Dokument archiviert werden soll.',
      },
      {
        q: 'Was passiert, wenn sich zwei Bereiche überschneiden?',
        a: 'Nichts hindert daran: Die gemeinsamen Seiten werden dupliziert und erscheinen in beiden erzeugten Dokumenten. Das wird nicht als Fehler gemeldet, denn manchmal ist es gewollt — ein Kapitel, das einzeln und im Ganzen vorliegen soll.',
      },
      {
        q: 'Lässt sich ein PDF alle zwei Seiten teilen oder nach ungeraden und geraden Seiten trennen?',
        a: 'Ja. «Alle N Seiten» teilt das Dokument in gleich grosse Pakete, gemäss «Anzahl Seiten pro Dokument» (standardmässig 2); das letzte Paket kann kürzer sein. «Ungerade / gerade Seiten» erzeugt zwei Dateien, eine mit den ungeraden und eine mit den geraden Seiten: hilfreich, um auf einem Drucker ohne Duplexfunktion beidseitig zu drucken.',
      },
    ],
    it: [
      {
        q: 'Come si divide un PDF in più file per intervalli di pagine?',
        a: 'Indichi gli intervalli desiderati, per esempio le pagine 1-3 in un file e le 4-10 in un altro: VellumPDF produce un PDF pulito e scaricabile per ogni intervallo.',
      },
      {
        q: 'È possibile creare più di due documenti a partire da un solo PDF?',
        a: 'Sì, non c’è alcun limite al numero di intervalli definiti: un rapporto lungo può essere suddiviso in tutti i capitoli necessari in un’unica operazione.',
      },
      {
        q: 'La divisione di un PDF è gratuita e senza invio del file?',
        a: 'Sì, la divisione avviene nel Suo browser, senza trasferire il documento a un server, senza limiti di dimensione e senza account.',
      },
          {
        q: 'Si ricevono più file o un archivio?',
        a: 'Dipende dal numero di documenti prodotti. Uno solo viene scaricato direttamente come PDF; più documenti sono consegnati in un archivio, un file per documento. In modalità «Per intervalli», ogni virgola del Suo inserimento crea quindi un documento distinto.',
      },
      {
        q: 'I metadati del documento d’origine vengono conservati?',
        a: 'No. Ogni documento prodotto è ricostruito da zero, e vi vengono copiate solo le pagine selezionate. Titolo, autore e gli altri campi del file sorgente non vengono ripresi — li compili dopo se il documento deve essere archiviato.',
      },
      {
        q: 'Cosa succede se due intervalli si sovrappongono?',
        a: 'Nulla lo impedisce: le pagine comuni vengono duplicate e compaiono in entrambi i documenti prodotti. Non è segnalato come errore, perché a volte è voluto — un capitolo che si vuole avere sia da solo sia nell’insieme.',
      },
      {
        q: 'Si può dividere un PDF ogni due pagine, o separare le pagine dispari e pari?',
        a: 'Sì. «Ogni N pagine» divide il documento in blocchi regolari, secondo il «Numero di pagine per documento» (2 di norma); l’ultimo blocco può essere più corto. «Pagine dispari / pari» produce due file, uno con le pagine dispari e uno con le pari, utile per stampare fronte-retro con una stampante che non lo fa da sola.',
      },
    ],
    en: [
      {
        q: 'How do I split a PDF into several files by page ranges?',
        a: 'Specify the ranges you want, for example pages 1 to 3 in one file and 4 to 10 in another: VellumPDF produces a clean, downloadable PDF for each range.',
      },
      {
        q: 'Can I create more than two documents from a single PDF?',
        a: 'Yes, there is no limit to the number of ranges you define: a long report can be split into as many chapters as needed in a single pass.',
      },
      {
        q: 'Is splitting a PDF free and does it upload the file anywhere?',
        a: 'It is free, and no. The split is computed in your browser, without the document being transferred to a server, with no size limit and no account.',
      },
          {
        q: 'Do you get several files or one archive?',
        a: 'It depends on how many documents are produced. A single one downloads directly as a PDF; several are delivered in an archive, one file per document. In “By page ranges” mode, each comma you type therefore creates a separate document.',
      },
      {
        q: 'Are the source document’s metadata kept?',
        a: 'No. Each document produced is rebuilt from scratch, and only the selected pages are copied into it. The title, author and other fields of the source file are not carried over — fill them in afterwards if the document is to be archived.',
      },
      {
        q: 'What happens if two ranges overlap?',
        a: 'Nothing prevents it: the shared pages are duplicated and appear in both documents produced. It is not flagged as an error, because it is sometimes intended — a chapter you want both on its own and inside a set.',
      },
      {
        q: 'Can a PDF be split every two pages, or into odd and even pages?',
        a: 'Yes. “Every N pages” cuts the document into regular batches, according to the “Number of pages per document” (2 by default); the last batch may be shorter. “Odd / even pages” produces two files, one with the odd pages and one with the even pages, which helps with double-sided printing on a printer that cannot do it by itself.',
      },
    ],
    es: [
      {
        q: '¿Cómo dividir un PDF en varios archivos por rangos de páginas?',
        a: 'Indique los rangos deseados, por ejemplo páginas 1 a 3 en un archivo y 4 a 10 en otro: VellumPDF genera un PDF limpio y descargable por cada rango.',
      },
      {
        q: '¿Se pueden crear más de dos documentos a partir de un solo PDF?',
        a: 'Sí, no hay límite en el número de rangos definidos: un informe largo puede dividirse en tantos capítulos como haga falta en una sola operación.',
      },
      {
        q: '¿Dividir un PDF es gratuito y sin enviar el archivo?',
        a: 'Es gratuito, y sí: la división se calcula en su navegador, sin transferir el documento a un servidor, sin límite de tamaño y sin cuenta.',
      },
      {
        q: '¿Se obtienen varios archivos o un archivo comprimido?',
        a: 'Depende del número de documentos generados. Uno solo se descarga directamente como PDF; varios se entregan en un archivo comprimido, un fichero por documento. En el modo «Por intervalos», cada coma que escriba crea, por tanto, un documento distinto.',
      },
      {
        q: '¿Se conservan los metadatos del documento de origen?',
        a: 'No. Cada documento producido se reconstruye desde cero, y solo se copian en él las páginas seleccionadas. El título, el autor y los demás campos del archivo de origen no se conservan — recuerde rellenarlos después si el documento debe archivarse.',
      },
      {
        q: '¿Qué ocurre si dos rangos se solapan?',
        a: 'Nada lo impide: las páginas comunes se duplican y aparecen en ambos documentos producidos. No se señala como un error, porque a veces es intencionado — un capítulo que se quiere tener tanto solo como dentro de un conjunto.',
      },
      {
        q: '¿Se puede dividir un PDF cada dos páginas, o separar las páginas impares y pares?',
        a: 'Sí. «Cada N páginas» corta el documento en bloques regulares, según el «Número de páginas por documento» (2 por defecto); el último bloque puede ser más corto. «Páginas impares / pares» genera dos archivos, uno con las páginas impares y otro con las pares, lo que ayuda a imprimir a doble cara con una impresora que no lo hace sola.',
      },
    ],
    pt: [
      {
        q: 'Como dividir um PDF em vários arquivos por intervalos de páginas?',
        a: 'Indique os intervalos desejados, por exemplo páginas 1 a 3 em um arquivo e 4 a 10 em outro: o VellumPDF gera um PDF limpo e pronto para baixar para cada intervalo.',
      },
      {
        q: 'Dá para criar mais de dois documentos a partir de um único PDF?',
        a: 'Sim, não há limite para o número de intervalos definidos: um relatório longo pode ser dividido em quantos capítulos forem necessários em uma única operação.',
      },
      {
        q: 'Dividir um PDF é gratuito e sem enviar o arquivo?',
        a: 'É gratuito, e sim: a divisão é calculada no seu navegador, sem transferir o documento a um servidor, sem limite de tamanho e sem conta.',
      },
      {
        q: 'Obtenho vários arquivos ou um arquivo compactado?',
        a: 'Depende do número de documentos gerados. Um só é baixado diretamente como PDF; vários são entregues em um arquivo compactado, um arquivo por documento. No modo «Por intervalos», cada vírgula digitada cria, portanto, um documento distinto.',
      },
      {
        q: 'Os metadados do documento de origem são preservados?',
        a: 'Não. Cada documento produzido é reconstruído do zero, e só as páginas selecionadas são copiadas para ele. O título, o autor e os demais campos do arquivo de origem não são preservados — lembre-se de preenchê-los depois se o documento precisar ser arquivado.',
      },
      {
        q: 'O que acontece se dois intervalos se sobrepuserem?',
        a: 'Nada impede: as páginas em comum são duplicadas e aparecem nos dois documentos produzidos. Isso não é sinalizado como erro, porque às vezes é intencional — um capítulo que se quer ter tanto sozinho quanto dentro de um conjunto.',
      },
      {
        q: 'É possível dividir um PDF a cada duas páginas, ou separar as páginas ímpares e pares?',
        a: 'Sim. «A cada N páginas» corta o documento em blocos regulares, conforme o «Número de páginas por documento» (2 por padrão); o último bloco pode ser mais curto. «Páginas ímpares / pares» gera dois arquivos, um com as páginas ímpares e outro com as pares, o que ajuda a imprimir frente e verso em uma impressora que não faz isso sozinha.',
      },
    ],
    hi: [
      {
        q: 'किसी PDF को पृष्ठ-सीमाओं के अनुसार कई फ़ाइलों में कैसे विभाजित करें?',
        a: 'मनचाही सीमाएँ बताएँ, जैसे पृष्ठ 1 से 3 एक फ़ाइल में और 4 से 10 दूसरी में: VellumPDF हर सीमा के लिए एक साफ़, डाउनलोड होने वाली PDF बनाता है।',
      },
      {
        q: 'क्या एक ही PDF से दो से ज़्यादा दस्तावेज़ बनाए जा सकते हैं?',
        a: 'हाँ, तय की जा सकने वाली सीमाओं की संख्या पर कोई रोक नहीं: कोई लंबी रिपोर्ट एक ही क्रिया में जितने चाहें उतने अध्यायों में काटी जा सकती है।',
      },
      {
        q: 'क्या PDF का विभाजन मुफ़्त है और बिना फ़ाइल भेजे होता है?',
        a: 'हाँ, विभाजन आपके ब्राउज़र में होता है, दस्तावेज़ किसी सर्वर को भेजे बिना, आकार की सीमा के बिना और बिना खाते के।',
      },
      {
        q: 'क्या कई फ़ाइलें मिलती हैं या एक आर्काइव?',
        a: 'यह बने दस्तावेज़ों की संख्या पर निर्भर है। सिर्फ़ एक हो तो एक PDF सीधे डाउनलोड होती है; कई हों तो वे एक आर्काइव में दिए जाते हैं, हर दस्तावेज़ की एक फ़ाइल। “पृष्ठ-सीमाओं से” मोड में, आपके लिखे में हर अल्पविराम एक अलग दस्तावेज़ बनाता है।',
      },
      {
        q: 'क्या मूल दस्तावेज़ का मेटाडेटा रखा जाता है?',
        a: 'नहीं। हर बनाया गया दस्तावेज़ शून्य से दोबारा बनता है, और सिर्फ़ चुने हुए पृष्ठ उसमें कॉपी होते हैं। स्रोत फ़ाइल का शीर्षक, लेखक और बाकी फ़ील्ड नहीं लिए जाते — अगर दस्तावेज़ को संग्रहित करना है तो उन्हें बाद में भरना याद रखें।',
      },
      {
        q: 'अगर दो सीमाएँ एक-दूसरे पर चढ़ जाएँ तो क्या होता है?',
        a: 'कुछ रोकता नहीं: साझा पृष्ठ दोहराए जाते हैं और दोनों बने दस्तावेज़ों में दिखते हैं। इसे त्रुटि के रूप में नहीं बताया जाता, क्योंकि कभी-कभी यही मक़सद होता है — कोई अध्याय जो अकेला भी चाहिए और किसी समूह में भी।',
      },
      {
        q: 'क्या PDF को हर दो पृष्ठ पर काटा जा सकता है, या विषम और सम पृष्ठ अलग किए जा सकते हैं?',
        a: 'हाँ। “हर N पृष्ठ पर” दस्तावेज़ को “प्रति दस्तावेज़ पृष्ठों की संख्या” (डिफ़ॉल्ट 2) के अनुसार नियमित समूहों में काटता है; आख़िरी समूह छोटा हो सकता है। “विषम / सम पृष्ठ” दो फ़ाइलें बनाता है, एक में विषम पृष्ठ, दूसरी में सम, जो ऐसे प्रिंटर पर दोनों तरफ़ प्रिंट करने में काम आता है जो खुद यह नहीं करता।',
      },
    ],
    ar: [
      {
        q: 'كيف أقسّم ملف PDF إلى عدة ملفات بحسب نطاقات الصفحات؟',
        a: 'حدّد النطاقات المطلوبة، مثلًا الصفحات 1 إلى 3 في ملف و4 إلى 10 في آخر: وينتج VellumPDF ملف PDF نظيفًا وقابلًا للتنزيل لكل نطاق.',
      },
      {
        q: 'هل يمكن إنشاء أكثر من مستندين من ملف PDF واحد؟',
        a: 'نعم، لا يوجد حد لعدد النطاقات المحددة: ويمكن تقطيع تقرير طويل إلى عدد ما تحتاجه من الفصول في عملية واحدة.',
      },
      {
        q: 'هل تقسيم ملف PDF مجاني ودون إرسال ملف؟',
        a: 'نعم، يجري التقسيم داخل متصفحك، دون نقل المستند إلى خادم، ودون حد للحجم وبلا حساب.',
      },
      {
        q: 'هل نتلقى عدة ملفات أم أرشيفًا؟',
        a: 'يتوقف ذلك على عدد المستندات الناتجة. فمستند واحد يعطي ملف PDF يُنزَّل مباشرة؛ وعدة مستندات تُسلَّم في أرشيف، بملف لكل مستند. وفي وضع «حسب النطاقات»، تنشئ كل فاصلة في إدخالك مستندًا مستقلًا.',
      },
      {
        q: 'هل تُحفظ البيانات الوصفية للمستند الأصلي؟',
        a: 'لا. يُعاد بناء كل مستند ناتج من الصفر، وتُنسخ إليه الصفحات المحددة فقط. ولا يُنقل عنوان الملف المصدر ولا مؤلفه ولا حقوله الأخرى — فتذكّر إدخالها بعد ذلك إذا كان المستند سيُؤرشف.',
      },
      {
        q: 'ماذا يحدث إذا تداخل نطاقان؟',
        a: 'لا شيء يمنع ذلك: فتُكرَّر الصفحات المشتركة وتظهر في المستندين الناتجين. ولا يُشار إلى ذلك كخطأ، لأنه مقصود أحيانًا — فصل نريده منفردًا وفي مجموعة في آن واحد.',
      },
      {
        q: 'هل يمكن قص ملف PDF كل صفحتين، أو فصل الصفحات الفردية عن الزوجية؟',
        a: 'نعم. يقطّع «كل N صفحة» المستند إلى حزم منتظمة، بحسب «عدد الصفحات في كل مستند» (2 افتراضيًا)؛ وقد تكون الحزمة الأخيرة أقصر. وينتج «الصفحات الفردية / الزوجية» ملفين، أحدهما بالصفحات الفردية والآخر بالزوجية، مما يساعد في الطباعة على الوجهين بطابعة لا تفعل ذلك وحدها.',
      },
    ],
    th: [
      {
        q: 'แยก PDF เป็นหลายไฟล์ตามช่วงหน้าได้อย่างไร',
        a: 'ระบุช่วงที่ต้องการ เช่น หน้า 1 ถึง 3 ในไฟล์หนึ่ง และ 4 ถึง 10 ในอีกไฟล์ VellumPDF จะสร้าง PDF ที่สะอาดและดาวน์โหลดได้หนึ่งไฟล์ต่อหนึ่งช่วง',
      },
      {
        q: 'สร้างเอกสารมากกว่าสองฉบับจาก PDF ไฟล์เดียวได้หรือไม่',
        a: 'ได้ ไม่มีขีดจำกัดจำนวนช่วงที่กำหนด รายงานยาวแบ่งเป็นกี่บทก็ได้ตามต้องการในการดำเนินการเดียว',
      },
      {
        q: 'การแยก PDF ฟรีและไม่ต้องส่งไฟล์หรือไม่',
        a: 'ใช่ การแยกเกิดขึ้นในเบราว์เซอร์ของคุณ โดยไม่โอนเอกสารไปยังเซิร์ฟเวอร์ ไม่จำกัดขนาด และไม่ต้องมีบัญชี',
      },
      {
        q: 'ได้หลายไฟล์หรือไฟล์เก็บถาวร',
        a: 'ขึ้นอยู่กับจำนวนเอกสารที่สร้าง หากมีฉบับเดียว จะดาวน์โหลด PDF โดยตรง หากมีหลายฉบับ จะส่งมอบเป็นไฟล์เก็บถาวร หนึ่งไฟล์ต่อหนึ่งเอกสาร ในโหมด “ตามช่วงหน้า” เครื่องหมายจุลภาคแต่ละตัวที่คุณป้อนจึงสร้างหนึ่งเอกสารแยก',
      },
      {
        q: 'เมทาดาทาของเอกสารต้นฉบับถูกเก็บไว้หรือไม่',
        a: 'ไม่ แต่ละเอกสารที่สร้างถูกสร้างใหม่ตั้งแต่ศูนย์ และคัดลอกเฉพาะหน้าที่เลือกลงไป ชื่อเรื่อง ผู้เขียน และช่องอื่นของไฟล์ต้นทางไม่ถูกนำมา โปรดกรอกภายหลังหากต้องเก็บถาวรเอกสาร',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากสองช่วงทับซ้อนกัน',
        a: 'ไม่มีอะไรห้าม หน้าที่ซ้ำกันจะถูกทำซ้ำและปรากฏในเอกสารที่สร้างทั้งสองฉบับ ไม่ถือเป็นข้อผิดพลาด เพราะบางครั้งตั้งใจ เช่น บทที่ต้องการทั้งแยกเดี่ยวและอยู่ในชุด',
      },
      {
        q: 'ตัด PDF ทุกสองหน้า หรือแยกหน้าคี่และหน้าคู่ได้หรือไม่',
        a: 'ได้ “ทุก N หน้า” แบ่งเอกสารเป็นชุดสม่ำเสมอตาม “จำนวนหน้าต่อเอกสาร” (ค่าเริ่มต้น 2) ชุดสุดท้ายอาจสั้นกว่า “หน้าคี่ / หน้าคู่” ให้สองไฟล์ ไฟล์หนึ่งมีหน้าคี่ อีกไฟล์มีหน้าคู่ ซึ่งช่วยพิมพ์สองหน้าบนเครื่องพิมพ์ที่พิมพ์สองหน้าเองไม่ได้',
      },
    ],
    ja: [
      {
        q: '1つのPDFを、ページ範囲ごとに複数のファイルに分割するには？',
        a: '希望する範囲を指定します。たとえば、1〜3ページを1つのファイルに、4〜10ページを別のファイルに。VellumPDFは、範囲ごとに、きれいで、すぐダウンロードできるPDFを作ります。',
      },
      {
        q: '1つのPDFから、3つ以上のドキュメントを作れますか？',
        a: 'はい。指定できる範囲の数に上限はありません。長い報告書を、必要なだけの章に、1回の操作で分割できます。',
      },
      {
        q: 'PDFの分割は、無料で、ファイルを送信せずに行えますか？',
        a: '無料で、はい。分割は、お使いのブラウザー内で計算され、ドキュメントがサーバーに移されることも、サイズの上限も、アカウントも、ありません。',
      },
      {
        q: '複数のファイルが得られますか、それとも圧縮ファイルですか？',
        a: '作成されるドキュメントの数によります。1つだけなら、PDFとして直接ダウンロードされます。複数なら、圧縮ファイルで届き、ドキュメントごとに1つのファイルが入ります。「範囲を指定」モードでは、入力したカンマごとに、別々のドキュメントが1つずつ作られます。',
      },
      {
        q: '元のドキュメントのメタデータは、保たれますか？',
        a: 'いいえ。作成される各ドキュメントは、ゼロから再構築され、選んだページだけがコピーされます。元のファイルのタイトル、作成者、その他の項目は保たれません。ドキュメントを保管する必要があるなら、あとで入力し直してください。',
      },
      {
        q: '2つの範囲が重なると、どうなりますか？',
        a: '何も妨げません。共通するページは複製され、作成された2つのドキュメントの両方に現れます。これはエラーとして示されません。意図的な場合もあるためです。たとえば、1つの章を、単独でも、全体の一部としても持ちたい場合です。',
      },
      {
        q: 'PDFを2ページごとに分割したり、奇数ページと偶数ページに分けたりできますか？',
        a: 'はい。「Nページごと」は、「1つのドキュメントあたりのページ数」（既定は2）に従って、ドキュメントを一定のまとまりに切ります。最後のまとまりは、短くなることがあります。「奇数 / 偶数ページ」は、奇数ページのファイルと偶数ページのファイルの2つを作ります。両面印刷を自動でしてくれないプリンターで、役に立ちます。',
      },
    ],
    uk: [
      {
        q: 'Як розділити PDF на кілька файлів за діапазонами сторінок?',
        a: 'Вкажіть потрібні діапазони, наприклад сторінки 1-3 в один файл і 4-10 в інший: VellumPDF створює чистий PDF, готовий до завантаження, для кожного діапазону.',
      },
      {
        q: 'Чи можна створити понад два документи з одного PDF?',
        a: 'Так, кількість заданих діапазонів не обмежена: довгий звіт можна розрізати на стільки розділів, скільки потрібно, за одну операцію.',
      },
      {
        q: 'Чи розділення PDF безкоштовне й без надсилання файлу?',
        a: 'Так, розділення виконується у Вашому браузері, без передавання документа на сервер, без обмеження розміру й без облікового запису.',
      },
      {
        q: 'Отримуємо кілька файлів чи архів?',
        a: 'Це залежить від кількості створених документів. Один дає PDF, що завантажується безпосередньо; кілька надаються в архіві, по одному файлу на документ. У режимі «За діапазонами» кожна кома у Вашому введенні створює окремий документ.',
      },
      {
        q: 'Чи зберігаються метадані початкового документа?',
        a: 'Ні. Кожен створений документ будується з нуля, і в нього копіюються лише вибрані сторінки. Заголовок, автор та інші поля вихідного файлу не переносяться: не забудьте заповнити їх згодом, якщо документ треба архівувати.',
      },
      {
        q: 'Що відбувається, якщо два діапазони перетинаються?',
        a: 'Ніщо цьому не заважає: спільні сторінки дублюються й зʼявляються в обох створених документах. Це не позначається як помилка, бо іноді це задумано: розділ, який потрібен і окремо, і в складі цілого.',
      },
      {
        q: 'Чи можна розрізати PDF через кожні дві сторінки або відокремити непарні й парні сторінки?',
        a: 'Так. «Кожні N сторінок» розрізає документ на регулярні пакети за «Кількістю сторінок на документ» (за замовчуванням 2); останній пакет може бути коротшим. «Непарні / парні сторінки» дає два файли: один із непарними сторінками, інший із парними, що допомагає друкувати з двох боків на принтері, який цього не вміє сам.',
      },
    ],
    ko: [
      {
        q: '페이지 범위로 PDF 하나를 여러 파일로 나누려면 어떻게 하나요?',
        a: '원하는 범위를 지정하세요. 예를 들어 1~3페이지는 한 파일로, 4~10페이지는 다른 파일로 지정하면 VellumPDF가 각 범위마다 깔끔한 PDF를 만들어 내려받을 수 있게 합니다.',
      },
      {
        q: 'PDF 하나에서 문서를 둘보다 많이 만들 수 있나요?',
        a: '네, 지정할 수 있는 범위의 수에는 제한이 없습니다. 긴 보고서를 한 번의 작업으로 필요한 만큼의 장으로 나눌 수 있습니다.',
      },
      {
        q: 'PDF 분할은 무료이며 파일을 전송하지 않나요?',
        a: '무료이며, 전송하지 않습니다. 분할은 브라우저에서 계산되므로 문서를 서버로 옮기지 않으며, 크기 제한도 계정도 없습니다.',
      },
      {
        q: '여러 파일로 받나요, 압축 파일 하나로 받나요?',
        a: '만들어지는 문서의 수에 따라 다릅니다. 하나면 PDF로 바로 내려받고, 여러 개면 문서당 파일 하나씩 ZIP 파일로 제공됩니다. 「범위별」 모드에서는 입력한 쉼표 하나하나가 별도의 문서를 만듭니다.',
      },
      {
        q: '원본 문서의 메타데이터는 유지되나요?',
        a: '아니요. 만들어지는 각 문서는 처음부터 다시 구성되며, 선택한 페이지만 복사됩니다. 원본 파일의 제목, 작성자, 기타 필드는 유지되지 않으므로, 문서를 보관해야 한다면 나중에 채워 주세요.',
      },
      {
        q: '두 범위가 겹치면 어떻게 되나요?',
        a: '막지 않습니다. 공통 페이지는 복제되어 만들어지는 두 문서에 모두 나타납니다. 의도한 경우가 있으므로 오류로 표시하지 않습니다. 예를 들어 어떤 장을 단독으로도, 묶음 안에서도 가지고 싶을 때입니다.',
      },
      {
        q: 'PDF를 두 페이지마다 나누거나 홀수 페이지와 짝수 페이지로 나눌 수 있나요?',
        a: '네. 「N페이지마다」는 「문서당 페이지 수」(기본값 2)에 따라 문서를 일정한 묶음으로 자르며, 마지막 묶음은 더 짧을 수 있습니다. 「홀수 / 짝수 페이지」는 홀수 페이지 파일과 짝수 페이지 파일 두 개를 만들어, 양면 인쇄를 스스로 하지 못하는 프린터에서 양면으로 인쇄할 때 도움이 됩니다.',
      },
    ],
    ru: [
      {
        q: 'Как разделить PDF на несколько файлов по диапазонам страниц?',
        a: 'Укажите нужные диапазоны, например страницы 1–3 в одном файле и 4–10 в другом: VellumPDF создаёт аккуратный PDF, который можно скачать, для каждого диапазона.',
      },
      {
        q: 'Можно ли создать из одного PDF более двух документов?',
        a: 'Да, число заданных диапазонов не ограничено: длинный отчёт можно разрезать на столько глав, сколько нужно, за одну операцию.',
      },
      {
        q: 'Разделение PDF бесплатное и без отправки файла?',
        a: 'Да, разделение выполняется в вашем браузере, без передачи документа на сервер, без ограничения размера и без аккаунта.',
      },
      {
        q: 'Получаешь несколько файлов или архив?',
        a: 'Это зависит от числа созданных документов. Один документ даёт PDF, скачиваемый напрямую; несколько поставляются в архиве, по одному файлу на документ. Поэтому в режиме «По диапазонам» каждая запятая в вашем вводе создаёт отдельный документ.',
      },
      {
        q: 'Сохраняются ли метаданные исходного документа?',
        a: 'Нет. Каждый созданный документ собирается с нуля, и в него копируются только выбранные страницы. Название, автор и другие поля исходного файла не переносятся — не забудьте заполнить их потом, если документ нужно архивировать.',
      },
      {
        q: 'Что будет, если два диапазона пересекаются?',
        a: 'Этому ничто не мешает: общие страницы дублируются и появляются в обоих созданных документах. Это не считается ошибкой, потому что иногда так и нужно — глава, которая нужна и отдельно, и в составе целого.',
      },
      {
        q: 'Можно ли разрезать PDF через каждые две страницы или разделить нечётные и чётные страницы?',
        a: 'Да. «Каждые N страниц» режет документ на равные группы согласно «Числу страниц в одном документе» (по умолчанию 2); последняя группа может быть короче. «Нечётные / чётные страницы» создаёт два файла: один с нечётными страницами, другой с чётными, что помогает печатать с двух сторон на принтере, который не умеет делать это сам.',
      },
    ],
    zh: [
      {
        q: '如何按页码范围，把一个 PDF 拆分成多个文件？',
        a: '指明想要的范围，例如把第 1 至 3 页放在一个文件里，把第 4 至 10 页放在另一个文件里：VellumPDF 会为每个范围生成一个整洁、可下载的 PDF。',
      },
      {
        q: '可以从一个 PDF 创建两个以上的文档吗？',
        a: '可以，所定义的范围数量没有限制：一份很长的报告，可以一次操作就按需要切分成任意多个章节。',
      },
      {
        q: '拆分 PDF 是免费的，并且不发送文件吗？',
        a: '是的，拆分在您的浏览器中进行，不会把文档传输到服务器，没有大小限制，也无需账号。',
      },
      {
        q: '得到的是多个文件，还是一个压缩包？',
        a: '这取决于生成的文档数量。只有一个时，会直接下载一个 PDF；有多个时，则放在一个压缩包中交付，每个文档一个文件。因此，在“按页码范围”模式下，您输入的每一个逗号，都会生成一个独立的文档。',
      },
      {
        q: '原始文档的元数据会保留吗？',
        a: '不会。生成的每个文档都是从零重建的，只复制所选的页面。源文件的标题、作者和其他字段都不会带过来——如果文档需要归档，请事后记得填写。',
      },
      {
        q: '如果两个范围有重叠，会怎样？',
        a: '没有任何东西阻止这样做：共有的页面会被复制，出现在生成的两个文档中。这不会被当作错误提示，因为有时这正是想要的结果——一个既想单独成册、又想放在整体之中的章节。',
      },
      {
        q: '可以每隔两页切开一个 PDF，或者把奇数页和偶数页分开吗？',
        a: '可以。“每 N 页一个”会按“每个文档的页数”（默认为 2），把文档切分成固定的批次；最后一批可能更短。“奇数页 / 偶数页”会生成两个文件，一个是奇数页，一个是偶数页，这有助于在自己不能双面打印的打印机上进行双面打印。',
      },
    ],
    pl: [
      {
        q: 'Jak podzielić plik PDF na kilka plików według zakresów stron?',
        a: 'Wskaż wybrane zakresy, na przykład strony od 1 do 3 w jednym pliku i od 4 do 10 w drugim: VellumPDF tworzy dla każdego zakresu czysty plik PDF gotowy do pobrania.',
      },
      {
        q: 'Czy można utworzyć więcej niż dwa dokumenty z jednego pliku PDF?',
        a: 'Tak, nie ma limitu liczby zdefiniowanych zakresów: długi raport można podzielić na tyle rozdziałów, ile potrzeba, w jednej operacji.',
      },
      {
        q: 'Czy dzielenie pliku PDF jest darmowe i bez wysyłania pliku?',
        a: 'Jest darmowe, i tak: podział jest obliczany w Twojej przeglądarce, bez przesyłania dokumentu na serwer, bez limitu rozmiaru i bez konta.',
      },
      {
        q: 'Otrzymuję kilka plików czy jeden spakowany plik?',
        a: 'Zależy od liczby wygenerowanych dokumentów. Jeden jest pobierany bezpośrednio jako PDF; kilka jest dostarczanych w spakowanym pliku, jeden plik na dokument. W trybie „Według zakresów” każdy wpisany przecinek tworzy więc osobny dokument.',
      },
      {
        q: 'Czy metadane dokumentu źródłowego są zachowywane?',
        a: 'Nie. Każdy utworzony dokument jest odbudowywany od zera, a tylko wybrane strony są do niego kopiowane. Tytuł, autor i pozostałe pola pliku źródłowego nie są zachowywane — pamiętaj, aby je uzupełnić potem, jeśli dokument ma być archiwizowany.',
      },
      {
        q: 'Co się stanie, jeśli dwa zakresy się nakładają?',
        a: 'Nic nie stoi na przeszkodzie: wspólne strony są duplikowane i pojawiają się w obu utworzonych dokumentach. Nie jest to sygnalizowane jako błąd, bo czasem jest to celowe — rozdział, który ma się chcieć mieć zarówno osobno, jak i w całości.',
      },
      {
        q: 'Czy można podzielić plik PDF co dwie strony albo rozdzielić strony nieparzyste i parzyste?',
        a: 'Tak. „Co N stron” tnie dokument na regularne bloki, według „Liczby stron na dokument” (domyślnie 2); ostatni blok może być krótszy. „Strony nieparzyste / parzyste” tworzy dwa pliki, jeden ze stronami nieparzystymi, a drugi z parzystymi, co pomaga wydrukować dwustronnie na drukarce, która nie robi tego sama.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF sayfa aralıklarına göre birden çok dosyaya nasıl bölünür?',
        a: 'İstenen aralıkları belirtin, örneğin bir dosyada 1’den 3’e ve diğerinde 4’ten 10’a sayfalar: VellumPDF her aralık için temiz ve indirmeye hazır bir PDF oluşturur.',
      },
      {
        q: 'Tek bir PDF’ten ikiden fazla belge oluşturulabilir mi?',
        a: 'Evet, tanımlanan aralık sayısında bir sınır yoktur: uzun bir rapor, tek bir işlemde gereken kadar bölüme ayrılabilir.',
      },
      {
        q: 'Bir PDF’i bölmek ücretsiz mi ve dosya gönderilmeden mi yapılıyor?',
        a: 'Ücretsizdir, ve evet: bölme tarayıcınızda hesaplanır, belgeyi bir sunucuya aktarmadan, boyut sınırı olmadan ve hesap gerekmeden.',
      },
      {
        q: 'Birden çok dosya mı yoksa sıkıştırılmış bir dosya mı elde ediyorum?',
        a: 'Oluşturulan belge sayısına bağlıdır. Bir tanesi doğrudan PDF olarak indirilir; birden fazlası, her belge için bir dosya olacak şekilde sıkıştırılmış bir dosyada teslim edilir. «Aralıklara göre» modunda, yazılan her virgül dolayısıyla ayrı bir belge oluşturur.',
      },
      {
        q: 'Kaynak belgenin meta verileri korunuyor mu?',
        a: 'Hayır. Üretilen her belge sıfırdan yeniden oluşturulur, ve yalnızca seçilen sayfalar ona kopyalanır. Kaynak dosyanın başlığı, yazarı ve diğer alanları korunmaz — belge arşivlenmesi gerekirse daha sonra bunları doldurmayı unutmayın.',
      },
      {
        q: 'İki aralık çakışırsa ne olur?',
        a: 'Hiçbir şey engel olmaz: ortak sayfalar çoğaltılır ve üretilen iki belgede de görünür. Bu bir hata olarak işaretlenmez, çünkü bazen kasıtlıdır — hem tek başına hem de bir bütün içinde istenen bir bölüm.',
      },
      {
        q: 'Bir PDF her iki sayfada bir bölünebilir, veya tek ve çift sayfalar ayrılabilir mi?',
        a: 'Evet. «Her N sayfada bir», belgeyi «Belge başına sayfa sayısı»na (varsayılan 2) göre düzenli bloklara keser; son blok daha kısa olabilir. «Tek / çift sayfalar», biri tek sayfalarla diğeri çift sayfalarla olmak üzere iki dosya oluşturur, bu da kendi kendine yapmayan bir yazıcıda çift taraflı yazdırmaya yardımcı olur.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara membagi PDF menjadi beberapa berkas berdasarkan rentang halaman?',
        a: 'Tentukan rentang yang diinginkan, misalnya halaman 1 sampai 3 dalam satu berkas dan 4 sampai 10 di berkas lain: VellumPDF menghasilkan PDF yang rapi dan dapat diunduh per rentang.',
      },
      {
        q: 'Bisakah lebih dari dua dokumen dibuat dari satu PDF?',
        a: 'Bisa, tidak ada batas jumlah rentang yang ditentukan: laporan panjang dapat dipotong menjadi sebanyak bab yang diperlukan dalam satu operasi.',
      },
      {
        q: 'Apakah pembagian PDF gratis dan tanpa pengiriman berkas?',
        a: 'Ya, pembagian dilakukan di peramban Anda, tanpa mengirim dokumen ke server, tanpa batas ukuran, dan tanpa akun.',
      },
      {
        q: 'Apakah hasilnya berupa beberapa berkas atau satu arsip?',
        a: 'Tergantung jumlah dokumen yang dihasilkan. Satu dokumen menghasilkan PDF yang langsung diunduh; beberapa dokumen dikirim dalam satu arsip, satu berkas per dokumen. Dalam mode «Berdasarkan rentang», setiap koma pada masukan Anda membuat satu dokumen terpisah.',
      },
      {
        q: 'Apakah metadata dokumen asli tetap dipertahankan?',
        a: 'Tidak. Setiap dokumen yang dihasilkan dibangun ulang dari awal, dan hanya halaman terpilih yang disalin ke dalamnya. Judul, penulis, dan bidang lain dari berkas sumber tidak dipertahankan — isi kembali jika dokumen perlu diarsipkan.',
      },
      {
        q: 'Apa yang terjadi jika dua rentang saling tumpang tindih?',
        a: 'Tidak ada yang mencegahnya: halaman yang sama akan digandakan dan muncul di kedua dokumen yang dihasilkan. Ini tidak ditandai sebagai kesalahan, karena terkadang memang disengaja — sebuah bab yang ingin dijadikan berkas sendiri sekaligus tetap ada dalam kumpulan.',
      },
      {
        q: 'Bisakah PDF dipotong setiap dua halaman, atau dipisahkan antara halaman ganjil dan genap?',
        a: 'Bisa. «Setiap N halaman» membagi dokumen menjadi kelompok teratur, sesuai «Jumlah halaman per dokumen» (2 secara baku); kelompok terakhir bisa lebih pendek. «Halaman ganjil / genap» menghasilkan dua berkas, satu berisi halaman ganjil dan satu lagi halaman genap, yang membantu mencetak bolak-balik pada printer yang tidak bisa melakukannya sendiri.',
      },
    ],
    nl: [
      {
        q: 'Hoe splits ik een pdf op in meerdere bestanden per paginabereik?',
        a: 'Geef de gewenste bereiken op, bijvoorbeeld pagina’s 1 tot 3 in één bestand en 4 tot 10 in een ander: VellumPDF genereert voor elk bereik een schone, downloadklare pdf.',
      },
      {
        q: 'Kan ik meer dan twee documenten maken uit één pdf?',
        a: 'Ja, er is geen limiet op het aantal gedefinieerde bereiken: een lang rapport kan in één bewerking worden opgesplitst in zoveel hoofdstukken als nodig.',
      },
      {
        q: 'Is het splitsen van een pdf gratis en zonder het bestand te versturen?',
        a: 'Het is gratis, en ja: het splitsen wordt berekend in uw browser, zonder het document naar een server te sturen, zonder groottelimiet en zonder account.',
      },
      {
        q: 'Krijg ik meerdere bestanden of één gecomprimeerd bestand terug?',
        a: 'Dat hangt af van het aantal gegenereerde documenten. Is er maar één, dan wordt dit rechtstreeks als pdf gedownload; zijn het er meerdere, dan worden ze geleverd in één gecomprimeerd bestand, met één bestand per document. In de modus „Per bereik” maakt elke ingevoerde komma dus een apart document aan.',
      },
      {
        q: 'Blijven de metadata van het brondocument behouden?',
        a: 'Nee. Elk geproduceerd document wordt volledig opnieuw opgebouwd, en alleen de geselecteerde pagina’s worden erin gekopieerd. De titel, de auteur en de overige velden van het bronbestand blijven niet behouden — vul deze achteraf opnieuw in als het document gearchiveerd moet worden.',
      },
      {
        q: 'Wat gebeurt er als twee bereiken elkaar overlappen?',
        a: 'Niets houdt dat tegen: de gemeenschappelijke pagina’s worden gedupliceerd en verschijnen in beide geproduceerde documenten. Dit wordt niet als fout gemeld, omdat het soms bewust is — een hoofdstuk dat u zowel apart als binnen een geheel wilt hebben.',
      },
      {
        q: 'Kan ik een pdf om de twee pagina’s splitsen, of de oneven en even pagina’s scheiden?',
        a: 'Ja. „Om de N pagina’s” knipt het document in regelmatige blokken, volgens het „Aantal pagina’s per document” (standaard 2); het laatste blok kan korter zijn. „Oneven / even pagina’s” genereert twee bestanden, één met de oneven pagina’s en één met de even, wat helpt bij dubbelzijdig afdrukken op een printer die dat niet zelf kan.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để chia một tệp PDF thành nhiều tệp theo khoảng trang?',
        a: 'Nhập vào các khoảng trang mong muốn, ví dụ trang 1 đến 3 vào một tệp và 4 đến 10 vào tệp khác: VellumPDF tạo ra một tệp PDF gọn gàng, tải xuống được cho mỗi khoảng.',
      },
      {
        q: 'Có thể tạo hơn hai tài liệu từ một tệp PDF duy nhất không?',
        a: 'Có, không có giới hạn về số lượng khoảng trang được xác định: một báo cáo dài có thể được chia thành bao nhiêu chương cần thiết chỉ trong một lần thao tác.',
      },
      {
        q: 'Việc chia tệp PDF có miễn phí và không gửi tệp đi đâu không?',
        a: 'Đây là việc miễn phí, và đúng vậy: việc chia được tính toán ngay trong trình duyệt của bạn, không truyền tài liệu lên máy chủ, không giới hạn dung lượng và không cần tài khoản.',
      },
      {
        q: 'Tôi sẽ nhận được nhiều tệp riêng lẻ hay một tệp nén?',
        a: 'Điều đó tùy thuộc vào số lượng tài liệu được tạo ra. Nếu chỉ có một, nó sẽ được tải xuống trực tiếp dưới dạng PDF; nếu có nhiều, chúng sẽ được đóng gói trong một tệp nén, mỗi tài liệu một tệp. Ở chế độ «Theo khoảng trang», mỗi dấu phẩy bạn nhập vào sẽ tạo ra một tài liệu riêng biệt.',
      },
      {
        q: 'Siêu dữ liệu của tài liệu gốc có được giữ lại không?',
        a: 'Không. Mỗi tài liệu được tạo ra đều được dựng lại từ đầu, và chỉ những trang đã chọn mới được sao chép vào đó. Tiêu đề, tác giả và các trường khác của tệp gốc không được giữ lại — hãy nhớ điền lại chúng sau đó nếu tài liệu cần được lưu trữ.',
      },
      {
        q: 'Điều gì xảy ra nếu hai khoảng trang chồng lên nhau?',
        a: 'Không có gì ngăn cản điều đó: các trang trùng nhau sẽ được nhân đôi và xuất hiện trong cả hai tài liệu được tạo ra. Đây không được coi là lỗi, vì đôi khi đó là điều có chủ đích — một chương mà bạn muốn có riêng lẻ lẫn nằm trong một tập hợp.',
      },
      {
        q: 'Có thể chia một tệp PDF cứ hai trang một, hoặc tách trang lẻ và trang chẵn không?',
        a: 'Có. «Cứ N trang một» cắt tài liệu thành các gói đều nhau, theo «Số trang mỗi tài liệu» (mặc định là 2); gói cuối cùng có thể ngắn hơn. «Trang lẻ / chẵn» tạo ra hai tệp, một tệp chứa các trang lẻ, tệp kia chứa các trang chẵn, giúp ích khi in hai mặt trên một máy in không tự làm được việc đó.',
      },
    ],
  },

  'extraire-pages': {
    fr: [
      {
        q: 'Comment extraire seulement certaines pages d’un PDF ?',
        a: 'Déposez le PDF, indiquez les pages à garder dans le champ de saisie — numéros isolés et plages, par exemple « 1, 3, 5-8 » — puis exportez. Les pages non retenues n’apparaissent pas dans le fichier produit.',
      },
      {
        q: 'Peut-on extraire des pages non consécutives d’un long PDF ?',
        a: 'Oui : le champ accepte des numéros isolés et des plages séparés par des virgules, ce qui permet de piocher des pages dispersées dans un document volumineux plutôt qu’une seule plage continue.',
      },
      {
        q: 'L’extraction de pages envoie-t-elle mon document à un serveur ?',
        a: 'Non, l’extraction est calculée par votre navigateur, sans envoi préalable du document original ; l’outil est gratuit et sans limite de taille.',
      },
          {
        q: 'Dans quel ordre les pages sortent-elles si je les saisis en désordre ?',
        a: 'Toujours dans l’ordre du document d’origine. Saisir « 5, 1, 3 » produit un document où les pages se suivent 1, 3, 5. L’ordre de frappe n’a aucune influence : pour réordonner des pages, c’est l’outil d’organisation qu’il faut.',
      },
      {
        q: 'Que devient un numéro de page qui n’existe pas ?',
        a: 'Il est ignoré silencieusement lors de l’analyse de votre saisie. Le message « aucune page ne correspond » n’apparaît que si, après ce filtrage, il ne reste plus rien du tout. Vérifiez donc le nombre de pages annoncé après extraction.',
      },
      {
        q: 'Obtient-on un fichier par page ou un seul document ?',
        a: 'Un seul document, contenant les pages retenues dans l’ordre du fichier d’origine. Pour obtenir un fichier séparé par groupe de pages, c’est l’outil de division qu’il faut utiliser.',
      },
    ],
    de: [
      {
        q: 'Wie extrahiert man nur bestimmte Seiten aus einem PDF?',
        a: 'Legen Sie das PDF ab, tragen Sie die zu behaltenden Seiten in das Eingabefeld ein — einzelne Zahlen und Bereiche, etwa «1, 3, 5-8» — und exportieren Sie. Nicht ausgewählte Seiten erscheinen nicht in der erzeugten Datei.',
      },
      {
        q: 'Kann man nicht zusammenhängende Seiten aus einem langen PDF extrahieren?',
        a: 'Ja: Das Feld nimmt einzelne Seitenzahlen und Bereiche entgegen, durch Kommas getrennt, sodass Sie verstreute Seiten aus einem umfangreichen Dokument auswählen können, nicht nur einen einzelnen zusammenhängenden Bereich.',
      },
      {
        q: 'Wird mein Dokument bei der Seitenextraktion an einen Server gesendet?',
        a: 'Nein, die Extraktion wird von Ihrem Browser berechnet, ohne vorherigen Versand des Originaldokuments; das Werkzeug ist kostenlos und ohne Grössenbeschränkung.',
      },
          {
        q: 'In welcher Reihenfolge kommen die Seiten heraus, wenn ich sie ungeordnet eingebe?',
        a: 'Immer in der Reihenfolge des Ausgangsdokuments. Die Eingabe «5, 1, 3» ergibt ein Dokument mit den Seiten 1, 3, 5. Die Eingabereihenfolge spielt keine Rolle: Zum Umsortieren von Seiten dient das Werkzeug zum Sortieren.',
      },
      {
        q: 'Was geschieht mit einer Seitenzahl, die es nicht gibt?',
        a: 'Sie wird bei der Auswertung Ihrer Eingabe stillschweigend übergangen. Die Meldung «keine Seite entspricht der Auswahl» erscheint erst, wenn nach dieser Filterung gar nichts mehr übrig ist. Prüfen Sie deshalb die angezeigte Seitenzahl nach der Extraktion.',
      },
      {
        q: 'Erhält man eine Datei je Seite oder ein einziges Dokument?',
        a: 'Ein einziges Dokument mit den gewählten Seiten in der Reihenfolge der Ausgangsdatei. Für je eine Datei pro Seitengruppe ist das Werkzeug zum Teilen zuständig.',
      },
    ],
    it: [
      {
        q: 'Come si estraggono solo alcune pagine da un PDF?',
        a: 'Depositi il PDF, indichi le pagine da conservare nel campo di inserimento — numeri singoli e intervalli, per esempio «1, 3, 5-8» — ed esporti. Le pagine non selezionate non compaiono nel file prodotto.',
      },
      {
        q: 'È possibile estrarre pagine non consecutive da un PDF lungo?',
        a: 'Sì: il campo accetta numeri singoli e intervalli separati da virgole, il che permette di scegliere pagine sparse in un documento voluminoso, non solo un unico intervallo continuo.',
      },
      {
        q: 'L’estrazione delle pagine invia il mio documento a un server?',
        a: 'No, l’estrazione viene calcolata dal Suo browser, senza invio preventivo del documento originale; lo strumento è gratuito e senza limiti di dimensione.',
      },
          {
        q: 'In quale ordine escono le pagine se le inserisco in disordine?',
        a: 'Sempre nell’ordine del documento d’origine. Inserire «5, 1, 3» produce un documento in cui le pagine si susseguono 1, 3, 5. L’ordine di digitazione non ha alcuna influenza: per riordinare le pagine serve lo strumento di organizzazione.',
      },
      {
        q: 'Che ne è di un numero di pagina inesistente?',
        a: 'Viene ignorato in silenzio durante l’analisi della Sua selezione. Il messaggio «nessuna pagina corrisponde» appare solo se, dopo questo filtro, non resta più nulla. Verifichi quindi il numero di pagine indicato dopo l’estrazione.',
      },
      {
        q: 'Si ottiene un file per pagina o un solo documento?',
        a: 'Un solo documento, con le pagine scelte nell’ordine del file d’origine. Per ottenere un file separato per gruppo di pagine serve lo strumento di divisione.',
      },
    ],
    en: [
      {
        q: 'How do I extract only certain pages from a PDF?',
        a: 'Drop in the PDF, type the pages to keep in the input field — single numbers and ranges, for example “1, 3, 5-8” — then export. Pages you did not list do not appear in the resulting file.',
      },
      {
        q: 'Can I extract non-consecutive pages from a long PDF?',
        a: 'Yes: the field accepts single page numbers and ranges separated by commas, so you can pick scattered pages from a large document rather than being limited to a single continuous range.',
      },
      {
        q: 'Does extracting pages send my document to a server?',
        a: 'No, the extraction is computed by your browser, with no prior upload of the original document; the tool is free with no size limit.',
      },
          {
        q: 'In what order do pages come out if I type them out of order?',
        a: 'Always in the order of the source document. Typing “5, 1, 3” produces a document whose pages run 1, 3, 5. The typing order has no effect: to reorder pages, the organising tool is the one you want.',
      },
      {
        q: 'What becomes of a page number that does not exist?',
        a: 'It is silently ignored when your entry is parsed. The message saying no page matches only appears if nothing at all is left after that filtering. So check the page count reported after extraction.',
      },
      {
        q: 'Do you get one file per page or a single document?',
        a: 'A single document, with the chosen pages in the order of the source file. For a separate file per group of pages, the splitting tool is the right one.',
      },
    ],
    es: [
      {
        q: '¿Cómo extraer solo ciertas páginas de un PDF?',
        a: 'Suelte el PDF, indique las páginas que desea conservar en el campo de entrada — números sueltos y rangos, por ejemplo «1, 3, 5-8» — y luego exporte. Las páginas no incluidas no aparecen en el archivo generado.',
      },
      {
        q: '¿Se pueden extraer páginas no consecutivas de un PDF largo?',
        a: 'Sí: el campo acepta números sueltos y rangos separados por comas, lo que permite escoger páginas dispersas en un documento voluminoso en lugar de un único rango continuo.',
      },
      {
        q: '¿La extracción de páginas envía mi documento a un servidor?',
        a: 'No, la extracción la calcula su navegador, sin envío previo del documento original; la herramienta es gratuita y sin límite de tamaño.',
      },
      {
        q: '¿En qué orden salen las páginas si las escribo en desorden?',
        a: 'Siempre en el orden del documento original. Escribir «5, 1, 3» produce un documento cuyas páginas se suceden 1, 3, 5. El orden de escritura no tiene ninguna influencia: para reordenar páginas hace falta la herramienta de organización.',
      },
      {
        q: '¿Qué ocurre con un número de página que no existe?',
        a: 'Se ignora silenciosamente al analizar su entrada. El mensaje «ninguna página coincide» solo aparece si, tras ese filtrado, no queda absolutamente nada. Compruebe, por tanto, el número de páginas indicado tras la extracción.',
      },
      {
        q: '¿Se obtiene un archivo por página o un solo documento?',
        a: 'Un solo documento, con las páginas conservadas en el orden del archivo original. Para obtener un archivo separado por grupo de páginas hay que usar la herramienta de división.',
      },
    ],
    pt: [
      {
        q: 'Como extrair só algumas páginas de um PDF?',
        a: 'Solte o PDF, indique as páginas que deseja manter no campo de entrada — números soltos e intervalos, por exemplo «1, 3, 5-8» — e depois exporte. As páginas não incluídas não aparecem no arquivo gerado.',
      },
      {
        q: 'Dá para extrair páginas não consecutivas de um PDF longo?',
        a: 'Sim: o campo aceita números soltos e intervalos separados por vírgulas, o que permite escolher páginas espalhadas em um documento volumoso em vez de um único intervalo contínuo.',
      },
      {
        q: 'A extração de páginas envia o meu documento a um servidor?',
        a: 'Não, a extração é calculada pelo seu navegador, sem envio prévio do documento original; a ferramenta é gratuita e sem limite de tamanho.',
      },
      {
        q: 'Em que ordem saem as páginas se eu as digitar fora de ordem?',
        a: 'Sempre na ordem do documento original. Digitar «5, 1, 3» produz um documento cujas páginas se sucedem 1, 3, 5. A ordem de digitação não tem nenhuma influência: para reordenar páginas, é preciso a ferramenta de organização.',
      },
      {
        q: 'O que acontece com um número de página que não existe?',
        a: 'Ele é ignorado silenciosamente na análise da sua entrada. A mensagem «nenhuma página corresponde» só aparece se, depois dessa filtragem, não sobrar absolutamente nada. Confira, portanto, o número de páginas indicado depois da extração.',
      },
      {
        q: 'Obtenho um arquivo por página ou um único documento?',
        a: 'Um único documento, com as páginas mantidas na ordem do arquivo original. Para obter um arquivo separado por grupo de páginas, é preciso usar a ferramenta de divisão.',
      },
    ],
    hi: [
      {
        q: 'PDF से सिर्फ़ कुछ ख़ास पृष्ठ कैसे निकालें?',
        a: 'PDF छोड़ें, रखने वाले पृष्ठ लिखने वाले फ़ील्ड में बताएँ — अलग-अलग नंबर और सीमाएँ, जैसे “1, 3, 5-8” — फिर एक्सपोर्ट करें। न चुने गए पृष्ठ बनने वाली फ़ाइल में नहीं आते।',
      },
      {
        q: 'क्या किसी लंबी PDF से अलग-अलग जगह के पृष्ठ निकाले जा सकते हैं?',
        a: 'हाँ: फ़ील्ड अल्पविराम से अलग अलग-अलग नंबर और सीमाएँ स्वीकार करता है, जिससे किसी भारी दस्तावेज़ में बिखरे पृष्ठ एक अकेली लगातार सीमा के बजाय चुने जा सकते हैं।',
      },
      {
        q: 'क्या पृष्ठ निकालना मेरे दस्तावेज़ को किसी सर्वर को भेजता है?',
        a: 'नहीं, निकालना आपका ब्राउज़र करता है, मूल दस्तावेज़ पहले भेजे बिना; टूल मुफ़्त है और आकार की कोई सीमा नहीं।',
      },
      {
        q: 'अगर मैं पृष्ठों को बेतरतीब क्रम में लिखूँ तो वे किस क्रम में निकलते हैं?',
        a: 'हमेशा मूल दस्तावेज़ के क्रम में। “5, 1, 3” लिखने से ऐसा दस्तावेज़ बनता है जिसमें पृष्ठ 1, 3, 5 के क्रम में आते हैं। लिखने के क्रम का कोई असर नहीं: पृष्ठों का क्रम बदलने के लिए व्यवस्थित करने वाला टूल चाहिए।',
      },
      {
        q: 'जो पृष्ठ नंबर मौजूद ही नहीं, उसका क्या होता है?',
        a: 'आपके लिखे के विश्लेषण में उसे चुपचाप छोड़ दिया जाता है। “कोई पृष्ठ मेल नहीं खाता” संदेश तभी दिखता है जब इस छँटाई के बाद कुछ भी बाकी न रहे। इसलिए निकालने के बाद बताई गई पृष्ठों की संख्या जाँच लें।',
      },
      {
        q: 'क्या हर पृष्ठ की एक फ़ाइल मिलती है या एक ही दस्तावेज़?',
        a: 'एक ही दस्तावेज़, जिसमें चुने हुए पृष्ठ मूल फ़ाइल के क्रम में होते हैं। पृष्ठों के हर समूह की अलग फ़ाइल पाने के लिए विभाजन टूल इस्तेमाल करना होगा।',
      },
    ],
    ar: [
      {
        q: 'كيف أستخرج بعض الصفحات فقط من ملف PDF؟',
        a: 'أفلت ملف PDF، وحدّد الصفحات المراد الاحتفاظ بها في حقل الإدخال — أرقامًا منفردة ونطاقات، مثل «1, 3, 5-8» — ثم صدّر. ولا تظهر الصفحات غير المختارة في الملف الناتج.',
      },
      {
        q: 'هل يمكن استخراج صفحات غير متتالية من ملف PDF طويل؟',
        a: 'نعم: يقبل الحقل أرقامًا منفردة ونطاقات تفصل بينها فواصل، مما يتيح انتقاء صفحات متفرقة من مستند ضخم بدل نطاق واحد متصل.',
      },
      {
        q: 'هل يرسل استخراج الصفحات مستندي إلى خادم؟',
        a: 'لا، يُحسب الاستخراج بواسطة متصفحك، دون إرسال مسبق للمستند الأصلي؛ والأداة مجانية وبلا حد للحجم.',
      },
      {
        q: 'بأي ترتيب تخرج الصفحات إذا أدخلتها مبعثرة؟',
        a: 'دائمًا بترتيب المستند الأصلي. فإدخال «5, 1, 3» ينتج مستندًا تتتابع فيه الصفحات 1 و3 و5. ولا تأثير لترتيب الكتابة: ولإعادة ترتيب الصفحات، تلزم أداة التنظيم.',
      },
      {
        q: 'ماذا يحدث لرقم صفحة غير موجود؟',
        a: 'يُتجاهل بصمت أثناء تحليل إدخالك. ولا تظهر رسالة «لا توجد صفحة مطابقة» إلا إذا لم يبقَ شيء على الإطلاق بعد هذه التصفية. فتحقق إذن من عدد الصفحات المعلن بعد الاستخراج.',
      },
      {
        q: 'هل نحصل على ملف لكل صفحة أم على مستند واحد؟',
        a: 'مستند واحد، يحتوي على الصفحات المحتفَظ بها بترتيب الملف الأصلي. وللحصول على ملف منفصل لكل مجموعة صفحات، يلزم استخدام أداة التقسيم.',
      },
    ],
    th: [
      {
        q: 'ดึงเฉพาะบางหน้าจาก PDF ได้อย่างไร',
        a: 'วาง PDF ระบุหน้าที่ต้องการเก็บในช่องป้อนข้อมูล ทั้งเลขหน้าเดี่ยวและช่วงหน้า เช่น “1, 3, 5-8” แล้วส่งออก หน้าที่ไม่ได้เลือกจะไม่ปรากฏในไฟล์ที่สร้าง',
      },
      {
        q: 'ดึงหน้าที่ไม่ต่อเนื่องจาก PDF ยาว ๆ ได้หรือไม่',
        a: 'ได้ ช่องรับเลขหน้าเดี่ยวและช่วงหน้า คั่นด้วยเครื่องหมายจุลภาค ทำให้เลือกหน้าที่กระจายอยู่ในเอกสารขนาดใหญ่ได้ แทนที่จะเป็นช่วงต่อเนื่องช่วงเดียว',
      },
      {
        q: 'การดึงหน้าส่งเอกสารของฉันไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ การดึงหน้าคำนวณโดยเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสารต้นฉบับไปก่อน เครื่องมือฟรีและไม่จำกัดขนาด',
      },
      {
        q: 'หากป้อนหน้าไม่เรียงลำดับ หน้าจะออกมาตามลำดับใด',
        a: 'ตามลำดับของเอกสารต้นฉบับเสมอ การป้อน “5, 1, 3” ให้เอกสารที่หน้าเรียงเป็น 1, 3, 5 ลำดับที่พิมพ์ไม่มีผลใด หากต้องการเรียงหน้าใหม่ ให้ใช้เครื่องมือจัดระเบียบ',
      },
      {
        q: 'เลขหน้าที่ไม่มีอยู่จะเป็นอย่างไร',
        a: 'ถูกข้ามอย่างเงียบ ๆ ขณะวิเคราะห์สิ่งที่คุณป้อน ข้อความ “ไม่มีหน้าใดตรงกัน” จะปรากฏเฉพาะเมื่อหลังการกรองนี้ไม่เหลืออะไรเลย โปรดตรวจจำนวนหน้าที่แจ้งหลังการดึง',
      },
      {
        q: 'ได้หนึ่งไฟล์ต่อหน้า หรือเอกสารเดียว',
        a: 'เอกสารเดียว ซึ่งมีหน้าที่เลือกตามลำดับของไฟล์เดิม หากต้องการไฟล์แยกตามกลุ่มหน้า ให้ใช้เครื่องมือแยก',
      },
    ],
    ja: [
      {
        q: 'PDFから、いくつかのページだけを抽出するには？',
        a: 'PDFをドロップし、残したいページを入力欄に指定します。単独の番号と範囲で、たとえば「1, 3, 5-8」です。そのあと、書き出します。含まれなかったページは、作成されるファイルに現れません。',
      },
      {
        q: '長いPDFから、連続していないページを抽出できますか？',
        a: 'はい。欄には、単独の番号と、カンマで区切った範囲を入力できます。分量の多いドキュメントで、1つの連続した範囲ではなく、あちこちに散らばったページを選べます。',
      },
      {
        q: 'ページの抽出で、ドキュメントはサーバーに送られますか？',
        a: 'いいえ。抽出は、お使いのブラウザーが計算します。元のドキュメントを事前に送信することはありません。ツールは無料で、サイズの上限もありません。',
      },
      {
        q: 'ページ番号を順不同で入力すると、どの順序で出力されますか？',
        a: '常に、元のドキュメントの順序です。「5, 1, 3」と入力すると、ページが1、3、5の順に並んだドキュメントができます。入力した順序は、影響しません。ページを並べ替えるには、整理のツールが必要です。',
      },
      {
        q: '存在しないページ番号は、どうなりますか？',
        a: '入力の解析の際に、何も言わずに無視されます。「該当するページはありません」というメッセージが出るのは、その絞り込みのあと、何も残らなかった場合だけです。抽出のあとに表示されるページ数をご確認ください。',
      },
      {
        q: 'ページごとに1つのファイルが得られますか、それとも1つのドキュメントですか？',
        a: '1つのドキュメントです。ページは、元のファイルの順序のまま保たれます。ページのグループごとに別のファイルを得るには、分割のツールを使う必要があります。',
      },
    ],
    uk: [
      {
        q: 'Як витягти лише деякі сторінки з PDF?',
        a: 'Перетягніть PDF, вкажіть сторінки, які треба залишити, у полі введення (окремі номери та діапазони, наприклад «1, 3, 5-8») і експортуйте. Невибрані сторінки не зʼявляються у створеному файлі.',
      },
      {
        q: 'Чи можна витягти непослідовні сторінки з довгого PDF?',
        a: 'Так: поле приймає окремі номери та діапазони, розділені комами, що дає змогу вибрати розкидані сторінки з обʼємного документа, а не лише один суцільний діапазон.',
      },
      {
        q: 'Чи витягнення сторінок надсилає мій документ на сервер?',
        a: 'Ні, витягнення обчислює Ваш браузер, без попереднього надсилання початкового документа; інструмент безкоштовний і без обмеження розміру.',
      },
      {
        q: 'У якому порядку виходять сторінки, якщо я введу їх безладно?',
        a: 'Завжди в порядку початкового документа. Введення «5, 1, 3» дає документ, у якому сторінки йдуть 1, 3, 5. Порядок набору не має жодного впливу: щоб змінити порядок сторінок, потрібен інструмент впорядкування.',
      },
      {
        q: 'Що буде з номером сторінки, якого не існує?',
        a: 'Його мовчки ігнорують під час аналізу Вашого введення. Повідомлення «жодна сторінка не відповідає» зʼявляється лише тоді, коли після цього відсіювання не залишається нічого. Тому перевірте кількість сторінок, оголошену після витягнення.',
      },
      {
        q: 'Отримуємо файл на сторінку чи один документ?',
        a: 'Один документ, що містить вибрані сторінки в порядку початкового файлу. Щоб отримати окремий файл на кожну групу сторінок, потрібен інструмент розділення.',
      },
    ],
    ko: [
      {
        q: 'PDF에서 일부 페이지만 추출하려면 어떻게 하나요?',
        a: 'PDF를 놓고, 입력란에 남기려는 페이지(낱개 번호와 범위, 예: 「1, 3, 5-8」)를 입력한 다음 내보내세요. 포함하지 않은 페이지는 만들어진 파일에 나타나지 않습니다.',
      },
      {
        q: '긴 PDF에서 연속되지 않은 페이지도 추출할 수 있나요?',
        a: '네. 입력란은 쉼표로 구분한 낱개 번호와 범위를 받으므로, 하나의 연속된 범위가 아니라 분량이 많은 문서 곳곳에 흩어진 페이지도 고를 수 있습니다.',
      },
      {
        q: '페이지 추출은 문서를 서버로 보내나요?',
        a: '아니요, 추출은 브라우저에서 계산되며 원본 문서를 먼저 전송하지 않습니다. 도구는 무료이고 크기 제한이 없습니다.',
      },
      {
        q: '페이지 번호를 순서 없이 입력하면 어떤 순서로 나오나요?',
        a: '항상 원본 문서의 순서대로 나옵니다. 「5, 1, 3」을 입력하면 페이지가 1, 3, 5 순서로 이어지는 문서가 만들어집니다. 입력 순서는 아무 영향이 없습니다. 페이지 순서를 바꾸려면 페이지 정리 도구가 필요합니다.',
      },
      {
        q: '존재하지 않는 페이지 번호는 어떻게 되나요?',
        a: '입력을 분석할 때 조용히 무시됩니다. 이렇게 걸러낸 뒤에 아무것도 남지 않을 때만 「해당하는 페이지가 없습니다」라는 메시지가 나타납니다. 따라서 추출 후에 표시되는 페이지 수를 확인하세요.',
      },
      {
        q: '페이지마다 파일 하나로 받나요, 문서 하나로 받나요?',
        a: '문서 하나로 받으며, 페이지는 원본 파일의 순서를 유지합니다. 페이지 그룹마다 별도의 파일을 받으려면 분할 도구를 사용해야 합니다.',
      },
    ],
    ru: [
      {
        q: 'Как извлечь из PDF только некоторые страницы?',
        a: 'Перетащите PDF, укажите страницы, которые нужно оставить, в поле ввода — отдельные номера и диапазоны, например «1, 3, 5-8», — затем экспортируйте. Невыбранные страницы в созданный файл не попадают.',
      },
      {
        q: 'Можно ли извлечь непоследовательные страницы из длинного PDF?',
        a: 'Да: поле принимает отдельные номера и диапазоны через запятую, что позволяет брать разбросанные страницы из объёмного документа, а не один сплошной диапазон.',
      },
      {
        q: 'Отправляет ли извлечение страниц мой документ на сервер?',
        a: 'Нет, извлечение вычисляется вашим браузером без предварительной отправки исходного документа; инструмент бесплатный и без ограничения размера.',
      },
      {
        q: 'В каком порядке выходят страницы, если я ввожу их вразнобой?',
        a: 'Всегда в порядке исходного документа. Ввод «5, 1, 3» даёт документ, где страницы идут 1, 3, 5. Порядок ввода не имеет значения: чтобы изменить порядок страниц, нужен инструмент упорядочивания.',
      },
      {
        q: 'Что происходит с номером страницы, которого не существует?',
        a: 'Он молча игнорируется при разборе вашего ввода. Сообщение «ни одна страница не соответствует» появляется, только если после этой фильтрации не остаётся совсем ничего. Поэтому проверьте объявленное число страниц после извлечения.',
      },
      {
        q: 'Получается файл на каждую страницу или один документ?',
        a: 'Один документ, содержащий отобранные страницы в порядке исходного файла. Чтобы получить отдельный файл на каждую группу страниц, нужно использовать инструмент разделения.',
      },
    ],
    zh: [
      {
        q: '如何只提取 PDF 中的某几页？',
        a: '放入 PDF，在输入框中填写要保留的页面——单独的页码和页码范围，例如“1, 3, 5-8”——然后导出。没有被选中的页面，不会出现在生成的文件中。',
      },
      {
        q: '可以从很长的 PDF 中，提取不连续的页面吗？',
        a: '可以：输入框接受用逗号分隔的单独页码和页码范围，这样就能从体积庞大的文档中，挑出零散分布的页面，而不只是一段连续的范围。',
      },
      {
        q: '提取页面会把我的文档发送到服务器吗？',
        a: '不会，提取由您的浏览器计算，不会事先发送原始文档；这个工具免费，也没有大小限制。',
      },
      {
        q: '如果我乱序输入页码，页面会按什么顺序输出？',
        a: '始终按原始文档的顺序。输入“5, 1, 3”，得到的文档里，页面依次是 1、3、5。输入的顺序没有任何影响：如果要重新排列页面，需要用整理工具。',
      },
      {
        q: '不存在的页码会怎样？',
        a: '在分析您的输入时，它会被悄悄忽略。只有在经过这一筛选之后，什么都没有剩下的情况下，才会出现“没有任何页面符合”的消息。因此，请核对提取之后所显示的页数。',
      },
      {
        q: '得到的是每页一个文件，还是一个文档？',
        a: '只有一个文档，其中包含所保留的页面，按原始文件的顺序排列。如果想按页面分组得到单独的文件，就需要使用拆分工具。',
      },
    ],
    pl: [
      {
        q: 'Jak wyodrębnić tylko kilka stron z pliku PDF?',
        a: 'Upuść plik PDF, wskaż strony, które chcesz zachować, w polu wprowadzania — pojedyncze numery i zakresy, na przykład „1, 3, 5-8” — a następnie wyeksportuj. Strony nieuwzględnione nie pojawiają się w wygenerowanym pliku.',
      },
      {
        q: 'Czy można wyodrębnić niekolejne strony z długiego pliku PDF?',
        a: 'Tak: pole akceptuje pojedyncze numery i zakresy oddzielone przecinkami, co pozwala wybrać rozproszone strony w obszernym dokumencie zamiast jednego ciągłego zakresu.',
      },
      {
        q: 'Czy wyodrębnianie stron wysyła mój dokument na serwer?',
        a: 'Nie, wyodrębnianie jest obliczane przez Twoją przeglądarkę, bez wcześniejszego wysyłania oryginalnego dokumentu; narzędzie jest darmowe i bez limitu rozmiaru.',
      },
      {
        q: 'W jakiej kolejności wychodzą strony, jeśli wpiszę je w nieuporządkowany sposób?',
        a: 'Zawsze w kolejności oryginalnego dokumentu. Wpisanie „5, 1, 3” tworzy dokument, którego strony następują po sobie w kolejności 1, 3, 5. Kolejność wpisywania nie ma żadnego znaczenia: aby zmienić kolejność stron, potrzebne jest narzędzie porządkowania.',
      },
      {
        q: 'Co się dzieje z numerem strony, który nie istnieje?',
        a: 'Jest po cichu ignorowany podczas analizy Twojego wpisu. Komunikat „żadna strona nie pasuje” pojawia się tylko wtedy, gdy po tym filtrowaniu zupełnie nic nie zostaje. Sprawdź więc liczbę stron wskazaną po wyodrębnieniu.',
      },
      {
        q: 'Otrzymuję plik na każdą stronę czy jeden dokument?',
        a: 'Jeden dokument, z zachowanymi stronami w kolejności oryginalnego pliku. Aby uzyskać osobny plik dla każdej grupy stron, trzeba użyć narzędzia podziału.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’ten yalnızca bazı sayfalar nasıl çıkarılır?',
        a: 'PDF’i bırakın, giriş alanında tutmak istediğiniz sayfaları belirtin — tek sayılar ve aralıklar, örneğin «1, 3, 5-8» — ve ardından dışa aktarın. Dahil edilmeyen sayfalar üretilen dosyada görünmez.',
      },
      {
        q: 'Uzun bir PDF’ten ardışık olmayan sayfalar çıkarılabilir mi?',
        a: 'Evet: alan virgülle ayrılmış tek sayıları ve aralıkları kabul eder, bu da tek bir sürekli aralık yerine hacimli bir belgede dağınık sayfalar seçmeyi mümkün kılar.',
      },
      {
        q: 'Sayfa çıkarma belgemi bir sunucuya mı gönderiyor?',
        a: 'Hayır, çıkarma tarayıcınız tarafından hesaplanır, orijinal belgenin önceden gönderilmesi olmadan; araç ücretsizdir ve boyut sınırı yoktur.',
      },
      {
        q: 'Sayfaları sırasız yazarsam hangi sırayla çıkıyorlar?',
        a: 'Her zaman orijinal belgenin sırasına göre. «5, 1, 3» yazmak, sayfaları 1, 3, 5 sırasıyla takip eden bir belge üretir. Yazma sırasının hiçbir etkisi yoktur: sayfaları yeniden sıralamak için organizasyon aracı gerekir.',
      },
      {
        q: 'Var olmayan bir sayfa numarasında ne olur?',
        a: 'Girişinizin analizinde sessizce göz ardı edilir. «Hiçbir sayfa eşleşmiyor» mesajı yalnızca, bu filtrelemeden sonra kesinlikle hiçbir şey kalmazsa görünür. Bu yüzden çıkarmadan sonra belirtilen sayfa sayısını kontrol edin.',
      },
      {
        q: 'Sayfa başına bir dosya mı yoksa tek bir belge mi elde ediyorum?',
        a: 'Sayfaların orijinal dosyanın sırasında tutulduğu tek bir belge. Sayfa grubu başına ayrı bir dosya elde etmek için bölme aracı kullanılmalıdır.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara mengekstrak hanya halaman tertentu dari PDF?',
        a: 'Unggah PDF, tentukan halaman yang ingin disimpan pada kolom masukan — nomor tunggal dan rentang, misalnya «1, 3, 5-8» — lalu ekspor. Halaman yang tidak dipilih tidak akan muncul dalam berkas yang dihasilkan.',
      },
      {
        q: 'Bisakah halaman yang tidak berurutan diekstrak dari PDF panjang?',
        a: 'Bisa: kolom masukan menerima nomor tunggal dan rentang yang dipisahkan koma, sehingga memungkinkan mengambil halaman yang tersebar dalam dokumen besar, bukan hanya satu rentang berkelanjutan.',
      },
      {
        q: 'Apakah ekstraksi halaman mengirim dokumen saya ke server?',
        a: 'Tidak, ekstraksi dihitung oleh peramban Anda, tanpa pengiriman dokumen asli terlebih dahulu; alat ini gratis dan tanpa batas ukuran.',
      },
      {
        q: 'Dalam urutan apa halaman keluar jika saya memasukkannya secara acak?',
        a: 'Selalu sesuai urutan dokumen asli. Memasukkan «5, 1, 3» menghasilkan dokumen dengan halaman berurutan 1, 3, 5. Urutan pengetikan tidak berpengaruh: untuk menyusun ulang halaman, gunakan alat pengorganisasian.',
      },
      {
        q: 'Apa yang terjadi pada nomor halaman yang tidak ada?',
        a: 'Nomor itu diabaikan secara diam-diam saat masukan Anda dianalisis. Pesan «tidak ada halaman yang cocok» hanya muncul jika, setelah penyaringan ini, benar-benar tidak ada yang tersisa. Periksalah jumlah halaman yang ditampilkan setelah ekstraksi.',
      },
      {
        q: 'Apakah hasilnya satu berkas per halaman atau satu dokumen?',
        a: 'Satu dokumen tunggal, berisi halaman terpilih sesuai urutan berkas asli. Untuk mendapatkan berkas terpisah per kelompok halaman, gunakan alat pembagian.',
      },
    ],
    nl: [
      {
        q: 'Hoe extraheer ik slechts enkele pagina’s uit een pdf?',
        a: 'Sleep de pdf naar de tool, geef in het invoerveld de pagina’s op die u wilt behouden — losse nummers en bereiken, bijvoorbeeld „1, 3, 5-8” — en exporteer vervolgens. Pagina’s die niet zijn opgenomen, verschijnen niet in het gegenereerde bestand.',
      },
      {
        q: 'Kan ik niet-opeenvolgende pagina’s uit een lang pdf-bestand extraheren?',
        a: 'Ja: het veld accepteert losse nummers en door komma’s gescheiden bereiken, waardoor u verspreide pagina’s in een omvangrijk document kunt kiezen in plaats van één doorlopend bereik.',
      },
      {
        q: 'Verstuurt het extraheren van pagina’s mijn document naar een server?',
        a: 'Nee, de extractie wordt berekend door uw browser, zonder dat het originele document vooraf wordt verzonden; de tool is gratis en zonder groottelimiet.',
      },
      {
        q: 'In welke volgorde komen de pagina’s terug als ik ze niet op volgorde intyp?',
        a: 'Altijd in de volgorde van het originele document. Als u „5, 1, 3” intypt, ontstaat een document waarvan de pagina’s elkaar opvolgen als 1, 3, 5. De typvolgorde heeft geen enkele invloed: om pagina’s echt te herschikken, hebt u de organisatietool nodig.',
      },
      {
        q: 'Wat gebeurt er met een paginanummer dat niet bestaat?',
        a: 'Het wordt stilzwijgend genegeerd bij het verwerken van uw invoer. De melding „geen enkele pagina komt overeen” verschijnt alleen als er na die filtering helemaal niets overblijft. Controleer dus het aantal opgegeven pagina’s na de extractie.',
      },
      {
        q: 'Krijg ik één bestand per pagina of één enkel document?',
        a: 'Eén enkel document, waarbij de pagina’s de volgorde van het originele bestand behouden. Voor een apart bestand per paginagroep hebt u de splitstool nodig.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để chỉ trích xuất một số trang từ một tệp PDF?',
        a: 'Thả tệp PDF vào, nhập các trang muốn giữ lại trong ô nhập liệu — số lẻ và khoảng, ví dụ «1, 3, 5-8» — rồi xuất ra. Những trang không được liệt kê sẽ không xuất hiện trong tệp kết quả.',
      },
      {
        q: 'Có thể trích xuất các trang không liên tiếp từ một tệp PDF dài không?',
        a: 'Có: ô nhập liệu chấp nhận các số trang lẻ và các khoảng cách nhau bằng dấu phẩy, giúp bạn chọn ra những trang nằm rải rác trong một tài liệu lớn thay vì chỉ giới hạn ở một khoảng liên tục duy nhất.',
      },
      {
        q: 'Việc trích xuất trang có gửi tài liệu của tôi lên máy chủ không?',
        a: 'Không, việc trích xuất được tính toán ngay trong trình duyệt của bạn, không hề tải tài liệu gốc lên trước; công cụ này miễn phí và không giới hạn dung lượng.',
      },
      {
        q: 'Các trang sẽ ra theo thứ tự nào nếu tôi nhập không theo thứ tự?',
        a: 'Luôn theo đúng thứ tự của tài liệu gốc. Nhập «5, 1, 3» sẽ tạo ra một tài liệu với các trang nối tiếp nhau 1, 3, 5. Thứ tự bạn gõ không có ảnh hưởng gì cả: để sắp xếp lại các trang, bạn cần dùng công cụ sắp xếp.',
      },
      {
        q: 'Điều gì xảy ra với một số trang không tồn tại?',
        a: 'Nó sẽ được lặng lẽ bỏ qua khi phân tích nội dung bạn nhập. Thông báo «không có trang nào khớp» chỉ xuất hiện khi sau khi lọc như vậy, không còn lại gì cả. Vì vậy hãy kiểm tra lại số trang được báo sau khi trích xuất.',
      },
      {
        q: 'Tôi sẽ nhận được một tệp cho mỗi trang hay một tài liệu duy nhất?',
        a: 'Một tài liệu duy nhất, chứa các trang đã chọn theo đúng thứ tự của tệp gốc. Để có một tệp riêng cho mỗi nhóm trang, bạn cần dùng công cụ chia tách.',
      },
    ],
  },

  'supprimer-pages': {
    fr: [
      {
        q: 'Comment supprimer des pages précises d’un PDF sans toucher au reste ?',
        a: 'Dans le champ de saisie, indiquez les pages à retirer — un numéro isolé ou une plage, par exemple « 1, 3, 5-8 » — puis exportez. Les autres pages conservent leur ordre d’origine dans le fichier produit.',
      },
      {
        q: 'Peut-on supprimer plusieurs plages de pages en une seule opération ?',
        a: 'Oui, vous pouvez saisir un numéro isolé et plusieurs plages en même temps, séparés par des virgules ; la suppression de toutes les pages indiquées se fait en un seul export.',
      },
      {
        q: 'Le fichier original est-il modifié ou téléversé quelque part ?',
        a: 'Ni l’un ni l’autre : la suppression est calculée dans votre navigateur, sans envoi préalable du document, et produit un nouveau fichier téléchargeable.',
      },
          {
        q: 'Comment désigner les pages à supprimer ?',
        a: 'Dans un champ texte, avec une syntaxe du type « 1, 3, 5-8 » : un numéro isolé, une plage avec un tiret, ou plusieurs éléments séparés par des virgules. Vous pouvez aussi cliquer sur les vignettes des pages à retirer : elles se barrent et le champ se remplit tout seul.',
      },
      {
        q: 'Peut-on supprimer toutes les pages ?',
        a: 'Non, et l’outil le dit avant d’agir : la sélection retirerait tout le document, et au moins une page doit rester. Le bouton demeure désactivé tant que la saisie n’est pas corrigée, donc aucun fichier vide n’est produit.',
      },
      {
        q: 'Que devient un numéro hors du document ?',
        a: 'Il est écarté sans message au moment de l’analyse. Le message d’avertissement n’apparaît que si plus aucun numéro valide ne subsiste. Relisez donc le nombre de pages conservées avant de télécharger.',
      },
    ],
    de: [
      {
        q: 'Wie entfernt man bestimmte Seiten aus einem PDF, ohne den Rest zu verändern?',
        a: 'Tragen Sie im Eingabefeld die zu entfernenden Seiten ein — eine einzelne Zahl oder ein Bereich, etwa «1, 3, 5-8» — und exportieren Sie. Die übrigen Seiten behalten ihre ursprüngliche Reihenfolge in der erzeugten Datei.',
      },
      {
        q: 'Kann man mehrere Seitenbereiche in einem Arbeitsgang entfernen?',
        a: 'Ja, Sie können eine einzelne Seitenzahl und mehrere Bereiche gleichzeitig eingeben, durch Kommas getrennt; das Entfernen aller angegebenen Seiten erfolgt in einem einzigen Export.',
      },
      {
        q: 'Wird die Originaldatei verändert oder irgendwohin hochgeladen?',
        a: 'Weder noch: Das Entfernen wird in Ihrem Browser berechnet, ohne vorherigen Versand des Dokuments, und erzeugt eine neue, herunterladbare Datei.',
      },
          {
        q: 'Wie bezeichnet man die zu löschenden Seiten?',
        a: 'In einem Textfeld, mit einer Schreibweise wie «1, 3, 5-8»: eine einzelne Zahl, ein Bereich mit Bindestrich, oder mehrere durch Kommas getrennte Angaben. Sie können auch auf die Vorschaubilder der zu entfernenden Seiten klicken: Sie werden durchgestrichen, und das Feld füllt sich von selbst.',
      },
      {
        q: 'Kann man alle Seiten löschen?',
        a: 'Nein, und das Werkzeug sagt es vor dem Handeln: Die Auswahl würde das ganze Dokument entfernen, mindestens eine Seite muss bleiben. Die Schaltfläche bleibt deaktiviert, bis die Eingabe korrigiert ist, es entsteht also keine leere Datei.',
      },
      {
        q: 'Was geschieht mit einer Zahl ausserhalb des Dokuments?',
        a: 'Sie wird bei der Auswertung ohne Meldung verworfen. Der Hinweis erscheint erst, wenn keine gültige Zahl mehr übrig ist. Lesen Sie deshalb vor dem Herunterladen die Zahl der behaltenen Seiten nach.',
      },
    ],
    it: [
      {
        q: 'Come si rimuovono pagine precise da un PDF senza toccare il resto?',
        a: 'Nel campo di inserimento indichi le pagine da togliere — un numero singolo o un intervallo, per esempio «1, 3, 5-8» — poi esporti. Le altre pagine mantengono il loro ordine originale nel file prodotto.',
      },
      {
        q: 'È possibile rimuovere più intervalli di pagine in un’unica operazione?',
        a: 'Sì, può inserire un numero singolo e più intervalli contemporaneamente, separati da virgole; la rimozione di tutte le pagine indicate avviene con un unico export.',
      },
      {
        q: 'Il file originale viene modificato o caricato da qualche parte?',
        a: 'Né l’uno né l’altro: la rimozione viene calcolata nel Suo browser, senza invio preventivo del documento, e produce un nuovo file scaricabile.',
      },
          {
        q: 'Come si indicano le pagine da eliminare?',
        a: 'In un campo di testo, con una sintassi del tipo «1, 3, 5-8»: un numero singolo, un intervallo con trattino, o più elementi separati da virgole. Può anche cliccare sulle miniature delle pagine da togliere: vengono barrate e il campo si compila da solo.',
      },
      {
        q: 'Si possono eliminare tutte le pagine?',
        a: 'No, e lo strumento lo dice prima di agire: la selezione toglierebbe l’intero documento, e almeno una pagina deve restare. Il pulsante resta disattivato finché la selezione non viene corretta, quindi non si produce alcun file vuoto.',
      },
      {
        q: 'Che ne è di un numero fuori dal documento?',
        a: 'Viene scartato senza messaggio al momento dell’analisi. L’avviso appare solo se non resta più alcun numero valido. Rilegga quindi il numero di pagine conservate prima di scaricare.',
      },
    ],
    en: [
      {
        q: 'How do I remove specific pages from a PDF without touching the rest?',
        a: 'In the input field, type the pages to remove — a single number or a range, for example “1, 3, 5-8” — then export. The remaining pages keep their original order in the resulting file.',
      },
      {
        q: 'Can I remove several page ranges in one operation?',
        a: 'Yes, you can type a single page number and several ranges at the same time, separated by commas; removing all the listed pages happens in a single export.',
      },
      {
        q: 'Is the original file changed or uploaded anywhere?',
        a: 'Neither: the deletion is computed in your browser, with no prior upload of the document, and produces a new, downloadable file.',
      },
          {
        q: 'How do you designate the pages to remove?',
        a: 'In a text field, with a syntax such as “1, 3, 5-8”: a single number, a range with a hyphen, or several items separated by commas. You can also click the thumbnails of the pages to remove: they are struck through and the field fills itself in.',
      },
      {
        q: 'Can every page be removed?',
        a: 'No, and the tool says so before acting: the selection would remove the whole document, and at least one page has to remain. The button stays disabled until the entry is corrected, so no empty file is produced.',
      },
      {
        q: 'What becomes of a number outside the document?',
        a: 'It is discarded without a message when the entry is parsed. The warning only appears if no valid number is left. So read the count of kept pages before downloading.',
      },
    ],
    es: [
      {
        q: '¿Cómo eliminar páginas concretas de un PDF sin tocar el resto?',
        a: 'En el campo de entrada, indique las páginas que desea quitar — un número suelto o un rango, por ejemplo «1, 3, 5-8» — y luego exporte. Las demás páginas conservan su orden original en el archivo generado.',
      },
      {
        q: '¿Se pueden eliminar varios rangos de páginas en una sola operación?',
        a: 'Sí, puede escribir un número suelto y varios rangos al mismo tiempo, separados por comas; la eliminación de todas las páginas indicadas se hace en una sola exportación.',
      },
      {
        q: '¿Se modifica o se sube a algún sitio el archivo original?',
        a: 'Ni una cosa ni la otra: la eliminación se calcula en su navegador, sin envío previo del documento, y genera un nuevo archivo descargable.',
      },
      {
        q: '¿Cómo se indican las páginas que se desean eliminar?',
        a: 'En un campo de texto, con una sintaxis del tipo «1, 3, 5-8»: un número suelto, un rango con un guion, o varios elementos separados por comas. También puede hacer clic en las miniaturas de las páginas que quiere quitar: se tachan y el campo se rellena solo.',
      },
      {
        q: '¿Se pueden eliminar todas las páginas?',
        a: 'No, y la herramienta lo advierte antes de actuar: la selección eliminaría todo el documento, y al menos una página debe permanecer. El botón queda desactivado mientras la selección no se corrija, por lo que no se genera ningún archivo vacío.',
      },
      {
        q: '¿Qué ocurre con un número fuera del documento?',
        a: 'Se descarta sin aviso al analizar la entrada. El mensaje de advertencia solo aparece si no queda ningún número válido. Revise, por tanto, el número de páginas conservadas antes de descargar.',
      },
    ],
    pt: [
      {
        q: 'Como excluir páginas específicas de um PDF sem mexer no resto?',
        a: 'No campo de entrada, indique as páginas que deseja remover — um número solto ou um intervalo, por exemplo «1, 3, 5-8» — e depois exporte. As demais páginas mantêm a ordem original no arquivo gerado.',
      },
      {
        q: 'Dá para excluir vários intervalos de páginas em uma única operação?',
        a: 'Sim, você pode digitar um número solto e vários intervalos ao mesmo tempo, separados por vírgulas; a exclusão de todas as páginas indicadas é feita em uma única exportação.',
      },
      {
        q: 'O arquivo original é alterado ou enviado a algum lugar?',
        a: 'Nem uma coisa nem outra: a exclusão é calculada no seu navegador, sem envio prévio do documento, e gera um novo arquivo para baixar.',
      },
      {
        q: 'Como indicar as páginas que se deseja excluir?',
        a: 'Em um campo de texto, com uma sintaxe do tipo «1, 3, 5-8»: um número solto, um intervalo com hífen, ou vários elementos separados por vírgulas. Também pode clicar nas miniaturas das páginas a retirar: elas ficam riscadas e o campo preenche-se sozinho.',
      },
      {
        q: 'Dá para excluir todas as páginas?',
        a: 'Não, e a ferramenta avisa antes de agir: a seleção apagaria o documento inteiro, e pelo menos uma página precisa permanecer. O botão fica desativado enquanto a seleção não for corrigida, então nenhum arquivo vazio é gerado.',
      },
      {
        q: 'O que acontece com um número fora do documento?',
        a: 'Ele é descartado sem aviso na análise da entrada. A mensagem de alerta só aparece se não sobrar nenhum número válido. Confira, portanto, o número de páginas mantidas antes de baixar.',
      },
    ],
    hi: [
      {
        q: 'बाकी को छुए बिना PDF के ख़ास पृष्ठ कैसे हटाएँ?',
        a: 'लिखने वाले फ़ील्ड में हटाने वाले पृष्ठ बताएँ — कोई अकेला नंबर या सीमा, जैसे “1, 3, 5-8” — फिर एक्सपोर्ट करें। बाकी पृष्ठ बनने वाली फ़ाइल में अपना मूल क्रम रखते हैं।',
      },
      {
        q: 'क्या एक ही क्रिया में पृष्ठों की कई सीमाएँ हटाई जा सकती हैं?',
        a: 'हाँ, आप एक अकेला नंबर और कई सीमाएँ एक साथ, अल्पविराम से अलग, लिख सकते हैं; बताए गए सभी पृष्ठों का हटना एक ही एक्सपोर्ट में हो जाता है।',
      },
      {
        q: 'क्या मूल फ़ाइल बदली जाती है या कहीं अपलोड होती है?',
        a: 'न एक, न दूसरा: हटाना आपके ब्राउज़र में होता है, दस्तावेज़ पहले भेजे बिना, और एक नई डाउनलोड होने वाली फ़ाइल बनाता है।',
      },
      {
        q: 'हटाने वाले पृष्ठ कैसे बताएँ?',
        a: 'एक टेक्स्ट फ़ील्ड में, “1, 3, 5-8” जैसे वाक्य-विन्यास से: एक अकेला नंबर, हाइफ़न वाली सीमा, या अल्पविराम से अलग कई तत्व। आप हटाने वाले पृष्ठों के थंबनेल पर भी क्लिक कर सकते हैं: वे कट जाते हैं और फ़ील्ड अपने आप भर जाता है।',
      },
      {
        q: 'क्या सारे पृष्ठ हटाए जा सकते हैं?',
        a: 'नहीं, और टूल कुछ करने से पहले यह बता देता है: चयन पूरा दस्तावेज़ हटा देता, और कम से कम एक पृष्ठ बचना चाहिए। जब तक लिखा हुआ सुधारा न जाए, बटन निष्क्रिय रहता है, इसलिए कोई खाली फ़ाइल नहीं बनती।',
      },
      {
        q: 'दस्तावेज़ से बाहर के नंबर का क्या होता है?',
        a: 'विश्लेषण के समय उसे बिना संदेश के छोड़ दिया जाता है। चेतावनी तभी दिखती है जब कोई सही नंबर बाकी न रहे। इसलिए डाउनलोड से पहले रखे गए पृष्ठों की संख्या दोबारा पढ़ लें।',
      },
    ],
    ar: [
      {
        q: 'كيف أحذف صفحات محددة من ملف PDF دون المساس بالباقي؟',
        a: 'في حقل الإدخال، حدّد الصفحات المراد إزالتها — رقمًا منفردًا أو نطاقًا، مثل «1, 3, 5-8» — ثم صدّر. وتحتفظ الصفحات الأخرى بترتيبها الأصلي في الملف الناتج.',
      },
      {
        q: 'هل يمكن حذف عدة نطاقات من الصفحات في عملية واحدة؟',
        a: 'نعم، يمكنك إدخال رقم منفرد وعدة نطاقات في الوقت نفسه، تفصل بينها فواصل؛ ويتم حذف كل الصفحات المحددة في تصدير واحد.',
      },
      {
        q: 'هل يُعدَّل الملف الأصلي أو يُرفع إلى مكان ما؟',
        a: 'لا هذا ولا ذاك: يُحسب الحذف داخل متصفحك، دون إرسال مسبق للمستند، وينتج ملفًا جديدًا قابلًا للتنزيل.',
      },
      {
        q: 'كيف أحدد الصفحات المراد حذفها؟',
        a: 'في حقل نصي، بصيغة من نوع «1, 3, 5-8»: رقم منفرد، أو نطاق بشرطة، أو عدة عناصر تفصل بينها فواصل. ويمكنك أيضًا النقر على الصور المصغّرة للصفحات المراد إزالتها: فتُشطب ويمتلئ الحقل من تلقاء نفسه.',
      },
      {
        q: 'هل يمكن حذف كل الصفحات؟',
        a: 'لا، وتقول الأداة ذلك قبل أن تتصرف: فالتحديد سيزيل المستند كله، ويجب أن تبقى صفحة واحدة على الأقل. ويبقى الزر معطّلًا ما دام الإدخال غير مصحَّح، فلا يُنتج أي ملف فارغ.',
      },
      {
        q: 'ماذا يحدث لرقم خارج المستند؟',
        a: 'يُستبعد دون رسالة لحظة التحليل. ولا تظهر رسالة التنبيه إلا إذا لم يبقَ أي رقم صالح. فأعد قراءة عدد الصفحات المحتفَظ بها قبل التنزيل.',
      },
    ],
    th: [
      {
        q: 'ลบหน้าที่ระบุจาก PDF โดยไม่แตะส่วนที่เหลือได้อย่างไร',
        a: 'ในช่องป้อนข้อมูล ระบุหน้าที่ต้องการนำออก ทั้งเลขเดี่ยวหรือช่วงหน้า เช่น “1, 3, 5-8” แล้วส่งออก หน้าอื่นคงลำดับเดิมในไฟล์ที่สร้าง',
      },
      {
        q: 'ลบหลายช่วงหน้าในการดำเนินการเดียวได้หรือไม่',
        a: 'ได้ ป้อนเลขเดี่ยวและหลายช่วงพร้อมกัน คั่นด้วยเครื่องหมายจุลภาค การลบทุกหน้าที่ระบุทำในการส่งออกครั้งเดียว',
      },
      {
        q: 'ไฟล์ต้นฉบับถูกแก้ไขหรืออัปโหลดไปที่ไหนหรือไม่',
        a: 'ไม่ทั้งสองอย่าง การลบคำนวณในเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสารไปก่อน และสร้างไฟล์ใหม่ที่ดาวน์โหลดได้',
      },
      {
        q: 'ระบุหน้าที่ต้องการลบอย่างไร',
        a: 'ในช่องข้อความ ด้วยไวยากรณ์แบบ “1, 3, 5-8” คือเลขเดี่ยว ช่วงที่มีขีดกลาง หรือหลายรายการคั่นด้วยเครื่องหมายจุลภาค คุณยังคลิกภาพขนาดย่อของหน้าที่ต้องการนำออกได้ ภาพจะถูกขีดฆ่าและช่องจะกรอกเอง',
      },
      {
        q: 'ลบทุกหน้าได้หรือไม่',
        a: 'ไม่ และเครื่องมือแจ้งก่อนทำ การเลือกนี้จะนำทั้งเอกสารออก และต้องเหลืออย่างน้อยหนึ่งหน้า ปุ่มจะกดไม่ได้จนกว่าจะแก้ไขสิ่งที่ป้อน จึงไม่มีไฟล์ว่างถูกสร้างขึ้น',
      },
      {
        q: 'เลขที่อยู่นอกเอกสารจะเป็นอย่างไร',
        a: 'ถูกตัดออกโดยไม่มีข้อความขณะวิเคราะห์ ข้อความเตือนจะปรากฏเฉพาะเมื่อไม่เหลือเลขที่ถูกต้องอีก โปรดตรวจจำนวนหน้าที่เก็บไว้ก่อนดาวน์โหลด',
      },
    ],
    ja: [
      {
        q: '残りには手を付けずに、PDFから特定のページだけを削除するには？',
        a: '入力欄に、取り除きたいページを指定します。単独の番号か範囲で、たとえば「1, 3, 5-8」です。そのあと、書き出します。残りのページは、作成されるファイルで、元の順序を保ちます。',
      },
      {
        q: '複数のページ範囲を、1回の操作で削除できますか？',
        a: 'はい。単独の番号と複数の範囲を、カンマで区切って、同時に入力できます。指定したすべてのページの削除が、1回の書き出しで行われます。',
      },
      {
        q: '元のファイルは、変更されたり、どこかに送られたりしますか？',
        a: 'どちらもありません。削除は、お使いのブラウザー内で計算され、ドキュメントを事前に送信することもなく、ダウンロードできる新しいファイルが作られます。',
      },
      {
        q: '削除したいページは、どうやって指定しますか？',
        a: 'テキスト欄に、「1, 3, 5-8」のような書き方で指定します。単独の番号、ハイフンでつないだ範囲、またはカンマで区切った複数の要素です。取り除きたいページのサムネイルをクリックすることもできます。サムネイルに線が引かれ、欄は自動で埋まります。',
      },
      {
        q: 'すべてのページを削除できますか？',
        a: 'いいえ。ツールは、実行の前に警告します。その指定ではドキュメント全体が消えてしまうため、少なくとも1ページは残さなければなりません。指定を直すまで、ボタンは無効のままなので、空のファイルが作られることはありません。',
      },
      {
        q: 'ドキュメントにない番号は、どうなりますか？',
        a: '入力の解析の際に、何も言わずに捨てられます。警告のメッセージが出るのは、有効な番号が1つも残らなかった場合だけです。ダウンロードの前に、残るページ数をご確認ください。',
      },
    ],
    uk: [
      {
        q: 'Як видалити певні сторінки з PDF, не чіпаючи решти?',
        a: 'У полі введення вкажіть сторінки, які треба прибрати (окремий номер чи діапазон, наприклад «1, 3, 5-8»), і експортуйте. Решта сторінок зберігає початковий порядок у створеному файлі.',
      },
      {
        q: 'Чи можна видалити кілька діапазонів сторінок за одну операцію?',
        a: 'Так, можна ввести окремий номер і кілька діапазонів одночасно, розділених комами; видалення всіх указаних сторінок відбувається за один експорт.',
      },
      {
        q: 'Чи змінюється початковий файл або завантажується кудись?',
        a: 'Ні те, ні інше: видалення обчислюється у Вашому браузері, без попереднього надсилання документа, і створює новий файл для завантаження.',
      },
      {
        q: 'Як указати сторінки для видалення?',
        a: 'У текстовому полі, із синтаксисом на кшталт «1, 3, 5-8»: окремий номер, діапазон із дефісом або кілька елементів, розділених комами. Ви також можете натискати на мініатюри сторінок, які треба прибрати: вони закреслюються, а поле заповнюється саме.',
      },
      {
        q: 'Чи можна видалити всі сторінки?',
        a: 'Ні, і інструмент повідомляє про це перед дією: вибір прибрав би весь документ, а принаймні одна сторінка має залишитися. Кнопка залишається неактивною, доки введення не виправлено, тож порожній файл не створюється.',
      },
      {
        q: 'Що буде з номером за межами документа?',
        a: 'Його відкидають без повідомлення під час аналізу. Попередження зʼявляється лише тоді, коли не залишається жодного дійсного номера. Тому перечитайте кількість збережених сторінок перед завантаженням.',
      },
    ],
    ko: [
      {
        q: '나머지는 건드리지 않고 PDF에서 특정 페이지를 삭제하려면 어떻게 하나요?',
        a: '입력란에 제거하려는 페이지(낱개 번호 또는 범위, 예: 「1, 3, 5-8」)를 입력한 다음 내보내세요. 나머지 페이지는 만들어진 파일에서 원래 순서를 유지합니다.',
      },
      {
        q: '한 번의 작업으로 여러 페이지 범위를 삭제할 수 있나요?',
        a: '네, 낱개 번호와 여러 범위를 쉼표로 구분하여 한꺼번에 입력할 수 있으며, 지정한 모든 페이지의 삭제는 한 번의 내보내기로 이루어집니다.',
      },
      {
        q: '원본 파일이 변경되거나 어딘가로 전송되나요?',
        a: '둘 다 아닙니다. 삭제는 브라우저에서 계산되며 문서를 먼저 전송하지 않고, 내려받을 새 파일을 만듭니다.',
      },
      {
        q: '삭제할 페이지는 어떻게 지정하나요?',
        a: '텍스트 입력란에 「1, 3, 5-8」과 같은 문법으로 지정합니다. 낱개 번호, 하이픈으로 연결한 범위, 또는 쉼표로 구분한 여러 항목을 쓸 수 있습니다. 제거할 페이지의 축소판을 클릭해도 됩니다. 해당 축소판에 줄이 그어지고 입력란이 저절로 채워집니다.',
      },
      {
        q: '모든 페이지를 삭제할 수 있나요?',
        a: '아니요. 도구가 실행하기 전에 알려 줍니다. 선택하면 문서 전체가 지워지게 되며 최소한 한 페이지는 남아 있어야 합니다. 선택을 고치기 전까지 버튼이 비활성화되므로 빈 파일이 만들어지지 않습니다.',
      },
      {
        q: '문서 범위를 벗어난 번호는 어떻게 되나요?',
        a: '입력을 분석할 때 알림 없이 버려집니다. 유효한 번호가 하나도 남지 않을 때만 경고 메시지가 나타납니다. 따라서 내려받기 전에 유지되는 페이지 수를 확인하세요.',
      },
    ],
    ru: [
      {
        q: 'Как удалить из PDF конкретные страницы, не затрагивая остальные?',
        a: 'В поле ввода укажите страницы, которые нужно убрать, — отдельный номер или диапазон, например «1, 3, 5-8», — затем экспортируйте. Остальные страницы сохраняют свой исходный порядок в созданном файле.',
      },
      {
        q: 'Можно ли удалить несколько диапазонов страниц за одну операцию?',
        a: 'Да, можно ввести отдельный номер и несколько диапазонов одновременно через запятую; удаление всех указанных страниц выполняется за один экспорт.',
      },
      {
        q: 'Изменяется ли исходный файл или загружается куда-либо?',
        a: 'Ни то, ни другое: удаление вычисляется в вашем браузере без предварительной отправки документа и создаёт новый файл, который можно скачать.',
      },
      {
        q: 'Как указать страницы для удаления?',
        a: 'В текстовом поле, в синтаксисе вида «1, 3, 5-8»: отдельный номер, диапазон через дефис или несколько элементов через запятую. Можно также нажимать на миниатюры страниц, которые нужно убрать: они зачёркиваются, а поле заполняется само.',
      },
      {
        q: 'Можно ли удалить все страницы?',
        a: 'Нет, и инструмент говорит об этом до действия: выбор убрал бы весь документ, а хотя бы одна страница должна остаться. Кнопка остаётся неактивной, пока ввод не исправлен, поэтому пустой файл не создаётся.',
      },
      {
        q: 'Что происходит с номером, которого нет в документе?',
        a: 'Он отбрасывается без сообщения при разборе. Предупреждение появляется, только если не остаётся ни одного допустимого номера. Поэтому перед скачиванием перечитайте число сохраняемых страниц.',
      },
    ],
    zh: [
      {
        q: '如何删除 PDF 中的指定页面，而不触及其余部分？',
        a: '在输入框中，填写要移除的页面——单独的页码或页码范围，例如“1, 3, 5-8”——然后导出。其余页面在生成的文件中，保持其原有的顺序。',
      },
      {
        q: '可以一次操作删除多个页码范围吗？',
        a: '可以，您可以同时输入一个单独的页码和多个范围，用逗号分隔；所有指定的页面，一次导出就全部删除。',
      },
      {
        q: '原始文件会被修改，或者被上传到什么地方吗？',
        a: '两者都不会：删除在您的浏览器中计算，不会事先发送文档，并生成一个可以下载的新文件。',
      },
      {
        q: '如何指定要删除的页面？',
        a: '在文本框中，使用形如“1, 3, 5-8”的语法：单独的页码、用连字符表示的范围，或者用逗号分隔的多个项目。您也可以点击要移除的页面缩略图：它们会被划掉，输入框会自动填好。',
      },
      {
        q: '可以删除所有页面吗？',
        a: '不可以，而且工具会在操作之前告诉您：这样选择会把整个文档都移除，而至少要保留一页。在输入没有更正之前，按钮始终保持禁用，因此不会生成空文件。',
      },
      {
        q: '超出文档范围的页码会怎样？',
        a: '在分析时，它会被不作提示地剔除。只有在不再剩下任何有效页码的情况下，才会出现警告消息。因此，下载之前，请核对所保留的页数。',
      },
    ],
    pl: [
      {
        q: 'Jak usunąć konkretne strony z pliku PDF, nie dotykając reszty?',
        a: 'W polu wprowadzania wskaż strony, które chcesz usunąć — pojedynczy numer lub zakres, na przykład „1, 3, 5-8” — a następnie wyeksportuj. Pozostałe strony zachowują oryginalną kolejność w wygenerowanym pliku.',
      },
      {
        q: 'Czy można usunąć kilka zakresów stron w jednej operacji?',
        a: 'Tak, możesz wpisać pojedynczy numer i kilka zakresów jednocześnie, oddzielonych przecinkami; usunięcie wszystkich wskazanych stron odbywa się w jednym eksporcie.',
      },
      {
        q: 'Czy oryginalny plik jest zmieniany albo gdzieś wysyłany?',
        a: 'Ani jedno, ani drugie: usuwanie jest obliczane w Twojej przeglądarce, bez wcześniejszego wysyłania dokumentu, i tworzy nowy plik do pobrania.',
      },
      {
        q: 'Jak wskazać strony, które chcesz usunąć?',
        a: 'W polu tekstowym, ze składnią typu „1, 3, 5-8”: pojedynczy numer, zakres z myślnikiem, albo kilka elementów oddzielonych przecinkami. Możesz też kliknąć miniatury stron do usunięcia: zostają przekreślone, a pole wypełnia się samo.',
      },
      {
        q: 'Czy można usunąć wszystkie strony?',
        a: 'Nie, a narzędzie ostrzega przed wykonaniem akcji: taki wybór usunąłby cały dokument, a przynajmniej jedna strona musi pozostać. Przycisk pozostaje wyłączony, dopóki wybór nie zostanie poprawiony, więc żaden pusty plik nie powstaje.',
      },
      {
        q: 'Co się dzieje z numerem spoza dokumentu?',
        a: 'Jest odrzucany bez ostrzeżenia podczas analizy wpisu. Komunikat ostrzegawczy pojawia się tylko wtedy, gdy nie zostaje żaden prawidłowy numer. Sprawdź więc liczbę zachowanych stron przed pobraniem.',
      },
    ],
    tr: [
      {
        q: 'Geri kalanına dokunmadan bir PDF’ten belirli sayfalar nasıl silinir?',
        a: 'Giriş alanında, kaldırmak istediğiniz sayfaları belirtin — tek bir sayı veya bir aralık, örneğin «1, 3, 5-8» — ve ardından dışa aktarın. Diğer sayfalar üretilen dosyada orijinal sırayı korur.',
      },
      {
        q: 'Tek bir işlemde birden çok sayfa aralığı silinebilir mi?',
        a: 'Evet, aynı anda tek bir sayı ve birden çok aralığı virgülle ayırarak yazabilirsiniz; belirtilen tüm sayfaların silinmesi tek bir dışa aktarmada yapılır.',
      },
      {
        q: 'Orijinal dosya değiştiriliyor mu veya bir yere gönderiliyor mu?',
        a: 'Hiçbiri: silme tarayıcınızda hesaplanır, belgenin önceden gönderilmesi olmadan, ve indirmek için yeni bir dosya oluşturur.',
      },
      {
        q: 'Silinmek istenen sayfalar nasıl belirtilir?',
        a: 'Bir metin alanında, «1, 3, 5-8» türünde bir sözdizimiyle: tek bir sayı, tireli bir aralık, veya virgülle ayrılmış birkaç öğe. Kaldırılacak sayfaların küçük resimlerine de tıklayabilirsiniz: üzerleri çizilir ve alan kendiliğinden dolar.',
      },
      {
        q: 'Tüm sayfalar silinebilir mi?',
        a: 'Hayır, ve araç harekete geçmeden önce uyarır: seçim tüm belgeyi silerdi, ve en az bir sayfanın kalması gerekir. Seçim düzeltilmediği sürece düğme devre dışı kalır, böylece hiçbir boş dosya oluşturulmaz.',
      },
      {
        q: 'Belgenin dışındaki bir sayıda ne olur?',
        a: 'Girişin analizinde uyarısız olarak atılır. Uyarı mesajı yalnızca hiçbir geçerli sayı kalmazsa görünür. Bu yüzden indirmeden önce korunan sayfa sayısını kontrol edin.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menghapus halaman tertentu dari PDF tanpa mengubah sisanya?',
        a: 'Pada kolom masukan, tentukan halaman yang ingin dihapus — satu nomor atau rentang, misalnya «1, 3, 5-8» — lalu ekspor. Halaman lainnya mempertahankan urutan aslinya dalam berkas yang dihasilkan.',
      },
      {
        q: 'Bisakah beberapa rentang halaman dihapus sekaligus?',
        a: 'Bisa, Anda dapat memasukkan satu nomor dan beberapa rentang sekaligus, dipisahkan koma; penghapusan seluruh halaman yang ditentukan dilakukan dalam satu kali ekspor.',
      },
      {
        q: 'Apakah berkas asli diubah atau diunggah ke suatu tempat?',
        a: 'Tidak keduanya: penghapusan dihitung di peramban Anda, tanpa mengirim dokumen terlebih dahulu, dan menghasilkan berkas baru yang dapat diunduh.',
      },
      {
        q: 'Bagaimana cara menandai halaman yang akan dihapus?',
        a: 'Pada kolom teks, dengan sintaks seperti «1, 3, 5-8»: satu nomor, rentang dengan tanda hubung, atau beberapa elemen dipisahkan koma. Anda juga bisa mengklik miniatur halaman yang ingin dihapus: halaman itu akan dicoret dan kolomnya terisi otomatis.',
      },
      {
        q: 'Bisakah semua halaman dihapus?',
        a: 'Tidak, dan alat ini memberitahukannya sebelum bertindak: pilihan itu akan menghapus seluruh dokumen, dan setidaknya satu halaman harus tersisa. Tombol tetap dinonaktifkan selama masukan belum diperbaiki, sehingga tidak ada berkas kosong yang dihasilkan.',
      },
      {
        q: 'Apa yang terjadi pada nomor di luar jangkauan dokumen?',
        a: 'Nomor itu diabaikan tanpa pesan saat dianalisis. Pesan peringatan hanya muncul jika tidak ada lagi nomor valid yang tersisa. Periksalah kembali jumlah halaman yang dipertahankan sebelum mengunduh.',
      },
    ],
    nl: [
      {
        q: 'Hoe verwijder ik specifieke pagina’s uit een pdf zonder de rest te wijzigen?',
        a: 'Geef in het invoerveld de pagina’s op die u wilt verwijderen — een los nummer of een bereik, bijvoorbeeld „1, 3, 5-8” — en exporteer vervolgens. De overige pagina’s behouden hun oorspronkelijke volgorde in het gegenereerde bestand.',
      },
      {
        q: 'Kan ik meerdere paginabereiken in één bewerking verwijderen?',
        a: 'Ja, u kunt tegelijk een los nummer en meerdere bereiken intypen, gescheiden door komma’s; het verwijderen van alle opgegeven pagina’s gebeurt in één enkele export.',
      },
      {
        q: 'Wordt het originele bestand gewijzigd of ergens naartoe verzonden?',
        a: 'Geen van beide: het verwijderen wordt berekend in uw browser, zonder dat het document vooraf wordt verzonden, en levert een nieuw bestand op om te downloaden.',
      },
      {
        q: 'Hoe geef ik aan welke pagina’s ik wil verwijderen?',
        a: 'In een tekstveld, met een syntaxis zoals „1, 3, 5-8”: een los nummer, een bereik met een koppelteken, of meerdere elementen gescheiden door komma’s. U kunt ook op de miniaturen van de te verwijderen pagina’s klikken: ze worden doorgestreept weergegeven en het veld vult zichzelf automatisch aan.',
      },
      {
        q: 'Kan ik alle pagina’s verwijderen?',
        a: 'Nee, en de tool waarschuwt voordat er iets gebeurt: de selectie zou het hele document wissen, en er moet minstens één pagina overblijven. De knop blijft uitgeschakeld zolang de selectie niet is aangepast, zodat er nooit een leeg bestand wordt gegenereerd.',
      },
      {
        q: 'Wat gebeurt er met een nummer dat buiten het document valt?',
        a: 'Het wordt zonder waarschuwing genegeerd bij het verwerken van de invoer. De waarschuwingsmelding verschijnt alleen als er geen enkel geldig nummer overblijft. Controleer dus het aantal behouden pagina’s voordat u downloadt.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để xóa những trang cụ thể khỏi một tệp PDF mà không đụng đến phần còn lại?',
        a: 'Trong ô nhập liệu, nhập vào các trang cần xóa — một số lẻ hoặc một khoảng, ví dụ «1, 3, 5-8» — rồi xuất ra. Các trang còn lại vẫn giữ đúng thứ tự gốc trong tệp kết quả.',
      },
      {
        q: 'Có thể xóa nhiều khoảng trang trong một lần thao tác không?',
        a: 'Có, bạn có thể nhập một số lẻ và nhiều khoảng cùng lúc, cách nhau bằng dấu phẩy; việc xóa tất cả các trang đã liệt kê diễn ra trong một lần xuất duy nhất.',
      },
      {
        q: 'Tệp gốc có bị thay đổi hay tải lên bất kỳ đâu không?',
        a: 'Không có điều nào cả: việc xóa được tính toán ngay trong trình duyệt của bạn, không hề tải tài liệu lên trước, và tạo ra một tệp mới có thể tải xuống.',
      },
      {
        q: 'Làm sao để chỉ định các trang cần xóa?',
        a: 'Trong một ô văn bản, theo cú pháp kiểu «1, 3, 5-8»: một số lẻ, một khoảng với dấu gạch ngang, hoặc nhiều mục cách nhau bằng dấu phẩy. Bạn cũng có thể nhấp vào hình thu nhỏ của các trang cần xóa: chúng sẽ bị gạch ngang và ô nhập liệu tự động điền vào.',
      },
      {
        q: 'Có thể xóa hết tất cả các trang không?',
        a: 'Không, và công cụ sẽ báo điều đó trước khi thực hiện: lựa chọn đó sẽ xóa toàn bộ tài liệu, và ít nhất một trang phải được giữ lại. Nút thực hiện vẫn bị vô hiệu hóa chừng nào lựa chọn chưa được sửa lại, nên không có tệp trống nào được tạo ra.',
      },
      {
        q: 'Điều gì xảy ra với một số trang nằm ngoài tài liệu?',
        a: 'Nó sẽ bị loại bỏ mà không có thông báo khi phân tích nội dung nhập vào. Thông báo cảnh báo chỉ xuất hiện nếu không còn số hợp lệ nào cả. Vì vậy hãy kiểm tra lại số trang được giữ lại trước khi tải xuống.',
      },
    ],
  },

  organiser: {
    fr: [
      {
        q: 'Comment réorganiser l’ordre des pages d’un PDF visuellement ?',
        a: 'VellumPDF affiche chaque page en vignette : les flèches de chaque vignette changent l’ordre et un clic en supprime une, sans avoir à deviner le contenu d’une page à son seul numéro.',
      },
      {
        q: 'Peut-on aussi supprimer des pages depuis cet outil, ou seulement les réordonner ?',
        a: 'Les deux : chaque vignette peut être déplacée pour changer l’ordre du document et supprimée directement si la page n’est plus utile, avant d’exporter le résultat.',
      },
      {
        q: 'Cet outil de réorganisation de pages est-il gratuit et sans envoi de fichier ?',
        a: 'Oui, le réarrangement est calculé localement, dans votre navigateur, sans transfert du PDF vers un serveur et sans compte à créer.',
      },
          {
        q: 'Comment déplace-t-on une page dans la liste ?',
        a: 'En la faisant glisser à sa nouvelle place, ou avec les deux flèches de sa vignette, qui la font reculer ou avancer d’une position — au clavier ou au doigt, là où le glisser-déposer ne marche pas. « Inverser l’ordre » retourne tout le document d’un coup.',
      },
      {
        q: 'Peut-on tourner une page ou ajouter une page blanche ici ?',
        a: 'Oui. Chaque vignette porte un bouton pour la tourner d’un quart de tour et un autre pour insérer une page blanche juste après, au format de la page qui la précède. Pour dupliquer une page, extrayez-la puis fusionnez le résultat à l’endroit voulu.',
      },
      {
        q: 'Que se passe-t-il si je marque toutes les pages comme supprimées ?',
        a: 'Le compteur tombe à zéro page conservée et le bouton d’export se désactive de lui-même. Une page supprimée reste affichée en grisé : un clic la restaure, donc rien n’est perdu avant l’export.',
      },
      {
        q: 'Peut-on ajouter les pages d’un autre PDF ?',
        a: 'Oui : la tuile « Ajouter un PDF », à la fin des vignettes, charge un second document ; ses pages s’ajoutent à la fin et se déplacent, se tournent ou se suppriment comme les autres. Un PDF protégé par mot de passe est refusé.',
      },
    ],
    de: [
      {
        q: 'Wie ordnet man die Seiten eines PDF visuell neu an?',
        a: 'VellumPDF zeigt jede Seite als Miniaturansicht: Verschieben Sie sie, um die Reihenfolge zu ändern, oder löschen Sie eine Seite mit einem Klick, ohne den Inhalt allein anhand der Seitenzahl erraten zu müssen.',
      },
      {
        q: 'Kann man mit diesem Werkzeug auch Seiten löschen, oder nur neu anordnen?',
        a: 'Beides: Jede Miniaturansicht lässt sich verschieben, um die Reihenfolge des Dokuments zu ändern, und direkt löschen, wenn die Seite nicht mehr benötigt wird, bevor Sie das Ergebnis exportieren.',
      },
      {
        q: 'Ist dieses Werkzeug zur Seitenanordnung kostenlos und ohne Dateiversand?',
        a: 'Ja, die Neuanordnung wird lokal in Ihrem Browser berechnet, ohne Übertragung des PDF an einen Server und ohne Konto.',
      },
          {
        q: 'Wie verschiebt man eine Seite in der Liste?',
        a: 'Indem Sie sie an ihren neuen Platz ziehen oder die beiden Pfeile ihrer Miniatur verwenden, die sie um eine Position nach vorne oder hinten versetzen — per Tastatur oder Finger, wo Ziehen nicht funktioniert. «Reihenfolge umkehren» dreht das ganze Dokument auf einmal um.',
      },
      {
        q: 'Kann man hier eine Seite drehen oder eine Leerseite einfügen?',
        a: 'Ja. Jede Miniatur hat einen Knopf, um sie um eine Vierteldrehung zu drehen, und einen weiteren, um direkt danach eine Leerseite im Format der vorangehenden Seite einzufügen. Um eine Seite zu duplizieren, extrahieren Sie sie und führen Sie das Ergebnis an der gewünschten Stelle zusammen.',
      },
      {
        q: 'Was passiert, wenn ich alle Seiten als gelöscht markiere?',
        a: 'Der Zähler fällt auf null behaltene Seiten, und die Schaltfläche zum Exportieren deaktiviert sich von selbst. Eine gelöschte Seite bleibt ausgegraut sichtbar: Ein Klick stellt sie wieder her, vor dem Export geht also nichts verloren.',
      },
      {
        q: 'Lassen sich die Seiten eines anderen PDF hinzufügen?',
        a: 'Ja: Die Kachel «PDF hinzufügen» am Ende der Miniaturen lädt ein zweites Dokument; seine Seiten werden am Ende angefügt und lassen sich wie die anderen verschieben, drehen oder löschen. Ein passwortgeschütztes PDF wird abgelehnt.',
      },
    ],
    it: [
      {
        q: 'Come si riordinano visivamente le pagine di un PDF?',
        a: 'VellumPDF mostra ogni pagina come miniatura: le frecce di ogni miniatura ne cambiano l’ordine e un clic ne elimina una, senza dover indovinare il contenuto di una pagina dal solo numero.',
      },
      {
        q: 'Con questo strumento si possono anche eliminare pagine, o solo riordinarle?',
        a: 'Entrambe le cose: ogni miniatura può essere spostata per cambiare l’ordine del documento ed eliminata direttamente se la pagina non serve più, prima di esportare il risultato.',
      },
      {
        q: 'Questo strumento per riordinare le pagine è gratuito e senza invio del file?',
        a: 'Sì, il riordino viene calcolato in locale, nel Suo browser, senza trasferire il PDF a un server e senza account da creare.',
      },
          {
        q: 'Come si sposta una pagina nell’elenco?',
        a: 'Trascinandola al suo nuovo posto, oppure con le due frecce della sua miniatura, che la spostano indietro o avanti di una posizione — con la tastiera o con il dito, dove il trascinamento non funziona. «Invertire l’ordine» capovolge tutto il documento in un colpo.',
      },
      {
        q: 'Si può ruotare una pagina o aggiungere una pagina bianca qui?',
        a: 'Sì. Ogni miniatura ha un pulsante per ruotarla di un quarto di giro e un altro per inserire subito dopo una pagina bianca, nel formato della pagina che la precede. Per duplicare una pagina, la estragga e poi unisca il risultato nel punto voluto.',
      },
      {
        q: 'Cosa succede se contrassegno tutte le pagine come eliminate?',
        a: 'Il contatore scende a zero pagine conservate e il pulsante di esportazione si disattiva da solo. Una pagina eliminata resta visibile in grigio: un clic la ripristina, quindi nulla è perduto prima dell’esportazione.',
      },
      {
        q: 'Si possono aggiungere le pagine di un altro PDF?',
        a: 'Sì: il riquadro «Aggiungi un PDF», alla fine delle miniature, carica un secondo documento; le sue pagine si aggiungono alla fine e si spostano, si ruotano o si eliminano come le altre. Un PDF protetto da password viene rifiutato.',
      },
    ],
    en: [
      {
        q: 'How do I visually reorder the pages of a PDF?',
        a: 'VellumPDF shows each page as a thumbnail: the arrows on each thumbnail change the order and a click deletes one, without having to guess a page’s content from its number alone.',
      },
      {
        q: 'Can this tool also delete pages, or does it only reorder them?',
        a: 'Both: every thumbnail can be moved with its arrows to change the document order, and deleted outright if the page is no longer needed, before you export the result.',
      },
      {
        q: 'Is this page-organizing tool free and does it avoid uploading the file?',
        a: 'Yes, the rearrangement is computed locally, in your browser, with no transfer of the PDF to a server and no account required.',
      },
          {
        q: 'How do I move a page in the list?',
        a: 'Drag it to its new place, or use the two arrows on its thumbnail, which move it back or forward one position — with a keyboard or a finger, where dragging does not work. “Reverse the order” flips the whole document at once.',
      },
      {
        q: 'Can I rotate a page or add a blank page here?',
        a: 'Yes. Each thumbnail has a button to rotate it a quarter turn and another to insert a blank page right after it, in the size of the page before it. To duplicate a page, extract it, then merge the result where you want it.',
      },
      {
        q: 'What happens if I mark every page as deleted?',
        a: 'The counter drops to zero pages kept and the export button disables itself. A deleted page stays visible in grey: one click restores it, so nothing is lost before export.',
      },
      {
        q: 'Can I add the pages of another PDF?',
        a: 'Yes: the “Add a PDF” tile at the end of the thumbnails loads a second document; its pages are added at the end and can be moved, rotated or deleted like the others. A password-protected PDF is refused.',
      },
    ],
    es: [
      {
        q: '¿Cómo reorganizar visualmente el orden de las páginas de un PDF?',
        a: 'VellumPDF muestra cada página como miniatura: las flechas de cada miniatura cambian el orden y un clic elimina una, sin tener que adivinar el contenido de una página solo por su número.',
      },
      {
        q: '¿Con esta herramienta también se pueden eliminar páginas, o solo reordenarlas?',
        a: 'Ambas cosas: cada miniatura puede desplazarse con sus flechas para cambiar el orden del documento, y eliminarse directamente si la página ya no es necesaria, antes de exportar el resultado.',
      },
      {
        q: '¿Esta herramienta de organización de páginas es gratuita y sin enviar el archivo?',
        a: 'Sí, la reorganización se calcula localmente, en su navegador, sin transferir el PDF a un servidor y sin necesidad de crear una cuenta.',
      },
      {
        q: '¿Cómo se mueve una página en la lista?',
        a: 'Arrastrándola a su nuevo lugar, o con las dos flechas de su miniatura, que la retroceden o avanzan una posición — con el teclado o con el dedo, donde arrastrar no funciona. «Invertir el orden» da la vuelta a todo el documento de una vez.',
      },
      {
        q: '¿Se puede girar una página o añadir una página en blanco aquí?',
        a: 'Sí. Cada miniatura tiene un botón para girarla un cuarto de vuelta y otro para insertar justo después una página en blanco, con el formato de la página anterior. Para duplicar una página, extráigala y luego una el resultado donde quiera.',
      },
      {
        q: '¿Qué ocurre si marco todas las páginas como eliminadas?',
        a: 'El contador cae a cero páginas conservadas y el botón de exportación se desactiva por sí solo. Una página eliminada permanece visible en gris: un clic la restaura, así que no se pierde nada antes de exportar.',
      },
      {
        q: '¿Se pueden añadir las páginas de otro PDF?',
        a: 'Sí: el recuadro «Añadir un PDF», al final de las miniaturas, carga un segundo documento; sus páginas se añaden al final y se mueven, giran o eliminan como las demás. Un PDF protegido con contraseña se rechaza.',
      },
    ],
    pt: [
      {
        q: 'Como reorganizar visualmente a ordem das páginas de um PDF?',
        a: 'O VellumPDF mostra cada página como miniatura: as setas de cada miniatura mudam a ordem e um clique exclui uma, sem precisar adivinhar o conteúdo de uma página só pelo número.',
      },
      {
        q: 'Esta ferramenta também exclui páginas, ou só as reordena?',
        a: 'As duas coisas: cada miniatura pode ser movida com as suas setas para mudar a ordem do documento, e excluída diretamente se a página não for mais necessária, antes de exportar o resultado.',
      },
      {
        q: 'Esta ferramenta de organização de páginas é gratuita e sem envio do arquivo?',
        a: 'Sim, a reorganização é calculada localmente, no seu navegador, sem transferir o PDF a um servidor e sem precisar criar uma conta.',
      },
      {
        q: 'Como se move uma página na lista?',
        a: 'Arrastando-a para o novo lugar, ou com as duas setas da miniatura, que a recuam ou avançam uma posição — com o teclado ou com o dedo, onde arrastar não funciona. «Inverter a ordem» vira o documento inteiro de uma vez.',
      },
      {
        q: 'Dá para girar uma página ou acrescentar uma página em branco aqui?',
        a: 'Sim. Cada miniatura tem um botão para girá-la um quarto de volta e outro para inserir logo depois uma página em branco, no formato da página anterior. Para duplicar uma página, extraia-a e depois junte o resultado onde quiser.',
      },
      {
        q: 'O que acontece se eu marcar todas as páginas como excluídas?',
        a: 'O contador cai para zero página mantida e o botão de exportação se desativa sozinho. Uma página excluída continua visível em cinza: um clique a restaura, então nada se perde antes de exportar.',
      },
      {
        q: 'É possível adicionar as páginas de outro PDF?',
        a: 'Sim: o bloco «Adicionar um PDF», no fim das miniaturas, carrega um segundo documento; as páginas dele são adicionadas no fim e podem ser movidas, giradas ou excluídas como as outras. Um PDF protegido por senha é recusado.',
      },
    ],
    hi: [
      {
        q: 'PDF के पृष्ठों का क्रम दृश्य रूप से कैसे बदलें?',
        a: 'VellumPDF हर पृष्ठ को थंबनेल में दिखाता है: हर थंबनेल के तीर क्रम बदलते हैं और एक क्लिक किसी को हटा देता है, किसी पृष्ठ की सामग्री का अंदाज़ा सिर्फ़ उसके नंबर से लगाए बिना।',
      },
      {
        q: 'क्या इस टूल से पृष्ठ हटाए भी जा सकते हैं, या सिर्फ़ उनका क्रम बदला जा सकता है?',
        a: 'दोनों: हर थंबनेल को दस्तावेज़ का क्रम बदलने के लिए हिलाया जा सकता है, और अगर पृष्ठ अब काम का नहीं तो नतीजा एक्सपोर्ट करने से पहले सीधे हटाया जा सकता है।',
      },
      {
        q: 'क्या पृष्ठों को दोबारा व्यवस्थित करने वाला यह टूल मुफ़्त है और बिना फ़ाइल भेजे चलता है?',
        a: 'हाँ, दोबारा व्यवस्थित करना स्थानीय रूप से, आपके ब्राउज़र में, PDF किसी सर्वर को भेजे बिना और बिना खाते के होता है।',
      },
      {
        q: 'सूची में किसी पृष्ठ को कैसे हिलाएँ?',
        a: 'उसे उसकी नई जगह पर खींचकर, या उसके थंबनेल के दो तीरों से, जो उसे एक स्थान पीछे या आगे ले जाते हैं — कीबोर्ड या उँगली से, वहाँ जहाँ खींचकर-छोड़ना नहीं चलता। “क्रम उलटें” पूरे दस्तावेज़ को एक बार में पलट देता है।',
      },
      {
        q: 'क्या यहाँ किसी पृष्ठ को घुमाया या खाली पृष्ठ जोड़ा जा सकता है?',
        a: 'हाँ। हर थंबनेल पर उसे चौथाई घुमाव देने का एक बटन होता है और उसके ठीक बाद एक खाली पृष्ठ डालने का दूसरा, उससे पहले वाले पृष्ठ के आकार में। किसी पृष्ठ की नकल बनाने के लिए, उसे निकालें और फिर नतीजे को मनचाही जगह मर्ज करें।',
      },
      {
        q: 'अगर मैं सभी पृष्ठों को हटाया हुआ चिह्नित कर दूँ तो क्या होता है?',
        a: 'काउंटर शून्य रखे गए पृष्ठों पर आ जाता है और एक्सपोर्ट का बटन अपने आप निष्क्रिय हो जाता है। हटाया गया पृष्ठ धुँधला दिखता रहता है: एक क्लिक उसे वापस ले आता है, इसलिए एक्सपोर्ट से पहले कुछ खोता नहीं।',
      },
      {
        q: 'क्या किसी दूसरी PDF के पृष्ठ जोड़े जा सकते हैं?',
        a: 'हाँ: थंबनेल के अंत में “PDF जोड़ें” वाला खाना एक दूसरा दस्तावेज़ लोड करता है; उसके पृष्ठ अंत में जुड़ जाते हैं और बाकी की तरह हिलाए, घुमाए या हटाए जा सकते हैं। पासवर्ड से सुरक्षित PDF अस्वीकार हो जाती है।',
      },
    ],
    ar: [
      {
        q: 'كيف أعيد ترتيب صفحات ملف PDF بصريًا؟',
        a: 'يعرض VellumPDF كل صفحة في صورة مصغّرة: وتغيّر أسهم كل صورة مصغّرة الترتيب، وتحذف نقرة واحدة صفحة، دون الحاجة إلى تخمين محتوى صفحة من رقمها وحده.',
      },
      {
        q: 'هل يمكن أيضًا حذف صفحات من هذه الأداة، أم يقتصر الأمر على إعادة ترتيبها؟',
        a: 'الأمران معًا: يمكن نقل كل صورة مصغّرة لتغيير ترتيب المستند وحذفها مباشرة إذا لم تعد الصفحة مفيدة، قبل تصدير النتيجة.',
      },
      {
        q: 'هل أداة إعادة ترتيب الصفحات هذه مجانية ودون إرسال ملف؟',
        a: 'نعم، تُحسب إعادة الترتيب محليًا، داخل متصفحك، دون نقل ملف PDF إلى خادم وبلا حساب يجب إنشاؤه.',
      },
      {
        q: 'كيف تُنقل صفحة داخل القائمة؟',
        a: 'بسحبها إلى مكانها الجديد، أو بالسهمين الموجودين على صورتها المصغّرة، اللذين يقدّمانها أو يؤخّرانها موضعًا واحدًا — بلوحة المفاتيح أو بالإصبع، حيث لا ينفع السحب والإفلات. ويعكس «عكس الترتيب» المستند كله دفعة واحدة.',
      },
      {
        q: 'هل يمكن تدوير صفحة أو إضافة صفحة فارغة هنا؟',
        a: 'نعم. تحمل كل صورة مصغّرة زرًا لتدويرها ربع دورة وآخر لإدراج صفحة فارغة بعدها مباشرة، بمقاس الصفحة التي تسبقها. ولتكرار صفحة، استخرجها ثم ادمج النتيجة في المكان المطلوب.',
      },
      {
        q: 'ماذا يحدث إذا وسمت كل الصفحات محذوفة؟',
        a: 'ينزل العدّاد إلى صفر صفحة محتفَظ بها ويتعطّل زر التصدير من تلقاء نفسه. وتبقى الصفحة المحذوفة معروضة بلون باهت: وتعيدها نقرة، فلا يضيع شيء قبل التصدير.',
      },
      {
        q: 'هل يمكن إضافة صفحات من ملف PDF آخر؟',
        a: 'نعم: تحمّل البلاطة «إضافة ملف PDF»، في نهاية الصور المصغّرة، مستندًا ثانيًا؛ وتُضاف صفحاته في النهاية وتُنقل أو تُدوَّر أو تُحذف كغيرها. ويُرفض ملف PDF المحمي بكلمة مرور.',
      },
    ],
    th: [
      {
        q: 'จัดลำดับหน้าของ PDF ใหม่ด้วยสายตาได้อย่างไร',
        a: 'VellumPDF แสดงแต่ละหน้าเป็นภาพขนาดย่อ ลูกศรของแต่ละภาพขนาดย่อเปลี่ยนลำดับ และการคลิกลบหนึ่งหน้า โดยไม่ต้องเดาเนื้อหาของหน้าจากเลขหน้าเพียงอย่างเดียว',
      },
      {
        q: 'ลบหน้าจากเครื่องมือนี้ได้ด้วยหรือไม่ หรือเรียงลำดับใหม่ได้อย่างเดียว',
        a: 'ได้ทั้งสองอย่าง แต่ละภาพขนาดย่อย้ายเพื่อเปลี่ยนลำดับเอกสารได้ และลบโดยตรงได้หากหน้านั้นไม่ใช้แล้ว ก่อนส่งออกผลลัพธ์',
      },
      {
        q: 'เครื่องมือจัดเรียงหน้านี้ฟรีและไม่ต้องส่งไฟล์หรือไม่',
        a: 'ใช่ การจัดเรียงใหม่คำนวณในเครื่อง ในเบราว์เซอร์ของคุณ โดยไม่โอน PDF ไปยังเซิร์ฟเวอร์และไม่ต้องสร้างบัญชี',
      },
      {
        q: 'ย้ายหน้าในรายการได้อย่างไร',
        a: 'โดยลากไปยังตำแหน่งใหม่ หรือด้วยลูกศรสองปุ่มของภาพขนาดย่อ ซึ่งเลื่อนถอยหรือเดินหน้าหนึ่งตำแหน่ง ด้วยแป้นพิมพ์หรือนิ้วในที่ที่การลากแล้ววางใช้ไม่ได้ “กลับลำดับ” พลิกทั้งเอกสารในครั้งเดียว',
      },
      {
        q: 'หมุนหน้าหรือเพิ่มหน้าว่างที่นี่ได้หรือไม่',
        a: 'ได้ แต่ละภาพขนาดย่อมีปุ่มสำหรับหมุนหนึ่งในสี่รอบ และอีกปุ่มสำหรับแทรกหน้าว่างต่อจากหน้านั้น ในขนาดของหน้าที่อยู่ก่อนหน้า หากต้องการทำสำเนาหน้า ให้ดึงหน้านั้นออกแล้วรวมผลลัพธ์ไว้ในตำแหน่งที่ต้องการ',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากฉันทำเครื่องหมายทุกหน้าว่าลบ',
        a: 'ตัวนับลดเหลือศูนย์หน้าที่เก็บไว้ และปุ่มส่งออกจะกดไม่ได้เอง หน้าที่ลบแล้วยังแสดงเป็นสีเทา การคลิกจะกู้คืน จึงไม่มีอะไรสูญหายก่อนการส่งออก',
      },
      {
        q: 'เพิ่มหน้าของ PDF อีกไฟล์ได้หรือไม่',
        a: 'ได้ ช่อง “เพิ่ม PDF” ท้ายภาพขนาดย่อ โหลดเอกสารที่สอง หน้าของเอกสารนั้นถูกเพิ่มต่อท้าย และย้าย หมุน หรือลบได้เหมือนหน้าอื่น PDF ที่ป้องกันด้วยรหัสผ่านจะถูกปฏิเสธ',
      },
    ],
    ja: [
      {
        q: 'PDFのページ順を、見ながら並べ替えるには？',
        a: 'VellumPDFは、各ページをサムネイルで表示します。各サムネイルの矢印で順序を変え、クリックで1ページを削除できます。番号だけで、ページの内容を推測する必要はありません。',
      },
      {
        q: 'このツールは、ページの削除もできますか、それとも並べ替えだけですか？',
        a: '両方できます。各サムネイルは、矢印で動かして、ドキュメントの順序を変えられます。そのページがもう必要なければ、結果を書き出す前に、直接削除できます。',
      },
      {
        q: 'このページ整理のツールは、無料で、ファイルを送信せずに使えますか？',
        a: 'はい。並べ替えは、お使いのブラウザー内でローカルに計算されます。PDFをサーバーに移すことも、アカウントを作ることもありません。',
      },
      {
        q: '一覧の中で、ページはどう動かしますか？',
        a: '新しい位置へドラッグするか、サムネイルの2つの矢印で、1つ前や後ろへ動かします。ドラッグが使えない場面でも、キーボードや指で操作できます。「順序を逆にする」は、ドキュメント全体を、一度にひっくり返します。',
      },
      {
        q: 'ここで、ページを回転したり、白紙のページを追加したりできますか？',
        a: 'はい。各サムネイルには、90度回転するボタンと、直後に、前のページと同じ形式の白紙のページを挿入するボタンがあります。ページを複製するには、それを抽出して、結果を好きな場所に結合してください。',
      },
      {
        q: 'すべてのページを削除対象にすると、どうなりますか？',
        a: 'カウンターが、保持するページ0に下がり、書き出しのボタンは、自動で無効になります。削除対象のページは、灰色で見えたままです。クリックすると復元されるので、書き出すまでは、何も失われません。',
      },
      {
        q: '別のPDFのページを、追加できますか？',
        a: 'はい。サムネイルの末尾にある「PDFを追加」のブロックが、2つ目のドキュメントを読み込みます。そのページは末尾に加えられ、ほかと同じように、移動、回転、削除ができます。パスワードで保護されたPDFは、拒否されます。',
      },
    ],
    uk: [
      {
        q: 'Як візуально змінити порядок сторінок PDF?',
        a: 'VellumPDF показує кожну сторінку мініатюрою: стрілки кожної мініатюри змінюють порядок, а одне натискання видаляє сторінку, і не доводиться вгадувати вміст сторінки лише за її номером.',
      },
      {
        q: 'Чи можна цим інструментом також видаляти сторінки, чи лише змінювати порядок?',
        a: 'І те, і інше: кожну мініатюру можна перемістити, щоб змінити порядок документа, і видалити безпосередньо, якщо сторінка більше не потрібна, перед експортом результату.',
      },
      {
        q: 'Чи цей інструмент зміни порядку сторінок безкоштовний і без надсилання файлу?',
        a: 'Так, переупорядкування обчислюється локально, у Вашому браузері, без передавання PDF на сервер і без облікового запису.',
      },
      {
        q: 'Як перемістити сторінку в списку?',
        a: 'Перетягнувши її на нове місце або двома стрілками її мініатюри, які відсувають її назад чи просувають уперед на одну позицію: з клавіатури чи пальцем, де перетягування не працює. «Змінити порядок на зворотний» перевертає весь документ одразу.',
      },
      {
        q: 'Чи можна тут повернути сторінку чи додати порожню сторінку?',
        a: 'Так. Кожна мініатюра має кнопку, щоб повернути її на чверть оберту, і ще одну, щоб вставити порожню сторінку одразу після неї, у форматі попередньої сторінки. Щоб дублювати сторінку, витягніть її, а потім обʼєднайте результат у потрібному місці.',
      },
      {
        q: 'Що буде, якщо я позначу всі сторінки як видалені?',
        a: 'Лічильник падає до нуля збережених сторінок, а кнопка експорту сама стає неактивною. Видалена сторінка залишається показаною сірим: одне натискання відновлює її, тож до експорту нічого не втрачається.',
      },
      {
        q: 'Чи можна додати сторінки іншого PDF?',
        a: 'Так: плитка «Додати PDF» наприкінці мініатюр завантажує другий документ; його сторінки додаються в кінець і переміщуються, повертаються чи видаляються, як і решта. PDF, захищений паролем, відхиляється.',
      },
    ],
    ko: [
      {
        q: 'PDF 페이지의 순서를 눈으로 보면서 다시 정리하려면 어떻게 하나요?',
        a: 'VellumPDF는 각 페이지를 축소판으로 보여 줍니다. 각 축소판의 화살표로 순서를 바꾸고 클릭 한 번으로 삭제할 수 있으므로, 번호만 보고 페이지 내용을 추측할 필요가 없습니다.',
      },
      {
        q: '이 도구는 페이지 삭제도 하나요, 아니면 순서만 바꾸나요?',
        a: '둘 다 합니다. 각 축소판은 화살표로 옮겨 문서의 순서를 바꿀 수 있고, 더 이상 필요 없는 페이지라면 결과를 내보내기 전에 바로 삭제할 수 있습니다.',
      },
      {
        q: '이 페이지 정리 도구는 무료이며 파일을 전송하지 않나요?',
        a: '네, 재정리는 PDF를 서버로 옮기지 않고 계정을 만들 필요도 없이 브라우저에서 로컬로 계산됩니다.',
      },
      {
        q: '목록에서 페이지를 옮기려면 어떻게 하나요?',
        a: '새 위치로 끌거나, 축소판의 화살표 두 개로 한 칸씩 앞이나 뒤로 옮깁니다. 끌기가 잘 되지 않는 환경에서는 키보드나 손가락을 사용하세요. 「순서 뒤집기」는 문서 전체를 한꺼번에 뒤집습니다.',
      },
      {
        q: '여기서 페이지를 회전하거나 빈 페이지를 추가할 수 있나요?',
        a: '네. 각 축소판에는 90도 회전 버튼과, 바로 뒤에 이전 페이지와 같은 크기의 빈 페이지를 삽입하는 버튼이 있습니다. 페이지를 복제하려면 해당 페이지를 추출한 다음 결과를 원하는 위치에 병합하세요.',
      },
      {
        q: '모든 페이지를 삭제한 것으로 표시하면 어떻게 되나요?',
        a: '유지되는 페이지 수가 0이 되고 내보내기 버튼이 저절로 비활성화됩니다. 삭제된 페이지는 회색으로 계속 보이며 클릭 한 번으로 복원할 수 있으므로, 내보내기 전에는 잃는 것이 없습니다.',
      },
      {
        q: '다른 PDF의 페이지를 추가할 수 있나요?',
        a: '네. 축소판 맨 끝의 「PDF 추가」 블록이 두 번째 문서를 불러옵니다. 그 문서의 페이지는 끝에 추가되며 다른 페이지처럼 옮기거나 회전하거나 삭제할 수 있습니다. 비밀번호로 보호된 PDF는 거부됩니다.',
      },
    ],
    ru: [
      {
        q: 'Как наглядно изменить порядок страниц в PDF?',
        a: 'VellumPDF показывает каждую страницу миниатюрой: стрелки на каждой миниатюре меняют порядок, а один щелчок удаляет страницу, и не нужно гадать о содержимом страницы по одному её номеру.',
      },
      {
        q: 'Можно ли также удалять страницы этим инструментом или только менять порядок?',
        a: 'И то, и другое: каждую миниатюру можно переместить, чтобы изменить порядок документа, и сразу удалить, если страница больше не нужна, перед экспортом результата.',
      },
      {
        q: 'Этот инструмент для изменения порядка страниц бесплатный и без отправки файла?',
        a: 'Да, перестановка вычисляется локально, в вашем браузере, без передачи PDF на сервер и без необходимости создавать аккаунт.',
      },
      {
        q: 'Как переместить страницу в списке?',
        a: 'Перетащив её на новое место или двумя стрелками её миниатюры, которые сдвигают её назад или вперёд на одну позицию, — с клавиатуры или пальцем там, где перетаскивание не работает. «Обратить порядок» переворачивает весь документ сразу.',
      },
      {
        q: 'Можно ли здесь повернуть страницу или добавить пустую страницу?',
        a: 'Да. У каждой миниатюры есть кнопка, чтобы повернуть её на четверть оборота, и ещё одна, чтобы вставить пустую страницу сразу после неё в формате предыдущей страницы. Чтобы дублировать страницу, извлеките её, а затем объедините результат в нужном месте.',
      },
      {
        q: 'Что будет, если я отмечу все страницы как удалённые?',
        a: 'Счётчик опускается до нуля сохраняемых страниц, а кнопка экспорта сама становится неактивной. Удалённая страница остаётся показанной серой: щелчок возвращает её, поэтому до экспорта ничего не теряется.',
      },
      {
        q: 'Можно ли добавить страницы из другого PDF?',
        a: 'Да: плитка «Добавить PDF» в конце миниатюр загружает второй документ; его страницы добавляются в конец и перемещаются, поворачиваются или удаляются, как остальные. PDF, защищённый паролем, отклоняется.',
      },
    ],
    zh: [
      {
        q: '如何通过可视化的方式，重新排列 PDF 的页面顺序？',
        a: 'VellumPDF 会把每一页显示为缩略图：每张缩略图上的箭头可以改变顺序，点击一下就能删除一页，而无需仅凭页码去猜测一页的内容。',
      },
      {
        q: '用这个工具，也可以删除页面，还是只能重新排序？',
        a: '两者都可以：每张缩略图，既可以移动以改变文档的顺序，也可以在页面不再有用时，在导出结果之前直接删除。',
      },
      {
        q: '这个页面整理工具免费，并且不发送文件吗？',
        a: '是的，重新排列在本地、在您的浏览器中计算，不会把 PDF 传输到服务器，也无需创建账号。',
      },
      {
        q: '如何在列表中移动一页？',
        a: '把它拖到新的位置，或使用缩略图上的两个箭头，它们会让页面后退或前进一个位置——用键盘或手指操作，适用于拖放无法使用的地方。“反转顺序”会一次性把整个文档倒过来。',
      },
      {
        q: '在这里可以旋转页面，或添加空白页吗？',
        a: '可以。每张缩略图上都有一个按钮，可以把它旋转四分之一圈，另一个按钮则会紧接在它之后插入一张空白页，尺寸与它前一页相同。若要复制一页，请先提取它，再把结果合并到想要的位置。',
      },
      {
        q: '如果我把所有页面都标记为已删除，会怎样？',
        a: '保留页数的计数会降到零，导出按钮会自动禁用。被删除的页面会以灰色继续显示：点击一下就能恢复，因此在导出之前，什么都不会丢失。',
      },
      {
        q: '可以添加另一个 PDF 的页面吗？',
        a: '可以：缩略图末尾的“添加 PDF”磁贴，会加载第二个文档；它的页面会添加到末尾，并且可以像其他页面一样移动、旋转或删除。受密码保护的 PDF 会被拒绝。',
      },
    ],
    pl: [
      {
        q: 'Jak wizualnie zmienić kolejność stron w pliku PDF?',
        a: 'VellumPDF pokazuje każdą stronę jako miniaturę: strzałki każdej miniatury zmieniają kolejność, a kliknięcie usuwa stronę, bez konieczności zgadywania treści strony tylko po numerze.',
      },
      {
        q: 'Czy to narzędzie też usuwa strony, czy tylko zmienia ich kolejność?',
        a: 'Obie rzeczy: każdą miniaturę można przenieść jej strzałkami, aby zmienić kolejność dokumentu, oraz usunąć bezpośrednio, jeśli strona nie jest już potrzebna, przed wyeksportowaniem wyniku.',
      },
      {
        q: 'Czy to narzędzie do porządkowania stron jest darmowe i bez wysyłania pliku?',
        a: 'Tak, porządkowanie jest obliczane lokalnie, w Twojej przeglądarce, bez przesyłania pliku PDF na serwer i bez konieczności zakładania konta.',
      },
      {
        q: 'Jak przenieść stronę na liście?',
        a: 'Przeciągając ją w nowe miejsce, albo dwiema strzałkami miniatury, które cofają lub przesuwają ją o jedną pozycję — klawiaturą lub palcem, tam gdzie przeciąganie nie działa. „Odwróć kolejność” obraca cały dokument naraz.',
      },
      {
        q: 'Czy można tu obrócić stronę albo dodać pustą stronę?',
        a: 'Tak. Każda miniatura ma przycisk do obrócenia jej o ćwierć obrotu i drugi do wstawienia zaraz po niej pustej strony, w formacie poprzedniej strony. Aby zduplikować stronę, wyodrębnij ją, a następnie połącz wynik tam, gdzie chcesz.',
      },
      {
        q: 'Co się stanie, jeśli oznaczę wszystkie strony jako usunięte?',
        a: 'Licznik spada do zera zachowanych stron, a przycisk eksportu sam się wyłącza. Usunięta strona pozostaje widoczna na szaro: kliknięcie ją przywraca, więc nic nie ginie przed eksportem.',
      },
      {
        q: 'Czy można dodać strony innego pliku PDF?',
        a: 'Tak: blok „Dodaj plik PDF”, na końcu miniatur, wczytuje drugi dokument; jego strony są dodawane na końcu i można je przenosić, obracać lub usuwać tak jak pozostałe. Plik PDF zabezpieczony hasłem jest odrzucany.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’in sayfa sırası görsel olarak nasıl yeniden düzenlenir?',
        a: 'VellumPDF her sayfayı küçük resim olarak gösterir: her küçük resmin okları sırayı değiştirir ve bir tıklama bir tanesini siler, bir sayfanın içeriğini yalnızca numarasından tahmin etmenize gerek kalmadan.',
      },
      {
        q: 'Bu araç ayrıca sayfaları siliyor mu, yoksa yalnızca yeniden mi sıralıyor?',
        a: 'İkisi de: her küçük resim, belgenin sırasını değiştirmek için kendi oklarıyla taşınabilir, ve sayfa artık gerekli değilse, sonucu dışa aktarmadan önce doğrudan silinebilir.',
      },
      {
        q: 'Bu sayfa düzenleme aracı ücretsiz mi ve dosya gönderilmeden mi çalışıyor?',
        a: 'Evet, yeniden düzenleme yerel olarak, tarayıcınızda hesaplanır, PDF’i bir sunucuya aktarmadan ve hesap oluşturmaya gerek kalmadan.',
      },
      {
        q: 'Listede bir sayfa nasıl taşınır?',
        a: 'Onu yeni yerine sürükleyerek, veya küçük resmin bir konum geri veya ileri alan iki oku ile — klavye veya sürüklemenin çalışmadığı yerde parmakla. «Sırayı ters çevir» tüm belgeyi bir kerede çevirir.',
      },
      {
        q: 'Burada bir sayfa döndürülebilir veya boş bir sayfa eklenebilir mi?',
        a: 'Evet. Her küçük resmin bir çeyrek tur döndürmek için bir düğmesi ve hemen ardından önceki sayfanın biçiminde boş bir sayfa eklemek için başka bir düğmesi vardır. Bir sayfayı çoğaltmak için, onu çıkarın ve ardından sonucu istediğiniz yere birleştirin.',
      },
      {
        q: 'Tüm sayfaları silinmiş olarak işaretlersem ne olur?',
        a: 'Sayaç sıfır korunan sayfaya düşer ve dışa aktarma düğmesi kendiliğinden devre dışı kalır. Silinmiş bir sayfa gri olarak görünür kalır: bir tıklama onu geri getirir, böylece dışa aktarmadan önce hiçbir şey kaybolmaz.',
      },
      {
        q: 'Başka bir PDF’in sayfaları eklenebilir mi?',
        a: 'Evet: küçük resimlerin sonundaki «Bir PDF ekle» bloğu, ikinci bir belge yükler; onun sayfaları sona eklenir ve diğerleri gibi taşınabilir, döndürülebilir veya silinebilir. Parola korumalı bir PDF reddedilir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menyusun ulang urutan halaman PDF secara visual?',
        a: 'VellumPDF menampilkan setiap halaman sebagai miniatur: panah pada setiap miniatur mengubah urutannya dan satu klik menghapusnya, tanpa harus menebak isi halaman hanya dari nomornya.',
      },
      {
        q: 'Bisakah halaman juga dihapus dari alat ini, atau hanya disusun ulang?',
        a: 'Keduanya: setiap miniatur dapat dipindahkan untuk mengubah urutan dokumen dan dihapus langsung jika halaman itu tidak lagi diperlukan, sebelum hasilnya diekspor.',
      },
      {
        q: 'Apakah alat penyusunan ulang halaman ini gratis dan tanpa pengiriman berkas?',
        a: 'Ya, penyusunan ulang dihitung secara lokal, di peramban Anda, tanpa mengirim PDF ke server dan tanpa perlu membuat akun.',
      },
      {
        q: 'Bagaimana cara memindahkan halaman dalam daftar?',
        a: 'Dengan menyeretnya ke posisi baru, atau dengan dua panah pada miniaturnya, yang menggeser halaman mundur atau maju satu posisi — dengan keyboard atau jari, saat seret-lepas tidak berfungsi. «Balik urutan» membalik seluruh dokumen sekaligus.',
      },
      {
        q: 'Bisakah halaman diputar atau halaman kosong ditambahkan di sini?',
        a: 'Bisa. Setiap miniatur memiliki tombol untuk memutarnya seperempat putaran dan tombol lain untuk menyisipkan halaman kosong tepat setelahnya, dengan format sama seperti halaman sebelumnya. Untuk menduplikasi halaman, ekstrak halaman itu lalu gabungkan hasilnya di tempat yang diinginkan.',
      },
      {
        q: 'Apa yang terjadi jika saya menandai semua halaman sebagai dihapus?',
        a: 'Penghitung turun ke nol halaman yang dipertahankan dan tombol ekspor menonaktifkan dirinya sendiri. Halaman yang dihapus tetap ditampilkan dalam warna abu-abu: satu klik memulihkannya, sehingga tidak ada yang hilang sebelum diekspor.',
      },
      {
        q: 'Bisakah halaman dari PDF lain ditambahkan?',
        a: 'Bisa: ubin «Tambahkan PDF», di akhir miniatur, memuat dokumen kedua; halamannya ditambahkan di akhir dan dapat dipindahkan, diputar, atau dihapus seperti halaman lainnya. PDF yang dilindungi kata sandi akan ditolak.',
      },
    ],
    nl: [
      {
        q: 'Hoe herschik ik visueel de volgorde van de pagina’s in een pdf?',
        a: 'VellumPDF toont elke pagina als miniatuur: de pijltjes van elke miniatuur wijzigen de volgorde en met één klik verwijdert u een pagina, zonder dat u de inhoud van een pagina hoeft te raden aan de hand van alleen het nummer.',
      },
      {
        q: 'Verwijdert deze tool ook pagina’s, of herschikt ze ze alleen?',
        a: 'Allebei: elke miniatuur kan met de eigen pijltjes worden verplaatst om de volgorde van het document te wijzigen, en rechtstreeks worden verwijderd als de pagina niet meer nodig is, voordat u het resultaat exporteert.',
      },
      {
        q: 'Is deze tool voor het organiseren van pagina’s gratis en zonder dat het bestand wordt verzonden?',
        a: 'Ja, de herschikking wordt lokaal berekend, in uw browser, zonder de pdf naar een server te sturen en zonder dat u een account hoeft aan te maken.',
      },
      {
        q: 'Hoe verplaats ik een pagina in de lijst?',
        a: 'Door hem naar de nieuwe plek te slepen, of met de twee pijltjes van de miniatuur, die hem één positie terug- of vooruitzetten — met het toetsenbord of met uw vinger, waar slepen niet werkt. „Volgorde omkeren” keert in één keer het hele document om.',
      },
      {
        q: 'Kan ik hier een pagina draaien of een lege pagina toevoegen?',
        a: 'Ja. Elke miniatuur heeft een knop om de pagina een kwartslag te draaien en een andere om er direct daarna een lege pagina in te voegen, in het formaat van de vorige pagina. Om een pagina te dupliceren, extraheert u deze en voegt u het resultaat vervolgens samen waar u wilt.',
      },
      {
        q: 'Wat gebeurt er als ik alle pagina’s als verwijderd markeer?',
        a: 'De teller valt terug naar nul behouden pagina’s en de exportknop wordt automatisch uitgeschakeld. Een verwijderde pagina blijft grijs zichtbaar: met één klik herstelt u hem, zodat er niets verloren gaat vóór het exporteren.',
      },
      {
        q: 'Kan ik pagina’s van een andere pdf toevoegen?',
        a: 'Ja: het blok „Een pdf toevoegen”, onderaan de miniaturen, laadt een tweede document; de pagina’s ervan worden aan het einde toegevoegd en kunnen net als de andere worden verplaatst, gedraaid of verwijderd. Een met een wachtwoord beveiligde pdf wordt geweigerd.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để sắp xếp lại thứ tự các trang của một tệp PDF theo cách trực quan?',
        a: 'VellumPDF hiển thị mỗi trang dưới dạng hình thu nhỏ: các mũi tên trên mỗi hình thu nhỏ thay đổi thứ tự và một cú nhấp sẽ xóa một trang, mà không cần đoán nội dung của trang chỉ dựa vào số thứ tự.',
      },
      {
        q: 'Công cụ này có thể xóa trang không, hay chỉ sắp xếp lại thôi?',
        a: 'Cả hai: mỗi hình thu nhỏ có thể di chuyển bằng các mũi tên của nó để thay đổi thứ tự tài liệu, và xóa trực tiếp nếu trang đó không còn cần thiết, trước khi bạn xuất kết quả.',
      },
      {
        q: 'Công cụ sắp xếp trang này có miễn phí và không gửi tệp đi đâu không?',
        a: 'Có, việc sắp xếp lại được tính toán ngay tại chỗ, trong trình duyệt của bạn, không truyền tệp PDF lên máy chủ và không cần tạo tài khoản.',
      },
      {
        q: 'Làm sao để di chuyển một trang trong danh sách?',
        a: 'Kéo nó đến vị trí mới, hoặc dùng hai mũi tên trên hình thu nhỏ của nó, giúp lùi lại hoặc tiến lên một vị trí — bằng bàn phím hoặc ngón tay, ở những nơi kéo thả không hoạt động. «Đảo ngược thứ tự» lật ngược toàn bộ tài liệu chỉ trong một lần.',
      },
      {
        q: 'Có thể xoay một trang hay thêm một trang trắng ở đây không?',
        a: 'Có. Mỗi hình thu nhỏ có một nút để xoay một góc vuông và một nút khác để chèn ngay sau đó một trang trắng, theo đúng khổ của trang trước nó. Để nhân đôi một trang, hãy trích xuất trang đó rồi gộp kết quả vào đúng vị trí mong muốn.',
      },
      {
        q: 'Điều gì xảy ra nếu tôi đánh dấu xóa tất cả các trang?',
        a: 'Bộ đếm sẽ về không trang được giữ lại và nút xuất sẽ tự động vô hiệu hóa. Một trang đã xóa vẫn hiển thị dưới dạng xám: một cú nhấp sẽ khôi phục nó, nên không có gì mất đi trước khi xuất.',
      },
      {
        q: 'Có thể thêm các trang từ một tệp PDF khác không?',
        a: 'Có: ô «Thêm một tệp PDF», ở cuối các hình thu nhỏ, sẽ tải một tài liệu thứ hai; các trang của tài liệu đó được thêm vào cuối và có thể di chuyển, xoay hoặc xóa như những trang khác. Một tệp PDF được bảo vệ bằng mật khẩu sẽ bị từ chối.',
      },
    ],
  },

  pivoter: {
    fr: [
      {
        q: 'Comment faire pivoter un PDF scanné à l’envers ou de travers ?',
        a: 'Choisissez un angle de 90°, 180° ou 270° : la rotation s’applique instantanément dans le navigateur et le fichier produit est prêt à télécharger.',
      },
      {
        q: 'Peut-on pivoter seulement certaines pages et pas tout le document ?',
        a: 'Oui : cliquez sur les vignettes des pages voulues, ou saisissez une plage dans « Pages à pivoter ». Le filtre « Pages concernées » restreint encore la rotation aux pages en portrait, en paysage, paires ou impaires, utile quand un scan mélange des orientations.',
      },
      {
        q: 'La rotation d’un PDF est-elle gratuite et sans envoi vers un serveur ?',
        a: 'Oui, l’opération est locale et gratuite, sans envoi du fichier vers un serveur.',
      },
          {
        q: 'La rotation modifie-t-elle le contenu de la page ?',
        a: 'Non, seulement son orientation. VellumPDF lit l’angle déjà enregistré dans le PDF et y ajoute celui que vous choisissez ; le contenu n’est pas redessiné. Le texte reste du texte, les images gardent leur définition.',
      },
      {
        q: 'Comment choisit-on les pages à pivoter ?',
        a: 'En cliquant sur les vignettes, ou dans le champ « Pages à pivoter » : les deux restent synchronisés. Le filtre « Pages concernées » (« Toutes », « Portrait seulement », « Paysage seulement », « Paires », « Impaires ») se combine avec cette sélection, et une ligne indique combien de pages seront pivotées avant d’appliquer.',
      },
      {
        q: 'Les rotations s’additionnent-elles si j’applique l’outil deux fois ?',
        a: 'Oui, modulo 360 degrés. Deux quarts de tour successifs équivalent à un demi-tour, et quatre ramènent la page à son orientation de départ. C’est utile quand on corrige un scan page par page.',
      },
    ],
    de: [
      {
        q: 'Wie dreht man ein PDF, das falsch herum oder schief gescannt wurde?',
        a: 'Wählen Sie einen Winkel von 90°, 180° oder 270°: Die Drehung wird sofort im Browser angewendet, und die fertige Datei steht zum Download bereit.',
      },
      {
        q: 'Kann man nur bestimmte Seiten drehen und nicht das ganze Dokument?',
        a: 'Ja: Klicken Sie auf die Miniaturen der gewünschten Seiten oder geben Sie unter «Zu drehende Seiten» einen Bereich ein. Der Filter «Betroffene Seiten» beschränkt die Drehung zusätzlich auf Hochformat-, Querformat-, gerade oder ungerade Seiten, nützlich, wenn ein Scan verschiedene Ausrichtungen mischt.',
      },
      {
        q: 'Ist das Drehen eines PDF kostenlos und ohne Versand an einen Server?',
        a: 'Ja, der Vorgang ist lokal und kostenlos, ohne dass die Datei an einen Server gesendet wird.',
      },
          {
        q: 'Verändert die Drehung den Seiteninhalt?',
        a: 'Nein, nur seine Ausrichtung. VellumPDF liest den bereits im PDF gespeicherten Winkel und addiert den von Ihnen gewählten dazu; der Inhalt wird nicht neu gezeichnet. Text bleibt Text, Bilder behalten ihre Auflösung.',
      },
      {
        q: 'Wie wählt man die zu drehenden Seiten?',
        a: 'Durch Klicken auf die Miniaturen oder im Feld «Zu drehende Seiten»: Beide bleiben synchron. Der Filter «Betroffene Seiten» («Alle», «Nur Hochformat», «Nur Querformat», «Gerade», «Ungerade») wird mit dieser Auswahl kombiniert, und eine Zeile zeigt vor dem Anwenden, wie viele Seiten gedreht werden.',
      },
      {
        q: 'Addieren sich die Drehungen, wenn ich das Werkzeug zweimal anwende?',
        a: 'Ja, modulo 360 Grad. Zwei Vierteldrehungen ergeben eine halbe, vier bringen die Seite in die Ausgangslage zurück. Das hilft, wenn man einen Scan Seite für Seite korrigiert.',
      },
    ],
    it: [
      {
        q: 'Come si ruota un PDF scansionato al contrario o storto?',
        a: 'Scelga un angolo di 90°, 180° o 270°: la rotazione si applica immediatamente nel browser e il file prodotto è pronto per il download.',
      },
      {
        q: 'È possibile ruotare solo alcune pagine e non l’intero documento?',
        a: 'Sì: clicchi sulle miniature delle pagine desiderate, o inserisca un intervallo in «Pagine da ruotare». Il filtro «Pagine interessate» limita ancora la rotazione alle pagine verticali, orizzontali, pari o dispari, utile quando una scansione mescola orientamenti diversi.',
      },
      {
        q: 'Ruotare un PDF è gratuito e senza invio a un server?',
        a: 'Sì, l’operazione è locale e gratuita, senza invio del file a un server.',
      },
          {
        q: 'La rotazione modifica il contenuto della pagina?',
        a: 'No, soltanto il suo orientamento. VellumPDF legge l’angolo già registrato nel PDF e vi aggiunge quello che sceglie; il contenuto non viene ridisegnato. Il testo resta testo, le immagini mantengono la loro definizione.',
      },
      {
        q: 'Come si scelgono le pagine da ruotare?',
        a: 'Cliccando sulle miniature, o nel campo «Pagine da ruotare»: i due restano sincronizzati. Il filtro «Pagine interessate» («Tutte», «Solo verticali», «Solo orizzontali», «Pari», «Dispari») si combina con questa selezione, e una riga indica quante pagine saranno ruotate prima di applicare.',
      },
      {
        q: 'Le rotazioni si sommano se applico lo strumento due volte?',
        a: 'Sì, modulo 360 gradi. Due quarti di giro equivalgono a un mezzo giro, e quattro riportano la pagina all’orientamento di partenza. È utile quando si corregge una scansione pagina per pagina.',
      },
    ],
    en: [
      {
        q: 'How do I rotate a PDF that was scanned upside down or at an angle?',
        a: 'Choose an angle of 90, 180 or 270 degrees: the rotation applies instantly in the browser and the resulting file is ready to download.',
      },
      {
        q: 'Can I rotate only some pages instead of the whole document?',
        a: 'Yes: click the thumbnails of the pages you want, or type a range in “Pages to rotate”. The “Pages affected” filter further limits the rotation to portrait, landscape, even or odd pages, which helps when a scan mixes orientations.',
      },
      {
        q: 'Is rotating a PDF free and does it avoid sending the file to a server?',
        a: 'Yes, the operation is local and free, with nothing sent to a server.',
      },
          {
        q: 'Does rotation change the page content?',
        a: 'No, only its orientation. VellumPDF reads the angle already stored in the PDF and adds the one you choose; the content is not redrawn. Text stays text, and images keep their resolution.',
      },
      {
        q: 'How do you choose which pages to rotate?',
        a: 'By clicking the thumbnails, or in the “Pages to rotate” field: the two stay in sync. The “Pages affected” filter (“All”, “Portrait only”, “Landscape only”, “Even”, “Odd”) combines with that selection, and a line shows how many pages will be rotated before you apply.',
      },
      {
        q: 'Do rotations add up if I apply the tool twice?',
        a: 'Yes, modulo 360 degrees. Two quarter turns make a half turn, and four bring the page back to where it started. That helps when correcting a scan page by page.',
      },
    ],
    es: [
      {
        q: '¿Cómo rotar un PDF escaneado al revés o torcido?',
        a: 'Elija un ángulo de 90°, 180° o 270°: la rotación se aplica al instante en el navegador y el archivo generado queda listo para descargar.',
      },
      {
        q: '¿Se pueden rotar solo algunas páginas y no todo el documento?',
        a: 'Sí: haga clic en las miniaturas de las páginas deseadas o escriba un intervalo en «Páginas por rotar». El filtro «Páginas afectadas» limita además la rotación a las páginas verticales, horizontales, pares o impares, útil cuando un escaneo mezcla orientaciones.',
      },
      {
        q: '¿Rotar un PDF es gratuito y sin envío a un servidor?',
        a: 'Sí, la operación es local y gratuita, sin enviar el archivo a un servidor.',
      },
      {
        q: '¿La rotación modifica el contenido de la página?',
        a: 'No, solo su orientación. VellumPDF lee el ángulo ya registrado en el PDF y le añade el que usted elige; el contenido no se vuelve a dibujar. El texto sigue siendo texto, y las imágenes conservan su resolución.',
      },
      {
        q: '¿Cómo se eligen las páginas que se van a rotar?',
        a: 'Haciendo clic en las miniaturas o en el campo «Páginas por rotar»: ambos quedan sincronizados. El filtro «Páginas afectadas» («Todas», «Solo vertical», «Solo horizontal», «Pares», «Impares») se combina con esta selección, y una línea indica cuántas páginas se girarán antes de aplicar.',
      },
      {
        q: '¿Las rotaciones se suman si aplico la herramienta dos veces?',
        a: 'Sí, módulo 360 grados. Dos giros de un cuarto de vuelta equivalen a media vuelta, y cuatro devuelven la página a su orientación inicial. Es útil cuando se corrige un escaneo página por página.',
      },
    ],
    pt: [
      {
        q: 'Como girar um PDF digitalizado de cabeça para baixo ou torto?',
        a: 'Escolha um ângulo de 90°, 180° ou 270°: a rotação é aplicada na hora no navegador e o arquivo gerado fica pronto para baixar.',
      },
      {
        q: 'Dá para girar só algumas páginas e não o documento inteiro?',
        a: 'Sim: clique nas miniaturas das páginas desejadas ou digite um intervalo em «Páginas a girar». O filtro «Páginas afetadas» limita ainda a rotação às páginas em retrato, em paisagem, pares ou ímpares, útil quando uma digitalização mistura orientações.',
      },
      {
        q: 'Girar um PDF é gratuito e sem envio a um servidor?',
        a: 'Sim, a operação é local e gratuita, sem enviar o arquivo a um servidor.',
      },
      {
        q: 'A rotação altera o conteúdo da página?',
        a: 'Não, só a orientação dela. O VellumPDF lê o ângulo já registrado no PDF e acrescenta o que você escolher; o conteúdo não é redesenhado. O texto continua sendo texto, e as imagens mantêm a resolução.',
      },
      {
        q: 'Como escolher as páginas a girar?',
        a: 'Clicando nas miniaturas ou no campo «Páginas a girar»: os dois ficam sincronizados. O filtro «Páginas afetadas» («Todas», «Somente retrato», «Somente paisagem», «Pares», «Ímpares») se combina com essa seleção, e uma linha indica quantas páginas serão giradas antes de aplicar.',
      },
      {
        q: 'As rotações se somam se eu aplicar a ferramenta duas vezes?',
        a: 'Sim, módulo 360 graus. Dois quartos de volta equivalem a meia volta, e quatro devolvem a página à orientação inicial. É útil quando se corrige uma digitalização página por página.',
      },
    ],
    hi: [
      {
        q: 'उलटी या टेढ़ी स्कैन हुई PDF को कैसे घुमाएँ?',
        a: '90°, 180° या 270° का कोण चुनें: घुमाव ब्राउज़र में तुरंत लागू होता है और बनने वाली फ़ाइल डाउनलोड के लिए तैयार रहती है।',
      },
      {
        q: 'क्या सिर्फ़ कुछ पृष्ठ घुमाए जा सकते हैं, पूरा दस्तावेज़ नहीं?',
        a: 'हाँ: मनचाहे पृष्ठों के थंबनेल पर क्लिक करें, या “घुमाने वाले पृष्ठ” में कोई सीमा लिखें। “संबंधित पृष्ठ” फ़िल्टर घुमाव को पोर्ट्रेट, लैंडस्केप, सम या विषम पृष्ठों तक और सीमित करता है, जो तब काम आता है जब किसी स्कैन में अलग-अलग ओरिएंटेशन मिले हों।',
      },
      {
        q: 'क्या PDF का घुमाव मुफ़्त है और किसी सर्वर को भेजे बिना होता है?',
        a: 'हाँ, यह क्रिया स्थानीय और मुफ़्त है, फ़ाइल किसी सर्वर को भेजे बिना।',
      },
      {
        q: 'क्या घुमाव से पृष्ठ की सामग्री बदलती है?',
        a: 'नहीं, सिर्फ़ उसका ओरिएंटेशन। VellumPDF PDF में पहले से दर्ज कोण पढ़ता है और उसमें आपका चुना कोण जोड़ देता है; सामग्री दोबारा नहीं बनाई जाती। टेक्स्ट टेक्स्ट ही रहता है, इमेज अपना रिज़ॉल्यूशन रखती हैं।',
      },
      {
        q: 'घुमाने वाले पृष्ठ कैसे चुने जाते हैं?',
        a: 'थंबनेल पर क्लिक करके, या “घुमाने वाले पृष्ठ” फ़ील्ड में: दोनों आपस में तालमेल में रहते हैं। “संबंधित पृष्ठ” फ़िल्टर (“सभी”, “सिर्फ़ पोर्ट्रेट”, “सिर्फ़ लैंडस्केप”, “सम”, “विषम”) इस चयन के साथ मिल जाता है, और लागू करने से पहले एक पंक्ति बताती है कि कितने पृष्ठ घुमाए जाएँगे।',
      },
      {
        q: 'अगर मैं टूल को दो बार लगाऊँ तो क्या घुमाव जुड़ जाते हैं?',
        a: 'हाँ, 360 डिग्री के मॉड्यूलो में। लगातार दो चौथाई घुमाव एक आधे घुमाव के बराबर हैं, और चार पृष्ठ को उसके शुरुआती ओरिएंटेशन पर ले आते हैं। यह तब काम आता है जब स्कैन को पृष्ठ-दर-पृष्ठ सुधारा जा रहा हो।',
      },
    ],
    ar: [
      {
        q: 'كيف أدوّر ملف PDF ممسوحًا ضوئيًا مقلوبًا أو مائلًا؟',
        a: 'اختر زاوية 90° أو 180° أو 270°: يُطبَّق التدوير فورًا في المتصفح، ويكون الملف الناتج جاهزًا للتنزيل.',
      },
      {
        q: 'هل يمكن تدوير بعض الصفحات فقط، لا المستند كله؟',
        a: 'نعم: انقر على الصور المصغّرة للصفحات المطلوبة، أو أدخل نطاقًا في «الصفحات المراد تدويرها». ويحصر المرشّح «الصفحات المعنية» التدوير أكثر في الصفحات العمودية أو الأفقية أو الزوجية أو الفردية، وهو مفيد حين يخلط المسح الضوئي بين اتجاهات.',
      },
      {
        q: 'هل تدوير ملف PDF مجاني ودون إرسال إلى خادم؟',
        a: 'نعم، العملية محلية ومجانية، دون إرسال الملف إلى خادم.',
      },
      {
        q: 'هل يعدّل التدوير محتوى الصفحة؟',
        a: 'لا، بل اتجاهها فقط. يقرأ VellumPDF الزاوية المسجَّلة أصلًا في ملف PDF ويضيف إليها التي تختارها؛ ولا يُعاد رسم المحتوى. يبقى النص نصًا، وتحتفظ الصور بدقتها.',
      },
      {
        q: 'كيف تُختار الصفحات المراد تدويرها؟',
        a: 'بالنقر على الصور المصغّرة، أو في الحقل «الصفحات المراد تدويرها»: ويبقى الاثنان متزامنين. ويُدمج المرشّح «الصفحات المعنية» («الكل» أو «العمودية فقط» أو «الأفقية فقط» أو «الزوجية» أو «الفردية») مع هذا التحديد، ويبيّن سطر عدد الصفحات التي ستُدوَّر قبل التطبيق.',
      },
      {
        q: 'هل تتراكم عمليات التدوير إذا طبّقت الأداة مرتين؟',
        a: 'نعم، بمقياس 360 درجة. فربعا دورة متتاليان يعادلان نصف دورة، وأربعة تعيد الصفحة إلى اتجاهها الأول. وهذا مفيد عند تصحيح مسح ضوئي صفحة بصفحة.',
      },
    ],
    th: [
      {
        q: 'หมุน PDF ที่สแกนกลับหัวหรือเอียงได้อย่างไร',
        a: 'เลือกมุม 90°, 180° หรือ 270° การหมุนมีผลทันทีในเบราว์เซอร์ และไฟล์ที่สร้างพร้อมดาวน์โหลด',
      },
      {
        q: 'หมุนเฉพาะบางหน้า ไม่ใช่ทั้งเอกสารได้หรือไม่',
        a: 'ได้ คลิกภาพขนาดย่อของหน้าที่ต้องการ หรือป้อนช่วงใน “หน้าที่ต้องการหมุน” ตัวกรอง “หน้าที่เกี่ยวข้อง” จำกัดการหมุนให้เฉพาะหน้าแนวตั้ง แนวนอน หน้าคู่ หรือหน้าคี่ ซึ่งมีประโยชน์เมื่อภาพสแกนมีทิศทางปะปนกัน',
      },
      {
        q: 'การหมุน PDF ฟรีและไม่ส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ใช่ การดำเนินการทำในเครื่องและฟรี โดยไม่ส่งไฟล์ไปยังเซิร์ฟเวอร์',
      },
      {
        q: 'การหมุนแก้ไขเนื้อหาของหน้าหรือไม่',
        a: 'ไม่ เปลี่ยนเฉพาะทิศทาง VellumPDF อ่านมุมที่บันทึกไว้ใน PDF แล้วแล้วบวกมุมที่คุณเลือก เนื้อหาไม่ถูกวาดใหม่ ข้อความยังเป็นข้อความ รูปภาพคงความละเอียด',
      },
      {
        q: 'เลือกหน้าที่ต้องการหมุนอย่างไร',
        a: 'ด้วยการคลิกภาพขนาดย่อ หรือในช่อง “หน้าที่ต้องการหมุน” ทั้งสองซิงก์กัน ตัวกรอง “หน้าที่เกี่ยวข้อง” (“ทั้งหมด” “เฉพาะแนวตั้ง” “เฉพาะแนวนอน” “หน้าคู่” “หน้าคี่”) ใช้ร่วมกับการเลือกนี้ และมีบรรทัดแจ้งว่าจะหมุนกี่หน้าก่อนใช้',
      },
      {
        q: 'การหมุนบวกกันหรือไม่หากฉันใช้เครื่องมือสองครั้ง',
        a: 'ใช่ โมดูโล 360 องศา การหมุนหนึ่งในสี่รอบสองครั้งเท่ากับครึ่งรอบ และสี่ครั้งพาหน้ากลับสู่ทิศเดิม มีประโยชน์เมื่อแก้ภาพสแกนทีละหน้า',
      },
    ],
    ja: [
      {
        q: '上下逆さまや、傾いてスキャンされたPDFを回転するには？',
        a: '90°、180°、270°のいずれかの角度を選びます。回転は、ブラウザーの中で、その場で適用され、作成されたファイルは、すぐダウンロードできます。',
      },
      {
        q: 'ドキュメント全体ではなく、一部のページだけを回転できますか？',
        a: 'はい。希望するページのサムネイルをクリックするか、「回転するページ」に範囲を入力します。「対象のページ」のフィルターで、回転を、縦向き、横向き、偶数、奇数のページに限ることもできます。スキャンで、向きが混在しているときに便利です。',
      },
      {
        q: 'PDFの回転は、無料で、サーバーへの送信なしで行えますか？',
        a: 'はい。操作はローカルで、無料で、ファイルをサーバーに送ることはありません。',
      },
      {
        q: '回転で、ページの内容は変わりますか？',
        a: 'いいえ。変わるのは、向きだけです。VellumPDFは、PDFにすでに記録されている角度を読み取り、選んだ角度を足します。内容を描き直すことはありません。テキストはテキストのままで、画像は解像度を保ちます。',
      },
      {
        q: '回転するページは、どう選びますか？',
        a: 'サムネイルをクリックするか、「回転するページ」の欄に入力します。この2つは同期します。「対象のページ」のフィルター（「すべて」「縦向きのみ」「横向きのみ」「偶数」「奇数」）は、この選択と組み合わさり、適用する前に、回転されるページ数が、1行で示されます。',
      },
      {
        q: 'ツールを2回適用すると、回転は足し合わされますか？',
        a: 'はい。360度を法として足されます。90度を2回で180度、4回でページは元の向きに戻ります。スキャンを1ページずつ直すときに、役立ちます。',
      },
    ],
    uk: [
      {
        q: 'Як повернути відсканований PDF, що догори дриґом чи криво?',
        a: 'Оберіть кут 90°, 180° або 270°: поворот застосовується миттєво в браузері, а створений файл готовий до завантаження.',
      },
      {
        q: 'Чи можна повернути лише деякі сторінки, а не весь документ?',
        a: 'Так: натискайте на мініатюри потрібних сторінок або введіть діапазон у «Сторінки для повороту». Фільтр «Охоплені сторінки» додатково обмежує поворот книжковими, альбомними, парними чи непарними сторінками, що корисно, коли скан змішує орієнтації.',
      },
      {
        q: 'Чи поворот PDF безкоштовний і без надсилання на сервер?',
        a: 'Так, операція локальна й безкоштовна, без надсилання файлу на сервер.',
      },
      {
        q: 'Чи змінює поворот вміст сторінки?',
        a: 'Ні, лише її орієнтацію. VellumPDF читає кут, уже записаний у PDF, і додає до нього той, який Ви обираєте; вміст не перемальовується. Текст залишається текстом, зображення зберігають свою роздільну здатність.',
      },
      {
        q: 'Як вибирають сторінки для повороту?',
        a: 'Натисканням на мініатюри або в полі «Сторінки для повороту»: обидва залишаються синхронізованими. Фільтр «Охоплені сторінки» («Усі», «Лише книжкові», «Лише альбомні», «Парні», «Непарні») поєднується з цим вибором, а рядок вказує, скільки сторінок буде повернуто, перед застосуванням.',
      },
      {
        q: 'Чи повороти додаються, якщо я застосую інструмент двічі?',
        a: 'Так, за модулем 360 градусів. Два послідовні повороти на чверть оберту дорівнюють половині оберту, а чотири повертають сторінку до початкової орієнтації. Це корисно, коли виправляють скан сторінка за сторінкою.',
      },
    ],
    ko: [
      {
        q: '거꾸로 스캔되었거나 비뚤어진 PDF를 회전하려면 어떻게 하나요?',
        a: '90°, 180°, 270° 중 각도를 선택하세요. 회전은 브라우저에서 바로 적용되며 만들어진 파일을 곧바로 내려받을 수 있습니다.',
      },
      {
        q: '문서 전체가 아니라 일부 페이지만 회전할 수 있나요?',
        a: '네. 원하는 페이지의 축소판을 클릭하거나 「회전할 페이지」에 범위를 입력하세요. 「대상 페이지」 필터는 회전을 세로 페이지, 가로 페이지, 짝수 페이지, 홀수 페이지로 추가로 제한하므로, 스캔본에 방향이 섞여 있을 때 유용합니다.',
      },
      {
        q: 'PDF 회전은 무료이며 서버로 전송하지 않나요?',
        a: '네, 작업은 로컬에서 이루어지며 무료이고 파일을 서버로 보내지 않습니다.',
      },
      {
        q: '회전하면 페이지의 내용이 바뀌나요?',
        a: '아니요, 방향만 바뀝니다. VellumPDF는 PDF에 이미 기록된 각도를 읽고 사용자가 선택한 각도를 더하며, 내용은 다시 그려지지 않습니다. 텍스트는 그대로 텍스트이고 이미지는 해상도를 유지합니다.',
      },
      {
        q: '회전할 페이지는 어떻게 선택하나요?',
        a: '축소판을 클릭하거나 「회전할 페이지」 입력란을 사용하세요. 두 가지는 서로 동기화됩니다. 「대상 페이지」 필터(「모두」, 「세로 페이지만」, 「가로 페이지만」, 「짝수」, 「홀수」)는 이 선택과 함께 적용되며, 적용하기 전에 몇 페이지가 회전되는지 한 줄로 알려 줍니다.',
      },
      {
        q: '도구를 두 번 적용하면 회전이 누적되나요?',
        a: '네, 360도로 나눈 나머지로 누적됩니다. 90도 두 번은 180도와 같고, 네 번이면 페이지가 처음 방향으로 돌아옵니다. 스캔본을 페이지별로 바로잡을 때 유용합니다.',
      },
    ],
    ru: [
      {
        q: 'Как повернуть отсканированный PDF, перевёрнутый или повёрнутый криво?',
        a: 'Выберите угол 90°, 180° или 270°: поворот применяется мгновенно в браузере, а созданный файл готов к скачиванию.',
      },
      {
        q: 'Можно ли повернуть только некоторые страницы, а не весь документ?',
        a: 'Да: нажмите на миниатюры нужных страниц или введите диапазон в «Страницы для поворота». Фильтр «Какие страницы» дополнительно ограничивает поворот книжными, альбомными, чётными или нечётными страницами, что полезно, когда в скане смешаны ориентации.',
      },
      {
        q: 'Поворот PDF бесплатный и без отправки на сервер?',
        a: 'Да, операция выполняется локально и бесплатно, без отправки файла на сервер.',
      },
      {
        q: 'Изменяет ли поворот содержимое страницы?',
        a: 'Нет, только её ориентацию. VellumPDF читает угол, уже записанный в PDF, и добавляет к нему выбранный вами; содержимое не перерисовывается. Текст остаётся текстом, изображения сохраняют своё разрешение.',
      },
      {
        q: 'Как выбрать страницы для поворота?',
        a: 'Нажимая на миниатюры или в поле «Страницы для поворота»: они остаются синхронизированными. Фильтр «Какие страницы» («Все», «Только книжные», «Только альбомные», «Чётные», «Нечётные») сочетается с этим выбором, а строка показывает, сколько страниц будет повёрнуто, до применения.',
      },
      {
        q: 'Складываются ли повороты, если я применю инструмент дважды?',
        a: 'Да, по модулю 360 градусов. Два последовательных поворота на четверть оборота равны половине оборота, а четыре возвращают страницу в исходную ориентацию. Это удобно, когда исправляешь скан постранично.',
      },
    ],
    zh: [
      {
        q: '如何旋转上下颠倒或歪斜的扫描 PDF？',
        a: '选择 90°、180° 或 270° 的角度：旋转会在浏览器中立即生效，生成的文件可以直接下载。',
      },
      {
        q: '可以只旋转某些页面，而不是整个文档吗？',
        a: '可以：点击想要的页面缩略图，或者在“要旋转的页面”中输入一个范围。“涉及的页面”筛选器还可以把旋转限定在纵向、横向、偶数或奇数页面上，当一份扫描件混杂着多种方向时，这很有用。',
      },
      {
        q: '旋转 PDF 是免费的，并且不发送到服务器吗？',
        a: '是的，这项操作在本地进行，免费，不会把文件发送到服务器。',
      },
      {
        q: '旋转会改变页面的内容吗？',
        a: '不会，只改变它的方向。VellumPDF 会读取 PDF 中已经记录的角度，并在其上叠加您选择的角度；内容不会被重新绘制。文字依然是文字，图片保持其分辨率。',
      },
      {
        q: '如何选择要旋转的页面？',
        a: '点击缩略图，或者在“要旋转的页面”输入框中输入：两者始终保持同步。“涉及的页面”筛选器（“全部”“仅纵向页面”“仅横向页面”“偶数页”“奇数页”）可以与这一选择组合使用，在应用之前，还有一行文字说明将旋转多少页。',
      },
      {
        q: '如果我把这个工具应用两次，旋转会叠加吗？',
        a: '会的，按 360 度取模。连续两个四分之一圈，等于半圈，连续四个则让页面回到起始的方向。当您逐页更正扫描件时，这很有用。',
      },
    ],
    pl: [
      {
        q: 'Jak obrócić zeskanowany plik PDF do góry nogami albo przekrzywiony?',
        a: 'Wybierz kąt 90°, 180° lub 270°: obrót jest stosowany od razu w przeglądarce, a wygenerowany plik jest gotowy do pobrania.',
      },
      {
        q: 'Czy można obrócić tylko niektóre strony, a nie cały dokument?',
        a: 'Tak: kliknij miniatury wybranych stron albo wpisz zakres w polu „Strony do obrócenia”. Filtr „Strony objęte zmianą” dodatkowo ogranicza obrót do stron pionowych, poziomych, parzystych lub nieparzystych, przydatne, gdy skan miesza orientacje.',
      },
      {
        q: 'Czy obracanie pliku PDF jest darmowe i bez wysyłania na serwer?',
        a: 'Tak, operacja jest lokalna i darmowa, bez wysyłania pliku na serwer.',
      },
      {
        q: 'Czy obrót zmienia treść strony?',
        a: 'Nie, tylko jej orientację. VellumPDF odczytuje kąt już zapisany w pliku PDF i dodaje wybrany przez Ciebie; treść nie jest przerysowywana. Tekst pozostaje tekstem, a obrazy zachowują rozdzielczość.',
      },
      {
        q: 'Jak wybrać strony do obrócenia?',
        a: 'Klikając miniatury albo pole „Strony do obrócenia”: oba są zsynchronizowane. Filtr „Strony objęte zmianą” („Wszystkie”, „Tylko pionowe”, „Tylko poziome”, „Parzyste”, „Nieparzyste”) łączy się z tym wyborem, a linijka wskazuje, ile stron zostanie obróconych przed zastosowaniem.',
      },
      {
        q: 'Czy obroty się sumują, jeśli zastosuję narzędzie dwa razy?',
        a: 'Tak, modulo 360 stopni. Dwie ćwiartki obrotu odpowiadają pół obrotowi, a cztery przywracają stronę do początkowej orientacji. Jest to przydatne, gdy poprawia się skan strona po stronie.',
      },
    ],
    tr: [
      {
        q: 'Baş aşağı veya eğri taranmış bir PDF nasıl döndürülür?',
        a: '90°, 180° veya 270° açısını seçin: döndürme anında tarayıcıda uygulanır ve üretilen dosya indirmeye hazır olur.',
      },
      {
        q: 'Yalnızca bazı sayfalar döndürülebilir mi, tüm belge değil?',
        a: 'Evet: istenen sayfaların küçük resimlerine tıklayın veya «Döndürülecek sayfalar»a bir aralık yazın. «Etkilenen sayfalar» filtresi, döndürmeyi dikey, yatay, çift veya tek sayfalarla daha da sınırlar, bir taramanın yönleri karıştırdığı durumlarda kullanışlı.',
      },
      {
        q: 'Bir PDF’i döndürmek ücretsiz mi ve bir sunucuya gönderilmeden mi yapılıyor?',
        a: 'Evet, işlem yereldir ve ücretsizdir, dosyayı bir sunucuya göndermeden.',
      },
      {
        q: 'Döndürme sayfanın içeriğini değiştiriyor mu?',
        a: 'Hayır, yalnızca yönünü. VellumPDF, PDF’te zaten kayıtlı açıyı okur ve seçtiğinizi ekler; içerik yeniden çizilmez. Metin metin olarak kalır, ve görseller çözünürlüklerini korur.',
      },
      {
        q: 'Döndürülecek sayfalar nasıl seçilir?',
        a: 'Küçük resimlere tıklayarak veya «Döndürülecek sayfalar» alanına yazarak: ikisi senkronize kalır. «Etkilenen sayfalar» filtresi («Tümü», «Yalnızca dikey», «Yalnızca yatay», «Çift», «Tek») bu seçimle birleşir, ve bir satır uygulamadan önce kaç sayfanın döndürüleceğini gösterir.',
      },
      {
        q: 'Aracı iki kez uygularsam döndürmeler toplanır mı?',
        a: 'Evet, 360 dereceye göre modüler. İki çeyrek tur bir yarım tura eşittir, ve dört tanesi sayfayı ilk yönüne geri getirir. Bir taramayı sayfa sayfa düzeltirken kullanışlıdır.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara memutar PDF hasil pindai yang terbalik atau miring?',
        a: 'Pilih sudut 90°, 180°, atau 270°: rotasi diterapkan secara instan di peramban dan berkas yang dihasilkan siap diunduh.',
      },
      {
        q: 'Bisakah hanya halaman tertentu diputar, bukan seluruh dokumen?',
        a: 'Bisa: klik miniatur halaman yang diinginkan, atau masukkan rentang pada «Halaman yang diputar». Filter «Halaman terkait» lebih lanjut membatasi rotasi hanya pada halaman potret, lanskap, genap, atau ganjil, berguna saat pindaian mencampur beberapa orientasi.',
      },
      {
        q: 'Apakah rotasi PDF gratis dan tanpa pengiriman ke server?',
        a: 'Ya, operasi ini bersifat lokal dan gratis, tanpa mengirim berkas ke server.',
      },
      {
        q: 'Apakah rotasi mengubah isi halaman?',
        a: 'Tidak, hanya orientasinya. VellumPDF membaca sudut yang sudah tersimpan dalam PDF dan menambahkan sudut yang Anda pilih; isinya tidak digambar ulang. Teks tetap teks, gambar mempertahankan resolusinya.',
      },
      {
        q: 'Bagaimana cara memilih halaman yang akan diputar?',
        a: 'Dengan mengklik miniatur, atau melalui kolom «Halaman yang diputar»: keduanya tetap tersinkronisasi. Filter «Halaman terkait» («Semua», «Hanya potret», «Hanya lanskap», «Genap», «Ganjil») digabungkan dengan pilihan ini, dan satu baris menunjukkan berapa halaman yang akan diputar sebelum diterapkan.',
      },
      {
        q: 'Apakah rotasi bertambah jika alat ini diterapkan dua kali?',
        a: 'Ya, modulo 360 derajat. Dua kali seperempat putaran berturut-turut setara dengan setengah putaran, dan empat kali mengembalikan halaman ke orientasi awalnya. Berguna saat memperbaiki pindaian halaman demi halaman.',
      },
    ],
    nl: [
      {
        q: 'Hoe draai ik een gescande pdf die ondersteboven of scheef staat?',
        a: 'Kies een hoek van 90°, 180° of 270°: de rotatie wordt direct toegepast in de browser en het gegenereerde bestand staat klaar om te downloaden.',
      },
      {
        q: 'Kan ik alleen enkele pagina’s draaien en niet het hele document?',
        a: 'Ja: klik op de miniaturen van de gewenste pagina’s of typ een bereik in „Te draaien pagina’s”. Het filter „Betrokken pagina’s” beperkt de rotatie verder tot staande, liggende, even of oneven pagina’s, handig wanneer een scan verschillende oriëntaties door elkaar bevat.',
      },
      {
        q: 'Is het draaien van een pdf gratis en zonder verzending naar een server?',
        a: 'Ja, de bewerking gebeurt lokaal en is gratis, zonder het bestand naar een server te sturen.',
      },
      {
        q: 'Verandert de rotatie de inhoud van de pagina?',
        a: 'Nee, alleen de oriëntatie ervan. VellumPDF leest de hoek die al in de pdf is vastgelegd en telt daar de door u gekozen hoek bij op; de inhoud wordt niet opnieuw getekend. De tekst blijft tekst, en de afbeeldingen behouden hun resolutie.',
      },
      {
        q: 'Hoe kies ik welke pagina’s ik wil draaien?',
        a: 'Door op de miniaturen te klikken of in het veld „Te draaien pagina’s” te typen: beide zijn met elkaar gesynchroniseerd. Het filter „Betrokken pagina’s” („Alle”, „Alleen staand”, „Alleen liggend”, „Even”, „Oneven”) combineert zich met deze selectie, en een regel geeft aan hoeveel pagina’s zullen worden gedraaid voordat u de bewerking toepast.',
      },
      {
        q: 'Tellen de rotaties bij elkaar op als ik de tool twee keer toepas?',
        a: 'Ja, modulo 360 graden. Twee kwartslagen komen overeen met een halve slag, en vier brengen de pagina terug naar de oorspronkelijke oriëntatie. Dat is handig wanneer u een scan pagina voor pagina corrigeert.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để xoay một tệp PDF đã scan bị ngược hoặc lệch?',
        a: 'Chọn góc xoay 90°, 180° hoặc 270°: việc xoay được áp dụng ngay lập tức trong trình duyệt và tệp kết quả sẵn sàng để tải xuống.',
      },
      {
        q: 'Có thể chỉ xoay một số trang thay vì toàn bộ tài liệu không?',
        a: 'Có: nhấp vào hình thu nhỏ của các trang mong muốn, hoặc nhập một khoảng trong «Trang cần xoay». Bộ lọc «Trang liên quan» còn giới hạn việc xoay chỉ áp dụng cho trang dọc, ngang, chẵn hoặc lẻ, hữu ích khi một bản scan có nhiều hướng lẫn lộn.',
      },
      {
        q: 'Việc xoay một tệp PDF có miễn phí và không gửi tệp lên máy chủ không?',
        a: 'Có, thao tác này được thực hiện tại chỗ và miễn phí, không có gì được gửi đến máy chủ.',
      },
      {
        q: 'Việc xoay có làm thay đổi nội dung của trang không?',
        a: 'Không, chỉ thay đổi hướng của trang thôi. VellumPDF đọc góc xoay đã có sẵn trong tệp PDF và cộng thêm góc bạn chọn; nội dung không bị vẽ lại. Văn bản vẫn là văn bản, hình ảnh vẫn giữ nguyên độ phân giải.',
      },
      {
        q: 'Làm sao để chọn các trang cần xoay?',
        a: 'Bằng cách nhấp vào hình thu nhỏ, hoặc trong ô «Trang cần xoay»: cả hai luôn đồng bộ với nhau. Bộ lọc «Trang liên quan» («Tất cả», «Chỉ trang dọc», «Chỉ trang ngang», «Chẵn», «Lẻ») kết hợp với lựa chọn này, và một dòng cho biết bao nhiêu trang sẽ được xoay trước khi bạn áp dụng.',
      },
      {
        q: 'Các lần xoay có cộng dồn nếu tôi áp dụng công cụ hai lần không?',
        a: 'Có, theo modulo 360 độ. Hai lần xoay một góc vuông bằng một nửa vòng, và bốn lần sẽ đưa trang về đúng hướng ban đầu. Điều này hữu ích khi bạn sửa lại một bản scan từng trang một.',
      },
    ],
  },

  redimensionner: {
    fr: [
      {
        q: 'Comment mettre toutes les pages d’un PDF au même format ?',
        a: 'Choisissez un format normalisé, de l’A0 à l’A6, Letter ou Legal, un format « Personnalisé » en millimètres, ou une échelle en pourcentage : VellumPDF met à l’échelle toutes les pages et centre le contenu pour qu’il reste lisible.',
      },
      {
        q: 'Le redimensionnement fonctionne-t-il sur un document aux pages hétérogènes ?',
        a: 'Oui, c’est justement son usage principal : uniformiser un document composé de pages de tailles différentes avant impression, en un seul format cohérent.',
      },
      {
        q: 'Le redimensionnement d’un PDF est-il gratuit, sans envoi de fichier ?',
        a: 'Oui, le calcul se fait dans votre navigateur, sans transfert vers un serveur et sans limite de taille.',
      },
          {
        q: 'Le contenu qui ne rentre pas est-il coupé ou déformé ?',
        a: 'Ni l’un ni l’autre. Le contenu est mis à l’échelle dans les mêmes proportions pour tenir entièrement dans la page cible, puis centré avec des marges égales. Rien n’est étiré, rien n’est rogné.',
      },
      {
        q: 'Peut-on imposer le portrait ou le paysage ?',
        a: 'Oui. Le réglage « Orientation » vaut « Comme l’original » par défaut : chaque page garde son sens. « Portrait » ou « Paysage » impose le même sens à toutes les pages ; le contenu n’est pas tourné, il est mis à l’échelle pour tenir dans la page, quitte à laisser des marges plus larges.',
      },
      {
        q: 'L’échelle libre accepte-t-elle une taille en millimètres ?',
        a: 'Non, l’échelle libre reste un pourcentage de la taille d’origine. Pour une dimension exacte, passez en « Format cible » et choisissez « Personnalisé » : les champs « Largeur (mm) » et « Hauteur (mm) » apparaissent. Tant que l’orientation reste « Comme l’original », ces dimensions sont appliquées telles quelles.',
      },
      {
        q: 'Comment convertir un PDF A3 en A4 ?',
        a: 'Déposez le PDF, choisissez le format A4 comme format cible et validez : chaque page A3 est mise à l’échelle dans les mêmes proportions pour tenir dans une page A4, puis centrée avec des marges égales. Le contenu n’est ni étiré ni rogné, mais il devient forcément plus petit puisque l’A4 est plus petit que l’A3.',
      },
    ],
    de: [
      {
        q: 'Wie bringt man alle Seiten eines PDF auf dasselbe Format?',
        a: 'Wählen Sie ein Normformat von A0 bis A6, Letter oder Legal, ein eigenes Format in Millimetern («Benutzerdefiniert») oder einen Massstab in Prozent: VellumPDF skaliert alle Seiten und zentriert den Inhalt, damit er lesbar bleibt.',
      },
      {
        q: 'Funktioniert die Formatänderung auch bei einem Dokument mit uneinheitlichen Seiten?',
        a: 'Ja, genau das ist der Hauptzweck: ein Dokument mit unterschiedlich grossen Seiten vor dem Druck auf ein einheitliches Format zu bringen.',
      },
      {
        q: 'Ist das Ändern des PDF-Formats kostenlos, ohne Dateiversand?',
        a: 'Ja, die Berechnung erfolgt in Ihrem Browser, ohne Übertragung an einen Server und ohne Grössenbeschränkung.',
      },
          {
        q: 'Wird Inhalt, der nicht passt, beschnitten oder verzerrt?',
        a: 'Weder noch. Der Inhalt wird im gleichen Seitenverhältnis skaliert, damit er vollständig auf die Zielseite passt, und dann mit gleichen Rändern zentriert. Nichts wird gestreckt, nichts abgeschnitten.',
      },
      {
        q: 'Kann man Hoch- oder Querformat erzwingen?',
        a: 'Ja. Die Einstellung «Ausrichtung» steht standardmässig auf «Wie das Original»: Jede Seite behält ihre Lage. «Hochformat» oder «Querformat» erzwingt dieselbe Lage für alle Seiten; der Inhalt wird dabei nicht gedreht, sondern so skaliert, dass er auf die Seite passt, notfalls mit breiteren Rändern.',
      },
      {
        q: 'Nimmt der freie Massstab eine Grösse in Millimetern an?',
        a: 'Nein, der freie Massstab bleibt ein Prozentsatz der ursprünglichen Grösse. Für ein genaues Mass wechseln Sie zu «Zielformat» und wählen «Benutzerdefiniert»: Die Felder «Breite (mm)» und «Höhe (mm)» erscheinen. Solange die Ausrichtung auf «Wie das Original» steht, werden diese Masse unverändert übernommen.',
      },
    ],
    it: [
      {
        q: 'Come si portano tutte le pagine di un PDF allo stesso formato?',
        a: 'Scelga un formato normalizzato, dall’A0 all’A6, Letter o Legal, un formato «Personalizzato» in millimetri, o una scala in percentuale: VellumPDF ridimensiona tutte le pagine e centra il contenuto perché resti leggibile.',
      },
      {
        q: 'Il ridimensionamento funziona su un documento con pagine eterogenee?',
        a: 'Sì, è proprio il suo uso principale: uniformare un documento composto da pagine di dimensioni diverse prima della stampa, in un unico formato coerente.',
      },
      {
        q: 'Ridimensionare un PDF è gratuito e senza invio del file?',
        a: 'Sì, il calcolo avviene nel Suo browser, senza trasferimento a un server e senza limiti di dimensione.',
      },
          {
        q: 'Il contenuto che non entra viene tagliato o deformato?',
        a: 'Né l’uno né l’altro. Il contenuto viene ridimensionato nelle stesse proporzioni per stare interamente nella pagina di destinazione, poi centrato con margini uguali. Nulla viene allungato, nulla ritagliato.',
      },
      {
        q: 'Si può imporre il verticale o l’orizzontale?',
        a: 'Sì. L’impostazione «Orientamento» è di norma su «Come l’originale»: ogni pagina mantiene il proprio verso. «Verticale» o «Orizzontale» impone lo stesso verso a tutte le pagine; il contenuto non viene ruotato, ma ridimensionato per stare nella pagina, anche a costo di margini più ampi.',
      },
      {
        q: 'La scala libera accetta una dimensione in millimetri?',
        a: 'No, la scala libera resta una percentuale della dimensione d’origine. Per una misura esatta, passi a «Formato di destinazione» e scelga «Personalizzato»: compaiono i campi «Larghezza (mm)» e «Altezza (mm)». Finché l’orientamento resta «Come l’originale», queste misure sono applicate così come sono.',
      },
    ],
    en: [
      {
        q: 'How do I bring every page of a PDF to the same format?',
        a: 'Pick a standard size from A0 to A6, Letter or Legal, a “Custom” size in millimetres, or a percentage scale: VellumPDF scales every page and centres the content so it stays readable.',
      },
      {
        q: 'Does resizing work on a document with mismatched page sizes?',
        a: 'Yes, that is its main use: bringing a document made of differently sized pages to one consistent format before printing.',
      },
      {
        q: 'Is resizing a PDF free, with no file upload?',
        a: 'Yes, the computation happens in your browser, with no transfer to a server and no size limit.',
      },
          {
        q: 'Is content that does not fit cropped or distorted?',
        a: 'Neither. The content is scaled in the same proportions so it fits entirely within the target page, then centred with equal margins. Nothing is stretched, nothing is trimmed.',
      },
      {
        q: 'Can I force portrait or landscape?',
        a: 'Yes. The “Orientation” setting is “Same as original” by default: each page keeps its own direction. “Portrait” or “Landscape” forces the same direction on every page; the content is not rotated but scaled to fit the page, even if that leaves wider margins.',
      },
      {
        q: 'Does free scaling accept a size in millimetres?',
        a: 'No, the free scale remains a percentage of the original size. For an exact size, switch to “Target format” and choose “Custom”: the “Width (mm)” and “Height (mm)” fields appear. As long as the orientation stays “Same as original”, these dimensions are applied as typed.',
      },
    ],
    es: [
      {
        q: '¿Cómo poner todas las páginas de un PDF en el mismo formato?',
        a: 'Elija un formato normalizado, del A0 al A6, Letter o Legal, un formato «Personalizado» en milímetros o una escala en porcentaje: VellumPDF escala todas las páginas y centra el contenido para que siga siendo legible.',
      },
      {
        q: '¿El redimensionamiento funciona en un documento con páginas heterogéneas?',
        a: 'Sí, ese es precisamente su uso principal: uniformar un documento compuesto de páginas de tamaños diferentes antes de imprimir, en un único formato coherente.',
      },
      {
        q: '¿Redimensionar un PDF es gratuito, sin enviar el archivo?',
        a: 'Sí, el cálculo se realiza en su navegador, sin transferencia a un servidor y sin límite de tamaño.',
      },
      {
        q: '¿El contenido que no cabe se recorta o se deforma?',
        a: 'Ni una cosa ni la otra. El contenido se escala en las mismas proporciones para caber por completo en la página de destino, y luego se centra con márgenes iguales. Nada se estira, nada se recorta.',
      },
      {
        q: '¿Se puede imponer el formato vertical u horizontal?',
        a: 'Sí. El ajuste «Orientación» está en «Como el original» por defecto: cada página conserva su sentido. «Vertical» u «Horizontal» impone el mismo sentido a todas las páginas; el contenido no se gira, se escala para caber en la página, aunque queden márgenes más anchos.',
      },
      {
        q: '¿La escala libre acepta un tamaño en milímetros?',
        a: 'No, la escala libre sigue siendo un porcentaje del tamaño original. Para una medida exacta, pase a «Formato de destino» y elija «Personalizado»: aparecen los campos «Ancho (mm)» y «Alto (mm)». Mientras la orientación siga en «Como el original», estas medidas se aplican tal cual.',
      },
      {
        q: '¿Cómo convertir un PDF A3 en A4?',
        a: 'Suelte el PDF, elija el formato A4 como formato de destino y confirme: cada página A3 se escala en las mismas proporciones para caber en una página A4, y luego se centra con márgenes iguales. El contenido no se estira ni se recorta, pero se hace forzosamente más pequeño, ya que el A4 es más pequeño que el A3.',
      },
    ],
    pt: [
      {
        q: 'Como deixar todas as páginas de um PDF no mesmo formato?',
        a: 'Escolha um formato padronizado, do A0 ao A6, Letter ou Legal, um formato «Personalizado» em milímetros ou uma escala em porcentagem: o VellumPDF redimensiona todas as páginas e centraliza o conteúdo para que continue legível.',
      },
      {
        q: 'O redimensionamento funciona em um documento com páginas heterogêneas?',
        a: 'Sim, esse é justamente o seu uso principal: padronizar um documento composto de páginas de tamanhos diferentes antes de imprimir, em um único formato coerente.',
      },
      {
        q: 'Redimensionar um PDF é gratuito, sem enviar o arquivo?',
        a: 'Sim, o cálculo é feito no seu navegador, sem transferência a um servidor e sem limite de tamanho.',
      },
      {
        q: 'O conteúdo que não cabe é cortado ou deformado?',
        a: 'Nem uma coisa nem outra. O conteúdo é escalado nas mesmas proporções para caber inteiro na página de destino, e depois centralizado com margens iguais. Nada é esticado, nada é cortado.',
      },
      {
        q: 'Dá para impor o formato retrato ou paisagem?',
        a: 'Sim. O ajuste «Orientação» fica em «Como o original» por padrão: cada página mantém o seu sentido. «Retrato» ou «Paisagem» impõe o mesmo sentido a todas as páginas; o conteúdo não é girado, e sim redimensionado para caber na página, mesmo que sobrem margens mais largas.',
      },
      {
        q: 'A escala livre aceita um tamanho em milímetros?',
        a: 'Não, a escala livre continua sendo uma porcentagem do tamanho original. Para uma medida exata, passe para «Formato de destino» e escolha «Personalizado»: aparecem os campos «Largura (mm)» e «Altura (mm)». Enquanto a orientação ficar em «Como o original», essas medidas são aplicadas tal como foram digitadas.',
      },
      {
        q: 'Como converter um PDF A3 em A4?',
        a: 'Solte o PDF, escolha o formato A4 como destino e confirme: cada página A3 é escalada nas mesmas proporções para caber em uma página A4, e depois centralizada com margens iguais. O conteúdo não é esticado nem cortado, mas fica necessariamente menor, já que o A4 é menor que o A3.',
      },
    ],
    hi: [
      {
        q: 'PDF के सारे पृष्ठों को एक ही आकार में कैसे लाएँ?',
        a: 'A0 से A6 तक, Letter या Legal में से कोई मानक आकार चुनें, या मिलीमीटर में “कस्टम” आकार, या प्रतिशत में स्केल: VellumPDF सभी पृष्ठों को उसी अनुपात में बदलता है और सामग्री को बीच में रखता है ताकि वह पढ़ने योग्य रहे।',
      },
      {
        q: 'क्या अलग-अलग आकार के पृष्ठों वाले दस्तावेज़ पर आकार बदलना काम करता है?',
        a: 'हाँ, यही इसका मुख्य उपयोग है: अलग-अलग आकार के पृष्ठों से बने दस्तावेज़ को प्रिंट से पहले एक ही एकरूप आकार में लाना।',
      },
      {
        q: 'क्या PDF का आकार बदलना मुफ़्त है और बिना फ़ाइल भेजे होता है?',
        a: 'हाँ, गणना आपके ब्राउज़र में होती है, किसी सर्वर को भेजे बिना और आकार की सीमा के बिना।',
      },
      {
        q: 'क्या जो सामग्री समाती नहीं वह कट जाती है या बिगड़ जाती है?',
        a: 'न एक, न दूसरा। सामग्री उसी अनुपात में छोटी या बड़ी की जाती है ताकि वह लक्ष्य पृष्ठ में पूरी समा जाए, फिर बराबर हाशियों के साथ बीच में रखी जाती है। कुछ खिंचता नहीं, कुछ कटता नहीं।',
      },
      {
        q: 'क्या पोर्ट्रेट या लैंडस्केप थोपा जा सकता है?',
        a: 'हाँ। “ओरिएंटेशन” सेटिंग डिफ़ॉल्ट रूप से “मूल जैसा” होती है: हर पृष्ठ अपनी दिशा रखता है। “पोर्ट्रेट” या “लैंडस्केप” सभी पृष्ठों पर एक ही दिशा थोपता है; सामग्री घुमाई नहीं जाती, पृष्ठ में समाने के लिए उसका स्केल बदला जाता है, भले ही हाशिये चौड़े रह जाएँ।',
      },
      {
        q: 'क्या मुक्त स्केल मिलीमीटर में आकार लेता है?',
        a: 'नहीं, मुक्त स्केल मूल आकार का प्रतिशत ही रहता है। सटीक माप के लिए “लक्ष्य आकार” पर जाएँ और “कस्टम” चुनें: “चौड़ाई (मिमी)” और “ऊँचाई (मिमी)” फ़ील्ड दिखने लगते हैं। जब तक ओरिएंटेशन “मूल जैसा” है, ये माप जैसे हैं वैसे ही लागू होते हैं।',
      },
      {
        q: 'A3 की PDF को A4 में कैसे बदलें?',
        a: 'PDF छोड़ें, लक्ष्य आकार के रूप में A4 चुनें और पुष्टि करें: हर A3 पृष्ठ उसी अनुपात में छोटा होकर A4 पृष्ठ में समाता है, फिर बराबर हाशियों के साथ बीच में रखा जाता है। सामग्री न खिंचती है न कटती है, पर छोटी ज़रूर हो जाती है क्योंकि A4, A3 से छोटा है।',
      },
    ],
    ar: [
      {
        q: 'كيف أجعل كل صفحات ملف PDF بالمقاس نفسه؟',
        a: 'اختر مقاسًا قياسيًا، من A0 إلى A6 أو Letter أو Legal، أو مقاسًا «مخصّصًا» بالمليمتر، أو مقياسًا بنسبة مئوية: فيغيّر VellumPDF مقياس كل الصفحات ويوسّط المحتوى ليبقى مقروءًا.',
      },
      {
        q: 'هل يعمل تغيير الحجم على مستند صفحاته غير متجانسة؟',
        a: 'نعم، وهذا بالضبط استخدامه الرئيسي: توحيد مستند مؤلف من صفحات بأحجام مختلفة قبل الطباعة، في مقاس واحد متسق.',
      },
      {
        q: 'هل تغيير حجم ملف PDF مجاني، دون إرسال ملف؟',
        a: 'نعم، يجري الحساب داخل متصفحك، دون نقل إلى خادم ودون حد للحجم.',
      },
      {
        q: 'هل يُقص المحتوى الذي لا يتسع أو يُشوَّه؟',
        a: 'لا هذا ولا ذاك. يُغيَّر مقياس المحتوى بالنسب نفسها ليتسع كاملًا في الصفحة المستهدفة، ثم يُوسَّط بهوامش متساوية. فلا شيء يُمطّ، ولا شيء يُقص.',
      },
      {
        q: 'هل يمكن فرض الاتجاه العمودي أو الأفقي؟',
        a: 'نعم. يكون الضبط «الاتجاه» على «مثل الأصل» افتراضيًا: فتحتفظ كل صفحة باتجاهها. ويفرض «عمودي» أو «أفقي» الاتجاه نفسه على كل الصفحات؛ ولا يُدوَّر المحتوى، بل يُغيَّر مقياسه ليتسع في الصفحة، ولو ترك هوامش أوسع.',
      },
      {
        q: 'هل يقبل المقياس الحر حجمًا بالمليمتر؟',
        a: 'لا، يبقى المقياس الحر نسبة مئوية من الحجم الأصلي. وللحصول على بُعد دقيق، انتقل إلى «المقاس المستهدف» واختر «مخصّص»: فيظهر الحقلان «العرض (مم)» و«الارتفاع (مم)». وما دام الاتجاه «مثل الأصل»، تُطبَّق هذه الأبعاد كما هي.',
      },
      {
        q: 'كيف أحوّل ملف PDF بمقاس A3 إلى A4؟',
        a: 'أفلت ملف PDF، واختر المقاس A4 مقاسًا مستهدفًا وأكّد: يُغيَّر مقياس كل صفحة A3 بالنسب نفسها لتتسع في صفحة A4، ثم تُوسَّط بهوامش متساوية. ولا يُمطّ المحتوى ولا يُقص، لكنه يصبح بالضرورة أصغر لأن A4 أصغر من A3.',
      },
    ],
    th: [
      {
        q: 'ทำให้ทุกหน้าของ PDF มีขนาดเดียวกันได้อย่างไร',
        a: 'เลือกขนาดมาตรฐาน ตั้งแต่ A0 ถึง A6, Letter หรือ Legal ขนาด “กำหนดเอง” เป็นมิลลิเมตร หรืออัตราส่วนเป็นเปอร์เซ็นต์ VellumPDF ปรับสัดส่วนทุกหน้าและวางเนื้อหากึ่งกลางเพื่อให้ยังอ่านได้',
      },
      {
        q: 'การปรับขนาดใช้กับเอกสารที่หน้าไม่เหมือนกันได้หรือไม่',
        a: 'ได้ นี่คือการใช้งานหลักของเครื่องมือ คือทำให้เอกสารที่ประกอบด้วยหน้าหลายขนาดมีความสม่ำเสมอก่อนพิมพ์ ในขนาดเดียวที่เข้ากัน',
      },
      {
        q: 'การปรับขนาด PDF ฟรีและไม่ต้องส่งไฟล์หรือไม่',
        a: 'ใช่ การคำนวณทำในเบราว์เซอร์ของคุณ โดยไม่โอนไปยังเซิร์ฟเวอร์ และไม่จำกัดขนาด',
      },
      {
        q: 'เนื้อหาที่ไม่พอดีถูกตัดหรือบิดเบี้ยวหรือไม่',
        a: 'ไม่ทั้งสองอย่าง เนื้อหาถูกปรับสัดส่วนเท่าเดิมเพื่อให้พอดีกับหน้าเป้าหมายทั้งหมด แล้ววางกึ่งกลางพร้อมขอบเท่ากัน ไม่มีสิ่งใดถูกยืด ไม่มีสิ่งใดถูกตัด',
      },
      {
        q: 'บังคับให้เป็นแนวตั้งหรือแนวนอนได้หรือไม่',
        a: 'ได้ การตั้งค่า “ทิศทาง” เป็น “ตามต้นฉบับ” ตามค่าเริ่มต้น แต่ละหน้าคงทิศของตน “แนวตั้ง” หรือ “แนวนอน” บังคับทิศเดียวกันกับทุกหน้า เนื้อหาไม่ถูกหมุน แต่ถูกปรับสัดส่วนให้พอดีหน้า แม้ต้องเหลือขอบที่กว้างขึ้น',
      },
      {
        q: 'อัตราส่วนอิสระรับขนาดเป็นมิลลิเมตรหรือไม่',
        a: 'ไม่ อัตราส่วนอิสระยังเป็นเปอร์เซ็นต์ของขนาดเดิม หากต้องการขนาดที่แน่นอน ให้เปลี่ยนเป็น “ขนาดเป้าหมาย” แล้วเลือก “กำหนดเอง” ช่อง “ความกว้าง (มม.)” และ “ความสูง (มม.)” จะปรากฏ ตราบที่ทิศทางยังเป็น “ตามต้นฉบับ” ขนาดเหล่านี้ถูกใช้ตามที่ระบุ',
      },
      {
        q: 'แปลง PDF ขนาด A3 เป็น A4 ได้อย่างไร',
        a: 'วาง PDF เลือกขนาด A4 เป็นขนาดเป้าหมาย แล้วยืนยัน แต่ละหน้า A3 ถูกปรับสัดส่วนเท่าเดิมให้พอดีกับหน้า A4 แล้ววางกึ่งกลางพร้อมขอบเท่ากัน เนื้อหาไม่ถูกยืดหรือตัด แต่จะเล็กลงอย่างหลีกเลี่ยงไม่ได้ เพราะ A4 เล็กกว่า A3',
      },
    ],
    ja: [
      {
        q: 'PDFのすべてのページを、同じ用紙サイズにそろえるには？',
        a: 'A0〜A6、Letter、Legalの規格サイズ、ミリメートルで指定する「カスタム」サイズ、または割合による倍率を選びます。VellumPDFは、すべてのページのサイズを変更し、内容を中央に配置して、読みやすさを保ちます。',
      },
      {
        q: 'ページの大きさがばらばらのドキュメントでも、サイズ変更は使えますか？',
        a: 'はい。それこそが、このツールの主な使い道です。大きさの違うページで構成されたドキュメントを、印刷の前に、1つの一貫した用紙サイズにそろえます。',
      },
      {
        q: 'PDFのサイズ変更は、無料で、ファイルを送信せずに行えますか？',
        a: 'はい。計算は、お使いのブラウザー内で行われ、サーバーへの転送も、サイズの上限もありません。',
      },
      {
        q: '収まらない内容は、切り取られたり、変形したりしますか？',
        a: 'どちらもありません。内容は、同じ縦横比で拡大縮小され、変更後のページに全体が収まり、そのあと、等しい余白で中央に配置されます。引き伸ばされることも、切り取られることもありません。',
      },
      {
        q: '縦向きや横向きを指定できますか？',
        a: 'はい。「向き」の設定は、既定で「元のまま」で、各ページが向きを保ちます。「縦」または「横」は、すべてのページに同じ向きを指定します。内容が回転されるのではなく、ページに収まるように拡大縮小され、余白が広く残ることもあります。',
      },
      {
        q: '倍率を指定するモードで、ミリメートルでのサイズを指定できますか？',
        a: 'いいえ。倍率の指定は、元のサイズに対する割合のままです。正確な寸法が必要なら、「用紙サイズを指定」に切り替えて、「カスタム」を選んでください。「幅（mm）」と「高さ（mm）」の欄が表示されます。向きが「元のまま」の間は、入力した寸法が、そのまま適用されます。',
      },
      {
        q: 'A3のPDFを、A4に変換するには？',
        a: 'PDFをドロップし、変更後の用紙サイズにA4を選んで確定します。A3の各ページは、同じ縦横比でA4のページに収まるように拡大縮小され、等しい余白で中央に配置されます。内容は、引き伸ばされることも、切り取られることもありませんが、A4はA3より小さいので、必然的に小さくなります。',
      },
    ],
    uk: [
      {
        q: 'Як привести всі сторінки PDF до одного формату?',
        a: 'Оберіть стандартний формат від A0 до A6, Letter чи Legal, «Довільний» формат у міліметрах або масштаб у відсотках: VellumPDF масштабує всі сторінки й центрує вміст, щоб він залишався читабельним.',
      },
      {
        q: 'Чи працює зміна розміру на документі з різнорідними сторінками?',
        a: 'Так, це саме її основне призначення: уніфікувати документ, складений зі сторінок різних розмірів, перед друком в один узгоджений формат.',
      },
      {
        q: 'Чи зміна розміру PDF безкоштовна, без надсилання файлу?',
        a: 'Так, обчислення відбувається у Вашому браузері, без передавання на сервер і без обмеження розміру.',
      },
      {
        q: 'Чи вміст, що не вміщується, обрізається чи деформується?',
        a: 'Ні те, ні інше. Вміст масштабується в тих самих пропорціях, щоб повністю вміститися на цільовій сторінці, а потім центрується з однаковими полями. Нічого не розтягується, нічого не обрізається.',
      },
      {
        q: 'Чи можна накласти книжкову чи альбомну орієнтацію?',
        a: 'Так. Налаштування «Орієнтація» за замовчуванням «Як в оригіналі»: кожна сторінка зберігає свій напрям. «Книжкова» чи «Альбомна» накладає той самий напрям на всі сторінки; вміст не повертається, він масштабується, щоб вміститися на сторінці, нехай навіть із ширшими полями.',
      },
      {
        q: 'Чи вільний масштаб приймає розмір у міліметрах?',
        a: 'Ні, вільний масштаб залишається відсотком початкового розміру. Для точного розміру перейдіть на «Цільовий формат» і оберіть «Довільний»: зʼявляються поля «Ширина (мм)» і «Висота (мм)». Доки орієнтація залишається «Як в оригіналі», ці розміри застосовуються як є.',
      },
      {
        q: 'Як конвертувати PDF A3 в A4?',
        a: 'Перетягніть PDF, оберіть формат A4 як цільовий і підтвердьте: кожна сторінка A3 масштабується в тих самих пропорціях, щоб вміститися на сторінці A4, а потім центрується з однаковими полями. Вміст не розтягується й не обрізається, але неминуче стає меншим, адже A4 менший за A3.',
      },
    ],
    ko: [
      {
        q: 'PDF의 모든 페이지를 같은 크기로 맞추려면 어떻게 하나요?',
        a: 'A0부터 A6, Letter 또는 Legal까지의 표준 크기, 밀리미터 단위의 「사용자 지정」 크기, 또는 백분율 배율을 선택하세요. VellumPDF가 모든 페이지의 크기를 조정하고 내용을 가운데에 맞춰 읽기 쉽게 유지합니다.',
      },
      {
        q: '크기가 제각각인 페이지가 있는 문서에서도 크기 조정이 되나요?',
        a: '네, 바로 그것이 주된 용도입니다. 인쇄하기 전에 크기가 서로 다른 페이지로 이루어진 문서를 하나의 일관된 크기로 맞춥니다.',
      },
      {
        q: 'PDF 크기 조정은 무료이며 파일을 전송하지 않나요?',
        a: '네, 계산은 브라우저에서 이루어지며 서버로 옮기지 않고 크기 제한도 없습니다.',
      },
      {
        q: '맞지 않는 내용은 잘리거나 변형되나요?',
        a: '둘 다 아닙니다. 내용은 같은 비율로 축소·확대되어 목표 페이지에 전부 들어가며, 같은 여백으로 가운데에 놓입니다. 늘어나는 것도, 잘리는 것도 없습니다.',
      },
      {
        q: '세로 또는 가로 방향을 지정할 수 있나요?',
        a: '네. 「방향」 설정의 기본값은 「원본과 동일」이어서 각 페이지가 자기 방향을 유지합니다. 「세로」 또는 「가로」는 모든 페이지에 같은 방향을 적용합니다. 내용은 회전되지 않고 페이지에 맞게 크기만 조정되므로 여백이 더 넓게 남을 수 있습니다.',
      },
      {
        q: '자유 배율에서 밀리미터 단위의 크기를 쓸 수 있나요?',
        a: '아니요, 자유 배율은 원래 크기에 대한 백분율로만 지정합니다. 정확한 치수가 필요하면 「목표 크기」로 전환하여 「사용자 지정」을 선택하세요. 「가로(mm)」와 「세로(mm)」 입력란이 나타납니다. 방향이 「원본과 동일」인 동안에는 입력한 치수가 그대로 적용됩니다.',
      },
      {
        q: 'A3 PDF를 A4로 변환하려면 어떻게 하나요?',
        a: 'PDF를 놓고 목표 크기로 A4를 선택한 뒤 확인하세요. 각 A3 페이지는 같은 비율로 축소되어 A4 페이지에 들어가고 같은 여백으로 가운데에 놓입니다. 내용이 늘어나거나 잘리지는 않지만, A4가 A3보다 작으므로 반드시 더 작아집니다.',
      },
    ],
    ru: [
      {
        q: 'Как привести все страницы PDF к одному формату?',
        a: 'Выберите стандартный формат — от A0 до A6, Letter или Legal, — «Свой» формат в миллиметрах или масштаб в процентах: VellumPDF масштабирует все страницы и центрирует содержимое, чтобы оно оставалось читаемым.',
      },
      {
        q: 'Работает ли изменение размера на документе с разнородными страницами?',
        a: 'Да, это как раз его основное назначение: привести документ, состоящий из страниц разных размеров, к единому формату перед печатью.',
      },
      {
        q: 'Изменение размера PDF бесплатное и без отправки файла?',
        a: 'Да, вычисление выполняется в вашем браузере, без передачи на сервер и без ограничения размера.',
      },
      {
        q: 'Содержимое, которое не помещается, обрезается или искажается?',
        a: 'Ни то, ни другое. Содержимое масштабируется в тех же пропорциях, чтобы целиком поместиться на целевую страницу, а затем центрируется с одинаковыми полями. Ничего не растягивается и не обрезается.',
      },
      {
        q: 'Можно ли задать книжную или альбомную ориентацию?',
        a: 'Да. Настройка «Ориентация» по умолчанию — «Как в оригинале»: каждая страница сохраняет своё направление. «Книжная» или «Альбомная» задаёт одно направление для всех страниц; содержимое не поворачивается, а масштабируется, чтобы поместиться на странице, пусть даже с более широкими полями.',
      },
      {
        q: 'Принимает ли свободный масштаб размер в миллиметрах?',
        a: 'Нет, свободный масштаб остаётся процентом от исходного размера. Для точных размеров перейдите в «Целевой формат» и выберите «Свой»: появятся поля «Ширина (мм)» и «Высота (мм)». Пока ориентация остаётся «Как в оригинале», эти размеры применяются как есть.',
      },
      {
        q: 'Как преобразовать PDF формата A3 в A4?',
        a: 'Перетащите PDF, выберите A4 как целевой формат и подтвердите: каждая страница A3 масштабируется в тех же пропорциях, чтобы поместиться на страницу A4, а затем центрируется с одинаковыми полями. Содержимое не растягивается и не обрезается, но неизбежно становится меньше, поскольку A4 меньше A3.',
      },
    ],
    zh: [
      {
        q: '如何让 PDF 的所有页面采用同一种尺寸？',
        a: '选择一种标准尺寸（从 A0 到 A6、Letter 或 Legal）、以毫米为单位的“自定义”尺寸，或者一个百分比比例：VellumPDF 会缩放所有页面，并让内容居中，使其保持清晰可读。',
      },
      {
        q: '调整尺寸对页面大小不一的文档有效吗？',
        a: '有效，这正是它的主要用途：在打印之前，把由不同尺寸页面组成的文档，统一为一种一致的尺寸。',
      },
      {
        q: '调整 PDF 的尺寸是免费的，并且不发送文件吗？',
        a: '是的，计算在您的浏览器中进行，不会传输到服务器，也没有大小限制。',
      },
      {
        q: '放不下的内容会被裁掉，或者变形吗？',
        a: '两者都不会。内容会按相同的比例缩放，以便完整地放进目标页面，然后以相等的页边距居中。没有任何东西被拉伸，也没有任何东西被裁切。',
      },
      {
        q: '可以强制使用纵向或横向吗？',
        a: '可以。“方向”设置默认为“与原件一致”：每一页保持各自的方向。选择“纵向”或“横向”，则会对所有页面强制使用同一个方向；内容不会被旋转，而是被缩放以适应页面，哪怕这会留下更宽的页边距。',
      },
      {
        q: '自由比例接受以毫米为单位的尺寸吗？',
        a: '不接受，自由比例始终是原始大小的百分比。若要精确的尺寸，请改用“目标尺寸”，并选择“自定义”：这时会出现“宽度（mm）”和“高度（mm）”输入框。只要方向仍然是“与原件一致”，这些尺寸就会被原样应用。',
      },
      {
        q: '如何把 A3 的 PDF 转为 A4？',
        a: '放入 PDF，选择 A4 作为目标尺寸并确认：每一页 A3 都会按相同的比例缩放，以便放进一页 A4，然后以相等的页边距居中。内容既不会被拉伸，也不会被裁切，但由于 A4 比 A3 小，它必然会变小。',
      },
    ],
    pl: [
      {
        q: 'Jak sprawić, żeby wszystkie strony pliku PDF miały ten sam format?',
        a: 'Wybierz standardowy format, od A0 do A6, Letter lub Legal, format „Niestandardowy” w milimetrach albo skalę w procentach: VellumPDF zmienia rozmiar wszystkich stron i wyśrodkowuje treść, aby pozostała czytelna.',
      },
      {
        q: 'Czy zmiana rozmiaru działa w dokumencie z różnymi rozmiarami stron?',
        a: 'Tak, to właśnie jest jej główne zastosowanie: ujednolicenie dokumentu złożonego ze stron o różnych rozmiarach przed drukiem, w jeden spójny format.',
      },
      {
        q: 'Czy zmiana rozmiaru pliku PDF jest darmowa, bez wysyłania pliku?',
        a: 'Tak, obliczenia są wykonywane w Twojej przeglądarce, bez przesyłania na serwer i bez limitu rozmiaru.',
      },
      {
        q: 'Czy treść, która się nie mieści, jest przycinana albo deformowana?',
        a: 'Ani jedno, ani drugie. Treść jest skalowana w tych samych proporcjach, aby zmieścić się w całości na docelowej stronie, a następnie wyśrodkowywana z równymi marginesami. Nic nie jest rozciągane, nic nie jest przycinane.',
      },
      {
        q: 'Czy można narzucić orientację pionową lub poziomą?',
        a: 'Tak. Ustawienie „Orientacja” domyślnie jest na „Jak w oryginale”: każda strona zachowuje swój kierunek. „Pionowa” lub „Pozioma” narzuca ten sam kierunek wszystkim stronom; treść nie jest obracana, tylko skalowana, aby zmieścić się na stronie, nawet jeśli pozostają szersze marginesy.',
      },
      {
        q: 'Czy dowolna skala akceptuje rozmiar w milimetrach?',
        a: 'Nie, dowolna skala pozostaje procentem oryginalnego rozmiaru. Dla dokładnego wymiaru przejdź do „Format docelowy” i wybierz „Niestandardowy”: pojawiają się pola „Szerokość (mm)” i „Wysokość (mm)”. Dopóki orientacja pozostaje na „Jak w oryginale”, te wymiary są stosowane dokładnie tak, jak zostały wpisane.',
      },
      {
        q: 'Jak przekonwertować plik PDF A3 na A4?',
        a: 'Upuść plik PDF, wybierz format A4 jako docelowy i zatwierdź: każda strona A3 jest skalowana w tych samych proporcjach, aby zmieścić się na stronie A4, a następnie wyśrodkowywana z równymi marginesami. Treść nie jest rozciągana ani przycinana, ale siłą rzeczy staje się mniejsza, ponieważ A4 jest mniejsze niż A3.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’in tüm sayfaları aynı biçime nasıl getirilir?',
        a: 'A0’dan A6’ya, Letter veya Legal standart bir biçim, milimetre cinsinden «Özel» bir biçim veya yüzde cinsinden bir ölçek seçin: VellumPDF tüm sayfaları yeniden boyutlandırır ve okunabilir kalması için içeriği ortalar.',
      },
      {
        q: 'Yeniden boyutlandırma farklı sayfalara sahip bir belgede çalışır mı?',
        a: 'Evet, bu tam olarak ana kullanımıdır: yazdırmadan önce farklı boyutlarda sayfalardan oluşan bir belgeyi tek, tutarlı bir biçimde standartlaştırmak.',
      },
      {
        q: 'Bir PDF’i yeniden boyutlandırmak ücretsiz mi, dosya gönderilmeden mi?',
        a: 'Evet, hesaplama tarayıcınızda yapılır, bir sunucuya aktarım olmadan ve boyut sınırı olmadan.',
      },
      {
        q: 'Sığmayan içerik kesiliyor mu yoksa deforme mi oluyor?',
        a: 'Hiçbiri. İçerik, hedef sayfaya tamamen sığması için aynı oranlarda ölçeklenir, ardından eşit kenar boşluklarıyla ortalanır. Hiçbir şey gerilmez, hiçbir şey kesilmez.',
      },
      {
        q: 'Dikey veya yatay biçim dayatılabilir mi?',
        a: 'Evet. «Yönlendirme» ayarı varsayılan olarak «Orijinal gibi» kalır: her sayfa kendi yönünü korur. «Dikey» veya «Yatay», tüm sayfalara aynı yönü dayatır; içerik döndürülmez, sayfaya sığması için yeniden boyutlandırılır, kenar boşlukları daha geniş olsa bile.',
      },
      {
        q: 'Serbest ölçek milimetre cinsinden bir boyutu kabul ediyor mu?',
        a: 'Hayır, serbest ölçek orijinal boyutun bir yüzdesi olarak kalır. Kesin bir ölçü için, «Hedef biçim»e geçin ve «Özel»i seçin: «Genişlik (mm)» ve «Yükseklik (mm)» alanları görünür. Yönlendirme «Orijinal gibi» kaldığı sürece, bu ölçüler yazıldığı gibi uygulanır.',
      },
      {
        q: 'Bir A3 PDF nasıl A4’e dönüştürülür?',
        a: 'PDF’i bırakın, hedef olarak A4 biçimini seçin ve onaylayın: her A3 sayfa bir A4 sayfaya sığması için aynı oranlarda ölçeklenir, ardından eşit kenar boşluklarıyla ortalanır. İçerik ne gerilir ne kesilir, ama A4, A3’ten küçük olduğu için zorunlu olarak küçülür.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menyamakan format semua halaman PDF?',
        a: 'Pilih format standar, dari A0 hingga A6, Letter atau Legal, format «Kustom» dalam milimeter, atau skala dalam persen: VellumPDF menskalakan semua halaman dan menengahkan isinya agar tetap terbaca.',
      },
      {
        q: 'Apakah pengubahan ukuran berfungsi pada dokumen dengan halaman yang berbeda-beda?',
        a: 'Ya, justru itulah kegunaan utamanya: menyeragamkan dokumen yang terdiri dari halaman berukuran berbeda sebelum dicetak, menjadi satu format yang konsisten.',
      },
      {
        q: 'Apakah pengubahan ukuran PDF gratis dan tanpa pengiriman berkas?',
        a: 'Ya, perhitungan dilakukan di peramban Anda, tanpa mengirim ke server dan tanpa batas ukuran.',
      },
      {
        q: 'Apakah isi yang tidak muat akan dipotong atau diubah bentuknya?',
        a: 'Tidak keduanya. Isi diskalakan dengan proporsi yang sama agar muat sepenuhnya dalam halaman target, lalu ditengahkan dengan margin yang sama. Tidak ada yang direntangkan, tidak ada yang dipotong.',
      },
      {
        q: 'Bisakah orientasi potret atau lanskap dipaksakan?',
        a: 'Bisa. Pengaturan «Orientasi» secara baku bernilai «Seperti aslinya»: setiap halaman mempertahankan arahnya. «Potret» atau «Lanskap» memaksakan arah yang sama pada semua halaman; isinya tidak diputar, melainkan diskalakan agar muat dalam halaman, meski margin bisa menjadi lebih lebar.',
      },
      {
        q: 'Apakah skala bebas menerima ukuran dalam milimeter?',
        a: 'Tidak, skala bebas tetap berupa persentase dari ukuran asli. Untuk dimensi yang tepat, beralihlah ke «Format target» dan pilih «Kustom»: kolom «Lebar (mm)» dan «Tinggi (mm)» akan muncul. Selama orientasi tetap «Seperti aslinya», dimensi ini diterapkan apa adanya.',
      },
      {
        q: 'Bagaimana cara mengonversi PDF A3 menjadi A4?',
        a: 'Unggah PDF, pilih format A4 sebagai format target, dan konfirmasi: setiap halaman A3 diskalakan dengan proporsi yang sama agar muat dalam halaman A4, lalu ditengahkan dengan margin yang sama. Isinya tidak direntangkan maupun dipotong, tetapi pasti menjadi lebih kecil karena A4 lebih kecil dari A3.',
      },
    ],
    nl: [
      {
        q: 'Hoe breng ik alle pagina’s van een pdf naar hetzelfde formaat?',
        a: 'Kies een standaardformaat, van A0 tot A6, Letter of Legal, een formaat „Aangepast” in millimeters of een schaal in procenten: VellumPDF herschaalt alle pagina’s en centreert de inhoud zodat deze leesbaar blijft.',
      },
      {
        q: 'Werkt het herschalen bij een document met pagina’s van verschillende formaten?',
        a: 'Ja, dat is juist het belangrijkste gebruik ervan: een document met pagina’s van verschillende formaten standaardiseren naar één coherent formaat vóór het afdrukken.',
      },
      {
        q: 'Is het herschalen van een pdf gratis, zonder het bestand te verzenden?',
        a: 'Ja, de berekening gebeurt in uw browser, zonder overdracht naar een server en zonder groottelimiet.',
      },
      {
        q: 'Wordt inhoud die niet past bijgesneden of vervormd?',
        a: 'Geen van beide. De inhoud wordt proportioneel geschaald om volledig op de doelpagina te passen, en vervolgens gecentreerd met gelijke marges. Er wordt niets uitgerekt en niets bijgesneden.',
      },
      {
        q: 'Kan ik de staande of liggende stand afdwingen?',
        a: 'Ja. De instelling „Oriëntatie” staat standaard op „Zoals origineel”: elke pagina behoudt zijn eigen richting. „Staand” of „Liggend” dwingt dezelfde richting af voor alle pagina’s; de inhoud wordt niet gedraaid, maar herschaald om op de pagina te passen, ook al blijven er dan bredere marges over.',
      },
      {
        q: 'Accepteert de vrije schaal een afmeting in millimeters?',
        a: 'Nee, de vrije schaal blijft een percentage van het oorspronkelijke formaat. Voor een exacte afmeting gaat u naar „Doelformaat” en kiest u „Aangepast”: dan verschijnen de velden „Breedte (mm)” en „Hoogte (mm)”. Zolang de oriëntatie op „Zoals origineel” staat, worden deze afmetingen exact zo toegepast als u ze hebt ingevoerd.',
      },
      {
        q: 'Hoe zet ik een A3-pdf om naar A4?',
        a: 'Sleep de pdf naar de tool, kies A4 als doelformaat en bevestig: elke A3-pagina wordt proportioneel geschaald om op een A4-pagina te passen, en vervolgens gecentreerd met gelijke marges. De inhoud wordt niet uitgerekt of bijgesneden, maar wordt wel noodzakelijkerwijs kleiner, aangezien A4 kleiner is dan A3.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để đưa tất cả các trang của một tệp PDF về cùng một khổ?',
        a: 'Chọn một khổ chuẩn, từ A0 đến A6, Letter hoặc Legal, một khổ «Tùy chỉnh» tính bằng milimét, hoặc một tỷ lệ phần trăm: VellumPDF sẽ co giãn mọi trang và căn giữa nội dung để nó vẫn đọc được.',
      },
      {
        q: 'Việc đổi khổ có hoạt động với một tài liệu có các trang khác khổ nhau không?',
        a: 'Có, đó chính là công dụng chính của nó: đưa một tài liệu gồm các trang có kích thước khác nhau về cùng một khổ thống nhất trước khi in.',
      },
      {
        q: 'Việc đổi khổ một tệp PDF có miễn phí, không gửi tệp đi không?',
        a: 'Có, việc tính toán diễn ra ngay trong trình duyệt của bạn, không truyền lên máy chủ và không giới hạn dung lượng.',
      },
      {
        q: 'Nội dung không vừa khổ có bị cắt hay biến dạng không?',
        a: 'Không hề. Nội dung được co giãn theo đúng tỷ lệ để vừa khít hoàn toàn trong trang đích, rồi được căn giữa với lề đều nhau. Không có gì bị kéo giãn, không có gì bị cắt bớt.',
      },
      {
        q: 'Có thể ép buộc theo chiều dọc hay chiều ngang không?',
        a: 'Có. Thiết lập «Hướng trang» mặc định là «Giống bản gốc»: mỗi trang giữ nguyên hướng của nó. «Dọc» hoặc «Ngang» ép tất cả các trang theo cùng một hướng; nội dung không bị xoay mà được co giãn để vừa trang, kể cả khi điều đó để lại lề rộng hơn.',
      },
      {
        q: 'Tỷ lệ tự do có chấp nhận một kích thước tính bằng milimét không?',
        a: 'Không, tỷ lệ tự do vẫn là một phần trăm của kích thước gốc. Để có kích thước chính xác, hãy chuyển sang «Khổ đích» và chọn «Tùy chỉnh»: các ô «Chiều rộng (mm)» và «Chiều cao (mm)» sẽ xuất hiện. Chừng nào hướng trang vẫn là «Giống bản gốc», các kích thước này sẽ được áp dụng đúng như đã nhập.',
      },
      {
        q: 'Làm sao để chuyển một tệp PDF khổ A3 sang A4?',
        a: 'Thả tệp PDF vào, chọn khổ A4 làm khổ đích và xác nhận: mỗi trang A3 được co giãn theo đúng tỷ lệ để vừa trong một trang A4, rồi được căn giữa với lề đều nhau. Nội dung không bị kéo giãn cũng không bị cắt, nhưng chắc chắn sẽ nhỏ hơn vì A4 nhỏ hơn A3.',
      },
    ],
  },

  livret: {
    fr: [
      {
        q: 'Comment imprimer un PDF en livret, deux pages par feuille ?',
        a: 'En mode « Livret », VellumPDF place toujours deux pages par face et réordonne le cahier pour un pliage au milieu (piqûre à cheval) — c’est la seule disposition proposée dans ce mode. Pour imprimer davantage de pages par feuille (4, 6, 8, 9 ou 16), utilisez le mode « Plusieurs pages par feuille », qui place les pages dans l’ordre du document, sans réorganisation pour un pliage en livret.',
      },
      {
        q: 'La mise en page en livret respecte-t-elle l’ordre de lecture après pliage ?',
        a: 'Oui, l’ordre des pages est calculé pour qu’une fois les feuilles pliées et assemblées, la lecture reste chronologique du début à la fin du document.',
      },
      {
        q: 'La création d’un livret PDF est-elle gratuite et locale ?',
        a: 'Oui, la mise en page est calculée dans votre navigateur, sans envoi du document à un serveur, gratuitement et sans limite.',
      },
    ],
    de: [
      {
        q: 'Wie druckt man ein PDF als Broschüre, zwei Seiten pro Blatt?',
        a: 'Im Modus «Broschüre» platziert VellumPDF immer zwei Seiten pro Blattseite und ordnet das Heft für eine Faltung in der Mitte (Broschürenheftung) neu an — das ist die einzige Anordnung in diesem Modus. Um mehr Seiten pro Blatt zu drucken (4, 6, 8, 9 oder 16), verwenden Sie den Modus «Mehrere Seiten pro Blatt», der die Seiten in der Reihenfolge des Dokuments platziert, ohne Neuanordnung für eine Broschürenfaltung.',
      },
      {
        q: 'Bleibt die Lesereihenfolge nach dem Falten der Broschüre korrekt?',
        a: 'Ja, die Seitenreihenfolge wird so berechnet, dass die Lektüre nach dem Falten und Zusammenlegen der Blätter chronologisch vom Anfang bis zum Ende des Dokuments bleibt.',
      },
      {
        q: 'Ist das Erstellen einer PDF-Broschüre kostenlos und lokal?',
        a: 'Ja, das Layout wird in Ihrem Browser berechnet, ohne dass das Dokument an einen Server gesendet wird, kostenlos und ohne Limit.',
      },
    ],
    it: [
      {
        q: 'Come si stampa un PDF come libretto, due pagine per foglio?',
        a: 'In modalità «Libretto», VellumPDF colloca sempre due pagine per facciata e riordina il fascicolo per una piegatura al centro (rilegatura a punto metallico) — è l’unica disposizione proposta in questa modalità. Per stampare più pagine per foglio (4, 6, 8, 9 o 16), utilizzi la modalità «Più pagine per foglio», che colloca le pagine nell’ordine del documento, senza riordino per una piegatura a libretto.',
      },
      {
        q: 'L’impaginazione a libretto rispetta l’ordine di lettura dopo la piegatura?',
        a: 'Sì, l’ordine delle pagine è calcolato in modo che, una volta piegati e assemblati i fogli, la lettura resti cronologica dall’inizio alla fine del documento.',
      },
      {
        q: 'Creare un libretto PDF è gratuito e locale?',
        a: 'Sì, l’impaginazione viene calcolata nel Suo browser, senza inviare il documento a un server, gratuitamente e senza limiti.',
      },
    ],
    en: [
      {
        q: 'How do I print a PDF as a booklet, two pages per sheet?',
        a: 'In "Booklet" mode, VellumPDF always places two pages per side and reorders the booklet for folding in the middle (saddle-stitch binding) — that is the only layout this mode offers. To print more pages per sheet (4, 6, 8, 9 or 16), use "Multiple pages per sheet" mode, which places pages in the document’s own order, without reordering for booklet folding.',
      },
      {
        q: 'Does the booklet layout keep the reading order correct after folding?',
        a: 'Yes, the page order is calculated so that once the sheets are folded and assembled, reading stays chronological from the start to the end of the document.',
      },
      {
        q: 'Is creating a PDF booklet free and processed locally?',
        a: 'Yes, the layout is computed in your browser, without the document being sent to a server, free and unlimited.',
      },
    ],
    es: [
      {
        q: '¿Cómo imprimir un PDF como folleto, dos páginas por hoja?',
        a: 'En el modo «Folleto», VellumPDF coloca siempre dos páginas por cara y reordena el cuadernillo para un plegado central (grapado a caballo) — es la única disposición que ofrece este modo. Para imprimir más páginas por hoja (4, 6, 8, 9 o 16), utilice el modo «Varias páginas por hoja», que coloca las páginas en el orden del documento, sin reordenarlas para un plegado en folleto.',
      },
      {
        q: '¿La maquetación en folleto respeta el orden de lectura tras el plegado?',
        a: 'Sí, el orden de las páginas se calcula para que, una vez plegadas y ensambladas las hojas, la lectura siga siendo cronológica desde el principio hasta el final del documento.',
      },
      {
        q: '¿Crear un folleto en PDF es gratuito y local?',
        a: 'Sí, la maquetación se calcula en su navegador, sin enviar el documento a un servidor, de forma gratuita y sin límite.',
      },
    ],
    pt: [
      {
        q: 'Como imprimir um PDF como livreto, duas páginas por folha?',
        a: 'No modo «Livreto», o VellumPDF coloca sempre duas páginas por face e reordena o caderno para uma dobra central (grampeado a cavalo) — é a única disposição que esse modo oferece. Para imprimir mais páginas por folha (4, 6, 8, 9 ou 16), use o modo «Várias páginas por folha», que coloca as páginas na ordem do documento, sem reordená-las para uma dobra em livreto.',
      },
      {
        q: 'A diagramação em livreto respeita a ordem de leitura depois da dobra?',
        a: 'Sim, a ordem das páginas é calculada para que, uma vez dobradas e montadas as folhas, a leitura continue cronológica do início ao fim do documento.',
      },
      {
        q: 'Criar um livreto em PDF é gratuito e local?',
        a: 'Sim, a diagramação é calculada no seu navegador, sem enviar o documento a um servidor, gratuitamente e sem limite.',
      },
    ],
    hi: [
      {
        q: 'PDF को पुस्तिका के रूप में, प्रति शीट दो पृष्ठ, कैसे प्रिंट करें?',
        a: '“पुस्तिका” मोड में VellumPDF हर तरफ़ हमेशा दो पृष्ठ रखता है और बीच से मोड़ने (स्टेपल के साथ) के लिए पृष्ठों का क्रम बदल देता है — इस मोड में यही एकमात्र व्यवस्था है। प्रति शीट ज़्यादा पृष्ठ (4, 6, 8, 9 या 16) प्रिंट करने के लिए “प्रति शीट कई पृष्ठ” मोड इस्तेमाल करें, जो पृष्ठों को दस्तावेज़ के क्रम में रखता है, पुस्तिका की तह के लिए कोई फेरबदल किए बिना।',
      },
      {
        q: 'क्या पुस्तिका वाला लेआउट तह के बाद पढ़ने का क्रम ठीक रखता है?',
        a: 'हाँ, पृष्ठों का क्रम इस तरह निकाला जाता है कि शीटें मोड़कर जोड़ने के बाद पढ़ना दस्तावेज़ की शुरुआत से अंत तक सिलसिलेवार रहे।',
      },
      {
        q: 'क्या PDF पुस्तिका बनाना मुफ़्त और स्थानीय है?',
        a: 'हाँ, लेआउट आपके ब्राउज़र में निकाला जाता है, दस्तावेज़ किसी सर्वर को भेजे बिना, मुफ़्त और बिना सीमा के।',
      },
    ],
    ar: [
      {
        q: 'كيف أطبع ملف PDF على شكل كتيّب، بصفحتين في الورقة؟',
        a: 'في وضع «كتيّب (للطي)»، يضع VellumPDF دائمًا صفحتين في كل وجه ويعيد ترتيب الدفتر للطي من المنتصف (تدبيس السرج) — وهذا هو التخطيط الوحيد المقترح في هذا الوضع. ولطباعة صفحات أكثر في الورقة (4 أو 6 أو 8 أو 9 أو 16)، استخدم وضع «عدة صفحات في الورقة»، الذي يضع الصفحات بترتيب المستند، دون إعادة ترتيب للطي على شكل كتيّب.',
      },
      {
        q: 'هل يحترم تنسيق الكتيّب ترتيب القراءة بعد الطي؟',
        a: 'نعم، يُحسب ترتيب الصفحات بحيث تظل القراءة، بعد طي الأوراق وتجميعها، متسلسلة زمنيًا من بداية المستند إلى نهايته.',
      },
      {
        q: 'هل إنشاء كتيّب PDF مجاني ومحلي؟',
        a: 'نعم، يُحسب التنسيق داخل متصفحك، دون إرسال المستند إلى خادم، مجانًا وبلا حد.',
      },
    ],
    th: [
      {
        q: 'พิมพ์ PDF เป็นสมุดเล่มเล็ก สองหน้าต่อแผ่นได้อย่างไร',
        a: 'ในโหมด “สมุดเล่มเล็ก” VellumPDF วางสองหน้าต่อด้านเสมอ และจัดลำดับเล่มใหม่สำหรับการพับตรงกลาง (เย็บกลางเล่ม) ซึ่งเป็นการจัดวางเดียวที่มีในโหมดนี้ หากต้องการพิมพ์หลายหน้าต่อแผ่นมากขึ้น (4, 6, 8, 9 หรือ 16) ให้ใช้โหมด “หลายหน้าต่อแผ่น” ซึ่งวางหน้าตามลำดับของเอกสาร โดยไม่จัดลำดับใหม่สำหรับการพับเป็นเล่มเล็ก',
      },
      {
        q: 'การจัดหน้าเป็นสมุดเล่มเล็กคงลำดับการอ่านหลังพับหรือไม่',
        a: 'ใช่ ลำดับของหน้าถูกคำนวณเพื่อให้เมื่อพับและประกอบแผ่นแล้ว การอ่านยังเรียงตามลำดับตั้งแต่ต้นจนจบเอกสาร',
      },
      {
        q: 'การสร้างสมุดเล่มเล็ก PDF ฟรีและทำในเครื่องหรือไม่',
        a: 'ใช่ การจัดหน้าคำนวณในเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสารไปยังเซิร์ฟเวอร์ ฟรีและไม่จำกัด',
      },
    ],
    ja: [
      {
        q: 'PDFを小冊子として、1枚に2ページで印刷するには？',
        a: '「小冊子（折りたたみ用）」モードでは、VellumPDFは、常に1面に2ページを配置し、中とじ（中央の折り）に合わせて、冊子の順序を並べ替えます。このモードが提供するのは、この配置だけです。1枚にもっと多くのページ（4、6、8、9、16）を印刷するには、「1枚に複数ページ」モードを使います。ページを、ドキュメントの順序のまま配置し、小冊子の折りのための並べ替えはしません。',
      },
      {
        q: '小冊子のレイアウトは、折ったあとの読む順序を守りますか？',
        a: 'はい。ページの順序は、用紙を折って組み合わせたときに、ドキュメントの最初から最後まで、読む順序が時系列のままになるように計算されます。',
      },
      {
        q: 'PDFで小冊子を作るのは、無料で、ローカルで行えますか？',
        a: 'はい。レイアウトは、お使いのブラウザー内で計算され、ドキュメントをサーバーに送ることなく、無料で、制限もありません。',
      },
    ],
    uk: [
      {
        q: 'Як надрукувати PDF буклетом, по дві сторінки на аркуші?',
        a: 'У режимі «Буклет» VellumPDF завжди розміщує дві сторінки на сторону й переупорядковує зошит для складання посередині (скріплення на хребті): це єдине розташування, що пропонується в цьому режимі. Щоб друкувати більше сторінок на аркуші (4, 6, 8, 9 чи 16), скористайтеся режимом «Кілька сторінок на аркуші», який розміщує сторінки в порядку документа, без переупорядкування для складання буклетом.',
      },
      {
        q: 'Чи верстка буклетом зберігає порядок читання після складання?',
        a: 'Так, порядок сторінок обчислюється так, щоб після складання й скріплення аркушів читання залишалося хронологічним від початку до кінця документа.',
      },
      {
        q: 'Чи створення буклета PDF безкоштовне й локальне?',
        a: 'Так, верстка обчислюється у Вашому браузері, без надсилання документа на сервер, безкоштовно й без обмежень.',
      },
    ],
    ko: [
      {
        q: 'PDF를 소책자로, 한 장에 두 페이지씩 인쇄하려면 어떻게 하나요?',
        a: '「소책자」 모드에서 VellumPDF는 항상 한 면에 두 페이지를 배치하고, 가운데를 접는 방식(중철)에 맞게 순서를 다시 정렬합니다. 이 모드가 제공하는 배치는 이것 하나뿐입니다. 한 장에 더 많은 페이지(4, 6, 8, 9 또는 16)를 인쇄하려면 「한 장에 여러 페이지」 모드를 사용하세요. 이 모드는 소책자 접기를 위해 순서를 바꾸지 않고 문서 순서대로 페이지를 배치합니다.',
      },
      {
        q: '소책자 배치는 접은 뒤에도 읽는 순서를 지키나요?',
        a: '네, 페이지 순서는 접어서 용지를 조립했을 때 문서의 처음부터 끝까지 시간 순서대로 읽히도록 계산됩니다.',
      },
      {
        q: 'PDF 소책자 만들기는 무료이며 로컬에서 이루어지나요?',
        a: '네, 배치는 문서를 서버로 보내지 않고 브라우저에서 계산되며, 무료이고 제한이 없습니다.',
      },
    ],
    ru: [
      {
        q: 'Как напечатать PDF буклетом, по две страницы на листе?',
        a: 'В режиме «Буклет (для сгибания)» VellumPDF всегда помещает две страницы на сторону и переупорядочивает тетрадь для сгибания посередине (скрепка внакидку) — это единственная раскладка, предлагаемая в этом режиме. Чтобы напечатать больше страниц на листе (4, 6, 8, 9 или 16), используйте режим «Несколько страниц на листе», который размещает страницы в порядке документа, без перестановки для буклетного сгибания.',
      },
      {
        q: 'Соблюдает ли вёрстка буклетом порядок чтения после сгибания?',
        a: 'Да, порядок страниц рассчитан так, чтобы после сгибания и сборки листов чтение оставалось хронологическим от начала до конца документа.',
      },
      {
        q: 'Создание PDF-буклета бесплатное и локальное?',
        a: 'Да, вёрстка вычисляется в вашем браузере, без отправки документа на сервер, бесплатно и без ограничений.',
      },
    ],
    zh: [
      {
        q: '如何把 PDF 打印成小册子，每张纸两页？',
        a: '在“小册子（需折叠）”模式下，VellumPDF 始终每面放两页，并重新排列册子，以便从中间对折（骑马钉）——这是该模式下提供的唯一版式。若要在每张纸上打印更多页（4、6、8、9 或 16 页），请使用“每张纸多页”模式，它会按文档的顺序放置页面，不为小册子的折叠而重新排列。',
      },
      {
        q: '小册子版式在折叠之后，会保持阅读顺序吗？',
        a: '会的，页面的顺序经过计算，使纸张折叠并装订之后，阅读顺序从文档的开头到结尾仍然是连贯的。',
      },
      {
        q: '创建 PDF 小册子是免费的，并且在本地进行吗？',
        a: '是的，版式在您的浏览器中计算，不会把文档发送到服务器，免费，也没有限制。',
      },
    ],
    pl: [
      {
        q: 'Jak wydrukować plik PDF jako broszurę, dwie strony na arkusz?',
        a: 'W trybie „Broszura” VellumPDF zawsze umieszcza dwie strony na stronie arkusza i porządkuje zeszyt pod środkowe złożenie (zszywanie grzbietowe) — to jedyny układ, jaki oferuje ten tryb. Aby wydrukować więcej stron na arkusz (4, 6, 8, 9 lub 16), użyj trybu „Kilka stron na arkuszu”, który umieszcza strony w kolejności dokumentu, bez porządkowania ich pod złożenie broszury.',
      },
      {
        q: 'Czy układ broszury zachowuje kolejność czytania po złożeniu?',
        a: 'Tak, kolejność stron jest obliczana tak, aby po złożeniu i zmontowaniu arkuszy czytanie pozostało chronologiczne od początku do końca dokumentu.',
      },
      {
        q: 'Czy utworzenie broszury PDF jest darmowe i lokalne?',
        a: 'Tak, układ jest obliczany w Twojej przeglądarce, bez wysyłania dokumentu na serwer, za darmo i bez limitu.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF nasıl kitapçık olarak, sayfa başına iki sayfa yazdırılır?',
        a: '«Kitapçık» modunda, VellumPDF her zaman her yüze iki sayfa yerleştirir ve defteri orta katlama için yeniden sıralar (üzerinden zımbalı) — bu modun sunduğu tek düzendir. Sayfa başına daha fazla sayfa yazdırmak için (4, 6, 8, 9 veya 16), belgenin sırasında sayfaları yerleştiren ve kitapçık katlaması için yeniden sıralamayan «Sayfa başına birden çok sayfa» modunu kullanın.',
      },
      {
        q: 'Kitapçık düzeni katlamadan sonra okuma sırasına uyuyor mu?',
        a: 'Evet, sayfaların sırası, yapraklar katlanıp bir araya getirildiğinde okumanın belgenin başından sonuna kronolojik olarak devam etmesi için hesaplanır.',
      },
      {
        q: 'PDF’te bir kitapçık oluşturmak ücretsiz ve yerel mi?',
        a: 'Evet, düzen tarayıcınızda hesaplanır, belgeyi bir sunucuya göndermeden, ücretsiz ve sınırsız olarak.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara mencetak PDF sebagai buklet, dua halaman per lembar?',
        a: 'Dalam mode «Buklet», VellumPDF selalu menempatkan dua halaman per sisi dan menyusun ulang berkas untuk dilipat di tengah (jilid pelana) — ini satu-satunya tata letak yang ditawarkan dalam mode ini. Untuk mencetak lebih banyak halaman per lembar (4, 6, 8, 9, atau 16), gunakan mode «Beberapa halaman per lembar», yang menempatkan halaman sesuai urutan dokumen, tanpa penyusunan ulang untuk lipatan buklet.',
      },
      {
        q: 'Apakah tata letak buklet menghormati urutan baca setelah dilipat?',
        a: 'Ya, urutan halaman dihitung agar setelah lembaran dilipat dan disusun, pembacaan tetap kronologis dari awal hingga akhir dokumen.',
      },
      {
        q: 'Apakah pembuatan buklet PDF gratis dan lokal?',
        a: 'Ya, tata letak dihitung di peramban Anda, tanpa mengirim dokumen ke server, gratis dan tanpa batas.',
      },
    ],
    nl: [
      {
        q: 'Hoe druk ik een pdf af als boekje, met twee pagina’s per vel?',
        a: 'In de modus „Boekje” plaatst VellumPDF altijd twee pagina’s per zijde en herschikt het katern voor een middenvouw (nietjes in de rug) — dit is de enige indeling die deze modus biedt. Wilt u meer pagina’s per vel afdrukken (4, 6, 8, 9 of 16), gebruik dan de modus „Meerdere pagina’s per vel”, die de pagina’s in de volgorde van het document plaatst, zonder ze te herschikken voor een boekjevouw.',
      },
      {
        q: 'Houdt de boekjeslayout rekening met de leesvolgorde na het vouwen?',
        a: 'Ja, de volgorde van de pagina’s wordt zo berekend dat, zodra de vellen zijn gevouwen en samengevoegd, het lezen chronologisch doorloopt van het begin tot het einde van het document.',
      },
      {
        q: 'Is het maken van een boekje-pdf gratis en lokaal?',
        a: 'Ja, de opmaak wordt berekend in uw browser, zonder het document naar een server te sturen, gratis en zonder limiet.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để in một tệp PDF thành sách nhỏ, hai trang mỗi tờ?',
        a: 'Ở chế độ «Sách nhỏ», VellumPDF luôn đặt hai trang trên mỗi mặt giấy và sắp xếp lại tập tài liệu để gấp ở giữa (đóng ghim giữa) — đây là cách sắp xếp duy nhất mà chế độ này cung cấp. Để in nhiều trang hơn trên mỗi tờ (4, 6, 8, 9 hoặc 16), hãy dùng chế độ «Nhiều trang trên một tờ», chế độ này đặt các trang theo đúng thứ tự của tài liệu, không sắp xếp lại để gấp thành sách nhỏ.',
      },
      {
        q: 'Bố cục sách nhỏ có giữ đúng thứ tự đọc sau khi gấp không?',
        a: 'Có, thứ tự các trang được tính toán sao cho một khi các tờ giấy đã được gấp và ghép lại, việc đọc vẫn theo đúng trình tự thời gian từ đầu đến cuối tài liệu.',
      },
      {
        q: 'Việc tạo sách nhỏ PDF có miễn phí và xử lý tại chỗ không?',
        a: 'Có, việc dàn trang được tính toán ngay trong trình duyệt của bạn, không gửi tài liệu lên máy chủ, miễn phí và không giới hạn.',
      },
    ],
  },

  comparer: {
    fr: [
      {
        q: 'Comment comparer deux versions d’un PDF pour voir ce qui a changé ?',
        a: 'Déposez les deux versions du document : VellumPDF signale ce qui a été ajouté, modifié ou supprimé, avec les différences mises en évidence directement sur les pages.',
      },
      {
        q: 'La comparaison fonctionne-t-elle au mot près ou seulement visuellement ?',
        a: 'Les deux modes existent : une comparaison au mot près pour repérer les changements de texte, et une comparaison à l’image près pour les différences de mise en page.',
      },
      {
        q: 'Comparer deux PDF envoie-t-il les deux fichiers sur un serveur ?',
        a: 'Non, les deux documents sont traités dans votre navigateur, sans envoi à un serveur ; l’outil est gratuit et sans limite.',
      },
          {
        q: 'Pourquoi deux lectures, textuelle et visuelle ?',
        a: 'Parce qu’elles répondent à deux questions différentes. Le comparateur de texte fait un différentiel mot à mot et dit CE QUI a changé : un montant, une date, une clause ajoutée. La comparaison visuelle travaille pixel par pixel et montre OÙ ça a changé, y compris là où il n’y a pas de texte — un logo remplacé, une colonne de tableau déplacée, une signature apposée.',
      },
      {
        q: 'La comparaison repère-t-elle un changement dans une image ou un tableau ?',
        a: 'Oui, par la lecture visuelle. Un différentiel purement textuel ne verrait rien si l’on remplace un logo ou si l’on décale une colonne : ces éléments ne contiennent aucun mot. C’est précisément le cas où la comparaison pixel par pixel est irremplaçable.',
      },
      {
        q: 'Peut-on comparer deux documents qui n’ont pas le même nombre de pages ?',
        a: 'Oui. Les pages sont mises en regard dans l’ordre, et celles qui n’ont pas de vis-à-vis apparaissent comme entièrement ajoutées ou entièrement supprimées. C’est le comportement attendu quand une version intercale une annexe.',
      },
      {
        q: 'Peut-on garder une trace des différences ?',
        a: 'Oui : « Exporter le rapport » produit un PDF qui reprend les noms des deux fichiers, la date et le résumé, puis, pour chaque page modifiée, les passages ajoutés en vert et supprimés en rouge barré, avec les deux pages côte à côte et les zones changées surlignées. Il se joint à un courriel ou s’archive avec le dossier.',
      },
    ],
    de: [
      {
        q: 'Wie vergleicht man zwei Versionen eines PDF, um Änderungen zu sehen?',
        a: 'Legen Sie beide Versionen des Dokuments ab: VellumPDF zeigt an, was hinzugefügt, geändert oder entfernt wurde, mit den Unterschieden direkt auf den Seiten hervorgehoben.',
      },
      {
        q: 'Funktioniert der Vergleich wortgenau oder nur rein visuell?',
        a: 'Es gibt beide Modi: einen wortgenauen Vergleich, um Textänderungen zu erkennen, und einen bildgenauen Vergleich für Unterschiede im Layout.',
      },
      {
        q: 'Werden beim Vergleichen zweier PDF beide Dateien an einen Server gesendet?',
        a: 'Nein, beide Dokumente werden in Ihrem Browser verarbeitet, ohne Versand an einen Server; das Werkzeug ist kostenlos und ohne Limit.',
      },
          {
        q: 'Warum zwei Lesarten, textlich und visuell?',
        a: 'Weil sie zwei verschiedene Fragen beantworten. Der Textvergleich bildet einen Wort-für-Wort-Abgleich und sagt, WAS sich geändert hat: ein Betrag, ein Datum, eine ergänzte Klausel. Der visuelle Vergleich arbeitet Pixel für Pixel und zeigt, WO sich etwas geändert hat, auch dort, wo kein Text steht — ein ersetztes Logo, eine verschobene Tabellenspalte, eine hinzugefügte Unterschrift.',
      },
      {
        q: 'Erkennt der Vergleich eine Änderung in einem Bild oder einer Tabelle?',
        a: 'Ja, über die visuelle Lesart. Ein rein textlicher Abgleich sähe nichts, wenn ein Logo ersetzt oder eine Spalte verschoben wird: Diese Elemente enthalten kein einziges Wort. Genau dort ist der Pixelvergleich unersetzlich.',
      },
      {
        q: 'Lassen sich zwei Dokumente mit unterschiedlicher Seitenzahl vergleichen?',
        a: 'Ja. Die Seiten werden der Reihe nach gegenübergestellt, und Seiten ohne Gegenüber erscheinen als vollständig hinzugefügt oder vollständig entfernt. Das ist das erwartete Verhalten, wenn eine Fassung eine Beilage einschiebt.',
      },
      {
        q: 'Lassen sich die Unterschiede festhalten?',
        a: 'Ja: «Bericht exportieren» erzeugt ein PDF mit den Namen der beiden Dateien, dem Datum und der Zusammenfassung, dann für jede geänderte Seite die hinzugefügten Stellen in Grün und die gelöschten rot durchgestrichen, mit beiden Seiten nebeneinander und markierten Änderungen. Es lässt sich einer E-Mail anhängen oder mit dem Dossier ablegen.',
      },
    ],
    it: [
      {
        q: 'Come si confrontano due versioni di un PDF per vedere cosa è cambiato?',
        a: 'Depositi le due versioni del documento: VellumPDF segnala ciò che è stato aggiunto, modificato o eliminato, con le differenze evidenziate direttamente sulle pagine.',
      },
      {
        q: 'Il confronto funziona parola per parola o solo visivamente?',
        a: 'Esistono entrambe le modalità: un confronto parola per parola per individuare i cambiamenti nel testo, e un confronto immagine per immagine per le differenze di impaginazione.',
      },
      {
        q: 'Confrontare due PDF invia entrambi i file a un server?',
        a: 'No, entrambi i documenti vengono trattati nel Suo browser, senza invio a un server; lo strumento è gratuito e senza limiti.',
      },
          {
        q: 'Perché due letture, testuale e visiva?',
        a: 'Perché rispondono a due domande diverse. Il confronto testuale fa un differenziale parola per parola e dice CHE COSA è cambiato: un importo, una data, una clausola aggiunta. Il confronto visivo lavora pixel per pixel e mostra DOVE è cambiato, anche dove non c’è testo — un logo sostituito, una colonna di tabella spostata, una firma apposta.',
      },
      {
        q: 'Il confronto rileva una modifica in un’immagine o in una tabella?',
        a: 'Sì, tramite la lettura visiva. Un differenziale puramente testuale non vedrebbe nulla se si sostituisce un logo o si sposta una colonna: questi elementi non contengono parole. È esattamente il caso in cui il confronto pixel per pixel è insostituibile.',
      },
      {
        q: 'Si possono confrontare due documenti con un numero di pagine diverso?',
        a: 'Sì. Le pagine vengono messe a fronte nell’ordine, e quelle senza corrispondenza appaiono come interamente aggiunte o interamente rimosse. È il comportamento atteso quando una versione inserisce un allegato.',
      },
      {
        q: 'Si può conservare una traccia delle differenze?',
        a: 'Sì: «Esporti il rapporto» produce un PDF con i nomi dei due file, la data e il riepilogo, poi, per ogni pagina modificata, i passaggi aggiunti in verde e quelli eliminati barrati in rosso, con le due pagine affiancate e le zone cambiate evidenziate. Si allega a un’e-mail o si archivia con la pratica.',
      },
    ],
    en: [
      {
        q: 'How do I compare two versions of a PDF to see what changed?',
        a: 'Drop in both versions of the document: VellumPDF reports what was added, changed or deleted, with the differences highlighted directly on the pages.',
      },
      {
        q: 'Does the comparison work word by word, or is it purely visual?',
        a: 'Both modes are available: a word-by-word comparison to spot text changes, and a pixel-by-pixel comparison for layout differences.',
      },
      {
        q: 'Does comparing two PDFs upload both files to a server?',
        a: 'No, both documents are processed in your browser, with nothing sent to a server; the tool is free and unlimited.',
      },
          {
        q: 'Why two readings, textual and visual?',
        a: 'Because they answer two different questions. The text comparison runs a word-by-word diff and tells you WHAT changed: an amount, a date, an added clause. The visual comparison works pixel by pixel and shows WHERE it changed, including where there is no text — a replaced logo, a shifted table column, an added signature.',
      },
      {
        q: 'Does the comparison catch a change inside an image or a table?',
        a: 'Yes, through the visual reading. A purely textual diff would see nothing if a logo is replaced or a column moved: those elements contain no words at all. That is exactly where pixel-by-pixel comparison is irreplaceable.',
      },
      {
        q: 'Can I compare two documents with different page counts?',
        a: 'Yes. Pages are set side by side in order, and pages with no counterpart appear as entirely added or entirely removed. That is the expected behaviour when one version slips in an appendix.',
      },
      {
        q: 'Can I keep a record of the differences?',
        a: 'Yes: “Export the report” produces a PDF with the names of both files, the date and the summary, then, for each changed page, the added passages in green and the deleted ones struck through in red, with both pages side by side and the changed areas highlighted. It can be attached to an email or filed with the case.',
      },
    ],
    es: [
      {
        q: '¿Cómo comparar dos versiones de un PDF para ver qué ha cambiado?',
        a: 'Suelte las dos versiones del documento: VellumPDF señala lo que se ha añadido, modificado o eliminado, con las diferencias resaltadas directamente sobre las páginas.',
      },
      {
        q: '¿La comparación funciona palabra por palabra o solo visualmente?',
        a: 'Existen ambos modos: una comparación palabra por palabra para detectar cambios de texto, y una comparación píxel a píxel para las diferencias de maquetación.',
      },
      {
        q: '¿Comparar dos PDF envía ambos archivos a un servidor?',
        a: 'No, los dos documentos se procesan en su navegador, sin enviarlos a un servidor; la herramienta es gratuita y sin límite.',
      },
      {
        q: '¿Por qué dos lecturas, textual y visual?',
        a: 'Porque responden a dos preguntas distintas. El comparador de texto hace un diferencial palabra por palabra y dice QUÉ ha cambiado: un importe, una fecha, una cláusula añadida. La comparación visual trabaja píxel a píxel y muestra DÓNDE ha cambiado, incluso donde no hay texto — un logotipo sustituido, una columna de tabla desplazada, una firma añadida.',
      },
      {
        q: '¿La comparación detecta un cambio dentro de una imagen o una tabla?',
        a: 'Sí, mediante la lectura visual. Un diferencial puramente textual no vería nada si se sustituye un logotipo o se desplaza una columna: esos elementos no contienen ninguna palabra. Es precisamente ahí donde la comparación píxel a píxel resulta insustituible.',
      },
      {
        q: '¿Se pueden comparar dos documentos con distinto número de páginas?',
        a: 'Sí. Las páginas se emparejan en orden, y las que no tienen contrapartida aparecen como totalmente añadidas o totalmente eliminadas. Es el comportamiento esperado cuando una versión inserta un anexo.',
      },
      {
        q: '¿Se puede guardar constancia de las diferencias?',
        a: 'Sí: «Exportar el informe» genera un PDF con los nombres de los dos archivos, la fecha y el resumen y, para cada página modificada, los pasajes añadidos en verde y los eliminados tachados en rojo, con las dos páginas lado a lado y las zonas cambiadas resaltadas. Se adjunta a un correo o se archiva con el expediente.',
      },
    ],
    pt: [
      {
        q: 'Como comparar duas versões de um PDF para ver o que mudou?',
        a: 'Solte as duas versões do documento: o VellumPDF aponta o que foi acrescentado, alterado ou removido, com as diferenças destacadas diretamente nas páginas.',
      },
      {
        q: 'A comparação funciona palavra por palavra ou só visualmente?',
        a: 'Existem os dois modos: uma comparação palavra por palavra para detectar mudanças de texto, e uma comparação pixel a pixel para as diferenças de diagramação.',
      },
      {
        q: 'Comparar dois PDF envia os dois arquivos a um servidor?',
        a: 'Não, os dois documentos são processados no seu navegador, sem envio a um servidor; a ferramenta é gratuita e sem limite.',
      },
      {
        q: 'Por que duas leituras, textual e visual?',
        a: 'Porque respondem a duas perguntas diferentes. O comparador de texto faz uma diferença palavra por palavra e diz O QUE mudou: um valor, uma data, uma cláusula acrescentada. A comparação visual trabalha pixel a pixel e mostra ONDE mudou, mesmo onde não há texto — um logotipo substituído, uma coluna de tabela deslocada, uma assinatura acrescentada.',
      },
      {
        q: 'A comparação detecta uma mudança dentro de uma imagem ou de uma tabela?',
        a: 'Sim, pela leitura visual. Uma diferença puramente textual não veria nada se um logotipo fosse substituído ou uma coluna deslocada: esses elementos não contêm nenhuma palavra. É justamente aí que a comparação pixel a pixel se torna insubstituível.',
      },
      {
        q: 'Dá para comparar dois documentos com número de páginas diferente?',
        a: 'Sim. As páginas são pareadas na ordem, e as que não têm correspondente aparecem como totalmente acrescentadas ou totalmente removidas. É o comportamento esperado quando uma versão insere um anexo.',
      },
      {
        q: 'É possível guardar um registro das diferenças?',
        a: 'Sim: «Exportar o relatório» gera um PDF com os nomes dos dois arquivos, a data e o resumo e, para cada página modificada, os trechos acrescentados em verde e os removidos riscados em vermelho, com as duas páginas lado a lado e as áreas alteradas destacadas. Ele pode ser anexado a um e-mail ou arquivado com o processo.',
      },
    ],
    hi: [
      {
        q: 'PDF के दो संस्करणों की तुलना करके कैसे देखें कि क्या बदला?',
        a: 'दस्तावेज़ के दोनों संस्करण छोड़ें: VellumPDF बताता है कि क्या जोड़ा गया, बदला गया या हटाया गया, और फ़र्क़ सीधे पृष्ठों पर उभारे जाते हैं।',
      },
      {
        q: 'क्या तुलना शब्द-दर-शब्द होती है या सिर्फ़ दृश्य रूप से?',
        a: 'दोनों मोड मौजूद हैं: टेक्स्ट के बदलाव पकड़ने के लिए शब्द-दर-शब्द तुलना, और लेआउट के फ़र्क़ के लिए इमेज के स्तर की तुलना।',
      },
      {
        q: 'क्या दो PDF की तुलना करने पर दोनों फ़ाइलें किसी सर्वर पर जाती हैं?',
        a: 'नहीं, दोनों दस्तावेज़ आपके ब्राउज़र में संसाधित होते हैं, किसी सर्वर को भेजे बिना; टूल मुफ़्त है और बिना सीमा के।',
      },
      {
        q: 'दो तरह की तुलना, टेक्स्ट वाली और दृश्य वाली, क्यों?',
        a: 'क्योंकि वे दो अलग सवालों का जवाब देती हैं। टेक्स्ट तुलनाकार शब्द-दर-शब्द अंतर निकालता है और बताता है कि क्या बदला: कोई राशि, कोई तारीख़, जोड़ी गई कोई धारा। दृश्य तुलना पिक्सेल-दर-पिक्सेल काम करती है और दिखाती है कि बदलाव कहाँ हुआ, उन जगहों पर भी जहाँ कोई टेक्स्ट नहीं है — बदला हुआ लोगो, खिसका हुआ तालिका-स्तंभ, लगाया गया हस्ताक्षर।',
      },
      {
        q: 'क्या तुलना किसी इमेज या तालिका में हुआ बदलाव पकड़ती है?',
        a: 'हाँ, दृश्य पाठ के ज़रिए। सिर्फ़ टेक्स्ट का अंतर कुछ नहीं देखता अगर लोगो बदल दिया जाए या कोई स्तंभ खिसका दिया जाए: इन तत्वों में कोई शब्द होता ही नहीं। ठीक यही वह मामला है जहाँ पिक्सेल-दर-पिक्सेल तुलना का कोई विकल्प नहीं।',
      },
      {
        q: 'क्या ऐसे दो दस्तावेज़ों की तुलना हो सकती है जिनमें पृष्ठों की संख्या बराबर नहीं?',
        a: 'हाँ। पृष्ठ क्रम से आमने-सामने रखे जाते हैं, और जिनका कोई जोड़ीदार नहीं होता वे पूरी तरह जोड़े गए या पूरी तरह हटाए गए दिखते हैं। जब किसी संस्करण में बीच में कोई परिशिष्ट आ जाए तो अपेक्षित व्यवहार यही है।',
      },
      {
        q: 'क्या अंतरों का रिकॉर्ड रखा जा सकता है?',
        a: 'हाँ: “रिपोर्ट एक्सपोर्ट करें” एक PDF बनाता है जिसमें दोनों फ़ाइलों के नाम, तारीख़ और सार होते हैं, फिर हर बदले पृष्ठ के लिए जोड़े गए अंश हरे में और हटाए गए अंश कटे हुए लाल में, दोनों पृष्ठ अगल-बगल और बदले हुए हिस्से उभरे हुए। इसे ईमेल के साथ जोड़ा या फ़ाइल के साथ संग्रहित किया जा सकता है।',
      },
    ],
    ar: [
      {
        q: 'كيف أقارن نسختين من ملف PDF لأرى ما تغيّر؟',
        a: 'أفلت نسختي المستند: يبيّن VellumPDF ما أُضيف أو عُدّل أو حُذف، مع إبراز الفروق مباشرة على الصفحات.',
      },
      {
        q: 'هل تعمل المقارنة كلمة بكلمة أم بصريًا فقط؟',
        a: 'يوجد الوضعان: مقارنة كلمة بكلمة لرصد تغييرات النص، ومقارنة صورة بصورة للفروق في التنسيق.',
      },
      {
        q: 'هل تؤدي مقارنة ملفي PDF إلى إرسال الملفين إلى خادم؟',
        a: 'لا، يُعالَج المستندان داخل متصفحك، دون إرسال إلى خادم؛ والأداة مجانية وبلا حد.',
      },
      {
        q: 'لماذا قراءتان، نصية وبصرية؟',
        a: 'لأنهما تجيبان عن سؤالين مختلفين. فمقارنة النص تجري فرقًا كلمة بكلمة وتقول ما الذي تغيّر: مبلغ أو تاريخ أو بند أُضيف. أما المقارنة البصرية فتعمل بكسلًا ببكسل وتبيّن أين تغيّر، بما في ذلك حيث لا يوجد نص — شعار استُبدل أو عمود جدول نُقل أو توقيع وُضع.',
      },
      {
        q: 'هل ترصد المقارنة تغييرًا في صورة أو جدول؟',
        a: 'نعم، بالقراءة البصرية. فالفرق النصي المحض لن يرى شيئًا إذا استُبدل شعار أو أُزيح عمود: فهذه العناصر لا تحتوي على أي كلمة. وهذه بالضبط الحالة التي لا بديل فيها عن المقارنة بكسلًا ببكسل.',
      },
      {
        q: 'هل يمكن مقارنة مستندين لا يملكان العدد نفسه من الصفحات؟',
        a: 'نعم. تُوضع الصفحات متقابلة بالترتيب، وتظهر الصفحات التي لا نظير لها كمضافة بالكامل أو محذوفة بالكامل. وهذا هو السلوك المتوقع حين تُدرج نسخة ملحقًا بين الصفحات.',
      },
      {
        q: 'هل يمكن الاحتفاظ بأثر للفروق؟',
        a: 'نعم: ينتج «تصدير التقرير» ملف PDF يضم اسمي الملفين والتاريخ والملخص، ثم، لكل صفحة معدّلة، المقاطع المضافة بالأخضر والمحذوفة بالأحمر المشطوب، مع الصفحتين جنبًا إلى جنب والمناطق المتغيّرة مظلّلة. ويُرفق برسالة بريد إلكتروني أو يُؤرشف مع الملف.',
      },
    ],
    th: [
      {
        q: 'เปรียบเทียบสองเวอร์ชันของ PDF เพื่อดูว่าอะไรเปลี่ยนไปได้อย่างไร',
        a: 'วางทั้งสองเวอร์ชันของเอกสาร VellumPDF จะแจ้งสิ่งที่ถูกเพิ่ม แก้ไข หรือลบ พร้อมไฮไลต์ความแตกต่างบนหน้าโดยตรง',
      },
      {
        q: 'การเปรียบเทียบทำถึงระดับคำหรือเพียงทางสายตา',
        a: 'มีทั้งสองโหมด การเปรียบเทียบระดับคำเพื่อหาการเปลี่ยนแปลงของข้อความ และการเปรียบเทียบระดับภาพสำหรับความแตกต่างของเลย์เอาต์',
      },
      {
        q: 'การเปรียบเทียบ PDF สองไฟล์ส่งทั้งสองไฟล์ไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ เอกสารทั้งสองถูกประมวลผลในเบราว์เซอร์ของคุณ โดยไม่ส่งไปยังเซิร์ฟเวอร์ เครื่องมือฟรีและไม่จำกัด',
      },
      {
        q: 'ทำไมจึงมีสองการอ่าน คือข้อความและภาพ',
        a: 'เพราะตอบคำถามสองข้อที่ต่างกัน ตัวเปรียบเทียบข้อความทำส่วนต่างทีละคำและบอกว่าอะไรเปลี่ยนไป เช่น จำนวนเงิน วันที่ ข้อที่เพิ่มเข้ามา การเปรียบเทียบด้วยภาพทำงานทีละพิกเซลและแสดงว่าเปลี่ยนที่ตรงไหน รวมถึงตรงที่ไม่มีข้อความ เช่น โลโก้ที่ถูกแทนที่ คอลัมน์ของตารางที่ถูกย้าย ลายเซ็นที่เพิ่มเข้ามา',
      },
      {
        q: 'การเปรียบเทียบตรวจพบการเปลี่ยนแปลงในรูปภาพหรือตารางหรือไม่',
        a: 'ตรวจพบ ด้วยการอ่านทางสายตา ส่วนต่างของข้อความล้วนจะไม่เห็นอะไรหากเปลี่ยนโลโก้หรือเลื่อนคอลัมน์ เพราะองค์ประกอบเหล่านี้ไม่มีคำเลย นี่คือกรณีที่การเปรียบเทียบทีละพิกเซลขาดไม่ได้',
      },
      {
        q: 'เปรียบเทียบเอกสารที่มีจำนวนหน้าไม่เท่ากันได้หรือไม่',
        a: 'ได้ หน้าถูกจัดคู่กันตามลำดับ และหน้าที่ไม่มีคู่จะปรากฏเป็นหน้าที่เพิ่มทั้งหมดหรือถูกลบทั้งหมด เป็นพฤติกรรมที่คาดหวังเมื่อเวอร์ชันหนึ่งแทรกภาคผนวก',
      },
      {
        q: 'เก็บร่องรอยของความแตกต่างไว้ได้หรือไม่',
        a: 'ได้ “ส่งออกรายงาน” สร้าง PDF ที่มีชื่อของไฟล์ทั้งสอง วันที่ และสรุป จากนั้นสำหรับแต่ละหน้าที่แก้ไข ข้อความที่เพิ่มเป็นสีเขียวและที่ลบเป็นสีแดงขีดฆ่า พร้อมสองหน้าเคียงข้างกันและไฮไลต์พื้นที่ที่เปลี่ยนไป แนบอีเมลหรือเก็บถาวรพร้อมแฟ้มได้',
      },
    ],
    ja: [
      {
        q: '2つのバージョンのPDFを比較して、何が変わったかを見るには？',
        a: 'ドキュメントの2つのバージョンをドロップします。VellumPDFは、追加された、変更された、削除された箇所を示し、その違いを、ページ上で直接強調します。',
      },
      {
        q: '比較は、単語ごとに行われますか、それとも見た目だけですか？',
        a: '両方のモードがあります。テキストの変更を見つける、単語ごとの比較と、レイアウトの違いを見つける、ピクセル単位の比較です。',
      },
      {
        q: '2つのPDFを比較すると、2つのファイルがサーバーに送られますか？',
        a: 'いいえ。2つのドキュメントは、お使いのブラウザー内で処理され、サーバーには送信されません。ツールは無料で、制限もありません。',
      },
      {
        q: 'なぜ、テキストと見た目の、2通りの読み取りがあるのですか？',
        a: '2つの異なる問いに答えるためです。テキストの比較は、単語ごとの差分を取り、何が変わったかを示します。金額、日付、追加された条項などです。見た目の比較は、ピクセル単位で行われ、どこが変わったかを、テキストのない場所でも示します。差し替えられたロゴ、ずれた表の列、追加された署名などです。',
      },
      {
        q: '画像や表の中の変更も、検出されますか？',
        a: 'はい。見た目の読み取りによって検出されます。純粋にテキストだけの差分では、ロゴが差し替えられたり、列がずれたりしても、何も見えません。それらの要素には、言葉が含まれないからです。まさにそこで、ピクセル単位の比較が、替えのきかないものになります。',
      },
      {
        q: 'ページ数の違う2つのドキュメントを、比較できますか？',
        a: 'はい。ページは順番に対応づけられ、対応のないページは、完全に追加された、または完全に削除されたものとして表示されます。一方のバージョンが付録を挿入したときの、期待どおりの動作です。',
      },
      {
        q: '違いの記録を、残せますか？',
        a: 'はい。「レポートを書き出す」は、2つのファイルの名前、日付、概要を含むPDFを作成します。変更されたページごとに、追加された部分は緑、削除された部分は赤の取り消し線で示され、2つのページが並べて表示され、変更された範囲が強調されます。メールに添付したり、案件の書類と一緒に保管したりできます。',
      },
    ],
    uk: [
      {
        q: 'Як порівняти дві версії PDF, щоб побачити, що змінилося?',
        a: 'Перетягніть обидві версії документа: VellumPDF позначає, що додано, змінено чи видалено, із відмінностями, виділеними безпосередньо на сторінках.',
      },
      {
        q: 'Чи порівняння працює з точністю до слова чи лише візуально?',
        a: 'Існують обидва режими: порівняння з точністю до слова, щоб помітити зміни тексту, і порівняння з точністю до зображення для відмінностей верстки.',
      },
      {
        q: 'Чи порівняння двох PDF надсилає обидва файли на сервер?',
        a: 'Ні, обидва документи обробляються у Вашому браузері, без надсилання на сервер; інструмент безкоштовний і без обмежень.',
      },
      {
        q: 'Навіщо два читання, текстове й візуальне?',
        a: 'Тому що вони відповідають на два різні запитання. Текстовий порівнювач виконує порівняння слово за словом і каже, ЩО змінилося: суму, дату, додане застереження. Візуальне порівняння працює піксель за пікселем і показує, ДЕ це змінилося, зокрема там, де немає тексту: замінений логотип, зсунутий стовпець таблиці, поставлений підпис.',
      },
      {
        q: 'Чи порівняння помічає зміну в зображенні чи таблиці?',
        a: 'Так, завдяки візуальному читанню. Суто текстове порівняння нічого б не побачило, якби замінили логотип чи зсунули стовпець: ці елементи не містять жодного слова. Саме у такому випадку порівняння піксель за пікселем незамінне.',
      },
      {
        q: 'Чи можна порівняти два документи з різною кількістю сторінок?',
        a: 'Так. Сторінки зіставляються по порядку, а ті, що не мають пари, зʼявляються як цілком додані чи цілком видалені. Це очікувана поведінка, коли в одній версії вставлено додаток.',
      },
      {
        q: 'Чи можна зберегти слід відмінностей?',
        a: 'Так: «Експортувати звіт» створює PDF, що містить імена двох файлів, дату та підсумок, а потім для кожної зміненої сторінки фрагменти, додані зеленим і видалені червоним закресленим, із двома сторінками поруч і виділеними зміненими ділянками. Його можна додати до листа чи заархівувати разом із досьє.',
      },
    ],
    ko: [
      {
        q: '두 버전의 PDF를 비교하여 무엇이 바뀌었는지 확인하려면 어떻게 하나요?',
        a: '문서의 두 버전을 놓으세요. VellumPDF가 추가, 변경, 삭제된 부분을 페이지에 바로 차이를 강조하여 알려 줍니다.',
      },
      {
        q: '비교는 단어 단위로 하나요, 시각적으로만 하나요?',
        a: '두 가지 모드가 있습니다. 텍스트 변경을 감지하는 단어 단위 비교와, 레이아웃 차이를 보는 픽셀 단위 비교입니다.',
      },
      {
        q: 'PDF 두 개를 비교하면 두 파일이 서버로 전송되나요?',
        a: '아니요, 두 문서는 모두 브라우저에서 처리되며 서버로 전송되지 않습니다. 도구는 무료이고 제한이 없습니다.',
      },
      {
        q: '텍스트와 시각, 왜 두 가지 방식으로 읽나요?',
        a: '서로 다른 두 질문에 답하기 때문입니다. 텍스트 비교는 단어 단위의 차이를 계산하여 무엇이 바뀌었는지, 즉 금액, 날짜, 추가된 조항을 알려 줍니다. 시각 비교는 픽셀 단위로 작동하여 텍스트가 없는 곳에서도 어디가 바뀌었는지, 즉 교체된 로고, 밀려난 표의 열, 추가된 서명을 보여 줍니다.',
      },
      {
        q: '이미지나 표 안에서 일어난 변경도 감지하나요?',
        a: '네, 시각 비교로 감지합니다. 순수한 텍스트 비교로는 로고가 교체되거나 열이 밀려나도 아무것도 보이지 않습니다. 그런 요소에는 단어가 들어 있지 않기 때문입니다. 바로 그런 경우에 픽셀 단위 비교가 대체할 수 없는 역할을 합니다.',
      },
      {
        q: '페이지 수가 다른 두 문서도 비교할 수 있나요?',
        a: '네. 페이지는 순서대로 짝지어지며, 짝이 없는 페이지는 완전히 추가되었거나 완전히 삭제된 것으로 표시됩니다. 한 버전에 부록이 끼어든 경우 예상되는 동작입니다.',
      },
      {
        q: '차이점의 기록을 남길 수 있나요?',
        a: '네. 「보고서 내보내기」는 두 파일의 이름, 날짜, 요약이 들어 있는 PDF를 만들며, 수정된 각 페이지에는 추가된 부분이 초록색으로, 삭제된 부분이 빨간 취소선으로 표시되고, 두 페이지가 나란히 놓이며 바뀐 영역이 강조됩니다. 이메일에 첨부하거나 서류와 함께 보관할 수 있습니다.',
      },
    ],
    ru: [
      {
        q: 'Как сравнить две версии PDF, чтобы увидеть, что изменилось?',
        a: 'Перетащите обе версии документа: VellumPDF покажет, что добавлено, изменено или удалено, с различиями, выделенными прямо на страницах.',
      },
      {
        q: 'Работает ли сравнение с точностью до слова или только визуально?',
        a: 'Есть оба режима: сравнение с точностью до слова, чтобы найти изменения текста, и сравнение с точностью до изображения для различий в вёрстке.',
      },
      {
        q: 'Отправляет ли сравнение двух PDF оба файла на сервер?',
        a: 'Нет, оба документа обрабатываются в вашем браузере, без отправки на сервер; инструмент бесплатный и без ограничений.',
      },
      {
        q: 'Зачем два вида чтения — текстовое и визуальное?',
        a: 'Потому что они отвечают на два разных вопроса. Сравнение текста делает пословное различие и говорит, ЧТО изменилось: сумма, дата, добавленный пункт. Визуальное сравнение работает попиксельно и показывает, ГДЕ это изменилось, в том числе там, где нет текста: заменённый логотип, сдвинутый столбец таблицы, поставленная подпись.',
      },
      {
        q: 'Находит ли сравнение изменение в изображении или таблице?',
        a: 'Да, с помощью визуального чтения. Чисто текстовое сравнение ничего бы не увидело, если заменить логотип или сдвинуть столбец: в этих элементах нет ни одного слова. Именно в таком случае попиксельное сравнение незаменимо.',
      },
      {
        q: 'Можно ли сравнить два документа с разным числом страниц?',
        a: 'Да. Страницы сопоставляются по порядку, а те, у которых нет пары, показываются как полностью добавленные или полностью удалённые. Именно такого поведения ждёшь, когда в одной версии вставлено приложение.',
      },
      {
        q: 'Можно ли сохранить след различий?',
        a: 'Да: «Экспортировать отчёт» создаёт PDF, в котором указаны имена двух файлов, дата и краткая сводка, а затем для каждой изменённой страницы — добавленные фрагменты зелёным и удалённые красным зачёркнутым, с двумя страницами рядом и выделенными изменёнными областями. Его можно приложить к письму или заархивировать вместе с делом.',
      },
    ],
    zh: [
      {
        q: '如何对比 PDF 的两个版本，看看有什么变化？',
        a: '放入文档的两个版本：VellumPDF 会指出哪些内容被新增、修改或删除，差异会直接在页面上突出显示。',
      },
      {
        q: '对比是精确到每个词，还是只做视觉对比？',
        a: '两种模式都有：精确到每个词的对比，用来发现文字的变化，以及精确到每个画面的对比，用来发现版式的差异。',
      },
      {
        q: '对比两个 PDF，会把这两个文件发送到服务器吗？',
        a: '不会，这两个文档都在您的浏览器中处理，不发送到服务器；这个工具免费，也没有限制。',
      },
      {
        q: '为什么有文字和视觉两种阅读方式？',
        a: '因为它们回答的是两个不同的问题。文字对比器做逐词的差异比对，说明变了什么：一个金额、一个日期、一项新增的条款。视觉对比则逐像素进行，显示在哪里变了，包括没有文字的地方——换掉的徽标、挪动的表格列、加上的签名。',
      },
      {
        q: '对比能发现图片或表格中的变化吗？',
        a: '能，通过视觉阅读。纯文字的差异比对，对于换掉徽标，或者挪动一列，什么也看不到：这些元素不含任何词。这恰恰是逐像素对比不可替代的情形。',
      },
      {
        q: '可以对比页数不同的两个文档吗？',
        a: '可以。页面会按顺序相互对照，没有对应页的页面，会显示为完全新增或完全删除。当某个版本插入了一份附录时，这正是预期的行为。',
      },
      {
        q: '可以保留这些差异的记录吗？',
        a: '可以：“导出报告”会生成一个 PDF，其中包含两个文件的名称、日期和摘要，然后对每一个被修改的页面，用绿色标出新增的内容，用带删除线的红色标出删除的内容，两页并排显示，并高亮变化的区域。它可以附在电子邮件中，或随案卷归档。',
      },
    ],
    pl: [
      {
        q: 'Jak porównać dwie wersje pliku PDF, aby zobaczyć, co się zmieniło?',
        a: 'Upuść obie wersje dokumentu: VellumPDF wskazuje, co zostało dodane, zmienione lub usunięte, z różnicami wyróżnionymi bezpośrednio na stronach.',
      },
      {
        q: 'Czy porównanie działa słowo po słowie, czy tylko wizualnie?',
        a: 'Istnieją oba tryby: porównanie słowo po słowie do wykrywania zmian tekstu oraz porównanie piksel po pikselu dla różnic w układzie.',
      },
      {
        q: 'Czy porównywanie dwóch plików PDF wysyła oba pliki na serwer?',
        a: 'Nie, oba dokumenty są przetwarzane w Twojej przeglądarce, bez wysyłania na serwer; narzędzie jest darmowe i bez limitu.',
      },
      {
        q: 'Dlaczego dwa odczyty, tekstowy i wizualny?',
        a: 'Ponieważ odpowiadają na dwa różne pytania. Porównanie tekstowe robi różnicę słowo po słowie i mówi, CO się zmieniło: wartość, data, dodana klauzula. Porównanie wizualne działa piksel po pikselu i pokazuje, GDZIE się zmieniło, nawet tam, gdzie nie ma tekstu — zastąpione logo, przesunięta kolumna tabeli, dodany podpis.',
      },
      {
        q: 'Czy porównanie wykrywa zmianę wewnątrz obrazu lub tabeli?',
        a: 'Tak, dzięki odczytowi wizualnemu. Czysto tekstowe porównanie niczego by nie zobaczyło, gdyby logo zostało zastąpione albo kolumna przesunięta: te elementy nie zawierają żadnego słowa. Właśnie tam porównanie piksel po pikselu staje się niezastąpione.',
      },
      {
        q: 'Czy można porównać dwa dokumenty o różnej liczbie stron?',
        a: 'Tak. Strony są parowane w kolejności, a te bez odpowiednika pojawiają się jako całkowicie dodane albo całkowicie usunięte. To oczekiwane zachowanie, gdy wersja wstawia załącznik.',
      },
      {
        q: 'Czy można zachować zapis różnic?',
        a: 'Tak: „Eksportuj raport” tworzy plik PDF z nazwami obu plików, datą i podsumowaniem oraz, dla każdej zmienionej strony, dodanymi fragmentami na zielono i usuniętymi przekreślonymi na czerwono, z obiema stronami obok siebie i wyróżnionymi zmienionymi obszarami. Można go dołączyć do e-maila albo zarchiwizować razem ze sprawą.',
      },
    ],
    tr: [
      {
        q: 'Neyin değiştiğini görmek için bir PDF’in iki sürümü nasıl karşılaştırılır?',
        a: 'Belgenin her iki sürümünü bırakın: VellumPDF eklenen, değiştirilen veya kaldırılanı, farklar doğrudan sayfalarda vurgulanmış olarak gösterir.',
      },
      {
        q: 'Karşılaştırma kelime kelime mi yoksa yalnızca görsel olarak mı çalışır?',
        a: 'İki mod da vardır: metin değişikliklerini tespit etmek için kelime kelime bir karşılaştırma, ve düzen farkları için piksel piksel bir karşılaştırma.',
      },
      {
        q: 'İki PDF’i karşılaştırmak her iki dosyayı da bir sunucuya mı gönderiyor?',
        a: 'Hayır, her iki belge de tarayıcınızda işlenir, bir sunucuya gönderim olmadan; araç ücretsizdir ve sınırsızdır.',
      },
      {
        q: 'Neden iki okuma, metinsel ve görsel?',
        a: 'Çünkü iki farklı soruya yanıt verirler. Metin karşılaştırıcısı kelime kelime bir fark yapar ve NENİN değiştiğini söyler: bir değer, bir tarih, eklenen bir madde. Görsel karşılaştırma piksel piksel çalışır ve metnin olmadığı yerlerde bile NEREDE değiştiğini gösterir — değiştirilmiş bir logo, kaymış bir tablo sütunu, eklenmiş bir imza.',
      },
      {
        q: 'Karşılaştırma bir görsel veya bir tablo içindeki bir değişikliği tespit ediyor mu?',
        a: 'Evet, görsel okuma sayesinde. Saf metinsel bir fark, bir logo değiştirilse veya bir sütun kaydırılsa hiçbir şey göremezdi: bu öğeler hiçbir kelime içermez. Piksel piksel karşılaştırmanın vazgeçilmez hale geldiği tam olarak burasıdır.',
      },
      {
        q: 'Farklı sayfa sayısına sahip iki belge karşılaştırılabilir mi?',
        a: 'Evet. Sayfalar sırayla eşleştirilir, ve karşılığı olmayanlar tamamen eklenmiş veya tamamen kaldırılmış olarak görünür. Bir sürüm bir ek eklediğinde beklenen davranış budur.',
      },
      {
        q: 'Farkların bir kaydı tutulabilir mi?',
        a: 'Evet: «Raporu dışa aktar», iki dosyanın adlarını, tarihi ve özeti, ve değiştirilen her sayfa için yeşille eklenen ve kırmızıyla üzeri çizili kaldırılan bölümleri içeren bir PDF oluşturur, iki sayfa yan yana ve değişen alanlar vurgulanmış olarak. Bir e-postaya eklenebilir veya dosyayla birlikte arşivlenebilir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara membandingkan dua versi PDF untuk melihat apa yang berubah?',
        a: 'Unggah kedua versi dokumen: VellumPDF menandai apa yang ditambahkan, diubah, atau dihapus, dengan perbedaan yang disorot langsung pada halaman.',
      },
      {
        q: 'Apakah perbandingan berfungsi kata demi kata atau hanya secara visual?',
        a: 'Keduanya tersedia: perbandingan kata demi kata untuk mendeteksi perubahan teks, dan perbandingan gambar demi gambar untuk perbedaan tata letak.',
      },
      {
        q: 'Apakah membandingkan dua PDF mengirim kedua berkas ke server?',
        a: 'Tidak, kedua dokumen diproses di peramban Anda, tanpa dikirim ke server; alat ini gratis dan tanpa batas.',
      },
      {
        q: 'Mengapa ada dua metode pembacaan, tekstual dan visual?',
        a: 'Karena keduanya menjawab dua pertanyaan berbeda. Pembanding teks melakukan perbedaan kata demi kata dan menunjukkan APA yang berubah: jumlah, tanggal, klausul yang ditambahkan. Perbandingan visual bekerja piksel demi piksel dan menunjukkan DI MANA perubahan terjadi, termasuk pada bagian tanpa teks — logo yang diganti, kolom tabel yang dipindahkan, tanda tangan yang dibubuhkan.',
      },
      {
        q: 'Apakah perbandingan mendeteksi perubahan pada gambar atau tabel?',
        a: 'Ya, melalui pembacaan visual. Perbedaan yang murni tekstual tidak akan melihat apa pun jika logo diganti atau kolom digeser: elemen-elemen ini tidak mengandung kata apa pun. Inilah tepatnya kasus di mana perbandingan piksel demi piksel tak tergantikan.',
      },
      {
        q: 'Bisakah dua dokumen dengan jumlah halaman berbeda dibandingkan?',
        a: 'Bisa. Halaman disejajarkan sesuai urutan, dan yang tidak memiliki pasangan muncul sebagai sepenuhnya ditambahkan atau sepenuhnya dihapus. Ini perilaku yang diharapkan ketika suatu versi menyisipkan lampiran.',
      },
      {
        q: 'Bisakah jejak perbedaan disimpan?',
        a: 'Bisa: «Ekspor laporan» menghasilkan PDF yang mencantumkan nama kedua berkas, tanggal, dan ringkasan, lalu, untuk setiap halaman yang diubah, bagian yang ditambahkan berwarna hijau dan yang dihapus dengan coretan merah, dengan kedua halaman berdampingan dan area yang berubah disorot. Laporan ini dapat dilampirkan ke e-mail atau diarsipkan bersama berkas.',
      },
    ],
    nl: [
      {
        q: 'Hoe vergelijk ik twee versies van een pdf om te zien wat er is veranderd?',
        a: 'Sleep de twee versies van het document naar de tool: VellumPDF geeft aan wat er is toegevoegd, gewijzigd of verwijderd, met de verschillen rechtstreeks gemarkeerd op de pagina’s.',
      },
      {
        q: 'Werkt de vergelijking woord voor woord of alleen visueel?',
        a: 'Er zijn twee modi: een woord-voor-woordvergelijking om tekstwijzigingen op te sporen, en een pixel-voor-pixelvergelijking voor verschillen in de opmaak.',
      },
      {
        q: 'Verstuurt het vergelijken van twee pdf’s beide bestanden naar een server?',
        a: 'Nee, beide documenten worden verwerkt in uw browser, zonder verzending naar een server; de tool is gratis en zonder limiet.',
      },
      {
        q: 'Waarom twee soorten analyse, tekstueel en visueel?',
        a: 'Omdat ze twee verschillende vragen beantwoorden. De tekstvergelijking maakt een woord-voor-woordverschil en laat zien WAT er is veranderd: een waarde, een datum, een toegevoegde clausule. De visuele vergelijking werkt pixel voor pixel en toont WAAR er iets is veranderd, zelfs waar geen tekst staat — een vervangen logo, een verschoven tabelkolom, een toegevoegde handtekening.',
      },
      {
        q: 'Detecteert de vergelijking een wijziging binnen een afbeelding of een tabel?',
        a: 'Ja, via de visuele analyse. Een puur tekstueel verschil zou niets zien als een logo werd vervangen of een kolom werd verschoven: die elementen bevatten geen enkel woord. Precies daar wordt de pixel-voor-pixelvergelijking onmisbaar.',
      },
      {
        q: 'Kan ik twee documenten met een verschillend aantal pagina’s vergelijken?',
        a: 'Ja. De pagina’s worden op volgorde gekoppeld, en de pagina’s zonder tegenhanger worden weergegeven als volledig toegevoegd of volledig verwijderd. Dat is het verwachte gedrag wanneer een versie een bijlage toevoegt.',
      },
      {
        q: 'Kan ik een overzicht van de verschillen bewaren?',
        a: 'Ja: „Rapport exporteren” genereert een pdf met de namen van beide bestanden, de datum en de samenvatting, en voor elke gewijzigde pagina de toegevoegde fragmenten in groen en de verwijderde fragmenten doorgestreept in rood, met beide pagina’s naast elkaar en de gewijzigde gebieden gemarkeerd. Deze kan aan een e-mail worden bijgevoegd of bij het dossier worden gearchiveerd.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để so sánh hai phiên bản của một tệp PDF để xem điều gì đã thay đổi?',
        a: 'Thả cả hai phiên bản của tài liệu vào: VellumPDF sẽ báo cáo những gì đã được thêm, thay đổi hoặc xóa, với các khác biệt được làm nổi bật trực tiếp trên các trang.',
      },
      {
        q: 'Việc so sánh hoạt động theo từng chữ, hay chỉ mang tính trực quan?',
        a: 'Cả hai chế độ đều có: so sánh từng chữ để phát hiện thay đổi văn bản, và so sánh từng điểm ảnh cho các khác biệt về bố cục.',
      },
      {
        q: 'Việc so sánh hai tệp PDF có gửi cả hai tệp lên máy chủ không?',
        a: 'Không, cả hai tài liệu đều được xử lý trong trình duyệt của bạn, không có gì được gửi đến máy chủ; công cụ này miễn phí và không giới hạn.',
      },
      {
        q: 'Vì sao lại có hai kiểu đọc, theo văn bản và theo hình ảnh?',
        a: 'Vì chúng trả lời hai câu hỏi khác nhau. So sánh văn bản thực hiện đối chiếu từng chữ và cho biết ĐIỀU GÌ đã thay đổi: một số tiền, một ngày tháng, một điều khoản được thêm vào. So sánh hình ảnh làm việc theo từng điểm ảnh và cho biết thay đổi ở ĐÂU, kể cả những nơi không có văn bản — một logo được thay thế, một cột bảng bị dịch chuyển, một chữ ký được thêm vào.',
      },
      {
        q: 'Việc so sánh có phát hiện được thay đổi bên trong một hình ảnh hay một bảng không?',
        a: 'Có, nhờ vào kiểu đọc hình ảnh. Một phép so sánh thuần văn bản sẽ không thấy gì cả nếu một logo bị thay thế hoặc một cột bị dịch chuyển: những yếu tố đó không chứa từ ngữ nào cả. Đây chính là trường hợp mà so sánh theo từng điểm ảnh trở nên không thể thay thế được.',
      },
      {
        q: 'Có thể so sánh hai tài liệu có số trang khác nhau không?',
        a: 'Có. Các trang được ghép cặp theo thứ tự, và những trang không có trang tương ứng sẽ hiển thị là đã được thêm hoàn toàn hoặc bị xóa hoàn toàn. Đây là hành vi mong đợi khi một phiên bản chèn thêm một phụ lục.',
      },
      {
        q: 'Có thể lưu lại một bản ghi các khác biệt không?',
        a: 'Có: «Xuất báo cáo» tạo ra một tệp PDF gồm tên của cả hai tệp, ngày tháng và bản tóm tắt, sau đó, với mỗi trang đã thay đổi, các đoạn được thêm vào hiển thị màu xanh lá và các đoạn bị xóa hiển thị màu đỏ gạch ngang, với hai trang đặt cạnh nhau và các vùng thay đổi được làm nổi bật. Bạn có thể đính kèm vào email hoặc lưu trữ cùng hồ sơ.',
      },
    ],
  },

  lot: {
    fr: [
      {
        q: 'Comment appliquer la même opération à plusieurs PDF à la fois ?',
        a: 'Déposez vos documents et choisissez une opération — compression, filigrane, numérotation, rotation, protection par mot de passe ou aplatissement — appliquée à tous en une fois. Le résultat est livré en une archive prête à télécharger.',
      },
      {
        q: 'Combien de fichiers peut-on traiter en une seule fois avec cet outil ?',
        a: 'Il n’y a pas de plafond fixe : même avec des dizaines de fichiers, le traitement reste local, dans votre navigateur, sans file d’attente serveur.',
      },
      {
        q: 'Le traitement par lots est-il gratuit et sans envoi de mes documents ?',
        a: 'Oui, chaque document est traité sur votre appareil, sans transmission à un serveur, gratuitement et sans limite de nombre de fichiers.',
      },
          {
        q: 'Quelles opérations peut-on appliquer en lot ?',
        a: 'Six : compresser, apposer un filigrane, numéroter les pages, pivoter, protéger par mot de passe et aplatir les formulaires. Le réglage choisi s’applique à tous les fichiers de la liste, avec le même mot de passe ou le même texte de filigrane pour l’ensemble.',
      },
      {
        q: 'Comment reconnaître les fichiers traités dans l’archive ?',
        a: 'Chaque fichier ressort sous son nom d’origine précédé d’un préfixe qui dit ce qui lui a été fait — « protege », « aplati », et ainsi de suite. Vos fichiers de départ ne sont pas touchés : le lot produit des copies.',
      },
      {
        q: 'Que se passe-t-il si un fichier du lot échoue ?',
        a: 'Il est signalé comme échec, nommément, au lieu d’être rangé parmi les réussites. C’est délibéré : un document chiffré ou malformé qui ressortirait inchangé dans l’archive passerait inaperçu, et vous archiveriez un fichier non traité en croyant le contraire.',
      },
    ],
    de: [
      {
        q: 'Wie wendet man denselben Vorgang auf mehrere PDF gleichzeitig an?',
        a: 'Legen Sie Ihre Dokumente ab und wählen Sie einen Vorgang — Komprimierung, Wasserzeichen, Nummerierung, Drehung, Passwortschutz oder Fixierung —, der auf alle gleichzeitig angewendet wird. Das Ergebnis wird als herunterladbares Archiv geliefert.',
      },
      {
        q: 'Wie viele Dateien lassen sich mit diesem Werkzeug auf einmal verarbeiten?',
        a: 'Es gibt keine feste Obergrenze: Auch bei Dutzenden Dateien bleibt die Verarbeitung lokal, in Ihrem Browser, ohne Server-Warteschlange.',
      },
      {
        q: 'Ist die Stapelverarbeitung kostenlos und ohne Versand meiner Dokumente?',
        a: 'Ja, jedes Dokument wird auf Ihrem Gerät verarbeitet, ohne Übermittlung an einen Server, kostenlos und ohne Beschränkung der Dateianzahl.',
      },
          {
        q: 'Welche Vorgänge lassen sich im Stapel anwenden?',
        a: 'Sechs: komprimieren, Wasserzeichen anbringen, Seiten nummerieren, drehen, mit Passwort schützen und Formulare fixieren. Die gewählte Einstellung gilt für alle Dateien der Liste, mit demselben Passwort oder demselben Wasserzeichentext für alle.',
      },
      {
        q: 'Woran erkennt man die bearbeiteten Dateien im Archiv?',
        a: 'Jede Datei erscheint unter ihrem ursprünglichen Namen mit einem vorangestellten Präfix, das sagt, was mit ihr geschehen ist — «protege», «aplati» und so weiter. Ihre Ausgangsdateien bleiben unberührt: Der Stapel erzeugt Kopien.',
      },
      {
        q: 'Was geschieht, wenn eine Datei im Stapel fehlschlägt?',
        a: 'Sie wird namentlich als Fehlschlag gemeldet, statt unter den Erfolgen zu landen. Das ist Absicht: Ein verschlüsseltes oder fehlerhaftes Dokument, das unverändert im Archiv läge, fiele niemandem auf, und Sie würden eine unbearbeitete Datei archivieren im Glauben, sie sei bearbeitet.',
      },
    ],
    it: [
      {
        q: 'Come si applica la stessa operazione a più PDF contemporaneamente?',
        a: 'Depositi i Suoi documenti e scelga un’operazione — compressione, filigrana, numerazione, rotazione, protezione con password o appiattimento — applicata a tutti in una volta. Il risultato viene consegnato in un archivio pronto per il download.',
      },
      {
        q: 'Quanti file si possono trattare in una sola volta con questo strumento?',
        a: 'Non c’è un limite fisso: anche con decine di file, il trattamento resta locale, nel Suo browser, senza coda d’attesa lato server.',
      },
      {
        q: 'L’elaborazione in blocco è gratuita e senza invio dei miei documenti?',
        a: 'Sì, ogni documento viene trattato sul Suo dispositivo, senza trasmissione a un server, gratuitamente e senza limiti al numero di file.',
      },
          {
        q: 'Quali operazioni si possono applicare in blocco?',
        a: 'Sei: comprimere, apporre una filigrana, numerare le pagine, ruotare, proteggere con password e appiattire i moduli. L’impostazione scelta si applica a tutti i file della lista, con la stessa password o lo stesso testo di filigrana per l’insieme.',
      },
      {
        q: 'Come si riconoscono i file elaborati nell’archivio?',
        a: 'Ogni file esce con il suo nome d’origine preceduto da un prefisso che dice cosa gli è stato fatto — «protege», «aplati» e così via. I Suoi file di partenza non vengono toccati: il blocco produce copie.',
      },
      {
        q: 'Cosa succede se un file del blocco fallisce?',
        a: 'Viene segnalato come errore, per nome, invece di finire tra le riuscite. È voluto: un documento cifrato o malformato che uscisse invariato nell’archivio passerebbe inosservato, e Lei archivierebbe un file non elaborato credendo il contrario.',
      },
    ],
    en: [
      {
        q: 'How do I apply the same operation to several PDFs at once?',
        a: 'Drop in your documents and pick an operation — compression, watermark, page numbering, rotation, password protection or flattening — applied to all of them at once. The result is delivered as a single downloadable archive.',
      },
      {
        q: 'How many files can this tool process in one go?',
        a: 'There is no fixed cap: even with dozens of files, processing stays local, in your browser, with no server queue.',
      },
      {
        q: 'Is batch processing free and does it avoid uploading my documents?',
        a: 'Yes, each document is processed on your own device, with nothing sent to a server, free of charge and with no limit on the number of files.',
      },
          {
        q: 'Which operations can be applied in batch?',
        a: 'Six: compress, add a watermark, number the pages, rotate, protect with a password and flatten forms. The setting you choose applies to every file in the list, with the same password or the same watermark text throughout.',
      },
      {
        q: 'How do I tell the processed files apart in the archive?',
        a: 'Each file comes out under its original name with a prefix saying what was done to it — “protege”, “aplati”, and so on. Your source files are untouched: the batch produces copies.',
      },
      {
        q: 'What happens if one file in the batch fails?',
        a: 'It is reported as a failure, by name, instead of being filed among the successes. That is deliberate: an encrypted or malformed document that came out unchanged inside the archive would go unnoticed, and you would archive an unprocessed file believing otherwise.',
      },
    ],
    es: [
      {
        q: '¿Cómo aplicar la misma operación a varios PDF a la vez?',
        a: 'Suelte sus documentos y elija una operación — compresión, marca de agua, numeración, rotación, protección con contraseña o aplanado — aplicada a todos a la vez. El resultado se entrega en un archivo comprimido listo para descargar.',
      },
      {
        q: '¿Cuántos archivos se pueden procesar de una sola vez con esta herramienta?',
        a: 'No hay un límite fijo: incluso con decenas de archivos, el procesamiento sigue siendo local, en su navegador, sin cola de espera en un servidor.',
      },
      {
        q: '¿El procesamiento por lotes es gratuito y sin enviar mis documentos?',
        a: 'Sí, cada documento se procesa en su propio dispositivo, sin transmisión a un servidor, gratuitamente y sin límite en el número de archivos.',
      },
      {
        q: '¿Qué operaciones se pueden aplicar en lote?',
        a: 'Seis: comprimir, añadir una marca de agua, numerar las páginas, rotar, proteger con contraseña y aplanar formularios. El ajuste elegido se aplica a todos los archivos de la lista, con la misma contraseña o el mismo texto de marca de agua para el conjunto.',
      },
      {
        q: '¿Cómo se reconocen los archivos procesados en el archivo comprimido?',
        a: 'Cada archivo aparece bajo su nombre original precedido de un prefijo que indica qué se le ha hecho — «protege», «aplati», etcétera. Sus archivos de partida no se tocan: el lote produce copias.',
      },
      {
        q: '¿Qué ocurre si un archivo del lote falla?',
        a: 'Se señala como fallo, con su nombre, en lugar de figurar entre los correctos. Es intencionado: un documento cifrado o mal formado que saliera sin cambios en el archivo comprimido pasaría inadvertido, y usted archivaría un archivo sin procesar creyendo lo contrario.',
      },
    ],
    pt: [
      {
        q: 'Como aplicar a mesma operação a vários PDF de uma vez?',
        a: 'Solte os seus documentos e escolha uma operação — compressão, marca d’água, numeração, rotação, proteção por senha ou achatamento — aplicada a todos de uma vez. O resultado é entregue em um arquivo compactado pronto para baixar.',
      },
      {
        q: 'Quantos arquivos dá para processar de uma só vez com esta ferramenta?',
        a: 'Não há um limite fixo: mesmo com dezenas de arquivos, o processamento continua local, no seu navegador, sem fila de espera em um servidor.',
      },
      {
        q: 'O processamento em lote é gratuito e sem enviar os meus documentos?',
        a: 'Sim, cada documento é processado no seu próprio dispositivo, sem transmissão a um servidor, gratuitamente e sem limite no número de arquivos.',
      },
      {
        q: 'Quais operações podem ser aplicadas em lote?',
        a: 'Seis: comprimir, acrescentar uma marca d’água, numerar as páginas, girar, proteger por senha e achatar formulários. O ajuste escolhido se aplica a todos os arquivos da lista, com a mesma senha ou o mesmo texto de marca d’água para o conjunto.',
      },
      {
        q: 'Como reconhecer os arquivos processados no arquivo compactado?',
        a: 'Cada arquivo aparece com o nome original precedido de um prefixo que indica o que foi feito com ele — «protege», «aplati» etc. Os seus arquivos de partida não são tocados: o lote produz cópias.',
      },
      {
        q: 'O que acontece se um arquivo do lote falhar?',
        a: 'Ele é sinalizado como falha, com o nome, em vez de aparecer entre os corretos. É intencional: um documento criptografado ou malformado que saísse sem mudanças no arquivo compactado passaria despercebido, e você arquivaria um arquivo não processado acreditando no contrário.',
      },
    ],
    hi: [
      {
        q: 'एक साथ कई PDF पर एक ही क्रिया कैसे लागू करें?',
        a: 'अपने दस्तावेज़ छोड़ें और कोई क्रिया चुनें — कंप्रेशन, वॉटरमार्क, पृष्ठ संख्या, घुमाव, पासवर्ड से सुरक्षा या फ़्लैटन करना — जो सब पर एक साथ लागू होती है। नतीजा डाउनलोड के लिए तैयार एक आर्काइव में मिलता है।',
      },
      {
        q: 'इस टूल से एक बार में कितनी फ़ाइलें संसाधित हो सकती हैं?',
        a: 'कोई निश्चित सीमा नहीं: दर्जनों फ़ाइलों के साथ भी प्रक्रिया स्थानीय रहती है, आपके ब्राउज़र में, बिना किसी सर्वर कतार के।',
      },
      {
        q: 'क्या बैच प्रक्रिया मुफ़्त है और मेरे दस्तावेज़ बिना भेजे होती है?',
        a: 'हाँ, हर दस्तावेज़ आपके डिवाइस पर संसाधित होता है, किसी सर्वर को भेजे बिना, मुफ़्त और फ़ाइलों की संख्या की सीमा के बिना।',
      },
      {
        q: 'बैच में कौन-सी क्रियाएँ लगाई जा सकती हैं?',
        a: 'छह: कंप्रेस करना, वॉटरमार्क लगाना, पृष्ठ संख्या डालना, घुमाना, पासवर्ड से सुरक्षित करना और फ़ॉर्म फ़्लैटन करना। चुनी हुई सेटिंग सूची की सभी फ़ाइलों पर लागू होती है, पूरे समूह के लिए एक ही पासवर्ड या वही वॉटरमार्क टेक्स्ट के साथ।',
      },
      {
        q: 'आर्काइव में संसाधित फ़ाइलें कैसे पहचानें?',
        a: 'हर फ़ाइल अपने मूल नाम से निकलती है, जिसके आगे एक उपसर्ग बताता है कि उसके साथ क्या किया गया — “protege”, “aplati” और इसी तरह। आपकी शुरुआती फ़ाइलें छुई नहीं जातीं: बैच प्रतियाँ बनाता है।',
      },
      {
        q: 'अगर बैच की कोई फ़ाइल विफल हो जाए तो क्या होता है?',
        a: 'उसे नाम लेकर विफलता के रूप में दिखाया जाता है, सफल फ़ाइलों के बीच नहीं रखा जाता। यह जान-बूझकर है: कोई एन्क्रिप्टेड या बिगड़ा दस्तावेज़ अगर आर्काइव में बिना बदले निकल आए तो किसी का ध्यान नहीं जाएगा, और आप बिना संसाधित फ़ाइल को संसाधित मानकर संग्रहित कर लेंगे।',
      },
    ],
    ar: [
      {
        q: 'كيف أطبّق العملية نفسها على عدة ملفات PDF دفعة واحدة؟',
        a: 'أفلت مستنداتك واختر عملية — ضغطًا أو علامة مائية أو ترقيمًا أو تدويرًا أو حماية بكلمة مرور أو تسطيحًا — تُطبَّق على الجميع مرة واحدة. وتُسلَّم النتيجة في أرشيف جاهز للتنزيل.',
      },
      {
        q: 'كم ملفًا يمكن معالجته دفعة واحدة بهذه الأداة؟',
        a: 'لا يوجد سقف ثابت: حتى مع عشرات الملفات، تبقى المعالجة محلية، داخل متصفحك، دون طابور انتظار على خادم.',
      },
      {
        q: 'هل المعالجة الدفعية مجانية ودون إرسال مستنداتي؟',
        a: 'نعم، يُعالَج كل مستند على جهازك، دون إرسال إلى خادم، مجانًا وبلا حد لعدد الملفات.',
      },
      {
        q: 'ما العمليات التي يمكن تطبيقها دفعيًا؟',
        a: 'ست: الضغط، ووضع علامة مائية، وترقيم الصفحات، والتدوير، والحماية بكلمة مرور، وتسطيح النماذج. ويُطبَّق الضبط المختار على كل ملفات القائمة، بكلمة المرور نفسها أو نص العلامة المائية نفسه للمجموعة.',
      },
      {
        q: 'كيف أميّز الملفات المعالَجة داخل الأرشيف؟',
        a: 'يخرج كل ملف باسمه الأصلي مسبوقًا ببادئة تقول ما جرى عليه — «protege» أو «aplati» وهكذا. ولا تُمَسّ ملفاتك الأصلية: فتنتج الدفعة نسخًا.',
      },
      {
        q: 'ماذا يحدث إذا فشل ملف في الدفعة؟',
        a: 'يُشار إليه كإخفاق، باسمه، بدل أن يُصنَّف بين الناجحين. وهذا مقصود: فمستند مشفّر أو معطوب يخرج دون تغيير في الأرشيف سيمرّ دون أن يُلاحَظ، وستؤرشف ملفًا لم يُعالَج وأنت تظن العكس.',
      },
    ],
    th: [
      {
        q: 'ใช้การดำเนินการเดียวกับ PDF หลายไฟล์พร้อมกันได้อย่างไร',
        a: 'วางเอกสารของคุณและเลือกการดำเนินการ ได้แก่ การบีบอัด ลายน้ำ การใส่เลขหน้า การหมุน การป้องกันด้วยรหัสผ่าน หรือการแฟลตเทน ซึ่งใช้กับทุกไฟล์ในครั้งเดียว ผลลัพธ์ส่งมอบเป็นไฟล์เก็บถาวรพร้อมดาวน์โหลด',
      },
      {
        q: 'ประมวลผลได้กี่ไฟล์ในครั้งเดียวด้วยเครื่องมือนี้',
        a: 'ไม่มีเพดานตายตัว แม้มีไฟล์หลายสิบไฟล์ การประมวลผลยังอยู่ในเครื่อง ในเบราว์เซอร์ของคุณ โดยไม่มีคิวบนเซิร์ฟเวอร์',
      },
      {
        q: 'การประมวลผลเป็นชุดฟรีและไม่ส่งเอกสารของฉันหรือไม่',
        a: 'ใช่ แต่ละเอกสารถูกประมวลผลบนอุปกรณ์ของคุณ โดยไม่ส่งไปยังเซิร์ฟเวอร์ ฟรีและไม่จำกัดจำนวนไฟล์',
      },
      {
        q: 'ทำการดำเนินการใดเป็นชุดได้บ้าง',
        a: 'หกอย่าง คือ บีบอัด ประทับลายน้ำ ใส่เลขหน้า หมุน ป้องกันด้วยรหัสผ่าน และแฟลตเทนแบบฟอร์ม การตั้งค่าที่เลือกใช้กับทุกไฟล์ในรายการ โดยใช้รหัสผ่านเดียวกันหรือข้อความลายน้ำเดียวกันสำหรับทั้งชุด',
      },
      {
        q: 'จำแนกไฟล์ที่ประมวลผลในไฟล์เก็บถาวรได้อย่างไร',
        a: 'แต่ละไฟล์ออกมาด้วยชื่อเดิมโดยมีคำนำหน้าบอกสิ่งที่ทำกับไฟล์นั้น เช่น “protege” “aplati” และอื่น ๆ ไฟล์ต้นทางของคุณไม่ถูกแตะต้อง ชุดสร้างสำเนา',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากไฟล์หนึ่งในชุดล้มเหลว',
        a: 'จะถูกแจ้งว่าล้มเหลว โดยระบุชื่อ แทนที่จะถูกจัดไว้ในรายการที่สำเร็จ นี่เป็นความตั้งใจ เอกสารที่เข้ารหัสหรือผิดรูปที่ออกมาไม่เปลี่ยนแปลงในไฟล์เก็บถาวรจะผ่านไปโดยไม่มีใครสังเกต และคุณจะเก็บถาวรไฟล์ที่ไม่ได้ประมวลผลโดยเข้าใจว่าตรงกันข้าม',
      },
    ],
    ja: [
      {
        q: '複数のPDFに、同じ操作を一度に適用するには？',
        a: 'ドキュメントをドロップして、操作を1つ選びます。圧縮、透かし、ページ番号、回転、パスワード保護、フラット化のいずれかで、すべてに一度に適用されます。結果は、ダウンロードできる圧縮ファイルで届きます。',
      },
      {
        q: 'このツールで、一度に何個のファイルを処理できますか？',
        a: '決まった上限はありません。何十個のファイルでも、処理はローカル、つまりお使いのブラウザー内で行われ、サーバーの順番待ちもありません。',
      },
      {
        q: 'バッチ処理は、無料で、ドキュメントを送信せずに行えますか？',
        a: 'はい。各ドキュメントは、お使いのデバイス上で処理され、サーバーに送信されることはありません。無料で、ファイル数の制限もありません。',
      },
      {
        q: 'バッチで適用できる操作は、何ですか？',
        a: '6つです。圧縮、透かしの追加、ページ番号、回転、パスワード保護、フォームのフラット化です。選んだ設定は、一覧のすべてのファイルに適用され、全体で同じパスワードや同じ透かしのテキストが使われます。',
      },
      {
        q: '圧縮ファイルの中で、処理されたファイルは、どう見分けますか？',
        a: '各ファイルは、元の名前の前に、どんな処理をしたかを示す接頭辞が付いて表示されます。「protege」「aplati」などです。元のファイルには手を加えません。バッチは、コピーを作ります。',
      },
      {
        q: 'バッチの中のファイルが1つ失敗すると、どうなりますか？',
        a: '成功したものに混じらず、名前とともに、失敗として示されます。これは意図的です。暗号化された、または壊れたドキュメントが、変更なしで圧縮ファイルに入っていると、気づかれないまま、処理されていないファイルを、そうと信じて保管することになるからです。',
      },
    ],
    uk: [
      {
        q: 'Як застосувати ту саму операцію до кількох PDF одночасно?',
        a: 'Перетягніть Ваші документи й оберіть операцію (стиснення, водяний знак, нумерацію, поворот, захист паролем чи зведення шарів), яка застосовується до всіх одразу. Результат надається в архіві, готовому до завантаження.',
      },
      {
        q: 'Скільки файлів можна обробити за один раз цим інструментом?',
        a: 'Фіксованої стелі немає: навіть із десятками файлів обробка залишається локальною, у Вашому браузері, без серверної черги.',
      },
      {
        q: 'Чи пакетна обробка безкоштовна й без надсилання моїх документів?',
        a: 'Так, кожен документ обробляється на Вашому пристрої, без передавання на сервер, безкоштовно й без обмеження кількості файлів.',
      },
      {
        q: 'Які операції можна застосувати пакетно?',
        a: 'Шість: стиснути, поставити водяний знак, пронумерувати сторінки, повернути, захистити паролем і звести шари форм. Обране налаштування застосовується до всіх файлів списку, з тим самим паролем чи тим самим текстом водяного знака для всього набору.',
      },
      {
        q: 'Як упізнати оброблені файли в архіві?',
        a: 'Кожен файл виходить під початковою назвою, перед якою стоїть префікс, що говорить, що з ним зроблено: «protege», «aplati» тощо. Ваші вихідні файли не чіпаються: пакет створює копії.',
      },
      {
        q: 'Що буде, якщо один файл пакета завершиться невдачею?',
        a: 'Його позначають як невдачу, поіменно, замість того щоб розмістити серед успішних. Це свідомо: зашифрований чи пошкоджений документ, що вийшов би без змін в архіві, залишився б непоміченим, і Ви архівували б необроблений файл, вважаючи навпаки.',
      },
    ],
    ko: [
      {
        q: '여러 PDF에 같은 작업을 한 번에 적용하려면 어떻게 하나요?',
        a: '문서를 놓고 작업(압축, 워터마크, 번호 매기기, 회전, 비밀번호 보호, 평면화)을 선택하면 모든 문서에 한꺼번에 적용됩니다. 결과는 바로 내려받을 수 있는 ZIP 파일 하나로 제공됩니다.',
      },
      {
        q: '이 도구로 한 번에 몇 개의 파일을 처리할 수 있나요?',
        a: '고정된 제한은 없습니다. 파일이 수십 개여도 처리는 서버의 대기열 없이 브라우저에서 로컬로 계속됩니다.',
      },
      {
        q: '일괄 처리는 무료이며 문서를 전송하지 않나요?',
        a: '네, 각 문서는 사용자의 기기에서 처리되며 서버로 전송되지 않습니다. 무료이고 파일 수 제한이 없습니다.',
      },
      {
        q: '일괄로 적용할 수 있는 작업은 무엇인가요?',
        a: '여섯 가지입니다: 압축, 워터마크 추가, 페이지 번호 매기기, 회전, 비밀번호 보호, 양식 평면화입니다. 선택한 설정은 목록의 모든 파일에 적용되며, 전체에 같은 비밀번호나 같은 워터마크 텍스트가 사용됩니다.',
      },
      {
        q: 'ZIP 파일 안에서 처리된 파일은 어떻게 알아보나요?',
        a: '각 파일은 원래 이름 앞에 수행한 작업을 나타내는 접두어(「protege」, 「aplati」 등)가 붙은 이름으로 나타납니다. 원본 파일은 건드리지 않으며, 일괄 처리는 사본을 만듭니다.',
      },
      {
        q: '일괄 처리 중 파일 하나가 실패하면 어떻게 되나요?',
        a: '성공한 파일들 사이에 끼지 않고 이름과 함께 실패로 표시됩니다. 의도된 동작입니다. 암호화되었거나 형식이 잘못된 문서가 변경 없이 ZIP 파일에 그대로 들어가면 눈에 띄지 않아, 처리되지 않은 파일을 처리된 것으로 믿고 보관하게 될 수 있기 때문입니다.',
      },
    ],
    ru: [
      {
        q: 'Как применить одну и ту же операцию сразу к нескольким PDF?',
        a: 'Перетащите документы и выберите операцию — сжатие, водяной знак, нумерация, поворот, защита паролем или сведение слоёв, — применяемую ко всем сразу. Результат поставляется одним архивом, готовым к скачиванию.',
      },
      {
        q: 'Сколько файлов можно обработать за один раз этим инструментом?',
        a: 'Жёсткого предела нет: даже с десятками файлов обработка остаётся локальной, в вашем браузере, без серверной очереди.',
      },
      {
        q: 'Пакетная обработка бесплатная и без отправки моих документов?',
        a: 'Да, каждый документ обрабатывается на вашем устройстве, без передачи на сервер, бесплатно и без ограничения числа файлов.',
      },
      {
        q: 'Какие операции можно применять пакетно?',
        a: 'Шесть: сжать, нанести водяной знак, пронумеровать страницы, повернуть, защитить паролем и свести слои форм. Выбранная настройка применяется ко всем файлам списка, с одним и тем же паролем или текстом водяного знака для всех.',
      },
      {
        q: 'Как узнать обработанные файлы в архиве?',
        a: 'Каждый файл выходит под своим исходным именем с приставкой, которая говорит, что с ним сделали, — «protege», «aplati» и так далее. Ваши исходные файлы не затрагиваются: пакет создаёт копии.',
      },
      {
        q: 'Что будет, если один файл пакета завершится ошибкой?',
        a: 'Он помечается как неудача, поимённо, а не включается в число успешных. Это сделано намеренно: зашифрованный или повреждённый документ, который вышел бы из архива без изменений, остался бы незамеченным, и вы архивировали бы необработанный файл, думая обратное.',
      },
    ],
    zh: [
      {
        q: '如何对多个 PDF 一次应用同一种操作？',
        a: '放入您的文档，选择一种操作——压缩、水印、页码、旋转、密码保护或拼合——它会一次性应用到所有文档上。结果以压缩包的形式交付，可以直接下载。',
      },
      {
        q: '用这个工具，一次可以处理多少个文件？',
        a: '没有固定的上限：即使有几十个文件，处理也始终在本地、在您的浏览器中进行，没有服务器排队。',
      },
      {
        q: '批量处理是免费的，并且不会发送我的文档吗？',
        a: '是的，每个文档都在您的设备上处理，不传输到服务器，免费，也不限制文件数量。',
      },
      {
        q: '可以批量应用哪些操作？',
        a: '六种：压缩、添加水印、添加页码、旋转、密码保护和拼合表单。所选的设置会应用到列表中的所有文件，整体使用同一个密码或同一段水印文字。',
      },
      {
        q: '如何在压缩包中认出处理过的文件？',
        a: '每个文件都以其原有的名称输出，前面加上一个前缀，说明对它做了什么——“protege”“aplati”等等。您的起始文件不会被触及：批量处理生成的是副本。',
      },
      {
        q: '如果这一批中有一个文件失败了，会怎样？',
        a: '它会被点名标为失败，而不是被归入成功的文件。这是有意为之：一个已加密或格式有误的文档，如果原封不动地出现在压缩包里，就会被忽略，而您会误以为它已经处理过，把一个未处理的文件归了档。',
      },
    ],
    pl: [
      {
        q: 'Jak zastosować tę samą operację do kilku plików PDF naraz?',
        a: 'Upuść swoje dokumenty i wybierz operację — kompresję, znak wodny, numerację, obrót, zabezpieczenie hasłem albo spłaszczenie — zastosowaną do wszystkich naraz. Wynik jest dostarczany w spakowanym pliku gotowym do pobrania.',
      },
      {
        q: 'Ile plików można przetworzyć naraz tym narzędziem?',
        a: 'Nie ma stałego limitu: nawet przy dziesiątkach plików przetwarzanie pozostaje lokalne, w Twojej przeglądarce, bez kolejki na serwerze.',
      },
      {
        q: 'Czy przetwarzanie wsadowe jest darmowe i bez wysyłania moich dokumentów?',
        a: 'Tak, każdy dokument jest przetwarzany na Twoim własnym urządzeniu, bez przesyłania na serwer, za darmo i bez limitu liczby plików.',
      },
      {
        q: 'Jakie operacje można zastosować wsadowo?',
        a: 'Sześć: kompresowanie, dodawanie znaku wodnego, numerowanie stron, obracanie, zabezpieczanie hasłem i spłaszczanie formularzy. Wybrane ustawienie stosuje się do wszystkich plików listy, z tym samym hasłem albo tym samym tekstem znaku wodnego dla całości.',
      },
      {
        q: 'Jak rozpoznać przetworzone pliki w spakowanym pliku?',
        a: 'Każdy plik pojawia się pod oryginalną nazwą poprzedzoną prefiksem wskazującym, co z nim zrobiono — „zabezpieczony”, „splaszczony” itd. Twoje pliki wyjściowe nie są dotykane: przetwarzanie wsadowe tworzy kopie.',
      },
      {
        q: 'Co się stanie, jeśli jeden plik z partii zawiedzie?',
        a: 'Jest oznaczony jako błąd, wraz z nazwą, zamiast pojawić się wśród poprawnych. Jest to celowe: zaszyfrowany albo źle sformułowany dokument, który wyszedłby bez zmian w spakowanym pliku, przeszedłby niezauważony, a Ty zarchiwizowałbyś nieprzetworzony plik, sądząc inaczej.',
      },
    ],
    tr: [
      {
        q: 'Birden çok PDF’e aynı işlem bir kerede nasıl uygulanır?',
        a: 'Belgelerinizi bırakın ve hepsine bir kerede uygulanacak bir işlem seçin — sıkıştırma, filigran, numaralandırma, döndürme, parola koruması veya düzleştirme. Sonuç, indirmeye hazır sıkıştırılmış bir dosyada teslim edilir.',
      },
      {
        q: 'Bu araçla bir seferde kaç dosya işlenebilir?',
        a: 'Sabit bir sınır yoktur: düzinelerce dosyayla bile, işleme yerel olarak, tarayıcınızda devam eder, bir sunucuda bekleme kuyruğu olmadan.',
      },
      {
        q: 'Toplu işleme ücretsiz mi ve belgelerim gönderilmeden mi yapılıyor?',
        a: 'Evet, her belge kendi cihazınızda işlenir, bir sunucuya iletim olmadan, ücretsiz olarak ve dosya sayısında sınır olmadan.',
      },
      {
        q: 'Toplu olarak hangi işlemler uygulanabilir?',
        a: 'Altı tanesi: sıkıştırma, bir filigran ekleme, sayfaları numaralandırma, döndürme, parolayla koruma ve formları düzleştirme. Seçilen ayar, listedeki tüm dosyalara, tümü için aynı parola veya aynı filigran metniyle uygulanır.',
      },
      {
        q: 'Sıkıştırılmış dosyada işlenen dosyalar nasıl tanınır?',
        a: 'Her dosya, kendisine yapılanı belirten bir önekle birlikte orijinal adıyla görünür — «protege», «aplati» gibi. Başlangıç dosyalarınıza dokunulmaz: toplu işlem kopyalar üretir.',
      },
      {
        q: 'Toplu işlemdeki bir dosya başarısız olursa ne olur?',
        a: 'Doğru olanlar arasında görünmek yerine, adıyla birlikte başarısız olarak işaretlenir. Bu kasıtlıdır: sıkıştırılmış dosyada değişiklik olmadan çıkan şifrelenmiş veya bozuk bir belge fark edilmeden geçerdi, ve siz aksini düşünerek işlenmemiş bir dosyayı arşivlerdiniz.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menerapkan operasi yang sama pada beberapa PDF sekaligus?',
        a: 'Unggah dokumen Anda dan pilih satu operasi — kompresi, tanda air, penomoran, rotasi, perlindungan kata sandi, atau perataan — yang diterapkan pada semuanya sekaligus. Hasilnya dikirim dalam satu arsip siap unduh.',
      },
      {
        q: 'Berapa banyak berkas yang dapat diproses sekaligus dengan alat ini?',
        a: 'Tidak ada batas tetap: bahkan dengan puluhan berkas, pemrosesan tetap lokal, di peramban Anda, tanpa antrean server.',
      },
      {
        q: 'Apakah pemrosesan massal gratis dan tanpa mengirim dokumen saya?',
        a: 'Ya, setiap dokumen diproses di perangkat Anda, tanpa dikirim ke server, gratis dan tanpa batas jumlah berkas.',
      },
      {
        q: 'Operasi apa saja yang dapat diterapkan secara massal?',
        a: 'Enam: mengompresi, membubuhkan tanda air, menomori halaman, memutar, melindungi dengan kata sandi, dan meratakan formulir. Pengaturan yang dipilih diterapkan pada semua berkas dalam daftar, dengan kata sandi atau teks tanda air yang sama untuk semuanya.',
      },
      {
        q: 'Bagaimana cara mengenali berkas yang telah diproses dalam arsip?',
        a: 'Setiap berkas muncul dengan nama aslinya didahului awalan yang menunjukkan apa yang dilakukan padanya — «protege», «aplati», dan seterusnya. Berkas asli Anda tidak tersentuh: proses massal menghasilkan salinan.',
      },
      {
        q: 'Apa yang terjadi jika satu berkas dalam kumpulan gagal?',
        a: 'Berkas itu ditandai sebagai gagal, dengan namanya, bukan dimasukkan ke dalam daftar berhasil. Ini disengaja: dokumen terenkripsi atau rusak yang keluar tanpa perubahan dalam arsip akan luput dari perhatian, dan Anda akan mengarsipkan berkas yang belum diproses sambil mengira sebaliknya.',
      },
    ],
    nl: [
      {
        q: 'Hoe pas ik dezelfde bewerking in één keer toe op meerdere pdf’s?',
        a: 'Sleep uw documenten naar de tool en kies een bewerking — comprimeren, watermerk, paginanummering, draaien, beveiligen met wachtwoord of afvlakken — die op alle bestanden tegelijk wordt toegepast. Het resultaat wordt geleverd in een gecomprimeerd bestand, klaar om te downloaden.',
      },
      {
        q: 'Hoeveel bestanden kan ik met deze tool in één keer verwerken?',
        a: 'Er is geen vaste limiet: zelfs met tientallen bestanden blijft de verwerking lokaal, in uw browser, zonder wachtrij op een server.',
      },
      {
        q: 'Is batchverwerking gratis en zonder dat mijn documenten worden verzonden?',
        a: 'Ja, elk document wordt verwerkt op uw eigen apparaat, zonder verzending naar een server, gratis en zonder limiet op het aantal bestanden.',
      },
      {
        q: 'Welke bewerkingen kan ik in batch toepassen?',
        a: 'Zes: comprimeren, een watermerk toevoegen, pagina’s nummeren, draaien, beveiligen met wachtwoord en formulieren afvlakken. De gekozen instelling wordt toegepast op alle bestanden in de lijst, met hetzelfde wachtwoord of dezelfde watermerktekst voor de hele groep.',
      },
      {
        q: 'Hoe herken ik de verwerkte bestanden in het gecomprimeerde bestand?',
        a: 'Elk bestand verschijnt met de oorspronkelijke naam voorafgegaan door een voorvoegsel dat aangeeft wat ermee is gedaan — „beveiligd”, „afgevlakt” enzovoort. Uw oorspronkelijke bestanden worden niet aangeraakt: de batchverwerking maakt kopieën.',
      },
      {
        q: 'Wat gebeurt er als een bestand in de batch mislukt?',
        a: 'Het wordt met naam gemarkeerd als mislukt, in plaats van te verschijnen tussen de geslaagde bestanden. Dat is bewust zo: een versleuteld of misvormd document dat zonder wijzigingen in het gecomprimeerde bestand zou verschijnen, zou onopgemerkt blijven, en u zou een niet-verwerkt bestand archiveren in de veronderstelling van het tegendeel.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để áp dụng cùng một thao tác cho nhiều tệp PDF cùng lúc?',
        a: 'Thả các tài liệu của bạn vào và chọn một thao tác — nén, hình mờ, đánh số trang, xoay, bảo vệ bằng mật khẩu hoặc làm phẳng — được áp dụng cho tất cả cùng một lúc. Kết quả được đóng gói trong một tệp nén sẵn sàng để tải xuống.',
      },
      {
        q: 'Công cụ này có thể xử lý bao nhiêu tệp trong một lần?',
        a: 'Không có giới hạn cố định: ngay cả với hàng chục tệp, việc xử lý vẫn diễn ra tại chỗ, trong trình duyệt của bạn, không có hàng chờ trên máy chủ.',
      },
      {
        q: 'Việc xử lý hàng loạt có miễn phí và không gửi tài liệu của tôi đi không?',
        a: 'Có, mỗi tài liệu được xử lý ngay trên thiết bị của bạn, không truyền lên máy chủ, miễn phí và không giới hạn số lượng tệp.',
      },
      {
        q: 'Có thể áp dụng những thao tác nào theo hàng loạt?',
        a: 'Sáu thao tác: nén, thêm hình mờ, đánh số trang, xoay, bảo vệ bằng mật khẩu và làm phẳng biểu mẫu. Thiết lập bạn chọn sẽ áp dụng cho tất cả các tệp trong danh sách, với cùng một mật khẩu hoặc cùng một văn bản hình mờ cho toàn bộ.',
      },
      {
        q: 'Làm sao để phân biệt các tệp đã xử lý trong tệp nén?',
        a: 'Mỗi tệp xuất ra vẫn giữ tên gốc kèm thêm một tiền tố cho biết nó đã được xử lý gì — «protege», «aplati», v.v. Các tệp gốc ban đầu của bạn không hề bị đụng đến: việc xử lý hàng loạt chỉ tạo ra các bản sao.',
      },
      {
        q: 'Điều gì xảy ra nếu một tệp trong lô xử lý bị lỗi?',
        a: 'Nó sẽ được báo là lỗi, nêu rõ tên, thay vì bị xếp vào nhóm thành công. Đây là điều có chủ đích: một tài liệu bị mã hóa hay sai định dạng mà lại xuất hiện y nguyên không đổi trong tệp nén sẽ không bị ai để ý, và bạn sẽ lưu trữ một tệp chưa được xử lý mà tưởng rằng ngược lại.',
      },
    ],
  },

  'diviser-par-taille': {
    fr: [
      {
        q: 'Comment diviser un PDF trop lourd pour une pièce jointe email ?',
        a: 'Choisissez une taille maximale — 5, 10, 20 ou 25 Mo — et VellumPDF découpe le document en plusieurs morceaux qui restent chacun sous cette limite, livrés dans une archive ZIP.',
      },
      {
        q: 'La taille de chaque morceau est-elle estimée ou mesurée précisément ?',
        a: 'Chaque morceau est mesuré sur le fichier réellement exporté, pas estimé. Une page isolée trop lourde pour tenir seule sous la limite forme son propre morceau et reste signalée.',
      },
      {
        q: 'Ce découpage par taille est-il gratuit et traité localement ?',
        a: 'Oui, le découpage est calculé dans votre navigateur, sans que le document ne quitte votre appareil, gratuitement et sans limite.',
      },
          {
        q: 'Comment le découpage tient-il exactement la limite fixée ?',
        a: 'Il ne l’estime pas, il la mesure. Pour chaque morceau, l’outil cherche par dichotomie le plus grand nombre de pages consécutives dont le PDF réellement exporté reste sous la limite, en pesant le fichier produit à chaque essai. C’est plus lent qu’une règle de trois sur le nombre de pages, mais c’est la seule méthode qui ne vous fait pas découvrir le dépassement au moment du dépôt.',
      },
      {
        q: 'Que se passe-t-il si une page dépasse la limite à elle seule ?',
        a: 'Elle forme son propre morceau et vous êtes prévenu, numéro de page à l’appui. Cela arrive avec un plan scanné en haute définition ou une photo pleine page. Dans ce cas, le découpage ne peut rien : il faut d’abord alléger cette page, par la compression ou en abaissant la définition du scan.',
      },
      {
        q: 'Quelle limite choisir pour un dépôt en ligne ?',
        a: 'Prenez la limite annoncée moins une marge : un portail qui accepte 10 Mo refuse parfois un fichier de 9,9 Mo une fois l’envoi encodé. Découper à 8 ou 9 Mo évite l’aller-retour. Et vérifiez si la limite porte sur chaque fichier ou sur l’ensemble du dépôt — ce n’est pas la même chose.',
      },
    ],
    de: [
      {
        q: 'Wie teilt man ein PDF, das für einen E-Mail-Anhang zu gross ist?',
        a: 'Wählen Sie eine Höchstgrösse — 5, 10, 20 oder 25 MB — und VellumPDF teilt das Dokument in mehrere Teile auf, die jeweils unter dieser Grenze bleiben, geliefert in einem ZIP-Archiv.',
      },
      {
        q: 'Wird die Grösse jedes Teils geschätzt oder genau gemessen?',
        a: 'Jeder Teil wird an der tatsächlich exportierten Datei gemessen, nicht geschätzt. Eine einzelne Seite, die für sich allein bereits zu schwer ist, bildet einen eigenen Teil und wird entsprechend gekennzeichnet.',
      },
      {
        q: 'Ist diese Aufteilung nach Grösse kostenlos und lokal verarbeitet?',
        a: 'Ja, die Aufteilung wird in Ihrem Browser berechnet, ohne dass das Dokument Ihr Gerät verlässt, kostenlos und ohne Limit.',
      },
          {
        q: 'Wie hält die Aufteilung die gesetzte Grenze genau ein?',
        a: 'Sie schätzt sie nicht, sie misst sie. Für jeden Teil sucht das Werkzeug per binärer Suche die grösste Zahl aufeinanderfolgender Seiten, deren tatsächlich exportiertes PDF unter der Grenze bleibt, und wiegt dabei bei jedem Versuch die erzeugte Datei. Das ist langsamer als ein Dreisatz über die Seitenzahl, aber die einzige Methode, bei der Sie die Überschreitung nicht erst beim Hochladen entdecken.',
      },
      {
        q: 'Was passiert, wenn eine einzelne Seite die Grenze überschreitet?',
        a: 'Sie bildet ihren eigenen Teil, und Sie werden mit Seitenzahl darauf hingewiesen. Das kommt bei einem hoch aufgelösten Planscan oder einem ganzseitigen Foto vor. Die Aufteilung kann dann nichts ausrichten: Diese Seite muss zuerst leichter werden, durch Komprimieren oder eine geringere Scanauflösung.',
      },
      {
        q: 'Welche Grenze wählt man für einen Online-Upload?',
        a: 'Nehmen Sie die angegebene Grenze minus eine Reserve: Ein Portal, das 10 MB akzeptiert, weist eine Datei von 9,9 MB nach der Kodierung des Uploads mitunter ab. Bei 8 oder 9 MB zu teilen erspart den zweiten Anlauf. Prüfen Sie auch, ob die Grenze je Datei oder für den gesamten Upload gilt — das ist nicht dasselbe.',
      },
    ],
    it: [
      {
        q: 'Come si divide un PDF troppo pesante per un allegato email?',
        a: 'Scelga una dimensione massima — 5, 10, 20 o 25 MB — e VellumPDF suddivide il documento in più parti, ciascuna sotto quel limite, consegnate in un archivio ZIP.',
      },
      {
        q: 'La dimensione di ogni parte è stimata o misurata con precisione?',
        a: 'Ogni parte è misurata sul file effettivamente esportato, non stimata. Una singola pagina troppo pesante per stare da sola sotto il limite forma una parte a sé e resta segnalata.',
      },
      {
        q: 'Questa suddivisione per dimensione è gratuita e trattata in locale?',
        a: 'Sì, la suddivisione viene calcolata nel Suo browser, senza che il documento lasci il Suo dispositivo, gratuitamente e senza limiti.',
      },
          {
        q: 'Come fa la divisione a rispettare esattamente il limite fissato?',
        a: 'Non lo stima, lo misura. Per ogni parte lo strumento cerca per dicotomia il maggior numero di pagine consecutive il cui PDF realmente esportato resta sotto il limite, pesando il file prodotto a ogni tentativo. È più lento di una proporzione sul numero di pagine, ma è l’unico metodo che non Le fa scoprire lo sforamento al momento del deposito.',
      },
      {
        q: 'Cosa succede se una pagina supera da sola il limite?',
        a: 'Forma una parte a sé e Lei viene avvisato, numero di pagina alla mano. Capita con una planimetria scansionata ad alta definizione o una foto a piena pagina. In quel caso la divisione non può nulla: occorre prima alleggerire quella pagina, comprimendola o abbassando la definizione della scansione.',
      },
      {
        q: 'Quale limite scegliere per un deposito online?',
        a: 'Prenda il limite annunciato meno un margine: un portale che accetta 10 MB rifiuta talvolta un file di 9,9 MB una volta codificato l’invio. Dividere a 8 o 9 MB evita il secondo tentativo. E verifichi se il limite riguarda ogni file o l’intero deposito — non è la stessa cosa.',
      },
    ],
    en: [
      {
        q: 'How do I split a PDF that is too large for an email attachment?',
        a: 'Choose a maximum size — 5, 10, 20 or 25 MB — and VellumPDF cuts the document into several chunks that each stay under that limit, delivered in a ZIP archive.',
      },
      {
        q: 'Is each chunk’s size estimated or precisely measured?',
        a: 'Every chunk is measured on the file actually exported, not estimated. A single page too heavy to fit under the limit on its own forms its own chunk and stays flagged.',
      },
      {
        q: 'Is this size-based split free and processed locally?',
        a: 'Yes, the split is computed in your browser, without the document ever leaving your device, free of charge and unlimited.',
      },
          {
        q: 'How does the split hold exactly to the limit you set?',
        a: 'It does not estimate it, it measures it. For each chunk the tool uses a binary search to find the largest run of consecutive pages whose actually exported PDF stays under the limit, weighing the produced file at every attempt. That is slower than a rule of three on page counts, but it is the only method that does not let you discover the overshoot at upload time.',
      },
      {
        q: 'What happens if a single page exceeds the limit on its own?',
        a: 'It becomes its own chunk and you are told, with the page number. It happens with a high-resolution scanned plan or a full-page photo. Splitting cannot help there: that page has to be made lighter first, by compressing it or lowering the scan resolution.',
      },
      {
        q: 'Which limit should I choose for an online upload?',
        a: 'Take the stated limit minus a margin: a portal that accepts 10 MB sometimes rejects a 9.9 MB file once the upload is encoded. Splitting at 8 or 9 MB saves the second attempt. And check whether the limit applies per file or to the whole submission — they are not the same thing.',
      },
    ],
    es: [
      {
        q: '¿Cómo dividir un PDF demasiado pesado para un adjunto de correo?',
        a: 'Elija un tamaño máximo — 5, 10, 20 o 25 MB — y VellumPDF divide el documento en varias partes que quedan cada una por debajo de ese límite, entregadas en un archivo ZIP.',
      },
      {
        q: '¿El tamaño de cada parte se estima o se mide con precisión?',
        a: 'Cada parte se mide sobre el archivo realmente exportado, no se estima. Una página aislada demasiado pesada para caber ella sola bajo el límite forma su propia parte y queda señalada.',
      },
      {
        q: '¿Esta división por tamaño es gratuita y se procesa localmente?',
        a: 'Sí, la división se calcula en su navegador, sin que el documento salga de su dispositivo, gratuitamente y sin límite.',
      },
      {
        q: '¿Cómo respeta la división exactamente el límite fijado?',
        a: 'No lo estima, lo mide. Para cada parte, la herramienta busca por dicotomía el mayor número de páginas consecutivas cuyo PDF realmente exportado se mantenga bajo el límite, pesando el archivo generado en cada intento. Es más lento que una simple regla de tres sobre el número de páginas, pero es el único método que no le hace descubrir el exceso en el momento de subir el archivo.',
      },
      {
        q: '¿Qué ocurre si una sola página supera el límite por sí misma?',
        a: 'Forma su propia parte y se le avisa, con el número de página. Ocurre con un plano escaneado en alta definición o una foto a página completa. En ese caso la división no puede hacer nada: primero hay que aligerar esa página, mediante compresión o bajando la resolución del escaneo.',
      },
      {
        q: '¿Qué límite elegir para un envío en línea?',
        a: 'Tome el límite anunciado menos un margen: un portal que acepta 10 MB a veces rechaza un archivo de 9,9 MB una vez codificado el envío. Dividir a 8 o 9 MB evita el segundo intento. Y compruebe si el límite se aplica a cada archivo o al conjunto del envío — no es lo mismo.',
      },
    ],
    pt: [
      {
        q: 'Como dividir um PDF pesado demais para um anexo de e-mail?',
        a: 'Escolha um tamanho máximo — 5, 10, 20 ou 25 MB — e o VellumPDF divide o documento em várias partes que ficam, cada uma, abaixo desse limite, entregues em um arquivo ZIP.',
      },
      {
        q: 'O tamanho de cada parte é estimado ou medido com precisão?',
        a: 'Cada parte é medida no arquivo realmente exportado, não é estimada. Uma página isolada pesada demais para caber sozinha abaixo do limite forma a sua própria parte e é sinalizada.',
      },
      {
        q: 'Esta divisão por tamanho é gratuita e processada localmente?',
        a: 'Sim, a divisão é calculada no seu navegador, sem que o documento saia do seu dispositivo, gratuitamente e sem limite.',
      },
      {
        q: 'Como a divisão respeita exatamente o limite fixado?',
        a: 'Ela não estima, ela mede. Para cada parte, a ferramenta procura por dicotomia o maior número de páginas consecutivas cujo PDF realmente exportado fique abaixo do limite, pesando o arquivo gerado a cada tentativa. É mais lento que uma simples regra de três sobre o número de páginas, mas é o único método que não faz você descobrir o excesso na hora de enviar o arquivo.',
      },
      {
        q: 'O que acontece se uma única página ultrapassar o limite sozinha?',
        a: 'Ela forma a sua própria parte e você é avisado, com o número da página. Acontece com uma planta digitalizada em alta definição ou uma foto de página inteira. Nesse caso a divisão não pode fazer nada: primeiro é preciso aliviar essa página, pela compressão ou reduzindo a resolução da digitalização.',
      },
      {
        q: 'Que limite escolher para um envio on-line?',
        a: 'Pegue o limite anunciado menos uma margem: um portal que aceita 10 MB às vezes recusa um arquivo de 9,9 MB depois que o envio é codificado. Dividir em 8 ou 9 MB evita a segunda tentativa. E verifique se o limite vale para cada arquivo ou para o conjunto do envio — não é a mesma coisa.',
      },
    ],
    hi: [
      {
        q: 'ईमेल अटैचमेंट के लिए बहुत भारी PDF को कैसे विभाजित करें?',
        a: 'अधिकतम आकार चुनें — 5, 10, 20 या 25 MB — और VellumPDF दस्तावेज़ को कई हिस्सों में काटता है जो हर एक इस सीमा के नीचे रहता है, और सब एक ZIP आर्काइव में मिलते हैं।',
      },
      {
        q: 'क्या हर हिस्से का आकार अनुमानित होता है या सटीक नापा जाता है?',
        a: 'हर हिस्सा असल में एक्सपोर्ट की गई फ़ाइल पर नापा जाता है, अनुमान से नहीं। कोई अकेला पृष्ठ जो सीमा के नीचे अकेले भी न समाए, अपना ही हिस्सा बनता है और चिह्नित रहता है।',
      },
      {
        q: 'क्या आकार के अनुसार यह विभाजन मुफ़्त और स्थानीय है?',
        a: 'हाँ, विभाजन आपके ब्राउज़र में निकाला जाता है, दस्तावेज़ आपका डिवाइस छोड़े बिना, मुफ़्त और बिना सीमा के।',
      },
      {
        q: 'विभाजन तय की गई सीमा को ठीक-ठीक कैसे निभाता है?',
        a: 'वह उसका अनुमान नहीं लगाता, उसे नापता है। हर हिस्से के लिए टूल द्विभाजन खोज से लगातार पृष्ठों की वह सबसे बड़ी संख्या ढूँढता है जिसकी असल में एक्सपोर्ट हुई PDF सीमा के नीचे रहे, और हर कोशिश में बनी फ़ाइल को तौलता है। यह पृष्ठों की संख्या पर त्रैराशिक से धीमा है, पर यही अकेला तरीक़ा है जो आपको सीमा का उल्लंघन जमा करते समय पता नहीं चलने देता।',
      },
      {
        q: 'अगर कोई पृष्ठ अकेले ही सीमा पार कर दे तो क्या होता है?',
        a: 'वह अपना ही हिस्सा बनता है और आपको पृष्ठ संख्या के साथ चेताया जाता है। ऐसा हाई-डेफ़िनिशन स्कैन किए नक़्शे या पूरे पृष्ठ की फ़ोटो के साथ होता है। इस स्थिति में विभाजन कुछ नहीं कर सकता: पहले उस पृष्ठ को हल्का करना होगा, कंप्रेशन से या स्कैन का रिज़ॉल्यूशन घटाकर।',
      },
      {
        q: 'ऑनलाइन जमा करने के लिए कौन-सी सीमा चुनें?',
        a: 'घोषित सीमा में से थोड़ा कम रखें: जो पोर्टल 10 MB स्वीकार करता है वह कभी-कभी 9,9 MB की फ़ाइल भी भेजने की एनकोडिंग के बाद ठुकरा देता है। 8 या 9 MB पर काटना बार-बार की कोशिश बचाता है। और देख लें कि सीमा हर फ़ाइल पर है या पूरे जमा किए गए सेट पर — दोनों एक बात नहीं हैं।',
      },
    ],
    ar: [
      {
        q: 'كيف أقسّم ملف PDF ثقيلًا جدًا لمرفق بريد إلكتروني؟',
        a: 'اختر حجمًا أقصى — 5 أو 10 أو 20 أو 25 م.ب — فيقطّع VellumPDF المستند إلى عدة أجزاء يبقى كل منها دون هذا الحد، تُسلَّم في أرشيف ZIP.',
      },
      {
        q: 'هل حجم كل جزء مقدَّر أم مقيس بدقة؟',
        a: 'يُقاس كل جزء على الملف المصدَّر فعليًا، لا بالتقدير. والصفحة المنفردة الثقيلة جدًا بحيث لا تتسع وحدها دون الحد تشكّل جزءها الخاص وتبقى مُشارًا إليها.',
      },
      {
        q: 'هل التقطيع بحسب الحجم مجاني ويُعالَج محليًا؟',
        a: 'نعم، يُحسب التقطيع داخل متصفحك، دون أن يغادر المستند جهازك، مجانًا وبلا حد.',
      },
      {
        q: 'كيف يلتزم التقطيع بالحد المحدد بدقة؟',
        a: 'لا يقدّره، بل يقيسه. فلكل جزء، تبحث الأداة بالتنصيف عن أكبر عدد من الصفحات المتتالية يبقى معه ملف PDF المصدَّر فعليًا دون الحد، بوزن الملف الناتج عند كل محاولة. وهذا أبطأ من قاعدة تناسب على عدد الصفحات، لكنه الطريقة الوحيدة التي لا تجعلك تكتشف التجاوز لحظة الإيداع.',
      },
      {
        q: 'ماذا يحدث إذا تجاوزت صفحة الحد وحدها؟',
        a: 'تشكّل جزءها الخاص وتُنبَّه، مع رقم الصفحة. وهذا يحدث مع خريطة ممسوحة بدقة عالية أو صورة بحجم صفحة كاملة. وفي هذه الحالة لا يستطيع التقطيع شيئًا: فيجب أولًا تخفيف هذه الصفحة، بالضغط أو بخفض دقة المسح.',
      },
      {
        q: 'أي حد أختار لإيداع عبر الإنترنت؟',
        a: 'خذ الحد المعلن ناقصًا هامشًا: فالبوابة التي تقبل 10 م.ب ترفض أحيانًا ملفًا من 9.9 م.ب بعد ترميز الإرسال. والتقطيع عند 8 أو 9 م.ب يتفادى الذهاب والإياب. وتحقق مما إذا كان الحد يخص كل ملف أو الإيداع كله — فهما أمران مختلفان.',
      },
    ],
    th: [
      {
        q: 'แยก PDF ที่ใหญ่เกินไปสำหรับไฟล์แนบอีเมลได้อย่างไร',
        a: 'เลือกขนาดสูงสุด คือ 5, 10, 20 หรือ 25 MB แล้ว VellumPDF จะแบ่งเอกสารเป็นหลายส่วนที่แต่ละส่วนอยู่ใต้ขีดจำกัดนี้ ส่งมอบในไฟล์ ZIP',
      },
      {
        q: 'ขนาดของแต่ละส่วนประมาณหรือวัดอย่างแม่นยำ',
        a: 'แต่ละส่วนถูกวัดจากไฟล์ที่ส่งออกจริง ไม่ใช่ประมาณ หน้าเดี่ยวที่ใหญ่เกินกว่าจะอยู่ใต้ขีดจำกัดตามลำพังจะเป็นส่วนของตัวเองและมีการแจ้งไว้',
      },
      {
        q: 'การแบ่งตามขนาดนี้ฟรีและประมวลผลในเครื่องหรือไม่',
        a: 'ใช่ การแบ่งคำนวณในเบราว์เซอร์ของคุณ โดยเอกสารไม่ออกจากอุปกรณ์ ฟรีและไม่จำกัด',
      },
      {
        q: 'การแบ่งรักษาขีดจำกัดที่กำหนดไว้ได้อย่างไรแน่ชัด',
        a: 'ไม่ได้ประมาณ แต่วัด สำหรับแต่ละส่วน เครื่องมือหาด้วยวิธีแบ่งครึ่ง จำนวนหน้าต่อเนื่องที่มากที่สุดที่ PDF ซึ่งส่งออกจริงยังอยู่ใต้ขีดจำกัด โดยชั่งน้ำหนักไฟล์ที่สร้างในทุกครั้งที่ลอง ช้ากว่าการคำนวณสัดส่วนจากจำนวนหน้า แต่เป็นวิธีเดียวที่ไม่ทำให้คุณพบว่าเกินขีดจำกัดตอนยื่น',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากหน้าเดียวเกินขีดจำกัดด้วยตัวเอง',
        a: 'หน้านั้นเป็นส่วนของตัวเอง และคุณจะได้รับแจ้งพร้อมเลขหน้า เกิดขึ้นกับแผนผังที่สแกนด้วยความละเอียดสูงหรือรูปถ่ายเต็มหน้า ในกรณีนี้การแบ่งทำอะไรไม่ได้ ต้องลดน้ำหนักของหน้านั้นก่อน ด้วยการบีบอัดหรือลดความละเอียดของการสแกน',
      },
      {
        q: 'ควรเลือกขีดจำกัดใดสำหรับการยื่นออนไลน์',
        a: 'ใช้ขีดจำกัดที่ประกาศลบด้วยส่วนเผื่อ พอร์ทัลที่รับ 10 MB บางครั้งปฏิเสธไฟล์ 9.9 MB เมื่อการส่งถูกเข้ารหัสแล้ว การแบ่งที่ 8 หรือ 9 MB ช่วยไม่ให้ต้องวนกลับมา และตรวจสอบว่าขีดจำกัดใช้กับแต่ละไฟล์หรือกับทั้งชุดที่ยื่น ซึ่งไม่เหมือนกัน',
      },
    ],
    ja: [
      {
        q: 'メールの添付には重すぎるPDFを、分割するには？',
        a: '最大サイズ（5、10、20、25 MB）を選ぶと、VellumPDFは、ドキュメントを、それぞれがその上限を下回る複数のパートに分割し、ZIPファイルで届けます。',
      },
      {
        q: '各パートのサイズは、見積もりですか、それとも正確に測定されますか？',
        a: '各パートは、実際に書き出したファイルで測定されます。見積もりではありません。1ページだけで、上限を下回って収まらないほど重いページは、それ自体で1つのパートになり、示されます。',
      },
      {
        q: 'このサイズでの分割は、無料で、ローカルで処理されますか？',
        a: 'はい。分割は、お使いのブラウザー内で計算され、ドキュメントがデバイスの外に出ることはなく、無料で、制限もありません。',
      },
      {
        q: '分割は、決めた上限を、どうやって正確に守りますか？',
        a: '見積もりはせず、測定します。各パートについて、ツールは、二分探索で、実際に書き出したPDFが上限を下回る、連続したページの最大数を探し、試行のたびに、作成されたファイルの重さを量ります。ページ数に対する単純な比例計算より遅いですが、ファイルを送る段になって超過に気づく、ということがない、唯一の方法です。',
      },
      {
        q: '1ページだけで上限を超える場合は、どうなりますか？',
        a: 'そのページが、それ自体で1つのパートになり、ページ番号とともに警告されます。高精細でスキャンした図面や、1ページ全面の写真で起こります。その場合、分割にできることはありません。先に、そのページを、圧縮するか、スキャンの解像度を下げて、軽くする必要があります。',
      },
      {
        q: 'オンラインでの送信には、どの上限を選べばよいですか？',
        a: '告知されている上限から、余裕を差し引いた値にしてください。10 MBを受け付けるポータルが、送信時のエンコードのあとに、9.9 MBのファイルを拒否することがあります。8〜9 MBで分割すれば、2回目の試行を避けられます。また、その上限が、ファイル1つごとのものか、送信全体のものかを確認してください。同じことではありません。',
      },
    ],
    uk: [
      {
        q: 'Як розділити PDF, надто важкий для вкладення в електронний лист?',
        a: 'Оберіть максимальний розмір (5, 10, 20 чи 25 МБ), і VellumPDF розріже документ на кілька частин, кожна з яких залишається під цим лімітом, у архіві ZIP.',
      },
      {
        q: 'Розмір кожної частини оцінюється чи вимірюється точно?',
        a: 'Кожну частину вимірюють на фактично експортованому файлі, а не оцінюють. Окрема сторінка, надто важка, щоб самій вміститися під лімітом, утворює власну частину й залишається позначеною.',
      },
      {
        q: 'Чи це розрізання за розміром безкоштовне й обробляється локально?',
        a: 'Так, розрізання обчислюється у Вашому браузері, без того щоб документ залишав Ваш пристрій, безкоштовно й без обмежень.',
      },
      {
        q: 'Як розрізання точно дотримується встановленого ліміту?',
        a: 'Воно не оцінює його, а вимірює. Для кожної частини інструмент методом половинного поділу шукає найбільшу кількість послідовних сторінок, при якій фактично експортований PDF залишається під лімітом, зважуючи створений файл за кожної спроби. Це повільніше, ніж правило трьох за кількістю сторінок, але це єдиний метод, що не змушує Вас виявляти перевищення в момент подання.',
      },
      {
        q: 'Що буде, якщо сторінка сама перевищує ліміт?',
        a: 'Вона утворює власну частину, і Вас попереджають із вказівкою номера сторінки. Так буває зі сканом креслення у високій роздільній здатності чи фото на всю сторінку. У такому разі розрізання безсиле: спершу треба полегшити цю сторінку стисненням чи зниженням роздільної здатності скану.',
      },
      {
        q: 'Який ліміт обрати для онлайн-подання?',
        a: 'Візьміть оголошений ліміт мінус запас: портал, що приймає 10 МБ, іноді відхиляє файл на 9,9 МБ після кодування надсилання. Розрізання на 8 чи 9 МБ уникає зайвого кола. І перевірте, чи ліміт стосується кожного файлу, чи всього подання: це не одне й те саме.',
      },
    ],
    ko: [
      {
        q: '이메일 첨부 파일로 보내기에 너무 큰 PDF를 나누려면 어떻게 하나요?',
        a: '최대 용량(5, 10, 20 또는 25 MB)을 선택하면 VellumPDF가 문서를 각각 그 제한 이하인 여러 부분으로 나누어 ZIP 파일로 제공합니다.',
      },
      {
        q: '각 부분의 용량은 추정인가요, 정확히 측정한 값인가요?',
        a: '각 부분은 추정하는 것이 아니라 실제로 내보낸 파일에서 측정합니다. 한 페이지만으로도 제한 이하에 들어가지 않을 만큼 큰 페이지는 그 자체가 하나의 부분이 되며 표시됩니다.',
      },
      {
        q: '이 용량별 분할은 무료이며 로컬에서 처리되나요?',
        a: '네, 분할은 문서가 기기를 떠나지 않고 브라우저에서 계산되며, 무료이고 제한이 없습니다.',
      },
      {
        q: '분할은 정한 제한을 어떻게 정확히 지키나요?',
        a: '추정하지 않고 측정합니다. 각 부분마다 도구는 실제로 내보낸 PDF가 제한 이하가 되는 가장 긴 연속 페이지 수를 이분 탐색으로 찾으며, 시도할 때마다 만들어진 파일의 용량을 잽니다. 페이지 수에 대한 단순한 비례 계산보다 느리지만, 파일을 보내는 순간에 초과를 알게 되는 일이 없는 유일한 방법입니다.',
      },
      {
        q: '한 페이지만으로 제한을 넘으면 어떻게 되나요?',
        a: '그 페이지는 자기만의 부분이 되며 페이지 번호와 함께 알려 드립니다. 고해상도로 스캔한 도면이나 전면 사진 페이지에서 생길 수 있습니다. 이 경우 분할로는 어찌할 수 없습니다. 먼저 압축하거나 스캔 해상도를 낮춰서 해당 페이지를 가볍게 만들어야 합니다.',
      },
      {
        q: '온라인 전송에는 어떤 제한을 선택해야 하나요?',
        a: '안내된 제한에서 여유분을 뺀 값을 선택하세요. 10 MB를 허용하는 포털도 전송 과정의 인코딩 뒤에는 9.9 MB 파일을 거부하는 경우가 있습니다. 8 또는 9 MB로 나누면 두 번째 시도를 피할 수 있습니다. 그리고 제한이 파일 하나하나에 대한 것인지 전송 전체에 대한 것인지 확인하세요. 서로 다른 조건입니다.',
      },
    ],
    ru: [
      {
        q: 'Как разделить PDF, слишком тяжёлый для вложения в электронное письмо?',
        a: 'Выберите максимальный размер — 5, 10, 20 или 25 МБ, — и VellumPDF разрежет документ на несколько частей, каждая из которых остаётся под этим лимитом, и поставит их в ZIP-архиве.',
      },
      {
        q: 'Размер каждой части оценивается или измеряется точно?',
        a: 'Каждая часть измеряется на реально экспортированном файле, а не оценивается. Отдельная страница, слишком тяжёлая, чтобы уместиться под лимитом сама по себе, образует собственную часть и остаётся отмеченной.',
      },
      {
        q: 'Это разделение по размеру бесплатное и обрабатывается локально?',
        a: 'Да, разрезание вычисляется в вашем браузере, без того чтобы документ покидал ваше устройство, бесплатно и без ограничений.',
      },
      {
        q: 'Как разрезание точно укладывается в заданный лимит?',
        a: 'Оно не оценивает его, а измеряет. Для каждой части инструмент ищет дихотомией наибольшее число последовательных страниц, при котором реально экспортированный PDF остаётся под лимитом, взвешивая созданный файл при каждой попытке. Это медленнее, чем правило трёх по числу страниц, но это единственный способ, при котором вы не обнаружите превышение уже в момент подачи.',
      },
      {
        q: 'Что будет, если одна страница сама превышает лимит?',
        a: 'Она образует собственную часть, и вы получаете предупреждение с номером страницы. Так бывает со сканом плана в высоком разрешении или с фотографией на всю страницу. В таком случае разрезание ничего не может сделать: сначала нужно облегчить эту страницу сжатием или понизив разрешение скана.',
      },
      {
        q: 'Какой лимит выбрать для подачи онлайн?',
        a: 'Возьмите объявленный лимит за вычетом запаса: портал, принимающий 10 МБ, иногда отклоняет файл в 9,9 МБ после кодирования при отправке. Разрезание на 8 или 9 МБ избавляет от лишних попыток. И проверьте, относится ли лимит к каждому файлу или ко всей подаче — это не одно и то же.',
      },
    ],
    zh: [
      {
        q: '如何拆分一个太大、无法作为电子邮件附件的 PDF？',
        a: '选择一个最大大小——5、10、20 或 25 MB——VellumPDF 会把文档切分成若干部分，每一部分都在这个限制之内，并放在一个 ZIP 压缩包中交付。',
      },
      {
        q: '每个部分的大小，是估算的，还是精确测量的？',
        a: '每个部分都是按实际导出的文件测量的，而不是估算的。如果有一页单独就已超出限制，它会自成一个部分，并被标出。',
      },
      {
        q: '这种按大小的拆分是免费的，并且在本地处理吗？',
        a: '是的，拆分在您的浏览器中计算，文档不会离开您的设备，免费，也没有限制。',
      },
      {
        q: '拆分究竟是如何做到恰好符合所设限制的？',
        a: '它不是估算，而是测量。对于每一个部分，工具会用二分查找，找出实际导出的 PDF 仍在限制之内的最大连续页数，每次尝试都会称量生成的文件。这比按页数做比例推算要慢，但这是唯一不会让您在提交时才发现超限的办法。',
      },
      {
        q: '如果有一页单独就超出了限制，会怎样？',
        a: '它会自成一个部分，并且您会得到提示，附有页码。高分辨率扫描的图纸，或者整页的照片，就会出现这种情况。这时，拆分无能为力：需要先为这一页瘦身，通过压缩，或者降低扫描的分辨率。',
      },
      {
        q: '为在线提交，该选哪个限制？',
        a: '请取所公布的限制，再减去一点余量：一个接受 10 MB 的门户，有时在上传编码之后，会拒收一个 9.9 MB 的文件。按 8 或 9 MB 来拆分，就能避免来回折腾。另外，请核实这个限制是针对每个文件，还是针对整个提交——这两者并不相同。',
      },
    ],
    pl: [
      {
        q: 'Jak podzielić zbyt ciężki plik PDF do załącznika e-mail?',
        a: 'Wybierz maksymalny rozmiar — 5, 10, 20 lub 25 MB — a VellumPDF podzieli dokument na kilka części, z których każda pozostaje poniżej tego limitu, dostarczonych w pliku ZIP.',
      },
      {
        q: 'Czy rozmiar każdej części jest szacowany czy dokładnie mierzony?',
        a: 'Każda część jest mierzona na faktycznie wyeksportowanym pliku, a nie szacowana. Pojedyncza strona zbyt ciężka, by samodzielnie zmieścić się poniżej limitu, tworzy swoją własną część i jest sygnalizowana.',
      },
      {
        q: 'Czy ten podział według rozmiaru jest darmowy i przetwarzany lokalnie?',
        a: 'Tak, podział jest obliczany w Twojej przeglądarce, bez opuszczania dokumentu Twojego urządzenia, za darmo i bez limitu.',
      },
      {
        q: 'Jak podział dokładnie przestrzega ustalonego limitu?',
        a: 'Nie szacuje, mierzy. Dla każdej części narzędzie metodą połowienia szuka największej liczby kolejnych stron, których faktycznie wyeksportowany plik PDF pozostaje poniżej limitu, ważąc wygenerowany plik przy każdej próbie. To wolniejsze niż zwykła proporcja na liczbie stron, ale to jedyna metoda, która nie każe Ci odkrywać przekroczenia limitu w momencie wysyłki pliku.',
      },
      {
        q: 'Co się stanie, jeśli pojedyncza strona samodzielnie przekracza limit?',
        a: 'Tworzy swoją własną część, a Ty otrzymujesz ostrzeżenie z numerem strony. Zdarza się to przy planie zeskanowanym w wysokiej rozdzielczości albo zdjęciu całej strony. W takim przypadku podział nic nie może zrobić: trzeba najpierw odciążyć tę stronę, kompresją albo zmniejszeniem rozdzielczości skanu.',
      },
      {
        q: 'Jaki limit wybrać do wysyłki online?',
        a: 'Weź ogłoszony limit pomniejszony o margines: portal akceptujący 10 MB czasem odrzuca plik 9,9 MB po zakodowaniu wysyłki. Podział na 8 lub 9 MB pozwala uniknąć drugiej próby. I sprawdź, czy limit dotyczy każdego pliku, czy całej wysyłki — to nie to samo.',
      },
    ],
    tr: [
      {
        q: 'Bir e-posta eki için çok ağır bir PDF nasıl bölünür?',
        a: 'Bir maksimum boyut seçin — 5, 10, 20 veya 25 MB — ve VellumPDF belgeyi, her biri bu sınırın altında kalan birkaç parçaya böler, bir ZIP dosyasında teslim edilir.',
      },
      {
        q: 'Her parçanın boyutu tahmin mi ediliyor yoksa hassas olarak mı ölçülüyor?',
        a: 'Her parça gerçekten dışa aktarılan dosyada ölçülür, tahmin edilmez. Sınırın altına tek başına sığamayacak kadar ağır tek bir sayfa, kendi parçasını oluşturur ve işaretlenir.',
      },
      {
        q: 'Bu boyuta göre bölme ücretsiz mi ve yerel olarak mı işleniyor?',
        a: 'Evet, bölme tarayıcınızda hesaplanır, belge cihazınızdan çıkmadan, ücretsiz olarak ve sınır olmadan.',
      },
      {
        q: 'Bölme belirlenen sınıra tam olarak nasıl uyuyor?',
        a: 'Tahmin etmez, ölçer. Her parça için, araç ikili arama ile, gerçekten dışa aktarılan PDF’i sınırın altında kalan en fazla ardışık sayfa sayısını arar, her denemede oluşturulan dosyayı tartarak. Sayfa sayısı üzerinde basit bir orantıdan daha yavaştır, ama dosyayı gönderirken aşımı keşfetmenizi önleyen tek yöntemdir.',
      },
      {
        q: 'Tek bir sayfa tek başına sınırı aşarsa ne olur?',
        a: 'Kendi parçasını oluşturur ve sayfa numarasıyla birlikte uyarılırsınız. Yüksek çözünürlükte taranmış bir plan veya tam sayfa bir fotoğrafla olur. Bu durumda bölme hiçbir şey yapamaz: önce bu sayfayı sıkıştırma yoluyla veya taramanın çözünürlüğünü düşürerek hafifletmek gerekir.',
      },
      {
        q: 'Çevrimiçi bir gönderim için hangi sınır seçilmeli?',
        a: 'Duyurulan sınırdan bir marj eksiğini alın: 10 MB kabul eden bir portal, gönderim kodlandıktan sonra bazen 9,9 MB’lık bir dosyayı reddeder. 8 veya 9 MB’a bölmek ikinci denemeyi önler. Ve sınırın her dosya için mi yoksa tüm gönderim için mi geçerli olduğunu kontrol edin — aynı şey değildir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara membagi PDF yang terlalu besar untuk lampiran e-mail?',
        a: 'Pilih ukuran maksimum — 5, 10, 20, atau 25 MB — dan VellumPDF memotong dokumen menjadi beberapa bagian yang masing-masing tetap di bawah batas tersebut, dikirim dalam satu arsip ZIP.',
      },
      {
        q: 'Apakah ukuran setiap bagian diperkirakan atau diukur secara presisi?',
        a: 'Setiap bagian diukur dari berkas yang benar-benar diekspor, bukan perkiraan. Satu halaman tunggal yang terlalu besar untuk muat sendirian di bawah batas akan membentuk bagiannya sendiri dan tetap ditandai.',
      },
      {
        q: 'Apakah pembagian berdasarkan ukuran ini gratis dan diproses secara lokal?',
        a: 'Ya, pembagian dihitung di peramban Anda, tanpa dokumen meninggalkan perangkat Anda, gratis dan tanpa batas.',
      },
      {
        q: 'Bagaimana pembagian ini tepat mematuhi batas yang ditentukan?',
        a: 'Batas itu tidak diperkirakan, melainkan diukur. Untuk setiap bagian, alat ini mencari dengan pembagian dua jumlah halaman berurutan terbanyak yang PDF-nya, setelah benar-benar diekspor, tetap di bawah batas, dengan menimbang berkas yang dihasilkan pada setiap percobaan. Ini lebih lambat daripada perhitungan sederhana berdasarkan jumlah halaman, tetapi satu-satunya metode yang tidak membuat Anda menemukan pelanggaran batas saat mengunggah.',
      },
      {
        q: 'Apa yang terjadi jika satu halaman saja melebihi batas?',
        a: 'Halaman itu membentuk bagiannya sendiri dan Anda diberi tahu, disertai nomor halamannya. Ini terjadi pada denah hasil pindai beresolusi tinggi atau foto satu halaman penuh. Dalam kasus ini, pembagian tidak dapat berbuat apa-apa: halaman itu perlu diperkecil terlebih dahulu, melalui kompresi atau menurunkan resolusi pindaian.',
      },
      {
        q: 'Batas apa yang sebaiknya dipilih untuk unggahan daring?',
        a: 'Ambil batas yang diumumkan dikurangi sedikit margin: portal yang menerima 10 MB terkadang menolak berkas 9,9 MB setelah pengiriman disandikan. Membagi pada 8 atau 9 MB menghindari bolak-balik. Periksa juga apakah batas berlaku per berkas atau untuk seluruh unggahan — keduanya berbeda.',
      },
    ],
    nl: [
      {
        q: 'Hoe splits ik een pdf die te zwaar is voor een e-mailbijlage?',
        a: 'Kies een maximale grootte — 5, 10, 20 of 25 MB — en VellumPDF splitst het document in meerdere delen die elk onder die limiet blijven, geleverd in een ZIP-bestand.',
      },
      {
        q: 'Wordt de grootte van elk deel geschat of nauwkeurig gemeten?',
        a: 'Elk deel wordt gemeten aan het daadwerkelijk geëxporteerde bestand, niet geschat. Een afzonderlijke pagina die te zwaar is om alleen onder de limiet te blijven, vormt haar eigen deel en wordt gemarkeerd.',
      },
      {
        q: 'Is dit splitsen op grootte gratis en verloopt het lokaal?',
        a: 'Ja, het splitsen wordt berekend in uw browser, zonder dat het document uw apparaat verlaat, gratis en zonder limiet.',
      },
      {
        q: 'Hoe houdt het splitsen zich precies aan de ingestelde limiet?',
        a: 'Het schat niet, het meet. Voor elk deel zoekt de tool door middel van een tweedeling het grootste aantal opeenvolgende pagina’s waarvan de daadwerkelijk geëxporteerde pdf onder de limiet blijft, door het gegenereerde bestand bij elke poging te wegen. Dat is trager dan een simpele driehoeksmeting op basis van het aantal pagina’s, maar het is de enige methode waarbij u de overschrijding niet pas ontdekt op het moment dat u het bestand verstuurt.',
      },
      {
        q: 'Wat gebeurt er als een enkele pagina op zichzelf al de limiet overschrijdt?',
        a: 'Ze vormt haar eigen deel en u wordt gewaarschuwd, met het paginanummer. Dat gebeurt bij een in hoge resolutie gescande plattegrond of een foto van een volledige pagina. In dat geval kan het splitsen niets doen: eerst moet u die pagina verlichten, door compressie of door de scanresolutie te verlagen.',
      },
      {
        q: 'Welke limiet kies ik voor een online verzending?',
        a: 'Neem de aangekondigde limiet min een marge: een portaal dat 10 MB accepteert, weigert soms een bestand van 9,9 MB nadat de verzending is gecodeerd. Splitsen in delen van 8 of 9 MB voorkomt een tweede poging. En controleer of de limiet geldt per bestand of voor de hele verzending — dat is niet hetzelfde.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để chia một tệp PDF quá nặng để đính kèm email?',
        a: 'Chọn một dung lượng tối đa — 5, 10, 20 hoặc 25 MB — và VellumPDF sẽ chia tài liệu thành nhiều phần, mỗi phần đều nằm dưới giới hạn đó, được đóng gói trong một tệp nén ZIP.',
      },
      {
        q: 'Dung lượng của mỗi phần được ước tính hay đo chính xác?',
        a: 'Mỗi phần được đo trên tệp đã thực sự xuất ra, không phải ước tính. Một trang đơn lẻ quá nặng để tự nó nằm dưới giới hạn sẽ tạo thành phần riêng của nó và vẫn được đánh dấu.',
      },
      {
        q: 'Việc chia theo dung lượng này có miễn phí và xử lý tại chỗ không?',
        a: 'Có, việc chia được tính toán ngay trong trình duyệt của bạn, tài liệu không bao giờ rời khỏi thiết bị của bạn, miễn phí và không giới hạn.',
      },
      {
        q: 'Làm sao việc chia tuân thủ chính xác giới hạn đã đặt?',
        a: 'Nó không ước tính, mà đo trực tiếp. Với mỗi phần, công cụ dùng phương pháp tìm kiếm nhị phân để tìm chuỗi trang liên tiếp lớn nhất mà tệp PDF thực sự xuất ra vẫn nằm dưới giới hạn, cân tệp được tạo ra ở mỗi lần thử. Cách này chậm hơn một phép tính tỷ lệ đơn giản dựa trên số trang, nhưng là phương pháp duy nhất không để bạn phát hiện việc vượt quá giới hạn vào lúc nộp hồ sơ.',
      },
      {
        q: 'Điều gì xảy ra nếu một trang duy nhất đã vượt quá giới hạn?',
        a: 'Nó sẽ tạo thành phần riêng của nó và bạn sẽ được báo, kèm số trang cụ thể. Điều này xảy ra với một bản vẽ scan độ phân giải cao hoặc một bức ảnh chiếm trọn trang. Trong trường hợp đó việc chia không thể giúp gì được: cần giảm dung lượng trang đó trước, bằng cách nén hoặc giảm độ phân giải bản scan.',
      },
      {
        q: 'Nên chọn giới hạn nào cho một lần nộp hồ sơ trực tuyến?',
        a: 'Hãy lấy giới hạn đã công bố trừ đi một khoảng dự phòng: một cổng nộp chấp nhận 10 MB đôi khi vẫn từ chối một tệp 9,9 MB sau khi việc gửi được mã hóa. Chia ở mức 8 hoặc 9 MB sẽ tránh được lần thử thứ hai. Và hãy kiểm tra xem giới hạn áp dụng cho từng tệp hay cho toàn bộ lần nộp — hai điều này không giống nhau.',
      },
    ],
  },

  signets: {
    fr: [
      {
        q: 'Comment créer un sommaire cliquable dans un PDF qui n’en a pas ?',
        a: 'Un document sans signets part d’une liste vide : ajoutez vos propres entrées, chacune avec un titre et la page vers laquelle elle pointe, pour obtenir un plan cliquable.',
      },
      {
        q: 'Peut-on modifier les signets existants d’un PDF, pas seulement en créer ?',
        a: 'Oui, chaque signet peut être renommé, dirigé vers une autre page, indenté d’un niveau, déplacé ou supprimé ; le texte, les images et les polices du document restent inchangés.',
      },
      {
        q: 'Modifier les signets d’un PDF envoie-t-il le document à un serveur ?',
        a: 'Non, la lecture comme l’écriture des signets se font sur votre appareil ; le document n’est jamais transmis à un serveur, et l’outil est gratuit.',
      },
          {
        q: 'Quelle différence entre les signets et une table des matières ?',
        a: 'Les signets vivent dans le panneau latéral du lecteur : ils servent à naviguer, mais ne s’impriment pas et n’apparaissent pas dans le document. Une table des matières est une vraie page ajoutée au fichier, qui s’imprime avec le reste. Les deux se complètent, et VellumPDF propose un outil pour chacun.',
      },
      {
        q: 'Peut-on créer des sous-niveaux dans les signets ?',
        a: 'Oui. Chaque entrée porte un niveau d’indentation, et une entrée indentée devient l’enfant de celle qui la précède. Vous construisez ainsi une hiérarchie — parties, chapitres, sections — que le lecteur affiche sous forme d’arborescence dépliable.',
      },
      {
        q: 'Pourquoi certains signets importés pointent-ils sur la première page ?',
        a: 'Parce que leur destination est illisible dans le fichier d’origine : signet purement décoratif, lien externe, ou cible cassée par l’outil qui a produit le PDF. Plutôt que de perdre le titre, VellumPDF le conserve et le fait retomber sur la première page. Il suffit de corriger la page cible à la main.',
      },
    ],
    de: [
      {
        q: 'Wie erstellt man ein anklickbares Inhaltsverzeichnis in einem PDF ohne Lesezeichen?',
        a: 'Ein Dokument ohne Lesezeichen beginnt mit einer leeren Liste: Fügen Sie eigene Einträge hinzu, jeweils mit Titel und Zielseite, um ein anklickbares Verzeichnis zu erhalten.',
      },
      {
        q: 'Kann man bestehende Lesezeichen eines PDF bearbeiten, nicht nur neue erstellen?',
        a: 'Ja, jedes Lesezeichen lässt sich umbenennen, auf eine andere Seite richten, eine Ebene tiefer setzen, verschieben oder löschen; Text, Bilder und Schriften des Dokuments bleiben unverändert.',
      },
      {
        q: 'Wird das Dokument beim Bearbeiten der Lesezeichen an einen Server gesendet?',
        a: 'Nein, Lesen und Schreiben der Lesezeichen geschehen auf Ihrem Gerät; das Dokument wird nie an einen Server übermittelt, und das Werkzeug ist kostenlos.',
      },
          {
        q: 'Was ist der Unterschied zwischen Lesezeichen und einem Inhaltsverzeichnis?',
        a: 'Lesezeichen leben in der Seitenleiste des Lesegeräts: Sie dienen der Navigation, werden aber nicht gedruckt und erscheinen nicht im Dokument. Ein Inhaltsverzeichnis ist eine echte Seite in der Datei, die mitgedruckt wird. Beide ergänzen sich, und VellumPDF bietet für beides ein Werkzeug.',
      },
      {
        q: 'Lassen sich Unterebenen in den Lesezeichen anlegen?',
        a: 'Ja. Jeder Eintrag trägt eine Einrückungsebene, und ein eingerückter Eintrag wird zum Kind des vorangehenden. So bauen Sie eine Hierarchie auf — Teile, Kapitel, Abschnitte —, die das Lesegerät als aufklappbaren Baum anzeigt.',
      },
      {
        q: 'Warum zeigen manche importierten Lesezeichen auf die erste Seite?',
        a: 'Weil ihr Ziel in der Ursprungsdatei nicht lesbar ist: rein dekoratives Lesezeichen, externer Link oder ein Ziel, das das erzeugende Programm beschädigt hat. Statt den Titel zu verlieren, behält VellumPDF ihn und lässt ihn auf die erste Seite zeigen. Die Zielseite lässt sich von Hand korrigieren.',
      },
    ],
    it: [
      {
        q: 'Come si crea un sommario cliccabile in un PDF che non ne ha uno?',
        a: 'Un documento privo di segnalibri parte da un elenco vuoto: aggiunga le Sue voci, ciascuna con un titolo e la pagina a cui punta, per ottenere un piano cliccabile.',
      },
      {
        q: 'È possibile modificare i segnalibri esistenti di un PDF, non solo crearne di nuovi?',
        a: 'Sì, ogni segnalibro può essere rinominato, indirizzato a un’altra pagina, spostato di un livello, riordinato o eliminato; testo, immagini e caratteri del documento restano invariati.',
      },
      {
        q: 'Modificare i segnalibri di un PDF invia il documento a un server?',
        a: 'No, la lettura e la scrittura dei segnalibri avvengono sul Suo dispositivo; il documento non viene mai trasmesso a un server, e lo strumento è gratuito.',
      },
          {
        q: 'Qual è la differenza tra i segnalibri e un indice?',
        a: 'I segnalibri vivono nel pannello laterale del lettore: servono a navigare, ma non si stampano e non appaiono nel documento. Un indice è una vera pagina aggiunta al file, che si stampa con il resto. I due si completano, e VellumPDF offre uno strumento per ciascuno.',
      },
      {
        q: 'Si possono creare sottolivelli nei segnalibri?',
        a: 'Sì. Ogni voce porta un livello di rientro, e una voce rientrata diventa figlia di quella che la precede. Costruisce così una gerarchia — parti, capitoli, sezioni — che il lettore mostra come albero espandibile.',
      },
      {
        q: 'Perché alcuni segnalibri importati puntano alla prima pagina?',
        a: 'Perché la loro destinazione non è leggibile nel file d’origine: segnalibro puramente decorativo, collegamento esterno, o destinazione danneggiata dal programma che ha prodotto il PDF. Invece di perdere il titolo, VellumPDF lo conserva e lo fa puntare alla prima pagina. Basta correggere a mano la pagina di destinazione.',
      },
    ],
    en: [
      {
        q: 'How do I create a clickable outline in a PDF that has none?',
        a: 'A document with no bookmarks starts from an empty list: add your own entries, each with a title and the page it points to, until you have a clickable outline.',
      },
      {
        q: 'Can I edit a PDF’s existing bookmarks, not just create new ones?',
        a: 'Yes, every bookmark can be renamed, pointed at another page, indented one level, moved or deleted; the document’s text, images and fonts stay untouched.',
      },
      {
        q: 'Does editing a PDF’s bookmarks send the document to a server?',
        a: 'No, reading and writing the bookmarks both happen on your own device; the document is never sent to a server, and the tool is free.',
      },
          {
        q: 'What is the difference between bookmarks and a table of contents?',
        a: 'Bookmarks live in the reader’s side panel: they are there to navigate, but they do not print and do not appear in the document. A table of contents is a real page added to the file, printed with the rest. The two complement each other, and VellumPDF has a tool for each.',
      },
      {
        q: 'Can I create sub-levels in the bookmarks?',
        a: 'Yes. Each entry carries an indent level, and an indented entry becomes the child of the one above it. That is how you build a hierarchy — parts, chapters, sections — which the reader shows as a collapsible tree.',
      },
      {
        q: 'Why do some imported bookmarks point to the first page?',
        a: 'Because their destination cannot be read in the source file: a purely decorative bookmark, an external link, or a target broken by the program that produced the PDF. Rather than lose the title, VellumPDF keeps it and points it at the first page. You can then fix the target page by hand.',
      },
    ],
    es: [
      {
        q: '¿Cómo crear un índice interactivo en un PDF que no tiene ninguno?',
        a: 'Un documento sin marcadores parte de una lista vacía: añada sus propias entradas, cada una con un título y la página a la que apunta, para obtener un índice interactivo.',
      },
      {
        q: '¿Se pueden modificar los marcadores existentes de un PDF, no solo crear nuevos?',
        a: 'Sí, cada marcador puede renombrarse, dirigirse a otra página, sangrarse un nivel, desplazarse o eliminarse; el texto, las imágenes y las fuentes del documento permanecen sin cambios.',
      },
      {
        q: '¿Modificar los marcadores de un PDF envía el documento a un servidor?',
        a: 'No, tanto la lectura como la escritura de los marcadores se realizan en su dispositivo; el documento nunca se transmite a un servidor, y la herramienta es gratuita.',
      },
      {
        q: '¿Qué diferencia hay entre los marcadores y un índice de contenidos?',
        a: 'Los marcadores viven en el panel lateral del lector: sirven para navegar, pero no se imprimen ni aparecen en el documento. Un índice de contenidos es una página real añadida al archivo, que se imprime con el resto. Ambos se complementan, y VellumPDF ofrece una herramienta para cada uno.',
      },
      {
        q: '¿Se pueden crear subniveles en los marcadores?',
        a: 'Sí. Cada entrada lleva un nivel de sangría, y una entrada sangrada se convierte en hija de la que la precede. Así construye una jerarquía — partes, capítulos, secciones — que el lector muestra como un árbol desplegable.',
      },
      {
        q: '¿Por qué algunos marcadores importados apuntan a la primera página?',
        a: 'Porque su destino es ilegible en el archivo original: marcador puramente decorativo, enlace externo, o destino dañado por el programa que generó el PDF. En lugar de perder el título, VellumPDF lo conserva y hace que apunte a la primera página. Basta con corregir la página de destino a mano.',
      },
    ],
    pt: [
      {
        q: 'Como criar um sumário interativo em um PDF que não tem nenhum?',
        a: 'Um documento sem marcadores parte de uma lista vazia: acrescente as suas próprias entradas, cada uma com um título e a página para a qual aponta, para obter um sumário interativo.',
      },
      {
        q: 'Dá para alterar os marcadores existentes de um PDF, não só criar novos?',
        a: 'Sim, cada marcador pode ser renomeado, apontado para outra página, recuado um nível, movido ou excluído; o texto, as imagens e as fontes do documento permanecem sem mudanças.',
      },
      {
        q: 'Alterar os marcadores de um PDF envia o documento a um servidor?',
        a: 'Não, tanto a leitura quanto a escrita dos marcadores acontecem no seu dispositivo; o documento nunca é transmitido a um servidor, e a ferramenta é gratuita.',
      },
      {
        q: 'Qual a diferença entre os marcadores e um sumário?',
        a: 'Os marcadores ficam no painel lateral do leitor: servem para navegar, mas não são impressos nem aparecem no documento. Um sumário é uma página real acrescentada ao arquivo, que é impressa com o resto. Os dois se complementam, e o VellumPDF oferece uma ferramenta para cada um.',
      },
      {
        q: 'Dá para criar subníveis nos marcadores?',
        a: 'Sim. Cada entrada tem um nível de recuo, e uma entrada recuada se torna filha da que a precede. Assim você constrói uma hierarquia — partes, capítulos, seções — que o leitor exibe como uma árvore expansível.',
      },
      {
        q: 'Por que alguns marcadores importados apontam para a primeira página?',
        a: 'Porque o destino deles é ilegível no arquivo original: marcador puramente decorativo, link externo, ou destino danificado pelo programa que gerou o PDF. Em vez de perder o título, o VellumPDF o mantém e o faz apontar para a primeira página. Basta corrigir a página de destino à mão.',
      },
    ],
    hi: [
      {
        q: 'बिना विषय-सूची वाली PDF में क्लिक करने योग्य विषय-सूची कैसे बनाएँ?',
        a: 'बिना बुकमार्क वाला दस्तावेज़ एक खाली सूची से शुरू होता है: अपनी प्रविष्टियाँ जोड़ें, हर एक शीर्षक और उस पृष्ठ के साथ जिस पर वह ले जाती है, और आपको क्लिक करने योग्य रूपरेखा मिल जाती है।',
      },
      {
        q: 'क्या PDF के मौजूदा बुकमार्क बदले जा सकते हैं, सिर्फ़ नए बनाना ही नहीं?',
        a: 'हाँ, हर बुकमार्क का नाम बदला जा सकता है, उसे दूसरे पृष्ठ पर भेजा जा सकता है, एक स्तर भीतर किया जा सकता है, हिलाया या हटाया जा सकता है; दस्तावेज़ का टेक्स्ट, इमेज और फ़ॉन्ट जस के तस रहते हैं।',
      },
      {
        q: 'क्या PDF के बुकमार्क बदलने से दस्तावेज़ किसी सर्वर को जाता है?',
        a: 'नहीं, बुकमार्क पढ़ना और लिखना दोनों आपके डिवाइस पर होते हैं; दस्तावेज़ कभी किसी सर्वर को नहीं भेजा जाता, और टूल मुफ़्त है।',
      },
      {
        q: 'बुकमार्क और विषय-सूची में क्या फ़र्क़ है?',
        a: 'बुकमार्क रीडर के साइड पैनल में रहते हैं: वे नेविगेट करने के काम आते हैं, पर प्रिंट नहीं होते और दस्तावेज़ में दिखते नहीं। विषय-सूची फ़ाइल में जोड़ा गया असली पृष्ठ है, जो बाकी के साथ प्रिंट होता है। दोनों एक-दूसरे के पूरक हैं, और VellumPDF हर एक के लिए एक टूल देता है।',
      },
      {
        q: 'क्या बुकमार्क में उप-स्तर बनाए जा सकते हैं?',
        a: 'हाँ। हर प्रविष्टि के साथ एक इंडेंटेशन स्तर होता है, और भीतर की गई प्रविष्टि अपने से ठीक पहले वाली की संतान बन जाती है। इस तरह आप एक पदानुक्रम बनाते हैं — भाग, अध्याय, खंड — जिसे रीडर खुलने वाले वृक्ष के रूप में दिखाता है।',
      },
      {
        q: 'कुछ आयात किए गए बुकमार्क पहले पृष्ठ पर क्यों ले जाते हैं?',
        a: 'क्योंकि मूल फ़ाइल में उनका गंतव्य पढ़ने योग्य नहीं है: कोई महज़ सजावटी बुकमार्क, बाहरी लिंक, या PDF बनाने वाले टूल से टूटा हुआ लक्ष्य। शीर्षक गँवाने के बजाय VellumPDF उसे रखता है और पहले पृष्ठ पर टिका देता है। लक्ष्य पृष्ठ हाथ से सुधारना काफ़ी है।',
      },
    ],
    ar: [
      {
        q: 'كيف أنشئ فهرسًا قابلًا للنقر في ملف PDF لا يملك فهرسًا؟',
        a: 'المستند الذي لا إشارات مرجعية فيه ينطلق من قائمة فارغة: أضف مداخلك الخاصة، لكل منها عنوان والصفحة التي تشير إليها، للحصول على خطة قابلة للنقر.',
      },
      {
        q: 'هل يمكن تعديل الإشارات المرجعية الموجودة في ملف PDF، لا إنشاؤها فقط؟',
        a: 'نعم، يمكن إعادة تسمية كل إشارة مرجعية أو توجيهها إلى صفحة أخرى أو خفض مستواها أو نقلها أو حذفها؛ ويبقى نص المستند وصوره وخطوطه دون تغيير.',
      },
      {
        q: 'هل يرسل تعديل الإشارات المرجعية لملف PDF المستند إلى خادم؟',
        a: 'لا، تجري قراءة الإشارات المرجعية وكتابتها على جهازك؛ ولا يُرسل المستند إلى أي خادم، والأداة مجانية.',
      },
      {
        q: 'ما الفرق بين الإشارات المرجعية وجدول المحتويات؟',
        a: 'تعيش الإشارات المرجعية في اللوحة الجانبية للقارئ: فهي للتنقل، لكنها لا تُطبع ولا تظهر في المستند. أما جدول المحتويات فهو صفحة حقيقية تُضاف إلى الملف، وتُطبع مع الباقي. ويتكاملان، ويوفّر VellumPDF أداة لكل منهما.',
      },
      {
        q: 'هل يمكن إنشاء مستويات فرعية في الإشارات المرجعية؟',
        a: 'نعم. يحمل كل مدخل مستوى إزاحة، ويصبح المدخل المُزاح تابعًا للذي يسبقه. وهكذا تبني تسلسلًا هرميًا — أجزاء وفصولًا وأقسامًا — يعرضه القارئ على شكل شجرة قابلة للطي.',
      },
      {
        q: 'لماذا تشير بعض الإشارات المرجعية المستوردة إلى الصفحة الأولى؟',
        a: 'لأن وجهتها غير مقروءة في الملف الأصلي: إشارة زخرفية بحتة، أو رابط خارجي، أو هدف تعطّل بسبب الأداة التي أنتجت ملف PDF. وبدل أن يفقد العنوان، يحتفظ به VellumPDF ويُسقطه على الصفحة الأولى. ويكفي تصحيح الصفحة المستهدفة يدويًا.',
      },
    ],
    th: [
      {
        q: 'สร้างสารบัญที่คลิกได้ใน PDF ที่ไม่มีได้อย่างไร',
        a: 'เอกสารที่ไม่มีบุ๊กมาร์กเริ่มจากรายการว่าง เพิ่มรายการของคุณเอง แต่ละรายการมีชื่อและหน้าที่ชี้ไป เพื่อให้ได้โครงร่างที่คลิกได้',
      },
      {
        q: 'แก้ไขบุ๊กมาร์กที่มีอยู่ของ PDF ได้หรือไม่ ไม่ใช่แค่สร้างใหม่',
        a: 'ได้ บุ๊กมาร์กแต่ละรายการเปลี่ยนชื่อ ชี้ไปหน้าอื่น เยื้องเข้าหนึ่งระดับ ย้าย หรือลบได้ ข้อความ รูปภาพ และแบบอักษรของเอกสารไม่เปลี่ยนแปลง',
      },
      {
        q: 'การแก้ไขบุ๊กมาร์กของ PDF ส่งเอกสารไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ ทั้งการอ่านและการเขียนบุ๊กมาร์กเกิดขึ้นบนอุปกรณ์ของคุณ เอกสารไม่เคยถูกส่งไปยังเซิร์ฟเวอร์ และเครื่องมือฟรี',
      },
      {
        q: 'บุ๊กมาร์กต่างจากสารบัญอย่างไร',
        a: 'บุ๊กมาร์กอยู่ในแผงด้านข้างของโปรแกรมอ่าน ใช้สำหรับนำทาง แต่ไม่ถูกพิมพ์และไม่ปรากฏในเอกสาร สารบัญคือหน้าจริงที่เพิ่มลงในไฟล์ ซึ่งพิมพ์ไปพร้อมกับส่วนที่เหลือ ทั้งสองเสริมกัน และ VellumPDF มีเครื่องมือสำหรับแต่ละอย่าง',
      },
      {
        q: 'สร้างระดับย่อยในบุ๊กมาร์กได้หรือไม่',
        a: 'ได้ แต่ละรายการมีระดับการเยื้อง และรายการที่เยื้องกลายเป็นลูกของรายการก่อนหน้า คุณจึงสร้างลำดับชั้น ได้แก่ ภาค บท ตอน ที่โปรแกรมอ่านแสดงเป็นโครงสร้างต้นไม้ที่ขยายได้',
      },
      {
        q: 'ทำไมบุ๊กมาร์กที่นำเข้าบางรายการจึงชี้ไปที่หน้าแรก',
        a: 'เพราะปลายทางของบุ๊กมาร์กอ่านไม่ได้ในไฟล์ต้นฉบับ อาจเป็นบุ๊กมาร์กเพื่อการตกแต่งล้วน ๆ ลิงก์ภายนอก หรือเป้าหมายที่เสียหายโดยเครื่องมือที่สร้าง PDF แทนที่จะสูญเสียชื่อ VellumPDF เก็บชื่อไว้และให้ไปที่หน้าแรก เพียงแก้หน้าปลายทางด้วยมือ',
      },
    ],
    ja: [
      {
        q: 'しおりのないPDFに、インタラクティブな目次を作るには？',
        a: 'しおりのないドキュメントは、空の一覧から始まります。自分で項目を追加してください。各項目に、タイトルと、移動先のページを指定すると、インタラクティブな目次が得られます。',
      },
      {
        q: '新しく作るだけでなく、PDFにある既存のしおりも、変更できますか？',
        a: 'はい。各しおりは、名前の変更、別のページへの移動先の変更、階層を1段下げる、移動、削除ができます。ドキュメントのテキスト、画像、フォントは、変わりません。',
      },
      {
        q: 'PDFのしおりを変更すると、ドキュメントはサーバーに送られますか？',
        a: 'いいえ。しおりの読み取りも書き込みも、お使いのデバイス上で行われます。ドキュメントがサーバーに送信されることはなく、ツールは無料です。',
      },
      {
        q: 'しおりと目次は、どう違いますか？',
        a: 'しおりは、ビューアーの側面のパネルにあり、移動のためのものです。印刷されませんし、ドキュメントの中にも現れません。目次は、ファイルに追加される実際のページで、ほかの部分と一緒に印刷されます。2つは補い合うもので、VellumPDFには、それぞれのためのツールがあります。',
      },
      {
        q: 'しおりに、階層（サブレベル）を作れますか？',
        a: 'はい。各項目には、字下げの階層があり、字下げした項目は、その前にある項目の子になります。こうして、部、章、節のような階層を作ると、ビューアーが、展開できるツリーとして表示します。',
      },
      {
        q: '取り込んだしおりの一部が、1ページ目を指しているのは、なぜですか？',
        a: '元のファイルで、その移動先が読み取れないためです。単なる装飾のしおり、外部へのリンク、PDFを作ったソフトによって壊れた移動先などです。タイトルを失う代わりに、VellumPDFはそれを残し、1ページ目を指すようにします。移動先のページを、手で直せば済みます。',
      },
    ],
    uk: [
      {
        q: 'Як створити клікабельний зміст у PDF, який його не має?',
        a: 'Документ без закладок починається з порожнього списку: додайте власні записи, кожен із заголовком і сторінкою, на яку він вказує, щоб отримати клікабельний план.',
      },
      {
        q: 'Чи можна змінювати наявні закладки PDF, а не лише створювати?',
        a: 'Так, кожну закладку можна перейменувати, спрямувати на іншу сторінку, зсунути на рівень, перемістити чи видалити; текст, зображення та шрифти документа залишаються без змін.',
      },
      {
        q: 'Чи зміна закладок PDF надсилає документ на сервер?',
        a: 'Ні, і читання, і запис закладок відбуваються на Вашому пристрої; документ ніколи не передається на сервер, а інструмент безкоштовний.',
      },
      {
        q: 'Яка різниця між закладками та змістом?',
        a: 'Закладки живуть у бічній панелі переглядача: вони слугують для навігації, але не друкуються й не зʼявляються в документі. Зміст — це справжня сторінка, додана до файлу, яка друкується разом з рештою. Обидва доповнюють один одного, і VellumPDF пропонує окремий інструмент для кожного.',
      },
      {
        q: 'Чи можна створювати підрівні в закладках?',
        a: 'Так. Кожен запис має рівень відступу, а запис із відступом стає дочірнім щодо попереднього. Так Ви будуєте ієрархію (частини, розділи, підрозділи), яку переглядач показує як розгортуване дерево.',
      },
      {
        q: 'Чому деякі імпортовані закладки вказують на першу сторінку?',
        a: 'Тому що їхнє призначення нечитабельне у вихідному файлі: суто декоративна закладка, зовнішнє посилання чи ціль, зламана інструментом, що створив PDF. Замість того щоб втратити заголовок, VellumPDF зберігає його й повертає на першу сторінку. Достатньо виправити цільову сторінку вручну.',
      },
    ],
    ko: [
      {
        q: '목차가 전혀 없는 PDF에 대화형 목차를 만들려면 어떻게 하나요?',
        a: '책갈피가 없는 문서는 빈 목록에서 시작합니다. 제목과 이동할 페이지를 가진 항목을 직접 추가하면 대화형 목차가 만들어집니다.',
      },
      {
        q: '새로 만드는 것뿐 아니라 PDF에 이미 있는 책갈피도 수정할 수 있나요?',
        a: '네, 각 책갈피는 이름을 바꾸고, 다른 페이지로 연결하고, 한 단계 들여쓰고, 옮기고, 삭제할 수 있습니다. 문서의 텍스트, 이미지, 글꼴은 그대로 유지됩니다.',
      },
      {
        q: 'PDF의 책갈피를 수정하면 문서가 서버로 전송되나요?',
        a: '아니요, 책갈피를 읽고 쓰는 일은 모두 사용자의 기기에서 이루어지며 문서는 서버로 전송되지 않습니다. 도구는 무료입니다.',
      },
      {
        q: '책갈피와 목차는 무엇이 다른가요?',
        a: '책갈피는 뷰어의 측면 패널에 표시됩니다. 이동에는 쓰이지만 인쇄되지 않고 문서에 나타나지도 않습니다. 목차는 파일에 추가되는 실제 페이지로, 나머지와 함께 인쇄됩니다. 둘은 서로 보완하며, VellumPDF는 각각을 위한 도구를 제공합니다.',
      },
      {
        q: '책갈피에 하위 단계를 만들 수 있나요?',
        a: '네. 각 항목에는 들여쓰기 단계가 있으며, 들여쓴 항목은 바로 앞 항목의 하위 항목이 됩니다. 이렇게 부, 장, 절 같은 계층 구조를 만들면 뷰어가 펼칠 수 있는 트리로 표시합니다.',
      },
      {
        q: '가져온 책갈피 중 일부가 첫 페이지를 가리키는 이유는 무엇인가요?',
        a: '원본 파일에서 이동할 위치를 읽을 수 없기 때문입니다. 순전히 장식용인 책갈피, 외부 링크, 또는 PDF를 만든 프로그램 때문에 손상된 대상일 수 있습니다. VellumPDF는 제목을 잃지 않도록 책갈피를 유지하고 첫 페이지를 가리키게 합니다. 이동할 페이지는 직접 고치면 됩니다.',
      },
    ],
    ru: [
      {
        q: 'Как создать кликабельное оглавление в PDF, где его нет?',
        a: 'Документ без закладок начинает с пустого списка: добавьте собственные пункты, каждый с названием и страницей, на которую он указывает, — и получите кликабельный план.',
      },
      {
        q: 'Можно ли изменять уже имеющиеся закладки PDF, а не только создавать их?',
        a: 'Да, каждую закладку можно переименовать, направить на другую страницу, сдвинуть на один уровень, переместить или удалить; текст, изображения и шрифты документа остаются без изменений.',
      },
      {
        q: 'Отправляет ли изменение закладок PDF документ на сервер?',
        a: 'Нет, и чтение, и запись закладок выполняются на вашем устройстве; документ никогда не передаётся на сервер, а инструмент бесплатный.',
      },
      {
        q: 'В чём разница между закладками и оглавлением?',
        a: 'Закладки живут на боковой панели программы просмотра: они служат для навигации, но не печатаются и не появляются в документе. Оглавление — это настоящая страница, добавленная в файл, которая печатается вместе с остальным. Они дополняют друг друга, и у VellumPDF есть отдельный инструмент для каждого.',
      },
      {
        q: 'Можно ли создавать подуровни в закладках?',
        a: 'Да. У каждого пункта есть уровень отступа, а пункт с отступом становится дочерним по отношению к предыдущему. Так вы строите иерархию — части, главы, разделы, — которую программа просмотра показывает в виде раскрывающегося дерева.',
      },
      {
        q: 'Почему некоторые импортированные закладки указывают на первую страницу?',
        a: 'Потому что их назначение нечитаемо в исходном файле: чисто декоративная закладка, внешняя ссылка или цель, испорченная инструментом, создавшим PDF. Чтобы не потерять название, VellumPDF сохраняет его и отправляет на первую страницу. Достаточно исправить целевую страницу вручную.',
      },
    ],
    zh: [
      {
        q: '如何在没有目录的 PDF 中，创建可点击的目录？',
        a: '没有书签的文档，从一个空列表开始：添加您自己的条目，每个条目带有标题和所指向的页面，就能得到可点击的大纲。',
      },
      {
        q: '可以修改 PDF 中已有的书签，而不只是创建吗？',
        a: '可以，每个书签都可以重命名、指向另一页、缩进一级、移动或删除；文档中的文字、图片和字体保持不变。',
      },
      {
        q: '修改 PDF 的书签，会把文档发送到服务器吗？',
        a: '不会，书签的读取和写入都在您的设备上进行；文档绝不会被传输到服务器，而且这个工具免费。',
      },
      {
        q: '书签和目录有什么区别？',
        a: '书签位于阅读器的侧边栏中：它们用于导航，但不会被打印，也不会出现在文档里。目录则是真正添加到文件中的一页，会和其余部分一起打印。两者相辅相成，VellumPDF 为每一种都提供了一个工具。',
      },
      {
        q: '可以在书签中创建子级吗？',
        a: '可以。每个条目都带有缩进级别，缩进后的条目，会成为它前一个条目的子项。这样，您就建立了一个层级——部分、章节、小节——阅读器会把它显示为可展开的树状结构。',
      },
      {
        q: '为什么有些导入的书签指向第一页？',
        a: '因为它们的目标在原始文件中无法读取：纯装饰性的书签、外部链接，或者被生成该 PDF 的工具弄坏的目标。VellumPDF 没有丢掉这个标题，而是保留了它，并让它落回第一页。只需手动更正目标页即可。',
      },
    ],
    pl: [
      {
        q: 'Jak utworzyć interaktywny spis treści w pliku PDF, który go nie ma?',
        a: 'Dokument bez zakładek zaczyna od pustej listy: dodaj swoje własne pozycje, każdą z tytułem i stroną, do której prowadzi, aby uzyskać interaktywny spis treści.',
      },
      {
        q: 'Czy można zmienić istniejące zakładki pliku PDF, a nie tylko tworzyć nowe?',
        a: 'Tak, każdą zakładkę można zmienić nazwę, skierować na inną stronę, obniżyć o poziom, przenieść lub usunąć; tekst, obrazy i czcionki dokumentu pozostają bez zmian.',
      },
      {
        q: 'Czy zmiana zakładek pliku PDF wysyła dokument na serwer?',
        a: 'Nie, zarówno odczyt, jak i zapis zakładek odbywa się na Twoim urządzeniu; dokument nigdy nie jest przekazywany na serwer, a narzędzie jest darmowe.',
      },
      {
        q: 'Jaka jest różnica między zakładkami a spisem treści?',
        a: 'Zakładki znajdują się w bocznym panelu czytnika: służą do nawigacji, ale nie są drukowane ani nie pojawiają się w dokumencie. Spis treści to prawdziwa strona dodana do pliku, drukowana wraz z resztą. Oba się uzupełniają, a VellumPDF oferuje narzędzie dla każdego z nich.',
      },
      {
        q: 'Czy można tworzyć podpoziomy w zakładkach?',
        a: 'Tak. Każda pozycja ma poziom wcięcia, a wcięta pozycja staje się dzieckiem poprzedzającej. W ten sposób budujesz hierarchię — części, rozdziały, sekcje — którą czytnik wyświetla jako rozwijalne drzewo.',
      },
      {
        q: 'Dlaczego niektóre zaimportowane zakładki wskazują na pierwszą stronę?',
        a: 'Ponieważ ich cel jest nieczytelny w oryginalnym pliku: czysto dekoracyjna zakładka, link zewnętrzny, albo cel uszkodzony przez program, który utworzył plik PDF. Zamiast tracić tytuł, VellumPDF go zachowuje i kieruje na pierwszą stronę. Wystarczy ręcznie poprawić stronę docelową.',
      },
    ],
    tr: [
      {
        q: 'Hiç yer imi olmayan bir PDF’te etkileşimli bir içindekiler nasıl oluşturulur?',
        a: 'Yer imi olmayan bir belge boş bir listeyle başlar: etkileşimli bir içindekiler elde etmek için kendi girişlerinizi, her biri bir başlık ve işaret ettiği sayfayla birlikte ekleyin.',
      },
      {
        q: 'Bir PDF’in mevcut yer imleri değiştirilebilir mi, yalnızca yenileri oluşturulmaz mı?',
        a: 'Evet, her yer imi yeniden adlandırılabilir, başka bir sayfaya yönlendirilebilir, bir seviye girintili yapılabilir, taşınabilir veya silinebilir; belgenin metni, görselleri ve yazı tipleri değişmeden kalır.',
      },
      {
        q: 'Bir PDF’in yer imlerini değiştirmek belgeyi bir sunucuya mı gönderiyor?',
        a: 'Hayır, hem yer imlerinin okunması hem de yazılması cihazınızda gerçekleşir; belge asla bir sunucuya iletilmez, ve araç ücretsizdir.',
      },
      {
        q: 'Yer imleri ile bir içindekiler arasındaki fark nedir?',
        a: 'Yer imleri okuyucunun yan panelinde kalır: gezinmeye yarar, ama yazdırılmaz ve belgede görünmez. Bir içindekiler, dosyaya eklenen gerçek bir sayfadır, geri kalanıyla birlikte yazdırılır. İkisi birbirini tamamlar, ve VellumPDF her biri için bir araç sunar.',
      },
      {
        q: 'Yer imlerinde alt seviyeler oluşturulabilir mi?',
        a: 'Evet. Her giriş bir girinti seviyesine sahiptir, ve girintili bir giriş kendisinden önceki girişin çocuğu haline gelir. Böylece okuyucunun genişletilebilir bir ağaç olarak gösterdiği bir hiyerarşi — bölümler, kitaplar, kısımlar — oluşturursunuz.',
      },
      {
        q: 'Bazı içe aktarılan yer imleri neden ilk sayfaya işaret ediyor?',
        a: 'Çünkü hedefleri orijinal dosyada okunamaz: tamamen dekoratif bir yer imi, harici bir bağlantı, veya PDF’i oluşturan programın bozduğu bir hedef. Başlığı kaybetmek yerine, VellumPDF onu korur ve ilk sayfaya işaret etmesini sağlar. Hedef sayfayı elle düzeltmeniz yeterlidir.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara membuat daftar isi yang dapat diklik pada PDF yang belum memilikinya?',
        a: 'Dokumen tanpa markah dimulai dari daftar kosong: tambahkan entri Anda sendiri, masing-masing dengan judul dan halaman tujuannya, untuk mendapatkan peta yang dapat diklik.',
      },
      {
        q: 'Bisakah markah PDF yang sudah ada diubah, bukan hanya dibuat?',
        a: 'Bisa, setiap markah dapat diganti namanya, diarahkan ke halaman lain, diindentasi satu tingkat, dipindahkan, atau dihapus; teks, gambar, dan font dokumen tetap tidak berubah.',
      },
      {
        q: 'Apakah mengubah markah PDF mengirim dokumen ke server?',
        a: 'Tidak, pembacaan maupun penulisan markah dilakukan di perangkat Anda; dokumen tidak pernah dikirim ke server, dan alat ini gratis.',
      },
      {
        q: 'Apa perbedaan antara markah dan daftar isi?',
        a: 'Markah hidup di panel samping pembaca: berguna untuk navigasi, tetapi tidak tercetak dan tidak muncul dalam dokumen. Daftar isi adalah halaman sungguhan yang ditambahkan ke berkas, yang tercetak bersama sisanya. Keduanya saling melengkapi, dan VellumPDF menyediakan alat untuk masing-masing.',
      },
      {
        q: 'Bisakah sub-tingkat dibuat dalam markah?',
        a: 'Bisa. Setiap entri memiliki tingkat indentasi, dan entri yang diindentasi menjadi anak dari entri sebelumnya. Dengan begitu Anda membangun hierarki — bagian, bab, seksi — yang ditampilkan pembaca sebagai struktur pohon yang dapat dibuka.',
      },
      {
        q: 'Mengapa beberapa markah yang diimpor mengarah ke halaman pertama?',
        a: 'Karena tujuannya tidak dapat dibaca dalam berkas asli: markah yang murni dekoratif, tautan eksternal, atau target yang rusak akibat alat yang menghasilkan PDF tersebut. Alih-alih kehilangan judulnya, VellumPDF mempertahankannya dan mengarahkannya ke halaman pertama. Anda tinggal memperbaiki halaman tujuan secara manual.',
      },
    ],
    nl: [
      {
        q: 'Hoe maak ik een interactieve inhoudsopgave in een pdf die er nog geen heeft?',
        a: 'Een document zonder bladwijzers begint met een lege lijst: voeg uw eigen items toe, elk met een titel en de pagina waarnaar wordt verwezen, om een interactieve inhoudsopgave te krijgen.',
      },
      {
        q: 'Kan ik bestaande bladwijzers van een pdf wijzigen, niet alleen nieuwe maken?',
        a: 'Ja, elke bladwijzer kan worden hernoemd, naar een andere pagina worden verwezen, een niveau worden ingesprongen, verplaatst of verwijderd; de tekst, de afbeeldingen en de lettertypen van het document blijven ongewijzigd.',
      },
      {
        q: 'Verstuurt het wijzigen van de bladwijzers van een pdf het document naar een server?',
        a: 'Nee, zowel het lezen als het schrijven van de bladwijzers gebeurt op uw apparaat; het document wordt nooit naar een server verzonden, en de tool is gratis.',
      },
      {
        q: 'Wat is het verschil tussen bladwijzers en een inhoudsopgave?',
        a: 'Bladwijzers staan in het zijpaneel van de lezer: ze dienen om te navigeren, maar worden niet afgedrukt en verschijnen niet in het document. Een inhoudsopgave is een echte pagina die aan het bestand wordt toegevoegd en die met de rest wordt afgedrukt. De twee vullen elkaar aan, en VellumPDF biedt voor elk een aparte tool.',
      },
      {
        q: 'Kan ik subniveaus maken binnen de bladwijzers?',
        a: 'Ja. Elk item heeft een inspringniveau, en een ingesprongen item wordt een onderliggend item van het item ervoor. Zo bouwt u een hiërarchie — delen, hoofdstukken, secties — die de lezer als een uitklapbare boomstructuur toont.',
      },
      {
        q: 'Waarom verwijzen sommige geïmporteerde bladwijzers naar de eerste pagina?',
        a: 'Omdat hun bestemming onleesbaar is in het oorspronkelijke bestand: een puur decoratieve bladwijzer, een externe link, of een bestemming die is beschadigd door het programma dat de pdf heeft gemaakt. In plaats van de titel te verliezen, behoudt VellumPDF deze en laat hem verwijzen naar de eerste pagina. U hoeft alleen de doelpagina handmatig te corrigeren.',
      },
    ],
    vi: [
      {
        q: 'Làm sao để tạo mục lục có thể nhấp trong một tệp PDF chưa có mục lục?',
        a: 'Một tài liệu không có dấu trang bắt đầu từ một danh sách trống: hãy thêm các mục của riêng bạn, mỗi mục kèm một tiêu đề và trang mà nó trỏ tới, để có được một mục lục có thể nhấp.',
      },
      {
        q: 'Có thể chỉnh sửa các dấu trang đã có sẵn của một tệp PDF, chứ không chỉ tạo mới không?',
        a: 'Có, mỗi dấu trang đều có thể đổi tên, trỏ đến trang khác, thụt vào một cấp, di chuyển hoặc xóa; văn bản, hình ảnh và phông chữ của tài liệu vẫn giữ nguyên không đổi.',
      },
      {
        q: 'Việc chỉnh sửa dấu trang của một tệp PDF có gửi tài liệu lên máy chủ không?',
        a: 'Không, cả việc đọc lẫn việc ghi dấu trang đều diễn ra ngay trên thiết bị của bạn; tài liệu không bao giờ được gửi đến máy chủ, và công cụ này miễn phí.',
      },
      {
        q: 'Khác biệt giữa dấu trang và mục lục là gì?',
        a: 'Dấu trang nằm trong bảng điều hướng bên cạnh của trình đọc: chúng dùng để điều hướng, nhưng không được in ra và không xuất hiện trong tài liệu. Mục lục là một trang thật được thêm vào tệp, được in cùng với phần còn lại. Cả hai bổ sung cho nhau, và VellumPDF có một công cụ riêng cho mỗi loại.',
      },
      {
        q: 'Có thể tạo các cấp con trong dấu trang không?',
        a: 'Có. Mỗi mục mang một cấp độ thụt lề, và một mục được thụt lề sẽ trở thành mục con của mục đứng trước nó. Đó là cách bạn xây dựng một cấu trúc phân cấp — phần, chương, mục — mà trình đọc hiển thị dưới dạng cây có thể mở rộng.',
      },
      {
        q: 'Vì sao một số dấu trang được nhập vào lại trỏ đến trang đầu tiên?',
        a: 'Vì đích đến của chúng không đọc được trong tệp gốc: một dấu trang thuần túy trang trí, một liên kết ngoài, hoặc một đích bị hỏng do phần mềm đã tạo ra tệp PDF. Thay vì làm mất tiêu đề, VellumPDF giữ lại nó và trỏ về trang đầu tiên. Bạn chỉ cần tự sửa lại trang đích theo cách thủ công.',
      },
    ],
  },
}
