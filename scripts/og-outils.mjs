/**
 * Images de partage (Open Graph / Twitter) propres à chaque outil, dans les
 * quatre langues : public/og/<lang>/<slug>.png, 1200 × 630.
 *
 * Même charte que public/og.png (fond encre, marque en haut à gauche, pastille
 * confidentialité, vellumpdf.ch en bas à droite), mais le pavé central porte
 * l'icône, le nom et l'accroche de l'outil dans la langue de la page. Un lien
 * /outils/compresser partagé sur WhatsApp ou LinkedIn montre donc « Compresser
 * PDF » et non l'accroche générique du site.
 *
 * Sources : src/lib/tools.ts (noms, accroches, icônes lucide) et
 * src/lib/dict.ts (pastille). Polices : les woff2 servies par le site.
 *
 *   node scripts/og-outils.mjs            # tout régénérer
 *   node scripts/og-outils.mjs fr fusionner   # une seule image (mise au point)
 *
 * Les PNG sont ensuite réduits en palette par scripts/og-outils-quantize.py
 * (PIL), ~15 Ko au lieu de ~70 : les 172 fichiers sont commités.
 */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { GlobalFonts, createCanvas, Path2D } from '@napi-rs/canvas'
import { existsSync } from 'node:fs'

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..')
const { tools, toolName, toolTagline } = await import(new URL('../src/lib/tools.ts', import.meta.url).href)
const { dict } = await import(new URL('../src/lib/dict.ts', import.meta.url).href)

// Un sous-ensemble par famille distincte : @napi-rs/canvas ne fusionne pas les
// fichiers enregistrés sous un même nom (seul le premier servait, d'où des
// carrés vides pour ł, ş, ộ). La pile de familles fait le repli, comme
// l'unicode-range du CSS.
const SOUS_ENSEMBLES = ['latin', 'latin-ext', 'vietnamese', 'cyrillic', 'cyrillic-ext']
const PILES = { Fraunces: [], Inter: [] }
for (const famille of ['Fraunces', 'Inter']) {
  for (const sous of SOUS_ENSEMBLES) {
    const fichier = join(RACINE, 'public/fonts', `${famille.toLowerCase()}-var-${sous}.woff2`)
    if (!existsSync(fichier)) continue
    const nom = `${famille} ${sous}`
    GlobalFonts.registerFromPath(fichier, nom)
    PILES[famille].push(`"${nom}"`)
  }
}
// Japonais, coréen, chinois : polices système du Mac (aucun woff2 servi), une
// pile par langue car les sinogrammes diffèrent entre formes japonaises et
// chinoises. `langCourante` est posée par la boucle de génération.
GlobalFonts.loadSystemFonts()
const CJK = {
  ja: ['Hiragino Sans', 'Hiragino Maru Gothic Pro', 'Noto Sans CJK JP'],
  ko: ['Apple SD Gothic Neo', 'AppleGothic', 'Noto Sans CJK KR'],
  zh: ['Hiragino Sans GB', 'PingFang SC', 'Songti SC', 'Noto Sans CJK SC'],
}
// Arabe, devanagari, thaï : les TTF que le site sert pour les PDF (Skia les
// façonne : lettres arabes liées, conjointes du devanagari, marques thaïes).
for (const [fichier, nom] of [['IBMPlexSansArabic-Regular.ttf', 'Plex Arabic'], ['NotoSansDevanagari-Regular.ttf', 'Noto Devanagari'], ['NotoSansThai-Regular.ttf', 'Noto Thai']]) {
  GlobalFonts.registerFromPath(join(RACINE, 'public/fonts/noto', fichier), nom)
}
const AUTRES = { ar: ['Plex Arabic'], hi: ['Noto Devanagari'], th: ['Noto Thai'] }
/** Langues écrites de droite à gauche : icône à droite, texte aligné à droite. */
const RTL = new Set(['ar'])
let langCourante = 'fr'
// Titres en Fraunces : les lettres qu'elle n'a pas (cyrillique) passent en Inter.
const pile = (famille) =>
  [...(famille === 'Fraunces' ? [...PILES.Fraunces, ...PILES.Inter] : PILES.Inter), ...(CJK[langCourante] ?? AUTRES[langCourante] ?? []).map((f) => `"${f}"`)].join(', ')

const W = 1200
const H = 630
const X = 88
const ENCRE = '#0d241a'
const VELIN = '#f6f1e7'
const VELIN_400 = '#cfc0a0'
const OR_300 = '#d9bc82'
const OR_400 = '#c2a05c'
const VERT_500 = '#5f7a6b'

