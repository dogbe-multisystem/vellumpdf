/**
 * Les quatre traitements du montage de dossier qui ont besoin du navigateur.
 *
 * `dossier.ts` reste volontairement pur — ni DOM, ni canvas, ni WebAssembly —
 * pour rester vérifiable par un script Node. Ce module fournit ce qui lui
 * manque : un canvas pour nettoyer une photo et lire le WEBP, pdf.js pour
 * rastériser un document trop lourd, et le qpdf compilé en WebAssembly pour
 * retirer la protection d'un PDF verrouillé.
 *
 * Rien n'y sort de l'appareil : pdf.js, qpdf et le canvas travaillent tous
 * dans l'onglet, comme partout ailleurs dans VellumPDF.
 */
import { chargerPdfLib } from './bibliotheques'
import { closePdfJsDoc, openPdfJsDoc, renderPageToCanvas } from './pdf'
import { decryptPdf } from './qpdf'
import { ameliorerScan } from './scan'
import type { OutilsNavigateur } from './dossier'

/** Un PDF mesure ses pages en points typographiques : 72 points = 1 pouce. */
const POINTS_PAR_POUCE = 72
/** Garde-fou : au-delà, le navigateur refuse d'allouer le canvas. */
const COTE_MAX_PX = 6000

/** Charge des octets d'image dans un canvas, à sa taille naturelle. */
async function versCanvas(bytes: Uint8Array, mime: string): Promise<HTMLCanvasElement> {
  // `slice()` : l'ArrayBuffer sous-jacent peut être plus grand que la vue.
  const blob = new Blob([bytes.slice().buffer as ArrayBuffer], { type: mime })
  const url = URL.createObjectURL(blob)
  try {
    const img = new Image()
    img.src = url
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve()
      img.onerror = () => reject(new Error('DOSSIER_IMAGE_ILLISIBLE'))
    })
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('DOSSIER_SANS_CANVAS')
    ctx.drawImage(img, 0, 0)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
}

function canvasVersPng(canvas: HTMLCanvasElement): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        reject(new Error('DOSSIER_ENCODAGE_PNG'))
        return
      }
      resolve(new Uint8Array(await blob.arrayBuffer()))
    }, 'image/png')
  })
}

/**
 * Nettoie une photo de document : fond blanchi, contraste relevé, netteté
 * légère — le même traitement que l'outil « Rendre un document lisible », appliqué ici
 * en couleur pour ne pas dénaturer une pièce d'identité.
 */
async function ameliorerImage(bytes: Uint8Array, mime: string): Promise<Uint8Array> {
  const source = await versCanvas(bytes, mime)
  const traite = ameliorerScan(source, { mode: 'couleur', intensite: 'normal', nettete: true })
  return canvasVersPng(traite)
}

/** pdf-lib n'embarque pas le WEBP : on repasse par un canvas pour en faire du PNG. */
async function webpVersPng(bytes: Uint8Array): Promise<Uint8Array> {
  return canvasVersPng(await versCanvas(bytes, 'image/webp'))
}

function canvasVersJpeg(canvas: HTMLCanvasElement, qualite: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error('DOSSIER_ENCODAGE_JPEG'))
          return
        }
        resolve(new Uint8Array(await blob.arrayBuffer()))
      },
      'image/jpeg',
      qualite,
    )
  })
}

/**
 * Rastérise tout le document à `dpi`, chaque page devenant une image JPEG à la
 * taille d'origine — la méthode de l'outil « Compresser », reprise ici parce
 * qu'elle est la seule qui fasse réellement chuter le poids d'un dossier fait
 * de scans. Le texte n'est alors plus sélectionnable ; le compte rendu le dit.
 */
async function compresser(
  bytes: Uint8Array,
  dpi: number,
  qualiteJpeg: number,
): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const source = await openPdfJsDoc(bytes)
  try {
    const sortie = await PDFDocument.create()
    for (let i = 0; i < source.numPages; i++) {
      // eslint-disable-next-line no-await-in-loop
      const page = await source.getPage(i + 1)
      const points = page.getViewport({ scale: 1 })
      const voulue = dpi / POINTS_PAR_POUCE
      const plafond = COTE_MAX_PX / Math.max(points.width, points.height)
      // eslint-disable-next-line no-await-in-loop
      const { canvas } = await renderPageToCanvas(source, i, Math.min(voulue, plafond))
      // eslint-disable-next-line no-await-in-loop
      const jpeg = await canvasVersJpeg(canvas, qualiteJpeg)
      // eslint-disable-next-line no-await-in-loop
      const image = await sortie.embedJpg(jpeg)
      const nouvelle = sortie.addPage([points.width, points.height])
      nouvelle.drawImage(image, { x: 0, y: 0, width: points.width, height: points.height })
    }
    return sortie.save({ useObjectStreams: true })
  } finally {
    await closePdfJsDoc(source)
  }
}

/**
 * Retire la protection d'un PDF verrouillé sans mot de passe d'ouverture —
 * le cas courant des relevés bancaires et des extraits administratifs, qui
 * interdisent l'assemblage sans rien demander à la lecture. Renvoie `null`
 * quand un mot de passe est réellement exigé : ce n'est pas à VellumPDF de le
 * deviner.
 */
async function dechiffrer(bytes: Uint8Array): Promise<Uint8Array | null> {
  const resultat = await decryptPdf(bytes, '')
  return resultat.ok && resultat.output ? resultat.output : null
}

/** Les outils navigateur, prêts à être passés à `monterDossier`. */
export function outilsNavigateur(): OutilsNavigateur {
  return { ameliorerImage, webpVersPng, compresser, dechiffrer }
}
