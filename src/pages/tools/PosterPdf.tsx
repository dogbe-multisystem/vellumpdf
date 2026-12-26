import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { baseName, downloadBlob, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import {
  buildPosterSheets,
  computePosterPlan,
  sheetLabel,
  type Orientation,
  type PosterPlan,
  type PosterSizingMode,
  type SheetFormat,
} from '../../lib/print'
import { ToolShell } from '../../components/ToolShell'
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

const tool = getTool('poster')!

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  fileInfo: (pages: number) => string
  scopeField: string
  scopeSingle: string
  scopeAll: string
  pageField: string
  sheetFormatField: string
  orientationField: string
  orientationPortrait: string
  orientationLandscape: string
  sizingField: string
  sizingScale: string
  sizingGrid: string
  scaleField: string
  scaleHint: string
  gridColsField: string
  gridRowsField: string
  overlapField: string
  overlapHint: string
  marksLabel: string
  marksHint: string
  previewTitle: string
  planSummary: (cols: number, rows: number, sheets: number) => string
  buildButton: string
  busyMessage: string
  errorOverlapTooLarge: string
  errorEncrypted: string
  errorReadFailed: string
  errorGeneric: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'} dans le document`,
    scopeField: 'Page à agrandir',
    scopeSingle: 'Une seule page',
    scopeAll: 'Toutes les pages',
    pageField: 'Numéro de page',
    sheetFormatField: 'Format des feuilles',
    orientationField: 'Orientation',
    orientationPortrait: 'Portrait',
    orientationLandscape: 'Paysage',
    sizingField: 'Taille de l’affiche',
    sizingScale: 'Par échelle',
    sizingGrid: 'Par nombre de feuilles',
    scaleField: 'Échelle',
    scaleHint: '100 % à 1000 % de la taille d’origine',
    gridColsField: 'Feuilles en largeur',
    gridRowsField: 'Feuilles en hauteur',
    overlapField: 'Recouvrement entre feuilles',
    overlapHint: 'en millimètres, pour coller après découpe',
    marksLabel: 'Repères de découpe et étiquettes',
    marksHint: 'Traits dans les zones de recouvrement et lettre-numéro dans le coin de chaque feuille.',
    previewTitle: 'Aperçu de l’assemblage',
    planSummary: (cols, rows, sheets) => `Grille ${cols} × ${rows} — ${sheets} feuilles au total`,
    buildButton: 'Générer le poster',
    busyMessage: 'Découpage de votre affiche…',
    errorOverlapTooLarge: 'Ce recouvrement est trop grand pour la feuille choisie — réduisez-le.',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être traité.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorGeneric: 'Impossible de générer ce poster. Vérifiez qu’il s’agit bien d’un fichier valide.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'Seiten' : 'Seite'} im Dokument`,
    scopeField: 'Zu vergrössernde Seite',
    scopeSingle: 'Nur eine Seite',
    scopeAll: 'Alle Seiten',
    pageField: 'Seitenzahl',
    sheetFormatField: 'Blattformat',
    orientationField: 'Ausrichtung',
    orientationPortrait: 'Hochformat',
    orientationLandscape: 'Querformat',
    sizingField: 'Postergrösse',
    sizingScale: 'Nach Massstab',
    sizingGrid: 'Nach Blattanzahl',
    scaleField: 'Massstab',
    scaleHint: '100 % bis 1000 % der Originalgrösse',
    gridColsField: 'Blätter in der Breite',
    gridRowsField: 'Blätter in der Höhe',
    overlapField: 'Überlappung zwischen Blättern',
    overlapHint: 'in Millimetern, zum Kleben nach dem Zuschnitt',
    marksLabel: 'Schnittmarken und Beschriftung',
    marksHint: 'Linien in den Überlappungszonen und Buchstabe-Zahl in der Ecke jedes Blatts.',
    previewTitle: 'Vorschau der Zusammensetzung',
    planSummary: (cols, rows, sheets) => `Raster ${cols} × ${rows} — insgesamt ${sheets} Blätter`,
    buildButton: 'Poster erstellen',
    busyMessage: 'Ihr Poster wird aufgeteilt…',
    errorOverlapTooLarge: 'Diese Überlappung ist für das gewählte Blatt zu gross — verringern Sie sie.',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht verarbeitet werden.',
    errorReadFailed: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorGeneric: 'Dieses Poster kann nicht erzeugt werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pagine' : 'pagina'} nel documento`,
    scopeField: 'Pagina da ingrandire',
    scopeSingle: 'Una sola pagina',
    scopeAll: 'Tutte le pagine',
    pageField: 'Numero di pagina',
    sheetFormatField: 'Formato dei fogli',
    orientationField: 'Orientamento',
    orientationPortrait: 'Verticale',
    orientationLandscape: 'Orizzontale',
    sizingField: 'Dimensione del manifesto',
    sizingScale: 'Per scala',
    sizingGrid: 'Per numero di fogli',
    scaleField: 'Scala',
    scaleHint: 'Dal 100 % al 1000 % della dimensione originale',
    gridColsField: 'Fogli in larghezza',
    gridRowsField: 'Fogli in altezza',
    overlapField: 'Sovrapposizione tra i fogli',
    overlapHint: 'in millimetri, per incollare dopo il taglio',
    marksLabel: 'Crocini di taglio ed etichette',
    marksHint: 'Linee nelle zone di sovrapposizione e lettera-numero nell’angolo di ogni foglio.',
    previewTitle: 'Anteprima dell’assemblaggio',
    planSummary: (cols, rows, sheets) => `Griglia ${cols} × ${rows} — ${sheets} fogli in totale`,
    buildButton: 'Generi il poster',
    busyMessage: 'Suddivisione del Suo manifesto in corso…',
    errorOverlapTooLarge: 'Questa sovrapposizione è troppo grande per il foglio scelto — la riduca.',
    errorEncrypted: 'Questo file è protetto da password e non può essere elaborato.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorGeneric: 'Impossibile generare questo poster. Verifichi che sia un file valido.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'} in the document`,
    scopeField: 'Page to enlarge',
    scopeSingle: 'A single page',
    scopeAll: 'All pages',
    pageField: 'Page number',
    sheetFormatField: 'Sheet format',
    orientationField: 'Orientation',
    orientationPortrait: 'Portrait',
    orientationLandscape: 'Landscape',
    sizingField: 'Poster size',
    sizingScale: 'By scale',
    sizingGrid: 'By number of sheets',
    scaleField: 'Scale',
    scaleHint: '100% to 1000% of the original size',
    gridColsField: 'Sheets across',
    gridRowsField: 'Sheets down',
    overlapField: 'Overlap between sheets',
    overlapHint: 'in millimeters, to glue after cutting',
    marksLabel: 'Cutting marks and labels',
    marksHint: 'Lines in the overlap zones and a letter-number label in the corner of each sheet.',
    previewTitle: 'Assembly preview',
    planSummary: (cols, rows, sheets) => `${cols} × ${rows} grid — ${sheets} sheets in total`,
    buildButton: 'Generate the poster',
    busyMessage: 'Splitting your poster…',
    errorOverlapTooLarge: 'This overlap is too large for the chosen sheet — reduce it.',
    errorEncrypted: 'This file is password-protected and cannot be processed.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorGeneric: 'This poster cannot be generated. Check that the file is valid.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropLabelReplace: 'Reemplazar el PDF',
    fileInfo: (pages) => `${pages} ${pages !== 1 ? 'páginas' : 'página'} en el documento`,
    scopeField: 'Página a ampliar',
    scopeSingle: 'Una sola página',
    scopeAll: 'Todas las páginas',
    pageField: 'Número de página',
    sheetFormatField: 'Formato de las hojas',
    orientationField: 'Orientación',
    orientationPortrait: 'Vertical',
    orientationLandscape: 'Horizontal',
    sizingField: 'Tamaño del póster',
    sizingScale: 'Por escala',
    sizingGrid: 'Por número de hojas',
    scaleField: 'Escala',
    scaleHint: 'Del 100 % al 1000 % del tamaño original',
    gridColsField: 'Hojas a lo ancho',
    gridRowsField: 'Hojas a lo alto',
    overlapField: 'Solape entre hojas',
    overlapHint: 'en milímetros, para pegar después de recortar',
    marksLabel: 'Marcas de corte y etiquetas',
    marksHint: 'Líneas en las zonas de solape y una etiqueta letra-número en la esquina de cada hoja.',
    previewTitle: 'Vista previa del ensamblaje',
    planSummary: (cols, rows, sheets) => `Cuadrícula ${cols} × ${rows} — ${sheets} hojas en total`,
    buildButton: 'Generar el póster',
    busyMessage: 'Dividiendo su póster…',
    errorOverlapTooLarge: 'Este solape es demasiado grande para la hoja elegida — redúzcalo.',
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede procesarse.',
    errorReadFailed: 'No fue posible leer este PDF. Compruebe que se trate de un archivo válido.',
    errorGeneric: 'No fue posible generar este póster. Compruebe que se trate de un archivo válido.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    fileInfo: (pages) => `${pages} ${pages !== 1 ? 'páginas' : 'página'} no documento`,
    scopeField: 'Página a ampliar',
    scopeSingle: 'Uma única página',
    scopeAll: 'Todas as páginas',
    pageField: 'Número da página',
    sheetFormatField: 'Formato das folhas',
    orientationField: 'Orientação',
    orientationPortrait: 'Retrato',
    orientationLandscape: 'Paisagem',
    sizingField: 'Tamanho do pôster',
    sizingScale: 'Por escala',
    sizingGrid: 'Por número de folhas',
    scaleField: 'Escala',
    scaleHint: 'De 100 % a 1000 % do tamanho original',
    gridColsField: 'Folhas na largura',
    gridRowsField: 'Folhas na altura',
    overlapField: 'Sobreposição entre folhas',
    overlapHint: 'em milímetros, para colar depois de recortar',
    marksLabel: 'Marcas de corte e etiquetas',
    marksHint: 'Linhas nas áreas de sobreposição e uma etiqueta letra-número no canto de cada folha.',
    previewTitle: 'Pré-visualização da montagem',
    planSummary: (cols, rows, sheets) => `Grade ${cols} × ${rows} — ${sheets} folhas no total`,
    buildButton: 'Gerar o pôster',
    busyMessage: 'Dividindo o seu pôster…',
    errorOverlapTooLarge: 'Esta sobreposição é grande demais para a folha escolhida — reduza-a.',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser processado.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorGeneric: 'Não foi possível gerar este pôster. Verifique se é um arquivo válido.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    fileInfo: (pages) => `दस्तावेज़ में ${pages} पृष्ठ`,
    scopeField: 'बड़ा करने वाला पृष्ठ',
    scopeSingle: 'सिर्फ़ एक पृष्ठ',
    scopeAll: 'सभी पृष्ठ',
    pageField: 'पृष्ठ संख्या',
    sheetFormatField: 'शीट का आकार',
    orientationField: 'ओरिएंटेशन',
    orientationPortrait: 'पोर्ट्रेट',
    orientationLandscape: 'लैंडस्केप',
    sizingField: 'पोस्टर का आकार',
    sizingScale: 'स्केल से',
    sizingGrid: 'शीट की संख्या से',
    scaleField: 'स्केल',
    scaleHint: 'मूल आकार का 100% से 1000%',
    gridColsField: 'चौड़ाई में शीट',
    gridRowsField: 'ऊँचाई में शीट',
    overlapField: 'शीटों के बीच ओवरलैप',
    overlapHint: 'मिलीमीटर में, काटने के बाद चिपकाने के लिए',
    marksLabel: 'कटाई के निशान और लेबल',
    marksHint: 'ओवरलैप वाले हिस्सों में रेखाएँ और हर शीट के कोने में अक्षर-संख्या।',
    previewTitle: 'जोड़ने का प्रीव्यू',
    planSummary: (cols, rows, sheets) => `ग्रिड ${cols} × ${rows} — कुल ${sheets} शीट`,
    buildButton: 'पोस्टर बनाएँ',
    busyMessage: 'आपका पोस्टर काटा जा रहा है…',
    errorOverlapTooLarge: 'यह ओवरलैप चुनी गई शीट के लिए बहुत बड़ा है — इसे कम करें।',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और प्रोसेस नहीं की जा सकती।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorGeneric: 'यह पोस्टर नहीं बनाया जा सका। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    fileInfo: (pages) => `${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} في المستند`,
    scopeField: 'الصفحة المراد تكبيرها',
    scopeSingle: 'صفحة واحدة فقط',
    scopeAll: 'كل الصفحات',
    pageField: 'رقم الصفحة',
    sheetFormatField: 'مقاس الأوراق',
    orientationField: 'الاتجاه',
    orientationPortrait: 'عمودي',
    orientationLandscape: 'أفقي',
    sizingField: 'حجم الملصق',
    sizingScale: 'حسب المقياس',
    sizingGrid: 'حسب عدد الأوراق',
    scaleField: 'المقياس',
    scaleHint: 'من 100% إلى 1000% من الحجم الأصلي',
    gridColsField: 'الأوراق بالعرض',
    gridRowsField: 'الأوراق بالارتفاع',
    overlapField: 'التداخل بين الأوراق',
    overlapHint: 'بالمليمتر، للصق بعد القص',
    marksLabel: 'علامات القص والملصقات التعريفية',
    marksHint: 'خطوط في مناطق التداخل، ورقم-حرف في زاوية كل ورقة.',
    previewTitle: 'معاينة التجميع',
    planSummary: (cols, rows, sheets) => `شبكة ${cols} × ${rows} — ${formaAr(sheets, 'ورقة واحدة', 'ورقتان', 'أوراق', 'ورقة')} في المجموع`,
    buildButton: 'إنشاء الملصق',
    busyMessage: 'جارٍ تقطيع ملصقك…',
    errorOverlapTooLarge: 'هذا التداخل كبير جدًا بالنسبة إلى الورقة المختارة — قلّله.',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن معالجته.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorGeneric: 'تعذّر إنشاء هذا الملصق. تأكد من أنه ملف صالح.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    fileInfo: (pages) => `เอกสารมี ${pages} หน้า`,
    scopeField: 'หน้าที่ต้องการขยาย',
    scopeSingle: 'หน้าเดียว',
    scopeAll: 'ทุกหน้า',
    pageField: 'เลขหน้า',
    sheetFormatField: 'ขนาดของแผ่นกระดาษ',
    orientationField: 'ทิศทาง',
    orientationPortrait: 'แนวตั้ง',
    orientationLandscape: 'แนวนอน',
    sizingField: 'ขนาดของโปสเตอร์',
    sizingScale: 'ตามอัตราส่วน',
    sizingGrid: 'ตามจำนวนแผ่น',
    scaleField: 'อัตราส่วน',
    scaleHint: '100% ถึง 1000% ของขนาดเดิม',
    gridColsField: 'จำนวนแผ่นตามความกว้าง',
    gridRowsField: 'จำนวนแผ่นตามความสูง',
    overlapField: 'ส่วนเหลื่อมระหว่างแผ่น',
    overlapHint: 'เป็นมิลลิเมตร สำหรับติดกาวหลังตัด',
    marksLabel: 'เครื่องหมายตัดและป้ายกำกับ',
    marksHint: 'เส้นในบริเวณที่เหลื่อมกัน และตัวอักษรกับเลขที่มุมของแต่ละแผ่น',
    previewTitle: 'ตัวอย่างการประกอบ',
    planSummary: (cols, rows, sheets) => `ตาราง ${cols} × ${rows} — รวม ${sheets} แผ่น`,
    buildButton: 'สร้างโปสเตอร์',
    busyMessage: 'กำลังแบ่งโปสเตอร์ของคุณ…',
    errorOverlapTooLarge: 'ส่วนเหลื่อมนี้ใหญ่เกินไปสำหรับกระดาษที่เลือก โปรดลดลง',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและประมวลผลไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorGeneric: 'สร้างโปสเตอร์นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    fileInfo: (pages) => `ドキュメント内：${pages}ページ`,
    scopeField: '拡大するページ',
    scopeSingle: '1ページのみ',
    scopeAll: 'すべてのページ',
    pageField: 'ページ番号',
    sheetFormatField: '用紙サイズ',
    orientationField: '向き',
    orientationPortrait: '縦',
    orientationLandscape: '横',
    sizingField: 'ポスターのサイズ',
    sizingScale: '倍率で指定',
    sizingGrid: '用紙の枚数で指定',
    scaleField: '倍率',
    scaleHint: '元のサイズの100％〜1000％',
    gridColsField: '横方向の枚数',
    gridRowsField: '縦方向の枚数',
    overlapField: '用紙どうしの重なり',
    overlapHint: 'ミリメートル。切り取ってから貼り合わせるための余りです',
    marksLabel: 'トンボと識別ラベル',
    marksHint: '重なり部分に線を引き、各用紙の隅に「文字＋数字」のラベルを付けます。',
    previewTitle: '割り付けのプレビュー',
    planSummary: (cols, rows, sheets) => `${cols} × ${rows}のグリッド — 合計${sheets}枚`,
    buildButton: 'ポスターを作成',
    busyMessage: 'ポスターを分割しています…',
    errorOverlapTooLarge: 'この重なりは、選んだ用紙に対して大きすぎます。小さくしてください。',
    errorEncrypted: 'このファイルはパスワードで保護されているため、処理できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorGeneric: 'このポスターを作成できませんでした。有効なファイルかどうかご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    fileInfo: (pages) => `У документі ${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')}`,
    scopeField: 'Сторінка для збільшення',
    scopeSingle: 'Лише одна сторінка',
    scopeAll: 'Усі сторінки',
    pageField: 'Номер сторінки',
    sheetFormatField: 'Формат аркушів',
    orientationField: 'Орієнтація',
    orientationPortrait: 'Книжкова',
    orientationLandscape: 'Альбомна',
    sizingField: 'Розмір постера',
    sizingScale: 'За масштабом',
    sizingGrid: 'За кількістю аркушів',
    scaleField: 'Масштаб',
    scaleHint: 'Від 100 % до 1000 % початкового розміру',
    gridColsField: 'Аркушів по ширині',
    gridRowsField: 'Аркушів по висоті',
    overlapField: 'Перекриття між аркушами',
    overlapHint: 'у міліметрах, щоб склеювати після обрізання',
    marksLabel: 'Позначки розрізання та мітки',
    marksHint: 'Лінії в ділянках перекриття та мітка «літера-число» в куті кожного аркуша.',
    previewTitle: 'Попередній перегляд складання',
    planSummary: (cols, rows, sheets) => `Сітка ${cols} × ${rows}, усього аркушів: ${sheets}`,
    buildButton: 'Створити постер',
    busyMessage: 'Розділення Вашого постера…',
    errorOverlapTooLarge: 'Це перекриття завелике для обраного аркуша: зменште його.',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна обробити.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorGeneric: 'Не вдалося створити цей постер. Перевірте, чи це дійсний файл.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    fileInfo: (pages) => `문서 ${pages}페이지`,
    scopeField: '확대할 페이지',
    scopeSingle: '한 페이지만',
    scopeAll: '모든 페이지',
    pageField: '페이지 번호',
    sheetFormatField: '용지 크기',
    orientationField: '방향',
    orientationPortrait: '세로',
    orientationLandscape: '가로',
    sizingField: '포스터 크기',
    sizingScale: '배율로',
    sizingGrid: '용지 수로',
    scaleField: '배율',
    scaleHint: '원래 크기의 100 %에서 1000 %까지',
    gridColsField: '가로 용지 수',
    gridRowsField: '세로 용지 수',
    overlapField: '용지 간 겹침',
    overlapHint: '밀리미터 단위이며, 자른 뒤 붙이기 위한 영역입니다',
    marksLabel: '재단선과 라벨',
    marksHint: '겹침 영역에 선이 그려지고, 각 용지 모서리에 문자와 숫자 라벨이 표시됩니다.',
    previewTitle: '조립 미리보기',
    planSummary: (cols, rows, sheets) => `${cols} × ${rows} 격자 — 총 ${sheets}장`,
    buildButton: '포스터 만들기',
    busyMessage: '포스터를 나누는 중…',
    errorOverlapTooLarge: '이 겹침 값은 선택한 용지에 비해 너무 큽니다. 줄여 주세요.',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 처리할 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorGeneric: '이 포스터를 만들 수 없습니다. 올바른 파일인지 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    fileInfo: (pages) => `${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')} в документе`,
    scopeField: 'Страница для увеличения',
    scopeSingle: 'Только одна страница',
    scopeAll: 'Все страницы',
    pageField: 'Номер страницы',
    sheetFormatField: 'Формат листов',
    orientationField: 'Ориентация',
    orientationPortrait: 'Книжная',
    orientationLandscape: 'Альбомная',
    sizingField: 'Размер плаката',
    sizingScale: 'По масштабу',
    sizingGrid: 'По числу листов',
    scaleField: 'Масштаб',
    scaleHint: 'От 100 % до 1000 % исходного размера',
    gridColsField: 'Листов по ширине',
    gridRowsField: 'Листов по высоте',
    overlapField: 'Перекрытие между листами',
    overlapHint: 'в миллиметрах, чтобы склеить после нарезки',
    marksLabel: 'Метки реза и подписи',
    marksHint: 'Линии в зонах перекрытия и буква-номер в углу каждого листа.',
    previewTitle: 'Предварительный просмотр сборки',
    planSummary: (cols, rows, sheets) => `Сетка ${cols} × ${rows} — всего листов: ${sheets}`,
    buildButton: 'Создать плакат',
    busyMessage: 'Нарезка вашего плаката…',
    errorOverlapTooLarge: 'Это перекрытие слишком велико для выбранного листа — уменьшите его.',
    errorEncrypted: 'Этот файл защищён паролем и не может быть обработан.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorGeneric: 'Не удалось создать этот плакат. Убедитесь, что это действительно исправный файл.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    fileInfo: (pages) => `文档共 ${pages} 页`,
    scopeField: '要放大的页面',
    scopeSingle: '仅一页',
    scopeAll: '所有页面',
    pageField: '页码',
    sheetFormatField: '纸张尺寸',
    orientationField: '方向',
    orientationPortrait: '纵向',
    orientationLandscape: '横向',
    sizingField: '海报尺寸',
    sizingScale: '按比例',
    sizingGrid: '按纸张数量',
    scaleField: '比例',
    scaleHint: '为原始大小的 100% 至 1000%',
    gridColsField: '横向的纸张数',
    gridRowsField: '纵向的纸张数',
    overlapField: '纸张之间的重叠',
    overlapHint: '单位为毫米，便于裁切后粘贴',
    marksLabel: '裁切标记和标签',
    marksHint: '在重叠区域画出标线，并在每张纸的角上标注字母加编号。',
    previewTitle: '拼接预览',
    planSummary: (cols, rows, sheets) => `${cols} × ${rows} 的网格——共 ${sheets} 张纸`,
    buildButton: '生成海报',
    busyMessage: '正在切分您的海报…',
    errorOverlapTooLarge: '对于所选的纸张，此重叠太大了——请调小。',
    errorEncrypted: '此文件受密码保护，无法处理。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorGeneric: '无法生成此海报。请确认它是有效的文件。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    fileInfo: (pages) => `${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'} w dokumencie`,
    scopeField: 'Strona do powiększenia',
    scopeSingle: 'Jedna strona',
    scopeAll: 'Wszystkie strony',
    pageField: 'Numer strony',
    sheetFormatField: 'Format arkuszy',
    orientationField: 'Orientacja',
    orientationPortrait: 'Pionowa',
    orientationLandscape: 'Pozioma',
    sizingField: 'Rozmiar plakatu',
    sizingScale: 'Według skali',
    sizingGrid: 'Według liczby arkuszy',
    scaleField: 'Skala',
    scaleHint: 'Od 100% do 1000% oryginalnego rozmiaru',
    gridColsField: 'Arkusze wszerz',
    gridRowsField: 'Arkusze wzdłuż',
    overlapField: 'Zakładka między arkuszami',
    overlapHint: 'w milimetrach, do sklejenia po wycięciu',
    marksLabel: 'Linie cięcia i etykiety',
    marksHint: 'Linie w obszarach zakładki oraz etykieta litera-cyfra w rogu każdego arkusza.',
    previewTitle: 'Podgląd montażu',
    planSummary: (cols, rows, sheets) => `Siatka ${cols} × ${rows} — łącznie ${sheets} arkuszy`,
    buildButton: 'Utwórz plakat',
    busyMessage: 'Dzielenie plakatu…',
    errorOverlapTooLarge: 'Ta zakładka jest zbyt duża dla wybranego arkusza — zmniejsz ją.',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go przetworzyć.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorGeneric: 'Nie udało się utworzyć tego plakatu. Sprawdź, czy to prawidłowy plik.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    fileInfo: (pages) => `belgede ${pages} sayfa`,
    scopeField: 'Büyütülecek sayfa',
    scopeSingle: 'Tek bir sayfa',
    scopeAll: 'Tüm sayfalar',
    pageField: 'Sayfa numarası',
    sheetFormatField: 'Yaprak biçimi',
    orientationField: 'Yönlendirme',
    orientationPortrait: 'Dikey',
    orientationLandscape: 'Yatay',
    sizingField: 'Poster boyutu',
    sizingScale: 'Ölçeğe göre',
    sizingGrid: 'Yaprak sayısına göre',
    scaleField: 'Ölçek',
    scaleHint: 'Orijinal boyutun %100’ünden %1000’ine kadar',
    gridColsField: 'Genişlikte yaprak sayısı',
    gridRowsField: 'Yükseklikte yaprak sayısı',
    overlapField: 'Yapraklar arası bindirme',
    overlapHint: 'milimetre olarak, kesip yapıştırmak için',
    marksLabel: 'Kesim işaretleri ve etiketler',
    marksHint: 'Bindirme alanlarında çizgiler ve her yaprağın köşesinde bir harf-numara etiketi.',
    previewTitle: 'Montaj önizlemesi',
    planSummary: (cols, rows, sheets) => `${cols} × ${rows} ızgara — toplam ${sheets} yaprak`,
    buildButton: 'Posteri oluştur',
    busyMessage: 'Posteriniz bölünüyor…',
    errorOverlapTooLarge: 'Bu bindirme seçilen yaprak için çok büyük — azaltın.',
    errorEncrypted: 'Bu dosya parola korumalı ve işlenemiyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorGeneric: 'Bu poster oluşturulamadı. Geçerli bir dosya olduğundan emin olun.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    fileInfo: (pages) => `${pages} halaman dalam dokumen`,
    scopeField: 'Halaman yang diperbesar',
    scopeSingle: 'Satu halaman saja',
    scopeAll: 'Semua halaman',
    pageField: 'Nomor halaman',
    sheetFormatField: 'Format lembar',
    orientationField: 'Orientasi',
    orientationPortrait: 'Potret',
    orientationLandscape: 'Lanskap',
    sizingField: 'Ukuran poster',
    sizingScale: 'Berdasarkan skala',
    sizingGrid: 'Berdasarkan jumlah lembar',
    scaleField: 'Skala',
    scaleHint: 'Dari 100 % hingga 1000 % dari ukuran asli',
    gridColsField: 'Lembar dalam lebar',
    gridRowsField: 'Lembar dalam tinggi',
    overlapField: 'Tumpang tindih antar lembar',
    overlapHint: 'dalam milimeter, untuk merekatkan setelah dipotong',
    marksLabel: 'Tanda potong dan label',
    marksHint: 'Garis pada area tumpang tindih dan label huruf-angka di sudut setiap lembar.',
    previewTitle: 'Pratinjau penyusunan',
    planSummary: (cols, rows, sheets) => `Kisi ${cols} × ${rows} — total ${sheets} lembar`,
    buildButton: 'Buat poster',
    busyMessage: 'Membagi poster Anda…',
    errorOverlapTooLarge: 'Tumpang tindih ini terlalu besar untuk lembar yang dipilih — kurangi nilainya.',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat diproses.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorGeneric: 'Poster ini tidak dapat dihasilkan. Periksa apakah berkas ini valid.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    fileInfo: (pages) => `${pages} ${pages !== 1 ? 'pagina’s' : 'pagina'} in het document`,
    scopeField: 'Te vergroten pagina',
    scopeSingle: 'Eén enkele pagina',
    scopeAll: 'Alle pagina’s',
    pageField: 'Paginanummer',
    sheetFormatField: 'Formaat van de vellen',
    orientationField: 'Oriëntatie',
    orientationPortrait: 'Staand',
    orientationLandscape: 'Liggend',
    sizingField: 'Postergrootte',
    sizingScale: 'Op schaal',
    sizingGrid: 'Op aantal vellen',
    scaleField: 'Schaal',
    scaleHint: 'Van 100% tot 1000% van de oorspronkelijke grootte',
    gridColsField: 'Vellen in de breedte',
    gridRowsField: 'Vellen in de hoogte',
    overlapField: 'Overlap tussen de vellen',
    overlapHint: 'in millimeter, om na het uitknippen te plakken',
    marksLabel: 'Snijlijnen en labels',
    marksHint: 'Lijnen op de overlapzones en een letter-cijferlabel in de hoek van elk vel.',
    previewTitle: 'Voorbeeld van de montage',
    planSummary: (cols, rows, sheets) => `Raster ${cols} × ${rows} — ${sheets} vellen in totaal`,
    buildButton: 'Poster genereren',
    busyMessage: 'Uw poster wordt opgedeeld…',
    errorOverlapTooLarge: 'Deze overlap is te groot voor het gekozen vel — verklein deze.',
    errorEncrypted: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden verwerkt.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorGeneric: 'Deze poster kan niet worden gegenereerd. Controleer of het een geldig bestand is.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    fileInfo: (pages) => `${pages} trang trong tài liệu`,
    scopeField: 'Trang cần phóng to',
    scopeSingle: 'Một trang duy nhất',
    scopeAll: 'Tất cả các trang',
    pageField: 'Số trang',
    sheetFormatField: 'Khổ giấy',
    orientationField: 'Hướng trang',
    orientationPortrait: 'Dọc',
    orientationLandscape: 'Ngang',
    sizingField: 'Kích thước áp phích',
    sizingScale: 'Theo tỷ lệ',
    sizingGrid: 'Theo số lượng tờ giấy',
    scaleField: 'Tỷ lệ',
    scaleHint: 'Từ 100 % đến 1000 % kích thước gốc',
    gridColsField: 'Số tờ theo chiều ngang',
    gridRowsField: 'Số tờ theo chiều dọc',
    overlapField: 'Phần chồng lấn giữa các tờ',
    overlapHint: 'tính bằng milimét, để dán sau khi cắt',
    marksLabel: 'Dấu cắt và nhãn',
    marksHint: 'Các đường kẻ trong vùng chồng lấn và nhãn chữ-số ở góc mỗi tờ.',
    previewTitle: 'Xem trước cách ghép',
    planSummary: (cols, rows, sheets) => `Lưới ${cols} × ${rows} — tổng cộng ${sheets} tờ`,
    buildButton: 'Tạo áp phích',
    busyMessage: 'Đang cắt áp phích của bạn…',
    errorOverlapTooLarge: 'Phần chồng lấn này quá lớn so với khổ giấy đã chọn — hãy giảm bớt.',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể xử lý.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorGeneric: 'Không thể tạo áp phích này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
  },
}

