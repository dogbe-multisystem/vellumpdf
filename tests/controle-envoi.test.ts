/**
 * Tests du contrôle avant envoi (src/lib/controle-envoi.ts), sur de vrais PDF.
 * Lancer : `npm test`.
 *
 * Les fichiers de tests/fixtures/controle/ sortent de vrais logiciels —
 * Chrome (impression), MuPDF (rectangle noir, caviardage, enregistrement
 * incrémentiel, pièce jointe, calque, script), le qpdf et la signature PAdES
 * du site — voir fabriquer.py et fabriquer-node.mjs à côté d'eux.
 *
 * Les modules du site sont chargés tels quels ; seul `./pdf` est remplacé par
 * sa version Node (tests/support/).
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

await import('./support/charger.mjs')
const { aCorriger, constats, controlerAvantEnvoi, finsDeVersions, analyserLiens } = await import(
  '../src/lib/controle-envoi.ts'
)
type Rapport = Awaited<ReturnType<typeof controlerAvantEnvoi>>

const DOSSIER = new URL('./fixtures/controle/', import.meta.url)
const lire = (nom: string) => new Uint8Array(readFileSync(new URL(nom, DOSSIER)))

const cache = new Map<string, Promise<Rapport>>()
const rapport = (nom: string): Promise<Rapport> => {
  if (!cache.has(nom)) cache.set(nom, controlerAvantEnvoi(lire(nom)))
  return cache.get(nom)!
}
const constat = async (nom: string, cle: string) => constats(await rapport(nom)).find((c) => c.cle === cle)!

/* ------------------------------------------------------- faux caviardage -- */

test('rectangle noir posé sur le texte : le montant est retrouvé dessous', async () => {
  const r = await rapport('faux-caviardage.pdf')
  assert.deepEqual(
    r.caviardage!.fragments.map((f) => f.texte),
    ['48 500 CHF'],
  )
  assert.deepEqual(await constat('faux-caviardage.pdf', 'caviardage'), {
    cle: 'caviardage',
    severite: 'haute',
    correcteur: 'caviarder',
  })
})

test('vrai caviardage : la zone noire est vue, rien dessous', async () => {
  const r = await rapport('vrai-caviardage.pdf')
  assert.equal(r.caviardage!.zones, 1)
  assert.equal(r.caviardage!.fragments.length, 0)
  assert.equal((await constat('vrai-caviardage.pdf', 'caviardage')).severite, 'ok')
})

/* -------------------------------------------------- versions antérieures -- */

test('caviardage enregistré en incrémentiel : la version d’avant garde le montant', async () => {
  const r = await rapport('caviardage-incremental.pdf')
  assert.equal(r.versions!.anterieures, 1)
  assert.deepEqual(r.versions!.lignesRetirees, ['Montant convenu : 48 500 CHF hors taxes'])
  // La page actuelle, elle, est propre : seul le contrôle des versions voit la fuite.
  assert.equal(r.caviardage!.fragments.length, 0)
  assert.deepEqual(await constat('caviardage-incremental.pdf', 'versions'), {
    cle: 'versions',
    severite: 'haute',
    correcteur: 'reparer',
  })
})

test('le même fichier passé par Réparer (qpdf du site) : plus aucune version antérieure', async () => {
  const r = await rapport('caviardage-repare.pdf')
  assert.equal(r.versions!.anterieures, 0)
  assert.equal((await constat('caviardage-repare.pdf', 'versions')).severite, 'ok')
  const brut = new TextDecoder('latin1').decode(lire('caviardage-repare.pdf'))
  assert.equal((brut.match(/%%EOF/g) ?? []).length, 1)
})

test('fichier optimisé pour le web (linéarisé) : deux %%EOF mais une seule version', async () => {
  const octets = lire('lineaire.pdf')
  assert.equal((new TextDecoder('latin1').decode(octets).match(/%%EOF/g) ?? []).length, 2)
  assert.deepEqual(finsDeVersions(octets), [])
  assert.equal((await rapport('lineaire.pdf')).versions!.anterieures, 0)
})

test('PDF signé : signature reconnue, aucune version antérieure', async () => {
  const r = await rapport('signe.pdf')
  assert.equal(r.versions!.signe, true)
  assert.equal(r.versions!.anterieures, 0)
})

test('PDF signé puis commenté : version attendue, Réparer jamais proposé', async () => {
  const r = await rapport('signe-commente.pdf')
  assert.equal(r.versions!.signe, true)
  assert.equal(r.versions!.anterieures, 1)
  assert.deepEqual(r.versions!.lignesRetirees, [])
  assert.deepEqual(await constat('signe-commente.pdf', 'versions'), { cle: 'versions', severite: 'info' })
})

test('lettre imprimée une seule fois : aucune version antérieure', async () => {
  assert.equal((await rapport('lettre.pdf')).versions!.anterieures, 0)
})

/* -------------------------------------------------------------- traceurs -- */

