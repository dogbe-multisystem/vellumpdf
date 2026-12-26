/**
 * Analyses de pages scannées : pages blanches, pages en double, orientation.
 *
 * Les trois outils partagent la même mécanique — rendre chaque page en
 * niveaux de gris à basse résolution, puis raisonner sur ce petit tableau de
 * pixels — d'où un seul fichier. Rien n'est téléchargé : pdf.js rend les
 * pages avec les ressources déjà servies depuis /pdfjs/, et la reconnaissance
 * de texte éventuelle est injectée par l'appelant (voir
 * `ReconnaisseurOrientation`) plutôt qu'importée ici, pour que ce module
 * reste indépendant de tesseract.js et testable hors navigateur.
 *
 * Aucune fonction ne rastérise les pages conservées : les exports repassent
 * par pdf-lib (`copyPages`, `setRotation`), donc le texte, les signets et la
 * qualité d'origine survivent intacts.
 */
import { chargerPdfLib } from './bibliotheques'
import { closePdfJsDoc, loadPdf, openPdfJsDoc, renderPageToCanvas, savePdf } from './pdf'

/** Message d'erreur commun aux trois analyses quand l'utilisateur annule. */
export const ERREUR_ANNULEE = 'ANALYSE_ANNULEE'

/** Options communes aux trois analyses. */
export interface OptionsAnalyse {
  /** Appelée avant chaque page (1-based) pour alimenter une barre de progression. */
  onProgress?: (page: number, total: number) => void
  /** Interrompt l'analyse entre deux pages. */
  signal?: AbortSignal
}

function verifierAnnulation(signal?: AbortSignal): void {
  if (signal?.aborted) throw new Error(ERREUR_ANNULEE)
}

/** Vrai si l'erreur vient d'une annulation volontaire, pas d'un défaut du document. */
export function estAnnulation(e: unknown): boolean {
  return e instanceof Error && e.message === ERREUR_ANNULEE
}

/** Une page rendue en niveaux de gris, un octet par pixel (0 = noir, 255 = blanc). */
export interface ImageGrise {
  data: Uint8Array
  largeur: number
  hauteur: number
}

/** Un PDF mesure ses pages en points typographiques : 72 points = 1 pouce. */
const POINTS_PAR_POUCE = 72

/**
 * Rend une page en niveaux de gris.
 *
 * Le fond blanc peint avant le rendu n'est pas cosmétique : un canvas neuf
 * est transparent (rgba 0,0,0,0) là où la page ne dessine rien, et une page
 * vide relue telle quelle ressortirait donc entièrement NOIRE — soit
 * l'inverse exact de ce que cherche la détection de pages blanches.
 */
async function rendreEnGris(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfjsDoc: any,
  index: number,
  scale: number,
): Promise<ImageGrise> {
  const { canvas } = await renderPageToCanvas(pdfjsDoc, index, scale, {
    preRender: (c, ctx) => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, c.width, c.height)
    },
  })
  const ctx = canvas.getContext('2d')!
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const gris = new Uint8Array(width * height)
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    // Luminance perceptuelle BT.601, la même que scan.ts.
    gris[p] = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) | 0
  }
  return { data: gris, largeur: width, hauteur: height }
}

/** Échelle de rendu pour viser `dpi`, plafonnée pour ne pas exploser sur les grands formats. */
function echellePourDpi(dpi: number): number {
  return dpi / POINTS_PAR_POUCE
}

/**
 * Centile d'un tableau de gris, via histogramme 256 cases.
 * Sert à estimer le ton du papier sans trier des millions de pixels.
 */
function centileGris(data: Uint8Array, debut: number, p: number, pas = 1): number {
  const histo = new Uint32Array(256)
  let total = 0
  for (let i = debut; i < data.length; i += pas) {
    histo[data[i]]++
    total++
  }
  if (total === 0) return 255
  let cumul = 0
  const cible = total * p
  for (let v = 0; v < 256; v++) {
    cumul += histo[v]
    if (cumul >= cible) return v
  }
  return 255
}

/* ------------------------------------------------------------------ */
/* 1. Pages blanches                                                   */
/* ------------------------------------------------------------------ */

/** Résolution d'analyse : suffisante pour voir une tache, assez basse pour être instantanée. */
export const DPI_PAGES_BLANCHES = 60

/**
 * Bande ignorée sur chaque bord, en fraction de la largeur ou de la hauteur.
 *
 * Un scanner à chargeur laisse presque toujours une lisière sombre — ombre du
 * bord de feuille, trait de la vitre, perforations. Sans cette bande, une
 * page réellement vierge sortirait « encrée » à cause de ses seuls bords.
 */
export const MARGE_IGNOREE = 0.045

/**
 * Sensibilité par défaut : une page est blanche si moins de 0,15 % de sa
 * surface utile est encrée. Réglé pour le bruit d'un scanner (poussières,
 * points de trame résiduels), pas pour une page portant un vrai en-tête.
 */
export const SENSIBILITE_BLANCHE_DEFAUT = 0.0015

/** Bornes du curseur de sensibilité proposées dans l'interface. */
export const SENSIBILITE_BLANCHE_MIN = 0.0001
export const SENSIBILITE_BLANCHE_MAX = 0.02

/**
 * Écart sous le ton du papier à partir duquel un pixel compte comme encre.
 * Relatif et non absolu : le fond d'un scan gris vaut souvent 210 plutôt que
 * 255, et un seuil fixe compterait alors la page entière comme encrée.
 */
const ECART_ENCRE = 30

/** En dessous de ce ton de papier, la page a un fond sombre : elle n'est jamais « blanche ». */
const FOND_MINIMAL = 170

export interface MesureEncre {
  index: number
  /** Proportion de pixels encrés dans la zone utile, entre 0 et 1. */
  ratioEncre: number
  /** Ton estimé du papier (0-255), utile pour expliquer un résultat surprenant. */
  fond: number
}

