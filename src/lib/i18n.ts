/**
 * Socle multilingue.
 *
 * VellumPDF couvre la Suisse romande, alémanique et italienne, plus une version
 * anglaise pour l'international. Le préfixe distingue la langue ET les slugs
 * sont traduits (table dans `./slugs.ts`, corrigé le 10.09.2026 — auparavant
 * l'allemand, l'italien et l'anglais étaient servis sous des adresses
 * françaises).
 *
 *   /outils/fusionner            -> français (par défaut, sans préfixe)
 *   /de/werkzeuge/pdf-zusammenfuegen -> allemand
 *   /it/strumenti/unire-pdf      -> italien
 *   /en/tools/merge-pdf          -> anglais
 *
 * Le chemin français reste la représentation canonique interne : le reste du
 * code écrit toujours `withLang('/outils/fusionner', lang)`.
 */
import { segmentDepuis, segmentVers } from './slugs.ts'

export type Lang = 'fr' | 'de' | 'it' | 'en' | 'es' | 'pt' | 'vi' | 'nl' | 'id' | 'tr' | 'pl' | 'zh' | 'ru' | 'ko' | 'uk' | 'ja' | 'th' | 'ar' | 'hi'

export interface LangDef {
  code: Lang
  label: string
  htmlLang: string
}

export const LANGS: LangDef[] = [
  { code: 'fr', label: 'Français', htmlLang: 'fr-CH' },
  { code: 'de', label: 'Deutsch', htmlLang: 'de-CH' },
  { code: 'it', label: 'Italiano', htmlLang: 'it-CH' },
  // L'anglais vise l'international, pas la Suisse : `en` sans région, sinon
  // Google réserverait la page aux anglophones vivant en Suisse.
  { code: 'en', label: 'English', htmlLang: 'en' },
  // L'espagnol vise l'Espagne et l'Amérique latine : `es` sans région.
  { code: 'es', label: 'Español', htmlLang: 'es' },
  // Le portugais vise le Brésil, le Portugal et la communauté lusophone de
  // Suisse : `pt` sans région.
  { code: 'pt', label: 'Português', htmlLang: 'pt' },
  // Le vietnamien vise la communauté vietnamienne et la diaspora : `vi` sans
  // région.
  { code: 'vi', label: 'Tiếng Việt', htmlLang: 'vi' },
  // Le néerlandais vise les Pays-Bas, et reste compréhensible en Flandre :
  // `nl` sans région.
  { code: 'nl', label: 'Nederlands', htmlLang: 'nl' },
  // L'indonésien vise l'Indonésie : `id` sans région.
  { code: 'id', label: 'Bahasa Indonesia', htmlLang: 'id' },
  // Le turc vise la Turquie, sans distinction régionale : `tr` seul.
  { code: 'tr', label: 'Türkçe', htmlLang: 'tr' },
  { code: 'pl', label: 'Polski', htmlLang: 'pl' },
  // Le chinois simplifié vise la Chine continentale et la diaspora : `zh-Hans`
  // (écriture simplifiée) sans région.
  { code: 'zh', label: '简体中文', htmlLang: 'zh-Hans' },
  // Le russe vise les russophones de Suisse et d'ailleurs : `ru` sans région.
  { code: 'ru', label: 'Русский', htmlLang: 'ru' },
  // Le coréen vise la Corée du Sud : `ko` sans région.
  { code: 'ko', label: '한국어', htmlLang: 'ko' },
  // L'ukrainien vise l'Ukraine et la diaspora ukrainienne de Suisse : `uk` sans
  // région.
  { code: 'uk', label: 'Українська', htmlLang: 'uk' },
  // Le japonais vise le Japon : `ja` sans région.
  { code: 'ja', label: '日本語', htmlLang: 'ja' },
  // Le thaï vise la Thaïlande : `th` sans région.
  { code: 'th', label: 'ไทย', htmlLang: 'th' },
  // L'arabe standard moderne vise le monde arabophone, du Maroc au Golfe :
  // `ar` sans région. L'interface passe de droite à gauche (dir="rtl").
  { code: 'ar', label: 'العربية', htmlLang: 'ar' },
  // Le hindi vise l'Inde et la diaspora hindiphone : `hi` sans région.
  { code: 'hi', label: 'हिन्दी', htmlLang: 'hi' },
]

/** Langues écrites de droite à gauche : `dir="rtl"` sur `<html>` (prérendu et Seo.tsx). */
const LANGUES_RTL: readonly string[] = ['ar']
export function estRtl(lang: string): boolean {
  return LANGUES_RTL.includes(lang)
}

/** Langue servie sans préfixe d'URL. */
export const DEFAULT_LANG: Lang = 'fr'

/** Langues effectivement préfixées dans l'URL (toutes sauf celle par défaut). */
const PREFIXED = LANGS.filter((l) => l.code !== DEFAULT_LANG).map((l) => l.code)

/** Déduit la langue depuis le chemin : /de/... -> de, /en/... -> en, sinon fr. */
export function langFromPath(pathname: string): Lang {
  for (const code of PREFIXED) {
    if (pathname === `/${code}` || pathname.startsWith(`/${code}/`)) return code
  }
  return DEFAULT_LANG
}

/**
 * Retire le préfixe de langue ET retraduit les segments vers le français, pour
 * renvoyer le chemin canonique (toujours préfixé d'une barre oblique ; '/' pour
 * l'accueil). C'est ce chemin que manipule le reste de l'application, quelle
 * que soit la langue affichée — le sélecteur de langue en dépend directement.
 */
export function stripLang(pathname: string): string {
  const lang = langFromPath(pathname)
  let rest = lang === DEFAULT_LANG ? pathname : pathname.slice(`/${lang}`.length)

  if (lang !== DEFAULT_LANG && rest !== '') {
    rest = traduireChemin(rest, (segment) => segmentDepuis(segment, lang))
  }

  return rest === '' ? '/' : rest
}

/**
 * Applique `traduire` à chaque segment non vide d'un chemin, en conservant la
 * barre oblique de tête et une éventuelle barre finale.
 */
function traduireChemin(path: string, traduire: (segment: string) => string): string {
  return path
    .split('/')
    .map((segment) => (segment === '' ? segment : traduire(segment)))
    .join('/')
}

/**
 * Ajoute le préfixe de langue à un chemin canonique français et traduit ses
 * segments.
 * withLang('/outils', 'de') -> '/de/werkzeuge' ; withLang('/', 'de') -> '/de'.
 */
export function withLang(path: string, lang: Lang): string {
  const canonical = stripLang(path)
  const normalized = canonical.startsWith('/') ? canonical : `/${canonical}`
  const withoutRoot = normalized === '/' ? '' : normalized

  if (lang === DEFAULT_LANG) return withoutRoot === '' ? '/' : withoutRoot

  const traduit = traduireChemin(withoutRoot, (segment) => segmentVers(segment, lang))
  return `/${lang}${traduit}`
}
