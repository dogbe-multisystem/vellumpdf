/**
 * Étapes de la « chaîne de traitement » qui n'existent pas déjà dans
 * batch.ts : le minimum extrait des outils correspondants (nettoyer,
 * métadonnées, niveaux de gris, PDF/A, pages blanches, redresser), sans
 * toucher à leurs pages — voir SanitizePdf.tsx, EditMetadata.tsx,
 * GrayscalePdf.tsx, pdfa.ts, scanTools.ts et AutoRotatePdf.tsx pour le
 * comportement complet dont chaque fonction ci-dessous ne garde que ce que
 * la chaîne a besoin d'appliquer à un fichier.
 *
 * `pages-blanches` et `redresser` passent par scanTools.ts, chargé
 * dynamiquement : ce module a une dépendance transitive non résolue sous
 * Node (imports relatifs sans extension, pensés pour Vite), donc un import
 * statique romprait le chargement de ce fichier par le harnais de test Node
 * de chaine.ts — qui de toute façon n'exerce que les étapes sans rendu
 * pdf.js/canvas (voir le rapport de ce chantier).
 */
import type { PDFArray, PDFDict } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques.ts'
import { closePdfJsDoc, loadPdf, openPdfJsDoc, renderPageToCanvas, savePdf } from './pdf.ts'
import { convertToPdfA } from './pdfa.ts'
import { looksEncrypted } from './qpdf.ts'

type PdfLib = Awaited<ReturnType<typeof chargerPdfLib>>

const ERREUR_CHIFFRE = 'PDF_ENCRYPTED: document chiffré (encrypted)'

/* ------------------------------------------------------------------ */
/* Nettoyer : retire les mécanismes d'automatisation (voir SanitizePdf.tsx) */
/* ------------------------------------------------------------------ */

const JS_ACTION = '/JavaScript'

function nomsNettoyage(pdf: PdfLib) {
  return {
    OPEN_ACTION: pdf.PDFName.of('OpenAction'),
    AA: pdf.PDFName.of('AA'),
    A: pdf.PDFName.of('A'),
    NAMES: pdf.PDFName.of('Names'),
    JAVASCRIPT: pdf.PDFName.of('JavaScript'),
    S: pdf.PDFName.of('S'),
  }
}
type NomsNettoyage = ReturnType<typeof nomsNettoyage>

function estActionJavaScript(pdf: PdfLib, N: NomsNettoyage, action: PDFDict): boolean {
  const subtype = action.lookupMaybe(N.S, pdf.PDFName)
  return subtype?.asString() === JS_ACTION
}

function nettoyerAnnotation(pdf: PdfLib, N: NomsNettoyage, annot: PDFDict): void {
  const action = annot.lookupMaybe(N.A, pdf.PDFDict)
  if (action && estActionJavaScript(pdf, N, action)) annot.delete(N.A)
  const aa = annot.lookupMaybe(N.AA, pdf.PDFDict)
  if (!aa) return
  let touchee = false
  for (const key of aa.keys()) {
    const trigger = aa.lookupMaybe(key, pdf.PDFDict)
    if (trigger && estActionJavaScript(pdf, N, trigger)) {
      aa.delete(key)
      touchee = true
    }
  }
  // Un /AA vidé de tous ses déclencheurs n'a plus de raison d'exister.
  if (touchee && aa.keys().length === 0) annot.delete(N.AA)
}

/** Retire les actions à l'ouverture, les scripts et les actions d'annotation. */
export async function nettoyerChaine(bytes: Uint8Array): Promise<Uint8Array> {
  const pdf = await chargerPdfLib()
  const N = nomsNettoyage(pdf)
  const doc = await loadPdf(bytes)
  const catalog = doc.catalog

  if (catalog.has(N.OPEN_ACTION)) catalog.delete(N.OPEN_ACTION)
  if (catalog.has(N.AA)) catalog.delete(N.AA)
  const names = catalog.lookupMaybe(N.NAMES, pdf.PDFDict)
  if (names?.has(N.JAVASCRIPT)) names.delete(N.JAVASCRIPT)

  for (const page of doc.getPages()) {
    const node = page.node
    if (node.has(N.AA)) node.delete(N.AA)
    const annots: PDFArray | undefined = node.Annots()
    if (!annots) continue
    for (let i = 0; i < annots.size(); i++) {
      const annot = annots.lookupMaybe(i, pdf.PDFDict)
      if (annot) nettoyerAnnotation(pdf, N, annot)
    }
  }

  return savePdf(doc)
}

