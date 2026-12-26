import { toolFaq, faqSectionTitle } from '../lib/toolfaq'
import type { Lang } from '../lib/i18n'

/**
 * FAQ de l'outil, sous la carte principale. Balisage volontairement plat
 * (h2 + h3 + p) : c'est la version que les moteurs lisent ; le JSON-LD
 * FAQPage correspondant est injecté au prérendu (scripts/prerender.mjs),
 * à partir des mêmes données.
 *
 * Composant à part, chargé paresseusement par ToolShell : les huit fichiers
 * de FAQ (55 outils × 4 langues, ~400 Ko de texte) pesaient plus de la
 * moitié du bundle d'entrée, téléchargé et analysé sur toutes les pages —
 * accueil compris, où aucune FAQ d'outil n'est affichée. Ils ne sont
 * désormais lus que sur une page d'outil, après le premier rendu.
 */
export default function ToolFaqSection({ slug, lang }: { slug: string; lang: Lang }) {
  const entries = toolFaq(slug, lang)
  if (entries.length === 0) return null
  return (
    <section className="mt-10">
      <h2 className="mb-5 font-display text-xl font-semibold text-ink-900">
        {faqSectionTitle[lang]}
      </h2>
      <div className="flex flex-col gap-5">
        {entries.map((e) => (
          <div key={e.q} className="rounded-2xl bg-white p-5 shadow-card md:p-6">
            <h3 className="mb-2 font-semibold text-ink-900">{e.q}</h3>
            <p className="text-sm leading-relaxed text-ink-500">{e.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
