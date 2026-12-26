/**
 * Conversion bureautique → PDF : Word (.docx), Excel (.xlsx), PowerPoint (.pptx).
 *
 * Le fichier bureautique est une archive ZIP de XML (OOXML). On l'ouvre avec
 * JSZip, on lit la structure réellement écrite dans le document — paragraphes,
 * styles, tableaux, cellules, formes — et on la RECOMPOSE avec pdf-lib. Le PDF
 * produit contient donc du vrai texte : sélectionnable, copiable, cherchable,
 * et léger. Ce n'est pas une capture d'écran des pages.
 *
 * Ce n'est pas non plus un moteur de rendu Word : la mise en page est
 * reconstruite, pas reproduite au pixel. Les documents ordinaires (rapport,
 * courrier, tableau, présentation sobre) sortent fidèles ; les mises en page
 * élaborées bougent. Tout ce qui est délibérément ignoré est signalé à
 * l'utilisateur par la liste `avertissements` renvoyée avec le PDF.
 *
 * Deux choix techniques méritent un mot :
 *
 *   - **Analyse XML maison.** `DOMParser` n'existe que dans le navigateur ;
 *     l'analyseur minimal ci-dessous rend la bibliothèque exécutable — et donc
 *     vérifiable — hors navigateur, sans dépendance supplémentaire ni chemin
 *     de code parallèle qui ne serait jamais testé.
 *   - **Polices standard d'abord.** Le PDF utilise les polices Helvetica,
 *     Times et Courier intégrées au format (encodage WinAnsi), qui couvrent
 *     les accents français, italiens et les caractères allemands. Les autres
 *     alphabets prennent des polices Noto chargées seulement si le document
 *     en contient : latin étendu, grec et cyrillique (plus bas), arabe,
 *     hébreu, chinois, japonais et coréen (ecritures.ts). Rien ne sort de
 *     l'appareil : ce sont des téléchargements de polices, jamais un envoi.
 */
import type { default as JSZipType } from 'jszip'
import type { PDFDocument, PDFFont, PDFImage, PDFOperator, PDFPage } from 'pdf-lib'
import type { Lang } from './i18n'
import { chargerJszip, chargerPdfLib } from './bibliotheques'
import {
  aBesoinEtendu,
  analyserEcritures,
  besoinsVides,
  chargerBidi,
  chargerPoliceCjk,
  classeEcriture,
  coupurePermise,
  estEcriturePositionnee,
  creerPolicesEcritures,
  fontkitRetourne,
  miroir,
  niveauxBidi,
  policeCjkEnCache,
  reduirePolice,
  taillePoliceCjk,
  unitesDeCoupure,
  variantesCjk,
} from './ecritures'
import type { BesoinsEcritures, ChargeurWasm, Ecriture, PolicesEcritures, VarianteCjk } from './ecritures'

/**
 * pdf-lib et JSZip ne sont chargés qu'au premier appel de `officeToPdf` (voir
 * bibliotheques.ts) : les classes/fonctions qu'ils exportent (PDFDocument,
 * StandardFonts, rgb, JSZip) sont donc reçues en paramètre ou via `Contexte`
 * plutôt qu'importées statiquement en tête de module.
 */
export type RgbFn = typeof import('pdf-lib').rgb

/* ------------------------------------------------------------------ */
/* Types publics                                                        */
/* ------------------------------------------------------------------ */

export type FormatOffice = 'docx' | 'xlsx' | 'pptx' | 'odt' | 'ods' | 'odp' | 'md' | 'txt' | 'rtf' | 'html' | 'epub'

/** Fichier d'entrée : un `File` du navigateur ou des octets déjà lus. */
export type EntreeOffice = File | { name: string; bytes: Uint8Array }

export type CodeErreurOffice =
  /** .doc / .xls / .ppt : ancien format binaire, non pris en charge. */
  | 'ancien-format'
  /** Extension inconnue de l'outil. */
  | 'format-inconnu'
  /** Le ZIP est illisible ou ne contient pas les parties attendues. */
  | 'fichier-illisible'
  /** Livre EPUB chiffré par un DRM (Adobe ADEPT, Readium LCP…) : jamais déchiffré. */
  | 'protege-drm'

export interface ErreurOffice extends Error {
  code: CodeErreurOffice
}

/**
 * Mise en page d'un texte qui n'en porte aucune (Markdown, texte brut) : le
 * document ne dit ni le format du papier, ni les marges, ni la police.
 */
export interface MiseEnPageTexte {
  format: 'a4' | 'letter' | 'a5'
  orientation: 'portrait' | 'paysage'
  marges: 'etroites' | 'normales' | 'larges'
  police: Famille
  /** Corps du texte courant, en points. */
  taille: number
  /** Numéro « n / total » centré en bas de chaque page. */
  numeros: boolean
}

export const MISE_EN_PAGE_DEFAUT: MiseEnPageTexte = {
  format: 'a4',
  orientation: 'portrait',
  marges: 'normales',
  police: 'sans',
  taille: 11,
  numeros: false,
}

export interface OptionsOfficeToPdf {
  /** Avancement de 0 à 1, avec un code d'étape (voir `EtapeOffice`). */
  onProgress?: (fraction: number, label?: string) => void
  /** Signets du PDF tirés des titres du document (vrai par défaut). */
  signets?: boolean
  /** Markdown et texte brut seulement (voir `MiseEnPageTexte`). */
  miseEnPage?: Partial<MiseEnPageTexte>
  /**
   * Markdown : images citées par un chemin relatif (« images/plan.png »),
   * déposées avec le fichier. Clé = nom du fichier, en minuscules.
   */
  ressources?: Map<string, Uint8Array>
  /**
   * Octets des polices Noto (public/fonts/noto/), à fournir dans les tests en
   * Node où `fetch` n'a pas d'origine : clé = nom de fichier
   * (« NotoSans-Bold.ttf »). Dans le navigateur, chargées automatiquement par
   * `fetch` sur l'origine du site, seulement si le document contient un
   * caractère hors WinAnsi — jamais au premier affichage.
   */
  policesNoto?: Map<string, Uint8Array>
  /**
   * Chinois, japonais, coréen : octets des polices variables Noto Sans CJK
   * (voir `POLICES_CJK` dans ecritures.ts), pour les tests en Node. Dans le
   * navigateur, téléchargées au premier besoin puis gardées en cache.
   */
  policesCjk?: Map<VarianteCjk, Uint8Array>
  /** Module hb-subset (public/harfbuzz/), pour les tests en Node. */
  wasmHarfbuzz?: ChargeurWasm
  /**
   * Téléchargement d'une police chinoise, japonaise ou coréenne en cours :
   * octets reçus sur le total. Rien n'est appelé si la police est en cache.
   */
  onPolice?: (variante: VarianteCjk, recus: number, total: number) => void
}

export interface ResultatOfficeToPdf {
  pdf: Uint8Array
  /**
   * Codes d'avertissement, pas des phrases : la page les traduit avec
   * `messageAvertissement`. Un code peut porter un argument après « : »
   * (« image-ignoree:EMF »).
   */
  avertissements: string[]
}

/** Étapes rapportées par `onProgress`. */
export type EtapeOffice = 'lecture' | 'rendu' | 'ecriture'

/**
 * Format reconnu d'après le nom du fichier, ou `null`. Les anciens formats
 * binaires (.doc, .xls, .ppt) renvoient `null` : ils sont refusés plus loin
 * avec un message explicite plutôt que traités.
 */
export function isOfficeFile(name: string): FormatOffice | null {
  const bas = name.toLowerCase()
  if (bas.endsWith('.docx')) return 'docx'
  if (bas.endsWith('.xlsx')) return 'xlsx'
  if (bas.endsWith('.pptx')) return 'pptx'
  // OpenDocument : documents et modèles (.ott, .ots, .otp) ont la même forme.
  if (/\.(odt|ott)$/.test(bas)) return 'odt'
  if (/\.(ods|ots)$/.test(bas)) return 'ods'
  if (/\.(odp|otp)$/.test(bas)) return 'odp'
  if (/\.(md|markdown|mdown|mkd)$/.test(bas)) return 'md'
  if (bas.endsWith('.txt')) return 'txt'
  if (bas.endsWith('.rtf')) return 'rtf'
  if (/\.(html|htm|xhtml)$/.test(bas)) return 'html'
  if (bas.endsWith('.epub')) return 'epub'
  return null
}

/**
 * Extensions et types MIME de tout ce que le convertisseur sait lire, pour
 * les zones de dépôt (Office vers PDF, fusion, Monter un dossier).
 */
export const TYPES_CONVERTIBLES = [
  '.docx',
  '.xlsx',
  '.pptx',
  '.odt',
  '.ods',
  '.odp',
  '.ott',
  '.ots',
  '.otp',
  '.md',
  '.markdown',
  '.txt',
  '.rtf',
  '.html',
  '.htm',
  '.epub',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.oasis.opendocument.text',
  'application/vnd.oasis.opendocument.spreadsheet',
  'application/vnd.oasis.opendocument.presentation',
  'application/vnd.oasis.opendocument.text-template',
  'application/vnd.oasis.opendocument.spreadsheet-template',
  'application/vnd.oasis.opendocument.presentation-template',
  'text/markdown',
  'text/x-markdown',
  'text/plain',
  'application/rtf',
  'text/rtf',
  'text/html',
  'application/epub+zip',
]

export function erreur(code: CodeErreurOffice, message: string): ErreurOffice {
  const e = new Error(message) as ErreurOffice
  e.code = code
  return e
}

/* ------------------------------------------------------------------ */
/* Analyseur XML minimal                                                */
/* ------------------------------------------------------------------ */

export interface NoeudXml {
  /** Nom local, sans préfixe d'espace de noms (`w:p` devient `p`). */
  nom: string
  /** Attributs, eux aussi sans préfixe (`w:val` devient `val`). */
  attrs: Record<string, string>
  enfants: NoeudXml[]
  /** Texte direct du nœud, entités déjà décodées. */
  texte: string
}

const ENTITES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  // Entités HTML courantes dans un texte Markdown écrit à la main.
  copy: '©',
  reg: '®',
  trade: '™',
  euro: '€',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  laquo: '«',
  raquo: '»',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  bull: '•',
  middot: '·',
  deg: '°',
  times: '×',
  shy: '',
  eacute: 'é',
  egrave: 'è',
  ecirc: 'ê',
  agrave: 'à',
  acirc: 'â',
  ccedil: 'ç',
  ocirc: 'ô',
  ucirc: 'û',
  ugrave: 'ù',
  iuml: 'ï',
  auml: 'ä',
  ouml: 'ö',
  uuml: 'ü',
  Auml: 'Ä',
  Ouml: 'Ö',
  Uuml: 'Ü',
  szlig: 'ß',
  Eacute: 'É',
}

export function decoderEntites(s: string): string {
  if (!s.includes('&')) return s
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (tout, corps: string) => {
    if (corps.startsWith('#x') || corps.startsWith('#X')) {
      const n = Number.parseInt(corps.slice(2), 16)
      return Number.isFinite(n) ? String.fromCodePoint(n) : tout
    }
    if (corps.startsWith('#')) {
      const n = Number.parseInt(corps.slice(1), 10)
      return Number.isFinite(n) ? String.fromCodePoint(n) : tout
    }
    return ENTITES[corps] ?? tout
  })
}

function sansPrefixe(nom: string): string {
  const i = nom.indexOf(':')
  return i < 0 ? nom : nom.slice(i + 1)
}

/** Fin de la balise ouverte en `debut`, en ignorant les « > » entre guillemets. */
function finBalise(src: string, debut: number): number {
  let quote = ''
  for (let i = debut + 1; i < src.length; i++) {
    const c = src[i]
    if (quote) {
      if (c === quote) quote = ''
      continue
    }
    if (c === '"' || c === "'") quote = c
    else if (c === '>') return i
  }
  return src.length
}

const RE_ATTR = /([A-Za-z_][-\w.]*(?::[A-Za-z_][-\w.]*)?)\s*=\s*("([^"]*)"|'([^']*)')/g

/**
 * Analyse un document XML en arbre. Volontairement minimal : espaces de noms
 * aplatis, pas de validation, pas de DTD — c'est suffisant pour de l'OOXML,
 * qui est toujours produit par des logiciels et jamais écrit à la main.
 */
export function analyserXml(source: string, options?: { texteMixte?: boolean }): NoeudXml {
  const racine: NoeudXml = { nom: '#document', attrs: {}, enfants: [], texte: '' }
  const pile: NoeudXml[] = [racine]
  const src = source.charCodeAt(0) === 0xfeff ? source.slice(1) : source
  const mixte = options?.texteMixte === true
  let i = 0

  // OOXML range tout le texte dans des éléments feuilles (w:t, a:t) : le texte
  // direct suffit. OpenDocument mêle texte et balises dans un même paragraphe
  // (« Bonjour <text:span>à</text:span> vous ») : l'ordre compte, d'où les
  // nœuds « #text » facultatifs.
  const ajouterTexte = (brut: string) => {
    if (!brut) return
    const courant = pile[pile.length - 1]
    const texte = decoderEntites(brut)
    courant.texte += texte
    if (mixte) courant.enfants.push({ nom: '#text', attrs: {}, enfants: [], texte })
  }

  while (i < src.length) {
    const lt = src.indexOf('<', i)
    if (lt < 0) {
      ajouterTexte(src.slice(i))
      break
    }
    if (lt > i) ajouterTexte(src.slice(i, lt))

    if (src.startsWith('<!--', lt)) {
      const fin = src.indexOf('-->', lt)
      i = fin < 0 ? src.length : fin + 3
      continue
    }
    if (src.startsWith('<![CDATA[', lt)) {
      const fin = src.indexOf(']]>', lt)
      const contenu = fin < 0 ? src.slice(lt + 9) : src.slice(lt + 9, fin)
      pile[pile.length - 1].texte += contenu
      if (mixte) pile[pile.length - 1].enfants.push({ nom: '#text', attrs: {}, enfants: [], texte: contenu })
      i = fin < 0 ? src.length : fin + 3
      continue
    }
    if (src.startsWith('<?', lt) || src.startsWith('<!', lt)) {
      const fin = src.indexOf('>', lt)
      i = fin < 0 ? src.length : fin + 1
      continue
    }

    const gt = finBalise(src, lt)
    const contenu = src.slice(lt + 1, gt)
    i = gt + 1

    if (contenu.startsWith('/')) {
      if (pile.length > 1) pile.pop()
      continue
    }

    const autoFermante = contenu.endsWith('/')
    const corps = autoFermante ? contenu.slice(0, -1) : contenu
    const espace = corps.search(/[\s]/)
    const nomComplet = espace < 0 ? corps : corps.slice(0, espace)
    const noeud: NoeudXml = { nom: sansPrefixe(nomComplet), attrs: {}, enfants: [], texte: '' }

    if (espace > 0) {
      const reste = corps.slice(espace)
      RE_ATTR.lastIndex = 0
      let m: RegExpExecArray | null
      while ((m = RE_ATTR.exec(reste)) !== null) {
        const valeur = decoderEntites(m[3] ?? m[4] ?? '')
        noeud.attrs[sansPrefixe(m[1])] = valeur
        // OpenDocument pose sur un même élément `draw:style-name` et
        // `presentation:style-name` : le nom complet départage.
        if (mixte && m[1].includes(':')) noeud.attrs[m[1]] = valeur
      }
    }

    pile[pile.length - 1].enfants.push(noeud)
    if (!autoFermante) pile.push(noeud)
  }

  return racine
}

/** Enfants directs portant ce nom. */
export function enf(n: NoeudXml | null | undefined, nom: string): NoeudXml[] {
  if (!n) return []
  return n.enfants.filter((e) => e.nom === nom)
}

/** Premier descendant en suivant un chemin d'enfants directs. */
export function prem(n: NoeudXml | null | undefined, ...chemin: string[]): NoeudXml | undefined {
  let courant: NoeudXml | null | undefined = n
  for (const nom of chemin) {
    if (!courant) return undefined
    courant = courant.enfants.find((e) => e.nom === nom)
  }
  return courant ?? undefined
}

export function att(n: NoeudXml | null | undefined, nom: string): string | undefined {
  return n?.attrs[nom]
}

/** Tous les descendants portant ce nom, dans l'ordre du document. */
export function tous(n: NoeudXml | null | undefined, nom: string, acc: NoeudXml[] = []): NoeudXml[] {
  if (!n) return acc
  for (const e of n.enfants) {
    if (e.nom === nom) acc.push(e)
    tous(e, nom, acc)
  }
  return acc
}

/** Vrai s'il existe au moins un descendant portant ce nom. */
export function existe(n: NoeudXml | null | undefined, nom: string): boolean {
  if (!n) return false
  for (const e of n.enfants) {
    if (e.nom === nom) return true
    if (existe(e, nom)) return true
  }
  return false
}

export function nombre(v: string | undefined, defaut: number): number {
  if (v === undefined) return defaut
  const n = Number.parseFloat(v)
  return Number.isFinite(n) ? n : defaut
}

/** Attribut booléen OOXML : absent vaut vrai sur `<w:b/>`, `0`/`false` vaut faux. */
function vraiOoxml(v: string | undefined): boolean {
  if (v === undefined) return true
  return v !== '0' && v !== 'false' && v !== 'off'
}

/* ------------------------------------------------------------------ */
/* Texte : assainissement WinAnsi                                       */
/* ------------------------------------------------------------------ */

/**
 * Points de code hors Latin-1 que WinAnsi (Windows-1252) sait malgré tout
 * représenter : guillemets et apostrophes typographiques, tirets, etc.
 * Même liste que dans `attestation.ts`, dupliquée à dessein pour que cette
 * bibliothèque reste autonome (elle est chargée à la demande, sans traîner
 * le module des attestations dans son lot).
 */
const WIN_ANSI_EXTRA = new Set<number>([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030, 0x0160, 0x2039, 0x0152,
  0x017d, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, 0x02dc, 0x2122, 0x0161, 0x203a,
  0x0153, 0x017e, 0x0178,
])

const REPLIS: Record<string, string> = {
  '\u2010': '-',
  '\u2011': '-',
  '\u2012': '-',
  '\u2015': '-',
  '\u2032': "'",
  '\u2033': '"',
  '\u2009': ' ',
  '\u202f': ' ',
  '\u200b': '',
  '\uf0b7': '\u2022',
  '\uf0a7': '-',
  '\t': ' ',
}

/**
 * Pictogrammes (émojis), sélecteurs de variante et liant sans chasse : sans
 * équivalent dans les polices standard, ils sont retirés sans bruit plutôt
 * que remplacés par un « ? » qui ferait croire à une coquille.
 */
const RE_PICTOGRAMME = /[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\u{FE00}-\u{FE0F}\u200D\u20E3]/u

/**
 * Caractères remplacés par « ? » depuis le début de la conversion en cours :
 * au-delà de zéro, la page prévient que l'alphabet n'est pas couvert (grec,
 * cyrillique, chinois…). Remis à zéro par `officeToPdf`.
 */
let caracteresRemplaces = 0

