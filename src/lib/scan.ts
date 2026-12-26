/**
 * Traitements d'image appliqués aux scans : blanchiment du fond, contraste,
 * conversion en niveaux de gris ou en noir et blanc, netteté légère.
 *
 * Chaque fonction interne travaille en place sur un `Uint8ClampedArray`
 * (le buffer d'un `ImageData`) ; `ameliorerScan`, la fonction des outils, reste
 * pure au sens canvas → canvas : elle clone le canvas reçu, ne le modifie
 * jamais, et renvoie un nouveau canvas. Cela permet de l'appeler aussi bien
 * pour un aperçu (sur une version réduite de la page) que pour la sortie
 * finale (sur la page en pleine résolution), sans jamais abîmer la source.
 */

export type ScanMode = 'couleur' | 'gris' | 'nb'
export type ScanIntensite = 'leger' | 'normal' | 'fort'

export interface ScanOptions {
  mode: ScanMode
  intensite: ScanIntensite
  /** Renforcement de netteté (unsharp mask), appliqué une fois le papier blanchi. */
  nettete: boolean
}

/** Force du ravivement de saturation en mode couleur. */
const FACTEUR_SATURATION = 1.15

/** Luminance perceptuelle (BT.601), utilisée pour l'histogramme et la conversion en gris. */
function luminance(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b
}

/** Étire linéairement chaque canal RGB de [noir, blanc] vers [0, 255], en place. */
function etirerNiveaux(data: Uint8ClampedArray, noir: number, blanc: number): void {
  const echelle = 255 / (blanc - noir)
  for (let i = 0; i < data.length; i += 4) {
    data[i] = (data[i] - noir) * echelle
    data[i + 1] = (data[i + 1] - noir) * echelle
    data[i + 2] = (data[i + 2] - noir) * echelle
  }
}

/** Ravive légèrement la saturation, pour que le mode couleur ne délave pas les photos incluses. */
function aviverSaturation(data: Uint8ClampedArray): void {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const l = luminance(r, g, b)
    data[i] = l + (r - l) * FACTEUR_SATURATION
    data[i + 1] = l + (g - l) * FACTEUR_SATURATION
    data[i + 2] = l + (b - l) * FACTEUR_SATURATION
  }
}

/** Convertit en niveaux de gris (canaux RGB égaux), en place. */
function versGris(data: Uint8ClampedArray): void {
  for (let i = 0; i < data.length; i += 4) {
    const l = Math.round(luminance(data[i], data[i + 1], data[i + 2]))
    data[i] = l
    data[i + 1] = l
    data[i + 2] = l
  }
}

/**
 * Seuil d'Otsu global : le seuil qui maximise la variance inter-classes entre
 * les pixels plus sombres et plus clairs que lui. Suppose l'image déjà en
 * niveaux de gris (data[i] === data[i+1] === data[i+2]).
 */
function seuilOtsu(data: Uint8ClampedArray): number {
  const histo = new Array<number>(256).fill(0)
  let total = 0
  for (let i = 0; i < data.length; i += 4) {
    histo[data[i]]++
    total++
  }

  let sommeTotale = 0
  for (let v = 0; v < 256; v++) sommeTotale += v * histo[v]

  let sommeFond = 0
  let poidsFond = 0
  let meilleureVariance = -1
  let meilleurSeuil = 128

  for (let v = 0; v < 256; v++) {
    poidsFond += histo[v]
    if (poidsFond === 0) continue
    const poidsAvantPlan = total - poidsFond
    if (poidsAvantPlan === 0) break

    sommeFond += v * histo[v]
    const moyenneFond = sommeFond / poidsFond
    const moyenneAvantPlan = (sommeTotale - sommeFond) / poidsAvantPlan
    const variance = poidsFond * poidsAvantPlan * (moyenneFond - moyenneAvantPlan) ** 2

    if (variance > meilleureVariance) {
      meilleureVariance = variance
      meilleurSeuil = v
    }
  }
  return meilleurSeuil
}