/* Icône lucide : on lit le tracé dans le paquet lucide-react (la même source que
   le site), repéré par le nom affiché du composant. */
const ICONES = join(RACINE, 'node_modules/lucide-react/dist/esm/icons')
const fichiersIcones = (await readdir(ICONES)).filter((f) => f.endsWith('.mjs'))
const cacheIcones = new Map()
async function iconNode(displayName) {
  if (cacheIcones.has(displayName)) return cacheIcones.get(displayName)
  for (const f of fichiersIcones) {
    const src = await readFile(join(ICONES, f), 'utf8')
    if (!src.includes(`const ${displayName} = createLucideIcon(`)) continue
    const m = src.match(/const __iconNode = (\[[\s\S]*?\]);\n/)
    if (!m) break
    const node = new Function(`return ${m[1]}`)()
    cacheIcones.set(displayName, node)
    return node
  }
  throw new Error(`Icône lucide introuvable : ${displayName}`)
}

function dessinerIcone(ctx, node, x, y, taille, couleur) {
  const k = taille / 24
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(k, k)
  ctx.strokeStyle = couleur
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.fillStyle = 'transparent'
  for (const [tag, a] of node) {
    ctx.beginPath()
    if (tag === 'path') ctx.stroke(new Path2D(a.d))
    else if (tag === 'circle') { ctx.arc(+a.cx, +a.cy, +a.r, 0, Math.PI * 2); ctx.stroke() }
    else if (tag === 'rect') { rectArrondi(ctx, +a.x, +a.y, +a.width, +a.height, +(a.rx ?? 0)); ctx.stroke() }
    else if (tag === 'line') { ctx.moveTo(+a.x1, +a.y1); ctx.lineTo(+a.x2, +a.y2); ctx.stroke() }
    else if (tag === 'polyline' || tag === 'polygon') {
      const pts = a.points.trim().split(/[\s,]+/).map(Number)
      ctx.moveTo(pts[0], pts[1])
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1])
      if (tag === 'polygon') ctx.closePath()
      ctx.stroke()
    } else if (tag === 'ellipse') { ctx.ellipse(+a.cx, +a.cy, +a.rx, +a.ry, 0, 0, Math.PI * 2); ctx.stroke() }
  }
  ctx.restore()
}

function rectArrondi(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

/* Coupe un texte en lignes tenant dans `max` pixels, `maxLignes` au plus ; la
   dernière ligne est tronquée avec une ellipse si nécessaire. */
function lignes(ctx, texte, max, maxLignes) {
  // Mots séparés par des espaces ; un mot plus large que la ligne (japonais,
  // chinois : pas d'espaces) est coupé caractère par caractère.
  const jetons = []
  for (const mot of texte.split(' ')) {
    if (ctx.measureText(mot).width <= max) jetons.push({ t: mot, sep: ' ' })
    else Array.from(mot).forEach((c, i) => jetons.push({ t: c, sep: i === 0 ? ' ' : '' }))
  }
  const out = []
  let cour = ''
  for (const { t, sep } of jetons) {
    const essai = cour ? `${cour}${sep}${t}` : t
    if (ctx.measureText(essai).width <= max || !cour) cour = essai
    else { out.push(cour); cour = t }
  }
  if (cour) out.push(cour)
  if (out.length > maxLignes) {
    const garde = out.slice(0, maxLignes)
    let der = garde[maxLignes - 1]
    while (ctx.measureText(`${der}…`).width > max && der.length > 1) der = der.includes(' ') ? der.slice(0, der.lastIndexOf(' ')) : der.slice(0, -1)
    garde[maxLignes - 1] = `${der}…`
    return garde
  }
  return out
}

function marque(ctx) {
  ctx.save()
  ctx.translate(X, 84)
  ctx.fillStyle = VELIN
  rectArrondi(ctx, 0, 0, 64, 64, 14)
  ctx.fill()
  ctx.fillStyle = ENCRE
  ctx.fill(new Path2D('M18 14h18l10 10v26H18z'))
  ctx.fillStyle = OR_400
  ctx.fill(new Path2D('M36 14l10 10H36z'))
  ctx.fillStyle = VELIN
  ctx.fill(new Path2D('M22 32h20v3H22zm0 7h20v3H22zm0 7h13v3H22z'))
  ctx.font = `600 38px ${pile('Fraunces')}`
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('VellumPDF', 84, 44)
  ctx.restore()
}

function texture(ctx) {
  ctx.save()
  ctx.fillStyle = 'rgba(246, 241, 231, 0.04)'
  for (let y = 12; y < H; y += 24) for (let x = 12; x < W; x += 24) { ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI * 2); ctx.fill() }
  ctx.restore()
}

