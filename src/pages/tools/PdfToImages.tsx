import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  downloadBlob,
  formatBytes,
  openPdfJsDoc,
  loadPdf,
  parsePageRanges,
  readFileBytes,
  renderPageToCanvas,
  closePdfJsDoc,
} from '../../lib/pdf'
import { chargerJszip } from '../../lib/bibliotheques'
import { ToolShell } from '../../components/ToolShell'
import { SelecteurPages } from '../../components/SelecteurPages'
import { formaterPlages } from '../../lib/plages'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  NumberField,
  OptionRow,
  ResultPanel,
  SegmentedControl,
  SelectField,
  TextField,
} from '../../components/tool-ui'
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

const tool = getTool('pdf-vers-images')!

type Format = 'png' | 'jpg'
type Resolution = 'standard' | 'haute' | 'maximale' | 'personnalisee'

const scaleByResolution: Record<Exclude<Resolution, 'personnalisee'>, number> = {
  standard: 1.5,
  haute: 2.5,
  maximale: 4,
}

/** Bornes de la résolution personnalisée, en dpi (72 dpi = 1×). */
const DPI_MIN = 72
const DPI_MAX = 600
const DPI_PERSONNALISE_DEFAUT = 150

/** Au-delà, la plupart des navigateurs refusent d'allouer le canevas (voir
 * la même constante dans lib/pdf.ts, non exportée — reprise ici à l'identique
 * puisque ce fichier ne peut pas l'importer). */
const COTE_MAX_PX = 6000

/**
 * Ramène l'échelle voulue de sorte que le plus grand côté du rendu ne dépasse
 * pas COTE_MAX_PX : sans cette borne, une résolution personnalisée élevée sur
 * une grande page ferait échouer silencieusement l'export (ou plante le
 * navigateur) plutôt que de produire une image un peu moins fine.
 */
function echelleBornee(largeur1x: number, hauteur1x: number, scale: number): number {
  const plusGrandCote = Math.max(largeur1x, hauteur1x) * scale
  return plusGrandCote > COTE_MAX_PX ? scale * (COTE_MAX_PX / plusGrandCote) : scale
}

