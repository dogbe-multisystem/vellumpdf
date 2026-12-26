import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { LANGS, withLang, estRtl } from '../lib/i18n'

/**
 * Aligne les métadonnées du document sur la route affichée.
 *
 * Le HTML prérendu porte déjà les bonnes balises au premier chargement ; ce
 * composant prend le relais lors des navigations internes, où seul le
 * JavaScript s'exécute.
 *
 * Le module src/lib/seo.ts (métadonnées des 184 pages, quatre langues, ~36 kB
 * gzip) est chargé dynamiquement : il ne sert qu'aux navigations internes et
 * n'a rien à faire dans le bundle d'entrée. Tant qu'il n'est pas chargé, les
 * balises prérendues restent strictement intactes — rien n'est effacé puis
 * réécrit, donc aucun clignotement du titre d'onglet au premier rendu.
 */
function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/**
 * Adresse servie par le HTML prérendu : ses balises sont déjà justes, il
 * n'y a rien à réécrire — ni à télécharger — tant qu'on n'a pas navigué.
 * Sans cette garde, chaque arrivée sur le site chargeait les ~70 Ko (gzip)
 * du registre pour n'en rien faire.
 */
const cheminInitial = typeof window !== 'undefined' ? window.location.pathname : null

export function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === cheminInitial) return

    let cancelled = false

    import('../lib/seo').then(({ getPageSeo, ogImage, SITE_URL }) => {
      // Navigation survenue entre-temps : l'effet suivant s'en charge, ne pas
      // écrire les balises d'une page qui n'est plus affichée.
      if (cancelled) return

      const page = getPageSeo(pathname)
      const url = `${SITE_URL}${withLang(page.path, page.lang)}`
      const langDef = LANGS.find((l) => l.code === page.lang) ?? LANGS[0]

      document.title = page.title
      document.documentElement.lang = langDef.htmlLang
      document.documentElement.dir = estRtl(page.lang) ? 'rtl' : 'ltr'
      setMeta('meta[name="description"]', 'content', page.description)
      setMeta('link[rel="canonical"]', 'href', url)
      setMeta('meta[property="og:url"]', 'content', url)
      setMeta('meta[property="og:title"]', 'content', page.title)
      setMeta('meta[property="og:description"]', 'content', page.description)
      setMeta('meta[name="twitter:title"]', 'content', page.title)
      setMeta('meta[name="twitter:description"]', 'content', page.description)
      // Image de partage propre à l'outil affiché (ou celle du site) : utile
      // aux extensions et lecteurs qui lisent le DOM courant, pas seulement le
      // HTML prérendu.
      const image = ogImage(page)
      setMeta('meta[property="og:image"]', 'content', image.url)
      setMeta('meta[property="og:image:alt"]', 'content', image.alt)
      setMeta('meta[name="twitter:image"]', 'content', image.url)
    })

    return () => {
      cancelled = true
    }
  }, [pathname])

  return null
}
