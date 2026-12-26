import type { Lang } from './i18n'

/**
 * Mode d'emploi d'un outil : le texte que la page affiche sous la carte, et
 * la source du balisage `HowTo` injecté au prérendu.
 *
 * Deux raisons d'exister, dans cet ordre :
 *
 * 1. **Du contenu propre à chaque page.** Une page d'outil ne portait que son
 *    accroche, son résumé et sa FAQ — environ 400 mots, le reste de la page
 *    étant le pied de page commun aux 324 adresses. Google en a laissé 36 en
 *    « explorée, actuellement non indexée », ce qui est son verdict habituel
 *    sur une page jugée trop proche de ses voisines.
 * 2. **Les requêtes en « comment ».** Nos seules impressions réelles sont
 *    « comment caviarder un pdf », « comment caviarder un document » : des
 *    questions de procédure auxquelles aucune de nos pages ne répondait par
 *    une procédure.
 *
 * Le balisage `HowTo` ne produit plus de résultat enrichi sur Google, retiré
 * en 2023. Il reste lu par les moteurs génératifs et par Bing, et il ne coûte
 * rien puisqu'il reprend mot pour mot le texte affiché. C'est le texte visible
 * qui fait le travail, pas le balisage.
 *
 * Règle de rédaction, sans exception : **on ne décrit que ce que le code
 * fait**. Chaque étape est écrite après lecture du composant de l'outil.
 */
export interface ToolStep {
  /** Titre de l'étape, à l'impératif : « Déposez le PDF à caviarder ». */
  titre: string
  /** Une à trois phrases : ce que la personne fait, ce que VellumPDF fait. */
  texte: string
}

export interface ToolHowTo {
  /**
   * Titre de section (h2), qui reprend la requête telle qu'elle est tapée :
   * « Comment caviarder un PDF, étape par étape ». C'est lui qui travaille.
   */
  titre: string
  /** Une ou deux phrases avant la liste : le contexte, jamais une promesse. */
  intro: string
  /** Trois à six étapes. Moins de trois n'est pas une procédure. */
  steps: ToolStep[]
  /** Limite ou mise en garde honnête, affichée sous la liste. Facultatif. */
  note?: string
}

/** Clé = slug de l'outil, comme dans `tools.ts`. */
export type StepsParOutil = Record<string, Partial<Record<Lang, ToolHowTo>>>
