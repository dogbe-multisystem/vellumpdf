/**
 * Charte graphique d'un cabinet (offre VellumPDF Cabinet, installation interne).
 *
 * Sur un hôte qui n'est pas le site public (installation réseau interne,
 * poste de développement), l'application charge `/cabinet.json` au
 * démarrage — un fichier livré par scripts/build-offline.mjs à la racine du
 * bundle, que le service informatique du cabinet complète (voir la note
 * d'installation). Sur le site public (vellumpdf.ch, previews *.vercel.app),
 * aucune requête n'est émise : le fichier n'y existe jamais.
 *
 * Le fichier permet de personnaliser sans recompiler :
 *   - `nom`        : remplace « VellumPDF » dans l'en-tête et le pied de page ;
 *   - `logo`       : chemin d'une image (déposée dans le même dossier) qui
 *                    remplace le logo VellumPDF sur fond clair ;
 *   - `logoClair`  : variante pour les fonds sombres (pied de page) —
 *                    repli sur `logo` si absente ;
 *   - `variables`  : surcharges de variables CSS (`--color-…`, `--font-…`),
 *                    appliquées sur `:root` — la charte passe déjà entièrement
 *                    par ces variables (src/index.css) ;
 *   - `pwa`        : le service worker ne s'enregistre hors du site public
 *                    que si ce champ vaut explicitement `true` — jamais par
 *                    défaut, car le bundle interne ne contient pas de sw.js
 *                    et un cache applicatif servirait une version périmée
 *                    après une mise à jour par remplacement du dossier.
 *
 * La requête est même-origine (`connect-src 'self'` de la CSP la couvre) et
 * le contenu ne quitte jamais le poste, comme tout le reste.
 */

export interface CabinetConfig {
  nom?: string
  logo?: string
  logoClair?: string
  variables?: Record<string, string>
  pwa?: boolean
}

/**
 * Hôtes du site public, où ni cabinet.json ni sa requête n'ont de sens.
 * Unique définition — main.tsx s'en sert aussi pour la mesure d'audience,
 * afin qu'il n'existe qu'une seule notion de « suis-je le site public ».
 */
export function estHotePublic(): boolean {
  return (
    typeof window !== 'undefined' &&
    /(^|\.)vellumpdf\.ch$|\.vercel\.app$/.test(window.location.hostname)
  )
}

let config: CabinetConfig | null = null
const listeners = new Set<() => void>()

function applyVariables(variables: Record<string, string>) {
  for (const [name, value] of Object.entries(variables)) {
    // Seules les custom properties sont acceptées : pas d'injection d'autres
    // déclarations via un cabinet.json mal formé.
    if (name.startsWith('--') && typeof value === 'string') {
      document.documentElement.style.setProperty(name, value)
    }
  }
}

/**
 * Charge et applique la configuration cabinet. Résout toujours (jamais de
 * rejet). Sur le site public : `null`, sans requête. Hors site public, un
 * fichier absent ou illisible résout en `{ pwa: false }` — jamais `null` —
 * pour que la garde du service worker reste fermée même quand
 * l'informaticien du cabinet a supprimé ou cassé le fichier.
 */
export const cabinetReady: Promise<CabinetConfig | null> = (async () => {
  if (typeof window === 'undefined' || estHotePublic()) return null
  try {
    const res = await fetch('/cabinet.json', { cache: 'no-cache' })
    if (!res.ok) {
      console.warn('VellumPDF : /cabinet.json introuvable — identité par défaut, PWA désactivée.')
      return (config = { pwa: false })
    }
    const data = (await res.json()) as CabinetConfig
    if (typeof data !== 'object' || data === null) throw new Error('format inattendu')
    config = data
    if (data.variables) applyVariables(data.variables)
    listeners.forEach((fn) => fn())
    return config
  } catch (err) {
    // Fichier présent mais invalide (virgule finale, BOM…) : le signaler,
    // sinon le support reçoit un « le logo ne s'affiche pas » indiagnosticable.
    console.warn('VellumPDF : cabinet.json illisible — identité par défaut, PWA désactivée.', err)
    return (config = { pwa: false })
  }
})()

export function getCabinetConfig(): CabinetConfig | null {
  return config
}

export function subscribeCabinet(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
