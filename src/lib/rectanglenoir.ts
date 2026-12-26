/**
 * « Ce que cache votre PDF » : retrouve le texte qui vit encore sous les
 * rectangles noirs d'un document prétendument caviardé.
 *
 * Le geste que tout le monde fait — poser un rectangle opaque sur un nom, une
 * note, un montant — ne supprime rien : le texte reste dans le flux de la
 * page, sélectionnable et copiable. Ce module le démontre sur le document du
 * lecteur, entièrement dans son navigateur.
 *
 * Trois sources de zones opaques sont examinées :
 *  - les chemins remplis d'une couleur sombre dans le contenu de la page ;
 *  - les annotations de type carré ou caviardage, dont l'intérieur est sombre ;
 *  - rien d'autre : une image noire collée par-dessus est traitée comme une
 *    zone opaque seulement si elle passe le contrôle de rendu ci-dessous.
 *
 * Garde-fou, dans l'esprit de `scripts/video-caviardage.py` : une zone n'est
 * retenue que si la page **rendue** y est effectivement uniforme. Sans ce
 * contrôle, un bandeau de titre foncé portant du texte blanc — parfaitement
 * lisible à l'écran — serait annoncé comme une cachette, ce qui serait faux.
 * On ne crie pas à la fuite avant d'avoir vérifié que quelque chose est
 * vraiment caché.
 */
import { getPdfJs, openPdfJsDoc, renderPageToCanvas } from './pdf'

/** Zone opaque retenue, en points, repère PDF (origine en bas à gauche). */
export interface ZoneOpaque {
  pageIndex: number
  x0: number
  y0: number
  x1: number
  y1: number
  source: 'dessin' | 'annotation'
}

/** Fragment de texte retrouvé sous une zone opaque. */
export interface FragmentRetrouve {
  pageIndex: number
  texte: string
  /** Position relative dans la page (0–1), origine en haut à gauche. */
  x: number
  y: number
  w: number
  h: number
}

export interface RapportRectangleNoir {
  /** Nombre de pages examinées (le document peut en compter davantage). */
  pagesExaminees: number
  pagesTotal: number
  /** Zones opaques retenues après contrôle de rendu. */
  zones: number
  fragments: FragmentRetrouve[]
  /** Mots réellement retrouvés sous les zones. */
  mots: number
  /** Le document contient-il du texte extractible, hors zones ? */
  aDuTexte: boolean
  /** Index des pages où du texte a été retrouvé. */
  pagesConcernees: number[]
}

export interface AnalyseOptions {
  onProgress?: (page: number, total: number) => void
  /** Plafond de pages examinées ; au-delà, l'analyse s'arrête proprement. */
  maxPages?: number
}

/** Au-delà, le rendu de contrôle coûterait plus que le service rendu. */
const MAX_PAGES_DEFAUT = 40
/** Résolution du rendu de contrôle : suffisante pour juger d'une uniformité. */
const DPI_CONTROLE = 72
/** Luminance relative en deçà de laquelle un remplissage est dit « sombre ». */
const SEUIL_SOMBRE = 0.45
/** Une zone plus fine qu'un filet n'est pas un caviardage. */
const HAUTEUR_MIN_PT = 3
const LARGEUR_MIN_PT = 6
/** Une zone couvrant presque la page est un fond, pas une cachette. */
const PART_MAX_PAGE = 0.5
/** Part de pixels clairs tolérée dans une zone réputée opaque. */
const PART_PIXELS_CLAIRS = 0.02
/** Part de la hauteur d'une ligne de texte devant tomber dans la zone. */
const RECOUVREMENT_MIN = 0.55
/** Marge ignorée au bord d'une zone lors du contrôle de rendu, en points. */
const MARGE_CONTROLE_PT = 2

interface ElementTexte {
  str: string
  transform: number[]
  width: number
  height: number
}

type Matrice = [number, number, number, number, number, number]

const IDENTITE: Matrice = [1, 0, 0, 1, 0, 0]

/** Compose deux matrices : `m2` s'applique d'abord, puis `m1`. */
function composer(m1: Matrice, m2: Matrice): Matrice {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ]
}

function appliquer(m: Matrice, x: number, y: number): [number, number] {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]
}

