/**
 * Version Node de `src/lib/pdf.ts`, réduite à ce qu'importent les modules
 * testés ici (inspect, rectanglenoir, attachments, controle-envoi). Le rendu
 * et l'ouverture viennent du shim de l'étude caviardage, déjà éprouvé
 * (scripts/etude-caviardage/node-pdf-shim.mjs) ; `loadPdf`, `savePdf` et
 * `closePdfJsDoc` recopient la version du site.
 */
import { looksEncrypted } from '../../src/lib/qpdf.ts'

export { getPdfJs, openPdfJsDoc, renderPageToCanvas } from '../../scripts/etude-caviardage/node-pdf-shim.mjs'

export async function loadPdf(bytes) {
  if (looksEncrypted(bytes)) throw new Error('PDF_ENCRYPTED: document chiffré (encrypted)')
  const { PDFDocument } = await import('pdf-lib')
  return PDFDocument.load(bytes)
}

export async function savePdf(doc) {
  return doc.save({ useObjectStreams: true })
}

export async function closePdfJsDoc(doc) {
  await doc?.loadingTask?.destroy()
}
