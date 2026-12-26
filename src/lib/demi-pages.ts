/**
 * Couper chaque page en deux : un scan de doubles pages (livre ouvert,
 * cahier, feuille A3 pliée) redevient une suite de pages simples.
 *
 * Aucune image n'est recalculée : chaque page est copiée deux fois et
 * chaque copie ne montre que sa moitié (MediaBox et CropBox réduites). Le
 * texte reste sélectionnable et le poids augmente à peine.
 *
 * Les moitiés sont définies à l'écran, telles que la personne voit la
 * page : pour une page tournée (/Rotate 90, 180, 270), la moitié « gauche »
 * à l'écran n'est pas la moitié gauche de l'espace de la page, d'où la
 * correspondance ci-dessous.
 */
import type { PDFDocument, PDFPage } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'

export type Sens = 'gauche-droite' | 'haut-bas'

export interface OptionsDemiPages {
  sens: Sens
  /** Vrai : la moitié droite (ou basse) vient en premier — lecture de droite à gauche. */
  inverser: boolean
  /**
   * Ne couper que les pages dont la forme appelle la coupe : paysage pour
   * gauche/droite, portrait pour haut/bas. Les couvertures d'un livre
   * scanné, souvent seules sur leur page, restent entières.
   */
  seulementPagesDoubles: boolean
}

interface Boite {
  x: number
  y: number
  width: number
  height: number
}

/** Les deux moitiés, dans l'ordre de lecture à l'écran, en coordonnées de la page. */
function moitiesEcran(boite: Boite, rotation: number, sens: Sens): [Boite, Boite] {
  const { x, y, width: l, height: h } = boite
  const gauche = { x, y, width: l / 2, height: h }
  const droite = { x: x + l / 2, y, width: l / 2, height: h }
  const bas = { x, y, width: l, height: h / 2 }
  const haut = { x, y: y + h / 2, width: l, height: h / 2 }
  const r = ((rotation % 360) + 360) % 360
  if (sens === 'gauche-droite') {
    if (r === 90) return [bas, haut]
    if (r === 180) return [droite, gauche]
    if (r === 270) return [haut, bas]
    return [gauche, droite]
  }
  if (r === 90) return [gauche, droite]
  if (r === 180) return [bas, haut]
  if (r === 270) return [droite, gauche]
  return [haut, bas]
}

function appliquer(page: PDFPage, b: Boite): void {
  page.setMediaBox(b.x, b.y, b.width, b.height)
  page.setCropBox(b.x, b.y, b.width, b.height)
  page.setTrimBox(b.x, b.y, b.width, b.height)
  page.setBleedBox(b.x, b.y, b.width, b.height)
  page.setArtBox(b.x, b.y, b.width, b.height)
}

/** Forme de la page telle qu'affichée : vrai si plus large que haute. */
function paysageEcran(page: PDFPage): boolean {
  const { width, height } = page.getCropBox()
  const r = ((page.getRotation().angle % 360) + 360) % 360
  return r === 90 || r === 270 ? height > width : width > height
}

export interface ResultatDemiPages {
  bytes: Uint8Array
  pagesAvant: number
  pagesApres: number
  coupees: number
}

export async function couperEnDeux(
  octets: Uint8Array,
  options: OptionsDemiPages,
): Promise<ResultatDemiPages> {
  const { PDFDocument } = await chargerPdfLib()
  const source: PDFDocument = await PDFDocument.load(octets, { ignoreEncryption: true })
  const out = await PDFDocument.create()
  let coupees = 0
  for (const i of source.getPageIndices()) {
    const page = source.getPage(i)
    const aCouper =
      !options.seulementPagesDoubles ||
      (options.sens === 'gauche-droite' ? paysageEcran(page) : !paysageEcran(page))
    if (!aCouper) {
      const [copie] = await out.copyPages(source, [i])
      out.addPage(copie)
      continue
    }
    coupees++
    const [a, b] = moitiesEcran(page.getCropBox(), page.getRotation().angle, options.sens)
    const ordre = options.inverser ? [b, a] : [a, b]
    const copies = await out.copyPages(source, [i, i])
    copies.forEach((copie, k) => {
      appliquer(copie, ordre[k])
      out.addPage(copie)
    })
  }
  return {
    bytes: await out.save({ useObjectStreams: true }),
    pagesAvant: source.getPageCount(),
    pagesApres: out.getPageCount(),
    coupees,
  }
}
