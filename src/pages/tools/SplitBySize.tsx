import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { PDFDocument } from 'pdf-lib'
import { FileText, Slice } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { downloadBlob, formatBytes, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import { chargerPdfLib, chargerJszip } from '../../lib/bibliotheques'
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

const tool = getTool('diviser-par-taille')!

const PRESETS_MO = [5, 10, 20, 25]
const DEFAULT_MO = 10

const UNIT_LABEL: Record<Lang, string> = { fr: 'Mo', de: 'MB', it: 'MB', en: 'MB', es: 'MB', pt: 'MB', hi: 'MB', ar: 'م.ب', th: 'MB', ja: 'MB', uk: 'МБ', ko: 'MB', ru: 'МБ', zh: 'MB', pl: 'MB', tr: 'MB', id: 'MB', nl: 'MB', vi: 'MB' }

interface Loaded {
  file: File
  pageCount: number
}

interface ChunkInfo {
  index: number
  filename: string
  pageStart: number
  pageEnd: number
  size: number
}

interface SplitResult {
  blob: Blob
  filename: string
  chunks: ChunkInfo[]
  oversizedPages: number[]
}

interface Copy {
  dropLabel: string
  fileMeta: (size: string, pageCount: number) => string
  maxSizeField: string
  maxSizeHint: string
  splitButton: string
  busyMessage: string
  errorEncrypted: string
  errorReadFailed: string
  errorSplitFailed: string
  recapTitle: string
  chunkLine: (index: number, pageStart: number, pageEnd: number, size: string) => string
  chunkLineSingle: (index: number, page: number, size: string) => string
  oversizedWarning: (pages: string) => string
  documentsCreated: (n: number) => string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    maxSizeField: 'Taille maximale par morceau',
    maxSizeHint:
      'La taille est mesurée sur le fichier réellement exporté, pas estimée à l’avance.',
    splitButton: 'Diviser par taille',
    busyMessage: 'Découpage de votre document…',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être divisé.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier PDF valide.',
    errorSplitFailed: 'Impossible de diviser ce PDF. Réessayez.',
    recapTitle: 'Récapitulatif',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Partie ${index} : pages ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Partie ${index} : page ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Ces pages dépassent la limite à elles seules, même isolées : ${pages}.`,
    documentsCreated: (n) => `${n} morceau${n > 1 ? 'x' : ''} créé${n > 1 ? 's' : ''}`,
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} Seite${pageCount > 1 ? 'n' : ''}`,
    maxSizeField: 'Maximale Grösse pro Teil',
    maxSizeHint: 'Die Grösse wird am tatsächlich exportierten Teil gemessen, nicht vorab geschätzt.',
    splitButton: 'Nach Grösse teilen',
    busyMessage: 'Ihr Dokument wird aufgeteilt…',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht geteilt werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich tatsächlich um ein gültiges PDF handelt.',
    errorSplitFailed: 'Dieses PDF kann nicht geteilt werden. Versuchen Sie es erneut.',
    recapTitle: 'Zusammenfassung',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Teil ${index}: Seiten ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Teil ${index}: Seite ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Diese Seiten überschreiten das Limit bereits einzeln: ${pages}.`,
    documentsCreated: (n) => `${n} Teil${n > 1 ? 'e' : ''} erstellt`,
  },
  it: {
    dropLabel: 'Trascini qui il PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagin${pageCount > 1 ? 'e' : 'a'}`,
    maxSizeField: 'Dimensione massima per parte',
    maxSizeHint: 'La dimensione è misurata sul file effettivamente esportato, non stimata in anticipo.',
    splitButton: 'Dividi per dimensione',
    busyMessage: 'Suddivisione del Suo documento in corso…',
    errorEncrypted: 'Questo file è protetto da password e non può essere diviso.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file PDF valido.',
    errorSplitFailed: 'Impossibile dividere questo PDF. Riprovi.',
    recapTitle: 'Riepilogo',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Parte ${index}: pagine ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Parte ${index}: pagina ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Queste pagine superano da sole il limite indicato: ${pages}.`,
    documentsCreated: (n) => `${n} part${n > 1 ? 'i create' : 'e creata'}`,
  },
  en: {
    dropLabel: 'Drop your PDF here',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    maxSizeField: 'Maximum size per chunk',
    maxSizeHint: 'The size is measured on the file actually exported, not estimated in advance.',
    splitButton: 'Split by size',
    busyMessage: 'Splitting your document…',
    errorEncrypted: 'This file is password-protected and cannot be split.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid PDF file.',
    errorSplitFailed: 'This PDF cannot be split. Try again.',
    recapTitle: 'Summary',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Part ${index}: pages ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Part ${index}: page ${page} — ${size}`,
    oversizedWarning: (pages) => `These pages exceed the limit on their own: ${pages}.`,
    documentsCreated: (n) => `${n} chunk${n > 1 ? 's' : ''} created`,
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    maxSizeField: 'Tamaño máximo por parte',
    maxSizeHint:
      'El tamaño se mide sobre el archivo realmente exportado, no se estima de antemano.',
    splitButton: 'Dividir por tamaño',
    busyMessage: 'Dividiendo su documento…',
    errorEncrypted: 'Este archivo está protegido con contraseña y no se puede dividir.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trate de un archivo PDF válido.',
    errorSplitFailed: 'No se puede dividir este PDF. Vuelva a intentarlo.',
    recapTitle: 'Resumen',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Parte ${index}: páginas ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Parte ${index}: página ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Estas páginas superan el límite por sí solas, incluso aisladas: ${pages}.`,
    documentsCreated: (n) => `${n} parte${n !== 1 ? 's' : ''} creada${n !== 1 ? 's' : ''}`,
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    maxSizeField: 'Tamanho máximo por parte',
    maxSizeHint:
      'O tamanho é medido no arquivo realmente exportado, não estimado de antemão.',
    splitButton: 'Dividir por tamanho',
    busyMessage: 'Dividindo o seu documento…',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser dividido.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo PDF válido.',
    errorSplitFailed: 'Não foi possível dividir este PDF. Tente novamente.',
    recapTitle: 'Resumo',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Parte ${index}: páginas ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Parte ${index}: página ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Estas páginas excedem o limite sozinhas, mesmo isoladas: ${pages}.`,
    documentsCreated: (n) => `${n} ${n !== 1 ? 'partes criadas' : 'parte criada'}`,
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} पृष्ठ`,
    maxSizeField: 'हर टुकड़े का अधिकतम आकार',
    maxSizeHint:
      'आकार पहले से अनुमान लगाकर नहीं, असल में एक्सपोर्ट की गई फ़ाइल पर नापा जाता है।',
    splitButton: 'आकार के अनुसार विभाजित करें',
    busyMessage: 'आपका दस्तावेज़ काटा जा रहा है…',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और विभाजित नहीं की जा सकती।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF फ़ाइल है।',
    errorSplitFailed: 'यह PDF विभाजित नहीं की जा सकी। फिर से कोशिश करें।',
    recapTitle: 'सारांश',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `भाग ${index}: पृष्ठ ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `भाग ${index}: पृष्ठ ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `ये पृष्ठ अकेले ही सीमा से बड़े हैं, अलग करने पर भी: ${pages}।`,
    documentsCreated: (n) => (n === 1 ? '1 टुकड़ा बना' : `${n} टुकड़े बने`),
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    fileMeta: (size, pageCount) => `${size} — ${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    maxSizeField: 'الحجم الأقصى لكل جزء',
    maxSizeHint:
      'يُقاس الحجم على الملف المصدَّر فعليًا، ولا يُقدَّر مسبقًا.',
    splitButton: 'التقسيم حسب الحجم',
    busyMessage: 'جارٍ تقسيم مستندك…',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن تقسيمه.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف PDF صالح.',
    errorSplitFailed: 'تعذّر تقسيم ملف PDF هذا. أعد المحاولة.',
    recapTitle: 'الملخص',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `الجزء ${index}: الصفحات ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `الجزء ${index}: الصفحة ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `هذه الصفحات تتجاوز الحد بمفردها، حتى لو عُزلت: ${pages}.`,
    documentsCreated: (n) => `تم إنشاء ${formaAr(n, 'جزء واحد', 'جزأين', 'أجزاء', 'جزءًا')}`,
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} หน้า`,
    maxSizeField: 'ขนาดสูงสุดต่อส่วน',
    maxSizeHint:
      'ขนาดวัดจากไฟล์ที่ส่งออกจริง ไม่ใช่การประมาณล่วงหน้า',
    splitButton: 'แยกตามขนาด',
    busyMessage: 'กำลังแบ่งเอกสารของคุณ…',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและแยกไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ PDF ที่ถูกต้อง',
    errorSplitFailed: 'แยก PDF นี้ไม่ได้ โปรดลองอีกครั้ง',
    recapTitle: 'สรุป',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `ส่วนที่ ${index}: หน้า ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `ส่วนที่ ${index}: หน้า ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `หน้าเหล่านี้เกินขีดจำกัดด้วยตัวเอง แม้แยกเดี่ยว: ${pages}`,
    documentsCreated: (n) => `สร้าง ${n} ส่วน`,
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}ページ`,
    maxSizeField: '1パートあたりの最大サイズ',
    maxSizeHint:
      'サイズは、実際に書き出されたファイルで測定されます。事前の見積もりではありません。',
    splitButton: 'サイズで分割',
    busyMessage: 'ドキュメントを分割しています…',
    errorEncrypted: 'このファイルはパスワードで保護されているため、分割できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なPDFファイルかどうかご確認ください。',
    errorSplitFailed: 'このPDFを分割できませんでした。もう一度お試しください。',
    recapTitle: '概要',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `パート${index}：${pageStart}〜${pageEnd}ページ — ${size}`,
    chunkLineSingle: (index, page, size) => `パート${index}：${page}ページ — ${size}`,
    oversizedWarning: (pages) =>
      `次のページは、1ページだけでも上限を超えています：${pages}。`,
    documentsCreated: (n) => `作成されたパート：${n}件`,
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')}`,
    maxSizeField: 'Максимальний розмір частини',
    maxSizeHint:
      'Розмір вимірюється на фактично експортованому файлі, а не оцінюється заздалегідь.',
    splitButton: 'Розділити за розміром',
    busyMessage: 'Розділення документа…',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна розділити.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний PDF-файл.',
    errorSplitFailed: 'Не вдалося розділити цей PDF. Спробуйте ще раз.',
    recapTitle: 'Підсумок',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Частина ${index}: сторінки ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Частина ${index}: сторінка ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Ці сторінки перевищують ліміт самі по собі, навіть окремо: ${pages}.`,
    documentsCreated: (n) => `Створено частин: ${n}`,
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}페이지`,
    maxSizeField: '부분당 최대 용량',
    maxSizeHint:
      '용량은 미리 추정하는 것이 아니라 실제로 내보낸 파일에서 측정합니다.',
    splitButton: '용량별로 나누기',
    busyMessage: '문서를 나누는 중…',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 나눌 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 PDF 파일인지 확인해 주세요.',
    errorSplitFailed: '이 PDF를 나눌 수 없습니다. 다시 시도해 주세요.',
    recapTitle: '요약',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `${index}번째 부분: ${pageStart}~${pageEnd}페이지 — ${size}`,
    chunkLineSingle: (index, page, size) => `${index}번째 부분: ${page}페이지 — ${size}`,
    oversizedWarning: (pages) =>
      `다음 페이지는 한 페이지만으로도 제한을 초과합니다: ${pages}.`,
    documentsCreated: (n) => `만들어진 부분 ${n}개`,
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')}`,
    maxSizeField: 'Максимальный размер одной части',
    maxSizeHint:
      'Размер измеряется на реально экспортированном файле, а не оценивается заранее.',
    splitButton: 'Разделить по размеру',
    busyMessage: 'Разрезание вашего документа…',
    errorEncrypted: 'Этот файл защищён паролем и не может быть разделён.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл PDF.',
    errorSplitFailed: 'Не удалось разделить этот PDF. Повторите попытку.',
    recapTitle: 'Сводка',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Часть ${index}: страницы ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Часть ${index}: страница ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Эти страницы превышают лимит сами по себе, даже по отдельности: ${pages}.`,
    documentsCreated: (n) => `Создано частей: ${n}`,
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    fileMeta: (size, pageCount) => `${size}——${pageCount} 页`,
    maxSizeField: '每个部分的最大大小',
    maxSizeHint:
      '大小是按实际导出的文件来测量的，而不是事先估算的。',
    splitButton: '按大小拆分',
    busyMessage: '正在拆分您的文档…',
    errorEncrypted: '此文件受密码保护，无法拆分。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的 PDF 文件。',
    errorSplitFailed: '无法拆分此 PDF。请重试。',
    recapTitle: '汇总',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `第 ${index} 部分：第 ${pageStart}–${pageEnd} 页——${size}`,
    chunkLineSingle: (index, page, size) => `第 ${index} 部分：第 ${page} 页——${size}`,
    oversizedWarning: (pages) =>
      `这些页面即使单独成件，也超出了限制：${pages}。`,
    documentsCreated: (n) => `已创建 ${n} 个部分`,
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'}`,
    maxSizeField: 'Maksymalny rozmiar części',
    maxSizeHint:
      'Rozmiar jest mierzony na faktycznie wyeksportowanym pliku, a nie szacowany z góry.',
    splitButton: 'Podziel według rozmiaru',
    busyMessage: 'Dzielenie dokumentu…',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go podzielić.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik PDF.',
    errorSplitFailed: 'Nie udało się podzielić tego pliku PDF. Spróbuj ponownie.',
    recapTitle: 'Podsumowanie',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Część ${index}: strony ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Część ${index}: strona ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Te strony same przekraczają limit, nawet pojedynczo: ${pages}.`,
    documentsCreated: (n) => (n === 1 ? `${n} część utworzona` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} części utworzone` : `${n} części utworzonych`),
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} sayfa`,
    maxSizeField: 'Parça başına azami boyut',
    maxSizeHint:
      'Boyut, önceden tahmin edilmez, gerçekten dışa aktarılan dosyada ölçülür.',
    splitButton: 'Boyuta göre böl',
    busyMessage: 'Belgeniz bölünüyor…',
    errorEncrypted: 'Bu dosya parola korumalı ve bölünemiyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir PDF dosyası olduğundan emin olun.',
    errorSplitFailed: 'Bu PDF bölünemedi. Lütfen tekrar deneyin.',
    recapTitle: 'Özet',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `${index}. parça: sayfa ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `${index}. parça: sayfa ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Bu sayfalar tek başlarına bile sınırı aşıyor: ${pages}.`,
    documentsCreated: (n) => `${n} parça oluşturuldu`,
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} halaman`,
    maxSizeField: 'Ukuran maksimum per bagian',
    maxSizeHint:
      'Ukuran diukur dari berkas yang benar-benar diekspor, bukan diperkirakan sebelumnya.',
    splitButton: 'Bagi berdasarkan ukuran',
    busyMessage: 'Membagi dokumen Anda…',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat dibagi.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini PDF yang valid.',
    errorSplitFailed: 'PDF ini tidak dapat dibagi. Coba lagi.',
    recapTitle: 'Ringkasan',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Bagian ${index}: halaman ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Bagian ${index}: halaman ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Halaman ini melebihi batas dengan sendirinya, bahkan sendirian: ${pages}.`,
    documentsCreated: (n) => `${n} bagian dibuat`,
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagina${pageCount !== 1 ? "'s" : ''}`,
    maxSizeField: 'Maximale grootte per deel',
    maxSizeHint:
      'De grootte wordt gemeten aan het daadwerkelijk geëxporteerde bestand, niet vooraf geschat.',
    splitButton: 'Splitsen op grootte',
    busyMessage: 'Uw document wordt gesplitst…',
    errorEncrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden gesplitst.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig PDF-bestand is.',
    errorSplitFailed: 'Deze PDF kan niet worden gesplitst. Probeer het opnieuw.',
    recapTitle: 'Overzicht',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Deel ${index}: pagina's ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Deel ${index}: pagina ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Deze pagina's overschrijden de limiet al op zichzelf, zelfs afzonderlijk: ${pages}.`,
    documentsCreated: (n) => `${n} deel${n !== 1 ? 'en' : ''} aangemaakt`,
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} trang`,
    maxSizeField: 'Kích thước tối đa mỗi phần',
    maxSizeHint:
      'Kích thước được đo trên tệp thực sự xuất ra, không phải ước tính trước.',
    splitButton: 'Chia theo kích thước',
    busyMessage: 'Đang chia tài liệu của bạn…',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể chia.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorSplitFailed: 'Không thể chia tệp PDF này. Hãy thử lại.',
    recapTitle: 'Tóm tắt',
    chunkLine: (index, pageStart, pageEnd, size) =>
      `Phần ${index}: trang ${pageStart}–${pageEnd} — ${size}`,
    chunkLineSingle: (index, page, size) => `Phần ${index}: trang ${page} — ${size}`,
    oversizedWarning: (pages) =>
      `Những trang này tự thân đã vượt quá giới hạn, dù đứng riêng lẻ: ${pages}.`,
    documentsCreated: (n) => `Đã tạo ${n} phần`,
  },
}

/** Sauvegarde les pages [start, end) de `src` en un PDF autonome, pour en mesurer le poids réel. */
async function buildChunkBytes(src: PDFDocument, start: number, end: number): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const out = await PDFDocument.create()
  const indices = Array.from({ length: end - start }, (_, i) => start + i)
  const pages = await out.copyPages(src, indices)
  pages.forEach((p) => out.addPage(p))
  return savePdf(out)
}

/**
 * Découpe glouton avec mesure par dichotomie : pour chaque morceau, cherche par
 * recherche binaire le plus grand nombre de pages consécutives dont le PDF
 * sauvegardé tient sous `maxBytes`, plutôt que de sauvegarder après chaque
 * page ajoutée. Une page isolée qui dépasse déjà seule la limite forme son
 * propre morceau et rejoint la liste d'avertissement.
 */
async function splitBySize(
  src: PDFDocument,
  pageCount: number,
  maxBytes: number,
): Promise<{ chunks: { start: number; end: number; bytes: Uint8Array }[]; oversizedPages: number[] }> {
  const chunks: { start: number; end: number; bytes: Uint8Array }[] = []
  const oversizedPages: number[] = []
  let cursor = 0

  while (cursor < pageCount) {
    const singleBytes = await buildChunkBytes(src, cursor, cursor + 1)
    if (singleBytes.byteLength > maxBytes) {
      oversizedPages.push(cursor)
      chunks.push({ start: cursor, end: cursor + 1, bytes: singleBytes })
      cursor += 1
      continue
    }

    let lo = 2
    let hi = pageCount - cursor
    let best = 1
    let bestBytes = singleBytes
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2)
      const data = await buildChunkBytes(src, cursor, cursor + mid)
      if (data.byteLength <= maxBytes) {
        best = mid
        bestBytes = data
        lo = mid + 1
      } else {
        hi = mid - 1
      }
    }

    chunks.push({ start: cursor, end: cursor + best, bytes: bestBytes })
    cursor += best
  }

  return { chunks, oversizedPages }
}

export default function SplitBySize() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [maxSizeMo, setMaxSizeMo] = useState(DEFAULT_MO)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<SplitResult | null>(null)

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
    setMaxSizeMo(DEFAULT_MO)
    setResult(null)
    setError('')
    setState('idle')
  }

  const split = async () => {
    if (!loaded) return
    setState('working')
    setError('')
    try {
      const bytes = await readFileBytes(loaded.file)
      const src = await loadPdf(bytes)
      const maxBytes = Math.max(1, maxSizeMo) * 1024 * 1024

      const { chunks, oversizedPages } = await splitBySize(src, loaded.pageCount, maxBytes)

      const JSZip = await chargerJszip()
      const zip = new JSZip()
      const chunkInfos: ChunkInfo[] = chunks.map((c, i) => {
        const filename = `partie-${String(i + 1).padStart(2, '0')}.pdf`
        zip.file(filename, c.bytes.slice())
        return {
          index: i + 1,
          filename,
          pageStart: c.start + 1,
          pageEnd: c.end,
          size: c.bytes.byteLength,
        }
      })
      const blob = await zip.generateAsync({ type: 'blob' })

      setResult({
        blob,
        filename: 'vellumpdf-division-taille.zip',
        chunks: chunkInfos,
        oversizedPages: oversizedPages.map((i) => i + 1),
      })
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
          extra={
            <div className="flex flex-col items-center gap-3 text-left">
              <p className="text-sm text-vellum-300">{t.documentsCreated(result.chunks.length)}</p>
              <ul className="flex flex-col gap-1">
                {result.chunks.map((c) => (
                  <li key={c.index} className="text-xs text-vellum-300">
                    {c.pageStart === c.pageEnd
                      ? t.chunkLineSingle(c.index, c.pageStart, formatBytes(c.size, lang))
                      : t.chunkLine(c.index, c.pageStart, c.pageEnd, formatBytes(c.size, lang))}
                  </li>
                ))}
              </ul>
              {result.oversizedPages.length > 0 && (
                <p className="max-w-sm text-center text-xs text-gold-300">
                  {t.oversizedWarning(result.oversizedPages.join(', '))}
                </p>
              )}
            </div>
          }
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
                <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
                <p className="text-xs text-ink-500">
                  {t.fileMeta(formatBytes(loaded.file.size, lang), loaded.pageCount)}
                </p>
              </div>
            </div>

            <OptionRow label={t.maxSizeField} hint={t.maxSizeHint}>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <SegmentedControl
                  value={String(maxSizeMo)}
                  onChange={(v) => setMaxSizeMo(Number(v))}
                  options={PRESETS_MO.map((n) => ({
                    value: String(n),
                    label: `${n} ${UNIT_LABEL[lang]}`,
                  }))}
                />
                <NumberField
                  min={1}
                  value={maxSizeMo}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setMaxSizeMo(Number.isFinite(n) && n > 0 ? n : DEFAULT_MO)
                  }}
                />
              </div>
            </OptionRow>

            <Button onClick={split} className="bouton-final self-center">
              <Slice className="size-4" />
              {t.splitButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
