/**
 * Mesure d'usage : quel outil a réellement servi, et rien d'autre.
 *
 * La mesure d'audience compte les pages vues ; elle ne dit pas si quelqu'un a
 * fusionné, compressé ou caviardé un fichier. Ce module ajoute deux
 * événements dont l'unique propriété est l'identifiant de l'outil
 * (`caviarder`, `compresser`, `rectangle-noir`…) :
 *  - `fichier_depose` : un fichier est entré dans l'outil (premier dépôt de la
 *    page, émis par lib/temoin.ts) ;
 *  - `outil_utilise` : un résultat en est sorti (téléchargement ou verdict).
 * L'écart entre les deux dit combien de personnes déposent sans aller au
 * bout — ce que les pages vues ne disent pas. Jamais le nom du fichier — il porte souvent un nom de
 * personne —, jamais sa taille, jamais son contenu. Un événement de chaque
 * sorte au plus par outil et par visite de page, pas un par fichier.
 *
 * Moment d'envoi : le témoin réseau (lib/temoin.ts) compte toute requête
 * sortante émise après le dépôt d'un fichier, et le panneau de résultat
 * affiche ce bilan à côté de la promesse « rien ne part ». Un événement envoyé
 * pendant le traitement s'y afficherait. On se contente donc de NOTER l'usage
 * au moment du téléchargement ou du verdict, et l'envoi n'a lieu qu'au
 * changement de page ou à la fermeture de l'onglet — quand plus aucun bilan
 * n'est mesuré. Le script de Vercel expédie avec `fetch(..., { keepalive })`,
 * qui survit à la fermeture.
 *
 * Installé seulement sur l'hébergement public (main.tsx) : une installation
 * interne de cabinet n'émet rien.
 */
import { track } from '@vercel/analytics'
import { stripLang } from './i18n'

/** Outils qui ont servi sur la page en cours, pas encore envoyés. */
let enAttente = new Set<string>()
/** Outils dans lesquels un fichier est entré sur la page en cours. */
let depotsEnAttente = new Set<string>()
let installee = false

/** Identifiant stable de l'outil de la page courante, ou `null` hors d'un outil. */
function outilCourant(): string | null {
  const chemin = stripLang(location.pathname)
  const outil = /^\/outils\/([a-z0-9-]+)/.exec(chemin)
  if (outil) return outil[1]
  if (chemin === '/rectangle-noir') return 'rectangle-noir'
  return null
}

/** Note que l'outil de la page courante a servi. N'envoie rien. */
function noterUsage(): void {
  const outil = outilCourant()
  if (outil) enAttente.add(outil)
}

/** Note qu'un fichier est entré dans l'outil de la page courante. N'envoie rien. */
function noterDepot(): void {
  const outil = outilCourant()
  if (outil) depotsEnAttente.add(outil)
}

/** Envoie les dépôts et usages notés. Appelé hors de tout traitement en cours. */
export function envoyerMesures(): void {
  for (const outil of depotsEnAttente) track('fichier_depose', { outil })
  for (const outil of enAttente) track('outil_utilise', { outil })
  depotsEnAttente = new Set()
  enAttente = new Set()
}

export function installerMesureUsage(): void {
  if (installee || typeof window === 'undefined') return
  installee = true
  // Émis par downloadBlob (lib/pdf.ts), commun à tous les outils qui
  // produisent un fichier.
  // Émis par marquerDepot (lib/temoin.ts) au premier dépôt de la page :
  // FileDropzone, caméra, chaîne, recherche — tous les chemins d'entrée.
  window.addEventListener('vellum:depot', noterDepot)
  window.addEventListener('vellum:download', noterUsage)
  // Émis par les outils qui rendent un verdict sans fichier (rectangle noir)
  // et quand le texte obtenu est copié au lieu d'être téléchargé (OCR, PDF en
  // texte, PDF en Markdown) : sans cela, ces personnes comptaient comme des
  // abandons jusqu'au 16.12.2026.
  window.addEventListener('vellum:usage', noterUsage)
  window.addEventListener('pagehide', envoyerMesures)
}