/**
 * Mesure la quantité d'encre de chaque page.
 *
 * La classification n'est volontairement pas faite ici : l'interface garde
 * les mesures et fait glisser le seuil sans jamais relancer le rendu, ce qui
 * rend le curseur de sensibilité instantané même sur un document de 200 pages.
 */
export async function mesurerEncre(
  bytes: Uint8Array,
  opts: OptionsAnalyse & { dpi?: number; marge?: number } = {},
): Promise<MesureEncre[]> {
  const { dpi = DPI_PAGES_BLANCHES, marge = MARGE_IGNOREE, onProgress, signal } = opts
  const doc = await openPdfJsDoc(bytes)
  try {
    const total: number = doc.numPages
    const mesures: MesureEncre[] = []
    for (let i = 0; i < total; i++) {
      verifierAnnulation(signal)
      onProgress?.(i + 1, total)
      const img = await rendreEnGris(doc, i, echellePourDpi(dpi))
      mesures.push({ index: i, ...mesurerEncrePage(img, marge) })
    }
    return mesures
  } finally {
    await closePdfJsDoc(doc)
  }
}

/** Mesure l'encre d'une image déjà rendue (exportée pour les tests et la réutilisation). */
export function mesurerEncrePage(
  img: ImageGrise,
  marge = MARGE_IGNOREE,
): { ratioEncre: number; fond: number } {
  const { data, largeur, hauteur } = img
  const bx = Math.floor(largeur * marge)
  const by = Math.floor(hauteur * marge)
  const x0 = bx
  const x1 = Math.max(x0 + 1, largeur - bx)
  const y0 = by
  const y1 = Math.max(y0 + 1, hauteur - by)

  // Le ton du papier est pris au 85ᵉ centile : sur un scan, le fond est
  // largement majoritaire, donc un centile haut tombe dessus et non sur le
  // texte, minoritaire.
  const zone = new Uint8Array((x1 - x0) * (y1 - y0))
  let k = 0
  for (let y = y0; y < y1; y++) {
    const ligne = y * largeur
    for (let x = x0; x < x1; x++) zone[k++] = data[ligne + x]
  }
  const fond = centileGris(zone, 0, 0.85)
  if (fond < FOND_MINIMAL) {
    // Fond sombre (photo pleine page, page noircie) : ce n'est pas une page
    // blanche, quelle que soit la répartition des pixels.
    return { ratioEncre: 1, fond }
  }
  const seuil = Math.max(40, Math.min(215, fond - ECART_ENCRE))
  let encres = 0
  for (let i = 0; i < zone.length; i++) if (zone[i] < seuil) encres++
  return { ratioEncre: zone.length === 0 ? 0 : encres / zone.length, fond }
}

/** Applique la sensibilité choisie à une mesure. */
export function estPageBlanche(m: MesureEncre, sensibilite: number): boolean {
  return m.ratioEncre <= sensibilite
}

/* ------------------------------------------------------------------ */
/* 2. Pages en double                                                  */
/* ------------------------------------------------------------------ */

/** Côté de l'imagette utilisée pour l'empreinte perceptuelle. */
const COTE_HASH = 32
/** Côté du bloc de coefficients DCT conservés : 8×8 = 64 bits, moins le continu. */
const COTE_DCT = 8
/** Rendu à ~150 px de côté puis réduit : moyenner tue le bruit du scanner. */
const DPI_EMPREINTE = 18

/** Distance de Hamming maximale, sur 64 bits, pour considérer deux pages identiques. */
export const SEUIL_DOUBLON_DEFAUT = 6
export const SEUIL_DOUBLON_MIN = 0
export const SEUIL_DOUBLON_MAX = 20

/**
 * Similarité de texte exigée quand les deux pages portent une couche texte
 * exploitable : deux formulaires remplis différemment se ressemblent
 * pixel pour pixel, seul le texte les sépare.
 */
export const SEUIL_TEXTE = 0.97
/** En dessous, la couche texte est trop maigre pour trancher (page scannée sans OCR). */
export const LONGUEUR_TEXTE_FIABLE = 40

export interface EmpreintePage {
  index: number
  /** Empreinte perceptuelle 64 bits (pHash DCT). */
  hash: bigint
  /** Texte de la couche texte, normalisé ; vide sur un scan sans OCR. */
  texte: string
}

/** Table de cosinus de la DCT-II, calculée une fois. */
const COS_DCT = (() => {
  const t = new Float64Array(COTE_HASH * COTE_HASH)
  for (let u = 0; u < COTE_HASH; u++) {
    for (let x = 0; x < COTE_HASH; x++) {
      t[u * COTE_HASH + x] = Math.cos(((2 * x + 1) * u * Math.PI) / (2 * COTE_HASH))
    }
  }
  return t
})()

/** DCT-II bidimensionnelle sur un bloc COTE_HASH × COTE_HASH. */
function dct2(src: Float64Array): Float64Array {
  const inter = new Float64Array(COTE_HASH * COTE_HASH)
  for (let y = 0; y < COTE_HASH; y++) {
    for (let u = 0; u < COTE_HASH; u++) {
      let somme = 0
      for (let x = 0; x < COTE_HASH; x++) somme += src[y * COTE_HASH + x] * COS_DCT[u * COTE_HASH + x]
      inter[y * COTE_HASH + u] = somme
    }
  }
  const out = new Float64Array(COTE_HASH * COTE_HASH)
  for (let u = 0; u < COTE_HASH; u++) {
    for (let v = 0; v < COTE_HASH; v++) {
      let somme = 0
      for (let y = 0; y < COTE_HASH; y++) somme += inter[y * COTE_HASH + u] * COS_DCT[v * COTE_HASH + y]
      out[v * COTE_HASH + u] = somme
    }
  }
  return out
}

