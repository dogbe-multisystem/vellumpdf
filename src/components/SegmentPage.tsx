import { Link } from 'react-router-dom'
import { ArrowRight, ShieldOff, type LucideIcon } from 'lucide-react'
import { LinkButton, SectionEyebrow, SectionTitle } from './ui'
import { EnBref } from './EnBref'
import { withLang, type Lang } from '../lib/i18n'
import { getTool, toolName } from '../lib/tools'

/**
 * Gabarit des pages de segment (/etudiants, /ecoles).
 *
 * Les quatre pages métier dupliquent chacune leur mise en page ; on ne
 * recommence pas ici. Les deux nouvelles pages partagent la même structure —
 * un constat en trois temps, ce que change le traitement local, six gestes qui
 * renvoient vers les outils, une réserve honnête, un appel à l'action — et ne
 * se distinguent que par leur contenu, traduit dans les quatre langues.
 */

export interface Bloc {
  title: string
  body: string
}

export interface SegmentContent {
  eyebrow: string
  title: string
  intro: string
  momentsEyebrow: string
  momentsTitle: string
  /** Trois situations concrètes vécues par le lecteur. */
  moments: Bloc[]
  change: { heading: string; body: string }
  gestesEyebrow: string
  gestesTitle: string
  /** Six gestes, alignés sur `gestesMeta` fourni par la page. */
  gestes: Bloc[]
  notDo: { heading: string; body: string }
  final: {
    badge: string
    title: string
    body: string
    ctaPrimary: string
    ctaSecondary: string
  }
  mesh: { pre: string; privacyLabel: string; mid: string; otherLabel: string }
}

export interface SegmentPageProps {
  t: SegmentContent
  lang: Lang
  /** Icône de l'en-tête et icônes des trois moments. */
  headerIcon: LucideIcon
  momentIcons: LucideIcon[]
  /** Outils mis en avant : un slug et une icône par geste. */
  gestesMeta: { slug: string; icon: LucideIcon }[]
  changeIcon: LucideIcon
  finalIcon: LucideIcon
  /** Destinations des deux boutons du bloc final, en chemin canonique français. */
  ctaPrimaryTo: string
  ctaSecondaryTo: string
  ctaSecondaryIcon: LucideIcon
  /** Page jumelle, citée en fin de page (chemin canonique français). */
  otherTo: string
}

export function SegmentPage({
  t,
  lang,
  headerIcon: HeaderIcon,
  momentIcons,
  gestesMeta,
  changeIcon: ChangeIcon,
  finalIcon: FinalIcon,
  ctaPrimaryTo,
  ctaSecondaryTo,
  ctaSecondaryIcon: CtaSecondaryIcon,
  otherTo,
}: SegmentPageProps) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
      {/* En-tête */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300 shadow-card">
          <HeaderIcon className="size-5" />
        </span>
        <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
        <SectionTitle as="h1">{t.title}</SectionTitle>
        <EnBref lang={lang} className="mt-5" />
        <p className="mt-4 leading-relaxed text-ink-500">{t.intro}</p>
      </div>

      {/* Trois situations concrètes */}
      <section className="mb-16">
        <div className="mb-8">
          <SectionEyebrow>{t.momentsEyebrow}</SectionEyebrow>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            {t.momentsTitle}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {t.moments.map((moment, i) => {
            const Icon = momentIcons[i]
            return (
              <div key={moment.title} className="rounded-2xl bg-white p-6 shadow-card">
                <span className="flex size-10 items-center justify-center rounded-xl bg-vellum-100 text-gold-600">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                  {moment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{moment.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Ce que change le traitement local */}
      <section className="mb-16">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
            <ChangeIcon className="size-5" />
          </span>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            {t.change.heading}
          </h2>
        </div>
        <p className="leading-relaxed text-ink-500">{t.change.body}</p>
      </section>

      {/* Les gestes, qui renvoient vers les outils */}
      <section className="mb-16">
        <div className="mb-8">
          <SectionEyebrow>{t.gestesEyebrow}</SectionEyebrow>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            {t.gestesTitle}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gestesMeta.map((g, i) => {
            const tool = getTool(g.slug)
            const text = t.gestes[i]
            return (
              <Link
                key={g.slug}
                to={withLang(`/outils/${g.slug}`, lang)}
                className="group flex flex-col rounded-2xl bg-white p-6 shadow-card transition hover:shadow-lg"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl bg-ink-900 text-gold-300">
                  <g.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                  {text.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{text.body}</p>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-gold-700 group-hover:underline">
                  {tool ? toolName(tool, lang) : g.slug} →
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* La réserve : ce que l'outil ne fait pas */}
      <section className="mb-16 rounded-3xl border border-ink-900/8 bg-vellum-100/60 p-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
            <ShieldOff className="size-5" />
          </span>
          <h2 className="font-display text-xl font-semibold text-ink-900">
            {t.notDo.heading}
          </h2>
        </div>
        <p className="leading-relaxed text-ink-500">{t.notDo.body}</p>
      </section>

      {/* Appel à l'action */}
      <section className="ink-texture rounded-3xl bg-ink-900 p-8 md:p-10">
        <div className="mb-2 flex items-center gap-2 text-gold-300">
          <FinalIcon className="size-4" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">
            {t.final.badge}
          </span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-vellum-50">
          {t.final.title}
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-vellum-300">{t.final.body}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <LinkButton to={withLang(ctaPrimaryTo, lang)} variant="gold">
            {t.final.ctaPrimary}
            <ArrowRight className="size-4" />
          </LinkButton>
          <Link
            to={withLang(ctaSecondaryTo, lang)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-vellum-200 underline-offset-4 hover:underline"
          >
            <CtaSecondaryIcon className="size-4" />
            {t.final.ctaSecondary}
          </Link>
        </div>
      </section>

      {/* Maillage interne */}
      <p className="mt-10 text-center text-sm text-ink-500">
        {t.mesh.pre}{' '}
        <Link
          to={withLang('/confidentialite', lang)}
          className="font-medium text-ink-800 underline-offset-4 hover:underline"
        >
          {t.mesh.privacyLabel}
        </Link>
        {t.mesh.mid}{' '}
        <Link
          to={withLang(otherTo, lang)}
          className="font-medium text-ink-800 underline-offset-4 hover:underline"
        >
          {t.mesh.otherLabel}
        </Link>
        .
      </p>
    </div>
  )
}
