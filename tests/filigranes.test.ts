import test from 'node:test'
import assert from 'node:assert/strict'
import { PDFDocument, PDFName, StandardFonts, degrees, rgb } from 'pdf-lib'
import { analyserFiligranes, retirerFiligranes } from '../src/lib/watermark.ts'

/**
 * Une page par teinte, posée comme le font les scanners : même nom d'image
 * (/Im0) et même suite d'instructions partout, seul l'objet appelé change.
 */
async function document(teintes: number[], matrice = '595 0 0 842 0 0') {
  const doc = await PDFDocument.create()
  for (const t of teintes) {
    const page = doc.addPage([595, 842])
    const image = doc.context.flateStream(new Uint8Array(400).fill(t), {
      Type: 'XObject',
      Subtype: 'Image',
      Width: 20,
      Height: 20,
      ColorSpace: 'DeviceGray',
      BitsPerComponent: 8,
    })
    const ressources = page.node.Resources()!
    ressources.set(PDFName.of('XObject'), doc.context.obj({ Im0: doc.context.register(image) }))
    page.node.set(
      PDFName.of('Contents'),
      doc.context.register(doc.context.flateStream(`q ${matrice} cm /Im0 Do Q`)),
    )
  }
  return doc
}

test('les pages d’un document numérisé ne sont pas prises pour un filigrane', async () => {
  const { candidates } = await analyserFiligranes(await (await document([40, 200])).save())
  assert.deepEqual(candidates, [])
})

test('un filigrane posé sur un document numérisé reste détecté, seul', async () => {
  const doc = await document([40, 200])
  const police = await doc.embedFont(StandardFonts.Helvetica)
  for (const page of doc.getPages()) {
    page.drawText('CONFIDENTIEL', {
      x: 90,
      y: 250,
      size: 60,
      font: police,
      color: rgb(0.7, 0.7, 0.7),
      rotate: degrees(45),
    })
  }
  const { candidates } = await analyserFiligranes(await doc.save())
  assert.deepEqual(candidates.map((c) => [c.label, c.pages]), [['CONFIDENTIEL', [0, 1]]])
})

test('un logo identique rangé sous deux références est toujours repéré', async () => {
  const doc = await document([90, 90], '80 0 0 80 20 20')
  const { candidates } = await analyserFiligranes(await doc.save())
  assert.equal(candidates.length, 1)
  assert.deepEqual(candidates[0].pages, [0, 1])
})

test('une mention en diagonale est repérée même sur une page unique', async () => {
  const doc = await document([40])
  const police = await doc.embedFont(StandardFonts.Helvetica)
  const page = doc.getPage(0)
  page.drawText('Facture no 12', { x: 50, y: 780, size: 12, font: police })
  page.drawText('Marge verticale', { x: 20, y: 300, size: 9, font: police, rotate: degrees(90) })
  page.drawText('BROUILLON', { x: 90, y: 250, size: 60, font: police, rotate: degrees(45) })
  const octets = await doc.save()
  const { candidates } = await analyserFiligranes(octets)
  assert.deepEqual(candidates.map((c) => c.label), ['BROUILLON'])
  const apres = await analyserFiligranes(await retirerFiligranes(octets, candidates))
  assert.deepEqual(apres.candidates, [])
})