test('liens : campagne, clic Facebook, Safe Links avec adresse du destinataire, lien de ChatGPT', async () => {
  const r = await rapport('liens.pdf')
  const parUrl = new Map(r.traceurs.map((t) => [new URL(t.url).hostname, t]))
  assert.equal(r.traceurs.length, 4)
  assert.deepEqual(parUrl.get('www.example.ch')!.parametres, ['utm_source', 'utm_medium', 'utm_campaign'])
  assert.deepEqual(parUrl.get('shop.example.com')!.parametres, ['fbclid'])
  const safe = parUrl.get('eur02.safelinks.protection.outlook.com')!
  assert.equal(safe.enveloppe, 'Microsoft Defender (Safe Links)')
  assert.equal(safe.courriel, true)
  // Écrit en toutes lettres dans le texte, sans lien cliquable.
  const wiki = parUrl.get('fr.wikipedia.org')!
  assert.equal(wiki.assistant, true)
  // Le lien propre vers admin.ch n'est pas signalé.
  assert.equal(parUrl.has('www.admin.ch'), false)
  // Une adresse e-mail dans un lien rend le constat grave.
  assert.equal((await constat('liens.pdf', 'traceurs')).severite, 'haute')
})

test('lettre avec un lien propre : aucun traceur', async () => {
  const r = await rapport('lettre.pdf')
  assert.deepEqual(r.inspection.externalLinks, ['https://www.admin.ch/gov/fr/accueil.html'])
  assert.deepEqual(r.traceurs, [])
})

test('analyserLiens : liste fermée, mailto et adresses invalides ignorés', () => {
  const res = analyserLiens([
    'mailto:info@example.ch',
    'pas une adresse',
    'https://www.google.com/url?q=https://example.ch&sa=D',
    'https://example.ch/?page=2&ref=newsletter',
    'https://example.ch/?mc_eid=abc123',
  ])
  assert.deepEqual(
    res.map((t) => [t.enveloppe, t.parametres]),
    [
      ['Google', []],
      [null, ['mc_eid']],
    ],
  )
})

/* ------------------------------------------------------------ traces d'IA -- */

test('réponse réelle de ChatGPT (Markdown) imprimée telle quelle : titres « # » relevés', async () => {
  const r = await rapport('chatgpt-devoir-markdown.pdf')
  assert.ok(r.ia!.techniques >= 2)
  assert.ok(r.ia!.exemples.some((e) => e.code === 'titre' && e.texte.startsWith('# Les causes de la Révolution')))
  assert.deepEqual(await constat('chatgpt-devoir-markdown.pdf', 'ia'), {
    cle: 'ia',
    severite: 'moyenne',
    correcteur: 'nettoyer-texte-ia',
  })
})

test('réponse réelle de ChatGPT avec recherche web : pastilles de sources et liens utm_source=chatgpt.com', async () => {
  const r = await rapport('chatgpt-recherche-sources.pdf')
  // Pastille de source « Nom du site » (suivie de « +1 ») restée seule sur sa ligne.
  assert.ok(r.ia!.exemples.some((e) => e.code === 'interface' && e.texte === 'Portail PME de l\'SECO'))
  assert.ok(r.traceurs.length > 0)
  assert.ok(r.traceurs.every((t) => t.assistant))
})

test('lettre écrite à la main (tirets, salutations) : aucune trace d’IA', async () => {
  const r = await rapport('lettre.pdf')
  assert.deepEqual(r.ia, { techniques: 0, formules: 0, exemples: [] })
  assert.equal((await constat('lettre.pdf', 'ia')).severite, 'ok')
})

/* ----------------------------------------------- socle (rapport existant) -- */

test('structure : auteur, pièce jointe, calque, script à l’ouverture', async () => {
  const r = await rapport('structure.pdf')
  assert.equal(r.inspection.metadata.author, 'Marie Muster')
  assert.deepEqual(
    r.inspection.attachments.map((a) => a.name),
    ['salaires-2026.csv'],
  )
  assert.deepEqual(r.inspection.ocgLayers, ['Notes internes'])
  assert.equal(r.inspection.autoActions, 1)
  const graves = Object.fromEntries(aCorriger(constats(r)).map((c) => [c.cle, c.correcteur ?? null]))
  assert.deepEqual(graves, {
    automatisations: 'nettoyer',
    metadonnees: 'metadonnees',
    piecesJointes: 'pieces-jointes',
    calques: null,
  })
})

test('métadonnées lues telles quelles : producteur et dates du document, pas ceux de pdf-lib', async () => {
  const r = await rapport('lettre.pdf')
  assert.match(r.inspection.metadata.producer, /^Skia\/PDF/)
  assert.match(r.inspection.metadata.creator, /HeadlessChrome/)
  // La lettre a été imprimée avant le contrôle : sa date ne peut pas être « maintenant ».
  const modif = r.inspection.metadata.modificationDate!
  assert.ok(Date.now() - modif.getTime() > 1000)
})

test('empreinte SHA-256 du fichier contrôlé', async () => {
  const attendu = createHash('sha256').update(lire('lettre.pdf')).digest('hex')
  assert.equal((await rapport('lettre.pdf')).empreinte, attendu)
})

test('lettre ordinaire : seules les métadonnées sont à revoir', async () => {
  const cles = aCorriger(constats(await rapport('lettre.pdf'))).map((c) => c.cle)
  assert.deepEqual(cles, ['metadonnees'])
})
