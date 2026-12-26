/**
 * Utilitaires partagés par les outils d'impression professionnelle :
 * « Créer un livret » (grilles 6/8/9/16 pages par feuille), « Imprimer en
 * poster » et « Préparer pour l'imprimerie ». Tout est calculé en points PDF
 * (72 pt = 1 pouce) ; les réglages utilisateur sont en millimètres.
 *
 * Aucune rastérisation : chaque fonction ne fait que positionner des pages
 * intégrées (`embedPage`/`drawPage`) ou tracer des traits vectoriels — la
 * qualité du PDF source est donc préservée à l'impression.
 */
import type { PDFDocument, PDFFont, PDFPage } from 'pdf-lib'

/**
 * `rgb` (pdf-lib) est chargé à la demande par l'appelant (voir bibliotheques.ts)
 * et transmis en paramètre aux fonctions ci-dessous plutôt qu'importé
 * statiquement — ce module ne charge donc plus pdf-lib au premier rendu.
 */
type RgbFn = typeof import('pdf-lib').rgb

/** 1 mm = 2.8346 points PDF (72 points = 1 pouce). */
export const MM_TO_PT = 2.8346

export function mm(value: number): number {
  return value * MM_TO_PT
}

// ---------------------------------------------------------------------------
// Formats de feuille
// ---------------------------------------------------------------------------

export type SheetFormat = 'A4' | 'A3' | 'Letter'
export type Orientation = 'portrait' | 'landscape'

/** Dimensions en points, toujours données en orientation portrait. */
export const SHEET_SIZES_PT: Record<SheetFormat, { width: number; height: number }> = {
  A4: { width: 595.28, height: 841.89 },
  A3: { width: 841.89, height: 1190.55 },
  Letter: { width: 612, height: 792 },
}

/** Dimensions d'une feuille dans l'orientation demandée. */
export function sheetSize(
  format: SheetFormat,
  orientation: Orientation,
): { width: number; height: number } {
  const base = SHEET_SIZES_PT[format]
  return orientation === 'landscape'
    ? { width: base.height, height: base.width }
    : { width: base.width, height: base.height }
}

// ---------------------------------------------------------------------------
// Grilles N-up (6, 8, 9, 16 pages par feuille)
// ---------------------------------------------------------------------------

/**
 * Les dispositions 2 et 4 pages par feuille de l'outil « livret » restent
 * inchangées (voir NUpPdf.tsx) : seules les nouvelles dispositions utilisent
 * cette grille, dont le nombre de colonnes dépend de l'orientation choisie
 * pour 6 et 8 pages (2×3/3×2, 2×4/4×2), alors que 9 et 16 sont toujours
 * carrées (3×3, 4×4).
 */
export type ExtraNupLayout = 6 | 8 | 9 | 16

export function nupGrid(layout: ExtraNupLayout, orientation: Orientation): { cols: number; rows: number } {
  switch (layout) {
    case 6:
      return orientation === 'landscape' ? { cols: 3, rows: 2 } : { cols: 2, rows: 3 }
    case 8:
      return orientation === 'landscape' ? { cols: 4, rows: 2 } : { cols: 2, rows: 4 }
    case 9:
      return { cols: 3, rows: 3 }
    case 16:
      return { cols: 4, rows: 4 }
  }
}

/** Rectangle d'une case de grille (repère PDF, origine en bas à gauche). */
export interface GridCell {
  x: number
  y: number
  width: number
  height: number
}

/**
 * Calcule la case (col, row) d'une grille cols×rows sur une feuille
 * sheetW×sheetH, avec une marge extérieure et une gouttière entre les cases.
 * L'ordre de lecture est gauche→droite puis haut→bas (row 0 = rangée du haut).
 */
export function gridCell(
  col: number,
  row: number,
  cols: number,
  rows: number,
  sheetW: number,
  sheetH: number,
  outerMarginPt: number,
  gutterPt: number,
): GridCell {
  const usableW = sheetW - 2 * outerMarginPt - (cols - 1) * gutterPt
  const usableH = sheetH - 2 * outerMarginPt - (rows - 1) * gutterPt
  const cellW = usableW / cols
  const cellH = usableH / rows
  const x = outerMarginPt + col * (cellW + gutterPt)
  // row 0 en haut de la feuille : on part du sommet et on descend.
  const yTop = sheetH - outerMarginPt - row * (cellH + gutterPt)
  const y = yTop - cellH
  return { x, y, width: cellW, height: cellH }
}