/** Réduit une image grise par moyenne de blocs (bien plus stable qu'un sous-échantillonnage). */
export function reduireGris(img: ImageGrise, cote: number): Float64Array {
  const out = new Float64Array(cote * cote)
  const { data, largeur, hauteur } = img
  for (let by = 0; by < cote; by++) {
    const y0 = Math.floor((by * hauteur) / cote)
    const y1 = Math.max(y0 + 1, Math.floor(((by + 1) * hauteur) / cote))
    for (let bx = 0; bx < cote; bx++) {
      const x0 = Math.floor((bx * largeur) / cote)
      const x1 = Math.max(x0 + 1, Math.floor(((bx + 1) * largeur) / cote))
      let somme = 0
      let n = 0
      for (let y = y0; y < y1; y++) {
        const ligne = y * largeur
        for (let x = x0; x < x1; x++) {
          somme += data[ligne + x]
          n++
        }
      }
      out[by * cote + bx] = n === 0 ? 255 : somme / n
    }
  }
  return out
}

/**
 * Empreinte perceptuelle d'une page : DCT de l'imagette 32×32, bloc 8×8 des
 * basses fréquences (hors coefficient continu, qui ne dit que la luminosité
 * moyenne), puis un bit par coefficient selon sa position par rapport à la
 * médiane. Deux scans du même original — bruit, décalage d'un millimètre,
 * réglage de contraste différent — donnent des empreintes à quelques bits
 * l'une de l'autre.
 */
export function empreinteImage(img: ImageGrise): bigint {
  const petite = reduireGris(img, COTE_HASH)
  const coeffs = dct2(petite)
  const bloc: number[] = []
  for (let v = 0; v < COTE_DCT; v++) {
    for (let u = 0; u < COTE_DCT; u++) {
      if (u === 0 && v === 0) continue
      bloc.push(coeffs[v * COTE_HASH + u])
    }
  }
  const tri = [...bloc].sort((a, b) => a - b)
  const mediane = tri[tri.length >> 1]
  let hash = 0n
  // 63 coefficients + un bit de remplissage pour rester sur 64 bits.
  for (let i = 0; i < bloc.length; i++) {
    hash = (hash << 1n) | (bloc[i] > mediane ? 1n : 0n)
  }
  return hash << 1n
}

/** Normalise un texte pour la comparaison : minuscules, espaces réduits. */
export function normaliserTexte(t: string): string {
  return t.replace(/\s+/g, ' ').trim().toLowerCase()
}

/** Distance de Hamming entre deux empreintes 64 bits. */
export function distanceHamming(a: bigint, b: bigint): number {
  let x = a ^ b
  let n = 0
  while (x) {
    n += Number(x & 1n)
    x >>= 1n
  }
  return n
}

/**
 * Similarité de deux textes, coefficient de Dice sur les trigrammes.
 * Insensible à l'ordre des blocs, tolérante à quelques caractères d'écart —
 * ce qu'il faut pour comparer deux extractions de la même page.
 */
export function similariteTexte(a: string, b: string): number {
  if (a === b) return 1
  if (a.length < 3 || b.length < 3) return 0
  const trigrammes = (s: string): Map<string, number> => {
    const m = new Map<string, number>()
    for (let i = 0; i + 3 <= s.length; i++) {
      const g = s.slice(i, i + 3)
      m.set(g, (m.get(g) ?? 0) + 1)
    }
    return m
  }
  const ma = trigrammes(a)
  const mb = trigrammes(b)
  let commun = 0
  let totalA = 0
  let totalB = 0
  for (const n of ma.values()) totalA += n
  for (const [g, n] of mb) {
    totalB += n
    commun += Math.min(n, ma.get(g) ?? 0)
  }
  return (2 * commun) / (totalA + totalB)
}

/** Calcule l'empreinte et récupère le texte de chaque page. */
export async function empreinterPages(
  bytes: Uint8Array,
  opts: OptionsAnalyse = {},
): Promise<EmpreintePage[]> {
  const { onProgress, signal } = opts
  const doc = await openPdfJsDoc(bytes)
  try {
    const total: number = doc.numPages
    const out: EmpreintePage[] = []
    for (let i = 0; i < total; i++) {
      verifierAnnulation(signal)
      onProgress?.(i + 1, total)
      const img = await rendreEnGris(doc, i, echellePourDpi(DPI_EMPREINTE))
      const page = await doc.getPage(i + 1)
      let texte = ''
      try {
        const contenu = await page.getTextContent()
        texte = normaliserTexte(
          (contenu.items as { str?: string }[]).map((it) => it.str ?? '').join(' '),
        )
      } catch {
        // Page sans couche texte exploitable : seule l'image tranchera.
        texte = ''
      }
      out.push({ index: i, hash: empreinteImage(img), texte })
    }
    return out
  } finally {
    await closePdfJsDoc(doc)
  }
}

export interface GroupeDoublons {
  /** Première occurrence, conservée par défaut. */
  original: number
  /** Occurrences suivantes, proposées à la suppression. */
  doublons: number[]
}

/**
 * Regroupe les pages identiques. La première occurrence sert de référence
 * pour tout le groupe : deux pages sont réunies si elles se ressemblent
 * toutes deux à l'original, jamais par transitivité de proche en proche —
 * une chaîne de petites différences finirait sinon par rassembler des pages
 * franchement dissemblables.
 */
