import { Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ToolShell, ToolSkeleton } from './components/ToolShell'
import { dict } from './lib/dict'
import { langFromPath, type Lang } from './lib/i18n'
import { pageDifferee } from './lib/page-differee'
import { segmentVers } from './lib/slugs.ts'
import { getTool } from './lib/tools'
import Home from './pages/Home'
import ToolsIndex from './pages/ToolsIndex'

// Page de capture interne (image de partage 1200×630) : hors Layout — ni
// en-tête, ni pied de page, ni préfixe de langue — et hors registre SEO, donc
// jamais prérendue ni indexée. Voir src/pages/Og3d.tsx.
const Og3d = pageDifferee(() => import('./pages/Og3d'))

const toolRoutes: { slug: string; Component: React.LazyExoticComponent<React.ComponentType> }[] = [
  { slug: 'lire', Component: pageDifferee(() => import('./pages/tools/ViewPdf')) },
  { slug: 'fusionner', Component: pageDifferee(() => import('./pages/tools/MergePdf')) },
  { slug: 'diviser', Component: pageDifferee(() => import('./pages/tools/SplitPdf')) },
  { slug: 'extraire-pages', Component: pageDifferee(() => import('./pages/tools/ExtractPages')) },
  { slug: 'supprimer-pages', Component: pageDifferee(() => import('./pages/tools/RemovePages')) },
  { slug: 'organiser', Component: pageDifferee(() => import('./pages/tools/OrganizePages')) },
  { slug: 'pivoter', Component: pageDifferee(() => import('./pages/tools/RotatePdf')) },
  { slug: 'redimensionner', Component: pageDifferee(() => import('./pages/tools/ResizePdf')) },
  { slug: 'livret', Component: pageDifferee(() => import('./pages/tools/NUpPdf')) },
  { slug: 'poster', Component: pageDifferee(() => import('./pages/tools/PosterPdf')) },
  { slug: 'couper-en-deux', Component: pageDifferee(() => import('./pages/tools/CouperEnDeux')) },
  { slug: 'imprimerie', Component: pageDifferee(() => import('./pages/tools/PrintMarksPdf')) },
  { slug: 'pdf-vers-images', Component: pageDifferee(() => import('./pages/tools/PdfToImages')) },
  { slug: 'extraire-images', Component: pageDifferee(() => import('./pages/tools/ExtractImages')) },
  { slug: 'images-vers-pdf', Component: pageDifferee(() => import('./pages/tools/ImagesToPdf')) },
  { slug: 'pdf-vers-texte', Component: pageDifferee(() => import('./pages/tools/PdfToText')) },
  { slug: 'compter-mots', Component: pageDifferee(() => import('./pages/tools/CompterMots')) },
  { slug: 'pdf-vers-markdown', Component: pageDifferee(() => import('./pages/tools/PdfToMarkdown')) },
  { slug: 'assistant', Component: pageDifferee(() => import('./pages/tools/AssistantPdf')) },
  { slug: 'nettoyer-texte-ia', Component: pageDifferee(() => import('./pages/tools/NettoyerTexteIa')) },
  { slug: 'filigrane', Component: pageDifferee(() => import('./pages/tools/WatermarkPdf')) },
  { slug: 'superposer', Component: pageDifferee(() => import('./pages/tools/OverlayPdf')) },
  { slug: 'numeroter', Component: pageDifferee(() => import('./pages/tools/PageNumbers')) },
  { slug: 'signer', Component: pageDifferee(() => import('./pages/tools/SignPdf')) },
  { slug: 'qr-facture', Component: pageDifferee(() => import('./pages/tools/QrFacture')) },
  { slug: 'creer-facture', Component: pageDifferee(() => import('./pages/tools/CreerFacture')) },
  { slug: 'formulaire', Component: pageDifferee(() => import('./pages/tools/FillForm')) },
  { slug: 'creer-formulaire', Component: pageDifferee(() => import('./pages/tools/CreerFormulaire')) },
  { slug: 'metadonnees', Component: pageDifferee(() => import('./pages/tools/EditMetadata')) },
  { slug: 'compresser', Component: pageDifferee(() => import('./pages/tools/CompressPdf')) },
  { slug: 'optimiser-web', Component: pageDifferee(() => import('./pages/tools/OptimiserWeb')) },
  { slug: 'rogner', Component: pageDifferee(() => import('./pages/tools/CropPdf')) },
  { slug: 'editer', Component: pageDifferee(() => import('./pages/tools/EditPdf')) },
  { slug: 'modifier-texte', Component: pageDifferee(() => import('./pages/tools/EditText')) },
  { slug: 'deverrouiller', Component: pageDifferee(() => import('./pages/tools/UnlockPdf')) },
  { slug: 'proteger', Component: pageDifferee(() => import('./pages/tools/ProtectPdf')) },
  { slug: 'nettoyer', Component: pageDifferee(() => import('./pages/tools/SanitizePdf')) },
  { slug: 'aplatir', Component: pageDifferee(() => import('./pages/tools/FlattenPdf')) },
  { slug: 'caviarder', Component: pageDifferee(() => import('./pages/tools/RedactPdf')) },
  { slug: 'ocr', Component: pageDifferee(() => import('./pages/tools/OcrPdf')) },
  { slug: 'comparer', Component: pageDifferee(() => import('./pages/tools/ComparePdf')) },
  { slug: 'lot', Component: pageDifferee(() => import('./pages/tools/BatchPdf')) },
  { slug: 'chaine', Component: pageDifferee(() => import('./pages/tools/ChainePdf')) },
  { slug: 'reparer', Component: pageDifferee(() => import('./pages/tools/RepairPdf')) },
  { slug: 'ameliorer-scan', Component: pageDifferee(() => import('./pages/tools/EnhanceScanPdf')) },
  { slug: 'pages-blanches', Component: pageDifferee(() => import('./pages/tools/BlankPages')) },
  { slug: 'pages-en-double', Component: pageDifferee(() => import('./pages/tools/DuplicatePages')) },
  { slug: 'redresser', Component: pageDifferee(() => import('./pages/tools/AutoRotatePdf')) },
  { slug: 'scanner', Component: pageDifferee(() => import('./pages/tools/CameraScan')) },
  { slug: 'transfert-appareils', Component: pageDifferee(() => import('./pages/tools/TransfertAppareils')) },
  { slug: 'rechercher', Component: pageDifferee(() => import('./pages/tools/RechercherPdf')) },
  { slug: 'pdf-vers-word', Component: pageDifferee(() => import('./pages/tools/PdfToWord')) },
  { slug: 'pdf-vers-excel', Component: pageDifferee(() => import('./pages/tools/PdfToExcel')) },
  { slug: 'pdf-vers-powerpoint', Component: pageDifferee(() => import('./pages/tools/PdfToPowerPoint')) },
  { slug: 'office-vers-pdf', Component: pageDifferee(() => import('./pages/tools/OfficeToPdf')) },
  { slug: 'odt-vers-pdf', Component: pageDifferee(() => import('./pages/tools/OdtToPdf')) },
  { slug: 'epub-vers-pdf', Component: pageDifferee(() => import('./pages/tools/EpubToPdf')) },
  { slug: 'rtf-vers-pdf', Component: pageDifferee(() => import('./pages/tools/RtfToPdf')) },
  { slug: 'markdown-vers-pdf', Component: pageDifferee(() => import('./pages/tools/MarkdownToPdf')) },
  { slug: 'numerotation-bates', Component: pageDifferee(() => import('./pages/tools/BatesNumbers')) },
  { slug: 'diviser-par-taille', Component: pageDifferee(() => import('./pages/tools/SplitBySize')) },
  { slug: 'signets', Component: pageDifferee(() => import('./pages/tools/BookmarksPdf')) },
  { slug: 'table-des-matieres', Component: pageDifferee(() => import('./pages/tools/TocPdf')) },
  { slug: 'pieces-jointes', Component: pageDifferee(() => import('./pages/tools/AttachmentsPdf')) },
  { slug: 'inspecter', Component: pageDifferee(() => import('./pages/tools/InspectPdf')) },
  { slug: 'accessibilite', Component: pageDifferee(() => import('./pages/tools/AccessibilitePdf')) },
  { slug: 'signer-certificat', Component: pageDifferee(() => import('./pages/tools/SignCertificate')) },
  { slug: 'verifier-signature', Component: pageDifferee(() => import('./pages/tools/VerifySignature')) },
  { slug: 'inventaire', Component: pageDifferee(() => import('./pages/tools/InventoryPdf')) },
  { slug: 'niveaux-de-gris', Component: pageDifferee(() => import('./pages/tools/GrayscalePdf')) },
  { slug: 'retirer-filigrane', Component: pageDifferee(() => import('./pages/tools/RemoveWatermarkPdf')) },
  { slug: 'pdf-a', Component: pageDifferee(() => import('./pages/tools/PdfToPdfA')) },
  { slug: 'monter-un-dossier', Component: pageDifferee(() => import('./pages/tools/MonterDossier')) },
]