/** Trace un cadre fin autour d'une case (option « cadre » du livret). */
export function drawCellFrame(page: PDFPage, cell: GridCell, rgb: RgbFn): void {
  page.drawRectangle({
    x: cell.x,
    y: cell.y,
    width: cell.width,
    height: cell.height,
    borderColor: rgb(0.55, 0.53, 0.48),
    borderWidth: 0.75,
  })
}

// ---------------------------------------------------------------------------
// Poster (une page éclatée sur plusieurs feuilles)
// ---------------------------------------------------------------------------

export type PosterSizingMode = 'scale' | 'grid'

export interface PosterPlan {
  cols: number
  rows: number
  /** Échelle appliquée à la page source pour obtenir l'affiche complète. */
  scale: number
  sheetW: number
  sheetH: number
  overlapPt: number
  /** Taille totale de l'affiche assemblée, en points. */
  totalW: number
  totalH: number
}

/**
 * Calcule le plan d'un poster : nombre de feuilles et échelle à appliquer à
 * la page source. Deux modes : une échelle fixée par l'utilisateur (le
 * nombre de feuilles en découle), ou une grille de feuilles visée (l'échelle
 * en découle, en conservant les proportions de la page).
 *
 * Le recouvrement (`overlapMm`) mange sur chaque feuille : deux feuilles
 * voisines partagent une bande de cette largeur, ce qui laisse de la marge
 * pour coller après découpe.
 */
export function computePosterPlan(opts: {
  srcWidth: number
  srcHeight: number
  sheetFormat: SheetFormat
  orientation: Orientation
  overlapMm: number
  mode: PosterSizingMode
  scalePercent?: number
  gridCols?: number
  gridRows?: number
}): PosterPlan {
  const sheet = sheetSize(opts.sheetFormat, opts.orientation)
  const overlapPt = mm(opts.overlapMm)
  let cols: number
  let rows: number
  let scale: number

  if (opts.mode === 'grid') {
    cols = Math.max(1, Math.round(opts.gridCols ?? 2))
    rows = Math.max(1, Math.round(opts.gridRows ?? 2))
    const totalW = cols * sheet.width - (cols - 1) * overlapPt
    const totalH = rows * sheet.height - (rows - 1) * overlapPt
    scale = Math.min(totalW / opts.srcWidth, totalH / opts.srcHeight)
  } else {
    scale = Math.max(0.01, (opts.scalePercent ?? 200) / 100)
    const totalW = opts.srcWidth * scale
    const totalH = opts.srcHeight * scale
    const step = (span: number, sheetSpan: number) =>
      span <= sheetSpan ? 1 : 1 + Math.ceil((span - sheetSpan) / (sheetSpan - overlapPt))
    cols = step(totalW, sheet.width)
    rows = step(totalH, sheet.height)
  }

  const totalW = cols * sheet.width - (cols - 1) * overlapPt
  const totalH = rows * sheet.height - (rows - 1) * overlapPt

  return { cols, rows, scale, sheetW: sheet.width, sheetH: sheet.height, overlapPt, totalW, totalH }
}

/** Étiquette d'une feuille de poster : lettre de colonne + numéro de rangée (A1, A2, B1…). */
export function sheetLabel(col: number, row: number): string {
  const letter = String.fromCharCode(65 + (col % 26))
  return `${letter}${row + 1}`
}

/**
 * Construit les feuilles d'un poster à partir d'une page déjà intégrée
 * (`embedPage`) dans le document de sortie. Chaque feuille reçoit la
 * fenêtre de la page agrandie qui lui correspond ; les zones de
 * recouvrement reçoivent, si demandé, des repères de découpe/assemblage et
 * une étiquette de feuille dans le coin.
 */
export function buildPosterSheets(
  doc: PDFDocument,
  embedded: Parameters<PDFPage['drawPage']>[0],
  plan: PosterPlan,
  opts: { marks: boolean; font?: PDFFont },
  rgb: RgbFn,
): PDFPage[] {
  const pages: PDFPage[] = []
  const { cols, rows, scale, sheetW, sheetH, overlapPt } = plan
  const step = { x: sheetW - overlapPt, y: sheetH - overlapPt }
  // La feuille en haut à gauche du poster loge le coin (0, totalH) de l'image
  // agrandie ; le repère PDF a son origine en bas à gauche, donc chaque
  // décalage vertical se compte depuis le sommet du poster.
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const page = doc.addPage([sheetW, sheetH])
      const offsetX = col * step.x
      const offsetY = (rows - 1 - row) * step.y
      page.drawPage(embedded, {
        x: -offsetX,
        y: -offsetY,
        xScale: scale,
        yScale: scale,
      })
      if (opts.marks) {
        drawPosterMarks(page, { cols, rows, col, row, sheetW, sheetH, overlapPt }, rgb)
        if (opts.font) drawSheetLabel(page, sheetLabel(col, row), opts.font, sheetH, rgb)
      }
      pages.push(page)
    }
  }
  return pages
}

