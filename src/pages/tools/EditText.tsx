import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  Pencil,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react'
import { getTool } from '../../lib/tools'
import {
  baseName,
  downloadBlob,
  openPdfJsDoc,
  readFileBytes,
  renderPageToCanvas,
  closePdfJsDoc,
} from '../../lib/pdf'
import { applyTextEdits, extractFragments } from '../../lib/textedit'
import type { TextFragment } from '../../lib/textedit'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import { confierDernierDepot } from '../../lib/relais'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

/**
 * Pluriel arabe (1 ; 2 ; 3 à 10 ; 11 et plus ; 0 au singulier) : renvoie
 * l'expression complète, nombre compris.
 */
function formaAr(n: number, un: string, deux: string, peu: string, beaucoup: string): string {
  if (n === 1) return un
  if (n === 2) return deux
  if (n >= 3 && n <= 10) return `${n} ${peu}`
  if (n === 0) return `0 ${beaucoup.replace(/ً[ا]?$/, '')}`
  return `${n} ${beaucoup}`
}

/** Pluriel ukrainien à trois formes : 1, 21… / 2-4 (sauf 12-14) / le reste. */
function formaUk(n: number, odyn: string, kilka: string, bahato: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odyn
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return bahato
}

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('modifier-texte')!

const DISPLAY_W = 640
/** Sentinelle : le PDF déposé ne contient aucun texte détectable (scan). */
const SCAN_ERROR = 'SCAN'

interface PendingEdit {
  id: string
  pageIndex: number
  original: string
  value: string
}