/** Binarise en place selon un seuil global : chaque pixel devient noir ou blanc pur. */
function binariser(data: Uint8ClampedArray, seuil: number): void {
  for (let i = 0; i < data.length; i += 4) {
    const v = data[i] > seuil ? 255 : 0
    data[i] = v
    data[i + 1] = v
    data[i + 2] = v
  }
}

/* ------------------------------------------------------------------ */
/* Éclairage inégal : ombres, page photographiée                       */
/* ------------------------------------------------------------------ */

/** Nombre de blocs sur le plus grand côté de la page (environ 2 mm par bloc en A4). */
const BLOCS_GRAND_COTE = 150
/** Dans un bloc de texte, le papier reste le ton clair : centile retenu pour l'estimer. */
const CENTILE_PAPIER = 0.85
/** Rayon, en blocs, de la fermeture qui fait disparaître le texte gras de l'estimation. */
const RAYON_FERMETURE = 3
/**
 * Gain maximal appliqué pour ramener le papier au blanc. Au-delà, la zone est
 * un aplat sombre (photo, bandeau noir) et non du papier dans l'ombre :
 * l'éclaircir davantage ne ferait que révéler le bruit du capteur.
 */
const GAIN_MAX = 4.5

/** Point blanc, point noir minimal et force de netteté, par intensité. */
const RENDU: Record<ScanIntensite, { blanc: number; nettete: number; noirMax: number }> = {
  leger: { blanc: 244, nettete: 0.7, noirMax: 110 },
  normal: { blanc: 232, nettete: 1.3, noirMax: 175 },
  fort: { blanc: 222, nettete: 2, noirMax: 190 },
}

/**
 * Écart de teinte (parts de rouge et de vert dans la somme des canaux) au-delà
 * duquel un bloc n'est plus du papier dans l'ombre mais autre chose : photo,
 * logo, bandeau coloré, table sous la feuille. Une ombre assombrit le papier
 * sans en changer la teinte.
 */
const ECART_TEINTE = 0.035
/**
 * Rapport de clarté minimal entre deux blocs voisins pour passer de l'un à
 * l'autre sans quitter le papier. Une ombre a une pénombre et s'étale ; le bord
 * d'une image imprimée est franc.
 */
const RAPPORT_VOISINS = 0.62
/** Encre au-dessus de ce ton : page presque vide, dont seul le grain est mesuré. */
const ENCRE_ABSENTE = 205
/** Plafond du seuil noir et blanc : sur une page vide, Otsu couperait dans le grain du papier. */
const SEUIL_NB_MAX = 190

/**
 * Remplace, dans les trois grilles, les blocs qui ne sont pas du papier par le
 * papier voisin, de proche en proche : une photo n'est ainsi pas « blanchie »
 * comme si elle était une feuille sombre. La teinte de référence est la
 * médiane de la moitié la plus claire de la page.
 *
 * Le papier est reconnu en s'étendant, sans saut de clarté, depuis les blocs
 * clairs et depuis le bord de la page : une ombre même franche touche presque
 * toujours le bord, une image grise au milieu du texte, non.
 */
