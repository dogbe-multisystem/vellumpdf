import type { PDFDocument } from 'pdf-lib'
// Extensions .ts explicites sur ces trois imports : pdf.ts est chargé
// directement par Node dans scripts/validate-pdfa.mjs (harnais PDF/A, voir
// pdfa.ts), et l'ESM natif de Node — contrairement à Vite — ne résout pas
// les spécificateurs relatifs sans extension.
import { langFromPath, type Lang } from './i18n.ts'
import { looksEncrypted } from './qpdf.ts'
import type { RasterisedPageForPdfA } from './pdfa.ts'
// Chargement différé de pdf-lib : voir bibliotheques.ts.
import { chargerPdfLib } from './bibliotheques.ts'
// Relais « continuer avec ce document » : voir relais.ts.
import { capter } from './relais.ts'

export type { PDFDocument }

/** Lit un File en octets. */
export async function readFileBytes(file: File): Promise<Uint8Array> {
  return new Uint8Array(await file.arrayBuffer())
}

/**
 * Charge un PDF avec pdf-lib.
 *
 * Les documents chiffrés sont refusés d'emblée : pdf-lib ne déchiffre
 * jamais les flux de contenu, si bien qu'avec `ignoreEncryption` un PDF
 * protégé — même simplement restreint, ouverture libre — serait relu puis
 * sauvegardé avec des pages vides, sans la moindre erreur. Le message
 * contient « encrypted » : c'est le motif que testent les outils pour
 * proposer le déverrouillage. Le second filet est pdf-lib lui-même, dont
 * l'erreur native contient aussi ce mot si l'heuristique passe à côté.
 */
export async function loadPdf(bytes: Uint8Array): Promise<PDFDocument> {
  if (looksEncrypted(bytes)) {
    throw new Error('PDF_ENCRYPTED: document chiffré (encrypted)')
  }
  const { PDFDocument } = await chargerPdfLib()
  return PDFDocument.load(bytes)
}

/** Sauvegarde un PDFDocument pdf-lib en octets. */
export async function savePdf(doc: PDFDocument): Promise<Uint8Array> {
  return doc.save({ useObjectStreams: true })
}

/** Déclenche le téléchargement d'un blob côté navigateur. */
export function downloadBlob(
  data: BlobPart,
  filename: string,
  mime = 'application/pdf',
): void {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime })
  // « Continuer avec ce document » : le fichier part à l'outil suivant, en
  // mémoire, au lieu d'être enregistré (voir lib/relais.ts).
  if (capter(blob, filename)) return
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.dispatchEvent(new CustomEvent('vellum:download', { detail: { filename } }))
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

/** Nom de fichier sans extension. */
export function baseName(filename: string): string {
  return filename.replace(/\.[^.]+$/, '')
}

/** Unités de taille par langue : « o / Ko / Mo » n'existe qu'en français. */
const UNITES_TAILLE: Record<Lang, [string, string, string]> = {
  fr: ['o', 'Ko', 'Mo'],
  de: ['B', 'KB', 'MB'],
  it: ['B', 'KB', 'MB'],
  en: ['B', 'KB', 'MB'],
  es: ['B', 'KB', 'MB'],
  pt: ['B', 'KB', 'MB'],
  hi: ['B', 'KB', 'MB'],
  ar: ['بايت', 'ك.ب', 'م.ب'],
  th: ['B', 'KB', 'MB'],
  ja: ['B', 'KB', 'MB'],
  uk: ['Б', 'КБ', 'МБ'],
  ko: ['B', 'KB', 'MB'],
  ru: ['Б', 'КБ', 'МБ'],
  zh: ['B', 'KB', 'MB'],
  pl: ['B', 'KB', 'MB'],
  tr: ['B', 'KB', 'MB'],
  id: ['B', 'KB', 'MB'],
  nl: ['B', 'kB', 'MB'],
  vi: ['B', 'KB', 'MB'],
}

/**
 * Taille lisible, dans la langue de l'URL courante.
 *
 * La langue est déduite du chemin plutôt que passée en paramètre : cette
 * fonction est appelée depuis une cinquantaine d'endroits, et une page qui
 * oublierait de la transmettre réafficherait des octets français au milieu
 * d'une interface anglaise — exactement le défaut que ceci corrige.
 */
