import type { PDFDocument } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'
import { ajouterPageRasterisee, DPI_RASTER, openPdfJsDoc, rasterisePage } from './pdf'

/**
 * Caviardage réel : chaque page qui porte une zone est rendue en image, les
 * zones sont peintes en noir sur cette image, et la page est remplacée par
 * l'image. Le texte d'origine de ces pages n'existe donc plus dans le fichier
 * produit — contrairement à un rectangle noir superposé, qui laisse le texte
 * sélectionnable dessous.
 *
 * Les pages sans zone sont recopiées telles quelles, texte compris : caviarder
 * un nom en page 2 ne rend plus illisible pour les machines un rapport de
 * quarante pages. Le document produit est neuf (pdf-lib) : ni métadonnées,
 * ni signets, ni pièces jointes de l'original n'y passent. `toutesLesPages`
 * rétablit l'ancien comportement, le plus sûr quand le document peut cacher
 * du texte ailleurs (texte blanc, texte sous une image).
 */

/** Zone à caviarder, en coordonnées relatives à la page (0–1). */
export interface RedactionBox {
  pageIndex: number
  x: number
  y: number
  w: number
  h: number
  /** Identifiant du détecteur à l'origine de la zone (absent = tracée à la main). */
  motif?: string
  /** Texte exact trouvé par le détecteur, pour l'infobulle de relecture. */
  texte?: string
}

export interface RedactOptions {
  /** Résolution du rendu, en points par pouce ; 300 = qualité impression. */
  dpi?: number
  /** Rendre en image toutes les pages, même celles sans zone. */
  toutesLesPages?: boolean
  onProgress?: (pageIndex: number, total: number) => void
}

export async function redactPdf(
  bytes: Uint8Array,
  boxes: RedactionBox[],
  { dpi = DPI_RASTER, toutesLesPages = false, onProgress }: RedactOptions = {},
): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const src = await openPdfJsDoc(bytes)
  const out = await PDFDocument.create()

  // Source relue par pdf-lib pour recopier les pages sans zone. Un fichier
  // que pdf-lib ne sait pas relire (structure abîmée que pdf.js tolère) est
  // entièrement rendu en image, comme avant.
  let source: PDFDocument | null = null
  if (!toutesLesPages) {
    try {
      source = await PDFDocument.load(bytes.slice(), { updateMetadata: false })
    } catch {
      source = null
    }
  }

  for (let i = 0; i < src.numPages; i++) {
    onProgress?.(i, src.numPages)
    if (source && !boxes.some((z) => z.pageIndex === i)) {
      const [copie] = await out.copyPages(source, [i])
      out.addPage(copie)
      continue
    }
    const rendu = await rasterisePage(src, i, {
      dpi,
      retoucher: (canvas, ctx) => {
        ctx.fillStyle = '#000000'
        for (const b of boxes.filter((z) => z.pageIndex === i)) {
          ctx.fillRect(
            b.x * canvas.width,
            b.y * canvas.height,
            b.w * canvas.width,
            b.h * canvas.height,
          )
        }
      },
    })

    // La page de sortie garde les dimensions d'origine (en points).
    const page = await src.getPage(i + 1)
    const viewport = page.getViewport({ scale: 1 })
    await ajouterPageRasterisee(out, rendu, viewport.width, viewport.height)
  }

  await src.loadingTask.destroy()
  return out.save({ useObjectStreams: true })
}

/* -------------------------------------------------------------------------
 * Caviardage par motif : détection automatique de zones à proposer, que
 * l'utilisateur relit et retire au besoin avant application (redactPdf
 * ci-dessus reste le seul point qui « brûle » réellement le texte).
 * ---------------------------------------------------------------------- */

/** Un détecteur repère un motif dans une ligne de texte ; `validator` filtre les faux positifs. */
export interface Detecteur {
  id: string
  regex: RegExp
  validator?: (texteTrouve: string) => boolean
}

/** Fragment de texte tel que renvoyé par `page.getTextContent()` de pdf.js. */
interface PdfJsTextItem {
  str: string
  transform: number[]
  width: number
  height: number
  fontName?: string
}

/** Chiffre de contrôle EAN-13 (norme utilisée par le numéro AVS depuis 2008). */
function chiffreControleEan13(douzeChiffres: string): number {
  let somme = 0
  for (let i = 0; i < 12; i++) {
    const d = douzeChiffres.charCodeAt(i) - 48
    somme += i % 2 === 0 ? d : d * 3
  }
  return (10 - (somme % 10)) % 10
}