interface ResultData {
  blob: Blob
  filename: string
}

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  fileMeta: (size: string, pageCount: number) => string
  formatField: string
  formatHint: string
  resolutionField: string
  resolutionHint: string
  resolutionOptions: { value: Resolution; label: string }[]
  customDpiField: string
  customDpiHint: string
  qualityField: string
  qualityHint: string
  qualityValue: (percent: number) => string
  grayscaleField: string
  grayscaleHint: string
  rangeField: string
  rangeHint: string
  rangePlaceholder: string
  convertButton: string
  busyPreparing: string
  busyConverting: string
  progressPage: (n: number, total: number) => string
  errorNoPageMatch: string
  errorEncrypted: string
  errorReadFailed: string
  errorImageExportFailed: string
  errorConvertFailed: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    formatField: 'Format',
    formatHint: 'Format de chaque image exportée',
    resolutionField: 'Résolution',
    resolutionHint: 'Une résolution plus élevée donne des fichiers plus lourds',
    resolutionOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'Haute' },
      { value: 'maximale', label: 'Maximale' },
      { value: 'personnalisee', label: 'Personnalisée' },
    ],
    customDpiField: 'Résolution personnalisée',
    customDpiHint:
      'De 72 à 600 dpi ; une valeur très élevée sur une grande page est réduite automatiquement pour rester dans les limites du navigateur.',
    qualityField: 'Qualité JPEG',
    qualityHint: 'Une qualité plus élevée donne des fichiers plus lourds',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Niveaux de gris',
    grayscaleHint: 'Convertit chaque image exportée en niveaux de gris',
    rangeField: 'Plage de pages',
    rangeHint: 'Ex. 1-3, 5, 8-10 — laissez vide pour toutes les pages',
    rangePlaceholder: 'Toutes les pages',
    convertButton: 'Convertir en images',
    busyPreparing: 'Préparation…',
    busyConverting: 'Conversion en cours…',
    progressPage: (n, total) => `Page ${n} sur ${total}`,
    errorNoPageMatch: 'Aucune page ne correspond à cette plage.',
    errorEncrypted: 'Ce PDF est protégé par mot de passe et ne peut pas être converti.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorImageExportFailed: 'Échec de l’export de l’image.',
    errorConvertFailed: 'Impossible de convertir ce PDF en images. Vérifiez le fichier et réessayez.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} Seite${pageCount > 1 ? 'n' : ''}`,
    formatField: 'Format',
    formatHint: 'Format jedes exportierten Bildes',
    resolutionField: 'Auflösung',
    resolutionHint: 'Eine höhere Auflösung ergibt grössere Dateien',
    resolutionOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'Hoch' },
      { value: 'maximale', label: 'Maximal' },
      { value: 'personnalisee', label: 'Benutzerdefiniert' },
    ],
    customDpiField: 'Benutzerdefinierte Auflösung',
    customDpiHint:
      'Von 72 bis 600 dpi; ein sehr hoher Wert auf einer grossen Seite wird automatisch reduziert, um innerhalb der Browsergrenzen zu bleiben.',
    qualityField: 'JPEG-Qualität',
    qualityHint: 'Eine höhere Qualität ergibt grössere Dateien',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Graustufen',
    grayscaleHint: 'Wandelt jedes exportierte Bild in Graustufen um',
    rangeField: 'Seitenbereich',
    rangeHint: 'Z. B. 1-3, 5, 8-10 — leer lassen für alle Seiten',
    rangePlaceholder: 'Alle Seiten',
    convertButton: 'In Bilder umwandeln',
    busyPreparing: 'Wird vorbereitet…',
    busyConverting: 'Umwandlung läuft…',
    progressPage: (n, total) => `Seite ${n} von ${total}`,
    errorNoPageMatch: 'Keine Seite entspricht diesem Bereich.',
    errorEncrypted: 'Dieses PDF ist passwortgeschützt und kann nicht umgewandelt werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
    errorImageExportFailed: 'Der Bildexport ist fehlgeschlagen.',
    errorConvertFailed:
      'Dieses PDF kann nicht in Bilder umgewandelt werden. Prüfen Sie die Datei und versuchen Sie es erneut.',
  },
  it: {
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagin${pageCount > 1 ? 'e' : 'a'}`,
    formatField: 'Formato',
    formatHint: 'Formato di ogni immagine esportata',
    resolutionField: 'Risoluzione',
    resolutionHint: 'Una risoluzione più alta produce file più pesanti',
    resolutionOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'Alta' },
      { value: 'maximale', label: 'Massima' },
      { value: 'personnalisee', label: 'Personalizzata' },
    ],
    customDpiField: 'Risoluzione personalizzata',
    customDpiHint:
      'Da 72 a 600 dpi; un valore molto alto su una pagina grande viene ridotto automaticamente per restare nei limiti del browser.',
    qualityField: 'Qualità JPEG',
    qualityHint: 'Una qualità più alta produce file più pesanti',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Scala di grigi',
    grayscaleHint: 'Converte ogni immagine esportata in scala di grigi',
    rangeField: 'Intervallo di pagine',
    rangeHint: 'Es. 1-3, 5, 8-10 — lasci vuoto per tutte le pagine',
    rangePlaceholder: 'Tutte le pagine',
    convertButton: 'Converti in immagini',
    busyPreparing: 'Preparazione…',
    busyConverting: 'Conversione in corso…',
    progressPage: (n, total) => `Pagina ${n} di ${total}`,
    errorNoPageMatch: 'Nessuna pagina corrisponde a questo intervallo.',
    errorEncrypted: 'Questo PDF è protetto da password e non può essere convertito.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorImageExportFailed: 'Esportazione dell’immagine non riuscita.',
    errorConvertFailed: 'Impossibile convertire questo PDF in immagini. Verifichi il file e riprovi.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    formatField: 'Format',
    formatHint: 'Format of each exported image',
    resolutionField: 'Resolution',
    resolutionHint: 'A higher resolution produces larger files',
    resolutionOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'High' },
      { value: 'maximale', label: 'Maximum' },
      { value: 'personnalisee', label: 'Custom' },
    ],
    customDpiField: 'Custom resolution',
    customDpiHint:
      '72 to 600 dpi; a very high value on a large page is automatically reduced to stay within the browser’s limits.',
    qualityField: 'JPEG quality',
    qualityHint: 'A higher quality produces larger files',
    qualityValue: (percent) => `${percent}%`,
    grayscaleField: 'Grayscale',
    grayscaleHint: 'Converts each exported image to grayscale',
    rangeField: 'Page range',
    rangeHint: 'E.g. 1-3, 5, 8-10 — leave blank for all pages',
    rangePlaceholder: 'All pages',
    convertButton: 'Convert to images',
    busyPreparing: 'Preparing…',
    busyConverting: 'Converting…',
    progressPage: (n, total) => `Page ${n} of ${total}`,
    errorNoPageMatch: 'No page matches this range.',
    errorEncrypted: 'This PDF is password-protected and cannot be converted.',
    errorReadFailed: 'This PDF could not be read. Make sure it’s a valid file.',
    errorImageExportFailed: 'Image export failed.',
    errorConvertFailed: 'This PDF could not be converted to images. Check the file and try again.',
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    dropLabelReplace: 'Sustituir el PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    formatField: 'Formato',
    formatHint: 'Formato de cada imagen exportada',
    resolutionField: 'Resolución',
    resolutionHint: 'Una resolución más alta produce archivos más pesados',
    resolutionOptions: [
      { value: 'standard', label: 'Estándar' },
      { value: 'haute', label: 'Alta' },
      { value: 'maximale', label: 'Máxima' },
      { value: 'personnalisee', label: 'Personalizada' },
    ],
    customDpiField: 'Resolución personalizada',
    customDpiHint:
      'De 72 a 600 ppp; un valor muy alto en una página grande se reduce automáticamente para respetar los límites del navegador.',
    qualityField: 'Calidad JPEG',
    qualityHint: 'Una calidad más alta produce archivos más pesados',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Escala de grises',
    grayscaleHint: 'Convierte cada imagen exportada a escala de grises',
    rangeField: 'Intervalo de páginas',
    rangeHint: 'Ej. 1-3, 5, 8-10 — déjelo vacío para todas las páginas',
    rangePlaceholder: 'Todas las páginas',
    convertButton: 'Convertir en imágenes',
    busyPreparing: 'Preparando…',
    busyConverting: 'Convirtiendo…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    errorNoPageMatch: 'Ninguna página corresponde a este intervalo.',
    errorEncrypted: 'Este PDF está protegido con contraseña y no se puede convertir.',
    errorReadFailed: 'No se pudo leer este PDF. Compruebe que se trate de un archivo válido.',
    errorImageExportFailed: 'Error al exportar la imagen.',
    errorConvertFailed: 'No se pudo convertir este PDF en imágenes. Compruebe el archivo e inténtelo de nuevo.',
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    dropLabelReplace: 'Substituir o PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    formatField: 'Formato',
    formatHint: 'Formato de cada imagem exportada',
    resolutionField: 'Resolução',
    resolutionHint: 'Uma resolução mais alta gera arquivos mais pesados',
    resolutionOptions: [
      { value: 'standard', label: 'Padrão' },
      { value: 'haute', label: 'Alta' },
      { value: 'maximale', label: 'Máxima' },
      { value: 'personnalisee', label: 'Personalizada' },
    ],
    customDpiField: 'Resolução personalizada',
    customDpiHint:
      'De 72 a 600 dpi; um valor muito alto numa página grande é reduzido automaticamente para respeitar os limites do navegador.',
    qualityField: 'Qualidade JPEG',
    qualityHint: 'Uma qualidade mais alta gera arquivos mais pesados',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Escala de cinza',
    grayscaleHint: 'Converte cada imagem exportada para escala de cinza',
    rangeField: 'Intervalo de páginas',
    rangeHint: 'Ex.: 1-3, 5, 8-10 — deixe vazio para todas as páginas',
    rangePlaceholder: 'Todas as páginas',
    convertButton: 'Converter em imagens',
    busyPreparing: 'Preparando…',
    busyConverting: 'Convertendo…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    errorNoPageMatch: 'Nenhuma página corresponde a este intervalo.',
    errorEncrypted: 'Este PDF está protegido por senha e não pode ser convertido.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorImageExportFailed: 'Erro ao exportar a imagem.',
    errorConvertFailed: 'Não foi possível converter este PDF em imagens. Verifique o arquivo e tente novamente.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} पृष्ठ`,
    formatField: 'फ़ॉर्मेट',
    formatHint: 'हर एक्सपोर्ट की गई इमेज का फ़ॉर्मेट',
    resolutionField: 'रिज़ॉल्यूशन',
    resolutionHint: 'ज़्यादा रिज़ॉल्यूशन से फ़ाइलें ज़्यादा भारी बनती हैं',
    resolutionOptions: [
      { value: 'standard', label: 'सामान्य' },
      { value: 'haute', label: 'उच्च' },
      { value: 'maximale', label: 'अधिकतम' },
      { value: 'personnalisee', label: 'कस्टम' },
    ],
    customDpiField: 'कस्टम रिज़ॉल्यूशन',
    customDpiHint:
      '72 से 600 dpi तक; बड़े पृष्ठ पर बहुत ऊँचे मान को ब्राउज़र की सीमाओं के भीतर रखने के लिए अपने आप घटा दिया जाता है।',
    qualityField: 'JPEG गुणवत्ता',
    qualityHint: 'ज़्यादा गुणवत्ता से फ़ाइलें ज़्यादा भारी बनती हैं',
    qualityValue: (percent) => `${percent}%`,
    grayscaleField: 'ग्रेस्केल',
    grayscaleHint: 'हर एक्सपोर्ट की गई इमेज को ग्रेस्केल में बदलता है',
    rangeField: 'पृष्ठ-सीमा',
    rangeHint: 'जैसे 1-3, 5, 8-10 — सभी पृष्ठों के लिए खाली छोड़ें',
    rangePlaceholder: 'सभी पृष्ठ',
    convertButton: 'इमेज में बदलें',
    busyPreparing: 'तैयारी हो रही है…',
    busyConverting: 'रूपांतरण जारी है…',
    progressPage: (n, total) => `पृष्ठ ${n} / ${total}`,
    errorNoPageMatch: 'इस सीमा से कोई पृष्ठ मेल नहीं खाता।',
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है और बदली नहीं जा सकती।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorImageExportFailed: 'इमेज एक्सपोर्ट करने में विफल।',
    errorConvertFailed: 'इस PDF को इमेज में नहीं बदला जा सका। फ़ाइल जाँचें और फिर से कोशिश करें।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    fileMeta: (size, pageCount) => `${size} — ${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    formatField: 'الصيغة',
    formatHint: 'صيغة كل صورة مصدَّرة',
    resolutionField: 'الدقة',
    resolutionHint: 'تعطي الدقة الأعلى ملفات أثقل',
    resolutionOptions: [
      { value: 'standard', label: 'قياسية' },
      { value: 'haute', label: 'عالية' },
      { value: 'maximale', label: 'قصوى' },
      { value: 'personnalisee', label: 'مخصّصة' },
    ],
    customDpiField: 'دقة مخصّصة',
    customDpiHint:
      'من 72 إلى 600 dpi؛ وتُخفَّض تلقائيًا أي قيمة مرتفعة جدًا على صفحة كبيرة لتبقى ضمن حدود المتصفح.',
    qualityField: 'جودة JPEG',
    qualityHint: 'تعطي الجودة الأعلى ملفات أثقل',
    qualityValue: (percent) => `${percent}%`,
    grayscaleField: 'تدرجات الرمادي',
    grayscaleHint: 'يحوّل كل صورة مصدَّرة إلى تدرجات الرمادي',
    rangeField: 'نطاق الصفحات',
    rangeHint: 'مثال: 1-3, 5, 8-10 — اتركه فارغًا لكل الصفحات',
    rangePlaceholder: 'كل الصفحات',
    convertButton: 'التحويل إلى صور',
    busyPreparing: 'جارٍ التحضير…',
    busyConverting: 'التحويل جارٍ…',
    progressPage: (n, total) => `الصفحة ${n} من ${total}`,
    errorNoPageMatch: 'لا توجد صفحة تطابق هذا النطاق.',
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن تحويله.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorImageExportFailed: 'فشل تصدير الصورة.',
    errorConvertFailed: 'تعذّر تحويل ملف PDF هذا إلى صور. تحقق من الملف وأعد المحاولة.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} หน้า`,
    formatField: 'รูปแบบ',
    formatHint: 'รูปแบบของแต่ละรูปภาพที่ส่งออก',
    resolutionField: 'ความละเอียด',
    resolutionHint: 'ความละเอียดที่สูงขึ้นทำให้ไฟล์ใหญ่ขึ้น',
    resolutionOptions: [
      { value: 'standard', label: 'มาตรฐาน' },
      { value: 'haute', label: 'สูง' },
      { value: 'maximale', label: 'สูงสุด' },
      { value: 'personnalisee', label: 'กำหนดเอง' },
    ],
    customDpiField: 'ความละเอียดที่กำหนดเอง',
    customDpiHint:
      'ตั้งแต่ 72 ถึง 600 dpi ค่าที่สูงมากบนหน้าใหญ่จะถูกลดลงอัตโนมัติเพื่อให้อยู่ในขีดจำกัดของเบราว์เซอร์',
    qualityField: 'คุณภาพ JPEG',
    qualityHint: 'คุณภาพที่สูงขึ้นทำให้ไฟล์ใหญ่ขึ้น',
    qualityValue: (percent) => `${percent}%`,
    grayscaleField: 'ระดับสีเทา',
    grayscaleHint: 'แปลงแต่ละรูปภาพที่ส่งออกเป็นระดับสีเทา',
    rangeField: 'ช่วงหน้า',
    rangeHint: 'เช่น 1-3, 5, 8-10 — เว้นว่างไว้สำหรับทุกหน้า',
    rangePlaceholder: 'ทุกหน้า',
    convertButton: 'แปลงเป็นรูปภาพ',
    busyPreparing: 'กำลังเตรียม…',
    busyConverting: 'กำลังแปลง…',
    progressPage: (n, total) => `หน้า ${n} จาก ${total}`,
    errorNoPageMatch: 'ไม่มีหน้าใดตรงกับช่วงนี้',
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่านและแปลงไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorImageExportFailed: 'ส่งออกรูปภาพไม่สำเร็จ',
    errorConvertFailed: 'แปลง PDF นี้เป็นรูปภาพไม่ได้ โปรดตรวจสอบไฟล์แล้วลองอีกครั้ง',
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    dropLabelReplace: 'PDFを置き換える',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}ページ`,
    formatField: '形式',
    formatHint: '書き出す各画像の形式',
    resolutionField: '解像度',
    resolutionHint: '解像度を上げると、ファイルは重くなります',
    resolutionOptions: [
      { value: 'standard', label: '標準' },
      { value: 'haute', label: '高' },
      { value: 'maximale', label: '最高' },
      { value: 'personnalisee', label: 'カスタム' },
    ],
    customDpiField: 'カスタム解像度',
    customDpiHint:
      '72〜600 dpi。大きなページで値が高すぎる場合は、ブラウザーの制限に合わせて自動的に下げられます。',
    qualityField: 'JPEG品質',
    qualityHint: '品質を上げると、ファイルは重くなります',
    qualityValue: (percent) => `${percent}％`,
    grayscaleField: 'グレースケール',
    grayscaleHint: '書き出す各画像をグレースケールに変換します',
    rangeField: 'ページ範囲',
    rangeHint: '例：1-3, 5, 8-10 — すべてのページなら空欄のままにしてください',
    rangePlaceholder: 'すべてのページ',
    convertButton: '画像に変換',
    busyPreparing: '準備しています…',
    busyConverting: '変換しています…',
    progressPage: (n, total) => `${total}ページ中${n}ページ目`,
    errorNoPageMatch: 'この範囲に該当するページはありません。',
    errorEncrypted: 'このPDFはパスワードで保護されているため、変換できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorImageExportFailed: '画像の書き出し中にエラーが発生しました。',
    errorConvertFailed: 'このPDFを画像に変換できませんでした。ファイルを確認して、もう一度お試しください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')}`,
    formatField: 'Формат',
    formatHint: 'Формат кожного експортованого зображення',
    resolutionField: 'Роздільна здатність',
    resolutionHint: 'Вища роздільна здатність дає важчі файли',
    resolutionOptions: [
      { value: 'standard', label: 'Стандартна' },
      { value: 'haute', label: 'Висока' },
      { value: 'maximale', label: 'Максимальна' },
      { value: 'personnalisee', label: 'Власна' },
    ],
    customDpiField: 'Власна роздільна здатність',
    customDpiHint:
      'Від 72 до 600 dpi; надто високе значення на великій сторінці автоматично зменшується, щоб дотриматися обмежень браузера.',
    qualityField: 'Якість JPEG',
    qualityHint: 'Вища якість дає важчі файли',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Відтінки сірого',
    grayscaleHint: 'Конвертує кожне експортоване зображення у відтінки сірого',
    rangeField: 'Діапазон сторінок',
    rangeHint: 'Напр.: 1-3, 5, 8-10: залиште порожнім для всіх сторінок',
    rangePlaceholder: 'Усі сторінки',
    convertButton: 'Конвертувати в зображення',
    busyPreparing: 'Підготовка…',
    busyConverting: 'Конвертація…',
    progressPage: (n, total) => `Сторінка ${n} із ${total}`,
    errorNoPageMatch: 'Жодна сторінка не відповідає цьому діапазону.',
    errorEncrypted: 'Цей PDF захищено паролем, і його не можна конвертувати.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorImageExportFailed: 'Помилка під час експорту зображення.',
    errorConvertFailed: 'Не вдалося конвертувати цей PDF у зображення. Перевірте файл і спробуйте ще раз.',
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}페이지`,
    formatField: '형식',
    formatHint: '내보낼 각 이미지의 형식',
    resolutionField: '해상도',
    resolutionHint: '해상도가 높을수록 파일이 커집니다',
    resolutionOptions: [
      { value: 'standard', label: '표준' },
      { value: 'haute', label: '높음' },
      { value: 'maximale', label: '최대' },
      { value: 'personnalisee', label: '사용자 지정' },
    ],
    customDpiField: '사용자 지정 해상도',
    customDpiHint:
      '72~600 dpi입니다. 큰 페이지에 너무 높은 값을 지정하면 브라우저의 제한에 맞게 자동으로 낮춰집니다.',
    qualityField: 'JPEG 화질',
    qualityHint: '화질이 높을수록 파일이 커집니다',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: '회색조',
    grayscaleHint: '내보내는 각 이미지를 회색조로 변환합니다',
    rangeField: '페이지 범위',
    rangeHint: '예: 1-3, 5, 8-10 — 모든 페이지는 비워 두세요',
    rangePlaceholder: '모든 페이지',
    convertButton: '이미지로 변환',
    busyPreparing: '준비하는 중…',
    busyConverting: '변환하는 중…',
    progressPage: (n, total) => `${total}페이지 중 ${n}페이지`,
    errorNoPageMatch: '이 범위에 해당하는 페이지가 없습니다.',
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있어 변환할 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorImageExportFailed: '이미지를 내보내는 중 오류가 발생했습니다.',
    errorConvertFailed: '이 PDF를 이미지로 변환할 수 없습니다. 파일을 확인하고 다시 시도해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')}`,
    formatField: 'Формат',
    formatHint: 'Формат каждого экспортируемого изображения',
    resolutionField: 'Разрешение',
    resolutionHint: 'Более высокое разрешение даёт более тяжёлые файлы',
    resolutionOptions: [
      { value: 'standard', label: 'Стандартное' },
      { value: 'haute', label: 'Высокое' },
      { value: 'maximale', label: 'Максимальное' },
      { value: 'personnalisee', label: 'Своё' },
    ],
    customDpiField: 'Своё разрешение',
    customDpiHint:
      'От 72 до 600 dpi; слишком высокое значение для большой страницы автоматически уменьшается, чтобы уложиться в ограничения браузера.',
    qualityField: 'Качество JPEG',
    qualityHint: 'Более высокое качество даёт более тяжёлые файлы',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Оттенки серого',
    grayscaleHint: 'Преобразует каждое экспортируемое изображение в оттенки серого',
    rangeField: 'Диапазон страниц',
    rangeHint: 'Напр. 1-3, 5, 8-10 — оставьте пустым для всех страниц',
    rangePlaceholder: 'Все страницы',
    convertButton: 'Преобразовать в изображения',
    busyPreparing: 'Подготовка…',
    busyConverting: 'Идёт преобразование…',
    progressPage: (n, total) => `Страница ${n} из ${total}`,
    errorNoPageMatch: 'Ни одна страница не соответствует этому диапазону.',
    errorEncrypted: 'Этот PDF защищён паролем и не может быть преобразован.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorImageExportFailed: 'Не удалось экспортировать изображение.',
    errorConvertFailed: 'Не удалось преобразовать этот PDF в изображения. Проверьте файл и повторите попытку.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    fileMeta: (size, pageCount) => `${size}——${pageCount} 页`,
    formatField: '格式',
    formatHint: '每张导出图片的格式',
    resolutionField: '分辨率',
    resolutionHint: '分辨率越高，文件越大',
    resolutionOptions: [
      { value: 'standard', label: '标准' },
      { value: 'haute', label: '高' },
      { value: 'maximale', label: '最高' },
      { value: 'personnalisee', label: '自定义' },
    ],
    customDpiField: '自定义分辨率',
    customDpiHint:
      '72 至 600 dpi；对于大尺寸页面，过高的数值会被自动调低，以保持在浏览器的限制之内。',
    qualityField: 'JPEG 质量',
    qualityHint: '质量越高，文件越大',
    qualityValue: (percent) => `${percent}%`,
    grayscaleField: '灰度',
    grayscaleHint: '将每张导出的图片转换为灰度',
    rangeField: '页码范围',
    rangeHint: '例如 1-3, 5, 8-10——留空表示所有页面',
    rangePlaceholder: '所有页面',
    convertButton: '转换为图片',
    busyPreparing: '正在准备…',
    busyConverting: '正在转换…',
    progressPage: (n, total) => `第 ${n} 页，共 ${total} 页`,
    errorNoPageMatch: '没有任何页面符合此范围。',
    errorEncrypted: '此 PDF 受密码保护，无法转换。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorImageExportFailed: '导出图片失败。',
    errorConvertFailed: '无法将此 PDF 转换为图片。请检查文件后重试。',
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'}`,
    formatField: 'Format',
    formatHint: 'Format każdego eksportowanego obrazu',
    resolutionField: 'Rozdzielczość',
    resolutionHint: 'Wyższa rozdzielczość daje cięższe pliki',
    resolutionOptions: [
      { value: 'standard', label: 'Standardowa' },
      { value: 'haute', label: 'Wysoka' },
      { value: 'maximale', label: 'Maksymalna' },
      { value: 'personnalisee', label: 'Niestandardowa' },
    ],
    customDpiField: 'Niestandardowa rozdzielczość',
    customDpiHint:
      'Od 72 do 600 dpi; zbyt wysoka wartość na dużej stronie jest automatycznie zmniejszana, aby zmieścić się w limitach przeglądarki.',
    qualityField: 'Jakość JPEG',
    qualityHint: 'Wyższa jakość daje cięższe pliki',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Skala szarości',
    grayscaleHint: 'Konwertuje każdy eksportowany obraz na skalę szarości',
    rangeField: 'Zakres stron',
    rangeHint: 'Np.: 1-3, 5, 8-10 — zostaw puste dla wszystkich stron',
    rangePlaceholder: 'Wszystkie strony',
    convertButton: 'Przekonwertuj na obrazy',
    busyPreparing: 'Przygotowywanie…',
    busyConverting: 'Konwertowanie…',
    progressPage: (n, total) => `Strona ${n} z ${total}`,
    errorNoPageMatch: 'Żadna strona nie odpowiada temu zakresowi.',
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem i nie można go przekonwertować.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorImageExportFailed: 'Błąd podczas eksportowania obrazu.',
    errorConvertFailed: 'Nie udało się przekonwertować tego pliku PDF na obrazy. Sprawdź plik i spróbuj ponownie.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropLabelReplace: 'PDF’i değiştir',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} sayfa`,
    formatField: 'Biçim',
    formatHint: 'Dışa aktarılan her görselin biçimi',
    resolutionField: 'Çözünürlük',
    resolutionHint: 'Daha yüksek bir çözünürlük daha ağır dosyalar oluşturur',
    resolutionOptions: [
      { value: 'standard', label: 'Standart' },
      { value: 'haute', label: 'Yüksek' },
      { value: 'maximale', label: 'Azami' },
      { value: 'personnalisee', label: 'Özel' },
    ],
    customDpiField: 'Özel çözünürlük',
    customDpiHint:
      '72 ile 600 dpi arasında; büyük bir sayfada çok yüksek bir değer, tarayıcı sınırlarına uymak için otomatik olarak düşürülür.',
    qualityField: 'JPEG kalitesi',
    qualityHint: 'Daha yüksek bir kalite daha ağır dosyalar oluşturur',
    qualityValue: (percent) => `%${percent}`,
    grayscaleField: 'Gri tonlama',
    grayscaleHint: 'Dışa aktarılan her görseli gri tonlamaya dönüştürür',
    rangeField: 'Sayfa aralığı',
    rangeHint: 'Örn.: 1-3, 5, 8-10 — tüm sayfalar için boş bırakın',
    rangePlaceholder: 'Tüm sayfalar',
    convertButton: 'Görsellere dönüştür',
    busyPreparing: 'Hazırlanıyor…',
    busyConverting: 'Dönüştürülüyor…',
    progressPage: (n, total) => `${total} sayfadan ${n}.`,
    errorNoPageMatch: 'Bu aralığa uyan sayfa yok.',
    errorEncrypted: 'Bu PDF parola ile korunuyor ve dönüştürülemiyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorImageExportFailed: 'Görsel dışa aktarılırken hata oluştu.',
    errorConvertFailed: 'Bu PDF görsellere dönüştürülemedi. Dosyayı kontrol edin ve tekrar deneyin.',
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    dropLabelReplace: 'Ganti PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} halaman`,
    formatField: 'Format',
    formatHint: 'Format setiap gambar yang diekspor',
    resolutionField: 'Resolusi',
    resolutionHint: 'Resolusi yang lebih tinggi menghasilkan berkas yang lebih berat',
    resolutionOptions: [
      { value: 'standard', label: 'Standar' },
      { value: 'haute', label: 'Tinggi' },
      { value: 'maximale', label: 'Maksimal' },
      { value: 'personnalisee', label: 'Kustom' },
    ],
    customDpiField: 'Resolusi kustom',
    customDpiHint:
      'Dari 72 hingga 600 dpi; nilai yang terlalu tinggi pada halaman besar dikurangi secara otomatis agar tetap dalam batas peramban.',
    qualityField: 'Kualitas JPEG',
    qualityHint: 'Kualitas yang lebih tinggi menghasilkan berkas yang lebih berat',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Skala abu-abu',
    grayscaleHint: 'Mengonversi setiap gambar yang diekspor menjadi skala abu-abu',
    rangeField: 'Rentang halaman',
    rangeHint: 'Mis.: 1-3, 5, 8-10 — biarkan kosong untuk semua halaman',
    rangePlaceholder: 'Semua halaman',
    convertButton: 'Konversi ke gambar',
    busyPreparing: 'Menyiapkan…',
    busyConverting: 'Mengonversi…',
    progressPage: (n, total) => `Halaman ${n} dari ${total}`,
    errorNoPageMatch: 'Tidak ada halaman yang sesuai dengan rentang ini.',
    errorEncrypted: 'PDF ini dilindungi kata sandi dan tidak dapat dikonversi.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorImageExportFailed: 'Terjadi kesalahan saat mengekspor gambar.',
    errorConvertFailed: 'PDF ini tidak dapat dikonversi menjadi gambar. Periksa berkasnya dan coba lagi.',
  },
  nl: {
    dropLabel: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'De PDF vervangen',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagina${pageCount !== 1 ? '’s' : ''}`,
    formatField: 'Formaat',
    formatHint: 'Formaat van elke geëxporteerde afbeelding',
    resolutionField: 'Resolutie',
    resolutionHint: 'Een hogere resolutie geeft grotere bestanden',
    resolutionOptions: [
      { value: 'standard', label: 'Standaard' },
      { value: 'haute', label: 'Hoog' },
      { value: 'maximale', label: 'Maximaal' },
      { value: 'personnalisee', label: 'Aangepast' },
    ],
    customDpiField: 'Aangepaste resolutie',
    customDpiHint:
      'Van 72 tot 600 dpi; een zeer hoge waarde op een grote pagina wordt automatisch verlaagd om binnen de grenzen van de browser te blijven.',
    qualityField: 'JPEG-kwaliteit',
    qualityHint: 'Een hogere kwaliteit geeft grotere bestanden',
    qualityValue: (percent) => `${percent}%`,
    grayscaleField: 'Grijstinten',
    grayscaleHint: 'Zet elke geëxporteerde afbeelding om naar grijstinten',
    rangeField: 'Paginabereik',
    rangeHint: 'Bijv. 1-3, 5, 8-10 — laat leeg voor alle pagina’s',
    rangePlaceholder: 'Alle pagina’s',
    convertButton: 'Omzetten naar afbeeldingen',
    busyPreparing: 'Voorbereiden…',
    busyConverting: 'Omzetten bezig…',
    progressPage: (n, total) => `Pagina ${n} van ${total}`,
    errorNoPageMatch: 'Geen enkele pagina komt overeen met dit bereik.',
    errorEncrypted: 'Deze PDF is beveiligd met een wachtwoord en kan niet worden omgezet.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorImageExportFailed: 'Het exporteren van de afbeelding is mislukt.',
    errorConvertFailed: 'Deze PDF kon niet worden omgezet naar afbeeldingen. Controleer het bestand en probeer het opnieuw.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} trang`,
    formatField: 'Định dạng',
    formatHint: 'Định dạng của mỗi hình ảnh xuất ra',
    resolutionField: 'Độ phân giải',
    resolutionHint: 'Độ phân giải cao hơn cho ra tệp nặng hơn',
    resolutionOptions: [
      { value: 'standard', label: 'Tiêu chuẩn' },
      { value: 'haute', label: 'Cao' },
      { value: 'maximale', label: 'Tối đa' },
      { value: 'personnalisee', label: 'Tùy chỉnh' },
    ],
    customDpiField: 'Độ phân giải tùy chỉnh',
    customDpiHint:
      'Từ 72 đến 600 dpi; một giá trị rất cao trên một trang lớn sẽ tự động giảm xuống để nằm trong giới hạn của trình duyệt.',
    qualityField: 'Chất lượng JPEG',
    qualityHint: 'Chất lượng cao hơn cho ra tệp nặng hơn',
    qualityValue: (percent) => `${percent} %`,
    grayscaleField: 'Thang xám',
    grayscaleHint: 'Chuyển mỗi hình ảnh xuất ra sang thang xám',
    rangeField: 'Phạm vi trang',
    rangeHint: 'Vd. 1-3, 5, 8-10 — để trống nếu muốn tất cả các trang',
    rangePlaceholder: 'Tất cả các trang',
    convertButton: 'Chuyển đổi sang hình ảnh',
    busyPreparing: 'Đang chuẩn bị…',
    busyConverting: 'Đang chuyển đổi…',
    progressPage: (n, total) => `Trang ${n} trên ${total}`,
    errorNoPageMatch: 'Không có trang nào khớp với phạm vi này.',
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể chuyển đổi.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorImageExportFailed: 'Xuất hình ảnh thất bại.',
    errorConvertFailed: 'Không thể chuyển đổi tệp PDF này sang hình ảnh. Hãy kiểm tra tệp và thử lại.',
  },
}

