import { test } from 'node:test'
import assert from 'node:assert/strict'
import { traiterPixels, type ScanOptions } from '../src/lib/scan.ts'

const L = 600
const H = 800
type Couleur = [number, number, number]

/** Page fabriquée : `papier(x, y)` donne le fond, des barres de 4 px tiennent lieu de texte. */
function page(papier: (x: number, y: number) => Couleur, encre = 0.15): Uint8ClampedArray {
  const d = new Uint8ClampedArray(L * H * 4)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < L; x++) {
      const trait = x > 60 && x < L - 60 && y > 80 && y < 400 && y % 16 < 4 && x % 12 < 7
      const f = trait ? encre : 1
      const p = papier(x, y)
      const i = (y * L + x) * 4
      for (let c = 0; c < 3; c++) d[i + c] = p[c] * f
      d[i + 3] = 255
    }
  }
  return d
}
const lum = (d: Uint8ClampedArray, x: number, y: number) => {
  const i = (y * L + x) * 4
  return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
}
const opts = (o: Partial<ScanOptions> = {}): ScanOptions => ({
  mode: 'couleur',
  intensite: 'normal',
  nettete: true,
  ...o,
})
/** Ombre portée à droite, avec une pénombre de 40 px. */
const ombre = (x: number): number => 1 - 0.65 * Math.min(1, Math.max(0, (x - 380) / 40))

test('une ombre portée disparaît et le texte qu’elle couvrait reste noir', () => {
  for (const mode of ['couleur', 'gris', 'nb'] as const) {
    const d = page((x) => [245 * ombre(x), 243 * ombre(x), 238 * ombre(x)])
    traiterPixels(d, L, H, opts({ mode }))
    assert.ok(lum(d, 100, 600) > 235, `${mode} : papier éclairé blanc`)
    assert.ok(lum(d, 560, 600) > 235, `${mode} : papier à l’ombre blanc`)
    assert.ok(lum(d, 482, 162) < 70, `${mode} : texte à l’ombre noir`)
  }
})

test('une image imprimée, en couleur ou grise, n’est pas blanchie', () => {
  for (const photo of [[70, 100, 150], [95, 95, 95]] as Couleur[]) {
    const d = page((x, y) => (x > 150 && x < 450 && y > 480 && y < 700 ? photo : [250, 250, 248]))
    traiterPixels(d, L, H, opts())
    assert.ok(lum(d, 300, 590) < 130, `photo ${photo} : ${lum(d, 300, 590)}`)
    assert.ok(lum(d, 60, 590) > 240)
  }
})

test('une page presque vide ne voit pas son grain devenir du texte', () => {
  for (const mode of ['couleur', 'nb'] as const) pageVide(mode)
})

function pageVide(mode: ScanOptions['mode']): void {
  let g = 7
  const d = new Uint8ClampedArray(L * H * 4)
  for (let i = 0; i < d.length; i += 4) {
    g = (g * 1103515245 + 12345) % 2147483648
    d[i] = d[i + 1] = d[i + 2] = 225 + (g % 17) - 8
    d[i + 3] = 255
  }
  traiterPixels(d, L, H, opts({ mode }))
  let sombres = 0
  for (let i = 0; i < d.length; i += 4) if (d[i] < 180) sombres++
  assert.ok(sombres < (L * H) / 1000, `${mode} : ${sombres} pixels sombres`)
}

test('une encre pâle est renforcée', () => {
  const d = page(() => [228, 226, 222], 0.72)
  const avant = lum(d, 100, 162)
  traiterPixels(d, L, H, opts())
  // De 163 à moins de 110 sur un papier blanc : le contraste fait plus que doubler.
  assert.ok(avant > 150 && lum(d, 100, 162) < 110, `${avant} → ${lum(d, 100, 162)}`)
})
