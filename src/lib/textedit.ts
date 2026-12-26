import type { PDFFont, StandardFonts } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'
import { ajouterPageRasterisee, openPdfJsDoc, rasterisePage, renderPageToCanvas } from './pdf'

/**
 * Modification du texte DÉJÀ PRÉSENT dans un PDF.
 *
 * Un PDF n'est pas un traitement de texte : il ne contient pas de paragraphes
 * mais des fragments posés à des coordonnées précises. Pour « modifier » un
 * texte sans logiciel lourd, on procède comme un typographe :
 *  1. on repère le fragment et sa boîte exacte ;
 *  2. on recouvre cette boîte de la couleur du fond (échantillonnée sur la page,
 *     pas un blanc arbitraire qui trancherait sur un fond teinté) ;
 *  3. on réimprime le nouveau texte à la même ligne de base, dans la même
 *     taille, avec la police standard la plus proche.
 *
 * Limite assumée et affichée à l'utilisateur : si le document utilise une
 * police exotique, le rendu du fragment modifié s'en approche sans l'égaler.
 */

export interface TextFragment {
  /** Identifiant stable : index de la page et rang du fragment. */
  id: string
  pageIndex: number
  /** Texte d'origine. */
  original: string
  /** Coin bas-gauche de la boîte, en points PDF. */
  x: number
  y: number
  width: number
  height: number
  /** Taille de police estimée, en points. */
  fontSize: number
  /** Nom de police déclaré par le document. */
  fontName: string
  /** Couleur du texte échantillonnée, en 0–1. */
  color: { r: number; g: number; b: number }
  /** Couleur du fond immédiat, pour le recouvrement. */
  background: { r: number; g: number; b: number }
}

export interface TextEdit {
  id: string
  /** Nouveau contenu ; vide = suppression du fragment. */
  value: string
}

interface PdfJsTextItem {
  str: string
  transform: number[]
  width: number
  height: number
  fontName: string
}

/** Moyenne des pixels d'une zone du canvas, en 0–1. */
function sampleArea(
  data: ImageData,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  pick: 'moyenne' | 'plusSombre',
): { r: number; g: number; b: number } {
  const w = data.width
  const clamp = (v: number, max: number) => Math.max(0, Math.min(max, Math.round(v)))
  const ax = clamp(x0, w - 1)
  const bx = clamp(x1, w - 1)
  const ay = clamp(y0, data.height - 1)
  const by = clamp(y1, data.height - 1)

  let sr = 0
  let sg = 0
  let sb = 0
  let n = 0
  let best = Infinity
  let br = 0
  let bg = 0
  let bb = 0

  for (let y = ay; y <= by; y++) {
    for (let x = ax; x <= bx; x++) {
      const p = (y * w + x) * 4
      const r = data.data[p]
      const g = data.data[p + 1]
      const b = data.data[p + 2]
      sr += r
      sg += g
      sb += b
      n++
      const lum = r + g + b
      if (lum < best) {
        best = lum
        br = r
        bg = g
        bb = b
      }
    }
  }
  if (n === 0) return { r: 0, g: 0, b: 0 }
  return pick === 'plusSombre'
    ? { r: br / 255, g: bg / 255, b: bb / 255 }
    : { r: sr / n / 255, g: sg / n / 255, b: sb / n / 255 }
}

/**
 * Liste les fragments de texte modifiables d'une page, avec leurs couleurs
 * échantillonnées sur le rendu réel de la page.
 */
