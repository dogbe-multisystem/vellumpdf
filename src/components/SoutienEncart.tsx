/**
 * Encart d'appel au don, en pleine largeur.
 *
 * Distinct du toast SupportNudge, qui arrive après un téléchargement et
 * disparaît seul : celui-ci est une section de page, lisible à froid, qui
 * explique pourquoi un site sans compte ni publicité a quand même une
 * facture. Il est monté sur l'accueil et sur l'index des outils, jamais dans
 * un outil — on n'interrompt pas un travail en cours pour parler d'argent.
 *
 * Comme partout ailleurs, un lien de don vide fait disparaître l'encart
 * entier plutôt que d'afficher un bouton mort (voir lib/commerce.ts).
 */
import { useLocation } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { LIEN_DON } from '../lib/commerce'
import { dict } from '../lib/dict'
import { langFromPath } from '../lib/i18n'

export function SoutienEncart() {
  const { pathname } = useLocation()
  const copy = dict[langFromPath(pathname)].soutienEncart

  if (!LIEN_DON) return null

  return (
    <section className="border-y border-ink-900/8 bg-vellum-100/60">
      <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-20">
        <div className="rounded-3xl bg-white p-8 shadow-card md:p-10">
          <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300">
            <Heart className="size-5" />
          </span>
          <h2 className="font-display text-2xl font-semibold leading-snug text-ink-900 md:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-4 leading-relaxed text-ink-500">{copy.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={LIEN_DON}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-900 shadow-card transition-all duration-200 hover:bg-gold-300"
            >
              {copy.cta}
            </a>
            <p className="max-w-sm text-xs leading-relaxed text-ink-500">{copy.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
