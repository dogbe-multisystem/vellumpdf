import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  FileSpreadsheet,
  FileText,
  FileWarning,
  Loader2,
  Presentation,
  RotateCw,
  Trash2,
} from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  closePdfJsDoc,
  downloadBlob,
  estErreurMotDePasse,
  formatBytes,
  openPdfJsDoc,
  readFileBytes,
  renderPageToCanvas,
} from '../../lib/pdf'
import {
  TYPES_FUSION,
  convertirOffice,
  estErreurFusion,
  fusionner,
  fusionnerPages,
  typeFichierFusion,
  type TypeFichierFusion,
} from '../../lib/fusion'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel, SegmentedControl } from '../../components/tool-ui'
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

const tool = getTool('fusionner')!

interface Item {
  id: number
  file: File
  type: TypeFichierFusion
  /** Nombre de pages, une fois le fichier lu ou converti. */
  pages?: number
  /** Vignette de la première page (PDF, Office) ou de l'image elle-même. */
  apercu?: string
  /** PDF qui exige un mot de passe d'ouverture : la fusion le refusera. */
  motDePasse?: boolean
  /** Document Office : PDF obtenu au dépôt, réutilisé pour la fusion. */
  pdf?: Uint8Array
  conversion?: 'en-cours' | 'echec'
}

/** Une page de la vue par page. `cle` = `${idFichier}:${index}`. */
interface PageVue {
  cle: string
  itemId: number
  /** Index 0-based dans le fichier (converti) d'origine. */
  index: number
  /** Quart(s) de tour ajouté(s) : 0, 90, 180 ou 270. */
  rotation: number
  retiree: boolean
}

let nextId = 1

type TriMode = 'manuel' | 'nom' | 'date'

type Vue = 'fichiers' | 'pages'

/**
 * Tri naturel : découpe en tronçons numériques et non numériques pour que
 * « page2.pdf » précède « page10.pdf » — un tri alphabétique brut les
 * classerait dans l'ordre inverse.
 */
function comparerNaturel(a: string, b: string): number {
  const decouper = (s: string) => s.match(/\d+|\D+/g) ?? [s]
  const pa = decouper(a)
  const pb = decouper(b)
  const n = Math.min(pa.length, pb.length)
  for (let i = 0; i < n; i++) {
    const segA = pa[i]
    const segB = pb[i]
    if (/^\d+$/.test(segA) && /^\d+$/.test(segB)) {
      const diff = Number(segA) - Number(segB)
      if (diff !== 0) return diff
    } else if (segA !== segB) {
      return segA.localeCompare(segB)
    }
  }
  return pa.length - pb.length
}

function trierItems(mode: TriMode, items: Item[]): Item[] {
  if (mode === 'nom') return [...items].sort((a, b) => comparerNaturel(a.file.name, b.file.name))
  if (mode === 'date') return [...items].sort((a, b) => a.file.lastModified - b.file.lastModified)
  return items
}