export async function extractFragments(
  bytes: Uint8Array,
  pageIndex: number,
): Promise<TextFragment[]> {
  const doc = await openPdfJsDoc(bytes)
  const page = await doc.getPage(pageIndex + 1)
  const viewport = page.getViewport({ scale: 1 })
  const content = await page.getTextContent()

  // Rendu à l'échelle 2 pour échantillonner les couleurs finement.
  const ECHELLE = 2
  const { canvas } = await renderPageToCanvas(doc, pageIndex, ECHELLE)
  const img = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height)

  const out: TextFragment[] = []
  ;(content.items as PdfJsTextItem[]).forEach((item, i) => {
    const texte = item.str
    if (!texte || !texte.trim()) return
    const [, , c, d, e, f] = item.transform
    const fontSize = Math.hypot(c, d) || item.height || 10
    const largeur = item.width || fontSize * texte.length * 0.5
    const hauteur = item.height || fontSize

    // Boîte en pixels canvas (origine en haut à gauche).
    const px0 = e * ECHELLE
    const px1 = (e + largeur) * ECHELLE
    const py1 = (viewport.height - f) * ECHELLE
    const py0 = py1 - hauteur * ECHELLE

    const color = sampleArea(img, px0, py0, px1, py1, 'plusSombre')
    // Fond échantillonné juste au-dessus du fragment, hors des glyphes.
    const marge = Math.max(2, hauteur * ECHELLE * 0.35)
    const background = sampleArea(img, px0, py0 - marge, px1, py0 - 1, 'moyenne')

    out.push({
      id: `p${pageIndex}-f${i}`,
      pageIndex,
      original: texte,
      x: e,
      y: f,
      width: largeur,
      height: hauteur,
      fontSize,
      fontName: item.fontName ?? '',
      color,
      background,
    })
  })

  // destroy() et non cleanup() : seul destroy() termine le Web Worker.
  await doc.loadingTask.destroy()
  return out
}

/** Choisit la police standard la plus proche de celle déclarée. */
function pickStandardFont(
  fontName: string,
  StandardFonts: typeof import('pdf-lib').StandardFonts,
): StandardFonts {
  const n = fontName.toLowerCase()
  const gras = /bold|black|heavy|semibold/.test(n)
  const italique = /italic|oblique/.test(n)
  if (/courier|mono/.test(n)) {
    if (gras && italique) return StandardFonts.CourierBoldOblique
    if (gras) return StandardFonts.CourierBold
    if (italique) return StandardFonts.CourierOblique
    return StandardFonts.Courier
  }
  if (/times|serif|georgia|garamond|roman/.test(n)) {
    if (gras && italique) return StandardFonts.TimesRomanBoldItalic
    if (gras) return StandardFonts.TimesRomanBold
    if (italique) return StandardFonts.TimesRomanItalic
    return StandardFonts.TimesRoman
  }
  if (gras && italique) return StandardFonts.HelveticaBoldOblique
  if (gras) return StandardFonts.HelveticaBold
  if (italique) return StandardFonts.HelveticaOblique
  return StandardFonts.Helvetica
}

/** Retire les caractères que les polices standard ne savent pas encoder. */
function sanitize(texte: string): string {
  return texte
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/…/g, '...')
    .replace(/ /g, ' ')
}

/**
 * Applique les modifications et rend le PDF résultant.
 *
 * Deux temps, et le second est indispensable :
 *  1. on recouvre puis on réimprime (rendu visuel fidèle) ;
 *  2. on rastérise les pages effectivement modifiées, puis on y replaque une
 *     couche de texte invisible reconstruite à partir des valeurs corrigées.
 *
 * Sans l'étape 2, le texte d'origine resterait présent SOUS le rectangle de
 * recouvrement et ressortirait au moindre copier-coller — exactement le piège
 * du faux caviardage. Les pages non modifiées, elles, sont conservées intactes.
 */
export async function applyTextEdits(
  bytes: Uint8Array,
  fragments: TextFragment[],
  edits: TextEdit[],
  opts: { onProgress?: (fait: number, total: number) => void } = {},
): Promise<Uint8Array> {
  const patched = await patchVisuel(bytes, fragments, edits)
  const pagesModifiees = new Set<number>()
  for (const e of edits) {
    const f = fragments.find((x) => x.id === e.id)
    if (f && sanitize(e.value) !== f.original) pagesModifiees.add(f.pageIndex)
  }
  if (pagesModifiees.size === 0) return patched
  return purgerPages(patched, pagesModifiees, fragments, edits, opts.onProgress)
}

