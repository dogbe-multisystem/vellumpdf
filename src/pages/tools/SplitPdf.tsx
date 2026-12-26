import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  downloadBlob,
  formatBytes,
  loadPdf,
  parsePageRanges,
  readFileBytes,
  savePdf,
} from '../../lib/pdf'
import { chargerPdfLib, chargerJszip } from '../../lib/bibliotheques'
import { ToolShell } from '../../components/ToolShell'
import { SelecteurPages } from '../../components/SelecteurPages'
import { coupesDepuisGroupes, plagesDepuisCoupes } from '../../lib/plages'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  NumberField,
  OptionRow,
  ResultPanel,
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

const tool = getTool('diviser')!

type Mode = 'ranges' | 'single' | 'everyN' | 'oddEven'

interface Loaded {
  file: File
  pageCount: number
}

/** Découpe la chaîne « 1-3, 4-6, 7 » en groupes d'indices 0-based, un groupe par segment. */
function groupsFromRanges(input: string, pageCount: number): number[][] {
  return input
    .split(',')
    .map((seg) => seg.trim())
    .filter(Boolean)
    .map((seg) => parsePageRanges(seg, pageCount))
    .filter((g) => g.length > 0)
}

/** Groupes de N pages consécutives ; le dernier peut être plus court. */
function groupsEveryN(n: number, pageCount: number): number[][] {
  if (!Number.isFinite(n) || n < 1) return []
  const groups: number[][] = []
  for (let debut = 0; debut < pageCount; debut += n) {
    groups.push(Array.from({ length: Math.min(n, pageCount - debut) }, (_, i) => debut + i))
  }
  return groups
}

/** Deux groupes : pages impaires (1, 3, 5…) puis pages paires (2, 4, 6…), en numérotation 1-based. */
function groupsOddEven(pageCount: number): number[][] {
  const toutes = Array.from({ length: pageCount }, (_, i) => i)
  return [toutes.filter((i) => i % 2 === 0), toutes.filter((i) => i % 2 === 1)].filter(
    (g) => g.length > 0,
  )
}

