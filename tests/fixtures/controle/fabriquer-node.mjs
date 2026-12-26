/**
 * Complète fabriquer.py (à lancer avant) avec deux moteurs du site :
 *
 * Le qpdf WebAssembly (public/qpdf/), le même binaire que celui des outils
 * « Optimiser pour le web » et « Réparer » :
 *  - lineaire.pdf : lettre.pdf linéarisée (`--linearize`, comme Optimiser
 *    pour le web) — deux %%EOF, une seule version ;
 *  - caviardage-repare.pdf : caviardage-incremental.pdf réécrit en entier
 *    (mêmes options que repairPdf) — la version antérieure disparaît.
 *
 * La signature PAdES de l'outil « Signer » (src/lib/pades.ts), avec un
 * certificat de test créé par openssl dans un dossier temporaire (jamais
 * commité) :
 *  - signe.pdf : lettre.pdf signée ;
 *  - signe-commente.pdf : la même, commentée APRÈS signature par un
 *    enregistrement incrémentiel de MuPDF (ce que fait Acrobat) — deux
 *    versions, normales, que « Réparer » ne doit pas proposer d'effacer.
 *
 * Lancer depuis la racine du dépôt : node tests/fixtures/controle/fabriquer-node.mjs
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ICI = new URL('./', import.meta.url)
const QPDF = fileURLToPath(new URL('../../../public/qpdf/', import.meta.url))
// qpdf.js est un module CommonJS ; le dépôt est en « type: module », d'où
// une copie en .cjs (à côté du .wasm) dans un dossier temporaire.
const TMP = mkdtempSync(join(tmpdir(), 'qpdf-'))
copyFileSync(join(QPDF, 'qpdf.js'), join(TMP, 'qpdf.cjs'))
copyFileSync(join(QPDF, 'qpdf.wasm'), join(TMP, 'qpdf.wasm'))
const initQpdf = createRequire(import.meta.url)(join(TMP, 'qpdf.cjs'))

async function qpdf(args, entree, sortie) {
  // Ce chargeur Emscripten passe par fetch() dès qu'il existe, et fetch()
  // refuse un chemin de fichier : sans lui, il lit le .wasm sur le disque.
  const fetchNatif = globalThis.fetch
  globalThis.fetch = undefined
  const mod = await initQpdf({
    noInitialRun: true,
    locateFile: (f) => join(TMP, f),
    print: () => {},
    printErr: (l) => console.error(l),
  })
  globalThis.fetch = fetchNatif
  mod.FS.writeFile('/in.pdf', readFileSync(new URL(entree, ICI)))
  let code = 0
  try {
    code = mod.callMain([...args, '/in.pdf', '/out.pdf']) ?? 0
  } catch (e) {
    code = e?.status ?? 1
  }
  if (code !== 0 && code !== 3) throw new Error(`qpdf ${args.join(' ')} : code ${code}`)
  writeFileSync(new URL(sortie, ICI), mod.FS.readFile('/out.pdf'))
}

await qpdf(['--linearize'], 'lettre.pdf', 'lineaire.pdf')
await qpdf(['--decrypt', '--object-streams=generate'], 'caviardage-incremental.pdf', 'caviardage-repare.pdf')
// Signature : certificat jetable, mot de passe « test ».
const p12 = join(TMP, 'test.p12')
execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', join(TMP, 'cle.pem'), '-out', join(TMP, 'cert.pem'),
  '-days', '3650', '-subj', '/CN=Test VellumPDF/O=Fiduciaire Exemple SA/C=CH'], { stdio: 'ignore' })
execFileSync('openssl', ['pkcs12', '-export', '-inkey', join(TMP, 'cle.pem'), '-in', join(TMP, 'cert.pem'), '-out', p12,
  '-passout', 'pass:test', '-keypbe', 'AES-256-CBC', '-certpbe', 'AES-256-CBC', '-macalg', 'sha256'])
await import('../../support/charger.mjs')
const { chargerCertificat, signerPades } = await import('../../../src/lib/pades.ts')
const certificat = await chargerCertificat(new Uint8Array(readFileSync(p12)), 'test')
const { pdf } = await signerPades({
  pdf: new Uint8Array(readFileSync(new URL('lettre.pdf', ICI))),
  certificat,
  motif: 'Approbation',
  date: new Date('2026-10-26T09:00:00Z'),
})
writeFileSync(new URL('signe.pdf', ICI), pdf)
execFileSync('python3', ['-c', `
import fitz, shutil
shutil.copy("signe.pdf", "signe-commente.pdf")
d = fitz.open("signe-commente.pdf")
d[0].add_text_annot((400, 100), "Vu, à classer")
d.saveIncr()
`], { cwd: fileURLToPath(ICI) })
console.log('ok')
