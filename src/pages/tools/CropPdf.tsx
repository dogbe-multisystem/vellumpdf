import { useRef, useState } from 'react'
import type { ChangeEvent, PointerEvent as ReactPointerEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  formatBytes,
  openPdfJsDoc,
  parsePageRanges,
  readFileBytes,
  renderPageToCanvas,
  closePdfJsDoc,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, NumberField, ResultPanel, TextField } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('rogner')!

/** 1 mm = 2.8346 points PDF. */
const MM_TO_PT = 2.8346

interface Margins {
  top: number
  bottom: number
  left: number
  right: number
}

const ZERO_MARGINS: Margins = { top: 0, bottom: 0, left: 0, right: 0 }
const MARGIN_ERROR = 'MARGES_INVALIDES'

interface Copy {
  busyDefault: string
  busyPreview: string
  busyCrop: string
  dropLabel: string
  dropLabelReplace: string
  previewAlt: string
  marginsToRemove: string
  marginTop: string
  marginBottom: string
  marginLeft: string
  marginRight: string
  marginsExceedInline: string
  cropButton: string
  errorPreviewFailed: string
  errorMarginsExceed: string
  errorEncrypted: string
  errorGeneric: string
  pagesLabel: string
  pagesHint: string
  pagesPlaceholder: string
  drawHint: string
  autoButton: string
  autoHint: string
  errorNoPages: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    busyDefault: 'Traitement en cours…',
    busyPreview: 'Génération de l’aperçu…',
    busyCrop: 'Rognage de vos pages…',
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    previewAlt: 'Aperçu de la première page',
    marginsToRemove: 'Marges à retirer',
    marginTop: 'Haut (mm)',
    marginBottom: 'Bas (mm)',
    marginLeft: 'Gauche (mm)',
    marginRight: 'Droite (mm)',
    marginsExceedInline: 'Ces marges dépassent la taille de la page — réduisez-les.',
    cropButton: 'Rogner le PDF',
    errorPreviewFailed:
      'Impossible de lire ce PDF pour l’aperçu. Vérifiez qu’il s’agit bien d’un fichier valide et non protégé.',
    errorMarginsExceed:
      'Ces marges dépassent les dimensions d’au moins une page. Réduisez-les et réessayez.',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être rogné.',
    errorGeneric: 'Impossible de rogner ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    pagesLabel: 'Pages à rogner',
    pagesHint: 'Vide = toutes les pages. Exemple : 1-3, 5',
    pagesPlaceholder: 'Toutes les pages',
    drawHint: 'Vous pouvez aussi tracer la zone à garder directement sur l’aperçu.',
    autoButton: 'Détecter les marges blanches',
    autoHint: 'D’après les dix premières pages, en laissant 2 mm autour du contenu.',
    errorNoPages: 'Aucune page ne correspond à cette plage.',
  },
  de: {
    busyDefault: 'Verarbeitung läuft…',
    busyPreview: 'Vorschau wird erstellt…',
    busyCrop: 'Ihre Seiten werden zugeschnitten…',
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    previewAlt: 'Vorschau der ersten Seite',
    marginsToRemove: 'Zu entfernende Ränder',
    marginTop: 'Oben (mm)',
    marginBottom: 'Unten (mm)',
    marginLeft: 'Links (mm)',
    marginRight: 'Rechts (mm)',
    marginsExceedInline: 'Diese Ränder überschreiten die Seitengrösse — verringern Sie sie.',
    cropButton: 'PDF zuschneiden',
    errorPreviewFailed:
      'Dieses PDF kann für die Vorschau nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige, ungeschützte Datei handelt.',
    errorMarginsExceed:
      'Diese Ränder überschreiten die Abmessungen mindestens einer Seite. Verringern Sie sie und versuchen Sie es erneut.',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht zugeschnitten werden.',
    errorGeneric:
      'Dieses PDF kann nicht zugeschnitten werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
    pagesLabel: 'Zu beschneidende Seiten',
    pagesHint: 'Leer = alle Seiten. Beispiel: 1-3, 5',
    pagesPlaceholder: 'Alle Seiten',
    drawHint: 'Sie können den zu behaltenden Bereich auch direkt in der Vorschau aufziehen.',
    autoButton: 'Weisse Ränder erkennen',
    autoHint: 'Anhand der ersten zehn Seiten, mit 2 mm Abstand um den Inhalt.',
    errorNoPages: 'Keine Seite entspricht diesem Bereich.',
  },
  it: {
    busyDefault: 'Elaborazione in corso…',
    busyPreview: 'Generazione dell’anteprima…',
    busyCrop: 'Ritaglio delle Sue pagine in corso…',
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    previewAlt: 'Anteprima della prima pagina',
    marginsToRemove: 'Margini da rimuovere',
    marginTop: 'Alto (mm)',
    marginBottom: 'Basso (mm)',
    marginLeft: 'Sinistra (mm)',
    marginRight: 'Destra (mm)',
    marginsExceedInline: 'Questi margini superano le dimensioni della pagina — li riduca.',
    cropButton: 'Ritaglia il PDF',
    errorPreviewFailed:
      'Impossibile leggere questo PDF per generare l’anteprima. Verifichi che sia un file valido e non protetto.',
    errorMarginsExceed:
      'Questi margini superano le dimensioni di almeno una pagina. Li riduca e riprovi.',
    errorEncrypted: 'Questo file è protetto da password e non può essere ritagliato.',
    errorGeneric: 'Impossibile ritagliare questo PDF. Verifichi che sia un file valido.',
    pagesLabel: 'Pagine da ritagliare',
    pagesHint: 'Vuoto = tutte le pagine. Esempio: 1-3, 5',
    pagesPlaceholder: 'Tutte le pagine',
    drawHint: 'Può anche tracciare la zona da tenere direttamente sull’anteprima.',
    autoButton: 'Rilevare i margini bianchi',
    autoHint: 'In base alle prime dieci pagine, lasciando 2 mm attorno al contenuto.',
    errorNoPages: 'Nessuna pagina corrisponde a questo intervallo.',
  },
  en: {
    busyDefault: 'Processing…',
    busyPreview: 'Generating the preview…',
    busyCrop: 'Cropping your pages…',
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    previewAlt: 'Preview of the first page',
    marginsToRemove: 'Margins to remove',
    marginTop: 'Top (mm)',
    marginBottom: 'Bottom (mm)',
    marginLeft: 'Left (mm)',
    marginRight: 'Right (mm)',
    marginsExceedInline: 'These margins exceed the page size — reduce them.',
    cropButton: 'Crop the PDF',
    errorPreviewFailed:
      'This PDF cannot be read to generate a preview. Check that it is a valid, unprotected file.',
    errorMarginsExceed:
      'These margins exceed the dimensions of at least one page. Reduce them and try again.',
    errorEncrypted: 'This file is password-protected and cannot be cropped.',
    errorGeneric: 'This PDF cannot be cropped. Check that it is a valid file.',
    pagesLabel: 'Pages to crop',
    pagesHint: 'Empty = all pages. Example: 1-3, 5',
    pagesPlaceholder: 'All pages',
    drawHint: 'You can also draw the area to keep straight on the preview.',
    autoButton: 'Detect white margins',
    autoHint: 'Based on the first ten pages, leaving 2 mm around the content.',
    errorNoPages: 'No page matches this range.',
  },
  es: {
    busyDefault: 'Procesando…',
    busyPreview: 'Generando la vista previa…',
    busyCrop: 'Recortando sus páginas…',
    dropLabel: 'Suelte su PDF aquí',
    dropLabelReplace: 'Reemplazar el PDF',
    previewAlt: 'Vista previa de la primera página',
    marginsToRemove: 'Márgenes a eliminar',
    marginTop: 'Superior (mm)',
    marginBottom: 'Inferior (mm)',
    marginLeft: 'Izquierda (mm)',
    marginRight: 'Derecha (mm)',
    marginsExceedInline: 'Estos márgenes superan el tamaño de la página: redúzcalos.',
    cropButton: 'Recortar el PDF',
    errorPreviewFailed:
      'No se puede leer este PDF para generar la vista previa. Compruebe que se trate de un archivo válido y sin protección.',
    errorMarginsExceed:
      'Estos márgenes superan las dimensiones de al menos una página. Redúzcalos y vuelva a intentarlo.',
    errorEncrypted: 'Este archivo está protegido con contraseña y no se puede recortar.',
    errorGeneric: 'No se puede recortar este PDF. Compruebe que se trate de un archivo válido.',
    pagesLabel: 'Páginas que recortar',
    pagesHint: 'Vacío = todas las páginas. Ejemplo: 1-3, 5',
    pagesPlaceholder: 'Todas las páginas',
    drawHint: 'También puede trazar la zona que desea conservar directamente en la vista previa.',
    autoButton: 'Detectar los márgenes blancos',
    autoHint: 'A partir de las diez primeras páginas, dejando 2 mm alrededor del contenido.',
    errorNoPages: 'Ninguna página corresponde a este intervalo.',
  },
  pt: {
    busyDefault: 'Processando…',
    busyPreview: 'Gerando a pré-visualização…',
    busyCrop: 'Cortando as suas páginas…',
    dropLabel: 'Solte o seu PDF aqui',
    dropLabelReplace: 'Substituir o PDF',
    previewAlt: 'Pré-visualização da primeira página',
    marginsToRemove: 'Margens a remover',
    marginTop: 'Superior (mm)',
    marginBottom: 'Inferior (mm)',
    marginLeft: 'Esquerda (mm)',
    marginRight: 'Direita (mm)',
    marginsExceedInline: 'Estas margens excedem o tamanho da página: reduza-as.',
    cropButton: 'Cortar o PDF',
    errorPreviewFailed:
      'Não foi possível ler este PDF para gerar a pré-visualização. Verifique se é um arquivo válido e sem proteção.',
    errorMarginsExceed:
      'Estas margens excedem as dimensões de pelo menos uma página. Reduza-as e tente novamente.',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser cortado.',
    errorGeneric: 'Não foi possível cortar este PDF. Verifique se é um arquivo válido.',
    pagesLabel: 'Páginas a recortar',
    pagesHint: 'Vazio = todas as páginas. Exemplo: 1-3, 5',
    pagesPlaceholder: 'Todas as páginas',
    drawHint: 'Você também pode traçar a área a manter direto na pré-visualização.',
    autoButton: 'Detectar as margens brancas',
    autoHint: 'Com base nas dez primeiras páginas, deixando 2 mm em volta do conteúdo.',
    errorNoPages: 'Nenhuma página corresponde a este intervalo.',
  },
  hi: {
    busyDefault: 'प्रोसेसिंग जारी है…',
    busyPreview: 'प्रीव्यू बन रहा है…',
    busyCrop: 'आपके पृष्ठ क्रॉप हो रहे हैं…',
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    previewAlt: 'पहले पृष्ठ का प्रीव्यू',
    marginsToRemove: 'हटाने वाले हाशिये',
    marginTop: 'ऊपर (मिमी)',
    marginBottom: 'नीचे (मिमी)',
    marginLeft: 'बाएँ (मिमी)',
    marginRight: 'दाएँ (मिमी)',
    marginsExceedInline: 'ये हाशिये पृष्ठ के आकार से ज़्यादा हैं — इन्हें कम करें।',
    cropButton: 'PDF क्रॉप करें',
    errorPreviewFailed:
      'प्रीव्यू के लिए यह PDF पढ़ी नहीं जा सकी। जाँच लें कि फ़ाइल मान्य है और पासवर्ड से सुरक्षित नहीं है।',
    errorMarginsExceed:
      'ये हाशिये कम से कम एक पृष्ठ के आकार से ज़्यादा हैं। इन्हें कम करके फिर से कोशिश करें।',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और क्रॉप नहीं की जा सकती।',
    errorGeneric: 'यह PDF क्रॉप नहीं की जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    pagesLabel: 'क्रॉप करने वाले पृष्ठ',
    pagesHint: 'खाली = सभी पृष्ठ। उदाहरण: 1-3, 5',
    pagesPlaceholder: 'सभी पृष्ठ',
    drawHint: 'आप रखने वाला हिस्सा सीधे प्रीव्यू पर भी खींचकर चुन सकते हैं।',
    autoButton: 'सफ़ेद हाशिये पहचानें',
    autoHint: 'पहले दस पृष्ठों के आधार पर, सामग्री के चारों ओर 2 मिमी छोड़कर।',
    errorNoPages: 'इस सीमा से कोई पृष्ठ मेल नहीं खाता।',
  },
  ar: {
    busyDefault: 'المعالجة جارية…',
    busyPreview: 'جارٍ إنشاء المعاينة…',
    busyCrop: 'جارٍ قص هوامش صفحاتك…',
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    previewAlt: 'معاينة الصفحة الأولى',
    marginsToRemove: 'الهوامش المراد إزالتها',
    marginTop: 'أعلى (مم)',
    marginBottom: 'أسفل (مم)',
    marginLeft: 'يسار (مم)',
    marginRight: 'يمين (مم)',
    marginsExceedInline: 'تتجاوز هذه الهوامش حجم الصفحة — قلّلها.',
    cropButton: 'قص هوامش PDF',
    errorPreviewFailed:
      'تعذّرت قراءة ملف PDF هذا للمعاينة. تأكد من أنه ملف صالح وغير محمي.',
    errorMarginsExceed:
      'تتجاوز هذه الهوامش أبعاد صفحة واحدة على الأقل. قلّلها وأعد المحاولة.',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن قص هوامشه.',
    errorGeneric: 'تعذّر قص هوامش ملف PDF هذا. تأكد من أنه ملف صالح.',
    pagesLabel: 'الصفحات المراد قص هوامشها',
    pagesHint: 'فارغ = كل الصفحات. مثال: 1-3, 5',
    pagesPlaceholder: 'كل الصفحات',
    drawHint: 'يمكنك أيضًا رسم المنطقة المراد الاحتفاظ بها مباشرة على المعاينة.',
    autoButton: 'اكتشاف الهوامش البيضاء',
    autoHint: 'بناءً على الصفحات العشر الأولى، مع ترك 2 مم حول المحتوى.',
    errorNoPages: 'لا توجد صفحة تطابق هذا النطاق.',
  },
  th: {
    busyDefault: 'กำลังประมวลผล…',
    busyPreview: 'กำลังสร้างตัวอย่าง…',
    busyCrop: 'กำลังตัดขอบหน้าของคุณ…',
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    previewAlt: 'ตัวอย่างหน้าแรก',
    marginsToRemove: 'ขอบที่ต้องการตัด',
    marginTop: 'บน (มม.)',
    marginBottom: 'ล่าง (มม.)',
    marginLeft: 'ซ้าย (มม.)',
    marginRight: 'ขวา (มม.)',
    marginsExceedInline: 'ขอบเหล่านี้เกินขนาดของหน้า โปรดลดลง',
    cropButton: 'ตัดขอบ PDF',
    errorPreviewFailed:
      'อ่าน PDF นี้เพื่อสร้างตัวอย่างไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้องและไม่ได้ป้องกันไว้',
    errorMarginsExceed:
      'ขอบเหล่านี้เกินขนาดของอย่างน้อยหนึ่งหน้า โปรดลดลงแล้วลองอีกครั้ง',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและตัดขอบไม่ได้',
    errorGeneric: 'ตัดขอบ PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    pagesLabel: 'หน้าที่ต้องการตัดขอบ',
    pagesHint: 'เว้นว่าง = ทุกหน้า ตัวอย่าง: 1-3, 5',
    pagesPlaceholder: 'ทุกหน้า',
    drawHint: 'คุณยังวาดพื้นที่ที่ต้องการเก็บไว้บนตัวอย่างได้โดยตรง',
    autoButton: 'ตรวจจับขอบสีขาว',
    autoHint: 'อ้างอิงจากสิบหน้าแรก โดยเว้น 2 มม. รอบเนื้อหา',
    errorNoPages: 'ไม่มีหน้าใดตรงกับช่วงนี้',
  },
  ja: {
    busyDefault: '処理しています…',
    busyPreview: 'プレビューを作成しています…',
    busyCrop: 'ページをトリミングしています…',
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    previewAlt: '1ページ目のプレビュー',
    marginsToRemove: '切り取る余白',
    marginTop: '上（mm）',
    marginBottom: '下（mm）',
    marginLeft: '左（mm）',
    marginRight: '右（mm）',
    marginsExceedInline: 'この余白はページのサイズを超えています。小さくしてください。',
    cropButton: 'PDFをトリミング',
    errorPreviewFailed:
      'プレビューのためにこのPDFを読み取れませんでした。有効で、保護されていないファイルかどうかご確認ください。',
    errorMarginsExceed:
      'この余白は、少なくとも1ページの寸法を超えています。小さくして、もう一度お試しください。',
    errorEncrypted: 'このファイルはパスワードで保護されているため、トリミングできません。',
    errorGeneric: 'このPDFをトリミングできませんでした。有効なファイルかどうかご確認ください。',
    pagesLabel: 'トリミングするページ',
    pagesHint: '空欄の場合はすべてのページです。例：1-3, 5',
    pagesPlaceholder: 'すべてのページ',
    drawHint: 'プレビュー上で、残す範囲を直接なぞって指定することもできます。',
    autoButton: '白い余白を検出',
    autoHint: '最初の10ページをもとに、内容の周囲に2 mmを残します。',
    errorNoPages: 'この範囲に該当するページはありません。',
  },
  uk: {
    busyDefault: 'Обробка…',
    busyPreview: 'Створення попереднього перегляду…',
    busyCrop: 'Обрізання Ваших сторінок…',
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    previewAlt: 'Попередній перегляд першої сторінки',
    marginsToRemove: 'Поля, які треба прибрати',
    marginTop: 'Верхнє (мм)',
    marginBottom: 'Нижнє (мм)',
    marginLeft: 'Ліве (мм)',
    marginRight: 'Праве (мм)',
    marginsExceedInline: 'Ці поля перевищують розмір сторінки: зменште їх.',
    cropButton: 'Обрізати PDF',
    errorPreviewFailed:
      'Не вдалося прочитати цей PDF, щоб створити попередній перегляд. Перевірте, чи це дійсний файл без захисту.',
    errorMarginsExceed:
      'Ці поля перевищують розміри принаймні однієї сторінки. Зменште їх і спробуйте ще раз.',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна обрізати.',
    errorGeneric: 'Не вдалося обрізати цей PDF. Перевірте, чи це дійсний файл.',
    pagesLabel: 'Сторінки для обрізання',
    pagesHint: 'Порожнє поле = усі сторінки. Приклад: 1-3, 5',
    pagesPlaceholder: 'Усі сторінки',
    drawHint: 'Ви також можете окреслити ділянку, яку треба залишити, прямо на попередньому перегляді.',
    autoButton: 'Виявити білі поля',
    autoHint: 'За перших десяти сторінок, залишаючи 2 мм навколо вмісту.',
    errorNoPages: 'Жодна сторінка не відповідає цьому діапазону.',
  },
  ko: {
    busyDefault: '처리하는 중…',
    busyPreview: '미리보기를 만드는 중…',
    busyCrop: '페이지를 자르는 중…',
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    previewAlt: '첫 페이지 미리보기',
    marginsToRemove: '제거할 여백',
    marginTop: '위(mm)',
    marginBottom: '아래(mm)',
    marginLeft: '왼쪽(mm)',
    marginRight: '오른쪽(mm)',
    marginsExceedInline: '이 여백이 페이지 크기를 초과합니다. 값을 줄여 주세요.',
    cropButton: 'PDF 자르기',
    errorPreviewFailed:
      '미리보기를 만들기 위해 이 PDF를 읽을 수 없습니다. 올바른 파일이며 보호되어 있지 않은지 확인해 주세요.',
    errorMarginsExceed:
      '이 여백이 하나 이상의 페이지 크기를 초과합니다. 값을 줄이고 다시 시도해 주세요.',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 자를 수 없습니다.',
    errorGeneric: '이 PDF를 자를 수 없습니다. 올바른 파일인지 확인해 주세요.',
    pagesLabel: '자를 페이지',
    pagesHint: '비워 두면 모든 페이지입니다. 예: 1-3, 5',
    pagesPlaceholder: '모든 페이지',
    drawHint: '미리보기에서 남길 영역을 직접 그릴 수도 있습니다.',
    autoButton: '흰 여백 감지',
    autoHint: '처음 열 페이지를 기준으로 하며, 내용 둘레에 2 mm를 남깁니다.',
    errorNoPages: '이 범위에 해당하는 페이지가 없습니다.',
  },
  ru: {
    busyDefault: 'Идёт обработка…',
    busyPreview: 'Создание предварительного просмотра…',
    busyCrop: 'Обрезка ваших страниц…',
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    previewAlt: 'Предварительный просмотр первой страницы',
    marginsToRemove: 'Поля, которые нужно убрать',
    marginTop: 'Сверху (мм)',
    marginBottom: 'Снизу (мм)',
    marginLeft: 'Слева (мм)',
    marginRight: 'Справа (мм)',
    marginsExceedInline: 'Эти поля превышают размер страницы — уменьшите их.',
    cropButton: 'Обрезать PDF',
    errorPreviewFailed:
      'Не удалось прочитать этот PDF для предварительного просмотра. Убедитесь, что это действительно исправный файл без защиты.',
    errorMarginsExceed:
      'Эти поля превышают размеры хотя бы одной страницы. Уменьшите их и повторите попытку.',
    errorEncrypted: 'Этот файл защищён паролем и не может быть обрезан.',
    errorGeneric: 'Не удалось обрезать этот PDF. Убедитесь, что это действительно исправный файл.',
    pagesLabel: 'Страницы для обрезки',
    pagesHint: 'Пусто = все страницы. Пример: 1-3, 5',
    pagesPlaceholder: 'Все страницы',
    drawHint: 'вы также можете обвести область, которую нужно оставить, прямо на предварительном просмотре.',
    autoButton: 'Определить белые поля',
    autoHint: 'По первым десяти страницам, с отступом 2 мм вокруг содержимого.',
    errorNoPages: 'Ни одна страница не соответствует этому диапазону.',
  },
  zh: {
    busyDefault: '正在处理…',
    busyPreview: '正在生成预览…',
    busyCrop: '正在裁剪您的页面…',
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    previewAlt: '第一页的预览',
    marginsToRemove: '要去掉的页边距',
    marginTop: '上（mm）',
    marginBottom: '下（mm）',
    marginLeft: '左（mm）',
    marginRight: '右（mm）',
    marginsExceedInline: '这些页边距超过了页面的尺寸——请调小。',
    cropButton: '裁剪 PDF',
    errorPreviewFailed:
      '无法读取此 PDF 以生成预览。请确认它是有效且未受保护的文件。',
    errorMarginsExceed:
      '这些页边距超过了至少一页的尺寸。请调小后重试。',
    errorEncrypted: '此文件受密码保护，无法裁剪。',
    errorGeneric: '无法裁剪此 PDF。请确认它是有效的文件。',
    pagesLabel: '要裁剪的页面',
    pagesHint: '留空表示所有页面。例如：1-3, 5',
    pagesPlaceholder: '所有页面',
    drawHint: '您也可以直接在预览上划出要保留的区域。',
    autoButton: '检测白边',
    autoHint: '依据前十页，在内容周围留出 2 mm。',
    errorNoPages: '没有任何页面符合此范围。',
  },
  pl: {
    busyDefault: 'Przetwarzanie…',
    busyPreview: 'Tworzenie podglądu…',
    busyCrop: 'Przycinanie stron…',
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    previewAlt: 'Podgląd pierwszej strony',
    marginsToRemove: 'Marginesy do usunięcia',
    marginTop: 'Górny (mm)',
    marginBottom: 'Dolny (mm)',
    marginLeft: 'Lewy (mm)',
    marginRight: 'Prawy (mm)',
    marginsExceedInline: 'Te marginesy przekraczają rozmiar strony: zmniejsz je.',
    cropButton: 'Przytnij plik PDF',
    errorPreviewFailed:
      'Nie udało się odczytać tego pliku PDF, aby utworzyć podgląd. Sprawdź, czy to prawidłowy plik bez zabezpieczeń.',
    errorMarginsExceed:
      'Te marginesy przekraczają wymiary co najmniej jednej strony. Zmniejsz je i spróbuj ponownie.',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go przyciąć.',
    errorGeneric: 'Nie udało się przyciąć tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    pagesLabel: 'Strony do przycięcia',
    pagesHint: 'Puste = wszystkie strony. Przykład: 1-3, 5',
    pagesPlaceholder: 'Wszystkie strony',
    drawHint: 'Możesz też zaznaczyć obszar do zachowania bezpośrednio na podglądzie.',
    autoButton: 'Wykryj białe marginesy',
    autoHint: 'Na podstawie dziesięciu pierwszych stron, pozostawiając 2 mm wokół treści.',
    errorNoPages: 'Żadna strona nie odpowiada temu zakresowi.',
  },
  tr: {
    busyDefault: 'İşleniyor…',
    busyPreview: 'Önizleme oluşturuluyor…',
    busyCrop: 'Sayfalarınız kırpılıyor…',
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    previewAlt: 'İlk sayfanın önizlemesi',
    marginsToRemove: 'Kaldırılacak kenar boşlukları',
    marginTop: 'Üst (mm)',
    marginBottom: 'Alt (mm)',
    marginLeft: 'Sol (mm)',
    marginRight: 'Sağ (mm)',
    marginsExceedInline: 'Bu kenar boşlukları sayfa boyutunu aşıyor: azaltın.',
    cropButton: 'PDF’i kırp',
    errorPreviewFailed:
      'Önizleme oluşturmak için bu PDF okunamadı. Geçerli ve korumasız bir dosya olduğundan emin olun.',
    errorMarginsExceed:
      'Bu kenar boşlukları en az bir sayfanın boyutlarını aşıyor. Azaltın ve tekrar deneyin.',
    errorEncrypted: 'Bu dosya parola korumalı ve kırpılamıyor.',
    errorGeneric: 'Bu PDF kırpılamadı. Geçerli bir dosya olduğundan emin olun.',
    pagesLabel: 'Kırpılacak sayfalar',
    pagesHint: 'Boş = tüm sayfalar. Örnek: 1-3, 5',
    pagesPlaceholder: 'Tüm sayfalar',
    drawHint: 'Korunacak alanı doğrudan önizlemede de çizebilirsiniz.',
    autoButton: 'Beyaz kenar boşluklarını tespit et',
    autoHint: 'İlk on sayfaya dayanarak, içeriğin etrafında 2 mm bırakır.',
    errorNoPages: 'Bu aralığa uyan sayfa yok.',
  },
  id: {
    busyDefault: 'Memproses…',
    busyPreview: 'Membuat pratinjau…',
    busyCrop: 'Memotong halaman Anda…',
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    previewAlt: 'Pratinjau halaman pertama',
    marginsToRemove: 'Margin yang dihapus',
    marginTop: 'Atas (mm)',
    marginBottom: 'Bawah (mm)',
    marginLeft: 'Kiri (mm)',
    marginRight: 'Kanan (mm)',
    marginsExceedInline: 'Margin ini melebihi ukuran halaman: kurangi nilainya.',
    cropButton: 'Potong PDF',
    errorPreviewFailed:
      'PDF ini tidak dapat dibaca untuk membuat pratinjau. Periksa apakah berkas ini valid dan tidak dilindungi.',
    errorMarginsExceed:
      'Margin ini melebihi dimensi setidaknya satu halaman. Kurangi nilainya dan coba lagi.',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat dipotong.',
    errorGeneric: 'PDF ini tidak dapat dipotong. Periksa apakah berkas ini valid.',
    pagesLabel: 'Halaman yang dipotong',
    pagesHint: 'Kosong = semua halaman. Contoh: 1-3, 5',
    pagesPlaceholder: 'Semua halaman',
    drawHint: 'Anda juga dapat menggambar area yang ingin dipertahankan langsung pada pratinjau.',
    autoButton: 'Deteksi margin putih',
    autoHint: 'Berdasarkan sepuluh halaman pertama, menyisakan 2 mm di sekitar isi.',
    errorNoPages: 'Tidak ada halaman yang sesuai dengan rentang ini.',
  },
  nl: {
    busyDefault: 'Verwerken…',
    busyPreview: 'Voorbeeld wordt gemaakt…',
    busyCrop: 'Uw pagina’s worden bijgesneden…',
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    previewAlt: 'Voorbeeld van de eerste pagina',
    marginsToRemove: 'Te verwijderen marges',
    marginTop: 'Boven (mm)',
    marginBottom: 'Onder (mm)',
    marginLeft: 'Links (mm)',
    marginRight: 'Rechts (mm)',
    marginsExceedInline: 'Deze marges zijn groter dan de pagina: verklein ze.',
    cropButton: 'PDF bijsnijden',
    errorPreviewFailed:
      'Deze PDF kan niet worden gelezen om een voorbeeld te maken. Controleer of het een geldig en onbeveiligd bestand is.',
    errorMarginsExceed:
      'Deze marges zijn groter dan de afmetingen van minstens één pagina. Verklein ze en probeer het opnieuw.',
    errorEncrypted: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden bijgesneden.',
    errorGeneric: 'Deze PDF kan niet worden bijgesneden. Controleer of het een geldig bestand is.',
    pagesLabel: 'Bij te snijden pagina’s',
    pagesHint: 'Leeg = alle pagina’s. Voorbeeld: 1-3, 5',
    pagesPlaceholder: 'Alle pagina’s',
    drawHint: 'U kunt het te behouden gebied ook rechtstreeks op het voorbeeld intekenen.',
    autoButton: 'Witruimte automatisch detecteren',
    autoHint: 'Gebaseerd op de eerste tien pagina’s, met 2 mm rondom de inhoud.',
    errorNoPages: 'Geen enkele pagina komt overeen met dit bereik.',
  },
  vi: {
    busyDefault: 'Đang xử lý…',
    busyPreview: 'Đang tạo bản xem trước…',
    busyCrop: 'Đang cắt các trang của bạn…',
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    previewAlt: 'Bản xem trước trang đầu tiên',
    marginsToRemove: 'Lề cần xóa',
    marginTop: 'Trên (mm)',
    marginBottom: 'Dưới (mm)',
    marginLeft: 'Trái (mm)',
    marginRight: 'Phải (mm)',
    marginsExceedInline: 'Các lề này vượt quá kích thước trang — hãy giảm bớt.',
    cropButton: 'Cắt PDF',
    errorPreviewFailed:
      'Không thể đọc tệp PDF này để tạo bản xem trước. Hãy kiểm tra đây là tệp hợp lệ và không được bảo vệ.',
    errorMarginsExceed:
      'Các lề này vượt quá kích thước của ít nhất một trang. Hãy giảm bớt và thử lại.',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể cắt.',
    errorGeneric: 'Không thể cắt tệp PDF này. Hãy kiểm tra đây là tệp hợp lệ.',
    pagesLabel: 'Các trang cần cắt',
    pagesHint: 'Để trống = tất cả các trang. Ví dụ: 1-3, 5',
    pagesPlaceholder: 'Tất cả các trang',
    drawHint: 'Bạn cũng có thể vẽ trực tiếp vùng cần giữ lại trên bản xem trước.',
    autoButton: 'Phát hiện lề trắng',
    autoHint: 'Dựa trên mười trang đầu tiên, chừa 2 mm quanh nội dung.',
    errorNoPages: 'Không có trang nào phù hợp với phạm vi này.',
  },
}