/**
 * Repères d'assemblage : sur chaque bord partagé avec une feuille voisine,
 * un trait marque la limite du recouvrement (à coller/aligner), et un trait
 * plus court au centre de la bande sert de repère de superposition.
 */
function drawPosterMarks(
  page: PDFPage,
  info: { cols: number; rows: number; col: number; row: number; sheetW: number; sheetH: number; overlapPt: number },
  rgb: RgbFn,
): void {
  const { cols, rows, col, row, sheetW, sheetH, overlapPt } = info
  if (overlapPt <= 0) return
  const color = rgb(0.7, 0.2, 0.2)
  const thickness = 0.6

  // Bord droit : recouvrement avec la feuille suivante de la même rangée.
  if (col < cols - 1) {
    const x = sheetW - overlapPt
    page.drawLine({ start: { x, y: 0 }, end: { x, y: sheetH }, thickness, color, dashArray: [4, 3] })
    page.drawLine({
      start: { x: sheetW - overlapPt / 2, y: sheetH / 2 - 6 },
      end: { x: sheetW - overlapPt / 2, y: sheetH / 2 + 6 },
      thickness,
      color,
    })
  }
  // Bord gauche : recouvrement avec la feuille précédente.
  if (col > 0) {
    page.drawLine({ start: { x: overlapPt, y: 0 }, end: { x: overlapPt, y: sheetH }, thickness, color, dashArray: [4, 3] })
  }
  // Bord bas : recouvrement avec la feuille du dessous.
  if (row < rows - 1) {
    const y = overlapPt
    page.drawLine({ start: { x: 0, y }, end: { x: sheetW, y }, thickness, color, dashArray: [4, 3] })
    page.drawLine({
      start: { x: sheetW / 2 - 6, y: overlapPt / 2 },
      end: { x: sheetW / 2 + 6, y: overlapPt / 2 },
      thickness,
      color,
    })
  }
  // Bord haut : recouvrement avec la feuille du dessus.
  if (row > 0) {
    const y = sheetH - overlapPt
    page.drawLine({ start: { x: 0, y }, end: { x: sheetW, y }, thickness, color, dashArray: [4, 3] })
  }
}

/**
 * L'étiquette de feuille peut tomber sur n'importe quel contenu de la page
 * agrandie (y compris une zone sombre) : un petit fond blanc semi-opaque
 * sous le texte garantit qu'elle reste lisible dans tous les cas.
 */
function drawSheetLabel(page: PDFPage, label: string, font: PDFFont, sheetH: number, rgb: RgbFn): void {
  const pad = mm(4)
  const size = 10
  const textWidth = font.widthOfTextAtSize(label, size)
  const plateX = pad - 3
  const plateY = sheetH - pad - 11
  page.drawRectangle({
    x: plateX,
    y: plateY,
    width: textWidth + 6,
    height: size + 5,
    color: rgb(1, 1, 1),
    opacity: 0.8,
  })
  page.drawText(label, {
    x: pad,
    y: sheetH - pad - 9,
    size,
    font,
    color: rgb(0.35, 0.35, 0.35),
  })
}

// ---------------------------------------------------------------------------
// Imprimerie : fond perdu, repères de coupe, repères de registre, barres de couleur
// ---------------------------------------------------------------------------

export type BleedMode = 'mirror' | 'flat'

export interface BleedPlan {
  /** Taille de la page finale (MediaBox), fond perdu et marge des repères inclus. */
  fullW: number
  fullH: number
  /** Position du TrimBox (coin bas-gauche) à l'intérieur de la page finale. */
  marginX: number
  marginY: number
  trimW: number
  trimH: number
  bleedPt: number
  /** Position et taille du BleedBox. */
  bleedX: number
  bleedY: number
  bleedW: number
  bleedH: number
}

/**
 * `marksMarginMm` réserve, au-delà du fond perdu, la bande où se dessinent
 * les repères de coupe, de registre et la barre de couleurs — sans elle ces
 * repères tomberaient hors de la page.
 */
export function computeBleedPlan(
  trimW: number,
  trimH: number,
  bleedMm: number,
  marksMarginMm = 8,
): BleedPlan {
  const bleedPt = mm(bleedMm)
  const marksMarginPt = mm(marksMarginMm)
  const marginX = bleedPt + marksMarginPt
  const marginY = bleedPt + marksMarginPt
  return {
    fullW: trimW + 2 * marginX,
    fullH: trimH + 2 * marginY,
    marginX,
    marginY,
    trimW,
    trimH,
    bleedPt,
    bleedX: marginX - bleedPt,
    bleedY: marginY - bleedPt,
    bleedW: trimW + 2 * bleedPt,
    bleedH: trimH + 2 * bleedPt,
  }
}

