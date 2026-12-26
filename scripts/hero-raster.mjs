/**
 * Rastérise l'illustration du bandeau d'accueil (src/components/HeroArt.tsx)
 * en images WebP, une par largeur de src/lib/hero.ts, dans public/hero/.
 *
 * À relancer après toute retouche de HeroArt.tsx :
 *   npx vite build -c vite.ssr.config.ts && node scripts/hero-raster.mjs
 *
 * Le SVG est rendu par Chrome (headless) à 2× — seul moyen d'obtenir ses
 * filtres (ombre portée, grain) exactement comme à l'écran —, puis redimensionné
 * et encodé par @napi-rs/canvas. Les fichiers produits sont versionnés : le
 * build de production n'a besoin ni de Chrome ni de ce script.
 */
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { createCanvas, loadImage } from '@napi-rs/canvas'

const { heroArtSvg } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href)
const { HERO_WIDTHS } = await import(new URL('../src/lib/hero.ts', import.meta.url).href)

const CHROME =
  process.env.CHROME ||
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(
    existsSync,
  )
if (!CHROME) throw new Error('Chrome introuvable : définir la variable CHROME.')

const LARGEUR = 1440
const HAUTEUR = 720
const svg = heroArtSvg()
  .replace(/^<svg([^>]*)>/, (_, attrs) => `<svg${attrs.replace(/ class="[^"]*"/, '')} width="${LARGEUR}" height="${HAUTEUR}" style="display:block">`)

const dossier = await mkdir(join(tmpdir(), 'vellum-hero'), { recursive: true }).then(() => join(tmpdir(), 'vellum-hero'))
const page = join(dossier, 'hero.html')
const capture = join(dossier, 'hero@2x.png')
await writeFile(
  page,
  `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#0d241a}</style></head><body>${svg}</body></html>`,
)
execFileSync(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
  `--window-size=${LARGEUR},${HAUTEUR}`, `--screenshot=${capture}`, `file://${page}`,
], { stdio: 'ignore' })

const source = await loadImage(await readFile(capture))
await mkdir('public/hero', { recursive: true })
for (const w of HERO_WIDTHS) {
  const h = Math.round((w * HAUTEUR) / LARGEUR)
  const canvas = createCanvas(w, h)
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(source, 0, 0, w, h)
  const webp = await canvas.encode('webp', 80)
  await writeFile(join('public/hero', `vellum-${w}.webp`), webp)
  console.log(`public/hero/vellum-${w}.webp — ${Math.round(webp.length / 1024)} Ko`)
}
