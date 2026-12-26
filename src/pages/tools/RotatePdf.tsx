import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { RotateCw } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { baseName, downloadBlob, loadPdf, parsePageRanges, readFileBytes, savePdf } from '../../lib/pdf'
import { formaterPlages } from '../../lib/plages'
import { ToolShell } from '../../components/ToolShell'
import { SelecteurPages } from '../../components/SelecteurPages'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  ResultPanel,
  SegmentedControl,
  SelectField,
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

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

const tool = getTool('pivoter')!

type Angle = '90' | '180' | '270'

/** Orientation d'une page d'après ses dimensions — même critère que dans ResizePdf.tsx. */
type Orientation = 'portrait' | 'landscape'

/** Filtre « Pages concernées », combiné à la plage saisie (intersection des deux). */
type PagesFiltre = 'all' | 'portrait' | 'landscape' | 'even' | 'odd'

interface Copy {
  angleOptions: { value: Angle; label: string }[]
  dropLabelReplace: string
  dropLabelInitial: string
  dropHint: string
  pageWord: (n: number) => string
  inFile: string
  angleLabel: string
  angleHint: string
  pagesFilterField: string
  pagesFilterOptions: { value: PagesFiltre; label: string }[]
  rangeLabel: string
  rangeHint: string
  rangePlaceholder: string
  rangeInvalid: string
  rangeEmptyError: string
  targetCount: (n: number) => string
  applyLabel: string
  busyRotating: string
  encryptedError: string
  openError: string
  rotateError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Remplacer le PDF',
    dropLabelInitial: 'Déposez votre PDF ici',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    inFile: 'dans',
    angleLabel: 'Angle de rotation',
    angleHint: 'Appliqué aux pages sélectionnées ci-dessous.',
    pagesFilterField: 'Pages concernées',
    pagesFilterOptions: [
      { value: 'all', label: 'Toutes' },
      { value: 'portrait', label: 'Portrait seulement' },
      { value: 'landscape', label: 'Paysage seulement' },
      { value: 'even', label: 'Paires' },
      { value: 'odd', label: 'Impaires' },
    ],
    rangeLabel: 'Pages à pivoter',
    rangeHint: 'Vide = toutes les pages. Exemple : 1-3, 5, 8-10',
    rangePlaceholder: 'Toutes les pages',
    rangeInvalid: 'Cette plage ne correspond à aucune page du document.',
    rangeEmptyError: 'Aucune page valide dans la plage indiquée.',
    targetCount: (n) => `${n} page${n > 1 ? 's' : ''} seront pivotée${n > 1 ? 's' : ''}.`,
    applyLabel: 'Appliquer la rotation',
    busyRotating: 'Rotation de vos pages…',
    encryptedError: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    openError: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    rotateError: 'Impossible de pivoter ce document. Réessayez.',
  },
  de: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'PDF ersetzen',
    dropLabelInitial: 'Legen Sie Ihr PDF hier ab',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    inFile: 'in',
    angleLabel: 'Drehwinkel',
    angleHint: 'Wird auf die unten ausgewählten Seiten angewendet.',
    pagesFilterField: 'Betroffene Seiten',
    pagesFilterOptions: [
      { value: 'all', label: 'Alle' },
      { value: 'portrait', label: 'Nur Hochformat' },
      { value: 'landscape', label: 'Nur Querformat' },
      { value: 'even', label: 'Gerade' },
      { value: 'odd', label: 'Ungerade' },
    ],
    rangeLabel: 'Zu drehende Seiten',
    rangeHint: 'Leer = alle Seiten. Beispiel: 1-3, 5, 8-10',
    rangePlaceholder: 'Alle Seiten',
    rangeInvalid: 'Dieser Bereich entspricht keiner Seite des Dokuments.',
    rangeEmptyError: 'Keine gültige Seite im angegebenen Bereich.',
    targetCount: (n) => `${n} Seite${n > 1 ? 'n' : ''} werden gedreht.`,
    applyLabel: 'Drehung anwenden',
    busyRotating: 'Ihre Seiten werden gedreht…',
    encryptedError: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    openError: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    rotateError: 'Dieses Dokument kann nicht gedreht werden. Versuchen Sie es erneut.',
  },
  it: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Sostituisci il PDF',
    dropLabelInitial: 'Depositi qui il Suo PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    inFile: 'in',
    angleLabel: 'Angolo di rotazione',
    angleHint: 'Applicato alle pagine selezionate qui sotto.',
    pagesFilterField: 'Pagine interessate',
    pagesFilterOptions: [
      { value: 'all', label: 'Tutte' },
      { value: 'portrait', label: 'Solo verticali' },
      { value: 'landscape', label: 'Solo orizzontali' },
      { value: 'even', label: 'Pari' },
      { value: 'odd', label: 'Dispari' },
    ],
    rangeLabel: 'Pagine da ruotare',
    rangeHint: 'Vuoto = tutte le pagine. Esempio: 1-3, 5, 8-10',
    rangePlaceholder: 'Tutte le pagine',
    rangeInvalid: 'Questo intervallo non corrisponde a nessuna pagina del documento.',
    rangeEmptyError: 'Nessuna pagina valida nell’intervallo indicato.',
    targetCount: (n) => `${n} pagin${n > 1 ? 'e' : 'a'} ${n > 1 ? 'saranno ruotate' : 'sarà ruotata'}.`,
    applyLabel: 'Applica la rotazione',
    busyRotating: 'Rotazione delle Sue pagine in corso…',
    encryptedError: 'Questo PDF è protetto da password e non può essere aperto.',
    openError: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    rotateError: 'Impossibile ruotare questo documento. Riprovi.',
  },
  en: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Replace the PDF',
    dropLabelInitial: 'Drop your PDF here',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    inFile: 'in',
    angleLabel: 'Rotation angle',
    angleHint: 'Applied to the pages selected below.',
    pagesFilterField: 'Pages affected',
    pagesFilterOptions: [
      { value: 'all', label: 'All' },
      { value: 'portrait', label: 'Portrait only' },
      { value: 'landscape', label: 'Landscape only' },
      { value: 'even', label: 'Even' },
      { value: 'odd', label: 'Odd' },
    ],
    rangeLabel: 'Pages to rotate',
    rangeHint: 'Empty = all pages. Example: 1-3, 5, 8-10',
    rangePlaceholder: 'All pages',
    rangeInvalid: 'This range does not match any page in the document.',
    rangeEmptyError: 'No valid page in the specified range.',
    targetCount: (n) => `${n} page${n > 1 ? 's' : ''} will be rotated.`,
    applyLabel: 'Apply rotation',
    busyRotating: 'Rotating your pages…',
    encryptedError: 'This PDF is password-protected and cannot be opened.',
    openError: 'This file cannot be opened. Check that it is a valid PDF.',
    rotateError: 'This document cannot be rotated. Try again.',
  },
  es: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Reemplazar el PDF',
    dropLabelInitial: 'Suelte aquí su PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    inFile: 'en',
    angleLabel: 'Ángulo de rotación',
    angleHint: 'Se aplica a las páginas seleccionadas a continuación.',
    pagesFilterField: 'Páginas afectadas',
    pagesFilterOptions: [
      { value: 'all', label: 'Todas' },
      { value: 'portrait', label: 'Solo vertical' },
      { value: 'landscape', label: 'Solo horizontal' },
      { value: 'even', label: 'Pares' },
      { value: 'odd', label: 'Impares' },
    ],
    rangeLabel: 'Páginas por rotar',
    rangeHint: 'Vacío = todas las páginas. Ejemplo: 1-3, 5, 8-10',
    rangePlaceholder: 'Todas las páginas',
    rangeInvalid: 'Este intervalo no corresponde a ninguna página del documento.',
    rangeEmptyError: 'Ninguna página válida en el intervalo indicado.',
    targetCount: (n) => `Se rotará${n !== 1 ? 'n' : ''} ${n} página${n !== 1 ? 's' : ''}.`,
    applyLabel: 'Aplicar la rotación',
    busyRotating: 'Rotando sus páginas…',
    encryptedError: 'Este PDF está protegido con contraseña y no puede abrirse.',
    openError: 'No se puede abrir este archivo. Compruebe que se trata de un PDF válido.',
    rotateError: 'No se puede rotar este documento. Vuelva a intentarlo.',
  },
  pt: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Substituir o PDF',
    dropLabelInitial: 'Solte aqui o seu PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    inFile: 'em',
    angleLabel: 'Ângulo de rotação',
    angleHint: 'Aplicado às páginas selecionadas abaixo.',
    pagesFilterField: 'Páginas afetadas',
    pagesFilterOptions: [
      { value: 'all', label: 'Todas' },
      { value: 'portrait', label: 'Somente retrato' },
      { value: 'landscape', label: 'Somente paisagem' },
      { value: 'even', label: 'Pares' },
      { value: 'odd', label: 'Ímpares' },
    ],
    rangeLabel: 'Páginas a girar',
    rangeHint: 'Vazio = todas as páginas. Exemplo: 1-3, 5, 8-10',
    rangePlaceholder: 'Todas as páginas',
    rangeInvalid: 'Este intervalo não corresponde a nenhuma página do documento.',
    rangeEmptyError: 'Nenhuma página válida no intervalo indicado.',
    targetCount: (n) => `${n} página${n !== 1 ? 's serão giradas' : ' será girada'}.`,
    applyLabel: 'Aplicar a rotação',
    busyRotating: 'Girando suas páginas…',
    encryptedError: 'Este PDF está protegido por senha e não pode ser aberto.',
    openError: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    rotateError: 'Não foi possível girar este documento. Tente novamente.',
  },
  hi: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'PDF बदलें',
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    inFile: '— फ़ाइल:',
    angleLabel: 'घुमाव का कोण',
    angleHint: 'नीचे चुने गए पृष्ठों पर लागू होता है।',
    pagesFilterField: 'संबंधित पृष्ठ',
    pagesFilterOptions: [
      { value: 'all', label: 'सभी' },
      { value: 'portrait', label: 'सिर्फ़ पोर्ट्रेट' },
      { value: 'landscape', label: 'सिर्फ़ लैंडस्केप' },
      { value: 'even', label: 'सम' },
      { value: 'odd', label: 'विषम' },
    ],
    rangeLabel: 'घुमाने वाले पृष्ठ',
    rangeHint: 'खाली = सभी पृष्ठ। उदाहरण: 1-3, 5, 8-10',
    rangePlaceholder: 'सभी पृष्ठ',
    rangeInvalid: 'यह सीमा दस्तावेज़ के किसी भी पृष्ठ से मेल नहीं खाती।',
    rangeEmptyError: 'बताई गई सीमा में कोई सही पृष्ठ नहीं है।',
    targetCount: (n) => `${n} पृष्ठ घुमाए जाएँगे।`,
    applyLabel: 'घुमाव लागू करें',
    busyRotating: 'आपके पृष्ठ घुमाए जा रहे हैं…',
    encryptedError: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    openError: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    rotateError: 'यह दस्तावेज़ घुमाया नहीं जा सका। फिर से कोशिश करें।',
  },
  ar: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'استبدال ملف PDF',
    dropLabelInitial: 'أفلت ملف PDF هنا',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    inFile: 'في',
    angleLabel: 'زاوية التدوير',
    angleHint: 'تُطبَّق على الصفحات المحددة أدناه.',
    pagesFilterField: 'الصفحات المعنية',
    pagesFilterOptions: [
      { value: 'all', label: 'الكل' },
      { value: 'portrait', label: 'العمودية فقط' },
      { value: 'landscape', label: 'الأفقية فقط' },
      { value: 'even', label: 'الزوجية' },
      { value: 'odd', label: 'الفردية' },
    ],
    rangeLabel: 'الصفحات المراد تدويرها',
    rangeHint: 'فارغ = كل الصفحات. مثال: 1-3, 5, 8-10',
    rangePlaceholder: 'كل الصفحات',
    rangeInvalid: 'لا يطابق هذا النطاق أي صفحة من المستند.',
    rangeEmptyError: 'لا توجد صفحة صالحة في النطاق المحدد.',
    targetCount: (n) => `ستُدوَّر ${formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}.`,
    applyLabel: 'تطبيق التدوير',
    busyRotating: 'جارٍ تدوير صفحاتك…',
    encryptedError: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    openError: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    rotateError: 'تعذّر تدوير هذا المستند. أعد المحاولة.',
  },
  th: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'เปลี่ยน PDF',
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    inFile: 'ใน',
    angleLabel: 'มุมการหมุน',
    angleHint: 'ใช้กับหน้าที่เลือกด้านล่าง',
    pagesFilterField: 'หน้าที่เกี่ยวข้อง',
    pagesFilterOptions: [
      { value: 'all', label: 'ทั้งหมด' },
      { value: 'portrait', label: 'เฉพาะแนวตั้ง' },
      { value: 'landscape', label: 'เฉพาะแนวนอน' },
      { value: 'even', label: 'หน้าคู่' },
      { value: 'odd', label: 'หน้าคี่' },
    ],
    rangeLabel: 'หน้าที่ต้องการหมุน',
    rangeHint: 'เว้นว่าง = ทุกหน้า ตัวอย่าง: 1-3, 5, 8-10',
    rangePlaceholder: 'ทุกหน้า',
    rangeInvalid: 'ช่วงนี้ไม่ตรงกับหน้าใดของเอกสาร',
    rangeEmptyError: 'ไม่มีหน้าที่ถูกต้องในช่วงที่ระบุ',
    targetCount: (n) => `จะหมุน ${n} หน้า`,
    applyLabel: 'ใช้การหมุน',
    busyRotating: 'กำลังหมุนหน้าของคุณ…',
    encryptedError: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    openError: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    rotateError: 'หมุนเอกสารนี้ไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'PDFを置き換える',
    dropLabelInitial: 'ここにPDFをドロップ',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    inFile: '—',
    angleLabel: '回転角度',
    angleHint: '下で選択したページに適用されます。',
    pagesFilterField: '対象のページ',
    pagesFilterOptions: [
      { value: 'all', label: 'すべて' },
      { value: 'portrait', label: '縦向きのみ' },
      { value: 'landscape', label: '横向きのみ' },
      { value: 'even', label: '偶数' },
      { value: 'odd', label: '奇数' },
    ],
    rangeLabel: '回転するページ',
    rangeHint: '空欄の場合はすべてのページです。例：1-3, 5, 8-10',
    rangePlaceholder: 'すべてのページ',
    rangeInvalid: 'この範囲に該当するページは、ドキュメントにありません。',
    rangeEmptyError: '指定した範囲に、有効なページがありません。',
    targetCount: (n) => `${n}ページが回転されます。`,
    applyLabel: '回転を適用',
    busyRotating: 'ページを回転しています…',
    encryptedError: 'このPDFはパスワードで保護されているため、開けません。',
    openError: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    rotateError: 'このドキュメントを回転できませんでした。もう一度お試しください。',
  },
  uk: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Замінити PDF',
    dropLabelInitial: 'Перетягніть сюди Ваш PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    inFile: 'у',
    angleLabel: 'Кут повороту',
    angleHint: 'Застосовується до сторінок, вибраних нижче.',
    pagesFilterField: 'Охоплені сторінки',
    pagesFilterOptions: [
      { value: 'all', label: 'Усі' },
      { value: 'portrait', label: 'Лише книжкові' },
      { value: 'landscape', label: 'Лише альбомні' },
      { value: 'even', label: 'Парні' },
      { value: 'odd', label: 'Непарні' },
    ],
    rangeLabel: 'Сторінки для повороту',
    rangeHint: 'Порожнє поле = усі сторінки. Приклад: 1-3, 5, 8-10',
    rangePlaceholder: 'Усі сторінки',
    rangeInvalid: 'Цей діапазон не відповідає жодній сторінці документа.',
    rangeEmptyError: 'У вказаному діапазоні немає жодної дійсної сторінки.',
    targetCount: (n) => `Сторінок буде повернуто: ${n}.`,
    applyLabel: 'Застосувати поворот',
    busyRotating: 'Поворот Ваших сторінок…',
    encryptedError: 'Цей PDF захищено паролем, і його не можна відкрити.',
    openError: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    rotateError: 'Не вдалося повернути цей документ. Спробуйте ще раз.',
  },
  ko: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'PDF 바꾸기',
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    inFile: '파일 내',
    angleLabel: '회전 각도',
    angleHint: '아래에서 선택한 페이지에 적용됩니다.',
    pagesFilterField: '대상 페이지',
    pagesFilterOptions: [
      { value: 'all', label: '모두' },
      { value: 'portrait', label: '세로 페이지만' },
      { value: 'landscape', label: '가로 페이지만' },
      { value: 'even', label: '짝수' },
      { value: 'odd', label: '홀수' },
    ],
    rangeLabel: '회전할 페이지',
    rangeHint: '비워 두면 모든 페이지입니다. 예: 1-3, 5, 8-10',
    rangePlaceholder: '모든 페이지',
    rangeInvalid: '이 범위에 해당하는 페이지가 문서에 없습니다.',
    rangeEmptyError: '지정한 범위에 유효한 페이지가 없습니다.',
    targetCount: (n) => `${n}페이지를 회전합니다.`,
    applyLabel: '회전 적용',
    busyRotating: '페이지를 회전하는 중…',
    encryptedError: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    openError: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    rotateError: '이 문서를 회전할 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Заменить PDF',
    dropLabelInitial: 'Перетащите сюда ваш PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    inFile: 'в',
    angleLabel: 'Угол поворота',
    angleHint: 'Применяется к страницам, выбранным ниже.',
    pagesFilterField: 'Какие страницы',
    pagesFilterOptions: [
      { value: 'all', label: 'Все' },
      { value: 'portrait', label: 'Только книжные' },
      { value: 'landscape', label: 'Только альбомные' },
      { value: 'even', label: 'Чётные' },
      { value: 'odd', label: 'Нечётные' },
    ],
    rangeLabel: 'Страницы для поворота',
    rangeHint: 'Пусто = все страницы. Пример: 1-3, 5, 8-10',
    rangePlaceholder: 'Все страницы',
    rangeInvalid: 'Этот диапазон не соответствует ни одной странице документа.',
    rangeEmptyError: 'В указанном диапазоне нет допустимых страниц.',
    targetCount: (n) => `Будет повёрнуто страниц: ${n}.`,
    applyLabel: 'Применить поворот',
    busyRotating: 'Поворот ваших страниц…',
    encryptedError: 'Этот PDF защищён паролем и не может быть открыт.',
    openError: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    rotateError: 'Не удалось повернуть этот документ. Повторите попытку.',
  },
  zh: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: '更换 PDF',
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    inFile: '于',
    angleLabel: '旋转角度',
    angleHint: '应用于下方所选的页面。',
    pagesFilterField: '涉及的页面',
    pagesFilterOptions: [
      { value: 'all', label: '全部' },
      { value: 'portrait', label: '仅纵向页面' },
      { value: 'landscape', label: '仅横向页面' },
      { value: 'even', label: '偶数页' },
      { value: 'odd', label: '奇数页' },
    ],
    rangeLabel: '要旋转的页面',
    rangeHint: '留空表示所有页面。例如：1-3, 5, 8-10',
    rangePlaceholder: '所有页面',
    rangeInvalid: '此范围与文档中的任何页面都不对应。',
    rangeEmptyError: '所指定的范围内没有有效的页面。',
    targetCount: (n) => `将旋转 ${n} 页。`,
    applyLabel: '应用旋转',
    busyRotating: '正在旋转您的页面…',
    encryptedError: '此 PDF 受密码保护，无法打开。',
    openError: '无法打开此文件。请确认它是有效的 PDF。',
    rotateError: '无法旋转此文档。请重试。',
  },
  pl: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Zastąp plik PDF',
    dropLabelInitial: 'Upuść tutaj swój plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    inFile: 'w',
    angleLabel: 'Kąt obrotu',
    angleHint: 'Zastosowany do stron wybranych poniżej.',
    pagesFilterField: 'Strony objęte zmianą',
    pagesFilterOptions: [
      { value: 'all', label: 'Wszystkie' },
      { value: 'portrait', label: 'Tylko pionowe' },
      { value: 'landscape', label: 'Tylko poziome' },
      { value: 'even', label: 'Parzyste' },
      { value: 'odd', label: 'Nieparzyste' },
    ],
    rangeLabel: 'Strony do obrócenia',
    rangeHint: 'Puste = wszystkie strony. Przykład: 1-3, 5, 8-10',
    rangePlaceholder: 'Wszystkie strony',
    rangeInvalid: 'Ten zakres nie odpowiada żadnej stronie dokumentu.',
    rangeEmptyError: 'Brak prawidłowej strony w podanym zakresie.',
    targetCount: (n) => `Do obrócenia: ${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}.`,
    applyLabel: 'Zastosuj obrót',
    busyRotating: 'Obracanie stron…',
    encryptedError: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    openError: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    rotateError: 'Nie udało się obrócić tego dokumentu. Spróbuj ponownie.',
  },
  tr: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'PDF’i değiştir',
    dropLabelInitial: 'PDF’inizi buraya bırakın',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    inFile: 'içinde',
    angleLabel: 'Döndürme açısı',
    angleHint: 'Aşağıda seçilen sayfalara uygulanır.',
    pagesFilterField: 'Etkilenen sayfalar',
    pagesFilterOptions: [
      { value: 'all', label: 'Tümü' },
      { value: 'portrait', label: 'Yalnızca dikey' },
      { value: 'landscape', label: 'Yalnızca yatay' },
      { value: 'even', label: 'Çift' },
      { value: 'odd', label: 'Tek' },
    ],
    rangeLabel: 'Döndürülecek sayfalar',
    rangeHint: 'Boş = tüm sayfalar. Örnek: 1-3, 5, 8-10',
    rangePlaceholder: 'Tüm sayfalar',
    rangeInvalid: 'Bu aralık belgenin hiçbir sayfasına uymuyor.',
    rangeEmptyError: 'Belirtilen aralıkta geçerli sayfa yok.',
    targetCount: (n) => `${n} sayfa döndürülecek.`,
    applyLabel: 'Döndürmeyi uygula',
    busyRotating: 'Sayfalarınız döndürülüyor…',
    encryptedError: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    openError: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    rotateError: 'Bu belge döndürülemedi. Lütfen tekrar deneyin.',
  },
  id: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Ganti PDF',
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: () => 'halaman',
    inFile: 'di',
    angleLabel: 'Sudut rotasi',
    angleHint: 'Diterapkan pada halaman yang dipilih di bawah.',
    pagesFilterField: 'Halaman terkait',
    pagesFilterOptions: [
      { value: 'all', label: 'Semua' },
      { value: 'portrait', label: 'Hanya potret' },
      { value: 'landscape', label: 'Hanya lanskap' },
      { value: 'even', label: 'Genap' },
      { value: 'odd', label: 'Ganjil' },
    ],
    rangeLabel: 'Halaman yang diputar',
    rangeHint: 'Kosong = semua halaman. Contoh: 1-3, 5, 8-10',
    rangePlaceholder: 'Semua halaman',
    rangeInvalid: 'Rentang ini tidak sesuai dengan halaman mana pun dalam dokumen.',
    rangeEmptyError: 'Tidak ada halaman valid dalam rentang yang ditentukan.',
    targetCount: (n) => `${n} halaman akan diputar.`,
    applyLabel: 'Terapkan rotasi',
    busyRotating: 'Memutar halaman Anda…',
    encryptedError: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    openError: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    rotateError: 'Dokumen ini tidak dapat diputar. Coba lagi.',
  },
  nl: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'PDF vervangen',
    dropLabelInitial: 'Sleep hier uw PDF naartoe',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? "pagina's" : 'pagina'),
    inFile: 'in',
    angleLabel: 'Rotatiehoek',
    angleHint: 'Toegepast op de hieronder geselecteerde pagina’s.',
    pagesFilterField: 'Betrokken pagina’s',
    pagesFilterOptions: [
      { value: 'all', label: 'Alle' },
      { value: 'portrait', label: 'Alleen staand' },
      { value: 'landscape', label: 'Alleen liggend' },
      { value: 'even', label: 'Even' },
      { value: 'odd', label: 'Oneven' },
    ],
    rangeLabel: 'Te roteren pagina’s',
    rangeHint: 'Leeg = alle pagina’s. Voorbeeld: 1-3, 5, 8-10',
    rangePlaceholder: 'Alle pagina’s',
    rangeInvalid: 'Dit bereik komt niet overeen met een pagina van het document.',
    rangeEmptyError: 'Geen geldige pagina in het opgegeven bereik.',
    targetCount: (n) => `${n} pagina${n !== 1 ? "'s worden geroteerd" : ' wordt geroteerd'}.`,
    applyLabel: 'Rotatie toepassen',
    busyRotating: 'Uw pagina’s worden geroteerd…',
    encryptedError: 'Deze PDF is beveiligd met een wachtwoord en kan niet worden geopend.',
    openError: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    rotateError: 'Dit document kan niet worden geroteerd. Probeer het opnieuw.',
  },
  vi: {
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    dropLabelReplace: 'Thay thế PDF',
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: (_n) => 'trang',
    inFile: 'trong',
    angleLabel: 'Góc xoay',
    angleHint: 'Áp dụng cho các trang được chọn bên dưới.',
    pagesFilterField: 'Trang liên quan',
    pagesFilterOptions: [
      { value: 'all', label: 'Tất cả' },
      { value: 'portrait', label: 'Chỉ trang dọc' },
      { value: 'landscape', label: 'Chỉ trang ngang' },
      { value: 'even', label: 'Trang chẵn' },
      { value: 'odd', label: 'Trang lẻ' },
    ],
    rangeLabel: 'Trang cần xoay',
    rangeHint: 'Để trống = tất cả các trang. Ví dụ: 1-3, 5, 8-10',
    rangePlaceholder: 'Tất cả các trang',
    rangeInvalid: 'Phạm vi này không khớp với trang nào trong tài liệu.',
    rangeEmptyError: 'Không có trang hợp lệ nào trong phạm vi đã chỉ định.',
    targetCount: (n) => `${n} trang sẽ được xoay.`,
    applyLabel: 'Áp dụng xoay',
    busyRotating: 'Đang xoay các trang của bạn…',
    encryptedError: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    openError: 'Không thể mở tệp này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    rotateError: 'Không thể xoay tài liệu này. Hãy thử lại.',
  },
}

