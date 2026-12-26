import { Suspense, lazy, useEffect } from 'react'
import { HeroArt } from '../components/HeroArt'

const HeroScene = lazy(() => import('../components/HeroScene'))

/**
 * Page de capture interne — jamais liée depuis le site, jamais dans le plan
 * du site (scripts/sitemap.mjs et scripts/prerender.mjs ne lisent que le
 * registre src/lib/seo.ts, où cette route n'apparaît pas).
 *
 * Sert uniquement à figer l'image de partage 1200×630 (public/og.png) : même
 * scène 3D que le bandeau d'accueil, plein cadre, avec l'accroche posée
 * par-dessus. Capturée via Chrome headless — voir README ou la commande
 * utilisée pour produire public/og.png.
 */
export default function Og3d() {
  useEffect(() => {
    document.title = 'VellumPDF — capture image de partage'
    let robots = document.head.querySelector('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      document.head.appendChild(robots)
    }
    robots.setAttribute('content', 'noindex, nofollow')
  }, [])

  return (
    <div className="relative overflow-hidden bg-ink-900" style={{ width: 1200, height: 630 }}>
      <HeroArt />
      <Suspense fallback={null}>
        <HeroScene fallbackSize={[1200, 630]} staticPose />
      </Suspense>

      {/* Même voile que le bandeau d'accueil : la scène 3D reste lisible à
          droite, le texte reste net à gauche, que le canvas soit prêt ou non. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(13,36,26,0.97) 0%, rgba(13,36,26,0.88) 38%, rgba(13,36,26,0.4) 62%, rgba(13,36,26,0.08) 100%)',
        }}
      />

      {/* Marque, en haut à gauche */}
      <div className="absolute left-14 top-12 flex items-center gap-3">
        <svg viewBox="0 0 64 64" className="size-11" aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="#f6f1e7" />
          <path d="M18 14h18l10 10v26H18z" fill="#0d241a" />
          <path d="M36 14l10 10H36z" fill="#c2a05c" />
          <path d="M22 32h20v3H22zm0 7h20v3H22zm0 7h13v3H22z" fill="#f6f1e7" />
        </svg>
        <span className="font-display text-3xl font-semibold text-vellum-50">VellumPDF</span>
      </div>

      {/* Accroche */}
      <div className="absolute left-14 top-[216px] max-w-[620px]">
        <p className="font-display text-[54px] font-semibold leading-[1.1] text-vellum-50">
          Vos PDF méritent
          <br />
          <span className="text-gold-300">des gants blancs.</span>
        </p>
        <p className="mt-6 whitespace-nowrap font-sans text-xl leading-relaxed text-vellum-300">
          Des outils gratuits et illimités — traitement 100 % local
        </p>
      </div>

      {/* Domaine, en bas à droite */}
      <div className="absolute bottom-10 right-14 font-sans text-lg text-vellum-400/80">
        vellumpdf.ch
      </div>
    </div>
  )
}
