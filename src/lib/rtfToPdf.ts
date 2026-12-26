/**
 * RTF → PDF.
 *
 * Analyseur RTF maison : le format est un texte 7 bits (groupes `{ }`, mots
 * de contrôle `\mot123`, symboles `\~`, `\'hh` pour un octet hors ASCII dans
 * l'encodage déclaré par le document) qu'on interprète en un seul passage,
 * en accumulant une pile de mise en forme (caractère + paragraphe) restaurée
 * à chaque fermeture de groupe — exactement le mécanisme RTF lui-même.
 *
 * Le résultat est composé avec le moteur partagé des documents bureautiques
 * (lib/officeToPdf.ts) : paragraphes, fragments, tableaux. Comme pour le
 * Markdown, rien n'est téléchargé — les images sont celles que le fichier
 * RTF porte lui-même, encodées en hexadécimal dans un groupe `\pict`.
 */
import type { PDFDocument } from 'pdf-lib'
import {
  NOIR,
  familleDePolice,
  morceauTexte,
  paragrapheVide,
  rendreParagraphe,
  rendreTableau,
  typeImage,
} from './officeToPdf'
import type {
  Alignement,
  Cadre,
  CelluleDocx,
  Collecte,
  Contexte,
  Couleur,
  Famille,
  Fragment,
  MiseEnPageTexte,
  Morceau,
  Paragraphe,
  Polices,
  RgbFn,
} from './officeToPdf'

/** Identique à `ArgsTexte` de markdownToPdf.ts (voir le rapport du lot). */
export interface ArgsTexte {
  doc: PDFDocument
  pol: Polices
  rgb: RgbFn
  avert: Set<string>
  collecte: Collecte
  miseEnPage: MiseEnPageTexte
  ressources?: Map<string, Uint8Array>
  onProgress?: (fraction: number, label?: string) => void
}

/* ------------------------------------------------------------------ */
/* Page (mêmes formats que markdownToPdf.ts, dupliqués à dessein)       */
/* ------------------------------------------------------------------ */

const A4: [number, number] = [595.28, 841.89]
const FORMATS: Record<MiseEnPageTexte['format'], [number, number]> = {
  a4: A4,
  letter: [612, 792],
  a5: [419.53, 595.28],
}
const MARGES: Record<MiseEnPageTexte['marges'], number> = {
  etroites: 36,
  normales: 56.7,
  larges: 72,
}

function cadreDe(m: MiseEnPageTexte): Cadre {
  let [largeur, hauteur] = FORMATS[m.format] ?? FORMATS.a4
  if (m.orientation === 'paysage') [largeur, hauteur] = [hauteur, largeur]
  const marge = MARGES[m.marges] ?? MARGES.normales
  return { largeur, hauteur, margeG: marge, margeD: marge, margeH: marge, margeB: m.numeros ? Math.max(marge, 44) : marge }
}

/** Twips (1/20 de point) → points : unité de toutes les longueurs RTF. */
const TWIP = 20

/* ------------------------------------------------------------------ */
/* Décodage des octets `\'hh` selon la page de code déclarée            */
/* ------------------------------------------------------------------ */

/**
 * Windows-1252, plage 0x80-0x9F (au-delà, cp1252 coïncide avec Latin-1).
 * Même jeu de points de code que `WIN_ANSI_EXTRA` d'officeToPdf.ts, dans le
 * sens inverse : ici on part de l'octet du fichier pour retrouver le
 * caractère, là-bas on part du caractère pour savoir s'il tient en WinAnsi.
 */
const CP1252_80_9F: Record<number, string> = {
  0x80: '€', 0x82: '‚', 0x83: 'ƒ', 0x84: '„', 0x85: '…',
  0x86: '†', 0x87: '‡', 0x88: 'ˆ', 0x89: '‰', 0x8a: 'Š',
  0x8b: '‹', 0x8c: 'Œ', 0x8e: 'Ž', 0x91: '‘', 0x92: '’',
  0x93: '“', 0x94: '”', 0x95: '•', 0x96: '–', 0x97: '—',
  0x98: '˜', 0x99: '™', 0x9a: 'š', 0x9b: '›', 0x9c: 'œ',
  0x9e: 'ž', 0x9f: 'Ÿ',
}

/** Octet `\'hh` → caractère, selon la page de code du document (\ansicpg). */
function decoderOctetRtf(octet: number, cp: number, avert: Set<string>): string {
  if (cp === 1252 || cp === 0) {
    if (octet < 0x80) return String.fromCharCode(octet)
    return CP1252_80_9F[octet] ?? String.fromCharCode(octet)
  }
  // Page de code non couverte : repli Latin-1 direct, avec avertissement.
  avert.add('rtf.codepage-inconnu')
  return String.fromCharCode(octet)
}

/**
 * Jeu de caractères d'une police RTF (\fcharsetN) → page de code Windows.
 * 0 (ANSI) et 2 (symboles) restent en 1252 ; 1 (« par défaut ») et tout
 * jeu inconnu prennent la page de code du document (\ansicpg).
 */
const PAGE_DE_CODE_CHARSET: Record<number, number> = {
  0: 1252, 2: 1252, 128: 932, 129: 949, 134: 936, 136: 950, 161: 1253, 162: 1254,
  163: 1258, 177: 1255, 178: 1256, 186: 1257, 204: 1251, 222: 874, 238: 1250,
}

/** Page de code Windows → nom d'encodage de `TextDecoder`. */
function nomEncodage(cp: number): string | null {
  if (cp >= 1250 && cp <= 1258) return `windows-${cp}`
  const noms: Record<number, string> = { 874: 'windows-874', 932: 'shift_jis', 936: 'gbk', 949: 'euc-kr', 950: 'big5' }
  return noms[cp] ?? null
}

