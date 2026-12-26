/**
 * Toast « nouvelle version disponible ».
 *
 * Remplace la confirmation native `window.confirm`, qui bloquait la page à
 * chaque chargement tant qu'une version attendait — y compris après un refus.
 * Ici : un encart à la charte, non bloquant, avec deux issues explicites.
 * « Recharger » active le service worker en attente puis recharge ;
 * « Plus tard » fait taire l'encart jusqu'à la fermeture de l'onglet.
 *
 * Il vit en bas de l'écran (coin gauche sur grand écran, l'encart de soutien
 * SupportNudge gardant le droit). Sur mobile les deux partageraient la même
 * zone : dès qu'un téléchargement part — l'utilisateur travaille, l'encart de
 * soutien peut apparaître — le toast se retire de lui-même, fidèle à sa
 * promesse de ne jamais gêner un traitement en cours.
 */
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'
import { RefreshCw } from 'lucide-react'
import { dict } from '../lib/dict'
import { langFromPath } from '../lib/i18n'
import { getUpdateState, postponeUpdate, subscribeUpdate } from '../lib/pwaUpdate'

const NONE = { pending: false, apply: null } as const

export function UpdateToast() {
  const update = useSyncExternalStore(subscribeUpdate, getUpdateState, () => NONE)
  const [entered, setEntered] = useState(false)
  const [applying, setApplying] = useState(false)

  const lang = langFromPath(useLocation().pathname)
  const copy = dict[lang].pwaUpdate

  useEffect(() => {
    if (!update.pending) {
      setEntered(false)
      return
    }
    const t = setTimeout(() => setEntered(true), 20)
    // Un fichier vient d'être produit : on s'efface pour la session.
    window.addEventListener('vellum:download', postponeUpdate)
    return () => {
      clearTimeout(t)
      window.removeEventListener('vellum:download', postponeUpdate)
    }
  }, [update.pending])

  if (!update.pending || !update.apply) return null

  const apply = update.apply
  const reload = () => {
    setApplying(true)
    apply()
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-4 bottom-4 z-50 flex justify-center transition-all duration-300 ease-out md:inset-x-auto md:bottom-6 md:left-6 md:justify-start ${
        entered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <div className="ink-texture w-full max-w-sm rounded-2xl border border-gold-400/40 bg-ink-800 p-4 shadow-card-hover ring-1 ring-vellum-50/10">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-vellum-50/10 text-gold-300">
            <RefreshCw className={`size-4 ${applying ? 'animate-spin' : ''}`} />
          </span>
          <div className="min-w-0">
            <p className="font-display text-base font-semibold text-vellum-50">{copy.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-vellum-300">{copy.body}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-4 pl-11">
          <button
            type="button"
            onClick={reload}
            disabled={applying}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-gold-400 px-4 py-2 text-xs font-semibold text-ink-900 transition hover:bg-gold-300 disabled:cursor-wait disabled:opacity-70"
          >
            {applying ? copy.reloading : copy.reload}
          </button>
          <button
            type="button"
            onClick={postponeUpdate}
            disabled={applying}
            className="cursor-pointer text-xs font-medium text-vellum-400 underline decoration-vellum-400/40 underline-offset-2 transition hover:text-vellum-100 disabled:opacity-50"
          >
            {copy.later}
          </button>
        </div>
      </div>
    </div>
  )
}
