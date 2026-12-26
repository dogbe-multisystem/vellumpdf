import { toolSteps } from '../lib/toolsteps'
import type { Lang } from '../lib/i18n'

/**
 * Mode d'emploi de l'outil, entre la carte et la FAQ. Balisage plat et
 * ordonné (h2 + ol > li > h3 + p) : c'est la version que les moteurs lisent,
 * et le balisage `HowTo` injecté au prérendu (scripts/prerender.mjs) reprend
 * exactement ces phrases — condition pour que le balisage soit légitime.
 *
 * Les ancres `#etape-N` servent aussi au JSON-LD : un moteur génératif qui
 * cite une étape peut pointer la ligne exacte.
 *
 * Chargé paresseusement par ToolShell, comme la FAQ : ces textes ne servent
 * sur aucune autre page que celle de l'outil.
 */
export default function ToolStepsSection({ slug, lang }: { slug: string; lang: Lang }) {
  const mode = toolSteps(slug, lang)
  if (!mode) return null
  return (
    <section className="mt-10">
      <h2 className="mb-3 font-display text-xl font-semibold text-ink-900">{mode.titre}</h2>
      <p className="mb-5 text-sm leading-relaxed text-ink-500">{mode.intro}</p>
      <ol className="flex flex-col gap-4">
        {mode.steps.map((e, i) => (
          <li
            key={e.titre}
            id={`etape-${i + 1}`}
            className="flex gap-4 rounded-2xl bg-white p-5 shadow-card md:p-6"
          >
            <span
              aria-hidden
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink-900 font-display text-sm font-semibold text-gold-300"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="mb-1 font-semibold text-ink-900">{e.titre}</h3>
              <p className="text-sm leading-relaxed text-ink-500">{e.texte}</p>
            </div>
          </li>
        ))}
      </ol>
      {mode.note ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-500">{mode.note}</p>
      ) : null}
    </section>
  )
}