/**
 * Octets hexadécimaux consécutifs → texte, dans la page de code `cp`. Le
 * chinois, le japonais et le coréen codent un caractère sur deux octets :
 * les octets d'une même suite sont décodés ensemble.
 */
export function decoderOctetsRtf(octets: number[], cp: number, avert?: Set<string>): string {
  if (cp === 1252 || cp === 0) return octets.map((o) => decoderOctetRtf(o, 1252, new Set())).join('')
  const nom = nomEncodage(cp)
  if (nom) {
    try {
      return new TextDecoder(nom).decode(new Uint8Array(octets))
    } catch {
      // Encodage que ce navigateur ne connaît pas : repli plus bas.
    }
  }
  avert?.add('rtf.codepage-inconnu')
  return String.fromCharCode(...octets)
}

/**
 * Page de code du texte courant : celle de la police associée (\af) dans un
 * passage de droite à gauche (\rtlch) ou asiatique (\dbch), sinon celle de
 * la police (\f), sinon celle du document (\ansicpg). C'est ainsi que Word
 * écrit l'arabe (police \fcharset178) ou le chinois (\fcharset134) sans \uN.
 */
function pageDeCode(charsets: Map<number, number>, ansicpg: number, policeDefaut: number | undefined, etat: EtatPolice): number {
  const cp = (police: number | undefined) => {
    const charset = police !== undefined ? charsets.get(police) : undefined
    return (charset !== undefined ? PAGE_DE_CODE_CHARSET[charset] : undefined) ?? ansicpg
  }
  const principale = cp(etat.police ?? policeDefaut)
  if (etat.policeAssociee === undefined) return principale
  const associee = cp(etat.policeAssociee)
  // Word écrit « \rtlch … \ltrch » et « \dbch … \loch » comme un préambule
  // qui déclare une police par sorte de texte : le dernier drapeau ne dit
  // pas la nature des octets qui suivent. La police associée s'applique donc
  // à un passage asiatique déclaré (\dbch), ou, pour l'arabe et l'hébreu, à
  // tout passage d'un paragraphe de droite à gauche (\rtlpar).
  if (etat.dbch && (associee === 932 || associee === 936 || associee === 949 || associee === 950)) return associee
  if ((etat.rtlch || etat.rtlpar) && (associee === 1255 || associee === 1256)) return associee
  return principale
}

/** Ce que la page de code du texte courant demande de suivre, groupe par groupe. */
interface EtatPolice {
  police?: number
  policeAssociee?: number
  rtlch: boolean
  dbch: boolean
  /** Paragraphe de droite à gauche (\rtlpar), jusqu'au prochain \pard ou \ltrpar. */
  rtlpar?: boolean
}

const BARRE = String.fromCharCode(92)

/** Destinations dont le texte n'est jamais visible, pour `texteVisibleRtf`. */
const DESTINATIONS_CACHEES = new Set([
  'fonttbl', 'colortbl', 'stylesheet', 'info', 'pict', 'listtable', 'listoverridetable', 'revtbl',
  'rsidtbl', 'latentstyles', 'themedata', 'colorschememapping', 'datastore', 'generator', 'xmlnstbl',
  'fldinst', 'objdata', 'shpinst', 'nonshppict', 'header', 'footer', 'headerl', 'headerr', 'headerf',
  'footerl', 'footerr', 'footerf', 'footnote', 'annotation', 'template', 'docvar', 'panose', 'falt',
])

/**
 * Texte visible d'un RTF, décodé comme le fera la conversion (\uN, octets
 * dans la page de code de leur police) : sert à décider, avant le rendu,
 * quelles polices charger. Les noms de police de la table (« SimSun » que
 * Word y inscrit, en octets chinois, dans presque tout RTF) n'en font pas
 * partie : ils déclencheraient à tort le téléchargement d'une police chinoise.
 */
