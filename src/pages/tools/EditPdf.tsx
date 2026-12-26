import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AArrowDown,
  AArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Eraser,
  FileText,
  Highlighter,
  ImagePlus,
  Loader2,
  Minus,
  MousePointer2,
  Pencil,
  Plus,
  Redo2,
  Square,
  TextCursorInput,
  Trash2,
  Type,
  Undo2,
  XCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { getTool, toolName } from '../../lib/tools'
import {
  baseName,
  downloadBlob,
  openPdfJsDoc,
  loadPdf,
  readFileBytes,
  renderPageToCanvas,
  savePdf,
  closePdfJsDoc,
} from '../../lib/pdf'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  ResultPanel,
  SegmentedControl,
  SelectField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { chargerPdfLib } from '../../lib/bibliotheques'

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

const tool = getTool('editer')!

const DISPLAY_W = 640
const HIGHLIGHT_COLOR = '#f7e26b'
const DRAW_STROKE_WIDTH = 2.4
/** Nombre d'états conservés pour « Annuler »/« Rétablir » : historique borné. */
const HISTORIQUE_MAX = 50
/** Tailles de police proposées, en points : la liste de la barre d'outils et les pas des boutons A− / A+ de la barre flottante. */
const FONT_SIZES = [6, 8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 60, 72]
const TAILLE_POLICE_DEFAUT = 12
/** Hauteur d'une ligne de texte, en multiple du corps — la même à l'écran (line-height) et dans le PDF. */
const INTERLIGNE = 1.25
/** Déplacement du pointeur, en pixels, à partir duquel un appui sur un élément devient un glissement (le double au doigt). */
const SEUIL_GLISSER_PX = 4
/** Côté d'une coche ou d'une croix, en points : valeur de départ et bornes des boutons − / +. */
/** En dessous de cette largeur d'affichage de la page, en pixels, la barre de l'élément sélectionné quitte la page (voir renderBarre). */
const LARGEUR_BARRE_ANCREE = 480
const MARQUE_DEFAUT_PT = 14
const MARQUE_MIN_PT = 6
const MARQUE_MAX_PT = 120
const fontSizeOptions = FONT_SIZES.map((n) => ({ value: String(n), label: `${n} pt` }))
const colorOptions = ['#1c3526', '#0d241a', '#b91c1c', '#1a3a8f']

/** Couleurs de surlignage proposées ; la première (jaune) est la valeur par défaut inchangée. */
const highlightColorOptions = [HIGHLIGHT_COLOR, '#8be28b', '#f7a8c8', '#8ec8f7']

type FontFamily = 'helvetica' | 'times' | 'courier'
/** Police d'aperçu à l'écran ; le rendu pdf-lib utilise les polices standard correspondantes. */
const FONT_CSS: Record<FontFamily, string> = {
  helvetica: 'Helvetica, Arial, sans-serif',
  times: '"Times New Roman", Times, serif',
  courier: '"Courier New", Courier, monospace',
}
const fontFamilyOrder: FontFamily[] = ['helvetica', 'times', 'courier']

type StrokeWidthKey = 'fine' | 'moyenne' | 'epaisse'
/** « moyenne » vaut l'ancienne constante fixe : la valeur par défaut ne change pas. */
const STROKE_WIDTHS: Record<StrokeWidthKey, number> = { fine: 1.2, moyenne: DRAW_STROKE_WIDTH, epaisse: 4.2 }

type ShapeKind = 'rectangle' | 'ellipse' | 'ligne' | 'fleche'
const shapeKindOrder: ShapeKind[] = ['rectangle', 'ellipse', 'ligne', 'fleche']
type ShapeFill = 'aucun' | 'couleur' | 'blanc'

type ToolMode = 'select' | 'text' | 'highlight' | 'draw' | 'shape' | 'check' | 'cross' | 'image'

