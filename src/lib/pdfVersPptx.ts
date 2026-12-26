/**
 * PDF vers PowerPoint, entièrement dans le navigateur.
 *
 * Chaque page choisie devient une diapositive au format de la page, occupée
 * par une image nette de la page (pdf.js), et le texte de la page est repris
 * dans les notes du présentateur. Le texte n'est donc pas modifiable dans la
 * diapositive : c'est dit dans l'outil. En échange, la mise en page est
 * rendue à l'identique, polices et graphiques compris, sans serveur.
 *
 * pptxgenjs n'est chargé qu'ici, à la demande.
 */
import { closePdfJsDoc, openPdfJsDoc, renderPageToCanvas } from './pdf'

export const TYPE_PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'

export type QualitePptx = 'standard' | 'haute'

/** Points par pouce du rendu des pages, selon la qualité choisie. */
const DPI: Record<QualitePptx, number> = { standard: 150, haute: 220 }

export interface OptionsPptx {
  pages: number[]
  qualite: QualitePptx
  /** Reprendre le texte de chaque page dans les notes du présentateur. */
  notes: boolean
  onPage?: (fait: number, total: number) => void
}

function canvasVersDataUrl(canvas: HTMLCanvasElement): string {
  return canvas.toDataURL('image/jpeg', 0.9)
}

export async function pdfVersPptx(octets: Uint8Array, options: OptionsPptx): Promise<Blob> {
  const { default: PptxGenJS } = await import('pptxgenjs')
  const doc = await openPdfJsDoc(octets)
  try {
    const pptx = new PptxGenJS()
    // Format de la première page choisie : un diaporama n'a qu'un format.
    const premiere = await doc.getPage(options.pages[0] + 1)
    const vue = premiere.getViewport({ scale: 1 })
    const largeurPouces = vue.width / 72
    const hauteurPouces = vue.height / 72
    pptx.defineLayout({ name: 'VELLUMPDF', width: largeurPouces, height: hauteurPouces })
    pptx.layout = 'VELLUMPDF'

    for (const [n, index] of options.pages.entries()) {
      options.onPage?.(n + 1, options.pages.length)
      const page = await doc.getPage(index + 1)
      const base = page.getViewport({ scale: 1 })
      const { canvas } = await renderPageToCanvas(doc, index, DPI[options.qualite] / 72)
      const diapo = pptx.addSlide()
      // Page d'un autre format que la première : ajustée et centrée, sans
      // déformation.
      const echelle = Math.min(largeurPouces / (base.width / 72), hauteurPouces / (base.height / 72))
      const l = (base.width / 72) * echelle
      const h = (base.height / 72) * echelle
      diapo.addImage({
        data: canvasVersDataUrl(canvas),
        x: (largeurPouces - l) / 2,
        y: (hauteurPouces - h) / 2,
        w: l,
        h,
      })
      if (options.notes) {
        const contenu = await page.getTextContent()
        const texte = contenu.items
          .map((it: { str?: string; hasEOL?: boolean }) => (it.str ?? '') + (it.hasEOL ? '\n' : ' '))
          .join('')
          .replace(/[ \t]+\n/g, '\n')
          .trim()
        if (texte) diapo.addNotes(texte)
      }
      canvas.width = 0
      canvas.height = 0
    }
    const brut = (await pptx.write({ outputType: 'blob' })) as Blob
    // pptxgenjs livre un blob « application/zip » : on lui donne le type
    // PowerPoint, pour que le système propose la bonne application.
    return new Blob([brut], { type: TYPE_PPTX })
  } finally {
    await closePdfJsDoc(doc)
  }
}
