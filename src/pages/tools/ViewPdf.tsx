import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  Lock,
  Maximize2,
  Minus,
  MoveHorizontal,
  Plus,
  Printer,
  RotateCw,
  Rows3,
  Search,
  X,
} from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  downloadBlob,
  estErreurMotDePasse,
  formatBytes,
  getPdfJs,
  openPdfJsDoc,
  readFileBytes,
} from '../../lib/pdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { ErrorNote, TextField } from '../../components/tool-ui'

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

const tool = getTool('lire')!

/* Surface minimale de pdf.js utilisée ici, typée pour éviter `any` en cascade. */
interface PdfViewport {
  width: number
  height: number
}
type PdfJsTextContent = import('pdfjs-dist/types/src/display/api').TextContent
type PdfJsViewport = import('pdfjs-dist').PageViewport
interface PdfRenderTask {
  promise: Promise<void>
  cancel: () => void
}
interface PdfPage {
  getViewport: (o: { scale: number; rotation?: number }) => PdfViewport
  render: (o: {
    canvas: HTMLCanvasElement
    canvasContext: CanvasRenderingContext2D
    viewport: PdfViewport
  }) => PdfRenderTask
  getTextContent: () => Promise<{ items: { str?: string }[] }>
}
interface PdfDoc {
  numPages: number
  getPage: (n: number) => Promise<PdfPage>
  cleanup?: () => Promise<void>
  /** Seul le chargement, pas le document, sait libérer le worker pdf.js. */
  loadingTask?: { destroy?: () => Promise<void> }
}

/** Mode d'ajustement : deux modes automatiques, ou un zoom choisi à la main. */
type FitMode = 'width' | 'page' | 'custom'

const ZOOM_MIN = 0.25
const ZOOM_MAX = 5
const ZOOM_STEP = 1.25
/** Marge laissée autour de la page dans la zone de lecture, en pixels. */
const MARGE = 32
/** Largeur de rendu des vignettes, en pixels. */
const VIGNETTE_W = 120

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/** Minuscules sans accents : une recherche « resume » doit trouver « résumé ». */
const normaliser = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

/** Nombre d'occurrences de `aiguille` dans `botte` (les deux déjà normalisés). */
function compterOccurrences(botte: string, aiguille: string): number {
  if (!aiguille) return 0
  let n = 0
  let i = botte.indexOf(aiguille)
  while (i !== -1) {
    n++
    i = botte.indexOf(aiguille, i + aiguille.length)
  }
  return n
}