/** Luminance relative (ITU-R BT.709) d'une couleur `#rrggbb`. */
function luminance(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return 1
  const n = parseInt(m[1], 16)
  const r = ((n >> 16) & 255) / 255
  const g = ((n >> 8) & 255) / 255
  const b = (n & 255) / 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/**
 * Relève les rectangles sombres peints dans le contenu de la page.
 *
 * On suit la matrice courante (sauvegardes, restaurations, transformations,
 * formulaires XObject) et la dernière couleur de remplissage, puis on retient
 * la boîte englobante que pdf.js joint à chaque chemin — il n'est pas
 * nécessaire de reconstruire le tracé pour savoir ce qu'il recouvre.
 *
 * Le contenu des annotations est ignoré ici : il est repris ensuite par
 * `zonesDesAnnotations`, dont les coordonnées sont déjà en espace page.
 */
async function zonesDessinees(
  page: { getOperatorList: () => Promise<{ fnArray: number[]; argsArray: unknown[][] }> },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  OPS: any,
  pageIndex: number,
): Promise<ZoneOpaque[]> {
  const { fnArray, argsArray } = await page.getOperatorList()
  const zones: ZoneOpaque[] = []

  let ctm: Matrice = [...IDENTITE]
  const pile: Matrice[] = []
  let couleur = '#000000'
  const pileCouleurs: string[] = []
  let dansAnnotation = false

  const opsDeRemplissage = new Set<number>([
    OPS.fill,
    OPS.eoFill,
    OPS.fillStroke,
    OPS.eoFillStroke,
    OPS.closeFillStroke,
    OPS.closeEOFillStroke,
  ])

  for (let i = 0; i < fnArray.length; i++) {
    const fn = fnArray[i]
    const args = argsArray[i]

    if (fn === OPS.beginAnnotation) {
      dansAnnotation = true
      continue
    }
    if (fn === OPS.endAnnotation) {
      dansAnnotation = false
      continue
    }
    if (dansAnnotation) continue

    if (fn === OPS.save || fn === OPS.paintFormXObjectBegin) {
      pile.push([...ctm])
      pileCouleurs.push(couleur)
      if (fn === OPS.paintFormXObjectBegin && Array.isArray(args?.[0])) {
        ctm = composer(ctm, args[0] as Matrice)
      }
      continue
    }
    if (fn === OPS.restore || fn === OPS.paintFormXObjectEnd) {
      ctm = pile.pop() ?? [...IDENTITE]
      couleur = pileCouleurs.pop() ?? '#000000'
      continue
    }
    if (fn === OPS.transform && Array.isArray(args) && args.length >= 6) {
      ctm = composer(ctm, args as unknown as Matrice)
      continue
    }
    if (fn === OPS.setFillRGBColor && typeof args?.[0] === 'string') {
      couleur = args[0] as string
      continue
    }
    if (fn === OPS.constructPath) {
      const opPeinture = args?.[0] as number | undefined
      const minMax = args?.[2] as ArrayLike<number> | null | undefined
      if (opPeinture === undefined || !minMax || minMax.length < 4) continue
      if (!opsDeRemplissage.has(opPeinture)) continue
      if (luminance(couleur) > SEUIL_SOMBRE) continue

      const coins = [
        appliquer(ctm, minMax[0], minMax[1]),
        appliquer(ctm, minMax[2], minMax[1]),
        appliquer(ctm, minMax[2], minMax[3]),
        appliquer(ctm, minMax[0], minMax[3]),
      ]
      zones.push({
        pageIndex,
        x0: Math.min(...coins.map((c) => c[0])),
        y0: Math.min(...coins.map((c) => c[1])),
        x1: Math.max(...coins.map((c) => c[0])),
        y1: Math.max(...coins.map((c) => c[1])),
        source: 'dessin',
      })
    }
  }

  return zones
}

/**
 * Annotations carrées, de caviardage ou de surlignage. Leur couleur n'est pas
 * un critère : pdf.js ne transmet pas la couleur intérieure (`IC`) et rend
 * `color` sur 0–255. Le rectangle d'Acrobat (bord rouge, fond noir) passait
 * ainsi pour clair. Le contrôle de rendu tranche seul : une annotation vide
 * ou claire y est écartée.
 */
function zonesDesAnnotations(annotations: unknown[], pageIndex: number): ZoneOpaque[] {
  const zones: ZoneOpaque[] = []
  for (const brut of annotations) {
    const a = brut as { subtype?: string; rect?: number[] }
    if (a.subtype !== 'Square' && a.subtype !== 'Redact' && a.subtype !== 'Highlight') continue
    const rect = a.rect
    if (!Array.isArray(rect) || rect.length < 4) continue
    zones.push({
      pageIndex,
      x0: Math.min(rect[0], rect[2]),
      y0: Math.min(rect[1], rect[3]),
      x1: Math.max(rect[0], rect[2]),
      y1: Math.max(rect[1], rect[3]),
      source: 'annotation',
    })
  }
  return zones
}

/** Écarte les zones trop fines, trop grandes, ou hors de la page. */
function zonesPlausibles(zones: ZoneOpaque[], largeur: number, hauteur: number): ZoneOpaque[] {
  const airePage = largeur * hauteur
  return zones.filter((z) => {
    const w = z.x1 - z.x0
    const h = z.y1 - z.y0
    if (w < LARGEUR_MIN_PT || h < HAUTEUR_MIN_PT) return false
    if (w * h > airePage * PART_MAX_PAGE) return false
    return z.x1 > 0 && z.y1 > 0 && z.x0 < largeur && z.y0 < hauteur
  })
}

/**
 * Contrôle de rendu : une zone n'est opaque que si la page rendue y est
 * uniformément sombre. C'est ce contrôle qui distingue un caviardage raté
 * d'un simple bandeau de couleur portant du texte clair.
 */
function zonesVraimentOpaques(
  zones: ZoneOpaque[],
  ctx: CanvasRenderingContext2D,
  echelle: number,
  hauteurPage: number,
): ZoneOpaque[] {
  const retenues: ZoneOpaque[] = []
  for (const z of zones) {
    // On n'échantillonne que les pixels entièrement couverts : un bord posé
    // entre deux pixels sort à moitié clair après anticrénelage, et sur une
    // zone de la hauteur d'une ligne ce seul liseré dépasse la tolérance
    // (cas vécu : surligneur noir de Word, 7 % de pixels « clairs »).
    // Le canvas a son origine en haut : l'ordonnée PDF s'inverse.
    // Retrait supplémentaire : le cadre d'une annotation (Aperçu) laisse une
    // marge transparente d'environ un point autour du remplissage.
    const retrait = Math.min(MARGE_CONTROLE_PT, (z.x1 - z.x0) * 0.15, (z.y1 - z.y0) * 0.15)
    const gauche = (z.x0 + retrait) * echelle
    const droite = (z.x1 - retrait) * echelle
    const haut = (hauteurPage - z.y1 + retrait) * echelle
    const bas = (hauteurPage - z.y0 - retrait) * echelle
    let px = Math.max(0, Math.ceil(gauche))
    let py = Math.max(0, Math.ceil(haut))
    let pw = Math.floor(droite) - px
    let ph = Math.floor(bas) - py
    if (pw < 1 || ph < 1) {
      // Zone plus petite qu'un pixel entier : on garde son pixel central.
      px = Math.max(0, Math.floor((gauche + droite) / 2))
      py = Math.max(0, Math.floor((haut + bas) / 2))
      pw = 1
      ph = 1
    }
    if (px + pw > ctx.canvas.width || py + ph > ctx.canvas.height) continue

    let donnees: ImageData
    try {
      donnees = ctx.getImageData(px, py, pw, ph)
    } catch {
      continue
    }
    const d = donnees.data
    let clairs = 0
    const total = d.length / 4
    for (let i = 0; i < d.length; i += 4) {
      const lum = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255
      if (lum > SEUIL_SOMBRE) clairs++
    }
    if (clairs / total <= PART_PIXELS_CLAIRS) retenues.push(z)
  }
  return retenues
}

/**
 * Partie d'un élément de texte qui tombe sous la zone. pdf.js rend souvent
 * une ligne entière en un seul élément (« Numéro AVS : 756… ») alors que le
 * rectangle n'en couvre que la fin : on juge donc caractère par caractère,
 * en répartissant la largeur de l'élément également entre ses caractères.
 * Un caractère compte s'il est au moins aux trois quarts sous la zone, ce qui
 * absorbe l'écart dû aux chasses variables. La ligne doit aussi être couverte
 * sur plus de la moitié de sa hauteur.
 */
function texteRecouvert(
  texte: string,
  fx0: number,
  fy0: number,
  fx1: number,
  fy1: number,
  z: ZoneOpaque,
): string {
  const h = Math.min(fy1, z.y1) - Math.max(fy0, z.y0)
  if (h <= 0 || fy1 <= fy0 || h / (fy1 - fy0) < RECOUVREMENT_MIN) return ''
  const n = texte.length
  const pas = (fx1 - fx0) / n
  if (pas <= 0) return ''
  let debut = -1
  let fin = -1
  for (let k = 0; k < n; k++) {
    const c0 = fx0 + k * pas
    const c1 = c0 + pas
    const dedans = Math.min(c1, z.x1) - Math.max(c0, z.x0)
    if (dedans >= pas * 0.75) {
      if (debut < 0) debut = k
      fin = k
    }
  }
  if (debut < 0) return ''
  const partie = texte.slice(debut, fin + 1).trim()
  // Un signe isolé (« : », « - ») sous le bord d'un rectangle n'est pas une fuite.
  return /[\p{L}\p{N}]/u.test(partie) ? partie : ''
}

/**
 * Analyse un document et rend la liste du texte encore lisible sous ses
 * zones opaques. Aucun octet ne quitte l'appareil : pdf.js travaille dans le
 * navigateur, le rendu de contrôle dans un canvas hors écran.
 */
export async function analyserRectanglesNoirs(
  bytes: Uint8Array,
  opts: AnalyseOptions = {},
): Promise<RapportRectangleNoir> {
  const { onProgress, maxPages = MAX_PAGES_DEFAUT } = opts
  const pdfjs = await getPdfJs()
  const OPS = (pdfjs as unknown as { OPS: Record<string, number> }).OPS
  const doc = await openPdfJsDoc(bytes)

  const fragments: FragmentRetrouve[] = []
  const pagesConcernees = new Set<number>()
  let zonesRetenues = 0
  let aDuTexte = false

  try {
    const pagesTotal: number = doc.numPages
    const pagesExaminees = Math.min(pagesTotal, maxPages)

    for (let i = 0; i < pagesExaminees; i++) {
      onProgress?.(i + 1, pagesExaminees)
      const page = await doc.getPage(i + 1)
      const viewport = page.getViewport({ scale: 1 })

      const brutes = [
        ...(await zonesDessinees(page, OPS, i)),
        ...zonesDesAnnotations(await page.getAnnotations(), i),
      ]
      const candidates = zonesPlausibles(brutes, viewport.width, viewport.height)

      const contenu = await page.getTextContent()
      const elements = contenu.items as ElementTexte[]
      if (elements.some((e) => e.str && e.str.trim().length > 0)) aDuTexte = true
      if (candidates.length === 0 || elements.length === 0) continue

      // Rendu de contrôle : une seule fois par page, et seulement si une zone
      // candidate existe — c'est l'opération coûteuse de l'analyse.
      const echelle = DPI_CONTROLE / 72
      const { canvas } = await renderPageToCanvas(doc, i, echelle, {
        preRender: (c, ctx) => {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, c.width, c.height)
        },
      })
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) continue
      const zones = zonesVraimentOpaques(candidates, ctx, echelle, viewport.height)
      zonesRetenues += zones.length
      if (zones.length === 0) continue

      for (const zone of zones) {
        const morceaux: string[] = []
        for (const e of elements) {
          const texte = e.str
          if (!texte || !texte.trim()) continue
          const taille = Math.hypot(e.transform[2], e.transform[3]) || e.height || 10
          const fx0 = e.transform[4]
          const fy0 = e.transform[5] - taille * 0.2
          const fx1 = fx0 + (e.width || taille * texte.length * 0.5)
          const fy1 = e.transform[5] + (e.height || taille)
          const recouvert = texteRecouvert(texte, fx0, fy0, fx1, fy1, zone)
          if (recouvert) morceaux.push(recouvert)
        }
        const texte = morceaux.join(' ').replace(/\s+/g, ' ').trim()
        if (!texte) continue
        pagesConcernees.add(zone.pageIndex)
        fragments.push({
          pageIndex: zone.pageIndex,
          texte,
          x: zone.x0 / viewport.width,
          y: (viewport.height - zone.y1) / viewport.height,
          w: (zone.x1 - zone.x0) / viewport.width,
          h: (zone.y1 - zone.y0) / viewport.height,
        })
      }
    }

    return {
      pagesExaminees,
      pagesTotal,
      zones: zonesRetenues,
      fragments,
      mots: fragments.reduce((n, f) => n + f.texte.split(/\s+/).filter(Boolean).length, 0),
      aDuTexte,
      pagesConcernees: [...pagesConcernees].sort((a, b) => a - b),
    }
  } finally {
    await doc.loadingTask?.destroy()
  }
}