export function grouperDoublons(
  empreintes: EmpreintePage[],
  seuil = SEUIL_DOUBLON_DEFAUT,
): GroupeDoublons[] {
  const pris = new Set<number>()
  const groupes: GroupeDoublons[] = []
  for (let i = 0; i < empreintes.length; i++) {
    if (pris.has(i)) continue
    const ref = empreintes[i]
    const doublons: number[] = []
    for (let j = i + 1; j < empreintes.length; j++) {
      if (pris.has(j)) continue
      if (sontDoublons(ref, empreintes[j], seuil)) {
        doublons.push(empreintes[j].index)
        pris.add(j)
      }
    }
    if (doublons.length > 0) {
      pris.add(i)
      groupes.push({ original: ref.index, doublons })
    }
  }
  return groupes
}

/**
 * Deux pages sont des doublons si leurs empreintes sont assez proches ET,
 * quand les deux portent une couche texte exploitable, si ce texte concorde.
 * C'est ce second test qui distingue deux exemplaires d'un même formulaire
 * remplis avec des valeurs différentes — et c'est précisément lui qui manque
 * sur un scan non océrisé, d'où la limite annoncée dans l'interface.
 */
export function sontDoublons(a: EmpreintePage, b: EmpreintePage, seuil: number): boolean {
  if (distanceHamming(a.hash, b.hash) > seuil) return false
  const texteFiable =
    a.texte.length >= LONGUEUR_TEXTE_FIABLE && b.texte.length >= LONGUEUR_TEXTE_FIABLE
  if (!texteFiable) return true
  return similariteTexte(a.texte, b.texte) >= SEUIL_TEXTE
}

/* ------------------------------------------------------------------ */
/* 3. Orientation des scans                                            */
/* ------------------------------------------------------------------ */

export type Orientation = 0 | 90 | 180 | 270

/** Ce qui a décidé la rotation proposée pour une page. */
export type SourceDecision =
  /** Profils de lignes + répartition de l'encre : aucune reconnaissance nécessaire. */
  | 'structure'
  /** Départage 0/180 (ou 90/270) confié à la reconnaissance de texte. */
  | 'ocr'
  /** Ni ligne de texte ni structure lisible : photo, page vierge, aplat. Page laissée telle quelle. */
  | 'aucune'

export interface PropositionOrientation {
  index: number
  /** Rotation à AJOUTER à la page pour la remettre droite. */
  rotation: Orientation
  source: SourceDecision
  /**
   * Asymétrie verticale de l'encre dans les lignes, entre -0,5 et 0,5.
   * Positive = masse d'encre au-dessus du milieu des lignes, signe d'un texte
   * à l'endroit. Conservée pour le diagnostic.
   */
  asymetrie: number
  /**
   * Inclinaison résiduelle de la page une fois remise dans le bon sens, en
   * degrés, comptée dans le sens des aiguilles d'une montre tel qu'on voit la
   * page (positif = lignes qui descendent vers la droite). 0 quand la page
   * est droite à `INCLINAISON_MIN` près ou qu'aucune ligne n'est mesurable.
   */
  inclinaison: number
}

/**
 * Reconnaissance de texte injectée par l'appelant : reçoit un canvas et rend
 * une confiance (0 à 100). La page outil la construit à partir de
 * `createOcrWorker` (ocr.ts) ; le module reste ainsi utilisable sans
 * tesseract.js, et l'analyse structurelle fonctionne même si l'appelant n'en
 * fournit aucune.
 */
export type ReconnaisseurOrientation = (canvas: HTMLCanvasElement) => Promise<number>

/** Côté long du rendu d'analyse : assez fin pour distinguer les lignes, assez petit pour être rapide. */
export const COTE_ANALYSE_ORIENTATION = 1000

/**
 * Rapport minimal entre les deux coefficients de variation pour trancher
 * l'axe du texte. En deçà, l'image n'a pas de structure de lignes lisible.
 */
const CV_MINIMAL = 0.18

/**
 * Au-delà de cette asymétrie, la structure suffit à décider du sens ; en deçà,
 * on appelle l'OCR. Calé sur les mesures : une page de texte franche donne 0,03
 * Asymétrie à partir de laquelle on accepte de renverser une page sur la
 * seule foi de la structure, quand la reconnaissance de texte n'est pas
 * disponible ou n'a rien tranché.
 *
 * Le seuil est haut à dessein. Mesures faites sur des pages rendues à
 * l'identique : deux pages de texte courant, même police et même corps,
 * donnent +0,020 pour l'une et −0,021 pour l'autre alors que les deux sont à
 * l'endroit — la quantité relative de hampes, de capitales, de chiffres et de
 * lignes de points suffit à inverser le signe. Le signe de cette mesure ne
 * vaut donc qu'au-delà de 0,05, où il s'est montré fiable ; en dessous, mieux
 * vaut redresser l'axe et laisser l'utilisateur décider du sens d'un clic que
 * de jouer à pile ou face sur son document.
 */
const ASYMETRIE_SURE = 0.05

/**
 * Écart minimal de confiance entre les deux orientations pour que la
 * reconnaissance soit jugée concluante. En deçà, elle a lu du charabia dans
 * les deux sens (page manuscrite, tampon, langue absente du modèle) et son
 * verdict ne vaut rien.
 */
const ECART_OCR_CONCLUANT = 4

/** Part de la hauteur de page envoyée à la reconnaissance : quelques lignes suffisent. */
const FRACTION_BANDE_OCR = 0.35

/** Fraction du maximum au-dessus de laquelle une ligne de pixels appartient à une ligne de texte. */
const SEUIL_BANDE = 0.08

/** Binarise une image grise : 1 = encre. */
function binariser(img: ImageGrise): Uint8Array {
  const fond = centileGris(img.data, 0, 0.85)
  const seuil = Math.max(40, Math.min(215, fond - ECART_ENCRE))
  const mask = new Uint8Array(img.data.length)
  for (let i = 0; i < img.data.length; i++) mask[i] = img.data[i] < seuil ? 1 : 0
  return mask
}

