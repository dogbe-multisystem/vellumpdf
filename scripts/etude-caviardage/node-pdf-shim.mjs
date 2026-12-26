/**
 * Adaptation Node des trois fonctions de `src/lib/pdf.ts` dont dépend
 * `src/lib/rectanglenoir.ts` (le détecteur de faux caviardage utilisé par
 * vellumpdf.ch/en/black-box) : `getPdfJs`, `openPdfJsDoc`,
 * `renderPageToCanvas`. Rien d'autre n'est réécrit — `rectanglenoir.ts`
 * lui-même est chargé tel quel, sans copie ni modification (voir
 * `charger-detecteur.mjs` et `pdf-resolve-hook.mjs`).
 *
 * Transcription fidèle, en JS simple (pas de types à effacer), du même
 * changement déjà fait — et déjà éprouvé par les tests `npm test` du dépôt
 * public — pour `vellum-engine/src/pdf.ts` par
 * `vellum-pdf/scripts/sync-engine.mjs` (fonction `transformPdf`). Trois
 * différences avec la version navigateur :
 *   - `getPdfJs` charge le build "legacy" Node de pdf.js (sans Worker DOM) ;
 *   - `openPdfJsDoc` sert les polices standard / cmaps / wasm de pdf.js
 *     depuis les chemins de fichiers réels du paquet npm installé, plutôt
 *     que depuis `/pdfjs/` (chemin servi par le site) ;
 *   - `renderPageToCanvas` peint sur un canvas `@napi-rs/canvas` (déjà
 *     présent dans node_modules) plutôt que sur un `<canvas>` du DOM.
 */
import { createCanvas } from '@napi-rs/canvas'
import { fileURLToPath } from 'node:url'

let pdfjsPromise = null

/** Charge pdf.js — build "legacy" Node, sans worker DOM. */
export function getPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist/legacy/build/pdf.mjs').then((pdfjs) => {
      // Réduit le bruit console (avertissements internes de pdf.js sur des
      // PDF mal formés) : ce sont des diagnostics de structure, jamais un
      // extrait du texte de la page — ça ne change rien à la règle « jamais
      // le texte », seulement au confort de lecture des journaux.
      pdfjs.setVerbosityLevel?.(pdfjs.VerbosityLevel?.ERRORS ?? 0)
      return pdfjs
    })
  }
  return pdfjsPromise
}

let baseRessourcesPdfjs = null

/**
 * pdfjs-dist n'a pas de champ "exports" dans son package.json : ses
 * sous-dossiers (cmaps/, standard_fonts/, wasm/) restent résolvables tels
 * quels depuis node_modules.
 */
function ressourcesPdfjs() {
  if (!baseRessourcesPdfjs) {
    baseRessourcesPdfjs = new URL('.', import.meta.resolve('pdfjs-dist/package.json'))
  }
  return baseRessourcesPdfjs
}

/** Équivalent Node de `openPdfJsDoc` (src/lib/pdf.ts) : mêmes options, chemins de fichiers réels. */
export async function openPdfJsDoc(bytes, password) {
  const pdfjs = await getPdfJs()
  const base = ressourcesPdfjs()
  return pdfjs.getDocument({
    data: bytes.slice(),
    standardFontDataUrl: fileURLToPath(new URL('standard_fonts/', base)),
    cMapUrl: fileURLToPath(new URL('cmaps/', base)),
    cMapPacked: true,
    wasmUrl: fileURLToPath(new URL('wasm/', base)),
    ...(password ? { password } : {}),
  }).promise
}

/** Équivalent Node de `renderPageToCanvas` (src/lib/pdf.ts), via @napi-rs/canvas. */
export async function renderPageToCanvas(pdfjsDoc, pageIndex, scale, opts = {}) {
  const page = await pdfjsDoc.getPage(pageIndex + 1)
  const viewport = page.getViewport({ scale })
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height))
  const ctx = canvas.getContext('2d')
  opts.preRender?.(canvas, ctx)
  await page.render({ canvas, canvasContext: ctx, viewport, intent: 'print' }).promise
  return { canvas, width: canvas.width, height: canvas.height }
}
