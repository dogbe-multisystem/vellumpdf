import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, Printer } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  drawCellFrame,
  gridCell,
  mm as mmToPt,
  nupGrid,
  sheetSize,
  type ExtraNupLayout,
  type Orientation,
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

const tool = getTool('livret')!

/** 1 mm = 2.8346 points PDF (72 points = 1 pouce). */
const MM_TO_PT = 2.8346
const MARGIN_ERROR = 'MARGE_INVALIDE'

type LayoutKey = '2' | '4' | '6' | '8' | '9' | '16'

interface LayoutDef {
  perSheet: number
  cols: number
  rows: number
  /** Dimensions de la feuille produite, en points. */
  sheet: { width: number; height: number }
}

/**
 * 2 pages par feuille : côte à côte sur une feuille A4 en paysage.
 * 4 pages par feuille : grille 2×2 sur une feuille A4 en portrait.
 * A4 portrait = 595.28 × 841.89 points ; le paysage inverse les deux valeurs.
 *
 * Ces deux dispositions historiques gardent une feuille fixe, indépendante
 * des réglages de format/orientation ajoutés pour 6/8/9/16 : le comportement
 * des utilisateurs existants ne change pas d'un pixel.
 */
const LAYOUTS: Record<'2' | '4', LayoutDef> = {
  '2': { perSheet: 2, cols: 2, rows: 1, sheet: { width: 841.89, height: 595.28 } },
  '4': { perSheet: 4, cols: 2, rows: 2, sheet: { width: 595.28, height: 841.89 } },
}

/** Dispositions 6/8/9/16 : la grille dépend du format de feuille et de l'orientation choisis. */
function extraLayoutDef(layout: ExtraNupLayout, format: SheetFormat, orientation: Orientation): LayoutDef {
  const sheet = sheetSize(format, orientation)
  const { cols, rows } = nupGrid(layout, orientation)
  return { perSheet: layout, cols, rows, sheet }
}

/**
 * Mode de sortie : « livret » impose les pages en cahier à plier (piqûre à
 * cheval), « nup » place simplement les pages dans l'ordre séquentiel.
 */
type ImpositionMode = 'booklet' | 'nup'

/**
 * Ordre des pages pour une imposition en cahier (piqûre à cheval) : la
 * feuille i (comptée depuis 0) porte au recto [N−2i, 1+2i] et au verso
 * [2+2i, N−1−2i]. Pour N = 8 : 8,1 / 2,7 / 6,3 / 4,5 — imprimé recto-verso
 * (bord court) puis plié au milieu, le cahier se lit dans l'ordre.
 * `total` doit être un multiple de 4 ; les numéros retournés sont 1-based et
 * ceux qui dépassent le nombre réel de pages sont des blanches de complément.
 */