/** Tourne une image grise d'un quart de tour ou d'un demi-tour. */
export function tournerGris(img: ImageGrise, angle: Orientation): ImageGrise {
  const { data, largeur: w, hauteur: h } = img
  if (angle === 0) return img
  if (angle === 180) {
    const out = new Uint8Array(data.length)
    for (let i = 0, j = data.length - 1; i < data.length; i++, j--) out[i] = data[j]
    return { data: out, largeur: w, hauteur: h }
  }
  const out = new Uint8Array(data.length)
  // 90 : le pixel (x, y) part en (h - 1 - y, x) dans une image h × w.
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const src = y * w + x
      const dst = angle === 90 ? x * h + (h - 1 - y) : (w - 1 - x) * h + y
      out[dst] = data[src]
    }
  }
  return { data: out, largeur: h, hauteur: w }
}

/** Coefficient de variation (écart-type / moyenne) d'un profil de projection. */
function coefficientVariation(profil: Float64Array): number {
  let somme = 0
  for (const v of profil) somme += v
  if (somme === 0) return 0
  const moyenne = somme / profil.length
  if (moyenne === 0) return 0
  let ecart = 0
  for (const v of profil) ecart += (v - moyenne) ** 2
  return Math.sqrt(ecart / profil.length) / moyenne
}

/** Projections horizontale (une valeur par ligne) et verticale (une par colonne). */
function projections(mask: Uint8Array, w: number, h: number) {
  const lignes = new Float64Array(h)
  const colonnes = new Float64Array(w)
  for (let y = 0; y < h; y++) {
    const base = y * w
    for (let x = 0; x < w; x++) {
      if (mask[base + x]) {
        lignes[y]++
        colonnes[x]++
      }
    }
  }
  return { lignes, colonnes }
}

/** Hauteur maximale d'une bande considérée comme ligne de texte, en fraction de la page. */
const BANDE_MAX = 0.12
/** Hauteur minimale d'une bande, en pixels : en deçà, c'est une poussière. */
const BANDE_MIN_PX = 4
/** Nombre de bandes en dessous duquel la page n'a pas de structure de texte lisible. */
const BANDES_MINIMUM = 3

export interface AnalyseLignes {
  /**
   * Asymétrie verticale de l'encre dans les lignes, entre -0,5 et 0,5.
   *
   * Dans l'alphabet latin, une ligne repérée par seuillage s'étend du haut
   * des hampes (b, d, l, majuscules) jusqu'à la base des jambages (g, p, q).
   * L'essentiel de l'encre — le corps des minuscules, entre la ligne de base
   * et la hauteur d'x — occupe la MOITIÉ BASSE de cette bande : les hampes
   * sont hautes mais rares, les jambages plus rares encore. Le centre de
   * gravité tombe donc sous le milieu de la bande sur un texte à l'endroit,
   * et au-dessus sur un texte renversé. Valeur positive = texte à l'endroit.
   *
   * ⚠️ L'écart mesuré est petit — quelques centièmes de la hauteur de bande —
   * et son SIGNE dépend du contenu : la proportion de capitales, de chiffres
   * et de lignes de points suffit à l'inverser d'une page à l'autre du même
   * document. Cette mesure ne sert donc jamais seule à décider du sens de
   * lecture ; voir `ASYMETRIE_SURE` et `orienterImage`.
   */
  asymetrie: number
  /** Nombre de bandes retenues comme lignes de texte. */
  bandes: number
}

/** Repère les lignes de texte dans un profil de projection et mesure leur asymétrie. */
export function analyserLignes(profilLignes: Float64Array): AnalyseLignes {
  let max = 0
  for (const v of profilLignes) if (v > max) max = v
  if (max === 0) return { asymetrie: 0, bandes: 0 }
  const seuil = max * SEUIL_BANDE
  const hauteurMax = Math.max(BANDE_MIN_PX, profilLignes.length * BANDE_MAX)
  let numerateur = 0
  let poidsTotal = 0
  let bandes = 0
  let debut = -1
  const fermer = (fin: number) => {
    const hauteur = fin - debut
    // Trop mince : poussière ou trait isolé. Trop épaisse : aplat, photo,
    // tableau plein — surtout pas une ligne de texte.
    if (hauteur < BANDE_MIN_PX || hauteur > hauteurMax) return
    let masse = 0
    let moment = 0
    for (let y = debut; y < fin; y++) {
      masse += profilLignes[y]
      moment += profilLignes[y] * (y - debut + 0.5)
    }
    if (masse === 0) return
    const position = moment / masse / hauteur
    numerateur += (position - 0.5) * masse
    poidsTotal += masse
    bandes++
  }
  for (let y = 0; y < profilLignes.length; y++) {
    const dedans = profilLignes[y] > seuil
    if (dedans && debut < 0) debut = y
    else if (!dedans && debut >= 0) {
      fermer(y)
      debut = -1
    }
  }
  if (debut >= 0) fermer(profilLignes.length)
  return { asymetrie: poidsTotal === 0 ? 0 : numerateur / poidsTotal, bandes }
}

/** Fabrique un canvas à partir d'une image grise (pour l'envoyer à l'OCR). */
export function grisVersCanvas(img: ImageGrise): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = img.largeur
  canvas.height = img.hauteur
  const ctx = canvas.getContext('2d')!
  const image = ctx.createImageData(img.largeur, img.hauteur)
  for (let p = 0, i = 0; p < img.data.length; p++, i += 4) {
    image.data[i] = image.data[i + 1] = image.data[i + 2] = img.data[p]
    image.data[i + 3] = 255
  }
  ctx.putImageData(image, 0, 0)
  return canvas
}

