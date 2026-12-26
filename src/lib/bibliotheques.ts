/**
 * Chargement différé des bibliothèques lourdes de traitement.
 *
 * pdf-lib (avec ses polices standard, pako et UPNG : ~420 Ko, 172 Ko
 * compressés) et JSZip étaient importés en tête des modules de traitement,
 * donc téléchargés et analysés dès l'arrivée sur une page d'outil, avant tout
 * dépôt de fichier — pour rien si le visiteur repart, et en concurrence avec
 * l'hydratation de la page. Ils ne sont désormais chargés qu'au premier
 * usage, comme pdf.js, Tesseract et Three.js le sont déjà.
 *
 * Usage, dans une fonction asynchrone :
 *   const { PDFDocument, rgb } = await chargerPdfLib()
 *   const JSZip = await chargerJszip()
 *
 * Les types restent importés statiquement (`import type { PDFDocument } from
 * 'pdf-lib'`) : ils ne pèsent rien à l'exécution.
 *
 * ToolShell lance `prechargerTraitement()` au premier geste ou après 3,5 s : la
 * bibliothèque est en général déjà là quand le premier fichier arrive, sans
 * avoir gêné le premier affichage.
 */
export const chargerPdfLib = () => import('pdf-lib')

export const chargerJszip = () => import('jszip').then((m) => m.default)

/** Précharge pdf-lib sans bloquer ; les erreurs réseau sont ignorées ici (rejouées à l'usage). */
export function prechargerTraitement(): void {
  chargerPdfLib().catch(() => undefined)
}