/** Étape 1 : recouvrement + réimpression, sans purge. */
async function patchVisuel(
  bytes: Uint8Array,
  fragments: TextFragment[],
  edits: TextEdit[],
): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts, rgb } = await chargerPdfLib()
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true })
  const pages = doc.getPages()
  const cacheFont = new Map<string, PDFFont>()

  const getFont = async (nom: string): Promise<PDFFont> => {
    const std = pickStandardFont(nom, StandardFonts)
    const cle = String(std)
    let f = cacheFont.get(cle)
    if (!f) {
      f = await doc.embedFont(std)
      cacheFont.set(cle, f)
    }
    return f
  }

  for (const edit of edits) {
    const frag = fragments.find((f) => f.id === edit.id)
    if (!frag) continue
    const nouveau = sanitize(edit.value)
    if (nouveau === frag.original) continue

    const page = pages[frag.pageIndex]
    if (!page) continue

    // 1. Recouvrir l'ancien texte avec la couleur du fond.
    //    Marges généreuses : les jambages descendent sous la ligne de base.
    const padX = Math.max(1, frag.fontSize * 0.08)
    const padHaut = frag.fontSize * 0.28
    const padBas = frag.fontSize * 0.26
    page.drawRectangle({
      x: frag.x - padX,
      y: frag.y - padBas,
      width: frag.width + padX * 2,
      height: frag.height + padHaut + padBas,
      color: rgb(frag.background.r, frag.background.g, frag.background.b),
    })

    // 2. Réimprimer, si le fragment n'a pas été vidé.
    if (nouveau.trim()) {
      const font = await getFont(frag.fontName)
      let taille = frag.fontSize
      // Si le nouveau texte est plus long, on resserre légèrement pour
      // rester dans la largeur d'origine plutôt que de déborder.
      const largeurVoulue = font.widthOfTextAtSize(nouveau, taille)
      if (largeurVoulue > frag.width * 1.02 && frag.width > 0) {
        taille = Math.max(4, taille * (frag.width / largeurVoulue))
      }
      page.drawText(nouveau, {
        x: frag.x,
        y: frag.y,
        size: taille,
        font,
        color: rgb(frag.color.r, frag.color.g, frag.color.b),
      })
    }
  }

  return doc.save({ useObjectStreams: true })
}

/**
 * Étape 2 : les pages modifiées sont rastérisées — ce qui efface pour de bon
 * la couche de texte d'origine — puis dotées d'une couche invisible portant
 * le texte corrigé, pour rester copiables et cherchables.
 */
async function purgerPages(
  bytes: Uint8Array,
  pagesModifiees: Set<number>,
  fragments: TextFragment[],
  edits: TextEdit[],
  onProgress?: (fait: number, total: number) => void,
): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts } = await chargerPdfLib()
  const src = await openPdfJsDoc(bytes)
  const source = await PDFDocument.load(bytes, { ignoreEncryption: true })
  const out = await PDFDocument.create()
  const helv = await out.embedFont(StandardFonts.Helvetica)

  const valeurFinale = (f: TextFragment): string => {
    const e = edits.find((x) => x.id === f.id)
    return e ? sanitize(e.value) : f.original
  }

  const total = source.getPageCount()
  for (let i = 0; i < total; i++) {
    onProgress?.(i, total)

    if (!pagesModifiees.has(i)) {
      const [copie] = await out.copyPages(source, [i])
      out.addPage(copie)
      continue
    }

    const rendu = await rasterisePage(src, i)
    const pageSrc = await src.getPage(i + 1)
    const vp = pageSrc.getViewport({ scale: 1 })
    const page = await ajouterPageRasterisee(out, rendu, vp.width, vp.height)

    // Couche invisible : le texte réellement présent après correction.
    for (const f of fragments.filter((x) => x.pageIndex === i)) {
      const texte = valeurFinale(f)
      if (!texte.trim()) continue
      try {
        page.drawText(texte, {
          x: f.x,
          y: f.y,
          size: f.fontSize,
          font: helv,
          opacity: 0,
        })
      } catch {
        // Fragment non encodable : on l'omet de la couche invisible.
      }
    }
  }

  // destroy() et non cleanup() : seul destroy() termine le Web Worker.
  await src.loadingTask.destroy()
  return out.save({ useObjectStreams: true })
}
