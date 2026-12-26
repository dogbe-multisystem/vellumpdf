import { useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { PDFDocument, PDFPage } from 'pdf-lib'
import type { Worker } from 'tesseract.js'
import {
  Check,
  Copy,
  Download,
  FileText,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  ScanText,
} from 'lucide-react'
import { getTool } from '../../lib/tools'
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
import {
  createOcrWorker,
  ERREUR_MODELE,
  ocrLangParDefaut,
  recognizeCanvas,
  STATUT_TELECHARGEMENT,
} from '../../lib/ocr'
import type { OcrWord } from '../../lib/ocr'
import { estLangueLocale, optionsLangues, tailleModeleDistant } from '../../lib/ocr-langues'
import { matriceImageVersPage, poserCoucheTexte, type Matrice } from '../../lib/ocr-couche'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { oublierDepot } from '../../lib/temoin'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  ErrorNote,
  OptionRow,
  SelectField,
  TemoinReseau,
  TextField,
  PanneauRamene,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('ocr')!

type Kind = 'pdf' | 'image'

interface OcrResultData {
  text: string
  wordCount: number
  confidence: number
  searchablePdf: Uint8Array
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n))
}

/** Charge un fichier image dans un canvas à sa résolution native. */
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
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('NO_CANVAS_CTX')
    ctx.drawImage(img, 0, 0)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Encode un canvas en JPEG (octets bruts, pour embedJpg). */
function canvasToJpegBytes(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('JPEG_ENCODE_FAILED'))
          return
        }
        blob
          .arrayBuffer()
          .then((buf) => resolve(new Uint8Array(buf)))
          .catch(reject)
      },
      'image/jpeg',
      quality,
    )
  })
}

type PdfLib = Awaited<ReturnType<typeof chargerPdfLib>>

/**
 * Pose la couche de texte invisible de Tesseract (toutes écritures, voir
 * lib/ocr-couche.ts). Un échec ici laisse la page sans couche plutôt que de
 * faire échouer tout le document : le texte reste dans le livrable .txt.
 */
async function poserCouche(
  lib: PdfLib,
  outDoc: PDFDocument,
  page: PDFPage,
  canvas: HTMLCanvasElement,
  pdfTesseract: Uint8Array | undefined,
  imageVersPage: Matrice,
  texte: string,
): Promise<boolean> {
  if (!pdfTesseract) return false
  try {
    await poserCoucheTexte(lib, outDoc, page, pdfTesseract, canvas.width, canvas.height, imageVersPage, texte)
    return true
  } catch {
    return false
  }
}

/**
 * Ajoute au document de sortie une page « image + texte invisible » : l'image
 * rendue occupe toute la page, la couche de Tesseract se pose par-dessus.
 * Sert aux images déposées, et aux pages PDF qu'on ne peut pas garder telles
 * quelles (voir `run`).
 */
async function ajouterPageImage(
  lib: PdfLib,
  outDoc: PDFDocument,
  canvas: HTMLCanvasElement,
  widthPt: number,
  heightPt: number,
  pdfTesseract: Uint8Array | undefined,
  texte: string,
): Promise<void> {
  const jpegBytes = await canvasToJpegBytes(canvas, 0.85)
  const jpgImage = await outDoc.embedJpg(jpegBytes)
  const page = outDoc.addPage([widthPt, heightPt])
  page.drawImage(jpgImage, { x: 0, y: 0, width: widthPt, height: heightPt })
  // Pixels de l'image (y vers le bas) → points de la page (y vers le haut).
  const imageVersPage: Matrice = [widthPt / canvas.width, 0, 0, -heightPt / canvas.height, 0, heightPt]
  await poserCouche(lib, outDoc, page, canvas, pdfTesseract, imageVersPage, texte)
}