export function assainir(texte: string): string {
  let out = ''
  for (const ch of texte) {
    const code = ch.codePointAt(0) ?? 0
    if (code === 0x0a || (code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff)) {
      out += ch
      continue
    }
    if (WIN_ANSI_EXTRA.has(code)) {
      out += ch
      continue
    }
    const repli = REPLIS[ch]
    if (repli !== undefined) {
      out += repli
      continue
    }
    if (RE_PICTOGRAMME.test(ch)) continue
    caracteresRemplaces++
    out += '?'
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Texte : repli sur les polices Noto (latin étendu, grec, cyrillique)   */
/* ------------------------------------------------------------------ */

/**
 * Repérage rapide (sans remplacement) d'un caractère que WinAnsi ne sait pas
 * dessiner mais que les polices Noto embarquées (voir `creerPolicesNoto`)
 * couvrent : latin étendu (polonais, tchèque, roumain, turc, hongrois…), grec,
 * cyrillique. Utilisé pour décider, avant même de lire le détail d'un
 * document, s'il faut charger ces polices.
 */
const RE_CARACTERES_NOTO = /[\u0100-\u024f\u1e00-\u1eff\u0370-\u03ff\u0400-\u04ff\u2070-\u218f]/

export function necessiteNoto(texte: string): boolean {
  return RE_CARACTERES_NOTO.test(texte)
}


function couvertParNoto(code: number): boolean {
  return (
    (code >= 0x0100 && code <= 0x024f) ||
    (code >= 0x1e00 && code <= 0x1eff) ||
    (code >= 0x0370 && code <= 0x03ff) ||
    (code >= 0x0400 && code <= 0x04ff) ||
    // Exposants et indices (⁴, ₂), monnaies (₹, ₽, ₿), symboles de lettres
    // (№, ℃) et fractions (⅓) : présents dans les trois polices Noto.
    (code >= 0x2070 && code <= 0x218f)
  )
}

/**
 * Comme `assainir`, mais garde les caractères que les polices Noto couvrent
 * au lieu de les remplacer par « ? » — seulement quand `notoOk` dit qu'une
 * police Noto de la bonne famille a effectivement été embarquée (sinon, même
 * repli qu'`assainir` : on ne pose jamais un caractère qu'aucune police
 * embarquée ne sait dessiner). Le second élément dit si le texte renvoyé a
 * besoin de cette police Noto pour être dessiné fidèlement.
 *
 * `garder` (voir `garderEcritures`) laisse passer l'arabe, l'hébreu, le
 * chinois, le japonais et le coréen quand leur police est embarquée : le
 * texte renvoyé doit alors être composé par `composerLignes` ou dessiné par
 * `dessinerTexte`, qui choisissent la police caractère par caractère.
 */
export function assainirTexte(texte: string, notoOk: boolean, garder?: (code: number) => boolean): { texte: string; noto: boolean } {
  let out = ''
  let noto = false
  for (const ch of texte) {
    const code = ch.codePointAt(0) ?? 0
    if (code === 0x0a || (code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff)) {
      out += ch
      continue
    }
    if (WIN_ANSI_EXTRA.has(code)) {
      out += ch
      continue
    }
    if (garder?.(code)) {
      out += ch
      continue
    }
    const repli = REPLIS[ch]
    if (repli !== undefined) {
      out += repli
      continue
    }
    if (RE_PICTOGRAMME.test(ch)) continue
    if (notoOk && couvertParNoto(code)) {
      out += ch
      noto = true
      continue
    }
    caracteresRemplaces++
    out += '?'
  }
  return { texte: out, noto }
}

/**
 * Filtre de `assainirTexte` pour les polices d'écritures de `pol` : un
 * caractère qu'une d'elles dessine, ou une marque de direction et un liant
 * (LRM, RLM, ZWNJ…) quand l'arabe ou l'hébreu sont chargés — lus par
 * l'algorithme bidirectionnel, jamais dessinés. `undefined` sans ces polices.
 */
export function garderEcritures(pol: Polices): ((code: number) => boolean) | undefined {
  const ec = pol.ecritures
  if (!ec) return undefined
  return (code) => ec.ecritureDe(code) !== null || (ec.bidi && classeEcriture(code) === 'controle')
}

/** Vrai si une police Noto est embarquée pour ce style précis (ou un repli de la même famille). */
export function notoDisponiblePour(pol: Polices, famille: Famille, gras: boolean, italique: boolean): boolean {
  return pol.obtenirNoto?.(famille, gras, italique) !== undefined
}

/**
 * Sanitise `brut` pour le fragment `f` et renvoie directement le morceau de
 * texte prêt à poser dans un paragraphe — c'est le cas le plus fréquent
 * (`{ k: 'txt', f, texte }`). `pol` sert seulement à vérifier qu'une police
 * Noto de la famille/graisse/style de `f` a été embarquée.
 */
export function morceauTexte(pol: Polices, f: Fragment, brut: string): Morceau {
  const notoOk = notoDisponiblePour(pol, f.famille ?? 'sans', f.gras, f.italique)
  const { texte, noto } = assainirTexte(brut, notoOk, garderEcritures(pol))
  return { k: 'txt', f: noto ? { ...f, secoursNoto: true } : f, texte }
}

/** Comme `morceauTexte`, pour un marqueur de liste ou de numérotation (`Paragraphe.marqueur`). */
export function marqueurTexte(pol: Polices, f: Fragment, brut: string): { texte: string; f: Fragment } {
  const notoOk = notoDisponiblePour(pol, f.famille ?? 'sans', f.gras, f.italique)
  const { texte, noto } = assainirTexte(brut, notoOk, garderEcritures(pol))
  return { texte, f: noto ? { ...f, secoursNoto: true } : f }
}

/* ------------------------------------------------------------------ */
/* Mise en page : polices, fragments, lignes                            */
/* ------------------------------------------------------------------ */

export interface Couleur {
  r: number
  g: number
  b: number
}

export const NOIR: Couleur = { r: 0.09, g: 0.09, b: 0.11 }
export const GRIS_GRILLE: Couleur = { r: 0.72, g: 0.72, b: 0.74 }
/** Couleur des liens cliquables, reprise des traitements de texte. */
export const BLEU_LIEN: Couleur = { r: 0.02, g: 0.35, b: 0.75 }

/**
 * Famille de police standard du PDF : Helvetica (sans empattement), Times
 * (avec empattement) ou Courier (chasse fixe). Toutes trois sont intégrées à
 * tout lecteur PDF : rien n'est téléchargé ni embarqué.
 */
export type Famille = 'sans' | 'serif' | 'mono'

/**
 * Polices du document, créées à la demande : un document tout en Helvetica
 * ne déclare pas les neuf autres.
 */
export interface Polices {
  obtenir(famille: Famille, gras: boolean, italique: boolean): PDFFont
  /**
   * Police Noto correspondante (voir `creerPolicesNoto`) : `undefined` si les
   * polices Noto n'ont pas été chargées pour ce document (aucun caractère
   * hors WinAnsi détecté, ou chargement impossible).
   */
  obtenirNoto?(famille: Famille, gras: boolean, italique: boolean): PDFFont | undefined
  /**
   * Polices de l'arabe, de l'hébreu, du chinois, du japonais et du coréen
   * (voir ecritures.ts) : absentes si le document n'en contient pas.
   */
  ecritures?: PolicesEcritures
}

type StandardFontsEnum = typeof import('pdf-lib').StandardFonts

/** Polices Noto déjà embarquées dans le document, par « famille:styles » (voir `creerPolicesNoto`). */
export type CachePolicesNoto = Map<string, PDFFont>

export function creerPolices(doc: PDFDocument, StandardFonts: StandardFontsEnum, notoCache?: CachePolicesNoto): Polices {
  const noms: Record<Famille, [string, string, string, string]> = {
    sans: [StandardFonts.Helvetica, StandardFonts.HelveticaBold, StandardFonts.HelveticaOblique, StandardFonts.HelveticaBoldOblique],
    serif: [StandardFonts.TimesRoman, StandardFonts.TimesRomanBold, StandardFonts.TimesRomanItalic, StandardFonts.TimesRomanBoldItalic],
    mono: [StandardFonts.Courier, StandardFonts.CourierBold, StandardFonts.CourierOblique, StandardFonts.CourierBoldOblique],
  }
  const cache = new Map<string, PDFFont>()
  const pol: Polices = {
    obtenir(famille, gras, italique) {
      const nom = noms[famille][(gras ? 1 : 0) + (italique ? 2 : 0)]
      let f = cache.get(nom)
      if (!f) {
        f = doc.embedStandardFont(nom as Parameters<PDFDocument['embedStandardFont']>[0])
        cache.set(nom, f)
      }
      return f
    },
  }
  if (notoCache) {
    pol.obtenirNoto = (famille, gras, italique) => {
      const style = `${gras ? 'B' : ''}${italique ? 'I' : ''}`
      // Repli dans l'ordre : le style exact, le romain (mono n'a pas
      // d'italique), puis n'importe quel style déjà embarqué pour la même
      // famille — mieux vaut une Noto un peu moins fidèle qu'un « ? ».
      return (
        notoCache.get(`${famille}:${style}`) ??
        notoCache.get(`${famille}:`) ??
        notoCache.get(`${famille}:B`) ??
        notoCache.get(`${famille}:I`) ??
        notoCache.get(`${famille}:BI`)
      )
    }
  }
  return pol
}

/** Fichiers de polices Noto (public/fonts/noto/), par famille puis par style (« » = romain). */
const FICHIERS_NOTO: Record<Famille, Record<string, string>> = {
  sans: { '': 'NotoSans-Regular.ttf', B: 'NotoSans-Bold.ttf', I: 'NotoSans-Italic.ttf', BI: 'NotoSans-BoldItalic.ttf' },
  serif: { '': 'NotoSerif-Regular.ttf', B: 'NotoSerif-Bold.ttf', I: 'NotoSerif-Italic.ttf', BI: 'NotoSerif-BoldItalic.ttf' },
  // Pas de chasse fixe italique chez Noto : une Mono penchée n'existe pas en instance statique.
  mono: { '': 'NotoSansMono-Regular.ttf', B: 'NotoSansMono-Bold.ttf' },
}

/** Octets d'un fichier de police Noto, ou `null` s'il est introuvable (réseau coupé, fichier absent). */
export type ChargeurOctetsNoto = (nomFichier: string) => Promise<Uint8Array | null>

/**
 * Charge et embarque (sous-ensemblées, `subset: true`) les polices Noto dont
 * `charger` renvoie les octets ; celles qu'il ne trouve pas sont simplement
 * absentes du cache renvoyé — `Polices.obtenirNoto` s'en accommode (repli sur
 * une autre police Noto de la même famille, ou sur la police standard). Doit
 * être appelée avant `creerPolices`, seulement quand `necessiteNoto` (ou
 * l'équivalent pour une archive, `contientCaracteresNoto`) a répondu vrai :
 * jamais au premier affichage.
 */
export async function creerPolicesNoto(doc: PDFDocument, fontkit: unknown, charger: ChargeurOctetsNoto): Promise<CachePolicesNoto> {
  doc.registerFontkit(fontkit as Parameters<PDFDocument['registerFontkit']>[0])
  const cache: CachePolicesNoto = new Map()
  // Les dix fichiers sont demandés d'un coup : en série, leur attente
  // s'additionnait (près de 7 Mo) avant la première page.
  const demandes = (Object.keys(FICHIERS_NOTO) as Famille[]).flatMap((famille) =>
    Object.entries(FICHIERS_NOTO[famille]).map(([style, nomFichier]) => ({ famille, style, octets: charger(nomFichier) })),
  )
  for (const { famille, style, octets: promesse } of demandes) {
    const octets = await promesse
    if (!octets) continue
    try {
      cache.set(`${famille}:${style}`, await doc.embedFont(octets, { subset: true }))
    } catch {
      // Fichier corrompu ou illisible par fontkit : ce style reste absent
      // du cache, sans faire échouer les autres ni la conversion.
    }
  }
  return cache
}

/**
 * Chargeur par défaut des polices Noto : octets fournis (tests en Node, où
 * `fetch` n'a pas d'origine), sinon `fetch` sur l'origine du site — jamais un
 * autre domaine. `fournies` vient de `OptionsOfficeToPdf.policesNoto`.
 */
export async function chargerOctetsNotoParDefaut(nomFichier: string, fournies?: Map<string, Uint8Array>): Promise<Uint8Array | null> {
  const injecte = fournies?.get(nomFichier)
  if (injecte) return injecte
  if (typeof fetch !== 'function') return null
  try {
    const reponse = await fetch(`/fonts/noto/${nomFichier}`)
    if (!reponse.ok) return null
    return new Uint8Array(await reponse.arrayBuffer())
  } catch {
    return null
  }
}

/**
 * Balaye toutes les parties XML d'une archive Office/OpenDocument — avant
 * même d'analyser la structure du document — pour décider quelles polices
 * charger : vrai s'il faut les polices Noto (caractère hors WinAnsi du latin
 * étendu, du grec, du cyrillique) ; `ecritures` reçoit ce que demandent
 * l'arabe, l'hébreu, le chinois, le japonais et le coréen. Les parties
 * binaires (images…) ne sont pas lues.
 */
export async function analyserArchive(zip: JSZipType, ecritures: BesoinsEcritures): Promise<boolean> {
  let noto = false
  for (const [nom, entree] of Object.entries(zip.files)) {
    // Parties XML d'Office et d'OpenDocument, XHTML et métadonnées d'un EPUB.
    if (entree.dir || !/\.(xml|rels|xhtml|html|htm|opf|ncx)$/i.test(nom)) continue
    const brut = await entree.async('string')
    const texte = brut.includes('&#') ? decoderEntites(brut) : brut
    if (!noto && necessiteNoto(texte)) noto = true
    analyserEcritures(texte, ecritures)
  }
  return noto
}

/**
 * Retire du PDF les polices embarquées qu'aucune page n'utilise : le gras
 * chinois d'un document sans gras, une police Noto d'un style absent… Une
 * police réduite vide pèse quelques Ko, une police chinoise réduite aux
 * caractères d'un long document plusieurs centaines. Une police est « utilisée »
 * quand une page la déclare dans ses ressources (pdf-lib le fait à chaque
 * `drawText`).
 */
function elaguerPolices(doc: PDFDocument, lib: typeof import('pdf-lib')): void {
  const utilisees = new Set<string>()
  for (const page of doc.getPages()) {
    const polices = page.node.Resources()?.lookup(lib.PDFName.of('Font'))
    if (polices instanceof lib.PDFDict) for (const [, ref] of polices.entries()) utilisees.add(ref.toString())
  }
  const interne = doc as unknown as { fonts: PDFFont[] }
  interne.fonts = interne.fonts.filter((f) => utilisees.has(f.ref.toString()))
}

/**
 * Famille standard la plus proche d'une police nommée dans le document. Les
 * polices à chasse fixe et à empattement sont reconnues à leur nom ; tout le
 * reste (Calibri, Arial, Aptos, Liberation Sans…) retombe sur Helvetica.
 */
export function familleDePolice(nom: string | undefined): Famille | undefined {
  if (!nom) return undefined
  const n = nom.toLowerCase()
  if (/courier|consol|mono|menlo|monaco|lucida console|lucida sans typewriter|source code|fira code|inconsolata|cousine|ocr[- ]?[ab]/.test(n)) return 'mono'
  if (/sans/.test(n)) return 'sans'
  if (/times|georgia|garamond|cambria|antiqua|palatino|serif|minion|baskerville|bodoni|caslon|century|constantia|tinos|merriweather|charter|didot|sabon|bembo|utopia|charis|book|rockwell|perpetua|goudy|lora|playfair|crimson|pt serif|noto serif|droid serif|linux libertine|libertinus|gelasio|caladea/.test(n)) {
    return 'serif'
  }
  return 'sans'
}

/** Un morceau de texte homogène : même corps, même graisse, même couleur. */
export interface Fragment {
  taille: number
  gras: boolean
  italique: boolean
  souligne: boolean
  couleur: Couleur
  /** Helvetica si absent. */
  famille?: Famille
  /** Texte barré (révision, Markdown ~~…~~). */
  barre?: boolean
  /** Adresse d'un lien cliquable (http, https, mailto). */
  lien?: string
  /**
   * Vrai si `assainirTexte` a gardé, dans le texte de ce fragment, un
   * caractère hors WinAnsi que les polices Noto embarquées savent dessiner
   * (latin étendu, grec, cyrillique) : `police()` bascule alors sur la police
   * Noto de même famille/graisse/style plutôt que sur la police standard.
   */
  secoursNoto?: boolean
  /**
   * Écriture du texte, posée par `composerLignes` quand il découpe un
   * paragraphe par police : arabe, hébreu, chinois, japonais ou coréen.
   */
  ecriture?: Ecriture
  /**
   * Niveau bidirectionnel du texte (impair = de droite à gauche), posé par
   * `composerLignes` dans un paragraphe qui contient de l'arabe ou de
   * l'hébreu ; absent ailleurs.
   */
  niveau?: number
}

export function police(p: Polices, f: Fragment): PDFFont {
  if (f.ecriture) {
    const e = p.ecritures?.obtenir(f.ecriture, f.famille === 'serif', f.gras)
    if (e) return e
  }
  if (f.secoursNoto) {
    const n = p.obtenirNoto?.(f.famille ?? 'sans', f.gras, f.italique)
    if (n) return n
  }
  return p.obtenir(f.famille ?? 'sans', f.gras, f.italique)
}

/**
 * pdf-lib mesure les polices standard avec les paires de crénage de l'AFM
 * (« Ye », « Ta », « AV »…) mais les dessine sans : un mot mesuré trop
 * court mangeait le blanc qui le suit (« Yerevan (» collé). Mesure glyphe
 * par glyphe, comme au dessin. `null` pour une police embarquée (fontkit).
 */
function largeurStandardSansCrenage(police: PDFFont, texte: string, taille: number): number | null {
  const emb = (
    police as unknown as {
      embedder?: {
        widthOfGlyph?: (nom: string) => number
        encodeTextAsGlyphs?: (t: string) => { name: string }[]
        font?: { getXAxisKerningForPair?: unknown }
      }
    }
  ).embedder
  if (!emb?.widthOfGlyph || !emb.encodeTextAsGlyphs || !emb.font?.getXAxisKerningForPair) return null
  let total = 0
  for (const g of emb.encodeTextAsGlyphs(texte)) total += emb.widthOfGlyph(g.name)
  return (total * taille) / 1000
}

export function largeurDe(p: Polices, f: Fragment, texte: string): number {
  if (estEcriturePositionnee(f.ecriture) && p.ecritures) return p.ecritures.largeur(police(p, f), texte, f.taille)
  const pf = police(p, f)
  return largeurStandardSansCrenage(pf, texte, f.taille) ?? pf.widthOfTextAtSize(texte, f.taille)
}

/**
 * `gauche-fixe` : bord gauche physique, même dans un paragraphe de droite à
 * gauche (alignement « à la fin » de Word) — là où `gauche` veut dire « au
 * début » et devient droite dans un paragraphe arabe ou hébreu.
 */
export type Alignement = 'gauche' | 'centre' | 'droite' | 'justifie' | 'gauche-fixe'

/** Contenu d'un paragraphe, avant toute décision de mise en page. */
export type Morceau =
  | { k: 'txt'; f: Fragment; texte: string }
  | { k: 'tab' }
  | { k: 'br' }
  | { k: 'sautPage' }
  | { k: 'img'; image: PDFImage; largeur: number; hauteur: number }

export interface Paragraphe {
  morceaux: Morceau[]
  alignement: Alignement
  /** Retrait gauche en points. */
  retrait: number
  /** Retrait de première ligne, en points (négatif = retrait suspendu). */
  retraitPremiere: number
  espaceAvant: number
  espaceApres: number
  /**
   * Puce ou numéro déjà calculé, dessiné dans la marge du retrait. `coche`
   * dessine une case (liste de tâches) au lieu du texte : cochée si vrai.
   */
  marqueur?: { texte: string; f: Fragment; coche?: boolean }
  sautPageAvant: boolean
  interligne: number
  /** Niveau de titre (1 = le plus haut), pour les signets du PDF. */
  titre?: number
  /** Filet vertical dans la marge gauche (citation). */
  filet?: Couleur
  /**
   * Sens imposé par le document (Word : w:bidi ; HTML : dir) ; sinon déduit
   * du premier caractère fort du paragraphe (voir `sensParagraphe`).
   */
  direction?: 'ltr' | 'rtl'
}

export function fragmentDefaut(taille = 11): Fragment {
  return { taille, gras: false, italique: false, souligne: false, couleur: NOIR }
}

export function paragrapheVide(): Paragraphe {
  return {
    morceaux: [],
    alignement: 'gauche',
    retrait: 0,
    retraitPremiere: 0,
    espaceAvant: 0,
    espaceApres: 6,
    sautPageAvant: false,
    interligne: 1.15,
  }
}

export interface ElementLigne {
  f: Fragment
  texte: string
  /** Blanc à laisser avant l'élément (espace, tabulation). */
  decalage: number
  largeur: number
  /** Le décalage vient d'une espace entre deux mots : il s'élargit quand la ligne est justifiée. */
  espace?: boolean
  /** Niveau bidirectionnel de l'élément (voir `Fragment.niveau`). */
  niveau?: number
  /** Niveau bidirectionnel du blanc qui précède l'élément. */
  niveauAvant?: number
}

export interface Ligne {
  elements: ElementLigne[]
  largeur: number
  hauteur: number
  taille: number
  /** Nombre d'intervalles justifiables. */
  intervalles: number
  derniere: boolean
  /** Paragraphe de droite à gauche (arabe, hébreu) : aligné à droite par défaut, lu de droite à gauche. */
  rtl?: boolean
}

const ARRET_TABULATION = 36

/**
 * Découpe les morceaux de texte d'un paragraphe par police — standard ou
 * Noto, arabe, hébreu, chinois, japonais, coréen — et, si le paragraphe
 * contient de l'arabe ou de l'hébreu, par niveau bidirectionnel (algorithme
 * Unicode appliqué au paragraphe entier, pas mot par mot). Sans police
 * d'écriture chargée, les morceaux sont rendus tels quels : rien ne change
 * pour un document latin, grec ou cyrillique.
 */
function segmenterEcritures(
  morceaux: Morceau[],
  pol: Polices,
  direction?: 'ltr' | 'rtl',
): { morceaux: Morceau[]; rtl: boolean } {
  const ec = pol.ecritures
  if (!ec) return { morceaux, rtl: direction === 'rtl' }

  // Texte logique du paragraphe : l'algorithme bidirectionnel lit le
  // paragraphe entier. Tabulation et saut de ligne gardent leur classe
  // (séparateur de segment, blanc) ; une image compte comme un objet neutre.
  let texte = ''
  const debuts: number[] = []
  for (const m of morceaux) {
    debuts.push(texte.length)
    if (m.k === 'txt') texte += m.texte
    else if (m.k === 'tab') texte += '\t'
    else if (m.k === 'br') texte += '\u2028'
    else texte += '\ufffc'
  }
  let aRtl = direction === 'rtl'
  let aEtendu = false
  for (const ch of texte) {
    const k = classeEcriture(ch.codePointAt(0)!)
    if (!k) continue
    aEtendu = true
    if (k === 'arabe' || k === 'hebreu') {
      aRtl = true
      break
    }
  }
  if (!aEtendu && !aRtl) return { morceaux, rtl: false }
  const niv = aRtl && ec.bidi ? niveauxBidi(texte, direction) : null

  const sortie: Morceau[] = []
  morceaux.forEach((m, i) => {
    if (m.k !== 'txt') {
      sortie.push(m)
      return
    }
    let courant = ''
    let ecriture: Ecriture | null = null
    let niveau = -1
    const pousser = () => {
      if (courant === '') return
      const f: Fragment = { ...m.f }
      if (ecriture) f.ecriture = ecriture
      else delete f.ecriture
      if (niv) f.niveau = niveau
      sortie.push({ k: 'txt', f, texte: courant })
      courant = ''
    }
    let j = debuts[i]
    for (const ch of m.texte) {
      const c = ch.codePointAt(0)!
      const n = niv ? niv.niveaux[j] : 0
      j += ch.length
      const k = classeEcriture(c)
      if (k === 'controle') {
        // Marques de direction : lues par l'algorithme, jamais dessinées.
        // Liants (ZWNJ d'un mot persan, ZWJ) : gardés dans le mot arabe dont
        // la police les connaît, pour la mise en forme contextuelle. Sans ce
        // glyphe, un ZWNJ coupe le mot en deux passages collés : dessinés
        // séparément, ils ne se lient pas (« می‌خواهم » reste en deux).
        if ((c === 0x200c || c === 0x200d) && ecriture && courant !== '' && ec.aGlyphe(ecriture, c)) courant += ch
        else if (c === 0x200c) pousser()
        continue
      }
      const e = k ? ec.ecritureDe(c) : null
      if (courant !== '' && (e !== ecriture || n !== niveau)) pousser()
      if (courant === '') {
        ecriture = e
        niveau = n
      }
      courant += ch
    }
    pousser()
  })
  return { morceaux: sortie, rtl: niv ? niv.base % 2 === 1 : aRtl && direction === 'rtl' }
}

/**
 * Découpe une suite de morceaux en lignes qui tiennent dans `largeurMax`.
 * Un mot plus large que la ligne entière est coupé caractère par caractère
 * plutôt que de déborder de la page. Le chinois et le japonais, écrits sans
 * espace, se coupent entre deux caractères, selon les règles de ponctuation
 * (voir `unitesDeCoupure`). `direction` impose le sens d'un paragraphe ; par
 * défaut, il est déduit de son premier caractère fort (arabe, hébreu : de
 * droite à gauche).
 */
export function composerLignes(
  morceauxBruts: Morceau[],
  pol: Polices,
  largeurMax: number,
  interligne: number,
  direction?: 'ltr' | 'rtl',
): Ligne[] {
  const { morceaux, rtl } = segmenterEcritures(morceauxBruts, pol, direction)
  const lignes: Ligne[] = []
  let elements: ElementLigne[] = []
  let x = 0
  let attente = 0
  let intervalles = 0
  // Corps du dernier fragment rencontré : une ligne vide (paragraphe vide,
  // double saut de ligne) prend la hauteur du texte qui l'entoure, pas 11 pt.
  let tailleCourante = 11

  const pousser = (derniere: boolean) => {
    if (elements.length === 0 && !derniere) {
      lignes.push({
        elements: [],
        largeur: 0,
        hauteur: tailleCourante * interligne,
        taille: tailleCourante,
        intervalles: 0,
        derniere: false,
        rtl,
      })
      return
    }
    const taille = elements.length > 0 ? elements.reduce((m, e) => Math.max(m, e.f.taille), 0) : tailleCourante
    lignes.push({
      elements,
      largeur: x,
      hauteur: taille * interligne,
      taille,
      intervalles,
      derniere,
      rtl,
    })
    elements = []
    x = 0
    attente = 0
    intervalles = 0
  }

  // Niveau bidirectionnel du dernier blanc rencontré (voir `ElementLigne.niveauAvant`).
  let niveauEspace: number | undefined

  const ajouterMot = (f: Fragment, texte: string, espaceAvant: boolean) => {
    const largeur = largeurDe(pol, f, texte)
    const espace = espaceAvant && elements.length > 0 ? largeurDe(pol, f, ' ') : 0
    const avance = attente + espace
    const el: ElementLigne = { f, texte, decalage: avance, largeur }
    if (espace > 0) el.espace = true
    if (f.niveau !== undefined) {
      el.niveau = f.niveau
      if (avance > 0) el.niveauAvant = niveauEspace ?? f.niveau
    }
    if (elements.length > 0 && x + avance + largeur > largeurMax + 0.01) {
      // Mot collé au précédent, sans blanc ni tabulation (« **gras**, »,
      // ou 文 suivi de 。) : la ligne ne se coupe là qu'entre deux caractères
      // chinois ou japonais, si le kinsoku le permet. Sinon le groupe collé
      // passe entier à la ligne suivante, comme dans un traitement de texte
      // — sauf s'il occupe déjà toute la ligne.
      let reportes: ElementLigne[] = []
      if (avance === 0 && !coupurePermise(elements[elements.length - 1].texte, texte)) {
        let debut = elements.length - 1
        while (debut > 0 && elements[debut].decalage === 0 && !coupurePermise(elements[debut - 1].texte, elements[debut].texte)) debut--
        if (debut > 0) {
          reportes = elements.splice(debut)
          x = elements.reduce((s, e) => s + e.decalage + e.largeur, 0)
          intervalles = elements.filter((e, k) => k > 0 && e.espace).length
        }
      }
      pousser(false)
      if (reportes.length > 0) {
        reportes[0] = { ...reportes[0], decalage: 0, espace: undefined, niveauAvant: undefined }
        elements = reportes
        x = reportes.reduce((s, e) => s + e.decalage + e.largeur, 0)
        intervalles = reportes.filter((e, k) => k > 0 && e.espace).length
      }
      el.decalage = 0
      delete el.espace
      delete el.niveauAvant
      elements.push(el)
      x += largeur
      return
    }
    if (el.espace) intervalles++
    elements.push(el)
    x += avance + largeur
    attente = 0
  }

  // Le blanc qui sépare deux mots peut se trouver à la fin d'un morceau et le
  // mot suivant dans le morceau d'après : l'attente traverse donc les morceaux.
  let espaceEnAttente = false

  for (const m of morceaux) {
    if (m.k === 'br') {
      pousser(false)
      espaceEnAttente = false
      continue
    }
    if (m.k === 'tab') {
      const cible = (Math.floor((x + attente) / ARRET_TABULATION) + 1) * ARRET_TABULATION
      attente = Math.max(attente, cible - x)
      continue
    }
    if (m.k !== 'txt') continue
    tailleCourante = m.f.taille

    // Découpe sur les blancs en gardant l'information « il y avait un blanc ».
    const parts = m.texte.split(/(\s+)/)
    for (const part of parts) {
      if (part === '') continue
      if (/^\s+$/.test(part)) {
        espaceEnAttente = true
        niveauEspace = m.f.niveau
        continue
      }
      for (const unite of unitesDeCoupure(part)) {
        let mot = unite
        // Un mot trop long pour une ligne entière est coupé plutôt que rogné.
        while (largeurDe(pol, m.f, mot) > largeurMax && mot.length > 1) {
          let coupe = 1
          while (coupe < mot.length && largeurDe(pol, m.f, mot.slice(0, coupe + 1)) <= largeurMax) {
            coupe++
          }
          ajouterMot(m.f, mot.slice(0, coupe), espaceEnAttente)
          espaceEnAttente = false
          mot = mot.slice(coupe)
          pousser(false)
        }
        ajouterMot(m.f, mot, espaceEnAttente)
        espaceEnAttente = false
      }
    }
  }

  pousser(true)
  return lignes
}

/* ------------------------------------------------------------------ */
/* Contexte de pagination                                               */
/* ------------------------------------------------------------------ */

export interface Cadre {
  largeur: number
  hauteur: number
  margeG: number
  margeD: number
  margeH: number
  margeB: number
}

/** Titre rencontré pendant le rendu : devient un signet du PDF. */
export interface TitreRendu {
  texte: string
  niveau: number
  page: number
}

/** Zone cliquable relevée pendant le rendu, posée en annotation à la fin. */
export interface LienRendu {
  page: PDFPage
  x1: number
  y1: number
  x2: number
  y2: number
  url: string
}

/** Ce que le rendu relève pour le document entier : signets et liens. */
export interface Collecte {
  titres: TitreRendu[]
  liens: LienRendu[]
}

export interface Contexte {
  doc: PDFDocument
  pol: Polices
  cadre: Cadre
  page: PDFPage
  y: number
  /** pdf-lib chargé à la demande (voir bibliotheques.ts) : porté par le contexte plutôt que réimporté. */
  rgb: RgbFn
  /** Titres relevés (signets), si l'appelant les collecte. */
  titres?: TitreRendu[]
  /** Liens relevés, si l'appelant les collecte. */
  liens?: LienRendu[]
  /**
   * Cadre fixe (diapositive, en-tête, pied de page) : le texte qui ne tient
   * plus est coupé au lieu d'ouvrir une nouvelle page.
   */
  coupe?: boolean
}

export const A4_L = 595.28
export const A4_H = 841.89

export function cadreA4(marge = 70.9): Cadre {
  return { largeur: A4_L, hauteur: A4_H, margeG: marge, margeD: marge, margeH: marge, margeB: marge }
}

export function largeurUtile(c: Cadre): number {
  return c.largeur - c.margeG - c.margeD
}

export function nouvellePage(ctx: Contexte): void {
  ctx.page = ctx.doc.addPage([ctx.cadre.largeur, ctx.cadre.hauteur])
  ctx.y = ctx.cadre.hauteur - ctx.cadre.margeH
}

export function pageVide(ctx: Contexte): boolean {
  return ctx.y >= ctx.cadre.hauteur - ctx.cadre.margeH - 0.01
}

/** Réserve `hauteur` points, en changeant de page si nécessaire. */
export function reserver(ctx: Contexte, hauteur: number): void {
  if (ctx.y - hauteur < ctx.cadre.margeB && !pageVide(ctx)) nouvellePage(ctx)
}

/**
 * Dessine une ligne composée. `xGauche` est le bord gauche de la colonne de
 * texte ; la ligne descend le curseur vertical du contexte.
 */
export function dessinerLigne(
  ctx: Contexte,
  ligne: Ligne,
  xGauche: number,
  largeurColonne: number,
  alignement: Alignement,
): void {
  ctx.y -= ligne.hauteur
  const base = ctx.y + ligne.hauteur * 0.22
  if (ligne.elements.length === 0) return
  poserLigne(ctx.page, ctx.pol, ctx.rgb, ligne, xGauche, base, largeurColonne, alignement, ctx.liens)
}

/** Texte à passer à pdf-lib pour qu'un élément s'affiche dans le sens de son niveau bidirectionnel. */
function texteVisuel(el: ElementLigne): string {
  const impair = (el.niveau ?? 0) % 2 === 1
  let t = el.texte
  if (impair) t = Array.from(t, miroir).join('')
  // fontkit retourne seul un mot arabe ou hébreu ; tout le reste est posé
  // dans l'ordre reçu. Quand ce n'est pas le sens voulu — ponctuation d'un
  // passage de droite à gauche, chiffres arabo-indiens d'un nombre qui se
  // lit de gauche à droite —, le texte est retourné d'avance.
  if (impair !== fontkitRetourne(t)) t = Array.from(t).reverse().join('')
  return t
}

/**
 * Pose les éléments d'une ligne à partir de `xGauche`, sur la ligne de base
 * `base`. Dans un paragraphe qui contient de l'arabe ou de l'hébreu, les
 * éléments et les blancs qui les séparent sont d'abord remis dans l'ordre
 * visuel (règle L2 de l'algorithme bidirectionnel : chaque suite de niveau
 * au moins k est retournée, du plus haut niveau au plus bas niveau impair).
 */
function poserLigne(
  page: PDFPage,
  pol: Polices,
  rgb: RgbFn,
  ligne: Ligne,
  xGauche: number,
  base: number,
  largeurColonne: number,
  alignementDemande: Alignement,
  liens?: LienRendu[],
  opacite?: number,
): void {
  // Un paragraphe de droite à gauche commence à droite : l'alignement « à
  // gauche » par défaut des traitements de texte y devient « au début ».
  const alignement = ligne.rtl && alignementDemande === 'gauche' ? 'droite' : alignementDemande
  let decalageInitial = 0
  let supplement = 0
  if (alignement === 'centre') decalageInitial = (largeurColonne - ligne.largeur) / 2
  else if (alignement === 'droite') decalageInitial = largeurColonne - ligne.largeur
  else if (alignement === 'justifie' && !ligne.derniere && ligne.intervalles > 0) {
    supplement = (largeurColonne - ligne.largeur) / ligne.intervalles
  } else if (alignement === 'justifie' && ligne.rtl) {
    decalageInitial = largeurColonne - ligne.largeur
  }
  if (decalageInitial < 0) decalageInitial = 0
  if (supplement < 0) supplement = 0

  const bidi = ligne.elements.some((e) => e.niveau !== undefined)
  if (bidi) {
    poserLigneBidi(page, pol, rgb, ligne, xGauche + decalageInitial, base, supplement, liens, opacite)
    return
  }

  let x = xGauche + decalageInitial
  let precedent: ElementLigne | undefined
  let finPrecedent = 0
  for (const el of ligne.elements) {
    x += el.decalage
    if (el.decalage > 0 && supplement > 0) x += supplement
    const f = el.f
    // Soulignement continu d'un mot à l'autre (lien de plusieurs mots),
    // comme dans un traitement de texte : le blanc est souligné aussi.
    if (precedent && el.decalage > 0 && f.souligne && precedent.f.souligne && precedent.f.lien === f.lien && precedent.f.couleur === f.couleur) {
      page.drawLine({
        start: { x: finPrecedent, y: base - f.taille * 0.12 },
        end: { x, y: base - f.taille * 0.12 },
        thickness: Math.max(0.4, f.taille * 0.05),
        color: rgb(f.couleur.r, f.couleur.g, f.couleur.b),
      })
    }
    poserElement(page, pol, rgb, el, el.texte, x, base, liens, opacite)
    x += el.largeur
    precedent = el
    finPrecedent = x
  }
}

function poserLigneBidi(
  page: PDFPage,
  pol: Polices,
  rgb: RgbFn,
  ligne: Ligne,
  x0: number,
  base: number,
  supplement: number,
  liens?: LienRendu[],
  opacite?: number,
): void {
  const niveauBase = ligne.rtl ? 1 : 0
  type Case = { el?: ElementLigne; largeur: number; niveau: number }
  const cases: Case[] = []
  ligne.elements.forEach((el, i) => {
    if (el.decalage > 0) {
      const largeur = el.decalage + (el.espace && supplement > 0 ? supplement : 0)
      // Blanc de tête de ligne (tabulation) : niveau du paragraphe.
      const niveau = i === 0 ? niveauBase : (el.niveauAvant ?? Math.min(el.niveau ?? niveauBase, ligne.elements[i - 1].niveau ?? niveauBase))
      cases.push({ largeur, niveau })
    }
    cases.push({ el, largeur: el.largeur, niveau: el.niveau ?? niveauBase })
  })
  const plusHaut = cases.reduce((m, c) => Math.max(m, c.niveau), 0)
  const plusBasImpair = cases.reduce((m, c) => (c.niveau % 2 === 1 ? Math.min(m, c.niveau) : m), Infinity)
  for (let k = plusHaut; k >= plusBasImpair && k >= 1; k--) {
    let i = 0
    while (i < cases.length) {
      if (cases[i].niveau < k) {
        i++
        continue
      }
      let j = i
      while (j < cases.length && cases[j].niveau >= k) j++
      const suite = cases.slice(i, j).reverse()
      cases.splice(i, j - i, ...suite)
      i = j
    }
  }
  let x = x0
  for (const c of cases) {
    if (c.el) poserElement(page, pol, rgb, c.el, texteVisuel(c.el), x, base, liens, opacite)
    x += c.largeur
  }
}

/** Dessine un élément (texte, soulignement, barré) et relève sa zone de lien. */
function poserElement(
  page: PDFPage,
  pol: Polices,
  rgb: RgbFn,
  el: ElementLigne,
  texte: string,
  x: number,
  base: number,
  liens?: LienRendu[],
  opacite?: number,
): void {
  const f = el.f
  if (estEcriturePositionnee(f.ecriture) && pol.ecritures) {
    pol.ecritures.dessinerPositionne(page, police(pol, f), texte, x, base, f.taille, rgb(f.couleur.r, f.couleur.g, f.couleur.b), opacite)
  } else {
    page.drawText(texte, {
      x,
      y: base,
      size: f.taille,
      font: police(pol, f),
      color: rgb(f.couleur.r, f.couleur.g, f.couleur.b),
      opacity: opacite,
    })
  }
  if (f.souligne) {
    page.drawLine({
      start: { x, y: base - f.taille * 0.12 },
      end: { x: x + el.largeur, y: base - f.taille * 0.12 },
      thickness: Math.max(0.4, f.taille * 0.05),
      color: rgb(f.couleur.r, f.couleur.g, f.couleur.b),
    })
  }
  if (f.barre) {
    page.drawLine({
      start: { x, y: base + f.taille * 0.3 },
      end: { x: x + el.largeur, y: base + f.taille * 0.3 },
      thickness: Math.max(0.4, f.taille * 0.05),
      color: rgb(f.couleur.r, f.couleur.g, f.couleur.b),
    })
  }
  if (f.lien && liens) {
    // Un lien coupé en plusieurs mots forme plusieurs zones, une par mot :
    // le blanc entre deux mots d'un même lien est rattaché au mot suivant.
    const precedent = liens.at(-1)
    const x1 = x
    const y1 = base - f.taille * 0.25
    const y2 = base + f.taille * 0.9
    if (precedent && precedent.page === page && precedent.url === f.lien && Math.abs(precedent.y1 - y1) < 0.5 && x1 - precedent.x2 < f.taille) {
      precedent.x2 = x + el.largeur
    } else {
      liens.push({ page, x1, y1, x2: x + el.largeur, y2, url: f.lien })
    }
  }
}

/**
 * Largeur d'un texte d'une seule ligne (puce, numéro, ligne de code, en-tête),
 * quelle que soit son écriture : sans police d'écriture chargée, c'est la
 * mesure habituelle de la police du fragment.
 */
export function largeurTexte(pol: Polices, f: Fragment, texte: string): number {
  if (!pol.ecritures || !contientTexteEtendu(texte)) return largeurDe(pol, f, texte)
  const tete = /^\s*/.exec(texte)![0]
  const [l] = composerLignes([{ k: 'txt', f, texte }], pol, Infinity, 1)
  return (tete ? largeurDe(pol, f, tete) : 0) + (l?.largeur ?? 0)
}

/** Réglages de `dessinerTexte`. */
export interface OptionsTexte {
  /** Sens imposé ; par défaut, celui du premier caractère fort. */
  direction?: 'ltr' | 'rtl'
  /** Angle en degrés, sens trigonométrique, autour du point (`x`, `y`) — filigrane. */
  rotation?: number
  /** Opacité de 0 à 1. */
  opacite?: number
}

/**
 * Dessine un texte d'une seule ligne, sa ligne de base en (`x`, `y`), quelle
 * que soit son écriture : police choisie caractère par caractère, ordre
 * visuel de l'arabe et de l'hébreu. Les blancs de tête (indentation d'un
 * bloc de code) sont gardés ; ceux de l'intérieur valent une espace.
 */
export function dessinerTexte(
  page: PDFPage,
  pol: Polices,
  rgb: RgbFn,
  f: Fragment,
  texte: string,
  x: number,
  y: number,
  options: OptionsTexte = {},
): void {
  const { direction, rotation, opacite } = options
  const tourne = rotation !== undefined && rotation % 360 !== 0
  // Rotation : le repère entier tourne autour de (x, y), puis le texte est
  // posé à l'origine de ce repère — pour toutes les polices à la fois.
  const x0 = tourne ? 0 : x
  const y0 = tourne ? 0 : y
  if (tourne) {
    const a = (rotation! * Math.PI) / 180
    page.pushOperators(pushGraphicsState(), concatTransformationMatrix(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), x, y))
  }
  if (!pol.ecritures || !contientTexteEtendu(texte)) {
    page.drawText(texte, { x: x0, y: y0, size: f.taille, font: police(pol, f), color: rgb(f.couleur.r, f.couleur.g, f.couleur.b), opacity: opacite })
  } else {
    const tete = /^\s*/.exec(texte)![0]
    const [l] = composerLignes([{ k: 'txt', f, texte }], pol, Infinity, 1, direction)
    if (l && l.elements.length > 0) {
      poserLigne(page, pol, rgb, l, x0 + (tete ? largeurDe(pol, f, tete) : 0), y0, l.largeur, 'gauche', undefined, opacite)
    }
  }
  if (tourne) page.pushOperators(popGraphicsState())
}

/**
 * Opérateurs de contenu de pdf-lib pour la rotation de `dessinerTexte`,
 * posés au chargement de pdf-lib par `officeToPdf` ou `preparerPolices` :
 * le module ne l'importe pas statiquement.
 */
let pushGraphicsState: () => PDFOperator = () => {
  throw new Error('pdf-lib non chargé')
}
let popGraphicsState: () => PDFOperator = pushGraphicsState
let concatTransformationMatrix: (a: number, b: number, c: number, d: number, e: number, f: number) => PDFOperator = () => pushGraphicsState()

function retenirOperateurs(lib: typeof import('pdf-lib')): void {
  pushGraphicsState = lib.pushGraphicsState
  popGraphicsState = lib.popGraphicsState
  concatTransformationMatrix = lib.concatTransformationMatrix
}

/**
 * Polices prêtes à dessiner `textes` — ceux qu'un utilisateur tape : texte
 * d'un filigrane, format de numéro de page, valeurs d'un formulaire. Charge,
 * seulement si ces textes en ont besoin, les polices Noto (latin étendu,
 * grec, cyrillique) et celles des écritures (arabe, hébreu, chinois,
 * japonais, coréen — ces dernières téléchargées au premier usage, voir
 * ecritures.ts). À dessiner ensuite avec `dessinerTexte`, mesurer avec
 * `largeurTexte`, après passage par `assainirPour`.
 */
export async function preparerPolices(
  doc: PDFDocument,
  textes: string[],
  options: {
    policesNoto?: Map<string, Uint8Array>
    policesCjk?: Map<VarianteCjk, Uint8Array>
    wasmHarfbuzz?: ChargeurWasm
    onPolice?: (variante: VarianteCjk, recus: number, total: number) => void
  } = {},
): Promise<Polices> {
  const lib = await chargerPdfLib()
  retenirOperateurs(lib)
  const tout = textes.join('\n')
  const besoinNoto = necessiteNoto(tout)
  const besoins = analyserEcritures(tout)
  let notoCache: CachePolicesNoto | undefined
  let ecritures: PolicesEcritures | undefined
  if (besoinNoto || aBesoinEtendu(besoins)) {
    try {
      const fontkit = (await import('@pdf-lib/fontkit')).default
      doc.registerFontkit(fontkit)
      if (besoinNoto) notoCache = await creerPolicesNoto(doc, fontkit, (f) => chargerOctetsNotoParDefaut(f, options.policesNoto))
      if (aBesoinEtendu(besoins)) {
        if (besoins.arabe || besoins.hebreu) await chargerBidi()
        ecritures = await creerPolicesEcritures(doc, besoins, {
          chargerLocal: (f) => chargerOctetsNotoParDefaut(f, options.policesNoto),
          chargerCjk: async (v) => options.policesCjk?.get(v) ?? (await chargerPoliceCjk(v, (r, t) => options.onPolice?.(v, r, t))),
          chargerWasm: options.wasmHarfbuzz,
        })
      }
    } catch {
      // Réseau coupé : les polices standard restent, `assainirPour` remplace par « ? ».
    }
  }
  const pol = creerPolices(doc, lib.StandardFonts, notoCache)
  if (ecritures) pol.ecritures = ecritures
  return pol
}

/**
 * Texte prêt à dessiner avec `pol` pour le fragment `f` : ce qu'aucune police
 * chargée ne sait tracer devient « ? » (au lieu de faire échouer pdf-lib), et
 * le fragment bascule sur Noto si besoin. `remplaces` compte ces « ? ».
 */
export function assainirPour(pol: Polices, f: Fragment, brut: string): { texte: string; f: Fragment; remplaces: number } {
  const avant = caracteresRemplaces
  const { texte, f: fragment } = marqueurTexte(pol, f, brut)
  const remplaces = caracteresRemplaces - avant
  caracteresRemplaces = avant
  return { texte, f: fragment, remplaces }
}

/**
 * Une seule police pour tous ces textes, là où pdf-lib n'en accepte qu'une :
 * l'apparence d'un champ de formulaire. Chinois, japonais ou coréen si l'un
 * des textes en contient (la police Noto CJK, réduite à ces textes et à
 * l'ASCII, a aussi le latin) ; sinon arabe, hébreu, puis Noto Sans (latin
 * étendu, grec, cyrillique). `null` quand Helvetica suffit ou que la police
 * manque (réseau coupé). `couvre` dit si un caractère y est : sinon, le
 * remplacer par « ? » avant de le confier à pdf-lib. L'ordre de droite à
 * gauche n'est pas rétabli dans un champ : le lecteur PDF le fait.
 */
export async function policeUniquePour(
  doc: PDFDocument,
  textes: string[],
  options: { policesNoto?: Map<string, Uint8Array>; policesCjk?: Map<VarianteCjk, Uint8Array>; wasmHarfbuzz?: ChargeurWasm } = {},
): Promise<{ police: PDFFont; couvre: (code: number) => boolean } | null> {
  const tout = textes.join('\n')
  const besoins = analyserEcritures(tout)
  const avecJeu = (police: PDFFont) => {
    const jeu = new Set(police.getCharacterSet())
    return { police, couvre: (c: number) => jeu.has(c) }
  }
  try {
    const fontkit = (await import('@pdf-lib/fontkit')).default
    doc.registerFontkit(fontkit)
    const cjk = variantesCjk(besoins)[0]
    if (cjk) {
      const octets = options.policesCjk?.get(cjk) ?? (await chargerPoliceCjk(cjk))
      if (!octets) return null
      const codes = new Set<number>()
      for (let c = 0x20; c < 0x7f; c++) codes.add(c)
      for (const ch of tout) codes.add(ch.codePointAt(0)!)
      const [reduite] = await reduirePolice(octets, codes, [{ wght: 400 }], options.wasmHarfbuzz)
      return avecJeu(await doc.embedFont(reduite, { subset: false }))
    }
    const fichier = besoins.arabe ? 'IBMPlexSansArabic-Regular.ttf' : besoins.hebreu ? 'NotoSansHebrew-Regular.ttf' : necessiteNoto(tout) ? 'NotoSans-Regular.ttf' : null
    if (!fichier) return null
    const octets = await chargerOctetsNotoParDefaut(fichier, options.policesNoto)
    return octets ? avecJeu(await doc.embedFont(octets, { subset: true })) : null
  } catch {
    return null
  }
}

/** Le texte a-t-il un caractère qui demande une police d'écriture (ou une marque de direction) ? */
function contientTexteEtendu(texte: string): boolean {
  for (const ch of texte) if (classeEcriture(ch.codePointAt(0)!)) return true
  return false
}

/**
 * Sens d'un paragraphe : celui que le document impose, sinon celui de son
 * premier caractère fort — arabe ou hébreu : de droite à gauche ; toute
 * autre lettre : de gauche à droite (règle P2 de l'algorithme Unicode).
 * Toujours de gauche à droite quand ni l'arabe ni l'hébreu ne sont chargés.
 */
export function sensParagraphe(pol: Polices, p: Paragraphe): 'ltr' | 'rtl' {
  if (p.direction) return p.direction
  if (!pol.ecritures?.bidi) return 'ltr'
  for (const m of p.morceaux) {
    if (m.k !== 'txt') continue
    for (const ch of m.texte) {
      const k = classeEcriture(ch.codePointAt(0)!)
      if (k === 'arabe' || k === 'hebreu') return 'rtl'
      if (/\p{L}/u.test(ch)) return 'ltr'
    }
  }
  return 'ltr'
}

/** Rend un paragraphe dans la colonne de texte de la page, avec pagination. */
export function rendreParagraphe(ctx: Contexte, p: Paragraphe): void {
  if (p.sautPageAvant && !pageVide(ctx)) nouvellePage(ctx)

  // Un paragraphe de droite à gauche a son retrait, sa puce et son filet à droite.
  const sens = sensParagraphe(ctx.pol, p)
  const rtl = sens === 'rtl'
  const xColonne = ctx.cadre.margeG + (rtl ? 0 : p.retrait)
  const largeurColonne = Math.max(40, largeurUtile(ctx.cadre) - p.retrait)
  const bordDroit = ctx.cadre.largeur - ctx.cadre.margeD

  ctx.y -= p.espaceAvant

  // Les images se comportent comme des blocs à part : elles coupent le flux
  // de texte au lieu de s'insérer entre deux mots.
  const blocs: Morceau[][] = [[]]
  for (const m of p.morceaux) {
    if (m.k === 'img' || m.k === 'sautPage') {
      blocs.push([m])
      blocs.push([])
    } else {
      blocs[blocs.length - 1].push(m)
    }
  }

  let premiereLigneDuParagraphe = true
  for (const bloc of blocs) {
    if (bloc.length === 1 && bloc[0].k === 'img') {
      const img = bloc[0]
      const echelle = Math.min(1, largeurColonne / img.largeur)
      const l = img.largeur * echelle
      const h = img.hauteur * echelle
      reserver(ctx, h + 4)
      if (ctx.y - h < ctx.cadre.margeB) nouvellePage(ctx)
      ctx.y -= h
      let x = xColonne
      if (p.alignement === 'centre') x = xColonne + (largeurColonne - l) / 2
      else if (p.alignement === 'droite') x = xColonne + largeurColonne - l
      ctx.page.drawImage(img.image, { x, y: ctx.y, width: l, height: h })
      ctx.y -= 4
      continue
    }
    if (bloc.length === 1 && bloc[0].k === 'sautPage') {
      if (!pageVide(ctx)) nouvellePage(ctx)
      continue
    }
    if (bloc.length === 0) continue

    const lignes = composerLignes(bloc, ctx.pol, largeurColonne, p.interligne, sens)
    for (const ligne of lignes) {
      if (ctx.y - ligne.hauteur < ctx.cadre.margeB) {
        // Cadre fixe : ce qui dépasse est coupé, sans page supplémentaire.
        if (ctx.coupe) {
          ctx.y = ctx.cadre.margeB
          return
        }
        nouvellePage(ctx)
      }
      const premiere = premiereLigneDuParagraphe
      premiereLigneDuParagraphe = false
      if (premiere && p.titre !== undefined && ctx.titres) {
        const texte = p.morceaux
          .map((m) => (m.k === 'txt' ? m.texte : m.k === 'tab' || m.k === 'br' ? ' ' : ''))
          .join('')
          .replace(/\s+/g, ' ')
          .trim()
        if (texte) ctx.titres.push({ texte, niveau: p.titre, page: ctx.doc.getPageCount() - 1 })
      }
      if (premiere && p.marqueur) {
        // Marqueur de liste : posé dans le retrait suspendu, à gauche du texte.
        const f = p.marqueur.f
        const yLigne = ctx.y - ligne.hauteur + ligne.hauteur * 0.22
        const couleur = ctx.rgb(f.couleur.r, f.couleur.g, f.couleur.b)
        if (p.marqueur.coche !== undefined) {
          // Case de liste de tâches, dessinée : aucune police standard n'a ☐.
          const c = f.taille * 0.72
          const xc = rtl ? Math.min(bordDroit - c, xColonne + largeurColonne + 6) : Math.max(ctx.cadre.margeG, xColonne - c - 6)
          ctx.page.drawRectangle({ x: xc, y: yLigne - c * 0.08, width: c, height: c, borderWidth: 0.7, borderColor: couleur })
          if (p.marqueur.coche) {
            ctx.page.drawLine({ start: { x: xc + c * 0.2, y: yLigne + c * 0.45 }, end: { x: xc + c * 0.42, y: yLigne + c * 0.18 }, thickness: 1, color: couleur })
            ctx.page.drawLine({ start: { x: xc + c * 0.42, y: yLigne + c * 0.18 }, end: { x: xc + c * 0.84, y: yLigne + c * 0.8 }, thickness: 1, color: couleur })
          }
        } else {
          const largeurM = largeurTexte(ctx.pol, f, p.marqueur.texte)
          const xm = rtl ? Math.min(bordDroit - largeurM, xColonne + largeurColonne + 6) : Math.max(ctx.cadre.margeG, xColonne - largeurM - 6)
          dessinerTexte(ctx.page, ctx.pol, ctx.rgb, f, p.marqueur.texte, xm, yLigne, { direction: sens })
        }
      }
      const retraitLigne = premiere ? Math.max(0, p.retraitPremiere) : 0
      const hautLigne = ctx.y
      dessinerLigne(
        ctx,
        ligne,
        xColonne + (rtl ? 0 : retraitLigne),
        largeurColonne - retraitLigne,
        p.alignement,
      )
      if (p.filet) {
        const xf = rtl ? Math.min(bordDroit, xColonne + largeurColonne + 10) : Math.max(ctx.cadre.margeG, xColonne - 10)
        ctx.page.drawLine({
          start: { x: xf, y: hautLigne },
          end: { x: xf, y: ctx.y },
          thickness: 2,
          color: ctx.rgb(p.filet.r, p.filet.g, p.filet.b),
        })
      }
    }
  }

  ctx.y -= p.espaceApres
}

/**
 * Hauteur qu'occuperont des paragraphes dans une colonne de `largeur` points
 * (en-tête, pied de page, texte à centrer verticalement dans un cadre).
 */
export function mesurerParagraphes(pol: Polices, paras: Paragraphe[], largeur: number): number {
  let h = 0
  for (const p of paras) {
    const colonne = Math.max(40, largeur - p.retrait)
    h += p.espaceAvant + p.espaceApres
    const texte = p.morceaux.filter((m) => m.k !== 'img' && m.k !== 'sautPage')
    if (texte.length > 0) {
      for (const l of composerLignes(texte, pol, colonne, p.interligne, sensParagraphe(pol, p))) h += l.hauteur
    }
    for (const m of p.morceaux) {
      if (m.k === 'img') h += m.hauteur * Math.min(1, colonne / m.largeur) + 4
    }
  }
  return h
}

/* ------------------------------------------------------------------ */
/* Archive : lecture des parties et des relations                       */
/* ------------------------------------------------------------------ */

export async function lireTexte(zip: JSZipType, chemin: string): Promise<string | null> {
  const f = zip.file(chemin)
  if (!f) return null
  return f.async('string')
}

export async function lireXml(zip: JSZipType, chemin: string): Promise<NoeudXml | null> {
  const t = await lireTexte(zip, chemin)
  return t === null ? null : analyserXml(t)
}

export async function lireOctets(zip: JSZipType, chemin: string): Promise<Uint8Array | null> {
  const f = zip.file(chemin)
  if (!f) return null
  return f.async('uint8array')
}

/** Chemin du fichier de relations associé à une partie. */
function cheminRelations(partie: string): string {
  const i = partie.lastIndexOf('/')
  const dossier = i < 0 ? '' : partie.slice(0, i + 1)
  const nom = i < 0 ? partie : partie.slice(i + 1)
  return `${dossier}_rels/${nom}.rels`
}

function resoudreCible(partie: string, cible: string): string {
  if (cible.startsWith('/')) return cible.slice(1)
  const i = partie.lastIndexOf('/')
  const dossier = i < 0 ? '' : partie.slice(0, i + 1)
  const segments = `${dossier}${cible}`.split('/')
  const pile: string[] = []
  for (const s of segments) {
    if (s === '.' || s === '') continue
    if (s === '..') pile.pop()
    else pile.push(s)
  }
  return pile.join('/')
}

/** Relations d'une partie : identifiant → chemin dans l'archive. */
async function lireRelations(zip: JSZipType, partie: string): Promise<Map<string, string>> {
  const map = new Map<string, string>()
  const xml = await lireXml(zip, cheminRelations(partie))
  if (!xml) return map
  const racine = xml.enfants.find((e) => e.nom === 'Relationships')
  for (const r of enf(racine, 'Relationship')) {
    const id = att(r, 'Id')
    const cible = att(r, 'Target')
    if (!id || !cible) continue
    if (att(r, 'TargetMode') === 'External') continue
    map.set(id, resoudreCible(partie, cible))
  }
  return map
}

/** Relations externes d'une partie (liens hypertexte) : identifiant → adresse. */
async function lireLiensExternes(zip: JSZipType, partie: string): Promise<Map<string, string>> {
  const map = new Map<string, string>()
  const xml = await lireXml(zip, cheminRelations(partie))
  const racine = xml?.enfants.find((e) => e.nom === 'Relationships')
  for (const r of enf(racine, 'Relationship')) {
    const id = att(r, 'Id')
    const cible = att(r, 'Target')
    if (id && cible && att(r, 'TargetMode') === 'External') map.set(id, cible)
  }
  return map
}

/* ------------------------------------------------------------------ */
/* Images                                                               */
/* ------------------------------------------------------------------ */

export function typeImage(o: Uint8Array): 'png' | 'jpg' | null {
  if (o.length > 8 && o[0] === 0x89 && o[1] === 0x50 && o[2] === 0x4e && o[3] === 0x47) return 'png'
  if (o.length > 3 && o[0] === 0xff && o[1] === 0xd8 && o[2] === 0xff) return 'jpg'
  return null
}

/**
 * Embarque une image de l'archive dans le PDF. pdf-lib ne connaît que PNG et
 * JPEG : tout le reste (EMF, WMF, TIFF, SVG, GIF) est ignoré et signalé, on
 * ne rastérise rien.
 */
export async function embarquerImage(
  doc: PDFDocument,
  zip: JSZipType,
  chemin: string,
  cache: Map<string, PDFImage | null>,
  avert: Set<string>,
): Promise<PDFImage | null> {
  const dejaVu = cache.get(chemin)
  if (dejaVu !== undefined) return dejaVu
  const octets = await lireOctets(zip, chemin)
  if (!octets) {
    cache.set(chemin, null)
    return null
  }
  const type = typeImage(octets)
  if (!type) {
    const ext = chemin.slice(chemin.lastIndexOf('.') + 1).toUpperCase()
    avert.add(`image-ignoree:${ext || '?'}`)
    cache.set(chemin, null)
    return null
  }
  try {
    const img = type === 'png' ? await doc.embedPng(octets) : await doc.embedJpg(octets)
    cache.set(chemin, img)
    return img
  } catch {
    avert.add('image-ignoree:?')
    cache.set(chemin, null)
    return null
  }
}

/* ------------------------------------------------------------------ */
/* WORD (.docx)                                                         */
/* ------------------------------------------------------------------ */

const TWIP = 20

interface StyleDocx {
  base?: string
  taille?: number
  gras?: boolean
  italique?: boolean
  souligne?: boolean
  famille?: Famille
  couleur?: Couleur
  alignement?: Alignement
  avant?: number
  apres?: number
  retrait?: number
  niveauTitre?: number
  /** Paragraphe de droite à gauche (w:bidi). */
  bidi?: boolean
}

function alignementDocx(v: string | undefined): Alignement | undefined {
  if (v === 'center') return 'centre'
  if (v === 'right' || v === 'end') return 'droite'
  if (v === 'both' || v === 'distribute') return 'justifie'
  if (v === 'left' || v === 'start') return 'gauche'
  return undefined
}

/** Niveau de titre déduit du nom du style, dans les langues d'installation usuelles. */
function niveauTitreDepuisNom(id: string, nom: string): number | undefined {
  const source = `${id} ${nom}`.toLowerCase().replace(/\s+/g, '')
  const m = source.match(/(?:heading|titre|berschrift|titolo|kop)(\d)/)
  if (m) return Number.parseInt(m[1], 10)
  if (/^(title|titre|titel|titolo)$/.test(id.toLowerCase())) return 0
  return undefined
}

export const TAILLES_TITRE = [26, 20, 16, 14, 12.5, 11.5, 11]

/** Polices du thème Office : « majeure » pour les titres, « mineure » pour le corps. */
interface PolicesTheme {
  majeure?: string
  mineure?: string
}

async function lirePolicesTheme(zip: JSZipType): Promise<PolicesTheme> {
  const xml = await lireXml(zip, 'word/theme/theme1.xml')
  const schema = tous(xml, 'fontScheme')[0]
  return {
    majeure: att(prem(schema, 'majorFont', 'latin'), 'typeface'),
    mineure: att(prem(schema, 'minorFont', 'latin'), 'typeface'),
  }
}

/** Famille standard d'après `w:rFonts` (nom explicite, sinon police du thème). */
function familleRFonts(rFonts: NoeudXml | undefined, theme: PolicesTheme): Famille | undefined {
  if (!rFonts) return undefined
  const nom = att(rFonts, 'ascii') ?? att(rFonts, 'hAnsi')
  if (nom) return familleDePolice(nom)
  const t = att(rFonts, 'asciiTheme') ?? att(rFonts, 'hAnsiTheme')
  if (t) return familleDePolice(t.startsWith('major') ? theme.majeure : theme.mineure)
  return undefined
}

export function couleurHex(v: string | undefined): Couleur | undefined {
  if (!v || !/^#?[0-9a-fA-F]{6}$/.test(v)) return undefined
  const h = v.replace('#', '')
  return {
    r: Number.parseInt(h.slice(0, 2), 16) / 255,
    g: Number.parseInt(h.slice(2, 4), 16) / 255,
    b: Number.parseInt(h.slice(4, 6), 16) / 255,
  }
}

function lireStyles(
  xml: NoeudXml | null,
  theme: PolicesTheme = {},
): {
  styles: Map<string, StyleDocx>
  tailleBase: number
  familleBase: Famille
  tableauxBordes: Set<string>
} {
  const styles = new Map<string, StyleDocx>()
  const tableauxBordes = new Set<string>()
  let tailleBase = 11
  // Sans police déclarée, Word se rabat sur la police mineure du thème.
  let familleBase: Famille = familleDePolice(theme.mineure) ?? 'sans'
  const racine = xml?.enfants.find((e) => e.nom === 'styles')
  if (!racine) return { styles, tailleBase, familleBase, tableauxBordes }

  const rPrDefaut = prem(racine, 'docDefaults', 'rPrDefault', 'rPr')
  const szDefaut = att(prem(rPrDefaut, 'sz'), 'val')
  if (szDefaut) tailleBase = nombre(szDefaut, 22) / 2
  familleBase = familleRFonts(prem(rPrDefaut, 'rFonts'), theme) ?? familleBase

  for (const s of enf(racine, 'style')) {
    const id = att(s, 'styleId')
    if (!id) continue
    if (att(s, 'type') === 'table' && bordures(prem(s, 'tblPr', 'tblBorders'))) tableauxBordes.add(id)
    const rPr = prem(s, 'rPr')
    const pPr = prem(s, 'pPr')
    const sz = att(prem(rPr, 'sz'), 'val')
    const spacing = prem(pPr, 'spacing')
    const ind = prem(pPr, 'ind')
    const nom = att(prem(s, 'name'), 'val') ?? ''
    const outline = att(prem(pPr, 'outlineLvl'), 'val')
    const def: StyleDocx = {
      base: att(prem(s, 'basedOn'), 'val'),
      taille: sz ? nombre(sz, 22) / 2 : undefined,
      gras: prem(rPr, 'b') ? vraiOoxml(att(prem(rPr, 'b'), 'val')) : undefined,
      italique: prem(rPr, 'i') ? vraiOoxml(att(prem(rPr, 'i'), 'val')) : undefined,
      souligne: prem(rPr, 'u') ? att(prem(rPr, 'u'), 'val') !== 'none' : undefined,
      famille: familleRFonts(prem(rPr, 'rFonts'), theme),
      couleur: couleurHex(att(prem(rPr, 'color'), 'val')),
      alignement: alignementDocx(att(prem(pPr, 'jc'), 'val')),
      avant: spacing ? nombre(att(spacing, 'before'), 0) / TWIP : undefined,
      apres: spacing ? nombre(att(spacing, 'after'), 0) / TWIP : undefined,
      retrait: ind ? nombre(att(ind, 'left'), 0) / TWIP : undefined,
      bidi: prem(pPr, 'bidi') ? vraiOoxml(att(prem(pPr, 'bidi'), 'val')) : undefined,
      niveauTitre:
        outline !== undefined
          ? Math.min(6, nombre(outline, 0) + 1)
          : niveauTitreDepuisNom(id, nom),
    }
    styles.set(id, def)
  }
  return { styles, tailleBase, familleBase, tableauxBordes }
}

/** Style résolu en remontant la chaîne `basedOn` (avec garde anti-boucle). */
function resoudreStyle(styles: Map<string, StyleDocx>, id: string | undefined): StyleDocx {
  const resultat: StyleDocx = {}
  let courant = id
  const vus = new Set<string>()
  const chaine: StyleDocx[] = []
  while (courant && !vus.has(courant)) {
    vus.add(courant)
    const s = styles.get(courant)
    if (!s) break
    chaine.unshift(s)
    courant = s.base
  }
  for (const s of chaine) {
    if (s.taille !== undefined) resultat.taille = s.taille
    if (s.gras !== undefined) resultat.gras = s.gras
    if (s.italique !== undefined) resultat.italique = s.italique
    if (s.souligne !== undefined) resultat.souligne = s.souligne
    if (s.famille !== undefined) resultat.famille = s.famille
    if (s.couleur !== undefined) resultat.couleur = s.couleur
    if (s.alignement !== undefined) resultat.alignement = s.alignement
    if (s.avant !== undefined) resultat.avant = s.avant
    if (s.apres !== undefined) resultat.apres = s.apres
    if (s.retrait !== undefined) resultat.retrait = s.retrait
    if (s.niveauTitre !== undefined) resultat.niveauTitre = s.niveauTitre
    if (s.bidi !== undefined) resultat.bidi = s.bidi
  }
  return resultat
}

interface NiveauNumerotation {
  format: string
  gabarit: string
  depart: number
  retrait?: number
}

/** numbering.xml réduit à ce qui sert : format et gabarit de chaque niveau. */
function lireNumerotation(xml: NoeudXml | null): Map<string, NiveauNumerotation> {
  const map = new Map<string, NiveauNumerotation>()
  const racine = xml?.enfants.find((e) => e.nom === 'numbering')
  if (!racine) return map

  const abstraits = new Map<string, Map<number, NiveauNumerotation>>()
  for (const a of enf(racine, 'abstractNum')) {
    const id = att(a, 'abstractNumId')
    if (!id) continue
    const niveaux = new Map<number, NiveauNumerotation>()
    for (const lvl of enf(a, 'lvl')) {
      const ilvl = nombre(att(lvl, 'ilvl'), 0)
      const ind = prem(lvl, 'pPr', 'ind')
      niveaux.set(ilvl, {
        format: att(prem(lvl, 'numFmt'), 'val') ?? 'bullet',
        gabarit: att(prem(lvl, 'lvlText'), 'val') ?? '%1.',
        depart: nombre(att(prem(lvl, 'start'), 'val'), 1),
        retrait: ind ? nombre(att(ind, 'left'), 0) / TWIP : undefined,
      })
    }
    abstraits.set(id, niveaux)
  }

  for (const n of enf(racine, 'num')) {
    const numId = att(n, 'numId')
    const absId = att(prem(n, 'abstractNumId'), 'val')
    if (!numId || !absId) continue
    const niveaux = abstraits.get(absId)
    if (!niveaux) continue
    for (const [ilvl, def] of niveaux) map.set(`${numId}:${ilvl}`, def)
  }
  return map
}

const ROMAINS: [number, string][] = [
  [1000, 'm'],
  [900, 'cm'],
  [500, 'd'],
  [400, 'cd'],
  [100, 'c'],
  [90, 'xc'],
  [50, 'l'],
  [40, 'xl'],
  [10, 'x'],
  [9, 'ix'],
  [5, 'v'],
  [4, 'iv'],
  [1, 'i'],
]

function enRomain(n: number): string {
  let reste = n
  let out = ''
  for (const [valeur, lettre] of ROMAINS) {
    while (reste >= valeur) {
      out += lettre
      reste -= valeur
    }
  }
  return out
}

export function formaterCompteur(n: number, format: string): string {
  switch (format) {
    case 'lowerLetter':
      return String.fromCharCode(96 + ((n - 1) % 26) + 1)
    case 'upperLetter':
      return String.fromCharCode(64 + ((n - 1) % 26) + 1)
    case 'lowerRoman':
      return enRomain(n)
    case 'upperRoman':
      return enRomain(n).toUpperCase()
    case 'decimalZero':
      return n < 10 ? `0${n}` : String(n)
    default:
      return String(n)
  }
}

interface ContexteDocx {
  zip: JSZipType
  doc: PDFDocument
  pol: Polices
  styles: Map<string, StyleDocx>
  tailleBase: number
  numerotation: Map<string, NiveauNumerotation>
  relations: Map<string, string>
  /** Cibles des liens hypertexte (relations « External »). */
  liensExternes: Map<string, string>
  theme: PolicesTheme
  familleBase: Famille
  cacheImages: Map<string, PDFImage | null>
  compteurs: Map<string, number>
  avert: Set<string>
  /** Styles de tableau qui dessinent des filets (« Table Grid »…). */
  tableauxBordes: Set<string>
  /** Numéro de page et total, pour les champs PAGE et NUMPAGES d'un en-tête. */
  numeroPage?: number
  totalPages?: number
  /** Appels de note rencontrés, dans l'ordre : rendus à la fin du document. */
  notes: { type: 'footnote' | 'endnote'; id: string; marque: string }[]
}

/** Bordure OOXML visible : ni « none », ni « nil », ni épaisseur nulle. */
function bordureVisible(b: NoeudXml | undefined): boolean {
  if (!b) return false
  const v = att(b, 'val')
  return v !== undefined && v !== 'none' && v !== 'nil' && att(b, 'sz') !== '0'
}

function bordures(conteneur: NoeudXml | undefined): boolean | undefined {
  if (!conteneur) return undefined
  return ['top', 'left', 'bottom', 'right', 'insideH', 'insideV', 'start', 'end'].some((cote) =>
    bordureVisible(prem(conteneur, cote)),
  )
}

/** Fragment d'un run, style résolu depuis le style de paragraphe puis le run. */
function fragmentDeRun(
  rPr: NoeudXml | undefined,
  base: Fragment,
  ctxStyles: Map<string, StyleDocx>,
  theme: PolicesTheme = {},
): Fragment {
  const f: Fragment = { ...base }
  const rStyle = att(prem(rPr, 'rStyle'), 'val')
  if (rStyle) {
    const s = resoudreStyle(ctxStyles, rStyle)
    if (s.taille !== undefined) f.taille = s.taille
    if (s.gras !== undefined) f.gras = s.gras
    if (s.italique !== undefined) f.italique = s.italique
    if (s.souligne !== undefined) f.souligne = s.souligne
    if (s.famille !== undefined) f.famille = s.famille
    if (s.couleur !== undefined) f.couleur = s.couleur
  }
  if (!rPr) return f
  const famille = familleRFonts(prem(rPr, 'rFonts'), theme)
  if (famille) f.famille = famille
  const strike = prem(rPr, 'strike') ?? prem(rPr, 'dstrike')
  if (strike) f.barre = vraiOoxml(att(strike, 'val'))
  const b = prem(rPr, 'b')
  if (b) f.gras = vraiOoxml(att(b, 'val'))
  const i = prem(rPr, 'i')
  if (i) f.italique = vraiOoxml(att(i, 'val'))
  const u = prem(rPr, 'u')
  if (u) f.souligne = (att(u, 'val') ?? 'single') !== 'none'
  const sz = att(prem(rPr, 'sz'), 'val')
  if (sz) f.taille = nombre(sz, f.taille * 2) / 2
  const couleur = att(prem(rPr, 'color'), 'val')
  if (couleur && /^[0-9a-fA-F]{6}$/.test(couleur)) {
    f.couleur = {
      r: Number.parseInt(couleur.slice(0, 2), 16) / 255,
      g: Number.parseInt(couleur.slice(2, 4), 16) / 255,
      b: Number.parseInt(couleur.slice(4, 6), 16) / 255,
    }
  }
  // Exposants et indices : on garde le texte, en plus petit.
  const va = att(prem(rPr, 'vertAlign'), 'val')
  if (va === 'superscript' || va === 'subscript') f.taille = f.taille * 0.75
  return f
}

async function convertirParagraphe(ctx: ContexteDocx, p: NoeudXml): Promise<Paragraphe> {
  const para = paragrapheVide()
  const pPr = prem(p, 'pPr')
  const styleId = att(prem(pPr, 'pStyle'), 'val')
  const style = resoudreStyle(ctx.styles, styleId)

  const base = fragmentDefaut(style.taille ?? ctx.tailleBase)
  if (style.gras) base.gras = true
  if (style.italique) base.italique = true
  if (style.souligne) base.souligne = true
  base.famille = style.famille ?? ctx.familleBase
  if (style.couleur) base.couleur = style.couleur

  if (style.niveauTitre !== undefined) {
    const n = Math.max(0, Math.min(6, style.niveauTitre))
    if (style.taille === undefined) base.taille = TAILLES_TITRE[n]
    base.gras = style.gras ?? true
    // Titres sans police propre : police « majeure » du thème, comme Word.
    if (style.famille === undefined) base.famille = familleDePolice(ctx.theme.majeure) ?? base.famille
    para.espaceAvant = style.avant ?? (n === 0 ? 4 : 10)
    para.espaceApres = style.apres ?? 5
    para.titre = Math.max(1, n)
  } else {
    para.espaceAvant = style.avant ?? 0
    para.espaceApres = style.apres ?? 6
  }

  const jc = alignementDocx(att(prem(pPr, 'jc'), 'val')) ?? style.alignement
  para.alignement = jc ?? 'gauche'
  para.retrait = style.retrait ?? 0
  // Sens imposé (w:bidi) ; sans lui, le sens vient du premier caractère fort.
  const bidi = prem(pPr, 'bidi') ? vraiOoxml(att(prem(pPr, 'bidi'), 'val')) : style.bidi
  if (bidi !== undefined) para.direction = bidi ? 'rtl' : 'ltr'
  // Dans un paragraphe de droite à gauche, Word lit « left »/« start » et
  // « right »/« end » comme début et fin : le début est à droite, la fin à
  // gauche — bord gauche fixé, que le rendu ne retourne plus.
  if (bidi && jc === 'gauche') para.alignement = 'droite'
  else if (bidi && jc === 'droite') para.alignement = 'gauche-fixe'

  const ind = prem(pPr, 'ind')
  if (ind) {
    const gauche = att(ind, 'left') ?? att(ind, 'start')
    if (gauche !== undefined) para.retrait = nombre(gauche, 0) / TWIP
    const premiere = att(ind, 'firstLine')
    const suspendu = att(ind, 'hanging')
    if (premiere !== undefined) para.retraitPremiere = nombre(premiere, 0) / TWIP
    if (suspendu !== undefined) para.retraitPremiere = -nombre(suspendu, 0) / TWIP
  }

  const spacing = prem(pPr, 'spacing')
  if (spacing) {
    const avant = att(spacing, 'before')
    const apres = att(spacing, 'after')
    if (avant !== undefined) para.espaceAvant = nombre(avant, 0) / TWIP
    if (apres !== undefined) para.espaceApres = nombre(apres, 0) / TWIP
    const ligne = att(spacing, 'line')
    if (ligne !== undefined && att(spacing, 'lineRule') !== 'exact') {
      para.interligne = Math.max(1, Math.min(2.5, nombre(ligne, 276) / 240))
    }
  }

  if (prem(pPr, 'pageBreakBefore')) para.sautPageAvant = true

  // Liste : puce ou numéro calculé depuis numbering.xml.
  const numPr = prem(pPr, 'numPr')
  if (numPr) {
    const numId = att(prem(numPr, 'numId'), 'val') ?? ''
    const ilvl = nombre(att(prem(numPr, 'ilvl'), 'val'), 0)
    const def = ctx.numerotation.get(`${numId}:${ilvl}`)
    const retraitListe = def?.retrait ?? 18 * (ilvl + 1)
    para.retrait = Math.max(para.retrait, retraitListe)
    para.retraitPremiere = 0
    const marqueurFragment: Fragment = { ...base, gras: false, souligne: false }
    if (!def || def.format === 'bullet') {
      para.marqueur = { texte: ilvl % 2 === 1 ? '–' : '•', f: marqueurFragment }
    } else {
      const cle = `${numId}:${ilvl}`
      const valeur = (ctx.compteurs.get(cle) ?? def.depart - 1) + 1
      ctx.compteurs.set(cle, valeur)
      // Un niveau qui repart remet à zéro tous les niveaux plus profonds.
      for (const autre of [...ctx.compteurs.keys()]) {
        const [n, l] = autre.split(':')
        if (n === numId && Number.parseInt(l, 10) > ilvl) ctx.compteurs.delete(autre)
      }
      let texte = def.gabarit
      for (let niveau = 0; niveau <= 8; niveau++) {
        if (!texte.includes(`%${niveau + 1}`)) continue
        const defNiveau = ctx.numerotation.get(`${numId}:${niveau}`)
        const compte =
          niveau === ilvl ? valeur : (ctx.compteurs.get(`${numId}:${niveau}`) ?? defNiveau?.depart ?? 1)
        texte = texte.replaceAll(`%${niveau + 1}`, formaterCompteur(compte, defNiveau?.format ?? 'decimal'))
      }
      para.marqueur = marqueurTexte(ctx.pol, marqueurFragment, texte)
    }
  }

  // Contenu : runs, sauts, tabulations, images, hyperliens.
  const noeuds: { n: NoeudXml; lien?: string }[] = []
  const valeurChamp = (instr: string | undefined): string | null => {
    if (ctx.numeroPage === undefined || !instr) return null
    const code = instr.trim().split(/\s+/)[0]?.toUpperCase()
    if (code === 'PAGE') return String(ctx.numeroPage)
    if (code === 'NUMPAGES' || code === 'SECTIONPAGES') return String(ctx.totalPages ?? ctx.numeroPage)
    return null
  }
  const aplatir = (n: NoeudXml, lien?: string) => {
    for (const e of n.enfants) {
      if (e.nom === 'fldSimple') {
        // Champ simple : sa dernière valeur est écrite dedans, sauf le numéro
        // de page d'un en-tête ou d'un pied, recalculé pour le PDF.
        const valeur = valeurChamp(att(e, 'instr'))
        if (valeur === null) aplatir(e, lien)
        else {
          const rPr = tous(e, 'rPr')[0]
          noeuds.push({ n: { nom: 'r', attrs: {}, texte: '', enfants: [...(rPr ? [rPr] : []), { nom: 't', attrs: {}, enfants: [], texte: valeur }] }, lien })
        }
      } else if (e.nom === 'hyperlink') {
        // Lien externe (r:id → relation « External ») : reste cliquable.
        const cible = ctx.liensExternes.get(att(e, 'id') ?? '')
        aplatir(e, cible && /^(https?:|mailto:)/i.test(cible) ? cible : lien)
      } else if (e.nom === 'sdt' || e.nom === 'sdtContent' || e.nom === 'smartTag') {
        aplatir(e, lien)
      } else if (e.nom === 'ins') {
        aplatir(e, lien)
      } else if (e.nom === 'del') {
        // Révision supprimée : ne doit pas réapparaître dans le PDF.
        continue
      } else {
        noeuds.push({ n: e, lien })
      }
    }
  }
  aplatir(p)

  // Champ complexe (fldChar begin … instrText … separate … résultat … end) :
  // pour PAGE et NUMPAGES dans un en-tête, le résultat en cache est remplacé.
  let champ: { instr: string; phase: 'code' | 'resultat'; remplace: boolean } | null = null
  for (const { n, lien } of noeuds) {
    if (n.nom !== 'r') continue
    const f = fragmentDeRun(prem(n, 'rPr'), base, ctx.styles, ctx.theme)
    if (lien) f.lien = lien
    for (const e of n.enfants) {
      // Marques de champ : un même run peut porter begin, le code et
      // separate d'affilée ; elles se traitent dans l'ordre du document.
      if (e.nom === 'fldChar') {
        const type = att(e, 'fldCharType')
        if (type === 'begin') champ = { instr: '', phase: 'code', remplace: false }
        else if (type === 'separate' && champ) {
          champ.phase = 'resultat'
          const valeur = valeurChamp(champ.instr)
          if (valeur !== null) {
            champ.remplace = true
            para.morceaux.push({ k: 'txt', f, texte: valeur })
          }
        } else if (type === 'end') {
          // Champ sans résultat en cache (separate absent) : la valeur est
          // posée ici, faute de mieux.
          if (champ && champ.phase === 'code') {
            const valeur = valeurChamp(champ.instr)
            if (valeur !== null) para.morceaux.push({ k: 'txt', f, texte: valeur })
          }
          champ = null
        }
        continue
      }
      if (e.nom === 'instrText') {
        if (champ?.phase === 'code') champ.instr += e.texte
        continue
      }
      if (champ?.phase === 'code' || champ?.remplace) continue
      if (e.nom === 't') {
        para.morceaux.push(morceauTexte(ctx.pol, f, e.texte))
      } else if (e.nom === 'tab') {
        para.morceaux.push({ k: 'tab' })
      } else if (e.nom === 'br') {
        const type = att(e, 'type')
        para.morceaux.push(type === 'page' ? { k: 'sautPage' } : { k: 'br' })
      } else if (e.nom === 'drawing' || e.nom === 'object' || e.nom === 'pict') {
        const blips = tous(e, 'blip')
        let posee = false
        for (const blip of blips) {
          const rid = att(blip, 'embed') ?? att(blip, 'link')
          const chemin = rid ? ctx.relations.get(rid) : undefined
          if (!chemin) continue
          const image = await embarquerImage(ctx.doc, ctx.zip, chemin, ctx.cacheImages, ctx.avert)
          if (!image) continue
          const ext = tous(e, 'extent')[0]
          const largeur = nombre(att(ext, 'cx'), image.width * 12700) / 12700
          const hauteur = nombre(att(ext, 'cy'), image.height * 12700) / 12700
          para.morceaux.push({ k: 'img', image, largeur, hauteur })
          posee = true
        }
        if (!posee) ctx.avert.add('docx.formes')
      } else if (e.nom === 'footnoteRef' || e.nom === 'endnoteRef') {
        // Rappel du numéro dans le texte de la note : le marqueur le porte déjà.
        continue
      } else if (e.nom === 'footnoteReference' || e.nom === 'endnoteReference') {
        // Appel de note : numéroté ici, texte de la note posé en fin de document.
        const type = e.nom === 'footnoteReference' ? 'footnote' : 'endnote'
        const rang = ctx.notes.filter((n) => n.type === type).length + 1
        const marque = type === 'footnote' ? String(rang) : enRomain(rang)
        ctx.notes.push({ type, id: att(e, 'id') ?? '', marque })
        para.morceaux.push({ k: 'txt', f: { ...f, taille: f.taille * 0.7, lien: undefined }, texte: marque })
      } else if (e.nom === 'noBreakHyphen') {
        para.morceaux.push({ k: 'txt', f, texte: '-' })
      } else if (e.nom === 'sym') {
        para.morceaux.push({ k: 'txt', f, texte: '?' })
      }
    }
  }

  // Paragraphe vide : Word l'affiche comme une ligne blanche à la taille de
  // sa marque de paragraphe. Sans ce fragment vide, il disparaissait.
  if (para.morceaux.length === 0) para.morceaux.push({ k: 'txt', f: base, texte: '' })

  return para
}

export interface CelluleDocx {
  paragraphes: Paragraphe[]
  span: number
  /** Fond de la cellule (ligne d'en-tête d'un tableau Markdown, par exemple). */
  fond?: Couleur
}

export interface TableauDocx {
  colonnes: number[]
  lignes: CelluleDocx[][]
  /** Tableau de mise en page (en-tête à deux colonnes, par exemple) : aucun filet. */
  sansBordure?: boolean
  /** Largeur du tableau en part de la colonne de texte, si elle est en pourcentage. */
  partPage: number | null
  /**
   * Colonnes de droite à gauche (w:bidiVisual de Word, \rtlrow du RTF,
   * writing-mode rl-tb d'OpenDocument) : la première cellule de chaque
   * ligne se pose contre la marge droite.
   */
  rtl?: boolean
}

/**
 * Largeur exprimée en pourcentage de la largeur disponible : Word écrit soit
 * « 100% », soit des cinquantièmes de pourcent (5000 = 100 %).
 */
function pourcentageOoxml(v: string | undefined): number | null {
  if (v === undefined) return null
  const n = Number.parseFloat(v)
  if (!Number.isFinite(n)) return null
  return v.trim().endsWith('%') ? n / 100 : n / 5000
}

async function convertirTableau(ctx: ContexteDocx, tbl: NoeudXml): Promise<TableauDocx> {
  const colonnes = enf(prem(tbl, 'tblGrid'), 'gridCol').map((c) => nombre(att(c, 'w'), 1200) / TWIP)
  const tblW = prem(tbl, 'tblPr', 'tblW')
  const partPage = att(tblW, 'type') === 'pct' ? pourcentageOoxml(att(tblW, 'w')) : null
  const lignes: CelluleDocx[][] = []
  for (const tr of enf(tbl, 'tr')) {
    const cellules: CelluleDocx[] = []
    for (const tc of enf(tr, 'tc')) {
      const paragraphes: Paragraphe[] = []
      for (const enfant of tc.enfants) {
        if (enfant.nom === 'p') paragraphes.push(await convertirParagraphe(ctx, enfant))
        else if (enfant.nom === 'tbl') ctx.avert.add('docx.tableaux-imbriques')
      }
      const ombre = att(prem(tc, 'tcPr', 'shd'), 'fill')
      const fond = ombre && ombre !== 'auto' ? couleurHex(ombre) : undefined
      cellules.push({
        paragraphes,
        span: Math.max(1, nombre(att(prem(tc, 'tcPr', 'gridSpan'), 'val'), 1)),
        ...(fond ? { fond } : {}),
      })
    }
    if (cellules.length > 0) lignes.push(cellules)
  }
  if (colonnes.length === 0 && lignes.length > 0) {
    // Table sans grille déclarée : colonnes égales, d'après la ligne la plus large.
    const max = lignes.reduce((m, l) => Math.max(m, l.length), 1)
    for (let i = 0; i < max; i++) colonnes.push(100)
  }
  // Filets : ceux du tableau, sinon ceux de son style ; un tableau sans l'un
  // ni l'autre n'en a pas dans Word (style « Tableau normal »). Des filets
  // posés cellule par cellule comptent aussi.
  const tblPr = prem(tbl, 'tblPr')
  const style = att(prem(tblPr, 'tblStyle'), 'val')
  let avecFilets = bordures(prem(tblPr, 'tblBorders')) ?? (style ? ctx.tableauxBordes.has(style) : false)
  if (!avecFilets) avecFilets = tous(tbl, 'tcBorders').some((b) => bordures(b) === true)
  // Tableau de droite à gauche : Word écrit w:bidiVisual (val absente = vrai).
  const bidiVisual = prem(tblPr, 'bidiVisual')
  const rtl = bidiVisual ? vraiOoxml(att(bidiVisual, 'val')) : false
  return { colonnes, lignes, partPage, sansBordure: !avecFilets, ...(rtl ? { rtl: true } : {}) }
}

const PAD_CELLULE = 4

/** Dessine un tableau, en reprenant la grille sur la page suivante si besoin. */
export function rendreTableau(ctx: Contexte, table: TableauDocx): void {
  const dispo = largeurUtile(ctx.cadre)
  const total = table.colonnes.reduce((s, c) => s + c, 0) || dispo
  // Un tableau déclaré en pourcentage n'a qu'une grille indicative : ses
  // colonnes se répartissent la largeur voulue. Sinon on garde les largeurs
  // réelles, réduites seulement si le tableau dépasse la page.
  const cible = table.partPage !== null ? dispo * Math.min(1, table.partPage) : Math.min(dispo, total)
  const echelle = table.partPage !== null ? cible / total : total > dispo ? dispo / total : 1
  const largeurs = table.colonnes.map((c) => Math.max(18, c * echelle))
  const totalFinal = largeurs.reduce((s, c) => s + c, 0)
  if (totalFinal > dispo) {
    const correction = dispo / totalFinal
    for (let i = 0; i < largeurs.length; i++) largeurs[i] *= correction
  }

  for (const ligne of table.lignes) {
    // Position et largeur de chaque cellule d'après les fusions horizontales.
    // Tableau de droite à gauche : les cellules se posent depuis le bord
    // droit du tableau, la première colonne à droite.
    const boites: { x: number; largeur: number; cellule: CelluleDocx }[] = []
    let index = 0
    let x = ctx.cadre.margeG
    if (table.rtl) {
      let largeurLigne = 0
      let i = 0
      for (const cellule of ligne) {
        let largeur = 0
        for (let k = 0; k < cellule.span; k++) largeur += largeurs[i + k] ?? 0
        largeurLigne += largeur === 0 ? dispo / Math.max(1, ligne.length) : largeur
        i += cellule.span
      }
      x = ctx.cadre.margeG + Math.min(dispo, largeurLigne)
    }
    for (const cellule of ligne) {
      let largeur = 0
      for (let k = 0; k < cellule.span; k++) largeur += largeurs[index + k] ?? 0
      if (largeur === 0) largeur = dispo / Math.max(1, ligne.length)
      if (table.rtl) x -= largeur
      boites.push({ x, largeur, cellule })
      if (!table.rtl) x += largeur
      index += cellule.span
    }

    // Lignes de texte de chaque cellule, consommées page après page.
    const files = boites.map((b) => {
      const lignesCellule: Ligne[] = []
      for (const para of b.cellule.paragraphes) {
        const morceaux = para.marqueur
          ? [{ k: 'txt' as const, f: para.marqueur.f, texte: `${para.marqueur.texte} ` }, ...para.morceaux]
          : para.morceaux
        // Sens du paragraphe transmis comme hors tableau : une cellule
        // déclarée de droite à gauche qui ne contient que des chiffres
        // s'aligne à droite, comme dans Word.
        const composees = composerLignes(
          morceaux.filter((m) => m.k !== 'img' && m.k !== 'sautPage'),
          ctx.pol,
          Math.max(20, b.largeur - PAD_CELLULE * 2),
          para.interligne,
          sensParagraphe(ctx.pol, para),
        )
        for (const l of composees) lignesCellule.push(l)
      }
      return { boite: b, lignes: lignesCellule, curseur: 0, alignement: b.cellule.paragraphes[0]?.alignement ?? 'gauche' }
    })

    let reste = true
    while (reste) {
      const hauteurDispo = ctx.y - ctx.cadre.margeB - PAD_CELLULE * 2
      if (hauteurDispo < 12) {
        // Cadre fixe (en-tête, pied de page) : ce qui ne tient pas est coupé.
        if (ctx.coupe) return
        nouvellePage(ctx)
        continue
      }
      // Combien de lignes chaque cellule peut poser sur cette page.
      let hauteurBloc = 0
      const prises: number[] = []
      for (const file of files) {
        let h = 0
        let n = 0
        while (file.curseur + n < file.lignes.length) {
          const suivante = file.lignes[file.curseur + n].hauteur
          if (h + suivante > hauteurDispo) break
          h += suivante
          n++
        }
        prises.push(n)
        hauteurBloc = Math.max(hauteurBloc, h)
      }
      if (hauteurBloc === 0) hauteurBloc = 12

      const hautBloc = ctx.y
      const basBloc = hautBloc - hauteurBloc - PAD_CELLULE * 2

      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const fond = file.boite.cellule.fond
        if (!table.sansBordure || fond) {
          ctx.page.drawRectangle({
            x: file.boite.x,
            y: basBloc,
            width: file.boite.largeur,
            height: hauteurBloc + PAD_CELLULE * 2,
            ...(table.sansBordure
              ? { borderWidth: 0 }
              : { borderWidth: 0.5, borderColor: ctx.rgb(GRIS_GRILLE.r, GRIS_GRILLE.g, GRIS_GRILLE.b) }),
            ...(fond ? { color: ctx.rgb(fond.r, fond.g, fond.b) } : {}),
          })
        }
        ctx.y = hautBloc - PAD_CELLULE
        for (let k = 0; k < prises[i]; k++) {
          dessinerLigne(
            ctx,
            file.lignes[file.curseur + k],
            file.boite.x + PAD_CELLULE,
            file.boite.largeur - PAD_CELLULE * 2,
            file.alignement,
          )
        }
        file.curseur += prises[i]
      }

      ctx.y = basBloc
      reste = files.some((f) => f.curseur < f.lignes.length)
      if (reste) {
        if (ctx.coupe) return
        nouvellePage(ctx)
      }
    }
  }
  ctx.y -= 8
}

async function convertirDocx(
  zip: JSZipType,
  doc: PDFDocument,
  pol: Polices,
  rgb: RgbFn,
  avert: Set<string>,
  onProgress?: (f: number, l?: string) => void,
  collecte?: Collecte,
): Promise<void> {
  const xml = await lireXml(zip, 'word/document.xml')
  const body = prem(xml?.enfants.find((e) => e.nom === 'document'), 'body')
  if (!body) throw erreur('fichier-illisible', 'word/document.xml absent ou illisible')

  const theme = await lirePolicesTheme(zip)
  const { styles, tailleBase, familleBase, tableauxBordes } = lireStyles(await lireXml(zip, 'word/styles.xml'), theme)
  const ctxDocx: ContexteDocx = {
    tableauxBordes,
    zip,
    doc,
    pol,
    styles,
    tailleBase,
    theme,
    familleBase,
    numerotation: lireNumerotation(await lireXml(zip, 'word/numbering.xml')),
    relations: await lireRelations(zip, 'word/document.xml'),
    liensExternes: await lireLiensExternes(zip, 'word/document.xml'),
    cacheImages: new Map(),
    compteurs: new Map(),
    avert,
    notes: [],
  }

  // Géométrie de page : dernier sectPr du corps, sinon A4 avec marges de 2,5 cm.
  const sectPr = enf(body, 'sectPr').at(-1) ?? tous(body, 'sectPr').at(-1)
  const pgSz = prem(sectPr, 'pgSz')
  const pgMar = prem(sectPr, 'pgMar')
  let largeur = nombre(att(pgSz, 'w'), A4_L * TWIP) / TWIP
  let hauteur = nombre(att(pgSz, 'h'), A4_H * TWIP) / TWIP
  if (att(pgSz, 'orient') === 'landscape' && largeur < hauteur) {
    const t = largeur
    largeur = hauteur
    hauteur = t
  }
  const cadre: Cadre = {
    largeur: Math.max(150, largeur),
    hauteur: Math.max(150, hauteur),
    margeG: Math.max(18, nombre(att(pgMar, 'left'), 1417) / TWIP),
    margeD: Math.max(18, nombre(att(pgMar, 'right'), 1417) / TWIP),
    margeH: Math.max(18, nombre(att(pgMar, 'top'), 1417) / TWIP),
    margeB: Math.max(18, nombre(att(pgMar, 'bottom'), 1417) / TWIP),
  }

  if (existe(body, 'AlternateContent') || existe(body, 'anchor')) avert.add('docx.formes')

  const ctx: Contexte = {
    doc,
    pol,
    cadre,
    page: doc.addPage([cadre.largeur, cadre.hauteur]),
    y: cadre.hauteur - cadre.margeH,
    rgb,
    titres: collecte?.titres,
    liens: collecte?.liens,
  }

  // Le corps peut envelopper ses blocs dans des contrôles de contenu (w:sdt).
  const blocs: NoeudXml[] = []
  const collecter = (n: NoeudXml) => {
    for (const e of n.enfants) {
      if (e.nom === 'sdt' || e.nom === 'sdtContent') collecter(e)
      else if (e.nom === 'p' || e.nom === 'tbl') blocs.push(e)
    }
  }
  collecter(body)

  for (let i = 0; i < blocs.length; i++) {
    const bloc = blocs[i]
    if (bloc.nom === 'p') rendreParagraphe(ctx, await convertirParagraphe(ctxDocx, bloc))
    else rendreTableau(ctx, await convertirTableau(ctxDocx, bloc))
    if (i % 20 === 0) onProgress?.(0.1 + (0.8 * i) / blocs.length, 'rendu')
  }

  await rendreNotesDocx(zip, ctx, ctxDocx)
  await rendreEntetesPieds(zip, doc, ctxDocx, sectPr, pgMar, cadre, rgb, collecte)
}

/**
 * Notes de bas de page et de fin, regroupées à la fin du document sous un
 * filet, dans l'ordre de leurs appels (même choix que pour OpenDocument :
 * placer chaque note au pied de sa page demanderait de repaginer).
 */
async function rendreNotesDocx(zip: JSZipType, ctx: Contexte, ctxDocx: ContexteDocx): Promise<void> {
  if (ctxDocx.notes.length === 0) return
  const sources = {
    footnote: await lireXml(zip, 'word/footnotes.xml'),
    endnote: await lireXml(zip, 'word/endnotes.xml'),
  }
  const relations = {
    footnote: await lireRelations(zip, 'word/footnotes.xml'),
    endnote: await lireRelations(zip, 'word/endnotes.xml'),
  }
  ctxDocx.avert.add('notes-en-fin')
  ctx.y -= 10
  if (ctx.y - 30 < ctx.cadre.margeB) nouvellePage(ctx)
  ctx.page.drawLine({
    start: { x: ctx.cadre.margeG, y: ctx.y },
    end: { x: ctx.cadre.margeG + largeurUtile(ctx.cadre) * 0.3, y: ctx.y },
    thickness: 0.6,
    color: ctx.rgb(0.5, 0.5, 0.5),
  })
  ctx.y -= 8
  const appels = [...ctxDocx.notes]
  const c: ContexteDocx = { ...ctxDocx, notes: [] }
  for (const appel of appels) {
    const note = tous(sources[appel.type], appel.type).find((n) => att(n, 'id') === appel.id)
    if (!note) continue
    c.relations = relations[appel.type]
    const paras: Paragraphe[] = []
    for (const e of note.enfants) if (e.nom === 'p') paras.push(await convertirParagraphe(c, e))
    paras.forEach((p, i) => {
      p.retrait = Math.max(p.retrait, 16)
      p.retraitPremiere = 0
      p.espaceApres = Math.max(2, Math.min(p.espaceApres, 4))
      if (i === 0) p.marqueur = { texte: appel.marque, f: { ...fragmentDefaut(9), famille: ctxDocx.familleBase } }
      rendreParagraphe(ctx, p)
    })
  }
}

/**
 * En-têtes et pieds de page Word, posés une fois le nombre de pages connu :
 * l'en-tête part de sa distance au bord haut (`w:header` des marges), le pied
 * remonte de sa distance au bord bas (`w:footer`). Première page distincte
 * (`w:titlePg`) et pages paires distinctes (`w:evenAndOddHeaders`) suivies ;
 * les champs PAGE et NUMPAGES sont recalculés pour le PDF. Un en-tête plus
 * haut que la marge du haut est coupé au lieu de chevaucher le texte.
 */
async function rendreEntetesPieds(
  zip: JSZipType,
  doc: PDFDocument,
  ctxDocx: ContexteDocx,
  sectPr: NoeudXml | undefined,
  pgMar: NoeudXml | undefined,
  cadre: Cadre,
  rgb: RgbFn,
  collecte?: Collecte,
): Promise<void> {
  if (!sectPr) return
  const parties = async (quoi: 'headerReference' | 'footerReference') => {
    const map = new Map<string, { racine: NoeudXml; relations: Map<string, string>; liens: Map<string, string> }>()
    for (const ref of enf(sectPr, quoi)) {
      const chemin = ctxDocx.relations.get(att(ref, 'id') ?? '')
      if (!chemin) continue
      const xml = await lireXml(zip, chemin)
      const racine = xml?.enfants.find((e) => e.nom === 'hdr' || e.nom === 'ftr')
      if (!racine || !existe(racine, 't')) continue
      map.set(att(ref, 'type') ?? 'default', {
        racine,
        relations: await lireRelations(zip, chemin),
        liens: await lireLiensExternes(zip, chemin),
      })
    }
    return map
  }
  const tetes = await parties('headerReference')
  const pieds = await parties('footerReference')
  if (tetes.size === 0 && pieds.size === 0) return

  const premiere = prem(sectPr, 'titlePg') !== undefined && vraiOoxml(att(prem(sectPr, 'titlePg'), 'val'))
  const reglages = await lireXml(zip, 'word/settings.xml')
  const pairs = existe(reglages, 'evenAndOddHeaders')
  const distTete = nombre(att(pgMar, 'header'), 720) / TWIP
  const distPied = nombre(att(pgMar, 'footer'), 720) / TWIP

  const choisir = <T,>(map: Map<string, T>, numero: number): T | undefined => {
    if (numero === 1 && premiere) return map.get('first')
    if (pairs && numero % 2 === 0) return map.get('even') ?? map.get('default')
    return map.get('default')
  }

  const blocsDe = async (partie: { racine: NoeudXml; relations: Map<string, string>; liens: Map<string, string> }) => {
    const c: ContexteDocx = { ...ctxDocx, relations: partie.relations, liensExternes: partie.liens, compteurs: new Map() }
    const sortie: ({ k: 'p'; p: Paragraphe } | { k: 't'; t: TableauDocx })[] = []
    const parcourir = async (n: NoeudXml) => {
      for (const e of n.enfants) {
        if (e.nom === 'sdt' || e.nom === 'sdtContent') await parcourir(e)
        else if (e.nom === 'p') sortie.push({ k: 'p', p: await convertirParagraphe(c, e) })
        else if (e.nom === 'tbl') sortie.push({ k: 't', t: await convertirTableau(c, e) })
      }
    }
    await parcourir(partie.racine)
    return sortie
  }

  const poser = (page: PDFPage, blocs: Awaited<ReturnType<typeof blocsDe>>, haut: number, bas: number, essai = false) => {
    const zoneCtx: Contexte = {
      doc,
      pol: ctxDocx.pol,
      cadre: { ...cadre, margeB: Math.max(0, bas) },
      page,
      y: haut,
      rgb,
      liens: essai ? undefined : collecte?.liens,
      coupe: true,
    }
    for (const b of blocs) {
      if (zoneCtx.y <= zoneCtx.cadre.margeB) break
      if (b.k === 'p') rendreParagraphe(zoneCtx, b.p)
      else rendreTableau(zoneCtx, b.t)
    }
    return haut - zoneCtx.y
  }

  const pages = doc.getPages()
  ctxDocx.totalPages = pages.length
  // Hauteur du pied, mesurée par un rendu à blanc sur une page provisoire :
  // il faut la connaître pour le faire remonter depuis le bas.
  const hauteurPied = new Map<unknown, number>()
  for (let i = 0; i < pages.length; i++) {
    const numero = i + 1
    ctxDocx.numeroPage = numero
    const tete = choisir(tetes, numero)
    if (tete) {
      poser(pages[i], await blocsDe(tete), cadre.hauteur - distTete, cadre.hauteur - cadre.margeH + 2)
    }
    const pied = choisir(pieds, numero)
    if (pied) {
      const blocs = await blocsDe(pied)
      let h = hauteurPied.get(pied)
      if (h === undefined) {
        const essai = doc.addPage([cadre.largeur, cadre.hauteur])
        h = poser(essai, blocs, cadre.hauteur - 2, 0, true)
        doc.removePage(doc.getPageCount() - 1)
        hauteurPied.set(pied, h)
      }
      const haut = distPied + h
      poser(pages[i], blocs, haut, Math.max(0, haut - h - 2))
    }
  }
  ctxDocx.numeroPage = undefined
  ctxDocx.totalPages = undefined
}

/* ------------------------------------------------------------------ */
/* EXCEL (.xlsx)                                                        */
/* ------------------------------------------------------------------ */

/** « BC12 » → index de colonne 0-based. */
function colonneDeReference(ref: string): number {
  let n = 0
  for (const ch of ref) {
    const code = ch.charCodeAt(0)
    if (code < 65 || code > 90) break
    n = n * 26 + (code - 64)
  }
  return Math.max(0, n - 1)
}

const FORMATS_DATE_INTEGRES = new Set([14, 15, 16, 17, 18, 19, 20, 21, 22, 45, 46, 47])

function estFormatDate(code: string | undefined, id: number): boolean {
  if (FORMATS_DATE_INTEGRES.has(id)) return true
  if (!code) return false
  // On retire ce qui est littéral avant de chercher les jetons de date.
  const nu = code.replace(/\[[^\]]*\]/g, '').replace(/"[^"]*"/g, '').replace(/\\./g, '')
  return /[ymdhs]/i.test(nu) && !/^[^ymdhs]*$/i.test(nu)
}