interface Copy {
  dropLabel: string
  fileMeta: (size: string, pageCount: number) => string
  modeField: string
  modeRanges: string
  modeSingle: string
  modeEveryN: string
  modeOddEven: string
  everyNField: string
  everyNHint: string
  rangesField: string
  rangesHint: string
  rangesPlaceholder: string
  groupsHintEmpty: string
  groupsHintCount: (n: number) => string
  splitButton: string
  busyMessage: string
  errorEncrypted: string
  errorReadFailed: string
  errorSplitFailed: string
  documentsCreated: (n: number) => string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    modeField: 'Mode de division',
    modeRanges: 'Par plages',
    modeSingle: 'Une page par PDF',
    modeEveryN: 'Toutes les N pages',
    modeOddEven: 'Pages impaires / paires',
    everyNField: 'Nombre de pages par document',
    everyNHint: 'Le dernier document peut compter moins de pages.',
    rangesField: 'Plages de pages',
    rangesHint: 'Séparez chaque document par une virgule, ex. « 1-3, 4-6, 7 ».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Saisissez au moins une plage valide pour lancer la division.',
    groupsHintCount: (n) => `${n} document${n > 1 ? 's' : ''} seront créés.`,
    splitButton: 'Diviser le PDF',
    busyMessage: 'Division de votre document…',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être divisé.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier PDF valide.',
    errorSplitFailed: 'Impossible de diviser ce PDF. Vérifiez les plages saisies.',
    documentsCreated: (n) => `${n} document${n > 1 ? 's' : ''} créé${n > 1 ? 's' : ''}`,
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} Seite${pageCount > 1 ? 'n' : ''}`,
    modeField: 'Modus der Teilung',
    modeRanges: 'Nach Seitenbereichen',
    modeSingle: 'Eine Seite pro PDF',
    modeEveryN: 'Alle N Seiten',
    modeOddEven: 'Ungerade / gerade Seiten',
    everyNField: 'Anzahl Seiten pro Dokument',
    everyNHint: 'Das letzte Dokument kann weniger Seiten enthalten.',
    rangesField: 'Seitenbereiche',
    rangesHint: 'Trennen Sie jedes Dokument mit einem Komma, z. B. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Geben Sie mindestens einen gültigen Bereich ein, um die Teilung zu starten.',
    groupsHintCount: (n) => `${n} Dokument${n > 1 ? 'e' : ''} werden erstellt.`,
    splitButton: 'PDF teilen',
    busyMessage: 'Ihr Dokument wird geteilt…',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht geteilt werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich tatsächlich um ein gültiges PDF handelt.',
    errorSplitFailed: 'Dieses PDF kann nicht geteilt werden. Prüfen Sie die eingegebenen Bereiche.',
    documentsCreated: (n) => `${n} Dokument${n > 1 ? 'e' : ''} erstellt`,
  },
  it: {
    dropLabel: 'Trascini qui il PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagin${pageCount > 1 ? 'e' : 'a'}`,
    modeField: 'Modalità di divisione',
    modeRanges: 'Per intervalli',
    modeSingle: 'Una pagina per PDF',
    modeEveryN: 'Ogni N pagine',
    modeOddEven: 'Pagine dispari / pari',
    everyNField: 'Numero di pagine per documento',
    everyNHint: 'L’ultimo documento può contenere meno pagine.',
    rangesField: 'Intervalli di pagine',
    rangesHint: 'Separi ogni documento con una virgola, es. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Inserisca almeno un intervallo valido per avviare la divisione.',
    groupsHintCount: (n) => `Saranno creati ${n} document${n > 1 ? 'i' : 'o'}.`,
    splitButton: 'Dividi il PDF',
    busyMessage: 'Divisione del Suo documento in corso…',
    errorEncrypted: 'Questo file è protetto da password e non può essere diviso.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file PDF valido.',
    errorSplitFailed: 'Impossibile dividere questo PDF. Verifichi gli intervalli inseriti.',
    documentsCreated: (n) => `${n} document${n > 1 ? 'i' : 'o'} creat${n > 1 ? 'i' : 'o'}`,
  },
  en: {
    dropLabel: 'Drop your PDF here',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    modeField: 'Split mode',
    modeRanges: 'By page ranges',
    modeSingle: 'One page per PDF',
    modeEveryN: 'Every N pages',
    modeOddEven: 'Odd / even pages',
    everyNField: 'Number of pages per document',
    everyNHint: 'The last document may have fewer pages.',
    rangesField: 'Page ranges',
    rangesHint: 'Separate each document with a comma, e.g. “1-3, 4-6, 7”.',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Enter at least one valid range to start the split.',
    groupsHintCount: (n) => `${n} document${n > 1 ? 's' : ''} will be created.`,
    splitButton: 'Split PDF',
    busyMessage: 'Splitting your document…',
    errorEncrypted: 'This file is password-protected and cannot be split.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid PDF file.',
    errorSplitFailed: 'This PDF cannot be split. Check the ranges you entered.',
    documentsCreated: (n) => `${n} document${n > 1 ? 's' : ''} created`,
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    modeField: 'Modo de división',
    modeRanges: 'Por intervalos',
    modeSingle: 'Una página por PDF',
    modeEveryN: 'Cada N páginas',
    modeOddEven: 'Páginas impares / pares',
    everyNField: 'Número de páginas por documento',
    everyNHint: 'El último documento puede tener menos páginas.',
    rangesField: 'Intervalos de páginas',
    rangesHint: 'Separe cada documento con una coma, p. ej. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Introduzca al menos un intervalo válido para iniciar la división.',
    groupsHintCount: (n) => `Se crearán ${n} documento${n !== 1 ? 's' : ''}.`,
    splitButton: 'Dividir el PDF',
    busyMessage: 'Dividiendo su documento…',
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede dividirse.',
    errorReadFailed: 'No fue posible leer este PDF. Verifique que se trate de un archivo PDF válido.',
    errorSplitFailed: 'No fue posible dividir este PDF. Verifique los intervalos introducidos.',
    documentsCreated: (n) => `${n} documento${n !== 1 ? 's' : ''} creado${n !== 1 ? 's' : ''}`,
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    modeField: 'Modo de divisão',
    modeRanges: 'Por intervalos',
    modeSingle: 'Uma página por PDF',
    modeEveryN: 'A cada N páginas',
    modeOddEven: 'Páginas ímpares / pares',
    everyNField: 'Número de páginas por documento',
    everyNHint: 'O último documento pode ter menos páginas.',
    rangesField: 'Intervalos de páginas',
    rangesHint: 'Separe cada documento com uma vírgula, por ex. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Digite pelo menos um intervalo válido para iniciar a divisão.',
    groupsHintCount: (n) => `${n} documento${n !== 1 ? 's serão criados' : ' será criado'}.`,
    splitButton: 'Dividir o PDF',
    busyMessage: 'Dividindo o seu documento…',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser dividido.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo PDF válido.',
    errorSplitFailed: 'Não foi possível dividir este PDF. Verifique os intervalos digitados.',
    documentsCreated: (n) => `${n} documento${n !== 1 ? 's criados' : ' criado'}`,
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} पृष्ठ`,
    modeField: 'विभाजन का तरीका',
    modeRanges: 'पृष्ठ-सीमाओं से',
    modeSingle: 'हर पृष्ठ की एक PDF',
    modeEveryN: 'हर N पृष्ठ पर',
    modeOddEven: 'विषम / सम पृष्ठ',
    everyNField: 'प्रति दस्तावेज़ पृष्ठों की संख्या',
    everyNHint: 'आख़िरी दस्तावेज़ में कम पृष्ठ हो सकते हैं।',
    rangesField: 'पृष्ठ-सीमाएँ',
    rangesHint: 'हर दस्तावेज़ को अल्पविराम से अलग करें, जैसे “1-3, 4-6, 7”।',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'विभाजन शुरू करने के लिए कम से कम एक सही सीमा लिखें।',
    groupsHintCount: (n) => `${n} दस्तावेज़ बनाए जाएँगे।`,
    splitButton: 'PDF विभाजित करें',
    busyMessage: 'आपका दस्तावेज़ विभाजित हो रहा है…',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और विभाजित नहीं की जा सकती।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF फ़ाइल है।',
    errorSplitFailed: 'यह PDF विभाजित नहीं की जा सकी। लिखी गई सीमाएँ जाँचें।',
    documentsCreated: (n) => `${n} दस्तावेज़ बने`,
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    fileMeta: (size, pageCount) => `${size} — ${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    modeField: 'وضع التقسيم',
    modeRanges: 'حسب النطاقات',
    modeSingle: 'ملف PDF لكل صفحة',
    modeEveryN: 'كل N صفحة',
    modeOddEven: 'الصفحات الفردية / الزوجية',
    everyNField: 'عدد الصفحات في كل مستند',
    everyNHint: 'قد يحتوي المستند الأخير على صفحات أقل.',
    rangesField: 'نطاقات الصفحات',
    rangesHint: 'افصل بين المستندات بفاصلة، مثال: «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'أدخل نطاقًا صالحًا واحدًا على الأقل لبدء التقسيم.',
    groupsHintCount: (n) => `عدد المستندات التي ستُنشأ: ${n}.`,
    splitButton: 'تقسيم ملف PDF',
    busyMessage: 'جارٍ تقسيم مستندك…',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن تقسيمه.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف PDF صالح.',
    errorSplitFailed: 'تعذّر تقسيم ملف PDF هذا. تحقق من النطاقات المُدخَلة.',
    documentsCreated: (n) => `تم إنشاء ${formaAr(n, 'مستند واحد', 'مستندين', 'مستندات', 'مستندًا')}`,
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} หน้า`,
    modeField: 'โหมดการแยก',
    modeRanges: 'ตามช่วงหน้า',
    modeSingle: 'หนึ่งหน้าต่อหนึ่ง PDF',
    modeEveryN: 'ทุก N หน้า',
    modeOddEven: 'หน้าคี่ / หน้าคู่',
    everyNField: 'จำนวนหน้าต่อเอกสาร',
    everyNHint: 'เอกสารสุดท้ายอาจมีหน้าน้อยกว่า',
    rangesField: 'ช่วงหน้า',
    rangesHint: 'คั่นแต่ละเอกสารด้วยเครื่องหมายจุลภาค เช่น “1-3, 4-6, 7”',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'ป้อนช่วงหน้าที่ถูกต้องอย่างน้อยหนึ่งช่วงเพื่อเริ่มแยก',
    groupsHintCount: (n) => `จะสร้าง ${n} เอกสาร`,
    splitButton: 'แยก PDF',
    busyMessage: 'กำลังแยกเอกสารของคุณ…',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและแยกไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ PDF ที่ถูกต้อง',
    errorSplitFailed: 'แยก PDF นี้ไม่ได้ โปรดตรวจสอบช่วงหน้าที่ป้อน',
    documentsCreated: (n) => `สร้าง ${n} เอกสารแล้ว`,
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}ページ`,
    modeField: '分割モード',
    modeRanges: '範囲を指定',
    modeSingle: '1ページにつき1つのPDF',
    modeEveryN: 'Nページごと',
    modeOddEven: '奇数 / 偶数ページ',
    everyNField: '1つのドキュメントあたりのページ数',
    everyNHint: '最後のドキュメントは、ページ数が少なくなることがあります。',
    rangesField: 'ページ範囲',
    rangesHint: 'ドキュメントごとにカンマで区切ってください。例：「1-3, 4-6, 7」。',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: '分割を始めるには、有効な範囲を少なくとも1つ入力してください。',
    groupsHintCount: (n) => `${n}件のドキュメントが作成されます。`,
    splitButton: 'PDFを分割',
    busyMessage: 'ドキュメントを分割しています…',
    errorEncrypted: 'このファイルはパスワードで保護されているため、分割できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なPDFファイルかどうかご確認ください。',
    errorSplitFailed: 'このPDFを分割できませんでした。入力した範囲をご確認ください。',
    documentsCreated: (n) => `作成されたドキュメント：${n}件`,
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')}`,
    modeField: 'Режим розділення',
    modeRanges: 'За діапазонами',
    modeSingle: 'Одна сторінка на PDF',
    modeEveryN: 'Кожні N сторінок',
    modeOddEven: 'Непарні / парні сторінки',
    everyNField: 'Кількість сторінок на документ',
    everyNHint: 'В останньому документі сторінок може бути менше.',
    rangesField: 'Діапазони сторінок',
    rangesHint: 'Відокремлюйте кожен документ комою, напр. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Введіть принаймні один дійсний діапазон, щоб почати розділення.',
    groupsHintCount: (n) => `Документів буде створено: ${n}.`,
    splitButton: 'Розділити PDF',
    busyMessage: 'Розділення документа…',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна розділити.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний PDF-файл.',
    errorSplitFailed: 'Не вдалося розділити цей PDF. Перевірте введені діапазони.',
    documentsCreated: (n) => `Створено документів: ${n}`,
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}페이지`,
    modeField: '분할 방식',
    modeRanges: '범위별',
    modeSingle: '페이지마다 PDF 하나',
    modeEveryN: 'N페이지마다',
    modeOddEven: '홀수 / 짝수 페이지',
    everyNField: '문서당 페이지 수',
    everyNHint: '마지막 문서는 페이지가 더 적을 수 있습니다.',
    rangesField: '페이지 범위',
    rangesHint: '문서마다 쉼표로 구분하세요. 예: 「1-3, 4-6, 7」.',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: '분할을 시작하려면 올바른 범위를 하나 이상 입력하세요.',
    groupsHintCount: (n) => `문서 ${n}개가 만들어집니다.`,
    splitButton: 'PDF 분할',
    busyMessage: '문서를 나누는 중…',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 나눌 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 PDF 파일인지 확인해 주세요.',
    errorSplitFailed: '이 PDF를 나눌 수 없습니다. 입력한 범위를 확인해 주세요.',
    documentsCreated: (n) => `만들어진 문서 ${n}개`,
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')}`,
    modeField: 'Режим разделения',
    modeRanges: 'По диапазонам',
    modeSingle: 'Одна страница — один PDF',
    modeEveryN: 'Каждые N страниц',
    modeOddEven: 'Нечётные / чётные страницы',
    everyNField: 'Число страниц в одном документе',
    everyNHint: 'В последнем документе может быть меньше страниц.',
    rangesField: 'Диапазоны страниц',
    rangesHint: 'Разделяйте документы запятой, например «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Введите хотя бы один допустимый диапазон, чтобы запустить разделение.',
    groupsHintCount: (n) => `Будет создано документов: ${n}.`,
    splitButton: 'Разделить PDF',
    busyMessage: 'Разделение вашего документа…',
    errorEncrypted: 'Этот файл защищён паролем и не может быть разделён.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл PDF.',
    errorSplitFailed: 'Не удалось разделить этот PDF. Проверьте введённые диапазоны.',
    documentsCreated: (n) => `Создано документов: ${n}`,
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    fileMeta: (size, pageCount) => `${size}——${pageCount} 页`,
    modeField: '拆分方式',
    modeRanges: '按页码范围',
    modeSingle: '每页一个 PDF',
    modeEveryN: '每 N 页一个',
    modeOddEven: '奇数页 / 偶数页',
    everyNField: '每个文档的页数',
    everyNHint: '最后一个文档的页数可能较少。',
    rangesField: '页码范围',
    rangesHint: '每个文档之间用逗号隔开，例如“1-3, 4-6, 7”。',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: '请至少输入一个有效的页码范围，以开始拆分。',
    groupsHintCount: (n) => `将创建 ${n} 个文档。`,
    splitButton: '拆分 PDF',
    busyMessage: '正在拆分您的文档…',
    errorEncrypted: '此文件受密码保护，无法拆分。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的 PDF 文件。',
    errorSplitFailed: '无法拆分此 PDF。请检查输入的页码范围。',
    documentsCreated: (n) => `已创建 ${n} 个文档`,
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'}`,
    modeField: 'Tryb podziału',
    modeRanges: 'Według zakresów',
    modeSingle: 'Jedna strona na plik PDF',
    modeEveryN: 'Co N stron',
    modeOddEven: 'Strony nieparzyste / parzyste',
    everyNField: 'Liczba stron na dokument',
    everyNHint: 'Ostatni dokument może mieć mniej stron.',
    rangesField: 'Zakresy stron',
    rangesHint: 'Oddziel poszczególne dokumenty przecinkiem, np. „1-3, 4-6, 7”.',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Wpisz przynajmniej jeden prawidłowy zakres, aby rozpocząć podział.',
    groupsHintCount: (n) => `Do utworzenia: ${n} ${n === 1 ? 'dokument' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dokumenty' : 'dokumentów'}.`,
    splitButton: 'Podziel plik PDF',
    busyMessage: 'Dzielenie dokumentu…',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go podzielić.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik PDF.',
    errorSplitFailed: 'Nie udało się podzielić tego pliku PDF. Sprawdź wpisane zakresy.',
    documentsCreated: (n) => `${n} ${n === 1 ? 'dokument utworzony' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dokumenty utworzone' : 'dokumentów utworzonych'}`,
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} sayfa`,
    modeField: 'Bölme modu',
    modeRanges: 'Aralıklara göre',
    modeSingle: 'PDF başına bir sayfa',
    modeEveryN: 'Her N sayfada bir',
    modeOddEven: 'Tek / çift sayfalar',
    everyNField: 'Belge başına sayfa sayısı',
    everyNHint: 'Son belge daha az sayfaya sahip olabilir.',
    rangesField: 'Sayfa aralıkları',
    rangesHint: 'Her belgeyi virgülle ayırın, örn. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Bölmeyi başlatmak için en az bir geçerli aralık girin.',
    groupsHintCount: (n) => `${n} belge oluşturulacak.`,
    splitButton: 'PDF’i böl',
    busyMessage: 'Belgeniz bölünüyor…',
    errorEncrypted: 'Bu dosya parola korumalı ve bölünemiyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir PDF dosyası olduğundan emin olun.',
    errorSplitFailed: 'Bu PDF bölünemedi. Girdiğiniz aralıkları kontrol edin.',
    documentsCreated: (n) => `${n} belge oluşturuldu`,
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} halaman`,
    modeField: 'Mode pembagian',
    modeRanges: 'Berdasarkan rentang',
    modeSingle: 'Satu halaman per PDF',
    modeEveryN: 'Setiap N halaman',
    modeOddEven: 'Halaman ganjil / genap',
    everyNField: 'Jumlah halaman per dokumen',
    everyNHint: 'Dokumen terakhir bisa memiliki lebih sedikit halaman.',
    rangesField: 'Rentang halaman',
    rangesHint: 'Pisahkan setiap dokumen dengan koma, mis. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Masukkan setidaknya satu rentang yang valid untuk memulai pembagian.',
    groupsHintCount: (n) => `${n} dokumen akan dibuat.`,
    splitButton: 'Bagi PDF',
    busyMessage: 'Membagi dokumen Anda…',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat dibagi.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini PDF yang valid.',
    errorSplitFailed: 'PDF ini tidak dapat dibagi. Periksa rentang yang dimasukkan.',
    documentsCreated: (n) => `${n} dokumen dibuat`,
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagina${pageCount !== 1 ? "'s" : ''}`,
    modeField: 'Splitsmodus',
    modeRanges: 'Op paginabereiken',
    modeSingle: 'Eén pagina per PDF',
    modeEveryN: 'Elke N pagina’s',
    modeOddEven: 'Oneven / even pagina’s',
    everyNField: 'Aantal pagina’s per document',
    everyNHint: 'Het laatste document kan minder pagina’s bevatten.',
    rangesField: 'Paginabereiken',
    rangesHint: 'Scheid elk document met een komma, bijv. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Voer minstens één geldig bereik in om het splitsen te starten.',
    groupsHintCount: (n) => `Er worden ${n} document${n !== 1 ? 'en' : ''} aangemaakt.`,
    splitButton: 'PDF splitsen',
    busyMessage: 'Uw document wordt gesplitst…',
    errorEncrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden gesplitst.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig PDF-bestand is.',
    errorSplitFailed: 'Deze PDF kan niet worden gesplitst. Controleer de opgegeven bereiken.',
    documentsCreated: (n) => `${n} document${n !== 1 ? 'en' : ''} aangemaakt`,
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} trang`,
    modeField: 'Chế độ chia',
    modeRanges: 'Theo phạm vi',
    modeSingle: 'Mỗi trang một PDF',
    modeEveryN: 'Cứ mỗi N trang',
    modeOddEven: 'Trang lẻ / trang chẵn',
    everyNField: 'Số trang mỗi tài liệu',
    everyNHint: 'Tài liệu cuối cùng có thể có ít trang hơn.',
    rangesField: 'Phạm vi trang',
    rangesHint: 'Ngăn cách mỗi tài liệu bằng dấu phẩy, vd. «1-3, 4-6, 7».',
    rangesPlaceholder: '1-3, 4-6, 7',
    groupsHintEmpty: 'Nhập ít nhất một phạm vi hợp lệ để bắt đầu chia.',
    groupsHintCount: (n) => `${n} tài liệu sẽ được tạo ra.`,
    splitButton: 'Chia PDF',
    busyMessage: 'Đang chia tài liệu của bạn…',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể chia.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorSplitFailed: 'Không thể chia tệp PDF này. Hãy kiểm tra các phạm vi đã nhập.',
    documentsCreated: (n) => `Đã tạo ${n} tài liệu`,
  },
}

