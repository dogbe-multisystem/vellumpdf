import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  formatBytes,
  loadPdf,
  readFileBytes,
  savePdf,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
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

const tool = getTool('redimensionner')!

/** 1 mm = 2.8346 points PDF (72 points = 1 pouce). */
const MM_TO_PT = 2.8346

type FormatKey = 'A0' | 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'A6' | 'Letter' | 'Legal'
/** Format cible : un format normalisé, ou « Custom » pour la saisie libre en mm. */
type FormatChoice = FormatKey | 'Custom'
type Mode = 'format' | 'echelle'
/** « auto » (défaut) suit l'orientation de chaque page source ; les deux
 * autres valeurs l'imposent à toutes les pages du document. */
type Orientation = 'auto' | 'portrait' | 'landscape'

/** Dimensions en points, toujours données en orientation portrait. */
const FORMAT_SIZES: Record<FormatKey, { width: number; height: number }> = {
  A0: { width: 2383.94, height: 3370.39 },
  A1: { width: 1683.78, height: 2383.94 },
  A2: { width: 1190.55, height: 1683.78 },
  A3: { width: 841.89, height: 1190.55 },
  A4: { width: 595.28, height: 841.89 },
  A5: { width: 419.53, height: 595.28 },
  A6: { width: 297.64, height: 419.53 },
  Letter: { width: 612, height: 792 },
  Legal: { width: 612, height: 1008 },
}

const FORMAT_KEYS: FormatKey[] = ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal']
const FORMAT_OPTIONS = FORMAT_KEYS.map((k) => ({ value: k as FormatChoice, label: k }))

/** Tolérance en points pour reconnaître un format standard malgré les petits écarts d'arrondi. */
const FORMAT_TOLERANCE = 3