/** Découpe la bande centrale d'une image grise : l'OCR n'a pas besoin de toute la page. */
function bandeCentrale(img: ImageGrise, fraction = FRACTION_BANDE_OCR): ImageGrise {
  const hauteur = Math.max(1, Math.round(img.hauteur * fraction))
  const y0 = Math.floor((img.hauteur - hauteur) / 2)
  const data = new Uint8Array(img.largeur * hauteur)
  for (let y = 0; y < hauteur; y++) {
    data.set(img.data.subarray((y0 + y) * img.largeur, (y0 + y + 1) * img.largeur), y * img.largeur)
  }
  return { data, largeur: img.largeur, hauteur }
}

/** Inclinaison maximale recherchée, en degrés, de part et d'autre de l'horizontale. */
export const INCLINAISON_MAX = 15
/**
 * En deçà, la page est considérée droite : 0,2° représente moins d'un
 * millimètre de dérive sur la largeur d'une page A4, invisible à l'œil, et
 * corriger plus fin reviendrait à corriger le bruit de la mesure.
 */
export const INCLINAISON_MIN = 0.2
/** Nombre maximal de pixels d'encre échantillonnés pour la mesure. */
const ECHANTILLON_INCLINAISON = 60000
/**
 * Gain minimal du profil à l'angle trouvé par rapport à l'horizontale. Un
 * texte réellement penché resserre nettement ses lignes à son angle ; un
 * simple bruit ne gagne presque rien et ne doit pas faire tourner la page.
 */
const GAIN_INCLINAISON_MIN = 1.03

/**
 * Mesure l'inclinaison des lignes de texte d'une page déjà dans le bon sens.
 *
 * Méthode des profils de projection : on projette les pixels d'encre sur un
 * axe incliné de θ et l'on compte combien tombent sur chaque rangée. Quand θ
 * suit exactement la pente des lignes, chaque ligne de texte s'empile sur
 * quelques rangées et chaque interligne reste vide : le profil devient très
 * contrasté et la somme des carrés de ses valeurs atteint son maximum. On
 * balaie d'abord ±`INCLINAISON_MAX` par pas d'un demi-degré, puis on affine
 * au vingtième de degré autour du meilleur angle.
 *
 * Les marges (`MARGE_IGNOREE`) sont ignorées : le bord noir d'un scanner y
 * dessine un long trait qui fausserait la mesure.
 *
 * Renvoie l'angle en degrés, positif quand les lignes descendent vers la
 * droite (pente visuelle dans le sens des aiguilles d'une montre), ou 0 si
 * la page est droite ou si la mesure n'est pas concluante.
 */
export function mesurerInclinaison(mask: Uint8Array, w: number, h: number): number {
  const x0 = Math.floor(w * MARGE_IGNOREE)
  const x1 = Math.ceil(w * (1 - MARGE_IGNOREE))
  const y0 = Math.floor(h * MARGE_IGNOREE)
  const y1 = Math.ceil(h * (1 - MARGE_IGNOREE))
  let encre = 0
  for (let y = y0; y < y1; y++) {
    const base = y * w
    for (let x = x0; x < x1; x++) if (mask[base + x]) encre++
  }
  if (encre === 0) return 0
  const pas = Math.max(1, Math.ceil(encre / ECHANTILLON_INCLINAISON))
  const xs: number[] = []
  const ys: number[] = []
  let k = 0
  for (let y = y0; y < y1; y++) {
    const base = y * w
    for (let x = x0; x < x1; x++) {
      if (mask[base + x] && k++ % pas === 0) {
        xs.push(x)
        ys.push(y)
      }
    }
  }
  const decalage = Math.ceil(w * Math.sin((INCLINAISON_MAX * Math.PI) / 180)) + 2
  const rangees = new Float64Array(h + 2 * decalage)
  const score = (deg: number): number => {
    const t = (deg * Math.PI) / 180
    const c = Math.cos(t)
    const s = Math.sin(t)
    rangees.fill(0)
    for (let i = 0; i < xs.length; i++) {
      const r = Math.round(ys[i] * c - xs[i] * s) + decalage
      if (r >= 0 && r < rangees.length) rangees[r]++
    }
    let total = 0
    for (const v of rangees) total += v * v
    return total
  }
  let meilleur = 0
  let meilleurScore = score(0)
  const scoreDroit = meilleurScore
  for (let d = -INCLINAISON_MAX; d <= INCLINAISON_MAX + 1e-9; d += 0.5) {
    const v = score(d)
    if (v > meilleurScore) {
      meilleurScore = v
      meilleur = d
    }
  }
  const grossier = meilleur
  for (let d = grossier - 0.5; d <= grossier + 0.5 + 1e-9; d += 0.05) {
    const v = score(d)
    if (v > meilleurScore) {
      meilleurScore = v
      meilleur = d
    }
  }
  if (Math.abs(meilleur) < INCLINAISON_MIN) return 0
  if (scoreDroit > 0 && meilleurScore / scoreDroit < GAIN_INCLINAISON_MIN) return 0
  return Math.round(meilleur * 100) / 100
}

/**
 * Fait pivoter une image grise pour annuler une pente de `deg` degrés
 * (positive = lignes qui descendent vers la droite). Plus proche voisin,
 * coins découverts en blanc : l'image ne sert qu'à l'analyse.
 */
export function pivoterGris(img: ImageGrise, deg: number): ImageGrise {
  if (deg === 0) return img
  const { data, largeur: w, hauteur: h } = img
  const t = (deg * Math.PI) / 180
  const c = Math.cos(t)
  const s = Math.sin(t)
  const cx = w / 2
  const cy = h / 2
  const out = new Uint8Array(w * h).fill(255)
  for (let y = 0; y < h; y++) {
    const dy = y - cy
    for (let x = 0; x < w; x++) {
      const dx = x - cx
      // Pixel de l'image penchée qui correspond à (x, y) une fois redressée.
      const sx = Math.round(cx + dx * c - dy * s)
      const sy = Math.round(cy + dx * s + dy * c)
      if (sx >= 0 && sx < w && sy >= 0 && sy < h) out[y * w + x] = data[sy * w + sx]
    }
  }
  return { data: out, largeur: w, hauteur: h }
}