/** Sérialisation Excel → date (référence 1900, décalage de 25 569 jours). */
function dateDeSerie(serie: number): Date {
  return new Date(Math.round((serie - 25569) * 86400000))
}

function deuxChiffres(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}

function formaterDate(serie: number, code: string | undefined): string {
  const d = dateDeSerie(serie)
  const jour = `${deuxChiffres(d.getUTCDate())}.${deuxChiffres(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`
  const avecHeure = code ? /h/i.test(code) : serie % 1 !== 0
  if (!avecHeure) return jour
  const heure = `${deuxChiffres(d.getUTCHours())}:${deuxChiffres(d.getUTCMinutes())}`
  return serie < 1 ? heure : `${jour} ${heure}`
}

/** Mise en forme suisse d'un nombre : apostrophe pour les milliers, point décimal. */
function formaterNombre(valeur: number, code: string | undefined): string {
  if (!Number.isFinite(valeur)) return ''
  let v = valeur
  let suffixe = ''
  if (code?.includes('%')) {
    v = v * 100
    suffixe = '%'
  }
  let decimales: number
  const m = code?.match(/\.(0+)/)
  if (m) decimales = m[1].length
  else if (code) decimales = 0
  else decimales = Number.isInteger(v) ? 0 : Math.min(6, (String(v).split('.')[1] ?? '').length)

  let texte = v.toFixed(decimales)
  if (!code && !Number.isInteger(v)) texte = String(Number(v.toPrecision(12)))
  if (code?.includes('#,##')) {
    const [entier, frac] = texte.split('.')
    const signe = entier.startsWith('-') ? '-' : ''
    const chiffres = signe ? entier.slice(1) : entier
    const groupe = chiffres.replace(/\B(?=(\d{3})+(?!\d))/g, '’')
    texte = `${signe}${groupe}${frac ? `.${frac}` : ''}`
  }
  return `${texte}${suffixe}`
}

