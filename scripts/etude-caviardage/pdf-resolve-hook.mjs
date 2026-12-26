/**
 * Crochet de résolution ESM (Node `module.register`, voir
 * `charger-detecteur.mjs`) : redirige la SEULE instruction
 * `import { getPdfJs, openPdfJsDoc, renderPageToCanvas } from './pdf'` de
 * `src/lib/rectanglenoir.ts` vers `node-pdf-shim.mjs`, sans toucher au
 * fichier source. Tout le reste (imports de pdfjs-dist, @napi-rs/canvas,
 * node:url…) suit la résolution normale de Node.
 *
 * Les deux URL comparées/renvoyées sont fournies par `register(...,
 * { data })` plutôt que codées en dur ici, pour rester correctes même si le
 * dépôt est déplacé.
 *
 * Le spécificateur observé ici est `./pdf.ts`, pas `./pdf` : le chargeur de
 * `tsx` réécrit d'abord le texte source pour ajouter l'extension explicite
 * qu'exige la résolution ESM de Node, AVANT que ce spécificateur n'atteigne
 * la chaîne de crochets `resolve`. On accepte donc les deux formes.
 */
let cheminRectanglenoir = null
let cheminShim = null

export function initialize(data) {
  cheminRectanglenoir = data.cheminRectanglenoir
  cheminShim = data.cheminShim
}

export async function resolve(specifier, context, nextResolve) {
  const viseLePdfDuSite = specifier === './pdf' || specifier === './pdf.ts'
  if (viseLePdfDuSite && context.parentURL === cheminRectanglenoir) {
    return nextResolve(cheminShim, context)
  }
  return nextResolve(specifier, context)
}
