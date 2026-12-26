import { useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { Lang } from '../lib/i18n'
import { DescriptionPrerendue } from '../lib/en-bref-contexte'

/**
 * Bloc « En bref » : la réponse directe de la page, en deux phrases, placée
 * juste sous le h1. C'est la phrase qu'un moteur de réponse ou un modèle
 * génératif reprend telle quelle ; jusqu'ici elle n'existait que dans la
 * balise <meta name="description">, que les moteurs lisent mais que les
 * visiteurs ne voyaient pas. Le texte est le même : la description du
 * registre (seo.ts et seo-xx.ts), une seule source.
 *
 * Trois chemins vers ce texte, pour ne jamais embarquer le registre
 * (~300 Ko) dans le bundle d'entrée :
 *  1. au prérendu, entry-server.tsx le fournit par le contexte ;
 *  2. à l'hydratation, on relit le texte déjà présent dans le HTML prérendu,
 *     capturé au chargement du module, avant que React ne touche au DOM ;
 *  3. lors d'une navigation interne, le registre est chargé à la demande —
 *     le même chunk que celui que Seo.tsx charge déjà pour réécrire le
 *     <title>, donc aucun octet de plus.
 */
const LIBELLE: Record<Lang, string> = {
  fr: 'En bref',
  de: 'Kurz gesagt',
  it: 'In breve',
  en: 'In short',
  es: 'En resumen',
  pt: 'Em resumo',
  hi: 'संक्षेप में',
  ar: 'باختصار',
  th: 'สรุปสั้น ๆ',
  ja: '要点',
  uk: 'Коротко',
  ko: '요약',
  ru: 'Коротко',
  zh: '简而言之',
  pl: 'W skrócie',
  tr: 'Kısaca',
  id: 'Singkatnya',
  nl: 'In het kort',
  vi: 'Tóm lại',
}

const ID = 'en-bref-texte'

/**
 * Texte trouvé dans le HTML prérendu, lu une fois au chargement du module,
 * avant l'hydratation, et l'adresse à laquelle il appartient : il reste
 * valable pour cette adresse toute la session (retour par le menu compris),
 * et pour elle seule.
 */
const cheminInitial = typeof window !== 'undefined' ? window.location.pathname : null
const textePrerendu =
  typeof document !== 'undefined' ? (document.getElementById(ID)?.textContent ?? null) : null

export function EnBref({
  lang,
  tone = 'light',
  className = '',
}: {
  lang: Lang
  /** `dark` : sur un bandeau ink-900 (pages RH et Santé). */
  tone?: 'light' | 'dark'
  className?: string
}) {
  const { pathname } = useLocation()
  const fournie = useContext(DescriptionPrerendue)
  const dejaLa = fournie ?? (pathname === cheminInitial ? textePrerendu : null)
  const [texte, setTexte] = useState<string | null>(dejaLa)

  // Registre chargé seulement quand le texte n'est pas déjà sous la main :
  // jamais à l'arrivée sur une page prérendue, où il coûterait ~70 Ko pour
  // réafficher la même phrase.
  useEffect(() => {
    if (dejaLa) {
      setTexte(dejaLa)
      return
    }
    let annule = false
    import('../lib/seo').then(({ getPageSeo }) => {
      if (annule) return
      setTexte(getPageSeo(pathname).description || null)
    })
    return () => {
      annule = true
    }
  }, [pathname, dejaLa])

  if (!texte) return null

  const sombre = tone === 'dark'
  return (
    <div
      className={`rounded-2xl border px-4 py-3 text-start ${
        sombre ? 'border-gold-300/30 bg-gold-300/10' : 'border-gold-400/30 bg-gold-400/10'
      } ${className}`}
    >
      <p
        className={`mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
          sombre ? 'text-gold-300' : 'text-gold-700'
        }`}
      >
        {LIBELLE[lang]}
      </p>
      <p
        id={ID}
        className={`text-sm leading-relaxed ${sombre ? 'text-vellum-50' : 'text-ink-900'}`}
      >
        {texte}
      </p>
    </div>
  )
}