function ecarterCouleurs(fonds: Float32Array[], w: number, h: number): void {
  const [r, g, b] = fonds
  const n = w * h
  const somme = new Float32Array(n)
  for (let i = 0; i < n; i++) somme[i] = r[i] + g[i] + b[i] + 1
  const milieu = Float32Array.from(somme).sort()[n >> 1]
  const teintes = (c: Float32Array): number => {
    const v: number[] = []
    for (let i = 0; i < n; i++) if (somme[i] >= milieu) v.push(c[i] / somme[i])
    v.sort((x, y) => x - y)
    return v[v.length >> 1]
  }
  const r0 = teintes(r)
  const g0 = teintes(g)
  const teinteOk = new Uint8Array(n)
  for (let i = 0; i < n; i++) {
    const ecart = Math.max(
      Math.abs(r[i] / somme[i] - r0),
      Math.abs(g[i] / somme[i] - g0),
      Math.abs((b[i] + 1) / somme[i] - (1 - r0 - g0)),
    )
    if (ecart <= ECART_TEINTE) teinteOk[i] = 1
  }
  const voisinsDe = (i: number): number[] => {
    const x = i % w
    return [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w].filter((j) => j >= 0 && j < n)
  }
  const papier = new Uint8Array(n)
  const pile: number[] = []
  for (let i = 0; i < n; i++) {
    const x = i % w
    const auBord = x === 0 || x === w - 1 || i < w || i >= n - w
    if (teinteOk[i] && (somme[i] >= milieu || auBord)) {
      papier[i] = 1
      pile.push(i)
    }
  }
  while (pile.length > 0) {
    const i = pile.pop()!
    for (const j of voisinsDe(i)) {
      if (papier[j] || !teinteOk[j]) continue
      if (Math.min(somme[i], somme[j]) < RAPPORT_VOISINS * Math.max(somme[i], somme[j])) continue
      papier[j] = 1
      pile.push(j)
    }
  }
  let restants = 0
  for (let i = 0; i < n; i++) if (!papier[i]) restants++
  while (restants > 0) {
    const ajouts: number[] = []
    for (let i = 0; i < n; i++) {
      if (papier[i]) continue
      const voisins = voisinsDe(i).filter((j) => papier[j])
      if (voisins.length === 0) continue
      for (const c of fonds) c[i] = voisins.reduce((s, j) => s + c[j], 0) / voisins.length
      ajouts.push(i)
    }
    if (ajouts.length === 0) return
    for (const i of ajouts) papier[i] = 1
    restants -= ajouts.length
  }
}

/** Extremum glissant (carré de rayon r) sur une grille, en deux passes 1D. */
function extremumGlissant(g: Float32Array, w: number, h: number, r: number, max: boolean): Float32Array {
  const choisir = max ? Math.max : Math.min
  const passe = new Float32Array(g.length)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = g[y * w + x]
      for (let d = Math.max(0, x - r); d <= Math.min(w - 1, x + r); d++) v = choisir(v, g[y * w + d])
      passe[y * w + x] = v
    }
  }
  const sortie = new Float32Array(g.length)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = passe[y * w + x]
      for (let d = Math.max(0, y - r); d <= Math.min(h - 1, y + r); d++) v = choisir(v, passe[d * w + x])
      sortie[y * w + x] = v
    }
  }
  return sortie
}

/** Moyenne glissante 3×3 sur une grille, pour qu'aucun bord de bloc ne se voie. */
function lisserGrille(g: Float32Array, w: number, h: number): Float32Array {
  const sortie = new Float32Array(g.length)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let somme = 0
      let n = 0
      for (let j = Math.max(0, y - 1); j <= Math.min(h - 1, y + 1); j++) {
        for (let i = Math.max(0, x - 1); i <= Math.min(w - 1, x + 1); i++) {
          somme += g[j * w + i]
          n++
        }
      }
      sortie[y * w + x] = somme / n
    }
  }
  return sortie
}

/**
 * Ramène le papier au blanc partout, en place.
 *
 * Un étirement global des niveaux n'a qu'un seul point blanc pour toute
 * la page : sur une photo prise à la main, la partie dans l'ombre reste sous
 * ce point et le contraste l'enfonce encore — mesuré le 16.12.2026, un tiers
 * de page devenait noir. Ici, le ton du papier est estimé bloc par bloc, puis
 * chaque pixel est divisé par le papier qui l'entoure. Les trois canaux sont
 * traités séparément, ce qui retire aussi la dominante jaune d'une lampe.
 */