/** Applique MediaBox/BleedBox/TrimBox à une page fraîchement créée aux dimensions `plan.fullW/fullH`. */
export function applyPrintBoxes(page: PDFPage, plan: BleedPlan): void {
  page.setMediaBox(0, 0, plan.fullW, plan.fullH)
  page.setBleedBox(plan.bleedX, plan.bleedY, plan.bleedW, plan.bleedH)
  page.setTrimBox(plan.marginX, plan.marginY, plan.trimW, plan.trimH)
}

/**
 * Fond perdu « couleur unie » : remplit toute la zone de fond perdu d'une
 * couleur (blanc par défaut) avant de dessiner la page. Solution honnête
 * quand la page n'a pas de contenu bord à bord à prolonger : ce n'est pas
 * un vrai fond perdu photographique, seulement une marge de sécurité de la
 * même couleur que le fond de la page.
 */
export function drawFlatBleed(
  page: PDFPage,
  plan: BleedPlan,
  rgb: RgbFn,
  color: { r: number; g: number; b: number } = { r: 1, g: 1, b: 1 },
): void {
  page.drawRectangle({
    x: plan.bleedX,
    y: plan.bleedY,
    width: plan.bleedW,
    height: plan.bleedH,
    color: rgb(color.r, color.g, color.b),
  })
}

/**
 * Fond perdu « miroir » : prolonge chaque bord de la page en y reflétant une
 * fine bande prise au bord correspondant (et les quatre coins, reflétés sur
 * les deux axes). Approche pratique et courante en prépresse — pas un vrai
 * fond perdu si le bord de la page n'est pas de couleur unie, mais bien plus
 * discret qu'un aplat pour la plupart des documents (photos, aplats de
 * couleur, motifs).
 */
export async function drawMirroredBleed(
  doc: PDFDocument,
  page: PDFPage,
  srcPage: Parameters<PDFDocument['embedPage']>[0],
  srcW: number,
  srcH: number,
  plan: BleedPlan,
): Promise<void> {
  const b = plan.bleedPt
  if (b <= 0) return
  const { marginX: mx, marginY: my, trimW: w, trimH: h } = plan

  // Bandes de bord, reflétées perpendiculairement au bord qu'elles prolongent.
  const leftStrip = await doc.embedPage(srcPage, { left: 0, bottom: 0, right: b, top: srcH })
  page.drawPage(leftStrip, { x: mx, y: my, xScale: -1, yScale: 1 })

  const rightStrip = await doc.embedPage(srcPage, { left: srcW - b, bottom: 0, right: srcW, top: srcH })
  page.drawPage(rightStrip, { x: mx + w + b, y: my, xScale: -1, yScale: 1 })

  const bottomStrip = await doc.embedPage(srcPage, { left: 0, bottom: 0, right: srcW, top: b })
  page.drawPage(bottomStrip, { x: mx, y: my, xScale: 1, yScale: -1 })

  const topStrip = await doc.embedPage(srcPage, { left: 0, bottom: srcH - b, right: srcW, top: srcH })
  page.drawPage(topStrip, { x: mx, y: my + h + b, xScale: 1, yScale: -1 })

  // Coins, reflétés sur les deux axes à la fois.
  const corners: Array<{
    box: { left: number; bottom: number; right: number; top: number }
    x: number
    y: number
    xScale: number
    yScale: number
  }> = [
    { box: { left: 0, bottom: 0, right: b, top: b }, x: mx, y: my, xScale: -1, yScale: -1 },
    { box: { left: srcW - b, bottom: 0, right: srcW, top: b }, x: mx + w + b, y: my, xScale: -1, yScale: -1 },
    { box: { left: 0, bottom: srcH - b, right: b, top: srcH }, x: mx, y: my + h + b, xScale: -1, yScale: -1 },
    {
      box: { left: srcW - b, bottom: srcH - b, right: srcW, top: srcH },
      x: mx + w + b,
      y: my + h + b,
      xScale: -1,
      yScale: -1,
    },
  ]
  for (const c of corners) {
    const embedded = await doc.embedPage(srcPage, c.box)
    page.drawPage(embedded, { x: c.x, y: c.y, xScale: c.xScale, yScale: c.yScale })
  }
}