interface Copy {
  dropLabel: string
  dropHint: string
  removeFileAria: string
  pageCountLabel: (n: number) => string
  prevPageAria: string
  nextPageAria: string
  pageIndicator: (current: number, total: number) => string
  tapHint: string
  locatingText: string
  validateAria: string
  validateTitle: string
  editFragmentAria: (text: string) => string
  pendingCount: (n: number) => string
  cancelAllLabel: string
  pageAbbrev: (n: number) => string
  emptyPlaceholder: string
  deletedPlaceholder: string
  cancelEditAria: string
  explanation: string
  applyButton: string
  busyApplying: string
  pageProgress: (done: number, total: number) => string
  appliedSummary: (n: number) => string
  scanErrorBefore: string
  scanErrorLink: string
  scanErrorAfter: string
  errors: {
    displayPage: string
    encryptedOpen: string
    openInvalid: string
    encryptedApply: string
    applyFailed: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à modifier',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    removeFileAria: 'Retirer',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    prevPageAria: 'Page précédente',
    nextPageAria: 'Page suivante',
    pageIndicator: (current, total) => `Page ${current} / ${total}`,
    tapHint: 'Touchez ou cliquez, directement sur la page, le texte à modifier.',
    locatingText: 'Repérage du texte…',
    validateAria: 'Valider la modification',
    validateTitle: 'Valider',
    editFragmentAria: (text) => `Modifier « ${text} »`,
    pendingCount: (n) => `${n} modification${n > 1 ? 's' : ''} en attente`,
    cancelAllLabel: 'Tout annuler',
    pageAbbrev: (n) => `p. ${n}`,
    emptyPlaceholder: '(vide)',
    deletedPlaceholder: '(supprimé)',
    cancelEditAria: 'Annuler cette modification',
    explanation:
      'Les pages que vous modifiez sont recomposées : l’ancien texte disparaît réellement du fichier, et le nouveau reste sélectionnable. Si votre document utilise une police peu courante, le passage réécrit s’en approchera sans l’égaler parfaitement. Les pages que vous ne touchez pas restent intactes.',
    applyButton: 'Appliquer et télécharger',
    busyApplying: 'Application de vos modifications…',
    pageProgress: (done, total) => `Page ${done} sur ${total}`,
    appliedSummary: (n) => `${n} modification${n > 1 ? 's' : ''} appliquée${n > 1 ? 's' : ''}.`,
    scanErrorBefore:
      'Aucun texte n’a été détecté dans ce PDF : il s’agit probablement d’un document scanné (composé d’images). Passez d’abord par l’outil',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'pour le rendre reconnaissable, puis revenez ici pour corriger son texte.',
    errors: {
      displayPage: 'Impossible d’afficher cette page.',
      encryptedOpen: 'Ce PDF est protégé par mot de passe : impossible d’en modifier le texte.',
      openInvalid: 'Impossible d’ouvrir ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
      encryptedApply: 'Ce PDF est protégé par mot de passe et ne peut pas être modifié.',
      applyFailed: 'Impossible d’appliquer vos modifications à ce document. Réessayez.',
    },
  },
  de: {
    dropLabel: 'PDF zum Ändern ablegen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    removeFileAria: 'Entfernen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    prevPageAria: 'Vorherige Seite',
    nextPageAria: 'Nächste Seite',
    pageIndicator: (current, total) => `Seite ${current} / ${total}`,
    tapHint: 'Tippen oder klicken Sie direkt auf der Seite auf den Text, den Sie ändern möchten.',
    locatingText: 'Text wird erkannt…',
    validateAria: 'Änderung übernehmen',
    validateTitle: 'Übernehmen',
    editFragmentAria: (text) => `„${text}“ bearbeiten`,
    pendingCount: (n) => `${n} ${n > 1 ? 'Änderungen' : 'Änderung'} ausstehend`,
    cancelAllLabel: 'Alle verwerfen',
    pageAbbrev: (n) => `S. ${n}`,
    emptyPlaceholder: '(leer)',
    deletedPlaceholder: '(gelöscht)',
    cancelEditAria: 'Diese Änderung verwerfen',
    explanation:
      'Die Seiten, die Sie ändern, werden neu zusammengesetzt: Der alte Text verschwindet wirklich aus der Datei, und der neue bleibt auswählbar. Verwendet Ihr Dokument eine ungewöhnliche Schriftart, kommt der neu geschriebene Abschnitt ihr nahe, ohne sie perfekt zu treffen. Seiten, die Sie nicht bearbeiten, bleiben unverändert.',
    applyButton: 'Anwenden und herunterladen',
    busyApplying: 'Ihre Änderungen werden angewendet…',
    pageProgress: (done, total) => `Seite ${done} von ${total}`,
    appliedSummary: (n) => `${n} ${n > 1 ? 'Änderungen' : 'Änderung'} angewendet.`,
    scanErrorBefore:
      'In diesem PDF wurde kein Text erkannt: Es handelt sich vermutlich um ein gescanntes Dokument (bestehend aus Bildern). Nutzen Sie zuerst das Werkzeug',
    scanErrorLink: 'OCR',
    scanErrorAfter:
      'um es erkennbar zu machen, und kehren Sie danach hierher zurück, um den Text zu korrigieren.',
    errors: {
      displayPage: 'Diese Seite kann nicht angezeigt werden.',
      encryptedOpen: 'Dieses PDF ist passwortgeschützt: Der Text kann nicht bearbeitet werden.',
      openInvalid: 'Dieses PDF kann nicht geöffnet werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
      encryptedApply: 'Dieses PDF ist passwortgeschützt und kann nicht bearbeitet werden.',
      applyFailed: 'Ihre Änderungen können nicht auf dieses Dokument angewendet werden. Versuchen Sie es erneut.',
    },
  },
  it: {
    dropLabel: 'Trascini qui il PDF da modificare',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    removeFileAria: 'Rimuovere',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    prevPageAria: 'Pagina precedente',
    nextPageAria: 'Pagina successiva',
    pageIndicator: (current, total) => `Pagina ${current} / ${total}`,
    tapHint: 'Tocchi o clicchi, direttamente sulla pagina, il testo da modificare.',
    locatingText: 'Rilevamento del testo…',
    validateAria: 'Confermare la modifica',
    validateTitle: 'Confermare',
    editFragmentAria: (text) => `Modificare «${text}»`,
    pendingCount: (n) => `${n} ${n > 1 ? 'modifiche in sospeso' : 'modifica in sospeso'}`,
    cancelAllLabel: 'Annullare tutto',
    pageAbbrev: (n) => `p. ${n}`,
    emptyPlaceholder: '(vuoto)',
    deletedPlaceholder: '(eliminato)',
    cancelEditAria: 'Annullare questa modifica',
    explanation:
      'Le pagine che modifica vengono ricomposte: il vecchio testo scompare realmente dal file, mentre il nuovo resta selezionabile. Se il Suo documento utilizza un carattere poco comune, il passaggio riscritto vi si avvicinerà senza eguagliarlo perfettamente. Le pagine che non tocca restano intatte.',
    applyButton: 'Applicare e scaricare',
    busyApplying: 'Applicazione delle Sue modifiche…',
    pageProgress: (done, total) => `Pagina ${done} di ${total}`,
    appliedSummary: (n) => `${n} ${n > 1 ? 'modifiche applicate' : 'modifica applicata'}.`,
    scanErrorBefore:
      'In questo PDF non è stato rilevato alcun testo: si tratta probabilmente di un documento scansionato (composto da immagini). Utilizzi prima lo strumento',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'per renderlo riconoscibile, poi torni qui per correggerne il testo.',
    errors: {
      displayPage: 'Impossibile visualizzare questa pagina.',
      encryptedOpen: 'Questo PDF è protetto da password: non è possibile modificarne il testo.',
      openInvalid: 'Impossibile aprire questo PDF. Verifichi che si tratti di un file valido.',
      encryptedApply: 'Questo PDF è protetto da password e non può essere modificato.',
      applyFailed: 'Impossibile applicare le Sue modifiche a questo documento. Riprovi.',
    },
  },
  en: {
    dropLabel: 'Drop the PDF you want to edit',
    dropHint: 'or click to browse your files',
    removeFileAria: 'Remove',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    prevPageAria: 'Previous page',
    nextPageAria: 'Next page',
    pageIndicator: (current, total) => `Page ${current} / ${total}`,
    tapHint: 'Tap or click the text you want to change, right on the page.',
    locatingText: 'Locating text…',
    validateAria: 'Confirm the edit',
    validateTitle: 'Confirm',
    editFragmentAria: (text) => `Edit “${text}”`,
    pendingCount: (n) => `${n} pending edit${n > 1 ? 's' : ''}`,
    cancelAllLabel: 'Cancel all',
    pageAbbrev: (n) => `p. ${n}`,
    emptyPlaceholder: '(empty)',
    deletedPlaceholder: '(deleted)',
    cancelEditAria: 'Cancel this edit',
    explanation:
      'The pages you edit are recomposed: the old text is genuinely removed from the file, and the new text stays selectable. If your document uses an unusual font, the rewritten passage will come close to it without matching it perfectly. Pages you don’t touch stay untouched.',
    applyButton: 'Apply and download',
    busyApplying: 'Applying your edits…',
    pageProgress: (done, total) => `Page ${done} of ${total}`,
    appliedSummary: (n) => `${n} edit${n > 1 ? 's' : ''} applied.`,
    scanErrorBefore:
      'No text was detected in this PDF: it’s likely a scanned document (made up of images). First use the',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'tool to make it recognizable, then come back here to fix its text.',
    errors: {
      displayPage: 'This page can’t be displayed.',
      encryptedOpen: 'This PDF is password-protected: its text can’t be edited.',
      openInvalid: 'This PDF can’t be opened. Check that it’s a valid file.',
      encryptedApply: 'This PDF is password-protected and can’t be edited.',
      applyFailed: 'Your edits can’t be applied to this document. Please try again.',
    },
  },
  es: {
    dropLabel: 'Suelte el PDF que desea modificar',
    dropHint: 'o haga clic para explorar sus archivos',
    removeFileAria: 'Quitar',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    prevPageAria: 'Página anterior',
    nextPageAria: 'Página siguiente',
    pageIndicator: (current, total) => `Página ${current} / ${total}`,
    tapHint: 'Toque o haga clic, directamente en la página, en el texto que desea modificar.',
    locatingText: 'Localizando el texto…',
    validateAria: 'Confirmar la modificación',
    validateTitle: 'Confirmar',
    editFragmentAria: (text) => `Modificar «${text}»`,
    pendingCount: (n) => `${n} modificación${n !== 1 ? 'es' : ''} pendiente${n !== 1 ? 's' : ''}`,
    cancelAllLabel: 'Cancelar todo',
    pageAbbrev: (n) => `p. ${n}`,
    emptyPlaceholder: '(vacío)',
    deletedPlaceholder: '(eliminado)',
    cancelEditAria: 'Cancelar esta modificación',
    explanation:
      'Las páginas que modifica se recomponen: el texto antiguo desaparece realmente del archivo, y el nuevo permanece seleccionable. Si su documento utiliza una fuente poco habitual, el pasaje reescrito se le aproximará sin igualarla perfectamente. Las páginas que no toca permanecen intactas.',
    applyButton: 'Aplicar y descargar',
    busyApplying: 'Aplicando sus modificaciones…',
    pageProgress: (done, total) => `Página ${done} de ${total}`,
    appliedSummary: (n) => `${n} modificación${n !== 1 ? 'es' : ''} aplicada${n !== 1 ? 's' : ''}.`,
    scanErrorBefore:
      'No se ha detectado ningún texto en este PDF: probablemente se trata de un documento escaneado (compuesto de imágenes). Utilice primero la herramienta',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'para hacerlo reconocible y, después, vuelva aquí para corregir su texto.',
    errors: {
      displayPage: 'No se puede mostrar esta página.',
      encryptedOpen: 'Este PDF está protegido con contraseña: no se puede modificar su texto.',
      openInvalid: 'No se puede abrir este PDF. Compruebe que se trate de un archivo válido.',
      encryptedApply: 'Este PDF está protegido con contraseña y no se puede modificar.',
      applyFailed: 'No se pueden aplicar sus modificaciones a este documento. Vuelva a intentarlo.',
    },
  },
  pt: {
    dropLabel: 'Solte o PDF que deseja modificar',
    dropHint: 'ou clique para procurar seus arquivos',
    removeFileAria: 'Remover',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    prevPageAria: 'Página anterior',
    nextPageAria: 'Próxima página',
    pageIndicator: (current, total) => `Página ${current} / ${total}`,
    tapHint: 'Toque ou clique, diretamente na página, no texto que deseja modificar.',
    locatingText: 'Localizando o texto…',
    validateAria: 'Confirmar a modificação',
    validateTitle: 'Confirmar',
    editFragmentAria: (text) => `Modificar «${text}»`,
    pendingCount: (n) => `${n} ${n !== 1 ? 'modificações pendentes' : 'modificação pendente'}`,
    cancelAllLabel: 'Cancelar tudo',
    pageAbbrev: (n) => `p. ${n}`,
    emptyPlaceholder: '(vazio)',
    deletedPlaceholder: '(excluído)',
    cancelEditAria: 'Cancelar esta modificação',
    explanation:
      'As páginas que você modifica são recompostas: o texto antigo desaparece de fato do arquivo, e o novo continua selecionável. Se o seu documento usa uma fonte pouco comum, o trecho reescrito vai se aproximar dela sem igualá-la perfeitamente. As páginas que você não toca permanecem intactas.',
    applyButton: 'Aplicar e baixar',
    busyApplying: 'Aplicando as suas modificações…',
    pageProgress: (done, total) => `Página ${done} de ${total}`,
    appliedSummary: (n) => `${n} ${n !== 1 ? 'modificações aplicadas' : 'modificação aplicada'}.`,
    scanErrorBefore:
      'Nenhum texto foi detectado neste PDF: provavelmente é um documento digitalizado (composto de imagens). Use primeiro a ferramenta',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'para torná-lo reconhecível e, depois, volte aqui para corrigir o texto.',
    errors: {
      displayPage: 'Não é possível exibir esta página.',
      encryptedOpen: 'Este PDF está protegido por senha: o texto não pode ser modificado.',
      openInvalid: 'Não é possível abrir este PDF. Verifique se é um arquivo válido.',
      encryptedApply: 'Este PDF está protegido por senha e não pode ser modificado.',
      applyFailed: 'Não foi possível aplicar as suas modificações a este documento. Tente novamente.',
    },
  },
  hi: {
    dropLabel: 'बदलने वाली PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    removeFileAria: 'हटाएँ',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    prevPageAria: 'पिछला पृष्ठ',
    nextPageAria: 'अगला पृष्ठ',
    pageIndicator: (current, total) => `पृष्ठ ${current} / ${total}`,
    tapHint: 'जिस टेक्स्ट को बदलना है, उस पर सीधे पेज में टैप या क्लिक करें।',
    locatingText: 'टेक्स्ट की जगह खोजी जा रही है…',
    validateAria: 'बदलाव की पुष्टि करें',
    validateTitle: 'पुष्टि करें',
    editFragmentAria: (text) => `“${text}” संपादित करें`,
    pendingCount: (n) => `${n} बदलाव प्रतीक्षा में`,
    cancelAllLabel: 'सब रद्द करें',
    pageAbbrev: (n) => `पृ. ${n}`,
    emptyPlaceholder: '(खाली)',
    deletedPlaceholder: '(हटाया गया)',
    cancelEditAria: 'यह बदलाव रद्द करें',
    explanation:
      'आप जिन पृष्ठों में बदलाव करते हैं, वे दोबारा बनाए जाते हैं: पुराना टेक्स्ट फ़ाइल से सचमुच मिट जाता है, और नया टेक्स्ट चुनने योग्य रहता है। अगर आपके दस्तावेज़ में कोई कम प्रचलित फ़ॉन्ट है, तो दोबारा लिखा गया अंश उसके क़रीब पहुँचेगा, पर पूरी तरह उसके बराबर नहीं होगा। जिन पृष्ठों को आप नहीं छूते, वे जस के तस रहते हैं।',
    applyButton: 'लागू करें और डाउनलोड करें',
    busyApplying: 'आपके बदलाव लागू हो रहे हैं…',
    pageProgress: (done, total) => `पृष्ठ ${done} / ${total}`,
    appliedSummary: (n) => `${n} बदलाव लागू हुए।`,
    scanErrorBefore:
      'इस PDF में कोई टेक्स्ट नहीं मिला: संभवतः यह स्कैन किया हुआ दस्तावेज़ है (इमेज से बना)। पहले इसे',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'टूल से गुज़ारें, ताकि इसे पहचाना जा सके, फिर इसका टेक्स्ट सुधारने के लिए यहाँ लौटें।',
    errors: {
      displayPage: 'यह पृष्ठ दिखाया नहीं जा सका।',
      encryptedOpen: 'यह PDF पासवर्ड से सुरक्षित है: इसका टेक्स्ट बदला नहीं जा सकता।',
      openInvalid: 'यह PDF खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
      encryptedApply: 'यह PDF पासवर्ड से सुरक्षित है और बदली नहीं जा सकती।',
      applyFailed: 'आपके बदलाव इस दस्तावेज़ पर लागू नहीं किए जा सके। फिर से कोशिश करें।',
    },
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد تعديله',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    removeFileAria: 'إزالة',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    prevPageAria: 'الصفحة السابقة',
    nextPageAria: 'الصفحة التالية',
    pageIndicator: (current, total) => `الصفحة ${current} / ${total}`,
    tapHint: 'المس أو انقر النص المراد تعديله مباشرةً على الصفحة.',
    locatingText: 'جارٍ رصد النص…',
    validateAria: 'تأكيد التعديل',
    validateTitle: 'تأكيد',
    editFragmentAria: (text) => `تعديل «${text}»`,
    pendingCount: (n) => `تعديلات قيد الانتظار: ${n}`,
    cancelAllLabel: 'إلغاء الكل',
    pageAbbrev: (n) => `ص. ${n}`,
    emptyPlaceholder: '(فارغ)',
    deletedPlaceholder: '(محذوف)',
    cancelEditAria: 'إلغاء هذا التعديل',
    explanation:
      'الصفحات التي تعدّلها يُعاد تركيبها: يختفي النص القديم فعلًا من الملف، ويبقى النص الجديد قابلًا للتحديد. وإذا كان مستندك يستخدم خطًا غير شائع، فسيقترب المقطع المعاد كتابته منه دون أن يطابقه تمامًا. أما الصفحات التي لا تلمسها فتبقى كما هي.',
    applyButton: 'تطبيق وتنزيل',
    busyApplying: 'جارٍ تطبيق تعديلاتك…',
    pageProgress: (done, total) => `الصفحة ${done} من ${total}`,
    appliedSummary: (n) => `التعديلات المطبّقة: ${n}.`,
    scanErrorBefore:
      'لم يُرصد أي نص في ملف PDF هذا: غالبًا ما يكون مستندًا ممسوحًا ضوئيًا (مكوّنًا من صور). مرّره أولًا بأداة',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'لجعله قابلًا للتعرّف، ثم عُد إلى هنا لتصحيح نصه.',
    errors: {
      displayPage: 'تعذّر عرض هذه الصفحة.',
      encryptedOpen: 'ملف PDF هذا محمي بكلمة مرور: يتعذّر تعديل نصه.',
      openInvalid: 'تعذّر فتح ملف PDF هذا. تأكد من أنه ملف صالح.',
      encryptedApply: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن تعديله.',
      applyFailed: 'تعذّر تطبيق تعديلاتك على هذا المستند. أعد المحاولة.',
    },
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการแก้ไข',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    removeFileAria: 'นำออก',
    pageCountLabel: (n) => `${n} หน้า`,
    prevPageAria: 'หน้าก่อนหน้า',
    nextPageAria: 'หน้าถัดไป',
    pageIndicator: (current, total) => `หน้า ${current} / ${total}`,
    tapHint: 'แตะหรือคลิกข้อความที่ต้องการแก้ไขบนหน้าเอกสารได้โดยตรง',
    locatingText: 'กำลังค้นหาข้อความ…',
    validateAria: 'ยืนยันการแก้ไข',
    validateTitle: 'ยืนยัน',
    editFragmentAria: (text) => `แก้ไข “${text}”`,
    pendingCount: (n) => `มีการแก้ไขที่รอดำเนินการ ${n} รายการ`,
    cancelAllLabel: 'ยกเลิกทั้งหมด',
    pageAbbrev: (n) => `น. ${n}`,
    emptyPlaceholder: '(ว่าง)',
    deletedPlaceholder: '(ลบแล้ว)',
    cancelEditAria: 'ยกเลิกการแก้ไขนี้',
    explanation:
      'หน้าที่คุณแก้ไขจะถูกจัดวางใหม่ ข้อความเดิมหายไปจากไฟล์จริง และข้อความใหม่ยังเลือกได้ หากเอกสารใช้แบบอักษรที่พบน้อย ข้อความที่เขียนใหม่จะใกล้เคียงแต่ไม่เหมือนทุกประการ หน้าที่คุณไม่ได้แตะต้องจะคงเดิม',
    applyButton: 'ใช้และดาวน์โหลด',
    busyApplying: 'กำลังใช้การแก้ไขของคุณ…',
    pageProgress: (done, total) => `หน้า ${done} จาก ${total}`,
    appliedSummary: (n) => `ใช้การแก้ไขแล้ว ${n} รายการ`,
    scanErrorBefore:
      'ไม่พบข้อความใน PDF นี้ น่าจะเป็นเอกสารที่สแกนมา (ประกอบด้วยรูปภาพ) โปรดใช้เครื่องมือ',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'ก่อนเพื่อให้รู้จำข้อความได้ แล้วกลับมาที่นี่เพื่อแก้ไขข้อความ',
    errors: {
      displayPage: 'แสดงหน้านี้ไม่ได้',
      encryptedOpen: 'PDF นี้ป้องกันด้วยรหัสผ่าน จึงแก้ไขข้อความไม่ได้',
      openInvalid: 'เปิด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
      encryptedApply: 'PDF นี้ป้องกันด้วยรหัสผ่านและแก้ไขไม่ได้',
      applyFailed: 'ใช้การแก้ไขกับเอกสารนี้ไม่ได้ โปรดลองอีกครั้ง',
    },
  },
  ja: {
    dropLabel: '修正するPDFをここにドロップ',
    dropHint: 'またはクリックしてファイルを選択',
    removeFileAria: '削除',
    pageCountLabel: (n) => `${n}ページ`,
    prevPageAria: '前のページ',
    nextPageAria: '次のページ',
    pageIndicator: (current, total) => `${current} / ${total}ページ`,
    tapHint: 'ページ上で、修正したいテキストを直接タップまたはクリックしてください。',
    locatingText: 'テキストの位置を調べています…',
    validateAria: '修正を確定',
    validateTitle: '確定',
    editFragmentAria: (text) => `「${text}」を修正`,
    pendingCount: (n) => `保留中の修正：${n}件`,
    cancelAllLabel: 'すべて取り消す',
    pageAbbrev: (n) => `${n}ページ`,
    emptyPlaceholder: '（空）',
    deletedPlaceholder: '（削除済み）',
    cancelEditAria: 'この修正を取り消す',
    explanation:
      '修正したページは再構成されます。古いテキストはファイルから本当に消え、新しいテキストは選択できるままです。ドキュメントが珍しいフォントを使っている場合、書き直した部分はそのフォントに近づけますが、完全に同じにはなりません。手を加えなかったページは、そのまま残ります。',
    applyButton: '適用してダウンロード',
    busyApplying: '修正を適用しています…',
    pageProgress: (done, total) => `${total}ページ中${done}ページ目`,
    appliedSummary: (n) => `${n}件の修正を適用しました。`,
    scanErrorBefore:
      'このPDFからテキストは検出されませんでした。画像で構成されたスキャン文書の可能性があります。まず次のツールをお使いください：',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'で文字を認識できるようにしてから、ここに戻ってテキストを修正してください。',
    errors: {
      displayPage: 'このページを表示できません。',
      encryptedOpen: 'このPDFはパスワードで保護されているため、テキストを修正できません。',
      openInvalid: 'このPDFを開けません。有効なファイルかどうかご確認ください。',
      encryptedApply: 'このPDFはパスワードで保護されているため、修正できません。',
      applyFailed: 'このドキュメントに修正を適用できませんでした。もう一度お試しください。',
    },
  },
  uk: {
    dropLabel: 'Перетягніть PDF, який хочете змінити',
    dropHint: 'або натисніть, щоб вибрати файли',
    removeFileAria: 'Видалити',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    prevPageAria: 'Попередня сторінка',
    nextPageAria: 'Наступна сторінка',
    pageIndicator: (current, total) => `Сторінка ${current} / ${total}`,
    tapHint: 'Торкніться або клацніть текст, який хочете змінити, просто на сторінці.',
    locatingText: 'Пошук тексту…',
    validateAria: 'Підтвердити зміну',
    validateTitle: 'Підтвердити',
    editFragmentAria: (text) => `Змінити «${text}»`,
    pendingCount: (n) => `Змін, що очікують: ${n}`,
    cancelAllLabel: 'Скасувати все',
    pageAbbrev: (n) => `с. ${n}`,
    emptyPlaceholder: '(порожньо)',
    deletedPlaceholder: '(видалено)',
    cancelEditAria: 'Скасувати цю зміну',
    explanation:
      'Сторінки, які Ви змінюєте, перескладаються: старий текст справді зникає з файлу, а новий залишається придатним для виділення. Якщо у Вашому документі використано рідкісний шрифт, переписаний фрагмент наблизиться до нього, не збігаючись ідеально. Сторінки, яких Ви не торкаєтеся, залишаються недоторканими.',
    applyButton: 'Застосувати й завантажити',
    busyApplying: 'Застосування Ваших змін…',
    pageProgress: (done, total) => `Сторінка ${done} із ${total}`,
    appliedSummary: (n) => `Застосовано змін: ${n}.`,
    scanErrorBefore:
      'У цьому PDF не виявлено жодного тексту: імовірно, це відсканований документ (складений із зображень). Спершу скористайтеся інструментом',
    scanErrorLink: 'OCR',
    scanErrorAfter: ', щоб зробити його розпізнаваним, а потім поверніться сюди, щоб виправити текст.',
    errors: {
      displayPage: 'Не вдається показати цю сторінку.',
      encryptedOpen: 'Цей PDF захищено паролем: текст не можна змінити.',
      openInvalid: 'Не вдається відкрити цей PDF. Перевірте, чи це дійсний файл.',
      encryptedApply: 'Цей PDF захищено паролем, і його не можна змінити.',
      applyFailed: 'Не вдалося застосувати Ваші зміни до цього документа. Спробуйте ще раз.',
    },
  },
  ko: {
    dropLabel: '수정할 PDF를 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    removeFileAria: '제거',
    pageCountLabel: (n) => `${n}페이지`,
    prevPageAria: '이전 페이지',
    nextPageAria: '다음 페이지',
    pageIndicator: (current, total) => `${current} / ${total}페이지`,
    tapHint: '페이지에서 수정할 텍스트를 직접 탭하거나 클릭하세요.',
    locatingText: '텍스트를 찾는 중…',
    validateAria: '수정 확정',
    validateTitle: '확정',
    editFragmentAria: (text) => `「${text}」 수정`,
    pendingCount: (n) => `대기 중인 수정 ${n}건`,
    cancelAllLabel: '모두 취소',
    pageAbbrev: (n) => `${n}쪽`,
    emptyPlaceholder: '(비어 있음)',
    deletedPlaceholder: '(삭제됨)',
    cancelEditAria: '이 수정 취소',
    explanation:
      '수정한 페이지는 다시 구성됩니다. 이전 텍스트는 파일에서 실제로 사라지고, 새 텍스트는 계속 선택할 수 있습니다. 문서에 흔치 않은 글꼴이 쓰였다면 다시 쓴 부분은 그 글꼴과 비슷하게 표시되지만 완전히 같지는 않습니다. 손대지 않은 페이지는 그대로 유지됩니다.',
    applyButton: '적용하고 내려받기',
    busyApplying: '수정 사항을 적용하는 중…',
    pageProgress: (done, total) => `${total}페이지 중 ${done}페이지`,
    appliedSummary: (n) => `수정 ${n}건을 적용했습니다.`,
    scanErrorBefore:
      '이 PDF에서 텍스트가 감지되지 않았습니다. 스캔한(이미지로 이루어진) 문서일 가능성이 높습니다. 먼저 다음 도구를 사용하세요:',
    scanErrorLink: 'OCR',
    scanErrorAfter: '텍스트를 인식할 수 있게 만든 다음, 이곳으로 돌아와 텍스트를 수정하세요.',
    errors: {
      displayPage: '이 페이지를 표시할 수 없습니다.',
      encryptedOpen: '이 PDF는 비밀번호로 보호되어 있어 텍스트를 수정할 수 없습니다.',
      openInvalid: '이 PDF를 열 수 없습니다. 올바른 파일인지 확인해 주세요.',
      encryptedApply: '이 PDF는 비밀번호로 보호되어 있어 수정할 수 없습니다.',
      applyFailed: '이 문서에 수정 사항을 적용할 수 없습니다. 다시 시도해 주세요.',
    },
  },
  ru: {
    dropLabel: 'Перетащите PDF, который нужно изменить',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    removeFileAria: 'Убрать',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    prevPageAria: 'Предыдущая страница',
    nextPageAria: 'Следующая страница',
    pageIndicator: (current, total) => `Страница ${current} / ${total}`,
    tapHint: 'Коснитесь или щёлкните текст, который нужно изменить, прямо на странице.',
    locatingText: 'Поиск текста на странице…',
    validateAria: 'Подтвердить изменение',
    validateTitle: 'Подтвердить',
    editFragmentAria: (text) => `Изменить «${text}»`,
    pendingCount: (n) => `Ожидают применения: ${n}`,
    cancelAllLabel: 'Отменить все',
    pageAbbrev: (n) => `с. ${n}`,
    emptyPlaceholder: '(пусто)',
    deletedPlaceholder: '(удалено)',
    cancelEditAria: 'Отменить это изменение',
    explanation:
      'Страницы, которые вы изменяете, пересобираются: прежний текст действительно исчезает из файла, а новый остаётся доступным для выделения. Если в документе используется редкий шрифт, переписанный фрагмент будет близок к нему, но не совпадёт полностью. Страницы, которых вы не касаетесь, остаются нетронутыми.',
    applyButton: 'Применить и скачать',
    busyApplying: 'Применение ваших изменений…',
    pageProgress: (done, total) => `Страница ${done} из ${total}`,
    appliedSummary: (n) => `Применено изменений: ${n}.`,
    scanErrorBefore:
      'В этом PDF не обнаружено текста: скорее всего, это отсканированный документ (состоящий из изображений). Сначала воспользуйтесь инструментом',
    scanErrorLink: 'OCR',
    scanErrorAfter: ', чтобы сделать текст распознаваемым, а затем вернитесь сюда, чтобы исправить его.',
    errors: {
      displayPage: 'Не удалось отобразить эту страницу.',
      encryptedOpen: 'Этот PDF защищён паролем: изменить его текст невозможно.',
      openInvalid: 'Не удалось открыть этот PDF. Убедитесь, что это действительно исправный файл.',
      encryptedApply: 'Этот PDF защищён паролем и не может быть изменён.',
      applyFailed: 'Не удалось применить ваши изменения к этому документу. Повторите попытку.',
    },
  },
  zh: {
    dropLabel: '请放入要修改的 PDF',
    dropHint: '或点击浏览您的文件',
    removeFileAria: '移除',
    pageCountLabel: (n) => `${n} 页`,
    prevPageAria: '上一页',
    nextPageAria: '下一页',
    pageIndicator: (current, total) => `第 ${current} / ${total} 页`,
    tapHint: '请直接在页面上点按或点击要修改的文字。',
    locatingText: '正在定位文字…',
    validateAria: '确认修改',
    validateTitle: '确认',
    editFragmentAria: (text) => `修改“${text}”`,
    pendingCount: (n) => `${n} 处修改待应用`,
    cancelAllLabel: '全部取消',
    pageAbbrev: (n) => `第 ${n} 页`,
    emptyPlaceholder: '（空）',
    deletedPlaceholder: '（已删除）',
    cancelEditAria: '取消此修改',
    explanation:
      '您修改的页面会被重新排版：旧文字会真正从文件中消失，新文字仍可选中。如果您的文档使用的是不常见的字体，重写的段落会接近但无法完全等同。您没有改动的页面保持原样。',
    applyButton: '应用并下载',
    busyApplying: '正在应用您的修改…',
    pageProgress: (done, total) => `第 ${done} 页，共 ${total} 页`,
    appliedSummary: (n) => `已应用 ${n} 处修改。`,
    scanErrorBefore:
      '此 PDF 中没有检测到任何文字：它很可能是扫描文档（由图片组成）。请先使用',
    scanErrorLink: 'OCR',
    scanErrorAfter: '工具让文字可被识别，然后再回到这里修改其中的文字。',
    errors: {
      displayPage: '无法显示此页面。',
      encryptedOpen: '此 PDF 受密码保护：无法修改其中的文字。',
      openInvalid: '无法打开此 PDF。请确认它是有效的文件。',
      encryptedApply: '此 PDF 受密码保护，无法修改。',
      applyFailed: '无法将您的修改应用到此文档。请重试。',
    },
  },
  pl: {
    dropLabel: 'Upuść plik PDF, który chcesz zmienić',
    dropHint: 'albo kliknij, aby wybrać plik',
    removeFileAria: 'Usuń',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    prevPageAria: 'Poprzednia strona',
    nextPageAria: 'Następna strona',
    pageIndicator: (current, total) => `Strona ${current} / ${total}`,
    tapHint: 'Dotknij lub kliknij bezpośrednio na stronie tekst, który chcesz zmienić.',
    locatingText: 'Lokalizowanie tekstu…',
    validateAria: 'Zatwierdź zmianę',
    validateTitle: 'Zatwierdź',
    editFragmentAria: (text) => `Zmień „${text}”`,
    pendingCount: (n) => (n === 1 ? `${n} oczekująca zmiana` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} oczekujące zmiany` : `${n} oczekujących zmian`),
    cancelAllLabel: 'Anuluj wszystko',
    pageAbbrev: (n) => `s. ${n}`,
    emptyPlaceholder: '(puste)',
    deletedPlaceholder: '(usunięte)',
    cancelEditAria: 'Anuluj tę zmianę',
    explanation:
      'Strony, które zmieniasz, są składane na nowo: stary tekst naprawdę znika z pliku, a nowy pozostaje zaznaczalny. Jeśli Twój dokument używa mało popularnej czcionki, przepisany fragment będzie do niej zbliżony, ale nie identyczny. Strony, których nie dotykasz, pozostają nietknięte.',
    applyButton: 'Zastosuj i pobierz',
    busyApplying: 'Stosowanie zmian…',
    pageProgress: (done, total) => `Strona ${done} z ${total}`,
    appliedSummary: (n) => (n === 1 ? `${n} zastosowana zmiana.` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} zastosowane zmiany.` : `${n} zastosowanych zmian.`),
    scanErrorBefore:
      'W tym pliku PDF nie wykryto żadnego tekstu: to prawdopodobnie zeskanowany dokument (złożony z obrazów). Użyj najpierw narzędzia',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'aby uczynić go rozpoznawalnym, a następnie wróć tutaj, aby poprawić tekst.',
    errors: {
      displayPage: 'Nie można wyświetlić tej strony.',
      encryptedOpen: 'Ten plik PDF jest zabezpieczony hasłem: nie można zmienić tekstu.',
      openInvalid: 'Nie można otworzyć tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
      encryptedApply: 'Ten plik PDF jest zabezpieczony hasłem i nie można go zmienić.',
      applyFailed: 'Nie udało się zastosować zmian do tego dokumentu. Spróbuj ponownie.',
    },
  },
  tr: {
    dropLabel: 'Değiştirmek istediğiniz PDF’i bırakın',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    removeFileAria: 'Kaldır',
    pageCountLabel: (n) => `${n} sayfa`,
    prevPageAria: 'Önceki sayfa',
    nextPageAria: 'Sonraki sayfa',
    pageIndicator: (current, total) => `Sayfa ${current} / ${total}`,
    tapHint: 'Değiştirmek istediğiniz metne doğrudan sayfa üzerinde dokunun veya tıklayın.',
    locatingText: 'Metin bulunuyor…',
    validateAria: 'Değişikliği onayla',
    validateTitle: 'Onayla',
    editFragmentAria: (text) => `«${text}» metnini değiştir`,
    pendingCount: (n) => `${n} bekleyen değişiklik`,
    cancelAllLabel: 'Tümünü iptal et',
    pageAbbrev: (n) => `s. ${n}`,
    emptyPlaceholder: '(boş)',
    deletedPlaceholder: '(silindi)',
    cancelEditAria: 'Bu değişikliği iptal et',
    explanation:
      'Değiştirdiğiniz sayfalar yeniden oluşturulur: eski metin dosyadan gerçekten kaybolur, yenisi seçilebilir kalır. Belgeniz alışılmadık bir yazı tipi kullanıyorsa, yeniden yazılan bölüm ona tam olarak eşleşmeden yaklaşır. Dokunmadığınız sayfalar olduğu gibi kalır.',
    applyButton: 'Uygula ve indir',
    busyApplying: 'Değişiklikleriniz uygulanıyor…',
    pageProgress: (done, total) => `${total} sayfadan ${done}.`,
    appliedSummary: (n) => `${n} değişiklik uygulandı.`,
    scanErrorBefore:
      'Bu PDF’te metin tespit edilmedi: muhtemelen taranmış (görüntülerden oluşan) bir belge. Önce şu aracı kullanın:',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'onu tanınabilir hale getirmek için, ardından metni düzeltmek üzere buraya dönün.',
    errors: {
      displayPage: 'Bu sayfa görüntülenemiyor.',
      encryptedOpen: 'Bu PDF parola korumalı: metin değiştirilemiyor.',
      openInvalid: 'Bu PDF açılamıyor. Geçerli bir dosya olduğundan emin olun.',
      encryptedApply: 'Bu PDF parola korumalı ve değiştirilemiyor.',
      applyFailed: 'Değişiklikleriniz bu belgeye uygulanamadı. Lütfen tekrar deneyin.',
    },
  },
  id: {
    dropLabel: 'Letakkan PDF yang ingin diubah',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    removeFileAria: 'Hapus',
    pageCountLabel: (n) => `${n} halaman`,
    prevPageAria: 'Halaman sebelumnya',
    nextPageAria: 'Halaman berikutnya',
    pageIndicator: (current, total) => `Halaman ${current} / ${total}`,
    tapHint: 'Ketuk atau klik teks yang ingin diubah, langsung di halaman.',
    locatingText: 'Menemukan teks…',
    validateAria: 'Konfirmasi perubahan',
    validateTitle: 'Konfirmasi',
    editFragmentAria: (text) => `Ubah «${text}»`,
    pendingCount: (n) => `${n} perubahan menunggu`,
    cancelAllLabel: 'Batalkan semua',
    pageAbbrev: (n) => `hal. ${n}`,
    emptyPlaceholder: '(kosong)',
    deletedPlaceholder: '(dihapus)',
    cancelEditAria: 'Batalkan perubahan ini',
    explanation:
      'Halaman yang Anda ubah disusun ulang: teks lama benar-benar hilang dari berkas, dan teks baru tetap dapat dipilih. Jika dokumen Anda menggunakan font yang tidak umum, bagian yang ditulis ulang akan mendekatinya tanpa menyamainya sepenuhnya. Halaman yang tidak Anda sentuh tetap utuh.',
    applyButton: 'Terapkan dan unduh',
    busyApplying: 'Menerapkan perubahan Anda…',
    pageProgress: (done, total) => `Halaman ${done} dari ${total}`,
    appliedSummary: (n) => `${n} perubahan diterapkan.`,
    scanErrorBefore:
      'Tidak ada teks yang terdeteksi dalam PDF ini: kemungkinan ini dokumen hasil pindai (terdiri dari gambar). Gunakan terlebih dahulu alat',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'agar dapat dikenali, lalu kembali ke sini untuk memperbaiki teksnya.',
    errors: {
      displayPage: 'Halaman ini tidak dapat ditampilkan.',
      encryptedOpen: 'PDF ini dilindungi kata sandi: teks tidak dapat diubah.',
      openInvalid: 'PDF ini tidak dapat dibuka. Periksa apakah berkas ini valid.',
      encryptedApply: 'PDF ini dilindungi kata sandi dan tidak dapat diubah.',
      applyFailed: 'Perubahan Anda tidak dapat diterapkan ke dokumen ini. Coba lagi.',
    },
  },
  nl: {
    dropLabel: 'Sleep hier de PDF die u wilt aanpassen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    removeFileAria: 'Verwijderen',
    pageCountLabel: (n) => `${n} pagina${n !== 1 ? '’s' : ''}`,
    prevPageAria: 'Vorige pagina',
    nextPageAria: 'Volgende pagina',
    pageIndicator: (current, total) => `Pagina ${current} / ${total}`,
    tapHint: 'Tik of klik direct op de pagina op de tekst die u wilt aanpassen.',
    locatingText: 'Tekst wordt gelokaliseerd…',
    validateAria: 'Wijziging bevestigen',
    validateTitle: 'Bevestigen',
    editFragmentAria: (text) => `“${text}” wijzigen`,
    pendingCount: (n) => `${n} ${n !== 1 ? 'openstaande wijzigingen' : 'openstaande wijziging'}`,
    cancelAllLabel: 'Alles annuleren',
    pageAbbrev: (n) => `p. ${n}`,
    emptyPlaceholder: '(leeg)',
    deletedPlaceholder: '(verwijderd)',
    cancelEditAria: 'Deze wijziging annuleren',
    explanation:
      'De pagina’s die u aanpast, worden opnieuw opgebouwd: de oude tekst verdwijnt echt uit het bestand en de nieuwe tekst blijft selecteerbaar. Gebruikt uw document een ongebruikelijk lettertype, dan benadert het herschreven fragment dit lettertype zonder het perfect te evenaren. Pagina’s die u niet aanraakt, blijven ongewijzigd.',
    applyButton: 'Toepassen en downloaden',
    busyApplying: 'Uw wijzigingen worden toegepast…',
    pageProgress: (done, total) => `Pagina ${done} van ${total}`,
    appliedSummary: (n) => `${n} ${n !== 1 ? 'wijzigingen toegepast' : 'wijziging toegepast'}.`,
    scanErrorBefore:
      'Er is geen tekst gedetecteerd in deze PDF: waarschijnlijk gaat het om een gescand document (opgebouwd uit afbeeldingen). Gebruik eerst de tool',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'om het herkenbaar te maken en kom daarna hier terug om de tekst te corrigeren.',
    errors: {
      displayPage: 'Deze pagina kan niet worden weergegeven.',
      encryptedOpen: 'Deze PDF is met een wachtwoord beveiligd: de tekst kan niet worden gewijzigd.',
      openInvalid: 'Deze PDF kan niet worden geopend. Controleer of het een geldig bestand is.',
      encryptedApply: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden gewijzigd.',
      applyFailed: 'Uw wijzigingen kunnen niet op dit document worden toegepast. Probeer het opnieuw.',
    },
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần sửa vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    removeFileAria: 'Gỡ bỏ',
    pageCountLabel: (n) => `${n} trang`,
    prevPageAria: 'Trang trước',
    nextPageAria: 'Trang sau',
    pageIndicator: (current, total) => `Trang ${current} / ${total}`,
    tapHint: 'Chạm hoặc nhấp trực tiếp vào đoạn văn bản cần sửa trên trang.',
    locatingText: 'Đang xác định văn bản…',
    validateAria: 'Xác nhận thay đổi',
    validateTitle: 'Xác nhận',
    editFragmentAria: (text) => `Sửa "${text}"`,
    pendingCount: (n) => `${n} thay đổi đang chờ`,
    cancelAllLabel: 'Hủy tất cả',
    pageAbbrev: (n) => `tr. ${n}`,
    emptyPlaceholder: '(trống)',
    deletedPlaceholder: '(đã xóa)',
    cancelEditAria: 'Hủy thay đổi này',
    explanation:
      'Các trang bạn chỉnh sửa được dựng lại: văn bản cũ thực sự biến mất khỏi tệp, còn văn bản mới vẫn có thể chọn được. Nếu tài liệu của bạn dùng một phông chữ ít phổ biến, đoạn được viết lại sẽ gần giống nhưng không hoàn toàn giống hệt. Các trang bạn không chỉnh sửa vẫn giữ nguyên.',
    applyButton: 'Áp dụng và tải xuống',
    busyApplying: 'Đang áp dụng các thay đổi của bạn…',
    pageProgress: (done, total) => `Trang ${done} trên ${total}`,
    appliedSummary: (n) => `Đã áp dụng ${n} thay đổi.`,
    scanErrorBefore:
      'Không phát hiện được văn bản nào trong tệp PDF này: đây có thể là một tài liệu quét (gồm toàn hình ảnh). Hãy dùng công cụ',
    scanErrorLink: 'OCR',
    scanErrorAfter: 'để nhận diện nó trước, rồi quay lại đây để sửa văn bản.',
    errors: {
      displayPage: 'Không thể hiển thị trang này.',
      encryptedOpen: 'Tệp PDF này được bảo vệ bằng mật khẩu: không thể chỉnh sửa văn bản của tệp.',
      openInvalid: 'Không thể mở tệp PDF này. Hãy kiểm tra đây là tệp hợp lệ.',
      encryptedApply: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể chỉnh sửa.',
      applyFailed: 'Không thể áp dụng các thay đổi của bạn vào tài liệu này. Hãy thử lại.',
    },
  },
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v))
}

