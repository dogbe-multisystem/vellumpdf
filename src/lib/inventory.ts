/**
 * Inventaire de plusieurs PDF : une ligne par fichier, pensée pour un export
 * CSV ou Excel (voir `versCsv`/`versXlsx` dans office.ts). Lu exclusivement
 * avec pdf.js plutôt que pdf-lib : pdf.js déchiffre les documents protégés
 * sans mot de passe d'ouverture (permissions seules), ce que pdf-lib ne fait
 * jamais — un cas fréquent dans un lot de fichiers réels.
 */
import { closePdfJsDoc, openPdfJsDoc } from './pdf'
import { looksEncrypted } from './qpdf'
import type { Feuille } from './office'

export interface InventoryRow {
  fileName: string
  size: number
  /** `null` quand le fichier n'a pas pu être ouvert (mot de passe requis, fichier invalide). */
  pageCount: number | null
  pageFormat: string
  title: string
  author: string
  creationDate: Date | null
  encrypted: boolean
  hasTextLayer: boolean
  attachmentsCount: number
  readable: boolean
}

interface FormatConnu {
  label: string
  w: number
  h: number
}

/** Dimensions en points (72 pt/pouce), portrait. */
const FORMATS_CONNUS: FormatConnu[] = [
  { label: 'A4', w: 595, h: 842 },
  { label: 'A3', w: 842, h: 1191 },
  { label: 'A5', w: 420, h: 595 },
  { label: 'Letter', w: 612, h: 792 },
  { label: 'Legal', w: 612, h: 1008 },
]
const TOLERANCE_PT = 3

/** Nom du format standard le plus proche, orientation comprise, sinon les dimensions brutes. */
export function formatDePage(width: number, height: number): string {
  const w = Math.round(width)
  const h = Math.round(height)
  for (const f of FORMATS_CONNUS) {
    const paysage = w > h
    const [fw, fh] = paysage ? [f.h, f.w] : [f.w, f.h]
    if (Math.abs(w - fw) <= TOLERANCE_PT && Math.abs(h - fh) <= TOLERANCE_PT) {
      return paysage ? `${f.label} (paysage)` : f.label
    }
  }
  return `${w}×${h} pt`
}

/** Date PDF « D:20240115120000+01'00' » -> Date, ou `null` si absente ou illisible. */
export function parseDatePdf(brut: string | undefined | null): Date | null {
  if (!brut) return null
  const m = /^D:(\d{4})(\d{2})?(\d{2})?(\d{2})?(\d{2})?(\d{2})?/.exec(brut)
  if (!m) return null
  const [, y, mo = '01', d = '01', h = '00', mi = '00', s = '00'] = m
  const date = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s))
  return Number.isNaN(date.getTime()) ? null : date
}

/** Nombre de pages sondées à la recherche d'une couche texte, avant de conclure à son absence. */
const PAGES_SONDEES_TEXTE = 5

/** Inventorie un fichier : jamais d'exception, un fichier illisible renvoie une ligne « vide ». */
export async function inspecterPourInventaire(
  bytes: Uint8Array,
  fileName: string,
): Promise<InventoryRow> {
  const ligne: InventoryRow = {
    fileName,
    size: bytes.byteLength,
    pageCount: null,
    pageFormat: '—',
    title: '',
    author: '',
    creationDate: null,
    encrypted: looksEncrypted(bytes),
    hasTextLayer: false,
    attachmentsCount: 0,
    readable: false,
  }

  let doc
  try {
    doc = await openPdfJsDoc(bytes)
  } catch {
    // Mot de passe requis, fichier corrompu ou non-PDF : la ligne reste
    // renseignée avec ce qui est connu sans ouverture (nom, taille, chiffré).
    return ligne
  }

  try {
    ligne.pageCount = doc.numPages

    if (doc.numPages > 0) {
      const page = await doc.getPage(1)
      const [x0, y0, x1, y1] = page.view as [number, number, number, number]
      ligne.pageFormat = formatDePage(x1 - x0, y1 - y0)
    }

    const meta = await doc.getMetadata().catch(() => null)
    const info = (meta?.info ?? {}) as Record<string, unknown>
    ligne.title = typeof info.Title === 'string' ? info.Title : ''
    ligne.author = typeof info.Author === 'string' ? info.Author : ''
    ligne.creationDate = parseDatePdf(typeof info.CreationDate === 'string' ? info.CreationDate : null)

    for (let i = 0; i < Math.min(doc.numPages, PAGES_SONDEES_TEXTE); i++) {
      // eslint-disable-next-line no-await-in-loop
      const page = await doc.getPage(i + 1)
      // eslint-disable-next-line no-await-in-loop
      const contenu = await page.getTextContent()
      if (contenu.items.some((it: { str?: string }) => (it.str ?? '').trim() !== '')) {
        ligne.hasTextLayer = true
        break
      }
    }

    const attachments = await doc.getAttachments().catch(() => null)
    ligne.attachmentsCount = attachments ? attachments.size : 0

    ligne.readable = true
  } finally {
    await closePdfJsDoc(doc)
  }

  return ligne
}

export interface InventoryLabels {
  headers: string[]
  yes: string
  no: string
  unknown: string
  sheetName: string
  formatDate: (d: Date) => string
}

/** Construit la feuille (CSV ou Excel, voir office.ts) correspondant à l'inventaire. */
export function feuilleInventaire(lignes: InventoryRow[], t: InventoryLabels): Feuille {
  const rangees: string[][] = [t.headers]
  for (const l of lignes) {
    rangees.push([
      l.fileName,
      l.pageCount !== null ? String(l.pageCount) : t.unknown,
      String(l.size),
      l.pageFormat,
      l.title,
      l.author,
      l.creationDate ? t.formatDate(l.creationDate) : '',
      l.encrypted ? t.yes : t.no,
      l.hasTextLayer ? t.yes : t.no,
      String(l.attachmentsCount),
    ])
  }
  return { nom: t.sheetName, rangees }
}
