import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, FileText, Image as ImageIcon, Loader2, TextSelect, Wand2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import {
  baseName,
  closePdfJsDoc,
  downloadBlob,
  estErreurMotDePasse,
  formatBytes,
  openPdfJsDoc,
  readFileBytes,
  renderPageToCanvas,
} from '../../lib/pdf'
import { ameliorerScan } from '../../lib/scan'
import { chargerPdfLib } from '../../lib/bibliotheques'
import type { ScanIntensite, ScanMode } from '../../lib/scan'
import { redresserCanvas } from '../../lib/scanTools'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Comparateur } from '../../components/Comparateur'
import { Button } from '../../components/ui'
import {
  ErrorNote,
  OptionRow,
  ResultPanel,
  SegmentedControl,
  useEnchainer,
  PanneauRamene,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'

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

const tool = getTool('ameliorer-scan')!

/** Résolution de rastérisation des pages PDF : largement suffisante pour la lecture et un futur OCR. */
const DPI_SCAN = 200
/** Un PDF mesure ses pages en points typographiques : 72 points = 1 pouce. */
const POINTS_PAR_POUCE = 72
/**
 * Plus grand côté d'une page traitée. Au-delà, la mémoire d'un téléphone ne
 * suit plus (Safari refuse un canvas de plus de 16 millions de pixels), sans
 * gain de lisibilité : une page A4 y est déjà à plus de 300 points par pouce.
 */
const COTE_MAX_PX = 3600
/** Largeur de l'aperçu : assez pour juger la netteté une fois la page agrandie. */
const LARGEUR_APERCU = 1400
/** Une photo devient une page dont le grand côté est celui d'une feuille A4 (en points). */
const GRAND_COTE_PAGE = 842
const QUALITE_JPEG = 0.85
const QUALITE_APERCU = 0.9
/** Largeur / hauteur des images d'exemple (public/exemples/lisible). */
const RATIO_EXEMPLE = 1000 / 1150

type Kind = 'pdf' | 'image'

/** Charge un fichier image dans un canvas, à sa résolution native plafonnée à `COTE_MAX_PX`. */
async function loadImageToCanvas(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error('IMAGE_LOAD_FAILED'))
      el.src = url
    })
    const canvas = document.createElement('canvas')
    const echelle = Math.min(1, COTE_MAX_PX / Math.max(img.naturalWidth, img.naturalHeight))
    canvas.width = Math.max(1, Math.round(img.naturalWidth * echelle))
    canvas.height = Math.max(1, Math.round(img.naturalHeight * echelle))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('NO_CANVAS_CTX')
    // Un PNG à fond transparent deviendrait noir une fois encodé en JPEG.
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Réduit un canvas à une largeur maximale, pour un aperçu rapide à recalculer. */
function downscaleCanvas(source: HTMLCanvasElement, maxWidth: number): HTMLCanvasElement {
  const scale = Math.min(1, maxWidth / source.width)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(source.width * scale))
  canvas.height = Math.max(1, Math.round(source.height * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('NO_CANVAS_CTX')
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height)
  return canvas
}

/** Rend une page du PDF à `DPI_SCAN`, sans dépasser `COTE_MAX_PX`. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function rendrePage(doc: any, index: number) {
  const page = await doc.getPage(index + 1)
  const { width, height } = page.getViewport({ scale: 1 })
  const echelle = Math.min(DPI_SCAN / POINTS_PAR_POUCE, COTE_MAX_PX / Math.max(width, height))
  const { canvas } = await renderPageToCanvas(doc, index, echelle)
  return { canvas, largeurPt: width as number, hauteurPt: height as number }
}

/**
 * Encode un canvas en JPEG (octets bruts, pour embedJpg).
 *
 * `toDataURL` plutôt que `toBlob` : Chrome ne lance l'encodage de `toBlob` que
 * lorsqu'il est inoccupé, ce que l'animation d'attente empêche — mesuré à une
 * seconde perdue par page le 16.12.2026.
 */
function canvasToJpegBytes(canvas: HTMLCanvasElement, quality: number): Uint8Array {
  const url = canvas.toDataURL('image/jpeg', quality)
  if (!url.startsWith('data:image/jpeg')) throw new Error('JPEG_ENCODE_FAILED')
  return Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0))
}