function effacerOmbres(data: Uint8ClampedArray, largeur: number, hauteur: number): void {
  const bloc = Math.max(4, Math.round(Math.max(largeur, hauteur) / BLOCS_GRAND_COTE))
  const w = Math.ceil(largeur / bloc)
  const h = Math.ceil(hauteur / bloc)
  const pas = bloc >= 8 ? 2 : 1
  const histo = new Uint16Array(256)
  const bruts: Float32Array[] = []
  for (let c = 0; c < 3; c++) {
    const grille = new Float32Array(w * h)
    for (let by = 0; by < h; by++) {
      for (let bx = 0; bx < w; bx++) {
        histo.fill(0)
        let n = 0
        const yFin = Math.min(hauteur, (by + 1) * bloc)
        const xFin = Math.min(largeur, (bx + 1) * bloc)
        for (let y = by * bloc; y < yFin; y += pas) {
          for (let x = bx * bloc; x < xFin; x += pas) {
            histo[data[(y * largeur + x) * 4 + c]]++
            n++
          }
        }
        const cible = n * CENTILE_PAPIER
        let cumul = 0
        let v = 0
        for (; v < 255; v++) {
          cumul += histo[v]
          if (cumul >= cible) break
        }
        grille[by * w + bx] = v
      }
    }
    bruts.push(grille)
  }
  ecarterCouleurs(bruts, w, h)
  // Fermeture (max puis min) : elle comble les blocs entièrement couverts de
  // texte sans élargir les zones claires au-delà du bord d'une ombre.
  const fonds = bruts.map((grille) => {
    const dilatee = extremumGlissant(grille, w, h, RAYON_FERMETURE, true)
    return lisserGrille(extremumGlissant(dilatee, w, h, RAYON_FERMETURE, false), w, h)
  })

  // Interpolation bilinéaire du papier entre les centres de blocs.
  const x0 = new Int32Array(largeur)
  const x1 = new Int32Array(largeur)
  const fx = new Float32Array(largeur)
  for (let x = 0; x < largeur; x++) {
    const u = Math.min(w - 1, Math.max(0, (x + 0.5) / bloc - 0.5))
    x0[x] = Math.floor(u)
    x1[x] = Math.min(w - 1, x0[x] + 1)
    fx[x] = u - x0[x]
  }
  const ligne = new Float32Array(w)
  for (let c = 0; c < 3; c++) {
    const g = fonds[c]
    for (let y = 0; y < hauteur; y++) {
      const v = Math.min(h - 1, Math.max(0, (y + 0.5) / bloc - 0.5))
      const j0 = Math.floor(v)
      const j1 = Math.min(h - 1, j0 + 1)
      const fy = v - j0
      for (let i = 0; i < w; i++) ligne[i] = g[j0 * w + i] * (1 - fy) + g[j1 * w + i] * fy
      for (let x = 0, p = y * largeur * 4 + c; x < largeur; x++, p += 4) {
        const papier = ligne[x0[x]] * (1 - fx[x]) + ligne[x1[x]] * fx[x]
        data[p] = data[p] * Math.min(GAIN_MAX, 250 / Math.max(1, papier))
      }
    }
  }
}

/** Flou moyen séparable (rayon r, deux passages : proche d'un flou gaussien), un seul canal. */
function flouMoyen(source: Float32Array, w: number, h: number, r: number): Float32Array {
  let a = source
  const n = 2 * r + 1
  for (let passage = 0; passage < 2; passage++) {
    const b = new Float32Array(a.length)
    for (let y = 0; y < h; y++) {
      const base = y * w
      let somme = 0
      for (let d = -r; d <= r; d++) somme += a[base + Math.min(w - 1, Math.max(0, d))]
      for (let x = 0; x < w; x++) {
        b[base + x] = somme / n
        somme += a[base + Math.min(w - 1, x + r + 1)] - a[base + Math.max(0, x - r)]
      }
    }
    const d2 = new Float32Array(a.length)
    const colonnes = new Float32Array(w)
    for (let d = -r; d <= r; d++) {
      const base = Math.min(h - 1, Math.max(0, d)) * w
      for (let x = 0; x < w; x++) colonnes[x] += b[base + x]
    }
    for (let y = 0; y < h; y++) {
      const base = y * w
      const entre = Math.min(h - 1, y + r + 1) * w
      const sort = Math.max(0, y - r) * w
      for (let x = 0; x < w; x++) {
        d2[base + x] = colonnes[x] / n
        colonnes[x] += b[entre + x] - b[sort + x]
      }
    }
    a = d2
  }
  return a
}

/**
 * Netteté à rayon adapté à la résolution, sur la luminance seule.
 *
 * Un flou de mise au point s'étale sur plusieurs pixels : un noyau 3×3 ne le
 * voit pas. Le rayon suit donc la taille de l'image
 * (2 px pour une page A4 à 200 points par pouce). La même correction est
 * ajoutée aux trois canaux, pour ne pas créer de liserés colorés.
 */