/** Largeur d'analyse de l'inclinaison : les lignes de texte y restent séparées. */
const LARGEUR_INCLINAISON = 1000
/** Sous ce ton, un pixel d'une page déjà nettoyée (papier blanc) est de l'encre. */
const SEUIL_ENCRE_NETTOYEE = 140

/**
 * Redresse une page penchée déjà nettoyée par `ameliorerScan` (papier blanc),
 * et renvoie le canvas reçu si elle est droite ou si la mesure ne conclut pas.
 * Les coins découverts sont peints en blanc ; les dimensions ne changent pas.
 */
export function redresserCanvas(source: HTMLCanvasElement): HTMLCanvasElement {
  const echelle = Math.min(1, LARGEUR_INCLINAISON / source.width)
  const w = Math.max(1, Math.round(source.width * echelle))
  const h = Math.max(1, Math.round(source.height * echelle))
  const petit = document.createElement('canvas')
  petit.width = w
  petit.height = h
  const ctxPetit = petit.getContext('2d')
  if (!ctxPetit) return source
  ctxPetit.drawImage(source, 0, 0, w, h)
  const { data } = ctxPetit.getImageData(0, 0, w, h)
  const mask = new Uint8Array(w * h)
  for (let i = 0, p = 0; p < mask.length; i += 4, p++) {
    mask[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2] < SEUIL_ENCRE_NETTOYEE ? 1 : 0
  }
  const angle = mesurerInclinaison(mask, w, h)
  if (angle === 0) return source

  const droit = document.createElement('canvas')
  droit.width = source.width
  droit.height = source.height
  const ctx = droit.getContext('2d')
  if (!ctx) return source
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, droit.width, droit.height)
  ctx.translate(droit.width / 2, droit.height / 2)
  ctx.rotate((-angle * Math.PI) / 180)
  ctx.drawImage(source, -source.width / 2, -source.height / 2)
  return droit
}

/** Une hypothèse d'orientation : image redressée de sa pente, et contraste de ses lignes. */
function hypotheseHorizontale(img: ImageGrise) {
  const mask = binariser(img)
  const angle = mesurerInclinaison(mask, img.largeur, img.hauteur)
  const droite = pivoterGris(img, angle)
  const maskDroit = angle === 0 ? mask : binariser(droite)
  const { lignes } = projections(maskDroit, droite.largeur, droite.hauteur)
  return { angle, droite, lignes, cv: coefficientVariation(lignes) }
}

/**
 * Détermine l'orientation d'une page déjà rendue en gris.
 *
 * Trois étapes, dont chacune évite d'appeler la suivante :
 *  1. l'axe du texte se lit dans les profils de projection — un texte
 *     horizontal fait alterner lignes encrées et interlignes vides, donc un
 *     profil de lignes très contrasté et un profil de colonnes plat ; à la
 *     verticale, c'est l'inverse. Cela sépare {0, 180} de {90, 270} sans rien
 *     reconnaître, et sur nos mesures cet indice ne s'est jamais trompé ;
 *  2. si la page n'expose pas une succession de lignes fines (photo, aplat,
 *     page vierge), on s'arrête là et on n'y touche pas ;
 *  3. reste le sens de lecture. La reconnaissance de texte compare sa
 *     confiance sur une bande de quelques lignes et sur la même bande
 *     renversée : c'est le seul indice qui se soit montré sûr (92 contre 33
 *     sur une page de test). L'asymétrie de l'encre dans les lignes ne sert
 *     que de repli, et seulement quand elle est franche — voir
 *     `ASYMETRIE_SURE` pour la mesure qui a conduit à s'en méfier.
 *
 * La reconnaissance n'est donc jamais appelée pour trouver l'axe, jamais sur
 * une page sans lignes de texte, et jamais sur la page entière.
 */
export async function orienterImage(
  img: ImageGrise,
  reconnaitre?: ReconnaisseurOrientation,
): Promise<{ rotation: Orientation; source: SourceDecision; asymetrie: number; inclinaison: number }> {
  // Deux hypothèses : texte horizontal tel quel, ou après un quart de tour.
  // Chacune est d'abord débarrassée de sa pente : sur un scan penché de
  // quelques degrés, chaque ligne déborde sur la suivante, le profil
  // s'aplatit et la page passait pour « sans texte » (constaté le 20.10.2026
  // dès 3° sur une page A4 en corps 11).
  const h0 = hypotheseHorizontale(img)
  const h90 = hypotheseHorizontale(tournerGris(img, 90))
  if (Math.max(h0.cv, h90.cv) < CV_MINIMAL) {
    // Ni lignes ni colonnes marquées : photo, aplat, page vierge.
    return { rotation: 0, source: 'aucune', asymetrie: 0, inclinaison: 0 }
  }

  // Rotation qui remet le texte à l'horizontale, au demi-tour près.
  const base: Orientation = h0.cv >= h90.cv ? 0 : 90
  const retenue = base === 0 ? h0 : h90
  const droite = retenue.droite
  const { asymetrie, bandes } = analyserLignes(retenue.lignes)

  if (bandes < BANDES_MINIMUM) {
    // Des zones encrées, mais aucune succession de lignes fines : photo,
    // aplat, tampon, page presque vide. On ne touche pas à ces pages-là.
    return { rotation: 0, source: 'aucune', asymetrie, inclinaison: 0 }
  }

  // Pente résiduelle des lignes. Un demi-tour ne la change pas (une droite
  // retournée garde sa pente), elle vaut donc quel que soit le sens retenu.
  const inclinaison = retenue.angle

  const renverse = ((base + 180) % 360) as Orientation

  if (reconnaitre) {
    const endroit = bandeCentrale(droite)
    const scoreEndroit = await reconnaitre(grisVersCanvas(endroit))
    const scoreEnvers = await reconnaitre(grisVersCanvas(tournerGris(endroit, 180)))
    if (Math.abs(scoreEndroit - scoreEnvers) >= ECART_OCR_CONCLUANT) {
      return { rotation: scoreEndroit > scoreEnvers ? base : renverse, source: 'ocr', asymetrie, inclinaison }
    }
    // Confiances trop proches : la reconnaissance n'a rien lu de solide dans
    // un sens ni dans l'autre. On repasse au repli structurel.
  }

  if (Math.abs(asymetrie) >= ASYMETRIE_SURE) {
    return { rotation: asymetrie > 0 ? base : renverse, source: 'structure', asymetrie, inclinaison }
  }

  // L'axe est sûr, le sens ne l'est pas : on redresse l'axe et on laisse la
  // page dans le sens où elle est plutôt que de la renverser au hasard.
  return { rotation: base, source: 'structure', asymetrie, inclinaison }
}

