/**
 * Écritures au-delà du latin, du grec et du cyrillique : arabe, hébreu,
 * chinois (simplifié et traditionnel), japonais et coréen.
 *
 * Les polices standard du PDF (Helvetica, Times, Courier) ne connaissent que
 * WinAnsi ; les polices Noto déjà embarquées par le moteur de conversion
 * (officeToPdf.ts) couvrent le latin étendu, le grec et le cyrillique. Ce
 * module apporte le reste :
 *
 *  - le repérage de ces écritures dans un document, avant tout rendu, pour ne
 *    charger que les polices utiles ;
 *  - le catalogue des polices. L'arabe et l'hébreu sont servis par
 *    vellumpdf.ch (public/fonts/noto/, quelques centaines de Ko). Le chinois,
 *    le japonais et le coréen pèsent 10 à 18 Mo : trop pour être servis à
 *    chaque visiteur, ils sont téléchargés au premier besoin depuis le dépôt
 *    Google Fonts sur GitHub — adresse figée sur un commit, taille exacte
 *    vérifiée, fichier gardé dans le cache du navigateur, comme les langues de
 *    l'OCR (ocr-langues.ts). C'est un téléchargement, jamais un envoi : le
 *    document ne quitte pas l'appareil ;
 *  - la réduction d'une police chinoise, japonaise ou coréenne aux seuls
 *    caractères du document, par HarfBuzz (hb-subset, WebAssembly servi par
 *    vellumpdf.ch). fontkit, qui réduit les polices pour pdf-lib, abîme ces
 *    polices-là (glyphes perdus, vérifié le 27.09.2026) ; HarfBuzz sait en
 *    plus figer la graisse d'une police variable (400 pour le romain, 700
 *    pour le gras) ;
 *  - l'algorithme bidirectionnel Unicode (bidi-js) pour l'arabe et l'hébreu :
 *    niveaux d'imbrication, ordre visuel, caractères miroirs ;
 *  - les points de coupure d'une ligne chinoise ou japonaise, qui n'a pas
 *    d'espace entre les mots, avec les règles de ponctuation (kinsoku).
 *
 * La mise en forme contextuelle de l'arabe (formes initiale, médiane,
 * finale, ligature lam-alif) est faite au dessin par fontkit (pdf-lib passe
 * chaque texte par `font.layout`), qui retourne aussi l'ordre des glyphes
 * d'un mot arabe ou hébreu.
 */

import type { Color, PDFDocument, PDFFont, PDFName, PDFPage } from 'pdf-lib'

/* ------------------------------------------------------------------ */
/* Classes de caractères                                                */
/* ------------------------------------------------------------------ */

export type VarianteCjk = 'sc' | 'tc' | 'jp' | 'kr'
/** Alphabets servis par le site en plus de l'arabe et de l'hébreu : dessinés glyphe par glyphe (voir `estEcriturePositionnee`). */
export type Alphabet = 'thai' | 'devanagari' | 'armenien' | 'georgien'
export const ALPHABETS: readonly Alphabet[] = ['thai', 'devanagari', 'armenien', 'georgien']
export type Ecriture = 'arabe' | 'hebreu' | Alphabet | 'cjk-sc' | 'cjk-tc' | 'cjk-jp' | 'cjk-kr' | 'symboles' | 'pictos'

/**
 * Classe d'un caractère pour le choix de sa police. `cjk` : ponctuation,
 * symboles et formes pleine chasse communs au chinois, au japonais et au
 * coréen. `controle` : marques de direction (LRM, RLM, isolats…) et liants
 * (ZWJ, ZWNJ), jamais dessinés, mais lus par l'algorithme bidirectionnel ou
 * par la mise en forme de l'arabe. `symbole` : flèches, opérateurs
 * mathématiques, formes géométriques, cases et coches (→, ≤, ≈, ■, ☐, ✓…),
 * que Noto Sans n'a pas : dessinés avec Noto Sans Math, et Noto Sans
 * Symbols 2 pour les cases, coches et étoiles.
 */
export type ClasseEcriture = 'arabe' | 'hebreu' | Alphabet | 'han' | 'kana' | 'hangul' | 'cjk' | 'symbole' | 'controle'