export default function EditText() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [file, setFile] = useState<File | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState({ width: 612, height: 792 })

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [appliedCount, setAppliedCount] = useState(0)
  const [busyMessage, setBusyMessage] = useState(t.busyApplying)

  const [pageLoading, setPageLoading] = useState(false)
  const [fragmentsLoading, setFragmentsLoading] = useState(false)
  const [fragments, setFragments] = useState<TextFragment[]>([])

  const [edits, setEdits] = useState<Map<string, PendingEdit>>(new Map())
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingDraft, setEditingDraft] = useState('')

  const [overlaySize, setOverlaySize] = useState({ w: DISPLAY_W, h: DISPLAY_W * 1.294 })

  const canvasHostRef = useRef<HTMLDivElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const resizeObsRef = useRef<ResizeObserver | null>(null)
  const fragmentsByPageRef = useRef<Map<number, TextFragment[]>>(new Map())

  // Rend la page courante (canvas pdf.js) et repère ses fragments de texte
  // à chaque changement de page ou de fichier.
  useEffect(() => {
    if (state !== 'ready' || !bytes || pageCount === 0) return
    let cancelled = false
    setPageLoading(true)

    ;(async () => {
      try {
        const doc = await openPdfJsDoc(bytes)
        const page = await doc.getPage(pageIndex + 1)
        const viewport = page.getViewport({ scale: 1 })
        const dpr = window.devicePixelRatio || 1
        const displayScale = DISPLAY_W / viewport.width
        const { canvas } = await renderPageToCanvas(doc, pageIndex, displayScale * dpr)
        canvas.style.width = `${displayScale * viewport.width}px`
        // Hauteur libre : sur un écran étroit, max-w-full réduit la largeur ;
        // une hauteur fixée en pixels écrasait alors la page en largeur.
        canvas.style.height = 'auto'
        canvas.className = 'block h-auto max-w-full'
        await closePdfJsDoc(doc)
        if (cancelled) return
        const host = canvasHostRef.current
        if (host) {
          host.innerHTML = ''
          host.appendChild(canvas)
        }
        setPageSize({ width: viewport.width, height: viewport.height })
      } catch {
        if (!cancelled) setError(t.errors.displayPage)
      } finally {
        if (!cancelled) setPageLoading(false)
      }
    })()

    const cached = fragmentsByPageRef.current.get(pageIndex)
    if (cached) {
      setFragments(cached)
    } else {
      setFragmentsLoading(true)
      setFragments([])
      ;(async () => {
        try {
          const frags = await extractFragments(bytes, pageIndex)
          if (cancelled) return
          fragmentsByPageRef.current.set(pageIndex, frags)
          setFragments(frags)
        } catch {
          if (!cancelled) setFragments([])
        } finally {
          if (!cancelled) setFragmentsLoading(false)
        }
      })()
    }

    return () => {
      cancelled = true
    }
  }, [state, bytes, pageIndex, pageCount, t])

  // Observe la taille réelle affichée du calque (pour convertir points → pixels).
  // Identité stable (useCallback) : sinon le ref se détache/rattache à chaque
  // rendu et la mise à jour de taille tourne en boucle infinie.
  const overlayRefCallback = useCallback((node: HTMLDivElement | null) => {
    overlayRef.current = node
    resizeObsRef.current?.disconnect()
    resizeObsRef.current = null
    if (node) {
      const update = () => {
        const rect = node.getBoundingClientRect()
        setOverlaySize({ w: rect.width || 1, h: rect.height || 1 })
      }
      update()
      const ro = new ResizeObserver(update)
      ro.observe(node)
      resizeObsRef.current = ro
    }
  }, [])

  const onFile = async (files: File[]) => {
    const picked = files[0]
    if (!picked) return
    setError('')
    try {
      const raw = await readFileBytes(picked)
      const doc = await openPdfJsDoc(raw)
      const count = doc.numPages

      // Un document scanné (images pures) n'a aucun fragment de texte, sur
      // aucune page : on parcourt le contenu texte, sans rendu, pour vérifier.
      let hasText = false
      for (let i = 1; i <= count && !hasText; i++) {
        const page = await doc.getPage(i)
        const content = await page.getTextContent()
        for (const item of content.items) {
          if ('str' in item && item.str.trim()) {
            hasText = true
            break
          }
        }
      }
      await closePdfJsDoc(doc)

      if (!hasText) {
        setError(SCAN_ERROR)
        return
      }

      fragmentsByPageRef.current = new Map()
      setFile(picked)
      setBytes(raw)
      setPageCount(count)
      setPageIndex(0)
      setFragments([])
      setEdits(new Map())
      setEditingId(null)
      setEditingDraft('')
      setResult(null)
      setState('ready')
    } catch (e) {
      const name = e instanceof Error ? e.name : ''
      const message = e instanceof Error ? e.message : ''
      setError(
        name === 'PasswordException' || /password|encrypt/i.test(message)
          ? t.errors.encryptedOpen
          : t.errors.openInvalid,
      )
    }
  }

  const reset = () => {
    setFile(null)
    setBytes(null)
    setPageCount(0)
    setPageIndex(0)
    setFragments([])
    fragmentsByPageRef.current = new Map()
    setEdits(new Map())
    setEditingId(null)
    setEditingDraft('')
    setResult(null)
    setAppliedCount(0)
    setError('')
    setState('idle')
  }

  const commitEdit = (frag: TextFragment, rawValue: string) => {
    setEdits((prev) => {
      const next = new Map(prev)
      if (rawValue === frag.original) {
        next.delete(frag.id)
      } else {
        next.set(frag.id, {
          id: frag.id,
          pageIndex: frag.pageIndex,
          original: frag.original,
          value: rawValue,
        })
      }
      return next
    })
  }

  const commitEditing = () => {
    if (!editingId) return
    const frag = fragments.find((f) => f.id === editingId)
    if (frag) commitEdit(frag, editingDraft)
    setEditingId(null)
  }

  const cancelEditing = () => {
    setEditingId(null)
  }

  const startEdit = (frag: TextFragment) => {
    if (editingId && editingId !== frag.id) commitEditing()
    setEditingId(frag.id)
    setEditingDraft(edits.get(frag.id)?.value ?? frag.original)
  }

  const cancelEdit = (id: string) => {
    setEdits((prev) => {
      const next = new Map(prev)
      next.delete(id)
      return next
    })
  }

  const cancelAllEdits = () => {
    setEdits(new Map())
  }

  const changePage = (delta: number) => {
    commitEditing()
    setPageIndex((p) => clamp(p + delta, 0, Math.max(0, pageCount - 1)))
  }

  const apply = async () => {
    if (!bytes) return
    commitEditing()
    const pending = Array.from(edits.values())
    if (pending.length === 0) return

    setState('working')
    setBusyMessage(t.busyApplying)
    setError('')
    try {
      const allFragments = Array.from(fragmentsByPageRef.current.values()).flat()
      const editList = pending.map((e) => ({ id: e.id, value: e.value }))
      const out = await applyTextEdits(bytes, allFragments, editList, {
        onProgress: (fait, total) => setBusyMessage(t.pageProgress(fait + 1, total)),
      })
      setAppliedCount(pending.length)
      setResult(out)
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted|password/i.test(e.message)
          ? t.errors.encryptedApply
          : t.errors.applyFailed,
      )
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && file) {
    const filename = `modifie-${baseName(file.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={<p className="text-sm text-vellum-300">{t.appliedSummary(appliedCount)}</p>}
        />
      </ToolShell>
    )
  }

  const facteur = pageSize.width > 0 ? overlaySize.w / pageSize.width : 1
  const editsList = Array.from(edits.values())

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {state === 'idle' && (
          <FileDropzone
            accept="application/pdf"
            onFiles={onFile}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error === SCAN_ERROR ? (
          <div className="flex items-start gap-3 rounded-xl border border-red-800/20 bg-red-50 px-4 py-3 text-sm text-red-900">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            <span>
              {t.scanErrorBefore}{' '}
              <Link
                to={withLang('/outils/ocr', lang)}
                onClick={() => confierDernierDepot(withLang('/outils/ocr', lang))}
                className="font-semibold underline decoration-red-900/40 hover:text-red-700"
              >
                {t.scanErrorLink}
              </Link>{' '}
              {t.scanErrorAfter}
            </span>
          </div>
        ) : (
          error && <ErrorNote message={error} />
        )}

        {state === 'ready' && bytes && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{file?.name}</p>
                <p className="text-xs text-ink-500">{t.pageCountLabel(pageCount)}</p>
              </div>
              <button
                onClick={reset}
                aria-label={t.removeFileAria}
                className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            {/* Sans cette phrase, rien ne disait qu'il faut toucher le texte : le
                contour des lignes n'apparaissait qu'au survol, donc jamais sur
                un téléphone, et le bouton du bas restait grisé. */}
            <p className="flex items-center gap-2.5 text-sm font-medium text-ink-900">
              <Pencil className="size-4 shrink-0 text-gold-600" aria-hidden />
              {t.tapHint}
            </p>

            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => changePage(-1)}
                  disabled={pageIndex === 0}
                  aria-label={t.prevPageAria}
                  className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="text-sm font-medium text-ink-700">
                  {t.pageIndicator(pageIndex + 1, pageCount)}
                </span>
                <button
                  onClick={() => changePage(1)}
                  disabled={pageIndex === pageCount - 1}
                  aria-label={t.nextPageAria}
                  className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>

              <div className="relative mx-auto inline-block max-w-full">
                <div
                  ref={canvasHostRef}
                  className="overflow-hidden rounded-lg border border-ink-900/10 bg-vellum-100 shadow-card"
                />
                {pageLoading && (
                  <div className="absolute right-2 top-2 rounded-full bg-white/85 p-1.5 shadow-card">
                    <Loader2 className="size-4 animate-spin text-gold-500" />
                  </div>
                )}

                <div
                  ref={overlayRefCallback}
                  className="absolute inset-0 select-none"
                >
                  {fragmentsLoading && (
                    <div className="pointer-events-none absolute left-2 top-2 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-ink-500 shadow-card">
                      <Loader2 className="size-3 animate-spin text-gold-500" />
                      {t.locatingText}
                    </div>
                  )}

                  {fragments.map((frag) => {
                    const left = frag.x * facteur
                    const top = (pageSize.height - (frag.y + frag.height)) * facteur
                    const width = Math.max(frag.width * facteur, 4)
                    const height = Math.max(frag.height * facteur, 4)

                    if (editingId === frag.id) {
                      return (
                        <div
                          key={frag.id}
                          className="absolute flex items-center gap-1"
                          style={{ left, top }}
                        >
                          <input
                            type="text"
                            autoFocus
                            value={editingDraft}
                            onChange={(e) => setEditingDraft(e.target.value)}
                            onFocus={(e) => e.currentTarget.select()}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault()
                                commitEditing()
                              } else if (e.key === 'Escape') {
                                e.preventDefault()
                                cancelEditing()
                              }
                            }}
                            onBlur={commitEditing}
                            className="rounded-sm border border-gold-400 bg-white px-0.5 text-ink-900 shadow-card outline-none ring-2 ring-gold-400/30"
                            style={{
                              width,
                              height,
                              fontSize: `${Math.max(9, frag.fontSize * facteur)}px`,
                              lineHeight: `${height}px`,
                            }}
                          />
                          {/* Validation explicite : ne pas dépendre du seul
                              blur, qui n'est pas garanti sur mobile ni quand
                              le focus est perdu autrement. onMouseDown pour
                              agir avant que le champ ne perde le focus. */}
                          <button
                            type="button"
                            aria-label={t.validateAria}
                            title={t.validateTitle}
                            onMouseDown={(e) => {
                              e.preventDefault()
                              commitEditing()
                            }}
                            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink-900 text-vellum-50 shadow-card transition hover:bg-ink-700"
                          >
                            <Check className="size-3.5" />
                          </button>
                        </div>
                      )
                    }

                    const isEdited = edits.has(frag.id)
                    return (
                      <button
                        key={frag.id}
                        type="button"
                        onClick={() => startEdit(frag)}
                        title={frag.original}
                        aria-label={t.editFragmentAria(frag.original)}
                        className={`absolute cursor-text rounded-sm border transition before:absolute before:-inset-x-0.5 before:-inset-y-1 before:content-[''] ${
                          isEdited
                            ? 'border-gold-500/60 bg-gold-400/25'
                            : 'border-transparent bg-gold-400/20 hover:border-gold-400 hover:bg-gold-400/30'
                        }`}
                        style={{ left, top, width, height }}
                      >
                        {isEdited && (
                          <span className="pointer-events-none absolute -right-1 -top-1 size-2 rounded-full bg-gold-500" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {editsList.length > 0 && (
              <div className="rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-ink-900">
                    {t.pendingCount(editsList.length)}
                  </p>
                  <button
                    onClick={cancelAllEdits}
                    className="cursor-pointer text-xs font-medium text-ink-500 transition hover:text-red-700"
                  >
                    {t.cancelAllLabel}
                  </button>
                </div>
                <ul className="flex flex-col gap-2">
                  {editsList.map((e) => (
                    <li
                      key={e.id}
                      className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 text-sm"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="mr-2 text-xs text-ink-400">
                          {t.pageAbbrev(e.pageIndex + 1)}
                        </span>
                        <span className="text-ink-500 line-through">
                          {e.original || t.emptyPlaceholder}
                        </span>
                        <span className="mx-1.5 text-ink-400">→</span>
                        <span className="font-medium text-ink-900">
                          {e.value || t.deletedPlaceholder}
                        </span>
                      </div>
                      <button
                        onClick={() => cancelEdit(e.id)}
                        aria-label={t.cancelEditAria}
                        className="shrink-0 cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <X className="size-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-gold-400/50 bg-gold-400/10 px-5 py-4 text-sm leading-relaxed text-ink-800">
              {t.explanation}
            </div>

            <div className="flex justify-center">
              <Button variant="gold" onClick={apply} disabled={editsList.length === 0}>
                <Download className="size-4" />
                {t.applyButton}
              </Button>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  )
}
