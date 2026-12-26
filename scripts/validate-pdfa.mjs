#!/usr/bin/env node
/**
 * Harnais de validation PDF/A — la seule preuve qui compte pour l'outil
 * `/outils/pdf-a` (voir README.md § Premium et src/lib/pdfa.ts).
 *
 * Ce que fait ce script :
 *   1. Fabrique un petit corpus de PDF « pièges » avec pdf-lib (texte en
 *      police standard non incorporée, texte en police incorporée, page
 *      scannée/image, formulaire AcroForm, page avec transparence).
 *   2. Fait passer chaque fichier dans les deux modes de src/lib/pdfa.ts :
 *      « conforme » (buildConformePdfA, après rastérisation côté Node —
 *      pdfjs-dist + un canvas serveur, en miroir de rasterisePdfForPdfA
 *      dans src/lib/pdf.ts) et « fidèle » (convertToPdfA, tel quel).
 *   3. Valide chaque résultat avec veraPDF (profil PDF/A-2b) et affiche un
 *      tableau PASS/FAIL avec le détail des règles violées.
 *
 * Condition de réussite du script : TOUT le corpus doit passer en mode
 * « conforme ». Le mode « fidèle » est rapporté à titre informatif — sa
 * conformité dépend du document d'origine, elle n'est jamais garantie (voir
 * la documentation en tête de src/lib/pdfa.ts).
 *
 * Prérequis : veraPDF installé en local — jamais dans l'app, uniquement pour
 * ce script. `brew install verapdf` (tire Java comme dépendance). Sans
 * Homebrew, télécharger le zip « veraPDF Greenfield CLI » depuis
 * https://verapdf.org/software/ et pointer VERAPDF_CMD vers le binaire
 * `verapdf` extrait (voir README.md pour le détail des deux méthodes).
 *
 * Usage : node scripts/validate-pdfa.mjs
 *   VERAPDF_CMD=/chemin/vers/verapdf node scripts/validate-pdfa.mjs
 */
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'
import { createCanvas } from '@napi-rs/canvas'
import { execFileSync } from 'node:child_process'
import { createReadStream } from 'node:fs'
import { mkdtemp, readFile, stat, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

// Node lit directement le TypeScript (retrait des types à la volée), comme
// scripts/prerender.mjs : pas d'étape de compilation pour ce script. Les
// deux modules importés n'ont aucune dépendance DOM à leur portée module
// (voir les commentaires de src/lib/pdfa.ts) — seules les fonctions
// spécifiquement navigateur (non appelées ici) en auraient besoin.
const { convertToPdfA, buildConformePdfA } = await import(
  new URL('../src/lib/pdfa.ts', import.meta.url).href
)
const { DPI_RASTER } = await import(new URL('../src/lib/pdf.ts', import.meta.url).href)
const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs')

const VERAPDF_CMD = process.env.VERAPDF_CMD || 'verapdf'
const PDFJS_DIR = fileURLToPath(new URL('../public/pdfjs/', import.meta.url))
const POINTS_PAR_POUCE = 72
const COTE_MAX_PX = 6000
const TAILLE_MAX_PNG = 4 * 1024 * 1024
const FONT_REGULAR = new URL('../public/pdfjs/standard_fonts/LiberationSans-Regular.ttf', import.meta.url)

// ---------------------------------------------------------------------------
// Corpus : chaque fonction renvoie les octets d'un PDF ordinaire (pas encore
// PDF/A) représentatif d'un cas connu pour compliquer la conversion.
// ---------------------------------------------------------------------------

async function corpusTexteStandard() {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.TimesRoman)
  const page = doc.addPage([595, 842])
  page.drawText('Attestation — police standard, non incorporée', {
    x: 50,
    y: 780,
    size: 16,
    font,
  })
  page.drawText('Ce texte utilise Times-Roman, une des 14 polices standard PDF : ' +
    'pdf-lib ne l’incorpore jamais, elle référence juste son nom.', {
    x: 50,
    y: 740,
    size: 11,
    font,
    maxWidth: 480,
    lineHeight: 16,
  })
  return doc.save()
}

async function corpusTexteIncorpore() {
  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)
  const fontBytes = await readFile(FONT_REGULAR)
  const font = await doc.embedFont(fontBytes, { subset: true })
  const page = doc.addPage([595, 842])
  page.drawText('Contrat — police réellement incorporée (Liberation Sans)', {
    x: 50,
    y: 780,
    size: 16,
    font,
  })
  page.drawText('Accents français : à, é, è, ç, ù, œ — pour vérifier le sous-ensemble incorporé.', {
    x: 50,
    y: 740,
    size: 11,
    font,
  })
  return doc.save()
}

