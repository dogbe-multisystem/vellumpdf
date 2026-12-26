/**
 * Encart de soutien après téléchargement.
 *
 * S'affiche à CHAQUE outil qui déclenche `downloadBlob` (voir lib/pdf.ts, qui
 * émet l'évènement DOM `vellum:download`) — jamais en modale, jamais en
 * overlay bloquant : un simple toast ancré en bas de page, qui disparaît
 * seul. Le don est la source de financement primaire du site gratuit, mais
 * l'encart ne doit jamais donner l'impression d'interrompre le travail en
 * cours.
 *
 * Cadence anti-lassitude entièrement en localStorage/sessionStorage — voir
 * les constantes ci-dessous pour les règles exactes. Aucun compte, aucun
 * envoi réseau : tout reste sur l'appareil, comme le reste du site.
 */
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { EMAIL_CONTACT, LIEN_DON } from '../lib/commerce'
import { dict } from '../lib/dict'
import { langFromPath } from '../lib/i18n'
import { usePremiumStatus } from '../lib/premium'

const STORAGE_KEY = 'vellum:support-nudge'
const SESSION_KEY = 'vellum:support-nudge-session'

/** Disparition automatique, en l'absence d'action de l'utilisateur. */
const AUTO_DISMISS_MS = 12_000
/** Durée de l'animation de sortie avant démontage. */
const EXIT_ANIMATION_MS = 200
/** Téléchargements minimum entre deux affichages (hors tout premier de session). */
const MIN_DOWNLOADS_BETWEEN_SHOWS = 3
/** Plafond quotidien, tous affichages confondus. */
const MAX_SHOWS_PER_DAY = 2
/** Silence après un clic sur « Soutenir ». */
const SILENCE_AFTER_SUPPORT_DAYS = 30

interface NudgeState {
  /** Total de téléchargements observés (comptés même sans affichage). */
  totalDownloads: number
  /** Valeur de `totalDownloads` au dernier affichage. */
  downloadsAtLastShow: number
  /** Date (YYYY-MM-DD locale) du dernier affichage, pour le plafond quotidien. */
  lastShownDate: string
  /** Nombre d'affichages déjà faits à `lastShownDate`. */
  showsToday: number
  /** Horodatage jusqu'auquel se taire après un don, ou null. */
  silenceUntil: number | null
}

function todayKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function defaultState(): NudgeState {
  return {
    totalDownloads: 0,
    downloadsAtLastShow: 0,
    lastShownDate: '',
    showsToday: 0,
    silenceUntil: null,
  }
}

function readState(): NudgeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    return { ...defaultState(), ...JSON.parse(raw) }
  } catch {
    // Stockage indisponible (navigation privée stricte, etc.) : on repart
    // d'un état neutre plutôt que de bloquer l'affichage.
    return defaultState()
  }
}

function writeState(state: NudgeState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Rien à faire : la cadence ne persistera simplement pas d'un
    // téléchargement à l'autre dans cette session.
  }
}

function sessionAlreadyShown(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markSessionShown(): void {
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Ignoré : au pire, l'encart pourra réapparaître comme un « premier de
    // session » à la prochaine ouverture d'onglet.
  }
}

export function SupportNudge() {
  const [visible, setVisible] = useState(false)
  const [entered, setEntered] = useState(false)
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const enterTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const premium = usePremiumStatus()
  const premiumActiveRef = useRef(false)
  useEffect(() => {
    premiumActiveRef.current = premium.state === 'active'
  }, [premium.state])

  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const copy = dict[lang].supportNudge

  const clearTimers = () => {
    if (dismissTimer.current) clearTimeout(dismissTimer.current)
    if (enterTimer.current) clearTimeout(enterTimer.current)
    if (exitTimer.current) clearTimeout(exitTimer.current)
  }

  const close = () => {
    clearTimers()
    setEntered(false)
    exitTimer.current = setTimeout(() => setVisible(false), EXIT_ANIMATION_MS)
  }

  const handleSupportClick = () => {
    const state = readState()
    state.silenceUntil = Date.now() + SILENCE_AFTER_SUPPORT_DAYS * 24 * 60 * 60 * 1000
    writeState(state)
    close()
  }

  // Un seul écouteur pour toute la durée de vie du composant : Layout ne le
  // monte qu'une fois, donc pas besoin de le recréer par navigation.
  useEffect(() => {
    // Pas de lien de don configuré : rien à proposer, on ne suit même pas
    // les téléchargements pour cet encart.
    if (!LIEN_DON) return

    function onDownload() {
      const state = readState()
      state.totalDownloads += 1

      if (premiumActiveRef.current) {
        // Licence Cabinet active : ils financent déjà VellumPDF autrement.
        writeState(state)
        return
      }

      const day = todayKey()
      if (state.lastShownDate !== day) {
        state.showsToday = 0
      }

      const silenced = state.silenceUntil != null && Date.now() < state.silenceUntil
      const capReached = state.showsToday >= MAX_SHOWS_PER_DAY

      if (silenced || capReached) {
        writeState(state)
        return
      }

      const firstOfSession = !sessionAlreadyShown()
      const enoughSinceLastShow =
        state.totalDownloads - state.downloadsAtLastShow >= MIN_DOWNLOADS_BETWEEN_SHOWS

      if (!firstOfSession && !enoughSinceLastShow) {
        writeState(state)
        return
      }

      state.downloadsAtLastShow = state.totalDownloads
      state.lastShownDate = day
      state.showsToday += 1
      writeState(state)
      markSessionShown()

      clearTimers()
      setVisible(true)
      setEntered(false)
      enterTimer.current = setTimeout(() => setEntered(true), 20)
      dismissTimer.current = setTimeout(close, AUTO_DISMISS_MS)
    }

    window.addEventListener('vellum:download', onDownload)
    return () => {
      window.removeEventListener('vellum:download', onDownload)
      clearTimers()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!visible) return
    function onKeydown(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeydown)
    return () => window.removeEventListener('keydown', onKeydown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  if (!visible || !LIEN_DON) return null

  const feedbackHref = `mailto:${EMAIL_CONTACT}?subject=${encodeURIComponent(copy.feedbackSubject)}`

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-4 bottom-4 z-50 flex justify-center transition-all duration-300 ease-out md:inset-x-auto md:right-6 md:justify-end ${
        entered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <div className="ink-texture w-full max-w-sm rounded-2xl border border-gold-400/30 bg-ink-900 p-4 shadow-card-hover">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-base font-semibold text-vellum-50">{copy.title}</p>
          <button
            type="button"
            onClick={close}
            aria-label={copy.close}
            className="-mr-1 -mt-1 cursor-pointer rounded-full p-1.5 text-vellum-400 transition hover:bg-vellum-50/10 hover:text-vellum-50"
          >
            <X className="size-4" />
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-vellum-300">{copy.body}</p>
        <div className="mt-3 flex items-center gap-4">
          <a
            href={LIEN_DON}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSupportClick}
            className="inline-flex items-center justify-center rounded-full bg-gold-400 px-4 py-2 text-xs font-semibold text-ink-900 transition hover:bg-gold-300"
          >
            {copy.cta}
          </a>
          <a
            href={feedbackHref}
            className="text-xs font-medium text-vellum-400 underline decoration-vellum-400/40 underline-offset-2 transition hover:text-vellum-100"
          >
            {copy.feedback}
          </a>
        </div>
      </div>
    </div>
  )
}