export function texteVisibleRtf(source: string): string {
  type Groupe = EtatPolice & { cache: boolean; uc: number; aSauter: number; dest: string; ignorable: boolean }
  const pile: Groupe[] = [{ rtlch: false, dbch: false, cache: false, uc: 1, aSauter: 0, dest: '', ignorable: false }]
  const charsets = new Map<number, number>()
  let ansicpg = 1252
  let policeDefaut: number | undefined
  let indexTable: number | null = null
  let sortie = ''
  let octets: number[] = []
  let etatOctets: Groupe | null = null
  const vider = () => {
    if (octets.length && etatOctets && !etatOctets.cache) sortie += decoderOctetsRtf(octets, pageDeCode(charsets, ansicpg, policeDefaut, etatOctets))
    octets = []
    etatOctets = null
  }
  const n = source.length
  let i = 0
  while (i < n) {
    const g = pile[pile.length - 1]
    const c = source[i]
    if (c === '{') {
      vider()
      pile.push({ ...g, ignorable: false, aSauter: 0 })
      i++
      continue
    }
    if (c === '}') {
      vider()
      if (pile.length > 1) pile.pop()
      i++
      continue
    }
    if (c !== BARRE) {
      vider()
      if (c !== '\r' && c !== '\n') {
        if (g.aSauter > 0) g.aSauter--
        else if (!g.cache) sortie += c
      }
      i++
      continue
    }
    const d = source[i + 1] ?? ''
    if (d === "'") {
      const octet = Number.parseInt(source.slice(i + 2, i + 4), 16)
      i += 4
      if (!Number.isFinite(octet)) continue
      if (g.aSauter > 0) {
        g.aSauter--
        continue
      }
      if (octets.length && etatOctets !== g) vider()
      octets.push(octet)
      etatOctets = g
      continue
    }
    vider()
    if (d === '*') {
      g.ignorable = true
      i += 2
      continue
    }
    if (!/[A-Za-z]/.test(d)) {
      if (d === '~' || d === '-' || d === '_' || d === '{' || d === '}' || d === BARRE) {
        if (g.aSauter > 0) g.aSauter--
        else if (!g.cache) sortie += d === '~' ? ' ' : d === '_' || d === '-' ? '-' : d
      }
      i += 2
      continue
    }
    let j = i + 1
    while (j < n && /[A-Za-z]/.test(source[j])) j++
    const mot = source.slice(i + 1, j)
    let k = j
    if (source[k] === '-') k++
    while (k < n && source[k] >= '0' && source[k] <= '9') k++
    const param = k > j && source.slice(j, k) !== '-' ? Number.parseInt(source.slice(j, k), 10) : undefined
    if (source[k] === ' ') k++
    i = k
    if (g.ignorable || DESTINATIONS_CACHEES.has(mot)) {
      g.cache = true
      g.dest = mot
      g.ignorable = false
    }
    switch (mot) {
      case 'ansicpg':
        if (param !== undefined) ansicpg = param
        break
      case 'deff':
        policeDefaut = param
        break
      case 'f':
        if (g.dest === 'fonttbl') indexTable = param ?? null
        else g.police = param
        break
      case 'fcharset':
        if (g.dest === 'fonttbl' && indexTable !== null && param !== undefined) charsets.set(indexTable, param)
        break
      case 'af':
        g.policeAssociee = param
        break
      case 'rtlch':
        g.rtlch = true
        break
      case 'rtlpar':
        g.rtlpar = true
        break
      case 'ltrpar':
      case 'pard':
        g.rtlpar = false
        break
      case 'ltrch':
        g.rtlch = false
        break
      case 'dbch':
        g.dbch = true
        break
      case 'hich':
      case 'loch':
        g.dbch = false
        break
      case 'uc':
        g.uc = param ?? 1
        break
      case 'u':
        if (!g.cache) sortie += String.fromCharCode((param ?? 0) < 0 ? (param ?? 0) + 65536 : (param ?? 0))
        g.aSauter = g.uc
        break
      case 'par':
      case 'line':
      case 'tab':
      case 'cell':
        if (!g.cache) sortie += ' '
        break
    }
  }
  vider()
  return sortie
}

/* ------------------------------------------------------------------ */
/* Mise en forme courante (empilée à chaque `{`, restaurée à chaque `}`) */
/* ------------------------------------------------------------------ */

interface CharFmt {
  gras: boolean
  italique: boolean
  souligne: boolean
  barre: boolean
  taille: number
  couleur: Couleur
  famille: Famille
  lien?: string
}

interface ParFmt {
  alignement: Alignement
  retrait: number
  retraitPremiere: number
  espaceAvant: number
  espaceApres: number
  /** Niveau de titre (1 = le plus haut), d'après \outlinelevel : devient un signet. */
  titre?: number
  /** Sens imposé (\rtlpar, \ltrpar). */
  direction?: 'ltr' | 'rtl'
}

/**
 * Destination active du groupe courant : contrôle où va le texte qu'on
 * rencontre. `silencieux` couvre tout ce qu'on ignore proprement (styles,
 * info hors titre, en-têtes, pieds de page, objets, groupes `\*` inconnus).
 */
type Destination =
  | 'normal'
  | 'silencieux'
  | 'fonttbl'
  | 'colortbl'
  | 'info'
  | 'info-titre'
  | 'fldinst'
  | 'fldrslt'
  | 'pict'

interface Etat extends EtatPolice {
  car: CharFmt
  par: ParFmt
  destination: Destination
  /** Nombre de caractères de repli à ignorer après un `\uN` (voir `\ucN`). */
  ucSkip: number
  /** Repli restant à avaler, décompté caractère par caractère après un `\uN`. */
  ucSkipRestant: number
  /** Vrai juste après un `\*` : le prochain mot de contrôle nomme une destination ignorable. */
  prochainIgnorable: boolean
}

function etatInitial(): Etat {
  return {
    car: { gras: false, italique: false, souligne: false, barre: false, taille: 11, couleur: NOIR, famille: 'sans' },
    par: { alignement: 'gauche', retrait: 0, retraitPremiere: 0, espaceAvant: 0, espaceApres: 0 },
    destination: 'normal',
    ucSkip: 1,
    ucSkipRestant: 0,
    prochainIgnorable: false,
    rtlch: false,
    dbch: false,
  }
}

function copieEtat(e: Etat): Etat {
  return {
    car: { ...e.car },
    par: { ...e.par },
    destination: e.destination,
    ucSkip: e.ucSkip,
    ucSkipRestant: e.ucSkipRestant,
    prochainIgnorable: false,
    police: e.police,
    policeAssociee: e.policeAssociee,
    rtlch: e.rtlch,
    dbch: e.dbch,
    rtlpar: e.rtlpar,
  }
}

/** Vrai si ce caractère/symbole doit être avalé sans effet (texte de repli d'un `\uN`). */
function consommerReplique(etat: Etat): boolean {
  if (etat.ucSkipRestant > 0) {
    etat.ucSkipRestant--
    return true
  }
  return false
}

/** Destinations dont le contenu textuel n'est jamais montré (voir plus haut). */
const DESTINATIONS_SILENCIEUSES = new Set([
  'stylesheet', 'generator', 'listtable', 'listoverridetable', 'revtbl', 'rsidtbl',
  'latentstyles', 'themedata', 'colorschememapping', 'panose', 'wgrffmtfilter',
  'xmlnstbl', 'datastore', 'result', 'template',
  'do', 'docvar', 'atnid', 'annotation', 'shpinst', 'nonshppict',
])

/**
 * Destinations silencieuses dont l'absence mérite d'être signalée (codes
 * d'avertissement déjà utilisés par officeToPdf.ts, dont le texte générique
 * convient aussi au RTF).
 */
