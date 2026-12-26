import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileDown, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { messagesAvertissements, officeToPdf } from '../../lib/officeToPdf'
import type { MiseEnPageTexte } from '../../lib/officeToPdf'
import { chargerJszip } from '../../lib/bibliotheques'
import { langFromPath, type Lang } from '../../lib/i18n'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, SegmentedControl } from '../../components/tool-ui'
import { AnnoncePolices } from '../../components/AnnoncePolices'
import { messageTelechargementPolice, useBesoinsPolices } from '../../lib/annonce-polices'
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

const tool = getTool('epub-vers-pdf')!

/** Un .epub arrive souvent sans type ou en « application/zip » selon le système. */
const ACCEPT = ['.epub', 'application/epub+zip'].join(',')

interface Copy {
  dropLabelInitial: string
  dropLabelMore: string
  dropHint: string
  removeAll: string
  remove: string
  fileCount: (n: number, taille: string) => string
  settingsHeading: string
  formatLabel: string
  orientationLabel: string
  portrait: string
  landscape: string
  marginsLabel: string
  marginsNarrow: string
  marginsNormal: string
  marginsWide: string
  fontLabel: string
  sizeLabel: string
  numbersLabel: string
  numbersHint: string
  bookmarksLabel: string
  bookmarksHint: string
  convert: string
  busy: (index: number, total: number, nom: string) => string
  disclaimer: string
  warningsHeading: string
  successLabel: (n: number) => string
  downloadOne: string
  errorUnknown: string
  errorDrm: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez vos livres numériques EPUB ici',
    dropLabelMore: 'Ajouter d’autres livres',
    dropHint: '.epub — plusieurs livres à la fois',
    removeAll: 'Tout retirer',
    remove: 'Retirer',
    fileCount: (n, taille) => `${n} livre${n > 1 ? 's' : ''} — ${taille}`,
    settingsHeading: 'Mise en page',
    formatLabel: 'Format du papier',
    orientationLabel: 'Orientation',
    portrait: 'Portrait',
    landscape: 'Paysage',
    marginsLabel: 'Marges',
    marginsNarrow: 'Étroites',
    marginsNormal: 'Normales',
    marginsWide: 'Larges',
    fontLabel: 'Police',
    sizeLabel: 'Taille du texte',
    numbersLabel: 'Numéroter les pages',
    numbersHint: '« 1 / 12 » centré en bas de chaque page.',
    bookmarksLabel: 'Signets par chapitre',
    bookmarksHint: 'La table des matières du livre devient celle, cliquable, du PDF.',
    convert: 'Convertir en PDF',
    busy: (index, total, nom) => `Conversion de ${nom} (${index}/${total})…`,
    disclaimer:
      'Le livre est recomposé page par page : chapitres dans l’ordre de lecture, titres, paragraphes, listes, tableaux, images et liens. La mise en forme propre à l’éditeur (polices, couleurs, feuilles de style) n’est pas reprise. Un livre protégé par DRM ne peut pas être converti.',
    warningsHeading: 'À savoir sur ce PDF',
    successLabel: (n) => `${n} PDF prêt${n > 1 ? 's' : ''}`,
    downloadOne: 'Télécharger',
    errorUnknown: 'Conversion impossible pour ce livre.',
    errorDrm: 'Ce livre est protégé par un DRM : VellumPDF ne le déchiffre pas. Seuls les livres sans DRM peuvent être convertis.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihre EPUB-E-Books hier ab',
    dropLabelMore: 'Weitere Bücher hinzufügen',
    dropHint: '.epub — mehrere Bücher auf einmal',
    removeAll: 'Alle entfernen',
    remove: 'Entfernen',
    fileCount: (n, taille) => `${n} Buch${n > 1 ? 'er' : ''} — ${taille}`,
    settingsHeading: 'Seitenlayout',
    formatLabel: 'Papierformat',
    orientationLabel: 'Ausrichtung',
    portrait: 'Hochformat',
    landscape: 'Querformat',
    marginsLabel: 'Ränder',
    marginsNarrow: 'Schmal',
    marginsNormal: 'Normal',
    marginsWide: 'Breit',
    fontLabel: 'Schrift',
    sizeLabel: 'Schriftgrösse',
    numbersLabel: 'Seiten nummerieren',
    numbersHint: '«1 / 12» zentriert unten auf jeder Seite.',
    bookmarksLabel: 'Lesezeichen pro Kapitel',
    bookmarksHint: 'Das Inhaltsverzeichnis des Buches wird zum anklickbaren Inhaltsverzeichnis des PDF.',
    convert: 'In PDF umwandeln',
    busy: (index, total, nom) => `${nom} wird umgewandelt (${index}/${total})…`,
    disclaimer:
      'Das Buch wird Seite für Seite neu gesetzt: Kapitel in Lesereihenfolge, Überschriften, Absätze, Listen, Tabellen, Bilder und Links. Die eigene Gestaltung des Verlags (Schriften, Farben, Stylesheets) wird nicht übernommen. Ein DRM-geschütztes Buch lässt sich nicht umwandeln.',
    warningsHeading: 'Gut zu wissen zu diesem PDF',
    successLabel: (n) => `${n} PDF bereit`,
    downloadOne: 'Herunterladen',
    errorUnknown: 'Dieses Buch lässt sich nicht umwandeln.',
    errorDrm: 'Dieses Buch ist DRM-geschützt: VellumPDF entschlüsselt es nicht. Nur Bücher ohne DRM lassen sich umwandeln.',
  },
  it: {
    dropLabelInitial: 'Depositi qui i Suoi libri digitali EPUB',
    dropLabelMore: 'Aggiungi altri libri',
    dropHint: '.epub — anche più libri insieme',
    removeAll: 'Rimuovi tutto',
    remove: 'Rimuovi',
    fileCount: (n, taille) => `${n} libr${n > 1 ? 'i' : 'o'} — ${taille}`,
    settingsHeading: 'Impaginazione',
    formatLabel: 'Formato della carta',
    orientationLabel: 'Orientamento',
    portrait: 'Verticale',
    landscape: 'Orizzontale',
    marginsLabel: 'Margini',
    marginsNarrow: 'Stretti',
    marginsNormal: 'Normali',
    marginsWide: 'Larghi',
    fontLabel: 'Carattere',
    sizeLabel: 'Dimensione del testo',
    numbersLabel: 'Numerare le pagine',
    numbersHint: '«1 / 12» centrato in basso su ogni pagina.',
    bookmarksLabel: 'Segnalibri per capitolo',
    bookmarksHint: 'L’indice del libro diventa l’indice cliccabile del PDF.',
    convert: 'Converti in PDF',
    busy: (index, total, nom) => `Conversione di ${nom} (${index}/${total})…`,
    disclaimer:
      'Il libro viene ricomposto pagina per pagina: capitoli nell’ordine di lettura, titoli, paragrafi, elenchi, tabelle, immagini e link. L’impaginazione propria dell’editore (caratteri, colori, fogli di stile) non viene ripresa. Un libro protetto da DRM non può essere convertito.',
    warningsHeading: 'Da sapere su questo PDF',
    successLabel: (n) => `${n} PDF pront${n > 1 ? 'i' : 'o'}`,
    downloadOne: 'Scarica',
    errorUnknown: 'Conversione impossibile per questo libro.',
    errorDrm: 'Questo libro è protetto da DRM: VellumPDF non lo decifra. Si possono convertire solo libri senza DRM.',
  },
  en: {
    dropLabelInitial: 'Drop your EPUB ebooks here',
    dropLabelMore: 'Add more books',
    dropHint: '.epub — several books at once',
    removeAll: 'Remove all',
    remove: 'Remove',
    fileCount: (n, taille) => `${n} book${n > 1 ? 's' : ''} — ${taille}`,
    settingsHeading: 'Page layout',
    formatLabel: 'Paper size',
    orientationLabel: 'Orientation',
    portrait: 'Portrait',
    landscape: 'Landscape',
    marginsLabel: 'Margins',
    marginsNarrow: 'Narrow',
    marginsNormal: 'Normal',
    marginsWide: 'Wide',
    fontLabel: 'Font',
    sizeLabel: 'Text size',
    numbersLabel: 'Number the pages',
    numbersHint: '“1 / 12” centred at the bottom of each page.',
    bookmarksLabel: 'Bookmarks per chapter',
    bookmarksHint: 'The book’s table of contents becomes the PDF’s clickable outline.',
    convert: 'Convert to PDF',
    busy: (index, total, nom) => `Converting ${nom} (${index}/${total})…`,
    disclaimer:
      'The book is typeset again page by page: chapters in reading order, headings, paragraphs, lists, tables, images and links. The publisher’s own styling (fonts, colours, style sheets) is not carried over. A DRM-protected book cannot be converted.',
    warningsHeading: 'Good to know about this PDF',
    successLabel: (n) => `${n} PDF${n > 1 ? 's' : ''} ready`,
    downloadOne: 'Download',
    errorUnknown: 'This book could not be converted.',
    errorDrm: 'This book is DRM-protected: VellumPDF does not decrypt it. Only DRM-free books can be converted.',
  },
  es: {
    dropLabelInitial: 'Suelte aquí sus libros electrónicos EPUB',
    dropLabelMore: 'Añadir más libros',
    dropHint: '.epub — varios libros a la vez',
    removeAll: 'Quitar todo',
    remove: 'Quitar',
    fileCount: (n, taille) => `${n} libro${n !== 1 ? 's' : ''} — ${taille}`,
    settingsHeading: 'Diseño de página',
    formatLabel: 'Tamaño del papel',
    orientationLabel: 'Orientación',
    portrait: 'Vertical',
    landscape: 'Horizontal',
    marginsLabel: 'Márgenes',
    marginsNarrow: 'Estrechos',
    marginsNormal: 'Normales',
    marginsWide: 'Anchos',
    fontLabel: 'Fuente',
    sizeLabel: 'Tamaño del texto',
    numbersLabel: 'Numerar las páginas',
    numbersHint: '«1 / 12» centrado al pie de cada página.',
    bookmarksLabel: 'Marcadores por capítulo',
    bookmarksHint: 'El índice del libro se convierte en el índice con enlaces del PDF.',
    convert: 'Convertir a PDF',
    busy: (index, total, nom) => `Convirtiendo ${nom} (${index}/${total})…`,
    disclaimer:
      'El libro se vuelve a componer página a página: capítulos en orden de lectura, títulos, párrafos, listas, tablas, imágenes y enlaces. El diseño propio de la editorial (fuentes, colores, hojas de estilo) no se conserva. Un libro protegido con DRM no se puede convertir.',
    warningsHeading: 'Conviene saber sobre este PDF',
    successLabel: (n) => `${n} PDF${n !== 1 ? 's' : ''} listo${n !== 1 ? 's' : ''}`,
    downloadOne: 'Descargar',
    errorUnknown: 'No se pudo convertir este libro.',
    errorDrm: 'Este libro está protegido con DRM: VellumPDF no lo descifra. Solo se pueden convertir libros sin DRM.',
  },
  pt: {
    dropLabelInitial: 'Solte aqui os seus livros digitais EPUB',
    dropLabelMore: 'Adicionar mais livros',
    dropHint: '.epub — vários livros de uma vez',
    removeAll: 'Remover tudo',
    remove: 'Remover',
    fileCount: (n, taille) => `${n} livro${n !== 1 ? 's' : ''} — ${taille}`,
    settingsHeading: 'Layout da página',
    formatLabel: 'Tamanho do papel',
    orientationLabel: 'Orientação',
    portrait: 'Retrato',
    landscape: 'Paisagem',
    marginsLabel: 'Margens',
    marginsNarrow: 'Estreitas',
    marginsNormal: 'Normais',
    marginsWide: 'Largas',
    fontLabel: 'Fonte',
    sizeLabel: 'Tamanho do texto',
    numbersLabel: 'Numerar as páginas',
    numbersHint: '«1 / 12» centralizado no rodapé de cada página.',
    bookmarksLabel: 'Marcadores por capítulo',
    bookmarksHint: 'O sumário do livro vira o sumário clicável do PDF.',
    convert: 'Converter para PDF',
    busy: (index, total, nom) => `Convertendo ${nom} (${index}/${total})…`,
    disclaimer:
      'O livro é recomposto página por página: capítulos na ordem de leitura, títulos, parágrafos, listas, tabelas, imagens e links. O layout próprio da editora (fontes, cores, folhas de estilo) não é mantido. Um livro protegido por DRM não pode ser convertido.',
    warningsHeading: 'Bom saber sobre este PDF',
    successLabel: (n) => `${n} PDF ${n !== 1 ? 'prontos' : 'pronto'}`,
    downloadOne: 'Baixar',
    errorUnknown: 'Não foi possível converter este livro.',
    errorDrm: 'Este livro é protegido por DRM: o VellumPDF não o descriptografa. Só livros sem DRM podem ser convertidos.',
  },
  hi: {
    dropLabelInitial: 'अपनी EPUB ई-बुक यहाँ छोड़ें',
    dropLabelMore: 'और किताबें जोड़ें',
    dropHint: '.epub — एक साथ कई किताबें',
    removeAll: 'सब हटाएँ',
    remove: 'हटाएँ',
    fileCount: (n, taille) => `${n} किताब — ${taille}`,
    settingsHeading: 'लेआउट',
    formatLabel: 'कागज़ का आकार',
    orientationLabel: 'ओरिएंटेशन',
    portrait: 'पोर्ट्रेट',
    landscape: 'लैंडस्केप',
    marginsLabel: 'हाशिये',
    marginsNarrow: 'संकरे',
    marginsNormal: 'सामान्य',
    marginsWide: 'चौड़े',
    fontLabel: 'फ़ॉन्ट',
    sizeLabel: 'टेक्स्ट का आकार',
    numbersLabel: 'पृष्ठ संख्या डालें',
    numbersHint: 'हर पृष्ठ के नीचे बीच में “1 / 12”।',
    bookmarksLabel: 'अध्यायों के अनुसार बुकमार्क',
    bookmarksHint: 'किताब की विषय-सूची PDF की क्लिक करने योग्य विषय-सूची बन जाती है।',
    convert: 'PDF में बदलें',
    busy: (index, total, nom) => `${nom} बदली जा रही है (${index}/${total})…`,
    disclaimer:
      'किताब को पृष्ठ-दर-पृष्ठ दोबारा सजाया जाता है: अध्याय पढ़ने के क्रम में, शीर्षक, अनुच्छेद, सूचियाँ, तालिकाएँ, इमेज और लिंक। प्रकाशक का अपना फ़ॉर्मेट (फ़ॉन्ट, रंग, स्टाइलशीट) नहीं लिया जाता। DRM से सुरक्षित किताब को बदला नहीं जा सकता।',
    warningsHeading: 'इस PDF के बारे में जानने योग्य बातें',
    successLabel: (n) => `${n} PDF तैयार`,
    downloadOne: 'डाउनलोड करें',
    errorUnknown: 'इस किताब का रूपांतरण संभव नहीं हुआ।',
    errorDrm: 'यह किताब DRM से सुरक्षित है: VellumPDF उसे डिक्रिप्ट नहीं करता। सिर्फ़ बिना DRM वाली किताबें ही बदली जा सकती हैं।',
  },
  ar: {
    dropLabelInitial: 'أفلت كتبك الإلكترونية بصيغة EPUB هنا',
    dropLabelMore: 'إضافة كتب أخرى',
    dropHint: '.epub — عدة كتب في آن واحد',
    removeAll: 'إزالة الكل',
    remove: 'إزالة',
    fileCount: (n, taille) => `${formaAr(n, 'كتاب واحد', 'كتابان', 'كتب', 'كتابًا')} — ${taille}`,
    settingsHeading: 'تنسيق الصفحة',
    formatLabel: 'مقاس الورق',
    orientationLabel: 'الاتجاه',
    portrait: 'عمودي',
    landscape: 'أفقي',
    marginsLabel: 'الهوامش',
    marginsNarrow: 'ضيقة',
    marginsNormal: 'عادية',
    marginsWide: 'واسعة',
    fontLabel: 'الخط',
    sizeLabel: 'حجم النص',
    numbersLabel: 'ترقيم الصفحات',
    numbersHint: '«1 / 12» في وسط أسفل كل صفحة.',
    bookmarksLabel: 'إشارات مرجعية لكل فصل',
    bookmarksHint: 'يصبح جدول محتويات الكتاب هو جدول محتويات ملف PDF القابل للنقر.',
    convert: 'التحويل إلى PDF',
    busy: (index, total, nom) => `جارٍ تحويل ${nom} (${index}/${total})…`,
    disclaimer:
      'يُعاد تركيب الكتاب صفحة صفحة: الفصول بترتيب القراءة، والعناوين، والفقرات، والقوائم، والجداول، والصور، والروابط. أما التنسيق الخاص بالناشر (الخطوط والألوان وأوراق الأنماط) فلا يُنقل. ولا يمكن تحويل كتاب محمي بتقنية DRM.',
    warningsHeading: 'ما يجب معرفته عن ملف PDF هذا',
    successLabel: (n) => `ملفات PDF الجاهزة: ${n}`,
    downloadOne: 'تنزيل',
    errorUnknown: 'تعذّر تحويل هذا الكتاب.',
    errorDrm: 'هذا الكتاب محمي بتقنية DRM: لا يفك VellumPDF تشفيرها. لا يمكن تحويل سوى الكتب الخالية من DRM.',
  },
  th: {
    dropLabelInitial: 'วางหนังสืออิเล็กทรอนิกส์ EPUB ของคุณที่นี่',
    dropLabelMore: 'เพิ่มหนังสืออีก',
    dropHint: '.epub — หลายเล่มพร้อมกัน',
    removeAll: 'นำออกทั้งหมด',
    remove: 'นำออก',
    fileCount: (n, taille) => `${n} เล่ม — ${taille}`,
    settingsHeading: 'การจัดหน้า',
    formatLabel: 'ขนาดกระดาษ',
    orientationLabel: 'ทิศทาง',
    portrait: 'แนวตั้ง',
    landscape: 'แนวนอน',
    marginsLabel: 'ระยะขอบ',
    marginsNarrow: 'แคบ',
    marginsNormal: 'ปกติ',
    marginsWide: 'กว้าง',
    fontLabel: 'แบบอักษร',
    sizeLabel: 'ขนาดข้อความ',
    numbersLabel: 'ใส่เลขหน้า',
    numbersHint: '“1 / 12” กึ่งกลางด้านล่างของทุกหน้า',
    bookmarksLabel: 'บุ๊กมาร์กตามบท',
    bookmarksHint: 'สารบัญของหนังสือกลายเป็นสารบัญที่คลิกได้ของ PDF',
    convert: 'แปลงเป็น PDF',
    busy: (index, total, nom) => `กำลังแปลง ${nom} (${index}/${total})…`,
    disclaimer:
      'หนังสือถูกจัดวางใหม่ทีละหน้า ได้แก่ บทตามลำดับการอ่าน หัวเรื่อง ย่อหน้า รายการ ตาราง รูปภาพ และลิงก์ การจัดรูปแบบเฉพาะของสำนักพิมพ์ (แบบอักษร สี ชีตสไตล์) ไม่ถูกนำมา หนังสือที่ป้องกันด้วย DRM แปลงไม่ได้',
    warningsHeading: 'สิ่งที่ควรรู้เกี่ยวกับ PDF นี้',
    successLabel: (n) => `PDF พร้อมแล้ว ${n} ไฟล์`,
    downloadOne: 'ดาวน์โหลด',
    errorUnknown: 'แปลงหนังสือเล่มนี้ไม่ได้',
    errorDrm: 'หนังสือเล่มนี้ป้องกันด้วย DRM VellumPDF ไม่ถอดรหัสให้ แปลงได้เฉพาะหนังสือที่ไม่มี DRM',
  },
  ja: {
    dropLabelInitial: 'ここに電子書籍のEPUBをドロップ',
    dropLabelMore: '本を追加',
    dropHint: '.epub — 複数冊を一度に',
    removeAll: 'すべて削除',
    remove: '削除',
    fileCount: (n, taille) => `${n}冊 — ${taille}`,
    settingsHeading: 'ページのレイアウト',
    formatLabel: '用紙サイズ',
    orientationLabel: '向き',
    portrait: '縦',
    landscape: '横',
    marginsLabel: '余白',
    marginsNarrow: '狭い',
    marginsNormal: '標準',
    marginsWide: '広い',
    fontLabel: 'フォント',
    sizeLabel: '文字サイズ',
    numbersLabel: 'ページ番号を付ける',
    numbersHint: '各ページのフッター中央に「1 / 12」を表示します。',
    bookmarksLabel: '章ごとのしおり',
    bookmarksHint: '本の目次が、PDFのクリックできる目次になります。',
    convert: 'PDFに変換',
    busy: (index, total, nom) => `${nom}を変換しています（${index}/${total}）…`,
    disclaimer:
      '本は1ページずつ組み直されます。章は読む順序で、見出し、段落、リスト、表、画像、リンクを含みます。出版社独自のレイアウト（フォント、色、スタイルシート）は保持されません。DRMで保護された本は変換できません。',
    warningsHeading: 'このPDFについて知っておくこと',
    successLabel: (n) => `完成したPDF：${n}件`,
    downloadOne: 'ダウンロード',
    errorUnknown: 'この本を変換できませんでした。',
    errorDrm: 'この本はDRMで保護されています。VellumPDFはDRMを解除しません。DRMのない本だけ変換できます。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваші електронні книги EPUB',
    dropLabelMore: 'Додати ще книги',
    dropHint: '.epub: кілька книг одразу',
    removeAll: 'Видалити все',
    remove: 'Видалити',
    fileCount: (n, taille) => `${n} ${formaUk(n, 'книга', 'книги', 'книг')} — ${taille}`,
    settingsHeading: 'Верстка сторінки',
    formatLabel: 'Розмір паперу',
    orientationLabel: 'Орієнтація',
    portrait: 'Книжкова',
    landscape: 'Альбомна',
    marginsLabel: 'Поля',
    marginsNarrow: 'Вузькі',
    marginsNormal: 'Звичайні',
    marginsWide: 'Широкі',
    fontLabel: 'Шрифт',
    sizeLabel: 'Розмір тексту',
    numbersLabel: 'Нумерувати сторінки',
    numbersHint: '«1 / 12» по центру внизу кожної сторінки.',
    bookmarksLabel: 'Закладки за розділами',
    bookmarksHint: 'Зміст книги стає клікабельним змістом PDF.',
    convert: 'Конвертувати в PDF',
    busy: (index, total, nom) => `Конвертація ${nom} (${index}/${total})…`,
    disclaimer:
      'Книга перескладається сторінка за сторінкою: розділи в порядку читання, заголовки, абзаци, списки, таблиці, зображення та посилання. Власна верстка видавця (шрифти, кольори, таблиці стилів) не зберігається. Книгу, захищену DRM, конвертувати не можна.',
    warningsHeading: 'Що варто знати про цей PDF',
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Завантажити',
    errorUnknown: 'Не вдалося конвертувати цю книгу.',
    errorDrm: 'Цю книгу захищено DRM: VellumPDF її не розшифровує. Конвертувати можна лише книги без DRM.',
  },
  ko: {
    dropLabelInitial: 'EPUB 전자책을 여기에 놓으세요',
    dropLabelMore: '책 더 추가',
    dropHint: '.epub — 여러 권을 한 번에',
    removeAll: '모두 제거',
    remove: '제거',
    fileCount: (n, taille) => `책 ${n}권 — ${taille}`,
    settingsHeading: '페이지 레이아웃',
    formatLabel: '용지 크기',
    orientationLabel: '방향',
    portrait: '세로',
    landscape: '가로',
    marginsLabel: '여백',
    marginsNarrow: '좁게',
    marginsNormal: '보통',
    marginsWide: '넓게',
    fontLabel: '글꼴',
    sizeLabel: '텍스트 크기',
    numbersLabel: '페이지 번호 매기기',
    numbersHint: '각 페이지 하단 가운데에 「1 / 12」 형식으로 표시합니다.',
    bookmarksLabel: '장별 책갈피',
    bookmarksHint: '책의 목차가 PDF의 클릭 가능한 목차가 됩니다.',
    convert: 'PDF로 변환',
    busy: (index, total, nom) => `${nom} 변환 중(${index}/${total})…`,
    disclaimer:
      '책은 페이지 단위로 다시 구성됩니다: 읽는 순서대로 장, 제목, 문단, 목록, 표, 이미지, 링크가 들어갑니다. 출판사 고유의 레이아웃(글꼴, 색상, 스타일 시트)은 유지되지 않습니다. DRM으로 보호된 책은 변환할 수 없습니다.',
    warningsHeading: '이 PDF에 대해 알아 두면 좋은 점',
    successLabel: (n) => `완성된 PDF ${n}개`,
    downloadOne: '내려받기',
    errorUnknown: '이 책을 변환할 수 없습니다.',
    errorDrm: '이 책은 DRM으로 보호되어 있으며 VellumPDF는 이를 해제하지 않습니다. DRM이 없는 책만 변환할 수 있습니다.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваши электронные книги EPUB',
    dropLabelMore: 'Добавить ещё книги',
    dropHint: '.epub — сразу несколько книг',
    removeAll: 'Убрать все',
    remove: 'Убрать',
    fileCount: (n, taille) => `${n} ${formaRu(n, 'книга', 'книги', 'книг')} — ${taille}`,
    settingsHeading: 'Вёрстка',
    formatLabel: 'Формат бумаги',
    orientationLabel: 'Ориентация',
    portrait: 'Книжная',
    landscape: 'Альбомная',
    marginsLabel: 'Поля',
    marginsNarrow: 'Узкие',
    marginsNormal: 'Обычные',
    marginsWide: 'Широкие',
    fontLabel: 'Шрифт',
    sizeLabel: 'Размер текста',
    numbersLabel: 'Нумеровать страницы',
    numbersHint: '«1 / 12» по центру внизу каждой страницы.',
    bookmarksLabel: 'Закладки по главам',
    bookmarksHint: 'Оглавление книги становится кликабельным оглавлением PDF.',
    convert: 'Преобразовать в PDF',
    busy: (index, total, nom) => `Преобразование ${nom} (${index}/${total})…`,
    disclaimer:
      'Книга заново верстается постранично: главы в порядке чтения, заголовки, абзацы, списки, таблицы, изображения и ссылки. Оформление, заданное издателем (шрифты, цвета, таблицы стилей), не переносится. Книга, защищённая DRM, не может быть преобразована.',
    warningsHeading: 'Что нужно знать об этом PDF',
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Скачать',
    errorUnknown: 'Не удалось преобразовать эту книгу.',
    errorDrm: 'Эта книга защищена DRM: VellumPDF не снимает такую защиту. Преобразовать можно только книги без DRM.',
  },
  zh: {
    dropLabelInitial: '请把您的 EPUB 电子书放到这里',
    dropLabelMore: '添加更多书籍',
    dropHint: '.epub——可一次放入多本书',
    removeAll: '全部移除',
    remove: '移除',
    fileCount: (n, taille) => `${n} 本书——${taille}`,
    settingsHeading: '版式',
    formatLabel: '纸张尺寸',
    orientationLabel: '方向',
    portrait: '纵向',
    landscape: '横向',
    marginsLabel: '页边距',
    marginsNarrow: '窄',
    marginsNormal: '标准',
    marginsWide: '宽',
    fontLabel: '字体',
    sizeLabel: '文字大小',
    numbersLabel: '添加页码',
    numbersHint: '每页底部居中显示“1 / 12”。',
    bookmarksLabel: '按章节生成书签',
    bookmarksHint: '书中的目录会变成 PDF 中可点击的目录。',
    convert: '转换为 PDF',
    busy: (index, total, nom) => `正在转换 ${nom}（${index}/${total}）…`,
    disclaimer:
      '书籍会逐页重新排版：章节按阅读顺序排列，标题、段落、列表、表格、图片和链接均会保留。出版方自带的格式（字体、颜色、样式表）不会保留。受 DRM 保护的书籍无法转换。',
    warningsHeading: '关于此 PDF，需要了解',
    successLabel: (n) => `${n} 个 PDF 已就绪`,
    downloadOne: '下载',
    errorUnknown: '无法转换这本书。',
    errorDrm: '这本书受 DRM 保护：VellumPDF 不会对其解密。只有不带 DRM 的书籍才能转换。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swoje e-booki EPUB',
    dropLabelMore: 'Dodaj więcej książek',
    dropHint: '.epub — kilka książek naraz',
    removeAll: 'Usuń wszystko',
    remove: 'Usuń',
    fileCount: (n, taille) => `${n} ${n === 1 ? 'książka' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'książki' : 'książek'} — ${taille}`,
    settingsHeading: 'Układ strony',
    formatLabel: 'Rozmiar papieru',
    orientationLabel: 'Orientacja',
    portrait: 'Pionowa',
    landscape: 'Pozioma',
    marginsLabel: 'Marginesy',
    marginsNarrow: 'Wąskie',
    marginsNormal: 'Normalne',
    marginsWide: 'Szerokie',
    fontLabel: 'Czcionka',
    sizeLabel: 'Rozmiar tekstu',
    numbersLabel: 'Numeruj strony',
    numbersHint: '„1 / 12” wyśrodkowane w stopce każdej strony.',
    bookmarksLabel: 'Zakładki dla każdego rozdziału',
    bookmarksHint: 'Spis treści książki staje się klikalnym spisem treści pliku PDF.',
    convert: 'Przekonwertuj na PDF',
    busy: (index, total, nom) => `Konwertowanie ${nom} (${index}/${total})…`,
    disclaimer:
      'Książka jest składana od nowa strona po stronie: rozdziały w kolejności czytania, nagłówki, akapity, listy, tabele, obrazy i linki. Własny układ wydawcy (czcionki, kolory, arkusze stylów) nie jest zachowany. Książka zabezpieczona DRM nie może zostać przekonwertowana.',
    warningsHeading: 'Warto wiedzieć o tym pliku PDF',
    successLabel: (n) => `${n} ${n === 1 ? 'plik PDF gotowy' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki PDF gotowe' : 'plików PDF gotowych'}`,
    downloadOne: 'Pobierz',
    errorUnknown: 'Nie udało się przekonwertować tej książki.',
    errorDrm: 'Ta książka jest zabezpieczona DRM: VellumPDF jej nie odszyfrowuje. Konwersji podlegają tylko książki bez DRM.',
  },
  tr: {
    dropLabelInitial: 'EPUB e-kitaplarınızı buraya bırakın',
    dropLabelMore: 'Daha fazla kitap ekle',
    dropHint: '.epub — tek seferde birden çok kitap',
    removeAll: 'Tümünü kaldır',
    remove: 'Kaldır',
    fileCount: (n, taille) => `${n} kitap — ${taille}`,
    settingsHeading: 'Sayfa düzeni',
    formatLabel: 'Kağıt boyutu',
    orientationLabel: 'Yönlendirme',
    portrait: 'Dikey',
    landscape: 'Yatay',
    marginsLabel: 'Kenar boşlukları',
    marginsNarrow: 'Dar',
    marginsNormal: 'Normal',
    marginsWide: 'Geniş',
    fontLabel: 'Yazı tipi',
    sizeLabel: 'Metin boyutu',
    numbersLabel: 'Sayfaları numaralandır',
    numbersHint: 'Her sayfanın alt bilgisinde ortalanmış «1 / 12».',
    bookmarksLabel: 'Bölüm başına yer imi',
    bookmarksHint: 'Kitabın içindekiler dizini, PDF’in tıklanabilir içindekiler dizinine dönüşür.',
    convert: 'PDF’e dönüştür',
    busy: (index, total, nom) => `${nom} dönüştürülüyor (${index}/${total})…`,
    disclaimer:
      'Kitap sayfa sayfa yeniden oluşturulur: okuma sırasına göre bölümler, başlıklar, paragraflar, listeler, tablolar, görseller ve bağlantılar. Yayıncıya özgü düzen (yazı tipleri, renkler, stil sayfaları) korunmaz. DRM ile korunan bir kitap dönüştürülemez.',
    warningsHeading: 'Bu PDF hakkında bilinmesi iyi olan',
    successLabel: (n) => `${n} PDF hazır`,
    downloadOne: 'İndir',
    errorUnknown: 'Bu kitap dönüştürülemedi.',
    errorDrm: 'Bu kitap DRM ile korunuyor: VellumPDF onun şifresini çözmez. Yalnızca DRM içermeyen kitaplar dönüştürülebilir.',
  },
  id: {
    dropLabelInitial: 'Letakkan buku digital EPUB Anda di sini',
    dropLabelMore: 'Tambahkan buku lagi',
    dropHint: '.epub — beberapa buku sekaligus',
    removeAll: 'Hapus semua',
    remove: 'Hapus',
    fileCount: (n, taille) => `${n} buku — ${taille}`,
    settingsHeading: 'Tata letak halaman',
    formatLabel: 'Ukuran kertas',
    orientationLabel: 'Orientasi',
    portrait: 'Potret',
    landscape: 'Lanskap',
    marginsLabel: 'Margin',
    marginsNarrow: 'Sempit',
    marginsNormal: 'Normal',
    marginsWide: 'Lebar',
    fontLabel: 'Font',
    sizeLabel: 'Ukuran teks',
    numbersLabel: 'Beri nomor halaman',
    numbersHint: '«1 / 12» di tengah bagian bawah setiap halaman.',
    bookmarksLabel: 'Markah per bab',
    bookmarksHint: 'Daftar isi buku menjadi daftar isi PDF yang dapat diklik.',
    convert: 'Konversi ke PDF',
    busy: (index, total, nom) => `Mengonversi ${nom} (${index}/${total})…`,
    disclaimer:
      'Buku disusun ulang halaman demi halaman: bab sesuai urutan baca, judul, paragraf, daftar, tabel, gambar, dan tautan. Tata letak khas penerbit (font, warna, lembar gaya) tidak dipertahankan. Buku yang dilindungi DRM tidak dapat dikonversi.',
    warningsHeading: 'Yang perlu diketahui tentang PDF ini',
    successLabel: (n) => `${n} PDF siap`,
    downloadOne: 'Unduh',
    errorUnknown: 'Buku ini tidak dapat dikonversi.',
    errorDrm: 'Buku ini dilindungi DRM: VellumPDF tidak mendekripsinya. Hanya buku tanpa DRM yang dapat dikonversi.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier uw e-books in EPUB-formaat naartoe',
    dropLabelMore: 'Meer boeken toevoegen',
    dropHint: '.epub — meerdere boeken tegelijk',
    removeAll: 'Alles verwijderen',
    remove: 'Verwijderen',
    fileCount: (n, taille) => `${n} boek${n !== 1 ? 'en' : ''} — ${taille}`,
    settingsHeading: 'Paginalayout',
    formatLabel: 'Papierformaat',
    orientationLabel: 'Oriëntatie',
    portrait: 'Staand',
    landscape: 'Liggend',
    marginsLabel: 'Marges',
    marginsNarrow: 'Smal',
    marginsNormal: 'Normaal',
    marginsWide: 'Breed',
    fontLabel: 'Lettertype',
    sizeLabel: 'Tekstgrootte',
    numbersLabel: 'Pagina’s nummeren',
    numbersHint: '„1 / 12” gecentreerd in de voettekst van elke pagina.',
    bookmarksLabel: 'Bladwijzers per hoofdstuk',
    bookmarksHint: 'De inhoudsopgave van het boek wordt de klikbare inhoudsopgave van de PDF.',
    convert: 'Naar PDF converteren',
    busy: (index, total, nom) => `${nom} wordt geconverteerd (${index}/${total})…`,
    disclaimer:
      'Het boek wordt pagina voor pagina opnieuw opgebouwd: hoofdstukken in leesvolgorde, titels, alinea’s, lijsten, tabellen, afbeeldingen en links. De eigen opmaak van de uitgever (lettertypen, kleuren, stijlbladen) blijft niet behouden. Een boek dat door DRM is beveiligd, kan niet worden geconverteerd.',
    warningsHeading: 'Goed om te weten over deze PDF',
    successLabel: (n) => `${n} PDF${n !== 1 ? '’s klaar' : ' klaar'}`,
    downloadOne: 'Downloaden',
    errorUnknown: 'Dit boek kan niet worden geconverteerd.',
    errorDrm: 'Dit boek is door DRM beveiligd: VellumPDF ontsleutelt het niet. Alleen boeken zonder DRM kunnen worden geconverteerd.',
  },
  vi: {
    dropLabelInitial: 'Thả sách điện tử EPUB của bạn vào đây',
    dropLabelMore: 'Thêm sách khác',
    dropHint: '.epub — nhiều sách cùng lúc',
    removeAll: 'Xóa tất cả',
    remove: 'Xóa',
    fileCount: (n, taille) => `${n} sách — ${taille}`,
    settingsHeading: 'Bố cục trang',
    formatLabel: 'Khổ giấy',
    orientationLabel: 'Hướng trang',
    portrait: 'Dọc',
    landscape: 'Ngang',
    marginsLabel: 'Lề',
    marginsNarrow: 'Hẹp',
    marginsNormal: 'Bình thường',
    marginsWide: 'Rộng',
    fontLabel: 'Phông chữ',
    sizeLabel: 'Cỡ chữ',
    numbersLabel: 'Đánh số trang',
    numbersHint: '"1 / 12" căn giữa ở cuối mỗi trang.',
    bookmarksLabel: 'Dấu trang theo từng chương',
    bookmarksHint: 'Mục lục của sách trở thành mục lục có thể nhấp của tệp PDF.',
    convert: 'Chuyển sang PDF',
    busy: (index, total, nom) => `Đang chuyển đổi ${nom} (${index}/${total})…`,
    disclaimer:
      'Cuốn sách được dàn trang lại từng trang một: các chương theo đúng thứ tự đọc, tiêu đề, đoạn văn, danh sách, bảng, hình ảnh và liên kết. Định dạng riêng của nhà xuất bản (phông chữ, màu sắc, bảng định kiểu) không được giữ lại. Sách được bảo vệ bằng DRM không thể chuyển đổi được.',
    warningsHeading: 'Điều cần biết về tệp PDF này',
    successLabel: (n) => `${n} PDF đã sẵn sàng`,
    downloadOne: 'Tải xuống',
    errorUnknown: 'Không thể chuyển đổi cuốn sách này.',
    errorDrm: 'Cuốn sách này được bảo vệ bằng DRM: VellumPDF không giải mã được. Chỉ những sách không có DRM mới có thể chuyển đổi.',
  },
}

