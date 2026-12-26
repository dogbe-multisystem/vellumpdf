/**
 * Décompte des mots et des caractères d'un PDF (outil « Compter les mots »).
 *
 * Règle : un mot est une suite de caractères sans espace qui contient au moins
 * une lettre ou un chiffre, comme dans Word ou Google Docs (« l’école »,
 * « état-major » et « 3.5 » comptent pour un mot). Les écritures sans espaces
 * entre les mots (chinois, japonais, thaï, lao, khmer, birman) sont découpées
 * par le dictionnaire du navigateur (Intl.Segmenter).
 */

/** Fragment de texte tel que pdf.js le rend (getTextContent). */
export interface FragmentTexte {
  str: string
  hasEOL?: boolean
}

export interface ComptePage {
  mots: number
  caracteres: number
  caracteresSansEspaces: number
}

export interface CompteTotal extends ComptePage {
  pages: number
  /** Numéros (à partir de 1) des pages de la plage qui n'ont aucun texte. */
  pagesSansTexte: number[]
}

/**
 * Recompose le texte d'une page : les fragments sont collés tels quels (pdf.js
 * fournit lui-même les espaces ; une ligature « fi » arrive en fragment séparé
 * au milieu d'un mot), un retour à la ligne suit chaque fin de ligne, et un
 * mot coupé en fin de ligne (« exem-⏎ple ») est recollé.
 */
export function texteDePage(fragments: FragmentTexte[]): string {
  let texte = ''
  for (const f of fragments) {
    texte += f.str
    if (f.hasEOL) texte += '\n'
  }
  return texte
    .normalize('NFKC')
    .replace(/(\p{Ll})[-­]\n(?=\p{Ll})/gu, '$1')
    .replace(/­/g, '')
}

const SANS_ESPACES = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u
const LETTRE_OU_CHIFFRE = /[\p{L}\p{N}]/u

let segmenteurMots: Intl.Segmenter | null | undefined
let segmenteurGraphemes: Intl.Segmenter | null | undefined

function motsSegmenteur(): Intl.Segmenter | null {
  if (segmenteurMots === undefined) {
    segmenteurMots = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('und', { granularity: 'word' }) : null
  }
  return segmenteurMots
}

function graphemes(texte: string): number {
  if (segmenteurGraphemes === undefined) {
    segmenteurGraphemes = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('und', { granularity: 'grapheme' }) : null
  }
  if (!segmenteurGraphemes) return Array.from(texte).length
  let n = 0
  for (const _ of segmenteurGraphemes.segment(texte)) n++
  return n
}

/** Nombre de mots d'un texte, selon la règle décrite en tête du fichier. */
export function compterMots(texte: string): number {
  let n = 0
  for (const jeton of texte.split(/\s+/u)) {
    if (!jeton || !LETTRE_OU_CHIFFRE.test(jeton)) continue
    const seg = SANS_ESPACES.test(jeton) ? motsSegmenteur() : null
    if (!seg) {
      n++
      continue
    }
    // Mélange possible (« PDF文件 ») : chaque morceau reconnu comme mot compte.
    let k = 0
    for (const s of seg.segment(jeton)) if (s.isWordLike) k++
    n += Math.max(k, 1)
  }
  return n
}

/** Mots et caractères d'une page ; les suites d'espaces comptent pour une espace. */
export function compterPage(texte: string): ComptePage {
  const net = texte.replace(/\s+/gu, ' ').trim()
  const caracteres = net ? graphemes(net) : 0
  const espaces = net ? (net.match(/ /g)?.length ?? 0) : 0
  return { mots: compterMots(net), caracteres, caracteresSansEspaces: caracteres - espaces }
}

/**
 * Somme des pages de..a (numéros à partir de 1, bornes comprises, ramenées
 * dans le document). Les pages d'une plage sont séparées par une espace.
 */
export function totaliser(pages: ComptePage[], de = 1, a = pages.length): CompteTotal {
  const debut = Math.min(Math.max(1, Math.floor(de) || 1), pages.length)
  const fin = Math.min(Math.max(debut, Math.floor(a) || pages.length), pages.length)
  const total: CompteTotal = { mots: 0, caracteres: 0, caracteresSansEspaces: 0, pages: 0, pagesSansTexte: [] }
  let avecTexte = 0
  for (let i = debut; i <= fin; i++) {
    const p = pages[i - 1]
    total.pages++
    total.mots += p.mots
    total.caracteresSansEspaces += p.caracteresSansEspaces
    total.caracteres += p.caracteres
    if (p.caracteres === 0) total.pagesSansTexte.push(i)
    else avecTexte++
  }
  if (avecTexte > 1) total.caracteres += avecTexte - 1
  return total
}

/** Minutes nécessaires, arrondies à la minute supérieure (0 pour un texte vide). */
export function minutes(mots: number, motsParMinute: number): number {
  return mots > 0 ? Math.ceil(mots / motsParMinute) : 0
}

/** Lecture silencieuse d'un adulte et discours à voix haute, en mots par minute. */
export const MOTS_LECTURE = 230
export const MOTS_ORAL = 130

/** Décompte page par page au format CSV (séparateur « ; », lisible par Excel). */
export function decompteCsv(pages: ComptePage[], entetes: [string, string, string, string], de = 1, a = pages.length): string {
  const lignes = [entetes.join(';')]
  for (let i = de; i <= a && i <= pages.length; i++) {
    const p = pages[i - 1]
    lignes.push([i, p.mots, p.caracteres, p.caracteresSansEspaces].join(';'))
  }
  return '﻿' + lignes.join('\r\n') + '\r\n'
}