const DESTINATIONS_SIGNALEES: Record<string, string> = {
  headerf: 'docx.entetes-pieds',
  headerl: 'docx.entetes-pieds',
  headerr: 'docx.entetes-pieds',
  header: 'docx.entetes-pieds',
  footerf: 'docx.entetes-pieds',
  footerl: 'docx.entetes-pieds',
  footerr: 'docx.entetes-pieds',
  footer: 'docx.entetes-pieds',
  footnote: 'docx.notes',
  object: 'odt.objets',
  objdata: 'odt.objets',
}

/* ------------------------------------------------------------------ */
/* État de la conversion en cours                                       */
/* ------------------------------------------------------------------ */

interface EtatRtf {
  ctx: Contexte
  args: ArgsTexte
  avert: Set<string>
  ansicpg: number

  fontTable: Map<number, Famille>
  /** Jeu de caractères de chaque police (\fcharsetN), pour décoder ses octets. */
  fontCharsets: Map<number, number>
  fontCharsetEnCours: number | null
  policeDefaut: number | undefined
  /** Octets hexadécimaux consécutifs en attente, décodés ensemble (voir `viderOctets`). */
  octets: number[]
  etatOctets: Etat | null
  fontIndexEnCours: number | null
  fontNomBuffer: string
  fontGeneriqueEnCours: Famille | null

  colorTable: Couleur[]
  colorEnCours: { r: number; g: number; b: number }

  titreCapture: string
  champInstruction: string
  champUrlEnAttente: string | null

  pictHex: string
  pictType: 'png' | 'jpg' | null
  pictLargeurGoal: number | null
  pictHauteurGoal: number | null
  pictLargeurPx: number | null
  pictHauteurPx: number | null

  para: Paragraphe
  texteEnCours: string
  fragTexteEnCours: Fragment | null

  /** Tableau accumulé : null hors tableau. */
  table: { lignes: CelluleDocx[][]; largeurs: number[]; rtl: boolean } | null
  ligneTable: CelluleDocx[]
  /** Ligne en cours déclarée de droite à gauche (\rtlrow). */
  ligneRtl: boolean
  largeursCelluleTwips: number[]
  celluleActive: boolean
  paragraphesCellule: Paragraphe[]
  finDeLigneRecente: boolean
}

function nouveauParagraphe(par: ParFmt): Paragraphe {
  const p = paragrapheVide()
  p.alignement = par.alignement
  p.retrait = par.retrait
  p.retraitPremiere = par.retraitPremiere
  p.espaceAvant = par.espaceAvant
  p.espaceApres = par.espaceApres
  p.interligne = 1.25
  if (par.titre) p.titre = par.titre
  if (par.direction) p.direction = par.direction
  return p
}

/* ------------------------------------------------------------------ */
/* Sortie : texte, saut, tabulation, image                              */
/* ------------------------------------------------------------------ */

function fragmentCourant(car: CharFmt): Fragment {
  return {
    taille: car.taille,
    gras: car.gras,
    italique: car.italique,
    souligne: car.souligne,
    barre: car.barre,
    couleur: car.couleur,
    famille: car.famille,
    ...(car.lien ? { lien: car.lien } : {}),
  }
}

/** Vide le tampon de texte accumulé dans le morceau courant (paragraphe ou cellule). */
function flushTexte(e: EtatRtf, car: CharFmt): void {
  if (e.texteEnCours === '') return
  const f = e.fragTexteEnCours ?? fragmentCourant(car)
  e.para.morceaux.push(morceauTexte(e.args.pol, f, e.texteEnCours))
  e.texteEnCours = ''
  e.fragTexteEnCours = null
}

/** Ajoute un caractère au tampon de texte du morceau courant, selon la destination active. */
/** Met un octet hexadécimal en attente : les octets d'un même passage sont décodés ensemble. */
function ajouterOctet(e: EtatRtf, etat: Etat, octet: number): void {
  if (e.octets.length > 0 && e.etatOctets !== etat) viderOctets(e)
  e.octets.push(octet)
  e.etatOctets = etat
}

/** Décode les octets en attente dans la page de code de leur police et les émet. */
function viderOctets(e: EtatRtf): void {
  if (e.octets.length === 0 || !e.etatOctets) return
  const octets = e.octets
  const etat = e.etatOctets
  e.octets = []
  e.etatOctets = null
  emettreTexte(e, etat, decoderOctetsRtf(octets, pageDeCode(e.fontCharsets, e.ansicpg, e.policeDefaut, etat), e.avert))
}

function emettreTexte(e: EtatRtf, etat: Etat, texte: string): void {
  viderOctets(e)
  if (etat.destination === 'silencieux' || etat.destination === 'fonttbl' || etat.destination === 'colortbl' || etat.destination === 'pict') {
    // Cas gérés séparément par leurs propres tampons (voir plus bas) : rien à faire ici.
    return
  }
  if (etat.destination === 'info') return
  if (etat.destination === 'info-titre') {
    e.titreCapture += texte
    return
  }
  if (etat.destination === 'fldinst') {
    e.champInstruction += texte
    return
  }
  const car = etat.destination === 'fldrslt' && e.champUrlEnAttente ? { ...etat.car, lien: e.champUrlEnAttente } : etat.car
  const f = fragmentCourant(car)
  if (e.fragTexteEnCours && !memeFragment(e.fragTexteEnCours, f)) flushTexte(e, etat.car)
  e.fragTexteEnCours = f
  e.texteEnCours += texte
}

function memeFragment(a: Fragment, b: Fragment): boolean {
  return (
    a.taille === b.taille &&
    a.gras === b.gras &&
    a.italique === b.italique &&
    a.souligne === b.souligne &&
    a.barre === b.barre &&
    a.famille === b.famille &&
    a.lien === b.lien &&
    a.couleur.r === b.couleur.r &&
    a.couleur.g === b.couleur.g &&
    a.couleur.b === b.couleur.b
  )
}

