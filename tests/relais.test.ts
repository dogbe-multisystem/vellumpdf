import test from 'node:test'
import assert from 'node:assert/strict'
import {
  confierDernierDepot,
  fichierEnAttente,
  noterDernierDepot,
  reprendre,
} from '../src/lib/relais.ts'

test('un lien « passez par l’OCR » emporte le fichier déjà déposé', () => {
  confierDernierDepot('/outils/ocr')
  assert.equal(fichierEnAttente(), null, 'rien à confier tant que rien n’est déposé')

  const scan = new File(['%PDF-'], 'scan.pdf', { type: 'application/pdf' })
  noterDernierDepot(scan)
  assert.equal(fichierEnAttente(), null, 'déposer un fichier ne le confie à personne')

  confierDernierDepot('/de/outils/ocr')
  assert.deepEqual(fichierEnAttente(), { file: scan, cible: '/de/outils/ocr' })
  assert.equal(reprendre(), scan)
  assert.equal(fichierEnAttente(), null, 'repris une seule fois')
})
