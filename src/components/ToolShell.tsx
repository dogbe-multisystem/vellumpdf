import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { toolName, toolShort, toolTagline, type ToolDef } from '../lib/tools'
import { voisinsDe } from '../lib/voisins'
import { TITRES_OUTILS } from '../lib/titres-outils'
import { langFromPath, withLang, type Lang } from '../lib/i18n'
import { blocDiffere } from '../lib/page-differee'
import { PrivacyBadge } from './ui'
import { EnBref } from './EnBref'
import { renvoiPourOutil } from '../lib/situations'
import { prechargerTraitement } from '../lib/bibliotheques'
import { oublierDepot } from '../lib/temoin'
import { OutilCourant } from './outil-courant'
import { useCarteVisible } from '../lib/regard'

// La FAQ et ses ~400 Ko de texte ne sont chargés que sur une page d'outil,
// une fois le gabarit affiché — jamais dans le bundle d'entrée (voir
// ToolFaqSection.tsx). Même raison pour le mode d'emploi (ToolStepsSection.tsx).
// Les deux chunks sont réunis derrière un seul `lazy` : deux composants
// paresseux frères dans le même Suspense restaient bloqués sur le repli lors
// d'une navigation interne (le second chunk n'était jamais demandé).
const SectionsTexte = blocDiffere<{ slug: string; lang: Lang }>(() =>
  Promise.all([import('./ToolStepsSection'), import('./ToolFaqSection')]).then(
    ([etapes, faq]) => ({
      default: ({ slug, lang }: { slug: string; lang: Lang }) => (
        <>
          <etapes.default slug={slug} lang={lang} />
          <faq.default slug={slug} lang={lang} />
        </>
      ),
    }),
  ),
)

/** Fil d'Ariane : les deux seuls textes propres à ce gabarit. */
const BREADCRUMB: Record<Lang, { home: string; tools: string }> = {
  fr: { home: 'Accueil', tools: 'Outils' },
  de: { home: 'Startseite', tools: 'Werkzeuge' },
  it: { home: 'Pagina iniziale', tools: 'Strumenti' },
  en: { home: 'Home', tools: 'Tools' },
  es: { home: 'Inicio', tools: 'Herramientas' },
  pt: { home: 'Início', tools: 'Ferramentas' },
  hi: { home: 'होम', tools: 'टूल्स' },
  ar: { home: 'الرئيسية', tools: 'الأدوات' },
  th: { home: 'หน้าแรก', tools: 'เครื่องมือ' },
  ja: { home: 'ホーム', tools: 'ツール' },
  uk: { home: 'Головна', tools: 'Інструменти' },
  ko: { home: '홈', tools: '도구' },
  ru: { home: 'Главная', tools: 'Инструменты' },
  zh: { home: '首页', tools: '工具' },
  pl: { home: 'Strona główna', tools: 'Narzędzia' },
  tr: { home: 'Ana sayfa', tools: 'Araçlar' },
  id: { home: 'Beranda', tools: 'Alat' },
  nl: { home: 'Home', tools: 'Tools' },
  vi: { home: 'Trang chủ', tools: 'Công cụ' },
}

/**
 * Gabarit commun des pages outil : fil d'Ariane, en-tête avec icône,
 * badge confidentialité, puis contenu dans une carte.
 *
 * La langue vient de l'URL : le titre, l'accroche et le fil d'Ariane suivent
 * donc automatiquement /de et /it, sans que chaque page ait à s'en occuper.
 */