const metierRoutes: { path: string; Component: React.LazyExoticComponent<React.ComponentType> }[] = [
  { path: 'metiers/avocats', Component: pageDifferee(() => import('./pages/metiers/Avocats')) },
  { path: 'metiers/fiduciaires', Component: pageDifferee(() => import('./pages/metiers/Fiduciaires')) },
  { path: 'metiers/ressources-humaines', Component: pageDifferee(() => import('./pages/metiers/Rh')) },
  { path: 'metiers/sante', Component: pageDifferee(() => import('./pages/metiers/Sante')) },
]

const Etudiants = pageDifferee(() => import('./pages/segments/Etudiants'))
const Ecoles = pageDifferee(() => import('./pages/segments/Ecoles'))
const Candidature = pageDifferee(() => import('./pages/segments/Candidature'))
const Bourse = pageDifferee(() => import('./pages/segments/Bourse'))
const RectangleNoir = pageDifferee(() => import('./pages/RectangleNoir'))
const Memoire = pageDifferee(() => import('./pages/segments/Memoire'))
const Logement = pageDifferee(() => import('./pages/segments/Logement'))
const Alternatives = pageDifferee(() => import('./pages/Alternatives'))
const Comparatif = pageDifferee(() => import('./pages/Comparatif'))
const Etude = pageDifferee(() => import('./pages/Etude'))
const Attestation = pageDifferee(() => import('./pages/Attestation'))
const Pricing = pageDifferee(() => import('./pages/Pricing'))
const Privacy = pageDifferee(() => import('./pages/Privacy'))
const LegalNotice = pageDifferee(() => import('./pages/LegalNotice'))
const Terms = pageDifferee(() => import('./pages/Terms'))
const Faq = pageDifferee(() => import('./pages/Faq'))
const NotFound = pageDifferee(() => import('./pages/NotFound'))