/* ------------------------------------------------------------------ */
/* Métadonnées : titre et auteur fixes (voir EditMetadata.tsx)         */
/* ------------------------------------------------------------------ */

export interface OptionsMetadonneesChaine {
  /** Titre appliqué à chaque fichier ; ignoré si vide. */
  titre?: string
  /** Auteur appliqué à chaque fichier ; ignoré si vide. */
  auteur?: string
}

/** Fixe le titre et/ou l'auteur du document. Un champ vide n'est pas touché. */
export async function metadonneesChaine(
  bytes: Uint8Array,
  opts: OptionsMetadonneesChaine = {},
): Promise<Uint8Array> {
  const doc = await loadPdf(bytes)
  const titre = opts.titre?.trim()
  const auteur = opts.auteur?.trim()
  if (titre) doc.setTitle(titre)
  if (auteur) doc.setAuthor(auteur)
  return savePdf(doc)
}

/* ------------------------------------------------------------------ */
/* Niveaux de gris (voir GrayscalePdf.tsx)                             */
/* ------------------------------------------------------------------ */

/** Un PDF mesure ses pages en points typographiques : 72 points = 1 pouce. */
const POINTS_PAR_POUCE = 72
/** Garde-fou : au-delà, le navigateur refuse d'allouer le canvas. */
const COTE_MAX_PX_GRIS = 6000
const QUALITE_JPEG_GRIS = 0.85
/** Définition par défaut dans la chaîne : le compromis « équilibré » de l'outil dédié. */
export const DPI_GRIS_DEFAUT = 220

/**
 * Copie un canvas en niveaux de gris par luminance perçue (Rec. 601).
 * Identique à GrayscalePdf.tsx — voir ce fichier pour la justification du
 * choix de pondération plutôt qu'une simple moyenne des trois canaux.
 */
function versGris(source: HTMLCanvasElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = source.width
  canvas.height = source.height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('NO_CANVAS_CTX')
  ctx.drawImage(source, 0, 0)
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const d = image.data
  for (let i = 0; i < d.length; i += 4) {
    const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
    d[i] = y
    d[i + 1] = y
    d[i + 2] = y
  }
  ctx.putImageData(image, 0, 0)
  return canvas
}

function canvasVersJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('CHAINE_JPEG_FAILED: encodage impossible'))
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

export interface OptionsGrisChaine {
  /** Définition visée, en points par pouce. */
  dpi?: number
}

/** Reconstruit chaque page en image niveaux de gris (voir GrayscalePdf.tsx : le texte n'est alors plus sélectionnable). */
export async function grisChaine(
  bytes: Uint8Array,
  opts: OptionsGrisChaine = {},
): Promise<Uint8Array> {
  if (looksEncrypted(bytes)) throw new Error(ERREUR_CHIFFRE)
  const pdf = await chargerPdfLib()
  const doc = await openPdfJsDoc(bytes)
  try {
    const out = await pdf.PDFDocument.create()
    const voulue = (opts.dpi ?? DPI_GRIS_DEFAUT) / POINTS_PAR_POUCE
    const total: number = doc.numPages
    for (let i = 0; i < total; i++) {
      const page = await doc.getPage(i + 1)
      const basePt = page.getViewport({ scale: 1 })
      const plafond = COTE_MAX_PX_GRIS / Math.max(basePt.width, basePt.height)
      const { canvas } = await renderPageToCanvas(doc, i, Math.min(voulue, plafond))
      const gris = versGris(canvas)
      const jpeg = await canvasVersJpeg(gris, QUALITE_JPEG_GRIS)
      const image = await out.embedJpg(jpeg)
      const sortie = out.addPage([basePt.width, basePt.height])
      sortie.drawImage(image, { x: 0, y: 0, width: basePt.width, height: basePt.height })
    }
    return out.save({ useObjectStreams: true })
  } finally {
    await closePdfJsDoc(doc)
  }
}