function emettreMorceau(e: EtatRtf, etat: Etat, m: Morceau): void {
  if (etat.destination !== 'normal' && etat.destination !== 'fldrslt') return
  flushTexte(e, etat.car)
  e.para.morceaux.push(m)
}

/* ------------------------------------------------------------------ */
/* Paragraphes et tableaux : fin de paragraphe / de cellule / de ligne   */
/* ------------------------------------------------------------------ */

/** Termine le paragraphe en cours : le rend (hors tableau) ou le range dans la cellule active. */
function finirParagraphe(e: EtatRtf, etat: Etat): void {
  flushTexte(e, etat.car)
  if (e.para.morceaux.length === 0) e.para.morceaux.push({ k: 'txt', f: fragmentCourant(etat.car), texte: '' })
  if (e.celluleActive) {
    e.paragraphesCellule.push(e.para)
  } else {
    rendreParagraphe(e.ctx, e.para)
  }
  e.para = nouveauParagraphe(etat.par)
}

/** `\cell` : ferme la cellule courante et l'ajoute à la ligne du tableau en cours. */
function finirCellule(e: EtatRtf, etat: Etat): void {
  finirParagraphe(e, etat)
  e.ligneTable.push({ paragraphes: e.paragraphesCellule, span: 1 })
  e.paragraphesCellule = []
}

/** `\row` : ajoute la ligne au tableau (créé au besoin) et prépare la ligne suivante. */
function finirLigne(e: EtatRtf): void {
  if (!e.table) e.table = { lignes: [], largeurs: [], rtl: false }
  e.table.lignes.push(e.ligneTable)
  if (e.ligneRtl) e.table.rtl = true
  if (e.largeursCelluleTwips.length > e.table.largeurs.length) {
    // Largeurs de colonnes : différences entre limites cumulées (\cellx), en points.
    const largeurs: number[] = []
    let precedent = 0
    for (const c of e.largeursCelluleTwips) {
      largeurs.push(Math.max(4, (c - precedent) / TWIP))
      precedent = c
    }
    e.table.largeurs = largeurs
  }
  e.ligneTable = []
  e.largeursCelluleTwips = []
  e.celluleActive = false
  e.finDeLigneRecente = true
}

/** Dessine le tableau accumulé (appelé quand un paragraphe hors tableau reprend). */
function flushTable(e: EtatRtf): void {
  if (!e.table || e.table.lignes.length === 0) {
    e.table = null
    return
  }
  rendreTableau(e.ctx, { colonnes: e.table.largeurs, lignes: e.table.lignes, partPage: null, rtl: e.table.rtl })
  e.ctx.y -= 4
  e.table = null
}

/* ------------------------------------------------------------------ */
/* Table des polices et des couleurs                                    */
/* ------------------------------------------------------------------ */

const GENERIQUE_POLICE: Record<string, Famille> = {
  froman: 'serif',
  fswiss: 'sans',
  fmodern: 'mono',
  fscript: 'serif',
  fdecor: 'sans',
  ftech: 'mono',
  fnil: 'sans',
  fbidi: 'sans',
}

/** Finalise l'entrée de police en cours (rencontrée en fin de nom, sur un `;`). */
function finirEntreeFonttbl(e: EtatRtf): void {
  if (e.fontIndexEnCours === null) return
  const famille = familleDePolice(e.fontNomBuffer) ?? e.fontGeneriqueEnCours ?? 'sans'
  e.fontTable.set(e.fontIndexEnCours, famille)
  if (e.fontCharsetEnCours !== null) e.fontCharsets.set(e.fontIndexEnCours, e.fontCharsetEnCours)
  e.fontCharsetEnCours = null
  e.fontIndexEnCours = null
  e.fontNomBuffer = ''
  e.fontGeneriqueEnCours = null
}

/** Finalise l'entrée de couleur en cours (sur un `;`). */
function finirEntreeColortbl(e: EtatRtf): void {
  const c = e.colorEnCours
  e.colorTable.push({ r: c.r / 255, g: c.g / 255, b: c.b / 255 })
  e.colorEnCours = { r: 0, g: 0, b: 0 }
}

/* ------------------------------------------------------------------ */
/* Image `\pict`                                                        */
/* ------------------------------------------------------------------ */

function hexVersOctets(hex: string): Uint8Array {
  const propre = hex.replace(/[^0-9a-fA-F]/g, '')
  const out = new Uint8Array(Math.floor(propre.length / 2))
  for (let i = 0; i < out.length; i++) out[i] = Number.parseInt(propre.substr(i * 2, 2), 16)
  return out
}

async function finirPict(e: EtatRtf): Promise<void> {
  const hex = e.pictHex
  e.pictHex = ''
  const type = e.pictType
  e.pictType = null
  if (!hex) return
  if (!type) {
    e.avert.add('image-ignoree:?')
    return
  }
  const octets = hexVersOctets(hex)
  const typeReel = typeImage(octets)
  if (!typeReel) {
    e.avert.add(`image-ignoree:${type.toUpperCase()}`)
    return
  }
  try {
    const img = typeReel === 'png' ? await e.args.doc.embedPng(octets) : await e.args.doc.embedJpg(octets)
    const largeur = e.pictLargeurGoal ?? (e.pictLargeurPx ? e.pictLargeurPx * 0.75 : img.width * 0.75)
    const hauteur = e.pictHauteurGoal ?? (e.pictHauteurPx ? e.pictHauteurPx * 0.75 : img.height * 0.75)
    e.para.morceaux.push({ k: 'img', image: img, largeur, hauteur })
  } catch {
    e.avert.add('image-ignoree:?')
  }
  e.pictLargeurGoal = null
  e.pictHauteurGoal = null
  e.pictLargeurPx = null
  e.pictHauteurPx = null
}

