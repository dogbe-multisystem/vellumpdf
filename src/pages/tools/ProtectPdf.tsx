import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, FileText, TriangleAlert } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { encryptPdf, looksEncrypted, type DroitsPdf } from '../../lib/qpdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, SegmentedControl, TextField } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('proteger')!

function passwordLevel(pwd: string): 0 | 1 | 2 | 3 {
  if (!pwd) return 0
  if (pwd.length < 8) return 1
  const hasDigit = /\d/.test(pwd)
  const hasLetter = /[a-zA-Z]/.test(pwd)
  if (pwd.length >= 12 && hasDigit && hasLetter) return 3
  return 2
}

function levelColor(level: number): string {
  if (level === 1) return 'bg-red-500'
  if (level === 2) return 'bg-gold-400'
  if (level === 3) return 'bg-green-500'
  return 'bg-ink-900/10'
}

interface Copy {
  levelLabel: (level: number) => string
  dropLabel: string
  dropLabelReplace: string
  alreadyEncryptedNotice: string
  unlockLinkLabel: string
  passwordField: string
  passwordPlaceholder: string
  confirmField: string
  confirmPlaceholder: string
  passwordMismatch: string
  protectButton: string
  busyMessage: string
  errorGeneric: string
  resultInfoPrefix: string
  resultInfoBold: string
  resultInfoSuffix: string
  resultInfoOpenFree: string
  restrictSectionTitle: string
  restrictSectionHint: string
  noOpenPasswordField: string
  noOpenPasswordHint: string
  ownerPasswordField: string
  ownerPasswordPlaceholder: string
  ownerPasswordHint: string
  printField: string
  printOptions: { value: 'full' | 'low' | 'none'; label: string }[]
  extractField: string
  modifyField: string
  annotateField: string
  formField: string
  assembleField: string
  assembleHint: string
  accessibilityNote: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    levelLabel: (level) => {
      if (level === 1) return 'Mot de passe faible'
      if (level === 2) return 'Mot de passe correct'
      if (level === 3) return 'Mot de passe solide'
      return ''
    },
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    alreadyEncryptedNotice: 'Ce document est déjà chiffré.',
    unlockLinkLabel: 'Déverrouillez-le d’abord',
    passwordField: 'Mot de passe',
    passwordPlaceholder: 'Choisissez un mot de passe',
    confirmField: 'Confirmer le mot de passe',
    confirmPlaceholder: 'Retapez le mot de passe',
    passwordMismatch: 'Les mots de passe ne correspondent pas.',
    protectButton: 'Protéger le document',
    busyMessage: 'Chiffrement de votre document…',
    errorGeneric: 'Impossible de chiffrer ce document. Vérifiez qu’il s’agit bien d’un PDF valide.',
    resultInfoPrefix:
      'Chiffré en AES-256. Sans le mot de passe, le contenu est illisible — ne le perdez pas : nous ne pouvons ',
    resultInfoBold: 'pas',
    resultInfoSuffix: ' le récupérer.',
    resultInfoOpenFree:
      'Le document s’ouvre librement, sans mot de passe, mais ses droits restent restreints comme vous les avez réglés. Seul le mot de passe de propriétaire permet de les lever ; laissé vide, il a été tiré au hasard et n’est connu de personne.',
    restrictSectionTitle: 'Restreindre les droits',
    restrictSectionHint:
      'Un mot de passe de propriétaire distinct et des droits à cocher — sans toucher au mot de passe d’ouverture ci-dessus.',
    noOpenPasswordField: 'Aucun mot de passe d’ouverture',
    noOpenPasswordHint: 'Le document s’ouvre librement ; seuls les droits ci-dessous restent restreints.',
    ownerPasswordField: 'Mot de passe de propriétaire',
    ownerPasswordPlaceholder: 'Facultatif',
    ownerPasswordHint:
      'Protège les droits ci-dessous : sans lui, qui peut ouvrir le document pourrait aussi les retirer. Laissé vide, un mot de passe aléatoire est généré et n’est jamais affiché.',
    printField: 'Impression',
    printOptions: [
      { value: 'full', label: 'Autorisée' },
      { value: 'low', label: 'Basse qualité' },
      { value: 'none', label: 'Interdite' },
    ],
    extractField: 'Copie du texte et des images',
    modifyField: 'Modification du contenu',
    annotateField: 'Commentaires',
    formField: 'Remplissage des formulaires',
    assembleField: 'Assemblage des pages',
    assembleHint: 'Insérer, supprimer ou réorganiser des pages.',
    accessibilityNote:
      'L’extraction pour les lecteurs d’écran reste toujours autorisée, quels que soient ces réglages.',
  },
  de: {
    levelLabel: (level) => {
      if (level === 1) return 'Schwaches Passwort'
      if (level === 2) return 'Passendes Passwort'
      if (level === 3) return 'Starkes Passwort'
      return ''
    },
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    alreadyEncryptedNotice: 'Dieses Dokument ist bereits verschlüsselt.',
    unlockLinkLabel: 'Zuerst entsperren',
    passwordField: 'Passwort',
    passwordPlaceholder: 'Wählen Sie ein Passwort',
    confirmField: 'Passwort bestätigen',
    confirmPlaceholder: 'Passwort erneut eingeben',
    passwordMismatch: 'Die Passwörter stimmen nicht überein.',
    protectButton: 'Dokument schützen',
    busyMessage: 'Ihr Dokument wird verschlüsselt…',
    errorGeneric:
      'Dieses Dokument kann nicht verschlüsselt werden. Prüfen Sie, ob es sich tatsächlich um ein gültiges PDF handelt.',
    resultInfoPrefix:
      'Mit AES-256 verschlüsselt. Ohne das Passwort ist der Inhalt unlesbar — verlieren Sie es nicht: Wir können es ',
    resultInfoBold: 'nicht',
    resultInfoSuffix: ' wiederherstellen.',
    resultInfoOpenFree:
      'Das Dokument öffnet sich frei, ohne Passwort, seine Rechte bleiben aber wie von Ihnen eingestellt eingeschränkt. Nur das Eigentümer-Passwort hebt sie auf; wurde es leer gelassen, ist es zufällig erzeugt worden und niemandem bekannt.',
    restrictSectionTitle: 'Rechte einschränken',
    restrictSectionHint:
      'Ein eigenes Passwort für den Eigentümer und ankreuzbare Rechte — unabhängig vom obigen Öffnungspasswort.',
    noOpenPasswordField: 'Kein Passwort zum Öffnen',
    noOpenPasswordHint: 'Das Dokument lässt sich frei öffnen; nur die Rechte unten bleiben eingeschränkt.',
    ownerPasswordField: 'Eigentümer-Passwort',
    ownerPasswordPlaceholder: 'Freiwillig',
    ownerPasswordHint:
      'Schützt die Rechte unten: Ohne dieses Passwort könnte, wer das Dokument öffnen kann, sie auch aufheben. Bleibt das Feld leer, wird ein zufälliges Passwort erzeugt und nirgends angezeigt.',
    printField: 'Drucken',
    printOptions: [
      { value: 'full', label: 'Erlaubt' },
      { value: 'low', label: 'Niedrige Qualität' },
      { value: 'none', label: 'Verboten' },
    ],
    extractField: 'Kopieren von Text und Bildern',
    modifyField: 'Änderung des Inhalts',
    annotateField: 'Kommentare',
    formField: 'Ausfüllen von Formularen',
    assembleField: 'Zusammenstellen der Seiten',
    assembleHint: 'Seiten einfügen, entfernen oder neu anordnen.',
    accessibilityNote:
      'Die Extraktion für Screenreader bleibt unabhängig von diesen Einstellungen stets erlaubt.',
  },
  it: {
    levelLabel: (level) => {
      if (level === 1) return 'Password debole'
      if (level === 2) return 'Password corretta'
      if (level === 3) return 'Password robusta'
      return ''
    },
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    alreadyEncryptedNotice: 'Questo documento è già cifrato.',
    unlockLinkLabel: 'Lo sblocchi prima',
    passwordField: 'Password',
    passwordPlaceholder: 'Scelga una password',
    confirmField: 'Confermi la password',
    confirmPlaceholder: 'Reinserisca la password',
    passwordMismatch: 'Le password non corrispondono.',
    protectButton: 'Proteggi il documento',
    busyMessage: 'Cifratura del Suo documento in corso…',
    errorGeneric: 'Impossibile cifrare questo documento. Verifichi che sia un PDF valido.',
    resultInfoPrefix:
      'Cifrato in AES-256. Senza la password, il contenuto è illeggibile — non la perda: non possiamo ',
    resultInfoBold: 'in alcun modo',
    resultInfoSuffix: ' recuperarla.',
    resultInfoOpenFree:
      'Il documento si apre liberamente, senza password, ma i suoi diritti restano limitati come li ha impostati. Solo la password del proprietario permette di toglierli; se lasciata vuota, è stata generata a caso e non la conosce nessuno.',
    restrictSectionTitle: 'Limiti i diritti',
    restrictSectionHint:
      'Una password del proprietario distinta e diritti da selezionare — senza toccare la password di apertura qui sopra.',
    noOpenPasswordField: 'Nessuna password di apertura',
    noOpenPasswordHint: 'Il documento si apre liberamente; solo i diritti qui sotto restano limitati.',
    ownerPasswordField: 'Password del proprietario',
    ownerPasswordPlaceholder: 'Facoltativa',
    ownerPasswordHint:
      'Protegge i diritti qui sotto: senza di essa, chi può aprire il documento potrebbe anche rimuoverli. Se lasciata vuota, viene generata una password casuale, mai mostrata.',
    printField: 'Stampa',
    printOptions: [
      { value: 'full', label: 'Autorizzata' },
      { value: 'low', label: 'Bassa qualità' },
      { value: 'none', label: 'Vietata' },
    ],
    extractField: 'Copia del testo e delle immagini',
    modifyField: 'Modifica del contenuto',
    annotateField: 'Commenti',
    formField: 'Compilazione dei moduli',
    assembleField: 'Assemblaggio delle pagine',
    assembleHint: 'Inserire, eliminare o riordinare le pagine.',
    accessibilityNote:
      'L’estrazione per i lettori di schermo resta sempre autorizzata, indipendentemente da questi criteri.',
  },
  en: {
    levelLabel: (level) => {
      if (level === 1) return 'Weak password'
      if (level === 2) return 'Fair password'
      if (level === 3) return 'Strong password'
      return ''
    },
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    alreadyEncryptedNotice: 'This document is already encrypted.',
    unlockLinkLabel: 'Unlock it first',
    passwordField: 'Password',
    passwordPlaceholder: 'Choose a password',
    confirmField: 'Confirm password',
    confirmPlaceholder: 'Retype the password',
    passwordMismatch: 'The passwords do not match.',
    protectButton: 'Protect the document',
    busyMessage: 'Encrypting your document…',
    errorGeneric: 'This document cannot be encrypted. Check that it is a valid PDF.',
    resultInfoPrefix:
      'Encrypted with AES-256. Without the password, the content is unreadable — don’t lose it: we ',
    resultInfoBold: 'cannot',
    resultInfoSuffix: ' recover it.',
    resultInfoOpenFree:
      'The document opens freely, without a password, but its rights stay restricted as you set them. Only the owner password can lift them; if you left it empty, it was generated at random and nobody knows it.',
    restrictSectionTitle: 'Restrict rights',
    restrictSectionHint:
      'A separate owner password and rights you can tick — independent of the opening password above.',
    noOpenPasswordField: 'No password to open',
    noOpenPasswordHint: 'The document opens freely; only the rights below stay restricted.',
    ownerPasswordField: 'Owner password',
    ownerPasswordPlaceholder: 'Optional',
    ownerPasswordHint:
      'Protects the rights below: without it, anyone who can open the document could also remove them. Left blank, a random password is generated and never shown.',
    printField: 'Printing',
    printOptions: [
      { value: 'full', label: 'Allowed' },
      { value: 'low', label: 'Low quality' },
      { value: 'none', label: 'Not allowed' },
    ],
    extractField: 'Copying text and images',
    modifyField: 'Modifying content',
    annotateField: 'Comments',
    formField: 'Filling in forms',
    assembleField: 'Assembling pages',
    assembleHint: 'Inserting, deleting, or reordering pages.',
    accessibilityNote:
      'Extraction for screen readers stays allowed at all times, regardless of these settings.',
  },
  es: {
    levelLabel: (level) => {
      if (level === 1) return 'Contraseña débil'
      if (level === 2) return 'Contraseña correcta'
      if (level === 3) return 'Contraseña robusta'
      return ''
    },
    dropLabel: 'Suelte su PDF aquí',
    dropLabelReplace: 'Reemplazar el PDF',
    alreadyEncryptedNotice: 'Este documento ya está cifrado.',
    unlockLinkLabel: 'Desbloquéelo primero',
    passwordField: 'Contraseña',
    passwordPlaceholder: 'Elija una contraseña',
    confirmField: 'Confirmar la contraseña',
    confirmPlaceholder: 'Vuelva a escribir la contraseña',
    passwordMismatch: 'Las contraseñas no coinciden.',
    protectButton: 'Proteger el documento',
    busyMessage: 'Cifrando su documento…',
    errorGeneric: 'No se puede cifrar este documento. Compruebe que se trata de un PDF válido.',
    resultInfoPrefix:
      'Cifrado en AES-256. Sin la contraseña, el contenido es ilegible — no la pierda: no podemos ',
    resultInfoBold: 'recuperarla',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      'El documento se abre libremente, sin contraseña, pero sus derechos siguen restringidos tal como los definió. Solo la contraseña de propietario permite levantarlos; si la dejó vacía, se generó al azar y nadie la conoce.',
    restrictSectionTitle: 'Restringir los derechos',
    restrictSectionHint:
      'Una contraseña de propietario distinta y derechos que puede marcar — sin tocar la contraseña de apertura anterior.',
    noOpenPasswordField: 'Sin contraseña de apertura',
    noOpenPasswordHint: 'El documento se abre libremente; solo los derechos siguientes quedan restringidos.',
    ownerPasswordField: 'Contraseña de propietario',
    ownerPasswordPlaceholder: 'Opcional',
    ownerPasswordHint:
      'Protege los derechos siguientes: sin ella, quien pueda abrir el documento también podría retirarlos. Si la deja vacía, se genera una contraseña aleatoria que nunca se muestra.',
    printField: 'Impresión',
    printOptions: [
      { value: 'full', label: 'Permitida' },
      { value: 'low', label: 'Baja calidad' },
      { value: 'none', label: 'Prohibida' },
    ],
    extractField: 'Copia del texto y las imágenes',
    modifyField: 'Modificación del contenido',
    annotateField: 'Comentarios',
    formField: 'Relleno de formularios',
    assembleField: 'Composición de las páginas',
    assembleHint: 'Insertar, eliminar o reordenar páginas.',
    accessibilityNote:
      'La extracción para los lectores de pantalla sigue siempre permitida, sea cual sea este ajuste.',
  },
  pt: {
    levelLabel: (level) => {
      if (level === 1) return 'Senha fraca'
      if (level === 2) return 'Senha razoável'
      if (level === 3) return 'Senha forte'
      return ''
    },
    dropLabel: 'Solte o seu PDF aqui',
    dropLabelReplace: 'Substituir o PDF',
    alreadyEncryptedNotice: 'Este documento já está criptografado.',
    unlockLinkLabel: 'Desbloqueie-o primeiro',
    passwordField: 'Senha',
    passwordPlaceholder: 'Escolha uma senha',
    confirmField: 'Confirmar a senha',
    confirmPlaceholder: 'Digite a senha novamente',
    passwordMismatch: 'As senhas não coincidem.',
    protectButton: 'Proteger o documento',
    busyMessage: 'Criptografando o seu documento…',
    errorGeneric: 'Não foi possível criptografar este documento. Verifique se é um PDF válido.',
    resultInfoPrefix:
      'Criptografado em AES-256. Sem a senha, o conteúdo fica ilegível — não a perca: não podemos ',
    resultInfoBold: 'recuperá-la',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      'O documento abre livremente, sem senha, mas os seus direitos continuam restritos como você os definiu. Só a senha de proprietário permite suspendê-los; se ficou vazia, foi gerada aleatoriamente e ninguém a conhece.',
    restrictSectionTitle: 'Restringir os direitos',
    restrictSectionHint:
      'Uma senha de proprietário distinta e direitos que pode marcar — sem tocar na senha de abertura acima.',
    noOpenPasswordField: 'Sem senha de abertura',
    noOpenPasswordHint: 'O documento abre livremente; apenas os direitos abaixo permanecem restritos.',
    ownerPasswordField: 'Senha de proprietário',
    ownerPasswordPlaceholder: 'Opcional',
    ownerPasswordHint:
      'Protege os direitos abaixo: sem ela, quem conseguir abrir o documento também poderia removê-los. Se deixada em branco, uma senha aleatória é gerada e nunca é exibida.',
    printField: 'Impressão',
    printOptions: [
      { value: 'full', label: 'Permitida' },
      { value: 'low', label: 'Baixa qualidade' },
      { value: 'none', label: 'Proibida' },
    ],
    extractField: 'Cópia do texto e das imagens',
    modifyField: 'Modificação do conteúdo',
    annotateField: 'Comentários',
    formField: 'Preenchimento de formulários',
    assembleField: 'Montagem das páginas',
    assembleHint: 'Inserir, excluir ou reordenar páginas.',
    accessibilityNote:
      'A extração para leitores de tela permanece sempre permitida, independentemente destas opções.',
  },
  hi: {
    levelLabel: (level) => {
      if (level === 1) return 'कमज़ोर पासवर्ड'
      if (level === 2) return 'ठीक-ठाक पासवर्ड'
      if (level === 3) return 'मज़बूत पासवर्ड'
      return ''
    },
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    alreadyEncryptedNotice: 'यह दस्तावेज़ पहले से एन्क्रिप्टेड है।',
    unlockLinkLabel: 'पहले इसे अनलॉक करें',
    passwordField: 'पासवर्ड',
    passwordPlaceholder: 'कोई पासवर्ड चुनें',
    confirmField: 'पासवर्ड की पुष्टि करें',
    confirmPlaceholder: 'पासवर्ड दोबारा लिखें',
    passwordMismatch: 'पासवर्ड आपस में मेल नहीं खाते।',
    protectButton: 'दस्तावेज़ सुरक्षित करें',
    busyMessage: 'आपका दस्तावेज़ एन्क्रिप्ट हो रहा है…',
    errorGeneric: 'इस दस्तावेज़ को एन्क्रिप्ट नहीं किया जा सका। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    resultInfoPrefix:
      'AES-256 में एन्क्रिप्टेड। पासवर्ड के बिना सामग्री पढ़ी नहीं जा सकती — उसे खोएँ नहीं: हम उसे वापस ',
    resultInfoBold: 'नहीं',
    resultInfoSuffix: ' ला सकते।',
    resultInfoOpenFree:
      'दस्तावेज़ बिना पासवर्ड के आसानी से खुलता है, पर उसके अधिकार वैसे ही सीमित रहते हैं जैसे आपने तय किए थे। उन्हें सिर्फ़ मालिक का पासवर्ड हटा सकता है; खाली छोड़ने पर वह संयोग से चुना गया था और किसी को पता नहीं है।',
    restrictSectionTitle: 'अधिकार सीमित करें',
    restrictSectionHint:
      'अलग मालिक-पासवर्ड और चुनने के लिए अधिकार — ऊपर के खोलने वाले पासवर्ड को छुए बिना।',
    noOpenPasswordField: 'खोलने के लिए कोई पासवर्ड नहीं',
    noOpenPasswordHint: 'दस्तावेज़ आसानी से खुलता है; सिर्फ़ नीचे के अधिकार सीमित रहते हैं।',
    ownerPasswordField: 'मालिक का पासवर्ड',
    ownerPasswordPlaceholder: 'वैकल्पिक',
    ownerPasswordHint:
      'नीचे के अधिकारों की रक्षा करता है: इसके बिना, जो दस्तावेज़ खोल सकता है वह उन्हें हटा भी सकता है। खाली छोड़ने पर एक यादृच्छिक पासवर्ड बनाया जाता है और कभी दिखाया नहीं जाता।',
    printField: 'प्रिंट',
    printOptions: [
      { value: 'full', label: 'अनुमति है' },
      { value: 'low', label: 'कम गुणवत्ता' },
      { value: 'none', label: 'निषिद्ध' },
    ],
    extractField: 'टेक्स्ट और इमेज की कॉपी',
    modifyField: 'सामग्री में बदलाव',
    annotateField: 'टिप्पणियाँ',
    formField: 'फ़ॉर्म भरना',
    assembleField: 'पृष्ठों को जोड़ना',
    assembleHint: 'पृष्ठ डालना, हटाना या उनका क्रम बदलना।',
    accessibilityNote:
      'स्क्रीन रीडर के लिए निकासी इन सेटिंग्स की परवाह किए बिना हमेशा अनुमत रहती है।',
  },
  ar: {
    levelLabel: (level) => {
      if (level === 1) return 'كلمة مرور ضعيفة'
      if (level === 2) return 'كلمة مرور مقبولة'
      if (level === 3) return 'كلمة مرور قوية'
      return ''
    },
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    alreadyEncryptedNotice: 'هذا المستند مشفّر بالفعل.',
    unlockLinkLabel: 'أزل الحماية عنه أولًا',
    passwordField: 'كلمة المرور',
    passwordPlaceholder: 'اختر كلمة مرور',
    confirmField: 'تأكيد كلمة المرور',
    confirmPlaceholder: 'أعد كتابة كلمة المرور',
    passwordMismatch: 'كلمتا المرور غير متطابقتين.',
    protectButton: 'حماية المستند',
    busyMessage: 'جارٍ تشفير مستندك…',
    errorGeneric: 'تعذّر تشفير هذا المستند. تأكد من أنه ملف PDF صالح.',
    resultInfoPrefix:
      'مشفّر بمعيار AES-256. وبدون كلمة المرور يبقى المحتوى غير مقروء — فلا تفقدها: لا يمكننا ',
    resultInfoBold: 'أبدًا',
    resultInfoSuffix: ' استعادتها.',
    resultInfoOpenFree:
      'يُفتح المستند بحرية، دون كلمة مرور، لكن حقوقه تبقى مقيَّدة كما ضبطتها. وحدها كلمة مرور المالك تتيح رفعها؛ وإذا تُركت فارغة فقد اختيرت عشوائيًا ولا يعرفها أحد.',
    restrictSectionTitle: 'تقييد الحقوق',
    restrictSectionHint:
      'كلمة مرور مالك مستقلة وحقوق يمكن تحديدها — دون المساس بكلمة مرور الفتح أعلاه.',
    noOpenPasswordField: 'بدون كلمة مرور للفتح',
    noOpenPasswordHint: 'يُفتح المستند بحرية؛ ولا تبقى مقيَّدة سوى الحقوق الموضحة أدناه.',
    ownerPasswordField: 'كلمة مرور المالك',
    ownerPasswordPlaceholder: 'اختياري',
    ownerPasswordHint:
      'تحمي الحقوق الموضحة أدناه: وبدونها يستطيع من يفتح المستند أن يرفعها أيضًا. وإذا تُركت فارغة، تُولَّد كلمة مرور عشوائية ولا تُعرض أبدًا.',
    printField: 'الطباعة',
    printOptions: [
      { value: 'full', label: 'مسموحة' },
      { value: 'low', label: 'جودة منخفضة' },
      { value: 'none', label: 'ممنوعة' },
    ],
    extractField: 'نسخ النص والصور',
    modifyField: 'تعديل المحتوى',
    annotateField: 'التعليقات',
    formField: 'تعبئة النماذج',
    assembleField: 'تجميع الصفحات',
    assembleHint: 'إدراج الصفحات أو حذفها أو إعادة ترتيبها.',
    accessibilityNote:
      'يبقى الاستخراج لقارئات الشاشة مسموحًا دائمًا، مهما كانت هذه الإعدادات.',
  },
  th: {
    levelLabel: (level) => {
      if (level === 1) return 'รหัสผ่านอ่อน'
      if (level === 2) return 'รหัสผ่านพอใช้'
      if (level === 3) return 'รหัสผ่านแข็งแรง'
      return ''
    },
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    alreadyEncryptedNotice: 'เอกสารนี้ถูกเข้ารหัสแล้ว',
    unlockLinkLabel: 'โปรดปลดล็อกก่อน',
    passwordField: 'รหัสผ่าน',
    passwordPlaceholder: 'ตั้งรหัสผ่าน',
    confirmField: 'ยืนยันรหัสผ่าน',
    confirmPlaceholder: 'พิมพ์รหัสผ่านอีกครั้ง',
    passwordMismatch: 'รหัสผ่านไม่ตรงกัน',
    protectButton: 'ป้องกันเอกสาร',
    busyMessage: 'กำลังเข้ารหัสเอกสารของคุณ…',
    errorGeneric: 'เข้ารหัสเอกสารนี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    resultInfoPrefix:
      'เข้ารหัสด้วย AES-256 หากไม่มีรหัสผ่าน จะอ่านเนื้อหาไม่ได้ อย่าทำรหัสผ่านหาย เพราะเรา',
    resultInfoBold: 'ไม่สามารถ',
    resultInfoSuffix: 'กู้คืนให้ได้',
    resultInfoOpenFree:
      'เอกสารเปิดได้อย่างอิสระโดยไม่ต้องใช้รหัสผ่าน แต่สิทธิ์ยังถูกจำกัดตามที่คุณตั้งไว้ มีเพียงรหัสผ่านเจ้าของเท่านั้นที่ปลดข้อจำกัดได้ หากเว้นว่างไว้ รหัสนั้นถูกสุ่มขึ้นและไม่มีใครทราบ',
    restrictSectionTitle: 'จำกัดสิทธิ์',
    restrictSectionHint:
      'รหัสผ่านเจ้าของที่แยกต่างหากและสิทธิ์ที่เลือกได้ โดยไม่แตะต้องรหัสผ่านสำหรับเปิดไฟล์ด้านบน',
    noOpenPasswordField: 'ไม่มีรหัสผ่านสำหรับเปิดไฟล์',
    noOpenPasswordHint: 'เอกสารเปิดได้อย่างอิสระ มีเพียงสิทธิ์ด้านล่างที่ยังถูกจำกัด',
    ownerPasswordField: 'รหัสผ่านเจ้าของ',
    ownerPasswordPlaceholder: 'ไม่บังคับ',
    ownerPasswordHint:
      'ป้องกันสิทธิ์ด้านล่าง หากไม่มีรหัสนี้ ผู้ที่เปิดเอกสารได้ก็อาจยกเลิกสิทธิ์ได้เช่นกัน หากเว้นว่าง ระบบจะสร้างรหัสผ่านสุ่มและไม่แสดงให้เห็น',
    printField: 'การพิมพ์',
    printOptions: [
      { value: 'full', label: 'อนุญาต' },
      { value: 'low', label: 'คุณภาพต่ำ' },
      { value: 'none', label: 'ห้าม' },
    ],
    extractField: 'การคัดลอกข้อความและรูปภาพ',
    modifyField: 'การแก้ไขเนื้อหา',
    annotateField: 'ความคิดเห็น',
    formField: 'การกรอกแบบฟอร์ม',
    assembleField: 'การประกอบหน้า',
    assembleHint: 'แทรก ลบ หรือจัดเรียงหน้าใหม่',
    accessibilityNote:
      'การดึงข้อความสำหรับโปรแกรมอ่านหน้าจอยังอนุญาตเสมอ ไม่ว่าจะตั้งค่าเหล่านี้อย่างไร',
  },
  ja: {
    levelLabel: (level) => {
      if (level === 1) return 'パスワードが弱いです'
      if (level === 2) return 'パスワードはまずまずです'
      if (level === 3) return 'パスワードが強いです'
      return ''
    },
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    alreadyEncryptedNotice: 'このドキュメントは、すでに暗号化されています。',
    unlockLinkLabel: '先にロックを解除する',
    passwordField: 'パスワード',
    passwordPlaceholder: 'パスワードを決めてください',
    confirmField: 'パスワードの確認',
    confirmPlaceholder: 'パスワードをもう一度入力',
    passwordMismatch: 'パスワードが一致しません。',
    protectButton: 'ドキュメントを保護',
    busyMessage: 'ドキュメントを暗号化しています…',
    errorGeneric: 'このドキュメントを暗号化できませんでした。有効なPDFかどうかご確認ください。',
    resultInfoPrefix:
      'AES-256で暗号化しました。パスワードがなければ、内容は読めません。パスワードを失くさないでください。当社では、',
    resultInfoBold: 'パスワードを復元できません',
    resultInfoSuffix: '。',
    resultInfoOpenFree:
      'ドキュメントはパスワードなしで自由に開けますが、権限は、指定したとおりに制限されたままです。これらの制限を解除できるのは所有者パスワードだけです。空欄にした場合は、ランダムに生成されており、誰も知りません。',
    restrictSectionTitle: '権限を制限',
    restrictSectionHint:
      '上の開くためのパスワードには手を加えずに、別の所有者パスワードと、選べる権限を設定します。',
    noOpenPasswordField: '開くためのパスワードなし',
    noOpenPasswordHint: 'ドキュメントは自由に開けます。下の権限だけが制限されたままになります。',
    ownerPasswordField: '所有者パスワード',
    ownerPasswordPlaceholder: '任意',
    ownerPasswordHint:
      '下の権限を保護します。これがないと、ドキュメントを開ける人が、権限を外すこともできてしまいます。空欄にすると、ランダムなパスワードが生成され、表示されることはありません。',
    printField: '印刷',
    printOptions: [
      { value: 'full', label: '許可' },
      { value: 'low', label: '低画質' },
      { value: 'none', label: '禁止' },
    ],
    extractField: 'テキストと画像のコピー',
    modifyField: '内容の変更',
    annotateField: 'コメント',
    formField: 'フォームへの入力',
    assembleField: 'ページの組み替え',
    assembleHint: 'ページの挿入、削除、並べ替え。',
    accessibilityNote:
      'スクリーンリーダー向けの抽出は、これらの設定にかかわらず、常に許可されます。',
  },
  uk: {
    levelLabel: (level) => {
      if (level === 1) return 'Слабкий пароль'
      if (level === 2) return 'Прийнятний пароль'
      if (level === 3) return 'Надійний пароль'
      return ''
    },
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    alreadyEncryptedNotice: 'Цей документ уже зашифровано.',
    unlockLinkLabel: 'Спершу зніміть захист',
    passwordField: 'Пароль',
    passwordPlaceholder: 'Оберіть пароль',
    confirmField: 'Підтвердіть пароль',
    confirmPlaceholder: 'Введіть пароль ще раз',
    passwordMismatch: 'Паролі не збігаються.',
    protectButton: 'Захистити документ',
    busyMessage: 'Шифрування Вашого документа…',
    errorGeneric: 'Не вдалося зашифрувати цей документ. Перевірте, чи це дійсний PDF.',
    resultInfoPrefix:
      'Зашифровано в AES-256. Без пароля вміст нечитабельний: не втрачайте його, ми не можемо його ',
    resultInfoBold: 'відновити',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      'Документ відкривається вільно, без пароля, але Ваші права залишаються обмеженими так, як Ви їх визначили. Лише пароль власника дає змогу їх зняти; якщо його залишено порожнім, його було створено випадково, і ніхто його не знає.',
    restrictSectionTitle: 'Обмежити права',
    restrictSectionHint:
      'Окремий пароль власника та права, які можна позначити, не торкаючись пароля для відкриття вище.',
    noOpenPasswordField: 'Без пароля для відкриття',
    noOpenPasswordHint: 'Документ відкривається вільно; обмеженими залишаються лише права нижче.',
    ownerPasswordField: 'Пароль власника',
    ownerPasswordPlaceholder: 'Необовʼязково',
    ownerPasswordHint:
      'Захищає права нижче: без нього той, хто зможе відкрити документ, міг би їх зняти. Якщо залишити порожнім, створюється випадковий пароль, який ніколи не показується.',
    printField: 'Друк',
    printOptions: [
      { value: 'full', label: 'Дозволено' },
      { value: 'low', label: 'Низька якість' },
      { value: 'none', label: 'Заборонено' },
    ],
    extractField: 'Копіювання тексту та зображень',
    modifyField: 'Зміна вмісту',
    annotateField: 'Коментарі',
    formField: 'Заповнення форм',
    assembleField: 'Складання сторінок',
    assembleHint: 'Вставляти, видаляти чи переупорядковувати сторінки.',
    accessibilityNote:
      'Витягнення для програм екранного читання завжди залишається дозволеним, незалежно від цих опцій.',
  },
  ko: {
    levelLabel: (level) => {
      if (level === 1) return '약한 비밀번호'
      if (level === 2) return '보통 비밀번호'
      if (level === 3) return '강한 비밀번호'
      return ''
    },
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    alreadyEncryptedNotice: '이 문서는 이미 암호화되어 있습니다.',
    unlockLinkLabel: '먼저 잠금을 해제하세요',
    passwordField: '비밀번호',
    passwordPlaceholder: '비밀번호를 정하세요',
    confirmField: '비밀번호 확인',
    confirmPlaceholder: '비밀번호를 다시 입력하세요',
    passwordMismatch: '비밀번호가 일치하지 않습니다.',
    protectButton: '문서 보호',
    busyMessage: '문서를 암호화하는 중…',
    errorGeneric: '이 문서를 암호화할 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    resultInfoPrefix:
      'AES-256으로 암호화되었습니다. 비밀번호 없이는 내용을 읽을 수 없으니 잃어버리지 마세요. 저희는 비밀번호를 ',
    resultInfoBold: '복구해 드릴 수 없습니다',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      '문서는 비밀번호 없이 자유롭게 열리지만, 사용자가 정한 대로 권한은 계속 제한됩니다. 소유자 비밀번호만 이 제한을 해제할 수 있습니다. 비워 두었다면 무작위로 생성되어 아무도 알지 못합니다.',
    restrictSectionTitle: '권한 제한',
    restrictSectionHint:
      '별도의 소유자 비밀번호와 선택할 수 있는 권한입니다. 위의 열기 비밀번호는 건드리지 않습니다.',
    noOpenPasswordField: '열기 비밀번호 없음',
    noOpenPasswordHint: '문서는 자유롭게 열리며, 아래의 권한만 계속 제한됩니다.',
    ownerPasswordField: '소유자 비밀번호',
    ownerPasswordPlaceholder: '선택 사항',
    ownerPasswordHint:
      '아래 권한을 보호합니다. 이 비밀번호가 없으면 문서를 열 수 있는 사람이 제한도 해제할 수 있습니다. 비워 두면 무작위 비밀번호가 생성되며 표시되지 않습니다.',
    printField: '인쇄',
    printOptions: [
      { value: 'full', label: '허용' },
      { value: 'low', label: '저화질만' },
      { value: 'none', label: '금지' },
    ],
    extractField: '텍스트와 이미지 복사',
    modifyField: '콘텐츠 수정',
    annotateField: '댓글',
    formField: '양식 작성',
    assembleField: '페이지 구성',
    assembleHint: '페이지 삽입, 삭제, 순서 변경.',
    accessibilityNote:
      '화면 낭독기를 위한 추출은 이 옵션과 관계없이 항상 허용됩니다.',
  },
  ru: {
    levelLabel: (level) => {
      if (level === 1) return 'Слабый пароль'
      if (level === 2) return 'Приемлемый пароль'
      if (level === 3) return 'Надёжный пароль'
      return ''
    },
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    alreadyEncryptedNotice: 'Этот документ уже зашифрован.',
    unlockLinkLabel: 'Сначала снимите защиту',
    passwordField: 'Пароль',
    passwordPlaceholder: 'Придумайте пароль',
    confirmField: 'Подтвердите пароль',
    confirmPlaceholder: 'Введите пароль ещё раз',
    passwordMismatch: 'Пароли не совпадают.',
    protectButton: 'Защитить документ',
    busyMessage: 'Шифрование вашего документа…',
    errorGeneric: 'Не удалось зашифровать этот документ. Убедитесь, что это действительно исправный PDF.',
    resultInfoPrefix:
      'Зашифровано по стандарту AES-256. Без пароля содержимое нечитаемо — не теряйте его: мы ',
    resultInfoBold: 'не можем',
    resultInfoSuffix: ' его восстановить.',
    resultInfoOpenFree:
      'Документ открывается свободно, без пароля, но его права остаются ограниченными так, как вы их настроили. Снять их можно только паролем владельца; если он оставлен пустым, он был выбран случайно и никому не известен.',
    restrictSectionTitle: 'Ограничить права',
    restrictSectionHint:
      'Отдельный пароль владельца и права, которые нужно отметить, — без изменения пароля на открытие выше.',
    noOpenPasswordField: 'Без пароля на открытие',
    noOpenPasswordHint: 'Документ открывается свободно; ограниченными остаются только права ниже.',
    ownerPasswordField: 'Пароль владельца',
    ownerPasswordPlaceholder: 'Необязательно',
    ownerPasswordHint:
      'Защищает права ниже: без него тот, кто может открыть документ, мог бы и снять их. Если оставить пустым, создаётся случайный пароль, который никогда не показывается.',
    printField: 'Печать',
    printOptions: [
      { value: 'full', label: 'Разрешена' },
      { value: 'low', label: 'Низкое качество' },
      { value: 'none', label: 'Запрещена' },
    ],
    extractField: 'Копирование текста и изображений',
    modifyField: 'Изменение содержимого',
    annotateField: 'Комментарии',
    formField: 'Заполнение форм',
    assembleField: 'Сборка страниц',
    assembleHint: 'Вставка, удаление или перестановка страниц.',
    accessibilityNote:
      'Извлечение для программ чтения с экрана всегда остаётся разрешённым, независимо от этих настроек.',
  },
  zh: {
    levelLabel: (level) => {
      if (level === 1) return '密码强度：弱'
      if (level === 2) return '密码强度：中'
      if (level === 3) return '密码强度：强'
      return ''
    },
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    alreadyEncryptedNotice: '此文档已经加密。',
    unlockLinkLabel: '请先解除密码',
    passwordField: '密码',
    passwordPlaceholder: '请设置一个密码',
    confirmField: '确认密码',
    confirmPlaceholder: '请再次输入密码',
    passwordMismatch: '两次输入的密码不一致。',
    protectButton: '保护文档',
    busyMessage: '正在加密您的文档…',
    errorGeneric: '无法加密此文档。请确认它是有效的 PDF。',
    resultInfoPrefix:
      '已用 AES-256 加密。没有密码，内容就无法阅读——请不要丢失密码：我们',
    resultInfoBold: '无法',
    resultInfoSuffix: '帮您找回。',
    resultInfoOpenFree:
      '文档可以不用密码直接打开，但其权限仍按您设置的方式受到限制。只有所有者密码才能解除这些限制；如果留空，所有者密码是随机生成的，没有任何人知道。',
    restrictSectionTitle: '限制权限',
    restrictSectionHint:
      '使用单独的所有者密码和可勾选的权限——不会改动上面的打开密码。',
    noOpenPasswordField: '不设打开密码',
    noOpenPasswordHint: '文档可以直接打开；只有下面的权限仍受到限制。',
    ownerPasswordField: '所有者密码',
    ownerPasswordPlaceholder: '可选',
    ownerPasswordHint:
      '用于保护下面的权限：没有它，任何能打开文档的人也可以取消这些权限。如果留空，会生成一个随机密码，并且绝不会显示出来。',
    printField: '打印',
    printOptions: [
      { value: 'full', label: '允许' },
      { value: 'low', label: '低质量' },
      { value: 'none', label: '禁止' },
    ],
    extractField: '复制文字和图片',
    modifyField: '修改内容',
    annotateField: '添加评论',
    formField: '填写表单',
    assembleField: '组合页面',
    assembleHint: '插入、删除或重新排列页面。',
    accessibilityNote:
      '无论如何设置，都始终允许屏幕阅读器提取内容。',
  },
  pl: {
    levelLabel: (level) => {
      if (level === 1) return 'Słabe hasło'
      if (level === 2) return 'Wystarczające hasło'
      if (level === 3) return 'Silne hasło'
      return ''
    },
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    alreadyEncryptedNotice: 'Ten dokument jest już zaszyfrowany.',
    unlockLinkLabel: 'Najpierw go odblokuj',
    passwordField: 'Hasło',
    passwordPlaceholder: 'Wybierz hasło',
    confirmField: 'Potwierdź hasło',
    confirmPlaceholder: 'Wpisz hasło ponownie',
    passwordMismatch: 'Hasła się nie zgadzają.',
    protectButton: 'Zabezpiecz dokument',
    busyMessage: 'Szyfrowanie dokumentu…',
    errorGeneric: 'Nie udało się zaszyfrować tego dokumentu. Sprawdź, czy to prawidłowy plik PDF.',
    resultInfoPrefix:
      'Zaszyfrowano w standardzie AES-256. Bez hasła treść staje się nieczytelna — nie zgub go: nie możemy go ',
    resultInfoBold: 'odzyskać',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      'Dokument otwiera się swobodnie, bez hasła, ale jego uprawnienia pozostają ograniczone tak, jak je ustawiłeś. Tylko hasło właściciela pozwala je znieść; jeśli pozostało puste, zostało wygenerowane losowo i nikt go nie zna.',
    restrictSectionTitle: 'Ograniczyć uprawnienia',
    restrictSectionHint:
      'Osobne hasło właściciela oraz uprawnienia, które możesz zaznaczyć — bez zmiany hasła otwarcia powyżej.',
    noOpenPasswordField: 'Bez hasła otwarcia',
    noOpenPasswordHint: 'Dokument otwiera się swobodnie; ograniczone pozostają jedynie uprawnienia poniżej.',
    ownerPasswordField: 'Hasło właściciela',
    ownerPasswordPlaceholder: 'Opcjonalnie',
    ownerPasswordHint:
      'Chroni uprawnienia poniżej: bez niego każdy, kto zdoła otworzyć dokument, mógłby je też usunąć. Jeśli pozostawione puste, generowane jest losowe hasło, które nigdy nie jest wyświetlane.',
    printField: 'Drukowanie',
    printOptions: [
      { value: 'full', label: 'Dozwolone' },
      { value: 'low', label: 'Niska jakość' },
      { value: 'none', label: 'Zabronione' },
    ],
    extractField: 'Kopiowanie tekstu i obrazów',
    modifyField: 'Zmiana treści',
    annotateField: 'Komentarze',
    formField: 'Wypełnianie formularzy',
    assembleField: 'Montaż stron',
    assembleHint: 'Wstawianie, usuwanie lub zmiana kolejności stron.',
    accessibilityNote:
      'Wyodrębnianie na potrzeby czytników ekranu pozostaje zawsze dozwolone, niezależnie od tych opcji.',
  },
  tr: {
    levelLabel: (level) => {
      if (level === 1) return 'Zayıf parola'
      if (level === 2) return 'Makul parola'
      if (level === 3) return 'Güçlü parola'
      return ''
    },
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    alreadyEncryptedNotice: 'Bu belge zaten şifrelenmiş.',
    unlockLinkLabel: 'Önce kilidini açın',
    passwordField: 'Parola',
    passwordPlaceholder: 'Bir parola seçin',
    confirmField: 'Parolayı onayla',
    confirmPlaceholder: 'Parolayı yeniden girin',
    passwordMismatch: 'Parolalar eşleşmiyor.',
    protectButton: 'Belgeyi koru',
    busyMessage: 'Belgeniz şifreleniyor…',
    errorGeneric: 'Bu belge şifrelenemedi. Geçerli bir PDF olduğundan emin olun.',
    resultInfoPrefix:
      'AES-256 ile şifrelendi. Parola olmadan içerik okunamaz hale gelir — kaybetmeyin: onu ',
    resultInfoBold: 'kurtaramayız',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      'Belge parola olmadan serbestçe açılır, ancak haklarınız belirlediğiniz gibi kısıtlı kalır. Yalnızca sahip parolası bunları kaldırmaya izin verir; boş bırakıldıysa rastgele üretildi ve kimse onu bilmiyor.',
    restrictSectionTitle: 'Hakları kısıtla',
    restrictSectionHint:
      'Ayrı bir sahip parolası ve işaretleyebileceğiniz haklar — yukarıdaki açma parolasına dokunmadan.',
    noOpenPasswordField: 'Açma parolası yok',
    noOpenPasswordHint: 'Belge serbestçe açılır; yalnızca aşağıdaki haklar kısıtlı kalır.',
    ownerPasswordField: 'Sahip parolası',
    ownerPasswordPlaceholder: 'İsteğe bağlı',
    ownerPasswordHint:
      'Aşağıdaki hakları korur: bu olmadan, belgeyi açabilen herkes onları da kaldırabilir. Boş bırakılırsa rastgele bir parola üretilir ve asla gösterilmez.',
    printField: 'Yazdırma',
    printOptions: [
      { value: 'full', label: 'İzin verildi' },
      { value: 'low', label: 'Düşük kalite' },
      { value: 'none', label: 'Yasak' },
    ],
    extractField: 'Metin ve görsel kopyalama',
    modifyField: 'İçerik değiştirme',
    annotateField: 'Yorumlar',
    formField: 'Form doldurma',
    assembleField: 'Sayfa düzenleme',
    assembleHint: 'Sayfa ekleme, silme veya yeniden sıralama.',
    accessibilityNote:
      'Ekran okuyucular için çıkarma, bu seçeneklerden bağımsız olarak her zaman izinlidir.',
  },
  id: {
    levelLabel: (level) => {
      if (level === 1) return 'Kata sandi lemah'
      if (level === 2) return 'Kata sandi cukup'
      if (level === 3) return 'Kata sandi kuat'
      return ''
    },
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    alreadyEncryptedNotice: 'Dokumen ini sudah terenkripsi.',
    unlockLinkLabel: 'Buka kuncinya terlebih dahulu',
    passwordField: 'Kata sandi',
    passwordPlaceholder: 'Pilih kata sandi',
    confirmField: 'Konfirmasi kata sandi',
    confirmPlaceholder: 'Ketik ulang kata sandinya',
    passwordMismatch: 'Kata sandi tidak cocok.',
    protectButton: 'Lindungi dokumen',
    busyMessage: 'Mengenkripsi dokumen Anda…',
    errorGeneric: 'Dokumen ini tidak dapat dienkripsi. Periksa apakah berkas ini PDF yang valid.',
    resultInfoPrefix:
      'Dienkripsi dengan AES-256. Tanpa kata sandi, isinya tidak dapat dibaca — jangan sampai hilang: kami tidak dapat ',
    resultInfoBold: 'memulihkannya',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      'Dokumen terbuka secara bebas, tanpa kata sandi, tetapi hak Anda tetap dibatasi sesuai yang Anda tentukan. Hanya kata sandi pemilik yang dapat menghentikannya; jika dibiarkan kosong, kata sandi dibuat secara acak dan tidak diketahui siapa pun.',
    restrictSectionTitle: 'Batasi hak',
    restrictSectionHint:
      'Kata sandi pemilik yang terpisah dan hak yang dapat Anda tandai — tanpa menyentuh kata sandi pembuka di atas.',
    noOpenPasswordField: 'Tanpa kata sandi pembuka',
    noOpenPasswordHint: 'Dokumen terbuka secara bebas; hanya hak di bawah ini yang tetap dibatasi.',
    ownerPasswordField: 'Kata sandi pemilik',
    ownerPasswordPlaceholder: 'Opsional',
    ownerPasswordHint:
      'Melindungi hak di bawah ini: tanpanya, siapa pun yang dapat membuka dokumen juga bisa menghapusnya. Jika dibiarkan kosong, kata sandi acak dibuat dan tidak pernah ditampilkan.',
    printField: 'Pencetakan',
    printOptions: [
      { value: 'full', label: 'Diizinkan' },
      { value: 'low', label: 'Kualitas rendah' },
      { value: 'none', label: 'Dilarang' },
    ],
    extractField: 'Penyalinan teks dan gambar',
    modifyField: 'Pengeditan isi',
    annotateField: 'Komentar',
    formField: 'Pengisian formulir',
    assembleField: 'Penggabungan halaman',
    assembleHint: 'Menyisipkan, menghapus, atau menyusun ulang halaman.',
    accessibilityNote:
      'Ekstraksi untuk pembaca layar tetap selalu diizinkan, terlepas dari opsi ini.',
  },
  nl: {
    levelLabel: (level) => {
      if (level === 1) return 'Zwak wachtwoord'
      if (level === 2) return 'Redelijk wachtwoord'
      if (level === 3) return 'Sterk wachtwoord'
      return ''
    },
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    alreadyEncryptedNotice: 'Dit document is al versleuteld.',
    unlockLinkLabel: 'Ontgrendel het eerst',
    passwordField: 'Wachtwoord',
    passwordPlaceholder: 'Kies een wachtwoord',
    confirmField: 'Wachtwoord bevestigen',
    confirmPlaceholder: 'Typ het wachtwoord opnieuw',
    passwordMismatch: 'De wachtwoorden komen niet overeen.',
    protectButton: 'Document beveiligen',
    busyMessage: 'Uw document wordt versleuteld…',
    errorGeneric: 'Dit document kan niet worden versleuteld. Controleer of het een geldige PDF is.',
    resultInfoPrefix:
      'Versleuteld met AES-256. Zonder het wachtwoord is de inhoud onleesbaar — verlies het niet: wij kunnen het niet ',
    resultInfoBold: 'herstellen',
    resultInfoSuffix: '.',
    resultInfoOpenFree:
      'Het document opent vrij, zonder wachtwoord, maar uw rechten blijven beperkt zoals u ze hebt ingesteld. Alleen het eigenaarswachtwoord kan ze opheffen; is het leeg gelaten, dan is het willekeurig gegenereerd en kent niemand het.',
    restrictSectionTitle: 'Rechten beperken',
    restrictSectionHint:
      'Een apart eigenaarswachtwoord en rechten die u kunt aanvinken — zonder het openingswachtwoord hierboven aan te raken.',
    noOpenPasswordField: 'Geen openingswachtwoord',
    noOpenPasswordHint: 'Het document opent vrij; alleen de rechten hieronder blijven beperkt.',
    ownerPasswordField: 'Eigenaarswachtwoord',
    ownerPasswordPlaceholder: 'Optioneel',
    ownerPasswordHint:
      'Beschermt de rechten hieronder: zonder dit wachtwoord zou iedereen die het document kan openen ze ook kunnen verwijderen. Blijft het leeg, dan wordt een willekeurig wachtwoord gegenereerd dat nooit wordt getoond.',
    printField: 'Afdrukken',
    printOptions: [
      { value: 'full', label: 'Toegestaan' },
      { value: 'low', label: 'Lage kwaliteit' },
      { value: 'none', label: 'Verboden' },
    ],
    extractField: 'Kopiëren van tekst en afbeeldingen',
    modifyField: 'Wijzigen van de inhoud',
    annotateField: 'Opmerkingen',
    formField: 'Invullen van formulieren',
    assembleField: 'Pagina’s samenstellen',
    assembleHint: 'Pagina’s invoegen, verwijderen of herschikken.',
    accessibilityNote:
      'Extractie voor schermlezers blijft altijd toegestaan, ongeacht deze opties.',
  },
  vi: {
    levelLabel: (level) => {
      if (level === 1) return 'Mật khẩu yếu'
      if (level === 2) return 'Mật khẩu tạm ổn'
      if (level === 3) return 'Mật khẩu mạnh'
      return ''
    },
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    alreadyEncryptedNotice: 'Tài liệu này đã được mã hóa.',
    unlockLinkLabel: 'Hãy mở khóa trước',
    passwordField: 'Mật khẩu',
    passwordPlaceholder: 'Chọn một mật khẩu',
    confirmField: 'Xác nhận mật khẩu',
    confirmPlaceholder: 'Nhập lại mật khẩu',
    passwordMismatch: 'Mật khẩu không khớp nhau.',
    protectButton: 'Bảo vệ tài liệu',
    busyMessage: 'Đang mã hóa tài liệu của bạn…',
    errorGeneric: 'Không thể mã hóa tài liệu này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    resultInfoPrefix:
      'Được mã hóa bằng AES-256. Nếu không có mật khẩu, nội dung sẽ không đọc được — đừng làm mất mật khẩu: chúng tôi không thể ',
    resultInfoBold: 'khôi phục lại',
    resultInfoSuffix: ' nội dung đó.',
    resultInfoOpenFree:
      'Tài liệu vẫn mở được tự do, không cần mật khẩu, nhưng các quyền vẫn bị giới hạn như bạn đã đặt. Chỉ mật khẩu chủ sở hữu mới có thể gỡ bỏ giới hạn này; nếu để trống, một mật khẩu ngẫu nhiên đã được tạo ra và không ai biết đến nó.',
    restrictSectionTitle: 'Giới hạn quyền',
    restrictSectionHint:
      'Một mật khẩu chủ sở hữu riêng và các quyền có thể chọn — không ảnh hưởng đến mật khẩu mở ở trên.',
    noOpenPasswordField: 'Không có mật khẩu mở',
    noOpenPasswordHint: 'Tài liệu mở tự do; chỉ các quyền bên dưới vẫn bị giới hạn.',
    ownerPasswordField: 'Mật khẩu chủ sở hữu',
    ownerPasswordPlaceholder: 'Không bắt buộc',
    ownerPasswordHint:
      'Bảo vệ các quyền bên dưới: nếu không có mật khẩu này, bất kỳ ai mở được tài liệu cũng có thể gỡ bỏ các quyền đó. Nếu để trống, một mật khẩu ngẫu nhiên sẽ được tạo ra và không bao giờ hiển thị.',
    printField: 'In ấn',
    printOptions: [
      { value: 'full', label: 'Được phép' },
      { value: 'low', label: 'Chất lượng thấp' },
      { value: 'none', label: 'Bị cấm' },
    ],
    extractField: 'Sao chép văn bản và hình ảnh',
    modifyField: 'Chỉnh sửa nội dung',
    annotateField: 'Bình luận',
    formField: 'Điền biểu mẫu',
    assembleField: 'Sắp xếp trang',
    assembleHint: 'Chèn, xóa hoặc sắp xếp lại các trang.',
    accessibilityNote:
      'Việc trích xuất cho trình đọc màn hình luôn được cho phép, bất kể các thiết lập này.',
  },
}

