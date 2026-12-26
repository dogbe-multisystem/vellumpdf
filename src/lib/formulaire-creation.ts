/**
 * Créer un formulaire PDF à remplir : champs AcroForm posés sur un PDF
 * existant ou sur une page blanche, et détection automatique des zones à
 * remplir d'un formulaire « plat » (imprimable, pas remplissable).
 *
 * Tout se passe dans le navigateur : pdf.js lit la page (texte et tracés),
 * pdf-lib écrit les champs. Le PDF produit est un formulaire standard, que
 * remplissent Acrobat Reader, l'aperçu macOS, les navigateurs — et l'outil
 * « Remplir un formulaire » de VellumPDF.
 *
 * La détection ne devine rien d'invisible : elle repère ce qu'un œil humain
 * lit comme « à remplir » — une suite de soulignés ou de points après un
 * libellé (« Nom : ______ »), un trait horizontal isolé, une petite case
 * vide, un cadre vide — et nomme chaque champ d'après le libellé voisin.
 */
import type { PDFDict, PDFDocument, PDFFont } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'
import { closePdfJsDoc, getPdfJs, openPdfJsDoc } from './pdf'
import { preparerPoliceFormulaire } from './filigrane'
import type { VarianteCjk } from './ecritures'

/* ------------------------------------------------------------------ */
/* Modèle                                                               */
/* ------------------------------------------------------------------ */

export type TypeChamp = 'texte' | 'zone' | 'case' | 'radio' | 'liste' | 'multiliste' | 'date' | 'signature' | 'bouton'

export type FormatDate = 'dd.mm.yyyy' | 'dd/mm/yyyy' | 'yyyy-mm-dd' | 'mm/dd/yyyy'

/** Bouton : l'action qu'il déclenche dans les lecteurs qui l'exécutent (Acrobat, Foxit…). */
export type ActionBouton = 'imprimer' | 'effacer' | 'envoyer'

export interface ChampFormulaire {
  id: string
  type: TypeChamp
  /** Index de page, à partir de 0. */
  page: number
  /** Position et taille relatives à la page affichée (0–1, origine en haut à gauche). */
  x: number
  y: number
  l: number
  h: number
  /** Nom du champ (pour une case d'option : sa valeur dans le groupe). */
  nom: string
  /** Case d'option : nom du groupe, commun aux choix qui s'excluent. */
  groupe: string
  obligatoire: boolean
  infobulle: string
  valeurDefaut: string
  /** Liste déroulante : un choix par entrée. */
  options: string[]
  /** 0 = taille automatique. */
  taillePolice: number
  alignement: 'gauche' | 'centre' | 'droite'
  /** 0 = sans limite. */
  longueurMax: number
  /** Un caractère par case (numéro AVS, NPA) : exige une longueur maximale. */
  peigne: boolean
  /** Case ou option cochée d'office. */
  cochee: boolean
  /** Liste déroulante : autoriser une réponse hors liste. */
  saisieLibre: boolean
  formatDate: FormatDate
  /** Bouton : texte affiché sur le bouton (distinct de `nom`, le nom interne du champ). */
  libelleBouton: string
  /** Bouton : action déclenchée au clic. */
  actionBouton: ActionBouton
  /** Bouton, action « envoyer » : adresse du destinataire (sans le préfixe mailto:). */
  emailBouton: string
}

export type Apparence = 'cadre' | 'fond' | 'invisible'

let compteur = 1
export function nouvelId(): string {
  return `champ-${compteur++}`
}

export function champParDefaut(type: TypeChamp, partiel: Partial<ChampFormulaire> = {}): ChampFormulaire {
  return {
    id: nouvelId(),
    type,
    page: 0,
    x: 0,
    y: 0,
    l: 0.3,
    h: 0.03,
    nom: '',
    groupe: '',
    obligatoire: false,
    infobulle: '',
    valeurDefaut: '',
    options: [],
    taillePolice: 0,
    alignement: 'gauche',
    longueurMax: 0,
    peigne: false,
    cochee: false,
    saisieLibre: false,
    formatDate: 'dd.mm.yyyy',
    libelleBouton: '',
    actionBouton: 'imprimer',
    emailBouton: '',
    ...partial(partiel),
  }
}

function partial(p: Partial<ChampFormulaire>): Partial<ChampFormulaire> {
  return Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined))
}

/**
 * Un point sépare les niveaux d'un nom de champ (« adresse.rue ») : on n'en
 * garde aucun, pour qu'un libellé comme « N° AVS. » reste un seul champ.
 */
export function nomPropre(brut: string): string {
  return brut
    .replace(/[._…]+/g, ' ')
    .replace(/[:\s]+$/g, '')
    .replace(/^[\s:–—-]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 48)
}

/** Rend chaque nom unique (« Nom », « Nom 2 »…), groupes d'options à part. */
export function nomsUniques(champs: ChampFormulaire[], pris: Set<string> = new Set()): ChampFormulaire[] {
  const vus = new Set(pris)
  const groupes = new Set<string>()
  return champs.map((c) => {
    if (c.type === 'radio') {
      groupes.add(c.groupe)
      return c
    }
    const base = nomPropre(c.nom) || 'champ'
    let nom = base
    for (let n = 2; vus.has(nom.toLowerCase()) || groupes.has(nom); n++) nom = `${base} ${n}`
    vus.add(nom.toLowerCase())
    return nom === c.nom ? c : { ...c, nom }
  })
}

