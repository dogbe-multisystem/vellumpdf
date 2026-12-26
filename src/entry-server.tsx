import { StrictMode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from './App'
import { HeroArt } from './components/HeroArt'
import { DescriptionPrerendue } from './lib/en-bref-contexte'
import { getPageSeo } from './lib/seo'

/**
 * Rendu côté serveur, appelé par scripts/prerender.mjs pour chacune des
 * pages du site (quatre langues), au moment du build — jamais à la requête.
 *
 * Avant : le HTML servi ne contenait qu'un bloc caché pour les robots et une
 * div vide ; rien ne s'affichait tant que le bundle n'était pas téléchargé,
 * analysé et exécuté (premier affichage à 2,4 s sur mobile). Désormais le
 * HTML porte la page complète — en-tête, contenu, FAQ, pied de page — et
 * React s'y attache (hydratation, voir main.tsx) au lieu de tout redessiner.
 *
 * `prerender` (react-dom/static) attend que tous les composants paresseux
 * aient chargé avant de produire le HTML, contrairement à renderToString qui
 * n'écrit que les replis. Si un module ne peut pas s'exécuter sous Node (une
 * bibliothèque qui touche `window` à l'import), React écrit le repli de la
 * frontière Suspense concernée et signale l'erreur via `onError` : la page
 * est tout de même produite, et le navigateur rend ce bloc lui-même.
 */

/** Marqueur d'une frontière Suspense laissée en attente dans le HTML produit. */
const FRONTIERE_EN_ATTENTE = '<!--$?-->'

async function rendre(url: string): Promise<{ html: string; erreurs: string[] }> {
  const erreurs: string[] = []
  // Réponse directe de la page (bloc « En bref », components/EnBref.tsx) :
  // fournie ici pour que le HTML prérendu la contienne sans que le client
  // n'ait à charger le registre.
  const { description } = getPageSeo(url)
  const { prelude } = await prerender(
    <StrictMode>
      <DescriptionPrerendue.Provider value={description || null}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </DescriptionPrerendue.Provider>
    </StrictMode>,
    {
      // Par défaut, React « externalise » toute frontière Suspense dont le
      // contenu dépasse ~12 Ko : il écrit le repli, puis le contenu dans un
      // bloc caché révélé par un script inline — que notre CSP interdit. Une
      // taille illimitée force l'écriture en place, comme pour du HTML
      // ordinaire.
      progressiveChunkSize: Number.MAX_SAFE_INTEGER,
      onError(error) {
        erreurs.push(error instanceof Error ? error.message : String(error))
      },
    },
  )
  const html = await new Response(prelude).text()
  return { html, erreurs }
}

export async function render(url: string): Promise<{ html: string; erreurs: string[] }> {
  let resultat = await rendre(url)
  // Premier passage sur une route : ses composants paresseux se chargent
  // pendant le rendu et peuvent arriver après l'écriture de la coquille. Un
  // second rendu, modules déjà résolus, écrit alors tout en place.
  if (resultat.html.includes(FRONTIERE_EN_ATTENTE)) resultat = await rendre(url)
  if (resultat.html.includes(FRONTIERE_EN_ATTENTE)) {
    resultat.erreurs.push(`frontière Suspense restée en attente sur ${url}`)
  }
  return resultat
}

/**
 * Illustration vectorielle du bandeau d'accueil, en SVG autonome : consommée
 * par scripts/hero-raster.mjs, qui la rastérise en WebP (public/hero/). La
 * page elle-même n'inclut plus le SVG — voir le commentaire dans Home.tsx.
 */
export function heroArtSvg(): string {
  return renderToStaticMarkup(<HeroArt />)
}
