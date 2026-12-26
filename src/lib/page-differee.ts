import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/**
 * Remplace `lazy` pour tout ce qui figure dans le HTML prérendu.
 *
 * Avec `lazy` seul, un script différé qui ne charge pas (réseau coupé, ancien
 * script disparu après une mise en ligne, robot qui n'a pas tout téléchargé)
 * remplaçait la page complète par « Une erreur est survenue ». Google lisait
 * alors une page vide et la classait « Soft 404 » (constaté le 15.12.2026,
 * reproduit et corrigé le 16.12.2026).
 *
 * Ici : on réessaie, puis, si la page est celle du premier chargement, on
 * laisse le HTML prérendu à l'écran. Une promesse qui reste en attente pendant
 * l'hydratation dit exactement cela à React : ne touche pas à ce bloc.
 */
const ATTENTES_MS = [1000, 4000]

const cheminInitial = typeof window === 'undefined' ? null : window.location.pathname

type Module<C> = { default: C }

export async function chargerAvecReprise<M>(
  charger: () => Promise<M>,
  surPagePrerendue: () => boolean,
  attentes: readonly number[] = ATTENTES_MS,
): Promise<M> {
  for (const attente of attentes) {
    try {
      // eslint-disable-next-line no-await-in-loop
      return await charger()
    } catch {
      // eslint-disable-next-line no-await-in-loop
      await new Promise((suite) => setTimeout(suite, attente))
    }
  }
  try {
    return await charger()
  } catch (erreur) {
    if (!surPagePrerendue()) throw erreur
    rechargerAuPremierGeste()
    return new Promise<M>(() => {})
  }
}

let gesteAttendu = false

/**
 * La page se lit, mais l'outil est inerte : dès que la personne agit dans le
 * contenu, on recharge. Jamais de rechargement spontané, qui tournerait en
 * boucle chez un robot. Les liens du HTML prérendu marchent sans script.
 */
function rechargerAuPremierGeste(): void {
  if (gesteAttendu) return
  gesteAttendu = true
  const agir = (evenement: Event) => {
    const cible = evenement.target
    if (!(cible instanceof Element) || !cible.closest('main') || cible.closest('a')) return
    window.location.reload()
  }
  for (const type of ['pointerdown', 'keydown', 'dragenter']) {
    document.addEventListener(type, agir, { capture: true })
  }
}

const surPagePrerendue = () =>
  cheminInitial !== null && window.location.pathname === cheminInitial

export function pageDifferee<C extends ComponentType<any>>(
  charger: () => Promise<Module<C>>,
): LazyExoticComponent<C> {
  return lazy(() =>
    typeof window === 'undefined' ? charger() : chargerAvecReprise(charger, surPagePrerendue),
  )
}

/** Même chose pour un bloc secondaire : introuvable, il s'efface sans emporter la page. */
export function blocDiffere<P>(
  charger: () => Promise<Module<ComponentType<P>>>,
): LazyExoticComponent<ComponentType<P>> {
  return lazy(() =>
    typeof window === 'undefined'
      ? charger()
      : chargerAvecReprise(charger, surPagePrerendue).catch(() => ({ default: () => null })),
  )
}
