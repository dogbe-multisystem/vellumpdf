/**
 * État partagé « une nouvelle version attend » entre le contrôleur PWA (qui
 * détecte le service worker en attente) et le toast qui le propose à
 * l'utilisateur. Minuscule store à abonnement, lu par useSyncExternalStore :
 * pas de contexte React, pas de dépendance — le contrôleur ne rend rien.
 */

const SESSION_KEY = 'vellum:update-later'

interface UpdateState {
  /** Une version est prête ; `apply` active le service worker puis recharge. */
  pending: boolean
  apply: (() => void) | null
}

let state: UpdateState = { pending: false, apply: null }
const listeners = new Set<() => void>()

function emit() {
  for (const l of listeners) l()
}

export function subscribeUpdate(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getUpdateState(): UpdateState {
  return state
}

/** Appelé par le contrôleur PWA quand un service worker attend. */
export function announceUpdate(apply: () => void) {
  state = { pending: true, apply }
  emit()
}

/**
 * « Plus tard » : on se tait jusqu'à la fermeture de l'onglet. Le service
 * worker reste en attente et s'appliquera de lui-même à la prochaine
 * ouverture, ou plus tôt si l'utilisateur recharge de son propre chef.
 */
export function postponeUpdate() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Stockage indisponible : le toast reviendra à la prochaine navigation
    // complète, ce qui reste supportable pour un évènement rare.
  }
  state = { pending: false, apply: null }
  emit()
}

export function updatePostponed(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}