export interface CelluleXlsx {
  texte: string
  nombre: boolean
  /** Vrai si `texte` a besoin de la police Noto (voir `Fragment.secoursNoto`). */
  noto?: boolean
}

async function convertirXlsx(
  zip: JSZipType,
  doc: PDFDocument,
  pol: Polices,
  rgb: RgbFn,
  avert: Set<string>,
  onProgress?: (f: number, l?: string) => void,
  collecte?: Collecte,
): Promise<void> {
  const wb = await lireXml(zip, 'xl/workbook.xml')
  const racineWb = wb?.enfants.find((e) => e.nom === 'workbook')
  if (!racineWb) throw erreur('fichier-illisible', 'xl/workbook.xml absent ou illisible')
  const relations = await lireRelations(zip, 'xl/workbook.xml')

  // Chaînes partagées : tout le texte d'un classeur y est mis en commun. Les
  // cellules s'affichent toutes dans la même police (voir `rendreFeuille`,
  // Helvetica ou Noto) : une seule vérification de disponibilité suffit.
  const notoOk = notoDisponiblePour(pol, 'sans', false, false)
  const partagees: { texte: string; noto: boolean }[] = []
  const sst = await lireXml(zip, 'xl/sharedStrings.xml')
  for (const si of enf(sst?.enfants.find((e) => e.nom === 'sst'), 'si')) {
    partagees.push(assainirTexte(tous(si, 't').map((t) => t.texte).join(''), notoOk, garderEcritures(pol)))
  }

  // Styles : on ne retient que le format de nombre de chaque cellule.
  const formats = new Map<number, string>()
  const stylesXml = await lireXml(zip, 'xl/styles.xml')
  const racineStyles = stylesXml?.enfants.find((e) => e.nom === 'styleSheet')
  const formatsPersonnalises = new Map<number, string>()
  for (const nf of enf(prem(racineStyles, 'numFmts'), 'numFmt')) {
    formatsPersonnalises.set(nombre(att(nf, 'numFmtId'), 0), att(nf, 'formatCode') ?? '')
  }
  const idFormatParXf: number[] = []
  for (const xf of enf(prem(racineStyles, 'cellXfs'), 'xf')) {
    idFormatParXf.push(nombre(att(xf, 'numFmtId'), 0))
  }
  for (const [id, code] of formatsPersonnalises) formats.set(id, code)

  const feuilles = enf(prem(racineWb, 'sheets'), 'sheet')
  const cadre = cadreA4(36)
  const ctx: Contexte = {
    doc,
    pol,
    cadre,
    page: doc.addPage([cadre.largeur, cadre.hauteur]),
    y: cadre.hauteur - cadre.margeH,
    rgb,
    titres: collecte?.titres,
  }
  let premiereFeuille = true

  for (let index = 0; index < feuilles.length; index++) {
    const feuille = feuilles[index]
    onProgress?.(0.1 + (0.8 * index) / Math.max(1, feuilles.length), 'rendu')
    const rid = att(feuille, 'id')
    const chemin = rid ? relations.get(rid) : undefined
    if (!chemin) continue
    const ws = await lireXml(zip, chemin)
    const racineWs = ws?.enfants.find((e) => e.nom === 'worksheet')
    if (!racineWs) continue

    if (existe(racineWs, 'mergeCell')) avert.add('xlsx.fusions')
    if (existe(racineWs, 'f')) avert.add('xlsx.formules')
    if (zip.file(cheminRelations(chemin))) {
      const relFeuille = await lireRelations(zip, chemin)
      for (const cible of relFeuille.values()) {
        if (cible.includes('/charts/') || cible.includes('drawing')) {
          if (cible.includes('drawing')) avert.add('xlsx.graphiques')
        }
      }
    }

    // Largeurs de colonne : unités « caractères » d'Excel converties en points.
    const largeursCol = new Map<number, number>()
    for (const col of enf(prem(racineWs, 'cols'), 'col')) {
      const min = nombre(att(col, 'min'), 1)
      const max = nombre(att(col, 'max'), min)
      const caracteres = nombre(att(col, 'width'), 8.43)
      for (let c = min; c <= Math.min(max, min + 200); c++) {
        largeursCol.set(c - 1, (caracteres * 7 + 5) * 0.75)
      }
    }

    // Contenu : on ne garde que les cellules réellement remplies.
    const grille: Map<number, Map<number, CelluleXlsx>> = new Map()
    let colonneMax = -1
    let ligneMax = -1
    const rows = enf(prem(racineWs, 'sheetData'), 'row')
    let tronque = false
    for (const row of rows) {
      const numero = nombre(att(row, 'r'), ligneMax + 2) - 1
      if (numero > 5000) {
        tronque = true
        continue
      }
      for (const c of enf(row, 'c')) {
        const ref = att(c, 'r') ?? ''
        const colonne = ref ? colonneDeReference(ref) : 0
        const type = att(c, 't')
        const styleIndex = nombre(att(c, 's'), -1)
        const idFormat = styleIndex >= 0 ? (idFormatParXf[styleIndex] ?? 0) : 0
        const codeFormat = formats.get(idFormat)
        let texte = ''
        let estNombre = false
        let noto = false
        if (type === 's') {
          const par = partagees[nombre(prem(c, 'v')?.texte, -1)]
          texte = par?.texte ?? ''
          noto = par?.noto ?? false
        } else if (type === 'inlineStr') {
          ;({ texte, noto } = assainirTexte(tous(prem(c, 'is'), 't').map((t) => t.texte).join(''), notoOk, garderEcritures(pol)))
        } else if (type === 'str') {
          ;({ texte, noto } = assainirTexte(prem(c, 'v')?.texte ?? '', notoOk, garderEcritures(pol)))
        } else if (type === 'b') {
          texte = prem(c, 'v')?.texte === '1' ? 'VRAI' : 'FAUX'
        } else if (type === 'e') {
          ;({ texte, noto } = assainirTexte(prem(c, 'v')?.texte ?? '', notoOk, garderEcritures(pol)))
        } else {
          const brut = prem(c, 'v')?.texte
          if (brut === undefined || brut === '') continue
          const valeur = Number.parseFloat(brut)
          if (!Number.isFinite(valeur)) continue
          estNombre = true
          texte = estFormatDate(codeFormat, idFormat)
            ? formaterDate(valeur, codeFormat)
            : formaterNombre(valeur, codeFormat)
        }
        if (texte === '') continue
        let ligne = grille.get(numero)
        if (!ligne) {
          ligne = new Map()
          grille.set(numero, ligne)
        }
        ligne.set(colonne, { texte, nombre: estNombre, noto })
        if (colonne > colonneMax) colonneMax = colonne
        if (numero > ligneMax) ligneMax = numero
      }
    }
    if (tronque) avert.add('xlsx.tronque')
    // Feuille vide : pas de page, comme à l'impression — sauf si le classeur
    // entier est vide, pour ne pas rendre un PDF sans rien.
    if (colonneMax < 0 && (!premiereFeuille || index < feuilles.length - 1)) continue
    const { texte: nomFeuille, noto: nomNoto } = assainirTexte(att(feuille, 'name') ?? `Feuille ${index + 1}`, notoOk, garderEcritures(pol))
    rendreFeuille(
      ctx,
      {
        nom: nomFeuille,
        nomNoto,
        grille,
        ligneMax,
        colonneMax,
        largeursCol,
      },
      premiereFeuille,
      avert,
    )
    premiereFeuille = false
  }
}