export default function ProtectPdf() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [alreadyEncrypted, setAlreadyEncrypted] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  // Section « Restreindre les droits », repliée par défaut : tant qu'on n'y
  // touche pas, protect() suit exactement le chemin d'avant cette fonctionnalité.
  const [ownerPassword, setOwnerPassword] = useState('')
  const [noOpenPassword, setNoOpenPassword] = useState(false)
  const [impression, setImpression] = useState<DroitsPdf['impression']>('full')
  const [copie, setCopie] = useState(true)
  const [modification, setModification] = useState(true)
  const [commentaires, setCommentaires] = useState(true)
  const [remplissage, setRemplissage] = useState(true)
  const [assemblage, setAssemblage] = useState(true)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [filename, setFilename] = useState('')

  // Vrai dès que la section « Restreindre les droits » a été réellement
  // utilisée : au-delà, on construit un objet DroitsPdf et un mot de passe
  // propriétaire ; en deçà, le chemin historique (droits undefined) garantit
  // un résultat identique à avant pour qui ne touche à rien.
  const droitsModifies =
    noOpenPassword ||
    ownerPassword.trim() !== '' ||
    impression !== 'full' ||
    !copie ||
    !modification ||
    !commentaires ||
    !remplissage ||
    !assemblage

  const addFile = async (files: File[]) => {
    if (files.length === 0) return
    const f = files[0]
    const raw = await readFileBytes(f)
    setFile(f)
    setBytes(raw)
    setAlreadyEncrypted(looksEncrypted(raw))
    setPassword('')
    setConfirm('')
    setOwnerPassword('')
    setNoOpenPassword(false)
    setImpression('full')
    setCopie(true)
    setModification(true)
    setCommentaires(true)
    setRemplissage(true)
    setAssemblage(true)
    setError('')
    setResult(null)
    setState('ready')
  }

  const reset = () => {
    setFile(null)
    setBytes(null)
    setAlreadyEncrypted(false)
    setPassword('')
    setConfirm('')
    setOwnerPassword('')
    setNoOpenPassword(false)
    setImpression('full')
    setCopie(true)
    setModification(true)
    setCommentaires(true)
    setRemplissage(true)
    setAssemblage(true)
    setError('')
    setResult(null)
    setState('idle')
  }

  const protect = async () => {
    if (!file || !bytes) return
    if (!noOpenPassword && (!password || password !== confirm)) return
    setState('working')
    setError('')
    try {
      const droits: DroitsPdf | undefined = droitsModifies
        ? { impression, copie, modification, commentaires, formulaires: remplissage, assemblage }
        : undefined
      const res = await encryptPdf(
        bytes.slice(),
        noOpenPassword ? '' : password,
        ownerPassword || undefined,
        droits,
      )
      if (res.ok && res.output) {
        setResult(res.output)
        setFilename(`protege-${baseName(file.name)}.pdf`)
        setState('done')
      } else {
        setError(t.errorGeneric)
        setState('ready')
      }
    } catch {
      setError(t.errorGeneric)
      setState('ready')
    }
  }

  const level = passwordLevel(password)

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            noOpenPassword ? (
              <p className="max-w-sm text-sm text-vellum-300">{t.resultInfoOpenFree}</p>
            ) : (
              <p className="max-w-sm text-sm text-vellum-300">
                {t.resultInfoPrefix}
                <strong className="font-semibold">{t.resultInfoBold}</strong>
                {t.resultInfoSuffix}
              </p>
            )
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={addFile}
          label={file ? t.dropLabelReplace : t.dropLabel}
          compact={!!file}
        />

        {file && (
          <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <FileText className="size-4 shrink-0 text-gold-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
              <p className="text-xs text-ink-500">{formatBytes(file.size)}</p>
            </div>
          </div>
        )}

        {file && alreadyEncrypted && (
          <div className="flex items-start gap-3 rounded-xl border border-red-800/20 bg-red-50 px-4 py-3 text-sm text-red-900">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            <span>
              {t.alreadyEncryptedNotice}{' '}
              <Link
                to={withLang('/outils/deverrouiller', lang)}
                className="font-semibold underline decoration-red-800/40 underline-offset-2 hover:text-red-950"
              >
                {t.unlockLinkLabel}
              </Link>
              .
            </span>
          </div>
        )}

        {file && !alreadyEncrypted && (
          <div className="flex flex-col gap-4">
            {error && <ErrorNote message={error} />}

            {!noOpenPassword && (
              <>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-900">
                    {t.passwordField}
                  </label>
                  <TextField
                    type="password"
                    autoFocus
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full"
                    placeholder={t.passwordPlaceholder}
                  />
                </div>

                {password && (
                  <div className="flex flex-col gap-1.5">
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${
                            i < level ? levelColor(level) : 'bg-ink-900/10'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-ink-500">{t.levelLabel(level)}</p>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-900">
                    {t.confirmField}
                  </label>
                  <TextField
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="w-full"
                    placeholder={t.confirmPlaceholder}
                  />
                  {confirm && confirm !== password && (
                    <p className="mt-1.5 text-xs text-red-700">{t.passwordMismatch}</p>
                  )}
                </div>
              </>
            )}

            {/* Repliable, comme les questions de la FAQ (voir Faq.tsx) : la
                plupart des visiteurs n'en ont pas besoin, ce qui garde le
                réglage par défaut identique à avant cette fonctionnalité. */}
            <details className="group rounded-2xl border border-ink-900/10 bg-vellum-100/40 px-4 py-3 open:pb-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-sm font-semibold text-ink-900">{t.restrictSectionTitle}</span>
                <ChevronDown className="size-4 shrink-0 text-ink-500 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="mt-3 flex flex-col gap-3">
                <p className="text-xs text-ink-500">{t.restrictSectionHint}</p>

                <div>
                  <label className="flex items-center gap-2 text-sm text-ink-700">
                    <input
                      type="checkbox"
                      checked={noOpenPassword}
                      onChange={(e) => setNoOpenPassword(e.target.checked)}
                      className="size-4 rounded border-ink-900/30 accent-gold-500"
                    />
                    {t.noOpenPasswordField}
                  </label>
                  <p className="mt-1 text-xs text-ink-500">{t.noOpenPasswordHint}</p>
                </div>

                <div>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-ink-900">
                      {t.ownerPasswordField}
                    </span>
                    <TextField
                      type="password"
                      value={ownerPassword}
                      onChange={(e) => setOwnerPassword(e.target.value)}
                      className="w-full"
                      placeholder={t.ownerPasswordPlaceholder}
                    />
                  </label>
                  <p className="mt-1 text-xs text-ink-500">{t.ownerPasswordHint}</p>
                </div>

                <OptionRow label={t.printField}>
                  <SegmentedControl value={impression} onChange={setImpression} options={t.printOptions} />
                </OptionRow>

                <label className="flex items-center gap-2 text-sm text-ink-700">
                  <input
                    type="checkbox"
                    checked={copie}
                    onChange={(e) => setCopie(e.target.checked)}
                    className="size-4 rounded border-ink-900/30 accent-gold-500"
                  />
                  {t.extractField}
                </label>
                <label className="flex items-center gap-2 text-sm text-ink-700">
                  <input
                    type="checkbox"
                    checked={modification}
                    onChange={(e) => setModification(e.target.checked)}
                    className="size-4 rounded border-ink-900/30 accent-gold-500"
                  />
                  {t.modifyField}
                </label>
                <label className="flex items-center gap-2 text-sm text-ink-700">
                  <input
                    type="checkbox"
                    checked={commentaires}
                    onChange={(e) => setCommentaires(e.target.checked)}
                    className="size-4 rounded border-ink-900/30 accent-gold-500"
                  />
                  {t.annotateField}
                </label>
                <label className="flex items-center gap-2 text-sm text-ink-700">
                  <input
                    type="checkbox"
                    checked={remplissage}
                    onChange={(e) => setRemplissage(e.target.checked)}
                    className="size-4 rounded border-ink-900/30 accent-gold-500"
                  />
                  {t.formField}
                </label>
                <div>
                  <label className="flex items-center gap-2 text-sm text-ink-700">
                    <input
                      type="checkbox"
                      checked={assemblage}
                      onChange={(e) => setAssemblage(e.target.checked)}
                      className="size-4 rounded border-ink-900/30 accent-gold-500"
                    />
                    {t.assembleField}
                  </label>
                  <p className="mt-1 text-xs text-ink-500">{t.assembleHint}</p>
                </div>

                <p className="text-xs text-ink-500">{t.accessibilityNote}</p>
              </div>
            </details>

            <Button
              onClick={protect}
              disabled={noOpenPassword ? false : !password || password !== confirm}
              className="self-center"
            >
              {t.protectButton}
            </Button>
          </div>
        )}
      </div>
    </ToolShell>
  )
}
