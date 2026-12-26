import { useState, useSyncExternalStore } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect } from 'react'
import { toolName, tools } from '../lib/tools'
import { dict } from '../lib/dict'
import { SignatureVisiblement } from './SignatureVisiblement'
import { LANGS, langFromPath, stripLang, withLang, type Lang } from '../lib/i18n'
import { cheminPourLangue, pageExiste } from '../lib/pages-limitees'
import { LIEN_DON } from '../lib/commerce'
import { LinkButton } from './ui'
import { ErrorBoundary } from './ErrorBoundary'
import { Seo } from './Seo'
import { PwaController } from './PwaController'
import { SupportNudge } from './SupportNudge'
import { UpdateToast } from './UpdateToast'
import { getCabinetConfig, subscribeCabinet } from '../lib/cabinet'

/** Code source de l'application (GNU AGPL v3). */
const DEPOT_CODE = 'https://github.com/dogbe-multisystem/vellumpdf'

/** Charte du cabinet (installation interne) : null sur le site public. */
function useCabinet() {
  return useSyncExternalStore(subscribeCabinet, getCabinetConfig, () => null)
}

function Wordmark({ light = false }: { light?: boolean }) {
  const cabinet = useCabinet()
  const marque = cabinet?.nom || cabinet?.logo ? cabinet : null
  const logo = marque && (light ? (marque.logoClair ?? marque.logo) : marque.logo)
  return (
    <span className="flex items-center gap-2.5">
      {marque ? (
        logo && <img src={logo} alt="" className="size-8 rounded-xl object-contain" />
      ) : (
        <svg viewBox="0 0 64 64" className="size-8" aria-hidden>
          <rect width="64" height="64" rx="14" fill={light ? '#f6f1e7' : '#0d241a'} />
          <path d="M18 14h18l10 10v26H18z" fill={light ? '#0d241a' : '#f6f1e7'} />
          <path d="M36 14l10 10H36z" fill="#c2a05c" />
          <path
            d="M22 32h20v3H22zm0 7h20v3H22zm0 7h13v3H22z"
            fill={light ? '#f6f1e7' : '#0d241a'}
          />
        </svg>
      )}
      <span
        className={`font-display text-xl font-semibold tracking-tight ${
          light ? 'text-vellum-50' : 'text-ink-900'
        }`}
      >
        {marque?.nom ?? 'VellumPDF'}
      </span>
    </span>
  )
}

/**
 * Choix de la langue : le code de la langue courante, qui déplie la liste des
 * langues par leur nom. Onze langues en rangée de codes débordaient du menu
 * mobile (27.09.2026) ; la liste reste dans le HTML servi, donc suivie par
 * les robots. `<details>` : aucun état à hydrater, fonctionne sans script.
 */