export function classeEcriture(c: number): ClasseEcriture | null {
  if (c < 0x0530) return null
  if (c <= 0x058f) return 'armenien'
  if (c <= 0x05ff) return 'hebreu'
  if (c <= 0x06ff) return 'arabe'
  if (c < 0x0750) return null // syriaque
  if (c <= 0x077f) return 'arabe'
  if (c < 0x0870) return null // thâna, n'ko, samaritain…
  if (c <= 0x08ff) return 'arabe'
  if (c <= 0x097f) return 'devanagari'
  if (c < 0x0e00) return null // bengali, tamoul, télougou…
  if (c <= 0x0e7f) return 'thai'
  if (c < 0x10a0) return null // lao, tibétain, birman…
  if (c <= 0x10ff) return 'georgien'
  if (c <= 0x11ff) return 'hangul' // jamos
  if (c >= 0x1c90 && c <= 0x1cbf) return 'georgien' // mtavruli
  if (c >= 0x1cd0 && c <= 0x1cff) return 'devanagari' // signes védiques
  if (c === 0x200c || c === 0x200d || c === 0x200e || c === 0x200f) return 'controle'
  if (c >= 0x202a && c <= 0x202e) return 'controle'
  if (c >= 0x2066 && c <= 0x2069) return 'controle'
  if (c >= 0x2190 && c <= 0x23ff) return 'symbole' // flèches, opérateurs, signes techniques
  if (c >= 0x25a0 && c <= 0x27bf) return 'symbole' // formes géométriques, symboles divers, dingbats
  if (c >= 0x2d00 && c <= 0x2d2f) return 'georgien' // nuskhuri
  if (c < 0x2e80) return null
  if (c <= 0x2fdf) return 'han' // radicaux
  if (c <= 0x303f) return 'cjk' // description idéographique, ponctuation CJK
  if (c <= 0x30ff) return 'kana'
  if (c <= 0x312f) return 'cjk' // bopomofo
  if (c <= 0x318f) return 'hangul' // jamos de compatibilité
  if (c <= 0x31bf) return 'cjk' // kanbun, bopomofo étendu
  if (c <= 0x31ef) return 'han' // traits
  if (c <= 0x31ff) return 'kana' // katakana étendu
  if (c <= 0x33ff) return 'cjk' // lettres encerclées, compatibilité
  if (c <= 0x4dbf) return 'han' // extension A
  if (c < 0x4e00) return null // hexagrammes du Yi Jing
  if (c <= 0x9fff) return 'han'
  if (c >= 0xa8e0 && c <= 0xa8ff) return 'devanagari' // étendu
  if (c < 0xa960) return null
  if (c <= 0xa97f) return 'hangul'
  if (c < 0xac00) return null
  if (c <= 0xd7ff) return 'hangul' // syllabes et jamos étendus
  if (c < 0xf900) return null
  if (c <= 0xfaff) return 'han' // idéogrammes de compatibilité
  if (c >= 0xfb13 && c <= 0xfb17) return 'armenien' // ligatures
  if (c < 0xfb1d) return null
  if (c <= 0xfb4f) return 'hebreu' // formes de présentation
  if (c <= 0xfdff) return 'arabe' // formes de présentation A
  if (c < 0xfe30) return null
  if (c <= 0xfe4f) return 'cjk' // formes de compatibilité
  if (c < 0xfe70) return null
  if (c <= 0xfefe) return 'arabe' // formes de présentation B
  if (c < 0xff01) return null // U+FEFF : indicateur d'ordre des octets
  if (c <= 0xff65) return 'cjk' // pleine chasse, ponctuation demi-chasse
  if (c <= 0xff9f) return 'kana' // katakana demi-chasse
  if (c <= 0xffdc) return 'hangul' // hangul demi-chasse
  if (c < 0xffe0) return null
  if (c <= 0xffee) return 'cjk'
  if (c >= 0x20000 && c <= 0x3134f) return 'han' // extensions B à G
  return null
}

/** Arabe ou hébreu : écriture de droite à gauche. */
export function estEcritureRtl(c: number): boolean {
  const k = classeEcriture(c)
  return k === 'arabe' || k === 'hebreu'
}

/**
 * Repérage rapide (sans détail) d'un caractère d'une de ces écritures : la
 * plupart des documents n'en ont aucun et s'arrêtent là.
 */
const RE_ETENDU =
  /[\u0530-\u06ff\u0750-\u077f\u0870-\u097f\u0e00-\u0e7f\u10a0-\u11ff\u1c90-\u1cbf\u1cd0-\u1cff\u2190-\u23ff\u25a0-\u27bf\u2d00-\u2d2f\u2e80-\u9fff\ua8e0-\ua8ff\ua960-\ua97f\uac00-\ud7ff\uf900-\ufaff\ufb13-\ufdff\ufe30-\ufe4f\ufe70-\ufefe\uff01-\uffee]|[\u{20000}-\u{3134f}]/u

export function contientEcritureEtendue(texte: string): boolean {
  return RE_ETENDU.test(texte)
}

/* ------------------------------------------------------------------ */
/* Besoins d'un document                                                */
/* ------------------------------------------------------------------ */

/**
 * Caractères fréquents qui ne s'écrivent que d'une façon : en chinois
 * simplifié, ou en traditionnel. Leur décompte départage les deux polices
 * quand le document ne déclare pas sa langue.
 */
const SIMPLIFIES = new Set(
  [...'们这个会说对时实来国学发为与经过还点样体头现问题么没见长门车东书买卖让认语话钱银关开电马鸟鱼请写读从众广业华专两严丰临义乐习乡乱争于亚产亲'].map((c) => c.codePointAt(0)!),
)
const TRADITIONNELS = new Set(
  [...'們這個會說對時實來國學發為與經過還點樣體頭現問題麼沒見長門車東書買賣讓認語話錢銀關開電馬鳥魚請寫讀從眾廣業華專兩嚴豐臨義樂習鄉亂爭於亞產親'].map((c) => c.codePointAt(0)!),
)

export interface BesoinsEcritures {
  arabe: boolean
  hebreu: boolean
  thai: boolean
  devanagari: boolean
  armenien: boolean
  georgien: boolean
  /** Flèches, opérateurs mathématiques, formes géométriques. */
  symboles: boolean
  /** Symboles divers et dingbats (☐, ☑, ✓, ★…) : police à part. */
  pictos: boolean
  han: boolean
  kana: boolean
  hangul: boolean
  /** Caractères chinois, japonais et coréens du document : la police est réduite à eux. */
  cjk: Set<number>
  simplifie: number
  traditionnel: number
  /** Langue est-asiatique déclarée par le document (Word, OpenDocument, HTML). */
  langue?: string
}

export function besoinsVides(): BesoinsEcritures {
  return { arabe: false, hebreu: false, thai: false, devanagari: false, armenien: false, georgien: false, symboles: false, pictos: false, han: false, kana: false, hangul: false, cjk: new Set(), simplifie: 0, traditionnel: 0 }
}

export function aBesoinEtendu(b: BesoinsEcritures): boolean {
  return b.arabe || b.hebreu || b.thai || b.devanagari || b.armenien || b.georgien || b.symboles || b.cjk.size > 0
}