/** Longueur et décalage standard d'un repère de coupe (en mm), converti en points. */
const CROP_MARK_LENGTH_MM = 5
const CROP_MARK_GAP_MM = 2

/**
 * Repères de coupe : à chaque coin du TrimBox, deux traits perpendiculaires
 * (un horizontal, un vertical), qui commencent hors du fond perdu et
 * pointent vers l'extérieur — jamais dans la zone imprimée ni dans le fond
 * perdu, comme chez un imprimeur professionnel.
 */
export function drawCropMarks(page: PDFPage, plan: BleedPlan, rgb: RgbFn): void {
  const gap = Math.max(mm(CROP_MARK_GAP_MM), plan.bleedPt)
  const len = mm(CROP_MARK_LENGTH_MM)
  const color = rgb(0, 0, 0)
  const thickness = 0.5
  const { marginX: mx, marginY: my, trimW: w, trimH: h } = plan

  const corners = [
    { cx: mx, cy: my, dx: -1, dy: -1 }, // bas-gauche
    { cx: mx + w, cy: my, dx: 1, dy: -1 }, // bas-droite
    { cx: mx, cy: my + h, dx: -1, dy: 1 }, // haut-gauche
    { cx: mx + w, cy: my + h, dx: 1, dy: 1 }, // haut-droite
  ]
  for (const { cx, cy, dx, dy } of corners) {
    // Trait horizontal, aligné sur y = cy, s'éloignant du coin.
    page.drawLine({
      start: { x: cx + dx * gap, y: cy },
      end: { x: cx + dx * (gap + len), y: cy },
      thickness,
      color,
    })
    // Trait vertical, aligné sur x = cx.
    page.drawLine({
      start: { x: cx, y: cy + dy * gap },
      end: { x: cx, y: cy + dy * (gap + len) },
      thickness,
      color,
    })
  }
}

/**
 * Repères de registre : une croix dans un cercle, au milieu de chaque bord,
 * hors du fond perdu — sert à vérifier l'alignement des passages couleur
 * sur une presse professionnelle.
 */
export function drawRegistrationMarks(page: PDFPage, plan: BleedPlan, rgb: RgbFn): void {
  const radius = mm(2.2)
  const color = rgb(0, 0, 0)
  const thickness = 0.5
  const { marginX: mx, marginY: my, trimW: w, trimH: h, fullW, fullH } = plan
  const offset = mm(4) // distance entre le bord du fond perdu et le centre du repère

  const positions = [
    { x: mx + w / 2, y: my - plan.bleedPt - offset }, // bas
    { x: mx + w / 2, y: my + h + plan.bleedPt + offset }, // haut
    { x: mx - plan.bleedPt - offset, y: my + h / 2 }, // gauche
    { x: mx + w + plan.bleedPt + offset, y: my + h / 2 }, // droite
  ].filter((p) => p.x > 0 && p.x < fullW && p.y > 0 && p.y < fullH)

  for (const { x, y } of positions) {
    page.drawEllipse({ x, y, xScale: radius, yScale: radius, borderColor: color, borderWidth: thickness })
    page.drawLine({ start: { x: x - radius, y }, end: { x: x + radius, y }, thickness, color })
    page.drawLine({ start: { x, y: y - radius }, end: { x, y: y + radius }, thickness, color })
  }
}

/**
 * Barre de couleurs : une rangée de touches cyan/magenta/jaune/noir puis
 * rouge/vert/bleu/gris, sous la page, hors fond perdu — repère indicatif de
 * calibration colorimétrique inspiré des barres de contrôle imprimeur (pas
 * une véritable sonde densitométrique).
 */
export function drawColorBar(page: PDFPage, plan: BleedPlan, rgb: RgbFn): void {
  const swatches: Array<{ r: number; g: number; b: number }> = [
    { r: 0, g: 1, b: 1 },
    { r: 1, g: 0, b: 1 },
    { r: 1, g: 1, b: 0 },
    { r: 0, g: 0, b: 0 },
    { r: 1, g: 0, b: 0 },
    { r: 0, g: 1, b: 0 },
    { r: 0, g: 0, b: 1 },
    { r: 0.5, g: 0.5, b: 0.5 },
  ]
  const size = mm(3.5)
  const gap = mm(1)
  const totalW = swatches.length * size + (swatches.length - 1) * gap
  const startX = plan.marginX + plan.trimW / 2 - totalW / 2
  const y = Math.max(mm(2), plan.bleedY - mm(6))
  swatches.forEach((c, i) => {
    page.drawRectangle({ x: startX + i * (size + gap), y, width: size, height: size, color: rgb(c.r, c.g, c.b) })
  })
}
