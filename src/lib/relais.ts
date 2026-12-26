/**
 * Relais entre deux outils : « continuer avec ce document ».
 *
 * Le résultat d'un outil est gardé en mémoire dans l'onglet, puis repris par
 * la zone de dépôt de l'outil suivant, sans nouveau téléchargement ni nouveau
 * dépôt — le geste central d'iLovePDF et de Smallpdf, qui chez eux fait
 * repasser le fichier par leurs serveurs. Ici il ne quitte pas la mémoire de
 * la page : rien n'est écrit sur le disque ni dans le stockage du navigateur,
 * et un rechargement l'efface.
 *
 * Le fichier est capté au moment où l'outil appelle `downloadBlob` : l'écran
 * de résultat arme la capture, déclenche le téléchargement habituel, et
 * `downloadBlob` remet le fichier au relais au lieu de l'enregistrer. Ainsi
 * les 48 écrans de résultat en profitent sans que chaque outil ait à exposer
 * son fichier.
 */

/** Chemin de l'outil visé, tant qu'une capture est armée. */
let captureVers: string | null = null
let enAttente: { file: File; cible: string | null } | null = null

/** Événement émis quand un fichier vient d'être capté. */
export const EVENEMENT_RELAIS = 'vellum:relais'

/**
 * Arme la capture du prochain téléchargement. `cible` : chemin de l'outil
 * suivant, ou `null` pour « un autre outil » (le fichier attend alors d'être
 * repris par n'importe quelle zone de dépôt).
 */
export function armerCapture(cible: string | null): void {
  captureVers = cible ?? ''
  // Un outil qui ne passerait pas par downloadBlob ne doit pas laisser la
  // capture armée : le prochain vrai téléchargement partirait au relais.
  setTimeout(() => {
    if (captureVers === (cible ?? '')) captureVers = null
  }, 2000)
}

/** Appelé par downloadBlob : garde le fichier si une capture est armée. */
export function capter(blob: Blob, nom: string): boolean {
  if (captureVers === null) return false
  const cible = captureVers || null
  captureVers = null
  enAttente = { file: new File([blob], nom, { type: blob.type || 'application/pdf' }), cible }
  window.dispatchEvent(new CustomEvent(EVENEMENT_RELAIS, { detail: { cible } }))
  return true
}

/** Le fichier en attente, sans le retirer du relais. */
export function fichierEnAttente(): { file: File; cible: string | null } | null {
  return enAttente
}

/** Retire et renvoie le fichier en attente : un seul outil le reprend. */
export function reprendre(): File | null {
  const f = enAttente?.file ?? null
  enAttente = null
  return f
}

let dernierDepot: File | null = null

/** Noté par FileDropzone : le dernier fichier accepté sur la page. */
export function noterDernierDepot(file: File): void {
  dernierDepot = file
}

/**
 * Remet le dernier fichier déposé à l'outil dont on suit le lien — « ce
 * document est un scan, passez d'abord par l'OCR » n'oblige plus à le choisir
 * une seconde fois. `cible` : chemin de l'outil visé.
 */
export function confierDernierDepot(cible: string): void {
  if (dernierDepot) enAttente = { file: dernierDepot, cible }
}