/**
 * Langue est-asiatique déclarée : `w:eastAsia` (Word), `lang`/`xml:lang`
 * (HTML, EPUB), `style:language-asian` + `style:country-asian` (OpenDocument).
 */
const RE_LANGUE = /(?:eastAsia|lang|language-asian)="((?:zh|ja|ko)(?:[-_][A-Za-z]{2,4})?)"/
const RE_PAYS_TRADITIONNEL = /country-asian="(?:TW|HK|MO)"/

/** Ajoute à `b` ce que `texte` demande. Appelée sur chaque partie d'un document. */
export function analyserEcritures(texte: string, b: BesoinsEcritures = besoinsVides()): BesoinsEcritures {
  if (b.langue === undefined) {
    const m = RE_LANGUE.exec(texte)
    if (m) b.langue = m[1].toLowerCase().replace('_', '-') + (m[1].startsWith('zh') && RE_PAYS_TRADITIONNEL.test(texte) ? '-tw' : '')
  }
  if (!RE_ETENDU.test(texte)) return b
  for (const ch of texte) {
    const c = ch.codePointAt(0)!
    const k = classeEcriture(c)
    if (!k || k === 'controle') continue
    if (k === 'arabe') b.arabe = true
    else if (k === 'hebreu') b.hebreu = true
    else if (k === 'thai' || k === 'devanagari' || k === 'armenien' || k === 'georgien') b[k] = true
    else if (k === 'symbole') {
      b.symboles = true
      if (c >= 0x2600) b.pictos = true
    }
    else {
      b.cjk.add(c)
      if (k === 'han') {
        b.han = true
        if (SIMPLIFIES.has(c)) b.simplifie++
        else if (TRADITIONNELS.has(c)) b.traditionnel++
      } else if (k === 'kana') b.kana = true
      else if (k === 'hangul') b.hangul = true
    }
  }
  return b
}

/**
 * Police chinoise, japonaise ou coréenne principale du document, puis celles
 * qu'il faut en plus : la coréenne pour le hangul (les trois autres ne l'ont
 * pas). Toutes les quatre ont les kana. Les idéogrammes vont à la principale ;
 * un caractère qu'elle n'a pas (un simplifié dans la police traditionnelle)
 * est cherché dans les autres polices chargées.
 */
export function variantesCjk(b: BesoinsEcritures): VarianteCjk[] {
  if (b.cjk.size === 0) return []
  const l = b.langue ?? ''
  let principale: VarianteCjk
  if (l.startsWith('ja')) principale = 'jp'
  else if (l.startsWith('ko')) principale = 'kr'
  else if (/^zh-(tw|hk|mo)|hant/.test(l)) principale = 'tc'
  else if (b.kana) principale = 'jp'
  else if (b.hangul) principale = 'kr'
  else if (l.startsWith('zh')) principale = /hans|cn|sg/.test(l) || b.simplifie >= b.traditionnel ? 'sc' : 'tc'
  else principale = b.traditionnel > b.simplifie ? 'tc' : 'sc'
  const liste: VarianteCjk[] = [principale]
  if (b.hangul && principale !== 'kr') liste.push('kr')
  return liste
}

/* ------------------------------------------------------------------ */
/* Catalogue des polices                                                */
/* ------------------------------------------------------------------ */

/**
 * Polices servies par vellumpdf.ch (public/fonts/noto/, licence OFL — textes
 * dans OFL.txt et OFL-IBMPlexSansArabic.txt) :
 * [romain, gras] par famille. Pas d'italique chez Noto pour ces écritures ;
 * la chasse fixe prend la police sans empattement.
 */
export const FICHIERS_RTL: Record<'arabe' | 'hebreu', Record<'sans' | 'serif', readonly [string, string]>> = {
  // Pas Noto pour l'arabe : Noto dessine ب, ت, ن, ي (et ف, ق) avec un même
  // squelette sans points, si bien que le copier-coller du PDF rendait une
  // lettre pour une autre. IBM Plex Sans Arabic a un glyphe par lettre et par
  // forme (et aussi le latin et les chiffres) ; elle sert aux deux familles :
  // Amiri, essayée pour les textes à empattements, sort vide une fois
  // réduite par fontkit (vérifié le 27.09.2026).
  arabe: {
    sans: ['IBMPlexSansArabic-Regular.ttf', 'IBMPlexSansArabic-Bold.ttf'],
    serif: ['IBMPlexSansArabic-Regular.ttf', 'IBMPlexSansArabic-Bold.ttf'],
  },
  hebreu: {
    sans: ['NotoSansHebrew-Regular.ttf', 'NotoSansHebrew-Bold.ttf'],
    serif: ['NotoSerifHebrew-Regular.ttf', 'NotoSerifHebrew-Bold.ttf'],
  },
}

/**
 * Thaï, devanagari (hindi, marathi, népalais, sanskrit), arménien, géorgien :
 * Noto Sans et Noto Serif, en romain et gras, depuis notofonts.github.io
 * (fichiers « hinted », 27.09.2026). Le thaï et le devanagari ont besoin des
 * tables GSUB et GPOS de la police (voyelles réordonnées, conjointes,
 * signes placés) : fontkit les applique au dessin glyphe par glyphe.
 */
