/**
 * Extraction d'un paraphe dessiné à l'écran, tapé au clavier ou importé
 * depuis une image scannée.
 *
 * Partagé par « Signer PDF » (signature manuscrite posée sur la page, avec
 * ses trois façons de l'obtenir) et « Signer avec un certificat » (paraphe
 * dessiné uniquement, placé dans le cartouche d'apparence de la signature
 * cryptographique).
 *
 * Le canevas de dessin a un fond crème plutôt que transparent — c'est plus
 * lisible pendant qu'on signe. Il faut donc, au moment de l'export, le
 * reconstruire en encre pleinement opaque sur fond transparent, et le rogner
 * à la boîte englobante du tracé, sinon la signature arrive entourée d'une
 * grande zone vide et couleur papier.
 */

/** Fond du canevas de dessin (vellum-50), à retirer à l'export. */
export const FOND_CANEVAS = '#fbf8f1'

/**
 * Ligne de base pointillée du canevas. Elle guide le geste pendant qu'on
 * signe, mais elle est peinte dans les mêmes pixels que le tracé : sans le
 * seuil calculé plus bas, elle se retrouvait exportée avec la signature, en
 * gris pâle, jusque dans le PDF final.
 */
const GUIDE_CANEVAS = '#cfc0a0'

export interface ParapheExtrait {
  dataUrl: string
  width: number
  height: number
}

function hexEnRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

function distanceCouleur(
  a: { r: number; g: number; b: number },
  b: { r: number; g: number; b: number },
) {
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2)
}

/** Peint le fond du canevas de dessin et sa ligne de base pointillée. */
export function peindreFondCanevas(
  ctx: CanvasRenderingContext2D,
  largeur: number,
  hauteur: number,
): void {
  ctx.fillStyle = FOND_CANEVAS
  ctx.fillRect(0, 0, largeur, hauteur)
  ctx.save()
  ctx.strokeStyle = GUIDE_CANEVAS
  ctx.lineWidth = 1
  ctx.setLineDash([4, 6])
  ctx.beginPath()
  ctx.moveTo(28, hauteur - 44)
  ctx.lineTo(largeur - 28, hauteur - 44)
  ctx.stroke()
  ctx.restore()
}

/**
 * Rogne le canevas à la boîte englobante de son contenu et reconstruit une
 * image à alpha propre. Renvoie null quand rien n'a été dessiné.
 */
export function extraireParaphe(canvas: HTMLCanvasElement, encre: string): ParapheExtrait | null {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const { width, height } = canvas
  const { data } = ctx.getImageData(0, 0, width, height)
  const fond = hexEnRgb(FOND_CANEVAS)
  const rgbEncre = hexEnRgb(encre)
  const distanceMax = distanceCouleur(fond, rgbEncre) || 1
  // Niveau exact de la ligne de guidage sur l'axe fond → encre : tout ce qui
  // est au-dessous (elle-même et son anticrénelage) retombe à zéro, tandis
  // qu'un trait d'encre, bien plus foncé, garde sa pleine opacité.
  const seuilGuide = Math.min(0.9, distanceCouleur(fond, hexEnRgb(GUIDE_CANEVAS)) / distanceMax)

  const couverture = new Float32Array(width * height)
  let minX = width
  let minY = height
  let maxX = -1
  let maxY = -1

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      const distance = distanceCouleur(fond, { r: data[i], g: data[i + 1], b: data[i + 2] })
      const brut = Math.min(1, distance / distanceMax)
      const c = Math.max(0, (brut - seuilGuide) / (1 - seuilGuide))
      couverture[y * width + x] = c
      if (c > 0.08) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }

  if (maxX < minX || maxY < minY) return null

  const marge = 6
  const x0 = Math.max(0, minX - marge)
  const y0 = Math.max(0, minY - marge)
  const x1 = Math.min(width, maxX + marge + 1)
  const y1 = Math.min(height, maxY + marge + 1)
  const largeur = x1 - x0
  const hauteur = y1 - y0

  const sortie = document.createElement('canvas')
  sortie.width = largeur
  sortie.height = hauteur
  const ctxSortie = sortie.getContext('2d')
  if (!ctxSortie) return null
  const image = ctxSortie.createImageData(largeur, hauteur)
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      const source = (y0 + y) * width + (x0 + x)
      const o = (y * largeur + x) * 4
      image.data[o] = rgbEncre.r
      image.data[o + 1] = rgbEncre.g
      image.data[o + 2] = rgbEncre.b
      image.data[o + 3] = Math.round(couverture[source] * 255)
    }
  }
  ctxSortie.putImageData(image, 0, 0)
  return { dataUrl: sortie.toDataURL('image/png'), width: largeur, height: hauteur }
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

/**
 * Rogne un canevas à la boîte englobante de ses pixels non transparents.
 * Contrairement à `extraireParaphe`, la couleur des pixels n'est pas
 * reconstruite : le canevas d'entrée porte déjà l'opacité et la teinte
 * finales (texte tapé sur fond transparent, ou image déjà « blanchie » par
 * `extraireParapheImage`). Renvoie null quand tout est transparent.
 */
