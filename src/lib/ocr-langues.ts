/**
 * Catalogue des langues de la reconnaissance de texte (OCR).
 *
 * Sept modèles sont servis par vellumpdf.ch (public/tesseract/lang/, gzippés) :
 * ce sont les langues de l'interface, les plus demandées, et elles marchent
 * sans aucun trafic vers un tiers. Les autres viennent du dépôt officiel
 * tessdata_fast de Tesseract, téléchargées au premier usage depuis
 * raw.githubusercontent.com — un téléchargement annoncé à l'écran avant le
 * lancement, jamais un envoi : le document reste dans le navigateur.
 *
 * L'adresse est figée sur un commit (et non sur la branche « main ») : le
 * fichier reçu est exactement celui dont la taille est inscrite ci-dessous,
 * et `ocr.ts` refuse un modèle qui n'a pas cette taille.
 */

import type { Lang } from './i18n'

/** Langues dont le modèle est servi par vellumpdf.ch. */
export const LANGUES_LOCALES = ['fra', 'deu', 'ita', 'eng', 'spa', 'por', 'vie', 'nld', 'ind', 'tur', 'pol', 'chi_sim', 'rus', 'kor', 'ukr', 'jpn', 'tha', 'ara', 'hin'] as const
export type OcrLang = (typeof LANGUES_LOCALES)[number]

/** Dépôt tessdata_fast au commit du 1er août 2024 (dernier en date). */
export const SOURCE_MODELES =
  'https://raw.githubusercontent.com/tesseract-ocr/tessdata_fast/87416418657359cb625c412a48b6e1d6d41c29bd/'

/**
 * Langues téléchargées au premier usage : code Tesseract → [code BCP 47 pour
 * `Intl.DisplayNames`, taille exacte du modèle en octets].
 *
 * Tous les modèles de premier niveau de tessdata_fast y sont, sauf ceux qui
 * n'ont pas leur place dans un outil grand public : détection d'orientation
 * (osd), formules (equ), états anciens d'une langue (enm, frm, ita_old,
 * spa_old, kat_old), l'entrée vide « frk », et les variantes verticales
 * du chinois, du japonais et du coréen (le texte horizontal est la règle
 * dans les documents que l'on scanne ici). Les modèles « script/… », qui
 * visent une écriture plutôt qu'une langue, ne sont pas proposés.
 */
const LANGUES_DISTANTES: Record<string, readonly [string, number]> = {
  afr: ['af', 2652786],
  amh: ['am', 5470094],
  asm: ['as', 2045427],
  aze: ['az', 3524799],
  aze_cyrl: ['az-Cyrl', 1943672],
  bel: ['be', 3692098],
  ben: ['bn', 855841],
  bod: ['bo', 1966440],
  bos: ['bs', 2498242],
  bre: ['br', 6335007],
  bul: ['bg', 1675212],
  cat: ['ca', 1146012],
  ceb: ['ceb', 716214],
  ces: ['cs', 3795684],
  chi_tra: ['zh-Hant', 2366642],
  chr: ['chr', 374944],
  cos: ['co', 2299099],
  cym: ['cy', 2208919],
  dan: ['da', 2580059],
  deu_latf: ['de-Latf', 6423052],
  div: ['dv', 1774535],
  dzo: ['dz', 449596],
  ell: ['el', 1419514],
  epo: ['eo', 4728393],
  est: ['et', 4458101],
  eus: ['eu', 5175921],
  fao: ['fo', 3439772],
  fas: ['fa', 431500],
  fil: ['fil', 1841715],
  fin: ['fi', 7865732],
  fry: ['fy', 1906018],
  gla: ['gd', 3068307],
  gle: ['ga', 1181824],
  glg: ['gl', 2554555],
  grc: ['grc', 2246328],
  guj: ['gu', 1418394],
  hat: ['ht', 1976902],
  heb: ['he', 961404],
  hrv: ['hr', 4103348],
  hun: ['hu', 5296273],
  hye: ['hy', 3463717],
  iku: ['iu', 2802266],
  isl: ['is', 2278973],
  jav: ['jv', 2982741],
  kan: ['kn', 3608331],
  kat: ['ka', 2524769],
  kaz: ['kk', 4734644],
  khm: ['km', 1446926],
  kir: ['ky', 9928497],
  kmr: ['kmr', 3568615],
  lao: ['lo', 6386744],
  lat: ['la', 3187463],
  lav: ['lv', 2717247],
  lit: ['lt', 3154896],
  ltz: ['lb', 2606426],
  mal: ['ml', 5275996],
  mar: ['mr', 2118233],
  mkd: ['mk', 1600188],
  mlt: ['mt', 2308796],
  mon: ['mn', 2137042],
  mri: ['mi', 862973],
  msa: ['ms', 1747801],
  mya: ['my', 4640561],
  nep: ['ne', 1002911],
  nor: ['no', 3610079],
  oci: ['oc', 6322087],
  ori: ['or', 1480066],
  pan: ['pa', 497721],
  pus: ['ps', 1772087],
  que: ['qu', 5026336],
  ron: ['ro', 2376323],
  san: ['sa', 12404677],
  sin: ['si', 1727413],
  slk: ['sk', 4427661],
  slv: ['sl', 3003829],
  snd: ['sd', 1694035],
  sqi: ['sq', 1874705],
  srp: ['sr-Cyrl', 2149931],
  srp_latn: ['sr-Latn', 3281787],
  sun: ['su', 1369500],
  swa: ['sw', 2167651],
  swe: ['sv', 4167034],
  syr: ['syr', 2207208],
  tam: ['ta', 3237963],
  tat: ['tt', 1072896],
  tel: ['te', 2769654],
  tgk: ['tg', 2602685],
  tir: ['ti', 378822],
  ton: ['to', 947249],
  uig: ['ug', 2794272],
  urd: ['ur', 1398718],
  uzb: ['uz', 6470703],
  uzb_cyrl: ['uz-Cyrl', 1563501],
  yid: ['yi', 545606],
  yor: ['yo', 963400],
}