export const FICHIERS_ALPHABETS: Record<Alphabet, Record<'sans' | 'serif', readonly [string, string]>> = {
  thai: {
    sans: ['NotoSansThai-Regular.ttf', 'NotoSansThai-Bold.ttf'],
    serif: ['NotoSerifThai-Regular.ttf', 'NotoSerifThai-Bold.ttf'],
  },
  devanagari: {
    sans: ['NotoSansDevanagari-Regular.ttf', 'NotoSansDevanagari-Bold.ttf'],
    serif: ['NotoSerifDevanagari-Regular.ttf', 'NotoSerifDevanagari-Bold.ttf'],
  },
  armenien: {
    sans: ['NotoSansArmenian-Regular.ttf', 'NotoSansArmenian-Bold.ttf'],
    serif: ['NotoSerifArmenian-Regular.ttf', 'NotoSerifArmenian-Bold.ttf'],
  },
  georgien: {
    sans: ['NotoSansGeorgian-Regular.ttf', 'NotoSansGeorgian-Bold.ttf'],
    serif: ['NotoSerifGeorgian-Regular.ttf', 'NotoSerifGeorgian-Bold.ttf'],
  },
}

/** Écritures dessinées glyphe par glyphe avec les positions de fontkit (voir `dessinerPositionne`). */
export function estEcriturePositionnee(e: Ecriture | undefined): boolean {
  return e === 'arabe' || e === 'hebreu' || e === 'thai' || e === 'devanagari' || e === 'armenien' || e === 'georgien'
}

/** Dépôt google/fonts au commit du 24.09.2026 : l'adresse ne bouge plus. */
const SOURCE_POLICES_CJK = 'https://raw.githubusercontent.com/google/fonts/23e54b51ddffbc7713c583748e3bd86f62b1fa4a/ofl/'

/**
 * Noto Sans CJK, en police variable TrueType (licence OFL) : [chemin, taille
 * exacte en octets]. Un fichier qui n'a pas cette taille est refusé.
 */
export const POLICES_CJK: Record<VarianteCjk, readonly [string, number]> = {
  sc: ['notosanssc/NotoSansSC%5Bwght%5D.ttf', 17772300],
  tc: ['notosanstc/NotoSansTC%5Bwght%5D.ttf', 11941968],
  jp: ['notosansjp/NotoSansJP%5Bwght%5D.ttf', 9589900],
  kr: ['notosanskr/NotoSansKR%5Bwght%5D.ttf', 10414588],
}

export function adressePoliceCjk(v: VarianteCjk): string {
  return SOURCE_POLICES_CJK + POLICES_CJK[v][0]
}

export function taillePoliceCjk(v: VarianteCjk): number {
  return POLICES_CJK[v][1]
}

const CACHE_POLICES = 'vellum-polices'

async function ouvrirCache(): Promise<Cache | null> {
  try {
    return typeof caches === 'undefined' ? null : await caches.open(CACHE_POLICES)
  } catch {
    // Navigation privée ou stockage bloqué : la police sera retéléchargée la prochaine fois.
    return null
  }
}

/** Vrai si la police est déjà dans le cache du navigateur (aucun téléchargement à annoncer). */
export async function policeCjkEnCache(v: VarianteCjk): Promise<boolean> {
  const cache = await ouvrirCache()
  try {
    const r = await cache?.match(adressePoliceCjk(v))
    return !!r && Number(r.headers.get('content-length') ?? taillePoliceCjk(v)) === taillePoliceCjk(v)
  } catch {
    return false
  }
}

/**
 * Octets d'une police chinoise, japonaise ou coréenne : pris dans le cache du
 * navigateur s'ils y sont, sinon téléchargés (ni cookie ni adresse de la page
 * envoyés) puis gardés. `null` si le réseau manque ou si le fichier reçu n'a
 * pas la taille attendue.
 */
export async function chargerPoliceCjk(v: VarianteCjk, suivi?: (recus: number, total: number) => void): Promise<Uint8Array | null> {
  const adresse = adressePoliceCjk(v)
  const attendu = taillePoliceCjk(v)
  const cache = await ouvrirCache()
  try {
    const garde = await cache?.match(adresse)
    if (garde) {
      const octets = new Uint8Array(await garde.arrayBuffer())
      if (octets.byteLength === attendu) {
        suivi?.(attendu, attendu)
        return octets
      }
    }
  } catch {
    // Entrée de cache illisible : on retélécharge.
  }
  if (typeof fetch !== 'function') return null
  let octets: Uint8Array
  try {
    const reponse = await fetch(adresse, { credentials: 'omit', referrerPolicy: 'no-referrer' })
    if (!reponse.ok || !reponse.body) return null
    const lecteur = reponse.body.getReader()
    const morceaux: Uint8Array[] = []
    let recus = 0
    for (;;) {
      const { done, value } = await lecteur.read()
      if (done) break
      morceaux.push(value)
      recus += value.byteLength
      suivi?.(recus, attendu)
    }
    octets = new Uint8Array(recus)
    let position = 0
    for (const m of morceaux) {
      octets.set(m, position)
      position += m.byteLength
    }
  } catch {
    return null
  }
  if (octets.byteLength !== attendu) return null
  try {
    await cache?.put(adresse, new Response(octets.slice(), { headers: { 'content-length': String(attendu) } }))
  } catch {
    // Quota plein : la police sert quand même pour cette fois.
  }
  return octets
}

/* ------------------------------------------------------------------ */
/* Réduction par HarfBuzz (hb-subset)                                   */
/* ------------------------------------------------------------------ */

interface ExportsHarfbuzz {
  memory: WebAssembly.Memory
  malloc(n: number): number
  free(p: number): void
  hb_blob_create(data: number, len: number, mode: number, user: number, destroy: number): number
  hb_blob_destroy(b: number): void
  hb_blob_get_data(b: number, lenPtr: number): number
  hb_blob_get_length(b: number): number
  hb_face_create(blob: number, index: number): number
  hb_face_destroy(f: number): void
  hb_face_reference_blob(f: number): number
  hb_set_add(set: number, c: number): void
  hb_subset_input_create_or_fail(): number
  hb_subset_input_destroy(i: number): void
  hb_subset_input_unicode_set(i: number): number
  hb_subset_input_pin_axis_location(i: number, face: number, tag: number, valeur: number): number
  hb_subset_or_fail(face: number, input: number): number
}