function PageFallback() {
  // La langue vient de l'URL, comme partout ailleurs : « Wird geladen… » sur
  // /de, « Caricamento… » sur /it, jamais de français codé en dur.
  const { pathname } = useLocation()
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-ink-500">
      {dict[langFromPath(pathname)].common.loading}
    </div>
  )
}

/**
 * Repli des pages outil : l'habillage complet (fil d'Ariane, titre, accroche,
 * badge, FAQ) vient du registre et se rend dès le premier écran ; seul
 * l'intérieur de la carte attend le chunk. Sans cela, un « Chargement… » de
 * 40 vh laissait sauter le pied de page à l'arrivée du contenu (CLS 0,52
 * mesuré) et le titre — élément LCP — n'apparaissait qu'après le chunk.
 */
function ToolFallback({ slug }: { slug: string }) {
  const tool = getTool(slug)
  if (!tool) return <PageFallback />
  return (
    <ToolShell tool={tool} wide={slug === 'lire'}>
      <ToolSkeleton />
    </ToolShell>
  )
}

/**
 * Arbre de routes partagé, monté quatre fois (racine, /de, /it, /en). Les
 * chemins sont écrits en français — la représentation canonique de tout le
 * code — puis traduits segment par segment pour la langue montée (table dans
 * src/lib/slugs.ts). Génère un tableau
 * plutôt qu'un composant pour que les <Route> restent des enfants directs
 * de leur <Route> parent, comme l'exige react-router.
 */
