import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Columns2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, formatBytes, loadPdf, readFileBytes } from '../../lib/pdf'
import { couperEnDeux, type Sens } from '../../lib/demi-pages'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, SegmentedControl } from '../../components/tool-ui'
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

const tool = getTool('couper-en-deux')!

interface Copy {
  dropLabel: string
  fileInfo: (taille: string, pages: number) => string
  sensLabel: string
  sensHint: string
  sensOptions: { value: Sens; label: string }[]
  ordreLabel: string
  ordreHint: string
  ordreOptions: (sens: Sens) => { value: 'normal' | 'inverse'; label: string }[]
  doublesLabel: string
  doublesHint: (sens: Sens) => string
  cutButton: string
  busy: string
  bilan: (avant: number, apres: number, coupees: number) => string
  errorEncrypted: string
  errorGeneric: string
  suffixe: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à couper',
    fileInfo: (taille, pages) => `${taille} — ${pages} page${pages > 1 ? 's' : ''}`,
    sensLabel: 'Couper',
    sensHint: 'Gauche et droite pour un livre ou un cahier scanné ouvert ; haut et bas pour une feuille pliée en travers.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Gauche | droite' },
      { value: 'haut-bas', label: 'Haut / bas' },
    ],
    ordreLabel: 'Ordre des moitiés',
    ordreHint: 'Inversez pour un document qui se lit de droite à gauche.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Gauche puis droite' },
            { value: 'inverse', label: 'Droite puis gauche' },
          ]
        : [
            { value: 'normal', label: 'Haut puis bas' },
            { value: 'inverse', label: 'Bas puis haut' },
          ],
    doublesLabel: 'Ne couper que les pages doubles',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Seules les pages en paysage sont coupées : une couverture scannée seule reste entière.'
        : 'Seules les pages en portrait sont coupées.',
    cutButton: 'Couper les pages',
    busy: 'Découpe des pages…',
    bilan: (avant, apres, coupees) =>
      `${coupees} page${coupees > 1 ? 's' : ''} coupée${coupees > 1 ? 's' : ''} : ${avant} → ${apres} pages. Le texte reste sélectionnable.`,
    errorEncrypted: 'Ce PDF est protégé par un mot de passe. Déverrouillez-le d’abord avec l’outil « Déverrouiller PDF ».',
    errorGeneric: 'Impossible de couper ce PDF. Vérifiez qu’il s’ouvre normalement.',
    suffixe: 'pages-simples',
  },
  de: {
    dropLabel: 'PDF zum Teilen der Seiten ablegen',
    fileInfo: (taille, pages) => `${taille} — ${pages} Seite${pages > 1 ? 'n' : ''}`,
    sensLabel: 'Teilen',
    sensHint: 'Links und rechts für ein aufgeschlagen gescanntes Buch oder Heft; oben und unten für ein quer gefaltetes Blatt.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Links | rechts' },
      { value: 'haut-bas', label: 'Oben / unten' },
    ],
    ordreLabel: 'Reihenfolge der Hälften',
    ordreHint: 'Umkehren für ein Dokument, das von rechts nach links gelesen wird.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Links, dann rechts' },
            { value: 'inverse', label: 'Rechts, dann links' },
          ]
        : [
            { value: 'normal', label: 'Oben, dann unten' },
            { value: 'inverse', label: 'Unten, dann oben' },
          ],
    doublesLabel: 'Nur Doppelseiten teilen',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Nur Seiten im Querformat werden geteilt: Ein einzeln gescannter Umschlag bleibt ganz.'
        : 'Nur Seiten im Hochformat werden geteilt.',
    cutButton: 'Seiten teilen',
    busy: 'Seiten werden geteilt…',
    bilan: (avant, apres, coupees) =>
      `${coupees} Seite${coupees > 1 ? 'n' : ''} geteilt: ${avant} → ${apres} Seiten. Der Text bleibt markierbar.`,
    errorEncrypted: 'Dieses PDF ist passwortgeschützt. Entsperren Sie es zuerst mit dem Werkzeug „PDF-Passwort entfernen“.',
    errorGeneric: 'Dieses PDF kann nicht geteilt werden. Prüfen Sie, ob es sich normal öffnen lässt.',
    suffixe: 'einzelseiten',
  },
  it: {
    dropLabel: 'Depositi il PDF da dividere',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${pages > 1 ? 'pagine' : 'pagina'}`,
    sensLabel: 'Dividere',
    sensHint: 'Sinistra e destra per un libro o un quaderno scansionato aperto; alto e basso per un foglio piegato di traverso.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Sinistra | destra' },
      { value: 'haut-bas', label: 'Alto / basso' },
    ],
    ordreLabel: 'Ordine delle metà',
    ordreHint: 'Inverta per un documento che si legge da destra a sinistra.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Sinistra poi destra' },
            { value: 'inverse', label: 'Destra poi sinistra' },
          ]
        : [
            { value: 'normal', label: 'Alto poi basso' },
            { value: 'inverse', label: 'Basso poi alto' },
          ],
    doublesLabel: 'Dividere solo le pagine doppie',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Solo le pagine orizzontali vengono divise: una copertina scansionata da sola resta intera.'
        : 'Solo le pagine verticali vengono divise.',
    cutButton: 'Dividere le pagine',
    busy: 'Divisione delle pagine…',
    bilan: (avant, apres, coupees) =>
      `${coupees} ${coupees > 1 ? 'pagine divise' : 'pagina divisa'}: ${avant} → ${apres} pagine. Il testo resta selezionabile.`,
    errorEncrypted: 'Questo PDF è protetto da password. Lo sblocchi prima con lo strumento «Sbloccare PDF».',
    errorGeneric: 'Impossibile dividere questo PDF. Verifichi che si apra normalmente.',
    suffixe: 'pagine-singole',
  },
  en: {
    dropLabel: 'Drop the PDF to split in half',
    fileInfo: (taille, pages) => `${taille} — ${pages} page${pages > 1 ? 's' : ''}`,
    sensLabel: 'Cut',
    sensHint: 'Left and right for a book or notebook scanned open; top and bottom for a sheet folded across.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Left | right' },
      { value: 'haut-bas', label: 'Top / bottom' },
    ],
    ordreLabel: 'Order of the halves',
    ordreHint: 'Reverse it for a document read from right to left.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Left then right' },
            { value: 'inverse', label: 'Right then left' },
          ]
        : [
            { value: 'normal', label: 'Top then bottom' },
            { value: 'inverse', label: 'Bottom then top' },
          ],
    doublesLabel: 'Only cut double pages',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Only landscape pages are cut: a cover scanned on its own stays whole.'
        : 'Only portrait pages are cut.',
    cutButton: 'Cut the pages',
    busy: 'Cutting the pages…',
    bilan: (avant, apres, coupees) =>
      `${coupees} page${coupees > 1 ? 's' : ''} cut: ${avant} → ${apres} pages. The text stays selectable.`,
    errorEncrypted: 'This PDF is password-protected. Unlock it first with the “Unlock PDF” tool.',
    errorGeneric: 'This PDF cannot be cut. Check that it opens normally.',
    suffixe: 'single-pages',
  },
  es: {
    dropLabel: 'Suelte el PDF que quiere dividir',
    fileInfo: (taille, pages) => `${taille} — ${pages} página${pages !== 1 ? 's' : ''}`,
    sensLabel: 'Cortar',
    sensHint: 'Izquierda y derecha para un libro o cuaderno escaneado abierto; arriba y abajo para una hoja doblada de través.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Izquierda | derecha' },
      { value: 'haut-bas', label: 'Arriba / abajo' },
    ],
    ordreLabel: 'Orden de las mitades',
    ordreHint: 'Inviértalo para un documento que se lee de derecha a izquierda.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Izquierda y luego derecha' },
            { value: 'inverse', label: 'Derecha y luego izquierda' },
          ]
        : [
            { value: 'normal', label: 'Arriba y luego abajo' },
            { value: 'inverse', label: 'Abajo y luego arriba' },
          ],
    doublesLabel: 'Cortar solo las páginas dobles',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Solo se cortan las páginas horizontales: una portada escaneada sola queda entera.'
        : 'Solo se cortan las páginas verticales.',
    cutButton: 'Cortar las páginas',
    busy: 'Cortando las páginas…',
    bilan: (avant, apres, coupees) =>
      `${coupees} página${coupees !== 1 ? 's' : ''} cortada${coupees !== 1 ? 's' : ''}: ${avant} → ${apres} páginas. El texto sigue siendo seleccionable.`,
    errorEncrypted: 'Este PDF está protegido con contraseña. Desbloquéelo primero con la herramienta «Desbloquear PDF».',
    errorGeneric: 'No se puede cortar este PDF. Compruebe que se abra con normalidad.',
    suffixe: 'paginas-simples',
  },
  pt: {
    dropLabel: 'Solte o PDF que quer dividir',
    fileInfo: (taille, pages) => `${taille} — ${pages} página${pages !== 1 ? 's' : ''}`,
    sensLabel: 'Cortar',
    sensHint: 'Esquerda e direita para um livro ou caderno digitalizado aberto; em cima e embaixo para uma folha dobrada de través.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Esquerda | direita' },
      { value: 'haut-bas', label: 'Em cima / embaixo' },
    ],
    ordreLabel: 'Ordem das metades',
    ordreHint: 'Inverta para um documento que se lê da direita para a esquerda.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Esquerda depois direita' },
            { value: 'inverse', label: 'Direita depois esquerda' },
          ]
        : [
            { value: 'normal', label: 'Em cima depois embaixo' },
            { value: 'inverse', label: 'Embaixo depois em cima' },
          ],
    doublesLabel: 'Cortar só as páginas duplas',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Só as páginas em paisagem são cortadas: uma capa digitalizada sozinha fica inteira.'
        : 'Só as páginas em retrato são cortadas.',
    cutButton: 'Cortar as páginas',
    busy: 'Cortando as páginas…',
    bilan: (avant, apres, coupees) =>
      `${coupees} página${coupees !== 1 ? 's' : ''} cortada${coupees !== 1 ? 's' : ''}: ${avant} → ${apres} páginas. O texto continua selecionável.`,
    errorEncrypted: 'Este PDF está protegido por senha. Desbloqueie-o primeiro com a ferramenta «Desbloquear PDF».',
    errorGeneric: 'Não foi possível cortar este PDF. Verifique se ele abre normalmente.',
    suffixe: 'paginas-simples',
  },
  hi: {
    dropLabel: 'काटने वाली PDF यहाँ छोड़ें',
    fileInfo: (taille, pages) => `${taille} — ${pages} पृष्ठ`,
    sensLabel: 'काटना',
    sensHint: 'खुली किताब या स्कैन की हुई कॉपी के लिए बाएँ और दाएँ; आड़ी मुड़ी शीट के लिए ऊपर और नीचे।',
    sensOptions: [
      { value: 'gauche-droite', label: 'बाएँ | दाएँ' },
      { value: 'haut-bas', label: 'ऊपर / नीचे' },
    ],
    ordreLabel: 'हिस्सों का क्रम',
    ordreHint: 'जो दस्तावेज़ दाएँ से बाएँ पढ़ा जाता है, उसके लिए उलट दें।',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'पहले बायाँ, फिर दायाँ' },
            { value: 'inverse', label: 'पहले दायाँ, फिर बायाँ' },
          ]
        : [
            { value: 'normal', label: 'पहले ऊपर, फिर नीचे' },
            { value: 'inverse', label: 'पहले नीचे, फिर ऊपर' },
          ],
    doublesLabel: 'सिर्फ़ दोहरे पृष्ठ काटें',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'सिर्फ़ लैंडस्केप पृष्ठ काटे जाते हैं: अकेला स्कैन किया गया कवर पूरा रहता है।'
        : 'सिर्फ़ पोर्ट्रेट पृष्ठ काटे जाते हैं।',
    cutButton: 'पृष्ठ काटें',
    busy: 'पृष्ठ काटे जा रहे हैं…',
    bilan: (avant, apres, coupees) =>
      `${coupees} पृष्ठ काटे गए: ${avant} → ${apres} पृष्ठ। टेक्स्ट चुना जा सकता है।`,
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है। पहले इसे “PDF अनलॉक करें” टूल से अनलॉक करें।',
    errorGeneric: 'यह PDF काटी नहीं जा सकी। जाँच लें कि वह सामान्य रूप से खुलती है।',
    suffixe: 'single-pages',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد قصه',
    fileInfo: (taille, pages) => `${taille} — ${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    sensLabel: 'القص',
    sensHint: 'يسار ويمين لكتاب أو دفتر ممسوح ضوئيًا وهو مفتوح؛ وأعلى وأسفل لورقة مطوية بالعرض.',
    sensOptions: [
      { value: 'gauche-droite', label: 'يسار | يمين' },
      { value: 'haut-bas', label: 'أعلى / أسفل' },
    ],
    ordreLabel: 'ترتيب النصفين',
    ordreHint: 'اعكس الترتيب لمستند يُقرأ من اليمين إلى اليسار.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'اليسار ثم اليمين' },
            { value: 'inverse', label: 'اليمين ثم اليسار' },
          ]
        : [
            { value: 'normal', label: 'الأعلى ثم الأسفل' },
            { value: 'inverse', label: 'الأسفل ثم الأعلى' },
          ],
    doublesLabel: 'قص الصفحات المزدوجة فقط',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'لا تُقص إلا الصفحات الأفقية: يبقى غلاف ممسوح وحده كاملًا.'
        : 'لا تُقص إلا الصفحات العمودية.',
    cutButton: 'قص الصفحات',
    busy: 'جارٍ قص الصفحات…',
    bilan: (avant, apres, coupees) =>
      `تم قص ${formaAr(coupees, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}: من ${avant} إلى ${apres} صفحة. يبقى النص قابلًا للتحديد.`,
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور. أزل الحماية أولًا بأداة «إزالة كلمة مرور PDF».',
    errorGeneric: 'تعذّر قص ملف PDF هذا. تأكد من أنه يُفتح بشكل طبيعي.',
    suffixe: 'single-pages',
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการตัด',
    fileInfo: (taille, pages) => `${taille} — ${pages} หน้า`,
    sensLabel: 'ตัด',
    sensHint: 'ซ้ายและขวาสำหรับหนังสือหรือสมุดที่สแกนขณะเปิดอยู่ บนและล่างสำหรับแผ่นที่พับขวาง',
    sensOptions: [
      { value: 'gauche-droite', label: 'ซ้าย | ขวา' },
      { value: 'haut-bas', label: 'บน / ล่าง' },
    ],
    ordreLabel: 'ลำดับของแต่ละครึ่ง',
    ordreHint: 'สลับลำดับสำหรับเอกสารที่อ่านจากขวาไปซ้าย',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'ซ้ายแล้วขวา' },
            { value: 'inverse', label: 'ขวาแล้วซ้าย' },
          ]
        : [
            { value: 'normal', label: 'บนแล้วล่าง' },
            { value: 'inverse', label: 'ล่างแล้วบน' },
          ],
    doublesLabel: 'ตัดเฉพาะหน้าคู่',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'ตัดเฉพาะหน้าแนวนอน ปกที่สแกนเดี่ยวจะคงเป็นหน้าเต็ม'
        : 'ตัดเฉพาะหน้าแนวตั้ง',
    cutButton: 'ตัดหน้า',
    busy: 'กำลังตัดหน้า…',
    bilan: (avant, apres, coupees) =>
      `ตัดแล้ว ${coupees} หน้า: ${avant} → ${apres} หน้า ข้อความยังเลือกได้`,
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อนด้วยเครื่องมือ “ปลดล็อก PDF”',
    errorGeneric: 'ตัด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเปิดได้ตามปกติ',
    suffixe: 'pages-simples',
  },
  ja: {
    dropLabel: '分割するPDFをここにドロップ',
    fileInfo: (taille, pages) => `${taille} — ${pages}ページ`,
    sensLabel: '分割の向き',
    sensHint: '開いた状態でスキャンした本やノートには「左 | 右」、横向きに折った1枚の用紙には「上 / 下」を選びます。',
    sensOptions: [
      { value: 'gauche-droite', label: '左 | 右' },
      { value: 'haut-bas', label: '上 / 下' },
    ],
    ordreLabel: '半分にしたページの順序',
    ordreHint: '右から左へ読む書類では、順序を逆にしてください。',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: '左、次に右' },
            { value: 'inverse', label: '右、次に左' },
          ]
        : [
            { value: 'normal', label: '上、次に下' },
            { value: 'inverse', label: '下、次に上' },
          ],
    doublesLabel: '見開きのページだけを分割',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? '横向きのページだけが分割されます。単独でスキャンした表紙は、そのまま残ります。'
        : '縦向きのページだけが分割されます。',
    cutButton: 'ページを分割',
    busy: 'ページを分割しています…',
    bilan: (avant, apres, coupees) =>
      `${coupees}ページを分割しました：${avant} → ${apres}ページ。テキストは選択できるままです。`,
    errorEncrypted: 'このPDFはパスワードで保護されています。先に「PDFのロックを解除」ツールで解除してください。',
    errorGeneric: 'このPDFを分割できませんでした。通常どおり開けるかどうかご確認ください。',
    suffixe: 'single-pages',
  },
  uk: {
    dropLabel: 'Перетягніть PDF, який хочете розділити',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')}`,
    sensLabel: 'Розрізати',
    sensHint: 'Ліворуч і праворуч для відсканованої розкритої книги чи зошита; вгорі й внизу для аркуша, складеного впоперек.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Ліворуч | праворуч' },
      { value: 'haut-bas', label: 'Вгорі / внизу' },
    ],
    ordreLabel: 'Порядок половин',
    ordreHint: 'Змініть для документа, що читається справа наліво.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Спершу ліва, потім права' },
            { value: 'inverse', label: 'Спершу права, потім ліва' },
          ]
        : [
            { value: 'normal', label: 'Спершу верхня, потім нижня' },
            { value: 'inverse', label: 'Спершу нижня, потім верхня' },
          ],
    doublesLabel: 'Розрізати лише розвороти',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Розрізаються лише альбомні сторінки: окремо відсканована обкладинка залишається цілою.'
        : 'Розрізаються лише книжкові сторінки.',
    cutButton: 'Розрізати сторінки',
    busy: 'Розрізання сторінок…',
    bilan: (avant, apres, coupees) =>
      `Розрізано сторінок: ${coupees} (було ${avant}, стало ${apres}). Текст залишається придатним для виділення.`,
    errorEncrypted: 'Цей PDF захищено паролем. Спершу зніміть захист інструментом «Зняти пароль із PDF».',
    errorGeneric: 'Не вдалося розрізати цей PDF. Перевірте, чи він нормально відкривається.',
    suffixe: 'okremi-storinky',
  },
  ko: {
    dropLabel: '나눌 PDF를 놓으세요',
    fileInfo: (taille, pages) => `${taille} — ${pages}페이지`,
    sensLabel: '자르는 방향',
    sensHint: '펼쳐서 스캔한 책이나 노트는 왼쪽과 오른쪽으로, 가로로 접은 용지는 위와 아래로 나눕니다.',
    sensOptions: [
      { value: 'gauche-droite', label: '왼쪽 | 오른쪽' },
      { value: 'haut-bas', label: '위 / 아래' },
    ],
    ordreLabel: '나눈 페이지의 순서',
    ordreHint: '오른쪽에서 왼쪽으로 읽는 문서라면 순서를 바꾸세요.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: '왼쪽, 그다음 오른쪽' },
            { value: 'inverse', label: '오른쪽, 그다음 왼쪽' },
          ]
        : [
            { value: 'normal', label: '위, 그다음 아래' },
            { value: 'inverse', label: '아래, 그다음 위' },
          ],
    doublesLabel: '양면 페이지만 나누기',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? '가로 방향 페이지만 나눕니다. 혼자 스캔된 표지는 그대로 유지됩니다.'
        : '세로 방향 페이지만 나눕니다.',
    cutButton: '페이지 나누기',
    busy: '페이지를 나누는 중…',
    bilan: (avant, apres, coupees) =>
      `${coupees}페이지를 나눴습니다: ${avant}페이지 → ${apres}페이지. 텍스트는 계속 선택할 수 있습니다.`,
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있습니다. 먼저 「PDF 잠금 해제」 도구로 잠금을 해제해 주세요.',
    errorGeneric: '이 PDF를 나눌 수 없습니다. 정상적으로 열리는지 확인해 주세요.',
    suffixe: 'single-pages',
  },
  ru: {
    dropLabel: 'Перетащите PDF, который нужно разрезать',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')}`,
    sensLabel: 'Разрезать',
    sensHint: 'Слева и справа — для книги или тетради, отсканированной раскрытой; сверху и снизу — для листа, сложенного поперёк.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Слева | справа' },
      { value: 'haut-bas', label: 'Сверху / снизу' },
    ],
    ordreLabel: 'Порядок половинок',
    ordreHint: 'Поменяйте для документа, который читается справа налево.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Сначала левая, потом правая' },
            { value: 'inverse', label: 'Сначала правая, потом левая' },
          ]
        : [
            { value: 'normal', label: 'Сначала верхняя, потом нижняя' },
            { value: 'inverse', label: 'Сначала нижняя, потом верхняя' },
          ],
    doublesLabel: 'Разрезать только развороты',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Разрезаются только альбомные страницы: отдельно отсканированная обложка остаётся целой.'
        : 'Разрезаются только книжные страницы.',
    cutButton: 'Разрезать страницы',
    busy: 'Разрезание страниц…',
    bilan: (avant, apres, coupees) =>
      `Разрезано страниц: ${coupees}: было ${avant}, стало ${apres}. Текст остаётся доступным для выделения.`,
    errorEncrypted: 'Этот PDF защищён паролем. Сначала снимите защиту инструментом «Снять пароль с PDF».',
    errorGeneric: 'Не удалось разрезать этот PDF. Убедитесь, что он нормально открывается.',
    suffixe: 'otdelnye-stranitsy',
  },
  zh: {
    dropLabel: '请放入要对半切开的 PDF',
    fileInfo: (taille, pages) => `${taille}——${pages} 页`,
    sensLabel: '切开方式',
    sensHint: '左右切开，适用于摊开扫描的书本或笔记本；上下切开，适用于横向对折的纸张。',
    sensOptions: [
      { value: 'gauche-droite', label: '左 | 右' },
      { value: 'haut-bas', label: '上 / 下' },
    ],
    ordreLabel: '两半的顺序',
    ordreHint: '对于从右向左阅读的文档，请反过来选择。',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: '先左后右' },
            { value: 'inverse', label: '先右后左' },
          ]
        : [
            { value: 'normal', label: '先上后下' },
            { value: 'inverse', label: '先下后上' },
          ],
    doublesLabel: '只切开双页',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? '只切开横向的页面：单独扫描的封面会保持完整。'
        : '只切开纵向的页面。',
    cutButton: '切开页面',
    busy: '正在切开页面…',
    bilan: (avant, apres, coupees) =>
      `已切开 ${coupees} 页：${avant} → ${apres} 页。文字仍可选中。`,
    errorEncrypted: '此 PDF 受密码保护。请先用“解除 PDF 密码”工具将其解除。',
    errorGeneric: '无法切开此 PDF。请确认它能正常打开。',
    suffixe: 'pages-simples',
  },
  pl: {
    dropLabel: 'Upuść plik PDF, który chcesz podzielić',
    fileInfo: (taille, pages) => `${taille} — ${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'}`,
    sensLabel: 'Podziel',
    sensHint: 'Lewo i prawo dla zeskanowanej otwartej książki lub zeszytu; góra i dół dla kartki złożonej w poprzek.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Lewo | prawo' },
      { value: 'haut-bas', label: 'Góra / dół' },
    ],
    ordreLabel: 'Kolejność połówek',
    ordreHint: 'Odwróć dla dokumentu czytanego od prawej do lewej.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Najpierw lewa, potem prawa' },
            { value: 'inverse', label: 'Najpierw prawa, potem lewa' },
          ]
        : [
            { value: 'normal', label: 'Najpierw góra, potem dół' },
            { value: 'inverse', label: 'Najpierw dół, potem góra' },
          ],
    doublesLabel: 'Dziel tylko podwójne strony',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Dzielone są tylko strony w orientacji poziomej: pojedynczo zeskanowana okładka pozostaje w całości.'
        : 'Dzielone są tylko strony w orientacji pionowej.',
    cutButton: 'Podziel strony',
    busy: 'Dzielenie stron…',
    bilan: (avant, apres, coupees) =>
      `${coupees} ${coupees === 1 ? 'podzielona strona' : coupees % 10 >= 2 && coupees % 10 <= 4 && !(coupees % 100 >= 12 && coupees % 100 <= 14) ? 'podzielone strony' : 'podzielonych stron'}: ${avant} → ${apres} stron. Tekst pozostaje zaznaczalny.`,
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem. Najpierw odblokuj go narzędziem „Odblokuj plik PDF”.',
    errorGeneric: 'Nie udało się podzielić tego pliku PDF. Sprawdź, czy otwiera się normalnie.',
    suffixe: 'pojedyncze-strony',
  },
  tr: {
    dropLabel: 'Bölmek istediğiniz PDF’i bırakın',
    fileInfo: (taille, pages) => `${taille} — ${pages} sayfa`,
    sensLabel: 'Kesim yönü',
    sensHint: 'Açık taranmış bir kitap veya defter için sol/sağ; enine katlanmış bir yaprak için üst/alt.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Sol | sağ' },
      { value: 'haut-bas', label: 'Üst / alt' },
    ],
    ordreLabel: 'Yarıların sırası',
    ordreHint: 'Sağdan sola okunan bir belge için ters çevirin.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Önce sol sonra sağ' },
            { value: 'inverse', label: 'Önce sağ sonra sol' },
          ]
        : [
            { value: 'normal', label: 'Önce üst sonra alt' },
            { value: 'inverse', label: 'Önce alt sonra üst' },
          ],
    doublesLabel: 'Yalnızca çift sayfaları kes',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Yalnızca yatay sayfalar kesilir: tek başına taranmış bir kapak bütün kalır.'
        : 'Yalnızca dikey sayfalar kesilir.',
    cutButton: 'Sayfaları kes',
    busy: 'Sayfalar kesiliyor…',
    bilan: (avant, apres, coupees) =>
      `${coupees} sayfa kesildi: ${avant} → ${apres} sayfa. Metin seçilebilir kalır.`,
    errorEncrypted: 'Bu PDF parola ile korunuyor. Önce «PDF kilidini aç» aracıyla kilidini açın.',
    errorGeneric: 'Bu PDF kesilemedi. Normal şekilde açıldığından emin olun.',
    suffixe: 'tek-sayfalar',
  },
  id: {
    dropLabel: 'Letakkan PDF yang ingin dibagi',
    fileInfo: (taille, pages) => `${taille} — ${pages} halaman`,
    sensLabel: 'Potong',
    sensHint: 'Kiri dan kanan untuk buku atau buku catatan hasil pindai yang terbuka; atas dan bawah untuk lembar yang dilipat menyamping.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Kiri | kanan' },
      { value: 'haut-bas', label: 'Atas / bawah' },
    ],
    ordreLabel: 'Urutan separuh halaman',
    ordreHint: 'Balikkan untuk dokumen yang dibaca dari kanan ke kiri.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Kiri lalu kanan' },
            { value: 'inverse', label: 'Kanan lalu kiri' },
          ]
        : [
            { value: 'normal', label: 'Atas lalu bawah' },
            { value: 'inverse', label: 'Bawah lalu atas' },
          ],
    doublesLabel: 'Hanya potong halaman ganda',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Hanya halaman berorientasi lanskap yang dipotong: sampul hasil pindai tunggal tetap utuh.'
        : 'Hanya halaman berorientasi potret yang dipotong.',
    cutButton: 'Potong halaman',
    busy: 'Memotong halaman…',
    bilan: (avant, apres, coupees) =>
      `${coupees} halaman dipotong: ${avant} → ${apres} halaman. Teks tetap dapat dipilih.`,
    errorEncrypted: 'PDF ini dilindungi kata sandi. Buka kuncinya terlebih dahulu dengan alat «Buka Kunci PDF».',
    errorGeneric: 'PDF ini tidak dapat dipotong. Periksa apakah berkas ini terbuka secara normal.',
    suffixe: 'halaman-tunggal',
  },
  nl: {
    dropLabel: 'Sleep de te splitsen PDF hierheen',
    fileInfo: (taille, pages) => `${taille} — ${pages} pagina${pages !== 1 ? '’s' : ''}`,
    sensLabel: 'Splitsen',
    sensHint: 'Links en rechts voor een opengeslagen gescand boek of schrift; boven en onder voor een dwars gevouwen vel.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Links | rechts' },
      { value: 'haut-bas', label: 'Boven / onder' },
    ],
    ordreLabel: 'Volgorde van de helften',
    ordreHint: 'Keer om voor een document dat van rechts naar links wordt gelezen.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Links dan rechts' },
            { value: 'inverse', label: 'Rechts dan links' },
          ]
        : [
            { value: 'normal', label: 'Boven dan onder' },
            { value: 'inverse', label: 'Onder dan boven' },
          ],
    doublesLabel: 'Alleen de dubbele pagina’s splitsen',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Alleen liggende pagina’s worden gesplitst: een los gescande omslag blijft heel.'
        : 'Alleen staande pagina’s worden gesplitst.',
    cutButton: 'Pagina’s splitsen',
    busy: 'Pagina’s worden gesplitst…',
    bilan: (avant, apres, coupees) =>
      `${coupees} pagina${coupees !== 1 ? '’s' : ''} gesplitst: ${avant} → ${apres} pagina’s. De tekst blijft selecteerbaar.`,
    errorEncrypted: 'Dit PDF-bestand is beveiligd met een wachtwoord. Ontgrendel het eerst met de tool “PDF ontgrendelen”.',
    errorGeneric: 'Deze PDF kan niet worden gesplitst. Controleer of het bestand normaal opent.',
    suffixe: 'enkele-paginas',
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần chia đôi vào đây',
    fileInfo: (taille, pages) => `${taille} — ${pages} trang`,
    sensLabel: 'Chia',
    sensHint: 'Trái và phải cho một quyển sách hay tập vở được quét ở trạng thái mở; trên và dưới cho một tờ giấy gấp ngang.',
    sensOptions: [
      { value: 'gauche-droite', label: 'Trái | phải' },
      { value: 'haut-bas', label: 'Trên / dưới' },
    ],
    ordreLabel: 'Thứ tự các nửa',
    ordreHint: 'Đảo ngược cho một tài liệu đọc từ phải sang trái.',
    ordreOptions: (sens) =>
      sens === 'gauche-droite'
        ? [
            { value: 'normal', label: 'Trái rồi phải' },
            { value: 'inverse', label: 'Phải rồi trái' },
          ]
        : [
            { value: 'normal', label: 'Trên rồi dưới' },
            { value: 'inverse', label: 'Dưới rồi trên' },
          ],
    doublesLabel: 'Chỉ chia các trang đôi',
    doublesHint: (sens) =>
      sens === 'gauche-droite'
        ? 'Chỉ những trang ngang mới được chia: một bìa quét riêng lẻ vẫn giữ nguyên vẹn.'
        : 'Chỉ những trang dọc mới được chia.',
    cutButton: 'Chia các trang',
    busy: 'Đang chia các trang…',
    bilan: (avant, apres, coupees) =>
      `${coupees} trang đã chia: ${avant} → ${apres} trang. Văn bản vẫn có thể chọn được.`,
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu. Hãy mở khóa trước bằng công cụ « Mở khóa PDF ».',
    errorGeneric: 'Không thể chia tệp PDF này. Hãy kiểm tra xem tệp có mở được bình thường không.',
    suffixe: 'trang-don',
  },
}