/** Chargeur du module hb-subset : octets fournis (tests en Node), sinon /harfbuzz/ sur l'origine du site. */
export type ChargeurWasm = () => Promise<Uint8Array | null>

let harfbuzz: Promise<ExportsHarfbuzz> | null = null

async function chargerHarfbuzz(charger?: ChargeurWasm): Promise<ExportsHarfbuzz> {
  if (!harfbuzz) {
    harfbuzz = (async () => {
      let octets = charger ? await charger() : null
      if (!octets) {
        const reponse = await fetch('/harfbuzz/harfbuzz-subset.wasm')
        if (!reponse.ok) throw new Error(`HARFBUZZ_${reponse.status}`)
        octets = new Uint8Array(await reponse.arrayBuffer())
      }
      const { instance } = await WebAssembly.instantiate(octets as BufferSource, {})
      return instance.exports as unknown as ExportsHarfbuzz
    })()
    // Un échec (réseau coupé) ne doit pas condamner les conversions suivantes.
    harfbuzz.catch(() => {
      harfbuzz = null
    })
  }
  return harfbuzz
}

function etiquette(s: string): number {
  return ((s.charCodeAt(0) << 24) | (s.charCodeAt(1) << 16) | (s.charCodeAt(2) << 8) | s.charCodeAt(3)) >>> 0
}

/**
 * Réduit `octets` aux caractères `codes`, une fois par réglage d'axes
 * (`[{ wght: 400 }, { wght: 700 }]` : romain et gras d'une police variable).
 * La police n'est copiée qu'une fois dans la mémoire du module.
 */
export async function reduirePolice(
  octets: Uint8Array,
  codes: Iterable<number>,
  reglages: Record<string, number>[],
  charger?: ChargeurWasm,
): Promise<Uint8Array[]> {
  const hb = await chargerHarfbuzz(charger)
  const ptr = hb.malloc(octets.byteLength)
  if (!ptr) throw new Error('HARFBUZZ_MEMOIRE')
  new Uint8Array(hb.memory.buffer, ptr, octets.byteLength).set(octets)
  const blob = hb.hb_blob_create(ptr, octets.byteLength, 1 /* lecture seule */, 0, 0)
  const face = hb.hb_face_create(blob, 0)
  hb.hb_blob_destroy(blob)
  const liste = [...codes]
  const sorties: Uint8Array[] = []
  try {
    for (const axes of reglages) {
      const entree = hb.hb_subset_input_create_or_fail()
      if (!entree) throw new Error('HARFBUZZ_ENTREE')
      try {
        const jeu = hb.hb_subset_input_unicode_set(entree)
        for (const c of liste) hb.hb_set_add(jeu, c)
        for (const [axe, valeur] of Object.entries(axes)) hb.hb_subset_input_pin_axis_location(entree, face, etiquette(axe), valeur)
        const reduite = hb.hb_subset_or_fail(face, entree)
        if (!reduite) throw new Error('HARFBUZZ_REDUCTION')
        const resultat = hb.hb_face_reference_blob(reduite)
        const donnees = hb.hb_blob_get_data(resultat, 0)
        const longueur = hb.hb_blob_get_length(resultat)
        sorties.push(new Uint8Array(hb.memory.buffer, donnees, longueur).slice())
        hb.hb_blob_destroy(resultat)
        hb.hb_face_destroy(reduite)
      } finally {
        hb.hb_subset_input_destroy(entree)
      }
    }
  } finally {
    hb.hb_face_destroy(face)
    hb.free(ptr)
  }
  return sorties
}

/* ------------------------------------------------------------------ */
/* Polices embarquées dans un document                                   */
/* ------------------------------------------------------------------ */

/**
 * Polices de ces écritures embarquées dans un PDF en cours de création.
 * `ecritureDe` ne répond une écriture que si une police embarquée a vraiment
 * le caractère : sinon le moteur le remplace par « ? » avec l'avertissement
 * habituel, plutôt que de poser un glyphe vide.
 */
export interface PolicesEcritures {
  ecritureDe(code: number): Ecriture | null
  obtenir(e: Ecriture, serif: boolean, gras: boolean): PDFFont | undefined
  /** Vrai si la police de cette écriture dessine ce caractère (liant ZWNJ d'un mot persan…). */
  aGlyphe(e: Ecriture, code: number): boolean
  /** Largeur d'un texte arabe ou hébreu, positions de la police comprises (voir `dessinerPositionne`). */
  largeur(police: PDFFont, texte: string, taille: number): number
  /**
   * Dessine un texte arabe ou hébreu glyphe par glyphe, sa ligne de base en
   * (`x`, `y`), avec les décalages de la table GPOS de la police : Noto
   * dessine les points de l'arabe (ب, ت, ي…) et les voyelles de l'hébreu
   * comme des signes séparés que cette table place sur leur lettre ; pdf-lib,
   * qui ne lit que les chasses, les poserait à côté.
   */
  dessinerPositionne(page: PDFPage, police: PDFFont, texte: string, x: number, y: number, taille: number, couleur: Color, opacite?: number): void
  /** Arabe ou hébreu chargés : l'algorithme bidirectionnel s'applique. */
  bidi: boolean
}