export function ToolShell({
  tool,
  children,
  wide = false,
  privacyLabel,
}: {
  tool: ToolDef
  children: ReactNode
  /** Élargit la colonne : réservé aux outils qui affichent une page entière. */
  wide?: boolean
  /**
   * Remplace « Vos fichiers ne quittent jamais votre appareil » quand la
   * phrase serait fausse : le transfert entre appareils fait justement partir
   * le fichier, vers l'autre appareil de la personne.
   */
  privacyLabel?: string
}) {
  const Icon = tool.icon
  const carte = useCarteVisible()
  const lang = langFromPath(useLocation().pathname)
  const fil = BREADCRUMB[lang]
  // Titre de la page : le h1 rédigé dans seo.ts (« Caviarder un PDF »),
  // formulé comme les gens le cherchent, plutôt que le nom court de l'outil
  // (« Caviarder PDF »), qui reste celui des cartes et du fil d'Ariane.
  // Copie générée des h1 de seo.ts : scripts/titres-outils.mjs.
  const titre = TITRES_OUTILS[tool.slug]?.[lang] ?? toolName(tool, lang)

  // pdf-lib n'est plus dans le chunk de la page (voir lib/bibliotheques.ts) :
  // on le fait venir après l'affichage, pour qu'il soit déjà là au premier
  // dépôt de fichier sans avoir concurrencé le premier affichage ni
  // l'hydratation.
  // En quittant l'outil, le témoin réseau oublie le dépôt en cours : le
  // prochain outil repart d'un compteur vierge.
  useEffect(() => oublierDepot, [])

  // Déclencheur : le premier geste (toucher, pointeur, clavier, fichier
  // glissé sur la fenêtre) ou, à défaut, 3,5 s après l'affichage. Lancé plus
  // tôt, ses 180 Ko concurraient le premier affichage sur mobile (mesuré le
  // 26.09.2026) ; choisir un fichier prend de toute façon plus longtemps.
  useEffect(() => {
    const gestes = ['pointerdown', 'pointerover', 'touchstart', 'keydown', 'dragenter'] as const
    let fait = false
    const lancer = () => {
      if (fait) return
      fait = true
      nettoyer()
      prechargerTraitement()
    }
    const minuterie = window.setTimeout(lancer, 3500)
    const nettoyer = () => {
      window.clearTimeout(minuterie)
      for (const g of gestes) window.removeEventListener(g, lancer)
    }
    for (const g of gestes) window.addEventListener(g, lancer, { passive: true })
    return nettoyer
  }, [])

  return (
    <OutilCourant.Provider value={tool.slug}>
      <div
        className={`mx-auto w-full px-4 py-10 md:py-14 ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}
      >
        <nav className="mb-8 flex items-center gap-1.5 text-xs text-ink-500">
          <Link to={withLang('/', lang)} className="transition hover:text-ink-900">
            {fil.home}
          </Link>
          <ChevronRight className="size-3" />
          <Link to={withLang('/outils', lang)} className="transition hover:text-ink-900">
            {fil.tools}
          </Link>
          <ChevronRight className="size-3" />
          <span className="font-medium text-ink-900">{toolName(tool, lang)}</span>
        </nav>

        <header className="mb-8">
          <div className="mb-4 flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300 shadow-card">
              <Icon className="size-5" />
            </span>
            <h1 className="font-display text-3xl font-semibold text-ink-900 md:text-4xl">
              {titre}
            </h1>
          </div>
          <p className="mb-3 text-ink-500">{toolTagline(tool, lang)}</p>
          <EnBref lang={lang} className="mb-4" />
          <PrivacyBadge label={privacyLabel} />
        </header>

        <div ref={carte} className="rounded-3xl bg-white p-5 shadow-card md:p-8">
          {children}
        </div>

        <SituationNudge slug={tool.slug} lang={lang} />

        <OutilsVoisins slug={tool.slug} lang={lang} />

        {/* Hauteur réservée pendant le chargement de la FAQ : sans elle, le pied
            de page remontait puis redescendait à l'arrivée du chunk (décalage
            de mise en page mesuré à 0,05 sur bureau). 28 rem couvre trois
            questions, le minimum d'un outil ; le pied de page reste ainsi
            hors écran jusqu'à ce que le vrai contenu prenne la place. 52 rem
            depuis l'ajout du mode d'emploi, qui occupe la place des deux
            premières questions. */}
        <TexteOutil key={`${lang}:${tool.slug}`} slug={tool.slug} lang={lang} />
      </div>
    </OutilCourant.Provider>
  )
}

/** Vrai jusqu'au premier affichage de TexteOutil (hydratation du HTML prérendu). */
let hydratationEnCours = true

/**
 * Mode d'emploi et FAQ de l'outil.
 *
 * À l'arrivée directe sur la page (cas de toute visite venue d'un moteur),
 * le HTML prérendu contient déjà ces textes : on les reprend tels quels au
 * lieu de télécharger les deux chunks (~415 Ko, les textes de tous les
 * outils dans toutes les langues) pour réafficher les mêmes phrases.
 * Mesuré le 26.09.2026 : ces chunks faisaient passer les pages d'outil de 96
 * à 72 au score de performance mobile (FCP simulé 1,8 → 3,4 s).
 *
 * Le conteneur porte la clé langue:outil ; si le DOM trouvé au premier rendu
 * n'est pas celui de cette page (navigation interne depuis un autre outil),
 * on retombe sur le chargement paresseux habituel.
 */
function TexteOutil({ slug, lang }: { slug: string; lang: Lang }) {
  const cle = `${lang}:${slug}`
  const [htmlPrerendu] = useState(() => {
    if (!hydratationEnCours || typeof document === 'undefined') return null
    const el = document.getElementById('texte-outil')
    return el && el.dataset.cle === cle && el.querySelector('section') ? el.innerHTML : null
  })
  // Après le premier affichage, plus jamais de lecture du DOM : lors d'une
  // navigation interne, le conteneur trouvé pouvait être notre propre repli
  // d'attente, qui restait alors figé à la place du texte.
  useEffect(() => {
    hydratationEnCours = false
  }, [])
  if (htmlPrerendu !== null) {
    return (
      <div id="texte-outil" data-cle={cle} dangerouslySetInnerHTML={{ __html: htmlPrerendu }} />
    )
  }
  return (
    <div id="texte-outil" data-cle={cle}>
      <Suspense fallback={<div aria-hidden className="mt-10 min-h-[52rem]" />}>
        <SectionsTexte slug={slug} lang={lang} />
      </Suspense>
    </div>
  )
}

/**
 * Intérieur de carte affiché pendant le chargement paresseux d'un outil : même
 * gabarit qu'une zone de dépôt vide (mêmes hauteurs), pour que le pied de
 * page ne bouge pas d'un pixel quand le vrai composant arrive. Utilisé par
 * App.tsx comme repli de Suspense, autour de ToolShell.
 */
export function ToolSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-[16.25rem] animate-pulse flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-ink-900/10 bg-vellum-100/60"
    >
      <span className="size-16 rounded-full bg-ink-900/10" />
      <span className="h-5 w-40 rounded-full bg-ink-900/10" />
      <span className="h-3.5 w-56 rounded-full bg-ink-900/[0.06]" />
    </div>
  )
}

/**
 * Renvoi vers la page de situation correspondante, juste sous l'outil.
 *
 * Posé là parce que c'est le moment où la difficulté est présente à l'esprit :
 * on compresse parce qu'un dépôt a refusé un fichier, on redresse parce qu'une
 * pièce d'identité a été photographiée de travers. Le pied de page, lui, ne
 * touche personne — il faut descendre le chercher.
 *
 * Le texte dit ce que vit le lecteur avant de proposer quoi que ce soit : un
 * encart qui commence par se vendre se fait ignorer.
 */
const TITRE_VOISINS: Record<Lang, string> = {
  fr: 'Souvent utilisés ensuite',
  de: 'Oft danach verwendet',
  it: 'Spesso usati in seguito',
  en: 'Often used next',
  es: 'Usados a menudo después',
  pt: 'Usados com frequência em seguida',
  hi: 'इसके बाद अक्सर इस्तेमाल किए जाने वाले टूल',
  ar: 'يُستخدم غالبًا بعد ذلك',
  th: 'มักใช้ต่อจากนี้',
  ja: 'このあとによく使われるツール',
  uk: 'Часто використовують далі',
  ko: '이어서 자주 사용하는 도구',
  ru: 'Часто используют после этого',
  zh: '接下来常用',
  pl: 'Często używane później',
  tr: 'Ardından sıkça kullanılanlar',
  id: 'Sering digunakan setelah ini',
  nl: 'Vaak daarna gebruikt',
  vi: 'Thường được dùng tiếp theo',
}

/**
 * Quatre outils voisins, en liens réels : l'étape suivante pour la personne,
 * et le maillage entre pages d'outils pour les moteurs (voir lib/voisins.ts).
 * Rendu côté serveur comme le reste du gabarit, donc présent dans le HTML.
 */
function OutilsVoisins({ slug, lang }: { slug: string; lang: Lang }) {
  const voisins = voisinsDe(slug)
  if (voisins.length === 0) return null
  return (
    <nav aria-label={TITRE_VOISINS[lang]} className="mt-8">
      <h2 className="mb-3 text-sm font-semibold text-ink-900">{TITRE_VOISINS[lang]}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {voisins.map((v) => {
          const Icon = v.icon
          return (
            <li key={v.slug}>
              <Link
                to={withLang(`/outils/${v.slug}`, lang)}
                className="group flex h-full items-start gap-3 rounded-2xl border border-ink-900/8 bg-white p-4 transition hover:border-ink-900/25"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-gold-300">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink-900 group-hover:underline">
                    {toolName(v, lang)}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-500">{toolShort(v, lang)}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function SituationNudge({ slug, lang }: { slug: string; lang: Lang }) {
  const renvoi = renvoiPourOutil(slug, lang)
  if (!renvoi) return null
  return (
    <aside className="mt-8 rounded-2xl border border-gold-300/40 bg-vellum-100/70 p-5 md:p-6">
      <p className="text-sm leading-relaxed text-ink-700">{renvoi.texte}</p>
      <Link
        to={withLang(renvoi.chemin, lang)}
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 underline decoration-gold-300 decoration-2 underline-offset-4 transition hover:decoration-ink-900"
      >
        {renvoi.lien}
        <ChevronRight className="size-4" />
      </Link>
    </aside>
  )
}