/* ------------------------------------------------------------------ */
/* Boucle principale                                                     */
/* ------------------------------------------------------------------ */

const RE_HYPERLINK = /HYPERLINK\s+"([^"]+)"/i

export async function convertirRtf(source: string, args: ArgsTexte): Promise<void> {
  const cadre = cadreDe(args.miseEnPage)
  const ctx: Contexte = {
    doc: args.doc,
    pol: args.pol,
    cadre,
    page: args.doc.addPage([cadre.largeur, cadre.hauteur]),
    y: cadre.hauteur - cadre.margeH,
    rgb: args.rgb,
    titres: args.collecte.titres,
    liens: args.collecte.liens,
  }
  args.onProgress?.(0.3, 'rendu')

  const pile: Etat[] = [etatInitial()]
  const e: EtatRtf = {
    ctx,
    args,
    avert: args.avert,
    ansicpg: 1252,
    fontTable: new Map(),
    fontCharsets: new Map(),
    fontCharsetEnCours: null,
    policeDefaut: undefined,
    octets: [],
    etatOctets: null,
    fontIndexEnCours: null,
    fontNomBuffer: '',
    fontGeneriqueEnCours: null,
    colorTable: [],
    colorEnCours: { r: 0, g: 0, b: 0 },
    titreCapture: '',
    champInstruction: '',
    champUrlEnAttente: null,
    pictHex: '',
    pictType: null,
    pictLargeurGoal: null,
    pictHauteurGoal: null,
    pictLargeurPx: null,
    pictHauteurPx: null,
    para: nouveauParagraphe(pile[0].par),
    texteEnCours: '',
    fragTexteEnCours: null,
    table: null,
    ligneTable: [],
    largeursCelluleTwips: [],
    celluleActive: false,
    paragraphesCellule: [],
    finDeLigneRecente: false,
    ligneRtl: false,
  }

  const s = source
  const n = s.length
  let i = 0

  const sommet = () => pile[pile.length - 1]

  while (i < n) {
    const c = s[i]

    if (c === '{') {
      viderOctets(e)
      pile.push(copieEtat(sommet()))
      i++
      continue
    }

    if (c === '}') {
      viderOctets(e)
      const etat = sommet()
      // `\fldinst`/`\fldrslt` peuvent eux-mêmes contenir un groupe imbriqué
      // (l'adresse du lien, par exemple) : on ne finalise qu'à la fermeture
      // qui fait vraiment sortir de la destination, pas à chaque accolade
      // intermédiaire qui y reste (le parent, une fois dépilé, garde la
      // même destination dans ce cas).
      const sortDeLaDestination = pile.length < 2 || pile[pile.length - 2].destination !== etat.destination
      if (etat.destination === 'fonttbl') finirEntreeFonttbl(e)
      if (etat.destination === 'info-titre' && sortDeLaDestination && e.titreCapture.trim()) {
        args.doc.setTitle(e.titreCapture.trim())
      }
      if (etat.destination === 'fldinst' && sortDeLaDestination) {
        const m = RE_HYPERLINK.exec(e.champInstruction)
        e.champUrlEnAttente = m ? m[1] : null
        e.champInstruction = ''
      }
      if (etat.destination === 'fldrslt' && sortDeLaDestination) {
        e.champUrlEnAttente = null
      }
      if (etat.destination === 'pict' && sortDeLaDestination) {
        await finirPict(e)
      }
      if (pile.length > 1) pile.pop()
      i++
      continue
    }

    if (c === '\\') {
      i = await traiterControle(s, i + 1, e, pile)
      continue
    }

    if (c === '\r' || c === '\n') {
      // Mise en forme du fichier source, sans effet sur le document.
      i++
      continue
    }

    // Caractère littéral.
    const etat = sommet()
    if (etat.destination === 'fonttbl') {
      if (c === ';') finirEntreeFonttbl(e)
      else if (c !== '\n' && c !== '\r') e.fontNomBuffer += c
      i++
      continue
    }
    if (etat.destination === 'colortbl') {
      if (c === ';') finirEntreeColortbl(e)
      i++
      continue
    }
    if (etat.destination === 'pict') {
      if (/[0-9a-fA-F]/.test(c)) e.pictHex += c
      i++
      continue
    }
    if (consommerReplique(etat)) {
      i++
      continue
    }
    emettreTexte(e, etat, c)
    i++
  }

  // Document sans `\par` final : on rend ce qui reste.
  viderOctets(e)
  finirParagraphe(e, sommet())
  flushTable(e)
}

/* ------------------------------------------------------------------ */
/* Mots et symboles de contrôle                                         */
/* ------------------------------------------------------------------ */

const RE_LETTRE = /[A-Za-z]/

