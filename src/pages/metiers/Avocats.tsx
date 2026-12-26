import {
  Building2,
  Combine,
  FileWarning,
  GitCompareArrows,
  Gavel,
  ListOrdered,
  Lock,
  Network,
  PenLine,
  Scale,
  Search,
  ShieldOff,
  SquareSlash,
  Terminal,
  type LucideIcon,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { LinkButton, SectionEyebrow, SectionTitle } from '../../components/ui'
import { EnBref } from '../../components/EnBref'
import { langFromPath, withLang } from '../../lib/i18n'
import { content } from './avocats.content.ts'
import { getTool, toolName } from '../../lib/tools'

const gestesMeta: { slug: string; icon: LucideIcon }[] = [
  { slug: 'caviarder', icon: SquareSlash },
  { slug: 'comparer', icon: GitCompareArrows },
  { slug: 'signer', icon: PenLine },
  { slug: 'fusionner', icon: Combine },
  { slug: 'numeroter', icon: ListOrdered },
  { slug: 'proteger', icon: Lock },
]

interface GesteText {
  title: string
  body: string
}

export interface AvocatsContent {
  eyebrow: string
  title: string
  intro: string
  problem: { heading: string; p1: string; p2: string }
  change: { heading: string; body: string }
  proof: {
    heading: string
    intro: string
    step1Pre: string
    step1Post: string
    step2Pre: string
    step2Tab: string
    step2Post: string
    step3: string
    step4Pre: string
    step4Post: string
  }
  gestesEyebrow: string
  gestesTitle: string
  gestes: GesteText[]
  notDo: { heading: string; body: string }
  cabinet: {
    badge: string
    title: string
    body: string
    ctaTarifs: string
    ctaAttestation: string
  }
  mesh: { pre: string; privacyLabel: string; mid: string; otherLabel: string }
}


export default function Avocats() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
      {/* En-tête */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
        <SectionTitle as="h1">{t.title}</SectionTitle>
        <EnBref lang={lang} className="mt-5" />
        <p className="mt-4 leading-relaxed text-ink-500">{t.intro}</p>
      </div>

      {/* Le problème */}
      <section className="mb-16">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
            <FileWarning className="size-5" />
          </span>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            {t.problem.heading}
          </h2>
        </div>
        <div className="space-y-4 leading-relaxed text-ink-500">
          <p>{t.problem.p1}</p>
          <p>{t.problem.p2}</p>
        </div>
      </section>

      {/* Ce que change VellumPDF */}
      <section className="mb-16">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
            <Scale className="size-5" />
          </span>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            {t.change.heading}
          </h2>
        </div>
        <p className="leading-relaxed text-ink-500">{t.change.body}</p>

        <div className="mt-8 rounded-3xl border-2 border-gold-300/40 bg-vellum-100 p-8 shadow-card">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
              <Terminal className="size-5" />
            </span>
            <h3 className="font-display text-lg font-semibold text-ink-900">
              {t.proof.heading}
            </h3>
          </div>
          <p className="mt-3 text-sm text-ink-500">{t.proof.intro}</p>
          <ol className="mt-5 space-y-3 text-sm text-ink-800">
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                1
              </span>
              <span>
                {t.proof.step1Pre}{' '}
                <kbd className="rounded-md bg-white px-1.5 py-0.5 font-sans text-xs shadow-card">
                  F12
                </kbd>
                {t.proof.step1Post}
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                2
              </span>
              <span className="inline-flex flex-wrap items-center gap-1.5">
                {t.proof.step2Pre}
                <span className="inline-flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 font-medium shadow-card">
                  <Network className="size-3.5 text-gold-500" /> {t.proof.step2Tab}
                </span>
                {t.proof.step2Post}
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                3
              </span>
              <span>{t.proof.step3}</span>
            </li>
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                4
              </span>
              <span className="inline-flex flex-wrap items-center gap-1.5">
                {t.proof.step4Pre}
                <Search className="size-3.5 text-gold-500" />
                {t.proof.step4Post}
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Les gestes du quotidien */}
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
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                  {text.body}
                </p>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-gold-700 group-hover:underline">
                  {tool ? toolName(tool, lang) : g.slug} →
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Ce que VellumPDF ne fait pas */}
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

      {/* Bloc final Cabinet */}
      <section className="ink-texture rounded-3xl bg-ink-900 p-8 md:p-10">
        <div className="mb-2 flex items-center gap-2 text-gold-300">
          <Building2 className="size-4" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">
            {t.cabinet.badge}
          </span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-vellum-50">
          {t.cabinet.title}
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-vellum-300">{t.cabinet.body}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <LinkButton to={withLang('/tarifs', lang)} variant="gold">
            {t.cabinet.ctaTarifs}
          </LinkButton>
          <Link
            to={withLang('/attestation', lang)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-vellum-200 underline-offset-4 hover:underline"
          >
            <Gavel className="size-4" />
            {t.cabinet.ctaAttestation}
          </Link>
        </div>
      </section>

      {/* Maillage */}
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
          to={withLang('/metiers/fiduciaires', lang)}
          className="font-medium text-ink-800 underline-offset-4 hover:underline"
        >
          {t.mesh.otherLabel}
        </Link>
        .
      </p>
    </div>
  )
}
