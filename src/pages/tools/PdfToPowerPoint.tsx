import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Presentation } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, formatBytes, loadPdf, parsePageRanges, readFileBytes } from '../../lib/pdf'
import { formaterPlages } from '../../lib/plages'
import { pdfVersPptx, type QualitePptx } from '../../lib/pdfVersPptx'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { SelecteurPages } from '../../components/SelecteurPages'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  ResultPanel,
  SegmentedControl,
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

const tool = getTool('pdf-vers-powerpoint')!

interface Copy {
  dropLabel: string
  fileInfo: (taille: string, pages: number) => string
  honnete: string
  rangeLabel: string
  rangeHint: string
  qualiteLabel: string
  qualiteHint: string
  qualiteOptions: { value: QualitePptx; label: string }[]
  notesLabel: string
  notesHint: string
  convertButton: (n: number) => string
  busy: (fait: number, total: number) => string
  bilan: (n: number) => string
  errorEncrypted: string
  errorNoPage: string
  errorGeneric: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à convertir en PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} page${pages > 1 ? 's' : ''}`,
    honnete:
      'Chaque page devient une diapositive identique à l’original, sous forme d’image : le texte n’est pas modifiable dans la diapositive, mais il est repris dans les notes du présentateur.',
    rangeLabel: 'Pages à convertir',
    rangeHint: 'Laissez vide pour toutes les pages, ou indiquez par exemple « 1-3, 5 ».',
    qualiteLabel: 'Netteté',
    qualiteHint: 'Haute pour une projection sur grand écran ; le fichier est plus lourd.',
    qualiteOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'Haute' },
    ],
    notesLabel: 'Texte des pages dans les notes',
    notesHint: 'Le texte de chaque page est copié dans les notes du présentateur de sa diapositive.',
    convertButton: (n) => `Créer ${n} diapositive${n > 1 ? 's' : ''}`,
    busy: (fait, total) => `Diapositive ${fait} sur ${total}…`,
    bilan: (n) => `${n} diapositive${n > 1 ? 's' : ''}, au format des pages du PDF.`,
    errorEncrypted: 'Ce PDF est protégé par un mot de passe. Déverrouillez-le d’abord avec l’outil « Déverrouiller PDF ».',
    errorNoPage: 'Aucune page ne correspond à cette sélection.',
    errorGeneric: 'Impossible de convertir ce PDF. Vérifiez qu’il s’ouvre normalement.',
  },
  de: {
    dropLabel: 'PDF zum Umwandeln in PowerPoint ablegen',
    fileInfo: (taille, pages) => `${taille} — ${pages} Seite${pages > 1 ? 'n' : ''}`,
    honnete:
      'Jede Seite wird zu einer Folie, die dem Original entspricht, als Bild: Der Text ist auf der Folie nicht bearbeitbar, wird aber in die Notizen übernommen.',
    rangeLabel: 'Umzuwandelnde Seiten',
    rangeHint: 'Leer lassen für alle Seiten, oder zum Beispiel «1-3, 5» angeben.',
    qualiteLabel: 'Schärfe',
    qualiteHint: 'Hoch für die Projektion auf grosser Leinwand; die Datei wird schwerer.',
    qualiteOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'Hoch' },
    ],
    notesLabel: 'Seitentext in den Notizen',
    notesHint: 'Der Text jeder Seite wird in die Referentennotizen ihrer Folie kopiert.',
    convertButton: (n) => `${n} Folie${n > 1 ? 'n' : ''} erstellen`,
    busy: (fait, total) => `Folie ${fait} von ${total}…`,
    bilan: (n) => `${n} Folie${n > 1 ? 'n' : ''}, im Format der PDF-Seiten.`,
    errorEncrypted: 'Dieses PDF ist passwortgeschützt. Entsperren Sie es zuerst mit dem Werkzeug „PDF-Passwort entfernen“.',
    errorNoPage: 'Keine Seite entspricht dieser Auswahl.',
    errorGeneric: 'Dieses PDF kann nicht umgewandelt werden. Prüfen Sie, ob es sich normal öffnen lässt.',
  },
  it: {
    dropLabel: 'Depositi il PDF da convertire in PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${pages > 1 ? 'pagine' : 'pagina'}`,
    honnete:
      'Ogni pagina diventa una diapositiva identica all’originale, come immagine: il testo non è modificabile nella diapositiva, ma è ripreso nelle note del relatore.',
    rangeLabel: 'Pagine da convertire',
    rangeHint: 'Lasci vuoto per tutte le pagine, oppure indichi per esempio «1-3, 5».',
    qualiteLabel: 'Nitidezza',
    qualiteHint: 'Alta per una proiezione su grande schermo; il file è più pesante.',
    qualiteOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'Alta' },
    ],
    notesLabel: 'Testo delle pagine nelle note',
    notesHint: 'Il testo di ogni pagina è copiato nelle note del relatore della sua diapositiva.',
    convertButton: (n) => `Creare ${n} ${n > 1 ? 'diapositive' : 'diapositiva'}`,
    busy: (fait, total) => `Diapositiva ${fait} di ${total}…`,
    bilan: (n) => `${n} ${n > 1 ? 'diapositive' : 'diapositiva'}, nel formato delle pagine del PDF.`,
    errorEncrypted: 'Questo PDF è protetto da password. Lo sblocchi prima con lo strumento «Sbloccare PDF».',
    errorNoPage: 'Nessuna pagina corrisponde a questa selezione.',
    errorGeneric: 'Impossibile convertire questo PDF. Verifichi che si apra normalmente.',
  },
  en: {
    dropLabel: 'Drop the PDF to convert to PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} page${pages > 1 ? 's' : ''}`,
    honnete:
      'Each page becomes a slide identical to the original, as an image: the text cannot be edited on the slide, but it is copied into the speaker notes.',
    rangeLabel: 'Pages to convert',
    rangeHint: 'Leave blank for every page, or enter for example “1-3, 5”.',
    qualiteLabel: 'Sharpness',
    qualiteHint: 'High for projecting on a large screen; the file is heavier.',
    qualiteOptions: [
      { value: 'standard', label: 'Standard' },
      { value: 'haute', label: 'High' },
    ],
    notesLabel: 'Page text in the notes',
    notesHint: 'The text of each page is copied into its slide’s speaker notes.',
    convertButton: (n) => `Create ${n} slide${n > 1 ? 's' : ''}`,
    busy: (fait, total) => `Slide ${fait} of ${total}…`,
    bilan: (n) => `${n} slide${n > 1 ? 's' : ''}, in the format of the PDF pages.`,
    errorEncrypted: 'This PDF is password-protected. Unlock it first with the “Unlock PDF” tool.',
    errorNoPage: 'No page matches this selection.',
    errorGeneric: 'This PDF cannot be converted. Check that it opens normally.',
  },
  es: {
    dropLabel: 'Suelte el PDF que quiere convertir a PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} página${pages !== 1 ? 's' : ''}`,
    honnete:
      'Cada página se convierte en una diapositiva idéntica al original, como imagen: el texto no se puede editar en la diapositiva, pero se copia en las notas del orador.',
    rangeLabel: 'Páginas que convertir',
    rangeHint: 'Deje vacío para todas las páginas, o indique por ejemplo «1-3, 5».',
    qualiteLabel: 'Nitidez',
    qualiteHint: 'Alta para proyectar en pantalla grande; el archivo pesa más.',
    qualiteOptions: [
      { value: 'standard', label: 'Estándar' },
      { value: 'haute', label: 'Alta' },
    ],
    notesLabel: 'Texto de las páginas en las notas',
    notesHint: 'El texto de cada página se copia en las notas del orador de su diapositiva.',
    convertButton: (n) => `Crear ${n} diapositiva${n !== 1 ? 's' : ''}`,
    busy: (fait, total) => `Diapositiva ${fait} de ${total}…`,
    bilan: (n) => `${n} diapositiva${n !== 1 ? 's' : ''}, con el formato de las páginas del PDF.`,
    errorEncrypted: 'Este PDF está protegido con contraseña. Desbloquéelo primero con la herramienta «Desbloquear PDF».',
    errorNoPage: 'Ninguna página corresponde a esta selección.',
    errorGeneric: 'No se puede convertir este PDF. Compruebe que se abra con normalidad.',
  },
  pt: {
    dropLabel: 'Solte o PDF que quer converter em PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} página${pages !== 1 ? 's' : ''}`,
    honnete:
      'Cada página vira um slide idêntico ao original, como imagem: o texto não é editável no slide, mas é copiado nas anotações do apresentador.',
    rangeLabel: 'Páginas a converter',
    rangeHint: 'Deixe vazio para todas as páginas, ou indique por exemplo «1-3, 5».',
    qualiteLabel: 'Nitidez',
    qualiteHint: 'Alta para projetar em tela grande; o arquivo fica mais pesado.',
    qualiteOptions: [
      { value: 'standard', label: 'Padrão' },
      { value: 'haute', label: 'Alta' },
    ],
    notesLabel: 'Texto das páginas nas anotações',
    notesHint: 'O texto de cada página é copiado nas anotações do apresentador do seu slide.',
    convertButton: (n) => `Criar ${n} slide${n !== 1 ? 's' : ''}`,
    busy: (fait, total) => `Slide ${fait} de ${total}…`,
    bilan: (n) => `${n} slide${n !== 1 ? 's' : ''}, no formato das páginas do PDF.`,
    errorEncrypted: 'Este PDF está protegido por senha. Desbloqueie-o primeiro com a ferramenta «Desbloquear PDF».',
    errorNoPage: 'Nenhuma página corresponde a esta seleção.',
    errorGeneric: 'Não foi possível converter este PDF. Verifique se ele abre normalmente.',
  },
  hi: {
    dropLabel: 'PowerPoint में बदलने वाली PDF यहाँ छोड़ें',
    fileInfo: (taille, pages) => `${taille} — ${pages} पृष्ठ`,
    honnete:
      'हर पृष्ठ मूल जैसी एक स्लाइड बन जाता है, इमेज के रूप में: स्लाइड में टेक्स्ट संपादित नहीं किया जा सकता, पर वह प्रस्तुतकर्ता के नोट्स में ले लिया जाता है।',
    rangeLabel: 'बदलने वाले पृष्ठ',
    rangeHint: 'सभी पृष्ठों के लिए खाली छोड़ें, या जैसे “1-3, 5” लिखें।',
    qualiteLabel: 'स्पष्टता',
    qualiteHint: 'बड़ी स्क्रीन पर दिखाने के लिए ऊँची; फ़ाइल ज़्यादा भारी होती है।',
    qualiteOptions: [
      { value: 'standard', label: 'सामान्य' },
      { value: 'haute', label: 'उच्च' },
    ],
    notesLabel: 'पृष्ठों का टेक्स्ट नोट्स में',
    notesHint: 'हर पृष्ठ का टेक्स्ट उसकी स्लाइड के प्रस्तुतकर्ता नोट्स में कॉपी किया जाता है।',
    convertButton: (n) => `${n} स्लाइड बनाएँ`,
    busy: (fait, total) => `स्लाइड ${fait} / ${total}…`,
    bilan: (n) => `${n} स्लाइड, PDF के पृष्ठों के आकार में।`,
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है। पहले इसे “PDF अनलॉक करें” टूल से अनलॉक करें।',
    errorNoPage: 'इस चयन से कोई पृष्ठ मेल नहीं खाता।',
    errorGeneric: 'इस PDF को बदला नहीं जा सका। जाँच लें कि वह सामान्य रूप से खुलती है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد تحويله إلى PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    honnete:
      'تصبح كل صفحة شريحة مطابقة للأصل، على هيئة صورة: لا يمكن تعديل النص داخل الشريحة، لكنه يُنقل إلى ملاحظات المقدِّم.',
    rangeLabel: 'الصفحات المراد تحويلها',
    rangeHint: 'اتركه فارغًا لكل الصفحات، أو اكتب مثلًا «1-3, 5».',
    qualiteLabel: 'الوضوح',
    qualiteHint: 'عالٍ للعرض على شاشة كبيرة؛ ويكون الملف أثقل.',
    qualiteOptions: [
      { value: 'standard', label: 'قياسي' },
      { value: 'haute', label: 'عالٍ' },
    ],
    notesLabel: 'نص الصفحات في الملاحظات',
    notesHint: 'يُنسخ نص كل صفحة إلى ملاحظات المقدِّم في شريحتها.',
    convertButton: (n) => `إنشاء ${formaAr(n, 'شريحة واحدة', 'شريحتين', 'شرائح', 'شريحة')}`,
    busy: (fait, total) => `الشريحة ${fait} من ${total}…`,
    bilan: (n) => `${formaAr(n, 'شريحة واحدة', 'شريحتان', 'شرائح', 'شريحة')}، بمقاس صفحات ملف PDF.`,
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور. أزل الحماية أولًا بأداة «إزالة كلمة مرور PDF».',
    errorNoPage: 'لا توجد صفحة تطابق هذا التحديد.',
    errorGeneric: 'تعذّر تحويل ملف PDF هذا. تأكد من أنه يُفتح بشكل طبيعي.',
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการแปลงเป็น PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} หน้า`,
    honnete:
      'แต่ละหน้ากลายเป็นสไลด์ที่เหมือนต้นฉบับในรูปแบบภาพ ข้อความในสไลด์แก้ไขไม่ได้ แต่ข้อความจะถูกนำไปไว้ในบันทึกย่อของผู้นำเสนอ',
    rangeLabel: 'หน้าที่ต้องการแปลง',
    rangeHint: 'เว้นว่างไว้สำหรับทุกหน้า หรือระบุเช่น “1-3, 5”',
    qualiteLabel: 'ความคมชัด',
    qualiteHint: 'ระดับสูงเหมาะกับการฉายบนจอใหญ่ ไฟล์จะมีขนาดใหญ่ขึ้น',
    qualiteOptions: [
      { value: 'standard', label: 'มาตรฐาน' },
      { value: 'haute', label: 'สูง' },
    ],
    notesLabel: 'ข้อความของหน้าในบันทึกย่อ',
    notesHint: 'ข้อความของแต่ละหน้าถูกคัดลอกไปไว้ในบันทึกย่อของผู้นำเสนอในสไลด์ของหน้านั้น',
    convertButton: (n) => `สร้าง ${n} สไลด์`,
    busy: (fait, total) => `สไลด์ที่ ${fait} จาก ${total}…`,
    bilan: (n) => `${n} สไลด์ ตามขนาดหน้าของ PDF`,
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อนด้วยเครื่องมือ “ปลดล็อก PDF”',
    errorNoPage: 'ไม่มีหน้าใดตรงกับที่เลือก',
    errorGeneric: 'แปลง PDF นี้ไม่ได้ โปรดตรวจสอบว่าเปิดได้ตามปกติ',
  },
  ja: {
    dropLabel: 'PowerPointに変換するPDFをここにドロップ',
    fileInfo: (taille, pages) => `${taille} — ${pages}ページ`,
    honnete:
      '各ページは、元と同じ見た目のスライド（画像）になります。スライド上のテキストは編集できませんが、発表者ノートにコピーされます。',
    rangeLabel: '変換するページ',
    rangeHint: 'すべてのページなら空欄のままにするか、たとえば「1-3, 5」のように指定してください。',
    qualiteLabel: '鮮明さ',
    qualiteHint: '大きな画面に投影するなら「高」。ファイルは重くなります。',
    qualiteOptions: [
      { value: 'standard', label: '標準' },
      { value: 'haute', label: '高' },
    ],
    notesLabel: 'ページのテキストをノートに入れる',
    notesHint: '各ページのテキストが、そのスライドの発表者ノートにコピーされます。',
    convertButton: (n) => `${n}枚のスライドを作成`,
    busy: (fait, total) => `${total}枚中${fait}枚目のスライド…`,
    bilan: (n) => `${n}枚のスライド（PDFのページと同じ形式）。`,
    errorEncrypted: 'このPDFはパスワードで保護されています。先に「PDFのロックを解除」ツールで解除してください。',
    errorNoPage: 'この指定に該当するページはありません。',
    errorGeneric: 'このPDFを変換できませんでした。通常どおり開けるかどうかご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть PDF, який хочете конвертувати в PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')}`,
    honnete:
      'Кожна сторінка стає слайдом, ідентичним оригіналу, як зображення: текст на слайді не редагується, але копіюється в нотатки доповідача.',
    rangeLabel: 'Сторінки для конвертації',
    rangeHint: 'Залиште порожнім для всіх сторінок або вкажіть, наприклад, «1-3, 5».',
    qualiteLabel: 'Чіткість',
    qualiteHint: 'Висока для показу на великому екрані; файл стає важчим.',
    qualiteOptions: [
      { value: 'standard', label: 'Стандартна' },
      { value: 'haute', label: 'Висока' },
    ],
    notesLabel: 'Текст сторінок у нотатках',
    notesHint: 'Текст кожної сторінки копіюється в нотатки доповідача Вашого слайда.',
    convertButton: (n) => `Створити ${n} ${formaUk(n, 'слайд', 'слайди', 'слайдів')}`,
    busy: (fait, total) => `Слайд ${fait} із ${total}…`,
    bilan: (n) => `${n} ${formaUk(n, 'слайд', 'слайди', 'слайдів')} у форматі сторінок PDF.`,
    errorEncrypted: 'Цей PDF захищено паролем. Спершу зніміть захист інструментом «Зняти пароль із PDF».',
    errorNoPage: 'Жодна сторінка не відповідає цьому вибору.',
    errorGeneric: 'Не вдалося конвертувати цей PDF. Перевірте, чи він нормально відкривається.',
  },
  ko: {
    dropLabel: 'PowerPoint로 변환할 PDF를 놓으세요',
    fileInfo: (taille, pages) => `${taille} — ${pages}페이지`,
    honnete:
      '각 페이지가 원본과 똑같은 이미지 슬라이드가 됩니다. 슬라이드 위의 텍스트는 편집할 수 없지만, 발표자 노트에 복사되어 들어갑니다.',
    rangeLabel: '변환할 페이지',
    rangeHint: '모든 페이지는 비워 두거나, 예를 들어 「1-3, 5」처럼 입력하세요.',
    qualiteLabel: '선명도',
    qualiteHint: '대형 화면에 투사하려면 높음을 선택하세요. 파일이 커집니다.',
    qualiteOptions: [
      { value: 'standard', label: '표준' },
      { value: 'haute', label: '높음' },
    ],
    notesLabel: '페이지 텍스트를 노트에 넣기',
    notesHint: '각 페이지의 텍스트가 해당 슬라이드의 발표자 노트에 복사됩니다.',
    convertButton: (n) => `슬라이드 ${n}개 만들기`,
    busy: (fait, total) => `슬라이드 ${total}개 중 ${fait}번째…`,
    bilan: (n) => `슬라이드 ${n}개, PDF 페이지와 같은 크기입니다.`,
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있습니다. 먼저 「PDF 잠금 해제」 도구로 잠금을 해제해 주세요.',
    errorNoPage: '이 선택에 해당하는 페이지가 없습니다.',
    errorGeneric: '이 PDF를 변환할 수 없습니다. 정상적으로 열리는지 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите PDF для преобразования в PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')}`,
    honnete:
      'Каждая страница становится слайдом, идентичным оригиналу, в виде изображения: текст на слайде нельзя изменить, но он переносится в заметки докладчика.',
    rangeLabel: 'Страницы для преобразования',
    rangeHint: 'Оставьте пустым для всех страниц или укажите, например, «1-3, 5».',
    qualiteLabel: 'Чёткость',
    qualiteHint: 'Высокая — для показа на большом экране; файл получается тяжелее.',
    qualiteOptions: [
      { value: 'standard', label: 'Стандартная' },
      { value: 'haute', label: 'Высокая' },
    ],
    notesLabel: 'Текст страниц в заметках',
    notesHint: 'Текст каждой страницы копируется в заметки докладчика к её слайду.',
    convertButton: (n) => `Создать ${n} ${formaRu(n, 'слайд', 'слайда', 'слайдов')}`,
    busy: (fait, total) => `Слайд ${fait} из ${total}…`,
    bilan: (n) => `${n} ${formaRu(n, 'слайд', 'слайда', 'слайдов')} в формате страниц PDF.`,
    errorEncrypted: 'Этот PDF защищён паролем. Сначала снимите защиту инструментом «Снять пароль с PDF».',
    errorNoPage: 'Ни одна страница не соответствует этому выбору.',
    errorGeneric: 'Не удалось преобразовать этот PDF. Убедитесь, что он нормально открывается.',
  },
  zh: {
    dropLabel: '请放入要转换为 PowerPoint 的 PDF',
    fileInfo: (taille, pages) => `${taille}——${pages} 页`,
    honnete:
      '每一页都会变成一张与原件相同的幻灯片，以图片形式呈现：幻灯片中的文字不能编辑，但文字会保留在演讲者备注中。',
    rangeLabel: '要转换的页面',
    rangeHint: '留空表示所有页面，或填写例如“1-3, 5”。',
    qualiteLabel: '清晰度',
    qualiteHint: '“高”适合在大屏幕上放映；文件会更大。',
    qualiteOptions: [
      { value: 'standard', label: '标准' },
      { value: 'haute', label: '高' },
    ],
    notesLabel: '把页面文字放入备注',
    notesHint: '每一页的文字会复制到对应幻灯片的演讲者备注中。',
    convertButton: (n) => `创建 ${n} 张幻灯片`,
    busy: (fait, total) => `第 ${fait} 张幻灯片，共 ${total} 张…`,
    bilan: (n) => `${n} 张幻灯片，尺寸与 PDF 的页面一致。`,
    errorEncrypted: '此 PDF 受密码保护。请先用“解除 PDF 密码”工具将其解除。',
    errorNoPage: '没有任何页面符合此选择。',
    errorGeneric: '无法转换此 PDF。请确认它能正常打开。',
  },
  pl: {
    dropLabel: 'Upuść plik PDF, który chcesz przekonwertować na PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'}`,
    honnete:
      'Każda strona staje się slajdem identycznym z oryginałem, jako obraz: tekst nie jest edytowalny na slajdzie, ale zostaje skopiowany do notatek prelegenta.',
    rangeLabel: 'Strony do przekonwertowania',
    rangeHint: 'Zostaw puste dla wszystkich stron albo podaj na przykład „1-3, 5”.',
    qualiteLabel: 'Ostrość',
    qualiteHint: 'Wysoka do wyświetlania na dużym ekranie; plik będzie cięższy.',
    qualiteOptions: [
      { value: 'standard', label: 'Standardowa' },
      { value: 'haute', label: 'Wysoka' },
    ],
    notesLabel: 'Tekst stron w notatkach',
    notesHint: 'Tekst każdej strony jest kopiowany do notatek prelegenta danego slajdu.',
    convertButton: (n) => `Utwórz ${n} ${n === 1 ? 'slajd' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'slajdy' : 'slajdów'}`,
    busy: (fait, total) => `Slajd ${fait} z ${total}…`,
    bilan: (n) => `${n} ${n === 1 ? 'slajd' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'slajdy' : 'slajdów'}, w formacie stron pliku PDF.`,
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem. Najpierw odblokuj go narzędziem „Odblokuj plik PDF”.',
    errorNoPage: 'Żadna strona nie pasuje do tego wyboru.',
    errorGeneric: 'Nie udało się przekonwertować tego pliku PDF. Sprawdź, czy otwiera się normalnie.',
  },
  tr: {
    dropLabel: 'PowerPoint’e dönüştürmek istediğiniz PDF’i bırakın',
    fileInfo: (taille, pages) => `${taille} — ${pages} sayfa`,
    honnete:
      'Her sayfa, orijinaliyle aynı bir slayda, görüntü olarak dönüşür: metin slaytta düzenlenebilir değildir, ancak sunucu notlarına kopyalanır.',
    rangeLabel: 'Dönüştürülecek sayfalar',
    rangeHint: 'Tüm sayfalar için boş bırakın, ya da örneğin «1-3, 5» belirtin.',
    qualiteLabel: 'Netlik',
    qualiteHint: 'Büyük ekrana yansıtmak için yüksek; dosya daha ağır olur.',
    qualiteOptions: [
      { value: 'standard', label: 'Standart' },
      { value: 'haute', label: 'Yüksek' },
    ],
    notesLabel: 'Sayfa metni sunucu notlarında',
    notesHint: 'Her sayfanın metni, slaytınızın sunucu notlarına kopyalanır.',
    convertButton: (n) => `${n} slayt oluştur`,
    busy: (fait, total) => `${total} slayttan ${fait}.`,
    bilan: (n) => `${n} slayt, PDF sayfalarının biçiminde.`,
    errorEncrypted: 'Bu PDF parola ile korunuyor. Önce «PDF kilidini aç» aracıyla kilidini açın.',
    errorNoPage: 'Bu seçime uyan sayfa yok.',
    errorGeneric: 'Bu PDF dönüştürülemedi. Normal şekilde açıldığından emin olun.',
  },
  id: {
    dropLabel: 'Letakkan PDF yang ingin dikonversi menjadi PowerPoint',
    fileInfo: (taille, pages) => `${taille} — ${pages} halaman`,
    honnete:
      'Setiap halaman menjadi satu slide yang identik dengan aslinya, sebagai gambar: teks tidak dapat diedit pada slide, tetapi disalin ke catatan presenter.',
    rangeLabel: 'Halaman yang dikonversi',
    rangeHint: 'Biarkan kosong untuk semua halaman, atau tentukan misalnya «1-3, 5».',
    qualiteLabel: 'Ketajaman',
    qualiteHint: 'Tinggi untuk diproyeksikan pada layar besar; berkas menjadi lebih berat.',
    qualiteOptions: [
      { value: 'standard', label: 'Standar' },
      { value: 'haute', label: 'Tinggi' },
    ],
    notesLabel: 'Teks halaman pada catatan',
    notesHint: 'Teks setiap halaman disalin ke catatan presenter pada slide Anda.',
    convertButton: (n) => `Buat ${n} slide`,
    busy: (fait, total) => `Slide ${fait} dari ${total}…`,
    bilan: (n) => `${n} slide, dengan format sesuai halaman PDF.`,
    errorEncrypted: 'PDF ini dilindungi kata sandi. Buka kuncinya terlebih dahulu dengan alat «Buka Kunci PDF».',
    errorNoPage: 'Tidak ada halaman yang sesuai dengan pilihan ini.',
    errorGeneric: 'PDF ini tidak dapat dikonversi. Periksa apakah berkas ini terbuka secara normal.',
  },
  nl: {
    dropLabel: 'Sleep hier de PDF die u naar PowerPoint wilt omzetten',
    fileInfo: (taille, pages) => `${taille} — ${pages} pagina${pages !== 1 ? '’s' : ''}`,
    honnete:
      'Elke pagina wordt een dia die identiek is aan het origineel, als afbeelding: de tekst is niet bewerkbaar op de dia, maar wordt wel gekopieerd naar de presentatorsnotities.',
    rangeLabel: 'Te converteren pagina’s',
    rangeHint: 'Laat leeg voor alle pagina’s, of geef bijvoorbeeld “1-3, 5” op.',
    qualiteLabel: 'Scherpte',
    qualiteHint: 'Hoog voor projectie op een groot scherm; het bestand wordt zwaarder.',
    qualiteOptions: [
      { value: 'standard', label: 'Standaard' },
      { value: 'haute', label: 'Hoog' },
    ],
    notesLabel: 'Paginatekst in de notities',
    notesHint: 'De tekst van elke pagina wordt gekopieerd naar de presentatorsnotities van uw dia.',
    convertButton: (n) => `${n} dia${n !== 1 ? '’s' : ''} maken`,
    busy: (fait, total) => `Dia ${fait} van ${total}…`,
    bilan: (n) => `${n} dia${n !== 1 ? '’s' : ''}, in het formaat van de PDF-pagina’s.`,
    errorEncrypted: 'Deze PDF is met een wachtwoord beveiligd. Ontgrendel hem eerst met de tool “PDF ontgrendelen”.',
    errorNoPage: 'Geen enkele pagina komt overeen met deze selectie.',
    errorGeneric: 'Deze PDF kan niet worden geconverteerd. Controleer of hij normaal opent.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần chuyển đổi sang PowerPoint vào đây',
    fileInfo: (taille, pages) => `${taille} — ${pages} trang`,
    honnete:
      'Mỗi trang trở thành một slide giống hệt bản gốc, dưới dạng hình ảnh: văn bản không thể chỉnh sửa trong slide, nhưng được đưa vào phần ghi chú của người thuyết trình.',
    rangeLabel: 'Trang cần chuyển đổi',
    rangeHint: 'Để trống nếu muốn tất cả các trang, hoặc ghi ví dụ «1-3, 5».',
    qualiteLabel: 'Độ sắc nét',
    qualiteHint: 'Cao dành cho trình chiếu trên màn hình lớn; tệp sẽ nặng hơn.',
    qualiteOptions: [
      { value: 'standard', label: 'Tiêu chuẩn' },
      { value: 'haute', label: 'Cao' },
    ],
    notesLabel: 'Văn bản của trang trong phần ghi chú',
    notesHint: 'Văn bản của mỗi trang được sao vào phần ghi chú của người thuyết trình cho slide tương ứng.',
    convertButton: (n) => `Tạo ${n} slide`,
    busy: (fait, total) => `Slide ${fait} trên ${total}…`,
    bilan: (n) => `${n} slide, theo khổ trang của tệp PDF.`,
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu. Hãy mở khóa trước bằng công cụ «Mở khóa PDF».',
    errorNoPage: 'Không có trang nào khớp với lựa chọn này.',
    errorGeneric: 'Không thể chuyển đổi tệp PDF này. Hãy kiểm tra xem tệp có mở bình thường không.',
  },
}