/** Reconnaît un format standard à partir des dimensions d'une page, indépendamment de l'orientation. */
function detectFormat(width: number, height: number): FormatKey | null {
  const w = Math.min(width, height)
  const h = Math.max(width, height)
  for (const key of FORMAT_KEYS) {
    const size = FORMAT_SIZES[key]
    if (
      Math.abs(size.width - w) <= FORMAT_TOLERANCE &&
      Math.abs(size.height - h) <= FORMAT_TOLERANCE
    ) {
      return key
    }
  }
  return null
}

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  fileInfo: (pages: number, formatLabel: string) => string
  orientationPortrait: string
  orientationLandscape: string
  customFormat: (w: number, h: number) => string
  modeField: string
  modeFormat: string
  modeScale: string
  targetFormatField: string
  formatOptions: { value: FormatChoice; label: string }[]
  customWidthField: string
  customHeightField: string
  orientationField: string
  orientationOptions: { value: Orientation; label: string }[]
  orientationHint: string
  scaleField: string
  scaleHint: string
  resizeButton: string
  busyMessage: string
  sizeSummary: (initial: string, final: string) => string
  errorEncrypted: string
  errorReadFailed: string
  errorGeneric: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages > 1 ? 'pages' : 'page'} — format détecté : ${formatLabel}`,
    orientationPortrait: 'portrait',
    orientationLandscape: 'paysage',
    customFormat: (w, h) => `format personnalisé (${w} × ${h} mm)`,
    modeField: 'Mode',
    modeFormat: 'Format cible',
    modeScale: 'Échelle libre',
    targetFormatField: 'Format cible',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Personnalisé' }],
    customWidthField: 'Largeur (mm)',
    customHeightField: 'Hauteur (mm)',
    orientationField: 'Orientation',
    orientationOptions: [
      { value: 'auto', label: 'Comme l’original' },
      { value: 'portrait', label: 'Portrait' },
      { value: 'landscape', label: 'Paysage' },
    ],
    orientationHint:
      '« Comme l’original » conserve l’orientation de chaque page ; Portrait et Paysage l’imposent à toutes les pages.',
    scaleField: 'Échelle',
    scaleHint: '10 % à 400 % de la taille d’origine',
    resizeButton: 'Redimensionner',
    busyMessage: 'Redimensionnement de vos pages…',
    sizeSummary: (initial, final) => `Taille initiale ${initial} → finale ${final}`,
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être redimensionné.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorGeneric:
      'Impossible de redimensionner ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages > 1 ? 'Seiten' : 'Seite'} — erkanntes Format: ${formatLabel}`,
    orientationPortrait: 'Hochformat',
    orientationLandscape: 'Querformat',
    customFormat: (w, h) => `benutzerdefiniertes Format (${w} × ${h} mm)`,
    modeField: 'Modus',
    modeFormat: 'Zielformat',
    modeScale: 'Freier Massstab',
    targetFormatField: 'Zielformat',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Benutzerdefiniert' }],
    customWidthField: 'Breite (mm)',
    customHeightField: 'Höhe (mm)',
    orientationField: 'Ausrichtung',
    orientationOptions: [
      { value: 'auto', label: 'Wie das Original' },
      { value: 'portrait', label: 'Hochformat' },
      { value: 'landscape', label: 'Querformat' },
    ],
    orientationHint:
      '«Wie das Original» behält die Ausrichtung jeder Seite bei; Hochformat und Querformat erzwingen sie für alle Seiten.',
    scaleField: 'Massstab',
    scaleHint: '10 % bis 400 % der Originalgrösse',
    resizeButton: 'Grösse ändern',
    busyMessage: 'Ihre Seiten werden angepasst…',
    sizeSummary: (initial, final) => `Ausgangsgrösse ${initial} → Endgrösse ${final}`,
    errorEncrypted:
      'Diese Datei ist passwortgeschützt und kann nicht in der Grösse geändert werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorGeneric:
      'Dieses PDF kann nicht in der Grösse geändert werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages > 1 ? 'pagine' : 'pagina'} — formato rilevato: ${formatLabel}`,
    orientationPortrait: 'verticale',
    orientationLandscape: 'orizzontale',
    customFormat: (w, h) => `formato personalizzato (${w} × ${h} mm)`,
    modeField: 'Modalità',
    modeFormat: 'Formato di destinazione',
    modeScale: 'Scala libera',
    targetFormatField: 'Formato di destinazione',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Personalizzato' }],
    customWidthField: 'Larghezza (mm)',
    customHeightField: 'Altezza (mm)',
    orientationField: 'Orientamento',
    orientationOptions: [
      { value: 'auto', label: 'Come l’originale' },
      { value: 'portrait', label: 'Verticale' },
      { value: 'landscape', label: 'Orizzontale' },
    ],
    orientationHint:
      '«Come l’originale» mantiene l’orientamento di ogni pagina; Verticale e Orizzontale lo impongono a tutte le pagine.',
    scaleField: 'Scala',
    scaleHint: 'Dal 10 % al 400 % della dimensione originale',
    resizeButton: 'Ridimensioni',
    busyMessage: 'Ridimensionamento delle Sue pagine in corso…',
    sizeSummary: (initial, final) => `Dimensione iniziale ${initial} → finale ${final}`,
    errorEncrypted: 'Questo file è protetto da password e non può essere ridimensionato.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorGeneric: 'Impossibile ridimensionare questo PDF. Verifichi che sia un file valido.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages > 1 ? 'pages' : 'page'} — detected format: ${formatLabel}`,
    orientationPortrait: 'portrait',
    orientationLandscape: 'landscape',
    customFormat: (w, h) => `custom format (${w} × ${h} mm)`,
    modeField: 'Mode',
    modeFormat: 'Target format',
    modeScale: 'Free scale',
    targetFormatField: 'Target format',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Custom' }],
    customWidthField: 'Width (mm)',
    customHeightField: 'Height (mm)',
    orientationField: 'Orientation',
    orientationOptions: [
      { value: 'auto', label: 'Same as original' },
      { value: 'portrait', label: 'Portrait' },
      { value: 'landscape', label: 'Landscape' },
    ],
    orientationHint:
      '“Same as original” keeps each page’s own orientation; Portrait and Landscape force it on every page.',
    scaleField: 'Scale',
    scaleHint: '10% to 400% of the original size',
    resizeButton: 'Resize',
    busyMessage: 'Resizing your pages…',
    sizeSummary: (initial, final) => `Initial size ${initial} → final ${final}`,
    errorEncrypted: 'This file is password-protected and cannot be resized.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorGeneric: 'This PDF cannot be resized. Check that it is a valid file.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropLabelReplace: 'Sustituir el PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages !== 1 ? 'páginas' : 'página'} — formato detectado: ${formatLabel}`,
    orientationPortrait: 'vertical',
    orientationLandscape: 'horizontal',
    customFormat: (w, h) => `formato personalizado (${w} × ${h} mm)`,
    modeField: 'Modo',
    modeFormat: 'Formato de destino',
    modeScale: 'Escala libre',
    targetFormatField: 'Formato de destino',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Personalizado' }],
    customWidthField: 'Ancho (mm)',
    customHeightField: 'Alto (mm)',
    orientationField: 'Orientación',
    orientationOptions: [
      { value: 'auto', label: 'Como el original' },
      { value: 'portrait', label: 'Vertical' },
      { value: 'landscape', label: 'Horizontal' },
    ],
    orientationHint:
      '«Como el original» conserva la orientación de cada página; Vertical y Horizontal la imponen a todas las páginas.',
    scaleField: 'Escala',
    scaleHint: 'Del 10 % al 400 % del tamaño original',
    resizeButton: 'Redimensionar',
    busyMessage: 'Redimensionando sus páginas…',
    sizeSummary: (initial, final) => `Tamaño inicial ${initial} → final ${final}`,
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede redimensionarse.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trata de un archivo válido.',
    errorGeneric:
      'No se puede redimensionar este PDF. Compruebe que se trata de un archivo válido.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages !== 1 ? 'páginas' : 'página'} — formato detectado: ${formatLabel}`,
    orientationPortrait: 'retrato',
    orientationLandscape: 'paisagem',
    customFormat: (w, h) => `formato personalizado (${w} × ${h} mm)`,
    modeField: 'Modo',
    modeFormat: 'Formato de destino',
    modeScale: 'Escala livre',
    targetFormatField: 'Formato de destino',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Personalizado' }],
    customWidthField: 'Largura (mm)',
    customHeightField: 'Altura (mm)',
    orientationField: 'Orientação',
    orientationOptions: [
      { value: 'auto', label: 'Como o original' },
      { value: 'portrait', label: 'Retrato' },
      { value: 'landscape', label: 'Paisagem' },
    ],
    orientationHint:
      '«Como o original» mantém a orientação de cada página; Retrato e Paisagem a impõem a todas as páginas.',
    scaleField: 'Escala',
    scaleHint: 'De 10 % a 400 % do tamanho original',
    resizeButton: 'Redimensionar',
    busyMessage: 'Redimensionando as suas páginas…',
    sizeSummary: (initial, final) => `Tamanho inicial ${initial} → final ${final}`,
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser redimensionado.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorGeneric: 'Não foi possível redimensionar este PDF. Verifique se é um arquivo válido.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    fileInfo: (pages, formatLabel) =>
      `${pages} पृष्ठ — पहचाना गया आकार: ${formatLabel}`,
    orientationPortrait: 'पोर्ट्रेट',
    orientationLandscape: 'लैंडस्केप',
    customFormat: (w, h) => `कस्टम आकार (${w} × ${h} मिमी)`,
    modeField: 'तरीका',
    modeFormat: 'लक्ष्य आकार',
    modeScale: 'मनचाहा स्केल',
    targetFormatField: 'लक्ष्य आकार',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'कस्टम' }],
    customWidthField: 'चौड़ाई (मिमी)',
    customHeightField: 'ऊँचाई (मिमी)',
    orientationField: 'ओरिएंटेशन',
    orientationOptions: [
      { value: 'auto', label: 'मूल जैसा' },
      { value: 'portrait', label: 'पोर्ट्रेट' },
      { value: 'landscape', label: 'लैंडस्केप' },
    ],
    orientationHint:
      '“मूल जैसा” हर पृष्ठ का ओरिएंटेशन बनाए रखता है; पोर्ट्रेट और लैंडस्केप उसे सभी पृष्ठों पर थोप देते हैं।',
    scaleField: 'स्केल',
    scaleHint: 'मूल आकार का 10% से 400%',
    resizeButton: 'आकार बदलें',
    busyMessage: 'आपके पृष्ठों का आकार बदला जा रहा है…',
    sizeSummary: (initial, final) => `शुरुआती आकार ${initial} → अंतिम ${final}`,
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और इसका आकार बदला नहीं जा सकता।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorGeneric:
      'इस PDF का आकार बदला नहीं जा सका। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    fileInfo: (pages, formatLabel) =>
      `${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} — المقاس المكتشف: ${formatLabel}`,
    orientationPortrait: 'عمودي',
    orientationLandscape: 'أفقي',
    customFormat: (w, h) => `مقاس مخصّص (${w} × ${h} مم)`,
    modeField: 'الوضع',
    modeFormat: 'المقاس المستهدف',
    modeScale: 'مقياس حر',
    targetFormatField: 'المقاس المستهدف',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'مخصّص' }],
    customWidthField: 'العرض (مم)',
    customHeightField: 'الارتفاع (مم)',
    orientationField: 'الاتجاه',
    orientationOptions: [
      { value: 'auto', label: 'مثل الأصل' },
      { value: 'portrait', label: 'عمودي' },
      { value: 'landscape', label: 'أفقي' },
    ],
    orientationHint:
      '«مثل الأصل» يحافظ على اتجاه كل صفحة؛ أما «عمودي» و«أفقي» فيفرضانه على كل الصفحات.',
    scaleField: 'المقياس',
    scaleHint: 'من 10% إلى 400% من الحجم الأصلي',
    resizeButton: 'تغيير الحجم',
    busyMessage: 'جارٍ تغيير حجم صفحاتك…',
    sizeSummary: (initial, final) => `الحجم الأولي ${initial} ← النهائي ${final}`,
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن تغيير حجمه.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorGeneric:
      'تعذّر تغيير حجم ملف PDF هذا. تأكد من أنه ملف صالح.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} หน้า — ขนาดที่ตรวจพบ: ${formatLabel}`,
    orientationPortrait: 'แนวตั้ง',
    orientationLandscape: 'แนวนอน',
    customFormat: (w, h) => `ขนาดกำหนดเอง (${w} × ${h} มม.)`,
    modeField: 'โหมด',
    modeFormat: 'ขนาดเป้าหมาย',
    modeScale: 'อัตราส่วนอิสระ',
    targetFormatField: 'ขนาดเป้าหมาย',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'กำหนดเอง' }],
    customWidthField: 'ความกว้าง (มม.)',
    customHeightField: 'ความสูง (มม.)',
    orientationField: 'ทิศทาง',
    orientationOptions: [
      { value: 'auto', label: 'ตามต้นฉบับ' },
      { value: 'portrait', label: 'แนวตั้ง' },
      { value: 'landscape', label: 'แนวนอน' },
    ],
    orientationHint:
      '“ตามต้นฉบับ” คงทิศทางของแต่ละหน้า ส่วนแนวตั้งและแนวนอนจะบังคับใช้กับทุกหน้า',
    scaleField: 'อัตราส่วน',
    scaleHint: '10% ถึง 400% ของขนาดเดิม',
    resizeButton: 'ปรับขนาด',
    busyMessage: 'กำลังปรับขนาดหน้าของคุณ…',
    sizeSummary: (initial, final) => `ขนาดเดิม ${initial} → ขนาดใหม่ ${final}`,
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและปรับขนาดไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorGeneric:
      'ปรับขนาด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    fileInfo: (pages, formatLabel) =>
      `${pages}ページ — 検出された用紙サイズ：${formatLabel}`,
    orientationPortrait: '縦',
    orientationLandscape: '横',
    customFormat: (w, h) => `カスタムサイズ（${w} × ${h} mm）`,
    modeField: 'モード',
    modeFormat: '用紙サイズを指定',
    modeScale: '倍率を指定',
    targetFormatField: '変更後の用紙サイズ',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'カスタム' }],
    customWidthField: '幅（mm）',
    customHeightField: '高さ（mm）',
    orientationField: '向き',
    orientationOptions: [
      { value: 'auto', label: '元のまま' },
      { value: 'portrait', label: '縦' },
      { value: 'landscape', label: '横' },
    ],
    orientationHint:
      '「元のまま」は各ページの向きを保ちます。「縦」と「横」は、すべてのページに指定します。',
    scaleField: '倍率',
    scaleHint: '元のサイズの10％〜400％',
    resizeButton: 'サイズを変更',
    busyMessage: 'ページのサイズを変更しています…',
    sizeSummary: (initial, final) => `元のサイズ ${initial} → 変更後 ${final}`,
    errorEncrypted: 'このファイルはパスワードで保護されているため、サイズを変更できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorGeneric: 'このPDFのサイズを変更できませんでした。有効なファイルかどうかご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')} — виявлений формат: ${formatLabel}`,
    orientationPortrait: 'книжкова',
    orientationLandscape: 'альбомна',
    customFormat: (w, h) => `довільний формат (${w} × ${h} мм)`,
    modeField: 'Режим',
    modeFormat: 'Цільовий формат',
    modeScale: 'Вільний масштаб',
    targetFormatField: 'Цільовий формат',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Довільний' }],
    customWidthField: 'Ширина (мм)',
    customHeightField: 'Висота (мм)',
    orientationField: 'Орієнтація',
    orientationOptions: [
      { value: 'auto', label: 'Як в оригіналі' },
      { value: 'portrait', label: 'Книжкова' },
      { value: 'landscape', label: 'Альбомна' },
    ],
    orientationHint:
      '«Як в оригіналі» зберігає орієнтацію кожної сторінки; «Книжкова» й «Альбомна» накладають її на всі сторінки.',
    scaleField: 'Масштаб',
    scaleHint: 'Від 10 % до 400 % початкового розміру',
    resizeButton: 'Змінити розмір',
    busyMessage: 'Зміна розміру Ваших сторінок…',
    sizeSummary: (initial, final) => `Початковий розмір ${initial} → остаточний ${final}`,
    errorEncrypted: 'Цей файл захищено паролем, і його розмір не можна змінити.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorGeneric: 'Не вдалося змінити розмір цього PDF. Перевірте, чи це дійсний файл.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    fileInfo: (pages, formatLabel) =>
      `${pages}페이지 — 감지된 크기: ${formatLabel}`,
    orientationPortrait: '세로',
    orientationLandscape: '가로',
    customFormat: (w, h) => `사용자 지정 크기(${w} × ${h} mm)`,
    modeField: '모드',
    modeFormat: '목표 크기',
    modeScale: '자유 배율',
    targetFormatField: '목표 크기',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: '사용자 지정' }],
    customWidthField: '가로(mm)',
    customHeightField: '세로(mm)',
    orientationField: '방향',
    orientationOptions: [
      { value: 'auto', label: '원본과 동일' },
      { value: 'portrait', label: '세로' },
      { value: 'landscape', label: '가로' },
    ],
    orientationHint:
      '「원본과 동일」은 각 페이지의 방향을 유지하고, 세로와 가로는 모든 페이지에 그 방향을 적용합니다.',
    scaleField: '배율',
    scaleHint: '원래 크기의 10 %에서 400 %까지',
    resizeButton: '크기 조정',
    busyMessage: '페이지 크기를 조정하는 중…',
    sizeSummary: (initial, final) => `원래 용량 ${initial} → 변경 후 ${final}`,
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 크기를 조정할 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorGeneric: '이 PDF의 크기를 조정할 수 없습니다. 올바른 파일인지 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')} — определённый формат: ${formatLabel}`,
    orientationPortrait: 'книжная',
    orientationLandscape: 'альбомная',
    customFormat: (w, h) => `свой формат (${w} × ${h} мм)`,
    modeField: 'Режим',
    modeFormat: 'Целевой формат',
    modeScale: 'Свободный масштаб',
    targetFormatField: 'Целевой формат',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Свой' }],
    customWidthField: 'Ширина (мм)',
    customHeightField: 'Высота (мм)',
    orientationField: 'Ориентация',
    orientationOptions: [
      { value: 'auto', label: 'Как в оригинале' },
      { value: 'portrait', label: 'Книжная' },
      { value: 'landscape', label: 'Альбомная' },
    ],
    orientationHint:
      '«Как в оригинале» сохраняет ориентацию каждой страницы; «Книжная» и «Альбомная» задают её для всех страниц.',
    scaleField: 'Масштаб',
    scaleHint: 'От 10 % до 400 % исходного размера',
    resizeButton: 'Изменить размер',
    busyMessage: 'Изменение размера ваших страниц…',
    sizeSummary: (initial, final) => `Исходный размер ${initial} → итоговый ${final}`,
    errorEncrypted: 'Этот файл защищён паролем, и его размер нельзя изменить.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorGeneric:
      'Не удалось изменить размер этого PDF. Убедитесь, что это действительно исправный файл.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} 页——检测到的尺寸：${formatLabel}`,
    orientationPortrait: '纵向',
    orientationLandscape: '横向',
    customFormat: (w, h) => `自定义尺寸（${w} × ${h} mm）`,
    modeField: '模式',
    modeFormat: '目标尺寸',
    modeScale: '自由比例',
    targetFormatField: '目标尺寸',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: '自定义' }],
    customWidthField: '宽度（mm）',
    customHeightField: '高度（mm）',
    orientationField: '方向',
    orientationOptions: [
      { value: 'auto', label: '与原件一致' },
      { value: 'portrait', label: '纵向' },
      { value: 'landscape', label: '横向' },
    ],
    orientationHint:
      '“与原件一致”会保留每一页的方向；选择“纵向”或“横向”，则会把它强制应用到所有页面。',
    scaleField: '比例',
    scaleHint: '为原始大小的 10% 至 400%',
    resizeButton: '调整尺寸',
    busyMessage: '正在调整您的页面尺寸…',
    sizeSummary: (initial, final) => `原始大小 ${initial} → 调整后 ${final}`,
    errorEncrypted: '此文件受密码保护，无法调整尺寸。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorGeneric:
      '无法调整此 PDF 的尺寸。请确认它是有效的文件。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'} — wykryty format: ${formatLabel}`,
    orientationPortrait: 'pionowa',
    orientationLandscape: 'pozioma',
    customFormat: (w, h) => `format niestandardowy (${w} × ${h} mm)`,
    modeField: 'Tryb',
    modeFormat: 'Format docelowy',
    modeScale: 'Dowolna skala',
    targetFormatField: 'Format docelowy',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Niestandardowy' }],
    customWidthField: 'Szerokość (mm)',
    customHeightField: 'Wysokość (mm)',
    orientationField: 'Orientacja',
    orientationOptions: [
      { value: 'auto', label: 'Jak w oryginale' },
      { value: 'portrait', label: 'Pionowa' },
      { value: 'landscape', label: 'Pozioma' },
    ],
    orientationHint:
      '„Jak w oryginale” zachowuje orientację każdej strony; Pionowa i Pozioma narzucają ją wszystkim stronom.',
    scaleField: 'Skala',
    scaleHint: 'Od 10% do 400% oryginalnego rozmiaru',
    resizeButton: 'Zmień rozmiar',
    busyMessage: 'Zmienianie rozmiaru stron…',
    sizeSummary: (initial, final) => `Rozmiar początkowy ${initial} → końcowy ${final}`,
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można zmienić jego rozmiaru.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorGeneric: 'Nie udało się zmienić rozmiaru tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    fileInfo: (pages, formatLabel) =>
      `${pages} sayfa — tespit edilen biçim: ${formatLabel}`,
    orientationPortrait: 'dikey',
    orientationLandscape: 'yatay',
    customFormat: (w, h) => `özel biçim (${w} × ${h} mm)`,
    modeField: 'Mod',
    modeFormat: 'Hedef biçim',
    modeScale: 'Serbest ölçek',
    targetFormatField: 'Hedef biçim',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Özel' }],
    customWidthField: 'Genişlik (mm)',
    customHeightField: 'Yükseklik (mm)',
    orientationField: 'Yönlendirme',
    orientationOptions: [
      { value: 'auto', label: 'Orijinal gibi' },
      { value: 'portrait', label: 'Dikey' },
      { value: 'landscape', label: 'Yatay' },
    ],
    orientationHint:
      '«Orijinal gibi» her sayfanın yönünü korur; Dikey ve Yatay bunu tüm sayfalara uygular.',
    scaleField: 'Ölçek',
    scaleHint: 'Orijinal boyutun %10’undan %400’üne kadar',
    resizeButton: 'Yeniden boyutlandır',
    busyMessage: 'Sayfalarınız yeniden boyutlandırılıyor…',
    sizeSummary: (initial, final) => `Başlangıç boyutu ${initial} → son ${final}`,
    errorEncrypted: 'Bu dosya parola korumalı ve yeniden boyutlandırılamıyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorGeneric: 'Bu PDF yeniden boyutlandırılamadı. Geçerli bir dosya olduğundan emin olun.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} halaman — format terdeteksi: ${formatLabel}`,
    orientationPortrait: 'potret',
    orientationLandscape: 'lanskap',
    customFormat: (w, h) => `format kustom (${w} × ${h} mm)`,
    modeField: 'Mode',
    modeFormat: 'Format target',
    modeScale: 'Skala bebas',
    targetFormatField: 'Format target',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Kustom' }],
    customWidthField: 'Lebar (mm)',
    customHeightField: 'Tinggi (mm)',
    orientationField: 'Orientasi',
    orientationOptions: [
      { value: 'auto', label: 'Seperti aslinya' },
      { value: 'portrait', label: 'Potret' },
      { value: 'landscape', label: 'Lanskap' },
    ],
    orientationHint:
      '«Seperti aslinya» mempertahankan orientasi setiap halaman; Potret dan Lanskap memaksakannya pada semua halaman.',
    scaleField: 'Skala',
    scaleHint: 'Dari 10 % hingga 400 % dari ukuran asli',
    resizeButton: 'Ubah ukuran',
    busyMessage: 'Mengubah ukuran halaman Anda…',
    sizeSummary: (initial, final) => `Ukuran awal ${initial} → akhir ${final}`,
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat diubah ukurannya.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorGeneric: 'PDF ini tidak dapat diubah ukurannya. Periksa apakah berkas ini valid.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    fileInfo: (pages, formatLabel) =>
      `${pages} ${pages !== 1 ? "pagina's" : 'pagina'} — gedetecteerd formaat: ${formatLabel}`,
    orientationPortrait: 'staand',
    orientationLandscape: 'liggend',
    customFormat: (w, h) => `aangepast formaat (${w} × ${h} mm)`,
    modeField: 'Modus',
    modeFormat: 'Doelformaat',
    modeScale: 'Vrije schaal',
    targetFormatField: 'Doelformaat',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Aangepast' }],
    customWidthField: 'Breedte (mm)',
    customHeightField: 'Hoogte (mm)',
    orientationField: 'Oriëntatie',
    orientationOptions: [
      { value: 'auto', label: 'Zoals origineel' },
      { value: 'portrait', label: 'Staand' },
      { value: 'landscape', label: 'Liggend' },
    ],
    orientationHint:
      '‘Zoals origineel’ behoudt de oriëntatie van elke pagina; Staand en Liggend leggen die op aan alle pagina’s.',
    scaleField: 'Schaal',
    scaleHint: '10% tot 400% van de oorspronkelijke grootte',
    resizeButton: 'Formaat wijzigen',
    busyMessage: 'Uw pagina’s worden aangepast…',
    sizeSummary: (initial, final) => `Oorspronkelijke grootte ${initial} → definitief ${final}`,
    errorEncrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet van formaat worden veranderd.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorGeneric: 'Deze PDF kan niet van formaat worden veranderd. Controleer of het een geldig bestand is.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    fileInfo: (pages, formatLabel) =>
      `${pages} trang — định dạng phát hiện được: ${formatLabel}`,
    orientationPortrait: 'dọc',
    orientationLandscape: 'ngang',
    customFormat: (w, h) => `khổ tùy chỉnh (${w} × ${h} mm)`,
    modeField: 'Chế độ',
    modeFormat: 'Khổ đích',
    modeScale: 'Tỷ lệ tự do',
    targetFormatField: 'Khổ đích',
    formatOptions: [...FORMAT_OPTIONS, { value: 'Custom', label: 'Tùy chỉnh' }],
    customWidthField: 'Chiều rộng (mm)',
    customHeightField: 'Chiều cao (mm)',
    orientationField: 'Hướng trang',
    orientationOptions: [
      { value: 'auto', label: 'Như bản gốc' },
      { value: 'portrait', label: 'Dọc' },
      { value: 'landscape', label: 'Ngang' },
    ],
    orientationHint:
      '«Như bản gốc» giữ nguyên hướng của từng trang; Dọc và Ngang áp dụng cho mọi trang.',
    scaleField: 'Tỷ lệ',
    scaleHint: 'Từ 10 % đến 400 % kích thước gốc',
    resizeButton: 'Đổi kích thước',
    busyMessage: 'Đang đổi kích thước các trang của bạn…',
    sizeSummary: (initial, final) => `Kích thước ban đầu ${initial} → cuối cùng ${final}`,
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể đổi kích thước.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorGeneric:
      'Không thể đổi kích thước tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
  },
}