/**
 * Une page qui porte déjà du texte (PDF natif, ou scan déjà océrisé) serait
 * doublée par une seconde couche : on la traite comme avant, en image
 * recomposée, pour qu'elle n'ait qu'une seule couche de texte. En cas de
 * doute, même réponse.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function pageADejaDuTexte(pdfjsPage: any): Promise<boolean> {
  try {
    const contenu = await pdfjsPage.getTextContent()
    return contenu.items.some((item: { str?: string }) => typeof item.str === 'string' && item.str.trim() !== '')
  } catch {
    return true
  }
}

interface Copy {
  /** Traduit les libellés d'étape déjà mis en français par lib/ocr.ts (frenchStatus). */
  translateStage: (raw: string) => string
  preparing: string
  pageInfo: (current: number, total: number) => string
  engineNotice: string
  noEngineNotice: string
  errorNoPages: string
  errorPasswordPdf: string
  errorGenericPdf: string
  errorGenericImage: string
  copyError: string
  confidenceLabel: string
  lowConfidence: string
  recognizedTextTitle: string
  wordCount: (n: number) => string
  noTextDetected: string
  downloadTxt: string
  copyButton: string
  copiedButton: string
  searchablePdfTitle: string
  searchablePdfDesc: string
  downloadSearchable: string
  restart: string
  dropLabelReplace: string
  dropLabelInitial: string
  dropHint: string
  docLanguageLabel: string
  secondLangLabel: string
  secondLangHint: string
  secondLangNone: string
  pageRangeLabel: string
  pageRangeHint: string
  pageRangePlaceholder: string
  startButton: string
  /** Groupes de la liste des langues : les six modèles servis par VellumPDF, puis les autres. */
  groupLocal: string
  groupDistant: string
  /** Annonce du téléchargement d'un modèle distant, avant le lancement (taille déjà formatée). */
  modelNotice: (taille: string, plusieurs: boolean) => string
  errorModelDownload: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    translateStage: (raw) => raw,
    preparing: 'Préparation…',
    pageInfo: (current, total) => `Page ${current} sur ${total}`,
    engineNotice:
      'Le moteur de reconnaissance (environ 4 Mo) se charge une seule fois, depuis nos serveurs — votre document, lui, ne part jamais.',
    noEngineNotice: 'Tout se passe dans votre navigateur — rien n’est envoyé en ligne.',
    errorNoPages: 'Aucune page ne correspond à la plage indiquée.',
    errorPasswordPdf:
      'Ce PDF est protégé par mot de passe : impossible d’y lancer la reconnaissance de texte.',
    errorGenericPdf:
      'Impossible de reconnaître le texte de ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorGenericImage:
      'Impossible de reconnaître le texte de cette image. Vérifiez qu’il s’agit bien d’un fichier JPG ou PNG valide.',
    copyError: 'La copie dans le presse-papiers a échoué. Utilisez le téléchargement.',
    confidenceLabel: 'Confiance moyenne de la reconnaissance :',
    lowConfidence: 'Reconnaissance incertaine — le scan est peut-être de faible qualité ou incliné.',
    recognizedTextTitle: 'Texte reconnu',
    wordCount: (n) => `${n.toLocaleString('fr-CH')} ${n > 1 ? 'mots' : 'mot'}`,
    noTextDetected: 'Aucun texte n’a été détecté.',
    downloadTxt: 'Télécharger .txt',
    copyButton: 'Copier',
    copiedButton: 'Copié !',
    searchablePdfTitle: 'PDF cherchable',
    searchablePdfDesc:
      'Même mise en page, avec une couche de texte invisible qui rend le document sélectionnable et cherchable par mots-clés.',
    downloadSearchable: 'Télécharger le PDF cherchable',
    restart: 'Recommencer',
    dropLabelReplace: 'Remplacer le fichier',
    dropLabelInitial: 'Déposez un PDF ou une image ici',
    dropHint: 'PDF scanné ou photo — JPG, PNG',
    docLanguageLabel: 'Langue du document',
    secondLangLabel: 'Deuxième langue',
    secondLangHint: 'Pour un document bilingue (français et allemand, par exemple) ; l’analyse est un peu plus lente.',
    secondLangNone: 'Aucune',
    pageRangeLabel: 'Plage de pages',
    pageRangeHint: 'Vide = toutes les pages. Exemple : 1-3, 5, 8-10',
    pageRangePlaceholder: 'Toutes les pages',
    startButton: 'Lancer la reconnaissance',
    groupLocal: 'Langues incluses',
    groupDistant: 'Autres langues (modèle téléchargé au premier usage)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Les modèles de ces langues (environ ${taille} au total) sont téléchargés une fois depuis raw.githubusercontent.com ; rien de votre document ne part.`
        : `Le modèle de cette langue (environ ${taille}) est téléchargé une fois depuis raw.githubusercontent.com ; rien de votre document ne part.`,
    errorModelDownload:
      'Le modèle de langue n’a pas pu être téléchargé depuis raw.githubusercontent.com. Vérifiez votre connexion, puis relancez la reconnaissance.',
  },
  de: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Engine wird geladen',
        'Initialisation du moteur': 'Engine wird initialisiert',
        'Chargement du modèle de langue': 'Sprachmodell wird geladen',
        'Téléchargement du modèle de langue': 'Sprachmodell wird heruntergeladen',
        'Préparation de l’analyse': 'Analyse wird vorbereitet',
        'Reconnaissance du texte': 'Texterkennung läuft',
        'Analyse en cours': 'Analyse läuft',
      }
      return map[raw] ?? 'Analyse läuft'
    },
    preparing: 'Vorbereitung…',
    pageInfo: (current, total) => `Seite ${current} von ${total}`,
    engineNotice:
      'Die Erkennungs-Engine (rund 4 MB) wird einmalig von unseren Servern geladen — Ihr Dokument selbst wird nie übertragen.',
    noEngineNotice: 'Alles läuft in Ihrem Browser ab — nichts wird online gesendet.',
    errorNoPages: 'Kein Seitenbereich entspricht der angegebenen Auswahl.',
    errorPasswordPdf:
      'Dieses PDF ist passwortgeschützt: Die Texterkennung kann darauf nicht angewendet werden.',
    errorGenericPdf:
      'Der Text dieses PDF kann nicht erkannt werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorGenericImage:
      'Der Text dieses Bildes kann nicht erkannt werden. Prüfen Sie, ob es sich um eine gültige JPG- oder PNG-Datei handelt.',
    copyError: 'Das Kopieren in die Zwischenablage ist fehlgeschlagen. Nutzen Sie den Download.',
    confidenceLabel: 'Durchschnittliche Erkennungssicherheit:',
    lowConfidence:
      'Unsichere Erkennung — der Scan ist möglicherweise von geringer Qualität oder schief.',
    recognizedTextTitle: 'Erkannter Text',
    wordCount: (n) => `${n.toLocaleString('de-CH')} ${n > 1 ? 'Wörter' : 'Wort'}`,
    noTextDetected: 'Es wurde kein Text erkannt.',
    downloadTxt: '.txt herunterladen',
    copyButton: 'Kopieren',
    copiedButton: 'Kopiert!',
    searchablePdfTitle: 'Durchsuchbares PDF',
    searchablePdfDesc:
      'Gleiches Layout, mit einer unsichtbaren Textebene, die das Dokument auswählbar und nach Stichwörtern durchsuchbar macht.',
    downloadSearchable: 'Durchsuchbares PDF herunterladen',
    restart: 'Neu starten',
    dropLabelReplace: 'Datei ersetzen',
    dropLabelInitial: 'Legen Sie ein PDF oder ein Bild hier ab',
    dropHint: 'Gescanntes PDF oder Foto — JPG, PNG',
    docLanguageLabel: 'Sprache des Dokuments',
    secondLangLabel: 'Zweite Sprache',
    secondLangHint: 'Für ein zweisprachiges Dokument (zum Beispiel Deutsch und Französisch); die Analyse dauert etwas länger.',
    secondLangNone: 'Keine',
    pageRangeLabel: 'Seitenbereich',
    pageRangeHint: 'Leer = alle Seiten. Beispiel: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Alle Seiten',
    startButton: 'Erkennung starten',
    groupLocal: 'Enthaltene Sprachen',
    groupDistant: 'Weitere Sprachen (Modell wird bei der ersten Nutzung heruntergeladen)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Die Modelle dieser Sprachen (insgesamt rund ${taille}) werden einmalig von raw.githubusercontent.com heruntergeladen; nichts aus Ihrem Dokument wird übertragen.`
        : `Das Modell dieser Sprache (rund ${taille}) wird einmalig von raw.githubusercontent.com heruntergeladen; nichts aus Ihrem Dokument wird übertragen.`,
    errorModelDownload:
      'Das Sprachmodell konnte nicht von raw.githubusercontent.com heruntergeladen werden. Prüfen Sie Ihre Verbindung und starten Sie die Erkennung erneut.',
  },
  it: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Caricamento del motore',
        'Initialisation du moteur': 'Inizializzazione del motore',
        'Chargement du modèle de langue': 'Caricamento del modello linguistico',
        'Téléchargement du modèle de langue': 'Download del modello linguistico',
        'Préparation de l’analyse': 'Preparazione dell’analisi',
        'Reconnaissance du texte': 'Riconoscimento del testo in corso',
        'Analyse en cours': 'Analisi in corso',
      }
      return map[raw] ?? 'Analisi in corso'
    },
    preparing: 'Preparazione…',
    pageInfo: (current, total) => `Pagina ${current} di ${total}`,
    engineNotice:
      'Il motore di riconoscimento (circa 4 MB) viene caricato una sola volta dai nostri server — il Suo documento, invece, non parte mai.',
    noEngineNotice: 'Tutto avviene nel Suo browser — nulla viene inviato online.',
    errorNoPages: 'Nessuna pagina corrisponde all’intervallo indicato.',
    errorPasswordPdf:
      'Questo PDF è protetto da password: non è possibile avviarvi il riconoscimento del testo.',
    errorGenericPdf:
      'Impossibile riconoscere il testo di questo PDF. Verifichi che si tratti di un file valido.',
    errorGenericImage:
      'Impossibile riconoscere il testo di questa immagine. Verifichi che si tratti di un file JPG o PNG valido.',
    copyError: 'La copia negli appunti non è riuscita. Utilizzi il download.',
    confidenceLabel: 'Affidabilità media del riconoscimento:',
    lowConfidence:
      'Riconoscimento incerto — la scansione è forse di qualità scadente o inclinata.',
    recognizedTextTitle: 'Testo riconosciuto',
    wordCount: (n) => `${n.toLocaleString('it-CH')} ${n > 1 ? 'parole' : 'parola'}`,
    noTextDetected: 'Non è stato rilevato alcun testo.',
    downloadTxt: 'Scarica .txt',
    copyButton: 'Copia',
    copiedButton: 'Copiato!',
    searchablePdfTitle: 'PDF ricercabile',
    searchablePdfDesc:
      'Stessa impaginazione, con uno strato di testo invisibile che rende il documento selezionabile e ricercabile per parole chiave.',
    downloadSearchable: 'Scarica il PDF ricercabile',
    restart: 'Ricomincia',
    dropLabelReplace: 'Sostituisci il file',
    dropLabelInitial: 'Depositi qui un PDF o un’immagine',
    dropHint: 'PDF scansionato o foto — JPG, PNG',
    docLanguageLabel: 'Lingua del documento',
    secondLangLabel: 'Seconda lingua',
    secondLangHint: 'Per un documento bilingue (italiano e tedesco, per esempio); l’analisi è un po’ più lenta.',
    secondLangNone: 'Nessuna',
    pageRangeLabel: 'Intervallo di pagine',
    pageRangeHint: 'Vuoto = tutte le pagine. Esempio: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Tutte le pagine',
    startButton: 'Avvia il riconoscimento',
    groupLocal: 'Lingue incluse',
    groupDistant: 'Altre lingue (modello scaricato al primo utilizzo)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `I modelli di queste lingue (circa ${taille} in totale) vengono scaricati una sola volta da raw.githubusercontent.com; nulla del Suo documento viene inviato.`
        : `Il modello di questa lingua (circa ${taille}) viene scaricato una sola volta da raw.githubusercontent.com; nulla del Suo documento viene inviato.`,
    errorModelDownload:
      'Non è stato possibile scaricare il modello linguistico da raw.githubusercontent.com. Verifichi la connessione, poi avvii di nuovo il riconoscimento.',
  },
  en: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Loading the engine',
        'Initialisation du moteur': 'Initializing the engine',
        'Chargement du modèle de langue': 'Loading the language model',
        'Téléchargement du modèle de langue': 'Downloading the language model',
        'Préparation de l’analyse': 'Preparing the analysis',
        'Reconnaissance du texte': 'Recognizing text',
        'Analyse en cours': 'Analysis in progress',
      }
      return map[raw] ?? 'Analysis in progress'
    },
    preparing: 'Preparing…',
    pageInfo: (current, total) => `Page ${current} of ${total}`,
    engineNotice:
      'The recognition engine (about 4 MB) loads once, from our servers — your document itself is never sent anywhere.',
    noEngineNotice: 'Everything happens in your browser — nothing is sent online.',
    errorNoPages: 'No page matches the specified range.',
    errorPasswordPdf:
      'This PDF is password-protected: text recognition cannot be run on it.',
    errorGenericPdf:
      'The text of this PDF could not be recognized. Check that it is a valid file.',
    errorGenericImage:
      'The text of this image could not be recognized. Check that it is a valid JPG or PNG file.',
    copyError: 'Copying to the clipboard failed. Use the download instead.',
    confidenceLabel: 'Average recognition confidence:',
    lowConfidence: 'Uncertain recognition — the scan may be low quality or skewed.',
    recognizedTextTitle: 'Recognized text',
    wordCount: (n) => `${n.toLocaleString('en-US')} ${n > 1 ? 'words' : 'word'}`,
    noTextDetected: 'No text was detected.',
    downloadTxt: 'Download .txt',
    copyButton: 'Copy',
    copiedButton: 'Copied!',
    searchablePdfTitle: 'Searchable PDF',
    searchablePdfDesc:
      'Same layout, with an invisible text layer that makes the document selectable and searchable by keyword.',
    downloadSearchable: 'Download the searchable PDF',
    restart: 'Start over',
    dropLabelReplace: 'Replace the file',
    dropLabelInitial: 'Drop a PDF or an image here',
    dropHint: 'Scanned PDF or photo — JPG, PNG',
    docLanguageLabel: 'Document language',
    secondLangLabel: 'Second language',
    secondLangHint: 'For a bilingual document (French and German, for example); the analysis is a little slower.',
    secondLangNone: 'None',
    pageRangeLabel: 'Page range',
    pageRangeHint: 'Empty = all pages. Example: 1-3, 5, 8-10',
    pageRangePlaceholder: 'All pages',
    startButton: 'Start recognition',
    groupLocal: 'Included languages',
    groupDistant: 'Other languages (model downloaded on first use)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `The models for these languages (about ${taille} in total) are downloaded once from raw.githubusercontent.com; nothing from your document is sent.`
        : `The model for this language (about ${taille}) is downloaded once from raw.githubusercontent.com; nothing from your document is sent.`,
    errorModelDownload:
      'The language model could not be downloaded from raw.githubusercontent.com. Check your connection, then start the recognition again.',
  },
  es: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Cargando el motor',
        'Initialisation du moteur': 'Inicializando el motor',
        'Chargement du modèle de langue': 'Cargando el modelo de idioma',
        'Téléchargement du modèle de langue': 'Descargando el modelo de idioma',
        'Préparation de l’analyse': 'Preparando el análisis',
        'Reconnaissance du texte': 'Reconociendo el texto',
        'Analyse en cours': 'Análisis en curso',
      }
      return map[raw] ?? 'Análisis en curso'
    },
    preparing: 'Preparando…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    engineNotice:
      'El motor de reconocimiento (unos 4 MB) se carga una sola vez, desde nuestros servidores — su documento, en cambio, nunca se envía.',
    noEngineNotice: 'Todo ocurre en su navegador — nada se envía en línea.',
    errorNoPages: 'Ninguna página corresponde al intervalo indicado.',
    errorPasswordPdf:
      'Este PDF está protegido con contraseña: no es posible ejecutar en él el reconocimiento de texto.',
    errorGenericPdf:
      'No fue posible reconocer el texto de este PDF. Compruebe que se trate de un archivo válido.',
    errorGenericImage:
      'No fue posible reconocer el texto de esta imagen. Compruebe que se trate de un archivo JPG o PNG válido.',
    copyError: 'La copia al portapapeles ha fallado. Utilice la descarga.',
    confidenceLabel: 'Confianza media del reconocimiento:',
    lowConfidence: 'Reconocimiento incierto — el escaneo puede ser de baja calidad o estar inclinado.',
    recognizedTextTitle: 'Texto reconocido',
    wordCount: (n) => `${n.toLocaleString('es-ES')} ${n === 1 ? 'palabra' : 'palabras'}`,
    noTextDetected: 'No se detectó ningún texto.',
    downloadTxt: 'Descargar .txt',
    copyButton: 'Copiar',
    copiedButton: '¡Copiado!',
    searchablePdfTitle: 'PDF con texto buscable',
    searchablePdfDesc:
      'Misma maquetación, con una capa de texto invisible que hace el documento seleccionable y buscable por palabras clave.',
    downloadSearchable: 'Descargar el PDF con texto buscable',
    restart: 'Empezar de nuevo',
    dropLabelReplace: 'Reemplazar el archivo',
    dropLabelInitial: 'Suelte aquí un PDF o una imagen',
    dropHint: 'PDF escaneado o foto — JPG, PNG',
    docLanguageLabel: 'Idioma del documento',
    secondLangLabel: 'Segundo idioma',
    secondLangHint: 'Para un documento bilingüe (español e inglés, por ejemplo); el análisis es algo más lento.',
    secondLangNone: 'Ninguno',
    pageRangeLabel: 'Intervalo de páginas',
    pageRangeHint: 'Vacío = todas las páginas. Ejemplo: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Todas las páginas',
    startButton: 'Iniciar el reconocimiento',
    groupLocal: 'Idiomas incluidos',
    groupDistant: 'Otros idiomas (modelo descargado en el primer uso)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Los modelos de estos idiomas (unos ${taille} en total) se descargan una sola vez desde raw.githubusercontent.com; nada de su documento sale.`
        : `El modelo de este idioma (unos ${taille}) se descarga una sola vez desde raw.githubusercontent.com; nada de su documento sale.`,
    errorModelDownload:
      'No se pudo descargar el modelo de idioma desde raw.githubusercontent.com. Compruebe su conexión y vuelva a iniciar el reconocimiento.',
  },
  pt: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Carregando o motor',
        'Initialisation du moteur': 'Inicializando o motor',
        'Chargement du modèle de langue': 'Carregando o modelo de idioma',
        'Téléchargement du modèle de langue': 'Baixando o modelo de idioma',
        'Préparation de l’analyse': 'Preparando a análise',
        'Reconnaissance du texte': 'Reconhecendo o texto',
        'Analyse en cours': 'Análise em andamento',
      }
      return map[raw] ?? 'Análise em andamento'
    },
    preparing: 'Preparando…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    engineNotice:
      'O motor de reconhecimento (cerca de 4 MB) é carregado uma única vez, a partir dos nossos servidores — o seu documento, por outro lado, nunca é enviado.',
    noEngineNotice: 'Tudo acontece no seu navegador — nada é enviado on-line.',
    errorNoPages: 'Nenhuma página corresponde ao intervalo indicado.',
    errorPasswordPdf:
      'Este PDF está protegido por senha: não é possível executar nele o reconhecimento de texto.',
    errorGenericPdf:
      'Não foi possível reconhecer o texto deste PDF. Verifique se é um arquivo válido.',
    errorGenericImage:
      'Não foi possível reconhecer o texto desta imagem. Verifique se é um arquivo JPG ou PNG válido.',
    copyError: 'A cópia para a área de transferência falhou. Use o download.',
    confidenceLabel: 'Confiança média do reconhecimento:',
    lowConfidence: 'Reconhecimento incerto — a digitalização pode ser de baixa qualidade ou estar inclinada.',
    recognizedTextTitle: 'Texto reconhecido',
    wordCount: (n) => `${n.toLocaleString('pt-BR')} ${n === 1 ? 'palavra' : 'palavras'}`,
    noTextDetected: 'Nenhum texto detectado.',
    downloadTxt: 'Baixar .txt',
    copyButton: 'Copiar',
    copiedButton: 'Copiado!',
    searchablePdfTitle: 'PDF com texto pesquisável',
    searchablePdfDesc:
      'Mesmo layout, com uma camada de texto invisível que torna o documento selecionável e pesquisável por palavras-chave.',
    downloadSearchable: 'Baixar o PDF com texto pesquisável',
    restart: 'Recomeçar',
    dropLabelReplace: 'Substituir o arquivo',
    dropLabelInitial: 'Solte aqui um PDF ou uma imagem',
    dropHint: 'PDF digitalizado ou foto — JPG, PNG',
    docLanguageLabel: 'Idioma do documento',
    secondLangLabel: 'Segunda língua',
    secondLangHint: 'Para um documento bilíngue (português e inglês, por exemplo); a análise fica um pouco mais lenta.',
    secondLangNone: 'Nenhuma',
    pageRangeLabel: 'Intervalo de páginas',
    pageRangeHint: 'Vazio = todas as páginas. Exemplo: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Todas as páginas',
    startButton: 'Iniciar o reconhecimento',
    groupLocal: 'Idiomas incluídos',
    groupDistant: 'Outros idiomas (modelo baixado no primeiro uso)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Os modelos destes idiomas (cerca de ${taille} no total) são baixados uma única vez de raw.githubusercontent.com; nada do seu documento sai.`
        : `O modelo deste idioma (cerca de ${taille}) é baixado uma única vez de raw.githubusercontent.com; nada do seu documento sai.`,
    errorModelDownload:
      'Não foi possível baixar o modelo de idioma de raw.githubusercontent.com. Verifique a sua conexão e inicie o reconhecimento novamente.',
  },
  hi: {
    translateStage: (raw) => raw,
    preparing: 'तैयारी हो रही है…',
    pageInfo: (current, total) => `पृष्ठ ${current} / ${total}`,
    engineNotice:
      'पहचान इंजन (लगभग 4 MB) एक ही बार, हमारे सर्वरों से लोड होता है — आपका दस्तावेज़ कभी कहीं नहीं जाता।',
    noEngineNotice: 'सब कुछ आपके ब्राउज़र में होता है — ऑनलाइन कुछ भी नहीं भेजा जाता।',
    errorNoPages: 'बताई गई सीमा से कोई पृष्ठ मेल नहीं खाता।',
    errorPasswordPdf:
      'यह PDF पासवर्ड से सुरक्षित है: इस पर टेक्स्ट पहचान नहीं चलाई जा सकती।',
    errorGenericPdf:
      'इस PDF का टेक्स्ट पहचाना नहीं जा सका। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorGenericImage:
      'इस इमेज का टेक्स्ट पहचाना नहीं जा सका। जाँच लें कि यह सचमुच एक मान्य JPG या PNG फ़ाइल है।',
    copyError: 'क्लिपबोर्ड में कॉपी नहीं हो सकी। डाउनलोड का इस्तेमाल करें।',
    confidenceLabel: 'पहचान का औसत भरोसा:',
    lowConfidence: 'पहचान अनिश्चित है — हो सकता है स्कैन कम गुणवत्ता का या तिरछा हो।',
    recognizedTextTitle: 'पहचाना गया टेक्स्ट',
    wordCount: (n) => `${n.toLocaleString('hi-IN')} शब्द`,
    noTextDetected: 'कोई टेक्स्ट नहीं मिला।',
    downloadTxt: '.txt डाउनलोड करें',
    copyButton: 'कॉपी करें',
    copiedButton: 'कॉपी हो गया!',
    searchablePdfTitle: 'खोजने योग्य PDF',
    searchablePdfDesc:
      'वही लेआउट, एक अदृश्य टेक्स्ट परत के साथ, जो दस्तावेज़ को चुनने योग्य और कीवर्ड से खोजने योग्य बनाती है।',
    downloadSearchable: 'खोजने योग्य PDF डाउनलोड करें',
    restart: 'फिर से शुरू करें',
    dropLabelReplace: 'फ़ाइल बदलें',
    dropLabelInitial: 'PDF या इमेज यहाँ छोड़ें',
    dropHint: 'स्कैन की हुई PDF या फ़ोटो — JPG, PNG',
    docLanguageLabel: 'दस्तावेज़ की भाषा',
    secondLangLabel: 'दूसरी भाषा',
    secondLangHint: 'द्विभाषी दस्तावेज़ के लिए (जैसे फ़्रेंच और जर्मन); विश्लेषण थोड़ा धीमा होता है।',
    secondLangNone: 'कोई नहीं',
    pageRangeLabel: 'पृष्ठ-सीमा',
    pageRangeHint: 'खाली = सभी पृष्ठ। उदाहरण: 1-3, 5, 8-10',
    pageRangePlaceholder: 'सभी पृष्ठ',
    startButton: 'पहचान शुरू करें',
    groupLocal: 'शामिल भाषाएँ',
    groupDistant: 'अन्य भाषाएँ (मॉडल पहली बार इस्तेमाल पर डाउनलोड होता है)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `इन भाषाओं के मॉडल (कुल लगभग ${taille}) raw.githubusercontent.com से एक बार डाउनलोड होते हैं; आपके दस्तावेज़ का कुछ भी बाहर नहीं जाता।`
        : `इस भाषा का मॉडल (लगभग ${taille}) raw.githubusercontent.com से एक बार डाउनलोड होता है; आपके दस्तावेज़ का कुछ भी बाहर नहीं जाता।`,
    errorModelDownload:
      'भाषा का मॉडल raw.githubusercontent.com से डाउनलोड नहीं हो सका। अपना कनेक्शन जाँचें, फिर पहचान दोबारा शुरू करें।',
  },
  ar: {
    translateStage: (raw) => raw,
    preparing: 'جارٍ التحضير…',
    pageInfo: (current, total) => `الصفحة ${current} من ${total}`,
    engineNotice:
      'يُحمَّل محرك التعرّف (نحو 4 م.ب) مرة واحدة فقط، من خوادمنا — أما مستندك فلا يغادر جهازك أبدًا.',
    noEngineNotice: 'كل شيء يجري داخل متصفحك — لا يُرسل أي شيء عبر الإنترنت.',
    errorNoPages: 'لا توجد صفحة تطابق النطاق المحدَّد.',
    errorPasswordPdf:
      'ملف PDF هذا محمي بكلمة مرور: يتعذّر إجراء التعرّف على النص عليه.',
    errorGenericPdf:
      'تعذّر التعرّف على نص ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorGenericImage:
      'تعذّر التعرّف على نص هذه الصورة. تأكد من أنها ملف JPG أو PNG صالح.',
    copyError: 'فشل النسخ إلى الحافظة. استخدم التنزيل.',
    confidenceLabel: 'متوسط الثقة في التعرّف:',
    lowConfidence: 'التعرّف غير مؤكد — قد تكون جودة المسح الضوئي منخفضة أو يكون مائلًا.',
    recognizedTextTitle: 'النص المتعرَّف عليه',
    wordCount: (n) => (n === 1 ? 'كلمة واحدة' : n === 2 ? 'كلمتان' : `${n.toLocaleString('en-US')} ${n >= 3 && n <= 10 ? 'كلمات' : 'كلمة'}`),
    noTextDetected: 'لم يُكتشف أي نص.',
    downloadTxt: 'تنزيل .txt',
    copyButton: 'نسخ',
    copiedButton: 'تم النسخ!',
    searchablePdfTitle: 'ملف PDF قابل للبحث',
    searchablePdfDesc:
      'التنسيق نفسه، مع طبقة نص غير مرئية تجعل المستند قابلًا للتحديد والبحث بالكلمات المفتاحية.',
    downloadSearchable: 'تنزيل ملف PDF القابل للبحث',
    restart: 'البدء من جديد',
    dropLabelReplace: 'استبدال الملف',
    dropLabelInitial: 'أفلت ملف PDF أو صورة هنا',
    dropHint: 'ملف PDF ممسوح ضوئيًا أو صورة — JPG أو PNG',
    docLanguageLabel: 'لغة المستند',
    secondLangLabel: 'اللغة الثانية',
    secondLangHint: 'لمستند ثنائي اللغة (الفرنسية والألمانية مثلًا)؛ ويكون التحليل أبطأ قليلًا.',
    secondLangNone: 'بلا',
    pageRangeLabel: 'نطاق الصفحات',
    pageRangeHint: 'فارغ = كل الصفحات. مثال: 1-3, 5, 8-10',
    pageRangePlaceholder: 'كل الصفحات',
    startButton: 'بدء التعرّف',
    groupLocal: 'اللغات المضمّنة',
    groupDistant: 'لغات أخرى (يُنزَّل النموذج عند أول استخدام)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `تُنزَّل نماذج هذه اللغات (نحو ${taille} في المجموع) مرة واحدة من raw.githubusercontent.com؛ ولا يغادر شيء من مستندك جهازك.`
        : `يُنزَّل نموذج هذه اللغة (نحو ${taille}) مرة واحدة من raw.githubusercontent.com؛ ولا يغادر شيء من مستندك جهازك.`,
    errorModelDownload:
      'تعذّر تنزيل نموذج اللغة من raw.githubusercontent.com. تحقق من اتصالك، ثم أعد تشغيل التعرّف.',
  },
  th: {
    translateStage: (raw) => raw,
    preparing: 'กำลังเตรียม…',
    pageInfo: (current, total) => `หน้า ${current} จาก ${total}`,
    engineNotice:
      'เครื่องมือรู้จำข้อความ (ประมาณ 4 MB) โหลดเพียงครั้งเดียวจากเซิร์ฟเวอร์ของเรา ส่วนเอกสารของคุณไม่เคยถูกส่งออกไป',
    noEngineNotice: 'ทุกอย่างเกิดขึ้นในเบราว์เซอร์ของคุณ ไม่มีสิ่งใดถูกส่งออนไลน์',
    errorNoPages: 'ไม่มีหน้าใดตรงกับช่วงที่ระบุ',
    errorPasswordPdf:
      'PDF นี้ป้องกันด้วยรหัสผ่าน จึงเริ่มการรู้จำข้อความไม่ได้',
    errorGenericPdf:
      'รู้จำข้อความจาก PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorGenericImage:
      'รู้จำข้อความจากรูปภาพนี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ JPG หรือ PNG ที่ถูกต้อง',
    copyError: 'คัดลอกไปยังคลิปบอร์ดไม่สำเร็จ โปรดใช้การดาวน์โหลดแทน',
    confidenceLabel: 'ความมั่นใจเฉลี่ยของการรู้จำ:',
    lowConfidence: 'การรู้จำไม่แน่นอน ภาพสแกนอาจมีคุณภาพต่ำหรือเอียง',
    recognizedTextTitle: 'ข้อความที่รู้จำได้',
    wordCount: (n) => `${n.toLocaleString('th-TH')} คำ`,
    noTextDetected: 'ไม่พบข้อความ',
    downloadTxt: 'ดาวน์โหลด .txt',
    copyButton: 'คัดลอก',
    copiedButton: 'คัดลอกแล้ว',
    searchablePdfTitle: 'PDF ที่ค้นหาได้',
    searchablePdfDesc:
      'เลย์เอาต์เดิม พร้อมชั้นข้อความที่มองไม่เห็น ซึ่งทำให้เอกสารเลือกข้อความและค้นหาด้วยคำสำคัญได้',
    downloadSearchable: 'ดาวน์โหลด PDF ที่ค้นหาได้',
    restart: 'เริ่มใหม่',
    dropLabelReplace: 'เปลี่ยนไฟล์',
    dropLabelInitial: 'วาง PDF หรือรูปภาพที่นี่',
    dropHint: 'PDF ที่สแกนหรือรูปถ่าย — JPG, PNG',
    docLanguageLabel: 'ภาษาของเอกสาร',
    secondLangLabel: 'ภาษาที่สอง',
    secondLangHint: 'สำหรับเอกสารสองภาษา (เช่น ฝรั่งเศสและเยอรมัน) การวิเคราะห์จะช้าลงเล็กน้อย',
    secondLangNone: 'ไม่มี',
    pageRangeLabel: 'ช่วงหน้า',
    pageRangeHint: 'เว้นว่าง = ทุกหน้า ตัวอย่าง: 1-3, 5, 8-10',
    pageRangePlaceholder: 'ทุกหน้า',
    startButton: 'เริ่มการรู้จำข้อความ',
    groupLocal: 'ภาษาที่รวมไว้',
    groupDistant: 'ภาษาอื่น (ดาวน์โหลดโมเดลเมื่อใช้ครั้งแรก)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `โมเดลของภาษาเหล่านี้ (รวมประมาณ ${taille}) ถูกดาวน์โหลดหนึ่งครั้งจาก raw.githubusercontent.com ไม่มีส่วนใดของเอกสารถูกส่งออกไป`
        : `โมเดลของภาษานี้ (ประมาณ ${taille}) ถูกดาวน์โหลดหนึ่งครั้งจาก raw.githubusercontent.com ไม่มีส่วนใดของเอกสารถูกส่งออกไป`,
    errorModelDownload:
      'ดาวน์โหลดโมเดลภาษาจาก raw.githubusercontent.com ไม่ได้ โปรดตรวจสอบการเชื่อมต่อ แล้วเริ่มการรู้จำข้อความใหม่',
  },
  ja: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'エンジンを読み込み中',
        'Initialisation du moteur': 'エンジンを初期化中',
        'Chargement du modèle de langue': '言語モデルを読み込み中',
        'Téléchargement du modèle de langue': '言語モデルをダウンロード中',
        'Préparation de l’analyse': '解析を準備中',
        'Reconnaissance du texte': 'テキストを認識中',
        'Analyse en cours': '解析中',
      }
      return map[raw] ?? '解析中'
    },
    preparing: '準備しています…',
    pageInfo: (current, total) => `${total}ページ中${current}ページ目`,
    engineNotice:
      '認識エンジン（約4 MB）は、当社のサーバーから1回だけ読み込まれます。ドキュメントが送信されることは決してありません。',
    noEngineNotice: 'すべての処理はお使いのブラウザー内で行われ、オンラインには何も送信されません。',
    errorNoPages: '指定した範囲に該当するページはありません。',
    errorPasswordPdf:
      'このPDFはパスワードで保護されているため、文字認識を実行できません。',
    errorGenericPdf:
      'このPDFの文字を認識できませんでした。有効なファイルかどうかご確認ください。',
    errorGenericImage:
      'この画像の文字を認識できませんでした。有効なJPGまたはPNGファイルかどうかご確認ください。',
    copyError: 'クリップボードへのコピーに失敗しました。ダウンロードをご利用ください。',
    confidenceLabel: '認識の平均信頼度：',
    lowConfidence: '認識に不確かさがあります。スキャンの品質が低いか、傾いている可能性があります。',
    recognizedTextTitle: '認識されたテキスト',
    wordCount: (n) => `${n.toLocaleString('ja-JP')}語`,
    noTextDetected: 'テキストは検出されませんでした。',
    downloadTxt: '.txtをダウンロード',
    copyButton: 'コピー',
    copiedButton: 'コピーしました',
    searchablePdfTitle: '検索可能なテキスト付きPDF',
    searchablePdfDesc:
      '同じレイアウトに、見えないテキストレイヤーを重ねます。ドキュメントのテキストを選択でき、キーワードで検索できるようになります。',
    downloadSearchable: '検索可能なテキスト付きPDFをダウンロード',
    restart: 'やり直す',
    dropLabelReplace: 'ファイルを置き換える',
    dropLabelInitial: 'ここにPDFまたは画像をドロップ',
    dropHint: 'スキャンしたPDFまたは写真 — JPG、PNG',
    docLanguageLabel: 'ドキュメントの言語',
    secondLangLabel: '第2言語',
    secondLangHint: '2か国語のドキュメント（たとえば日本語と英語）向けです。解析の時間が少し長くなります。',
    secondLangNone: 'なし',
    pageRangeLabel: 'ページ範囲',
    pageRangeHint: '空欄の場合はすべてのページです。例：1-3, 5, 8-10',
    pageRangePlaceholder: 'すべてのページ',
    startButton: '文字認識を開始',
    groupLocal: '含まれている言語',
    groupDistant: 'その他の言語（モデルは初回使用時にダウンロード）',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `これらの言語のモデル（合計で約${taille}）は、raw.githubusercontent.comから1回だけダウンロードされます。ドキュメントの内容が外に出ることはありません。`
        : `この言語のモデル（約${taille}）は、raw.githubusercontent.comから1回だけダウンロードされます。ドキュメントの内容が外に出ることはありません。`,
    errorModelDownload:
      'raw.githubusercontent.comから言語モデルをダウンロードできませんでした。接続をご確認のうえ、もう一度文字認識を開始してください。',
  },
  uk: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Завантаження рушія',
        'Initialisation du moteur': 'Ініціалізація рушія',
        'Chargement du modèle de langue': 'Завантаження мовної моделі',
        'Téléchargement du modèle de langue': 'Завантаження мовної моделі з мережі',
        'Préparation de l’analyse': 'Підготовка аналізу',
        'Reconnaissance du texte': 'Розпізнавання тексту',
        'Analyse en cours': 'Триває аналіз',
      }
      return map[raw] ?? 'Триває аналіз'
    },
    preparing: 'Підготовка…',
    pageInfo: (current, total) => `Сторінка ${current} із ${total}`,
    engineNotice:
      'Рушій розпізнавання (близько 4 МБ) завантажується один раз, з наших серверів, а Ваш документ ніколи не надсилається.',
    noEngineNotice: 'Усе відбувається у Вашому браузері: нічого не надсилається в інтернет.',
    errorNoPages: 'Жодна сторінка не відповідає вказаному діапазону.',
    errorPasswordPdf:
      'Цей PDF захищено паролем: розпізнавання тексту в ньому виконати не можна.',
    errorGenericPdf:
      'Не вдалося розпізнати текст цього PDF. Перевірте, чи це дійсний файл.',
    errorGenericImage:
      'Не вдалося розпізнати текст цього зображення. Перевірте, чи це дійсний файл JPG чи PNG.',
    copyError: 'Не вдалося скопіювати в буфер обміну. Скористайтеся завантаженням.',
    confidenceLabel: 'Середня впевненість розпізнавання:',
    lowConfidence: 'Розпізнавання непевне: скан може бути низької якості або нахиленим.',
    recognizedTextTitle: 'Розпізнаний текст',
    wordCount: (n) => `Слів: ${n.toLocaleString('uk-UA')}`,
    noTextDetected: 'Текст не виявлено.',
    downloadTxt: 'Завантажити .txt',
    copyButton: 'Копіювати',
    copiedButton: 'Скопійовано!',
    searchablePdfTitle: 'PDF із текстом, придатним для пошуку',
    searchablePdfDesc:
      'Та сама верстка, із невидимим текстовим шаром, що робить документ придатним для виділення й пошуку за ключовими словами.',
    downloadSearchable: 'Завантажити PDF із текстом, придатним для пошуку',
    restart: 'Почати спочатку',
    dropLabelReplace: 'Замінити файл',
    dropLabelInitial: 'Перетягніть сюди PDF чи зображення',
    dropHint: 'Відсканований PDF чи фото: JPG, PNG',
    docLanguageLabel: 'Мова документа',
    secondLangLabel: 'Друга мова',
    secondLangHint: 'Для двомовного документа (наприклад, українською й англійською); аналіз стає трохи повільнішим.',
    secondLangNone: 'Немає',
    pageRangeLabel: 'Діапазон сторінок',
    pageRangeHint: 'Порожнє поле = усі сторінки. Приклад: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Усі сторінки',
    startButton: 'Почати розпізнавання',
    groupLocal: 'Включені мови',
    groupDistant: 'Інші мови (модель завантажується під час першого використання)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Моделі цих мов (загалом близько ${taille}) завантажуються один раз із raw.githubusercontent.com; з Вашого документа не виходить нічого.`
        : `Модель цієї мови (близько ${taille}) завантажується один раз із raw.githubusercontent.com; з Вашого документа не виходить нічого.`,
    errorModelDownload:
      'Не вдалося завантажити мовну модель із raw.githubusercontent.com. Перевірте зʼєднання й знову запустіть розпізнавання.',
  },
  ko: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': '엔진을 불러오는 중',
        'Initialisation du moteur': '엔진을 초기화하는 중',
        'Chargement du modèle de langue': '언어 모델을 불러오는 중',
        'Téléchargement du modèle de langue': '언어 모델을 내려받는 중',
        'Préparation de l’analyse': '분석을 준비하는 중',
        'Reconnaissance du texte': '텍스트를 인식하는 중',
        'Analyse en cours': '분석 진행 중',
      }
      return map[raw] ?? '분석 진행 중'
    },
    preparing: '준비하는 중…',
    pageInfo: (current, total) => `${total}페이지 중 ${current}페이지`,
    engineNotice:
      '인식 엔진(약 4 MB)은 저희 서버에서 한 번만 불러옵니다. 반면 사용자의 문서는 전송되지 않습니다.',
    noEngineNotice: '모든 처리는 브라우저에서 이루어지며 온라인으로 전송되는 것은 없습니다.',
    errorNoPages: '지정한 범위에 해당하는 페이지가 없습니다.',
    errorPasswordPdf:
      '이 PDF는 비밀번호로 보호되어 있어 텍스트 인식을 실행할 수 없습니다.',
    errorGenericPdf:
      '이 PDF의 텍스트를 인식할 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorGenericImage:
      '이 이미지의 텍스트를 인식할 수 없습니다. 올바른 JPG 또는 PNG 파일인지 확인해 주세요.',
    copyError: '클립보드로 복사하지 못했습니다. 내려받기를 이용해 주세요.',
    confidenceLabel: '인식 평균 신뢰도:',
    lowConfidence: '인식이 불확실합니다. 스캔본의 품질이 낮거나 기울어져 있을 수 있습니다.',
    recognizedTextTitle: '인식된 텍스트',
    wordCount: (n) => `${n.toLocaleString('ko-KR')}단어`,
    noTextDetected: '감지된 텍스트가 없습니다.',
    downloadTxt: '.txt 내려받기',
    copyButton: '복사',
    copiedButton: '복사됨!',
    searchablePdfTitle: '검색 가능한 텍스트가 있는 PDF',
    searchablePdfDesc:
      '레이아웃은 그대로이며, 보이지 않는 텍스트 레이어가 추가되어 문서를 선택하고 키워드로 검색할 수 있게 됩니다.',
    downloadSearchable: '검색 가능한 PDF 내려받기',
    restart: '다시 시작',
    dropLabelReplace: '파일 바꾸기',
    dropLabelInitial: 'PDF 또는 이미지를 여기에 놓으세요',
    dropHint: '스캔한 PDF 또는 사진 — JPG, PNG',
    docLanguageLabel: '문서 언어',
    secondLangLabel: '두 번째 언어',
    secondLangHint: '이중 언어 문서(예: 한국어와 영어)용입니다. 분석이 조금 더 느려집니다.',
    secondLangNone: '없음',
    pageRangeLabel: '페이지 범위',
    pageRangeHint: '비워 두면 모든 페이지입니다. 예: 1-3, 5, 8-10',
    pageRangePlaceholder: '모든 페이지',
    startButton: '인식 시작',
    groupLocal: '포함된 언어',
    groupDistant: '기타 언어(처음 사용할 때 모델을 내려받음)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `이 언어들의 모델(합계 약 ${taille})은 raw.githubusercontent.com에서 한 번만 내려받습니다. 문서의 내용은 어떤 것도 전송되지 않습니다.`
        : `이 언어의 모델(약 ${taille})은 raw.githubusercontent.com에서 한 번만 내려받습니다. 문서의 내용은 어떤 것도 전송되지 않습니다.`,
    errorModelDownload:
      'raw.githubusercontent.com에서 언어 모델을 내려받을 수 없습니다. 연결 상태를 확인하고 인식을 다시 시작해 주세요.',
  },
  ru: {
    translateStage: (raw) => raw,
    preparing: 'Подготовка…',
    pageInfo: (current, total) => `Страница ${current} из ${total}`,
    engineNotice:
      'Движок распознавания (около 4 МБ) загружается один раз с наших серверов — ваш документ при этом никуда не уходит.',
    noEngineNotice: 'Всё происходит в вашем браузере — ничего не отправляется в сеть.',
    errorNoPages: 'Ни одна страница не соответствует указанному диапазону.',
    errorPasswordPdf:
      'Этот PDF защищён паролем: запустить для него распознавание текста невозможно.',
    errorGenericPdf:
      'Не удалось распознать текст в этом PDF. Убедитесь, что это действительно исправный файл.',
    errorGenericImage:
      'Не удалось распознать текст на этом изображении. Убедитесь, что это действительно исправный файл JPG или PNG.',
    copyError: 'Не удалось скопировать в буфер обмена. Воспользуйтесь скачиванием.',
    confidenceLabel: 'Средняя достоверность распознавания:',
    lowConfidence: 'Распознавание ненадёжно — возможно, скан плохого качества или наклонён.',
    recognizedTextTitle: 'Распознанный текст',
    wordCount: (n) => `${n.toLocaleString('ru-RU')} ${formaRu(n, 'слово', 'слова', 'слов')}`,
    noTextDetected: 'Текст не обнаружен.',
    downloadTxt: 'Скачать .txt',
    copyButton: 'Копировать',
    copiedButton: 'Скопировано!',
    searchablePdfTitle: 'PDF с поиском',
    searchablePdfDesc:
      'Та же вёрстка, но с невидимым текстовым слоем, благодаря которому документ можно выделять и искать по ключевым словам.',
    downloadSearchable: 'Скачать PDF с поиском',
    restart: 'Начать заново',
    dropLabelReplace: 'Заменить файл',
    dropLabelInitial: 'Перетащите сюда PDF или изображение',
    dropHint: 'Отсканированный PDF или фото — JPG, PNG',
    docLanguageLabel: 'Язык документа',
    secondLangLabel: 'Второй язык',
    secondLangHint: 'Для двуязычного документа (например, французский и немецкий); анализ при этом немного медленнее.',
    secondLangNone: 'Нет',
    pageRangeLabel: 'Диапазон страниц',
    pageRangeHint: 'Пусто = все страницы. Пример: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Все страницы',
    startButton: 'Запустить распознавание',
    groupLocal: 'Включённые языки',
    groupDistant: 'Другие языки (модель загружается при первом использовании)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Модели этих языков (в сумме около ${taille}) загружаются один раз с raw.githubusercontent.com; ничего из вашего документа не отправляется.`
        : `Модель этого языка (около ${taille}) загружается один раз с raw.githubusercontent.com; ничего из вашего документа не отправляется.`,
    errorModelDownload:
      'Не удалось загрузить языковую модель с raw.githubusercontent.com. Проверьте соединение и снова запустите распознавание.',
  },
  zh: {
    translateStage: (raw) => raw,
    preparing: '正在准备…',
    pageInfo: (current, total) => `第 ${current} 页，共 ${total} 页`,
    engineNotice:
      '识别引擎（约 4 MB）只会从我们的服务器加载一次——而您的文档绝不会被发送出去。',
    noEngineNotice: '一切都在您的浏览器中完成——不会向网上发送任何内容。',
    errorNoPages: '没有任何页面符合所指定的范围。',
    errorPasswordPdf:
      '此 PDF 受密码保护：无法对其进行文字识别。',
    errorGenericPdf:
      '无法识别此 PDF 中的文字。请确认它是有效的文件。',
    errorGenericImage:
      '无法识别这张图片中的文字。请确认它是有效的 JPG 或 PNG 文件。',
    copyError: '复制到剪贴板失败。请改用下载。',
    confidenceLabel: '识别的平均置信度：',
    lowConfidence: '识别结果不确定——扫描件的质量可能较低，或者有倾斜。',
    recognizedTextTitle: '识别出的文字',
    wordCount: (n) => `${n.toLocaleString('zh-CN')} 个词`,
    noTextDetected: '没有检测到任何文字。',
    downloadTxt: '下载 .txt',
    copyButton: '复制',
    copiedButton: '已复制！',
    searchablePdfTitle: '可搜索的 PDF',
    searchablePdfDesc:
      '版式保持不变，并带有一层不可见的文字层，使文档可以选中，也可以按关键词搜索。',
    downloadSearchable: '下载可搜索的 PDF',
    restart: '重新开始',
    dropLabelReplace: '更换文件',
    dropLabelInitial: '请把 PDF 或图片放到这里',
    dropHint: '扫描的 PDF 或照片——JPG、PNG',
    docLanguageLabel: '文档语言',
    secondLangLabel: '第二语言',
    secondLangHint: '适用于双语文档（例如法语和德语）；分析会稍慢一些。',
    secondLangNone: '无',
    pageRangeLabel: '页码范围',
    pageRangeHint: '留空表示所有页面。例如：1-3, 5, 8-10',
    pageRangePlaceholder: '所有页面',
    startButton: '开始识别',
    groupLocal: '内置语言',
    groupDistant: '其他语言（首次使用时下载模型）',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `这些语言的模型（共约 ${taille}）会从 raw.githubusercontent.com 下载一次；您文档中的任何内容都不会发送出去。`
        : `此语言的模型（约 ${taille}）会从 raw.githubusercontent.com 下载一次；您文档中的任何内容都不会发送出去。`,
    errorModelDownload:
      '无法从 raw.githubusercontent.com 下载语言模型。请检查您的网络连接，然后重新开始识别。',
  },
  pl: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Wczytywanie silnika',
        'Initialisation du moteur': 'Inicjalizowanie silnika',
        'Chargement du modèle de langue': 'Wczytywanie modelu języka',
        'Téléchargement du modèle de langue': 'Pobieranie modelu języka',
        'Préparation de l’analyse': 'Przygotowywanie analizy',
        'Reconnaissance du texte': 'Rozpoznawanie tekstu',
        'Analyse en cours': 'Trwa analiza',
      }
      return map[raw] ?? 'Trwa analiza'
    },
    preparing: 'Przygotowywanie…',
    pageInfo: (current, total) => `Strona ${current} z ${total}`,
    engineNotice:
      'Silnik rozpoznawania (około 4 MB) jest wczytywany tylko raz, z naszych serwerów — Twój dokument natomiast nigdy nie jest wysyłany.',
    noEngineNotice: 'Wszystko dzieje się w Twojej przeglądarce — nic nie jest wysyłane online.',
    errorNoPages: 'Żadna strona nie odpowiada podanemu zakresowi.',
    errorPasswordPdf:
      'Ten plik PDF jest zabezpieczony hasłem: nie można na nim uruchomić rozpoznawania tekstu.',
    errorGenericPdf:
      'Nie udało się rozpoznać tekstu w tym pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorGenericImage:
      'Nie udało się rozpoznać tekstu na tym obrazie. Sprawdź, czy to prawidłowy plik JPG lub PNG.',
    copyError: 'Kopiowanie do schowka nie powiodło się. Skorzystaj z pobierania.',
    confidenceLabel: 'Średnia pewność rozpoznania:',
    lowConfidence: 'Niepewne rozpoznanie — skan może być niskiej jakości albo przekrzywiony.',
    recognizedTextTitle: 'Rozpoznany tekst',
    wordCount: (n) => `${n.toLocaleString('pl-PL')} ${n === 1 ? 'słowo' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'słowa' : 'słów'}`,
    noTextDetected: 'Nie wykryto tekstu.',
    downloadTxt: 'Pobierz .txt',
    copyButton: 'Kopiuj',
    copiedButton: 'Skopiowano!',
    searchablePdfTitle: 'PDF z przeszukiwalnym tekstem',
    searchablePdfDesc:
      'Ten sam układ, z niewidoczną warstwą tekstu, która czyni dokument zaznaczalnym i przeszukiwalnym pod kątem słów kluczowych.',
    downloadSearchable: 'Pobierz plik PDF z przeszukiwalnym tekstem',
    restart: 'Zacznij od nowa',
    dropLabelReplace: 'Zastąp plik',
    dropLabelInitial: 'Upuść tutaj plik PDF lub obraz',
    dropHint: 'Zeskanowany plik PDF lub zdjęcie — JPG, PNG',
    docLanguageLabel: 'Język dokumentu',
    secondLangLabel: 'Drugi język',
    secondLangHint: 'Dla dokumentu dwujęzycznego (na przykład polski i angielski); analiza jest wtedy nieco wolniejsza.',
    secondLangNone: 'Brak',
    pageRangeLabel: 'Zakres stron',
    pageRangeHint: 'Puste = wszystkie strony. Przykład: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Wszystkie strony',
    startButton: 'Rozpocznij rozpoznawanie',
    groupLocal: 'Języki wbudowane',
    groupDistant: 'Inne języki (model pobierany przy pierwszym użyciu)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Modele tych języków (łącznie około ${taille}) są pobierane tylko raz z raw.githubusercontent.com; nic z Twojego dokumentu nie wychodzi.`
        : `Model tego języka (około ${taille}) jest pobierany tylko raz z raw.githubusercontent.com; nic z Twojego dokumentu nie wychodzi.`,
    errorModelDownload:
      'Nie udało się pobrać modelu językowego z raw.githubusercontent.com. Sprawdź swoje połączenie i uruchom rozpoznawanie ponownie.',
  },
  tr: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Motor yükleniyor',
        'Initialisation du moteur': 'Motor başlatılıyor',
        'Chargement du modèle de langue': 'Dil modeli yükleniyor',
        'Téléchargement du modèle de langue': 'Dil modeli indiriliyor',
        'Préparation de l’analyse': 'Analiz hazırlanıyor',
        'Reconnaissance du texte': 'Metin tanınıyor',
        'Analyse en cours': 'Analiz sürüyor',
      }
      return map[raw] ?? 'Analiz sürüyor'
    },
    preparing: 'Hazırlanıyor…',
    pageInfo: (current, total) => `${total} sayfadan ${current}.`,
    engineNotice:
      'Tanıma motoru (yaklaşık 4 MB) yalnızca bir kez, sunucularımızdan yüklenir — belgeniz ise asla gönderilmez.',
    noEngineNotice: 'Her şey tarayıcınızda gerçekleşir — hiçbir şey çevrimiçi gönderilmez.',
    errorNoPages: 'Belirtilen aralığa uyan sayfa yok.',
    errorPasswordPdf:
      'Bu PDF parola korumalı: üzerinde metin tanıma çalıştırılamaz.',
    errorGenericPdf:
      'Bu PDF’in metni tanınamadı. Geçerli bir dosya olduğundan emin olun.',
    errorGenericImage:
      'Bu görselin metni tanınamadı. Geçerli bir JPG veya PNG dosyası olduğundan emin olun.',
    copyError: 'Panoya kopyalama başarısız oldu. İndirmeyi kullanın.',
    confidenceLabel: 'Ortalama tanıma güveni:',
    lowConfidence: 'Belirsiz tanıma — tarama düşük kaliteli veya eğik olabilir.',
    recognizedTextTitle: 'Tanınan metin',
    wordCount: (n) => `${n.toLocaleString('tr-TR')} kelime`,
    noTextDetected: 'Metin tespit edilmedi.',
    downloadTxt: '.txt indir',
    copyButton: 'Kopyala',
    copiedButton: 'Kopyalandı!',
    searchablePdfTitle: 'Aranabilir metinli PDF',
    searchablePdfDesc:
      'Aynı düzen, belgeyi seçilebilir ve anahtar kelimeyle aranabilir kılan görünmez bir metin katmanıyla.',
    downloadSearchable: 'Aranabilir metinli PDF’i indir',
    restart: 'Yeniden başla',
    dropLabelReplace: 'Dosyayı değiştir',
    dropLabelInitial: 'Buraya bir PDF veya görsel bırakın',
    dropHint: 'Taranmış PDF veya fotoğraf — JPG, PNG',
    docLanguageLabel: 'Belge dili',
    secondLangLabel: 'İkinci dil',
    secondLangHint: 'İki dilli bir belge için (örneğin Türkçe ve İngilizce); analiz biraz daha yavaş olur.',
    secondLangNone: 'Yok',
    pageRangeLabel: 'Sayfa aralığı',
    pageRangeHint: 'Boş = tüm sayfalar. Örnek: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Tüm sayfalar',
    startButton: 'Tanımayı başlat',
    groupLocal: 'Dahil olan diller',
    groupDistant: 'Diğer diller (model ilk kullanımda indirilir)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Bu dillerin modelleri (toplam yaklaşık ${taille}) raw.githubusercontent.com adresinden yalnızca bir kez indirilir; belgenizden hiçbir şey çıkmaz.`
        : `Bu dilin modeli (yaklaşık ${taille}) raw.githubusercontent.com adresinden yalnızca bir kez indirilir; belgenizden hiçbir şey çıkmaz.`,
    errorModelDownload:
      'Dil modeli raw.githubusercontent.com adresinden indirilemedi. Bağlantınızı kontrol edin ve tanımayı yeniden başlatın.',
  },
  id: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Memuat mesin',
        'Initialisation du moteur': 'Menginisialisasi mesin',
        'Chargement du modèle de langue': 'Memuat model bahasa',
        'Téléchargement du modèle de langue': 'Mengunduh model bahasa',
        'Préparation de l’analyse': 'Menyiapkan analisis',
        'Reconnaissance du texte': 'Mengenali teks',
        'Analyse en cours': 'Analisis sedang berlangsung',
      }
      return map[raw] ?? 'Analisis sedang berlangsung'
    },
    preparing: 'Menyiapkan…',
    pageInfo: (current, total) => `Halaman ${current} dari ${total}`,
    engineNotice:
      'Mesin pengenalan (sekitar 4 MB) dimuat satu kali saja, dari server kami — dokumen Anda, sebaliknya, tidak pernah dikirim.',
    noEngineNotice: 'Semuanya terjadi di peramban Anda — tidak ada yang dikirim secara daring.',
    errorNoPages: 'Tidak ada halaman yang sesuai dengan rentang yang ditentukan.',
    errorPasswordPdf:
      'PDF ini dilindungi kata sandi: pengenalan teks tidak dapat dijalankan padanya.',
    errorGenericPdf:
      'Teks dari PDF ini tidak dapat dikenali. Periksa apakah berkas ini valid.',
    errorGenericImage:
      'Teks dari gambar ini tidak dapat dikenali. Periksa apakah berkas ini JPG atau PNG yang valid.',
    copyError: 'Penyalinan ke papan klip gagal. Gunakan unduhan.',
    confidenceLabel: 'Keyakinan rata-rata pengenalan:',
    lowConfidence: 'Pengenalan tidak pasti — hasil pindai mungkin berkualitas rendah atau miring.',
    recognizedTextTitle: 'Teks yang dikenali',
    wordCount: (n) => `${n.toLocaleString('id-ID')} kata`,
    noTextDetected: 'Tidak ada teks yang terdeteksi.',
    downloadTxt: 'Unduh .txt',
    copyButton: 'Salin',
    copiedButton: 'Tersalin!',
    searchablePdfTitle: 'PDF dengan teks yang dapat dicari',
    searchablePdfDesc:
      'Tata letak sama, dengan lapisan teks tak terlihat yang membuat dokumen dapat dipilih dan dicari berdasarkan kata kunci.',
    downloadSearchable: 'Unduh PDF dengan teks yang dapat dicari',
    restart: 'Mulai lagi',
    dropLabelReplace: 'Ganti berkas',
    dropLabelInitial: 'Letakkan PDF atau gambar di sini',
    dropHint: 'PDF hasil pindai atau foto — JPG, PNG',
    docLanguageLabel: 'Bahasa dokumen',
    secondLangLabel: 'Bahasa kedua',
    secondLangHint: 'Untuk dokumen dwibahasa (bahasa Indonesia dan Inggris, misalnya); analisis menjadi sedikit lebih lambat.',
    secondLangNone: 'Tidak ada',
    pageRangeLabel: 'Rentang halaman',
    pageRangeHint: 'Kosong = semua halaman. Contoh: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Semua halaman',
    startButton: 'Mulai pengenalan',
    groupLocal: 'Bahasa yang disertakan',
    groupDistant: 'Bahasa lain (model diunduh saat pertama kali digunakan)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Model bahasa-bahasa ini (sekitar ${taille} total) diunduh satu kali dari raw.githubusercontent.com; tidak ada bagian dokumen Anda yang keluar.`
        : `Model bahasa ini (sekitar ${taille}) diunduh satu kali dari raw.githubusercontent.com; tidak ada bagian dokumen Anda yang keluar.`,
    errorModelDownload:
      'Model bahasa tidak dapat diunduh dari raw.githubusercontent.com. Periksa koneksi Anda dan mulai lagi pengenalan.',
  },
  nl: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Motor laden',
        'Initialisation du moteur': 'Motor initialiseren',
        'Chargement du modèle de langue': 'Taalmodel laden',
        'Téléchargement du modèle de langue': 'Taalmodel downloaden',
        'Préparation de l’analyse': 'Analyse voorbereiden',
        'Reconnaissance du texte': 'Tekst herkennen',
        'Analyse en cours': 'Analyse bezig',
      }
      return map[raw] ?? 'Analyse bezig'
    },
    preparing: 'Voorbereiden…',
    pageInfo: (current, total) => `Pagina ${current} van ${total}`,
    engineNotice:
      'De herkenningsengine (ongeveer 4 MB) wordt eenmalig geladen, vanaf onze servers — uw document zelf wordt nooit ergens naartoe gestuurd.',
    noEngineNotice: 'Alles gebeurt in uw browser — er wordt niets online verstuurd.',
    errorNoPages: 'Geen enkele pagina komt overeen met het opgegeven bereik.',
    errorPasswordPdf:
      'Deze PDF is beveiligd met een wachtwoord: tekstherkenning kan er niet op worden uitgevoerd.',
    errorGenericPdf:
      'De tekst van deze PDF kon niet worden herkend. Controleer of het een geldig bestand is.',
    errorGenericImage:
      'De tekst van deze afbeelding kon niet worden herkend. Controleer of het een geldig JPG- of PNG-bestand is.',
    copyError: 'Kopiëren naar het klembord is mislukt. Gebruik in plaats daarvan de download.',
    confidenceLabel: 'Gemiddelde herkenningsbetrouwbaarheid:',
    lowConfidence: 'Onzekere herkenning — de scan is mogelijk van lage kwaliteit of scheef.',
    recognizedTextTitle: 'Herkende tekst',
    wordCount: (n) => `${n.toLocaleString('nl-NL')} ${n !== 1 ? 'woorden' : 'woord'}`,
    noTextDetected: 'Er is geen tekst gedetecteerd.',
    downloadTxt: '.txt downloaden',
    copyButton: 'Kopiëren',
    copiedButton: 'Gekopieerd!',
    searchablePdfTitle: 'Doorzoekbare PDF',
    searchablePdfDesc:
      'Dezelfde opmaak, met een onzichtbare tekstlaag waardoor het document selecteerbaar en doorzoekbaar wordt op trefwoord.',
    downloadSearchable: 'De doorzoekbare PDF downloaden',
    restart: 'Opnieuw beginnen',
    dropLabelReplace: 'Het bestand vervangen',
    dropLabelInitial: 'Sleep hier een PDF of een afbeelding',
    dropHint: 'Gescande PDF of foto — JPG, PNG',
    docLanguageLabel: 'Taal van het document',
    secondLangLabel: 'Tweede taal',
    secondLangHint: 'Voor een tweetalig document (bijvoorbeeld Nederlands en Frans); de analyse duurt dan iets langer.',
    secondLangNone: 'Geen',
    pageRangeLabel: 'Paginabereik',
    pageRangeHint: 'Leeg = alle pagina’s. Voorbeeld: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Alle pagina’s',
    startButton: 'Herkenning starten',
    groupLocal: 'Meegeleverde talen',
    groupDistant: 'Andere talen (model wordt bij eerste gebruik gedownload)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `De modellen voor deze talen (in totaal ongeveer ${taille}) worden eenmalig gedownload van raw.githubusercontent.com; er wordt niets van uw document verzonden.`
        : `Het model voor deze taal (ongeveer ${taille}) wordt eenmalig gedownload van raw.githubusercontent.com; er wordt niets van uw document verzonden.`,
    errorModelDownload:
      'Het taalmodel kon niet worden gedownload van raw.githubusercontent.com. Controleer uw verbinding en start de herkenning opnieuw.',
  },
  vi: {
    translateStage: (raw) => {
      const map: Record<string, string> = {
        'Chargement du moteur': 'Đang tải công cụ',
        'Initialisation du moteur': 'Đang khởi tạo công cụ',
        'Chargement du modèle de langue': 'Đang tải mô hình ngôn ngữ',
        'Téléchargement du modèle de langue': 'Đang tải xuống mô hình ngôn ngữ',
        'Préparation de l’analyse': 'Đang chuẩn bị phân tích',
        'Reconnaissance du texte': 'Đang nhận dạng văn bản',
        'Analyse en cours': 'Đang phân tích',
      }
      return map[raw] ?? 'Đang phân tích'
    },
    preparing: 'Đang chuẩn bị…',
    pageInfo: (current, total) => `Trang ${current} trên ${total}`,
    engineNotice:
      'Công cụ nhận dạng (khoảng 4 MB) chỉ tải một lần, từ máy chủ của chúng tôi — còn tài liệu của bạn thì không bao giờ được gửi đi.',
    noEngineNotice: 'Mọi thứ diễn ra trong trình duyệt của bạn — không có gì được gửi lên mạng.',
    errorNoPages: 'Không có trang nào khớp với phạm vi đã chỉ định.',
    errorPasswordPdf:
      'Tệp PDF này được bảo vệ bằng mật khẩu: không thể chạy nhận dạng văn bản trên đó.',
    errorGenericPdf:
      'Không thể nhận dạng văn bản của tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorGenericImage:
      'Không thể nhận dạng văn bản của hình ảnh này. Hãy kiểm tra xem đây có đúng là một tệp JPG hoặc PNG hợp lệ không.',
    copyError: 'Sao chép vào bộ nhớ tạm thất bại. Hãy dùng tính năng tải xuống.',
    confidenceLabel: 'Độ tin cậy trung bình của nhận dạng:',
    lowConfidence: 'Nhận dạng chưa chắc chắn — bản quét có thể chất lượng thấp hoặc bị nghiêng.',
    recognizedTextTitle: 'Văn bản đã nhận dạng',
    wordCount: (n) => `${n.toLocaleString('vi-VN')} từ`,
    noTextDetected: 'Không phát hiện văn bản nào.',
    downloadTxt: 'Tải xuống .txt',
    copyButton: 'Sao chép',
    copiedButton: 'Đã sao chép!',
    searchablePdfTitle: 'PDF có thể tìm kiếm',
    searchablePdfDesc:
      'Bố cục giữ nguyên, kèm một lớp văn bản vô hình giúp tài liệu có thể chọn và tìm kiếm theo từ khóa.',
    downloadSearchable: 'Tải xuống PDF có thể tìm kiếm',
    restart: 'Bắt đầu lại',
    dropLabelReplace: 'Thay thế tệp',
    dropLabelInitial: 'Thả một tệp PDF hoặc hình ảnh vào đây',
    dropHint: 'PDF đã quét hoặc ảnh chụp — JPG, PNG',
    docLanguageLabel: 'Ngôn ngữ của tài liệu',
    secondLangLabel: 'Ngôn ngữ thứ hai',
    secondLangHint: 'Dành cho tài liệu song ngữ (ví dụ tiếng Pháp và tiếng Đức); quá trình phân tích sẽ chậm hơn một chút.',
    secondLangNone: 'Không có',
    pageRangeLabel: 'Phạm vi trang',
    pageRangeHint: 'Để trống = tất cả các trang. Ví dụ: 1-3, 5, 8-10',
    pageRangePlaceholder: 'Tất cả các trang',
    startButton: 'Bắt đầu nhận dạng',
    groupLocal: 'Ngôn ngữ có sẵn',
    groupDistant: 'Ngôn ngữ khác (mô hình được tải khi dùng lần đầu)',
    modelNotice: (taille, plusieurs) =>
      plusieurs
        ? `Các mô hình của những ngôn ngữ này (tổng cộng khoảng ${taille}) được tải một lần từ raw.githubusercontent.com; không có gì trong tài liệu của bạn được gửi đi.`
        : `Mô hình của ngôn ngữ này (khoảng ${taille}) được tải một lần từ raw.githubusercontent.com; không có gì trong tài liệu của bạn được gửi đi.`,
    errorModelDownload:
      'Không thể tải mô hình ngôn ngữ từ raw.githubusercontent.com. Hãy kiểm tra kết nối của bạn, rồi thử nhận dạng lại.',
  },
}

