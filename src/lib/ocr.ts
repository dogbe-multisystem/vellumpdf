import type { Worker } from 'tesseract.js'
import {
  adresseModeleDistant,
  estLangueConnue,
  estLangueLocale,
  tailleModeleDistant,
  type OcrLang,
} from './ocr-langues'

/**
 * OCR local via Tesseract compilé en WebAssembly. Worker et cœur WASM sont
 * servis depuis /tesseract/ (copiés dans public/), comme les six modèles de
 * langue les plus demandés. Les autres modèles viennent, au premier usage et
 * après annonce à l'écran, du dépôt officiel de Tesseract sur
 * raw.githubusercontent.com (voir ocr-langues.ts) : un téléchargement, jamais
 * un envoi, le document ne quitte pas le navigateur.
 *
 * Les modèles sont chargés par la page elle-même, puis remis au worker :
 * ainsi le témoin réseau voit ce téléchargement (un worker a sa propre
 * chronologie réseau, que la page ne lit pas), et une coupure réseau devient
 * une erreur claire au lieu d'un worker qui attend sans fin.
 */

export type { OcrLang } from './ocr-langues'

export const ocrLangLabels: Record<OcrLang, string> = {
  fra: 'Français',
  deu: 'Allemand',
  ita: 'Italien',
  eng: 'Anglais',
  spa: 'Espagnol',
  por: 'Portugais',
  hin: 'Hindi',
  ara: 'Arabe',
  tha: 'Thaï',
  jpn: 'Japonais',
  ukr: 'Ukrainien',
  kor: 'Coréen',
  rus: 'Russe',
  chi_sim: 'Chinois simplifié',
  pol: 'Polonais',
  tur: 'Turc',
  ind: 'Indonésien',
  nld: 'Néerlandais',
  vie: 'Vietnamien',
}

/**
 * Langue d'OCR proposée par défaut selon la langue de l'interface : un
 * cabinet zurichois qui océrise un scan allemand ne doit pas avoir à penser
 * à changer le modèle avant de lancer l'analyse.
 */
export const ocrLangParDefaut: Record<string, OcrLang> = {
  fr: 'fra',
  de: 'deu',
  it: 'ita',
  en: 'eng',
  es: 'spa',
  pt: 'por',
  hi: 'hin',
  ar: 'ara',
  th: 'tha',
  ja: 'jpn',
  uk: 'ukr',
  ko: 'kor',
  ru: 'rus',
  zh: 'chi_sim',
  pl: 'pol',
  tr: 'tur',
  id: 'ind',
  nl: 'nld',
  vi: 'vie',
}

const TESS_BASE = '/tesseract/'

/** Cache du navigateur (Cache API) qui garde les modèles distants après le premier téléchargement. */
const CACHE_MODELES = 'vellumpdf-ocr-modeles'

export interface OcrProgress {
  /** Étape lisible, ex. « Reconnaissance du texte ». */
  status: string
  /** 0 à 1. */
  progress: number
}

/** Un mot reconnu, avec sa boîte en coordonnées image (pixels). */
export interface OcrWord {
  text: string
  bbox: { x0: number; y0: number; x1: number; y1: number }
  confidence: number
}

export interface OcrPageResult {
  text: string
  words: OcrWord[]
  /**
   * Page PDF « texte seul » produite par Tesseract sur la même image (couche
   * invisible, police GlyphLessFont) ; présente quand `recognizeCanvas` a été
   * appelé avec `{ pdf: true }`. Voir ocr-couche.ts.
   */
  pdf?: Uint8Array
}

/** Étape ajoutée par VellumPDF : téléchargement d'un modèle distant. */
export const STATUT_TELECHARGEMENT = 'Téléchargement du modèle de langue'
const STATUT_CHARGEMENT = 'Chargement du modèle de langue'

const statusLabels: Record<string, string> = {
  'loading tesseract core': 'Chargement du moteur',
  'initializing tesseract': 'Initialisation du moteur',
  'loading language traineddata': STATUT_CHARGEMENT,
  'initializing api': 'Préparation de l’analyse',
  'recognizing text': 'Reconnaissance du texte',
}

/** Traduit les libellés d'étape de Tesseract en français. */
export function frenchStatus(status: string): string {
  return statusLabels[status] ?? 'Analyse en cours'
}