/** Feuille de calcul prête à rendre : cellules remplies et largeurs de colonne. */
export interface FeuilleGrille {
  nom: string
  /** Vrai si `nom` a besoin de la police Noto (voir `Fragment.secoursNoto`). */
  nomNoto?: boolean
  grille: Map<number, Map<number, CelluleXlsx>>
  ligneMax: number
  colonneMax: number
  largeursCol: Map<number, number>
}

/**
 * Rend une feuille : titre, puis grille de cellules, en paysage si elle est
 * trop large et en bandes de colonnes au-delà. Partagé par .xlsx et .ods.
 */
export function rendreFeuille(ctx: Contexte, feuille: FeuilleGrille, premiere: boolean, avert: Set<string>): void {
  const { grille, ligneMax, colonneMax, largeursCol } = feuille
  const pol = ctx.pol
  const largeurs: number[] = []
  for (let c = 0; c <= colonneMax; c++) largeurs.push(largeursCol.get(c) ?? 64)
  const totalLargeur = largeurs.reduce((s, l) => s + l, 0)

  // Une feuille large bascule en paysage plutôt que de rétrécir le texte. La
  // bascule se décide avant le titre : il ouvrait sinon une page portrait
  // restée presque vide.
  const dispoPortrait = A4_L - 72
  const paysage = totalLargeur > dispoPortrait && ctx.cadre.largeur < ctx.cadre.hauteur
  if (paysage) {
    ctx.cadre = { largeur: A4_H, hauteur: A4_L, margeG: 36, margeD: 36, margeH: 36, margeB: 36 }
    if (premiere && pageVide(ctx)) ctx.doc.removePage(ctx.doc.getPageCount() - 1)
    nouvellePage(ctx)
  } else if (!premiere) {
    nouvellePage(ctx)
  }

  const titre = paragrapheVide()
  titre.titre = 1
  titre.morceaux.push({
    k: 'txt',
    f: { taille: 14, gras: true, italique: false, souligne: false, couleur: NOIR, secoursNoto: feuille.nomNoto },
    texte: feuille.nom,
  })
  titre.espaceApres = 8
  rendreParagraphe(ctx, titre)

  if (colonneMax < 0) return
  const dispo = largeurUtile(ctx.cadre)

  // Mise à l'échelle, plancher à 55 % : au-delà on scinde en bandes de
  // colonnes reprises page après page, plutôt que de rendre le texte illisible.
  const echelle = Math.max(0.55, Math.min(1, dispo / Math.max(1, totalLargeur)))
  const largeursFinales = largeurs.map((l) => l * echelle)
  const taille = Math.max(6, 9 * echelle)

  const bandes: { debut: number; fin: number }[] = []
  let debut = 0
  let cumul = 0
  for (let c = 0; c <= colonneMax; c++) {
    const l = Math.min(largeursFinales[c], dispo)
    if (cumul + l > dispo && c > debut) {
      bandes.push({ debut, fin: c - 1 })
      debut = c
      cumul = 0
    }
    cumul += l
  }
  bandes.push({ debut, fin: colonneMax })
  if (bandes.length > 1) avert.add('xlsx.colonnes-scindees')

  const fragmentCellule: Fragment = {
    taille,
    gras: false,
    italique: false,
    souligne: false,
    couleur: NOIR,
  }

  for (let b = 0; b < bandes.length; b++) {
    const bande = bandes[b]
    if (b > 0) nouvellePage(ctx)
    for (let r = 0; r <= ligneMax; r++) {
      const ligne = grille.get(r)
      const contenus: { lignes: Ligne[]; x: number; largeur: number; nombre: boolean }[] = []
      let x = ctx.cadre.margeG
      let hauteur = taille * 1.35
      for (let c = bande.debut; c <= bande.fin; c++) {
        const largeurCol = Math.min(largeursFinales[c], dispo)
        const cellule = ligne?.get(c)
        const lignesCellule = cellule
          ? composerLignes(
              [{ k: 'txt', f: cellule.noto ? { ...fragmentCellule, secoursNoto: true } : fragmentCellule, texte: cellule.texte }],
              pol,
              Math.max(12, largeurCol - 6),
              1.25,
            )
          : []
        const h = lignesCellule.reduce((s, l) => s + l.hauteur, 0) + 4
        if (h > hauteur) hauteur = h
        contenus.push({
          lignes: lignesCellule,
          x,
          largeur: largeurCol,
          nombre: cellule?.nombre ?? false,
        })
        x += largeurCol
      }
      if (ctx.y - hauteur < ctx.cadre.margeB) nouvellePage(ctx)
      const haut = ctx.y
      for (const contenu of contenus) {
        ctx.page.drawRectangle({
          x: contenu.x,
          y: haut - hauteur,
          width: contenu.largeur,
          height: hauteur,
          borderWidth: 0.4,
          borderColor: ctx.rgb(GRIS_GRILLE.r, GRIS_GRILLE.g, GRIS_GRILLE.b),
        })
        ctx.y = haut - 2
        for (const l of contenu.lignes) {
          dessinerLigne(ctx, l, contenu.x + 3, contenu.largeur - 6, contenu.nombre ? 'droite' : 'gauche')
        }
      }
      ctx.y = haut - hauteur
    }
  }
}

