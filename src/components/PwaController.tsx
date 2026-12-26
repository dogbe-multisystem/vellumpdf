import { useEffect, useRef } from 'react'
import { cabinetReady } from '../lib/cabinet'
import { announceUpdate, updatePostponed } from '../lib/pwaUpdate'

/**
 * Enregistre le service worker hors-ligne sur le site public — pour tout le
 * monde, sans licence : c'est lui qui rend VellumPDF installable (« Installer
 * l'application » sur Chrome Android, icône plein écran) et qui tient la
 * promesse faite noir sur blanc dans nos e-mails : couper la connexion et
 * constater que tout fonctionne encore, y compris en naviguant d'un outil à
 * l'autre.
 *
 * `registerType: 'prompt'` côté vite-plugin-pwa laisse le contrôle du
 * rechargement à l'utilisateur : une conversion en cours ne doit jamais être
 * interrompue par une mise à jour silencieuse de l'app.
 */
export function PwaController() {
  const registered = useRef(false)

  useEffect(() => {
    if (registered.current) return
    registered.current = true

    // Hors du site public (cabinetReady non nul : installation réseau
    // interne, dev), le service worker ne s'enregistre que sur pwa: true
    // explicite — jamais par défaut : le bundle interne ne contient pas de
    // sw.js, et un cache applicatif servirait une version périmée après une
    // mise à jour par remplacement du dossier. Garde fermée même si
    // cabinet.json a été supprimé ou cassé (cabinet.ts résout { pwa: false }).
    cabinetReady
      .then((cabinet) => {
        if (cabinet && cabinet.pwa !== true) return
        return import('virtual:pwa-register').then(({ registerSW }) => {
          // La fonction renvoyée par registerSW active le service worker en
          // attente PUIS recharge. Un simple location.reload() ne suffit pas :
          // l'ancien service worker resterait aux commandes et resservirait
          // l'ancienne version — le « OK » semblerait ne rien faire.
          const updateSW = registerSW({
            immediate: true,
            onNeedRefresh() {
              // Un service worker attend. Pas de window.confirm : la boîte
              // native bloquait la page à CHAQUE chargement tant que la
              // version attendait, même après un refus. Le toast (UpdateToast)
              // propose « Recharger » ou « Plus tard » ; ce dernier se
              // souvient du choix jusqu'à la fermeture de l'onglet.
              if (updatePostponed()) return
              announceUpdate(() => void updateSW(true))
            },
            onOfflineReady() {
              // Rien à afficher : l'app fonctionne hors ligne dès cet instant,
              // silencieusement, comme attendu d'une PWA bien faite.
            },
          })
        })
      })
      .catch(() => {
        // Le module virtuel n'existe qu'en build (vite-plugin-pwa) : en dev
        // (devOptions.enabled: false), cet import échoue et c'est très bien —
        // aucun service worker ne doit tourner pendant le développement.
        registered.current = false
      })
  }, [])

  return null
}