/**
 * Erreur levée quand un modèle distant n'a pas pu être téléchargé (réseau
 * coupé, pare-feu, fichier tronqué) : l'écran l'explique autrement qu'une
 * erreur de document.
 */
export const ERREUR_MODELE = 'OCR_MODEL_DOWNLOAD_FAILED'

/** Lit une réponse en entier en signalant les octets reçus au fil de l'eau. */
async function lireAvecSuivi(reponse: Response, suivi: (octets: number) => void): Promise<Uint8Array> {
  if (!reponse.body) return new Uint8Array(await reponse.arrayBuffer())
  const lecteur = reponse.body.getReader()
  const morceaux: Uint8Array[] = []
  let recus = 0
  for (;;) {
    const { done, value } = await lecteur.read()
    if (done) break
    morceaux.push(value)
    recus += value.byteLength
    suivi(recus)
  }
  const octets = new Uint8Array(recus)
  let position = 0
  for (const morceau of morceaux) {
    octets.set(morceau, position)
    position += morceau.byteLength
  }
  return octets
}

async function ouvrirCache(): Promise<Cache | null> {
  try {
    return typeof caches === 'undefined' ? null : await caches.open(CACHE_MODELES)
  } catch {
    // Navigation privée ou stockage bloqué : le modèle sera retéléchargé la prochaine fois.
    return null
  }
}

/**
 * Octets du modèle d'une langue. Local : gzippé, servi par vellumpdf.ch.
 * Distant : non compressé, pris dans le cache du navigateur s'il y est déjà,
 * sinon téléchargé depuis raw.githubusercontent.com puis mis en cache. Un
 * modèle distant dont la taille n'est pas exactement celle du catalogue est
 * refusé.
 */