/* ------------------------------------------------------------------ */
/* POWERPOINT (.pptx)                                                   */
/* ------------------------------------------------------------------ */

const EMU = 12700

function alignementDrawingMl(v: string | undefined): Alignement {
  if (v === 'ctr') return 'centre'
  if (v === 'r') return 'droite'
  if (v === 'just') return 'justifie'
  return 'gauche'
}

interface BoiteTexte {
  x: number
  y: number
  largeur: number
  hauteur: number
  paragraphes: Paragraphe[]
}

/** Position d'une forme, en points, coin supérieur gauche du repère PowerPoint. */
function positionDe(sp: NoeudXml): { x: number; y: number; l: number; h: number } | null {
  const xfrm = tous(sp, 'xfrm')[0]
  const off = prem(xfrm, 'off')
  const ext = prem(xfrm, 'ext')
  if (!off || !ext) return null
  return {
    x: nombre(att(off, 'x'), 0) / EMU,
    y: nombre(att(off, 'y'), 0) / EMU,
    l: nombre(att(ext, 'cx'), 0) / EMU,
    h: nombre(att(ext, 'cy'), 0) / EMU,
  }
}

function paragraphesDeTxBody(pol: Polices, txBody: NoeudXml, avert: Set<string>): Paragraphe[] {
  const sortie: Paragraphe[] = []
  for (const ap of enf(txBody, 'p')) {
    const para = paragrapheVide()
    const pPr = prem(ap, 'pPr')
    para.alignement = alignementDrawingMl(att(pPr, 'algn'))
    const niveau = nombre(att(pPr, 'lvl'), 0)
    para.retrait = niveau * 18
    para.espaceApres = 4
    para.interligne = 1.2

    let taillePuce = 18
    const morceaux: Morceau[] = []
    for (const enfant of ap.enfants) {
      if (enfant.nom === 'r') {
        const rPr = prem(enfant, 'rPr')
        const f = fragmentDefaut(nombre(att(rPr, 'sz'), 1800) / 100)
        f.gras = vraiOoxml(att(rPr, 'b')) && att(rPr, 'b') !== undefined
        f.italique = vraiOoxml(att(rPr, 'i')) && att(rPr, 'i') !== undefined
        f.souligne = att(rPr, 'u') !== undefined && att(rPr, 'u') !== 'none'
        const srgb = att(prem(rPr, 'solidFill', 'srgbClr'), 'val')
        if (srgb && /^[0-9a-fA-F]{6}$/.test(srgb)) {
          f.couleur = {
            r: Number.parseInt(srgb.slice(0, 2), 16) / 255,
            g: Number.parseInt(srgb.slice(2, 4), 16) / 255,
            b: Number.parseInt(srgb.slice(4, 6), 16) / 255,
          }
        }
        taillePuce = f.taille
        const texte = enf(enfant, 't')
          .map((t) => t.texte)
          .join('')
        morceaux.push(morceauTexte(pol, f, texte))
      } else if (enfant.nom === 'br') {
        morceaux.push({ k: 'br' })
      } else if (enfant.nom === 'fld') {
        const texte = enf(enfant, 't')
          .map((t) => t.texte)
          .join('')
        if (texte) morceaux.push(morceauTexte(pol, fragmentDefaut(18), texte))
      }
    }
    if (morceaux.length === 0) continue

    const buChar = att(prem(pPr, 'buChar'), 'char')
    const buAuto = prem(pPr, 'buAutoNum')
    if (prem(pPr, 'buNone') === undefined && (buChar || buAuto || niveau > 0)) {
      const f = fragmentDefaut(taillePuce)
      para.retrait = Math.max(18, para.retrait + 18)
      para.marqueur = buChar ? marqueurTexte(pol, f, buChar) : { texte: '•', f }
    }
    if (existe(ap, 'buBlip')) avert.add('pptx.arriere-plan')

    para.morceaux = morceaux
    sortie.push(para)
  }
  return sortie
}

async function convertirPptx(
  zip: JSZipType,
  doc: PDFDocument,
  pol: Polices,
  rgb: RgbFn,
  avert: Set<string>,
  onProgress?: (f: number, l?: string) => void,
  collecte?: Collecte,
): Promise<void> {
  const pres = await lireXml(zip, 'ppt/presentation.xml')
  const racine = pres?.enfants.find((e) => e.nom === 'presentation')
  if (!racine) throw erreur('fichier-illisible', 'ppt/presentation.xml absent ou illisible')

  const sldSz = prem(racine, 'sldSz')
  const largeur = nombre(att(sldSz, 'cx'), 12192000) / EMU
  const hauteur = nombre(att(sldSz, 'cy'), 6858000) / EMU

  const relations = await lireRelations(zip, 'ppt/presentation.xml')
  const chemins: string[] = []
  for (const sldId of enf(prem(racine, 'sldIdLst'), 'sldId')) {
    const rid = att(sldId, 'id')
    const chemin = rid ? relations.get(rid) : undefined
    if (chemin) chemins.push(chemin)
  }
  if (chemins.length === 0) throw erreur('fichier-illisible', 'aucune diapositive trouvée')

  // Notes du présentateur : signalées seulement si l'une porte du texte (un
  // numéro de diapositive seul ne compte pas ; PowerPoint et pptxgenjs créent
  // des pages de notes vides).
  for (const chemin of Object.keys(zip.files).filter((f) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(f))) {
    const notes = await lireXml(zip, chemin)
    if (tous(notes, 't').some((t) => /[^\d\s]/.test(t.texte))) {
      avert.add('pptx.notes')
      break
    }
  }
  const cacheImages = new Map<string, PDFImage | null>()

  for (let i = 0; i < chemins.length; i++) {
    onProgress?.(0.1 + (0.8 * i) / chemins.length, 'rendu')
    const slide = await lireXml(zip, chemins[i])
    const racineSlide = slide?.enfants.find((e) => e.nom === 'sld')
    const page = doc.addPage([largeur, hauteur])
    if (!racineSlide) continue
    const relSlide = await lireRelations(zip, chemins[i])
    const arbre = prem(racineSlide, 'cSld', 'spTree')
    if (!arbre) continue
    if (prem(racineSlide, 'cSld', 'bg')) avert.add('pptx.arriere-plan')
    if (existe(racineSlide, 'graphicFrame')) avert.add('pptx.graphiques')

    // Formes, y compris celles regroupées.
    const formes: NoeudXml[] = []
    const pics: NoeudXml[] = []
    const collecter = (n: NoeudXml) => {
      for (const e of n.enfants) {
        if (e.nom === 'sp') formes.push(e)
        else if (e.nom === 'pic') pics.push(e)
        else if (e.nom === 'grpSp') collecter(e)
      }
    }
    collecter(arbre)

    for (const pic of pics) {
      const rid = att(tous(pic, 'blip')[0], 'embed')
      const chemin = rid ? relSlide.get(rid) : undefined
      if (!chemin) continue
      const image = await embarquerImage(doc, zip, chemin, cacheImages, avert)
      if (!image) continue
      const pos = positionDe(pic)
      if (!pos || pos.l <= 0 || pos.h <= 0) continue
      page.drawImage(image, {
        x: pos.x,
        y: hauteur - pos.y - pos.h,
        width: pos.l,
        height: pos.h,
      })
    }

    const boites: BoiteTexte[] = []
    for (const sp of formes) {
      const txBody = prem(sp, 'txBody')
      if (!txBody) continue
      const paragraphes = paragraphesDeTxBody(pol, txBody, avert)
      if (paragraphes.length === 0) continue
      const pos = positionDe(sp)
      if (pos && pos.l > 4 && pos.h > 4) {
        boites.push({ x: pos.x, y: pos.y, largeur: pos.l, hauteur: pos.h, paragraphes })
        continue
      }
      // Espace réservé sans géométrie propre : la position vient de la
      // disposition, qu'on ne suit pas. On pose une boîte plausible et on
      // le signale plutôt que de perdre le texte.
      avert.add('pptx.placeholders')
      const type = att(prem(sp, 'nvSpPr', 'nvPr', 'ph'), 'type') ?? 'body'
      const titre = type === 'title' || type === 'ctrTitle'
      boites.push({
        x: largeur * 0.07,
        y: titre ? hauteur * 0.08 : hauteur * 0.3,
        largeur: largeur * 0.86,
        hauteur: titre ? hauteur * 0.2 : hauteur * 0.62,
        paragraphes,
      })
    }

    for (const boite of boites) {
      const ctx: Contexte = {
        doc,
        pol,
        cadre: {
          largeur,
          hauteur,
          margeG: boite.x + 3,
          margeD: largeur - boite.x - boite.largeur + 3,
          margeH: boite.y,
          margeB: Math.max(0, hauteur - boite.y - boite.hauteur),
        },
        page,
        y: hauteur - boite.y - 2,
        rgb,
        liens: collecte?.liens,
        coupe: true,
      }
      const bas = Math.max(0, hauteur - boite.y - boite.hauteur)
      for (const para of boite.paragraphes) {
        // Une diapositive ne se pagine pas : le texte qui déborde est coupé.
        if (ctx.y < bas) break
        rendreParagraphe(ctx, para)
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Point d'entrée                                                       */
/* ------------------------------------------------------------------ */

async function octetsDe(entree: EntreeOffice): Promise<{ nom: string; octets: Uint8Array }> {
  // `File` possède désormais une méthode `bytes()` : on ne peut pas
  // distinguer les deux formes d'entrée sur le seul nom de la propriété.
  const brut = entree as {
    name: string
    bytes?: Uint8Array
    arrayBuffer?: () => Promise<ArrayBuffer>
  }
  if (brut.bytes instanceof Uint8Array) return { nom: brut.name, octets: brut.bytes }
  if (typeof brut.arrayBuffer !== 'function') {
    throw erreur('fichier-illisible', 'entrée illisible')
  }
  return { nom: brut.name, octets: new Uint8Array(await brut.arrayBuffer()) }
}

/** Signature OLE2 : les anciens .doc/.xls/.ppt binaires commencent ainsi. */
function estAncienFormat(o: Uint8Array): boolean {
  return o.length > 8 && o[0] === 0xd0 && o[1] === 0xcf && o[2] === 0x11 && o[3] === 0xe0
}

/**
 * Texte d'un fichier Markdown ou brut. UTF-8 d'abord (le cas courant) ; un
 * fichier qui n'en est pas — Bloc-notes d'un ancien Windows — est relu en
 * Windows-1252 plutôt que de semer des losanges. UTF-16 reconnu à sa marque.
 */
export function decoderTexte(octets: Uint8Array): string {
  if (octets.length >= 2 && octets[0] === 0xff && octets[1] === 0xfe) {
    return new TextDecoder('utf-16le').decode(octets.subarray(2))
  }
  if (octets.length >= 2 && octets[0] === 0xfe && octets[1] === 0xff) {
    return new TextDecoder('utf-16be').decode(octets.subarray(2))
  }
  try {
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: false }).decode(octets)
  } catch {
    return new TextDecoder('windows-1252').decode(octets)
  }
}

/** Pose les liens relevés pendant le rendu en annotations cliquables. */
async function poserLiens(doc: PDFDocument, liens: LienRendu[]): Promise<void> {
  if (liens.length === 0) return
  const { PDFString } = await chargerPdfLib()
  for (const l of liens) {
    let url = l.url
    try {
      // Une adresse avec accents ou espaces doit être encodée pour tenir en
      // chaîne PDF ASCII ; une adresse déjà encodée ne bouge pas.
      url = /^[\x21-\x7e]+$/.test(url) ? url : encodeURI(url)
    } catch {
      continue
    }
    const annot = doc.context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [l.x1, l.y1, l.x2, l.y2],
      Border: [0, 0, 0],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
    })
    l.page.node.addAnnot(doc.context.register(annot))
  }
}

/** Signets du PDF d'après les titres relevés, niveaux ramenés à la racine. */
async function poserSignets(doc: PDFDocument, titres: TitreRendu[]): Promise<void> {
  if (titres.length === 0) return
  const { ecrireOutline, normaliserNiveaux } = await import('./outline')
  const plusHaut = titres.reduce((m, t) => Math.min(m, t.niveau), Number.POSITIVE_INFINITY)
  await ecrireOutline(
    doc,
    normaliserNiveaux(
      titres.map((t) => ({ title: t.texte, pageIndex: t.page, level: t.niveau - plusHaut })),
    ),
  )
}

/** Numéros « n / total » en bas de page (Markdown, texte brut). */
function numeroterPages(doc: PDFDocument, pol: Polices, rgb: RgbFn): void {
  const pages = doc.getPages()
  const f = fragmentDefaut(8.5)
  f.couleur = { r: 0.4, g: 0.4, b: 0.42 }
  const fonte = police(pol, f)
  pages.forEach((page, i) => {
    const texte = `${i + 1} / ${pages.length}`
    const { width } = page.getSize()
    const l = fonte.widthOfTextAtSize(texte, f.taille)
    page.drawText(texte, { x: (width - l) / 2, y: 22, size: f.taille, font: fonte, color: rgb(f.couleur.r, f.couleur.g, f.couleur.b) })
  })
}

/**
 * Polices à télécharger pour convertir ce document — chinois, japonais,
 * coréen — et leur poids, pour l'annoncer avant le clic. Vide si le document
 * n'en demande pas ou si elles sont déjà dans le cache du navigateur. Ne
 * charge rien d'autre que le fichier lui-même (et JSZip pour une archive).
 * Une police chinoise de secours, chargée seulement si des idéogrammes
 * manquent à la police principale, n'est pas annoncée ici.
 */
export async function policesATelecharger(file: EntreeOffice): Promise<{ variante: VarianteCjk; octets: number }[]> {
  try {
    const { nom, octets } = await octetsDe(file)
    const format = isOfficeFile(nom)
    if (!format || estAncienFormat(octets)) return []
    const besoins = besoinsVides()
    if (format === 'md' || format === 'txt' || format === 'rtf' || format === 'html') {
      const texte = format === 'rtf' ? (await import('./rtfToPdf')).texteVisibleRtf(new TextDecoder('windows-1252').decode(octets)) : decoderTexte(octets)
      analyserEcritures(format === 'html' ? decoderEntites(texte) : texte, besoins)
    } else {
      const JSZip = await chargerJszip()
      await analyserArchive(await JSZip.loadAsync(octets), besoins)
    }
    const liste: { variante: VarianteCjk; octets: number }[] = []
    for (const variante of variantesCjk(besoins)) {
      if (!(await policeCjkEnCache(variante))) liste.push({ variante, octets: taillePoliceCjk(variante) })
    }
    return liste
  } catch {
    return []
  }
}

/**
 * Convertit un document bureautique en PDF, dans le navigateur, sans aucune
 * requête réseau. Renvoie le PDF et la liste des codes d'avertissement à
 * montrer à l'utilisateur (voir `messageAvertissement`).
 */
export async function officeToPdf(
  file: EntreeOffice,
  opts?: OptionsOfficeToPdf,
): Promise<ResultatOfficeToPdf> {
  const onProgress = opts?.onProgress
  const { nom, octets } = await octetsDe(file)
  onProgress?.(0.02, 'lecture')

  const format = isOfficeFile(nom)
  if (!format) {
    if (/\.(doc|xls|ppt)$/i.test(nom) || estAncienFormat(octets)) {
      throw erreur('ancien-format', `${nom} : ancien format binaire non pris en charge`)
    }
    throw erreur('format-inconnu', `${nom} : extension non reconnue`)
  }
  if (estAncienFormat(octets)) {
    throw erreur('ancien-format', `${nom} : ancien format binaire non pris en charge`)
  }

  const libPdf = await chargerPdfLib()
  retenirOperateurs(libPdf)
  const { PDFDocument, StandardFonts, rgb } = libPdf
  const doc = await PDFDocument.create()
  doc.setProducer('VellumPDF')
  doc.setCreator('VellumPDF — vellumpdf.ch')
  const collecte: Collecte = { titres: [], liens: [] }
  caracteresRemplaces = 0
  // Formats lus comme du texte (pas d'archive) ; l'EPUB en est une, mais
  // comme eux il ne porte pas de mise en page : il prend les réglages de
  // l'écran (format, marges, police, numéros).
  const texteSeul = format === 'md' || format === 'txt' || format === 'rtf' || format === 'html'
  const avecMiseEnPage = texteSeul || format === 'epub'
  // Un RTF nomme ses polices, remplacées comme celles de Word ; Markdown,
  // texte, HTML et EPUB prennent la police choisie à l'écran.
  const substitutionPolices = !(format === 'md' || format === 'txt' || format === 'html' || format === 'epub')
  const avert = new Set<string>(substitutionPolices ? ['polices-remplacees'] : [])
  const miseEnPage: MiseEnPageTexte = { ...MISE_EN_PAGE_DEFAUT, ...opts?.miseEnPage }

  // Le document est lu (texte décodé, ou archive dézippée) avant de créer les
  // polices : c'est ce qui dit si un caractère hors WinAnsi rend nécessaire
  // le chargement des polices Noto (polonais, grec, cyrillique…) ou de celles
  // d'une écriture (arabe, hébreu, chinois, japonais, coréen) — jamais au
  // premier affichage, seulement pour les documents qui en ont besoin.
  let zip: JSZipType | undefined
  let texteSource = ''
  let besoinNoto: boolean
  const besoins = besoinsVides()
  if (texteSeul) {
    // Un RTF est de l'ASCII (le reste passe par \'hh et \uN) : pas de
    // détection d'encodage, dont l'heuristique se tromperait sur ses octets.
    texteSource = format === 'rtf' ? new TextDecoder('windows-1252').decode(octets) : decoderTexte(octets)
    // RTF : texte visible décodé comme à la conversion (\uN, octets dans la
    // page de code de leur police), sans les noms de la table des polices.
    const lu =
      format === 'rtf'
        ? (await import('./rtfToPdf')).texteVisibleRtf(texteSource)
        : format === 'html'
          ? decoderEntites(texteSource)
          : texteSource
    besoinNoto = necessiteNoto(lu)
    analyserEcritures(lu, besoins)
  } else {
    const JSZip = await chargerJszip()
    try {
      zip = await JSZip.loadAsync(octets)
    } catch {
      throw erreur('fichier-illisible', `${nom} : archive illisible`)
    }
    besoinNoto = await analyserArchive(zip, besoins)
  }
  const besoinEcritures = aBesoinEtendu(besoins)

  // Pas de réseau, module absent… : repli sur les polices standard (voir
  // `assainirTexte`, qui remplace alors par « ? » avec l'avertissement
  // habituel plutôt que de dessiner un caractère qu'aucune police embarquée
  // ne sait tracer).
  let notoCache: CachePolicesNoto | undefined
  let ecritures: PolicesEcritures | undefined
  if (besoinNoto || besoinEcritures) {
    let fontkit: unknown
    try {
      fontkit = (await import('@pdf-lib/fontkit')).default
    } catch {
      fontkit = undefined
    }
    if (fontkit) {
      doc.registerFontkit(fontkit as Parameters<PDFDocument['registerFontkit']>[0])
      if (besoinNoto) {
        try {
          notoCache = await creerPolicesNoto(doc, fontkit, (f) => chargerOctetsNotoParDefaut(f, opts?.policesNoto))
        } catch {
          notoCache = undefined
        }
      }
      if (besoinEcritures) {
        try {
          if (besoins.arabe || besoins.hebreu) await chargerBidi()
          ecritures = await creerPolicesEcritures(doc, besoins, {
            chargerLocal: (f) => chargerOctetsNotoParDefaut(f, opts?.policesNoto),
            chargerCjk: async (v) => opts?.policesCjk?.get(v) ?? (await chargerPoliceCjk(v, (recus, total) => opts?.onPolice?.(v, recus, total))),
            chargerWasm: opts?.wasmHarfbuzz,
          })
        } catch {
          ecritures = undefined
        }
      }
    }
  }
  const pol = creerPolices(doc, StandardFonts, notoCache)
  if (ecritures) pol.ecritures = ecritures

  onProgress?.(0.1, 'rendu')
  const argsTexte = { doc, pol, rgb, avert, collecte, miseEnPage, ressources: opts?.ressources, onProgress }
  if (texteSeul) {
    if (format === 'md' || format === 'txt') {
      const { convertirMarkdown, convertirTexteBrut } = await import('./markdownToPdf')
      if (format === 'md') await convertirMarkdown(texteSource, argsTexte)
      else await convertirTexteBrut(texteSource, argsTexte)
    } else if (format === 'rtf') {
      const { convertirRtf } = await import('./rtfToPdf')
      await convertirRtf(texteSource, argsTexte)
    } else {
      const { convertirHtml } = await import('./htmlToPdf')
      await convertirHtml(texteSource, argsTexte)
    }
  } else {
    if (format === 'docx') await convertirDocx(zip!, doc, pol, rgb, avert, onProgress, collecte)
    else if (format === 'xlsx') await convertirXlsx(zip!, doc, pol, rgb, avert, onProgress, collecte)
    else if (format === 'pptx') await convertirPptx(zip!, doc, pol, rgb, avert, onProgress, collecte)
    else if (format === 'epub') {
      const { convertirEpub } = await import('./epubToPdf')
      await convertirEpub(zip!, argsTexte)
    } else {
      const { convertirOdf } = await import('./odfToPdf')
      await convertirOdf(format, zip!, { doc, pol, rgb, avert, collecte, onProgress })
    }
  }

  if (doc.getPageCount() === 0) doc.addPage([A4_L, A4_H])

  onProgress?.(0.92, 'ecriture')
  if (avecMiseEnPage && miseEnPage.numeros) numeroterPages(doc, pol, rgb)
  await poserLiens(doc, collecte.liens)
  if (opts?.signets !== false) await poserSignets(doc, collecte.titres)
  // Titre du PDF : celui qu'a posé le convertisseur (en-tête YAML d'un
  // Markdown), sinon le premier titre du document, sinon le nom du fichier.
  const titre = doc.getTitle() ?? collecte.titres[0]?.texte
  doc.setTitle(titre && titre.length <= 200 ? titre : nom.replace(/\.[^.]+$/, ''), { showInWindowTitleBar: true })
  if (caracteresRemplaces > 0) avert.add('caracteres-remplaces')

  onProgress?.(0.95, 'ecriture')
  elaguerPolices(doc, libPdf)
  const pdf = await doc.save({ useObjectStreams: false })
  onProgress?.(1, 'ecriture')
  return { pdf, avertissements: [...avert] }
}

/* ------------------------------------------------------------------ */
/* Traduction des avertissements                                        */
/* ------------------------------------------------------------------ */

type MessagesAvertissement = Record<Lang, string>