/** Simule une page scannée : aucun texte, une seule image plein cadre. */
async function corpusPageScannee() {
  const widthPx = 850
  const heightPx = 1100
  const canvas = createCanvas(widthPx, heightPx)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#f4f1ea'
  ctx.fillRect(0, 0, widthPx, heightPx)
  ctx.fillStyle = '#1a1a1a'
  ctx.font = '40px sans-serif'
  ctx.fillText('Document scanné (simulation)', 60, 100)
  ctx.strokeStyle = '#333333'
  ctx.lineWidth = 2
  for (let i = 0; i < 12; i++) {
    ctx.beginPath()
    ctx.moveTo(60, 180 + i * 40)
    ctx.lineTo(760, 180 + i * 40)
    ctx.stroke()
  }
  const jpegBytes = canvas.toBuffer('image/jpeg', 0.9)

  const doc = await PDFDocument.create()
  const img = await doc.embedJpg(jpegBytes)
  const widthPt = 595
  const heightPt = 842
  const page = doc.addPage([widthPt, heightPt])
  page.drawImage(img, { x: 0, y: 0, width: widthPt, height: heightPt })
  return doc.save()
}

async function corpusFormulaire() {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const page = doc.addPage([595, 842])
  page.drawText('Formulaire — AcroForm', { x: 50, y: 780, size: 16, font })
  const form = doc.getForm()

  const nameField = form.createTextField('client.nom')
  nameField.setText('Cabinet Exemple')
  nameField.addToPage(page, { x: 50, y: 720, width: 300, height: 24 })

  const checkbox = form.createCheckBox('client.accord')
  checkbox.addToPage(page, { x: 50, y: 680, width: 18, height: 18 })
  checkbox.check()

  return doc.save()
}

async function corpusTransparence() {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const page = doc.addPage([595, 842])
  page.drawText('Page avec transparence', { x: 50, y: 780, size: 16, font })
  page.drawRectangle({
    x: 50,
    y: 600,
    width: 300,
    height: 120,
    color: rgb(0.9, 0.2, 0.2),
    opacity: 0.5,
  })
  page.drawRectangle({
    x: 150,
    y: 560,
    width: 300,
    height: 120,
    color: rgb(0.2, 0.4, 0.9),
    opacity: 0.5,
  })
  return doc.save()
}

const CORPUS = [
  { name: 'texte-police-standard', build: corpusTexteStandard },
  { name: 'texte-police-incorporee', build: corpusTexteIncorpore },
  { name: 'page-scannee', build: corpusPageScannee },
  { name: 'formulaire-acroform', build: corpusFormulaire },
  { name: 'page-transparence', build: corpusTransparence },
]

// ---------------------------------------------------------------------------
// pdfjs-dist va chercher les polices standard / cmaps / wasm avec l'API
// fetch() globale, y compris côté Node (voir pdf.worker.mjs) — et le fetch
// de Node ne sait pas lire un schéma file://. Un mini serveur statique local
// le temps du harnais reproduit exactement ce que fait le navigateur (fetch
// HTTP sur /pdfjs/), sans dépendance réseau externe.
// ---------------------------------------------------------------------------
function startStaticServer(dir) {
  const server = createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
      const filePath = join(dir, path)
      if (!filePath.startsWith(dir)) throw new Error('forbidden')
      await stat(filePath)
      res.writeHead(200)
      createReadStream(filePath).pipe(res)
    } catch {
      res.writeHead(404)
      res.end()
    }
  })
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      resolve({ url: `http://127.0.0.1:${port}/`, close: () => server.close() })
    })
  })
}

// ---------------------------------------------------------------------------
// Rastérisation côté Node — même rôle que rasterisePdfForPdfA (src/lib/pdf.ts,
// navigateur), avec pdfjs-dist + un canvas serveur (@napi-rs/canvas) à la
// place d'un canvas DOM. Alimente le même buildConformePdfA que le
// navigateur : c'est la construction PDF/A elle-même qui est vérifiée à
// l'identique, pas seulement une approximation Node.
// ---------------------------------------------------------------------------
async function rasterisePdfNode(bytes, pdfjsAssetsUrl) {
  const doc = await pdfjsLib.getDocument({
    data: new Uint8Array(bytes),
    standardFontDataUrl: `${pdfjsAssetsUrl}standard_fonts/`,
    cMapUrl: `${pdfjsAssetsUrl}cmaps/`,
    cMapPacked: true,
    wasmUrl: `${pdfjsAssetsUrl}wasm/`,
    disableFontFace: true,
    // Sous Node, pdfjs-dist choisit par défaut un chemin de récupération des
    // polices standard/cmaps qui passe par le pont worker in-process — non
    // câblé pour cette RPC en environnement « fake worker » — et échoue
    // silencieusement (avertissement, puis repli sans la police). Forcer le
    // fetch direct (le même mécanisme que le navigateur) contourne ce repli.
    useWorkerFetch: true,
  }).promise

  const pages = []
  for (let i = 0; i < doc.numPages; i++) {
    const page = await doc.getPage(i + 1)
    const base = page.getViewport({ scale: 1 })
    const voulue = DPI_RASTER / POINTS_PAR_POUCE
    const plafond = COTE_MAX_PX / Math.max(base.width, base.height)
    const scale = Math.min(voulue, plafond)
    const viewport = page.getViewport({ scale })

    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height))
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    await page.render({ canvasContext: ctx, viewport, canvas }).promise

    let format = 'png'
    let out = canvas.toBuffer('image/png')
    if (out.length > TAILLE_MAX_PNG) {
      out = canvas.toBuffer('image/jpeg', 0.95)
      format = 'jpg'
    }
    pages.push({ bytes: new Uint8Array(out), format, widthPt: base.width, heightPt: base.height })
  }
  await doc.destroy?.()
  return pages
}

