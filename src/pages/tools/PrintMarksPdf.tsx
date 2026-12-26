import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  applyPrintBoxes,
  computeBleedPlan,
  drawColorBar,
  drawCropMarks,
  drawFlatBleed,
  drawMirroredBleed,
  drawRegistrationMarks,
  type BleedMode,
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

const tool = getTool('imprimerie')!

/** Convertit une couleur hexadécimale (#rrggbb) en composantes 0–1 pour pdf-lib. */
function hexToRgb01(hex: string): { r: number; g: number; b: number } {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex)
  if (!m) return { r: 1, g: 1, b: 1 }
  return { r: parseInt(m[1], 16) / 255, g: parseInt(m[2], 16) / 255, b: parseInt(m[3], 16) / 255 }
}

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  fileInfo: (pages: number) => string
  bleedField: string
  bleedHint: string
  bleedModeField: string
  bleedModeMirror: string
  bleedModeFlat: string
  bleedModeMirrorHint: string
  bleedModeFlatHint: string
  flatColorField: string
  cropMarksLabel: string
  cropMarksHint: string
  registrationLabel: string
  registrationHint: string
  colorBarLabel: string
  colorBarHint: string
  boxesSummary: (trimW: number, trimH: number, bleed: number) => string
  buildButton: string
  busyMessage: string
  errorEncrypted: string
  errorReadFailed: string
  errorGeneric: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'} dans le document`,
    bleedField: 'Fond perdu',
    bleedHint: 'en millimètres, sur chaque bord — 3 mm est une valeur courante chez l’imprimeur',
    bleedModeField: 'Contenu du fond perdu',
    bleedModeMirror: 'Miroir du bord',
    bleedModeFlat: 'Couleur unie',
    bleedModeMirrorHint:
      'Prolonge chaque bord en y reflétant une fine bande — pratique, mais pas un vrai contenu supplémentaire.',
    bleedModeFlatHint: 'Remplit simplement le fond perdu d’une couleur — honnête si la page n’a rien à prolonger.',
    flatColorField: 'Couleur du fond perdu',
    cropMarksLabel: 'Repères de coupe',
    cropMarksHint: 'Quatre coins, hors de la zone imprimée — indispensables pour l’imprimeur.',
    registrationLabel: 'Repères de registre',
    registrationHint: 'Croix dans un cercle au milieu de chaque bord, pour vérifier l’alignement des couleurs.',
    colorBarLabel: 'Barre de couleurs',
    colorBarHint: 'Rangée de teintes indicatives sous la page, hors fond perdu.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Format final ${trimW} × ${trimH} mm, fond perdu de ${bleed} mm sur chaque bord`,
    buildButton: 'Préparer le PDF',
    busyMessage: 'Ajout du fond perdu et des repères…',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être traité.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorGeneric: 'Impossible de préparer ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'Seiten' : 'Seite'} im Dokument`,
    bleedField: 'Beschnittzugabe',
    bleedHint: 'in Millimetern, an jedem Rand — 3 mm ist ein bei Druckereien gängiger Wert',
    bleedModeField: 'Inhalt der Beschnittzugabe',
    bleedModeMirror: 'Spiegelung des Rands',
    bleedModeFlat: 'Volltonfarbe',
    bleedModeMirrorHint:
      'Verlängert jeden Rand durch Spiegelung eines schmalen Streifens — praktisch, aber kein echter zusätzlicher Inhalt.',
    bleedModeFlatHint: 'Füllt die Beschnittzugabe einfach mit einer Farbe — ehrlich, wenn die Seite nichts fortzusetzen hat.',
    flatColorField: 'Farbe der Beschnittzugabe',
    cropMarksLabel: 'Schnittmarken',
    cropMarksHint: 'An allen vier Ecken, ausserhalb der bedruckten Fläche — für die Druckerei unerlässlich.',
    registrationLabel: 'Passermarken',
    registrationHint: 'Kreuz in einem Kreis in der Mitte jedes Rands, zur Kontrolle der Farbausrichtung.',
    colorBarLabel: 'Farbkontrollleiste',
    colorBarHint: 'Reihe indikativer Farbtöne unterhalb der Seite, ausserhalb der Beschnittzugabe.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Endformat ${trimW} × ${trimH} mm, Beschnittzugabe von ${bleed} mm an jedem Rand`,
    buildButton: 'PDF vorbereiten',
    busyMessage: 'Beschnitt und Marken werden hinzugefügt…',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht verarbeitet werden.',
    errorReadFailed: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorGeneric: 'Dieses PDF kann nicht vorbereitet werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pagine' : 'pagina'} nel documento`,
    bleedField: 'Abbondanza al vivo',
    bleedHint: 'in millimetri, su ogni bordo — 3 mm è un valore comune presso le tipografie',
    bleedModeField: 'Contenuto dell’abbondanza',
    bleedModeMirror: 'Specchio del bordo',
    bleedModeFlat: 'Tinta unita',
    bleedModeMirrorHint:
      'Prolunga ogni bordo riflettendo una sottile fascia — pratico, ma non un vero contenuto aggiuntivo.',
    bleedModeFlatHint: 'Riempie semplicemente l’abbondanza con un colore — onesto se la pagina non ha nulla da prolungare.',
    flatColorField: 'Colore dell’abbondanza',
    cropMarksLabel: 'Crocini di taglio',
    cropMarksHint: 'Ai quattro angoli, fuori dall’area stampata — indispensabili per la tipografia.',
    registrationLabel: 'Crocini di registro',
    registrationHint: 'Croce in un cerchio al centro di ogni bordo, per verificare l’allineamento dei colori.',
    colorBarLabel: 'Barra colore',
    colorBarHint: 'Fila di tinte indicative sotto la pagina, fuori dall’abbondanza.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Formato finale ${trimW} × ${trimH} mm, abbondanza di ${bleed} mm su ogni bordo`,
    buildButton: 'Prepari il PDF',
    busyMessage: 'Aggiunta di abbondanza e crocini in corso…',
    errorEncrypted: 'Questo file è protetto da password e non può essere elaborato.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorGeneric: 'Impossibile preparare questo PDF. Verifichi che sia un file valido.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'} in the document`,
    bleedField: 'Bleed',
    bleedHint: 'in millimeters, on every edge — 3 mm is a common value at print shops',
    bleedModeField: 'Bleed content',
    bleedModeMirror: 'Mirror the edge',
    bleedModeFlat: 'Flat colour',
    bleedModeMirrorHint: 'Extends each edge by reflecting a thin strip — practical, but not genuine extra content.',
    bleedModeFlatHint: 'Simply fills the bleed with a colour — honest when the page has nothing to extend.',
    flatColorField: 'Bleed colour',
    cropMarksLabel: 'Crop marks',
    cropMarksHint: 'At all four corners, outside the printed area — essential for the print shop.',
    registrationLabel: 'Registration marks',
    registrationHint: 'A cross in a circle at the middle of each edge, to check colour alignment.',
    colorBarLabel: 'Colour bar',
    colorBarHint: 'A row of indicative swatches below the page, outside the bleed.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Final size ${trimW} × ${trimH} mm, ${bleed} mm bleed on every edge`,
    buildButton: 'Prepare the PDF',
    busyMessage: 'Adding bleed and marks…',
    errorEncrypted: 'This file is password-protected and cannot be processed.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorGeneric: 'This PDF cannot be prepared. Check that the file is valid.',
  },
  es: {
    dropLabel: 'Suelte su PDF aquí',
    dropLabelReplace: 'Reemplazar el PDF',
    fileInfo: (pages) => `${pages} ${pages === 1 ? 'página' : 'páginas'} en el documento`,
    bleedField: 'Sangrado',
    bleedHint: 'en milímetros, en cada borde — 3 mm es un valor habitual en las imprentas',
    bleedModeField: 'Contenido del sangrado',
    bleedModeMirror: 'Espejo del borde',
    bleedModeFlat: 'Color plano',
    bleedModeMirrorHint:
      'Prolonga cada borde reflejando una franja fina — práctico, pero no es contenido adicional real.',
    bleedModeFlatHint: 'Simplemente rellena el sangrado con un color — honesto cuando la página no tiene nada que prolongar.',
    flatColorField: 'Color del sangrado',
    cropMarksLabel: 'Marcas de corte',
    cropMarksHint: 'En las cuatro esquinas, fuera del área impresa — imprescindibles para la imprenta.',
    registrationLabel: 'Marcas de registro',
    registrationHint: 'Una cruz dentro de un círculo en el centro de cada borde, para verificar la alineación de los colores.',
    colorBarLabel: 'Barra de colores',
    colorBarHint: 'Una fila de tonos indicativos bajo la página, fuera del sangrado.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Formato final ${trimW} × ${trimH} mm, sangrado de ${bleed} mm en cada borde`,
    buildButton: 'Preparar el PDF',
    busyMessage: 'Añadiendo sangrado y marcas…',
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede procesarse.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trata de un archivo válido.',
    errorGeneric: 'No se puede preparar este PDF. Compruebe que el archivo es válido.',
  },
  pt: {
    dropLabel: 'Solte o seu PDF aqui',
    dropLabelReplace: 'Substituir o PDF',
    fileInfo: (pages) => `${pages} ${pages === 1 ? 'página' : 'páginas'} no documento`,
    bleedField: 'Sangria',
    bleedHint: 'em milímetros, em cada borda — 3 mm é um valor habitual nas gráficas',
    bleedModeField: 'Conteúdo da sangria',
    bleedModeMirror: 'Espelho da borda',
    bleedModeFlat: 'Cor sólida',
    bleedModeMirrorHint:
      'Prolonga cada borda espelhando uma faixa fina — prático, mas não é conteúdo adicional real.',
    bleedModeFlatHint: 'Simplesmente preenche a sangria com uma cor — honesto quando a página não tem nada a prolongar.',
    flatColorField: 'Cor da sangria',
    cropMarksLabel: 'Marcas de corte',
    cropMarksHint: 'Nos quatro cantos, fora da área impressa — indispensáveis para a gráfica.',
    registrationLabel: 'Marcas de registro',
    registrationHint: 'Uma cruz dentro de um círculo no centro de cada borda, para verificar o alinhamento das cores.',
    colorBarLabel: 'Barra de cores',
    colorBarHint: 'Uma fileira de tons indicativos abaixo da página, fora da sangria.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Formato final ${trimW} × ${trimH} mm, sangria de ${bleed} mm em cada borda`,
    buildButton: 'Preparar o PDF',
    busyMessage: 'Adicionando sangria e marcas…',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser processado.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorGeneric: 'Não foi possível preparar este PDF. Verifique se o arquivo é válido.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    fileInfo: (pages) => `दस्तावेज़ में ${pages} पृष्ठ`,
    bleedField: 'ब्लीड',
    bleedHint: 'मिलीमीटर में, हर किनारे पर — प्रिंटर के यहाँ 3 मिमी आम मान है',
    bleedModeField: 'ब्लीड की सामग्री',
    bleedModeMirror: 'किनारे का प्रतिबिंब',
    bleedModeFlat: 'एक रंग',
    bleedModeMirrorHint:
      'हर किनारे को आगे बढ़ाने के लिए उसकी एक पतली पट्टी का प्रतिबिंब लगाता है — सुविधाजनक है, पर असली अतिरिक्त सामग्री नहीं।',
    bleedModeFlatHint: 'ब्लीड को बस एक रंग से भर देता है — तब ठीक है जब पृष्ठ में आगे बढ़ाने लायक कुछ न हो।',
    flatColorField: 'ब्लीड का रंग',
    cropMarksLabel: 'कटिंग मार्क',
    cropMarksHint: 'चारों कोनों पर, प्रिंट होने वाले क्षेत्र के बाहर — प्रिंटर के लिए ज़रूरी।',
    registrationLabel: 'रजिस्ट्रेशन मार्क',
    registrationHint: 'हर किनारे के बीच में गोले के अंदर क्रॉस, रंगों का मेल जाँचने के लिए।',
    colorBarLabel: 'कलर बार',
    colorBarHint: 'पृष्ठ के नीचे सांकेतिक रंगों की पंक्ति, ब्लीड के बाहर।',
    boxesSummary: (trimW, trimH, bleed) =>
      `अंतिम आकार ${trimW} × ${trimH} मिमी, हर किनारे पर ${bleed} मिमी ब्लीड`,
    buildButton: 'PDF तैयार करें',
    busyMessage: 'ब्लीड और निशान जोड़े जा रहे हैं…',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और प्रोसेस नहीं की जा सकती।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorGeneric: 'यह PDF तैयार नहीं की जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    fileInfo: (pages) => `${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} في المستند`,
    bleedField: 'هامش الزيادة (Bleed)',
    bleedHint: 'بالمليمتر، على كل حافة — وتُعد 3 مم قيمة شائعة لدى المطبعة',
    bleedModeField: 'محتوى هامش الزيادة',
    bleedModeMirror: 'انعكاس الحافة',
    bleedModeFlat: 'لون موحّد',
    bleedModeMirrorHint:
      'يمدّ كل حافة بعكس شريط رفيع فيها — عملي، لكنه ليس محتوى إضافيًا حقيقيًا.',
    bleedModeFlatHint: 'يملأ هامش الزيادة بلون واحد فحسب — وهو الأمين إذا لم يكن في الصفحة ما يُمدّ.',
    flatColorField: 'لون هامش الزيادة',
    cropMarksLabel: 'علامات القص',
    cropMarksHint: 'أربع زوايا، خارج المنطقة المطبوعة — لا غنى عنها للمطبعة.',
    registrationLabel: 'علامات التسجيل',
    registrationHint: 'علامة × داخل دائرة في منتصف كل حافة، للتحقق من محاذاة الألوان.',
    colorBarLabel: 'شريط الألوان',
    colorBarHint: 'صف من الدرجات اللونية الإرشادية تحت الصفحة، خارج هامش الزيادة.',
    boxesSummary: (trimW, trimH, bleed) =>
      `المقاس النهائي ${trimW} × ${trimH} مم، وهامش زيادة ${bleed} مم على كل حافة`,
    buildButton: 'تجهيز ملف PDF',
    busyMessage: 'جارٍ إضافة هامش الزيادة والعلامات…',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن معالجته.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorGeneric: 'تعذّر تجهيز ملف PDF هذا. تأكد من أنه ملف صالح.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    fileInfo: (pages) => `เอกสารมี ${pages} หน้า`,
    bleedField: 'ส่วนเผื่อตัด',
    bleedHint: 'เป็นมิลลิเมตร ที่ทุกขอบ โดย 3 มม. เป็นค่าที่โรงพิมพ์ใช้กันทั่วไป',
    bleedModeField: 'เนื้อหาของส่วนเผื่อตัด',
    bleedModeMirror: 'กระจกของขอบ',
    bleedModeFlat: 'สีพื้น',
    bleedModeMirrorHint:
      'ขยายแต่ละขอบโดยสะท้อนแถบบาง ๆ ลงไป สะดวกแต่ไม่ใช่เนื้อหาเพิ่มเติมจริง',
    bleedModeFlatHint: 'เติมส่วนเผื่อตัดด้วยสีเดียวเท่านั้น เหมาะเมื่อหน้าไม่มีอะไรให้ขยาย',
    flatColorField: 'สีของส่วนเผื่อตัด',
    cropMarksLabel: 'เครื่องหมายตัด',
    cropMarksHint: 'สี่มุม อยู่นอกพื้นที่พิมพ์ จำเป็นสำหรับโรงพิมพ์',
    registrationLabel: 'เครื่องหมายเรียงสี',
    registrationHint: 'กากบาทในวงกลมที่กึ่งกลางของแต่ละขอบ เพื่อตรวจสอบการเรียงสี',
    colorBarLabel: 'แถบสี',
    colorBarHint: 'แถวสีตัวอย่างใต้หน้ากระดาษ อยู่นอกส่วนเผื่อตัด',
    boxesSummary: (trimW, trimH, bleed) =>
      `ขนาดสุดท้าย ${trimW} × ${trimH} มม. ส่วนเผื่อตัด ${bleed} มม. ที่ทุกขอบ`,
    buildButton: 'เตรียม PDF',
    busyMessage: 'กำลังเพิ่มส่วนเผื่อตัดและเครื่องหมาย…',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและประมวลผลไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorGeneric: 'เตรียม PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    fileInfo: (pages) => `ドキュメント内：${pages}ページ`,
    bleedField: '塗り足し',
    bleedHint: '各辺のミリメートル数。印刷所では3 mmが一般的です',
    bleedModeField: '塗り足しの内容',
    bleedModeMirror: '縁を鏡像で延長',
    bleedModeFlat: 'ベタ塗り',
    bleedModeMirrorHint:
      '細い帯を鏡のように反転させて、各縁を延長します。便利ですが、本物の追加コンテンツではありません。',
    bleedModeFlatHint: '塗り足しを単色で埋めるだけです。延長するものがないページには、誠実な方法です。',
    flatColorField: '塗り足しの色',
    cropMarksLabel: '裁ちトンボ',
    cropMarksHint: '印刷範囲の外側の四隅に付けます。印刷所には欠かせません。',
    registrationLabel: '見当トンボ',
    registrationHint: '各辺の中央に、円の中に十字を入れた印を付け、色の位置ずれを確認できるようにします。',
    colorBarLabel: 'カラーバー',
    colorBarHint: 'ページの下の塗り足しの外側に、色見本の列を付けます。',
    boxesSummary: (trimW, trimH, bleed) =>
      `仕上がりサイズ ${trimW} × ${trimH} mm、各辺に${bleed} mmの塗り足し`,
    buildButton: 'PDFを準備',
    busyMessage: '塗り足しとトンボを追加しています…',
    errorEncrypted: 'このファイルはパスワードで保護されているため、処理できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorGeneric: 'このPDFを準備できませんでした。ファイルが有効かどうかご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    fileInfo: (pages) => `У документі ${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')}`,
    bleedField: 'Випуск під обрізання',
    bleedHint: 'у міліметрах, з кожного краю: 3 мм — звична величина для друкарень',
    bleedModeField: 'Вміст випуску',
    bleedModeMirror: 'Дзеркало краю',
    bleedModeFlat: 'Суцільний колір',
    bleedModeMirrorHint:
      'Продовжує кожен край, відзеркалюючи тонку смугу: зручно, але це не справжній додатковий вміст.',
    bleedModeFlatHint: 'Просто заповнює випуск кольором: чесно, коли на сторінці немає чого продовжувати.',
    flatColorField: 'Колір випуску',
    cropMarksLabel: 'Позначки розрізання',
    cropMarksHint: 'У чотирьох кутах, поза друкованою ділянкою: необхідні для друкарні.',
    registrationLabel: 'Позначки суміщення',
    registrationHint: 'Хрест у колі посередині кожного краю, щоб перевіряти суміщення кольорів.',
    colorBarLabel: 'Кольорова шкала',
    colorBarHint: 'Рядок орієнтовних відтінків під сторінкою, за межами випуску.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Остаточний формат ${trimW} × ${trimH} мм, випуск ${bleed} мм з кожного краю`,
    buildButton: 'Підготувати PDF',
    busyMessage: 'Додавання випуску та позначок…',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна обробити.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorGeneric: 'Не вдалося підготувати цей PDF. Перевірте, чи файл дійсний.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    fileInfo: (pages) => `문서 ${pages}페이지`,
    bleedField: '도련',
    bleedHint: '각 가장자리에 밀리미터 단위로 추가합니다. 인쇄소에서는 3 mm가 일반적입니다',
    bleedModeField: '도련 영역의 내용',
    bleedModeMirror: '가장자리 거울 복사',
    bleedModeFlat: '단색',
    bleedModeMirrorHint:
      '가장자리의 가는 띠를 거울처럼 복사하여 각 가장자리를 연장합니다. 편리하지만 실제로 추가된 내용은 아닙니다.',
    bleedModeFlatHint: '도련 영역을 하나의 색으로 채웁니다. 연장할 내용이 없는 페이지에 알맞습니다.',
    flatColorField: '도련 색상',
    cropMarksLabel: '재단선',
    cropMarksHint: '인쇄 영역 밖의 네 모서리에 표시되며, 인쇄소에 꼭 필요합니다.',
    registrationLabel: '등록 표시',
    registrationHint: '각 가장자리 가운데에 원 안의 십자 표시를 넣어 색상 정렬을 확인합니다.',
    colorBarLabel: '컬러 바',
    colorBarHint: '도련 밖의 페이지 아래쪽에 참고용 색조 줄을 넣습니다.',
    boxesSummary: (trimW, trimH, bleed) =>
      `최종 크기 ${trimW} × ${trimH} mm, 각 가장자리에 도련 ${bleed} mm`,
    buildButton: 'PDF 준비',
    busyMessage: '도련과 표시를 추가하는 중…',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 처리할 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorGeneric: '이 PDF를 준비할 수 없습니다. 파일이 올바른지 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    fileInfo: (pages) => `${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')} в документе`,
    bleedField: 'Вылеты',
    bleedHint: 'в миллиметрах, с каждого края — 3 мм — обычное значение в типографии',
    bleedModeField: 'Содержимое вылетов',
    bleedModeMirror: 'Зеркало края',
    bleedModeFlat: 'Сплошной цвет',
    bleedModeMirrorHint:
      'Продлевает каждый край, отражая в нём тонкую полосу, — удобно, но это не настоящее дополнительное содержимое.',
    bleedModeFlatHint: 'Просто заливает вылеты одним цветом — честный вариант, если на странице нечего продлевать.',
    flatColorField: 'Цвет вылетов',
    cropMarksLabel: 'Метки реза',
    cropMarksHint: 'Четыре угла, за пределами печатной области, — необходимы типографии.',
    registrationLabel: 'Метки совмещения',
    registrationHint: 'Крест в круге посередине каждого края — для проверки совмещения красок.',
    colorBarLabel: 'Цветовая шкала',
    colorBarHint: 'Ряд ориентировочных оттенков под страницей, за пределами вылетов.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Итоговый формат ${trimW} × ${trimH} мм, вылеты ${bleed} мм с каждого края`,
    buildButton: 'Подготовить PDF',
    busyMessage: 'Добавление вылетов и меток…',
    errorEncrypted: 'Этот файл защищён паролем и не может быть обработан.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorGeneric: 'Не удалось подготовить этот PDF. Убедитесь, что это действительно исправный файл.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    fileInfo: (pages) => `文档共 ${pages} 页`,
    bleedField: '出血',
    bleedHint: '单位为毫米，每条边都加——印刷厂常用的数值是 3 mm',
    bleedModeField: '出血区域的内容',
    bleedModeMirror: '边缘镜像',
    bleedModeFlat: '纯色',
    bleedModeMirrorHint:
      '通过镜像一条细窄的带状区域来延伸每条边——很方便，但并不是真正多出来的内容。',
    bleedModeFlatHint: '直接用一种颜色填满出血区域——当页面没有可延伸的内容时，这是一种坦率的做法。',
    flatColorField: '出血区域的颜色',
    cropMarksLabel: '裁切标记',
    cropMarksHint: '四个角，位于印刷区域之外——对印刷厂来说必不可少。',
    registrationLabel: '套准标记',
    registrationHint: '每条边中间的圆中十字，用于检查各色的对位。',
    colorBarLabel: '色标',
    colorBarHint: '页面下方、出血区域之外的一排示意色块。',
    boxesSummary: (trimW, trimH, bleed) =>
      `成品尺寸 ${trimW} × ${trimH} mm，每条边出血 ${bleed} mm`,
    buildButton: '准备 PDF',
    busyMessage: '正在添加出血和标记…',
    errorEncrypted: '此文件受密码保护，无法处理。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorGeneric: '无法准备此 PDF。请确认它是有效的文件。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    fileInfo: (pages) => `${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'} w dokumencie`,
    bleedField: 'Spad',
    bleedHint: 'w milimetrach, na każdej krawędzi — 3 mm to typowa wartość w drukarniach',
    bleedModeField: 'Zawartość spadu',
    bleedModeMirror: 'Lustrzane odbicie krawędzi',
    bleedModeFlat: 'Jednolity kolor',
    bleedModeMirrorHint:
      'Przedłuża każdą krawędź, odbijając lustrzanie wąski pasek — praktyczne, ale to nie jest prawdziwa dodatkowa treść.',
    bleedModeFlatHint: 'Po prostu wypełnia spad kolorem — uczciwe rozwiązanie, gdy strona nie ma nic do przedłużenia.',
    flatColorField: 'Kolor spadu',
    cropMarksLabel: 'Linie cięcia',
    cropMarksHint: 'W czterech rogach, poza obszarem druku — niezbędne dla drukarni.',
    registrationLabel: 'Pasery',
    registrationHint: 'Krzyż wewnątrz koła na środku każdej krawędzi, do sprawdzenia wyrównania kolorów.',
    colorBarLabel: 'Pasek kolorów',
    colorBarHint: 'Rząd orientacyjnych odcieni pod stroną, poza spadem.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Format końcowy ${trimW} × ${trimH} mm, spad ${bleed} mm na każdej krawędzi`,
    buildButton: 'Przygotuj plik PDF',
    busyMessage: 'Dodawanie spadu i linii…',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go przetworzyć.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorGeneric: 'Nie udało się przygotować tego pliku PDF. Sprawdź, czy plik jest prawidłowy.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    fileInfo: (pages) => `belgede ${pages} sayfa`,
    bleedField: 'Taşma payı',
    bleedHint: 'her kenarda milimetre olarak — matbaalarda 3 mm alışılmış bir değerdir',
    bleedModeField: 'Taşma payı içeriği',
    bleedModeMirror: 'Kenar aynası',
    bleedModeFlat: 'Düz renk',
    bleedModeMirrorHint:
      'İnce bir şeridi aynalayarak her kenarı uzatır — pratiktir, ancak gerçek bir ek içerik değildir.',
    bleedModeFlatHint: 'Taşma payını basitçe bir renkle doldurur — sayfanın uzatacak bir şeyi yoksa dürüst bir çözümdür.',
    flatColorField: 'Taşma payı rengi',
    cropMarksLabel: 'Kesim işaretleri',
    cropMarksHint: 'Dört köşede, basılı alanın dışında — matbaa için vazgeçilmez.',
    registrationLabel: 'Kayıt işaretleri',
    registrationHint: 'Her kenarın ortasında bir daire içinde çarpı, renk hizalamasını kontrol etmek için.',
    colorBarLabel: 'Renk skalası',
    colorBarHint: 'Sayfanın altında, taşma payının dışında bir dizi gösterge tonu.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Nihai boyut ${trimW} × ${trimH} mm, her kenarda ${bleed} mm taşma payı`,
    buildButton: 'PDF’i hazırla',
    busyMessage: 'Taşma payı ve işaretler ekleniyor…',
    errorEncrypted: 'Bu dosya parola korumalı ve işlenemiyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorGeneric: 'Bu PDF hazırlanamadı. Dosyanın geçerli olduğundan emin olun.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    fileInfo: (pages) => `${pages} halaman dalam dokumen`,
    bleedField: 'Bleed',
    bleedHint: 'dalam milimeter, di setiap tepi — 3 mm adalah nilai umum di percetakan',
    bleedModeField: 'Isi bleed',
    bleedModeMirror: 'Cerminan tepi',
    bleedModeFlat: 'Warna polos',
    bleedModeMirrorHint:
      'Memperpanjang setiap tepi dengan mencerminkan jalur tipis — praktis, tetapi bukan isi tambahan sungguhan.',
    bleedModeFlatHint: 'Hanya mengisi bleed dengan satu warna — jujur ketika halaman tidak memiliki apa pun untuk dilanjutkan.',
    flatColorField: 'Warna bleed',
    cropMarksLabel: 'Tanda potong',
    cropMarksHint: 'Di keempat sudut, di luar area cetak — sangat diperlukan untuk percetakan.',
    registrationLabel: 'Tanda register',
    registrationHint: 'Tanda silang dalam lingkaran di tengah setiap tepi, untuk memeriksa keselarasan warna.',
    colorBarLabel: 'Bilah warna',
    colorBarHint: 'Satu baris warna indikatif di bawah halaman, di luar bleed.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Format akhir ${trimW} × ${trimH} mm, bleed ${bleed} mm di setiap tepi`,
    buildButton: 'Siapkan PDF',
    busyMessage: 'Menambahkan bleed dan tanda…',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat diproses.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorGeneric: 'PDF ini tidak dapat disiapkan. Periksa apakah berkasnya valid.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    fileInfo: (pages) => `${pages} ${pages === 1 ? 'pagina' : 'pagina’s'} in het document`,
    bleedField: 'Afloop',
    bleedHint: 'in millimeter, aan elke rand — 3 mm is een gebruikelijke waarde bij drukkerijen',
    bleedModeField: 'Inhoud van de afloop',
    bleedModeMirror: 'Spiegeling van de rand',
    bleedModeFlat: 'Effen kleur',
    bleedModeMirrorHint:
      'Verlengt elke rand door een smalle strook te spiegelen — handig, maar geen echte extra inhoud.',
    bleedModeFlatHint: 'Vult de afloop eenvoudigweg met een kleur — eerlijk wanneer de pagina niets heeft om te verlengen.',
    flatColorField: 'Kleur van de afloop',
    cropMarksLabel: 'Snijlijnen',
    cropMarksHint: 'In de vier hoeken, buiten het bedrukte gebied — onmisbaar voor de drukkerij.',
    registrationLabel: 'Registratietekens',
    registrationHint: 'Een kruis binnen een cirkel in het midden van elke rand, om de uitlijning van de kleuren te controleren.',
    colorBarLabel: 'Kleurenbalk',
    colorBarHint: 'Een rij referentietinten onder de pagina, buiten de afloop.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Eindformaat ${trimW} × ${trimH} mm, afloop van ${bleed} mm aan elke rand`,
    buildButton: 'PDF voorbereiden',
    busyMessage: 'Afloop en drukmarkeringen worden toegevoegd…',
    errorEncrypted: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden verwerkt.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorGeneric: 'Deze PDF kan niet worden voorbereid. Controleer of het bestand geldig is.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    fileInfo: (pages) => `${pages} trang trong tài liệu`,
    bleedField: 'Vùng tràn lề',
    bleedHint: 'tính bằng milimét, ở mỗi cạnh — 3 mm là giá trị thường dùng ở nhà in',
    bleedModeField: 'Nội dung vùng tràn lề',
    bleedModeMirror: 'Phản chiếu cạnh',
    bleedModeFlat: 'Màu đơn sắc',
    bleedModeMirrorHint:
      'Kéo dài mỗi cạnh bằng cách phản chiếu một dải mỏng — tiện lợi, nhưng không phải là nội dung bổ sung thật sự.',
    bleedModeFlatHint: 'Chỉ đơn giản tô đầy vùng tràn lề bằng một màu — trung thực khi trang không có gì để kéo dài.',
    flatColorField: 'Màu của vùng tràn lề',
    cropMarksLabel: 'Dấu cắt xén',
    cropMarksHint: 'Bốn góc, nằm ngoài vùng in — không thể thiếu đối với nhà in.',
    registrationLabel: 'Dấu canh màu',
    registrationHint: 'Dấu chữ thập trong vòng tròn ở giữa mỗi cạnh, để kiểm tra sự căn chỉnh màu sắc.',
    colorBarLabel: 'Thanh màu kiểm tra',
    colorBarHint: 'Một hàng các sắc màu tham chiếu bên dưới trang, nằm ngoài vùng tràn lề.',
    boxesSummary: (trimW, trimH, bleed) =>
      `Khổ cuối cùng ${trimW} × ${trimH} mm, vùng tràn lề ${bleed} mm ở mỗi cạnh`,
    buildButton: 'Chuẩn bị PDF',
    busyMessage: 'Đang thêm vùng tràn lề và dấu canh…',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể xử lý.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorGeneric: 'Không thể chuẩn bị tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
  },
}

