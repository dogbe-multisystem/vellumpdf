import {
  ArrowRight,
  Ban,
  Building2,
  Combine,
  Droplets,
  Lock,
  Network,
  Replace,
  Scissors,
  Search,
  SquareSlash,
  Terminal,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { LinkButton, SectionEyebrow, SectionTitle } from '../../components/ui'
import { EnBref } from '../../components/EnBref'
import { langFromPath, withLang } from '../../lib/i18n'
import { content } from './rh.content.ts'
import { getTool, toolName } from '../../lib/tools'

const gestesMeta: { slug: string; icon: LucideIcon }[] = [
  { slug: 'caviarder', icon: SquareSlash },
  { slug: 'modifier-texte', icon: Replace },
  { slug: 'diviser', icon: Scissors },
  { slug: 'proteger', icon: Lock },
  { slug: 'filigrane', icon: Droplets },
  { slug: 'fusionner', icon: Combine },
]

interface GesteText {
  title: string
  body: string
}

export interface RhContent {
  badge: string
  h1a: string
  h1b: string
  heroIntro: string
  problem: { eyebrow: string; title: string; p1: string; p2: string }
  change: {
    eyebrow: string
    title: string
    body: string
    privacyLinkPre: string
    privacyLinkLabel: string
  }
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
  gestes: {
    eyebrow: string
    title: string
    items: GesteText[]
  }
  notDo: { heading: string; intro: string; items: string[] }
  cabinet: {
    badge: string
    title: string
    body: string
    ctaTarifs: string
    ctaAttestation: string
  }
  mesh: { pre: string; linkLabel: string }
}


export default function Rh() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]

  return (
    <>
      {/* En-tête */}
      <section className="ink-texture bg-ink-900">
        <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center md:py-28">
          <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-1.5 text-xs font-medium text-gold-300">
            <Users className="size-3.5" />
            {t.badge}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-vellum-50 md:text-6xl">
            {t.h1a}
            <br />
            <span className="text-gold-300">{t.h1b}</span>
          </h1>
          <EnBref lang={lang} tone="dark" className="mx-auto mt-6 max-w-2xl" />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-vellum-300">
            {t.heroIntro}
          </p>
        </div>
      </section>

      {/* Le problème */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
        <SectionEyebrow>{t.problem.eyebrow}</SectionEyebrow>
        <SectionTitle>{t.problem.title}</SectionTitle>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
          <p>{t.problem.p1}</p>
          <p>{t.problem.p2}</p>
        </div>
      </section>

      {/* Ce que change VellumPDF */}
      <section className="border-y border-ink-900/8 bg-vellum-100/60">
        <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
          <SectionEyebrow>{t.change.eyebrow}</SectionEyebrow>
          <SectionTitle>{t.change.title}</SectionTitle>
          <p className="mt-6 text-base leading-relaxed text-ink-500">
            {t.change.body}{' '}
            <Link
              to={withLang('/confidentialite', lang)}
              className="font-medium text-ink-900 underline decoration-gold-400 underline-offset-2"
            >
              {t.change.privacyLinkLabel}
            </Link>
            .
          </p>

          <div className="mt-10 rounded-3xl border-2 border-gold-300/40 bg-white p-8 shadow-card">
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
                  <kbd className="rounded-md bg-vellum-100 px-1.5 py-0.5 font-sans text-xs shadow-card">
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
                  <span className="inline-flex items-center gap-1 rounded-md bg-vellum-100 px-1.5 py-0.5 font-medium shadow-card">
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
        </div>
      </section>

      {/* Les gestes du quotidien */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
        <div className="mb-10 max-w-2xl">
          <SectionEyebrow>{t.gestes.eyebrow}</SectionEyebrow>
          <SectionTitle>{t.gestes.title}</SectionTitle>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gestesMeta.map((g, i) => {
            const tool = getTool(g.slug)
            const text = t.gestes.items[i]
            return (
              <Link
                key={g.slug}
                to={withLang(`/outils/${g.slug}`, lang)}
                className="group flex flex-col gap-3 rounded-2xl border border-ink-900/8 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300 transition-transform duration-200 group-hover:scale-105">
                  <g.icon className="size-4.5" />
                </span>
                <div className="flex-1">
                  <p className="font-display font-semibold text-ink-900">{text.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{text.body}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-700">
                  {tool ? toolName(tool, lang) : g.slug}{' '}
                  <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Ce que VellumPDF ne fait pas */}
      <section className="border-y border-ink-900/8 bg-vellum-100/60">
        <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
          <div className="rounded-3xl border border-ink-900/10 bg-white p-8">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <Ban className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {t.notDo.heading}
                </h3>
                <p className="mt-2 text-sm text-ink-500">{t.notDo.intro}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {t.notDo.items.map((l) => (
                <li key={l} className="flex items-start gap-3 text-sm leading-relaxed text-ink-800">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink-900/30" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pour votre service RH */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
        <div className="ink-texture relative rounded-3xl border border-gold-400/40 bg-ink-900 p-8 md:p-10">
          <div className="mb-3 flex items-center gap-2 text-gold-300">
            <Building2 className="size-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em]">
              {t.cabinet.badge}
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-vellum-50">
            {t.cabinet.title}
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-vellum-300">{t.cabinet.body}</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <LinkButton to={withLang('/tarifs', lang)} variant="gold">
              {t.cabinet.ctaTarifs}
            </LinkButton>
            <Link
              to={withLang('/attestation', lang)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-vellum-100 underline decoration-gold-400/60 underline-offset-4 hover:text-vellum-50"
            >
              {t.cabinet.ctaAttestation}
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-ink-500">
          {t.mesh.pre}{' '}
          <Link
            to={withLang('/metiers/sante', lang)}
            className="font-medium text-ink-900 underline decoration-gold-400 underline-offset-2"
          >
            {t.mesh.linkLabel}
          </Link>
          .
        </p>
      </section>
    </>
  )
}