export interface SourcesEcritures {
  /** Octets d'un fichier de public/fonts/noto/ (même chargeur que les polices Noto). */
  chargerLocal: (nomFichier: string) => Promise<Uint8Array | null>
  /** Octets d'une police chinoise, japonaise ou coréenne ; par défaut `chargerPoliceCjk`. */
  chargerCjk?: (v: VarianteCjk) => Promise<Uint8Array | null>
  chargerWasm?: ChargeurWasm
}

/**
 * Charge et embarque les polices que `b` demande. Une police introuvable
 * (réseau coupé) manque simplement : ses caractères deviendront « ? ». Rend
 * `undefined` si aucune n'a pu être embarquée.
 */
export async function creerPolicesEcritures(
  doc: PDFDocument,
  b: BesoinsEcritures,
  sources: SourcesEcritures,
): Promise<PolicesEcritures | undefined> {
  const polices = new Map<string, { police: PDFFont; jeu: Set<number> }>()
  const cle = (e: Ecriture, serif: boolean, gras: boolean) => `${e}:${serif ? 'serif' : 'sans'}:${gras ? 'B' : ''}`

  const embarquer = async (e: Ecriture, serif: boolean, gras: boolean, octets: Uint8Array | null, reduire: boolean) => {
    if (!octets) return
    try {
      const police = await doc.embedFont(octets, { subset: reduire })
      polices.set(cle(e, serif, gras), { police, jeu: new Set(police.getCharacterSet()) })
    } catch {
      // Fichier illisible : cette variante manque, les autres restent.
    }
  }

  // Arabe et hébreu : quatre fichiers chacun, demandés d'un coup.
  const rtl = (['arabe', 'hebreu'] as const).filter((e) => b[e])
  await Promise.all(
    rtl.flatMap((e) =>
      (['sans', 'serif'] as const).flatMap((famille) =>
        FICHIERS_RTL[e][famille].map(async (nom, i) => embarquer(e, famille === 'serif', i === 1, await sources.chargerLocal(nom), true)),
      ),
    ),
  )

  // Thaï, devanagari, arménien, géorgien : même recette, quatre fichiers chacun.
  // Les moteurs de mise en forme indien et universel de fontkit sont compilés
  // en générateurs Babel : ils attendent la globale `regeneratorRuntime`,
  // posée par ce petit module (6 Ko) au premier besoin.
  const alphabets = ALPHABETS.filter((e) => b[e])
  if (alphabets.length > 0) await import('regenerator-runtime/runtime')
  await Promise.all(
    alphabets.flatMap((e) =>
      (['sans', 'serif'] as const).flatMap((famille) =>
        FICHIERS_ALPHABETS[e][famille].map(async (nom, i) => embarquer(e, famille === 'serif', i === 1, await sources.chargerLocal(nom), true)),
      ),
    ),
  )

  // Symboles : Noto Sans Math (flèches, opérateurs, formes) et, s'il y a des
  // cases ou des coches, Noto Sans Symbols 2. Romain seulement.
  if (b.symboles) {
    const [math, pictos] = await Promise.all([
      sources.chargerLocal('NotoSansMath-Regular.ttf'),
      b.pictos ? sources.chargerLocal('NotoSansSymbols2-Regular.ttf') : Promise.resolve(null),
    ])
    await embarquer('symboles', false, false, math, true)
    await embarquer('pictos', false, false, pictos, true)
  }

  // Chinois, japonais, coréen : téléchargés, réduits par HarfBuzz au romain
  // et au gras, embarqués tels quels (déjà réduits).
  const variantes = variantesCjk(b)
  const cjkChargees: Ecriture[] = []
  if (variantes.length > 0) {
    // L'espace sert à mesurer les blancs d'une ligne en police CJK.
    const codes = new Set(b.cjk)
    codes.add(0x20)
    const chargerVariante = async (v: VarianteCjk) => {
      const octets = await (sources.chargerCjk ?? ((x: VarianteCjk) => chargerPoliceCjk(x)))(v)
      if (!octets) return
      try {
        const [romain, gras] = await reduirePolice(octets, codes, [{ wght: 400 }, { wght: 700 }], sources.chargerWasm)
        const e = `cjk-${v}` as Ecriture
        await embarquer(e, false, false, romain, false)
        await embarquer(e, false, true, gras, false)
        if (polices.has(cle(e, false, false))) cjkChargees.push(e)
      } catch {
        // HarfBuzz indisponible : pas de police chinoise, japonaise ou coréenne.
      }
    }
    for (const v of variantes) await chargerVariante(v)
    // Idéogrammes qu'aucune police chargée n'a (un simplifié dans un document
    // japonais, un traditionnel rare) : la police chinoise qui les a est
    // chargée en plus — simplifié d'abord, la plus complète.
    const couvert = (c: number) => cjkChargees.some((e) => polices.get(cle(e, false, false))!.jeu.has(c))
    for (const v of ['sc', 'tc'] as const) {
      if (cjkChargees.length === 0 || variantes.includes(v)) continue
      const manquants = [...b.cjk].some((c) => classeEcriture(c) === 'han' && !couvert(c))
      if (!manquants) break
      await chargerVariante(v)
    }
  }

  if (polices.size === 0) return undefined

  const obtenir = (e: Ecriture, serif: boolean, gras: boolean): PDFFont | undefined => {
    // Repli : la famille sans empattement, puis le romain.
    const p =
      polices.get(cle(e, serif, gras)) ??
      polices.get(cle(e, false, gras)) ??
      polices.get(cle(e, serif, false)) ??
      polices.get(cle(e, false, false))
    return p?.police
  }
  const couvre = (e: Ecriture, c: number) => {
    const p = polices.get(cle(e, false, false)) ?? polices.get(cle(e, true, false))
    return !!p && p.jeu.has(c)
  }
  const memo = new Map<number, Ecriture | null>()
  const ecritureDe = (c: number): Ecriture | null => {
    const deja = memo.get(c)
    if (deja !== undefined) return deja
    const k = classeEcriture(c)
    let r: Ecriture | null = null
    if (k === 'arabe' && couvre('arabe', c)) r = 'arabe'
    else if (k === 'hebreu' && couvre('hebreu', c)) r = 'hebreu'
    else if ((k === 'thai' || k === 'devanagari' || k === 'armenien' || k === 'georgien') && couvre(k, c)) r = k
    else if (k === 'symbole') r = couvre('symboles', c) ? 'symboles' : couvre('pictos', c) ? 'pictos' : null
    else if (k === 'han' || k === 'kana' || k === 'hangul' || k === 'cjk') r = cjkChargees.find((e) => couvre(e, c)) ?? null
    memo.set(c, r)
    return r
  }

  // Dessin glyphe par glyphe (arabe, hébreu) : opérateurs de contenu de
  // pdf-lib, déjà chargé par l'appelant.
  const lib = await import('pdf-lib')
  const cles = new WeakMap<PDFPage, Map<PDFFont, PDFName>>()
  const cleSurPage = (page: PDFPage, police: PDFFont): PDFName => {
    let parPolice = cles.get(page)
    if (!parPolice) {
      parPolice = new Map()
      cles.set(page, parPolice)
    }
    let k = parPolice.get(police)
    if (!k) {
      k = page.node.newFontDictionary(police.name, police.ref)
      parPolice.set(police, k)
    }
    return k
  }

  return {
    ecritureDe,
    obtenir,
    aGlyphe: couvre,
    largeur(police, texte, taille) {
      const d = disposer(police, texte)
      if (!d) return police.widthOfTextAtSize(texte, taille)
      return (d.positions.reduce((s, p) => s + p.xAdvance, 0) * taille) / d.unites
    },
    dessinerPositionne(page, police, texte, x, y, taille, couleur, opacite) {
      const d = disposer(police, texte)
      if (!d) {
        page.drawText(texte, { x, y, size: taille, font: police, color: couleur, opacity: opacite })
        return
      }
      // Les codes rendus par pdf-lib suivent l'ordre des glyphes de fontkit
      // (même `layout`) : quatre chiffres hexadécimaux par glyphe.
      const hex = police.encodeText(texte).toString().replace(/[<>]/g, '')
      const k = taille / d.unites
      // Un point de l'arabe dessiné à part (glyphe sans caractère Unicode
      // propre : le ب devient un corps sans point + un point) est tracé en
      // dessin vectoriel, pas en texte : sinon le copier-coller et la
      // recherche du PDF y trouveraient un caractère parasite.
      const traces: { chemin: string; x: number; y: number }[] = []
      const ops = [lib.pushGraphicsState(), lib.setFillingColor(couleur)]
      if (opacite !== undefined && opacite < 1) {
        const etat = page.doc.context.obj({ Type: 'ExtGState', ca: opacite, CA: opacite })
        ops.push(lib.setGraphicsState(page.node.newExtGState('GS', page.doc.context.register(etat))))
      }
      ops.push(lib.beginText(), lib.setFontAndSize(cleSurPage(page, police), taille))
      let plume = 0
      d.positions.forEach((p, i) => {
        const code = hex.slice(i * 4, i * 4 + 4)
        const gx = x + (plume + p.xOffset) * k
        const gy = y + p.yOffset * k
        const glyphe = d.glyphes[i]
        if (glyphe && glyphe.codePoints.length === 0 && glyphe.path) {
          traces.push({ chemin: glyphe.path.scale(1, -1).toSVG(), x: gx, y: gy })
        } else if (code) {
          ops.push(lib.setTextMatrix(1, 0, 0, 1, gx, gy))
          ops.push(lib.showText(lib.PDFHexString.of(code)))
        }
        plume += p.xAdvance
      })
      ops.push(lib.endText(), lib.popGraphicsState())
      page.pushOperators(...ops)
      for (const t of traces) {
        if (t.chemin) page.drawSvgPath(t.chemin, { x: t.x, y: t.y, scale: k, color: couleur, opacity: opacite, borderWidth: 0 })
      }
    },
    bidi: rtl.some((e) => polices.has(cle(e, false, false)) || polices.has(cle(e, true, false))) }
}