/** Valide un numéro AVS 756.XXXX.XXXX.XX via son chiffre de contrôle EAN-13. */
function validerAvs(texteTrouve: string): boolean {
  const chiffres = texteTrouve.replace(/\D/g, '')
  if (chiffres.length !== 13 || !chiffres.startsWith('756')) return false
  return chiffreControleEan13(chiffres.slice(0, 12)) === Number(chiffres[12])
}

/** Valide un IBAN par la clé mod 97 (norme ISO 13616), espaces ignorés. */
function validerIban(texteTrouve: string): boolean {
  const s = texteTrouve.replace(/\s+/g, '').toUpperCase()
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false
  const reordonne = s.slice(4) + s.slice(0, 4)
  let reste = 0
  for (let i = 0; i < reordonne.length; i++) {
    const code = reordonne.charCodeAt(i)
    if (code >= 65 && code <= 90) {
      // Lettre : A=10 … Z=35, deux chiffres décimaux à intégrer au reste.
      reste = (reste * 100 + (code - 55)) % 97
    } else {
      reste = (reste * 10 + (code - 48)) % 97
    }
  }
  return reste === 1
}

/** Détecteurs Suisse/international proposés par défaut dans l'interface. */
export const DETECTEURS_INTEGRES: Detecteur[] = [
  {
    id: 'avs',
    regex: /\b756[.\s]?\d{4}[.\s]?\d{4}[.\s]?\d{2}\b/g,
    validator: validerAvs,
  },
  {
    id: 'iban',
    regex: /\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,7}(?:[ ]?[A-Z0-9]{1,3})?\b/g,
    validator: validerIban,
  },
  {
    id: 'email',
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  },
  {
    id: 'telephone',
    // Pas de \b en tête : « + » n'est pas un caractère de mot, la frontière
    // ne s'y forme jamais (échec systématique de \b sur +41…).
    regex: /(?:\+41|0041|0)[ .-]?\d{2}[ .-]?\d{3}[ .-]?\d{2}[ .-]?\d{2}\b/g,
  },
  {
    id: 'date',
    regex:
      /\b(?:(?:0?[1-9]|[12]\d|3[01])([./-])(?:0?[1-9]|1[0-2])\1\d{4}|\d{4}-(?:0?[1-9]|1[0-2])-(?:0?[1-9]|[12]\d|3[01]))\b/g,
  },
  {
    id: 'montant',
    regex:
      /(?:CHF|EUR|Fr\.?|€)\s?\d{1,3}(?:['’ ]\d{3})*(?:[.,]\d{2})?|\d{1,3}(?:['’ ]\d{3})*(?:[.,]\d{2})?\s?(?:CHF|EUR|Fr\.?|€)/g,
  },
]

/** Échappe les caractères spéciaux d'une chaîne pour l'utiliser telle quelle dans une regex. */
function echapperRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Construit le détecteur « texte libre » (insensible à la casse, mot entier optionnel). */
export function creerDetecteurTexteLibre(texte: string, motEntier: boolean): Detecteur {
  const echappe = echapperRegex(texte.trim())
  const motif = motEntier ? `\\b${echappe}\\b` : echappe
  return { id: 'texte', regex: new RegExp(motif, 'gi') }
}

/**
 * Construit le détecteur « expression régulière avancée ».
 * Lève une erreur (à attraper côté appelant) si l'expression est invalide.
 */
export function creerDetecteurRegex(motif: string): Detecteur {
  try {
    return { id: 'regex', regex: new RegExp(motif, 'g') }
  } catch (e) {
    throw new Error(
      `REGEX_INVALIDE: ${e instanceof Error ? e.message : String(e)}`,
    )
  }
}