async function traiterControle(s: string, debut: number, e: EtatRtf, pile: Etat[]): Promise<number> {
  const n = s.length
  let i = debut
  if (i >= n) return i

  const c = s[i]

  // `\'hh` : octet en hexadécimal, dans la page de code du document (ou,
  // dans un groupe `\pict`, deux chiffres de plus pour l'image elle-même).
  if (c === "'") {
    const hex = s.slice(i + 1, i + 3)
    i += 3
    const etat = pile[pile.length - 1]
    if (etat.destination === 'pict') {
      if (/^[0-9a-fA-F]{2}$/.test(hex)) e.pictHex += hex
      return i
    }
    const octet = Number.parseInt(hex, 16)
    if (Number.isFinite(octet) && !consommerReplique(etat)) {
      ajouterOctet(e, etat, octet)
    }
    return i
  }

  // Symboles de contrôle sans paramètre.
  if (c === '\\' || c === '{' || c === '}') {
    const etat = pile[pile.length - 1]
    if (!consommerReplique(etat)) emettreTexte(e, etat, c)
    return i + 1
  }
  if (c === '~') {
    const etat = pile[pile.length - 1]
    if (!consommerReplique(etat)) emettreTexte(e, etat, '\u00a0')
    return i + 1
  }
  if (c === '-' || c === '_') {
    // Trait d'union conditionnel / insécable : rendu comme un trait simple.
    const etat = pile[pile.length - 1]
    if (!consommerReplique(etat)) emettreTexte(e, etat, '-')
    return i + 1
  }
  if (c === '*') {
    pile[pile.length - 1].prochainIgnorable = true
    return i + 1
  }
  if (c === '\n' || c === '\r') {
    // `\` suivi d'une fin de ligne : équivalent historique de `\par`.
    await traiterMotDeControle('par', undefined, e, pile)
    return i + 1
  }

  if (!RE_LETTRE.test(c)) {
    // Symbole inconnu : ignoré sans effet (pas de contenu visible attaché).
    return i + 1
  }

  let j = i
  while (j < n && RE_LETTRE.test(s[j])) j++
  const mot = s.slice(i, j)
  let param: number | undefined
  if (s[j] === '-' || /[0-9]/.test(s[j])) {
    let k = j
    if (s[k] === '-') k++
    while (k < n && /[0-9]/.test(s[k])) k++
    param = Number.parseInt(s.slice(j, k), 10)
    j = k
  }
  if (s[j] === ' ') j++

  await traiterMotDeControle(mot, param, e, pile)
  return j
}

async function traiterMotDeControle(mot: string, param: number | undefined, e: EtatRtf, pile: Etat[]): Promise<void> {
  viderOctets(e)
  const etat = pile[pile.length - 1]
  const etaitIgnorable = etat.prochainIgnorable
  etat.prochainIgnorable = false

  switch (mot) {
    /* --- En-tête du document ------------------------------------- */
    case 'rtf':
    case 'ansi':
    case 'mac':
    case 'pc':
    case 'pca':
    case 'deff':
      e.policeDefaut = param
      return
    case 'deflang':
    case 'deflangfe':
      return
    case 'ansicpg':
      if (param !== undefined) e.ansicpg = param
      return

    /* --- Destinations reconnues ------------------------------------ */
    case 'fonttbl':
      etat.destination = 'fonttbl'
      return
    case 'colortbl':
      etat.destination = 'colortbl'
      e.colorEnCours = { r: 0, g: 0, b: 0 }
      return
    case 'info':
      etat.destination = 'info'
      return
    case 'title':
      // `{` a déjà copié la destination du parent : si on est dans `\info`,
      // ce `\title` y est bien imbriqué.
      if (etat.destination === 'info') {
        etat.destination = 'info-titre'
        e.titreCapture = ''
      }
      return
    case 'fldinst':
      etat.destination = 'fldinst'
      e.champInstruction = ''
      return
    case 'fldrslt':
      etat.destination = 'fldrslt'
      return
    case 'pict':
      etat.destination = 'pict'
      e.pictHex = ''
      e.pictType = null
      return
    case 'listtext':
    case 'pntext':
      // Texte de repli visible (puce/numéro) : laissé tel quel dans le flux
      // normal, porté par le retrait suspendu du paragraphe (\li/\fi).
      return

    /* --- Table des polices ------------------------------------------ */
    case 'f':
      if (etat.destination === 'fonttbl') {
        finirEntreeFonttbl(e)
        e.fontIndexEnCours = param ?? 0
      } else if (param !== undefined) {
        etat.car.famille = e.fontTable.get(param) ?? etat.car.famille
        etat.police = param
      }
      return
    case 'af':
      if (etat.destination !== 'fonttbl') etat.policeAssociee = param
      return
    case 'rtlch':
      etat.rtlch = true
      return
    case 'rtlpar':
      etat.rtlpar = true
      etat.par.direction = 'rtl'
      appliquerParagraphe(e, etat)
      return
    case 'ltrpar':
      etat.rtlpar = false
      etat.par.direction = 'ltr'
      appliquerParagraphe(e, etat)
      return
    case 'ltrch':
      etat.rtlch = false
      return
    case 'dbch':
      etat.dbch = true
      return
    case 'hich':
    case 'loch':
      etat.dbch = false
      return
    case 'froman':
    case 'fswiss':
    case 'fmodern':
    case 'fscript':
    case 'fdecor':
    case 'ftech':
    case 'fnil':
    case 'fbidi':
      if (etat.destination === 'fonttbl') e.fontGeneriqueEnCours = GENERIQUE_POLICE[mot]
      return
    case 'fcharset':
      if (etat.destination === 'fonttbl') e.fontCharsetEnCours = param ?? 0
      return
    case 'fprq':
      return

    /* --- Table des couleurs ------------------------------------------ */
    case 'red':
      if (etat.destination === 'colortbl') e.colorEnCours.r = param ?? 0
      return
    case 'green':
      if (etat.destination === 'colortbl') e.colorEnCours.g = param ?? 0
      return
    case 'blue':
      if (etat.destination === 'colortbl') e.colorEnCours.b = param ?? 0
      return

    /* --- Unicode ------------------------------------------------------ */
    case 'uc':
      etat.ucSkip = param ?? 1
      return
    case 'u': {
      // Le caractère Unicode lui-même est toujours émis ; c'est le texte de
      // repli qui le SUIT (voir `\ucN`) qui doit être avalé sans effet.
      let code = param ?? 0
      if (code < 0) code += 65536
      emettreTexte(e, etat, String.fromCodePoint(code))
      etat.ucSkipRestant = etat.ucSkip
      return
    }

    /* --- Mise en forme du caractère ------------------------------------ */
    case 'plain':
      etat.car.gras = false
      etat.car.italique = false
      etat.car.souligne = false
      etat.car.barre = false
      etat.car.taille = 11
      etat.car.couleur = NOIR
      return
    case 'b':
      etat.car.gras = param !== 0
      return
    case 'i':
      etat.car.italique = param !== 0
      return
    case 'ul':
      etat.car.souligne = param !== 0
      return
    case 'ulnone':
      etat.car.souligne = false
      return
    case 'strike':
    case 'striked':
      etat.car.barre = param !== 0
      return
    case 'strike0':
    case 'striked0':
      etat.car.barre = false
      return
    case 'fs':
      if (param !== undefined) etat.car.taille = Math.max(1, param / 2)
      return
    case 'cf':
      if (param !== undefined) etat.car.couleur = e.colorTable[param] ?? NOIR
      return
    case 'highlight':
    case 'cb':
      // Fond de texte : non repris (mise en page « minimale »).
      return

    /* --- Paragraphe ---------------------------------------------------- */
    case 'pard':
      finirTableauSiBesoin(e)
      etat.par = { alignement: 'gauche', retrait: 0, retraitPremiere: 0, espaceAvant: 0, espaceApres: 0 }
      etat.rtlpar = false
      appliquerParagraphe(e, etat)
      return
    case 'outlinelevel':
      // Word écrit \outlinelevel0 sur un « Titre 1 », 1 sur un « Titre 2 »… ;
      // 9 signifie « corps de texte ».
      etat.par.titre = param !== undefined && param >= 0 && param < 9 ? param + 1 : undefined
      appliquerParagraphe(e, etat)
      return
    case 'ql':
      etat.par.alignement = 'gauche'
      appliquerParagraphe(e, etat)
      return
    case 'qc':
      etat.par.alignement = 'centre'
      appliquerParagraphe(e, etat)
      return
    case 'qr':
      etat.par.alignement = 'droite'
      appliquerParagraphe(e, etat)
      return
    case 'qj':
      etat.par.alignement = 'justifie'
      appliquerParagraphe(e, etat)
      return
    case 'li':
    case 'lin':
      etat.par.retrait = Math.max(0, (param ?? 0) / TWIP)
      appliquerParagraphe(e, etat)
      return
    case 'fi':
      etat.par.retraitPremiere = (param ?? 0) / TWIP
      appliquerParagraphe(e, etat)
      return
    case 'sb':
      etat.par.espaceAvant = Math.max(0, (param ?? 0) / TWIP)
      appliquerParagraphe(e, etat)
      return
    case 'sa':
      etat.par.espaceApres = Math.max(0, (param ?? 0) / TWIP)
      appliquerParagraphe(e, etat)
      return

    /* --- Sauts et tabulations ------------------------------------------ */
    case 'par':
      finirParagraphe(e, etat)
      return
    case 'line':
      emettreMorceau(e, etat, { k: 'br' })
      return
    case 'tab':
      emettreMorceau(e, etat, { k: 'tab' })
      return
    case 'page':
      emettreMorceau(e, etat, { k: 'sautPage' })
      return

    /* --- Tableau -------------------------------------------------------- */
    case 'trowd':
      e.celluleActive = true
      e.ligneTable = []
      e.largeursCelluleTwips = []
      e.finDeLigneRecente = false
      e.ligneRtl = false
      return
    case 'rtlrow':
      e.ligneRtl = true
      return
    case 'ltrrow':
      e.ligneRtl = false
      return
    case 'intbl':
      e.celluleActive = true
      return
    case 'cellx':
      if (param !== undefined) e.largeursCelluleTwips.push(param)
      return
    case 'clmgf':
    case 'clmrg':
      e.avert.add('rtf.tableaux-fusion')
      return
    case 'cell':
      finirCellule(e, etat)
      return
    case 'row':
      finirLigne(e)
      return

    default:
      // Destination ignorable générique (`\*\...`) ou mot inconnu sans effet.
      if (mot in DESTINATIONS_SIGNALEES) {
        etat.destination = 'silencieux'
        e.avert.add(DESTINATIONS_SIGNALEES[mot])
      } else if (etaitIgnorable || DESTINATIONS_SILENCIEUSES.has(mot)) {
        etat.destination = 'silencieux'
      } else if (etat.destination === 'pict') {
        traiterMotPict(mot, param, e)
      }
      return
  }
}