interface Copy {
  dropLabelInitial: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  inFile: string
  modeLabel: string
  modeOptions: { value: ScanMode; label: string }[]
  intensiteLabel: string
  intensiteHint: string
  intensiteOptions: { value: ScanIntensite; label: string }[]
  netteteLabel: string
  netteteHint: string
  beforeLabel: string
  afterLabel: string
  applyLabel: string
  busyProcessing: string
  pageInfo: (current: number, total: number) => string
  outputNote: string
  ocrSuggestion: string
  ocrButton: string
  redresserLabel: string
  redresserHint: string
  zoomIn: string
  zoomOut: string
  compareLabel: string
  previousPage: string
  nextPage: string
  exampleLegend: string
  encryptedError: string
  openError: string
  applyError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez un PDF ou une image ici',
    dropLabelReplace: 'Remplacer le fichier',
    dropHint: 'PDF scanné ou photo — JPG, PNG, WEBP',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    inFile: 'dans',
    modeLabel: 'Rendu',
    modeOptions: [
      { value: 'couleur', label: 'Couleur' },
      { value: 'gris', label: 'Gris' },
      { value: 'nb', label: 'Noir et blanc' },
    ],
    intensiteLabel: 'Intensité',
    intensiteHint: 'Force du blanchiment et du contraste appliqués au fond et au texte.',
    intensiteOptions: [
      { value: 'leger', label: 'Léger' },
      { value: 'normal', label: 'Normal' },
      { value: 'fort', label: 'Fort' },
    ],
    netteteLabel: 'Netteté',
    netteteHint: 'Rend les lettres plus nettes.',
    beforeLabel: 'Avant',
    afterLabel: 'Après',
    applyLabel: 'Améliorer et générer le PDF',
    busyProcessing: 'Amélioration de vos pages…',
    pageInfo: (current, total) => `Page ${current} sur ${total}`,
    outputNote:
      'Le fichier produit est un PDF image (rastérisé) : chaque page est une photo nettoyée, pas du texte modifiable.',
    ocrSuggestion:
      'Pour rendre ce texte sélectionnable et cherchable, passez-le ensuite dans l’outil de reconnaissance de texte.',
    ocrButton: 'Rendre le texte sélectionnable',
    redresserLabel: 'Redresser la page',
    redresserHint: 'Remet à l’horizontale une page de travers.',
    zoomIn: 'Agrandir',
    zoomOut: 'Page entière',
    compareLabel: 'Comparer avant et après',
    previousPage: 'Page précédente',
    nextPage: 'Page suivante',
    exampleLegend: 'Exemple : une page de démonstration, floue et dans l’ombre, traitée par cet outil.',
    encryptedError: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    openError: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF ou d’une image valide.',
    applyError: 'Impossible d’améliorer ce document. Réessayez.',
  },
  de: {
    dropLabelInitial: 'Legen Sie ein PDF oder ein Bild hier ab',
    dropLabelReplace: 'Datei ersetzen',
    dropHint: 'Gescanntes PDF oder Foto — JPG, PNG, WEBP',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    inFile: 'in',
    modeLabel: 'Darstellung',
    modeOptions: [
      { value: 'couleur', label: 'Farbe' },
      { value: 'gris', label: 'Grau' },
      { value: 'nb', label: 'Schwarzweiss' },
    ],
    intensiteLabel: 'Intensität',
    intensiteHint: 'Stärke der Aufhellung und des Kontrasts, angewendet auf Hintergrund und Text.',
    intensiteOptions: [
      { value: 'leger', label: 'Leicht' },
      { value: 'normal', label: 'Normal' },
      { value: 'fort', label: 'Stark' },
    ],
    netteteLabel: 'Schärfe',
    netteteHint: 'Macht die Buchstaben schärfer.',
    beforeLabel: 'Vorher',
    afterLabel: 'Nachher',
    applyLabel: 'Verbessern und PDF erstellen',
    busyProcessing: 'Ihre Seiten werden verbessert…',
    pageInfo: (current, total) => `Seite ${current} von ${total}`,
    outputNote:
      'Die erzeugte Datei ist ein Bild-PDF (gerastert): Jede Seite ist ein bereinigtes Foto, kein bearbeitbarer Text.',
    ocrSuggestion:
      'Um diesen Text auswählbar und durchsuchbar zu machen, nutzen Sie anschliessend die Texterkennung.',
    ocrButton: 'Text markierbar machen',
    redresserLabel: 'Seite geraderichten',
    redresserHint: 'Richtet eine schief liegende Seite waagrecht aus.',
    zoomIn: 'Vergrössern',
    zoomOut: 'Ganze Seite',
    compareLabel: 'Vorher und nachher vergleichen',
    previousPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    exampleLegend: 'Beispiel: eine unscharfe Demoseite im Schatten, mit diesem Werkzeug bearbeitet.',
    encryptedError: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    openError: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF oder Bild handelt.',
    applyError: 'Dieses Dokument kann nicht verbessert werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabelInitial: 'Depositi qui un PDF o un’immagine',
    dropLabelReplace: 'Sostituisca il file',
    dropHint: 'PDF scansionato o foto — JPG, PNG, WEBP',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    inFile: 'in',
    modeLabel: 'Resa',
    modeOptions: [
      { value: 'couleur', label: 'Colore' },
      { value: 'gris', label: 'Grigio' },
      { value: 'nb', label: 'Bianco e nero' },
    ],
    intensiteLabel: 'Intensità',
    intensiteHint: 'Forza dello sbiancamento e del contrasto applicati allo sfondo e al testo.',
    intensiteOptions: [
      { value: 'leger', label: 'Leggera' },
      { value: 'normal', label: 'Normale' },
      { value: 'fort', label: 'Forte' },
    ],
    netteteLabel: 'Nitidezza',
    netteteHint: 'Rende le lettere più nitide.',
    beforeLabel: 'Prima',
    afterLabel: 'Dopo',
    applyLabel: 'Migliorare e generare il PDF',
    busyProcessing: 'Miglioramento delle Sue pagine in corso…',
    pageInfo: (current, total) => `Pagina ${current} di ${total}`,
    outputNote:
      'Il file prodotto è un PDF immagine (rasterizzato): ogni pagina è una foto ripulita, non testo modificabile.',
    ocrSuggestion:
      'Per rendere questo testo selezionabile e ricercabile, lo passi poi nello strumento di riconoscimento del testo.',
    ocrButton: 'Rendere il testo selezionabile',
    redresserLabel: 'Raddrizzare la pagina',
    redresserHint: 'Riporta in orizzontale una pagina storta.',
    zoomIn: 'Ingrandire',
    zoomOut: 'Pagina intera',
    compareLabel: 'Confrontare prima e dopo',
    previousPage: 'Pagina precedente',
    nextPage: 'Pagina successiva',
    exampleLegend: 'Esempio: una pagina dimostrativa, sfocata e in ombra, trattata con questo strumento.',
    encryptedError: 'Questo PDF è protetto da password e non può essere aperto.',
    openError: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF o di un’immagine validi.',
    applyError: 'Impossibile migliorare questo documento. Riprovi.',
  },
  en: {
    dropLabelInitial: 'Drop a PDF or an image here',
    dropLabelReplace: 'Replace the file',
    dropHint: 'Scanned PDF or photo — JPG, PNG, WEBP',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    inFile: 'in',
    modeLabel: 'Rendering',
    modeOptions: [
      { value: 'couleur', label: 'Color' },
      { value: 'gris', label: 'Grayscale' },
      { value: 'nb', label: 'Black & white' },
    ],
    intensiteLabel: 'Intensity',
    intensiteHint: 'Strength of the whitening and contrast applied to the background and text.',
    intensiteOptions: [
      { value: 'leger', label: 'Light' },
      { value: 'normal', label: 'Normal' },
      { value: 'fort', label: 'Strong' },
    ],
    netteteLabel: 'Sharpness',
    netteteHint: 'Makes the letters crisper.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    applyLabel: 'Enhance and generate PDF',
    busyProcessing: 'Enhancing your pages…',
    pageInfo: (current, total) => `Page ${current} of ${total}`,
    outputNote:
      'The resulting file is an image PDF (rasterized): each page is a cleaned-up photo, not editable text.',
    ocrSuggestion:
      'To make this text selectable and searchable, run it through the text recognition tool next.',
    ocrButton: 'Make the text selectable',
    redresserLabel: 'Straighten the page',
    redresserHint: 'Levels a crooked page.',
    zoomIn: 'Zoom in',
    zoomOut: 'Whole page',
    compareLabel: 'Compare before and after',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    exampleLegend: 'Example: a blurry, shadowed demo page processed with this tool.',
    encryptedError: 'This PDF is password-protected and cannot be opened.',
    openError: 'This file cannot be opened. Check that it is a valid PDF or image.',
    applyError: 'This document cannot be enhanced. Try again.',
  },
  es: {
    dropLabelInitial: 'Suelte aquí un PDF o una imagen',
    dropLabelReplace: 'Reemplazar el archivo',
    dropHint: 'PDF escaneado o foto — JPG, PNG, WEBP',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    inFile: 'en',
    modeLabel: 'Representación',
    modeOptions: [
      { value: 'couleur', label: 'Color' },
      { value: 'gris', label: 'Gris' },
      { value: 'nb', label: 'Blanco y negro' },
    ],
    intensiteLabel: 'Intensidad',
    intensiteHint: 'Fuerza del blanqueado y del contraste aplicados al fondo y al texto.',
    intensiteOptions: [
      { value: 'leger', label: 'Ligera' },
      { value: 'normal', label: 'Normal' },
      { value: 'fort', label: 'Fuerte' },
    ],
    netteteLabel: 'Nitidez',
    netteteHint: 'Hace las letras más nítidas.',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    applyLabel: 'Mejorar y generar el PDF',
    busyProcessing: 'Mejorando sus páginas…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    outputNote:
      'El archivo producido es un PDF de imagen (rasterizado): cada página es una foto limpia, no texto editable.',
    ocrSuggestion:
      'Para que este texto sea seleccionable y localizable, páselo luego por la herramienta de reconocimiento de texto.',
    ocrButton: 'Hacer el texto seleccionable',
    redresserLabel: 'Enderezar la página',
    redresserHint: 'Pone en horizontal una página torcida.',
    zoomIn: 'Ampliar',
    zoomOut: 'Página completa',
    compareLabel: 'Comparar antes y después',
    previousPage: 'Página anterior',
    nextPage: 'Página siguiente',
    exampleLegend: 'Ejemplo: una página de demostración, borrosa y con sombra, tratada con esta herramienta.',
    encryptedError: 'Este PDF está protegido por contraseña y no se puede abrir.',
    openError: 'No se puede abrir este archivo. Compruebe que se trate de un PDF o de una imagen válidos.',
    applyError: 'No se puede mejorar este documento. Vuelva a intentarlo.',
  },
  pt: {
    dropLabelInitial: 'Solte aqui um PDF ou uma imagem',
    dropLabelReplace: 'Substituir o arquivo',
    dropHint: 'PDF digitalizado ou foto — JPG, PNG, WEBP',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    inFile: 'em',
    modeLabel: 'Aparência',
    modeOptions: [
      { value: 'couleur', label: 'Cor' },
      { value: 'gris', label: 'Cinza' },
      { value: 'nb', label: 'Preto e branco' },
    ],
    intensiteLabel: 'Intensidade',
    intensiteHint: 'Força do clareamento e do contraste aplicados ao fundo e ao texto.',
    intensiteOptions: [
      { value: 'leger', label: 'Leve' },
      { value: 'normal', label: 'Normal' },
      { value: 'fort', label: 'Forte' },
    ],
    netteteLabel: 'Nitidez',
    netteteHint: 'Deixa as letras mais nítidas.',
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
    applyLabel: 'Melhorar e gerar o PDF',
    busyProcessing: 'Melhorando as suas páginas…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    outputNote:
      'O arquivo gerado é um PDF de imagem (rasterizado): cada página é uma foto limpa, não texto editável.',
    ocrSuggestion:
      'Para tornar este texto selecionável e pesquisável, passe-o depois pela ferramenta de reconhecimento de texto.',
    ocrButton: 'Tornar o texto selecionável',
    redresserLabel: 'Endireitar a página',
    redresserHint: 'Deixa na horizontal uma página torta.',
    zoomIn: 'Ampliar',
    zoomOut: 'Página inteira',
    compareLabel: 'Comparar antes e depois',
    previousPage: 'Página anterior',
    nextPage: 'Próxima página',
    exampleLegend: 'Exemplo: uma página de demonstração, desfocada e com sombra, tratada por esta ferramenta.',
    encryptedError: 'Este PDF está protegido por senha e não pode ser aberto.',
    openError: 'Não foi possível abrir este arquivo. Verifique se é um PDF ou uma imagem válidos.',
    applyError: 'Não foi possível melhorar este documento. Tente novamente.',
  },
  hi: {
    dropLabelInitial: 'PDF या इमेज यहाँ छोड़ें',
    dropLabelReplace: 'फ़ाइल बदलें',
    dropHint: 'स्कैन की हुई PDF या फ़ोटो — JPG, PNG, WEBP',
    pageWord: () => 'पृष्ठ',
    inFile: '— फ़ाइल:',
    modeLabel: 'रंग-रूप',
    modeOptions: [
      { value: 'couleur', label: 'रंगीन' },
      { value: 'gris', label: 'ग्रे' },
      { value: 'nb', label: 'श्वेत-श्याम' },
    ],
    intensiteLabel: 'तीव्रता',
    intensiteHint: 'बैकग्राउंड और टेक्स्ट पर लगाए गए सफ़ेदी और कंट्रास्ट की ताकत।',
    intensiteOptions: [
      { value: 'leger', label: 'हल्की' },
      { value: 'normal', label: 'सामान्य' },
      { value: 'fort', label: 'तेज़' },
    ],
    netteteLabel: 'तीखापन',
    netteteHint: 'अक्षरों को ज़्यादा साफ़ बनाता है।',
    beforeLabel: 'पहले',
    afterLabel: 'बाद में',
    applyLabel: 'बेहतर बनाएँ और PDF बनाएँ',
    busyProcessing: 'आपके पृष्ठ बेहतर बनाए जा रहे हैं…',
    pageInfo: (current, total) => `पृष्ठ ${current} / ${total}`,
    outputNote:
      'बनने वाली फ़ाइल इमेज वाली (रास्टराइज़्ड) PDF होती है: हर पृष्ठ एक साफ़ की हुई फ़ोटो है, संपादित करने योग्य टेक्स्ट नहीं।',
    ocrSuggestion:
      'इस टेक्स्ट को चुनने और खोजने योग्य बनाने के लिए, इसे बाद में टेक्स्ट पहचान टूल से गुज़ारें।',
    ocrButton: 'टेक्स्ट को चुनने योग्य बनाएँ',
    redresserLabel: 'पृष्ठ सीधा करें',
    redresserHint: 'टेढ़े पृष्ठ को सीधा कर देता है।',
    zoomIn: 'बड़ा करें',
    zoomOut: 'पूरा पृष्ठ',
    compareLabel: 'पहले और बाद की तुलना करें',
    previousPage: 'पिछला पृष्ठ',
    nextPage: 'अगला पृष्ठ',
    exampleLegend: 'उदाहरण: छाया वाला धुँधला नमूना पृष्ठ, इसी टूल से सुधारा गया।',
    encryptedError: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    openError: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF या इमेज है।',
    applyError: 'इस दस्तावेज़ को बेहतर नहीं बनाया जा सका। फिर से कोशिश करें।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملف PDF أو صورة هنا',
    dropLabelReplace: 'استبدال الملف',
    dropHint: 'ملف PDF ممسوح ضوئيًا أو صورة — JPG أو PNG أو WEBP',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    inFile: 'في',
    modeLabel: 'النمط',
    modeOptions: [
      { value: 'couleur', label: 'ملوّن' },
      { value: 'gris', label: 'رمادي' },
      { value: 'nb', label: 'أبيض وأسود' },
    ],
    intensiteLabel: 'الشدة',
    intensiteHint: 'قوة التبييض والتباين المطبّقين على الخلفية والنص.',
    intensiteOptions: [
      { value: 'leger', label: 'خفيفة' },
      { value: 'normal', label: 'عادية' },
      { value: 'fort', label: 'قوية' },
    ],
    netteteLabel: 'الحدّة',
    netteteHint: 'يجعل الحروف أوضح.',
    beforeLabel: 'قبل',
    afterLabel: 'بعد',
    applyLabel: 'تحسين وإنشاء ملف PDF',
    busyProcessing: 'جارٍ تحسين صفحاتك…',
    pageInfo: (current, total) => `الصفحة ${current} من ${total}`,
    outputNote:
      'الملف الناتج هو ملف PDF صوري (نقطي): كل صفحة صورة منظّفة، وليست نصًا قابلًا للتعديل.',
    ocrSuggestion:
      'لجعل هذا النص قابلًا للتحديد والبحث، مرّره بعد ذلك على أداة التعرّف على النص.',
    ocrButton: 'جعل النص قابلًا للتحديد',
    redresserLabel: 'تقويم الصفحة',
    redresserHint: 'يعيد الصفحة المائلة إلى وضعها الأفقي.',
    zoomIn: 'تكبير',
    zoomOut: 'الصفحة كاملة',
    compareLabel: 'المقارنة بين قبل وبعد',
    previousPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    exampleLegend: 'مثال: صفحة تجريبية ضبابية وعليها ظل، عولجت بهذه الأداة.',
    encryptedError: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    openError: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF أو صورة صالحة.',
    applyError: 'تعذّر تحسين هذا المستند. أعد المحاولة.',
  },
  th: {
    dropLabelInitial: 'วาง PDF หรือรูปภาพที่นี่',
    dropLabelReplace: 'เปลี่ยนไฟล์',
    dropHint: 'PDF ที่สแกนหรือรูปถ่าย — JPG, PNG, WEBP',
    pageWord: () => 'หน้า',
    inFile: 'ใน',
    modeLabel: 'การแสดงผล',
    modeOptions: [
      { value: 'couleur', label: 'สี' },
      { value: 'gris', label: 'เทา' },
      { value: 'nb', label: 'ขาวดำ' },
    ],
    intensiteLabel: 'ความเข้ม',
    intensiteHint: 'ความแรงของการทำให้ขาวและคอนทราสต์ที่ใช้กับพื้นหลังและข้อความ',
    intensiteOptions: [
      { value: 'leger', label: 'เบา' },
      { value: 'normal', label: 'ปกติ' },
      { value: 'fort', label: 'แรง' },
    ],
    netteteLabel: 'ความคมชัด',
    netteteHint: 'ทำให้ตัวอักษรคมชัดขึ้น',
    beforeLabel: 'ก่อน',
    afterLabel: 'หลัง',
    applyLabel: 'ปรับปรุงและสร้าง PDF',
    busyProcessing: 'กำลังปรับปรุงหน้าของคุณ…',
    pageInfo: (current, total) => `หน้า ${current} จาก ${total}`,
    outputNote:
      'ไฟล์ที่สร้างเป็น PDF แบบภาพ (แรสเตอร์ไรซ์) แต่ละหน้าเป็นภาพถ่ายที่ทำความสะอาดแล้ว ไม่ใช่ข้อความที่แก้ไขได้',
    ocrSuggestion:
      'หากต้องการให้ข้อความนี้เลือกและค้นหาได้ ให้นำไปผ่านเครื่องมือรู้จำข้อความต่อ',
    ocrButton: 'ทำให้เลือกข้อความได้',
    redresserLabel: 'ปรับหน้าให้ตรง',
    redresserHint: 'ปรับหน้าที่เอียงให้อยู่ในแนวราบ',
    zoomIn: 'ขยาย',
    zoomOut: 'ทั้งหน้า',
    compareLabel: 'เปรียบเทียบก่อนและหลัง',
    previousPage: 'หน้าก่อนหน้า',
    nextPage: 'หน้าถัดไป',
    exampleLegend: 'ตัวอย่าง: หน้าสาธิตที่เบลอและมีเงา ผ่านการปรับด้วยเครื่องมือนี้',
    encryptedError: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    openError: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF หรือรูปภาพที่ถูกต้อง',
    applyError: 'ปรับปรุงเอกสารนี้ไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabelInitial: 'ここにPDFまたは画像をドロップ',
    dropLabelReplace: 'ファイルを置き換える',
    dropHint: 'スキャンしたPDFまたは写真（JPG、PNG、WEBP）',
    pageWord: () => 'ページ',
    inFile: '—',
    modeLabel: '仕上がり',
    modeOptions: [
      { value: 'couleur', label: 'カラー' },
      { value: 'gris', label: 'グレー' },
      { value: 'nb', label: '白黒' },
    ],
    intensiteLabel: '強さ',
    intensiteHint: '背景と文字に適用する、明るさ補正とコントラスト補正の強さです。',
    intensiteOptions: [
      { value: 'leger', label: '弱' },
      { value: 'normal', label: '標準' },
      { value: 'fort', label: '強' },
    ],
    netteteLabel: 'シャープネス',
    netteteHint: '文字をくっきりさせます。',
    beforeLabel: '補正前',
    afterLabel: '補正後',
    applyLabel: '補正してPDFを作成',
    busyProcessing: 'ページを補正しています…',
    pageInfo: (current, total) => `${total}ページ中${current}ページ目`,
    outputNote:
      '作成されるファイルは画像のPDF（ラスター化）です。各ページは、編集できるテキストではなく、きれいにした写真になります。',
    ocrSuggestion:
      'このテキストを選択でき、検索できるようにするには、このあと文字認識ツールを通してください。',
    ocrButton: 'テキストを選択できるようにする',
    redresserLabel: 'ページの傾きを直す',
    redresserHint: '傾いたページを水平に戻します。',
    zoomIn: '拡大',
    zoomOut: 'ページ全体',
    compareLabel: '補正前と補正後を比べる',
    previousPage: '前のページ',
    nextPage: '次のページ',
    exampleLegend: '例：影のある、ぼやけた見本ページを、このツールで補正したものです。',
    encryptedError: 'このPDFはパスワードで保護されているため、開けません。',
    openError: 'このファイルを開けませんでした。有効なPDFまたは画像かどうかご確認ください。',
    applyError: 'このドキュメントを補正できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди PDF чи зображення',
    dropLabelReplace: 'Замінити файл',
    dropHint: 'Відсканований PDF чи фото: JPG, PNG, WEBP',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    inFile: 'у',
    modeLabel: 'Вигляд',
    modeOptions: [
      { value: 'couleur', label: 'Колір' },
      { value: 'gris', label: 'Сірий' },
      { value: 'nb', label: 'Чорно-білий' },
    ],
    intensiteLabel: 'Інтенсивність',
    intensiteHint: 'Сила освітлення та контрасту, що застосовуються до тла й тексту.',
    intensiteOptions: [
      { value: 'leger', label: 'Легка' },
      { value: 'normal', label: 'Нормальна' },
      { value: 'fort', label: 'Сильна' },
    ],
    netteteLabel: 'Чіткість',
    netteteHint: 'Робить літери чіткішими.',
    beforeLabel: 'До',
    afterLabel: 'Після',
    applyLabel: 'Покращити й створити PDF',
    busyProcessing: 'Покращення Ваших сторінок…',
    pageInfo: (current, total) => `Сторінка ${current} із ${total}`,
    outputNote:
      'Створений файл — це PDF із зображень (растеризований): кожна сторінка — чисте фото, а не текст, придатний для редагування.',
    ocrSuggestion:
      'Щоб зробити цей текст придатним для виділення й пошуку, потім пропустіть його через інструмент розпізнавання тексту.',
    ocrButton: 'Зробити текст придатним для виділення',
    redresserLabel: 'Вирівняти сторінку',
    redresserHint: 'Повертає перекошену сторінку в горизонтальне положення.',
    zoomIn: 'Збільшити',
    zoomOut: 'Уся сторінка',
    compareLabel: 'Порівняти до й після',
    previousPage: 'Попередня сторінка',
    nextPage: 'Наступна сторінка',
    exampleLegend: 'Приклад: демонстраційна сторінка, розмита й затінена, оброблена цим інструментом.',
    encryptedError: 'Цей PDF захищено паролем, і його не можна відкрити.',
    openError: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF чи зображення.',
    applyError: 'Не вдалося покращити цей документ. Спробуйте ще раз.',
  },
  ko: {
    dropLabelInitial: 'PDF 또는 이미지를 여기에 놓으세요',
    dropLabelReplace: '파일 바꾸기',
    dropHint: '스캔한 PDF 또는 사진 — JPG, PNG, WEBP',
    pageWord: () => '페이지',
    inFile: '파일 내',
    modeLabel: '모양',
    modeOptions: [
      { value: 'couleur', label: '컬러' },
      { value: 'gris', label: '회색조' },
      { value: 'nb', label: '흑백' },
    ],
    intensiteLabel: '강도',
    intensiteHint: '배경과 텍스트에 적용되는 밝기 보정과 대비의 세기입니다.',
    intensiteOptions: [
      { value: 'leger', label: '약하게' },
      { value: 'normal', label: '보통' },
      { value: 'fort', label: '강하게' },
    ],
    netteteLabel: '선명도',
    netteteHint: '글자를 더 또렷하게 합니다.',
    beforeLabel: '보정 전',
    afterLabel: '보정 후',
    applyLabel: '개선하고 PDF 만들기',
    busyProcessing: '페이지를 개선하는 중…',
    pageInfo: (current, total) => `${total}페이지 중 ${current}페이지`,
    outputNote:
      '만들어지는 파일은 이미지 PDF(래스터화)입니다. 각 페이지는 편집 가능한 텍스트가 아니라 깨끗하게 정리된 사진입니다.',
    ocrSuggestion:
      '이 텍스트를 선택하고 검색할 수 있게 하려면, 이후 텍스트 인식 도구로 처리하세요.',
    ocrButton: '텍스트를 선택할 수 있게 만들기',
    redresserLabel: '페이지 바로잡기',
    redresserHint: '기울어진 페이지를 수평으로 맞춥니다.',
    zoomIn: '확대',
    zoomOut: '전체 페이지',
    compareLabel: '보정 전과 후 비교',
    previousPage: '이전 페이지',
    nextPage: '다음 페이지',
    exampleLegend: '예시: 흐리고 그림자가 진 시연용 페이지를 이 도구로 처리한 결과입니다.',
    encryptedError: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    openError: '이 파일을 열 수 없습니다. 올바른 PDF 또는 이미지인지 확인해 주세요.',
    applyError: '이 문서를 개선할 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда PDF или изображение',
    dropLabelReplace: 'Заменить файл',
    dropHint: 'Отсканированный PDF или фото — JPG, PNG, WEBP',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    inFile: 'в',
    modeLabel: 'Вид',
    modeOptions: [
      { value: 'couleur', label: 'Цветной' },
      { value: 'gris', label: 'Серый' },
      { value: 'nb', label: 'Чёрно-белый' },
    ],
    intensiteLabel: 'Интенсивность',
    intensiteHint: 'Сила отбеливания и контраста, применяемых к фону и тексту.',
    intensiteOptions: [
      { value: 'leger', label: 'Слабая' },
      { value: 'normal', label: 'Обычная' },
      { value: 'fort', label: 'Сильная' },
    ],
    netteteLabel: 'Резкость',
    netteteHint: 'Делает буквы чётче.',
    beforeLabel: 'До',
    afterLabel: 'После',
    applyLabel: 'Улучшить и создать PDF',
    busyProcessing: 'Улучшение ваших страниц…',
    pageInfo: (current, total) => `Страница ${current} из ${total}`,
    outputNote:
      'Созданный файл — это PDF-изображение (растровое): каждая страница — очищенная фотография, а не редактируемый текст.',
    ocrSuggestion:
      'Чтобы сделать этот текст доступным для выделения и поиска, затем пропустите его через инструмент распознавания текста.',
    ocrButton: 'Сделать текст выделяемым',
    redresserLabel: 'Выровнять страницу',
    redresserHint: 'Возвращает перекошенную страницу в горизонтальное положение.',
    zoomIn: 'Увеличить',
    zoomOut: 'Вся страница',
    compareLabel: 'Сравнить до и после',
    previousPage: 'Предыдущая страница',
    nextPage: 'Следующая страница',
    exampleLegend: 'Пример: демонстрационная страница, размытая и в тени, обработанная этим инструментом.',
    encryptedError: 'Этот PDF защищён паролем и не может быть открыт.',
    openError: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF или изображение.',
    applyError: 'Не удалось улучшить этот документ. Повторите попытку.',
  },
  zh: {
    dropLabelInitial: '请把 PDF 或图片放到这里',
    dropLabelReplace: '更换文件',
    dropHint: '扫描的 PDF 或照片——JPG、PNG、WEBP',
    pageWord: () => '页',
    inFile: '于',
    modeLabel: '效果',
    modeOptions: [
      { value: 'couleur', label: '彩色' },
      { value: 'gris', label: '灰度' },
      { value: 'nb', label: '黑白' },
    ],
    intensiteLabel: '强度',
    intensiteHint: '对背景和文字应用的漂白与对比度增强的力度。',
    intensiteOptions: [
      { value: 'leger', label: '轻' },
      { value: 'normal', label: '中' },
      { value: 'fort', label: '强' },
    ],
    netteteLabel: '锐度',
    netteteHint: '让文字更清晰锐利。',
    beforeLabel: '处理前',
    afterLabel: '处理后',
    applyLabel: '优化并生成 PDF',
    busyProcessing: '正在优化您的页面…',
    pageInfo: (current, total) => `第 ${current} 页，共 ${total} 页`,
    outputNote:
      '生成的文件是图像型 PDF（已栅格化）：每一页都是一张清理过的照片，而不是可编辑的文字。',
    ocrSuggestion:
      '若要让这些文字可被选中和搜索，请接着用文字识别工具处理。',
    ocrButton: '让文字可以选中',
    redresserLabel: '摆正页面',
    redresserHint: '把歪斜的页面恢复水平。',
    zoomIn: '放大',
    zoomOut: '整页显示',
    compareLabel: '对比处理前后',
    previousPage: '上一页',
    nextPage: '下一页',
    exampleLegend: '示例：一张模糊且带阴影的演示页面，经本工具处理。',
    encryptedError: '此 PDF 受密码保护，无法打开。',
    openError: '无法打开此文件。请确认它是有效的 PDF 或图片。',
    applyError: '无法优化此文档。请重试。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj plik PDF lub obraz',
    dropLabelReplace: 'Zastąp plik',
    dropHint: 'Zeskanowany plik PDF lub zdjęcie — JPG, PNG, WEBP',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    inFile: 'w',
    modeLabel: 'Wygląd',
    modeOptions: [
      { value: 'couleur', label: 'Kolor' },
      { value: 'gris', label: 'Szarość' },
      { value: 'nb', label: 'Czarno-białe' },
    ],
    intensiteLabel: 'Intensywność',
    intensiteHint: 'Siła rozjaśnienia i kontrastu zastosowanych do tła i tekstu.',
    intensiteOptions: [
      { value: 'leger', label: 'Delikatna' },
      { value: 'normal', label: 'Normalna' },
      { value: 'fort', label: 'Mocna' },
    ],
    netteteLabel: 'Ostrość',
    netteteHint: 'Sprawia, że litery są ostrzejsze.',
    beforeLabel: 'Przed',
    afterLabel: 'Po',
    applyLabel: 'Popraw i utwórz plik PDF',
    busyProcessing: 'Poprawianie stron…',
    pageInfo: (current, total) => `Strona ${current} z ${total}`,
    outputNote:
      'Wygenerowany plik jest obrazowym plikiem PDF (rastrowym): każda strona to czyste zdjęcie, a nie edytowalny tekst.',
    ocrSuggestion:
      'Aby ten tekst stał się zaznaczalny i przeszukiwalny, przepuść go potem przez narzędzie rozpoznawania tekstu.',
    ocrButton: 'Umożliw zaznaczanie tekstu',
    redresserLabel: 'Wyprostuj stronę',
    redresserHint: 'Ustawia krzywą stronę w poziomie.',
    zoomIn: 'Powiększ',
    zoomOut: 'Cała strona',
    compareLabel: 'Porównaj przed i po',
    previousPage: 'Poprzednia strona',
    nextPage: 'Następna strona',
    exampleLegend: 'Przykład: strona demonstracyjna, rozmazana i w cieniu, przetworzona tym narzędziem.',
    encryptedError: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    openError: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF lub obraz.',
    applyError: 'Nie udało się poprawić tego dokumentu. Spróbuj ponownie.',
  },
  tr: {
    dropLabelInitial: 'Buraya bir PDF veya görsel bırakın',
    dropLabelReplace: 'Dosyayı değiştir',
    dropHint: 'Taranmış PDF veya fotoğraf — JPG, PNG, WEBP',
    pageWord: (_n) => 'sayfa',
    inFile: 'içinde',
    modeLabel: 'Görünüm',
    modeOptions: [
      { value: 'couleur', label: 'Renkli' },
      { value: 'gris', label: 'Gri' },
      { value: 'nb', label: 'Siyah beyaz' },
    ],
    intensiteLabel: 'Yoğunluk',
    intensiteHint: 'Arka plana ve metne uygulanan aydınlatma ve kontrast gücü.',
    intensiteOptions: [
      { value: 'leger', label: 'Hafif' },
      { value: 'normal', label: 'Normal' },
      { value: 'fort', label: 'Güçlü' },
    ],
    netteteLabel: 'Netlik',
    netteteHint: 'Harfleri daha keskin yapar.',
    beforeLabel: 'Önce',
    afterLabel: 'Sonra',
    applyLabel: 'İyileştir ve PDF oluştur',
    busyProcessing: 'Sayfalarınız iyileştiriliyor…',
    pageInfo: (current, total) => `${total} sayfadan ${current}.`,
    outputNote:
      'Oluşturulan dosya bir görüntü PDF’idir (rasterize edilmiş): her sayfa temizlenmiş bir fotoğraftır, düzenlenebilir metin değildir.',
    ocrSuggestion:
      'Bu metni seçilebilir ve aranabilir hale getirmek için, ardından metin tanıma aracından geçirin.',
    ocrButton: 'Metni seçilebilir yap',
    redresserLabel: 'Sayfayı düzelt',
    redresserHint: 'Eğri duran sayfayı yatay konuma getirir.',
    zoomIn: 'Büyüt',
    zoomOut: 'Tüm sayfa',
    compareLabel: 'Öncesini ve sonrasını karşılaştır',
    previousPage: 'Önceki sayfa',
    nextPage: 'Sonraki sayfa',
    exampleLegend: 'Örnek: bu araçla işlenmiş, bulanık ve gölgeli bir tanıtım sayfası.',
    encryptedError: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    openError: 'Bu dosya açılamadı. Geçerli bir PDF veya görsel olduğundan emin olun.',
    applyError: 'Bu belge iyileştirilemedi. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabelInitial: 'Letakkan PDF atau gambar di sini',
    dropLabelReplace: 'Ganti berkas',
    dropHint: 'PDF hasil pindaian atau foto — JPG, PNG, WEBP',
    pageWord: () => 'halaman',
    inFile: 'di',
    modeLabel: 'Tampilan',
    modeOptions: [
      { value: 'couleur', label: 'Warna' },
      { value: 'gris', label: 'Abu-abu' },
      { value: 'nb', label: 'Hitam putih' },
    ],
    intensiteLabel: 'Intensitas',
    intensiteHint: 'Kekuatan pencerahan dan kontras yang diterapkan pada latar dan teks.',
    intensiteOptions: [
      { value: 'leger', label: 'Ringan' },
      { value: 'normal', label: 'Normal' },
      { value: 'fort', label: 'Kuat' },
    ],
    netteteLabel: 'Ketajaman',
    netteteHint: 'Membuat huruf lebih tajam.',
    beforeLabel: 'Sebelum',
    afterLabel: 'Sesudah',
    applyLabel: 'Perbaiki dan buat PDF',
    busyProcessing: 'Memperbaiki halaman Anda…',
    pageInfo: (current, total) => `Halaman ${current} dari ${total}`,
    outputNote:
      'Berkas yang dihasilkan adalah PDF gambar (rasterisasi): setiap halaman berupa foto yang sudah dibersihkan, bukan teks yang dapat disunting.',
    ocrSuggestion:
      'Agar teks ini dapat dipilih dan dicari, jalankan berkas ini selanjutnya melalui alat pengenalan teks.',
    ocrButton: 'Jadikan teks dapat dipilih',
    redresserLabel: 'Luruskan halaman',
    redresserHint: 'Mendatarkan kembali halaman yang miring.',
    zoomIn: 'Perbesar',
    zoomOut: 'Seluruh halaman',
    compareLabel: 'Bandingkan sebelum dan sesudah',
    previousPage: 'Halaman sebelumnya',
    nextPage: 'Halaman berikutnya',
    exampleLegend: 'Contoh: halaman peraga yang buram dan berbayang, diproses dengan alat ini.',
    encryptedError: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    openError: 'Berkas ini tidak dapat dibuka. Pastikan berkas ini adalah PDF atau gambar yang valid.',
    applyError: 'Dokumen ini tidak dapat diperbaiki. Silakan coba lagi.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier een PDF of afbeelding naartoe',
    dropLabelReplace: 'Bestand vervangen',
    dropHint: 'Gescande PDF of foto — JPG, PNG, WEBP',
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    inFile: 'in',
    modeLabel: 'Weergave',
    modeOptions: [
      { value: 'couleur', label: 'Kleur' },
      { value: 'gris', label: 'Grijs' },
      { value: 'nb', label: 'Zwart-wit' },
    ],
    intensiteLabel: 'Intensiteit',
    intensiteHint: 'Sterkte van de opheldering en het contrast die op de achtergrond en de tekst worden toegepast.',
    intensiteOptions: [
      { value: 'leger', label: 'Licht' },
      { value: 'normal', label: 'Normaal' },
      { value: 'fort', label: 'Sterk' },
    ],
    netteteLabel: 'Scherpte',
    netteteHint: 'Maakt de letters scherper.',
    beforeLabel: 'Voor',
    afterLabel: 'Na',
    applyLabel: 'Verbeteren en PDF genereren',
    busyProcessing: 'Uw pagina’s worden verbeterd…',
    pageInfo: (current, total) => `Pagina ${current} van ${total}`,
    outputNote:
      'Het gegenereerde bestand is een PDF met afbeeldingen (gerasterd): elke pagina is een opgeschoonde foto, geen bewerkbare tekst.',
    ocrSuggestion:
      'Om deze tekst selecteerbaar en doorzoekbaar te maken, gebruikt u daarna de tekstherkenningstool.',
    ocrButton: 'Tekst selecteerbaar maken',
    redresserLabel: 'Pagina rechtzetten',
    redresserHint: 'Zet een scheve pagina weer horizontaal.',
    zoomIn: 'Vergroten',
    zoomOut: 'Hele pagina',
    compareLabel: 'Voor en na vergelijken',
    previousPage: 'Vorige pagina',
    nextPage: 'Volgende pagina',
    exampleLegend: 'Voorbeeld: een wazige demopagina met schaduw, bewerkt met deze tool.',
    encryptedError: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden geopend.',
    openError: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF of afbeelding is.',
    applyError: 'Dit document kan niet worden verbeterd. Probeer het opnieuw.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF hoặc hình ảnh vào đây',
    dropLabelReplace: 'Thay tệp',
    dropHint: 'PDF quét hoặc ảnh chụp — JPG, PNG, WEBP',
    pageWord: (_n) => 'trang',
    inFile: 'trong',
    modeLabel: 'Chế độ hiển thị',
    modeOptions: [
      { value: 'couleur', label: 'Màu' },
      { value: 'gris', label: 'Xám' },
      { value: 'nb', label: 'Đen trắng' },
    ],
    intensiteLabel: 'Cường độ',
    intensiteHint: 'Mức độ làm trắng và tương phản áp dụng cho nền và văn bản.',
    intensiteOptions: [
      { value: 'leger', label: 'Nhẹ' },
      { value: 'normal', label: 'Bình thường' },
      { value: 'fort', label: 'Mạnh' },
    ],
    netteteLabel: 'Độ sắc nét',
    netteteHint: 'Làm cho chữ sắc nét hơn.',
    beforeLabel: 'Trước',
    afterLabel: 'Sau',
    applyLabel: 'Cải thiện và tạo PDF',
    busyProcessing: 'Đang cải thiện các trang của bạn…',
    pageInfo: (current, total) => `Trang ${current} trên ${total}`,
    outputNote:
      'Tệp tạo ra là một PDF dạng ảnh (đã raster hóa): mỗi trang là một ảnh đã được làm sạch, không phải văn bản có thể chỉnh sửa.',
    ocrSuggestion:
      'Để văn bản này có thể chọn và tìm kiếm được, hãy đưa nó qua công cụ nhận dạng văn bản tiếp theo.',
    ocrButton: 'Làm cho văn bản chọn được',
    redresserLabel: 'Làm thẳng trang',
    redresserHint: 'Đưa trang bị nghiêng về vị trí nằm ngang.',
    zoomIn: 'Phóng to',
    zoomOut: 'Toàn trang',
    compareLabel: 'So sánh trước và sau',
    previousPage: 'Trang trước',
    nextPage: 'Trang sau',
    exampleLegend: 'Ví dụ: một trang minh họa bị mờ và có bóng, đã được xử lý bằng công cụ này.',
    encryptedError: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    openError: 'Không thể mở tệp này. Hãy kiểm tra đây có phải là tệp PDF hoặc hình ảnh hợp lệ không.',
    applyError: 'Không thể cải thiện tài liệu này. Hãy thử lại.',
  },
}

