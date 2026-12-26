/**
 * Crochet de résolution ESM pour charger les modules de `src/lib/` sous Node,
 * sans les modifier :
 *  - `./pdf` (la version navigateur, worker et chemins /pdfjs/) est remplacé
 *    par `pdf-node.mjs` ;
 *  - un import relatif sans extension (`./inspect`), que Vite résout seul,
 *    reçoit son `.ts`.
 */
const SRC = new URL('../../src/', import.meta.url).href
const SHIM = new URL('./pdf-node.mjs', import.meta.url).href

export async function resolve(specifier, context, nextResolve) {
  const parent = context.parentURL ?? ''
  if (parent.startsWith(SRC) && specifier.startsWith('.')) {
    if (specifier === './pdf' || specifier === './pdf.ts') return nextResolve(SHIM, context)
    if (!/\.[cm]?[jt]s$/.test(specifier)) return nextResolve(`${specifier}.ts`, context)
  }
  return nextResolve(specifier, context)
}