/* ------------------------------------------------------------------ */
/* Texte pour la police Helvetica du formulaire                         */
/* ------------------------------------------------------------------ */

const WIN_ANSI_EXTRA = new Set<number>([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030, 0x0160, 0x2039, 0x0152,
  0x017d, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, 0x02dc, 0x2122, 0x0161, 0x203a,
  0x0153, 0x017e, 0x0178,
])

/** Remplace ce que Helvetica (WinAnsi) ne sait pas écrire : pdf-lib échouerait sinon. */
export function texteHelvetica(s: string): string {
  let out = ''
  for (const ch of s) {
    const c = ch.codePointAt(0) ?? 0
    if (c === 0x0a || (c >= 0x20 && c <= 0x7e) || (c >= 0xa0 && c <= 0xff) || WIN_ANSI_EXTRA.has(c)) out += ch
    else if (c === 0x2009 || c === 0x202f) out += ' '
    else out += '?'
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Détection des zones à remplir                                        */
/* ------------------------------------------------------------------ */

interface Morceau {
  str: string
  /** Boîte en coordonnées d'affichage (échelle 1, origine en haut à gauche). */
  x: number
  y: number
  l: number
  h: number
  /** Ligne de base (ordonnée d'affichage). */
  base: number
  taille: number
}

interface Boite {
  x: number
  y: number
  l: number
  h: number
}

type Matrice = [number, number, number, number, number, number]

function multiplier(m: Matrice, n: Matrice): Matrice {
  return [
    m[0] * n[0] + m[2] * n[1],
    m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3],
    m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4],
    m[1] * n[4] + m[3] * n[5] + m[5],
  ]
}

function appliquer(m: Matrice, x: number, y: number): [number, number] {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]
}

/**
 * Chasse approximative d'un caractère (millièmes de cadratin, métriques
 * d'Helvetica) : pdf.js ne donne que la largeur d'un bloc de texte entier ;
 * pour situer « ______ » après « Nom : » dans le même bloc, compter les
 * caractères ne suffit pas (un point est deux fois plus étroit qu'un « m »).
 */