async function image(tool, lang) {
  const canvas = createCanvas(W, H)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = ENCRE
  ctx.fillRect(0, 0, W, H)
  texture(ctx)
  marque(ctx)

  // Icône de l'outil dans un carré encre clair bordé d'or, à gauche du nom.
  // Langue de droite à gauche (arabe) : l'icône passe à droite, le nom et
  // l'accroche s'alignent à droite et le canevas façonne le texte en RTL.
  const rtl = RTL.has(lang)
  const xIcone = rtl ? W - X - 96 : X
  const node = await iconNode(tool.icon.displayName)
  const yIcone = 236
  ctx.fillStyle = 'rgba(246, 241, 231, 0.06)'
  rectArrondi(ctx, xIcone, yIcone, 96, 96, 24)
  ctx.fill()
  ctx.strokeStyle = 'rgba(217, 188, 130, 0.45)'
  ctx.lineWidth = 1.5
  rectArrondi(ctx, xIcone + 0.75, yIcone + 0.75, 94.5, 94.5, 23.5)
  ctx.stroke()
  dessinerIcone(ctx, node, xIcone + 24, yIcone + 24, 48, OR_300)

  ctx.direction = rtl ? 'rtl' : 'ltr'
  ctx.textAlign = rtl ? 'right' : 'left'

  // Nom de l'outil : une ligne le plus souvent, deux au maximum.
  const nom = toolName(tool, lang)
  ctx.fillStyle = VELIN
  ctx.font = `600 64px ${pile('Fraunces')}`
  const lNom = lignes(ctx, nom, W - X - 88 - 96 - 32, 2)
  const xTexte = rtl ? W - X - 96 - 32 : X + 96 + 32
  let y = lNom.length === 1 ? yIcone + 72 : yIcone + 34
  for (const l of lNom) { ctx.fillText(l, xTexte, y); y += 72 }

  // Accroche en velin doux, deux lignes au plus.
  ctx.fillStyle = VELIN_400
  ctx.font = `400 28px ${pile('Inter')}`
  const lAcc = lignes(ctx, toolTagline(tool, lang), W - 2 * X, 2)
  let yAcc = Math.max(y + 8, yIcone + 96 + 44)
  const xAcc = rtl ? W - X : X
  for (const l of lAcc) { ctx.fillText(l, xAcc, yAcc); yAcc += 40 }

  // Pastille confidentialité dans la langue de la page, largeur au texte.
  const pastille = dict[lang].common.privacyBadge
  ctx.font = `500 22px ${pile('Inter')}`
  const lp = ctx.measureText(pastille).width + 68
  ctx.save()
  ctx.translate(rtl ? W - X - lp : X, 506)
  ctx.fillStyle = 'rgba(194, 160, 92, 0.14)'
  rectArrondi(ctx, 0, 0, lp, 56, 28); ctx.fill()
  ctx.strokeStyle = 'rgba(217, 188, 130, 0.42)'
  ctx.lineWidth = 1
  rectArrondi(ctx, 0.5, 0.5, lp - 1, 55, 27.5); ctx.stroke()
  ctx.fillStyle = OR_300
  ctx.textAlign = rtl ? 'right' : 'left'
  ctx.fillText(pastille, rtl ? lp - 34 : 34, 36)
  ctx.restore()

  ctx.fillStyle = VERT_500
  ctx.font = `400 22px ${pile('Inter')}`
  ctx.direction = 'ltr'
  ctx.textAlign = rtl ? 'left' : 'right'
  ctx.fillText('vellumpdf.ch', rtl ? X : W - X, 542)
  ctx.textAlign = 'left'

  return canvas.encode('png')
}

const [langArg, slugArg] = process.argv.slice(2)
const langues = langArg ? [langArg] : ['fr', 'de', 'it', 'en', 'es', 'pt', 'vi', 'nl', 'id', 'tr', 'pl', 'zh', 'ru', 'ko', 'uk', 'ja', 'th', 'ar', 'hi']
const liste = slugArg ? tools.filter((t) => t.slug === slugArg) : tools
let n = 0
for (const lang of langues) {
  langCourante = lang
  const dossier = join(RACINE, 'public/og', lang)
  await mkdir(dossier, { recursive: true })
  for (const tool of liste) {
    await writeFile(join(dossier, `${tool.slug}.png`), await image(tool, lang))
    n++
  }
}
console.log(`OG outils : ${n} image(s) écrite(s) dans public/og/`)
