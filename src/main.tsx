import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'
import { estHotePublic } from './lib/cabinet'
import { installerTemoin } from './lib/temoin'
import { installerMesureUsage } from './lib/mesure'
import { EnvoiMesuresAuChangementDePage } from './components/EnvoiMesures'

// Témoin réseau : enveloppe fetch/XHR/beacon avant le premier rendu, pour que
// le panneau de résultat de chaque outil puisse dire ce que la page a
// réellement envoyé pendant le traitement (voir lib/temoin.ts).
installerTemoin()

/*
 * Mesure d'audience : Vercel Web Analytics, et rien d'autre. Compatible
 * avec la promesse « aucune connexion vers un tiers » : le script et les
 * pages vues passent par /_vercel/insights/* sur notre propre origine
 * (CSP script-src/connect-src 'self' inchangés), sans cookie ni
 * identifiant persistant — pas de bandeau requis (nLPD/RGPD). Rien n'est
 * envoyé sur le contenu des fichiers traités, qui ne quittent jamais
 * l'appareil. Le composant est inerte tant que Web Analytics n'est pas
 * activé pour le projet dans le tableau de bord Vercel.
 *
 * Hors de notre hébergement (installation réseau interne d'un cabinet,
 * poste de développement), le script /_vercel/insights n'existe pas : on ne
 * monte pas le composant, pour qu'aucune requête n'échoue en console chez
 * un client — et pour que l'installation interne n'émette rien du tout.
 * Le prédicat vit dans lib/cabinet.ts : une seule définition du « site
 * public » pour l'audience ET pour la charte cabinet.
 */
const surVercel = estHotePublic()

/*
 * Le transfert d'appareils met sa clé AES dans le fragment de l'URL
 * (/transfert#s=…&k=…). Le fragment ne part jamais vers un serveur dans une
 * requête HTTP, mais Web Analytics envoie l'URL complète de la page : sans ce
 * filtre, la clé de chiffrement partirait avec la page vue. Tout ce qui suit
 * un « # » est retiré avant l'envoi, pour les pages vues comme pour les
 * événements.
 */
const sansFragment = (evenement: BeforeSendEvent): BeforeSendEvent => ({
  ...evenement,
  url: evenement.url.replace(/#.*$/, ''),
})

/*
 * Mesure d'usage (lib/mesure.ts) : quel outil a servi, jamais le nom ni le
 * contenu du fichier. Les usages notés partent au changement de page, hors de
 * la fenêtre mesurée par le témoin réseau.
 */
if (surVercel) installerMesureUsage()

const racine = document.getElementById('root')!
const arbre = (
  <StrictMode>
    <BrowserRouter>
      <App />
      {surVercel && <EnvoiMesuresAuChangementDePage />}
    </BrowserRouter>
    {surVercel && <Analytics mode="production" beforeSend={sansFragment} />}
  </StrictMode>
)

/*
 * En production, le HTML de chaque page est produit au build (prérendu :
 * src/entry-server.tsx + scripts/prerender.mjs) : React s'attache au balisage
 * existant plutôt que de l'effacer pour le redessiner — la page est lisible
 * avant même que ce script soit arrivé. En développement (`vite dev`), la
 * racine est vide : montage classique.
 */
if (racine.hasChildNodes()) hydrateRoot(racine, arbre)
else createRoot(racine).render(arbre)
