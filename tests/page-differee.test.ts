import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chargerAvecReprise } from '../src/lib/page-differee.ts'

const enAttente = Symbol('en attente')
const ouAttente = <T>(p: Promise<T>) =>
  Promise.race([p, new Promise((r) => setTimeout(() => r(enAttente), 60))])

test('un script qui échoue une fois est redemandé', async () => {
  let essais = 0
  const charger = async () => {
    essais += 1
    if (essais === 1) throw new Error('réseau')
    return 'module'
  }
  assert.equal(await chargerAvecReprise(charger, () => false, [1, 1]), 'module')
  assert.equal(essais, 2)
})

test('hors de la page prérendue, l’échec remonte au filet d’erreur', async () => {
  const charger = () => Promise.reject(new Error('introuvable'))
  await assert.rejects(chargerAvecReprise(charger, () => false, [1, 1]), /introuvable/)
})

test('sur la page prérendue, l’échec laisse le contenu en place', async () => {
  const ecoutes: string[] = []
  Object.assign(globalThis, { document: { addEventListener: (t: string) => ecoutes.push(t) } })
  const charger = () => Promise.reject(new Error('introuvable'))
  assert.equal(await ouAttente(chargerAvecReprise(charger, () => true, [1, 1])), enAttente)
  assert.deepEqual(ecoutes, ['pointerdown', 'keydown', 'dragenter'])
})