export default function RotatePdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  // Orientation de chaque page, calculée une fois à l'ouverture (même critère
  // que ResizePdf.tsx : largeur > hauteur = paysage), pour le filtre ci-dessous.
  const [orientations, setOrientations] = useState<Orientation[]>([])
  const [angle, setAngle] = useState<Angle>('90')
  const [pagesFilter, setPagesFilter] = useState<PagesFiltre>('all')
  const [range, setRange] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const encryptedMessage = (e: unknown, fallback: string): string =>
    e instanceof Error && /encrypted/i.test(e.message) ? t.encryptedError : fallback

  const handleFile = async (f: File) => {
    setError('')
    try {
      const raw = await readFileBytes(f)
      const doc = await loadPdf(raw)
      setBytes(raw)
      setFile(f)
      setFileMeta({ name: f.name, size: f.size })
      setPageCount(doc.getPageCount())
      setOrientations(
        doc.getPages().map((p) => (p.getSize().width > p.getSize().height ? 'landscape' : 'portrait')),
      )
      setRange('')
      setPagesFilter('all')
      setResult(null)
      setState('ready')
    } catch (e) {
      setError(encryptedMessage(e, t.openError))
    }
  }

  const reset = () => {
    setFile(null)
    setBytes(null)
    setFileMeta(null)
    setPageCount(0)
    setOrientations([])
    setAngle('90')
    setPagesFilter('all')
    setRange('')
    setResult(null)
    setError('')
    setState('idle')
  }

  const trimmedRange = range.trim()
  // Plage saisie ou cliquée dans SelecteurPages — c'est elle que la sélection
  // par vignettes modifie, indépendamment du filtre ci-dessous.
  const baseIndices = trimmedRange
    ? parsePageRanges(trimmedRange, pageCount)
    : Array.from({ length: pageCount }, (_, i) => i)
  const rangeInvalid = trimmedRange.length > 0 && baseIndices.length === 0
  // Filtre « Pages concernées », combiné à la plage par intersection.
  const targetIndices = baseIndices.filter((i) => {
    if (pagesFilter === 'portrait') return orientations[i] === 'portrait'
    if (pagesFilter === 'landscape') return orientations[i] === 'landscape'
    if (pagesFilter === 'even') return i % 2 === 1
    if (pagesFilter === 'odd') return i % 2 === 0
    return true
  })
  const targetSet = new Set(targetIndices)

  const apply = async () => {
    if (!bytes) return
    if (targetIndices.length === 0) {
      setError(t.rangeEmptyError)
      return
    }
    setState('working')
    setError('')
    try {
      const { degrees } = await chargerPdfLib()
      const doc = await loadPdf(bytes)
      const delta = parseInt(angle, 10)
      doc.getPages().forEach((page, i) => {
        if (!targetSet.has(i)) return
        const current = page.getRotation().angle
        page.setRotation(degrees((current + delta) % 360))
      })
      setResult(await savePdf(doc))
      setState('done')
    } catch (e) {
      setError(encryptedMessage(e, t.rotateError))
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyRotating} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `pivote-${baseName(fileMeta.name)}.pdf`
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
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabelInitial}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && (
          <>
            <p className="text-sm text-ink-500">
              <span className="font-semibold text-ink-900">{pageCount}</span>{' '}
              {t.pageWord(pageCount)} {t.inFile} {fileMeta.name}
            </p>

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <OptionRow label={t.angleLabel} hint={t.angleHint}>
                <SegmentedControl value={angle} onChange={setAngle} options={t.angleOptions} />
              </OptionRow>
              <OptionRow label={t.pagesFilterField}>
                <SelectField
                  value={pagesFilter}
                  onChange={(e) => setPagesFilter(e.target.value as PagesFiltre)}
                  options={t.pagesFilterOptions}
                />
              </OptionRow>
              <OptionRow label={t.rangeLabel} hint={t.rangeHint}>
                <TextField
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                  placeholder={t.rangePlaceholder}
                  className="w-56"
                />
              </OptionRow>
            </div>

            {rangeInvalid && <ErrorNote message={t.rangeInvalid} />}

            {file && (
              <SelecteurPages
                file={file}
                pageCount={pageCount}
                selection={baseIndices}
                onSelection={(ix) => setRange(formaterPlages(ix))}
              />
            )}

            <p className="text-center text-sm text-ink-500">{t.targetCount(targetIndices.length)}</p>

            <Button
              onClick={apply}
              disabled={targetIndices.length === 0}
              className="bouton-final self-center"
            >
              <RotateCw className="size-4" />
              {t.applyLabel}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
