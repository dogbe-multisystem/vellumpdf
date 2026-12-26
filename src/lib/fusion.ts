/**
 * Fusion de fichiers de formats mêlés : PDF, images et documents Office.
 *
 * Chaque fichier est ramené à des pages PDF dans le document de sortie. Rien
 * ne quitte l'appareil : pdf-lib assemble, le canvas relit les formats
 * d'image que pdf-lib n'embarque pas, le convertisseur Office maison
 * (lib/officeToPdf.ts) rend Word, Excel, PowerPoint, OpenDocument et Markdown, et qpdf (WebAssembly)
 * lève la protection d'un PDF verrouillé sans mot de passe d'ouverture — la
 * même chaîne que « Monter un dossier » (lib/dossier.ts).
 *
 * Deux façons d'assembler : fichier par fichier (`fusionner`), ou selon un
 * plan page par page (`fusionnerPages`), où chaque page peut être déplacée
 * d'un fichier à l'autre, tournée ou retirée.
 */
import type { PDFDocument } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'
import { readFileBytes } from './pdf'
import { decryptPdf, looksEncrypted } from './qpdf'

/**
 * `ancien` : .doc, .xls ou .ppt. Ces formats binaires ne se convertissent
 * pas fidèlement dans un navigateur ; ils sont acceptés dans la liste pour y
 * afficher la marche à suivre, plutôt que refusés sans un mot au dépôt.
 */
export type TypeFichierFusion = 'pdf' | 'image' | 'office' | 'ancien'

/**
 * Types acceptés par la zone de dépôt. Les types MIME Office sont écrits en
 * toutes lettres : la zone compare le type déclaré du fichier, et se rabat
 * sur l'extension quand le système n'en déclare aucun.
 */
export const TYPES_FUSION = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/msword',
  'application/vnd.ms-excel',
  'application/vnd.ms-powerpoint',
  'application/vnd.oasis.opendocument.text',
  'application/vnd.oasis.opendocument.spreadsheet',
  'application/vnd.oasis.opendocument.presentation',
  '.odt',
  '.ods',
  '.odp',
  '.md',
  '.markdown',
  'text/markdown',
].join(',')

/** Type d'un fichier déposé ; `null` si la fusion ne sait pas le traiter. */
export function typeFichierFusion(file: File): TypeFichierFusion | null {
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) return 'pdf'
  if (/^image\/(jpeg|png|webp)$/.test(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name)) {
    return 'image'
  }
  if (/\.(docx|xlsx|pptx|odt|ods|odp|ott|ots|otp|md|markdown)$/i.test(file.name)) return 'office'
  if (/\.(doc|xls|ppt)$/i.test(file.name)) return 'ancien'
  return null
}

/** Motif d'échec, rapporté avec le nom du fichier en cause. */
export type CodeErreurFusion = 'mot-de-passe' | 'conversion' | 'illisible' | 'ancien-format'

export interface ErreurFusion extends Error {
  code: CodeErreurFusion
  fichier: string
}

function erreur(code: CodeErreurFusion, fichier: string, cause?: unknown): ErreurFusion {
  const e = new Error(`${fichier} : ${code}${cause ? ` (${String(cause)})` : ''}`) as ErreurFusion
  e.code = code
  e.fichier = fichier
  return e
}

export function estErreurFusion(e: unknown): e is ErreurFusion {
  return e instanceof Error && typeof (e as ErreurFusion).code === 'string' && 'fichier' in e
}

/** A4 en points, et marge autour d'une image posée sur la page. */
const A4: [number, number] = [595.28, 841.89]
const MARGE_IMAGE = 36

/** Relit une image quelconque (WEBP…) dans un canvas et la réencode en PNG. */
async function versPng(file: File): Promise<Uint8Array> {
  const bitmap = await createImageBitmap(file)
  try {
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('canvas indisponible')
    ctx.drawImage(bitmap, 0, 0)
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/png'))
    if (!blob) throw new Error('encodage PNG impossible')
    return new Uint8Array(await blob.arrayBuffer())
  } finally {
    bitmap.close()
  }
}

