/**
 * Tests du décompte de mots (src/lib/compter-mots.ts).
 * Lancer : `npm test`.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { compterMots, compterPage, decompteCsv, minutes, texteDePage, totaliser } from '../src/lib/compter-mots.ts'

test('un mot est une suite sans espace qui contient une lettre ou un chiffre', () => {
  assert.equal(compterMots('l’école d’aujourd’hui, c’est 2026 !'), 4)
  assert.equal(compterMots('état-major — well-known e-mail 3.5 kg'), 5)
  assert.equal(compterMots('  - • … '), 0)
  assert.equal(compterMots(''), 0)
})

test('les écritures sans espaces sont découpées par le dictionnaire', () => {
  assert.equal(compterMots('这是一个测试文件'), 5)
  assert.equal(compterMots('今日は天気がいいです。'), 6)
  assert.equal(compterMots('สวัสดีครับ วันนี้อากาศดีมาก'), 7)
  assert.equal(compterMots('مرحبا بكم في العالم'), 4)
})

test('les fragments pdf.js sont recollés sans espace ajoutée (ligatures)', () => {
  const t = texteDePage([
    { str: 'les deux premiers béné' },
    { str: 'ﬁ' },
    { str: 'cient de privilèges.', hasEOL: true },
    { str: 'Une crise' },
    { str: ' ' },
    { str: 'fi' },
    { str: 'nancière.' },
  ])
  assert.equal(t, 'les deux premiers bénéficient de privilèges.\nUne crise financière.')
  assert.equal(compterMots(t), 9)
})

test('un mot coupé en fin de ligne est recollé, pas un trait d’union réel', () => {
  assert.equal(texteDePage([{ str: 'un exem-', hasEOL: true }, { str: 'ple simple' }]), 'un exemple simple')
  assert.equal(texteDePage([{ str: 'Jean-', hasEOL: true }, { str: 'Pierre' }]), 'Jean-\nPierre')
})

test('caractères avec et sans espaces', () => {
  const p = compterPage('Bonjour   le\n monde')
  assert.deepEqual(p, { mots: 3, caracteres: 16, caracteresSansEspaces: 14 })
  assert.deepEqual(compterPage('   '), { mots: 0, caracteres: 0, caracteresSansEspaces: 0 })
})

test('totaliser sur une plage et repérer les pages sans texte', () => {
  const pages = [compterPage('Page de titre'), compterPage(''), compterPage('Deux mots'), compterPage('Bibliographie et sources')]
  const tout = totaliser(pages)
  assert.equal(tout.mots, 8)
  assert.equal(tout.pages, 4)
  assert.deepEqual(tout.pagesSansTexte, [2])
  assert.equal(tout.caracteres, 13 + 9 + 24 + 2)
  const milieu = totaliser(pages, 2, 3)
  assert.equal(milieu.mots, 2)
  assert.equal(milieu.pages, 2)
  // Bornes hors document ramenées dedans.
  assert.equal(totaliser(pages, 0, 99).pages, 4)
  assert.equal(totaliser(pages, 3, 1).pages, 1)
})

test('temps de lecture arrondi à la minute supérieure', () => {
  assert.equal(minutes(0, 230), 0)
  assert.equal(minutes(1, 230), 1)
  assert.equal(minutes(460, 230), 2)
  assert.equal(minutes(461, 230), 3)
})

test('CSV page par page', () => {
  const pages = [compterPage('a b'), compterPage('c')]
  assert.equal(decompteCsv(pages, ['Page', 'Mots', 'Car.', 'Sans esp.']), '﻿Page;Mots;Car.;Sans esp.\r\n1;2;3;2\r\n2;1;1;1\r\n')
})
