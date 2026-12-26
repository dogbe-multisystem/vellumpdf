import { openPdfJsDoc, renderPageToCanvas } from './pdf'

/**
 * Comparaison de deux versions d'un PDF, entièrement locale.
 * Deux lectures complémentaires :
 *  - textuelle : diff mot à mot (algorithme LCS) pour dire CE QUI a changé ;
 *  - visuelle : comparaison pixel par pixel pour montrer OÙ ça a changé,
 *    y compris sur des éléments non textuels (logo, tableau, signature).
 */

export type DiffOp = 'egal' | 'ajout' | 'suppression'

export interface DiffToken {
  op: DiffOp
  text: string
}

export interface PageTextDiff {
  pageIndex: number
  tokens: DiffToken[]
  ajouts: number
  suppressions: number
}

/** Extrait le texte de chaque page d'un PDF. */
export async function extractPagesText(bytes: Uint8Array): Promise<string[]> {
  const doc = await openPdfJsDoc(bytes)
  const pages: string[] = []
  for (let i = 0; i < doc.numPages; i++) {
    const page = await doc.getPage(i + 1)
    const tc = await page.getTextContent()
    const text = (tc.items as { str?: string }[])
      .map((it) => it.str ?? '')
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
    pages.push(text)
  }
  // destroy() et non cleanup() : seul destroy() termine le Web Worker.
  await doc.loadingTask.destroy()
  return pages
}

/**
 * Diff mot à mot par plus longue sous-séquence commune.
 * Bornée à 1200 mots par côté : au-delà, la matrice devient trop lourde
 * pour rester fluide dans le navigateur, on se rabat sur un diff de lignes.
 */
export function diffWords(avant: string, apres: string): DiffToken[] {
  const a = avant ? avant.split(' ') : []
  const b = apres ? apres.split(' ') : []
  if (a.length === 0 && b.length === 0) return []
  if (a.length > 1200 || b.length > 1200) return diffCoarse(a, b)

  // Matrice LCS
  const n = a.length
  const m = b.length
  const dp: Uint32Array[] = Array.from(
    { length: n + 1 },
    () => new Uint32Array(m + 1),
  )
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] =
        a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }

  const out: DiffToken[] = []
  const push = (op: DiffOp, text: string) => {
    const last = out[out.length - 1]
    if (last && last.op === op) last.text += ' ' + text
    else out.push({ op, text })
  }
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      push('egal', a[i])
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      push('suppression', a[i])
      i++
    } else {
      push('ajout', b[j])
      j++
    }
  }
  while (i < n) push('suppression', a[i++])
  while (j < m) push('ajout', b[j++])
  return out
}

/** Repli pour les pages très denses : compare des blocs de 20 mots. */
function diffCoarse(a: string[], b: string[]): DiffToken[] {
  const out: DiffToken[] = []
  const size = 20
  const max = Math.max(a.length, b.length)
  for (let k = 0; k < max; k += size) {
    const ba = a.slice(k, k + size).join(' ')
    const bb = b.slice(k, k + size).join(' ')
    if (ba === bb) {
      if (ba) out.push({ op: 'egal', text: ba })
    } else {
      if (ba) out.push({ op: 'suppression', text: ba })
      if (bb) out.push({ op: 'ajout', text: bb })
    }
  }
  return out
}

/** Compare le texte de deux documents, page par page. */
export function comparePagesText(
  avant: string[],
  apres: string[],
): PageTextDiff[] {
  const total = Math.max(avant.length, apres.length)
  const out: PageTextDiff[] = []
  for (let i = 0; i < total; i++) {
    const tokens = diffWords(avant[i] ?? '', apres[i] ?? '')
    out.push({
      pageIndex: i,
      tokens,
      ajouts: tokens.filter((t) => t.op === 'ajout').length,
      suppressions: tokens.filter((t) => t.op === 'suppression').length,
    })
  }
  return out
}

export interface PageVisualDiff {
  pageIndex: number
  /** Aperçu de la version après, zones modifiées surlignées. */
  dataUrl: string
  /**
   * Part de la page ayant changé, en pourcentage (1 décimale).
   * Une correction de quelques mots pèse < 0,1 % : ne jamais s'en servir
   * pour décider si la page a changé — utiliser `modifiee`.
   */
  pourcentModifie: number
  /** Nombre de pixels différents. */
  pixelsModifies: number
  /** Vrai dès qu'une différence visible existe. */
  modifiee: boolean
  /** La page n'existe que dans l'un des deux documents. */
  seulementDans?: 'avant' | 'apres'
}

