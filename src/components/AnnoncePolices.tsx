import type { Lang } from '../lib/i18n'
import { formatBytes } from '../lib/pdf'
import { ANNONCE_POLICES, NOMS_POLICES } from '../lib/annonce-polices'
import type { BesoinPolice } from '../lib/annonce-polices'

/**
 * Annonce, avant le clic, le téléchargement d'une police chinoise, japonaise
 * ou coréenne (voir lib/annonce-polices.ts et lib/ecritures.ts).
 */
export function AnnoncePolices({ besoins, lang }: { besoins: BesoinPolice[]; lang: Lang }) {
  if (besoins.length === 0) return null
  const liste = besoins.map((b) => `${NOMS_POLICES[lang][b.variante]}, ${formatBytes(b.octets, lang)}`).join(' ; ')
  return <p className="rounded-lg bg-gold-400/10 px-3 py-2 text-xs leading-relaxed text-ink-700">{ANNONCE_POLICES[lang](liste)}</p>
}