/**
 * Rend une page en image avec les zones retrouvées cerclées, pour montrer
 * *où* se trouve la fuite plutôt que de la décrire.
 */
export async function apercuPageAvecZones(
  bytes: Uint8Array,
  pageIndex: number,
  fragments: FragmentRetrouve[],
  largeurCible = 900,
): Promise<string> {
  const doc = await openPdfJsDoc(bytes)
  try {
    const page = await doc.getPage(pageIndex + 1)
    const base = page.getViewport({ scale: 1 })
    const echelle = Math.min(2, largeurCible / base.width)
    const { canvas } = await renderPageToCanvas(doc, pageIndex, echelle, {
      preRender: (c, ctx) => {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, c.width, c.height)
      },
    })
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.lineWidth = Math.max(2, canvas.width / 300)
      ctx.strokeStyle = '#e0b13a'
      for (const f of fragments.filter((z) => z.pageIndex === pageIndex)) {
        ctx.strokeRect(
          f.x * canvas.width - ctx.lineWidth,
          f.y * canvas.height - ctx.lineWidth,
          f.w * canvas.width + ctx.lineWidth * 2,
          f.h * canvas.height + ctx.lineWidth * 2,
        )
      }
    }
    return canvas.toDataURL('image/png')
  } finally {
    await doc.loadingTask?.destroy()
  }
}