interface Resultat {
  bytes: Uint8Array
  avant: number
  apres: number
  coupees: number
}

export default function CouperEnDeux() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [loaded, setLoaded] = useState<{ file: File; bytes: Uint8Array; pages: number } | null>(null)
  const [sens, setSens] = useState<Sens>('gauche-droite')
  const [ordre, setOrdre] = useState<'normal' | 'inverse'>('normal')
  const [doubles, setDoubles] = useState(true)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Resultat | null>(null)

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    try {
      const bytes = await readFileBytes(file)
      const doc = await loadPdf(bytes)
      setLoaded({ file, bytes, pages: doc.getPageCount() })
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

  const couper = async () => {
    if (!loaded) return
    setState('working')
    setError('')
    try {
      const r = await couperEnDeux(loaded.bytes.slice(), {
        sens,
        inverser: ordre === 'inverse',
        seulementPagesDoubles: doubles,
      })
      setResult({ bytes: r.bytes, avant: r.pagesAvant, apres: r.pagesApres, coupees: r.coupees })
      setState('done')
    } catch (e) {
      setError(e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorGeneric)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busy} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && loaded) {
    const filename = `${baseName(loaded.file.name)}-${t.suffixe}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.bytes.byteLength}
          onDownload={() => downloadBlob(result.bytes.slice(), filename)}
          onReset={reset}
          extra={
            <p className="max-w-md text-sm text-vellum-300">
              {t.bilan(result.avant, result.apres, result.coupees)}
            </p>
          }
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
                <Columns2 className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
                <p className="text-xs text-ink-500">
                  {t.fileInfo(formatBytes(loaded.bytes.byteLength), loaded.pages)}
                </p>
              </div>
            </div>

            <OptionRow label={t.sensLabel} hint={t.sensHint}>
              <SegmentedControl value={sens} onChange={setSens} options={t.sensOptions} />
            </OptionRow>

            <OptionRow label={t.ordreLabel} hint={t.ordreHint}>
              <SegmentedControl value={ordre} onChange={setOrdre} options={t.ordreOptions(sens)} />
            </OptionRow>

            <OptionRow label={t.doublesLabel} hint={t.doublesHint(sens)}>
              <input
                type="checkbox"
                checked={doubles}
                onChange={(e) => setDoubles(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>

            <Button onClick={couper} className="bouton-final self-center">
              {t.cutButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
