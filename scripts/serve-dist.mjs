/**
 * Sert `dist/` comme Vercel le fait en production : `cleanUrls` (un chemin
 * `/outils/fusionner` renvoie `dist/outils/fusionner/index.html`), `404.html`
 * pour le reste, en-têtes de type MIME corrects, et les en-têtes déclarés dans
 * `vercel.json` — la CSP surtout : une ressource que la production refuserait
 * doit aussi être refusée en local, sinon on vérifie autre chose que le site.
 *
 * Pourquoi pas `vite preview` : il ignore `cleanUrls` et sert l'accueil pour
 * toute page profonde ; React recouvre alors le HTML prérendu (erreur
 * d'hydratation) et toute mesure ou vérification est fausse. Deux heures
 * perdues le 16.09.2026 avant de le comprendre.
 *
 * Usage : node scripts/serve-dist.mjs [port]   (défaut 8787)
 *
 * `/api/relais` (transfert d'un appareil à l'autre) n'est servi que si le
 * script tourne sous tsx, qui sait importer `api/relais.ts` :
 *   npx tsx scripts/serve-dist.mjs 8788
 * Sous node seul, il répond 501. Le cache d'exécution de Vercel y est
 * remplacé par sa version en mémoire (repli prévu par @vercel/functions).
 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const DIST = 'dist'
const PORT = Number(process.argv[2] ?? 8787)

// Sources de vercel.json au format « /chemin/(.*) » : seule forme employée.
const REGLES = JSON.parse(await readFile('vercel.json', 'utf8')).headers ?? []
const echapper = (texte) => texte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const regexSource = (source) => new RegExp(`^${source.split('(.*)').map(echapper).join('.*')}$`)
const REGLES_COMPILEES = REGLES.map((r) => ({ re: regexSource(r.source), headers: r.headers }))

function enTetesVercel(chemin) {
  const sortie = {}
  for (const regle of REGLES_COMPILEES) {
    if (!regle.re.test(chemin)) continue
    for (const { key, value } of regle.headers) {
      // HSTS et upgrade-insecure-requests n'ont pas de sens sur http://localhost ;
      // le cache reste coupé en local pour toujours voir le dernier build.
      if (key === 'Strict-Transport-Security' || key === 'Cache-Control') continue
      sortie[key] = key === 'Content-Security-Policy' ? value.replace(/;\s*upgrade-insecure-requests/, '') : value
    }
  }
  return sortie
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.pdf': 'application/pdf',
  '.traineddata': 'application/octet-stream',
  '.gz': 'application/gzip',
}

async function fichier(chemin) {
  try {
    const s = await stat(chemin)
    return s.isFile() ? chemin : null
  } catch {
    return null
  }
}

/** Charge `api/relais.ts` une fois ; `null` si le script tourne sous node seul. */
let relais
async function chargerRelais() {
  if (relais === undefined) {
    try {
      relais = (await import('../api/relais.ts')).default
    } catch {
      relais = null
    }
  }
  return relais
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  if (url.pathname === '/api/relais') {
    const gestionnaire = await chargerRelais()
    if (!gestionnaire) {
      res.writeHead(501).end('Relais indisponible : lancer sous tsx.')
      return
    }
    // Les deux méthodes que Vercel ajoute à la réponse Node.
    res.status = (code) => ((res.statusCode = code), res)
    res.send = (corps) => res.end(corps)
    await gestionnaire(req, res)
    return
  }
  const propre = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '')
  const candidats = [
    join(DIST, propre),
    join(DIST, propre, 'index.html'),
    join(DIST, `${propre}.html`),
  ]
  let trouve = null
  for (const c of candidats) {
    trouve = await fichier(c)
    if (trouve) break
  }
  let statut = 200
  if (!trouve) {
    trouve = join(DIST, '404.html')
    statut = 404
  }
  const corps = await readFile(trouve)
  res.writeHead(statut, {
    ...enTetesVercel(url.pathname),
    'content-type': TYPES[extname(trouve)] ?? 'application/octet-stream',
    'cache-control': 'no-store',
  })
  res.end(corps)
}).listen(PORT, () => {
  console.log(`dist/ servi comme Vercel sur http://localhost:${PORT}`)
})
