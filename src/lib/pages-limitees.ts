/**
 * Pages qui n'existent que dans certaines langues.
 *
 * Jusqu'au 06.10.2026, toute page du site existait dans les dix-neuf langues,
 * et le prérendu, le plan du site et le sélecteur de langue le supposaient :
 * chacun pointait vers les dix-neuf versions de chaque page. Les comparatifs
 * détaillés (/alternatives/ilovepdf…) ne sont écrits qu'en français et en
 * allemand — les deux langues où VellumPDF est mesuré dans les réponses des
 * IA. Annoncer en hreflang une version italienne qui n'existe pas enverrait
 * les moteurs vers une page absente.
 *
 * Ce module reste minuscule à dessein : le sélecteur de langue (Layout) le
 * charge sur toutes les pages, alors que seo.ts n'est chargé qu'à la demande.
 */
import type { Lang } from './i18n.ts'

/** Chemin canonique français -> langues dans lesquelles la page existe. */
export const PAGES_LIMITEES: Record<string, Lang[]> = {
  '/alternatives/ilovepdf': ['fr', 'de'],
  '/alternatives/smallpdf': ['fr', 'de'],
  '/alternatives/pdf24': ['fr', 'de'],
  '/alternatives/adobe-acrobat': ['fr', 'de'],
  '/alternatives/pdf-de': ['fr', 'de'],
}

/** La page (chemin canonique français) existe-t-elle dans cette langue ? */
export function pageExiste(chemin: string, lang: Lang): boolean {
  const langues = PAGES_LIMITEES[chemin]
  return !langues || langues.includes(lang)
}

/**
 * Le chemin à proposer pour cette langue : la page elle-même si elle existe,
 * sinon la page parente la plus proche qui existe (/alternatives pour un
 * comparatif absent en italien).
 */
export function cheminPourLangue(chemin: string, lang: Lang): string {
  let courant = chemin
  while (!pageExiste(courant, lang) && courant.includes('/')) {
    courant = courant.slice(0, courant.lastIndexOf('/'))
  }
  return courant || '/'
}