interface Copy {
  dropLabel: string
  dropHint: string
  removeFileAria: string
  pageCountLabel: (n: number) => string
  toolSelect: string
  toolText: string
  toolHighlight: string
  toolDraw: string
  toolShape: string
  toolCheck: string
  toolCross: string
  toolImage: string
  fontSizeAria: string
  fontFamilyAria: string
  fontHelvetica: string
  fontTimes: string
  fontCourier: string
  boldLabel: string
  colorAria: (hex: string) => string
  freeColorAria: string
  highlightColorAria: string
  strokeWidthAria: string
  strokeThin: string
  strokeMedium: string
  strokeThick: string
  shapeKindAria: string
  shapeRectangle: string
  shapeEllipse: string
  shapeLine: string
  shapeArrow: string
  fillAria: string
  fillNone: string
  fillColor: string
  fillWhite: string
  whiteFillHintText: string
  whiteFillHintBefore: string
  undoAria: string
  redoAria: string
  clearPageAria: string
  hints: Record<ToolMode, string>
  prevPageAria: string
  nextPageAria: string
  pageIndicator: (current: number, total: number) => string
  applyButton: string
  busyApplying: string
  continueEditing: string
  removeElementAria: string
  editTextAria: string
  decreaseSizeAria: string
  increaseSizeAria: string
  clearPageConfirm: string
  clearPageYes: string
  cancel: string
  hintEditing: string
  hintSelectedText: string
  hintSelected: string
  addedImageAlt: string
  errors: {
    displayPage: string
    encryptedEdit: string
    openInvalid: string
    readImage: string
    applyFailed: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à éditer',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    removeFileAria: 'Retirer',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    toolSelect: 'Sélection',
    toolText: 'Texte',
    toolHighlight: 'Surligner',
    toolDraw: 'Dessin',
    toolShape: 'Forme',
    toolCheck: 'Coche',
    toolCross: 'Croix',
    toolImage: 'Image',
    fontSizeAria: 'Taille de police',
    fontFamilyAria: 'Police',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Gras',
    colorAria: (hex) => `Couleur ${hex}`,
    freeColorAria: 'Couleur personnalisée',
    highlightColorAria: 'Couleur de surlignage',
    strokeWidthAria: 'Épaisseur du trait',
    strokeThin: 'Fine',
    strokeMedium: 'Moyenne',
    strokeThick: 'Épaisse',
    shapeKindAria: 'Type de forme',
    shapeRectangle: 'Rectangle',
    shapeEllipse: 'Ellipse',
    shapeLine: 'Ligne',
    shapeArrow: 'Flèche',
    fillAria: 'Remplissage',
    fillNone: 'Aucun',
    fillColor: 'Couleur',
    fillWhite: 'Blanc',
    whiteFillHintText:
      'Un rectangle blanc masque visuellement une zone, mais ne supprime pas le texte dessous.',
    whiteFillHintBefore: 'Pour une vraie suppression, utilisez',
    undoAria: 'Annuler la dernière action',
    redoAria: 'Rétablir la dernière action annulée',
    clearPageAria: 'Tout effacer sur la page',
    hints: {
      select: 'Cliquez un élément pour le sélectionner, puis glissez-le pour le déplacer ; la corbeille ou la touche Suppr le supprime.',
      text: 'Cliquez sur une zone vide pour écrire. Cliquez sur un texte déjà posé pour le sélectionner, double-cliquez pour le corriger.',
      highlight: 'Glissez sur la page pour tracer un surlignage.',
      draw: 'Glissez sur la page pour dessiner librement.',
      shape: 'Glissez sur la page pour tracer la forme ; les deux poignées ajustent ses extrémités.',
      check: 'Cliquez sur la page pour poser une coche ; la poignée la redimensionne.',
      cross: 'Cliquez sur la page pour poser une croix ; la poignée la redimensionne.',
      image: 'Choisissez une image : elle est déposée au centre de la page.',
    },
    prevPageAria: 'Page précédente',
    nextPageAria: 'Page suivante',
    pageIndicator: (current, total) => `Page ${current} / ${total}`,
    applyButton: 'Appliquer et télécharger',
    busyApplying: 'Application de vos modifications…',
    continueEditing: 'Continuer l’édition',
    removeElementAria: 'Supprimer l’élément',
    editTextAria: 'Corriger le texte',
    decreaseSizeAria: 'Réduire la taille',
    increaseSizeAria: 'Augmenter la taille',
    clearPageConfirm: 'Effacer tous les ajouts de cette page ?',
    clearPageYes: 'Tout effacer',
    cancel: 'Annuler',
    hintEditing: 'Écrivez votre texte. Échap ou un clic ailleurs le valide ; une zone laissée vide disparaît.',
    hintSelectedText: 'Texte sélectionné : glissez-le ou utilisez les flèches du clavier pour le déplacer, double-cliquez pour le corriger, Suppr pour le supprimer.',
    hintSelected: 'Élément sélectionné : glissez-le ou utilisez les flèches du clavier pour le déplacer, Suppr pour le supprimer.',
    addedImageAlt: 'Image ajoutée à la page',
    errors: {
      displayPage: 'Impossible d’afficher cette page.',
      encryptedEdit: 'Ce fichier est protégé par mot de passe et ne peut pas être édité.',
      openInvalid: 'Impossible d’ouvrir ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
      readImage: 'Impossible de lire cette image.',
      applyFailed: 'Impossible d’appliquer vos modifications à ce document. Réessayez.',
    },
  },
  de: {
    dropLabel: 'PDF zum Bearbeiten ablegen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    removeFileAria: 'Entfernen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    toolSelect: 'Auswahl',
    toolText: 'Text',
    toolHighlight: 'Markieren',
    toolDraw: 'Zeichnen',
    toolShape: 'Form',
    toolCheck: 'Häkchen',
    toolCross: 'Kreuz',
    toolImage: 'Bild',
    fontSizeAria: 'Schriftgrösse',
    fontFamilyAria: 'Schriftart',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Fett',
    colorAria: (hex) => `Farbe ${hex}`,
    freeColorAria: 'Eigene Farbe',
    highlightColorAria: 'Markierungsfarbe',
    strokeWidthAria: 'Strichstärke',
    strokeThin: 'Fein',
    strokeMedium: 'Mittel',
    strokeThick: 'Dick',
    shapeKindAria: 'Formtyp',
    shapeRectangle: 'Rechteck',
    shapeEllipse: 'Ellipse',
    shapeLine: 'Linie',
    shapeArrow: 'Pfeil',
    fillAria: 'Füllung',
    fillNone: 'Keine',
    fillColor: 'Farbe',
    fillWhite: 'Weiss',
    whiteFillHintText:
      'Ein weisses Rechteck deckt eine Zone nur optisch ab; der Text darunter wird nicht gelöscht.',
    whiteFillHintBefore: 'Für eine echte Löschung verwenden Sie',
    undoAria: 'Letzte Aktion rückgängig machen',
    redoAria: 'Zuletzt rückgängig gemachte Aktion wiederherstellen',
    clearPageAria: 'Seite vollständig leeren',
    hints: {
      select: 'Klicken Sie ein Element an, um es auszuwählen, und ziehen Sie es, um es zu verschieben; der Papierkorb oder die Entf-Taste löscht es.',
      text: 'Klicken Sie auf eine freie Stelle, um zu schreiben. Klicken Sie auf einen vorhandenen Text, um ihn auszuwählen; ein Doppelklick öffnet ihn zur Korrektur.',
      highlight: 'Ziehen Sie über die Seite, um eine Markierung zu zeichnen.',
      draw: 'Ziehen Sie über die Seite, um frei zu zeichnen.',
      shape: 'Ziehen Sie über die Seite, um die Form zu zeichnen; die beiden Griffe passen ihre Enden an.',
      check: 'Klicken Sie auf die Seite, um ein Häkchen zu setzen; der Griff ändert seine Grösse.',
      cross: 'Klicken Sie auf die Seite, um ein Kreuz zu setzen; der Griff ändert seine Grösse.',
      image: 'Wählen Sie ein Bild aus: Es wird in der Mitte der Seite platziert.',
    },
    prevPageAria: 'Vorherige Seite',
    nextPageAria: 'Nächste Seite',
    pageIndicator: (current, total) => `Seite ${current} / ${total}`,
    applyButton: 'Anwenden und herunterladen',
    busyApplying: 'Ihre Änderungen werden angewendet…',
    continueEditing: 'Bearbeitung fortsetzen',
    removeElementAria: 'Element löschen',
    editTextAria: 'Text korrigieren',
    decreaseSizeAria: 'Verkleinern',
    increaseSizeAria: 'Vergrössern',
    clearPageConfirm: 'Alle Ergänzungen auf dieser Seite löschen?',
    clearPageYes: 'Alles löschen',
    cancel: 'Abbrechen',
    hintEditing: 'Schreiben Sie Ihren Text. Esc oder ein Klick daneben übernimmt ihn; ein leer gelassenes Feld verschwindet.',
    hintSelectedText: 'Text ausgewählt: Ziehen Sie ihn oder verschieben Sie ihn mit den Pfeiltasten, Doppelklick zum Korrigieren, Entf zum Löschen.',
    hintSelected: 'Element ausgewählt: Ziehen Sie es oder verschieben Sie es mit den Pfeiltasten, Entf zum Löschen.',
    addedImageAlt: 'Zur Seite hinzugefügtes Bild',
    errors: {
      displayPage: 'Diese Seite kann nicht angezeigt werden.',
      encryptedEdit: 'Diese Datei ist passwortgeschützt und kann nicht bearbeitet werden.',
      openInvalid: 'Dieses PDF kann nicht geöffnet werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
      readImage: 'Dieses Bild kann nicht gelesen werden.',
      applyFailed: 'Ihre Änderungen können nicht auf dieses Dokument angewendet werden. Versuchen Sie es erneut.',
    },
  },
  it: {
    dropLabel: 'Trascini qui il PDF da modificare',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    removeFileAria: 'Rimuovere',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    toolSelect: 'Selezione',
    toolText: 'Testo',
    toolHighlight: 'Evidenziare',
    toolDraw: 'Disegno',
    toolShape: 'Forma',
    toolCheck: 'Segno di spunta',
    toolCross: 'Croce',
    toolImage: 'Immagine',
    fontSizeAria: 'Dimensione del carattere',
    fontFamilyAria: 'Carattere',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Grassetto',
    colorAria: (hex) => `Colore ${hex}`,
    freeColorAria: 'Colore personalizzato',
    highlightColorAria: 'Colore di evidenziazione',
    strokeWidthAria: 'Spessore del tratto',
    strokeThin: 'Sottile',
    strokeMedium: 'Media',
    strokeThick: 'Spessa',
    shapeKindAria: 'Tipo di forma',
    shapeRectangle: 'Rettangolo',
    shapeEllipse: 'Ellisse',
    shapeLine: 'Linea',
    shapeArrow: 'Freccia',
    fillAria: 'Riempimento',
    fillNone: 'Nessuno',
    fillColor: 'Colore',
    fillWhite: 'Bianco',
    whiteFillHintText:
      'Un rettangolo bianco copre visivamente una zona, ma non elimina il testo sottostante.',
    whiteFillHintBefore: 'Per un’eliminazione reale, utilizzi',
    undoAria: 'Annullare l’ultima azione',
    redoAria: 'Ripristinare l’ultima azione annullata',
    clearPageAria: 'Cancellare tutto nella pagina',
    hints: {
      select: 'Clicchi su un elemento per selezionarlo, poi lo trascini per spostarlo; il cestino o il tasto Canc lo elimina.',
      text: 'Clicchi su una zona vuota per scrivere. Clicchi su un testo già inserito per selezionarlo, faccia doppio clic per correggerlo.',
      highlight: 'Trascini sulla pagina per tracciare un’evidenziazione.',
      draw: 'Trascini sulla pagina per disegnare liberamente.',
      shape: 'Trascini sulla pagina per tracciare la forma; le due maniglie ne regolano le estremità.',
      check: 'Clicchi sulla pagina per collocare un segno di spunta; la maniglia lo ridimensiona.',
      cross: 'Clicchi sulla pagina per collocare una croce; la maniglia la ridimensiona.',
      image: 'Scelga un’immagine: viene collocata al centro della pagina.',
    },
    prevPageAria: 'Pagina precedente',
    nextPageAria: 'Pagina successiva',
    pageIndicator: (current, total) => `Pagina ${current} / ${total}`,
    applyButton: 'Applicare e scaricare',
    busyApplying: 'Applicazione delle Sue modifiche…',
    continueEditing: 'Continuare la modifica',
    removeElementAria: 'Eliminare l’elemento',
    editTextAria: 'Correggere il testo',
    decreaseSizeAria: 'Ridurre la dimensione',
    increaseSizeAria: 'Aumentare la dimensione',
    clearPageConfirm: 'Cancellare tutte le aggiunte di questa pagina?',
    clearPageYes: 'Cancellare tutto',
    cancel: 'Annullare',
    hintEditing: 'Scriva il Suo testo. Esc o un clic altrove lo conferma; una zona lasciata vuota scompare.',
    hintSelectedText: 'Testo selezionato: lo trascini o usi i tasti freccia per spostarlo, doppio clic per correggerlo, Canc per eliminarlo.',
    hintSelected: 'Elemento selezionato: lo trascini o usi i tasti freccia per spostarlo, Canc per eliminarlo.',
    addedImageAlt: 'Immagine aggiunta alla pagina',
    errors: {
      displayPage: 'Impossibile visualizzare questa pagina.',
      encryptedEdit: 'Questo file è protetto da password e non può essere modificato.',
      openInvalid: 'Impossibile aprire questo PDF. Verifichi che si tratti di un file valido.',
      readImage: 'Impossibile leggere questa immagine.',
      applyFailed: 'Impossibile applicare le Sue modifiche a questo documento. Riprovi.',
    },
  },
  en: {
    dropLabel: 'Drop the PDF to edit',
    dropHint: 'or click to browse your files',
    removeFileAria: 'Remove',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    toolSelect: 'Select',
    toolText: 'Text',
    toolHighlight: 'Highlight',
    toolDraw: 'Draw',
    toolShape: 'Shape',
    toolCheck: 'Check mark',
    toolCross: 'Cross',
    toolImage: 'Image',
    fontSizeAria: 'Font size',
    fontFamilyAria: 'Font',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Bold',
    colorAria: (hex) => `Color ${hex}`,
    freeColorAria: 'Custom color',
    highlightColorAria: 'Highlight color',
    strokeWidthAria: 'Stroke width',
    strokeThin: 'Thin',
    strokeMedium: 'Medium',
    strokeThick: 'Thick',
    shapeKindAria: 'Shape type',
    shapeRectangle: 'Rectangle',
    shapeEllipse: 'Ellipse',
    shapeLine: 'Line',
    shapeArrow: 'Arrow',
    fillAria: 'Fill',
    fillNone: 'None',
    fillColor: 'Color',
    fillWhite: 'White',
    whiteFillHintText:
      'A white rectangle only hides an area visually; the text underneath is not deleted.',
    whiteFillHintBefore: 'For an actual deletion, use',
    undoAria: 'Undo last action',
    redoAria: 'Redo last undone action',
    clearPageAria: 'Clear everything on the page',
    hints: {
      select: 'Click an element to select it, then drag it to move it; the trash can or the Delete key removes it.',
      text: 'Click an empty area to start typing. Click an existing text to select it, double-click to correct it.',
      highlight: 'Drag across the page to draw a highlight.',
      draw: 'Drag across the page to draw freely.',
      shape: 'Drag across the page to draw the shape; the two handles adjust its ends.',
      check: 'Click the page to place a check mark; the handle resizes it.',
      cross: 'Click the page to place a cross; the handle resizes it.',
      image: 'Choose an image: it is placed at the center of the page.',
    },
    prevPageAria: 'Previous page',
    nextPageAria: 'Next page',
    pageIndicator: (current, total) => `Page ${current} of ${total}`,
    applyButton: 'Apply and download',
    busyApplying: 'Applying your changes…',
    continueEditing: 'Continue editing',
    removeElementAria: 'Remove element',
    editTextAria: 'Edit text',
    decreaseSizeAria: 'Decrease size',
    increaseSizeAria: 'Increase size',
    clearPageConfirm: 'Clear everything you added on this page?',
    clearPageYes: 'Clear all',
    cancel: 'Cancel',
    hintEditing: 'Type your text. Esc or a click elsewhere confirms it; a box left empty disappears.',
    hintSelectedText: 'Text selected: drag it or use the arrow keys to move it, double-click to correct it, Delete to remove it.',
    hintSelected: 'Element selected: drag it or use the arrow keys to move it, Delete to remove it.',
    addedImageAlt: 'Image added to the page',
    errors: {
      displayPage: 'This page cannot be displayed.',
      encryptedEdit: 'This file is password-protected and cannot be edited.',
      openInvalid: 'This PDF cannot be opened. Check that it is a valid file.',
      readImage: 'This image cannot be read.',
      applyFailed: 'Your changes could not be applied to this document. Please try again.',
    },
  },
  es: {
    dropLabel: 'Arrastre aquí el PDF que desea editar',
    dropHint: 'o haga clic para explorar sus archivos',
    removeFileAria: 'Quitar',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'página' : 'páginas'}`,
    toolSelect: 'Selección',
    toolText: 'Texto',
    toolHighlight: 'Resaltar',
    toolDraw: 'Dibujo',
    toolShape: 'Forma',
    toolCheck: 'Marca de verificación',
    toolCross: 'Cruz',
    toolImage: 'Imagen',
    fontSizeAria: 'Tamaño de fuente',
    fontFamilyAria: 'Fuente',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Negrita',
    colorAria: (hex) => `Color ${hex}`,
    freeColorAria: 'Color personalizado',
    highlightColorAria: 'Color de resaltado',
    strokeWidthAria: 'Grosor del trazo',
    strokeThin: 'Fina',
    strokeMedium: 'Media',
    strokeThick: 'Gruesa',
    shapeKindAria: 'Tipo de forma',
    shapeRectangle: 'Rectángulo',
    shapeEllipse: 'Elipse',
    shapeLine: 'Línea',
    shapeArrow: 'Flecha',
    fillAria: 'Relleno',
    fillNone: 'Ninguno',
    fillColor: 'Color',
    fillWhite: 'Blanco',
    whiteFillHintText:
      'Un rectángulo blanco solo cubre visualmente una zona; el texto de debajo no se elimina.',
    whiteFillHintBefore: 'Para una eliminación real, utilice',
    undoAria: 'Deshacer la última acción',
    redoAria: 'Rehacer la última acción deshecha',
    clearPageAria: 'Borrar todo en la página',
    hints: {
      select: 'Haga clic en un elemento para seleccionarlo y arrástrelo para moverlo; la papelera o la tecla Supr lo elimina.',
      text: 'Haga clic en una zona vacía para escribir. Haga clic en un texto ya colocado para seleccionarlo; haga doble clic para corregirlo.',
      highlight: 'Arrastre sobre la página para trazar un resaltado.',
      draw: 'Arrastre sobre la página para dibujar libremente.',
      shape: 'Arrastre sobre la página para trazar la forma; las dos asas ajustan sus extremos.',
      check: 'Haga clic en la página para colocar una marca de verificación; el asa la redimensiona.',
      cross: 'Haga clic en la página para colocar una cruz; el asa la redimensiona.',
      image: 'Elija una imagen: se coloca en el centro de la página.',
    },
    prevPageAria: 'Página anterior',
    nextPageAria: 'Página siguiente',
    pageIndicator: (current, total) => `Página ${current} / ${total}`,
    applyButton: 'Aplicar y descargar',
    busyApplying: 'Aplicando sus cambios…',
    continueEditing: 'Continuar editando',
    removeElementAria: 'Eliminar el elemento',
    editTextAria: 'Corregir el texto',
    decreaseSizeAria: 'Reducir el tamaño',
    increaseSizeAria: 'Aumentar el tamaño',
    clearPageConfirm: '¿Borrar todo lo añadido en esta página?',
    clearPageYes: 'Borrar todo',
    cancel: 'Cancelar',
    hintEditing: 'Escriba su texto. Esc o un clic en otro lugar lo valida; una zona que quede vacía desaparece.',
    hintSelectedText: 'Texto seleccionado: arrástrelo o use las flechas del teclado para moverlo, doble clic para corregirlo, Supr para eliminarlo.',
    hintSelected: 'Elemento seleccionado: arrástrelo o use las flechas del teclado para moverlo, Supr para eliminarlo.',
    addedImageAlt: 'Imagen añadida a la página',
    errors: {
      displayPage: 'No es posible mostrar esta página.',
      encryptedEdit: 'Este archivo está protegido con contraseña y no puede editarse.',
      openInvalid: 'No es posible abrir este PDF. Compruebe que se trata de un archivo válido.',
      readImage: 'No es posible leer esta imagen.',
      applyFailed: 'No fue posible aplicar sus cambios a este documento. Vuelva a intentarlo.',
    },
  },
  pt: {
    dropLabel: 'Arraste para cá o PDF que deseja editar',
    dropHint: 'ou clique para procurar seus arquivos',
    removeFileAria: 'Remover',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'página' : 'páginas'}`,
    toolSelect: 'Seleção',
    toolText: 'Texto',
    toolHighlight: 'Destacar',
    toolDraw: 'Desenho',
    toolShape: 'Forma',
    toolCheck: 'Marca de verificação',
    toolCross: 'Cruz',
    toolImage: 'Imagem',
    fontSizeAria: 'Tamanho da fonte',
    fontFamilyAria: 'Fonte',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Negrito',
    colorAria: (hex) => `Cor ${hex}`,
    freeColorAria: 'Cor personalizada',
    highlightColorAria: 'Cor de destaque',
    strokeWidthAria: 'Espessura do traço',
    strokeThin: 'Fina',
    strokeMedium: 'Média',
    strokeThick: 'Grossa',
    shapeKindAria: 'Tipo de forma',
    shapeRectangle: 'Retângulo',
    shapeEllipse: 'Elipse',
    shapeLine: 'Linha',
    shapeArrow: 'Seta',
    fillAria: 'Preenchimento',
    fillNone: 'Nenhum',
    fillColor: 'Cor',
    fillWhite: 'Branco',
    whiteFillHintText:
      'Um retângulo branco apenas encobre visualmente uma área; o texto por baixo não é excluído.',
    whiteFillHintBefore: 'Para uma exclusão real, utilize',
    undoAria: 'Desfazer a última ação',
    redoAria: 'Refazer a última ação desfeita',
    clearPageAria: 'Apagar tudo na página',
    hints: {
      select: 'Clique em um elemento para selecioná-lo e arraste-o para movê-lo; a lixeira ou a tecla Delete o exclui.',
      text: 'Clique em uma área vazia para escrever. Clique em um texto já colocado para selecioná-lo; clique duas vezes para corrigi-lo.',
      highlight: 'Arraste sobre a página para traçar um destaque.',
      draw: 'Arraste sobre a página para desenhar livremente.',
      shape: 'Arraste sobre a página para traçar a forma; as duas alças ajustam as suas extremidades.',
      check: 'Clique na página para colocar uma marca de verificação; a alça a redimensiona.',
      cross: 'Clique na página para colocar uma cruz; a alça a redimensiona.',
      image: 'Escolha uma imagem: ela é colocada no centro da página.',
    },
    prevPageAria: 'Página anterior',
    nextPageAria: 'Próxima página',
    pageIndicator: (current, total) => `Página ${current} / ${total}`,
    applyButton: 'Aplicar e baixar',
    busyApplying: 'Aplicando as suas alterações…',
    continueEditing: 'Continuar editando',
    removeElementAria: 'Excluir o elemento',
    editTextAria: 'Corrigir o texto',
    decreaseSizeAria: 'Diminuir o tamanho',
    increaseSizeAria: 'Aumentar o tamanho',
    clearPageConfirm: 'Apagar tudo o que foi adicionado nesta página?',
    clearPageYes: 'Apagar tudo',
    cancel: 'Cancelar',
    hintEditing: 'Escreva o seu texto. Esc ou um clique em outro lugar o confirma; uma área deixada vazia desaparece.',
    hintSelectedText: 'Texto selecionado: arraste-o ou use as setas do teclado para movê-lo, clique duas vezes para corrigi-lo, Delete para excluí-lo.',
    hintSelected: 'Elemento selecionado: arraste-o ou use as setas do teclado para movê-lo, Delete para excluí-lo.',
    addedImageAlt: 'Imagem adicionada à página',
    errors: {
      displayPage: 'Não é possível exibir esta página.',
      encryptedEdit: 'Este arquivo está protegido por senha e não pode ser editado.',
      openInvalid: 'Não é possível abrir este PDF. Verifique se é um arquivo válido.',
      readImage: 'Não é possível ler esta imagem.',
      applyFailed: 'Não foi possível aplicar as suas alterações a este documento. Tente novamente.',
    },
  },
  hi: {
    dropLabel: 'संपादित करने वाली PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    removeFileAria: 'हटाएँ',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    toolSelect: 'चयन',
    toolText: 'टेक्स्ट',
    toolHighlight: 'हाइलाइट',
    toolDraw: 'ड्रॉइंग',
    toolShape: 'आकृति',
    toolCheck: 'सही का निशान',
    toolCross: 'क्रॉस',
    toolImage: 'इमेज',
    fontSizeAria: 'फ़ॉन्ट का आकार',
    fontFamilyAria: 'फ़ॉन्ट',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'बोल्ड',
    colorAria: (hex) => `रंग ${hex}`,
    freeColorAria: 'कस्टम रंग',
    highlightColorAria: 'हाइलाइट का रंग',
    strokeWidthAria: 'रेखा की मोटाई',
    strokeThin: 'पतली',
    strokeMedium: 'मध्यम',
    strokeThick: 'मोटी',
    shapeKindAria: 'आकृति का प्रकार',
    shapeRectangle: 'आयत',
    shapeEllipse: 'दीर्घवृत्त',
    shapeLine: 'रेखा',
    shapeArrow: 'तीर',
    fillAria: 'भराव',
    fillNone: 'कोई नहीं',
    fillColor: 'रंग',
    fillWhite: 'सफ़ेद',
    whiteFillHintText:
      'सफ़ेद आयत किसी हिस्से को दिखने में ढक देता है, पर नीचे का टेक्स्ट नहीं हटाता।',
    whiteFillHintBefore: 'सचमुच हटाने के लिए इस्तेमाल करें',
    undoAria: 'आख़िरी क्रिया पूर्ववत करें',
    redoAria: 'रद्द की गई आख़िरी क्रिया फिर से करें',
    clearPageAria: 'पृष्ठ का सब कुछ मिटाएँ',
    hints: {
      select: 'किसी तत्व को चुनने के लिए उस पर क्लिक करें, फिर हिलाने के लिए उसे खींचें; कूड़ेदान या Delete कुंजी उसे हटा देती है।',
      text: 'लिखने के लिए किसी खाली जगह पर क्लिक करें। पहले से रखे टेक्स्ट को चुनने के लिए उस पर क्लिक करें, उसे सुधारने के लिए डबल-क्लिक करें।',
      highlight: 'हाइलाइट बनाने के लिए पृष्ठ पर खींचें।',
      draw: 'खुलकर ड्रॉ करने के लिए पृष्ठ पर खींचें।',
      shape: 'आकृति बनाने के लिए पृष्ठ पर खींचें; दोनों हैंडल उसके सिरे ठीक करते हैं।',
      check: 'सही का निशान लगाने के लिए पृष्ठ पर क्लिक करें; हैंडल उसका आकार बदलता है।',
      cross: 'क्रॉस लगाने के लिए पृष्ठ पर क्लिक करें; हैंडल उसका आकार बदलता है।',
      image: 'कोई इमेज चुनें: वह पृष्ठ के बीच में रखी जाती है।',
    },
    prevPageAria: 'पिछला पृष्ठ',
    nextPageAria: 'अगला पृष्ठ',
    pageIndicator: (current, total) => `पृष्ठ ${current} / ${total}`,
    applyButton: 'लागू करें और डाउनलोड करें',
    busyApplying: 'आपके बदलाव लागू हो रहे हैं…',
    continueEditing: 'संपादन जारी रखें',
    removeElementAria: 'तत्व हटाएँ',
    editTextAria: 'टेक्स्ट सुधारें',
    decreaseSizeAria: 'आकार घटाएँ',
    increaseSizeAria: 'आकार बढ़ाएँ',
    clearPageConfirm: 'इस पृष्ठ पर जोड़ा गया सब कुछ मिटाएँ?',
    clearPageYes: 'सब मिटाएँ',
    cancel: 'रद्द करें',
    hintEditing: 'अपना टेक्स्ट लिखें। Esc या कहीं और क्लिक करने से वह पक्का हो जाता है; खाली छोड़ा गया बॉक्स अपने आप हट जाता है।',
    hintSelectedText: 'टेक्स्ट चुना गया है: हिलाने के लिए उसे खींचें या तीर कुंजियों का इस्तेमाल करें, सुधारने के लिए डबल-क्लिक करें, हटाने के लिए Delete दबाएँ।',
    hintSelected: 'तत्व चुना गया है: हिलाने के लिए उसे खींचें या तीर कुंजियों का इस्तेमाल करें, हटाने के लिए Delete दबाएँ।',
    addedImageAlt: 'पृष्ठ में जोड़ी गई इमेज',
    errors: {
      displayPage: 'यह पृष्ठ दिखाया नहीं जा सका।',
      encryptedEdit: 'यह फ़ाइल पासवर्ड से सुरक्षित है और संपादित नहीं की जा सकती।',
      openInvalid: 'यह PDF खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
      readImage: 'यह इमेज पढ़ी नहीं जा सकी।',
      applyFailed: 'आपके बदलाव इस दस्तावेज़ पर लागू नहीं किए जा सके। फिर से कोशिश करें।',
    },
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد تحريره',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    removeFileAria: 'إزالة',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    toolSelect: 'تحديد',
    toolText: 'نص',
    toolHighlight: 'تظليل',
    toolDraw: 'رسم',
    toolShape: 'شكل',
    toolCheck: 'علامة صح',
    toolCross: 'علامة ×',
    toolImage: 'صورة',
    fontSizeAria: 'حجم الخط',
    fontFamilyAria: 'الخط',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'غامق',
    colorAria: (hex) => `اللون ${hex}`,
    freeColorAria: 'لون مخصّص',
    highlightColorAria: 'لون التظليل',
    strokeWidthAria: 'سُمك الخط',
    strokeThin: 'رفيع',
    strokeMedium: 'متوسط',
    strokeThick: 'سميك',
    shapeKindAria: 'نوع الشكل',
    shapeRectangle: 'مستطيل',
    shapeEllipse: 'شكل بيضاوي',
    shapeLine: 'خط',
    shapeArrow: 'سهم',
    fillAria: 'التعبئة',
    fillNone: 'بلا',
    fillColor: 'لون',
    fillWhite: 'أبيض',
    whiteFillHintText:
      'يخفي المستطيل الأبيض منطقة ما بصريًا، لكنه لا يحذف النص الموجود تحته.',
    whiteFillHintBefore: 'للحذف الفعلي، استخدم',
    undoAria: 'التراجع عن آخر إجراء',
    redoAria: 'إعادة آخر إجراء تم التراجع عنه',
    clearPageAria: 'مسح كل شيء في الصفحة',
    hints: {
      select: 'انقر على عنصر لتحديده، ثم اسحبه لنقله؛ وتحذفه سلة المهملات أو مفتاح Delete.',
      text: 'انقر على منطقة فارغة للكتابة. انقر على نص موضوع مسبقًا لتحديده، وانقر نقرًا مزدوجًا لتصحيحه.',
      highlight: 'اسحب على الصفحة لرسم تظليل.',
      draw: 'اسحب على الصفحة للرسم الحر.',
      shape: 'اسحب على الصفحة لرسم الشكل؛ ويضبط المقبضان طرفيه.',
      check: 'انقر على الصفحة لوضع علامة صح؛ ويغيّر المقبض حجمها.',
      cross: 'انقر على الصفحة لوضع علامة ×؛ ويغيّر المقبض حجمها.',
      image: 'اختر صورة: تُوضَع في وسط الصفحة.',
    },
    prevPageAria: 'الصفحة السابقة',
    nextPageAria: 'الصفحة التالية',
    pageIndicator: (current, total) => `الصفحة ${current} / ${total}`,
    applyButton: 'تطبيق وتنزيل',
    busyApplying: 'جارٍ تطبيق تعديلاتك…',
    continueEditing: 'متابعة التحرير',
    removeElementAria: 'حذف العنصر',
    editTextAria: 'تصحيح النص',
    decreaseSizeAria: 'تصغير الحجم',
    increaseSizeAria: 'تكبير الحجم',
    clearPageConfirm: 'هل تريد مسح كل ما أضفته في هذه الصفحة؟',
    clearPageYes: 'مسح الكل',
    cancel: 'إلغاء',
    hintEditing: 'اكتب نصك. يؤكده Esc أو النقر في مكان آخر؛ والمربع المتروك فارغًا يختفي.',
    hintSelectedText: 'النص محدَّد: اسحبه أو استخدم مفاتيح الأسهم لنقله، وانقر نقرًا مزدوجًا لتصحيحه، واضغط Delete لحذفه.',
    hintSelected: 'العنصر محدَّد: اسحبه أو استخدم مفاتيح الأسهم لنقله، واضغط Delete لحذفه.',
    addedImageAlt: 'صورة مضافة إلى الصفحة',
    errors: {
      displayPage: 'تعذّر عرض هذه الصفحة.',
      encryptedEdit: 'هذا الملف محمي بكلمة مرور ولا يمكن تحريره.',
      openInvalid: 'تعذّر فتح ملف PDF هذا. تأكد من أنه ملف صالح.',
      readImage: 'تعذّرت قراءة هذه الصورة.',
      applyFailed: 'تعذّر تطبيق تعديلاتك على هذا المستند. أعد المحاولة.',
    },
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการแก้ไข',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    removeFileAria: 'นำออก',
    pageCountLabel: (n) => `${n} หน้า`,
    toolSelect: 'เลือก',
    toolText: 'ข้อความ',
    toolHighlight: 'ไฮไลต์',
    toolDraw: 'วาด',
    toolShape: 'รูปทรง',
    toolCheck: 'เครื่องหมายถูก',
    toolCross: 'กากบาท',
    toolImage: 'รูปภาพ',
    fontSizeAria: 'ขนาดแบบอักษร',
    fontFamilyAria: 'แบบอักษร',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'ตัวหนา',
    colorAria: (hex) => `สี ${hex}`,
    freeColorAria: 'สีที่กำหนดเอง',
    highlightColorAria: 'สีของไฮไลต์',
    strokeWidthAria: 'ความหนาของเส้น',
    strokeThin: 'บาง',
    strokeMedium: 'กลาง',
    strokeThick: 'หนา',
    shapeKindAria: 'ประเภทรูปทรง',
    shapeRectangle: 'สี่เหลี่ยม',
    shapeEllipse: 'วงรี',
    shapeLine: 'เส้น',
    shapeArrow: 'ลูกศร',
    fillAria: 'การเติมสี',
    fillNone: 'ไม่เติม',
    fillColor: 'สี',
    fillWhite: 'ขาว',
    whiteFillHintText:
      'สี่เหลี่ยมสีขาวปิดบังพื้นที่ให้มองไม่เห็น แต่ไม่ได้ลบข้อความที่อยู่ข้างใต้',
    whiteFillHintBefore: 'หากต้องการลบจริง ให้ใช้',
    undoAria: 'ยกเลิกการกระทำล่าสุด',
    redoAria: 'ทำซ้ำการกระทำที่ยกเลิก',
    clearPageAria: 'ล้างทั้งหมดบนหน้า',
    hints: {
      select: 'คลิกองค์ประกอบเพื่อเลือก แล้วลากเพื่อย้าย ถังขยะหรือปุ่ม Delete จะลบองค์ประกอบนั้น',
      text: 'คลิกบนพื้นที่ว่างเพื่อเขียน คลิกข้อความที่วางไว้แล้วเพื่อเลือก ดับเบิลคลิกเพื่อแก้ไข',
      highlight: 'ลากบนหน้าเพื่อสร้างไฮไลต์',
      draw: 'ลากบนหน้าเพื่อวาดอิสระ',
      shape: 'ลากบนหน้าเพื่อวาดรูปทรง จุดจับสองจุดปรับปลายทั้งสองด้าน',
      check: 'คลิกบนหน้าเพื่อวางเครื่องหมายถูก จุดจับใช้ปรับขนาด',
      cross: 'คลิกบนหน้าเพื่อวางกากบาท จุดจับใช้ปรับขนาด',
      image: 'เลือกรูปภาพ ระบบจะวางไว้กึ่งกลางหน้า',
    },
    prevPageAria: 'หน้าก่อนหน้า',
    nextPageAria: 'หน้าถัดไป',
    pageIndicator: (current, total) => `หน้า ${current} / ${total}`,
    applyButton: 'ใช้และดาวน์โหลด',
    busyApplying: 'กำลังใช้การแก้ไขของคุณ…',
    continueEditing: 'แก้ไขต่อ',
    removeElementAria: 'ลบองค์ประกอบ',
    editTextAria: 'แก้ไขข้อความ',
    decreaseSizeAria: 'ลดขนาด',
    increaseSizeAria: 'เพิ่มขนาด',
    clearPageConfirm: 'ลบทุกอย่างที่เพิ่มไว้ในหน้านี้ใช่หรือไม่',
    clearPageYes: 'ลบทั้งหมด',
    cancel: 'ยกเลิก',
    hintEditing: 'พิมพ์ข้อความของคุณ กด Esc หรือคลิกที่อื่นเพื่อยืนยัน กล่องที่เว้นว่างไว้จะหายไปเอง',
    hintSelectedText: 'เลือกข้อความแล้ว ลากหรือใช้ปุ่มลูกศรเพื่อย้าย ดับเบิลคลิกเพื่อแก้ไข กด Delete เพื่อลบ',
    hintSelected: 'เลือกองค์ประกอบแล้ว ลากหรือใช้ปุ่มลูกศรเพื่อย้าย กด Delete เพื่อลบ',
    addedImageAlt: 'รูปภาพที่เพิ่มลงในหน้า',
    errors: {
      displayPage: 'แสดงหน้านี้ไม่ได้',
      encryptedEdit: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและแก้ไขไม่ได้',
      openInvalid: 'เปิด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
      readImage: 'อ่านรูปภาพนี้ไม่ได้',
      applyFailed: 'ใช้การแก้ไขกับเอกสารนี้ไม่ได้ โปรดลองอีกครั้ง',
    },
  },
  ja: {
    dropLabel: 'ここに編集するPDFをドラッグ',
    dropHint: 'またはクリックしてファイルを選択',
    removeFileAria: '削除',
    pageCountLabel: (n) => `${n}ページ`,
    toolSelect: '選択',
    toolText: 'テキスト',
    toolHighlight: 'ハイライト',
    toolDraw: '描画',
    toolShape: '図形',
    toolCheck: 'チェックマーク',
    toolCross: '×印',
    toolImage: '画像',
    fontSizeAria: 'フォントサイズ',
    fontFamilyAria: 'フォント',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: '太字',
    colorAria: (hex) => `色 ${hex}`,
    freeColorAria: 'カスタムカラー',
    highlightColorAria: 'ハイライトの色',
    strokeWidthAria: '線の太さ',
    strokeThin: '細い',
    strokeMedium: '普通',
    strokeThick: '太い',
    shapeKindAria: '図形の種類',
    shapeRectangle: '四角形',
    shapeEllipse: '楕円',
    shapeLine: '線',
    shapeArrow: '矢印',
    fillAria: '塗りつぶし',
    fillNone: 'なし',
    fillColor: '色',
    fillWhite: '白',
    whiteFillHintText:
      '白い四角形は、領域を見た目上隠すだけです。下にあるテキストは削除されません。',
    whiteFillHintBefore: 'テキストを実際に削除するには、次のツールを使ってください：',
    undoAria: '直前の操作を取り消す',
    redoAria: '取り消した操作をやり直す',
    clearPageAria: 'ページ上のものをすべて消去',
    hints: {
      select: '要素をクリックして選択し、ドラッグして移動します。ごみ箱ボタンかDeleteキーで削除します。',
      text: '何もない場所をクリックして文字を入力します。配置済みのテキストはクリックで選択、ダブルクリックで修正できます。',
      highlight: 'ページ上をドラッグして、ハイライトを引きます。',
      draw: 'ページ上をドラッグして、自由に描画します。',
      shape: 'ページ上をドラッグして図形を描きます。2つのハンドルで両端を調整できます。',
      check: 'ページをクリックしてチェックマークを置きます。ハンドルでサイズを変えられます。',
      cross: 'ページをクリックして×印を置きます。ハンドルでサイズを変えられます。',
      image: '画像を選ぶと、ページの中央に配置されます。',
    },
    prevPageAria: '前のページ',
    nextPageAria: '次のページ',
    pageIndicator: (current, total) => `${current} / ${total}ページ`,
    applyButton: '適用してダウンロード',
    busyApplying: '変更を適用しています…',
    continueEditing: '編集を続ける',
    removeElementAria: '要素を削除',
    editTextAria: 'テキストを修正',
    decreaseSizeAria: 'サイズを小さく',
    increaseSizeAria: 'サイズを大きく',
    clearPageConfirm: 'このページに追加したものをすべて消去しますか？',
    clearPageYes: 'すべて消去',
    cancel: 'キャンセル',
    hintEditing: 'テキストを入力してください。Escキーか、ほかの場所をクリックすると確定します。空のままの枠は自動的に消えます。',
    hintSelectedText: 'テキストを選択中です。ドラッグか矢印キーで移動、ダブルクリックで修正、Deleteキーで削除できます。',
    hintSelected: '要素を選択中です。ドラッグか矢印キーで移動、Deleteキーで削除できます。',
    addedImageAlt: 'ページに追加した画像',
    errors: {
      displayPage: 'このページを表示できません。',
      encryptedEdit: 'このファイルはパスワードで保護されているため、編集できません。',
      openInvalid: 'このPDFを開けません。有効なファイルかどうかご確認ください。',
      readImage: 'この画像を読み取れません。',
      applyFailed: 'このドキュメントに変更を適用できませんでした。もう一度お試しください。',
    },
  },
  uk: {
    dropLabel: 'Перетягніть сюди PDF, який хочете редагувати',
    dropHint: 'або натисніть, щоб вибрати файли',
    removeFileAria: 'Видалити',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    toolSelect: 'Вибір',
    toolText: 'Текст',
    toolHighlight: 'Виділення',
    toolDraw: 'Малюнок',
    toolShape: 'Фігура',
    toolCheck: 'Галочка',
    toolCross: 'Хрестик',
    toolImage: 'Зображення',
    fontSizeAria: 'Розмір шрифту',
    fontFamilyAria: 'Шрифт',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Напівжирний',
    colorAria: (hex) => `Колір ${hex}`,
    freeColorAria: 'Власний колір',
    highlightColorAria: 'Колір виділення',
    strokeWidthAria: 'Товщина штриха',
    strokeThin: 'Тонкий',
    strokeMedium: 'Середній',
    strokeThick: 'Товстий',
    shapeKindAria: 'Тип фігури',
    shapeRectangle: 'Прямокутник',
    shapeEllipse: 'Еліпс',
    shapeLine: 'Лінія',
    shapeArrow: 'Стрілка',
    fillAria: 'Заливка',
    fillNone: 'Немає',
    fillColor: 'Колір',
    fillWhite: 'Білий',
    whiteFillHintText:
      'Білий прямокутник лише візуально закриває ділянку; текст під ним не видаляється.',
    whiteFillHintBefore: 'Для справжнього видалення скористайтеся',
    undoAria: 'Скасувати останню дію',
    redoAria: 'Повторити останню скасовану дію',
    clearPageAria: 'Стерти все на сторінці',
    hints: {
      select: 'Натисніть на елемент, щоб вибрати його, і перетягніть, щоб перемістити; кошик або клавіша Delete його видаляє.',
      text: 'Натисніть на порожнє місце, щоб писати. Натисніть на вже розміщений текст, щоб вибрати його; двічі клацніть, щоб виправити.',
      highlight: 'Перетягніть по сторінці, щоб провести виділення.',
      draw: 'Перетягніть по сторінці, щоб малювати від руки.',
      shape: 'Перетягніть по сторінці, щоб провести фігуру; дві ручки налаштовують її кінці.',
      check: 'Натисніть на сторінку, щоб поставити галочку; ручка змінює її розмір.',
      cross: 'Натисніть на сторінку, щоб поставити хрестик; ручка змінює його розмір.',
      image: 'Виберіть зображення: його буде розміщено по центру сторінки.',
    },
    prevPageAria: 'Попередня сторінка',
    nextPageAria: 'Наступна сторінка',
    pageIndicator: (current, total) => `Сторінка ${current} / ${total}`,
    applyButton: 'Застосувати й завантажити',
    busyApplying: 'Застосування Ваших змін…',
    continueEditing: 'Продовжити редагування',
    removeElementAria: 'Видалити елемент',
    editTextAria: 'Виправити текст',
    decreaseSizeAria: 'Зменшити розмір',
    increaseSizeAria: 'Збільшити розмір',
    clearPageConfirm: 'Стерти все, що додано на цій сторінці?',
    clearPageYes: 'Стерти все',
    cancel: 'Скасувати',
    hintEditing: 'Введіть текст. Esc чи натискання деінде підтверджує його; поле, залишене порожнім, зникає.',
    hintSelectedText: 'Текст вибрано: перетягніть його або перемістіть клавішами зі стрілками, двічі клацніть, щоб виправити, натисніть Delete, щоб видалити.',
    hintSelected: 'Елемент вибрано: перетягніть його або перемістіть клавішами зі стрілками, натисніть Delete, щоб видалити.',
    addedImageAlt: 'Зображення, додане до сторінки',
    errors: {
      displayPage: 'Не вдається показати цю сторінку.',
      encryptedEdit: 'Цей файл захищено паролем, і його не можна редагувати.',
      openInvalid: 'Не вдається відкрити цей PDF. Перевірте, чи це дійсний файл.',
      readImage: 'Не вдається прочитати це зображення.',
      applyFailed: 'Не вдалося застосувати Ваші зміни до цього документа. Спробуйте ще раз.',
    },
  },
  ko: {
    dropLabel: '편집할 PDF를 여기로 끌어다 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    removeFileAria: '제거',
    pageCountLabel: (n) => `${n}페이지`,
    toolSelect: '선택',
    toolText: '텍스트',
    toolHighlight: '강조',
    toolDraw: '그리기',
    toolShape: '도형',
    toolCheck: '체크 표시',
    toolCross: '가위표',
    toolImage: '이미지',
    fontSizeAria: '글꼴 크기',
    fontFamilyAria: '글꼴',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: '굵게',
    colorAria: (hex) => `색상 ${hex}`,
    freeColorAria: '사용자 지정 색상',
    highlightColorAria: '강조 색상',
    strokeWidthAria: '선 두께',
    strokeThin: '가늘게',
    strokeMedium: '보통',
    strokeThick: '굵게',
    shapeKindAria: '도형 종류',
    shapeRectangle: '사각형',
    shapeEllipse: '타원',
    shapeLine: '선',
    shapeArrow: '화살표',
    fillAria: '채우기',
    fillNone: '없음',
    fillColor: '색상',
    fillWhite: '흰색',
    whiteFillHintText:
      '흰색 사각형은 영역을 눈으로만 가릴 뿐이며, 그 아래의 텍스트는 삭제되지 않습니다.',
    whiteFillHintBefore: '실제로 삭제하려면 다음 도구를 사용하세요:',
    undoAria: '마지막 작업 취소',
    redoAria: '취소한 작업 다시 실행',
    clearPageAria: '페이지의 모든 요소 지우기',
    hints: {
      select: '요소를 클릭하여 선택한 다음 끌어서 이동하세요. 휴지통 버튼이나 Delete 키로 삭제합니다.',
      text: '빈 곳을 클릭하여 입력하세요. 이미 놓은 텍스트는 클릭하면 선택되고, 두 번 클릭하면 수정할 수 있습니다.',
      highlight: '페이지 위에서 끌어 강조 표시를 그리세요.',
      draw: '페이지 위에서 끌어 자유롭게 그리세요.',
      shape: '페이지 위에서 끌어 도형을 그리세요. 두 개의 핸들로 끝점을 조정할 수 있습니다.',
      check: '페이지를 클릭하여 체크 표시를 놓으세요. 핸들로 크기를 조정합니다.',
      cross: '페이지를 클릭하여 가위표를 놓으세요. 핸들로 크기를 조정합니다.',
      image: '이미지를 선택하세요. 페이지 가운데에 놓입니다.',
    },
    prevPageAria: '이전 페이지',
    nextPageAria: '다음 페이지',
    pageIndicator: (current, total) => `${current} / ${total}페이지`,
    applyButton: '적용하고 내려받기',
    busyApplying: '변경 사항을 적용하는 중…',
    continueEditing: '계속 편집',
    removeElementAria: '요소 삭제',
    editTextAria: '텍스트 수정',
    decreaseSizeAria: '크기 줄이기',
    increaseSizeAria: '크기 키우기',
    clearPageConfirm: '이 페이지에 추가한 내용을 모두 지우시겠습니까?',
    clearPageYes: '모두 지우기',
    cancel: '취소',
    hintEditing: '텍스트를 입력하세요. Esc 키를 누르거나 다른 곳을 클릭하면 확정됩니다. 비워 둔 상자는 자동으로 사라집니다.',
    hintSelectedText: '텍스트가 선택되었습니다. 끌거나 화살표 키로 이동하고, 두 번 클릭하여 수정하고, Delete 키로 삭제하세요.',
    hintSelected: '요소가 선택되었습니다. 끌거나 화살표 키로 이동하고, Delete 키로 삭제하세요.',
    addedImageAlt: '페이지에 추가한 이미지',
    errors: {
      displayPage: '이 페이지를 표시할 수 없습니다.',
      encryptedEdit: '이 파일은 비밀번호로 보호되어 있어 편집할 수 없습니다.',
      openInvalid: '이 PDF를 열 수 없습니다. 올바른 파일인지 확인해 주세요.',
      readImage: '이 이미지를 읽을 수 없습니다.',
      applyFailed: '이 문서에 변경 사항을 적용할 수 없습니다. 다시 시도해 주세요.',
    },
  },
  ru: {
    dropLabel: 'Перетащите PDF для редактирования',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    removeFileAria: 'Убрать',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    toolSelect: 'Выделение',
    toolText: 'Текст',
    toolHighlight: 'Выделить маркером',
    toolDraw: 'Рисунок',
    toolShape: 'Фигура',
    toolCheck: 'Галочка',
    toolCross: 'Крестик',
    toolImage: 'Изображение',
    fontSizeAria: 'Размер шрифта',
    fontFamilyAria: 'Шрифт',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Полужирный',
    colorAria: (hex) => `Цвет ${hex}`,
    freeColorAria: 'Свой цвет',
    highlightColorAria: 'Цвет выделения',
    strokeWidthAria: 'Толщина линии',
    strokeThin: 'Тонкая',
    strokeMedium: 'Средняя',
    strokeThick: 'Толстая',
    shapeKindAria: 'Тип фигуры',
    shapeRectangle: 'Прямоугольник',
    shapeEllipse: 'Эллипс',
    shapeLine: 'Линия',
    shapeArrow: 'Стрелка',
    fillAria: 'Заливка',
    fillNone: 'Без заливки',
    fillColor: 'Цвет',
    fillWhite: 'Белая',
    whiteFillHintText:
      'Белый прямоугольник визуально закрывает область, но не удаляет текст под ним.',
    whiteFillHintBefore: 'Чтобы удалить по-настоящему, используйте',
    undoAria: 'Отменить последнее действие',
    redoAria: 'Вернуть последнее отменённое действие',
    clearPageAria: 'Стереть всё на странице',
    hints: {
      select: 'Нажмите на элемент, чтобы выбрать его, и перетащите, чтобы переместить; корзина или клавиша Delete удаляет его.',
      text: 'Нажмите на свободное место, чтобы писать. Нажмите на уже размещённый текст, чтобы выбрать его; дважды щёлкните, чтобы исправить.',
      highlight: 'Проведите по странице, чтобы нанести выделение.',
      draw: 'Проведите по странице, чтобы рисовать свободно.',
      shape: 'Проведите по странице, чтобы нарисовать фигуру; две ручки корректируют её концы.',
      check: 'Нажмите на страницу, чтобы поставить галочку; ручка меняет её размер.',
      cross: 'Нажмите на страницу, чтобы поставить крестик; ручка меняет его размер.',
      image: 'Выберите изображение: оно помещается в центр страницы.',
    },
    prevPageAria: 'Предыдущая страница',
    nextPageAria: 'Следующая страница',
    pageIndicator: (current, total) => `Страница ${current} / ${total}`,
    applyButton: 'Применить и скачать',
    busyApplying: 'Применение ваших изменений…',
    continueEditing: 'Продолжить редактирование',
    removeElementAria: 'Удалить элемент',
    editTextAria: 'Исправить текст',
    decreaseSizeAria: 'Уменьшить размер',
    increaseSizeAria: 'Увеличить размер',
    clearPageConfirm: 'Стереть всё, что добавлено на этой странице?',
    clearPageYes: 'Стереть всё',
    cancel: 'Отмена',
    hintEditing: 'Введите текст. Esc или щелчок в другом месте подтверждает его; поле, оставленное пустым, исчезает.',
    hintSelectedText: 'Текст выбран: перетащите его или переместите клавишами со стрелками, дважды щёлкните, чтобы исправить, нажмите Delete, чтобы удалить.',
    hintSelected: 'Элемент выбран: перетащите его или переместите клавишами со стрелками, нажмите Delete, чтобы удалить.',
    addedImageAlt: 'Изображение, добавленное на страницу',
    errors: {
      displayPage: 'Не удалось отобразить эту страницу.',
      encryptedEdit: 'Этот файл защищён паролем и не может быть отредактирован.',
      openInvalid: 'Не удалось открыть этот PDF. Убедитесь, что это действительно исправный файл.',
      readImage: 'Не удалось прочитать это изображение.',
      applyFailed: 'Не удалось применить ваши изменения к этому документу. Повторите попытку.',
    },
  },
  zh: {
    dropLabel: '请放入要编辑的 PDF',
    dropHint: '或点击浏览您的文件',
    removeFileAria: '移除',
    pageCountLabel: (n) => `${n} 页`,
    toolSelect: '选择',
    toolText: '文字',
    toolHighlight: '高亮',
    toolDraw: '绘图',
    toolShape: '形状',
    toolCheck: '对勾',
    toolCross: '叉号',
    toolImage: '图片',
    fontSizeAria: '字号',
    fontFamilyAria: '字体',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: '粗体',
    colorAria: (hex) => `颜色 ${hex}`,
    freeColorAria: '自定义颜色',
    highlightColorAria: '高亮颜色',
    strokeWidthAria: '线条粗细',
    strokeThin: '细',
    strokeMedium: '中',
    strokeThick: '粗',
    shapeKindAria: '形状类型',
    shapeRectangle: '矩形',
    shapeEllipse: '椭圆',
    shapeLine: '直线',
    shapeArrow: '箭头',
    fillAria: '填充',
    fillNone: '无',
    fillColor: '颜色',
    fillWhite: '白色',
    whiteFillHintText:
      '白色矩形只是在视觉上遮住一块区域，并不会删除下面的文字。',
    whiteFillHintBefore: '若要真正删除，请使用',
    undoAria: '撤销上一步操作',
    redoAria: '恢复上一步被撤销的操作',
    clearPageAria: '清除本页的全部内容',
    hints: {
      select: '点击一个元素即可选中，拖动可移动；点击垃圾桶或按 Delete 键可将其删除。',
      text: '点击空白处即可输入。点击已放置的文字可将其选中，双击可修改。',
      highlight: '在页面上拖动，绘制高亮。',
      draw: '在页面上拖动，自由绘制。',
      shape: '在页面上拖动，绘制形状；两个手柄可调整其端点。',
      check: '点击页面放置对勾；拖动手柄可调整大小。',
      cross: '点击页面放置叉号；拖动手柄可调整大小。',
      image: '请选择一张图片：它会被放在页面中央。',
    },
    prevPageAria: '上一页',
    nextPageAria: '下一页',
    pageIndicator: (current, total) => `第 ${current} / ${total} 页`,
    applyButton: '应用并下载',
    busyApplying: '正在应用您的修改…',
    continueEditing: '继续编辑',
    removeElementAria: '删除该元素',
    editTextAria: '修改文字',
    decreaseSizeAria: '缩小',
    increaseSizeAria: '放大',
    clearPageConfirm: '要清除您在本页添加的全部内容吗？',
    clearPageYes: '全部清除',
    cancel: '取消',
    hintEditing: '请输入文字。按 Esc 或点击别处即可确认；留空的文本框会自动消失。',
    hintSelectedText: '已选中文字：拖动或使用方向键可移动，双击可修改，按 Delete 键可删除。',
    hintSelected: '已选中元素：拖动或使用方向键可移动，按 Delete 键可删除。',
    addedImageAlt: '添加到页面上的图片',
    errors: {
      displayPage: '无法显示此页面。',
      encryptedEdit: '此文件受密码保护，无法编辑。',
      openInvalid: '无法打开此 PDF。请确认它是有效的文件。',
      readImage: '无法读取这张图片。',
      applyFailed: '无法将您的修改应用到此文档。请重试。',
    },
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj plik PDF, który chcesz edytować',
    dropHint: 'albo kliknij, aby wybrać plik',
    removeFileAria: 'Usuń',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    toolSelect: 'Zaznaczenie',
    toolText: 'Tekst',
    toolHighlight: 'Zakreślacz',
    toolDraw: 'Rysunek',
    toolShape: 'Kształt',
    toolCheck: 'Znacznik wyboru',
    toolCross: 'Krzyżyk',
    toolImage: 'Obraz',
    fontSizeAria: 'Rozmiar czcionki',
    fontFamilyAria: 'Czcionka',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Pogrubienie',
    colorAria: (hex) => `Kolor ${hex}`,
    freeColorAria: 'Kolor niestandardowy',
    highlightColorAria: 'Kolor zakreślenia',
    strokeWidthAria: 'Grubość linii',
    strokeThin: 'Cienka',
    strokeMedium: 'Średnia',
    strokeThick: 'Gruba',
    shapeKindAria: 'Rodzaj kształtu',
    shapeRectangle: 'Prostokąt',
    shapeEllipse: 'Elipsa',
    shapeLine: 'Linia',
    shapeArrow: 'Strzałka',
    fillAria: 'Wypełnienie',
    fillNone: 'Brak',
    fillColor: 'Kolor',
    fillWhite: 'Biały',
    whiteFillHintText:
      'Biały prostokąt jedynie wizualnie zakrywa obszar; tekst pod spodem nie zostaje usunięty.',
    whiteFillHintBefore: 'Do faktycznego usunięcia użyj',
    undoAria: 'Cofnij ostatnią czynność',
    redoAria: 'Ponów ostatnią cofniętą czynność',
    clearPageAria: 'Wyczyść wszystko na stronie',
    hints: {
      select: 'Kliknij element, aby go zaznaczyć, a potem przeciągnij, aby go przenieść; kosz lub klawisz Delete go usuwa.',
      text: 'Kliknij puste miejsce, aby pisać. Kliknij wstawiony już tekst, aby go zaznaczyć; kliknij dwukrotnie, aby go poprawić.',
      highlight: 'Przeciągnij po stronie, aby narysować zakreślenie.',
      draw: 'Przeciągnij po stronie, aby rysować swobodnie.',
      shape: 'Przeciągnij po stronie, aby narysować kształt; dwa uchwyty pozwalają dostosować jego końce.',
      check: 'Kliknij stronę, aby umieścić znacznik wyboru; uchwyt zmienia jego rozmiar.',
      cross: 'Kliknij stronę, aby umieścić krzyżyk; uchwyt zmienia jego rozmiar.',
      image: 'Wybierz obraz: zostanie umieszczony na środku strony.',
    },
    prevPageAria: 'Poprzednia strona',
    nextPageAria: 'Następna strona',
    pageIndicator: (current, total) => `Strona ${current} / ${total}`,
    applyButton: 'Zastosuj i pobierz',
    busyApplying: 'Stosowanie zmian…',
    continueEditing: 'Kontynuuj edycję',
    removeElementAria: 'Usuń element',
    editTextAria: 'Popraw tekst',
    decreaseSizeAria: 'Zmniejsz rozmiar',
    increaseSizeAria: 'Zwiększ rozmiar',
    clearPageConfirm: 'Wyczyścić wszystko, co dodano na tej stronie?',
    clearPageYes: 'Wyczyść wszystko',
    cancel: 'Anuluj',
    hintEditing: 'Wpisz tekst. Esc albo kliknięcie w innym miejscu go zatwierdza; pole pozostawione puste znika.',
    hintSelectedText: 'Tekst zaznaczony: przeciągnij go lub przesuń klawiszami strzałek, kliknij dwukrotnie, aby go poprawić, naciśnij Delete, aby go usunąć.',
    hintSelected: 'Element zaznaczony: przeciągnij go lub przesuń klawiszami strzałek, naciśnij Delete, aby go usunąć.',
    addedImageAlt: 'Obraz dodany do strony',
    errors: {
      displayPage: 'Nie można wyświetlić tej strony.',
      encryptedEdit: 'Ten plik jest zabezpieczony hasłem i nie można go edytować.',
      openInvalid: 'Nie można otworzyć tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
      readImage: 'Nie można odczytać tego obrazu.',
      applyFailed: 'Nie udało się zastosować zmian do tego dokumentu. Spróbuj ponownie.',
    },
  },
  tr: {
    dropLabel: 'Düzenlemek istediğiniz PDF’i buraya sürükleyin',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    removeFileAria: 'Kaldır',
    pageCountLabel: (n) => `${n} sayfa`,
    toolSelect: 'Seçim',
    toolText: 'Metin',
    toolHighlight: 'Vurgula',
    toolDraw: 'Çizim',
    toolShape: 'Şekil',
    toolCheck: 'Onay işareti',
    toolCross: 'Çarpı',
    toolImage: 'Görsel',
    fontSizeAria: 'Yazı tipi boyutu',
    fontFamilyAria: 'Yazı tipi',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Kalın',
    colorAria: (hex) => `Renk ${hex}`,
    freeColorAria: 'Özel renk',
    highlightColorAria: 'Vurgu rengi',
    strokeWidthAria: 'Çizgi kalınlığı',
    strokeThin: 'İnce',
    strokeMedium: 'Orta',
    strokeThick: 'Kalın',
    shapeKindAria: 'Şekil türü',
    shapeRectangle: 'Dikdörtgen',
    shapeEllipse: 'Elips',
    shapeLine: 'Çizgi',
    shapeArrow: 'Ok',
    fillAria: 'Dolgu',
    fillNone: 'Yok',
    fillColor: 'Renk',
    fillWhite: 'Beyaz',
    whiteFillHintText:
      'Beyaz bir dikdörtgen bir alanı yalnızca görsel olarak kapatır; altındaki metin silinmez.',
    whiteFillHintBefore: 'Gerçek bir silme için şunu kullanın:',
    undoAria: 'Son işlemi geri al',
    redoAria: 'Geri alınan son işlemi yinele',
    clearPageAria: 'Sayfadaki her şeyi sil',
    hints: {
      select: 'Seçmek için bir öğeye tıklayın, taşımak için sürükleyin; çöp kutusu veya Delete tuşu onu siler.',
      text: 'Yazmak için boş bir alana tıklayın. Yerleştirilmiş bir metni seçmek için ona tıklayın, düzeltmek için çift tıklayın.',
      highlight: 'Bir vurgu çizmek için sayfa üzerinde sürükleyin.',
      draw: 'Serbestçe çizmek için sayfa üzerinde sürükleyin.',
      shape: 'Şekli çizmek için sayfa üzerinde sürükleyin; iki tutamaç uçlarını ayarlar.',
      check: 'Bir onay işareti yerleştirmek için sayfaya tıklayın; tutamaç onu yeniden boyutlandırır.',
      cross: 'Bir çarpı yerleştirmek için sayfaya tıklayın; tutamaç onu yeniden boyutlandırır.',
      image: 'Bir görsel seçin: sayfanın ortasına yerleştirilir.',
    },
    prevPageAria: 'Önceki sayfa',
    nextPageAria: 'Sonraki sayfa',
    pageIndicator: (current, total) => `Sayfa ${current} / ${total}`,
    applyButton: 'Uygula ve indir',
    busyApplying: 'Değişiklikleriniz uygulanıyor…',
    continueEditing: 'Düzenlemeye devam et',
    removeElementAria: 'Öğeyi sil',
    editTextAria: 'Metni düzelt',
    decreaseSizeAria: 'Boyutu küçült',
    increaseSizeAria: 'Boyutu büyüt',
    clearPageConfirm: 'Bu sayfaya eklediğiniz her şey silinsin mi?',
    clearPageYes: 'Tümünü sil',
    cancel: 'İptal',
    hintEditing: 'Metninizi yazın. Esc veya başka bir yere tıklamak metni onaylar; boş bırakılan kutu kendiliğinden kaybolur.',
    hintSelectedText: 'Metin seçildi: taşımak için sürükleyin veya ok tuşlarını kullanın, düzeltmek için çift tıklayın, silmek için Delete tuşuna basın.',
    hintSelected: 'Öğe seçildi: taşımak için sürükleyin veya ok tuşlarını kullanın, silmek için Delete tuşuna basın.',
    addedImageAlt: 'Sayfaya eklenen görsel',
    errors: {
      displayPage: 'Bu sayfa görüntülenemiyor.',
      encryptedEdit: 'Bu dosya parola korumalı ve düzenlenemiyor.',
      openInvalid: 'Bu PDF açılamıyor. Geçerli bir dosya olduğundan emin olun.',
      readImage: 'Bu görsel okunamıyor.',
      applyFailed: 'Değişiklikleriniz bu belgeye uygulanamadı. Lütfen tekrar deneyin.',
    },
  },
  id: {
    dropLabel: 'Seret PDF yang ingin diedit ke sini',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    removeFileAria: 'Hapus',
    pageCountLabel: (n) => `${n} halaman`,
    toolSelect: 'Pilih',
    toolText: 'Teks',
    toolHighlight: 'Sorot',
    toolDraw: 'Gambar',
    toolShape: 'Bentuk',
    toolCheck: 'Tanda centang',
    toolCross: 'Silang',
    toolImage: 'Gambar',
    fontSizeAria: 'Ukuran font',
    fontFamilyAria: 'Font',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Tebal',
    colorAria: (hex) => `Warna ${hex}`,
    freeColorAria: 'Warna kustom',
    highlightColorAria: 'Warna sorotan',
    strokeWidthAria: 'Ketebalan garis',
    strokeThin: 'Tipis',
    strokeMedium: 'Sedang',
    strokeThick: 'Tebal',
    shapeKindAria: 'Jenis bentuk',
    shapeRectangle: 'Persegi',
    shapeEllipse: 'Elips',
    shapeLine: 'Garis',
    shapeArrow: 'Panah',
    fillAria: 'Isian',
    fillNone: 'Tidak ada',
    fillColor: 'Warna',
    fillWhite: 'Putih',
    whiteFillHintText:
      'Persegi putih hanya menutupi area secara visual; teks di bawahnya tidak dihapus.',
    whiteFillHintBefore: 'Untuk penghapusan yang sesungguhnya, gunakan',
    undoAria: 'Batalkan tindakan terakhir',
    redoAria: 'Ulangi tindakan terakhir yang dibatalkan',
    clearPageAria: 'Hapus semua di halaman',
    hints: {
      select: 'Klik sebuah elemen untuk memilihnya, lalu seret untuk memindahkannya; ikon tempat sampah atau tombol Delete menghapusnya.',
      text: 'Klik area kosong untuk menulis. Klik teks yang sudah ditempatkan untuk memilihnya, klik dua kali untuk memperbaikinya.',
      highlight: 'Seret pada halaman untuk menggambar sorotan.',
      draw: 'Seret pada halaman untuk menggambar bebas.',
      shape: 'Seret pada halaman untuk menggambar bentuk; kedua gagang mengatur ujung-ujungnya.',
      check: 'Klik pada halaman untuk menempatkan tanda centang; gagangnya mengubah ukurannya.',
      cross: 'Klik pada halaman untuk menempatkan tanda silang; gagangnya mengubah ukurannya.',
      image: 'Pilih gambar: gambar akan ditempatkan di tengah halaman.',
    },
    prevPageAria: 'Halaman sebelumnya',
    nextPageAria: 'Halaman berikutnya',
    pageIndicator: (current, total) => `Halaman ${current} / ${total}`,
    applyButton: 'Terapkan dan unduh',
    busyApplying: 'Menerapkan perubahan Anda…',
    continueEditing: 'Lanjutkan pengeditan',
    removeElementAria: 'Hapus elemen',
    editTextAria: 'Perbaiki teks',
    decreaseSizeAria: 'Perkecil ukuran',
    increaseSizeAria: 'Perbesar ukuran',
    clearPageConfirm: 'Hapus semua yang Anda tambahkan di halaman ini?',
    clearPageYes: 'Hapus semua',
    cancel: 'Batal',
    hintEditing: 'Tulis teks Anda. Esc atau klik di tempat lain mengonfirmasinya; kotak yang dibiarkan kosong akan hilang.',
    hintSelectedText: 'Teks dipilih: seret atau gunakan tombol panah untuk memindahkannya, klik dua kali untuk memperbaikinya, tekan Delete untuk menghapusnya.',
    hintSelected: 'Elemen dipilih: seret atau gunakan tombol panah untuk memindahkannya, tekan Delete untuk menghapusnya.',
    addedImageAlt: 'Gambar ditambahkan ke halaman',
    errors: {
      displayPage: 'Halaman ini tidak dapat ditampilkan.',
      encryptedEdit: 'Berkas ini dilindungi kata sandi dan tidak dapat diedit.',
      openInvalid: 'PDF ini tidak dapat dibuka. Periksa apakah berkas ini valid.',
      readImage: 'Gambar ini tidak dapat dibaca.',
      applyFailed: 'Perubahan Anda tidak dapat diterapkan ke dokumen ini. Coba lagi.',
    },
  },
  nl: {
    dropLabel: 'Sleep hier de PDF die u wilt bewerken',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    removeFileAria: 'Verwijderen',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'pagina' : 'pagina’s'}`,
    toolSelect: 'Selectie',
    toolText: 'Tekst',
    toolHighlight: 'Markeren',
    toolDraw: 'Tekenen',
    toolShape: 'Vorm',
    toolCheck: 'Vinkje',
    toolCross: 'Kruis',
    toolImage: 'Afbeelding',
    fontSizeAria: 'Lettergrootte',
    fontFamilyAria: 'Lettertype',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Vet',
    colorAria: (hex) => `Kleur ${hex}`,
    freeColorAria: 'Aangepaste kleur',
    highlightColorAria: 'Markeerkleur',
    strokeWidthAria: 'Lijndikte',
    strokeThin: 'Dun',
    strokeMedium: 'Gemiddeld',
    strokeThick: 'Dik',
    shapeKindAria: 'Type vorm',
    shapeRectangle: 'Rechthoek',
    shapeEllipse: 'Ellips',
    shapeLine: 'Lijn',
    shapeArrow: 'Pijl',
    fillAria: 'Vulling',
    fillNone: 'Geen',
    fillColor: 'Kleur',
    fillWhite: 'Wit',
    whiteFillHintText:
      'Een witte rechthoek dekt een gebied alleen visueel af; de tekst eronder wordt niet verwijderd.',
    whiteFillHintBefore: 'Gebruik voor een echte verwijdering',
    undoAria: 'Laatste actie ongedaan maken',
    redoAria: 'Ongedaan gemaakte actie opnieuw uitvoeren',
    clearPageAria: 'Alles op de pagina wissen',
    hints: {
      select: 'Klik op een element om het te selecteren en sleep het om het te verplaatsen; de prullenbak of de Delete-toets verwijdert het.',
      text: 'Klik op een lege plek om te typen. Klik op een geplaatste tekst om die te selecteren; dubbelklik om de tekst te verbeteren.',
      highlight: 'Sleep over de pagina om een markering te trekken.',
      draw: 'Sleep over de pagina om vrij te tekenen.',
      shape: 'Sleep over de pagina om de vorm te trekken; de twee grepen passen de uiteinden aan.',
      check: 'Klik op de pagina om een vinkje te plaatsen; de greep verandert de grootte.',
      cross: 'Klik op de pagina om een kruis te plaatsen; de greep verandert de grootte.',
      image: 'Kies een afbeelding: deze wordt in het midden van de pagina geplaatst.',
    },
    prevPageAria: 'Vorige pagina',
    nextPageAria: 'Volgende pagina',
    pageIndicator: (current, total) => `Pagina ${current} / ${total}`,
    applyButton: 'Toepassen en downloaden',
    busyApplying: 'Uw wijzigingen worden toegepast…',
    continueEditing: 'Verder bewerken',
    removeElementAria: 'Element verwijderen',
    editTextAria: 'Tekst verbeteren',
    decreaseSizeAria: 'Verkleinen',
    increaseSizeAria: 'Vergroten',
    clearPageConfirm: 'Alles wissen wat u op deze pagina hebt toegevoegd?',
    clearPageYes: 'Alles wissen',
    cancel: 'Annuleren',
    hintEditing: 'Typ uw tekst. Esc of een klik elders bevestigt de tekst; een leeg gelaten vak verdwijnt.',
    hintSelectedText: 'Tekst geselecteerd: sleep de tekst of gebruik de pijltjestoetsen om te verplaatsen, dubbelklik om te verbeteren, Delete om te verwijderen.',
    hintSelected: 'Element geselecteerd: sleep het of gebruik de pijltjestoetsen om het te verplaatsen, Delete om het te verwijderen.',
    addedImageAlt: 'Afbeelding toegevoegd aan de pagina',
    errors: {
      displayPage: 'Deze pagina kan niet worden weergegeven.',
      encryptedEdit: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden bewerkt.',
      openInvalid: 'Deze PDF kan niet worden geopend. Controleer of het een geldig bestand is.',
      readImage: 'Deze afbeelding kan niet worden gelezen.',
      applyFailed: 'Uw wijzigingen kunnen niet op dit document worden toegepast. Probeer het opnieuw.',
    },
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần chỉnh sửa vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    removeFileAria: 'Gỡ bỏ',
    pageCountLabel: (n) => `${n} trang`,
    toolSelect: 'Chọn',
    toolText: 'Văn bản',
    toolHighlight: 'Đánh dấu',
    toolDraw: 'Vẽ',
    toolShape: 'Hình dạng',
    toolCheck: 'Dấu tích',
    toolCross: 'Dấu X',
    toolImage: 'Hình ảnh',
    fontSizeAria: 'Cỡ chữ',
    fontFamilyAria: 'Phông chữ',
    fontHelvetica: 'Helvetica',
    fontTimes: 'Times',
    fontCourier: 'Courier',
    boldLabel: 'Đậm',
    colorAria: (hex) => `Màu ${hex}`,
    freeColorAria: 'Màu tùy chỉnh',
    highlightColorAria: 'Màu đánh dấu',
    strokeWidthAria: 'Độ dày nét vẽ',
    strokeThin: 'Mỏng',
    strokeMedium: 'Vừa',
    strokeThick: 'Dày',
    shapeKindAria: 'Loại hình dạng',
    shapeRectangle: 'Hình chữ nhật',
    shapeEllipse: 'Hình elip',
    shapeLine: 'Đường thẳng',
    shapeArrow: 'Mũi tên',
    fillAria: 'Tô màu',
    fillNone: 'Không',
    fillColor: 'Màu',
    fillWhite: 'Trắng',
    whiteFillHintText:
      'Một hình chữ nhật trắng chỉ che khuất một vùng về mặt hình ảnh; văn bản bên dưới không bị xóa.',
    whiteFillHintBefore: 'Để xóa thật sự, hãy dùng',
    undoAria: 'Hoàn tác thao tác cuối',
    redoAria: 'Làm lại thao tác vừa hoàn tác',
    clearPageAria: 'Xóa toàn bộ nội dung trên trang',
    hints: {
      select: 'Nhấp vào một phần tử để chọn, rồi kéo để di chuyển; biểu tượng thùng rác hoặc phím Delete sẽ xóa nó.',
      text: 'Nhấp vào vùng trống để gõ. Nhấp vào văn bản đã đặt để chọn, nhấp đúp để sửa.',
      highlight: 'Kéo trên trang để vẽ một vùng đánh dấu.',
      draw: 'Kéo trên trang để vẽ tự do.',
      shape: 'Kéo trên trang để vẽ hình dạng; hai tay cầm điều chỉnh hai đầu của nó.',
      check: 'Nhấp vào trang để đặt một dấu tích; tay cầm giúp đổi kích thước.',
      cross: 'Nhấp vào trang để đặt một dấu X; tay cầm giúp đổi kích thước.',
      image: 'Chọn một hình ảnh: hình sẽ được đặt ở giữa trang.',
    },
    prevPageAria: 'Trang trước',
    nextPageAria: 'Trang sau',
    pageIndicator: (current, total) => `Trang ${current} / ${total}`,
    applyButton: 'Áp dụng và tải xuống',
    busyApplying: 'Đang áp dụng các thay đổi của bạn…',
    continueEditing: 'Tiếp tục chỉnh sửa',
    removeElementAria: 'Xóa phần tử',
    editTextAria: 'Sửa văn bản',
    decreaseSizeAria: 'Giảm kích thước',
    increaseSizeAria: 'Tăng kích thước',
    clearPageConfirm: 'Xóa mọi thứ bạn đã thêm trên trang này?',
    clearPageYes: 'Xóa tất cả',
    cancel: 'Hủy',
    hintEditing: 'Gõ văn bản của bạn. Nhấn Esc hoặc nhấp ra ngoài để xác nhận; ô để trống sẽ tự biến mất.',
    hintSelectedText: 'Đã chọn văn bản: kéo hoặc dùng các phím mũi tên để di chuyển, nhấp đúp để sửa, nhấn Delete để xóa.',
    hintSelected: 'Đã chọn phần tử: kéo hoặc dùng các phím mũi tên để di chuyển, nhấn Delete để xóa.',
    addedImageAlt: 'Hình ảnh đã thêm vào trang',
    errors: {
      displayPage: 'Không thể hiển thị trang này.',
      encryptedEdit: 'Tệp này được bảo vệ bằng mật khẩu và không thể chỉnh sửa.',
      openInvalid: 'Không thể mở tệp PDF này. Hãy kiểm tra đây là tệp hợp lệ.',
      readImage: 'Không thể đọc hình ảnh này.',
      applyFailed: 'Không thể áp dụng các thay đổi của bạn vào tài liệu này. Hãy thử lại.',
    },
  },
}

interface BaseElement {
  id: string
  pageIndex: number
}
/**
 * Texte ajouté : (x, y) est le coin haut gauche du bloc, en fraction de la
 * page. `w` et `h` ne se règlent pas à la main : ils suivent le texte (plus
 * longue ligne, nombre de lignes) et sont recalculés par `ajusterTexte` à
 * chaque frappe ou changement de police — une zone de texte n'a donc ni
 * retour à la ligne automatique ni texte caché par un cadre trop petit, et le
 * PDF produit place chaque ligne exactement où l'écran la montre.
 */
interface TextElement extends BaseElement {
  type: 'text'
  x: number
  y: number
  w: number
  h: number
  value: string
  fontSize: number
  color: string
  fontFamily: FontFamily
  bold: boolean
}
interface HighlightElement extends BaseElement {
  type: 'highlight'
  x: number
  y: number
  w: number
  h: number
  /** Couleur du surlignage ; HIGHLIGHT_COLOR (jaune) reste la valeur par défaut. */
  color: string
}
interface DrawElement extends BaseElement {
  type: 'draw'
  points: { x: number; y: number }[]
  color: string
  strokeWidth: number
}
interface ImageElement extends BaseElement {
  type: 'image'
  x: number
  y: number
  w: number
  h: number
  dataUrl: string
  ratio: number
}
/**
 * Forme géométrique définie par exactement deux points : les deux coins
 * opposés pour un rectangle ou une ellipse, les deux extrémités pour une
 * ligne ou une flèche (l'ordre compte alors, pour la pointe). Ce modèle à
 * deux points, identique à celui d'un DrawElement, permet de réutiliser le
 * même déplacement (translation des deux points) tout en donnant à chaque
 * extrémité sa propre poignée de redimensionnement.
 */
interface ShapeElement extends BaseElement {
  type: 'shape'
  shapeKind: ShapeKind
  points: { x: number; y: number }[]
  color: string
  strokeWidth: number
  fill: ShapeFill
}
/** Coche ou croix : gabarit à trait fixe posé d'un clic, boîte englobante redimensionnable comme un surlignage. */
interface MarkElement extends BaseElement {
  type: 'mark'
  kind: 'coche' | 'croix'
  x: number
  y: number
  w: number
  h: number
  color: string
}
type AnyElement = TextElement | HighlightElement | DrawElement | ImageElement | ShapeElement | MarkElement

interface DragState {
  id: string
  mode: 'move' | 'resize' | 'point'
  startRel: { x: number; y: number }
  /** Position du pointeur à l'écran au début du geste : sert à distinguer un clic d'un glissement. */
  startClient: { x: number; y: number }
  /** Le pointeur a dépassé le seuil : c'est un glissement, plus un clic. */
  bouge: boolean
  /** L'élément était déjà sélectionné avant ce geste : un second clic sans glissement rouvre alors un texte en saisie. */
  etaitSelectionne: boolean
  originX: number
  originY: number
  originW: number
  originH: number
  originPoints?: { x: number; y: number }[]
  /** Pour `mode: 'point'` : quelle extrémité (0 ou 1) d'une forme est déplacée. */
  pointIndex?: 0 | 1
  /** Instantané de `elements` au tout début du geste — sert à savoir, à la fin, si quelque chose a réellement bougé et à alimenter l'historique « Annuler ». */
  snapshot: AnyElement[]
}

/** Saisie en cours dans une zone de texte : son identifiant et l'état de `elements` juste avant qu'elle commence. */
interface SessionSaisie {
  id: string
  snapshot: AnyElement[]
}

let idCounter = 1
/** Identifiant unique d'un élément, même si le module est rechargé pendant qu'un document est ouvert. */
function newId(): string {
  return `el-${Date.now().toString(36)}-${idCounter++}`
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v))
}
function clamp01(v: number): number {
  return clamp(v, 0, 1)
}

/** Élément dont la géométrie se décrit par une boîte (x, y, w, h) plutôt que par des points. */
function estElementBoite(
  el: AnyElement,
): el is TextElement | HighlightElement | ImageElement | MarkElement {
  return el.type === 'text' || el.type === 'highlight' || el.type === 'image' || el.type === 'mark'
}

/** Boîte englobante d'un élément, en fractions de la page. */
function boiteDe(el: AnyElement): { x: number; y: number; w: number; h: number } {
  if (el.type === 'draw' || el.type === 'shape') {
    const xs = el.points.map((p) => p.x)
    const ys = el.points.map((p) => p.y)
    const x = Math.min(...xs)
    const y = Math.min(...ys)
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }
  }
  return { x: el.x, y: el.y, w: el.w, h: el.h }
}

/**
 * Déplace un élément de (dx, dy) à partir d'une géométrie d'origine, sans le
 * laisser sortir de la page : un tracé ou une forme se déplace d'un bloc (le
 * décalage est borné pour toute la boîte, les points ne sont jamais écrasés
 * un à un contre le bord).
 */
function deplacerDepuis(
  item: AnyElement,
  origine: { x: number; y: number; points?: { x: number; y: number }[] },
  dx: number,
  dy: number,
): AnyElement {
  if (item.type === 'draw' || item.type === 'shape') {
    const points = origine.points ?? item.points
    const xs = points.map((p) => p.x)
    const ys = points.map((p) => p.y)
    const ddx = clamp(dx, -Math.min(...xs), 1 - Math.max(...xs))
    const ddy = clamp(dy, -Math.min(...ys), 1 - Math.max(...ys))
    return { ...item, points: points.map((p) => ({ x: p.x + ddx, y: p.y + ddy })) }
  }
  return {
    ...item,
    x: clamp(origine.x + dx, 0, Math.max(0, 1 - item.w)),
    y: clamp(origine.y + dy, 0, Math.max(0, 1 - item.h)),
  }
}

/**
 * Compare la géométrie utile (position, taille ou tracé) d'un même élément
 * entre deux instantanés — sert à savoir si un geste (déplacement,
 * redimensionnement, poignée de forme) a réellement modifié quelque chose
 * avant d'en faire une étape d'historique ; un simple clic de sélection, qui
 * ne bouge rien, ne doit jamais en créer une.
 */
function geometrieChangee(avant: AnyElement | undefined, apres: AnyElement | undefined): boolean {
  if (!avant || !apres) return avant !== apres
  if (avant.type === 'draw' && apres.type === 'draw') {
    return JSON.stringify(avant.points) !== JSON.stringify(apres.points)
  }
  if (avant.type === 'shape' && apres.type === 'shape') {
    return JSON.stringify(avant.points) !== JSON.stringify(apres.points)
  }
  if (estElementBoite(avant) && estElementBoite(apres)) {
    return avant.x !== apres.x || avant.y !== apres.y || avant.w !== apres.w || avant.h !== apres.h
  }
  // Types différents pour un même id : ne devrait pas arriver, mais par
  // prudence on considère alors que quelque chose a changé.
  return true
}

/**
 * Garde les événements du pointeur sur l'élément saisi pendant tout le geste.
 * Un navigateur peut refuser la capture (pointeur déjà relâché) : le geste
 * continue alors sans elle plutôt que d'échouer.
 */
function capturerPointeur(e: React.PointerEvent<HTMLElement>): void {
  try {
    e.currentTarget.setPointerCapture(e.pointerId)
  } catch {
    // capture refusée : sans conséquence pour un simple clic
  }
}

/** `rgb` est injecté par l'appelant : pdf-lib n'est chargé qu'au premier usage (voir apply()). */
function hexToRgb01(hex: string, rgb: Awaited<ReturnType<typeof chargerPdfLib>>['rgb']) {
  const n = parseInt(hex.slice(1), 16)
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

/** Remplace les caractères hors de la plage encodable par Helvetica/WinAnsi par '?'. */
function sanitizeForHelvetica(line: string): string {
  return Array.from(line)
    .map((ch) => {
      const code = ch.codePointAt(0) ?? 63
      return code >= 0x20 && code <= 0xff && code !== 0x7f ? ch : '?'
    })
    .join('')
}

function toSvgPoints(points: { x: number; y: number }[], w: number, h: number): string {
  return points.map((p) => `${p.x * w},${p.y * h}`).join(' ')
}

// ---------------------------------------------------------------------------
// Mesure du texte : l'écran et le PDF doivent poser chaque ligne au même
// endroit. Le navigateur dessine l'aperçu ; pdf-lib dessine le fichier. Les
// deux s'accordent sur trois choses mesurées ici : la largeur d'une ligne, la
// hauteur d'une ligne (corps × INTERLIGNE) et la place de la ligne de base
// dans cette hauteur.
// ---------------------------------------------------------------------------

let contexteMesure: CanvasRenderingContext2D | null | undefined
function obtenirContexteMesure(): CanvasRenderingContext2D | null {
  if (contexteMesure === undefined) {
    contexteMesure = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d')
    // Sans crénage, comme pdf-lib : les chasses d'Helvetica, de Times et de
    // Courier sont alors celles du PDF, au centième de point.
    if (contexteMesure && 'fontKerning' in contexteMesure) contexteMesure.fontKerning = 'none'
  }
  return contexteMesure
}

function policeCss(famille: FontFamily, gras: boolean, taillePx: number): string {
  return `${gras ? 700 : 400} ${taillePx}px ${FONT_CSS[famille]}`
}

/** Largeur d'une ligne, en points, telle que le navigateur la dessine. */
function largeurLigne(ligne: string, famille: FontFamily, gras: boolean, corps: number): number {
  const ctx = obtenirContexteMesure()
  if (!ctx) return ligne.length * corps * 0.5
  ctx.font = policeCss(famille, gras, 100)
  return (ctx.measureText(ligne).width * corps) / 100
}

/** Largeur (plus longue ligne) et hauteur (nombre de lignes) d'un texte, en points. */
function mesurerTexte(el: Pick<TextElement, 'value' | 'fontSize' | 'fontFamily' | 'bold'>): {
  largeur: number
  hauteur: number
} {
  const lignes = el.value.split('\n')
  let largeur = 0
  for (const ligne of lignes) largeur = Math.max(largeur, largeurLigne(ligne, el.fontFamily, el.bold, el.fontSize))
  return { largeur, hauteur: lignes.length * INTERLIGNE * el.fontSize }
}

const cacheLigneBase = new Map<string, number>()
/**
 * Distance entre le haut d'une ligne et sa ligne de base, en fraction du
 * corps, telle que le navigateur la place avec `line-height: INTERLIGNE` :
 * demi-interlignage + ascendante de la police. Mesurée une fois par police
 * (Helvetica du Mac, Arial de Windows et Liberation Sans de Linux n'ont pas la
 * même ascendante) ; l'export s'en sert pour écrire la ligne de base au point
 * exact où l'écran la montre.
 */
function ratioLigneBase(famille: FontFamily, gras: boolean): number {
  const cle = `${famille}:${gras}`
  const connu = cacheLigneBase.get(cle)
  if (connu !== undefined) return connu
  let ascendante = 0.905
  let descendante = 0.212
  const ctx = obtenirContexteMesure()
  if (ctx) {
    ctx.font = policeCss(famille, gras, 100)
    const m = ctx.measureText('Hg')
    if (Number.isFinite(m.fontBoundingBoxAscent) && Number.isFinite(m.fontBoundingBoxDescent)) {
      ascendante = m.fontBoundingBoxAscent / 100
      descendante = m.fontBoundingBoxDescent / 100
    }
  }
  const ratio = (INTERLIGNE - (ascendante + descendante)) / 2 + ascendante
  if (ctx) cacheLigneBase.set(cle, ratio)
  return ratio
}

/** Sens d'écriture d'un texte : celui de sa première lettre (arabe, hébreu : de droite à gauche), comme `dir="auto"`. */
function estTexteRtl(texte: string): boolean {
  for (const ch of texte) {
    const c = ch.codePointAt(0) ?? 0
    if ((c >= 0x590 && c <= 0x8ff) || (c >= 0xfb1d && c <= 0xfdff) || (c >= 0xfe70 && c <= 0xfeff)) return true
    if (/\p{L}/u.test(ch)) return false
  }
  return false
}

/**
 * Recalcule la boîte d'un texte d'après son contenu et le garde dans la page.
 * Un texte de droite à gauche grandit vers la gauche : son bord droit, là où
 * la saisie commence, ne bouge pas.
 */
function ajusterTexte(el: TextElement, page: { width: number; height: number }): TextElement {
  const { largeur, hauteur } = mesurerTexte(el)
  const w = largeur / page.width
  const h = hauteur / page.height
  const x = estTexteRtl(el.value) ? el.x + el.w - w : el.x
  return { ...el, w, h, x: clamp(x, 0, Math.max(0, 1 - w)), y: clamp(el.y, 0, Math.max(0, 1 - h)) }
}

/** Taille de police voisine dans la liste proposée (-1 : plus petite, +1 : plus grande). */
function tailleVoisine(actuelle: number, sens: -1 | 1): number {
  if (sens > 0) return FONT_SIZES.find((n) => n > actuelle) ?? actuelle
  return [...FONT_SIZES].reverse().find((n) => n < actuelle) ?? actuelle
}

/**
 * Segments d'une coche ou d'une croix, en coordonnées relatives (0–1) à
 * l'intérieur de leur boîte englobante — dessinés au trait, jamais en
 * police, pour rester lisibles à n'importe quelle taille.
 */
const TRAITS_MARQUE: Record<'coche' | 'croix', [{ x: number; y: number }, { x: number; y: number }][]> = {
  coche: [
    [
      { x: 0.05, y: 0.55 },
      { x: 0.38, y: 0.9 },
    ],
    [
      { x: 0.38, y: 0.9 },
      { x: 0.95, y: 0.08 },
    ],
  ],
  croix: [
    [
      { x: 0.08, y: 0.08 },
      { x: 0.92, y: 0.92 },
    ],
    [
      { x: 0.92, y: 0.08 },
      { x: 0.08, y: 0.92 },
    ],
  ],
}

/** Les deux petits segments de la pointe d'une flèche, dans le même repère que la ligne. */
function pointeFleche(x1: number, y1: number, x2: number, y2: number, longueur: number) {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const a1 = angle + Math.PI - Math.PI / 7
  const a2 = angle + Math.PI + Math.PI / 7
  return [
    { x: x2 + longueur * Math.cos(a1), y: y2 + longueur * Math.sin(a1) },
    { x: x2 + longueur * Math.cos(a2), y: y2 + longueur * Math.sin(a2) },
  ]
}

/**
 * Rendu visuel (SVG) d'une forme — Rectangle, Ellipse, Ligne ou Flèche —,
 * partagé par les formes déjà posées et par le brouillon en cours de tracé.
 * `pxPerPt` convertit l'épaisseur de trait (en pt, comme pour pdf-lib) en
 * pixels d'écran.
 */
function FormeSvg({
  el,
  w,
  h,
  pxPerPt,
}: {
  el: Pick<ShapeElement, 'shapeKind' | 'points' | 'color' | 'strokeWidth' | 'fill'>
  w: number
  h: number
  pxPerPt: number
}) {
  const strokeWidthPx = Math.max(1, el.strokeWidth * pxPerPt)
  const [p1, p2] = el.points
  const x1 = p1.x * w
  const y1 = p1.y * h
  const x2 = p2.x * w
  const y2 = p2.y * h
  const remplissage = el.fill === 'blanc' ? '#ffffff' : el.fill === 'couleur' ? el.color : 'none'

  if (el.shapeKind === 'rectangle' || el.shapeKind === 'ellipse') {
    const x = Math.min(x1, x2)
    const y = Math.min(y1, y2)
    const largeur = Math.abs(x2 - x1)
    const hauteur = Math.abs(y2 - y1)
    return el.shapeKind === 'rectangle' ? (
      <rect x={x} y={y} width={largeur} height={hauteur} stroke={el.color} strokeWidth={strokeWidthPx} fill={remplissage} />
    ) : (
      <ellipse
        cx={x + largeur / 2}
        cy={y + hauteur / 2}
        rx={largeur / 2}
        ry={hauteur / 2}
        stroke={el.color}
        strokeWidth={strokeWidthPx}
        fill={remplissage}
      />
    )
  }

  // Ligne, et sa pointe pour la flèche.
  const longueur = Math.max(10, strokeWidthPx * 3.2)
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={el.color} strokeWidth={strokeWidthPx} strokeLinecap="round" />
      {el.shapeKind === 'fleche' &&
        pointeFleche(x1, y1, x2, y2, longueur).map((p, i) => (
          <line key={i} x1={x2} y1={y2} x2={p.x} y2={p.y} stroke={el.color} strokeWidth={strokeWidthPx} strokeLinecap="round" />
        ))}
    </>
  )
}

/**
 * Rendu visuel (SVG) d'une coche ou d'une croix, au trait, redimensionnable
 * avec sa boîte. L'épaisseur suit la hauteur de la marque en points, comme
 * dans le PDF (voir apply()).
 */
function MarqueSvg({ el, w, h, pxPerPt, hauteurPagePt }: { el: MarkElement; w: number; h: number; pxPerPt: number; hauteurPagePt: number }) {
  const strokeWidthPx = Math.max(1, el.h * hauteurPagePt * 0.16) * pxPerPt
  return (
    <>
      {TRAITS_MARQUE[el.kind].map(([a, b], i) => (
        <line
          key={i}
          x1={(el.x + a.x * el.w) * w}
          y1={(el.y + a.y * el.h) * h}
          x2={(el.x + b.x * el.w) * w}
          y2={(el.y + b.y * el.h) * h}
          stroke={el.color}
          strokeWidth={strokeWidthPx}
          strokeLinecap="round"
        />
      ))}
    </>
  )
}

function ToolButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: LucideIcon
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition pointer-coarse:py-3 ${
        active ? 'bg-ink-900 text-vellum-50' : 'text-ink-700 hover:bg-vellum-200/70'
      }`}
    >
      <Icon className="size-4" />
      {label}
    </button>
  )
}