const AVERTISSEMENTS: Record<string, MessagesAvertissement> = {
  'polices-remplacees': {
    fr: 'Les polices d’origine sont remplacées par une police standard du PDF : l’espacement du texte peut légèrement changer.',
    de: 'Die Originalschriften werden durch eine PDF-Standardschrift ersetzt: Die Textbreite kann leicht abweichen.',
    it: 'I caratteri originali sono sostituiti da un carattere standard del PDF: la spaziatura del testo può cambiare leggermente.',
    en: 'The original fonts are replaced with a standard PDF font, so text spacing may shift slightly.',
    es: 'Las fuentes originales se sustituyen por una fuente estándar del PDF: el espaciado del texto puede cambiar ligeramente.',
    pt: 'As fontes originais são substituídas por uma fonte padrão do PDF: o espaçamento do texto pode mudar levemente.',
    hi: 'मूल फ़ॉन्ट की जगह PDF का मानक फ़ॉन्ट लगाया गया है: टेक्स्ट की स्पेसिंग थोड़ी बदल सकती है।',
    ar: 'تُستبدل الخطوط الأصلية بخط قياسي من خطوط PDF: قد تتغير المسافات في النص قليلًا.',
    th: 'แบบอักษรต้นฉบับถูกแทนที่ด้วยแบบอักษรมาตรฐานของ PDF ระยะห่างของข้อความอาจเปลี่ยนเล็กน้อย',
    ja: '元のフォントは、PDFの標準フォントに置き換えられます。テキストの間隔が、わずかに変わることがあります。',
    uk: 'Оригінальні шрифти замінено стандартним шрифтом PDF: інтервали в тексті можуть трохи змінитися.',
    ko: '원본 글꼴은 PDF 표준 글꼴로 대체됩니다. 텍스트 간격이 약간 달라질 수 있습니다.',
    ru: 'Исходные шрифты заменены стандартным шрифтом PDF: интервалы в тексте могут немного измениться.',
    zh: '原有字体会被 PDF 的标准字体取代：文字的间距可能略有变化。',
    pl: 'Oryginalne czcionki są zastępowane standardową czcionką PDF: odstępy w tekście mogą się nieznacznie zmienić.',
    tr: 'Orijinal yazı tipleri standart bir PDF yazı tipiyle değiştirilir: metin aralığı hafifçe değişebilir.',
    id: 'Font asli diganti dengan font standar PDF: jarak antarhuruf teks dapat sedikit berubah.',
    nl: 'De originele lettertypen worden vervangen door een standaardlettertype van de PDF: de tekstspatiëring kan licht veranderen.',
    vi: 'Các phông chữ gốc được thay thế bằng một phông chữ chuẩn của PDF: khoảng cách chữ có thể thay đổi đôi chút.',
  },
  'image-ignoree': {
    fr: 'Images ignorées, dans un format que le PDF ne sait pas embarquer (%s). Seuls PNG et JPEG sont repris.',
    de: 'Bilder übersprungen, deren Format sich nicht in ein PDF einbetten lässt (%s). Übernommen werden nur PNG und JPEG.',
    it: 'Immagini ignorate, in un formato che il PDF non può incorporare (%s). Vengono ripresi solo PNG e JPEG.',
    en: 'Images skipped because their format cannot be embedded in a PDF (%s). Only PNG and JPEG are kept.',
    es: 'Imágenes omitidas, en un formato que el PDF no puede incorporar (%s). Solo se conservan PNG y JPEG.',
    pt: 'Imagens omitidas, em um formato que o PDF não consegue incorporar (%s). Somente PNG e JPEG são mantidos.',
    hi: 'ऐसे फ़ॉर्मेट की इमेज छोड़ दी गईं जिन्हें PDF एम्बेड नहीं कर सकती (%s)। सिर्फ़ PNG और JPEG ली जाती हैं।',
    ar: 'تم تجاهل صور بصيغة لا يستطيع PDF تضمينها (%s). لا تُنقل سوى صيغتي PNG وJPEG.',
    th: 'ข้ามรูปภาพที่อยู่ในรูปแบบที่ PDF ฝังไม่ได้ (%s) ระบบนำมาเฉพาะ PNG และ JPEG',
    ja: 'PDFに埋め込めない形式のため、画像を省きました（%s）。PNGとJPEGだけが保持されます。',
    uk: 'Зображення пропущено: формат, який PDF не може вбудувати (%s). Зберігаються лише PNG і JPEG.',
    ko: 'PDF에 포함할 수 없는 형식의 이미지(%s)는 생략되었습니다. PNG와 JPEG만 유지됩니다.',
    ru: 'Изображения пропущены: они в формате, который PDF не умеет встраивать (%s). Переносятся только PNG и JPEG.',
    zh: '有图片被忽略，其格式是 PDF 无法嵌入的（%s）。只保留 PNG 和 JPEG。',
    pl: 'Obrazy pominięte, w formacie którego PDF nie potrafi osadzić (%s). Zachowywane są tylko PNG i JPEG.',
    tr: 'PDF’in gömemeyeceği bir biçimdeki görseller atlandı (%s). Yalnızca PNG ve JPEG korunur.',
    id: 'Gambar dilewati, dalam format yang tidak dapat disematkan ke PDF (%s). Hanya PNG dan JPEG yang dipertahankan.',
    nl: 'Afbeeldingen overgeslagen, in een formaat dat de PDF niet kan opnemen (%s). Alleen PNG en JPEG worden behouden.',
    vi: 'Hình ảnh bị bỏ qua, ở định dạng mà PDF không thể nhúng vào (%s). Chỉ PNG và JPEG được giữ lại.',
  },
  'docx.entetes-pieds': {
    fr: 'Les en-têtes et pieds de page du document ne sont pas repris.',
    de: 'Kopf- und Fusszeilen des Dokuments werden nicht übernommen.',
    it: 'Le intestazioni e i piè di pagina del documento non vengono ripresi.',
    en: 'Headers and footers from the document are not carried over.',
    es: 'Los encabezados y pies de página del documento no se conservan.',
    pt: 'Os cabeçalhos e rodapés do documento não são mantidos.',
    hi: 'दस्तावेज़ के हेडर और फ़ुटर नहीं लिए गए हैं।',
    ar: 'لا تُنقل ترويسات المستند وتذييلات صفحاته.',
    th: 'ส่วนหัวและส่วนท้ายของเอกสารไม่ถูกนำมา',
    ja: 'ドキュメントのヘッダーとフッターは保持されません。',
    uk: 'Колонтитули документа не зберігаються.',
    ko: '문서의 머리글과 바닥글은 유지되지 않습니다.',
    ru: 'Верхние и нижние колонтитулы документа не переносятся.',
    zh: '文档的页眉和页脚没有保留。',
    pl: 'Nagłówki i stopki dokumentu nie są zachowywane.',
    tr: 'Belgenin üst ve alt bilgileri korunmuyor.',
    id: 'Header dan footer dokumen tidak dipertahankan.',
    nl: 'De kop- en voetteksten van het document worden niet behouden.',
    vi: 'Phần đầu trang và chân trang của tài liệu không được giữ lại.',
  },
  'docx.notes': {
    fr: 'Les notes de bas de page ne sont pas reprises.',
    de: 'Fussnoten werden nicht übernommen.',
    it: 'Le note a piè di pagina non vengono riprese.',
    en: 'Footnotes are not carried over.',
    es: 'Las notas al pie no se conservan.',
    pt: 'As notas de rodapé não são mantidas.',
    hi: 'फ़ुटनोट नहीं लिए गए हैं।',
    ar: 'لا تُنقل حواشي أسفل الصفحة.',
    th: 'เชิงอรรถไม่ถูกนำมา',
    ja: '脚注は保持されません。',
    uk: 'Виноски не зберігаються.',
    ko: '각주는 유지되지 않습니다.',
    ru: 'Сноски не переносятся.',
    zh: '脚注没有保留。',
    pl: 'Przypisy dolne nie są zachowywane.',
    tr: 'Dipnotlar korunmuyor.',
    id: 'Catatan kaki tidak dipertahankan.',
    nl: 'De voetnoten worden niet behouden.',
    vi: 'Chú thích cuối trang không được giữ lại.',
  },
  'docx.formes': {
    fr: 'Zones de texte flottantes, formes et objets dessinés ne sont pas repris.',
    de: 'Frei positionierte Textfelder, Formen und Zeichnungsobjekte werden nicht übernommen.',
    it: 'Caselle di testo flottanti, forme e oggetti disegnati non vengono ripresi.',
    en: 'Floating text boxes, shapes and drawing objects are not carried over.',
    es: 'Los cuadros de texto flotantes, las formas y los objetos dibujados no se conservan.',
    pt: 'As caixas de texto flutuantes, as formas e os objetos desenhados não são mantidos.',
    hi: 'तैरते टेक्स्ट बॉक्स, आकृतियाँ और बनाई गई वस्तुएँ नहीं ली गई हैं।',
    ar: 'لا تُنقل مربعات النص العائمة والأشكال والكائنات المرسومة.',
    th: 'กล่องข้อความลอย รูปทรง และวัตถุที่วาดไม่ถูกนำมา',
    ja: '浮動のテキストボックス、図形、描画されたオブジェクトは保持されません。',
    uk: 'Плаваючі текстові поля, фігури та намальовані обʼєкти не зберігаються.',
    ko: '떠 있는 텍스트 상자, 도형, 그린 개체는 유지되지 않습니다.',
    ru: 'Плавающие текстовые поля, фигуры и нарисованные объекты не переносятся.',
    zh: '浮动文本框、形状和绘制的对象没有保留。',
    pl: 'Pływające pola tekstowe, kształty i obiekty rysunkowe nie są zachowywane.',
    tr: 'Kayan metin kutuları, şekiller ve çizim nesneleri korunmuyor.',
    id: 'Kotak teks mengambang, bentuk, dan objek gambar tidak dipertahankan.',
    nl: 'De zwevende tekstvakken, vormen en getekende objecten worden niet behouden.',
    vi: 'Hộp văn bản nổi, hình dạng và các đối tượng vẽ không được giữ lại.',
  },
  'docx.tableaux-imbriques': {
    fr: 'Un tableau imbriqué dans une cellule n’a pas été repris.',
    de: 'Eine in eine Zelle verschachtelte Tabelle wurde nicht übernommen.',
    it: 'Una tabella annidata in una cella non è stata ripresa.',
    en: 'A table nested inside a cell was not carried over.',
    es: 'Una tabla anidada dentro de una celda no se ha conservado.',
    pt: 'Uma tabela aninhada dentro de uma célula não foi mantida.',
    hi: 'किसी सेल के भीतर की नेस्टेड तालिका नहीं ली गई।',
    ar: 'لم يُنقل جدول متداخل داخل خلية.',
    th: 'ตารางที่ซ้อนอยู่ในเซลล์ไม่ถูกนำมา',
    ja: 'セルの中に入れ子になった表は、保持されませんでした。',
    uk: 'Вкладену в комірку таблицю не збережено.',
    ko: '셀 안에 중첩된 표는 유지되지 않았습니다.',
    ru: 'Таблица, вложенная в ячейку, не была перенесена.',
    zh: '单元格内嵌套的表格没有保留。',
    pl: 'Tabela zagnieżdżona w komórce nie została zachowana.',
    tr: 'Bir hücrenin içine yerleştirilmiş bir tablo korunmadı.',
    id: 'Tabel yang disisipkan di dalam sel tidak dipertahankan.',
    nl: 'Een tabel die genest is in een cel werd niet behouden.',
    vi: 'Một bảng lồng bên trong một ô không được giữ lại.',
  },
  'xlsx.formules': {
    fr: 'Les formules sont remplacées par leur dernier résultat calculé par Excel.',
    de: 'Formeln werden durch das zuletzt von Excel berechnete Ergebnis ersetzt.',
    it: 'Le formule sono sostituite dall’ultimo risultato calcolato da Excel.',
    en: 'Formulas are replaced by the last result Excel calculated.',
    es: 'Las fórmulas se sustituyen por el último resultado calculado por Excel.',
    pt: 'As fórmulas são substituídas pelo último resultado calculado pelo Excel.',
    hi: 'फ़ॉर्मूले की जगह Excel द्वारा गणना किया गया उनका आख़िरी नतीजा रखा गया है।',
    ar: 'تُستبدل الصيغ بآخر نتيجة حسبها Excel.',
    th: 'สูตรถูกแทนที่ด้วยผลลัพธ์ล่าสุดที่ Excel คำนวณไว้',
    ja: '数式は、Excelが最後に計算した結果に置き換えられます。',
    uk: 'Формули замінено останнім результатом, обчисленим Excel.',
    ko: '수식은 Excel이 마지막으로 계산한 결과로 대체됩니다.',
    ru: 'Формулы заменены их последним результатом, вычисленным в Excel.',
    zh: '公式会被替换为 Excel 最近一次计算的结果。',
    pl: 'Formuły są zastępowane ich ostatnim wynikiem obliczonym przez Excela.',
    tr: 'Formüller, Excel’in hesapladığı son sonuçla değiştirilir.',
    id: 'Rumus diganti dengan hasil terakhir yang dihitung oleh Excel.',
    nl: 'De formules worden vervangen door het laatste resultaat dat door Excel is berekend.',
    vi: 'Các công thức được thay thế bằng kết quả tính toán gần nhất của Excel.',
  },
  'xlsx.fusions': {
    fr: 'Les cellules fusionnées sont affichées comme des cellules ordinaires.',
    de: 'Verbundene Zellen werden als normale Zellen dargestellt.',
    it: 'Le celle unite sono visualizzate come celle normali.',
    en: 'Merged cells are shown as ordinary cells.',
    es: 'Las celdas combinadas se muestran como celdas normales.',
    pt: 'As células mescladas aparecem como células normais.',
    hi: 'मर्ज किए गए सेल सामान्य सेल की तरह दिखाए गए हैं।',
    ar: 'تُعرض الخلايا المدمجة كخلايا عادية.',
    th: 'เซลล์ที่ผสานจะแสดงเป็นเซลล์ธรรมดา',
    ja: '結合セルは、通常のセルとして表示されます。',
    uk: 'Обʼєднані комірки відображаються як звичайні.',
    ko: '병합된 셀은 일반 셀로 표시됩니다.',
    ru: 'Объединённые ячейки отображаются как обычные ячейки.',
    zh: '合并单元格会按普通单元格显示。',
    pl: 'Scalone komórki są wyświetlane jako zwykłe komórki.',
    tr: 'Birleştirilmiş hücreler sıradan hücreler olarak görünür.',
    id: 'Sel yang digabung ditampilkan sebagai sel biasa.',
    nl: 'Samengevoegde cellen worden weergegeven als gewone cellen.',
    vi: 'Các ô đã gộp được hiển thị như những ô bình thường.',
  },
  'xlsx.graphiques': {
    fr: 'Les graphiques et les images insérés dans les feuilles ne sont pas repris.',
    de: 'Diagramme und in die Blätter eingefügte Bilder werden nicht übernommen.',
    it: 'I grafici e le immagini inseriti nei fogli non vengono ripresi.',
    en: 'Charts and pictures placed on the sheets are not carried over.',
    es: 'Los gráficos e imágenes colocados en las hojas no se conservan.',
    pt: 'Os gráficos e imagens colocados nas planilhas não são mantidos.',
    hi: 'शीट में डाले गए चार्ट और इमेज नहीं ली गई हैं।',
    ar: 'لا تُنقل الرسوم البيانية والصور المدرجة في الأوراق.',
    th: 'กราฟและรูปภาพที่แทรกในชีตไม่ถูกนำมา',
    ja: '表計算に置かれたグラフや画像は、保持されません。',
    uk: 'Діаграми та зображення, розміщені на аркушах, не зберігаються.',
    ko: '스프레드시트에 배치된 차트와 이미지는 유지되지 않습니다.',
    ru: 'Диаграммы и изображения, вставленные в листы, не переносятся.',
    zh: '工作表中插入的图表和图片没有保留。',
    pl: 'Wykresy i obrazy wstawione do arkuszy nie są zachowywane.',
    tr: 'Sayfalara yerleştirilen grafikler ve görseller korunmuyor.',
    id: 'Grafik dan gambar yang disisipkan pada lembar kerja tidak dipertahankan.',
    nl: 'De grafieken en afbeeldingen die in de werkbladen zijn geplaatst, worden niet behouden.',
    vi: 'Biểu đồ và hình ảnh chèn trong các trang tính không được giữ lại.',
  },
  'xlsx.tronque': {
    fr: 'Feuille très longue : seules les 5000 premières lignes sont converties.',
    de: 'Sehr langes Blatt: Nur die ersten 5000 Zeilen werden umgewandelt.',
    it: 'Foglio molto lungo: vengono convertite solo le prime 5000 righe.',
    en: 'Very long sheet: only the first 5,000 rows are converted.',
    es: 'Hoja muy larga: solo se convierten las primeras 5000 filas.',
    pt: 'Planilha muito longa: somente as primeiras 5000 linhas são convertidas.',
    hi: 'बहुत लंबी शीट: सिर्फ़ पहली 5000 पंक्तियाँ बदली गई हैं।',
    ar: 'ورقة طويلة جدًا: لا يُحوَّل سوى أول 5000 سطر.',
    th: 'ชีตยาวมาก แปลงเฉพาะ 5000 แถวแรก',
    ja: '表計算が長すぎます。最初の5000行だけが変換されます。',
    uk: 'Дуже довга таблиця: конвертуються лише перші 5000 рядків.',
    ko: '스프레드시트가 너무 깁니다. 처음 5000행만 변환됩니다.',
    ru: 'Очень длинный лист: преобразуются только первые 5000 строк.',
    zh: '工作表过长：只转换前 5000 行。',
    pl: 'Bardzo długi arkusz: konwertowanych jest tylko pierwszych 5000 wierszy.',
    tr: 'Çok uzun sayfa: yalnızca ilk 5000 satır dönüştürülür.',
    id: 'Lembar kerja sangat panjang: hanya 5000 baris pertama yang dikonversi.',
    nl: 'Werkblad te lang: alleen de eerste 5000 rijen worden geconverteerd.',
    vi: 'Trang tính quá dài: chỉ 5000 dòng đầu tiên được chuyển đổi.',
  },
  'xlsx.colonnes-scindees': {
    fr: 'Feuille trop large pour une page : les colonnes se poursuivent sur les pages suivantes.',
    de: 'Blatt zu breit für eine Seite: Die Spalten werden auf den Folgeseiten fortgesetzt.',
    it: 'Foglio troppo largo per una pagina: le colonne proseguono nelle pagine successive.',
    en: 'The sheet is too wide for one page: the columns continue on the following pages.',
    es: 'La hoja es demasiado ancha para una página: las columnas continúan en las páginas siguientes.',
    pt: 'A planilha é larga demais para uma página: as colunas continuam nas páginas seguintes.',
    hi: 'शीट एक पृष्ठ के लिए बहुत चौड़ी है: स्तंभ अगले पृष्ठों पर जारी रहते हैं।',
    ar: 'ورقة أعرض من أن تتسع في صفحة: تستمر الأعمدة في الصفحات التالية.',
    th: 'ชีตกว้างเกินกว่าจะอยู่ในหนึ่งหน้า คอลัมน์จะต่อไปในหน้าถัดไป',
    ja: '表計算が1ページに収まらないほど横に長いため、列は次のページに続きます。',
    uk: 'Таблиця завширшки не вміщується на одній сторінці: стовпці продовжуються на наступних сторінках.',
    ko: '스프레드시트가 한 페이지에 들어가기에는 너무 넓습니다. 열은 다음 페이지에 이어집니다.',
    ru: 'Лист слишком широкий для одной страницы: столбцы продолжаются на следующих страницах.',
    zh: '工作表太宽，一页放不下：各列会延续到后续的页面。',
    pl: 'Arkusz zbyt szeroki na jedną stronę: kolumny są kontynuowane na kolejnych stronach.',
    tr: 'Sayfa bir sayfaya sığmayacak kadar geniş: sütunlar sonraki sayfalarda devam eder.',
    id: 'Lembar kerja terlalu lebar untuk satu halaman: kolom dilanjutkan pada halaman berikutnya.',
    nl: 'Het werkblad is te breed voor één pagina: de kolommen lopen door op de volgende pagina’s.',
    vi: 'Trang tính quá rộng cho một trang: các cột được tiếp tục ở những trang sau.',
  },
  'pptx.graphiques': {
    fr: 'Graphiques, tableaux et SmartArt des diapositives ne sont pas repris.',
    de: 'Diagramme, Tabellen und SmartArt der Folien werden nicht übernommen.',
    it: 'Grafici, tabelle e SmartArt delle diapositive non vengono ripresi.',
    en: 'Charts, tables and SmartArt on the slides are not carried over.',
    es: 'Los gráficos, tablas y SmartArt de las diapositivas no se conservan.',
    pt: 'Os gráficos, tabelas e SmartArt dos slides não são mantidos.',
    hi: 'स्लाइडों के चार्ट, तालिकाएँ और SmartArt नहीं लिए गए हैं।',
    ar: 'لا تُنقل الرسوم البيانية والجداول وSmartArt في الشرائح.',
    th: 'กราฟ ตาราง และ SmartArt ของสไลด์ไม่ถูกนำมา',
    ja: 'スライドのグラフ、表、SmartArtは保持されません。',
    uk: 'Діаграми, таблиці та SmartArt слайдів не зберігаються.',
    ko: '슬라이드의 차트, 표, SmartArt는 유지되지 않습니다.',
    ru: 'Диаграммы, таблицы и SmartArt на слайдах не переносятся.',
    zh: '幻灯片中的图表、表格和 SmartArt 没有保留。',
    pl: 'Wykresy, tabele i SmartArt ze slajdów nie są zachowywane.',
    tr: 'Slaytlardaki grafikler, tablolar ve SmartArt korunmuyor.',
    id: 'Grafik, tabel, dan SmartArt pada slide tidak dipertahankan.',
    nl: 'De grafieken, tabellen en SmartArt van de dia’s worden niet behouden.',
    vi: 'Biểu đồ, bảng và SmartArt của các trang trình chiếu không được giữ lại.',
  },
  'pptx.arriere-plan': {
    fr: 'Les arrière-plans et remplissages décoratifs des diapositives ne sont pas repris.',
    de: 'Hintergründe und dekorative Füllungen der Folien werden nicht übernommen.',
    it: 'Gli sfondi e i riempimenti decorativi delle diapositive non vengono ripresi.',
    en: 'Slide backgrounds and decorative fills are not carried over.',
    es: 'Los fondos y rellenos decorativos de las diapositivas no se conservan.',
    pt: 'Os fundos e preenchimentos decorativos dos slides não são mantidos.',
    hi: 'स्लाइडों की सजावटी पृष्ठभूमि और फ़िल नहीं लिए गए हैं।',
    ar: 'لا تُنقل خلفيات الشرائح وتعبئاتها الزخرفية.',
    th: 'พื้นหลังและการเติมสีตกแต่งของสไลด์ไม่ถูกนำมา',
    ja: 'スライドの装飾的な背景や塗りつぶしは、保持されません。',
    uk: 'Декоративні тла та заливки слайдів не зберігаються.',
    ko: '슬라이드의 장식용 배경과 채우기는 유지되지 않습니다.',
    ru: 'Декоративные фоны и заливки слайдов не переносятся.',
    zh: '幻灯片的背景和装饰性填充没有保留。',
    pl: 'Tła i dekoracyjne wypełnienia slajdów nie są zachowywane.',
    tr: 'Slaytların arka planları ve dekoratif dolguları korunmuyor.',
    id: 'Latar belakang dan isian dekoratif slide tidak dipertahankan.',
    nl: 'De achtergronden en decoratieve vullingen van de dia’s worden niet behouden.',
    vi: 'Nền và các hình nền trang trí của các trang trình chiếu không được giữ lại.',
  },
  'pptx.placeholders': {
    fr: 'Des blocs de texte sans position propre ont été replacés au jugé, d’après leur rôle dans la diapositive.',
    de: 'Textblöcke ohne eigene Position wurden anhand ihrer Rolle auf der Folie näherungsweise platziert.',
    it: 'Alcuni blocchi di testo privi di posizione propria sono stati collocati approssimativamente, in base al loro ruolo nella diapositiva.',
    en: 'Text blocks with no position of their own were placed approximately, based on their role in the slide.',
    es: 'Los bloques de texto sin posición propia se colocaron de forma aproximada, según su función en la diapositiva.',
    pt: 'Os blocos de texto sem posição própria foram colocados de forma aproximada, de acordo com a função no slide.',
    hi: 'अपनी स्थिति के बिना टेक्स्ट ब्लॉक को स्लाइड में उनकी भूमिका के अनुसार अंदाज़े से रखा गया है।',
    ar: 'أُعيد وضع كتل نصية بلا موضع خاص بها بالتقدير، بحسب دورها في الشريحة.',
    th: 'บล็อกข้อความที่ไม่มีตำแหน่งของตัวเองถูกวางใหม่โดยประมาณ ตามบทบาทของบล็อกในสไลด์',
    ja: '独自の位置を持たないテキストブロックは、スライド内での役割に応じて、おおよその位置に置かれました。',
    uk: 'Текстові блоки без власного положення розміщено приблизно, відповідно до їхньої ролі на слайді.',
    ko: '고유한 위치가 없는 텍스트 블록은 슬라이드에서의 역할에 따라 대략적인 위치에 배치되었습니다.',
    ru: 'Текстовые блоки без собственного положения были размещены на глаз, исходя из их роли на слайде.',
    zh: '一些没有自身位置的文本块，已根据它们在幻灯片中的作用大致重新放置。',
    pl: 'Bloki tekstu bez własnej pozycji zostały umieszczone w przybliżeniu, na podstawie ich roli na slajdzie.',
    tr: 'Kendi konumu olmayan metin blokları, slayttaki rollerine göre yaklaşık olarak yerleştirildi.',
    id: 'Blok teks tanpa posisi tetap ditempatkan secara perkiraan, berdasarkan perannya dalam slide.',
    nl: 'De tekstvakken zonder eigen positie zijn bij benadering geplaatst, op basis van hun functie in de dia.',
    vi: 'Các khối văn bản không có vị trí riêng đã được đặt gần đúng, dựa trên vai trò của chúng trong trang trình chiếu.',
  },
  'caracteres-remplaces': {
    fr: 'Certains caractères ne figurent dans aucune police du PDF et sont remplacés par « ? » : écritures non couvertes (bengali, tamoul, birman, khmer…), symboles rares, ou police chinoise, japonaise ou coréenne qui n’a pas pu être téléchargée (réseau coupé).',
    de: 'Einige Zeichen fehlen in allen Schriften des PDF und werden durch «?» ersetzt: nicht abgedeckte Schriften (Bengalisch, Tamil, Birmanisch, Khmer …), seltene Symbole oder eine chinesische, japanische oder koreanische Schrift, die nicht geladen werden konnte (keine Verbindung).',
    it: 'Alcuni caratteri non sono presenti in nessun carattere del PDF e sono sostituiti da «?»: scritture non coperte (bengalese, tamil, birmano, khmer…), simboli rari, oppure un carattere cinese, giapponese o coreano che non è stato possibile scaricare (rete assente).',
    en: 'Some characters are missing from every font in the PDF and are replaced with “?”: scripts that are not covered (Bengali, Tamil, Burmese, Khmer…), rare symbols, or a Chinese, Japanese or Korean font that could not be downloaded (no connection).',
    es: 'Algunos caracteres no están en ninguna fuente del PDF y se sustituyen por «?»: escrituras no cubiertas (bengalí, tamil, birmano, jemer…), símbolos poco comunes o una fuente china, japonesa o coreana que no se pudo descargar (sin conexión).',
    pt: 'Alguns caracteres não existem em nenhuma fonte do PDF e são substituídos por «?»: escritas não cobertas (bengali, tâmil, birmanês, khmer…), símbolos raros ou uma fonte chinesa, japonesa ou coreana que não pôde ser baixada (sem conexão).',
    hi: 'कुछ अक्षर PDF के किसी भी फ़ॉन्ट में नहीं हैं और “?” से बदल दिए गए हैं: जो लिपियाँ समर्थित नहीं हैं (बंगाली, तमिल, बर्मी, ख्मेर…), दुर्लभ प्रतीक, या चीनी, जापानी या कोरियाई फ़ॉन्ट जो डाउनलोड नहीं हो सका (नेटवर्क बंद)।',
    ar: 'ترد بعض الأحرف في أي خط من خطوط PDF فتُستبدل بعلامة «?»: كتابات غير مغطاة (البنغالية والتاميلية والبورمية والخميرية…)، أو رموز نادرة، أو خط صيني أو ياباني أو كوري تعذّر تنزيله (انقطاع الشبكة).',
    th: 'อักขระบางตัวไม่มีอยู่ในแบบอักษรใดของ PDF จึงถูกแทนที่ด้วย “?” ได้แก่ ระบบการเขียนที่ยังไม่รองรับ (เบงกอล ทมิฬ พม่า เขมร และอื่น ๆ) สัญลักษณ์ที่พบน้อย หรือแบบอักษรจีน ญี่ปุ่น หรือเกาหลีที่ดาวน์โหลดไม่ได้ (เครือข่ายถูกตัด)',
    ja: 'PDFのどのフォントにも存在しない文字は「?」に置き換えられます。対象は、カバーされていない文字体系（ベンガル語、タミル語、ビルマ語、クメール語など）、まれな記号、またはダウンロードできなかった中国語・日本語・韓国語のフォント（接続がない場合）です。',
    uk: 'Деякі символи відсутні в усіх шрифтах PDF і замінюються на «?»: непокриті писемності (бенгальська, тамільська, бірманська, кхмерська…), рідкісні символи або китайський, японський чи корейський шрифт, який не вдалося завантажити (немає зʼєднання).',
    ko: '일부 문자는 어떤 PDF 글꼴에도 없어 「?」로 대체됩니다: 지원되지 않는 문자 체계(벵골어, 타밀어, 버마어, 크메르어 등), 드문 기호, 또는 오프라인이라 내려받지 못한 중국어·일본어·한국어 글꼴이 해당됩니다.',
    ru: 'Некоторых символов нет ни в одном шрифте PDF, и они заменены на «?»: это неподдерживаемые письменности (бенгальская, тамильская, бирманская, кхмерская…), редкие символы или китайский, японский либо корейский шрифт, который не удалось загрузить (нет сети).',
    zh: '有些字符不在 PDF 的任何字体中，已被替换为“?”：包括未覆盖的文字（孟加拉文、泰米尔文、缅甸文、高棉文等）、罕见符号，或未能下载的中文、日文、韩文字体（网络中断）。',
    pl: 'Niektóre znaki nie występują w żadnej czcionce PDF i są zastępowane znakiem „?”: nieobsługiwane pisma (bengalski, tamilski, birmański, khmerski…), rzadkie symbole albo czcionka chińska, japońska lub koreańska, której nie udało się pobrać (brak połączenia).',
    tr: 'Bazı karakterler PDF’in hiçbir yazı tipinde bulunmuyor ve «?» ile değiştiriliyor: kapsanmayan yazı sistemleri (bengalce, tamilce, birmanca, khmerce…), nadir semboller veya indirilemeyen (bağlantı kesik) bir Çince, Japonca ya da Korece yazı tipi.',
    id: 'Beberapa karakter tidak ada dalam font PDF mana pun dan diganti dengan «?»: aksara yang tidak didukung (Bengali, Tamil, Myanmar, Khmer…), simbol langka, atau font Tionghoa, Jepang, atau Korea yang gagal diunduh (tidak ada koneksi).',
    nl: 'Sommige tekens bestaan in geen enkel lettertype van de PDF en worden vervangen door «?»: niet-ondersteunde schriften (Bengaals, Tamil, Birmaans, Khmer…), zeldzame symbolen of een Chinees, Japans of Koreaans lettertype dat niet kon worden gedownload (geen verbinding).',
    vi: 'Một số ký tự không có trong bất kỳ phông chữ nào của PDF và được thay bằng « ? »: các hệ chữ viết chưa được hỗ trợ (Bengal, Tamil, Miến Điện, Khmer…), ký hiệu hiếm gặp, hoặc một phông chữ Trung, Nhật hay Hàn không thể tải xuống được (mất kết nối mạng).',
  },
  'rtf.codepage-inconnu': {
    fr: 'Le document déclare une page de code autre que la plus courante (Windows-1252) : certains caractères accentués peuvent être mal interprétés.',
    de: 'Das Dokument verwendet eine andere Codepage als die gängigste (Windows-1252): Einige Sonderzeichen können falsch interpretiert werden.',
    it: 'Il documento dichiara una tabella codici diversa dalla più comune (Windows-1252): alcuni caratteri accentati potrebbero essere interpretati in modo errato.',
    en: 'The document declares a code page other than the most common one (Windows-1252): some accented characters may be misread.',
    es: 'El documento declara una página de códigos distinta de la más habitual (Windows-1252): algunos caracteres acentuados pueden interpretarse mal.',
    pt: 'O documento declara uma página de código diferente da mais comum (Windows-1252): alguns caracteres acentuados podem ser mal interpretados.',
    hi: 'दस्तावेज़ सबसे आम (Windows-1252) से अलग कोड पेज घोषित करता है: कुछ उच्चारण-चिह्न वाले अक्षर गलत समझे जा सकते हैं।',
    ar: 'يعلن المستند صفحة رموز غير الأكثر شيوعًا (Windows-1252): قد تُفسَّر بعض الأحرف المشكّلة تفسيرًا خاطئًا.',
    th: 'เอกสารระบุรหัสเพจที่ไม่ใช่แบบที่พบบ่อยที่สุด (Windows-1252) อักขระที่มีเครื่องหมายกำกับเสียงบางตัวอาจถูกตีความผิด',
    ja: 'ドキュメントは、最も一般的なもの（Windows-1252）とは異なるコードページを宣言しています。アクセント付きの一部の文字が、正しく解釈されないことがあります。',
    uk: 'Документ оголошує кодову сторінку, відмінну від найпоширенішої (Windows-1252): деякі символи з діакритичними знаками можуть бути прочитані неправильно.',
    ko: '문서가 가장 일반적인 코드 페이지(Windows-1252)와 다른 코드 페이지를 선언하고 있습니다. 일부 악센트 문자가 잘못 해석될 수 있습니다.',
    ru: 'Документ объявляет кодовую страницу, отличную от самой распространённой (Windows-1252): некоторые символы с диакритическими знаками могут быть прочитаны неверно.',
    zh: '文档声明使用的不是最常见的代码页（Windows-1252）：部分带重音的字符可能被错误解读。',
    pl: 'Dokument deklaruje inną stronę kodową niż najczęstsza (Windows-1252): niektóre znaki z akcentami mogą zostać źle zinterpretowane.',
    tr: 'Belge, en yaygın olandan (Windows-1252) farklı bir kod sayfası bildiriyor: bazı aksanlı karakterler yanlış yorumlanabilir.',
    id: 'Dokumen menggunakan halaman kode selain yang paling umum (Windows-1252): beberapa karakter beraksen dapat salah dibaca.',
    nl: 'Het document geeft een andere tekenset op dan de gebruikelijke (Windows-1252): sommige tekens met accenten kunnen verkeerd worden geïnterpreteerd.',
    vi: 'Tài liệu khai báo một trang mã khác với trang mã phổ biến nhất (Windows-1252): một số ký tự có dấu có thể bị đọc sai.',
  },
  'rtf.tableaux-fusion': {
    fr: 'Les cellules fusionnées d’un tableau sont affichées comme des cellules ordinaires.',
    de: 'Verbundene Tabellenzellen werden als normale Zellen dargestellt.',
    it: 'Le celle unite di una tabella sono visualizzate come celle normali.',
    en: 'Merged table cells are shown as ordinary cells.',
    es: 'Las celdas combinadas de una tabla se muestran como celdas normales.',
    pt: 'As células mescladas de uma tabela aparecem como células normais.',
    hi: 'तालिका के मर्ज किए गए सेल सामान्य सेल की तरह दिखाए गए हैं।',
    ar: 'تُعرض الخلايا المدمجة في الجدول كخلايا عادية.',
    th: 'เซลล์ที่ผสานของตารางจะแสดงเป็นเซลล์ธรรมดา',
    ja: '表の結合セルは、通常のセルとして表示されます。',
    uk: 'Обʼєднані комірки таблиці відображаються як звичайні.',
    ko: '표의 병합된 셀은 일반 셀로 표시됩니다.',
    ru: 'Объединённые ячейки таблицы отображаются как обычные ячейки.',
    zh: '表格中的合并单元格会按普通单元格显示。',
    pl: 'Scalone komórki tabeli są wyświetlane jako zwykłe komórki.',
    tr: 'Bir tablonun birleştirilmiş hücreleri sıradan hücreler olarak gösterilir.',
    id: 'Sel tabel yang digabung ditampilkan sebagai sel biasa.',
    nl: 'Samengevoegde cellen van een tabel worden weergegeven als gewone cellen.',
    vi: 'Các ô đã gộp trong một bảng được hiển thị như những ô bình thường.',
  },
  'html.css-ignoree': {
    fr: 'Les feuilles de style (balises <style>, fichiers CSS liés) ne sont pas appliquées : seuls le gras, l’italique, la couleur et l’alignement écrits dans les balises sont repris.',
    de: 'Stylesheets (<style>-Tags, verknüpfte CSS-Dateien) werden nicht angewendet: Übernommen werden nur Fett, Kursiv, Farbe und Ausrichtung, die direkt in den Tags stehen.',
    it: 'I fogli di stile (tag <style>, file CSS collegati) non vengono applicati: si riprendono solo grassetto, corsivo, colore e allineamento scritti nei tag.',
    en: 'Style sheets (<style> tags, linked CSS files) are not applied: only bold, italics, colour and alignment written in the tags are carried over.',
    es: 'Las hojas de estilo (etiquetas <style>, archivos CSS enlazados) no se aplican: solo se conservan la negrita, la cursiva, el color y la alineación escritos en las etiquetas.',
    pt: 'As folhas de estilo (tags <style>, arquivos CSS vinculados) não são aplicadas: só o negrito, o itálico, a cor e o alinhamento escritos nas tags são mantidos.',
    hi: 'स्टाइलशीट (<style> टैग, जुड़ी CSS फ़ाइलें) लागू नहीं की जातीं: टैग में लिखे बोल्ड, इटैलिक, रंग और संरेखण ही लिए जाते हैं।',
    ar: 'لا تُطبَّق أوراق الأنماط (وسوم <style> وملفات CSS المرتبطة): ولا يُنقل سوى الخط الغامق والمائل واللون والمحاذاة المكتوبة في الوسوم.',
    th: 'ไม่ได้ใช้ชีตสไตล์ (แท็ก <style> ไฟล์ CSS ที่ลิงก์ไว้) ระบบนำมาเฉพาะตัวหนา ตัวเอียง สี และการจัดแนวที่เขียนไว้ในแท็กเท่านั้น',
    ja: 'スタイルシート（<style>タグ、リンクされたCSSファイル）は適用されません。タグに直接書かれた太字、斜体、色、配置だけが保持されます。',
    uk: 'Таблиці стилів (теги <style>, повʼязані файли CSS) не застосовуються: зберігаються лише напівжирний, курсив, колір і вирівнювання, указані в тегах.',
    ko: '스타일 시트(<style> 태그, 연결된 CSS 파일)는 적용되지 않습니다. 태그에 직접 작성된 굵게, 기울임, 색상, 정렬만 유지됩니다.',
    ru: 'Таблицы стилей (теги <style>, подключённые файлы CSS) не применяются: переносятся только полужирное и курсивное начертание, цвет и выравнивание, заданные в самих тегах.',
    zh: '样式表（<style> 标签、链接的 CSS 文件）不会生效：只保留标签内直接写明的粗体、斜体、颜色和对齐方式。',
    pl: 'Arkusze stylów (znaczniki <style>, powiązane pliki CSS) nie są stosowane: zachowywane są tylko pogrubienie, kursywa, kolor i wyrównanie zapisane bezpośrednio w znacznikach.',
    tr: 'Stil sayfaları (<style> etiketleri, bağlantılı CSS dosyaları) uygulanmaz: yalnızca etiketlerin içine yazılmış kalın, italik, renk ve hizalama aktarılır.',
    id: 'Lembar gaya (tag <style>, berkas CSS terkait) tidak diterapkan: hanya tebal, miring, warna, dan perataan yang ditulis langsung dalam tag yang dipertahankan.',
    nl: 'De stijlbladen (tags <style>, gekoppelde CSS-bestanden) worden niet toegepast: alleen vetgedrukt, cursief, kleur en uitlijning die rechtstreeks in de tags zijn geschreven, worden behouden.',
    vi: 'Các bảng định kiểu (thẻ <style>, tệp CSS liên kết) không được áp dụng: chỉ chữ đậm, chữ nghiêng, màu sắc và căn chỉnh được viết trực tiếp trong thẻ mới được giữ lại.',
  },
  'notes-en-fin': {
    fr: 'Les notes de bas de page sont regroupées à la fin du document, sous un filet, avec leur numéro d’appel.',
    de: 'Die Fussnoten werden am Ende des Dokuments unter einer Linie gesammelt, mit ihrer Nummer.',
    it: 'Le note a piè di pagina sono raccolte alla fine del documento, sotto una linea, con il loro numero di richiamo.',
    en: 'Footnotes are gathered at the end of the document, below a rule, with their reference numbers.',
    es: 'Las notas al pie se agrupan al final del documento, bajo una línea, con su número de llamada.',
    pt: 'As notas de rodapé são reunidas no fim do documento, abaixo de uma linha, com o seu número de chamada.',
    hi: 'फ़ुटनोट दस्तावेज़ के अंत में, एक रेखा के नीचे, उनके संदर्भ-नंबर के साथ इकट्ठा किए गए हैं।',
    ar: 'تُجمع حواشي أسفل الصفحة في نهاية المستند، تحت خط فاصل، مع رقم الإحالة.',
    th: 'เชิงอรรถถูกรวมไว้ท้ายเอกสาร ใต้เส้นคั่น พร้อมเลขอ้างอิง',
    ja: '脚注は、ドキュメントの末尾に、線の下で、参照番号付きでまとめられます。',
    uk: 'Виноски зібрано в кінці документа, під лінією, з їхнім номером виклику.',
    ko: '각주는 문서 끝에 구분선 아래로 모아, 참조 번호와 함께 표시됩니다.',
    ru: 'Сноски собраны в конце документа под чертой, с номерами-ссылками.',
    zh: '脚注会集中放在文档末尾，位于一条细线之下，并保留其引用编号。',
    pl: 'Przypisy dolne są zebrane na końcu dokumentu, pod linią, wraz z ich numerem odwołania.',
    tr: 'Dipnotlar, belgenin sonunda bir çizginin altında, referans numaralarıyla birlikte toplanır.',
    id: 'Catatan kaki dikumpulkan di akhir dokumen, di bawah sebuah garis, dengan nomor rujukannya.',
    nl: 'De voetnoten worden samengebracht aan het einde van het document, onder een lijn, met hun verwijzingsnummer.',
    vi: 'Các chú thích cuối trang được gom lại ở cuối tài liệu, dưới một đường kẻ, cùng với số thứ tự tham chiếu của chúng.',
  },
  'odt.cadres': {
    fr: 'Les formes et dessins ne sont pas repris ; le texte qu’ils contiennent est placé à la suite du paragraphe qui les porte.',
    de: 'Formen und Zeichnungen werden nicht übernommen; ihr Text wird nach dem zugehörigen Absatz eingefügt.',
    it: 'Le forme e i disegni non vengono ripresi; il testo che contengono è collocato dopo il paragrafo a cui sono ancorati.',
    en: 'Shapes and drawings are not carried over; any text inside them is placed after the paragraph they are anchored to.',
    es: 'Las formas y los dibujos no se conservan; su texto se coloca a continuación del párrafo al que están anclados.',
    pt: 'As formas e os desenhos não são mantidos; o texto que contêm é colocado depois do parágrafo ao qual estão ancorados.',
    hi: 'आकृतियाँ और चित्र नहीं लिए गए हैं; उनमें मौजूद टेक्स्ट उसी अनुच्छेद के बाद रखा गया है जिसमें वे हैं।',
    ar: 'لا تُنقل الأشكال والرسوم؛ ويوضع النص الذي تحتويه بعد الفقرة التي تحملها.',
    th: 'รูปทรงและภาพวาดไม่ถูกนำมา ข้อความที่อยู่ในนั้นจะถูกวางต่อจากย่อหน้าที่มีรูปทรงนั้น',
    ja: '図形や描画は保持されません。そこに含まれるテキストは、それが付いている段落の後ろに置かれます。',
    uk: 'Фігури та малюнки не зберігаються; текст, який вони містять, розміщується після абзацу, до якого вони прикріплені.',
    ko: '도형과 그림은 유지되지 않습니다. 그 안에 들어 있는 텍스트는 연결된 문단 뒤에 배치됩니다.',
    ru: 'Фигуры и рисунки не переносятся; текст, который в них находится, помещается после абзаца, содержащего их.',
    zh: '形状和绘图没有保留；其中包含的文字会放在承载它们的段落之后。',
    pl: 'Kształty i rysunki nie są zachowywane; zawarty w nich tekst jest umieszczany po akapicie, do którego są przypisane.',
    tr: 'Şekiller ve çizimler korunmuyor; içerdikleri metin, bağlı oldukları paragrafın ardına yerleştirilir.',
    id: 'Bentuk dan gambar tidak dipertahankan; teks di dalamnya ditempatkan setelah paragraf tempatnya berada.',
    nl: 'De vormen en tekeningen worden niet behouden; de tekst die ze bevatten wordt na de alinea geplaatst waaraan ze verankerd zijn.',
    vi: 'Các hình dạng và bản vẽ không được giữ lại; văn bản bên trong chúng được đặt tiếp theo sau đoạn văn mà chúng gắn vào.',
  },
  'odt.objets': {
    fr: 'Les graphiques, formules et objets intégrés ne sont pas repris.',
    de: 'Diagramme, Formeln und eingebettete Objekte werden nicht übernommen.',
    it: 'Grafici, formule e oggetti incorporati non vengono ripresi.',
    en: 'Charts, formulas and embedded objects are not carried over.',
    es: 'Los gráficos, fórmulas y objetos incrustados no se conservan.',
    pt: 'Os gráficos, fórmulas e objetos incorporados não são mantidos.',
    hi: 'चार्ट, फ़ॉर्मूले और एम्बेडेड वस्तुएँ नहीं ली गई हैं।',
    ar: 'لا تُنقل الرسوم البيانية والصيغ والكائنات المضمّنة.',
    th: 'กราฟ สูตร และวัตถุที่ฝังไม่ถูกนำมา',
    ja: 'グラフ、数式、埋め込まれたオブジェクトは保持されません。',
    uk: 'Діаграми, формули та вбудовані обʼєкти не зберігаються.',
    ko: '차트, 수식, 포함된 개체는 유지되지 않습니다.',
    ru: 'Диаграммы, формулы и встроенные объекты не переносятся.',
    zh: '图表、公式和嵌入的对象没有保留。',
    pl: 'Wykresy, formuły i osadzone obiekty nie są zachowywane.',
    tr: 'Grafikler, formüller ve gömülü nesneler korunmuyor.',
    id: 'Grafik, rumus, dan objek tertanam tidak dipertahankan.',
    nl: 'De grafieken, formules en ingesloten objecten worden niet behouden.',
    vi: 'Biểu đồ, công thức và các đối tượng nhúng không được giữ lại.',
  },
  'ods.formules': {
    fr: 'Les formules sont remplacées par le dernier résultat calculé par le tableur.',
    de: 'Formeln werden durch das zuletzt von der Tabellenkalkulation berechnete Ergebnis ersetzt.',
    it: 'Le formule sono sostituite dall’ultimo risultato calcolato dal foglio di calcolo.',
    en: 'Formulas are replaced by the last result the spreadsheet calculated.',
    es: 'Las fórmulas se sustituyen por el último resultado calculado por la hoja de cálculo.',
    pt: 'As fórmulas são substituídas pelo último resultado calculado pela planilha.',
    hi: 'फ़ॉर्मूले की जगह स्प्रेडशीट द्वारा गणना किया गया आख़िरी नतीजा रखा गया है।',
    ar: 'تُستبدل الصيغ بآخر نتيجة حسبها برنامج الجداول.',
    th: 'สูตรถูกแทนที่ด้วยผลลัพธ์ล่าสุดที่โปรแกรมสเปรดชีตคำนวณไว้',
    ja: '数式は、表計算が最後に計算した結果に置き換えられます。',
    uk: 'Формули замінено останнім результатом, обчисленим електронною таблицею.',
    ko: '수식은 스프레드시트가 마지막으로 계산한 결과로 대체됩니다.',
    ru: 'Формулы заменены последним результатом, вычисленным в электронной таблице.',
    zh: '公式会被替换为电子表格最近一次计算的结果。',
    pl: 'Formuły są zastępowane ostatnim wynikiem obliczonym przez arkusz kalkulacyjny.',
    tr: 'Formüller, elektronik tablonun hesapladığı son sonuçla değiştirilir.',
    id: 'Rumus diganti dengan hasil terakhir yang dihitung oleh program spreadsheet.',
    nl: 'De formules worden vervangen door het laatste resultaat dat door het rekenblad is berekend.',
    vi: 'Các công thức được thay thế bằng kết quả tính toán gần nhất của bảng tính.',
  },
  'odp.objets': {
    fr: 'Les graphiques, tableaux et objets intégrés des diapositives ne sont pas repris.',
    de: 'Diagramme, Tabellen und eingebettete Objekte der Folien werden nicht übernommen.',
    it: 'Grafici, tabelle e oggetti incorporati delle diapositive non vengono ripresi.',
    en: 'Charts, tables and embedded objects on the slides are not carried over.',
    es: 'Los gráficos, tablas y objetos incrustados de las diapositivas no se conservan.',
    pt: 'Os gráficos, tabelas e objetos incorporados dos slides não são mantidos.',
    hi: 'स्लाइडों के चार्ट, तालिकाएँ और एम्बेडेड वस्तुएँ नहीं ली गई हैं।',
    ar: 'لا تُنقل الرسوم البيانية والجداول والكائنات المضمّنة في الشرائح.',
    th: 'กราฟ ตาราง และวัตถุที่ฝังในสไลด์ไม่ถูกนำมา',
    ja: 'スライドのグラフ、表、埋め込まれたオブジェクトは保持されません。',
    uk: 'Діаграми, таблиці та вбудовані обʼєкти слайдів не зберігаються.',
    ko: '슬라이드의 차트, 표, 포함된 개체는 유지되지 않습니다.',
    ru: 'Диаграммы, таблицы и встроенные объекты на слайдах не переносятся.',
    zh: '幻灯片中的图表、表格和嵌入的对象没有保留。',
    pl: 'Wykresy, tabele i osadzone obiekty ze slajdów nie są zachowywane.',
    tr: 'Slaytlardaki grafikler, tablolar ve gömülü nesneler korunmuyor.',
    id: 'Grafik, tabel, dan objek tertanam pada slide tidak dipertahankan.',
    nl: 'De grafieken, tabellen en ingesloten objecten van de dia’s worden niet behouden.',
    vi: 'Biểu đồ, bảng và các đối tượng nhúng của các trang trình chiếu không được giữ lại.',
  },
  'md.images-distantes': {
    fr: 'Les images en ligne ne sont pas téléchargées (rien ne sort de l’appareil) : leur texte de remplacement est affiché à leur place.',
    de: 'Online-Bilder werden nicht geladen (nichts verlässt das Gerät): An ihrer Stelle steht ihr Alternativtext.',
    it: 'Le immagini online non vengono scaricate (nulla esce dal dispositivo): al loro posto compare il testo alternativo.',
    en: 'Online images are not downloaded (nothing leaves the device): their alt text is shown in their place.',
    es: 'Las imágenes en línea no se descargan (nada sale del dispositivo): en su lugar aparece su texto alternativo.',
    pt: 'As imagens on-line não são baixadas (nada sai do aparelho): o texto alternativo aparece no lugar delas.',
    hi: 'ऑनलाइन इमेज डाउनलोड नहीं की जातीं (कुछ भी डिवाइस से बाहर नहीं जाता): उनकी जगह उनका वैकल्पिक टेक्स्ट दिखाया जाता है।',
    ar: 'لا تُنزَّل الصور الموجودة على الإنترنت (لا شيء يغادر الجهاز): ويُعرض نصها البديل في مكانها.',
    th: 'รูปภาพออนไลน์จะไม่ถูกดาวน์โหลด (ไม่มีสิ่งใดออกจากอุปกรณ์) ข้อความแทนของรูปจะแสดงในตำแหน่งนั้น',
    ja: 'オンライン上の画像はダウンロードされません（何もデバイスの外に出ません）。その代わりに、代替テキストが表示されます。',
    uk: 'Онлайн-зображення не завантажуються (з пристрою нічого не виходить): замість них зʼявляється альтернативний текст.',
    ko: '온라인 이미지는 내려받지 않습니다(아무것도 기기 밖으로 나가지 않습니다). 이미지 대신 대체 텍스트가 표시됩니다.',
    ru: 'Изображения из интернета не загружаются (ничего не покидает устройство): вместо них показывается их альтернативный текст.',
    zh: '在线图片不会被下载（任何内容都不会离开设备）：显示的是它们的替代文字。',
    pl: 'Obrazy online nie są pobierane (nic nie opuszcza urządzenia): w ich miejscu wyświetlany jest tekst alternatywny.',
    tr: 'Çevrimiçi görseller indirilmez (cihazdan hiçbir şey çıkmaz): yerlerine alternatif metinleri gösterilir.',
    id: 'Gambar daring tidak diunduh (tidak ada yang keluar dari perangkat): teks alternatifnya ditampilkan sebagai gantinya.',
    nl: 'Online afbeeldingen worden niet gedownload (er verlaat niets het apparaat): de alternatieve tekst verschijnt in hun plaats.',
    vi: 'Hình ảnh trực tuyến không được tải xuống (không có gì rời khỏi thiết bị): văn bản thay thế của chúng được hiển thị ở vị trí đó.',
  },
  'md.images-absentes': {
    fr: 'Images citées par un chemin mais non déposées avec le fichier (%s) : déposez-les en même temps que le Markdown pour les inclure.',
    de: 'Über einen Pfad verwiesene Bilder wurden nicht mit der Datei abgelegt (%s): Legen Sie sie zusammen mit dem Markdown ab, um sie einzubinden.',
    it: 'Immagini indicate da un percorso ma non depositate con il file (%s): le depositi insieme al Markdown per includerle.',
    en: 'Images referenced by a path were not dropped with the file (%s): drop them together with the Markdown to include them.',
    es: 'Imágenes citadas por una ruta pero no añadidas con el archivo (%s): suéltelas junto con el Markdown para incluirlas.',
    pt: 'Imagens citadas por um caminho mas não enviadas com o arquivo (%s): solte-as junto com o Markdown para incluí-las.',
    hi: 'जिन इमेज का पथ दिया गया है पर जो फ़ाइल के साथ नहीं डाली गईं (%s): उन्हें शामिल करने के लिए Markdown के साथ ही डालें।',
    ar: 'صور مشار إليها بمسار لكنها لم تُفلَت مع الملف (%s): أفلتها في الوقت نفسه مع ملف Markdown لتضمينها.',
    th: 'รูปภาพที่อ้างด้วยเส้นทางไฟล์แต่ไม่ได้วางมาพร้อมกับไฟล์ (%s) หากต้องการรวมไว้ ให้วางพร้อมกับไฟล์ Markdown',
    ja: 'パスで参照されているのに、ファイルと一緒に送られていない画像があります（%s）。含めるには、Markdownと一緒にドロップしてください。',
    uk: 'Зображення, згадані за шляхом, але не надіслані разом із файлом (%s): перетягніть їх разом із Markdown, щоб їх включити.',
    ko: '경로로만 지정되고 파일과 함께 올리지 않은 이미지(%s)입니다. 포함하려면 Markdown 파일과 함께 올려 주세요.',
    ru: 'Изображения указаны по пути, но не загружены вместе с файлом (%s): загрузите их одновременно с файлом Markdown, чтобы включить их в документ.',
    zh: '路径中引用了、但没有与文件一起放入的图片（%s）：请与 Markdown 同时放入，才会包含它们。',
    pl: 'Obrazy wskazane przez ścieżkę, ale niedołączone razem z plikiem (%s): proszę wgrać je razem z plikiem Markdown, aby je uwzględnić.',
    tr: 'Bir yolla belirtilen ancak dosyayla birlikte bırakılmayan görseller (%s): dahil etmek için bunları Markdown ile birlikte bırakın.',
    id: 'Gambar yang dirujuk melalui jalur tetapi tidak disertakan dengan berkas (%s): sertakan gambar tersebut bersama Markdown agar ikut dimuat.',
    nl: 'Afbeeldingen waarnaar met een pad wordt verwezen maar die niet met het bestand zijn meegestuurd (%s): sleep ze samen met de Markdown om ze op te nemen.',
    vi: 'Hình ảnh được tham chiếu bằng đường dẫn nhưng không được gửi kèm tệp (%s): hãy thả chúng cùng với tệp Markdown để đưa chúng vào.',
  },
  'md.html': {
    fr: 'Les balises HTML du document ne sont pas interprétées ; leur texte est conservé.',
    de: 'HTML-Tags im Dokument werden nicht ausgewertet; ihr Text bleibt erhalten.',
    it: 'I tag HTML del documento non vengono interpretati; il loro testo viene conservato.',
    en: 'HTML tags in the document are not rendered; their text is kept.',
    es: 'Las etiquetas HTML del documento no se interpretan; su texto se conserva.',
    pt: 'As tags HTML do documento não são interpretadas; o texto delas é mantido.',
    hi: 'दस्तावेज़ के HTML टैग नहीं समझे जाते; उनका टेक्स्ट रखा जाता है।',
    ar: 'لا تُفسَّر وسوم HTML في المستند؛ ويُحتفظ بنصها.',
    th: 'แท็ก HTML ของเอกสารไม่ถูกตีความ แต่ข้อความของแท็กยังคงอยู่',
    ja: 'ドキュメントのHTMLタグは解釈されません。そのテキストは保持されます。',
    uk: 'HTML-теги документа не інтерпретуються; їхній текст зберігається.',
    ko: '문서의 HTML 태그는 해석되지 않으며, 태그 안의 텍스트는 유지됩니다.',
    ru: 'HTML-теги документа не обрабатываются; их текст сохраняется.',
    zh: '文档中的 HTML 标签不会被解析；其中的文字会保留。',
    pl: 'Znaczniki HTML dokumentu nie są interpretowane; ich tekst jest zachowywany.',
    tr: 'Belgedeki HTML etiketleri yorumlanmaz; metinleri korunur.',
    id: 'Tag HTML dalam dokumen tidak diproses; teksnya tetap dipertahankan.',
    nl: 'De HTML-tags van het document worden niet geïnterpreteerd; hun tekst wordt behouden.',
    vi: 'Các thẻ HTML của tài liệu không được diễn giải; văn bản của chúng được giữ nguyên.',
  },
  'pptx.notes': {
    fr: 'Les commentaires du présentateur ne sont pas repris.',
    de: 'Die Notizen des Referenten werden nicht übernommen.',
    it: 'Le note del relatore non vengono riprese.',
    en: 'Presenter notes are not carried over.',
    es: 'Las notas del presentador no se conservan.',
    pt: 'As notas do apresentador não são mantidas.',
    hi: 'प्रस्तुतकर्ता की टिप्पणियाँ नहीं ली गई हैं।',
    ar: 'لا تُنقل تعليقات مقدّم العرض.',
    th: 'บันทึกย่อของผู้นำเสนอไม่ถูกนำมา',
    ja: '発表者ノートは保持されません。',
    uk: 'Нотатки доповідача не зберігаються.',
    ko: '발표자 노트는 유지되지 않습니다.',
    ru: 'Заметки докладчика не переносятся.',
    zh: '演讲者备注没有保留。',
    pl: 'Notatki prelegenta nie są zachowywane.',
    tr: 'Sunucu notları korunmuyor.',
    id: 'Catatan presenter tidak dipertahankan.',
    nl: 'De notities van de presentator worden niet behouden.',
    vi: 'Ghi chú của người thuyết trình không được giữ lại.',
  },
}