interface PositionGlyphe {
  xAdvance: number
  xOffset: number
  yOffset: number
}

/**
 * Disposition fontkit d'un texte dans une police embarquée par pdf-lib : les
 * positions de chaque glyphe, en unités de la police. `null` pour une police
 * standard (pas de fontkit derrière).
 */
function disposer(police: PDFFont, texte: string): { positions: PositionGlyphe[]; glyphes: GlyphePositionne[]; unites: number } | null {
  const embarqueur = (police as unknown as { embedder?: { font?: FontkitMinimal; fontFeatures?: unknown } }).embedder
  const f = embarqueur?.font
  if (!f || typeof f.layout !== 'function') return null
  const run = f.layout(texte, embarqueur.fontFeatures)
  return { positions: run.positions, glyphes: run.glyphs, unites: f.unitsPerEm }
}

interface GlyphePositionne {
  codePoints: number[]
  path?: { scale(x: number, y: number): { toSVG(): string } }
}

interface FontkitMinimal {
  layout(texte: string, traits?: unknown): { positions: PositionGlyphe[]; glyphs: GlyphePositionne[] }
  unitsPerEm: number
}

/* ------------------------------------------------------------------ */
/* Algorithme bidirectionnel                                            */
/* ------------------------------------------------------------------ */

type Bidi = ReturnType<typeof import('bidi-js').default>