export default function OcrPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [kind, setKind] = useState<Kind>('pdf')
  const [ocrLang, setOcrLang] = useState<string>(ocrLangParDefaut[lang] ?? 'fra')
  const [secondeLangue, setSecondeLangue] = useState('')
  const [pageRange, setPageRange] = useState('')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<OcrResultData | null>(null)
  const [copied, setCopied] = useState(false)

  const [stage, setStage] = useState('')
  const [progress, setProgress] = useState(0)
  const [pageInfoState, setPageInfoState] = useState({ current: 0, total: 0 })
  const [showEngineNotice, setShowEngineNotice] = useState(false)
  const [telechargeModele, setTelechargeModele] = useState(false)
  const engineWarmedRef = useRef(false)

  // Noms des langues dans la langue de l'interface, triés ; les six modèles
  // servis par VellumPDF en tête.
  const langues = useMemo(() => optionsLangues(lang), [lang])
  const groupesLangues = (exclue?: string) => [
    { label: t.groupLocal, options: langues.locales.filter((o) => o.value !== exclue) },
    { label: t.groupDistant, options: langues.distantes.filter((o) => o.value !== exclue) },
  ]
  // Modèles à télécharger pour les langues choisies : annoncés avant le lancement.
  const languesChoisies = [ocrLang, ...(secondeLangue && secondeLangue !== ocrLang ? [secondeLangue] : [])]
  const distantes = languesChoisies.filter((code) => !estLangueLocale(code))
  const poidsDistant = distantes.reduce((somme, code) => somme + (tailleModeleDistant(code) ?? 0), 0)
  const annonceModele = distantes.length > 0 ? t.modelNotice(formatBytes(poidsDistant, lang), distantes.length > 1) : ''

  const addFile = (files: File[]) => {
    const f = files[0]
    if (!f) return
    setFile(f)
    setKind(f.type === 'application/pdf' ? 'pdf' : 'image')
    setPageRange('')
    setResult(null)
    setError('')
    setState('ready')
  }

  const reset = () => {
    oublierDepot()
    setFile(null)
    setResult(null)
    setError('')
    setPageRange('')
    setStage('')
    setProgress(0)
    setPageInfoState({ current: 0, total: 0 })
    setCopied(false)
    setState('idle')
  }

  const run = async () => {
    if (!file) return
    setState('working')
    setError('')
    setProgress(0)
    setStage(t.preparing)
    setPageInfoState({ current: 0, total: 0 })
    const isFirstRun = !engineWarmedRef.current
    setShowEngineNotice(isFirstRun)

    let worker: Worker | null = null

    try {
      worker = await createOcrWorker(languesChoisies.join('+'), (p) => {
        setTelechargeModele(p.status === STATUT_TELECHARGEMENT)
        setStage(t.translateStage(p.status))
        setProgress(p.progress)
      })
      setTelechargeModele(false)
      engineWarmedRef.current = true
      setShowEngineNotice(false)

      const lib = await chargerPdfLib()
      const outDoc = await lib.PDFDocument.create()
      const texts: string[] = []
      const allWords: OcrWord[] = []

      if (kind === 'pdf') {
        const bytes = await readFileBytes(file)
        // La page d'origine est gardée telle quelle et reçoit seulement la
        // couche de texte : qualité du scan intacte, pas de recompression. Si
        // pdf-lib ne peut pas ouvrir le fichier (chiffré, abîmé), chaque page
        // est recomposée en image, comme avant.
        let source: PDFDocument | null = null
        try {
          source = await lib.PDFDocument.load(bytes, { updateMetadata: false })
        } catch {
          source = null
        }
        const doc = await openPdfJsDoc(bytes)
        try {
          const pageCount: number = doc.numPages
          const indices = pageRange.trim()
            ? parsePageRanges(pageRange, pageCount)
            : Array.from({ length: pageCount }, (_, i) => i)
          if (indices.length === 0) throw new Error('NO_PAGES')

          const gardees = new Map<number, PDFPage>()
          if (source && source.getPageCount() === pageCount) {
            const sansTexte: number[] = []
            for (const index of indices) {
              if (!(await pageADejaDuTexte(await doc.getPage(index + 1)))) sansTexte.push(index)
            }
            try {
              const copies = await outDoc.copyPages(source, sansTexte)
              sansTexte.forEach((index, i) => gardees.set(index, copies[i]))
            } catch {
              gardees.clear()
            }
          }

          for (let i = 0; i < indices.length; i++) {
            setPageInfoState({ current: i + 1, total: indices.length })
            const pageIndex = indices[i]
            // Échelle 2 : l'OCR a besoin de résolution.
            const rendered = await renderPageToCanvas(doc, pageIndex, 2)
            const pdfjsPage = await doc.getPage(pageIndex + 1)
            const { text, words, pdf } = await recognizeCanvas(worker, rendered.canvas, { pdf: true })
            texts.push(text)
            allWords.push(...words)
            const gardee = gardees.get(pageIndex)
            // Même viewport que le rendu : la couche suit rotation et zone visible.
            const versPage = matriceImageVersPage(pdfjsPage.getViewport({ scale: 2 }).transform)
            if (gardee && (await poserCouche(lib, outDoc, gardee, rendered.canvas, pdf, versPage, text))) {
              outDoc.addPage(gardee)
            } else {
              const basePt = pdfjsPage.getViewport({ scale: 1 })
              await ajouterPageImage(lib, outDoc, rendered.canvas, basePt.width, basePt.height, pdf, text)
            }
          }
        } finally {
          await closePdfJsDoc(doc)
        }
      } else {
        setPageInfoState({ current: 1, total: 1 })
        const canvas = await loadImageToCanvas(file)
        const { text, words, pdf } = await recognizeCanvas(worker, canvas, { pdf: true })
        texts.push(text)
        allWords.push(...words)
        await ajouterPageImage(lib, outDoc, canvas, canvas.width, canvas.height, pdf, text)
      }

      const searchablePdf = await outDoc.save({ useObjectStreams: true })
      const text = texts.join('\n\n').trim()
      const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0
      const confidence =
        allWords.length > 0
          ? Math.round(allWords.reduce((sum, w) => sum + w.confidence, 0) / allWords.length)
          : 0

      setResult({ text, wordCount, confidence, searchablePdf })
      setState('done')
    } catch (e) {
      const name = e instanceof Error ? e.name : ''
      const message = e instanceof Error ? e.message : ''
      if (message === 'NO_PAGES') {
        setError(t.errorNoPages)
      } else if (message === ERREUR_MODELE) {
        setError(t.errorModelDownload)
      } else if (name === 'PasswordException' || /password|encrypt/i.test(message)) {
        setError(t.errorPasswordPdf)
      } else if (kind === 'pdf') {
        setError(t.errorGenericPdf)
      } else {
        setError(t.errorGenericImage)
      }
      setState('ready')
    } finally {
      if (worker) {
        await worker.terminate()
      }
      setShowEngineNotice(false)
      setTelechargeModele(false)
    }
  }

  const handleDownloadTxt = () => {
    if (!file || !result) return
    downloadBlob(result.text, `${baseName(file.name)}.txt`, 'text/plain;charset=utf-8')
  }

  const handleDownloadSearchable = () => {
    if (!file || !result) return
    downloadBlob(result.searchablePdf.slice(), `cherchable-${baseName(file.name)}.pdf`)
  }

  const handleCopy = async () => {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result.text)
      window.dispatchEvent(new Event('vellum:usage'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError(t.copyError)
    }
  }

  if (state === 'working') {
    const pct = Math.round(clamp01(progress) * 100)
    return (
      <ToolShell tool={tool}>
        <PanneauRamene className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
          <Loader2 className="size-8 animate-spin text-gold-500" />
          <p className="text-sm font-medium text-ink-700">{stage || t.preparing}</p>
          {pageInfoState.total > 0 && (
            <p className="text-xs text-ink-500">{t.pageInfo(pageInfoState.current, pageInfoState.total)}</p>
          )}
          <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-ink-900/10">
            <div
              className="h-full rounded-full bg-gold-400 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="max-w-sm text-xs text-ink-500">
            {telechargeModele ? annonceModele : showEngineNotice ? t.engineNotice : t.noEngineNotice}
          </p>
        </PanneauRamene>
      </ToolShell>
    )
  }

  if (state === 'done' && result && file) {
    return (
      <ToolShell tool={tool}>
        <PanneauRamene className="flex flex-col gap-5">
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-semibold text-ink-900">
              {file.name}
            </p>
            <p className="text-xs text-ink-500">
              {t.confidenceLabel} <span className="font-semibold text-ink-900">{result.confidence}%</span>
            </p>
          </div>

          {result.confidence < 70 && <ErrorNote message={t.lowConfidence} />}

          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-ink-900">
                  {t.recognizedTextTitle}
                </h3>
                <span className="text-xs text-ink-500">{t.wordCount(result.wordCount)}</span>
              </div>
              {/* dir="auto" : un texte arabe ou hébreu s'aligne à droite. */}
              <pre
                dir="auto"
                className="max-h-96 overflow-auto whitespace-pre-wrap rounded-xl border border-ink-900/10 bg-white p-4 font-mono text-xs leading-relaxed text-ink-800"
              >
                {result.text || t.noTextDetected}
              </pre>
              <div className="flex flex-wrap gap-2">
                <Button variant="ghost" onClick={handleDownloadTxt}>
                  <Download className="size-4" />
                  {t.downloadTxt}
                </Button>
                <Button variant="ghost" onClick={handleCopy}>
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                  {copied ? t.copiedButton : t.copyButton}
                </Button>
              </div>
            </div>

            {/* Le PDF cherchable d'abord sur téléphone : sous le texte reconnu,
                son bouton était un écran plus bas. */}
            <div className="order-first flex flex-col gap-3 md:order-none rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-5">
              <h3 className="font-display text-base font-semibold text-ink-900">
                {t.searchablePdfTitle}
              </h3>
              <p className="text-sm text-ink-500">{t.searchablePdfDesc}</p>
              <Button
                variant="gold"
                data-principal=""
                onClick={handleDownloadSearchable}
                className="self-start"
              >
                <Download className="size-4" />
                {t.downloadSearchable}
              </Button>
            </div>
          </div>

          {/* Ce que le navigateur a mesuré : le téléchargement d'un modèle de
              langue y figure sur sa propre ligne, jamais parmi les envois. */}
          <TemoinReseau tone="clair" />

          <button
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2 self-center rounded-full px-5 py-3 text-sm font-medium text-ink-500 transition hover:text-ink-900"
          >
            <RefreshCw className="size-4" />
            {t.restart}
          </button>
        </PanneauRamene>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf,image/png,image/jpeg"
          onFiles={addFile}
          label={file ? t.dropLabelReplace : t.dropLabelInitial}
          hint={file ? undefined : t.dropHint}
          compact={!!file}
        />

        {error && <ErrorNote message={error} />}

        {file && (
          <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            {kind === 'pdf' ? (
              <FileText className="size-4 shrink-0 text-gold-500" />
            ) : (
              <ImageIcon className="size-4 shrink-0 text-gold-500" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
              <p className="text-xs text-ink-500">{formatBytes(file.size)}</p>
            </div>
          </div>
        )}

        {file && (
          <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
            <OptionRow label={t.docLanguageLabel}>
              <SelectField
                value={ocrLang}
                onChange={(e) => setOcrLang(e.target.value)}
                groups={groupesLangues()}
                className="w-full max-w-full sm:w-64"
              />
            </OptionRow>
            <OptionRow label={t.secondLangLabel} hint={t.secondLangHint}>
              <SelectField
                value={secondeLangue === ocrLang ? '' : secondeLangue}
                onChange={(e) => setSecondeLangue(e.target.value)}
                options={[{ value: '', label: t.secondLangNone }]}
                groups={groupesLangues(ocrLang)}
                className="w-full max-w-full sm:w-64"
              />
            </OptionRow>
            {kind === 'pdf' && (
              <OptionRow label={t.pageRangeLabel} hint={t.pageRangeHint}>
                <TextField
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  placeholder={t.pageRangePlaceholder}
                  className="w-56"
                />
              </OptionRow>
            )}
          </div>
        )}

        {file && annonceModele && (
          <p className="flex items-start gap-2 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3 text-xs leading-relaxed text-ink-500">
            <Download className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
            <span>{annonceModele}</span>
          </p>
        )}

        {file && (
          <Button onClick={run} className="bouton-final self-center">
            <ScanText className="size-4" />
            {t.startButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