function saddleStitchFaces(total: number): Array<[number, number]> {
  const faces: Array<[number, number]> = []
  for (let i = 0; i < total / 4; i++) {
    faces.push([total - 2 * i, 1 + 2 * i])
    faces.push([2 + 2 * i, total - 1 - 2 * i])
  }
  return faces
}

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  fileInfo: (pages: number) => string
  modeField: string
  modeBookletLabel: string
  modeNupLabel: string
  bookletLayoutNote: string
  bookletPrintHint: string
  bookletSheetCount: (n: number) => string
  layoutField: string
  layout2Label: string
  layout4Label: string
  layout6Label: string
  layout8Label: string
  layout9Label: string
  layout16Label: string
  sheetFormatField: string
  orientationField: string
  orientationPortrait: string
  orientationLandscape: string
  marginField: string
  marginHint: string
  gutterField: string
  gutterHint: string
  frameLabel: string
  frameHint: string
  separatorLabel: string
  separatorHint: string
  sheetCount: (n: number) => string
  marginTooLargeInline: string
  buildButton: string
  busyMessage: string
  errorMarginTooLarge: string
  errorEncrypted: string
  errorReadFailed: string
  errorGeneric: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'} dans le document`,
    modeField: 'Mode',
    modeBookletLabel: 'Livret (à plier)',
    modeNupLabel: 'Plusieurs pages par feuille',
    bookletLayoutNote:
      'En mode livret, la disposition est fixe : deux pages par face, dans l’ordre calculé pour le pliage.',
    bookletPrintHint:
      'Imprimez recto-verso avec retournement sur le bord court, puis pliez la pile au milieu : les pages se suivront.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} feuilles de papier après impression recto-verso`
        : `1 feuille de papier après impression recto-verso`,
    layoutField: 'Pages par feuille',
    layout2Label: '2 pages',
    layout4Label: '4 pages',
    layout6Label: '6 pages',
    layout8Label: '8 pages',
    layout9Label: '9 pages',
    layout16Label: '16 pages',
    sheetFormatField: 'Format de feuille',
    orientationField: 'Orientation',
    orientationPortrait: 'Portrait',
    orientationLandscape: 'Paysage',
    marginField: 'Marge autour de chaque page',
    marginHint: 'en millimètres',
    gutterField: 'Espace entre les pages',
    gutterHint: 'Gouttière en millimètres, entre les cases de la grille.',
    frameLabel: 'Cadre fin autour de chaque page',
    frameHint: 'Un trait discret délimite chaque case, utile avant découpe.',
    separatorLabel: 'Trait de séparation entre les pages',
    separatorHint: 'Une fine ligne marque la limite de chaque case.',
    sheetCount: (n) => (n > 1 ? `${n} feuilles seront produites` : `${n} feuille sera produite`),
    marginTooLargeInline: 'Cette marge est trop grande pour la case — réduisez-la.',
    buildButton: 'Générer les feuilles',
    busyMessage: 'Mise en page de vos pages…',
    errorMarginTooLarge: 'Cette marge dépasse la taille d’une case. Réduisez-la et réessayez.',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être traité.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorGeneric: 'Impossible de générer ces feuilles. Vérifiez qu’il s’agit bien d’un fichier valide.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'Seiten' : 'Seite'} im Dokument`,
    modeField: 'Modus',
    modeBookletLabel: 'Broschüre (zum Falten)',
    modeNupLabel: 'Mehrere Seiten pro Blatt',
    bookletLayoutNote:
      'Im Broschüren-Modus ist die Anordnung fest: zwei Seiten pro Blattseite, in der für das Falten berechneten Reihenfolge.',
    bookletPrintHint:
      'Drucken Sie beidseitig mit Wenden an der kurzen Kante und falten Sie den Stapel anschliessend in der Mitte: die Seiten folgen dann richtig aufeinander.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} Blätter Papier nach beidseitigem Druck`
        : `1 Blatt Papier nach beidseitigem Druck`,
    layoutField: 'Seiten pro Blatt',
    layout2Label: '2 Seiten',
    layout4Label: '4 Seiten',
    layout6Label: '6 Seiten',
    layout8Label: '8 Seiten',
    layout9Label: '9 Seiten',
    layout16Label: '16 Seiten',
    sheetFormatField: 'Blattformat',
    orientationField: 'Ausrichtung',
    orientationPortrait: 'Hochformat',
    orientationLandscape: 'Querformat',
    marginField: 'Rand um jede Seite',
    marginHint: 'in Millimetern',
    gutterField: 'Abstand zwischen den Seiten',
    gutterHint: 'Steg in Millimetern, zwischen den Feldern des Rasters.',
    frameLabel: 'Feiner Rahmen um jede Seite',
    frameHint: 'Eine dezente Linie begrenzt jedes Feld — nützlich vor dem Zuschnitt.',
    separatorLabel: 'Trennlinie zwischen den Seiten',
    separatorHint: 'Eine feine Linie markiert die Grenze jedes Feldes.',
    sheetCount: (n) =>
      n > 1 ? `${n} Blätter werden erzeugt` : `${n} Blatt wird erzeugt`,
    marginTooLargeInline: 'Dieser Rand ist für das Feld zu gross — verringern Sie ihn.',
    buildButton: 'Seiten erstellen',
    busyMessage: 'Ihre Seiten werden angeordnet…',
    errorMarginTooLarge:
      'Dieser Rand überschreitet die Grösse eines Feldes. Verringern Sie ihn und versuchen Sie es erneut.',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht verarbeitet werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorGeneric:
      'Diese Seiten können nicht erzeugt werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pagine' : 'pagina'} nel documento`,
    modeField: 'Modalità',
    modeBookletLabel: 'Libretto (da piegare)',
    modeNupLabel: 'Più pagine per foglio',
    bookletLayoutNote:
      'In modalità libretto la disposizione è fissa: due pagine per facciata, nell’ordine calcolato per la piegatura.',
    bookletPrintHint:
      'Stampi fronte-retro con rotazione sul lato corto, poi pieghi la pila al centro: le pagine si seguiranno.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} fogli di carta dopo la stampa fronte-retro`
        : `1 foglio di carta dopo la stampa fronte-retro`,
    layoutField: 'Pagine per foglio',
    layout2Label: '2 pagine',
    layout4Label: '4 pagine',
    layout6Label: '6 pagine',
    layout8Label: '8 pagine',
    layout9Label: '9 pagine',
    layout16Label: '16 pagine',
    sheetFormatField: 'Formato del foglio',
    orientationField: 'Orientamento',
    orientationPortrait: 'Verticale',
    orientationLandscape: 'Orizzontale',
    marginField: 'Margine attorno a ogni pagina',
    marginHint: 'in millimetri',
    gutterField: 'Spazio tra le pagine',
    gutterHint: 'Margine interno in millimetri, tra le celle della griglia.',
    frameLabel: 'Sottile cornice attorno a ogni pagina',
    frameHint: 'Una linea discreta delimita ogni cella, utile prima del taglio.',
    separatorLabel: 'Linea di separazione tra le pagine',
    separatorHint: 'Una sottile linea segna il confine di ogni riquadro.',
    sheetCount: (n) =>
      n > 1 ? `${n} fogli verranno prodotti` : `${n} foglio verrà prodotto`,
    marginTooLargeInline: 'Questo margine è troppo grande per il riquadro — lo riduca.',
    buildButton: 'Generi le pagine',
    busyMessage: 'Impaginazione delle Sue pagine in corso…',
    errorMarginTooLarge: 'Questo margine supera le dimensioni di un riquadro. Lo riduca e riprovi.',
    errorEncrypted: 'Questo file è protetto da password e non può essere elaborato.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorGeneric: 'Impossibile generare queste pagine. Verifichi che sia un file valido.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'} in the document`,
    modeField: 'Mode',
    modeBookletLabel: 'Booklet (fold in half)',
    modeNupLabel: 'Multiple pages per sheet',
    bookletLayoutNote:
      'In booklet mode the layout is fixed: two pages per side, in the order required for folding.',
    bookletPrintHint:
      'Print double-sided, flipping on the short edge, then fold the stack in the middle: the pages will follow in order.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} sheets of paper after double-sided printing`
        : `1 sheet of paper after double-sided printing`,
    layoutField: 'Pages per sheet',
    layout2Label: '2 pages',
    layout4Label: '4 pages',
    layout6Label: '6 pages',
    layout8Label: '8 pages',
    layout9Label: '9 pages',
    layout16Label: '16 pages',
    sheetFormatField: 'Sheet format',
    orientationField: 'Orientation',
    orientationPortrait: 'Portrait',
    orientationLandscape: 'Landscape',
    marginField: 'Margin around each page',
    marginHint: 'in millimeters',
    gutterField: 'Space between pages',
    gutterHint: 'Gutter in millimeters, between the grid cells.',
    frameLabel: 'Thin frame around each page',
    frameHint: 'A discreet line marks each cell — useful before cutting.',
    separatorLabel: 'Separator line between pages',
    separatorHint: 'A thin line marks the boundary of each cell.',
    sheetCount: (n) => (n > 1 ? `${n} sheets will be produced` : `${n} sheet will be produced`),
    marginTooLargeInline: 'This margin is too large for the cell — reduce it.',
    buildButton: 'Generate sheets',
    busyMessage: 'Laying out your pages…',
    errorMarginTooLarge: 'This margin exceeds the size of a cell. Reduce it and try again.',
    errorEncrypted: 'This file is password-protected and cannot be processed.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorGeneric: 'These sheets cannot be generated. Check that the file is valid.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropLabelReplace: 'Reemplazar el PDF',
    fileInfo: (pages) => `${pages} ${pages !== 1 ? 'páginas' : 'página'} en el documento`,
    modeField: 'Modo',
    modeBookletLabel: 'Folleto (para plegar)',
    modeNupLabel: 'Varias páginas por hoja',
    bookletLayoutNote:
      'En modo folleto, la disposición es fija: dos páginas por cara, en el orden calculado para el plegado.',
    bookletPrintHint:
      'Imprima a doble cara con volteo por el lado corto, y luego pliegue la pila por la mitad: las páginas quedarán en orden.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} hojas de papel tras la impresión a doble cara`
        : `1 hoja de papel tras la impresión a doble cara`,
    layoutField: 'Páginas por hoja',
    layout2Label: '2 páginas',
    layout4Label: '4 páginas',
    layout6Label: '6 páginas',
    layout8Label: '8 páginas',
    layout9Label: '9 páginas',
    layout16Label: '16 páginas',
    sheetFormatField: 'Formato de hoja',
    orientationField: 'Orientación',
    orientationPortrait: 'Vertical',
    orientationLandscape: 'Horizontal',
    marginField: 'Margen alrededor de cada página',
    marginHint: 'en milímetros',
    gutterField: 'Espacio entre las páginas',
    gutterHint: 'Espacio en milímetros entre las celdas de la cuadrícula.',
    frameLabel: 'Marco fino alrededor de cada página',
    frameHint: 'Una línea discreta delimita cada celda, útil antes de recortar.',
    separatorLabel: 'Línea de separación entre las páginas',
    separatorHint: 'Una línea fina marca el límite de cada celda.',
    sheetCount: (n) => (n !== 1 ? `Se producirán ${n} hojas` : `Se producirá ${n} hoja`),
    marginTooLargeInline: 'Este margen es demasiado grande para la celda — redúzcalo.',
    buildButton: 'Generar las hojas',
    busyMessage: 'Maquetando sus páginas…',
    errorMarginTooLarge: 'Este margen supera el tamaño de una celda. Redúzcalo e inténtelo de nuevo.',
    errorEncrypted: 'Este archivo está protegido por contraseña y no puede procesarse.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trate de un archivo válido.',
    errorGeneric: 'No se pueden generar estas hojas. Compruebe que se trate de un archivo válido.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    fileInfo: (pages) => `${pages} ${pages !== 1 ? 'páginas' : 'página'} no documento`,
    modeField: 'Modo',
    modeBookletLabel: 'Livreto (para dobrar)',
    modeNupLabel: 'Várias páginas por folha',
    bookletLayoutNote:
      'No modo livreto, o layout é fixo: duas páginas por face, na ordem calculada para a dobra.',
    bookletPrintHint:
      'Imprima frente e verso virando pela borda curta e, depois, dobre a pilha ao meio: as páginas ficarão em ordem.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} folhas de papel após a impressão frente e verso`
        : `1 folha de papel após a impressão frente e verso`,
    layoutField: 'Páginas por folha',
    layout2Label: '2 páginas',
    layout4Label: '4 páginas',
    layout6Label: '6 páginas',
    layout8Label: '8 páginas',
    layout9Label: '9 páginas',
    layout16Label: '16 páginas',
    sheetFormatField: 'Formato da folha',
    orientationField: 'Orientação',
    orientationPortrait: 'Retrato',
    orientationLandscape: 'Paisagem',
    marginField: 'Margem em volta de cada página',
    marginHint: 'em milímetros',
    gutterField: 'Espaço entre as páginas',
    gutterHint: 'Espaço em milímetros entre as células da grade.',
    frameLabel: 'Moldura fina em volta de cada página',
    frameHint: 'Uma linha discreta delimita cada célula, útil antes de recortar.',
    separatorLabel: 'Linha de separação entre as páginas',
    separatorHint: 'Uma linha fina marca o limite de cada célula.',
    sheetCount: (n) => (n !== 1 ? `${n} folhas serão geradas` : `${n} folha será gerada`),
    marginTooLargeInline: 'Esta margem é grande demais para a célula — reduza-a.',
    buildButton: 'Gerar as folhas',
    busyMessage: 'Diagramando as suas páginas…',
    errorMarginTooLarge: 'Esta margem excede o tamanho de uma célula. Reduza-a e tente novamente.',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser processado.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorGeneric: 'Não foi possível gerar estas folhas. Verifique se é um arquivo válido.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    fileInfo: (pages) => `दस्तावेज़ में ${pages} पृष्ठ`,
    modeField: 'तरीका',
    modeBookletLabel: 'बुकलेट (मोड़ने के लिए)',
    modeNupLabel: 'प्रति शीट कई पृष्ठ',
    bookletLayoutNote:
      'बुकलेट मोड में लेआउट तय होता है: हर तरफ़ दो पृष्ठ, मोड़ने के लिए निकाले गए क्रम में।',
    bookletPrintHint:
      'दोनों तरफ़ प्रिंट करें, छोटे किनारे से पलटते हुए, फिर ढेर को बीच से मोड़ें: पृष्ठ क्रम से आएँगे।',
    bookletSheetCount: (n) =>
      n > 1
        ? `दोनों तरफ़ प्रिंट के बाद ${n} शीट कागज़`
        : `दोनों तरफ़ प्रिंट के बाद 1 शीट कागज़`,
    layoutField: 'प्रति शीट पृष्ठ',
    layout2Label: '2 पृष्ठ',
    layout4Label: '4 पृष्ठ',
    layout6Label: '6 पृष्ठ',
    layout8Label: '8 पृष्ठ',
    layout9Label: '9 पृष्ठ',
    layout16Label: '16 पृष्ठ',
    sheetFormatField: 'शीट का आकार',
    orientationField: 'ओरिएंटेशन',
    orientationPortrait: 'पोर्ट्रेट',
    orientationLandscape: 'लैंडस्केप',
    marginField: 'हर पृष्ठ के चारों ओर हाशिया',
    marginHint: 'मिलीमीटर में',
    gutterField: 'पृष्ठों के बीच जगह',
    gutterHint: 'ग्रिड के खानों के बीच गटर, मिलीमीटर में।',
    frameLabel: 'हर पृष्ठ के चारों ओर पतला फ़्रेम',
    frameHint: 'एक हल्की रेखा हर खाने को अलग करती है, काटने से पहले उपयोगी।',
    separatorLabel: 'पृष्ठों के बीच विभाजक रेखा',
    separatorHint: 'एक पतली रेखा हर खाने की सीमा दिखाती है।',
    sheetCount: (n) => (n === 1 ? '1 शीट बनेगी' : `${n} शीट बनेंगी`),
    marginTooLargeInline: 'यह हाशिया खाने के लिए बहुत बड़ा है — इसे कम करें।',
    buildButton: 'शीट बनाएँ',
    busyMessage: 'आपके पृष्ठों का लेआउट बन रहा है…',
    errorMarginTooLarge: 'यह हाशिया एक खाने के आकार से ज़्यादा है। इसे कम करके फिर कोशिश करें।',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और प्रोसेस नहीं की जा सकती।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorGeneric: 'ये शीट नहीं बनाई जा सकीं। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    fileInfo: (pages) => `${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} في المستند`,
    modeField: 'الوضع',
    modeBookletLabel: 'كتيّب (للطي)',
    modeNupLabel: 'عدة صفحات في الورقة',
    bookletLayoutNote:
      'في وضع الكتيّب، يكون التخطيط ثابتًا: صفحتان في كل وجه، بالترتيب المحسوب للطي.',
    bookletPrintHint:
      'اطبع على الوجهين مع القلب على الحافة القصيرة، ثم اطوِ الرزمة من المنتصف: ستتتابع الصفحات.',
    bookletSheetCount: (n) =>
      `${formaAr(n, 'ورقة واحدة', 'ورقتان', 'أوراق', 'ورقة')} بعد الطباعة على الوجهين`,
    layoutField: 'الصفحات في الورقة',
    layout2Label: 'صفحتان',
    layout4Label: '4 صفحات',
    layout6Label: '6 صفحات',
    layout8Label: '8 صفحات',
    layout9Label: '9 صفحات',
    layout16Label: '16 صفحة',
    sheetFormatField: 'مقاس الورقة',
    orientationField: 'الاتجاه',
    orientationPortrait: 'عمودي',
    orientationLandscape: 'أفقي',
    marginField: 'الهامش حول كل صفحة',
    marginHint: 'بالمليمتر',
    gutterField: 'المسافة بين الصفحات',
    gutterHint: 'مسافة بالمليمتر، بين خانات الشبكة.',
    frameLabel: 'إطار رفيع حول كل صفحة',
    frameHint: 'يحدّد خط خفيف كل خانة، وهو مفيد قبل القص.',
    separatorLabel: 'خط فاصل بين الصفحات',
    separatorHint: 'يحدّد خط رفيع حدّ كل خانة.',
    sheetCount: (n) => `ستُنتج ${formaAr(n, 'ورقة واحدة', 'ورقتان', 'أوراق', 'ورقة')}`,
    marginTooLargeInline: 'هذا الهامش كبير جدًا بالنسبة إلى الخانة — قلّله.',
    buildButton: 'إنشاء الأوراق',
    busyMessage: 'جارٍ تنسيق صفحاتك…',
    errorMarginTooLarge: 'يتجاوز هذا الهامش حجم الخانة. قلّله وأعد المحاولة.',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن معالجته.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorGeneric: 'تعذّر إنشاء هذه الأوراق. تأكد من أنه ملف صالح.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    fileInfo: (pages) => `เอกสารมี ${pages} หน้า`,
    modeField: 'โหมด',
    modeBookletLabel: 'สมุดเล่มเล็ก (สำหรับพับ)',
    modeNupLabel: 'หลายหน้าต่อแผ่น',
    bookletLayoutNote:
      'ในโหมดสมุดเล่มเล็ก การจัดวางคงที่ คือสองหน้าต่อด้าน ตามลำดับที่คำนวณไว้สำหรับการพับ',
    bookletPrintHint:
      'พิมพ์สองหน้าโดยพลิกตามขอบสั้น แล้วพับกองกระดาษตรงกลาง หน้าจะเรียงต่อกัน',
    bookletSheetCount: (n) =>
      `ใช้กระดาษ ${n} แผ่นหลังพิมพ์สองหน้า`,
    layoutField: 'หน้าต่อแผ่น',
    layout2Label: '2 หน้า',
    layout4Label: '4 หน้า',
    layout6Label: '6 หน้า',
    layout8Label: '8 หน้า',
    layout9Label: '9 หน้า',
    layout16Label: '16 หน้า',
    sheetFormatField: 'ขนาดแผ่น',
    orientationField: 'ทิศทาง',
    orientationPortrait: 'แนวตั้ง',
    orientationLandscape: 'แนวนอน',
    marginField: 'ระยะขอบรอบแต่ละหน้า',
    marginHint: 'เป็นมิลลิเมตร',
    gutterField: 'ระยะห่างระหว่างหน้า',
    gutterHint: 'ร่องระหว่างช่องของตาราง เป็นมิลลิเมตร',
    frameLabel: 'กรอบบางรอบแต่ละหน้า',
    frameHint: 'เส้นบาง ๆ กำหนดขอบของแต่ละช่อง มีประโยชน์ก่อนตัด',
    separatorLabel: 'เส้นคั่นระหว่างหน้า',
    separatorHint: 'เส้นบาง ๆ ทำเครื่องหมายขอบเขตของแต่ละช่อง',
    sheetCount: (n) => `จะสร้าง ${n} แผ่น`,
    marginTooLargeInline: 'ระยะขอบนี้ใหญ่เกินไปสำหรับช่อง โปรดลดลง',
    buildButton: 'สร้างแผ่น',
    busyMessage: 'กำลังจัดหน้าของคุณ…',
    errorMarginTooLarge: 'ระยะขอบนี้เกินขนาดของช่อง โปรดลดลงแล้วลองอีกครั้ง',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและประมวลผลไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorGeneric: 'สร้างแผ่นเหล่านี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    fileInfo: (pages) => `ドキュメント内：${pages}ページ`,
    modeField: 'モード',
    modeBookletLabel: '小冊子（折りたたみ用）',
    modeNupLabel: '1枚に複数ページ',
    bookletLayoutNote:
      '小冊子モードでは、レイアウトは固定です。1面に2ページ、折りたたみ用に計算された順序で配置します。',
    bookletPrintHint:
      '短辺をとじて両面印刷し、そのあと束を半分に折ると、ページが順番に並びます。',
    bookletSheetCount: (n) => `両面印刷後の用紙：${n}枚`,
    layoutField: '1枚あたりのページ数',
    layout2Label: '2ページ',
    layout4Label: '4ページ',
    layout6Label: '6ページ',
    layout8Label: '8ページ',
    layout9Label: '9ページ',
    layout16Label: '16ページ',
    sheetFormatField: '用紙サイズ',
    orientationField: '向き',
    orientationPortrait: '縦',
    orientationLandscape: '横',
    marginField: '各ページの周囲の余白',
    marginHint: 'ミリメートル',
    gutterField: 'ページ間の間隔',
    gutterHint: 'グリッドのセルの間隔（ミリメートル）。',
    frameLabel: '各ページの周囲に細い枠',
    frameHint: '各セルを目立たない線で区切ります。切り取る前に便利です。',
    separatorLabel: 'ページ間の区切り線',
    separatorHint: '細い線で、各セルの境界を示します。',
    sheetCount: (n) => `${n}枚の用紙が作成されます`,
    marginTooLargeInline: 'この余白はセルに対して大きすぎます。小さくしてください。',
    buildButton: '用紙を作成',
    busyMessage: 'ページを割り付けています…',
    errorMarginTooLarge: 'この余白は、1つのセルの大きさを超えています。小さくして、もう一度お試しください。',
    errorEncrypted: 'このファイルはパスワードで保護されているため、処理できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorGeneric: 'この用紙を作成できませんでした。有効なファイルかどうかご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    fileInfo: (pages) => `У документі ${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')}`,
    modeField: 'Режим',
    modeBookletLabel: 'Буклет (для складання)',
    modeNupLabel: 'Кілька сторінок на аркуші',
    bookletLayoutNote:
      'У режимі буклета верстка фіксована: дві сторінки на сторону, в порядку, обчисленому для складання.',
    bookletPrintHint:
      'Друкуйте з обох боків, перегортаючи по короткому краю, а потім складіть стос навпіл: сторінки опиняться в порядку.',
    bookletSheetCount: (n) => `Аркушів паперу після двостороннього друку: ${n}`,
    layoutField: 'Сторінок на аркуші',
    layout2Label: '2 сторінки',
    layout4Label: '4 сторінки',
    layout6Label: '6 сторінок',
    layout8Label: '8 сторінок',
    layout9Label: '9 сторінок',
    layout16Label: '16 сторінок',
    sheetFormatField: 'Формат аркуша',
    orientationField: 'Орієнтація',
    orientationPortrait: 'Книжкова',
    orientationLandscape: 'Альбомна',
    marginField: 'Поле навколо кожної сторінки',
    marginHint: 'у міліметрах',
    gutterField: 'Проміжок між сторінками',
    gutterHint: 'Проміжок у міліметрах між клітинками сітки.',
    frameLabel: 'Тонка рамка навколо кожної сторінки',
    frameHint: 'Стримана лінія обмежує кожну клітинку: корисно перед розрізанням.',
    separatorLabel: 'Розділювальна лінія між сторінками',
    separatorHint: 'Тонка лінія позначає межу кожної клітинки.',
    sheetCount: (n) => `Аркушів буде створено: ${n}`,
    marginTooLargeInline: 'Це поле завелике для клітинки: зменште його.',
    buildButton: 'Створити аркуші',
    busyMessage: 'Верстка Ваших сторінок…',
    errorMarginTooLarge: 'Це поле перевищує розмір клітинки. Зменште його й спробуйте ще раз.',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна обробити.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorGeneric: 'Не вдалося створити ці аркуші. Перевірте, чи це дійсний файл.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    fileInfo: (pages) => `문서 ${pages}페이지`,
    modeField: '모드',
    modeBookletLabel: '소책자(접어서 사용)',
    modeNupLabel: '한 장에 여러 페이지',
    bookletLayoutNote:
      '소책자 모드에서는 레이아웃이 고정됩니다: 한 면에 두 페이지씩, 접었을 때 맞도록 계산된 순서로 배치됩니다.',
    bookletPrintHint:
      '짧은 변 기준으로 넘기는 양면 인쇄를 한 뒤 묶음을 반으로 접으세요. 페이지가 순서대로 맞춰집니다.',
    bookletSheetCount: (n) =>
      n > 1
        ? `양면 인쇄 후 용지 ${n}장`
        : `양면 인쇄 후 용지 1장`,
    layoutField: '한 장당 페이지 수',
    layout2Label: '2페이지',
    layout4Label: '4페이지',
    layout6Label: '6페이지',
    layout8Label: '8페이지',
    layout9Label: '9페이지',
    layout16Label: '16페이지',
    sheetFormatField: '용지 크기',
    orientationField: '방향',
    orientationPortrait: '세로',
    orientationLandscape: '가로',
    marginField: '각 페이지 둘레의 여백',
    marginHint: '밀리미터 단위',
    gutterField: '페이지 사이 간격',
    gutterHint: '격자 칸 사이의 간격(밀리미터)입니다.',
    frameLabel: '각 페이지에 가는 테두리',
    frameHint: '각 칸을 은은한 선으로 구분합니다. 자르기 전에 유용합니다.',
    separatorLabel: '페이지 사이 구분선',
    separatorHint: '가는 선으로 각 칸의 경계를 표시합니다.',
    sheetCount: (n) => `용지 ${n}장이 만들어집니다`,
    marginTooLargeInline: '이 여백은 칸에 비해 너무 큽니다. 줄여 주세요.',
    buildButton: '용지 만들기',
    busyMessage: '페이지를 배치하는 중…',
    errorMarginTooLarge: '이 여백이 한 칸의 크기를 초과합니다. 줄이고 다시 시도해 주세요.',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 처리할 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorGeneric: '이 용지들을 만들 수 없습니다. 올바른 파일인지 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    fileInfo: (pages) => `${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')} в документе`,
    modeField: 'Режим',
    modeBookletLabel: 'Буклет (для сгибания)',
    modeNupLabel: 'Несколько страниц на листе',
    bookletLayoutNote:
      'В режиме буклета раскладка фиксирована: две страницы на стороне, в порядке, рассчитанном для сгибания.',
    bookletPrintHint:
      'Печатайте с двух сторон с переворотом по короткому краю, затем согните стопку посередине: страницы пойдут по порядку.',
    bookletSheetCount: (n) =>
      `Листов бумаги после двусторонней печати: ${n}`,
    layoutField: 'Страниц на листе',
    layout2Label: '2 страницы',
    layout4Label: '4 страницы',
    layout6Label: '6 страниц',
    layout8Label: '8 страниц',
    layout9Label: '9 страниц',
    layout16Label: '16 страниц',
    sheetFormatField: 'Формат листа',
    orientationField: 'Ориентация',
    orientationPortrait: 'Книжная',
    orientationLandscape: 'Альбомная',
    marginField: 'Поле вокруг каждой страницы',
    marginHint: 'в миллиметрах',
    gutterField: 'Промежуток между страницами',
    gutterHint: 'Расстояние в миллиметрах между ячейками сетки.',
    frameLabel: 'Тонкая рамка вокруг каждой страницы',
    frameHint: 'Неброская линия обозначает каждую ячейку — удобно перед нарезкой.',
    separatorLabel: 'Разделительная линия между страницами',
    separatorHint: 'Тонкая линия отмечает границу каждой ячейки.',
    sheetCount: (n) => `Будет создано листов: ${n}`,
    marginTooLargeInline: 'Это поле слишком велико для ячейки — уменьшите его.',
    buildButton: 'Создать листы',
    busyMessage: 'Вёрстка ваших страниц…',
    errorMarginTooLarge: 'Это поле превышает размер ячейки. Уменьшите его и повторите попытку.',
    errorEncrypted: 'Этот файл защищён паролем и не может быть обработан.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorGeneric: 'Не удалось создать эти листы. Убедитесь, что это действительно исправный файл.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    fileInfo: (pages) => `文档共 ${pages} 页`,
    modeField: '模式',
    modeBookletLabel: '小册子（需折叠）',
    modeNupLabel: '每张纸多页',
    bookletLayoutNote:
      '在小册子模式下，版式是固定的：每面两页，按折叠所需的顺序排列。',
    bookletPrintHint:
      '请双面打印，并沿短边翻转；然后把这叠纸从中间对折：页面就会依次排列。',
    bookletSheetCount: (n) =>
      `双面打印后共 ${n} 张纸`,
    layoutField: '每张纸的页数',
    layout2Label: '2 页',
    layout4Label: '4 页',
    layout6Label: '6 页',
    layout8Label: '8 页',
    layout9Label: '9 页',
    layout16Label: '16 页',
    sheetFormatField: '纸张尺寸',
    orientationField: '方向',
    orientationPortrait: '纵向',
    orientationLandscape: '横向',
    marginField: '每页周围的边距',
    marginHint: '单位：毫米',
    gutterField: '页面之间的间距',
    gutterHint: '网格单元之间的间隙，单位为毫米。',
    frameLabel: '每页周围加细边框',
    frameHint: '用一条不显眼的线框出每个单元，便于裁切前使用。',
    separatorLabel: '页面之间加分隔线',
    separatorHint: '用一条细线标出每个单元的边界。',
    sheetCount: (n) => `将生成 ${n} 张纸`,
    marginTooLargeInline: '此边距对单元来说太大了——请调小。',
    buildButton: '生成页面',
    busyMessage: '正在为您的页面排版…',
    errorMarginTooLarge: '此边距超过了单元的大小。请调小后重试。',
    errorEncrypted: '此文件受密码保护，无法处理。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorGeneric: '无法生成这些页面。请确认它是有效的文件。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    fileInfo: (pages) => `${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'} w dokumencie`,
    modeField: 'Tryb',
    modeBookletLabel: 'Broszura (do złożenia)',
    modeNupLabel: 'Kilka stron na arkuszu',
    bookletLayoutNote:
      'W trybie broszury układ jest stały: dwie strony na stronę arkusza, w kolejności obliczonej pod złożenie.',
    bookletPrintHint:
      'Wydrukuj dwustronnie, odwracając przy krótkiej krawędzi, a następnie złóż stos na pół: strony ułożą się w kolejności.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} arkuszy papieru po druku dwustronnym`
        : `1 arkusz papieru po druku dwustronnym`,
    layoutField: 'Stron na arkusz',
    layout2Label: '2 strony',
    layout4Label: '4 strony',
    layout6Label: '6 stron',
    layout8Label: '8 stron',
    layout9Label: '9 stron',
    layout16Label: '16 stron',
    sheetFormatField: 'Format arkusza',
    orientationField: 'Orientacja',
    orientationPortrait: 'Pionowa',
    orientationLandscape: 'Pozioma',
    marginField: 'Margines wokół każdej strony',
    marginHint: 'w milimetrach',
    gutterField: 'Odstęp między stronami',
    gutterHint: 'Odstęp w milimetrach między komórkami siatki.',
    frameLabel: 'Cienka ramka wokół każdej strony',
    frameHint: 'Dyskretna linia wyznacza każdą komórkę, przydatna przed wycięciem.',
    separatorLabel: 'Linia oddzielająca strony',
    separatorHint: 'Cienka linia oznacza granicę każdej komórki.',
    sheetCount: (n) => `Do utworzenia: ${n} ${n === 1 ? 'arkusz' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'arkusze' : 'arkuszy'}.`,
    marginTooLargeInline: 'Ten margines jest zbyt duży dla komórki — zmniejsz go.',
    buildButton: 'Utwórz arkusze',
    busyMessage: 'Układanie stron…',
    errorMarginTooLarge: 'Ten margines przekracza rozmiar komórki. Zmniejsz go i spróbuj ponownie.',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go przetworzyć.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorGeneric: 'Nie udało się utworzyć tych arkuszy. Sprawdź, czy to prawidłowy plik.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    fileInfo: (pages) => `belgede ${pages} sayfa`,
    modeField: 'Mod',
    modeBookletLabel: 'Kitapçık (katlamak için)',
    modeNupLabel: 'Yaprak başına birden çok sayfa',
    bookletLayoutNote:
      'Kitapçık modunda düzen sabittir: katlama için hesaplanan sırayla, yüz başına iki sayfa.',
    bookletPrintHint:
      'Kısa kenardan çevirerek çift taraflı yazdırın, ardından yığını ortadan katlayın: sayfalar sırayla gelecektir.',
    bookletSheetCount: (n) =>
      n > 1
        ? `Çift taraflı yazdırmadan sonra ${n} yaprak kağıt`
        : `Çift taraflı yazdırmadan sonra 1 yaprak kağıt`,
    layoutField: 'Yaprak başına sayfa',
    layout2Label: '2 sayfa',
    layout4Label: '4 sayfa',
    layout6Label: '6 sayfa',
    layout8Label: '8 sayfa',
    layout9Label: '9 sayfa',
    layout16Label: '16 sayfa',
    sheetFormatField: 'Yaprak biçimi',
    orientationField: 'Yönlendirme',
    orientationPortrait: 'Dikey',
    orientationLandscape: 'Yatay',
    marginField: 'Her sayfanın etrafındaki kenar boşluğu',
    marginHint: 'milimetre olarak',
    gutterField: 'Sayfalar arası boşluk',
    gutterHint: 'Izgara hücreleri arasındaki boşluk, milimetre olarak.',
    frameLabel: 'Her sayfanın etrafında ince çerçeve',
    frameHint: 'İnce bir çizgi her hücreyi belirginleştirir, kesmeden önce kullanışlıdır.',
    separatorLabel: 'Sayfalar arasında ayırıcı çizgi',
    separatorHint: 'İnce bir çizgi her hücrenin sınırını işaretler.',
    sheetCount: (n) => `${n} yaprak oluşturulacak`,
    marginTooLargeInline: 'Bu kenar boşluğu hücre için çok büyük — azaltın.',
    buildButton: 'Yaprakları oluştur',
    busyMessage: 'Sayfalarınız düzenleniyor…',
    errorMarginTooLarge: 'Bu kenar boşluğu bir hücrenin boyutunu aşıyor. Azaltın ve tekrar deneyin.',
    errorEncrypted: 'Bu dosya parola korumalı ve işlenemiyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorGeneric: 'Bu yapraklar oluşturulamadı. Geçerli bir dosya olduğundan emin olun.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    fileInfo: (pages) => `${pages} halaman dalam dokumen`,
    modeField: 'Mode',
    modeBookletLabel: 'Buklet (untuk dilipat)',
    modeNupLabel: 'Beberapa halaman per lembar',
    bookletLayoutNote:
      'Pada mode buklet, tata letak tetap: dua halaman per sisi, dalam urutan yang dihitung untuk pelipatan.',
    bookletPrintHint:
      'Cetak bolak-balik dengan membalik pada sisi pendek, lalu lipat tumpukan di tengah: halaman akan berurutan.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} lembar kertas setelah pencetakan bolak-balik`
        : `1 lembar kertas setelah pencetakan bolak-balik`,
    layoutField: 'Halaman per lembar',
    layout2Label: '2 halaman',
    layout4Label: '4 halaman',
    layout6Label: '6 halaman',
    layout8Label: '8 halaman',
    layout9Label: '9 halaman',
    layout16Label: '16 halaman',
    sheetFormatField: 'Format lembar',
    orientationField: 'Orientasi',
    orientationPortrait: 'Potret',
    orientationLandscape: 'Lanskap',
    marginField: 'Margin di sekeliling setiap halaman',
    marginHint: 'dalam milimeter',
    gutterField: 'Jarak antar halaman',
    gutterHint: 'Jarak dalam milimeter antar kotak kisi.',
    frameLabel: 'Bingkai tipis di sekeliling setiap halaman',
    frameHint: 'Garis tipis membatasi setiap kotak, berguna sebelum memotong.',
    separatorLabel: 'Garis pemisah antar halaman',
    separatorHint: 'Garis tipis menandai batas setiap kotak.',
    sheetCount: (n) => `${n} lembar akan dihasilkan`,
    marginTooLargeInline: 'Margin ini terlalu besar untuk kotaknya — kurangi nilainya.',
    buildButton: 'Buat lembar',
    busyMessage: 'Menata halaman Anda…',
    errorMarginTooLarge: 'Margin ini melebihi ukuran kotak. Kurangi nilainya dan coba lagi.',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat diproses.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorGeneric: 'Lembar ini tidak dapat dihasilkan. Periksa apakah berkas ini valid.',
  },
  nl: {
    dropLabel: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'De PDF vervangen',
    fileInfo: (pages) => `${pages} pagina${pages !== 1 ? '’s' : ''} in het document`,
    modeField: 'Modus',
    modeBookletLabel: 'Boekje (om te vouwen)',
    modeNupLabel: 'Meerdere pagina’s per vel',
    bookletLayoutNote:
      'In de boekjesmodus ligt de indeling vast: twee pagina’s per zijde, in de volgorde die nodig is voor het vouwen.',
    bookletPrintHint:
      'Druk dubbelzijdig af met omslaan aan de korte zijde, en vouw de stapel daarna doormidden: de pagina’s komen op volgorde te staan.',
    bookletSheetCount: (n) =>
      n !== 1
        ? `${n} vellen papier na dubbelzijdig afdrukken`
        : `1 vel papier na dubbelzijdig afdrukken`,
    layoutField: 'Pagina’s per vel',
    layout2Label: '2 pagina’s',
    layout4Label: '4 pagina’s',
    layout6Label: '6 pagina’s',
    layout8Label: '8 pagina’s',
    layout9Label: '9 pagina’s',
    layout16Label: '16 pagina’s',
    sheetFormatField: 'Papierformaat',
    orientationField: 'Oriëntatie',
    orientationPortrait: 'Staand',
    orientationLandscape: 'Liggend',
    marginField: 'Marge rond elke pagina',
    marginHint: 'in millimeter',
    gutterField: 'Ruimte tussen de pagina’s',
    gutterHint: 'Ruimte in millimeter tussen de vakken van het raster.',
    frameLabel: 'Dunne rand rond elke pagina',
    frameHint: 'Een discrete lijn markeert elk vak — handig voordat u gaat snijden.',
    separatorLabel: 'Scheidingslijn tussen de pagina’s',
    separatorHint: 'Een dunne lijn markeert de grens van elk vak.',
    sheetCount: (n) => (n !== 1 ? `Er worden ${n} vellen geproduceerd` : `Er wordt ${n} vel geproduceerd`),
    marginTooLargeInline: 'Deze marge is te groot voor het vak — verklein hem.',
    buildButton: 'Vellen genereren',
    busyMessage: 'Uw pagina’s worden ingedeeld…',
    errorMarginTooLarge: 'Deze marge overschrijdt de grootte van een vak. Verklein hem en probeer het opnieuw.',
    errorEncrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden verwerkt.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorGeneric: 'Deze vellen kunnen niet worden gegenereerd. Controleer of het een geldig bestand is.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    fileInfo: (pages) => `${pages} trang trong tài liệu`,
    modeField: 'Chế độ',
    modeBookletLabel: 'Tập gấp (để gấp)',
    modeNupLabel: 'Nhiều trang trên một tờ',
    bookletLayoutNote:
      'Ở chế độ tập gấp, bố cục cố định: hai trang mỗi mặt, theo thứ tự đã tính để gấp lại.',
    bookletPrintHint:
      'In hai mặt với lật theo cạnh ngắn, rồi gấp đôi tập giấy ở giữa: các trang sẽ theo đúng thứ tự.',
    bookletSheetCount: (n) =>
      n > 1
        ? `${n} tờ giấy sau khi in hai mặt`
        : `1 tờ giấy sau khi in hai mặt`,
    layoutField: 'Số trang trên mỗi tờ',
    layout2Label: '2 trang',
    layout4Label: '4 trang',
    layout6Label: '6 trang',
    layout8Label: '8 trang',
    layout9Label: '9 trang',
    layout16Label: '16 trang',
    sheetFormatField: 'Khổ giấy',
    orientationField: 'Hướng trang',
    orientationPortrait: 'Dọc',
    orientationLandscape: 'Ngang',
    marginField: 'Lề quanh mỗi trang',
    marginHint: 'tính bằng milimét',
    gutterField: 'Khoảng cách giữa các trang',
    gutterHint: 'Khoảng đệm tính bằng milimét, giữa các ô của lưới.',
    frameLabel: 'Khung mảnh quanh mỗi trang',
    frameHint: 'Một đường kẻ mảnh phân định mỗi ô, hữu ích trước khi cắt.',
    separatorLabel: 'Đường phân cách giữa các trang',
    separatorHint: 'Một đường kẻ mảnh đánh dấu ranh giới của mỗi ô.',
    sheetCount: (n) => `${n} tờ sẽ được tạo ra`,
    marginTooLargeInline: 'Lề này quá lớn so với ô — hãy giảm bớt.',
    buildButton: 'Tạo các tờ giấy',
    busyMessage: 'Đang dàn trang…',
    errorMarginTooLarge: 'Lề này vượt quá kích thước của ô. Hãy giảm bớt và thử lại.',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể xử lý.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorGeneric: 'Không thể tạo các tờ giấy này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
  },
}

