import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { envoyerMesures } from '../lib/mesure'

/**
 * Envoie les usages notés (lib/mesure.ts) quand on quitte une page : le
 * nettoyage de l'effet s'exécute au changement d'adresse, hors de la fenêtre
 * mesurée par le témoin réseau.
 */
export function EnvoiMesuresAuChangementDePage() {
  const { pathname } = useLocation()
  useEffect(() => envoyerMesures, [pathname])
  return null
}