/** Code BCP 47 des sept langues locales, pour leur nom affiché. */
const BCP47_LOCALES: Record<OcrLang, string> = {
  fra: 'fr',
  deu: 'de',
  ita: 'it',
  eng: 'en',
  spa: 'es',
  por: 'pt',
  vie: 'vi',
  nld: 'nl',
  ind: 'id',
  tur: 'tr',
  pol: 'pl',
  chi_sim: 'zh-Hans',
  rus: 'ru',
  kor: 'ko',
  ukr: 'uk',
  jpn: 'ja',
  tha: 'th',
  ara: 'ar',
  hin: 'hi',
}

export function estLangueLocale(code: string): code is OcrLang {
  return (LANGUES_LOCALES as readonly string[]).includes(code)
}

/** Vrai pour un code connu du catalogue, local ou distant. */
export function estLangueConnue(code: string): boolean {
  return estLangueLocale(code) || code in LANGUES_DISTANTES
}

/** Taille exacte du modèle distant, en octets ; `null` pour une langue locale ou inconnue. */
export function tailleModeleDistant(code: string): number | null {
  return LANGUES_DISTANTES[code]?.[1] ?? null
}

/** Adresse du modèle distant d'une langue (non gzippé). */
export function adresseModeleDistant(code: string): string {
  return `${SOURCE_MODELES}${code}.traineddata`
}

/** Locale d'affichage des noms de langue et du tri, par langue d'interface. */
const LOCALE_INTERFACE: Record<Lang, string> = {
  fr: 'fr-CH',
  de: 'de-CH',
  it: 'it-CH',
  en: 'en',
  es: 'es',
  pt: 'pt',
  hi: 'hi',
  ar: 'ar',
  th: 'th',
  ja: 'ja',
  uk: 'uk',
  ko: 'ko',
  ru: 'ru',
  zh: 'zh-Hans',
  pl: 'pl',
  tr: 'tr',
  id: 'id',
  nl: 'nl',
  vi: 'vi',
}

const nomsParInterface = new Map<Lang, Intl.DisplayNames | null>()

function affichage(lang: Lang): Intl.DisplayNames | null {
  if (!nomsParInterface.has(lang)) {
    let noms: Intl.DisplayNames | null = null
    try {
      noms = new Intl.DisplayNames([LOCALE_INTERFACE[lang]], { type: 'language', fallback: 'none' })
    } catch {
      // Navigateur sans Intl.DisplayNames (antérieur à 2021) : repli sur le code.
    }
    nomsParInterface.set(lang, noms)
  }
  return nomsParInterface.get(lang) ?? null
}

/**
 * Nom d'une langue d'OCR dans la langue de l'interface (« Polonais »,
 * « Polnisch », « Polacco »…), majuscule initiale comme dans le reste des
 * listes du site. Repli sur le code Tesseract si le navigateur ne sait pas
 * nommer la langue.
 */
export function nomLangue(code: string, lang: Lang): string {
  // La Fraktur allemande : « Deutsch (Lateinisch - Fraktur-Variante) » selon
  // Intl, trop long pour la liste ; « Fraktur » se dit ainsi dans les sept langues.
  const fraktur = code === 'deu_latf'
  const bcp47 = fraktur ? 'de' : estLangueLocale(code) ? BCP47_LOCALES[code] : LANGUES_DISTANTES[code]?.[0]
  let nom: string | undefined
  try {
    nom = bcp47 ? affichage(lang)?.of(bcp47) : undefined
  } catch {
    nom = undefined
  }
  if (!nom) return code
  if (fraktur) nom = `${nom} (Fraktur)`
  return nom.charAt(0).toLocaleUpperCase(LOCALE_INTERFACE[lang]) + nom.slice(1)
}

export interface OptionLangue {
  value: string
  label: string
}

/**
 * Les deux groupes de la liste de choix : les sept langues incluses, puis
 * toutes les autres, chacun trié par nom dans la langue de l'interface.
 */
export function optionsLangues(lang: Lang): { locales: OptionLangue[]; distantes: OptionLangue[] } {
  const tri = new Intl.Collator(LOCALE_INTERFACE[lang]).compare
  const option = (code: string): OptionLangue => ({ value: code, label: nomLangue(code, lang) })
  const parNom = (a: OptionLangue, b: OptionLangue) => tri(a.label, b.label)
  return {
    locales: LANGUES_LOCALES.map(option).sort(parNom),
    distantes: Object.keys(LANGUES_DISTANTES).map(option).sort(parNom),
  }
}