/** Analyse l'orientation de toutes les pages d'un PDF. */
export async function analyserOrientations(
  bytes: Uint8Array,
  opts: OptionsAnalyse & {
    cote?: number
    reconnaitre?: ReconnaisseurOrientation
  } = {},
): Promise<PropositionOrientation[]> {
  const { cote = COTE_ANALYSE_ORIENTATION, onProgress, signal, reconnaitre } = opts
  const doc = await openPdfJsDoc(bytes)
  try {
    const total: number = doc.numPages
    const out: PropositionOrientation[] = []
    for (let i = 0; i < total; i++) {
      verifierAnnulation(signal)
      onProgress?.(i + 1, total)
      const page = await doc.getPage(i + 1)
      const vue = page.getViewport({ scale: 1 })
      const scale = cote / Math.max(vue.width, vue.height)
      const img = await rendreEnGris(doc, i, scale)
      const r = await orienterImage(img, reconnaitre)
      out.push({ index: i, ...r })
    }
    return out
  } finally {
    await closePdfJsDoc(doc)
  }
}

/* ------------------------------------------------------------------ */
/* Exports PDF                                                         */
/* ------------------------------------------------------------------ */

/**
 * Reconstruit le document sans les pages indiquées.
 * `copyPages` recopie les objets d'origine : les pages conservées ne sont ni
 * rastérisées ni recompressées.
 */
export async function retirerPages(
  bytes: Uint8Array,
  aRetirer: ReadonlySet<number>,
): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const src = await loadPdf(bytes)
  const total = src.getPageCount()
  const gardees: number[] = []
  for (let i = 0; i < total; i++) if (!aRetirer.has(i)) gardees.push(i)
  if (gardees.length === 0) throw new Error('AUCUNE_PAGE_CONSERVEE')
  const out = await PDFDocument.create()
  const pages = await out.copyPages(src, gardees)
  pages.forEach((p) => out.addPage(p))
  return savePdf(out)
}

/**
 * Ajoute la rotation proposée à chaque page, sans toucher au contenu :
 * `/Rotate` est une simple consigne d'affichage, donc l'opération est
 * réversible et ne perd pas un pixel.
 */
export async function appliquerRotations(
  bytes: Uint8Array,
  rotations: ReadonlyMap<number, Orientation>,
): Promise<Uint8Array> {
  const { degrees } = await chargerPdfLib()
  const doc = await loadPdf(bytes)
  doc.getPages().forEach((page, i) => {
    const delta = rotations.get(i) ?? 0
    if (delta === 0) return
    const actuelle = page.getRotation().angle
    page.setRotation(degrees((actuelle + delta) % 360))
  })
  return savePdf(doc)
}

/**
 * Remet droites les pages penchées, sans rastériser : le contenu de chaque
 * page est enveloppé dans une rotation de quelques degrés autour du centre de
 * sa zone visible (`q … cm … Q`). Le texte d'une couche OCR tourne avec
 * l'image et reste sélectionnable ; rien n'est recompressé.
 *
 * `inclinaisons` : angle mesuré par `mesurerInclinaison` (positif = lignes
 * qui descendent vers la droite). On fait tourner le contenu du même angle
 * dans l'autre sens. Une rotation dans l'espace de la page commute avec la
 * consigne `/Rotate` : la correction vaut quelle que soit l'orientation
 * choisie par ailleurs.
 *
 * Les coins du scan qui sortent de la page sont rognés par la zone visible ;
 * sur un scan, ce sont des marges.
 */
export async function corrigerInclinaisons(
  bytes: Uint8Array,
  inclinaisons: ReadonlyMap<number, number>,
): Promise<Uint8Array> {
  const { pushGraphicsState, popGraphicsState, concatTransformationMatrix } = await chargerPdfLib()
  const doc = await loadPdf(bytes)
  doc.getPages().forEach((page, i) => {
    const deg = inclinaisons.get(i) ?? 0
    if (Math.abs(deg) < INCLINAISON_MIN) return
    const t = (deg * Math.PI) / 180
    const c = Math.cos(t)
    const s = Math.sin(t)
    const zone = page.getCropBox()
    const cx = zone.x + zone.width / 2
    const cy = zone.y + zone.height / 2
    // Rotation d'angle +θ (sens trigonométrique, axe y vers le haut) autour
    // de (cx, cy) : elle annule une pente visuelle de θ dans le sens horaire.
    const e = cx - cx * c + cy * s
    const f = cy - cx * s - cy * c
    const debut = doc.context.register(
      doc.context.contentStream([pushGraphicsState(), concatTransformationMatrix(c, s, -s, c, e, f)]),
    )
    const fin = doc.context.register(doc.context.contentStream([popGraphicsState()]))
    page.node.wrapContentStreams(debut, fin)
  })
  return savePdf(doc)
}