/** Aperçu schématique de la grille de feuilles, à l'échelle du conteneur (220 px de large). */
function PosterPreview({ plan, t }: { plan: PosterPlan; t: Copy }) {
  const PREVIEW_WIDTH = 220
  const scale = PREVIEW_WIDTH / plan.totalW
  const stepX = (plan.sheetW - plan.overlapPt) * scale
  const stepY = (plan.sheetH - plan.overlapPt) * scale
  const sheetW = plan.sheetW * scale
  const sheetH = plan.sheetH * scale

  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-4">
      <p className="text-xs font-semibold text-ink-700">{t.previewTitle}</p>
      <div
        className="relative"
        style={{ width: plan.totalW * scale, height: plan.totalH * scale }}
      >
        {Array.from({ length: plan.rows }).flatMap((_, row) =>
          Array.from({ length: plan.cols }).map((_, col) => (
            <div
              key={`${row}-${col}`}
              className="absolute flex items-end justify-start border border-gold-500/50 bg-white/70 p-1 text-[9px] font-medium text-ink-500"
              style={{ left: col * stepX, top: row * stepY, width: sheetW, height: sheetH }}
            >
              {sheetLabel(col, row)}
            </div>
          )),
        )}
      </div>
      <p className="text-xs text-ink-500">{t.planSummary(plan.cols, plan.rows, plan.cols * plan.rows)}</p>
    </div>
  )
}