async function chargerModele(code: string, suivi: (octets: number) => void): Promise<Uint8Array> {
  if (estLangueLocale(code)) {
    const reponse = await fetch(`${TESS_BASE}lang/${code}.traineddata.gz`)
    if (!reponse.ok) throw new Error(`OCR_MODEL_${reponse.status}`)
    return new Uint8Array(await reponse.arrayBuffer())
  }

  const adresse = adresseModeleDistant(code)
  const attendu = tailleModeleDistant(code)
  const cache = await ouvrirCache()
  try {
    const garde = await cache?.match(adresse)
    if (garde) {
      const octets = new Uint8Array(await garde.arrayBuffer())
      if (octets.byteLength === attendu) {
        suivi(octets.byteLength)
        return octets
      }
    }
  } catch {
    // Entrée de cache illisible : on retélécharge.
  }

  let octets: Uint8Array
  try {
    // Ni cookie ni adresse de la page d'origine envoyés au dépôt de modèles.
    const reponse = await fetch(adresse, { credentials: 'omit', referrerPolicy: 'no-referrer' })
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`)
    octets = await lireAvecSuivi(reponse, suivi)
  } catch {
    throw new Error(ERREUR_MODELE)
  }
  if (octets.byteLength !== attendu) throw new Error(ERREUR_MODELE)
  try {
    await cache?.put(adresse, new Response(octets.slice()))
  } catch {
    // Quota plein : le modèle sert quand même pour cette fois.
  }
  return octets
}

/**
 * Modèle déjà chargé, au format `{ code, data }` que tesseract.js accepte.
 *
 * tesseract.js 7 envoie deux fois ces objets au worker, par copie structurée :
 * pour charger les modèles, puis pour initialiser le moteur. Or son étape
 * d'initialisation lit `data` là où il faudrait `code` (worker-script,
 * `initialize`) : passé tel quel, le modèle fait échouer l'initialisation.
 * `data` rend donc les octets à la première lecture — la copie du chargement —
 * puis le code de langue. Une version corrigée qui lirait `code` ne ferait
 * simplement jamais la seconde lecture.
 */
function entreeModele(code: string, octets: Uint8Array): { code: string; data: unknown } {
  let lu = false
  return {
    code,
    get data(): Uint8Array | string {
      if (lu) return code
      lu = true
      return octets
    },
  }
}

/**
 * Crée un worker OCR prêt à l'emploi. L'appelant doit invoquer
 * `worker.terminate()` quand il a fini.
 */
export async function createOcrWorker(
  // « fra+deu », « fra+pol » : Tesseract charge les deux modèles et reconnaît
  // un document bilingue sans avoir à choisir. Toute langue du catalogue
  // (ocr-langues.ts) est acceptée.
  lang: string,
  onProgress?: (p: OcrProgress) => void,
): Promise<Worker> {
  const codes = [...new Set(lang.split('+').filter(Boolean))]
  if (codes.length === 0 || codes.some((c) => !estLangueConnue(c))) throw new Error('OCR_UNKNOWN_LANG')

  const distants = codes.filter((c) => !estLangueLocale(c))
  const total = distants.reduce((somme, c) => somme + (tailleModeleDistant(c) ?? 0), 0)
  const recus = new Map<string, number>()
  onProgress?.({ status: distants.length > 0 ? STATUT_TELECHARGEMENT : STATUT_CHARGEMENT, progress: 0 })
  const octets = await Promise.all(
    codes.map((code) =>
      chargerModele(code, (n) => {
        recus.set(code, n)
        const somme = [...recus.values()].reduce((a, b) => a + b, 0)
        onProgress?.({ status: STATUT_TELECHARGEMENT, progress: total > 0 ? Math.min(1, somme / total) : 1 })
      }),
    ),
  )

  // Chargé à l'appel, comme pdf.js et Three : la bibliothèque n'a rien à
  // faire dans le chunk d'une page ni dans le rendu au build (Node).
  const { createWorker } = await import('tesseract.js')
  // Sans `errorHandler`, un échec d'initialisation laisse la promesse de
  // createWorker en suspens pour toujours : on la double d'un rejet explicite.
  let echouer: (e: Error) => void = () => undefined
  const echec = new Promise<never>((_, rejeter) => {
    echouer = rejeter
  })
  echec.catch(() => undefined)
  return Promise.race([
    createWorker(
      codes.map((code, i) => entreeModele(code, octets[i])),
      1,
      {
        workerPath: `${TESS_BASE}worker.min.js`,
        corePath: TESS_BASE,
        langPath: `${TESS_BASE}lang`,
        gzip: true,
        cacheMethod: 'none',
        errorHandler: (e: unknown) => echouer(new Error(`OCR_ENGINE: ${String(e)}`)),
        // Jamais `undefined` : la clé écrase le logger par défaut de
        // tesseract.js, qui appelle alors une fonction absente à chaque
        // message de progression (« d is not a function », des centaines de
        // fois par page, relevé le 20.10.2026 sur l'outil Redresser).
        logger: onProgress
          ? (m: { status: string; progress: number }) =>
              onProgress({ status: frenchStatus(m.status), progress: m.progress })
          : () => undefined,
      },
    ),
    echec,
  ])
}

/**
 * Reconnaît le texte d'un canvas (une page rendue). Avec `{ pdf: true }`, le
 * résultat porte aussi la page PDF « texte seul » de Tesseract.
 */
export async function recognizeCanvas(
  worker: Worker,
  canvas: HTMLCanvasElement,
  options: { pdf?: boolean } = {},
): Promise<OcrPageResult> {
  const { data } = await worker.recognize(
    canvas,
    options.pdf ? { pdfTitle: 'VellumPDF', pdfTextOnly: true } : {},
    { text: true, blocks: true, pdf: !!options.pdf },
  )
  const words: OcrWord[] = []
  // On descend blocs → paragraphes → lignes → mots et ne collecte QUE les
  // feuilles : les niveaux supérieurs portent aussi un `text` agrégé.
  const collect = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    const n = node as Record<string, unknown>
    const text = typeof n.text === 'string' ? n.text.trim() : ''
    if (text && n.bbox) {
      words.push({
        text,
        bbox: n.bbox as OcrWord['bbox'],
        confidence: typeof n.confidence === 'number' ? n.confidence : 0,
      })
    }
  }
  const descend = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    const n = node as Record<string, unknown>
    if (Array.isArray(n.words)) {
      n.words.forEach(collect)
      return
    }
    for (const key of ['paragraphs', 'lines'] as const) {
      const child = n[key]
      if (Array.isArray(child)) {
        child.forEach(descend)
        return
      }
    }
  }
  const blocks = (data as { blocks?: unknown[] }).blocks ?? []
  blocks.forEach(descend)
  const pdf = data.pdf ? (data.pdf instanceof Uint8Array ? data.pdf : Uint8Array.from(data.pdf)) : undefined
  return { text: data.text ?? '', words, pdf }
}
