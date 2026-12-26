import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { dict } from '../lib/dict'
import { langFromPath } from '../lib/i18n'

type ButtonVariant = 'primary' | 'gold' | 'ghost'

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-ink-900 text-vellum-50 hover:bg-ink-700 disabled:bg-ink-500/40 shadow-card',
  gold: 'bg-gold-400 text-ink-900 hover:bg-gold-300 disabled:opacity-40 shadow-card',
  ghost:
    'bg-transparent text-ink-800 border border-ink-900/15 hover:border-ink-900/40 hover:bg-vellum-100 disabled:opacity-40',
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed cursor-pointer'

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={`${buttonBase} ${buttonStyles[variant]} ${className}`}
      {...props}
    />
  )
}

export function LinkButton({
  to,
  variant = 'primary',
  className = '',
  children,
}: {
  to: string
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}) {
  return (
    <Link to={to} className={`${buttonBase} ${buttonStyles[variant]} ${className}`}>
      {children}
    </Link>
  )
}

/**
 * Badge « traitement local » affiché sur chaque outil.
 * Suit la langue de l'URL : c'est la promesse centrale du produit, elle ne
 * doit jamais rester en français sur les versions allemande et italienne.
 */
/** `label` remplace la promesse habituelle quand elle serait inexacte (transfert entre appareils). */
export function PrivacyBadge({ label }: { label?: string } = {}) {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-xs font-medium text-gold-700">
      <ShieldCheck className="size-3.5" />
      {label ?? dict[lang].common.privacyBadge}
    </span>
  )
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
      {children}
    </p>
  )
}

// `as` sert aux pages dont ce titre est le titre principal : elles passent "h1"
// pour que la page en ait un après hydratation, les autres gardent le h2.
export function SectionTitle({
  children,
  as: Tag = 'h2',
}: {
  children: ReactNode
  as?: 'h1' | 'h2'
}) {
  return (
    <Tag className="font-display text-3xl font-semibold text-ink-900 md:text-4xl">
      {children}
    </Tag>
  )
}