function accentuerTexte(
  data: Uint8ClampedArray,
  largeur: number,
  hauteur: number,
  force: number,
): void {
  const lum = new Float32Array(largeur * hauteur)
  for (let p = 0, i = 0; p < lum.length; p++, i += 4) {
    lum[p] = luminance(data[i], data[i + 1], data[i + 2])
  }
  const rayon = Math.max(1, Math.round(Math.max(largeur, hauteur) / 1170))
  const flou = flouMoyen(lum, largeur, hauteur, rayon)
  for (let p = 0, i = 0; p < lum.length; p++, i += 4) {
    const ecart = lum[p] - flou[p]
    // Sous ce seuil, l'écart est du grain de papier ou de capteur, pas un trait.
    if (ecart > -6 && ecart < 6) continue
    const ajout = ecart * force
    data[i] += ajout
    data[i + 1] += ajout
    data[i + 2] += ajout
  }
}

/** Centile de luminance d'une image RGBA. */
function centileLuminance(data: Uint8ClampedArray, p: number): number {
  const histo = new Uint32Array(256)
  let total = 0
  for (let i = 0; i < data.length; i += 16) {
    histo[Math.round(luminance(data[i], data[i + 1], data[i + 2]))]++
    total++
  }
  let cumul = 0
  for (let v = 0; v < 256; v++) {
    cumul += histo[v]
    if (cumul >= total * p) return v
  }
  return 255
}

/**
 * Chaîne de traitement complète sur un tableau RGBA, en place. Séparée du
 * canvas pour pouvoir être testée hors navigateur (tests/scan.test.ts).
 */
export function traiterPixels(
  data: Uint8ClampedArray,
  largeur: number,
  hauteur: number,
  options: ScanOptions,
): void {
  const rendu = RENDU[options.intensite]
  effacerOmbres(data, largeur, hauteur)
  if (options.nettete) accentuerTexte(data, largeur, hauteur, rendu.nettete)
  // L'encre d'un texte flou ou pâle n'atteint jamais le noir : on cale le
  // point noir sur les 1 % les plus sombres. Sur une page presque vide, ce
  // centile tombe sur le papier : on n'étire pas, sinon le grain deviendrait
  // du texte.
  const encre = centileLuminance(data, 0.01)
  etirerNiveaux(data, encre > ENCRE_ABSENTE ? 0 : Math.min(rendu.noirMax, encre), rendu.blanc)

  if (options.mode === 'couleur') {
    aviverSaturation(data)
  } else {
    versGris(data)
    if (options.mode === 'nb') {
      binariser(data, Math.min(SEUIL_NB_MAX, seuilOtsu(data)))
    }
  }
}

/** Copie un canvas source dans un nouveau canvas de mêmes dimensions, sans le modifier. */
function cloneCanvas(source: HTMLCanvasElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = source.width
  canvas.height = source.height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('SCAN_NO_CANVAS_CTX')
  ctx.drawImage(source, 0, 0)
  return canvas
}

/**
 * Applique la chaîne de traitement complète à un canvas de scan et renvoie un
 * nouveau canvas — la source n'est jamais modifiée.
 *
 * Ordre des opérations : blanchiment du papier zone par zone (`effacerOmbres`),
 * netteté optionnelle, contraste, puis rendu final selon le mode choisi
 * (couleur ravivée, gris nettoyé, ou noir et blanc par seuil d'Otsu global).
 * La netteté est appliquée avant la binarisation du mode « nb » : agir sur
 * les niveaux de gris donne un seuillage plus net qu'agir après coup sur une
 * image déjà réduite à deux couleurs.
 */
export function ameliorerScan(
  source: HTMLCanvasElement,
  options: ScanOptions,
): HTMLCanvasElement {
  const canvas = cloneCanvas(source)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('SCAN_NO_CANVAS_CTX')
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  traiterPixels(imageData.data, canvas.width, canvas.height, options)
  ctx.putImageData(imageData, 0, 0)
  return canvas
}