function rognerSurAlpha(canvas: HTMLCanvasElement, marge = 6): ParapheExtrait | null {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const { width, height } = canvas
  const { data } = ctx.getImageData(0, 0, width, height)
  let minX = width
  let minY = height
  let maxX = -1
  let maxY = -1
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 20) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }
  if (maxX < minX || maxY < minY) return null

  const x0 = Math.max(0, minX - marge)
  const y0 = Math.max(0, minY - marge)
  const x1 = Math.min(width, maxX + marge + 1)
  const y1 = Math.min(height, maxY + marge + 1)
  const largeur = x1 - x0
  const hauteur = y1 - y0

  const sortie = document.createElement('canvas')
  sortie.width = largeur
  sortie.height = hauteur
  const ctxSortie = sortie.getContext('2d')
  if (!ctxSortie) return null
  ctxSortie.drawImage(canvas, x0, y0, largeur, hauteur, 0, 0, largeur, hauteur)
  return { dataUrl: sortie.toDataURL('image/png'), width: largeur, height: hauteur }
}

/**
 * Pile de polices manuscrites du système, sans aucun téléchargement : la
 * première disponible sur la machine du visiteur l'emporte. Partagée par le
 * canevas qui dessine le texte tapé (ci-dessous) et par son aperçu CSS dans
 * SignPdf.
 */
export const POLICE_MANUSCRITE_CSS =
  "'Segoe Script', 'Bradley Hand', 'Snell Roundhand', 'Brush Script MT', cursive"

const CANEVAS_TEXTE_L = 640
const CANEVAS_TEXTE_H = 220

/**
 * Dessine un nom tapé au clavier avec la police manuscrite du système, et le
 * rogne comme un paraphe dessiné à la main. Renvoie null pour un texte vide.
 */
export function parapheDepuisTexte(texte: string, encre: string): ParapheExtrait | null {
  const valeur = texte.trim()
  if (!valeur) return null

  const canvas = document.createElement('canvas')
  canvas.width = CANEVAS_TEXTE_L
  canvas.height = CANEVAS_TEXTE_H
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  // La taille de police descend jusqu'à ce que le nom tienne dans le
  // canevas : un nom long ne doit pas déborder ni partir tronqué.
  const largeurMax = CANEVAS_TEXTE_L - 48
  let taille = 96
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'center'
  while (taille > 20) {
    ctx.font = `${taille}px ${POLICE_MANUSCRITE_CSS}`
    if (ctx.measureText(valeur).width <= largeurMax) break
    taille -= 4
  }
  ctx.font = `${taille}px ${POLICE_MANUSCRITE_CSS}`
  ctx.fillStyle = encre
  ctx.fillText(valeur, CANEVAS_TEXTE_L / 2, CANEVAS_TEXTE_H / 2 + taille * 0.32)

  return rognerSurAlpha(canvas, 8)
}

/** Distance normalisée (0–1) entre un pixel et le blanc pur. */
function eloignementDuBlanc(r: number, g: number, b: number): number {
  return distanceCouleur({ r: 255, g: 255, b: 255 }, { r, g, b }) / (Math.sqrt(3) * 255)
}

// Rampe de transparence du fond de scan : en dessous du seuil bas, un pixel
// est considéré comme fond blanc et devient transparent ; au-dessus du
// seuil haut, il garde sa pleine opacité. Entre les deux, l'anticrénelage du
// scan (bords du tracé, compression JPEG) reçoit une opacité progressive
// plutôt qu'un bord dur.
const SEUIL_BLANC_BAS = 0.14
const SEUIL_BLANC_HAUT = 0.4

/**
 * Rend transparent le fond blanc ou presque blanc d'une image de signature
 * scannée (PNG ou JPEG), et la rogne sur son tracé — même principe que
 * `extraireParaphe`, mais l'encre n'est pas remplacée par une couleur fixe :
 * elle garde sa teinte réelle (noire, bleue, ce qu'elle est sur le papier).
 * Renvoie null quand l'image ne contient aucun tracé détectable (page
 * entièrement blanche).
 */
export function extraireParapheImage(img: HTMLImageElement): ParapheExtrait | null {
  const width = img.naturalWidth || img.width
  const height = img.naturalHeight || img.height
  if (!width || !height) return null

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.drawImage(img, 0, 0, width, height)

  const image = ctx.getImageData(0, 0, width, height)
  const { data } = image
  for (let i = 0; i < data.length; i += 4) {
    const alphaSource = data[i + 3] / 255
    const eloignement = eloignementDuBlanc(data[i], data[i + 1], data[i + 2])
    const couverture =
      alphaSource * clamp01((eloignement - SEUIL_BLANC_BAS) / (SEUIL_BLANC_HAUT - SEUIL_BLANC_BAS))
    data[i + 3] = Math.round(couverture * 255)
  }
  ctx.putImageData(image, 0, 0)

  return rognerSurAlpha(canvas, 4)
}
