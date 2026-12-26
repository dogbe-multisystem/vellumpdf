/**
 * Tests du calcul de la facture suisse (src/lib/facture.ts).
 * Lancer : `npm test`.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  ajouterJours,
  calculerTotaux,
  dateSuisse,
  formaterChf,
  lireNombre,
  validerFacture,
  type LigneFacture,
} from '../src/lib/facture.ts'

const L = (description: string, quantite: string, prix: string, tva = 8.1): LigneFacture => ({ description, quantite, prix, tva })

test('lireNombre accepte les saisies suisses et françaises', () => {
  assert.equal(lireNombre("1'200.50"), 1200.5)
  assert.equal(lireNombre('1 200,50'), 1200.5)
  assert.equal(lireNombre('1,5'), 1.5)
  assert.equal(lireNombre('2'), 2)
  assert.equal(lireNombre(''), null)
  assert.equal(lireNombre('-3'), null)
  assert.equal(lireNombre('abc'), null)
})

test('TVA calculée par taux, sur la somme des lignes', () => {
  const t = calculerTotaux([L('Conseil', '3', '120'), L('Livre', '1', '40', 2.6), L('Frais', '1', '10.05')], true, false)!
  assert.equal(t.sousTotal, 410.05)
  assert.deepEqual(t.tva, [
    { taux: 8.1, base: 370.05, montant: 29.97 },
    { taux: 2.6, base: 40, montant: 1.04 },
  ])
  assert.equal(t.arrondi, 0)
  assert.equal(t.total, 441.06)
})

test('arrondi aux 5 centimes', () => {
  const t = calculerTotaux([L('Conseil', '3', '120'), L('Livre', '1', '40', 2.6), L('Frais', '1', '10.05')], true, true)!
  assert.equal(t.total, 441.05)
  assert.equal(t.arrondi, -0.01)
  const u = calculerTotaux([L('A', '1', '10.03', 0)], false, true)!
  assert.equal(u.total, 10.05)
  assert.equal(u.arrondi, 0.02)
})

test('non assujetti : aucune TVA, quel que soit le taux des lignes', () => {
  const t = calculerTotaux([L('Cours', '2', '75')], false, false)!
  assert.deepEqual(t.tva, [])
  assert.equal(t.total, 150)
})

test('lignes vides ignorées, ligne illisible refusée', () => {
  assert.equal(calculerTotaux([L('', '', ''), L('A', '1', '5')], true, false)!.total, 5.41)
  assert.equal(calculerTotaux([L('A', 'deux', '5')], true, false), null)
})

test('formats suisses', () => {
  assert.equal(formaterChf(1949.75), '1’949.75')
  assert.equal(formaterChf(1234567), '1’234’567.00')
  assert.equal(dateSuisse('2026-12-09'), '09.12.2026')
  assert.equal(ajouterJours('2026-12-09', 30), '2027-01-08')
  assert.equal(ajouterJours('2028-02-28', 1), '2028-02-29')
})

test('validation de la facture', () => {
  const base = { numero: '2026-114', date: '2026-12-09', clientNom: 'Müller AG', lignes: [L('Conseil', '1', '100')], notes: '', assujetti: true, arrondi5: true, numeroTva: '' }
  assert.deepEqual(validerFacture(base), [])
  const codes = validerFacture({ ...base, numero: '', clientNom: ' ', lignes: [L('X', '1', 'cent')] }).map((e) => e.code)
  assert.deepEqual(codes, ['numero-manquant', 'client-manquant', 'ligne-illisible'])
  assert.deepEqual(validerFacture({ ...base, lignes: [] }).map((e) => e.code), ['aucune-ligne'])
  assert.deepEqual(validerFacture({ ...base, lignes: [L('', '1', '')] }).map((e) => e.code), ['aucune-ligne'])
  assert.deepEqual(validerFacture({ ...base, notes: 'Merci 🙂' }).map((e) => e.code), ['caracteres-facture'])
  assert.deepEqual(validerFacture({ ...base, lignes: [L('Offert', '1', '0')] }).map((e) => e.code), ['total-nul'])
})