interface Item {
  id: number
  file: File
}

interface Sortie {
  nom: string
  octets: Uint8Array
  avertissements: string[]
}

let prochainId = 1

export default function EpubToPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [items, setItems] = useState<Item[]>([])
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progress, setProgress] = useState('')
  const [sorties, setSorties] = useState<Sortie[]>([])
  const [archive, setArchive] = useState<Blob | null>(null)
  const besoinsPolices = useBesoinsPolices(items.map((it) => it.file))
  // Un livre se lit mieux en A5, en romain, numéroté : ce sont les réglages
  // d'un livre de poche, pas ceux d'un rapport.
  const [format, setFormat] = useState<MiseEnPageTexte['format']>('a5')
  const [orientation, setOrientation] = useState<MiseEnPageTexte['orientation']>('portrait')
  const [marges, setMarges] = useState<MiseEnPageTexte['marges']>('normales')
  const [police, setPolice] = useState<MiseEnPageTexte['police']>('serif')
  const [taille, setTaille] = useState('11')
  const [numeros, setNumeros] = useState(true)
  const [signets, setSignets] = useState(true)

  const ajouter = (files: File[]) => {
    setItems((prev) => [...prev, ...files.map((file) => ({ id: prochainId++, file }))])
    setError('')
  }

  const retirer = (id: number) => setItems((prev) => prev.filter((it) => it.id !== id))

  const reset = () => {
    setItems([])
    setSorties([])
    setArchive(null)
    setProgress('')
    setError('')
    setState('idle')
  }

  const convertir = async () => {
    if (items.length === 0) return
    setError('')
    setState('working')
    const miseEnPage: MiseEnPageTexte = { format, orientation, marges, police, taille: Number(taille), numeros }
    const reussites: Sortie[] = []
    const pris = new Set<string>()
    let derniereErreur = ''
    for (let i = 0; i < items.length; i++) {
      const { file } = items[i]
      setProgress(t.busy(i + 1, items.length, file.name))
      try {
        const bytes = await readFileBytes(file)
        const attente = t.busy(i + 1, items.length, file.name)
        const { pdf, avertissements } = await officeToPdf(
          { name: file.name, bytes },
          { miseEnPage, signets, onPolice: (v, recus, total) => setProgress(recus >= total ? attente : messageTelechargementPolice(lang, v, recus, total)) },
        )
        let sortie = `${baseName(file.name)}.pdf`
        for (let n = 2; pris.has(sortie); n++) sortie = `${baseName(file.name)}-${n}.pdf`
        pris.add(sortie)
        reussites.push({ nom: sortie, octets: pdf, avertissements })
      } catch (e) {
        const drm = (e as { code?: string }).code === 'protege-drm'
        derniereErreur = `${file.name} — ${drm ? t.errorDrm : t.errorUnknown}`
      }
    }

    if (reussites.length === 0) {
      setError(derniereErreur || t.errorUnknown)
      setState('idle')
      return
    }
    if (reussites.length > 1) {
      const JSZip = await chargerJszip()
      const zip = new JSZip()
      reussites.forEach((s) => zip.file(s.nom, s.octets))
      setArchive(await zip.generateAsync({ type: 'blob' }))
    } else {
      setArchive(null)
    }
    setSorties(reussites)
    setState('done')
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progress} />
      </ToolShell>
    )
  }

  if (state === 'done' && sorties.length > 0) {
    const multiple = sorties.length > 1
    const principal = sorties[0]
    const nomArchive = 'vellumpdf-epub-pdf.zip'
    const avertissements = messagesAvertissements([...new Set(sorties.flatMap((s) => s.avertissements))], lang)
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <ResultPanel
            filename={multiple ? nomArchive : principal.nom}
            size={multiple ? (archive?.size ?? 0) : principal.octets.byteLength}
            onDownload={() =>
              multiple && archive
                ? downloadBlob(archive, nomArchive, 'application/zip')
                : downloadBlob(principal.octets.slice(), principal.nom)
            }
            onReset={reset}
            extra={
              multiple ? (
                <div className="flex w-full max-w-md flex-col items-center gap-3">
                  <p className="text-sm text-vellum-300">{t.successLabel(sorties.length)}</p>
                  <ul className="flex w-full flex-col gap-1.5">
                    {sorties.map((s, i) => (
                      <li
                        key={`${s.nom}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2 text-left"
                      >
                        <span className="truncate text-xs text-vellum-200">{s.nom}</span>
                        <button
                          onClick={() => downloadBlob(s.octets.slice(), s.nom)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-gold-300 transition hover:text-gold-200"
                        >
                          <FileDown className="size-3.5" />
                          {t.downloadOne}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : undefined
            }
          />
          {avertissements.length > 0 && (
            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <p className="text-sm font-semibold text-ink-900">{t.warningsHeading}</p>
              <ul className="mt-2 flex list-disc flex-col gap-1 pl-5">
                {avertissements.map((a) => (
                  <li key={a} className="text-xs leading-relaxed text-ink-500">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </ToolShell>
    )
  }

  const case_ = (checked: boolean, onChange: (v: boolean) => void, label: string, hint: string) => (
    <label className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
      />
      <span>
        <span className="text-sm font-semibold text-ink-900">{label}</span>
        <span className="mt-0.5 block text-xs text-ink-500">{hint}</span>
      </span>
    </label>
  )

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept={ACCEPT}
          multiple
          onFiles={ajouter}
          label={items.length === 0 ? t.dropLabelInitial : t.dropLabelMore}
          hint={t.dropHint}
          compact={items.length > 0}
        />
        {items.length > 0 && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-900">
                {t.fileCount(items.length, formatBytes(items.reduce((s, it) => s + it.file.size, 0), lang))}
              </p>
              <button
                onClick={reset}
                className="cursor-pointer text-xs font-medium text-ink-500 transition hover:text-red-700"
              >
                {t.removeAll}
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {items.map((it) => (
                <li
                  key={it.id}
                  className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink-900">{it.file.name}</p>
                    <p className="text-xs text-ink-500">{formatBytes(it.file.size, lang)}</p>
                  </div>
                  <button
                    onClick={() => retirer(it.id)}
                    aria-label={t.remove}
                    className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {error && <ErrorNote message={error} />}

        <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/40 px-4">
          <p className="pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{t.settingsHeading}</p>
          <OptionRow label={t.formatLabel}>
            <SegmentedControl<MiseEnPageTexte['format']>
              value={format}
              onChange={setFormat}
              options={[
                { value: 'a5', label: 'A5' },
                { value: 'a4', label: 'A4' },
                { value: 'letter', label: 'Letter' },
              ]}
            />
          </OptionRow>
          <OptionRow label={t.orientationLabel}>
            <SegmentedControl<MiseEnPageTexte['orientation']>
              value={orientation}
              onChange={setOrientation}
              options={[
                { value: 'portrait', label: t.portrait },
                { value: 'paysage', label: t.landscape },
              ]}
            />
          </OptionRow>
          <OptionRow label={t.marginsLabel}>
            <SegmentedControl<MiseEnPageTexte['marges']>
              value={marges}
              onChange={setMarges}
              options={[
                { value: 'etroites', label: t.marginsNarrow },
                { value: 'normales', label: t.marginsNormal },
                { value: 'larges', label: t.marginsWide },
              ]}
            />
          </OptionRow>
          <OptionRow label={t.fontLabel}>
            <SegmentedControl<MiseEnPageTexte['police']>
              value={police}
              onChange={setPolice}
              options={[
                { value: 'serif', label: 'Times' },
                { value: 'sans', label: 'Helvetica' },
                { value: 'mono', label: 'Courier' },
              ]}
            />
          </OptionRow>
          <OptionRow label={t.sizeLabel}>
            <SegmentedControl<string>
              value={taille}
              onChange={setTaille}
              options={['10', '11', '12', '14'].map((v) => ({ value: v, label: `${v} pt` }))}
            />
          </OptionRow>
        </div>

        {case_(numeros, setNumeros, t.numbersLabel, t.numbersHint)}
        {case_(signets, setSignets, t.bookmarksLabel, t.bookmarksHint)}

        <p className="text-xs leading-relaxed text-ink-500">{t.disclaimer}</p>
        <AnnoncePolices besoins={besoinsPolices} lang={lang} />

        <Button onClick={convertir} disabled={items.length === 0} className="bouton-final self-center">
          {t.convert}
        </Button>
      </div>
    </ToolShell>
  )
}