let bidi: Bidi | null = null

/** Charge bidi-js (une fois) : à appeler avant le rendu d'un document en arabe ou en hébreu. */
export async function chargerBidi(): Promise<boolean> {
  if (bidi) return true
  try {
    const m = await import('bidi-js')
    bidi = m.default()
    return true
  } catch {
    return false
  }
}

/**
 * Niveaux d'imbrication de chaque unité de code de `texte` (impair = de
 * droite à gauche) et niveau de base du paragraphe. `null` si bidi-js n'est
 * pas chargé : le texte reste alors dans l'ordre logique.
 */
export function niveauxBidi(texte: string, direction?: 'ltr' | 'rtl'): { niveaux: Uint8Array; base: number } | null {
  if (!bidi) return null
  const r = bidi.getEmbeddingLevels(texte, direction)
  return { niveaux: r.levels, base: r.paragraphs[0]?.level ?? (direction === 'rtl' ? 1 : 0) }
}

/** Caractère miroir (parenthèse, crochet, guillemet…) pour un texte de niveau impair. */
export function miroir(ch: string): string {
  return bidi?.getMirroredCharacter(ch) ?? ch
}

/**
 * Vrai si fontkit retournera lui-même l'ordre des glyphes de ce texte :
 * fontkit prend la direction de la première écriture non commune qu'il y
 * trouve (arabe et hébreu : droite à gauche). Chiffres, ponctuation et
 * blancs sont « communs ». Attention : les chiffres arabo-indiens (٠١٢…)
 * sont de l'écriture arabe, donc retournés par fontkit alors qu'ils se lisent
 * de gauche à droite — le moteur compense.
 */
export function fontkitRetourne(texte: string): boolean {
  for (const ch of texte) {
    if (/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(ch)) return true
    if (!/[\p{Script=Common}\p{Script=Inherited}]/u.test(ch)) return false
  }
  return false
}

/* ------------------------------------------------------------------ */
/* Coupure des lignes chinoises et japonaises                           */
/* ------------------------------------------------------------------ */

/** Jamais en début de ligne (ponctuation fermante, petites kana, marque d'itération). */
const INTERDIT_DEBUT = new Set(
  [...'、。，．・：；？！゛゜ヽヾゝゞ々〻ー）］｝」』】〕〉》〙〗〟’”｠»ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶ‐゠–〜～…‥)]},.;:!?%'],
)
/** Jamais en fin de ligne (ponctuation ouvrante). */
const INTERDIT_FIN = new Set([...'（［｛「『【〔〈《〘〖〝‘“｟«([{'])

function estCassable(c: number): boolean {
  const k = classeEcriture(c)
  return k === 'han' || k === 'kana' || k === 'cjk'
}

/* ------------------------------------------------------------------ */
/* Coupure des lignes thaïes                                            */
/* ------------------------------------------------------------------ */

const RE_THAI = /\p{Script=Thai}/u
let segmenteurThai: Intl.Segmenter | null | undefined

/**
 * Le thaï s'écrit sans espace entre les mots : la ligne ne se coupe qu'aux
 * limites de mots que le navigateur connaît (dictionnaire d'Intl.Segmenter).
 * Sans segmenteur, le passage thaï reste entier.
 */
function motsThai(mot: string): string[] {
  if (segmenteurThai === undefined) {
    segmenteurThai = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('th', { granularity: 'word' }) : null
  }
  if (!segmenteurThai) return [mot]
  return [...segmenteurThai.segment(mot)].map((s) => s.segment)
}

/** Premier et dernier caractère (points de code entiers). */
function premier(s: string): string {
  return String.fromCodePoint(s.codePointAt(0) ?? 0x20)
}
function dernier(s: string): string {
  const a = [...s]
  return a[a.length - 1] ?? ' '
}

/**
 * Vrai si une ligne peut être coupée entre `avant` et `apres`, écrits sans
 * blanc entre eux : seulement autour d'un caractère chinois ou japonais, et
 * jamais contre les règles de ponctuation. Le hangul coréen se coupe aux
 * espaces, comme le latin.
 */
export function coupurePermise(avant: string, apres: string): boolean {
  const a = dernier(avant)
  const p = premier(apres)
  // Deux unités thaïes (mots du segmenteur, voir `unitesDeCoupure`) : coupure permise.
  if (RE_THAI.test(a) && RE_THAI.test(p)) return !INTERDIT_DEBUT.has(p) && !INTERDIT_FIN.has(a)
  if (!estCassable(a.codePointAt(0)!) && !estCassable(p.codePointAt(0)!)) return false
  return !INTERDIT_DEBUT.has(p) && !INTERDIT_FIN.has(a)
}

/**
 * Découpe un mot (suite sans blanc) en unités entre lesquelles la ligne peut
 * être coupée. Un mot latin reste entier ; une phrase chinoise ou japonaise
 * donne un caractère par unité, ponctuation rattachée selon le kinsoku.
 */
export function unitesDeCoupure(mot: string): string[] {
  if (!RE_ETENDU.test(mot)) return [mot]
  const unites: string[] = []
  // Un mot thaï du segmenteur est une unité entière ; le reste se coupe caractère par caractère (chinois, japonais).
  for (const part of RE_THAI.test(mot) ? motsThai(mot) : [mot]) {
    if (RE_THAI.test(part)) {
      unites.push(part)
      continue
    }
    let courant = ''
    for (const ch of part) {
      if (courant !== '' && coupurePermise(courant, ch)) {
        unites.push(courant)
        courant = ch
      } else {
        courant += ch
      }
    }
    if (courant !== '') unites.push(courant)
  }
  return unites
}