/**
 * Ajoute une image sur une page A4 : portrait ou paysage selon l'image,
 * centrée, ajustée dans une marge d'un demi-pouce. Une photo de document et
 * une capture d'écran large tiennent ainsi chacune leur page sans être
 * rapetissées pour rien.
 */
async function ajouterImage(out: PDFDocument, file: File): Promise<void> {
  const estJpeg = file.type === 'image/jpeg' || /\.jpe?g$/i.test(file.name)
  const estPng = file.type === 'image/png' || /\.png$/i.test(file.name)
  const image = estJpeg
    ? await out.embedJpg(await readFileBytes(file))
    : await out.embedPng(estPng ? await readFileBytes(file) : await versPng(file))
  const paysage = image.width > image.height
  const [l, h] = paysage ? [A4[1], A4[0]] : A4
  const page = out.addPage([l, h])
  const { width, height } = image.scaleToFit(l - MARGE_IMAGE * 2, h - MARGE_IMAGE * 2)
  page.drawImage(image, { x: (l - width) / 2, y: (h - height) / 2, width, height })
}

/**
 * Octets PDF lisibles d'un fichier PDF déposé : tel quel, ou déverrouillé
 * par qpdf quand seule une restriction d'usage le protège. Un fichier qui
 * exige un mot de passe d'ouverture est refusé : assemblé tel quel, il
 * donnerait des pages vides sans le moindre message.
 */
async function octetsPdf(file: File): Promise<Uint8Array> {
  const octets = await readFileBytes(file)
  if (!looksEncrypted(octets)) return octets
  const resultat = await decryptPdf(octets, '')
  if (resultat.ok && resultat.output) return resultat.output
  throw erreur('mot-de-passe', file.name)
}

/**
 * Convertit un document Word, Excel ou PowerPoint en PDF. Exporté pour que
 * l'écran de fusion convertisse dès le dépôt : il connaît alors le nombre de
 * pages et peut en montrer les vignettes.
 */
export async function convertirOffice(file: File): Promise<Uint8Array> {
  // Import à la demande : le convertisseur ne sert qu'à un dépôt Office.
  const { officeToPdf } = await import('./officeToPdf')
  try {
    return (await officeToPdf({ name: file.name, bytes: await readFileBytes(file) })).pdf
  } catch (e) {
    throw erreur('conversion', file.name, e)
  }
}

/** Un fichier à assembler. `pdf` : conversion Office déjà faite, réutilisée. */
export interface FichierFusion {
  file: File
  type: TypeFichierFusion
  pdf?: Uint8Array
}

/** Le fichier ramené à un document pdf-lib, prêt à fournir ses pages. */
async function documentSource(f: FichierFusion): Promise<PDFDocument> {
  const { PDFDocument } = await chargerPdfLib()
  if (f.type === 'ancien') throw erreur('ancien-format', f.file.name)
  if (f.type === 'image') {
    const doc = await PDFDocument.create()
    await ajouterImage(doc, f.file)
    return doc
  }
  const octets =
    f.type === 'office' ? (f.pdf ?? (await convertirOffice(f.file))) : await octetsPdf(f.file)
  const source = await PDFDocument.load(octets, { ignoreEncryption: true })
  // pdf-lib ouvre sans broncher des octets qui ne sont pas un PDF et n'y
  // trouve aucune page : sans ce contrôle, le fichier disparaîtrait du
  // résultat sans un mot.
  if (source.getPageCount() === 0) throw erreur('illisible', f.file.name)
  return source
}

/** Rapporte toute panne avec le nom du fichier en cause. */
async function avecNom<T>(nom: string, travail: () => Promise<T>): Promise<T> {
  try {
    return await travail()
  } catch (e) {
    // Un message « impossible de fusionner » sans dire lequel laisse la
    // personne retirer ses fichiers un par un pour trouver le coupable.
    throw estErreurFusion(e) ? e : erreur('illisible', nom, e)
  }
}