/** Bouton de la barre flottante posée sur l'élément sélectionné : 32 px à la souris, 44 px au doigt. */
const BASE_BOUTON_BARRE =
  'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-700 transition disabled:cursor-not-allowed disabled:opacity-30 pointer-coarse:size-11'
const CLASSE_BOUTON_BARRE = `${BASE_BOUTON_BARRE} hover:bg-vellum-200 hover:text-ink-900`
const CLASSE_BOUTON_BARRE_SUPPR = `${BASE_BOUTON_BARRE} hover:bg-red-50 hover:text-red-700`
const BASE_BOUTON_HISTORIQUE =
  'cursor-pointer rounded-lg p-2 text-ink-500 transition disabled:cursor-not-allowed disabled:opacity-30 pointer-coarse:p-3.5'
const CLASSE_BOUTON_HISTORIQUE = `${BASE_BOUTON_HISTORIQUE} hover:bg-vellum-200 hover:text-ink-900`
const CLASSE_BOUTON_EFFACER = `${BASE_BOUTON_HISTORIQUE} hover:bg-red-50 hover:text-red-700`

export default function EditPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const caviarderTool = getTool('caviarder')!

  const [file, setFile] = useState<File | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [pageSizes, setPageSizes] = useState<{ width: number; height: number }[]>([])
  const [pageIndex, setPageIndex] = useState(0)

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [pageLoading, setPageLoading] = useState(false)

  const [elements, setElements] = useState<AnyElement[]>([])
  // Historique pour « Annuler »/« Rétablir ». Chaque étape est un instantané
  // complet de `elements` PRÉCÉDANT une modification : ajout d'élément
  // (surlignage, dessin, forme, coche/croix, image) ; déplacement à la souris
  // ou aux flèches du clavier, redimensionnement ou poignée de forme — une
  // étape par geste complet, pas par événement de pointeur, et aucune si
  // l'élément n'a pas bougé (simple clic de sélection) ; suppression d'un
  // élément ; « Tout effacer sur la page » ; saisie d'un texte (une étape par
  // session de saisie, création comprise, seulement si quelque chose a changé
  // à la sortie — une zone ouverte puis laissée vide n'en crée aucune) ; et
  // changement de style appliqué à l'élément sélectionné (taille, couleur,
  // police, gras, épaisseur, remplissage…), une étape par changement. `passe`
  // garde ces états, `futur` les états annulés qu'un « Rétablir » peut
  // ramener. Toute nouvelle étape vide `futur`.
  const [passe, setPasse] = useState<AnyElement[][]>([])
  const [futur, setFutur] = useState<AnyElement[][]>([])
  const [activeTool, setActiveTool] = useState<ToolMode>('text')
  const [fontSize, setFontSize] = useState(TAILLE_POLICE_DEFAUT)
  const [color, setColor] = useState(colorOptions[1])
  const [fontFamily, setFontFamily] = useState<FontFamily>('helvetica')
  const [bold, setBold] = useState(false)
  const [strokeWidthKey, setStrokeWidthKey] = useState<StrokeWidthKey>('moyenne')
  const [highlightColor, setHighlightColor] = useState(HIGHLIGHT_COLOR)
  const [shapeKind, setShapeKind] = useState<ShapeKind>('rectangle')
  const [shapeFill, setShapeFill] = useState<ShapeFill>('aucun')
  /** Côté, en points, de la prochaine coche ou croix posée ; suit la dernière marque redimensionnée. */
  const [markSizePt, setMarkSizePt] = useState(MARQUE_DEFAUT_PT)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [paletteOuverte, setPaletteOuverte] = useState(false)
  const [confirmerEffacement, setConfirmerEffacement] = useState(false)

  const [draftRect, setDraftRect] = useState<{ x: number; y: number; w: number; h: number } | null>(
    null,
  )
  const [draftPoints, setDraftPoints] = useState<{ x: number; y: number }[] | null>(null)
  const [draftShape, setDraftShape] = useState<{ x: number; y: number }[] | null>(null)
  const [overlaySize, setOverlaySize] = useState({ w: DISPLAY_W, h: DISPLAY_W * 1.294 })
  const [barreSize, setBarreSize] = useState({ w: 230, h: 44 })

  const canvasHostRef = useRef<HTMLDivElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const resizeObsRef = useRef<ResizeObserver | null>(null)
  const barreObsRef = useRef<ResizeObserver | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const draftStartRef = useRef<{ x: number; y: number } | null>(null)
  /** Saisie de texte en cours ; `null` dès qu'elle est validée, pour que la validation ne s'applique jamais deux fois (perte de focus puis clic, par exemple). */
  const sessionRef = useRef<SessionSaisie | null>(null)
  /** Un glissement vient de se terminer : le clic que le navigateur envoie ensuite ne doit rien créer sur la page. */
  const ignorerClicRef = useRef(false)
  /** Point d'appui du pointeur sur une zone vide de la page : un appui suivi d'un glissement n'est pas un clic. */
  const appuiPageRef = useRef<{ x: number; y: number } | null>(null)
  /** Dernier déplacement aux flèches : une rafale de touches sur le même élément ne fait qu'une étape d'historique. */
  const deplacementClavierRef = useRef<{ id: string; t: number } | null>(null)
  const imageInputRef = useRef<HTMLInputElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const strokeWidthPt = STROKE_WIDTHS[strokeWidthKey]

  // Rend la page courante en <canvas> (pdf.js) à chaque changement de page ou de fichier.
  useEffect(() => {
    if (state !== 'ready' || !bytes || pageCount === 0) return
    let cancelled = false
    setPageLoading(true)
    ;(async () => {
      try {
        const doc = await openPdfJsDoc(bytes)
        const page = await doc.getPage(pageIndex + 1)
        const base = page.getViewport({ scale: 1 })
        const dpr = window.devicePixelRatio || 1
        const displayScale = DISPLAY_W / base.width
        const { canvas } = await renderPageToCanvas(doc, pageIndex, displayScale * dpr)
        canvas.style.width = `${displayScale * base.width}px`
        // Hauteur libre : sur un écran étroit, max-w-full réduit la largeur ;
        // une hauteur fixée en pixels écrasait alors la page en largeur.
        canvas.style.height = 'auto'
        canvas.className = 'block h-auto max-w-full'
        await closePdfJsDoc(doc)
        if (cancelled) return
        const host = canvasHostRef.current
        if (host) {
          host.innerHTML = ''
          host.appendChild(canvas)
        }
      } catch {
        if (!cancelled) setError(t.errors.displayPage)
      } finally {
        if (!cancelled) setPageLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [state, bytes, pageIndex, pageCount, t])

  // Focus automatique de la zone de saisie, curseur à la fin du texte, lors
  // de la création ou de la réouverture d'un texte.
  useEffect(() => {
    const zone = textareaRef.current
    if (!editingId || !zone) return
    zone.focus({ preventScroll: true })
    const fin = zone.value.length
    zone.setSelectionRange(fin, fin)
  }, [editingId])

  // Ref-callback : observe la taille réelle affichée de l'overlay (pour les tracés au trait).
  const overlayRefCallback = useCallback((node: HTMLDivElement | null) => {
    overlayRef.current = node
    resizeObsRef.current?.disconnect()
    resizeObsRef.current = null
    if (node) {
      const update = () => {
        const rect = node.getBoundingClientRect()
        setOverlaySize({ w: rect.width || 1, h: rect.height || 1 })
      }
      update()
      const ro = new ResizeObserver(update)
      ro.observe(node)
      resizeObsRef.current = ro
    }
  }, [])

  // Ref-callback de la barre flottante : sa taille réelle sert à la centrer
  // sur l'élément sans la laisser sortir de la page.
  const barreRefCallback = useCallback((node: HTMLDivElement | null) => {
    barreObsRef.current?.disconnect()
    barreObsRef.current = null
    if (node) {
      const update = () => {
        const w = node.offsetWidth
        const h = node.offsetHeight
        setBarreSize((cur) => (cur.w === w && cur.h === h ? cur : { w, h }))
      }
      update()
      const ro = new ResizeObserver(update)
      ro.observe(node)
      barreObsRef.current = ro
    }
  }, [])

  const taillePage = (index: number) => pageSizes[index] ?? { width: 595.28, height: 841.89 }

  /** Position relative (0–1) du pointeur dans le repère de l'overlay. */
  const relFromEvent = (e: { clientX: number; clientY: number }) => {
    const rect = overlayRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return { x: 0, y: 0 }
    return {
      x: clamp01((e.clientX - rect.left) / rect.width),
      y: clamp01((e.clientY - rect.top) / rect.height),
    }
  }

  /**
   * Empile `etat` (un instantané de `elements` PRÉCÉDANT la modification en
   * cours) au sommet de « passe », et vide « futur » — une nouvelle étape
   * rend l'ancien futur obsolète. Une zone de texte vide n'entre jamais dans
   * l'historique : « Annuler » ne doit pas ramener un cadre invisible.
   */
  const enregistrerHistorique = (etat: AnyElement[]) => {
    const propre = etat.filter((el) => !(el.type === 'text' && el.value.trim() === ''))
    setPasse((p) => [...p, propre].slice(-HISTORIQUE_MAX))
    setFutur([])
  }

  /** Sélectionne un élément et aligne les réglages de la barre d'outils sur les siens. */
  const selectionner = (el: AnyElement) => {
    setSelectedId(el.id)
    if (selectedId !== el.id) setPaletteOuverte(false)
    setConfirmerEffacement(false)
    if (el.type === 'text') {
      setFontSize(el.fontSize)
      setFontFamily(el.fontFamily)
      setBold(el.bold)
      setColor(el.color)
    } else if (el.type === 'highlight') {
      setHighlightColor(el.color)
    } else if (el.type === 'draw' || el.type === 'shape') {
      setColor(el.color)
      const cle = (Object.keys(STROKE_WIDTHS) as StrokeWidthKey[]).find((k) => STROKE_WIDTHS[k] === el.strokeWidth)
      if (cle) setStrokeWidthKey(cle)
      if (el.type === 'shape') setShapeFill(el.fill)
    } else if (el.type === 'mark') {
      setColor(el.color)
    }
  }

  const deselectionner = () => {
    setSelectedId(null)
    setPaletteOuverte(false)
  }

  /**
   * Valide la saisie en cours : une zone laissée vide disparaît ; sinon la
   * session entière (création ou correction, changements de taille et de
   * couleur faits pendant la saisie compris) devient UNE étape d'historique.
   * Sans effet s'il n'y a pas de saisie en cours.
   */
  const commitEditing = () => {
    const session = sessionRef.current
    if (!session) return
    sessionRef.current = null
    const id = session.id
    const avant = session.snapshot.find((el) => el.id === id)
    const apres = elements.find((el) => el.id === id)
    const vide = !apres || apres.type !== 'text' || apres.value.trim() === ''
    if (avant ? vide || JSON.stringify(avant) !== JSON.stringify(apres) : !vide) {
      enregistrerHistorique(session.snapshot)
    }
    if (vide) {
      setElements((prev) => prev.filter((el) => el.id !== id))
      setSelectedId((cur) => (cur === id ? null : cur))
    }
    setEditingId(null)
  }

  /** Ouvre (ou rouvre) un texte en saisie, curseur dedans. */
  const startEditing = (id: string) => {
    if (sessionRef.current?.id === id) return
    commitEditing()
    const cible = elements.find((el) => el.id === id)
    if (!cible || cible.type !== 'text') return
    sessionRef.current = { id, snapshot: elements }
    selectionner(cible)
    setEditingId(id)
  }

  const updateTextValue = (id: string, value: string) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id && el.type === 'text' ? ajusterTexte({ ...el, value }, taillePage(el.pageIndex)) : el)),
    )
  }

  /** Supprime UN élément, sans toucher aux autres. */
  const removeElement = (id: string) => {
    const session = sessionRef.current
    if (session?.id === id) {
      // Texte en cours de saisie : s'il existait avant, sa disparition est
      // une étape ; s'il venait d'être créé, il n'a jamais existé.
      sessionRef.current = null
      if (session.snapshot.some((el) => el.id === id)) enregistrerHistorique(session.snapshot)
    } else {
      if (!elements.some((el) => el.id === id)) return
      enregistrerHistorique(elements)
    }
    setElements((prev) => prev.filter((el) => el.id !== id))
    setSelectedId((cur) => (cur === id ? null : cur))
    setEditingId((cur) => (cur === id ? null : cur))
    setPaletteOuverte(false)
  }

  const undo = () => {
    if (sessionRef.current) {
      commitEditing()
      return
    }
    if (passe.length === 0) return
    const precedent = passe[passe.length - 1]
    setFutur((f) => [...f, elements].slice(-HISTORIQUE_MAX))
    setPasse((p) => p.slice(0, -1))
    setElements(precedent)
    setSelectedId(null)
    setEditingId(null)
    setPaletteOuverte(false)
    setConfirmerEffacement(false)
  }

  const redo = () => {
    if (sessionRef.current) {
      commitEditing()
      return
    }
    if (futur.length === 0) return
    const suivant = futur[futur.length - 1]
    setPasse((p) => [...p, elements].slice(-HISTORIQUE_MAX))
    setFutur((f) => f.slice(0, -1))
    setElements(suivant)
    setSelectedId(null)
    setEditingId(null)
    setPaletteOuverte(false)
    setConfirmerEffacement(false)
  }

  /** « Tout effacer sur la page » : n'agit qu'après confirmation (voir le bandeau sous la barre d'outils). */
  const clearPage = () => {
    commitEditing()
    if (elements.some((el) => el.pageIndex === pageIndex)) {
      enregistrerHistorique(elements)
    }
    setElements((prev) => prev.filter((el) => el.pageIndex !== pageIndex))
    setSelectedId(null)
    setEditingId(null)
    setPaletteOuverte(false)
    setConfirmerEffacement(false)
  }

  const changePage = (delta: number) => {
    commitEditing()
    deselectionner()
    setConfirmerEffacement(false)
    setPageIndex((p) => clamp(p + delta, 0, Math.max(0, pageCount - 1)))
  }

  const choisirOutil = (mode: ToolMode) => {
    commitEditing()
    deselectionner()
    setConfirmerEffacement(false)
    setActiveTool(mode)
  }

  /**
   * Applique un changement de style à l'élément sélectionné. `maj` renvoie
   * l'élément inchangé (même référence) quand le réglage ne le concerne pas ou
   * ne change rien : aucune étape d'historique n'est alors créée. Pendant une
   * saisie, le changement fait partie de la session de saisie.
   */
  const modifierSelection = (maj: (el: AnyElement) => AnyElement): AnyElement | null => {
    if (!selectedId) return null
    const cible = elements.find((el) => el.id === selectedId)
    if (!cible) return null
    const suivant = maj(cible)
    if (suivant === cible) return null
    if (sessionRef.current?.id !== selectedId) enregistrerHistorique(elements)
    setElements((prev) => prev.map((el) => (el.id === selectedId ? suivant : el)))
    return suivant
  }

  const applyFontSize = (value: number) => {
    setFontSize(value)
    modifierSelection((el) => {
      if (el.type !== 'text' || el.fontSize === value) return el
      // La ligne de base de la première ligne ne bouge pas : un texte posé
      // sur une ligne de formulaire y reste quand on change sa taille.
      const page = taillePage(el.pageIndex)
      const ratio = ratioLigneBase(el.fontFamily, el.bold)
      const y = el.y + (ratio * (el.fontSize - value)) / page.height
      return ajusterTexte({ ...el, fontSize: value, y }, page)
    })
  }

  const applyColor = (value: string) => {
    setColor(value)
    modifierSelection((el) =>
      (el.type === 'text' || el.type === 'draw' || el.type === 'shape' || el.type === 'mark') && el.color !== value
        ? { ...el, color: value }
        : el,
    )
  }

  const applyHighlightColor = (value: string) => {
    setHighlightColor(value)
    modifierSelection((el) => (el.type === 'highlight' && el.color !== value ? { ...el, color: value } : el))
  }

  const applyStrokeWidth = (key: StrokeWidthKey) => {
    setStrokeWidthKey(key)
    modifierSelection((el) =>
      (el.type === 'draw' || el.type === 'shape') && el.strokeWidth !== STROKE_WIDTHS[key]
        ? { ...el, strokeWidth: STROKE_WIDTHS[key] }
        : el,
    )
  }

  const applyShapeFill = (value: ShapeFill) => {
    setShapeFill(value)
    modifierSelection((el) => (el.type === 'shape' && el.fill !== value ? { ...el, fill: value } : el))
  }

  const applyFontFamily = (value: FontFamily) => {
    setFontFamily(value)
    modifierSelection((el) =>
      el.type === 'text' && el.fontFamily !== value
        ? ajusterTexte({ ...el, fontFamily: value }, taillePage(el.pageIndex))
        : el,
    )
  }

  const applyBold = (value: boolean) => {
    setBold(value)
    modifierSelection((el) =>
      el.type === 'text' && el.bold !== value ? ajusterTexte({ ...el, bold: value }, taillePage(el.pageIndex)) : el,
    )
  }

  /** Agrandit ou réduit une coche, une croix ou une image autour de son centre. */
  const redimensionnerSelection = (facteur: number) => {
    const suivant = modifierSelection((el) => {
      if (el.type !== 'mark' && el.type !== 'image') return el
      const page = taillePage(el.pageIndex)
      const cotePt = el.w * page.width
      const minPt = el.type === 'mark' ? MARQUE_MIN_PT : 12
      const maxPt = el.type === 'mark' ? MARQUE_MAX_PT : page.width
      const k = Math.min(clamp(cotePt * facteur, minPt, maxPt) / cotePt, 1 / el.w, 1 / el.h)
      if (Math.abs(k - 1) < 0.001) return el
      const w = el.w * k
      const h = el.h * k
      return {
        ...el,
        w,
        h,
        x: clamp(el.x + (el.w - w) / 2, 0, 1 - w),
        y: clamp(el.y + (el.h - h) / 2, 0, 1 - h),
      }
    })
    if (suivant?.type === 'mark') setMarkSizePt(suivant.w * taillePage(suivant.pageIndex).width)
  }

  /** Déplacement aux flèches du clavier, en points de la page. */
  const deplacerAuClavier = (el: AnyElement, dxPt: number, dyPt: number) => {
    const page = taillePage(el.pageIndex)
    const maintenant = Date.now()
    const dernier = deplacementClavierRef.current
    if (!(dernier && dernier.id === el.id && maintenant - dernier.t < 1200)) enregistrerHistorique(elements)
    deplacementClavierRef.current = { id: el.id, t: maintenant }
    setElements((prev) =>
      prev.map((item) => {
        if (item.id !== el.id) return item
        const b: { x: number; y: number; points?: { x: number; y: number }[] } =
          item.type === 'draw' || item.type === 'shape' ? { x: 0, y: 0, points: item.points } : { x: item.x, y: item.y }
        return deplacerDepuis(item, b, dxPt / page.width, dyPt / page.height)
      }),
    )
  }

  const debutGeste = (e: React.PointerEvent<HTMLDivElement>, el: AnyElement) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.stopPropagation()
    if (sessionRef.current && sessionRef.current.id !== el.id) commitEditing()
    capturerPointeur(e)
    e.currentTarget.focus({ preventScroll: true })
    const etaitSelectionne = selectedId === el.id
    selectionner(el)
    const base = {
      id: el.id,
      mode: 'move' as const,
      startRel: relFromEvent(e),
      startClient: { x: e.clientX, y: e.clientY },
      bouge: false,
      etaitSelectionne,
      snapshot: elements,
    }
    dragRef.current =
      el.type === 'draw' || el.type === 'shape'
        ? { ...base, originX: 0, originY: 0, originW: 0, originH: 0, originPoints: el.points }
        : { ...base, originX: el.x, originY: el.y, originW: el.w, originH: el.h }
  }

  /** Vrai dès que le pointeur a quitté le voisinage du point de départ : le geste est un glissement. */
  const aDepasseLeSeuil = (drag: DragState, e: React.PointerEvent) => {
    if (drag.bouge) return true
    const seuil = e.pointerType === 'mouse' ? SEUIL_GLISSER_PX : SEUIL_GLISSER_PX * 2
    if (Math.hypot(e.clientX - drag.startClient.x, e.clientY - drag.startClient.y) < seuil) return false
    drag.bouge = true
    return true
  }

  const poursuivreGeste = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.mode !== 'move' || !aDepasseLeSeuil(drag, e)) return
    const cur = relFromEvent(e)
    const dx = cur.x - drag.startRel.x
    const dy = cur.y - drag.startRel.y
    setElements((prev) =>
      prev.map((item) =>
        item.id === drag.id
          ? deplacerDepuis(item, { x: drag.originX, y: drag.originY, points: drag.originPoints }, dx, dy)
          : item,
      ),
    )
  }

  const beginResize = (e: React.PointerEvent<HTMLDivElement>, el: AnyElement) => {
    if (el.type === 'draw' || el.type === 'shape' || el.type === 'text') return
    e.stopPropagation()
    capturerPointeur(e)
    dragRef.current = {
      id: el.id,
      mode: 'resize',
      startRel: relFromEvent(e),
      startClient: { x: e.clientX, y: e.clientY },
      bouge: true,
      etaitSelectionne: true,
      originX: el.x,
      originY: el.y,
      originW: el.w,
      originH: el.h,
      snapshot: elements,
    }
  }

  const continueResize = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.mode !== 'resize') return
    const cur = relFromEvent(e)
    const dx = cur.x - drag.startRel.x
    const dy = cur.y - drag.startRel.y
    setElements((prev) =>
      prev.map((item) => {
        if (item.id !== drag.id || item.type === 'draw' || item.type === 'shape' || item.type === 'text') return item
        const maxW = 1 - item.x
        const maxH = 1 - item.y
        let newW = clamp(drag.originW + dx, 0.012, maxW)
        let newH: number
        if (item.type === 'image' || item.type === 'mark') {
          // Proportions conservées : une image garde son rapport, une coche reste carrée.
          const rapport = drag.originH / drag.originW
          newH = newW * rapport
          if (newH > maxH) {
            newH = maxH
            newW = newH / rapport
          }
        } else {
          newH = clamp(drag.originH + dy, 0.008, maxH)
        }
        return { ...item, w: newW, h: newH }
      }),
    )
  }

  /** Poignée d'extrémité d'une forme (Forme, Ligne, Flèche) : déplace un seul des deux points. */
  const beginPointDrag = (e: React.PointerEvent<HTMLDivElement>, el: ShapeElement, pointIndex: 0 | 1) => {
    e.stopPropagation()
    capturerPointeur(e)
    dragRef.current = {
      id: el.id,
      mode: 'point',
      pointIndex,
      startRel: { x: 0, y: 0 },
      startClient: { x: e.clientX, y: e.clientY },
      bouge: true,
      etaitSelectionne: true,
      originX: 0,
      originY: 0,
      originW: 0,
      originH: 0,
      snapshot: elements,
    }
  }

  const continuePointDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.mode !== 'point' || drag.pointIndex === undefined) return
    const cur = relFromEvent(e)
    setElements((prev) =>
      prev.map((item) => {
        if (item.id !== drag.id || item.type !== 'shape') return item
        const points = [...item.points]
        points[drag.pointIndex!] = cur
        return { ...item, points }
      }),
    )
  }

  const finGeste = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    dragRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    if (!drag) return
    if (drag.bouge) {
      ignorerClicRef.current = true
      const avant = drag.snapshot.find((el) => el.id === drag.id)
      const apres = elements.find((el) => el.id === drag.id)
      if (geometrieChangee(avant, apres)) {
        const marque = apres?.type === 'mark' ? apres : undefined
        if (drag.mode === 'resize' && marque) setMarkSizePt(marque.w * taillePage(marque.pageIndex).width)
        enregistrerHistorique(drag.snapshot)
      }
      return
    }
    // Clic sans glissement sur un texte déjà sélectionné : il se rouvre en saisie.
    if (drag.mode === 'move' && drag.etaitSelectionne && e.type === 'pointerup') {
      const cible = elements.find((el) => el.id === drag.id)
      if (cible?.type === 'text') startEditing(cible.id)
    }
  }

  const onFile = async (files: File[]) => {
    const picked = files[0]
    if (!picked) return
    setError('')
    try {
      const raw = await readFileBytes(picked)
      const doc = await loadPdf(raw.slice())
      const count = doc.getPageCount()
      const sizes = doc.getPages().map((p) => {
        const { width, height } = p.getSize()
        return { width, height }
      })
      sessionRef.current = null
      setFile(picked)
      setBytes(raw)
      setPageCount(count)
      setPageSizes(sizes)
      setPageIndex(0)
      setElements([])
      setPasse([])
      setFutur([])
      setSelectedId(null)
      setEditingId(null)
      setPaletteOuverte(false)
      setConfirmerEffacement(false)
      setActiveTool('text')
      setResult(null)
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encryptedEdit
          : t.errors.openInvalid,
      )
    }
  }

  const reset = () => {
    sessionRef.current = null
    setFile(null)
    setBytes(null)
    setPageCount(0)
    setPageSizes([])
    setPageIndex(0)
    setElements([])
    setPasse([])
    setFutur([])
    setActiveTool('text')
    setFontSize(TAILLE_POLICE_DEFAUT)
    setColor(colorOptions[1])
    setFontFamily('helvetica')
    setBold(false)
    setStrokeWidthKey('moyenne')
    setHighlightColor(HIGHLIGHT_COLOR)
    setShapeKind('rectangle')
    setShapeFill('aucun')
    setMarkSizePt(MARQUE_DEFAUT_PT)
    setSelectedId(null)
    setEditingId(null)
    setPaletteOuverte(false)
    setConfirmerEffacement(false)
    setDraftRect(null)
    setDraftPoints(null)
    setDraftShape(null)
    setResult(null)
    setError('')
    setState('idle')
  }

  const continueEditing = () => {
    setResult(null)
    setError('')
    setSelectedId(null)
    setEditingId(null)
    setState('ready')
  }

  const onImageFileChosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (!picked) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      if (typeof dataUrl !== 'string') return
      const img = new Image()
      img.onload = () => {
        const ratio = img.naturalWidth / img.naturalHeight || 1
        const size = taillePage(pageIndex)
        const w = 0.3
        const h = clamp((w * size.width) / size.height / ratio, 0.01, 1)
        const id = newId()
        enregistrerHistorique(elements)
        setElements((prev) => [
          ...prev,
          { id, pageIndex, type: 'image', x: (1 - w) / 2, y: (1 - h) / 2, w, h, dataUrl, ratio },
        ])
        setSelectedId(id)
        setActiveTool('select')
      }
      img.onerror = () => setError(t.errors.readImage)
      img.src = dataUrl
    }
    reader.onerror = () => setError(t.errors.readImage)
    reader.readAsDataURL(picked)
  }

  /** Crée une zone de texte vide, en saisie, la première ligne centrée sur le point cliqué. */
  const creerTexte = (rel: { x: number; y: number }) => {
    commitEditing()
    const page = taillePage(pageIndex)
    const id = newId()
    const hLigne = (INTERLIGNE * fontSize) / page.height
    const el = ajusterTexte(
      { id, pageIndex, type: 'text', x: rel.x, y: rel.y - hLigne / 2, w: 0, h: hLigne, value: '', fontSize, color, fontFamily, bold },
      page,
    )
    // La création n'entre dans l'historique qu'à la validation, et seulement
    // si quelque chose a été écrit (voir commitEditing).
    sessionRef.current = { id, snapshot: elements }
    setElements((prev) => [...prev, el])
    setSelectedId(id)
    setEditingId(id)
    setPaletteOuverte(false)
    setConfirmerEffacement(false)
  }

  /** Pose une coche ou une croix centrée sur le point cliqué, carrée sur la page imprimée. */
  const creerMarque = (rel: { x: number; y: number }, kind: 'coche' | 'croix') => {
    commitEditing()
    const page = taillePage(pageIndex)
    const w = clamp(markSizePt / page.width, 0.005, 1)
    const h = clamp(markSizePt / page.height, 0.005, 1)
    const id = newId()
    enregistrerHistorique(elements)
    setElements((prev) => [
      ...prev,
      { id, pageIndex, type: 'mark', kind, x: clamp(rel.x - w / 2, 0, 1 - w), y: clamp(rel.y - h / 2, 0, 1 - h), w, h, color },
    ])
    setSelectedId(id)
    setPaletteOuverte(false)
    setConfirmerEffacement(false)
  }

  const overlayPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    ignorerClicRef.current = false
    appuiPageRef.current = { x: e.clientX, y: e.clientY }
    // La page prend le focus sans faire défiler l'écran (voir onMouseDown) :
    // la saisie en cours se valide, et le clavier agit ensuite sur la page.
    if (e.target === overlayRef.current) overlayRef.current?.focus({ preventScroll: true })
    if (activeTool === 'highlight') {
      capturerPointeur(e)
      const start = relFromEvent(e)
      draftStartRef.current = start
      setDraftRect({ x: start.x, y: start.y, w: 0, h: 0 })
      return
    }
    if (activeTool === 'draw') {
      capturerPointeur(e)
      setDraftPoints([relFromEvent(e)])
      return
    }
    if (activeTool === 'shape') {
      capturerPointeur(e)
      const start = relFromEvent(e)
      setDraftShape([start, start])
      return
    }
    if (activeTool === 'select' && e.target === overlayRef.current) {
      commitEditing()
      deselectionner()
    }
  }

  const overlayPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeTool === 'highlight' && draftStartRef.current) {
      const cur = relFromEvent(e)
      const s = draftStartRef.current
      setDraftRect({
        x: Math.min(s.x, cur.x),
        y: Math.min(s.y, cur.y),
        w: Math.abs(cur.x - s.x),
        h: Math.abs(cur.y - s.y),
      })
    } else if (activeTool === 'draw' && draftPoints) {
      const cur = relFromEvent(e)
      setDraftPoints((prev) => {
        if (!prev || prev.length === 0) return prev
        const last = prev[prev.length - 1]
        if (Math.hypot(cur.x - last.x, cur.y - last.y) < 0.0035) return prev
        return [...prev, cur]
      })
    } else if (activeTool === 'shape' && draftShape) {
      const cur = relFromEvent(e)
      setDraftShape([draftShape[0], cur])
    }
  }

  const overlayPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeTool === 'highlight' && draftStartRef.current) {
      if (draftRect && draftRect.w > 0.012 && draftRect.h > 0.012) {
        const rect = draftRect
        enregistrerHistorique(elements)
        setElements((prev) => [
          ...prev,
          { id: newId(), pageIndex, type: 'highlight', x: rect.x, y: rect.y, w: rect.w, h: rect.h, color: highlightColor },
        ])
      }
      draftStartRef.current = null
      setDraftRect(null)
    } else if (activeTool === 'draw' && draftPoints) {
      if (draftPoints.length >= 2) {
        enregistrerHistorique(elements)
        setElements((prev) => [
          ...prev,
          { id: newId(), pageIndex, type: 'draw', points: draftPoints, color, strokeWidth: strokeWidthPt },
        ])
      }
      setDraftPoints(null)
    } else if (activeTool === 'shape' && draftShape) {
      const [p1, p2] = draftShape
      if (Math.hypot(p2.x - p1.x, p2.y - p1.y) > 0.012) {
        enregistrerHistorique(elements)
        setElements((prev) => [
          ...prev,
          {
            id: newId(),
            pageIndex,
            type: 'shape',
            shapeKind,
            points: [p1, p2],
            color,
            strokeWidth: strokeWidthPt,
            fill: shapeFill,
          },
        ])
      }
      setDraftShape(null)
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  /**
   * Clic sur une zone VIDE de la page (un clic sur un élément déjà posé
   * n'arrive jamais ici : il le sélectionne). Outil Texte : nouvelle zone de
   * texte. Outils Coche et Croix : nouvelle marque.
   */
  const overlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== overlayRef.current) return
    if (ignorerClicRef.current) {
      ignorerClicRef.current = false
      return
    }
    const appui = appuiPageRef.current
    appuiPageRef.current = null
    if (appui && Math.hypot(e.clientX - appui.x, e.clientY - appui.y) > SEUIL_GLISSER_PX * 2) return
    if (activeTool === 'text') {
      creerTexte(relFromEvent(e))
    } else if (activeTool === 'check' || activeTool === 'cross') {
      creerMarque(relFromEvent(e), activeTool === 'check' ? 'coche' : 'croix')
    }
  }

  // Clavier. Hors d'un champ de saisie : Ctrl/Cmd+Z (annuler), Ctrl/Cmd+Maj+Z
  // et Ctrl+Y (rétablir). Sur l'élément sélectionné : Suppr ou Retour arrière
  // le supprime, les flèches le déplacent (1 pt, 10 pt avec Maj), Entrée
  // rouvre un texte en saisie, Échap le désélectionne. Sur la page elle-même
  // (atteinte à la touche Tab), Entrée pose un texte, une coche ou une croix
  // selon l'outil actif. Rien n'est intercepté dans la zone de saisie, un
  // select ou une case de couleur.
  useEffect(() => {
    if (state !== 'ready') return
    const onKeyDown = (e: KeyboardEvent) => {
      const cible = e.target
      const dansChamp =
        cible instanceof HTMLTextAreaElement ||
        cible instanceof HTMLInputElement ||
        cible instanceof HTMLSelectElement ||
        (cible instanceof HTMLElement && cible.isContentEditable)
      if (dansChamp) return
      if (e.metaKey || e.ctrlKey) {
        const touche = e.key.toLowerCase()
        if (touche === 'z' && e.shiftKey) {
          e.preventDefault()
          redo()
        } else if (touche === 'z') {
          e.preventDefault()
          undo()
        } else if (touche === 'y') {
          e.preventDefault()
          redo()
        }
        return
      }
      if (e.altKey) return
      const overlay = overlayRef.current
      if (!(cible instanceof HTMLElement) || !overlay) return
      const surLaPage = cible === document.body || overlay.contains(cible)
      if (!surLaPage) return
      const dansBarre = cible.closest('[data-barre-flottante]') !== null
      const sel = selectedId ? elements.find((el) => el.id === selectedId && el.pageIndex === pageIndex) : undefined
      if (e.key === 'Escape' && sel) {
        e.preventDefault()
        deselectionner()
        return
      }
      if (dansBarre) return
      if (sel) {
        if (e.key === 'Delete' || e.key === 'Backspace') {
          e.preventDefault()
          removeElement(sel.id)
        } else if (e.key === 'Enter' && sel.type === 'text') {
          e.preventDefault()
          startEditing(sel.id)
        } else if (e.key.startsWith('Arrow')) {
          e.preventDefault()
          const pas = e.shiftKey ? 10 : 1
          const dx = e.key === 'ArrowLeft' ? -pas : e.key === 'ArrowRight' ? pas : 0
          const dy = e.key === 'ArrowUp' ? -pas : e.key === 'ArrowDown' ? pas : 0
          deplacerAuClavier(sel, dx, dy)
        }
        return
      }
      if (cible === overlay && (e.key === 'Enter' || e.key === ' ')) {
        // Au clavier, sans pointeur : l'élément se pose vers le milieu de la
        // page, décalé à chaque fois pour ne pas recouvrir le précédent.
        const rang = elements.filter((el) => el.pageIndex === pageIndex).length % 12
        const point = { x: 0.3, y: 0.25 + rang * 0.04 }
        if (activeTool === 'text') {
          e.preventDefault()
          creerTexte(point)
        } else if (activeTool === 'check' || activeTool === 'cross') {
          e.preventDefault()
          creerMarque(point, activeTool === 'check' ? 'coche' : 'croix')
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const apply = async () => {
    if (!bytes) return
    commitEditing()
    setState('working')
    setError('')
    try {
      const { StandardFonts, LineCapStyle, rgb } = await chargerPdfLib()
      const doc = await loadPdf(bytes.slice())
      const pages = doc.getPages()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const imageCache = new Map<string, any>()
      // Polices embarquées à la demande : un document sans texte gras ni
      // Times/Courier n'en paie pas le coût.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const fontCache = new Map<string, any>()
      const obtenirPolice = async (famille: FontFamily, gras: boolean) => {
        const cle = `${famille}:${gras}`
        let police = fontCache.get(cle)
        if (!police) {
          const nom =
            famille === 'helvetica'
              ? gras
                ? StandardFonts.HelveticaBold
                : StandardFonts.Helvetica
              : famille === 'times'
                ? gras
                  ? StandardFonts.TimesRomanBold
                  : StandardFonts.TimesRoman
                : gras
                  ? StandardFonts.CourierBold
                  : StandardFonts.Courier
          police = await doc.embedFont(nom)
          fontCache.set(cle, police)
        }
        return police
      }

      // Texte hors des polices standard (russe, grec, arabe, hébreu, chinois,
      // flèches…) : polices chargées une seule fois, pour tous les textes de
      // la page, au premier refus de pdf-lib (voir `preparerPolices`).
      let unicode: {
        mod: typeof import('../../lib/officeToPdf')
        pol: Awaited<ReturnType<typeof import('../../lib/officeToPdf')['preparerPolices']>>
      } | null = null
      const obtenirUnicode = async () => {
        if (!unicode) {
          const mod = await import('../../lib/officeToPdf')
          const textes = elements.flatMap((x) => (x.type === 'text' ? [x.value] : []))
          unicode = { mod, pol: await mod.preparerPolices(doc, textes) }
        }
        return unicode
      }

      for (const el of elements) {
        const page = pages[el.pageIndex]
        if (!page) continue
        const { width: pw, height: ph } = page.getSize()

        if (el.type === 'highlight') {
          page.drawRectangle({
            x: el.x * pw,
            y: (1 - el.y - el.h) * ph,
            width: el.w * pw,
            height: el.h * ph,
            color: hexToRgb01(el.color, rgb),
            opacity: 0.45,
          })
        } else if (el.type === 'text') {
          if (!el.value.trim()) continue
          const font = await obtenirPolice(el.fontFamily, el.bold)
          const lines = el.value.split('\n')
          const lineHeight = el.fontSize * INTERLIGNE
          // Même repère que l'écran : (x, y) est le coin haut gauche du bloc,
          // la ligne de base se trouve à `ratioLigneBase` × corps sous le
          // haut de chaque ligne. Un texte de droite à gauche s'aligne sur le
          // bord droit du bloc.
          const xGauche = el.x * pw
          const xDroite = (el.x + el.w) * pw
          const rtl = estTexteRtl(el.value)
          let baseline = ph - el.y * ph - ratioLigneBase(el.fontFamily, el.bold) * el.fontSize
          const textColor = hexToRgb01(el.color, rgb)
          for (const line of lines) {
            if (line.length > 0) {
              try {
                const xPt = rtl ? xDroite - font.widthOfTextAtSize(line, el.fontSize) : xGauche
                page.drawText(line, { x: xPt, y: baseline, size: el.fontSize, font, color: textColor })
              } catch {
                // pdf-lib refuse la ligne avant d'écrire quoi que ce soit :
                // elle passe par les polices des écritures (Noto, arabe,
                // hébreu, chinois…), et seul ce qu'aucune ne dessine devient « ? ».
                try {
                  const { mod, pol } = await obtenirUnicode()
                  const n = parseInt(el.color.slice(1), 16)
                  const f = {
                    ...mod.fragmentDefaut(el.fontSize),
                    gras: el.bold,
                    famille: el.fontFamily === 'times' ? ('serif' as const) : el.fontFamily === 'courier' ? ('mono' as const) : ('sans' as const),
                    couleur: { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 },
                  }
                  const pret = mod.assainirPour(pol, f, line)
                  let xPt = xGauche
                  if (rtl) {
                    const [composee] = mod.composerLignes([{ k: 'txt', f: pret.f, texte: pret.texte }], pol, Infinity, 1)
                    if (composee) xPt = xDroite - composee.largeur
                  }
                  mod.dessinerTexte(page, pol, rgb, pret.f, pret.texte, xPt, baseline)
                } catch {
                  try {
                    page.drawText(sanitizeForHelvetica(line), {
                      x: xGauche,
                      y: baseline,
                      size: el.fontSize,
                      font,
                      color: textColor,
                    })
                  } catch {
                    // ligne ignorée si vraiment inencodable
                  }
                }
              }
            }
            baseline -= lineHeight
          }
        } else if (el.type === 'draw') {
          const strokeColor = hexToRgb01(el.color, rgb)
          for (let i = 1; i < el.points.length; i++) {
            const a = el.points[i - 1]
            const b = el.points[i]
            page.drawLine({
              start: { x: a.x * pw, y: (1 - a.y) * ph },
              end: { x: b.x * pw, y: (1 - b.y) * ph },
              thickness: el.strokeWidth,
              color: strokeColor,
            })
          }
        } else if (el.type === 'shape') {
          const strokeColor = hexToRgb01(el.color, rgb)
          const [p1, p2] = el.points.map((p) => ({ x: p.x * pw, y: (1 - p.y) * ph }))
          if (el.shapeKind === 'rectangle' || el.shapeKind === 'ellipse') {
            const x0 = Math.min(p1.x, p2.x)
            const y0 = Math.min(p1.y, p2.y)
            const largeur = Math.abs(p2.x - p1.x)
            const hauteur = Math.abs(p2.y - p1.y)
            const remplissage =
              el.fill === 'blanc' ? { color: rgb(1, 1, 1) } : el.fill === 'couleur' ? { color: strokeColor } : {}
            if (el.shapeKind === 'rectangle') {
              page.drawRectangle({
                x: x0,
                y: y0,
                width: largeur,
                height: hauteur,
                borderColor: strokeColor,
                borderWidth: el.strokeWidth,
                ...remplissage,
              })
            } else {
              page.drawEllipse({
                x: x0 + largeur / 2,
                y: y0 + hauteur / 2,
                xScale: largeur / 2,
                yScale: hauteur / 2,
                borderColor: strokeColor,
                borderWidth: el.strokeWidth,
                ...remplissage,
              })
            }
          } else {
            // Ligne, et sa pointe pour la flèche.
            page.drawLine({ start: p1, end: p2, thickness: el.strokeWidth, color: strokeColor, lineCap: LineCapStyle.Round })
            if (el.shapeKind === 'fleche') {
              const longueur = Math.max(8, el.strokeWidth * 3.2)
              for (const pointe of pointeFleche(p1.x, p1.y, p2.x, p2.y, longueur)) {
                page.drawLine({ start: p2, end: pointe, thickness: el.strokeWidth, color: strokeColor, lineCap: LineCapStyle.Round })
              }
            }
          }
        } else if (el.type === 'mark') {
          const strokeColor = hexToRgb01(el.color, rgb)
          const xPt = el.x * pw
          const yPt = (1 - el.y - el.h) * ph
          const wPt = el.w * pw
          const hPt = el.h * ph
          const epaisseur = Math.max(1, hPt * 0.16)
          const point = (p: { x: number; y: number }) => ({ x: xPt + p.x * wPt, y: yPt + (1 - p.y) * hPt })
          for (const [a, b] of TRAITS_MARQUE[el.kind]) {
            page.drawLine({
              start: point(a),
              end: point(b),
              thickness: epaisseur,
              color: strokeColor,
              lineCap: LineCapStyle.Round,
            })
          }
        } else if (el.type === 'image') {
          let embedded = imageCache.get(el.dataUrl)
          if (!embedded) {
            embedded = el.dataUrl.startsWith('data:image/png')
              ? await doc.embedPng(el.dataUrl)
              : await doc.embedJpg(el.dataUrl)
            imageCache.set(el.dataUrl, embedded)
          }
          page.drawImage(embedded, {
            x: el.x * pw,
            y: (1 - el.y - el.h) * ph,
            width: el.w * pw,
            height: el.h * ph,
          })
        }
      }

      setResult(await savePdf(doc))
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encryptedEdit
          : t.errors.applyFailed,
      )
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyApplying} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && file) {
    const filename = `edite-${baseName(file.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <button
              onClick={continueEditing}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-vellum-50/25 px-5 py-2.5 text-sm font-medium text-vellum-100 transition hover:bg-vellum-50/10"
            >
              {t.continueEditing}
            </button>
          }
        />
      </ToolShell>
    )
  }

  const pageElements = elements.filter((el) => el.pageIndex === pageIndex)
  const currentPageSize = taillePage(pageIndex)
  const pxPerPt = overlaySize.w / currentPageSize.width
  /** Outils « au clic » : les éléments déjà posés y restent saisissables ; un clic sur l'un d'eux le sélectionne au lieu de créer quoi que ce soit par-dessus. */
  const outilAuClic = activeTool === 'select' || activeTool === 'text' || activeTool === 'check' || activeTool === 'cross' || activeTool === 'image'
  const selEl = outilAuClic && selectedId ? pageElements.find((el) => el.id === selectedId) : undefined
  /** Réglages à montrer dans la barre d'outils : ceux de l'élément sélectionné, sinon ceux de l'outil actif. */
  const contexte: AnyElement['type'] | 'aucun' = selEl
    ? selEl.type
    : activeTool === 'check' || activeTool === 'cross'
      ? 'mark'
      : activeTool === 'select' || activeTool === 'image'
        ? 'aucun'
        : activeTool
  const overlayCursorClass =
    activeTool === 'text'
      ? 'cursor-text'
      : activeTool === 'highlight' || activeTool === 'draw' || activeTool === 'shape'
        ? 'cursor-crosshair'
        : activeTool === 'check' || activeTool === 'cross'
          ? 'cursor-copy'
          : 'cursor-default'
  /** Page affichée en petit (téléphone) : la barre de l'élément sélectionné s'ancre au-dessus de la page au lieu de flotter dessus. */
  const barreAncree = overlaySize.w < LARGEUR_BARRE_ANCREE
  const conseil = editingId
    ? t.hintEditing
    : selEl
      ? selEl.type === 'text'
        ? t.hintSelectedText
        : t.hintSelected
      : t.hints[activeTool]

  const etiquetteElement = (el: AnyElement): string => {
    if (el.type === 'text') return `${t.toolText} – ${el.value}`
    if (el.type === 'highlight') return t.toolHighlight
    if (el.type === 'draw') return t.toolDraw
    if (el.type === 'shape') return t.toolShape
    if (el.type === 'image') return t.toolImage
    return el.kind === 'coche' ? t.toolCheck : t.toolCross
  }

  /** Cadre de sélection, sans prise sur le pointeur. */
  const cadreSelection = (enSaisie = false) => (
    <div
      className={`pointer-events-none absolute -inset-1 rounded-sm outline-2 outline-gold-500 ${enSaisie ? 'outline-solid' : 'outline-dashed'}`}
    />
  )

  /** Poignée de redimensionnement (coin bas droit) : pastille de 14 px dans une prise de 28 px, 44 px au doigt. */
  const poigneeTaille = (el: AnyElement) => (
    <div
      onPointerDown={(e) => beginResize(e, el)}
      onPointerMove={continueResize}
      onPointerUp={finGeste}
      onPointerCancel={finGeste}
      className="absolute z-10 flex size-7 touch-none cursor-nwse-resize items-center justify-center pointer-coarse:size-11"
      style={{ left: '100%', top: '100%', transform: 'translate(-50%, -50%)' }}
    >
      <span className="size-3.5 rounded-full border-2 border-white bg-gold-500 shadow-card" />
    </div>
  )

  /** Attributs communs à tout élément posé : saisissable au pointeur et atteignable à la touche Tab. */
  const prise = (el: AnyElement, enSaisie = false) => ({
    role: 'button' as const,
    tabIndex: outilAuClic ? 0 : -1,
    'aria-label': etiquetteElement(el),
    'aria-pressed': selectedId === el.id,
    onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => {
      // Même raison que pour la page : le focus est donné sans défilement dans debutGeste.
      if (outilAuClic && !enSaisie) e.preventDefault()
    },
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      if (outilAuClic && !enSaisie) debutGeste(e, el)
    },
    onPointerMove: outilAuClic ? poursuivreGeste : undefined,
    onPointerUp: outilAuClic ? finGeste : undefined,
    onPointerCancel: outilAuClic ? finGeste : undefined,
    onFocus: (e: React.FocusEvent<HTMLDivElement>) => {
      // Arrivée à la touche Tab : l'élément se sélectionne, comme au clic.
      if (e.target === e.currentTarget && outilAuClic && selectedId !== el.id && !dragRef.current) {
        commitEditing()
        selectionner(el)
      }
    },
  })
  const classePrise = (enSaisie = false) =>
    `absolute outline-none ${outilAuClic ? (enSaisie ? '' : 'cursor-move touch-none') : 'pointer-events-none'}`
  /** Zone de prise élargie autour d'un petit élément (un chiffre, une coche) : 6 px à la souris, 12 px au doigt. */
  const priseElargie = <span aria-hidden className="absolute -inset-1.5 pointer-coarse:-inset-3" />

  const renderEl = (el: AnyElement) => {
    const selected = selEl?.id === el.id
    const isEditing = editingId === el.id

    if (el.type === 'draw' || el.type === 'shape') {
      const b = boiteDe(el)
      const pad = el.type === 'draw' ? 0.012 : 0.02
      const minX = clamp(b.x - pad, 0, 1)
      const maxX = clamp(b.x + b.w + pad, 0, 1)
      const minY = clamp(b.y - pad, 0, 1)
      const maxY = clamp(b.y + b.h + pad, 0, 1)
      const spanX = maxX - minX || 1
      const spanY = maxY - minY || 1
      return (
        <div
          key={el.id}
          {...prise(el)}
          className={classePrise()}
          style={{
            left: `${minX * 100}%`,
            top: `${minY * 100}%`,
            width: `${spanX * 100}%`,
            height: `${spanY * 100}%`,
          }}
        >
          {selected && el.type === 'draw' && cadreSelection()}
          {selected &&
            el.type === 'shape' &&
            el.points.map((p, i) => (
              <div
                key={i}
                onPointerDown={(e) => beginPointDrag(e, el, i as 0 | 1)}
                onPointerMove={continuePointDrag}
                onPointerUp={finGeste}
                onPointerCancel={finGeste}
                className="absolute z-10 flex size-7 touch-none cursor-move items-center justify-center pointer-coarse:size-11"
                style={{
                  left: `${((p.x - minX) / spanX) * 100}%`,
                  top: `${((p.y - minY) / spanY) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <span className="size-3.5 rounded-full border-2 border-white bg-gold-500 shadow-card" />
              </div>
            ))}
        </div>
      )
    }

    const boxStyle = {
      left: `${el.x * 100}%`,
      top: `${el.y * 100}%`,
      width: `${el.w * 100}%`,
      height: `${el.h * 100}%`,
    }

    if (el.type === 'highlight') {
      return (
        <div key={el.id} {...prise(el)} style={boxStyle} className={classePrise()}>
          <div
            className="pointer-events-none absolute inset-0 rounded-sm"
            style={{ backgroundColor: el.color, opacity: 0.45 }}
          />
          {selected && cadreSelection()}
          {selected && poigneeTaille(el)}
        </div>
      )
    }

    if (el.type === 'mark') {
      // Le glyphe (coche/croix) est dessiné dans le <svg> partagé ; cette
      // boîte n'est qu'une prise invisible pour déplacer/redimensionner.
      return (
        <div key={el.id} {...prise(el)} style={boxStyle} className={classePrise()}>
          {priseElargie}
          {selected && cadreSelection()}
          {selected && poigneeTaille(el)}
        </div>
      )
    }

    if (el.type === 'image') {
      return (
        <div key={el.id} {...prise(el)} style={boxStyle} className={classePrise()}>
          <img
            src={el.dataUrl}
            alt={t.addedImageAlt}
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            draggable={false}
          />
          {selected && cadreSelection()}
          {selected && poigneeTaille(el)}
        </div>
      )
    }

    // Texte. Aucune marge intérieure, aucun retour à la ligne automatique :
    // le bloc a exactement la taille de son texte, et son coin haut gauche est
    // le point (x, y) que l'export reprend. Pas de crénage ni de ligatures,
    // comme pdf-lib : les largeurs à l'écran sont celles du PDF.
    const fontPx = el.fontSize * pxPerPt
    const styleTexte: React.CSSProperties = {
      fontSize: `${fontPx}px`,
      lineHeight: INTERLIGNE,
      color: el.color,
      fontFamily: FONT_CSS[el.fontFamily],
      fontWeight: el.bold ? 700 : 400,
      fontKerning: 'none',
      fontVariantLigatures: 'none',
      letterSpacing: 0,
      whiteSpace: 'pre',
      textAlign: 'start',
    }
    return (
      <div
        key={el.id}
        {...prise(el, isEditing)}
        onDoubleClick={() => outilAuClic && startEditing(el.id)}
        className={`${classePrise(isEditing)} w-max`}
        style={{
          left: `${el.x * 100}%`,
          top: `${el.y * 100}%`,
          minWidth: isEditing ? `${Math.max(fontPx * 0.9, 10)}px` : undefined,
          minHeight: `${fontPx * INTERLIGNE}px`,
        }}
      >
        {!isEditing && priseElargie}
        {isEditing ? (
          <>
            {/* Le miroir invisible donne sa taille au bloc ; la zone de saisie le recouvre exactement. */}
            <span aria-hidden dir="auto" className="invisible block" style={styleTexte}>
              {`${el.value}​`}
            </span>
            <textarea
              ref={textareaRef}
              value={el.value}
              dir="auto"
              rows={1}
              wrap="off"
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-label={t.toolText}
              onChange={(e) => updateTextValue(el.id, e.target.value)}
              onBlur={(e) => {
                // Un bouton de la barre flottante garde la saisie ouverte.
                const vers = e.relatedTarget
                if (vers instanceof HTMLElement && vers.closest('[data-barre-flottante]')) return
                commitEditing()
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape' || (e.key === 'Enter' && (e.metaKey || e.ctrlKey))) {
                  e.preventDefault()
                  commitEditing()
                }
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute inset-0 m-0 block h-full w-full resize-none select-text overflow-hidden border-0 bg-transparent p-0 outline-none"
              style={styleTexte}
            />
          </>
        ) : (
          <span dir="auto" className="pointer-events-none relative block" style={styleTexte}>
            {el.value}
          </span>
        )}
        {(selected || isEditing) && cadreSelection(isEditing)}
      </div>
    )
  }

  /**
   * Barre flottante de l'élément sélectionné, à la manière de « Remplir et
   * signer » : corriger, taille − / +, couleur, corbeille. Posée au-dessus de
   * l'élément (en dessous s'il touche le haut de la page) et retenue dans la
   * largeur de la page. Sur un petit écran (`ancree`), où elle cacherait deux
   * lignes d'un formulaire, elle prend la place du conseil, au-dessus de la
   * page.
   */
  const renderBarre = (el: AnyElement, ancree = false) => {
    const b = boiteDe(el)
    const marge = 8
    const centre = (b.x + b.w / 2) * overlaySize.w
    const left =
      barreSize.w >= overlaySize.w
        ? (overlaySize.w - barreSize.w) / 2
        : clamp(centre - barreSize.w / 2, 0, overlaySize.w - barreSize.w)
    const auDessus = b.y * overlaySize.h - marge - barreSize.h
    const top = auDessus >= 0 ? auDessus : (b.y + b.h) * overlaySize.h + marge + 6
    const enSaisie = editingId === el.id
    const couleurs = el.type === 'highlight' ? highlightColorOptions : colorOptions
    const couleurActuelle = el.type === 'image' ? null : el.color
    const choisirCouleur = (c: string) => (el.type === 'highlight' ? applyHighlightColor(c) : applyColor(c))
    return (
      <div
        ref={ancree ? undefined : barreRefCallback}
        data-barre-flottante=""
        role="toolbar"
        aria-label={etiquetteElement(el)}
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => {
          // Le focus reste dans la zone de saisie : un clic sur un bouton de
          // la barre ne valide pas le texte en cours.
          if (!(e.target instanceof HTMLInputElement)) e.preventDefault()
        }}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        className={ancree ? 'relative z-20 flex w-max max-w-full flex-col items-center' : 'absolute z-20 flex w-max flex-col items-center gap-1'}
        style={ancree ? undefined : { left: `${left}px`, top: `${top}px` }}
      >
        <div className="flex items-center gap-0.5 rounded-xl border border-ink-900/10 bg-white p-0.5 shadow-card">
          {el.type === 'text' && !enSaisie && (
            <button type="button" onClick={() => startEditing(el.id)} aria-label={t.editTextAria} title={t.editTextAria} className={CLASSE_BOUTON_BARRE}>
              <TextCursorInput className="size-4.5" />
            </button>
          )}
          {el.type === 'text' && (
            <>
              <button
                type="button"
                onClick={() => applyFontSize(tailleVoisine(el.fontSize, -1))}
                disabled={el.fontSize <= FONT_SIZES[0]}
                aria-label={t.decreaseSizeAria}
                title={t.decreaseSizeAria}
                className={CLASSE_BOUTON_BARRE}
              >
                <AArrowDown className="size-4.5" />
              </button>
              <span className="min-w-7 text-center text-xs font-medium tabular-nums text-ink-700" aria-hidden>
                {el.fontSize}
              </span>
              <button
                type="button"
                onClick={() => applyFontSize(tailleVoisine(el.fontSize, 1))}
                disabled={el.fontSize >= FONT_SIZES[FONT_SIZES.length - 1]}
                aria-label={t.increaseSizeAria}
                title={t.increaseSizeAria}
                className={CLASSE_BOUTON_BARRE}
              >
                <AArrowUp className="size-4.5" />
              </button>
            </>
          )}
          {(el.type === 'mark' || el.type === 'image') && (
            <>
              <button type="button" onClick={() => redimensionnerSelection(1 / 1.2)} aria-label={t.decreaseSizeAria} title={t.decreaseSizeAria} className={CLASSE_BOUTON_BARRE}>
                <Minus className="size-4.5" />
              </button>
              <button type="button" onClick={() => redimensionnerSelection(1.2)} aria-label={t.increaseSizeAria} title={t.increaseSizeAria} className={CLASSE_BOUTON_BARRE}>
                <Plus className="size-4.5" />
              </button>
            </>
          )}
          {couleurActuelle !== null && (
            <button
              type="button"
              onClick={() => setPaletteOuverte((v) => !v)}
              aria-label={t.fillColor}
              title={t.fillColor}
              aria-expanded={paletteOuverte}
              className={CLASSE_BOUTON_BARRE}
            >
              <span className="size-4.5 rounded-full border border-ink-900/20" style={{ backgroundColor: couleurActuelle }} />
            </button>
          )}
          <span className="mx-0.5 h-5 w-px bg-ink-900/10" aria-hidden />
          <button
            type="button"
            onClick={() => removeElement(el.id)}
            aria-label={t.removeElementAria}
            title={t.removeElementAria}
            className={CLASSE_BOUTON_BARRE_SUPPR}
          >
            <Trash2 className="size-4.5" />
          </button>
        </div>
        {paletteOuverte && couleurActuelle !== null && (
          <div
            className={`flex items-center gap-1.5 rounded-xl border border-ink-900/10 bg-white p-1.5 shadow-card ${
              // Barre ancrée : la palette se pose par-dessus ce qui suit, sans pousser la page.
              ancree ? 'absolute top-full mt-1' : ''
            }`}
          >
            {couleurs.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => choisirCouleur(c)}
                aria-label={t.colorAria(c)}
                aria-pressed={couleurActuelle === c}
                className={`size-7 cursor-pointer rounded-full border-2 transition pointer-coarse:size-10 ${
                  couleurActuelle === c ? 'border-gold-500' : 'border-white hover:scale-105'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
            {el.type !== 'highlight' && (
              <input
                type="color"
                value={couleurActuelle}
                onChange={(e) => applyColor(e.target.value)}
                aria-label={t.freeColorAria}
                className="size-7 cursor-pointer overflow-hidden rounded-full border-2 border-white shadow-card pointer-coarse:size-10"
              />
            )}
          </div>
        )}
      </div>
    )
  }

  // La liste de tailles montre toujours la taille en cours, même hors liste.
  const optionsTaille = FONT_SIZES.includes(fontSize)
    ? fontSizeOptions
    : [...fontSizeOptions, { value: String(fontSize), label: `${fontSize} pt` }].sort((a, b) => Number(a.value) - Number(b.value))

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {state === 'idle' && (
          <FileDropzone
            accept="application/pdf"
            onFiles={onFile}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && <ErrorNote message={error} />}

        {state === 'ready' && bytes && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{file?.name}</p>
                <p className="text-xs text-ink-500">{t.pageCountLabel(pageCount)}</p>
              </div>
              <button
                onClick={reset}
                aria-label={t.removeFileAria}
                className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700 pointer-coarse:p-3.5"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-900/8 bg-vellum-100/60 p-3">
              <div className="flex flex-wrap items-center gap-1">
                <ToolButton
                  active={activeTool === 'select'}
                  onClick={() => choisirOutil('select')}
                  icon={MousePointer2}
                  label={t.toolSelect}
                />
                <ToolButton
                  active={activeTool === 'text'}
                  onClick={() => choisirOutil('text')}
                  icon={Type}
                  label={t.toolText}
                />
                <ToolButton
                  active={activeTool === 'highlight'}
                  onClick={() => choisirOutil('highlight')}
                  icon={Highlighter}
                  label={t.toolHighlight}
                />
                <ToolButton
                  active={activeTool === 'draw'}
                  onClick={() => choisirOutil('draw')}
                  icon={Pencil}
                  label={t.toolDraw}
                />
                <ToolButton
                  active={activeTool === 'shape'}
                  onClick={() => choisirOutil('shape')}
                  icon={Square}
                  label={t.toolShape}
                />
                <ToolButton
                  active={activeTool === 'check'}
                  onClick={() => choisirOutil('check')}
                  icon={Check}
                  label={t.toolCheck}
                />
                <ToolButton
                  active={activeTool === 'cross'}
                  onClick={() => choisirOutil('cross')}
                  icon={XCircle}
                  label={t.toolCross}
                />
                <ToolButton
                  active={activeTool === 'image'}
                  onClick={() => {
                    choisirOutil('image')
                    imageInputRef.current?.click()
                  }}
                  icon={ImagePlus}
                  label={t.toolImage}
                />
              </div>

              {/* Hauteur réservée : les réglages changent avec l'outil ou la sélection, la page ne doit pas sauter. */}
              <div className="flex min-h-10 flex-wrap items-center gap-3">
                {contexte === 'text' && (
                  <>
                    <SelectField
                      value={String(fontSize)}
                      onChange={(e) => applyFontSize(Number(e.target.value))}
                      options={optionsTaille}
                      aria-label={t.fontSizeAria}
                      className="w-20"
                    />
                    <SelectField
                      value={fontFamily}
                      onChange={(e) => applyFontFamily(e.target.value as FontFamily)}
                      options={fontFamilyOrder.map((f) => ({
                        value: f,
                        label: { helvetica: t.fontHelvetica, times: t.fontTimes, courier: t.fontCourier }[f],
                      }))}
                      aria-label={t.fontFamilyAria}
                      className="w-28"
                    />
                    <label className="flex cursor-pointer items-center gap-1.5 text-sm text-ink-700">
                      <input
                        type="checkbox"
                        checked={bold}
                        onChange={(e) => applyBold(e.target.checked)}
                        className="size-4 accent-gold-500"
                      />
                      {t.boldLabel}
                    </label>
                  </>
                )}

                {contexte === 'highlight' && (
                  <div className="flex items-center gap-1.5" role="group" aria-label={t.highlightColorAria}>
                    {highlightColorOptions.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => applyHighlightColor(c)}
                        aria-label={t.colorAria(c)}
                        aria-pressed={highlightColor === c}
                        className={`size-6 cursor-pointer rounded-full border-2 transition pointer-coarse:size-9 ${
                          highlightColor === c ? 'scale-110 border-gold-500' : 'border-white hover:scale-105'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                )}

                {activeTool === 'shape' && !selEl && (
                  <SelectField
                    value={shapeKind}
                    onChange={(e) => setShapeKind(e.target.value as ShapeKind)}
                    options={shapeKindOrder.map((k) => ({
                      value: k,
                      label: { rectangle: t.shapeRectangle, ellipse: t.shapeEllipse, ligne: t.shapeLine, fleche: t.shapeArrow }[k],
                    }))}
                    aria-label={t.shapeKindAria}
                    className="w-32"
                  />
                )}

                {(contexte === 'draw' || contexte === 'shape') && (
                  <SegmentedControl
                    value={strokeWidthKey}
                    onChange={applyStrokeWidth}
                    options={[
                      { value: 'fine', label: t.strokeThin },
                      { value: 'moyenne', label: t.strokeMedium },
                      { value: 'epaisse', label: t.strokeThick },
                    ]}
                  />
                )}

                {contexte === 'shape' && (
                  <SegmentedControl
                    value={shapeFill}
                    onChange={applyShapeFill}
                    options={[
                      { value: 'aucun', label: t.fillNone },
                      { value: 'couleur', label: t.fillColor },
                      { value: 'blanc', label: t.fillWhite },
                    ]}
                  />
                )}

                {(contexte === 'text' || contexte === 'draw' || contexte === 'shape' || contexte === 'mark') && (
                  <div className="flex items-center gap-1.5">
                    {colorOptions.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => applyColor(c)}
                        aria-label={t.colorAria(c)}
                        aria-pressed={color === c}
                        className={`size-6 cursor-pointer rounded-full border-2 transition pointer-coarse:size-9 ${
                          color === c ? 'scale-110 border-gold-500' : 'border-white hover:scale-105'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => applyColor(e.target.value)}
                      aria-label={t.freeColorAria}
                      className="size-6 cursor-pointer overflow-hidden rounded-full border-2 border-white shadow-card pointer-coarse:size-9"
                    />
                  </div>
                )}

                <div className="flex items-center gap-1">
                  <button type="button" onClick={undo} disabled={passe.length === 0 && !editingId} aria-label={t.undoAria} title={t.undoAria} className={CLASSE_BOUTON_HISTORIQUE}>
                    <Undo2 className="size-4" />
                  </button>
                  <button type="button" onClick={redo} disabled={futur.length === 0} aria-label={t.redoAria} title={t.redoAria} className={CLASSE_BOUTON_HISTORIQUE}>
                    <Redo2 className="size-4" />
                  </button>
                  <span className="mx-1 h-5 w-px bg-ink-900/15" aria-hidden />
                  <button
                    type="button"
                    onClick={() => {
                      commitEditing()
                      setConfirmerEffacement((v) => !v)
                    }}
                    disabled={pageElements.length === 0}
                    aria-label={t.clearPageAria}
                    title={t.clearPageAria}
                    aria-expanded={confirmerEffacement}
                    className={CLASSE_BOUTON_EFFACER}
                  >
                    <Eraser className="size-4" />
                  </button>
                </div>
              </div>
            </div>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={onImageFileChosen}
            />

            {confirmerEffacement && pageElements.length > 0 && (
              <div
                role="alertdialog"
                aria-label={t.clearPageConfirm}
                className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                <span>{t.clearPageConfirm}</span>
                <button
                  type="button"
                  onClick={clearPage}
                  className="cursor-pointer rounded-full bg-red-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-800 pointer-coarse:py-3"
                >
                  {t.clearPageYes}
                </button>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setConfirmerEffacement(false)}
                  className="cursor-pointer rounded-full border border-red-900/20 bg-white px-4 py-2 text-sm font-medium text-red-900 transition hover:bg-red-100 pointer-coarse:py-3"
                >
                  {t.cancel}
                </button>
              </div>
            )}

            {activeTool === 'shape' && shapeFill === 'blanc' && (
              <p className="text-center text-xs text-ink-500">
                {t.whiteFillHintText} {t.whiteFillHintBefore}{' '}
                <Link
                  to={withLang(`/outils/${caviarderTool.slug}`, lang)}
                  className="underline decoration-ink-900/30 underline-offset-4 transition hover:text-ink-900"
                >
                  {toolName(caviarderTool, lang)}
                </Link>
                .
              </p>
            )}

            {/* Hauteur réservée : le conseil change de longueur avec la sélection, la page ne doit pas sauter. */}
            <div className="flex min-h-14 items-center justify-center sm:min-h-8">
              {selEl && barreAncree ? (
                renderBarre(selEl, true)
              ) : (
                <p className="text-center text-xs text-ink-500" aria-live="polite">
                  {conseil}
                </p>
              )}
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => changePage(-1)}
                  disabled={pageIndex === 0}
                  aria-label={t.prevPageAria}
                  className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30 pointer-coarse:p-3"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="text-sm font-medium text-ink-700">
                  {t.pageIndicator(pageIndex + 1, pageCount)}
                </span>
                <button
                  onClick={() => changePage(1)}
                  disabled={pageIndex === pageCount - 1}
                  aria-label={t.nextPageAria}
                  className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30 pointer-coarse:p-3"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>

              <div className="relative mx-auto inline-block max-w-full">
                <div
                  ref={canvasHostRef}
                  className="overflow-hidden rounded-lg border border-ink-900/10 bg-vellum-100 shadow-card"
                />
                {pageLoading && (
                  <div className="absolute right-2 top-2 rounded-full bg-white/85 p-1.5 shadow-card">
                    <Loader2 className="size-4 animate-spin text-gold-500" />
                  </div>
                )}
                {/* Les positions sont physiques (gauche, haut) : le repère de la
                    page ne se retourne pas dans une interface de droite à gauche.
                    Outils au clic : le doigt fait encore défiler la page entre
                    deux éléments ; outils au tracé : le doigt dessine. */}
                <div
                  ref={overlayRefCallback}
                  dir="ltr"
                  tabIndex={0}
                  role="group"
                  aria-label={t.pageIndicator(pageIndex + 1, pageCount)}
                  onMouseDown={(e) => {
                    // Sans cela, le navigateur donne le focus à la page et la
                    // fait défiler pour la montrer en entier : elle sautait
                    // sous le pointeur. Le focus est donné à la main, sans
                    // défilement, dans overlayPointerDown.
                    if (e.target === e.currentTarget) e.preventDefault()
                  }}
                  onPointerDown={overlayPointerDown}
                  onPointerMove={overlayPointerMove}
                  onPointerUp={overlayPointerUp}
                  onPointerCancel={overlayPointerUp}
                  onClick={overlayClick}
                  className={`absolute inset-0 select-none outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
                    outilAuClic ? 'touch-manipulation' : 'touch-none'
                  } ${overlayCursorClass}`}
                >
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox={`0 0 ${overlaySize.w} ${overlaySize.h}`}
                    preserveAspectRatio="none"
                  >
                    {pageElements
                      .filter((el): el is DrawElement => el.type === 'draw')
                      .map((el) => (
                        <polyline
                          key={el.id}
                          points={toSvgPoints(el.points, overlaySize.w, overlaySize.h)}
                          fill="none"
                          stroke={el.color}
                          strokeWidth={Math.max(1, el.strokeWidth * pxPerPt)}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ))}
                    {draftPoints && draftPoints.length > 1 && (
                      <polyline
                        points={toSvgPoints(draftPoints, overlaySize.w, overlaySize.h)}
                        fill="none"
                        stroke={color}
                        strokeWidth={Math.max(1, strokeWidthPt * pxPerPt)}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {pageElements
                      .filter((el): el is ShapeElement => el.type === 'shape')
                      .map((el) => (
                        <FormeSvg key={el.id} el={el} w={overlaySize.w} h={overlaySize.h} pxPerPt={pxPerPt} />
                      ))}
                    {draftShape && (
                      <FormeSvg
                        el={{ shapeKind, points: draftShape, color, strokeWidth: strokeWidthPt, fill: shapeFill }}
                        w={overlaySize.w}
                        h={overlaySize.h}
                        pxPerPt={pxPerPt}
                      />
                    )}
                    {pageElements
                      .filter((el): el is MarkElement => el.type === 'mark')
                      .map((el) => (
                        <MarqueSvg
                          key={el.id}
                          el={el}
                          w={overlaySize.w}
                          h={overlaySize.h}
                          pxPerPt={pxPerPt}
                          hauteurPagePt={currentPageSize.height}
                        />
                      ))}
                  </svg>

                  {draftRect && (
                    <div
                      className="pointer-events-none absolute rounded-sm"
                      style={{
                        left: `${draftRect.x * 100}%`,
                        top: `${draftRect.y * 100}%`,
                        width: `${draftRect.w * 100}%`,
                        height: `${draftRect.h * 100}%`,
                        backgroundColor: highlightColor,
                        opacity: 0.45,
                      }}
                    />
                  )}

                  {pageElements.map((el) => renderEl(el))}
                  {selEl && !barreAncree && renderBarre(selEl)}
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button variant="gold" onClick={apply} disabled={!elements.some((el) => el.type !== 'text' || el.value.trim() !== '')}>
                <Download className="size-4" />
                {t.applyButton}
              </Button>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  )
}