function routeChildren(lang: Lang) {
  /** Chemin de route localisé à partir du chemin canonique français. */
  const p = (chemin: string) =>
    chemin
      .split('/')
      .map((segment) => segmentVers(segment, lang))
      .join('/')
  const prefix = `${lang}:`

  return [
    <Route key={`${prefix}index`} index element={<Home />} />,
    <Route key={`${prefix}outils`} path={p('outils')} element={<ToolsIndex />} />,
    ...toolRoutes.map(({ slug, Component }) => (
      <Route
        key={`${prefix}outils/${slug}`}
        path={p(`outils/${slug}`)}
        element={
          <Suspense fallback={<ToolFallback slug={slug} />}>
            <Component />
          </Suspense>
        }
      />
    )),
    ...metierRoutes.map(({ path, Component }) => (
      <Route
        key={`${prefix}${path}`}
        path={p(path)}
        element={
          <Suspense fallback={<PageFallback />}>
            <Component />
          </Suspense>
        }
      />
    )),
    <Route
      key={`${prefix}etudiants`}
      path={p('etudiants')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Etudiants />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}ecoles`}
      path={p('ecoles')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Ecoles />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}candidature`}
      path={p('candidature')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Candidature />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}bourse`}
      path={p('bourse')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Bourse />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}memoire`}
      path={p('memoire')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Memoire />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}logement`}
      path={p('logement')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Logement />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}rectangle-noir`}
      path={p('rectangle-noir')}
      element={
        <Suspense fallback={<PageFallback />}>
          <RectangleNoir />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}alternatives`}
      path={p('alternatives')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Alternatives />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}alternatives/comparatif`}
      path={`${p('alternatives')}/:concurrent`}
      element={
        <Suspense fallback={<PageFallback />}>
          <Comparatif />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}etude`}
      path={p('etude')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Etude />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}attestation`}
      path={p('attestation')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Attestation />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}tarifs`}
      path={p('tarifs')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Pricing />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}confidentialite`}
      path={p('confidentialite')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Privacy />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}mentions-legales`}
      path={p('mentions-legales')}
      element={
        <Suspense fallback={<PageFallback />}>
          <LegalNotice />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}conditions`}
      path={p('conditions')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Terms />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}faq`}
      path={p('faq')}
      element={
        <Suspense fallback={<PageFallback />}>
          <Faq />
        </Suspense>
      }
    />,
    <Route
      key={`${prefix}404`}
      path="*"
      element={
        <Suspense fallback={<PageFallback />}>
          <NotFound />
        </Suspense>
      }
    />,
  ]
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>{routeChildren('fr')}</Route>
      <Route path="de" element={<Layout />}>
        {routeChildren('de')}
      </Route>
      <Route path="it" element={<Layout />}>
        {routeChildren('it')}
      </Route>
      <Route path="en" element={<Layout />}>
        {routeChildren('en')}
      </Route>
      <Route path="es" element={<Layout />}>
        {routeChildren('es')}
      </Route>
      <Route path="pt" element={<Layout />}>
        {routeChildren('pt')}
      </Route>
      <Route path="hi" element={<Layout />}>
        {routeChildren('hi')}
      </Route>
      <Route path="ar" element={<Layout />}>
        {routeChildren('ar')}
      </Route>
      <Route path="th" element={<Layout />}>
        {routeChildren('th')}
      </Route>
      <Route path="ja" element={<Layout />}>
        {routeChildren('ja')}
      </Route>
      <Route path="uk" element={<Layout />}>
        {routeChildren('uk')}
      </Route>
      <Route path="ko" element={<Layout />}>
        {routeChildren('ko')}
      </Route>
      <Route path="ru" element={<Layout />}>
        {routeChildren('ru')}
      </Route>
      <Route path="zh" element={<Layout />}>
        {routeChildren('zh')}
      </Route>
      <Route path="pl" element={<Layout />}>
        {routeChildren('pl')}
      </Route>
      <Route path="tr" element={<Layout />}>
        {routeChildren('tr')}
      </Route>
      <Route path="id" element={<Layout />}>
        {routeChildren('id')}
      </Route>
      <Route path="nl" element={<Layout />}>
        {routeChildren('nl')}
      </Route>
      <Route path="vi" element={<Layout />}>
        {routeChildren('vi')}
      </Route>
      <Route
        path="og-3d"
        element={
          <Suspense fallback={null}>
            <Og3d />
          </Suspense>
        }
      />
    </Routes>
  )
}