function chasse(ch: string): number {
  if (ch === '_' || /[0-9]/.test(ch)) return 556
  if (/[.,:;'!|]/.test(ch) || ch === ' ') return 278
  if (/[iljI]/.test(ch)) return 240
  if (/[ftr()[\]-]/.test(ch)) return 320
  if (/[mwMW…]/.test(ch)) return 860
  if (/[A-ZÀ-Þ]/.test(ch)) return 690
  return 540
}

function positionDans(str: string, debut: number, fin: number, x: number, l: number): [number, number] {
  let total = 0
  let avant = 0
  let dedans = 0
  for (let i = 0; i < str.length; i++) {
    const c = chasse(str[i])
    total += c
    if (i < debut) avant += c
    else if (i < fin) dedans += c
  }
  if (total <= 0) return [x, l]
  return [x + (l * avant) / total, (l * dedans) / total]
}

const RE_LIGNE = /_{4,}|\.{6,}|…{3,}/g
const RE_CASE = /[☐□▢❏❑◻⬜]|\[ ?\]/g
const RE_DATE = /date|naissance|geburt|datum|nascita|nacimiento|nascimento|born|birth|\bdob\b/i
const RE_SIGNATURE = /signature|unterschrift|firma|assinatura|visa\b|sign here|signer/i
const RE_LONG = /remarque|commentaire|observation|message|bemerkung|kommentar|nachricht|osservazion|commento|messaggio|comment|remark|notes?\b|observaci|coment|mensaje|observaç|comentári|mensagem|motif|motivation|description/i

/** Libellé le plus proche : à gauche sur la même ligne, sinon juste au-dessus. */
function libelle(morceaux: Morceau[], b: Boite, base: number, taille: number, cote: 'gauche' | 'droite' = 'gauche'): string {
  const memeLigne = morceaux.filter((m) => Math.abs(m.base - base) < Math.max(4, taille * 0.6) && m.str.trim())
  if (cote === 'droite') {
    const apres = memeLigne
      .filter((m) => m.x >= b.x + b.l - 2 && m.x - (b.x + b.l) < 40)
      .sort((a, c) => a.x - c.x)[0]
    if (apres) return nomPropre(apres.str.replace(RE_CASE, ''))
  }
  const avant = memeLigne
    .filter((m) => m.x + m.l <= b.x + 3 && b.x - (m.x + m.l) < 160)
    .sort((a, c) => c.x + c.l - (a.x + a.l))[0]
  if (avant) {
    const t = nomPropre(avant.str.replace(RE_LIGNE, ' ').split(/\s{3,}/).pop() ?? '')
    if (t) return t
  }
  const dessus = morceaux
    .filter((m) => m.str.trim() && m.base < b.y + 2 && b.y - m.base < taille * 2.2 && m.x < b.x + b.l && m.x + m.l > b.x - 20)
    .sort((a, c) => c.base - a.base)[0]
  return dessus ? nomPropre(dessus.str.replace(RE_LIGNE, ' ')) : ''
}

function recouvre(a: Boite, b: Boite, marge = 0): boolean {
  return a.x < b.x + b.l + marge && b.x < a.x + a.l + marge && a.y < b.y + b.h + marge && b.y < a.y + a.h + marge
}

/** Regroupe des coordonnées proches (traits d'une même frontière) en une valeur moyenne, triées. */
function grouperCoordonnees(valeurs: number[], tolerance = 3): number[] {
  const triees = [...valeurs].sort((a, b) => a - b)
  const groupes: number[] = []
  for (const v of triees) {
    if (groupes.length === 0 || v - groupes[groupes.length - 1] > tolerance) groupes.push(v)
    else groupes[groupes.length - 1] = (groupes[groupes.length - 1] + v) / 2
  }
  return groupes
}

/**
 * Grille d'un tableau dessiné avec des traits communs : ne retient que les
 * traits qui croisent au moins deux traits perpendiculaires (un simple
 * soulignement ou une ligne de signature, isolés, n'en croisent aucun) —
 * c'est ce croisement, et non la position sur la page, qui définit la grille.
 */
function grilleParTraits(horizontaux: Boite[], verticaux: Boite[]): { xs: number[]; ys: number[] } | null {
  const croise = (h: Boite, v: Boite, marge = 3) =>
    v.x >= h.x - marge && v.x <= h.x + h.l + marge && h.y >= v.y - marge && h.y <= v.y + v.h + marge
  const hOk = horizontaux.filter((h) => verticaux.filter((v) => croise(h, v)).length >= 2)
  const vOk = verticaux.filter((v) => horizontaux.filter((h) => croise(h, v)).length >= 2)
  if (hOk.length < 3 || vOk.length < 3) return null
  const ys = grouperCoordonnees(hOk.map((h) => h.y))
  const xs = grouperCoordonnees(vOk.map((v) => v.x))
  if (ys.length < 3 || xs.length < 3) return null
  return { xs, ys }
}

/**
 * Grille d'un tableau dessiné en rectangles adjacents, sans traits communs :
 * les frontières viennent des bords des rectangles, retenues seulement si
 * chaque case qu'elles délimitent correspond bien à l'un d'entre eux.
 */
function grilleParRectangles(rects: Boite[]): { xs: number[]; ys: number[] } | null {
  if (rects.length < 6) return null
  const xs = grouperCoordonnees(rects.flatMap((r) => [r.x, r.x + r.l]))
  const ys = grouperCoordonnees(rects.flatMap((r) => [r.y, r.y + r.h]))
  if (xs.length < 3 || ys.length < 3) return null
  for (let i = 0; i < ys.length - 1; i++) {
    for (let j = 0; j < xs.length - 1; j++) {
      const cx = (xs[j] + xs[j + 1]) / 2
      const cy = (ys[i] + ys[i + 1]) / 2
      if (!rects.some((r) => cx >= r.x - 3 && cx <= r.x + r.l + 3 && cy >= r.y - 3 && cy <= r.y + r.h + 3)) return null
    }
  }
  return { xs, ys }
}

/** Types de champ déduits du libellé. */
function typeDepuisLibelle(nom: string, h: number, defaut: TypeChamp): TypeChamp {
  if (RE_SIGNATURE.test(nom)) return 'signature'
  if (RE_DATE.test(nom)) return 'date'
  if (RE_LONG.test(nom) || h > 34) return 'zone'
  return defaut
}

/**
 * Propose des champs pour chaque page d'un PDF. Les champs rendus sont
 * relatifs à la page affichée ; aucun n'est posé sur une zone qui porte déjà
 * un champ de formulaire.
 */
export async function detecterChamps(
  bytes: Uint8Array,
  onProgress?: (page: number, total: number) => void,
): Promise<ChampFormulaire[]> {
  const pdfjs = await getPdfJs()
  const OPS = pdfjs.OPS as Record<string, number>
  const traces = new Set([OPS.stroke, OPS.closeStroke, OPS.fillStroke, OPS.eoFillStroke, OPS.closeFillStroke, OPS.closeEOFillStroke])
  const remplis = new Set([OPS.fill, OPS.eoFill])
  const doc = await openPdfJsDoc(bytes.slice())
  const sortie: ChampFormulaire[] = []
  try {
    for (let p = 1; p <= doc.numPages; p++) {
      onProgress?.(p, doc.numPages)
      const page = await doc.getPage(p)
      const vp = page.getViewport({ scale: 1 })
      const W = vp.width
      const H = vp.height
      const versAffichage = (x: number, y: number) => vp.convertToViewportPoint(x, y) as [number, number]
      const boiteAffichage = (x1: number, y1: number, x2: number, y2: number): Boite => {
        const [ax, ay] = versAffichage(x1, y1)
        const [bx, by] = versAffichage(x2, y2)
        return { x: Math.min(ax, bx), y: Math.min(ay, by), l: Math.abs(bx - ax), h: Math.abs(by - ay) }
      }

      // Champs déjà présents : on ne pose rien par-dessus.
      const existants: Boite[] = []
      for (const a of await page.getAnnotations()) {
        if (a.subtype === 'Widget' && Array.isArray(a.rect)) existants.push(boiteAffichage(a.rect[0], a.rect[1], a.rect[2], a.rect[3]))
      }

      // Texte de la page, en coordonnées d'affichage.
      const contenu = await page.getTextContent()
      const morceaux: Morceau[] = []
      for (const it of contenu.items as { str: string; transform: number[]; width: number; height: number }[]) {
        if (!it.str) continue
        const [a, b, c, d, e, f] = it.transform
        const taille = Math.hypot(c, d) || Math.hypot(a, b) || 10
        const [x0, yb] = versAffichage(e, f)
        const [x1] = versAffichage(e + it.width, f)
        morceaux.push({
          str: it.str,
          x: Math.min(x0, x1),
          y: yb - taille * 0.85,
          l: Math.abs(x1 - x0),
          h: taille * 1.05,
          base: yb,
          taille,
        })
      }

      const candidats: { b: Boite; type: TypeChamp; nom: string }[] = []
      const ajouter = (b: Boite, type: TypeChamp, nom: string) => {
        if (b.l < 6 || b.h < 6) return
        // Une signature se trace au-dessus du trait : il lui faut de la hauteur.
        if (type === 'signature' && b.h < 30) b = { ...b, y: b.y - (30 - b.h), h: 30 }
        if (existants.some((e) => recouvre(e, b, 1))) return
        if (candidats.some((c) => recouvre(c.b, b, -2))) return
        candidats.push({ b, type, nom })
      }

      // 1. Soulignés et points tapés : « Nom : ______ ».
      for (const m of morceaux) {
        for (const r of m.str.matchAll(RE_LIGNE)) {
          const debut = r.index ?? 0
          const [x, l] = positionDans(m.str, debut, debut + r[0].length, m.x, m.l)
          const h = Math.max(14, m.taille * 1.45)
          const b = { x, y: m.base - h + m.taille * 0.18, l, h }
          const avant = nomPropre(m.str.slice(0, debut).split(/_{4,}|\.{6,}|…{3,}/).pop() ?? '')
          const nom = avant || libelle(morceaux, b, m.base, m.taille)
          ajouter(b, typeDepuisLibelle(nom, h, 'texte'), nom)
        }
        for (const r of m.str.matchAll(RE_CASE)) {
          const debut = r.index ?? 0
          const [x] = positionDans(m.str, debut, debut + r[0].length, m.x, m.l)
          const cote = Math.max(9, m.taille * 0.85)
          const b = { x, y: m.base - cote * 0.82, l: cote, h: cote }
          const suite = nomPropre(m.str.slice(debut + r[0].length).replace(RE_CASE, ' '))
          ajouter(b, 'case', suite || libelle(morceaux, b, m.base, m.taille, 'droite'))
        }
      }

      // 2. Tracés : traits horizontaux, petites cases, cadres vides.
      const ops = await page.getOperatorList()
      const pile: Matrice[] = []
      let ctm: Matrice = [1, 0, 0, 1, 0, 0]
      const horizontaux: Boite[] = []
      const verticaux: Boite[] = []
      const cases: Boite[] = []
      const cadres: Boite[] = []
      // Rectangles de taille compatible avec une cellule de tableau : sert à
      // reconnaître une grille dessinée en cases adjacentes plutôt qu'avec des
      // traits communs (voir grilleParRectangles).
      const rectangles: Boite[] = []
      for (let i = 0; i < ops.fnArray.length; i++) {
        const fn = ops.fnArray[i]
        const args = ops.argsArray[i]
        if (fn === OPS.save) pile.push(ctm)
        else if (fn === OPS.restore) ctm = pile.pop() ?? [1, 0, 0, 1, 0, 0]
        else if (fn === OPS.transform) ctm = multiplier(ctm, args as Matrice)
        else if (fn === OPS.constructPath) {
          const peinture = args?.[0] as number
          const minMax = args?.[2] as ArrayLike<number> | null
          if (!minMax || minMax.length < 4 || !Number.isFinite(minMax[0])) continue
          const coins = [
            appliquer(ctm, minMax[0], minMax[1]),
            appliquer(ctm, minMax[2], minMax[3]),
          ]
          const b = boiteAffichage(coins[0][0], coins[0][1], coins[1][0], coins[1][1])
          const trace = traces.has(peinture)
          const rempli = remplis.has(peinture)
          if (!trace && !rempli) continue
          if (b.h <= 2.2 && b.l >= 36) horizontaux.push(b)
          else if (b.l <= 2.2 && b.h >= 8) verticaux.push(b)
          else if (trace && b.l >= 6 && b.l <= 22 && Math.abs(b.l - b.h) <= 3) cases.push(b)
          else if (trace && b.l >= 50 && b.h >= 12 && b.h <= H * 0.5 && b.l <= W * 0.95) cadres.push(b)
          if (trace && b.l >= 15 && b.h >= 10 && b.l <= W * 0.6 && b.h <= H * 0.25) rectangles.push(b)
        }
      }

      const texteDans = (b: Boite) => morceaux.some((m) => m.str.trim() && recouvre(m, b, -1))
      const tailleVoisine = (y: number) =>
        morceaux.filter((m) => Math.abs(m.base - y) < 30).reduce((t, m) => Math.max(t, m.taille), 0) || 11

      // 3. Tableau : un champ texte par cellule vide d'une grille (traits
      // croisés ou rectangles adjacents). La première ligne est l'en-tête et
      // n'en reçoit jamais ; la première colonne, si le tableau en a
      // plusieurs, porte les libellés de ligne et en est écartée de la même
      // façon dès qu'elle contient du texte.
      const grille = grilleParTraits(horizontaux, verticaux) ?? grilleParRectangles(rectangles)
      if (grille) {
        const { xs, ys } = grille
        const texteZone = (x0: number, x1: number, y0: number, y1: number) =>
          nomPropre(
            morceaux
              .filter((m) => m.str.trim() && m.x + m.l > x0 + 1 && m.x < x1 - 1 && m.base > y0 && m.base < y1 + 4)
              .sort((a, b) => a.x - b.x)
              .map((m) => m.str.trim())
              .join(' '),
          )
        const nCols = xs.length - 1
        const nRows = ys.length - 1
        const avecColonneLibelles = nCols >= 2
        const premiereColonne = avecColonneLibelles ? 1 : 0
        for (let r = 1; r < nRows; r++) {
          for (let c = premiereColonne; c < nCols; c++) {
            const b = { x: xs[c] + 1, y: ys[r] + 1, l: xs[c + 1] - xs[c] - 2, h: ys[r + 1] - ys[r] - 2 }
            if (texteDans(b)) continue
            const entete = texteZone(xs[c], xs[c + 1], ys[0], ys[1])
            const libelleLigne = avecColonneLibelles ? texteZone(xs[0], xs[1], ys[r], ys[r + 1]) : ''
            const nom =
              entete && libelleLigne
                ? `${entete} – ${libelleLigne}`
                : entete || libelleLigne || `Ligne ${r} – Colonne ${c - premiereColonne + 1}`
            ajouter(b, 'texte', nom)
          }
        }
        // Écarte de la détection générique (cadres vides) tout ce qui retombe
        // dans la grille : l'en-tête et le coin haut-gauche, jamais visités
        // ci-dessus faute d'être des cellules de données, ne doivent pas être
        // repris comme un simple cadre vide isolé.
        const boiteGrille = { x: xs[0], y: ys[0], l: xs[nCols] - xs[0], h: ys[nRows] - ys[0] }
        for (let i = cadres.length - 1; i >= 0; i--) {
          if (recouvre(cadres[i], boiteGrille, -2)) cadres.splice(i, 1)
        }
      }

      for (const trait of horizontaux) {
        // Filets de tableau (extrémités sur un trait vertical), filets pleine
        // largeur et traits de soulignement (texte juste au-dessus) : écartés.
        if (trait.l > W * 0.7) continue
        const surGrille = verticaux.some(
          (v) => v.y <= trait.y + 2 && v.y + v.h >= trait.y - 2 && (Math.abs(v.x - trait.x) < 3 || Math.abs(v.x - (trait.x + trait.l)) < 3),
        )
        if (surGrille) continue
        const taille = tailleVoisine(trait.y)
        const h = Math.max(14, taille * 1.45)
        const b = { x: trait.x, y: trait.y - h + 1, l: trait.l, h: h - 1.5 }
        if (texteDans({ ...b, y: b.y + 2, h: b.h - 3 })) continue
        const nom = libelle(morceaux, b, trait.y - 2, taille)
        ajouter(b, typeDepuisLibelle(nom, h, 'texte'), nom)
      }
      for (const c of cases) {
        if (texteDans({ x: c.x + 1, y: c.y + 1, l: c.l - 2, h: c.h - 2 })) continue
        const taille = tailleVoisine(c.y + c.h)
        ajouter(c, 'case', libelle(morceaux, c, c.y + c.h - 1, taille, 'droite'))
      }
      for (const c of cadres) {
        if (texteDans({ x: c.x + 1, y: c.y + 1, l: c.l - 2, h: c.h - 2 })) continue
        // Cadre qui en contient d'autres (bordure de page, grand encadré) : écarté.
        if (cadres.some((d) => d !== c && d.x > c.x && d.y > c.y && d.x + d.l < c.x + c.l && d.y + d.h < c.y + c.h)) continue
        const taille = tailleVoisine(c.y)
        const b = { x: c.x + 1, y: c.y + 1, l: c.l - 2, h: c.h - 2 }
        const nom = libelle(morceaux, b, c.y + Math.min(c.h, taille * 1.4), taille)
        ajouter(b, typeDepuisLibelle(nom, c.h, c.h > 34 ? 'zone' : 'texte'), nom)
      }

      // Ordre de lecture : de haut en bas, puis de gauche à droite.
      candidats.sort((a, b) => (Math.abs(a.b.y - b.b.y) < 6 ? a.b.x - b.b.x : a.b.y - b.b.y))
      for (const c of candidats) {
        sortie.push(
          champParDefaut(c.type, {
            page: p - 1,
            x: c.b.x / W,
            y: c.b.y / H,
            l: c.b.l / W,
            h: c.b.h / H,
            nom: c.nom,
          }),
        )
      }
    }
  } finally {
    await closePdfJsDoc(doc)
  }
  return sortie
}

/** Noms des champs déjà présents dans un PDF (ils ne doivent pas être réutilisés). */
export async function nomsExistants(bytes: Uint8Array): Promise<string[]> {
  const { PDFDocument } = await chargerPdfLib()
  try {
    const doc = await PDFDocument.load(bytes.slice(), { updateMetadata: false })
    return doc.getForm().getFields().map((f) => f.getName())
  } catch {
    return []
  }
}

/* ------------------------------------------------------------------ */
/* Écriture                                                             */
/* ------------------------------------------------------------------ */

export async function pageBlanche(format: 'a4' | 'letter' = 'a4'): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const doc = await PDFDocument.create()
  doc.addPage(format === 'letter' ? [612, 792] : [595.28, 841.89])
  doc.setProducer('VellumPDF')
  return doc.save()
}

const COULEURS: Record<Apparence, { bord?: [number, number, number]; fond?: [number, number, number] }> = {
  cadre: { bord: [0.35, 0.38, 0.45], fond: [1, 1, 1] },
  fond: { fond: [0.9, 0.93, 1] },
  invisible: {},
}

const ALIGN = { gauche: 0, centre: 1, droite: 2 } as const

/** Mot écrit dans la case d'une signature vide, dans la langue de la page. */
export interface OptionsEcriture {
  apparence: Apparence
  mentionSignature: string
  /** Progression d'un téléchargement de police chinoise, japonaise ou coréenne (10 à 18 Mo). */
  onPolice?: (variante: VarianteCjk, recus: number, total: number) => void
}

/**
 * Écrit les champs dans le PDF et renvoie ses octets, plus le nombre de
 * caractères remplacés par « ? » (aucune police chargée ne les dessine — voir
 * `messageCaracteresRemplaces` de filigrane.ts). Les positions relatives sont
 * ramenées dans l'espace de la page par pdf.js (rotation et boîte de
 * recadrage comprises), les champs créés par pdf-lib.
 */
export async function ecrireFormulaire(
  bytes: Uint8Array,
  champs: ChampFormulaire[],
  options: OptionsEcriture,
): Promise<{ octets: Uint8Array; remplaces: number }> {
  const lib = await chargerPdfLib()
  const { PDFDocument, PDFName, PDFHexString, PDFString, PDFNumber, StandardFonts, TextAlignment, degrees, rgb } = lib
  const doc: PDFDocument = await PDFDocument.load(bytes.slice())
  const form = doc.getForm()

  // Une police pour tout le formulaire : Helvetica, sauf si une valeur par
  // défaut, une option de liste, un libellé de bouton ou la mention de
  // signature dépasse WinAnsi (polonais, grec, russe, arabe, hébreu,
  // chinois, japonais, coréen…) — pdf-lib n'accepte qu'une police par
  // apparence de champ (voir `preparerPoliceFormulaire` de filigrane.ts), qui
  // fournit alors une police de remplacement pour tous les champs à la fois.
  const textesDessines = champs
    .flatMap((c) => [c.valeurDefaut, ...c.options, c.type === 'bouton' ? c.libelleBouton || c.nom : c.libelleBouton])
    .concat(options.mentionSignature)
  const moteurTexte = await preparerPoliceFormulaire(doc, textesDessines, { onPolice: options.onPolice })
  let remplaces = 0
  const assainirDessin = (s: string): string => {
    const r = moteurTexte.assainir(s)
    remplaces += r.remplaces
    return r.texte
  }
  const police: PDFFont = moteurTexte.policeAlternative ?? (await doc.embedFont(StandardFonts.Helvetica))
  const pages = doc.getPages()

  // Géométrie des pages vue par pdf.js : même repère que l'aperçu.
  const pdfjsDoc = await openPdfJsDoc(bytes.slice())
  const geo = new Map<number, { rect: (c: ChampFormulaire) => [number, number, number, number]; rotation: number }>()
  try {
    for (const i of new Set(champs.map((c) => c.page))) {
      const page = await pdfjsDoc.getPage(i + 1)
      const vp = page.getViewport({ scale: 1 })
      geo.set(i, {
        rotation: ((page.rotate as number) % 360 + 360) % 360,
        rect: (c) => {
          const [x1, y1] = vp.convertToPdfPoint(c.x * vp.width, c.y * vp.height) as [number, number]
          const [x2, y2] = vp.convertToPdfPoint((c.x + c.l) * vp.width, (c.y + c.h) * vp.height) as [number, number]
          return [Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)]
        },
      })
    }
  } finally {
    await closePdfJsDoc(pdfjsDoc)
  }

  const teinte = COULEURS[options.apparence]
  const apparence = (rotation: number, [x, y, width, height]: [number, number, number, number]) => ({
    x,
    y,
    width,
    height,
    font: police,
    textColor: rgb(0.05, 0.08, 0.15),
    ...(teinte.bord ? { borderColor: rgb(...teinte.bord), borderWidth: 0.8 } : { borderWidth: 0 }),
    ...(teinte.fond ? { backgroundColor: rgb(...teinte.fond) } : {}),
    ...(rotation ? { rotate: degrees(rotation) } : {}),
  })

  // Un bouton garde toujours un fond et un cadre, quelle que soit l'apparence
  // choisie pour les autres champs : contrairement à un champ de saisie, il
  // n'a pas d'équivalent déjà imprimé sur le papier — le rendre invisible le
  // rendrait aussi imperceptible.
  const apparenceBouton = (rotation: number, [x, y, width, height]: [number, number, number, number]) => ({
    x,
    y,
    width,
    height,
    font: police,
    textColor: rgb(0.05, 0.08, 0.15),
    backgroundColor: rgb(0.9, 0.93, 1),
    borderColor: rgb(0.35, 0.38, 0.45),
    borderWidth: 0.8,
    ...(rotation ? { rotate: degrees(rotation) } : {}),
  })

  const infobulle = (dict: PDFDict, texte: string) => {
    if (texte.trim()) dict.set(PDFName.of('TU'), PDFHexString.fromText(texte.trim()))
  }

  // Ordre de tabulation : lecture de la page, ligne par ligne.
  const tries = [...champs].sort((a, b) =>
    a.page !== b.page ? a.page - b.page : Math.abs(a.y - b.y) < 0.006 ? a.x - b.x : a.y - b.y,
  )
  const groupes = new Map<string, ReturnType<typeof form.createRadioGroup>>()

  for (const c of tries) {
    const page = pages[c.page]
    const g = geo.get(c.page)
    if (!page || !g) continue
    const rect = g.rect(c)
    const opts = c.type === 'bouton' ? apparenceBouton(g.rotation, rect) : apparence(g.rotation, rect)
    const nom = texteHelvetica(c.nom).replace(/\./g, ' ').trim() || 'champ'

    if (c.type === 'texte' || c.type === 'zone' || c.type === 'date') {
      const tf = form.createTextField(nom)
      if (c.type === 'zone') tf.enableMultiline()
      if (c.longueurMax > 0) tf.setMaxLength(c.longueurMax)
      if (c.peigne && c.longueurMax > 0 && c.type !== 'zone') tf.enableCombing()
      tf.setAlignment([TextAlignment.Left, TextAlignment.Center, TextAlignment.Right][ALIGN[c.alignement]])
      if (c.valeurDefaut) tf.setText(assainirDessin(c.valeurDefaut).slice(0, c.longueurMax > 0 ? c.longueurMax : undefined))
      if (c.obligatoire) tf.enableRequired()
      tf.addToPage(page, opts)
      tf.setFontSize(c.taillePolice > 0 ? c.taillePolice : 0)
      infobulle(tf.acroField.dict, c.infobulle)
      if (c.type === 'date') {
        // Contrôle et mise en forme de la date à la saisie, dans les lecteurs
        // qui exécutent les scripts de formulaire (Acrobat, Foxit…).
        const ctx = doc.context
        tf.acroField.dict.set(
          PDFName.of('AA'),
          ctx.obj({
            K: ctx.obj({ S: 'JavaScript', JS: PDFString.of(`AFDate_KeystrokeEx("${c.formatDate}");`) }),
            F: ctx.obj({ S: 'JavaScript', JS: PDFString.of(`AFDate_FormatEx("${c.formatDate}");`) }),
          }),
        )
      }
    } else if (c.type === 'case') {
      const cb = form.createCheckBox(nom)
      cb.addToPage(page, opts)
      if (c.cochee) cb.check()
      if (c.obligatoire) cb.enableRequired()
      infobulle(cb.acroField.dict, c.infobulle)
    } else if (c.type === 'radio') {
      const nomGroupe = texteHelvetica(c.groupe).replace(/\./g, ' ').trim() || 'choix'
      let rg = groupes.get(nomGroupe)
      if (!rg) {
        rg = form.createRadioGroup(nomGroupe)
        groupes.set(nomGroupe, rg)
        if (c.obligatoire) rg.enableRequired()
        infobulle(rg.acroField.dict, c.infobulle)
      }
      rg.addOptionToPage(nom, page, opts)
      if (c.cochee) rg.select(nom)
    } else if (c.type === 'liste') {
      const dd = form.createDropdown(nom)
      const choix = c.options.map((o) => assainirDessin(o.trim())).filter(Boolean)
      if (choix.length > 0) dd.addOptions([...new Set(choix)])
      if (c.saisieLibre) dd.enableEditing()
      const defaut = assainirDessin(c.valeurDefaut.trim())
      if (defaut && (choix.includes(defaut) || c.saisieLibre)) dd.select(defaut, c.saisieLibre)
      if (c.obligatoire) dd.enableRequired()
      dd.addToPage(page, opts)
      dd.setFontSize(c.taillePolice > 0 ? c.taillePolice : 0)
      infobulle(dd.acroField.dict, c.infobulle)
    } else if (c.type === 'multiliste') {
      // Liste à choix multiples : toutes les options restent visibles (pas de
      // menu déroulant), et plusieurs peuvent être sélectionnées à la fois.
      const ol = form.createOptionList(nom)
      const choix = c.options.map((o) => assainirDessin(o.trim())).filter(Boolean)
      if (choix.length > 0) ol.setOptions([...new Set(choix)])
      ol.enableMultiselect()
      if (c.obligatoire) ol.enableRequired()
      ol.addToPage(page, opts)
      ol.setFontSize(c.taillePolice > 0 ? c.taillePolice : 0)
      infobulle(ol.acroField.dict, c.infobulle)
    } else if (c.type === 'signature') {
      // pdf-lib ne crée pas de champ de signature : il est écrit à la main,
      // vide, avec une apparence qui le rend visible avant signature.
      const ctx = doc.context
      const [x, y, l, h] = rect
      const mention = assainirDessin(options.mentionSignature).replace(/[()\\]/g, '')
      const fond = teinte.fond ?? [0.96, 0.97, 1]
      const tailleMention = Math.max(6, Math.min(9, h * 0.35))
      const flux = [
        'q',
        `${fond.join(' ')} rg 0 0 ${l.toFixed(2)} ${h.toFixed(2)} re f`,
        `0.35 0.38 0.45 RG 0.8 w 0.4 0.4 ${(l - 0.8).toFixed(2)} ${(h - 0.8).toFixed(2)} re S`,
        `BT /Helv ${tailleMention.toFixed(1)} Tf 0.35 0.38 0.45 rg 4 ${(h * 0.12 + 2).toFixed(2)} Td (${mention}) Tj ET`,
        'Q',
      ].join('\n')
      const ap = ctx.register(
        ctx.stream(flux, {
          Type: 'XObject',
          Subtype: 'Form',
          BBox: [0, 0, l, h],
          Resources: ctx.obj({ Font: ctx.obj({ Helv: police.ref }) }),
        }),
      )
      const widget = ctx.obj({
        Type: 'Annot',
        Subtype: 'Widget',
        FT: 'Sig',
        T: PDFHexString.fromText(nom),
        Rect: [x, y, x + l, y + h],
        F: 4,
        P: page.ref,
        AP: ctx.obj({ N: ap }),
      })
      if (c.obligatoire) widget.set(PDFName.of('Ff'), PDFNumber.of(2))
      infobulle(widget, c.infobulle)
      const ref = ctx.register(widget)
      page.node.addAnnot(ref)
      form.acroForm.addField(ref)
    } else if (c.type === 'bouton') {
      // form.createButton() pose déjà le drapeau Pushbutton (Ff) et dessine un
      // fond, un cadre et un texte centré — inutile d'écrire l'apparence à la
      // main comme pour la signature. Reste à attacher l'action (/A) sur le
      // widget qui vient d'être créé.
      const bouton = form.createButton(nom)
      bouton.addToPage(assainirDessin(c.libelleBouton || c.nom), page, opts)
      bouton.setFontSize(c.taillePolice > 0 ? c.taillePolice : 0)
      infobulle(bouton.acroField.dict, c.infobulle)
      const widget = bouton.acroField.getWidgets().at(-1)
      if (widget) {
        const ctx = doc.context
        if (c.actionBouton === 'imprimer') {
          // Action Named /Print : absente du jeu d'actions nommées de la norme
          // ISO 32000 (qui ne définit que la navigation entre pages) — un
          // script JavaScript this.print() est la voie documentée et déjà
          // utilisée dans ce fichier pour la mise en forme des dates.
          widget.dict.set(PDFName.of('A'), ctx.obj({ S: 'JavaScript', JS: PDFString.of('this.print();') }))
        } else if (c.actionBouton === 'effacer') {
          // ResetForm sans /Fields : remet tous les champs du document à leur
          // valeur par défaut.
          widget.dict.set(PDFName.of('A'), ctx.obj({ S: 'ResetForm' }))
        } else if (c.actionBouton === 'envoyer') {
          const destinataire = texteHelvetica(c.emailBouton).replace(/[()\\]/g, '').replace(/^mailto:/i, '').trim()
          if (destinataire) {
            // Format PDF plutôt que FDF : FDF est fait pour un script serveur,
            // pas pour un destinataire humain, qui n'a pas forcément le PDF
            // d'origine pour la réappliquer. Avec le drapeau SubmitPDF (bit 9,
            // valeur 256), le lecteur joint le formulaire rempli en entier,
            // lisible par n'importe quel lecteur PDF — pas seulement Acrobat.
            widget.dict.set(
              PDFName.of('A'),
              ctx.obj({ S: 'SubmitForm', F: PDFString.of(`mailto:${destinataire}`), Flags: 256 }),
            )
          }
        }
      }
    }
  }

  // Tabulation dans l'ordre des lignes, sur chaque page qui porte un champ.
  for (const i of new Set(champs.map((c) => c.page))) pages[i]?.node.set(PDFName.of('Tabs'), PDFName.of('R'))
  // `setFontSize`/`enableRequired`… (au-dessus) remarquent chaque champ comme
  // « sale » après son `addToPage` : sans ce redessin explicite avec la même
  // police, `PDFDocument.save()` régénérerait leur apparence avec Helvetica
  // (sa police par défaut) et échouerait sur tout texte hors WinAnsi — un
  // bug déjà présent avant ce chantier, mais invisible tant que `police`
  // valait toujours Helvetica.
  form.updateFieldAppearances(police)
  doc.setProducer('VellumPDF')
  return { octets: await doc.save({ useObjectStreams: false }), remplaces }
}