export default function NUpPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [pageCount, setPageCount] = useState(0)
  // L'outil s'appelle « Créer un livret » : le mode livret est donc le défaut.
  const [mode, setMode] = useState<ImpositionMode>('booklet')
  const [layout, setLayout] = useState<LayoutKey>('2')
  const [marginMm, setMarginMm] = useState(5)
  const [separator, setSeparator] = useState(true)
  // Réglages propres aux nouvelles dispositions 6/8/9/16 : sans effet sur 2/4.
  const [sheetFormat, setSheetFormat] = useState<SheetFormat>('A4')
  const [orientation, setOrientation] = useState<Orientation>('portrait')
  const [gutterMm, setGutterMm] = useState(0)
  const [frame, setFrame] = useState(false)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const addFiles = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    try {
      const doc = await loadPdf(await readFileBytes(f))
      setPageCount(doc.getPageCount())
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
    setMode('booklet')
    setLayout('2')
    setMarginMm(5)
    setSeparator(true)
    setSheetFormat('A4')
    setOrientation('portrait')
    setGutterMm(0)
    setFrame(false)
    setResult(null)
    setError('')
    setState('idle')
  }

  const onMarginChange = (e: ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value)
    setMarginMm(Number.isFinite(n) ? Math.max(0, n) : 0)
  }

  const onGutterChange = (e: ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value)
    setGutterMm(Number.isFinite(n) ? Math.max(0, n) : 0)
  }

  // Les dispositions 6/8/9/16 utilisent une grille calculée (format + orientation
  // + marge extérieure + gouttière) ; 2 et 4 gardent leur feuille figée d'origine.
  const isExtraLayout = mode === 'nup' && (layout === '6' || layout === '8' || layout === '9' || layout === '16')
  // Le livret impose toujours deux pages côte à côte : il réutilise la
  // disposition « 2 par feuille » quel que soit le choix affiché en mode n-up.
  const def =
    mode === 'booklet'
      ? LAYOUTS['2']
      : isExtraLayout
        ? extraLayoutDef(Number(layout) as ExtraNupLayout, sheetFormat, orientation)
        : LAYOUTS[layout as '2' | '4']
  const marginPt = marginMm * MM_TO_PT
  const gutterPt = mmToPt(gutterMm)
  const probeCell = isExtraLayout
    ? gridCell(0, 0, def.cols, def.rows, def.sheet.width, def.sheet.height, marginPt, gutterPt)
    : { width: def.sheet.width / def.cols, height: def.sheet.height / def.rows }
  const invalidMargin =
    probeCell.width <= 0 ||
    probeCell.height <= 0 ||
    (!isExtraLayout && marginPt * 2 >= Math.min(probeCell.width, probeCell.height))
  // Un cahier plié fait toujours un multiple de 4 pages : on complète avec
  // des blanches. En livret, une feuille de papier = 4 pages du document.
  const paddedCount = Math.ceil(pageCount / 4) * 4
  const sheetCount =
    pageCount === 0 ? 0 : mode === 'booklet' ? paddedCount / 4 : Math.ceil(pageCount / def.perSheet)

  const build = async () => {
    if (!file) return
    setState('working')
    setError('')
    try {
      const { PDFDocument, rgb } = await chargerPdfLib()
      const srcDoc = await loadPdf(await readFileBytes(file))
      const srcPages = srcDoc.getPages()
      const newDoc = await PDFDocument.create()
      const { perSheet, cols, rows, sheet } = def
      const cw = sheet.width / cols
      const ch = sheet.height / rows

      // Ordre de placement, en numéros de page 1-based. En mode séquentiel,
      // c'est simplement 1..N ; en mode livret, l'ordre du cahier, complété
      // par des blanches jusqu'au multiple de 4 (numéros > N). Une blanche
      // occupe sa case aux mêmes dimensions que les autres pages : on n'y
      // dessine simplement rien, la case reste vierge. Dans les deux modes,
      // l'ordre de lecture de la grille va de gauche à droite puis de haut
      // en bas.
      const slots: number[] =
        mode === 'booklet'
          ? saddleStitchFaces(Math.ceil(srcPages.length / 4) * 4).flat()
          : srcPages.map((_, i) => i + 1)

      for (let i = 0; i < slots.length; i += perSheet) {
        const newPage = newDoc.addPage([sheet.width, sheet.height])
        const group = slots.slice(i, i + perSheet)

        for (let j = 0; j < group.length; j++) {
          if (group[j] > srcPages.length) continue // blanche de complément
          const srcPage = srcPages[group[j] - 1]
          const { width: srcW, height: srcH } = srcPage.getSize()
          const embedded = await newDoc.embedPage(srcPage)
          const col = j % cols
          const row = Math.floor(j / cols)

          // Deux façons d'obtenir la case, selon la disposition : les
          // dispositions historiques 2/4 gardent leur calcul d'origine (case
          // de taille fixe, marge appliquée au contenu) ; les dispositions
          // 6/8/9/16 utilisent la grille avec marge extérieure et gouttière.
          let cellFullX: number
          let cellFullY: number
          let cellFullW: number
          let cellFullH: number
          let innerW: number
          let innerH: number
          if (isExtraLayout) {
            const cell = gridCell(col, row, cols, rows, sheet.width, sheet.height, marginPt, gutterPt)
            cellFullX = cell.x
            cellFullY = cell.y
            cellFullW = cell.width
            cellFullH = cell.height
            innerW = cell.width
            innerH = cell.height
            if (innerW <= 0 || innerH <= 0) throw new Error(MARGIN_ERROR)
            if (frame) drawCellFrame(newPage, cell, rgb)
          } else {
            // Origine PDF en bas à gauche : la ligne 0 (haut de la grille) doit
            // donc partir du sommet de la feuille.
            cellFullX = col * cw
            cellFullY = sheet.height - (row + 1) * ch
            cellFullW = cw
            cellFullH = ch
            innerW = cw - marginPt * 2
            innerH = ch - marginPt * 2
            if (innerW <= 0 || innerH <= 0) throw new Error(MARGIN_ERROR)
          }

          // Chaque page d'origine est réduite en conservant ses proportions
          // et centrée dans sa case — jamais étirée.
          const scale = Math.min(innerW / srcW, innerH / srcH)
          const drawW = srcW * scale
          const drawH = srcH * scale
          newPage.drawPage(embedded, {
            x: cellFullX + (cellFullW - drawW) / 2,
            y: cellFullY + (cellFullH - drawH) / 2,
            xScale: scale,
            yScale: scale,
          })
        }
        // La dernière feuille peut être incomplète : les cases restantes du
        // groupe (group.length < perSheet) sont simplement laissées vides.

        if (separator && !isExtraLayout) {
          const lineColor = rgb(0.75, 0.73, 0.68)
          for (let c = 1; c < cols; c++) {
            const x = c * cw
            newPage.drawLine({
              start: { x, y: 0 },
              end: { x, y: sheet.height },
              thickness: 0.75,
              color: lineColor,
            })
          }
          for (let r = 1; r < rows; r++) {
            const y = sheet.height - r * ch
            newPage.drawLine({
              start: { x: 0, y },
              end: { x: sheet.width, y },
              thickness: 0.75,
              color: lineColor,
            })
          }
        }
      }

      setResult(await savePdf(newDoc))
      setState('done')
    } catch (e) {
      if (e instanceof Error && e.message === MARGIN_ERROR) {
        setError(t.errorMarginTooLarge)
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
        <BusyPanel message={t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && file) {
    const filename = `livret-${baseName(file.name)}.pdf`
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
            <OptionRow label={t.modeField}>
              <SegmentedControl
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'booklet', label: t.modeBookletLabel },
                  { value: 'nup', label: t.modeNupLabel },
                ]}
              />
            </OptionRow>

            {mode === 'nup' ? (
              <OptionRow label={t.layoutField}>
                <SegmentedControl
                  value={layout}
                  onChange={setLayout}
                  options={[
                    { value: '2', label: t.layout2Label },
                    { value: '4', label: t.layout4Label },
                    { value: '6', label: t.layout6Label },
                    { value: '8', label: t.layout8Label },
                    { value: '9', label: t.layout9Label },
                    { value: '16', label: t.layout16Label },
                  ]}
                />
              </OptionRow>
            ) : (
              // Le choix « pages par feuille » n'a pas de sens en livret :
              // la ligne est remplacée par une phrase qui l'explique.
              <p className="border-b border-ink-900/8 py-4 text-xs text-ink-500">
                {t.bookletLayoutNote}
              </p>
            )}

            {isExtraLayout && (
              <>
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
              </>
            )}

            <OptionRow label={t.marginField} hint={t.marginHint}>
              <NumberField min={0} max={40} value={marginMm} onChange={onMarginChange} />
            </OptionRow>

            {isExtraLayout ? (
              <>
                <OptionRow label={t.gutterField} hint={t.gutterHint}>
                  <NumberField min={0} max={20} value={gutterMm} onChange={onGutterChange} />
                </OptionRow>

                <OptionRow label={t.frameLabel} hint={t.frameHint}>
                  <input
                    type="checkbox"
                    checked={frame}
                    onChange={(e) => setFrame(e.target.checked)}
                    className="size-4 rounded border-ink-900/30 accent-gold-500"
                  />
                </OptionRow>
              </>
            ) : (
              <OptionRow label={t.separatorLabel} hint={t.separatorHint}>
                <input
                  type="checkbox"
                  checked={separator}
                  onChange={(e) => setSeparator(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            )}
          </div>
        )}

        {file && invalidMargin && <ErrorNote message={t.marginTooLargeInline} />}

        {file && mode === 'booklet' && (
          // Sans cette consigne, l'impression est fausse et l'outil semble
          // cassé : recto-verso, bord court, pliage au milieu.
          <div className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <Printer className="mt-0.5 size-4 shrink-0 text-gold-500" />
            <p className="text-sm text-ink-700">{t.bookletPrintHint}</p>
          </div>
        )}

        {file && (
          <p className="text-center text-sm text-ink-500">
            {mode === 'booklet' ? t.bookletSheetCount(sheetCount) : t.sheetCount(sheetCount)}
          </p>
        )}

        {file && (
          <Button onClick={build} disabled={invalidMargin} className="bouton-final self-center">
            {t.buildButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