export function formatBytes(n: number, lang?: Lang): string {
  const langue =
    lang ?? langFromPath(typeof window === 'undefined' ? '/' : window.location.pathname)
  const [octet, kilo, mega] = UNITES_TAILLE[langue]
  if (n < 1024) return `${n} ${octet}`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} ${kilo}`
  // « 2 Mo », pas « 2.0 Mo » ; décimale à la virgule en français et en italien,
  // au point en allemand de Suisse et en anglais.
  const mo = Math.round((n / (1024 * 1024)) * 10) / 10
  const texte = Number.isInteger(mo) ? String(mo) : mo.toFixed(1)
  const separateur = langue === 'fr' || langue === 'it' ? ',' : '.'
  return `${texte.replace('.', separateur)} ${mega}`
}

type PdfJsModule = typeof import('pdfjs-dist')

let pdfjsPromise: Promise<PdfJsModule> | null = null

/** Charge pdf.js paresseusement, worker configuré. */
export function getPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url,
      ).toString()
      return pdfjs
    })
  }
  return pdfjsPromise
}

/**
 * Ouvre un PDF avec pdf.js en fournissant les ressources qu'il attend
 * (polices standard, tables de caractères, décodeurs WASM) — toutes servies
 * depuis /pdfjs/, donc sans appel à un CDN tiers.
 *
 * Sans `standardFontDataUrl`, le rendu d'un document utilisant une police
 * standard (Helvetica, Times…) reste bloqué indéfiniment.
 *
 * `password` sert aux documents chiffrés : sans lui, pdf.js rejette la
 * promesse avec un `PasswordException` (voir `estErreurMotDePasse`).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function openPdfJsDoc(bytes: Uint8Array, password?: string): Promise<any> {
  const pdfjs = await getPdfJs()
  // pdf.js détache le buffer qu'on lui passe : toujours une copie.
  return pdfjs.getDocument({
    data: bytes.slice(),
    standardFontDataUrl: '/pdfjs/standard_fonts/',
    cMapUrl: '/pdfjs/cmaps/',
    cMapPacked: true,
    wasmUrl: '/pdfjs/wasm/',
    ...(password ? { password } : {}),
  }).promise
}

/**
 * Referme un document pdf.js ET termine son worker.
 *
 * ⚠️ Piège coûteux, à ne pas réapprendre : dans pdfjs-dist v6, un
 * `PDFDocumentProxy` n'expose **pas** de `destroy()` — l'appeler lève une
 * TypeError qui, dans un gestionnaire d'événement, avale silencieusement la
 * suite du traitement. Seul `loadingTask.destroy()` libère le worker ;
 * `doc.cleanup()` ne relâche que la mémoire du document et laisse le worker
 * vivant (un worker par page feuilletée, jusqu'à saturer l'onglet).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function closePdfJsDoc(doc: any): Promise<void> {
  await doc?.loadingTask?.destroy()
}

/**
 * Reconnaît le rejet que pdf.js émet quand un document est chiffré : soit
 * aucun mot de passe n'a été fourni, soit celui fourni est faux. Les deux cas
 * se distinguent par `code` (1 = attendu, 2 = incorrect).
 */
export function estErreurMotDePasse(e: unknown): 'requis' | 'incorrect' | null {
  if (!e || typeof e !== 'object') return null
  const err = e as { name?: string; code?: number; message?: string }
  const estMotDePasse =
    err.name === 'PasswordException' || /password/i.test(err.message ?? '')
  if (!estMotDePasse) return null
  return err.code === 2 ? 'incorrect' : 'requis'
}

export interface RenderedPage {
  canvas: HTMLCanvasElement
  width: number
  height: number
}

/**
 * Rend une page (index 0-based) d'un document pdf.js sur un canvas.
 * `scale` multiplie la taille native ; utiliser ~0.3 pour des vignettes.
 *
 * `preRender` s'exécute juste après la création du contexte 2D, avant
 * `page.render()` — utilisé par `rasterisePage({ opaque: true })` pour
 * peindre un fond blanc opaque avant le rendu (voir plus bas pourquoi).
 *
 * `intent: 'print'` (plutôt que le défaut `'display'`) est déterminant, pas
 * cosmétique : en interne, pdf.js avance sa liste d'opérateurs page par page
 * via `window.requestAnimationFrame` quand l'intent est `'display'`
 * (`InternalRenderTask._scheduleNext`, pdfjs-dist/build/pdf.mjs) — un choix
 * pensé pour ne pas geler l'UI d'un visualiseur interactif. Mais un onglet
 * caché ou passé en arrière-plan voit son rAF throttlé puis suspendu par le
 * navigateur, donc toute conversion qui rastérise plusieurs pages (Compresser,
 * PDF/A, vignettes…) semble figée tant que l'onglet redevient visible. Avec
 * `intent: 'print'`, pdf.js bascule sur `Promise.resolve().then(...)` — une
 * chaîne de microtâches qu'aucun navigateur ne suspend selon la visibilité de
 * l'onglet. C'est l'option officielle de l'API pdf.js pour ce cas (rendu
 * hors-écran/impression), pas un contournement : le rendu produit un pixel
 * identique, seul l'ordonnancement change. `renderPageToCanvas` sert
 * exclusivement à rastériser vers une image (jamais à afficher un visualiseur
 * interactif dans la page), donc ce choix s'applique à tous ses appelants
 * sans changer leur comportement visible.
 */
export async function renderPageToCanvas(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfjsDoc: any,
  pageIndex: number,
  scale: number,
  opts: { preRender?: (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => void } = {},
): Promise<RenderedPage> {
  const page = await pdfjsDoc.getPage(pageIndex + 1)
  const viewport = page.getViewport({ scale })
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)
  const ctx = canvas.getContext('2d')!
  opts.preRender?.(canvas, ctx)
  await page.render({ canvas, canvasContext: ctx, viewport, intent: 'print' }).promise
  return { canvas, width: canvas.width, height: canvas.height }
}

/** Résolution des pages rastérisées, en points par pouce. */
export const DPI_RASTER = 300
/** Un PDF mesure ses pages en points typographiques : 72 points = 1 pouce. */
const POINTS_PAR_POUCE = 72
/** Garde-fou : au-delà, le navigateur refuse d'allouer le canvas. */
const COTE_MAX_PX = 6000
/** Seuil au-delà duquel le PNG cède la place au JPEG haute qualité. */
const TAILLE_MAX_PNG = 4 * 1024 * 1024

export interface PageRasterisee {
  bytes: Uint8Array
  /** 'png' sans perte, ou 'jpg' en repli sur les pages très chargées. */
  format: 'png' | 'jpg'
  width: number
  height: number
}

/**
 * Rastérise une page en vue de la réintégrer dans un PDF.
 *
 * Deux choix décident de la qualité du résultat, et les deux ont un coût :
 *  - 300 dpi plutôt que 144 : à 144, les petits corps (mentions légales,
 *    montants, numéros de référence) bavent dès le premier zoom ;
 *  - PNG plutôt que JPEG : le JPEG cerne chaque lettre noire sur blanc d'un
 *    halo de compression, invisible sur une photo, criant sur du texte.
 *
 * Repli en JPEG 0.95 uniquement si le PNG dépasse le seuil, ce qui n'arrive
 * que sur les pages à dominante photographique — là où le halo ne se voit pas.
 */
export async function rasterisePage(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfjsDoc: any,
  pageIndex: number,
  opts: {
    dpi?: number
    /** Retouche du canvas avant encodage (bandeaux de caviardage, tampons…). */
    retoucher?: (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => void
    /**
     * Peint un fond blanc opaque avant le rendu : sans contenu peint sur
     * toute la page, un canvas reste transparent (alpha 0) là où la page
     * PDF n'a rien dessiné, ce que PNG encode fidèlement en canal alpha.
     * Le PDF/A « conforme » (pdfa.ts) exige des images sans transparence —
     * cette option le garantit à la source plutôt que de la nettoyer après
     * coup.
     */
    opaque?: boolean
  } = {},
): Promise<PageRasterisee> {
  const { dpi = DPI_RASTER, retoucher, opaque = false } = opts
  const page = await pdfjsDoc.getPage(pageIndex + 1)
  const base = page.getViewport({ scale: 1 })
  const voulue = dpi / POINTS_PAR_POUCE
  const plafond = COTE_MAX_PX / Math.max(base.width, base.height)
  const scale = Math.min(voulue, plafond)

  const { canvas } = await renderPageToCanvas(pdfjsDoc, pageIndex, scale, {
    preRender: opaque
      ? (c, ctx) => {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, c.width, c.height)
        }
      : undefined,
  })
  retoucher?.(canvas, canvas.getContext('2d')!)

  const encoder = (type: string, qualite?: number): Promise<Blob> =>
    new Promise((resolve, reject) =>
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('PDF_RASTER_FAILED: Rastérisation impossible'))),
        type,
        qualite,
      ),
    )

  let blob = await encoder('image/png')
  let format: 'png' | 'jpg' = 'png'
  if (blob.size > TAILLE_MAX_PNG) {
    blob = await encoder('image/jpeg', 0.95)
    format = 'jpg'
  }

  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    format,
    width: canvas.width,
    height: canvas.height,
  }
}

/**
 * Ajoute au document une page aux dimensions d'origine (en points), couverte
 * par le rendu rastérisé. L'image est stockée à sa résolution native : c'est
 * le lecteur PDF qui la remet à l'échelle de la page, sans perte.
 */
export async function ajouterPageRasterisee(
  doc: PDFDocument,
  rendu: PageRasterisee,
  largeurPt: number,
  hauteurPt: number,
) {
  const image =
    rendu.format === 'png'
      ? await doc.embedPng(rendu.bytes)
      : await doc.embedJpg(rendu.bytes)
  const page = doc.addPage([largeurPt, hauteurPt])
  page.drawImage(image, { x: 0, y: 0, width: largeurPt, height: hauteurPt })
  return page
}

/**
 * Rastérise chaque page d'un PDF en image opaque, aux dimensions et à la
 * résolution nécessaires pour reconstruire un PDF/A « conforme »
 * (voir `buildConformePdfA` dans pdfa.ts). Utilisée uniquement côté
 * navigateur — le harnais Node (`scripts/validate-pdfa.mjs`) fait le même
 * travail avec un canvas serveur, puis appelle la même fonction pdfa.ts.
 */
export async function rasterisePdfForPdfA(
  bytes: Uint8Array,
  opts: { onProgress?: (page: number, total: number) => void } = {},
): Promise<RasterisedPageForPdfA[]> {
  const doc = await openPdfJsDoc(bytes)
  const pageCount = doc.numPages
  const out: RasterisedPageForPdfA[] = []
  for (let i = 0; i < pageCount; i++) {
    opts.onProgress?.(i + 1, pageCount)
    const page = await doc.getPage(i + 1)
    const pointsViewport = page.getViewport({ scale: 1 })
    const rendu = await rasterisePage(doc, i, { opaque: true })
    out.push({
      bytes: rendu.bytes,
      format: rendu.format,
      widthPt: pointsViewport.width,
      heightPt: pointsViewport.height,
    })
  }
  await closePdfJsDoc(doc)
  return out
}

/**
 * Génère des vignettes (dataURL PNG) pour chaque page d'un PDF.
 * `onOne` est appelé au fil de l'eau pour un rendu progressif.
 */
export async function renderThumbnails(
  bytes: Uint8Array,
  opts: { width?: number; onOne?: (index: number, dataUrl: string) => void } = {},
): Promise<string[]> {
  const { width = 160, onOne } = opts
  const doc = await openPdfJsDoc(bytes)
  const out: string[] = []
  for (let i = 0; i < doc.numPages; i++) {
    const page = await doc.getPage(i + 1)
    const base = page.getViewport({ scale: 1 })
    const scale = width / base.width
    const { canvas } = await renderPageToCanvas(doc, i, scale)
    const url = canvas.toDataURL('image/png')
    out.push(url)
    onOne?.(i, url)
  }
  // destroy() et non cleanup() : seul destroy() termine le Web Worker que
  // pdf.js crée à chaque getDocument — cleanup() le laisse vivant.
  await doc.loadingTask.destroy()
  return out
}

/** Parse une plage de pages « 1-3, 5, 8-10 » en indices 0-based, bornés à pageCount. */
export function parsePageRanges(input: string, pageCount: number): number[] {
  const indices = new Set<number>()
  for (const part of input.split(',')) {
    const seg = part.trim()
    if (!seg) continue
    const m = seg.match(/^(\d+)\s*-\s*(\d+)$/)
    if (m) {
      const a = parseInt(m[1], 10)
      const b = parseInt(m[2], 10)
      for (let p = Math.min(a, b); p <= Math.max(a, b); p++) {
        if (p >= 1 && p <= pageCount) indices.add(p - 1)
      }
    } else if (/^\d+$/.test(seg)) {
      const p = parseInt(seg, 10)
      if (p >= 1 && p <= pageCount) indices.add(p - 1)
    }
  }
  return [...indices].sort((x, y) => x - y)
}