/* ------------------------------------------------------------------ */
/* PDF/A (voir pdfa.ts)                                                 */
/* ------------------------------------------------------------------ */

/**
 * Conversion PDF/A-2B « au mieux » (mode fidèle de pdfa.ts, sans
 * rastérisation) : c'est le seul des deux modes qui fonctionne sur des
 * octets bruts sans un aller-retour par le canvas du navigateur, donc le
 * seul qui ait sa place dans une chaîne appliquée à cent fichiers. Le mode
 * « conforme » (rastérisation page par page, validé veraPDF) reste réservé
 * à l'outil dédié, où l'utilisateur traite un document à la fois.
 */
export async function pdfaChaine(bytes: Uint8Array): Promise<Uint8Array> {
  const { bytes: out } = await convertToPdfA(bytes)
  return out
}

/* ------------------------------------------------------------------ */
/* Pages blanches et redresser (voir scanTools.ts)                     */
/* ------------------------------------------------------------------ */

export interface OptionsPagesBlanchesChaine {
  /** Sensibilité de détection (voir SENSIBILITE_BLANCHE_DEFAUT dans scanTools.ts). */
  sensibilite?: number
}

/** Retire les pages jugées blanches. Sans page blanche, renvoie le document inchangé. */
export async function pagesBlanchesChaine(
  bytes: Uint8Array,
  opts: OptionsPagesBlanchesChaine = {},
): Promise<Uint8Array> {
  if (looksEncrypted(bytes)) throw new Error(ERREUR_CHIFFRE)
  const { mesurerEncre, estPageBlanche, retirerPages, SENSIBILITE_BLANCHE_DEFAUT } = await import(
    './scanTools.ts'
  )
  const mesures = await mesurerEncre(bytes)
  const sensibilite = opts.sensibilite ?? SENSIBILITE_BLANCHE_DEFAUT
  const aRetirer = new Set(mesures.filter((m) => estPageBlanche(m, sensibilite)).map((m) => m.index))
  if (aRetirer.size === 0) return bytes
  return retirerPages(bytes, aRetirer)
}

/**
 * Redresse chaque page à partir de sa seule structure (lignes de texte) : à
 * la différence de l'outil dédié, aucune reconnaissance de texte n'est
 * injectée ici — un moteur OCR par page, répété sur cent fichiers, serait
 * hors de proportion avec ce que la chaîne doit rester (voir la FAQ de cet
 * outil). Sans texte détecté, la page n'est pas touchée, comme dans
 * AutoRotatePdf.tsx.
 */
export async function redresserChaine(bytes: Uint8Array): Promise<Uint8Array> {
  if (looksEncrypted(bytes)) throw new Error(ERREUR_CHIFFRE)
  const { analyserOrientations, appliquerRotations, corrigerInclinaisons } = await import(
    './scanTools.ts'
  )
  const propositions = await analyserOrientations(bytes)
  const rotations = new Map<number, 0 | 90 | 180 | 270>()
  const pentes = new Map<number, number>()
  propositions.forEach((p) => {
    if (p.rotation !== 0) rotations.set(p.index, p.rotation)
    // Même règle que l'outil dédié : la pente résiduelle d'un scan penché
    // est corrigée aussi, sans rastériser.
    if (p.inclinaison !== 0) pentes.set(p.index, p.inclinaison)
  })
  let sortie = rotations.size > 0 ? await appliquerRotations(bytes, rotations) : bytes
  if (pentes.size > 0) sortie = await corrigerInclinaisons(sortie, pentes)
  return sortie
}