/**
 * Compare visuellement les pages et produit un aperçu annoté.
 * Les zones différentes sont teintées en or translucide.
 */
export async function compareVisual(
  bytesAvant: Uint8Array,
  bytesApres: Uint8Array,
  opts: { scale?: number; onProgress?: (i: number, total: number) => void } = {},
): Promise<PageVisualDiff[]> {
  const { scale = 1.5, onProgress } = opts
  const docA = await openPdfJsDoc(bytesAvant)
  const docB = await openPdfJsDoc(bytesApres)
  const total = Math.max(docA.numPages, docB.numPages)
  const out: PageVisualDiff[] = []

  for (let i = 0; i < total; i++) {
    onProgress?.(i, total)
    const dansA = i < docA.numPages
    const dansB = i < docB.numPages

    if (!dansA || !dansB) {
      const src = dansB ? docB : docA
      const { canvas } = await renderPageToCanvas(src, i, scale)
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = dansB ? 'rgba(194,160,92,0.22)' : 'rgba(185,28,28,0.18)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      out.push({
        pageIndex: i,
        dataUrl: canvas.toDataURL('image/png'),
        pourcentModifie: 100,
        pixelsModifies: canvas.width * canvas.height,
        modifiee: true,
        seulementDans: dansB ? 'apres' : 'avant',
      })
      continue
    }

    const a = await renderPageToCanvas(docA, i, scale)
    const b = await renderPageToCanvas(docB, i, scale)
    const w = Math.max(a.canvas.width, b.canvas.width)
    const h = Math.max(a.canvas.height, b.canvas.height)

    const norm = (r: { canvas: HTMLCanvasElement }) => {
      if (r.canvas.width === w && r.canvas.height === h) return r.canvas
      const c = document.createElement('canvas')
      c.width = w
      c.height = h
      const cx = c.getContext('2d')!
      cx.fillStyle = '#fff'
      cx.fillRect(0, 0, w, h)
      cx.drawImage(r.canvas, 0, 0)
      return c
    }
    const ca = norm(a)
    const cb = norm(b)
    const da = ca.getContext('2d')!.getImageData(0, 0, w, h)
    const db = cb.getContext('2d')!.getImageData(0, 0, w, h)

    // Marque les pixels différents sur une copie de la version « après ».
    const outCanvas = document.createElement('canvas')
    outCanvas.width = w
    outCanvas.height = h
    const octx = outCanvas.getContext('2d')!
    octx.drawImage(cb, 0, 0)
    const overlay = octx.getImageData(0, 0, w, h)

    let diffs = 0
    const SEUIL = 32
    for (let p = 0; p < da.data.length; p += 4) {
      const ecart =
        Math.abs(da.data[p] - db.data[p]) +
        Math.abs(da.data[p + 1] - db.data[p + 1]) +
        Math.abs(da.data[p + 2] - db.data[p + 2])
      if (ecart > SEUIL) {
        diffs++
        // Teinte or, en préservant la lisibilité du contenu.
        overlay.data[p] = Math.min(255, overlay.data[p] * 0.45 + 194 * 0.55)
        overlay.data[p + 1] = Math.min(255, overlay.data[p + 1] * 0.45 + 160 * 0.55)
        overlay.data[p + 2] = Math.min(255, overlay.data[p + 2] * 0.45 + 92 * 0.55)
      }
    }
    octx.putImageData(overlay, 0, 0)

    // Seuil de bruit : quelques pixels isolés viennent de l'anticrénelage.
    const modifiee = diffs > 40
    out.push({
      pageIndex: i,
      dataUrl: outCanvas.toDataURL('image/png'),
      pourcentModifie: Math.round((diffs / (w * h)) * 1000) / 10,
      pixelsModifies: diffs,
      modifiee,
    })
  }

  // destroy() et non cleanup() : seul destroy() termine les Web Workers.
  await docA.loadingTask.destroy()
  await docB.loadingTask.destroy()
  return out
}