function traiterMotPict(mot: string, param: number | undefined, e: EtatRtf): void {
  switch (mot) {
    case 'pngblip':
      e.pictType = 'png'
      return
    case 'jpegblip':
      e.pictType = 'jpg'
      return
    case 'picwgoal':
      if (param !== undefined) e.pictLargeurGoal = param / TWIP
      return
    case 'pichgoal':
      if (param !== undefined) e.pictHauteurGoal = param / TWIP
      return
    case 'picw':
      if (param !== undefined) e.pictLargeurPx = param
      return
    case 'pich':
      if (param !== undefined) e.pictHauteurPx = param
      return
    default:
      // Formats non rastérisés (emfblip, wmetafile, macpict…) : signalés à la
      // fermeture du groupe, faute de type reconnu (voir `finirPict`).
      return
  }
}

/** Applique la mise en forme de paragraphe courante au paragraphe en cours d'accumulation. */
function appliquerParagraphe(e: EtatRtf, etat: Etat): void {
  e.para.alignement = etat.par.alignement
  e.para.retrait = etat.par.retrait
  e.para.retraitPremiere = etat.par.retraitPremiere
  e.para.espaceAvant = etat.par.espaceAvant
  e.para.espaceApres = etat.par.espaceApres
  e.para.titre = etat.par.titre
  e.para.direction = etat.par.direction
}

/**
 * `\pard` hors tableau, juste après une ligne (`\row`) : le tableau qui
 * vient de se terminer est dessiné avant de reprendre un paragraphe normal.
 */
function finirTableauSiBesoin(e: EtatRtf): void {
  if (e.finDeLigneRecente && !e.celluleActive) {
    flushTable(e)
  }
  e.finDeLigneRecente = false
}