export default function SplitPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [mode, setMode] = useState<Mode>('ranges')
  const [ranges, setRanges] = useState('')
  const [everyN, setEveryN] = useState(2)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ blob: Blob; filename: string; count: number } | null>(
    null,
  )

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    try {
      const doc = await loadPdf(await readFileBytes(file))
      setLoaded({ file, pageCount: doc.getPageCount() })
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
      )
    }
  }

  const reset = () => {
    setLoaded(null)
    setRanges('')
    setMode('ranges')
    setEveryN(2)
    setResult(null)
    setError('')
    setState('idle')
  }

  const groups: number[][] =
    loaded == null
      ? []
      : mode === 'single'
        ? Array.from({ length: loaded.pageCount }, (_, i) => [i])
        : mode === 'everyN'
          ? groupsEveryN(everyN, loaded.pageCount)
          : mode === 'oddEven'
            ? groupsOddEven(loaded.pageCount)
            : groupsFromRanges(ranges, loaded.pageCount)

  const split = async () => {
    if (!loaded || groups.length === 0) return
    setState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const bytes = await readFileBytes(loaded.file)
      const src = await loadPdf(bytes)
      const base = loaded.file.name.replace(/\.[^.]+$/, '')

      const outputs: Uint8Array[] = []
      for (const indices of groups) {
        const out = await PDFDocument.create()
        const pages = await out.copyPages(src, indices)
        pages.forEach((p) => out.addPage(p))
        outputs.push(await savePdf(out))
      }

      if (outputs.length === 1) {
        const blob = new Blob([outputs[0].slice()], { type: 'application/pdf' })
        setResult({ blob, filename: `${base}.pdf`, count: 1 })
      } else {
        const JSZip = await chargerJszip()
        const zip = new JSZip()
        outputs.forEach((data, i) => {
          zip.file(`partie-${i + 1}.pdf`, data.slice())
        })
        const blob = await zip.generateAsync({ type: 'blob' })
        setResult({ blob, filename: 'vellumpdf-division.zip', count: outputs.length })
      }
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorSplitFailed,
      )
      setState('ready')
    }
  }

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
          filename={result.filename}
          size={result.blob.size}
          onDownload={() => downloadBlob(result.blob, result.filename)}
          onReset={reset}
          extra={<p className="text-sm text-vellum-300">{t.documentsCreated(result.count)}</p>}
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {!loaded && (
          <FileDropzone accept="application/pdf" onFiles={addFile} label={t.dropLabel} />
        )}

        {error && <ErrorNote message={error} />}

        {loaded && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">
                  {loaded.file.name}
                </p>
                <p className="text-xs text-ink-500">
                  {t.fileMeta(formatBytes(loaded.file.size), loaded.pageCount)}
                </p>
              </div>
            </div>

            {/* Quatre options : un SegmentedControl deviendrait trop large sur
                un téléphone (375 px) avec des libellés aussi longs. */}
            <OptionRow label={t.modeField}>
              <SelectField
                value={mode}
                onChange={(e) => setMode(e.target.value as Mode)}
                options={[
                  { value: 'ranges', label: t.modeRanges },
                  { value: 'single', label: t.modeSingle },
                  { value: 'everyN', label: t.modeEveryN },
                  { value: 'oddEven', label: t.modeOddEven },
                ]}
              />
            </OptionRow>

            {mode === 'ranges' && (
              <OptionRow label={t.rangesField} hint={t.rangesHint}>
                <TextField
                  value={ranges}
                  onChange={(e) => setRanges(e.target.value)}
                  placeholder={t.rangesPlaceholder}
                  className="w-64"
                />
              </OptionRow>
            )}

            {mode === 'everyN' && (
              <OptionRow label={t.everyNField} hint={t.everyNHint}>
                <NumberField
                  min={1}
                  max={loaded.pageCount}
                  value={everyN}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setEveryN(Number.isFinite(n) ? Math.min(loaded.pageCount, Math.max(1, n)) : 1)
                  }}
                />
              </OptionRow>
            )}

            {mode === 'ranges' && (
              <SelecteurPages
                file={loaded.file}
                pageCount={loaded.pageCount}
                coupes={coupesDepuisGroupes(groups, loaded.pageCount)}
                onCoupes={(c) => setRanges(plagesDepuisCoupes(c, loaded.pageCount))}
              />
            )}

            <p className="text-center text-sm text-ink-500">
              {groups.length === 0 ? t.groupsHintEmpty : t.groupsHintCount(groups.length)}
            </p>

            <Button onClick={split} disabled={groups.length === 0} className="bouton-final self-center">
              {t.splitButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
