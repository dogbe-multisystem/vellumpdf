import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Build du rendu côté serveur (voir src/entry-server.tsx), consommé par
 * scripts/prerender.mjs. Configuration séparée de vite.config.ts : ni
 * Tailwind (le CSS est celui du build client), ni le plugin PWA (le service
 * worker n'a rien à faire dans un module Node).
 *
 * Sortie : dist-ssr/entry-server.js, jamais publié (dossier ignoré par git et
 * hors du dossier `dist` que Vercel sert).
 */
export default defineConfig({
  plugins: [react()],
  // Les fichiers de public/ appartiennent au build client : rien à copier ici.
  publicDir: false,
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    emptyOutDir: true,
    target: 'node22',
    // Un seul fichier : les composants paresseux sont inclus au lieu de
    // passer par des import() séparés, plus simples à charger sous Node.
    rollupOptions: {
      output: { codeSplitting: false },
      // Module virtuel fourni par vite-plugin-pwa au build client, importé
      // dynamiquement dans un effet (PwaController) : jamais exécuté sous
      // Node, il suffit de le laisser tel quel.
      external: ['virtual:pwa-register'],
    },
  },
  ssr: {
    // React et ses dépendances sont chargés depuis node_modules ; les
    // bibliothèques lourdes des outils (pdf.js, Tesseract, Three…) restent
    // externes aussi : elles ne sont importées qu'à l'usage, dans le
    // navigateur.
    noExternal: [],
  },
})
