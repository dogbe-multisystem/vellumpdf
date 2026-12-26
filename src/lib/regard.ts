import { useEffect, useRef, type RefObject } from 'react'

/**
 * Ramener à l'écran ce que l'outil vient d'afficher.
 *
 * Le bouton d'action est au bas des réglages, souvent un à deux écrans sous la
 * zone de dépôt. Au clic, réglages et aperçus disparaissent d'un coup : la page
 * raccourcit, le panneau « fichier prêt » se retrouve PLUS HAUT que ce que la
 * personne regarde, et elle tombe au milieu du mode d'emploi. Mesuré le
 * 16.12.2026 sur 18 outils au format téléphone et 13 sur écran d'ordinateur :
 * « Télécharger » était hors de vue dans la plupart, jusqu'à 1100 px au-dessus.
 */

/** Bas de l'en-tête collant, marge comprise. */
const HAUT = 88

/** Rien au chargement de la page : seulement en réponse à un geste. */
const aAgi = () => navigator.userActivation?.hasBeenActive ?? true

/** Fait défiler jusqu'à `el` s'il (ou son bouton principal) est hors de vue. */
export function ramener(el: HTMLElement): void {
  if (!aAgi()) return
  const repere = el.querySelector<HTMLElement>('[data-principal]') ?? el
  const horsDeVue = (r: DOMRect) => r.top < HAUT - 24 || r.bottom > window.innerHeight
  const bloc = el.getBoundingClientRect()
  if (bloc.top >= HAUT - 24 && !horsDeVue(repere.getBoundingClientRect())) return
  el.style.scrollMarginTop = `${HAUT}px`
  // Sans animation : un défilement doux serait interrompu par le panneau
  // suivant (traitement en cours, puis résultat).
  el.scrollIntoView({ block: 'start', behavior: 'instant' })
  // Panneau plus haut que l'écran : le bouton passe avant le titre.
  if (repere !== el && horsDeVue(repere.getBoundingClientRect())) {
    repere.scrollIntoView({ block: 'center', behavior: 'instant' })
  }
}

/** À poser sur un panneau : ramené à l'écran à son apparition, et si `cle` change. */
export function useRamener<T extends HTMLElement = HTMLDivElement>(cle?: unknown): RefObject<T | null> {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (ref.current) ramener(ref.current)
  }, [cle])
  return ref
}

/**
 * Filet pour les outils qui dessinent leurs propres panneaux : quand la carte
 * de l'outil raccourcit au point de sortir par le haut de l'écran, on y
 * revient. Une carte qui grandit, ou encore visible, n'est jamais touchée.
 */
export function useCarteVisible(): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    let hauteur = el.offsetHeight
    const ro = new ResizeObserver(() => {
      const avant = hauteur
      hauteur = el.offsetHeight
      if (hauteur < avant - 80 && el.getBoundingClientRect().bottom < HAUT + 120 && aAgi()) {
        el.style.scrollMarginTop = `${HAUT}px`
        el.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return ref
}