interface Copy {
  dropLabelEmpty: string
  dropLabelMore: string
  dropHint: string
  pages: (n: number) => string
  converting: string
  convertFailed: string
  legacyNote: string
  errorLegacy: (nom: string) => string
  viewLabel: string
  viewOptions: { value: Vue; label: string }[]
  pagesSummary: (n: number, retirees: number) => string
  pagesHint: string
  pagesLoading: string
  pageAlt: (n: number, nom: string, p: number) => string
  pageOrigin: (p: number) => string
  movePrevAria: string
  moveNextAria: string
  rotateAria: string
  deletePageAria: string
  restoreOverlay: string
  mergePagesButton: (n: number) => string
  addBlank: string
  blankLabel: string
  filename: string
  passwordNote: string
  busyFile: (nom: string, i: number, n: number) => string
  errorPassword: (nom: string) => string
  errorConvert: (nom: string) => string
  errorUnreadable: (nom: string) => string
  moveUpAria: string
  moveDownAria: string
  removeAria: string
  mergeButton: (n: number) => string
  addMoreHint: string
  busyMessage: string
  errorGeneric: string
  sortField: string
  bookmarksLabel: string
  bookmarksHint: string
  blankOddLabel: string
  blankOddHint: string
  sortOptions: { value: TriMode; label: string }[]
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelEmpty: 'Déposez vos fichiers ici',
    dropLabelMore: 'Ajouter d’autres fichiers',
    dropHint: 'PDF, images (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice ou Markdown',
    pages: (n) => `${n} page${n > 1 ? 's' : ''}`,
    converting: 'conversion en PDF…',
    convertFailed: 'conversion impossible',
    legacyNote: 'ancien format : enregistrez-le en .docx, .xlsx ou .pptx',
    errorLegacy: (nom) => `« ${nom} » est dans un ancien format Office (.doc, .xls ou .ppt), qu’aucun navigateur ne sait convertir fidèlement. Ouvrez-le dans Word, Excel, PowerPoint, LibreOffice ou Pages, enregistrez-le en .docx, .xlsx ou .pptx, ou exportez-le directement en PDF, puis déposez le nouveau fichier.`,
    viewLabel: 'Affichage',
    viewOptions: [
      { value: 'fichiers', label: 'Par fichier' },
      { value: 'pages', label: 'Par page' },
    ],
    pagesSummary: (n, r) => `${n} page${n > 1 ? 's' : ''} dans le document final${r ? ` · ${r} retirée${r > 1 ? 's' : ''}` : ''}`,
    pagesHint: 'Glissez une vignette pour la déplacer, ou utilisez ses flèches.',
    pagesLoading: 'Préparation des vignettes…',
    pageAlt: (n, nom, p) => `Page ${n} du document final : page ${p} de ${nom}`,
    pageOrigin: (p) => `p. ${p}`,
    movePrevAria: 'Déplacer avant',
    moveNextAria: 'Déplacer après',
    rotateAria: 'Tourner d’un quart de tour',
    deletePageAria: 'Retirer cette page',
    restoreOverlay: 'Remettre',
    mergePagesButton: (n) => `Fusionner ${n} page${n > 1 ? 's' : ''}`,
    filename: 'vellumpdf-fusion.pdf',
    passwordNote: 'Protégé par mot de passe : déverrouillez-le d’abord',
    busyFile: (nom, i, n) => `Fichier ${i} sur ${n} : ${nom}`,
    errorPassword: (nom) => `« ${nom} » demande un mot de passe d’ouverture. Déverrouillez-le d’abord avec l’outil « Déverrouiller PDF », puis relancez la fusion.`,
    errorConvert: (nom) => `« ${nom} » n’a pas pu être converti en PDF. Enregistrez-le au format .docx, .xlsx ou .pptx récent, ou convertissez-le d’abord en PDF.`,
    errorUnreadable: (nom) => `« ${nom} » est illisible ou endommagé. Retirez-le de la liste, ou réparez-le avec l’outil « Réparer un PDF ».`,
    moveUpAria: 'Monter',
    moveDownAria: 'Descendre',
    removeAria: 'Retirer',
    mergeButton: (n) => `Fusionner ${n} documents`,
    addMoreHint: 'Ajoutez au moins un deuxième fichier pour lancer la fusion.',
    busyMessage: 'Fusion de vos documents…',
    errorGeneric: 'Impossible de fusionner ces fichiers. Vérifiez que chacun s’ouvre normalement.',
    sortField: 'Trier',
    bookmarksLabel: 'Un signet par fichier',
    bookmarksHint: 'Le nom de chaque fichier devient un signet qui mène à sa première page.',
    blankOddLabel: 'Page blanche après un document impair',
    blankOddHint: 'Pour une impression recto verso : chaque document commence sur une nouvelle feuille.',
    sortOptions: [
      { value: 'manuel', label: 'Manuel' },
      { value: 'nom', label: 'Par nom' },
      { value: 'date', label: 'Par date' },
    ],
    addBlank: '+ Page blanche',
    blankLabel: 'Page blanche',
  },
  de: {
    dropLabelEmpty: 'Dateien hier ablegen',
    dropLabelMore: 'Weitere Dateien hinzufügen',
    dropHint: 'PDF, Bilder (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice oder Markdown',
    pages: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    converting: 'wird in PDF umgewandelt…',
    convertFailed: 'Umwandlung nicht möglich',
    legacyNote: 'altes Format: bitte als .docx, .xlsx oder .pptx speichern',
    errorLegacy: (nom) => `„${nom}“ liegt in einem alten Office-Format vor (.doc, .xls oder .ppt), das kein Browser originalgetreu umwandeln kann. Öffnen Sie die Datei in Word, Excel, PowerPoint, LibreOffice oder Pages, speichern Sie sie als .docx, .xlsx oder .pptx oder exportieren Sie sie direkt als PDF, und legen Sie dann die neue Datei ab.`,
    viewLabel: 'Ansicht',
    viewOptions: [
      { value: 'fichiers', label: 'Nach Datei' },
      { value: 'pages', label: 'Nach Seite' },
    ],
    pagesSummary: (n, r) => `${n} Seite${n > 1 ? 'n' : ''} im fertigen Dokument${r ? ` · ${r} entfernt` : ''}`,
    pagesHint: 'Ziehen Sie ein Vorschaubild, um es zu verschieben, oder nutzen Sie seine Pfeile.',
    pagesLoading: 'Vorschaubilder werden vorbereitet…',
    pageAlt: (n, nom, p) => `Seite ${n} des fertigen Dokuments: Seite ${p} von ${nom}`,
    pageOrigin: (p) => `S. ${p}`,
    movePrevAria: 'Nach vorne verschieben',
    moveNextAria: 'Nach hinten verschieben',
    rotateAria: 'Um eine Vierteldrehung drehen',
    deletePageAria: 'Diese Seite entfernen',
    restoreOverlay: 'Zurückholen',
    mergePagesButton: (n) => `${n} Seite${n > 1 ? 'n' : ''} zusammenführen`,
    filename: 'vellumpdf-zusammengefuehrt.pdf',
    passwordNote: 'Passwortgeschützt: bitte zuerst entsperren',
    busyFile: (nom, i, n) => `Datei ${i} von ${n}: ${nom}`,
    errorPassword: (nom) => `„${nom}“ verlangt ein Öffnungspasswort. Entsperren Sie die Datei zuerst mit dem Werkzeug „PDF-Passwort entfernen“ und starten Sie dann erneut.`,
    errorConvert: (nom) => `„${nom}“ konnte nicht in PDF umgewandelt werden. Speichern Sie die Datei im aktuellen Format .docx, .xlsx oder .pptx, oder wandeln Sie sie zuerst in PDF um.`,
    errorUnreadable: (nom) => `„${nom}“ ist unlesbar oder beschädigt. Entfernen Sie die Datei aus der Liste oder reparieren Sie sie mit dem Werkzeug „PDF reparieren“.`,
    moveUpAria: 'Nach oben verschieben',
    moveDownAria: 'Nach unten verschieben',
    removeAria: 'Entfernen',
    mergeButton: (n) => `${n} Dokumente zusammenführen`,
    addMoreHint: 'Fügen Sie mindestens eine zweite Datei hinzu, um die Zusammenführung zu starten.',
    busyMessage: 'Ihre Dokumente werden zusammengeführt…',
    errorGeneric: 'Diese Dateien können nicht zusammengeführt werden. Prüfen Sie, ob sich jede normal öffnen lässt.',
    sortField: 'Sortieren',
    bookmarksLabel: 'Ein Lesezeichen pro Datei',
    bookmarksHint: 'Der Name jeder Datei wird zu einem Lesezeichen, das auf ihre erste Seite führt.',
    blankOddLabel: 'Leerseite nach ungerader Seitenzahl',
    blankOddHint: 'Für den beidseitigen Druck: Jedes Dokument beginnt auf einem neuen Blatt.',
    sortOptions: [
      { value: 'manuel', label: 'Manuell' },
      { value: 'nom', label: 'Nach Name' },
      { value: 'date', label: 'Nach Datum' },
    ],
    addBlank: '+ Leere Seite',
    blankLabel: 'Leere Seite',
  },
  it: {
    dropLabelEmpty: 'Trascini qui i Suoi file',
    dropLabelMore: 'Aggiungi altri file',
    dropHint: 'PDF, immagini (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice o Markdown',
    pages: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    converting: 'conversione in PDF…',
    convertFailed: 'conversione impossibile',
    legacyNote: 'formato vecchio: lo salvi in .docx, .xlsx o .pptx',
    errorLegacy: (nom) => `«${nom}» è in un vecchio formato Office (.doc, .xls o .ppt), che nessun browser sa convertire fedelmente. Lo apra in Word, Excel, PowerPoint, LibreOffice o Pages, lo salvi in .docx, .xlsx o .pptx, oppure lo esporti direttamente in PDF, poi depositi il nuovo file.`,
    viewLabel: 'Visualizzazione',
    viewOptions: [
      { value: 'fichiers', label: 'Per file' },
      { value: 'pages', label: 'Per pagina' },
    ],
    pagesSummary: (n, r) => `${n} ${n > 1 ? 'pagine' : 'pagina'} nel documento finale${r ? ` · ${r} ${r > 1 ? 'tolte' : 'tolta'}` : ''}`,
    pagesHint: 'Trascini una miniatura per spostarla, oppure usi le sue frecce.',
    pagesLoading: 'Preparazione delle miniature…',
    pageAlt: (n, nom, p) => `Pagina ${n} del documento finale: pagina ${p} di ${nom}`,
    pageOrigin: (p) => `p. ${p}`,
    movePrevAria: 'Sposta prima',
    moveNextAria: 'Sposta dopo',
    rotateAria: 'Ruota di un quarto di giro',
    deletePageAria: 'Togli questa pagina',
    restoreOverlay: 'Rimetti',
    mergePagesButton: (n) => `Unisci ${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    filename: 'vellumpdf-unito.pdf',
    passwordNote: 'Protetto da password: lo sblocchi prima',
    busyFile: (nom, i, n) => `File ${i} di ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» richiede una password di apertura. Lo sblocchi prima con lo strumento «Sbloccare PDF», poi rilanci l’unione.`,
    errorConvert: (nom) => `«${nom}» non ha potuto essere convertito in PDF. Lo salvi nel formato recente .docx, .xlsx o .pptx, oppure lo converta prima in PDF.`,
    errorUnreadable: (nom) => `«${nom}» è illeggibile o danneggiato. Lo tolga dall’elenco, oppure lo ripari con lo strumento «Riparare PDF».`,
    moveUpAria: 'Sposta su',
    moveDownAria: 'Sposta giù',
    removeAria: 'Rimuovi',
    mergeButton: (n) => `Unisci ${n} documenti`,
    addMoreHint: 'Aggiunga almeno un secondo file per avviare l’unione.',
    busyMessage: 'Unione dei Suoi documenti in corso…',
    errorGeneric: 'Impossibile unire questi file. Verifichi che ciascuno si apra normalmente.',
    sortField: 'Ordina',
    bookmarksLabel: 'Un segnalibro per file',
    bookmarksHint: 'Il nome di ogni file diventa un segnalibro che porta alla sua prima pagina.',
    blankOddLabel: 'Pagina bianca dopo un documento dispari',
    blankOddHint: 'Per la stampa fronte-retro: ogni documento inizia su un nuovo foglio.',
    sortOptions: [
      { value: 'manuel', label: 'Manuale' },
      { value: 'nom', label: 'Per nome' },
      { value: 'date', label: 'Per data' },
    ],
    addBlank: '+ Pagina bianca',
    blankLabel: 'Pagina bianca',
  },
  en: {
    dropLabelEmpty: 'Drop your files here',
    dropLabelMore: 'Add more files',
    dropHint: 'PDF, images (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice or Markdown',
    pages: (n) => `${n} page${n > 1 ? 's' : ''}`,
    converting: 'converting to PDF…',
    convertFailed: 'conversion failed',
    legacyNote: 'old format: save it as .docx, .xlsx or .pptx',
    errorLegacy: (nom) => `“${nom}” is in an old Office format (.doc, .xls or .ppt) that no browser can convert faithfully. Open it in Word, Excel, PowerPoint, LibreOffice or Pages, save it as .docx, .xlsx or .pptx, or export it straight to PDF, then drop the new file.`,
    viewLabel: 'View',
    viewOptions: [
      { value: 'fichiers', label: 'By file' },
      { value: 'pages', label: 'By page' },
    ],
    pagesSummary: (n, r) => `${n} page${n > 1 ? 's' : ''} in the final document${r ? ` · ${r} removed` : ''}`,
    pagesHint: 'Drag a thumbnail to move it, or use its arrows.',
    pagesLoading: 'Preparing thumbnails…',
    pageAlt: (n, nom, p) => `Page ${n} of the final document: page ${p} of ${nom}`,
    pageOrigin: (p) => `p. ${p}`,
    movePrevAria: 'Move earlier',
    moveNextAria: 'Move later',
    rotateAria: 'Rotate a quarter turn',
    deletePageAria: 'Remove this page',
    restoreOverlay: 'Put back',
    mergePagesButton: (n) => `Merge ${n} page${n > 1 ? 's' : ''}`,
    filename: 'vellumpdf-merged.pdf',
    passwordNote: 'Password-protected: unlock it first',
    busyFile: (nom, i, n) => `File ${i} of ${n}: ${nom}`,
    errorPassword: (nom) => `“${nom}” requires an opening password. Unlock it first with the “Unlock PDF” tool, then run the merge again.`,
    errorConvert: (nom) => `“${nom}” could not be converted to PDF. Save it in the current .docx, .xlsx or .pptx format, or convert it to PDF first.`,
    errorUnreadable: (nom) => `“${nom}” is unreadable or damaged. Remove it from the list, or fix it with the “Repair a PDF” tool.`,
    moveUpAria: 'Move up',
    moveDownAria: 'Move down',
    removeAria: 'Remove',
    mergeButton: (n) => `Merge ${n} documents`,
    addMoreHint: 'Add at least a second file to start the merge.',
    busyMessage: 'Merging your documents…',
    errorGeneric: 'These files cannot be merged. Check that each one opens normally.',
    sortField: 'Sort',
    bookmarksLabel: 'One bookmark per file',
    bookmarksHint: 'Each file’s name becomes a bookmark leading to its first page.',
    blankOddLabel: 'Blank page after an odd-length document',
    blankOddHint: 'For double-sided printing: each document starts on a new sheet.',
    sortOptions: [
      { value: 'manuel', label: 'Manual' },
      { value: 'nom', label: 'By name' },
      { value: 'date', label: 'By date' },
    ],
    addBlank: '+ Blank page',
    blankLabel: 'Blank page',
  },
  es: {
    dropLabelEmpty: 'Suelte sus archivos aquí',
    dropLabelMore: 'Añadir más archivos',
    dropHint: 'PDF, imágenes (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice o Markdown',
    pages: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    converting: 'convirtiendo a PDF…',
    convertFailed: 'conversión imposible',
    legacyNote: 'formato antiguo: guárdelo en .docx, .xlsx o .pptx',
    errorLegacy: (nom) => `«${nom}» está en un formato antiguo de Office (.doc, .xls o .ppt) que ningún navegador sabe convertir fielmente. Ábralo en Word, Excel, PowerPoint, LibreOffice o Pages, guárdelo en .docx, .xlsx o .pptx, o expórtelo directamente a PDF, y suelte el nuevo archivo.`,
    viewLabel: 'Vista',
    viewOptions: [
      { value: 'fichiers', label: 'Por archivo' },
      { value: 'pages', label: 'Por página' },
    ],
    pagesSummary: (n, r) => `${n} página${n !== 1 ? 's' : ''} en el documento final${r ? ` · ${r} quitada${r !== 1 ? 's' : ''}` : ''}`,
    pagesHint: 'Arrastre una miniatura para moverla, o use sus flechas.',
    pagesLoading: 'Preparando las miniaturas…',
    pageAlt: (n, nom, p) => `Página ${n} del documento final: página ${p} de ${nom}`,
    pageOrigin: (p) => `p. ${p}`,
    movePrevAria: 'Mover antes',
    moveNextAria: 'Mover después',
    rotateAria: 'Girar un cuarto de vuelta',
    deletePageAria: 'Quitar esta página',
    restoreOverlay: 'Volver a poner',
    mergePagesButton: (n) => `Unir ${n} página${n !== 1 ? 's' : ''}`,
    filename: 'vellumpdf-unido.pdf',
    passwordNote: 'Protegido con contraseña: desbloquéelo primero',
    busyFile: (nom, i, n) => `Archivo ${i} de ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» exige una contraseña de apertura. Desbloquéelo primero con la herramienta «Desbloquear PDF» y vuelva a lanzar la unión.`,
    errorConvert: (nom) => `«${nom}» no se pudo convertir a PDF. Guárdelo en el formato actual .docx, .xlsx o .pptx, o conviértalo primero a PDF.`,
    errorUnreadable: (nom) => `«${nom}» es ilegible o está dañado. Quítelo de la lista o repárelo con la herramienta «Reparar un PDF».`,
    moveUpAria: 'Subir',
    moveDownAria: 'Bajar',
    removeAria: 'Quitar',
    mergeButton: (n) => `Unir ${n} documentos`,
    addMoreHint: 'Añada al menos un segundo archivo para iniciar la unión.',
    busyMessage: 'Uniendo sus documentos…',
    errorGeneric: 'No se pueden unir estos archivos. Compruebe que cada uno se abra con normalidad.',
    sortField: 'Ordenar',
    bookmarksLabel: 'Un marcador por archivo',
    bookmarksHint: 'El nombre de cada archivo se convierte en un marcador que lleva a su primera página.',
    blankOddLabel: 'Página en blanco tras un documento impar',
    blankOddHint: 'Para imprimir a doble cara: cada documento empieza en una hoja nueva.',
    sortOptions: [
      { value: 'manuel', label: 'Manual' },
      { value: 'nom', label: 'Por nombre' },
      { value: 'date', label: 'Por fecha' },
    ],
    addBlank: '+ Página en blanco',
    blankLabel: 'Página en blanco',
  },
  pt: {
    dropLabelEmpty: 'Solte os seus arquivos aqui',
    dropLabelMore: 'Adicionar mais arquivos',
    dropHint: 'PDF, imagens (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice ou Markdown',
    pages: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    converting: 'convertendo em PDF…',
    convertFailed: 'conversão impossível',
    legacyNote: 'formato antigo: salve-o em .docx, .xlsx ou .pptx',
    errorLegacy: (nom) => `«${nom}» está em um formato antigo do Office (.doc, .xls ou .ppt), que nenhum navegador sabe converter fielmente. Abra-o no Word, Excel, PowerPoint, LibreOffice ou Pages, salve-o em .docx, .xlsx ou .pptx, ou exporte-o diretamente em PDF, e depois solte o novo arquivo.`,
    viewLabel: 'Exibição',
    viewOptions: [
      { value: 'fichiers', label: 'Por arquivo' },
      { value: 'pages', label: 'Por página' },
    ],
    pagesSummary: (n, r) => `${n} página${n !== 1 ? 's' : ''} no documento final${r ? ` · ${r} retirada${r !== 1 ? 's' : ''}` : ''}`,
    pagesHint: 'Arraste uma miniatura para movê-la, ou use as suas setas.',
    pagesLoading: 'Preparando as miniaturas…',
    pageAlt: (n, nom, p) => `Página ${n} do documento final: página ${p} de ${nom}`,
    pageOrigin: (p) => `p. ${p}`,
    movePrevAria: 'Mover para antes',
    moveNextAria: 'Mover para depois',
    rotateAria: 'Girar um quarto de volta',
    deletePageAria: 'Retirar esta página',
    restoreOverlay: 'Repor',
    mergePagesButton: (n) => `Juntar ${n} página${n !== 1 ? 's' : ''}`,
    filename: 'vellumpdf-juntado.pdf',
    passwordNote: 'Protegido por senha: desbloqueie-o primeiro',
    busyFile: (nom, i, n) => `Arquivo ${i} de ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» exige uma senha de abertura. Desbloqueie-o primeiro com a ferramenta «Desbloquear PDF» e volte a iniciar a junção.`,
    errorConvert: (nom) => `«${nom}» não pôde ser convertido em PDF. Salve-o no formato atual .docx, .xlsx ou .pptx, ou converta-o primeiro em PDF.`,
    errorUnreadable: (nom) => `«${nom}» está ilegível ou danificado. Remova-o da lista ou repare-o com a ferramenta «Reparar um PDF».`,
    moveUpAria: 'Subir',
    moveDownAria: 'Descer',
    removeAria: 'Remover',
    mergeButton: (n) => `Juntar ${n} documentos`,
    addMoreHint: 'Adicione pelo menos um segundo arquivo para iniciar a junção.',
    busyMessage: 'Juntando os seus documentos…',
    errorGeneric: 'Não foi possível juntar estes arquivos. Verifique se cada um abre normalmente.',
    sortField: 'Ordenar',
    bookmarksLabel: 'Um marcador por arquivo',
    bookmarksHint: 'O nome de cada arquivo vira um marcador que leva à sua primeira página.',
    blankOddLabel: 'Página em branco após um documento ímpar',
    blankOddHint: 'Para impressão frente e verso: cada documento começa em uma folha nova.',
    sortOptions: [
      { value: 'manuel', label: 'Manual' },
      { value: 'nom', label: 'Por nome' },
      { value: 'date', label: 'Por data' },
    ],
    addBlank: '+ Página em branco',
    blankLabel: 'Página em branco',
  },
  hi: {
    dropLabelEmpty: 'अपनी फ़ाइलें यहाँ छोड़ें',
    dropLabelMore: 'और फ़ाइलें जोड़ें',
    dropHint: 'PDF, इमेज (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice या Markdown',
    pages: (n) => `${n} पृष्ठ`,
    converting: 'PDF में बदला जा रहा है…',
    convertFailed: 'रूपांतरण संभव नहीं',
    legacyNote: 'पुराना फ़ॉर्मेट: इसे .docx, .xlsx या .pptx के रूप में सहेजें',
    errorLegacy: (nom) => `“${nom}” पुराने Office फ़ॉर्मेट (.doc, .xls या .ppt) में है, जिसे कोई भी ब्राउज़र हू-ब-हू नहीं बदल सकता। उसे Word, Excel, PowerPoint, LibreOffice या Pages में खोलें, .docx, .xlsx या .pptx के रूप में सहेजें, या सीधे PDF के रूप में एक्सपोर्ट करें, फिर नई फ़ाइल यहाँ छोड़ें।`,
    viewLabel: 'दृश्य',
    viewOptions: [
      { value: 'fichiers', label: 'फ़ाइल के अनुसार' },
      { value: 'pages', label: 'पृष्ठ के अनुसार' },
    ],
    pagesSummary: (n, r) => `अंतिम दस्तावेज़ में ${n} पृष्ठ${r ? ` · ${r} हटाए गए` : ''}`,
    pagesHint: 'किसी थंबनेल को खींचकर हिलाएँ, या उसके तीर इस्तेमाल करें।',
    pagesLoading: 'थंबनेल तैयार हो रहे हैं…',
    pageAlt: (n, nom, p) => `अंतिम दस्तावेज़ का पृष्ठ ${n}: ${nom} का पृष्ठ ${p}`,
    pageOrigin: (p) => `पृ. ${p}`,
    movePrevAria: 'पहले ले जाएँ',
    moveNextAria: 'बाद में ले जाएँ',
    rotateAria: 'चौथाई घुमाव करें',
    deletePageAria: 'यह पृष्ठ हटाएँ',
    restoreOverlay: 'वापस लाएँ',
    mergePagesButton: (n) => `${n} पृष्ठ मर्ज करें`,
    filename: 'vellumpdf-merge.pdf',
    passwordNote: 'पासवर्ड से सुरक्षित: पहले इसे अनलॉक करें',
    busyFile: (nom, i, n) => `फ़ाइल ${i} / ${n}: ${nom}`,
    errorPassword: (nom) => `“${nom}” को खोलने के लिए पासवर्ड चाहिए। पहले इसे “PDF अनलॉक करें” टूल से अनलॉक करें, फिर मर्ज दोबारा चलाएँ।`,
    errorConvert: (nom) => `“${nom}” को PDF में नहीं बदला जा सका। उसे नए .docx, .xlsx या .pptx फ़ॉर्मेट में सहेजें, या पहले उसे PDF में बदलें।`,
    errorUnreadable: (nom) => `“${nom}” पढ़ी नहीं जा सकती या क्षतिग्रस्त है। उसे सूची से हटाएँ, या “PDF रिपेयर करें” टूल से ठीक करें।`,
    moveUpAria: 'ऊपर करें',
    moveDownAria: 'नीचे करें',
    removeAria: 'हटाएँ',
    mergeButton: (n) => `${n} दस्तावेज़ मर्ज करें`,
    addMoreHint: 'मर्ज शुरू करने के लिए कम से कम एक दूसरी फ़ाइल जोड़ें।',
    busyMessage: 'आपके दस्तावेज़ मर्ज हो रहे हैं…',
    errorGeneric: 'ये फ़ाइलें मर्ज नहीं की जा सकीं। जाँच लें कि हर फ़ाइल सामान्य रूप से खुलती है।',
    sortField: 'क्रम',
    bookmarksLabel: 'हर फ़ाइल के लिए एक बुकमार्क',
    bookmarksHint: 'हर फ़ाइल का नाम एक बुकमार्क बन जाता है जो उसके पहले पृष्ठ तक ले जाता है।',
    blankOddLabel: 'विषम पृष्ठों वाले दस्तावेज़ के बाद खाली पृष्ठ',
    blankOddHint: 'दोनों तरफ़ प्रिंट के लिए: हर दस्तावेज़ नई शीट पर शुरू होता है।',
    sortOptions: [
      { value: 'manuel', label: 'मैन्युअल' },
      { value: 'nom', label: 'नाम के अनुसार' },
      { value: 'date', label: 'तारीख़ के अनुसार' },
    ],
    addBlank: '+ खाली पृष्ठ',
    blankLabel: 'खाली पृष्ठ',
  },
  ar: {
    dropLabelEmpty: 'أفلت ملفاتك هنا',
    dropLabelMore: 'إضافة ملفات أخرى',
    dropHint: 'PDF وصور (JPG وPNG وWEBP) وWord وExcel وPowerPoint وLibreOffice أو Markdown',
    pages: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    converting: 'جارٍ التحويل إلى PDF…',
    convertFailed: 'تعذّر التحويل',
    legacyNote: 'صيغة قديمة: احفظه بصيغة .docx أو .xlsx أو .pptx',
    errorLegacy: (nom) => `«${nom}» بصيغة Office قديمة (.doc أو .xls أو .ppt) لا يستطيع أي متصفح تحويلها بأمانة. افتحه في Word أو Excel أو PowerPoint أو LibreOffice أو Pages، واحفظه بصيغة .docx أو .xlsx أو .pptx، أو صدّره مباشرة بصيغة PDF، ثم أفلت الملف الجديد.`,
    viewLabel: 'العرض',
    viewOptions: [
      { value: 'fichiers', label: 'حسب الملف' },
      { value: 'pages', label: 'حسب الصفحة' },
    ],
    pagesSummary: (n, r) => `${formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} في المستند النهائي${r ? ` · المحذوف منها: ${r}` : ''}`,
    pagesHint: 'اسحب صورة مصغّرة لنقلها، أو استخدم أسهمها.',
    pagesLoading: 'جارٍ تحضير الصور المصغّرة…',
    pageAlt: (n, nom, p) => `الصفحة ${n} من المستند النهائي: الصفحة ${p} من ${nom}`,
    pageOrigin: (p) => `ص. ${p}`,
    movePrevAria: 'تقديم',
    moveNextAria: 'تأخير',
    rotateAria: 'تدوير ربع دورة',
    deletePageAria: 'حذف هذه الصفحة',
    restoreOverlay: 'استعادة',
    mergePagesButton: (n) => `دمج ${formaAr(n, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}`,
    filename: 'vellumpdf-merge.pdf',
    passwordNote: 'محمي بكلمة مرور: أزل الحماية أولًا',
    busyFile: (nom, i, n) => `الملف ${i} من ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» يتطلب كلمة مرور للفتح. أزل الحماية عنه أولًا بأداة «إزالة كلمة مرور PDF»، ثم أعد تشغيل الدمج.`,
    errorConvert: (nom) => `تعذّر تحويل «${nom}» إلى PDF. احفظه بصيغة .docx أو .xlsx أو .pptx حديثة، أو حوّله أولًا إلى PDF.`,
    errorUnreadable: (nom) => `«${nom}» غير مقروء أو تالف. أزله من القائمة، أو أصلحه بأداة «إصلاح PDF».`,
    moveUpAria: 'تحريك لأعلى',
    moveDownAria: 'تحريك لأسفل',
    removeAria: 'إزالة',
    mergeButton: (n) => `دمج ${formaAr(n, 'مستند واحد', 'مستندين', 'مستندات', 'مستندًا')}`,
    addMoreHint: 'أضف ملفًا ثانيًا على الأقل لبدء الدمج.',
    busyMessage: 'جارٍ دمج مستنداتك…',
    errorGeneric: 'تعذّر دمج هذه الملفات. تأكد من أن كلًّا منها يُفتح بشكل طبيعي.',
    sortField: 'الترتيب',
    bookmarksLabel: 'إشارة مرجعية لكل ملف',
    bookmarksHint: 'يصبح اسم كل ملف إشارة مرجعية تؤدي إلى صفحته الأولى.',
    blankOddLabel: 'صفحة فارغة بعد المستند ذي العدد الفردي من الصفحات',
    blankOddHint: 'للطباعة على الوجهين: يبدأ كل مستند على ورقة جديدة.',
    sortOptions: [
      { value: 'manuel', label: 'يدوي' },
      { value: 'nom', label: 'حسب الاسم' },
      { value: 'date', label: 'حسب التاريخ' },
    ],
    addBlank: '+ صفحة فارغة',
    blankLabel: 'صفحة فارغة',
  },
  th: {
    dropLabelEmpty: 'วางไฟล์ของคุณที่นี่',
    dropLabelMore: 'เพิ่มไฟล์อีก',
    dropHint: 'PDF รูปภาพ (JPG, PNG, WEBP) Word, Excel, PowerPoint, LibreOffice หรือ Markdown',
    pages: (n) => `${n} หน้า`,
    converting: 'กำลังแปลงเป็น PDF…',
    convertFailed: 'แปลงไม่ได้',
    legacyNote: 'รูปแบบเก่า โปรดบันทึกเป็น .docx, .xlsx หรือ .pptx',
    errorLegacy: (nom) => `“${nom}” อยู่ในรูปแบบ Office รุ่นเก่า (.doc, .xls หรือ .ppt) ซึ่งไม่มีเบราว์เซอร์ใดแปลงได้อย่างตรงต้นฉบับ โปรดเปิดใน Word, Excel, PowerPoint, LibreOffice หรือ Pages แล้วบันทึกเป็น .docx, .xlsx หรือ .pptx หรือส่งออกเป็น PDF โดยตรง จากนั้นวางไฟล์ใหม่`,
    viewLabel: 'มุมมอง',
    viewOptions: [
      { value: 'fichiers', label: 'ตามไฟล์' },
      { value: 'pages', label: 'ตามหน้า' },
    ],
    pagesSummary: (n, r) => `${n} หน้าในเอกสารสุดท้าย${r ? ` · นำออก ${r} หน้า` : ''}`,
    pagesHint: 'ลากภาพขนาดย่อเพื่อย้าย หรือใช้ลูกศรของภาพนั้น',
    pagesLoading: 'กำลังเตรียมภาพขนาดย่อ…',
    pageAlt: (n, nom, p) => `หน้า ${n} ของเอกสารสุดท้าย: หน้า ${p} ของ ${nom}`,
    pageOrigin: (p) => `น. ${p}`,
    movePrevAria: 'ย้ายไปก่อนหน้า',
    moveNextAria: 'ย้ายไปหลังจากนี้',
    rotateAria: 'หมุนหนึ่งในสี่รอบ',
    deletePageAria: 'นำหน้านี้ออก',
    restoreOverlay: 'ใส่กลับ',
    mergePagesButton: (n) => `รวม ${n} หน้า`,
    filename: 'vellumpdf-fusion.pdf',
    passwordNote: 'ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อน',
    busyFile: (nom, i, n) => `ไฟล์ที่ ${i} จาก ${n}: ${nom}`,
    errorPassword: (nom) => `“${nom}” ต้องใช้รหัสผ่านสำหรับเปิดไฟล์ โปรดปลดล็อกก่อนด้วยเครื่องมือ “ปลดล็อก PDF” แล้วเริ่มการรวมใหม่`,
    errorConvert: (nom) => `แปลง “${nom}” เป็น PDF ไม่ได้ โปรดบันทึกเป็นรูปแบบ .docx, .xlsx หรือ .pptx รุ่นใหม่ หรือแปลงเป็น PDF ก่อน`,
    errorUnreadable: (nom) => `อ่าน “${nom}” ไม่ได้หรือไฟล์เสียหาย โปรดนำออกจากรายการ หรือซ่อมแซมด้วยเครื่องมือ “ซ่อมแซม PDF”`,
    moveUpAria: 'เลื่อนขึ้น',
    moveDownAria: 'เลื่อนลง',
    removeAria: 'นำออก',
    mergeButton: (n) => `รวม ${n} เอกสาร`,
    addMoreHint: 'เพิ่มไฟล์ที่สองอย่างน้อยหนึ่งไฟล์เพื่อเริ่มการรวม',
    busyMessage: 'กำลังรวมเอกสารของคุณ…',
    errorGeneric: 'รวมไฟล์เหล่านี้ไม่ได้ โปรดตรวจสอบว่าแต่ละไฟล์เปิดได้ตามปกติ',
    sortField: 'เรียงลำดับ',
    bookmarksLabel: 'หนึ่งบุ๊กมาร์กต่อหนึ่งไฟล์',
    bookmarksHint: 'ชื่อของแต่ละไฟล์กลายเป็นบุ๊กมาร์กที่ไปยังหน้าแรกของไฟล์นั้น',
    blankOddLabel: 'หน้าว่างหลังเอกสารที่มีจำนวนหน้าคี่',
    blankOddHint: 'สำหรับการพิมพ์สองหน้า ทุกเอกสารจะเริ่มบนกระดาษแผ่นใหม่',
    sortOptions: [
      { value: 'manuel', label: 'ด้วยตนเอง' },
      { value: 'nom', label: 'ตามชื่อ' },
      { value: 'date', label: 'ตามวันที่' },
    ],
    addBlank: '+ หน้าว่าง',
    blankLabel: 'หน้าว่าง',
  },
  ja: {
    dropLabelEmpty: 'ここにファイルをドロップ',
    dropLabelMore: 'ファイルを追加',
    dropHint: 'PDF、画像（JPG、PNG、WEBP）、Word、Excel、PowerPoint、LibreOffice、Markdown',
    pages: (n) => `${n}ページ`,
    converting: 'PDFに変換しています…',
    convertFailed: '変換できません',
    legacyNote: '旧形式です。.docx、.xlsx、.pptxで保存し直してください',
    errorLegacy: (nom) => `「${nom}」は、Officeの旧形式（.doc、.xls、.ppt）です。この形式は、どのブラウザーでも忠実に変換できません。Word、Excel、PowerPoint、LibreOffice、Pagesで開いて.docx、.xlsx、.pptxで保存し直すか、直接PDFとして書き出してから、新しいファイルをドロップしてください。`,
    viewLabel: '表示',
    viewOptions: [
      { value: 'fichiers', label: 'ファイルごと' },
      { value: 'pages', label: 'ページごと' },
    ],
    pagesSummary: (n, r) => `完成するドキュメント：${n}ページ${r ? `（うち${r}ページを除外）` : ''}`,
    pagesHint: 'サムネイルをドラッグして移動するか、矢印を使ってください。',
    pagesLoading: 'サムネイルを準備しています…',
    pageAlt: (n, nom, p) => `完成するドキュメントの${n}ページ目：${nom}の${p}ページ`,
    pageOrigin: (p) => `${p}ページ`,
    movePrevAria: '前へ移動',
    moveNextAria: '後ろへ移動',
    rotateAria: '90度回転',
    deletePageAria: 'このページを除外',
    restoreOverlay: '戻す',
    mergePagesButton: (n) => `${n}ページを結合`,
    filename: 'vellumpdf-merged.pdf',
    passwordNote: 'パスワードで保護されています。先にロックを解除してください',
    busyFile: (nom, i, n) => `${n}件中${i}件目のファイル：${nom}`,
    errorPassword: (nom) => `「${nom}」を開くにはパスワードが必要です。先に「PDFのロックを解除」ツールで解除してから、もう一度結合を始めてください。`,
    errorConvert: (nom) => `「${nom}」をPDFに変換できませんでした。現行の形式（.docx、.xlsx、.pptx）で保存し直すか、先にPDFに変換してください。`,
    errorUnreadable: (nom) => `「${nom}」は読み取れないか、破損しています。一覧から削除するか、「破損したPDFを修復」ツールで修復してください。`,
    moveUpAria: '上へ移動',
    moveDownAria: '下へ移動',
    removeAria: '削除',
    mergeButton: (n) => `${n}件のドキュメントを結合`,
    addMoreHint: '結合を始めるには、少なくとももう1つファイルを追加してください。',
    busyMessage: 'ドキュメントを結合しています…',
    errorGeneric: 'これらのファイルを結合できませんでした。それぞれが通常どおり開けるかどうかご確認ください。',
    sortField: '並べ替え',
    bookmarksLabel: 'ファイルごとに1つのしおり',
    bookmarksHint: '各ファイルの名前が、そのファイルの最初のページに移動するしおりになります。',
    blankOddLabel: '奇数ページのドキュメントの後に白紙ページを入れる',
    blankOddHint: '両面印刷用：各ドキュメントが、新しい用紙から始まります。',
    sortOptions: [
      { value: 'manuel', label: '手動' },
      { value: 'nom', label: '名前順' },
      { value: 'date', label: '日付順' },
    ],
    addBlank: '+ 白紙ページ',
    blankLabel: '白紙ページ',
  },
  uk: {
    dropLabelEmpty: 'Перетягніть сюди Ваші файли',
    dropLabelMore: 'Додати ще файли',
    dropHint: 'PDF, зображення (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice чи Markdown',
    pages: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    converting: 'конвертація в PDF…',
    convertFailed: 'конвертація неможлива',
    legacyNote: 'старий формат: збережіть у .docx, .xlsx або .pptx',
    errorLegacy: (nom) => `«${nom}» має старий формат Office (.doc, .xls чи .ppt), який жоден браузер не вміє вірно конвертувати. Відкрийте його у Word, Excel, PowerPoint, LibreOffice чи Pages, збережіть у .docx, .xlsx або .pptx чи експортуйте безпосередньо в PDF, а потім перетягніть новий файл.`,
    viewLabel: 'Вигляд',
    viewOptions: [
      { value: 'fichiers', label: 'За файлами' },
      { value: 'pages', label: 'За сторінками' },
    ],
    pagesSummary: (n, r) => `У підсумковому документі сторінок: ${n}${r ? ` · прибрано: ${r}` : ''}`,
    pagesHint: 'Перетягніть мініатюру, щоб її перемістити, або скористайтеся її стрілками.',
    pagesLoading: 'Підготовка мініатюр…',
    pageAlt: (n, nom, p) => `Сторінка ${n} підсумкового документа: сторінка ${p} із ${nom}`,
    pageOrigin: (p) => `с. ${p}`,
    movePrevAria: 'Перемістити раніше',
    moveNextAria: 'Перемістити пізніше',
    rotateAria: 'Повернути на чверть оберту',
    deletePageAria: 'Прибрати цю сторінку',
    restoreOverlay: 'Повернути',
    mergePagesButton: (n) => `Обʼєднати ${n} ${formaUk(n, 'сторінку', 'сторінки', 'сторінок')}`,
    filename: 'vellumpdf-obiednano.pdf',
    passwordNote: 'Захищено паролем: спершу зніміть захист',
    busyFile: (nom, i, n) => `Файл ${i} із ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» вимагає пароль для відкриття. Спершу зніміть захист інструментом «Зняти пароль із PDF» і знову запустіть обʼєднання.`,
    errorConvert: (nom) => `«${nom}» не вдалося конвертувати в PDF. Збережіть його в поточному форматі .docx, .xlsx або .pptx чи спершу конвертуйте в PDF.`,
    errorUnreadable: (nom) => `«${nom}» нечитабельний або пошкоджений. Видаліть його зі списку або відновіть інструментом «Відновити PDF».`,
    moveUpAria: 'Вгору',
    moveDownAria: 'Вниз',
    removeAria: 'Видалити',
    mergeButton: (n) => `Обʼєднати ${n} ${formaUk(n, 'документ', 'документи', 'документів')}`,
    addMoreHint: 'Додайте принаймні другий файл, щоб почати обʼєднання.',
    busyMessage: 'Обʼєднання Ваших документів…',
    errorGeneric: 'Не вдалося обʼєднати ці файли. Перевірте, чи кожен нормально відкривається.',
    sortField: 'Впорядкувати',
    bookmarksLabel: 'Одна закладка на файл',
    bookmarksHint: 'Назва кожного файлу стає закладкою, що веде на його першу сторінку.',
    blankOddLabel: 'Порожня сторінка після непарного документа',
    blankOddHint: 'Для двостороннього друку: кожен документ починається на новому аркуші.',
    sortOptions: [
      { value: 'manuel', label: 'Вручну' },
      { value: 'nom', label: 'За назвою' },
      { value: 'date', label: 'За датою' },
    ],
    addBlank: '+ Порожня сторінка',
    blankLabel: 'Порожня сторінка',
  },
  ko: {
    dropLabelEmpty: '파일을 여기에 놓으세요',
    dropLabelMore: '파일 더 추가',
    dropHint: 'PDF, 이미지(JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice 또는 Markdown',
    pages: (n) => `${n}페이지`,
    converting: 'PDF로 변환하는 중…',
    convertFailed: '변환할 수 없음',
    legacyNote: '구형 형식입니다. .docx, .xlsx 또는 .pptx로 저장하세요',
    errorLegacy: (nom) => `「${nom}」은(는) 구형 Office 형식(.doc, .xls 또는 .ppt)이며, 어떤 브라우저도 이를 충실하게 변환하지 못합니다. Word, Excel, PowerPoint, LibreOffice 또는 Pages에서 열어 .docx, .xlsx 또는 .pptx로 저장하거나 PDF로 바로 내보낸 다음, 새 파일을 놓아 주세요.`,
    viewLabel: '보기 방식',
    viewOptions: [
      { value: 'fichiers', label: '파일별' },
      { value: 'pages', label: '페이지별' },
    ],
    pagesSummary: (n, r) => `최종 문서 ${n}페이지${r ? ` · ${r}페이지 제외` : ''}`,
    pagesHint: '축소판을 끌어 이동하거나 화살표 버튼을 사용하세요.',
    pagesLoading: '축소판을 준비하는 중…',
    pageAlt: (n, nom, p) => `최종 문서의 ${n}페이지: ${nom}의 ${p}페이지`,
    pageOrigin: (p) => `${p}쪽`,
    movePrevAria: '앞으로 이동',
    moveNextAria: '뒤로 이동',
    rotateAria: '90도 회전',
    deletePageAria: '이 페이지 제외',
    restoreOverlay: '되돌리기',
    mergePagesButton: (n) => `${n}페이지 병합`,
    filename: 'vellumpdf-merged.pdf',
    passwordNote: '비밀번호로 보호됨: 먼저 잠금을 해제하세요',
    busyFile: (nom, i, n) => `파일 ${n}개 중 ${i}번째: ${nom}`,
    errorPassword: (nom) => `「${nom}」은(는) 열기 비밀번호가 필요합니다. 먼저 「PDF 잠금 해제」 도구로 잠금을 해제한 다음 병합을 다시 시작하세요.`,
    errorConvert: (nom) => `「${nom}」을(를) PDF로 변환할 수 없습니다. 현재 형식인 .docx, .xlsx 또는 .pptx로 저장하거나 먼저 PDF로 변환해 주세요.`,
    errorUnreadable: (nom) => `「${nom}」을(를) 읽을 수 없거나 손상되었습니다. 목록에서 제거하거나 「PDF 복구」 도구로 복구해 주세요.`,
    moveUpAria: '위로 이동',
    moveDownAria: '아래로 이동',
    removeAria: '제거',
    mergeButton: (n) => `문서 ${n}개 병합`,
    addMoreHint: '병합을 시작하려면 두 번째 파일을 하나 이상 추가하세요.',
    busyMessage: '문서를 병합하는 중…',
    errorGeneric: '이 파일들을 병합할 수 없습니다. 각 파일이 정상적으로 열리는지 확인해 주세요.',
    sortField: '정렬',
    bookmarksLabel: '파일마다 책갈피 하나',
    bookmarksHint: '각 파일의 이름이 첫 페이지로 이동하는 책갈피가 됩니다.',
    blankOddLabel: '홀수 페이지 문서 뒤에 빈 페이지 추가',
    blankOddHint: '양면 인쇄용입니다: 각 문서가 새 용지에서 시작됩니다.',
    sortOptions: [
      { value: 'manuel', label: '직접 정렬' },
      { value: 'nom', label: '이름순' },
      { value: 'date', label: '날짜순' },
    ],
    addBlank: '+ 빈 페이지',
    blankLabel: '빈 페이지',
  },
  ru: {
    dropLabelEmpty: 'Перетащите сюда ваши файлы',
    dropLabelMore: 'Добавить ещё файлы',
    dropHint: 'PDF, изображения (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice или Markdown',
    pages: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    converting: 'преобразование в PDF…',
    convertFailed: 'преобразование невозможно',
    legacyNote: 'старый формат: сохраните его как .docx, .xlsx или .pptx',
    errorLegacy: (nom) => `«${nom}» имеет старый формат Office (.doc, .xls или .ppt), который ни один браузер не умеет точно преобразовывать. Откройте его в Word, Excel, PowerPoint, LibreOffice или Pages, сохраните как .docx, .xlsx или .pptx либо сразу экспортируйте в PDF, а затем загрузите новый файл.`,
    viewLabel: 'Отображение',
    viewOptions: [
      { value: 'fichiers', label: 'По файлам' },
      { value: 'pages', label: 'По страницам' },
    ],
    pagesSummary: (n, r) => `Страниц в итоговом документе: ${n}${r ? ` · убрано: ${r}` : ''}`,
    pagesHint: 'Перетащите миниатюру, чтобы переместить её, или используйте её стрелки.',
    pagesLoading: 'Подготовка миниатюр…',
    pageAlt: (n, nom, p) => `Страница ${n} итогового документа: страница ${p} из «${nom}»`,
    pageOrigin: (p) => `с. ${p}`,
    movePrevAria: 'Переместить вперёд',
    moveNextAria: 'Переместить назад',
    rotateAria: 'Повернуть на четверть оборота',
    deletePageAria: 'Убрать эту страницу',
    restoreOverlay: 'Вернуть',
    mergePagesButton: (n) => `Объединить ${n} ${formaRu(n, 'страницу', 'страницы', 'страниц')}`,
    filename: 'vellumpdf-obedinenie.pdf',
    passwordNote: 'Защищён паролем: сначала снимите защиту',
    busyFile: (nom, i, n) => `Файл ${i} из ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» требует пароль на открытие. Сначала снимите защиту инструментом «Снять пароль с PDF», затем повторите объединение.`,
    errorConvert: (nom) => `Не удалось преобразовать «${nom}» в PDF. Сохраните его в современном формате .docx, .xlsx или .pptx либо сначала преобразуйте в PDF.`,
    errorUnreadable: (nom) => `«${nom}» нечитаем или повреждён. Уберите его из списка или восстановите инструментом «Восстановить PDF».`,
    moveUpAria: 'Поднять',
    moveDownAria: 'Опустить',
    removeAria: 'Убрать',
    mergeButton: (n) => `Объединить ${n} ${formaRu(n, 'документ', 'документа', 'документов')}`,
    addMoreHint: 'Добавьте хотя бы второй файл, чтобы запустить объединение.',
    busyMessage: 'Объединение ваших документов…',
    errorGeneric: 'Не удалось объединить эти файлы. Убедитесь, что каждый из них открывается нормально.',
    sortField: 'Сортировка',
    bookmarksLabel: 'Одна закладка на файл',
    bookmarksHint: 'Имя каждого файла становится закладкой, ведущей на его первую страницу.',
    blankOddLabel: 'Пустая страница после документа с нечётным числом страниц',
    blankOddHint: 'Для двусторонней печати: каждый документ начинается с нового листа.',
    sortOptions: [
      { value: 'manuel', label: 'Вручную' },
      { value: 'nom', label: 'По имени' },
      { value: 'date', label: 'По дате' },
    ],
    addBlank: '+ Пустая страница',
    blankLabel: 'Пустая страница',
  },
  zh: {
    dropLabelEmpty: '请把您的文件放到这里',
    dropLabelMore: '添加更多文件',
    dropHint: 'PDF、图片（JPG、PNG、WEBP）、Word、Excel、PowerPoint、LibreOffice 或 Markdown',
    pages: (n) => `${n} 页`,
    converting: '正在转换为 PDF…',
    convertFailed: '无法转换',
    legacyNote: '旧格式：请另存为 .docx、.xlsx 或 .pptx',
    errorLegacy: (nom) => `“${nom}”使用的是旧版 Office 格式（.doc、.xls 或 .ppt），任何浏览器都无法忠实地转换它。请在 Word、Excel、PowerPoint、LibreOffice 或 Pages 中打开它，另存为 .docx、.xlsx 或 .pptx，或直接导出为 PDF，然后再放入新文件。`,
    viewLabel: '显示方式',
    viewOptions: [
      { value: 'fichiers', label: '按文件' },
      { value: 'pages', label: '按页面' },
    ],
    pagesSummary: (n, r) => `最终文档共 ${n} 页${r ? ` · 已移除 ${r} 页` : ''}`,
    pagesHint: '拖动缩略图可移动它，也可以使用它的箭头。',
    pagesLoading: '正在准备缩略图…',
    pageAlt: (n, nom, p) => `最终文档的第 ${n} 页：${nom} 的第 ${p} 页`,
    pageOrigin: (p) => `第 ${p} 页`,
    movePrevAria: '前移',
    moveNextAria: '后移',
    rotateAria: '旋转四分之一圈',
    deletePageAria: '移除此页',
    restoreOverlay: '恢复',
    mergePagesButton: (n) => `合并 ${n} 页`,
    filename: 'vellumpdf-fusion.pdf',
    passwordNote: '受密码保护：请先解除密码',
    busyFile: (nom, i, n) => `第 ${i} 个文件，共 ${n} 个：${nom}`,
    errorPassword: (nom) => `“${nom}”需要打开密码。请先用“解除 PDF 密码”工具将其解除，然后重新开始合并。`,
    errorConvert: (nom) => `“${nom}”无法转换为 PDF。请把它另存为较新的 .docx、.xlsx 或 .pptx 格式，或先将其转换为 PDF。`,
    errorUnreadable: (nom) => `“${nom}”无法读取或已损坏。请将其从列表中移除，或用“修复 PDF”工具修复它。`,
    moveUpAria: '上移',
    moveDownAria: '下移',
    removeAria: '移除',
    mergeButton: (n) => `合并 ${n} 个文档`,
    addMoreHint: '请至少再添加第二个文件，才能开始合并。',
    busyMessage: '正在合并您的文档…',
    errorGeneric: '无法合并这些文件。请确认每个文件都能正常打开。',
    sortField: '排序',
    bookmarksLabel: '每个文件一个书签',
    bookmarksHint: '每个文件的名称会变成一个书签，指向它的第一页。',
    blankOddLabel: '单数页文档之后插入空白页',
    blankOddHint: '用于双面打印：让每个文档都从新的一张纸开始。',
    sortOptions: [
      { value: 'manuel', label: '手动' },
      { value: 'nom', label: '按名称' },
      { value: 'date', label: '按日期' },
    ],
    addBlank: '+ 空白页',
    blankLabel: '空白页',
  },
  pl: {
    dropLabelEmpty: 'Upuść tutaj swoje pliki',
    dropLabelMore: 'Dodaj więcej plików',
    dropHint: 'PDF, obrazy (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice lub Markdown',
    pages: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    converting: 'konwertowanie na PDF…',
    convertFailed: 'konwersja niemożliwa',
    legacyNote: 'stary format: zapisz go jako .docx, .xlsx lub .pptx',
    errorLegacy: (nom) => `„${nom}” jest w starym formacie Office (.doc, .xls lub .ppt), którego żadna przeglądarka nie potrafi wiernie przekonwertować. Otwórz go w Word, Excel, PowerPoint, LibreOffice lub Pages, zapisz jako .docx, .xlsx lub .pptx, albo wyeksportuj bezpośrednio do PDF, a następnie upuść nowy plik.`,
    viewLabel: 'Widok',
    viewOptions: [
      { value: 'fichiers', label: 'Według pliku' },
      { value: 'pages', label: 'Według strony' },
    ],
    pagesSummary: (n, r) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'} w dokumencie końcowym${r ? ` · usunięto ${r} ${r === 1 ? 'stronę' : r % 10 >= 2 && r % 10 <= 4 && !(r % 100 >= 12 && r % 100 <= 14) ? 'strony' : 'stron'}` : ''}`,
    pagesHint: 'Przeciągnij miniaturę, aby ją przenieść, albo użyj strzałek.',
    pagesLoading: 'Przygotowywanie miniatur…',
    pageAlt: (n, nom, p) => `Strona ${n} dokumentu końcowego: strona ${p} z ${nom}`,
    pageOrigin: (p) => `s. ${p}`,
    movePrevAria: 'Przenieś wcześniej',
    moveNextAria: 'Przenieś później',
    rotateAria: 'Obróć o ćwierć obrotu',
    deletePageAria: 'Usuń tę stronę',
    restoreOverlay: 'Przywróć',
    mergePagesButton: (n) => `Połącz ${n} ${n === 1 ? 'stronę' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    filename: 'vellumpdf-polaczone.pdf',
    passwordNote: 'Zabezpieczony hasłem: najpierw go odblokuj',
    busyFile: (nom, i, n) => `Plik ${i} z ${n}: ${nom}`,
    errorPassword: (nom) => `„${nom}” wymaga hasła otwarcia. Najpierw odblokuj go narzędziem „Odblokuj plik PDF”, a następnie ponownie uruchom łączenie.`,
    errorConvert: (nom) => `Nie udało się przekonwertować „${nom}” na PDF. Zapisz go w nowszym formacie .docx, .xlsx lub .pptx, albo najpierw przekonwertuj go na PDF.`,
    errorUnreadable: (nom) => `„${nom}” jest nieczytelny lub uszkodzony. Usuń go z listy albo napraw go narzędziem „Napraw plik PDF”.`,
    moveUpAria: 'Przenieś w górę',
    moveDownAria: 'Przenieś w dół',
    removeAria: 'Usuń',
    mergeButton: (n) => `Połącz ${n} ${n === 1 ? 'dokument' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dokumenty' : 'dokumentów'}`,
    addMoreHint: 'Dodaj co najmniej jeden drugi plik, aby rozpocząć łączenie.',
    busyMessage: 'Łączenie Twoich dokumentów…',
    errorGeneric: 'Nie można połączyć tych plików. Sprawdź, czy każdy z nich otwiera się normalnie.',
    sortField: 'Sortuj',
    bookmarksLabel: 'Jedna zakładka na plik',
    bookmarksHint: 'Nazwa każdego pliku staje się zakładką prowadzącą do jego pierwszej strony.',
    blankOddLabel: 'Pusta strona po dokumencie z nieparzystą liczbą stron',
    blankOddHint: 'Do druku dwustronnego: każdy dokument zaczyna się na nowej kartce.',
    sortOptions: [
      { value: 'manuel', label: 'Ręcznie' },
      { value: 'nom', label: 'Według nazwy' },
      { value: 'date', label: 'Według daty' },
    ],
    addBlank: '+ Pusta strona',
    blankLabel: 'Pusta strona',
  },
  tr: {
    dropLabelEmpty: 'Dosyalarınızı buraya bırakın',
    dropLabelMore: 'Daha fazla dosya ekleyin',
    dropHint: 'PDF, görsel (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice veya Markdown',
    pages: (n) => `${n} sayfa`,
    converting: 'PDF’e dönüştürülüyor…',
    convertFailed: 'dönüştürme başarısız',
    legacyNote: 'eski format: .docx, .xlsx veya .pptx olarak kaydedin',
    errorLegacy: (nom) => `“${nom}” hiçbir tarayıcının sadık biçimde dönüştüremediği eski bir Office formatındadır (.doc, .xls veya .ppt). Dosyayı Word, Excel, PowerPoint, LibreOffice veya Pages’te açın, .docx, .xlsx veya .pptx olarak kaydedin ya da doğrudan PDF olarak dışa aktarın, sonra yeni dosyayı bırakın.`,
    viewLabel: 'Görünüm',
    viewOptions: [
      { value: 'fichiers', label: 'Dosyaya göre' },
      { value: 'pages', label: 'Sayfaya göre' },
    ],
    pagesSummary: (n, r) => `Son belgede ${n} sayfa${r ? ` · ${r} kaldırıldı` : ''}`,
    pagesHint: 'Bir küçük resmi taşımak için sürükleyin veya oklarını kullanın.',
    pagesLoading: 'Küçük resimler hazırlanıyor…',
    pageAlt: (n, nom, p) => `Son belgenin ${n}. sayfası: ${nom} dosyasının ${p}. sayfası`,
    pageOrigin: (p) => `s. ${p}`,
    movePrevAria: 'Öne taşı',
    moveNextAria: 'Arkaya taşı',
    rotateAria: 'Çeyrek tur döndür',
    deletePageAria: 'Bu sayfayı kaldır',
    restoreOverlay: 'Geri koy',
    mergePagesButton: (n) => `${n} sayfayı birleştir`,
    filename: 'vellumpdf-birlestirme.pdf',
    passwordNote: 'Şifre korumalı: önce kilidini açın',
    busyFile: (nom, i, n) => `Dosya ${i}/${n}: ${nom}`,
    errorPassword: (nom) => `“${nom}” bir açma şifresi istiyor. Önce “PDF Kilidini Aç” aracıyla kilidini açın, sonra birleştirmeyi yeniden başlatın.`,
    errorConvert: (nom) => `“${nom}” PDF’e dönüştürülemedi. Dosyayı güncel .docx, .xlsx veya .pptx formatında kaydedin ya da önce PDF’e dönüştürün.`,
    errorUnreadable: (nom) => `“${nom}” okunamıyor veya hasarlı. Dosyayı listeden kaldırın ya da “PDF Onar” aracıyla onarın.`,
    moveUpAria: 'Yukarı taşı',
    moveDownAria: 'Aşağı taşı',
    removeAria: 'Kaldır',
    mergeButton: (n) => `${n} belgeyi birleştir`,
    addMoreHint: 'Birleştirmeyi başlatmak için en az bir ikinci dosya ekleyin.',
    busyMessage: 'Belgeleriniz birleştiriliyor…',
    errorGeneric: 'Bu dosyalar birleştirilemiyor. Her birinin normal şekilde açıldığını kontrol edin.',
    sortField: 'Sırala',
    bookmarksLabel: 'Dosya başına bir yer imi',
    bookmarksHint: 'Her dosyanın adı, ilk sayfasına götüren bir yer imi olur.',
    blankOddLabel: 'Tek sayfalı belgeden sonra boş sayfa',
    blankOddHint: 'Çift taraflı yazdırma için: her belge yeni bir yaprakla başlar.',
    sortOptions: [
      { value: 'manuel', label: 'Elle' },
      { value: 'nom', label: 'Ada göre' },
      { value: 'date', label: 'Tarihe göre' },
    ],
    addBlank: '+ Boş sayfa',
    blankLabel: 'Boş sayfa',
  },
  id: {
    dropLabelEmpty: 'Letakkan berkas Anda di sini',
    dropLabelMore: 'Tambahkan berkas lagi',
    dropHint: 'PDF, gambar (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice, atau Markdown',
    pages: (n) => `${n} halaman`,
    converting: 'mengonversi menjadi PDF…',
    convertFailed: 'konversi tidak memungkinkan',
    legacyNote: 'format lama: simpan sebagai .docx, .xlsx, atau .pptx',
    errorLegacy: (nom) => `«${nom}» berformat lama Office (.doc, .xls, atau .ppt), yang tidak dapat dikonversi dengan setia oleh peramban mana pun. Buka di Word, Excel, PowerPoint, LibreOffice, atau Pages, simpan sebagai .docx, .xlsx, atau .pptx, atau ekspor langsung sebagai PDF, lalu unggah berkas barunya.`,
    viewLabel: 'Tampilan',
    viewOptions: [
      { value: 'fichiers', label: 'Per berkas' },
      { value: 'pages', label: 'Per halaman' },
    ],
    pagesSummary: (n, r) => `${n} halaman dalam dokumen akhir${r ? ` · ${r} dihapus` : ''}`,
    pagesHint: 'Seret miniatur untuk memindahkannya, atau gunakan panahnya.',
    pagesLoading: 'Menyiapkan miniatur…',
    pageAlt: (n, nom, p) => `Halaman ${n} dari dokumen akhir: halaman ${p} dari ${nom}`,
    pageOrigin: (p) => `hal. ${p}`,
    movePrevAria: 'Pindahkan ke sebelum',
    moveNextAria: 'Pindahkan ke sesudah',
    rotateAria: 'Putar seperempat putaran',
    deletePageAria: 'Hapus halaman ini',
    restoreOverlay: 'Pulihkan',
    mergePagesButton: (n) => `Gabungkan ${n} halaman`,
    filename: 'vellumpdf-gabungan.pdf',
    passwordNote: 'Dilindungi kata sandi: buka kuncinya terlebih dahulu',
    busyFile: (nom, i, n) => `Berkas ${i} dari ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» memerlukan kata sandi pembuka. Buka kuncinya terlebih dahulu dengan alat «Buka Kunci PDF» lalu mulai lagi penggabungan.`,
    errorConvert: (nom) => `«${nom}» tidak dapat dikonversi menjadi PDF. Simpan dalam format saat ini .docx, .xlsx, atau .pptx, atau konversi terlebih dahulu menjadi PDF.`,
    errorUnreadable: (nom) => `«${nom}» tidak dapat dibaca atau rusak. Hapus dari daftar atau perbaiki dengan alat «Perbaiki PDF».`,
    moveUpAria: 'Naikkan',
    moveDownAria: 'Turunkan',
    removeAria: 'Hapus',
    mergeButton: (n) => `Gabungkan ${n} dokumen`,
    addMoreHint: 'Tambahkan setidaknya satu berkas kedua untuk memulai penggabungan.',
    busyMessage: 'Menggabungkan dokumen Anda…',
    errorGeneric: 'Berkas ini tidak dapat digabungkan. Periksa apakah masing-masing terbuka secara normal.',
    sortField: 'Urutkan',
    bookmarksLabel: 'Satu markah per berkas',
    bookmarksHint: 'Nama setiap berkas menjadi markah yang mengarah ke halaman pertamanya.',
    blankOddLabel: 'Halaman kosong setelah dokumen ganjil',
    blankOddHint: 'Untuk pencetakan bolak-balik: setiap dokumen dimulai pada lembar baru.',
    sortOptions: [
      { value: 'manuel', label: 'Manual' },
      { value: 'nom', label: 'Berdasarkan nama' },
      { value: 'date', label: 'Berdasarkan tanggal' },
    ],
    addBlank: '+ Halaman kosong',
    blankLabel: 'Halaman kosong',
  },
  nl: {
    dropLabelEmpty: 'Sleep uw bestanden hierheen',
    dropLabelMore: 'Meer bestanden toevoegen',
    dropHint: 'PDF, afbeeldingen (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice of Markdown',
    pages: (n) => `${n} pagina${n !== 1 ? '’s' : ''}`,
    converting: 'omzetten naar PDF…',
    convertFailed: 'omzetten niet mogelijk',
    legacyNote: 'oud formaat: sla het op als .docx, .xlsx of .pptx',
    errorLegacy: (nom) => `„${nom}” staat in een oud Office-formaat (.doc, .xls of .ppt) dat geen enkele browser getrouw kan omzetten. Open het in Word, Excel, PowerPoint, LibreOffice of Pages, sla het op als .docx, .xlsx of .pptx, of exporteer het rechtstreeks naar PDF, en sleep dan het nieuwe bestand hierheen.`,
    viewLabel: 'Weergave',
    viewOptions: [
      { value: 'fichiers', label: 'Per bestand' },
      { value: 'pages', label: 'Per pagina' },
    ],
    pagesSummary: (n, r) => `${n} pagina${n !== 1 ? '’s' : ''} in het uiteindelijke document${r ? ` · ${r} verwijderd` : ''}`,
    pagesHint: 'Sleep een miniatuur om ze te verplaatsen, of gebruik de pijltjes.',
    pagesLoading: 'Miniaturen voorbereiden…',
    pageAlt: (n, nom, p) => `Pagina ${n} van het uiteindelijke document: pagina ${p} van ${nom}`,
    pageOrigin: (p) => `p. ${p}`,
    movePrevAria: 'Naar voren verplaatsen',
    moveNextAria: 'Naar achteren verplaatsen',
    rotateAria: 'Een kwartslag draaien',
    deletePageAria: 'Deze pagina verwijderen',
    restoreOverlay: 'Terugzetten',
    mergePagesButton: (n) => `${n} pagina${n !== 1 ? '’s' : ''} samenvoegen`,
    filename: 'vellumpdf-samengevoegd.pdf',
    passwordNote: 'Beveiligd met wachtwoord: eerst ontgrendelen',
    busyFile: (nom, i, n) => `Bestand ${i} van ${n}: ${nom}`,
    errorPassword: (nom) => `„${nom}” vraagt om een wachtwoord om te openen. Ontgrendel het eerst met de tool „PDF ontgrendelen” en start het samenvoegen opnieuw.`,
    errorConvert: (nom) => `„${nom}” kon niet naar PDF worden omgezet. Sla het op in het huidige .docx-, .xlsx- of .pptx-formaat, of zet het eerst zelf om naar PDF.`,
    errorUnreadable: (nom) => `„${nom}” is onleesbaar of beschadigd. Verwijder het uit de lijst, of herstel het met de tool „PDF herstellen”.`,
    moveUpAria: 'Omhoog verplaatsen',
    moveDownAria: 'Omlaag verplaatsen',
    removeAria: 'Verwijderen',
    mergeButton: (n) => `${n} documenten samenvoegen`,
    addMoreHint: 'Voeg minstens een tweede bestand toe om het samenvoegen te starten.',
    busyMessage: 'Uw documenten worden samengevoegd…',
    errorGeneric: 'Deze bestanden kunnen niet worden samengevoegd. Controleer of elk bestand normaal opent.',
    sortField: 'Sorteren',
    bookmarksLabel: 'Eén bladwijzer per bestand',
    bookmarksHint: 'De naam van elk bestand wordt een bladwijzer die naar de eerste pagina ervan leidt.',
    blankOddLabel: 'Lege pagina na een document met een oneven aantal pagina’s',
    blankOddHint: 'Voor dubbelzijdig afdrukken: elk document begint op een nieuw vel.',
    sortOptions: [
      { value: 'manuel', label: 'Handmatig' },
      { value: 'nom', label: 'Op naam' },
      { value: 'date', label: 'Op datum' },
    ],
    addBlank: '+ Lege pagina',
    blankLabel: 'Lege pagina',
  },
  vi: {
    dropLabelEmpty: 'Thả tệp của bạn vào đây',
    dropLabelMore: 'Thêm tệp khác',
    dropHint: 'PDF, hình ảnh (JPG, PNG, WEBP), Word, Excel, PowerPoint, LibreOffice hoặc Markdown',
    pages: (n) => `${n} trang`,
    converting: 'đang chuyển đổi sang PDF…',
    convertFailed: 'không thể chuyển đổi',
    legacyNote: 'định dạng cũ: hãy lưu lại dưới dạng .docx, .xlsx hoặc .pptx',
    errorLegacy: (nom) => `«${nom}» đang ở định dạng Office cũ (.doc, .xls hoặc .ppt) mà không trình duyệt nào chuyển đổi chính xác được. Hãy mở tệp này trong Word, Excel, PowerPoint, LibreOffice hoặc Pages, lưu lại dưới dạng .docx, .xlsx hoặc .pptx, hoặc xuất trực tiếp sang PDF, rồi thả tệp mới vào đây.`,
    viewLabel: 'Chế độ xem',
    viewOptions: [
      { value: 'fichiers', label: 'Theo tệp' },
      { value: 'pages', label: 'Theo trang' },
    ],
    pagesSummary: (n, r) => `${n} trang trong tài liệu cuối cùng${r ? ` · đã xóa ${r} trang` : ''}`,
    pagesHint: 'Kéo một hình thu nhỏ để di chuyển, hoặc dùng các mũi tên của nó.',
    pagesLoading: 'Đang chuẩn bị hình thu nhỏ…',
    pageAlt: (n, nom, p) => `Trang ${n} của tài liệu cuối cùng: trang ${p} của ${nom}`,
    pageOrigin: (p) => `tr. ${p}`,
    movePrevAria: 'Di chuyển lên trước',
    moveNextAria: 'Di chuyển xuống sau',
    rotateAria: 'Xoay một phần tư vòng',
    deletePageAria: 'Xóa trang này',
    restoreOverlay: 'Khôi phục',
    mergePagesButton: (n) => `Gộp ${n} trang`,
    filename: 'vellumpdf-gop.pdf',
    passwordNote: 'Được bảo vệ bằng mật khẩu: hãy mở khóa trước',
    busyFile: (nom, i, n) => `Tệp ${i} trên ${n}: ${nom}`,
    errorPassword: (nom) => `«${nom}» yêu cầu mật khẩu để mở. Hãy mở khóa trước bằng công cụ «Mở khóa PDF», rồi thực hiện lại thao tác gộp.`,
    errorConvert: (nom) => `«${nom}» không thể chuyển đổi sang PDF. Hãy lưu lại ở định dạng .docx, .xlsx hoặc .pptx hiện đại, hoặc chuyển đổi trước sang PDF.`,
    errorUnreadable: (nom) => `«${nom}» không đọc được hoặc bị hỏng. Hãy xóa khỏi danh sách, hoặc sửa bằng công cụ «Sửa PDF».`,
    moveUpAria: 'Lên',
    moveDownAria: 'Xuống',
    removeAria: 'Xóa',
    mergeButton: (n) => `Gộp ${n} tài liệu`,
    addMoreHint: 'Thêm ít nhất một tệp thứ hai để bắt đầu gộp.',
    busyMessage: 'Đang gộp tài liệu của bạn…',
    errorGeneric: 'Không thể gộp các tệp này. Hãy kiểm tra rằng mỗi tệp đều mở được bình thường.',
    sortField: 'Sắp xếp',
    bookmarksLabel: 'Một dấu trang cho mỗi tệp',
    bookmarksHint: 'Tên của mỗi tệp trở thành một dấu trang dẫn đến trang đầu tiên của tệp đó.',
    blankOddLabel: 'Trang trắng sau một tài liệu có số trang lẻ',
    blankOddHint: 'Để in hai mặt: mỗi tài liệu bắt đầu trên một tờ giấy mới.',
    sortOptions: [
      { value: 'manuel', label: 'Thủ công' },
      { value: 'nom', label: 'Theo tên' },
      { value: 'date', label: 'Theo ngày' },
    ],
    addBlank: '+ Trang trắng',
    blankLabel: 'Trang trắng',
  },
}

/** `itemId` des pages blanches insérées : elles ne viennent d'aucun fichier. */
const BLANCHE = -1
let prochaineBlanche = 1
/** Vignette d'une page blanche : un rectangle blanc au format A4. */
const PAGE_BLANCHE =
  'data:image/svg+xml,' +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="210" height="297"><rect width="210" height="297" fill="#fff" stroke="#d6d0c4" stroke-width="2" stroke-dasharray="6 5"/></svg>')

/** Vignette de la liste (affichée à 40 px) et de la grille des pages (≈ 120 px). */
const LARGEUR_APERCU = 80
const LARGEUR_VIGNETTE = 180

/** Lit un PDF : nombre de pages, vignette de la première, mot de passe. */
async function analyserPdf(octets: Uint8Array): Promise<Pick<Item, 'pages' | 'apercu' | 'motDePasse'>> {
  let doc = null
  try {
    doc = await openPdfJsDoc(octets)
    const page = await doc.getPage(1)
    const echelle = LARGEUR_APERCU / page.getViewport({ scale: 1 }).width
    const { canvas } = await renderPageToCanvas(doc, 0, echelle)
    return { pages: doc.numPages, apercu: canvas.toDataURL('image/png') }
  } catch (e) {
    // Un fichier illisible reste dans la liste sans vignette : la fusion
    // dira précisément lequel pose problème.
    return estErreurMotDePasse(e) ? { motDePasse: true } : {}
  } finally {
    if (doc) await closePdfJsDoc(doc)
  }
}

/**
 * Remet la liste des pages en accord avec les fichiers : les pages d'un
 * fichier retiré disparaissent, celles d'un fichier tout juste lu
 * s'ajoutent. `regrouper` range les pages fichier par fichier, dans l'ordre
 * de la liste, en gardant leur rotation et leur retrait ; sinon l'ordre
 * choisi dans la vue par page est conservé et les nouvelles vont à la fin.
 */
function synchroniser(items: Item[], pages: PageVue[], regrouper: boolean): PageVue[] {
  const ids = new Set(items.map((it) => it.id))
  const blanches = pages.filter((p) => p.itemId === BLANCHE)
  const gardees = pages.filter((p) => ids.has(p.itemId))
  const presentes = new Set(gardees.map((p) => p.cle))
  const nouvelles = (it: Item): PageVue[] =>
    Array.from({ length: it.pages ?? 0 }, (_, index) => ({
      cle: `${it.id}:${index}`,
      itemId: it.id,
      index,
      rotation: 0,
      retiree: false,
    })).filter((p) => !presentes.has(p.cle))
  if (regrouper) {
    // Les pages blanches n'appartiennent à aucun fichier : elles passent à la fin.
    return [...items.flatMap((it) => [...gardees.filter((p) => p.itemId === it.id), ...nouvelles(it)]), ...blanches]
  }
  return pages
    .filter((p) => p.itemId === BLANCHE || ids.has(p.itemId))
    .concat(items.flatMap(nouvelles))
}

function IconeType({ item }: { item: Item }) {
  if (item.type === 'ancien') return <FileWarning className="size-5 text-red-700" />
  const nom = item.file.name.toLowerCase()
  const Icone = nom.endsWith('.xlsx') ? FileSpreadsheet : nom.endsWith('.pptx') ? Presentation : FileText
  return <Icone className="size-5 text-gold-500" />
}

const BOUTON_ICONE =
  'cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30'

export default function MergePdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [items, setItems] = useState<Item[]>([])
  const [tri, setTri] = useState<TriMode>('manuel')
  const [vue, setVue] = useState<Vue>('fichiers')
  const [signets, setSignets] = useState(false)
  const [blanchesImpaires, setBlanchesImpaires] = useState(false)
  const [pages, setPages] = useState<PageVue[]>([])
  const [vignettes, setVignettes] = useState<Record<string, string>>({})
  const [glissee, setGlissee] = useState<string | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progres, setProgres] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  // Vrai dès qu'une page a été déplacée dans la vue par page : l'ordre des
  // pages ne suit alors plus celui des fichiers, jusqu'au prochain
  // réordonnancement de la liste.
  const personnalise = useRef(false)

  // Les vignettes d'images sont des URL d'objets : à libérer au démontage.
  const urls = useRef(new Set<string>())
  useEffect(() => {
    const ensemble = urls.current
    return () => ensemble.forEach((u) => URL.revokeObjectURL(u))
  }, [])

  useEffect(() => {
    setPages((prev) => synchroniser(items, prev, !personnalise.current))
  }, [items])

  // Vignettes de chaque page, rendues seulement quand la vue par page est
  // ouverte, fichier après fichier, et une seule fois par fichier.
  const rendus = useRef(new Set<number>())
  useEffect(() => {
    if (vue !== 'pages') return
    let annule = false
    void (async () => {
      for (const it of items) {
        if (annule) return
        if (rendus.current.has(it.id) || typeof it.pages !== 'number') continue
        if (it.type === 'image') {
          rendus.current.add(it.id)
          const url = it.apercu
          if (url) setVignettes((v) => ({ ...v, [`${it.id}:0`]: url }))
          continue
        }
        const octets = it.type === 'office' ? it.pdf : await readFileBytes(it.file)
        if (!octets || annule) continue
        let doc = null
        try {
          doc = await openPdfJsDoc(octets)
          for (let i = 0; i < doc.numPages && !annule; i++) {
            const page = await doc.getPage(i + 1)
            const echelle = LARGEUR_VIGNETTE / page.getViewport({ scale: 1 }).width
            const { canvas } = await renderPageToCanvas(doc, i, echelle)
            const url = canvas.toDataURL('image/png')
            setVignettes((v) => ({ ...v, [`${it.id}:${i}`]: url }))
          }
          // Marqué seulement une fois toutes ses pages rendues : un rendu
          // interrompu (fichier ajouté entre-temps) est repris au passage
          // suivant au lieu d'être tenu pour fait.
          if (!annule) rendus.current.add(it.id)
        } catch {
          // Sans vignette, la page reste déplaçable ; la fusion signalera
          // le fichier s'il est réellement illisible.
          rendus.current.add(it.id)
        } finally {
          if (doc) await closePdfJsDoc(doc)
        }
      }
    })()
    return () => {
      annule = true
    }
  }, [vue, items])

  const completer = (id: number, infos: Partial<Item>) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...infos } : it)))

  const addFiles = (files: File[]) => {
    const nouveaux: Item[] = []
    for (const file of files) {
      const type = typeFichierFusion(file)
      if (type) nouveaux.push({ id: nextId++, file, type })
    }
    if (nouveaux.length === 0) return
    setItems((prev) => trierItems(tri, [...prev, ...nouveaux]))
    setError('')
    setState('ready')
    for (const it of nouveaux) {
      if (it.type === 'image') {
        const url = URL.createObjectURL(it.file)
        urls.current.add(url)
        completer(it.id, { pages: 1, apercu: url })
      } else if (it.type === 'office') {
        // Conversion dès le dépôt : nombre de pages et vignettes connus
        // avant la fusion, comme pour un PDF.
        completer(it.id, { conversion: 'en-cours' })
        void convertirOffice(it.file)
          .then(async (pdf) => completer(it.id, { ...(await analyserPdf(pdf)), pdf, conversion: undefined }))
          .catch(() => completer(it.id, { conversion: 'echec' }))
      } else if (it.type === 'pdf') {
        void readFileBytes(it.file)
          .then(analyserPdf)
          .then((infos) => completer(it.id, infos))
      }
    }
  }

  const changerTri = (mode: TriMode) => {
    personnalise.current = false
    setTri(mode)
    setItems((prev) => trierItems(mode, prev))
  }

  const move = (index: number, delta: number) => {
    personnalise.current = false
    setItems((prev) => {
      const next = [...prev]
      const j = index + delta
      if (j < 0 || j >= next.length) return prev
      ;[next[index], next[j]] = [next[j], next[index]]
      return next
    })
  }

  const remove = (id: number) => {
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== id)
      if (next.length === 0) setState('idle')
      return next
    })
  }

  /** Place la page `cle` à la position `cible` de la liste des pages. */
  const deplacerPage = (cle: string, cible: number) => {
    setPages((prev) => {
      const i = prev.findIndex((p) => p.cle === cle)
      if (i === -1 || cible < 0 || cible >= prev.length || cible === i) return prev
      const next = [...prev]
      const [page] = next.splice(i, 1)
      next.splice(cible, 0, page)
      return next
    })
    personnalise.current = true
  }

  const ajouterBlanche = () => {
    setPages((prev) => [
      ...prev,
      { cle: `blanche:${prochaineBlanche++}`, itemId: BLANCHE, index: 0, rotation: 0, retiree: false },
    ])
    personnalise.current = true
  }

  const modifierPage = (cle: string, change: (p: PageVue) => Partial<PageVue>) =>
    setPages((prev) => prev.map((p) => (p.cle === cle ? { ...p, ...change(p) } : p)))

  const reset = () => {
    setItems([])
    setPages([])
    setVignettes({})
    rendus.current.clear()
    personnalise.current = false
    setTri('manuel')
    setVue('fichiers')
    setResult(null)
    setError('')
    setState('idle')
  }

  const gardees = pages.filter((p) => !p.retiree)
  const planModifie = personnalise.current || pages.some((p) => p.retiree || p.rotation !== 0)
  const conversionEnCours = items.some((it) => it.conversion === 'en-cours')

  const merge = async () => {
    const ancien = items.find((it) => it.type === 'ancien')
    if (ancien) {
      setError(t.errorLegacy(ancien.file.name))
      return
    }
    setState('working')
    setError('')
    setProgres('')
    try {
      const fichiers = items.map(({ file, type, pdf }) => ({ file, type, pdf }))
      const suivi = (i: number, nom: string, n: number) => setProgres(t.busyFile(nom, i + 1, n))
      const toutesConnues = items.every((it) => typeof it.pages === 'number')
      if (planModifie && toutesConnues) {
        const rang = new Map(items.map((it, i) => [it.id, i]))
        const plan = gardees.map((p) =>
          p.itemId === BLANCHE
            ? { fichier: -1, page: 0, rotation: p.rotation, blanche: true }
            : { fichier: rang.get(p.itemId)!, page: p.index, rotation: p.rotation },
        )
        const n = new Set(plan.filter((p) => !p.blanche).map((p) => p.fichier)).size
        setResult(await fusionnerPages(fichiers, plan, (i, nom) => suivi(i, nom, n)))
      } else {
        setResult(await fusionner(fichiers, (i, nom) => suivi(i, nom, items.length), { signets, blanchesImpaires }))
      }
      setState('done')
    } catch (e) {
      setError(
        !estErreurFusion(e)
          ? t.errorGeneric
          : e.code === 'mot-de-passe'
            ? t.errorPassword(e.fichier)
            : e.code === 'conversion'
              ? t.errorConvert(e.fichier)
              : e.code === 'ancien-format'
                ? t.errorLegacy(e.fichier)
                : t.errorUnreadable(e.fichier),
      )
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progres || t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={t.filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), t.filename)}
          onReset={reset}
        />
      </ToolShell>
    )
  }

  const nomParId = new Map<number, string>(items.map((it) => [it.id, it.file.name]))
  nomParId.set(BLANCHE, t.blankLabel)
  const peutFusionner =
    !conversionEnCours &&
    (items.length >= 2 || (items.length === 1 && vue === 'pages' && planModifie)) &&
    (vue === 'fichiers' || gardees.length > 0)

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept={TYPES_FUSION}
          multiple
          onFiles={addFiles}
          label={items.length === 0 ? t.dropLabelEmpty : t.dropLabelMore}
          hint={items.length === 0 ? t.dropHint : undefined}
          compact={items.length > 0}
        />

        {error && <ErrorNote message={error} />}

        {items.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold text-ink-900">{t.viewLabel}</p>
              <SegmentedControl value={vue} onChange={setVue} options={t.viewOptions} />
            </div>
            {vue === 'fichiers' && items.length > 1 && (
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm font-semibold text-ink-900">{t.sortField}</p>
                <SegmentedControl value={tri} onChange={changerTri} options={t.sortOptions} />
              </div>
            )}
          </div>
        )}

        {vue === 'fichiers' && items.length > 0 && (
          <ul className="flex flex-col gap-2">
            {items.map((it, i) => {
              const alerte = it.motDePasse || it.type === 'ancien' || it.conversion === 'echec'
              return (
                <li
                  key={it.id}
                  className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-3 py-2.5"
                >
                  <span className="flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-ink-900/10 bg-white">
                    {it.apercu ? (
                      <img src={it.apercu} alt="" className="max-h-full max-w-full object-contain" />
                    ) : it.conversion === 'en-cours' ? (
                      <Loader2 className="size-4 animate-spin text-ink-500/60" />
                    ) : (
                      <IconeType item={it} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink-900">{it.file.name}</p>
                    <p className={`text-xs ${alerte ? 'text-red-700' : 'text-ink-500'}`}>
                      {formatBytes(it.file.size)}
                      {it.motDePasse
                        ? ` · ${t.passwordNote}`
                        : it.type === 'ancien'
                          ? ` · ${t.legacyNote}`
                          : it.conversion === 'en-cours'
                            ? ` · ${t.converting}`
                            : it.conversion === 'echec'
                              ? ` · ${t.convertFailed}`
                              : typeof it.pages === 'number'
                                ? ` · ${t.pages(it.pages)}`
                                : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => move(i, -1)}
                      disabled={i === 0}
                      aria-label={t.moveUpAria}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                    >
                      <ArrowUp className="size-4" />
                    </button>
                    <button
                      onClick={() => move(i, 1)}
                      disabled={i === items.length - 1}
                      aria-label={t.moveDownAria}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                    >
                      <ArrowDown className="size-4" />
                    </button>
                    <button
                      onClick={() => remove(it.id)}
                      aria-label={t.removeAria}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        {vue === 'pages' && items.length > 0 && (
          <>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-ink-900">
                {t.pagesSummary(gardees.length, pages.length - gardees.length)}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-ink-500">
                  {conversionEnCours ? t.pagesLoading : t.pagesHint}
                </p>
                <button
                  type="button"
                  onClick={ajouterBlanche}
                  className="cursor-pointer rounded-full border border-ink-900/15 px-3 py-1 text-xs font-medium text-ink-700 transition hover:border-ink-900/40"
                >
                  {t.addBlank}
                </button>
              </div>
            </div>
            <ol className="grid max-h-[640px] grid-cols-2 gap-3 overflow-y-auto rounded-xl p-1 sm:grid-cols-3 md:grid-cols-4">
              {pages.map((p, i) => {
                const nom = nomParId.get(p.itemId) ?? ''
                const vignette = p.itemId === BLANCHE ? PAGE_BLANCHE : vignettes[p.cle]
                // Rang dans le document final : une page retirée n'en a pas.
                const rang = pages.slice(0, i + 1).filter((q) => !q.retiree).length
                return (
                  <li
                    key={p.cle}
                    draggable={!p.retiree}
                    onDragStart={(e) => {
                      setGlissee(p.cle)
                      e.dataTransfer.effectAllowed = 'move'
                    }}
                    onDragEnd={() => setGlissee(null)}
                    onDragOver={(e) => {
                      if (glissee) e.preventDefault()
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      if (glissee) deplacerPage(glissee, i)
                      setGlissee(null)
                    }}
                    onClick={p.retiree ? () => modifierPage(p.cle, () => ({ retiree: false })) : undefined}
                    className={`relative flex flex-col overflow-hidden rounded-xl border transition ${
                      p.retiree
                        ? 'cursor-pointer border-ink-900/10 bg-vellum-100/40 opacity-45 grayscale hover:opacity-70'
                        : `cursor-grab border-ink-900/10 bg-vellum-100/60 ${glissee === p.cle ? 'opacity-40' : ''}`
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-vellum-200">
                      {!p.retiree && (
                        <span className="absolute left-1.5 top-1.5 z-10 rounded-full bg-ink-900/80 px-2 py-0.5 text-[10px] font-semibold text-vellum-50">
                          {rang}
                        </span>
                      )}
                      {vignette ? (
                        <img
                          src={vignette}
                          alt={t.pageAlt(rang, nom, p.index + 1)}
                          draggable={false}
                          style={{
                            transform: `rotate(${p.rotation}deg) scale(${p.rotation % 180 ? 0.75 : 1})`,
                          }}
                          className="h-full w-full object-contain p-1 transition-transform"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Loader2 className="size-5 animate-spin text-ink-500/40" />
                        </div>
                      )}
                      {p.retiree && (
                        <div className="absolute inset-0 flex items-center justify-center bg-ink-900/50 text-xs font-medium text-vellum-50">
                          {t.restoreOverlay}
                        </div>
                      )}
                    </div>
                    <p className="truncate px-2 pt-1 text-[11px] text-ink-500" title={nom}>
                      {p.itemId === BLANCHE ? nom : `${nom} · ${t.pageOrigin(p.index + 1)}`}
                    </p>
                    {!p.retiree && (
                      <div className="flex items-center justify-end gap-0.5 px-1.5 pb-1">
                        <button
                          onClick={() => deplacerPage(p.cle, i - 1)}
                          disabled={i === 0}
                          aria-label={t.movePrevAria}
                          className={BOUTON_ICONE}
                        >
                          <ArrowLeft className="size-3.5" />
                        </button>
                        <button
                          onClick={() => deplacerPage(p.cle, i + 1)}
                          disabled={i === pages.length - 1}
                          aria-label={t.moveNextAria}
                          className={BOUTON_ICONE}
                        >
                          <ArrowRight className="size-3.5" />
                        </button>
                        <button
                          onClick={() => modifierPage(p.cle, (q) => ({ rotation: (q.rotation + 90) % 360 }))}
                          aria-label={t.rotateAria}
                          className={BOUTON_ICONE}
                        >
                          <RotateCw className="size-3.5" />
                        </button>
                        <button
                          onClick={() => modifierPage(p.cle, () => ({ retiree: true }))}
                          aria-label={t.deletePageAria}
                          className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </>
        )}

        {vue === 'fichiers' && items.length > 1 && (
          <div className="flex flex-col gap-2">
            {(
              [
                [signets, setSignets, t.bookmarksLabel, t.bookmarksHint],
                [blanchesImpaires, setBlanchesImpaires, t.blankOddLabel, t.blankOddHint],
              ] as const
            ).map(([coche, changer, libelle, aide]) => (
              <label key={libelle} className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3">
                <input
                  type="checkbox"
                  checked={coche}
                  onChange={(e) => changer(e.target.checked)}
                  className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
                />
                <span>
                  <span className="text-sm font-semibold text-ink-900">{libelle}</span>
                  <span className="mt-0.5 block text-xs text-ink-500">{aide}</span>
                </span>
              </label>
            ))}
          </div>
        )}

        {peutFusionner && (
          <Button onClick={merge} className="bouton-final self-center">
            {vue === 'pages' ? t.mergePagesButton(gardees.length) : t.mergeButton(items.length)}
          </Button>
        )}
        {items.length === 1 && vue === 'fichiers' && (
          <p className="text-center text-sm text-ink-500">{t.addMoreHint}</p>
        )}
      </div>
    </ToolShell>
  )
}
