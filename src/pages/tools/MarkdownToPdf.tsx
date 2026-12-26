import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileDown, ImageIcon, Trash2 } from 'lucide-react'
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
import { messageTelechargementPolice, useBesoinsPolices, useBesoinsPolicesTexte } from '../../lib/annonce-polices'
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

const tool = getTool('markdown-vers-pdf')!

/**
 * Documents Markdown ou texte, et images qu'ils citent. Les extensions sont
 * écrites en toutes lettres : un .md arrive souvent sans type, ou avec
 * « text/plain » selon le système.
 */
const ACCEPT = [
  '.md',
  '.markdown',
  '.mdown',
  '.mkd',
  '.txt',
  'text/markdown',
  'text/x-markdown',
  'text/plain',
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
  'image/svg+xml',
].join(',')

const RE_DOCUMENT = /\.(md|markdown|mdown|mkd|txt)$/i

type Source = 'fichiers' | 'texte'

interface Copy {
  sourceLabel: string
  sourceFiles: string
  sourceText: string
  dropLabelInitial: string
  dropLabelMore: string
  dropHint: string
  textLabel: string
  textPlaceholder: string
  removeAll: string
  remove: string
  fileCount: (n: number, taille: string) => string
  imagesJoined: (n: number, noms: string) => string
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
  errorNoDocument: string
  errorEmpty: string
  errorUnknown: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    sourceLabel: 'Source',
    sourceFiles: 'Fichiers',
    sourceText: 'Texte collé',
    dropLabelInitial: 'Déposez vos fichiers Markdown ici',
    dropLabelMore: 'Ajouter des fichiers ou des images',
    dropHint: '.md ou .txt — et les images qu’ils citent, pour les inclure',
    textLabel: 'Texte Markdown',
    textPlaceholder: '# Mon titre\n\nUn paragraphe avec du **gras** et un [lien](https://vellumpdf.ch).\n\n- premier point\n- second point',
    removeAll: 'Tout retirer',
    remove: 'Retirer',
    fileCount: (n, taille) => `${n} document${n > 1 ? 's' : ''} — ${taille}`,
    imagesJoined: (n, noms) => `${n} image${n > 1 ? 's' : ''} jointe${n > 1 ? 's' : ''} : ${noms}`,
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
    bookmarksLabel: 'Signets d’après les titres',
    bookmarksHint: 'Les titres (#, ##, ###…) deviennent la table des matières cliquable du PDF.',
    convert: 'Convertir en PDF',
    busy: (index, total, nom) => `Conversion de ${nom} (${index}/${total})…`,
    disclaimer:
      'Syntaxe GitHub prise en charge : titres, listes, listes de tâches, tableaux, citations, blocs de code, texte barré, liens cliquables. Les images en ligne ne sont pas téléchargées : rien ne sort de l’appareil.',
    warningsHeading: 'À savoir sur ce PDF',
    successLabel: (n) => `${n} PDF prêt${n > 1 ? 's' : ''}`,
    downloadOne: 'Télécharger',
    errorNoDocument: 'Ajoutez au moins un fichier .md ou .txt : les images seules ne suffisent pas.',
    errorEmpty: 'Le texte est vide.',
    errorUnknown: 'Conversion impossible pour ce document.',
  },
  de: {
    sourceLabel: 'Quelle',
    sourceFiles: 'Dateien',
    sourceText: 'Eingefügter Text',
    dropLabelInitial: 'Legen Sie Ihre Markdown-Dateien hier ab',
    dropLabelMore: 'Dateien oder Bilder hinzufügen',
    dropHint: '.md oder .txt — und die darin verwendeten Bilder, um sie einzubinden',
    textLabel: 'Markdown-Text',
    textPlaceholder: '# Mein Titel\n\nEin Absatz mit **Fettdruck** und einem [Link](https://vellumpdf.ch).\n\n- erster Punkt\n- zweiter Punkt',
    removeAll: 'Alle entfernen',
    remove: 'Entfernen',
    fileCount: (n, taille) => `${n} Dokument${n > 1 ? 'e' : ''} — ${taille}`,
    imagesJoined: (n, noms) => `${n} Bild${n > 1 ? 'er' : ''} beigefügt: ${noms}`,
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
    numbersHint: '„1 / 12“ zentriert unten auf jeder Seite.',
    bookmarksLabel: 'Lesezeichen aus den Überschriften',
    bookmarksHint: 'Die Überschriften (#, ##, ###…) werden zum anklickbaren Inhaltsverzeichnis des PDF.',
    convert: 'In PDF umwandeln',
    busy: (index, total, nom) => `${nom} wird umgewandelt (${index}/${total})…`,
    disclaimer:
      'GitHub-Syntax wird unterstützt: Überschriften, Listen, Aufgabenlisten, Tabellen, Zitate, Codeblöcke, durchgestrichener Text, anklickbare Links. Online-Bilder werden nicht geladen: Nichts verlässt das Gerät.',
    warningsHeading: 'Gut zu wissen zu diesem PDF',
    successLabel: (n) => `${n} PDF bereit`,
    downloadOne: 'Herunterladen',
    errorNoDocument: 'Fügen Sie mindestens eine .md- oder .txt-Datei hinzu: Bilder allein genügen nicht.',
    errorEmpty: 'Der Text ist leer.',
    errorUnknown: 'Dieses Dokument lässt sich nicht umwandeln.',
  },
  it: {
    sourceLabel: 'Origine',
    sourceFiles: 'File',
    sourceText: 'Testo incollato',
    dropLabelInitial: 'Depositi qui i Suoi file Markdown',
    dropLabelMore: 'Aggiungi file o immagini',
    dropHint: '.md o .txt — e le immagini che citano, per includerle',
    textLabel: 'Testo Markdown',
    textPlaceholder: '# Il mio titolo\n\nUn paragrafo con del **grassetto** e un [link](https://vellumpdf.ch).\n\n- primo punto\n- secondo punto',
    removeAll: 'Rimuovi tutto',
    remove: 'Rimuovi',
    fileCount: (n, taille) => `${n} document${n > 1 ? 'i' : 'o'} — ${taille}`,
    imagesJoined: (n, noms) => `${n} immagin${n > 1 ? 'i allegate' : 'e allegata'}: ${noms}`,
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
    numbersHint: '«1 / 12» centrato in fondo a ogni pagina.',
    bookmarksLabel: 'Segnalibri dai titoli',
    bookmarksHint: 'I titoli (#, ##, ###…) diventano l’indice cliccabile del PDF.',
    convert: 'Converti in PDF',
    busy: (index, total, nom) => `Conversione di ${nom} (${index}/${total})…`,
    disclaimer:
      'Sintassi GitHub supportata: titoli, elenchi, elenchi di attività, tabelle, citazioni, blocchi di codice, testo barrato, link cliccabili. Le immagini online non vengono scaricate: nulla esce dal dispositivo.',
    warningsHeading: 'Da sapere su questo PDF',
    successLabel: (n) => `${n} PDF pront${n > 1 ? 'i' : 'o'}`,
    downloadOne: 'Scarica',
    errorNoDocument: 'Aggiunga almeno un file .md o .txt: le sole immagini non bastano.',
    errorEmpty: 'Il testo è vuoto.',
    errorUnknown: 'Conversione impossibile per questo documento.',
  },
  en: {
    sourceLabel: 'Source',
    sourceFiles: 'Files',
    sourceText: 'Pasted text',
    dropLabelInitial: 'Drop your Markdown files here',
    dropLabelMore: 'Add files or images',
    dropHint: '.md or .txt — plus the images they reference, to include them',
    textLabel: 'Markdown text',
    textPlaceholder: '# My title\n\nA paragraph with **bold** text and a [link](https://vellumpdf.ch).\n\n- first point\n- second point',
    removeAll: 'Remove all',
    remove: 'Remove',
    fileCount: (n, taille) => `${n} document${n > 1 ? 's' : ''} — ${taille}`,
    imagesJoined: (n, noms) => `${n} image${n > 1 ? 's' : ''} attached: ${noms}`,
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
    bookmarksLabel: 'Bookmarks from headings',
    bookmarksHint: 'Headings (#, ##, ###…) become the PDF’s clickable outline.',
    convert: 'Convert to PDF',
    busy: (index, total, nom) => `Converting ${nom} (${index}/${total})…`,
    disclaimer:
      'GitHub syntax supported: headings, lists, task lists, tables, quotes, code blocks, strikethrough, clickable links. Online images are not downloaded: nothing leaves the device.',
    warningsHeading: 'Good to know about this PDF',
    successLabel: (n) => `${n} PDF${n > 1 ? 's' : ''} ready`,
    downloadOne: 'Download',
    errorNoDocument: 'Add at least one .md or .txt file: images alone are not enough.',
    errorEmpty: 'The text is empty.',
    errorUnknown: 'This document could not be converted.',
  },
  es: {
    sourceLabel: 'Origen',
    sourceFiles: 'Archivos',
    sourceText: 'Texto pegado',
    dropLabelInitial: 'Suelte aquí sus archivos Markdown',
    dropLabelMore: 'Añadir archivos o imágenes',
    dropHint: '.md o .txt — y las imágenes que citan, para incluirlas',
    textLabel: 'Texto Markdown',
    textPlaceholder: '# Mi título\n\nUn párrafo con **negrita** y un [enlace](https://vellumpdf.ch).\n\n- primer punto\n- segundo punto',
    removeAll: 'Quitar todo',
    remove: 'Quitar',
    fileCount: (n, taille) => `${n} documento${n !== 1 ? 's' : ''} — ${taille}`,
    imagesJoined: (n, noms) => `${n} imagen${n !== 1 ? 'es adjuntas' : ' adjunta'}: ${noms}`,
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
    bookmarksLabel: 'Marcadores a partir de los títulos',
    bookmarksHint: 'Los títulos (#, ##, ###…) se convierten en el índice pulsable del PDF.',
    convert: 'Convertir a PDF',
    busy: (index, total, nom) => `Convirtiendo ${nom} (${index}/${total})…`,
    disclaimer:
      'Sintaxis de GitHub compatible: títulos, listas, listas de tareas, tablas, citas, bloques de código, texto tachado, enlaces pulsables. Las imágenes en línea no se descargan: nada sale del dispositivo.',
    warningsHeading: 'Conviene saber sobre este PDF',
    successLabel: (n) => `${n} PDF${n !== 1 ? 's' : ''} listo${n !== 1 ? 's' : ''}`,
    downloadOne: 'Descargar',
    errorNoDocument: 'Añada al menos un archivo .md o .txt: las imágenes solas no bastan.',
    errorEmpty: 'El texto está vacío.',
    errorUnknown: 'No se puede convertir este documento.',
  },
  pt: {
    sourceLabel: 'Origem',
    sourceFiles: 'Arquivos',
    sourceText: 'Texto colado',
    dropLabelInitial: 'Solte aqui os seus arquivos Markdown',
    dropLabelMore: 'Adicionar arquivos ou imagens',
    dropHint: '.md ou .txt — e as imagens que eles citam, para incluí-las',
    textLabel: 'Texto Markdown',
    textPlaceholder: '# Meu título\n\nUm parágrafo com **negrito** e um [link](https://vellumpdf.ch).\n\n- primeiro ponto\n- segundo ponto',
    removeAll: 'Remover tudo',
    remove: 'Remover',
    fileCount: (n, taille) => `${n} documento${n !== 1 ? 's' : ''} — ${taille}`,
    imagesJoined: (n, noms) => `${n} image${n !== 1 ? 'ns anexadas' : 'm anexada'}: ${noms}`,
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
    bookmarksLabel: 'Marcadores a partir dos títulos',
    bookmarksHint: 'Os títulos (#, ##, ###…) viram o sumário clicável do PDF.',
    convert: 'Converter para PDF',
    busy: (index, total, nom) => `Convertendo ${nom} (${index}/${total})…`,
    disclaimer:
      'Sintaxe do GitHub suportada: títulos, listas, listas de tarefas, tabelas, citações, blocos de código, texto tachado, links clicáveis. As imagens on-line não são baixadas: nada sai do aparelho.',
    warningsHeading: 'Bom saber sobre este PDF',
    successLabel: (n) => `${n} PDF ${n !== 1 ? 'prontos' : 'pronto'}`,
    downloadOne: 'Baixar',
    errorNoDocument: 'Adicione pelo menos um arquivo .md ou .txt: só imagens não bastam.',
    errorEmpty: 'O texto está vazio.',
    errorUnknown: 'Não foi possível converter este documento.',
  },
  hi: {
    sourceLabel: 'स्रोत',
    sourceFiles: 'फ़ाइलें',
    sourceText: 'पेस्ट किया गया टेक्स्ट',
    dropLabelInitial: 'अपनी Markdown फ़ाइलें यहाँ छोड़ें',
    dropLabelMore: 'फ़ाइलें या इमेज जोड़ें',
    dropHint: '.md या .txt — और उनमें उद्धृत इमेज, ताकि वे शामिल हो सकें',
    textLabel: 'Markdown टेक्स्ट',
    textPlaceholder: '# मेरा शीर्षक\n\nएक अनुच्छेद जिसमें **बोल्ड** और एक [लिंक](https://vellumpdf.ch) है।\n\n- पहला बिंदु\n- दूसरा बिंदु',
    removeAll: 'सब हटाएँ',
    remove: 'हटाएँ',
    fileCount: (n, taille) => `${n} दस्तावेज़ — ${taille}`,
    imagesJoined: (n, noms) => `${n} इमेज संलग्न: ${noms}`,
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
    bookmarksLabel: 'शीर्षकों के आधार पर बुकमार्क',
    bookmarksHint: 'शीर्षक (#, ##, ###…) PDF की क्लिक करने योग्य विषय-सूची बन जाते हैं।',
    convert: 'PDF में बदलें',
    busy: (index, total, nom) => `${nom} बदली जा रही है (${index}/${total})…`,
    disclaimer:
      'GitHub सिंटैक्स समर्थित है: शीर्षक, सूचियाँ, टास्क सूचियाँ, तालिकाएँ, उद्धरण, कोड ब्लॉक, कटा हुआ टेक्स्ट, क्लिक करने योग्य लिंक। ऑनलाइन इमेज डाउनलोड नहीं की जातीं: डिवाइस से कुछ बाहर नहीं जाता।',
    warningsHeading: 'इस PDF के बारे में जानने योग्य बातें',
    successLabel: (n) => `${n} PDF तैयार`,
    downloadOne: 'डाउनलोड करें',
    errorNoDocument: 'कम से कम एक .md या .txt फ़ाइल जोड़ें: सिर्फ़ इमेज काफ़ी नहीं हैं।',
    errorEmpty: 'टेक्स्ट खाली है।',
    errorUnknown: 'इस दस्तावेज़ का रूपांतरण संभव नहीं हुआ।',
  },
  ar: {
    sourceLabel: 'المصدر',
    sourceFiles: 'ملفات',
    sourceText: 'نص ملصوق',
    dropLabelInitial: 'أفلت ملفات Markdown هنا',
    dropLabelMore: 'إضافة ملفات أو صور',
    dropHint: '.md أو .txt — والصور التي يشيران إليها، لتضمينها',
    textLabel: 'نص Markdown',
    textPlaceholder: '# عنواني\n\nفقرة تحتوي على **نص غامق** و[رابط](https://vellumpdf.ch).\n\n- النقطة الأولى\n- النقطة الثانية',
    removeAll: 'إزالة الكل',
    remove: 'إزالة',
    fileCount: (n, taille) => `${formaAr(n, 'مستند واحد', 'مستندان', 'مستندات', 'مستندًا')} — ${taille}`,
    imagesJoined: (n, noms) => `الصور المرفقة (${n}): ${noms}`,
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
    bookmarksLabel: 'إشارات مرجعية بحسب العناوين',
    bookmarksHint: 'تصبح العناوين (#، ##، ###…) جدول المحتويات القابل للنقر في ملف PDF.',
    convert: 'التحويل إلى PDF',
    busy: (index, total, nom) => `جارٍ تحويل ${nom} (${index}/${total})…`,
    disclaimer:
      'صياغة GitHub المدعومة: العناوين، والقوائم، وقوائم المهام، والجداول، والاقتباسات، وكتل الشيفرة، والنص المشطوب، والروابط القابلة للنقر. لا تُنزَّل الصور الموجودة على الإنترنت: لا شيء يغادر الجهاز.',
    warningsHeading: 'ما يجب معرفته عن ملف PDF هذا',
    successLabel: (n) => `ملفات PDF الجاهزة: ${n}`,
    downloadOne: 'تنزيل',
    errorNoDocument: 'أضف ملف .md أو .txt واحدًا على الأقل: لا تكفي الصور وحدها.',
    errorEmpty: 'النص فارغ.',
    errorUnknown: 'تعذّر تحويل هذا المستند.',
  },
  th: {
    sourceLabel: 'แหล่งที่มา',
    sourceFiles: 'ไฟล์',
    sourceText: 'ข้อความที่วาง',
    dropLabelInitial: 'วางไฟล์ Markdown ของคุณที่นี่',
    dropLabelMore: 'เพิ่มไฟล์หรือรูปภาพ',
    dropHint: '.md หรือ .txt — และรูปภาพที่ไฟล์เหล่านั้นอ้างถึง เพื่อรวมไว้ด้วย',
    textLabel: 'ข้อความ Markdown',
    textPlaceholder: '# ชื่อเรื่องของฉัน\n\nย่อหน้าที่มี **ตัวหนา** และ [ลิงก์](https://vellumpdf.ch)\n\n- ข้อแรก\n- ข้อที่สอง',
    removeAll: 'นำออกทั้งหมด',
    remove: 'นำออก',
    fileCount: (n, taille) => `${n} เอกสาร — ${taille}`,
    imagesJoined: (n, noms) => `แนบรูปภาพ ${n} รูป: ${noms}`,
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
    bookmarksLabel: 'บุ๊กมาร์กตามหัวเรื่อง',
    bookmarksHint: 'หัวเรื่อง (#, ##, ###…) กลายเป็นสารบัญที่คลิกได้ของ PDF',
    convert: 'แปลงเป็น PDF',
    busy: (index, total, nom) => `กำลังแปลง ${nom} (${index}/${total})…`,
    disclaimer:
      'รองรับไวยากรณ์ของ GitHub ได้แก่ หัวเรื่อง รายการ รายการงาน ตาราง การอ้างอิง บล็อกโค้ด ข้อความขีดฆ่า และลิงก์ที่คลิกได้ รูปภาพออนไลน์จะไม่ถูกดาวน์โหลด ไม่มีสิ่งใดออกจากอุปกรณ์',
    warningsHeading: 'สิ่งที่ควรรู้เกี่ยวกับ PDF นี้',
    successLabel: (n) => `PDF พร้อมแล้ว ${n} ไฟล์`,
    downloadOne: 'ดาวน์โหลด',
    errorNoDocument: 'เพิ่มไฟล์ .md หรือ .txt อย่างน้อยหนึ่งไฟล์ รูปภาพอย่างเดียวไม่เพียงพอ',
    errorEmpty: 'ข้อความว่างเปล่า',
    errorUnknown: 'แปลงเอกสารนี้ไม่ได้',
  },
  ja: {
    sourceLabel: '入力元',
    sourceFiles: 'ファイル',
    sourceText: '貼り付けたテキスト',
    dropLabelInitial: 'ここにMarkdownファイルをドロップ',
    dropLabelMore: 'ファイルや画像を追加',
    dropHint: '.mdまたは.txt。参照している画像も一緒に入れると取り込まれます',
    textLabel: 'Markdownテキスト',
    textPlaceholder: '# 見出し\n\n**太字**と[リンク](https://vellumpdf.ch)を含む段落です。\n\n- 1つ目の項目\n- 2つ目の項目',
    removeAll: 'すべて削除',
    remove: '削除',
    fileCount: (n, taille) => `${n}件のドキュメント — ${taille}`,
    imagesJoined: (n, noms) => `添付した画像${n}枚：${noms}`,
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
    bookmarksLabel: '見出しからしおりを作成',
    bookmarksHint: '見出し（#、##、###…）が、PDFのクリックできる目次になります。',
    convert: 'PDFに変換',
    busy: (index, total, nom) => `${nom}を変換しています（${index}/${total}）…`,
    disclaimer:
      'GitHub記法に対応しています：見出し、リスト、タスクリスト、表、引用、コードブロック、取り消し線、クリックできるリンク。オンライン上の画像はダウンロードされません。何もデバイスの外に出ません。',
    warningsHeading: 'このPDFについて知っておくこと',
    successLabel: (n) => `完成したPDF：${n}件`,
    downloadOne: 'ダウンロード',
    errorNoDocument: '.mdまたは.txtのファイルを少なくとも1つ追加してください。画像だけでは変換できません。',
    errorEmpty: 'テキストが空です。',
    errorUnknown: 'このドキュメントを変換できませんでした。',
  },
  uk: {
    sourceLabel: 'Джерело',
    sourceFiles: 'Файли',
    sourceText: 'Вставлений текст',
    dropLabelInitial: 'Перетягніть сюди Ваші файли Markdown',
    dropLabelMore: 'Додати файли чи зображення',
    dropHint: '.md чи .txt, а також зображення, на які вони посилаються, щоб їх включити',
    textLabel: 'Текст Markdown',
    textPlaceholder: '# Мій заголовок\n\nАбзац із **напівжирним** і [посиланням](https://vellumpdf.ch).\n\n- перший пункт\n- другий пункт',
    removeAll: 'Видалити все',
    remove: 'Видалити',
    fileCount: (n, taille) => `${n} ${formaUk(n, 'документ', 'документи', 'документів')} — ${taille}`,
    imagesJoined: (n, noms) => `Прикріплено зображень: ${n} (${noms})`,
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
    bookmarksLabel: 'Закладки із заголовків',
    bookmarksHint: 'Заголовки (#, ##, ###…) стають клікабельним змістом PDF.',
    convert: 'Конвертувати в PDF',
    busy: (index, total, nom) => `Конвертація ${nom} (${index}/${total})…`,
    disclaimer:
      'Підтримується синтаксис GitHub: заголовки, списки, списки завдань, таблиці, цитати, блоки коду, закреслений текст, клікабельні посилання. Онлайн-зображення не завантажуються: з пристрою нічого не виходить.',
    warningsHeading: 'Що варто знати про цей PDF',
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Завантажити',
    errorNoDocument: 'Додайте принаймні один файл .md чи .txt: самих зображень недостатньо.',
    errorEmpty: 'Текст порожній.',
    errorUnknown: 'Не вдалося конвертувати цей документ.',
  },
  ko: {
    sourceLabel: '원본',
    sourceFiles: '파일',
    sourceText: '붙여넣은 텍스트',
    dropLabelInitial: 'Markdown 파일을 여기에 놓으세요',
    dropLabelMore: '파일 또는 이미지 추가',
    dropHint: '.md 또는 .txt — 그리고 포함하려는 이미지도 함께 놓으세요',
    textLabel: 'Markdown 텍스트',
    textPlaceholder: '# 제목\n\n**굵은 글씨**와 [링크](https://vellumpdf.ch)가 들어 있는 문단입니다.\n\n- 첫 번째 항목\n- 두 번째 항목',
    removeAll: '모두 제거',
    remove: '제거',
    fileCount: (n, taille) => `문서 ${n}개 — ${taille}`,
    imagesJoined: (n, noms) => `첨부한 이미지 ${n}개: ${noms}`,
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
    bookmarksLabel: '제목에서 책갈피 만들기',
    bookmarksHint: '제목(#, ##, ###…)이 PDF의 클릭 가능한 목차가 됩니다.',
    convert: 'PDF로 변환',
    busy: (index, total, nom) => `${nom} 변환 중(${index}/${total})…`,
    disclaimer:
      'GitHub 문법을 지원합니다: 제목, 목록, 할 일 목록, 표, 인용문, 코드 블록, 취소선, 클릭 가능한 링크. 온라인 이미지는 내려받지 않습니다. 아무것도 기기 밖으로 나가지 않습니다.',
    warningsHeading: '이 PDF에 대해 알아 두면 좋은 점',
    successLabel: (n) => `완성된 PDF ${n}개`,
    downloadOne: '내려받기',
    errorNoDocument: '.md 또는 .txt 파일을 하나 이상 추가하세요. 이미지만으로는 충분하지 않습니다.',
    errorEmpty: '텍스트가 비어 있습니다.',
    errorUnknown: '이 문서를 변환할 수 없습니다.',
  },
  ru: {
    sourceLabel: 'Источник',
    sourceFiles: 'Файлы',
    sourceText: 'Вставленный текст',
    dropLabelInitial: 'Перетащите сюда ваши файлы Markdown',
    dropLabelMore: 'Добавить файлы или изображения',
    dropHint: '.md или .txt — и изображения, на которые они ссылаются, чтобы включить их',
    textLabel: 'Текст Markdown',
    textPlaceholder: '# Мой заголовок\n\nАбзац с **полужирным** и [ссылкой](https://vellumpdf.ch).\n\n- первый пункт\n- второй пункт',
    removeAll: 'Убрать все',
    remove: 'Убрать',
    fileCount: (n, taille) => `${n} ${formaRu(n, 'документ', 'документа', 'документов')} — ${taille}`,
    imagesJoined: (n, noms) => `Приложено изображений: ${n}: ${noms}`,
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
    bookmarksLabel: 'Закладки по заголовкам',
    bookmarksHint: 'Заголовки (#, ##, ###…) становятся кликабельным оглавлением PDF.',
    convert: 'Преобразовать в PDF',
    busy: (index, total, nom) => `Преобразование ${nom} (${index}/${total})…`,
    disclaimer:
      'Поддерживается синтаксис GitHub: заголовки, списки, списки задач, таблицы, цитаты, блоки кода, зачёркнутый текст, кликабельные ссылки. Изображения из интернета не загружаются: ничего не покидает устройство.',
    warningsHeading: 'Что нужно знать об этом PDF',
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Скачать',
    errorNoDocument: 'Добавьте хотя бы один файл .md или .txt: одних изображений недостаточно.',
    errorEmpty: 'Текст пуст.',
    errorUnknown: 'Не удалось преобразовать этот документ.',
  },
  zh: {
    sourceLabel: '来源',
    sourceFiles: '文件',
    sourceText: '粘贴的文字',
    dropLabelInitial: '请把您的 Markdown 文件放到这里',
    dropLabelMore: '添加文件或图片',
    dropHint: '.md 或 .txt——以及它们引用的图片，以便一并包含',
    textLabel: 'Markdown 文本',
    textPlaceholder: '# 我的标题\n\n一个段落，包含 **粗体** 和一个[链接](https://vellumpdf.ch)。\n\n- 第一点\n- 第二点',
    removeAll: '全部移除',
    remove: '移除',
    fileCount: (n, taille) => `${n} 个文档——${taille}`,
    imagesJoined: (n, noms) => `已附带 ${n} 张图片：${noms}`,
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
    bookmarksLabel: '根据标题生成书签',
    bookmarksHint: '标题（#、##、###……）会变成 PDF 中可点击的目录。',
    convert: '转换为 PDF',
    busy: (index, total, nom) => `正在转换 ${nom}（${index}/${total}）…`,
    disclaimer:
      '支持 GitHub 语法：标题、列表、任务列表、表格、引用、代码块、删除线、可点击的链接。在线图片不会被下载：任何内容都不会离开设备。',
    warningsHeading: '关于此 PDF，需要了解',
    successLabel: (n) => `${n} 个 PDF 已就绪`,
    downloadOne: '下载',
    errorNoDocument: '请至少添加一个 .md 或 .txt 文件：只有图片是不够的。',
    errorEmpty: '文本为空。',
    errorUnknown: '无法转换此文档。',
  },
  pl: {
    sourceLabel: 'Źródło',
    sourceFiles: 'Pliki',
    sourceText: 'Wklejony tekst',
    dropLabelInitial: 'Upuść tutaj swoje pliki Markdown',
    dropLabelMore: 'Dodaj pliki lub obrazy',
    dropHint: '.md lub .txt — oraz obrazy, do których się odwołują, aby je dołączyć',
    textLabel: 'Tekst Markdown',
    textPlaceholder: '# Mój tytuł\n\nAkapit z **pogrubieniem** i [linkiem](https://vellumpdf.ch).\n\n- pierwszy punkt\n- drugi punkt',
    removeAll: 'Usuń wszystko',
    remove: 'Usuń',
    fileCount: (n, taille) => `${n} ${n === 1 ? 'dokument' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dokumenty' : 'dokumentów'} — ${taille}`,
    imagesJoined: (n, noms) => `${n} ${n === 1 ? 'dołączony obraz' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dołączone obrazy' : 'dołączonych obrazów'}: ${noms}`,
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
    bookmarksLabel: 'Zakładki na podstawie nagłówków',
    bookmarksHint: 'Nagłówki (#, ##, ###…) stają się klikalnym spisem treści pliku PDF.',
    convert: 'Przekonwertuj na PDF',
    busy: (index, total, nom) => `Konwertowanie ${nom} (${index}/${total})…`,
    disclaimer:
      'Obsługiwana składnia GitHub: nagłówki, listy, listy zadań, tabele, cytaty, bloki kodu, przekreślenie, klikalne linki. Obrazy online nie są pobierane: nic nie opuszcza urządzenia.',
    warningsHeading: 'Warto wiedzieć o tym pliku PDF',
    successLabel: (n) => `${n} ${n === 1 ? 'plik PDF gotowy' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki PDF gotowe' : 'plików PDF gotowych'}`,
    downloadOne: 'Pobierz',
    errorNoDocument: 'Dodaj przynajmniej jeden plik .md lub .txt: same obrazy nie wystarczą.',
    errorEmpty: 'Tekst jest pusty.',
    errorUnknown: 'Nie udało się przekonwertować tego dokumentu.',
  },
  tr: {
    sourceLabel: 'Kaynak',
    sourceFiles: 'Dosyalar',
    sourceText: 'Yapıştırılan metin',
    dropLabelInitial: 'Markdown dosyalarınızı buraya bırakın',
    dropLabelMore: 'Dosya veya görsel ekle',
    dropHint: '.md veya .txt — ve içlerinde geçen görseller, dahil edilmek üzere',
    textLabel: 'Markdown metni',
    textPlaceholder: '# Başlığım\n\n**Kalın** metin ve bir [bağlantı](https://vellumpdf.ch) içeren bir paragraf.\n\n- birinci madde\n- ikinci madde',
    removeAll: 'Tümünü kaldır',
    remove: 'Kaldır',
    fileCount: (n, taille) => `${n} belge — ${taille}`,
    imagesJoined: (n, noms) => `${n} görsel eklendi: ${noms}`,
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
    bookmarksLabel: 'Başlıklardan yer imleri',
    bookmarksHint: 'Başlıklar (#, ##, ###…) PDF’in tıklanabilir içindekiler dizinine dönüşür.',
    convert: 'PDF’e dönüştür',
    busy: (index, total, nom) => `${nom} dönüştürülüyor (${index}/${total})…`,
    disclaimer:
      'GitHub söz dizimi desteklenir: başlıklar, listeler, yapılacaklar listeleri, tablolar, alıntılar, kod blokları, üstü çizili metin, tıklanabilir bağlantılar. Çevrimiçi görseller indirilmez: hiçbir şey cihazdan çıkmaz.',
    warningsHeading: 'Bu PDF hakkında bilinmesi iyi olan',
    successLabel: (n) => `${n} PDF hazır`,
    downloadOne: 'İndir',
    errorNoDocument: 'En az bir .md veya .txt dosyası ekleyin: yalnızca görseller yeterli değildir.',
    errorEmpty: 'Metin boş.',
    errorUnknown: 'Bu belge dönüştürülemedi.',
  },
  id: {
    sourceLabel: 'Sumber',
    sourceFiles: 'Berkas',
    sourceText: 'Teks yang ditempel',
    dropLabelInitial: 'Letakkan berkas Markdown Anda di sini',
    dropLabelMore: 'Tambahkan berkas atau gambar',
    dropHint: '.md atau .txt — beserta gambar yang dirujuknya, untuk disertakan',
    textLabel: 'Teks Markdown',
    textPlaceholder: '# Judul saya\n\nSatu paragraf dengan teks **tebal** dan sebuah [tautan](https://vellumpdf.ch).\n\n- poin pertama\n- poin kedua',
    removeAll: 'Hapus semua',
    remove: 'Hapus',
    fileCount: (n, taille) => `${n} dokumen — ${taille}`,
    imagesJoined: (n, noms) => `${n} gambar dilampirkan: ${noms}`,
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
    bookmarksLabel: 'Markah dari judul',
    bookmarksHint: 'Judul (#, ##, ###…) menjadi daftar isi PDF yang dapat diklik.',
    convert: 'Konversi ke PDF',
    busy: (index, total, nom) => `Mengonversi ${nom} (${index}/${total})…`,
    disclaimer:
      'Sintaks GitHub didukung: judul, daftar, daftar tugas, tabel, kutipan, blok kode, teks dicoret, tautan yang dapat diklik. Gambar daring tidak diunduh: tidak ada yang keluar dari perangkat.',
    warningsHeading: 'Yang perlu diketahui tentang PDF ini',
    successLabel: (n) => `${n} PDF siap`,
    downloadOne: 'Unduh',
    errorNoDocument: 'Tambahkan minimal satu berkas .md atau .txt: gambar saja tidak cukup.',
    errorEmpty: 'Teksnya kosong.',
    errorUnknown: 'Dokumen ini tidak dapat dikonversi.',
  },
  nl: {
    sourceLabel: 'Bron',
    sourceFiles: 'Bestanden',
    sourceText: 'Geplakte tekst',
    dropLabelInitial: 'Sleep uw Markdown-bestanden hierheen',
    dropLabelMore: 'Bestanden of afbeeldingen toevoegen',
    dropHint: '.md of .txt — plus de afbeeldingen waarnaar ze verwijzen, om ze op te nemen',
    textLabel: 'Markdown-tekst',
    textPlaceholder: '# Mijn titel\n\nEen alinea met **vet** en een [link](https://vellumpdf.ch).\n\n- eerste punt\n- tweede punt',
    removeAll: 'Alles verwijderen',
    remove: 'Verwijderen',
    fileCount: (n, taille) => `${n} document${n !== 1 ? 'en' : ''} — ${taille}`,
    imagesJoined: (n, noms) => `${n} afbeelding${n !== 1 ? 'en bijgevoegd' : ' bijgevoegd'}: ${noms}`,
    settingsHeading: 'Pagina-indeling',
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
    numbersHint: '„1 / 12” gecentreerd onderaan elke pagina.',
    bookmarksLabel: 'Bladwijzers op basis van de titels',
    bookmarksHint: 'De titels (#, ##, ###…) worden de klikbare inhoudsopgave van de PDF.',
    convert: 'Omzetten naar PDF',
    busy: (index, total, nom) => `${nom} wordt omgezet (${index}/${total})…`,
    disclaimer:
      'GitHub-syntax ondersteund: titels, lijsten, taaklijsten, tabellen, citaten, codeblokken, doorgestreepte tekst, klikbare links. Online afbeeldingen worden niet gedownload: er verlaat niets het apparaat.',
    warningsHeading: 'Goed om te weten over deze PDF',
    successLabel: (n) => `${n} PDF${n !== 1 ? '’s' : ''} klaar`,
    downloadOne: 'Downloaden',
    errorNoDocument: 'Voeg minstens één .md- of .txt-bestand toe: alleen afbeeldingen zijn niet genoeg.',
    errorEmpty: 'De tekst is leeg.',
    errorUnknown: 'Dit document kan niet worden omgezet.',
  },
  vi: {
    sourceLabel: 'Nguồn',
    sourceFiles: 'Tệp',
    sourceText: 'Văn bản dán vào',
    dropLabelInitial: 'Thả tệp Markdown của bạn vào đây',
    dropLabelMore: 'Thêm tệp hoặc hình ảnh',
    dropHint: '.md hoặc .txt — cùng các hình ảnh được tham chiếu, để đưa vào tài liệu',
    textLabel: 'Văn bản Markdown',
    textPlaceholder: '# Tiêu đề của tôi\n\nMột đoạn văn có chữ **đậm** và một [liên kết](https://vellumpdf.ch).\n\n- điểm thứ nhất\n- điểm thứ hai',
    removeAll: 'Xóa tất cả',
    remove: 'Xóa',
    fileCount: (n, taille) => `${n} tài liệu — ${taille}`,
    imagesJoined: (n, noms) => `${n} hình ảnh đính kèm: ${noms}`,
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
    numbersHint: '« 1 / 12 » căn giữa ở cuối mỗi trang.',
    bookmarksLabel: 'Dấu trang theo tiêu đề',
    bookmarksHint: 'Các tiêu đề (#, ##, ###…) trở thành mục lục có thể nhấp trong PDF.',
    convert: 'Chuyển đổi sang PDF',
    busy: (index, total, nom) => `Đang chuyển đổi ${nom} (${index}/${total})…`,
    disclaimer:
      'Hỗ trợ cú pháp GitHub: tiêu đề, danh sách, danh sách công việc, bảng, trích dẫn, khối mã, gạch ngang, liên kết có thể nhấp. Hình ảnh trực tuyến không được tải lên: không có gì rời khỏi thiết bị.',
    warningsHeading: 'Cần biết về PDF này',
    successLabel: (n) => `${n} PDF đã sẵn sàng`,
    downloadOne: 'Tải xuống',
    errorNoDocument: 'Thêm ít nhất một tệp .md hoặc .txt: chỉ hình ảnh thì không đủ.',
    errorEmpty: 'Văn bản đang trống.',
    errorUnknown: 'Không thể chuyển đổi tài liệu này.',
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

export default function MarkdownToPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [source, setSource] = useState<Source>('fichiers')
  const [items, setItems] = useState<Item[]>([])
  const [texte, setTexte] = useState('')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progress, setProgress] = useState('')
  const [sorties, setSorties] = useState<Sortie[]>([])
  const [archive, setArchive] = useState<Blob | null>(null)
  const [format, setFormat] = useState<MiseEnPageTexte['format']>(lang === 'en' ? 'letter' : 'a4')
  const [orientation, setOrientation] = useState<MiseEnPageTexte['orientation']>('portrait')
  const [marges, setMarges] = useState<MiseEnPageTexte['marges']>('normales')
  const [police, setPolice] = useState<MiseEnPageTexte['police']>('sans')
  const [taille, setTaille] = useState('11')
  const [numeros, setNumeros] = useState(false)
  const [signets, setSignets] = useState(true)

  const documents = items.filter((it) => RE_DOCUMENT.test(it.file.name))
  const images = items.filter((it) => !RE_DOCUMENT.test(it.file.name))
  const besoinsFichiers = useBesoinsPolices(documents.map((it) => it.file))
  const besoinsTexte = useBesoinsPolicesTexte(source === 'texte' ? texte : '')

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
    setError('')
    const aConvertir: { nom: string; bytes: Uint8Array }[] = []
    if (source === 'texte') {
      if (!texte.trim()) {
        setError(t.errorEmpty)
        return
      }
      aConvertir.push({ nom: 'vellumpdf-markdown.md', bytes: new TextEncoder().encode(texte) })
    } else if (documents.length === 0) {
      setError(t.errorNoDocument)
      return
    }
    setState('working')

    // Images jointes, retrouvées par leur nom de fichier dans le Markdown.
    const ressources = new Map<string, Uint8Array>()
    for (const img of images) ressources.set(img.file.name.toLowerCase(), await readFileBytes(img.file))
    if (source === 'fichiers') {
      for (const d of documents) aConvertir.push({ nom: d.file.name, bytes: await readFileBytes(d.file) })
    }

    const miseEnPage: MiseEnPageTexte = { format, orientation, marges, police, taille: Number(taille), numeros }
    const reussites: Sortie[] = []
    const pris = new Set<string>()
    let derniereErreur = ''
    for (let i = 0; i < aConvertir.length; i++) {
      const { nom, bytes } = aConvertir[i]
      setProgress(t.busy(i + 1, aConvertir.length, nom))
      try {
        const attente = t.busy(i + 1, aConvertir.length, nom)
        const { pdf, avertissements } = await officeToPdf(
          { name: nom, bytes },
          { miseEnPage, ressources, signets, onPolice: (v, recus, total) => setProgress(recus >= total ? attente : messageTelechargementPolice(lang, v, recus, total)) },
        )
        let sortie = `${baseName(nom)}.pdf`
        for (let n = 2; pris.has(sortie); n++) sortie = `${baseName(nom)}-${n}.pdf`
        pris.add(sortie)
        reussites.push({ nom: sortie, octets: pdf, avertissements })
      } catch {
        derniereErreur = `${nom} — ${t.errorUnknown}`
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
    const nomArchive = 'vellumpdf-markdown-pdf.zip'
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

  const pret = source === 'texte' ? texte.trim().length > 0 : documents.length > 0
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
        <OptionRow label={t.sourceLabel}>
          <SegmentedControl<Source>
            value={source}
            onChange={setSource}
            options={[
              { value: 'fichiers', label: t.sourceFiles },
              { value: 'texte', label: t.sourceText },
            ]}
          />
        </OptionRow>

        {source === 'fichiers' ? (
          <>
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
                    {t.fileCount(documents.length, formatBytes(documents.reduce((s, it) => s + it.file.size, 0), lang))}
                  </p>
                  <button
                    onClick={reset}
                    className="cursor-pointer text-xs font-medium text-ink-500 transition hover:text-red-700"
                  >
                    {t.removeAll}
                  </button>
                </div>
                <ul className="flex flex-col gap-2">
                  {documents.map((it) => (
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
                {images.length > 0 && (
                  <p className="flex items-center gap-2 text-xs text-ink-500">
                    <ImageIcon className="size-3.5 shrink-0 text-gold-500" />
                    {t.imagesJoined(images.length, images.map((i) => i.file.name).join(', '))}
                  </p>
                )}
              </>
            )}
          </>
        ) : (
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-ink-900">{t.textLabel}</span>
            <textarea
              value={texte}
              onChange={(e) => setTexte(e.target.value)}
              rows={14}
              spellCheck={false}
              placeholder={t.textPlaceholder}
              className="rounded-xl border border-ink-900/15 bg-white px-4 py-3 font-mono text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            />
          </label>
        )}

        {error && <ErrorNote message={error} />}

        <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/40 px-4">
          <p className="pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{t.settingsHeading}</p>
          <OptionRow label={t.formatLabel}>
            <SegmentedControl<MiseEnPageTexte['format']>
              value={format}
              onChange={setFormat}
              options={[
                { value: 'a4', label: 'A4' },
                { value: 'letter', label: 'Letter' },
                { value: 'a5', label: 'A5' },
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
                // Les trois polices standard de tout lecteur PDF : leur nom
                // est plus court et plus exact qu'une périphrase.
                { value: 'sans', label: 'Helvetica' },
                { value: 'serif', label: 'Times' },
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
        <AnnoncePolices besoins={source === 'texte' ? besoinsTexte : besoinsFichiers} lang={lang} />

        <Button onClick={convertir} disabled={!pret} className="self-center">
          {t.convert}
        </Button>
      </div>
    </ToolShell>
  )
}