// ---------------------------------------------------------------------------
// veraPDF
// ---------------------------------------------------------------------------

function checkVeraPdfAvailable() {
  try {
    execFileSync(VERAPDF_CMD, ['--version'], { stdio: 'pipe' })
    return true
  } catch {
    return false
  }
}

function runVeraPdf(filePath) {
  let xml = ''
  try {
    xml = execFileSync(VERAPDF_CMD, ['--flavour', '2b', filePath], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    })
  } catch (e) {
    // veraPDF quitte avec un code non nul dès qu'un fichier n'est pas
    // conforme (vérifié empiriquement) — le rapport XML est quand même sur
    // stdout, c'est lui qui nous intéresse, pas le code de sortie brut.
    xml = e.stdout?.toString() ?? ''
    if (!xml) return { compliant: false, error: e.message, rules: [] }
  }

  const compliantMatch = xml.match(/isCompliant="(true|false)"/)
  if (!compliantMatch) return { compliant: false, error: 'Rapport veraPDF illisible', rules: [] }
  const compliant = compliantMatch[1] === 'true'

  const rules = []
  const ruleRe = /<rule specification="([^"]*)" clause="([^"]*)"[^>]*status="failed"[^>]*>([\s\S]*?)<\/rule>/g
  let m
  while ((m = ruleRe.exec(xml))) {
    const [, specification, clause, body] = m
    const description = /<description>([\s\S]*?)<\/description>/.exec(body)?.[1]?.trim()
    const errorMessage = /<errorMessage>([\s\S]*?)<\/errorMessage>/.exec(body)?.[1]?.trim()
    rules.push({ specification, clause, description, errorMessage })
  }
  return { compliant, rules }
}

function formatResult(label, result) {
  if (result.error) return `    ${label} : ERREUR — ${result.error}`
  const status = result.compliant ? 'PASS' : 'FAIL'
  const lines = [`    ${label} : ${status}`]
  for (const r of result.rules) {
    lines.push(`        - [${r.clause}] ${r.description ?? ''}`)
    if (r.errorMessage) lines.push(`          → ${r.errorMessage}`)
  }
  return lines.join('\n')
}

// ---------------------------------------------------------------------------
// Boucle principale
// ---------------------------------------------------------------------------

async function main() {
  if (!checkVeraPdfAvailable()) {
    console.error(
      `veraPDF introuvable (commande « ${VERAPDF_CMD} »). Installez-le en local ` +
        `(brew install verapdf, ou le zip Greenfield CLI + VERAPDF_CMD=/chemin/vers/verapdf) ` +
        `— voir README.md. veraPDF ne fait jamais partie de l'application.`,
    )
    process.exit(2)
  }

  const tmp = await mkdtemp(join(tmpdir(), 'vellum-pdfa-'))
  const assetServer = await startStaticServer(PDFJS_DIR)
  let allConformeOk = true
  let anyFideleOk = false

  console.log(`Corpus de test PDF/A — sortie dans ${tmp}\n`)

  for (const item of CORPUS) {
    console.log(`▸ ${item.name}`)
    const inputBytes = await item.build()

    let fideleResult
    try {
      const { bytes: outBytes } = await convertToPdfA(inputBytes)
      const p = join(tmp, `${item.name}-fidele.pdf`)
      await writeFile(p, outBytes)
      fideleResult = runVeraPdf(p)
    } catch (e) {
      fideleResult = { compliant: false, error: e instanceof Error ? e.message : String(e), rules: [] }
    }
    if (fideleResult.compliant) anyFideleOk = true

    let conformeResult
    try {
      const pages = await rasterisePdfNode(inputBytes, assetServer.url)
      const { bytes: outBytes } = await buildConformePdfA(pages, { title: item.name })
      const p = join(tmp, `${item.name}-conforme.pdf`)
      await writeFile(p, outBytes)
      conformeResult = runVeraPdf(p)
    } catch (e) {
      conformeResult = { compliant: false, error: e instanceof Error ? e.message : String(e), rules: [] }
    }
    if (!conformeResult.compliant) allConformeOk = false

    console.log(formatResult('conforme (doit passer)', conformeResult))
    console.log(formatResult('fidèle (informatif)', fideleResult))
    console.log('')
  }

  console.log('─'.repeat(60))
  console.log(
    allConformeOk
      ? 'RÉSULTAT : mode conforme — PASS sur tout le corpus.'
      : 'RÉSULTAT : mode conforme — au moins un échec (voir ci-dessus).',
  )
  console.log(
    `RÉSULTAT : mode fidèle — informatif uniquement (${anyFideleOk ? 'au moins un PASS' : 'aucun PASS'}).`,
  )
  console.log(`Fichiers générés conservés dans : ${tmp}`)
  assetServer.close()

  if (!allConformeOk) {
    process.exit(1)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
