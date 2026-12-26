/**
 * Prérendu SEO / GEO.
 *
 * VellumPDF est une application monopage : sans cette étape, le serveur renvoie le
 * même HTML pour toutes les URL — même titre, même description, même canonique,
 * et surtout aucun contenu, puisque tout est produit par le JavaScript. Les
 * moteurs de recherche traitent alors les pages comme des doublons de l'accueil,
 * et les moteurs génératifs, qui exécutent rarement le JavaScript, ne voient
 * rien du tout.
 *
 * Ce script écrit un fichier HTML par route ET par langue (fr, de, it, en, es, pt),
 * avec ses propres métadonnées, l'attribut lang qui va bien et les balises
 * hreflang pointant vers les autres langues — essentiel pour une Suisse
 * multilingue, où le même contenu existe sous /outils, /de/outils, /it/outils
 * et /en/outils. React remplace ce contenu au montage : les robots lisent le
 * texte, les humains voient l'application.
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const DIST = 'dist'

const echapper = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// Node lit directement le TypeScript (retrait des types à la volée) : pas
// d'étape de compilation ni de dépendance supplémentaire pour ce script.
const { allPagesSeo, ogImage, organizationJsonLd, softwareApplicationJsonLd, websiteJsonLd, SITE_URL, SITE_NAME } =
  await import(new URL('../src/lib/seo.ts', import.meta.url).href)
const { LANGS, withLang, estRtl } = await import(new URL('../src/lib/i18n.ts', import.meta.url).href)
const { faqJsonLd } = await import(new URL('../src/lib/faq.ts', import.meta.url).href)
const { pageExiste } = await import(new URL('../src/lib/pages-limitees.ts', import.meta.url).href)
const { comparatif } = await import(new URL('../src/pages/comparatifs.content.ts', import.meta.url).href)

// Numéros des fichiers `<prefixe>-N.ts` de src/lib/, triés dans l'ordre
// numérique de src/lib/toolfaq.ts et src/lib/toolsteps.ts. Lus dans le
// dossier plutôt que tenus à la main : une liste écrite en dur avait oublié
// les fichiers ajoutés le 27.09.2026 (toolfaq-14/15, toolsteps-5/6/7), et
// leurs outils sortaient sans balisage FAQPage ni HowTo.
const fichiersNumerotes = async (prefixe) =>
  (await readdir(new URL('../src/lib/', import.meta.url)))
    .map((nom) => nom.match(new RegExp(`^${prefixe}-(\\d+)\\.ts$`))?.[1])
    .filter(Boolean)
    .map(Number)
    .sort((a, b) => a - b)

// Les fichiers de FAQ sont importés séparément : Node ne résout pas les
// imports croisés sans extension de src/lib/toolfaq.ts (l'app passe par Vite).
const fichiersFaq = await fichiersNumerotes('toolfaq')
const modulesFaq = await Promise.all(
  fichiersFaq.map((n) => import(new URL(`../src/lib/toolfaq-${n}.ts`, import.meta.url).href)),
)
// Même fusion que src/lib/toolfaq.ts : un outil présent dans deux fichiers
// (livret, fusionner, caviarder…) additionne ses questions au lieu de les écraser.
const toutesFaq = {}
modulesFaq.forEach((mod, i) => {
  const source = mod[`toolFaq${fichiersFaq[i]}`]
  for (const [slug, parLangue] of Object.entries(source)) {
    const cible = (toutesFaq[slug] ??= {})
    for (const [lang, entrees] of Object.entries(parLangue)) {
      cible[lang] = [...(cible[lang] ?? []), ...entrees]
    }
  }
})
// Même repli sur le français que src/lib/toolfaq.ts.
const toolFaq = (slug, lang) => {
  const parLangue = toutesFaq[slug]
  if (!parLangue) return []
  return parLangue[lang] ?? parLangue.fr ?? []
}
// Modes d'emploi : mêmes contraintes d'import que les FAQ ci-dessus. Pas de
// fusion additive ici — un outil n'a qu'un mode d'emploi par langue — mais
// pas non plus de repli sur le français : une page allemande sans mode
// d'emploi allemand n'en affiche aucun plutôt qu'un texte français.
const fichiersSteps = await fichiersNumerotes('toolsteps')
const modulesSteps = await Promise.all(
  fichiersSteps.map((n) => import(new URL(`../src/lib/toolsteps-${n}.ts`, import.meta.url).href)),
)
const tousSteps = Object.assign(
  {},
  ...modulesSteps.map((mod, i) => mod[`toolSteps${fichiersSteps[i]}`]),
)
const toolSteps = (slug, lang) => tousSteps[slug]?.[lang] ?? null

// Rendu côté serveur de l'application elle-même (src/entry-server.tsx,
// compilé par `vite build -c vite.ssr.config.ts` juste avant ce script) :
// chaque page reçoit son HTML complet — en-tête, contenu, FAQ, pied de page —
// que React hydrate au lieu de le redessiner. Le bloc caché ne porte plus que
// le résumé éditorial, seul texte du registre que l'application n'affiche pas.
const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href)
// (L'image du bandeau d'accueil n'a pas besoin d'un préchargement écrit ici :
// React émet lui-même le <link rel="preload" as="image"> dans <head> pour une
// balise <img fetchPriority="high"> rendue côté serveur.)

// Message affiché quand le JavaScript est coupé. Le gabarit `index.html` n'en
// porte qu'une version française suivie de l'anglais : servie telle quelle, elle
// mettait du français dans le corps de chacune des 243 pages non francophones,
// exactement le doublon inter-langues qu'on cherche à éviter ailleurs. Le
// prérendu la remplace par la phrase de la langue de la page.
const NOSCRIPT = {
  fr: 'VellumPDF a besoin de JavaScript : c’est lui qui traite vos PDF localement, dans votre navigateur, sans jamais les envoyer sur un serveur. Activez-le puis rechargez la page.',
  de: 'VellumPDF benötigt JavaScript: Es verarbeitet Ihre PDF lokal in Ihrem Browser, ohne sie je an einen Server zu senden. Bitte aktivieren Sie es und laden Sie die Seite neu.',
  it: 'VellumPDF ha bisogno di JavaScript: è lui che elabora i suoi PDF localmente, nel suo browser, senza inviarli mai a un server. Lo attivi e ricarichi la pagina.',
  en: 'VellumPDF requires JavaScript: it processes your PDFs locally in your browser, without ever sending them to a server. Please enable it and reload the page.',
  es: 'VellumPDF necesita JavaScript: es él quien procesa sus PDF localmente, en su navegador, sin enviarlos nunca a un servidor. Actívelo y vuelva a cargar la página.',
  pt: 'O VellumPDF precisa de JavaScript: é ele que processa os seus PDF localmente, no seu navegador, sem nunca enviá-los a um servidor. Ative-o e recarregue a página.',
  hi: 'VellumPDF को JavaScript की ज़रूरत है: यही आपकी PDF फ़ाइलों को आपके ब्राउज़र में ही प्रोसेस करता है, उन्हें कभी किसी सर्वर पर भेजे बिना। कृपया इसे चालू करें और पृष्ठ को फिर से लोड करें।',
  ar: 'يحتاج VellumPDF إلى JavaScript: فهو الذي يعالج ملفات PDF الخاصة بك محليًا داخل متصفحك، دون أن يرسلها إلى أي خادم. فعّله ثم أعد تحميل الصفحة.',
  th: 'VellumPDF ต้องใช้ JavaScript เพราะ JavaScript คือสิ่งที่ประมวลผล PDF ของคุณในเครื่อง ในเบราว์เซอร์ของคุณ โดยไม่เคยส่งไปยังเซิร์ฟเวอร์ โปรดเปิดใช้งานแล้วโหลดหน้าใหม่',
  ja: 'VellumPDFにはJavaScriptが必要です。お使いのPDFをサーバーに送信することなく、ブラウザー上で処理するのがJavaScriptだからです。JavaScriptを有効にして、ページを再読み込みしてください。',
  uk: 'VellumPDF потребує JavaScript: саме він обробляє Ваші PDF локально, у Вашому браузері, ніколи не надсилаючи їх на сервер. Увімкніть його та перезавантажте сторінку.',
  ko: 'VellumPDF에는 JavaScript가 필요합니다. PDF를 서버로 전송하지 않고 브라우저에서 로컬로 처리하는 것이 바로 JavaScript입니다. 활성화한 다음 페이지를 다시 불러오세요.',
  ru: 'VellumPDF требуется JavaScript: именно он обрабатывает ваши PDF локально, в вашем браузере, никогда не отправляя их на сервер. Включите его и обновите страницу.',
  zh: '您需要启用 JavaScript 才能使用 VellumPDF：它在您的浏览器中本地处理 PDF，绝不会把文件发送到任何服务器。请启用 JavaScript 后刷新页面。',
  pl: 'VellumPDF wymaga JavaScriptu: to on przetwarza Państwa pliki PDF lokalnie, w przeglądarce, nigdy nie wysyłając ich na serwer. Proszę go włączyć i odświeżyć stronę.',
  tr: 'VellumPDF için JavaScript gereklidir: PDF’lerinizi tarayıcınızda yerel olarak işleyen odur, onları hiçbir zaman bir sunucuya göndermez. Lütfen etkinleştirin ve sayfayı yeniden yükleyin.',
  id: 'VellumPDF membutuhkan JavaScript: fitur inilah yang memproses PDF Anda secara lokal, di peramban Anda, tanpa pernah mengirimkannya ke server. Aktifkan lalu muat ulang halaman.',
  nl: 'VellumPDF heeft JavaScript nodig: het verwerkt uw pdf’s lokaal in uw browser, zonder ze ooit naar een server te sturen. Schakel het in en laad de pagina opnieuw.',
  vi: 'VellumPDF cần JavaScript: chính JavaScript xử lý PDF của bạn ngay trên trình duyệt, không bao giờ gửi lên máy chủ. Vui lòng bật JavaScript rồi tải lại trang.',
}

// Open Graph exige la forme langue_RÉGION : l'anglais international devient en_US.
const OG_LOCALES = { fr: 'fr_CH', de: 'de_CH', it: 'it_CH', en: 'en_US', es: 'es_ES', pt: 'pt_BR', hi: 'hi_IN', ar: 'ar_AR', th: 'th_TH', ja: 'ja_JP', uk: 'uk_UA', ko: 'ko_KR', ru: 'ru_RU', zh: 'zh_CN', pl: 'pl_PL', tr: 'tr_TR', id: 'id_ID', nl: 'nl_NL', vi: 'vi_VN' }
const ogLocale = (lang) => OG_LOCALES[lang] ?? 'fr_CH'

let gabarit = await readFile(join(DIST, 'index.html'), 'utf8')

// Feuille de style écrite dans le HTML plutôt que liée : sur une connexion
// mobile, le fichier CSS se partageait la bande passante avec les polices
// préchargées et le script principal, et le premier affichage attendait la
// fin de tous ces téléchargements (mesuré à 2,3 s pour 12 Ko de CSS). Inclus
// dans la page, le style arrive avec elle : le texte se peint dès la fin de
// l'analyse du HTML. Le fichier reste dans dist/ pour les navigations
// internes qui l'auraient déjà en cache ; ~12 Ko compressés par page.
const lienCss = gabarit.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/)
if (!lienCss) throw new Error('Gabarit inattendu : aucune feuille de style /assets/*.css liée.')
const css = await readFile(join(DIST, lienCss[1]), 'utf8')
gabarit = gabarit.replace(lienCss[0], `<style>${css}</style>`)

// L'entité éditrice est identique sur toutes les pages ; le schéma
// SoftwareApplication, lui, est généré page par page dans la langue de
// chacune (voir plus bas).
const jsonLdOrganisation = JSON.stringify(organizationJsonLd())

const htmlLangOf = (lang) => LANGS.find((l) => l.code === lang)?.htmlLang ?? lang

let ecrits = 0

for (const page of allPagesSeo) {
  const urlPath = withLang(page.path, page.lang)
  const url = `${SITE_URL}${urlPath}`
  const titre = echapper(page.title)
  const desc = echapper(page.description)
  // Image de partage : celle de l'outil dans la langue de la page, sinon celle du site.
  const image = ogImage(page)
  const htmlLang = htmlLangOf(page.lang)

  let html = gabarit
    // Langue de la page : nécessaire dès le HTML statique (lecteurs d'écran,
    // moteurs de recherche), en plus de la mise à jour côté client (Seo.tsx).
    .replace(/<html\s+lang="[^"]*"/, `<html lang="${htmlLang}"${estRtl(page.lang) ? ' dir="rtl"' : ''}`)
    // Titre et description propres à la page.
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titre}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${desc}" />`,
    )
    // Canonique : sans cette correction, toutes les pages se déclarent
    // identiques à l'accueil et disparaissent de l'index.
    .replace(
      /<link rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${url}" />`,
    )
    .replace(
      /<meta property="og:url"[^>]*>/,
      `<meta property="og:url" content="${url}" />`,
    )
    .replace(
      /<meta property="og:locale"[^>]*>/,
      `<meta property="og:locale" content="${ogLocale(page.lang)}" />` +
        LANGS.filter((l) => l.code !== page.lang && pageExiste(page.path, l.code))
          .map((l) => `\n    <meta property="og:locale:alternate" content="${ogLocale(l.code)}" />`)
          .join(''),
    )
    .replace(
      /<meta property="og:title"[^>]*>/,
      `<meta property="og:title" content="${titre}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${desc}" />`,
    )
    .replace(
      /<meta property="og:image"[^>]*>/,
      `<meta property="og:image" content="${image.url}" />`,
    )
    .replace(
      /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
      `<meta property="og:image:alt" content="${echapper(image.alt)}" />`,
    )
    .replace(
      /<meta name="twitter:image"[^>]*>/,
      `<meta name="twitter:image" content="${image.url}" />`,
    )
    .replace(
      /<meta name="twitter:title"[^>]*>/,
      `<meta name="twitter:title" content="${titre}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${desc}" />`,
    )

  // Message « pas de JavaScript » dans la langue de la page (voir NOSCRIPT).
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><p style="font-family: system-ui, sans-serif; max-width: 36rem; margin: 3rem auto; padding: 0 1rem;">${echapper(NOSCRIPT[page.lang] ?? NOSCRIPT.fr)}</p></noscript>`,
  )

  // Alternates hreflang : une entrée par langue vers le même contenu (même
  // `path` canonique), plus x-default vers la version française. Générées
  // même si la traduction correspondante n'existe pas encore dans
  // pagesSeoDe/pagesSeoIt : la route existe déjà côté client (App.tsx monte
  // /de et /it) et affiche un repli français en attendant sa traduction.
  // Deux entrées par langue régionale : « fr-CH » ET « fr » vers la même URL,
  // pour qu'un lecteur en France, en Belgique ou au Québec reçoive la page
  // française plutôt que le repli x-default deviné. Idem de/it. L'anglais est
  // déjà sans région.
  const hreflangs =
    LANGS.filter((l) => pageExiste(page.path, l.code)).flatMap((l) => {
      const href = `${SITE_URL}${withLang(page.path, l.code)}`
      const codes = l.htmlLang.includes('-') ? [l.htmlLang, l.code] : [l.htmlLang]
      return codes.map((c) => `<link rel="alternate" hreflang="${c}" href="${href}" />`)
    }).join('\n    ') +
    `\n    <link rel="alternate" hreflang="x-default" href="${SITE_URL}${withLang(page.path, 'fr')}" />`

  // Données structurées : identité du site + fil d'Ariane de la page.
  const filAriane = page.path
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: SITE_NAME,
            item: `${SITE_URL}${withLang('/', page.lang)}`,
          },
          { '@type': 'ListItem', position: 2, name: page.h1, item: url },
        ],
      }
    : null

  // Sur la FAQ, le balisage FAQPage : c'est le résultat enrichi le moins cher
  // à obtenir, et le format que les moteurs génératifs reprennent le plus
  // volontiers. Les questions balisées sont celles que la page affiche.
  const faq = page.path === '/faq' ? faqJsonLd(page.lang) : null

  // Sur chaque page outil, la FAQ propre à l'outil (src/lib/toolfaq.ts) : le
  // texte est affiché par ToolShell, le balisage FAQPage reprend exactement les
  // mêmes questions — condition de légitimité du résultat enrichi.
  const slugOutil = page.path.startsWith('/outils/') ? page.path.slice('/outils/'.length) : null
  const entreesFaqOutil = slugOutil ? toolFaq(slugOutil, page.lang) : []
  const faqOutil =
    entreesFaqOutil.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: entreesFaqOutil.map((e) => ({
            '@type': 'Question',
            name: e.q,
            acceptedAnswer: { '@type': 'Answer', text: e.a },
          })),
        }
      : null

  // Sur chaque comparatif détaillé (/alternatives/ilovepdf…), la FAQ affichée
  // par la page, balisée à l'identique.
  const slugComparatif = page.path.startsWith('/alternatives/')
    ? page.path.slice('/alternatives/'.length)
    : null
  const contenuComparatif = slugComparatif ? comparatif(slugComparatif, page.lang) : null
  const faqComparatif = contenuComparatif
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: contenuComparatif.faq.map((e) => ({
          '@type': 'Question',
          name: e.q,
          acceptedAnswer: { '@type': 'Answer', text: e.a },
        })),
      }
    : null

  // Mode d'emploi de l'outil en HowTo. Google a retiré le résultat enrichi
  // HowTo en 2023 : ce balisage ne fait donc rien gagner dans ses pages de
  // résultats. Il est écrit pour les moteurs génératifs et pour Bing, qui le
  // lisent encore, et il ne coûte rien puisqu'il reprend exactement le texte
  // que ToolStepsSection affiche. Les `url` pointent les ancres `#etape-N`
  // posées par ce même composant.
  const modeEmploi = slugOutil ? toolSteps(slugOutil, page.lang) : null
  const howTo = modeEmploi
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: modeEmploi.titre,
        description: modeEmploi.intro,
        inLanguage: htmlLang,
        step: modeEmploi.steps.map((e, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: e.titre,
          text: e.texte,
          url: `${url}#etape-${i + 1}`,
        })),
      }
    : null

  // Schéma de l'application dans la langue de la page : une page /de déclare
  // une application en allemand, pas en français.
  const jsonLdApplication = JSON.stringify(softwareApplicationJsonLd(page.lang))

  // Sur chaque page d'accueil, le site se déclare lui-même, dans sa langue.
  const siteWeb = page.path === '' ? websiteJsonLd(page.lang, url) : null

  const scripts =
    (siteWeb ? `<script type="application/ld+json">${JSON.stringify(siteWeb)}</script>` : '') +
    `<script type="application/ld+json">${jsonLdApplication}</script>` +
    `<script type="application/ld+json">${jsonLdOrganisation}</script>` +
    (filAriane
      ? `<script type="application/ld+json">${JSON.stringify(filAriane)}</script>`
      : '') +
    (faq ? `<script type="application/ld+json">${JSON.stringify(faq)}</script>` : '') +
    (faqOutil ? `<script type="application/ld+json">${JSON.stringify(faqOutil)}</script>` : '') +
    (faqComparatif
      ? `<script type="application/ld+json">${JSON.stringify(faqComparatif)}</script>`
      : '') +
    (howTo ? `<script type="application/ld+json">${JSON.stringify(howTo)}</script>` : '')

  html = html.replace('</head>', `    ${hreflangs}\n    ${scripts}\n  </head>`)

  // Corps de la page : le rendu de l'application pour cette adresse. Les
  // questions de la FAQ, le contenu des pages de situation, l'identité de
  // l'éditeur et le maillage interne y figurent désormais tels que l'écran
  // les montre — le balisage FAQPage ci-dessus reprend exactement ces
  // questions, condition de légitimité du résultat enrichi.
  const { html: corps, erreurs } = await render(urlPath)
  for (const e of erreurs) console.warn(`  ⚠ ${urlPath} : ${e}`)
  if (!corps.includes(`<h1`)) throw new Error(`Rendu vide pour ${urlPath} : aucun <h1>.`)

  // Résumé éditorial du registre, hors écran : React ne l'affiche nulle part,
  // il complète le texte lisible par les robots sans dupliquer la page.
  const resume = page.resume ? `<div hidden><p>${echapper(page.resume)}</p></div>` : ''

  // Garde-fou : si le marqueur a disparu, c'est que le gabarit lu n'est pas la
  // sortie fraîche de Vite mais un fichier déjà prérendu — typiquement quand on
  // relance ce script sans rebâtir. Sans cette vérification, chaque page
  // recevait alors le corps de l'accueil, silencieusement.
  const marqueur = '<div id="root"></div>'
  if (!html.includes(marqueur)) {
    throw new Error(
      'Gabarit inattendu : dist/index.html ne contient plus <div id="root"></div>. ' +
        'Relancez `npm run build` plutôt que ce script seul.',
    )
  }
  html = html.replace(marqueur, `<div id="root">${corps}</div>${resume}`)

  const cible = join(DIST, urlPath, 'index.html')
  await mkdir(dirname(cible), { recursive: true })
  await writeFile(cible, html, 'utf8')
  ecrits++
}

// Page d'erreur. Vercel la sert avec un vrai code 404 pour toute adresse qui ne
// correspond à aucun fichier — sans elle, le renvoi systématique vers index.html
// répondait 200 à n'importe quelle URL inventée, ce que Google signale en
// « soft 404 » et qui gaspille son budget d'exploration. Le HTML reste celui de
// l'application : React monte et affiche sa page « introuvable », mais le
// serveur a déjà annoncé le bon statut, et la page est en noindex.
const { html: rendu404 } = await render('/page-introuvable-404')
// Le sélecteur de langue reprend l'adresse courante : sur une page d'erreur il
// menait à une seconde page d'erreur (« /de/page-introuvable-404 »). Il mène à
// l'accueil de la langue choisie. React ne réécrit pas un attribut déjà
// présent à l'hydratation : le visiteur garde ces liens.
const corps404 = rendu404.replace(
  /href="(\/[a-z]{2})?\/page-introuvable-404"/g,
  (_, prefixe) => `href="${prefixe || '/'}"`,
)
const page404 = gabarit
  .replace(/<html\s+lang="[^"]*"/, '<html lang="fr-CH"')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page introuvable — VellumPDF</title>')
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />')
  .replace(/<link rel="canonical"[^>]*>/, '')
  .replace('<div id="root"></div>', `<div id="root">${corps404}</div>`)
await writeFile(join(DIST, '404.html'), page404, 'utf8')

console.log(`Prérendu SEO : ${ecrits} pages écrites (${LANGS.map((l) => l.code).join(', ')}) + 404.html.`)