/**
 * Phrase à afficher pour un code d'avertissement. Un code inconnu renvoie une
 * chaîne vide : la page peut donc filtrer sans se soucier des versions.
 */
export function messageAvertissement(code: string, lang: Lang): string {
  const separateur = code.indexOf(':')
  const cle = separateur < 0 ? code : code.slice(0, separateur)
  const argument = separateur < 0 ? '' : code.slice(separateur + 1)
  const messages = AVERTISSEMENTS[cle]
  if (!messages) return ''
  return messages[lang].replace('%s', argument)
}

/** Regroupe les avertissements portant le même code, arguments réunis. */
export function messagesAvertissements(codes: string[], lang: Lang): string[] {
  const parCle = new Map<string, string[]>()
  for (const code of codes) {
    const separateur = code.indexOf(':')
    const cle = separateur < 0 ? code : code.slice(0, separateur)
    const argument = separateur < 0 ? '' : code.slice(separateur + 1)
    const liste = parCle.get(cle) ?? []
    if (argument && !liste.includes(argument)) liste.push(argument)
    parCle.set(cle, liste)
  }
  const sortie: string[] = []
  for (const [cle, arguments_] of parCle) {
    const message = messageAvertissement(
      arguments_.length > 0 ? `${cle}:${arguments_.join(', ')}` : cle,
      lang,
    )
    if (message) sortie.push(message)
  }
  return sortie
}