/** Libellé du format détecté pour une page, avec repli sur un format personnalisé en mm. */
function formatLabel(width: number, height: number, t: Copy): string {
  const key = detectFormat(width, height)
  const orientation = width > height ? t.orientationLandscape : t.orientationPortrait
  if (key) return `${key} ${orientation}`
  return t.customFormat(Math.round(width / MM_TO_PT), Math.round(height / MM_TO_PT))
}

export default function ResizePdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [detectedLabel, setDetectedLabel] = useState('')
  const [mode, setMode] = useState<Mode>('format')
  const [targetFormat, setTargetFormat] = useState<FormatChoice>('A4')
  const [customWidthMm, setCustomWidthMm] = useState(210)
  const [customHeightMm, setCustomHeightMm] = useState(297)
  const [orientation, setOrientation] = useState<Orientation>('auto')
  const [scalePercent, setScalePercent] = useState(100)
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
      const first = pages[0]
      setDetectedLabel(first ? formatLabel(first.getSize().width, first.getSize().height, t) : '')
      setPageCount(pages.length)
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
    setDetectedLabel('')
    setMode('format')
    setTargetFormat('A4')
    setCustomWidthMm(210)
    setCustomHeightMm(297)
    setOrientation('auto')
    setScalePercent(100)
    setResult(null)
    setError('')
    setState('idle')
  }

  const invalidScale = mode === 'echelle' && (!Number.isFinite(scalePercent) || scalePercent <= 0)
  const invalidCustom =
    mode === 'format' &&
    targetFormat === 'Custom' &&
    (!Number.isFinite(customWidthMm) ||
      customWidthMm <= 0 ||
      !Number.isFinite(customHeightMm) ||
      customHeightMm <= 0)

  const resize = async () => {
    if (!file) return
    setState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const doc = await loadPdf(await readFileBytes(file))
      const newDoc = await PDFDocument.create()

      for (const page of doc.getPages()) {
        const { width: srcW, height: srcH } = page.getSize()
        const embedded = await newDoc.embedPage(page)

        let targetW: number
        let targetH: number
        if (mode === 'echelle') {
          const factor = scalePercent / 100
          targetW = srcW * factor
          targetH = srcH * factor
        } else {
          const base =
            targetFormat === 'Custom'
              ? {
                  width: customWidthMm * MM_TO_PT,
                  height: customHeightMm * MM_TO_PT,
                }
              : FORMAT_SIZES[targetFormat]
          // « Comme l'original » (par défaut, comportement inchangé) : l'orientation
          // de la page source dicte celle de la page cible. Portrait/Paysage
          // l'imposent à la place, pour toutes les pages du document.
          const landscape = orientation === 'auto' ? srcW > srcH : orientation === 'landscape'
          // Un format « Personnalisé » laissé sur « Comme l'original » garde la
          // largeur et la hauteur saisies telles quelles : qui tape 300 × 100 mm
          // veut une bande horizontale, pas une page retournée selon la source.
          if (targetFormat === 'Custom' && orientation === 'auto') {
            targetW = base.width
            targetH = base.height
          } else {
            targetW = landscape
              ? Math.max(base.width, base.height)
              : Math.min(base.width, base.height)
            targetH = landscape
              ? Math.min(base.width, base.height)
              : Math.max(base.width, base.height)
          }
        }

        // Mise à l'échelle uniforme (jamais d'étirement), puis centrage sur la
        // nouvelle page : la plus petite des deux échelles possibles dicte le
        // résultat pour que le contenu tienne toujours dans la page cible.
        const scale = Math.min(targetW / srcW, targetH / srcH)
        const drawW = srcW * scale
        const drawH = srcH * scale
        const newPage = newDoc.addPage([targetW, targetH])
        newPage.drawPage(embedded, {
          x: (targetW - drawW) / 2,
          y: (targetH - drawH) / 2,
          xScale: scale,
          yScale: scale,
        })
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
    const filename = `redimensionne-${baseName(file.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <p className="text-sm text-vellum-300">
              {t.sizeSummary(formatBytes(file.size), formatBytes(result.byteLength))}
            </p>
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
              <p className="text-xs text-ink-500">{t.fileInfo(pageCount, detectedLabel)}</p>
            </div>
          </div>
        )}

        {file && (
          <div className="flex flex-col">
            <OptionRow label={t.modeField}>
              <SegmentedControl
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'format', label: t.modeFormat },
                  { value: 'echelle', label: t.modeScale },
                ]}
              />
            </OptionRow>

            {mode === 'format' ? (
              <>
                <OptionRow label={t.targetFormatField}>
                  <SelectField
                    options={t.formatOptions}
                    value={targetFormat}
                    onChange={(e) => setTargetFormat(e.target.value as FormatChoice)}
                  />
                </OptionRow>

                {targetFormat === 'Custom' && (
                  <>
                    <OptionRow label={t.customWidthField}>
                      <NumberField
                        min={1}
                        value={customWidthMm}
                        onChange={(e) => {
                          const n = Number(e.target.value)
                          setCustomWidthMm(Number.isFinite(n) ? Math.max(1, n) : 1)
                        }}
                      />
                    </OptionRow>
                    <OptionRow label={t.customHeightField}>
                      <NumberField
                        min={1}
                        value={customHeightMm}
                        onChange={(e) => {
                          const n = Number(e.target.value)
                          setCustomHeightMm(Number.isFinite(n) ? Math.max(1, n) : 1)
                        }}
                      />
                    </OptionRow>
                  </>
                )}

                <OptionRow label={t.orientationField} hint={t.orientationHint}>
                  <SegmentedControl
                    value={orientation}
                    onChange={setOrientation}
                    options={t.orientationOptions}
                  />
                </OptionRow>
              </>
            ) : (
              <OptionRow label={t.scaleField} hint={t.scaleHint}>
                <NumberField
                  min={10}
                  max={400}
                  value={scalePercent}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setScalePercent(Number.isFinite(n) ? Math.min(400, Math.max(10, n)) : 10)
                  }}
                />
              </OptionRow>
            )}
          </div>
        )}

        {file && (
          <Button onClick={resize} disabled={invalidScale || invalidCustom} className="bouton-final self-center">
            {t.resizeButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