/** Convertit en place le rendu d'une page (luma 601), pour l'option « niveaux de gris ». */
function convertirEnGris(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = image.data
  for (let i = 0; i < data.length; i += 4) {
    const gris = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
    data[i] = data[i + 1] = data[i + 2] = gris
  }
  ctx.putImageData(image, 0, 0)
}

export default function PdfToImages() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [format, setFormat] = useState<Format>('png')
  const [resolution, setResolution] = useState<Resolution>('standard')
  // Résolution personnalisée, en dpi ; sans effet tant que « Personnalisée »
  // n'est pas choisie.
  const [customDpi, setCustomDpi] = useState(DPI_PERSONNALISE_DEFAUT)
  // Qualité JPEG en pourcentage (curseur) ; 92 reprend la valeur qui était
  // codée en dur avant l'ajout de ce réglage.
  const [jpegQuality, setJpegQuality] = useState(92)
  const [grayscale, setGrayscale] = useState(false)
  const [rangeInput, setRangeInput] = useState('')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progressText, setProgressText] = useState('')
  const [result, setResult] = useState<ResultData | null>(null)

  const addFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    try {
      const b = await readFileBytes(f)
      const doc = await loadPdf(b)
      setFile(f)
      setBytes(b)
      setPageCount(doc.getPageCount())
      setResult(null)
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypt/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
      )
    }
  }

  const reset = () => {
    setFile(null)
    setBytes(null)
    setPageCount(0)
    setRangeInput('')
    setResult(null)
    setError('')
    setState('idle')
  }

  const convert = async () => {
    if (!bytes) return
    setState('working')
    setError('')
    setProgressText(t.busyPreparing)
    try {
      const doc = await openPdfJsDoc(bytes)
      const indices = rangeInput.trim()
        ? parsePageRanges(rangeInput, pageCount)
        : Array.from({ length: pageCount }, (_, i) => i)

      if (indices.length === 0) {
        throw new Error(t.errorNoPageMatch)
      }

      const scaleVoulue = resolution === 'personnalisee' ? customDpi / 72 : scaleByResolution[resolution]
      const mime = format === 'png' ? 'image/png' : 'image/jpeg'
      const ext = format === 'png' ? 'png' : 'jpg'
      const pages: { name: string; blob: Blob }[] = []

      for (let n = 0; n < indices.length; n++) {
        const pageIndex = indices[n]
        setProgressText(t.progressPage(n + 1, indices.length))
        // Bornée par page (les pages d'un même PDF peuvent avoir des tailles
        // différentes) : voir echelleBornee ci-dessus.
        const pageAvant = await doc.getPage(pageIndex + 1)
        const base1x = pageAvant.getViewport({ scale: 1 })
        const scale = echelleBornee(base1x.width, base1x.height, scaleVoulue)
        const { canvas } = await renderPageToCanvas(doc, pageIndex, scale)
        if (grayscale) convertirEnGris(canvas)
        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error(t.errorImageExportFailed))),
            mime,
            format === 'jpg' ? jpegQuality / 100 : undefined,
          )
        })
        pages.push({ name: `page-${String(pageIndex + 1).padStart(2, '0')}.${ext}`, blob })
      }

      await closePdfJsDoc(doc)

      if (pages.length === 1) {
        setResult({ blob: pages[0].blob, filename: `page-${indices[0] + 1}.${ext}` })
      } else {
        const JSZip = await chargerJszip()
        const zip = new JSZip()
        for (const p of pages) zip.file(p.name, p.blob)
        const zipBlob = await zip.generateAsync({ type: 'blob' })
        setResult({ blob: zipBlob, filename: 'vellumpdf-images.zip' })
      }
      setState('done')
    } catch (e) {
      const message = e instanceof Error ? e.message : ''
      setError(message === t.errorNoPageMatch ? message : t.errorConvertFailed)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progressText || t.busyConverting} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={result.filename}
          size={result.blob.size}
          onDownload={() => downloadBlob(result.blob, result.filename)}
          onReset={reset}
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

        {error && <ErrorNote message={error} />}

        {file && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
                <p className="text-xs text-ink-500">
                  {t.fileMeta(formatBytes(file.size), pageCount)}
                </p>
              </div>
            </div>

            <div>
              <OptionRow label={t.formatField} hint={t.formatHint}>
                <SegmentedControl
                  value={format}
                  onChange={setFormat}
                  options={[
                    { value: 'png', label: 'PNG' },
                    { value: 'jpg', label: 'JPG' },
                  ]}
                />
              </OptionRow>
              <OptionRow label={t.resolutionField} hint={t.resolutionHint}>
                {/* Quatre niveaux dont trois avec un suffixe dpi : un
                    SelectField évite le débordement horizontal d'un
                    SegmentedControl sur téléphone (voir le brief de ce lot). */}
                <SelectField
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value as Resolution)}
                  options={t.resolutionOptions.map((o) =>
                    o.value === 'personnalisee'
                      ? o
                      : { ...o, label: `${o.label} (${Math.round(72 * scaleByResolution[o.value])} dpi)` },
                  )}
                  className="w-56"
                />
              </OptionRow>
              {resolution === 'personnalisee' && (
                <OptionRow label={t.customDpiField} hint={t.customDpiHint}>
                  <NumberField
                    min={DPI_MIN}
                    max={DPI_MAX}
                    value={customDpi}
                    onChange={(e) => {
                      const n = Number(e.target.value)
                      setCustomDpi(Number.isFinite(n) ? Math.min(DPI_MAX, Math.max(DPI_MIN, n)) : DPI_PERSONNALISE_DEFAUT)
                    }}
                  />
                </OptionRow>
              )}
              {format === 'jpg' && (
                <OptionRow label={t.qualityField} hint={t.qualityHint}>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={50}
                      max={100}
                      step={1}
                      value={jpegQuality}
                      onChange={(e) => setJpegQuality(Number(e.target.value))}
                      className="h-1.5 w-36 cursor-pointer appearance-none rounded-full bg-ink-900/15 accent-gold-500"
                    />
                    <span className="w-12 shrink-0 text-right text-xs tabular-nums text-ink-500">
                      {t.qualityValue(jpegQuality)}
                    </span>
                  </div>
                </OptionRow>
              )}
              <OptionRow label={t.grayscaleField} hint={t.grayscaleHint}>
                <input
                  type="checkbox"
                  checked={grayscale}
                  onChange={(e) => setGrayscale(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
              <OptionRow label={t.rangeField} hint={t.rangeHint}>
                <TextField
                  value={rangeInput}
                  onChange={(e) => setRangeInput(e.target.value)}
                  placeholder={t.rangePlaceholder}
                  className="w-56"
                />
              </OptionRow>
            </div>

            {/* Champ vide = toutes les pages ; « Aucune » y écrit « - », qui ne
                désigne aucune page, pour que la grille reste vide. */}
            <SelecteurPages
              file={file}
              pageCount={pageCount}
              selection={
                rangeInput.trim()
                  ? parsePageRanges(rangeInput, pageCount)
                  : Array.from({ length: pageCount }, (_, i) => i)
              }
              onSelection={(ix) =>
                setRangeInput(
                  ix.length === 0 ? '-' : ix.length === pageCount ? '' : formaterPlages(ix),
                )
              }
            />

            <Button onClick={convert} className="bouton-final self-center">
              {t.convertButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
