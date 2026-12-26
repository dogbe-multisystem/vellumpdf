/**
 * Image du bandeau d'accueil : largeurs produites par scripts/hero-raster.mjs
 * à partir de l'illustration vectorielle src/components/HeroArt.tsx. Partagé
 * entre la page (balise <img>) et le prérendu (balise <link rel="preload">),
 * pour qu'une largeur ajoutée ou retirée le soit partout à la fois.
 */
export const HERO_WIDTHS = [720, 1080, 1440, 2160, 2880] as const

export const heroSrc = '/hero/vellum-1440.webp'

export const heroSrcSet = HERO_WIDTHS.map((w) => `/hero/vellum-${w}.webp ${w}w`).join(', ')

/** Le bandeau occupe toute la largeur de la fenêtre, à toute taille d'écran. */
export const HERO_SIZES = '100vw'