const MM_TO_PT = 2.8346

export default function PrintMarksPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [firstPageSize, setFirstPageSize] = useState({ width: 595.28, height: 841.89 })
  const [bleedMm, setBleedMm] = useState(3)
  const [bleedMode, setBleedMode] = useState<BleedMode>('mirror')
  const [flatColor, setFlatColor] = useState('#ffffff')
  const [cropMarks, setCropMarks] = useState(true)
  const [registrationMarks, setRegistrationMarks] = useState(false)
  const [colorBar, setColorBar] = useState(false)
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
      if (first) setFirstPageSize(first.getSize())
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
    setFirstPageSize({ width: 595.28, height: 841.89 })
    setBleedMm(3)
    setBleedMode('mirror')
    setFlatColor('#ffffff')
    setCropMarks(true)
    setRegistrationMarks(false)
    setColorBar(false)
    setResult(null)
    setError('')
    setState('idle')
  }

  const onBleedChange = (e: ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value)
    setBleedMm(Number.isFinite(n) ? Math.max(0, n) : 0)
  }

  const build = async () => {
    if (!file) return
    setState('working')
    setError('')
    try {
      const { PDFDocument, rgb } = await chargerPdfLib()
      const srcDoc = await loadPdf(await readFileBytes(file))
      const srcPages = srcDoc.getPages()
      const newDoc = await PDFDocument.create()
      const flatColor01 = hexToRgb01(flatColor)

      for (const srcPage of srcPages) {
        const { width: srcW, height: srcH } = srcPage.getSize()
        const plan = computeBleedPlan(srcW, srcH, bleedMm)
        const page = newDoc.addPage([plan.fullW, plan.fullH])
        applyPrintBoxes(page, plan)

        if (bleedMode === 'flat') {
          drawFlatBleed(page, plan, rgb, flatColor01)
        } else if (plan.bleedPt > 0) {
          await drawMirroredBleed(newDoc, page, srcPage, srcW, srcH, plan)
        }

        const embedded = await newDoc.embedPage(srcPage)
        page.drawPage(embedded, { x: plan.marginX, y: plan.marginY, xScale: 1, yScale: 1 })

        if (cropMarks) drawCropMarks(page, plan, rgb)
        if (registrationMarks) drawRegistrationMarks(page, plan, rgb)
        if (colorBar) drawColorBar(page, plan, rgb)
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
    const filename = `imprimerie-${baseName(file.name)}.pdf`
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

  const trimWmm = Math.round(firstPageSize.width / MM_TO_PT)
  const trimHmm = Math.round(firstPageSize.height / MM_TO_PT)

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
            <OptionRow label={t.bleedField} hint={t.bleedHint}>
              <NumberField min={0} max={20} value={bleedMm} onChange={onBleedChange} />
            </OptionRow>

            <OptionRow
              label={t.bleedModeField}
              hint={bleedMode === 'mirror' ? t.bleedModeMirrorHint : t.bleedModeFlatHint}
            >
              <SegmentedControl
                value={bleedMode}
                onChange={setBleedMode}
                options={[
                  { value: 'mirror', label: t.bleedModeMirror },
                  { value: 'flat', label: t.bleedModeFlat },
                ]}
              />
            </OptionRow>

            {bleedMode === 'flat' && (
              <OptionRow label={t.flatColorField}>
                <input
                  type="color"
                  value={flatColor}
                  onChange={(e) => setFlatColor(e.target.value)}
                  className="h-9 w-14 cursor-pointer rounded border border-ink-900/15 bg-white"
                />
              </OptionRow>
            )}

            <OptionRow label={t.cropMarksLabel} hint={t.cropMarksHint}>
              <input
                type="checkbox"
                checked={cropMarks}
                onChange={(e) => setCropMarks(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>

            <OptionRow label={t.registrationLabel} hint={t.registrationHint}>
              <input
                type="checkbox"
                checked={registrationMarks}
                onChange={(e) => setRegistrationMarks(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>

            <OptionRow label={t.colorBarLabel} hint={t.colorBarHint}>
              <input
                type="checkbox"
                checked={colorBar}
                onChange={(e) => setColorBar(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>
          </div>
        )}

        {file && (
          <p className="text-center text-sm text-ink-500">{t.boxesSummary(trimWmm, trimHmm, bleedMm)}</p>
        )}

        {file && (
          <Button onClick={build} className="bouton-final self-center">
            {t.buildButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