export default function PosterPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [pageSizes, setPageSizes] = useState<{ width: number; height: number }[]>([])
  const [scope, setScope] = useState<'single' | 'all'>('single')
  const [pageNumber, setPageNumber] = useState(1)
  const [sheetFormat, setSheetFormat] = useState<SheetFormat>('A4')
  const [orientation, setOrientation] = useState<Orientation>('portrait')
  const [sizingMode, setSizingMode] = useState<PosterSizingMode>('grid')
  const [scalePercent, setScalePercent] = useState(200)
  const [gridCols, setGridCols] = useState(2)
  const [gridRows, setGridRows] = useState(2)
  const [overlapMm, setOverlapMm] = useState(10)
  const [marks, setMarks] = useState(true)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const addFiles = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    try {
      const doc = await loadPdf(await readFileBytes(f))
      const pages = doc.getPages()
      setPageSizes(pages.map((p) => p.getSize()))
      setPageCount(pages.length)
      setPageNumber(1)
      setFile(f)
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
      )
    }
  }

  const reset = () => {
    setFile(null)
    setPageCount(0)
    setPageSizes([])
    setScope('single')
    setPageNumber(1)
    setSheetFormat('A4')
    setOrientation('portrait')
    setSizingMode('grid')
    setScalePercent(200)
    setGridCols(2)
    setGridRows(2)
    setOverlapMm(10)
    setMarks(true)
    setResult(null)
    setError('')
    setState('idle')
  }

  const onOverlapChange = (e: ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value)
    setOverlapMm(Number.isFinite(n) ? Math.max(0, n) : 0)
  }

  const previewSize = pageSizes[Math.min(Math.max(pageNumber - 1, 0), pageSizes.length - 1)] ??
    pageSizes[0] ?? { width: 595.28, height: 841.89 }

  const plan = computePosterPlan({
    srcWidth: previewSize.width,
    srcHeight: previewSize.height,
    sheetFormat,
    orientation,
    overlapMm,
    mode: sizingMode,
    scalePercent,
    gridCols,
    gridRows,
  })
  const invalidOverlap = plan.overlapPt >= Math.min(plan.sheetW, plan.sheetH)

  const build = async () => {
    if (!file) return
    setState('working')
    setError('')
    try {
      const { PDFDocument, StandardFonts, rgb } = await chargerPdfLib()
      const srcDoc = await loadPdf(await readFileBytes(file))
      const srcPages = srcDoc.getPages()
      const newDoc = await PDFDocument.create()
      const font = marks ? await newDoc.embedFont(StandardFonts.Helvetica) : undefined
      const indices =
        scope === 'all'
          ? srcPages.map((_, i) => i)
          : [Math.min(Math.max(pageNumber - 1, 0), srcPages.length - 1)]

      for (const idx of indices) {
        const srcPage = srcPages[idx]
        const { width: srcW, height: srcH } = srcPage.getSize()
        const embedded = await newDoc.embedPage(srcPage)
        const pagePlan = computePosterPlan({
          srcWidth: srcW,
          srcHeight: srcH,
          sheetFormat,
          orientation,
          overlapMm,
          mode: sizingMode,
          scalePercent,
          gridCols,
          gridRows,
        })
        buildPosterSheets(newDoc, embedded, pagePlan, { marks, font }, rgb)
      }

      setResult(await savePdf(newDoc))
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorGeneric,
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

  if (state === 'done' && result && file) {
    const filename = `poster-${baseName(file.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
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
          onFiles={addFiles}
          label={file ? t.dropLabelReplace : t.dropLabel}
          compact={!!file}
        />

        {error && <ErrorNote message={error} />}

        {file && (
          <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <FileText className="size-4 shrink-0 text-gold-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
              <p className="text-xs text-ink-500">{t.fileInfo(pageCount)}</p>
            </div>
          </div>
        )}

        {file && (
          <div className="flex flex-col">
            {pageCount > 1 && (
              <OptionRow label={t.scopeField}>
                <SegmentedControl
                  value={scope}
                  onChange={setScope}
                  options={[
                    { value: 'single', label: t.scopeSingle },
                    { value: 'all', label: t.scopeAll },
                  ]}
                />
              </OptionRow>
            )}

            {pageCount > 1 && scope === 'single' && (
              <OptionRow label={t.pageField}>
                <NumberField
                  min={1}
                  max={pageCount}
                  value={pageNumber}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setPageNumber(Number.isFinite(n) ? Math.min(pageCount, Math.max(1, n)) : 1)
                  }}
                />
              </OptionRow>
            )}

            <OptionRow label={t.sheetFormatField}>
              <SelectField
                options={[
                  { value: 'A4', label: 'A4' },
                  { value: 'A3', label: 'A3' },
                  { value: 'Letter', label: 'Letter' },
                ]}
                value={sheetFormat}
                onChange={(e) => setSheetFormat(e.target.value as SheetFormat)}
              />
            </OptionRow>

            <OptionRow label={t.orientationField}>
              <SegmentedControl
                value={orientation}
                onChange={setOrientation}
                options={[
                  { value: 'portrait', label: t.orientationPortrait },
                  { value: 'landscape', label: t.orientationLandscape },
                ]}
              />
            </OptionRow>

            <OptionRow label={t.sizingField}>
              <SegmentedControl
                value={sizingMode}
                onChange={setSizingMode}
                options={[
                  { value: 'grid', label: t.sizingGrid },
                  { value: 'scale', label: t.sizingScale },
                ]}
              />
            </OptionRow>

            {sizingMode === 'scale' ? (
              <OptionRow label={t.scaleField} hint={t.scaleHint}>
                <NumberField
                  min={100}
                  max={1000}
                  value={scalePercent}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setScalePercent(Number.isFinite(n) ? Math.min(1000, Math.max(100, n)) : 100)
                  }}
                />
              </OptionRow>
            ) : (
              <>
                <OptionRow label={t.gridColsField}>
                  <NumberField
                    min={1}
                    max={10}
                    value={gridCols}
                    onChange={(e) => {
                      const n = Number(e.target.value)
                      setGridCols(Number.isFinite(n) ? Math.min(10, Math.max(1, n)) : 1)
                    }}
                  />
                </OptionRow>
                <OptionRow label={t.gridRowsField}>
                  <NumberField
                    min={1}
                    max={10}
                    value={gridRows}
                    onChange={(e) => {
                      const n = Number(e.target.value)
                      setGridRows(Number.isFinite(n) ? Math.min(10, Math.max(1, n)) : 1)
                    }}
                  />
                </OptionRow>
              </>
            )}

            <OptionRow label={t.overlapField} hint={t.overlapHint}>
              <NumberField min={0} max={50} value={overlapMm} onChange={onOverlapChange} />
            </OptionRow>

            <OptionRow label={t.marksLabel} hint={t.marksHint}>
              <input
                type="checkbox"
                checked={marks}
                onChange={(e) => setMarks(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>
          </div>
        )}

        {file && invalidOverlap && <ErrorNote message={t.errorOverlapTooLarge} />}

        {file && !invalidOverlap && <PosterPreview plan={plan} t={t} />}

        {file && (
          <Button onClick={build} disabled={invalidOverlap} className="bouton-final self-center">
            {t.buildButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