export default function CropPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [busyMessage, setBusyMessage] = useState(t.busyDefault)
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [pageSize, setPageSize] = useState<{ width: number; height: number } | null>(null)
  const [margins, setMargins] = useState<Margins>(ZERO_MARGINS)
  const [plage, setPlage] = useState('')
  const [pageCount, setPageCount] = useState(0)
  const [detection, setDetection] = useState(false)
  const bytesRef = useRef<Uint8Array | null>(null)
  const departRef = useRef<{ x: number; y: number } | null>(null)
  const apercuRef = useRef<HTMLDivElement | null>(null)

  /** Zone tracée sur l'aperçu → marges en mm, au demi-millimètre. */
  const versMarges = (x0: number, y0: number, x1: number, y1: number) => {
    if (!pageSize) return
    const mm = (v: number) => Math.max(0, Math.round((v / MM_TO_PT) * 2) / 2)
    setMargins({
      left: mm(Math.min(x0, x1) * pageSize.width),
      right: mm((1 - Math.max(x0, x1)) * pageSize.width),
      top: mm(Math.min(y0, y1) * pageSize.height),
      bottom: mm((1 - Math.max(y0, y1)) * pageSize.height),
    })
  }
  const relatif = (e: { clientX: number; clientY: number }) => {
    const r = apercuRef.current?.getBoundingClientRect()
    if (!r || r.width === 0) return { x: 0, y: 0 }
    return {
      x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
      y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
    }
  }
  const tracerDebut = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    departRef.current = relatif(e)
  }
  const tracerSuite = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = departRef.current
    if (!d) return
    const p = relatif(e)
    if (Math.abs(p.x - d.x) > 0.02 && Math.abs(p.y - d.y) > 0.02) versMarges(d.x, d.y, p.x, p.y)
  }
  const tracerFin = (e: ReactPointerEvent<HTMLDivElement>) => {
    departRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  /**
   * Marges blanches : les dix premières pages sont rendues en petit, et la
   * boîte qui englobe tout pixel non blanc donne la zone à garder, 2 mm de
   * plus autour. Un fond de page teinté n'est pas « blanc » : rien n'est alors
   * retiré, plutôt que de rogner dans le contenu.
   */
  const detecterMarges = async () => {
    const bytes = bytesRef.current
    if (!bytes || !pageSize) return
    setDetection(true)
    try {
      const doc = await openPdfJsDoc(bytes)
      let x0 = 1
      let y0 = 1
      let x1 = 0
      let y1 = 0
      for (let i = 0; i < Math.min(10, doc.numPages); i++) {
        const page = await doc.getPage(i + 1)
        const base = page.getViewport({ scale: 1 })
        const { canvas } = await renderPageToCanvas(doc, i, 240 / base.width)
        const ctx = canvas.getContext('2d')
        if (!ctx) continue
        const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height)
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const k = (y * width + x) * 4
            if (data[k] < 235 || data[k + 1] < 235 || data[k + 2] < 235) {
              if (x / width < x0) x0 = x / width
              if (y / height < y0) y0 = y / height
              if ((x + 1) / width > x1) x1 = (x + 1) / width
              if ((y + 1) / height > y1) y1 = (y + 1) / height
            }
          }
        }
      }
      await closePdfJsDoc(doc)
      if (x1 > x0 && y1 > y0) {
        const px = (2 * MM_TO_PT) / pageSize.width
        const py = (2 * MM_TO_PT) / pageSize.height
        versMarges(Math.max(0, x0 - px), Math.max(0, y0 - py), Math.min(1, x1 + px), Math.min(1, y1 + py))
      }
    } catch {
      setError(t.errorPreviewFailed)
    } finally {
      setDetection(false)
    }
  }

  const setMargin = (key: keyof Margins) => (e: ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value)
    setMargins((m) => ({ ...m, [key]: Number.isFinite(n) ? Math.max(0, n) : 0 }))
  }

  const addFiles = async (files: File[]) => {
    if (files.length === 0) return
    const f = files[0]
    setState('working')
    setBusyMessage(t.busyPreview)
    setError('')
    try {
      const bytes = await readFileBytes(f)
      const doc = await openPdfJsDoc(bytes)
      const page = await doc.getPage(1)
      const base = page.getViewport({ scale: 1 })
      const scale = 400 / base.width
      const { canvas } = await renderPageToCanvas(doc, 0, scale)
      setPreviewUrl(canvas.toDataURL('image/png'))
      setPageSize({ width: base.width, height: base.height })
      setPageCount(doc.numPages)
      bytesRef.current = bytes
      await closePdfJsDoc(doc)
      setFile(f)
      setMargins(ZERO_MARGINS)
      setPlage('')
      setState('ready')
    } catch {
      setError(t.errorPreviewFailed)
      setState('idle')
    }
  }

  const reset = () => {
    setFile(null)
    setPlage('')
    bytesRef.current = null
    setResult(null)
    setError('')
    setPreviewUrl('')
    setPageSize(null)
    setMargins(ZERO_MARGINS)
    setState('idle')
  }

  const leftPt = margins.left * MM_TO_PT
  const rightPt = margins.right * MM_TO_PT
  const topPt = margins.top * MM_TO_PT
  const bottomPt = margins.bottom * MM_TO_PT

  const invalid =
    !!pageSize && (leftPt + rightPt >= pageSize.width || topPt + bottomPt >= pageSize.height)

  const overlayStyle = pageSize
    ? {
        left: `${Math.min(100, (leftPt / pageSize.width) * 100)}%`,
        top: `${Math.min(100, (topPt / pageSize.height) * 100)}%`,
        width: `${Math.max(
          0,
          100 - (leftPt / pageSize.width) * 100 - (rightPt / pageSize.width) * 100,
        )}%`,
        height: `${Math.max(
          0,
          100 - (topPt / pageSize.height) * 100 - (bottomPt / pageSize.height) * 100,
        )}%`,
      }
    : undefined

  const crop = async () => {
    if (!file) return
    setState('working')
    setBusyMessage(t.busyCrop)
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const bytes = await readFileBytes(file)
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true })
      const pages = doc.getPages()
      const choisies = plage.trim() ? parsePageRanges(plage, pages.length) : pages.map((_, i) => i)
      if (choisies.length === 0) {
        setError(t.errorNoPages)
        setState('ready')
        return
      }
      for (const page of choisies.map((i) => pages[i])) {
        const { width, height } = page.getSize()
        const l = margins.left * MM_TO_PT
        const r = margins.right * MM_TO_PT
        const t = margins.top * MM_TO_PT
        const b = margins.bottom * MM_TO_PT
        const newWidth = width - l - r
        const newHeight = height - t - b
        if (newWidth <= 0 || newHeight <= 0) throw new Error(MARGIN_ERROR)
        page.setCropBox(l, b, newWidth, newHeight)
      }
      setResult(await doc.save({ useObjectStreams: true }))
      setState('done')
    } catch (e) {
      if (e instanceof Error && e.message === MARGIN_ERROR) {
        setError(t.errorMarginsExceed)
      } else if (e instanceof Error && /encrypted/i.test(e.message)) {
        setError(t.errorEncrypted)
      } else {
        setError(t.errorGeneric)
      }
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
    const filename = `rogne-${baseName(file.name)}.pdf`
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
              <p className="text-xs text-ink-500">{formatBytes(file.size)}</p>
            </div>
          </div>
        )}

        {file && previewUrl && pageSize && (
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex items-start justify-center rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-4 sm:w-1/2">
              <div
                ref={apercuRef}
                onPointerDown={tracerDebut}
                onPointerMove={tracerSuite}
                onPointerUp={tracerFin}
                className="relative inline-block max-w-full cursor-crosshair touch-none select-none"
              >
                <img
                  src={previewUrl}
                  alt={t.previewAlt}
                  draggable={false}
                  className="block max-w-full rounded shadow-card"
                />
                <div
                  className="pointer-events-none absolute border-2 border-gold-400 bg-gold-400/20"
                  style={overlayStyle}
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-4">
              <p className="text-sm font-semibold text-ink-900">{t.marginsToRemove}</p>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-ink-500">{t.marginTop}</span>
                  <NumberField min={0} value={margins.top} onChange={setMargin('top')} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-ink-500">{t.marginBottom}</span>
                  <NumberField min={0} value={margins.bottom} onChange={setMargin('bottom')} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-ink-500">{t.marginLeft}</span>
                  <NumberField min={0} value={margins.left} onChange={setMargin('left')} />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-ink-500">{t.marginRight}</span>
                  <NumberField min={0} value={margins.right} onChange={setMargin('right')} />
                </label>
              </div>

              <p className="text-xs text-ink-500">{t.drawHint}</p>
              <div className="flex flex-col gap-1">
                <Button variant="ghost" onClick={detecterMarges} disabled={detection} className="self-start">
                  {t.autoButton}
                </Button>
                <span className="text-xs text-ink-500">{t.autoHint}</span>
              </div>

              {pageCount > 1 && (
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-ink-500">{t.pagesLabel}</span>
                  <TextField value={plage} onChange={(e) => setPlage(e.target.value)} placeholder={t.pagesPlaceholder} />
                  <span className="text-xs text-ink-500">{t.pagesHint}</span>
                </label>
              )}

              {invalid && <p className="text-xs text-red-700">{t.marginsExceedInline}</p>}

              <Button onClick={crop} disabled={invalid} className="bouton-final self-start">
                {t.cropButton}
              </Button>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  )
}