export default function EnhanceScanPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [kind, setKind] = useState<Kind>('pdf')
  const [pageCount, setPageCount] = useState(0)
  const [mode, setMode] = useState<ScanMode>('couleur')
  const [intensite, setIntensite] = useState<ScanIntensite>('normal')
  const [nettete, setNettete] = useState(true)
  const [redresser, setRedresser] = useState(true)
  const [pageApercu, setPageApercu] = useState(0)
  const [apercu, setApercu] = useState<{ avant: string; apres: string; ratio: number } | null>(null)
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [result, setResult] = useState<Uint8Array | null>(null)
  /** Vrai entre le dépôt et l'apparition de l'aperçu : plusieurs secondes sur un téléphone lent. */
  const [ouverture, setOuverture] = useState(false)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const docRef = useRef<any>(null)
  const imageCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const previewSourceRef = useRef<HTMLCanvasElement | null>(null)
  /** Numéro du dernier rendu d'aperçu demandé : un rendu dépassé est ignoré. */
  const demandeRef = useRef(0)

  const closeDoc = async () => {
    if (docRef.current) {
      await closePdfJsDoc(docRef.current)
      docRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      void closeDoc()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const ameliorer = (canvas: HTMLCanvasElement): HTMLCanvasElement => {
    const propre = ameliorerScan(canvas, { mode, intensite, nettete })
    return redresser ? redresserCanvas(propre) : propre
  }

  // Régénère l'aperçu avant/après sur une version réduite de la page montrée,
  // dès que le fichier, la page ou les réglages changent.
  useEffect(() => {
    const source = previewSourceRef.current
    if (!source) {
      setApercu(null)
      return
    }
    setApercu({
      avant: source.toDataURL('image/jpeg', QUALITE_APERCU),
      apres: ameliorer(source).toDataURL('image/jpeg', QUALITE_APERCU),
      ratio: source.width / source.height,
    })
    // fileMeta et pageApercu signalent que previewSourceRef vient de changer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, intensite, nettete, redresser, fileMeta, pageApercu])

  /** Montre une autre page du PDF dans l'aperçu. */
  const montrerPage = async (index: number) => {
    if (!docRef.current || index < 0 || index >= pageCount) return
    const demande = ++demandeRef.current
    try {
      const { canvas } = await rendrePage(docRef.current, index)
      if (demande !== demandeRef.current) return
      previewSourceRef.current = downscaleCanvas(canvas, LARGEUR_APERCU)
      setPageApercu(index)
    } catch {
      if (demande === demandeRef.current) setError(t.openError)
    }
  }

  const encryptedMessage = (e: unknown): string =>
    estErreurMotDePasse(e) ? t.encryptedError : t.openError

  const handleFile = async (file: File) => {
    setError('')
    await closeDoc()
    imageCanvasRef.current = null
    previewSourceRef.current = null
    demandeRef.current++
    setFileMeta(null)
    setOuverture(true)

    try {
      if (file.type === 'application/pdf') {
        setKind('pdf')
        const bytes = await readFileBytes(file)
        const doc = await openPdfJsDoc(bytes)
        docRef.current = doc
        const count: number = doc.numPages
        setPageCount(count)
        const { canvas } = await rendrePage(doc, 0)
        previewSourceRef.current = downscaleCanvas(canvas, LARGEUR_APERCU)
      } else {
        setKind('image')
        const canvas = await loadImageToCanvas(file)
        imageCanvasRef.current = canvas
        setPageCount(1)
        previewSourceRef.current = downscaleCanvas(canvas, LARGEUR_APERCU)
      }
      setPageApercu(0)
      setFileMeta({ name: file.name, size: file.size })
      setResult(null)
      setState('ready')
    } catch (e) {
      // Sans cela, le nom et les réglages du fichier précédent resteraient affichés.
      setFileMeta(null)
      setError(encryptedMessage(e))
      setState('idle')
    } finally {
      setOuverture(false)
    }
  }

  const reset = () => {
    void closeDoc()
    imageCanvasRef.current = null
    previewSourceRef.current = null
    demandeRef.current++
    setFileMeta(null)
    setPageCount(0)
    setPageApercu(0)
    setResult(null)
    setError('')
    setProgress({ current: 0, total: 0 })
    setState('idle')
  }

  const apply = async () => {
    setState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const outDoc = await PDFDocument.create()

      if (kind === 'pdf' && docRef.current) {
        const doc = docRef.current
        for (let i = 0; i < pageCount; i++) {
          setProgress({ current: i + 1, total: pageCount })
          // Laisse le navigateur peindre la barre de progression avant la page suivante.
          await new Promise<void>((resolve) => setTimeout(resolve, 0))

          const { canvas, largeurPt, hauteurPt } = await rendrePage(doc, i)
          const jpegBytes = canvasToJpegBytes(ameliorer(canvas), QUALITE_JPEG)
          const image = await outDoc.embedJpg(jpegBytes)
          const page = outDoc.addPage([largeurPt, hauteurPt])
          page.drawImage(image, { x: 0, y: 0, width: largeurPt, height: hauteurPt })
        }
      } else if (imageCanvasRef.current) {
        setProgress({ current: 1, total: 1 })
        // Laisse le navigateur peindre l'écran d'attente avant le calcul.
        await new Promise<void>((resolve) => setTimeout(resolve, 0))
        const jpegBytes = canvasToJpegBytes(ameliorer(imageCanvasRef.current), QUALITE_JPEG)
        const image = await outDoc.embedJpg(jpegBytes)
        const { width, height } = image.scale(GRAND_COTE_PAGE / Math.max(image.width, image.height))
        const page = outDoc.addPage([width, height])
        page.drawImage(image, { x: 0, y: 0, width, height })
      }

      setResult(await outDoc.save({ useObjectStreams: true }))
      setState('done')
    } catch {
      setError(t.applyError)
      setState('ready')
    }
  }

  const filename = `ameliore-${baseName(fileMeta?.name ?? '')}.pdf`
  const telecharger = () => {
    if (result) downloadBlob(result.slice(), filename)
  }
  const enchainer = useEnchainer(telecharger)

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <PanneauRamene
          className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center"
        >
          <Loader2 className="size-8 animate-spin text-gold-500" />
          <p className="text-sm font-medium text-ink-700">{t.busyProcessing}</p>
          {progress.total > 1 && (
            <p className="text-xs text-ink-500">{t.pageInfo(progress.current, progress.total)}</p>
          )}
        </PanneauRamene>
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={telecharger}
          onReset={reset}
          suite={
            <div className="flex max-w-sm flex-col items-center gap-3">
              <p className="text-sm text-vellum-300">{t.ocrSuggestion}</p>
              <button
                type="button"
                onClick={() => enchainer(withLang('/outils/ocr', lang))}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-gold-300/60 px-5 py-2 text-sm font-semibold text-gold-300 transition hover:border-gold-300 hover:text-gold-200"
              >
                <TextSelect className="size-4" />
                {t.ocrButton}
              </button>
            </div>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf,image/png,image/jpeg,image/webp"
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabelInitial}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {ouverture && (
          <PanneauRamene className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
            <Loader2 className="size-8 animate-spin text-gold-500" />
            <p className="text-sm font-medium text-ink-700">{t.busyProcessing}</p>
          </PanneauRamene>
        )}

        {!fileMeta && !ouverture && (
          <figure className="flex flex-col gap-3">
            <Comparateur
              avant={`/exemples/lisible/${lang}-avant.webp`}
              apres={`/exemples/lisible/${lang}-apres.webp`}
              ratio={RATIO_EXEMPLE}
              labelAvant={t.beforeLabel}
              labelApres={t.afterLabel}
              labelCurseur={t.compareLabel}
              labelAgrandir={t.zoomIn}
              labelReduire={t.zoomOut}
              altAvant={`${t.exampleLegend} (${t.beforeLabel})`}
              altApres={`${t.exampleLegend} (${t.afterLabel})`}
            />
            <figcaption className="text-center text-xs text-ink-500">{t.exampleLegend}</figcaption>
          </figure>
        )}

        {fileMeta && (
          <>
            <PanneauRamene className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              {kind === 'pdf' ? (
                <FileText className="size-4 shrink-0 text-gold-500" />
              ) : (
                <ImageIcon className="size-4 shrink-0 text-gold-500" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{fileMeta.name}</p>
                <p className="text-xs text-ink-500">
                  {formatBytes(fileMeta.size, lang)}
                  {kind === 'pdf' && (
                    <>
                      {' — '}
                      {pageCount} {t.pageWord(pageCount)}
                    </>
                  )}
                </p>
              </div>
            </PanneauRamene>

            {apercu && (
              <div className="flex flex-col gap-3">
                <Comparateur
                  avant={apercu.avant}
                  apres={apercu.apres}
                  ratio={apercu.ratio}
                  labelAvant={t.beforeLabel}
                  labelApres={t.afterLabel}
                  labelCurseur={t.compareLabel}
                  labelAgrandir={t.zoomIn}
                  labelReduire={t.zoomOut}
                />
                {pageCount > 1 && (
                  <div className="flex items-center justify-center gap-3 text-sm text-ink-700">
                    <button
                      type="button"
                      aria-label={t.previousPage}
                      disabled={pageApercu === 0}
                      onClick={() => void montrerPage(pageApercu - 1)}
                      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ink-900/15 bg-white disabled:cursor-default disabled:opacity-40"
                    >
                      <ChevronLeft className="size-4 rtl:rotate-180" />
                    </button>
                    <span aria-live="polite">{t.pageInfo(pageApercu + 1, pageCount)}</span>
                    <button
                      type="button"
                      aria-label={t.nextPage}
                      disabled={pageApercu === pageCount - 1}
                      onClick={() => void montrerPage(pageApercu + 1)}
                      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ink-900/15 bg-white disabled:cursor-default disabled:opacity-40"
                    >
                      <ChevronRight className="size-4 rtl:rotate-180" />
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <OptionRow label={t.modeLabel}>
                <SegmentedControl value={mode} onChange={setMode} options={t.modeOptions} />
              </OptionRow>
              <OptionRow label={t.intensiteLabel} hint={t.intensiteHint}>
                <SegmentedControl
                  value={intensite}
                  onChange={setIntensite}
                  options={t.intensiteOptions}
                />
              </OptionRow>
              <OptionRow label={t.netteteLabel} hint={t.netteteHint}>
                <input
                  type="checkbox"
                  aria-label={t.netteteLabel}
                  checked={nettete}
                  onChange={(e) => setNettete(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
              <OptionRow label={t.redresserLabel} hint={t.redresserHint}>
                <input
                  type="checkbox"
                  aria-label={t.redresserLabel}
                  checked={redresser}
                  onChange={(e) => setRedresser(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            </div>

            <p className="text-xs leading-relaxed text-ink-500">{t.outputNote}</p>

            <Button onClick={apply} className="bouton-final self-center">
              <Wand2 className="size-4" />
              {t.applyLabel}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