/** Force le drapeau global sur une regex, sans jamais réutiliser son `lastIndex`. */
function versGlobale(re: RegExp): RegExp {
  return new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`)
}

/** Référence vers le fragment pdf.js dont provient un caractère de la ligne reconstruite. */
interface RefCaractere {
  item: PdfJsTextItem
  offset: number
}

/** Style associé à une police, tel que renvoyé par `textContent.styles` de pdf.js. */
interface PdfJsTextStyle {
  fontFamily: string
}

/** `textContent.styles` : styles de police indexés par `fontName`. */
type PdfJsStyles = Record<string, PdfJsTextStyle>

/*
 * Mesure réelle des glyphes (canvas 2D), pour remplacer l'interpolation
 * proportionnelle uniforme (item.width * index / str.length) quand un motif
 * ne commence ou ne finit pas pile aux bornes d'un fragment pdf.js.
 *
 * L'interpolation uniforme suppose tous les caractères de largeur égale :
 * fausse dès qu'un fragment mélange espaces et lettres larges (« Mention : »
 * suivi de « CONFIDENTIEL » dans un seul et même item, pdf.js fusionnant les
 * runs contigus de même police). Le caviardage se retrouvait décalé d'à peu
 * près un caractère, laissant le premier et/ou le dernier visible — un motif
 * caviardé qui laisse une lettre lisible est un échec, pas une approximation
 * acceptable.
 *
 * Le canvas est mis en cache au niveau du module : un seul créé pour toute la
 * détection, navigateur (`document.createElement('canvas')`) comme Node (le
 * polyfill @napi-rs/canvas du harnais de test pose le même `document`).
 */
let canvasMesure: { getContext: (type: '2d') => CanvasRenderingContext2D | null } | null = null
let ctxMesure: CanvasRenderingContext2D | null = null

function obtenirContexteMesure(): CanvasRenderingContext2D | null {
  if (ctxMesure) return ctxMesure
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null
  try {
    canvasMesure = document.createElement('canvas')
    ctxMesure = canvasMesure?.getContext('2d') ?? null
    return ctxMesure
  } catch {
    return null
  }
}

/**
 * Largeur de `texte` (unités canvas, à rééchelonner sur `item.width`) rendu
 * avec `fontFamily` à `tailleFonte`. `null` si la mesure échoue ou est nulle
 * — l'appelant retombe alors sur l'interpolation proportionnelle d'origine.
 */
function mesurerLargeur(texte: string, fontFamily: string, tailleFonte: number): number | null {
  if (texte.length === 0) return 0
  const ctx = obtenirContexteMesure()
  if (!ctx) return null
  try {
    ctx.font = `${tailleFonte}px ${fontFamily}`
    const largeur = ctx.measureText(texte).width
    return Number.isFinite(largeur) && largeur > 0 ? largeur : null
  } catch {
    return null
  }
}

/**
 * Regroupe les fragments d'une page par ligne de base (même `transform[5]`,
 * à une tolérance près), triés en x — même logique de repérage géométrique
 * que `textedit.ts`, mais à l'échelle de la ligne plutôt que du fragment.
 */
function regrouperLignes(items: PdfJsTextItem[]): PdfJsTextItem[][] {
  const TOL = 1.5 // points
  const lignes: { y: number; items: PdfJsTextItem[] }[] = []
  for (const it of items) {
    if (!it.str) continue
    const y = it.transform[5]
    let ligne = lignes.find((l) => Math.abs(l.y - y) <= TOL)
    if (!ligne) {
      ligne = { y, items: [] }
      lignes.push(ligne)
    }
    ligne.items.push(it)
  }
  for (const l of lignes) l.items.sort((a, b) => a.transform[4] - b.transform[4])
  return lignes.map((l) => l.items)
}

/**
 * Concatène les fragments d'une ligne en une chaîne unique, en insérant un
 * espace synthétique (non rattaché à un fragment) là où l'écart entre deux
 * fragments dépasse un cinquième de la taille de police — pdf.js ne
 * matérialise pas toujours l'espace entre deux blocs positionnés côte à côte.
 */
function construireLigne(
  items: PdfJsTextItem[],
): { texte: string; charMap: (RefCaractere | null)[] } {
  let texte = ''
  const charMap: (RefCaractere | null)[] = []
  let finPrecedente: number | null = null
  let taillePrecedente = 10

  for (const item of items) {
    const x0 = item.transform[4]
    const tailleFonte = Math.hypot(item.transform[2], item.transform[3]) || item.height || 10

    if (finPrecedente !== null) {
      const ecart = x0 - finPrecedente
      const dejaEspace = texte.endsWith(' ') || item.str.startsWith(' ')
      if (!dejaEspace && ecart > Math.max(taillePrecedente, tailleFonte) * 0.2) {
        texte += ' '
        charMap.push(null)
      }
    }

    for (let k = 0; k < item.str.length; k++) {
      texte += item.str[k]
      charMap.push({ item, offset: k })
    }

    const largeur = item.width || tailleFonte * item.str.length * 0.5
    finPrecedente = x0 + largeur
    taillePrecedente = tailleFonte
  }

  return { texte, charMap }
}

/**
 * Convertit la portion [start, end) d'une ligne reconstruite en une boîte de
 * caviardage, en coordonnées relatives 0–1 origine haut-gauche.
 *
 * Mesure la largeur réelle des glyphes (canvas 2D, cf. `mesurerLargeur`) pour
 * placer les bornes d'un motif qui ne commence ou ne finit pas pile aux
 * limites d'un fragment pdf.js, et rééchelonne le résultat sur `item.width`
 * (la largeur réelle telle que rendue) via `item.width / mesure(item.str)` —
 * `measureText` seul ignore les ajustements de chasse que pdf.js applique en
 * interne. Si la mesure échoue (police introuvable, canvas indisponible),
 * retombe sur l'interpolation proportionnelle uniforme (item.width *
 * position/longueur), moins fidèle mais toujours disponible.
 *
 * Ajoute une marge proportionnelle à la taille de police pour couvrir les
 * débords de glyphe (jambages, empattements) et l'écart residuel entre la
 * mesure canvas et le rendu pdf.js — sans quoi un caviardage au pixel près
 * laisse un liseré du caractère visible sur certaines polices. Un
 * sur-caviardage léger est sans conséquence ; un sous-caviardage laisse une
 * lettre lisible, ce qui est inacceptable pour cet usage.
 */
function mapperVersBoite(
  charMap: (RefCaractere | null)[],
  start: number,
  end: number,
  viewport: { width: number; height: number },
  styles: PdfJsStyles,
): Pick<RedactionBox, 'x' | 'y' | 'w' | 'h'> | null {
  const parItem = new Map<PdfJsTextItem, { min: number; max: number }>()
  for (let i = start; i < end; i++) {
    const ref = charMap[i]
    if (!ref) continue
    const cur = parItem.get(ref.item)
    if (!cur) parItem.set(ref.item, { min: ref.offset, max: ref.offset })
    else {
      cur.min = Math.min(cur.min, ref.offset)
      cur.max = Math.max(cur.max, ref.offset)
    }
  }
  if (parItem.size === 0) return null

  let xMin = Infinity
  let xMax = -Infinity
  let yMin = Infinity
  let yMax = -Infinity

  for (const [item, { min, max }] of parItem) {
    const longueur = item.str.length || 1
    const tailleFonte = Math.hypot(item.transform[2], item.transform[3]) || item.height || 10
    const largeurTotale = item.width || tailleFonte * longueur * 0.5
    const hauteur = item.height || tailleFonte
    const x0 = item.transform[4]
    const baseY = item.transform[5]

    const fontFamily = (item.fontName && styles[item.fontName]?.fontFamily) || 'sans-serif'
    const largeurMesureeComplete = mesurerLargeur(item.str, fontFamily, tailleFonte)

    let sousX0: number
    let sousX1: number
    if (largeurMesureeComplete !== null && largeurMesureeComplete > 0) {
      const facteur = largeurTotale / largeurMesureeComplete
      const largeurAvant = mesurerLargeur(item.str.slice(0, min), fontFamily, tailleFonte)
      const largeurJusquFin = mesurerLargeur(item.str.slice(0, max + 1), fontFamily, tailleFonte)
      sousX0 = x0 + (largeurAvant ?? (largeurTotale * min) / longueur / facteur) * facteur
      sousX1 =
        x0 + (largeurJusquFin ?? (largeurTotale * (max + 1)) / longueur / facteur) * facteur
    } else {
      // Repli : interpolation proportionnelle uniforme (comportement d'origine).
      sousX0 = x0 + (largeurTotale * min) / longueur
      sousX1 = x0 + (largeurTotale * (max + 1)) / longueur
    }

    // Marge de sécurité proportionnelle à la taille de police plutôt qu'une
    // valeur fixe en points : une police grande déborde davantage de son
    // avance théorique qu'une petite.
    const padX = tailleFonte * 0.35
    const padY = tailleFonte * 0.15

    xMin = Math.min(xMin, sousX0 - padX)
    xMax = Math.max(xMax, sousX1 + padX)
    yMin = Math.min(yMin, baseY - padY)
    yMax = Math.max(yMax, baseY + hauteur + padY)
  }

  const x = Math.max(0, xMin / viewport.width)
  const yTop = Math.max(0, (viewport.height - yMax) / viewport.height)
  const w = Math.min(1 - x, (xMax - xMin) / viewport.width)
  const h = Math.min(1 - yTop, (yMax - yMin) / viewport.height)
  if (w <= 0 || h <= 0) return null

  return { x, y: yTop, w, h }
}

function seChevauchent(a: RedactionBox, b: RedactionBox): boolean {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
}

/** Fusionne les boîtes qui se chevauchent (même ligne) en une seule, texte concaténé. */
function fusionnerChevauchements(boxes: RedactionBox[]): RedactionBox[] {
  const restantes = [...boxes]
  const fusionnees: RedactionBox[] = []

  while (restantes.length > 0) {
    let courante = restantes.shift()!
    let aFusionne = true
    while (aFusionne) {
      aFusionne = false
      for (let i = restantes.length - 1; i >= 0; i--) {
        const autre = restantes[i]
        if (!seChevauchent(courante, autre)) continue
        const x0 = Math.min(courante.x, autre.x)
        const y0 = Math.min(courante.y, autre.y)
        const x1 = Math.max(courante.x + courante.w, autre.x + autre.w)
        const y1 = Math.max(courante.y + courante.h, autre.y + autre.h)
        courante = {
          pageIndex: courante.pageIndex,
          x: x0,
          y: y0,
          w: x1 - x0,
          h: y1 - y0,
          motif: courante.motif,
          texte:
            !courante.texte || courante.texte === autre.texte
              ? courante.texte
              : `${courante.texte} / ${autre.texte}`,
        }
        restantes.splice(i, 1)
        aFusionne = true
      }
    }
    fusionnees.push(courante)
  }

  return fusionnees
}

export interface TrouverMotifsOptions {
  onProgress?: (pageIndex: number, total: number) => void
  /** Appelé pour chaque page sans aucun texte extractible (scan sans OCR). */
  onPageSansTexte?: (pageIndex: number) => void
}

/**
 * Repère, sur chaque page, les zones correspondant aux détecteurs fournis.
 * Rien n'est appliqué : les boîtes renvoyées sont de simples propositions,
 * identiques dans leur forme aux zones tracées à la main — à faire relire
 * puis passer à `redactPdf` par l'appelant.
 *
 * Limite assumée : la détection se fait ligne par ligne (regroupement par
 * ligne de base) ; un motif coupé entre deux lignes n'est pas reconstitué.
 */
export async function trouverMotifs(
  bytes: Uint8Array,
  detecteurs: Detecteur[],
  opts: TrouverMotifsOptions = {},
): Promise<RedactionBox[]> {
  if (detecteurs.length === 0) return []

  const doc = await openPdfJsDoc(bytes)
  const boxes: RedactionBox[] = []

  try {
    const total = doc.numPages
    for (let i = 0; i < total; i++) {
      opts.onProgress?.(i, total)
      const page = await doc.getPage(i + 1)
      const viewport = page.getViewport({ scale: 1 })
      const content = await page.getTextContent()
      const items = content.items as PdfJsTextItem[]
      const styles = content.styles as PdfJsStyles

      const aDuTexte = items.some((it) => it.str && it.str.trim().length > 0)
      if (!aDuTexte) {
        opts.onPageSansTexte?.(i)
        continue
      }

      for (const ligne of regrouperLignes(items)) {
        const { texte, charMap } = construireLigne(ligne)
        const brutes: RedactionBox[] = []

        for (const det of detecteurs) {
          const g = versGlobale(det.regex)
          let m: RegExpExecArray | null
          while ((m = g.exec(texte))) {
            const trouve = m[0]
            if (trouve.length === 0) {
              g.lastIndex++
              continue
            }
            if (!det.validator || det.validator(trouve)) {
              const boite = mapperVersBoite(
                charMap,
                m.index,
                m.index + trouve.length,
                viewport,
                styles,
              )
              if (boite) {
                brutes.push({ pageIndex: i, ...boite, motif: det.id, texte: trouve })
              }
            }
          }
        }

        boxes.push(...fusionnerChevauchements(brutes))
      }
    }
  } finally {
    await doc.loadingTask.destroy()
  }

  return boxes
}
