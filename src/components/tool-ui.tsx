import { Children, cloneElement, isValidElement, useContext, useId, useState } from 'react'
import type { ReactElement, ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Check, CheckCircle2, Download, Loader2, RefreshCw, Share2, ShieldCheck, TriangleAlert } from 'lucide-react'
import { Button } from './ui'
import { formatBytes } from '../lib/pdf'
import { LIEN_DON } from '../lib/commerce'
import { langFromPath, withLang } from '../lib/i18n'
import { bilanDepuisDepot, oublierDepot } from '../lib/temoin'
import { useToolUiCopy } from './tool-ui-copy'
import { OutilCourant } from './outil-courant'
import { useRamener } from '../lib/regard'
import { voisinsDe } from '../lib/voisins'
import { toolName } from '../lib/tools'
import { EVENEMENT_RELAIS, armerCapture } from '../lib/relais'

/** État de travail commun aux outils. */
export type JobState = 'idle' | 'ready' | 'working' | 'done' | 'error'

/** Bloc ramené à l'écran quand il apparaît (voir lib/regard.ts), pour les outils
 * qui dessinent eux-mêmes leur panneau de progression ou de résultat. */
export function PanneauRamene({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRamener()
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** Panneau affiché pendant le traitement. */
export function BusyPanel({ message }: { message?: string }) {
  const t = useToolUiCopy()
  const ref = useRamener()
  return (
    <div ref={ref} className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
      <Loader2 className="size-8 animate-spin text-gold-500" />
      <p className="text-sm font-medium text-ink-700">{message ?? t.working}</p>
      <p className="text-xs text-ink-500">{t.local}</p>
    </div>
  )
}

/**
 * Outils qui ne prennent pas un PDF en entrée : les proposer pour « continuer
 * avec ce document » mènerait à une zone de dépôt qui le refuserait.
 */
const SANS_ENTREE_PDF = new Set([
  'images-vers-pdf',
  'office-vers-pdf',
  'odt-vers-pdf',
  'epub-vers-pdf',
  'rtf-vers-pdf',
  'markdown-vers-pdf',
  'nettoyer-texte-ia',
  'scanner',
  'monter-un-dossier',
  'transfert-appareils',
  'creer-facture',
])

/**
 * Passe le résultat à un autre outil sans nouveau dépôt (voir lib/relais.ts).
 * `chemin` : adresse de l'outil suivant, ou `null` pour la liste des outils.
 */
export function useEnchainer(onDownload: () => void): (chemin: string | null) => void {
  const lang = langFromPath(useLocation().pathname)
  const navigate = useNavigate()
  return (chemin) => {
    const suivre = () => navigate(chemin ?? withLang('/outils', lang))
    window.addEventListener(EVENEMENT_RELAIS, suivre, { once: true })
    setTimeout(() => window.removeEventListener(EVENEMENT_RELAIS, suivre), 2000)
    armerCapture(chemin)
    onDownload()
  }
}

/**
 * « Continuer avec ce document » : le résultat passe à l'outil suivant en
 * mémoire (lib/relais.ts). Le clic arme la capture puis appelle le
 * téléchargement habituel de l'outil ; downloadBlob remet alors le fichier
 * au relais au lieu de l'enregistrer, et la navigation suit.
 */
function ContinuerAvec({ slug, onDownload }: { slug: string; onDownload: () => void }) {
  const t = useToolUiCopy()
  const lang = langFromPath(useLocation().pathname)
  const suites = voisinsDe(slug, 8)
    .filter((v) => !SANS_ENTREE_PDF.has(v.slug))
    .slice(0, 4)
  const aller = useEnchainer(onDownload)
  const bouton =
    'cursor-pointer rounded-full border border-vellum-50/20 px-4 py-2 text-sm text-vellum-50 transition hover:border-gold-300 hover:text-gold-300'
  return (
    <div className="flex flex-col items-center gap-2.5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">{t.continueWith}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {suites.map((v) => (
          <button key={v.slug} onClick={() => aller(withLang(`/outils/${v.slug}`, lang))} className={bouton}>
            {toolName(v, lang)}
          </button>
        ))}
        <button onClick={() => aller(null)} className={bouton}>
          {t.otherTool}
        </button>
      </div>
      <p className="max-w-sm text-xs leading-relaxed text-vellum-400">{t.continueNote}</p>
    </div>
  )
}

/** Panneau de succès avec bouton de téléchargement. */
export function ResultPanel({
  filename,
  size,
  onDownload,
  onReset,
  extra,
  suite,
}: {
  filename: string
  size?: number
  onDownload: () => void
  onReset: () => void
  extra?: ReactNode
  /** Proposition facultative : sous « Télécharger », pour ne pas passer avant lui. */
  suite?: ReactNode
}) {
  const t = useToolUiCopy()
  const slug = useContext(OutilCourant)
  const ref = useRamener()
  return (
    <div ref={ref} className="flex flex-col items-center gap-5 rounded-2xl bg-ink-900 px-8 py-12 text-center ink-texture">
      <CheckCircle2 className="size-10 text-gold-300" />
      <div>
        <p className="font-display text-xl font-semibold text-vellum-50">{t.ready}</p>
        <p className="mt-1 text-sm text-vellum-300">
          {filename}
          {size !== undefined && ` — ${formatBytes(size)}`}
        </p>
      </div>
      {extra}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="gold" onClick={onDownload} data-principal="">
          <Download className="size-4" />
          {t.download}
        </Button>
        <button
          onClick={() => {
            oublierDepot()
            onReset()
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-vellum-300 transition hover:text-vellum-50"
        >
          <RefreshCw className="size-4" />
          {t.restart}
        </button>
      </div>
      {suite}
      {slug && /\.pdf$/i.test(filename) && <ContinuerAvec slug={slug} onDownload={onDownload} />}
      {/* Le seul moment où demander un don ou un partage a du sens : le travail
          est fait et le fichier est prêt. Des liens, pas une fenêtre — et rien
          n'est conditionné au paiement. Le don disparaît si aucun lien n'est
          configuré. */}
      <TemoinReseau />
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-vellum-400">
        {LIEN_DON && (
          <a
            href={LIEN_DON}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-vellum-400/40 underline-offset-4 transition hover:text-gold-300"
          >
            {t.support}
          </a>
        )}
        <ShareLink />
      </div>
    </div>
  )
}

/**
 * Témoin réseau : ce que le navigateur a mesuré depuis le dépôt du fichier.
 *
 * La promesse « rien n'est envoyé » cesse ici d'être une phrase de bandeau :
 * elle devient un relevé fait par le navigateur lui-même, à chaque usage, avec
 * un lien vers la marche à suivre pour le contrôler dans l'onglet Réseau. Le
 * bilan est lu une fois, au moment où le résultat s'affiche ; sans dépôt
 * (page ouverte sans fichier), rien n'est montré.
 */
export function TemoinReseau({ tone = 'sombre' }: { tone?: 'sombre' | 'clair' }) {
  const t = useToolUiCopy()
  const lang = langFromPath(useLocation().pathname)
  const [bilan] = useState(() => bilanDepuisDepot())
  if (!bilan) return null
  // « sombre » : dans le panneau de résultat (fond encre) ; « clair » : sous un
  // rapport affiché sur le fond de la page (contrôle d'accessibilité).
  const sombre = tone === 'sombre'
  return (
    <p
      className={`flex max-w-md flex-wrap items-start justify-center gap-x-1.5 gap-y-1 text-xs leading-relaxed ${sombre ? 'text-vellum-300' : 'self-center text-ink-500'}`}
    >
      <ShieldCheck className={`mt-0.5 size-3.5 shrink-0 ${sombre ? 'text-gold-300' : 'text-gold-500'}`} aria-hidden />
      <span>
        {t.witness(bilan.octetsEnvoyes, bilan.versAutreOrigine, bilan.chargementsLocaux)}{' '}
        <Link
          to={`${withLang('/confidentialite', lang)}#verifier`}
          className={`whitespace-nowrap underline underline-offset-4 transition ${sombre ? 'decoration-vellum-400/40 hover:text-gold-300' : 'decoration-ink-900/30 hover:text-ink-900'}`}
        >
          {t.witnessCheck}
        </Link>
      </span>
      {/* Poids d'un modèle téléchargé (assistant local, langue d'OCR non
          incluse) : seul un traitement qui en télécharge un fait apparaître
          cette ligne ; les autres n'affichent rien de nouveau, puisque
          `poidsModele` reste `null` sans ce téléchargement. */}
      {bilan.poidsModele && (
        <span className="block w-full">
          {t.witnessModel(bilan.poidsModele.requetes, bilan.poidsModele.octets, bilan.poidsModele.hotes)}
        </span>
      )}
    </p>
  )
}

/**
 * « Partager cet outil » : Web Share natif (mobile, feuille de partage du
 * système) et, à défaut, copie du lien dans le presse-papiers avec une
 * confirmation brève. Le bouton de vitalité le plus honnête qui soit : il
 * n'apparaît qu'après un résultat réussi, et ne transmet que l'URL publique de
 * l'outil — jamais le fichier, jamais son nom.
 */
function ShareLink() {
  const t = useToolUiCopy()
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.href
    const data = { title: document.title, text: t.shareText, url }
    // Feuille de partage native seulement sur les appareils tactiles, où elle
    // mène droit à WhatsApp, Messages ou Mail. Sur un poste de travail, la
    // copie du lien est le geste attendu : un clic, une confirmation, collé où
    // l'on veut.
    const tactile = window.matchMedia('(pointer: coarse)').matches
    try {
      if (
        tactile &&
        typeof navigator.share === 'function' &&
        (!navigator.canShare || navigator.canShare(data))
      ) {
        await navigator.share(data)
        return
      }
    } catch (err) {
      // Feuille de partage refermée sans choisir : ce n'est pas une erreur.
      if (err instanceof DOMException && err.name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Presse-papiers indisponible (contexte non sécurisé, permission
      // refusée) : le lien reste dans la barre d'adresse, rien à casser.
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex cursor-pointer items-center gap-1.5 underline decoration-vellum-400/40 underline-offset-4 transition hover:text-gold-300"
    >
      {copied ? <Check className="size-3.5 text-gold-300" /> : <Share2 className="size-3.5" />}
      <span role="status" aria-live="polite">{copied ? t.linkCopied : t.share}</span>
    </button>
  )
}

/** Note d'erreur inline, annoncée aux lecteurs d'écran. */
export function ErrorNote({ message }: { message: string }) {
  const ref = useRamener(message)
  return (
    <div
      ref={ref}
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-800/20 bg-red-50 px-4 py-3 text-sm text-red-900"
    >
      <TriangleAlert className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </div>
  )
}

/**
 * Ligne d'option : libellé à gauche, contrôle à droite.
 *
 * Quand la ligne contient un seul contrôle connu, le libellé lui est associé
 * pour les lecteurs d'écran : `htmlFor`/`id` pour les champs natifs
 * (TextField, NumberField, SelectField, input/select/textarea bruts),
 * `aria-labelledby` pour le groupe SegmentedControl. Les identifiants d'un
 * enfant qui en possède déjà sont respectés.
 */
export function OptionRow({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  const id = useId()
  const labelId = `${id}-label`
  const hintId = `${id}-hint`

  let control: ReactNode = children
  let htmlFor: string | undefined

  const only =
    Children.count(children) === 1 && isValidElement(children) ? children : null
  if (only) {
    const props = only.props as { id?: string; 'aria-describedby'?: string }
    const describedBy = hint ? (props['aria-describedby'] ?? hintId) : props['aria-describedby']
    const isNativeField =
      typeof only.type === 'string'
        ? only.type === 'input' || only.type === 'select' || only.type === 'textarea'
        : only.type === TextField || only.type === NumberField || only.type === SelectField

    if (isNativeField) {
      htmlFor = props.id ?? `${id}-control`
      control = cloneElement(only as ReactElement<Record<string, unknown>>, {
        id: htmlFor,
        'aria-describedby': describedBy,
      })
    } else if (only.type === SegmentedControl) {
      control = cloneElement(only as ReactElement<Record<string, unknown>>, {
        'aria-labelledby': labelId,
        'aria-describedby': describedBy,
      })
    }
  }

  return (
    <div className="flex flex-col gap-2 border-b border-ink-900/8 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {htmlFor ? (
          <label
            htmlFor={htmlFor}
            id={labelId}
            className="block text-sm font-semibold text-ink-900"
          >
            {label}
          </label>
        ) : (
          <p id={labelId} className="text-sm font-semibold text-ink-900">
            {label}
          </p>
        )}
        {hint && (
          <p id={hintId} className="mt-0.5 text-xs text-ink-500">
            {hint}
          </p>
        )}
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  )
}

const fieldClass =
  'rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30'

// `className` est passé après les autres props : placé avant, celui de
// l'appelant (une simple largeur, « w-64 ») remplaçait tout le style du champ.
export function TextField(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input type="text" {...props} className={`${fieldClass} ${props.className ?? ''}`} />
}

export function NumberField(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input type="number" {...props} className={`${fieldClass} w-24 ${props.className ?? ''}`} />
  )
}

export function SelectField({
  options = [],
  groups,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  options?: { value: string; label: string }[]
  /**
   * Groupes d'options (`<optgroup>`), placés après `options` : une longue
   * liste (les langues de l'OCR) se lit mieux en sections nommées.
   */
  groups?: { label: string; options: { value: string; label: string }[] }[]
}) {
  return (
    <select {...props} className={`${fieldClass} ${props.className ?? ''}`}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
      {groups?.map((g) => (
        <optgroup key={g.label} label={g.label}>
          {g.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  )
}

/**
 * Groupe de boutons segmentés (choix exclusif). L'état actif est exposé aux
 * lecteurs d'écran via `aria-pressed` ; le conteneur forme un groupe nommable
 * par `aria-labelledby` (injecté par OptionRow).
 */
export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  id,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
  id?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
}) {
  return (
    <div
      role="group"
      id={id}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
      className="inline-flex rounded-full border border-ink-900/15 bg-white p-1"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
            value === o.value
              ? 'bg-ink-900 text-vellum-50'
              : 'text-ink-500 hover:text-ink-900'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
