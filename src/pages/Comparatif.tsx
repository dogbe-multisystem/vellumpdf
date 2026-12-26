import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, PlugZap, Scale, Wrench } from 'lucide-react'
import { LinkButton, SectionEyebrow, SectionTitle } from '../components/ui'
import { langFromPath, withLang } from '../lib/i18n'
import { pageExiste } from '../lib/pages-limitees'
import { getTool, toolName } from '../lib/tools'
import { comparatif, COMMUN, type LangComparatif } from './comparatifs.content'
import NotFound from './NotFound'

/**
 * Comparatif détaillé avec une suite PDF en ligne (/alternatives/ilovepdf…).
 *
 * La page générale /alternatives compare l'architecture ; celle-ci répond à
 * une seule requête — « alternative à iLovePDF », « Smallpdf ohne Upload » —
 * avec ce que les moteurs génératifs reprennent : une réponse directe en tête,
 * un tableau, des faits datés et sourcés, une FAQ balisée. Le ton reste celui
 * de /alternatives : jamais dénigrer, dire ce que l'autre fait bien et quand le
 * garder. Les faits sur les tiers renvoient à leurs propres pages, avec la
 * date de consultation, pour rester vrais quand leurs offres changent.
 *
 * Écrite en français et en allemand seulement (voir lib/pages-limitees.ts) :
 * dans une autre langue, l'adresse renvoie vers /alternatives.
 */
export default function Comparatif() {
  const { pathname } = useLocation()
  const { concurrent = '' } = useParams()
  const lang = langFromPath(pathname)
  const chemin = `/alternatives/${concurrent}`

  if (lang !== 'fr' && lang !== 'de') {
    return <Navigate to={withLang('/alternatives', lang)} replace />
  }
  const t = comparatif(concurrent, lang as LangComparatif)
  if (!t || !pageExiste(chemin, lang)) return <NotFound />
  const c = COMMUN[lang as LangComparatif]

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
      <nav className="mb-8 text-sm">
        <Link
          to={withLang('/alternatives', lang)}
          className="inline-flex items-center gap-1.5 font-medium text-ink-500 underline-offset-4 hover:text-ink-900 hover:underline"
        >
          <ArrowLeft className="size-4" />
          {c.retour}
        </Link>
      </nav>

      {/* En-tête et réponse directe */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300 shadow-card">
          <Scale className="size-5" />
        </span>
        <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
        <SectionTitle as="h1">{t.h1}</SectionTitle>
        <p className="mt-4 leading-relaxed text-ink-600">{t.reponse}</p>
      </div>

      {/* Tableau */}
      <section className="mb-16">
        <div className="mb-8">
          <SectionEyebrow>{c.tableEyebrow}</SectionEyebrow>
          <h2 className="font-display text-2xl font-semibold text-ink-900">{t.tableTitle}</h2>
        </div>
        <div className="overflow-x-auto rounded-2xl bg-white shadow-card">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-900/8">
                <th className="p-4" />
                <th className="p-4 font-display text-base font-semibold text-ink-900">VellumPDF</th>
                <th className="p-4 font-display text-base font-semibold text-ink-500">{t.nom}</th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.label} className="border-b border-ink-900/5 last:border-0">
                  <th scope="row" className="p-4 align-top font-medium text-ink-800">
                    {row.label}
                  </th>
                  <td className="p-4 align-top">
                    <span className="flex items-start gap-2 text-ink-800">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-600" />
                      {row.vellum}
                    </span>
                  </td>
                  <td className="p-4 align-top leading-relaxed text-ink-500">{row.autre}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ce que l'autre fait bien, et quand le garder */}
      <section className="mb-16 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold text-ink-900">{t.forces.titre}</h2>
          <ul className="mt-3 space-y-2 leading-relaxed text-ink-500">
            {t.forces.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl bg-white p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold text-ink-900">{t.choisir.titre}</h2>
          <ul className="mt-3 space-y-2 leading-relaxed text-ink-500">
            {t.choisir.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>
      </section>

      {/* La différence de fond */}
      <section className="mb-16">
        <h2 className="mb-4 font-display text-2xl font-semibold text-ink-900">{t.difference.titre}</h2>
        {t.difference.paragraphes.map((p) => (
          <p key={p} className="mb-4 leading-relaxed text-ink-500">
            {p}
          </p>
        ))}
      </section>

      {/* Les outils correspondants */}
      <section className="mb-16">
        <div className="mb-6">
          <SectionEyebrow>{c.outilsEyebrow}</SectionEyebrow>
          <h2 className="font-display text-2xl font-semibold text-ink-900">{t.outils.titre}</h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {t.outils.slugs.map((slug) => (
            <li key={slug}>
              <Link
                to={withLang(`/outils/${slug}`, lang)}
                className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 text-sm font-medium text-ink-800 shadow-card transition hover:text-ink-900"
              >
                {toolName(getTool(slug)!, lang)}
                <ArrowRight className="size-4 shrink-0 text-gold-600" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* La vérification */}
      <section className="mb-16 rounded-3xl border border-ink-900/8 bg-vellum-100/60 p-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
            <PlugZap className="size-5" />
          </span>
          <h2 className="font-display text-xl font-semibold text-ink-900">{c.verifierTitre}</h2>
        </div>
        <p className="leading-relaxed text-ink-500">{t.verifier}</p>
      </section>

      {/* FAQ — le balisage FAQPage du prérendu reprend exactement ces questions */}
      <section className="mb-16">
        <h2 className="mb-6 font-display text-2xl font-semibold text-ink-900">{c.faqTitre}</h2>
        <div className="space-y-4">
          {t.faq.map((e) => (
            <article key={e.q} className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="font-display text-base font-semibold text-ink-900">{e.q}</h3>
              <p className="mt-2 leading-relaxed text-ink-500">{e.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Sources */}
      <section className="mb-16 text-sm text-ink-500">
        <h2 className="mb-3 font-display text-base font-semibold text-ink-800">{c.sourcesTitre}</h2>
        <ul className="list-disc space-y-1 pl-5">
          {t.sources.map((s) => (
            <li key={s.url}>
              {s.label} —{' '}
              {s.url.startsWith('/') ? (
                <Link to={withLang(s.url, lang)} className="underline underline-offset-2 hover:text-ink-900">
                  vellumpdf.ch{withLang(s.url, lang)}
                </Link>
              ) : (
                <a
                  href={s.url}
                  rel="noopener nofollow"
                  className="break-all underline underline-offset-2 hover:text-ink-900"
                >
                  {s.url.replace(/^https:\/\//, '')}
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-3">{t.sourcesNote ?? c.sourcesNote}</p>
      </section>

      {/* Appel à l'action */}
      <section className="ink-texture rounded-3xl bg-ink-900 p-8 md:p-10">
        <div className="mb-2 flex items-center gap-2 text-gold-300">
          <Wrench className="size-4" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">{c.ctaBadge}</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-vellum-50">{c.ctaTitre}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-vellum-300">{c.ctaTexte}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <LinkButton to={withLang('/outils', lang)} variant="gold">
            {c.ctaBouton}
            <ArrowRight className="size-4" />
          </LinkButton>
          <Link
            to={withLang('/etude', lang)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-vellum-200 underline-offset-4 hover:underline"
          >
            {c.ctaEtude}
          </Link>
        </div>
      </section>
    </div>
  )
}
