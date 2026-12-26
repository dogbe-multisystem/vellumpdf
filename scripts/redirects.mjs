/**
 * Régénère dans vercel.json les redirections permanentes des anciennes URL
 * traduites vers les nouvelles.
 *
 * Jusqu'au 10.09.2026, l'allemand, l'italien et l'anglais étaient servis sous
 * des adresses françaises (`/de/outils/caviarder`). Ces adresses sont indexées
 * par Google : les laisser tomber en 404 perdrait le peu d'autorité acquis.
 * Chaque ancienne URL renvoie donc en 301 vers la nouvelle.
 *
 * Le script est idempotent : il remplace le bloc marqué et laisse intactes les
 * redirections écrites à la main (le www vers l'apex). À relancer si la table
 * de `src/lib/slugs.ts` change.
 *
 *   node scripts/redirects.mjs
 */
import { readFile, writeFile } from 'node:fs/promises'

const { allPagesSeo } = await import(new URL('../src/lib/seo.ts', import.meta.url).href)
const { withLang } = await import(new URL('../src/lib/i18n.ts', import.meta.url).href)

/**
 * Reconnaît une entrée générée : toute redirection dont la source commence par
 * un préfixe de langue. Vercel refuse les clés inconnues dans une redirection,
 * on ne peut donc pas y poser de marqueur — c'est la forme de la source qui
 * sert de signature. Les redirections écrites à la main (www vers l'apex) ne
 * commencent pas par /de, /it ou /en et survivent donc à chaque régénération.
 */
const GENEREE = /^\/(de|it|en)\//

const nouvelles = []
for (const page of allPagesSeo) {
  if (page.lang === 'fr') continue
  const ancienne = `/${page.lang}${page.path === '/' ? '' : page.path}`
  const nouvelle = withLang(page.path, page.lang)
  if (ancienne === nouvelle) continue
  nouvelles.push({
    source: ancienne,
    destination: nouvelle,
    permanent: true,
  })
}

const conf = JSON.parse(await readFile('vercel.json', 'utf8'))
const conservees = (conf.redirects ?? []).filter((r) => !GENEREE.test(r.source))
conf.redirects = [...conservees, ...nouvelles]

await writeFile('vercel.json', `${JSON.stringify(conf, null, 2)}\n`, 'utf8')
console.log(
  `Redirections : ${nouvelles.length} anciennes URL traduites renvoyées en 301 ` +
    `(+ ${conservees.length} écrites à la main).`,
)