/** Réglages de la fusion fichier par fichier. */
export interface OptionsFusion {
  /** Un signet par fichier, à son nom, menant à sa première page. */
  signets?: boolean
  /**
   * Page blanche après chaque document au nombre de pages impair (sauf le
   * dernier) : à l'impression recto verso, chaque document commence ainsi
   * sur une nouvelle feuille.
   */
  blanchesImpaires?: boolean
}

/** Nom de fichier sans extension, pour un signet. */
function titreSignet(nom: string): string {
  return nom.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim() || nom
}

/**
 * Assemble les fichiers dans l'ordre donné, toutes leurs pages. `onFichier`
 * signale le fichier en cours, pour l'afficher pendant une conversion Office.
 */
export async function fusionner(
  fichiers: FichierFusion[],
  onFichier?: (index: number, nom: string) => void,
  options: OptionsFusion = {},
): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const out = await PDFDocument.create()
  const debuts: { title: string; pageIndex: number; level: number }[] = []
  for (const [index, f] of fichiers.entries()) {
    onFichier?.(index, f.file.name)
    await avecNom(f.file.name, async () => {
      const source = await documentSource(f)
      debuts.push({ title: titreSignet(f.file.name), pageIndex: out.getPageCount(), level: 0 })
      const pages = await out.copyPages(source, source.getPageIndices())
      pages.forEach((p) => out.addPage(p))
      if (options.blanchesImpaires && pages.length % 2 === 1 && index < fichiers.length - 1) {
        const { width, height } = pages[pages.length - 1].getSize()
        out.addPage([width, height])
      }
    })
  }
  if (options.signets && debuts.length > 0) {
    const { ecrireOutline } = await import('./outline')
    await ecrireOutline(out, debuts)
  }
  return out.save({ useObjectStreams: true })
}

/** Une page du plan : quel fichier, quelle page, quel quart de tour ajouté. */
export interface PagePlan {
  fichier: number
  /** Index 0-based de la page dans le fichier (converti) d'origine. */
  page: number
  /** Rotation ajoutée à celle que la page porte déjà : 0, 90, 180 ou 270. */
  rotation: number
  /**
   * Page blanche insérée par la personne (`fichier` ignoré) : même format
   * que la page qui la précède, A4 en tête de document.
   */
  blanche?: boolean
}

/**
 * Assemble selon un plan page par page : l'ordre, la rotation et la
 * sélection viennent de la vue par page. Chaque fichier n'est lu qu'une
 * fois, et seulement s'il fournit au moins une page au plan.
 */
export async function fusionnerPages(
  fichiers: FichierFusion[],
  plan: PagePlan[],
  onFichier?: (index: number, nom: string) => void,
): Promise<Uint8Array> {
  const { PDFDocument, degrees } = await chargerPdfLib()
  const out = await PDFDocument.create()
  const sources = new Map<number, PDFDocument>()
  const utiles = [...new Set(plan.filter((p) => !p.blanche).map((p) => p.fichier))]
  for (const [rang, i] of utiles.entries()) {
    const f = fichiers[i]
    onFichier?.(rang, f.file.name)
    sources.set(i, await avecNom(f.file.name, () => documentSource(f)))
  }
  for (const { fichier, page, rotation, blanche } of plan) {
    if (blanche) {
      const n = out.getPageCount()
      const { width, height } = n > 0 ? out.getPage(n - 1).getSize() : { width: A4[0], height: A4[1] }
      const vide = out.addPage([width, height])
      if (rotation) vide.setRotation(degrees(rotation))
      continue
    }
    const source = sources.get(fichier)!
    const [copie] = await out.copyPages(source, [page])
    if (rotation) {
      const actuelle = copie.getRotation().angle
      copie.setRotation(degrees((((actuelle + rotation) % 360) + 360) % 360))
    }
    out.addPage(copie)
  }
  return out.save({ useObjectStreams: true })
}