export default function PdfToPowerPoint() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [loaded, setLoaded] = useState<{ file: File; bytes: Uint8Array; pages: number } | null>(null)
  const [plages, setPlages] = useState('')
  const [qualite, setQualite] = useState<QualitePptx>('standard')
  const [notes, setNotes] = useState(true)
  const [state, setState] = useState<JobState>('idle')
  const [progres, setProgres] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ blob: Blob; diapos: number } | null>(null)

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    try {
      const bytes = await readFileBytes(file)
      const doc = await loadPdf(bytes)
      setLoaded({ file, bytes, pages: doc.getPageCount() })
      setPlages('')
      setState('ready')
    } catch (e) {
      setError(e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorGeneric)
    }
  }

  const reset = () => {
    setLoaded(null)
    setResult(null)
    setError('')
    setState('idle')
  }

  const choisies = loaded
    ? plages.trim()
      ? parsePageRanges(plages, loaded.pages)
      : Array.from({ length: loaded.pages }, (_, i) => i)
    : []

  const convertir = async () => {
    if (!loaded) return
    if (choisies.length === 0) {
      setError(t.errorNoPage)
      return
    }
    setState('working')
    setError('')
    try {
      const blob = await pdfVersPptx(loaded.bytes.slice(), {
        pages: choisies,
        qualite,
        notes,
        onPage: (fait, total) => setProgres(t.busy(fait, total)),
      })
      setResult({ blob, diapos: choisies.length })
      setState('done')
    } catch {
      setError(t.errorGeneric)
      setState('ready')
    } finally {
      setProgres('')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progres || t.busy(1, choisies.length)} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && loaded) {
    const filename = `${baseName(loaded.file.name)}.pptx`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.blob.size}
          onDownload={() => downloadBlob(result.blob, filename)}
          onReset={reset}
          extra={<p className="text-sm text-vellum-300">{t.bilan(result.diapos)}</p>}
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {!loaded && <FileDropzone accept="application/pdf" onFiles={addFile} label={t.dropLabel} />}

        {error && <ErrorNote message={error} />}

        {loaded && (
          <>
            <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <Presentation className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
                <p className="text-xs text-ink-500">{t.fileInfo(formatBytes(loaded.bytes.byteLength), loaded.pages)}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-ink-700">{t.honnete}</p>

            <OptionRow label={t.rangeLabel} hint={t.rangeHint}>
              <TextField
                value={plages}
                onChange={(e) => setPlages(e.target.value)}
                placeholder="1-3, 5"
                className="w-56"
              />
            </OptionRow>

            {/* Champ vide = toutes les pages ; « Aucune » y écrit « - », qui ne
                désigne aucune page, pour que la grille reste vide. */}
            <SelecteurPages
              file={loaded.file}
              pageCount={loaded.pages}
              selection={choisies}
              onSelection={(ix) =>
                setPlages(ix.length === 0 ? '-' : ix.length === loaded.pages ? '' : formaterPlages(ix))
              }
            />

            <OptionRow label={t.qualiteLabel} hint={t.qualiteHint}>
              <SegmentedControl value={qualite} onChange={setQualite} options={t.qualiteOptions} />
            </OptionRow>

            <OptionRow label={t.notesLabel} hint={t.notesHint}>
              <input
                type="checkbox"
                checked={notes}
                onChange={(e) => setNotes(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>

            <Button onClick={convertir} disabled={choisies.length === 0} className="bouton-final self-center">
              {t.convertButton(choisies.length)}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
