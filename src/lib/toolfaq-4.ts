import type { Lang } from './i18n'

export interface ToolFaqEntry {
  q: string
  a: string
}

/** Rempli par la fournee SEO — vide tant que la redaction n est pas livree. */
export const toolFaq4: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  deverrouiller: {
    fr: [
      {
        q: 'VellumPDF peut-il retrouver un mot de passe PDF oublié ?',
        a: 'Non, VellumPDF n’est pas un outil de cassage de mot de passe. Il retire la protection d’un PDF dont vous connaissez déjà le mot de passe, ou dont vous êtes l’ayant droit légitime. Sans ce mot de passe, aucune opération n’est possible.',
      },
      {
        q: 'Comment déverrouiller un PDF protégé par mot de passe ?',
        a: 'Déposez le fichier : si une protection à l’ouverture existe, saisissez le mot de passe demandé, puis téléchargez la version sans restriction. Si le PDF n’avait pas de mot de passe d’ouverture mais seulement des restrictions d’impression, de copie ou de modification, celles-ci sont retirées automatiquement. L’opération se fait entièrement dans votre navigateur, en quelques secondes.',
      },
      {
        q: 'Mes fichiers sont-ils envoyés sur un serveur pour être déverrouillés ?',
        a: 'Non, le traitement s’effectue localement, sur votre appareil, sans transmission du document à un serveur. VellumPDF est gratuit et ne conserve aucune copie de vos fichiers.',
      },
          {
        q: 'Quelle est la différence entre retirer une protection connue et casser un chiffrement ?',
        a: 'VellumPDF retire une protection dont vous connaissez déjà le mot de passe, ou qui n’exigeait qu’un mot de passe propriétaire sans mot de passe d’ouverture — ce dernier cas ne demande même aucune saisie. Il ne tente jamais de deviner ou de casser un chiffrement dont vous n’avez pas la clé : sans le mot de passe d’ouverture correct, l’outil renvoie « mot de passe incorrect » et s’arrête là.',
      },
      {
        q: 'Comment VellumPDF sait-il qu’un fichier est chiffré avant même que vous cliquiez ?',
        a: 'Une vérification locale recherche la présence de la mention « /Encrypt » vers la fin du fichier, là où se trouve généralement le dictionnaire de chiffrement d’un PDF, pour afficher un badge indicatif. Ce badge ne fait qu’orienter l’interface : c’est le résultat réel de la tentative de déverrouillage, pas cette détection, qui décide si un mot de passe vous est demandé.',
      },
      {
        q: 'Faut-il saisir un mot de passe si le PDF n’a que des restrictions d’impression ou de copie ?',
        a: 'Non. VellumPDF tente d’abord un déverrouillage sans mot de passe dès l’import du fichier ; si cela suffit — cas d’un PDF verrouillé seulement par des restrictions, sans mot de passe d’ouverture —, elles sont retirées immédiatement et aucun champ ne s’affiche. Le champ mot de passe n’apparaît que si un mot de passe d’ouverture est réellement exigé.',
      },
    ],
    de: [
      {
        q: 'Kann VellumPDF ein vergessenes PDF-Passwort wiederherstellen?',
        a: 'Nein, VellumPDF ist kein Werkzeug zum Knacken von Passwörtern. Es entfernt den Schutz eines PDF, dessen Passwort Sie bereits kennen oder an dem Sie rechtmässig berechtigt sind. Ohne dieses Passwort ist keine Bearbeitung möglich.',
      },
      {
        q: 'Wie entsperrt man ein passwortgeschütztes PDF?',
        a: 'Legen Sie die Datei ab: Falls ein Öffnungspasswort verlangt wird, geben Sie es ein, und laden Sie anschliessend die Version ohne Schutz herunter. Hatte das PDF kein Öffnungspasswort, sondern nur Einschränkungen beim Drucken, Kopieren oder Bearbeiten, werden diese automatisch entfernt. Der Vorgang läuft vollständig in Ihrem Browser ab, innerhalb weniger Sekunden.',
      },
      {
        q: 'Werden meine Dateien zum Entsperren an einen Server gesendet?',
        a: 'Nein, die Verarbeitung erfolgt lokal auf Ihrem Gerät, ohne dass das Dokument an einen Server übermittelt wird. VellumPDF ist kostenlos und speichert keine Kopie Ihrer Dateien.',
      },
          {
        q: 'Was unterscheidet das Entfernen eines bekannten Schutzes vom Knacken einer Verschlüsselung?',
        a: 'VellumPDF entfernt einen Schutz, dessen Passwort Sie bereits kennen, oder der nur ein Eigentümerpasswort ohne Öffnungspasswort verlangte — Letzteres benötigt nicht einmal eine Eingabe. Es versucht nie, eine Verschlüsselung zu erraten oder zu knacken, zu der Sie den Schlüssel nicht besitzen: Ohne das richtige Öffnungspasswort meldet das Werkzeug «falsches Passwort» und bricht dort ab.',
      },
      {
        q: 'Woher weiss VellumPDF schon vor dem Klick, dass eine Datei verschlüsselt ist?',
        a: 'Eine lokale Prüfung sucht gegen Ende der Datei nach der Zeichenfolge «/Encrypt», wo das Verschlüsselungs-Dictionary eines PDF üblicherweise steht, um ein hinweisendes Abzeichen anzuzeigen. Dieses Abzeichen dient nur der Orientierung in der Oberfläche: Ob tatsächlich ein Passwort verlangt wird, entscheidet das Ergebnis des Entsperrversuchs, nicht diese Erkennung.',
      },
      {
        q: 'Muss ich ein Passwort eingeben, wenn das PDF nur Druck- oder Kopiereinschränkungen hat?',
        a: 'Nein. VellumPDF versucht beim Ablegen der Datei zunächst ein Entsperren ohne Passwort; genügt das — der Fall eines PDF, das nur Einschränkungen ohne Öffnungspasswort trägt —, werden diese sofort entfernt, ohne dass ein Eingabefeld erscheint. Das Passwortfeld zeigt sich nur, wenn tatsächlich ein Öffnungspasswort verlangt wird.',
      },
    ],
    it: [
      {
        q: 'VellumPDF può recuperare una password PDF dimenticata?',
        a: 'No, VellumPDF non è uno strumento per craccare password. Rimuove la protezione di un PDF di cui Lei conosce già la password, o di cui è l’avente diritto legittimo. Senza tale password non è possibile alcuna operazione.',
      },
      {
        q: 'Come si sblocca un PDF protetto da password?',
        a: 'Depositi il file: se è richiesta una password di apertura, la inserisca, quindi scarichi la versione senza protezione. Se il PDF non aveva password di apertura ma solo restrizioni di stampa, copia o modifica, queste vengono rimosse automaticamente. L’operazione avviene interamente nel Suo browser, in pochi secondi.',
      },
      {
        q: 'I miei file vengono inviati a un server per essere sbloccati?',
        a: 'No, l’elaborazione avviene localmente sul Suo dispositivo, senza trasmissione del documento a un server. VellumPDF è gratuito e non conserva alcuna copia dei Suoi file.',
      },
          {
        q: 'Qual è la differenza tra rimuovere una protezione nota e forzare una cifratura?',
        a: 'VellumPDF rimuove una protezione di cui Lei conosce già la password, o che richiedeva solo una password proprietaria senza password di apertura — quest’ultimo caso non richiede nemmeno di digitare nulla. Non tenta mai di indovinare o forzare una cifratura di cui non possiede la chiave: senza la password di apertura corretta, lo strumento restituisce «password errata» e si ferma lì.',
      },
      {
        q: 'Come fa VellumPDF a sapere che un file è cifrato ancora prima che Lei clicchi?',
        a: 'Un controllo locale cerca la presenza della dicitura «/Encrypt» verso la fine del file, dove si trova solitamente il dizionario di cifratura di un PDF, per mostrare un’etichetta indicativa. Questa etichetta serve solo a orientare l’interfaccia: è il risultato reale del tentativo di sblocco, non questo rilevamento, a decidere se Le viene chiesta una password.',
      },
      {
        q: 'Bisogna digitare una password se il PDF ha solo restrizioni di stampa o copia?',
        a: 'No. VellumPDF tenta prima uno sblocco senza password appena il file viene caricato; se questo basta — caso di un PDF bloccato solo da restrizioni, senza password di apertura —, queste vengono rimosse immediatamente e non compare alcun campo. Il campo password appare solo se è davvero richiesta una password di apertura.',
      },
    ],
    en: [
      {
        q: 'Can VellumPDF recover a forgotten PDF password?',
        a: 'No, VellumPDF is not a password-cracking tool. It removes the protection from a PDF whose password you already know, or to which you are legitimately entitled. Without that password, no operation is possible.',
      },
      {
        q: 'How do I unlock a password-protected PDF?',
        a: 'Drop in the file: if an opening password is required, enter it, then download the version without protection. If the PDF had no opening password but only restrictions on printing, copying or editing, those are removed automatically. The whole process runs in your browser, in a few seconds.',
      },
      {
        q: 'Are my files sent to a server to be unlocked?',
        a: 'No, processing happens locally on your device, without the document being transmitted to a server. VellumPDF is free and keeps no copy of your files.',
      },
          {
        q: 'What is the difference between removing a known protection and breaking an encryption?',
        a: 'VellumPDF removes a protection whose password you already know, or one that only required an owner password with no opening password — the latter case needs no input at all. It never tries to guess or break an encryption you don’t hold the key to: without the correct opening password, the tool returns “incorrect password” and stops there.',
      },
      {
        q: 'How does VellumPDF know a file is encrypted before you even click?',
        a: 'A local check looks for the string “/Encrypt” near the end of the file, where a PDF’s encryption dictionary is usually located, to display an indicative badge. That badge only guides the interface: it is the actual result of the unlock attempt, not this detection, that decides whether you are asked for a password.',
      },
      {
        q: 'Do I need to enter a password if the PDF only has printing or copying restrictions?',
        a: 'No. VellumPDF first tries to unlock the file with no password as soon as it is uploaded; if that succeeds — the case of a PDF locked only by restrictions, with no opening password — they are removed immediately and no field appears. The password field only shows up when an opening password is genuinely required.',
      },
    ],
    es: [
      {
        q: '¿Puede VellumPDF recuperar una contraseña de PDF olvidada?',
        a: 'No, VellumPDF no es una herramienta para descifrar contraseñas. Elimina la protección de un PDF cuya contraseña usted ya conoce, o del que es el legítimo titular de los derechos. Sin esa contraseña, ninguna operación es posible.',
      },
      {
        q: '¿Cómo desbloquear un PDF protegido por contraseña?',
        a: 'Suelte el archivo: si existe una contraseña de apertura, introdúzcala, y luego descargue la versión sin restricciones. Si el PDF no tenía contraseña de apertura sino solo restricciones de impresión, copia o modificación, estas se retiran automáticamente. La operación se realiza enteramente en su navegador, en unos segundos.',
      },
      {
        q: '¿Se envían mis archivos a un servidor para desbloquearlos?',
        a: 'No, el procesamiento se realiza localmente, en su dispositivo, sin transmisión del documento a un servidor. VellumPDF es gratuito y no conserva ninguna copia de sus archivos.',
      },
      {
        q: '¿Cuál es la diferencia entre retirar una protección conocida y forzar un cifrado?',
        a: 'VellumPDF retira una protección cuya contraseña usted ya conoce, o que solo exigía una contraseña de propietario sin contraseña de apertura — este último caso ni siquiera requiere introducir nada. Nunca intenta adivinar ni forzar un cifrado cuya clave usted no posee: sin la contraseña de apertura correcta, la herramienta devuelve «contraseña incorrecta» y se detiene ahí.',
      },
      {
        q: '¿Cómo sabe VellumPDF que un archivo está cifrado incluso antes de que usted haga clic?',
        a: 'Una verificación local busca la presencia de la mención «/Encrypt» hacia el final del archivo, donde suele encontrarse el diccionario de cifrado de un PDF, para mostrar una insignia indicativa. Esta insignia solo orienta la interfaz: es el resultado real del intento de desbloqueo, no esta detección, lo que decide si se le pide una contraseña.',
      },
      {
        q: '¿Hay que introducir una contraseña si el PDF solo tiene restricciones de impresión o copia?',
        a: 'No. VellumPDF intenta primero un desbloqueo sin contraseña en cuanto se importa el archivo; si esto basta — caso de un PDF bloqueado solo por restricciones, sin contraseña de apertura —, estas se retiran de inmediato y no aparece ningún campo. El campo de contraseña solo aparece si realmente se exige una contraseña de apertura.',
      },
    ],
    pt: [
      {
        q: 'O VellumPDF consegue recuperar uma senha de PDF esquecida?',
        a: 'Não, o VellumPDF não é uma ferramenta para quebrar senhas. Ele remove a proteção de um PDF cuja senha você já conhece, ou do qual é o legítimo titular dos direitos. Sem essa senha, nenhuma operação é possível.',
      },
      {
        q: 'Como desbloquear um PDF protegido por senha?',
        a: 'Solte o arquivo: se houver uma senha de abertura, digite-a e depois baixe a versão sem restrições. Se o PDF não tinha senha de abertura, mas apenas restrições de impressão, cópia ou modificação, elas são removidas automaticamente. A operação acontece inteiramente no seu navegador, em poucos segundos.',
      },
      {
        q: 'Os meus arquivos são enviados a um servidor para serem desbloqueados?',
        a: 'Não, o processamento é feito localmente, no seu dispositivo, sem transmissão do documento a um servidor. O VellumPDF é gratuito e não guarda nenhuma cópia dos seus arquivos.',
      },
      {
        q: 'Qual a diferença entre remover uma proteção conhecida e forçar uma criptografia?',
        a: 'O VellumPDF remove uma proteção cuja senha você já conhece, ou que só exigia uma senha de proprietário sem senha de abertura — neste último caso nem é preciso digitar nada. Ele nunca tenta adivinhar nem forçar uma criptografia cuja chave você não possui: sem a senha de abertura correta, a ferramenta responde «senha incorreta» e para por aí.',
      },
      {
        q: 'Como o VellumPDF sabe que um arquivo está criptografado antes mesmo de você clicar?',
        a: 'Uma verificação local procura a menção «/Encrypt» perto do fim do arquivo, onde costuma ficar o dicionário de criptografia de um PDF, para exibir um selo indicativo. Esse selo só orienta a interface: é o resultado real da tentativa de desbloqueio, e não essa detecção, que decide se uma senha será pedida.',
      },
      {
        q: 'É preciso digitar uma senha se o PDF só tiver restrições de impressão ou cópia?',
        a: 'Não. O VellumPDF tenta primeiro um desbloqueio sem senha assim que o arquivo é importado; se isso bastar — caso de um PDF bloqueado apenas por restrições, sem senha de abertura —, elas são removidas imediatamente e nenhum campo aparece. O campo de senha só aparece se uma senha de abertura for realmente exigida.',
      },
    ],
    hi: [
      {
        q: 'क्या VellumPDF भूला हुआ PDF पासवर्ड वापस ढूँढ सकता है?',
        a: 'नहीं, VellumPDF पासवर्ड तोड़ने वाला टूल नहीं है। वह ऐसी PDF की सुरक्षा हटाता है जिसका पासवर्ड आप पहले से जानते हैं, या जिसके आप वैध अधिकारी हैं। उस पासवर्ड के बिना कोई क्रिया संभव नहीं।',
      },
      {
        q: 'पासवर्ड से सुरक्षित PDF को अनलॉक कैसे करें?',
        a: 'फ़ाइल छोड़ें: अगर खोलने की सुरक्षा है तो माँगा गया पासवर्ड लिखें, फिर बिना पाबंदी वाला संस्करण डाउनलोड करें। अगर PDF में खोलने का पासवर्ड नहीं था, सिर्फ़ प्रिंट, कॉपी या बदलाव की पाबंदियाँ थीं, तो वे अपने आप हट जाती हैं। यह क्रिया पूरी तरह आपके ब्राउज़र में, कुछ ही सेकंड में होती है।',
      },
      {
        q: 'क्या अनलॉक करने के लिए मेरी फ़ाइलें किसी सर्वर को भेजी जाती हैं?',
        a: 'नहीं, प्रक्रिया स्थानीय रूप से, आपके डिवाइस पर होती है, दस्तावेज़ किसी सर्वर को भेजे बिना। VellumPDF मुफ़्त है और आपकी फ़ाइलों की कोई प्रति नहीं रखता।',
      },
      {
        q: 'ज्ञात सुरक्षा हटाने और एन्क्रिप्शन तोड़ने में क्या फ़र्क़ है?',
        a: 'VellumPDF वह सुरक्षा हटाता है जिसका पासवर्ड आप पहले से जानते हैं, या जिसमें खोलने के पासवर्ड के बिना सिर्फ़ मालिक का पासवर्ड था — बाद वाले मामले में कुछ लिखना भी नहीं पड़ता। वह ऐसे एन्क्रिप्शन का अंदाज़ा लगाने या उसे तोड़ने की कोशिश कभी नहीं करता जिसकी कुंजी आपके पास नहीं: सही खोलने के पासवर्ड के बिना टूल “ग़लत पासवर्ड” लौटाकर वहीं रुक जाता है।',
      },
      {
        q: 'आपके क्लिक करने से पहले ही VellumPDF को कैसे पता चलता है कि फ़ाइल एन्क्रिप्टेड है?',
        a: 'एक स्थानीय जाँच फ़ाइल के अंत के पास “/Encrypt” का उल्लेख खोजती है, जहाँ आम तौर पर PDF का एन्क्रिप्शन शब्दकोश होता है, ताकि एक सूचक बैज दिखे। यह बैज सिर्फ़ इंटरफ़ेस को दिशा देता है: पासवर्ड माँगा जाए या नहीं, यह अनलॉक की कोशिश का असली नतीजा तय करता है, यह पहचान नहीं।',
      },
      {
        q: 'अगर PDF में सिर्फ़ प्रिंट या कॉपी की पाबंदियाँ हों तो क्या पासवर्ड लिखना पड़ता है?',
        a: 'नहीं। VellumPDF फ़ाइल आयात होते ही पहले बिना पासवर्ड के अनलॉक आज़माता है; अगर इतना काफ़ी हो — ऐसी PDF जो सिर्फ़ पाबंदियों से लॉक हो, खोलने के पासवर्ड के बिना —, तो वे तुरंत हटा दी जाती हैं और कोई फ़ील्ड नहीं दिखता। पासवर्ड का फ़ील्ड तभी दिखता है जब खोलने का पासवर्ड सचमुच ज़रूरी हो।',
      },
    ],
    ar: [
      {
        q: 'هل يستطيع VellumPDF استرجاع كلمة مرور ملف PDF منسية؟',
        a: 'لا، فليس VellumPDF أداة لكسر كلمات المرور. إنه يزيل حماية ملف PDF تعرف كلمة مروره أصلًا، أو تملك فيه حقًا مشروعًا. ومن دون كلمة المرور هذه، لا تتاح أي عملية.',
      },
      {
        q: 'كيف أزيل كلمة مرور ملف PDF محمي؟',
        a: 'أفلت الملف: إذا وُجدت حماية عند الفتح، فأدخل كلمة المرور المطلوبة، ثم نزّل النسخة الخالية من القيود. وإذا لم يكن لملف PDF كلمة مرور للفتح بل قيود طباعة أو نسخ أو تعديل فقط، فتُزال تلقائيًا. وتجري العملية بالكامل داخل متصفحك، في ثوانٍ.',
      },
      {
        q: 'هل تُرسل ملفاتي إلى خادم لإزالة الحماية عنها؟',
        a: 'لا، تجري المعالجة محليًا، على جهازك، دون نقل المستند إلى خادم. VellumPDF مجاني ولا يحتفظ بأي نسخة من ملفاتك.',
      },
      {
        q: 'ما الفرق بين إزالة حماية معروفة وكسر تشفير؟',
        a: 'يزيل VellumPDF حماية تعرف كلمة مرورها أصلًا، أو لا تتطلب سوى كلمة مرور مالك دون كلمة مرور للفتح — وهذه الحالة الأخيرة لا تتطلب أي إدخال حتى. ولا يحاول أبدًا تخمين تشفير لا تملك مفتاحه أو كسره: فمن دون كلمة مرور الفتح الصحيحة، تعيد الأداة «كلمة المرور غير صحيحة» وتتوقف عند ذلك.',
      },
      {
        q: 'كيف يعرف VellumPDF أن ملفًا مشفّر قبل أن تنقر؟',
        a: 'يبحث فحص محلي عن وجود الإشارة «/Encrypt» قرب نهاية الملف، حيث يوجد عادةً قاموس التشفير في ملف PDF، لعرض شارة إرشادية. وهذه الشارة لا تفعل سوى توجيه الواجهة: فالنتيجة الفعلية لمحاولة إزالة القفل، لا هذا الاكتشاف، هي التي تقرر ما إذا طُلبت منك كلمة مرور.',
      },
      {
        q: 'هل يجب إدخال كلمة مرور إذا لم يكن لملف PDF سوى قيود طباعة أو نسخ؟',
        a: 'لا. يحاول VellumPDF أولًا إزالة القفل دون كلمة مرور منذ استيراد الملف؛ فإذا كفى ذلك — في حالة ملف PDF مقفل بقيود فقط، دون كلمة مرور للفتح —، أُزيلت القيود فورًا ولا يظهر أي حقل. ولا يظهر حقل كلمة المرور إلا إذا كانت كلمة مرور الفتح مطلوبة فعلًا.',
      },
    ],
    th: [
      {
        q: 'VellumPDF กู้รหัสผ่าน PDF ที่ลืมได้หรือไม่',
        a: 'ไม่ VellumPDF ไม่ใช่เครื่องมือถอดรหัสผ่าน แต่ลบการป้องกันของ PDF ที่คุณทราบรหัสผ่านอยู่แล้ว หรือที่คุณเป็นผู้มีสิทธิ์โดยชอบธรรม หากไม่มีรหัสผ่านนี้ จะทำการดำเนินการใดไม่ได้',
      },
      {
        q: 'ปลดล็อก PDF ที่ป้องกันด้วยรหัสผ่านได้อย่างไร',
        a: 'วางไฟล์ หากมีการป้องกันตอนเปิด ให้ป้อนรหัสผ่านที่ขอ แล้วดาวน์โหลดเวอร์ชันที่ไม่มีข้อจำกัด หาก PDF ไม่มีรหัสผ่านสำหรับเปิดไฟล์ แต่มีเพียงข้อจำกัดการพิมพ์ การคัดลอก หรือการแก้ไข ข้อจำกัดเหล่านั้นจะถูกลบโดยอัตโนมัติ การดำเนินการเกิดขึ้นทั้งหมดในเบราว์เซอร์ของคุณ ภายในไม่กี่วินาที',
      },
      {
        q: 'ไฟล์ของฉันถูกส่งไปยังเซิร์ฟเวอร์เพื่อปลดล็อกหรือไม่',
        a: 'ไม่ การประมวลผลเกิดขึ้นในเครื่อง บนอุปกรณ์ของคุณ โดยไม่ส่งเอกสารไปยังเซิร์ฟเวอร์ VellumPDF ฟรีและไม่เก็บสำเนาไฟล์ของคุณ',
      },
      {
        q: 'การลบการป้องกันที่ทราบรหัสต่างจากการถอดรหัสการเข้ารหัสอย่างไร',
        a: 'VellumPDF ลบการป้องกันที่คุณทราบรหัสผ่านอยู่แล้ว หรือที่ต้องการเพียงรหัสผ่านเจ้าของโดยไม่มีรหัสผ่านสำหรับเปิดไฟล์ ซึ่งกรณีหลังไม่ต้องป้อนอะไรเลย เครื่องมือไม่เคยพยายามเดาหรือถอดรหัสการเข้ารหัสที่คุณไม่มีกุญแจ หากไม่มีรหัสผ่านสำหรับเปิดไฟล์ที่ถูกต้อง เครื่องมือจะแจ้ง “รหัสผ่านไม่ถูกต้อง” และหยุดเพียงเท่านั้น',
      },
      {
        q: 'VellumPDF รู้ได้อย่างไรว่าไฟล์ถูกเข้ารหัสก่อนที่คุณจะคลิก',
        a: 'การตรวจสอบในเครื่องค้นหาข้อความ “/Encrypt” ใกล้ท้ายไฟล์ ซึ่งโดยทั่วไปเป็นที่อยู่ของพจนานุกรมการเข้ารหัสของ PDF เพื่อแสดงป้ายบอกใบ้ ป้ายนี้เพียงนำทางอินเทอร์เฟซ ผลจริงของการพยายามปลดล็อก ไม่ใช่การตรวจจับนี้ ที่ตัดสินว่าจะขอรหัสผ่านจากคุณหรือไม่',
      },
      {
        q: 'ต้องป้อนรหัสผ่านหรือไม่หาก PDF มีเพียงข้อจำกัดการพิมพ์หรือการคัดลอก',
        a: 'ไม่ VellumPDF ลองปลดล็อกโดยไม่ใช้รหัสผ่านก่อนทันทีที่นำเข้าไฟล์ หากเพียงพอ ซึ่งเป็นกรณีของ PDF ที่ล็อกด้วยข้อจำกัดเท่านั้น โดยไม่มีรหัสผ่านสำหรับเปิดไฟล์ ข้อจำกัดจะถูกลบทันทีและไม่มีช่องแสดง ช่องรหัสผ่านจะปรากฏเฉพาะเมื่อต้องใช้รหัสผ่านสำหรับเปิดไฟล์จริง ๆ',
      },
    ],
    ja: [
      {
        q: 'VellumPDFで、忘れたPDFのパスワードを復元できますか？',
        a: 'いいえ。VellumPDFは、パスワードを破るためのツールではありません。すでにパスワードをご存じの、または正当に権利をお持ちのPDFから、保護を取り除きます。そのパスワードがなければ、どんな操作もできません。',
      },
      {
        q: 'パスワードで保護されたPDFのロックを解除するには？',
        a: 'ファイルをドロップします。開くためのパスワードがある場合は、それを入力して、制限のない版をダウンロードします。PDFに開くためのパスワードがなく、印刷、コピー、変更の制限だけがある場合は、それらが自動的に取り除かれます。操作は、すべてお使いのブラウザー内で、数秒で行われます。',
      },
      {
        q: 'ロックを解除するために、ファイルはサーバーに送られますか？',
        a: 'いいえ。処理は、お使いのデバイス上でローカルに行われ、ドキュメントがサーバーに送信されることはありません。VellumPDFは無料で、ファイルの写しを保管することもありません。',
      },
      {
        q: '知っている保護を外すことと、暗号を無理に破ることは、どう違いますか？',
        a: 'VellumPDFが外すのは、パスワードをすでにご存じの保護、または、開くためのパスワードがなく所有者パスワードだけを求めていた保護です。後者の場合は、何も入力する必要さえありません。鍵をお持ちでない暗号を、推測したり、無理に破ろうとしたりすることは、決してありません。正しい開くためのパスワードがなければ、ツールは「パスワードが違います」と答えて、そこで止まります。',
      },
      {
        q: 'クリックする前から、ファイルが暗号化されていると、VellumPDFはどうやって知るのですか？',
        a: 'ローカルでの確認が、PDFの暗号化辞書が通常置かれる、ファイルの終わり近くで「/Encrypt」という記述を探し、目安となるバッジを表示します。このバッジは、画面の案内のためだけのものです。パスワードを求めるかどうかを決めるのは、この検出ではなく、ロック解除を実際に試した結果です。',
      },
      {
        q: 'PDFに、印刷やコピーの制限しかない場合も、パスワードを入力する必要がありますか？',
        a: 'いいえ。VellumPDFは、ファイルを取り込むとすぐ、まずパスワードなしでのロック解除を試みます。それで足りる場合（開くためのパスワードがなく、制限だけでロックされたPDFの場合）、制限はすぐに外され、入力欄は表示されません。パスワードの欄が表示されるのは、開くためのパスワードが本当に必要なときだけです。',
      },
    ],
    uk: [
      {
        q: 'Чи може VellumPDF відновити забутий пароль PDF?',
        a: 'Ні, VellumPDF не є інструментом для злому паролів. Він знімає захист із PDF, пароль до якого Ви вже знаєте або на який Ви маєте законне право. Без цього пароля жодна операція неможлива.',
      },
      {
        q: 'Як розблокувати PDF, захищений паролем?',
        a: 'Перетягніть файл: якщо є захист на відкриття, введіть запитаний пароль, а потім завантажте версію без обмежень. Якщо PDF не мав пароля для відкриття, а лише обмеження друку, копіювання чи зміни, їх знімають автоматично. Операція виконується цілком у Вашому браузері, за кілька секунд.',
      },
      {
        q: 'Чи мої файли надсилаються на сервер, щоб їх розблокувати?',
        a: 'Ні, обробка відбувається локально, на Вашому пристрої, без передавання документа на сервер. VellumPDF безкоштовний і не зберігає жодної копії Ваших файлів.',
      },
      {
        q: 'Яка різниця між зняттям відомого захисту та зломом шифрування?',
        a: 'VellumPDF знімає захист, пароль до якого Ви вже знаєте або який вимагав лише пароль власника без пароля для відкриття: цей останній випадок не потребує навіть введення. Він ніколи не намагається вгадати чи зламати шифрування, ключа до якого Ви не маєте: без правильного пароля для відкриття інструмент повертає «неправильний пароль» і на цьому зупиняється.',
      },
      {
        q: 'Як VellumPDF дізнається, що файл зашифровано, ще до того, як Ви натиснете?',
        a: 'Локальна перевірка шукає згадку «/Encrypt» ближче до кінця файлу, де зазвичай міститься словник шифрування PDF, щоб показати орієнтовний значок. Цей значок лише спрямовує інтерфейс: рішення, чи запитувати у Вас пароль, ухвалює справжній результат спроби розблокування, а не це виявлення.',
      },
      {
        q: 'Чи потрібно вводити пароль, якщо PDF має лише обмеження друку чи копіювання?',
        a: 'Ні. VellumPDF спершу намагається розблокувати без пароля одразу після імпорту файлу; якщо цього достатньо (випадок PDF, заблокованого лише обмеженнями, без пароля для відкриття), їх знімають одразу, і жодне поле не зʼявляється. Поле пароля зʼявляється лише тоді, коли пароль для відкриття справді вимагається.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 잊어버린 PDF 비밀번호를 복구할 수 있나요?',
        a: '아니요, VellumPDF는 비밀번호를 뚫는 도구가 아닙니다. 이미 비밀번호를 알고 있거나 정당한 권리자인 PDF의 보호를 해제합니다. 비밀번호가 없으면 어떤 작업도 할 수 없습니다.',
      },
      {
        q: '비밀번호로 보호된 PDF의 잠금을 해제하려면 어떻게 하나요?',
        a: '파일을 놓으세요. 열기 비밀번호가 있다면 입력한 뒤 제한이 없는 버전을 내려받으세요. PDF에 열기 비밀번호가 없고 인쇄, 복사, 수정 제한만 있었다면 이 제한은 자동으로 제거됩니다. 이 작업은 전적으로 브라우저에서 몇 초 만에 이루어집니다.',
      },
      {
        q: '잠금을 해제하려면 파일이 서버로 전송되나요?',
        a: '아니요, 처리는 문서를 서버로 전송하지 않고 사용자의 기기에서 로컬로 이루어집니다. VellumPDF는 무료이며 파일의 사본을 보관하지 않습니다.',
      },
      {
        q: '알고 있는 보호를 해제하는 것과 암호화를 강제로 푸는 것은 무엇이 다른가요?',
        a: 'VellumPDF는 비밀번호를 이미 알고 있는 보호를 해제하거나, 열기 비밀번호 없이 소유자 비밀번호만 필요했던 보호를 해제합니다. 후자의 경우에는 아무것도 입력할 필요도 없습니다. 키를 가지고 있지 않은 암호화를 추측하거나 강제로 푸는 시도는 절대 하지 않습니다. 올바른 열기 비밀번호가 없으면 도구는 「비밀번호가 올바르지 않습니다」라고 답하고 거기서 멈춥니다.',
      },
      {
        q: '클릭하기 전에 VellumPDF는 파일이 암호화되어 있음을 어떻게 알 수 있나요?',
        a: '로컬 검사가 PDF의 암호화 사전이 보통 있는 파일 끝 근처에서 「/Encrypt」라는 표시를 찾아 안내용 배지를 표시합니다. 이 배지는 인터페이스를 안내할 뿐입니다. 비밀번호를 요청할지 결정하는 것은 이 감지가 아니라 잠금 해제를 시도한 실제 결과입니다.',
      },
      {
        q: 'PDF에 인쇄나 복사 제한만 있다면 비밀번호를 입력해야 하나요?',
        a: '아니요. VellumPDF는 파일을 가져오는 즉시 비밀번호 없이 잠금 해제를 먼저 시도합니다. 그것으로 충분하다면(열기 비밀번호 없이 제한만 걸린 PDF의 경우) 제한이 바로 제거되며 입력란은 나타나지 않습니다. 열기 비밀번호가 실제로 필요한 경우에만 비밀번호 입력란이 나타납니다.',
      },
    ],
    ru: [
      {
        q: 'Может ли VellumPDF восстановить забытый пароль PDF?',
        a: 'Нет, VellumPDF — не инструмент для взлома паролей. Он снимает защиту с PDF, пароль от которого вам уже известен или на который вы имеете законное право. Без этого пароля никакая операция невозможна.',
      },
      {
        q: 'Как снять защиту с PDF, защищённого паролем?',
        a: 'Перетащите файл: если есть защита при открытии, введите запрошенный пароль, а затем скачайте версию без ограничений. Если у PDF не было пароля на открытие, а были только ограничения на печать, копирование или изменение, они снимаются автоматически. Операция выполняется целиком в вашем браузере, за несколько секунд.',
      },
      {
        q: 'Отправляются ли мои файлы на сервер для снятия защиты?',
        a: 'Нет, обработка выполняется локально, на вашем устройстве, без передачи документа на сервер. VellumPDF бесплатен и не хранит никаких копий ваших файлов.',
      },
      {
        q: 'В чём разница между снятием известной защиты и взломом шифрования?',
        a: 'VellumPDF снимает защиту, пароль от которой вам уже известен или для которой требовался только пароль владельца без пароля на открытие, — в последнем случае даже не нужно ничего вводить. Он никогда не пытается угадать или взломать шифрование, ключа от которого у вас нет: без верного пароля на открытие инструмент отвечает «неверный пароль» и на этом останавливается.',
      },
      {
        q: 'Как VellumPDF узнаёт, что файл зашифрован, ещё до вашего щелчка?',
        a: 'Локальная проверка ищет упоминание «/Encrypt» ближе к концу файла, там, где обычно находится словарь шифрования PDF, чтобы показать ориентировочный значок. Этот значок лишь направляет интерфейс: именно реальный результат попытки снять защиту, а не это обнаружение, решает, запрашивается ли у вас пароль.',
      },
      {
        q: 'Нужно ли вводить пароль, если у PDF только ограничения на печать или копирование?',
        a: 'Нет. VellumPDF сначала пробует снять защиту без пароля сразу при загрузке файла; если этого достаточно — случай PDF, заблокированного только ограничениями, без пароля на открытие, — они снимаются сразу, и никакое поле не показывается. Поле пароля появляется, только если пароль на открытие действительно требуется.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 能找回忘记的 PDF 密码吗？',
        a: '不能，VellumPDF 不是破解密码的工具。它移除的是您已经知道密码、或者您是合法权利人的 PDF 的保护。没有这个密码，任何操作都无法进行。',
      },
      {
        q: '如何解除受密码保护的 PDF 的密码？',
        a: '放入文件：如果存在打开保护，请输入所要求的密码，然后下载没有限制的版本。如果 PDF 没有打开密码，只有打印、复制或修改的限制，这些限制会被自动移除。整个操作完全在您的浏览器中进行，只需几秒钟。',
      },
      {
        q: '我的文件会被发送到服务器来解除密码吗？',
        a: '不会，处理在您的设备上本地进行，不会把文档传输到服务器。VellumPDF 免费，也不会保留您文件的任何副本。',
      },
      {
        q: '移除已知的保护，与破解加密有什么区别？',
        a: 'VellumPDF 移除的，是您已经知道密码的保护，或者只要求所有者密码而没有打开密码的保护——后一种情况甚至无需输入任何内容。它绝不会试图去猜测或破解您没有密钥的加密：没有正确的打开密码，工具会返回“密码不正确”，到此为止。',
      },
      {
        q: '在您点击之前，VellumPDF 是怎么知道文件已加密的？',
        a: '一项本地检查，会在文件末尾附近——PDF 的加密字典通常所在的位置——查找“/Encrypt”字样，用来显示一个提示徽标。这个徽标只是为界面提供参考：真正决定是否向您索要密码的，是解除密码尝试的实际结果，而不是这项检测。',
      },
      {
        q: '如果 PDF 只有打印或复制的限制，需要输入密码吗？',
        a: '不需要。文件一导入，VellumPDF 就会先尝试不用密码来解除；如果这样就够了——即 PDF 只受限制所锁定，没有打开密码的情形——这些限制会被立即移除，也不会显示任何输入框。只有真正需要打开密码时，才会出现密码输入框。',
      },
    ],
    pl: [
      {
        q: 'Czy VellumPDF potrafi odzyskać zapomniane hasło do pliku PDF?',
        a: 'Nie, VellumPDF nie jest narzędziem do łamania haseł. Usuwa zabezpieczenie pliku PDF, którego hasło już znasz, albo którego jesteś prawowitym posiadaczem praw. Bez tego hasła żadna operacja nie jest możliwa.',
      },
      {
        q: 'Jak odblokować plik PDF zabezpieczony hasłem?',
        a: 'Upuść plik: jeśli istnieje hasło otwarcia, wpisz je, a następnie pobierz wersję bez ograniczeń. Jeśli plik PDF nie miał hasła otwarcia, a jedynie ograniczenia drukowania, kopiowania lub modyfikacji, są one usuwane automatycznie. Operacja odbywa się w całości w Twojej przeglądarce, w kilka sekund.',
      },
      {
        q: 'Czy moje pliki są wysyłane na serwer, aby zostać odblokowane?',
        a: 'Nie, przetwarzanie odbywa się lokalnie, na Twoim urządzeniu, bez przekazywania dokumentu na serwer. VellumPDF jest darmowy i nie przechowuje żadnej kopii Twoich plików.',
      },
      {
        q: 'Jaka jest różnica między usunięciem znanego zabezpieczenia a łamaniem szyfrowania?',
        a: 'VellumPDF usuwa zabezpieczenie, którego hasło już znasz, albo które wymagało jedynie hasła właściciela bez hasła otwarcia — w tym drugim przypadku nie trzeba nawet niczego wpisywać. Nigdy nie próbuje odgadnąć ani złamać szyfrowania, do którego nie masz klucza: bez poprawnego hasła otwarcia narzędzie odpowiada „nieprawidłowe hasło” i na tym kończy.',
      },
      {
        q: 'Skąd VellumPDF wie, że plik jest zaszyfrowany, zanim jeszcze klikniesz?',
        a: 'Lokalne sprawdzenie szuka wzmianki „/Encrypt” blisko końca pliku, gdzie zwykle znajduje się słownik szyfrowania pliku PDF, aby wyświetlić informacyjną plakietkę. Ta plakietka jedynie ukierunkowuje interfejs: to rzeczywisty wynik próby odblokowania, a nie to wykrycie, decyduje, czy hasło zostanie poproszone.',
      },
      {
        q: 'Czy trzeba wpisać hasło, jeśli plik PDF ma tylko ograniczenia drukowania lub kopiowania?',
        a: 'Nie. VellumPDF najpierw próbuje odblokowania bez hasła zaraz po zaimportowaniu pliku; jeśli to wystarczy — przypadek pliku PDF zablokowanego tylko ograniczeniami, bez hasła otwarcia — są one natychmiast usuwane i żadne pole się nie pojawia. Pole hasła pojawia się tylko wtedy, gdy hasło otwarcia jest rzeczywiście wymagane.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF unutulmuş bir PDF parolasını kurtarabilir mi?',
        a: 'Hayır, VellumPDF bir parola kırma aracı değildir. Zaten bildiğiniz veya yasal sahibi olduğunuz bir PDF’in korumasını kaldırır. Bu parola olmadan hiçbir işlem mümkün değildir.',
      },
      {
        q: 'Parola korumalı bir PDF’in kilidi nasıl açılır?',
        a: 'Dosyayı bırakın: bir açılış parolası varsa, girin ve ardından kısıtlamasız sürümü indirin. PDF’in açılış parolası yoksa, yalnızca yazdırma, kopyalama veya değiştirme kısıtlamaları varsa, bunlar otomatik olarak kaldırılır. İşlem tamamen tarayıcınızda, birkaç saniyede gerçekleşir.',
      },
      {
        q: 'Dosyalarım kilidinin açılması için bir sunucuya mı gönderiliyor?',
        a: 'Hayır, işlem cihazınızda yerel olarak yapılır, belgenin bir sunucuya iletimi olmadan. VellumPDF ücretsizdir ve dosyalarınızın hiçbir kopyasını tutmaz.',
      },
      {
        q: 'Bilinen bir korumayı kaldırmak ile bir şifrelemeyi zorlamak arasındaki fark nedir?',
        a: 'VellumPDF, zaten bildiğiniz bir parolaya sahip bir korumayı, veya yalnızca açılış parolası olmayan bir sahip parolası gerektiren korumayı kaldırır — bu son durumda hiçbir şey yazmanız bile gerekmez. Sahip olmadığınız bir anahtarla bir şifrelemeyi asla tahmin etmeye veya zorlamaya çalışmaz: doğru açılış parolası olmadan, araç «yanlış parola» yanıtı verir ve orada durur.',
      },
      {
        q: 'VellumPDF, siz tıklamadan önce bile bir dosyanın şifrelenmiş olduğunu nasıl anlıyor?',
        a: 'Yerel bir kontrol, bir PDF’in şifreleme sözlüğünün genellikle bulunduğu dosyanın sonuna yakın «/Encrypt» ifadesini arar, bunu belirten bir rozet göstermek için. Bu rozet yalnızca arayüze yol gösterir: bir parolanın istenip istenmeyeceğine karar veren, bu tespit değil, kilit açma denemesinin gerçek sonucudur.',
      },
      {
        q: 'PDF yalnızca yazdırma veya kopyalama kısıtlamalarına sahipse bir parola girmek gerekir mi?',
        a: 'Hayır. VellumPDF, dosya içe aktarılır aktarılmaz önce parolasız bir kilit açma dener; bu yeterliyse — yalnızca kısıtlamalarla kilitlenmiş, açılış parolası olmayan bir PDF durumu — bunlar hemen kaldırılır ve hiçbir alan görünmez. Parola alanı yalnızca gerçekten bir açılış parolası gerektiğinde görünür.',
      },
    ],
    id: [
      {
        q: 'Bisakah VellumPDF menemukan kembali kata sandi PDF yang terlupa?',
        a: 'Tidak, VellumPDF bukan alat pembobol kata sandi. Alat ini menghapus perlindungan PDF yang kata sandinya sudah Anda ketahui, atau yang Anda miliki haknya secara sah. Tanpa kata sandi tersebut, tidak ada operasi yang dapat dilakukan.',
      },
      {
        q: 'Bagaimana cara membuka kunci PDF yang dilindungi kata sandi?',
        a: 'Unggah berkas: jika ada perlindungan saat membuka, masukkan kata sandi yang diminta, lalu unduh versi tanpa pembatasan. Jika PDF tidak memiliki kata sandi pembuka tetapi hanya pembatasan pencetakan, penyalinan, atau pengeditan, pembatasan itu dihapus secara otomatis. Operasi ini sepenuhnya dilakukan di peramban Anda, dalam beberapa detik.',
      },
      {
        q: 'Apakah berkas saya dikirim ke server untuk dibuka kuncinya?',
        a: 'Tidak, pemrosesan dilakukan secara lokal, di perangkat Anda, tanpa mengirim dokumen ke server. VellumPDF gratis dan tidak menyimpan salinan berkas Anda.',
      },
      {
        q: 'Apa perbedaan antara menghapus perlindungan yang diketahui dan membobol enkripsi?',
        a: 'VellumPDF menghapus perlindungan yang kata sandinya sudah Anda ketahui, atau yang hanya memerlukan kata sandi pemilik tanpa kata sandi pembuka — kasus terakhir ini bahkan tidak memerlukan masukan apa pun. Alat ini tidak pernah mencoba menebak atau membobol enkripsi yang kuncinya tidak Anda miliki: tanpa kata sandi pembuka yang benar, alat ini mengembalikan «kata sandi salah» dan berhenti di situ.',
      },
      {
        q: 'Bagaimana VellumPDF mengetahui bahwa sebuah berkas terenkripsi bahkan sebelum Anda mengklik?',
        a: 'Pemeriksaan lokal mencari keberadaan tanda «/Encrypt» menjelang akhir berkas, tempat kamus enkripsi PDF biasanya berada, untuk menampilkan lencana penanda. Lencana ini hanya mengarahkan antarmuka: hasil sebenarnya dari upaya membuka kuncilah, bukan deteksi ini, yang menentukan apakah kata sandi diminta dari Anda.',
      },
      {
        q: 'Perlukah memasukkan kata sandi jika PDF hanya memiliki pembatasan pencetakan atau penyalinan?',
        a: 'Tidak. VellumPDF terlebih dahulu mencoba membuka kunci tanpa kata sandi segera setelah berkas diunggah; jika itu sudah cukup — kasus PDF yang hanya dikunci oleh pembatasan, tanpa kata sandi pembuka —, pembatasan itu langsung dihapus dan tidak ada kolom yang ditampilkan. Kolom kata sandi hanya muncul jika kata sandi pembuka benar-benar diperlukan.',
      },
    ],
    nl: [
      {
        q: 'Kan VellumPDF een vergeten PDF-wachtwoord terughalen?',
        a: 'Nee, VellumPDF is geen tool om wachtwoorden te kraken. Hij verwijdert de beveiliging van een PDF waarvan u het wachtwoord al kent, of waarvan u de rechtmatige rechthebbende bent. Zonder dat wachtwoord is geen enkele bewerking mogelijk.',
      },
      {
        q: 'Hoe ontgrendel ik een met een wachtwoord beveiligde PDF?',
        a: 'Plaats het bestand: is er een openingswachtwoord vereist, typ het dan in en download vervolgens de versie zonder beperkingen. Had de PDF geen openingswachtwoord, maar alleen beperkingen op afdrukken, kopiëren of bewerken, dan worden die automatisch verwijderd. De bewerking gebeurt volledig in uw browser, in enkele seconden.',
      },
      {
        q: 'Worden mijn bestanden naar een server verzonden om te worden ontgrendeld?',
        a: 'Nee, de verwerking gebeurt lokaal, op uw apparaat, zonder het document naar een server te sturen. VellumPDF is gratis en bewaart geen enkele kopie van uw bestanden.',
      },
      {
        q: 'Wat is het verschil tussen een bekende beveiliging verwijderen en een versleuteling kraken?',
        a: 'VellumPDF verwijdert een beveiliging waarvan u het wachtwoord al kent, of die alleen een eigenaarswachtwoord vereiste zonder openingswachtwoord — in dat laatste geval hoeft u zelfs niets in te typen. Hij probeert nooit een versleuteling te raden of te kraken waarvan u de sleutel niet bezit: zonder het juiste openingswachtwoord meldt de tool “onjuist wachtwoord” en stopt daar.',
      },
      {
        q: 'Hoe weet VellumPDF al vóór uw klik dat een bestand versleuteld is?',
        a: 'Een lokale controle zoekt naar de vermelding “/Encrypt” tegen het einde van het bestand, waar het versleutelingswoordenboek van een PDF meestal staat, om een indicatief label te tonen. Dat label dient alleen ter oriëntatie van de interface: het werkelijke resultaat van de ontgrendelingspoging, niet deze detectie, bepaalt of om een wachtwoord wordt gevraagd.',
      },
      {
        q: 'Moet ik een wachtwoord invoeren als de PDF alleen beperkingen op afdrukken of kopiëren heeft?',
        a: 'Nee. VellumPDF probeert bij het importeren van het bestand eerst te ontgrendelen zonder wachtwoord; volstaat dit — het geval van een PDF die alleen door beperkingen is geblokkeerd, zonder openingswachtwoord —, dan worden ze meteen verwijderd en verschijnt er geen veld. Het wachtwoordveld verschijnt alleen als er daadwerkelijk een openingswachtwoord vereist is.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF có thể tìm lại mật khẩu PDF đã quên không?',
        a: 'Không, VellumPDF không phải là công cụ bẻ khóa mật khẩu. Nó gỡ bỏ lớp bảo vệ của một PDF mà bạn đã biết mật khẩu, hoặc mà bạn là chủ sở hữu hợp pháp. Nếu không có mật khẩu đó, không thao tác nào có thể thực hiện được.',
      },
      {
        q: 'Làm thế nào để mở khóa một PDF được bảo vệ bằng mật khẩu?',
        a: 'Thả tệp vào: nếu có lớp bảo vệ khi mở tệp, hãy nhập mật khẩu được yêu cầu, sau đó tải xuống phiên bản không còn hạn chế. Nếu PDF không có mật khẩu mở tệp mà chỉ có các hạn chế về in, sao chép hoặc chỉnh sửa, các hạn chế đó sẽ tự động được gỡ bỏ. Thao tác diễn ra hoàn toàn trong trình duyệt của bạn, chỉ trong vài giây.',
      },
      {
        q: 'Các tệp của tôi có được gửi lên máy chủ để mở khóa không?',
        a: 'Không, việc xử lý diễn ra cục bộ, trên thiết bị của bạn, không truyền tài liệu đến máy chủ nào. VellumPDF miễn phí và không lưu giữ bất kỳ bản sao nào của tệp bạn.',
      },
      {
        q: 'Sự khác biệt giữa việc gỡ bỏ một lớp bảo vệ đã biết và việc phá mã hóa là gì?',
        a: 'VellumPDF gỡ bỏ một lớp bảo vệ mà bạn đã biết mật khẩu, hoặc chỉ yêu cầu mật khẩu của chủ sở hữu mà không có mật khẩu mở tệp — trường hợp này thậm chí không cần nhập gì cả. Nó không bao giờ cố đoán hoặc phá mã hóa mà bạn không có khóa: nếu không có mật khẩu mở tệp chính xác, công cụ trả về « mật khẩu không đúng » và dừng lại ở đó.',
      },
      {
        q: 'Làm thế nào VellumPDF biết một tệp đã được mã hóa ngay cả trước khi bạn nhấp chuột?',
        a: 'Một bước kiểm tra cục bộ tìm kiếm chuỗi « /Encrypt » gần cuối tệp, nơi thường chứa từ điển mã hóa của một PDF, để hiển thị một huy hiệu mang tính gợi ý. Huy hiệu này chỉ giúp định hướng giao diện: chính kết quả thực tế của việc thử mở khóa, chứ không phải sự phát hiện này, mới quyết định xem bạn có bị yêu cầu nhập mật khẩu hay không.',
      },
      {
        q: 'Có cần nhập mật khẩu nếu PDF chỉ có hạn chế về in hoặc sao chép không?',
        a: 'Không. VellumPDF thử mở khóa không cần mật khẩu ngay khi tệp được nhập vào; nếu điều đó đủ — trường hợp một PDF chỉ bị khóa bởi các hạn chế, không có mật khẩu mở tệp —, các hạn chế đó được gỡ bỏ ngay lập tức và không có ô nhập nào hiện ra. Ô nhập mật khẩu chỉ xuất hiện khi thực sự có yêu cầu mật khẩu mở tệp.',
      },
    ],
  },

  caviarder: {
    fr: [
      {
        q: 'Le texte caviardé avec VellumPDF peut-il être récupéré par copier-coller ?',
        a: 'Non. Contrairement à un simple rectangle noir posé par-dessus le texte — dont le contenu reste copiable —, VellumPDF supprime réellement le passage caviardé du fichier produit. Vous pouvez vérifier vous-même qu’un copier-coller sur la zone masquée ne renvoie plus rien.',
      },
      {
        q: 'Comment caviarder un passage dans un PDF ?',
        a: 'Ouvrez le document, dessinez un rectangle sur chaque zone à masquer directement sur l’aperçu de la page, puis validez : le contenu recouvert est effacé du fichier avant de générer le PDF final.',
      },
      {
        q: 'Le caviardage par motif détecte-t-il tout automatiquement ?',
        a: 'Non. Les zones proposées — IBAN, numéro AVS, adresse e-mail, téléphone, dates, montants, texte libre ou expression régulière — sont des suggestions à relire sur l’aperçu : rien n’est masqué tant que vous n’avez pas cliqué sur « Caviarder et télécharger ». Vous pouvez retirer une zone individuellement ou toutes les zones proposées d’un coup, et compléter à la main. Un document scanné sans couche de texte doit d’abord passer par l’outil OCR.',
      },
      {
        q: 'Le caviardage se fait-il en ligne, avec envoi du fichier à un serveur ?',
        a: 'Non, tout se déroule sur votre appareil, dans le navigateur : le document n’est jamais téléversé. L’outil est gratuit et ne fonctionne pas sur un fichier déjà protégé par mot de passe — il faut d’abord le déverrouiller.',
      },
          {
        q: 'Pourquoi le document caviardé n’a-t-il plus de texte sélectionnable ?',
        a: 'Parce que le caviardage de VellumPDF ne pose pas un rectangle : chaque page qui porte une zone est rendue en image, les zones sont peintes en noir sur cette image, puis la page est remplacée par l’image. Le texte d’origine de ces pages n’existe donc plus dans le fichier produit. La contrepartie est assumée : tout le texte d’une page caviardée devient de l’image ; les autres pages gardent leur texte, sauf si vous cochez « Convertir toutes les pages en images ». Si vous avez besoin d’un document cherchable, passez le résultat à la reconnaissance de caractères.',
      },
      {
        q: 'Peut-on caviarder un document scanné ?',
        a: 'Oui, et c’est même le cas le plus simple, puisque la méthode travaille déjà sur l’image de la page. En revanche la détection automatique par motif a besoin d’une couche de texte : sur un scan brut, elle ne trouve rien. Passez d’abord le document à la reconnaissance de caractères, ou tracez les zones à la main.',
      },
      {
        q: 'Comment vérifier que le caviardage a bien fonctionné ?',
        a: 'Ouvrez le fichier produit et cherchez le terme supprimé avec la fonction de recherche de votre lecteur. S’il ne renvoie aucun résultat, le texte n’est plus dans le fichier. C’est le test qu’un rectangle noir échoue immédiatement : le mot y reste trouvable.',
      },
      {
        q: 'Comment caviarder un PDF sans Adobe Acrobat ?',
        a: 'VellumPDF ne dépend d’aucun logiciel, y compris Acrobat : le caviardage se dessine et se calcule entièrement dans le navigateur, à partir de bibliothèques internes au site, sans appel à un service externe ni installation.',
      },
    ],
    de: [
      {
        q: 'Lässt sich geschwärzter Text bei VellumPDF per Kopieren wiederherstellen?',
        a: 'Nein. Anders als ein schwarzes Rechteck, das nur über den Text gelegt wird und dessen Inhalt weiterhin kopierbar bleibt, entfernt VellumPDF die geschwärzte Passage tatsächlich aus der erzeugten Datei. Sie können selbst prüfen, dass ein Kopiervorgang über der maskierten Stelle nichts mehr liefert.',
      },
      {
        q: 'Wie schwärzt man eine Passage in einem PDF?',
        a: 'Öffnen Sie das Dokument, zeichnen Sie ein Rechteck über jede zu verdeckende Stelle direkt in der Seitenvorschau, und bestätigen Sie: Der überdeckte Inhalt wird gelöscht, bevor das endgültige PDF erzeugt wird.',
      },
      {
        q: 'Erkennt die Schwärzung nach Muster automatisch alles?',
        a: 'Nein. Die vorgeschlagenen Zonen — IBAN, AHV-Nummer, E-Mail-Adresse, Telefon, Datum, Beträge, Freitext oder regulärer Ausdruck — sind Vorschläge zur Kontrolle in der Vorschau: Nichts wird geschwärzt, bevor Sie auf «Schwärzen und herunterladen» klicken. Sie können eine einzelne oder alle vorgeschlagenen Zonen entfernen und von Hand ergänzen. Ein gescanntes Dokument ohne Textebene muss zuerst durch das OCR-Werkzeug.',
      },
      {
        q: 'Wird die Datei für das Schwärzen an einen Server übertragen?',
        a: 'Nein, alles läuft auf Ihrem eigenen Gerät im Browser ab, das Dokument wird nie hochgeladen. Das Werkzeug ist kostenlos und funktioniert nicht bei einer bereits passwortgeschützten Datei — diese muss zuerst entsperrt werden.',
      },
          {
        q: 'Warum lässt sich im geschwärzten Dokument kein Text mehr markieren?',
        a: 'Weil VellumPDF kein Rechteck darüberlegt: Jede Seite mit einem Bereich wird als Bild gerendert, die Bereiche werden auf diesem Bild schwarz übermalt, und die Seite wird durch das Bild ersetzt. Der ursprüngliche Text dieser Seiten steht damit nicht mehr in der erzeugten Datei. Der Preis dafür ist bewusst in Kauf genommen: Der gesamte Text einer geschwärzten Seite wird zu Bild; die übrigen Seiten behalten ihren Text, ausser Sie aktivieren «Alle Seiten in Bilder umwandeln». Brauchen Sie ein durchsuchbares Dokument, lassen Sie das Ergebnis durch die Texterkennung laufen.',
      },
      {
        q: 'Lässt sich ein gescanntes Dokument schwärzen?',
        a: 'Ja, und das ist sogar der einfachste Fall, denn das Verfahren arbeitet ohnehin auf dem Seitenbild. Die automatische Erkennung nach Muster braucht allerdings eine Textebene: Auf einem reinen Scan findet sie nichts. Lassen Sie das Dokument zuerst durch die Texterkennung laufen oder ziehen Sie die Bereiche von Hand auf.',
      },
      {
        q: 'Wie prüfe ich, ob die Schwärzung wirklich gewirkt hat?',
        a: 'Öffnen Sie die erzeugte Datei und suchen Sie mit der Suchfunktion Ihres Lesegeräts nach dem entfernten Begriff. Kommt kein Treffer, steht der Text nicht mehr in der Datei. Genau diesen Test besteht ein schwarzes Rechteck nicht: Das Wort bleibt dort auffindbar.',
      },
    ],
    it: [
      {
        q: 'Il testo oscurato con VellumPDF può essere recuperato con copia-incolla?',
        a: 'No. A differenza di un rettangolo nero disegnato sopra il testo — il cui contenuto resta copiabile —, VellumPDF elimina realmente il passaggio oscurato dal file prodotto. Può verificare Lei stesso che un copia-incolla sulla zona mascherata non restituisce più nulla.',
      },
      {
        q: 'Come si oscura un passaggio in un PDF?',
        a: 'Apra il documento, disegni un rettangolo su ogni zona da nascondere direttamente sull’anteprima della pagina, quindi confermi: il contenuto coperto viene cancellato prima di generare il PDF finale.',
      },
      {
        q: 'L’oscuramento per motivo rileva tutto automaticamente?',
        a: 'No. Le zone proposte — IBAN, numero AVS, indirizzo e-mail, telefono, date, importi, testo libero o espressione regolare — sono suggerimenti da verificare sull’anteprima: nulla viene oscurato finché non clicca su «Oscura e scarica». Può rimuovere una singola zona o tutte quelle proposte, e completare a mano. Un documento scansionato senza livello di testo deve prima passare dallo strumento OCR.',
      },
      {
        q: 'L’oscuramento avviene online, con invio del file a un server?',
        a: 'No, tutto si svolge sul Suo dispositivo, nel browser: il documento non viene mai caricato. Lo strumento è gratuito e non funziona su un file già protetto da password — occorre prima sbloccarlo.',
      },
          {
        q: 'Perché il documento oscurato non ha più testo selezionabile?',
        a: 'Perché l’oscuramento di VellumPDF non posa un rettangolo: ogni pagina che contiene una zona viene resa come immagine, le zone vengono dipinte di nero su quell’immagine, poi la pagina viene sostituita dall’immagine. Il testo d’origine di queste pagine non esiste più nel file prodotto. Il prezzo è assunto: tutto il testo di una pagina oscurata diventa immagine; le altre pagine conservano il loro testo, salvo se attiva «Convertire tutte le pagine in immagini». Se Le serve un documento ricercabile, passi il risultato al riconoscimento del testo.',
      },
      {
        q: 'È possibile oscurare un documento scansionato?',
        a: 'Sì, ed è anzi il caso più semplice, dato che il metodo lavora già sull’immagine della pagina. Il rilevamento automatico per motivo ha però bisogno di uno strato di testo: su una scansione grezza non trova nulla. Passi prima il documento al riconoscimento del testo, oppure tracci le zone a mano.',
      },
      {
        q: 'Come verificare che l’oscuramento abbia funzionato?',
        a: 'Apra il file prodotto e cerchi il termine rimosso con la funzione di ricerca del Suo lettore. Se non restituisce alcun risultato, il testo non è più nel file. È il test che un rettangolo nero fallisce subito: la parola vi resta trovabile.',
      },
    ],
    en: [
      {
        q: 'Can redacted text in VellumPDF be recovered by copy-paste?',
        a: 'No. Unlike a black rectangle drawn on top of text — whose content remains copyable — VellumPDF genuinely removes the redacted passage from the file it produces. You can verify yourself that copying the masked area no longer returns anything.',
      },
      {
        q: 'How do I redact a passage in a PDF?',
        a: 'Open the document, draw a rectangle over each area to hide directly on the page preview, then confirm: the covered content is deleted before the final PDF is generated.',
      },
      {
        q: 'Does pattern-based redaction detect everything automatically?',
        a: 'No. Proposed zones — IBAN, Swiss AVS number, e-mail address, phone, dates, amounts, free text or a regular expression — are suggestions to review on the preview: nothing is redacted until you click “Redact and download”. You can remove a single proposed zone or all of them at once, and add your own by hand. A scanned document with no text layer must go through the OCR tool first.',
      },
      {
        q: 'Is the file sent to a server for redaction?',
        a: 'No, everything happens on your own device in the browser; the document is never uploaded. The tool is free and does not work on a file that is already password-protected — you need to unlock it first.',
      },
          {
        q: 'Why does the redacted document have no selectable text left?',
        a: 'Because VellumPDF’s redaction does not lay a rectangle on top: each page that carries an area is rendered as an image, the areas are painted black on that image, and the page is replaced by the image. The original text of those pages therefore no longer exists in the file produced. The trade-off is deliberate: all the text on a redacted page becomes an image; the other pages keep their text unless you tick “Turn every page into an image”. If you need a searchable document, run the result through text recognition.',
      },
      {
        q: 'Can a scanned document be redacted?',
        a: 'Yes, and it is in fact the simplest case, since the method already works on the page image. Automatic pattern detection, however, needs a text layer: on a raw scan it finds nothing. Run the document through text recognition first, or draw the areas by hand.',
      },
      {
        q: 'How do I check that the redaction worked?',
        a: 'Open the file produced and search for the removed term with your reader’s search function. If it returns nothing, the text is no longer in the file. That is exactly the test a black rectangle fails: the word is still findable underneath.',
      },
    ],
    es: [
      {
        q: '¿Se puede recuperar con copiar y pegar el texto censurado con VellumPDF?',
        a: 'No. A diferencia de un simple rectángulo negro colocado sobre el texto — cuyo contenido sigue siendo copiable —, VellumPDF elimina realmente el pasaje censurado del archivo producido. Usted mismo puede comprobar que copiar y pegar sobre la zona oculta ya no devuelve nada.',
      },
      {
        q: '¿Cómo censurar un pasaje en un PDF?',
        a: 'Abra el documento, dibuje un rectángulo sobre cada zona que desee ocultar directamente en la vista previa de la página, y confirme: el contenido cubierto se borra antes de generar el PDF final.',
      },
      {
        q: '¿La censura por patrón detecta todo automáticamente?',
        a: 'No. Las zonas propuestas — IBAN, número AVS (seguro social suizo), dirección de correo electrónico, teléfono, fechas, importes, texto libre o expresión regular — son sugerencias que hay que revisar en la vista previa: nada se censura hasta que hace clic en «Censurar y descargar». Puede retirar una zona en particular o todas las zonas propuestas de una vez, y completar a mano. Un documento escaneado sin capa de texto debe pasar primero por la herramienta de OCR.',
      },
      {
        q: '¿La censura se realiza en línea, con envío del archivo a un servidor?',
        a: 'No, todo ocurre en su dispositivo, en el navegador: el documento nunca se sube. La herramienta es gratuita y no funciona con un archivo ya protegido por contraseña — primero hay que desbloquearlo.',
      },
      {
        q: '¿Por qué el documento censurado ya no tiene texto seleccionable?',
        a: 'Porque la censura de VellumPDF no coloca un rectángulo: cada página que contiene una zona se convierte en imagen, las zonas se pintan de negro sobre esa imagen, y luego la página se sustituye por la imagen. El texto original de esas páginas ya no existe, por tanto, en el archivo producido. La contrapartida se asume conscientemente: todo el texto de una página censurada se convierte en imagen; las demás páginas conservan su texto, salvo si marca «Convertir todas las páginas en imágenes». Si necesita un documento con texto localizable, pase el resultado por el reconocimiento de caracteres.',
      },
      {
        q: '¿Se puede censurar un documento escaneado?',
        a: 'Sí, y es incluso el caso más sencillo, ya que el método ya trabaja sobre la imagen de la página. En cambio, la detección automática por patrón necesita una capa de texto: en un escaneo sin procesar no encuentra nada. Pase primero el documento por el reconocimiento de caracteres, o trace las zonas a mano.',
      },
      {
        q: '¿Cómo verificar que la censura funcionó correctamente?',
        a: 'Abra el archivo producido y busque el término eliminado con la función de búsqueda de su lector. Si no devuelve ningún resultado, el texto ya no está en el archivo. Es precisamente la prueba que un rectángulo negro no supera: la palabra sigue siendo localizable debajo.',
      },
      {
        q: '¿Cómo censurar un PDF sin Adobe Acrobat?',
        a: 'VellumPDF no depende de ningún software, incluido Acrobat: la censura se dibuja y se calcula enteramente en el navegador, a partir de bibliotecas internas del sitio, sin recurrir a ningún servicio externo ni instalación.',
      },
    ],
    pt: [
      {
        q: 'Dá para recuperar com copiar e colar o texto ocultado com o VellumPDF?',
        a: 'Não. Ao contrário de um simples retângulo preto colocado sobre o texto — cujo conteúdo continua copiável —, o VellumPDF remove de verdade o trecho ocultado do arquivo produzido. Você mesmo pode verificar que copiar e colar sobre a zona escondida não retorna mais nada.',
      },
      {
        q: 'Como ocultar um trecho em um PDF?',
        a: 'Abra o documento, desenhe um retângulo sobre cada zona que deseja esconder diretamente na pré-visualização da página e confirme: o conteúdo coberto é apagado antes de gerar o PDF final.',
      },
      {
        q: 'A ocultação por padrão detecta tudo automaticamente?',
        a: 'Não. As zonas propostas — IBAN, número AVS (previdência social suíça), endereço de e-mail, telefone, datas, valores, texto livre ou expressão regular — são sugestões a revisar na pré-visualização: nada é ocultado até você clicar em «Ocultar e baixar». Você pode retirar uma zona específica ou todas as zonas propostas de uma vez, e completar à mão. Um documento digitalizado sem camada de texto deve passar antes pela ferramenta de OCR.',
      },
      {
        q: 'A ocultação é feita on-line, com envio do arquivo a um servidor?',
        a: 'Não, tudo acontece no seu dispositivo, no navegador: o documento nunca é enviado. A ferramenta é gratuita e não funciona com um arquivo já protegido por senha — é preciso desbloqueá-lo primeiro.',
      },
      {
        q: 'Por que o documento ocultado não tem mais texto selecionável?',
        a: 'Porque a ocultação do VellumPDF não coloca um retângulo: cada página que contém uma zona é convertida em imagem, as zonas são pintadas de preto sobre essa imagem, e depois a página é substituída pela imagem. O texto original dessas páginas deixa, portanto, de existir no arquivo produzido. A contrapartida é assumida conscientemente: todo o texto de uma página ocultada vira imagem; as outras páginas mantêm o texto, a não ser que você marque «Converter todas as páginas em imagens». Se você precisar de um documento com texto pesquisável, passe o resultado pelo reconhecimento de caracteres.',
      },
      {
        q: 'Dá para ocultar um documento digitalizado?',
        a: 'Sim, e é até o caso mais simples, já que o método já trabalha sobre a imagem da página. Por outro lado, a detecção automática por padrão precisa de uma camada de texto: em uma digitalização sem processamento, ela não encontra nada. Passe antes o documento pelo reconhecimento de caracteres, ou trace as zonas à mão.',
      },
      {
        q: 'Como verificar se a ocultação funcionou direito?',
        a: 'Abra o arquivo produzido e procure o termo removido com a função de busca do seu leitor. Se não retornar nenhum resultado, o texto não está mais no arquivo. É justamente o teste em que um retângulo preto falha: a palavra continua pesquisável embaixo.',
      },
      {
        q: 'Como ocultar um PDF sem o Adobe Acrobat?',
        a: 'O VellumPDF não depende de nenhum programa, incluindo o Acrobat: a ocultação é desenhada e calculada inteiramente no navegador, a partir de bibliotecas internas do site, sem recorrer a nenhum serviço externo nem instalação.',
      },
    ],
    hi: [
      {
        q: 'क्या VellumPDF से रिडैक्ट किया गया टेक्स्ट कॉपी-पेस्ट से वापस पाया जा सकता है?',
        a: 'नहीं। टेक्स्ट के ऊपर रखे साधारण काले आयत के उलट — जिसकी सामग्री कॉपी हो सकती है —, VellumPDF रिडैक्ट किए अंश को बनी फ़ाइल से सचमुच हटा देता है। आप ख़ुद जाँच सकते हैं कि ढकी हुई जगह पर कॉपी-पेस्ट अब कुछ नहीं लौटाता।',
      },
      {
        q: 'PDF में किसी अंश को रिडैक्ट कैसे करें?',
        a: 'दस्तावेज़ खोलें, पृष्ठ के पूर्वावलोकन पर हर छिपाने वाले क्षेत्र पर सीधे एक आयत खींचें, फिर पुष्टि करें: ढकी हुई सामग्री अंतिम PDF बनाने से पहले फ़ाइल से मिटा दी जाती है।',
      },
      {
        q: 'क्या पैटर्न से रिडैक्ट करना सब कुछ अपने आप पहचान लेता है?',
        a: 'नहीं। सुझाए गए क्षेत्र — IBAN, AVS संख्या, ईमेल पता, फ़ोन, तारीख़ें, राशियाँ, मुक्त टेक्स्ट या रेगुलर एक्सप्रेशन — पूर्वावलोकन पर दोबारा पढ़ने के सुझाव हैं: जब तक आप “रिडैक्ट करें और डाउनलोड करें” पर क्लिक न करें, कुछ भी नहीं छिपता। आप एक-एक क्षेत्र हटा सकते हैं या सुझाए सारे क्षेत्र एक साथ, और हाथ से पूरक जोड़ सकते हैं। टेक्स्ट परत के बिना स्कैन किए दस्तावेज़ को पहले OCR टूल से गुज़रना होगा।',
      },
      {
        q: 'क्या रिडैक्ट करना ऑनलाइन होता है, फ़ाइल किसी सर्वर को भेजकर?',
        a: 'नहीं, सब कुछ आपके डिवाइस पर, ब्राउज़र में होता है: दस्तावेज़ कभी अपलोड नहीं होता। टूल मुफ़्त है और पहले से पासवर्ड से सुरक्षित फ़ाइल पर काम नहीं करता — पहले उसे अनलॉक करना होगा।',
      },
      {
        q: 'रिडैक्ट किए दस्तावेज़ में चुनने लायक टेक्स्ट क्यों नहीं बचता?',
        a: 'क्योंकि VellumPDF का रिडैक्शन आयत नहीं रखता: जिस पृष्ठ पर कोई क्षेत्र है वह इमेज के रूप में रेंडर होता है, क्षेत्र उस इमेज पर काले रंग से रंगे जाते हैं, फिर पृष्ठ को इमेज से बदल दिया जाता है। इसलिए उन पृष्ठों का मूल टेक्स्ट बनी फ़ाइल में रहता ही नहीं। इसकी क़ीमत मानी हुई है: रिडैक्ट किए पृष्ठ का पूरा टेक्स्ट इमेज बन जाता है; बाकी पृष्ठ अपना टेक्स्ट रखते हैं, जब तक आप “सभी पृष्ठों को इमेज में बदलें” पर निशान न लगाएँ। अगर आपको खोजने योग्य दस्तावेज़ चाहिए तो नतीजे को अक्षर पहचान से गुज़ारें।',
      },
      {
        q: 'क्या स्कैन किए दस्तावेज़ को रिडैक्ट किया जा सकता है?',
        a: 'हाँ, और यही सबसे आसान मामला है, क्योंकि तरीक़ा पहले से पृष्ठ की इमेज पर काम करता है। पर पैटर्न से स्वचालित पहचान को टेक्स्ट परत चाहिए: कच्चे स्कैन पर उसे कुछ नहीं मिलता। पहले दस्तावेज़ को अक्षर पहचान से गुज़ारें, या क्षेत्र हाथ से खींचें।',
      },
      {
        q: 'कैसे जाँचें कि रिडैक्शन सचमुच काम कर गया?',
        a: 'बनी फ़ाइल खोलें और अपने रीडर की खोज से हटाया गया शब्द खोजें। अगर कोई नतीजा नहीं आता तो टेक्स्ट अब फ़ाइल में नहीं है। यही वह परीक्षा है जिसमें काला आयत तुरंत फ़ेल हो जाता है: शब्द वहाँ फिर भी खोजा जा सकता है।',
      },
      {
        q: 'Adobe Acrobat के बिना PDF को रिडैक्ट कैसे करें?',
        a: 'VellumPDF किसी सॉफ़्टवेयर पर निर्भर नहीं, Acrobat पर भी नहीं: रिडैक्शन पूरी तरह ब्राउज़र में खींचा और निकाला जाता है, साइट की आंतरिक लाइब्रेरियों से, किसी बाहरी सेवा को बुलाए या कुछ इंस्टॉल किए बिना।',
      },
    ],
    ar: [
      {
        q: 'هل يمكن استرجاع النص المسوَّد بـVellumPDF بالنسخ واللصق؟',
        a: 'لا. فبخلاف مستطيل أسود بسيط موضوع فوق النص — يبقى محتواه قابلًا للنسخ —، يحذف VellumPDF المقطع المسوَّد فعليًا من الملف الناتج. ويمكنك أن تتحقق بنفسك من أن النسخ واللصق على المنطقة المخفية لا يعيد شيئًا.',
      },
      {
        q: 'كيف أسوّد مقطعًا في ملف PDF؟',
        a: 'افتح المستند، وارسم مستطيلًا على كل منطقة للإخفاء مباشرة على معاينة الصفحة، ثم أكّد: يُمحى المحتوى المغطّى من الملف قبل إنشاء ملف PDF النهائي.',
      },
      {
        q: 'هل يرصد التسويد بحسب النمط كل شيء تلقائيًا؟',
        a: 'لا. فالمناطق المقترحة — IBAN ورقم AVS وعنوان البريد الإلكتروني والهاتف والتواريخ والمبالغ والنص الحر أو التعبير النمطي — اقتراحات يجب إعادة قراءتها على المعاينة: فلا يُخفى شيء ما دمت لم تنقر على «تسويد وتنزيل». ويمكنك إزالة منطقة بمفردها أو كل المناطق المقترحة دفعة واحدة، والإكمال يدويًا. ويجب أن يمر المستند الممسوح ضوئيًا بلا طبقة نص أولًا بأداة OCR.',
      },
      {
        q: 'هل يجري التسويد عبر الإنترنت، مع إرسال الملف إلى خادم؟',
        a: 'لا، يجري كل شيء على جهازك، في المتصفح: ولا يُرفع المستند أبدًا. والأداة مجانية ولا تعمل على ملف محمي بكلمة مرور بالفعل — فيجب أولًا إزالة الحماية عنه.',
      },
      {
        q: 'لماذا لم يعد للمستند المسوَّد نص قابل للتحديد؟',
        a: 'لأن تسويد VellumPDF لا يضع مستطيلًا: فتُحوَّل كل صفحة تحمل منطقة إلى صورة، وتُرسم المناطق بالأسود على هذه الصورة، ثم تُستبدل الصفحة بالصورة. فلا يعود النص الأصلي لهذه الصفحات موجودًا في الملف الناتج. والمقابل معلن: كل نص صفحة مسوَّدة يصبح صورة؛ وتحتفظ الصفحات الأخرى بنصها، إلا إذا حدّدت «تحويل كل الصفحات إلى صور». وإذا احتجت إلى مستند قابل للبحث، فمرّر النتيجة على التعرّف على الحروف.',
      },
      {
        q: 'هل يمكن تسويد مستند ممسوح ضوئيًا؟',
        a: 'نعم، وهذه أبسط الحالات، لأن الطريقة تعمل أصلًا على صورة الصفحة. أما الاكتشاف التلقائي بحسب النمط فيحتاج إلى طبقة نص: وفي مسح ضوئي خام، لا يجد شيئًا. فمرّر المستند أولًا على التعرّف على الحروف، أو ارسم المناطق يدويًا.',
      },
      {
        q: 'كيف أتأكد من أن التسويد نجح؟',
        a: 'افتح الملف الناتج وابحث عن المصطلح المحذوف بوظيفة البحث في قارئك. فإذا لم تعد أي نتيجة، فالنص لم يعد في الملف. وهذا الاختبار الذي يفشل فيه المستطيل الأسود فورًا: إذ تبقى الكلمة فيه قابلة للعثور عليها.',
      },
      {
        q: 'كيف أسوّد ملف PDF دون Adobe Acrobat؟',
        a: 'لا يعتمد VellumPDF على أي برنامج، بما فيه Acrobat: فيُرسم التسويد ويُحسب بالكامل في المتصفح، انطلاقًا من مكتبات داخلية في الموقع، دون استدعاء خدمة خارجية ودون تثبيت.',
      },
    ],
    th: [
      {
        q: 'ข้อความที่ปกปิดด้วย VellumPDF กู้คืนได้ด้วยการคัดลอกแล้ววางหรือไม่',
        a: 'ไม่ ต่างจากสี่เหลี่ยมสีดำธรรมดาที่วางทับข้อความ ซึ่งเนื้อหายังคัดลอกได้ VellumPDF ลบข้อความที่ปกปิดออกจากไฟล์ที่สร้างขึ้นจริง คุณตรวจสอบได้เองว่าการคัดลอกแล้ววางบนพื้นที่ที่ซ่อนไม่ได้อะไรกลับมา',
      },
      {
        q: 'ปกปิดข้อมูลในข้อความตอนหนึ่งของ PDF ได้อย่างไร',
        a: 'เปิดเอกสาร วาดสี่เหลี่ยมบนแต่ละพื้นที่ที่ต้องการซ่อนโดยตรงบนตัวอย่างหน้า แล้วยืนยัน เนื้อหาที่ถูกปิดทับจะถูกลบออกจากไฟล์ก่อนสร้าง PDF สุดท้าย',
      },
      {
        q: 'การปกปิดข้อมูลตามรูปแบบตรวจจับทุกอย่างโดยอัตโนมัติหรือไม่',
        a: 'ไม่ พื้นที่ที่เสนอ ได้แก่ IBAN เลข AVS ที่อยู่อีเมล โทรศัพท์ วันที่ จำนวนเงิน ข้อความอิสระ หรือนิพจน์ปรกติ เป็นข้อเสนอที่ต้องตรวจทานบนตัวอย่าง ไม่มีสิ่งใดถูกซ่อนตราบที่คุณยังไม่ได้คลิก “ปกปิดข้อมูลและดาวน์โหลด” คุณนำพื้นที่ใดพื้นที่หนึ่งออกได้เป็นรายพื้นที่ หรือนำพื้นที่ที่เสนอทั้งหมดออกในครั้งเดียว และเพิ่มด้วยมือ เอกสารที่สแกนซึ่งไม่มีชั้นข้อความต้องผ่านเครื่องมือ OCR ก่อน',
      },
      {
        q: 'การปกปิดข้อมูลทำออนไลน์โดยส่งไฟล์ไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ ทุกอย่างเกิดขึ้นบนอุปกรณ์ของคุณ ในเบราว์เซอร์ เอกสารไม่เคยถูกอัปโหลด เครื่องมือฟรี และใช้กับไฟล์ที่ป้องกันด้วยรหัสผ่านอยู่แล้วไม่ได้ ต้องปลดล็อกก่อน',
      },
      {
        q: 'ทำไมเอกสารที่ปกปิดข้อมูลแล้วจึงเลือกข้อความไม่ได้อีก',
        a: 'เพราะการปกปิดข้อมูลของ VellumPDF ไม่ได้วางสี่เหลี่ยม แต่แต่ละหน้าที่มีพื้นที่ถูกเรนเดอร์เป็นรูปภาพ พื้นที่ถูกระบายสีดำบนรูปภาพนั้น แล้วหน้าถูกแทนที่ด้วยรูปภาพ ข้อความเดิมของหน้าเหล่านั้นจึงไม่มีอยู่ในไฟล์ที่สร้างอีกต่อไป ข้อแลกเปลี่ยนเป็นสิ่งที่ยอมรับ ข้อความทั้งหมดของหน้าที่ปกปิดข้อมูลกลายเป็นรูปภาพ ส่วนหน้าอื่นคงข้อความของตนไว้ เว้นแต่คุณเลือก “แปลงทุกหน้าเป็นรูปภาพ” หากต้องการเอกสารที่ค้นหาได้ ให้นำผลลัพธ์ไปผ่านการรู้จำอักขระ',
      },
      {
        q: 'ปกปิดข้อมูลในเอกสารที่สแกนได้หรือไม่',
        a: 'ได้ และเป็นกรณีที่ง่ายที่สุดด้วยซ้ำ เพราะวิธีนี้ทำงานกับภาพของหน้าอยู่แล้ว แต่การตรวจจับอัตโนมัติตามรูปแบบต้องมีชั้นข้อความ กับภาพสแกนดิบ จะไม่พบสิ่งใด ให้นำเอกสารไปผ่านการรู้จำอักขระก่อน หรือวาดพื้นที่ด้วยมือ',
      },
      {
        q: 'ตรวจสอบได้อย่างไรว่าการปกปิดข้อมูลได้ผล',
        a: 'เปิดไฟล์ที่สร้างขึ้นแล้วค้นหาคำที่ลบด้วยฟังก์ชันค้นหาของโปรแกรมอ่านของคุณ หากไม่มีผลลัพธ์ ข้อความก็ไม่อยู่ในไฟล์แล้ว นี่คือการทดสอบที่สี่เหลี่ยมสีดำล้มเหลวทันที คำนั้นยังค้นหาพบได้',
      },
      {
        q: 'ปกปิดข้อมูลใน PDF โดยไม่ใช้ Adobe Acrobat ได้อย่างไร',
        a: 'VellumPDF ไม่พึ่งพาซอฟต์แวร์ใด รวมถึง Acrobat การปกปิดข้อมูลวาดและคำนวณทั้งหมดในเบราว์เซอร์ จากไลบรารีภายในของเว็บไซต์ โดยไม่เรียกบริการภายนอกและไม่ต้องติดตั้ง',
      },
    ],
    ja: [
      {
        q: 'VellumPDFで墨消ししたテキストを、コピーして貼り付けて取り戻せますか？',
        a: 'いいえ。テキストの上に黒い四角形を置いただけで、中身がコピーできるままのものと違って、VellumPDFは、墨消しした箇所を、作成されたファイルから本当に取り除きます。隠した範囲でコピーして貼り付けても、もう何も出てこないことを、ご自身で確かめられます。',
      },
      {
        q: 'PDFのある箇所を、墨消しするには？',
        a: 'ドキュメントを開き、ページのプレビュー上で、隠したい範囲ごとに四角形を描き、確定します。覆われた内容は、最終的なPDFを作る前に消去されます。',
      },
      {
        q: 'パターンによる墨消しは、すべてを自動で検出してくれますか？',
        a: 'いいえ。提案される範囲（IBAN、AVS番号（スイスの社会保険番号）、メールアドレス、電話番号、日付、金額、フリーテキスト、正規表現）は、プレビューで確認する提案です。「墨消ししてダウンロード」をクリックするまで、何も墨消しされません。特定の範囲や、提案された範囲すべてを一度に外すことも、手で補うこともできます。テキストレイヤーのないスキャンドキュメントは、先にOCRツールに通す必要があります。',
      },
      {
        q: '墨消しは、ファイルをサーバーに送って、オンラインで行われますか？',
        a: 'いいえ。すべて、お使いのデバイスのブラウザー内で行われ、ドキュメントが送信されることは決してありません。ツールは無料で、すでにパスワードで保護されたファイルでは動きません。先にロックを解除する必要があります。',
      },
      {
        q: '墨消ししたドキュメントのテキストは、なぜ選択できなくなるのですか？',
        a: 'VellumPDFの墨消しは、四角形を置くのではないからです。範囲を含む各ページが画像に変換され、その画像上で範囲が黒く塗りつぶされ、そのあとページが、その画像に置き換えられます。したがって、それらのページの元のテキストは、作成されたファイルにはもう存在しません。この引き換えは、意識して受け入れたものです。墨消ししたページのテキストは、すべて画像になります。ほかのページは、「すべてのページを画像に変換」にチェックを入れない限り、テキストを保ちます。検索できるテキストを持つドキュメントが必要なら、結果を文字認識に通してください。',
      },
      {
        q: 'スキャンしたドキュメントを、墨消しできますか？',
        a: 'はい。しかも、いちばん簡単な場合です。この方法は、もともとページの画像に対して働くからです。一方、パターンによる自動検出には、テキストレイヤーが必要です。処理されていないスキャンでは、何も見つかりません。先にドキュメントを文字認識に通すか、範囲を手で描いてください。',
      },
      {
        q: '墨消しがきちんとできたかを、どうやって確認しますか？',
        a: '作成されたファイルを開き、ビューアーの検索機能で、取り除いた語句を探します。結果が1つも出なければ、そのテキストは、もうファイルの中にありません。黒い四角形が失敗するのは、まさにこのテストです。その下に、言葉が検索できる状態で残っているからです。',
      },
      {
        q: 'Adobe Acrobatなしで、PDFを墨消しするには？',
        a: 'VellumPDFは、Acrobatを含め、どのソフトにも依存しません。墨消しは、サイト内蔵のライブラリで、すべてブラウザー内で描かれ、計算されます。外部のサービスを使うことも、インストールも要りません。',
      },
    ],
    uk: [
      {
        q: 'Чи можна відновити текст, прихований за допомогою VellumPDF, копіюванням і вставленням?',
        a: 'Ні. На відміну від простого чорного прямокутника, накладеного на текст, вміст якого залишається копійованим, VellumPDF справді видаляє приховуваний фрагмент зі створеного файлу. Ви можете самі переконатися, що копіювання та вставлення на приховану ділянку більше нічого не повертає.',
      },
      {
        q: 'Як приховати фрагмент у PDF?',
        a: 'Відкрийте документ, намалюйте прямокутник на кожній ділянці для приховування безпосередньо на попередньому перегляді сторінки, а потім підтвердіть: закритий вміст стирається з файлу перед створенням остаточного PDF.',
      },
      {
        q: 'Чи приховування за шаблоном усе виявляє автоматично?',
        a: 'Ні. Запропоновані ділянки (IBAN, номер AVS, адреса електронної пошти, телефон, дати, суми, довільний текст чи регулярний вираз) — це пропозиції, які треба перечитати на попередньому перегляді: нічого не приховується, доки Ви не натиснете «Приховати й завантажити». Можна прибрати ділянку окремо або всі запропоновані ділянки одразу й доповнити вручну. Відсканований документ без текстового шару спершу треба пропустити через інструмент OCR.',
      },
      {
        q: 'Чи приховування відбувається онлайн, із надсиланням файлу на сервер?',
        a: 'Ні, усе відбувається на Вашому пристрої, у браузері: документ ніколи не завантажується. Інструмент безкоштовний і не працює з файлом, який уже захищено паролем: його треба спершу розблокувати.',
      },
      {
        q: 'Чому в прихованому документі більше немає тексту, придатного для виділення?',
        a: 'Тому що приховування VellumPDF не ставить прямокутник: кожна сторінка, що має ділянку, відтворюється як зображення, ділянки зафарбовуються чорним на цьому зображенні, а потім сторінка замінюється зображенням. Початкового тексту цих сторінок більше немає у створеному файлі. Зворотний бік відомий: увесь текст приховуваної сторінки стає зображенням; інші сторінки зберігають свій текст, якщо Ви не позначите «Конвертувати всі сторінки в зображення». Якщо Вам потрібен документ, придатний для пошуку, пропустіть результат через розпізнавання символів.',
      },
      {
        q: 'Чи можна приховати дані у відсканованому документі?',
        a: 'Так, і це навіть найпростіший випадок, адже метод уже працює із зображенням сторінки. Натомість автоматичне виявлення за шаблоном потребує текстового шару: на необробленому скані воно нічого не знаходить. Спершу пропустіть документ через розпізнавання символів або окресліть ділянки вручну.',
      },
      {
        q: 'Як перевірити, що приховування спрацювало?',
        a: 'Відкрийте створений файл і знайдіть видалений термін за допомогою пошуку у Вашому переглядачі. Якщо він не дає жодного результату, тексту у файлі більше немає. Саме цей тест чорний прямокутник провалює одразу: слово в ньому залишається знайдуваним.',
      },
      {
        q: 'Як приховати дані в PDF без Adobe Acrobat?',
        a: 'VellumPDF не залежить від жодної програми, зокрема Acrobat: приховування малюється й обчислюється цілком у браузері, за допомогою внутрішніх бібліотек сайту, без звернення до зовнішнього сервісу чи встановлення.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF로 가린 텍스트를 복사하여 붙여넣기로 되살릴 수 있나요?',
        a: '아니요. 텍스트 위에 검은 사각형을 올려 놓기만 한 경우(내용을 여전히 복사할 수 있음)와 달리, VellumPDF는 가린 부분을 만들어진 파일에서 실제로 제거합니다. 가려진 영역에서 복사하여 붙여넣기를 해 보면 더 이상 아무것도 나오지 않음을 직접 확인할 수 있습니다.',
      },
      {
        q: 'PDF의 일부를 가리려면 어떻게 하나요?',
        a: '문서를 열고, 페이지 미리보기에서 숨기려는 각 영역 위에 직접 사각형을 그린 다음 확정하세요. 덮인 내용은 최종 PDF를 만들기 전에 지워집니다.',
      },
      {
        q: '패턴으로 가리기는 모든 것을 자동으로 감지하나요?',
        a: '아니요. 제안되는 영역(IBAN, AVS 번호(스위스 사회보장 번호), 이메일 주소, 전화번호, 날짜, 금액, 자유 텍스트 또는 정규식)은 미리보기에서 검토해야 하는 제안일 뿐이며, 「가리고 내려받기」를 클릭하기 전에는 아무것도 가려지지 않습니다. 특정 영역 하나만, 또는 제안된 모든 영역을 한꺼번에 제외할 수 있고, 직접 보충할 수도 있습니다. 텍스트 레이어가 없는 스캔 문서는 먼저 OCR 도구로 처리해야 합니다.',
      },
      {
        q: '가리기는 온라인에서 파일을 서버로 보내 처리하나요?',
        a: '아니요, 모든 것이 사용자의 기기, 브라우저에서 이루어지며 문서는 전송되지 않습니다. 도구는 무료이며, 이미 비밀번호로 보호된 파일에서는 작동하지 않습니다. 먼저 잠금을 해제해야 합니다.',
      },
      {
        q: '가린 문서에서 텍스트를 더 이상 선택할 수 없는 이유는 무엇인가요?',
        a: 'VellumPDF의 가리기는 사각형을 올리는 것이 아니기 때문입니다. 영역이 포함된 각 페이지가 이미지로 변환되고, 그 이미지 위에서 영역이 검게 칠해진 다음, 페이지가 그 이미지로 교체됩니다. 따라서 이 페이지들의 원본 텍스트는 만들어진 파일에 더 이상 존재하지 않습니다. 그 대가는 분명히 감수해야 합니다. 가려진 페이지의 모든 텍스트는 이미지가 되며, 「모든 페이지를 이미지로 변환」을 선택하지 않는 한 다른 페이지는 텍스트를 유지합니다. 검색 가능한 텍스트가 있는 문서가 필요하면 결과를 문자 인식으로 처리하세요.',
      },
      {
        q: '스캔한 문서도 가릴 수 있나요?',
        a: '네, 오히려 가장 간단한 경우입니다. 이 방식이 이미 페이지 이미지를 대상으로 작동하기 때문입니다. 반면 패턴에 의한 자동 감지에는 텍스트 레이어가 필요합니다. 처리하지 않은 스캔본에서는 아무것도 찾지 못합니다. 먼저 문서를 문자 인식으로 처리하거나 영역을 직접 그리세요.',
      },
      {
        q: '가리기가 제대로 되었는지 어떻게 확인하나요?',
        a: '만들어진 파일을 열고 뷰어의 검색 기능으로 제거한 단어를 찾아보세요. 결과가 없다면 텍스트는 더 이상 파일에 없습니다. 검은 사각형이 실패하는 바로 그 시험입니다. 그 아래에서 단어를 여전히 검색할 수 있기 때문입니다.',
      },
      {
        q: 'Adobe Acrobat 없이 PDF의 민감 정보를 가리려면 어떻게 하나요?',
        a: 'VellumPDF는 Acrobat을 포함한 어떤 프로그램에도 의존하지 않습니다. 가리기는 사이트의 내장 라이브러리를 바탕으로 브라우저에서 전적으로 그려지고 계산되며, 외부 서비스나 설치가 필요 없습니다.',
      },
    ],
    ru: [
      {
        q: 'Можно ли скопировать и вставить текст, скрытый с помощью VellumPDF?',
        a: 'Нет. В отличие от простого чёрного прямоугольника, положенного поверх текста, содержимое которого остаётся копируемым, VellumPDF действительно удаляет скрытый фрагмент из созданного файла. Вы можете сами убедиться, что копирование и вставка из скрытой области больше ничего не возвращают.',
      },
      {
        q: 'Как скрыть фрагмент в PDF?',
        a: 'Откройте документ, нарисуйте прямоугольник на каждой области, которую нужно скрыть, прямо на предварительном просмотре страницы, затем подтвердите: закрытое содержимое стирается из файла до создания итогового PDF.',
      },
      {
        q: 'Находит ли скрытие по шаблону всё автоматически?',
        a: 'Нет. Предлагаемые области — IBAN, номер AVS, адрес электронной почты, телефон, даты, суммы, произвольный текст или регулярное выражение — это предложения, которые нужно перечитать на предварительном просмотре: ничего не скрывается, пока вы не нажмёте «Скрыть данные и скачать». Можно убрать одну область отдельно или все предложенные области сразу и дополнить вручную. Отсканированный документ без текстового слоя сначала нужно пропустить через инструмент OCR.',
      },
      {
        q: 'Скрытие данных происходит онлайн, с отправкой файла на сервер?',
        a: 'Нет, всё происходит на вашем устройстве, в браузере: документ никогда не загружается. Инструмент бесплатный и не работает с файлом, уже защищённым паролем, — сначала его нужно разблокировать.',
      },
      {
        q: 'Почему в документе со скрытыми данными нет выделяемого текста?',
        a: 'Потому что скрытие данных в VellumPDF не кладёт прямоугольник: каждая страница с областью отрисовывается как изображение, области закрашиваются на нём чёрным, а затем страница заменяется этим изображением. Исходного текста этих страниц в созданном файле, таким образом, больше нет. Обратная сторона известна: весь текст страницы со скрытыми данными становится изображением; остальные страницы сохраняют свой текст, если только вы не отметите «Преобразовать все страницы в изображения». Если нужен документ с поиском, пропустите результат через распознавание символов.',
      },
      {
        q: 'Можно ли скрыть данные в отсканированном документе?',
        a: 'Да, и это даже самый простой случай, поскольку метод и так работает с изображением страницы. Однако автоматическому поиску по шаблону нужен текстовый слой: на необработанном скане он ничего не находит. Сначала пропустите документ через распознавание символов или обведите области вручную.',
      },
      {
        q: 'Как убедиться, что скрытие сработало?',
        a: 'Откройте созданный файл и поищите удалённое слово с помощью поиска вашей программы просмотра. Если результатов нет, текста в файле больше нет. Именно этот тест чёрный прямоугольник проваливает сразу: слово в нём по-прежнему находится.',
      },
      {
        q: 'Как скрыть данные в PDF без Adobe Acrobat?',
        a: 'VellumPDF не зависит ни от какой программы, включая Acrobat: скрытие рисуется и вычисляется целиком в браузере с помощью внутренних библиотек сайта, без обращения к внешней службе и без установки.',
      },
    ],
    zh: [
      {
        q: '用 VellumPDF 涂黑的文字，可以通过复制粘贴找回吗？',
        a: '不能。与简单盖在文字上的黑色矩形不同——那样的内容仍然可以复制——VellumPDF 会真正把被涂黑的内容，从生成的文件中删除。您可以自己验证：在被遮盖的区域上复制粘贴，不会再得到任何内容。',
      },
      {
        q: '如何涂黑 PDF 中的一段内容？',
        a: '打开文档，直接在页面预览上，在每个要遮盖的区域画一个矩形，然后确认：被覆盖的内容，在生成最终 PDF 之前，就已从文件中被擦除。',
      },
      {
        q: '按模式涂黑，会自动检测出所有内容吗？',
        a: '不会。所建议的区域——IBAN、瑞士社保号（AVS）、电子邮件地址、电话、日期、金额、自由文本或正则表达式——只是需要您在预览上复核的建议：在您点击“涂黑并下载”之前，不会遮盖任何内容。您可以单独移除某个区域，也可以一次性移除所有建议的区域，并手动补充。没有文字层的扫描文档，必须先通过 OCR 工具处理。',
      },
      {
        q: '涂黑是在线进行，并且把文件发送到服务器吗？',
        a: '不是，一切都在您的设备上、在浏览器中进行：文档绝不会被上传。这个工具免费，对已经受密码保护的文件不起作用——需要先解除密码。',
      },
      {
        q: '为什么涂黑之后的文档，文字不能再被选中？',
        a: '因为 VellumPDF 的涂黑，并不是放上一个矩形：每个带有区域的页面，都会被渲染为图像，区域在这张图像上被涂成黑色，然后用这张图像替换该页。因此，这些页面原有的文字，在生成的文件中已不复存在。其代价是明确的：被涂黑的页面，全部文字都变成了图像；其他页面保留自己的文字，除非您勾选了“将所有页面转换为图片”。如果您需要可搜索的文档，请把结果交给字符识别处理。',
      },
      {
        q: '可以涂黑扫描的文档吗？',
        a: '可以，这甚至是最简单的情形，因为这种方法本来就是对页面的图像进行处理。但是，按模式的自动检测需要文字层：对于原始的扫描件，它什么也找不到。请先对文档进行字符识别，或者手动划出区域。',
      },
      {
        q: '如何验证涂黑确实起作用了？',
        a: '打开生成的文件，用您阅读器的搜索功能，搜索被删除的词。如果没有任何结果，说明文字已不在文件中。这正是黑色矩形立刻就会失败的检验：那个词在其中仍然可以被找到。',
      },
      {
        q: '如何在没有 Adobe Acrobat 的情况下涂黑 PDF？',
        a: 'VellumPDF 不依赖任何软件，包括 Acrobat：涂黑完全在浏览器中绘制和计算，使用的是本站内部的库，不调用任何外部服务，也无需安装。',
      },
    ],
    pl: [
      {
        q: 'Czy da się odzyskać przez kopiowanie i wklejenie tekst zaczerniony w VellumPDF?',
        a: 'Nie. W przeciwieństwie do zwykłego czarnego prostokąta umieszczonego na tekście — którego treść pozostaje kopiowalna —, VellumPDF naprawdę usuwa zaczerniony fragment z utworzonego pliku. Możesz sam sprawdzić, że kopiowanie i wklejanie z ukrytej strefy niczego już nie zwraca.',
      },
      {
        q: 'Jak zaczernić fragment pliku PDF?',
        a: 'Otwórz dokument, narysuj prostokąt nad każdą strefą, którą chcesz ukryć, bezpośrednio w podglądzie strony, i zatwierdź: zakryta treść jest usuwana przed utworzeniem końcowego pliku PDF.',
      },
      {
        q: 'Czy domyślne zaczernianie wykrywa wszystko automatycznie?',
        a: 'Nie. Proponowane strefy — IBAN, numer ubezpieczenia społecznego, adres e-mail, telefon, daty, kwoty, dowolny tekst albo wyrażenie regularne — to sugestie do sprawdzenia w podglądzie: nic nie jest zaczernione, dopóki nie klikniesz „Zaczernij i pobierz”. Możesz usunąć konkretną strefę albo wszystkie proponowane strefy naraz i uzupełnić ręcznie. Zeskanowany dokument bez warstwy tekstu musi najpierw przejść przez narzędzie OCR.',
      },
      {
        q: 'Czy zaczernianie odbywa się online, z wysyłaniem pliku na serwer?',
        a: 'Nie, wszystko odbywa się na Twoim urządzeniu, w przeglądarce: dokument nigdy nie jest wysyłany. Narzędzie jest darmowe i nie działa z plikiem już zabezpieczonym hasłem — trzeba go najpierw odblokować.',
      },
      {
        q: 'Dlaczego zaczerniony dokument nie ma już zaznaczalnego tekstu?',
        a: 'Ponieważ zaczernianie w VellumPDF nie umieszcza prostokąta: każda strona zawierająca strefę jest przekształcana w obraz, strefy są zamalowywane na czarno na tym obrazie, a następnie strona jest zastępowana obrazem. Oryginalny tekst tych stron przestaje więc istnieć w utworzonym pliku. Ta konsekwencja jest świadomie przyjęta: cały tekst zaczernionej strony staje się obrazem; pozostałe strony zachowują tekst, chyba że zaznaczysz „Przekonwertuj wszystkie strony na obrazy”. Jeśli potrzebujesz dokumentu z przeszukiwalnym tekstem, przepuść wynik przez rozpoznawanie znaków.',
      },
      {
        q: 'Czy można zaczernić zeskanowany dokument?',
        a: 'Tak, i jest to nawet najprostszy przypadek, ponieważ metoda już działa na obrazie strony. Z drugiej strony domyślne automatyczne wykrywanie potrzebuje warstwy tekstu: w nieprzetworzonym skanie nic nie znajdzie. Przepuść najpierw dokument przez rozpoznawanie znaków albo narysuj strefy ręcznie.',
      },
      {
        q: 'Jak sprawdzić, czy zaczernianie zadziałało poprawnie?',
        a: 'Otwórz utworzony plik i wyszukaj usunięty termin funkcją wyszukiwania swojego czytnika. Jeśli nie zwróci żadnego wyniku, tekstu już nie ma w pliku. To właśnie test, w którym czarny prostokąt zawodzi: słowo pozostaje przeszukiwalne pod spodem.',
      },
      {
        q: 'Jak zaczernić plik PDF bez Adobe Acrobat?',
        a: 'VellumPDF nie zależy od żadnego programu, w tym od Acrobata: zaczernianie jest rysowane i obliczane w całości w przeglądarce, na podstawie wewnętrznych bibliotek strony, bez korzystania z żadnej zewnętrznej usługi ani instalacji.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF ile karartılan metin kopyala-yapıştır ile geri kazanılabilir mi?',
        a: 'Hayır. Metnin üzerine yerleştirilen ve içeriği kopyalanabilir kalan basit bir siyah dikdörtgenin aksine, VellumPDF karartılan bölümü üretilen dosyadan gerçekten kaldırır. Saklanan bölge üzerinde kopyala-yapıştırın artık hiçbir şey döndürmediğini kendiniz doğrulayabilirsiniz.',
      },
      {
        q: 'Bir PDF’te bir bölüm nasıl karartılır?',
        a: 'Belgeyi açın, sayfa önizlemesinde doğrudan saklamak istediğiniz her bölgenin üzerine bir dikdörtgen çizin ve onaylayın: kapatılan içerik, nihai PDF oluşturulmadan önce silinir.',
      },
      {
        q: 'Varsayılan karartma her şeyi otomatik olarak tespit ediyor mu?',
        a: 'Hayır. Önerilen bölgeler — IBAN, AVS numarası (İsviçre sosyal güvenlik numarası), e-posta adresi, telefon, tarihler, değerler, serbest metin veya düzenli ifade — önizlemede gözden geçirilecek önerilerdir: «Karart ve indir»e tıklayana kadar hiçbir şey kapatılmaz. Belirli bir bölgeyi veya önerilen tüm bölgeleri bir kerede kaldırabilir ve elle tamamlayabilirsiniz. Metin katmanı olmayan taranmış bir belge önce OCR aracından geçmelidir.',
      },
      {
        q: 'Karartma çevrimiçi mi yapılıyor, dosya bir sunucuya mı gönderiliyor?',
        a: 'Hayır, her şey cihazınızda, tarayıcıda gerçekleşir: belge asla gönderilmez. Araç ücretsizdir ve zaten parola korumalı bir dosyayla çalışmaz — önce kilidinin açılması gerekir.',
      },
      {
        q: 'Karartılan belgede neden artık seçilebilir metin yok?',
        a: 'Çünkü VellumPDF’in karartması bir dikdörtgen yerleştirmez: bir karartma bölgesi içeren her sayfa görüntüye dönüştürülür, bölgeler bu görüntü üzerine siyaha boyanır, ardından sayfa görüntüyle değiştirilir. Bu sayfaların orijinal metni, dolayısıyla üretilen dosyada artık mevcut değildir. Bu ödün bilinçli olarak kabul edilir: karartılan bir sayfanın tüm metni görüntüye dönüşür; diğer sayfalar, «Tüm sayfaları görüntüye dönüştür» işaretlemediğiniz sürece metni korur. Aranabilir metinli bir belgeye ihtiyacınız varsa, sonucu karakter tanımadan geçirin.',
      },
      {
        q: 'Taranmış bir belge karartılabilir mi?',
        a: 'Evet, ve bu en basit durumdur bile, çünkü yöntem zaten sayfanın görüntüsü üzerinde çalışır. Öte yandan, varsayılan otomatik tespit bir metin katmanı gerektirir: işlenmemiş bir taramada hiçbir şey bulamaz. Belgeyi önce karakter tanımadan geçirin, veya bölgeleri elle çizin.',
      },
      {
        q: 'Karartmanın düzgün çalıştığı nasıl doğrulanır?',
        a: 'Üretilen dosyayı açın ve okuyucunuzun arama işleviyle kaldırılan terimi arayın. Hiçbir sonuç dönmüyorsa, metin artık dosyada değildir. Bu tam olarak siyah bir dikdörtgenin başarısız olduğu testtir: kelime altında hâlâ aranabilir kalır.',
      },
      {
        q: 'Adobe Acrobat olmadan bir PDF nasıl karartılır?',
        a: 'VellumPDF, Acrobat dahil hiçbir programa bağlı değildir: karartma, sitenin dahili kitaplıklarından tamamen tarayıcıda tasarlanır ve hesaplanır, hiçbir harici hizmete veya kuruluma başvurmadan.',
      },
    ],
    id: [
      {
        q: 'Bisakah teks yang disensor dengan VellumPDF dipulihkan lewat salin-tempel?',
        a: 'Tidak. Berbeda dengan persegi hitam biasa yang ditempelkan di atas teks — yang isinya tetap dapat disalin —, VellumPDF benar-benar menghapus bagian yang disensor dari berkas yang dihasilkan. Anda dapat memeriksa sendiri bahwa salin-tempel pada area yang disembunyikan tidak lagi menghasilkan apa pun.',
      },
      {
        q: 'Bagaimana cara menyensor bagian tertentu dalam PDF?',
        a: 'Buka dokumen, gambar persegi pada setiap area yang ingin disembunyikan langsung pada pratinjau halaman, lalu konfirmasi: isi yang tertutup dihapus dari berkas sebelum PDF akhir dihasilkan.',
      },
      {
        q: 'Apakah penyensoran otomatis berdasarkan pola mendeteksi semuanya secara otomatis?',
        a: 'Tidak. Area yang diusulkan — IBAN, nomor AVS, alamat e-mail, telepon, tanggal, jumlah, teks bebas, atau ekspresi reguler — adalah saran yang perlu diperiksa ulang pada pratinjau: tidak ada yang disembunyikan sebelum Anda mengklik «Sensor dan unduh». Anda dapat menghapus satu area secara individu atau semua area yang diusulkan sekaligus, dan melengkapi secara manual. Dokumen hasil pindai tanpa lapisan teks harus melalui alat OCR terlebih dahulu.',
      },
      {
        q: 'Apakah penyensoran dilakukan secara daring, dengan mengirim berkas ke server?',
        a: 'Tidak, semuanya berlangsung di perangkat Anda, di peramban: dokumen tidak pernah diunggah. Alat ini gratis dan tidak berfungsi pada berkas yang sudah dilindungi kata sandi — Anda perlu membuka kuncinya terlebih dahulu.',
      },
      {
        q: 'Mengapa dokumen yang disensor tidak lagi memiliki teks yang dapat dipilih?',
        a: 'Karena penyensoran VellumPDF tidak menempatkan persegi: setiap halaman yang memiliki area disensor dirender menjadi gambar, area itu dicat hitam pada gambar tersebut, lalu halaman digantikan oleh gambar itu. Teks asli halaman-halaman itu karenanya tidak lagi ada dalam berkas yang dihasilkan. Konsekuensinya disadari sepenuhnya: seluruh teks halaman yang disensor menjadi gambar; halaman lain tetap mempertahankan teksnya, kecuali Anda mencentang «Ubah semua halaman menjadi gambar». Jika Anda memerlukan dokumen yang dapat dicari, jalankan hasilnya melalui pengenalan karakter.',
      },
      {
        q: 'Bisakah dokumen hasil pindai disensor?',
        a: 'Bisa, dan ini bahkan kasus paling sederhana, karena metode ini sudah bekerja pada gambar halaman. Namun deteksi otomatis berdasarkan pola memerlukan lapisan teks: pada pindaian mentah, tidak ada yang ditemukan. Jalankan dokumen terlebih dahulu melalui pengenalan karakter, atau gambar area secara manual.',
      },
      {
        q: 'Bagaimana cara memeriksa bahwa penyensoran berhasil?',
        a: 'Buka berkas yang dihasilkan dan cari istilah yang dihapus dengan fungsi pencarian pembaca Anda. Jika tidak ada hasil, teks itu sudah tidak ada dalam berkas. Ini adalah pengujian yang langsung gagal pada persegi hitam biasa: kata itu tetap dapat ditemukan.',
      },
      {
        q: 'Bagaimana cara menyensor PDF tanpa Adobe Acrobat?',
        a: 'VellumPDF tidak bergantung pada perangkat lunak apa pun, termasuk Acrobat: penyensoran digambar dan dihitung sepenuhnya di peramban, menggunakan pustaka internal situs, tanpa memanggil layanan eksternal atau instalasi.',
      },
    ],
    nl: [
      {
        q: 'Kan de met VellumPDF zwartgelakte tekst worden teruggehaald via kopiëren en plakken?',
        a: 'Nee. In tegenstelling tot een eenvoudig zwart vlak dat over de tekst wordt geplaatst — waarvan de inhoud nog steeds kopieerbaar is —, verwijdert VellumPDF het zwartgelakte gedeelte daadwerkelijk uit het geproduceerde bestand. U kunt zelf controleren dat kopiëren en plakken boven de verborgen zone niets meer oplevert.',
      },
      {
        q: 'Hoe verberg ik een gedeelte in een PDF?',
        a: 'Open het document, teken een rechthoek over elke zone die u wilt verbergen rechtstreeks in de voorvertoning van de pagina, en bevestig: de bedekte inhoud wordt verwijderd voordat de uiteindelijke PDF wordt gegenereerd.',
      },
      {
        q: 'Detecteert het zwartlakken standaard alles automatisch?',
        a: 'Nee. De voorgestelde zones — IBAN, AVS-nummer (Zwitserse sociale zekerheid), e-mailadres, telefoon, datums, bedragen, vrije tekst of reguliere expressie — zijn suggesties om in de voorvertoning te controleren: er wordt niets verborgen totdat u op “Zwartlakken en downloaden” klikt. U kunt een specifieke zone of alle voorgestelde zones in één keer verwijderen, en handmatig aanvullen. Een gescand document zonder tekstlaag moet eerst door de OCR-tool gaan.',
      },
      {
        q: 'Gebeurt het zwartlakken online, met verzending van het bestand naar een server?',
        a: 'Nee, alles gebeurt op uw apparaat, in de browser: het document wordt nooit verzonden. De tool is gratis en werkt niet met een al met een wachtwoord beveiligd bestand — u moet het eerst ontgrendelen.',
      },
      {
        q: 'Waarom heeft het zwartgelakte document geen selecteerbare tekst meer?',
        a: 'Omdat het zwartlakken van VellumPDF geen rechthoek plaatst: elke pagina die een zone bevat, wordt omgezet in een afbeelding, de zones worden zwart gemaakt over deze afbeelding, en vervolgens wordt de pagina door de afbeelding vervangen. De oorspronkelijke tekst van deze pagina’s bestaat dus niet meer in het geproduceerde bestand. Dit is een bewuste afweging: alle tekst van een zwartgelakte pagina wordt afbeelding; de andere pagina’s behouden hun tekst, tenzij u “Alle pagina’s omzetten in afbeeldingen” aanvinkt. Hebt u een doorzoekbaar document nodig, laat het resultaat dan door de tekstherkenning gaan.',
      },
      {
        q: 'Kan een gescand document worden zwartgelakt?',
        a: 'Ja, en dat is zelfs het eenvoudigste geval, aangezien de methode al met de afbeelding van de pagina werkt. De automatische standaarddetectie heeft echter een tekstlaag nodig: in een onbewerkte scan vindt ze niets. Laat het document eerst door de tekstherkenning gaan, of teken de zones handmatig.',
      },
      {
        q: 'Hoe controleer ik of het zwartlakken goed heeft gewerkt?',
        a: 'Open het geproduceerde bestand en zoek de verwijderde term met de zoekfunctie van uw lezer. Levert dit geen enkel resultaat op, dan staat de tekst niet meer in het bestand. Dit is precies de test waarop een zwart vlak faalt: het woord blijft eronder doorzoekbaar.',
      },
      {
        q: 'Hoe kan ik een PDF zwartlakken zonder Adobe Acrobat?',
        a: 'VellumPDF is niet afhankelijk van enig programma, ook niet van Acrobat: het zwartlakken wordt volledig getekend en berekend in de browser, met interne bibliotheken van de site, zonder een beroep te doen op een externe dienst of installatie.',
      },
    ],
    vi: [
      {
        q: 'Văn bản đã bôi đen bằng VellumPDF có thể khôi phục lại bằng cách sao chép - dán không?',
        a: 'Không. Khác với việc chỉ đặt một hình chữ nhật đen đơn thuần đè lên văn bản — mà nội dung vẫn có thể sao chép được —, VellumPDF thực sự xóa bỏ đoạn đã bôi đen khỏi tệp được tạo ra. Bạn có thể tự kiểm tra: sao chép - dán trên vùng đã che sẽ không còn trả về gì nữa.',
      },
      {
        q: 'Làm thế nào để bôi đen một đoạn trong PDF?',
        a: 'Mở tài liệu, vẽ một hình chữ nhật lên mỗi vùng cần che trực tiếp trên bản xem trước của trang, rồi xác nhận: nội dung bị che sẽ bị xóa khỏi tệp trước khi tạo PDF cuối cùng.',
      },
      {
        q: 'Việc bôi đen theo mẫu có tự động phát hiện được mọi thứ không?',
        a: 'Không. Các vùng được đề xuất — IBAN, số AVS (bảo hiểm xã hội Thụy Sĩ), địa chỉ email, số điện thoại, ngày tháng, số tiền, văn bản tự do hoặc biểu thức chính quy — chỉ là gợi ý để bạn xem lại trên bản xem trước: không có gì bị che cho đến khi bạn nhấp vào « Bôi đen và tải xuống ». Bạn có thể xóa từng vùng riêng lẻ hoặc xóa tất cả các vùng được đề xuất cùng lúc, và tự thêm vùng bằng tay. Một tài liệu đã quét mà không có lớp văn bản cần phải qua công cụ OCR trước.',
      },
      {
        q: 'Việc bôi đen có diễn ra trực tuyến, với việc gửi tệp lên máy chủ không?',
        a: 'Không, mọi thứ diễn ra trên thiết bị của bạn, trong trình duyệt: tài liệu không bao giờ được tải lên. Công cụ này miễn phí và không hoạt động với tệp đã được bảo vệ bằng mật khẩu — bạn cần mở khóa tệp đó trước.',
      },
      {
        q: 'Tại sao tài liệu đã bôi đen không còn văn bản nào có thể chọn được nữa?',
        a: 'Bởi vì việc bôi đen của VellumPDF không chỉ đặt một hình chữ nhật lên trên: mỗi trang có một vùng cần che sẽ được chuyển thành hình ảnh, các vùng đó được tô đen trên hình ảnh này, rồi trang được thay thế bằng hình ảnh đó. Văn bản gốc của các trang này vì vậy không còn tồn tại trong tệp được tạo ra. Đây là sự đánh đổi có chủ ý: toàn bộ văn bản của một trang đã bôi đen trở thành hình ảnh; các trang khác vẫn giữ văn bản, trừ khi bạn tích chọn « Chuyển tất cả các trang thành hình ảnh ». Nếu bạn cần một tài liệu có thể tìm kiếm được, hãy đưa kết quả qua công cụ nhận dạng ký tự.',
      },
      {
        q: 'Có thể bôi đen một tài liệu đã quét không?',
        a: 'Có, và đây thậm chí là trường hợp đơn giản nhất, vì phương pháp này vốn đã làm việc trên hình ảnh của trang. Ngược lại, việc phát hiện tự động theo mẫu cần có một lớp văn bản: trên một bản quét thô, nó sẽ không tìm thấy gì cả. Hãy đưa tài liệu qua công cụ nhận dạng ký tự trước, hoặc tự vẽ các vùng bằng tay.',
      },
      {
        q: 'Làm thế nào để kiểm tra xem việc bôi đen đã thành công hay chưa?',
        a: 'Mở tệp được tạo ra và tìm từ đã bị xóa bằng chức năng tìm kiếm của trình đọc của bạn. Nếu không có kết quả nào, nghĩa là văn bản đó không còn trong tệp nữa. Đây chính là phép thử mà một hình chữ nhật đen sẽ thất bại ngay lập tức: từ đó vẫn có thể tìm thấy được ở bên dưới.',
      },
      {
        q: 'Làm thế nào để bôi đen một PDF mà không cần Adobe Acrobat?',
        a: 'VellumPDF không phụ thuộc vào bất kỳ phần mềm nào, kể cả Acrobat: việc bôi đen được vẽ và tính toán hoàn toàn trong trình duyệt, dựa trên các thư viện nội bộ của trang web, không cần gọi đến dịch vụ bên ngoài hay cài đặt gì cả.',
      },
    ],
  },

  proteger: {
    fr: [
      {
        q: 'Quel niveau de chiffrement VellumPDF utilise-t-il pour protéger un PDF ?',
        a: 'VellumPDF chiffre le document avec un mot de passe selon le standard AES-256, une méthode de chiffrement robuste et largement utilisée. Un indicateur affiche en temps réel la robustesse du mot de passe choisi pendant la saisie.',
      },
      {
        q: 'Le mot de passe et le document sont-ils envoyés à un serveur ?',
        a: 'Non, le chiffrement est calculé directement dans votre navigateur : ni le fichier ni le mot de passe ne quittent votre appareil. C’est gratuit et sans compte à créer.',
      },
      {
        q: 'Que se passe-t-il si j’oublie le mot de passe défini avec VellumPDF ?',
        a: 'Le fichier protégé ne s’ouvre plus sans ce mot de passe, et comme VellumPDF n’en conserve aucune copie, il n’existe aucun moyen de le retrouver après coup. Notez-le soigneusement avant de fermer l’onglet.',
      },
          {
        q: 'Le mot de passe posé par VellumPDF empêche-t-il aussi l’impression ou la copie du contenu, une fois le document ouvert ?',
        a: 'Oui, si vous le demandez. Par défaut, un seul mot de passe sert à l’ouverture et donne tous les droits. La section « Restreindre les droits » ajoute un « Mot de passe de propriétaire » distinct et six réglages : « Impression » (autorisée, basse qualité ou interdite), « Copie du texte et des images », « Modification du contenu », « Commentaires », « Remplissage des formulaires » et « Assemblage des pages ». Les lecteurs qui respectent la norme, comme Acrobat, appliquent ces droits, mais certains logiciels les ignorent : seul le mot de passe d’ouverture protège vraiment le contenu.',
      },
      {
        q: 'Comment la robustesse du mot de passe affichée pendant la saisie est-elle calculée ?',
        a: 'Un indicateur local classe le mot de passe en trois niveaux, sans jamais le transmettre où que ce soit : faible en dessous de 8 caractères, correct au-delà, solide à partir de 12 caractères combinant au moins une lettre et un chiffre. C’est une estimation grossière de la longueur et de la variété des caractères, pas un calcul de résistance réelle au cassage.',
      },
      {
        q: 'Pourquoi un mot de passe commençant par un tiret est-il refusé ?',
        a: 'Le moteur de chiffrement embarqué n’accepte les mots de passe que sous une forme où un mot de passe débutant par « - » serait pris pour une option de commande plutôt que pour un mot de passe, ce qui ferait échouer l’opération de façon confuse. VellumPDF détecte ce cas avant de lancer le chiffrement et refuse proprement ce mot de passe plutôt que de laisser l’erreur se produire silencieusement.',
      },
      {
        q: 'Peut-on laisser le PDF s’ouvrir librement tout en interdisant l’impression ?',
        a: 'Oui : dans « Restreindre les droits », cochez « Aucun mot de passe d’ouverture », puis réglez les droits. Le document s’ouvre sans mot de passe, mais les droits retirés restent restreints dans les lecteurs qui les respectent. Si le « Mot de passe de propriétaire » reste vide, VellumPDF en tire un au hasard qui n’est affiché nulle part : conservez l’original si vous devez retoucher le document plus tard.',
      },
    ],
    de: [
      {
        q: 'Welche Verschlüsselung verwendet VellumPDF zum Schützen eines PDF?',
        a: 'VellumPDF verschlüsselt das Dokument mit einem Passwort nach dem AES-256-Standard, einem robusten und weit verbreiteten Verschlüsselungsverfahren. Eine Anzeige zeigt während der Eingabe in Echtzeit die Stärke des gewählten Passworts.',
      },
      {
        q: 'Werden Passwort und Dokument an einen Server gesendet?',
        a: 'Nein, die Verschlüsselung wird direkt in Ihrem Browser berechnet: Weder die Datei noch das Passwort verlassen Ihr Gerät. Das ist kostenlos und ohne Konto möglich.',
      },
      {
        q: 'Was passiert, wenn ich das mit VellumPDF gesetzte Passwort vergesse?',
        a: 'Die geschützte Datei lässt sich ohne dieses Passwort nicht mehr öffnen, und da VellumPDF keine Kopie davon speichert, gibt es im Nachhinein keine Möglichkeit, es wiederzufinden. Notieren Sie es sich sorgfältig, bevor Sie den Tab schliessen.',
      },
          {
        q: 'Verhindert das von VellumPDF gesetzte Passwort auch das Drucken oder Kopieren des Inhalts nach dem Öffnen?',
        a: 'Ja, wenn Sie es wünschen. Standardmässig dient ein einziges Passwort zum Öffnen und gewährt alle Rechte. Der Bereich «Rechte einschränken» fügt ein eigenes «Eigentümer-Passwort» und sechs Einstellungen hinzu: «Drucken» (erlaubt, niedrige Qualität oder verboten), «Kopieren von Text und Bildern», «Änderung des Inhalts», «Kommentare», «Ausfüllen von Formularen» und «Zusammenstellen der Seiten». Normgerechte Programme wie Acrobat beachten diese Rechte, manche Programme ignorieren sie jedoch: Nur das Passwort zum Öffnen schützt den Inhalt wirklich.',
      },
      {
        q: 'Wie wird die während der Eingabe angezeigte Passwortstärke berechnet?',
        a: 'Eine lokale Anzeige stuft das Passwort in drei Stufen ein, ohne es je zu übertragen: schwach unter 8 Zeichen, passend darüber, stark ab 12 Zeichen mit mindestens einem Buchstaben und einer Ziffer. Das ist eine grobe Schätzung von Länge und Zeichenvielfalt, keine Berechnung der tatsächlichen Widerstandsfähigkeit gegen einen Angriff.',
      },
      {
        q: 'Warum wird ein mit einem Bindestrich beginnendes Passwort abgelehnt?',
        a: 'Die eingebettete Verschlüsselungs-Engine akzeptiert Passwörter nur in einer Form, bei der ein mit «-» beginnendes Passwort als Befehlsoption statt als Passwort gelesen würde, was den Vorgang auf verwirrende Weise scheitern liesse. VellumPDF erkennt diesen Fall vor dem Verschlüsseln und weist das Passwort sauber zurück, statt den Fehler unbemerkt entstehen zu lassen.',
      },
      {
        q: 'Kann sich das PDF frei öffnen lassen und trotzdem das Drucken verbieten?',
        a: 'Ja: Kreuzen Sie unter «Rechte einschränken» das Feld «Kein Passwort zum Öffnen» an und stellen Sie dann die Rechte ein. Das Dokument öffnet sich ohne Passwort, die entzogenen Rechte bleiben in Programmen, die sie beachten, aber eingeschränkt. Bleibt das «Eigentümer-Passwort» leer, erzeugt VellumPDF ein zufälliges, das nirgends angezeigt wird: Bewahren Sie das Original auf, falls Sie das Dokument später noch bearbeiten müssen.',
      },
    ],
    it: [
      {
        q: 'Quale livello di cifratura utilizza VellumPDF per proteggere un PDF?',
        a: 'VellumPDF cifra il documento con una password secondo lo standard AES-256, un metodo di cifratura robusto e ampiamente utilizzato. Un indicatore mostra in tempo reale la robustezza della password scelta durante la digitazione.',
      },
      {
        q: 'Password e documento vengono inviati a un server?',
        a: 'No, la cifratura viene calcolata direttamente nel Suo browser: né il file né la password lasciano il Suo dispositivo. È gratuito e non richiede la creazione di un account.',
      },
      {
        q: 'Cosa succede se dimentico la password impostata con VellumPDF?',
        a: 'Il file protetto non si apre più senza tale password e, poiché VellumPDF non ne conserva alcuna copia, non esiste alcun modo per ritrovarla in seguito. La annoti con cura prima di chiudere la scheda.',
      },
          {
        q: 'La password impostata da VellumPDF impedisce anche la stampa o la copia del contenuto, una volta aperto il documento?',
        a: 'Sì, se lo desidera. Di norma un’unica password serve all’apertura e concede tutti i diritti. La sezione «Limiti i diritti» aggiunge una «Password del proprietario» distinta e sei impostazioni: «Stampa» (autorizzata, bassa qualità o vietata), «Copia del testo e delle immagini», «Modifica del contenuto», «Commenti», «Compilazione dei moduli» e «Assemblaggio delle pagine». I lettori conformi alla norma, come Acrobat, applicano questi diritti, ma alcuni programmi li ignorano: solo la password di apertura protegge davvero il contenuto.',
      },
      {
        q: 'Come viene calcolata la robustezza della password mostrata durante la digitazione?',
        a: 'Un indicatore locale classifica la password in tre livelli, senza mai trasmetterla altrove: debole sotto gli 8 caratteri, corretta oltre, robusta da 12 caratteri con almeno una lettera e una cifra. È una stima grossolana di lunghezza e varietà dei caratteri, non un calcolo della reale resistenza a un attacco.',
      },
      {
        q: 'Perché una password che inizia con un trattino viene rifiutata?',
        a: 'Il motore di cifratura integrato accetta le password solo in una forma in cui una password che inizia con «-» verrebbe letta come opzione di comando anziché come password, facendo fallire l’operazione in modo poco chiaro. VellumPDF rileva questo caso prima di avviare la cifratura e rifiuta la password in modo pulito, invece di lasciare che l’errore si presenti inosservato.',
      },
      {
        q: 'Si può lasciare che il PDF si apra liberamente vietandone però la stampa?',
        a: 'Sì: in «Limiti i diritti» selezioni «Nessuna password di apertura», poi regoli i diritti. Il documento si apre senza password, ma i diritti tolti restano limitati nei lettori che li rispettano. Se la «Password del proprietario» resta vuota, VellumPDF ne genera una a caso che non viene mostrata da nessuna parte: conservi l’originale se dovrà ritoccare il documento in seguito.',
      },
    ],
    en: [
      {
        q: 'What level of encryption does VellumPDF use to protect a PDF?',
        a: 'VellumPDF encrypts the document with a password using the AES-256 standard, a robust, widely used encryption method. An indicator shows the strength of the chosen password in real time as you type.',
      },
      {
        q: 'Are the password and document sent to a server?',
        a: 'No, encryption is computed directly in your browser: neither the file nor the password ever leaves your device. It is free and requires no account.',
      },
      {
        q: 'What happens if I forget the password I set with VellumPDF?',
        a: 'The protected file can no longer be opened without that password, and since VellumPDF keeps no copy of it, there is no way to retrieve it afterwards. Note it down carefully before closing the tab.',
      },
          {
        q: 'Does the password VellumPDF sets also prevent printing or copying the content once the document is opened?',
        a: 'Yes, if you ask it to. By default, a single password opens the file and grants every right. The “Restrict rights” section adds a separate “Owner password” and six settings: “Printing” (allowed, low quality or not allowed), “Copying text and images”, “Modifying content”, “Comments”, “Filling in forms” and “Assembling pages”. Standards-compliant readers such as Acrobat enforce these rights, but some programs ignore them: only the opening password truly protects the content.',
      },
      {
        q: 'How is the password strength shown while typing calculated?',
        a: 'A local indicator ranks the password into three levels, never transmitting it anywhere: weak under 8 characters, fair above that, strong from 12 characters combining at least one letter and one digit. This is a rough estimate of length and character variety, not a calculation of actual resistance to being cracked.',
      },
      {
        q: 'Why is a password starting with a dash rejected?',
        a: 'The embedded encryption engine only accepts passwords in a form where one starting with “-” would be read as a command option rather than a password, making the operation fail in a confusing way. VellumPDF detects this case before starting encryption and cleanly rejects the password instead of letting the error happen unnoticed.',
      },
      {
        q: 'Can the PDF open freely while printing is forbidden?',
        a: 'Yes: under “Restrict rights”, tick “No password to open”, then set the rights. The document opens without a password, but the rights you removed stay restricted in readers that honour them. If the “Owner password” is left empty, VellumPDF draws a random one that is never shown: keep the original if you will need to edit the document later.',
      },
    ],
    es: [
      {
        q: '¿Qué nivel de cifrado utiliza VellumPDF para proteger un PDF?',
        a: 'VellumPDF cifra el documento con una contraseña según el estándar AES-256, un método de cifrado robusto y ampliamente utilizado. Un indicador muestra en tiempo real la robustez de la contraseña elegida mientras la escribe.',
      },
      {
        q: '¿Se envían la contraseña y el documento a un servidor?',
        a: 'No, el cifrado se calcula directamente en su navegador: ni el archivo ni la contraseña salen de su dispositivo. Es gratuito y no requiere crear una cuenta.',
      },
      {
        q: '¿Qué ocurre si olvido la contraseña definida con VellumPDF?',
        a: 'El archivo protegido ya no se abre sin esa contraseña, y como VellumPDF no conserva ninguna copia de ella, no existe ningún medio para recuperarla después. Anótela cuidadosamente antes de cerrar la pestaña.',
      },
      {
        q: '¿La contraseña puesta por VellumPDF también impide imprimir o copiar el contenido una vez abierto el documento?',
        a: 'Sí, si usted lo pide. Por defecto, una sola contraseña sirve para abrir el archivo y da todos los derechos. La sección «Restringir los derechos» añade una «Contraseña de propietario» distinta y seis ajustes: «Impresión» (permitida, baja calidad o prohibida), «Copia del texto y las imágenes», «Modificación del contenido», «Comentarios», «Relleno de formularios» y «Composición de las páginas». Los lectores que respetan la norma, como Acrobat, aplican estos derechos, pero algunos programas los ignoran: solo la contraseña de apertura protege de verdad el contenido.',
      },
      {
        q: '¿Cómo se calcula la robustez de la contraseña mostrada mientras la escribe?',
        a: 'Un indicador local clasifica la contraseña en tres niveles, sin transmitirla nunca a ningún sitio: débil por debajo de 8 caracteres, correcta por encima, sólida a partir de 12 caracteres combinando al menos una letra y una cifra. Es una estimación aproximada de la longitud y la variedad de caracteres, no un cálculo de la resistencia real ante un intento de descifrado.',
      },
      {
        q: '¿Por qué se rechaza una contraseña que empieza con un guion?',
        a: 'El motor de cifrado integrado solo acepta contraseñas en una forma en la que una contraseña que empieza con «-» se interpretaría como una opción de comando en lugar de como una contraseña, lo que haría fallar la operación de forma confusa. VellumPDF detecta este caso antes de iniciar el cifrado y rechaza correctamente esa contraseña en lugar de dejar que el error se produzca silenciosamente.',
      },
      {
        q: '¿Se puede dejar que el PDF se abra libremente y prohibir la impresión?',
        a: 'Sí: en «Restringir los derechos», marque «Sin contraseña de apertura» y luego ajuste los derechos. El documento se abre sin contraseña, pero los derechos retirados siguen restringidos en los lectores que los respetan. Si la «Contraseña de propietario» queda vacía, VellumPDF genera una al azar que no se muestra en ningún sitio: conserve el original si tendrá que retocar el documento más adelante.',
      },
    ],
    pt: [
      {
        q: 'Que nível de criptografia o VellumPDF usa para proteger um PDF?',
        a: 'O VellumPDF criptografa o documento com uma senha segundo o padrão AES-256, um método de criptografia robusto e amplamente usado. Um indicador mostra em tempo real a força da senha escolhida enquanto você a digita.',
      },
      {
        q: 'A senha e o documento são enviados a um servidor?',
        a: 'Não, a criptografia é calculada diretamente no seu navegador: nem o arquivo nem a senha saem do seu dispositivo. É gratuito e não exige criar uma conta.',
      },
      {
        q: 'O que acontece se eu esquecer a senha definida com o VellumPDF?',
        a: 'O arquivo protegido não abre mais sem essa senha, e como o VellumPDF não guarda nenhuma cópia dela, não existe nenhum meio de recuperá-la depois. Anote-a com cuidado antes de fechar a aba.',
      },
      {
        q: 'A senha colocada pelo VellumPDF também impede imprimir ou copiar o conteúdo depois que o documento é aberto?',
        a: 'Sim, se você pedir. Por padrão, uma única senha serve para abrir o arquivo e dá todos os direitos. A seção «Restringir os direitos» acrescenta uma «Senha de proprietário» distinta e seis ajustes: «Impressão» (permitida, baixa qualidade ou proibida), «Cópia do texto e das imagens», «Modificação do conteúdo», «Comentários», «Preenchimento de formulários» e «Montagem das páginas». Os leitores que respeitam a norma, como o Acrobat, aplicam esses direitos, mas alguns programas os ignoram: só a senha de abertura protege de fato o conteúdo.',
      },
      {
        q: 'Como é calculada a força da senha exibida enquanto você digita?',
        a: 'Um indicador local classifica a senha em três níveis, sem nunca transmiti-la a lugar nenhum: fraca abaixo de 8 caracteres, razoável acima disso, forte a partir de 12 caracteres combinando pelo menos uma letra e um número. É uma estimativa aproximada do comprimento e da variedade de caracteres, não um cálculo da resistência real a uma tentativa de quebra.',
      },
      {
        q: 'Por que uma senha que começa com hífen é recusada?',
        a: 'O motor de criptografia integrado só aceita senhas em uma forma na qual uma senha começando com «-» seria interpretada como uma opção de comando em vez de uma senha, o que faria a operação falhar de forma confusa. O VellumPDF detecta esse caso antes de iniciar a criptografia e recusa essa senha de forma clara, em vez de deixar o erro acontecer silenciosamente.',
      },
      {
        q: 'É possível deixar o PDF abrir livremente e proibir a impressão?',
        a: 'Sim: em «Restringir os direitos», marque «Sem senha de abertura» e depois ajuste os direitos. O documento abre sem senha, mas os direitos retirados continuam restritos nos leitores que os respeitam. Se a «Senha de proprietário» ficar vazia, o VellumPDF gera uma ao acaso que não é exibida em lugar nenhum: guarde o original se precisar retocar o documento mais tarde.',
      },
    ],
    hi: [
      {
        q: 'PDF को सुरक्षित करने के लिए VellumPDF कौन-सा एन्क्रिप्शन स्तर इस्तेमाल करता है?',
        a: 'VellumPDF दस्तावेज़ को AES-256 मानक के पासवर्ड से एन्क्रिप्ट करता है, जो एक मज़बूत और व्यापक रूप से इस्तेमाल होने वाली एन्क्रिप्शन विधि है। एक सूचक लिखते समय चुने गए पासवर्ड की मज़बूती तुरंत दिखाता है।',
      },
      {
        q: 'क्या पासवर्ड और दस्तावेज़ किसी सर्वर को भेजे जाते हैं?',
        a: 'नहीं, एन्क्रिप्शन सीधे आपके ब्राउज़र में निकाला जाता है: न फ़ाइल, न पासवर्ड आपका डिवाइस छोड़ते हैं। यह मुफ़्त है और खाता बनाने की ज़रूरत नहीं।',
      },
      {
        q: 'अगर मैं VellumPDF में तय किया पासवर्ड भूल जाऊँ तो क्या होता है?',
        a: 'सुरक्षित फ़ाइल उस पासवर्ड के बिना नहीं खुलती, और चूँकि VellumPDF उसकी कोई प्रति नहीं रखता, बाद में उसे वापस पाने का कोई तरीक़ा नहीं। टैब बंद करने से पहले उसे ध्यान से लिख लें।',
      },
      {
        q: 'क्या VellumPDF का लगाया पासवर्ड दस्तावेज़ खुलने के बाद उसकी सामग्री का प्रिंट या कॉपी भी रोकता है?',
        a: 'हाँ, अगर आप माँगें। डिफ़ॉल्ट रूप से एक ही पासवर्ड खोलने के लिए होता है और सारे अधिकार देता है। “अधिकार सीमित करें” खंड एक अलग “मालिक का पासवर्ड” और छह सेटिंग जोड़ता है: “प्रिंट” (अनुमत, कम गुणवत्ता या मना), “टेक्स्ट और इमेज की कॉपी”, “सामग्री में बदलाव”, “टिप्पणियाँ”, “फ़ॉर्म भरना” और “पृष्ठ जोड़ना”। मानक का पालन करने वाले रीडर, जैसे Acrobat, ये अधिकार लागू करते हैं, पर कुछ सॉफ़्टवेयर उन्हें अनदेखा करते हैं: सिर्फ़ खोलने का पासवर्ड ही सामग्री की सचमुच रक्षा करता है।',
      },
      {
        q: 'लिखते समय दिखने वाली पासवर्ड की मज़बूती कैसे निकाली जाती है?',
        a: 'एक स्थानीय सूचक पासवर्ड को तीन स्तरों में बाँटता है, उसे कहीं भेजे बिना: 8 अक्षरों से कम पर कमज़ोर, उससे ऊपर ठीक-ठाक, और 12 अक्षरों से सुदृढ़ जिनमें कम-से-कम एक अक्षर और एक अंक हो। यह लंबाई और अक्षरों की विविधता का मोटा अनुमान है, तोड़े जाने के प्रति असली प्रतिरोध की गणना नहीं।',
      },
      {
        q: 'हाइफ़न से शुरू होने वाला पासवर्ड क्यों नकार दिया जाता है?',
        a: 'जुड़ा हुआ एन्क्रिप्शन इंजन पासवर्ड ऐसे रूप में ही लेता है जहाँ “-” से शुरू होने वाला पासवर्ड कमांड के विकल्प की तरह समझ लिया जाता, पासवर्ड की तरह नहीं, जिससे क्रिया भ्रमित करने वाले ढंग से विफल होती। VellumPDF यह स्थिति एन्क्रिप्शन शुरू होने से पहले पकड़ता है और त्रुटि के चुपचाप होने के बजाय उस पासवर्ड को साफ़-साफ़ नकार देता है।',
      },
      {
        q: 'क्या PDF को खुलकर खुलने दिया जा सकता है पर प्रिंट मना किया जा सकता है?',
        a: 'हाँ: “अधिकार सीमित करें” में “खोलने का कोई पासवर्ड नहीं” पर निशान लगाएँ, फिर अधिकार तय करें। दस्तावेज़ बिना पासवर्ड खुलता है, पर हटाए गए अधिकार उन रीडर में सीमित रहते हैं जो उनका पालन करते हैं। अगर “मालिक का पासवर्ड” ख़ाली रहे तो VellumPDF एक यादृच्छिक पासवर्ड बनाता है जो कहीं नहीं दिखता: अगर आपको दस्तावेज़ बाद में दोबारा छेड़ना हो तो मूल प्रति रखें।',
      },
    ],
    ar: [
      {
        q: 'أي مستوى من التشفير يستخدمه VellumPDF لحماية ملف PDF؟',
        a: 'يشفّر VellumPDF المستند بكلمة مرور وفق معيار AES-256، وهو أسلوب تشفير متين وواسع الاستخدام. ويعرض مؤشر في الوقت الفعلي متانة كلمة المرور المختارة أثناء الكتابة.',
      },
      {
        q: 'هل تُرسل كلمة المرور والمستند إلى خادم؟',
        a: 'لا، يُحسب التشفير مباشرة داخل متصفحك: لا الملف ولا كلمة المرور يغادران جهازك. وهو مجاني وبلا حساب يجب إنشاؤه.',
      },
      {
        q: 'ماذا يحدث إذا نسيت كلمة المرور التي حددتها بـVellumPDF؟',
        a: 'لا يُفتح الملف المحمي من دون هذه الكلمة، ولأن VellumPDF لا يحتفظ بأي نسخة منها، فلا توجد أي وسيلة لاسترجاعها بعد ذلك. دوّنها بعناية قبل إغلاق علامة التبويب.',
      },
      {
        q: 'هل تمنع كلمة المرور التي يضعها VellumPDF أيضًا طباعة المحتوى أو نسخه بعد فتح المستند؟',
        a: 'نعم، إذا طلبت ذلك. فافتراضيًا، تُستخدم كلمة مرور واحدة للفتح وتمنح كل الحقوق. ويضيف القسم «تقييد الحقوق» «كلمة مرور المالك» مستقلة وستة ضبطات: «الطباعة» (مسموحة أو بجودة منخفضة أو ممنوعة)، و«نسخ النص والصور»، و«تعديل المحتوى»، و«التعليقات»، و«تعبئة النماذج»، و«تجميع الصفحات». وتطبّق القارئات التي تحترم المعيار، مثل Acrobat، هذه الحقوق، لكن بعض البرامج تتجاهلها: وكلمة مرور الفتح وحدها تحمي المحتوى فعلًا.',
      },
      {
        q: 'كيف تُحسب متانة كلمة المرور المعروضة أثناء الكتابة؟',
        a: 'يصنّف مؤشر محلي كلمة المرور في ثلاثة مستويات، دون أن يرسلها إلى أي مكان: ضعيفة تحت 8 أحرف، ومقبولة فوق ذلك، وقوية ابتداءً من 12 حرفًا تجمع حرفًا ورقمًا على الأقل. وهو تقدير تقريبي لطول الأحرف وتنوعها، لا حساب لمقاومة فعلية للكسر.',
      },
      {
        q: 'لماذا تُرفض كلمة مرور تبدأ بشرطة؟',
        a: 'لا يقبل محرك التشفير المضمَّن كلمات المرور إلا بصيغة قد تُعدّ فيها كلمة مرور تبدأ بـ«-» خيار أمر بدل كلمة مرور، فتفشل العملية بشكل مربك. ويرصد VellumPDF هذه الحالة قبل بدء التشفير ويرفض كلمة المرور هذه بلباقة بدل ترك الخطأ يقع بصمت.',
      },
      {
        q: 'هل يمكن ترك ملف PDF يُفتح بحرية مع منع الطباعة؟',
        a: 'نعم: في «تقييد الحقوق»، حدّد «بدون كلمة مرور للفتح»، ثم اضبط الحقوق. يُفتح المستند دون كلمة مرور، لكن الحقوق المسحوبة تبقى مقيَّدة في القارئات التي تحترمها. وإذا بقيت «كلمة مرور المالك» فارغة، ولّد VellumPDF واحدة عشوائية لا تُعرض في أي مكان: فاحتفظ بالأصل إذا لزم تعديل المستند لاحقًا.',
      },
    ],
    th: [
      {
        q: 'VellumPDF ใช้การเข้ารหัสระดับใดเพื่อป้องกัน PDF',
        a: 'VellumPDF เข้ารหัสเอกสารด้วยรหัสผ่านตามมาตรฐาน AES-256 ซึ่งเป็นวิธีเข้ารหัสที่แข็งแรงและใช้กันอย่างกว้างขวาง ตัวบอกแสดงความแข็งแรงของรหัสผ่านที่เลือกแบบเรียลไทม์ขณะพิมพ์',
      },
      {
        q: 'รหัสผ่านและเอกสารถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ การเข้ารหัสคำนวณโดยตรงในเบราว์เซอร์ของคุณ ทั้งไฟล์และรหัสผ่านไม่ออกจากอุปกรณ์ ฟรีและไม่ต้องสร้างบัญชี',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากฉันลืมรหัสผ่านที่ตั้งด้วย VellumPDF',
        a: 'ไฟล์ที่ป้องกันจะเปิดไม่ได้หากไม่มีรหัสผ่านนี้ และเนื่องจาก VellumPDF ไม่เก็บสำเนาไว้ จึงไม่มีทางกู้คืนภายหลัง โปรดจดไว้ให้ดีก่อนปิดแท็บ',
      },
      {
        q: 'รหัสผ่านที่ตั้งด้วย VellumPDF ป้องกันการพิมพ์หรือการคัดลอกเนื้อหาด้วยหรือไม่ เมื่อเปิดเอกสารแล้ว',
        a: 'ใช่ หากคุณขอ ตามค่าเริ่มต้น รหัสผ่านเดียวใช้สำหรับเปิดไฟล์และให้สิทธิ์ทั้งหมด ส่วน “จำกัดสิทธิ์” เพิ่ม “รหัสผ่านเจ้าของ” แยกต่างหากและการตั้งค่าหกอย่าง ได้แก่ “การพิมพ์” (อนุญาต คุณภาพต่ำ หรือห้าม) “การคัดลอกข้อความและรูปภาพ” “การแก้ไขเนื้อหา” “ความคิดเห็น” “การกรอกแบบฟอร์ม” และ “การประกอบหน้า” โปรแกรมอ่านที่ปฏิบัติตามมาตรฐาน เช่น Acrobat ใช้สิทธิ์เหล่านี้ แต่ซอฟต์แวร์บางตัวไม่สนใจ มีเพียงรหัสผ่านสำหรับเปิดไฟล์เท่านั้นที่ป้องกันเนื้อหาได้จริง',
      },
      {
        q: 'ความแข็งแรงของรหัสผ่านที่แสดงขณะพิมพ์คำนวณอย่างไร',
        a: 'ตัวบอกในเครื่องจัดรหัสผ่านเป็นสามระดับ โดยไม่ส่งไปที่ไหนเลย อ่อนหากสั้นกว่า 8 ตัวอักษร พอใช้หากยาวกว่านั้น และแข็งแรงตั้งแต่ 12 ตัวอักษรที่มีทั้งตัวอักษรและตัวเลขอย่างน้อยอย่างละหนึ่งตัว เป็นการประมาณหยาบจากความยาวและความหลากหลายของอักขระ ไม่ใช่การคำนวณความทนทานต่อการถอดรหัสจริง',
      },
      {
        q: 'ทำไมรหัสผ่านที่ขึ้นต้นด้วยขีดกลางจึงถูกปฏิเสธ',
        a: 'เอนจินเข้ารหัสในตัวรับรหัสผ่านเฉพาะในรูปแบบที่รหัสผ่านขึ้นต้นด้วย “-” จะถูกตีความเป็นตัวเลือกของคำสั่งแทนที่จะเป็นรหัสผ่าน ซึ่งทำให้การดำเนินการล้มเหลวอย่างสับสน VellumPDF ตรวจพบกรณีนี้ก่อนเริ่มเข้ารหัส และปฏิเสธรหัสผ่านนี้อย่างเรียบร้อย แทนที่จะปล่อยให้เกิดข้อผิดพลาดอย่างเงียบ ๆ',
      },
      {
        q: 'ให้ PDF เปิดได้อย่างอิสระ แต่ห้ามพิมพ์ได้หรือไม่',
        a: 'ได้ ใน “จำกัดสิทธิ์” เลือก “ไม่มีรหัสผ่านสำหรับเปิดไฟล์” แล้วตั้งสิทธิ์ เอกสารเปิดได้โดยไม่ต้องใช้รหัสผ่าน แต่สิทธิ์ที่ถูกนำออกยังถูกจำกัดในโปรแกรมอ่านที่ปฏิบัติตามมาตรฐาน หาก “รหัสผ่านเจ้าของ” เว้นว่างไว้ VellumPDF จะสุ่มขึ้นหนึ่งรหัสซึ่งไม่แสดงที่ไหนเลย โปรดเก็บต้นฉบับไว้หากต้องแก้ไขเอกสารภายหลัง',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、PDFを保護するために、どの水準の暗号化を使いますか？',
        a: 'VellumPDFは、パスワードを使って、ドキュメントを、堅牢で広く使われている暗号化方式であるAES-256の標準で暗号化します。入力している間に、選んだパスワードの強さが、リアルタイムで表示されます。',
      },
      {
        q: 'パスワードとドキュメントは、サーバーに送られますか？',
        a: 'いいえ。暗号化は、お使いのブラウザー内で直接計算されます。ファイルもパスワードも、デバイスの外に出ません。無料で、アカウントの作成も不要です。',
      },
      {
        q: 'VellumPDFで設定したパスワードを忘れると、どうなりますか？',
        a: '保護されたファイルは、そのパスワードがなければ、もう開きません。VellumPDFは、その写しを保管していないので、あとから取り戻す方法は、一切ありません。タブを閉じる前に、慎重に控えてください。',
      },
      {
        q: 'VellumPDFで設定したパスワードは、ドキュメントを開いたあとの、印刷やコピーも防ぎますか？',
        a: '求めれば、防げます。既定では、1つのパスワードがファイルを開くためのもので、すべての権利を与えます。「権限を制限」のセクションは、別の「所有者パスワード」と、6つの設定を加えます。「印刷」（許可、低画質、禁止）、「テキストと画像のコピー」、「内容の変更」、「コメント」、「フォームへの入力」、「ページの組み替え」です。Acrobatのような、規格を守るビューアーは、これらの権利を適用しますが、一部のソフトは無視します。内容を実際に守るのは、開くためのパスワードだけです。',
      },
      {
        q: '入力している間に表示される、パスワードの強さは、どうやって計算されますか？',
        a: 'ローカルのインジケーターが、パスワードを、どこにも送らずに、3つの段階に分類します。8文字未満は弱い、それ以上はまずまず、12文字以上で、少なくとも文字と数字を1つずつ含めば強い、です。これは、長さと文字の種類にもとづく大まかな推定であり、実際に破られにくいかどうかを計算したものではありません。',
      },
      {
        q: 'ハイフンで始まるパスワードが、拒否されるのはなぜですか？',
        a: '内蔵の暗号化エンジンは、「-」で始まるパスワードが、パスワードではなくコマンドのオプションとして解釈されてしまう形式でしか、パスワードを受け付けません。そうなると、操作が、わけのわからない形で失敗します。VellumPDFは、暗号化を始める前にこのケースを検出し、エラーが黙って起きるのに任せるのではなく、そのパスワードを、はっきりと拒否します。',
      },
      {
        q: 'PDFを自由に開けるままにして、印刷だけを禁止できますか？',
        a: 'はい。「権限を制限」で、「開くためのパスワードなし」にチェックを入れてから、権利を調整します。ドキュメントはパスワードなしで開けますが、外した権利は、それを守るビューアーでは、制限されたままになります。「所有者パスワード」を空欄にすると、VellumPDFが、どこにも表示されないランダムなものを生成します。あとでドキュメントを手直しする必要があるなら、元のファイルを保管してください。',
      },
    ],
    uk: [
      {
        q: 'Який рівень шифрування VellumPDF використовує для захисту PDF?',
        a: 'VellumPDF шифрує документ паролем за стандартом AES-256, надійним і широко використовуваним методом шифрування. Індикатор у реальному часі показує надійність обраного пароля під час введення.',
      },
      {
        q: 'Чи пароль і документ надсилаються на сервер?',
        a: 'Ні, шифрування обчислюється безпосередньо у Вашому браузері: ні файл, ні пароль не залишають Вашого пристрою. Це безкоштовно й без облікового запису.',
      },
      {
        q: 'Що буде, якщо я забуду пароль, заданий за допомогою VellumPDF?',
        a: 'Захищений файл більше не відкривається без цього пароля, а оскільки VellumPDF не зберігає жодної його копії, згодом відновити його неможливо. Ретельно запишіть його, перш ніж закрити вкладку.',
      },
      {
        q: 'Чи пароль, поставлений VellumPDF, також перешкоджає друку чи копіюванню вмісту після відкриття документа?',
        a: 'Так, якщо Ви цього попросите. За замовчуванням один пароль слугує для відкриття й дає всі права. Розділ «Обмежити права» додає окремий «Пароль власника» та шість налаштувань: «Друк» (дозволено, низька якість чи заборонено), «Копіювання тексту та зображень», «Зміна вмісту», «Коментарі», «Заповнення форм» і «Складання сторінок». Переглядачі, що дотримуються стандарту, як-от Acrobat, застосовують ці права, але деякі програми їх ігнорують: справжній захист вмісту дає лише пароль для відкриття.',
      },
      {
        q: 'Як обчислюється надійність пароля, що показується під час введення?',
        a: 'Локальний індикатор поділяє пароль на три рівні, ніколи нікуди його не передаючи: слабкий нижче 8 символів, прийнятний вище, надійний від 12 символів, що поєднують принаймні одну літеру й одну цифру. Це груба оцінка довжини та різноманітності символів, а не обчислення справжньої стійкості до злому.',
      },
      {
        q: 'Чому пароль, що починається з дефіса, відхиляється?',
        a: 'Вбудований рушій шифрування приймає паролі лише в такій формі, де пароль, що починається з «-», сприймався б як параметр команди, а не як пароль, що призвело б до плутаної невдачі операції. VellumPDF виявляє цей випадок перед запуском шифрування й чисто відхиляє такий пароль, а не дозволяє помилці виникнути мовчки.',
      },
      {
        q: 'Чи можна дозволити PDF відкриватися вільно, заборонивши друк?',
        a: 'Так: у «Обмежити права» позначте «Без пароля для відкриття», а потім налаштуйте права. Документ відкривається без пароля, але зняті права залишаються обмеженими в переглядачах, які їх дотримуються. Якщо «Пароль власника» залишити порожнім, VellumPDF створює випадковий, який ніде не показується: збережіть оригінал, якщо Вам доведеться згодом доопрацьовувати документ.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 PDF를 보호하기 위해 어떤 수준의 암호화를 사용하나요?',
        a: 'VellumPDF는 견고하고 널리 쓰이는 암호화 방식인 AES-256 표준으로 문서를 비밀번호와 함께 암호화합니다. 입력하는 동안 선택한 비밀번호의 강도가 표시기에 실시간으로 나타납니다.',
      },
      {
        q: '비밀번호와 문서가 서버로 전송되나요?',
        a: '아니요, 암호화는 브라우저에서 바로 계산됩니다. 파일도 비밀번호도 기기 밖으로 나가지 않습니다. 무료이며 계정을 만들 필요가 없습니다.',
      },
      {
        q: 'VellumPDF로 정한 비밀번호를 잊어버리면 어떻게 되나요?',
        a: '보호된 파일은 그 비밀번호 없이는 더 이상 열리지 않으며, VellumPDF는 비밀번호의 사본을 보관하지 않으므로 나중에 복구할 방법이 없습니다. 탭을 닫기 전에 비밀번호를 신중히 적어 두세요.',
      },
      {
        q: 'VellumPDF가 설정한 비밀번호는 문서가 열린 뒤에도 인쇄나 내용 복사를 막나요?',
        a: '요청하면 그렇게 합니다. 기본적으로 비밀번호 하나로 파일을 열 수 있고 모든 권한이 주어집니다. 「권한 제한」 섹션에서는 별도의 「소유자 비밀번호」와 여섯 가지 설정을 추가합니다: 「인쇄」(허용, 저화질만, 금지), 「텍스트와 이미지 복사」, 「콘텐츠 수정」, 「댓글」, 「양식 작성」, 「페이지 구성」입니다. Acrobat처럼 표준을 따르는 뷰어는 이 권한을 적용하지만 일부 프로그램은 이를 무시합니다. 콘텐츠를 실제로 보호하는 것은 열기 비밀번호뿐입니다.',
      },
      {
        q: '입력하는 동안 표시되는 비밀번호 강도는 어떻게 계산되나요?',
        a: '로컬 표시기가 비밀번호를 세 단계로 분류하며, 비밀번호를 어디로도 전송하지 않습니다. 8자 미만이면 약함, 그 이상이면 보통, 12자 이상이며 글자와 숫자를 하나 이상 섞으면 강함입니다. 길이와 문자 다양성에 대한 대략적인 추정이며, 무차별 대입 공격에 대한 실제 저항력을 계산한 것은 아닙니다.',
      },
      {
        q: '하이픈으로 시작하는 비밀번호는 왜 거부되나요?',
        a: '내장된 암호화 엔진은 「-」로 시작하는 비밀번호가 비밀번호가 아니라 명령 옵션으로 해석될 수 있는 형태로는 받지 않으며, 그러면 작업이 알기 어려운 방식으로 실패합니다. VellumPDF는 암호화를 시작하기 전에 이런 경우를 감지하여, 오류가 조용히 발생하게 두지 않고 그 비밀번호를 분명하게 거부합니다.',
      },
      {
        q: 'PDF가 자유롭게 열리게 하면서 인쇄만 금지할 수 있나요?',
        a: '네. 「권한 제한」에서 「열기 비밀번호 없음」을 선택한 다음 권한을 조정하세요. 문서는 비밀번호 없이 열리지만, 제거한 권한은 이를 따르는 뷰어에서 계속 제한됩니다. 「소유자 비밀번호」를 비워 두면 VellumPDF가 어디에도 표시되지 않는 무작위 비밀번호를 만듭니다. 나중에 문서를 다시 손봐야 한다면 원본을 보관하세요.',
      },
    ],
    ru: [
      {
        q: 'Какой уровень шифрования использует VellumPDF для защиты PDF?',
        a: 'VellumPDF шифрует документ паролем по стандарту AES-256 — надёжному и широко используемому методу шифрования. Индикатор в реальном времени показывает надёжность выбранного пароля во время ввода.',
      },
      {
        q: 'Отправляются ли пароль и документ на сервер?',
        a: 'Нет, шифрование вычисляется прямо в вашем браузере: ни файл, ни пароль не покидают ваше устройство. Это бесплатно и без аккаунта.',
      },
      {
        q: 'Что будет, если я забуду пароль, заданный в VellumPDF?',
        a: 'Защищённый файл больше не открывается без этого пароля, а поскольку VellumPDF не хранит его копии, восстановить его потом невозможно. Аккуратно запишите его, прежде чем закрыть вкладку.',
      },
      {
        q: 'Мешает ли пароль, заданный VellumPDF, ещё и печати или копированию содержимого, когда документ уже открыт?',
        a: 'Да, если вы этого захотите. По умолчанию один пароль служит для открытия и даёт все права. Раздел «Ограничить права» добавляет отдельный «Пароль владельца» и шесть настроек: «Печать» (разрешена, низкое качество или запрещена), «Копирование текста и изображений», «Изменение содержимого», «Комментарии», «Заполнение форм» и «Сборка страниц». Программы, соблюдающие стандарт, например Acrobat, применяют эти права, но некоторые программы их игнорируют: по-настоящему содержимое защищает только пароль на открытие.',
      },
      {
        q: 'Как вычисляется надёжность пароля, показываемая во время ввода?',
        a: 'Локальный индикатор относит пароль к одному из трёх уровней, ни разу никуда его не передавая: слабый — меньше 8 символов, приемлемый — больше, надёжный — от 12 символов, содержащих хотя бы одну букву и одну цифру. Это грубая оценка длины и разнообразия символов, а не расчёт реальной стойкости ко взлому.',
      },
      {
        q: 'Почему пароль, начинающийся с дефиса, отклоняется?',
        a: 'Встроенный движок шифрования принимает пароли только в такой форме, при которой пароль, начинающийся с «-», был бы принят за параметр команды, а не за пароль, из-за чего операция завершилась бы с непонятной ошибкой. VellumPDF обнаруживает этот случай до запуска шифрования и корректно отклоняет такой пароль, а не позволяет ошибке произойти молча.',
      },
      {
        q: 'Можно ли позволить PDF открываться свободно, запретив при этом печать?',
        a: 'Да: в «Ограничить права» отметьте «Без пароля на открытие», затем настройте права. Документ открывается без пароля, но снятые права остаются ограниченными в программах, которые их соблюдают. Если «Пароль владельца» остаётся пустым, VellumPDF берёт случайный, который нигде не показывается: сохраните оригинал, если позже понадобится изменить документ.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 用什么级别的加密来保护 PDF？',
        a: 'VellumPDF 按 AES-256 标准，用密码加密文档，这是一种强大且被广泛使用的加密方法。在您输入时，会有一个指示条实时显示所选密码的强度。',
      },
      {
        q: '密码和文档会被发送到服务器吗？',
        a: '不会，加密直接在您的浏览器中计算：文件和密码都不会离开您的设备。免费，也无需创建账号。',
      },
      {
        q: '如果我忘记了用 VellumPDF 设置的密码，会怎样？',
        a: '没有这个密码，受保护的文件就无法再打开，而且 VellumPDF 不保留任何副本，事后没有任何办法找回。在关闭标签页之前，请仔细记下它。',
      },
      {
        q: 'VellumPDF 设置的密码，在文档打开之后，也能阻止打印或复制内容吗？',
        a: '可以，只要您提出要求。默认情况下，一个密码既用于打开，也拥有全部权限。“限制权限”部分增加了一个单独的“所有者密码”，以及六项设置：“打印”（允许、低质量或禁止）、“复制文字和图片”、“修改内容”、“添加评论”、“填写表单”和“组合页面”。遵守标准的阅读器，例如 Acrobat，会执行这些权限，但有些软件会忽略它们：只有打开密码才真正保护内容。',
      },
      {
        q: '输入时显示的密码强度，是如何计算的？',
        a: '一个本地的指示条，把密码分为三个等级，绝不会把它传输到任何地方：少于 8 个字符为弱，超过为中，从 12 个字符起、且至少包含一个字母和一个数字，为强。这是对长度和字符多样性的粗略估计，而不是对抵抗破解能力的真实计算。',
      },
      {
        q: '为什么以连字符开头的密码会被拒绝？',
        a: '内置的加密引擎只接受某种形式的密码，在这种形式下，以“-”开头的密码，会被当作命令选项，而不是密码，这会让操作以令人困惑的方式失败。VellumPDF 会在开始加密之前检测到这种情况，并干净利落地拒绝这个密码，而不是让错误悄悄发生。',
      },
      {
        q: '可以让 PDF 自由打开，同时禁止打印吗？',
        a: '可以：在“限制权限”中，勾选“不设打开密码”，然后设置权限。文档无需密码就能打开，但被取消的权限，在遵守它们的阅读器中仍然受到限制。如果“所有者密码”留空，VellumPDF 会随机生成一个，并且不会在任何地方显示：如果以后还要修改文档，请保留原件。',
      },
    ],
    pl: [
      {
        q: 'Jakiego poziomu szyfrowania używa VellumPDF do zabezpieczenia pliku PDF?',
        a: 'VellumPDF szyfruje dokument hasłem zgodnie ze standardem AES-256, solidną i szeroko stosowaną metodą szyfrowania. Wskaźnik pokazuje w czasie rzeczywistym siłę wybranego hasła podczas jego wpisywania.',
      },
      {
        q: 'Czy hasło i dokument są wysyłane na serwer?',
        a: 'Nie, szyfrowanie jest obliczane bezpośrednio w Twojej przeglądarce: ani plik, ani hasło nie opuszczają Twojego urządzenia. Jest darmowe i nie wymaga zakładania konta.',
      },
      {
        q: 'Co się dzieje, jeśli zapomnę hasła ustawionego w VellumPDF?',
        a: 'Zabezpieczony plik nie otworzy się już bez tego hasła, a ponieważ VellumPDF nie przechowuje żadnej jego kopii, nie ma potem żadnego sposobu, aby je odzyskać. Zapisz je starannie, zanim zamkniesz kartę.',
      },
      {
        q: 'Czy hasło ustawione przez VellumPDF uniemożliwia też drukowanie lub kopiowanie treści po otwarciu dokumentu?',
        a: 'Tak, jeśli o to poprosisz. Domyślnie jedno hasło służy do otwarcia pliku i daje wszystkie prawa. Sekcja „Ogranicz prawa” dodaje osobne „Hasło właściciela” i sześć ustawień: „Drukowanie” (dozwolone, niska jakość albo zabronione), „Kopiowanie tekstu i obrazów”, „Modyfikacja treści”, „Komentarze”, „Wypełnianie formularzy” i „Składanie stron”. Czytniki respektujące normę, jak Acrobat, stosują te prawa, ale niektóre programy je ignorują: tylko hasło otwarcia rzeczywiście chroni treść.',
      },
      {
        q: 'Jak obliczana jest siła hasła wyświetlana podczas wpisywania?',
        a: 'Lokalny wskaźnik klasyfikuje hasło w trzech poziomach, nigdy go nigdzie nie przesyłając: słabe poniżej 8 znaków, przyzwoite powyżej tego, silne od 12 znaków łączących co najmniej jedną literę i jedną cyfrę. To przybliżone oszacowanie długości i różnorodności znaków, a nie obliczenie rzeczywistej odporności na próbę złamania.',
      },
      {
        q: 'Dlaczego hasło zaczynające się od myślnika jest odrzucane?',
        a: 'Wbudowany silnik szyfrowania akceptuje hasła tylko w formie, w której hasło zaczynające się od „-” byłoby zinterpretowane jako opcja polecenia zamiast hasła, co spowodowałoby niejasne niepowodzenie operacji. VellumPDF wykrywa ten przypadek przed rozpoczęciem szyfrowania i wyraźnie odrzuca takie hasło, zamiast dopuścić do cichego błędu.',
      },
      {
        q: 'Czy można pozostawić plik PDF otwierany swobodnie i zabronić drukowania?',
        a: 'Tak: w „Ogranicz prawa” zaznacz „Bez hasła otwarcia”, a następnie dostosuj prawa. Dokument otwiera się bez hasła, ale odebrane prawa pozostają ograniczone w czytnikach, które je respektują. Jeśli „Hasło właściciela” pozostanie puste, VellumPDF wygeneruje losowe, które nigdzie nie jest wyświetlane: zachowaj oryginał, jeśli będziesz musiał później poprawić dokument.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF bir PDF’i korumak için hangi şifreleme seviyesini kullanır?',
        a: 'VellumPDF, sağlam ve yaygın olarak kullanılan bir şifreleme yöntemi olan AES-256 standardına göre belgeyi bir parolayla şifreler. Bir gösterge, siz yazarken seçilen parolanın gücünü gerçek zamanlı gösterir.',
      },
      {
        q: 'Parola ve belge bir sunucuya mı gönderiliyor?',
        a: 'Hayır, şifreleme doğrudan tarayıcınızda hesaplanır: ne dosya ne de parola cihazınızdan çıkar. Ücretsizdir ve bir hesap oluşturmayı gerektirmez.',
      },
      {
        q: 'VellumPDF ile belirlenen parolayı unutursam ne olur?',
        a: 'Korumalı dosya bu parola olmadan artık açılmaz ve VellumPDF onun hiçbir kopyasını tutmadığı için, daha sonra geri kazanmanın hiçbir yolu yoktur. Sekmeyi kapatmadan önce dikkatle not alın.',
      },
      {
        q: 'VellumPDF tarafından konulan parola, belge açıldıktan sonra da yazdırmayı veya içeriği kopyalamayı engelliyor mu?',
        a: 'Evet, isterseniz. Varsayılan olarak, tek bir parola dosyayı açmaya yarar ve tüm hakları verir. «Hakları kısıtla» bölümü ayrı bir «Sahip parolası» ve altı ayar ekler: «Yazdırma» (izinli, düşük kalite veya yasak), «Metin ve görsellerin kopyalanması», «İçeriğin değiştirilmesi», «Yorumlar», «Form doldurma» ve «Sayfaların birleştirilmesi». Acrobat gibi standarda uyan okuyucular bu hakları uygular, ancak bazı programlar bunları görmezden gelir: içeriği gerçekten koruyan yalnızca açılış parolasıdır.',
      },
      {
        q: 'Siz yazarken gösterilen parola gücü nasıl hesaplanıyor?',
        a: 'Yerel bir gösterge, hiçbir zaman hiçbir yere iletmeden parolayı üç seviyeye ayırır: 8 karakterin altında zayıf, bunun üzerinde makul, en az bir harf ve bir rakamı birleştiren 12 karakterden itibaren güçlü. Bu, uzunluğun ve karakter çeşitliliğinin yaklaşık bir tahminidir, bir kırma denemesine karşı gerçek dirence dair bir hesaplama değildir.',
      },
      {
        q: 'Tire ile başlayan bir parola neden reddediliyor?',
        a: 'Entegre şifreleme motoru yalnızca belirli bir biçimde parolaları kabul eder; «-» ile başlayan bir parola, parola yerine bir komut seçeneği olarak yorumlanır, bu da işlemin belirsiz bir şekilde başarısız olmasına yol açar. VellumPDF, şifrelemeyi başlatmadan önce bu durumu tespit eder ve bu parolayı, hatanın sessizce gerçekleşmesine izin vermek yerine açıkça reddeder.',
      },
      {
        q: 'PDF’in serbestçe açılmasına izin verip yazdırmayı yasaklamak mümkün mü?',
        a: 'Evet: «Hakları kısıtla»da «Açılış parolası yok»u işaretleyin ve ardından hakları ayarlayın. Belge parolasız açılır, ancak kaldırılan haklar onlara uyan okuyucularda kısıtlı kalır. «Sahip parolası» boş kalırsa, VellumPDF hiçbir yerde gösterilmeyen rastgele bir tane oluşturur: belgeyi daha sonra düzenlemeniz gerekirse orijinalini saklayın.',
      },
    ],
    id: [
      {
        q: 'Tingkat enkripsi apa yang digunakan VellumPDF untuk melindungi PDF?',
        a: 'VellumPDF mengenkripsi dokumen dengan kata sandi menggunakan standar AES-256, metode enkripsi yang kuat dan banyak digunakan. Sebuah indikator menampilkan kekuatan kata sandi yang dipilih secara langsung saat pengetikan.',
      },
      {
        q: 'Apakah kata sandi dan dokumen dikirim ke server?',
        a: 'Tidak, enkripsi dihitung langsung di peramban Anda: baik berkas maupun kata sandi tidak pernah meninggalkan perangkat Anda. Ini gratis dan tanpa perlu membuat akun.',
      },
      {
        q: 'Apa yang terjadi jika saya lupa kata sandi yang ditetapkan dengan VellumPDF?',
        a: 'Berkas yang dilindungi tidak lagi dapat dibuka tanpa kata sandi tersebut, dan karena VellumPDF tidak menyimpan salinannya, tidak ada cara untuk menemukannya kembali setelahnya. Catat dengan cermat sebelum menutup tab.',
      },
      {
        q: 'Apakah kata sandi yang diterapkan VellumPDF juga mencegah pencetakan atau penyalinan isi, setelah dokumen dibuka?',
        a: 'Ya, jika Anda memintanya. Secara baku, satu kata sandi digunakan untuk membuka dan memberikan semua hak. Bagian «Batasi hak» menambahkan «Kata sandi pemilik» yang terpisah dan enam pengaturan: «Pencetakan» (diizinkan, kualitas rendah, atau dilarang), «Penyalinan teks dan gambar», «Pengeditan isi», «Komentar», «Pengisian formulir», dan «Penggabungan halaman». Pembaca yang mematuhi standar, seperti Acrobat, menerapkan hak-hak ini, tetapi beberapa perangkat lunak mengabaikannya: hanya kata sandi pembuka yang benar-benar melindungi isinya.',
      },
      {
        q: 'Bagaimana kekuatan kata sandi yang ditampilkan saat pengetikan dihitung?',
        a: 'Sebuah indikator lokal mengelompokkan kata sandi ke dalam tiga tingkat, tanpa pernah mengirimkannya ke mana pun: lemah di bawah 8 karakter, cukup di atasnya, kuat mulai dari 12 karakter yang menggabungkan setidaknya satu huruf dan satu angka. Ini perkiraan kasar dari panjang dan variasi karakter, bukan perhitungan ketahanan sebenarnya terhadap pembobolan.',
      },
      {
        q: 'Mengapa kata sandi yang dimulai dengan tanda hubung ditolak?',
        a: 'Mesin enkripsi yang tertanam hanya menerima kata sandi dalam bentuk tertentu, sehingga kata sandi yang dimulai dengan «-» akan dianggap sebagai opsi perintah alih-alih kata sandi, yang akan membuat operasi gagal secara membingungkan. VellumPDF mendeteksi kasus ini sebelum memulai enkripsi dan menolak kata sandi itu dengan rapi, alih-alih membiarkan kesalahan terjadi secara diam-diam.',
      },
      {
        q: 'Bisakah PDF dibiarkan terbuka secara bebas sambil melarang pencetakan?',
        a: 'Bisa: pada «Batasi hak», centang «Tanpa kata sandi pembuka», lalu atur hak-haknya. Dokumen terbuka tanpa kata sandi, tetapi hak yang dihapus tetap dibatasi pada pembaca yang mematuhinya. Jika «Kata sandi pemilik» dibiarkan kosong, VellumPDF membuat satu secara acak yang tidak ditampilkan di mana pun: simpan yang asli jika Anda perlu mengubah dokumen lagi nanti.',
      },
    ],
    nl: [
      {
        q: 'Welk versleutelingsniveau gebruikt VellumPDF om een PDF te beveiligen?',
        a: 'VellumPDF versleutelt het document met een wachtwoord volgens de AES-256-standaard, een robuuste en veelgebruikte versleutelingsmethode. Een indicator toont in real time de sterkte van het gekozen wachtwoord terwijl u het typt.',
      },
      {
        q: 'Worden het wachtwoord en het document naar een server verzonden?',
        a: 'Nee, de versleuteling wordt rechtstreeks in uw browser berekend: noch het bestand, noch het wachtwoord verlaat uw apparaat. Het is gratis en er is geen account nodig.',
      },
      {
        q: 'Wat gebeurt er als ik het met VellumPDF ingestelde wachtwoord vergeet?',
        a: 'Het beveiligde bestand gaat dan niet meer open zonder dat wachtwoord, en aangezien VellumPDF er geen enkele kopie van bewaart, bestaat er geen enkele manier om het later te herstellen. Noteer het zorgvuldig voordat u het tabblad sluit.',
      },
      {
        q: 'Verhindert het door VellumPDF ingestelde wachtwoord ook dat de inhoud wordt afgedrukt of gekopieerd nadat het document is geopend?',
        a: 'Ja, als u dat aangeeft. Standaard opent één enkel wachtwoord het bestand en geeft het alle rechten. De sectie “Rechten beperken” voegt een apart “Eigenaarswachtwoord” toe en zes instellingen: “Afdrukken” (toegestaan, lage kwaliteit of verboden), “Kopiëren van tekst en afbeeldingen”, “Wijzigen van de inhoud”, “Opmerkingen”, “Formulieren invullen” en “Samenvoegen van de pagina’s”. Lezers die de norm respecteren, zoals Acrobat, passen deze rechten toe, maar sommige programma’s negeren ze: alleen het openingswachtwoord beveiligt de inhoud daadwerkelijk.',
      },
      {
        q: 'Hoe wordt de sterkte van het wachtwoord berekend die tijdens het typen wordt getoond?',
        a: 'Een lokale indicator classificeert het wachtwoord in drie niveaus, zonder het ooit ergens naartoe te verzenden: zwak onder 8 tekens, redelijk daarboven, sterk vanaf 12 tekens met minstens één letter en één cijfer. Dit is een grove schatting van de lengte en de tekenvariatie, geen berekening van de werkelijke weerstand tegen een kraakpoging.',
      },
      {
        q: 'Waarom wordt een wachtwoord dat met een streepje begint, geweigerd?',
        a: 'De ingebouwde versleutelingsmotor accepteert wachtwoorden slechts in een vorm waarin een wachtwoord dat met “-” begint, zou worden geïnterpreteerd als een commando-optie in plaats van een wachtwoord, wat de bewerking op een verwarrende manier zou laten mislukken. VellumPDF detecteert dit geval vóór het starten van de versleuteling en weigert dit wachtwoord duidelijk, in plaats van de fout stilzwijgend te laten gebeuren.',
      },
      {
        q: 'Is het mogelijk de PDF vrij te laten openen en het afdrukken te verbieden?',
        a: 'Ja: vink bij “Rechten beperken” “Geen openingswachtwoord” aan en pas vervolgens de rechten aan. Het document opent zonder wachtwoord, maar de ingetrokken rechten blijven beperkt in lezers die ze respecteren. Blijft het “Eigenaarswachtwoord” leeg, dan genereert VellumPDF er willekeurig een dat nergens wordt getoond: bewaar het origineel als u het document later nog moet aanpassen.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF sử dụng mức mã hóa nào để bảo vệ một PDF?',
        a: 'VellumPDF mã hóa tài liệu bằng mật khẩu theo chuẩn AES-256, một phương pháp mã hóa mạnh mẽ và được sử dụng rộng rãi. Một chỉ báo hiển thị theo thời gian thực độ mạnh của mật khẩu bạn chọn trong khi nhập.',
      },
      {
        q: 'Mật khẩu và tài liệu có được gửi lên máy chủ không?',
        a: 'Không, việc mã hóa được tính toán trực tiếp trong trình duyệt của bạn: cả tệp lẫn mật khẩu đều không rời khỏi thiết bị của bạn. Việc này miễn phí và không cần tạo tài khoản.',
      },
      {
        q: 'Điều gì xảy ra nếu tôi quên mật khẩu đã đặt bằng VellumPDF?',
        a: 'Tệp đã được bảo vệ sẽ không thể mở được nữa nếu không có mật khẩu đó, và vì VellumPDF không lưu giữ bất kỳ bản sao nào của mật khẩu, nên không có cách nào để tìm lại nó sau đó. Hãy ghi lại mật khẩu cẩn thận trước khi đóng tab.',
      },
      {
        q: 'Mật khẩu do VellumPDF đặt có ngăn cả việc in hoặc sao chép nội dung sau khi tài liệu đã được mở không?',
        a: 'Có, nếu bạn yêu cầu. Theo mặc định, chỉ một mật khẩu duy nhất dùng để mở tệp và cấp mọi quyền. Mục « Hạn chế quyền » thêm một « Mật khẩu chủ sở hữu » riêng và sáu thiết lập: « In ấn » (cho phép, chất lượng thấp hoặc cấm), « Sao chép văn bản và hình ảnh », « Chỉnh sửa nội dung », « Bình luận », « Điền biểu mẫu » và « Ghép các trang ». Các trình đọc tuân thủ tiêu chuẩn, như Acrobat, sẽ áp dụng các quyền này, nhưng một số phần mềm bỏ qua chúng: chỉ mật khẩu mở tệp mới thực sự bảo vệ nội dung.',
      },
      {
        q: 'Độ mạnh của mật khẩu hiển thị trong khi nhập được tính toán như thế nào?',
        a: 'Một chỉ báo cục bộ phân loại mật khẩu thành ba mức, không bao giờ truyền nó đi bất cứ đâu: yếu nếu dưới 8 ký tự, khá nếu trên mức đó, mạnh từ 12 ký tự trở lên có kết hợp ít nhất một chữ cái và một chữ số. Đây chỉ là ước tính thô về độ dài và sự đa dạng ký tự, không phải phép tính về khả năng chống bẻ khóa thực tế.',
      },
      {
        q: 'Tại sao một mật khẩu bắt đầu bằng dấu gạch ngang lại bị từ chối?',
        a: 'Bộ máy mã hóa được tích hợp chỉ chấp nhận mật khẩu theo một hình thức mà mật khẩu bắt đầu bằng « - » sẽ bị hiểu nhầm là một tùy chọn lệnh thay vì mật khẩu, khiến thao tác thất bại theo cách khó hiểu. VellumPDF phát hiện trường hợp này trước khi bắt đầu mã hóa và từ chối mật khẩu đó một cách rõ ràng, thay vì để lỗi xảy ra một cách âm thầm.',
      },
      {
        q: 'Có thể để PDF mở tự do trong khi vẫn cấm in ấn không?',
        a: 'Có: trong « Hạn chế quyền », tích chọn « Không có mật khẩu mở tệp », rồi thiết lập các quyền. Tài liệu sẽ mở mà không cần mật khẩu, nhưng các quyền đã bị gỡ vẫn bị hạn chế trong các trình đọc tuân thủ chúng. Nếu « Mật khẩu chủ sở hữu » để trống, VellumPDF sẽ tự tạo một mật khẩu ngẫu nhiên không hiển thị ở bất kỳ đâu: hãy giữ lại tệp gốc nếu sau này bạn cần chỉnh sửa lại tài liệu.',
      },
    ],
  },

  nettoyer: {
    fr: [
      {
        q: 'Que retire exactement l’outil de nettoyage de VellumPDF ?',
        a: 'Il retire le code JavaScript embarqué dans le PDF, les actions programmées pour s’exécuter automatiquement à l’ouverture, ainsi que celles attachées aux liens cliquables — des mécanismes parfois utilisés à des fins malveillantes.',
      },
      {
        q: 'Le nettoyage modifie-t-il le contenu visible du document ?',
        a: 'Non, le texte, les images et la mise en page restent inchangés. Seuls les éléments actifs invisibles sont supprimés.',
      },
      {
        q: 'Cet outil est-il gratuit et fonctionne-t-il hors ligne ?',
        a: 'Oui, l’analyse et le nettoyage se déroulent entièrement dans votre navigateur, sans envoi du fichier à un serveur. Un PDF protégé par mot de passe doit d’abord être déverrouillé avant de pouvoir être nettoyé.',
      },
          {
        q: 'Qu’est-ce qui est retiré exactement, techniquement ?',
        a: 'Quatre points d’entrée que la structure du PDF déclare explicitement : l’action jouée à l’ouverture du fichier, les actions additionnelles du catalogue et des pages, les scripts embarqués dans l’arbre des noms, et les actions de type script posées sur une annotation. Les liens hypertexte ordinaires ne sont pas touchés : un lien n’est pas un mécanisme d’exécution.',
      },
      {
        q: 'Est-ce un antivirus ?',
        a: 'Non, et il vaut mieux le dire clairement. L’outil n’analyse ni les images, ni les polices, ni les flux binaires embarqués à la recherche d’un contenu malveillant. Il retire les points d’entrée d’automatisation déclarés, rien de plus. Un PDF peut donc rester porteur d’un risque que cet outil ne voit pas, et un fichier d’origine douteuse reste douteux après nettoyage.',
      },
      {
        q: 'Le nettoyage change-t-il quelque chose à l’affichage ?',
        a: 'Non. Le texte, les images, la mise en page et les liens restent identiques ; seules disparaissent les instructions d’exécution automatique. Un formulaire dont les calculs reposaient sur des scripts cessera en revanche de calculer tout seul — c’est le but recherché, mais mieux vaut le savoir avant de nettoyer un formulaire de travail.',
      },
    ],
    de: [
      {
        q: 'Was genau entfernt das Bereinigungswerkzeug von VellumPDF?',
        a: 'Es entfernt eingebetteten JavaScript-Code im PDF, Aktionen, die beim Öffnen automatisch ausgelöst werden, sowie solche, die an anklickbare Links gebunden sind — Mechanismen, die mitunter missbräuchlich genutzt werden.',
      },
      {
        q: 'Verändert die Bereinigung den sichtbaren Inhalt des Dokuments?',
        a: 'Nein, Text, Bilder und Layout bleiben unverändert. Nur die unsichtbaren aktiven Elemente werden entfernt.',
      },
      {
        q: 'Ist dieses Werkzeug kostenlos und funktioniert es offline?',
        a: 'Ja, Analyse und Bereinigung laufen vollständig in Ihrem Browser ab, ohne dass die Datei an einen Server gesendet wird. Ein passwortgeschütztes PDF muss vor der Bereinigung zuerst entsperrt werden.',
      },
          {
        q: 'Was genau wird technisch entfernt?',
        a: 'Vier Einstiegspunkte, die die Struktur des PDF ausdrücklich deklariert: die beim Öffnen ausgelöste Aktion, die zusätzlichen Aktionen des Katalogs und der Seiten, die im Namensbaum eingebetteten Skripte und Skriptaktionen an einer Anmerkung. Gewöhnliche Hyperlinks bleiben unangetastet: Ein Link ist kein Ausführungsmechanismus.',
      },
      {
        q: 'Ist das ein Virenscanner?',
        a: 'Nein, und das sagt man besser deutlich. Das Werkzeug durchsucht weder Bilder noch Schriften noch eingebettete Binärströme nach Schadinhalten. Es entfernt die deklarierten Automatisierungs-Einstiegspunkte, mehr nicht. Ein PDF kann also ein Risiko behalten, das dieses Werkzeug nicht sieht, und eine Datei aus zweifelhafter Quelle bleibt nach der Bereinigung zweifelhaft.',
      },
      {
        q: 'Ändert die Bereinigung etwas an der Darstellung?',
        a: 'Nein. Text, Bilder, Layout und Links bleiben gleich; nur die Anweisungen zur automatischen Ausführung verschwinden. Ein Formular, dessen Berechnungen auf Skripten beruhten, rechnet allerdings nicht mehr von selbst — das ist beabsichtigt, sollte aber bekannt sein, bevor man ein Arbeitsformular bereinigt.',
      },
    ],
    it: [
      {
        q: 'Cosa rimuove esattamente lo strumento di pulizia di VellumPDF?',
        a: 'Rimuove il codice JavaScript incorporato nel PDF, le azioni programmate per eseguirsi automaticamente all’apertura e quelle associate ai link cliccabili — meccanismi talvolta usati in modo malevolo.',
      },
      {
        q: 'La pulizia modifica il contenuto visibile del documento?',
        a: 'No, testo, immagini e impaginazione restano invariati. Vengono eliminati solo gli elementi attivi invisibili.',
      },
      {
        q: 'Questo strumento è gratuito e funziona offline?',
        a: 'Sì, l’analisi e la pulizia avvengono interamente nel Suo browser, senza inviare il file a un server. Un PDF protetto da password deve prima essere sbloccato per poter essere pulito.',
      },
          {
        q: 'Che cosa viene rimosso esattamente, tecnicamente?',
        a: 'Quattro punti d’ingresso che la struttura del PDF dichiara esplicitamente: l’azione eseguita all’apertura del file, le azioni aggiuntive del catalogo e delle pagine, gli script incorporati nell’albero dei nomi e le azioni di tipo script poste su un’annotazione. I collegamenti ipertestuali ordinari non vengono toccati: un collegamento non è un meccanismo di esecuzione.',
      },
      {
        q: 'È un antivirus?',
        a: 'No, ed è meglio dirlo chiaramente. Lo strumento non analizza né immagini, né caratteri, né flussi binari incorporati alla ricerca di contenuti dannosi. Rimuove i punti d’ingresso di automazione dichiarati, nulla di più. Un PDF può quindi conservare un rischio che questo strumento non vede, e un file di provenienza dubbia resta dubbio dopo la pulizia.',
      },
      {
        q: 'La pulizia cambia qualcosa nella visualizzazione?',
        a: 'No. Testo, immagini, impaginazione e collegamenti restano identici; spariscono solo le istruzioni di esecuzione automatica. Un modulo i cui calcoli si basavano su script smetterà però di calcolare da solo — è lo scopo, ma è bene saperlo prima di pulire un modulo di lavoro.',
      },
    ],
    en: [
      {
        q: 'What exactly does VellumPDF’s sanitizing tool remove?',
        a: 'It removes JavaScript code embedded in the PDF, actions scheduled to run automatically when the file opens, and those attached to clickable links — mechanisms that are sometimes used for malicious purposes.',
      },
      {
        q: 'Does sanitizing change the visible content of the document?',
        a: 'No, the text, images and layout remain unchanged. Only the invisible active elements are removed.',
      },
      {
        q: 'Is this tool free, and does it work offline?',
        a: 'Yes, the analysis and cleanup happen entirely in your browser, without the file being sent to a server. A password-protected PDF must be unlocked before it can be sanitized.',
      },
          {
        q: 'What exactly is removed, technically?',
        a: 'Four entry points that the PDF structure declares explicitly: the action played when the file opens, the additional actions on the catalogue and the pages, the scripts embedded in the name tree, and script-type actions attached to an annotation. Ordinary hyperlinks are left alone: a link is not an execution mechanism.',
      },
      {
        q: 'Is this an antivirus?',
        a: 'No, and it is better said plainly. The tool does not scan images, fonts or embedded binary streams for malicious content. It removes the declared automation entry points, nothing more. A PDF can therefore still carry a risk this tool cannot see, and a file from a doubtful source stays doubtful after cleaning.',
      },
      {
        q: 'Does cleaning change anything on screen?',
        a: 'No. Text, images, layout and links stay identical; only the automatic-execution instructions disappear. A form whose calculations relied on scripts will stop computing on its own, though — that is the point, but worth knowing before cleaning a working form.',
      },
    ],
    es: [
      {
        q: '¿Qué elimina exactamente la herramienta de limpieza de VellumPDF?',
        a: 'Elimina el código JavaScript incorporado en el PDF, las acciones programadas para ejecutarse automáticamente al abrir el archivo, así como las asociadas a enlaces en los que se puede hacer clic — mecanismos que a veces se usan con fines malintencionados.',
      },
      {
        q: '¿La limpieza modifica el contenido visible del documento?',
        a: 'No, el texto, las imágenes y la maquetación permanecen sin cambios. Solo se eliminan los elementos activos invisibles.',
      },
      {
        q: '¿Esta herramienta es gratuita y funciona sin conexión?',
        a: 'Sí, el análisis y la limpieza se realizan enteramente en su navegador, sin enviar el archivo a un servidor. Un PDF protegido por contraseña debe desbloquearse primero antes de poder limpiarlo.',
      },
      {
        q: '¿Qué se elimina exactamente, técnicamente hablando?',
        a: 'Cuatro puntos de entrada que la estructura del PDF declara explícitamente: la acción ejecutada al abrir el archivo, las acciones adicionales del catálogo y de las páginas, los scripts incorporados en el árbol de nombres, y las acciones de tipo script colocadas en una anotación. Los enlaces hipertextuales ordinarios no se ven afectados: un enlace no es un mecanismo de ejecución.',
      },
      {
        q: '¿Es esto un antivirus?',
        a: 'No, y conviene decirlo con claridad. La herramienta no analiza ni las imágenes, ni las fuentes, ni los flujos binarios incorporados en busca de contenido malicioso. Elimina los puntos de entrada de automatización declarados, nada más. Un PDF puede, por tanto, conservar un riesgo que esta herramienta no detecta, y un archivo de origen dudoso sigue siendo dudoso después de la limpieza.',
      },
      {
        q: '¿La limpieza cambia algo en la visualización?',
        a: 'No. El texto, las imágenes, la maquetación y los enlaces permanecen idénticos; solo desaparecen las instrucciones de ejecución automática. Sin embargo, un formulario cuyos cálculos dependían de scripts dejará de calcular por sí solo — es el objetivo buscado, pero conviene saberlo antes de limpiar un formulario de trabajo.',
      },
    ],
    pt: [
      {
        q: 'O que exatamente a ferramenta de limpeza do VellumPDF remove?',
        a: 'Ela remove o código JavaScript incorporado ao PDF, as ações programadas para serem executadas automaticamente ao abrir o arquivo, bem como as associadas a links clicáveis — mecanismos às vezes usados com fins maliciosos.',
      },
      {
        q: 'A limpeza altera o conteúdo visível do documento?',
        a: 'Não, o texto, as imagens e a diagramação permanecem sem mudanças. Só os elementos ativos invisíveis são removidos.',
      },
      {
        q: 'Esta ferramenta é gratuita e funciona off-line?',
        a: 'Sim, a análise e a limpeza acontecem inteiramente no seu navegador, sem enviar o arquivo a um servidor. Um PDF protegido por senha precisa ser desbloqueado primeiro antes de poder ser limpo.',
      },
      {
        q: 'O que é removido exatamente, tecnicamente falando?',
        a: 'Quatro pontos de entrada que a estrutura do PDF declara explicitamente: a ação executada ao abrir o arquivo, as ações adicionais do catálogo e das páginas, os scripts incorporados na árvore de nomes e as ações do tipo script colocadas em uma anotação. Os hiperlinks comuns não são afetados: um link não é um mecanismo de execução.',
      },
      {
        q: 'Isto é um antivírus?',
        a: 'Não, e é melhor dizer com clareza. A ferramenta não analisa nem as imagens, nem as fontes, nem os fluxos binários incorporados em busca de conteúdo malicioso. Ela remove os pontos de entrada de automação declarados, nada mais. Um PDF pode, portanto, manter um risco que esta ferramenta não detecta, e um arquivo de origem duvidosa continua duvidoso depois da limpeza.',
      },
      {
        q: 'A limpeza muda alguma coisa na exibição?',
        a: 'Não. O texto, as imagens, a diagramação e os links permanecem idênticos; só desaparecem as instruções de execução automática. No entanto, um formulário cujos cálculos dependiam de scripts deixará de calcular sozinho — é o objetivo, mas vale saber disso antes de limpar um formulário de trabalho.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF का सफ़ाई टूल ठीक-ठीक क्या हटाता है?',
        a: 'वह PDF में जुड़ा JavaScript कोड, खुलते समय अपने आप चलने के लिए तय क्रियाएँ, और क्लिक करने योग्य लिंकों से जुड़ी क्रियाएँ हटाता है — ऐसी व्यवस्थाएँ जो कभी-कभी दुर्भावनापूर्ण उद्देश्यों के लिए इस्तेमाल होती हैं।',
      },
      {
        q: 'क्या सफ़ाई दस्तावेज़ की दिखने वाली सामग्री बदलती है?',
        a: 'नहीं, टेक्स्ट, इमेज और लेआउट अपरिवर्तित रहते हैं। सिर्फ़ अदृश्य सक्रिय तत्व हटाए जाते हैं।',
      },
      {
        q: 'क्या यह टूल मुफ़्त है और ऑफ़लाइन चलता है?',
        a: 'हाँ, विश्लेषण और सफ़ाई पूरी तरह आपके ब्राउज़र में होती है, फ़ाइल किसी सर्वर को भेजे बिना। पासवर्ड से सुरक्षित PDF को साफ़ करने से पहले अनलॉक करना होगा।',
      },
      {
        q: 'तकनीकी रूप से ठीक-ठीक क्या हटाया जाता है?',
        a: 'चार प्रवेश-बिंदु जिन्हें PDF की संरचना साफ़ तौर पर घोषित करती है: फ़ाइल खुलने पर चलने वाली क्रिया, कैटलॉग और पृष्ठों की अतिरिक्त क्रियाएँ, नाम-वृक्ष में जुड़ी स्क्रिप्टें, और किसी टिप्पणी पर लगी स्क्रिप्ट-प्रकार की क्रियाएँ। साधारण हाइपरलिंक नहीं छुए जाते: लिंक कोई निष्पादन की व्यवस्था नहीं है।',
      },
      {
        q: 'क्या यह एंटीवायरस है?',
        a: 'नहीं, और यह साफ़ कह देना बेहतर है। टूल दुर्भावनापूर्ण सामग्री की तलाश में न इमेज जाँचता है, न फ़ॉन्ट, न जुड़ी हुई बाइनरी धाराएँ। वह घोषित स्वचालन के प्रवेश-बिंदु हटाता है, इससे ज़्यादा कुछ नहीं। इसलिए PDF में ऐसा जोखिम रह सकता है जो यह टूल नहीं देखता, और संदिग्ध स्रोत की फ़ाइल सफ़ाई के बाद भी संदिग्ध ही रहती है।',
      },
      {
        q: 'क्या सफ़ाई से प्रदर्शन में कुछ बदलता है?',
        a: 'नहीं। टेक्स्ट, इमेज, लेआउट और लिंक वही रहते हैं; सिर्फ़ स्वतः निष्पादन के निर्देश ग़ायब होते हैं। जिस फ़ॉर्म की गणनाएँ स्क्रिप्ट पर टिकी थीं वह अपने आप गणना करना बंद कर देगा — यही अभीष्ट है, पर किसी काम के फ़ॉर्म को साफ़ करने से पहले यह जान लेना बेहतर है।',
      },
    ],
    ar: [
      {
        q: 'ما الذي تزيله أداة التنظيف في VellumPDF بالضبط؟',
        a: 'تزيل شيفرة JavaScript المضمّنة في ملف PDF، والإجراءات المبرمجة لتُنفَّذ تلقائيًا عند الفتح، وتلك المرتبطة بالروابط القابلة للنقر — وهي آليات تُستخدم أحيانًا لأغراض خبيثة.',
      },
      {
        q: 'هل يعدّل التنظيف المحتوى المرئي للمستند؟',
        a: 'لا، يبقى النص والصور والتنسيق دون تغيير. ولا تُحذف سوى العناصر النشطة غير المرئية.',
      },
      {
        q: 'هل هذه الأداة مجانية وهل تعمل دون اتصال؟',
        a: 'نعم، يجري التحليل والتنظيف بالكامل داخل متصفحك، دون إرسال الملف إلى خادم. ويجب أولًا إزالة الحماية عن ملف PDF المحمي بكلمة مرور قبل أن يمكن تنظيفه.',
      },
      {
        q: 'ما الذي يُزال بالضبط، من الناحية التقنية؟',
        a: 'أربع نقاط دخول تعلنها بنية ملف PDF صراحةً: الإجراء المنفَّذ عند فتح الملف، والإجراءات الإضافية في الفهرس الأساسي وفي الصفحات، والبرامج النصية المضمّنة في شجرة الأسماء، والإجراءات من نوع البرنامج النصي الموضوعة على تعليق. ولا تُمَسّ الروابط التشعبية العادية: فالرابط ليس آلية تنفيذ.',
      },
      {
        q: 'هل هذا برنامج مضاد للفيروسات؟',
        a: 'لا، ومن الأفضل قول ذلك بوضوح. فالأداة لا تحلل الصور ولا الخطوط ولا التدفقات الثنائية المضمّنة بحثًا عن محتوى خبيث. إنها تزيل نقاط دخول الأتمتة المعلنة، لا أكثر. وقد يبقى ملف PDF حاملًا لخطر لا تراه هذه الأداة، ويبقى الملف المشبوه المصدر مشبوهًا بعد التنظيف.',
      },
      {
        q: 'هل يغيّر التنظيف شيئًا في العرض؟',
        a: 'لا. يبقى النص والصور والتنسيق والروابط متطابقة؛ ولا تختفي سوى تعليمات التنفيذ التلقائي. أما النموذج الذي كانت حساباته تعتمد على برامج نصية فسيتوقف عن الحساب من تلقاء نفسه — وهذا هو المقصود، لكن من الأفضل معرفة ذلك قبل تنظيف نموذج عمل.',
      },
    ],
    th: [
      {
        q: 'เครื่องมือล้างข้อมูลอันตรายของ VellumPDF ลบอะไรแน่ชัด',
        a: 'ลบโค้ด JavaScript ที่ฝังอยู่ใน PDF การดำเนินการที่ตั้งให้ทำงานอัตโนมัติเมื่อเปิดไฟล์ และการดำเนินการที่ผูกกับลิงก์ที่คลิกได้ ซึ่งเป็นกลไกที่บางครั้งถูกใช้ในทางร้าย',
      },
      {
        q: 'การล้างข้อมูลอันตรายแก้ไขเนื้อหาที่มองเห็นของเอกสารหรือไม่',
        a: 'ไม่ ข้อความ รูปภาพ และเลย์เอาต์ไม่เปลี่ยนแปลง ลบเฉพาะองค์ประกอบที่ทำงานได้ซึ่งมองไม่เห็น',
      },
      {
        q: 'เครื่องมือนี้ฟรีและทำงานแบบออฟไลน์หรือไม่',
        a: 'ใช่ การวิเคราะห์และการล้างเกิดขึ้นทั้งหมดในเบราว์เซอร์ของคุณ โดยไม่ส่งไฟล์ไปยังเซิร์ฟเวอร์ PDF ที่ป้องกันด้วยรหัสผ่านต้องปลดล็อกก่อนจึงจะล้างได้',
      },
      {
        q: 'ในทางเทคนิค ลบอะไรออกบ้างแน่ชัด',
        a: 'สี่จุดเข้าที่โครงสร้างของ PDF ประกาศไว้อย่างชัดเจน ได้แก่ การดำเนินการที่ทำงานเมื่อเปิดไฟล์ การดำเนินการเพิ่มเติมของแคตตาล็อกและหน้า สคริปต์ที่ฝังอยู่ในต้นไม้ชื่อ และการดำเนินการประเภทสคริปต์ที่วางบนคำอธิบายประกอบ ไฮเปอร์ลิงก์ธรรมดาไม่ถูกแตะต้อง เพราะลิงก์ไม่ใช่กลไกการประมวลผล',
      },
      {
        q: 'เป็นโปรแกรมป้องกันไวรัสหรือไม่',
        a: 'ไม่ และควรบอกให้ชัด เครื่องมือไม่วิเคราะห์รูปภาพ แบบอักษร หรือสตรีมไบนารีที่ฝังอยู่เพื่อหาเนื้อหาที่เป็นอันตราย ลบเฉพาะจุดเข้าการทำงานอัตโนมัติที่ประกาศไว้ ไม่มากกว่านั้น PDF จึงอาจยังมีความเสี่ยงที่เครื่องมือนี้มองไม่เห็น และไฟล์ที่ที่มาน่าสงสัยก็ยังน่าสงสัยหลังล้าง',
      },
      {
        q: 'การล้างข้อมูลอันตรายเปลี่ยนอะไรในการแสดงผลหรือไม่',
        a: 'ไม่ ข้อความ รูปภาพ เลย์เอาต์ และลิงก์เหมือนเดิม มีเพียงคำสั่งทำงานอัตโนมัติที่หายไป แต่แบบฟอร์มที่การคำนวณอาศัยสคริปต์จะไม่คำนวณเองอีก ซึ่งเป็นเป้าหมายที่ต้องการ แต่ควรรู้ก่อนล้างแบบฟอร์มที่ใช้งานอยู่',
      },
    ],
    ja: [
      {
        q: 'VellumPDFのクリーンアップのツールは、具体的に何を取り除きますか？',
        a: 'PDFに埋め込まれたJavaScriptのコード、ファイルを開いたときに自動で実行されるように設定されたアクション、そしてクリックできるリンクに関連付けられたアクションを取り除きます。悪意のある目的で使われることのある仕組みです。',
      },
      {
        q: 'クリーンアップで、ドキュメントの見える内容は変わりますか？',
        a: 'いいえ。テキスト、画像、レイアウトは、そのままです。取り除かれるのは、見えない有効な要素だけです。',
      },
      {
        q: 'このツールは無料で、オフラインでも動きますか？',
        a: 'はい。解析とクリーンアップは、すべてお使いのブラウザー内で行われ、ファイルがサーバーに送られることはありません。パスワードで保護されたPDFは、クリーンアップする前に、先にロックを解除する必要があります。',
      },
      {
        q: '技術的には、正確に何が取り除かれますか？',
        a: 'PDFの構造が明示的に宣言している、4つの入口です。ファイルを開いたときに実行されるアクション、カタログとページの追加のアクション、名前ツリーに埋め込まれたスクリプト、注釈に置かれたスクリプト型のアクションです。ふつうのハイパーリンクは影響を受けません。リンクは、実行の仕組みではないからです。',
      },
      {
        q: 'これはウイルス対策ソフトですか？',
        a: 'いいえ。はっきり言っておいた方がよいでしょう。このツールは、画像も、フォントも、埋め込まれたバイナリのストリームも、悪意のある内容がないかを調べません。宣言された自動化の入口を取り除くだけで、それ以上のことはしません。したがって、PDFには、このツールが検出しないリスクが残りうるので、出どころの怪しいファイルは、クリーンアップのあとも怪しいままです。',
      },
      {
        q: 'クリーンアップで、表示に変わるものはありますか？',
        a: 'いいえ。テキスト、画像、レイアウト、リンクは、同じままです。自動で実行される指示だけが、なくなります。ただし、計算がスクリプトに依存していたフォームは、自分では計算しなくなります。それが目的ですが、業務用のフォームをクリーンアップする前に、知っておく価値があります。',
      },
    ],
    uk: [
      {
        q: 'Що саме прибирає інструмент очищення VellumPDF?',
        a: 'Він прибирає код JavaScript, вбудований у PDF, дії, запрограмовані на автоматичне виконання під час відкриття, а також ті, що повʼязані з клікабельними посиланнями: механізми, які іноді використовують зі шкідливою метою.',
      },
      {
        q: 'Чи очищення змінює видимий вміст документа?',
        a: 'Ні, текст, зображення та верстка залишаються без змін. Видаляються лише невидимі активні елементи.',
      },
      {
        q: 'Чи цей інструмент безкоштовний і чи працює офлайн?',
        a: 'Так, аналіз і очищення відбуваються цілком у Вашому браузері, без надсилання файлу на сервер. PDF, захищений паролем, треба спершу розблокувати, перш ніж його можна очистити.',
      },
      {
        q: 'Що саме прибирається, технічно?',
        a: 'Чотири точки входу, які структура PDF оголошує явно: дія, що виконується під час відкриття файлу, додаткові дії каталогу та сторінок, скрипти, вбудовані в дерево імен, і дії типу скрипта, поставлені на анотацію. Звичайні гіперпосилання не зачіпаються: посилання не є механізмом виконання.',
      },
      {
        q: 'Це антивірус?',
        a: 'Ні, і краще сказати про це чітко. Інструмент не аналізує ні зображення, ні шрифти, ні вбудовані двійкові потоки в пошуках шкідливого вмісту. Він прибирає оголошені точки входу автоматизації, не більше. Отже, PDF може залишатися носієм ризику, якого цей інструмент не бачить, а файл сумнівного походження залишається сумнівним і після очищення.',
      },
      {
        q: 'Чи очищення щось змінює у відображенні?',
        a: 'Ні. Текст, зображення, верстка та посилання залишаються ідентичними; зникають лише інструкції автоматичного виконання. Натомість форма, обчислення в якій спиралися на скрипти, перестане обчислювати сама: це й є мета, але краще знати про це, перш ніж очищати робочу форму.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF의 정리 도구는 정확히 무엇을 제거하나요?',
        a: 'PDF에 포함된 JavaScript 코드, 파일을 열 때 자동으로 실행되도록 예약된 동작, 클릭할 수 있는 링크에 연결된 동작을 제거합니다. 때로 악의적인 목적으로 쓰이는 메커니즘입니다.',
      },
      {
        q: '정리하면 문서의 보이는 내용이 바뀌나요?',
        a: '아니요, 텍스트, 이미지, 레이아웃은 그대로입니다. 보이지 않는 실행 요소만 제거됩니다.',
      },
      {
        q: '이 도구는 무료이며 오프라인에서도 작동하나요?',
        a: '네, 분석과 정리는 파일을 서버로 보내지 않고 전적으로 브라우저에서 이루어집니다. 비밀번호로 보호된 PDF는 정리하기 전에 먼저 잠금을 해제해야 합니다.',
      },
      {
        q: '기술적으로 정확히 무엇이 제거되나요?',
        a: 'PDF 구조가 명시적으로 선언하는 네 가지 진입점입니다: 파일을 열 때 실행되는 동작, 카탈로그와 페이지의 추가 동작, 이름 트리에 포함된 스크립트, 주석에 놓인 스크립트 형식의 동작입니다. 일반 하이퍼링크는 영향을 받지 않습니다. 링크는 실행 메커니즘이 아니기 때문입니다.',
      },
      {
        q: '이것은 백신인가요?',
        a: '아니요. 분명히 말씀드리는 편이 낫습니다. 도구는 이미지, 글꼴, 포함된 바이너리 스트림에서 악성 콘텐츠를 분석하지 않습니다. 선언된 자동 실행 진입점을 제거할 뿐 그 이상은 하지 않습니다. 따라서 PDF에는 이 도구가 감지하지 못하는 위험이 남아 있을 수 있으며, 출처가 의심스러운 파일은 정리한 뒤에도 의심스러운 파일입니다.',
      },
      {
        q: '정리하면 화면 표시가 달라지나요?',
        a: '아니요. 텍스트, 이미지, 레이아웃, 링크는 그대로이며 자동 실행 지침만 사라집니다. 다만 계산이 스크립트에 의존하던 양식은 더 이상 스스로 계산하지 않습니다. 의도한 것이지만, 업무용 양식을 정리하기 전에 알아 두는 것이 좋습니다.',
      },
    ],
    ru: [
      {
        q: 'Что именно убирает инструмент очистки VellumPDF?',
        a: 'Он убирает код JavaScript, встроенный в PDF, действия, запрограммированные на автоматическое выполнение при открытии, а также действия, привязанные к кликабельным ссылкам, — механизмы, которые порой используются со злым умыслом.',
      },
      {
        q: 'Изменяет ли очистка видимое содержимое документа?',
        a: 'Нет, текст, изображения и вёрстка остаются без изменений. Удаляются только невидимые активные элементы.',
      },
      {
        q: 'Этот инструмент бесплатный и работает ли он без подключения к интернету?',
        a: 'Да, анализ и очистка выполняются целиком в вашем браузере, без отправки файла на сервер. PDF, защищённый паролем, сначала нужно разблокировать, чтобы его можно было очистить.',
      },
      {
        q: 'Что именно убирается с технической точки зрения?',
        a: 'Четыре точки входа, которые структура PDF объявляет явно: действие, выполняемое при открытии файла, дополнительные действия каталога и страниц, скрипты, встроенные в дерево имён, и действия типа «скрипт», заданные на аннотации. Обычные гиперссылки не затрагиваются: ссылка — это не механизм выполнения.',
      },
      {
        q: 'Это антивирус?',
        a: 'Нет, и лучше сказать об этом прямо. Инструмент не анализирует ни изображения, ни шрифты, ни встроенные двоичные потоки в поисках вредоносного содержимого. Он убирает объявленные точки входа автоматизации, и не более. Поэтому PDF может по-прежнему нести риск, которого этот инструмент не видит, а файл сомнительного происхождения остаётся сомнительным и после очистки.',
      },
      {
        q: 'Меняет ли очистка что-нибудь в отображении?',
        a: 'Нет. Текст, изображения, вёрстка и ссылки остаются прежними; исчезают только инструкции автоматического выполнения. Форма, вычисления в которой опирались на скрипты, перестанет сама вычисляться — это и есть цель, но лучше знать об этом до очистки рабочей формы.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 的清理工具究竟移除了什么？',
        a: '它会移除 PDF 中内嵌的 JavaScript 代码、设定为在打开时自动执行的操作，以及附在可点击链接上的操作——这些机制有时会被用于恶意目的。',
      },
      {
        q: '清理会修改文档中可见的内容吗？',
        a: '不会，文字、图片和版式保持不变。只有看不见的活动元素会被删除。',
      },
      {
        q: '这个工具免费吗，能离线使用吗？',
        a: '是的，分析和清理完全在您的浏览器中进行，不会把文件发送到服务器。受密码保护的 PDF，必须先解除密码，才能进行清理。',
      },
      {
        q: '从技术上讲，究竟移除了什么？',
        a: '四个 PDF 结构明确声明的入口：文件打开时执行的操作、目录和页面上的附加操作、名称树中内嵌的脚本，以及设在批注上的脚本类操作。普通的超链接不会被触及：链接不是一种执行机制。',
      },
      {
        q: '这是杀毒软件吗？',
        a: '不是，最好把这一点说清楚。这个工具不会分析图片、字体，也不会分析内嵌的二进制流，来查找恶意内容。它只移除所声明的自动化入口，仅此而已。因此，PDF 可能仍然带有这个工具看不到的风险，来源可疑的文件，在清理之后仍然可疑。',
      },
      {
        q: '清理会改变显示效果吗？',
        a: '不会。文字、图片、版式和链接保持一致；消失的只是自动执行的指令。不过，其计算依赖脚本的表单，将不再自动计算——这正是想要的结果，但在清理一份正在使用的表单之前，最好先了解这一点。',
      },
    ],
    pl: [
      {
        q: 'Co dokładnie usuwa narzędzie czyszczące VellumPDF?',
        a: 'Usuwa kod JavaScript wbudowany w plik PDF, akcje zaprogramowane do automatycznego wykonania przy otwarciu pliku, a także te powiązane z klikalnymi linkami — mechanizmy czasem wykorzystywane w złośliwych celach.',
      },
      {
        q: 'Czy czyszczenie zmienia widoczną treść dokumentu?',
        a: 'Nie, tekst, obrazy i układ pozostają bez zmian. Usuwane są tylko niewidoczne elementy aktywne.',
      },
      {
        q: 'Czy to narzędzie jest darmowe i działa offline?',
        a: 'Tak, analiza i czyszczenie odbywają się w całości w Twojej przeglądarce, bez wysyłania pliku na serwer. Plik PDF zabezpieczony hasłem trzeba najpierw odblokować, zanim będzie można go wyczyścić.',
      },
      {
        q: 'Co dokładnie jest usuwane, technicznie rzecz biorąc?',
        a: 'Cztery punkty wejścia, które struktura pliku PDF jawnie deklaruje: akcja wykonywana przy otwarciu pliku, dodatkowe akcje katalogu i stron, skrypty wbudowane w drzewo nazw oraz akcje typu skrypt umieszczone w adnotacji. Zwykłe hiperłącza nie są dotknięte: link nie jest mechanizmem wykonawczym.',
      },
      {
        q: 'Czy to jest antywirus?',
        a: 'Nie, i lepiej to jasno powiedzieć. Narzędzie nie analizuje ani obrazów, ani czcionek, ani binarnych strumieni wbudowanych w poszukiwaniu złośliwej treści. Usuwa zadeklarowane punkty wejścia automatyzacji, nic więcej. Plik PDF może więc zachować ryzyko, którego to narzędzie nie wykrywa, a plik o wątpliwym pochodzeniu pozostaje wątpliwy po wyczyszczeniu.',
      },
      {
        q: 'Czy czyszczenie coś zmienia w wyświetlaniu?',
        a: 'Nie. Tekst, obrazy, układ i linki pozostają identyczne; znikają tylko instrukcje automatycznego wykonania. Jednak formularz, którego obliczenia zależały od skryptów, przestanie liczyć samodzielnie — to zamierzony cel, ale warto o tym wiedzieć przed wyczyszczeniem roboczego formularza.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF’in temizleme aracı tam olarak neyi kaldırır?',
        a: 'PDF’e gömülü JavaScript kodunu, dosya açılırken otomatik olarak çalıştırılmak üzere programlanan eylemleri, ve tıklanabilir bağlantılarla ilişkili olanları kaldırır — bazen kötü amaçlarla kullanılan mekanizmalar.',
      },
      {
        q: 'Temizleme belgenin görünür içeriğini değiştiriyor mu?',
        a: 'Hayır, metin, görseller ve düzen değişmeden kalır. Yalnızca görünmez aktif öğeler kaldırılır.',
      },
      {
        q: 'Bu araç ücretsiz mi ve çevrimdışı mı çalışıyor?',
        a: 'Evet, analiz ve temizleme tamamen tarayıcınızda gerçekleşir, dosyayı bir sunucuya göndermeden. Parola korumalı bir PDF, temizlenmeden önce önce kilidinin açılması gerekir.',
      },
      {
        q: 'Teknik olarak tam olarak ne kaldırılıyor?',
        a: 'PDF yapısının açıkça bildirdiği dört giriş noktası: dosya açılırken çalıştırılan eylem, kataloğun ve sayfaların ek eylemleri, ad ağacına gömülü betikler, ve bir açıklamaya yerleştirilen betik türü eylemler. Sıradan köprüler etkilenmez: bir bağlantı bir çalıştırma mekanizması değildir.',
      },
      {
        q: 'Bu bir antivirüs mü?',
        a: 'Hayır, ve bunu açıkça söylemek daha iyi. Araç, kötü amaçlı içerik için ne görselleri, ne yazı tiplerini, ne de gömülü ikili akışları analiz eder. Bildirilen otomasyon giriş noktalarını kaldırır, başka bir şey değil. Bir PDF, dolayısıyla bu aracın tespit etmediği bir riski koruyabilir, ve şüpheli kaynaklı bir dosya temizlemeden sonra da şüpheli kalır.',
      },
      {
        q: 'Temizleme görüntülemede bir şeyi değiştiriyor mu?',
        a: 'Hayır. Metin, görseller, düzen ve bağlantılar aynı kalır; yalnızca otomatik çalıştırma talimatları kaybolur. Ancak, hesaplamaları betiklere bağlı olan bir form artık kendi kendine hesaplamayacaktır — bu amaçtır, ama bir çalışma formunu temizlemeden önce bunu bilmekte fayda var.',
      },
    ],
    id: [
      {
        q: 'Apa sebenarnya yang dihapus oleh alat pembersih VellumPDF?',
        a: 'Alat ini menghapus kode JavaScript yang tertanam dalam PDF, tindakan yang diprogram untuk berjalan otomatis saat dibuka, serta yang melekat pada tautan yang dapat diklik — mekanisme yang terkadang digunakan untuk tujuan jahat.',
      },
      {
        q: 'Apakah pembersihan mengubah isi dokumen yang terlihat?',
        a: 'Tidak, teks, gambar, dan tata letak tetap tidak berubah. Hanya elemen aktif tak terlihat yang dihapus.',
      },
      {
        q: 'Apakah alat ini gratis dan berfungsi tanpa koneksi internet?',
        a: 'Ya, analisis dan pembersihan berlangsung sepenuhnya di peramban Anda, tanpa mengirim berkas ke server. PDF yang dilindungi kata sandi harus dibuka kuncinya terlebih dahulu sebelum dapat dibersihkan.',
      },
      {
        q: 'Apa sebenarnya yang dihapus, secara teknis?',
        a: 'Empat titik masuk yang dinyatakan secara eksplisit dalam struktur PDF: tindakan yang dijalankan saat berkas dibuka, tindakan tambahan pada katalog dan halaman, skrip yang tertanam dalam pohon nama, dan tindakan bertipe skrip yang ditempatkan pada anotasi. Tautan hiperteks biasa tidak disentuh: tautan bukan mekanisme eksekusi.',
      },
      {
        q: 'Apakah ini sebuah antivirus?',
        a: 'Tidak, dan lebih baik menyatakannya dengan jelas. Alat ini tidak menganalisis gambar, font, maupun aliran biner tertanam untuk mencari isi berbahaya. Alat ini hanya menghapus titik masuk otomasi yang dinyatakan, tidak lebih. PDF karenanya masih bisa membawa risiko yang tidak terlihat oleh alat ini, dan berkas dari sumber yang mencurigakan tetap mencurigakan setelah dibersihkan.',
      },
      {
        q: 'Apakah pembersihan mengubah sesuatu pada tampilan?',
        a: 'Tidak. Teks, gambar, tata letak, dan tautan tetap sama; hanya instruksi eksekusi otomatis yang hilang. Namun, formulir yang perhitungannya bergantung pada skrip akan berhenti menghitung sendiri — itulah tujuan yang dimaksudkan, tetapi sebaiknya diketahui sebelum membersihkan formulir kerja.',
      },
    ],
    nl: [
      {
        q: 'Wat verwijdert de opschoontool van VellumPDF precies?',
        a: 'Hij verwijdert de JavaScript-code die in de pdf is ingebed, de acties die automatisch worden uitgevoerd bij het openen van het bestand, evenals de acties die zijn gekoppeld aan klikbare links — mechanismen die soms met kwaadaardige bedoelingen worden gebruikt.',
      },
      {
        q: 'Verandert het opschonen de zichtbare inhoud van het document?',
        a: 'Nee, de tekst, de afbeeldingen en de opmaak blijven ongewijzigd. Alleen de onzichtbare actieve elementen worden verwijderd.',
      },
      {
        q: 'Is deze tool gratis en werkt hij offline?',
        a: 'Ja, de analyse en het opschonen gebeuren volledig in uw browser, zonder het bestand naar een server te sturen. Een met een wachtwoord beveiligde pdf moet eerst worden ontgrendeld voordat hij kan worden opgeschoond.',
      },
      {
        q: 'Wat wordt er precies verwijderd, technisch gezien?',
        a: 'Vier toegangspunten die expliciet in de structuur van de pdf zijn vastgelegd: de actie die wordt uitgevoerd bij het openen van het bestand, de aanvullende acties van de catalogus en de pagina’s, de scripts die zijn ingebed in de namenboom, en de scriptacties die zijn geplaatst in een annotatie. Gewone hyperlinks worden niet aangetast: een link is geen uitvoeringsmechanisme.',
      },
      {
        q: 'Is dit een antivirus?',
        a: 'Nee, en dat is beter duidelijk te zeggen. De tool analyseert noch de afbeeldingen, noch de lettertypen, noch de ingebedde binaire gegevensstromen op zoek naar kwaadaardige inhoud. Hij verwijdert alleen de expliciet vastgelegde automatiseringstoegangspunten, niets meer. Een pdf kan dus een risico behouden dat deze tool niet detecteert, en een bestand van twijfelachtige herkomst blijft twijfelachtig na het opschonen.',
      },
      {
        q: 'Verandert het opschonen iets aan de weergave?',
        a: 'Nee. De tekst, de afbeeldingen, de opmaak en de links blijven identiek; alleen de instructies voor automatische uitvoering verdwijnen. Een formulier waarvan de berekeningen afhingen van scripts zal echter niet meer zelf berekenen — dat is precies het doel, maar het is goed dit te weten voordat u een werkformulier opschoont.',
      },
    ],
    vi: [
      {
        q: 'Công cụ làm sạch của VellumPDF loại bỏ chính xác những gì?',
        a: 'Nó loại bỏ mã JavaScript được nhúng trong PDF, các thao tác được lập trình để tự động chạy khi mở tệp, cũng như những thao tác gắn với các liên kết có thể nhấp — những cơ chế đôi khi bị lợi dụng cho mục đích xấu.',
      },
      {
        q: 'Việc làm sạch có làm thay đổi nội dung hiển thị của tài liệu không?',
        a: 'Không, văn bản, hình ảnh và bố cục vẫn giữ nguyên. Chỉ những phần tử hoạt động vô hình mới bị xóa.',
      },
      {
        q: 'Công cụ này có miễn phí và hoạt động ngoại tuyến không?',
        a: 'Có, việc phân tích và làm sạch diễn ra hoàn toàn trong trình duyệt của bạn, không gửi tệp lên máy chủ. Một PDF được bảo vệ bằng mật khẩu cần được mở khóa trước khi có thể làm sạch.',
      },
      {
        q: 'Về mặt kỹ thuật, chính xác thì những gì bị loại bỏ?',
        a: 'Bốn điểm khởi chạy mà cấu trúc của PDF khai báo rõ ràng: thao tác được kích hoạt khi mở tệp, các thao tác bổ sung của danh mục và của các trang, các script được nhúng trong cây tên, và các thao tác dạng script gắn trên một chú thích. Các siêu liên kết thông thường không bị ảnh hưởng: một liên kết không phải là một cơ chế thực thi.',
      },
      {
        q: 'Đây có phải là một phần mềm diệt vi-rút không?',
        a: 'Không, và tốt hơn hết nên nói rõ điều này. Công cụ này không quét hình ảnh, phông chữ, hay các luồng nhị phân được nhúng để tìm nội dung độc hại. Nó chỉ loại bỏ các điểm khởi chạy tự động hóa đã được khai báo, không hơn không kém. Vì vậy, một PDF vẫn có thể mang một rủi ro mà công cụ này không thấy được, và một tệp có nguồn gốc đáng ngờ vẫn đáng ngờ sau khi làm sạch.',
      },
      {
        q: 'Việc làm sạch có làm thay đổi gì đến cách hiển thị không?',
        a: 'Không. Văn bản, hình ảnh, bố cục và liên kết vẫn giữ nguyên; chỉ có các lệnh thực thi tự động biến mất. Tuy nhiên, một biểu mẫu mà các phép tính dựa vào script sẽ không còn tự tính toán được nữa — đây chính là mục đích của việc này, nhưng tốt hơn nên biết trước điều đó trước khi làm sạch một biểu mẫu đang sử dụng.',
      },
    ],
  },

  compresser: {
    fr: [
      {
        q: 'Quel niveau de compression choisir pour réduire la taille d’un PDF ?',
        a: '« Recommandé », le niveau proposé d’office, recompresse seulement les images trop lourdes (plus grand côté ramené à 2000 pixels, JPEG de qualité 0,75) et garde le texte sélectionnable. « Léger (sans perte) » réécrit le fichier sans toucher aux images. « Équilibré » et « Maximum » transforment chaque page en image JPEG, ce qui réduit davantage le poids mais rend le texte non sélectionnable. Commencez par « Recommandé » et gardez les deux derniers pour les scans.',
      },
      {
        q: 'La compression conserve-t-elle le texte sélectionnable ?',
        a: 'Oui avec « Recommandé » et « Léger (sans perte) », qui ne touchent pas au texte : le premier ne recompresse que les images, le second ne recompresse rien. Les niveaux « Équilibré » et « Maximum » convertissent chaque page en image, donc le texte n’est plus sélectionnable ni cherchable après compression.',
      },
      {
        q: 'VellumPDF peut-il compresser un PDF protégé par mot de passe ?',
        a: 'Non, un fichier chiffré doit d’abord être déverrouillé. La compression elle-même est gratuite et calculée sur votre appareil, sans envoi du document à un serveur.',
      },
          {
        q: 'Pourquoi le fichier obtenu peut-il être plus lourd que l’original ?',
        a: 'Sur un fichier déjà optimisé, la réécriture n’apporte parfois aucun gain : « Léger (sans perte) » peut produire un résultat un peu plus lourd, et « Équilibré » ou « Maximum » alourdissent souvent un PDF fait de texte pur. « Recommandé » ne remplace une image que si sa nouvelle version est plus légère. Quand le résultat pèse plus, VellumPDF l’indique en pourcentage et propose « Garder l’original ».',
      },
      {
        q: 'Les niveaux « Équilibré » et « Maximum » compressent-ils uniquement les images du document ?',
        a: 'Non, ils rastérisent chaque page entière en JPEG, qu’elle contienne à l’origine du texte ou une image de scan, puis reconstruisent un nouveau PDF fait uniquement de ces images. C’est « Recommandé » qui compresse uniquement les images : il laisse intacts le texte, les dessins vectoriels et les images qu’il ne sait pas traiter sans risque (couleurs CMYK, images masquées, JPEG 2000, JBIG2).',
      },
      {
        q: 'Quels réglages précis distinguent « Équilibré » de « Maximum » ?',
        a: '« Équilibré » rend chaque page à une échelle de 1,5 avec une qualité JPEG de 0,72 ; « Maximum » descend à une échelle de 1,1 et une qualité de 0,5. Plus l’échelle et la qualité diminuent, plus l’image perd en netteté et en poids — un compromis à évaluer selon que vos pages contiennent surtout du texte fin ou de simples photographies.',
      },
      {
        q: 'Comment faire tenir un PDF sous une limite de taille imposée par un formulaire en ligne ?',
        a: 'Cochez « Taille visée » et indiquez la « Taille maximale », en Ko ou en Mo. VellumPDF essaie alors jusqu’à huit réglages de plus en plus forts : d’abord les images seules, le texte restant du texte, puis, en dernier recours seulement, la conversion des pages en images, signalée par un avertissement. Si la cible reste hors d’atteinte, il le dit et livre le meilleur résultat obtenu.',
      },
      {
        q: 'Peut-on passer les images en niveaux de gris ou retirer les métadonnées en compressant ?',
        a: 'Oui. Avec « Recommandé », la case « Images en niveaux de gris » convertit les images recompressées en gris, utile pour un document destiné à l’impression en noir. La case « Retirer les métadonnées », valable à tous les niveaux, efface le titre, l’auteur, le sujet, les mots-clés, le créateur, le producteur, les dates et les données XMP. La case « Retirer les annotations » supprime commentaires, surlignages et notes, en gardant liens et champs de formulaire.',
      },
    ],
    de: [
      {
        q: 'Welche Kompressionsstufe wählt man, um ein PDF kleiner zu machen?',
        a: '«Empfohlen», die voreingestellte Stufe, komprimiert nur zu schwere Bilder neu (längste Seite auf 2000 Pixel begrenzt, JPEG-Qualität 0,75) und lässt den Text auswählbar. «Leicht (verlustfrei)» schreibt die Datei neu, ohne die Bilder anzutasten. «Ausgewogen» und «Maximal» wandeln jede Seite in ein JPEG-Bild um: Das spart mehr Gewicht, macht den Text aber nicht mehr auswählbar. Beginnen Sie mit «Empfohlen» und behalten Sie die beiden letzten Stufen für Scans vor.',
      },
      {
        q: 'Bleibt der Text nach der Komprimierung markierbar?',
        a: 'Ja, mit «Empfohlen» und «Leicht (verlustfrei)», die den Text nicht antasten: Die erste Stufe komprimiert nur die Bilder neu, die zweite gar nichts. «Ausgewogen» und «Maximal» wandeln jede Seite in ein Bild um, sodass der Text nach der Komprimierung weder auswählbar noch durchsuchbar ist.',
      },
      {
        q: 'Kann VellumPDF ein passwortgeschütztes PDF komprimieren?',
        a: 'Nein, eine verschlüsselte Datei muss zuerst entsperrt werden. Die Komprimierung selbst ist kostenlos und wird auf Ihrem Gerät berechnet, ohne dass das Dokument an einen Server gesendet wird.',
      },
          {
        q: 'Warum kann die erzeugte Datei schwerer sein als das Original?',
        a: 'Bei einer bereits optimierten Datei bringt das Neuschreiben manchmal nichts: «Leicht (verlustfrei)» kann ein etwas schwereres Ergebnis liefern, und «Ausgewogen» oder «Maximal» machen ein reines Text-PDF oft schwerer. «Empfohlen» ersetzt ein Bild nur, wenn die neue Fassung leichter ist. Ist das Ergebnis schwerer, zeigt VellumPDF dies in Prozent an und bietet «Original behalten» an.',
      },
      {
        q: 'Komprimieren die Stufen «Ausgewogen» und «Maximal» nur die Bilder des Dokuments?',
        a: 'Nein, sie rastern jede ganze Seite als JPEG, ob sie ursprünglich Text oder ein Scanbild enthält, und bauen daraus ein neues PDF nur aus diesen Bildern. Nur die Bilder komprimiert «Empfohlen»: Text, Vektorgrafiken und Bilder, die es nicht gefahrlos behandeln kann (CMYK-Farben, maskierte Bilder, JPEG 2000, JBIG2), bleiben unverändert.',
      },
      {
        q: 'Welche genauen Einstellungen unterscheiden «Ausgewogen» von «Maximal»?',
        a: '«Ausgewogen» rendert jede Seite mit einem Massstab von 1,5 und einer JPEG-Qualität von 0,72; «Maximal» senkt dies auf einen Massstab von 1,1 und eine Qualität von 0,5. Je stärker Massstab und Qualität sinken, desto mehr verliert das Bild an Schärfe und Gewicht — abzuwägen danach, ob Ihre Seiten vor allem feinen Text oder einfache Fotos enthalten.',
      },
      {
        q: 'Wie bekomme ich ein PDF unter eine von einem Online-Formular vorgegebene Grössenbeschränkung?',
        a: 'Kreuzen Sie «Angestrebte Grösse» an und geben Sie die «Maximale Grösse» in KB oder MB ein. VellumPDF versucht dann bis zu acht immer stärkere Einstellungen: zuerst nur die Bilder, der Text bleibt Text, und erst als letztes Mittel die Umwandlung der Seiten in Bilder, mit einem Hinweis. Bleibt das Ziel unerreichbar, sagt es das und liefert das beste erreichte Ergebnis.',
      },
      {
        q: 'Lassen sich beim Komprimieren die Bilder in Graustufen umwandeln oder die Metadaten entfernen?',
        a: 'Ja. Mit «Empfohlen» wandelt das Feld «Bilder in Graustufen» die neu komprimierten Bilder in Grau um, nützlich für ein Dokument, das schwarz-weiss gedruckt wird. Das Feld «Metadaten entfernen» gilt für alle Stufen und löscht Titel, Autor, Betreff, Schlagwörter, Ersteller, Hersteller, Datumsangaben und die XMP-Daten. Das Feld «Anmerkungen entfernen» löscht Kommentare, Hervorhebungen und Notizen und behält Links und Formularfelder.',
      },
    ],
    it: [
      {
        q: 'Quale livello di compressione scegliere per ridurre la dimensione di un PDF?',
        a: '«Consigliato», il livello proposto di default, ricomprime solo le immagini troppo pesanti (lato maggiore ridotto a 2000 pixel, JPEG di qualità 0,75) e lascia il testo selezionabile. «Leggero (senza perdita)» riscrive il file senza toccare le immagini. «Bilanciato» e «Massimo» trasformano ogni pagina in un’immagine JPEG, il che riduce di più il peso ma rende il testo non selezionabile. Cominci da «Consigliato» e riservi gli ultimi due alle scansioni.',
      },
      {
        q: 'La compressione mantiene il testo selezionabile?',
        a: 'Sì con «Consigliato» e «Leggero (senza perdita)», che non toccano il testo: il primo ricomprime solo le immagini, il secondo non ricomprime nulla. I livelli «Bilanciato» e «Massimo» convertono ogni pagina in immagine, quindi il testo non è più selezionabile né ricercabile dopo la compressione.',
      },
      {
        q: 'VellumPDF può comprimere un PDF protetto da password?',
        a: 'No, un file cifrato deve prima essere sbloccato. La compressione in sé è gratuita e calcolata sul Suo dispositivo, senza inviare il documento a un server.',
      },
          {
        q: 'Perché il file ottenuto può risultare più pesante dell’originale?',
        a: 'Su un file già ottimizzato la riscrittura a volte non porta alcun guadagno: «Leggero (senza perdita)» può produrre un risultato un po’ più pesante, e «Bilanciato» o «Massimo» appesantiscono spesso un PDF di solo testo. «Consigliato» sostituisce un’immagine solo se la nuova versione è più leggera. Quando il risultato pesa di più, VellumPDF lo indica in percentuale e propone «Mantieni l’originale».',
      },
      {
        q: 'I livelli «Bilanciato» e «Massimo» comprimono solo le immagini del documento?',
        a: 'No, rasterizzano ogni pagina intera in JPEG, che contenga in origine testo o un’immagine di scansione, poi ricostruiscono un nuovo PDF fatto solo di queste immagini. È «Consigliato» a comprimere solo le immagini: lascia intatti il testo, i disegni vettoriali e le immagini che non sa trattare senza rischi (colori CMYK, immagini mascherate, JPEG 2000, JBIG2).',
      },
      {
        q: 'Quali impostazioni precise distinguono «Bilanciato» da «Massimo»?',
        a: '«Bilanciato» rende ogni pagina a una scala di 1,5 con una qualità JPEG di 0,72; «Massimo» scende a una scala di 1,1 e una qualità di 0,5. Più scala e qualità diminuiscono, più l’immagine perde nitidezza e peso — un compromesso da valutare secondo che le Sue pagine contengano soprattutto testo fine o semplici fotografie.',
      },
      {
        q: 'Come far rientrare un PDF sotto un limite di dimensione imposto da un modulo online?',
        a: 'Selezioni «Dimensione desiderata» e indichi la «Dimensione massima», in KB o MB. VellumPDF prova allora fino a otto impostazioni sempre più forti: prima solo le immagini, con il testo che resta testo, poi, solo come ultima risorsa, la conversione delle pagine in immagini, segnalata da un avviso. Se l’obiettivo resta irraggiungibile, lo dice e consegna il miglior risultato ottenuto.',
      },
      {
        q: 'Si possono convertire le immagini in scala di grigi o rimuovere i metadati durante la compressione?',
        a: 'Sì. Con «Consigliato», la casella «Immagini in scala di grigi» converte in grigio le immagini ricompresse, utile per un documento da stampare in bianco e nero. La casella «Rimuovi i metadati», valida per tutti i livelli, elimina titolo, autore, oggetto, parole chiave, creatore, produttore, date e i dati XMP. La casella «Rimuovi le annotazioni» elimina commenti, evidenziazioni e note, conservando link e campi dei moduli.',
      },
    ],
    en: [
      {
        q: 'Which compression level should I choose to shrink a PDF?',
        a: '“Recommended”, the default level, recompresses only oversized images (longest side brought down to 2000 pixels, JPEG quality 0.75) and keeps the text selectable. “Light (lossless)” rewrites the file without touching the images. “Balanced” and “Maximum” turn every page into a JPEG image, which saves more weight but makes the text unselectable. Start with “Recommended” and keep the last two for scans.',
      },
      {
        q: 'Does compression keep the text selectable?',
        a: 'Yes with “Recommended” and “Light (lossless)”, which leave the text alone: the first recompresses only the images, the second recompresses nothing. The “Balanced” and “Maximum” levels turn each page into an image, so the text is no longer selectable or searchable after compression.',
      },
      {
        q: 'Can VellumPDF compress a password-protected PDF?',
        a: 'No, an encrypted file must be unlocked first. Compression itself is free and computed on your device, without the document being sent to a server.',
      },
          {
        q: 'Why can the resulting file end up heavier than the original?',
        a: 'On an already optimised file, rewriting sometimes gains nothing: “Light (lossless)” can produce a slightly heavier result, and “Balanced” or “Maximum” often make a text-only PDF heavier. “Recommended” replaces an image only when its new version is lighter. When the result weighs more, VellumPDF shows it as a percentage and offers “Keep the original”.',
      },
      {
        q: 'Do the ‘Balanced’ and ‘Maximum’ levels compress only the document’s images?',
        a: 'No, they rasterise every whole page to JPEG, whether it originally held text or a scanned image, then rebuild a new PDF made only of those images. It is “Recommended” that compresses only the images: it leaves the text, the vector drawings and the images it cannot handle safely (CMYK colours, masked images, JPEG 2000, JBIG2) untouched.',
      },
      {
        q: 'What exact settings distinguish ‘Balanced’ from ‘Maximum’?',
        a: '‘Balanced’ renders each page at a scale of 1.5 with a JPEG quality of 0.72; ‘Maximum’ drops to a scale of 1.1 and a quality of 0.5. The lower the scale and quality, the more the image loses sharpness and weight — a trade-off to weigh depending on whether your pages hold mostly fine text or simple photographs.',
      },
      {
        q: 'How do I get a PDF under a size limit set by an online form?',
        a: 'Tick “Target size” and enter the “Maximum size”, in KB or MB. VellumPDF then tries up to eight increasingly strong settings: first the images alone, the text staying text, and only as a last resort turning the pages into images, flagged by a warning. If the target stays out of reach, it says so and delivers the best result it got.',
      },
      {
        q: 'Can the images be turned to grayscale, or the metadata removed, while compressing?',
        a: 'Yes. With “Recommended”, the “Grayscale images” box turns the recompressed images grey, which suits a document meant for black-and-white printing. The “Remove metadata” box, available at every level, clears the title, author, subject, keywords, creator, producer, dates and XMP data. The “Remove annotations” box deletes comments, highlights and notes, keeping links and form fields.',
      },
    ],
    es: [
      {
        q: '¿Qué nivel de compresión elegir para reducir el tamaño de un PDF?',
        a: '«Recomendado», el nivel propuesto por defecto, recomprime solo las imágenes demasiado pesadas (lado mayor reducido a 2000 píxeles, JPEG de calidad 0,75) y mantiene el texto seleccionable. «Ligero (sin pérdida)» reescribe el archivo sin tocar las imágenes. «Equilibrado» y «Máximo» convierten cada página en una imagen JPEG, lo que reduce más el peso pero deja el texto no seleccionable. Empiece por «Recomendado» y reserve los dos últimos para los escaneos.',
      },
      {
        q: '¿La compresión mantiene el texto seleccionable?',
        a: 'Sí con «Recomendado» y «Ligero (sin pérdida)», que no tocan el texto: el primero solo recomprime las imágenes, el segundo no recomprime nada. Los niveles «Equilibrado» y «Máximo» convierten cada página en imagen, así que el texto deja de ser seleccionable y buscable tras la compresión.',
      },
      {
        q: '¿Puede VellumPDF comprimir un PDF protegido por contraseña?',
        a: 'No, un archivo cifrado debe desbloquearse primero. La compresión en sí es gratuita y se calcula en su dispositivo, sin enviar el documento a un servidor.',
      },
      {
        q: '¿Por qué el archivo obtenido puede pesar más que el original?',
        a: 'En un archivo ya optimizado, la reescritura a veces no aporta ninguna ganancia: «Ligero (sin pérdida)» puede dar un resultado algo más pesado, y «Equilibrado» o «Máximo» suelen hacer más pesado un PDF de solo texto. «Recomendado» solo sustituye una imagen si su nueva versión es más ligera. Cuando el resultado pesa más, VellumPDF lo indica en porcentaje y ofrece «Conservar el original».',
      },
      {
        q: '¿Los niveles «Equilibrado» y «Máximo» comprimen únicamente las imágenes del documento?',
        a: 'No, rasterizan cada página entera en JPEG, contenga en origen texto o una imagen escaneada, y reconstruyen un nuevo PDF hecho solo de esas imágenes. Es «Recomendado» el que comprime solo las imágenes: deja intactos el texto, los dibujos vectoriales y las imágenes que no puede tratar sin riesgo (colores CMYK, imágenes enmascaradas, JPEG 2000, JBIG2).',
      },
      {
        q: '¿Qué ajustes precisos distinguen «Equilibrado» de «Máximo»?',
        a: '«Equilibrado» renderiza cada página a una escala de 1,5 con una calidad JPEG de 0,72; «Máximo» baja a una escala de 1,1 y una calidad de 0,5. Cuanto más disminuyen la escala y la calidad, más pierde la imagen nitidez y peso — un compromiso que hay que evaluar según si sus páginas contienen sobre todo texto fino o simples fotografías.',
      },
      {
        q: '¿Cómo lograr que un PDF quede por debajo de un límite de tamaño impuesto por un formulario en línea?',
        a: 'Marque «Tamaño deseado» e indique el «Tamaño máximo», en KB o MB. VellumPDF prueba entonces hasta ocho ajustes cada vez más fuertes: primero solo las imágenes, con el texto que sigue siendo texto, y solo como último recurso la conversión de las páginas en imágenes, señalada con un aviso. Si el objetivo sigue fuera de alcance, lo dice y entrega el mejor resultado obtenido.',
      },
      {
        q: '¿Se pueden pasar las imágenes a escala de grises o quitar los metadatos al comprimir?',
        a: 'Sí. Con «Recomendado», la casilla «Imágenes en escala de grises» convierte a gris las imágenes recomprimidas, útil para un documento que se imprimirá en blanco y negro. La casilla «Quitar los metadatos», válida en todos los niveles, borra el título, el autor, el asunto, las palabras clave, el creador, el productor, las fechas y los datos XMP. La casilla «Quitar las anotaciones» elimina comentarios, resaltados y notas, y conserva los enlaces y los campos de formulario.',
      },
    ],
    pt: [
      {
        q: 'Que nível de compressão escolher para reduzir o tamanho de um PDF?',
        a: '«Recomendado», o nível proposto por padrão, recomprime só as imagens pesadas demais (lado maior reduzido a 2000 pixels, JPEG de qualidade 0,75) e mantém o texto selecionável. «Leve (sem perda)» regrava o arquivo sem mexer nas imagens. «Equilibrado» e «Máximo» transformam cada página em uma imagem JPEG, o que reduz mais o peso, mas deixa o texto não selecionável. Comece por «Recomendado» e reserve os dois últimos para digitalizações.',
      },
      {
        q: 'A compressão mantém o texto selecionável?',
        a: 'Sim com «Recomendado» e «Leve (sem perda)», que não mexem no texto: o primeiro só recomprime as imagens, o segundo não recomprime nada. Os níveis «Equilibrado» e «Máximo» convertem cada página em imagem, então o texto deixa de ser selecionável e pesquisável após a compressão.',
      },
      {
        q: 'O VellumPDF consegue comprimir um PDF protegido por senha?',
        a: 'Não, um arquivo criptografado precisa ser desbloqueado primeiro. A compressão em si é gratuita e calculada no seu dispositivo, sem enviar o documento a um servidor.',
      },
      {
        q: 'Por que o arquivo obtido pode pesar mais que o original?',
        a: 'Em um arquivo já otimizado, a regravação às vezes não traz ganho: «Leve (sem perda)» pode gerar um resultado um pouco mais pesado, e «Equilibrado» ou «Máximo» costumam deixar mais pesado um PDF só de texto. «Recomendado» só substitui uma imagem se a nova versão for mais leve. Quando o resultado pesa mais, o VellumPDF indica isso em porcentagem e oferece «Manter o original».',
      },
      {
        q: 'Os níveis «Equilibrado» e «Máximo» comprimem apenas as imagens do documento?',
        a: 'Não, eles rasterizam cada página inteira em JPEG, contenha ela originalmente texto ou uma imagem digitalizada, e reconstroem um novo PDF feito apenas dessas imagens. É o «Recomendado» que comprime só as imagens: ele deixa intactos o texto, os desenhos vetoriais e as imagens que não sabe tratar sem risco (cores CMYK, imagens mascaradas, JPEG 2000, JBIG2).',
      },
      {
        q: 'Que ajustes precisos distinguem «Equilibrado» de «Máximo»?',
        a: '«Equilibrado» renderiza cada página em escala 1,5 com qualidade JPEG de 0,72; «Máximo» desce para escala 1,1 e qualidade 0,5. Quanto mais a escala e a qualidade diminuem, mais a imagem perde nitidez e peso — um meio-termo a avaliar conforme as suas páginas contenham sobretudo texto fino ou simples fotografias.',
      },
      {
        q: 'Como fazer um PDF ficar abaixo de um limite de tamanho imposto por um formulário on-line?',
        a: 'Marque «Tamanho desejado» e informe o «Tamanho máximo», em KB ou MB. O VellumPDF tenta então até oito ajustes cada vez mais fortes: primeiro só as imagens, com o texto continuando texto, e só em último caso a conversão das páginas em imagens, sinalizada por um aviso. Se a meta continuar fora de alcance, ele avisa e entrega o melhor resultado obtido.',
      },
      {
        q: 'É possível passar as imagens para escala de cinza ou remover os metadados ao comprimir?',
        a: 'Sim. Com «Recomendado», a caixa «Imagens em escala de cinza» converte para cinza as imagens recomprimidas, útil para um documento que será impresso em preto e branco. A caixa «Remover os metadados», válida em todos os níveis, apaga o título, o autor, o assunto, as palavras-chave, o criador, o produtor, as datas e os dados XMP. A caixa «Remover as anotações» apaga comentários, destaques e notas, mantendo os links e os campos de formulário.',
      },
    ],
    hi: [
      {
        q: 'PDF का आकार घटाने के लिए कौन-सा कंप्रेशन स्तर चुनें?',
        a: '“अनुशंसित”, जो पहले से चुना हुआ स्तर है, सिर्फ़ बहुत भारी इमेज को दोबारा कंप्रेस करता है (सबसे लंबी भुजा 2000 पिक्सेल तक, JPEG गुणवत्ता 0,75) और टेक्स्ट को चुनने योग्य रखता है। “हल्का (बिना हानि)” इमेज को छुए बिना फ़ाइल दोबारा लिखता है। “संतुलित” और “अधिकतम” हर पृष्ठ को JPEG इमेज में बदलते हैं, जिससे वज़न और घटता है पर टेक्स्ट चुनने योग्य नहीं रहता। “अनुशंसित” से शुरू करें और बाद वाले दोनों स्कैन के लिए रखें।',
      },
      {
        q: 'क्या कंप्रेशन टेक्स्ट को चुनने योग्य रखता है?',
        a: 'हाँ “अनुशंसित” और “हल्का (बिना हानि)” के साथ, जो टेक्स्ट को नहीं छूते: पहला सिर्फ़ इमेज दोबारा कंप्रेस करता है, दूसरा कुछ भी दोबारा कंप्रेस नहीं करता। “संतुलित” और “अधिकतम” स्तर हर पृष्ठ को इमेज में बदलते हैं, इसलिए कंप्रेशन के बाद टेक्स्ट न चुनने योग्य रहता है न खोजने योग्य।',
      },
      {
        q: 'क्या VellumPDF पासवर्ड से सुरक्षित PDF को कंप्रेस कर सकता है?',
        a: 'नहीं, एन्क्रिप्टेड फ़ाइल को पहले अनलॉक करना होगा। कंप्रेशन ख़ुद मुफ़्त है और आपके डिवाइस पर निकाला जाता है, दस्तावेज़ किसी सर्वर को भेजे बिना।',
      },
      {
        q: 'मिली हुई फ़ाइल मूल से ज़्यादा भारी क्यों हो सकती है?',
        a: 'पहले से अनुकूलित फ़ाइल पर दोबारा लिखना कभी कोई फ़ायदा नहीं देता: “हल्का (बिना हानि)” थोड़ा भारी नतीजा दे सकता है, और “संतुलित” या “अधिकतम” शुद्ध टेक्स्ट वाली PDF को अक्सर भारी कर देते हैं। “अनुशंसित” किसी इमेज को तभी बदलता है जब उसका नया रूप हल्का हो। जब नतीजा ज़्यादा वज़न का हो, VellumPDF प्रतिशत में बताता है और “मूल रखें” सुझाता है।',
      },
      {
        q: 'क्या “संतुलित” और “अधिकतम” स्तर सिर्फ़ दस्तावेज़ की इमेज को कंप्रेस करते हैं?',
        a: 'नहीं, वे पूरे पृष्ठ को JPEG में रैस्टर करते हैं, चाहे उसमें मूल रूप से टेक्स्ट हो या स्कैन की इमेज, फिर सिर्फ़ इन इमेज से एक नई PDF बनाते हैं। “अनुशंसित” ही है जो सिर्फ़ इमेज कंप्रेस करता है: वह टेक्स्ट, वेक्टर चित्र और उन इमेज को अछूता छोड़ता है जिन्हें वह बिना जोखिम संभाल नहीं सकता (CMYK रंग, मास्क वाली इमेज, JPEG 2000, JBIG2)।',
      },
      {
        q: '“संतुलित” और “अधिकतम” को ठीक-ठीक किन सेटिंग से अलग किया जाता है?',
        a: '“संतुलित” हर पृष्ठ को 1,5 के स्केल और 0,72 की JPEG गुणवत्ता से रेंडर करता है; “अधिकतम” 1,1 के स्केल और 0,5 की गुणवत्ता तक उतरता है। स्केल और गुणवत्ता जितनी घटती है, इमेज उतनी कम साफ़ और उतनी हल्की होती है — एक समझौता जिसे इस पर आँकना है कि आपके पृष्ठों में ज़्यादातर बारीक टेक्स्ट है या सादी फ़ोटो।',
      },
      {
        q: 'किसी ऑनलाइन फ़ॉर्म की तय आकार-सीमा के नीचे PDF कैसे लाएँ?',
        a: '“लक्ष्य आकार” पर निशान लगाएँ और “अधिकतम आकार” KB या MB में बताएँ। VellumPDF तब आठ तक बढ़ते हुए सख़्त सेटिंग आज़माता है: पहले सिर्फ़ इमेज, टेक्स्ट टेक्स्ट ही रहता है, फिर आख़िरी उपाय के रूप में ही पृष्ठों को इमेज में बदलना, चेतावनी के साथ। अगर लक्ष्य फिर भी पहुँच से बाहर रहे तो वह यह बताता है और मिला सबसे अच्छा नतीजा देता है।',
      },
      {
        q: 'क्या कंप्रेस करते समय इमेज को ग्रे के स्तरों में बदला या मेटाडेटा हटाया जा सकता है?',
        a: 'हाँ। “अनुशंसित” के साथ “ग्रे इमेज” का निशान दोबारा कंप्रेस हुई इमेज को ग्रे में बदलता है, जो काले रंग में छपने वाले दस्तावेज़ के लिए काम का है। “मेटाडेटा हटाएँ” का निशान, जो हर स्तर पर लागू है, शीर्षक, लेखक, विषय, कीवर्ड, निर्माता, प्रोड्यूसर, तारीख़ें और XMP डेटा मिटा देता है। “टिप्पणियाँ हटाएँ” का निशान टिप्पणियाँ, हाइलाइट और नोट हटाता है, लिंक और फ़ॉर्म फ़ील्ड रखकर।',
      },
    ],
    ar: [
      {
        q: 'أي مستوى للضغط أختار لتقليل حجم ملف PDF؟',
        a: 'يعيد «موصى به»، المستوى المقترح تلقائيًا، ضغط الصور الثقيلة جدًا فقط (يُخفَّض أكبر ضلع إلى 2000 بكسل، وJPEG بجودة 0.75) ويُبقي النص قابلًا للتحديد. ويعيد «خفيف (دون فقدان)» كتابة الملف دون المساس بالصور. أما «متوازن» و«الحد الأقصى» فيحوّلان كل صفحة إلى صورة JPEG، مما يقلل الوزن أكثر لكنه يجعل النص غير قابل للتحديد. ابدأ بـ«موصى به» واحتفظ بالأخيرين للمسوحات الضوئية.',
      },
      {
        q: 'هل يحتفظ الضغط بالنص قابلًا للتحديد؟',
        a: 'نعم مع «موصى به» و«خفيف (دون فقدان)»، اللذين لا يمسّان النص: فالأول لا يعيد ضغط سوى الصور، والثاني لا يعيد ضغط شيء. أما المستويان «متوازن» و«الحد الأقصى» فيحوّلان كل صفحة إلى صورة، فلا يبقى النص قابلًا للتحديد ولا للبحث بعد الضغط.',
      },
      {
        q: 'هل يستطيع VellumPDF ضغط ملف PDF محمي بكلمة مرور؟',
        a: 'لا، فيجب أولًا إزالة الحماية عن الملف المشفّر. أما الضغط نفسه فمجاني ويُحسب على جهازك، دون إرسال المستند إلى خادم.',
      },
      {
        q: 'لماذا قد يكون الملف الناتج أثقل من الأصل؟',
        a: 'في ملف محسَّن أصلًا، لا تأتي إعادة الكتابة أحيانًا بأي ربح: فقد ينتج «خفيف (دون فقدان)» نتيجة أثقل قليلًا، وكثيرًا ما يثقّل «متوازن» أو «الحد الأقصى» ملف PDF مكوّنًا من نص خالص. ولا يستبدل «موصى به» صورة إلا إذا كانت نسختها الجديدة أخف. وحين تكون النتيجة أثقل، يبيّن VellumPDF ذلك بنسبة مئوية ويقترح «الاحتفاظ بالأصل».',
      },
      {
        q: 'هل يضغط المستويان «متوازن» و«الحد الأقصى» صور المستند فقط؟',
        a: 'لا، فهما يحوّلان كل صفحة كاملة إلى JPEG، سواء احتوت في الأصل على نص أو على صورة مسح ضوئي، ثم يعيدان بناء ملف PDF جديد مؤلف من هذه الصور وحدها. أما «موصى به» فهو الذي يضغط الصور فقط: ويترك النص والرسوم المتجهية والصور التي لا يعرف معالجتها دون مخاطرة (ألوان CMYK، والصور المقنَّعة، وJPEG 2000، وJBIG2) سليمة.',
      },
      {
        q: 'ما الضبطات الدقيقة التي تميّز «متوازن» عن «الحد الأقصى»؟',
        a: 'يعرض «متوازن» كل صفحة بمقياس 1.5 وبجودة JPEG 0.72؛ ويهبط «الحد الأقصى» إلى مقياس 1.1 وجودة 0.5. وكلما انخفض المقياس والجودة، فقدت الصورة وضوحها ووزنها — وهي مفاضلة يُقدَّر وجهها بحسب ما إذا كانت صفحاتك تحتوي أساسًا على نص دقيق أو على صور فوتوغرافية بسيطة.',
      },
      {
        q: 'كيف أجعل ملف PDF يقع دون حد حجم يفرضه نموذج عبر الإنترنت؟',
        a: 'حدّد «الحجم المستهدف» وأدخل «الحجم الأقصى»، بالك.ب أو بالم.ب. فيجرّب VellumPDF حينئذ حتى ثمانية ضبطات متزايدة القوة: أولًا الصور وحدها، ويبقى النص نصًا، ثم، كحل أخير فقط، تحويل الصفحات إلى صور، مع تنبيه. وإذا بقي الهدف بعيد المنال، يقول ذلك ويسلّم أفضل نتيجة تم الحصول عليها.',
      },
      {
        q: 'هل يمكن تحويل الصور إلى تدرجات الرمادي أو إزالة البيانات الوصفية أثناء الضغط؟',
        a: 'نعم. مع «موصى به»، تحوّل الخانة «الصور بتدرجات الرمادي» الصور المعاد ضغطها إلى الرمادي، وهو مفيد لمستند معدّ للطباعة بالأسود. وتمحو الخانة «إزالة البيانات الوصفية»، السارية على كل المستويات، العنوان والمؤلف والموضوع والكلمات المفتاحية والمنشئ والمُنتِج والتواريخ وبيانات XMP. وتحذف الخانة «إزالة التعليقات» التعليقات والتظليلات والملاحظات، مع الاحتفاظ بالروابط وحقول النماذج.',
      },
    ],
    th: [
      {
        q: 'ควรเลือกระดับการบีบอัดใดเพื่อลดขนาด PDF',
        a: '“แนะนำ” ระดับที่เสนอเป็นค่าเริ่มต้น บีบอัดซ้ำเฉพาะรูปภาพที่ใหญ่เกินไป (ด้านที่ยาวที่สุดลดเหลือ 2000 พิกเซล JPEG คุณภาพ 0.75) และคงข้อความให้เลือกได้ “เบา (ไม่สูญเสียคุณภาพ)” เขียนไฟล์ใหม่โดยไม่แตะต้องรูปภาพ “สมดุล” และ “สูงสุด” เปลี่ยนแต่ละหน้าเป็นรูปภาพ JPEG ซึ่งลดน้ำหนักได้มากกว่าแต่ทำให้ข้อความเลือกไม่ได้ เริ่มจาก “แนะนำ” และเก็บสองระดับสุดท้ายไว้สำหรับภาพสแกน',
      },
      {
        q: 'การบีบอัดคงข้อความที่เลือกได้หรือไม่',
        a: 'ได้ กับ “แนะนำ” และ “เบา (ไม่สูญเสียคุณภาพ)” ซึ่งไม่แตะต้องข้อความ ระดับแรกบีบอัดซ้ำเฉพาะรูปภาพ ระดับที่สองไม่บีบอัดซ้ำอะไรเลย ระดับ “สมดุล” และ “สูงสุด” แปลงแต่ละหน้าเป็นรูปภาพ ข้อความจึงเลือกและค้นหาไม่ได้อีกหลังบีบอัด',
      },
      {
        q: 'VellumPDF บีบอัด PDF ที่ป้องกันด้วยรหัสผ่านได้หรือไม่',
        a: 'ไม่ ไฟล์ที่เข้ารหัสต้องปลดล็อกก่อน การบีบอัดเองฟรีและคำนวณบนอุปกรณ์ของคุณ โดยไม่ส่งเอกสารไปยังเซิร์ฟเวอร์',
      },
      {
        q: 'ทำไมไฟล์ที่ได้จึงอาจใหญ่กว่าต้นฉบับ',
        a: 'กับไฟล์ที่ปรับแต่งมาอย่างดีแล้ว การเขียนใหม่บางครั้งไม่ให้ประโยชน์ใด “เบา (ไม่สูญเสียคุณภาพ)” อาจให้ผลลัพธ์ที่ใหญ่ขึ้นเล็กน้อย และ “สมดุล” หรือ “สูงสุด” มักทำให้ PDF ที่เป็นข้อความล้วนหนักขึ้น “แนะนำ” จะแทนที่รูปภาพก็ต่อเมื่อเวอร์ชันใหม่เบากว่า เมื่อผลลัพธ์หนักกว่า VellumPDF จะแจ้งเป็นเปอร์เซ็นต์และเสนอ “เก็บต้นฉบับ”',
      },
      {
        q: 'ระดับ “สมดุล” และ “สูงสุด” บีบอัดเฉพาะรูปภาพของเอกสารหรือไม่',
        a: 'ไม่ ระดับเหล่านี้แรสเตอร์ไรซ์ทั้งหน้าเป็น JPEG ไม่ว่าเดิมมีข้อความหรือเป็นภาพสแกน แล้วสร้าง PDF ใหม่ที่ประกอบด้วยรูปภาพเหล่านั้นเท่านั้น “แนะนำ” ต่างหากที่บีบอัดเฉพาะรูปภาพ โดยคงข้อความ ภาพวาดเวกเตอร์ และรูปภาพที่ไม่รู้จะประมวลผลอย่างปลอดภัย (สี CMYK รูปภาพที่มีมาสก์ JPEG 2000 JBIG2) ไว้ครบ',
      },
      {
        q: 'การตั้งค่าใดที่แยก “สมดุล” จาก “สูงสุด”',
        a: '“สมดุล” เรนเดอร์แต่ละหน้าที่อัตราส่วน 1.5 ด้วยคุณภาพ JPEG 0.72 ส่วน “สูงสุด” ลดเหลืออัตราส่วน 1.1 และคุณภาพ 0.5 ยิ่งอัตราส่วนและคุณภาพลดลง รูปภาพยิ่งสูญเสียความคมชัดและน้ำหนัก เป็นข้อแลกเปลี่ยนที่ต้องประเมินตามว่าหน้าของคุณมีข้อความละเอียดหรือเป็นเพียงรูปถ่ายธรรมดา',
      },
      {
        q: 'ทำให้ PDF อยู่ใต้ขีดจำกัดขนาดที่แบบฟอร์มออนไลน์กำหนดได้อย่างไร',
        a: 'เลือก “ขนาดเป้าหมาย” และระบุ “ขนาดสูงสุด” เป็น KB หรือ MB VellumPDF จะลองถึงแปดการตั้งค่าที่แรงขึ้นเรื่อย ๆ ก่อนอื่นเฉพาะรูปภาพ โดยข้อความยังเป็นข้อความ แล้วเป็นทางเลือกสุดท้ายเท่านั้น คือแปลงหน้าเป็นรูปภาพ ซึ่งแจ้งด้วยคำเตือน หากเป้าหมายยังเอื้อมไม่ถึง จะแจ้งและให้ผลลัพธ์ที่ดีที่สุดที่ได้',
      },
      {
        q: 'แปลงรูปภาพเป็นระดับสีเทาหรือลบเมทาดาทาขณะบีบอัดได้หรือไม่',
        a: 'ได้ กับ “แนะนำ” ช่อง “รูปภาพเป็นระดับสีเทา” แปลงรูปภาพที่บีบอัดซ้ำเป็นสีเทา มีประโยชน์กับเอกสารที่จะพิมพ์ขาวดำ ช่อง “ลบเมทาดาทา” ซึ่งใช้ได้ทุกระดับ ล้างชื่อเรื่อง ผู้เขียน หัวข้อ คำสำคัญ ผู้สร้าง ผู้ผลิต วันที่ และข้อมูล XMP ช่อง “ลบคำอธิบายประกอบ” ลบความคิดเห็น ไฮไลต์ และบันทึก โดยเก็บลิงก์และช่องแบบฟอร์มไว้',
      },
    ],
    ja: [
      {
        q: 'PDFのサイズを小さくするには、どの圧縮レベルを選べばよいですか？',
        a: '「おすすめ」は、既定で提示されるレベルで、重すぎる画像だけ（長辺を2000ピクセルに縮小、画質0.75のJPEG）を再圧縮し、テキストは選択できるままにします。「軽め（劣化なし）」は、画像に手を加えずにファイルを書き直します。「バランス型」と「最大」は、各ページをJPEG画像にします。重さはより減りますが、テキストは選択できなくなります。まず「おすすめ」から始めて、あとの2つは、スキャンのために取っておいてください。',
      },
      {
        q: '圧縮しても、テキストは選択できるままですか？',
        a: '「おすすめ」と「軽め（劣化なし）」では、はい。どちらもテキストに手を加えません。前者は画像だけを再圧縮し、後者は何も再圧縮しません。「バランス型」と「最大」は、各ページを画像に変換するので、圧縮後、テキストは選択も検索もできなくなります。',
      },
      {
        q: 'VellumPDFは、パスワードで保護されたPDFを圧縮できますか？',
        a: 'いいえ。暗号化されたファイルは、先にロックを解除する必要があります。圧縮そのものは、無料で、お使いのデバイス上で計算され、ドキュメントがサーバーに送られることはありません。',
      },
      {
        q: '得られたファイルが、元より重くなることがあるのは、なぜですか？',
        a: 'すでに最適化されたファイルでは、書き直しても効果がないことがあります。「軽め（劣化なし）」は、少し重い結果になることがあり、「バランス型」や「最大」は、テキストだけのPDFを重くすることが多くあります。「おすすめ」は、新しい版のほうが軽い場合にだけ、画像を置き換えます。結果が重くなったときは、VellumPDFが、その割合を示し、「元のファイルを保持」を提案します。',
      },
      {
        q: '「バランス型」と「最大」は、ドキュメントの画像だけを圧縮するのですか？',
        a: 'いいえ。元がテキストでもスキャン画像でも、各ページ全体をJPEGにラスター化し、その画像だけでできた新しいPDFを作り直します。画像だけを圧縮するのは「おすすめ」です。テキスト、ベクターの図、そして安全に扱えない画像（CMYKの色、マスクされた画像、JPEG 2000、JBIG2）には、手を加えません。',
      },
      {
        q: '「バランス型」と「最大」を分ける、正確な設定は何ですか？',
        a: '「バランス型」は、各ページを、倍率1.5、JPEG品質0.72で描画します。「最大」は、倍率1.1、品質0.5まで下げます。倍率と品質を下げるほど、画像の鮮明さと重さが減ります。ページが、細かいテキストが中心か、単なる写真かに応じて、見きわめるべき折衷です。',
      },
      {
        q: 'オンラインのフォームが課すサイズ制限を、PDFが下回るようにするには？',
        a: '「目標サイズ」にチェックを入れ、「最大サイズ」をKBまたはMBで指定します。VellumPDFは、より強くなる設定を、最大8回まで試します。最初は画像だけで、テキストはテキストのまま、最後の手段として、ページを画像に変換します。それは警告で示されます。目標に届かない場合は、そのことを知らせ、得られた最良の結果を渡します。',
      },
      {
        q: '圧縮するときに、画像をグレースケールにしたり、メタデータを削除したりできますか？',
        a: 'はい。「おすすめ」では、「画像をグレースケールにする」のチェックが、再圧縮した画像を灰色に変換します。白黒で印刷するドキュメントに便利です。「メタデータを削除」のチェックは、すべてのレベルで有効で、タイトル、作成者、件名、キーワード、作成アプリ、PDF変換ソフト、日付、XMPデータを消去します。「注釈を削除」のチェックは、コメント、ハイライト、メモを消し、リンクとフォーム項目は残します。',
      },
    ],
    uk: [
      {
        q: 'Який рівень стиснення обрати, щоб зменшити розмір PDF?',
        a: '«Рекомендований», рівень, що пропонується за замовчуванням, повторно стискає лише надто важкі зображення (найбільша сторона зменшується до 2000 пікселів, JPEG якості 0,75) і залишає текст придатним для виділення. «Легкий (без втрат)» перезаписує файл, не торкаючись зображень. «Збалансований» і «Максимальний» перетворюють кожну сторінку на зображення JPEG, що більше зменшує вагу, але робить текст непридатним для виділення. Почніть із «Рекомендований», а два останні залиште для сканів.',
      },
      {
        q: 'Чи стиснення зберігає текст придатним для виділення?',
        a: 'Так, із «Рекомендований» і «Легкий (без втрат)», які не торкаються тексту: перший повторно стискає лише зображення, другий не стискає нічого. Рівні «Збалансований» і «Максимальний» конвертують кожну сторінку в зображення, тож після стиснення текст більше не придатний для виділення й пошуку.',
      },
      {
        q: 'Чи може VellumPDF стиснути PDF, захищений паролем?',
        a: 'Ні, зашифрований файл треба спершу розблокувати. Саме стиснення безкоштовне й обчислюється на Вашому пристрої, без надсилання документа на сервер.',
      },
      {
        q: 'Чому отриманий файл може бути важчим за оригінал?',
        a: 'На файлі, що вже оптимізований, перезапис іноді не дає жодного виграшу: «Легкий (без втрат)» може дати трохи важчий результат, а «Збалансований» чи «Максимальний» часто обтяжують PDF, що складається з чистого тексту. «Рекомендований» замінює зображення лише тоді, коли його нова версія легша. Коли результат важчий, VellumPDF вказує це у відсотках і пропонує «Залишити оригінал».',
      },
      {
        q: 'Чи рівні «Збалансований» і «Максимальний» стискають лише зображення документа?',
        a: 'Ні, вони растеризують кожну цілу сторінку у JPEG, чи містила вона спочатку текст, чи зображення скану, а потім будують новий PDF, що складається лише з цих зображень. Лише «Рекомендований» стискає тільки зображення: він залишає недоторканими текст, векторні малюнки та зображення, які не вміє безпечно обробити (кольори CMYK, маскувані зображення, JPEG 2000, JBIG2).',
      },
      {
        q: 'Які точні налаштування відрізняють «Збалансований» від «Максимальний»?',
        a: '«Збалансований» відтворює кожну сторінку в масштабі 1,5 із якістю JPEG 0,72; «Максимальний» опускається до масштабу 1,1 і якості 0,5. Що менші масштаб і якість, то більше зображення втрачає в чіткості й вазі: компроміс, який слід оцінити залежно від того, чи Ваші сторінки містять переважно дрібний текст, чи прості фотографії.',
      },
      {
        q: 'Як вмістити PDF під ліміт розміру, який накладає онлайн-форма?',
        a: 'Позначте «Бажаний розмір» і вкажіть «Максимальний розмір» у КБ чи МБ. Тоді VellumPDF випробовує до восьми дедалі сильніших налаштувань: спершу лише зображення, текст залишається текстом, а потім, лише в останню чергу, конвертація сторінок у зображення, про що попереджає повідомлення. Якщо ціль залишається недосяжною, він про це повідомляє й надає найкращий отриманий результат.',
      },
      {
        q: 'Чи можна під час стиснення перевести зображення у відтінки сірого або видалити метадані?',
        a: 'Так. З «Рекомендований» прапорець «Зображення у відтінках сірого» конвертує повторно стиснені зображення в сірий, що корисно для документа, призначеного для друку чорним. Прапорець «Видалити метадані», чинний на всіх рівнях, стирає заголовок, автора, тему, ключові слова, творця, виробника, дати та дані XMP. Прапорець «Видалити анотації» прибирає коментарі, виділення й нотатки, зберігаючи посилання та поля форм.',
      },
    ],
    ko: [
      {
        q: 'PDF의 용량을 줄이려면 어떤 압축 수준을 선택해야 하나요?',
        a: '기본값으로 제안되는 「권장」은 너무 큰 이미지만 다시 압축하며(긴 변을 2000픽셀로 줄이고 JPEG 화질 0.75), 텍스트는 계속 선택할 수 있습니다. 「가볍게(무손실)」는 이미지를 건드리지 않고 파일을 다시 씁니다. 「균형」과 「최대」는 각 페이지를 JPEG 이미지로 바꿔 용량을 더 많이 줄이지만 텍스트를 선택할 수 없게 됩니다. 「권장」으로 시작하고, 나머지 둘은 스캔본에 쓰세요.',
      },
      {
        q: '압축해도 텍스트를 계속 선택할 수 있나요?',
        a: '텍스트를 건드리지 않는 「권장」과 「가볍게(무손실)」에서는 그렇습니다. 앞의 것은 이미지만 다시 압축하고, 뒤의 것은 아무것도 다시 압축하지 않습니다. 「균형」과 「최대」 수준은 각 페이지를 이미지로 변환하므로 압축 뒤에는 텍스트를 선택하거나 검색할 수 없습니다.',
      },
      {
        q: 'VellumPDF로 비밀번호로 보호된 PDF를 압축할 수 있나요?',
        a: '아니요, 암호화된 파일은 먼저 잠금을 해제해야 합니다. 압축 자체는 무료이며 문서를 서버로 보내지 않고 사용자의 기기에서 계산됩니다.',
      },
      {
        q: '결과 파일이 원본보다 무거워질 수 있는 이유는 무엇인가요?',
        a: '이미 최적화된 파일에서는 다시 쓰기가 이득을 주지 못할 수 있습니다. 「가볍게(무손실)」는 조금 더 무거운 결과를 만들 수 있고, 「균형」이나 「최대」는 텍스트만 있는 PDF를 대개 더 무겁게 만듭니다. 「권장」은 새 버전이 더 가벼울 때만 이미지를 교체합니다. 결과가 더 무거우면 VellumPDF가 백분율로 알려 주고 「원본 유지」를 제안합니다.',
      },
      {
        q: '「균형」과 「최대」 수준은 문서의 이미지만 압축하나요?',
        a: '아니요, 원래 텍스트였든 스캔한 이미지였든 각 페이지 전체를 JPEG로 래스터화하고, 이 이미지들로만 이루어진 새 PDF를 다시 만듭니다. 이미지만 압축하는 것은 「권장」입니다. 「권장」은 텍스트, 벡터 도형, 위험 없이 처리할 수 없는 이미지(CMYK 색상, 마스크가 있는 이미지, JPEG 2000, JBIG2)를 그대로 둡니다.',
      },
      {
        q: '「균형」과 「최대」를 가르는 구체적인 설정은 무엇인가요?',
        a: '「균형」은 각 페이지를 배율 1.5, JPEG 화질 0.72로 렌더링하고, 「최대」는 배율 1.1, 화질 0.5로 낮춥니다. 배율과 화질이 낮아질수록 이미지는 선명도와 용량을 더 잃습니다. 페이지가 주로 가는 글씨인지 단순한 사진인지에 따라 판단해야 하는 절충입니다.',
      },
      {
        q: '온라인 양식이 요구하는 용량 제한 이하로 PDF를 만들려면 어떻게 하나요?',
        a: '「목표 용량」을 선택하고 「최대 용량」을 KB 또는 MB로 입력하세요. 그러면 VellumPDF가 점점 더 강한 설정으로 최대 여덟 번까지 시도합니다. 먼저 이미지만 다루어 텍스트가 계속 텍스트로 남게 하고, 최후의 수단으로만 페이지를 이미지로 변환하며 이 경우 경고가 표시됩니다. 목표에 도달할 수 없으면 알려 주고, 얻을 수 있는 가장 좋은 결과를 제공합니다.',
      },
      {
        q: '압축하면서 이미지를 회색조로 바꾸거나 메타데이터를 제거할 수 있나요?',
        a: '네. 「권장」에서는 「회색조 이미지」 체크 박스가 다시 압축한 이미지를 회색으로 변환하며, 흑백으로 인쇄할 문서에 유용합니다. 모든 수준에서 사용할 수 있는 「메타데이터 제거」 체크 박스는 제목, 작성자, 주제, 키워드, 작성 프로그램, 생성 프로그램, 날짜, XMP 데이터를 지웁니다. 「주석 제거」 체크 박스는 댓글, 강조 표시, 메모를 지우되 링크와 양식 필드는 유지합니다.',
      },
    ],
    ru: [
      {
        q: 'Какой уровень сжатия выбрать, чтобы уменьшить размер PDF?',
        a: '«Рекомендуемый», предлагаемый по умолчанию, пересжимает только слишком тяжёлые изображения (большая сторона уменьшается до 2000 пикселей, JPEG качества 0,75) и сохраняет текст выделяемым. «Лёгкий (без потерь)» переписывает файл, не затрагивая изображения. «Сбалансированный» и «Максимальный» превращают каждую страницу в изображение JPEG, что сильнее уменьшает вес, но делает текст невыделяемым. Начните с «Рекомендуемого», а два последних оставьте для сканов.',
      },
      {
        q: 'Сохраняет ли сжатие выделяемый текст?',
        a: 'Да, при «Рекомендуемом» и «Лёгком (без потерь)», которые не затрагивают текст: первый пересжимает только изображения, второй не пересжимает ничего. Уровни «Сбалансированный» и «Максимальный» преобразуют каждую страницу в изображение, поэтому после сжатия текст больше нельзя ни выделять, ни искать по нему.',
      },
      {
        q: 'Может ли VellumPDF сжать PDF, защищённый паролем?',
        a: 'Нет, зашифрованный файл сначала нужно разблокировать. Само сжатие бесплатное и вычисляется на вашем устройстве, без отправки документа на сервер.',
      },
      {
        q: 'Почему полученный файл может быть тяжелее оригинала?',
        a: 'У уже оптимизированного файла перезапись иногда не даёт никакого выигрыша: «Лёгкий (без потерь)» может дать результат чуть тяжелее, а «Сбалансированный» или «Максимальный» часто утяжеляют PDF из чистого текста. «Рекомендуемый» заменяет изображение, только если его новая версия легче. Когда результат весит больше, VellumPDF указывает это в процентах и предлагает «Оставить оригинал».',
      },
      {
        q: 'Сжимают ли уровни «Сбалансированный» и «Максимальный» только изображения документа?',
        a: 'Нет, они растеризуют каждую страницу целиком в JPEG, содержала ли она изначально текст или изображение скана, а затем собирают новый PDF только из этих изображений. Только «Рекомендуемый» сжимает одни лишь изображения: он оставляет нетронутыми текст, векторные рисунки и изображения, которые не умеет безопасно обрабатывать (цвета CMYK, изображения с масками, JPEG 2000, JBIG2).',
      },
      {
        q: 'Какие именно настройки отличают «Сбалансированный» от «Максимального»?',
        a: '«Сбалансированный» отрисовывает каждую страницу в масштабе 1,5 с качеством JPEG 0,72; «Максимальный» опускается до масштаба 1,1 и качества 0,5. Чем ниже масштаб и качество, тем больше изображение теряет в чёткости и весе — компромисс, который нужно оценить в зависимости от того, содержат ли ваши страницы в основном мелкий текст или простые фотографии.',
      },
      {
        q: 'Как уложить PDF в предел размера, навязанный онлайн-формой?',
        a: 'Отметьте «Целевой размер» и укажите «Максимальный размер» в КБ или МБ. Тогда VellumPDF пробует до восьми всё более сильных настроек: сначала только изображения, текст остаётся текстом, а затем, лишь в крайнем случае, преобразование страниц в изображения, о чём сообщает предупреждение. Если цель остаётся недостижимой, он так и говорит и выдаёт лучший полученный результат.',
      },
      {
        q: 'Можно ли при сжатии перевести изображения в оттенки серого или убрать метаданные?',
        a: 'Да. При «Рекомендуемом» флажок «Изображения в оттенках серого» переводит пересжатые изображения в серый, что полезно для документа, предназначенного для чёрно-белой печати. Флажок «Удалить метаданные», действующий на всех уровнях, стирает название, автора, тему, ключевые слова, создателя, производителя, даты и данные XMP. Флажок «Удалить аннотации» убирает комментарии, выделения и заметки, сохраняя ссылки и поля формы.',
      },
    ],
    zh: [
      {
        q: '为缩小 PDF 的体积，该选哪个压缩级别？',
        a: '默认提供的“推荐”级别，只会重新压缩过大的图片（最长边缩小到 2000 像素，JPEG 质量 0.75），并保持文字可选中。“轻度（无损）”会重写文件，而不触及图片。“均衡”和“最高”会把每一页变成 JPEG 图像，这样体积缩小得更多，但文字将不能再被选中。请先从“推荐”开始，把后两个留给扫描件。',
      },
      {
        q: '压缩会保留可选中的文字吗？',
        a: '“推荐”和“轻度（无损）”会，它们不触及文字：前者只重新压缩图片，后者什么也不重新压缩。“均衡”和“最高”级别会把每一页转换为图像，因此压缩之后，文字就不能再被选中，也不能被搜索。',
      },
      {
        q: 'VellumPDF 能压缩受密码保护的 PDF 吗？',
        a: '不能，已加密的文件必须先解除密码。压缩本身是免费的，由您的设备计算，不会把文档发送到服务器。',
      },
      {
        q: '为什么得到的文件可能比原件更大？',
        a: '对于已经优化过的文件，重写有时不会带来任何收益：“轻度（无损）”可能得到略大的结果，而“均衡”或“最高”往往会让纯文字的 PDF 变大。只有当新版本更小时，“推荐”才会替换图片。当结果更大时，VellumPDF 会以百分比标出，并提供“保留原文件”。',
      },
      {
        q: '“均衡”和“最高”级别，只压缩文档中的图片吗？',
        a: '不是，它们会把整页栅格化为 JPEG，无论该页原来包含的是文字，还是扫描图像，然后重建一个只由这些图像组成的新 PDF。只压缩图片的，是“推荐”：它会保持文字、矢量图形，以及它无法安全处理的图片（CMYK 颜色、带蒙版的图片、JPEG 2000、JBIG2）不变。',
      },
      {
        q: '“均衡”和“最高”在具体设置上有什么区别？',
        a: '“均衡”以 1.5 的比例、0.72 的 JPEG 质量渲染每一页；“最高”则降到 1.1 的比例和 0.5 的质量。比例和质量越低，图像的清晰度和大小就越低——这是一种需要权衡的取舍，要看您的页面主要是细小的文字，还是简单的照片。',
      },
      {
        q: '如何让 PDF 达到在线表单所规定的大小限制？',
        a: '勾选“目标大小”，并填写“最大大小”，单位为 KB 或 MB。VellumPDF 随后会尝试最多八种越来越强的设置：先只处理图片，文字仍是文字，然后，万不得已时，才把页面转换为图像，并给出警告。如果目标仍然无法达到，它会如实说明，并交付所得到的最佳结果。',
      },
      {
        q: '压缩时，可以把图片转为灰度，或者移除元数据吗？',
        a: '可以。在“推荐”下，“图片转为灰度”这一选项，会把重新压缩的图片转换为灰色，适合用于黑白打印的文档。“移除元数据”这一选项，对所有级别都有效，会清除标题、作者、主题、关键词、创建程序、生成程序、日期和 XMP 数据。“移除批注”这一选项，会删除评论、高亮和备注，同时保留链接和表单字段。',
      },
    ],
    pl: [
      {
        q: 'Jaki poziom kompresji wybrać, aby zmniejszyć rozmiar pliku PDF?',
        a: '„Zalecany”, poziom proponowany domyślnie, rekompresuje tylko zbyt ciężkie obrazy (dłuższy bok zmniejszony do 2000 pikseli, JPEG jakości 0,75) i zachowuje zaznaczalny tekst. „Lekki (bez strat)” zapisuje plik od nowa, nie ruszając obrazów. „Zrównoważony” i „Maksymalny” zamieniają każdą stronę w obraz JPEG, co bardziej zmniejsza wagę, ale sprawia, że tekst przestaje być zaznaczalny. Zacznij od „Zalecany” i zarezerwuj dwa ostatnie dla skanów.',
      },
      {
        q: 'Czy kompresja zachowuje zaznaczalny tekst?',
        a: 'Tak przy „Zalecany” i „Lekki (bez strat)”, które nie dotykają tekstu: pierwszy rekompresuje tylko obrazy, drugi nic nie rekompresuje. Poziomy „Zrównoważony” i „Maksymalny” konwertują każdą stronę w obraz, więc tekst przestaje być zaznaczalny i przeszukiwalny po kompresji.',
      },
      {
        q: 'Czy VellumPDF potrafi skompresować plik PDF zabezpieczony hasłem?',
        a: 'Nie, zaszyfrowany plik trzeba najpierw odblokować. Sama kompresja jest darmowa i obliczana na Twoim urządzeniu, bez wysyłania dokumentu na serwer.',
      },
      {
        q: 'Dlaczego uzyskany plik może ważyć więcej niż oryginał?',
        a: 'W już zoptymalizowanym pliku ponowny zapis czasem nie przynosi zysku: „Lekki (bez strat)” może dać wynik nieco cięższy, a „Zrównoważony” lub „Maksymalny” zwykle powiększają plik PDF złożony tylko z tekstu. „Zalecany” zastępuje obraz tylko wtedy, gdy nowa wersja jest lżejsza. Gdy wynik waży więcej, VellumPDF wskazuje to procentowo i oferuje „Zachowaj oryginał”.',
      },
      {
        q: 'Czy poziomy „Zrównoważony” i „Maksymalny” kompresują tylko obrazy dokumentu?',
        a: 'Nie, rasteryzują każdą całą stronę w JPEG, niezależnie od tego, czy pierwotnie zawierała tekst czy zeskanowany obraz, i odbudowują nowy plik PDF złożony wyłącznie z tych obrazów. To „Zalecany” kompresuje tylko obrazy: zostawia nietknięty tekst, rysunki wektorowe i obrazy, których nie potrafi przetworzyć bez ryzyka (kolory CMYK, obrazy maskowane, JPEG 2000, JBIG2).',
      },
      {
        q: 'Jakie dokładnie ustawienia odróżniają „Zrównoważony” od „Maksymalny”?',
        a: '„Zrównoważony” renderuje każdą stronę w skali 1,5 z jakością JPEG 0,72; „Maksymalny” schodzi do skali 1,1 i jakości 0,5. Im bardziej skala i jakość maleją, tym bardziej obraz traci ostrość i wagę — kompromis do oceny zależnie od tego, czy Twoje strony zawierają głównie drobny tekst czy proste fotografie.',
      },
      {
        q: 'Jak sprawić, by plik PDF zmieścił się poniżej limitu rozmiaru narzuconego przez formularz online?',
        a: 'Zaznacz „Docelowy rozmiar” i podaj „Maksymalny rozmiar”, w KB lub MB. VellumPDF próbuje wtedy do ośmiu coraz mocniejszych ustawień: najpierw tylko obrazy, z tekstem pozostającym tekstem, i dopiero w ostateczności konwersję stron w obrazy, sygnalizowaną ostrzeżeniem. Jeśli cel pozostaje poza zasięgiem, ostrzega i dostarcza najlepszy uzyskany wynik.',
      },
      {
        q: 'Czy można przekonwertować obrazy na skalę szarości albo usunąć metadane podczas kompresji?',
        a: 'Tak. Przy „Zalecany” pole „Obrazy w skali szarości” konwertuje na szaro rekompresowane obrazy, przydatne dla dokumentu, który będzie drukowany czarno-biało. Pole „Usuń metadane”, dostępne na wszystkich poziomach, kasuje tytuł, autora, temat, słowa kluczowe, twórcę, producenta, daty i dane XMP. Pole „Usuń adnotacje” kasuje komentarze, wyróżnienia i notatki, zachowując linki i pola formularza.',
      },
    ],
    tr: [
      {
        q: 'Bir PDF’in boyutunu küçültmek için hangi sıkıştırma seviyesi seçilmeli?',
        a: '«Önerilen», varsayılan olarak sunulan seviye, yalnızca aşırı ağır görselleri yeniden sıkıştırır (uzun kenar 2000 piksele indirilir, 0,75 kalitede JPEG) ve metni seçilebilir tutar. «Hafif (kayıpsız)» dosyayı görsellere dokunmadan yeniden yazar. «Dengeli» ve «Maksimum», her sayfayı bir JPEG görüntüsüne dönüştürür, bu da boyutu daha çok küçültür ama metni seçilemez bırakır. «Önerilen»le başlayın ve son ikisini taramalar için ayırın.',
      },
      {
        q: 'Sıkıştırma metni seçilebilir tutuyor mu?',
        a: 'Evet, metne dokunmayan «Önerilen» ve «Hafif (kayıpsız)» ile: birincisi yalnızca görselleri yeniden sıkıştırır, ikincisi hiçbir şeyi yeniden sıkıştırmaz. «Dengeli» ve «Maksimum» seviyeleri her sayfayı görüntüye dönüştürür, bu yüzden metin sıkıştırmadan sonra seçilebilir ve aranabilir olmaktan çıkar.',
      },
      {
        q: 'VellumPDF parola korumalı bir PDF’i sıkıştırabilir mi?',
        a: 'Hayır, şifrelenmiş bir dosyanın önce kilidinin açılması gerekir. Sıkıştırmanın kendisi ücretsizdir ve cihazınızda hesaplanır, belgeyi bir sunucuya göndermeden.',
      },
      {
        q: 'Elde edilen dosya neden orijinalinden daha ağır olabilir?',
        a: 'Zaten optimize edilmiş bir dosyada, yeniden yazma bazen kazanç getirmez: «Hafif (kayıpsız)» biraz daha ağır bir sonuç üretebilir, ve «Dengeli» veya «Maksimum» genellikle yalnızca metinden oluşan bir PDF’i daha ağır bırakır. «Önerilen», yeni sürüm daha hafifse bir görseli değiştirir. Sonuç daha ağır olduğunda, VellumPDF bunu yüzde olarak belirtir ve «Orijinali sakla»yı sunar.',
      },
      {
        q: '«Dengeli» ve «Maksimum» seviyeleri yalnızca belgenin görsellerini mi sıkıştırıyor?',
        a: 'Hayır, orijinal olarak metin veya taranmış bir görsel içersin, her sayfanın tamamını JPEG’e dönüştürürler ve yalnızca bu görsellerden oluşan yeni bir PDF yeniden oluştururlar. Yalnızca görselleri sıkıştıran «Önerilen»dir: metni, vektörel çizimleri ve riske sokmadan işleyemediği görselleri (CMYK renkler, maskeli görseller, JPEG 2000, JBIG2) olduğu gibi bırakır.',
      },
      {
        q: '«Dengeli»yi «Maksimum»dan ayıran kesin ayarlar nelerdir?',
        a: '«Dengeli» her sayfayı 1,5 ölçekte 0,72 JPEG kalitesiyle işler; «Maksimum» 1,1 ölçeğe ve 0,5 kaliteye iner. Ölçek ve kalite ne kadar düşerse, görüntü o kadar netlik ve boyut kaybeder — sayfalarınızın ağırlıklı olarak ince metin mi yoksa basit fotoğraf mı içerdiğine göre değerlendirilecek bir denge.',
      },
      {
        q: 'Bir PDF’i çevrimiçi bir formun dayattığı bir boyut sınırının altına nasıl indirebilirim?',
        a: '«İstenen boyut»u işaretleyin ve «Maksimum boyut»u KB veya MB cinsinden belirtin. VellumPDF ardından sekiz gitgide daha güçlü ayarı dener: önce yalnızca görseller, metin metin olarak kalırken, ve yalnızca son çare olarak bir uyarıyla belirtilen sayfaları görüntüye dönüştürme. Hedef hâlâ ulaşılamazsa, sizi uyarır ve elde ettiği en iyi sonucu teslim eder.',
      },
      {
        q: 'Sıkıştırırken görselleri gri tonlamaya geçirmek veya meta verileri kaldırmak mümkün mü?',
        a: 'Evet. «Önerilen»le, «Gri tonlamalı görseller» kutusu yeniden sıkıştırılan görselleri griye dönüştürür, siyah beyaz yazdırılacak bir belge için kullanışlıdır. Tüm seviyelerde geçerli olan «Meta verileri kaldır» kutusu başlığı, yazarı, konuyu, anahtar kelimeleri, oluşturanı, üreticiyi, tarihleri ve XMP verilerini siler. «Açıklamaları kaldır» kutusu, bağlantıları ve form alanlarını koruyarak yorumları, vurgulamaları ve notları siler.',
      },
    ],
    id: [
      {
        q: 'Tingkat kompresi apa yang sebaiknya dipilih untuk mengurangi ukuran PDF?',
        a: '«Direkomendasikan», tingkat yang ditawarkan secara baku, hanya mengompresi ulang gambar yang terlalu berat (sisi terpanjang diperkecil ke 2000 piksel, JPEG kualitas 0,75) dan mempertahankan teks yang dapat dipilih. «Ringan (tanpa kehilangan)» menulis ulang berkas tanpa menyentuh gambar. «Seimbang» dan «Maksimum» mengubah setiap halaman menjadi gambar JPEG, yang mengurangi ukuran lebih banyak tetapi membuat teks tidak dapat dipilih. Mulailah dengan «Direkomendasikan» dan simpan dua tingkat terakhir untuk hasil pindai.',
      },
      {
        q: 'Apakah kompresi mempertahankan teks yang dapat dipilih?',
        a: 'Ya dengan «Direkomendasikan» dan «Ringan (tanpa kehilangan)», yang tidak menyentuh teks: yang pertama hanya mengompresi ulang gambar, yang kedua tidak mengompresi ulang apa pun. Tingkat «Seimbang» dan «Maksimum» mengubah setiap halaman menjadi gambar, sehingga teks tidak lagi dapat dipilih maupun dicari setelah kompresi.',
      },
      {
        q: 'Bisakah VellumPDF mengompresi PDF yang dilindungi kata sandi?',
        a: 'Tidak, berkas terenkripsi harus dibuka kuncinya terlebih dahulu. Kompresi itu sendiri gratis dan dihitung di perangkat Anda, tanpa mengirim dokumen ke server.',
      },
      {
        q: 'Mengapa berkas yang dihasilkan bisa lebih berat daripada aslinya?',
        a: 'Pada berkas yang sudah dioptimalkan, penulisan ulang terkadang tidak memberikan keuntungan apa pun: «Ringan (tanpa kehilangan)» bisa menghasilkan hasil yang sedikit lebih berat, dan «Seimbang» atau «Maksimum» sering memperberat PDF yang seluruhnya berisi teks murni. «Direkomendasikan» hanya mengganti gambar jika versi barunya lebih ringan. Ketika hasilnya lebih berat, VellumPDF menunjukkannya dalam persentase dan menawarkan «Simpan yang asli».',
      },
      {
        q: 'Apakah tingkat «Seimbang» dan «Maksimum» hanya mengompresi gambar dalam dokumen?',
        a: 'Tidak, keduanya merasterisasi seluruh halaman menjadi JPEG, baik halaman itu awalnya berisi teks maupun gambar hasil pindai, lalu membangun ulang PDF baru yang sepenuhnya terdiri dari gambar-gambar ini. «Direkomendasikan»-lah yang hanya mengompresi gambar: ia membiarkan teks, gambar vektor, dan gambar yang tidak dapat diprosesnya dengan aman (warna CMYK, gambar tersembunyi, JPEG 2000, JBIG2) tetap utuh.',
      },
      {
        q: 'Pengaturan persis apa yang membedakan «Seimbang» dari «Maksimum»?',
        a: '«Seimbang» merender setiap halaman pada skala 1,5 dengan kualitas JPEG 0,72; «Maksimum» turun ke skala 1,1 dan kualitas 0,5. Semakin rendah skala dan kualitasnya, semakin gambar kehilangan ketajaman dan ukurannya — sebuah kompromi yang perlu dinilai tergantung apakah halaman Anda terutama berisi teks halus atau sekadar foto.',
      },
      {
        q: 'Bagaimana cara membuat PDF muat di bawah batas ukuran yang ditetapkan oleh formulir daring?',
        a: 'Centang «Ukuran target» dan tentukan «Ukuran maksimum», dalam KB atau MB. VellumPDF kemudian mencoba hingga delapan pengaturan yang semakin kuat: pertama hanya gambar, teks tetap teks, lalu, sebagai pilihan terakhir, konversi halaman menjadi gambar, ditandai dengan peringatan. Jika target tetap tidak tercapai, alat ini menyatakannya dan memberikan hasil terbaik yang diperoleh.',
      },
      {
        q: 'Bisakah gambar diubah menjadi skala abu-abu atau metadata dihapus saat mengompresi?',
        a: 'Bisa. Dengan «Direkomendasikan», kotak «Gambar dalam skala abu-abu» mengonversi gambar yang dikompresi ulang menjadi abu-abu, berguna untuk dokumen yang akan dicetak hitam. Kotak «Hapus metadata», berlaku di semua tingkat, menghapus judul, penulis, subjek, kata kunci, pembuat, produser, tanggal, dan data XMP. Kotak «Hapus anotasi» menghapus komentar, sorotan, dan catatan, sambil mempertahankan tautan dan kolom formulir.',
      },
    ],
    nl: [
      {
        q: 'Welk compressieniveau kies ik om het formaat van een pdf te verkleinen?',
        a: '„Aanbevolen”, het standaard voorgestelde niveau, comprimeert alleen afbeeldingen die te zwaar zijn (langste zijde teruggebracht tot 2000 pixels, JPEG-kwaliteit 0,75) en houdt de tekst selecteerbaar. „Licht (zonder verlies)” herschrijft het bestand zonder de afbeeldingen aan te raken. „Gebalanceerd” en „Maximaal” zetten elke pagina om in een JPEG-afbeelding, wat het bestand kleiner maakt, maar de tekst niet meer selecteerbaar. Begin met „Aanbevolen” en bewaar de laatste twee voor scans.',
      },
      {
        q: 'Blijft de tekst selecteerbaar na compressie?',
        a: 'Ja bij „Aanbevolen” en „Licht (zonder verlies)”, die de tekst niet aanraken: de eerste comprimeert alleen de afbeeldingen, de tweede comprimeert helemaal niets. De niveaus „Gebalanceerd” en „Maximaal” zetten elke pagina om in een afbeelding, waardoor de tekst na compressie niet meer selecteerbaar of doorzoekbaar is.',
      },
      {
        q: 'Kan VellumPDF een met een wachtwoord beveiligde pdf comprimeren?',
        a: 'Nee, een versleuteld bestand moet eerst worden ontgrendeld. De compressie zelf is gratis en wordt berekend op uw apparaat, zonder het document naar een server te sturen.',
      },
      {
        q: 'Waarom kan het verkregen bestand zwaarder zijn dan het origineel?',
        a: 'Bij een al geoptimaliseerd bestand levert het herschrijven soms geen winst op: „Licht (zonder verlies)” kan een iets zwaarder resultaat opleveren, en „Gebalanceerd” of „Maximaal” maakt een pdf die alleen tekst bevat vaak zwaarder. „Aanbevolen” vervangt een afbeelding alleen als de nieuwe versie lichter is. Wanneer het resultaat zwaarder is, geeft VellumPDF dit aan in percentage en biedt het „Origineel behouden” aan.',
      },
      {
        q: 'Comprimeren de niveaus „Gebalanceerd” en „Maximaal” alleen de afbeeldingen van het document?',
        a: 'Nee, ze rasteren elke volledige pagina naar JPEG, of deze nu oorspronkelijk tekst of een gescande afbeelding bevatte, en bouwen een nieuwe pdf op die alleen uit die afbeeldingen bestaat. Het is „Aanbevolen” dat alleen de afbeeldingen comprimeert: het laat de tekst, de vectortekeningen en de afbeeldingen die het niet zonder risico kan verwerken (CMYK-kleuren, gemaskerde afbeeldingen, JPEG 2000, JBIG2) ongemoeid.',
      },
      {
        q: 'Welke precieze instellingen onderscheiden „Gebalanceerd” van „Maximaal”?',
        a: '„Gebalanceerd” rendert elke pagina op schaal 1,5 met een JPEG-kwaliteit van 0,72; „Maximaal” gaat naar schaal 1,1 en kwaliteit 0,5. Hoe meer de schaal en de kwaliteit afnemen, hoe meer de afbeelding aan scherpte en gewicht verliest — een afweging die u maakt afhankelijk van of uw pagina’s vooral fijne tekst of eenvoudige foto’s bevatten.',
      },
      {
        q: 'Hoe zorg ik dat een pdf onder een groottelimiet blijft die door een online formulier wordt opgelegd?',
        a: 'Vink „Gewenste grootte” aan en geef de „Maximale grootte” op, in KB of MB. VellumPDF probeert dan tot acht steeds sterkere instellingen: eerst alleen de afbeeldingen, waarbij de tekst tekst blijft, en pas als laatste redmiddel de omzetting van de pagina’s naar afbeeldingen, aangegeven met een waarschuwing. Als het doel nog steeds niet wordt gehaald, waarschuwt de tool en levert hij het best behaalde resultaat.',
      },
      {
        q: 'Kan ik de afbeeldingen naar grijstinten omzetten of de metadata verwijderen tijdens het comprimeren?',
        a: 'Ja. Bij „Aanbevolen” zet het vakje „Afbeeldingen in grijstinten” de opnieuw gecomprimeerde afbeeldingen om naar grijs, handig voor een document dat in zwart-wit wordt afgedrukt. Het vakje „Metadata verwijderen”, geldig op alle niveaus, wist de titel, de auteur, het onderwerp, de trefwoorden, de maker, de producent, de datums en de XMP-gegevens. Het vakje „Annotaties verwijderen” wist opmerkingen, markeringen en notities, met behoud van de links en de formuliervelden.',
      },
    ],
    vi: [
      {
        q: 'Nên chọn mức nén nào để giảm dung lượng một PDF?',
        a: '« Khuyến nghị », mức được đề xuất mặc định, chỉ nén lại những hình ảnh quá nặng (cạnh dài nhất giảm còn 2000 pixel, JPEG chất lượng 0,75) và giữ văn bản có thể chọn được. « Nhẹ (không mất dữ liệu) » viết lại tệp mà không đụng đến hình ảnh. « Cân bằng » và « Tối đa » chuyển mỗi trang thành một hình ảnh JPEG, giúp giảm dung lượng nhiều hơn nhưng khiến văn bản không còn chọn được nữa. Hãy bắt đầu với « Khuyến nghị » và để dành hai mức cuối cho các bản quét.',
      },
      {
        q: 'Việc nén có giữ được văn bản có thể chọn không?',
        a: 'Có, với « Khuyến nghị » và « Nhẹ (không mất dữ liệu) », vốn không đụng đến văn bản: mức đầu chỉ nén lại hình ảnh, mức sau không nén gì cả. Các mức « Cân bằng » và « Tối đa » chuyển mỗi trang thành hình ảnh, vì vậy văn bản không còn chọn được cũng như tìm kiếm được sau khi nén.',
      },
      {
        q: 'VellumPDF có thể nén một PDF được bảo vệ bằng mật khẩu không?',
        a: 'Không, một tệp đã mã hóa cần được mở khóa trước. Bản thân việc nén là miễn phí và được tính toán trên thiết bị của bạn, không gửi tài liệu lên máy chủ.',
      },
      {
        q: 'Tại sao tệp thu được lại có thể nặng hơn tệp gốc?',
        a: 'Với một tệp đã được tối ưu hóa từ trước, việc viết lại đôi khi không mang lại lợi ích gì: « Nhẹ (không mất dữ liệu) » có thể cho ra kết quả nặng hơn một chút, và « Cân bằng » hay « Tối đa » thường làm nặng thêm một PDF chỉ toàn văn bản. « Khuyến nghị » chỉ thay thế một hình ảnh nếu phiên bản mới của nó nhẹ hơn. Khi kết quả nặng hơn, VellumPDF sẽ báo bằng phần trăm và đề xuất « Giữ bản gốc ».',
      },
      {
        q: 'Các mức « Cân bằng » và « Tối đa » có chỉ nén hình ảnh của tài liệu không?',
        a: 'Không, chúng chuyển toàn bộ mỗi trang thành ảnh raster JPEG, dù ban đầu trang đó chứa văn bản hay một hình ảnh quét, rồi dựng lại một PDF mới chỉ gồm toàn những hình ảnh này. Chính « Khuyến nghị » mới là mức chỉ nén hình ảnh: nó giữ nguyên văn bản, hình vẽ vector và những hình ảnh mà nó không thể xử lý an toàn (màu CMYK, hình ảnh có mặt nạ, JPEG 2000, JBIG2).',
      },
      {
        q: 'Những thiết lập chính xác nào phân biệt « Cân bằng » với « Tối đa »?',
        a: '« Cân bằng » dựng mỗi trang ở tỷ lệ 1,5 với chất lượng JPEG 0,72; « Tối đa » giảm xuống tỷ lệ 1,1 và chất lượng 0,5. Tỷ lệ và chất lượng càng giảm, hình ảnh càng mất độ sắc nét và dung lượng — đây là một sự đánh đổi cần cân nhắc tùy theo việc các trang của bạn chủ yếu chứa văn bản nhỏ hay chỉ là những bức ảnh đơn giản.',
      },
      {
        q: 'Làm thế nào để một PDF nằm dưới giới hạn dung lượng do một biểu mẫu trực tuyến yêu cầu?',
        a: 'Tích chọn « Dung lượng mục tiêu » và nhập « Dung lượng tối đa », theo KB hoặc MB. VellumPDF sau đó sẽ thử đến tám mức thiết lập ngày càng mạnh hơn: trước tiên chỉ nén hình ảnh, văn bản vẫn giữ là văn bản, rồi chỉ khi là biện pháp cuối cùng mới chuyển các trang thành hình ảnh, kèm theo một cảnh báo. Nếu mục tiêu vẫn không đạt được, công cụ sẽ thông báo và đưa ra kết quả tốt nhất có thể đạt được.',
      },
      {
        q: 'Có thể chuyển hình ảnh sang thang độ xám hoặc xóa siêu dữ liệu khi nén không?',
        a: 'Có. Với « Khuyến nghị », ô « Hình ảnh theo thang độ xám » chuyển các hình ảnh đã nén lại thành màu xám, hữu ích cho tài liệu dùng để in đen trắng. Ô « Xóa siêu dữ liệu », áp dụng cho mọi mức nén, xóa tiêu đề, tác giả, chủ đề, từ khóa, người tạo, trình tạo, ngày tháng và dữ liệu XMP. Ô « Xóa chú thích » loại bỏ bình luận, phần tô sáng và ghi chú, trong khi vẫn giữ lại liên kết và các trường biểu mẫu.',
      },
    ],
  },

  rogner: {
    fr: [
      {
        q: 'Comment rogner les marges d’un PDF sur toutes les pages ?',
        a: 'Indiquez la marge à retirer en haut, en bas, à gauche et à droite en millimètres, ou tracez la zone à garder sur l’aperçu ; « Détecter les marges blanches » la calcule pour vous. L’aperçu montre le résultat avant validation, et le recadrage s’applique à toutes les pages, ou aux seules pages indiquées dans « Pages à rogner ».',
      },
      {
        q: 'Le rognage peut-il faire disparaître du contenu par erreur ?',
        a: 'Si les marges saisies dépassent la taille utile de la page, VellumPDF vous avertit avant de valider. Vérifiez l’aperçu pour vous assurer qu’aucun texte ou image utile ne se trouve dans la zone retirée.',
      },
      {
        q: 'Mes fichiers sont-ils envoyés en ligne pour le rognage ?',
        a: 'Non, le calcul se fait dans votre navigateur, sans transmission à un serveur, et l’outil est gratuit. Un PDF protégé par mot de passe doit être déverrouillé avant d’être rogné.',
      },
          {
        q: 'Le contenu situé dans la marge rognée est-il supprimé du fichier, ou seulement masqué ?',
        a: 'Seulement masqué. VellumPDF modifie le cadre de recadrage (CropBox) de chaque page — la zone que les lecteurs PDF affichent — sans toucher au contenu qui se trouve en dehors. Ce contenu original reste donc physiquement présent dans le fichier produit et resterait récupérable avec un outil capable de modifier de nouveau ce cadre.',
      },
      {
        q: 'Le rognage est-il un moyen sûr de faire disparaître une information indésirable en bord de page ?',
        a: 'Non. Comme le contenu hors du nouveau cadre n’est que masqué et non supprimé, une information confidentielle qui déborde de la marge retirée reste dans le fichier. Pour la faire réellement disparaître, utilisez le caviardage, qui retire le contenu du fichier produit plutôt que de le cacher.',
      },
      {
        q: 'Si mon PDF contient des pages de tailles différentes, l’aperçu des marges est-il fiable pour toutes ?',
        a: 'L’aperçu affiché avant validation repose sur les dimensions de la première page. Au moment de rogner, chaque page est cependant vérifiée individuellement : si les marges saisies dépassent la surface utile d’une page plus petite ailleurs dans le document, l’opération s’arrête avec un message d’erreur. Vérifiez les pages les plus petites d’un document aux formats mixtes avant de valider.',
      },
    ],
    de: [
      {
        q: 'Wie schneidet man die Ränder eines PDF auf allen Seiten zu?',
        a: 'Geben Sie den zu entfernenden Rand oben, unten, links und rechts in Millimetern an oder ziehen Sie den zu behaltenden Bereich in der Vorschau auf; «Weisse Ränder erkennen» berechnet ihn für Sie. Die Vorschau zeigt das Ergebnis vor der Bestätigung, und der Beschnitt gilt für alle Seiten oder nur für die unter «Zu beschneidende Seiten» angegebenen.',
      },
      {
        q: 'Kann der Zuschnitt versehentlich Inhalt verschwinden lassen?',
        a: 'Wenn die eingegebenen Ränder die nutzbare Seitenfläche überschreiten, warnt VellumPDF Sie vor der Bestätigung. Prüfen Sie die Vorschau, um sicherzugehen, dass sich kein wichtiger Text oder ein Bild im entfernten Bereich befindet.',
      },
      {
        q: 'Werden meine Dateien für den Zuschnitt online übertragen?',
        a: 'Nein, die Berechnung erfolgt in Ihrem Browser, ohne Übermittlung an einen Server, und das Werkzeug ist kostenlos. Ein passwortgeschütztes PDF muss vor dem Zuschneiden entsperrt werden.',
      },
          {
        q: 'Wird der Inhalt im weggeschnittenen Rand aus der Datei gelöscht oder nur ausgeblendet?',
        a: 'Nur ausgeblendet. VellumPDF verändert den Zuschneiderahmen (CropBox) jeder Seite — den Bereich, den PDF-Leser anzeigen —, ohne den Inhalt ausserhalb davon anzutasten. Dieser ursprüngliche Inhalt bleibt also physisch in der erzeugten Datei enthalten und liesse sich mit einem Werkzeug, das diesen Rahmen erneut ändert, wiederherstellen.',
      },
      {
        q: 'Ist der Zuschnitt ein sicherer Weg, um eine unerwünschte Information am Seitenrand verschwinden zu lassen?',
        a: 'Nein. Da der Inhalt ausserhalb des neuen Rahmens nur ausgeblendet und nicht gelöscht wird, bleibt eine vertrauliche Information, die in den entfernten Rand hineinreicht, in der Datei erhalten. Um sie wirklich verschwinden zu lassen, nutzen Sie die Schwärzung, die den Inhalt aus der erzeugten Datei entfernt, statt ihn zu verdecken.',
      },
      {
        q: 'Ist die Randvorschau bei einem PDF mit unterschiedlich grossen Seiten für alle zuverlässig?',
        a: 'Die vor der Bestätigung gezeigte Vorschau beruht auf den Massen der ersten Seite. Beim Zuschneiden selbst wird jedoch jede Seite einzeln geprüft: Überschreiten die eingegebenen Ränder die nutzbare Fläche einer kleineren Seite an anderer Stelle im Dokument, bricht der Vorgang mit einer Fehlermeldung ab. Prüfen Sie bei Dokumenten mit gemischten Formaten daher die kleinsten Seiten, bevor Sie bestätigen.',
      },
    ],
    it: [
      {
        q: 'Come si ritagliano i margini di un PDF su tutte le pagine?',
        a: 'Indichi il margine da togliere in alto, in basso, a sinistra e a destra in millimetri, oppure tracci la zona da tenere sull’anteprima; «Rilevare i margini bianchi» la calcola per Lei. L’anteprima mostra il risultato prima della conferma, e il ritaglio si applica a tutte le pagine o solo a quelle indicate in «Pagine da ritagliare».',
      },
      {
        q: 'Il ritaglio può far sparire del contenuto per errore?',
        a: 'Se i margini inseriti superano la superficie utile della pagina, VellumPDF La avvisa prima della conferma. Verifichi l’anteprima per assicurarsi che nessun testo o immagine importante si trovi nella zona rimossa.',
      },
      {
        q: 'I miei file vengono inviati online per il ritaglio?',
        a: 'No, il calcolo avviene nel Suo browser, senza trasmissione a un server, e lo strumento è gratuito. Un PDF protetto da password deve essere sbloccato prima di essere ritagliato.',
      },
          {
        q: 'Il contenuto nel margine ritagliato viene eliminato dal file, o solo nascosto?',
        a: 'Solo nascosto. VellumPDF modifica il riquadro di ritaglio (CropBox) di ogni pagina — l’area che i lettori PDF mostrano — senza toccare il contenuto che si trova al di fuori. Questo contenuto originale resta quindi fisicamente presente nel file prodotto e sarebbe recuperabile con uno strumento capace di modificare di nuovo quel riquadro.',
      },
      {
        q: 'Il ritaglio è un modo sicuro per far sparire un’informazione indesiderata a bordo pagina?',
        a: 'No. Poiché il contenuto fuori dal nuovo riquadro viene solo nascosto e non eliminato, un’informazione riservata che sconfina nel margine rimosso resta nel file. Per farla sparire davvero, usi l’oscuramento, che rimuove il contenuto dal file prodotto invece di nasconderlo.',
      },
      {
        q: 'Se il mio PDF contiene pagine di dimensioni diverse, l’anteprima dei margini è affidabile per tutte?',
        a: 'L’anteprima mostrata prima della conferma si basa sulle dimensioni della prima pagina. Al momento del ritaglio, però, ogni pagina viene verificata singolarmente: se i margini inseriti superano la superficie utile di una pagina più piccola altrove nel documento, l’operazione si interrompe con un messaggio di errore. Verifichi quindi le pagine più piccole di un documento dai formati misti prima di confermare.',
      },
    ],
    en: [
      {
        q: 'How do I crop the margins of a PDF across all pages?',
        a: 'Enter the margin to remove at the top, bottom, left and right in millimetres, or draw the area to keep on the preview; “Detect white margins” works it out for you. The preview shows the result before you confirm, and the crop applies to every page, or only to the pages given in “Pages to crop”.',
      },
      {
        q: 'Can cropping accidentally cut away content?',
        a: 'If the margins you enter exceed the usable page area, VellumPDF warns you before you confirm. Check the preview to make sure no important text or image falls within the area being removed.',
      },
      {
        q: 'Are my files sent online for cropping?',
        a: 'No, the calculation happens in your browser, without transmission to a server, and the tool is free. A password-protected PDF must be unlocked before it can be cropped.',
      },
          {
        q: 'Is the content in the cropped-away margin deleted from the file, or only hidden?',
        a: 'Only hidden. VellumPDF changes each page’s crop box (CropBox) — the area PDF readers display — without touching the content outside it. That original content therefore stays physically present in the file produced, and could be recovered with a tool able to change that box again.',
      },
      {
        q: 'Is cropping a safe way to make unwanted information at the edge of a page disappear?',
        a: 'No. Because content outside the new crop box is only hidden and not deleted, confidential information reaching into the removed margin stays in the file. To make it truly disappear, use the redaction tool, which removes content from the file it produces instead of hiding it.',
      },
      {
        q: 'If my PDF has pages of different sizes, is the margin preview reliable for all of them?',
        a: 'The preview shown before you confirm is based on the dimensions of the first page. When cropping actually runs, though, every page is checked individually: if the margins you entered exceed the usable area of a smaller page elsewhere in the document, the operation stops with an error message. Check the smallest pages of a document with mixed page sizes before confirming.',
      },
    ],
    es: [
      {
        q: '¿Cómo recortar los márgenes de un PDF en todas las páginas?',
        a: 'Indique el margen que se retira arriba, abajo, a la izquierda y a la derecha en milímetros, o trace la zona que se conserva en la vista previa; «Detectar los márgenes blancos» la calcula por usted. La vista previa muestra el resultado antes de confirmar, y el recorte se aplica a todas las páginas o solo a las indicadas en «Páginas que recortar».',
      },
      {
        q: '¿El recorte puede hacer desaparecer contenido por error?',
        a: 'Si los márgenes introducidos superan el área útil de la página, VellumPDF le avisa antes de confirmar. Compruebe la vista previa para asegurarse de que ningún texto o imagen importante se encuentra en la zona retirada.',
      },
      {
        q: '¿Se envían mis archivos en línea para el recorte?',
        a: 'No, el cálculo se realiza en su navegador, sin transmisión a un servidor, y la herramienta es gratuita. Un PDF protegido por contraseña debe desbloquearse antes de recortarlo.',
      },
      {
        q: '¿El contenido situado en el margen recortado se elimina del archivo, o solo se oculta?',
        a: 'Solo se oculta. VellumPDF modifica el marco de recorte (CropBox) de cada página — el área que muestran los lectores de PDF — sin tocar el contenido que se encuentra fuera de él. Ese contenido original permanece, por tanto, físicamente presente en el archivo producido y podría recuperarse con una herramienta capaz de modificar de nuevo ese marco.',
      },
      {
        q: '¿Es el recorte una forma segura de hacer desaparecer una información no deseada en el borde de la página?',
        a: 'No. Dado que el contenido fuera del nuevo marco solo se oculta y no se elimina, una información confidencial que sobrepase el margen retirado permanece en el archivo. Para hacerla desaparecer de verdad, utilice la censura, que elimina el contenido del archivo producido en lugar de ocultarlo.',
      },
      {
        q: 'Si mi PDF contiene páginas de tamaños diferentes, ¿es fiable la vista previa de los márgenes para todas ellas?',
        a: 'La vista previa mostrada antes de confirmar se basa en las dimensiones de la primera página. Sin embargo, al recortar, cada página se verifica individualmente: si los márgenes introducidos superan la superficie útil de una página más pequeña en otra parte del documento, la operación se detiene con un mensaje de error. Compruebe las páginas más pequeñas de un documento con formatos mixtos antes de confirmar.',
      },
    ],
    pt: [
      {
        q: 'Como cortar as margens de um PDF em todas as páginas?',
        a: 'Indique a margem a retirar em cima, embaixo, à esquerda e à direita em milímetros, ou trace a área a manter na pré-visualização; «Detectar as margens brancas» calcula-a para você. A pré-visualização mostra o resultado antes da confirmação, e o recorte vale para todas as páginas ou só para as indicadas em «Páginas a recortar».',
      },
      {
        q: 'O corte pode fazer desaparecer conteúdo por engano?',
        a: 'Se as margens digitadas ultrapassarem a área útil da página, o VellumPDF avisa antes de confirmar. Confira a pré-visualização para ter certeza de que nenhum texto ou imagem importante está na zona retirada.',
      },
      {
        q: 'Os meus arquivos são enviados on-line para o corte?',
        a: 'Não, o cálculo é feito no seu navegador, sem transmissão a um servidor, e a ferramenta é gratuita. Um PDF protegido por senha precisa ser desbloqueado antes do corte.',
      },
      {
        q: 'O conteúdo situado na margem cortada é removido do arquivo, ou só escondido?',
        a: 'Só escondido. O VellumPDF altera a caixa de corte (CropBox) de cada página — a área que os leitores de PDF exibem — sem tocar no conteúdo que fica fora dela. Esse conteúdo original permanece, portanto, fisicamente presente no arquivo produzido e poderia ser recuperado com uma ferramenta capaz de alterar essa caixa de novo.',
      },
      {
        q: 'O corte é uma forma segura de fazer sumir uma informação indesejada na borda da página?',
        a: 'Não. Como o conteúdo fora da nova caixa é só escondido e não removido, uma informação confidencial que ultrapasse a margem retirada permanece no arquivo. Para fazê-la desaparecer de verdade, use a ocultação, que remove o conteúdo do arquivo produzido em vez de escondê-lo.',
      },
      {
        q: 'Se o meu PDF tiver páginas de tamanhos diferentes, a pré-visualização das margens é confiável para todas?',
        a: 'A pré-visualização exibida antes de confirmar se baseia nas dimensões da primeira página. No corte, porém, cada página é verificada individualmente: se as margens digitadas ultrapassarem a superfície útil de uma página menor em outra parte do documento, a operação para com uma mensagem de erro. Confira as páginas menores de um documento com formatos mistos antes de confirmar.',
      },
    ],
    hi: [
      {
        q: 'सभी पृष्ठों के हाशिये PDF से कैसे काटें?',
        a: 'ऊपर, नीचे, बाएँ और दाएँ से हटाने वाला हाशिया मिलीमीटर में बताएँ, या पूर्वावलोकन पर रखने वाला क्षेत्र खींचें; “सफ़ेद हाशिये पहचानें” उसे आपके लिए निकाल देता है। पूर्वावलोकन पुष्टि से पहले नतीजा दिखाता है, और छँटाई सभी पृष्ठों पर लागू होती है, या सिर्फ़ उन पर जो “काटने वाले पृष्ठ” में बताए गए हों।',
      },
      {
        q: 'क्या काटना ग़लती से सामग्री को ग़ायब कर सकता है?',
        a: 'अगर लिखे गए हाशिये पृष्ठ के उपयोगी आकार से बड़े हों तो VellumPDF पुष्टि से पहले आपको चेताता है। पूर्वावलोकन देखकर पक्का कर लें कि हटाए जाने वाले क्षेत्र में कोई उपयोगी टेक्स्ट या इमेज नहीं।',
      },
      {
        q: 'क्या काटने के लिए मेरी फ़ाइलें ऑनलाइन भेजी जाती हैं?',
        a: 'नहीं, गणना आपके ब्राउज़र में होती है, किसी सर्वर को भेजे बिना, और टूल मुफ़्त है। पासवर्ड से सुरक्षित PDF को काटने से पहले अनलॉक करना होगा।',
      },
      {
        q: 'क्या कटे हुए हाशिये की सामग्री फ़ाइल से मिटाई जाती है, या सिर्फ़ छिपाई जाती है?',
        a: 'सिर्फ़ छिपाई जाती है। VellumPDF हर पृष्ठ का छँटाई का चौखटा (CropBox) बदलता है — वह क्षेत्र जिसे PDF रीडर दिखाते हैं — बाहर की सामग्री को छुए बिना। इसलिए वह मूल सामग्री बनी फ़ाइल में भौतिक रूप से मौजूद रहती है और इस चौखटे को दोबारा बदल सकने वाले टूल से वापस पाई जा सकती है।',
      },
      {
        q: 'क्या काटना पृष्ठ के किनारे की अवांछित जानकारी को ग़ायब करने का सुरक्षित तरीक़ा है?',
        a: 'नहीं। चूँकि नए चौखटे के बाहर की सामग्री सिर्फ़ छिपी है, मिटी नहीं, हटाए गए हाशिये से बाहर निकलने वाली गोपनीय जानकारी फ़ाइल में रह जाती है। उसे सचमुच ग़ायब करने के लिए रिडैक्शन इस्तेमाल करें, जो सामग्री को छिपाने के बजाय बनी फ़ाइल से हटाता है।',
      },
      {
        q: 'अगर मेरी PDF में अलग-अलग आकार के पृष्ठ हों तो क्या हाशियों का पूर्वावलोकन सभी के लिए भरोसेमंद है?',
        a: 'पुष्टि से पहले दिखने वाला पूर्वावलोकन पहले पृष्ठ के आयामों पर टिका है। काटते समय हालाँकि हर पृष्ठ अलग से जाँचा जाता है: अगर लिखे गए हाशिये दस्तावेज़ में कहीं और के किसी छोटे पृष्ठ की उपयोगी सतह से बड़े हों तो क्रिया एक त्रुटि संदेश के साथ रुक जाती है। मिले-जुले आकार वाले दस्तावेज़ के सबसे छोटे पृष्ठ पुष्टि से पहले जाँच लें।',
      },
    ],
    ar: [
      {
        q: 'كيف أقص هوامش ملف PDF في كل الصفحات؟',
        a: 'حدّد الهامش المراد إزالته في الأعلى والأسفل واليسار واليمين بالمليمتر، أو ارسم المنطقة المراد الاحتفاظ بها على المعاينة؛ ويحسبها لك «اكتشاف الهوامش البيضاء». وتعرض المعاينة النتيجة قبل التأكيد، ويُطبَّق القص على كل الصفحات، أو على الصفحات المحددة في «الصفحات المراد قص هوامشها» فقط.',
      },
      {
        q: 'هل يمكن أن يؤدي قص الهوامش إلى اختفاء محتوى عن طريق الخطأ؟',
        a: 'إذا تجاوزت الهوامش المُدخَلة الحجم المفيد للصفحة، ينبّهك VellumPDF قبل التأكيد. فتحقق من المعاينة للتأكد من أن أي نص أو صورة مفيدة لا تقع في المنطقة المُزالة.',
      },
      {
        q: 'هل تُرسل ملفاتي عبر الإنترنت لقص الهوامش؟',
        a: 'لا، يجري الحساب داخل متصفحك، دون نقل إلى خادم، والأداة مجانية. ويجب إزالة الحماية عن ملف PDF المحمي بكلمة مرور قبل قص هوامشه.',
      },
      {
        q: 'هل يُحذف المحتوى الواقع في الهامش المقصوص من الملف، أم يُخفى فقط؟',
        a: 'يُخفى فقط. يعدّل VellumPDF إطار القص (CropBox) لكل صفحة — المنطقة التي تعرضها قارئات PDF — دون المساس بالمحتوى الواقع خارجه. فيبقى هذا المحتوى الأصلي موجودًا فعليًا في الملف الناتج، وسيبقى قابلًا للاسترجاع بأداة قادرة على تعديل هذا الإطار من جديد.',
      },
      {
        q: 'هل قص الهوامش وسيلة آمنة لإخفاء معلومة غير مرغوب فيها على حافة الصفحة؟',
        a: 'لا. فبما أن المحتوى خارج الإطار الجديد مخفي لا محذوف، فإن معلومة سرية تتجاوز الهامش المُزال تبقى في الملف. ولإخفائها فعلًا، استخدم التسويد، الذي يزيل المحتوى من الملف الناتج بدل إخفائه.',
      },
      {
        q: 'إذا كان ملف PDF الخاص بي يحتوي على صفحات بأحجام مختلفة، فهل معاينة الهوامش موثوقة لكلها؟',
        a: 'تعتمد المعاينة المعروضة قبل التأكيد على أبعاد الصفحة الأولى. لكن عند القص، تُفحص كل صفحة على حدة: فإذا تجاوزت الهوامش المُدخَلة المساحة المفيدة لصفحة أصغر في موضع آخر من المستند، توقفت العملية برسالة خطأ. فتحقق من أصغر الصفحات في مستند بمقاسات مختلطة قبل التأكيد.',
      },
    ],
    th: [
      {
        q: 'ตัดขอบ PDF ในทุกหน้าได้อย่างไร',
        a: 'ระบุขอบที่ต้องการนำออกด้านบน ด้านล่าง ซ้าย และขวาเป็นมิลลิเมตร หรือวาดพื้นที่ที่ต้องการเก็บบนตัวอย่าง “ตรวจจับขอบสีขาว” คำนวณให้ ตัวอย่างแสดงผลลัพธ์ก่อนยืนยัน และการครอบตัดใช้กับทุกหน้า หรือเฉพาะหน้าที่ระบุใน “หน้าที่ต้องการตัดขอบ”',
      },
      {
        q: 'การตัดขอบทำให้เนื้อหาหายไปโดยไม่ตั้งใจได้หรือไม่',
        a: 'หากขอบที่ป้อนเกินขนาดที่ใช้ได้ของหน้า VellumPDF จะเตือนก่อนยืนยัน ตรวจดูตัวอย่างเพื่อให้แน่ใจว่าไม่มีข้อความหรือรูปภาพที่มีประโยชน์อยู่ในพื้นที่ที่นำออก',
      },
      {
        q: 'ไฟล์ของฉันถูกส่งออนไลน์เพื่อตัดขอบหรือไม่',
        a: 'ไม่ การคำนวณทำในเบราว์เซอร์ของคุณ โดยไม่ส่งไปยังเซิร์ฟเวอร์ และเครื่องมือฟรี PDF ที่ป้องกันด้วยรหัสผ่านต้องปลดล็อกก่อนตัดขอบ',
      },
      {
        q: 'เนื้อหาที่อยู่ในขอบที่ตัดถูกลบออกจากไฟล์ หรือเพียงถูกซ่อน',
        a: 'เพียงถูกซ่อน VellumPDF แก้ไขกรอบครอบตัด (CropBox) ของแต่ละหน้า ซึ่งเป็นพื้นที่ที่โปรแกรมอ่าน PDF แสดง โดยไม่แตะต้องเนื้อหาที่อยู่นอกกรอบ เนื้อหาต้นฉบับนั้นจึงยังอยู่จริงในไฟล์ที่สร้าง และกู้คืนได้ด้วยเครื่องมือที่แก้กรอบนี้ได้อีกครั้ง',
      },
      {
        q: 'การตัดขอบเป็นวิธีที่ปลอดภัยในการทำให้ข้อมูลที่ไม่ต้องการที่ขอบหน้าหายไปหรือไม่',
        a: 'ไม่ เพราะเนื้อหานอกกรอบใหม่เพียงถูกซ่อน ไม่ได้ถูกลบ ข้อมูลลับที่ล้นออกไปในขอบที่นำออกจึงยังอยู่ในไฟล์ หากต้องการให้หายไปจริง ให้ใช้การปกปิดข้อมูล ซึ่งลบเนื้อหาออกจากไฟล์ที่สร้างแทนที่จะซ่อน',
      },
      {
        q: 'หาก PDF ของฉันมีหน้าหลายขนาด ตัวอย่างของขอบเชื่อถือได้กับทุกหน้าหรือไม่',
        a: 'ตัวอย่างที่แสดงก่อนยืนยันอาศัยขนาดของหน้าแรก แต่เมื่อตัดขอบ แต่ละหน้าจะถูกตรวจเป็นรายหน้า หากขอบที่ป้อนเกินพื้นที่ใช้งานของหน้าที่เล็กกว่าที่อื่นในเอกสาร การดำเนินการจะหยุดพร้อมข้อความผิดพลาด โปรดตรวจหน้าที่เล็กที่สุดของเอกสารที่มีขนาดปะปนก่อนยืนยัน',
      },
    ],
    ja: [
      {
        q: 'すべてのページで、PDFの余白を切り取るには？',
        a: '上、下、左、右の取り除く余白を、ミリメートルで指定するか、プレビュー上で、残す範囲をなぞって指定します。「白い余白を検出」は、それを自動で計算します。プレビューが、確定の前に結果を示します。トリミングは、すべてのページ、または「トリミングするページ」で指定したページだけに適用されます。',
      },
      {
        q: 'トリミングで、誤って内容が消えることがありますか？',
        a: '入力した余白が、ページの有効な範囲を超える場合は、VellumPDFが、確定の前に警告します。取り除く範囲に、重要なテキストや画像がないことを、プレビューでご確認ください。',
      },
      {
        q: 'トリミングのために、ファイルはオンラインに送られますか？',
        a: 'いいえ。計算はお使いのブラウザー内で行われ、サーバーに送信されることはなく、ツールは無料です。パスワードで保護されたPDFは、トリミングの前に、ロックを解除する必要があります。',
      },
      {
        q: '切り取った余白にある内容は、ファイルから取り除かれますか？ それとも、隠されるだけですか？',
        a: '隠されるだけです。VellumPDFは、各ページのトリミングボックス（CropBox、PDFビューアーが表示する範囲）を書き換えます。その外にある内容には、手を加えません。したがって、その元の内容は、作成されたファイルの中に、物理的に残っており、このボックスをもう一度変えられるツールがあれば、取り戻せる可能性があります。',
      },
      {
        q: 'トリミングは、ページの縁にある不要な情報を、確実に消す方法ですか？',
        a: 'いいえ。新しいボックスの外にある内容は、隠されるだけで、取り除かれてはいません。そのため、取り除いた余白をはみ出す機密情報は、ファイルの中に残ります。本当に消すには、墨消しを使ってください。墨消しは、内容を隠すのではなく、作成されたファイルから取り除きます。',
      },
      {
        q: 'PDFにサイズの違うページがある場合、余白のプレビューは、すべてのページに対して信頼できますか？',
        a: '確定の前に表示されるプレビューは、1ページ目の寸法にもとづいています。ただし、実際のトリミングでは、各ページが個別に確認されます。入力した余白が、ドキュメントの別の場所にある、より小さなページの有効な面積を超えていると、操作はエラーメッセージとともに止まります。形式が混在するドキュメントでは、確定する前に、小さいページをご確認ください。',
      },
    ],
    uk: [
      {
        q: 'Як обрізати поля PDF на всіх сторінках?',
        a: 'Вкажіть поле, яке треба прибрати вгорі, внизу, ліворуч і праворуч у міліметрах, або окресліть ділянку, яку треба залишити, на попередньому перегляді; «Виявити білі поля» обчислює її за Вас. Попередній перегляд показує результат до підтвердження, а кадрування застосовується до всіх сторінок або лише до сторінок, указаних у «Сторінки для обрізання».',
      },
      {
        q: 'Чи може обрізання помилково прибрати вміст?',
        a: 'Якщо введені поля перевищують корисний розмір сторінки, VellumPDF попереджає перед підтвердженням. Перевірте попередній перегляд, щоб переконатися, що жодного корисного тексту чи зображення немає в ділянці, яку прибирають.',
      },
      {
        q: 'Чи мої файли надсилаються онлайн для обрізання?',
        a: 'Ні, обчислення відбувається у Вашому браузері, без передавання на сервер, а інструмент безкоштовний. PDF, захищений паролем, треба розблокувати перед обрізанням.',
      },
      {
        q: 'Чи вміст, розташований у обрізаному полі, видаляється з файлу чи лише приховується?',
        a: 'Лише приховується. VellumPDF змінює рамку кадрування (CropBox) кожної сторінки, тобто ділянку, яку показують програми для PDF, не чіпаючи вмісту за її межами. Тому цей початковий вміст фізично залишається у створеному файлі й залишався б відновлюваним за допомогою інструмента, здатного знову змінити цю рамку.',
      },
      {
        q: 'Чи обрізання є надійним способом прибрати небажану інформацію на краю сторінки?',
        a: 'Ні. Оскільки вміст за новою рамкою лише приховується, а не видаляється, конфіденційна інформація, що виходить за прибране поле, залишається у файлі. Щоб справді її прибрати, скористайтеся приховуванням даних, яке видаляє вміст зі створеного файлу, а не ховає його.',
      },
      {
        q: 'Якщо мій PDF містить сторінки різних розмірів, чи попередній перегляд полів надійний для всіх?',
        a: 'Попередній перегляд, що показується до підтвердження, спирається на розміри першої сторінки. Проте під час обрізання кожна сторінка перевіряється окремо: якщо введені поля перевищують корисну поверхню меншої сторінки деінде в документі, операція зупиняється з повідомленням про помилку. Перевірте найменші сторінки документа зі змішаними форматами перед підтвердженням.',
      },
    ],
    ko: [
      {
        q: '모든 페이지에서 PDF의 여백을 자르려면 어떻게 하나요?',
        a: '위, 아래, 왼쪽, 오른쪽에서 제거할 여백을 밀리미터 단위로 입력하거나, 미리보기에서 남길 영역을 직접 그리세요. 「흰 여백 감지」가 대신 계산해 줍니다. 미리보기가 확정하기 전에 결과를 보여 주며, 자르기는 모든 페이지에, 또는 「자를 페이지」에 지정한 페이지에만 적용됩니다.',
      },
      {
        q: '자르기 때문에 실수로 내용이 사라질 수 있나요?',
        a: '입력한 여백이 페이지의 유효 영역을 넘으면 VellumPDF가 확정하기 전에 알려 줍니다. 제거되는 영역에 중요한 텍스트나 이미지가 없는지 미리보기로 확인하세요.',
      },
      {
        q: '자르기 위해 파일이 온라인으로 전송되나요?',
        a: '아니요, 계산은 브라우저에서 이루어지며 서버로 전송되지 않고, 도구는 무료입니다. 비밀번호로 보호된 PDF는 자르기 전에 잠금을 해제해야 합니다.',
      },
      {
        q: '잘라낸 여백에 있던 내용은 파일에서 제거되나요, 아니면 숨겨지기만 하나요?',
        a: '숨겨지기만 합니다. VellumPDF는 각 페이지의 자르기 상자(CropBox), 즉 PDF 뷰어가 표시하는 영역을 변경할 뿐 그 밖에 있는 내용은 건드리지 않습니다. 따라서 그 원본 내용은 만들어진 파일에 물리적으로 그대로 남아 있으며, 이 상자를 다시 바꿀 수 있는 도구로 되살릴 수 있습니다.',
      },
      {
        q: '자르기는 페이지 가장자리의 원치 않는 정보를 없애는 안전한 방법인가요?',
        a: '아니요. 새 상자 밖의 내용은 제거되지 않고 숨겨질 뿐이므로, 잘라낸 여백에 걸쳐 있는 기밀 정보는 파일에 그대로 남아 있습니다. 정말로 없애려면 숨기는 대신 만들어진 파일에서 내용을 제거하는 가리기를 사용하세요.',
      },
      {
        q: 'PDF에 크기가 다른 페이지가 있으면 여백 미리보기를 모든 페이지에 신뢰할 수 있나요?',
        a: '확정하기 전에 표시되는 미리보기는 첫 페이지의 크기를 기준으로 합니다. 하지만 자를 때는 각 페이지를 개별적으로 확인합니다. 문서의 다른 곳에 있는 더 작은 페이지의 유효 면적을 입력한 여백이 넘으면 작업이 오류 메시지와 함께 중단됩니다. 크기가 섞인 문서는 확정하기 전에 더 작은 페이지를 확인하세요.',
      },
    ],
    ru: [
      {
        q: 'Как обрезать поля PDF на всех страницах?',
        a: 'Укажите поле, которое нужно убрать сверху, снизу, слева и справа, в миллиметрах, или обведите область, которую нужно оставить, на предварительном просмотре; «Определить белые поля» вычислит её за вас. Предварительный просмотр показывает результат до подтверждения, а обрезка применяется ко всем страницам либо только к тем, что указаны в «Страницы для обрезки».',
      },
      {
        q: 'Может ли обрезка по ошибке убрать содержимое?',
        a: 'Если введённые поля превышают полезный размер страницы, VellumPDF предупреждает вас до подтверждения. Проверьте предварительный просмотр, чтобы убедиться, что в убираемой области нет полезного текста или изображения.',
      },
      {
        q: 'Отправляются ли мои файлы в сеть для обрезки?',
        a: 'Нет, вычисление выполняется в вашем браузере, без передачи на сервер, а инструмент бесплатный. PDF, защищённый паролем, нужно разблокировать перед обрезкой.',
      },
      {
        q: 'Содержимое, находящееся в обрезанном поле, удаляется из файла или только скрывается?',
        a: 'Только скрывается. VellumPDF изменяет рамку обрезки (CropBox) каждой страницы — область, которую показывают программы просмотра PDF, — не затрагивая содержимое за её пределами. Поэтому это исходное содержимое физически остаётся в созданном файле и могло бы быть восстановлено инструментом, способным снова изменить эту рамку.',
      },
      {
        q: 'Надёжный ли способ обрезка, чтобы убрать нежелательные сведения у края страницы?',
        a: 'Нет. Поскольку содержимое за пределами новой рамки только скрыто, а не удалено, конфиденциальные сведения, выходящие за убранное поле, остаются в файле. Чтобы они действительно исчезли, используйте скрытие данных, которое удаляет содержимое из созданного файла, а не прячет его.',
      },
      {
        q: 'Если в моём PDF страницы разных размеров, надёжен ли предварительный просмотр полей для всех?',
        a: 'Предварительный просмотр, показываемый до подтверждения, опирается на размеры первой страницы. Однако в момент обрезки каждая страница проверяется отдельно: если введённые поля превышают полезную площадь меньшей страницы где-то в документе, операция останавливается с сообщением об ошибке. Проверьте самые маленькие страницы документа смешанных форматов, прежде чем подтверждать.',
      },
    ],
    zh: [
      {
        q: '如何裁剪 PDF 所有页面的页边距？',
        a: '以毫米为单位，填写顶部、底部、左侧和右侧要去掉的页边距，或者在预览上划出要保留的区域；“检测白边”会替您计算。预览会在确认之前显示结果，裁剪会应用到所有页面，或者只应用到“要裁剪的页面”中指定的页面。',
      },
      {
        q: '裁剪会错误地让内容消失吗？',
        a: '如果所填写的页边距，超过了页面的有效尺寸，VellumPDF 会在确认之前提醒您。请检查预览，确保被去掉的区域里，没有任何有用的文字或图片。',
      },
      {
        q: '我的文件会被发送到网上进行裁剪吗？',
        a: '不会，计算在您的浏览器中进行，不会传输到服务器，而且这个工具免费。受密码保护的 PDF，必须先解除密码，才能裁剪。',
      },
      {
        q: '被裁掉的页边距中的内容，是从文件中删除了，还是只是被遮住了？',
        a: '只是被遮住了。VellumPDF 修改的是每一页的裁剪框（CropBox）——也就是 PDF 阅读器显示的区域——而不触及位于其外的内容。因此，这些原始内容在生成的文件中，仍然实际存在，用一个能再次修改这个框的工具，仍然可以找回。',
      },
      {
        q: '裁剪，是让页面边缘不想要的信息消失的可靠办法吗？',
        a: '不是。由于新框之外的内容只是被遮住，而不是被删除，超出被去掉的页边距的保密信息，仍然留在文件中。若要真正让它消失，请使用涂黑，它会把内容从生成的文件中去除，而不是把它藏起来。',
      },
      {
        q: '如果我的 PDF 含有不同尺寸的页面，页边距的预览对所有页面都可靠吗？',
        a: '确认之前显示的预览，依据的是第一页的尺寸。不过，在裁剪时，每一页都会被单独检查：如果所填写的页边距，超过了文档中其他地方某个更小页面的有效面积，操作就会停止，并给出错误消息。在确认之前，请检查混合尺寸文档中最小的那些页面。',
      },
    ],
    pl: [
      {
        q: 'Jak przyciąć marginesy pliku PDF na wszystkich stronach?',
        a: 'Wskaż margines do usunięcia u góry, u dołu, po lewej i po prawej w milimetrach, albo zaznacz obszar do zachowania w podglądzie; „Wykryj białe marginesy” oblicza to za Ciebie. Podgląd pokazuje wynik przed zatwierdzeniem, a przycinanie obejmuje wszystkie strony albo tylko wskazane w „Strony do przycięcia”.',
      },
      {
        q: 'Czy przycinanie może przypadkowo usunąć treść?',
        a: 'Jeśli wpisane marginesy przekroczą użyteczny obszar strony, VellumPDF ostrzega przed zatwierdzeniem. Sprawdź podgląd, aby upewnić się, że żaden ważny tekst ani obraz nie znajduje się w usuwanej strefie.',
      },
      {
        q: 'Czy moje pliki są wysyłane online do przycinania?',
        a: 'Nie, obliczenia wykonuje Twoja przeglądarka, bez przesyłania na serwer, a narzędzie jest darmowe. Plik PDF zabezpieczony hasłem trzeba odblokować przed przycięciem.',
      },
      {
        q: 'Czy treść znajdująca się w przyciętym marginesie jest usuwana z pliku, czy tylko ukrywana?',
        a: 'Tylko ukrywana. VellumPDF zmienia obszar przycięcia (CropBox) każdej strony — obszar wyświetlany przez czytniki PDF — nie dotykając treści znajdującej się poza nim. Ta oryginalna treść pozostaje więc fizycznie obecna w utworzonym pliku i mogłaby zostać odzyskana narzędziem zdolnym ponownie zmienić ten obszar.',
      },
      {
        q: 'Czy przycinanie jest bezpiecznym sposobem na usunięcie niepożądanej informacji na krawędzi strony?',
        a: 'Nie. Ponieważ treść poza nowym obszarem jest tylko ukryta, a nie usunięta, poufna informacja wykraczająca poza usunięty margines pozostaje w pliku. Aby naprawdę ją usunąć, użyj zaczerniania, które usuwa treść z utworzonego pliku zamiast ją ukrywać.',
      },
      {
        q: 'Jeśli mój plik PDF ma strony różnych rozmiarów, czy podgląd marginesów jest wiarygodny dla wszystkich?',
        a: 'Podgląd wyświetlany przed zatwierdzeniem opiera się na wymiarach pierwszej strony. Przy samym przycinaniu jednak każda strona jest sprawdzana osobno: jeśli wpisane marginesy przekroczą użyteczną powierzchnię mniejszej strony w innej części dokumentu, operacja zatrzymuje się z komunikatem błędu. Sprawdź mniejsze strony dokumentu o mieszanych formatach przed zatwierdzeniem.',
      },
    ],
    tr: [
      {
        q: 'Tüm sayfalarda bir PDF’in kenar boşlukları nasıl kesilir?',
        a: 'Yukarıda, aşağıda, solda ve sağda kaldırılacak kenar boşluğunu milimetre cinsinden belirtin, veya önizlemede korunacak alanı çizin; «Beyaz kenar boşluklarını algıla» bunu sizin için hesaplar. Önizleme, onaylamadan önce sonucu gösterir, ve kırpma tüm sayfalar için veya yalnızca «Kırpılacak sayfalar»da belirtilenler için geçerlidir.',
      },
      {
        q: 'Kırpma yanlışlıkla içeriği kaybettirebilir mi?',
        a: 'Girilen kenar boşlukları sayfanın kullanılabilir alanını aşarsa, VellumPDF onaylamadan önce uyarır. Kaldırılan bölgede önemli bir metin veya görsel olmadığından emin olmak için önizlemeyi kontrol edin.',
      },
      {
        q: 'Dosyalarım kırpma için çevrimiçi mi gönderiliyor?',
        a: 'Hayır, hesaplama tarayıcınızda yapılır, bir sunucuya iletim olmadan, ve araç ücretsizdir. Parola korumalı bir PDF, kırpmadan önce kilidinin açılması gerekir.',
      },
      {
        q: 'Kırpılan kenar boşluğundaki içerik dosyadan kaldırılıyor mu, yoksa yalnızca gizleniyor mu?',
        a: 'Yalnızca gizleniyor. VellumPDF, her sayfanın kırpma kutusunu (CropBox) — PDF okuyucularının gösterdiği alanı — değiştirir, dışında kalan içeriğe dokunmadan. Bu orijinal içerik, dolayısıyla üretilen dosyada fiziksel olarak mevcut kalır ve bu kutuyu yeniden değiştirebilen bir araçla geri kazanılabilir.',
      },
      {
        q: 'Kırpma, sayfa kenarındaki istenmeyen bir bilgiyi ortadan kaldırmanın güvenli bir yolu mu?',
        a: 'Hayır. Yeni kutunun dışındaki içerik yalnızca gizlendiği ve kaldırılmadığı için, kaldırılan kenar boşluğunu aşan gizli bir bilgi dosyada kalır. Gerçekten kaybolmasını sağlamak için, gizlemek yerine dosyadan içeriği kaldıran karartmayı kullanın.',
      },
      {
        q: 'PDF’imin farklı boyutlarda sayfaları varsa, kenar boşluğu önizlemesi hepsi için güvenilir mi?',
        a: 'Onaylamadan önce gösterilen önizleme ilk sayfanın boyutlarına dayanır. Ancak kırpmada, her sayfa ayrı ayrı kontrol edilir: girilen kenar boşlukları belgenin başka bir yerindeki daha küçük bir sayfanın kullanılabilir yüzeyini aşarsa, işlem bir hata mesajıyla durur. Onaylamadan önce karışık biçimli bir belgenin daha küçük sayfalarını kontrol edin.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara memotong margin PDF pada semua halaman?',
        a: 'Tentukan margin yang akan dihapus di atas, bawah, kiri, dan kanan dalam milimeter, atau gambar area yang ingin dipertahankan pada pratinjau; «Deteksi margin putih» menghitungnya untuk Anda. Pratinjau menampilkan hasil sebelum konfirmasi, dan pemotongan diterapkan ke semua halaman, atau hanya halaman yang ditentukan pada «Halaman yang dipotong».',
      },
      {
        q: 'Bisakah pemotongan menghilangkan isi secara tidak sengaja?',
        a: 'Jika margin yang dimasukkan melebihi ukuran berguna halaman, VellumPDF memperingatkan Anda sebelum konfirmasi. Periksa pratinjau untuk memastikan tidak ada teks atau gambar penting yang berada di area yang dihapus.',
      },
      {
        q: 'Apakah berkas saya dikirim secara daring untuk pemotongan?',
        a: 'Tidak, perhitungan dilakukan di peramban Anda, tanpa dikirim ke server, dan alat ini gratis. PDF yang dilindungi kata sandi harus dibuka kuncinya sebelum dipotong.',
      },
      {
        q: 'Apakah isi yang berada di margin yang dipotong dihapus dari berkas, atau hanya disembunyikan?',
        a: 'Hanya disembunyikan. VellumPDF mengubah bingkai pemotongan (CropBox) setiap halaman — area yang ditampilkan pembaca PDF — tanpa menyentuh isi yang berada di luarnya. Isi asli itu karenanya tetap ada secara fisik dalam berkas yang dihasilkan dan tetap dapat dipulihkan dengan alat yang mampu mengubah bingkai itu lagi.',
      },
      {
        q: 'Apakah pemotongan cara yang aman untuk menghilangkan informasi yang tidak diinginkan di tepi halaman?',
        a: 'Tidak. Karena isi di luar bingkai baru hanya disembunyikan dan tidak dihapus, informasi rahasia yang melampaui margin yang dipotong tetap ada dalam berkas. Untuk benar-benar menghilangkannya, gunakan penyensoran, yang menghapus isi dari berkas yang dihasilkan alih-alih menyembunyikannya.',
      },
      {
        q: 'Jika PDF saya berisi halaman berukuran berbeda-beda, apakah pratinjau margin dapat diandalkan untuk semuanya?',
        a: 'Pratinjau yang ditampilkan sebelum konfirmasi bergantung pada dimensi halaman pertama. Namun, saat pemotongan dilakukan, setiap halaman diperiksa secara individu: jika margin yang dimasukkan melebihi area berguna halaman yang lebih kecil di tempat lain dalam dokumen, operasi berhenti dengan pesan kesalahan. Periksa halaman terkecil pada dokumen dengan format campuran sebelum konfirmasi.',
      },
    ],
    nl: [
      {
        q: 'Hoe snijd ik de marges van een pdf op alle pagina’s bij?',
        a: 'Geef de marge op die u boven, onder, links en rechts wilt verwijderen, in millimeters, of teken het te behouden gebied in de voorvertoning; „Witte marges detecteren” berekent dit voor u. De voorvertoning toont het resultaat voordat u bevestigt, en het bijsnijden geldt voor alle pagina’s of alleen voor de pagina’s die zijn opgegeven in „Bij te snijden pagina’s”.',
      },
      {
        q: 'Kan het bijsnijden per ongeluk inhoud laten verdwijnen?',
        a: 'Als de ingevoerde marges het bruikbare gebied van de pagina overschrijden, waarschuwt VellumPDF voordat u bevestigt. Controleer de voorvertoning om zeker te zijn dat er geen belangrijke tekst of afbeelding in de verwijderde zone staat.',
      },
      {
        q: 'Worden mijn bestanden online verstuurd voor het bijsnijden?',
        a: 'Nee, de berekening gebeurt in uw browser, zonder verzending naar een server, en de tool is gratis. Een met een wachtwoord beveiligde pdf moet vóór het bijsnijden worden ontgrendeld.',
      },
      {
        q: 'Wordt de inhoud in de bijgesneden marge uit het bestand verwijderd, of alleen verborgen?',
        a: 'Alleen verborgen. VellumPDF wijzigt het bijsnijdkader (CropBox) van elke pagina — het gebied dat pdf-lezers weergeven — zonder de inhoud daarbuiten aan te raken. Die oorspronkelijke inhoud blijft dus fysiek aanwezig in het geproduceerde bestand en zou kunnen worden hersteld met een tool die dat kader opnieuw kan wijzigen.',
      },
      {
        q: 'Is bijsnijden een veilige manier om ongewenste informatie aan de rand van de pagina te laten verdwijnen?',
        a: 'Nee. Omdat de inhoud buiten het nieuwe kader alleen verborgen en niet verwijderd wordt, blijft vertrouwelijke informatie die buiten de weggehaalde marge valt, in het bestand aanwezig. Om deze werkelijk te laten verdwijnen, gebruikt u de zwartlaaktool, die de inhoud uit het geproduceerde bestand verwijdert in plaats van deze te verbergen.',
      },
      {
        q: 'Als mijn pdf pagina’s van verschillende formaten heeft, is de marge-voorvertoning dan voor alle pagina’s betrouwbaar?',
        a: 'De voorvertoning die wordt getoond voordat u bevestigt, is gebaseerd op de afmetingen van de eerste pagina. Bij het bijsnijden wordt echter elke pagina afzonderlijk gecontroleerd: als de ingevoerde marges het bruikbare oppervlak van een kleinere pagina elders in het document overschrijden, stopt de bewerking met een foutmelding. Controleer de kleinere pagina’s van een document met gemengde formaten voordat u bevestigt.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để cắt lề của một PDF trên tất cả các trang?',
        a: 'Nhập lề cần cắt bỏ ở trên, dưới, trái và phải theo milimét, hoặc tự vẽ vùng cần giữ lại trên bản xem trước; « Phát hiện lề trắng » sẽ tự tính giúp bạn. Bản xem trước hiển thị kết quả trước khi xác nhận, và việc cắt xén được áp dụng cho tất cả các trang, hoặc chỉ những trang được chỉ định trong « Trang cần cắt ».',
      },
      {
        q: 'Việc cắt lề có thể làm mất nội dung do nhầm lẫn không?',
        a: 'Nếu lề đã nhập vượt quá kích thước hữu ích của trang, VellumPDF sẽ cảnh báo bạn trước khi xác nhận. Hãy kiểm tra bản xem trước để chắc chắn rằng không có văn bản hay hình ảnh quan trọng nào nằm trong vùng bị cắt bỏ.',
      },
      {
        q: 'Các tệp của tôi có được gửi trực tuyến để cắt lề không?',
        a: 'Không, việc tính toán diễn ra trong trình duyệt của bạn, không truyền lên máy chủ nào, và công cụ này miễn phí. Một PDF được bảo vệ bằng mật khẩu cần được mở khóa trước khi có thể cắt lề.',
      },
      {
        q: 'Nội dung nằm trong phần lề đã cắt có bị xóa khỏi tệp không, hay chỉ bị che đi?',
        a: 'Chỉ bị che đi thôi. VellumPDF thay đổi khung cắt (CropBox) của mỗi trang — vùng mà các trình đọc PDF hiển thị — mà không đụng đến nội dung nằm bên ngoài khung đó. Nội dung gốc này vì vậy vẫn tồn tại thực sự trong tệp được tạo ra, và vẫn có thể khôi phục lại được bằng một công cụ có khả năng chỉnh sửa lại khung đó.',
      },
      {
        q: 'Việc cắt lề có phải là cách an toàn để loại bỏ một thông tin không mong muốn ở mép trang không?',
        a: 'Không. Vì nội dung nằm ngoài khung mới chỉ bị che chứ không bị xóa, một thông tin bảo mật tràn ra phần lề đã cắt vẫn còn tồn tại trong tệp. Để loại bỏ nó thực sự, hãy dùng công cụ bôi đen, vốn xóa hẳn nội dung khỏi tệp được tạo ra thay vì chỉ che nó đi.',
      },
      {
        q: 'Nếu PDF của tôi có các trang với kích thước khác nhau, bản xem trước lề có đáng tin cậy cho tất cả các trang không?',
        a: 'Bản xem trước hiển thị trước khi xác nhận dựa trên kích thước của trang đầu tiên. Tuy nhiên, khi thực sự cắt lề, mỗi trang được kiểm tra riêng lẻ: nếu lề đã nhập vượt quá diện tích hữu ích của một trang nhỏ hơn ở nơi khác trong tài liệu, thao tác sẽ dừng lại với một thông báo lỗi. Hãy kiểm tra các trang nhỏ nhất của một tài liệu có nhiều khổ trang khác nhau trước khi xác nhận.',
      },
    ],
  },

  aplatir: {
    fr: [
      {
        q: 'Que signifie aplatir un PDF ?',
        a: 'Aplatir un PDF, c’est fondre ses champs de formulaire et ses annotations dans le contenu de la page. Concrètement, il fusionne les champs remplis et les annotations avec le contenu de la page, pour produire un document figé où plus rien ne peut être modifié, décoché ou déplacé par erreur — utile avant d’archiver un formulaire complété.',
      },
      {
        q: 'Comment aplatir un PDF gratuitement ?',
        a: 'Déposez le fichier sur cette page, puis cliquez sur « Aplatir le document », puis téléchargez le PDF aplati, nommé « aplati-… ». L’opération est gratuite, sans inscription, et se fait dans votre navigateur, sans envoi du fichier.',
      },
      {
        q: 'L’aplatissement est-il réversible ?',
        a: 'Non, une fois les champs et annotations fusionnés au contenu, ils ne peuvent plus être édités ni réactivés en tant que champs interactifs. Gardez l’original si vous pensez devoir encore modifier le formulaire.',
      },
      {
        q: 'Cet outil envoie-t-il le document sur un serveur ?',
        a: 'Non, l’opération se déroule entièrement dans votre navigateur et l’outil est gratuit. Un PDF protégé par mot de passe doit d’abord être déverrouillé pour pouvoir être aplati.',
      },
      {
        q: 'Aplatir un PDF, est-ce la même chose que le protéger ?',
        a: 'Non. L’aplatissement fige l’apparence : les champs ne sont plus remplissables et les annotations ne se déplacent plus. Il n’empêche ni la copie du texte, ni l’impression, ni une modification ultérieure avec un logiciel d’édition. Pour restreindre l’usage du fichier, il faut le protéger ; pour retirer réellement une information, il faut la caviarder.',
      },
      {
        q: 'L’aplatissement supprime-t-il le texte caché sous une annotation ?',
        a: 'Non, et c’est le malentendu le plus coûteux. Un rectangle noir posé par-dessus un passage reste un dessin : après aplatissement, il fait partie du contenu de la page, mais le texte dessous est toujours dans le fichier et se copie. Pour faire disparaître une information, utilisez l’outil de caviardage, qui retire le texte du fichier produit.',
      },
      {
        q: 'Que se passe-t-il si le PDF ne contient aucun champ de formulaire ?',
        a: 'L’outil vous prévient : sans champ ni annotation, il n’y a rien à fondre dans la page et le document ressort pratiquement inchangé. L’aplatissement n’a d’intérêt que sur un formulaire rempli ou un document annoté.',
      },
    ],
    de: [
      {
        q: 'Was bewirkt das Fixieren eines PDF mit Formularfeldern?',
        a: 'Es verschmilzt ausgefüllte Felder und Anmerkungen mit dem Seiteninhalt und erzeugt so ein fixiertes Dokument, in dem nichts mehr versehentlich verändert, abgewählt oder verschoben werden kann — nützlich vor der Archivierung eines ausgefüllten Formulars.',
      },
      {
        q: 'Lässt sich das Fixieren rückgängig machen?',
        a: 'Nein, sobald Felder und Anmerkungen mit dem Inhalt verschmolzen sind, lassen sie sich nicht mehr bearbeiten oder als interaktive Felder reaktivieren. Bewahren Sie das Original auf, falls Sie das Formular später noch ändern müssen.',
      },
      {
        q: 'Sendet dieses Werkzeug das Dokument an einen Server?',
        a: 'Nein, der Vorgang läuft vollständig in Ihrem Browser ab, und das Werkzeug ist kostenlos. Ein passwortgeschütztes PDF muss zuerst entsperrt werden, bevor es fixiert werden kann.',
      },
      {
        q: 'Ist Fixieren dasselbe wie Schützen?',
        a: 'Nein. Das Fixieren friert das Erscheinungsbild ein: Felder lassen sich nicht mehr ausfüllen, Anmerkungen nicht mehr verschieben. Es verhindert weder das Kopieren des Textes noch das Drucken noch eine spätere Bearbeitung mit einem Editor. Wer die Nutzung einschränken will, schützt die Datei; wer eine Information wirklich entfernen will, schwärzt sie.',
      },
      {
        q: 'Entfernt das Fixieren den Text unter einer Anmerkung?',
        a: 'Nein, und das ist das teuerste Missverständnis. Ein schwarzes Rechteck über einer Stelle bleibt eine Zeichnung: nach dem Fixieren gehört es zum Seiteninhalt, der Text darunter steht aber weiterhin in der Datei und lässt sich kopieren. Um eine Information verschwinden zu lassen, nutzen Sie das Schwärzen-Werkzeug, das den Text aus der erzeugten Datei entfernt.',
      },
      {
        q: 'Was passiert, wenn das PDF gar keine Formularfelder enthält?',
        a: 'Das Werkzeug weist Sie darauf hin: ohne Felder und ohne Anmerkungen gibt es nichts, was in die Seite verschmolzen werden könnte, und das Dokument kommt praktisch unverändert heraus. Fixieren lohnt sich nur bei einem ausgefüllten Formular oder einem kommentierten Dokument.',
      },
    ],
    it: [
      {
        q: 'Cosa fa l’appiattimento di un PDF con campi modulo?',
        a: 'Fonde i campi compilati e le annotazioni con il contenuto della pagina, producendo un documento bloccato in cui nulla può più essere modificato, deselezionato o spostato per errore — utile prima di archiviare un modulo compilato.',
      },
      {
        q: 'L’appiattimento è reversibile?',
        a: 'No, una volta fusi campi e annotazioni con il contenuto, non possono più essere modificati né riattivati come campi interattivi. Conservi l’originale se pensa di dover ancora modificare il modulo.',
      },
      {
        q: 'Questo strumento invia il documento a un server?',
        a: 'No, l’operazione avviene interamente nel Suo browser e lo strumento è gratuito. Un PDF protetto da password deve prima essere sbloccato per poter essere appiattito.',
      },
      {
        q: 'Appiattire un PDF equivale a proteggerlo?',
        a: 'No. L’appiattimento blocca l’aspetto: i campi non sono più compilabili e le annotazioni non si spostano più. Non impedisce né la copia del testo, né la stampa, né una modifica successiva con un editor. Per limitare l’uso del file occorre proteggerlo; per togliere davvero un’informazione occorre oscurarla.',
      },
      {
        q: 'L’appiattimento elimina il testo nascosto sotto un’annotazione?',
        a: 'No, ed è l’equivoco più costoso. Un rettangolo nero posato su un passaggio resta un disegno: dopo l’appiattimento fa parte del contenuto della pagina, ma il testo sottostante è ancora nel file e si copia. Per far sparire un’informazione usi lo strumento di oscuramento, che rimuove il testo dal file prodotto.',
      },
      {
        q: 'Cosa succede se il PDF non contiene alcun campo modulo?',
        a: 'Lo strumento La avvisa: senza campi né annotazioni non c’è nulla da fondere nella pagina e il documento esce praticamente invariato. L’appiattimento ha senso solo su un modulo compilato o un documento annotato.',
      },
    ],
    en: [
      {
        q: 'What does flattening a PDF with form fields do?',
        a: 'It merges filled-in fields and annotations into the page content, producing a frozen document where nothing can be changed, unticked or moved by mistake — useful before archiving a completed form.',
      },
      {
        q: 'Is flattening reversible?',
        a: 'No, once fields and annotations are merged into the content, they can no longer be edited or reactivated as interactive fields. Keep the original if you think you’ll still need to edit the form.',
      },
      {
        q: 'Does this tool send the document to a server?',
        a: 'No, the operation runs entirely in your browser, and the tool is free. A password-protected PDF must first be unlocked before it can be flattened.',
      },
      {
        q: 'Is flattening the same as protecting a PDF?',
        a: 'No. Flattening freezes the appearance: fields can no longer be filled in and annotations no longer move. It prevents neither copying the text, nor printing, nor later editing with an editor. To restrict what can be done with the file, protect it; to actually remove a piece of information, redact it.',
      },
      {
        q: 'Does flattening remove the text hidden under an annotation?',
        a: 'No, and this is the costliest misunderstanding. A black rectangle drawn over a passage is still a drawing: after flattening it becomes part of the page content, but the text underneath is still in the file and can be copied. To make information disappear, use the redaction tool, which removes the text from the file it produces.',
      },
      {
        q: 'What happens if the PDF contains no form fields at all?',
        a: 'The tool warns you: with no fields and no annotations there is nothing to merge into the page, and the document comes out practically unchanged. Flattening is only worth it on a completed form or an annotated document.',
      },
    ],
    es: [
      {
        q: '¿Qué hace el aplanado de un PDF con campos de formulario?',
        a: 'Fusiona los campos rellenados y las anotaciones con el contenido de la página, para producir un documento fijo en el que ya nada puede modificarse, desmarcarse o desplazarse por error — útil antes de archivar un formulario completado.',
      },
      {
        q: '¿Es reversible el aplanado?',
        a: 'No, una vez que los campos y las anotaciones se fusionan con el contenido, ya no pueden editarse ni reactivarse como campos interactivos. Conserve el original si cree que todavía tendrá que modificar el formulario.',
      },
      {
        q: '¿Esta herramienta envía el documento a un servidor?',
        a: 'No, la operación se realiza enteramente en su navegador y la herramienta es gratuita. Un PDF protegido por contraseña debe desbloquearse primero para poder aplanarlo.',
      },
      {
        q: '¿Aplanar un PDF es lo mismo que protegerlo?',
        a: 'No. El aplanado fija la apariencia: los campos ya no se pueden rellenar y las anotaciones ya no se desplazan. No impide ni la copia del texto, ni la impresión, ni una modificación posterior con un programa de edición. Para restringir el uso del archivo hay que protegerlo; para retirar realmente una información hay que censurarla.',
      },
      {
        q: '¿El aplanado elimina el texto oculto bajo una anotación?',
        a: 'No, y es el malentendido más costoso. Un rectángulo negro colocado sobre un pasaje sigue siendo un dibujo: tras el aplanado pasa a formar parte del contenido de la página, pero el texto de debajo sigue en el archivo y se puede copiar. Para hacer desaparecer una información, utilice la herramienta de censura, que elimina el texto del archivo producido.',
      },
      {
        q: '¿Qué ocurre si el PDF no contiene ningún campo de formulario?',
        a: 'La herramienta se lo advierte: sin campos ni anotaciones no hay nada que fusionar en la página, y el documento sale prácticamente sin cambios. El aplanado solo tiene interés en un formulario relleno o un documento anotado.',
      },
    ],
    pt: [
      {
        q: 'O que faz o achatamento de um PDF com campos de formulário?',
        a: 'Ele funde os campos preenchidos e as anotações ao conteúdo da página, para produzir um documento fixo em que nada mais pode ser alterado, desmarcado ou movido por engano — útil antes de arquivar um formulário completo.',
      },
      {
        q: 'O achatamento é reversível?',
        a: 'Não, depois que os campos e as anotações são fundidos ao conteúdo, eles não podem mais ser editados nem reativados como campos interativos. Guarde o original se achar que ainda vai precisar alterar o formulário.',
      },
      {
        q: 'Esta ferramenta envia o documento a um servidor?',
        a: 'Não, a operação acontece inteiramente no seu navegador e a ferramenta é gratuita. Um PDF protegido por senha precisa ser desbloqueado primeiro para poder ser achatado.',
      },
      {
        q: 'Achatar um PDF é o mesmo que protegê-lo?',
        a: 'Não. O achatamento fixa a aparência: os campos não podem mais ser preenchidos e as anotações não se movem mais. Ele não impede nem a cópia do texto, nem a impressão, nem uma alteração posterior com um programa de edição. Para restringir o uso do arquivo é preciso protegê-lo; para remover de verdade uma informação é preciso ocultá-la.',
      },
      {
        q: 'O achatamento remove o texto escondido sob uma anotação?',
        a: 'Não, e é o mal-entendido mais caro. Um retângulo preto colocado sobre um trecho continua sendo um desenho: depois do achatamento, ele passa a fazer parte do conteúdo da página, mas o texto embaixo continua no arquivo e pode ser copiado. Para fazer sumir uma informação, use a ferramenta de ocultação, que remove o texto do arquivo produzido.',
      },
      {
        q: 'O que acontece se o PDF não tiver nenhum campo de formulário?',
        a: 'A ferramenta avisa: sem campos nem anotações não há nada a fundir na página, e o documento sai praticamente sem mudanças. O achatamento só faz sentido em um formulário preenchido ou em um documento anotado.',
      },
    ],
    hi: [
      {
        q: 'फ़ॉर्म फ़ील्ड वाली PDF को फ़्लैटन करने से क्या होता है?',
        a: 'वह भरे हुए फ़ील्ड और टिप्पणियों को पृष्ठ की सामग्री में मिला देता है, ताकि एक जमा हुआ दस्तावेज़ बने जिसमें कुछ भी ग़लती से बदला, निशान हटाया या खिसकाया न जा सके — भरे हुए फ़ॉर्म को संग्रहित करने से पहले काम का।',
      },
      {
        q: 'क्या फ़्लैटन करना पलटा जा सकता है?',
        a: 'नहीं, फ़ील्ड और टिप्पणियाँ सामग्री में मिलने के बाद उन्हें संपादित या इंटरैक्टिव फ़ील्ड के रूप में दोबारा सक्रिय नहीं किया जा सकता। अगर आपको लगे कि फ़ॉर्म में अभी बदलाव करने पड़ेंगे तो मूल प्रति रखें।',
      },
      {
        q: 'क्या यह टूल दस्तावेज़ को किसी सर्वर पर भेजता है?',
        a: 'नहीं, क्रिया पूरी तरह आपके ब्राउज़र में होती है और टूल मुफ़्त है। पासवर्ड से सुरक्षित PDF को फ़्लैटन करने से पहले अनलॉक करना होगा।',
      },
      {
        q: 'क्या PDF को फ़्लैटन करना और उसे सुरक्षित करना एक ही बात है?',
        a: 'नहीं। फ़्लैटन करना रूप को जमा देता है: फ़ील्ड अब भरे नहीं जा सकते और टिप्पणियाँ खिसकती नहीं। यह न टेक्स्ट की कॉपी रोकता है, न प्रिंट, न किसी संपादन सॉफ़्टवेयर से बाद में बदलाव। फ़ाइल का उपयोग सीमित करने के लिए उसे सुरक्षित करना होगा; कोई जानकारी सचमुच हटाने के लिए उसे रिडैक्ट करना होगा।',
      },
      {
        q: 'क्या फ़्लैटन करना किसी टिप्पणी के नीचे छिपा टेक्स्ट मिटा देता है?',
        a: 'नहीं, और यही सबसे महँगी ग़लतफ़हमी है। किसी अंश पर रखा काला आयत एक चित्र ही रहता है: फ़्लैटन के बाद वह पृष्ठ की सामग्री का हिस्सा बन जाता है, पर नीचे का टेक्स्ट अब भी फ़ाइल में है और कॉपी होता है। कोई जानकारी ग़ायब करने के लिए रिडैक्शन का टूल इस्तेमाल करें, जो बनी फ़ाइल से टेक्स्ट हटाता है।',
      },
      {
        q: 'अगर PDF में कोई फ़ॉर्म फ़ील्ड ही न हो तो क्या होता है?',
        a: 'टूल आपको चेताता है: कोई फ़ील्ड या टिप्पणी न हो तो पृष्ठ में मिलाने को कुछ नहीं और दस्तावेज़ लगभग अपरिवर्तित निकलता है। फ़्लैटन करना सिर्फ़ भरे हुए फ़ॉर्म या टिप्पणी वाले दस्तावेज़ पर काम का है।',
      },
    ],
    ar: [
      {
        q: 'ماذا يفعل تسطيح ملف PDF يحتوي على حقول نموذج؟',
        a: 'يدمج الحقول المعبّأة والتعليقات مع محتوى الصفحة، لينتج مستندًا مثبّتًا لا يمكن فيه تعديل أي شيء أو إلغاء تحديده أو نقله عن طريق الخطأ — وهو مفيد قبل أرشفة نموذج مكتمل.',
      },
      {
        q: 'هل التسطيح قابل للتراجع؟',
        a: 'لا، فبمجرد دمج الحقول والتعليقات في المحتوى، لا يمكن تحريرها ولا إعادة تفعيلها كحقول تفاعلية. فاحتفظ بالأصل إذا كنت تتوقع أنك ستحتاج إلى تعديل النموذج.',
      },
      {
        q: 'هل ترسل هذه الأداة المستند إلى خادم؟',
        a: 'لا، تجري العملية بالكامل داخل متصفحك والأداة مجانية. ويجب أولًا إزالة الحماية عن ملف PDF المحمي بكلمة مرور ليمكن تسطيحه.',
      },
      {
        q: 'هل تسطيح ملف PDF هو نفسه حمايته؟',
        a: 'لا. يثبّت التسطيح المظهر: فلا تعود الحقول قابلة للتعبئة ولا تُنقل التعليقات. لكنه لا يمنع نسخ النص ولا الطباعة ولا تعديلًا لاحقًا ببرنامج تحرير. ولتقييد استخدام الملف، يجب حمايته؛ ولإزالة معلومة فعلًا، يجب تسويدها.',
      },
      {
        q: 'هل يحذف التسطيح النص المخفي تحت تعليق؟',
        a: 'لا، وهذا سوء الفهم الأكثر كلفة. فالمستطيل الأسود الموضوع فوق مقطع يبقى رسمًا: وبعد التسطيح يصبح جزءًا من محتوى الصفحة، لكن النص تحته ما زال في الملف ويمكن نسخه. ولإخفاء معلومة، استخدم أداة التسويد، التي تزيل النص من الملف الناتج.',
      },
      {
        q: 'ماذا يحدث إذا لم يحتوِ ملف PDF على أي حقل نموذج؟',
        a: 'تنبّهك الأداة: فمن دون حقل ولا تعليق، لا شيء يُدمج في الصفحة ويخرج المستند دون تغيير تقريبًا. ولا فائدة من التسطيح إلا في نموذج معبّأ أو مستند معلَّق عليه.',
      },
    ],
    th: [
      {
        q: 'การแฟลตเทน PDF ที่มีช่องแบบฟอร์มทำอะไร',
        a: 'รวมช่องที่กรอกแล้วและคำอธิบายประกอบเข้ากับเนื้อหาของหน้า เพื่อสร้างเอกสารที่ตรึงไว้ ไม่มีสิ่งใดถูกแก้ไข ยกเลิกการติ๊ก หรือเลื่อนผิดที่ได้อีก มีประโยชน์ก่อนเก็บถาวรแบบฟอร์มที่กรอกแล้ว',
      },
      {
        q: 'การแฟลตเทนย้อนกลับได้หรือไม่',
        a: 'ไม่ เมื่อช่องและคำอธิบายประกอบถูกรวมเข้ากับเนื้อหาแล้ว จะแก้ไขหรือเปิดใช้เป็นช่องโต้ตอบอีกไม่ได้ โปรดเก็บต้นฉบับไว้หากคิดว่าต้องแก้ไขแบบฟอร์มอีก',
      },
      {
        q: 'เครื่องมือนี้ส่งเอกสารไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ การดำเนินการเกิดขึ้นทั้งหมดในเบราว์เซอร์ของคุณ และเครื่องมือฟรี PDF ที่ป้องกันด้วยรหัสผ่านต้องปลดล็อกก่อนจึงจะแฟลตเทนได้',
      },
      {
        q: 'การแฟลตเทน PDF เหมือนกับการป้องกันหรือไม่',
        a: 'ไม่ การแฟลตเทนตรึงรูปลักษณ์ ช่องกรอกไม่ได้อีก และคำอธิบายประกอบไม่เลื่อนอีก แต่ไม่ได้ป้องกันการคัดลอกข้อความ การพิมพ์ หรือการแก้ไขภายหลังด้วยซอฟต์แวร์แก้ไข หากต้องการจำกัดการใช้งานไฟล์ ต้องป้องกัน หากต้องการนำข้อมูลออกจริง ต้องปกปิดข้อมูล',
      },
      {
        q: 'การแฟลตเทนลบข้อความที่ซ่อนใต้คำอธิบายประกอบหรือไม่',
        a: 'ไม่ และเป็นความเข้าใจผิดที่เสียหายที่สุด สี่เหลี่ยมสีดำที่วางทับข้อความยังเป็นภาพวาด หลังแฟลตเทน มันกลายเป็นส่วนหนึ่งของเนื้อหาหน้า แต่ข้อความข้างใต้ยังอยู่ในไฟล์และคัดลอกได้ หากต้องการให้ข้อมูลหายไป ให้ใช้เครื่องมือปกปิดข้อมูล ซึ่งลบข้อความออกจากไฟล์ที่สร้าง',
      },
      {
        q: 'จะเกิดอะไรขึ้นหาก PDF ไม่มีช่องแบบฟอร์มเลย',
        a: 'เครื่องมือแจ้งให้ทราบ หากไม่มีช่องหรือคำอธิบายประกอบ ก็ไม่มีสิ่งใดให้รวมเข้ากับหน้า และเอกสารออกมาแทบไม่เปลี่ยนแปลง การแฟลตเทนมีประโยชน์เฉพาะกับแบบฟอร์มที่กรอกแล้วหรือเอกสารที่มีคำอธิบายประกอบ',
      },
    ],
    ja: [
      {
        q: 'フォーム項目のあるPDFをフラット化すると、どうなりますか？',
        a: '入力済みの項目と注釈が、ページの内容に統合され、何も、誤って変更されたり、チェックを外されたり、動かされたりしない、固定されたドキュメントになります。入力済みのフォームを保管する前に便利です。',
      },
      {
        q: 'フラット化は、元に戻せますか？',
        a: 'いいえ。項目と注釈が内容に統合されると、もう編集することも、インタラクティブな項目として再び有効にすることもできません。フォームを、あとで変更する必要があると思うなら、元のファイルを保管してください。',
      },
      {
        q: 'このツールは、ドキュメントをサーバーに送りますか？',
        a: 'いいえ。操作は、すべてお使いのブラウザー内で行われ、ツールは無料です。パスワードで保護されたPDFは、フラット化する前に、先にロックを解除する必要があります。',
      },
      {
        q: 'PDFをフラット化することは、保護することと同じですか？',
        a: 'いいえ。フラット化は、見た目を固定します。項目はもう入力できず、注釈ももう動きません。テキストのコピーも、印刷も、編集ソフトであとから変更することも、防ぎません。ファイルの使い方を制限するには、保護が必要です。情報を本当に消すには、墨消しが必要です。',
      },
      {
        q: 'フラット化は、注釈の下に隠れたテキストを取り除きますか？',
        a: 'いいえ。これが、最も高くつく誤解です。箇所の上に置かれた黒い四角形は、描かれた図形のままです。フラット化のあと、それはページの内容の一部になりますが、下のテキストは、ファイルの中に残り、コピーできます。情報を消すには、墨消しのツールを使ってください。作成されたファイルから、テキストを取り除きます。',
      },
      {
        q: 'PDFに、フォーム項目がまったくない場合は、どうなりますか？',
        a: 'ツールが警告します。項目も注釈もなければ、ページに統合するものがなく、ドキュメントは、ほとんど変わらずに出てきます。フラット化が意味を持つのは、入力済みのフォームや、注釈付きのドキュメントだけです。',
      },
    ],
    uk: [
      {
        q: 'Що робить зведення шарів PDF із полями форм?',
        a: 'Воно зливає заповнені поля й анотації з вмістом сторінки, щоб створити фіксований документ, у якому нічого вже не можна змінити, зняти чи пересунути помилково: корисно перед архівуванням заповненої форми.',
      },
      {
        q: 'Чи зведення шарів оборотне?',
        a: 'Ні, щойно поля й анотації злито з вмістом, їх уже не можна редагувати чи знову активувати як інтерактивні поля. Збережіть оригінал, якщо вважаєте, що форму ще доведеться змінювати.',
      },
      {
        q: 'Чи цей інструмент надсилає документ на сервер?',
        a: 'Ні, операція відбувається цілком у Вашому браузері, а інструмент безкоштовний. PDF, захищений паролем, треба спершу розблокувати, щоб у ньому можна було звести шари.',
      },
      {
        q: 'Чи зведення шарів PDF — це те саме, що захистити його?',
        a: 'Ні. Зведення шарів фіксує вигляд: поля більше не заповнюються, а анотації більше не переміщуються. Воно не перешкоджає ні копіюванню тексту, ні друку, ні подальшій зміні в редакторі. Щоб обмежити використання файлу, його треба захистити; щоб справді прибрати відомість, її треба приховати.',
      },
      {
        q: 'Чи зведення шарів видаляє текст, схований під анотацією?',
        a: 'Ні, і це найдорожче непорозуміння. Чорний прямокутник, накладений на фрагмент, залишається малюнком: після зведення шарів він стає частиною вмісту сторінки, але текст під ним усе ще у файлі й копіюється. Щоб прибрати інформацію, скористайтеся інструментом приховування даних, який видаляє текст зі створеного файлу.',
      },
      {
        q: 'Що буде, якщо PDF не містить жодного поля форми?',
        a: 'Інструмент попереджає: без поля чи анотації немає чого зливати зі сторінкою, і документ виходить практично без змін. Зведення шарів має сенс лише для заповненої форми чи документа з примітками.',
      },
    ],
    ko: [
      {
        q: '양식 필드가 있는 PDF를 평면화하면 어떻게 되나요?',
        a: '작성된 필드와 주석을 페이지 내용에 합쳐, 실수로 아무것도 수정하거나, 선택을 해제하거나, 옮길 수 없는 고정된 문서를 만듭니다. 작성을 마친 양식을 보관하기 전에 유용합니다.',
      },
      {
        q: '평면화는 되돌릴 수 있나요?',
        a: '아니요, 필드와 주석이 내용에 합쳐지면 더 이상 편집하거나 대화형 필드로 다시 활성화할 수 없습니다. 양식을 나중에 다시 수정해야 할 것 같다면 원본을 보관하세요.',
      },
      {
        q: '이 도구는 문서를 서버로 보내나요?',
        a: '아니요, 작업은 전적으로 브라우저에서 이루어지며 도구는 무료입니다. 비밀번호로 보호된 PDF는 평면화하기 전에 먼저 잠금을 해제해야 합니다.',
      },
      {
        q: 'PDF를 평면화하는 것은 보호하는 것과 같은가요?',
        a: '아니요. 평면화는 겉모습을 고정합니다. 필드는 더 이상 작성할 수 없고 주석은 더 이상 움직이지 않습니다. 그러나 텍스트 복사, 인쇄, 편집 프로그램으로 이후에 하는 수정은 막지 않습니다. 파일의 사용을 제한하려면 보호해야 하고, 정보를 실제로 없애려면 가려야 합니다.',
      },
      {
        q: '평면화하면 주석 아래에 숨은 텍스트가 제거되나요?',
        a: '아니요, 이것이 가장 비싼 오해입니다. 문구 위에 올려 놓은 검은 사각형은 여전히 그림입니다. 평면화하면 페이지 내용의 일부가 되지만, 그 아래의 텍스트는 파일에 남아 있어 복사할 수 있습니다. 정보를 없애려면 만들어진 파일에서 텍스트를 제거하는 가리기 도구를 사용하세요.',
      },
      {
        q: 'PDF에 양식 필드가 하나도 없으면 어떻게 되나요?',
        a: '도구가 알려 줍니다. 필드도 주석도 없으면 페이지에 합칠 것이 없고 문서는 거의 변화 없이 나옵니다. 평면화는 작성된 양식이나 주석이 달린 문서에서만 의미가 있습니다.',
      },
    ],
    ru: [
      {
        q: 'Что делает сведение слоёв PDF с полями формы?',
        a: 'Оно объединяет заполненные поля и аннотации с содержимым страницы, создавая зафиксированный документ, в котором ничего нельзя изменить, снять с отметки или сдвинуть по ошибке, — полезно перед архивированием заполненной формы.',
      },
      {
        q: 'Обратимо ли сведение слоёв?',
        a: 'Нет, после объединения полей и аннотаций с содержимым их больше нельзя ни редактировать, ни снова сделать интерактивными полями. Сохраните оригинал, если вам ещё может понадобиться изменить форму.',
      },
      {
        q: 'Отправляет ли этот инструмент документ на сервер?',
        a: 'Нет, операция выполняется целиком в вашем браузере, а инструмент бесплатный. PDF, защищённый паролем, сначала нужно разблокировать, чтобы можно было свести слои.',
      },
      {
        q: 'Сведение слоёв PDF — это то же самое, что его защита?',
        a: 'Нет. Сведение слоёв фиксирует внешний вид: поля больше нельзя заполнять, а аннотации больше не перемещаются. Оно не мешает ни копированию текста, ни печати, ни последующему изменению в программе для редактирования. Чтобы ограничить использование файла, его нужно защитить; чтобы действительно убрать сведения, их нужно скрыть.',
      },
      {
        q: 'Удаляет ли сведение слоёв текст, спрятанный под аннотацией?',
        a: 'Нет, и это самое дорогостоящее недоразумение. Чёрный прямоугольник, положенный поверх фрагмента, остаётся рисунком: после сведения слоёв он становится частью содержимого страницы, но текст под ним по-прежнему находится в файле и копируется. Чтобы сведения исчезли, используйте инструмент скрытия данных, который удаляет текст из созданного файла.',
      },
      {
        q: 'Что будет, если в PDF нет ни одного поля формы?',
        a: 'Инструмент предупреждает: без полей и аннотаций нечего объединять со страницей, и документ выходит практически без изменений. Сведение слоёв имеет смысл только на заполненной форме или аннотированном документе.',
      },
    ],
    zh: [
      {
        q: '拼合带有表单字段的 PDF，会发生什么？',
        a: '它会把已填写的字段和批注，与页面内容合并，生成一个定稿的文档，其中的内容不会再被误改、取消勾选或移动——在归档已填写的表单之前，这很有用。',
      },
      {
        q: '拼合是可逆的吗？',
        a: '不是，字段和批注一旦与内容合并，就不能再被编辑，也不能再作为交互式字段被重新激活。如果您认为还需要修改表单，请保留原件。',
      },
      {
        q: '这个工具会把文档发送到服务器吗？',
        a: '不会，这项操作完全在您的浏览器中进行，而且这个工具免费。受密码保护的 PDF，必须先解除密码，才能被拼合。',
      },
      {
        q: '拼合 PDF，和保护它是一回事吗？',
        a: '不是。拼合固定的是外观：字段不能再填写，批注也不能再移动。它既不会阻止复制文字，也不会阻止打印，更不会阻止事后用编辑软件进行修改。要限制文件的使用，必须对它进行保护；要真正去除某项信息，必须将其涂黑。',
      },
      {
        q: '拼合会删除藏在批注下面的文字吗？',
        a: '不会，而且这是代价最高的误解。盖在一段内容上的黑色矩形，仍然只是一幅图：拼合之后，它成了页面内容的一部分，但下面的文字依然在文件中，可以复制。若要让某项信息消失，请使用涂黑工具，它会把文字从生成的文件中去除。',
      },
      {
        q: '如果 PDF 不含任何表单字段，会怎样？',
        a: '工具会提醒您：没有字段，也没有批注，就没有什么可以融入页面，文档输出时几乎没有变化。拼合只对已填写的表单，或带有批注的文档才有意义。',
      },
    ],
    pl: [
      {
        q: 'Co robi spłaszczenie pliku PDF z polami formularza?',
        a: 'Łączy wypełnione pola i adnotacje z treścią strony, tworząc trwały dokument, w którym nic nie da się już przypadkowo zmienić, odznaczyć ani przesunąć — przydatne przed zarchiwizowaniem wypełnionego formularza.',
      },
      {
        q: 'Czy spłaszczenie jest odwracalne?',
        a: 'Nie, po połączeniu pól i adnotacji z treścią nie można ich już edytować ani ponownie aktywować jako pól interaktywnych. Zachowaj oryginał, jeśli sądzisz, że będziesz jeszcze musiał zmienić formularz.',
      },
      {
        q: 'Czy to narzędzie wysyła dokument na serwer?',
        a: 'Nie, operacja odbywa się w całości w Twojej przeglądarce, a narzędzie jest darmowe. Plik PDF zabezpieczony hasłem trzeba najpierw odblokować, aby móc go spłaszczyć.',
      },
      {
        q: 'Czy spłaszczenie pliku PDF to to samo co jego zabezpieczenie?',
        a: 'Nie. Spłaszczenie utrwala wygląd: pól nie można już wypełniać, a adnotacje się nie przesuwają. Nie uniemożliwia ani kopiowania tekstu, ani drukowania, ani późniejszej zmiany programem do edycji. Aby ograniczyć użytkowanie pliku, trzeba go zabezpieczyć; aby naprawdę usunąć informację, trzeba ją zaczernić.',
      },
      {
        q: 'Czy spłaszczenie usuwa tekst ukryty pod adnotacją?',
        a: 'Nie, i to najkosztowniejsze nieporozumienie. Czarny prostokąt umieszczony na fragmencie pozostaje rysunkiem: po spłaszczeniu staje się częścią treści strony, ale tekst pod spodem nadal jest w pliku i można go skopiować. Aby usunąć informację, użyj narzędzia zaczerniania, które usuwa tekst z utworzonego pliku.',
      },
      {
        q: 'Co się dzieje, jeśli plik PDF nie ma żadnego pola formularza?',
        a: 'Narzędzie ostrzega: bez pól i adnotacji nie ma nic do połączenia na stronie, a dokument wychodzi praktycznie bez zmian. Spłaszczenie ma sens tylko w przypadku wypełnionego formularza albo dokumentu z adnotacjami.',
      },
    ],
    tr: [
      {
        q: 'Form alanları içeren bir PDF’in düzleştirilmesi ne yapar?',
        a: 'Doldurulan alanları ve açıklamaları sayfa içeriğiyle birleştirir, yanlışlıkla artık hiçbir şeyin değiştirilemeyeceği, işareti kaldırılamayacağı veya taşınamayacağı sabit bir belge üretmek için — tamamlanmış bir formu arşivlemeden önce kullanışlı.',
      },
      {
        q: 'Düzleştirme geri alınabilir mi?',
        a: 'Hayır, alanlar ve açıklamalar içerikle birleştirildikten sonra, artık düzenlenemez veya etkileşimli alanlar olarak yeniden etkinleştirilemez. Formu daha sonra değiştirmeniz gerekeceğini düşünüyorsanız orijinalini saklayın.',
      },
      {
        q: 'Bu araç belgeyi bir sunucuya mı gönderiyor?',
        a: 'Hayır, işlem tamamen tarayıcınızda gerçekleşir ve araç ücretsizdir. Parola korumalı bir PDF, düzleştirilmeden önce önce kilidinin açılması gerekir.',
      },
      {
        q: 'Bir PDF’i düzleştirmek onu korumakla aynı şey mi?',
        a: 'Hayır. Düzleştirme görünümü sabitler: alanlar artık doldurulamaz ve açıklamalar artık taşınmaz. Ne metnin kopyalanmasını, ne yazdırmayı, ne de bir düzenleme programıyla sonraki bir değişikliği engeller. Dosyanın kullanımını kısıtlamak için korumak gerekir; bir bilgiyi gerçekten kaldırmak için karartmak gerekir.',
      },
      {
        q: 'Düzleştirme bir açıklamanın altındaki gizli metni kaldırıyor mu?',
        a: 'Hayır, ve bu en pahalı yanlış anlamadır. Bir bölümün üzerine yerleştirilen siyah bir dikdörtgen bir çizim olarak kalır: düzleştirmeden sonra sayfa içeriğinin bir parçası haline gelir, ama altındaki metin dosyada kalır ve kopyalanabilir. Bir bilgiyi kaybettirmek için, üretilen dosyadan metni kaldıran karartma aracını kullanın.',
      },
      {
        q: 'PDF’in hiçbir form alanı yoksa ne olur?',
        a: 'Araç uyarır: alan veya açıklama olmadan sayfada birleştirilecek hiçbir şey yoktur ve belge neredeyse değişmeden çıkar. Düzleştirme yalnızca doldurulmuş bir formda veya notlandırılmış bir belgede anlamlıdır.',
      },
    ],
    id: [
      {
        q: 'Apa yang dilakukan perataan PDF dengan kolom formulir?',
        a: 'Alat ini menggabungkan kolom yang telah diisi dan anotasi dengan isi halaman, untuk menghasilkan dokumen tetap yang tidak dapat lagi diubah, dibatalkan centangnya, atau dipindahkan secara tidak sengaja — berguna sebelum mengarsipkan formulir yang telah diisi.',
      },
      {
        q: 'Apakah perataan dapat dibatalkan?',
        a: 'Tidak, setelah kolom dan anotasi digabungkan dengan isi, mereka tidak dapat lagi diedit atau diaktifkan kembali sebagai kolom interaktif. Simpan berkas aslinya jika Anda merasa masih perlu mengubah formulir nanti.',
      },
      {
        q: 'Apakah alat ini mengirim dokumen ke server?',
        a: 'Tidak, operasi berlangsung sepenuhnya di peramban Anda dan alat ini gratis. PDF yang dilindungi kata sandi harus dibuka kuncinya terlebih dahulu sebelum dapat diratakan.',
      },
      {
        q: 'Apakah meratakan PDF sama dengan melindunginya?',
        a: 'Tidak. Perataan membekukan tampilan: kolom tidak lagi dapat diisi dan anotasi tidak lagi dapat dipindahkan. Ini tidak mencegah penyalinan teks, pencetakan, maupun pengeditan lebih lanjut dengan perangkat lunak penyunting. Untuk membatasi penggunaan berkas, perlu melindunginya; untuk benar-benar menghapus informasi, perlu menyensornya.',
      },
      {
        q: 'Apakah perataan menghapus teks yang tersembunyi di bawah anotasi?',
        a: 'Tidak, dan ini kesalahpahaman yang paling merugikan. Persegi hitam yang ditempatkan di atas suatu bagian tetap berupa gambar: setelah perataan, ia menjadi bagian dari isi halaman, tetapi teks di bawahnya tetap ada dalam berkas dan dapat disalin. Untuk menghilangkan informasi, gunakan alat penyensoran, yang menghapus teks dari berkas yang dihasilkan.',
      },
      {
        q: 'Apa yang terjadi jika PDF tidak mengandung kolom formulir sama sekali?',
        a: 'Alat ini memberi tahu Anda: tanpa kolom maupun anotasi, tidak ada yang perlu digabungkan ke dalam halaman dan dokumen keluar hampir tidak berubah. Perataan hanya berguna pada formulir yang telah diisi atau dokumen yang telah diberi anotasi.',
      },
    ],
    nl: [
      {
        q: 'Wat doet het afvlakken van een pdf met formuliervelden?',
        a: 'Het voegt de ingevulde velden en de annotaties samen met de pagina-inhoud, om een vast document te produceren waarin niets meer per ongeluk kan worden gewijzigd, uitgevinkt of verplaatst — handig voordat u een ingevuld formulier archiveert.',
      },
      {
        q: 'Is het afvlakken omkeerbaar?',
        a: 'Nee, zodra de velden en de annotaties zijn samengevoegd met de inhoud, kunnen ze niet meer worden bewerkt of opnieuw geactiveerd als interactieve velden. Bewaar het origineel als u denkt dat u het formulier later nog moet wijzigen.',
      },
      {
        q: 'Verstuurt deze tool het document naar een server?',
        a: 'Nee, de bewerking vindt volledig plaats in uw browser en de tool is gratis. Een met een wachtwoord beveiligde pdf moet eerst worden ontgrendeld voordat hij kan worden afgevlakt.',
      },
      {
        q: 'Is een pdf afvlakken hetzelfde als hem beveiligen?',
        a: 'Nee. Afvlakken legt het uiterlijk vast: de velden kunnen niet meer worden ingevuld en de annotaties bewegen niet meer. Het voorkomt noch het kopiëren van de tekst, noch het afdrukken, noch een latere wijziging met een bewerkingsprogramma. Om het gebruik van het bestand te beperken, moet u het beveiligen; om informatie echt te verwijderen, moet u deze zwartlakken.',
      },
      {
        q: 'Verwijdert het afvlakken tekst die onder een annotatie verborgen is?',
        a: 'Nee, en dat is het duurste misverstand. Een zwart rechthoekje dat over een tekstgedeelte is geplaatst, blijft een tekening: na het afvlakken maakt het deel uit van de pagina-inhoud, maar de tekst eronder blijft in het bestand staan en kan worden gekopieerd. Gebruik om informatie echt te laten verdwijnen de zwartlaaktool, die de tekst uit het geproduceerde bestand verwijdert.',
      },
      {
        q: 'Wat gebeurt er als de pdf geen enkel formulierveld heeft?',
        a: 'De tool waarschuwt u: zonder velden of annotaties is er niets om met de pagina samen te voegen, en het document komt er vrijwel ongewijzigd uit. Afvlakken heeft alleen zin bij een ingevuld formulier of een geannoteerd document.',
      },
    ],
    vi: [
      {
        q: 'Việc làm phẳng một PDF có các trường biểu mẫu sẽ làm gì?',
        a: 'Nó gộp các trường đã điền và các chú thích vào nội dung của trang, tạo ra một tài liệu cố định mà không còn gì có thể bị chỉnh sửa, bỏ chọn hay di chuyển do nhầm lẫn nữa — hữu ích trước khi lưu trữ một biểu mẫu đã hoàn thành.',
      },
      {
        q: 'Việc làm phẳng có thể hoàn tác được không?',
        a: 'Không, một khi các trường và chú thích đã được gộp vào nội dung, chúng không thể chỉnh sửa hay kích hoạt lại thành các trường tương tác được nữa. Hãy giữ lại bản gốc nếu bạn nghĩ rằng vẫn cần chỉnh sửa biểu mẫu sau này.',
      },
      {
        q: 'Công cụ này có gửi tài liệu lên máy chủ không?',
        a: 'Không, thao tác diễn ra hoàn toàn trong trình duyệt của bạn và công cụ này miễn phí. Một PDF được bảo vệ bằng mật khẩu cần được mở khóa trước khi có thể làm phẳng.',
      },
      {
        q: 'Làm phẳng một PDF có giống với bảo vệ nó không?',
        a: 'Không. Việc làm phẳng chỉ cố định vẻ ngoài: các trường không còn điền được nữa và các chú thích không còn di chuyển được nữa. Nó không ngăn được việc sao chép văn bản, in ấn, hay chỉnh sửa sau này bằng một phần mềm chỉnh sửa. Để hạn chế việc sử dụng tệp, cần phải bảo vệ nó bằng mật khẩu; để thực sự loại bỏ một thông tin, cần phải bôi đen nó.',
      },
      {
        q: 'Việc làm phẳng có xóa văn bản bị ẩn dưới một chú thích không?',
        a: 'Không, và đây là sự hiểu lầm gây tốn kém nhất. Một hình chữ nhật đen đặt đè lên một đoạn văn bản vẫn chỉ là một hình vẽ: sau khi làm phẳng, nó trở thành một phần của nội dung trang, nhưng văn bản bên dưới vẫn còn trong tệp và có thể sao chép được. Để loại bỏ hẳn một thông tin, hãy dùng công cụ bôi đen, vốn xóa văn bản khỏi tệp được tạo ra.',
      },
      {
        q: 'Điều gì xảy ra nếu PDF không có bất kỳ trường biểu mẫu nào?',
        a: 'Công cụ sẽ báo cho bạn biết: nếu không có trường hay chú thích nào, sẽ không có gì để gộp vào trang, và tài liệu xuất ra gần như không thay đổi. Việc làm phẳng chỉ thực sự có ý nghĩa với một biểu mẫu đã điền hoặc một tài liệu đã chú thích.',
      },
    ],
  },

  reparer: {
    fr: [
      {
        q: 'Comment VellumPDF répare-t-il un PDF corrompu qui ne s’ouvre plus ?',
        a: 'Il analyse le fichier et reconstruit sa table de références internes, la structure qui permet à un lecteur PDF de localiser pages et objets, pour produire un fichier à nouveau valide. Le contenu récupérable, texte et images, est préservé autant que possible.',
      },
      {
        q: 'La réparation peut-elle récupérer des données réellement perdues ?',
        a: 'Non. Certains PDF sont endommagés au-delà de toute réparation automatique : si les données manquantes sont vraiment détruites, aucun outil, y compris VellumPDF, ne peut les reconstituer à partir de rien.',
      },
      {
        q: 'Le fichier endommagé est-il envoyé à un serveur pour être réparé ?',
        a: 'Non, la réparation s’effectue entièrement dans votre navigateur, sans envoi du document à un serveur, et le service est gratuit.',
      },
          {
        q: 'Existe-t-il un deuxième moteur de réparation si qpdf échoue ?',
        a: 'Oui. Si qpdf renonce — la table des références croisées est totalement absente, par exemple — VellumPDF retente avec le moteur de pdf-lib, capable de reconstruire un document à partir des objets encore lisibles même sans cette table. Les deux moteurs échouent sur des défaillances différentes ; les enchaîner récupère des fichiers qu’aucun des deux ne sauverait seul. Le résultat obtenu par ce deuxième moteur est signalé, pour que vous le vérifiiez avant de le diffuser.',
      },
      {
        q: 'Que signifie l’avertissement affiché après une réparation « avec anomalies mineures » ?',
        a: 'Il correspond au code de sortie 3 de qpdf, qui indique une réussite accompagnée de quelques avertissements — des incohérences mineures corrigées automatiquement au passage, sans que la réparation ait échoué. Le fichier téléchargé est complet ; l’avertissement est informatif, pas un signe d’échec partiel.',
      },
      {
        q: 'La réparation retire-t-elle aussi les restrictions d’impression ou de copie du PDF ?',
        a: 'Oui, en effet de bord. qpdf a besoin de réécrire entièrement le fichier pour le réparer, ce qu’un document simplement restreint refuserait sinon ; VellumPDF ajoute donc systématiquement le retrait des restrictions à l’opération. Il ne retire en revanche aucun mot de passe d’ouverture : un PDF qui en exige un le redemande toujours après réparation.',
      },
    ],
    de: [
      {
        q: 'Wie repariert VellumPDF ein beschädigtes PDF, das sich nicht mehr öffnen lässt?',
        a: 'Es untersucht die Datei und baut ihre interne Querverweistabelle neu auf — die Struktur, mit der ein PDF-Leser Seiten und Objekte findet —, um eine wieder gültige Datei zu erzeugen. Wiederherstellbarer Inhalt, Text und Bilder, bleibt dabei soweit möglich erhalten.',
      },
      {
        q: 'Kann die Reparatur wirklich verlorene Daten zurückholen?',
        a: 'Nein. Manche PDF sind über jede automatische Reparatur hinaus beschädigt: Sind die fehlenden Daten tatsächlich zerstört, kann kein Werkzeug, auch VellumPDF nicht, sie aus dem Nichts wiederherstellen.',
      },
      {
        q: 'Wird die beschädigte Datei zur Reparatur an einen Server gesendet?',
        a: 'Nein, die Reparatur erfolgt vollständig in Ihrem Browser, ohne das Dokument an einen Server zu senden, und der Dienst ist kostenlos.',
      },
          {
        q: 'Gibt es eine zweite Reparatur-Engine, falls qpdf versagt?',
        a: 'Ja. Gibt qpdf auf — etwa weil die Querverweistabelle vollständig fehlt —, versucht VellumPDF es erneut mit der Engine von pdf-lib, die ein Dokument auch ohne diese Tabelle aus den noch lesbaren Objekten wiederaufbauen kann. Beide Engines scheitern an unterschiedlichen Schäden; ihre Verkettung rettet Dateien, die keine der beiden allein retten würde. Das Ergebnis dieser zweiten Engine wird gekennzeichnet, damit Sie es vor der Weitergabe prüfen.',
      },
      {
        q: 'Was bedeutet der Hinweis auf «kleinere Unstimmigkeiten» nach einer Reparatur?',
        a: 'Er entspricht dem Rückgabecode 3 von qpdf, der einen Erfolg mit einigen Warnungen anzeigt — kleinere Unstimmigkeiten, die dabei automatisch korrigiert wurden, ohne dass die Reparatur fehlgeschlagen wäre. Die heruntergeladene Datei ist vollständig; der Hinweis ist informativ, kein Zeichen eines Teilfehlers.',
      },
      {
        q: 'Entfernt die Reparatur auch Druck- oder Kopiereinschränkungen des PDF?',
        a: 'Ja, als Nebeneffekt. qpdf muss die Datei zur Reparatur vollständig neu schreiben, was ein lediglich eingeschränktes Dokument sonst verweigern würde; VellumPDF entfernt deshalb bei jeder Reparatur automatisch solche Einschränkungen. Ein Öffnungspasswort entfernt es dabei jedoch nicht: Ein PDF, das eines verlangt, fordert es nach der Reparatur weiterhin ein.',
      },
    ],
    it: [
      {
        q: 'Come ripara VellumPDF un PDF danneggiato che non si apre più?',
        a: 'Analizza il file e ricostruisce la sua tabella dei riferimenti interni — la struttura che permette a un lettore PDF di trovare pagine e oggetti — per produrre un file di nuovo valido. Il contenuto recuperabile, testo e immagini, viene preservato per quanto possibile.',
      },
      {
        q: 'La riparazione può recuperare dati realmente perduti?',
        a: 'No. Alcuni PDF sono danneggiati oltre ogni riparazione automatica: se i dati mancanti sono davvero distrutti, nessuno strumento, nemmeno VellumPDF, può ricrearli dal nulla.',
      },
      {
        q: 'Il file danneggiato viene inviato a un server per la riparazione?',
        a: 'No, la riparazione avviene interamente nel Suo browser, senza inviare il documento a un server, ed è un servizio gratuito.',
      },
          {
        q: 'Esiste un secondo motore di riparazione se qpdf fallisce?',
        a: 'Sì. Se qpdf rinuncia — ad esempio perché la tabella dei riferimenti incrociati manca del tutto —, VellumPDF riprova con il motore di pdf-lib, capace di ricostruire un documento anche senza quella tabella, partendo dagli oggetti ancora leggibili. I due motori falliscono su danni diversi; concatenarli recupera file che nessuno dei due salverebbe da solo. Il risultato ottenuto da questo secondo motore viene segnalato, perché Lei lo verifichi prima di diffonderlo.',
      },
      {
        q: 'Cosa significa l’avviso di «alcune anomalie minori» dopo una riparazione?',
        a: 'Corrisponde al codice di uscita 3 di qpdf, che indica un successo accompagnato da alcuni avvisi — incongruenze minori corrette automaticamente lungo il percorso, senza che la riparazione sia fallita. Il file scaricato è completo; l’avviso è informativo, non un segno di fallimento parziale.',
      },
      {
        q: 'La riparazione rimuove anche le restrizioni di stampa o copia del PDF?',
        a: 'Sì, come effetto collaterale. qpdf deve riscrivere interamente il file per ripararlo, cosa che un documento semplicemente ristretto rifiuterebbe altrimenti; VellumPDF aggiunge quindi sistematicamente la rimozione delle restrizioni all’operazione. Non rimuove invece alcuna password di apertura: un PDF che la richiede continuerà a richiederla dopo la riparazione.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF repair a corrupted PDF that no longer opens?',
        a: 'It analyzes the file and rebuilds its internal cross-reference table — the structure a PDF reader uses to locate pages and objects — to produce a valid file again. Recoverable content, text and images, is preserved as far as possible.',
      },
      {
        q: 'Can the repair recover data that is genuinely lost?',
        a: 'No. Some PDFs are damaged beyond any automatic repair: if the missing data is truly destroyed, no tool, including VellumPDF, can invent it from nothing.',
      },
      {
        q: 'Is the damaged file sent to a server to be repaired?',
        a: 'No, the repair happens entirely in your browser, without sending the document to a server, and the service is free.',
      },
          {
        q: 'Is there a second repair engine if qpdf fails?',
        a: 'Yes. If qpdf gives up — for instance because the cross-reference table is entirely missing — VellumPDF retries with the pdf-lib engine, which can rebuild a document from the objects that are still readable even without that table. The two engines fail on different kinds of damage; chaining them recovers files that neither would save alone. The result from this second engine is flagged, so you can check it before sharing it.',
      },
      {
        q: 'What does the “minor issues” warning after a repair mean?',
        a: 'It corresponds to qpdf’s exit code 3, which signals success along with a few warnings — minor inconsistencies corrected automatically along the way, without the repair having failed. The downloaded file is complete; the warning is informational, not a sign of partial failure.',
      },
      {
        q: 'Does the repair also remove printing or copying restrictions from the PDF?',
        a: 'Yes, as a side effect. qpdf needs to rewrite the file completely to repair it, which a merely restricted document would otherwise refuse; VellumPDF therefore always strips such restrictions as part of the operation. It does not, however, remove an opening password: a PDF that requires one still asks for it after repair.',
      },
    ],
    es: [
      {
        q: '¿Cómo repara VellumPDF un PDF dañado que ya no se abre?',
        a: 'Analiza el archivo y reconstruye su tabla de referencias internas, la estructura que permite a un lector de PDF localizar páginas y objetos, para producir un archivo válido de nuevo. El contenido recuperable, texto e imágenes, se conserva en la medida de lo posible.',
      },
      {
        q: '¿Puede la reparación recuperar datos realmente perdidos?',
        a: 'No. Algunos PDF están dañados más allá de cualquier reparación automática: si los datos faltantes están realmente destruidos, ninguna herramienta, incluida VellumPDF, puede reconstruirlos de la nada.',
      },
      {
        q: '¿Se envía el archivo dañado a un servidor para repararlo?',
        a: 'No, la reparación se realiza enteramente en su navegador, sin enviar el documento a un servidor, y el servicio es gratuito.',
      },
      {
        q: '¿Existe un segundo motor de reparación si qpdf falla?',
        a: 'Sí. Si qpdf se rinde — por ejemplo, porque la tabla de referencias cruzadas falta por completo —, VellumPDF lo vuelve a intentar con el motor de pdf-lib, capaz de reconstruir un documento a partir de los objetos que aún son legibles incluso sin esa tabla. Los dos motores fallan ante daños diferentes; encadenarlos permite recuperar archivos que ninguno de los dos salvaría por sí solo. El resultado obtenido por este segundo motor se señala, para que usted lo verifique antes de difundirlo.',
      },
      {
        q: '¿Qué significa la advertencia mostrada tras una reparación «con anomalías menores»?',
        a: 'Corresponde al código de salida 3 de qpdf, que indica un éxito acompañado de algunas advertencias — incoherencias menores corregidas automáticamente en el proceso, sin que la reparación haya fallado. El archivo descargado está completo; la advertencia es informativa, no una señal de fallo parcial.',
      },
      {
        q: '¿La reparación también retira las restricciones de impresión o copia del PDF?',
        a: 'Sí, como efecto secundario. qpdf necesita reescribir por completo el archivo para repararlo, algo que un documento simplemente restringido rechazaría de otro modo; por eso VellumPDF añade sistemáticamente el retiro de las restricciones a la operación. En cambio, no retira ninguna contraseña de apertura: un PDF que exige una sigue pidiéndola después de la reparación.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF repara um PDF danificado que não abre mais?',
        a: 'Ele analisa o arquivo e reconstrói a tabela de referências internas, a estrutura que permite a um leitor de PDF localizar páginas e objetos, para produzir de novo um arquivo válido. O conteúdo recuperável, texto e imagens, é preservado na medida do possível.',
      },
      {
        q: 'O reparo consegue recuperar dados realmente perdidos?',
        a: 'Não. Alguns PDF estão danificados além de qualquer reparo automático: se os dados que faltam foram realmente destruídos, nenhuma ferramenta, incluindo o VellumPDF, consegue reconstruí-los do nada.',
      },
      {
        q: 'O arquivo danificado é enviado a um servidor para ser reparado?',
        a: 'Não, o reparo acontece inteiramente no seu navegador, sem enviar o documento a um servidor, e o serviço é gratuito.',
      },
      {
        q: 'Existe um segundo motor de reparo se o qpdf falhar?',
        a: 'Sim. Se o qpdf desistir — por exemplo, porque a tabela de referências cruzadas está totalmente ausente —, o VellumPDF tenta de novo com o motor do pdf-lib, capaz de reconstruir um documento a partir dos objetos ainda legíveis mesmo sem essa tabela. Os dois motores falham diante de danos diferentes; encadeá-los permite recuperar arquivos que nenhum dos dois salvaria sozinho. O resultado obtido por esse segundo motor é sinalizado, para que você o confira antes de divulgá-lo.',
      },
      {
        q: 'O que significa o aviso exibido depois de um reparo «com anomalias menores»?',
        a: 'Corresponde ao código de saída 3 do qpdf, que indica um sucesso acompanhado de alguns avisos — incoerências menores corrigidas automaticamente no processo, sem que o reparo tenha falhado. O arquivo baixado está completo; o aviso é informativo, não um sinal de falha parcial.',
      },
      {
        q: 'O reparo também remove as restrições de impressão ou cópia do PDF?',
        a: 'Sim, como efeito colateral. O qpdf precisa reescrever o arquivo por completo para repará-lo, algo que um documento simplesmente restrito recusaria de outra forma; por isso o VellumPDF acrescenta sistematicamente a remoção das restrições à operação. Por outro lado, ele não remove nenhuma senha de abertura: um PDF que exige uma continua pedindo-a depois do reparo.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF ख़राब हुई PDF को कैसे रिपेयर करता है जो अब खुलती नहीं?',
        a: 'वह फ़ाइल का विश्लेषण करता है और उसकी आंतरिक संदर्भ तालिका दोबारा बनाता है, यानी वह संरचना जिससे PDF रीडर पृष्ठ और वस्तुएँ खोज पाता है, ताकि फ़ाइल फिर से वैध बने। जो सामग्री वापस मिल सके, टेक्स्ट और इमेज, उसे यथासंभव बचाया जाता है।',
      },
      {
        q: 'क्या रिपेयर सचमुच खोया हुआ डेटा वापस ला सकता है?',
        a: 'नहीं। कुछ PDF इतनी बिगड़ चुकी होती हैं कि कोई स्वचालित मरम्मत संभव नहीं: अगर लापता डेटा सचमुच नष्ट हो गया है तो कोई टूल, VellumPDF समेत, उसे शून्य से दोबारा नहीं बना सकता।',
      },
      {
        q: 'क्या ख़राब फ़ाइल रिपेयर के लिए किसी सर्वर को भेजी जाती है?',
        a: 'नहीं, रिपेयर पूरी तरह आपके ब्राउज़र में होती है, दस्तावेज़ किसी सर्वर को भेजे बिना, और सेवा मुफ़्त है।',
      },
      {
        q: 'अगर qpdf विफल हो जाए तो क्या रिपेयर का कोई दूसरा इंजन है?',
        a: 'हाँ। अगर qpdf हार मान ले — जैसे क्रॉस-संदर्भ तालिका पूरी तरह ग़ायब हो — तो VellumPDF pdf-lib के इंजन से फिर कोशिश करता है, जो उस तालिका के बिना भी अब भी पढ़ी जा सकने वाली वस्तुओं से दस्तावेज़ दोबारा बना सकता है। दोनों इंजन अलग-अलग ख़राबियों पर विफल होते हैं; उन्हें एक के बाद एक चलाने से ऐसी फ़ाइलें बच जाती हैं जिन्हें अकेला कोई भी न बचा पाता। इस दूसरे इंजन से मिला नतीजा चिह्नित किया जाता है, ताकि आप उसे बाँटने से पहले जाँच लें।',
      },
      {
        q: 'रिपेयर के बाद दिखने वाली “मामूली विसंगतियों के साथ” चेतावनी का क्या अर्थ है?',
        a: 'यह qpdf के निकास कोड 3 से मेल खाती है, जो कुछ चेतावनियों के साथ सफलता बताता है — मामूली असंगतियाँ जो रास्ते में अपने आप ठीक हो गईं, रिपेयर के विफल हुए बिना। डाउनलोड की गई फ़ाइल पूरी है; चेतावनी सूचनात्मक है, आंशिक विफलता का संकेत नहीं।',
      },
      {
        q: 'क्या रिपेयर PDF के प्रिंट या कॉपी की पाबंदियाँ भी हटा देता है?',
        a: 'हाँ, एक साइड-इफ़ेक्ट के रूप में। qpdf को रिपेयर के लिए फ़ाइल पूरी तरह दोबारा लिखनी पड़ती है, जिसे सिर्फ़ पाबंदी वाला दस्तावेज़ अन्यथा नामंज़ूर कर देता; इसलिए VellumPDF क्रिया में पाबंदियाँ हटाना हमेशा जोड़ देता है। वह खोलने का कोई पासवर्ड नहीं हटाता: जिस PDF को उसकी ज़रूरत है वह रिपेयर के बाद भी उसे दोबारा माँगेगी।',
      },
    ],
    ar: [
      {
        q: 'كيف يصلح VellumPDF ملف PDF تالفًا لم يعد يُفتح؟',
        a: 'يحلل الملف ويعيد بناء جدول مراجعه الداخلية، وهي البنية التي تتيح لقارئ PDF تحديد مواضع الصفحات والكائنات، لينتج ملفًا صالحًا من جديد. ويُحفظ المحتوى القابل للاسترجاع، من نص وصور، قدر الإمكان.',
      },
      {
        q: 'هل يستطيع الإصلاح استرجاع بيانات فُقدت فعلًا؟',
        a: 'لا. فبعض ملفات PDF تالفة إلى حد لا يصلحه أي إصلاح تلقائي: وإذا كانت البيانات الناقصة قد دُمّرت فعلًا، فلا تستطيع أي أداة، بما فيها VellumPDF، إعادة تكوينها من العدم.',
      },
      {
        q: 'هل يُرسل الملف التالف إلى خادم لإصلاحه؟',
        a: 'لا، يجري الإصلاح بالكامل داخل متصفحك، دون إرسال المستند إلى خادم، والخدمة مجانية.',
      },
      {
        q: 'هل يوجد محرك إصلاح ثانٍ إذا فشل qpdf؟',
        a: 'نعم. إذا استسلم qpdf — مثلًا إذا كان جدول المراجع المتقاطعة غائبًا تمامًا — أعاد VellumPDF المحاولة بمحرك pdf-lib، القادر على إعادة بناء مستند انطلاقًا من الكائنات التي ما زالت مقروءة حتى بدون هذا الجدول. ويفشل المحركان في إخفاقات مختلفة؛ وتسلسلهما يسترجع ملفات لا ينقذها أي منهما وحده. وتُنبَّه إلى النتيجة التي يحصل عليها هذا المحرك الثاني، لتتحقق منها قبل نشرها.',
      },
      {
        q: 'ماذا يعني التنبيه المعروض بعد إصلاح «مع شذوذات طفيفة»؟',
        a: 'يطابق رمز الخروج 3 في qpdf، الذي يدل على نجاح مصحوب ببعض التنبيهات — تناقضات طفيفة صُحّحت تلقائيًا في أثناء العملية، دون أن يفشل الإصلاح. والملف المنزَّل كامل؛ والتنبيه إعلامي، لا علامة على فشل جزئي.',
      },
      {
        q: 'هل يزيل الإصلاح أيضًا قيود الطباعة أو النسخ من ملف PDF؟',
        a: 'نعم، كأثر جانبي. فيحتاج qpdf إلى إعادة كتابة الملف بالكامل لإصلاحه، وهو ما سيرفضه مستند مقيَّد لولا ذلك؛ لذلك يضيف VellumPDF إزالة القيود دائمًا إلى العملية. لكنه لا يزيل أي كلمة مرور للفتح: فملف PDF الذي يشترطها يطلبها من جديد بعد الإصلاح.',
      },
    ],
    th: [
      {
        q: 'VellumPDF ซ่อมแซม PDF ที่เสียหายซึ่งเปิดไม่ได้อีกได้อย่างไร',
        a: 'วิเคราะห์ไฟล์และสร้างตารางอ้างอิงภายในขึ้นใหม่ ซึ่งเป็นโครงสร้างที่ทำให้โปรแกรมอ่าน PDF หาหน้าและวัตถุได้ เพื่อให้ได้ไฟล์ที่ใช้งานได้อีกครั้ง เนื้อหาที่กู้คืนได้ ทั้งข้อความและรูปภาพ จะถูกรักษาไว้เท่าที่เป็นไปได้',
      },
      {
        q: 'การซ่อมแซมกู้ข้อมูลที่สูญหายไปจริงได้หรือไม่',
        a: 'ไม่ PDF บางไฟล์เสียหายเกินกว่าจะซ่อมแซมอัตโนมัติได้ หากข้อมูลที่ขาดหายถูกทำลายจริง ไม่มีเครื่องมือใด รวมถึง VellumPDF ที่สร้างขึ้นใหม่จากความว่างเปล่าได้',
      },
      {
        q: 'ไฟล์ที่เสียหายถูกส่งไปยังเซิร์ฟเวอร์เพื่อซ่อมแซมหรือไม่',
        a: 'ไม่ การซ่อมแซมเกิดขึ้นทั้งหมดในเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสารไปยังเซิร์ฟเวอร์ และบริการนี้ฟรี',
      },
      {
        q: 'มีเอนจินซ่อมแซมตัวที่สองหรือไม่หาก qpdf ล้มเหลว',
        a: 'มี หาก qpdf ยอมแพ้ เช่น ไม่มีตารางอ้างอิงไขว้เลย VellumPDF จะลองใหม่ด้วยเอนจินของ pdf-lib ซึ่งสร้างเอกสารขึ้นใหม่จากวัตถุที่ยังอ่านได้แม้ไม่มีตารางนั้น เอนจินทั้งสองล้มเหลวกับความบกพร่องที่ต่างกัน การต่อกันช่วยกู้ไฟล์ที่ไม่มีตัวใดช่วยได้ตามลำพัง ผลลัพธ์ที่ได้จากเอนจินตัวที่สองจะถูกแจ้ง เพื่อให้คุณตรวจสอบก่อนเผยแพร่',
      },
      {
        q: 'คำเตือนที่แสดงหลังการซ่อมแซม “ที่มีความผิดปกติเล็กน้อย” หมายความว่าอย่างไร',
        a: 'ตรงกับรหัสออก 3 ของ qpdf ซึ่งบ่งชี้ว่าสำเร็จพร้อมคำเตือนบางข้อ ความไม่สอดคล้องเล็กน้อยที่แก้ไขอัตโนมัติระหว่างทาง โดยการซ่อมแซมไม่ได้ล้มเหลว ไฟล์ที่ดาวน์โหลดสมบูรณ์ คำเตือนเป็นข้อมูล ไม่ใช่สัญญาณของความล้มเหลวบางส่วน',
      },
      {
        q: 'การซ่อมแซมลบข้อจำกัดการพิมพ์หรือการคัดลอกของ PDF ด้วยหรือไม่',
        a: 'ใช่ เป็นผลข้างเคียง qpdf ต้องเขียนไฟล์ใหม่ทั้งหมดเพื่อซ่อมแซม ซึ่งเอกสารที่มีข้อจำกัดเพียงอย่างเดียวจะปฏิเสธ VellumPDF จึงเพิ่มการลบข้อจำกัดเข้าไปในการดำเนินการเสมอ แต่ไม่ลบรหัสผ่านสำหรับเปิดไฟล์ใด PDF ที่ต้องใช้รหัสผ่านจะขอรหัสอีกหลังซ่อมแซม',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、開けなくなった破損したPDFを、どうやって修復しますか？',
        a: 'ファイルを解析して、内部の相互参照テーブル（PDFビューアーが、ページとオブジェクトを見つけるための構造）を再構築し、再び有効なファイルを作ります。復元できる内容（テキストと画像）は、できる限り保たれます。',
      },
      {
        q: '修復で、本当に失われたデータを取り戻せますか？',
        a: 'いいえ。一部のPDFは、自動修復では直せないほど壊れています。足りないデータが本当に破壊されている場合、VellumPDFを含め、どのツールも、何もないところから作り直すことはできません。',
      },
      {
        q: '破損したファイルは、修復のためにサーバーに送られますか？',
        a: 'いいえ。修復は、すべてお使いのブラウザー内で行われ、ドキュメントがサーバーに送られることはありません。サービスは無料です。',
      },
      {
        q: 'qpdfが失敗した場合に使う、2つ目の修復エンジンはありますか？',
        a: 'はい。qpdfが諦めた場合（たとえば、相互参照テーブルが完全に欠けているなど）、VellumPDFは、pdf-libのエンジンで、もう一度試します。このテーブルがなくても、まだ読み取れるオブジェクトから、ドキュメントを再構築できます。2つのエンジンは、異なる損傷に対して失敗します。つなげることで、どちらか単独では救えなかったファイルを、取り戻せることがあります。この2つ目のエンジンで得た結果は、公開する前に確認できるよう、そのことが示されます。',
      },
      {
        q: '修復のあとに表示される「軽微な異常あり」という警告は、何を意味しますか？',
        a: 'qpdfの終了コード3に対応します。成功したうえで、いくつかの警告があったことを示すもので、処理の中で自動的に修正された、軽微な不整合です。修復が失敗したわけではありません。ダウンロードされるファイルは完全です。警告は情報であり、部分的な失敗の合図ではありません。',
      },
      {
        q: '修復で、PDFの印刷やコピーの制限も取り除かれますか？',
        a: 'はい。副次的な効果としてです。qpdfは、修復のために、ファイル全体を書き直す必要があり、単に制限されたドキュメントなら、それを別の方法では拒むものです。そのため、VellumPDFは、制限の解除を、操作に必ず含めます。一方、開くためのパスワードは、取り除きません。パスワードが必要なPDFは、修復のあとも、それを求め続けます。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF відновлює пошкоджений PDF, який більше не відкривається?',
        a: 'Він аналізує файл і відтворює його таблицю внутрішніх посилань, структуру, що дає змогу програмі для PDF знаходити сторінки й обʼєкти, щоб знову створити дійсний файл. Вміст, який можна відновити (текст і зображення), зберігається, наскільки це можливо.',
      },
      {
        q: 'Чи відновлення може повернути справді втрачені дані?',
        a: 'Ні. Деякі PDF пошкоджені так, що автоматичне відновлення неможливе: якщо відсутні дані справді знищено, жоден інструмент, зокрема VellumPDF, не може відтворити їх з нічого.',
      },
      {
        q: 'Чи пошкоджений файл надсилається на сервер для відновлення?',
        a: 'Ні, відновлення відбувається цілком у Вашому браузері, без надсилання документа на сервер, а послуга безкоштовна.',
      },
      {
        q: 'Чи є другий рушій відновлення, якщо qpdf зазнає невдачі?',
        a: 'Так. Якщо qpdf здається (наприклад, таблиця перехресних посилань повністю відсутня), VellumPDF повторює спробу з рушієм pdf-lib, здатним відтворити документ із обʼєктів, які ще можна прочитати, навіть без цієї таблиці. Обидва рушії зазнають невдачі на різних пошкодженнях; їхнє послідовне застосування відновлює файли, яких жоден із них не врятував би самотужки. Результат, отриманий цим другим рушієм, позначається, щоб Ви перевірили його перед поширенням.',
      },
      {
        q: 'Що означає попередження, яке зʼявляється після відновлення «з незначними аномаліями»?',
        a: 'Воно відповідає коду виходу 3 qpdf, який указує на успіх разом із кількома попередженнями: незначними неузгодженостями, виправленими автоматично попутно, без того щоб відновлення зазнало невдачі. Завантажений файл повний; попередження інформативне, а не ознака часткової невдачі.',
      },
      {
        q: 'Чи відновлення також знімає обмеження друку чи копіювання з PDF?',
        a: 'Так, як побічний ефект. qpdf має перезаписати файл цілком, щоб його відновити, чого простий документ із обмеженнями інакше не дозволив би; тому VellumPDF завжди додає до операції зняття обмежень. Натомість він не знімає жодного пароля для відкриття: PDF, що його вимагає, знову запитає його після відновлення.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 더 이상 열리지 않는 손상된 PDF를 어떻게 복구하나요?',
        a: '파일을 분석하여 내부 참조 테이블, 즉 PDF 뷰어가 페이지와 개체를 찾을 수 있게 하는 구조를 다시 만들어 유효한 파일을 다시 만들어 냅니다. 복구할 수 있는 내용(텍스트와 이미지)은 가능한 한 보존됩니다.',
      },
      {
        q: '복구로 정말 잃어버린 데이터도 되살릴 수 있나요?',
        a: '아니요. 일부 PDF는 자동 복구로도 어찌할 수 없을 만큼 손상되어 있습니다. 없어진 데이터가 정말로 파괴되었다면 VellumPDF를 포함한 어떤 도구도 아무것도 없는 상태에서 이를 다시 만들 수 없습니다.',
      },
      {
        q: '손상된 파일을 복구하기 위해 서버로 전송하나요?',
        a: '아니요, 복구는 문서를 서버로 보내지 않고 전적으로 브라우저에서 이루어지며 무료 서비스입니다.',
      },
      {
        q: 'qpdf가 실패하면 두 번째 복구 엔진이 있나요?',
        a: '네. qpdf가 포기하면(예: 상호 참조 테이블이 완전히 없는 경우) VellumPDF가 pdf-lib 엔진으로 다시 시도합니다. 이 엔진은 그 테이블이 없어도 아직 읽을 수 있는 개체에서 문서를 다시 만들 수 있습니다. 두 엔진은 서로 다른 손상에서 실패하므로, 둘을 연결하면 어느 쪽도 혼자서는 살리지 못할 파일을 되살릴 수 있습니다. 이 두 번째 엔진으로 얻은 결과는 표시되므로, 공개하기 전에 확인할 수 있습니다.',
      },
      {
        q: '복구 후 「경미한 이상」과 함께 표시되는 안내는 무엇을 뜻하나요?',
        a: 'qpdf의 종료 코드 3에 해당하며, 몇 가지 경고가 따르는 성공을 뜻합니다. 복구가 실패하지 않은 채 처리 중에 자동으로 수정된 경미한 불일치입니다. 내려받은 파일은 완전하며, 이 안내는 부분적인 실패의 신호가 아니라 참고용입니다.',
      },
      {
        q: '복구하면 PDF의 인쇄나 복사 제한도 제거되나요?',
        a: '네, 부수적인 효과로 그렇습니다. qpdf가 파일을 복구하려면 파일 전체를 다시 써야 하는데, 단순히 제한이 걸린 문서는 그렇지 않으면 이를 거부합니다. 그래서 VellumPDF는 이 작업에 제한 제거를 항상 함께 넣습니다. 반면 열기 비밀번호는 제거하지 않습니다. 비밀번호가 필요한 PDF는 복구한 뒤에도 계속 비밀번호를 요구합니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF восстанавливает повреждённый PDF, который больше не открывается?',
        a: 'Он анализирует файл и заново строит таблицу внутренних ссылок — структуру, которая позволяет программе просмотра PDF находить страницы и объекты, — чтобы получить снова допустимый файл. Извлекаемое содержимое, текст и изображения, сохраняется по возможности.',
      },
      {
        q: 'Может ли восстановление вернуть действительно утраченные данные?',
        a: 'Нет. Некоторые PDF повреждены так, что автоматическое восстановление невозможно: если недостающие данные действительно уничтожены, никакой инструмент, включая VellumPDF, не сможет воссоздать их из ничего.',
      },
      {
        q: 'Отправляется ли повреждённый файл на сервер для восстановления?',
        a: 'Нет, восстановление выполняется целиком в вашем браузере, без отправки документа на сервер, а служба бесплатная.',
      },
      {
        q: 'Есть ли второй движок восстановления, если qpdf не справляется?',
        a: 'Да. Если qpdf отказывается — например, таблица перекрёстных ссылок полностью отсутствует, — VellumPDF пробует снова движком pdf-lib, способным собрать документ из объектов, которые ещё можно прочитать, даже без этой таблицы. Два движка не справляются с разными повреждениями; их цепочка восстанавливает файлы, которые ни один из них не спас бы в одиночку. Результат, полученный вторым движком, помечается, чтобы вы проверили его до распространения.',
      },
      {
        q: 'Что означает предупреждение, показываемое после восстановления «с незначительными аномалиями»?',
        a: 'Оно соответствует коду завершения 3 у qpdf, который означает успех с несколькими предупреждениями — незначительными несоответствиями, исправленными автоматически по ходу работы, без того, чтобы восстановление не удалось. Скачанный файл полон; предупреждение носит информационный характер, а не признак частичной неудачи.',
      },
      {
        q: 'Снимает ли восстановление заодно ограничения на печать или копирование PDF?',
        a: 'Да, как побочный эффект. qpdf должен полностью переписать файл, чтобы его восстановить, а документ с одними лишь ограничениями иначе отказался бы это делать; поэтому VellumPDF всегда добавляет к операции снятие ограничений. Однако он не снимает никакой пароль на открытие: PDF, который его требует, снова запрашивает его и после восстановления.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何修复打不开的损坏 PDF？',
        a: '它会分析文件，并重建其内部引用表——这个结构让 PDF 阅读器得以定位页面和对象——从而生成一个重新有效的文件。可恢复的内容，包括文字和图片，会尽可能地保留。',
      },
      {
        q: '修复能找回真正丢失的数据吗？',
        a: '不能。有些 PDF 的损坏程度，已超出任何自动修复的能力：如果缺失的数据确实被毁掉了，任何工具，包括 VellumPDF，都无法凭空把它们重新构建出来。',
      },
      {
        q: '损坏的文件会被发送到服务器去修复吗？',
        a: '不会，修复完全在您的浏览器中进行，不会把文档发送到服务器，而且这项服务免费。',
      },
      {
        q: '如果 qpdf 失败，是否有第二个修复引擎？',
        a: '有。如果 qpdf 放弃了——例如交叉引用表完全缺失——VellumPDF 会改用 pdf-lib 的引擎重试，它即使没有这张表，也能根据仍可读取的对象重建文档。这两个引擎会在不同的故障上失败；把它们串联起来，可以挽救任何一个单独都救不了的文件。第二个引擎所得到的结果会被标出，以便您在分发之前先进行核对。',
      },
      {
        q: '“有轻微异常”的修复之后，所显示的警告是什么意思？',
        a: '它对应 qpdf 的退出代码 3，表示成功，但带有一些警告——顺带被自动纠正的轻微不一致，而修复并没有失败。下载的文件是完整的；这条警告只是提示性的，并不意味着部分失败。',
      },
      {
        q: '修复也会移除 PDF 的打印或复制限制吗？',
        a: '会的，这是一个副作用。qpdf 需要完全重写文件才能修复它，而这对于仅仅受限制的文档，原本是会被拒绝的；因此，VellumPDF 会在操作中一律加上移除限制这一步。但它不会移除任何打开密码：需要打开密码的 PDF，修复之后仍然会再次要求输入。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF naprawia uszkodzony plik PDF, który się już nie otwiera?',
        a: 'Analizuje plik i odbudowuje tabelę wewnętrznych odniesień, strukturę pozwalającą czytnikowi PDF zlokalizować strony i obiekty, aby ponownie utworzyć prawidłowy plik. Odzyskiwalna treść, tekst i obrazy, jest zachowywana w miarę możliwości.',
      },
      {
        q: 'Czy naprawa potrafi odzyskać naprawdę utracone dane?',
        a: 'Nie. Niektóre pliki PDF są uszkodzone poza wszelką automatyczną naprawą: jeśli brakujące dane zostały naprawdę zniszczone, żadne narzędzie, w tym VellumPDF, nie potrafi ich odbudować od zera.',
      },
      {
        q: 'Czy uszkodzony plik jest wysyłany na serwer w celu naprawy?',
        a: 'Nie, naprawa odbywa się w całości w Twojej przeglądarce, bez wysyłania dokumentu na serwer, a usługa jest darmowa.',
      },
      {
        q: 'Czy istnieje drugi silnik naprawy, jeśli qpdf zawiedzie?',
        a: 'Tak. Jeśli qpdf się podda — na przykład dlatego, że tabela odniesień krzyżowych całkowicie brakuje —, VellumPDF próbuje ponownie silnikiem pdf-lib, zdolnym odbudować dokument z jeszcze czytelnych obiektów nawet bez tej tabeli. Oba silniki zawodzą przy różnych uszkodzeniach; łączenie ich pozwala odzyskać pliki, których żaden z nich nie uratowałby samodzielnie. Wynik uzyskany przez ten drugi silnik jest sygnalizowany, abyś mógł go sprawdzić przed udostępnieniem.',
      },
      {
        q: 'Co oznacza ostrzeżenie wyświetlane po naprawie „z drobnymi nieprawidłowościami”?',
        a: 'Odpowiada kodowi wyjścia 3 z qpdf, który oznacza sukces połączony z kilkoma ostrzeżeniami — drobne niespójności poprawione automatycznie w trakcie procesu, bez niepowodzenia naprawy. Pobrany plik jest kompletny; ostrzeżenie ma charakter informacyjny, a nie sygnał częściowej porażki.',
      },
      {
        q: 'Czy naprawa usuwa też ograniczenia drukowania lub kopiowania pliku PDF?',
        a: 'Tak, jako efekt uboczny. Qpdf musi całkowicie przepisać plik, aby go naprawić, na co zwykle ograniczony dokument by się nie zgodził; dlatego VellumPDF systematycznie dodaje usunięcie ograniczeń do operacji. Z drugiej strony nie usuwa żadnego hasła otwarcia: plik PDF, który go wymaga, nadal będzie o nie pytał po naprawie.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF artık açılmayan hasarlı bir PDF’i nasıl onarır?',
        a: 'Dosyayı analiz eder ve bir PDF okuyucusunun sayfaları ve nesneleri bulmasını sağlayan yapı olan dahili referans tablosunu yeniden oluşturur, geçerli bir dosyayı yeniden üretmek için. Kurtarılabilir içerik, metin ve görseller, mümkün olduğunca korunur.',
      },
      {
        q: 'Onarım gerçekten kaybedilen verileri kurtarabilir mi?',
        a: 'Hayır. Bazı PDF’ler herhangi bir otomatik onarımın ötesinde hasarlıdır: eksik veriler gerçekten yok edildiyse, VellumPDF dahil hiçbir araç bunları sıfırdan yeniden oluşturamaz.',
      },
      {
        q: 'Hasarlı dosya onarılmak için bir sunucuya mı gönderiliyor?',
        a: 'Hayır, onarım tamamen tarayıcınızda gerçekleşir, belgeyi bir sunucuya göndermeden, ve hizmet ücretsizdir.',
      },
      {
        q: 'qpdf başarısız olursa ikinci bir onarım motoru var mı?',
        a: 'Evet. qpdf vazgeçerse — örneğin çapraz referans tablosu tamamen eksik olduğu için —, VellumPDF pdf-lib motoruyla yeniden dener, bu tablo olmasa bile hâlâ okunabilir nesnelerden bir belgeyi yeniden oluşturabilir. İki motor farklı hasarlar karşısında başarısız olur; onları zincirlemek, ikisinden birinin tek başına kurtaramayacağı dosyaları kurtarmayı mümkün kılar. Bu ikinci motorla elde edilen sonuç, paylaşmadan önce kontrol etmeniz için işaretlenir.',
      },
      {
        q: '«Küçük anomalilerle» bir onarımdan sonra gösterilen uyarı ne anlama geliyor?',
        a: 'qpdf’in 3 çıkış koduna karşılık gelir, bu da bazı uyarılarla birlikte bir başarıyı gösterir — süreçte otomatik olarak düzeltilen küçük tutarsızlıklar, onarımın başarısız olması olmadan. İndirilen dosya eksiksizdir; uyarı bilgilendirici niteliktedir, kısmi başarısızlık işareti değildir.',
      },
      {
        q: 'Onarım ayrıca PDF’in yazdırma veya kopyalama kısıtlamalarını da kaldırıyor mu?',
        a: 'Evet, yan etki olarak. qpdf, onarmak için dosyayı tamamen yeniden yazmak zorundadır, bu da basitçe kısıtlanmış bir belgenin başka türlü reddedeceği bir şeydir; bu yüzden VellumPDF sistematik olarak kısıtlamaların kaldırılmasını işleme ekler. Öte yandan, hiçbir açılış parolasını kaldırmaz: bir tane gerektiren bir PDF, onarımdan sonra da bunu istemeye devam eder.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF memperbaiki PDF rusak yang tidak dapat dibuka lagi?',
        a: 'Alat ini menganalisis berkas dan membangun ulang tabel referensi internalnya, struktur yang memungkinkan pembaca PDF menemukan halaman dan objek, untuk menghasilkan berkas yang valid kembali. Isi yang dapat dipulihkan, teks dan gambar, dipertahankan sebisa mungkin.',
      },
      {
        q: 'Bisakah perbaikan memulihkan data yang benar-benar hilang?',
        a: 'Tidak. Beberapa PDF rusak di luar batas perbaikan otomatis apa pun: jika data yang hilang benar-benar musnah, tidak ada alat, termasuk VellumPDF, yang dapat membangunnya kembali dari nol.',
      },
      {
        q: 'Apakah berkas yang rusak dikirim ke server untuk diperbaiki?',
        a: 'Tidak, perbaikan dilakukan sepenuhnya di peramban Anda, tanpa mengirim dokumen ke server, dan layanan ini gratis.',
      },
      {
        q: 'Apakah ada mesin perbaikan kedua jika qpdf gagal?',
        a: 'Ya. Jika qpdf menyerah — misalnya tabel referensi silang sama sekali tidak ada —, VellumPDF mencoba lagi dengan mesin pdf-lib, yang mampu membangun ulang dokumen dari objek yang masih dapat dibaca bahkan tanpa tabel itu. Kedua mesin gagal pada kegagalan yang berbeda; menggabungkannya memulihkan berkas yang tidak dapat diselamatkan oleh salah satu saja. Hasil yang diperoleh dari mesin kedua ini ditandai, agar Anda dapat memeriksanya sebelum membagikannya.',
      },
      {
        q: 'Apa arti peringatan yang muncul setelah perbaikan «dengan anomali kecil»?',
        a: 'Ini sesuai dengan kode keluar 3 dari qpdf, yang menunjukkan keberhasilan disertai beberapa peringatan — ketidaksesuaian kecil yang diperbaiki secara otomatis sepanjang proses, tanpa perbaikan itu sendiri gagal. Berkas yang diunduh lengkap; peringatan ini bersifat informatif, bukan tanda kegagalan sebagian.',
      },
      {
        q: 'Apakah perbaikan juga menghapus pembatasan pencetakan atau penyalinan PDF?',
        a: 'Ya, sebagai efek samping. qpdf perlu menulis ulang seluruh berkas untuk memperbaikinya, yang sebaliknya akan ditolak oleh dokumen yang hanya dibatasi biasa; VellumPDF karenanya secara sistematis menambahkan penghapusan pembatasan ke dalam operasi ini. Namun, alat ini tidak menghapus kata sandi pembuka apa pun: PDF yang memerlukannya akan tetap memintanya lagi setelah perbaikan.',
      },
    ],
    nl: [
      {
        q: 'Hoe herstelt VellumPDF een beschadigde pdf die niet meer opent?',
        a: 'Hij analyseert het bestand en herbouwt de interne verwijzingstabel, de structuur waarmee een pdf-lezer pagina’s en objecten kan lokaliseren, om opnieuw een geldig bestand te produceren. De herstelbare inhoud, tekst en afbeeldingen, wordt zoveel mogelijk behouden.',
      },
      {
        q: 'Kan het herstel echt verloren gegevens terughalen?',
        a: 'Nee. Sommige pdf’s zijn dermate beschadigd dat ze buiten elk automatisch herstel vallen: als de ontbrekende gegevens echt vernietigd zijn, kan geen enkele tool, ook VellumPDF niet, ze uit het niets reconstrueren.',
      },
      {
        q: 'Wordt het beschadigde bestand naar een server verstuurd om te worden hersteld?',
        a: 'Nee, het herstel gebeurt volledig in uw browser, zonder het document naar een server te sturen, en de dienst is gratis.',
      },
      {
        q: 'Is er een tweede herstelmotor als qpdf faalt?',
        a: 'Ja. Als qpdf het opgeeft — bijvoorbeeld omdat de kruisverwijzingstabel volledig ontbreekt —, probeert VellumPDF het opnieuw met de motor van pdf-lib, die in staat is een document te reconstrueren op basis van de nog leesbare objecten, ook zonder die tabel. De twee motoren falen bij verschillende soorten schade; door ze na elkaar te gebruiken kunnen bestanden worden gered die geen van beide alleen zou redden. Het resultaat dat door deze tweede motor wordt verkregen, wordt gemarkeerd, zodat u het kunt controleren voordat u het verspreidt.',
      },
      {
        q: 'Wat betekent de waarschuwing die na een herstel „met kleine afwijkingen” wordt getoond?',
        a: 'Dit komt overeen met afsluitcode 3 van qpdf, die duidt op een geslaagd resultaat met enkele waarschuwingen — kleine onregelmatigheden die automatisch tijdens het proces zijn gecorrigeerd, zonder dat het herstel is mislukt. Het gedownloade bestand is compleet; de waarschuwing is informatief, geen teken van gedeeltelijke mislukking.',
      },
      {
        q: 'Verwijdert het herstel ook de afdruk- of kopieerbeperkingen van de pdf?',
        a: 'Ja, als bijeffect. Qpdf moet het bestand volledig herschrijven om het te herstellen, iets wat een eenvoudig beperkt document anders zou weigeren; daarom voegt VellumPDF systematisch het verwijderen van de beperkingen toe aan de bewerking. Hij verwijdert daarentegen geen enkel openingswachtwoord: een pdf die er een vereist, blijft er na het herstel nog steeds om vragen.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF sửa chữa một PDF bị hỏng không thể mở được như thế nào?',
        a: 'Nó phân tích tệp và dựng lại bảng tham chiếu nội bộ của tệp — cấu trúc giúp trình đọc PDF định vị các trang và đối tượng — để tạo ra một tệp hợp lệ trở lại. Nội dung có thể khôi phục được, văn bản và hình ảnh, được giữ lại nhiều nhất có thể.',
      },
      {
        q: 'Việc sửa chữa có thể khôi phục dữ liệu đã thực sự bị mất không?',
        a: 'Không. Một số PDF bị hỏng đến mức không thể sửa chữa tự động được nữa: nếu dữ liệu bị thiếu thực sự đã bị phá hủy, không công cụ nào, kể cả VellumPDF, có thể dựng lại chúng từ hư không.',
      },
      {
        q: 'Tệp bị hỏng có được gửi lên máy chủ để sửa chữa không?',
        a: 'Không, việc sửa chữa diễn ra hoàn toàn trong trình duyệt của bạn, không gửi tài liệu lên máy chủ nào, và dịch vụ này miễn phí.',
      },
      {
        q: 'Có bộ máy sửa chữa thứ hai nếu qpdf thất bại không?',
        a: 'Có. Nếu qpdf bỏ cuộc — chẳng hạn vì bảng tham chiếu chéo hoàn toàn không có — VellumPDF sẽ thử lại với bộ máy của pdf-lib, có khả năng dựng lại tài liệu từ các đối tượng vẫn còn đọc được ngay cả khi không có bảng đó. Hai bộ máy này thất bại trước những kiểu hư hỏng khác nhau; việc nối tiếp chúng giúp khôi phục những tệp mà không bộ máy nào có thể tự cứu được một mình. Kết quả thu được từ bộ máy thứ hai này sẽ được đánh dấu, để bạn kiểm tra lại trước khi chia sẻ nó.',
      },
      {
        q: 'Cảnh báo « có một vài bất thường nhỏ » hiển thị sau khi sửa chữa có nghĩa là gì?',
        a: 'Cảnh báo này tương ứng với mã thoát 3 của qpdf, cho biết thao tác đã thành công kèm theo một vài cảnh báo — những điểm không nhất quán nhỏ được tự động sửa trong quá trình xử lý, mà không khiến việc sửa chữa thất bại. Tệp tải xuống là đầy đủ; cảnh báo này chỉ mang tính thông tin, không phải dấu hiệu của một thất bại một phần.',
      },
      {
        q: 'Việc sửa chữa có gỡ bỏ luôn các hạn chế in ấn hoặc sao chép của PDF không?',
        a: 'Có, đây là một tác dụng phụ. qpdf cần viết lại toàn bộ tệp để sửa chữa nó, điều mà một tài liệu chỉ đơn thuần bị hạn chế sẽ từ chối nếu không làm vậy; vì thế VellumPDF luôn luôn thêm việc gỡ bỏ các hạn chế vào thao tác này. Tuy nhiên, nó không gỡ bỏ bất kỳ mật khẩu mở tệp nào: một PDF yêu cầu mật khẩu đó vẫn sẽ tiếp tục yêu cầu sau khi sửa chữa.',
      },
    ],
  },

  'ameliorer-scan': {
    fr: [
      {
        q: 'Comment enlever l’ombre sur la photo d’un document ?',
        a: 'Déposez la photo ou le PDF : l’ombre est effacée d’office. L’outil estime la couleur du papier zone par zone et ramène chaque zone au blanc, alors qu’un réglage de contraste ordinaire noircit la partie sombre. Les photos et les aplats de couleur imprimés sur la page sont conservés. Un texte entièrement noyé dans le noir ne peut pas être récupéré.',
      },
      {
        q: 'L’outil redresse-t-il une page de travers ?',
        a: 'Oui, jusqu’à 15 degrés environ, tant que « Redresser la page » reste cochée. L’angle est mesuré sur les lignes de texte ; si la mesure est douteuse, la page est laissée telle quelle. La perspective d’une photo prise de biais n’est pas corrigée : photographiez bien au-dessus de la feuille.',
      },
      {
        q: 'Comment améliorer la netteté d’un PDF flou ?',
        a: 'Déposez le PDF, gardez « Netteté » activée, comparez l’aperçu avant/après, puis générez le fichier. Ce réglage renforce légèrement les contours du texte et le contraste rend les lettres plus lisibles. Il ne recrée pas un détail absent du scan : si les lettres sont illisibles au départ, mieux vaut numériser à nouveau la page.',
      },
      {
        q: 'Comment augmenter le contraste d’un PDF ?',
        a: 'Choisissez l’intensité « Léger », « Normal » ou « Fort » : elle règle le blanchiment du fond et le contraste du texte. Le rendu noir et blanc donne le contraste le plus marqué, utile pour une photocopie pâle.',
      },
      {
        q: 'Quels rendus propose l’amélioration de scan de VellumPDF ?',
        a: 'Trois rendus sont disponibles : couleur ravivée, niveaux de gris nettoyés, ou noir et blanc par seuil automatique. Un aperçu avant/après permet d’ajuster le résultat avant de générer le PDF final.',
      },
      {
        q: 'Le texte du PDF amélioré reste-t-il sélectionnable ?',
        a: 'Pas directement : le document produit est constitué d’images. Une fois le résultat prêt, le bouton « Rendre le texte sélectionnable » l’envoie à l’outil de reconnaissance de texte (OCR), sans nouveau dépôt et toujours dans votre navigateur ; vous pourrez alors chercher et copier le texte.',
      },
      {
        q: 'Cet outil fonctionne-t-il sans envoyer le scan sur internet ?',
        a: 'Oui, tout le traitement se fait dans votre navigateur, sans transmission de page à un serveur. L’outil est gratuit et un PDF protégé par mot de passe doit d’abord être déverrouillé.',
      },
          {
        q: 'Quels rendus et quelles intensités sont proposés ?',
        a: 'Trois rendus — couleur, gris, noir et blanc — et trois intensités : léger, normal, fort. Le noir et blanc en intensité forte donne la page la plus lisible et la plus légère pour un texte photocopié ; le rendu couleur en intensité légère convient à un document où la couleur porte de l’information, un graphique ou un surlignage.',
      },
      {
        q: 'Comment choisir sans tâtonner ?',
        a: 'En regardant la page avant et après : un curseur passe de l’une à l’autre au même endroit. Une intensité forte sur un scan déjà propre creuse les contrastes inutilement et peut effacer un trait de crayon ; une intensité légère sur un scan gris et voilé ne suffira pas. La bonne valeur se voit en deux essais.',
      },
      {
        q: 'Le document amélioré reste-t-il un vrai PDF ?',
        a: 'Oui, avec ses pages, son ordre et son format d’origine. En revanche les pages sont retraitées en images : si votre scan portait déjà une couche de texte issue d’une reconnaissance de caractères, repassez-le à la reconnaissance après l’amélioration pour qu’il redevienne cherchable.',
      },
    ],
    de: [
      {
        q: 'Wie entferne ich den Schatten auf dem Foto eines Dokuments?',
        a: 'Legen Sie das Foto oder das PDF ab: Der Schatten wird automatisch entfernt. Das Werkzeug schätzt die Papierfarbe Bereich für Bereich und hellt jeden auf Weiss auf, während eine gewöhnliche Kontrastregelung die dunkle Stelle schwärzt. Gedruckte Fotos und Farbflächen bleiben erhalten. Text, der völlig im Schwarz versinkt, lässt sich nicht wiederherstellen.',
      },
      {
        q: 'Richtet das Werkzeug eine schiefe Seite gerade?',
        a: 'Ja, bis etwa 15 Grad, solange «Seite geraderichten» aktiviert ist. Der Winkel wird an den Textzeilen gemessen; ist die Messung unsicher, bleibt die Seite unverändert. Die Perspektive eines schräg aufgenommenen Fotos wird nicht korrigiert: Fotografieren Sie senkrecht von oben.',
      },
      {
        q: 'Welche Darstellungen bietet die Scan-Verbesserung von VellumPDF?',
        a: 'Drei Darstellungen stehen zur Wahl: aufgefrischte Farbe, bereinigte Graustufen oder Schwarzweiss per automatischer Schwelle. Eine Vorher-Nachher-Vorschau erlaubt die Feinabstimmung, bevor das endgültige PDF erzeugt wird.',
      },
      {
        q: 'Bleibt der Text im verbesserten PDF markierbar?',
        a: 'Nicht direkt: Das erzeugte Dokument besteht aus Bildern. Sobald das Ergebnis bereit ist, übergibt die Schaltfläche «Text markierbar machen» es ohne erneutes Ablegen an die Texterkennung (OCR), weiterhin in Ihrem Browser; danach können Sie den Text durchsuchen und kopieren.',
      },
      {
        q: 'Funktioniert dieses Werkzeug, ohne den Scan ins Internet zu senden?',
        a: 'Ja, die gesamte Verarbeitung läuft in Ihrem Browser ab, ohne dass eine Seite an einen Server übermittelt wird. Das Werkzeug ist kostenlos, und ein passwortgeschütztes PDF muss vorher entsperrt werden.',
      },
          {
        q: 'Welche Darstellungen und Stärken stehen zur Wahl?',
        a: 'Drei Darstellungen — Farbe, Grau, Schwarzweiss — und drei Stärken: leicht, normal, stark. Schwarzweiss in starker Stufe ergibt die lesbarste und leichteste Seite für einen fotokopierten Text; Farbe in leichter Stufe passt zu einem Dokument, in dem die Farbe Information trägt, etwa eine Grafik oder eine Markierung.',
      },
      {
        q: 'Wie wählt man, ohne zu probieren?',
        a: 'Indem Sie die Seite vorher und nachher ansehen: Ein Schieber wechselt an derselben Stelle zwischen beiden. Eine starke Stufe auf einem bereits sauberen Scan überzeichnet die Kontraste und kann einen Bleistiftstrich tilgen; eine leichte Stufe auf einem grauen, schleierigen Scan genügt nicht. Der richtige Wert zeigt sich in zwei Versuchen.',
      },
      {
        q: 'Bleibt das verbesserte Dokument ein echtes PDF?',
        a: 'Ja, mit seinen Seiten, ihrer Reihenfolge und dem ursprünglichen Format. Die Seiten werden allerdings als Bilder neu aufbereitet: Trug Ihr Scan bereits eine Textebene aus einer Texterkennung, lassen Sie ihn nach der Verbesserung erneut durch die Texterkennung laufen, damit er wieder durchsuchbar wird.',
      },
    ],
    it: [
      {
        q: 'Come togliere l’ombra dalla foto di un documento?',
        a: 'Depositi la foto o il PDF: l’ombra viene eliminata automaticamente. Lo strumento stima il colore della carta zona per zona e riporta ogni zona al bianco, mentre una normale regolazione del contrasto annerisce la parte scura. Le foto e le campiture di colore stampate sulla pagina vengono conservate. Un testo completamente immerso nel nero non si può recuperare.',
      },
      {
        q: 'Lo strumento raddrizza una pagina storta?',
        a: 'Sì, fino a circa 15 gradi, finché «Raddrizzare la pagina» resta attiva. L’angolo è misurato sulle righe di testo; se la misura è dubbia, la pagina viene lasciata com’è. La prospettiva di una foto scattata di sbieco non viene corretta: fotografi il foglio dall’alto.',
      },
      {
        q: 'Quali rese propone il miglioramento scansione di VellumPDF?',
        a: 'Sono disponibili tre rese: colore ravvivato, scala di grigi ripulita, oppure bianco e nero tramite soglia automatica. Un’anteprima prima/dopo permette di regolare il risultato prima di generare il PDF finale.',
      },
      {
        q: 'Il testo del PDF migliorato resta selezionabile?',
        a: 'Non direttamente: il documento prodotto è composto da immagini. Quando il risultato è pronto, il pulsante «Rendere il testo selezionabile» lo passa al riconoscimento del testo (OCR), senza un nuovo deposito e sempre nel Suo browser; potrà allora cercare e copiare il testo.',
      },
      {
        q: 'Questo strumento funziona senza inviare la scansione online?',
        a: 'Sì, tutta l’elaborazione avviene nel Suo browser, senza trasmettere alcuna pagina a un server. Lo strumento è gratuito e un PDF protetto da password deve prima essere sbloccato.',
      },
          {
        q: 'Quali rese e quali intensità sono proposte?',
        a: 'Tre rese — colore, grigio, bianco e nero — e tre intensità: leggera, normale, forte. Il bianco e nero a intensità forte dà la pagina più leggibile e più leggera per un testo fotocopiato; la resa a colori in intensità leggera si adatta a un documento in cui il colore porta informazione, un grafico o un’evidenziazione.',
      },
      {
        q: 'Come scegliere senza andare a tentoni?',
        a: 'Guardando la pagina prima e dopo: un cursore passa dall’una all’altra nello stesso punto. Un’intensità forte su una scansione già pulita scava i contrasti inutilmente e può cancellare un tratto di matita; un’intensità leggera su una scansione grigia e velata non basterà. Il valore giusto si vede in due prove.',
      },
      {
        q: 'Il documento migliorato resta un vero PDF?',
        a: 'Sì, con le sue pagine, il loro ordine e il formato d’origine. Le pagine vengono però rielaborate come immagini: se la Sua scansione aveva già uno strato di testo da un riconoscimento, la ripassi al riconoscimento dopo il miglioramento perché torni ricercabile.',
      },
    ],
    en: [
      {
        q: 'How do I remove a shadow from a photo of a document?',
        a: 'Drop the photo or the PDF: the shadow is removed automatically. The tool estimates the paper colour area by area and brings each one back to white, whereas an ordinary contrast setting blackens the dark part. Photos and colour blocks printed on the page are kept. Text completely lost in black cannot be recovered.',
      },
      {
        q: 'Does the tool straighten a crooked page?',
        a: 'Yes, up to about 15 degrees, as long as “Straighten the page” stays ticked. The angle is measured on the lines of text; if the measurement is doubtful, the page is left as it is. The perspective of a photo taken at an angle is not corrected: shoot from directly above the sheet.',
      },
      {
        q: 'What rendering modes does VellumPDF’s scan enhancer offer?',
        a: 'Three renderings are available: revived colour, cleaned-up grayscale, or black and white via an automatic threshold. A before/after preview lets you fine-tune the result before generating the final PDF.',
      },
      {
        q: 'Does the enhanced PDF keep its text selectable?',
        a: 'Not directly: the document produced is made of images. Once the result is ready, the “Make the text selectable” button hands it to the text recognition (OCR) tool, with no need to drop the file again and still in your browser; you can then search and copy the text.',
      },
      {
        q: 'Does this tool work without sending the scan online?',
        a: 'Yes, all processing happens in your browser, with no page ever sent to a server. The tool is free, and a password-protected PDF must be unlocked first.',
      },
          {
        q: 'Which renderings and strengths are offered?',
        a: 'Three renderings — colour, grey, black and white — and three strengths: light, normal, strong. Black and white at strong gives the most readable and lightest page for photocopied text; colour at light suits a document where colour carries information, a chart or a highlight.',
      },
      {
        q: 'How do I choose without trial and error?',
        a: 'By looking at the page before and after: a slider moves between the two at the same spot. A strong setting on an already clean scan over-deepens the contrast and can erase a pencil stroke; a light setting on a grey, veiled scan will not be enough. Two attempts show the right value.',
      },
      {
        q: 'Is the improved document still a real PDF?',
        a: 'Yes, with its pages, their order and the original page size. The pages are reprocessed as images, though: if your scan already carried a text layer from character recognition, run it through recognition again after enhancement so it becomes searchable once more.',
      },
    ],
    es: [
      {
        q: '¿Cómo quitar la sombra de la foto de un documento?',
        a: 'Suelte la foto o el PDF: la sombra se elimina automáticamente. La herramienta estima el color del papel zona por zona y devuelve cada una al blanco, mientras que un ajuste de contraste corriente ennegrece la parte oscura. Las fotos y los bloques de color impresos en la página se conservan. Un texto totalmente perdido en el negro no se puede recuperar.',
      },
      {
        q: '¿La herramienta endereza una página torcida?',
        a: 'Sí, hasta unos 15 grados, mientras «Enderezar la página» siga activada. El ángulo se mide en las líneas de texto; si la medida es dudosa, la página se deja como está. La perspectiva de una foto tomada en ángulo no se corrige: fotografíe la hoja desde arriba.',
      },
      {
        q: '¿Qué representaciones ofrece la mejora de escaneo de VellumPDF?',
        a: 'Hay tres representaciones disponibles: color revitalizado, escala de grises depurada, o blanco y negro mediante un umbral automático. Una vista previa antes/después permite ajustar el resultado antes de generar el PDF final.',
      },
      {
        q: '¿El texto del PDF mejorado sigue siendo seleccionable?',
        a: 'No directamente: el documento producido está compuesto por imágenes. Cuando el resultado está listo, el botón «Hacer el texto seleccionable» lo pasa al reconocimiento de texto (OCR), sin volver a cargar el archivo y siempre en su navegador; después podrá buscar y copiar el texto.',
      },
      {
        q: '¿Esta herramienta funciona sin enviar el escaneo a internet?',
        a: 'Sí, todo el procesamiento se realiza en su navegador, sin transmitir ninguna página a un servidor. La herramienta es gratuita y un PDF protegido por contraseña debe desbloquearse primero.',
      },
      {
        q: '¿Qué representaciones e intensidades se proponen?',
        a: 'Tres representaciones — color, gris, blanco y negro — y tres intensidades: ligera, normal, fuerte. El blanco y negro en intensidad fuerte da la página más legible y más ligera para un texto fotocopiado; la representación en color en intensidad ligera conviene a un documento donde el color aporta información, un gráfico o un resaltado.',
      },
      {
        q: '¿Cómo elegir sin ir a tientas?',
        a: 'Observando la página antes y después: un cursor pasa de una a otra en el mismo punto. Una intensidad fuerte sobre un escaneo ya limpio acentúa los contrastes innecesariamente y puede borrar un trazo de lápiz; una intensidad ligera sobre un escaneo gris y velado no bastará. El valor correcto se ve en dos intentos.',
      },
      {
        q: '¿El documento mejorado sigue siendo un PDF real?',
        a: 'Sí, con sus páginas, su orden y su formato original. En cambio, las páginas se reprocesan como imágenes: si su escaneo ya tenía una capa de texto procedente de un reconocimiento de caracteres, vuelva a pasarlo por el reconocimiento tras la mejora para que vuelva a ser localizable.',
      },
    ],
    pt: [
      {
        q: 'Como tirar a sombra da foto de um documento?',
        a: 'Solte a foto ou o PDF: a sombra é removida automaticamente. A ferramenta estima a cor do papel área por área e devolve cada uma ao branco, enquanto um ajuste comum de contraste escurece a parte sombreada. As fotos e os blocos de cor impressos na página são preservados. Um texto totalmente perdido no preto não pode ser recuperado.',
      },
      {
        q: 'A ferramenta endireita uma página torta?',
        a: 'Sim, até cerca de 15 graus, enquanto «Endireitar a página» estiver marcada. O ângulo é medido nas linhas de texto; se a medida for duvidosa, a página fica como está. A perspectiva de uma foto tirada em ângulo não é corrigida: fotografe a folha bem de cima.',
      },
      {
        q: 'Que renderizações a melhoria de digitalização do VellumPDF oferece?',
        a: 'Há três renderizações disponíveis: cor revitalizada, tons de cinza limpos, ou preto e branco por limiar automático. Uma pré-visualização antes/depois permite ajustar o resultado antes de gerar o PDF final.',
      },
      {
        q: 'O texto do PDF melhorado continua selecionável?',
        a: 'Não diretamente: o documento produzido é composto de imagens. Quando o resultado estiver pronto, o botão «Tornar o texto selecionável» o passa ao reconhecimento de texto (OCR), sem soltar o arquivo de novo e sempre no seu navegador; depois você poderá buscar e copiar o texto.',
      },
      {
        q: 'Esta ferramenta funciona sem enviar a digitalização à internet?',
        a: 'Sim, todo o processamento é feito no seu navegador, sem transmitir nenhuma página a um servidor. A ferramenta é gratuita, e um PDF protegido por senha precisa ser desbloqueado primeiro.',
      },
      {
        q: 'Que renderizações e intensidades são oferecidas?',
        a: 'Três renderizações — cor, cinza, preto e branco — e três intensidades: leve, normal, forte. O preto e branco em intensidade forte dá a página mais legível e mais leve para um texto fotocopiado; a renderização em cor em intensidade leve convém a um documento em que a cor traz informação, um gráfico ou um destaque.',
      },
      {
        q: 'Como escolher sem ficar tateando?',
        a: 'Observando a página antes e depois: um cursor passa de uma à outra no mesmo ponto. Uma intensidade forte em uma digitalização já limpa acentua os contrastes sem necessidade e pode apagar um traço de lápis; uma intensidade leve em uma digitalização cinza e embaçada não vai bastar. O valor certo aparece em duas tentativas.',
      },
      {
        q: 'O documento melhorado continua sendo um PDF de verdade?',
        a: 'Sim, com as suas páginas, a sua ordem e o seu formato original. Por outro lado, as páginas são reprocessadas como imagens: se a sua digitalização já tinha uma camada de texto vinda de um reconhecimento de caracteres, passe-a de novo pelo reconhecimento depois da melhoria para que volte a ser pesquisável.',
      },
    ],
    hi: [
      {
        q: 'दस्तावेज़ की फ़ोटो से छाया कैसे हटाएँ?',
        a: 'फ़ोटो या PDF छोड़ें: छाया अपने-आप हट जाती है। टूल काग़ज़ का रंग हिस्से-दर-हिस्से आँकता है और हर हिस्से को सफ़ेद करता है, जबकि सामान्य कंट्रास्ट सेटिंग अँधेरे हिस्से को और काला कर देती है। पृष्ठ पर छपी फ़ोटो और रंगीन हिस्से बने रहते हैं। पूरी तरह काले में डूबा टेक्स्ट वापस नहीं लाया जा सकता।',
      },
      {
        q: 'क्या टूल टेढ़े पृष्ठ को सीधा करता है?',
        a: 'हाँ, लगभग 15 डिग्री तक, जब तक “पृष्ठ सीधा करें” चुना रहे। कोण टेक्स्ट की पंक्तियों से नापा जाता है; नाप पक्की न हो तो पृष्ठ वैसा ही रहता है। तिरछे कोण से ली गई फ़ोटो का परिप्रेक्ष्य ठीक नहीं होता: फ़ोटो काग़ज़ के ठीक ऊपर से लें।',
      },
      {
        q: 'VellumPDF का स्कैन सुधार कौन-से रेंडर देता है?',
        a: 'तीन रेंडर उपलब्ध हैं: चमकाया हुआ रंग, साफ़ किए गए ग्रे के स्तर, या स्वचालित सीमा से श्वेत-श्याम। पहले/बाद का पूर्वावलोकन अंतिम PDF बनाने से पहले नतीजे को समायोजित करने देता है।',
      },
      {
        q: 'क्या सुधारी गई PDF का टेक्स्ट चुनने योग्य रहता है?',
        a: 'सीधे तौर पर नहीं: बना दस्तावेज़ इमेज से बनता है। नतीजा तैयार होने पर “टेक्स्ट को चुनने योग्य बनाएँ” बटन उसे टेक्स्ट पहचान (OCR) टूल में भेज देता है, फ़ाइल दोबारा छोड़े बिना और आपके ब्राउज़र में ही; फिर आप टेक्स्ट खोज और कॉपी कर सकते हैं।',
      },
      {
        q: 'क्या यह टूल स्कैन को इंटरनेट पर भेजे बिना काम करता है?',
        a: 'हाँ, पूरी प्रक्रिया आपके ब्राउज़र में होती है, किसी सर्वर को कोई पृष्ठ भेजे बिना। टूल मुफ़्त है और पासवर्ड से सुरक्षित PDF को पहले अनलॉक करना होगा।',
      },
      {
        q: 'कौन-से रेंडर और कौन-सी तीव्रताएँ दी जाती हैं?',
        a: 'तीन रेंडर — रंग, ग्रे, श्वेत-श्याम — और तीन तीव्रताएँ: हल्की, सामान्य, तेज़। फ़ोटोकॉपी किए टेक्स्ट के लिए तेज़ तीव्रता का श्वेत-श्याम सबसे पढ़ने लायक और सबसे हल्का पृष्ठ देता है; हल्की तीव्रता का रंग रेंडर ऐसे दस्तावेज़ के लिए ठीक है जहाँ रंग में जानकारी है, कोई ग्राफ़ या हाइलाइट।',
      },
      {
        q: 'बिना टटोले कैसे चुनें?',
        a: 'पृष्ठ को पहले और बाद में देखकर: एक स्लाइडर एक ही जगह पर दोनों के बीच बदलता है। पहले से साफ़ स्कैन पर तेज़ तीव्रता बेवजह कंट्रास्ट गहरा कर देती है और पेंसिल की रेखा मिटा सकती है; धूसर और धुँधले स्कैन पर हल्की तीव्रता काफ़ी नहीं होगी। सही मान दो कोशिशों में दिख जाता है।',
      },
      {
        q: 'क्या सुधरा दस्तावेज़ असली PDF ही रहता है?',
        a: 'हाँ, अपने पृष्ठों, क्रम और मूल आकार के साथ। फिर भी पृष्ठ इमेज के रूप में दोबारा संसाधित होते हैं: अगर आपके स्कैन में अक्षर पहचान से बनी टेक्स्ट परत पहले से थी तो सुधार के बाद उसे फिर पहचान से गुज़ारें ताकि वह दोबारा खोजने योग्य बने।',
      },
    ],
    ar: [
      {
        q: 'كيف أزيل الظل من صورة مستند؟',
        a: 'أفلت الصورة أو ملف PDF: يُزال الظل تلقائيًا. تقدّر الأداة لون الورق منطقةً بمنطقة وتعيد كل منطقة إلى البياض، بينما يزيد ضبط التباين المعتاد الجزء الداكن سوادًا. وتبقى الصور والمساحات الملوّنة المطبوعة على الصفحة كما هي. أما النص الغارق كليًا في السواد فلا يمكن استرجاعه.',
      },
      {
        q: 'هل تقوّم الأداة الصفحة المائلة؟',
        a: 'نعم، حتى 15 درجة تقريبًا، ما دام خيار «تقويم الصفحة» محددًا. تُقاس الزاوية على أسطر النص؛ وإذا كان القياس غير مؤكد تُترك الصفحة كما هي. ولا يُصحَّح منظور صورة التُقطت من زاوية جانبية: صوّر الورقة من فوقها مباشرة.',
      },
      {
        q: 'ما الأنماط التي يقدمها تحسين المسح الضوئي في VellumPDF؟',
        a: 'تتوفر ثلاثة أنماط: لون منعش، أو تدرجات رمادي منظَّفة، أو أبيض وأسود بعتبة تلقائية. وتتيح معاينة قبل/بعد ضبط النتيجة قبل إنشاء ملف PDF النهائي.',
      },
      {
        q: 'هل يبقى نص ملف PDF المحسَّن قابلًا للتحديد؟',
        a: 'ليس مباشرة: فالمستند الناتج مكوّن من صور. وعندما تجهز النتيجة ينقلها زر «جعل النص قابلًا للتحديد» إلى أداة التعرّف على النص (OCR)، دون إفلات الملف من جديد وداخل متصفحك دائمًا؛ وعندها يمكنك البحث في النص ونسخه.',
      },
      {
        q: 'هل تعمل هذه الأداة دون إرسال المسح الضوئي عبر الإنترنت؟',
        a: 'نعم، تجري المعالجة كلها داخل متصفحك، دون إرسال أي صفحة إلى خادم. والأداة مجانية ويجب أولًا إزالة الحماية عن ملف PDF المحمي بكلمة مرور.',
      },
      {
        q: 'ما الأنماط والشدّات المقترحة؟',
        a: 'ثلاثة أنماط — ملوّن ورمادي وأبيض وأسود — وثلاث شدّات: خفيفة وعادية وقوية. ويعطي الأبيض والأسود بالشدة القوية الصفحة الأوضح والأخف لنص مصوَّر؛ ويناسب النمط الملوّن بالشدة الخفيفة مستندًا يحمل فيه اللون معلومة، كرسم بياني أو تظليل.',
      },
      {
        q: 'كيف أختار دون تجريب متكرر؟',
        a: 'بالنظر إلى الصفحة قبل وبعد: ينتقل مؤشر منزلق بين الاثنين في الموضع نفسه. فالشدة القوية على مسح ضوئي نظيف أصلًا تعمّق التباينات بلا داعٍ وقد تمحو خط قلم رصاص؛ والشدة الخفيفة على مسح رمادي مغبّش لن تكفي. وتظهر القيمة الصحيحة في تجربتين.',
      },
      {
        q: 'هل يبقى المستند المحسَّن ملف PDF حقيقيًا؟',
        a: 'نعم، بصفحاته وترتيبه ومقاسه الأصلي. لكن الصفحات تُعاد معالجتها كصور: فإذا كان مسحك يحمل أصلًا طبقة نص ناتجة عن تعرّف على الحروف، فأعد تمريره على التعرّف بعد التحسين ليعود قابلًا للبحث.',
      },
    ],
    th: [
      {
        q: 'ลบเงาออกจากรูปถ่ายเอกสารได้อย่างไร',
        a: 'วางรูปหรือ PDF แล้วเงาจะถูกลบโดยอัตโนมัติ เครื่องมือประเมินสีกระดาษทีละบริเวณและปรับแต่ละบริเวณให้ขาว ขณะที่การปรับคอนทราสต์ทั่วไปทำให้ส่วนมืดดำลงอีก รูปภาพและพื้นที่สีที่พิมพ์อยู่บนหน้ายังคงเดิม ข้อความที่จมอยู่ในสีดำทั้งหมดกู้คืนไม่ได้',
      },
      {
        q: 'เครื่องมือนี้ปรับหน้าที่เอียงให้ตรงหรือไม่',
        a: 'ใช่ ได้ประมาณ 15 องศา ตราบใดที่เลือก “ปรับหน้าให้ตรง” ไว้ มุมวัดจากบรรทัดข้อความ หากวัดได้ไม่แน่ชัด หน้าจะคงเดิม ส่วนมุมมองที่บิดเบี้ยวของรูปที่ถ่ายจากด้านข้างจะไม่ถูกแก้ ให้ถ่ายจากเหนือกระดาษตรง ๆ',
      },
      {
        q: 'การปรับปรุงภาพสแกนของ VellumPDF มีการแสดงผลแบบใดบ้าง',
        a: 'มีสามแบบ สีที่สดขึ้น ระดับสีเทาที่ทำความสะอาดแล้ว หรือขาวดำด้วยค่าเกณฑ์อัตโนมัติ ตัวอย่างก่อนและหลังช่วยให้ปรับผลลัพธ์ก่อนสร้าง PDF สุดท้าย',
      },
      {
        q: 'ข้อความของ PDF ที่ปรับปรุงแล้วยังเลือกได้หรือไม่',
        a: 'ไม่ได้โดยตรง เพราะเอกสารที่สร้างประกอบด้วยรูปภาพ เมื่อผลลัพธ์พร้อม ปุ่ม “ทำให้เลือกข้อความได้” จะส่งต่อไปยังเครื่องมือรู้จำข้อความ (OCR) โดยไม่ต้องวางไฟล์ใหม่และยังอยู่ในเบราว์เซอร์ของคุณ จากนั้นจึงค้นหาและคัดลอกข้อความได้',
      },
      {
        q: 'เครื่องมือนี้ทำงานโดยไม่ส่งภาพสแกนผ่านอินเทอร์เน็ตหรือไม่',
        a: 'ใช่ การประมวลผลทั้งหมดทำในเบราว์เซอร์ของคุณ โดยไม่ส่งหน้าใดไปยังเซิร์ฟเวอร์ เครื่องมือฟรี และ PDF ที่ป้องกันด้วยรหัสผ่านต้องปลดล็อกก่อน',
      },
      {
        q: 'มีการแสดงผลและระดับความเข้มแบบใดให้เลือก',
        a: 'สามการแสดงผล คือ สี เทา ขาวดำ และสามระดับความเข้ม คือ เบา ปกติ แรง ขาวดำที่ความเข้มแรงให้หน้าที่อ่านง่ายและเบาที่สุดสำหรับข้อความที่ถ่ายเอกสาร การแสดงผลสีที่ความเข้มเบาเหมาะกับเอกสารที่สีมีข้อมูล เช่น กราฟหรือไฮไลต์',
      },
      {
        q: 'เลือกอย่างไรโดยไม่ต้องลองผิดลองถูก',
        a: 'โดยดูหน้าก่อนและหลัง แถบเลื่อนสลับระหว่างทั้งสองที่ตำแหน่งเดียวกัน ความเข้มแรงกับภาพสแกนที่สะอาดอยู่แล้วทำให้คอนทราสต์เข้มโดยไม่จำเป็นและอาจลบเส้นดินสอได้ ความเข้มเบากับภาพสแกนที่เทาและมัวจะไม่พอ ค่าที่เหมาะสมเห็นได้ในสองครั้งที่ลอง',
      },
      {
        q: 'เอกสารที่ปรับปรุงแล้วยังเป็น PDF จริงหรือไม่',
        a: 'ใช่ พร้อมหน้า ลำดับ และขนาดเดิม แต่หน้าถูกประมวลผลใหม่เป็นรูปภาพ หากภาพสแกนของคุณมีชั้นข้อความจากการรู้จำอักขระอยู่แล้ว ให้นำไปผ่านการรู้จำอีกครั้งหลังการปรับปรุง เพื่อให้ค้นหาได้อีก',
      },
    ],
    ja: [
      {
        q: '書類の写真から、影を消すにはどうすればよいですか？',
        a: '写真またはPDFをドロップすると、影は自動的に消えます。ツールは、紙の色を区域ごとに推定し、それぞれを白に戻します。通常のコントラスト調整では、暗い部分がさらに黒くなってしまいます。ページに印刷された写真や色の面は、そのまま残ります。真っ黒に埋もれた文字は、復元できません。',
      },
      {
        q: '傾いたページを、まっすぐに直せますか？',
        a: 'はい。「ページの傾きを直す」がオンであれば、およそ15度まで直します。角度は文字の行から測り、測定が不確かなときは、ページをそのままにします。斜めから撮った写真の遠近のゆがみは、直しません。紙の真上から撮影してください。',
      },
      {
        q: 'VellumPDFのスキャン補正には、どんな仕上がりがありますか？',
        a: '3つの仕上がりがあります。色を鮮やかにしたカラー、きれいなグレースケール、自動のしきい値による白黒です。補正前と補正後のプレビューで、最終的なPDFを作る前に、結果を調整できます。',
      },
      {
        q: '補正したPDFのテキストは、選択できるままですか？',
        a: 'そのままでは、選択できません。作成される書類は、画像で構成されているからです。結果ができたら、「テキストを選択できるようにする」のボタンが、文字認識（OCR）のツールに渡します。ファイルをもう一度ドロップする必要はなく、処理はブラウザー内のままです。そのあとで、テキストの検索とコピーができます。',
      },
      {
        q: 'このツールは、スキャンをインターネットに送らずに動きますか？',
        a: 'はい。処理はすべてお使いのブラウザー内で行われ、どのページもサーバーに送信されません。ツールは無料です。パスワードで保護されたPDFは、先にロックを解除する必要があります。',
      },
      {
        q: 'どんな仕上がりと強さが用意されていますか？',
        a: '3つの仕上がり（カラー、グレー、白黒）と、3つの強さ（弱、標準、強）です。強さが「強」の白黒は、コピーしたテキストに対して、いちばん読みやすく、軽いページになります。強さが「弱」のカラーは、色が情報を持つドキュメント（グラフや強調）に向いています。',
      },
      {
        q: '手探りにならずに、どう選べばよいですか？',
        a: 'ページの補正前と補正後を見てください。スライダーで、同じ場所のまま2つを切り替えられます。すでにきれいなスキャンに強さ「強」を使うと、コントラストが必要以上に強調され、鉛筆の線を消すことがあります。灰色でぼやけたスキャンに強さ「弱」では、足りません。適切な値は、2回の試行でわかります。',
      },
      {
        q: '補正したドキュメントは、本物のPDFのままですか？',
        a: 'はい。ページも、その順序も、元の用紙サイズも、そのままです。一方、ページは、画像として処理し直されます。スキャンに、文字認識から得たテキストレイヤーがすでにあった場合は、補正のあとで、もう一度認識に通して、再び検索できるようにしてください。',
      },
    ],
    uk: [
      {
        q: 'Як прибрати тінь із фото документа?',
        a: 'Додайте фото або PDF: тінь зникає автоматично. Інструмент оцінює колір паперу ділянка за ділянкою й повертає кожну до білого, тоді як звичайне налаштування контрасту робить темну частину ще чорнішою. Надруковані на сторінці фото й кольорові блоки зберігаються. Текст, що повністю потонув у чорному, відновити неможливо.',
      },
      {
        q: 'Чи вирівнює інструмент перекошену сторінку?',
        a: 'Так, приблизно до 15 градусів, доки позначено «Вирівняти сторінку». Кут вимірюється за рядками тексту; якщо вимір сумнівний, сторінка залишається як є. Перспектива фото, зробленого під кутом, не виправляється: фотографуйте аркуш точно згори.',
      },
      {
        q: 'Як покращити якість PDF зі сканом?',
        a: 'Додайте файл, виберіть вигляд та інтенсивність, порівняйте сторінку до й після, а тоді створіть PDF. Інструмент освітлює тло, підсилює контраст і, за потреби, чіткість тексту. Він не відновлює деталей, яких немає у скані: якщо літери зовсім нечитабельні, краще відсканувати сторінку ще раз.',
      },
      {
        q: 'Які вигляди пропонує покращення скану у VellumPDF?',
        a: 'Доступні три вигляди: пожвавлений колір, очищені відтінки сірого або чорно-біле зображення за автоматичним порогом. Попередній перегляд «до/після» дає змогу налаштувати результат перед створенням остаточного PDF.',
      },
      {
        q: 'Чи текст покращеного PDF залишається придатним для виділення?',
        a: 'Не одразу: створений документ складається із зображень. Коли результат готовий, кнопка «Зробити текст придатним для виділення» передає його інструменту розпізнавання тексту (OCR) без повторного додавання файлу й так само у Вашому браузері; після цього можна шукати й копіювати текст.',
      },
      {
        q: 'Чи цей інструмент працює, не надсилаючи скан в інтернет?',
        a: 'Так, уся обробка відбувається у Вашому браузері, без передавання сторінок на сервер. Інструмент безкоштовний, а PDF, захищений паролем, треба спершу розблокувати.',
      },
      {
        q: 'Які вигляди й інтенсивності пропонуються?',
        a: 'Три вигляди (колір, сірий, чорно-біле) і три інтенсивності: легка, нормальна, сильна. Чорно-біле з сильною інтенсивністю дає найчитабельнішу й найлегшу сторінку для ксерокопійованого тексту; колірний вигляд із легкою інтенсивністю підходить для документа, де колір несе інформацію, наприклад графіка чи виділення.',
      },
      {
        q: 'Як обрати без спроб і помилок?',
        a: 'Дивлячись на сторінку до й після: повзунок перемикає між ними в тому самому місці. Сильна інтенсивність на вже чистому скані без потреби поглиблює контрасти й може стерти олівцевий штрих; легка інтенсивність на сірому, затуманеному скані буде недостатньою. Потрібне значення видно за дві спроби.',
      },
      {
        q: 'Чи покращений документ залишається справжнім PDF?',
        a: 'Так, зі своїми сторінками, порядком і початковим форматом. Натомість сторінки обробляються заново як зображення: якщо Ваш скан уже мав текстовий шар від розпізнавання символів, пропустіть його через розпізнавання знову після покращення, щоб він став придатним для пошуку.',
      },
    ],
    ko: [
      {
        q: '문서 사진에서 그림자를 어떻게 없애나요?',
        a: '사진이나 PDF를 놓으면 그림자가 자동으로 제거됩니다. 이 도구는 종이 색을 구역별로 추정해 각 구역을 흰색으로 되돌립니다. 반면 일반적인 대비 조정은 어두운 부분을 더 검게 만듭니다. 페이지에 인쇄된 사진과 색상 면은 그대로 유지됩니다. 완전히 검게 묻힌 글자는 되살릴 수 없습니다.',
      },
      {
        q: '기울어진 페이지도 바로잡아 주나요?',
        a: '네, 「페이지 바로잡기」가 선택되어 있으면 약 15도까지 바로잡습니다. 각도는 글줄을 기준으로 측정하며, 측정이 불확실하면 페이지를 그대로 둡니다. 비스듬히 찍은 사진의 원근 왜곡은 고치지 않으므로, 종이 바로 위에서 촬영하세요.',
      },
      {
        q: 'VellumPDF의 스캔 개선은 어떤 표현 방식을 제공하나요?',
        a: '세 가지 표현을 사용할 수 있습니다: 생기를 되찾은 컬러, 깔끔하게 정리된 회색조, 자동 임계값을 적용한 흑백입니다. 이전/이후 미리보기로 최종 PDF를 만들기 전에 결과를 조정할 수 있습니다.',
      },
      {
        q: '개선된 PDF의 텍스트는 계속 선택할 수 있나요?',
        a: '바로 선택할 수는 없습니다. 만들어진 문서가 이미지로 이루어져 있기 때문입니다. 결과가 준비되면 「텍스트를 선택할 수 있게 만들기」 버튼이 파일을 다시 놓을 필요 없이, 브라우저 안에서 그대로 문자 인식(OCR) 도구로 넘겨 줍니다. 그 뒤에는 텍스트를 검색하고 복사할 수 있습니다.',
      },
      {
        q: '이 도구는 스캔본을 인터넷으로 보내지 않고 작동하나요?',
        a: '네, 모든 처리는 브라우저에서 이루어지며 어떤 페이지도 서버로 전송되지 않습니다. 도구는 무료이며, 비밀번호로 보호된 PDF는 먼저 잠금을 해제해야 합니다.',
      },
      {
        q: '어떤 표현 방식과 강도를 제공하나요?',
        a: '컬러, 회색, 흑백의 세 가지 표현과 약하게, 보통, 강하게의 세 가지 강도입니다. 강하게 설정한 흑백은 복사한 텍스트에서 가장 읽기 쉽고 가벼운 페이지를 만듭니다. 약하게 설정한 컬러는 색에 정보가 담긴 문서, 즉 그래프나 강조 표시에 알맞습니다.',
      },
      {
        q: '더듬거리지 않고 어떻게 선택하나요?',
        a: '페이지의 보정 전과 후를 보세요. 슬라이더가 같은 위치에서 둘을 오갑니다. 이미 깨끗한 스캔본에 강한 강도를 쓰면 대비가 쓸데없이 강조되어 연필 선이 지워질 수 있고, 회색빛에 흐릿한 스캔본에 약한 강도를 쓰면 충분하지 않습니다. 알맞은 값은 두 번 시도하면 나타납니다.',
      },
      {
        q: '개선된 문서는 여전히 진짜 PDF인가요?',
        a: '네, 페이지, 순서, 원래 크기가 그대로입니다. 다만 페이지는 이미지로 다시 처리됩니다. 스캔본에 문자 인식에서 나온 텍스트 레이어가 이미 있었다면, 개선한 뒤에 다시 인식 처리를 하여 검색할 수 있게 되돌리세요.',
      },
    ],
    ru: [
      {
        q: 'Как убрать тень с фото документа?',
        a: 'Перетащите фото или PDF: тень убирается автоматически. Инструмент оценивает цвет бумаги участок за участком и возвращает каждый к белому, тогда как обычная настройка контраста делает тёмную часть ещё чернее. Напечатанные на странице фотографии и цветные блоки сохраняются. Текст, полностью утонувший в чёрном, восстановить нельзя.',
      },
      {
        q: 'Выравнивает ли инструмент перекошенную страницу?',
        a: 'Да, примерно до 15 градусов, пока отмечено «Выровнять страницу». Угол измеряется по строкам текста; если измерение сомнительно, страница остаётся как есть. Перспектива фото, снятого под углом, не исправляется: снимайте лист строго сверху.',
      },
      {
        q: 'Какие виды предлагает улучшение скана в VellumPDF?',
        a: 'Доступны три вида: оживлённые цвета, очищенные оттенки серого или чёрно-белый по автоматическому порогу. Предварительный просмотр «до/после» позволяет настроить результат перед созданием итогового PDF.',
      },
      {
        q: 'Остаётся ли текст в улучшенном PDF выделяемым?',
        a: 'Не сразу: созданный документ состоит из изображений. Когда результат готов, кнопка «Сделать текст выделяемым» передаёт его инструменту распознавания текста (OCR) — без повторного добавления файла и по-прежнему в вашем браузере; после этого текст можно искать и копировать.',
      },
      {
        q: 'Работает ли этот инструмент без отправки скана в интернет?',
        a: 'Да, вся обработка происходит в вашем браузере, без передачи страниц на сервер. Инструмент бесплатный, а PDF, защищённый паролем, сначала нужно разблокировать.',
      },
      {
        q: 'Какие виды и какие интенсивности предлагаются?',
        a: 'Три вида — цветной, серый, чёрно-белый — и три интенсивности: слабая, обычная, сильная. Чёрно-белый при сильной интенсивности даёт самую читаемую и самую лёгкую страницу для фотокопированного текста; цветной вид при слабой интенсивности подходит для документа, где цвет несёт информацию, — диаграммы или выделения.',
      },
      {
        q: 'Как выбрать, не действуя наугад?',
        a: 'Глядя на страницу до и после: ползунок переключает между ними в одном и том же месте. Сильная интенсивность на уже чистом скане без нужды углубляет контрасты и может стереть карандашную линию; слабая интенсивность на сером, затуманенном скане не справится. Правильное значение видно за две попытки.',
      },
      {
        q: 'Остаётся ли улучшенный документ настоящим PDF?',
        a: 'Да, со своими страницами, порядком и исходным форматом. Однако страницы обрабатываются заново как изображения: если у вашего скана уже был текстовый слой после распознавания символов, снова пропустите его через распознавание после улучшения, чтобы по нему опять можно было искать.',
      },
    ],
    zh: [
      {
        q: '怎样去除文档照片上的阴影？',
        a: '放入照片或 PDF，阴影会自动去除。工具会逐个区域估算纸张的颜色，并把每个区域恢复为白色；而普通的对比度调整，只会让暗处变得更黑。页面上印刷的照片和色块会保留。完全淹没在黑色中的文字，无法恢复。',
      },
      {
        q: '这个工具能摆正歪斜的页面吗？',
        a: '可以，只要勾选“摆正页面”，最多可校正约 15 度。角度根据文字行测量；如果测量结果不可靠，页面会保持原样。斜着拍摄造成的透视变形不会校正：请从纸张正上方拍摄。',
      },
      {
        q: 'VellumPDF 的扫描优化提供哪些效果？',
        a: '提供三种效果：鲜艳的彩色、清理过的灰度，或自动阈值的黑白。前后对比的预览，让您可以在生成最终 PDF 之前调整结果。',
      },
      {
        q: '优化后的 PDF，文字还能被选中吗？',
        a: '不能直接选中：生成的文档由图像组成。结果准备好后，点击“让文字可以选中”按钮，文档就会交给文字识别（OCR）工具，无需重新放入文件，处理仍在您的浏览器中进行；之后就可以搜索和复制文字了。',
      },
      {
        q: '这个工具无需把扫描件发送到互联网就能使用吗？',
        a: '是的，全部处理都在您的浏览器中进行，不会向服务器传输任何一页。这个工具免费，受密码保护的 PDF，必须先解除密码。',
      },
      {
        q: '提供哪些效果和强度？',
        a: '三种效果——彩色、灰度、黑白——和三种强度：轻、中、强。对于影印的文字，强度为“强”的黑白，得到的页面最清晰、体积也最小；强度为“轻”的彩色，适合颜色承载着信息的文档，例如图表或高亮。',
      },
      {
        q: '怎样不靠反复试验就能选对？',
        a: '看一看处理前后的页面：滑块可以在同一位置切换两者。对于本来就很干净的扫描件，选择“强”的强度，会无谓地加重对比，甚至可能抹掉一笔铅笔痕迹；而对于发灰、蒙雾的扫描件，选择“轻”的强度则不够。合适的值，试两次就能看出来。',
      },
      {
        q: '优化后的文档，还是真正的 PDF 吗？',
        a: '是的，保留其页面、顺序和原有的尺寸。不过，页面会被重新处理为图像：如果您的扫描件原来带有字符识别得来的文字层，请在优化之后，把它重新交给识别处理，使它重新可以搜索。',
      },
    ],
    pl: [
      {
        q: 'Jak usunąć cień ze zdjęcia dokumentu?',
        a: 'Upuść zdjęcie lub plik PDF: cień zostanie usunięty automatycznie. Narzędzie szacuje kolor papieru obszar po obszarze i przywraca każdemu biel, podczas gdy zwykła regulacja kontrastu jeszcze bardziej zaczernia ciemną część. Wydrukowane na stronie zdjęcia i kolorowe pola zostają zachowane. Tekstu całkowicie zatopionego w czerni nie da się odzyskać.',
      },
      {
        q: 'Czy narzędzie prostuje krzywą stronę?',
        a: 'Tak, do około 15 stopni, dopóki zaznaczona jest opcja „Wyprostuj stronę”. Kąt jest mierzony na wierszach tekstu; gdy pomiar jest niepewny, strona pozostaje bez zmian. Perspektywa zdjęcia zrobionego pod kątem nie jest korygowana: fotografuj kartkę dokładnie z góry.',
      },
      {
        q: 'Jakie renderowania oferuje poprawa jakości skanu w VellumPDF?',
        a: 'Dostępne są trzy renderowania: ożywiony kolor, oczyszczona skala szarości albo czerń i biel przez automatyczny próg. Podgląd przed/po pozwala dostosować wynik przed utworzeniem końcowego pliku PDF.',
      },
      {
        q: 'Czy tekst poprawionego pliku PDF pozostaje zaznaczalny?',
        a: 'Nie od razu: utworzony dokument składa się z obrazów. Gdy wynik jest gotowy, przycisk „Umożliw zaznaczanie tekstu” przekazuje go do narzędzia rozpoznawania tekstu (OCR), bez ponownego upuszczania pliku i nadal w Twojej przeglądarce; potem możesz wyszukiwać i kopiować tekst.',
      },
      {
        q: 'Czy to narzędzie działa bez wysyłania skanu do internetu?',
        a: 'Tak, całe przetwarzanie odbywa się w Twojej przeglądarce, bez przekazywania żadnej strony na serwer. Narzędzie jest darmowe, a plik PDF zabezpieczony hasłem trzeba najpierw odblokować.',
      },
      {
        q: 'Jakie renderowania i intensywności są oferowane?',
        a: 'Trzy renderowania — kolor, szarość, czerń i biel — oraz trzy intensywności: lekka, normalna, mocna. Czerń i biel w mocnej intensywności daje stronę najbardziej czytelną i najlżejszą dla skopiowanego tekstu; renderowanie w kolorze przy lekkiej intensywności pasuje do dokumentu, w którym kolor niesie informację, wykresu albo wyróżnienia.',
      },
      {
        q: 'Jak wybrać, nie próbując na ślepo?',
        a: 'Obserwując stronę przed i po: suwak przełącza między nimi w tym samym miejscu. Mocna intensywność na już czystym skanie niepotrzebnie wzmacnia kontrasty i może wymazać ślad ołówka; lekka intensywność na szarym i zamazanym skanie nie wystarczy. Właściwa wartość znajduje się przy drugiej próbie.',
      },
      {
        q: 'Czy poprawiony dokument nadal jest prawdziwym plikiem PDF?',
        a: 'Tak, ze swoimi stronami, ich kolejnością i oryginalnym formatem. Z drugiej strony strony są ponownie przetwarzane jako obrazy: jeśli Twój skan miał już warstwę tekstu z rozpoznawania znaków, przepuść go ponownie przez rozpoznawanie po poprawie, aby znów stał się przeszukiwalny.',
      },
    ],
    tr: [
      {
        q: 'Bir belge fotoğrafındaki gölge nasıl silinir?',
        a: 'Fotoğrafı veya PDF’i bırakın: gölge otomatik olarak silinir. Araç, kâğıdın rengini bölge bölge tahmin eder ve her bölgeyi beyaza döndürür; sıradan bir kontrast ayarı ise karanlık kısmı daha da karartır. Sayfaya basılı fotoğraflar ve renkli alanlar korunur. Tamamen siyahta kaybolmuş metin geri getirilemez.',
      },
      {
        q: 'Araç eğri bir sayfayı düzeltir mi?',
        a: 'Evet, «Sayfayı düzelt» işaretli kaldığı sürece yaklaşık 15 dereceye kadar. Açı metin satırlarından ölçülür; ölçüm kesin değilse sayfa olduğu gibi bırakılır. Yandan çekilmiş bir fotoğrafın perspektifi düzeltilmez: kâğıdı tam üstten çekin.',
      },
      {
        q: 'VellumPDF’in tarama iyileştirmesi hangi görselleştirmeleri sunar?',
        a: 'Üç görselleştirme mevcuttur: canlandırılmış renk, temiz gri tonlar, veya otomatik eşiklemeyle siyah beyaz. Nihai PDF’i oluşturmadan önce sonucu ayarlamak için bir öncesi/sonrası önizlemesi kullanılabilir.',
      },
      {
        q: 'İyileştirilmiş PDF’in metni seçilebilir kalıyor mu?',
        a: 'Doğrudan değil: üretilen belge görsellerden oluşur. Sonuç hazır olduğunda «Metni seçilebilir yap» düğmesi, dosyayı yeniden bırakmanız gerekmeden ve yine tarayıcınızda, belgeyi metin tanıma (OCR) aracına aktarır; ardından metni arayabilir ve kopyalayabilirsiniz.',
      },
      {
        q: 'Bu araç taramayı internete göndermeden çalışıyor mu?',
        a: 'Evet, tüm işlem tarayıcınızda yapılır, hiçbir sayfayı bir sunucuya iletmeden. Araç ücretsizdir, ve parola korumalı bir PDF önce kilidinin açılması gerekir.',
      },
      {
        q: 'Hangi görselleştirmeler ve yoğunluklar sunuluyor?',
        a: 'Üç görselleştirme — renkli, gri, siyah beyaz — ve üç yoğunluk: hafif, normal, güçlü. Güçlü yoğunlukta siyah beyaz, fotokopilenmiş bir metin için sayfayı daha okunaklı ve daha hafif yapar; hafif yoğunlukta renkli görselleştirme, rengin bilgi taşıdığı, bir grafik veya bir vurgu içeren bir belgeye uygundur.',
      },
      {
        q: 'Denemeden nasıl doğru seçim yapılır?',
        a: 'Sayfayı öncesi ve sonrasıyla gözlemleyerek: bir kaydırıcı aynı noktada ikisi arasında geçiş yapar. Zaten temiz bir taramada güçlü bir yoğunluk kontrastları gereksiz yere vurgular ve bir kalem izini silebilir; gri ve bulanık bir taramada hafif bir yoğunluk yeterli olmayacaktır. Doğru değer iki denemede ortaya çıkar.',
      },
      {
        q: 'İyileştirilmiş belge gerçek bir PDF olarak mı kalıyor?',
        a: 'Evet, sayfalarıyla, sırasıyla ve orijinal biçimiyle. Öte yandan, sayfalar görseller olarak yeniden işlenir: taramanızda zaten bir karakter tanımadan gelen bir metin katmanı varsa, yeniden aranabilir olması için iyileştirmeden sonra tekrar tanımadan geçirin.',
      },
    ],
    id: [
      {
        q: 'Bagaimana cara menghilangkan bayangan pada foto dokumen?',
        a: 'Letakkan foto atau PDF: bayangan dihapus secara otomatis. Alat ini memperkirakan warna kertas bagian demi bagian dan mengembalikan masing-masing menjadi putih, sedangkan pengaturan kontras biasa justru menghitamkan bagian yang gelap. Foto dan bidang warna yang tercetak di halaman tetap dipertahankan. Teks yang sepenuhnya tenggelam dalam hitam tidak dapat dipulihkan.',
      },
      {
        q: 'Apakah alat ini meluruskan halaman yang miring?',
        a: 'Ya, hingga sekitar 15 derajat, selama «Luruskan halaman» tetap dicentang. Sudutnya diukur dari baris teks; jika pengukurannya meragukan, halaman dibiarkan apa adanya. Perspektif foto yang diambil dari samping tidak dikoreksi: potretlah lembaran tepat dari atas.',
      },
      {
        q: 'Rendering apa saja yang ditawarkan peningkatan hasil pindai VellumPDF?',
        a: 'Tiga rendering tersedia: warna yang dipertajam, skala abu-abu yang dibersihkan, atau hitam putih dengan ambang otomatis. Pratinjau sebelum/sesudah memungkinkan Anda menyesuaikan hasil sebelum menghasilkan PDF akhir.',
      },
      {
        q: 'Apakah teks PDF yang ditingkatkan tetap dapat dipilih?',
        a: 'Tidak secara langsung: dokumen yang dihasilkan terdiri dari gambar. Setelah hasilnya siap, tombol «Jadikan teks dapat dipilih» meneruskannya ke alat pengenalan teks (OCR), tanpa meletakkan berkas lagi dan tetap di peramban Anda; setelah itu Anda dapat mencari dan menyalin teks.',
      },
      {
        q: 'Apakah alat ini berfungsi tanpa mengirim hasil pindai ke internet?',
        a: 'Ya, seluruh pemrosesan dilakukan di peramban Anda, tanpa mengirim halaman ke server. Alat ini gratis dan PDF yang dilindungi kata sandi harus dibuka kuncinya terlebih dahulu.',
      },
      {
        q: 'Rendering dan intensitas apa saja yang ditawarkan?',
        a: 'Tiga rendering — warna, abu-abu, hitam putih — dan tiga intensitas: ringan, normal, kuat. Hitam putih dengan intensitas kuat menghasilkan halaman yang paling mudah dibaca dan paling ringan untuk teks fotokopi; rendering warna dengan intensitas ringan cocok untuk dokumen yang warnanya membawa informasi, seperti grafik atau sorotan.',
      },
      {
        q: 'Bagaimana cara memilih tanpa coba-coba?',
        a: 'Dengan melihat halaman sebelum dan sesudah: sebuah penggeser berpindah di antara keduanya pada titik yang sama. Intensitas kuat pada hasil pindai yang sudah bersih memperdalam kontras secara tidak perlu dan dapat menghapus goresan pensil; intensitas ringan pada hasil pindai yang buram dan abu-abu tidak akan cukup. Nilai yang tepat terlihat dalam dua kali percobaan.',
      },
      {
        q: 'Apakah dokumen yang ditingkatkan tetap PDF sungguhan?',
        a: 'Ya, dengan halaman, urutan, dan format aslinya. Namun halaman diproses ulang menjadi gambar: jika hasil pindai Anda sudah memiliki lapisan teks dari pengenalan karakter sebelumnya, jalankan kembali melalui pengenalan setelah peningkatan agar dapat dicari lagi.',
      },
    ],
    nl: [
      {
        q: 'Hoe haal ik de schaduw weg van een foto van een document?',
        a: 'Sleep de foto of de PDF naar de pagina: de schaduw verdwijnt automatisch. De tool schat de kleur van het papier zone per zone en brengt elke zone terug naar wit, terwijl een gewone contrastinstelling het donkere deel juist zwarter maakt. Foto’s en kleurvlakken die op de pagina zijn gedrukt, blijven behouden. Tekst die volledig in het zwart is verdwenen, is niet terug te halen.',
      },
      {
        q: 'Zet de tool een scheve pagina recht?',
        a: 'Ja, tot ongeveer 15 graden, zolang «Pagina rechtzetten» aangevinkt blijft. De hoek wordt gemeten aan de tekstregels; is de meting twijfelachtig, dan blijft de pagina zoals ze is. Het perspectief van een foto die schuin is genomen, wordt niet gecorrigeerd: fotografeer het vel recht van boven.',
      },
      {
        q: 'Welke weergaven biedt de scanverbetering van VellumPDF?',
        a: 'Er zijn drie weergaven beschikbaar: verlevendigde kleur, opgeschoonde grijstinten, of zwart-wit via automatische drempelwaarde. Een voor/na-voorvertoning laat u het resultaat aanpassen voordat de definitieve pdf wordt gegenereerd.',
      },
      {
        q: 'Blijft de tekst van de verbeterde pdf selecteerbaar?',
        a: 'Niet rechtstreeks: het gemaakte document bestaat uit afbeeldingen. Zodra het resultaat klaar is, geeft de knop «Tekst selecteerbaar maken» het door aan de tekstherkenning (OCR), zonder het bestand opnieuw te slepen en nog steeds in uw browser; daarna kunt u de tekst doorzoeken en kopiëren.',
      },
      {
        q: 'Werkt deze tool zonder de scan naar internet te sturen?',
        a: 'Ja, alle verwerking gebeurt in uw browser, zonder ook maar één pagina naar een server te sturen. De tool is gratis, en een met een wachtwoord beveiligde pdf moet eerst worden ontgrendeld.',
      },
      {
        q: 'Welke weergaven en intensiteiten worden aangeboden?',
        a: 'Drie weergaven — kleur, grijs, zwart-wit — en drie intensiteiten: licht, normaal, sterk. Zwart-wit met sterke intensiteit geeft de meest leesbare en lichtste pagina voor een gefotokopieerde tekst; de kleurweergave met lichte intensiteit is geschikt voor een document waarin kleur informatie overbrengt, zoals een grafiek of een markering.',
      },
      {
        q: 'Hoe kies ik zonder te hoeven proberen?',
        a: 'Door de pagina voor en na te bekijken: een schuifregelaar wisselt op dezelfde plek tussen beide. Een sterke intensiteit op een al schone scan versterkt de contrasten onnodig en kan een potloodlijntje laten verdwijnen; een lichte intensiteit op een grijze, wazige scan zal niet volstaan. De juiste waarde vindt u meestal binnen twee pogingen.',
      },
      {
        q: 'Blijft het verbeterde document een echte pdf?',
        a: 'Ja, met zijn pagina’s, zijn volgorde en zijn oorspronkelijke formaat. De pagina’s worden echter opnieuw verwerkt als afbeeldingen: als uw scan al een tekstlaag had uit een eerdere tekstherkenning, laat deze dan na de verbetering opnieuw door de tekstherkenning lopen zodat hij weer doorzoekbaar wordt.',
      },
    ],
    vi: [
      {
        q: 'Làm thế nào để xóa bóng trên ảnh chụp tài liệu?',
        a: 'Hãy thả ảnh hoặc PDF vào: bóng được xóa tự động. Công cụ ước tính màu giấy theo từng vùng và đưa mỗi vùng về màu trắng, trong khi cách chỉnh tương phản thông thường lại làm phần tối đen thêm. Ảnh và mảng màu in trên trang được giữ lại. Chữ đã chìm hẳn trong màu đen thì không thể khôi phục.',
      },
      {
        q: 'Công cụ có làm thẳng trang bị nghiêng không?',
        a: 'Có, đến khoảng 15 độ, miễn là «Làm thẳng trang» vẫn được đánh dấu. Góc nghiêng được đo trên các dòng chữ; nếu phép đo không chắc chắn, trang được giữ nguyên. Phối cảnh của ảnh chụp xiên không được sửa: hãy chụp từ ngay phía trên tờ giấy.',
      },
      {
        q: 'Công cụ cải thiện bản quét của VellumPDF cung cấp những kiểu hiển thị nào?',
        a: 'Có ba kiểu hiển thị: màu được làm sống động lại, thang độ xám đã được làm sạch, hoặc đen trắng theo ngưỡng tự động. Bản xem trước trước/sau cho phép điều chỉnh kết quả trước khi tạo PDF cuối cùng.',
      },
      {
        q: 'Văn bản của PDF đã được cải thiện có còn chọn được không?',
        a: 'Không trực tiếp: tài liệu tạo ra gồm toàn hình ảnh. Khi kết quả đã sẵn sàng, nút «Làm cho văn bản chọn được» chuyển nó sang công cụ nhận dạng văn bản (OCR), không cần thả lại tệp và vẫn ngay trong trình duyệt của bạn; sau đó bạn có thể tìm kiếm và sao chép văn bản.',
      },
      {
        q: 'Công cụ này có hoạt động mà không cần gửi bản quét lên internet không?',
        a: 'Có, toàn bộ quá trình xử lý diễn ra trong trình duyệt của bạn, không truyền bất kỳ trang nào lên máy chủ. Công cụ này miễn phí và một PDF được bảo vệ bằng mật khẩu cần được mở khóa trước.',
      },
      {
        q: 'Những kiểu hiển thị và mức độ nào được cung cấp?',
        a: 'Ba kiểu hiển thị — màu, xám, đen trắng — và ba mức độ: nhẹ, bình thường, mạnh. Đen trắng ở mức độ mạnh cho ra trang dễ đọc nhất và nhẹ nhất cho văn bản photocopy; kiểu hiển thị màu ở mức độ nhẹ phù hợp với một tài liệu mà màu sắc mang thông tin, chẳng hạn một biểu đồ hay một phần tô sáng.',
      },
      {
        q: 'Làm thế nào để chọn mà không phải thử mò?',
        a: 'Bằng cách xem trang trước và sau: một thanh trượt chuyển qua lại giữa hai bản tại cùng một vị trí. Một mức độ mạnh trên một bản quét vốn đã sạch sẽ làm sâu thêm độ tương phản một cách không cần thiết và có thể xóa mất một nét bút chì; một mức độ nhẹ trên một bản quét xám và mờ sẽ không đủ. Giá trị phù hợp sẽ lộ ra sau hai lần thử.',
      },
      {
        q: 'Tài liệu đã được cải thiện có còn là một PDF thực thụ không?',
        a: 'Có, vẫn giữ nguyên các trang, thứ tự và khổ trang gốc. Tuy nhiên các trang được xử lý lại thành hình ảnh: nếu bản quét của bạn đã có sẵn một lớp văn bản từ việc nhận dạng ký tự, hãy đưa nó qua nhận dạng ký tự lại sau khi cải thiện để nó có thể tìm kiếm được trở lại.',
      },
    ],
  },

  'office-vers-pdf': {
    fr: [
      {
        q: 'Mon document Word ou Excel est-il envoyé sur un serveur ?',
        a: 'Non. Le fichier est ouvert et converti par votre navigateur, sur votre appareil : aucun octet du document n’est envoyé, et rien n’est stocké. Un contrat, un bulletin de salaire ou une liste d’élèves ne quitte donc jamais la machine. Seules des polices peuvent être téléchargées, si le document en demande : celles du grec, du cyrillique, de l’arabe ou de l’hébreu depuis VellumPDF, celle du chinois, du japonais ou du coréen depuis GitHub, annoncée avant la conversion.',
      },
      {
        q: 'À quelle fidélité s’attendre par rapport au document d’origine ?',
        a: 'La mise en page est reconstruite à partir de ce que contient réellement le fichier, elle n’est pas photographiée. Un courrier, un rapport, une facture, un tableau ou une présentation sobre sortent très proches de l’original : titres, gras et italique, listes, tableaux, images, alignements, sauts de page, en-têtes et pieds de page sont repris. Une maquette complexe — colonnes, zones de texte flottantes, graphiques — bouge : chaque élément ignoré est listé après la conversion, pour que vous sachiez exactement ce qui manque.',
      },
      {
        q: 'Les anciens fichiers .doc, .xls et .ppt fonctionnent-ils ?',
        a: 'Non. Ces trois extensions désignent un ancien format binaire, très différent des fichiers actuels. Ouvrez le document dans Word, Excel, PowerPoint ou LibreOffice, enregistrez-le en .docx, .xlsx ou .pptx, puis reprenez la conversion.',
      },
      {
        q: 'Le PDF garde-t-il les polices et les accents du document ?',
        a: 'Les accents et caractères usuels du français, de l’allemand et de l’italien sont conservés tels quels. Les polices d’origine, en revanche, ne sont pas embarquées : le PDF utilise une police standard, ce qui garde le fichier léger ; l’espacement du texte peut donc changer légèrement. Les autres alphabets prennent une police libre (Noto, IBM Plex pour l’arabe), chargée seulement s’ils sont présents : grec, cyrillique, lettres d’Europe centrale, arabe et hébreu (écrits de droite à gauche), chinois, japonais et coréen.',
      },
      {
        q: 'Comment la conversion fonctionne-t-elle techniquement ?',
        a: 'Un fichier .docx, .xlsx ou .pptx est une archive ZIP contenant du XML (le format OOXML). VellumPDF ouvre cette archive, lit la structure écrite dans le document — paragraphes, styles, cellules, diapositives — puis dessine le PDF page par page. Le résultat contient du vrai texte, sélectionnable et cherchable, et non une image des pages : le fichier reste petit et son contenu reste copiable.',
      },
    ],
    de: [
      {
        q: 'Wird mein Word- oder Excel-Dokument an einen Server gesendet?',
        a: 'Nein. Die Datei wird von Ihrem Browser auf Ihrem Gerät geöffnet und umgewandelt: Kein Byte des Dokuments wird gesendet, und nichts wird gespeichert. Ein Vertrag, eine Lohnabrechnung oder eine Klassenliste verlässt den Rechner also nie. Nur Schriften können geladen werden, wenn das Dokument sie braucht: Griechisch, Kyrillisch, Arabisch oder Hebräisch von VellumPDF, Chinesisch, Japanisch oder Koreanisch von GitHub, vor der Umwandlung angekündigt.',
      },
      {
        q: 'Wie originalgetreu ist das Ergebnis?',
        a: 'Das Layout wird aus dem tatsächlichen Inhalt der Datei neu aufgebaut, nicht abfotografiert. Brief, Bericht, Rechnung, Tabelle oder schlichte Präsentation kommen dem Original sehr nahe: Überschriften, Fett und Kursiv, Listen, Tabellen, Bilder, Ausrichtungen, Seitenumbrüche sowie Kopf- und Fusszeilen werden übernommen. Aufwendige Gestaltungen — Spalten, frei positionierte Textfelder, Diagramme — verschieben sich: Jedes übergangene Element wird nach der Umwandlung aufgelistet, damit Sie genau wissen, was fehlt.',
      },
      {
        q: 'Funktionieren die alten Dateien .doc, .xls und .ppt?',
        a: 'Nein. Diese drei Endungen stehen für ein altes Binärformat, das sich stark von den heutigen Dateien unterscheidet. Öffnen Sie das Dokument in Word, Excel, PowerPoint oder LibreOffice, speichern Sie es als .docx, .xlsx oder .pptx und starten Sie die Umwandlung erneut.',
      },
      {
        q: 'Bleiben Schriften und Umlaute im PDF erhalten?',
        a: 'Umlaute und die üblichen Zeichen des Deutschen, Französischen und Italienischen bleiben unverändert erhalten. Die Originalschriften werden hingegen nicht eingebettet: Das PDF verwendet eine Standardschrift, was die Datei klein hält; die Textbreite kann deshalb leicht abweichen. Andere Alphabete erhalten eine freie Schrift (Noto, IBM Plex für Arabisch), die nur geladen wird, wenn sie vorkommen: Griechisch, Kyrillisch, Buchstaben Mitteleuropas, Arabisch und Hebräisch (von rechts nach links), Chinesisch, Japanisch und Koreanisch.',
      },
      {
        q: 'Wie funktioniert die Umwandlung technisch?',
        a: 'Eine .docx-, .xlsx- oder .pptx-Datei ist ein ZIP-Archiv mit XML darin (das OOXML-Format). VellumPDF öffnet dieses Archiv, liest die im Dokument festgehaltene Struktur — Absätze, Formatvorlagen, Zellen, Folien — und zeichnet daraus Seite für Seite das PDF. Das Ergebnis enthält echten Text, markierbar und durchsuchbar, und kein Bild der Seiten: Die Datei bleibt klein und ihr Inhalt kopierbar.',
      },
    ],
    it: [
      {
        q: 'Il mio documento Word o Excel viene inviato a un server?',
        a: 'No. Il file viene aperto e convertito dal Suo browser, sul Suo dispositivo: nessun byte del documento viene inviato e nulla viene conservato. Un contratto, una busta paga o un elenco di allievi non lascia dunque mai la macchina. Possono essere scaricati solo dei caratteri, se il documento li richiede: greco, cirillico, arabo o ebraico da VellumPDF, cinese, giapponese o coreano da GitHub, annunciato prima della conversione.',
      },
      {
        q: 'Quale fedeltà aspettarsi rispetto al documento originale?',
        a: 'L’impaginazione viene ricostruita a partire da ciò che il file contiene realmente, non è fotografata. Una lettera, un rapporto, una fattura, una tabella o una presentazione sobria risultano molto vicine all’originale: titoli, grassetto e corsivo, elenchi, tabelle, immagini, allineamenti, interruzioni di pagina, intestazioni e piè di pagina vengono ripresi. Un layout elaborato — colonne, caselle di testo flottanti, grafici — si sposta: ogni elemento ignorato è elencato al termine della conversione, così Lei sa esattamente che cosa manca.',
      },
      {
        q: 'I vecchi file .doc, .xls e .ppt funzionano?',
        a: 'No. Queste tre estensioni indicano un vecchio formato binario, molto diverso dai file attuali. Apra il documento in Word, Excel, PowerPoint o LibreOffice, lo salvi in .docx, .xlsx o .pptx, quindi riprenda la conversione.',
      },
      {
        q: 'Il PDF mantiene i caratteri e gli accenti del documento?',
        a: 'Gli accenti e i caratteri usuali di italiano, francese e tedesco sono conservati tali e quali. I caratteri tipografici d’origine, invece, non vengono incorporati: il PDF usa un carattere standard, il che mantiene il file leggero; la spaziatura del testo può quindi cambiare leggermente. Gli altri alfabeti ricevono un carattere libero (Noto, IBM Plex per l’arabo), caricato solo se presenti: greco, cirillico, lettere dell’Europa centrale, arabo ed ebraico (da destra a sinistra), cinese, giapponese e coreano.',
      },
      {
        q: 'Come funziona tecnicamente la conversione?',
        a: 'Un file .docx, .xlsx o .pptx è un archivio ZIP che contiene XML (il formato OOXML). VellumPDF apre l’archivio, legge la struttura scritta nel documento — paragrafi, stili, celle, diapositive — e poi disegna il PDF pagina per pagina. Il risultato contiene testo vero, selezionabile e ricercabile, e non un’immagine delle pagine: il file resta piccolo e il contenuto resta copiabile.',
      },
    ],
    en: [
      {
        q: 'Is my Word or Excel document sent to a server?',
        a: 'No. The file is opened and converted by your browser, on your device: not a single byte of the document is sent, and nothing is stored. A contract, a payslip or a class list therefore never leaves the machine. Only fonts may be downloaded, if the document needs them: Greek, Cyrillic, Arabic or Hebrew from VellumPDF, Chinese, Japanese or Korean from GitHub, announced before the conversion.',
      },
      {
        q: 'How faithful is the result to the original document?',
        a: 'The layout is rebuilt from what the file actually contains; it is not photographed. A letter, a report, an invoice, a spreadsheet or a plain deck come out very close to the original: headings, bold and italic, lists, tables, images, alignment, page breaks, headers and footers are all carried over. An elaborate design — columns, floating text boxes, charts — will shift: every element that is left out is listed after the conversion, so you know exactly what is missing.',
      },
      {
        q: 'Do the old .doc, .xls and .ppt files work?',
        a: 'No. Those three extensions denote an old binary format, very different from today’s files. Open the document in Word, Excel, PowerPoint or LibreOffice, save it as .docx, .xlsx or .pptx, then run the conversion again.',
      },
      {
        q: 'Does the PDF keep the document’s fonts and accents?',
        a: 'Accents and the everyday characters of French, German and Italian are preserved as they are. The original fonts, however, are not embedded: the PDF uses a standard font, which keeps the file small, so text spacing may shift slightly. Other alphabets get an open font (Noto, IBM Plex for Arabic), loaded only when they are present: Greek, Cyrillic, Central European letters, Arabic and Hebrew (right to left), Chinese, Japanese and Korean.',
      },
      {
        q: 'How does the conversion work technically?',
        a: 'A .docx, .xlsx or .pptx file is a ZIP archive full of XML (the OOXML format). VellumPDF opens that archive, reads the structure written in the document — paragraphs, styles, cells, slides — then draws the PDF page by page. The result holds real text, selectable and searchable, rather than a picture of the pages: the file stays small and its content stays copyable.',
      },
    ],
    es: [
      {
        q: '¿Se envía mi documento de Word o Excel a un servidor?',
        a: 'No. El archivo se abre y se convierte mediante su navegador, en su dispositivo: no se envía ni un byte del documento, y nada se almacena. Un contrato, una nómina o una lista de alumnos nunca sale, por tanto, de la máquina. Solo pueden descargarse fuentes, si el documento las necesita: griego, cirílico, árabe o hebreo desde VellumPDF, chino, japonés o coreano desde GitHub, anunciada antes de la conversión.',
      },
      {
        q: '¿Qué fidelidad se puede esperar respecto al documento original?',
        a: 'La maquetación se reconstruye a partir de lo que realmente contiene el archivo; no se fotografía. Una carta, un informe, una factura, una tabla o una presentación sencilla salen muy parecidos al original: títulos, negrita y cursiva, listas, tablas, imágenes, alineaciones, saltos de página, encabezados y pies de página se conservan. Un diseño complejo — columnas, cuadros de texto flotantes, gráficos — se desplaza: cada elemento omitido se enumera después de la conversión, para que sepa exactamente qué falta.',
      },
      {
        q: '¿Funcionan los antiguos archivos .doc, .xls y .ppt?',
        a: 'No. Estas tres extensiones designan un formato binario antiguo, muy diferente de los archivos actuales. Abra el documento en Word, Excel, PowerPoint o LibreOffice, guárdelo en .docx, .xlsx o .pptx, y luego reanude la conversión.',
      },
      {
        q: '¿El PDF conserva las fuentes y los acentos del documento?',
        a: 'Los acentos y los caracteres habituales del francés, el alemán y el italiano se conservan tal cual. Las fuentes originales, en cambio, no se incorporan: el PDF utiliza una fuente estándar, lo que mantiene el archivo ligero; el espaciado del texto puede, por tanto, cambiar ligeramente. Los demás alfabetos reciben una fuente libre (Noto, IBM Plex para el árabe), cargada solo si están presentes: griego, cirílico, letras de Europa central, árabe y hebreo (de derecha a izquierda), chino, japonés y coreano.',
      },
      {
        q: '¿Cómo funciona técnicamente la conversión?',
        a: 'Un archivo .docx, .xlsx o .pptx es un archivo ZIP que contiene XML (el formato OOXML). VellumPDF abre ese archivo, lee la estructura escrita en el documento — párrafos, estilos, celdas, diapositivas — y luego dibuja el PDF página por página. El resultado contiene texto real, seleccionable y localizable, y no una imagen de las páginas: el archivo permanece pequeño y su contenido sigue siendo copiable.',
      },
    ],
    pt: [
      {
        q: 'O meu documento Word ou Excel é enviado a um servidor?',
        a: 'Não. O arquivo é aberto e convertido pelo seu navegador, no seu dispositivo: nenhum byte do documento é enviado, e nada é armazenado. Um contrato, um holerite ou uma lista de alunos nunca sai, portanto, da máquina. Só fontes podem ser baixadas, se o documento precisar delas: grego, cirílico, árabe ou hebraico a partir do VellumPDF, chinês, japonês ou coreano a partir do GitHub, anunciada antes da conversão.',
      },
      {
        q: 'Que fidelidade esperar em relação ao documento original?',
        a: 'A diagramação é reconstruída a partir do que o arquivo realmente contém; ela não é fotografada. Uma carta, um relatório, uma fatura, uma planilha ou uma apresentação simples saem muito parecidos com o original: títulos, negrito e itálico, listas, tabelas, imagens, alinhamentos, quebras de página, cabeçalhos e rodapés são mantidos. Um layout complexo — colunas, caixas de texto flutuantes, gráficos — se desloca: cada elemento omitido é listado depois da conversão, para que você saiba exatamente o que falta.',
      },
      {
        q: 'Os antigos arquivos .doc, .xls e .ppt funcionam?',
        a: 'Não. Essas três extensões designam um formato binário antigo, muito diferente dos arquivos atuais. Abra o documento no Word, no Excel, no PowerPoint ou no LibreOffice, salve-o em .docx, .xlsx ou .pptx e depois retome a conversão.',
      },
      {
        q: 'O PDF mantém as fontes e os acentos do documento?',
        a: 'Os acentos e os caracteres habituais do francês, do alemão, do italiano e do português são mantidos como estão. As fontes originais, por outro lado, não são incorporadas: o PDF usa uma fonte padrão, o que mantém o arquivo leve; o espaçamento do texto pode, portanto, mudar um pouco. Os outros alfabetos recebem uma fonte livre (Noto, IBM Plex para o árabe), carregada só quando presentes: grego, cirílico, letras da Europa central, árabe e hebraico (da direita para a esquerda), chinês, japonês e coreano.',
      },
      {
        q: 'Como a conversão funciona tecnicamente?',
        a: 'Um arquivo .docx, .xlsx ou .pptx é um arquivo ZIP que contém XML (o formato OOXML). O VellumPDF abre esse arquivo, lê a estrutura escrita no documento — parágrafos, estilos, células, slides — e depois desenha o PDF página por página. O resultado contém texto de verdade, selecionável e pesquisável, e não uma imagem das páginas: o arquivo continua pequeno e o conteúdo continua copiável.',
      },
    ],
    hi: [
      {
        q: 'क्या मेरा Word या Excel दस्तावेज़ किसी सर्वर को भेजा जाता है?',
        a: 'नहीं। फ़ाइल आपके ब्राउज़र द्वारा, आपके डिवाइस पर खोली और बदली जाती है: दस्तावेज़ का एक भी बाइट नहीं भेजा जाता, और कुछ भी सहेजा नहीं जाता। इसलिए कोई अनुबंध, वेतन पर्ची या विद्यार्थियों की सूची मशीन से बाहर कभी नहीं जाती। सिर्फ़ फ़ॉन्ट डाउनलोड हो सकते हैं, अगर दस्तावेज़ को उनकी ज़रूरत हो: यूनानी, सिरिलिक, अरबी या हिब्रू के फ़ॉन्ट VellumPDF से, चीनी, जापानी या कोरियाई का फ़ॉन्ट GitHub से, रूपांतरण से पहले सूचित करके।',
      },
      {
        q: 'मूल दस्तावेज़ की तुलना में कितनी हूबहू नक़ल की उम्मीद रखें?',
        a: 'लेआउट उस पर से दोबारा बनाया जाता है जो फ़ाइल में सचमुच है, उसकी फ़ोटो नहीं ली जाती। पत्र, रिपोर्ट, इनवॉइस, तालिका या सादी प्रस्तुति मूल के बहुत क़रीब निकलती है: शीर्षक, बोल्ड और इटैलिक, सूचियाँ, तालिकाएँ, इमेज, संरेखण, पृष्ठ-विराम, हेडर और फ़ुटर लिए जाते हैं। कोई जटिल डिज़ाइन — स्तंभ, तैरते टेक्स्ट बॉक्स, ग्राफ़ — खिसक जाता है: छोड़ा गया हर तत्व रूपांतरण के बाद सूचीबद्ध होता है, ताकि आप ठीक जान सकें कि क्या कम है।',
      },
      {
        q: 'क्या पुरानी .doc, .xls और .ppt फ़ाइलें काम करती हैं?',
        a: 'नहीं। ये तीन एक्सटेंशन एक पुराने बाइनरी फ़ॉर्मैट के हैं, जो मौजूदा फ़ाइलों से बहुत अलग है। दस्तावेज़ को Word, Excel, PowerPoint या LibreOffice में खोलें, उसे .docx, .xlsx या .pptx में सहेजें, फिर रूपांतरण दोबारा करें।',
      },
      {
        q: 'क्या PDF दस्तावेज़ के फ़ॉन्ट और अक्षर-चिह्न रखती है?',
        a: 'फ़्रेंच, जर्मन और इतालवी के अक्षर-चिह्न और सामान्य वर्ण जैसे हैं वैसे बचे रहते हैं। मूल फ़ॉन्ट हालाँकि जोड़े नहीं जाते: PDF एक मानक फ़ॉन्ट इस्तेमाल करती है, जो फ़ाइल को हल्का रखता है; इसलिए टेक्स्ट की दूरी थोड़ी बदल सकती है। दूसरी लिपियाँ एक मुक्त फ़ॉन्ट लेती हैं (Noto, अरबी के लिए IBM Plex), जो सिर्फ़ तब लोड होता है जब वे मौजूद हों: यूनानी, सिरिलिक, मध्य यूरोप के अक्षर, अरबी और हिब्रू (दाएँ से बाएँ लिखी), चीनी, जापानी और कोरियाई।',
      },
      {
        q: 'रूपांतरण तकनीकी रूप से कैसे काम करता है?',
        a: 'एक .docx, .xlsx या .pptx फ़ाइल असल में XML वाली ZIP आर्काइव है (OOXML फ़ॉर्मैट)। VellumPDF यह आर्काइव खोलता है, दस्तावेज़ में लिखी संरचना पढ़ता है — अनुच्छेद, शैलियाँ, सेल, स्लाइड — फिर PDF को पृष्ठ-दर-पृष्ठ बनाता है। नतीजे में असली टेक्स्ट होता है, चुनने और खोजने योग्य, पृष्ठों की इमेज नहीं: फ़ाइल छोटी रहती है और उसकी सामग्री कॉपी हो सकती है।',
      },
    ],
    ar: [
      {
        q: 'هل يُرسل مستند Word أو Excel الخاص بي إلى خادم؟',
        a: 'لا. يُفتح الملف ويُحوَّل بواسطة متصفحك، على جهازك: فلا يُرسل أي بايت من المستند، ولا يُخزَّن شيء. وعقد أو كشف راتب أو قائمة تلاميذ لا يغادر الجهاز إذن أبدًا. وقد تُنزَّل الخطوط وحدها، إذا طلبها المستند: خطوط اليونانية والسيريلية والعربية والعبرية من VellumPDF، وخط الصينية أو اليابانية أو الكورية من GitHub، ويُعلَن عنه قبل التحويل.',
      },
      {
        q: 'ما الدقة المتوقعة قياسًا إلى المستند الأصلي؟',
        a: 'يُعاد بناء التنسيق انطلاقًا مما يحتويه الملف فعلًا، ولا يُصوَّر. فالرسالة أو التقرير أو الفاتورة أو الجدول أو العرض التقديمي البسيط تخرج قريبة جدًا من الأصل: وتُنقل العناوين والخط الغامق والمائل والقوائم والجداول والصور والمحاذاة وفواصل الصفحات والترويسات وتذييلات الصفحات. أما التصميم المعقّد — الأعمدة ومربعات النص العائمة والرسوم البيانية — فيتحرك: ويُدرج كل عنصر متجاهَل بعد التحويل، لتعرف بالضبط ما الناقص.',
      },
      {
        q: 'هل تعمل ملفات .doc و.xls و.ppt القديمة؟',
        a: 'لا. فهذه الامتدادات الثلاثة تدل على صيغة ثنائية قديمة، تختلف كثيرًا عن الملفات الحالية. افتح المستند في Word أو Excel أو PowerPoint أو LibreOffice، واحفظه بصيغة .docx أو .xlsx أو .pptx، ثم استأنف التحويل.',
      },
      {
        q: 'هل يحتفظ ملف PDF بخطوط المستند وعلامات التشكيل فيه؟',
        a: 'تُحفظ الأحرف المشكّلة والأحرف المعتادة في الفرنسية والألمانية والإيطالية كما هي. أما الخطوط الأصلية فلا تُضمَّن: يستخدم ملف PDF خطًا قياسيًا، مما يُبقي الملف خفيفًا؛ وقد تتغير مسافات النص قليلًا. وتأخذ الأبجديات الأخرى خطًا حرًا (Noto، وIBM Plex للعربية)، لا يُحمَّل إلا إذا وُجدت: اليونانية والسيريلية وحروف أوروبا الوسطى والعربية والعبرية (تُكتبان من اليمين إلى اليسار) والصينية واليابانية والكورية.',
      },
      {
        q: 'كيف يعمل التحويل تقنيًا؟',
        a: 'ملف .docx أو .xlsx أو .pptx أرشيف ZIP يحتوي على XML (صيغة OOXML). يفتح VellumPDF هذا الأرشيف، ويقرأ البنية المكتوبة في المستند — الفقرات والأنماط والخلايا والشرائح — ثم يرسم ملف PDF صفحة بصفحة. وتحتوي النتيجة على نص حقيقي، قابل للتحديد والبحث، لا على صورة للصفحات: فيبقى الملف صغيرًا ويبقى محتواه قابلًا للنسخ.',
      },
    ],
    th: [
      {
        q: 'เอกสาร Word หรือ Excel ของฉันถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ ไฟล์ถูกเปิดและแปลงโดยเบราว์เซอร์ของคุณ บนอุปกรณ์ของคุณ ไม่มีไบต์ใดของเอกสารถูกส่ง และไม่มีสิ่งใดถูกจัดเก็บ สัญญา สลิปเงินเดือน หรือรายชื่อนักเรียนจึงไม่เคยออกจากเครื่อง ที่อาจถูกดาวน์โหลดมีเพียงแบบอักษร หากเอกสารต้องการ ได้แก่ แบบอักษรกรีก ซีริลลิก อาหรับ หรือฮีบรูจาก VellumPDF แบบอักษรจีน ญี่ปุ่น หรือเกาหลีจาก GitHub ซึ่งแจ้งก่อนการแปลง',
      },
      {
        q: 'ควรคาดหวังความตรงต้นฉบับระดับใดเมื่อเทียบกับเอกสารเดิม',
        a: 'เลย์เอาต์ถูกสร้างขึ้นใหม่จากสิ่งที่ไฟล์มีอยู่จริง ไม่ได้ถ่ายภาพ จดหมาย รายงาน ใบแจ้งหนี้ ตาราง หรืองานนำเสนอเรียบ ๆ ออกมาใกล้เคียงต้นฉบับมาก หัวเรื่อง ตัวหนาและตัวเอียง รายการ ตาราง รูปภาพ การจัดแนว การขึ้นหน้าใหม่ ส่วนหัวและส่วนท้ายถูกนำมา แบบที่ซับซ้อน เช่น คอลัมน์ กล่องข้อความลอย กราฟ จะขยับ แต่ละองค์ประกอบที่ถูกข้ามจะถูกระบุเป็นรายการหลังการแปลง เพื่อให้คุณรู้ว่าขาดอะไรไปบ้างอย่างแน่ชัด',
      },
      {
        q: 'ไฟล์ .doc, .xls และ .ppt แบบเก่าใช้ได้หรือไม่',
        a: 'ไม่ นามสกุลทั้งสามนี้หมายถึงรูปแบบไบนารีเก่า ซึ่งต่างจากไฟล์ปัจจุบันมาก เปิดเอกสารใน Word, Excel, PowerPoint หรือ LibreOffice บันทึกเป็น .docx, .xlsx หรือ .pptx แล้วแปลงต่อ',
      },
      {
        q: 'PDF คงแบบอักษรและเครื่องหมายกำกับเสียงของเอกสารไว้หรือไม่',
        a: 'เครื่องหมายกำกับเสียงและอักขระทั่วไปของภาษาฝรั่งเศส เยอรมัน และอิตาลีถูกเก็บไว้ตามที่เป็น แต่แบบอักษรเดิมไม่ได้ถูกฝัง PDF ใช้แบบอักษรมาตรฐาน ซึ่งทำให้ไฟล์เบา ระยะห่างของข้อความจึงอาจเปลี่ยนเล็กน้อย อักษรอื่นใช้แบบอักษรเสรี (Noto, IBM Plex สำหรับอาหรับ) ที่โหลดเฉพาะเมื่อมีอยู่ ได้แก่ กรีก ซีริลลิก อักษรยุโรปกลาง อาหรับและฮีบรู (เขียนจากขวาไปซ้าย) จีน ญี่ปุ่น และเกาหลี',
      },
      {
        q: 'การแปลงทำงานในทางเทคนิคอย่างไร',
        a: 'ไฟล์ .docx, .xlsx หรือ .pptx คือไฟล์เก็บถาวร ZIP ที่มี XML (รูปแบบ OOXML) VellumPDF เปิดไฟล์เก็บถาวรนี้ อ่านโครงสร้างที่เขียนไว้ในเอกสาร ได้แก่ ย่อหน้า สไตล์ เซลล์ สไลด์ แล้ววาด PDF ทีละหน้า ผลลัพธ์มีข้อความจริง เลือกและค้นหาได้ ไม่ใช่ภาพของหน้า ไฟล์จึงยังเล็กและเนื้อหายังคัดลอกได้',
      },
    ],
    ja: [
      {
        q: 'WordやExcelのドキュメントは、サーバーに送られますか？',
        a: 'いいえ。ファイルは、お使いのデバイス上で、ブラウザーによって開かれ、変換されます。ドキュメントは1バイトも送信されず、何も保管されません。契約書、給与明細、生徒の名簿が、パソコンの外に出ることは、決してありません。ダウンロードされるのは、ドキュメントが必要とする場合のフォントだけです。ギリシャ文字、キリル文字、アラビア語、ヘブライ語はVellumPDFから、中国語、日本語、韓国語はGitHubから、変換の前に告知されます。',
      },
      {
        q: '元のドキュメントに対して、どのくらいの忠実さを期待できますか？',
        a: 'レイアウトは、ファイルが実際に含んでいるものから再構成されます。撮影されるわけではありません。手紙、報告書、請求書、表計算、シンプルなプレゼンテーションは、元によく似て仕上がります。見出し、太字と斜体、リスト、表、画像、配置、改ページ、ヘッダーとフッターが保たれます。段組み、浮動のテキストボックス、グラフのような複雑なレイアウトは、ずれます。省かれた各要素は、変換のあとに一覧表示されるので、何が足りないのか、正確にわかります。',
      },
      {
        q: '古い.doc、.xls、.pptファイルは使えますか？',
        a: 'いいえ。この3つの拡張子は、現在のファイルとはまったく違う、古いバイナリ形式を指します。ドキュメントを、Word、Excel、PowerPoint、またはLibreOfficeで開き、.docx、.xlsx、.pptxで保存してから、変換をやり直してください。',
      },
      {
        q: 'PDFは、ドキュメントのフォントとアクセント記号を保ちますか？',
        a: 'フランス語、ドイツ語、イタリア語、ポルトガル語の、アクセント記号と通常の文字は、そのまま保たれます。一方、元のフォントは埋め込まれません。PDFには標準のフォントが使われ、ファイルは軽いままになります。そのため、テキストの間隔が、少し変わることがあります。ほかの文字体系には、自由なフォント（Noto、アラビア語にはIBM Plex）が使われ、含まれている場合にだけ読み込まれます。対象は、ギリシャ文字、キリル文字、中央ヨーロッパの文字、アラビア語とヘブライ語（右から左へ）、中国語、日本語、韓国語です。',
      },
      {
        q: '変換は、技術的にはどう動いていますか？',
        a: '.docx、.xlsx、.pptxのファイルは、XML（OOXML形式）を含むZIPファイルです。VellumPDFは、そのファイルを開き、ドキュメントに書かれた構造（段落、スタイル、セル、スライド）を読み取って、PDFを、ページごとに描きます。結果には、ページの画像ではなく、選択でき検索できる本物のテキストが含まれます。ファイルは小さいままで、内容もコピーできるままです。',
      },
    ],
    uk: [
      {
        q: 'Чи мій документ Word чи Excel надсилається на сервер?',
        a: 'Ні. Файл відкривається й конвертується Вашим браузером, на Вашому пристрої: жоден байт документа не надсилається, і нічого не зберігається. Договір, розрахунковий листок чи список учнів, отже, ніколи не залишає машини. Завантажуватися можуть лише шрифти, якщо документ їх вимагає: шрифти грецької, кирилиці, арабської чи івриту з VellumPDF, шрифт китайської, японської чи корейської з GitHub, про що повідомляється перед конвертацією.',
      },
      {
        q: 'Якої вірності очікувати порівняно з початковим документом?',
        a: 'Верстка відтворюється з того, що справді міститься у файлі, вона не фотографується. Лист, звіт, рахунок, таблиця чи стримана презентація виходять дуже близькими до оригіналу: заголовки, напівжирний і курсив, списки, таблиці, зображення, вирівнювання, розриви сторінок, колонтитули переносяться. Складний макет (колонки, плаваючі текстові поля, діаграми) зміщується: кожен пропущений елемент перелічується після конвертації, щоб Ви точно знали, чого бракує.',
      },
      {
        q: 'Чи працюють старі файли .doc, .xls і .ppt?',
        a: 'Ні. Ці три розширення позначають старий двійковий формат, дуже відмінний від чинних файлів. Відкрийте документ у Word, Excel, PowerPoint чи LibreOffice, збережіть його як .docx, .xlsx або .pptx, а потім продовжте конвертацію.',
      },
      {
        q: 'Чи PDF зберігає шрифти та діакритичні знаки документа?',
        a: 'Діакритичні знаки та звичайні символи французької, німецької й італійської зберігаються як є. Натомість початкові шрифти не вбудовуються: PDF використовує стандартний шрифт, що залишає файл легким; тож інтервали в тексті можуть трохи змінитися. Інші абетки отримують вільний шрифт (Noto, IBM Plex для арабської), який завантажується, лише якщо вони є: грецька, кирилиця, літери Центральної Європи, арабська й іврит (пишуться справа наліво), китайська, японська та корейська.',
      },
      {
        q: 'Як технічно працює конвертація?',
        a: 'Файл .docx, .xlsx чи .pptx — це архів ZIP, що містить XML (формат OOXML). VellumPDF відкриває цей архів, читає структуру, записану в документі (абзаци, стилі, комірки, слайди), а потім малює PDF сторінка за сторінкою. Результат містить справжній текст, придатний для виділення й пошуку, а не зображення сторінок: файл залишається малим, а його вміст залишається копійованим.',
      },
    ],
    ko: [
      {
        q: 'Word나 Excel 문서가 서버로 전송되나요?',
        a: '아니요. 파일은 브라우저에서 사용자의 기기에서 열리고 변환되며, 문서의 어떤 바이트도 전송되지 않고 아무것도 저장되지 않습니다. 따라서 계약서, 급여명세서, 학생 명단은 컴퓨터를 떠나지 않습니다. 글꼴만 문서에 필요한 경우 내려받을 수 있습니다: 그리스어, 키릴 문자, 아랍어, 히브리어는 VellumPDF에서, 중국어, 일본어, 한국어는 GitHub에서 내려받으며 변환 전에 안내됩니다.',
      },
      {
        q: '원본 문서와 비교하면 어느 정도의 충실도를 기대할 수 있나요?',
        a: '레이아웃은 파일에 실제로 들어 있는 것에서 다시 구성되며, 촬영하는 것이 아닙니다. 편지, 보고서, 청구서, 스프레드시트, 단순한 프레젠테이션은 원본과 매우 비슷하게 나옵니다. 제목, 굵게와 기울임, 목록, 표, 이미지, 정렬, 페이지 나누기, 머리글과 바닥글이 유지됩니다. 열, 떠 있는 텍스트 상자, 차트처럼 복잡한 레이아웃은 달라질 수 있습니다. 생략된 요소는 모두 변환 후에 나열되므로 무엇이 빠졌는지 정확히 알 수 있습니다.',
      },
      {
        q: '오래된 .doc, .xls, .ppt 파일도 사용할 수 있나요?',
        a: '아니요. 이 세 가지 확장자는 현재의 파일과 크게 다른 구형 바이너리 형식을 가리킵니다. Word, Excel, PowerPoint 또는 LibreOffice에서 문서를 열어 .docx, .xlsx 또는 .pptx로 저장한 다음 변환을 다시 하세요.',
      },
      {
        q: 'PDF는 문서의 글꼴과 악센트를 유지하나요?',
        a: '프랑스어, 독일어, 이탈리아어, 포르투갈어의 악센트와 일반적인 문자는 그대로 유지됩니다. 반면 원본 글꼴은 포함되지 않습니다. PDF는 표준 글꼴을 사용하여 파일을 가볍게 유지하므로 텍스트 간격이 조금 달라질 수 있습니다. 다른 문자 체계에는 자유 글꼴(Noto, 아랍어는 IBM Plex)이 적용되며 해당 문자가 있을 때만 불러옵니다: 그리스어, 키릴 문자, 중부 유럽 문자, 아랍어와 히브리어(오른쪽에서 왼쪽), 중국어, 일본어, 한국어입니다.',
      },
      {
        q: '변환은 기술적으로 어떻게 작동하나요?',
        a: '.docx, .xlsx, .pptx 파일은 XML(OOXML 형식)이 들어 있는 ZIP 파일입니다. VellumPDF는 이 파일을 열어 문서에 기록된 구조(문단, 스타일, 셀, 슬라이드)를 읽은 다음 PDF를 페이지별로 그립니다. 결과에는 페이지를 찍은 이미지가 아니라 선택하고 검색할 수 있는 실제 텍스트가 들어 있습니다. 파일은 작게 유지되고 내용은 계속 복사할 수 있습니다.',
      },
    ],
    ru: [
      {
        q: 'Отправляется ли мой документ Word или Excel на сервер?',
        a: 'Нет. Файл открывается и преобразуется вашим браузером, на вашем устройстве: ни один байт документа не отправляется, и ничего не хранится. Договор, расчётный листок или список учеников поэтому никогда не покидают машину. Могут загружаться только шрифты, если их требует документ: греческие, кириллические, арабские или ивритские — с VellumPDF, китайские, японские или корейские — с GitHub, о чём сообщается до преобразования.',
      },
      {
        q: 'Какой точности ожидать по сравнению с исходным документом?',
        a: 'Вёрстка воссоздаётся по тому, что реально содержит файл, а не фотографируется. Письмо, отчёт, счёт, таблица или скромная презентация получаются очень близкими к оригиналу: заголовки, полужирное начертание и курсив, списки, таблицы, изображения, выравнивание, разрывы страниц, верхние и нижние колонтитулы переносятся. Сложный макет — колонки, плавающие текстовые поля, диаграммы — смещается: каждый пропущенный элемент перечисляется после преобразования, чтобы вы точно знали, чего не хватает.',
      },
      {
        q: 'Работают ли старые файлы .doc, .xls и .ppt?',
        a: 'Нет. Эти три расширения обозначают старый двоичный формат, сильно отличающийся от современных файлов. Откройте документ в Word, Excel, PowerPoint или LibreOffice, сохраните его как .docx, .xlsx или .pptx, а затем повторите преобразование.',
      },
      {
        q: 'Сохраняет ли PDF шрифты и диакритические знаки документа?',
        a: 'Диакритические знаки и обычные символы французского, немецкого и итальянского языков сохраняются как есть. Исходные же шрифты не встраиваются: PDF использует стандартный шрифт, что оставляет файл лёгким; поэтому интервалы в тексте могут немного измениться. Другие письменности получают свободный шрифт (Noto, IBM Plex для арабского), загружаемый только если они присутствуют: греческий, кириллица, буквы Центральной Европы, арабский и иврит (пишутся справа налево), китайский, японский и корейский.',
      },
      {
        q: 'Как работает преобразование технически?',
        a: 'Файл .docx, .xlsx или .pptx — это ZIP-архив, содержащий XML (формат OOXML). VellumPDF открывает этот архив, читает структуру, записанную в документе, — абзацы, стили, ячейки, слайды, — а затем рисует PDF страница за страницей. Результат содержит настоящий текст, который можно выделять и искать, а не изображение страниц: файл остаётся небольшим, а его содержимое — копируемым.',
      },
    ],
    zh: [
      {
        q: '我的 Word 或 Excel 文档会被发送到服务器吗？',
        a: '不会。文件由您的浏览器，在您的设备上打开并转换：文档的任何一个字节都不会被发送，也不会存储任何内容。因此，一份合同、一张工资单或一份学生名单，绝不会离开这台机器。只有在文档需要时，才会下载字体：希腊文、西里尔文、阿拉伯文或希伯来文的字体，来自 VellumPDF；中文、日文或韩文的字体，来自 GitHub，并在转换之前给出提示。',
      },
      {
        q: '与原始文档相比，可以期待多高的还原度？',
        a: '版式是根据文件中真实包含的内容重建的，而不是拍成照片的。信函、报告、发票、表格或朴素的演示文稿，输出结果与原件非常接近：标题、粗体和斜体、列表、表格、图片、对齐方式、分页符、页眉和页脚都会保留。复杂的版面——分栏、浮动文本框、图表——则会有偏差：每个被忽略的元素，都会在转换之后列出，让您确切地知道缺少了什么。',
      },
      {
        q: '旧的 .doc、.xls 和 .ppt 文件能用吗？',
        a: '不能。这三个扩展名指的是旧的二进制格式，与现在的文件差别很大。请在 Word、Excel、PowerPoint 或 LibreOffice 中打开文档，另存为 .docx、.xlsx 或 .pptx，然后再重新转换。',
      },
      {
        q: 'PDF 会保留文档的字体和重音符号吗？',
        a: '法语、德语和意大利语常用的重音符号和字符，会原样保留。但原有的字体不会被嵌入：PDF 使用的是标准字体，这样文件更小；因此文字的间距可能会略有变化。其他字母表会采用免费字体（Noto，阿拉伯文用 IBM Plex），只在出现时才加载：希腊文、西里尔文、中欧字母、阿拉伯文和希伯来文（从右向左书写）、中文、日文和韩文。',
      },
      {
        q: '转换在技术上是如何运作的？',
        a: '.docx、.xlsx 或 .pptx 文件，是一个包含 XML 的 ZIP 压缩包（OOXML 格式）。VellumPDF 会打开这个压缩包，读取文档中写下的结构——段落、样式、单元格、幻灯片——然后逐页绘制 PDF。结果包含真实的文字，可选中，也可搜索，而不是页面的图像：文件依然很小，内容依然可以复制。',
      },
    ],
    pl: [
      {
        q: 'Czy mój dokument Word albo Excel jest wysyłany na serwer?',
        a: 'Nie. Plik jest otwierany i konwertowany przez Twoją przeglądarkę, na Twoim urządzeniu: żaden bajt dokumentu nie jest wysyłany, i nic nie jest przechowywane. Umowa, pasek wypłat czy lista uczniów nigdy więc nie opuszcza komputera. Tylko czcionki mogą zostać pobrane, jeśli dokument ich potrzebuje: grecki, cyrylica, arabski lub hebrajski z VellumPDF, chiński, japoński lub koreański z GitHub, zapowiadane przed konwersją.',
      },
      {
        q: 'Jakiej wierności oczekiwać względem oryginalnego dokumentu?',
        a: 'Układ jest odbudowywany na podstawie tego, co plik faktycznie zawiera; nie jest fotografowany. List, raport, faktura, arkusz kalkulacyjny albo prosta prezentacja wychodzą bardzo podobne do oryginału: nagłówki, pogrubienie i kursywa, listy, tabele, obrazy, wyrównania, podziały stron, nagłówki i stopki są zachowywane. Złożony układ — kolumny, pływające pola tekstowe, wykresy — przesuwa się: każdy pominięty element jest wymieniony po konwersji, abyś dokładnie wiedział, czego brakuje.',
      },
      {
        q: 'Czy stare pliki .doc, .xls i .ppt działają?',
        a: 'Nie. Te trzy rozszerzenia oznaczają stary format binarny, bardzo różny od dzisiejszych plików. Otwórz dokument w Wordzie, Excelu, PowerPoincie lub LibreOffice, zapisz go jako .docx, .xlsx lub .pptx, a następnie ponów konwersję.',
      },
      {
        q: 'Czy plik PDF zachowuje czcionki i znaki diakrytyczne dokumentu?',
        a: 'Znaki diakrytyczne i zwykłe znaki polskiego, francuskiego, niemieckiego i włoskiego są zachowywane bez zmian. Oryginalne czcionki natomiast nie są osadzane: plik PDF używa czcionki standardowej, co utrzymuje niewielki rozmiar pliku; odstępy tekstu mogą więc nieznacznie się zmienić. Pozostałe alfabety otrzymują czcionkę swobodną (Noto, IBM Plex dla arabskiego), wczytywaną tylko gdy są obecne: grecki, cyrylica, litery Europy Środkowej, arabski i hebrajski (od prawej do lewej), chiński, japoński i koreański.',
      },
      {
        q: 'Jak konwersja działa technicznie?',
        a: 'Plik .docx, .xlsx lub .pptx to plik ZIP zawierający XML (format OOXML). VellumPDF otwiera ten plik, odczytuje strukturę zapisaną w dokumencie — akapity, style, komórki, slajdy — a następnie rysuje plik PDF strona po stronie. Wynik zawiera prawdziwy tekst, zaznaczalny i przeszukiwalny, a nie obraz stron: plik pozostaje mały, a treść pozostaje kopiowalna.',
      },
    ],
    tr: [
      {
        q: 'Word veya Excel belgem bir sunucuya mı gönderiliyor?',
        a: 'Hayır. Dosya tarayıcınız tarafından, cihazınızda açılır ve dönüştürülür: belgenin hiçbir baytı gönderilmez, ve hiçbir şey depolanmaz. Bir sözleşme, bir bordro veya bir öğrenci listesi, dolayısıyla asla makineden çıkmaz. Yalnızca yazı tipleri indirilebilir, belge bunlara ihtiyaç duyarsa: VellumPDF’ten Yunanca, Kiril, Arapça veya İbranice, GitHub’dan Çince, Japonca veya Korece, dönüştürmeden önce duyurulur.',
      },
      {
        q: 'Orijinal belgeye göre ne kadar sadakat beklenmeli?',
        a: 'Düzen, dosyanın gerçekten içerdiğinden yeniden oluşturulur; fotoğraflanmaz. Bir mektup, bir rapor, bir fatura, bir tablo veya basit bir sunum, orijinaline çok benzer çıkar: başlıklar, kalın ve italik, listeler, tablolar, görseller, hizalamalar, sayfa sonları, üstbilgiler ve altbilgiler korunur. Karmaşık bir düzen — sütunlar, yüzen metin kutuları, grafikler — kayar: atlanan her öğe dönüşümden sonra listelenir, tam olarak neyin eksik olduğunu bilmeniz için.',
      },
      {
        q: 'Eski .doc, .xls ve .ppt dosyaları çalışıyor mu?',
        a: 'Hayır. Bu üç uzantı, günümüz dosyalarından çok farklı eski bir ikili biçimi belirtir. Belgeyi Word, Excel, PowerPoint veya LibreOffice’te açın, .docx, .xlsx veya .pptx olarak kaydedin ve ardından dönüştürmeye devam edin.',
      },
      {
        q: 'PDF belgenin yazı tiplerini ve aksanlarını koruyor mu?',
        a: 'Fransızca, Almanca, İtalyanca ve Portekizcenin aksanları ve olağan karakterleri olduğu gibi korunur. Orijinal yazı tipleri ise gömülmez: PDF dosyayı hafif tutan standart bir yazı tipi kullanır; metnin boşluğu bu yüzden biraz değişebilir. Diğer alfabeler, yalnızca mevcut olduklarında yüklenen serbest bir yazı tipi alır (Noto, Arapça için IBM Plex): Yunanca, Kiril, Orta Avrupa harfleri, Arapça ve İbranice (sağdan sola), Çince, Japonca ve Korece.',
      },
      {
        q: 'Dönüşüm teknik olarak nasıl çalışıyor?',
        a: 'Bir .docx, .xlsx veya .pptx dosyası, XML içeren bir ZIP dosyasıdır (OOXML biçimi). VellumPDF bu dosyayı açar, belgede yazılı yapıyı okur — paragraflar, stiller, hücreler, slaytlar — ve ardından PDF’i sayfa sayfa çizer. Sonuç, sayfaların bir görüntüsünü değil, gerçek, seçilebilir ve aranabilir metin içerir: dosya küçük kalır ve içerik kopyalanabilir kalır.',
      },
    ],
    id: [
      {
        q: 'Apakah dokumen Word atau Excel saya dikirim ke server?',
        a: 'Tidak. Berkas dibuka dan dikonversi oleh peramban Anda, di perangkat Anda: tidak ada byte dokumen yang dikirim, dan tidak ada yang disimpan. Kontrak, slip gaji, atau daftar siswa karenanya tidak pernah meninggalkan mesin. Hanya font yang mungkin diunduh, jika dokumen memerlukannya: font Yunani, Sirilik, Arab, atau Ibrani dari VellumPDF, font Tionghoa, Jepang, atau Korea dari GitHub, diumumkan sebelum konversi.',
      },
      {
        q: 'Seberapa mirip hasilnya dengan dokumen asli?',
        a: 'Tata letak dibangun ulang dari isi berkas yang sebenarnya, bukan difoto. Surat, laporan, faktur, tabel, atau presentasi sederhana keluar sangat mirip dengan aslinya: judul, tebal dan miring, daftar, tabel, gambar, perataan, pemisah halaman, header, dan footer dipertahankan. Rancangan yang kompleks — kolom, kotak teks mengambang, grafik — dapat bergeser: setiap elemen yang diabaikan didaftar setelah konversi, agar Anda tahu persis apa yang hilang.',
      },
      {
        q: 'Apakah berkas lama .doc, .xls, dan .ppt berfungsi?',
        a: 'Tidak. Ketiga ekstensi ini menunjukkan format biner lama, sangat berbeda dari berkas saat ini. Buka dokumen di Word, Excel, PowerPoint, atau LibreOffice, simpan sebagai .docx, .xlsx, atau .pptx, lalu ulangi konversinya.',
      },
      {
        q: 'Apakah PDF mempertahankan font dan aksen dokumen?',
        a: 'Aksen dan karakter umum bahasa Prancis, Jerman, dan Italia dipertahankan apa adanya. Font aslinya, sebaliknya, tidak disematkan: PDF menggunakan font standar, yang menjaga berkas tetap ringan; spasi teks karenanya bisa sedikit berubah. Alfabet lain menggunakan font bebas (Noto, IBM Plex untuk Arab), dimuat hanya jika ada: Yunani, Sirilik, huruf Eropa Tengah, Arab dan Ibrani (ditulis dari kanan ke kiri), Tionghoa, Jepang, dan Korea.',
      },
      {
        q: 'Bagaimana cara kerja konversi ini secara teknis?',
        a: 'Berkas .docx, .xlsx, atau .pptx adalah arsip ZIP berisi XML (format OOXML). VellumPDF membuka arsip ini, membaca struktur yang tertulis dalam dokumen — paragraf, gaya, sel, slide — lalu menggambar PDF halaman demi halaman. Hasilnya berisi teks sungguhan, dapat dipilih dan dicari, bukan gambar halaman: berkas tetap kecil dan isinya tetap dapat disalin.',
      },
    ],
    nl: [
      {
        q: 'Wordt mijn Word- of Excel-document naar een server verzonden?',
        a: 'Nee. Het bestand wordt geopend en geconverteerd door uw browser, op uw apparaat: geen enkele byte van het document wordt verzonden, en er wordt niets opgeslagen. Een contract, een loonstrook of een leerlingenlijst verlaat dus nooit uw computer. Alleen lettertypen kunnen worden gedownload als het document ze nodig heeft: Grieks, Cyrillisch, Arabisch of Hebreeuws vanaf VellumPDF, Chinees, Japans of Koreaans vanaf GitHub, aangekondigd vóór de conversie.',
      },
      {
        q: 'Welke getrouwheid mag ik verwachten ten opzichte van het originele document?',
        a: 'De opmaak wordt opnieuw opgebouwd op basis van wat het bestand daadwerkelijk bevat; er wordt geen foto van gemaakt. Een brief, een rapport, een factuur, een spreadsheet of een eenvoudige presentatie komen er zeer gelijkend uit: titels, vet en cursief, lijsten, tabellen, afbeeldingen, uitlijningen, pagina-einden, kop- en voetteksten blijven behouden. Een complexe lay-out — kolommen, zwevende tekstvakken, grafieken — kan verschuiven: elk weggelaten element wordt na de conversie opgesomd, zodat u precies weet wat ontbreekt.',
      },
      {
        q: 'Werken de oude .doc-, .xls- en .ppt-bestanden?',
        a: 'Nee. Deze drie extensies duiden op een oud binair formaat, sterk verschillend van de huidige bestanden. Open het document in Word, Excel, PowerPoint of LibreOffice, sla het op als .docx, .xlsx of .pptx en start daarna de conversie opnieuw.',
      },
      {
        q: 'Behoudt de pdf de lettertypen en de accenten van het document?',
        a: 'De accenten en de gebruikelijke tekens van het Frans, het Duits, het Italiaans en het Portugees blijven zoals ze zijn. De oorspronkelijke lettertypen worden daarentegen niet ingesloten: de pdf gebruikt een standaardlettertype, wat het bestand licht houdt; de tekstafstand kan daardoor iets veranderen. Andere alfabetten krijgen een vrij lettertype (Noto, IBM Plex voor Arabisch), dat alleen wordt geladen wanneer nodig: Grieks, Cyrillisch, Midden-Europese letters, Arabisch en Hebreeuws (van rechts naar links), Chinees, Japans en Koreaans.',
      },
      {
        q: 'Hoe werkt de conversie technisch?',
        a: 'Een .docx-, .xlsx- of .pptx-bestand is een ZIP-bestand dat XML bevat (het OOXML-formaat). VellumPDF opent dat bestand, leest de structuur die in het document is vastgelegd — alinea’s, stijlen, cellen, dia’s — en tekent vervolgens de pdf pagina voor pagina. Het resultaat bevat echte, selecteerbare en doorzoekbare tekst, en geen afbeelding van de pagina’s: het bestand blijft klein en de inhoud blijft kopieerbaar.',
      },
    ],
    vi: [
      {
        q: 'Tài liệu Word hoặc Excel của tôi có được gửi lên máy chủ không?',
        a: 'Không. Tệp được mở và chuyển đổi bởi trình duyệt của bạn, ngay trên thiết bị của bạn: không một byte nào của tài liệu được gửi đi, và không có gì được lưu trữ. Vì vậy một hợp đồng, một phiếu lương hay một danh sách học sinh không bao giờ rời khỏi máy của bạn. Chỉ có phông chữ mới có thể được tải về, nếu tài liệu cần đến chúng: phông chữ Hy Lạp, chữ Kirin, tiếng Ả Rập hoặc tiếng Do Thái từ VellumPDF, phông chữ tiếng Trung, tiếng Nhật hoặc tiếng Hàn từ GitHub, được thông báo trước khi chuyển đổi.',
      },
      {
        q: 'Nên mong đợi mức độ trung thực nào so với tài liệu gốc?',
        a: 'Bố cục được dựng lại dựa trên những gì tệp thực sự chứa, chứ không phải được chụp lại như ảnh. Một lá thư, một báo cáo, một hóa đơn, một bảng tính hay một bản trình chiếu đơn giản sẽ ra rất gần với bản gốc: tiêu đề, chữ đậm và chữ nghiêng, danh sách, bảng biểu, hình ảnh, căn chỉnh, ngắt trang, đầu trang và chân trang đều được giữ lại. Một bố cục phức tạp — cột, hộp văn bản nổi, biểu đồ — sẽ bị xê dịch: mỗi phần tử bị bỏ qua sẽ được liệt kê sau khi chuyển đổi, để bạn biết chính xác những gì còn thiếu.',
      },
      {
        q: 'Các tệp cũ .doc, .xls và .ppt có hoạt động được không?',
        a: 'Không. Ba phần mở rộng này biểu thị một định dạng nhị phân cũ, rất khác so với các tệp hiện nay. Hãy mở tài liệu trong Word, Excel, PowerPoint hoặc LibreOffice, lưu lại dưới dạng .docx, .xlsx hoặc .pptx, rồi thực hiện lại việc chuyển đổi.',
      },
      {
        q: 'PDF có giữ lại phông chữ và dấu của tài liệu không?',
        a: 'Các dấu và ký tự thông thường của tiếng Việt, tiếng Pháp, tiếng Đức và tiếng Ý được giữ nguyên như cũ. Tuy nhiên, các phông chữ gốc không được nhúng vào: PDF sử dụng một phông chữ chuẩn, giúp tệp nhẹ hơn; vì vậy khoảng cách văn bản có thể thay đổi đôi chút. Các bảng chữ cái khác sẽ dùng một phông chữ mở (Noto, IBM Plex cho tiếng Ả Rập), chỉ được tải khi có mặt: tiếng Hy Lạp, chữ Kirin, các chữ cái Trung Âu, tiếng Ả Rập và tiếng Do Thái (viết từ phải sang trái), tiếng Trung, tiếng Nhật và tiếng Hàn.',
      },
      {
        q: 'Về mặt kỹ thuật, việc chuyển đổi hoạt động như thế nào?',
        a: 'Một tệp .docx, .xlsx hoặc .pptx là một kho lưu trữ ZIP chứa XML (định dạng OOXML). VellumPDF mở kho lưu trữ này, đọc cấu trúc được ghi trong tài liệu — đoạn văn, kiểu định dạng, ô, trang chiếu — rồi vẽ PDF từng trang một. Kết quả chứa văn bản thật, có thể chọn và tìm kiếm được, chứ không phải một hình ảnh của các trang: tệp vẫn nhẹ và nội dung vẫn có thể sao chép được.',
      },
    ],
  },
  'niveaux-de-gris': {
    fr: [
      {
        q: 'Comment VellumPDF convertit-il un PDF couleur en niveaux de gris ?',
        a: 'Il calcule la luminance perçue de chaque pixel, une méthode qui préserve les contrastes d’origine : un logo vert et un fond bleu ne se retrouvent pas au même gris. Trois définitions sont proposées, de 150 dpi pour l’écran à 300 dpi pour l’impression professionnelle.',
      },
      {
        q: 'Le PDF en niveaux de gris garde-t-il un texte sélectionnable ?',
        a: 'Non, la conversion produit un document constitué d’images : le texte n’est plus sélectionnable, et une reconnaissance de caractères (OCR) est nécessaire pour le rendre à nouveau cherchable. C’est le compromis de cette méthode qui préserve fidèlement les contrastes.',
      },
      {
        q: 'Quelle définition choisir, et le traitement est-il gratuit ?',
        a: '150 dpi convient pour une lecture à l’écran, 300 dpi pour une impression professionnelle avec un fichier plus lourd. L’outil est gratuit et le calcul se fait dans votre navigateur, sans envoi du document à un serveur.',
      },
          {
        q: 'Quelle formule de conversion est utilisée ?',
        a: 'La luminance perçue (Rec. 601), qui pondère le rouge, le vert et le bleu selon la sensibilité de l’œil plutôt que de faire une moyenne. Un aplat rouge et un aplat bleu de même « moyenne » n’ont pas la même clarté à l’œil ; cette pondération évite qu’ils ressortent identiques et illisibles une fois en gris.',
      },
      {
        q: 'Quelle définition choisir ?',
        a: '220 dpi est l’équilibre recommandé : texte net à l’impression, poids raisonnable. 150 dpi suffit pour une lecture à l’écran ou une impression de brouillon. 300 dpi vise la qualité professionnelle, avec un fichier environ deux fois plus lourd qu’à 220.',
      },
      {
        q: 'Pourquoi passer un document en niveaux de gris ?',
        a: 'Pour l’impression, d’abord : une imprimante noir et blanc rend parfois mal certaines couleurs, et un jaune clair peut disparaître à la sortie. Vérifier le rendu en gris avant d’imprimer évite de découvrir le problème sur trois cents pages. Cela allège aussi sensiblement un document rempli de captures d’écran colorées.',
      },
    ],
    de: [
      {
        q: 'Wie wandelt VellumPDF ein farbiges PDF in Graustufen um?',
        a: 'Es berechnet die wahrgenommene Helligkeit jedes Bildpunkts — ein Verfahren, das die ursprünglichen Kontraste erhält, sodass ein grünes Logo und ein blauer Hintergrund nicht im selben Grauton landen. Drei Auflösungen stehen zur Wahl, von 150 dpi für den Bildschirm bis 300 dpi für den professionellen Druck.',
      },
      {
        q: 'Bleibt der Text im Graustufen-PDF markierbar?',
        a: 'Nein, die Umwandlung erzeugt ein Dokument aus Bildern: Der Text ist nicht mehr markierbar, und eine Texterkennung (OCR) ist nötig, um ihn wieder durchsuchbar zu machen. Das ist der Kompromiss dieser Methode, die die Kontraste originalgetreu erhält.',
      },
      {
        q: 'Welche Auflösung sollte man wählen, und ist die Verarbeitung kostenlos?',
        a: '150 dpi eignet sich für die Bildschirmlektüre, 300 dpi für den professionellen Druck bei grösserer Dateigrösse. Das Werkzeug ist kostenlos, und die Berechnung erfolgt in Ihrem Browser, ohne das Dokument an einen Server zu senden.',
      },
          {
        q: 'Welche Umrechnungsformel wird verwendet?',
        a: 'Die empfundene Luminanz (Rec. 601), die Rot, Grün und Blau nach der Empfindlichkeit des Auges gewichtet, statt einen Mittelwert zu bilden. Eine rote und eine blaue Fläche mit demselben «Mittelwert» wirken für das Auge nicht gleich hell; diese Gewichtung verhindert, dass sie in Grau identisch und unlesbar herauskommen.',
      },
      {
        q: 'Welche Auflösung soll man wählen?',
        a: '220 dpi ist der empfohlene Ausgleich: scharfer Text im Druck, vertretbare Dateigrösse. 150 dpi genügt für die Bildschirmlektüre oder einen Entwurfsdruck. 300 dpi zielt auf professionelle Qualität, mit einer rund doppelt so grossen Datei wie bei 220.',
      },
      {
        q: 'Warum ein Dokument in Graustufen umwandeln?',
        a: 'Zuerst für den Druck: Ein Schwarz-Weiss-Drucker gibt manche Farben schlecht wieder, und ein helles Gelb kann ganz verschwinden. Das Graubild vor dem Druck zu prüfen erspart die Entdeckung des Problems auf dreihundert Seiten. Ausserdem wird ein Dokument voller farbiger Bildschirmfotos spürbar leichter.',
      },
    ],
    it: [
      {
        q: 'Come converte VellumPDF un PDF a colori in scala di grigi?',
        a: 'Calcola la luminanza percepita di ogni pixel, un metodo che preserva i contrasti originali: un logo verde e uno sfondo blu non finiscono nello stesso grigio. Sono proposte tre risoluzioni, da 150 dpi per lo schermo a 300 dpi per la stampa professionale.',
      },
      {
        q: 'Il PDF in scala di grigi mantiene il testo selezionabile?',
        a: 'No, la conversione produce un documento composto da immagini: il testo non è più selezionabile, ed è necessario un riconoscimento dei caratteri (OCR) per renderlo di nuovo ricercabile. È il compromesso di questo metodo, che preserva fedelmente i contrasti.',
      },
      {
        q: 'Quale risoluzione scegliere, e l’elaborazione è gratuita?',
        a: '150 dpi è adatta alla lettura a schermo, 300 dpi alla stampa professionale con un file più pesante. Lo strumento è gratuito e il calcolo avviene nel Suo browser, senza inviare il documento a un server.',
      },
          {
        q: 'Quale formula di conversione viene usata?',
        a: 'La luminanza percepita (Rec. 601), che pondera rosso, verde e blu secondo la sensibilità dell’occhio invece di fare una media. Un pieno rosso e un pieno blu con la stessa «media» non hanno la stessa chiarezza per l’occhio; questa ponderazione evita che escano identici e illeggibili una volta in grigio.',
      },
      {
        q: 'Quale definizione scegliere?',
        a: '220 dpi è l’equilibrio consigliato: testo nitido in stampa, peso ragionevole. 150 dpi basta per la lettura a schermo o una stampa di bozza. 300 dpi punta alla qualità professionale, con un file circa due volte più pesante che a 220.',
      },
      {
        q: 'Perché convertire un documento in scala di grigi?',
        a: 'Prima di tutto per la stampa: una stampante in bianco e nero rende male certi colori, e un giallo chiaro può sparire del tutto. Verificare la resa in grigio prima di stampare evita di scoprire il problema su trecento pagine. Inoltre alleggerisce sensibilmente un documento pieno di schermate a colori.',
      },
    ],
    en: [
      {
        q: 'How does VellumPDF convert a colour PDF to grayscale?',
        a: 'It computes the perceived luminance of every pixel, a method that preserves the original contrasts — a green logo and a blue background do not end up as the same shade of grey. Three resolutions are offered, from 150 dpi for on-screen reading to 300 dpi for professional printing.',
      },
      {
        q: 'Does the grayscale PDF keep its text selectable?',
        a: 'No, the conversion produces a document made of images: the text is no longer selectable, and optical character recognition (OCR) is needed to make it searchable again. That is the trade-off of this method, which faithfully preserves the contrasts.',
      },
      {
        q: 'Which resolution should I choose, and is the processing free?',
        a: '150 dpi suits on-screen reading, 300 dpi suits professional printing at the cost of a larger file. The tool is free, and the calculation happens in your browser, without the document being sent to a server.',
      },
          {
        q: 'Which conversion formula is used?',
        a: 'Perceived luminance (Rec. 601), which weights red, green and blue according to the eye’s sensitivity rather than taking an average. A red block and a blue block with the same “average” do not look equally light; this weighting stops them coming out identical and unreadable once in grey.',
      },
      {
        q: 'Which resolution should I choose?',
        a: '220 dpi is the recommended balance: crisp text in print, reasonable file size. 150 dpi is enough for on-screen reading or a draft print. 300 dpi targets professional quality, with a file about twice as heavy as at 220.',
      },
      {
        q: 'Why convert a document to greyscale?',
        a: 'For printing, first of all: a black-and-white printer renders some colours badly, and a light yellow can vanish altogether. Checking the grey rendering before printing saves you discovering the problem across three hundred pages. It also makes a document full of colour screenshots noticeably lighter.',
      },
    ],
    es: [
      {
        q: '¿Cómo convierte VellumPDF un PDF en color a escala de grises?',
        a: 'Calcula la luminancia percibida de cada píxel, un método que preserva los contrastes originales: un logotipo verde y un fondo azul no terminan en el mismo tono de gris. Se ofrecen tres resoluciones, de 150 dpi para pantalla a 300 dpi para impresión profesional.',
      },
      {
        q: '¿El PDF en escala de grises conserva un texto seleccionable?',
        a: 'No, la conversión produce un documento compuesto por imágenes: el texto ya no es seleccionable, y es necesario un reconocimiento de caracteres (OCR) para volver a hacerlo localizable. Es la contrapartida de este método, que preserva fielmente los contrastes.',
      },
      {
        q: '¿Qué resolución elegir, y el procesamiento es gratuito?',
        a: '150 dpi es adecuada para la lectura en pantalla, 300 dpi para una impresión profesional con un archivo más pesado. La herramienta es gratuita y el cálculo se realiza en su navegador, sin enviar el documento a un servidor.',
      },
      {
        q: '¿Qué fórmula de conversión se utiliza?',
        a: 'La luminancia percibida (Rec. 601), que pondera el rojo, el verde y el azul según la sensibilidad del ojo en lugar de hacer un promedio. Un color rojo plano y un azul plano con el mismo «promedio» no tienen la misma claridad para el ojo; esta ponderación evita que salgan idénticos e ilegibles una vez en gris.',
      },
      {
        q: '¿Qué resolución elegir?',
        a: '220 dpi es el equilibrio recomendado: texto nítido en la impresión, peso razonable. 150 dpi basta para una lectura en pantalla o una impresión de borrador. 300 dpi apunta a la calidad profesional, con un archivo aproximadamente el doble de pesado que a 220.',
      },
      {
        q: '¿Por qué convertir un documento a escala de grises?',
        a: 'Para la impresión, ante todo: una impresora en blanco y negro a veces reproduce mal ciertos colores, y un amarillo claro puede desaparecer por completo. Comprobar el resultado en gris antes de imprimir evita descubrir el problema en trescientas páginas. Esto también aligera notablemente un documento lleno de capturas de pantalla en color.',
      },
    ],
    pt: [
      {
        q: 'Como o VellumPDF converte um PDF colorido em tons de cinza?',
        a: 'Ele calcula a luminância percebida de cada pixel, um método que preserva os contrastes originais: um logotipo verde e um fundo azul não acabam no mesmo tom de cinza. São oferecidas três resoluções, de 150 dpi para a tela a 300 dpi para impressão profissional.',
      },
      {
        q: 'O PDF em tons de cinza mantém um texto selecionável?',
        a: 'Não, a conversão produz um documento composto de imagens: o texto deixa de ser selecionável, e é preciso um reconhecimento de caracteres (OCR) para torná-lo pesquisável de novo. É a contrapartida deste método, que preserva fielmente os contrastes.',
      },
      {
        q: 'Que resolução escolher, e o processamento é gratuito?',
        a: '150 dpi é adequada para a leitura na tela, 300 dpi para uma impressão profissional com um arquivo mais pesado. A ferramenta é gratuita e o cálculo é feito no seu navegador, sem enviar o documento a um servidor.',
      },
      {
        q: 'Que fórmula de conversão é usada?',
        a: 'A luminância percebida (Rec. 601), que pondera o vermelho, o verde e o azul segundo a sensibilidade do olho em vez de fazer uma média. Um vermelho chapado e um azul chapado com a mesma «média» não têm a mesma claridade para o olho; essa ponderação evita que saiam idênticos e ilegíveis depois de passar para o cinza.',
      },
      {
        q: 'Que resolução escolher?',
        a: '220 dpi é o equilíbrio recomendado: texto nítido na impressão, peso razoável. 150 dpi basta para uma leitura na tela ou uma impressão de rascunho. 300 dpi mira a qualidade profissional, com um arquivo cerca de duas vezes mais pesado que em 220.',
      },
      {
        q: 'Por que converter um documento em tons de cinza?',
        a: 'Para a impressão, antes de tudo: uma impressora em preto e branco às vezes reproduz mal certas cores, e um amarelo claro pode desaparecer por completo. Conferir o resultado em cinza antes de imprimir evita descobrir o problema em trezentas páginas. Isso também deixa bem mais leve um documento cheio de capturas de tela coloridas.',
      },
    ],
    hi: [
      {
        q: 'VellumPDF रंगीन PDF को ग्रे के स्तरों में कैसे बदलता है?',
        a: 'वह हर पिक्सेल की अनुभूत ल्यूमिनेंस निकालता है, एक तरीक़ा जो मूल कंट्रास्ट बचाए रखता है: हरा लोगो और नीली पृष्ठभूमि एक ही ग्रे में नहीं पहुँचते। तीन रिज़ॉल्यूशन मिलते हैं, स्क्रीन के लिए 150 dpi से पेशेवर प्रिंट के लिए 300 dpi तक।',
      },
      {
        q: 'क्या ग्रे के स्तरों वाली PDF में टेक्स्ट चुनने योग्य रहता है?',
        a: 'नहीं, रूपांतरण इमेज से बना दस्तावेज़ देता है: टेक्स्ट अब चुनने योग्य नहीं रहता, और उसे फिर खोजने योग्य बनाने के लिए अक्षर पहचान (OCR) चाहिए। यही इस विधि का समझौता है जो कंट्रास्ट को हूबहू बचाती है।',
      },
      {
        q: 'कौन-सा रिज़ॉल्यूशन चुनें, और क्या प्रक्रिया मुफ़्त है?',
        a: 'स्क्रीन पर पढ़ने के लिए 150 dpi ठीक है, पेशेवर प्रिंट के लिए 300 dpi, जिसकी फ़ाइल ज़्यादा भारी होती है। टूल मुफ़्त है और गणना आपके ब्राउज़र में होती है, दस्तावेज़ किसी सर्वर को भेजे बिना।',
      },
      {
        q: 'रूपांतरण का कौन-सा सूत्र इस्तेमाल होता है?',
        a: 'अनुभूत ल्यूमिनेंस (Rec. 601), जो औसत निकालने के बजाय आँख की संवेदनशीलता के हिसाब से लाल, हरे और नीले को भार देती है। समान “औसत” वाले लाल और नीले सपाट रंगों की चमक आँख को एक-सी नहीं लगती; यह भार उन्हें ग्रे में एक-जैसा और अपठनीय निकलने से बचाता है।',
      },
      {
        q: 'कौन-सा रिज़ॉल्यूशन चुनें?',
        a: '220 dpi अनुशंसित संतुलन है: प्रिंट में साफ़ टेक्स्ट, वज़न ठीक-ठाक। 150 dpi स्क्रीन पर पढ़ने या ड्राफ़्ट प्रिंट के लिए काफ़ी है। 300 dpi पेशेवर गुणवत्ता का निशाना है, फ़ाइल लगभग 220 की तुलना में दोगुनी भारी।',
      },
      {
        q: 'दस्तावेज़ को ग्रे के स्तरों में क्यों बदलें?',
        a: 'पहले तो प्रिंट के लिए: श्वेत-श्याम प्रिंटर कुछ रंगों को कभी बुरी तरह दिखाता है, और हल्का पीला निकलते-निकलते ग़ायब हो सकता है। प्रिंट से पहले ग्रे में रेंडर जाँच लेने से यह दिक़्क़त तीन सौ पृष्ठों पर पता चलने से बचती है। इससे रंगीन स्क्रीनशॉट से भरा दस्तावेज़ भी काफ़ी हल्का हो जाता है।',
      },
    ],
    ar: [
      {
        q: 'كيف يحوّل VellumPDF ملف PDF ملونًا إلى تدرجات الرمادي؟',
        a: 'يحسب الإضاءة المُدرَكة لكل بكسل، وهي طريقة تحفظ التباينات الأصلية: فلا يصبح شعار أخضر وخلفية زرقاء بدرجة الرمادي نفسها. وتُعرض ثلاث دقات، من 150 dpi للشاشة إلى 300 dpi للطباعة الاحترافية.',
      },
      {
        q: 'هل يحتفظ ملف PDF بتدرجات الرمادي بنص قابل للتحديد؟',
        a: 'لا، ينتج التحويل مستندًا مكوّنًا من صور: فلا يبقى النص قابلًا للتحديد، ويلزم تعرّف على الحروف (OCR) لجعله قابلًا للبحث من جديد. وهذا هو مقابل هذه الطريقة التي تحفظ التباينات بأمانة.',
      },
      {
        q: 'أي دقة أختار، وهل المعالجة مجانية؟',
        a: 'تناسب 150 dpi القراءة على الشاشة، و300 dpi الطباعة الاحترافية بملف أثقل. والأداة مجانية ويجري الحساب داخل متصفحك، دون إرسال المستند إلى خادم.',
      },
      {
        q: 'أي صيغة تحويل تُستخدم؟',
        a: 'الإضاءة المُدرَكة (Rec. 601)، التي توازن الأحمر والأخضر والأزرق بحسب حساسية العين بدل أخذ متوسط. فمساحتان صلبتان حمراء وزرقاء بالمتوسط نفسه لا تملكان الوضوح نفسه للعين؛ ويتفادى هذا الوزن أن تظهرا متطابقتين وغير مقروءتين بعد التحويل إلى الرمادي.',
      },
      {
        q: 'أي دقة أختار؟',
        a: '220 dpi هي التوازن الموصى به: نص واضح عند الطباعة، ووزن معقول. وتكفي 150 dpi للقراءة على الشاشة أو لطباعة مسودة. وتستهدف 300 dpi الجودة الاحترافية، بملف أثقل بنحو مرتين من 220.',
      },
      {
        q: 'لماذا نحوّل مستندًا إلى تدرجات الرمادي؟',
        a: 'للطباعة، أولًا: فقد تعرض الطابعة بالأسود والأبيض بعض الألوان بشكل سيئ، وقد يختفي أصفر فاتح عند الإخراج. والتحقق من العرض بالرمادي قبل الطباعة يجنّب اكتشاف المشكلة على ثلاثمئة صفحة. كما يخفف ذلك بشكل ملحوظ مستندًا مليئًا بلقطات شاشة ملونة.',
      },
    ],
    th: [
      {
        q: 'VellumPDF แปลง PDF สีเป็นระดับสีเทาอย่างไร',
        a: 'คำนวณความสว่างที่รับรู้ของแต่ละพิกเซล ซึ่งเป็นวิธีที่รักษาคอนทราสต์เดิมไว้ โลโก้สีเขียวกับพื้นหลังสีน้ำเงินจะไม่กลายเป็นสีเทาเดียวกัน มีความละเอียดสามระดับ ตั้งแต่ 150 dpi สำหรับหน้าจอไปจนถึง 300 dpi สำหรับการพิมพ์มืออาชีพ',
      },
      {
        q: 'PDF ระดับสีเทาคงข้อความที่เลือกได้หรือไม่',
        a: 'ไม่ การแปลงสร้างเอกสารที่ประกอบด้วยรูปภาพ ข้อความจึงเลือกไม่ได้อีก และต้องใช้การรู้จำอักขระ (OCR) เพื่อให้ค้นหาได้อีกครั้ง นี่คือข้อแลกเปลี่ยนของวิธีนี้ที่รักษาคอนทราสต์ได้อย่างถูกต้อง',
      },
      {
        q: 'ควรเลือกความละเอียดใด และการประมวลผลฟรีหรือไม่',
        a: '150 dpi เหมาะสำหรับอ่านบนหน้าจอ 300 dpi สำหรับการพิมพ์มืออาชีพ โดยไฟล์จะหนักกว่า เครื่องมือฟรีและการคำนวณทำในเบราว์เซอร์ของคุณ โดยไม่ส่งเอกสารไปยังเซิร์ฟเวอร์',
      },
      {
        q: 'ใช้สูตรแปลงใด',
        a: 'ความสว่างที่รับรู้ (Rec. 601) ซึ่งถ่วงน้ำหนักแดง เขียว และน้ำเงินตามความไวของตา แทนที่จะเฉลี่ย พื้นสีแดงกับพื้นสีน้ำเงินที่มี “ค่าเฉลี่ย” เท่ากันไม่ได้สว่างเท่ากันในสายตา การถ่วงน้ำหนักนี้ช่วยไม่ให้ทั้งสองออกมาเหมือนกันและอ่านไม่ออกเมื่อเป็นสีเทา',
      },
      {
        q: 'ควรเลือกความละเอียดใด',
        a: '220 dpi คือความสมดุลที่แนะนำ ข้อความคมชัดเมื่อพิมพ์ น้ำหนักเหมาะสม 150 dpi เพียงพอสำหรับอ่านบนหน้าจอหรือพิมพ์ฉบับร่าง 300 dpi มุ่งคุณภาพระดับมืออาชีพ โดยไฟล์หนักกว่าที่ 220 ประมาณสองเท่า',
      },
      {
        q: 'ทำไมต้องแปลงเอกสารเป็นระดับสีเทา',
        a: 'ก่อนอื่นเพื่อการพิมพ์ เครื่องพิมพ์ขาวดำบางครั้งแสดงสีบางสีได้ไม่ดี และสีเหลืองอ่อนอาจหายไปเมื่อพิมพ์ออกมา การตรวจดูผลเป็นสีเทาก่อนพิมพ์ช่วยไม่ให้พบปัญหาเมื่อพิมพ์ไปสามร้อยหน้าแล้ว ยังช่วยลดน้ำหนักของเอกสารที่เต็มไปด้วยภาพแคปเจอร์หน้าจอสีสันอีกด้วย',
      },
    ],
    ja: [
      {
        q: 'VellumPDFは、カラーのPDFを、どうやってグレースケールに変換しますか？',
        a: '各ピクセルの知覚される輝度を計算します。元のコントラストを保つ方法で、緑のロゴと青い背景が、同じ灰色になってしまうことはありません。解像度は3段階で、画面向けの150 dpiから、プロの印刷向けの300 dpiまでです。',
      },
      {
        q: 'グレースケールにしたPDFは、選択できるテキストを保ちますか？',
        a: 'いいえ。変換は、画像で構成されたドキュメントを作ります。テキストは選択できなくなり、再び検索できるようにするには、文字認識（OCR）が必要です。コントラストを忠実に保つこの方法の、引き換えです。',
      },
      {
        q: 'どの解像度を選べばよいですか？ 処理は無料ですか？',
        a: '画面での閲覧には150 dpiが適しています。プロの印刷なら300 dpiですが、ファイルは重くなります。ツールは無料で、計算はお使いのブラウザー内で行われ、ドキュメントがサーバーに送られることはありません。',
      },
      {
        q: 'どの変換式が使われますか？',
        a: '知覚される輝度（Rec. 601）です。赤、緑、青を、平均するのではなく、目の感度に応じて重みづけします。同じ「平均」を持つ、ベタの赤とベタの青は、目には同じ明るさに見えません。この重みづけが、灰色にしたあとで、それらが同じになって読めなくなることを防ぎます。',
      },
      {
        q: 'どの解像度を選べばよいですか？',
        a: 'おすすめのバランスは220 dpiです。印刷で文字が鮮明で、重さも手ごろです。150 dpiは、画面での閲覧や、下書きの印刷に十分です。300 dpiは、プロ品質を目指すもので、ファイルは、220 dpiの約2倍の重さになります。',
      },
      {
        q: 'なぜ、ドキュメントをグレースケールに変換するのですか？',
        a: 'まず、印刷のためです。白黒のプリンターは、ある種の色をうまく再現しないことがあり、明るい黄色が、完全に消えてしまうこともあります。印刷する前に、灰色での結果を確認すれば、300ページ刷ってから問題に気づくことを避けられます。また、色付きのスクリーンショットだらけのドキュメントが、ずっと軽くなります。',
      },
    ],
    uk: [
      {
        q: 'Як VellumPDF конвертує кольоровий PDF у відтінки сірого?',
        a: 'Він обчислює сприйману яскравість кожного пікселя: метод, що зберігає початкові контрасти, тож зелений логотип і синє тло не опиняються тим самим сірим. Пропонуються три роздільні здатності, від 150 dpi для екрана до 300 dpi для професійного друку.',
      },
      {
        q: 'Чи PDF у відтінках сірого зберігає текст, придатний для виділення?',
        a: 'Ні, конвертація створює документ, що складається із зображень: текст більше не придатний для виділення, а розпізнавання символів (OCR) потрібне, щоб знову зробити його придатним для пошуку. Це компроміс цього методу, який вірно зберігає контрасти.',
      },
      {
        q: 'Яку роздільну здатність обрати і чи обробка безкоштовна?',
        a: '150 dpi підходить для читання на екрані, 300 dpi для професійного друку, з важчим файлом. Інструмент безкоштовний, а обчислення відбувається у Вашому браузері, без надсилання документа на сервер.',
      },
      {
        q: 'Яка формула конвертації використовується?',
        a: 'Сприйнята яскравість (Rec. 601), яка зважує червоний, зелений і синій відповідно до чутливості ока, а не обчислює середнє. Суцільна червона й суцільна синя заливки з однаковим «середнім» не мають однакової світлоти для ока; це зважування не дає їм вийти однаковими й нечитабельними в сірому.',
      },
      {
        q: 'Яку роздільну здатність обрати?',
        a: '220 dpi — рекомендований баланс: чіткий текст під час друку, прийнятна вага. 150 dpi достатньо для читання на екрані чи чернеткового друку. 300 dpi націлена на професійну якість, із файлом приблизно вдвічі важчим, ніж за 220.',
      },
      {
        q: 'Навіщо переводити документ у відтінки сірого?',
        a: 'Передусім для друку: чорно-білий принтер іноді погано передає деякі кольори, а світло-жовтий може зникнути на виході. Перевірка вигляду в сірому перед друком уникає виявлення проблеми на трьохстах сторінках. Це також помітно полегшує документ, повний кольорових знімків екрана.',
      },
    ],
    ko: [
      {
        q: 'VellumPDF는 컬러 PDF를 회색조로 어떻게 변환하나요?',
        a: '각 픽셀의 지각 휘도를 계산하며, 이 방식은 원래의 대비를 보존합니다. 초록색 로고와 파란색 배경이 같은 회색 톤이 되지 않습니다. 화면용 150 dpi부터 전문 인쇄용 300 dpi까지 세 가지 해상도가 제공됩니다.',
      },
      {
        q: '회색조 PDF에서도 텍스트를 선택할 수 있나요?',
        a: '아니요, 변환하면 이미지로 이루어진 문서가 만들어져 텍스트를 선택할 수 없으며, 다시 검색할 수 있게 하려면 문자 인식(OCR)이 필요합니다. 대비를 충실하게 보존하는 이 방식의 대가입니다.',
      },
      {
        q: '어떤 해상도를 선택해야 하나요? 처리는 무료인가요?',
        a: '화면으로 읽기에는 150 dpi가 알맞고, 파일이 더 무거워지는 대신 전문 인쇄에는 300 dpi가 알맞습니다. 도구는 무료이며 계산은 문서를 서버로 보내지 않고 브라우저에서 이루어집니다.',
      },
      {
        q: '어떤 변환 공식을 사용하나요?',
        a: '지각 휘도(Rec. 601)이며, 평균을 내는 대신 눈의 민감도에 따라 빨강, 초록, 파랑에 가중치를 둡니다. 같은 「평균」을 가진 순수한 빨강과 순수한 파랑은 눈에는 밝기가 같지 않습니다. 이 가중치 덕분에 회색으로 바꾼 뒤에 둘이 똑같아 읽을 수 없게 되는 일을 피합니다.',
      },
      {
        q: '어떤 해상도를 선택해야 하나요?',
        a: '220 dpi가 권장하는 균형입니다: 인쇄했을 때 텍스트가 선명하고 용량도 적당합니다. 150 dpi는 화면으로 읽거나 초안을 인쇄하기에 충분합니다. 300 dpi는 전문 인쇄 품질을 목표로 하며 파일이 220 dpi보다 약 두 배 무겁습니다.',
      },
      {
        q: '문서를 왜 회색조로 변환하나요?',
        a: '무엇보다 인쇄를 위해서입니다. 흑백 프린터는 일부 색을 제대로 재현하지 못하며, 연한 노란색은 완전히 사라질 수도 있습니다. 인쇄하기 전에 회색조로 결과를 확인하면 300페이지를 인쇄한 뒤에야 문제를 알게 되는 일을 막을 수 있습니다. 컬러 화면 캡처가 가득한 문서가 훨씬 가벼워지기도 합니다.',
      },
    ],
    ru: [
      {
        q: 'Как VellumPDF преобразует цветной PDF в оттенки серого?',
        a: 'Он вычисляет воспринимаемую яркость каждого пикселя — метод, который сохраняет исходные контрасты: зелёный логотип и синий фон не получают один и тот же серый. Предлагаются три разрешения — от 150 dpi для экрана до 300 dpi для профессиональной печати.',
      },
      {
        q: 'Сохраняет ли PDF в оттенках серого выделяемый текст?',
        a: 'Нет, преобразование создаёт документ, состоящий из изображений: текст больше нельзя выделять, и для того, чтобы по нему снова можно было искать, нужно распознавание символов (OCR). Это компромисс метода, который точно сохраняет контрасты.',
      },
      {
        q: 'Какое разрешение выбрать, и бесплатна ли обработка?',
        a: '150 dpi подходит для чтения с экрана, 300 dpi — для профессиональной печати с более тяжёлым файлом. Инструмент бесплатный, а вычисление происходит в вашем браузере, без отправки документа на сервер.',
      },
      {
        q: 'Какая формула преобразования используется?',
        a: 'Воспринимаемая яркость (Rec. 601), которая взвешивает красный, зелёный и синий цвета по чувствительности глаза, а не просто усредняет. Красная и синяя заливки с одним и тем же «средним» не одинаково светлы для глаза; это взвешивание не даёт им выйти одинаковыми и нечитаемыми в сером.',
      },
      {
        q: 'Какое разрешение выбрать?',
        a: '220 dpi — рекомендуемый баланс: чёткий текст при печати, разумный вес. 150 dpi достаточно для чтения с экрана или черновой печати. 300 dpi нацелено на профессиональное качество, с файлом примерно вдвое тяжелее, чем при 220.',
      },
      {
        q: 'Зачем переводить документ в оттенки серого?',
        a: 'Прежде всего для печати: чёрно-белый принтер порой плохо передаёт некоторые цвета, и светло-жёлтый может исчезнуть на выходе. Проверка вида в сером перед печатью избавляет от неприятного открытия на трёхстах страницах. Это также заметно облегчает документ, полный цветных снимков экрана.',
      },
    ],
    zh: [
      {
        q: 'VellumPDF 如何把彩色 PDF 转换为灰度？',
        a: '它会计算每个像素的感知亮度，这种方法能保留原有的对比度：绿色的徽标和蓝色的背景，不会变成同一种灰色。提供三种分辨率，从适合屏幕的 150 dpi，到适合专业打印的 300 dpi。',
      },
      {
        q: '灰度的 PDF 还保留可选中的文字吗？',
        a: '不保留，转换生成的是由图像组成的文档：文字不能再被选中，需要字符识别（OCR），才能让它重新可以搜索。这就是这种忠实保留对比度的方法的代价。',
      },
      {
        q: '该选哪个分辨率？这项处理是免费的吗？',
        a: '150 dpi 适合在屏幕上阅读，300 dpi 适合专业打印，文件会更大。这个工具免费，计算在您的浏览器中进行，不会把文档发送到服务器。',
      },
      {
        q: '使用的是什么转换公式？',
        a: '感知亮度（Rec. 601），它按人眼的敏感度，对红、绿、蓝加权，而不是取平均。“平均值”相同的红色色块和蓝色色块，在人眼看来，明暗并不相同；这种加权，避免了它们变成灰色之后，显得一模一样而无法分辨。',
      },
      {
        q: '该选哪个分辨率？',
        a: '220 dpi 是推荐的平衡之选：打印时文字清晰，大小适中。150 dpi 足够在屏幕上阅读，或打印草稿。300 dpi 面向专业品质，文件大约是 220 dpi 的两倍。',
      },
      {
        q: '为什么要把文档转为灰度？',
        a: '首先是为了打印：黑白打印机有时会把某些颜色处理得很差，浅黄色可能在输出时消失不见。在打印之前，先检查灰度下的效果，就能避免在三百页上才发现问题。这也能明显减小一份布满彩色截图的文档的体积。',
      },
    ],
    pl: [
      {
        q: 'Jak VellumPDF konwertuje kolorowy plik PDF na skalę szarości?',
        a: 'Oblicza postrzeganą luminancję każdego piksela, metodę zachowującą oryginalne kontrasty: zielone logo i niebieskie tło nie kończą w tym samym odcieniu szarości. Proponowane są trzy rozdzielczości, od 150 dpi na ekran do 300 dpi do druku profesjonalnego.',
      },
      {
        q: 'Czy plik PDF w skali szarości zachowuje zaznaczalny tekst?',
        a: 'Nie, konwersja tworzy dokument złożony z obrazów: tekst przestaje być zaznaczalny, a rozpoznawanie znaków (OCR) jest potrzebne, aby znów stał się przeszukiwalny. To konsekwencja tej metody, która wiernie zachowuje kontrasty.',
      },
      {
        q: 'Jaką rozdzielczość wybrać, i czy przetwarzanie jest darmowe?',
        a: '150 dpi wystarcza do czytania na ekranie, 300 dpi do druku profesjonalnego, z cięższym plikiem. Narzędzie jest darmowe, a obliczenia wykonuje Twoja przeglądarka, bez wysyłania dokumentu na serwer.',
      },
      {
        q: 'Jaki wzór konwersji jest używany?',
        a: 'Postrzegana luminancja (Rec. 601), która waży czerwony, zielony i niebieski według czułości oka zamiast robić zwykłą średnią. Jednolita czerwień i jednolity błękit o tej samej „średniej” nie mają tej samej jasności dla oka; ta waga zapobiega temu, by wyszły identyczne i nieczytelne po zamianie na szarość.',
      },
      {
        q: 'Jaką rozdzielczość wybrać?',
        a: '220 dpi to zalecana równowaga: ostry tekst w druku, rozsądna waga. 150 dpi wystarcza do czytania na ekranie albo wydruku roboczego. 300 dpi celuje w jakość profesjonalną, z plikiem około dwa razy cięższym niż przy 220.',
      },
      {
        q: 'Dlaczego konwertować dokument na skalę szarości?',
        a: 'Przede wszystkim do druku: drukarka czarno-biała czasem źle odwzorowuje niektóre kolory, a jasny żółty może całkowicie zniknąć. Sprawdzenie wyniku w szarości przed drukiem pozwala uniknąć odkrycia problemu na trzystu stronach. To też znacznie odciąża dokument pełen kolorowych zrzutów ekranu.',
      },
    ],
    tr: [
      {
        q: 'VellumPDF renkli bir PDF’i gri tonlamaya nasıl dönüştürür?',
        a: 'Her pikselin algılanan parlaklığını hesaplar, orijinal kontrastları koruyan bir yöntem: yeşil bir logo ve mavi bir arka plan aynı gri tonunda bitmez. Ekran için 150 dpi’den profesyonel baskı için 300 dpi’ye kadar üç çözünürlük sunulur.',
      },
      {
        q: 'Gri tonlamalı PDF seçilebilir metni koruyor mu?',
        a: 'Hayır, dönüşüm görsellerden oluşan bir belge üretir: metin seçilebilir olmaktan çıkar ve tekrar aranabilir hale getirmek için bir karakter tanıma (OCR) gerekir. Bu, kontrastları sadakatle koruyan bu yöntemin bedelidir.',
      },
      {
        q: 'Hangi çözünürlük seçilmeli, ve işlem ücretsiz mi?',
        a: '150 dpi ekranda okuma için uygundur, 300 dpi daha ağır bir dosyayla profesyonel baskı için. Araç ücretsizdir ve hesaplama tarayıcınızda yapılır, belgeyi bir sunucuya göndermeden.',
      },
      {
        q: 'Hangi dönüşüm formülü kullanılıyor?',
        a: 'Bir ortalama yapmak yerine kırmızı, yeşil ve maviyi gözün duyarlılığına göre ağırlıklandıran algılanan parlaklık (Rec. 601). Aynı «ortalamaya» sahip düz bir kırmızı ve düz bir mavi, göze aynı parlaklıkta görünmez; bu ağırlıklandırma, gri’ye geçtikten sonra aynı ve okunaksız çıkmalarını önler.',
      },
      {
        q: 'Hangi çözünürlük seçilmeli?',
        a: '220 dpi önerilen dengedir: baskıda net metin, makul ağırlık. 150 dpi, ekranda bir okuma veya bir taslak baskı için yeterlidir. 300 dpi, 220’dekinden yaklaşık iki kat daha ağır bir dosyayla profesyonel kaliteyi hedefler.',
      },
      {
        q: 'Bir belge neden gri tonlamaya dönüştürülür?',
        a: 'Her şeyden önce baskı için: siyah beyaz bir yazıcı bazen belirli renkleri kötü yeniden üretir, ve açık bir sarı tamamen kaybolabilir. Yazdırmadan önce sonucu gri’de kontrol etmek, sorunu üç yüz sayfada keşfetmeyi önler. Bu ayrıca renkli ekran görüntüleriyle dolu bir belgeyi çok daha hafif yapar.',
      },
    ],
    id: [
      {
        q: 'Bagaimana VellumPDF mengonversi PDF berwarna menjadi skala abu-abu?',
        a: 'Alat ini menghitung luminansi yang dipersepsikan dari setiap piksel, metode yang mempertahankan kontras asli: logo hijau dan latar biru tidak berakhir pada abu-abu yang sama. Tiga resolusi ditawarkan, dari 150 dpi untuk layar hingga 300 dpi untuk pencetakan profesional.',
      },
      {
        q: 'Apakah PDF dalam skala abu-abu mempertahankan teks yang dapat dipilih?',
        a: 'Tidak, konversi menghasilkan dokumen yang terdiri dari gambar: teks tidak lagi dapat dipilih, dan pengenalan karakter (OCR) diperlukan untuk membuatnya dapat dicari lagi. Ini adalah kompromi dari metode yang mempertahankan kontras secara setia ini.',
      },
      {
        q: 'Resolusi apa yang sebaiknya dipilih, dan apakah pemrosesan ini gratis?',
        a: '150 dpi cocok untuk pembacaan di layar, 300 dpi untuk pencetakan profesional dengan berkas yang lebih berat. Alat ini gratis dan perhitungan dilakukan di peramban Anda, tanpa mengirim dokumen ke server.',
      },
      {
        q: 'Rumus konversi apa yang digunakan?',
        a: 'Luminansi yang dipersepsikan (Rec. 601), yang memberi bobot pada merah, hijau, dan biru sesuai sensitivitas mata alih-alih menghitung rata-rata sederhana. Warna merah datar dan biru datar dengan «rata-rata» yang sama tidak memiliki kecerahan yang sama di mata; pembobotan ini mencegah keduanya tampak identik dan sulit dibaca setelah menjadi abu-abu.',
      },
      {
        q: 'Resolusi apa yang sebaiknya dipilih?',
        a: '220 dpi adalah keseimbangan yang direkomendasikan: teks tajam saat dicetak, ukuran berkas wajar. 150 dpi cukup untuk pembacaan di layar atau cetakan draf. 300 dpi menargetkan kualitas profesional, dengan berkas sekitar dua kali lebih berat dibanding 220.',
      },
      {
        q: 'Mengapa mengubah dokumen menjadi skala abu-abu?',
        a: 'Untuk pencetakan, pertama-tama: printer hitam putih terkadang menampilkan warna tertentu dengan buruk, dan kuning muda bisa menghilang saat dicetak. Memeriksa tampilan dalam abu-abu sebelum mencetak menghindari penemuan masalah pada tiga ratus halaman. Ini juga secara signifikan meringankan dokumen yang penuh dengan tangkapan layar berwarna.',
      },
    ],
    nl: [
      {
        q: 'Hoe zet VellumPDF een kleuren-pdf om naar grijstinten?',
        a: 'Hij berekent de waargenomen helderheid van elke pixel, een methode die de oorspronkelijke contrasten behoudt: een groen logo en een blauwe achtergrond komen niet in dezelfde grijstint terecht. Er worden drie resoluties aangeboden, van 150 dpi voor beeldscherm tot 300 dpi voor professioneel drukwerk.',
      },
      {
        q: 'Blijft de tekst selecteerbaar in de pdf in grijstinten?',
        a: 'Nee, de conversie levert een document op dat bestaat uit afbeeldingen: de tekst is niet meer selecteerbaar, en er is tekstherkenning (OCR) nodig om hem weer doorzoekbaar te maken. Dat is de keerzijde van deze methode, die de contrasten getrouw behoudt.',
      },
      {
        q: 'Welke resolutie kies ik, en is de verwerking gratis?',
        a: '150 dpi is geschikt voor lezen op het scherm, 300 dpi voor professioneel drukwerk met een zwaarder bestand. De tool is gratis en de berekening gebeurt in uw browser, zonder het document naar een server te sturen.',
      },
      {
        q: 'Welke conversieformule wordt gebruikt?',
        a: 'De waargenomen helderheid (Rec. 601), die rood, groen en blauw weegt naar gelang de gevoeligheid van het oog in plaats van een gemiddelde te nemen. Een egale rode en een egale blauwe kleur met hetzelfde „gemiddelde” hebben niet dezelfde helderheid voor het oog; deze weging voorkomt dat ze na de omzetting naar grijs identiek en onleesbaar worden.',
      },
      {
        q: 'Welke resolutie kies ik?',
        a: '220 dpi is de aanbevolen balans: scherpe tekst bij het afdrukken, een redelijk bestandsformaat. 150 dpi volstaat voor lezen op het scherm of een conceptafdruk. 300 dpi mikt op professionele kwaliteit, met een bestand dat ongeveer twee keer zo zwaar is als bij 220.',
      },
      {
        q: 'Waarom een document naar grijstinten omzetten?',
        a: 'Voor het afdrukken, in de eerste plaats: een zwart-witprinter reproduceert bepaalde kleuren soms slecht, en een lichtgeel kan zelfs helemaal verdwijnen. Het resultaat in grijs controleren vóór het afdrukken voorkomt dat u het probleem pas bij driehonderd pagina’s ontdekt. Dit maakt een document vol met gekleurde schermafbeeldingen ook veel lichter.',
      },
    ],
    vi: [
      {
        q: 'VellumPDF chuyển đổi một PDF màu sang thang độ xám như thế nào?',
        a: 'Nó tính toán độ chói cảm nhận của từng điểm ảnh, một phương pháp giữ được độ tương phản gốc: một logo màu xanh lá và một nền màu xanh dương sẽ không cho ra cùng một tông xám. Có ba mức độ phân giải được cung cấp, từ 150 dpi cho màn hình đến 300 dpi cho in ấn chuyên nghiệp.',
      },
      {
        q: 'PDF ở thang độ xám có còn giữ được văn bản có thể chọn không?',
        a: 'Không, việc chuyển đổi tạo ra một tài liệu gồm toàn hình ảnh: văn bản không còn chọn được nữa, và cần đến công cụ nhận dạng ký tự (OCR) để làm cho nó tìm kiếm được trở lại. Đây là sự đánh đổi của phương pháp này, vốn giữ độ tương phản một cách trung thực.',
      },
      {
        q: 'Nên chọn độ phân giải nào, và việc xử lý có miễn phí không?',
        a: '150 dpi phù hợp để đọc trên màn hình, 300 dpi phù hợp cho in ấn chuyên nghiệp nhưng tệp sẽ nặng hơn. Công cụ này miễn phí và việc tính toán diễn ra trong trình duyệt của bạn, không gửi tài liệu lên máy chủ.',
      },
      {
        q: 'Công thức chuyển đổi nào được sử dụng?',
        a: 'Độ chói cảm nhận (Rec. 601), phương pháp gia trọng màu đỏ, xanh lá và xanh dương theo độ nhạy của mắt người thay vì chỉ lấy trung bình. Một mảng màu đỏ đặc và một mảng màu xanh dương đặc có cùng « giá trị trung bình » sẽ không có cùng độ sáng đối với mắt người; cách gia trọng này tránh việc chúng trở nên giống hệt nhau và khó đọc khi chuyển sang xám.',
      },
      {
        q: 'Nên chọn độ phân giải nào?',
        a: '220 dpi là mức cân bằng được khuyến nghị: văn bản sắc nét khi in, dung lượng hợp lý. 150 dpi là đủ để đọc trên màn hình hoặc in bản nháp. 300 dpi hướng đến chất lượng chuyên nghiệp, với tệp nặng gấp khoảng hai lần so với mức 220.',
      },
      {
        q: 'Tại sao nên chuyển một tài liệu sang thang độ xám?',
        a: 'Trước hết là để in ấn: một máy in đen trắng đôi khi hiển thị một số màu không tốt, và một màu vàng nhạt có thể biến mất hoàn toàn khi in ra. Kiểm tra kết quả xám trước khi in giúp tránh phát hiện ra vấn đề này trên ba trăm trang giấy. Điều này cũng làm giảm đáng kể dung lượng của một tài liệu chứa đầy ảnh chụp màn hình có màu.',
      },
    ],
  },
}
