import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // 'prompt', pas 'autoUpdate' : un cabinet qui travaille hors ligne ne
      // doit jamais voir l'app se recharger sous ses pieds pendant une
      // conversion — c'est à l'utilisateur de choisir le moment.
      registerType: 'prompt',
      // injectRegister: null désactive l'enregistrement automatique du
      // service worker par le plugin : c'est src/lib/pwa.ts qui décide,
      // et seulement si une licence VellumPDF Cabinet valide est présente
      // (voir src/lib/premium.ts) — hors licence, comportement inchangé.
      injectRegister: null,
      manifest: {
        id: '/',
        lang: 'fr',
        name: 'VellumPDF — Suite PDF privée',
        short_name: 'VellumPDF',
        description:
          "Suite d'outils PDF 100 % locale : aucun fichier n'est envoyé sur un serveur.",
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#fbf8f1',
        theme_color: '#0d241a',
        // Application installée : VellumPDF se propose dans « Ouvrir avec » des
        // fichiers PDF (Chrome/Edge de bureau). Le fichier arrive sur l'outil
        // de lecture via window.launchQueue (voir ViewPdf.tsx).
        file_handlers: [
          { action: '/outils/lire', accept: { 'application/pdf': ['.pdf'] } },
        ],
        // Réutilise la fenêtre VellumPDF déjà ouverte plutôt que d'en empiler.
        launch_handler: { client_mode: 'focus-existing' },
        orientation: 'any',
        dir: 'ltr',
        categories: ['productivity', 'utilities'],
        prefer_related_applications: false,
        // Captures d'écran du manifeste : les magasins (Microsoft Store via
        // PWABuilder, Google Play) et la boîte d'installation de Chrome les
        // affichent. Mêmes fichiers que les fiches magasins
        // du dossier public/store/.
        screenshots: [
          { src: '/store/phone-home.png', sizes: '1080x1920', type: 'image/png', form_factor: 'narrow', label: 'Accueil' },
          { src: '/store/phone-tools.png', sizes: '1080x1920', type: 'image/png', form_factor: 'narrow', label: 'Tous les outils' },
          { src: '/store/phone-result.png', sizes: '1080x1920', type: 'image/png', form_factor: 'narrow', label: 'Document prêt, sans envoi' },
          { src: '/store/desktop-home.png', sizes: '1920x1080', type: 'image/png', form_factor: 'wide', label: 'Accueil' },
          { src: '/store/desktop-merge.png', sizes: '1920x1080', type: 'image/png', form_factor: 'wide', label: 'Fusionner des PDF' },
        ],
        // Raccourcis d'application (clic droit sur l'icône installée).
        shortcuts: [
          { name: 'Fusionner des PDF', short_name: 'Fusionner', url: '/outils/fusionner', icons: [{ src: '/icons/pwa-192.png', sizes: '192x192' }] },
          { name: 'Compresser un PDF', short_name: 'Compresser', url: '/outils/compresser', icons: [{ src: '/icons/pwa-192.png', sizes: '192x192' }] },
          { name: 'Reconnaître le texte (OCR)', short_name: 'OCR', url: '/outils/ocr', icons: [{ src: '/icons/pwa-192.png', sizes: '192x192' }] },
        ],
        icons: [
          { src: '/icons/pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Le shell applicatif (JS/CSS) est précaché ; les gros moteurs
        // wasm (qpdf, Tesseract) sont volumineux et rarement tous utilisés
        // dans une même session — ils passent en cache à la demande
        // (runtimeCaching ci-dessous) plutôt qu'en précache systématique.
        //
        // Le HTML n'est PAS précaché, et aucune page n'est servie en repli
        // depuis `index.html` : depuis le rendu serveur du 16.09.2026, chaque
        // adresse a son propre HTML complet, et le service worker est généré
        // par `vite build` AVANT que scripts/prerender.mjs n'écrive ces pages.
        // Avec l'ancien repli, toute seconde visite d'une page d'outil recevait
        // le shell de l'accueil : React constatait l'écart (erreur 418),
        // redessinait tout, et le HTML prérendu ne servait à rien. Les
        // navigations passent donc par le réseau d'abord, avec la dernière
        // copie vue en secours hors ligne (constaté et corrigé le 17.09.2026).
        globPatterns: ['**/*.{js,css,svg,woff2}'],
        // WebLLM (≈ 11 Mo, deux copies : page et worker) ne sert qu'à
        // l'assistant local, qui exige de toute façon le réseau pour son
        // modèle : le précacher imposerait 4 Mo compressés à chaque visiteur.
        // Ces chunks se chargent au premier usage de l'assistant.
        // Les moteurs de tesseract/, pdfjs/ et qpdf/ ont chacun leur règle
        // CacheFirst ci-dessous : les laisser dans le précache (le motif
        // « **/*.js » attrapait les trois enveloppes Tesseract de 3,9 Mo, dont
        // un navigateur n'utilise qu'une) imposait ~12 Mo à chaque premier visiteur.
        // Les trois chunks de textes (FAQ, mode d'emploi, métadonnées SEO) portent
        // chacun les 19 langues : 3,4 + 2,3 + 1,7 Mo qui faisaient grimper le
        // précache à 18,5 Mo. Chaque visiteur n'en lit qu'une langue. Ils
        // passent donc en cache à la demande (règle « vellum-textes » plus bas).
        globIgnores: [
          '**/assistant.worker-*.js',
          '**/lib-*.js',
          '**/ToolFaqSection-*.js',
          '**/ToolStepsSection-*.js',
          '**/seo-*.js',
          'tesseract/**',
          'pdfjs/**',
          'qpdf/**',
        ],
        navigateFallback: null,
        cleanupOutdatedCaches: true,
        // Fichiers de langue Tesseract très nombreux : au-delà de la limite
        // par défaut de precacheAndRoute pour les gros assets individuels.
        maximumFileSizeToCacheInBytes: 20 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'vellum-pages',
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            // Chunks de textes sortis du précache : mis en cache à la première
            // page d'outil vue, pour que la page reste complète hors ligne ensuite.
            // Noms hachés : CacheFirst ne peut pas servir une version périmée.
            urlPattern: /\/assets\/(Tool(Faq|Steps)Section|seo)-[^/]+\.js$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'vellum-textes',
              expiration: { maxEntries: 9, maxAgeSeconds: 60 * 60 * 24 * 90 },
            },
          },
          {
            urlPattern: /\/qpdf\/.*\.(wasm|mjs|js)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'vellum-qpdf',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 180 },
            },
          },
          {
            urlPattern: /\/tesseract\/.*\.(wasm|js)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'vellum-tesseract-core',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 180 },
            },
          },
          {
            urlPattern: /\/tesseract\/lang\/.*\.traineddata(\.gz)?$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'vellum-tesseract-lang',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 180 },
            },
          },
          {
            urlPattern: /\/pdfjs\/.*\.(js|mjs|wasm)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'vellum-pdfjs',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 180 },
            },
          },
        ],
      },
      devOptions: {
        // Désactivé en dev : un service worker qui met en cache pendant
        // `npm run dev` complique l'itération (assets figés). La PWA se
        // vérifie en build + preview, comme documenté dans le README.
        enabled: false,
      },
    }),
  ],
  build: {
    target: 'es2022',
  },
})