interface Copy {
  dropLabel: string
  intro: string
  fileMeta: (size: string, pageCount: number) => string
  passwordTitle: string
  passwordHint: string
  passwordPlaceholder: string
  passwordButton: string
  passwordWrong: string
  errorRead: string
  errorPage: string
  loading: string
  previousPage: string
  nextPage: string
  pageOf: (total: number) => string
  pageField: string
  zoomIn: string
  zoomOut: string
  fitWidth: string
  fitPage: string
  rotate: string
  thumbnails: string
  searchPlaceholder: string
  searchRun: string
  searching: string
  searchNone: string
  searchSummary: (matches: number, pages: number) => string
  previousMatch: string
  nextMatch: string
  download: string
  print: string
  close: string
  hint: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    intro:
      'Le document s’ouvre dans votre navigateur : il n’est ni téléversé, ni stocké, ni consulté par un serveur.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    passwordTitle: 'Document protégé',
    passwordHint: 'Ce PDF demande un mot de passe pour être ouvert.',
    passwordPlaceholder: 'Mot de passe',
    passwordButton: 'Ouvrir',
    passwordWrong: 'Mot de passe incorrect.',
    errorRead: 'Impossible d’ouvrir ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorPage: 'Impossible d’afficher cette page.',
    loading: 'Ouverture du document…',
    previousPage: 'Page précédente',
    nextPage: 'Page suivante',
    pageOf: (total) => `sur ${total}`,
    pageField: 'Numéro de page',
    zoomIn: 'Agrandir',
    zoomOut: 'Réduire',
    fitWidth: 'Ajuster à la largeur',
    fitPage: 'Page entière',
    rotate: 'Pivoter l’affichage',
    thumbnails: 'Vignettes',
    searchPlaceholder: 'Rechercher dans le document',
    searchRun: 'Rechercher',
    searching: 'Recherche en cours…',
    searchNone: 'Aucun résultat.',
    searchSummary: (matches, pages) =>
      `${matches} occurrence${matches > 1 ? 's' : ''} dans ${pages} page${pages > 1 ? 's' : ''}`,
    previousMatch: 'Résultat précédent',
    nextMatch: 'Résultat suivant',
    download: 'Télécharger',
    print: 'Imprimer',
    close: 'Ouvrir un autre PDF',
    hint: 'Flèches ← → pour tourner les pages, + et − pour le zoom.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    intro:
      'Das Dokument wird in Ihrem Browser geöffnet: Es wird weder hochgeladen noch gespeichert noch von einem Server eingesehen.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} Seite${pageCount > 1 ? 'n' : ''}`,
    passwordTitle: 'Geschütztes Dokument',
    passwordHint: 'Dieses PDF verlangt zum Öffnen ein Passwort.',
    passwordPlaceholder: 'Passwort',
    passwordButton: 'Öffnen',
    passwordWrong: 'Falsches Passwort.',
    errorRead:
      'Dieses PDF kann nicht geöffnet werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
    errorPage: 'Diese Seite kann nicht angezeigt werden.',
    loading: 'Dokument wird geöffnet…',
    previousPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    pageOf: (total) => `von ${total}`,
    pageField: 'Seitenzahl',
    zoomIn: 'Vergrössern',
    zoomOut: 'Verkleinern',
    fitWidth: 'An Breite anpassen',
    fitPage: 'Ganze Seite',
    rotate: 'Ansicht drehen',
    thumbnails: 'Miniaturen',
    searchPlaceholder: 'Im Dokument suchen',
    searchRun: 'Suchen',
    searching: 'Suche läuft…',
    searchNone: 'Kein Treffer.',
    searchSummary: (matches, pages) =>
      `${matches} Treffer auf ${pages} Seite${pages > 1 ? 'n' : ''}`,
    previousMatch: 'Vorheriger Treffer',
    nextMatch: 'Nächster Treffer',
    download: 'Herunterladen',
    print: 'Drucken',
    close: 'Anderes PDF öffnen',
    hint: 'Pfeiltasten ← → zum Blättern, + und − für den Zoom.',
  },
  it: {
    dropLabel: 'Trascini qui il PDF',
    intro:
      'Il documento si apre nel Suo browser: non viene caricato, conservato né consultato da un server.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagin${pageCount > 1 ? 'e' : 'a'}`,
    passwordTitle: 'Documento protetto',
    passwordHint: 'Questo PDF richiede una password per essere aperto.',
    passwordPlaceholder: 'Password',
    passwordButton: 'Aprire',
    passwordWrong: 'Password errata.',
    errorRead: 'Impossibile aprire questo PDF. Verifichi che sia un file valido.',
    errorPage: 'Impossibile visualizzare questa pagina.',
    loading: 'Apertura del documento…',
    previousPage: 'Pagina precedente',
    nextPage: 'Pagina successiva',
    pageOf: (total) => `di ${total}`,
    pageField: 'Numero di pagina',
    zoomIn: 'Ingrandire',
    zoomOut: 'Ridurre',
    fitWidth: 'Adatta alla larghezza',
    fitPage: 'Pagina intera',
    rotate: 'Ruotare la visualizzazione',
    thumbnails: 'Miniature',
    searchPlaceholder: 'Cercare nel documento',
    searchRun: 'Cercare',
    searching: 'Ricerca in corso…',
    searchNone: 'Nessun risultato.',
    searchSummary: (matches, pages) =>
      `${matches} occorrenz${matches > 1 ? 'e' : 'a'} in ${pages} pagin${pages > 1 ? 'e' : 'a'}`,
    previousMatch: 'Risultato precedente',
    nextMatch: 'Risultato successivo',
    download: 'Scaricare',
    print: 'Stampare',
    close: 'Aprire un altro PDF',
    hint: 'Frecce ← → per sfogliare, + e − per lo zoom.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    intro:
      'The document opens in your browser: it is never uploaded, stored, or accessed by a server.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    passwordTitle: 'Protected document',
    passwordHint: 'This PDF requires a password to open.',
    passwordPlaceholder: 'Password',
    passwordButton: 'Open',
    passwordWrong: 'Incorrect password.',
    errorRead: 'This PDF cannot be opened. Check that it is a valid file.',
    errorPage: 'This page cannot be displayed.',
    loading: 'Opening document…',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    pageOf: (total) => `of ${total}`,
    pageField: 'Page number',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fitWidth: 'Fit to width',
    fitPage: 'Fit page',
    rotate: 'Rotate view',
    thumbnails: 'Thumbnails',
    searchPlaceholder: 'Search the document',
    searchRun: 'Search',
    searching: 'Searching…',
    searchNone: 'No results.',
    searchSummary: (matches, pages) =>
      `${matches} match${matches > 1 ? 'es' : ''} in ${pages} page${pages > 1 ? 's' : ''}`,
    previousMatch: 'Previous match',
    nextMatch: 'Next match',
    download: 'Download',
    print: 'Print',
    close: 'Open another PDF',
    hint: 'Arrow keys ← → to turn pages, + and − to zoom.',
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    intro:
      'El documento se abre en su navegador: no se sube, no se guarda ni es consultado por ningún servidor.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    passwordTitle: 'Documento protegido',
    passwordHint: 'Este PDF requiere una contraseña para abrirse.',
    passwordPlaceholder: 'Contraseña',
    passwordButton: 'Abrir',
    passwordWrong: 'Contraseña incorrecta.',
    errorRead: 'No se puede abrir este PDF. Compruebe que se trata de un archivo válido.',
    errorPage: 'No se puede mostrar esta página.',
    loading: 'Abriendo el documento…',
    previousPage: 'Página anterior',
    nextPage: 'Página siguiente',
    pageOf: (total) => `de ${total}`,
    pageField: 'Número de página',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    fitWidth: 'Ajustar al ancho',
    fitPage: 'Página completa',
    rotate: 'Girar la vista',
    thumbnails: 'Miniaturas',
    searchPlaceholder: 'Buscar en el documento',
    searchRun: 'Buscar',
    searching: 'Buscando…',
    searchNone: 'Sin resultados.',
    searchSummary: (matches, pages) =>
      `${matches} coincidencia${matches !== 1 ? 's' : ''} en ${pages} página${pages !== 1 ? 's' : ''}`,
    previousMatch: 'Resultado anterior',
    nextMatch: 'Resultado siguiente',
    download: 'Descargar',
    print: 'Imprimir',
    close: 'Abrir otro PDF',
    hint: 'Flechas ← → para pasar de página, + y − para el zoom.',
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    intro:
      'O documento é aberto no seu navegador: não é enviado, não é salvo nem consultado por nenhum servidor.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    passwordTitle: 'Documento protegido',
    passwordHint: 'Este PDF exige uma senha para ser aberto.',
    passwordPlaceholder: 'Senha',
    passwordButton: 'Abrir',
    passwordWrong: 'Senha incorreta.',
    errorRead: 'Não é possível abrir este PDF. Verifique se é um arquivo válido.',
    errorPage: 'Não é possível exibir esta página.',
    loading: 'Abrindo o documento…',
    previousPage: 'Página anterior',
    nextPage: 'Próxima página',
    pageOf: (total) => `de ${total}`,
    pageField: 'Número da página',
    zoomIn: 'Aproximar',
    zoomOut: 'Afastar',
    fitWidth: 'Ajustar à largura',
    fitPage: 'Página inteira',
    rotate: 'Girar a visualização',
    thumbnails: 'Miniaturas',
    searchPlaceholder: 'Pesquisar no documento',
    searchRun: 'Pesquisar',
    searching: 'Pesquisando…',
    searchNone: 'Nenhum resultado.',
    searchSummary: (matches, pages) =>
      `${matches} ${matches !== 1 ? 'ocorrências' : 'ocorrência'} em ${pages} página${pages !== 1 ? 's' : ''}`,
    previousMatch: 'Resultado anterior',
    nextMatch: 'Próximo resultado',
    download: 'Baixar',
    print: 'Imprimir',
    close: 'Abrir outro PDF',
    hint: 'Setas ← → para mudar de página, + e − para o zoom.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    intro:
      'दस्तावेज़ आपके ब्राउज़र में खुलता है: वह न अपलोड होता है, न सहेजा जाता है, न किसी सर्वर द्वारा देखा जाता है।',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} पृष्ठ`,
    passwordTitle: 'सुरक्षित दस्तावेज़',
    passwordHint: 'इस PDF को खोलने के लिए पासवर्ड चाहिए।',
    passwordPlaceholder: 'पासवर्ड',
    passwordButton: 'खोलें',
    passwordWrong: 'पासवर्ड गलत है।',
    errorRead: 'यह PDF खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorPage: 'यह पृष्ठ दिखाया नहीं जा सका।',
    loading: 'दस्तावेज़ खुल रहा है…',
    previousPage: 'पिछला पृष्ठ',
    nextPage: 'अगला पृष्ठ',
    pageOf: (total) => `/ ${total}`,
    pageField: 'पृष्ठ संख्या',
    zoomIn: 'बड़ा करें',
    zoomOut: 'छोटा करें',
    fitWidth: 'चौड़ाई के अनुसार',
    fitPage: 'पूरा पृष्ठ',
    rotate: 'व्यू घुमाएँ',
    thumbnails: 'थंबनेल',
    searchPlaceholder: 'दस्तावेज़ में खोजें',
    searchRun: 'खोजें',
    searching: 'खोज जारी है…',
    searchNone: 'कोई नतीजा नहीं।',
    searchSummary: (matches, pages) =>
      `${pages} पृष्ठों में ${matches} बार मिला`,
    previousMatch: 'पिछला नतीजा',
    nextMatch: 'अगला नतीजा',
    download: 'डाउनलोड करें',
    print: 'प्रिंट करें',
    close: 'दूसरी PDF खोलें',
    hint: 'पृष्ठ पलटने के लिए ← → तीर, ज़ूम के लिए + और −।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    intro:
      'يُفتح المستند داخل متصفحك: فلا يُرفع ولا يُخزَّن ولا يطّلع عليه أي خادم.',
    fileMeta: (size, pageCount) => `${size} — ${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    passwordTitle: 'مستند محمي',
    passwordHint: 'يتطلب ملف PDF هذا كلمة مرور لفتحه.',
    passwordPlaceholder: 'كلمة المرور',
    passwordButton: 'فتح',
    passwordWrong: 'كلمة المرور غير صحيحة.',
    errorRead: 'تعذّر فتح ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorPage: 'تعذّر عرض هذه الصفحة.',
    loading: 'جارٍ فتح المستند…',
    previousPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    pageOf: (total) => `من ${total}`,
    pageField: 'رقم الصفحة',
    zoomIn: 'تكبير',
    zoomOut: 'تصغير',
    fitWidth: 'ملاءمة العرض',
    fitPage: 'الصفحة كاملة',
    rotate: 'تدوير العرض',
    thumbnails: 'الصور المصغّرة',
    searchPlaceholder: 'البحث في المستند',
    searchRun: 'بحث',
    searching: 'البحث جارٍ…',
    searchNone: 'لا توجد نتائج.',
    searchSummary: (matches, pages) =>
      `${formaAr(matches, 'تطابق واحد', 'تطابقان', 'تطابقات', 'تطابقًا')} في ${formaAr(pages, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}`,
    previousMatch: 'النتيجة السابقة',
    nextMatch: 'النتيجة التالية',
    download: 'تنزيل',
    print: 'طباعة',
    close: 'فتح ملف PDF آخر',
    hint: 'الأسهم ← → لتقليب الصفحات، و+ و− للتكبير والتصغير.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    intro:
      'เอกสารเปิดในเบราว์เซอร์ของคุณ ไม่ถูกอัปโหลด ไม่ถูกจัดเก็บ และไม่ถูกเปิดดูโดยเซิร์ฟเวอร์',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} หน้า`,
    passwordTitle: 'เอกสารที่ป้องกันไว้',
    passwordHint: 'PDF นี้ต้องใช้รหัสผ่านเพื่อเปิด',
    passwordPlaceholder: 'รหัสผ่าน',
    passwordButton: 'เปิด',
    passwordWrong: 'รหัสผ่านไม่ถูกต้อง',
    errorRead: 'เปิด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorPage: 'แสดงหน้านี้ไม่ได้',
    loading: 'กำลังเปิดเอกสาร…',
    previousPage: 'หน้าก่อนหน้า',
    nextPage: 'หน้าถัดไป',
    pageOf: (total) => `จาก ${total}`,
    pageField: 'เลขหน้า',
    zoomIn: 'ขยาย',
    zoomOut: 'ย่อ',
    fitWidth: 'พอดีความกว้าง',
    fitPage: 'ทั้งหน้า',
    rotate: 'หมุนมุมมอง',
    thumbnails: 'ภาพขนาดย่อ',
    searchPlaceholder: 'ค้นหาในเอกสาร',
    searchRun: 'ค้นหา',
    searching: 'กำลังค้นหา…',
    searchNone: 'ไม่พบผลลัพธ์',
    searchSummary: (matches, pages) =>
      `พบ ${matches} ตำแหน่งใน ${pages} หน้า`,
    previousMatch: 'ผลลัพธ์ก่อนหน้า',
    nextMatch: 'ผลลัพธ์ถัดไป',
    download: 'ดาวน์โหลด',
    print: 'พิมพ์',
    close: 'เปิด PDF อื่น',
    hint: 'ลูกศร ← → เพื่อพลิกหน้า และ + − เพื่อซูม',
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    intro:
      'ドキュメントはお使いのブラウザー内で開かれます。送信も、保存も、サーバーによる閲覧もありません。',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}ページ`,
    passwordTitle: '保護されたドキュメント',
    passwordHint: 'このPDFを開くには、パスワードが必要です。',
    passwordPlaceholder: 'パスワード',
    passwordButton: '開く',
    passwordWrong: 'パスワードが違います。',
    errorRead: 'このPDFを開けません。有効なファイルかどうかご確認ください。',
    errorPage: 'このページを表示できません。',
    loading: 'ドキュメントを開いています…',
    previousPage: '前のページ',
    nextPage: '次のページ',
    pageOf: (total) => `/ ${total}`,
    pageField: 'ページ番号',
    zoomIn: '拡大',
    zoomOut: '縮小',
    fitWidth: '幅に合わせる',
    fitPage: 'ページ全体',
    rotate: '表示を回転',
    thumbnails: 'サムネイル',
    searchPlaceholder: 'ドキュメント内を検索',
    searchRun: '検索',
    searching: '検索しています…',
    searchNone: '結果はありません。',
    searchSummary: (matches, pages) =>
      `${pages}ページで${matches}件の一致`,
    previousMatch: '前の結果',
    nextMatch: '次の結果',
    download: 'ダウンロード',
    print: '印刷',
    close: '別のPDFを開く',
    hint: '← → キーでページを移動、+ と − でズームします。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    intro:
      'Документ відкривається у Вашому браузері: його не надсилають, не зберігають і не переглядає жоден сервер.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')}`,
    passwordTitle: 'Захищений документ',
    passwordHint: 'Для відкриття цього PDF потрібен пароль.',
    passwordPlaceholder: 'Пароль',
    passwordButton: 'Відкрити',
    passwordWrong: 'Неправильний пароль.',
    errorRead: 'Не вдається відкрити цей PDF. Перевірте, чи це дійсний файл.',
    errorPage: 'Не вдається показати цю сторінку.',
    loading: 'Відкриття документа…',
    previousPage: 'Попередня сторінка',
    nextPage: 'Наступна сторінка',
    pageOf: (total) => `із ${total}`,
    pageField: 'Номер сторінки',
    zoomIn: 'Збільшити',
    zoomOut: 'Зменшити',
    fitWidth: 'Підігнати за шириною',
    fitPage: 'Уся сторінка',
    rotate: 'Повернути вигляд',
    thumbnails: 'Мініатюри',
    searchPlaceholder: 'Шукати в документі',
    searchRun: 'Шукати',
    searching: 'Пошук…',
    searchNone: 'Нічого не знайдено.',
    searchSummary: (matches, pages) =>
      `${matches} ${formaUk(matches, 'збіг', 'збіги', 'збігів')} на ${pages} ${formaUk(pages, 'сторінці', 'сторінках', 'сторінках')}`,
    previousMatch: 'Попередній результат',
    nextMatch: 'Наступний результат',
    download: 'Завантажити',
    print: 'Друкувати',
    close: 'Відкрити інший PDF',
    hint: 'Стрілки ← → для зміни сторінки, + і − для масштабу.',
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    intro:
      '문서는 브라우저에서 열리며, 서버로 전송되거나 저장되거나 열람되지 않습니다.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}페이지`,
    passwordTitle: '보호된 문서',
    passwordHint: '이 PDF를 열려면 비밀번호가 필요합니다.',
    passwordPlaceholder: '비밀번호',
    passwordButton: '열기',
    passwordWrong: '비밀번호가 올바르지 않습니다.',
    errorRead: '이 PDF를 열 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorPage: '이 페이지를 표시할 수 없습니다.',
    loading: '문서를 여는 중…',
    previousPage: '이전 페이지',
    nextPage: '다음 페이지',
    pageOf: (total) => `/ ${total}`,
    pageField: '페이지 번호',
    zoomIn: '확대',
    zoomOut: '축소',
    fitWidth: '너비에 맞추기',
    fitPage: '페이지 전체',
    rotate: '보기 회전',
    thumbnails: '축소판',
    searchPlaceholder: '문서에서 검색',
    searchRun: '검색',
    searching: '검색하는 중…',
    searchNone: '결과가 없습니다.',
    searchSummary: (matches, pages) =>
      `${pages}페이지에서 ${matches}건`,
    previousMatch: '이전 결과',
    nextMatch: '다음 결과',
    download: '내려받기',
    print: '인쇄',
    close: '다른 PDF 열기',
    hint: '← → 키로 페이지를 이동하고, + 와 − 키로 확대·축소합니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    intro:
      'Документ открывается в вашем браузере: он не загружается на сервер, не хранится и не просматривается сервером.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')}`,
    passwordTitle: 'Защищённый документ',
    passwordHint: 'Для открытия этого PDF нужен пароль.',
    passwordPlaceholder: 'Пароль',
    passwordButton: 'Открыть',
    passwordWrong: 'Неверный пароль.',
    errorRead: 'Не удалось открыть этот PDF. Убедитесь, что это действительно исправный файл.',
    errorPage: 'Не удалось отобразить эту страницу.',
    loading: 'Открытие документа…',
    previousPage: 'Предыдущая страница',
    nextPage: 'Следующая страница',
    pageOf: (total) => `из ${total}`,
    pageField: 'Номер страницы',
    zoomIn: 'Увеличить',
    zoomOut: 'Уменьшить',
    fitWidth: 'По ширине',
    fitPage: 'Страница целиком',
    rotate: 'Повернуть изображение',
    thumbnails: 'Миниатюры',
    searchPlaceholder: 'Искать в документе',
    searchRun: 'Найти',
    searching: 'Идёт поиск…',
    searchNone: 'Ничего не найдено.',
    searchSummary: (matches, pages) =>
      `Найдено: ${matches} на ${pages} ${formaRu(pages, 'странице', 'страницах', 'страницах')}`,
    previousMatch: 'Предыдущий результат',
    nextMatch: 'Следующий результат',
    download: 'Скачать',
    print: 'Печать',
    close: 'Открыть другой PDF',
    hint: 'Стрелки ← → — листать страницы, + и − — масштаб.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    intro:
      '文档会在您的浏览器中打开：它不会被上传，不会被存储，也不会被任何服务器查看。',
    fileMeta: (size, pageCount) => `${size}——${pageCount} 页`,
    passwordTitle: '受保护的文档',
    passwordHint: '此 PDF 需要密码才能打开。',
    passwordPlaceholder: '密码',
    passwordButton: '打开',
    passwordWrong: '密码不正确。',
    errorRead: '无法打开此 PDF。请确认它是有效的文件。',
    errorPage: '无法显示此页面。',
    loading: '正在打开文档…',
    previousPage: '上一页',
    nextPage: '下一页',
    pageOf: (total) => `共 ${total} 页`,
    pageField: '页码',
    zoomIn: '放大',
    zoomOut: '缩小',
    fitWidth: '适合宽度',
    fitPage: '整页显示',
    rotate: '旋转视图',
    thumbnails: '缩略图',
    searchPlaceholder: '在文档中搜索',
    searchRun: '搜索',
    searching: '正在搜索…',
    searchNone: '没有结果。',
    searchSummary: (matches, pages) =>
      `在 ${pages} 页中出现 ${matches} 次`,
    previousMatch: '上一个结果',
    nextMatch: '下一个结果',
    download: '下载',
    print: '打印',
    close: '打开另一个 PDF',
    hint: '用 ← → 方向键翻页，用 + 和 − 缩放。',
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    intro:
      'Dokument jest otwierany w Twojej przeglądarce: nie jest wysyłany, zapisywany ani odczytywany przez żaden serwer.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'}`,
    passwordTitle: 'Dokument zabezpieczony',
    passwordHint: 'Ten plik PDF wymaga hasła do otwarcia.',
    passwordPlaceholder: 'Hasło',
    passwordButton: 'Otwórz',
    passwordWrong: 'Nieprawidłowe hasło.',
    errorRead: 'Nie można otworzyć tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorPage: 'Nie można wyświetlić tej strony.',
    loading: 'Otwieranie dokumentu…',
    previousPage: 'Poprzednia strona',
    nextPage: 'Następna strona',
    pageOf: (total) => `z ${total}`,
    pageField: 'Numer strony',
    zoomIn: 'Przybliż',
    zoomOut: 'Oddal',
    fitWidth: 'Dopasuj do szerokości',
    fitPage: 'Cała strona',
    rotate: 'Obróć podgląd',
    thumbnails: 'Miniatury',
    searchPlaceholder: 'Szukaj w dokumencie',
    searchRun: 'Szukaj',
    searching: 'Wyszukiwanie…',
    searchNone: 'Brak wyników.',
    searchSummary: (matches, pages) =>
      `${matches} ${matches === 1 ? 'wystąpienie' : matches % 10 >= 2 && matches % 10 <= 4 && !(matches % 100 >= 12 && matches % 100 <= 14) ? 'wystąpienia' : 'wystąpień'} na ${pages} ${pages === 1 ? 'stronie' : 'stronach'}`,
    previousMatch: 'Poprzedni wynik',
    nextMatch: 'Następny wynik',
    download: 'Pobierz',
    print: 'Drukuj',
    close: 'Otwórz inny plik PDF',
    hint: 'Strzałki ← → do zmiany strony, + i − do powiększenia.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    intro:
      'Belge tarayıcınızda açılır: gönderilmez, kaydedilmez ve hiçbir sunucu tarafından incelenmez.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} sayfa`,
    passwordTitle: 'Korumalı belge',
    passwordHint: 'Bu PDF’in açılması için bir parola gerekiyor.',
    passwordPlaceholder: 'Parola',
    passwordButton: 'Aç',
    passwordWrong: 'Yanlış parola.',
    errorRead: 'Bu PDF açılamıyor. Geçerli bir dosya olduğundan emin olun.',
    errorPage: 'Bu sayfa görüntülenemiyor.',
    loading: 'Belge açılıyor…',
    previousPage: 'Önceki sayfa',
    nextPage: 'Sonraki sayfa',
    pageOf: (total) => `/ ${total}`,
    pageField: 'Sayfa numarası',
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır',
    fitWidth: 'Genişliğe uydur',
    fitPage: 'Tüm sayfa',
    rotate: 'Görünümü döndür',
    thumbnails: 'Küçük resimler',
    searchPlaceholder: 'Belgede ara',
    searchRun: 'Ara',
    searching: 'Aranıyor…',
    searchNone: 'Sonuç yok.',
    searchSummary: (matches, pages) =>
      `${pages} sayfada ${matches} eşleşme`,
    previousMatch: 'Önceki sonuç',
    nextMatch: 'Sonraki sonuç',
    download: 'İndir',
    print: 'Yazdır',
    close: 'Başka bir PDF aç',
    hint: 'Sayfa değiştirmek için ← → okları, yakınlaştırmak için + ve −.',
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    intro:
      'Dokumen dibuka di peramban Anda: tidak dikirim, tidak disimpan, maupun diakses oleh server mana pun.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} halaman`,
    passwordTitle: 'Dokumen dilindungi',
    passwordHint: 'PDF ini memerlukan kata sandi untuk dibuka.',
    passwordPlaceholder: 'Kata sandi',
    passwordButton: 'Buka',
    passwordWrong: 'Kata sandi salah.',
    errorRead: 'PDF ini tidak dapat dibuka. Periksa apakah berkas ini valid.',
    errorPage: 'Halaman ini tidak dapat ditampilkan.',
    loading: 'Membuka dokumen…',
    previousPage: 'Halaman sebelumnya',
    nextPage: 'Halaman berikutnya',
    pageOf: (total) => `dari ${total}`,
    pageField: 'Nomor halaman',
    zoomIn: 'Perbesar',
    zoomOut: 'Perkecil',
    fitWidth: 'Sesuaikan lebar',
    fitPage: 'Halaman penuh',
    rotate: 'Putar tampilan',
    thumbnails: 'Miniatur',
    searchPlaceholder: 'Cari dalam dokumen',
    searchRun: 'Cari',
    searching: 'Mencari…',
    searchNone: 'Tidak ada hasil.',
    searchSummary: (matches, pages) =>
      `${matches} kemunculan di ${pages} halaman`,
    previousMatch: 'Hasil sebelumnya',
    nextMatch: 'Hasil berikutnya',
    download: 'Unduh',
    print: 'Cetak',
    close: 'Buka PDF lain',
    hint: 'Panah ← → untuk berpindah halaman, + dan − untuk zoom.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    intro:
      'Het document wordt in uw browser geopend: het wordt niet geüpload, niet opgeslagen en niet door een server geraadpleegd.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagina${pageCount !== 1 ? "'s" : ''}`,
    passwordTitle: 'Beveiligd document',
    passwordHint: 'Deze PDF vereist een wachtwoord om te worden geopend.',
    passwordPlaceholder: 'Wachtwoord',
    passwordButton: 'Openen',
    passwordWrong: 'Onjuist wachtwoord.',
    errorRead: 'Deze PDF kan niet worden geopend. Controleer of het een geldig bestand is.',
    errorPage: 'Deze pagina kan niet worden weergegeven.',
    loading: 'Document wordt geopend…',
    previousPage: 'Vorige pagina',
    nextPage: 'Volgende pagina',
    pageOf: (total) => `van ${total}`,
    pageField: 'Paginanummer',
    zoomIn: 'Inzoomen',
    zoomOut: 'Uitzoomen',
    fitWidth: 'Aanpassen aan breedte',
    fitPage: 'Volledige pagina',
    rotate: 'Weergave draaien',
    thumbnails: 'Miniaturen',
    searchPlaceholder: 'Zoeken in het document',
    searchRun: 'Zoeken',
    searching: 'Bezig met zoeken…',
    searchNone: 'Geen resultaten.',
    searchSummary: (matches, pages) =>
      `${matches} treffer${matches !== 1 ? 's' : ''} in ${pages} pagina${pages !== 1 ? "'s" : ''}`,
    previousMatch: 'Vorige treffer',
    nextMatch: 'Volgende treffer',
    download: 'Downloaden',
    print: 'Afdrukken',
    close: 'Een andere PDF openen',
    hint: 'Pijltjestoetsen ← → om pagina’s om te slaan, + en − voor de zoom.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    intro:
      'Tài liệu được mở ngay trong trình duyệt của bạn: nó không được tải lên, không được lưu trữ, cũng không được máy chủ nào truy cập.',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} trang`,
    passwordTitle: 'Tài liệu được bảo vệ',
    passwordHint: 'Tệp PDF này yêu cầu mật khẩu để mở.',
    passwordPlaceholder: 'Mật khẩu',
    passwordButton: 'Mở',
    passwordWrong: 'Mật khẩu không đúng.',
    errorRead: 'Không thể mở tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorPage: 'Không thể hiển thị trang này.',
    loading: 'Đang mở tài liệu…',
    previousPage: 'Trang trước',
    nextPage: 'Trang sau',
    pageOf: (total) => `trên ${total}`,
    pageField: 'Số trang',
    zoomIn: 'Phóng to',
    zoomOut: 'Thu nhỏ',
    fitWidth: 'Vừa chiều rộng',
    fitPage: 'Toàn trang',
    rotate: 'Xoay hiển thị',
    thumbnails: 'Hình thu nhỏ',
    searchPlaceholder: 'Tìm kiếm trong tài liệu',
    searchRun: 'Tìm kiếm',
    searching: 'Đang tìm kiếm…',
    searchNone: 'Không có kết quả.',
    searchSummary: (matches, pages) =>
      `${matches} lần xuất hiện trong ${pages} trang`,
    previousMatch: 'Kết quả trước',
    nextMatch: 'Kết quả sau',
    download: 'Tải xuống',
    print: 'In',
    close: 'Mở một tệp PDF khác',
    hint: 'Mũi tên ← → để chuyển trang, + và − để thu phóng.',
  },
}

type Status = 'idle' | 'loading' | 'password' | 'ready'

interface Match {
  page: number
  count: number
}

export default function ViewPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]

  const [file, setFile] = useState<File | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [pageError, setPageError] = useState('')

  const [numPages, setNumPages] = useState(0)
  const [pageIndex, setPageIndex] = useState(0)
  const [pageInput, setPageInput] = useState('1')
  const [rotation, setRotation] = useState(0)
  const [fitMode, setFitMode] = useState<FitMode>('width')
  const [zoom, setZoom] = useState(1)
  const [displayZoom, setDisplayZoom] = useState(1)
  const [pageLoading, setPageLoading] = useState(false)

  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const [thumbsOpen, setThumbsOpen] = useState(false)
  const [thumbs, setThumbs] = useState<string[]>([])

  const [searchInput, setSearchInput] = useState('')
  const [searching, setSearching] = useState(false)
  const [matches, setMatches] = useState<Match[] | null>(null)
  const [matchIndex, setMatchIndex] = useState(0)

  const docRef = useRef<PdfDoc | null>(null)
  const bytesRef = useRef<Uint8Array | null>(null)
  const textCacheRef = useRef<string[] | null>(null)
  const renderTaskRef = useRef<PdfRenderTask | null>(null)
  const thumbsBuiltRef = useRef(false)
  const canvasHostRef = useRef<HTMLDivElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const [avail, setAvail] = useState({ w: 0, h: 0 })

  /**
   * Ferme le document pdf.js courant : sans cela, chaque ouverture laisse un
   * worker actif. La libération passe par la tâche de chargement — le document
   * lui-même n'expose pas de `destroy` — et tout est optionnel, parce qu'une
   * exception ici empêcherait la remise à zéro de l'outil.
   */
  const closeDoc = useCallback(() => {
    const doc = docRef.current
    try {
      renderTaskRef.current?.cancel()
      doc?.cleanup?.()?.catch?.(() => {})
      doc?.loadingTask?.destroy?.()?.catch?.(() => {})
    } catch {
      // Document déjà fermé : rien à libérer.
    }
    renderTaskRef.current = null
    docRef.current = null
    textCacheRef.current = null
  }, [])

  useEffect(() => closeDoc, [closeDoc])

  /** Mesure la zone de lecture : c'est elle qui commande les modes « ajuster ». */
  const viewportRefCallback = useCallback((node: HTMLDivElement | null) => {
    viewportRef.current = node
    if (!node) return
    const update = () =>
      setAvail((prev) =>
        prev.w === node.clientWidth && prev.h === node.clientHeight
          ? prev
          : { w: node.clientWidth, h: node.clientHeight },
      )
    update()
    const ro = new ResizeObserver(update)
    ro.observe(node)
    return () => ro.disconnect()
  }, [])

  const openDoc = useCallback(
    async (b: Uint8Array, pwd?: string) => {
      setStatus('loading')
      setError('')
      try {
        const doc = (await openPdfJsDoc(b, pwd)) as PdfDoc
        closeDoc()
        docRef.current = doc
        setNumPages(doc.numPages)
        setPageIndex(0)
        setPageInput('1')
        setRotation(0)
        setFitMode('width')
        setMatches(null)
        setSearchInput('')
        setThumbs([])
        setThumbsOpen(false)
        thumbsBuiltRef.current = false
        setPassword('')
        setPasswordError('')
        setStatus('ready')
      } catch (e) {
        const motDePasse = estErreurMotDePasse(e)
        if (motDePasse) {
          setPasswordError(motDePasse === 'incorrect' ? t.passwordWrong : '')
          setStatus('password')
          return
        }
        setError(t.errorRead)
        setFile(null)
        setBytes(null)
        bytesRef.current = null
        setStatus('idle')
      }
    },
    [closeDoc, t],
  )

  const addFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    try {
      const b = await readFileBytes(f)
      setFile(f)
      setBytes(b)
      bytesRef.current = b
      await openDoc(b)
    } catch {
      setError(t.errorRead)
    }
  }

  /*
   * Fichier ouvert depuis le système (« Ouvrir avec » sur l'application
   * installée) : le manifeste (file_handlers) fait atterrir le lancement sur
   * cette page, et window.launchQueue livre le fichier. La file est rejouée
   * si le consommateur s'enregistre après le lancement — aucun fichier perdu.
   */
  useEffect(() => {
    interface LaunchParams {
      files: { getFile(): Promise<File> }[]
    }
    const lq = (
      window as { launchQueue?: { setConsumer(cb: (p: LaunchParams) => void): void } }
    ).launchQueue
    if (!lq) return
    lq.setConsumer(async (params) => {
      const fichiers = await Promise.all(params.files.map((h) => h.getFile()))
      if (fichiers.length) void addFile(fichiers)
    })
    // addFile volontairement hors dépendances : setConsumer ne doit être posé
    // qu'une fois, et la dernière closure suffit pour un évènement de lancement.
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const reset = () => {
    closeDoc()
    setFile(null)
    setBytes(null)
    bytesRef.current = null
    setNumPages(0)
    setPageIndex(0)
    setThumbs([])
    setThumbsOpen(false)
    thumbsBuiltRef.current = false
    setMatches(null)
    setSearchInput('')
    setPassword('')
    setPasswordError('')
    setError('')
    setPageError('')
    setStatus('idle')
  }

  // Rendu de la page courante. Le zoom effectif est calculé ici plutôt que
  // stocké : les modes « ajuster » doivent suivre chaque changement de taille
  // de fenêtre, d'orientation ou de page sans état intermédiaire à synchroniser.
  useEffect(() => {
    const doc = docRef.current
    // `avail` sert de déclencheur, mais les dimensions sont relues sur le nœud :
    // une mesure figée (zone montée dans un conteneur encore replié) laisserait
    // sinon la page définitivement vide.
    const zone = viewportRef.current
    const dispoW = zone?.clientWidth || avail.w
    const dispoH = zone?.clientHeight || avail.h
    if (status !== 'ready' || !doc || dispoW === 0) return
    let cancelled = false
    // Tâche locale à cette exécution : passer par la ref partagée faisait
    // annuler à une exécution la tâche de la suivante, et la page restait
    // figée sur le rendu précédent (visible au premier pivotement).
    let task: PdfRenderTask | null = null
    setPageLoading(true)
    setPageError('')
    ;(async () => {
      try {
        const page = await doc.getPage(pageIndex + 1)
        const base = page.getViewport({ scale: 1, rotation })
        let scale = zoom
        if (fitMode === 'width') scale = (dispoW - MARGE) / base.width
        else if (fitMode === 'page')
          scale = Math.min((dispoW - MARGE) / base.width, (dispoH - MARGE) / base.height)
        scale = clamp(scale, ZOOM_MIN, ZOOM_MAX)

        const dpr = window.devicePixelRatio || 1
        const viewport = page.getViewport({ scale: scale * dpr, rotation })
        const canvas = document.createElement('canvas')
        canvas.width = Math.ceil(viewport.width)
        canvas.height = Math.ceil(viewport.height)
        canvas.style.width = `${viewport.width / dpr}px`
        canvas.style.height = `${viewport.height / dpr}px`
        canvas.className = 'block bg-white shadow-card'

        task = page.render({
          canvas,
          canvasContext: canvas.getContext('2d')!,
          viewport,
        })
        renderTaskRef.current = task
        await task.promise
        if (cancelled) return

        // La page est montrée dès que le canevas est peint ; la couche de
        // texte arrive juste après, sans retarder l'affichage.
        const cadre = document.createElement('div')
        cadre.className = 'relative'
        cadre.style.width = canvas.style.width
        cadre.style.height = canvas.style.height
        cadre.appendChild(canvas)
        const host = canvasHostRef.current
        if (host) {
          host.innerHTML = ''
          host.appendChild(cadre)
        }
        setDisplayZoom(scale)

        // Couche de texte sélectionnable par-dessus le canevas : des `span`
        // transparents, positionnés par pdf.js sur chaque mot du document.
        // Sans elle, le canevas n'est qu'une image : impossible de copier un
        // passage, et la recherche du navigateur ne trouve rien. L'échelle CSS
        // (sans le facteur d'écran) est celle que pdf.js attend dans
        // `--scale-factor` ; les règles `.textLayer` sont dans index.css.
        try {
          const couche = document.createElement('div')
          couche.className = 'textLayer'
          couche.style.setProperty('--scale-factor', String(scale))
          const [{ TextLayer }, texte] = await Promise.all([getPdfJs(), page.getTextContent()])
          if (cancelled) return
          cadre.appendChild(couche)
          await new TextLayer({
            textContentSource: texte as unknown as PdfJsTextContent,
            container: couche,
            viewport: page.getViewport({ scale, rotation }) as unknown as PdfJsViewport,
          }).render()
        } catch {
          // Sans couche de texte (document sans texte, police illisible), la page reste lisible.
        }
      } catch (e) {
        // L'annulation d'un rendu (changement de page rapide) n'est pas une erreur.
        const nom = (e as { name?: string })?.name
        if (!cancelled && nom !== 'RenderingCancelledException') setPageError(t.errorPage)
      } finally {
        if (!cancelled) setPageLoading(false)
      }
    })()
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [status, pageIndex, rotation, fitMode, zoom, avail, t])

  // Vignettes : rendues à la demande, page après page, pour que le premier
  // aperçu s'affiche sans attendre la fin d'un document de deux cents pages.
  // Le drapeau de ref est indispensable : `thumbs` change à chaque vignette
  // produite, et s'en servir comme dépendance relancerait la boucle depuis le
  // début à chaque image.
  useEffect(() => {
    const doc = docRef.current
    if (!thumbsOpen || status !== 'ready' || !doc || thumbsBuiltRef.current) return
    thumbsBuiltRef.current = true
    let cancelled = false
    let termine = false
    ;(async () => {
      const out: string[] = []
      for (let i = 0; i < doc.numPages; i++) {
        if (cancelled) return
        const page = await doc.getPage(i + 1)
        const base = page.getViewport({ scale: 1 })
        const viewport = page.getViewport({ scale: VIGNETTE_W / base.width })
        const canvas = document.createElement('canvas')
        canvas.width = Math.ceil(viewport.width)
        canvas.height = Math.ceil(viewport.height)
        await page.render({ canvas, canvasContext: canvas.getContext('2d')!, viewport }).promise
        out.push(canvas.toDataURL('image/png'))
        if (!cancelled) setThumbs([...out])
      }
      termine = true
    })().catch(() => {
      // Document fermé pendant la génération : la prochaine ouverture réessaiera.
      thumbsBuiltRef.current = false
    })
    return () => {
      cancelled = true
      // Génération interrompue avant la fin : ne pas garder le drapeau levé,
      // sinon plus personne ne reprend le travail (cas du double montage React).
      if (!termine) thumbsBuiltRef.current = false
    }
  }, [thumbsOpen, status])

  const goTo = useCallback(
    (index: number) => {
      const clamped = clamp(index, 0, Math.max(0, numPages - 1))
      setPageIndex(clamped)
      setPageInput(String(clamped + 1))
      viewportRef.current?.scrollTo({ top: 0 })
    },
    [numPages],
  )

  const zoomBy = useCallback((facteur: number) => {
    setFitMode('custom')
    setZoom((z) => clamp((z === 0 ? 1 : z) * facteur, ZOOM_MIN, ZOOM_MAX))
  }, [])

  // Le zoom manuel repart de l'échelle réellement affichée, sinon le premier
  // clic sur « + » après un mode « ajuster » ferait sauter la page.
  const zoomIn = () => {
    setZoom(displayZoom)
    zoomBy(ZOOM_STEP)
  }
  const zoomOut = () => {
    setZoom(displayZoom)
    zoomBy(1 / ZOOM_STEP)
  }

  // Raccourcis clavier, ignorés dès que la frappe vise un champ de saisie.
  useEffect(() => {
    if (status !== 'ready') return
    const onKey = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement | null
      if (cible && /^(INPUT|TEXTAREA|SELECT)$/.test(cible.tagName)) return
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        goTo(pageIndex - 1)
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        goTo(pageIndex + 1)
      } else if (e.key === '+' || e.key === '=') {
        zoomIn()
      } else if (e.key === '-') {
        zoomOut()
      } else if (e.key === '0') {
        setFitMode('width')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const runSearch = async () => {
    const doc = docRef.current
    const q = searchInput.trim()
    if (!doc || !q) {
      setMatches(null)
      return
    }
    setSearching(true)
    try {
      if (!textCacheRef.current) {
        const pages: string[] = []
        for (let i = 0; i < doc.numPages; i++) {
          const page = await doc.getPage(i + 1)
          const contenu = await page.getTextContent()
          pages.push(contenu.items.map((it) => it.str ?? '').join(' '))
        }
        textCacheRef.current = pages
      }
      const aiguille = normaliser(q)
      const trouves = textCacheRef.current
        .map((txt, i) => ({ page: i, count: compterOccurrences(normaliser(txt), aiguille) }))
        .filter((r) => r.count > 0)
      setMatches(trouves)
      setMatchIndex(0)
      if (trouves.length > 0) goTo(trouves[0].page)
    } finally {
      setSearching(false)
    }
  }

  const goToMatch = (delta: number) => {
    if (!matches || matches.length === 0) return
    const next = (matchIndex + delta + matches.length) % matches.length
    setMatchIndex(next)
    goTo(matches[next].page)
  }

  const submitPageInput = () => {
    const n = parseInt(pageInput, 10)
    if (Number.isFinite(n)) goTo(n - 1)
    else setPageInput(String(pageIndex + 1))
  }

  /** Impression : le PDF d'origine part à l'imprimante, pas le rendu à l'écran. */
  const print = () => {
    const b = bytesRef.current
    if (!b) return
    const url = URL.createObjectURL(new Blob([b.slice()], { type: 'application/pdf' }))
    const iframe = document.createElement('iframe')
    iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'
    iframe.src = url
    iframe.onload = () => {
      try {
        iframe.contentWindow?.focus()
        iframe.contentWindow?.print()
      } catch {
        window.open(url, '_blank', 'noopener')
      }
    }
    document.body.appendChild(iframe)
    // L'iframe doit survivre à la boîte de dialogue d'impression du navigateur.
    setTimeout(() => {
      iframe.remove()
      URL.revokeObjectURL(url)
    }, 120_000)
  }

  const iconButton =
    'inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-700 transition hover:border-ink-900/40 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-35'
  // Sans classe d'affichage : chaque bouton choisit la sienne, sinon le
  // `inline-flex` de la base l'emporte sur le `hidden` du bouton Vignettes.
  const pillButton =
    'cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition'

  if (status === 'idle' || status === 'loading') {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <FileDropzone accept="application/pdf" onFiles={addFile} label={t.dropLabel} />
          {error && <ErrorNote message={error} />}
          {status === 'loading' && (
            <p className="flex items-center justify-center gap-2 text-sm text-ink-500">
              <Loader2 className="size-4 animate-spin text-gold-500" />
              {t.loading}
            </p>
          )}
          <p className="text-center text-xs text-ink-500">{t.intro}</p>
        </div>
      </ToolShell>
    )
  }

  if (status === 'password') {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-6 py-12 text-center">
          <Lock className="size-8 text-gold-500" />
          <div>
            <p className="font-display text-lg font-semibold text-ink-900">{t.passwordTitle}</p>
            <p className="mt-1 text-sm text-ink-500">{t.passwordHint}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <input
              type="password"
              value={password}
              autoFocus
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && bytesRef.current) openDoc(bytesRef.current, password)
              }}
              placeholder={t.passwordPlaceholder}
              className="w-56 rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            />
            <Button
              onClick={() => bytesRef.current && openDoc(bytesRef.current, password)}
              disabled={!password}
            >
              {t.passwordButton}
            </Button>
          </div>
          {passwordError && <p className="text-sm text-red-900">{passwordError}</p>}
          <button onClick={reset} className="cursor-pointer text-xs text-ink-500 underline">
            {t.close}
          </button>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool} wide>
      <div className="flex flex-col gap-4">
        {/* Fichier ouvert */}
        <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
          <FileText className="size-4 shrink-0 text-gold-500" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink-900">{file?.name}</p>
            <p className="text-xs text-ink-500">
              {file && t.fileMeta(formatBytes(file.size), numPages)}
            </p>
          </div>
          <button onClick={reset} className={iconButton} title={t.close} aria-label={t.close}>
            <X className="size-4" />
          </button>
        </div>

        {/* Barre d'outils */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <button
              onClick={() => goTo(pageIndex - 1)}
              disabled={pageIndex === 0}
              className={iconButton}
              title={t.previousPage}
              aria-label={t.previousPage}
            >
              <ChevronLeft className="size-4" />
            </button>
            <TextField
              value={pageInput}
              inputMode="numeric"
              aria-label={t.pageField}
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={submitPageInput}
              onKeyDown={(e) => e.key === 'Enter' && submitPageInput()}
              className="w-14 text-center"
            />
            <span className="text-xs text-ink-500">{t.pageOf(numPages)}</span>
            <button
              onClick={() => goTo(pageIndex + 1)}
              disabled={pageIndex >= numPages - 1}
              className={iconButton}
              title={t.nextPage}
              aria-label={t.nextPage}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          <span className="mx-1 hidden h-6 w-px bg-ink-900/10 sm:block" />

          <div className="flex items-center gap-1">
            <button
              onClick={zoomOut}
              className={iconButton}
              title={t.zoomOut}
              aria-label={t.zoomOut}
            >
              <Minus className="size-4" />
            </button>
            <span className="w-12 text-center text-xs tabular-nums text-ink-500">
              {Math.round(displayZoom * 100)}%
            </span>
            <button onClick={zoomIn} className={iconButton} title={t.zoomIn} aria-label={t.zoomIn}>
              <Plus className="size-4" />
            </button>
          </div>

          <button
            onClick={() => setFitMode('width')}
            className={`${pillButton} inline-flex ${
              fitMode === 'width'
                ? 'border-ink-900 bg-ink-900 text-vellum-50'
                : 'border-ink-900/15 bg-white text-ink-700 hover:border-ink-900/40'
            }`}
          >
            <MoveHorizontal className="size-3.5" />
            {t.fitWidth}
          </button>
          <button
            onClick={() => setFitMode('page')}
            className={`${pillButton} inline-flex ${
              fitMode === 'page'
                ? 'border-ink-900 bg-ink-900 text-vellum-50'
                : 'border-ink-900/15 bg-white text-ink-700 hover:border-ink-900/40'
            }`}
          >
            <Maximize2 className="size-3.5" />
            {t.fitPage}
          </button>
          <button
            onClick={() => setRotation((r) => (r + 90) % 360)}
            className={iconButton}
            title={t.rotate}
            aria-label={t.rotate}
          >
            <RotateCw className="size-4" />
          </button>
          <button
            onClick={() => setThumbsOpen((v) => !v)}
            className={`${pillButton} hidden md:inline-flex ${
              thumbsOpen
                ? 'border-ink-900 bg-ink-900 text-vellum-50'
                : 'border-ink-900/15 bg-white text-ink-700 hover:border-ink-900/40'
            }`}
          >
            <Rows3 className="size-3.5" />
            {t.thumbnails}
          </button>

          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={print}
              className={iconButton}
              title={t.print}
              aria-label={t.print}
            >
              <Printer className="size-4" />
            </button>
            <button
              onClick={() => bytes && file && downloadBlob(bytes.slice(), file.name)}
              className={iconButton}
              title={t.download}
              aria-label={t.download}
            >
              <Download className="size-4" />
            </button>
          </div>
        </div>

        {/* Recherche */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-1 items-center gap-2">
            <TextField
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && runSearch()}
              placeholder={t.searchPlaceholder}
              className="min-w-0 flex-1"
            />
            <button
              onClick={runSearch}
              disabled={searching || !searchInput.trim()}
              className={iconButton}
              title={t.searchRun}
              aria-label={t.searchRun}
            >
              {searching ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Search className="size-4" />
              )}
            </button>
          </div>
          {searching && <span className="text-xs text-ink-500">{t.searching}</span>}
          {!searching && matches && matches.length === 0 && (
            <span className="text-xs text-ink-500">{t.searchNone}</span>
          )}
          {!searching && matches && matches.length > 0 && (
            <div className="flex items-center gap-1">
              <span className="text-xs text-ink-500">
                {t.searchSummary(
                  matches.reduce((n, m) => n + m.count, 0),
                  matches.length,
                )}
              </span>
              <button
                onClick={() => goToMatch(-1)}
                className={iconButton}
                title={t.previousMatch}
                aria-label={t.previousMatch}
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={() => goToMatch(1)}
                className={iconButton}
                title={t.nextMatch}
                aria-label={t.nextMatch}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          )}
        </div>

        {pageError && <ErrorNote message={pageError} />}

        {/* Vignettes + page */}
        <div className="flex gap-4">
          {thumbsOpen && (
            <div className="hidden max-h-[75vh] w-[152px] shrink-0 overflow-y-auto rounded-2xl bg-vellum-100 p-3 md:block">
              {Array.from({ length: numPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`mb-3 block w-full cursor-pointer rounded-lg border-2 p-1 transition last:mb-0 ${
                    i === pageIndex ? 'border-gold-400' : 'border-transparent hover:border-ink-900/20'
                  }`}
                >
                  {thumbs[i] ? (
                    <img src={thumbs[i]} alt="" className="w-full rounded bg-white shadow-card" />
                  ) : (
                    <span className="flex h-36 items-center justify-center rounded bg-white/60">
                      <Loader2 className="size-4 animate-spin text-ink-500" />
                    </span>
                  )}
                  <span className="mt-1 block text-center text-[11px] text-ink-500">{i + 1}</span>
                </button>
              ))}
            </div>
          )}

          <div
            ref={viewportRefCallback}
            className="relative h-[75vh] min-h-[380px] flex-1 overflow-auto rounded-2xl bg-vellum-100 p-4"
          >
            {pageLoading && (
              <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs text-ink-500 shadow-card">
                <Loader2 className="size-3.5 animate-spin text-gold-500" />
              </span>
            )}
            <div ref={canvasHostRef} className="flex min-h-full justify-center" />
          </div>
        </div>

        <p className="text-center text-xs text-ink-500">{t.hint}</p>
      </div>
    </ToolShell>
  )
}