function LangSwitcher({
  className = '',
  ariaLabel,
  alignement = 'droite',
}: {
  className?: string
  ariaLabel?: string
  /** Côté où s'ouvre la liste : sous le bouton, alignée à droite ou à gauche. */
  alignement?: 'droite' | 'gauche'
}) {
  const { pathname, search, hash } = useLocation()
  const currentLang = langFromPath(pathname)
  const canonical = stripLang(pathname)
  const courante = LANGS.find((l) => l.code === currentLang)

  return (
    <details className={`group relative text-xs font-semibold ${className}`}>
      <summary
        aria-label={ariaLabel}
        className="flex cursor-pointer list-none items-center gap-1 rounded-full border border-ink-900/10 px-2.5 py-1.5 text-ink-700 transition hover:border-ink-900/25 hover:text-ink-900 [&::-webkit-details-marker]:hidden"
      >
        <span lang={courante?.htmlLang}>{currentLang.toUpperCase()}</span>
        <ChevronDown className="size-3.5 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul
        className={`absolute z-50 mt-2 grid max-h-[70vh] w-56 grid-cols-2 gap-x-2 overflow-y-auto rounded-xl border border-ink-900/10 bg-vellum-50 p-2 shadow-lg ${
          alignement === 'droite' ? 'right-0' : 'left-0'
        }`}
      >
        {LANGS.map((l) => {
          const active = l.code === currentLang
          return (
            <li key={l.code}>
              <Link
                to={
                  pageExiste(canonical, l.code)
                    ? `${withLang(canonical, l.code)}${search}${hash}`
                    : withLang(cheminPourLangue(canonical, l.code), l.code)
                }
                lang={l.htmlLang}
                hrefLang={l.htmlLang}
                aria-current={active ? 'true' : undefined}
                onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}
                className={`block rounded-lg px-2.5 py-2 transition ${
                  active ? 'bg-ink-900/5 font-bold text-ink-900' : 'font-medium text-ink-600 hover:bg-ink-900/5 hover:text-ink-900'
                }`}
              >
                {l.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </details>
  )
}

/** Profils officiels de VellumPDF, dans l'ordre du pied de page. */
const RESEAUX = [
  {
    nom: 'LinkedIn',
    href: 'https://www.linkedin.com/company/vellumpdf',
    icone: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    nom: 'X',
    href: 'https://x.com/vellumpdf',
    icone: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    ),
  },
  {
    nom: 'Instagram',
    href: 'https://www.instagram.com/vellumpdf',
    icone: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    nom: 'TikTok',
    href: 'https://www.tiktok.com/@vellumpdf',
    icone: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    nom: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61594420374296',
    icone: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
      </svg>
    ),
  },
]

/**
 * Libellé du pied de page pour « Rendre un document lisible » : les mots que les
 * gens cherchent (Search Console, 28 j au 24.12.2026 : « mejorar calidad de pdf »,
 * « enhance pdf »), qui sont aussi le titre de la page. Le nom de l'outil, lui,
 * reste le même partout ailleurs.
 */
const LIEN_AMELIORER: Record<Lang, string> = {
  fr: 'Améliorer la qualité d’un PDF scanné',
  de: 'PDF-Qualität verbessern: Scan lesbar machen',
  it: 'Migliorare la qualità di un PDF scansionato',
  en: 'Enhance PDF quality',
  es: 'Mejorar la calidad de un PDF escaneado',
  pt: 'Melhorar a qualidade de um PDF digitalizado',
  vi: 'Nâng cao chất lượng PDF quét',
  nl: 'Kwaliteit van een gescande PDF verbeteren',
  id: 'Tingkatkan kualitas PDF hasil pindai',
  tr: 'Taranmış PDF kalitesini artır',
  pl: 'Popraw jakość zeskanowanego PDF',
  zh: '提高扫描 PDF 的清晰度',
  ru: 'Улучшить качество скана PDF',
  ko: '스캔한 PDF 화질 개선',
  uk: 'Покращити якість скану PDF',
  ja: 'スキャンしたPDFの画質を改善',
  th: 'เพิ่มคุณภาพ PDF ที่สแกน',
  ar: 'تحسين جودة ملف PDF الممسوح ضوئيًا',
  hi: 'स्कैन की हुई PDF की क्वालिटी बढ़ाएँ',
}

const libellePied = (tool: (typeof tools)[number], lang: Lang) =>
  tool.slug === 'ameliorer-scan' ? LIEN_AMELIORER[lang] : toolName(tool, lang)

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const lang = langFromPath(location.pathname)
  const copy = dict[lang]

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  const navItems = [
    { to: withLang('/outils', lang), label: copy.nav.tools },
    { to: withLang('/tarifs', lang), label: copy.nav.pricing },
    { to: withLang('/confidentialite', lang), label: copy.nav.privacy },
    { to: withLang('/faq', lang), label: copy.nav.faq },
  ]

  // La mesure réseau et les comparatifs sont les preuves du site : sans ces
  // liens, aucune page accessible depuis l'accueil n'y menait (48 pages
  // n'étaient connues des moteurs que par le sitemap).
  const preuveLinks = [
    { to: withLang('/etude', lang), label: copy.footer.study },
    { to: withLang('/alternatives', lang), label: copy.footer.alternatives },
  ]

  const metierLinks = [
    { to: withLang('/etudiants', lang), label: copy.footer.metiers.etudiants },
    { to: withLang('/ecoles', lang), label: copy.footer.metiers.ecoles },
    { to: withLang('/candidature', lang), label: copy.footer.metiers.candidature },
    { to: withLang('/bourse', lang), label: copy.footer.metiers.bourse },
    { to: withLang('/memoire', lang), label: copy.footer.metiers.memoire },
    { to: withLang('/logement', lang), label: copy.footer.metiers.logement },
    { to: withLang('/rectangle-noir', lang), label: copy.footer.metiers.rectangleNoir },
    { to: withLang('/metiers/avocats', lang), label: copy.footer.metiers.avocats },
    { to: withLang('/metiers/fiduciaires', lang), label: copy.footer.metiers.fiduciaires },
    {
      to: withLang('/metiers/ressources-humaines', lang),
      label: copy.footer.metiers.ressourcesHumaines,
    },
    { to: withLang('/metiers/sante', lang), label: copy.footer.metiers.sante },
    { to: withLang('/attestation', lang), label: copy.footer.metiers.attestation },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Seo />
      <PwaController />
      <SupportNudge />
      <UpdateToast />
      {/* Invisible à la souris, premier arrêt au clavier : évite de retraverser
          l'en-tête et le menu à chaque page (WCAG 2.4.1). */}
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-vellum-50"
      >
        {copy.common.skipToContent}
      </a>
      <header className="sticky top-0 z-40 border-b border-ink-900/8 bg-vellum-50/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4">
          <Link to={withLang('/', lang)} aria-label={copy.common.homeAria} className="shrink-0">
            <Wordmark />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === withLang('/', lang)}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <LangSwitcher ariaLabel={copy.common.languageLabel} />
            <LinkButton to={withLang('/tarifs', lang)} variant="gold" className="!px-5 !py-2">
              {copy.nav.cabinets}
            </LinkButton>
          </nav>
          <button
            className="cursor-pointer p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? copy.common.closeMenu : copy.common.openMenu}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-ink-900/8 bg-vellum-50 px-4 py-4 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="block py-2.5 text-sm font-medium text-ink-800"
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-ink-900/8 pt-3">
              <LangSwitcher ariaLabel={copy.common.languageLabel} alignement="gauche" />
              {/* Même appel à l'action que sur grand écran : le menu mobile
                  n'en proposait aucun, alors que c'est la porte vers l'offre. */}
              <LinkButton to={withLang('/tarifs', lang)} variant="gold" className="!px-4 !py-2 !text-xs">
                {copy.nav.cabinets}
              </LinkButton>
            </div>
          </nav>
        )}
      </header>

      <main id="contenu" tabIndex={-1} className="flex-1">
        {/* La clé remonte le filet à chaque navigation : après une erreur de
            rendu, l'en-tête et le pied de page restent utilisables et changer
            de page suffit à repartir. */}
        <ErrorBoundary key={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>

      <footer className="ink-texture border-t border-ink-900/8 bg-ink-900 text-vellum-300">
        <div className="mx-auto w-full max-w-6xl px-4 py-14">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <Wordmark light />
              <p className="mt-4 text-sm leading-relaxed text-vellum-400">
                {copy.footer.tagline}
              </p>
              <div className="mt-5">
                <Link
                  to={withLang('/mentions-legales', lang)}
                  className="block py-1 text-sm transition hover:text-vellum-50"
                >
                  {copy.footer.legalNotice}
                </Link>
                <Link
                  to={withLang('/conditions', lang)}
                  className="block py-1 text-sm transition hover:text-vellum-50"
                >
                  {copy.footer.terms}
                </Link>
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                {copy.footer.organizeOptimize}
              </p>
              {tools
                .filter((t) => t.category === 'organiser' || t.category === 'optimiser')
                .map((tool) => (
                  <Link
                    key={tool.slug}
                    to={withLang(`/outils/${tool.slug}`, lang)}
                    className="block py-1 text-sm transition hover:text-vellum-50"
                  >
                    {libellePied(tool, lang)}
                  </Link>
                ))}
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                {copy.footer.convertEditProtect}
              </p>
              {tools
                .filter(
                  (t) =>
                    t.category === 'convertir' ||
                    t.category === 'editer' ||
                    t.category === 'securiser',
                )
                .map((tool) => (
                  <Link
                    key={tool.slug}
                    to={withLang(`/outils/${tool.slug}`, lang)}
                    className="block py-1 text-sm transition hover:text-vellum-50"
                  >
                    {libellePied(tool, lang)}
                  </Link>
                ))}
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                {copy.footer.forCabinets}
              </p>
              {metierLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-1 text-sm transition hover:text-vellum-50"
                >
                  {item.label}
                </Link>
              ))}
              <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                {copy.footer.vellumSection}
              </p>
              {[...navItems, ...preuveLinks].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-1 text-sm transition hover:text-vellum-50"
                >
                  {item.label}
                </Link>
              ))}
              {/* Le code est publié sous licence AGPL : n'importe qui peut
                  vérifier qu'aucune requête ne part pendant un traitement. */}
              <a
                href={DEPOT_CODE}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1 text-sm transition hover:text-vellum-50"
              >
                {copy.footer.sourceCode}
              </a>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-vellum-50/10 pt-6 text-xs text-vellum-400 md:flex-row md:items-center">
            <p className="shrink-0">{copy.footer.copyright}</p>
            {/* justify-end : quand le groupe passe sur deux lignes, elles
                s'alignent toutes deux sur le bord droit au lieu de laisser la
                seconde flotter à gauche, décalée du copyright. */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
              <p>{copy.footer.localProcessing}</p>
              <SignatureVisiblement lang={lang} />
              {/* Profils officiels : icônes en SVG inline, aucun script ni
                  widget tiers — la CSP reste intacte. Le nom du réseau reste
                  lisible par les lecteurs d'écran et au survol. */}
              <div className="flex items-center gap-3">
                {RESEAUX.map((r) => (
                  <a
                    key={r.nom}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={r.nom}
                    title={r.nom}
                    className="transition hover:text-vellum-50"
                  >
                    {r.icone}
                  </a>
                ))}
              </div>
              {/* Don volontaire : un petit bouton discret en pied de page,
                  jamais une fenêtre qui interrompt. Le bouton disparaît s'il
                  n'est pas configuré. */}
              {LIEN_DON && (
                <a
                  href={LIEN_DON}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-gold-400/90 px-3 py-1.5 text-xs font-semibold text-ink-900 transition hover:bg-gold-300"
                >
                  {copy.footer.support}
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
