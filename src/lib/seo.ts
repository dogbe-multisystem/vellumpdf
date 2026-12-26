/**
 * Métadonnées par route.
 *
 * Servent deux fois : le script de prérendu les injecte dans le HTML statique
 * (pour les moteurs de recherche et les moteurs génératifs, qui n'exécutent pas
 * toujours le JavaScript), et le composant <Seo> les applique lors de la
 * navigation côté client.
 */
import { EDITEUR } from './commerce.ts'
import { langFromPath, stripLang, type Lang } from './i18n.ts'
import { getTool, toolTagline } from './tools.ts'
import { pagesSeoEsDraft } from './seo-es.ts'
import { pagesSeoPtDraft } from './seo-pt.ts'
import { pagesSeoHiDraft } from './seo-hi.ts'
import { pagesSeoArDraft } from './seo-ar.ts'
import { pagesSeoThDraft } from './seo-th.ts'
import { pagesSeoJaDraft } from './seo-ja.ts'
import { pagesSeoUkDraft } from './seo-uk.ts'
import { pagesSeoKoDraft } from './seo-ko.ts'
import { pagesSeoRuDraft } from './seo-ru.ts'
import { pagesSeoZhDraft } from './seo-zh.ts'
import { pagesSeoPlDraft } from './seo-pl.ts'
import { pagesSeoTrDraft } from './seo-tr.ts'
import { pagesSeoIdDraft } from './seo-id.ts'
import { pagesSeoNlDraft } from './seo-nl.ts'
import { pagesSeoViDraft } from './seo-vi.ts'

export const SITE_URL = 'https://vellumpdf.ch'
export const SITE_NAME = 'VellumPDF'

/**
 * Largeur approximative d'un titre dans les résultats de recherche : un
 * caractère chinois, japonais ou coréen occupe deux colonnes, un signe
 * combinant (thaï, devanagari, arabe vocalisé) aucune.
 */
function largeurTitre(titre: string): number {
  let largeur = 0
  for (const c of titre) {
    if (/\p{Mn}/u.test(c)) continue
    largeur += /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/.test(c) ? 2 : 1
  }
  return largeur
}

/** Au-delà, Google coupe le titre par « … » ou le réécrit. */
const LARGEUR_TITRE_MAX = 65

/**
 * Un titre trop long perd d'abord sa fin : c'est le nom du site qui saute, et
 * avec lui un bout de la promesse. Dans ce cas seulement, le suffixe
 * « — VellumPDF » est retiré : Google affiche déjà le nom du site au-dessus du
 * titre, et le titre garde sa promesse entière.
 */
export function titreSerre(titre: string): string {
  if (largeurTitre(titre) <= LARGEUR_TITRE_MAX) return titre
  return titre.replace(/\s*(?:—|——)\s*VellumPDF$/, '')
}

export interface PageSeo {
  /** Chemin canonique français sans barre oblique finale ; '' pour l'accueil. */
  path: string
  title: string
  description: string
  /** Titre visible, repris dans le HTML prérendu. */
  h1: string
  /** Deux ou trois phrases de contenu réel, lues par les robots. */
  resume: string
  /** Langue de cette entrée. */
  lang: Lang
}

/** Entrée sans langue, utilisée pour rédiger les tableaux avant de leur attacher `lang`. */
export type PageSeoDraft = Omit<PageSeo, 'lang'>

const outilsSeoDraft: PageSeoDraft[] = [
  {
    path: '/outils/lire',
    title: 'Ouvrir un PDF gratuitement, sans téléverser — VellumPDF',
    description:
      'Lecteur PDF gratuit qui ouvre vos documents dans le navigateur : zoom, rotation, recherche, impression, mot de passe. Aucun fichier n’est envoyé sur un serveur.',
    h1: 'Lire un PDF',
    resume:
      'VellumPDF ouvre un document PDF directement dans le navigateur, sans logiciel à installer ni compte à créer : pages affichées une à une, vignettes de navigation, zoom, ajustement à la largeur ou à la page entière, rotation de l’affichage et recherche de texte dans tout le document. Les fichiers protégés par mot de passe s’ouvrent en saisissant celui-ci, et le document d’origine peut être imprimé ou téléchargé tel quel. L’ouverture et l’affichage sont calculés par votre appareil : le fichier n’est ni téléversé, ni stocké, ni consulté par un serveur.',
  },
  {
    path: '/outils/formulaire',
    title: 'Remplir un formulaire PDF gratuitement, sans envoi — VellumPDF',
    description:
      'Complétez les champs d’un formulaire PDF dans votre navigateur, puis verrouillez vos réponses. Vos données personnelles ne quittent jamais votre appareil.',
    h1: 'Remplir un formulaire PDF',
    resume:
      'VellumPDF ouvre les champs d’un formulaire PDF — texte, cases à cocher, boutons radio, listes déroulantes — et vous laisse les compléter directement dans le navigateur. Une option verrouille ensuite les réponses, pour que le document envoyé ne puisse plus être modifié. Formulaires administratifs, contrats, questionnaires RH : les informations saisies restent sur votre appareil, aucun serveur ne les voit passer.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Modifier le texte d’un PDF gratuitement, en ligne — VellumPDF',
    description:
      'Modifiez, remplacez ou effacez le texte déjà écrit dans un PDF : cliquez sur un passage, réécrivez-le ou videz-le. Gratuit, sans inscription ni envoi du fichier.',
    h1: 'Modifier le texte d’un PDF',
    resume:
      'VellumPDF permet de corriger le texte existant d’un document PDF sans logiciel à installer. Chaque passage repéré devient modifiable : vous cliquez dessus, vous le réécrivez, et le texte d’origine est supprimé du fichier produit plutôt que simplement recouvert. Le traitement a lieu entièrement dans votre navigateur : le document n’est jamais transmis à un serveur.',
  },
  {
    path: '/outils/caviarder',
    title: 'Comment caviarder un PDF pour de bon, gratuitement — VellumPDF',
    description:
      'Caviarder un PDF, c’est supprimer le texte du fichier, pas le recouvrir d’un rectangle noir. VellumPDF le fait dans votre navigateur, sans envoi ni compte.',
    h1: 'Caviarder un PDF',
    resume:
      'Caviarder un PDF consiste à supprimer un passage, pas à le recouvrir d’un rectangle noir : c’est ce que fait VellumPDF, entièrement dans le navigateur. Sur l’aperçu de chaque page, vous dessinez un rectangle sur la zone à masquer, puis validez : le texte visé disparaît du fichier produit, ce qu’un copier-coller sur la zone noircie suffit à vérifier. Un mode par motif propose aussi de repérer IBAN, numéro AVS, e-mail, téléphone ou dates à caviarder d’un coup, sous réserve de relecture avant confirmation. Un document scanné se caviarde de la même façon ; la détection automatique, elle, a besoin d’une couche de texte, obtenue au besoin par reconnaissance de caractères. Le fichier ne quitte jamais votre appareil.',
  },
  {
    path: '/outils/ocr',
    title: 'OCR de documents PDF gratuit, sans envoi — VellumPDF',
    description:
      'OCR de documents PDF : la reconnaissance de texte rend le document cherchable et copiable, dans plus de cent langues, grec, cyrillique, arabe et chinois compris.',
    h1: 'Reconnaissance de texte (OCR)',
    resume:
      'Faire l’OCR d’un document, c’est lui redonner un texte que l’on peut chercher et copier : VellumPDF le fait à partir d’un PDF scanné ou d’une simple photo au format JPG ou PNG. Le moteur de reconnaissance s’exécute dans le navigateur, avec ses fichiers hébergés sur le domaine de VellumPDF plutôt que sur un service d’intelligence artificielle tiers, et produit un PDF cherchable qui conserve la mise en page d’origine. Plus de cent langues sont proposées : le français, l’allemand, l’italien, l’anglais, l’espagnol et le portugais sont servis par VellumPDF, les autres (polonais, grec, russe, arabe, chinois, japonais…) téléchargent leur modèle une fois, au premier usage, depuis le dépôt public du projet Tesseract ; la couche de texte du PDF cherchable vaut pour toutes les écritures, et un pourcentage de confiance accompagne le résultat, pour signaler un scan de travers ou de faible qualité. Le traitement porte sur un document à la fois ; le fichier ne quitte pas votre appareil.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Déverrouiller un PDF protégé, gratuitement — VellumPDF',
    description:
      'Retirez le mot de passe et les restrictions d’un PDF auquel vous avez légitimement accès. Traitement local, sans téléversement.',
    h1: 'Déverrouiller un PDF',
    resume:
      'Cet outil retire le chiffrement et les restrictions d’un document PDF dont vous connaissez le mot de passe ou dont vous êtes l’ayant droit. L’opération se déroule dans votre navigateur, sans que le fichier soit transmis à un serveur.',
  },
  {
    path: '/outils/fusionner',
    title: 'Fusionner des PDF gratuitement, sans téléverser — VellumPDF',
    description:
      'Fusionnez des PDF, des images JPG ou PNG et des fichiers Word ou Excel en un seul PDF, dans l’ordre choisi. Gratuit, illimité, sans quitter votre appareil.',
    h1: 'Fusionner des PDF',
    resume:
      'Fusionner, combiner ou assembler plusieurs PDF — et même des photos ou des documents Word, Excel ou PowerPoint — en un seul document est utile pour regrouper un dossier de candidature, des factures ou des scans épars. Dans VellumPDF, déposez vos fichiers, réordonnez-les avec les flèches de la liste — ou triez-les automatiquement par nom ou par date — puis obtenez un PDF unique dans cet ordre. Il n’y a ni limite de taille imposée, ni file d’attente, ni compte à créer, car l’assemblage est calculé par votre propre appareil plutôt que par un serveur distant. Le fichier obtenu ne conserve pas les métadonnées ni les signets des documents d’origine ; pensez à les recréer si besoin.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Convertir un PDF en PDF/A gratuitement, en local — VellumPDF',
    description:
      'Conversion PDF/A-2B pour l’archivage long terme, en deux modes : conforme (ISO 19005-2, validé avec veraPDF) ou fidèle, texte préservé. Traitement entièrement local.',
    h1: 'Convertir en PDF/A',
    resume:
      'VellumPDF prépare un document pour l’archivage long terme au format PDF/A-2B, au choix en mode conforme — pages rastérisées, conformité ISO 19005-2 validée avec veraPDF — ou en mode fidèle, qui préserve le texte sans garantir la conformité. La conversion s’effectue sur votre appareil, sans qu’aucun fichier ne soit envoyé sur un serveur.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Monter un dossier PDF gratuitement, en local — VellumPDF',
    description:
      'Réunissez vos pièces en un seul PDF : page de garde, sommaire, pagination, signets et la taille maximale du portail. Rien ne quitte votre appareil.',
    h1: 'Monter un dossier',
    resume:
      'VellumPDF assemble les pièces d’un dossier de candidature, de bourse ou de logement en un document unique : chaque pièce est convertie en PDF — PDF, photo de téléphone, fichier Word, Excel ou PowerPoint — puis placée dans l’ordre choisi, derrière une page de garde et, au-delà de deux pièces, un sommaire qui donne le numéro de page réel de chacune. Les pages sont numérotées, un signet est posé par pièce, et le titre est écrit dans les métadonnées. Un profil de portail applique ensuite sa contrainte : si le fichier dépasse la taille maximale relevée, VellumPDF le compresse par paliers et dit lequel il a retenu ; si une pièce obligatoire manque, il refuse de produire tant que vous ne l’avez pas demandé explicitement. Chaque exigence de portail affichée porte l’adresse de la page où elle a été lue et la date du relevé. Tout se passe dans votre navigateur : aucune pièce n’est envoyée sur un serveur.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Couper les pages d’un PDF en deux, gratuitement — VellumPDF',
    description:
      'Séparez les doubles pages d’un livre ou d’un cahier scanné en pages simples. Gauche/droite ou haut/bas, texte intact, sans envoyer le fichier.',
    h1: 'Couper les pages en deux',
    resume:
      'Un livre ou un cahier scanné ouvert donne une page PDF qui en contient deux. VellumPDF coupe chaque page en deux moitiés, gauche et droite ou haut et bas, dans l’ordre de lecture choisi, et peut ne couper que les pages en paysage pour laisser entière une couverture scannée seule. Aucune image n’est recalculée : chaque moitié garde le contenu d’origine, le texte reste sélectionnable et le fichier ne quitte pas votre appareil.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Optimiser un PDF pour le web (linéariser), gratuit — VellumPDF',
    description:
      'Linéarisez un PDF pour que sa première page s’affiche avant la fin du téléchargement sur un site. Sans perte, sans envoyer le fichier.',
    h1: 'Optimiser un PDF pour le web',
    resume:
      'Un PDF publié sur un site est souvent téléchargé en entier avant que la première page apparaisse. La linéarisation, aussi appelée « Fast Web View », réordonne le fichier pour que le lecteur affiche la première page dès ses premiers octets. VellumPDF l’applique avec qpdf, compilé pour s’exécuter dans votre navigateur, et compacte le fichier au passage sans toucher au contenu, au texte ni aux signets.',
  },
  {
    path: '/outils/compresser',
    title: 'Compresser un PDF gratuitement, sans l’envoyer — VellumPDF',
    description:
      'Compressez un PDF et réduisez sa taille, niveau de qualité au choix. Traitement local, gratuit : vos fichiers ne quittent pas l’appareil.',
    h1: 'Compresser un PDF',
    resume:
      'Réduire la taille d’un PDF sert souvent à l’envoyer par e-mail ou à respecter la limite d’un formulaire en ligne. VellumPDF propose quatre niveaux : « Recommandé », le réglage d’office, recompresse seulement les images trop lourdes et garde le texte sélectionnable ; « Léger » réécrit le fichier sans perte ; « Équilibré » et « Maximum » rastérisent chaque page en image JPEG, ce qui réduit davantage le poids mais rend le texte non sélectionnable — utile pour un scan, moins pour un document texte. À la différence des outils en ligne habituels, aucun fichier n’est envoyé sur un serveur : compresser un PDF gratuitement s’effectue entièrement dans votre navigateur, sans compte ni limite de taille imposée.',
  },
  {
    path: '/outils/diviser',
    title: 'Diviser un PDF gratuitement, par plages de pages — VellumPDF',
    description:
      'Découpez un PDF par plages de pages, page par page, par paquets réguliers ou en pages impaires et paires. Traitement local, gratuit et illimité.',
    h1: 'Diviser un PDF',
    resume:
      'VellumPDF découpe un document PDF en plusieurs fichiers distincts selon les plages de pages que vous indiquez, par exemple pages 1 à 3 dans un fichier et 4 à 10 dans un autre. Chaque plage produit un PDF propre et immédiatement téléchargeable. La division s’effectue dans votre navigateur, sans transfert du document vers un serveur.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Extraire des pages d’un PDF gratuitement — VellumPDF',
    description:
      'Sélectionnez les pages à conserver dans un long PDF et exportez-les en un nouveau document. Traitement entièrement local : aucun fichier ne transite par un serveur.',
    h1: 'Extraire des pages d’un PDF',
    resume:
      'Cet outil permet de choisir, dans un document PDF parfois volumineux, uniquement les pages utiles et de les exporter en un nouveau fichier. La sélection se fait visuellement, page par page, avant export. L’extraction est calculée par votre navigateur, sans envoi préalable du document original.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Supprimer des pages d’un PDF gratuitement — VellumPDF',
    description:
      'Choisissez les pages à retirer d’un PDF ; les autres pages sont conservées dans l’ordre. Traitement local, gratuit et illimité, sans transfert du fichier.',
    h1: 'Supprimer des pages d’un PDF',
    resume:
      'Cet outil affiche les pages d’un document PDF et vous laisse cocher celles à retirer, qu’il s’agisse d’une seule page ou de plusieurs plages. Les pages restantes conservent leur ordre d’origine dans le fichier produit. La suppression est calculée dans votre navigateur, sans envoi préalable du document.',
  },
  {
    path: '/outils/organiser',
    title: 'Organiser les pages d’un PDF gratuitement — VellumPDF',
    description:
      'Organisez un PDF : réordonnez ou supprimez ses pages depuis leurs vignettes, puis exportez. Gratuit, dans votre navigateur, sans envoi du fichier.',
    h1: 'Organiser les pages d’un PDF',
    resume:
      'Organiser un PDF, avec VellumPDF, veut dire réordonner ou retirer des pages depuis leurs vignettes plutôt qu’à l’aveugle sur un numéro de page. Chaque page s’affiche en aperçu ; on la fait glisser à sa nouvelle place ou on la déplace avec deux flèches, un bouton la tourne d’un quart de tour, un autre insère une page blanche, un dernier la retire, et une page retirée reste visible en grisé jusqu’à l’export, où elle peut encore être restaurée. Cette organisation visuelle des pages évite de deviner le contenu d’une page à son seul rang dans le document. Seule la duplication d’une page passe par un autre outil. Le réarrangement est calculé localement, dans votre navigateur, sans transfert du fichier ni compte à créer.',
  },
  {
    path: '/outils/pivoter',
    title: 'Pivoter les pages d’un PDF gratuitement — VellumPDF',
    description:
      'Redressez un scan de travers ou une page à l’envers : faites pivoter tout le document ou seulement les pages choisies. Gratuit, local, en quelques secondes.',
    h1: 'Pivoter un PDF',
    resume:
      'Cet outil fait pivoter les pages d’un PDF de 90°, 180° ou 270°, sur l’ensemble du document ou sur une sélection de pages seulement — utile après un scan mal orienté. La rotation s’applique instantanément dans le navigateur et le fichier produit est prêt à télécharger. Aucun envoi vers un serveur n’a lieu.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Redimensionner un PDF gratuitement, au format A4 — VellumPDF',
    description:
      'Convertissez un PDF A3 en A4, ou uniformisez toutes ses pages au même format — de l’A0 à l’A6, Letter ou sur mesure. Gratuit, dans votre navigateur.',
    h1: 'Redimensionner un PDF',
    resume:
      'Redimensionner un PDF met à l’échelle toutes ses pages pour qu’elles partagent un format unique — de l’A0 à l’A6, Letter, un format sur mesure ou une échelle personnalisée — ce qui permet par exemple de convertir un PDF A3 en A4 avant de l’imprimer sur une imprimante de bureau. Le contenu de chaque page est mis à l’échelle dans les mêmes proportions puis centré avec des marges égales, sans être ni étiré ni rogné ; l’orientation portrait ou paysage reste par défaut celle de chaque page, ou s’impose à toutes. Cet outil est particulièrement utile pour uniformiser un document composé de pages hétérogènes avant impression. Le calcul se fait entièrement dans votre navigateur, gratuitement et sans transfert vers un serveur.',
  },
  {
    path: '/outils/livret',
    title: 'Créer un livret PDF gratuitement, en ligne — VellumPDF',
    description:
      'Placez deux ou quatre pages d’un PDF sur chaque feuille, pour imprimer un document en consommant moins de papier. Traitement local, gratuit et illimité.',
    h1: 'Créer un livret',
    resume:
      'Cet outil regroupe deux ou quatre pages d’un document PDF sur chaque feuille imprimée, dans l’ordre adapté à une reliure en livret. Le nombre de feuilles nécessaires à l’impression diminue d’autant. La mise en page est calculée dans votre navigateur, sans envoi du document à un serveur.',
  },
  {
    path: '/outils/poster',
    title: 'Imprimer un PDF en poster gratuitement — VellumPDF',
    description:
      'Éclatez une page de PDF sur une grille de feuilles A4, A3 ou Letter à imprimer puis coller, avec un recouvrement et des repères de découpe. Local, gratuit.',
    h1: 'Imprimer en poster',
    resume:
      'VellumPDF agrandit une page de PDF et la répartit sur plusieurs feuilles A4, A3 ou Letter, à assembler après impression pour obtenir une affiche grand format — utile sans imprimante grand format sous la main. Un recouvrement réglable entre les feuilles facilite le collage, et des repères de découpe optionnels indiquent où couper et comment orienter chaque feuille. Le calcul se fait dans votre navigateur, sans envoi du document à un serveur.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Préparer un PDF pour l’imprimerie, gratuitement — VellumPDF',
    description:
      'Ajoutez un fond perdu, des repères de coupe et de registre à un PDF avant de l’envoyer à l’imprimeur. TrimBox et BleedBox réglés automatiquement. Local, gratuit.',
    h1: 'Préparer pour l’imprimerie',
    resume:
      'Cet outil ajoute à un document PDF les éléments attendus par un imprimeur professionnel : un fond perdu de la largeur choisie, des repères de coupe à chaque coin de page, et en option des repères de registre et une barre de couleurs. Les zones TrimBox et BleedBox du fichier sont définies automatiquement, en plus du MediaBox agrandi. Tout le calcul a lieu dans votre navigateur, sans transmettre le document à un service en ligne.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Convertir un PDF en images PNG ou JPG, gratuitement — VellumPDF',
    description:
      'Exportez chaque page d’un PDF en image PNG ou JPG, avec le niveau de qualité de votre choix, regroupées dans une archive ZIP. Conversion locale, gratuite.',
    h1: 'PDF vers images',
    resume:
      'VellumPDF transforme chaque page d’un PDF en fichier image PNG ou JPG, avec trois niveaux de qualité disponibles selon l’usage visé, du partage rapide à l’impression. Le résultat est livré sous forme d’une archive ZIP prête à télécharger. La conversion tourne dans votre navigateur, sans passer par un serveur de conversion en ligne.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Extraire les images d’un PDF gratuitement — VellumPDF',
    description:
      'Récupérez toutes les images intégrées dans un PDF, chacune exportée en fichier séparé dans une archive ZIP. Traitement local, gratuit et illimité.',
    h1: 'Extraire les images d’un PDF',
    resume:
      'Cet outil parcourt un document PDF et récupère chaque image qui y est intégrée, pour l’exporter en fichier séparé plutôt que de la laisser prisonnière du document. Les images extraites sont regroupées dans une archive ZIP prête à télécharger. L’extraction s’effectue dans votre navigateur, sans transmission du PDF à un serveur.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'PNG ou JPG en PDF : convertir gratuitement — VellumPDF',
    description:
      'Passez une image PNG ou JPG en PDF, ou assemblez plusieurs photos en un seul PDF, dans l’ordre choisi. Gratuit, illimité, traité dans votre navigateur.',
    h1: 'Convertir des images PNG et JPG en PDF',
    resume:
      'Cet outil assemble plusieurs fichiers image, JPG ou PNG, en un document PDF unique et correctement ordonné — pratique pour envoyer une série de photos ou de scans comme un seul fichier. Vous glissez vos images, vous ajustez leur ordre, vous obtenez le PDF. Tout se déroule dans votre navigateur, sans transfert vers un service tiers.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Extraire le texte d’un PDF en fichier .txt gratuit — VellumPDF',
    description:
      'Récupérez tout le texte contenu dans un PDF, page par page, dans un fichier .txt réutilisable. Extraction locale, sans envoyer le document en ligne.',
    h1: 'PDF vers texte',
    resume:
      'VellumPDF extrait le texte d’un document PDF et le restitue sous forme de fichier .txt, organisé page par page, pour le réutiliser dans un traitement de texte ou un autre outil. L’extraction repose sur le texte réellement présent dans le fichier, sans recours à un service d’intelligence artificielle externe. Le traitement se fait entièrement dans votre navigateur.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Compter les mots d’un PDF, gratuit et en ligne — VellumPDF',
    description:
      'Comptez les mots et les caractères (avec ou sans espaces) d’un PDF, page par page ou sur une plage de pages. Gratuit, sans inscription, rien n’est envoyé.',
    h1: 'Compter les mots d’un PDF',
    resume:
      'VellumPDF compte les mots d’un PDF, ses caractères avec et sans espaces, ses pages, et estime son temps de lecture et de parole. Le décompte s’affiche page par page et peut se limiter à une plage, pour laisser de côté la page de titre ou la bibliographie d’un mémoire. Un mot se compte comme dans un traitement de texte, et le chinois, le japonais ou le thaï sont découpés en mots par le dictionnaire du navigateur. Le PDF est lu dans votre navigateur et n’est envoyé nulle part.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Convertir un PDF en Markdown gratuitement — VellumPDF',
    description:
      'Transformez un PDF en fichier Markdown structuré : les titres sont déduits de la taille de police du document. Traitement local, gratuit, sans upload.',
    h1: 'PDF vers Markdown',
    resume:
      'VellumPDF analyse la mise en forme d’un PDF — taille des polices, hiérarchie visuelle — pour en déduire une structure de titres et produire un fichier Markdown correctement organisé, plutôt qu’un simple bloc de texte brut. Le résultat se réutilise directement dans un éditeur de documentation ou un générateur de site statique. La conversion se déroule entièrement dans votre navigateur.',
  },
  {
    path: '/outils/assistant',
    title: 'Résumer un PDF gratuitement, en local — VellumPDF',
    description:
      'Résumez un PDF, posez-lui une question ou traduisez un passage : un petit modèle de langue qui tourne sur votre appareil, sans envoyer le document.',
    h1: 'Assistant PDF local',
    resume:
      'VellumPDF télécharge une fois, dans votre navigateur, un petit modèle de langue qui répond ensuite entièrement sur votre appareil : résumé, réponse à une question, extraction des dates et montants, traduction d’un passage. Le document n’est jamais envoyé à un serveur ; seul le modèle, annoncé avec sa taille avant le clic qui le télécharge, provient d’un autre site. La qualité reste celle d’un petit modèle, pas d’un juriste.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Transférer un PDF du téléphone à l’ordinateur — VellumPDF',
    description:
      'Envoyez un PDF ou un scan de votre téléphone à votre ordinateur en lisant un code QR : le fichier va directement d’un appareil à l’autre, sans serveur ni e-mail.',
    h1: 'Du téléphone à l’ordinateur',
    resume:
      'VellumPDF affiche un code QR sur un appareil ; l’autre le lit avec son appareil photo, et les deux navigateurs ouvrent une connexion directe (WebRTC) par laquelle les fichiers passent dans les deux sens. Seuls deux petits messages de mise en relation, chiffrés avec une clé que notre serveur ne voit jamais, transitent par vellumpdf.ch. Chaque fichier reçu est contrôlé par son empreinte SHA-256. Même Wi-Fi conseillé : certains réseaux bloquent les connexions directes.',
  },
  {
    path: '/outils/editer',
    title: 'Annoter un PDF gratuitement, en ligne — VellumPDF',
    description:
      'Ajoutez du texte, surlignez un passage, dessinez librement ou tamponnez une image sur un PDF, directement dans le navigateur. Gratuit, sans installation.',
    h1: 'Annoter un PDF',
    resume:
      'Cet outil permet d’écrire sur un PDF comme avec un stylo : ajouter du texte à un endroit précis, surligner un passage, tracer un trait à main levée ou apposer une image en tampon. Aucun logiciel n’est à installer, l’annotation se fait à l’écran. Le document annoté est généré dans votre navigateur, sans passer par un serveur.',
  },
  {
    path: '/outils/filigrane',
    title: 'Ajouter un filigrane à un PDF gratuitement — VellumPDF',
    description:
      'Apposez un filigrane texte ou image sur les pages d’un PDF : position, mosaïque, taille, opacité, angle, couleur et police réglables. Local, gratuit, illimité.',
    h1: 'Ajouter un filigrane',
    resume:
      'VellumPDF appose un filigrane texte ou image (un logo, un tampon) sur toutes les pages d’un document PDF ou sur celles que vous choisissez, avec un contrôle complet sur la position ou la mosaïque, la taille, l’opacité, l’angle, la couleur, la police et le calque, par-dessus ou sous le contenu. Utile pour marquer un brouillon ou une pièce confidentielle avant diffusion. Le filigrane est incrusté dans votre navigateur, sans envoi du document.',
  },
  {
    path: '/outils/superposer',
    title: 'Superposer deux PDF gratuitement, en ligne — VellumPDF',
    description:
      'Appliquez un second PDF par-dessus ou en dessous de chaque page du premier : papier à en-tête, fond de page ou cadre. Traitement local, gratuit.',
    h1: 'Superposer deux PDF',
    resume:
      'Superposer deux PDF applique le second document sur chaque page du premier, au-dessus ou en dessous selon votre choix, pour reproduire l’effet d’un papier à en-tête préimprimé, d’un fond de page ou d’un cadre décoratif. En mode « répéter la première page », le même calque s’applique à tout le document, quel que soit son nombre de pages ; en mode « page à page », le calque suit page pour page. Le fond convient plutôt en dessous, un cadre ou une mention plutôt au-dessus, pour rester visible. Les deux fichiers PDF sont traités entièrement dans votre navigateur, gratuitement et sans envoi à un serveur.',
  },
  {
    path: '/outils/numeroter',
    title: 'Numéroter (paginer) les pages d’un PDF gratuitement — VellumPDF',
    description:
      'Paginer un PDF : ajoutez les numéros de page en six positions, format, police, couleur, marge et pages en vis-à-vis au choix. Gratuit, sans envoi.',
    h1: 'Numéroter les pages d’un PDF',
    resume:
      'Cet outil ajoute des numéros de page à un document PDF, avec six positions en haut ou en bas, un format personnalisable, la police, la couleur, la marge, une première et une dernière page réglables et le mode pages en vis-à-vis — comme le ferait un imprimeur professionnel. La numérotation est calculée et insérée directement dans votre navigateur. Aucun fichier n’est envoyé à un serveur.',
  },
  {
    path: '/outils/signer',
    title: 'Signer un PDF gratuitement, sans imprimer — VellumPDF',
    description:
      'Dessinez votre signature à la souris ou au doigt et placez-la précisément sur la page d’un PDF, sans imprimer ni scanner. Gratuit, traité localement.',
    h1: 'Signer un PDF',
    resume:
      'Signer un PDF en ligne, avec VellumPDF, ne demande ni impression ni scanner : vous dessinez votre signature à l’écran, à la souris, au doigt ou au stylet, puis la positionnez avec précision sur la page. La signature est intégrée au fichier directement dans le navigateur, sur une page à la fois, et le document ne transite jamais par un serveur externe. Le fond du canevas où vous dessinez ne se retrouve pas dans le PDF final : seul le tracé est conservé, avec un fond transparent. Cette signature manuscrite n’a pas la valeur d’une signature électronique qualifiée ; pour cela, utilisez « Signer avec un certificat ».',
  },
  {
    path: '/outils/qr-facture',
    title: 'QR-facture suisse gratuite, en ligne et sans envoi — VellumPDF',
    description:
      'Créez une QR-facture suisse ou ajoutez la section paiement à votre facture PDF : IBAN, QR-IBAN, référence QR ou RF. Gratuit, rien n’est envoyé.',
    h1: 'QR-facture suisse',
    resume:
      'VellumPDF crée la section paiement d’une QR-facture suisse, récépissé et code QR compris, selon les Swiss Payment Standards : adresses structurées, IBAN ou QR-IBAN contrôlé, référence QR à 27 chiffres ou référence créancier « RF » calculée depuis votre numéro de facture, montant facultatif en CHF ou en EUR. Elle s’ajoute à votre facture PDF ou forme une page à part. Vos coordonnées bancaires ne quittent pas votre appareil.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Créer une facture suisse avec QR-facture, gratuit — VellumPDF',
    description:
      'Modèle de facture suisse en ligne : prestations, TVA 8.1 %, total, et section paiement QR-facture en bas de page. Gratuit, sans inscription, rien n’est envoyé.',
    h1: 'Créer une facture suisse avec QR-facture',
    resume:
      'VellumPDF établit une facture suisse complète en PDF : vos coordonnées en tête, l’adresse du client à la place de la fenêtre d’une enveloppe C5, un tableau des prestations, la TVA calculée par taux (8.1 %, 3.8 %, 2.6 % ou 0 %), le total arrondi aux 5 centimes si vous le souhaitez, et la section paiement QR-facture en bas de la dernière page, conforme aux Swiss Payment Standards. La référence est tirée du numéro de facture. La facture se rédige en français, en allemand, en italien ou en anglais, et tout est calculé dans votre navigateur.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Créer un formulaire PDF à remplir, gratuitement — VellumPDF',
    description:
      'Transformez un PDF en formulaire à remplir : texte, cases, listes, dates, signature. Détection automatique des champs, sans envoyer le fichier.',
    h1: 'Créer un formulaire PDF',
    resume:
      'VellumPDF transforme un PDF, ou une page blanche, en formulaire que l’on remplit à l’écran : champs de texte sur une ou plusieurs lignes, cases à cocher, boutons de choix unique, listes déroulantes, champs de date et zones de signature. Un bouton repère seul les suites de soulignés ou de points, les traits, les petites cases et les cadres vides d’un formulaire imprimable, et nomme chaque champ d’après son libellé. Chaque champ se règle : nom, obligatoire, infobulle, valeur par défaut, taille du texte, nombre maximal de caractères, un caractère par case. Le résultat est un formulaire PDF standard, que remplissent Acrobat Reader, l’aperçu de macOS ou les navigateurs ; le document ne quitte jamais l’appareil.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Modifier les métadonnées d’un PDF gratuitement — VellumPDF',
    description:
      'Consultez, modifiez ou effacez le titre, l’auteur, le sujet, les mots-clés et les métadonnées XMP d’un PDF avant diffusion. Traitement local, gratuit.',
    h1: 'Métadonnées d’un PDF',
    resume:
      'Cet outil affiche les métadonnées d’un document PDF — titre, auteur, sujet, mots-clés — et permet de les corriger ou de les effacer avant de partager le fichier, par exemple pour retirer le nom d’un auteur ou d’un logiciel resté par inadvertance. La modification s’effectue dans votre navigateur, sans transmission du document à un tiers.',
  },
  {
    path: '/outils/proteger',
    title: 'Protéger un PDF par mot de passe, gratuitement — VellumPDF',
    description:
      'Chiffrez un PDF en AES-256 avec mot de passe, et restreignez si besoin l’impression, la copie ou la modification. Localement, sans envoi du fichier.',
    h1: 'Protéger un PDF',
    resume:
      'VellumPDF chiffre un document PDF avec un mot de passe, selon le standard AES-256, et affiche en temps réel la robustesse du mot de passe choisi pendant la saisie. Une fois protégé, le fichier ne s’ouvre plus sans ce mot de passe. Le chiffrement est calculé dans votre navigateur : ni le document ni le mot de passe ne sont transmis à un serveur.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Nettoyer un PDF gratuitement, sans envoi — VellumPDF',
    description:
      'Retire le JavaScript embarqué, les actions automatiques à l’ouverture et celles attachées aux liens d’un PDF. Traitement local, gratuit, sans envoi du fichier.',
    h1: 'Nettoyer un PDF',
    resume:
      'VellumPDF inspecte un document PDF et retire le code JavaScript embarqué, les actions programmées pour s’exécuter à l’ouverture et celles associées aux liens cliquables — des mécanismes parfois utilisés à des fins malveillantes. Le contenu visible du document n’est pas modifié, seuls ces éléments actifs sont supprimés. L’analyse et le nettoyage ont lieu directement dans votre navigateur.',
  },
  {
    path: '/outils/comparer',
    title: 'Comparer deux PDF gratuitement, en ligne — VellumPDF',
    description:
      'Déposez deux versions d’un même document et repérez ce qui a changé, au mot près en mode texte ou à l’image près en mode visuel. Comparaison locale, gratuite.',
    h1: 'Comparer deux PDF',
    resume:
      'Cet outil compare deux versions d’un document PDF et signale ce qui a été ajouté, modifié ou supprimé, avec deux modes de lecture : une comparaison au mot près pour le texte, une comparaison à l’image près pour la mise en page. Les différences sont mises en évidence directement sur les pages. Les deux fichiers sont traités dans votre navigateur, sans envoi à un serveur.',
  },
  {
    path: '/outils/lot',
    title: 'Traiter plusieurs PDF gratuitement, par lots — VellumPDF',
    description:
      'Appliquez le même filigrane, la même rotation ou la même compression à un lot entier de PDF, puis téléchargez le tout en une seule archive. Traitement local.',
    h1: 'Traitement par lots',
    resume:
      'VellumPDF applique une même opération, filigrane, rotation ou compression, à plusieurs documents PDF à la fois, ce qui évite de répéter la manipulation fichier par fichier. Le résultat est livré sous forme d’une archive unique, prête à télécharger. Même avec des dizaines de fichiers, le traitement reste local, dans votre navigateur.',
  },
  {
    path: '/outils/chaine',
    title: 'Créer une chaîne de traitement PDF gratuitement — VellumPDF',
    description:
      'Composez une recette d’étapes (redresser, compresser, numéroter, PDF/A…) et appliquez-la à des dizaines de fichiers. Enregistrée, exportable. Traitement local.',
    h1: 'Chaîne de traitement',
    resume:
      'VellumPDF permet de composer une recette, une liste ordonnée d’étapes choisies parmi les opérations de l’application, puis de l’appliquer à plusieurs documents PDF à la fois, plutôt qu’une seule opération comme le traitement par lots. La recette se sauvegarde dans le navigateur, se renomme, s’exporte en un petit fichier texte partageable et se réimporte ailleurs. Chaque fichier en échec est signalé nommément avec l’étape fautive, jamais mêlé aux réussites. Le traitement, même sur une centaine de fichiers, reste local, dans votre navigateur.',
  },
  {
    path: '/outils/rogner',
    title: 'Rogner les marges d’un PDF gratuitement — VellumPDF',
    description:
      'Recadrez les marges d’un PDF sur toutes les pages, avec un aperçu en direct du résultat avant export. Gratuit, illimité, traité dans votre navigateur.',
    h1: 'Rogner un PDF',
    resume:
      'Cet outil recadre les marges d’un document PDF sur l’ensemble de ses pages, avec un aperçu en direct qui montre le résultat avant validation — pratique pour retirer un bord de scan inutile ou resserrer une mise en page. Le recadrage est calculé dans votre navigateur. Aucun fichier n’est envoyé à un serveur pendant l’opération.',
  },
  {
    path: '/outils/aplatir',
    title: 'Aplatir un PDF en ligne, gratuit et sans envoi — VellumPDF',
    description:
      'Aplatir un fichier PDF fond formulaires et annotations dans la page : plus rien n’est modifiable et tout s’affiche partout. Gratuit, dans votre navigateur.',
    h1: 'Aplatir un PDF',
    resume:
      'Aplatir un PDF fusionne les champs de formulaire remplis et les annotations avec le contenu de chaque page, pour produire un document figé où plus rien ne peut être modifié, décoché ou déplacé par erreur — l’usage classique de l’aplatissement d’un PDF avant l’archivage d’un formulaire complété. L’opération s’applique en une fois à tout le fichier et se déroule entièrement dans votre navigateur, sans envoi vers un serveur ; un PDF protégé par mot de passe doit d’abord être déverrouillé. Aplatir un fichier PDF n’est pas la même chose que le protéger : la copie du texte et l’impression restent possibles. Le résultat n’est pas réversible, gardez l’original si le formulaire doit encore être modifié.',
  },
  {
    path: '/outils/reparer',
    title: 'Réparer un PDF corrompu gratuitement, en ligne — VellumPDF',
    description:
      'Reconstruit la structure interne d’un PDF corrompu — table des références refaite — pour qu’il s’ouvre à nouveau. Traitement local, gratuit.',
    h1: 'Réparer un PDF',
    resume:
      'VellumPDF analyse un PDF qui ne s’ouvre plus ou affiche une erreur, puis reconstruit sa table de références internes pour produire un fichier à nouveau valide. Le contenu récupérable — texte et images — est préservé autant que possible pendant l’opération. La réparation s’effectue entièrement dans votre navigateur, sans envoyer le document endommagé à un serveur.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Améliorer la qualité d’un PDF : netteté, contraste — VellumPDF',
    description:
      'Améliorez la qualité d’un PDF scanné, flou ou photographié : ombres effacées, fond blanc, texte plus net, page redressée. Gratuit, sans envoi du fichier.',
    h1: 'Améliorer la qualité d’un PDF scanné',
    resume:
      'Une page photographiée dans l’ombre, un scan flou ou une photocopie pâle redeviennent lisibles, et vous voyez le résultat avant de le générer. L’outil estime la couleur du papier zone par zone et ramène chaque zone au blanc, alors qu’un réglage de contraste ordinaire noircit la partie sombre. Les photos et les aplats de couleur imprimés sur la page sont conservés. Le traitement s’effectue entièrement dans votre navigateur, sans qu’aucune page ne soit envoyée à un serveur.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Supprimer les pages blanches d’un PDF, gratuit — VellumPDF',
    description:
      'Repérez les pages vides d’un PDF scanné et retirez-les en une fois. Sensibilité réglable pour ignorer le bruit du scanner. Gratuit, local, sans envoi de fichier.',
    h1: 'Supprimer les pages blanches',
    resume:
      'VellumPDF examine chaque page d’un PDF scanné, mesure la proportion de sa surface réellement encrée en ignorant une bande sur les bords — là où un chargeur laisse une ombre ou une lisière sombre — et présente les pages vides déjà cochées dans une grille de vignettes. Un curseur de sensibilité déplace la limite entre « page vierge » et « page presque vide », et chaque case reste modifiable à la main avant l’export. Les pages conservées sont recopiées telles quelles, sans rastérisation ni recompression : le texte, la qualité et la taille d’origine sont intacts. Tout est calculé par votre navigateur, aucune page n’est envoyée à un serveur.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Détecter les pages en double d’un PDF, gratuit — VellumPDF',
    description:
      'Trouvez les pages scannées deux fois dans un PDF et ne gardez qu’un exemplaire. Comparaison visuelle et textuelle, tolérance réglable. Gratuit, sans upload.',
    h1: 'Détecter les pages en double',
    resume:
      'VellumPDF calcule une empreinte visuelle de chaque page — une signature de 64 bits déduite des basses fréquences de l’image, insensible au bruit du scanner et à un décalage de quelques millimètres — puis réunit les pages dont les empreintes coïncident. Quand le document possède une couche texte, celle-ci est comparée aussi, ce qui évite de confondre deux exemplaires d’un même formulaire remplis différemment. Les groupes s’affichent côte à côte : la première occurrence est conservée, les suivantes sont proposées à la suppression et restent décochables. Le fichier produit conserve les pages d’origine sans les recompresser, et l’analyse a lieu entièrement dans votre navigateur.',
  },
  {
    path: '/outils/redresser',
    title: 'Redresser un PDF scanné penché ou à l’envers, gratuit — VellumPDF',
    description:
      'Redresser un PDF : pages scannées penchées, couchées ou tête en bas, corrigées page par page, sans rastériser. Gratuit, dans votre navigateur, sans envoi.',
    h1: 'Redresser un PDF scanné',
    resume:
      'VellumPDF détermine le sens de lecture de chaque page d’un scan : la répartition des lignes de texte indique d’abord si la page est couchée ou debout, puis la façon dont l’encre se répartit à l’intérieur des lignes indique si elle est à l’endroit ou renversée ; en cas de doute seulement, la reconnaissance de texte tranche entre les deux possibilités. La rotation proposée s’affiche sur chaque vignette, déjà appliquée à l’aperçu, et un clic la fait tourner d’un quart de tour de plus. La correction est inscrite dans le PDF comme une consigne d’affichage : rien n’est rastérisé, aucune qualité n’est perdue et l’opération reste réversible. Une page sans texte — photo, illustration, page vierge — n’offre aucune ligne à mesurer et reste inchangée. Modèles de reconnaissance et rendu sont servis depuis votre appareil : le document n’est jamais transmis. La pente d’un scan légèrement penché est mesurée au vingtième de degré, puis corrigée en faisant pivoter le contenu de la page dans le PDF, sans le transformer en image.',
  },
  {
    path: '/outils/scanner',
    title: 'Scanner un PDF gratuitement avec le téléphone — VellumPDF',
    description:
      'Photographiez vos pages avec la caméra de votre téléphone et obtenez un PDF multi-pages, sans application ni envoi de fichier à un serveur.',
    h1: 'Scanner avec la caméra',
    resume:
      'VellumPDF transforme la caméra de votre téléphone ou ordinateur en scanner : chaque page photographiée s’ajoute à une liste que vous pouvez réordonner ou retoucher avant de générer le PDF. Une option nettoie automatiquement le fond et le contraste des photos, comme un vrai scanner. Si la caméra n’est pas disponible, l’import direct d’une photo prend le relais. Aucune image ne quitte votre appareil : tout le traitement a lieu dans le navigateur.',
  },
  {
    path: '/outils/rechercher',
    title: 'Chercher un mot dans plusieurs PDF, gratuit — VellumPDF',
    description:
      'Indexez un dossier de PDF dans votre navigateur et cherchez un nom, un montant ou une date dans tous les fichiers à la fois. Rien n’est envoyé, gratuit.',
    h1: 'Rechercher dans des PDF',
    resume:
      'VellumPDF lit le texte de chaque page d’un dossier de PDF déposé dans le navigateur et le range dans un index IndexedDB, propre à cet appareil. Une recherche insensible à la casse et aux accents retrouve ensuite un nom, un montant ou une date dans tous les documents à la fois, avec un extrait surligné par page. L’index ne contient que le texte : les fichiers eux-mêmes ne sont jamais copiés, encore moins envoyés à un serveur, et un bouton l’efface entièrement quand vous le souhaitez. Une page sans texte — un scan non reconnu — est comptée et signalée plutôt que silencieusement ignorée.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Convertir un PDF en Word gratuitement, sans envoi — VellumPDF',
    description:
      'Convertissez un PDF en Word modifiable : titres, paragraphes, gras et italique déduits du texte. Conversion locale et gratuite, sans envoi du fichier.',
    h1: 'PDF vers Word',
    resume:
      'VellumPDF convertit un document PDF en fichier Word (.docx) directement modifiable dans Word, LibreOffice ou Pages. L’outil récupère le texte du document et en déduit une structure — niveaux de titre repérés à la taille de police, paragraphes recomposés, gras et italique conservés — puis sépare chaque page du PDF d’un saut de page. Il s’agit d’un export du contenu et non d’une copie de la mise en page : colonnes, tableaux, images et positionnement exact ne sont pas reproduits. La conversion est calculée par votre navigateur, le fichier n’est ni téléversé ni stocké.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Convertir un PDF en Excel gratuitement, en local — VellumPDF',
    description:
      'Extrayez les tableaux d’un PDF en fichier Excel (.xlsx) ou CSV, une feuille par page, séparateur au choix. Détection locale et gratuite, sans rien téléverser.',
    h1: 'PDF vers Excel',
    resume:
      'VellumPDF repère les tableaux d’un document PDF à la position des textes sur la page — les gouttières qui se répètent d’une ligne à l’autre dessinent les colonnes — et les restitue en classeur Excel (.xlsx), une feuille par page, ou en fichier CSV avec le point-virgule attendu par Excel en Suisse. Les montants écrits à la suisse, comme 1’234.50, sont reconnus comme des nombres ; les valeurs ambiguës restent en texte plutôt que d’être mal converties. Un aperçu montre les rangées détectées avant le téléchargement, et un document sans grille régulière peut être exporté ligne par ligne. Tout est calculé sur votre appareil.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF vers PowerPoint gratuit, sans téléverser — VellumPDF',
    description:
      'Convertissez un PDF en PowerPoint (.pptx) : une diapositive fidèle par page, texte repris dans les notes. Gratuit, sans envoyer le fichier.',
    h1: 'PDF vers PowerPoint',
    resume:
      'VellumPDF transforme chaque page choisie d’un PDF en diapositive PowerPoint au format de la page, sous forme d’image nette : polices, graphiques et mise en page sont rendus à l’identique. Le texte n’est pas modifiable dans la diapositive, mais il est copié dans les notes du présentateur, où il reste consultable et cherchable. Tout se calcule dans votre navigateur, sans serveur.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Convertir Word ou Excel en PDF gratuitement — VellumPDF',
    description:
      'Transformez vos fichiers .docx, .xlsx et .pptx en PDF au texte sélectionnable, dans votre navigateur. Gratuit, sans compte, sans téléverser le document.',
    h1: 'Office vers PDF',
    resume:
      'VellumPDF convertit un document Word (.docx), un classeur Excel (.xlsx) ou une présentation PowerPoint (.pptx) en PDF sans passer par un serveur. Le fichier est lu tel qu’il est écrit — paragraphes, titres, gras et italique, listes, tableaux, images, feuilles de calcul, diapositives — puis recomposé en PDF au texte véritable : sélectionnable, cherchable et léger, jamais une capture d’écran des pages. La mise en page est reconstruite et non copiée : un courrier, un rapport, un tableau ou une présentation sobre sortent fidèles, une maquette complexe bouge. Les en-têtes et pieds de page sont reproduits sur chaque page, numéros de page compris ; les notes sont regroupées à la fin ; ce qui n’est pas repris — graphiques, formes flottantes — est listé après la conversion plutôt que passé sous silence. Les anciens formats .doc, .xls et .ppt ne sont pas pris en charge : il faut d’abord les réenregistrer au format actuel. Plusieurs fichiers peuvent être convertis d’un coup et récupérés en archive ZIP. Les formats OpenDocument de LibreOffice (.odt, .ods, .odp), le Markdown et le texte brut sont acceptés aussi.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Convertir ODT en PDF gratuitement (LibreOffice) — VellumPDF',
    description:
      'Convertissez vos fichiers .odt, .ods et .odp en PDF au texte sélectionnable, en-têtes, pieds de page et signets compris. Gratuit, sans téléverser.',
    h1: 'ODT vers PDF',
    resume:
      'VellumPDF convertit un texte (.odt), un classeur (.ods) ou une présentation (.odp) au format OpenDocument, celui de LibreOffice, d’OpenOffice et de Collabora, en PDF, sans installer de logiciel ni envoyer le fichier. Styles, titres, listes numérotées, tableaux, images et liens sont relus dans le document puis recomposés en PDF au vrai texte, sélectionnable et cherchable. Les en-têtes et pieds de page, numéros de page compris, sont repris ; les notes de bas de page sont regroupées à la fin ; les titres deviennent des signets. Graphiques, formules et formes dessinées ne sont pas repris : ce qui manque est listé après la conversion.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Convertir Markdown en PDF gratuitement — VellumPDF',
    description:
      'Convertissez un fichier .md ou du Markdown collé en PDF : titres en signets, tableaux, code, listes de tâches, liens cliquables. Gratuit, sans envoi.',
    h1: 'Markdown vers PDF',
    resume:
      'VellumPDF met en page un fichier Markdown (.md), ou un texte collé, en PDF, dans le navigateur. La syntaxe GitHub est comprise : titres, listes et listes de tâches, tableaux alignés, citations, blocs de code en police à chasse fixe, texte barré, liens cliquables. Vous choisissez le format du papier (A4, Letter, A5), l’orientation, les marges, la police (Helvetica, Times, Courier), la taille du texte et la numérotation des pages ; les titres deviennent les signets du PDF. Les images citées par un chemin sont reprises si vous les déposez avec le fichier ; les images en ligne ne sont pas téléchargées.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Nettoyer un texte de ChatGPT ou d’une IA, gratuitement — VellumPDF',
    description:
      'Retirez caractères invisibles, restes de Markdown, traceurs utm et phrases de chatbot d’un texte d’IA. Chaque correction s’annule. Gratuit, sans envoi.',
    h1: 'Nettoyer un texte d’IA',
    resume:
      'VellumPDF nettoie un texte copié depuis ChatGPT, Claude, Gemini ou Copilot, directement dans le navigateur. Il retire les caractères invisibles (espaces sans chasse, traits d’union conditionnels, marques de sens d’écriture), remplace les espaces spéciales mal placées et les lettres cyrilliques ou grecques glissées dans des mots latins, efface les restes de Markdown (#, **, puces), les renvois de sources orphelins comme 【4:0†source】 ou [1], les paramètres de suivi comme utm_source=chatgpt.com, les pastilles de sources copiées avec la réponse et les phrases d’accueil ou de fin du chatbot. Chaque correction est listée et s’annule d’un clic. Les tournures fréquentes chez les IA sont surlignées comme des indices, sans score : aucun pourcentage « écrit par une IA » n’est affiché, parce que ces détecteurs se trompent trop souvent.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Convertir EPUB en PDF gratuitement — VellumPDF',
    description:
      'Convertissez un livre numérique EPUB en PDF paginé : chapitres, images, table des matières en signets. Gratuit, sans envoyer le livre.',
    h1: 'EPUB vers PDF',
    resume:
      'VellumPDF convertit un livre numérique au format EPUB en PDF paginé, directement dans le navigateur. Les chapitres sont repris dans l’ordre de lecture, avec leurs titres, paragraphes, listes, tableaux, images et liens ; la table des matières du livre devient celle, cliquable, du PDF. Vous choisissez le format (A5 par défaut, comme un livre de poche, ou A4 et Letter), l’orientation, les marges, la police (Times, Helvetica, Courier), la taille du texte et la numérotation des pages. La mise en forme propre à l’éditeur n’est pas reprise, et un livre protégé par DRM ne peut pas être converti. Le fichier ne quitte pas votre appareil.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Convertir RTF en PDF gratuitement — VellumPDF',
    description:
      'Convertissez un document RTF de WordPad, TextEdit ou Word en PDF au vrai texte : mise en forme, tableaux, images. Gratuit, sans téléverser.',
    h1: 'RTF vers PDF',
    resume:
      'VellumPDF convertit un document au format RTF (Rich Text Format), celui de WordPad, de TextEdit et de nombreux logiciels métier, en PDF, sans installer de logiciel ni envoyer le fichier. Le document est lu tel qu’il est écrit — polices, gras, italique, soulignement, couleurs, alignements, retraits, listes, tableaux simples, images et liens — puis recomposé en PDF au texte véritable, sélectionnable et cherchable. La mise en page est reconstruite : un courrier ou une note sortent fidèles, une maquette élaborée bouge. Plusieurs fichiers peuvent être convertis d’un coup.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Numérotation Bates gratuite pour vos PDF — VellumPDF',
    description:
      'Apposez un tampon Bates continu (préfixe + compteur) sur un ou plusieurs PDF, pour la production de pièces. Traitement local, gratuit, sans envoi de fichier.',
    h1: 'Numérotation Bates',
    resume:
      'VellumPDF appose un identifiant Bates continu — préfixe, compteur à chiffres fixes, suffixe optionnel — sur chaque page d’un ou plusieurs PDF, dans l’ordre où vous classez vos pièces. Le compteur se poursuit sans interruption d’un fichier au suivant, comme l’exige une production de documents en cabinet d’avocat, et un aperçu affiche le premier et le dernier numéro de chaque fichier avant validation. La numérotation est calculée directement dans votre navigateur : vos pièces, parfois confidentielles, ne transitent jamais par un serveur.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Diviser un PDF par taille (Mo), gratuit — VellumPDF',
    description:
      'Découpez un PDF en plusieurs morceaux sous une taille maximale (5, 10, 20, 25 Mo), pour passer les limites de pièces jointes. Traitement local, sans envoi.',
    h1: 'Diviser un PDF par taille',
    resume:
      'VellumPDF découpe un PDF volumineux en plusieurs fichiers dont chacun reste sous la taille maximale que vous choisissez, en Mo — 10 Mo par défaut, la limite la plus courante pour une pièce jointe d’e-mail. Chaque morceau est mesuré sur le fichier réellement exporté, pas estimé, et livré dans une archive ZIP avec le nombre de pages et le poids de chaque partie. Une page isolée trop lourde pour tenir seule sous la limite forme son propre morceau et reste signalée. Le découpage est calculé dans votre navigateur, sans que le document ne quitte votre appareil.',
  },
  {
    path: '/outils/signets',
    title: 'Signets PDF gratuits : sommaire cliquable — VellumPDF',
    description:
      'Lisez, renommez et réorganisez les signets d’un PDF, ou composez une table des matières de zéro. Gratuit, dans votre navigateur, sans aucun envoi.',
    h1: 'Signets et sommaire d’un PDF',
    resume:
      'VellumPDF ouvre la table des matières d’un document PDF et la rend modifiable : chaque signet peut être renommé, dirigé vers une autre page, indenté d’un niveau, déplacé ou supprimé. Un document dépourvu de sommaire part d’une liste vide, à laquelle vous ajoutez vos propres entrées pour obtenir un plan cliquable — pratique sur un rapport, un mémoire ou un contrat de plusieurs dizaines de pages. Le fichier enregistré conserve son texte, ses images et ses polices : seule l’arborescence des signets est réécrite. La lecture comme l’écriture se font sur votre appareil, le document n’est jamais transmis à un serveur.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Créer une table des matières PDF gratuitement — VellumPDF',
    description:
      'Détecte les titres d’un PDF d’après la taille des polices et la numérotation, propose une hiérarchie modifiable, l’écrit en signets et page imprimée. Gratuit.',
    h1: 'Créer une table des matières',
    resume:
      'VellumPDF analyse la couche texte d’un PDF pour repérer ses titres : taille de police plus grande que le corps du texte, graisse « gras », numérotation (« 1. », « 1.2 », « Article 3 »), position en haut de page. Une hiérarchie sur deux ou trois niveaux en ressort, entièrement modifiable — renommer, changer de niveau, supprimer, ajouter une entrée — avant d’être écrite dans le document sous forme de signets cliquables. Une option ajoute en plus, au début du fichier, une page de sommaire imprimée listant chaque titre avec son numéro de page, décalé du nombre de pages insérées. L’analyse et l’écriture se font entièrement dans votre navigateur.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Gérer les pièces jointes d’un PDF gratuitement — VellumPDF',
    description:
      'Listez, extrayez, ajoutez ou retirez les fichiers intégrés à un PDF (nom, poids, type, description). Traitement entièrement local, sans envoi.',
    h1: 'Pièces jointes du PDF',
    resume:
      'VellumPDF lit le mécanisme de pièces jointes d’un PDF (celui qu’utilisent les factures électroniques ou les dossiers juridiques pour embarquer leurs annexes) et en dresse la liste : nom, poids, type et description de chaque fichier. Chaque pièce s’extrait individuellement ou toutes ensemble dans une archive ZIP ; de nouveaux fichiers, de tout type, s’ajoutent par simple dépôt, et une pièce existante se retire d’un clic. Rien n’est envoyé à un serveur : la lecture comme l’écriture du PDF ont lieu sur votre appareil.',
  },
  {
    path: '/outils/inspecter',
    title: 'Contrôle avant envoi d’un PDF, gratuit — VellumPDF',
    description:
      'Caviardage raté, versions antérieures, métadonnées, liens traceurs, traces d’IA, scripts : un rapport avant d’envoyer un PDF. Rien ne quitte l’appareil.',
    h1: 'Contrôle avant envoi',
    resume:
      'Avant d’envoyer un PDF, VellumPDF dit en un seul rapport ce que le document révèle sans que son auteur le sache, sans rien modifier : texte encore lisible sous un rectangle noir, versions antérieures conservées par un enregistrement incrémentiel et texte qu’elles contenaient, métadonnées (auteur, logiciel, dates), liens porteurs de traceurs (paramètres de campagne, identifiants de clic, liens réécrits par un filtre de messagerie), restes techniques d’un assistant d’IA, JavaScript et actions automatiques, texte invisible ou hors page, pièces jointes, champs de formulaire, calques optionnels, annotations et leurs auteurs, chiffrement. Aucun score « écrit par une IA » n’est calculé. Chaque point renvoie vers l’outil VellumPDF qui le corrige, et le rapport se télécharge en PDF avec l’empreinte SHA-256 du fichier contrôlé. Le contrôle a lieu entièrement dans votre navigateur : le document n’est jamais envoyé.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Vérifier l’accessibilité d’un PDF gratuitement — VellumPDF',
    description:
      'Rapport point par point : titre, langue, texte réel ou scan, balises, textes de remplacement, contraste, restrictions. Rien n’est modifié ni envoyé.',
    h1: 'Contrôle d’accessibilité',
    resume:
      'VellumPDF lit un PDF et dit ce qu’une personne aveugle en percevra : le document porte-t-il un titre et demande-t-il de l’afficher, déclare-t-il sa langue, contient-il du texte réel ou seulement l’image d’un scan, est-il balisé pour un lecteur d’écran, ses images portent-elles un texte de remplacement, ses titres sont-ils hiérarchisés, ses champs de formulaire ont-ils une info-bulle, son contraste atteint-il le rapport de 4,5:1 demandé par WCAG 2.1, et ses restrictions autorisent-elles l’extraction du texte à des fins d’accessibilité. Chaque point rouge renvoie vers l’outil VellumPDF qui le corrige quand il en existe un ; le rapport se termine par la liste de ce qu’il ne vérifie pas, et il se télécharge en fichier texte. L’analyse a lieu entièrement dans votre navigateur : le document n’est jamais transmis à un serveur.',
  },
  {
    path: '/outils/inventaire',
    title: 'Inventaire de PDF gratuit, export CSV et Excel — VellumPDF',
    description:
      'Déposez plusieurs PDF et obtenez un tableau récapitulatif (pages, taille, format, auteur, chiffrement, texte, pièces jointes), exportable en CSV ou Excel. Local.',
    h1: 'Inventaire de PDF',
    resume:
      'VellumPDF analyse plusieurs PDF d’un coup et en tire un tableau : nombre de pages, poids, format de page, titre, auteur, date de création, présence d’un chiffrement, présence d’une couche de texte et nombre de pièces jointes. Le tableau s’exporte en CSV ou en classeur Excel, pratique pour classer un lot de documents reçus ou archivés. Chaque fichier est lu directement par votre navigateur, sans transfert vers un serveur.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Convertir un PDF en niveaux de gris, gratuit — VellumPDF',
    description:
      'Passez un PDF couleur en niveaux de gris pour imprimer moins cher : définition au choix, aperçu avant/après. Traitement local, aucun fichier téléversé.',
    h1: 'Convertir un PDF en niveaux de gris',
    resume:
      'VellumPDF retire la couleur d’un document PDF en calculant la luminance perçue de chaque pixel, la méthode qui préserve les contrastes d’origine — un logo vert et un fond bleu ne se retrouvent pas au même gris. Trois définitions sont proposées, de 150 dpi pour la lecture à l’écran à 300 dpi pour une impression professionnelle, avec un aperçu avant/après de la première page. Le document produit est constitué d’images : son texte n’est plus sélectionnable, et une reconnaissance de caractères permet de le rendre à nouveau cherchable. La conversion est calculée par votre navigateur, sans envoi du fichier sur un serveur.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Retirer un filigrane d’un PDF gratuitement — VellumPDF',
    description:
      'Supprimez ou enlevez un filigrane en surcouche d’un PDF — tampons, mentions « BROUILLON », blocs répétés — sans rien téléverser. Gratuit et local.',
    h1: 'Retirer un filigrane d’un PDF',
    resume:
      'Retirer un filigrane d’un PDF, avec VellumPDF, consiste à repérer ce qui est posé en surcouche du document — tampons, calques nommés « Brouillon » ou « Filigrane », blocs répétés à l’identique sur presque chaque page — puis à l’exciser du flux de contenu. Chaque élément détecté s’affiche avec son texte et les pages touchées : vous cochez ce qui doit être supprimé ou enlevé, et un aperçu avant / après confirme le résultat avant le téléchargement. Un filigrane fusionné dans l’image d’un document scanné n’est plus séparable et ne peut pas être retiré. L’analyse se calcule dans votre navigateur, sans envoi à un serveur, pour les documents dont vous détenez les droits.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Signature PDF par certificat électronique, gratuite — VellumPDF',
    description:
      'Signez un PDF avec votre certificat (.p12/.pfx) : signature PAdES calculée dans votre navigateur. Signature électronique avancée — jamais qualifiée ZertES/eIDAS.',
    h1: 'Signer avec un certificat',
    resume:
      'Cet outil signe un PDF avec le certificat que vous fournissez vous-même — un fichier .p12 ou .pfx protégé par un mot de passe — analysé entièrement dans votre navigateur grâce à WebCrypto ; la clé privée et le mot de passe ne quittent jamais la page et sont effacés de la mémoire une fois la signature posée. Le résultat est une véritable signature cryptographique PAdES-B-B, un CMS/SignedData détaché en SHA-256 intégré au PDF, avec une apparence visible optionnelle sur la page de votre choix (nom, date, motif, lieu). Un horodatage RFC 3161 (PAdES-B-T) est disponible en option, désactivé par défaut : seul un condensé de 32 octets de la signature transite alors vers une autorité d’horodatage, relayé par vellumpdf.ch — jamais le document lui-même. Avec votre propre certificat, le résultat est une signature électronique avancée, et non une signature qualifiée au sens de la loi suisse sur la signature électronique (ZertES) ou du règlement européen eIDAS : une signature qualifiée exige un certificat qualifié détenu sur un dispositif sécurisé — carte à puce, HSM ou un prestataire de confiance qualifié comme Swisscom, SwissSign ou QuoVadis — qu’un navigateur ne peut pas produire à partir d’un fichier .p12. Cet outil convient à des documents internes, de la correspondance ou des contrats sans exigence de forme particulière, pas à des actes soumis à la forme écrite du droit suisse.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Vérifier la signature d’un PDF, gratuit — VellumPDF',
    description:
      'VellumPDF lit chaque signature d’un PDF : signataire, dates, algorithme, intégrité du contenu signé — sans validation de la chaîne de certification. Local, gratuit.',
    h1: 'Vérifier une signature',
    resume:
      'VellumPDF repère chaque champ de signature d’un PDF et détaille, pour chacun : le nom et l’organisation du signataire lus dans le certificat, l’autorité émettrice, la période de validité du certificat, l’heure de signature indiquée dans le document et, si elle est présente, l’horodatage RFC 3161 avec le nom de l’autorité d’horodatage, ainsi que l’algorithme d’empreinte utilisé. L’outil vérifie si la signature cryptographique correspond bien à la plage d’octets signée — autrement dit si le document est resté intact pour cette signature — et signale si des octets ont été ajoutés après cette plage, ce qui indique un document modifié après signature par mise à jour incrémentale, sans jamais parler de falsification. Le profil de signature est précisé : PAdES ou ancien format PKCS#7. Limite assumée : un navigateur ne dispose pas d’un magasin d’autorités de confiance, la chaîne de certification ne peut donc pas être validée par rapport à une liste d’autorités reconnues — l’outil indique alors que la chaîne n’a pas pu être vérifiée, jamais qu’elle est invalide. L’ensemble du calcul se fait sur votre appareil, sans envoi du document.',
  },
]

const pagesSeoDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Mentions légales de VellumPDF — éditeur, hébergeur, droit',
    description:
      'Qui édite VellumPDF, où le site est hébergé, ce qu’il advient de vos documents et quel droit s’applique. Éditeur établi à Carouge, dans le canton de Genève.',
    h1: 'Mentions légales',
    resume:
      'VellumPDF est édité par DOGBE MULTISYSTEM, entreprise individuelle établie à Carouge, dans le canton de Genève. Cette page indique l’identité complète de l’éditeur, son adresse postale, son adresse de contact, l’hébergeur du site et le droit applicable. Les documents traités avec VellumPDF ne sont ni transmis ni stockés : seuls les fichiers du site lui-même sont hébergés.',
  },
  {
    path: '/conditions',
    title: 'Conditions générales de VellumPDF — licence Cabinet, droit suisse',
    description:
      'Ce que comprend la licence annuelle VellumPDF Cabinet, comment elle se reconduit et se résilie, ce que garantit l’éditeur. Droit suisse, for à Genève.',
    h1: 'Conditions générales',
    resume:
      'Les conditions générales de vellumpdf.ch encadrent l’utilisation gratuite des outils PDF et la licence annuelle VellumPDF Cabinet : contenu de la licence, prix en francs suisses encaissés via Stripe, reconduction annuelle avec résiliation possible à tout moment avant l’échéance et sans frais, livraison par voie électronique, limitation de responsabilité au montant de la licence et for à Genève. L’éditeur est DOGBE MULTISYSTEM, entreprise individuelle établie à Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — Outils PDF gratuits, 100 % privés',
    description:
      'Des outils PDF gratuits et illimités dans votre navigateur : fusionner, caviarder, signer, OCR. Vos documents ne quittent jamais votre appareil.',
    h1: 'Outils PDF gratuits',
    resume:
      'VellumPDF est une suite d’outils PDF dont le traitement se déroule intégralement dans le navigateur de l’utilisateur. Fusion, découpe, conversion, reconnaissance de texte, caviardage, signature, chiffrement et modification du texte existant sont exécutés localement : aucun fichier n’est transmis, stocké ni consulté par un serveur. Les outils sont gratuits, sans limite de taille et sans compte à créer.',
  },
  {
    path: '/outils',
    title: 'Outils PDF gratuits et locaux — VellumPDF',
    description:
      'Organiser, convertir, éditer, protéger et optimiser vos PDF. Chaque outil travaille dans votre navigateur : pas d’upload, pas d’attente, pas de compte.',
    h1: 'Tous les outils, zéro compromis.',
    resume:
      'La suite couvre l’organisation des pages, la conversion, l’édition, la protection et l’optimisation des documents PDF. Chaque outil s’exécute localement dans le navigateur, sans téléversement ni inscription.',
  },
  {
    path: '/tarifs',
    title: 'Tarifs — gratuit pour tous, licence pour les cabinets — VellumPDF',
    description:
      'Les outils sont gratuits et illimités. VellumPDF Cabinet ajoute l’attestation de traitement local, l’installation sur réseau interne et un support écrit.',
    h1: 'Gratuit pour vous. Payant pour ceux qui doivent le prouver.',
    resume:
      'Tous les outils de VellumPDF sont gratuits, sans quota et sans compte, parce que le traitement se fait sur l’appareil de l’utilisateur et ne génère aucun coût de serveur. L’offre payante, destinée aux organisations tenues au secret professionnel, fournit une attestation écrite de traitement local pour le registre nLPD ou RGPD, une version installable sur le réseau interne, la charte graphique du client et un support par écrit.',
  },
  {
    path: '/confidentialite',
    title: 'Confidentialité : vos fichiers ne partent jamais — VellumPDF',
    description:
      'VellumPDF traite les PDF dans votre navigateur. Aucun téléversement, aucun serveur, aucune conservation. Vérifiable en dix secondes dans l’onglet Réseau.',
    h1: 'Vos documents ne nous concernent pas.',
    resume:
      'Les outils de VellumPDF sont écrits en JavaScript et en WebAssembly, exécutés par le navigateur de l’utilisateur. Le programme voyage jusqu’à l’utilisateur, jamais l’inverse : le document reste sur son appareil. Cette architecture supprime tout transfert de données vers un tiers et peut être vérifiée en observant l’onglet Réseau des outils de développement pendant un traitement.',
  },
  {
    path: '/attestation',
    title: 'Fiche de traitement PDF pour votre registre nLPD / RGPD — VellumPDF',
    description:
      'Générez gratuitement une fiche décrivant le traitement local de vos PDF, à verser à votre registre. Produite dans votre navigateur, en quelques secondes.',
    h1: 'Un registre appelle une réponse.',
    resume:
      'Cette page produit une fiche de traitement décrivant l’utilisation de VellumPDF : opérations exécutées localement, aucun destinataire, aucun transfert hors de Suisse, aucune conservation. Le document est généré dans le navigateur et peut être versé au registre des activités de traitement. Il décrit le fonctionnement de l’outil et ne constitue ni un conseil juridique ni une certification.',
  },
  {
    path: '/faq',
    title: 'Questions fréquentes — VellumPDF',
    description:
      'Vos fichiers sont-ils envoyés sur un serveur ? Est-ce vraiment gratuit ? Le caviardage est-il définitif ? Les réponses, sans détour.',
    h1: 'Tout ce que vous vous demandez.',
    resume:
      'Les réponses aux questions courantes sur le traitement local, la gratuité, les limites de taille, le fonctionnement hors ligne, le caviardage définitif et la reconnaissance de texte sans service tiers.',
  },
  {
    path: '/metiers/avocats',
    title: 'Outils PDF pour études d’avocats et de notaires — VellumPDF',
    description:
      'Caviarder une pièce, comparer deux contrats, signer un acte sans qu’aucun document ne quitte l’étude. Traitement local, compatible avec le secret professionnel.',
    h1: 'Le secret professionnel ne s’externalise pas.',
    resume:
      'Les études qui utilisent une suite PDF en ligne classique confient les pièces de leurs clients à un prestataire tiers, ce qui constitue un traitement de données à documenter. VellumPDF exécute le caviardage, la fusion de bordereaux, la comparaison de versions et la signature directement sur le poste de travail, ce qui supprime ce traitement par un tiers. VellumPDF n’est ni un conseil juridique ni une certification et ne remplace pas le registre de l’étude.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Outils PDF pour fiduciaires et cabinets comptables — VellumPDF',
    description:
      'Traiter cinquante factures d’un coup, reconnaître le texte de justificatifs scannés, archiver — sans que les données financières de vos clients quittent le cabinet.',
    h1: 'Les comptes de vos clients restent chez vous.',
    resume:
      'Les fiduciaires manipulent de gros volumes de pièces nominatives et financières. VellumPDF permet le traitement par lots, la reconnaissance de texte, la compression et l’extraction de pages sur le poste de travail, sans téléversement vers un prestataire. VellumPDF ne fournit ni conseil juridique ni certification.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'Outils PDF pour services RH et paie — VellumPDF',
    description:
      'Fiches de paie, certificats de travail, dossiers de candidature : caviardez, corrigez et protégez sans envoyer ces données personnelles à un service en ligne.',
    h1: 'Le dossier RH le plus discret est celui qui ne part nulle part.',
    resume:
      'Les services RH manipulent des données personnelles sensibles. VellumPDF permet de caviarder un dossier, corriger un certificat de travail, diviser un lot de fiches de paie et protéger un envoi, le tout sur le poste de travail, sans transmission à un prestataire externe.',
  },
  {
    path: '/metiers/sante',
    title: 'Outils PDF pour cabinets médicaux et assurances — VellumPDF',
    description:
      'Caviarder un rapport avant transmission, rendre un compte rendu scanné cherchable, assembler un dossier — sans qu’aucune donnée de santé ne quitte le cabinet.',
    h1: 'Le secret médical ne s’arrête pas à la porte du cabinet.',
    resume:
      'Les données de santé comptent parmi les plus sensibles. VellumPDF exécute le caviardage, la reconnaissance de texte, l’assemblage et la protection des documents sur l’appareil du praticien, sans transmission à un service tiers. VellumPDF ne fournit aucun avis médical ni certification.',
  },
  {
    path: '/etude',
    title: 'Où passent vos PDF ? Mesure réseau des outils en ligne — VellumPDF',
    description:
      'Nous avons déposé un même PDF dans iLovePDF, PDF2Go et PDF24 en enregistrant le trafic réseau. Résultat : le fichier part dès le dépôt, vers des serveurs allemands.',
    h1: 'Où passent vos PDF ?',
    resume:
      'Étude de mesure réseau menée le 29 août 2026 depuis la Suisse. Un même PDF de test synthétique a été déposé dans l’outil de compression de plusieurs services PDF en ligne, dans un navigateur instrumenté journalisant chaque requête sortante. Résultats : iLovePDF transmet le fichier à api110.ilovepdf.com (OVH, Allemagne) dès le dépôt, avant tout clic ; PDF2Go à www12.pdf2go.com (Hetzner, Nuremberg) avec une requête simultanée vers Microsoft Clarity ; PDF24 à filetools14.pdf24.org (Hetzner, Nuremberg) malgré la mention « Secure » affichée. Smallpdf n’a pas pu être mesuré par cette méthode et n’est pas conclu. VellumPDF, sur le même test, n’émet aucune requête réseau : le traitement s’exécute sur l’appareil. La suppression annoncée par ces services intervient après la transmission, pas à sa place.',
  },
  {
    path: '/alternatives',
    title: 'Alternative à iLovePDF, Smallpdf et Adobe, sans téléverser — VellumPDF',
    description:
      'Les mêmes gestes — fusionner, compresser, convertir, signer — mais vos fichiers ne quittent jamais votre appareil. Comparaison honnête avec les suites PDF en ligne.',
    h1: 'Les mêmes outils. Un autre chemin pour vos fichiers.',
    resume:
      'Cette page compare VellumPDF aux suites PDF en ligne — iLovePDF, Smallpdf, Adobe Acrobat en ligne, PDF24. La différence n’est pas la qualité mais l’architecture : ces services téléversent le fichier sur leurs serveurs puis le suppriment après un délai, tandis que VellumPDF exécute le traitement dans le navigateur, sur l’appareil, sans transmission. Conséquences : aucun compte, aucun quota, aucun filigrane, fonctionnement hors ligne, et une vérification possible en coupant simplement la connexion.',
  },
  {
    path: '/alternatives/ilovepdf',
    title: 'Alternative à iLovePDF sans téléverser vos fichiers — VellumPDF',
    description:
      'Fusionner, compresser, convertir en Word, OCR, signer : les gestes d’iLovePDF, mais dans votre navigateur. Gratuit, sans compte, sans plafond de taille.',
    h1: 'Alternative à iLovePDF, sans téléverser vos fichiers',
    resume:
      'Comparatif détaillé entre VellumPDF et iLovePDF, sources consultées le 6 octobre 2026. iLovePDF traite les fichiers sur ses serveurs et les supprime dans les deux heures ; sa version gratuite plafonne la taille selon l’outil (15 Mo pour PDF vers Word et l’OCR, 100 Mo pour la fusion, 200 Mo pour la compression). VellumPDF exécute les mêmes gestes dans le navigateur, sans transmission, sans compte et sans plafond fixé par le site.',
  },
  {
    path: '/alternatives/smallpdf',
    title: 'Alternative à Smallpdf gratuite, sans limite de 2 tâches — VellumPDF',
    description:
      'La version gratuite de Smallpdf permet deux tâches par jour. VellumPDF, suisse aussi, est illimité et traite vos PDF dans le navigateur, sans les envoyer.',
    h1: 'Alternative à Smallpdf : gratuite, sans limite de deux tâches par jour',
    resume:
      'Comparatif détaillé entre VellumPDF et Smallpdf, sources consultées le 6 octobre 2026. Smallpdf AG (Zurich) traite les fichiers sur des serveurs Hetzner dans l’Union européenne, les supprime après une heure, et limite la version gratuite à deux tâches par jour ; l’OCR et le traitement par lots sont réservés au Pro. VellumPDF est gratuit, illimité, traite tout dans le navigateur et fonctionne hors connexion.',
  },
  {
    path: '/alternatives/pdf24',
    title: 'Alternative à PDF24 : traitement local sur Mac et mobile — VellumPDF',
    description:
      'Les outils en ligne de PDF24 traitent vos fichiers sur leurs serveurs ; Creator, local, est réservé à Windows. VellumPDF traite en local partout, sans installer.',
    h1: 'Alternative à PDF24 : le traitement local, sur Mac, Linux et téléphone',
    resume:
      'Comparatif détaillé entre VellumPDF et PDF24, sources consultées le 6 octobre 2026. Les outils en ligne de PDF24 traitent les fichiers sur des serveurs de l’Union européenne et les suppriment dans l’heure ; seul PDF24 Creator, pour Windows, travaille en local. VellumPDF traite les fichiers dans le navigateur sur Windows, macOS, Linux, Android et iPhone, gratuitement et sans installation.',
  },
  {
    path: '/alternatives/adobe-acrobat',
    title: 'Alternative gratuite à Adobe Acrobat en ligne, sans compte — VellumPDF',
    description:
      'Sans compte Adobe, une seule opération gratuite par outil. VellumPDF convertit en Word, compresse, fusionne et signe sans compte ni limite, dans le navigateur.',
    h1: 'Alternative gratuite à Adobe Acrobat en ligne, sans compte',
    resume:
      'Comparatif détaillé entre VellumPDF et les outils en ligne d’Adobe Acrobat, sources consultées le 6 octobre 2026. Sans connexion, la plupart des outils d’Acrobat en ligne permettent une seule opération gratuite ; avec un compte gratuit, une opération tous les trente jours sur les outils premium. VellumPDF fait les gestes courants gratuitement, sans compte ni limite, dans le navigateur, y compris la signature avec un certificat.',
  },
  {
    path: '/alternatives/pdf-de',
    title: 'VellumPDF ou PDF.de : quel outil PDF suisse sans téléversement ?',
    description:
      'PDF.de traite la plupart des outils dans le navigateur, mais l’OCR, la conversion Office et l’IA passent par un serveur. VellumPDF les garde sur l’appareil.',
    h1: 'VellumPDF ou PDF.de : deux outils PDF suisses, et ce qui part encore sur un serveur',
    resume:
      'Comparatif détaillé entre VellumPDF et PDF.de (Gull AG, Zoug), sources consultées le 12 octobre 2026. PDF.de traite la plupart de ses outils dans le navigateur ; sa déclaration de confidentialité indique que la conversion Office, HTML vers PDF et l’OCR transmettent le fichier à son serveur hébergé chez Hetzner en Allemagne, et que ses fonctions d’IA transmettent le texte à OpenAI aux États-Unis. VellumPDF exécute aussi ces gestes dans le navigateur — conversion Office, PDF vers Word, OCR, assistant local — sans compte et sans transmission du document.',
  },
  {
    path: '/bourse',
    title: 'Dossier de bourse d’études en PDF : masquer, fusionner, déposer — VellumPDF',
    description:
      'Un relevé bancaire en dit plus que le solde demandé. Caviardez ce qui n’est pas réclamé, réunissez les pièces de chacun en un seul PDF, tenez le délai. Gratuit.',
    h1: 'Pour une bourse, il faut d’abord montrer son compte en banque.',
    resume:
      'Bourse d’études, aide au logement, allocation cantonale : le formulaire ne demande qu’un solde ou une ligne, et exige pour le prouver un relevé bancaire complet, un avis de taxation des parents, parfois un jugement de divorce. Les pièces viennent de plusieurs personnes, dans plusieurs formats, sous un délai cantonal qui ne se prolonge pas. Ces trois cas se règlent dans le navigateur, sans compte et sans quota — et rien de tout cela ne quitte votre appareil.',
  },
  {
    path: '/memoire',
    title: 'Déposer son mémoire en PDF/A : assembler, numéroter, convertir — VellumPDF',
    description:
      'Corps, annexes, déclaration signée : un fichier, pagination continue, table des matières juste et le PDF/A que réclame la bibliothèque. Gratuit, sans compte.',
    h1: 'Le mémoire se dépose demain matin, en un seul PDF/A.',
    resume:
      'Le corps du texte, les annexes, la déclaration d’authenticité signée et l’attestation de stage scannée : quatre pièces écrites à des moments différents, à réunir en un seul fichier avant l’envoi. Le secrétariat ou la bibliothèque demande souvent un PDF/A pour l’archivage, une pagination continue et une table des matières qui correspond aux pages réelles — trois exigences qu’un traitement de texte ne gère pas tout seul. Tout se passe ici dans le navigateur, sans compte et sans envoi sur un serveur.',
  },
  {
    path: '/logement',
    title: 'Dossier de location en PDF : un seul fichier, prêt à renvoyer — VellumPDF',
    description:
      'Pièce d’identité photographiée de travers, dix régies à servir, une taille maximale par courriel. Redressez, réunissez, masquez ce qui n’est pas demandé. Gratuit.',
    h1: 'Un dossier de location se prépare une fois, il repart dix fois.',
    resume:
      'En Suisse, le même dossier de location part vers plusieurs régies en quelques jours : pièce d’identité, fiches de salaire, extrait du registre des poursuites, parfois une attestation de l’employeur. Ces pièces sont sensibles, doivent tenir dans un seul PDF sous une taille précise, et se préparent une fois pour toutes plutôt qu’à chaque envoi. Trois moments concrets, réglés dans le navigateur — vos documents ne partent nulle part.',
  },
  {
    path: '/candidature',
    title: 'Dossier de candidature en PDF : trop lourd, refusé, à fusionner — VellumPDF',
    description:
      'Le portail refuse votre dossier ? Compressez, découpez sous la limite, réunissez les pièces en un seul PDF et masquez ce qui n’est pas demandé. Gratuit, sans compte.',
    h1: 'Le portail refuse votre dossier à 23 h 40.',
    resume:
      'Candidature, bourse, admission, demande de stage ou de logement : trois refus reviennent sans cesse sur les plateformes de dépôt — le fichier est trop volumineux, un seul PDF est accepté alors que les pièces sont multiples, ou l’on demande de masquer les informations non sollicitées. VellumPDF règle les trois dans le navigateur, sans compte et sans quota : compression, découpe sous une limite mesurée et non estimée, fusion dans l’ordre exigé, numérotation des pages, caviardage qui retire réellement le texte du fichier produit, et conversion en PDF/A quand le dépôt l’impose. Les justificatifs ne quittent pas l’appareil.',
  },
  {
    path: '/etudiants',
    title: 'Outils PDF gratuits pour étudiants, sans compte ni quota — VellumPDF',
    description:
      'Compresser un rendu trop lourd, fusionner mémoire et annexes, rendre un cours scanné cherchable. Gratuit, sans inscription, et vos fichiers ne partent nulle part.',
    h1: 'Le rendu de minuit ne devrait pas dépendre d’un serveur.',
    resume:
      'VellumPDF réunit des outils PDF gratuits, sans compte, sans quota journalier et sans filigrane, pensés pour les situations réelles d’un étudiant : un dépôt qui refuse un fichier trop lourd, des annexes à assembler la veille d’un rendu, un polycopié scanné dans lequel la recherche ne fonctionne pas. Le traitement s’exécute dans le navigateur, ce qui explique l’absence de limite : il n’y a pas de serveur à financer. Mémoire, notes de cours et contrat de stage restent sur l’appareil de l’étudiant.',
  },
  {
    path: '/ecoles',
    title: 'PDF pour écoles et enseignants, sans téléversement — VellumPDF',
    description:
      'Anonymiser une copie, imprimer deux pages par feuille, assembler un dossier d’élève. Rien à installer sur les postes, aucune donnée d’élève ne quitte la machine.',
    h1: 'Les copies de vos élèves n’ont pas à quitter l’établissement.',
    resume:
      'VellumPDF met des outils PDF à disposition d’un établissement scolaire sans rien installer sur les postes : un navigateur à jour suffit, y compris sur des machines verrouillées. Les documents d’élèves — bulletins, certificats, dossiers d’inscription, évaluations — sont traités localement, ce qui supprime le transfert vers un prestataire et donc le sous-traitant à inscrire au registre des traitements. Les outils sont gratuits et sans quota ; la licence Cabinet ajoute une attestation écrite et une installation sur le réseau interne.',
  },
  ...outilsSeoDraft,
  {
    path: '/rectangle-noir',
    title: 'Ce que cache votre PDF : le rectangle noir ne cache rien — VellumPDF',
    description:
      'Déposez un PDF caviardé au rectangle noir : VellumPDF montre, dans votre navigateur, le texte encore lisible dessous. Gratuit, sans compte, sans envoi de fichier.',
    h1: 'Le rectangle noir ne cache rien.',
    resume:
      'Un rectangle noir posé sur un nom, une note ou un montant ne retire pas le texte du fichier : c’est un dessin ajouté par-dessus, exécuté après le texte, qui reste sélectionnable et copiable en dessous. Cette page le démontre sur votre propre document : elle relève les zones sombres, vérifie sur le rendu qu’elles sont réellement opaques, puis affiche le texte qui s’y cache encore. L’analyse est calculée par le navigateur, sans envoi sur un serveur, et le résultat renvoie vers le caviardage qui supprime vraiment la couche de texte.',
  },
]

/** Métadonnées françaises (langue par défaut, sans préfixe d'URL). */
export const pagesSeo: PageSeo[] = pagesSeoDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'fr' }))

const outilsSeoDeDraft: PageSeoDraft[] = [
  {
    path: '/outils/lire',
    title: 'PDF online öffnen, kostenlos und ohne Hochladen — VellumPDF',
    description:
      'Kostenloser PDF-Betrachter, der Ihre Dokumente im Browser öffnet: Zoom, Drehung, Suche, Druck, Passwort. Keine Datei wird an einen Server gesendet.',
    h1: 'PDF öffnen',
    resume:
      'VellumPDF öffnet ein PDF-Dokument direkt im Browser, ohne Software-Installation und ohne Konto: Seiten einzeln dargestellt, Miniaturen zur Navigation, Zoom, Anpassung an die Breite oder an die ganze Seite, Drehung der Ansicht und Textsuche im gesamten Dokument. Passwortgeschützte Dateien lassen sich nach Eingabe des Passworts öffnen, und das Originaldokument kann unverändert gedruckt oder heruntergeladen werden. Das Öffnen und die Darstellung berechnet Ihr Gerät: Die Datei wird weder hochgeladen noch gespeichert noch von einem Server eingesehen.',
  },
  {
    path: '/outils/formulaire',
    title: 'PDF-Formular kostenlos ausfüllen, ohne Upload — VellumPDF',
    description:
      'Füllen Sie die Felder eines PDF-Formulars im Browser aus und sperren Sie anschliessend Ihre Antworten. Ihre persönlichen Daten verlassen nie Ihr Gerät.',
    h1: 'PDF-Formular ausfüllen',
    resume:
      'VellumPDF öffnet die Felder eines PDF-Formulars — Text, Kontrollkästchen, Optionsfelder, Auswahllisten — und lässt Sie diese direkt im Browser ausfüllen. Eine Option sperrt die Antworten anschliessend, damit das versendete Dokument nicht mehr verändert werden kann. Behördenformulare, Verträge, Personalfragebogen: Die eingegebenen Angaben bleiben auf Ihrem Gerät, kein Server bekommt sie zu sehen.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'PDF-Text kostenlos bearbeiten, ohne Hochladen — VellumPDF',
    description:
      'Korrigieren Sie bestehenden Text in einem PDF: anklicken und neu schreiben. Der alte Text wird tatsächlich aus der Datei entfernt. Kostenlos, direkt im Browser.',
    h1: 'PDF-Text ändern',
    resume:
      'VellumPDF erlaubt es, bestehenden Text eines PDF-Dokuments zu korrigieren, ganz ohne Softwareinstallation. Jede erkannte Textstelle wird bearbeitbar: anklicken, neu schreiben — der ursprüngliche Text wird aus der erzeugten Datei entfernt, statt nur überdeckt zu werden. Die Verarbeitung findet vollständig im Browser statt: Das Dokument wird nie an einen Server übermittelt.',
  },
  {
    path: '/outils/caviarder',
    title: 'PDF schwärzen, kostenlos, lokal im Browser — VellumPDF',
    description:
      'Schwärzen Sie eine vertrauliche Textstelle im PDF: Der Text wird aus der Datei gelöscht, nicht mit schwarzem Balken überdeckt. Lokal, kostenlos und unbegrenzt.',
    h1: 'PDF schwärzen',
    resume:
      'Das Schwärzen von VellumPDF entfernt den maskierten Inhalt tatsächlich aus der erzeugten Datei — anders als ein darübergezeichnetes schwarzes Rechteck, dessen Text weiterhin kopierbar bleibt. Nach der Bearbeitung lässt sich die geschwärzte Stelle nicht mehr per Kopieren extrahieren, was Sie selbst nachprüfen können. Alles läuft auf Ihrem eigenen Gerät ab.',
  },
  {
    path: '/outils/ocr',
    title: 'PDF-OCR kostenlos: Texterkennung im Browser — VellumPDF',
    description:
      'Erkennen Sie den Text eines Scans und erhalten Sie ein durchsuchbares PDF. Die Erkennungssoftware läuft im Browser: kein Drittanbieter-Dienst, kein Datenversand.',
    h1: 'Texterkennung (OCR)',
    resume:
      'VellumPDF verwandelt ein gescanntes Dokument in wiederverwendbaren Text und erzeugt ein durchsuchbares PDF mit erhaltenem Layout. Die Texterkennung läuft im Browser und beherrscht über hundert Sprachen, auch Griechisch, Kyrillisch, Arabisch und Chinesisch. Die Sprachen der Website werden von unserer eigenen Domain geladen, die übrigen laden ihr Modell einmal aus dem öffentlichen Archiv des Tesseract-Projekts: Es wird kein KI-Dienst aufgerufen, und das Dokument verlässt Ihr Gerät nicht.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'PDF-Passwort kostenlos entfernen und öffnen — VellumPDF',
    description:
      'Entfernen Sie Passwort und Einschränkungen eines PDF, auf das Sie rechtmässig Zugriff haben. Lokale Verarbeitung, ohne Upload.',
    h1: 'PDF-Passwort entfernen',
    resume:
      'Dieses Werkzeug entfernt die Verschlüsselung und die Einschränkungen eines PDF-Dokuments, dessen Passwort Sie kennen oder an dem Sie berechtigt sind. Der Vorgang läuft in Ihrem Browser ab, ohne dass die Datei an einen Server übermittelt wird.',
  },
  {
    path: '/outils/fusionner',
    title: 'PDF zusammenfügen kostenlos, ohne Upload — VellumPDF',
    description:
      'Fügen Sie PDF, Bilder (JPG, PNG) und Word- oder Excel-Dateien zu einem PDF zusammen, in der gewünschten Reihenfolge. Kostenlos, ohne Konto, ohne Upload.',
    h1: 'PDF zusammenfügen',
    resume:
      'Mehrere PDF zusammenzufügen oder zusammenzuführen ist praktisch, um eine Bewerbungsmappe, Rechnungen oder verstreute Scans in einem Dokument zu bündeln. Legen Sie Ihre Dateien in VellumPDF ab, ordnen Sie sie mit den Pfeilen der Liste an — oder sortieren Sie automatisch nach Name oder Datum — und erhalten Sie ein einziges PDF in dieser Reihenfolge. Es gibt weder eine vorgegebene Grössenbeschränkung noch eine Warteschlange noch ein Konto, denn das Zusammenfügen berechnet Ihr eigenes Gerät statt eines fernen Servers. Die erzeugte Datei übernimmt weder Metadaten noch Lesezeichen der Ausgangsdokumente; erstellen Sie diese bei Bedarf neu.',
  },
  {
    path: '/outils/pdf-a',
    title: 'PDF zu PDF/A umwandeln, kostenlos und lokal — VellumPDF',
    description:
      'PDF/A-2B für die Langzeitarchivierung, zwei Modi: konform (ISO 19005-2, mit veraPDF geprüft) oder originalgetreu mit erhaltenem Text. Vollständig lokal.',
    h1: 'In PDF/A umwandeln',
    resume:
      'VellumPDF bereitet ein Dokument für die Langzeitarchivierung im Format PDF/A-2B vor, wahlweise im konformen Modus — rasterisierte Seiten, ISO-19005-2-Konformität mit veraPDF geprüft — oder im originalgetreuen Modus, der den Text erhält, ohne die Konformität zu garantieren. Die Umwandlung erfolgt auf Ihrem Gerät, ohne dass eine Datei an einen Server gesendet wird.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'PDF-Dossier kostenlos zusammenstellen, lokal — VellumPDF',
    description:
      'Ihre Unterlagen in einem PDF: Deckblatt, Inhaltsverzeichnis, Seitenzahlen, Lesezeichen und die Höchstgrösse des Portals. Nichts verlässt Ihr Gerät.',
    h1: 'Dossier zusammenstellen',
    resume:
      'VellumPDF fügt die Unterlagen eines Bewerbungs-, Stipendien- oder Wohnungsdossiers zu einem einzigen Dokument zusammen: Jede Unterlage wird in ein PDF umgewandelt — PDF, Handyfoto, Word-, Excel- oder PowerPoint-Datei — und in der von Ihnen gewählten Reihenfolge hinter ein Deckblatt gestellt, ab drei Unterlagen zusätzlich hinter ein Inhaltsverzeichnis mit der tatsächlichen Seitenzahl jeder Unterlage. Die Seiten werden nummeriert, pro Unterlage wird ein Lesezeichen gesetzt, und der Titel steht in den Metadaten. Ein Portalprofil wendet anschliessend seine Vorgabe an: Überschreitet die Datei die erhobene Höchstgrösse, komprimiert VellumPDF sie stufenweise und nennt die gewählte Stufe; fehlt eine erforderliche Unterlage, wird nichts erstellt, solange Sie es nicht ausdrücklich verlangen. Jede angezeigte Portalanforderung nennt die Seite, auf der sie gelesen wurde, samt Datum. Alles geschieht in Ihrem Browser: Keine Unterlage wird an einen Server gesendet.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'PDF-Seiten halbieren, kostenlos — VellumPDF',
    description:
      'Trennen Sie die Doppelseiten eines gescannten Buchs oder Hefts in Einzelseiten. Links/rechts oder oben/unten, Text unversehrt, ohne Upload.',
    h1: 'PDF-Seiten halbieren',
    resume:
      'Ein aufgeschlagen gescanntes Buch oder Heft ergibt eine PDF-Seite, die zwei Seiten enthält. VellumPDF teilt jede Seite in zwei Hälften, links und rechts oder oben und unten, in der gewählten Lesereihenfolge, und kann nur Seiten im Querformat teilen, damit ein einzeln gescannter Umschlag ganz bleibt. Kein Bild wird neu berechnet: Jede Hälfte behält den ursprünglichen Inhalt, der Text bleibt markierbar, und die Datei verlässt Ihr Gerät nicht.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'PDF fürs Web optimieren (linearisieren) — VellumPDF',
    description:
      'Linearisieren Sie ein PDF, damit die erste Seite auf einer Website erscheint, bevor der Download fertig ist. Verlustfrei, ohne Upload.',
    h1: 'PDF fürs Web optimieren',
    resume:
      'Ein auf einer Website veröffentlichtes PDF wird oft ganz heruntergeladen, bevor die erste Seite erscheint. Die Linearisierung, auch «Fast Web View» genannt, ordnet die Datei so um, dass der Betrachter die erste Seite schon mit den ersten Bytes zeigt. VellumPDF wendet sie mit qpdf an, das in Ihrem Browser läuft, und verdichtet die Datei dabei, ohne Inhalt, Text oder Lesezeichen zu verändern.',
  },
  {
    path: '/outils/compresser',
    title: 'PDF komprimieren, kostenlos und ohne Upload — VellumPDF',
    description:
      'PDF verkleinern oder komprimieren nach gewünschter Qualitätsstufe. Lokale Verarbeitung, kostenlos, ohne Upload und ohne Grössenlimite.',
    h1: 'PDF komprimieren',
    resume:
      'Ein PDF verkleinern hilft oft, es per E-Mail zu versenden oder die Grössenbeschränkung eines Online-Formulars einzuhalten. VellumPDF bietet vier Stufen: «Empfohlen», die Voreinstellung, komprimiert nur zu schwere Bilder neu und behält den markierbaren Text; «Leicht» schreibt die Datei verlustfrei neu; «Ausgewogen» und «Maximal» rastern jede Seite als JPEG-Bild, was die Grösse stärker reduziert, den Text aber nicht mehr markierbar macht — sinnvoll bei einem Scan, weniger bei einem Textdokument. Anders als bei üblichen Online-Werkzeugen wird keine Datei an einen Server gesendet: Das PDF komprimieren geschieht vollständig im Browser, ohne Konto und ohne vorgegebene Grössenlimite.',
  },
  {
    path: '/outils/diviser',
    title: 'PDF teilen kostenlos, nach Seitenbereich — VellumPDF',
    description:
      'Teilen Sie ein PDF nach Seitenbereichen, Seite für Seite, in gleich grosse Pakete oder nach ungeraden und geraden Seiten. Lokal, kostenlos, unbegrenzt.',
    h1: 'PDF teilen',
    resume:
      'VellumPDF teilt ein PDF-Dokument anhand der von Ihnen angegebenen Seitenbereiche in mehrere eigenständige Dateien auf, zum Beispiel Seiten 1 bis 3 in eine Datei und 4 bis 10 in eine andere. Jeder Bereich ergibt ein sauberes, sofort herunterladbares PDF. Die Teilung erfolgt in Ihrem Browser, ohne Übertragung des Dokuments an einen Server.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'PDF-Seiten extrahieren, kostenlos ohne Upload — VellumPDF',
    description:
      'Wählen Sie die gewünschten Seiten aus einem langen PDF aus und exportieren Sie sie als neues Dokument. Vollständig lokale Verarbeitung, ohne Serverübertragung.',
    h1: 'PDF-Seiten extrahieren',
    resume:
      'Dieses Werkzeug erlaubt es, aus einem mitunter umfangreichen PDF-Dokument nur die benötigten Seiten auszuwählen und als neue Datei zu exportieren. Die Auswahl erfolgt visuell, Seite für Seite, vor dem Export. Die Extraktion wird von Ihrem Browser berechnet, ohne vorherigen Versand des Originaldokuments.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'PDF-Seiten kostenlos entfernen, ohne Upload — VellumPDF',
    description:
      'Wählen Sie die zu entfernenden Seiten eines PDF aus; die übrigen Seiten bleiben in ihrer Reihenfolge erhalten. Lokal, kostenlos und unbegrenzt.',
    h1: 'PDF-Seiten entfernen',
    resume:
      'Dieses Werkzeug zeigt die Seiten eines PDF-Dokuments an und lässt Sie jene auswählen, die entfernt werden sollen — eine einzelne Seite oder mehrere Bereiche. Die verbleibenden Seiten behalten ihre ursprüngliche Reihenfolge in der erzeugten Datei. Das Entfernen wird in Ihrem Browser berechnet, ohne vorherigen Versand des Dokuments.',
  },
  {
    path: '/outils/organiser',
    title: 'PDF-Seiten kostenlos anordnen, mit Vorschau — VellumPDF',
    description:
      'Zeigen Sie alle Seiten eines PDF als Miniaturansicht an, verschieben Sie sie nach vorne oder hinten oder löschen Sie überflüssige Seiten. Nichts verlässt Ihr Gerät.',
    h1: 'PDF-Seiten organisieren',
    resume:
      'VellumPDF zeigt jede Seite eines PDF-Dokuments als Miniaturansicht, die Sie zur Neuanordnung verschieben oder mit einem Klick löschen können. Die visuelle Vorschau erspart es, den Inhalt einer Seite allein anhand ihrer Nummer zu erraten. Die Neuanordnung wird lokal in Ihrem Browser berechnet.',
  },
  {
    path: '/outils/pivoter',
    title: 'PDF drehen kostenlos: 90°, 180°, 270° — VellumPDF',
    description:
      'Richten Sie einen schiefen Scan oder eine verkehrt herum eingescannte Seite auf: drehen Sie das ganze Dokument oder nur ausgewählte Seiten. Lokal, kostenlos.',
    h1: 'PDF drehen',
    resume:
      'Dieses Werkzeug dreht die Seiten eines PDF um 90°, 180° oder 270°, wahlweise für das gesamte Dokument oder nur für eine Auswahl an Seiten — praktisch nach einem falsch ausgerichteten Scan. Die Drehung wird sofort im Browser angewendet, und die fertige Datei steht zum Download bereit. Es findet keine Übertragung an einen Server statt.',
  },
  {
    path: '/outils/redimensionner',
    title: 'PDF-Format kostenlos ändern: A4, Letter, A3 — VellumPDF',
    description:
      'Bringen Sie alle Seiten eines PDF auf dasselbe Format — A0 bis A6, Letter oder nach Mass — oder auf einen freien Massstab. Lokal, kostenlos.',
    h1: 'PDF-Format ändern',
    resume:
      'VellumPDF skaliert alle Seiten eines PDF-Dokuments auf ein einheitliches Format, wahlweise ein gängiges Format oder ein selbst festgelegter Massstab — nützlich vor dem Druck eines Dokuments mit uneinheitlichen Seiten. Der Inhalt jeder Seite wird dabei neu positioniert, damit er im neuen Format lesbar bleibt. Die Berechnung erfolgt in Ihrem Browser, ohne Übertragung an einen Server.',
  },
  {
    path: '/outils/livret',
    title: 'PDF-Broschüre kostenlos erstellen, 2 pro Blatt — VellumPDF',
    description:
      'Platzieren Sie zwei oder vier Seiten eines PDF auf jedem Blatt, um mit weniger Papier zu drucken. Lokale Verarbeitung, kostenlos und unbegrenzt.',
    h1: 'Broschüre erstellen',
    resume:
      'Dieses Werkzeug fasst zwei oder vier Seiten eines PDF-Dokuments auf jedem gedruckten Blatt zusammen, in der für eine Broschürenbindung passenden Reihenfolge. Die Anzahl der benötigten Druckblätter sinkt entsprechend. Das Layout wird in Ihrem Browser berechnet, ohne dass das Dokument an einen Server gesendet wird.',
  },
  {
    path: '/outils/poster',
    title: 'PDF als Poster kostenlos drucken, A4-Blätter — VellumPDF',
    description:
      'Teilen Sie eine PDF-Seite auf ein Raster aus A4-, A3- oder Letter-Blättern zum Drucken und Zusammenkleben auf, mit Überlappung und Schnittmarken. Lokal, kostenlos.',
    h1: 'Als Poster drucken',
    resume:
      'VellumPDF vergrössert eine PDF-Seite und verteilt sie auf mehrere A4-, A3- oder Letter-Blätter, die nach dem Ausdrucken zu einem grossformatigen Plakat zusammengesetzt werden — praktisch ohne Grossformatdrucker. Eine einstellbare Überlappung zwischen den Blättern erleichtert das Kleben, und optionale Schnittmarken zeigen, wo geschnitten wird und wie jedes Blatt einzuordnen ist. Die Berechnung erfolgt in Ihrem Browser, ohne das Dokument an einen Server zu senden.',
  },
  {
    path: '/outils/imprimerie',
    title: 'PDF druckfertig machen: Beschnitt, kostenlos — VellumPDF',
    description:
      'Beschnittzugabe, Schnitt- und Passermarken zu einem PDF hinzufügen, bevor es in die Druckerei geht. TrimBox und BleedBox automatisch gesetzt. Lokal, kostenlos.',
    h1: 'Für den Druck vorbereiten',
    resume:
      'Dieses Werkzeug fügt einem PDF-Dokument hinzu, was eine professionelle Druckerei erwartet: eine Beschnittzugabe der gewählten Breite, Schnittmarken an jeder Seitenecke sowie optional Passermarken und eine Farbkontrollleiste. Die Bereiche TrimBox und BleedBox der Datei werden automatisch festgelegt, zusätzlich zur vergrösserten MediaBox. Die gesamte Berechnung erfolgt in Ihrem Browser, ohne das Dokument an einen Online-Dienst zu übermitteln.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'PDF in Bild umwandeln: JPG oder PNG, kostenlos — VellumPDF',
    description:
      'Wandeln Sie ein PDF in Bilder um: jede Seite als PNG oder JPG, in der gewünschten Qualität. Kostenlos, lokal in Ihrem Browser, ohne Upload.',
    h1: 'PDF in Bilder umwandeln',
    resume:
      'VellumPDF wandelt ein PDF in Bilder um: jede Seite wird als eigenständige PNG- oder JPG-Datei exportiert, mit drei wählbaren Qualitätsstufen, vom schnellen Teilen bis zum Druck. Bei mehreren Seiten liefert das Werkzeug automatisch ein ZIP-Archiv mit einem Bild pro Seite; für eine einzelne Seite erhalten Sie direkt die Bilddatei. Eine Seitenauswahl wie 1-3, 5, 8-10 begrenzt die Umwandlung bei Bedarf auf einen Teil des Dokuments. Ein PDF mit Passwortschutz muss zuerst entsperrt werden. Die gesamte Umwandlung von PDF zu Bild läuft in Ihrem Browser, kostenlos und ohne Online-Konvertierungsdienst.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Bilder aus PDF kostenlos extrahieren — VellumPDF',
    description:
      'Holen Sie alle in einem PDF eingebetteten Bilder heraus, jedes als eigene Datei in einem ZIP-Archiv. Lokale Verarbeitung, kostenlos und unbegrenzt.',
    h1: 'Bilder aus einem PDF extrahieren',
    resume:
      'Dieses Werkzeug durchsucht ein PDF-Dokument und holt jedes darin eingebettete Bild heraus, um es als eigene Datei zu exportieren, statt es im Dokument gefangen zu lassen. Die extrahierten Bilder werden in einem herunterladbaren ZIP-Archiv gesammelt. Die Extraktion erfolgt in Ihrem Browser, ohne Übermittlung des PDF an einen Server.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'JPG oder PNG kostenlos in PDF umwandeln — VellumPDF',
    description:
      'Fügen Sie mehrere Fotos oder Scans im JPG- oder PNG-Format zu einem einzigen PDF-Dokument zusammen, in der von Ihnen gewählten Reihenfolge. Kostenlos, lokal.',
    h1: 'Bilder in PDF umwandeln',
    resume:
      'Dieses Werkzeug fügt mehrere Bilddateien, JPG oder PNG, zu einem einzigen, korrekt geordneten PDF-Dokument zusammen — praktisch, um eine Reihe von Fotos oder Scans als eine einzige Datei zu versenden. Sie legen Ihre Bilder ab, passen die Reihenfolge an und erhalten das PDF. Alles läuft in Ihrem Browser, ohne Übertragung an einen Drittdienst.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Text aus PDF kostenlos extrahieren (.txt) — VellumPDF',
    description:
      'Erhalten Sie den gesamten Text eines PDF, Seite für Seite, als wiederverwendbare .txt-Datei. Lokale Extraktion, ohne das Dokument online zu versenden.',
    h1: 'PDF in Text umwandeln',
    resume:
      'VellumPDF extrahiert den Text eines PDF-Dokuments und gibt ihn Seite für Seite als .txt-Datei aus, zur Weiterverwendung in einer Textverarbeitung oder einem anderen Werkzeug. Die Extraktion stützt sich auf den tatsächlich in der Datei vorhandenen Text, ohne einen externen KI-Dienst. Die Verarbeitung läuft vollständig in Ihrem Browser.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Wörter zählen im PDF, kostenlos und online — VellumPDF',
    description:
      'Zählen Sie Wörter und Zeichen (mit oder ohne Leerzeichen) eines PDF, Seite für Seite oder für einen Seitenbereich. Kostenlos, ohne Anmeldung, ohne Upload.',
    h1: 'Wörter im PDF zählen',
    resume:
      'VellumPDF zählt die Wörter eines PDF, seine Zeichen mit und ohne Leerzeichen und seine Seiten, und schätzt die Lese- und Sprechzeit. Die Zählung erscheint Seite für Seite und lässt sich auf einen Seitenbereich begrenzen, um Titelblatt oder Literaturverzeichnis einer Arbeit auszulassen. Ein Wort wird wie in einer Textverarbeitung gezählt; Chinesisch, Japanisch oder Thai werden mit dem Wörterbuch des Browsers in Wörter zerlegt. Das PDF wird in Ihrem Browser gelesen und nirgendwohin gesendet.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'PDF in Markdown umwandeln, kostenlos — VellumPDF',
    description:
      'Wandeln Sie ein PDF in eine strukturierte Markdown-Datei um: Überschriften werden anhand der Schriftgrösse erkannt. Lokal, kostenlos, ohne Upload.',
    h1: 'PDF in Markdown umwandeln',
    resume:
      'VellumPDF analysiert die Formatierung eines PDF — Schriftgrösse, visuelle Hierarchie —, um daraus eine Überschriftenstruktur abzuleiten und eine sauber gegliederte Markdown-Datei zu erzeugen, statt eines einfachen Textblocks. Das Ergebnis lässt sich direkt in einem Dokumentationseditor oder Static-Site-Generator weiterverwenden. Die Umwandlung findet vollständig in Ihrem Browser statt.',
  },
  {
    path: '/outils/assistant',
    title: 'PDF kostenlos zusammenfassen und befragen — VellumPDF',
    description:
      'Fassen Sie ein PDF zusammen oder stellen Sie eine Frage dazu: ein kleines Sprachmodell, das auf Ihrem Gerät läuft, ohne das Dokument zu versenden.',
    h1: 'Lokaler PDF-Assistent',
    resume:
      'VellumPDF lädt einmalig, in Ihrem Browser, ein kleines Sprachmodell herunter, das danach vollständig auf Ihrem Gerät antwortet: Zusammenfassung, Antwort auf eine Frage, Extraktion von Daten und Beträgen, Übersetzung eines Abschnitts. Das Dokument wird nie an einen Server gesendet; nur das Modell, dessen Grösse vor dem Download-Klick angezeigt wird, stammt von einer anderen Seite. Die Qualität bleibt die eines kleinen Modells, nicht die eines Juristen.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'PDF vom Handy auf den Computer übertragen — VellumPDF',
    description:
      'Senden Sie ein PDF oder einen Scan per QR-Code vom Handy an den Computer: Die Datei geht direkt von Gerät zu Gerät, ohne Server und ohne E-Mail.',
    h1: 'Vom Handy zum Computer',
    resume:
      'VellumPDF zeigt auf einem Gerät einen QR-Code an; das andere scannt ihn mit der Kamera, und die beiden Browser öffnen eine direkte Verbindung (WebRTC), über die Dateien in beide Richtungen gehen. Nur zwei kleine Nachrichten zum Verbindungsaufbau, verschlüsselt mit einem Schlüssel, den unser Server nie sieht, laufen über vellumpdf.ch. Jede empfangene Datei wird anhand ihrer SHA-256-Prüfsumme kontrolliert. Gleiches WLAN empfohlen: Manche Netze sperren direkte Verbindungen.',
  },
  {
    path: '/outils/editer',
    title: 'PDF kostenlos kommentieren: Text, Zeichnung — VellumPDF',
    description:
      'Fügen Sie Text hinzu, markieren Sie einen Abschnitt, zeichnen Sie freihand oder stempeln Sie ein Bild auf ein PDF — direkt im Browser. Kostenlos, ohne Installation.',
    h1: 'PDF kommentieren',
    resume:
      'Dieses Werkzeug erlaubt es, ein PDF wie mit einem Stift zu beschriften: Text an einer bestimmten Stelle hinzufügen, einen Abschnitt markieren, freihändig zeichnen oder ein Bild als Stempel einfügen. Es ist keine Software zu installieren, die Bearbeitung erfolgt direkt am Bildschirm. Das kommentierte Dokument wird in Ihrem Browser erzeugt, ohne über einen Server zu laufen.',
  },
  {
    path: '/outils/filigrane',
    title: 'PDF-Wasserzeichen kostenlos einfügen, online — VellumPDF',
    description:
      'Setzen Sie ein Text- oder Bild-Wasserzeichen auf die Seiten eines PDF: Position, Kachelmuster, Grösse, Deckkraft, Winkel, Farbe, Schrift. Lokal, kostenlos.',
    h1: 'Wasserzeichen einfügen',
    resume:
      'VellumPDF setzt ein Text- oder Bild-Wasserzeichen (ein Logo, einen Stempel) auf sämtliche Seiten eines PDF-Dokuments oder auf die gewählten, mit voller Kontrolle über Position oder Kachelmuster, Grösse, Deckkraft, Winkel, Farbe, Schrift und Ebene, über oder unter dem Inhalt. Nützlich, um einen Entwurf oder ein vertrauliches Dokument vor der Weitergabe zu kennzeichnen. Das Wasserzeichen wird in Ihrem Browser eingebettet, ohne dass die Datei versendet wird.',
  },
  {
    path: '/outils/superposer',
    title: 'PDF überlagern, kostenlos: Briefkopf, Rahmen — VellumPDF',
    description:
      'Legen Sie ein zweites PDF über oder unter jede Seite des ersten: Briefkopf, Seitenhintergrund oder dekorativer Rahmen. Lokale Verarbeitung, kostenlos.',
    h1: 'Zwei PDF überlagern',
    resume:
      'VellumPDF legt ein zweites PDF-Dokument über oder unter jede Seite des ersten, je nach Wahl, um die Wirkung eines vorgedruckten Briefkopfs, eines Seitenhintergrunds oder eines dekorativen Rahmens nachzubilden. Der Vorgang wird auf alle Seiten des Hauptdokuments gleichzeitig angewendet. Beide Dateien werden in Ihrem Browser verarbeitet, ohne Versand an einen Server.',
  },
  {
    path: '/outils/numeroter',
    title: 'PDF-Seitenzahlen kostenlos einfügen — VellumPDF',
    description:
      'Fügen Sie einem PDF Seitenzahlen hinzu: sechs Positionen, eigenes Format, Schrift, Farbe, Rand und gegenüberliegende Seiten. Kostenlos, lokal.',
    h1: 'Seitenzahlen einfügen',
    resume:
      'Dieses Werkzeug fügt einem PDF-Dokument Seitenzahlen hinzu, mit sechs Positionen oben oder unten, einem anpassbaren Format, Schrift, Farbe, Rand, frei wählbarer erster und letzter Seite sowie dem Modus für gegenüberliegende Seiten — wie bei einer professionellen Druckerei. Die Nummerierung wird direkt in Ihrem Browser berechnet und eingefügt. Es wird keine Datei an einen Server gesendet.',
  },
  {
    path: '/outils/signer',
    title: 'PDF online signieren, kostenlos, ohne Druck — VellumPDF',
    description:
      'Zeichnen Sie Ihre Unterschrift mit Maus oder Finger und platzieren Sie sie präzise auf einer PDF-Seite, ohne zu drucken oder zu scannen. Kostenlos, lokal.',
    h1: 'PDF signieren',
    resume:
      'VellumPDF erlaubt es, die eigene handschriftliche Unterschrift direkt am Bildschirm zu zeichnen und präzise auf einem PDF-Dokument zu platzieren — anstelle des üblichen Ablaufs aus Drucken, Unterschreiben und erneutem Scannen. Die Unterschrift wird in Ihrem Browser in die Datei eingefügt. Das Dokument läuft nie über einen externen Server.',
  },
  {
    path: '/outils/qr-facture',
    title: 'QR-Rechnung erstellen, kostenlos und ohne Upload — VellumPDF',
    description:
      'Erstellen Sie eine Schweizer QR-Rechnung oder fügen Sie den Zahlteil Ihrer PDF-Rechnung hinzu: IBAN, QR-IBAN, QR- oder RF-Referenz. Kostenlos, ohne Upload.',
    h1: 'Schweizer QR-Rechnung erstellen',
    resume:
      'VellumPDF erstellt den Zahlteil einer Schweizer QR-Rechnung, mit Empfangsschein und QR-Code, gemäss Swiss Payment Standards: strukturierte Adressen, geprüfte IBAN oder QR-IBAN, QR-Referenz mit 27 Ziffern oder Creditor Reference «RF», aus Ihrer Rechnungsnummer berechnet, optionaler Betrag in CHF oder EUR. Er wird Ihrer PDF-Rechnung angefügt oder bildet eine eigene Seite. Ihre Bankangaben verlassen Ihr Gerät nicht.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Rechnung erstellen Schweiz, mit QR-Rechnung, gratis — VellumPDF',
    description:
      'Schweizer Rechnung online erstellen: Leistungen, MWST 8.1 %, Total und QR-Zahlteil unten auf der Seite. Kostenlos, ohne Anmeldung, ohne Upload.',
    h1: 'Rechnung erstellen, mit Schweizer QR-Rechnung',
    resume:
      'VellumPDF erstellt eine vollständige Schweizer Rechnung als PDF: Ihre Angaben im Kopf, die Adresse des Kunden im Fenster eines C5-Couverts, eine Tabelle der Leistungen, die MWST nach Satz berechnet (8.1 %, 3.8 %, 2.6 % oder 0 %), das Total auf Wunsch auf 5 Rappen gerundet und der QR-Zahlteil unten auf der letzten Seite, gemäss Swiss Payment Standards. Die Referenz wird aus der Rechnungsnummer gebildet. Die Rechnung lässt sich auf Deutsch, Französisch, Italienisch oder Englisch erstellen, und alles wird in Ihrem Browser berechnet.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'PDF-Formular erstellen, kostenlos und ohne Upload — VellumPDF',
    description:
      'Machen Sie aus einem PDF ein ausfüllbares Formular: Text, Kästchen, Listen, Datum, Unterschrift. Automatische Felderkennung, ohne Upload.',
    h1: 'PDF-Formular erstellen',
    resume:
      'VellumPDF macht aus einem PDF oder einer leeren Seite ein Formular, das am Bildschirm ausgefüllt wird: ein- oder mehrzeilige Textfelder, Kontrollkästchen, Optionsfelder, Dropdown-Listen, Datumsfelder und Unterschriftsbereiche. Ein Knopf erkennt selbständig Unterstrich- und Punktreihen, Linien, kleine Kästchen und leere Rahmen eines Formulars zum Ausdrucken und benennt jedes Feld nach seiner Beschriftung. Jedes Feld lässt sich einstellen: Name, Pflichtfeld, Quickinfo, Standardwert, Schriftgrösse, maximale Zeichenzahl, ein Zeichen pro Kästchen. Das Ergebnis ist ein PDF-Standardformular, das Acrobat Reader, die macOS-Vorschau oder Browser ausfüllen; das Dokument verlässt das Gerät nie.',
  },
  {
    path: '/outils/metadonnees',
    title: 'PDF-Metadaten kostenlos anzeigen, bearbeiten — VellumPDF',
    description:
      'Prüfen, ändern oder löschen Sie Titel, Autor, Thema, Schlagwörter und XMP-Metadaten eines PDF vor der Weitergabe. Lokal, kostenlos.',
    h1: 'PDF-Metadaten',
    resume:
      'Dieses Werkzeug zeigt die Metadaten eines PDF-Dokuments an — Titel, Autor, Thema, Schlagwörter — und erlaubt es, sie vor der Weitergabe zu korrigieren oder zu löschen, etwa um den Namen einer Autorin oder einer Software zu entfernen, der versehentlich stehen geblieben ist. Die Änderung erfolgt in Ihrem Browser, ohne Übermittlung des Dokuments an Dritte.',
  },
  {
    path: '/outils/proteger',
    title: 'PDF kostenlos mit Passwort schützen (AES-256) — VellumPDF',
    description:
      'Verschlüsseln Sie ein PDF mit Passwort nach AES-256 und schränken Sie bei Bedarf Drucken, Kopieren oder Ändern ein. Lokal, ohne Versand.',
    h1: 'PDF schützen',
    resume:
      'VellumPDF verschlüsselt ein PDF-Dokument mit einem Passwort nach dem AES-256-Standard und zeigt während der Eingabe in Echtzeit die Stärke des gewählten Passworts an. Nach dem Schutz lässt sich die Datei nur noch mit diesem Passwort öffnen. Die Verschlüsselung wird in Ihrem Browser berechnet: Weder das Dokument noch das Passwort werden an einen Server übermittelt.',
  },
  {
    path: '/outils/nettoyer',
    title: 'PDF kostenlos bereinigen: JavaScript entfernen — VellumPDF',
    description:
      'Entfernt eingebetteten JavaScript-Code sowie automatische Aktionen beim Öffnen und bei Links in einem PDF. Lokale Verarbeitung, kostenlos, ohne Dateiversand.',
    h1: 'PDF bereinigen',
    resume:
      'VellumPDF durchsucht ein PDF-Dokument und entfernt eingebetteten JavaScript-Code, Aktionen, die beim Öffnen automatisch ausgelöst werden, sowie solche, die an anklickbare Links gebunden sind — Mechanismen, die mitunter missbräuchlich genutzt werden. Der sichtbare Inhalt des Dokuments bleibt unverändert, nur diese aktiven Elemente werden entfernt. Analyse und Bereinigung finden direkt in Ihrem Browser statt.',
  },
  {
    path: '/outils/comparer',
    title: 'Zwei PDF kostenlos vergleichen — VellumPDF',
    description:
      'Legen Sie zwei Versionen eines Dokuments ab und erkennen Sie Änderungen — wortgenau im Textmodus oder bildgenau im visuellen Modus. Lokal, kostenlos.',
    h1: 'Zwei PDF vergleichen',
    resume:
      'Dieses Werkzeug vergleicht zwei Versionen eines PDF-Dokuments und zeigt an, was hinzugefügt, geändert oder entfernt wurde, mit zwei Ansichten: ein wortgenauer Vergleich für den Text, ein bildgenauer Vergleich für das Layout. Die Unterschiede werden direkt auf den Seiten hervorgehoben. Beide Dateien werden in Ihrem Browser verarbeitet, ohne Versand an einen Server.',
  },
  {
    path: '/outils/lot',
    title: 'Mehrere PDF kostenlos gleichzeitig bearbeiten — VellumPDF',
    description:
      'Wenden Sie dasselbe Wasserzeichen, dieselbe Drehung oder dieselbe Komprimierung auf einen ganzen Stapel PDF an und laden Sie alles als ein Archiv herunter. Lokal.',
    h1: 'Stapelverarbeitung',
    resume:
      'VellumPDF wendet einen einzigen Vorgang, Wasserzeichen, Drehung oder Komprimierung, gleichzeitig auf mehrere PDF-Dokumente an, sodass Sie die Bearbeitung nicht Datei für Datei wiederholen müssen. Das Ergebnis wird als ein einziges, herunterladbares Archiv geliefert. Auch bei Dutzenden Dateien bleibt die Verarbeitung lokal, in Ihrem Browser.',
  },
  {
    path: '/outils/chaine',
    title: 'PDF-Verarbeitungskette kostenlos erstellen — VellumPDF',
    description:
      'Ein Rezept aus Schritten zusammenstellen (ausrichten, komprimieren, nummerieren, PDF/A …) und auf Dutzende Dateien anwenden. Gespeichert, exportierbar. Lokal.',
    h1: 'Verarbeitungskette',
    resume:
      'VellumPDF erlaubt es, ein Rezept zusammenzustellen, eine geordnete Liste von Schritten aus den Vorgängen der Anwendung, und es dann gleichzeitig auf mehrere PDF-Dokumente anzuwenden, statt nur einen einzigen Vorgang wie bei der Stapelverarbeitung. Das Rezept wird im Browser gespeichert, lässt sich umbenennen, als kleine, teilbare Textdatei exportieren und anderswo wieder einlesen. Jede fehlgeschlagene Datei wird namentlich mit dem verantwortlichen Schritt gemeldet, nie mit den Erfolgen vermischt. Die Verarbeitung bleibt, auch bei hundert Dateien, lokal, in Ihrem Browser.',
  },
  {
    path: '/outils/rogner',
    title: 'PDF-Ränder kostenlos zuschneiden, mit Vorschau — VellumPDF',
    description:
      'Schneiden Sie die Ränder eines PDF auf allen Seiten zu, mit Live-Vorschau des Ergebnisses vor dem Export. Kostenlos, unbegrenzt, in Ihrem Browser verarbeitet.',
    h1: 'PDF zuschneiden',
    resume:
      'Dieses Werkzeug beschneidet die Ränder eines PDF-Dokuments auf sämtlichen Seiten, mit einer Live-Vorschau, die das Ergebnis vor der Bestätigung zeigt — praktisch, um einen unnötigen Scanrand zu entfernen oder ein Layout enger zu fassen. Der Zuschnitt wird in Ihrem Browser berechnet. Während des Vorgangs wird keine Datei an einen Server gesendet.',
  },
  {
    path: '/outils/aplatir',
    title: 'PDF kostenlos fixieren: Formulare, Notizen — VellumPDF',
    description:
      'Verschmelzen Sie Formularfelder und Anmerkungen mit dem Inhalt eines PDF für ein fixiertes, nicht mehr veränderbares Dokument. Lokale Verarbeitung, kostenlos.',
    h1: 'PDF fixieren',
    resume:
      'VellumPDF verschmilzt ausgefüllte Formularfelder und Anmerkungen eines PDF mit dem Seiteninhalt und erzeugt so ein fixiertes Dokument, in dem nichts mehr versehentlich verändert oder abgewählt werden kann — nützlich vor der Archivierung eines ausgefüllten Formulars. Der Vorgang läuft in Ihrem Browser ab. Die Originaldatei wird nie an einen Server übermittelt.',
  },
  {
    path: '/outils/reparer',
    title: 'Beschädigtes PDF kostenlos reparieren — VellumPDF',
    description:
      'Rekonstruiert die interne Struktur eines beschädigten PDF — Querverweistabelle neu aufgebaut —, damit es sich wieder normal öffnen lässt. Lokal und kostenlos.',
    h1: 'PDF reparieren',
    resume:
      'VellumPDF untersucht ein PDF, das sich nicht mehr öffnen lässt oder eine Fehlermeldung anzeigt, und baut dessen interne Querverweistabelle neu auf, um eine wieder gültige Datei zu erzeugen. Wiederherstellbarer Inhalt — Text und Bilder — bleibt dabei soweit möglich erhalten. Die Reparatur erfolgt vollständig in Ihrem Browser, ohne die beschädigte Datei an einen Server zu senden.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'PDF-Qualität verbessern: Scan lesbar machen — VellumPDF',
    description:
      'Machen Sie einen unscharfen Scan oder ein Foto wieder lesbar: Schatten entfernt, weisser Hintergrund, schärferer Text, gerade Seite. Kostenlos, ohne Upload.',
    h1: 'PDF-Qualität verbessern: Scan lesbar machen',
    resume:
      'Eine im Schatten fotografierte Seite, ein unscharfer Scan oder eine blasse Fotokopie wird wieder lesbar, und Sie sehen das Ergebnis, bevor es erzeugt wird. Das Werkzeug schätzt die Papierfarbe Bereich für Bereich und hellt jeden auf Weiss auf, während eine gewöhnliche Kontrastregelung die dunkle Stelle schwärzt. Gedruckte Fotos und Farbflächen bleiben erhalten. Die gesamte Verarbeitung läuft in Ihrem Browser ab, ohne dass eine Seite an einen Server gesendet wird.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Leere PDF-Seiten kostenlos entfernen — VellumPDF',
    description:
      'Erkennen Sie die leeren Seiten eines gescannten PDF und entfernen Sie sie auf einmal. Empfindlichkeit einstellbar. Kostenlos, lokal, ohne Dateiversand.',
    h1: 'Leere Seiten entfernen',
    resume:
      'VellumPDF untersucht jede Seite eines gescannten PDF, misst den tatsächlich bedruckten Flächenanteil und lässt dabei einen Randstreifen aussen vor — dort, wo ein Einzug Schatten oder dunkle Kanten hinterlässt. Die leeren Seiten erscheinen bereits angekreuzt in einem Raster aus Vorschaubildern. Ein Empfindlichkeitsregler verschiebt die Grenze zwischen «unbedruckt» und «fast leer», und jedes Häkchen lässt sich vor dem Export von Hand ändern. Die erhaltenen Seiten werden unverändert übernommen, ohne Rasterung und ohne Neukomprimierung: Text, Qualität und Originalgrösse bleiben erhalten. Alles rechnet Ihr Browser, keine Seite wird an einen Server gesendet.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Doppelte PDF-Seiten kostenlos finden — VellumPDF',
    description:
      'Finden Sie doppelt eingescannte Seiten in einem PDF und behalten Sie nur ein Exemplar. Bild- und Textvergleich, einstellbare Toleranz. Gratis, ohne Upload.',
    h1: 'Doppelte Seiten finden',
    resume:
      'VellumPDF berechnet für jede Seite eine visuelle Signatur — 64 Bit, abgeleitet aus den tiefen Bildfrequenzen und damit unempfindlich gegen Scannerrauschen und einen Versatz von wenigen Millimetern — und fasst Seiten mit übereinstimmenden Signaturen zusammen. Besitzt das Dokument eine Textebene, wird auch diese verglichen; so werden zwei unterschiedlich ausgefüllte Exemplare desselben Formulars nicht verwechselt. Die Gruppen erscheinen nebeneinander: Das erste Vorkommen bleibt erhalten, die weiteren werden zum Löschen vorgeschlagen und lassen sich wieder abwählen. Die erzeugte Datei übernimmt die Originalseiten ohne Neukomprimierung, und die Analyse läuft vollständig in Ihrem Browser.',
  },
  {
    path: '/outils/redresser',
    title: 'Schiefe PDF-Scans gerade ausrichten, kostenlos — VellumPDF',
    description:
      'Schief, quer oder kopfstehend eingescannte Seiten Seite für Seite gerade ausrichten, ohne Rastern. Kostenlos, im Browser, ohne Upload.',
    h1: 'Schiefe Scans gerade ausrichten',
    resume:
      'VellumPDF ermittelt die Leserichtung jeder Seite eines Scans: Die Verteilung der Textzeilen zeigt zuerst, ob die Seite quer oder hochkant liegt; wie sich die Farbe innerhalb der Zeilen verteilt, zeigt anschliessend, ob sie richtig herum oder kopfstehend ist. Nur im Zweifelsfall entscheidet die Texterkennung zwischen den beiden Möglichkeiten. Die vorgeschlagene Drehung erscheint auf jedem Vorschaubild, bereits angewendet, und ein Klick dreht die Seite eine Vierteldrehung weiter. Die Korrektur wird als Anzeigeanweisung ins PDF geschrieben: Nichts wird gerastert, keine Qualität geht verloren, und der Vorgang bleibt umkehrbar. Eine Seite ohne Text — Foto, Illustration, leeres Blatt — bietet keine Zeilen zum Messen und bleibt unverändert. Erkennungsmodelle und Darstellung stammen von Ihrem Gerät: Das Dokument wird nie übermittelt. Die Schräglage eines leicht schiefen Scans wird auf ein Zwanzigstelgrad gemessen und korrigiert, indem der Seiteninhalt im PDF gedreht wird, ohne ihn in ein Bild umzuwandeln.',
  },
  {
    path: '/outils/scanner',
    title: 'Mit dem Handy kostenlos scannen, ohne App — VellumPDF',
    description:
      'Dokumente mit dem Handy scannen: Seiten fotografieren und als mehrseitiges PDF speichern — kostenlos, ohne App-Installation und ohne Dateiversand.',
    h1: 'Dokumente mit dem Handy scannen',
    resume:
      'VellumPDF macht die Kamera Ihres Telefons oder Computers zum Scanner: Jede fotografierte Seite wird einer Liste hinzugefügt, die Sie umsortieren oder bearbeiten können, bevor Sie das PDF erstellen. Eine Option bereinigt Hintergrund und Kontrast der Fotos automatisch, wie ein echter Scanner. Ist die Kamera nicht verfügbar, übernimmt der direkte Foto-Import. Kein Bild verlässt Ihr Gerät: Die gesamte Verarbeitung findet im Browser statt.',
  },
  {
    path: '/outils/rechercher',
    title: 'Mehrere PDF kostenlos durchsuchen, ohne Upload — VellumPDF',
    description:
      'Indexieren Sie einen PDF-Ordner im Browser und suchen Sie einen Namen, Betrag oder ein Datum in allen Dateien gleichzeitig. Kostenlos, ohne Upload.',
    h1: 'PDF durchsuchen',
    resume:
      'VellumPDF liest den Text jeder Seite eines im Browser abgelegten PDF-Ordners und legt ihn in einem IndexedDB-Index ab, der nur auf diesem Gerät existiert. Eine Suche ohne Rücksicht auf Gross-/Kleinschreibung und Akzente findet anschliessend einen Namen, einen Betrag oder ein Datum in allen Dokumenten gleichzeitig, mit einem hervorgehobenen Auszug pro Seite. Der Index enthält nur Text: Die Dateien selbst werden nie kopiert, geschweige denn an einen Server gesendet, und eine Schaltfläche löscht ihn auf Wunsch vollständig. Eine Seite ohne Text — ein nicht erkannter Scan — wird gezählt und gemeldet statt stillschweigend übergangen.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'PDF in Word umwandeln, kostenlos, ohne Upload — VellumPDF',
    description:
      'Wandeln Sie ein PDF in ein bearbeitbares Word-Dokument um: Überschriften, Absätze, Fett und Kursiv werden abgeleitet. Lokal und kostenlos, ohne Upload.',
    h1: 'PDF in Word umwandeln',
    resume:
      'VellumPDF wandelt ein PDF-Dokument in eine Word-Datei (.docx) um, die sich in Word, LibreOffice oder Pages direkt bearbeiten lässt. Das Werkzeug übernimmt den Text und leitet daraus eine Struktur ab — Überschriftenebenen anhand der Schriftgrösse, wieder zusammengesetzte Absätze, erhaltenes Fett und Kursiv — und trennt jede PDF-Seite durch einen Seitenumbruch. Es handelt sich um einen Export des Inhalts, nicht um eine Kopie des Layouts: Spalten, Tabellen, Bilder und die genaue Positionierung werden nicht übernommen. Die Umwandlung berechnet Ihr Browser, die Datei wird weder hochgeladen noch gespeichert.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'PDF in Excel umwandeln, kostenlos, lokal — VellumPDF',
    description:
      'Extrahieren Sie Tabellen aus einem PDF als Excel-Datei (.xlsx) oder CSV, ein Blatt pro Seite, Trennzeichen wählbar. Lokale Erkennung, gratis, ohne Upload.',
    h1: 'PDF in Excel umwandeln',
    resume:
      'VellumPDF erkennt Tabellen in einem PDF-Dokument anhand der Textpositionen auf der Seite — die Zwischenräume, die sich von Zeile zu Zeile wiederholen, ergeben die Spalten — und gibt sie als Excel-Arbeitsmappe (.xlsx) mit einem Blatt pro Seite oder als CSV-Datei mit dem in der Schweiz üblichen Semikolon aus. Beträge in Schweizer Schreibweise wie 1’234.50 werden als Zahlen erkannt; mehrdeutige Werte bleiben Text, statt falsch umgewandelt zu werden. Eine Vorschau zeigt die erkannten Zeilen vor dem Herunterladen, und ein Dokument ohne regelmässiges Raster lässt sich Zeile für Zeile exportieren. Alles wird auf Ihrem Gerät berechnet.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF in PowerPoint umwandeln, kostenlos, ohne Upload — VellumPDF',
    description:
      'Wandeln Sie ein PDF in PowerPoint (.pptx) um: eine originalgetreue Folie pro Seite, Text in den Notizen. Kostenlos, ohne die Datei zu senden.',
    h1: 'PDF in PowerPoint',
    resume:
      'VellumPDF macht aus jeder gewählten Seite eines PDF eine PowerPoint-Folie im Seitenformat, als scharfes Bild: Schriften, Grafiken und Layout bleiben identisch. Der Text ist auf der Folie nicht bearbeitbar, wird aber in die Referentennotizen kopiert, wo er lesbar und durchsuchbar bleibt. Alles wird in Ihrem Browser berechnet, ohne Server.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Word, Excel, PowerPoint kostenlos in PDF — VellumPDF',
    description:
      'Wandeln Sie .docx-, .xlsx- und .pptx-Dateien in PDF mit markierbarem Text um, direkt im Browser. Kostenlos, ohne Konto und ohne Datei-Upload.',
    h1: 'Office in PDF umwandeln',
    resume:
      'VellumPDF wandelt ein Word-Dokument (.docx), eine Excel-Arbeitsmappe (.xlsx) oder eine PowerPoint-Präsentation (.pptx) in ein PDF um, ohne Umweg über einen Server. Die Datei wird so gelesen, wie sie geschrieben ist — Absätze, Überschriften, Fett und Kursiv, Listen, Tabellen, Bilder, Arbeitsblätter, Folien — und als PDF mit echtem Text neu aufgebaut: markierbar, durchsuchbar und schlank, nie eine Bildschirmaufnahme der Seiten. Das Layout wird rekonstruiert und nicht kopiert: Brief, Bericht, Tabelle oder schlichte Präsentation bleiben originalgetreu, aufwendige Gestaltungen verschieben sich. Kopf- und Fusszeilen erscheinen auf jeder Seite, samt Seitenzahlen; Fussnoten werden am Ende gesammelt; was nicht übernommen wird — Diagramme, frei positionierte Formen — steht nach der Umwandlung ausdrücklich in einer Liste. Die alten Formate .doc, .xls und .ppt werden nicht unterstützt: Sie müssen zuerst im aktuellen Format gespeichert werden. Mehrere Dateien lassen sich auf einmal umwandeln und als ZIP-Archiv herunterladen. Auch die OpenDocument-Formate von LibreOffice (.odt, .ods, .odp), Markdown und reiner Text werden angenommen.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'ODT in PDF umwandeln, kostenlos (LibreOffice) — VellumPDF',
    description:
      'Wandeln Sie .odt-, .ods- und .odp-Dateien in PDF mit markierbarem Text um, samt Kopf- und Fusszeilen und Lesezeichen. Kostenlos, ohne Upload.',
    h1: 'ODT in PDF',
    resume:
      'VellumPDF wandelt einen Text (.odt), eine Tabelle (.ods) oder eine Präsentation (.odp) im OpenDocument-Format, dem Format von LibreOffice, OpenOffice und Collabora, in PDF um, ohne Software zu installieren und ohne die Datei hochzuladen. Formatvorlagen, Überschriften, nummerierte Listen, Tabellen, Bilder und Links werden aus dem Dokument gelesen und zu einem PDF mit echtem, markier- und durchsuchbarem Text zusammengesetzt. Kopf- und Fusszeilen samt Seitenzahlen werden übernommen, Fussnoten am Ende gesammelt, Überschriften zu Lesezeichen. Diagramme, Formeln und gezeichnete Formen werden nicht übernommen: Was fehlt, wird nach der Umwandlung aufgelistet.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Markdown in PDF umwandeln, kostenlos — VellumPDF',
    description:
      'Wandeln Sie eine .md-Datei oder eingefügtes Markdown in PDF um: Überschriften als Lesezeichen, Tabellen, Code, Aufgabenlisten, Links. Ohne Upload.',
    h1: 'Markdown in PDF',
    resume:
      'VellumPDF setzt eine Markdown-Datei (.md) oder eingefügten Text im Browser als PDF. Die GitHub-Syntax wird verstanden: Überschriften, Listen und Aufgabenlisten, ausgerichtete Tabellen, Zitate, Codeblöcke in Festbreitenschrift, durchgestrichener Text, anklickbare Links. Sie wählen Papierformat (A4, Letter, A5), Ausrichtung, Ränder, Schrift (Helvetica, Times, Courier), Schriftgrösse und Seitennummerierung; die Überschriften werden zu Lesezeichen des PDF. Über einen Pfad eingebundene Bilder werden übernommen, wenn Sie sie mit der Datei ablegen; Online-Bilder werden nicht geladen.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'ChatGPT- und KI-Text bereinigen, kostenlos — VellumPDF',
    description:
      'Entfernen Sie unsichtbare Zeichen, Markdown-Reste, utm-Tracker und Chatbot-Floskeln aus KI-Text. Jede Korrektur ist umkehrbar. Kostenlos, ohne Upload.',
    h1: 'KI-Text bereinigen',
    resume:
      'VellumPDF bereinigt einen aus ChatGPT, Claude, Gemini oder Copilot kopierten Text direkt im Browser. Es entfernt unsichtbare Zeichen (Leerzeichen ohne Breite, bedingte Trennstriche, Schreibrichtungsmarken), ersetzt falsch gesetzte Sonderleerzeichen sowie kyrillische oder griechische Buchstaben, die in lateinische Wörter geraten sind, und löscht Markdown-Reste (#, **, Aufzählungszeichen), verwaiste Quellenverweise wie 【4:0†source】 oder [1], Tracking-Parameter wie utm_source=chatgpt.com, mitkopierte Quellen-Chips sowie die Begrüssungs- und Schlusssätze des Chatbots. Jede Korrektur wird aufgelistet und lässt sich mit einem Klick rückgängig machen. Wendungen, die bei KI häufig sind, werden als Hinweise markiert, ohne Punktzahl: Ein Prozentsatz «von KI geschrieben» wird nicht angezeigt, weil solche Detektoren zu oft danebenliegen.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'EPUB kostenlos in PDF umwandeln — VellumPDF',
    description:
      'Wandeln Sie ein EPUB-E-Book in ein paginiertes PDF um: Kapitel, Bilder, Inhaltsverzeichnis als Lesezeichen. Kostenlos, ohne Upload.',
    h1: 'EPUB in PDF',
    resume:
      'VellumPDF wandelt ein E-Book im EPUB-Format direkt im Browser in ein paginiertes PDF um. Die Kapitel werden in Lesereihenfolge übernommen, mit Überschriften, Absätzen, Listen, Tabellen, Bildern und Links; das Inhaltsverzeichnis des Buches wird zum anklickbaren Inhaltsverzeichnis des PDF. Sie wählen Format (standardmässig A5 wie ein Taschenbuch, oder A4 und Letter), Ausrichtung, Ränder, Schrift (Times, Helvetica, Courier), Schriftgrösse und Seitennummerierung. Die eigene Gestaltung des Verlags wird nicht übernommen, und ein DRM-geschütztes Buch lässt sich nicht umwandeln. Die Datei verlässt Ihr Gerät nicht.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'RTF kostenlos in PDF umwandeln — VellumPDF',
    description:
      'Wandeln Sie ein RTF-Dokument aus WordPad, TextEdit oder Word in ein PDF mit echtem Text um: Formatierung, Tabellen, Bilder. Kostenlos, ohne Upload.',
    h1: 'RTF in PDF',
    resume:
      'VellumPDF wandelt ein Dokument im RTF-Format (Rich Text Format), dem Format von WordPad, TextEdit und vielen Fachprogrammen, in PDF um, ohne Software zu installieren und ohne die Datei zu versenden. Das Dokument wird so gelesen, wie es geschrieben ist — Schriften, Fett- und Kursivschrift, Unterstreichung, Farben, Ausrichtungen, Einzüge, Listen, einfache Tabellen, Bilder und Links — und als PDF mit echtem Text neu gesetzt, markierbar und durchsuchbar. Das Layout wird neu aufgebaut: Ein Brief oder eine Notiz bleiben originalgetreu, eine aufwendige Gestaltung verschiebt sich. Mehrere Dateien lassen sich auf einmal umwandeln.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Bates-Nummerierung für PDF, kostenlos, online — VellumPDF',
    description:
      'Bringen Sie einen fortlaufenden Bates-Stempel (Präfix + Zähler) auf einem oder mehreren PDF an. Lokale Verarbeitung, kostenlos, ohne Dateiversand.',
    h1: 'Bates-Nummerierung',
    resume:
      'VellumPDF versieht jede Seite eines oder mehrerer PDF mit einer fortlaufenden Bates-Kennung — Präfix, Zähler mit fester Stellenzahl, optionalem Suffix — in der Reihenfolge, in der Sie Ihre Aktenstücke anordnen. Der Zähler läuft dabei ohne Unterbruch von einer Datei zur nächsten weiter, wie es bei der Aktenvorlage in Anwaltskanzleien üblich ist, und eine Vorschau zeigt vor der Bestätigung die erste und letzte Nummer jeder Datei. Die Nummerierung wird direkt in Ihrem Browser berechnet: Ihre teils vertraulichen Unterlagen werden nie an einen Server übermittelt.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'PDF nach Grösse teilen, kostenlos (MB) — VellumPDF',
    description:
      'Teilen Sie ein PDF in mehrere Teile unter einer maximalen Grösse (5, 10, 20, 25 MB) auf, um Anhanggrenzen einzuhalten. Lokale Verarbeitung, ohne Dateiversand.',
    h1: 'PDF nach Grösse teilen',
    resume:
      'VellumPDF teilt ein umfangreiches PDF in mehrere Dateien auf, von denen jede unter der von Ihnen gewählten Höchstgrösse in MB bleibt — standardmässig 10 MB, die gängigste Grenze für einen E-Mail-Anhang. Jeder Teil wird an der tatsächlich exportierten Datei gemessen statt geschätzt und in einem ZIP-Archiv geliefert, zusammen mit Seitenzahl und Grösse jedes Teils. Eine einzelne Seite, die für sich allein bereits zu schwer ist, bildet einen eigenen Teil und wird entsprechend gekennzeichnet. Die Aufteilung wird in Ihrem Browser berechnet, ohne dass das Dokument Ihr Gerät verlässt.',
  },
  {
    path: '/outils/signets',
    title: 'PDF-Lesezeichen kostenlos erstellen, bearbeiten — VellumPDF',
    description:
      'Lesen, benennen und ordnen Sie die Lesezeichen eines PDF oder bauen Sie ein Inhaltsverzeichnis von Grund auf. Kostenlos im Browser, ohne Hochladen.',
    h1: 'Lesezeichen und Inhaltsverzeichnis eines PDF',
    resume:
      'VellumPDF öffnet das Inhaltsverzeichnis eines PDF-Dokuments und macht es bearbeitbar: Jedes Lesezeichen lässt sich umbenennen, auf eine andere Seite richten, eine Ebene tiefer setzen, verschieben oder löschen. Ein Dokument ohne Lesezeichen beginnt mit einer leeren Liste, der Sie eigene Einträge hinzufügen, bis ein anklickbarer Plan entsteht — nützlich bei Berichten, Abschlussarbeiten oder Verträgen von mehreren Dutzend Seiten. Die gespeicherte Datei behält Text, Bilder und Schriften unverändert; nur der Lesezeichenbaum wird neu geschrieben. Lesen und Schreiben geschehen auf Ihrem Gerät, das Dokument wird nie an einen Server übermittelt.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Inhaltsverzeichnis für PDF kostenlos erstellen — VellumPDF',
    description:
      'Erkennt die Titel eines PDF an Schriftgrösse und Nummerierung, schlägt eine bearbeitbare Hierarchie vor, schreibt sie als Lesezeichen und gedruckte Seite. Kostenlos.',
    h1: 'Inhaltsverzeichnis erstellen',
    resume:
      'VellumPDF analysiert die Textebene eines PDF, um seine Titel zu erkennen: Schriftgrösse deutlich über dem Fliesstext, „fette“ Schriftschnitte, Nummerierung („1.“, „1.2“, „Artikel 3“), Position am oberen Seitenrand. Daraus ergibt sich eine zwei- bis dreistufige Hierarchie, die sich vollständig bearbeiten lässt — umbenennen, Ebene ändern, löschen, Eintrag hinzufügen —, bevor sie als klickbare Lesezeichen ins Dokument geschrieben wird. Eine Option fügt zusätzlich am Dokumentanfang eine gedruckte Inhaltsverzeichnisseite ein, die jeden Titel mit seiner Seitenzahl auflistet, versetzt um die Anzahl eingefügter Seiten. Analyse und Schreibvorgang laufen vollständig in Ihrem Browser.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'PDF-Anhänge kostenlos verwalten, lokal — VellumPDF',
    description:
      'In ein PDF eingebettete Anhänge auflisten, extrahieren, hinzufügen oder entfernen (Name, Grösse, Typ, Beschreibung). Vollständig lokal, ohne Hochladen.',
    h1: 'PDF-Anhänge',
    resume:
      'VellumPDF liest den Anhang-Mechanismus eines PDF (denselben, den elektronische Rechnungen oder juristische Aktenbündel für ihre Beilagen nutzen) und listet ihn auf: Name, Grösse, Typ und Beschreibung jeder Datei. Jeder Anhang lässt sich einzeln oder gesammelt als ZIP-Archiv extrahieren; neue Dateien jeden Typs werden per Ablegen hinzugefügt, ein bestehender Anhang wird mit einem Klick entfernt. Nichts wird an einen Server gesendet: Lesen und Schreiben des PDF geschehen auf Ihrem Gerät.',
  },
  {
    path: '/outils/inspecter',
    title: 'PDF vor dem Versand prüfen, kostenlos — VellumPDF',
    description:
      'Mangelhafte Schwärzung, frühere Versionen, Metadaten, Tracking-Links, KI-Spuren, Skripte: ein Bericht vor dem Versand. Nichts verlässt Ihr Gerät.',
    h1: 'Prüfung vor dem Versand',
    resume:
      'Vor dem Versand eines PDF zeigt VellumPDF in einem einzigen Bericht, was das Dokument ohne Wissen seiner Verfasserin oder seines Verfassers preisgibt, ohne etwas zu verändern: Text, der unter einem schwarzen Rechteck noch lesbar ist, frühere Versionen aus inkrementellem Speichern und der Text, den sie enthielten, Metadaten (Verfasser, Programm, Daten), Links mit Trackern (Kampagnenparameter, Klick-IDs, von einem E-Mail-Filter umgeschriebene Links), technische Reste eines KI-Assistenten, JavaScript und automatische Aktionen, unsichtbarer Text oder Text ausserhalb der Seite, Anhänge, Formularfelder, optionale Ebenen, Anmerkungen mit ihren Verfassern, Verschlüsselung. Ein Wert «von einer KI geschrieben» wird nicht berechnet. Jeder Punkt verweist auf das VellumPDF-Werkzeug, das ihn behebt, und der Bericht lässt sich als PDF mit der SHA-256-Prüfsumme der geprüften Datei herunterladen. Die Prüfung läuft vollständig in Ihrem Browser: Das Dokument wird nie hochgeladen.',
  },
  {
    path: '/outils/accessibilite',
    title: 'PDF-Barrierefreiheit kostenlos prüfen, lokal — VellumPDF',
    description:
      'Bericht Punkt für Punkt: Titel, Sprache, echter Text oder Scan, Tags, Alternativtexte, Kontrast, Einschränkungen. Nichts wird verändert oder hochgeladen.',
    h1: 'Barrierefreiheit prüfen',
    resume:
      'VellumPDF liest ein PDF und sagt, was eine blinde Person davon wahrnimmt: Trägt das Dokument einen Titel und verlangt es dessen Anzeige, gibt es seine Sprache an, enthält es echten Text oder nur das Bild eines Scans, ist es für einen Screenreader getaggt, tragen seine Bilder einen Alternativtext, sind seine Überschriften hierarchisiert, haben seine Formularfelder einen Tooltip, erreicht sein Kontrast das von WCAG 2.1 geforderte Verhältnis von 4,5:1, und erlauben seine Einschränkungen die Textentnahme zu Zwecken der Barrierefreiheit. Jeder rote Punkt verweist auf das VellumPDF-Werkzeug, das ihn behebt, sofern es eines gibt; der Bericht endet mit der Liste dessen, was er nicht prüft, und lässt sich als Textdatei herunterladen. Die Analyse läuft vollständig in Ihrem Browser: Das Dokument wird nie an einen Server übermittelt.',
  },
  {
    path: '/outils/inventaire',
    title: 'PDF-Inventar kostenlos erstellen, CSV, Excel — VellumPDF',
    description:
      'Mehrere PDF ablegen, eine Übersichtstabelle erhalten: Seiten, Grösse, Format, Autor, Verschlüsselung, Text, Anhänge. Export als CSV oder Excel. Lokal, kostenlos.',
    h1: 'PDF-Inventar',
    resume:
      'VellumPDF analysiert mehrere PDF auf einmal und erstellt daraus eine Tabelle: Seitenzahl, Grösse, Seitenformat, Titel, Autor, Erstellungsdatum, Vorhandensein einer Verschlüsselung, Vorhandensein einer Textebene und Anzahl der Anhänge. Die Tabelle lässt sich als CSV oder Excel-Arbeitsmappe exportieren — praktisch, um einen Stapel erhaltener oder archivierter Dokumente einzuordnen. Jede Datei wird direkt von Ihrem Browser gelesen, ohne Übertragung an einen Server.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'PDF kostenlos in Graustufen umwandeln — VellumPDF',
    description:
      'Wandeln Sie ein farbiges PDF in Graustufen um und drucken Sie günstiger: Auflösung nach Wahl, Vorschau vorher/nachher. Lokal, ohne Dateiversand.',
    h1: 'PDF in Graustufen umwandeln',
    resume:
      'VellumPDF nimmt einem PDF-Dokument die Farbe, indem es die wahrgenommene Helligkeit jedes Bildpunkts berechnet — das Verfahren, das die ursprünglichen Kontraste erhält, sodass ein grünes Logo und ein blauer Hintergrund nicht im selben Grauton landen. Drei Auflösungen stehen zur Wahl, von 150 dpi für die Bildschirmlektüre bis 300 dpi für den professionellen Druck, mit einer Vorschau vorher/nachher der ersten Seite. Das erzeugte Dokument besteht aus Bildern: Sein Text lässt sich nicht mehr markieren, und erst eine Texterkennung macht ihn wieder durchsuchbar. Die Umwandlung berechnet Ihr Browser, ohne die Datei an einen Server zu senden.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Wasserzeichen aus PDF kostenlos entfernen — VellumPDF',
    description:
      'Erkennen Sie überlagerte Wasserzeichen in einem PDF — Stempel, „ENTWURF“-Vermerke, wiederholte Blöcke — und entfernen Sie sie ohne Upload. Kostenlos und lokal.',
    h1: 'Wasserzeichen aus einem PDF entfernen',
    resume:
      'VellumPDF erkennt Wasserzeichen, die einem PDF-Dokument überlagert wurden — Stempel-Anmerkungen, markierte Artefakte, Ebenen mit Namen wie „Entwurf“ oder „Wasserzeichen“, Zeichenblöcke, die sich auf nahezu jeder Seite identisch wiederholen — und schneidet sie aus dem Inhaltsstrom heraus, ohne den Rest des Dokuments zu rastern oder neu zu komprimieren. Jedes erkannte Element wird mit seinem Text und den betroffenen Seiten aufgeführt: Sie haken an, was verschwinden soll, und eine Vorher-nachher-Vorschau bestätigt das Ergebnis vor dem Download. Die Grenze wird offen genannt statt verschwiegen: ein Wasserzeichen, das mit dem Seitenbild verschmolzen ist — wie bei jedem eingescannten Dokument —, ist kein trennbares Element mehr und wird von diesem Werkzeug nicht entfernt. Analyse und Entfernung berechnet Ihr Browser, ohne Übertragung an einen Server, und das Werkzeug richtet sich an Dokumente, an denen Sie die Rechte halten.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'PDF kostenlos mit Zertifikat signieren — VellumPDF',
    description:
      'Signieren Sie ein PDF mit Ihrem eigenen Zertifikat (.p12/.pfx): PAdES-Signatur, kostenlos und vollständig in Ihrem Browser berechnet.',
    h1: 'Mit Zertifikat signieren',
    resume:
      'Dieses Werkzeug signiert ein PDF mit dem Zertifikat, das Sie selbst bereitstellen — eine passwortgeschützte .p12- oder .pfx-Datei —, vollständig in Ihrem Browser mit WebCrypto verarbeitet; der private Schlüssel und das Passwort verlassen die Seite nie und werden nach dem Signieren aus dem Speicher gelöscht. Das Ergebnis ist eine echte kryptografische PAdES-B-B-Signatur, ein losgelöstes CMS/SignedData in SHA-256, das ins PDF eingebettet wird, mit optionaler sichtbarer Darstellung auf der gewählten Seite (Name, Datum, Grund, Ort). Ein Zeitstempel nach RFC 3161 (PAdES-B-T) steht optional zur Verfügung, standardmässig deaktiviert: Dabei reist nur ein 32-Byte-Hash der Signatur zu einer Zeitstempelstelle, weitergeleitet über vellumpdf.ch — nie das Dokument selbst. Mit Ihrem eigenen Zertifikat entsteht eine fortgeschrittene elektronische Signatur, keine qualifizierte Signatur nach dem Schweizer ZertES oder der EU-Verordnung eIDAS: Eine qualifizierte Signatur setzt ein qualifiziertes Zertifikat auf einem sicheren Gerät voraus — Chipkarte, HSM oder ein qualifizierter Vertrauensdiensteanbieter wie Swisscom, SwissSign oder QuoVadis —, was ein Browser aus einer .p12-Datei nicht erzeugen kann. Das Werkzeug eignet sich für interne Dokumente, Korrespondenz oder Verträge ohne besondere Formvorschrift, nicht für Rechtsgeschäfte, die nach Schweizer Recht die Schriftform verlangen.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'PDF-Signatur kostenlos prüfen — VellumPDF',
    description:
      'Liest jede Signatur eines PDF: Unterzeichner, Daten, Algorithmus, Unversehrtheit des signierten Inhalts — ohne Prüfung der Zertifikatskette. Lokal, kostenlos.',
    h1: 'Signatur prüfen',
    resume:
      'VellumPDF findet jedes Signaturfeld eines PDF und zeigt für jede Signatur: Name und Organisation des Unterzeichners aus dem Zertifikat, die ausstellende Stelle, den Gültigkeitszeitraum des Zertifikats, den im Dokument vermerkten Signaturzeitpunkt sowie, falls vorhanden, den Zeitstempel nach RFC 3161 mit dem Namen der Zeitstempelstelle, dazu den verwendeten Hash-Algorithmus. Das Werkzeug prüft, ob die kryptografische Signatur zum signierten Byte-Bereich passt — also ob das Dokument für diese Signatur unverändert geblieben ist — und meldet, wenn nach diesem Bereich weitere Bytes angefügt wurden; das gilt als nach der Signatur geändert durch eine inkrementelle Aktualisierung, nie als Fälschung. Das Signaturprofil wird benannt: PAdES oder das ältere PKCS#7-Format. Ehrliche Grenze: Ein Browser besitzt keinen Vertrauensspeicher, die Zertifikatskette kann daher nicht gegen eine Liste anerkannter Stellen geprüft werden — das Werkzeug zeigt dann an, dass die Kette nicht geprüft werden konnte, nie, dass sie ungültig ist. Die gesamte Berechnung findet auf Ihrem Gerät statt, ohne dass das Dokument gesendet wird.',
  },
]

const pagesSeoDeDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Impressum von VellumPDF — Betreiber, Hosting, Recht',
    description:
      'Wer VellumPDF betreibt, wo die Website gehostet wird, was mit Ihren Dokumenten geschieht und welches Recht gilt. Betreiber mit Sitz in Carouge, Kanton Genf.',
    h1: 'Impressum',
    resume:
      'VellumPDF wird von DOGBE MULTISYSTEM betrieben, einer Einzelunternehmung mit Sitz in Carouge im Kanton Genf. Diese Seite nennt die vollständige Identität des Betreibers, seine Postadresse, seine Kontaktadresse, den Hoster der Website und das anwendbare Recht. Mit VellumPDF bearbeitete Dokumente werden weder übermittelt noch gespeichert: gehostet werden ausschliesslich die Dateien der Website selbst.',
  },
  {
    path: '/conditions',
    title: 'AGB von VellumPDF — Cabinet-Lizenz, Schweizer Recht',
    description:
      'Was die Jahreslizenz VellumPDF Cabinet umfasst, wie sie sich verlängert und kündigen lässt, wofür der Anbieter haftet. Schweizer Recht, Gerichtsstand Genf.',
    h1: 'Allgemeine Geschäftsbedingungen',
    resume:
      'Die AGB von vellumpdf.ch regeln die kostenlose Nutzung der PDF-Werkzeuge und die Jahreslizenz VellumPDF Cabinet: Inhalt der Lizenz, Preise in Schweizer Franken mit Zahlung über Stripe, jährliche Verlängerung mit jederzeit möglicher, kostenloser Kündigung vor dem Stichtag, elektronische Lieferung, Haftungsbeschränkung auf den Lizenzbetrag und Gerichtsstand Genf. Anbieter ist DOGBE MULTISYSTEM, ein Einzelunternehmen mit Sitz in Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — Kostenlose PDF-Werkzeuge, 100 % privat',
    description:
      'Kostenlose, unbegrenzte PDF-Werkzeuge direkt im Browser: PDF zusammenfügen, schwärzen, signieren, OCR, Text ändern. Ihre Dokumente verlassen nie Ihr Gerät.',
    h1: 'Kostenlose PDF-Werkzeuge',
    resume:
      'VellumPDF ist eine Suite mit PDF-Werkzeugen, die vollständig im Browser der Nutzerin oder des Nutzers laufen. Zusammenfügen, Teilen, Konvertieren, Texterkennung, Schwärzen, Signieren, Verschlüsseln und das Ändern von bestehendem Text werden lokal ausgeführt: Keine Datei wird an einen Server übermittelt, gespeichert oder eingesehen. Die Werkzeuge sind kostenlos, ohne Grössenlimite und ohne Konto.',
  },
  {
    path: '/outils',
    title: 'Kostenlose PDF-Werkzeuge, 100 % lokal — VellumPDF',
    description:
      'PDF bearbeiten, organisieren, konvertieren, schützen und optimieren — jedes Werkzeug läuft im Browser: kein Upload, keine Wartezeit, kein Konto.',
    h1: 'Alle Werkzeuge, kein Kompromiss.',
    resume:
      'Die Suite deckt das Organisieren von Seiten, die Konvertierung, die Bearbeitung, den Schutz und die Optimierung von PDF-Dokumenten ab. Jedes Werkzeug läuft lokal im Browser, ohne Upload und ohne Registrierung.',
  },
  {
    path: '/tarifs',
    title: 'Preise — kostenlos für alle, Lizenz für Kanzleien — VellumPDF',
    description:
      'Alle Werkzeuge sind kostenlos und unbegrenzt. Die Lizenz VellumPDF Cabinet ergänzt einen schriftlichen Nachweis der lokalen Verarbeitung und schriftlichen Support.',
    h1: 'Für Sie kostenlos. Kostenpflichtig für alle, die es nachweisen müssen.',
    resume:
      'Alle Werkzeuge von VellumPDF sind kostenlos, ohne Kontingent und ohne Konto, weil die Verarbeitung auf dem Gerät der Nutzerin oder des Nutzers stattfindet und keine Serverkosten verursacht. Das kostenpflichtige Angebot richtet sich an Organisationen mit Berufsgeheimnis und liefert einen schriftlichen Nachweis der lokalen Verarbeitung für das Bearbeitungsverzeichnis nach revDSG oder DSGVO, eine im internen Netzwerk installierbare Version, das Erscheinungsbild der Kundschaft sowie schriftlichen Support.',
  },
  {
    path: '/confidentialite',
    title: 'Datenschutz: Warum Ihre Dateien nie versendet werden — VellumPDF',
    description:
      'VellumPDF verarbeitet PDFs direkt in Ihrem Browser. Kein Upload, kein Server, keine Aufbewahrung. In zehn Sekunden im Netzwerktab überprüfbar.',
    h1: 'Ihre Dokumente gehen uns nichts an.',
    resume:
      'Die Werkzeuge von VellumPDF sind in JavaScript und WebAssembly geschrieben und werden vom Browser der Nutzerin oder des Nutzers ausgeführt. Das Programm reist zur Nutzerin, nie das Dokument zu uns: Die Datei bleibt auf dem eigenen Gerät. Diese Architektur schliesst jede Datenübertragung an Dritte aus und lässt sich im Netzwerktab der Entwicklertools während einer Bearbeitung nachprüfen.',
  },
  {
    path: '/attestation',
    title: 'Bearbeitungsnachweis für Ihr revDSG-/DSGVO-Verzeichnis — VellumPDF',
    description:
      'Erstellen Sie kostenlos einen Nachweis der lokalen PDF-Verarbeitung für Ihr Bearbeitungsverzeichnis. In Ihrem Browser erzeugt, in wenigen Sekunden.',
    h1: 'Ein Verzeichnis verlangt eine Antwort.',
    resume:
      'Diese Seite erzeugt einen Bearbeitungsnachweis, der die Nutzung von VellumPDF beschreibt: lokal ausgeführte Vorgänge, keine Empfängerin, keine Übermittlung ins Ausland, keine Aufbewahrung. Das Dokument wird im Browser erstellt und kann dem Verzeichnis der Bearbeitungstätigkeiten nach revDSG oder dem Verzeichnis von Verarbeitungstätigkeiten nach DSGVO beigelegt werden. Es beschreibt die Funktionsweise des Werkzeugs und stellt weder eine Rechtsberatung noch eine Zertifizierung dar.',
  },
  {
    path: '/faq',
    title: 'Häufig gestellte Fragen — VellumPDF',
    description:
      'Werden Ihre Dateien an einen Server gesendet? Ist es wirklich kostenlos? Ist das Schwärzen endgültig? Die Antworten, ohne Umschweife.',
    h1: 'Alles, was Sie sich fragen.',
    resume:
      'Antworten auf die häufigsten Fragen zur lokalen Verarbeitung, zur Kostenlosigkeit, zu Grössenlimiten, zur Offline-Nutzung, zum endgültigen Schwärzen und zur Texterkennung ohne Drittanbieter-Dienst.',
  },
  {
    path: '/metiers/avocats',
    title: 'PDF-Werkzeuge für Anwaltskanzleien und Notariate — VellumPDF',
    description:
      'Ein Aktenstück schwärzen, Vertragsversionen vergleichen, eine Urkunde signieren — kein Dokument verlässt die Kanzlei. Vereinbar mit dem Berufsgeheimnis.',
    h1: 'Das Berufsgeheimnis lässt sich nicht auslagern.',
    resume:
      'Kanzleien, die eine gewöhnliche Online-PDF-Suite nutzen, vertrauen die Akten ihrer Klientschaft einem externen Anbieter an — das ist eine Bearbeitung, die im Verzeichnis zu dokumentieren ist. VellumPDF führt das Schwärzen, das Zusammenfügen von Beilagenverzeichnissen, den Versionsvergleich und die Signatur direkt auf dem Arbeitsplatz aus und macht diese Bearbeitung durch Dritte überflüssig. VellumPDF ersetzt weder eine Rechtsberatung noch das Bearbeitungsverzeichnis der Kanzlei.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'PDF-Werkzeuge für Treuhand- und Buchhaltungsbüros — VellumPDF',
    description:
      'Fünfzig Rechnungen auf einmal verarbeiten, Text aus gescannten Belegen erkennen, archivieren — ohne dass die Finanzdaten Ihrer Kundschaft das Büro verlassen.',
    h1: 'Die Konten Ihrer Kundschaft bleiben bei Ihnen.',
    resume:
      'Treuhandbüros verarbeiten grosse Mengen an namentlichen und finanziellen Unterlagen. VellumPDF ermöglicht Stapelverarbeitung, Texterkennung, Komprimierung und das Extrahieren von Seiten direkt auf dem Arbeitsplatz, ohne Upload zu einem Anbieter. VellumPDF bietet weder Rechtsberatung noch eine Zertifizierung.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'PDF-Werkzeuge für Personalwesen und Lohnbuchhaltung — VellumPDF',
    description:
      'Lohnabrechnungen, Arbeitszeugnisse, Bewerbungsdossiers: schwärzen, korrigieren und schützen, ohne diese Personendaten an einen Online-Dienst zu senden.',
    h1: 'Das diskreteste Personaldossier ist jenes, das nirgendwohin geht.',
    resume:
      'Personalabteilungen bearbeiten besonders schützenswerte Personendaten. VellumPDF ermöglicht das Schwärzen eines Dossiers, das Korrigieren eines Arbeitszeugnisses, das Aufteilen eines Stapels Lohnabrechnungen und das Schützen eines Versands — alles auf dem Arbeitsplatz, ohne Übermittlung an einen externen Anbieter.',
  },
  {
    path: '/metiers/sante',
    title: 'PDF-Werkzeuge für Arztpraxen und Versicherungen — VellumPDF',
    description:
      'Einen Bericht vor dem Versand schwärzen, einen Scan durchsuchbar machen, ein Dossier zusammenstellen — ohne dass Gesundheitsdaten die Praxis verlassen.',
    h1: 'Das Arztgeheimnis endet nicht an der Praxistür.',
    resume:
      'Gesundheitsdaten gehören zu den besonders schützenswerten Personendaten. VellumPDF führt das Schwärzen, die Texterkennung, das Zusammenfügen und das Schützen von Dokumenten direkt auf dem Gerät der Praxis aus, ohne Übermittlung an einen Drittdienst. VellumPDF bietet weder medizinischen Rat noch eine Zertifizierung.',
  },
  {
    path: '/etude',
    title: 'Wohin gehen Ihre PDF? Netzwerkmessung von Online-Tools — VellumPDF',
    description:
      'Dasselbe PDF bei iLovePDF, PDF2Go und PDF24 hochgeladen, Netzwerkverkehr aufgezeichnet. Ergebnis: Die Datei geht schon beim Ablegen an deutsche Server.',
    h1: 'Wohin gehen Ihre PDF?',
    resume:
      'Netzwerkmessung vom 29. August 2026 aus der Schweiz. Dasselbe synthetische Test-PDF wurde im Komprimierungswerkzeug mehrerer Online-PDF-Dienste abgelegt, in einem Browser, der jede ausgehende Anfrage protokolliert. Ergebnisse: iLovePDF überträgt die Datei schon beim Ablegen an api110.ilovepdf.com (OVH, Deutschland), vor jedem Klick; PDF2Go an www12.pdf2go.com (Hetzner, Nürnberg), mit gleichzeitiger Anfrage an Microsoft Clarity; PDF24 an filetools14.pdf24.org (Hetzner, Nürnberg), trotz eingeblendetem Hinweis « Secure ». Smallpdf konnte mit dieser Methode nicht gemessen werden und wird nicht bewertet. VellumPDF sendet im selben Test keine einzige Netzwerkanfrage: Die Verarbeitung läuft auf dem Gerät. Das angekündigte Löschen erfolgt nach der Übertragung, nicht an ihrer Stelle.',
  },
  {
    path: '/alternatives',
    title: 'Alternative zu iLovePDF, Smallpdf und Adobe, ohne Upload — VellumPDF',
    description:
      'Zusammenfügen, komprimieren, umwandeln, signieren wie gewohnt — aber Ihre Dateien verlassen Ihr Gerät nie. Ehrlicher Vergleich mit den Online-PDF-Diensten.',
    h1: 'Die gleichen Werkzeuge. Ein anderer Weg für Ihre Dateien.',
    resume:
      'Diese Seite vergleicht VellumPDF mit den Online-PDF-Diensten iLovePDF, Smallpdf, Adobe Acrobat online und PDF24. Der Unterschied ist nicht die Qualität, sondern die Architektur: Diese Dienste laden die Datei auf ihre Server hoch und löschen sie nach einer Frist, während VellumPDF die Verarbeitung im Browser auf dem Gerät ausführt, ohne Übertragung. Die Folgen: kein Konto, keine Limite, kein Wasserzeichen, Offline-Betrieb — überprüfbar, indem man schlicht die Verbindung trennt.',
  },
  {
    path: '/alternatives/ilovepdf',
    title: 'Alternative zu iLovePDF, ohne Hochladen — VellumPDF',
    description:
      'Zusammenfügen, komprimieren, in Word umwandeln, OCR, signieren: die Handgriffe von iLovePDF, aber im Browser. Kostenlos, ohne Konto, ohne Grössenlimite.',
    h1: 'Alternative zu iLovePDF, ohne Ihre Dateien hochzuladen',
    resume:
      'Ausführlicher Vergleich zwischen VellumPDF und iLovePDF, Quellen abgerufen am 6. Oktober 2026. iLovePDF verarbeitet die Dateien auf seinen Servern und löscht sie innert zwei Stunden; die Gratisversion begrenzt die Grösse je nach Werkzeug (15 MB für PDF in Word und OCR, 100 MB für Zusammenfügen, 200 MB für Komprimieren). VellumPDF erledigt dieselben Handgriffe im Browser, ohne Übertragung, ohne Konto und ohne Limite der Website.',
  },
  {
    path: '/alternatives/smallpdf',
    title: 'Alternative zu Smallpdf, ohne Limite von 2 Aufgaben — VellumPDF',
    description:
      'Die Gratisversion von Smallpdf erlaubt zwei Aufgaben pro Tag. VellumPDF, ebenfalls aus der Schweiz, ist unbegrenzt und verarbeitet Ihre PDF im Browser.',
    h1: 'Alternative zu Smallpdf: kostenlos, ohne Limite von zwei Aufgaben pro Tag',
    resume:
      'Ausführlicher Vergleich zwischen VellumPDF und Smallpdf, Quellen abgerufen am 6. Oktober 2026. Die Smallpdf AG (Zürich) verarbeitet Dateien auf Hetzner-Servern in der Europäischen Union, löscht sie nach einer Stunde und begrenzt die Gratisversion auf zwei Aufgaben pro Tag; OCR und Stapelverarbeitung sind dem Pro-Abo vorbehalten. VellumPDF ist kostenlos, unbegrenzt, verarbeitet alles im Browser und funktioniert offline.',
  },
  {
    path: '/alternatives/pdf24',
    title: 'Alternative zu PDF24: lokal auf Mac und Telefon — VellumPDF',
    description:
      'Die Online-Werkzeuge von PDF24 verarbeiten Dateien auf Servern; der lokale Creator läuft nur unter Windows. VellumPDF arbeitet überall lokal, ohne Installation.',
    h1: 'Alternative zu PDF24: lokale Verarbeitung auch auf Mac, Linux und Telefon',
    resume:
      'Ausführlicher Vergleich zwischen VellumPDF und PDF24, Quellen abgerufen am 6. Oktober 2026. Die Online-Werkzeuge von PDF24 verarbeiten die Dateien auf Servern in der Europäischen Union und löschen sie innert einer Stunde; nur PDF24 Creator für Windows arbeitet lokal. VellumPDF verarbeitet die Dateien im Browser unter Windows, macOS, Linux, Android und iPhone, kostenlos und ohne Installation.',
  },
  {
    path: '/alternatives/adobe-acrobat',
    title: 'Kostenlose Alternative zu Adobe Acrobat online — VellumPDF',
    description:
      'Ohne Adobe-Konto nur ein Gratisvorgang pro Werkzeug. VellumPDF wandelt in Word um, komprimiert, fügt zusammen und signiert ohne Konto und ohne Limite.',
    h1: 'Kostenlose Alternative zu Adobe Acrobat online, ohne Konto',
    resume:
      'Ausführlicher Vergleich zwischen VellumPDF und den Online-Werkzeugen von Adobe Acrobat, Quellen abgerufen am 6. Oktober 2026. Ohne Anmeldung erlauben die meisten Online-Werkzeuge von Acrobat einen einzigen Gratisvorgang; mit einem Gratiskonto einen Vorgang alle dreissig Tage bei den Premium-Werkzeugen. VellumPDF erledigt die gängigen Handgriffe kostenlos, ohne Konto und ohne Limite im Browser, einschliesslich Signatur mit Zertifikat.',
  },
  {
    path: '/alternatives/pdf-de',
    title: 'VellumPDF oder PDF.de: welches Schweizer PDF-Werkzeug ohne Upload?',
    description:
      'PDF.de verarbeitet die meisten Werkzeuge im Browser, OCR, Office-Umwandlung und KI laufen aber über einen Server. VellumPDF behält auch diese auf dem Gerät.',
    h1: 'VellumPDF oder PDF.de: zwei Schweizer PDF-Werkzeuge, und was noch auf einen Server geht',
    resume:
      'Ausführlicher Vergleich zwischen VellumPDF und PDF.de (Gull AG, Zug), Quellen abgerufen am 12. Oktober 2026. PDF.de verarbeitet die meisten Werkzeuge im Browser; laut Datenschutzerklärung übertragen Office-Umwandlung, HTML in PDF und OCR die Datei an seinen Server bei Hetzner in Deutschland, und die KI-Funktionen übermitteln den Text an OpenAI in den USA. VellumPDF führt auch diese Handgriffe im Browser aus — Office-Umwandlung, PDF in Word, OCR, lokaler Assistent — ohne Konto und ohne Übertragung des Dokuments.',
  },
  {
    path: '/bourse',
    title: 'Stipendiendossier als PDF: schwärzen, zusammenführen, einreichen — VellumPDF',
    description:
      'Ein Kontoauszug verrät mehr als den verlangten Saldo. Schwärzen, was nicht gefordert ist, alle Unterlagen in einem PDF zusammenführen, die Frist halten. Kostenlos.',
    h1: 'Für ein Stipendium zeigt man zuerst das eigene Bankkonto.',
    resume:
      'Stipendium, Wohnbeihilfe, kantonale Unterstützung: Das Formular verlangt nur einen Saldo oder eine Zeile, fordert zum Nachweis aber einen vollständigen Kontoauszug, den Steuerausweis der Eltern, manchmal ein Scheidungsurteil. Die Unterlagen stammen von mehreren Personen, in mehreren Formaten, unter einer kantonalen Frist, die sich nicht verlängert. Diese drei Fälle lösen sich im Browser, ohne Konto und ohne Limite — und nichts davon verlässt Ihr Gerät.',
  },
  {
    path: '/memoire',
    title: 'Abschlussarbeit als PDF/A abgeben: zusammenführen, nummerieren — VellumPDF',
    description:
      'Hauptteil, Anhänge, Erklärung: eine Datei, durchgehende Seitenzahlen, stimmiges Inhaltsverzeichnis und das PDF/A, das die Bibliothek verlangt. Kostenlos, ohne Konto.',
    h1: 'Die Abgabe ist morgen früh fällig, als ein einziges PDF/A.',
    resume:
      'Der Fliesstext, der Anhang, die unterschriebene Eigenständigkeitserklärung und die eingescannte Praktikumsbestätigung: vier Teile, die zu unterschiedlichen Zeitpunkten entstanden sind und vor dem Versand in einer einzigen Datei zusammengeführt werden müssen. Sekretariat oder Bibliothek verlangen oft ein PDF/A für die Archivierung, eine durchgehende Paginierung und ein Inhaltsverzeichnis, das mit den tatsächlichen Seiten übereinstimmt — drei Anforderungen, die eine Textverarbeitung allein nicht erfüllt. Alles läuft hier im Browser, ohne Konto und ohne Versand an einen Server.',
  },
  {
    path: '/logement',
    title: 'Wohnungsdossier als PDF: eine Datei, jederzeit wieder versendbar — VellumPDF',
    description:
      'Schief fotografierter Ausweis, zehn Verwaltungen, eine Grössenbeschränkung pro Mail. Geraderichten, zusammenführen, Nicht-Verlangtes schwärzen. Kostenlos.',
    h1: 'Ein Mietdossier wird einmal vorbereitet, aber zehnmal verschickt.',
    resume:
      'In der Schweiz geht dasselbe Mietdossier innert weniger Tage an mehrere Verwaltungen: Ausweis, Lohnabrechnungen, Betreibungsregisterauszug, manchmal eine Arbeitgeberbestätigung. Diese Unterlagen sind heikel, müssen in ein einziges PDF unter einer bestimmten Grösse passen und werden einmal vorbereitet statt bei jedem Versand neu zusammengestellt. Drei konkrete Momente, gelöst im Browser — Ihre Unterlagen verlassen Ihr Gerät nicht.',
  },
  {
    path: '/candidature',
    title: 'Bewerbungsdossier als PDF: zu gross, abgelehnt, zusammenzuführen — VellumPDF',
    description:
      'Das Portal lehnt Ihr Dossier ab? Komprimieren, unter die Grenze teilen, alle Unterlagen in einem PDF vereinen und Nicht-Verlangtes schwärzen. Kostenlos, ohne Konto.',
    h1: 'Das Portal weist Ihr Dossier um 23.40 Uhr ab.',
    resume:
      'Bewerbung, Stipendium, Zulassung, Praktikums- oder Wohnungsgesuch: Drei Ablehnungen kehren auf Einreichungsplattformen immer wieder — die Datei ist zu gross, es wird nur ein einziges PDF akzeptiert, obwohl die Unterlagen zahlreich sind, oder nicht verlangte Angaben sollen geschwärzt werden. VellumPDF löst alle drei im Browser, ohne Konto und ohne Limite: Komprimieren, Teilen unter eine gemessene statt geschätzte Grenze, Zusammenführen in der verlangten Reihenfolge, Seitennummerierung, Schwärzen, das den Text wirklich aus der erzeugten Datei entfernt, und Umwandlung in PDF/A, wenn die Einreichung es fordert. Die Belege verlassen das Gerät nicht.',
  },
  {
    path: '/etudiants',
    title: 'Kostenlose PDF-Werkzeuge für Studierende, ohne Konto — VellumPDF',
    description:
      'Zu schwere Abgabe komprimieren, Arbeit und Anhänge zusammenfügen, gescanntes Skript durchsuchbar machen. Kostenlos, ohne Anmeldung — Ihre Dateien bleiben bei Ihnen.',
    h1: 'Die Abgabe um Mitternacht sollte nicht von einem Server abhängen.',
    resume:
      'VellumPDF vereint kostenlose PDF-Werkzeuge, ohne Konto, ohne Tageslimite und ohne Wasserzeichen, gedacht für die realen Situationen im Studium: eine Abgabe, die eine zu schwere Datei ablehnt, Anhänge, die am Vorabend zusammenmüssen, ein eingescanntes Skript, in dem die Suche nicht funktioniert. Die Bearbeitung läuft im Browser, was das Fehlen jeder Limite erklärt: Es gibt keinen Server zu finanzieren. Abschlussarbeit, Vorlesungsnotizen und Praktikumsvertrag bleiben auf dem Gerät der Studierenden.',
  },
  {
    path: '/ecoles',
    title: 'PDF-Werkzeuge für Schulen und Lehrpersonen, ohne Upload — VellumPDF',
    description:
      'Eine Arbeit anonymisieren, zwei Seiten pro Blatt drucken, ein Schülerdossier zusammenstellen. Nichts zu installieren, keine Schülerdaten verlassen das Gerät.',
    h1: 'Die Arbeiten Ihrer Schülerinnen und Schüler müssen die Schule nicht verlassen.',
    resume:
      'VellumPDF stellt einer Schule PDF-Werkzeuge zur Verfügung, ohne dass etwas auf den Geräten installiert werden muss: Ein aktueller Browser genügt, auch auf gesperrten Maschinen. Schülerdokumente — Zeugnisse, Arztzeugnisse, Anmeldedossiers, Beurteilungen — werden lokal bearbeitet, was die Übermittlung an einen Anbieter und damit den Auftragsbearbeiter im Bearbeitungsverzeichnis erübrigt. Die Werkzeuge sind kostenlos und ohne Limite; die Cabinet-Lizenz ergänzt eine schriftliche Bestätigung und eine Installation im internen Netz.',
  },
  ...outilsSeoDeDraft,
  {
    path: '/rectangle-noir',
    title: 'Was Ihr PDF verbirgt: Das schwarze Rechteck verbirgt nichts — VellumPDF',
    description:
      'Legen Sie ein geschwärztes PDF ab: VellumPDF zeigt im Browser den Text, der darunter noch lesbar ist. Kostenlos, ohne Konto, ohne Upload.',
    h1: 'Das schwarze Rechteck verbirgt nichts.',
    resume:
      'Ein schwarzes Rechteck über einem Namen, einer Note oder einem Betrag entfernt den Text nicht aus der Datei: Es ist eine Zeichnung darüber, die nach dem Text ausgeführt wird, während dieser darunter markierbar und kopierbar bleibt. Diese Seite führt es an Ihrem eigenen Dokument vor: Sie erfasst die dunklen Zonen, prüft am gerenderten Bild, ob sie wirklich undurchsichtig sind, und zeigt dann den Text, der sich darunter verbirgt. Die Analyse rechnet der Browser, ohne Upload, und das Ergebnis führt zum Schwärzen, das die Textebene tatsächlich entfernt.',
  },
]

const outilsSeoItDraft: PageSeoDraft[] = [
  {
    path: '/outils/lire',
    title: 'Aprire un PDF online gratis, senza upload — VellumPDF',
    description:
      'Lettore PDF gratuito che apre i Suoi documenti nel browser: zoom, rotazione, ricerca, stampa, password. Nessun file viene inviato a un server.',
    h1: 'Leggere un PDF',
    resume:
      'VellumPDF apre un documento PDF direttamente nel browser, senza software da installare né account da creare: pagine visualizzate una a una, miniature per la navigazione, zoom, adattamento alla larghezza o alla pagina intera, rotazione della visualizzazione e ricerca del testo in tutto il documento. I file protetti da password si aprono inserendo quest’ultima, e il documento originale può essere stampato o scaricato tale e quale. L’apertura e la visualizzazione sono calcolate dal Suo dispositivo: il file non viene caricato, conservato né consultato da un server.',
  },
  {
    path: '/outils/formulaire',
    title: 'Compilare un modulo PDF gratis, senza upload — VellumPDF',
    description:
      'Completi i campi di un modulo PDF nel Suo browser, poi blocchi le risposte. I Suoi dati personali non lasciano mai il Suo dispositivo.',
    h1: 'Compilare un modulo PDF',
    resume:
      'VellumPDF apre i campi di un modulo PDF — testo, caselle di controllo, pulsanti di scelta, elenchi a discesa — e Le permette di compilarli direttamente nel browser. Un’opzione blocca poi le risposte, affinché il documento inviato non possa più essere modificato. Moduli amministrativi, contratti, questionari del personale: le informazioni inserite restano sul Suo dispositivo, nessun server le vede passare.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Modificare il testo di un PDF gratis, senza invio — VellumPDF',
    description:
      'Corregga il testo già scritto in un PDF: clicchi su un passaggio e lo riscriva. Il testo precedente viene realmente eliminato dal file. Gratuito, nel Suo browser.',
    h1: 'Modificare il testo di un PDF',
    resume:
      'VellumPDF permette di correggere il testo esistente di un documento PDF senza installare alcun software. Ogni passaggio individuato diventa modificabile: Lei ci clicca sopra, lo riscrive, e il testo originale viene eliminato dal file prodotto invece di essere semplicemente coperto. Il trattamento avviene interamente nel Suo browser: il documento non viene mai trasmesso a un server.',
  },
  {
    path: '/outils/caviarder',
    title: 'Oscurare un PDF gratis, in modo definitivo — VellumPDF',
    description:
      'Nasconda un passaggio confidenziale di un PDF: il testo viene distrutto dal file, non coperto da un rettangolo nero. Trattamento locale, gratuito e illimitato.',
    h1: 'Oscurare un PDF',
    resume:
      'L’oscuramento di VellumPDF elimina realmente il contenuto nascosto dal file prodotto, a differenza di un rettangolo nero disegnato sopra, il cui testo resta copiabile. Dopo il trattamento, il passaggio oscurato non è più estraibile, cosa che può verificare con un copia-incolla. Tutto si svolge sul Suo dispositivo.',
  },
  {
    path: '/outils/ocr',
    title: 'OCR gratis per PDF, senza caricare nulla — VellumPDF',
    description:
      'Riconosca il testo di una scansione e ottenga un PDF ricercabile. Il motore di riconoscimento funziona nel Suo browser: nessun servizio terzo, nessun invio.',
    h1: 'Riconoscimento del testo (OCR)',
    resume:
      'VellumPDF trasforma un documento scansionato in testo riutilizzabile e produce un PDF ricercabile che conserva l’impaginazione. Il motore di riconoscimento ottico viene eseguito nel browser e conosce più di cento lingue, greco, cirillico, arabo e cinese compresi. Le lingue del sito sono servite dal nostro stesso dominio, le altre scaricano il loro modello una volta dall’archivio pubblico del progetto Tesseract: nessun servizio di intelligenza artificiale viene chiamato e il documento non lascia il Suo dispositivo.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Sbloccare un PDF gratis, senza invio online — VellumPDF',
    description:
      'Rimuova la password e le restrizioni da un PDF a cui ha legittimamente accesso. Trattamento locale, senza caricamento.',
    h1: 'Sbloccare un PDF',
    resume:
      'Questo strumento rimuove la cifratura e le restrizioni di un documento PDF di cui conosce la password o di cui è l’avente diritto. L’operazione si svolge nel Suo browser, senza che il file venga trasmesso a un server.',
  },
  {
    path: '/outils/fusionner',
    title: 'Unire PDF gratis, senza caricare nulla — VellumPDF',
    description:
      'Unisca PDF, immagini JPG o PNG e file Word o Excel in un unico PDF, nell’ordine che sceglie Lei. Gratuito, senza account, senza che i file lascino il dispositivo.',
    h1: 'Unire PDF',
    resume:
      'Depositi più documenti, li ordini e ottenga un PDF unico. Non c’è alcun limite di dimensione imposto, né coda d’attesa, né account da creare, perché l’assemblaggio viene realizzato dal Suo stesso computer.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Convertire un PDF in PDF/A gratis, in locale — VellumPDF',
    description:
      'Conversione PDF/A-2B per l’archiviazione a lungo termine, due modalità: conforme (ISO 19005-2, convalidata con veraPDF) o fedele, testo preservato. Tutto in locale.',
    h1: 'Convertire in PDF/A',
    resume:
      'VellumPDF prepara un documento per l’archiviazione a lungo termine nel formato PDF/A-2B, a scelta in modalità conforme — pagine rasterizzate, conformità ISO 19005-2 convalidata con veraPDF — o in modalità fedele, che preserva il testo senza garantire la conformità. La conversione avviene sul Suo dispositivo, senza che alcun file venga inviato a un server.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Preparare un dossier PDF gratis, in locale — VellumPDF',
    description:
      'Riunisca i Suoi documenti in un solo PDF: copertina, indice, numerazione, segnalibri e la dimensione massima del portale. Nulla lascia il dispositivo.',
    h1: 'Preparare un dossier',
    resume:
      'VellumPDF assembla i documenti di un dossier di candidatura, di borsa di studio o di locazione in un unico file: ogni documento viene convertito in PDF — PDF, foto scattata con il telefono, file Word, Excel o PowerPoint — e collocato nell’ordine scelto, dopo una copertina e, oltre i due documenti, un indice che indica il numero di pagina reale di ciascuno. Le pagine vengono numerate, viene posto un segnalibro per documento e il titolo è scritto nei metadati. Un profilo di portale applica poi il suo vincolo: se il file supera la dimensione massima rilevata, VellumPDF lo comprime per gradi e dichiara quale ha scelto; se manca un documento obbligatorio, rifiuta di produrre finché non lo chiede esplicitamente. Ogni esigenza di portale mostrata riporta l’indirizzo della pagina su cui è stata letta e la data del rilevamento. Tutto avviene nel Suo browser: nessun documento viene inviato a un server.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Dividere a metà le pagine di un PDF, gratis — VellumPDF',
    description:
      'Separi le pagine doppie di un libro o quaderno scansionato in pagine singole. Sinistra/destra o alto/basso, testo intatto, senza caricare nulla.',
    h1: 'Dividere le pagine a metà',
    resume:
      'Un libro o un quaderno scansionato aperto produce una pagina PDF che ne contiene due. VellumPDF divide ogni pagina in due metà, sinistra e destra o alto e basso, nell’ordine di lettura scelto, e può dividere solo le pagine orizzontali per lasciare intera una copertina scansionata da sola. Nessuna immagine viene ricalcolata: ogni metà conserva il contenuto originale, il testo resta selezionabile e il file non lascia il Suo dispositivo.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Ottimizzare un PDF per il web (linearizzare) — VellumPDF',
    description:
      'Linearizzi un PDF perché la prima pagina compaia su un sito prima della fine del download. Senza perdita, senza caricare il file.',
    h1: 'Ottimizzare un PDF per il web',
    resume:
      'Un PDF pubblicato su un sito viene spesso scaricato per intero prima che compaia la prima pagina. La linearizzazione, detta anche «Fast Web View», riordina il file perché il lettore mostri la prima pagina fin dai primi byte. VellumPDF la applica con qpdf, eseguito nel Suo browser, e compatta il file senza toccare contenuto, testo o segnalibri.',
  },
  {
    path: '/outils/compresser',
    title: 'Comprimere PDF gratis, senza inviarlo online — VellumPDF',
    description:
      'Riduca il peso dei Suoi PDF scegliendo il livello di qualità. Trattamento locale, gratuito e senza limiti di dimensione.',
    h1: 'Comprimere un PDF',
    resume:
      'VellumPDF riduce il peso di un documento ricomprimendo le immagini troppo pesanti, con il testo che resta selezionabile, oppure rasterizzando le sue pagine con la qualità che Lei sceglie. Il trattamento avviene sul Suo dispositivo, il che elimina il tempo di caricamento e i soliti limiti di dimensione.',
  },
  {
    path: '/outils/diviser',
    title: 'Dividere PDF gratis, per intervalli di pagine — VellumPDF',
    description:
      'Divida un PDF per intervalli di pagine, pagina per pagina, a blocchi regolari o in pagine dispari e pari. Trattamento locale, gratuito e illimitato.',
    h1: 'Dividere un PDF',
    resume:
      'VellumPDF suddivide un documento PDF in più file distinti secondo gli intervalli di pagine da Lei indicati, ad esempio le pagine 1-3 in un file e le 4-10 in un altro. Ogni intervallo produce un PDF pulito e scaricabile immediatamente. La divisione avviene nel Suo browser, senza trasferire il documento a un server.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Estrarre pagine da un PDF, gratis e senza upload — VellumPDF',
    description:
      'Selezioni le pagine da conservare in un PDF lungo ed esporti un nuovo documento. Trattamento interamente locale, senza alcun trasferimento a un server.',
    h1: 'Estrarre pagine da un PDF',
    resume:
      'Questo strumento permette di scegliere, in un documento PDF anche voluminoso, solo le pagine utili e di esportarle in un nuovo file. La selezione avviene visivamente, pagina per pagina, prima dell’esportazione. L’estrazione viene calcolata dal Suo browser, senza invio preventivo del documento originale.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Rimuovere pagine da un PDF gratis, senza upload — VellumPDF',
    description:
      'Scelga le pagine da togliere da un PDF; le altre pagine restano nell’ordine originale. Trattamento locale, gratuito e illimitato, senza invio del file.',
    h1: 'Rimuovere pagine da un PDF',
    resume:
      'Questo strumento mostra le pagine di un documento PDF e Le permette di selezionare quelle da togliere, che si tratti di una sola pagina o di più intervalli. Le pagine restanti mantengono il loro ordine originale nel file prodotto. La rimozione viene calcolata nel Suo browser, senza invio preventivo del documento.',
  },
  {
    path: '/outils/organiser',
    title: 'Riordinare pagine PDF gratis, con anteprima — VellumPDF',
    description:
      'Visualizzi tutte le pagine di un PDF in miniatura, le sposti prima o dopo, o elimini quelle superflue. Nulla lascia il Suo dispositivo.',
    h1: 'Organizzare le pagine di un PDF',
    resume:
      'VellumPDF mostra ogni pagina di un documento PDF come miniatura: due pulsanti la spostano prima o dopo la vicina, un altro la elimina, e una pagina eliminata può essere ripristinata fino all’esportazione. L’anteprima visiva evita di dover indovinare il contenuto di una pagina dal solo numero. Il riordino viene calcolato in locale, nel Suo browser.',
  },
  {
    path: '/outils/pivoter',
    title: 'Ruotare pagine PDF gratis: 90°, 180°, 270° — VellumPDF',
    description:
      'Raddrizzi una scansione storta o una pagina capovolta: ruoti l’intero documento o solo le pagine scelte. Gratuito, locale, in pochi secondi.',
    h1: 'Ruotare un PDF',
    resume:
      'Questo strumento ruota le pagine di un PDF di 90°, 180° o 270°, sull’intero documento o su una selezione di pagine — utile dopo una scansione mal orientata. La rotazione si applica immediatamente nel browser e il file prodotto è pronto per il download. Non avviene alcun invio verso un server.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Ridimensionare PDF gratis: A4, Letter, A3 — VellumPDF',
    description:
      'Porti tutte le pagine di un PDF allo stesso formato — dall’A0 all’A6, Letter o su misura — o a una scala libera. Trattamento locale, gratuito.',
    h1: 'Ridimensionare un PDF',
    resume:
      'VellumPDF riporta alla stessa dimensione tutte le pagine di un documento PDF, scegliendo tra i formati più comuni o una scala definita da Lei — utile prima di stampare un documento composto da pagine eterogenee. Il contenuto di ogni pagina viene riposizionato per restare leggibile nel nuovo formato. Il calcolo avviene nel Suo browser, senza trasferimento a un server.',
  },
  {
    path: '/outils/livret',
    title: 'Creare un libretto PDF gratis, pronto da stampare — VellumPDF',
    description:
      'Disponga due o quattro pagine di un PDF su ogni foglio stampato, per consumare meno carta durante la stampa. Trattamento locale, gratuito e illimitato.',
    h1: 'Creare un libretto',
    resume:
      'Questo strumento raggruppa due o quattro pagine di un documento PDF su ogni foglio stampato, nell’ordine adatto a una rilegatura a libretto. Il numero di fogli necessari alla stampa diminuisce di conseguenza. L’impaginazione viene calcolata nel Suo browser, senza inviare il documento a un server.',
  },
  {
    path: '/outils/poster',
    title: 'Stampare un PDF gratis come poster su più fogli — VellumPDF',
    description:
      'Suddivida una pagina PDF su una griglia di fogli A4, A3 o Letter da stampare e incollare, con sovrapposizione e crocini di taglio. Locale e gratuito.',
    h1: 'Stampare in poster',
    resume:
      'VellumPDF ingrandisce una pagina PDF e la distribuisce su più fogli A4, A3 o Letter, da assemblare dopo la stampa per ottenere un manifesto in grande formato — utile senza una stampante di grande formato a disposizione. Una sovrapposizione regolabile tra i fogli facilita l’incollaggio, e crocini di taglio opzionali indicano dove tagliare e come orientare ogni foglio. Il calcolo avviene nel Suo browser, senza inviare il documento a un server.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Preparare PDF gratis per la stampa: abbondanza — VellumPDF',
    description:
      'Abbondanza al vivo, crocini di taglio e di registro aggiunti a un PDF prima dell’invio in tipografia. TrimBox e BleedBox impostati automaticamente. Locale, gratuito.',
    h1: 'Preparare per la stampa',
    resume:
      'Questo strumento aggiunge a un documento PDF ciò che una tipografia professionale si aspetta: un’abbondanza al vivo della larghezza scelta, crocini di taglio a ogni angolo di pagina e, facoltativamente, crocini di registro e una barra colore. Le aree TrimBox e BleedBox del file vengono impostate automaticamente, oltre alla MediaBox ingrandita. Tutto il calcolo avviene nel Suo browser, senza trasmettere il documento a un servizio online.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Convertire PDF in immagini gratis, PNG o JPG — VellumPDF',
    description:
      'Esporti ogni pagina di un PDF in un’immagine PNG o JPG, con il livello di qualità scelto, raccolte in un archivio ZIP. Conversione locale e gratuita.',
    h1: 'Da PDF a immagini',
    resume:
      'VellumPDF trasforma ogni pagina di un PDF in un file immagine PNG o JPG, con tre livelli di qualità disponibili a seconda dell’uso previsto, dalla condivisione rapida alla stampa. Il risultato viene consegnato come archivio ZIP pronto per il download. La conversione funziona nel Suo browser, senza passare da un servizio di conversione online.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Estrarre immagini da un PDF gratis, separate — VellumPDF',
    description:
      'Recuperi tutte le immagini incorporate in un PDF, ciascuna esportata in un file separato dentro un archivio ZIP. Trattamento locale, gratuito e illimitato.',
    h1: 'Estrarre le immagini di un PDF',
    resume:
      'Questo strumento esamina un documento PDF e recupera ogni immagine incorporata, per esportarla in un file separato invece di lasciarla prigioniera del documento. Le immagini estratte vengono raccolte in un archivio ZIP pronto da scaricare. L’estrazione avviene nel Suo browser, senza trasmissione del PDF a un server.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'Convertire immagini in PDF gratis, JPG o PNG — VellumPDF',
    description:
      'Assembli più foto o scansioni in JPG e PNG in un unico documento PDF, nell’ordine che sceglie Lei. Gratuito, illimitato, trattato in locale.',
    h1: 'Da immagini a PDF',
    resume:
      'Questo strumento assembla più file immagine, JPG o PNG, in un unico documento PDF correttamente ordinato — comodo per inviare una serie di foto o scansioni come un solo file. Deposita le Sue immagini, ne regola l’ordine e ottiene il PDF. Tutto avviene nel Suo browser, senza trasferimento verso un servizio terzo.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Estrarre il testo di un PDF gratis, in .txt — VellumPDF',
    description:
      'Recuperi tutto il testo contenuto in un PDF, pagina per pagina, in un file .txt riutilizzabile. Estrazione locale, senza inviare il documento online.',
    h1: 'Da PDF a testo',
    resume:
      'VellumPDF estrae il testo di un documento PDF e lo restituisce come file .txt, organizzato pagina per pagina, per riutilizzarlo in un programma di scrittura o in un altro strumento. L’estrazione si basa sul testo realmente presente nel file, senza ricorrere a un servizio di intelligenza artificiale esterno. Il trattamento avviene interamente nel Suo browser.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Contare le parole di un PDF, gratis online — VellumPDF',
    description:
      'Conti le parole e i caratteri (con o senza spazi) di un PDF, pagina per pagina o su un intervallo di pagine. Gratis, senza registrazione, nulla viene inviato.',
    h1: 'Contare le parole di un PDF',
    resume:
      'VellumPDF conta le parole di un PDF, i suoi caratteri con e senza spazi e le pagine, e stima il tempo di lettura e di esposizione orale. Il conteggio appare pagina per pagina e si può limitare a un intervallo, per escludere il frontespizio o la bibliografia di una tesi. Una parola si conta come in un programma di videoscrittura, e il cinese, il giapponese o il thai vengono divisi in parole dal dizionario del browser. Il PDF è letto nel suo browser e non viene inviato da nessuna parte.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Convertire un PDF in Markdown gratis, in locale — VellumPDF',
    description:
      'Trasformi un PDF in un file Markdown strutturato: i titoli vengono dedotti dalla dimensione del carattere. Trattamento locale, gratuito, senza upload.',
    h1: 'Da PDF a Markdown',
    resume:
      'VellumPDF analizza l’impaginazione di un PDF — dimensione dei caratteri, gerarchia visiva — per dedurne una struttura di titoli e produrre un file Markdown correttamente organizzato, invece di un semplice blocco di testo. Il risultato si riutilizza direttamente in un editor di documentazione o in un generatore di siti statici. La conversione avviene interamente nel Suo browser.',
  },
  {
    path: '/outils/assistant',
    title: 'Riassumere un PDF gratis o interrogarlo — VellumPDF',
    description:
      'Riassuma un PDF, gli ponga una domanda o traduca un passaggio: un piccolo modello linguistico che gira sul Suo dispositivo, senza inviare il documento.',
    h1: 'Assistente PDF locale',
    resume:
      'VellumPDF scarica una sola volta, nel Suo browser, un piccolo modello linguistico che risponde poi interamente sul Suo dispositivo: riassunto, risposta a una domanda, estrazione di date e importi, traduzione di un passaggio. Il documento non viene mai inviato a un server; solo il modello, la cui dimensione è indicata prima del clic che lo scarica, proviene da un altro sito. La qualità resta quella di un piccolo modello, non di un giurista.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Trasferire un PDF dal telefono al computer — VellumPDF',
    description:
      'Invii un PDF o una scansione dal telefono al computer inquadrando un codice QR: il file va direttamente da un dispositivo all’altro, senza server né e-mail.',
    h1: 'Dal telefono al computer',
    resume:
      'VellumPDF mostra un codice QR su un dispositivo; l’altro lo inquadra con la fotocamera e i due browser aprono una connessione diretta (WebRTC) attraverso cui i file passano in entrambe le direzioni. Solo due piccoli messaggi di messa in contatto, cifrati con una chiave che il nostro server non vede mai, transitano da vellumpdf.ch. Ogni file ricevuto è controllato tramite la sua impronta SHA-256. Stessa rete Wi-Fi consigliata: alcune reti bloccano le connessioni dirette.',
  },
  {
    path: '/outils/editer',
    title: 'Annotare un PDF gratis: testo, evidenziatore — VellumPDF',
    description:
      'Aggiunga testo, evidenzi un passaggio, disegni a mano libera o applichi un timbro immagine su un PDF, direttamente nel browser. Gratuito, senza installazione.',
    h1: 'Annotare un PDF',
    resume:
      'Questo strumento permette di scrivere su un PDF come con una penna: aggiungere testo in un punto preciso, evidenziare un passaggio, tracciare un segno a mano libera o applicare un’immagine come timbro. Non serve installare alcun software, l’annotazione avviene a schermo. Il documento annotato viene generato nel Suo browser, senza passare da un server.',
  },
  {
    path: '/outils/filigrane',
    title: 'Aggiungere gratis una filigrana a un PDF — VellumPDF',
    description:
      'Filigrana di testo o immagine sulle pagine di un PDF: posizione, mosaico, dimensione, opacità, angolo, colore e carattere regolabili. Locale, gratuito.',
    h1: 'Aggiungere una filigrana',
    resume:
      'VellumPDF applica una filigrana testuale o un’immagine (un logo, un timbro) su tutte le pagine di un documento PDF o su quelle scelte, con pieno controllo su posizione o mosaico, dimensione, opacità, angolo, colore, carattere e livello, sopra o sotto il contenuto. Utile per contrassegnare una bozza o un documento riservato prima della diffusione. La filigrana viene incorporata nel Suo browser, senza inviare il documento.',
  },
  {
    path: '/outils/superposer',
    title: 'Sovrapporre due PDF gratis: intestazione, sfondo — VellumPDF',
    description:
      'Applichi un secondo PDF sopra o sotto ogni pagina del primo: carta intestata, sfondo di pagina o cornice decorativa. Trattamento locale, gratuito e illimitato.',
    h1: 'Sovrapporre due PDF',
    resume:
      'VellumPDF applica un secondo documento PDF su ogni pagina del primo, sopra o sotto a Sua scelta, per riprodurre l’effetto di una carta intestata prestampata, di uno sfondo di pagina o di una cornice decorativa. L’operazione si applica a tutte le pagine del documento principale in un’unica volta. Entrambi i file vengono trattati nel Suo browser, senza invio a un server.',
  },
  {
    path: '/outils/numeroter',
    title: 'Numerare le pagine di un PDF gratis, in automatico — VellumPDF',
    description:
      'Aggiunga una numerazione alle pagine di un PDF: sei posizioni, formato personalizzato, carattere, colore, margine e pagine affiancate. Gratuito, locale.',
    h1: 'Numerare le pagine',
    resume:
      'Questo strumento aggiunge i numeri di pagina a un documento PDF, con sei posizioni in alto o in basso, un formato personalizzabile, carattere, colore, margine, una prima e un’ultima pagina regolabili e la modalità pagine affiancate — come farebbe una tipografia professionale. La numerazione viene calcolata e inserita direttamente nel Suo browser. Nessun file viene inviato a un server.',
  },
  {
    path: '/outils/signer',
    title: 'Firmare un PDF gratis, senza stampare — VellumPDF',
    description:
      'Disegni la Sua firma con il mouse o il dito e la posizioni con precisione su una pagina PDF, senza stampare né scansionare. Gratuito, trattamento locale.',
    h1: 'Firmare un PDF',
    resume:
      'VellumPDF permette di disegnare la propria firma autografa direttamente a schermo e di posizionarla con precisione su un documento PDF, al posto del consueto ciclo di stampa, firma a penna e nuova scansione. La firma viene integrata nel file nel Suo browser. Il documento non passa mai da un server esterno.',
  },
  {
    path: '/outils/qr-facture',
    title: 'QR-fattura svizzera gratis, senza caricare nulla — VellumPDF',
    description:
      'Crei una QR-fattura svizzera o aggiunga la sezione pagamento alla Sua fattura PDF: IBAN, QR-IBAN, riferimento QR o RF. Gratis, nulla viene inviato.',
    h1: 'QR-fattura svizzera',
    resume:
      'VellumPDF crea la sezione pagamento di una QR-fattura svizzera, ricevuta e codice QR compresi, secondo gli Swiss Payment Standards: indirizzi strutturati, IBAN o QR-IBAN controllato, riferimento QR di 27 cifre o riferimento creditore «RF» calcolato dal numero della fattura, importo facoltativo in CHF o EUR. Si aggiunge alla Sua fattura PDF o forma una pagina a sé. I Suoi dati bancari non lasciano il dispositivo.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Creare una fattura svizzera con QR-fattura, gratis — VellumPDF',
    description:
      'Modello di fattura svizzera online: prestazioni, IVA 8.1 %, totale e sezione pagamento QR-fattura in fondo alla pagina. Gratis, senza registrazione né invio.',
    h1: 'Creare una fattura svizzera con QR-fattura',
    resume:
      'VellumPDF allestisce una fattura svizzera completa in PDF: i Suoi dati nell’intestazione, l’indirizzo del cliente al posto della finestra di una busta C5, una tabella delle prestazioni, l’IVA calcolata per aliquota (8.1 %, 3.8 %, 2.6 % o 0 %), il totale arrotondato ai 5 centesimi se lo desidera e la sezione pagamento QR-fattura in fondo all’ultima pagina, conforme agli Swiss Payment Standards. Il riferimento è ricavato dal numero di fattura. La fattura si redige in italiano, francese, tedesco o inglese, e tutto viene calcolato nel Suo browser.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Creare un modulo PDF compilabile, gratis — VellumPDF',
    description:
      'Trasformi un PDF in un modulo compilabile: testo, caselle, elenchi, date, firma. Rilevamento automatico dei campi, senza inviare il file.',
    h1: 'Creare un modulo PDF',
    resume:
      'VellumPDF trasforma un PDF, o una pagina bianca, in un modulo da compilare sullo schermo: campi di testo su una o più righe, caselle di controllo, pulsanti di scelta singola, elenchi a discesa, campi data e zone per la firma. Un pulsante individua da solo le serie di trattini bassi o di punti, le linee, le piccole caselle e i riquadri vuoti di un modulo da stampare, e dà a ogni campo il nome della sua etichetta. Ogni campo si regola: nome, obbligatorio, descrizione, valore predefinito, dimensione del testo, numero massimo di caratteri, un carattere per casella. Il risultato è un modulo PDF standard, compilabile con Acrobat Reader, l’anteprima di macOS o i browser; il documento non lascia mai il dispositivo.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Modificare i metadati di un PDF gratis — VellumPDF',
    description:
      'Consulti, modifichi o cancelli titolo, autore, oggetto, parole chiave e metadati XMP di un PDF prima di diffonderlo. Locale, gratuito.',
    h1: 'Metadati di un PDF',
    resume:
      'Questo strumento mostra i metadati di un documento PDF — titolo, autore, oggetto, parole chiave — e permette di correggerli o cancellarli prima di condividere il file, ad esempio per rimuovere il nome di un autore o di un software rimasto per errore. La modifica avviene nel Suo browser, senza trasmissione del documento a terzi.',
  },
  {
    path: '/outils/proteger',
    title: 'Proteggere un PDF gratis con password AES-256 — VellumPDF',
    description:
      'Cifri un PDF in AES-256 con una password e limiti, se serve, stampa, copia o modifica. In locale, senza invio del file.',
    h1: 'Proteggere un PDF',
    resume:
      'VellumPDF cifra un documento PDF con una password secondo lo standard AES-256 e mostra in tempo reale la robustezza della password scelta durante la digitazione. Una volta protetto, il file non si apre più senza tale password. La cifratura viene calcolata nel Suo browser: né il documento né la password vengono trasmessi a un server.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Pulire un PDF gratis da JavaScript nascosto — VellumPDF',
    description:
      'Rimuove il JavaScript incorporato, le azioni automatiche all’apertura e quelle collegate ai link di un PDF. Trattamento locale, gratuito, senza invio del file.',
    h1: 'Pulire un PDF',
    resume:
      'VellumPDF esamina un documento PDF e rimuove il codice JavaScript incorporato, le azioni programmate per eseguirsi all’apertura e quelle associate ai link cliccabili — meccanismi talvolta usati in modo malevolo. Il contenuto visibile del documento non viene modificato, solo questi elementi attivi vengono eliminati. L’analisi e la pulizia avvengono direttamente nel Suo browser.',
  },
  {
    path: '/outils/comparer',
    title: 'Confrontare due PDF gratis, vedere le differenze — VellumPDF',
    description:
      'Depositi due versioni di uno stesso documento e individui ciò che è cambiato, parola per parola in modalità testo o immagine per immagine in modalità visiva. Locale.',
    h1: 'Confrontare due PDF',
    resume:
      'Questo strumento confronta due versioni di un documento PDF e segnala ciò che è stato aggiunto, modificato o eliminato, con due modalità di lettura: un confronto parola per parola per il testo, un confronto immagine per immagine per l’impaginazione. Le differenze vengono evidenziate direttamente sulle pagine. Entrambi i file vengono trattati nel Suo browser, senza invio a un server.',
  },
  {
    path: '/outils/lot',
    title: 'Elaborare più PDF gratis, in una sola volta — VellumPDF',
    description:
      'Applichi la stessa filigrana, la stessa rotazione o la stessa compressione a un intero lotto di PDF, poi scarichi tutto in un unico archivio. Trattamento locale.',
    h1: 'Elaborazione in blocco',
    resume:
      'VellumPDF applica una stessa operazione, filigrana, rotazione o compressione, a più documenti PDF contemporaneamente, evitando di ripetere la manipolazione file per file. Il risultato viene consegnato come un unico archivio, pronto per il download. Anche con decine di file, il trattamento resta locale, nel Suo browser.',
  },
  {
    path: '/outils/chaine',
    title: 'Creare una catena PDF gratis, riutilizzabile — VellumPDF',
    description:
      'Componga una ricetta di passaggi (raddrizzare, comprimere, numerare, PDF/A…) e la applichi a decine di file. Ricetta salvata, esportabile. Trattamento locale.',
    h1: 'Catena di elaborazione',
    resume:
      'VellumPDF permette di comporre una ricetta, un elenco ordinato di passaggi scelti tra le operazioni dell’applicazione, e di applicarla a più documenti PDF contemporaneamente, invece di una sola operazione come nell’elaborazione in blocco. La ricetta si salva nel browser, si rinomina, si esporta in un piccolo file di testo condivisibile e si reimporta altrove. Ogni file non riuscito viene segnalato nominalmente con il passaggio responsabile, mai confuso con i successi. Il trattamento, anche su un centinaio di file, resta locale, nel Suo browser.',
  },
  {
    path: '/outils/rogner',
    title: 'Ritagliare i margini di un PDF gratis — VellumPDF',
    description:
      'Ritagli i margini di un PDF su tutte le pagine, con un’anteprima in tempo reale del risultato prima dell’esportazione. Gratuito, illimitato, trattato nel browser.',
    h1: 'Ritagliare un PDF',
    resume:
      'Questo strumento ritaglia i margini di un documento PDF su tutte le pagine, con un’anteprima in tempo reale che mostra il risultato prima della conferma — comodo per eliminare un bordo di scansione superfluo o stringere un’impaginazione. Il ritaglio viene calcolato nel Suo browser. Durante l’operazione non viene inviato alcun file a un server.',
  },
  {
    path: '/outils/aplatir',
    title: 'Appiattire un PDF gratis: bloccare moduli — VellumPDF',
    description:
      'Fonda i campi modulo e le annotazioni con il contenuto di un PDF per ottenere un documento bloccato, non più modificabile. Trattamento locale e gratuito.',
    h1: 'Appiattire un PDF',
    resume:
      'VellumPDF fonde i campi modulo compilati e le annotazioni di un PDF con il contenuto della pagina, producendo un documento bloccato in cui nulla può più essere modificato o deselezionato per errore — utile prima di archiviare un modulo compilato. L’operazione avviene nel Suo browser. Il file originale non viene mai trasmesso a un server.',
  },
  {
    path: '/outils/reparer',
    title: 'Riparare gratis un PDF corrotto e apribile — VellumPDF',
    description:
      'Ricostruisce la struttura interna di un PDF corrotto o danneggiato — tabella dei riferimenti rifatta — per renderlo di nuovo apribile. Locale e gratuito.',
    h1: 'Riparare un PDF',
    resume:
      'VellumPDF analizza un PDF che non si apre più o mostra un errore, quindi ricostruisce la tabella dei riferimenti interni per produrre un file di nuovo valido. Il contenuto recuperabile — testo e immagini — viene preservato per quanto possibile durante l’operazione. La riparazione avviene interamente nel Suo browser, senza inviare il documento danneggiato a un server.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Migliorare la qualità di un PDF scansionato — VellumPDF',
    description:
      'Renda leggibile una scansione sfocata o una foto: ombre eliminate, sfondo bianco, testo più nitido, pagina raddrizzata. Gratis, senza invio del file.',
    h1: 'Migliorare la qualità di un PDF scansionato',
    resume:
      'Una pagina fotografata in ombra, una scansione sfocata o una fotocopia sbiadita tornano leggibili, e Lei vede il risultato prima di generarlo. Lo strumento stima il colore della carta zona per zona e riporta ogni zona al bianco, mentre una normale regolazione del contrasto annerisce la parte scura. Le foto e le campiture di colore stampate sulla pagina vengono conservate. L’elaborazione avviene interamente nel Suo browser, senza che alcuna pagina venga inviata a un server.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Eliminare pagine bianche da un PDF gratis — VellumPDF',
    description:
      'Individui le pagine vuote di un PDF scansionato ed elimini tutto in una volta. Sensibilità regolabile. Gratuito, in locale, senza invio di file.',
    h1: 'Eliminare le pagine bianche',
    resume:
      'VellumPDF esamina ogni pagina di un PDF scansionato, misura la quota di superficie realmente inchiostrata ignorando una fascia lungo i bordi — dove un alimentatore lascia un’ombra o una striscia scura — e presenta le pagine vuote già selezionate in una griglia di anteprime. Un cursore di sensibilità sposta il confine fra «pagina vergine» e «pagina quasi vuota», e ogni casella resta modificabile a mano prima dell’esportazione. Le pagine conservate vengono ricopiate tali e quali, senza rasterizzazione né ricompressione: testo, qualità e dimensione originale restano intatti. Tutto è calcolato dal Suo browser, nessuna pagina viene inviata a un server.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Rilevare le pagine doppie in un PDF gratis — VellumPDF',
    description:
      'Trovi le pagine scansionate due volte in un PDF e ne conservi una sola copia. Confronto visivo e testuale, tolleranza regolabile. Gratuito, senza upload.',
    h1: 'Rilevare le pagine in doppio',
    resume:
      'VellumPDF calcola un’impronta visiva di ogni pagina — una firma di 64 bit dedotta dalle basse frequenze dell’immagine, insensibile al rumore dello scanner e a uno scarto di pochi millimetri — e riunisce le pagine le cui impronte coincidono. Se il documento possiede un livello di testo, anche quello viene confrontato, evitando di confondere due esemplari dello stesso modulo compilati in modo diverso. I gruppi appaiono affiancati: la prima occorrenza viene conservata, le successive sono proposte per l’eliminazione e restano deselezionabili. Il file prodotto mantiene le pagine originali senza ricomprimerle, e l’analisi avviene interamente nel Suo browser.',
  },
  {
    path: '/outils/redresser',
    title: 'Raddrizzare un PDF scansionato storto, gratis — VellumPDF',
    description:
      'Raddrizzi le pagine scansionate storte, coricate o capovolte, pagina per pagina e senza rasterizzare. Gratuito, nel browser, senza invio.',
    h1: 'Raddrizzare un PDF scansionato',
    resume:
      'VellumPDF determina il senso di lettura di ogni pagina di una scansione: la distribuzione delle righe di testo indica anzitutto se la pagina è coricata o in piedi, poi il modo in cui l’inchiostro si ripartisce all’interno delle righe indica se è dritta o capovolta; solo in caso di dubbio il riconoscimento del testo decide fra le due possibilità. La rotazione proposta compare su ogni anteprima, già applicata, e un clic la fa ruotare di un ulteriore quarto di giro. La correzione è iscritta nel PDF come istruzione di visualizzazione: nulla viene rasterizzato, nessuna qualità va perduta e l’operazione resta reversibile. Una pagina senza testo — foto, illustrazione, pagina bianca — non offre righe da misurare e resta invariata. Modelli di riconoscimento e rendering provengono dal Suo dispositivo: il documento non viene mai trasmesso. L’inclinazione di una scansione leggermente storta è misurata al ventesimo di grado e corretta ruotando il contenuto della pagina nel PDF, senza trasformarlo in immagine.',
  },
  {
    path: '/outils/scanner',
    title: 'Scansionare in PDF gratis con la fotocamera — VellumPDF',
    description:
      'Fotografi le Sue pagine con la fotocamera e ottenga un PDF multipagina — senza app da installare e senza invio di file.',
    h1: 'Scansionare con la fotocamera',
    resume:
      'VellumPDF trasforma la fotocamera del Suo telefono o computer in uno scanner: ogni pagina fotografata si aggiunge a un elenco che può riordinare o correggere prima di generare il PDF. Un’opzione ripulisce automaticamente sfondo e contrasto delle foto, come un vero scanner. Se la fotocamera non è disponibile, subentra l’importazione diretta di una foto. Nessuna immagine lascia il Suo dispositivo: l’intera elaborazione avviene nel browser.',
  },
  {
    path: '/outils/rechercher',
    title: 'Cercare una parola in più PDF gratis, senza invio — VellumPDF',
    description:
      'Indicizzi una cartella di PDF nel Suo browser e cerchi un nome, un importo o una data in tutti i file insieme. Gratuito, nulla viene inviato.',
    h1: 'Cercare nei PDF',
    resume:
      'VellumPDF legge il testo di ogni pagina di una cartella di PDF depositata nel browser e lo colloca in un indice IndexedDB, proprio di questo dispositivo. Una ricerca insensibile a maiuscole/minuscole e agli accenti trova poi un nome, un importo o una data in tutti i documenti insieme, con un estratto evidenziato per pagina. L’indice contiene solo il testo: i file stessi non vengono mai copiati, tanto meno inviati a un server, e un pulsante lo cancella interamente quando lo desidera. Una pagina senza testo — una scansione non riconosciuta — viene contata e segnalata anziché ignorata in silenzio.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Convertire PDF in Word gratis, senza invio — VellumPDF',
    description:
      'Esporti il testo di un PDF in un documento Word modificabile: titoli, paragrafi, grassetto e corsivo dedotti dal file. Conversione locale e gratuita.',
    h1: 'Da PDF a Word',
    resume:
      'VellumPDF converte un documento PDF in un file Word (.docx) direttamente modificabile in Word, LibreOffice o Pages. Lo strumento recupera il testo del documento e ne deduce una struttura — livelli di titolo riconosciuti dalla dimensione del carattere, paragrafi ricomposti, grassetto e corsivo conservati — poi separa ogni pagina del PDF con un’interruzione di pagina. Si tratta di un’esportazione del contenuto e non di una copia dell’impaginazione: colonne, tabelle, immagini e posizionamento esatto non vengono riprodotti. La conversione è calcolata dal Suo browser, il file non viene né caricato né conservato.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Convertire PDF in Excel gratis, CSV incluso — VellumPDF',
    description:
      'Estragga le tabelle di un PDF in un file Excel (.xlsx) o CSV, un foglio per pagina, separatore a scelta. Rilevamento locale e gratuito, senza alcun upload.',
    h1: 'Da PDF a Excel',
    resume:
      'VellumPDF individua le tabelle di un documento PDF dalla posizione dei testi sulla pagina — gli spazi che si ripetono da una riga all’altra disegnano le colonne — e le restituisce come cartella di lavoro Excel (.xlsx), un foglio per pagina, oppure come file CSV con il punto e virgola atteso da Excel in Svizzera. Gli importi scritti alla svizzera, come 1’234.50, vengono riconosciuti come numeri; i valori ambigui restano testo anziché essere convertiti male. Un’anteprima mostra le righe rilevate prima del download, e un documento privo di griglia regolare può essere esportato riga per riga. Tutto viene calcolato sul Suo dispositivo.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'Da PDF a PowerPoint gratis, senza caricare nulla — VellumPDF',
    description:
      'Converta un PDF in PowerPoint (.pptx): una diapositiva fedele per pagina, testo ripreso nelle note. Gratis, senza inviare il file.',
    h1: 'PDF in PowerPoint',
    resume:
      'VellumPDF trasforma ogni pagina scelta di un PDF in una diapositiva PowerPoint nel formato della pagina, come immagine nitida: caratteri, grafici e impaginazione restano identici. Il testo non è modificabile nella diapositiva, ma è copiato nelle note del relatore, dove resta consultabile e ricercabile. Tutto viene calcolato nel Suo browser, senza server.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Convertire Word, Excel o PowerPoint in PDF gratis — VellumPDF',
    description:
      'Trasformi i file .docx, .xlsx e .pptx in PDF con testo selezionabile, nel Suo browser. Gratuito, senza account e senza caricare il documento.',
    h1: 'Da Office a PDF',
    resume:
      'VellumPDF converte un documento Word (.docx), una cartella di lavoro Excel (.xlsx) o una presentazione PowerPoint (.pptx) in PDF senza passare da un server. Il file viene letto così com’è scritto — paragrafi, titoli, grassetto e corsivo, elenchi, tabelle, immagini, fogli di calcolo, diapositive — e ricomposto in un PDF con testo vero: selezionabile, ricercabile e leggero, mai una schermata delle pagine. L’impaginazione è ricostruita e non copiata: una lettera, un rapporto, una tabella o una presentazione sobria restano fedeli, un layout elaborato si sposta. Intestazioni e piè di pagina compaiono su ogni pagina, numeri di pagina compresi; le note sono raccolte alla fine; ciò che non viene ripreso — grafici, forme flottanti — è elencato al termine della conversione anziché taciuto. I vecchi formati .doc, .xls e .ppt non sono supportati: vanno prima risalvati nel formato attuale. Più file possono essere convertiti in una sola volta e scaricati in un archivio ZIP. Sono accettati anche i formati OpenDocument di LibreOffice (.odt, .ods, .odp), il Markdown e il testo semplice.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Convertire ODT in PDF gratis (LibreOffice) — VellumPDF',
    description:
      'Converta file .odt, .ods e .odp in PDF con testo selezionabile, intestazioni, piè di pagina e segnalibri compresi. Gratis, senza caricare nulla.',
    h1: 'ODT in PDF',
    resume:
      'VellumPDF converte un testo (.odt), un foglio di calcolo (.ods) o una presentazione (.odp) in formato OpenDocument, quello di LibreOffice, OpenOffice e Collabora, in PDF, senza installare programmi né inviare il file. Stili, titoli, elenchi numerati, tabelle, immagini e link vengono letti nel documento e ricomposti in un PDF con testo vero, selezionabile e ricercabile. Intestazioni e piè di pagina, numeri di pagina compresi, vengono ripresi; le note a piè di pagina sono raccolte alla fine; i titoli diventano segnalibri. Grafici, formule e forme disegnate non vengono ripresi: ciò che manca è elencato dopo la conversione.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Convertire Markdown in PDF gratis — VellumPDF',
    description:
      'Converta un file .md o del Markdown incollato in PDF: titoli come segnalibri, tabelle, codice, elenchi di attività, link cliccabili. Senza invio.',
    h1: 'Markdown in PDF',
    resume:
      'VellumPDF impagina in PDF un file Markdown (.md), o un testo incollato, direttamente nel browser. La sintassi GitHub è compresa: titoli, elenchi ed elenchi di attività, tabelle allineate, citazioni, blocchi di codice a spaziatura fissa, testo barrato, link cliccabili. Sceglie il formato della carta (A4, Letter, A5), l’orientamento, i margini, il carattere (Helvetica, Times, Courier), la dimensione del testo e la numerazione delle pagine; i titoli diventano i segnalibri del PDF. Le immagini indicate da un percorso vengono riprese se le deposita con il file; quelle online non vengono scaricate.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Pulire un testo di ChatGPT o di un’IA, gratis — VellumPDF',
    description:
      'Tolga caratteri invisibili, resti di Markdown, tracciatori utm e frasi del chatbot da un testo IA. Ogni correzione è annullabile. Gratis, senza invio.',
    h1: 'Pulire un testo IA',
    resume:
      'VellumPDF pulisce un testo copiato da ChatGPT, Claude, Gemini o Copilot, direttamente nel browser. Toglie i caratteri invisibili (spazi a larghezza zero, trattini facoltativi, marcatori di direzione), sostituisce gli spazi speciali fuori posto e le lettere cirilliche o greche infilate in parole latine, e cancella i resti di Markdown (#, **, punti elenco), i rimandi a fonti orfani come 【4:0†source】 o [1], i parametri di tracciamento come utm_source=chatgpt.com, le etichette delle fonti copiate con la risposta e le frasi di apertura o di chiusura del chatbot. Ogni correzione è elencata e si annulla con un clic. Le formule frequenti nelle IA sono evidenziate come indizi, senza punteggio: nessuna percentuale «scritto da un’IA» viene mostrata, perché questi rilevatori sbagliano troppo spesso.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Convertire EPUB in PDF gratuitamente — VellumPDF',
    description:
      'Converta un libro digitale EPUB in un PDF impaginato: capitoli, immagini, indice come segnalibri. Gratuito, senza inviare il libro.',
    h1: 'EPUB in PDF',
    resume:
      'VellumPDF converte un libro digitale in formato EPUB in un PDF impaginato, direttamente nel browser. I capitoli vengono ripresi nell’ordine di lettura, con titoli, paragrafi, elenchi, tabelle, immagini e link; l’indice del libro diventa l’indice cliccabile del PDF. Lei sceglie il formato (A5 di default, come un tascabile, oppure A4 e Letter), l’orientamento, i margini, il carattere (Times, Helvetica, Courier), la dimensione del testo e la numerazione delle pagine. L’impaginazione propria dell’editore non viene ripresa, e un libro protetto da DRM non può essere convertito. Il file non lascia il Suo dispositivo.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Convertire RTF in PDF gratuitamente — VellumPDF',
    description:
      'Converta un documento RTF di WordPad, TextEdit o Word in un PDF con testo vero: formattazione, tabelle, immagini. Gratuito, senza caricare.',
    h1: 'RTF in PDF',
    resume:
      'VellumPDF converte un documento in formato RTF (Rich Text Format), quello di WordPad, di TextEdit e di molti programmi gestionali, in PDF, senza installare software né inviare il file. Il documento viene letto così com’è scritto — caratteri, grassetto, corsivo, sottolineatura, colori, allineamenti, rientri, elenchi, tabelle semplici, immagini e link — poi ricomposto in un PDF con testo vero, selezionabile e ricercabile. L’impaginazione viene ricostruita: una lettera o una nota restano fedeli, un layout elaborato si sposta. Si possono convertire più file in una volta.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Numerazione Bates gratis per i Suoi atti PDF — VellumPDF',
    description:
      'Apponga un timbro Bates continuo (prefisso + contatore) su uno o più PDF, per la produzione di atti. Trattamento locale, gratuito, senza invio di file.',
    h1: 'Numerazione Bates',
    resume:
      'VellumPDF appone su ogni pagina di uno o più PDF un identificativo Bates continuo — prefisso, contatore a cifre fisse, suffisso facoltativo — nell’ordine in cui Lei dispone i Suoi atti. Il contatore prosegue senza interruzioni da un file all’altro, come richiesto nella produzione di documenti presso uno studio legale, e un’anteprima mostra il primo e l’ultimo numero di ciascun file prima della conferma. La numerazione viene calcolata direttamente nel Suo browser: i Suoi atti, talvolta riservati, non transitano mai da un server.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Dividere un PDF per MB gratis, per l’email — VellumPDF',
    description:
      'Suddivida un PDF in più parti sotto una dimensione massima (5, 10, 20, 25 MB), per rispettare i limiti degli allegati. Trattamento locale, senza invio di file.',
    h1: 'Dividere un PDF per dimensione',
    resume:
      'VellumPDF suddivide un PDF corposo in più file, ciascuno mantenuto sotto la dimensione massima scelta da Lei, in MB — 10 MB di default, il limite più comune per un allegato email. Ogni parte è misurata sul file effettivamente esportato, non stimata, e viene consegnata in un archivio ZIP insieme al numero di pagine e al peso di ciascuna parte. Una singola pagina troppo pesante per stare da sola sotto il limite forma una parte a sé e resta segnalata. La suddivisione viene calcolata nel Suo browser, senza che il documento lasci il Suo dispositivo.',
  },
  {
    path: '/outils/signets',
    title: 'Segnalibri PDF gratis: sommario cliccabile — VellumPDF',
    description:
      'Legga, rinomini e riordini i segnalibri di un PDF, oppure componga un sommario da zero. Gratuito, nel Suo browser: nessun file viene inviato a un server.',
    h1: 'Segnalibri e sommario di un PDF',
    resume:
      'VellumPDF apre il sommario di un documento PDF e lo rende modificabile: ogni segnalibro può essere rinominato, indirizzato a un’altra pagina, spostato di un livello, riordinato o eliminato. Un documento privo di sommario parte da un elenco vuoto, al quale aggiunge le Sue voci fino a ottenere un piano cliccabile — utile su un rapporto, una tesi o un contratto di decine di pagine. Il file salvato conserva testo, immagini e caratteri: viene riscritta soltanto la struttura dei segnalibri. Lettura e scrittura avvengono sul Suo dispositivo, il documento non viene mai trasmesso a un server.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Creare un sommario PDF gratis, in automatico — VellumPDF',
    description:
      'Rileva i titoli di un PDF da corpo e numerazione, propone una gerarchia modificabile e la scrive come segnalibri e pagina stampata. Gratuito, locale.',
    h1: 'Creare un sommario',
    resume:
      'VellumPDF analizza lo strato di testo di un PDF per individuarne i titoli: dimensione del carattere nettamente superiore al corpo del testo, grassetto, numerazione («1.», «1.2», «Articolo 3»), posizione in cima alla pagina. Ne risulta una gerarchia su due o tre livelli, interamente modificabile — rinominare, cambiare livello, eliminare, aggiungere una voce — prima di essere scritta nel documento come segnalibri cliccabili. Un’opzione aggiunge inoltre, all’inizio del file, una pagina di sommario stampata che elenca ogni titolo con il relativo numero di pagina, spostato del numero di pagine inserite. Analisi e scrittura avvengono interamente nel Suo browser.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Gestire gli allegati di un PDF gratis — VellumPDF',
    description:
      'Elenchi, estragga, aggiunga o rimuova i file integrati in un PDF (nome, peso, tipo, descrizione). Elaborazione interamente locale, senza invio.',
    h1: 'Allegati del PDF',
    resume:
      'VellumPDF legge il meccanismo di allegati di un PDF (lo stesso usato dalle fatture elettroniche o dai fascicoli legali per incorporare i propri annessi) e ne redige l’elenco: nome, peso, tipo e descrizione di ogni file. Ogni allegato si estrae singolarmente o tutti insieme in un archivio ZIP; nuovi file, di qualsiasi tipo, si aggiungono con un semplice trascinamento, e un allegato esistente si rimuove con un clic. Nulla viene inviato a un server: lettura e scrittura del PDF avvengono sul Suo dispositivo.',
  },
  {
    path: '/outils/inspecter',
    title: 'Controllare un PDF prima dell’invio, gratis — VellumPDF',
    description:
      'Oscuramento mal fatto, versioni precedenti, metadati, link traccianti, tracce di IA, script: un rapporto prima di inviare un PDF. Nulla lascia il dispositivo.',
    h1: 'Controllo prima dell’invio',
    resume:
      'Prima di inviare un PDF, VellumPDF indica in un solo rapporto ciò che il documento rivela all’insaputa di chi l’ha scritto, senza modificare nulla: testo ancora leggibile sotto un rettangolo nero, versioni precedenti conservate da un salvataggio incrementale e il testo che contenevano, metadati (autore, programma, date), link con tracciatori (parametri di campagna, identificativi di clic, link riscritti da un filtro di posta), residui tecnici di un assistente IA, JavaScript e azioni automatiche, testo invisibile o fuori pagina, allegati, campi di modulo, livelli opzionali, annotazioni e i loro autori, cifratura. Nessun punteggio «scritto da un’IA» viene calcolato. Ogni punto rimanda allo strumento VellumPDF che lo corregge, e il rapporto si scarica in PDF con l’impronta SHA-256 del file controllato. Il controllo avviene interamente nel suo browser: il documento non viene mai inviato.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Verificare l’accessibilità di un PDF gratis — VellumPDF',
    description:
      'Rapporto punto per punto: titolo, lingua, testo reale o scansione, tag, testi alternativi, contrasto, restrizioni. Nulla viene modificato né inviato.',
    h1: 'Controllo di accessibilità',
    resume:
      'VellumPDF legge un PDF e dice che cosa ne percepirà una persona cieca: il documento porta un titolo e ne chiede la visualizzazione, dichiara la propria lingua, contiene testo reale o soltanto l’immagine di una scansione, è dotato di tag per un lettore di schermo, le sue immagini hanno un testo alternativo, i suoi titoli sono gerarchizzati, i suoi campi modulo hanno una descrizione, il suo contrasto raggiunge il rapporto di 4,5:1 richiesto da WCAG 2.1, e le sue restrizioni consentono l’estrazione del testo a fini di accessibilità. Ogni punto rosso rimanda allo strumento VellumPDF che lo corregge, quando esiste; il rapporto si chiude con l’elenco di ciò che non verifica e si scarica in un file di testo. L’analisi avviene interamente nel Suo browser: il documento non viene mai trasmesso a un server.',
  },
  {
    path: '/outils/inventaire',
    title: 'Inventario PDF gratis, esportazione CSV/Excel — VellumPDF',
    description:
      'Depositi più PDF e ottenga una tabella riepilogativa (pagine, dimensione, formato, autore, cifratura, testo, allegati), esportabile in CSV o Excel. Locale.',
    h1: 'Inventario di PDF',
    resume:
      'VellumPDF analizza più PDF in una volta sola e ne ricava una tabella: numero di pagine, peso, formato di pagina, titolo, autore, data di creazione, presenza di cifratura, presenza di uno strato di testo e numero di allegati. La tabella si esporta in CSV o in una cartella di lavoro Excel, utile per classificare un lotto di documenti ricevuti o archiviati. Ogni file viene letto direttamente dal Suo browser, senza trasferimento verso un server.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Convertire un PDF in scala di grigi gratis — VellumPDF',
    description:
      'Converta un PDF a colori in scala di grigi per stampare a meno: risoluzione a scelta, anteprima prima/dopo. Elaborazione locale, nessun file inviato.',
    h1: 'Convertire un PDF in scala di grigi',
    resume:
      'VellumPDF toglie il colore a un documento PDF calcolando la luminanza percepita di ogni pixel, il metodo che preserva i contrasti originali: un logo verde e uno sfondo blu non finiscono nello stesso grigio. Sono proposte tre risoluzioni, da 150 dpi per la lettura a schermo a 300 dpi per una stampa professionale, con un’anteprima prima/dopo della prima pagina. Il documento prodotto è composto di immagini: il testo non è più selezionabile, e un riconoscimento dei caratteri permette di renderlo di nuovo ricercabile. La conversione è calcolata dal Suo browser, senza inviare il file a un server.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Rimuovere una filigrana da un PDF gratis — VellumPDF',
    description:
      'Rilevi le filigrane in sovraimpressione di un PDF — timbri, diciture «BOZZA», blocchi ripetuti — e le rimuova senza caricare nulla. Gratuito e in locale.',
    h1: 'Rimuovere una filigrana da un PDF',
    resume:
      'VellumPDF individua le filigrane sovrapposte a un documento PDF — annotazioni di timbro, artefatti contrassegnati, livelli denominati «Bozza» o «Filigrana», blocchi di disegno ripetuti in modo identico su quasi ogni pagina — e le asporta dal flusso di contenuto, senza rasterizzare né ricomprimere il resto del documento. Ogni elemento rilevato è presentato con il testo che mostra e le pagine interessate: Lei seleziona ciò che deve sparire e un’anteprima prima / dopo conferma il risultato prima del download. Il limite è dichiarato subito anziché nascosto: una filigrana fusa nell’immagine della pagina, come in qualsiasi documento digitalizzato, non è più un elemento separabile e questo strumento non la rimuoverà. L’analisi e la rimozione sono calcolate dal Suo browser, senza invio a un server, e lo strumento è destinato ai documenti di cui Lei detiene i diritti.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Firmare un PDF gratis con un certificato — VellumPDF',
    description:
      'Firmi un PDF con il Suo certificato (.p12/.pfx): firma PAdES calcolata nel Suo browser. Firma elettronica avanzata — mai qualificata secondo ZertES/eIDAS.',
    h1: 'Firmare con un certificato',
    resume:
      'Questo strumento firma un PDF con il certificato che Lei stesso fornisce — un file .p12 o .pfx protetto da password — analizzato interamente nel Suo browser tramite WebCrypto; la chiave privata e la password non lasciano mai la pagina e vengono cancellate dalla memoria dopo la firma. Il risultato è una vera firma crittografica PAdES-B-B, un CMS/SignedData distaccato in SHA-256 incorporato nel PDF, con una rappresentazione visibile opzionale sulla pagina scelta (nome, data, motivo, luogo). Una marca temporale RFC 3161 (PAdES-B-T) è disponibile come opzione, disattivata per impostazione predefinita: in tal caso viaggia solo un’impronta di 32 byte della firma verso un’autorità di marcatura temporale, inoltrata tramite vellumpdf.ch — mai il documento stesso. Con il Suo certificato, il risultato è una firma elettronica avanzata, non una firma qualificata ai sensi della legge svizzera ZertES o del regolamento europeo eIDAS: una firma qualificata richiede un certificato qualificato detenuto su un dispositivo sicuro — smart card, HSM o un prestatore di servizi fiduciari qualificato come Swisscom, SwissSign o QuoVadis — che un browser non può produrre a partire da un file .p12. Lo strumento è adatto a documenti interni, corrispondenza o contratti privi di un requisito di forma particolare, non ad atti per cui il diritto svizzero richiede la forma scritta.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Verificare la firma di un PDF gratis — VellumPDF',
    description:
      'Legge ogni firma di un PDF: firmatario, date, algoritmo, integrità del contenuto firmato — senza convalida della catena di certificazione. Locale, gratuito.',
    h1: 'Verificare una firma',
    resume:
      'VellumPDF individua ogni campo firma di un PDF e per ciascuno riporta: nome e organizzazione del firmatario letti dal certificato, l’autorità emittente, il periodo di validità del certificato, l’ora di firma indicata nel documento e, se presente, la marca temporale RFC 3161 con il nome dell’autorità di marcatura, oltre all’algoritmo di digest utilizzato. Lo strumento verifica se la firma crittografica corrisponde all’intervallo di byte firmato — cioè se il documento è rimasto intatto per quella firma — e segnala se sono stati aggiunti byte dopo tale intervallo, il che indica un documento modificato dopo la firma tramite aggiornamento incrementale, mai una falsificazione. Viene inoltre precisato il profilo di firma: PAdES oppure il vecchio formato PKCS#7. Limite dichiarato: un browser non dispone di un archivio di autorità fidate, quindi la catena di certificazione non può essere convalidata rispetto a un elenco di autorità riconosciute — lo strumento indica allora che la catena non ha potuto essere verificata, mai che è invalida. L’intero calcolo avviene sul Suo dispositivo, senza inviare il documento.',
  },
]

const pagesSeoItDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Note legali di VellumPDF — editore, hosting, diritto',
    description:
      'Chi pubblica VellumPDF, dove è ospitato il sito, che cosa accade ai Suoi documenti e quale diritto si applica. Editore con sede a Carouge, nel Canton Ginevra.',
    h1: 'Note legali',
    resume:
      'VellumPDF è pubblicato da DOGBE MULTISYSTEM, ditta individuale con sede a Carouge, nel Canton Ginevra. Questa pagina indica l’identità completa dell’editore, il suo indirizzo postale, il suo indirizzo di contatto, l’hosting del sito e il diritto applicabile. I documenti trattati con VellumPDF non vengono né trasmessi né conservati: sono ospitati unicamente i file del sito stesso.',
  },
  {
    path: '/conditions',
    title: 'Condizioni generali di VellumPDF — licenza Cabinet, diritto svizzero',
    description:
      'Che cosa comprende la licenza annuale VellumPDF Cabinet, come si rinnova e si disdice, che cosa garantisce l’editore. Diritto svizzero, foro a Ginevra.',
    h1: 'Condizioni generali',
    resume:
      'Le condizioni generali di vellumpdf.ch disciplinano l’utilizzo gratuito degli strumenti PDF e la licenza annuale VellumPDF Cabinet: contenuto della licenza, prezzi in franchi svizzeri incassati tramite Stripe, rinnovo annuale con disdetta possibile in ogni momento prima della scadenza e senza spese, consegna per via elettronica, limitazione della responsabilità all’importo della licenza e foro a Ginevra. L’editore è DOGBE MULTISYSTEM, impresa individuale con sede a Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — Strumenti PDF gratuiti, 100 % privati',
    description:
      'Strumenti PDF gratuiti e illimitati che funzionano nel Suo browser: unire, oscurare, firmare, OCR. I Suoi documenti non lasciano mai il dispositivo.',
    h1: 'Strumenti PDF gratuiti',
    resume:
      'VellumPDF è una suite di strumenti PDF il cui trattamento si svolge interamente nel browser dell’utente. Unione, divisione, conversione, riconoscimento del testo, oscuramento, firma, cifratura e modifica del testo esistente vengono eseguiti in locale: nessun file viene trasmesso, conservato o consultato da un server. Gli strumenti sono gratuiti, senza limiti di dimensione e senza obbligo di creare un account.',
  },
  {
    path: '/outils',
    title: 'Strumenti PDF gratuiti e locali — VellumPDF',
    description:
      'Organizzare, convertire, modificare, proteggere e ottimizzare i Suoi PDF. Ogni strumento funziona nel browser: nessun caricamento, nessuna attesa, nessun account.',
    h1: 'Tutti gli strumenti, zero compromessi.',
    resume:
      'La suite copre l’organizzazione delle pagine, la conversione, la modifica, la protezione e l’ottimizzazione dei documenti PDF. Ogni strumento viene eseguito localmente nel browser, senza caricamento né iscrizione.',
  },
  {
    path: '/tarifs',
    title: 'Prezzi — gratuito per tutti, licenza per gli studi — VellumPDF',
    description:
      'Gli strumenti sono gratuiti e illimitati. VellumPDF Cabinet aggiunge l’attestazione di trattamento locale, l’installazione sulla rete interna e il supporto scritto.',
    h1: 'Gratuito per Lei. A pagamento per chi deve dimostrarlo.',
    resume:
      'Tutti gli strumenti di VellumPDF sono gratuiti, senza quote e senza account, perché il trattamento avviene sul dispositivo dell’utente e non genera alcun costo di server. L’offerta a pagamento, destinata alle organizzazioni soggette al segreto professionale, fornisce un’attestazione scritta di trattamento locale per il registro nLPD o GDPR, una versione installabile sulla rete interna, l’immagine grafica del cliente e un supporto scritto.',
  },
  {
    path: '/confidentialite',
    title: 'Privacy: perché i Suoi file non partono mai — VellumPDF',
    description:
      'VellumPDF tratta i PDF nel Suo browser. Nessun caricamento, nessun server, nessuna conservazione. Verificabile in dieci secondi nella scheda Rete.',
    h1: 'I Suoi documenti non ci riguardano.',
    resume:
      'Gli strumenti di VellumPDF sono scritti in JavaScript e WebAssembly, eseguiti dal browser dell’utente. Il programma viaggia fino all’utente, mai il contrario: il documento resta sul suo dispositivo. Questa architettura elimina qualsiasi trasferimento di dati verso terzi e può essere verificata osservando la scheda Rete degli strumenti di sviluppo durante un trattamento.',
  },
  {
    path: '/attestation',
    title: 'Scheda di trattamento PDF per il registro nLPD / GDPR — VellumPDF',
    description:
      'Generi gratuitamente una scheda che descrive il trattamento locale dei Suoi PDF, da inserire nel Suo registro. Prodotta nel browser, in pochi secondi.',
    h1: 'Un registro merita una risposta.',
    resume:
      'Questa pagina produce una scheda di trattamento che descrive l’utilizzo di VellumPDF: operazioni eseguite in locale, nessun destinatario, nessun trasferimento fuori dalla Svizzera, nessuna conservazione. Il documento viene generato nel browser e può essere inserito nel registro delle attività di trattamento. Descrive il funzionamento dello strumento e non costituisce né una consulenza legale né una certificazione.',
  },
  {
    path: '/faq',
    title: 'Domande frequenti — VellumPDF',
    description:
      'I Suoi file vengono inviati a un server? È davvero gratuito? L’oscuramento è definitivo? Le risposte, senza giri di parole.',
    h1: 'Tutto ciò che si chiede.',
    resume:
      'Le risposte alle domande più frequenti sul trattamento locale, la gratuità, i limiti di dimensione, il funzionamento offline, l’oscuramento definitivo e il riconoscimento del testo senza servizi terzi.',
  },
  {
    path: '/metiers/avocats',
    title: 'Strumenti PDF per studi legali e notarili — VellumPDF',
    description:
      'Oscurare un atto, confrontare due contratti, firmare un documento senza che nulla lasci lo studio. Trattamento locale, compatibile con il segreto professionale.',
    h1: 'Il segreto professionale non si esternalizza.',
    resume:
      'Gli studi che utilizzano una suite PDF online classica affidano gli atti dei propri clienti a un fornitore terzo, il che costituisce un trattamento di dati da documentare. VellumPDF esegue l’oscuramento, l’unione di fascicoli, il confronto tra versioni e la firma direttamente sulla postazione di lavoro, eliminando questo trattamento da parte di terzi. VellumPDF non è una consulenza legale né una certificazione e non sostituisce il registro dello studio.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Strumenti PDF per fiduciarie e studi contabili — VellumPDF',
    description:
      'Elaborare cinquanta fatture in un colpo solo, riconoscere il testo dei giustificativi, archiviare — senza che i dati finanziari dei Suoi clienti lascino lo studio.',
    h1: 'I conti dei Suoi clienti restano da Lei.',
    resume:
      'Le fiduciarie gestiscono grandi volumi di documenti nominativi e finanziari. VellumPDF consente l’elaborazione in blocco, il riconoscimento del testo, la compressione e l’estrazione di pagine sulla postazione di lavoro, senza caricamento verso un fornitore. VellumPDF non fornisce né consulenza legale né certificazione.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'Strumenti PDF per servizi risorse umane e salari — VellumPDF',
    description:
      'Buste paga, certificati di lavoro, dossier di candidatura: oscuri, corregga e protegga senza inviare questi dati personali a un servizio online.',
    h1: 'Il dossier RU più discreto è quello che non parte da nessuna parte.',
    resume:
      'I servizi risorse umane gestiscono dati personali sensibili. VellumPDF consente di oscurare un dossier, correggere un certificato di lavoro, dividere un lotto di buste paga e proteggere un invio, tutto sulla postazione di lavoro, senza trasmissione a un fornitore esterno.',
  },
  {
    path: '/metiers/sante',
    title: 'Strumenti PDF per studi medici e assicurazioni — VellumPDF',
    description:
      'Oscurare un referto prima dell’invio, rendere ricercabile un referto scansionato, assemblare un dossier — senza che alcun dato sanitario lasci lo studio.',
    h1: 'Il segreto medico non si ferma alla porta dello studio.',
    resume:
      'I dati sanitari sono tra i più sensibili. VellumPDF esegue l’oscuramento, il riconoscimento del testo, l’assemblaggio e la protezione dei documenti sul dispositivo del professionista, senza trasmissione a un servizio terzo. VellumPDF non fornisce alcun parere medico né certificazione.',
  },
  {
    path: '/etude',
    title: 'Dove vanno i vostri PDF? Misurazione di rete — VellumPDF',
    description:
      'Abbiamo caricato lo stesso PDF su iLovePDF, PDF2Go e PDF24 registrando il traffico di rete. Risultato: il file parte al caricamento, verso server tedeschi.',
    h1: 'Dove vanno i vostri PDF?',
    resume:
      'Misurazione di rete condotta il 29 agosto 2026 dalla Svizzera. Uno stesso PDF di test sintetico è stato caricato nello strumento di compressione di più servizi PDF online, in un browser che registra ogni richiesta in uscita. Risultati: iLovePDF trasmette il file ad api110.ilovepdf.com (OVH, Germania) già al caricamento, prima di qualsiasi clic; PDF2Go a www12.pdf2go.com (Hetzner, Norimberga) con una richiesta simultanea a Microsoft Clarity; PDF24 a filetools14.pdf24.org (Hetzner, Norimberga) nonostante la dicitura « Secure ». Smallpdf non ha potuto essere misurato con questo metodo e non viene giudicato. VellumPDF, nello stesso test, non emette alcuna richiesta di rete: l’elaborazione avviene sul dispositivo. La cancellazione annunciata avviene dopo la trasmissione, non al suo posto.',
  },
  {
    path: '/alternatives',
    title: 'Alternativa a iLovePDF, Smallpdf e Adobe, senza caricare — VellumPDF',
    description:
      'Le stesse operazioni — unire, comprimere, convertire, firmare — ma i vostri file non lasciano mai il dispositivo. Confronto onesto con le suite PDF online.',
    h1: 'Gli stessi strumenti. Un altro percorso per i vostri file.',
    resume:
      'Questa pagina confronta VellumPDF con le suite PDF online iLovePDF, Smallpdf, Adobe Acrobat online e PDF24. La differenza non è la qualità ma l’architettura: questi servizi caricano il file sui loro server e lo cancellano dopo un certo tempo, mentre VellumPDF esegue l’elaborazione nel browser, sul dispositivo, senza trasmissione. Le conseguenze: nessun account, nessuna quota, nessuna filigrana, funzionamento offline — verificabile semplicemente staccando la connessione.',
  },
  {
    path: '/bourse',
    title: 'Dossier per borsa di studio in PDF: oscurare, unire, depositare — VellumPDF',
    description:
      'Un estratto conto dice più del saldo richiesto. Oscuri ciò che non è chiesto, riunisca i documenti di ciascuno in un solo PDF, rispetti il termine. Gratuito.',
    h1: 'Per una borsa di studio si mostra prima il proprio conto in banca.',
    resume:
      'Borsa di studio, sussidio per l’alloggio, aiuto cantonale: il modulo chiede solo un saldo o una riga, ma per dimostrarlo esige un estratto conto completo, l’avviso di tassazione dei genitori, a volte una sentenza di divorzio. I documenti arrivano da più persone, in più formati, entro un termine cantonale che non si prolunga. Questi tre casi si risolvono nel browser, senza account e senza limiti — e nulla di tutto ciò lascia il Suo dispositivo.',
  },
  {
    path: '/memoire',
    title: 'Depositare la tesi in PDF/A: unire, numerare, convertire — VellumPDF',
    description:
      'Corpo, allegati, dichiarazione firmata: un solo file, una paginazione continua, un indice esatto e il PDF/A richiesto dalla biblioteca. Gratuito, senza account.',
    h1: 'La tesi va depositata domani mattina, in un solo PDF/A.',
    resume:
      'Il corpo del testo, gli allegati, la dichiarazione di autenticità firmata e l’attestato di stage scansionato: quattro parti nate in momenti diversi, da riunire in un unico file prima dell’invio. La segreteria o la biblioteca chiedono spesso un PDF/A per l’archiviazione, una paginazione continua e un sommario che corrisponda alle pagine reali — tre esigenze che un programma di videoscrittura non gestisce da solo. Qui tutto avviene nel browser, senza account e senza invio a un server.',
  },
  {
    path: '/logement',
    title: 'Dossier di locazione in PDF: un solo file, pronto da rinviare — VellumPDF',
    description:
      'Documento d’identità fotografato storto, dieci agenzie da servire, un limite di dimensione per e-mail. Raddrizzi, riunisca, oscuri il non richiesto. Gratuito.',
    h1: 'Un dossier di locazione si prepara una volta, parte dieci volte.',
    resume:
      'In Svizzera lo stesso dossier di locazione viene inviato a più agenzie immobiliari in pochi giorni: carta d’identità, buste paga, estratto dell’ufficio esecuzioni, talvolta un’attestazione del datore di lavoro. Questi documenti sono sensibili, devono stare in un unico PDF sotto una dimensione precisa e si preparano una volta per tutte anziché a ogni invio. Tre momenti concreti, risolti nel browser — i Suoi documenti non vanno da nessuna parte.',
  },
  {
    path: '/candidature',
    title: 'Dossier di candidatura in PDF: troppo pesante, rifiutato, da unire — VellumPDF',
    description:
      'Il portale rifiuta il Suo dossier? Comprima, divida sotto il limite, riunisca i documenti in un solo PDF e oscuri ciò che non è richiesto. Gratuito, senza account.',
    h1: 'Il portale rifiuta il Suo dossier alle 23.40.',
    resume:
      'Candidatura, borsa di studio, ammissione, domanda di stage o di alloggio: tre rifiuti tornano di continuo sulle piattaforme di deposito — il file è troppo grande, è accettato un solo PDF mentre i documenti sono molti, oppure si chiede di oscurare le informazioni non richieste. VellumPDF risolve tutti e tre nel browser, senza account e senza limiti: compressione, divisione sotto una soglia misurata e non stimata, unione nell’ordine richiesto, numerazione delle pagine, oscuramento che toglie davvero il testo dal file prodotto e conversione in PDF/A quando il deposito lo impone. I giustificativi non lasciano il dispositivo.',
  },
  {
    path: '/etudiants',
    title: 'Strumenti PDF gratuiti per studenti, senza account — VellumPDF',
    description:
      'Comprimere una consegna pesante, unire tesi e allegati, rendere ricercabile un corso scansionato. Gratuito, senza iscrizione: i file restano sul Suo dispositivo.',
    h1: 'La consegna di mezzanotte non dovrebbe dipendere da un server.',
    resume:
      'VellumPDF riunisce strumenti PDF gratuiti, senza account, senza limiti giornalieri e senza filigrana, pensati per le situazioni reali di uno studente: una consegna che rifiuta un file troppo pesante, allegati da montare la sera prima, una dispensa scansionata in cui la ricerca non funziona. Il trattamento avviene nel browser, il che spiega l’assenza di limiti: non c’è alcun server da finanziare. Tesi, appunti e contratto di stage restano sul dispositivo dello studente.',
  },
  {
    path: '/ecoles',
    title: 'Strumenti PDF per scuole e insegnanti, senza caricamento — VellumPDF',
    description:
      'Anonimizzare un compito, stampare due pagine per foglio, comporre un dossier di un allievo. Nulla da installare, nessun dato degli allievi lascia la macchina.',
    h1: 'I compiti dei Suoi allievi non devono lasciare l’istituto.',
    resume:
      'VellumPDF mette strumenti PDF a disposizione di un istituto scolastico senza installare nulla sulle postazioni: basta un browser aggiornato, anche su macchine bloccate. I documenti degli allievi — pagelle, certificati, dossier d’iscrizione, valutazioni — vengono trattati localmente, il che elimina il trasferimento a un fornitore e quindi il responsabile del trattamento da iscrivere nel registro. Gli strumenti sono gratuiti e senza limiti; la licenza Cabinet aggiunge un’attestazione scritta e un’installazione sulla rete interna.',
  },
  ...outilsSeoItDraft,
  {
    path: '/rectangle-noir',
    title: 'Che cosa nasconde il Suo PDF: il rettangolo nero non nasconde nulla — VellumPDF',
    description:
      'Depositi un PDF oscurato con un rettangolo nero: VellumPDF mostra nel browser il testo ancora leggibile sotto. Gratuito, senza account, senza invio.',
    h1: 'Il rettangolo nero non nasconde nulla.',
    resume:
      'Un rettangolo nero posato su un nome, un voto o un importo non toglie il testo dal file: è un disegno aggiunto sopra, eseguito dopo il testo, che resta selezionabile e copiabile sotto. Questa pagina lo dimostra sul Suo documento: rileva le zone scure, verifica sull’immagine renderizzata che siano davvero opache, poi mostra il testo che vi si nasconde ancora. L’analisi è calcolata dal browser, senza invio a un server, e il risultato rimanda all’oscuramento che elimina davvero lo strato di testo.',
  },
]

/**
 * Métadonnées allemandes et italiennes — mêmes chemins canoniques que
 * `pagesSeo` (les slugs ne changent pas d'une langue à l'autre) ; le préfixe
 * /de ou /it est ajouté automatiquement par `withLang` au rendu, jamais
 * stocké dans `path` ici.
 */
const outilsSeoEnDraft: PageSeoDraft[] = [
  {
    path: '/outils/lire',
    title: 'Open a PDF online, free and without uploading — VellumPDF',
    description:
      'Free PDF viewer that opens your documents in the browser: zoom, rotation, search, printing, password. No file is ever sent to a server.',
    h1: 'Open a PDF',
    resume:
      'VellumPDF opens a PDF document directly in the browser, with no software to install and no account to create: pages shown one at a time, navigation thumbnails, zoom, fit to width or whole page, view rotation, and full-text search across the document. Password-protected files open once you type the password, and the original document can be printed or downloaded as is. Opening and display are computed by your own device: the file is never uploaded, stored, or read by a server.',
  },
  {
    path: '/outils/formulaire',
    title: 'Fill PDF Form Online Free, No Upload — VellumPDF',
    description:
      'Complete the fields of a PDF form in your browser, then lock your answers. Your personal data never leaves your device.',
    h1: 'Fill in a PDF form',
    resume:
      'VellumPDF opens the fields of a PDF form — text, checkboxes, radio buttons, dropdown lists — and lets you complete them directly in the browser. An option then locks the answers, so the document you send can no longer be altered. Government forms, contracts, HR questionnaires: what you type stays on your device, and no server ever sees it.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Edit PDF Text Online Free, No Upload — VellumPDF',
    description:
      'Correct the text already written in a PDF: click a passage and rewrite it. The old text is genuinely removed from the file. Free, in your browser.',
    h1: 'Edit the text in a PDF',
    resume:
      'VellumPDF lets you correct the existing text of a PDF document with no software to install. Every detected passage becomes editable: you click it, you rewrite it, and the original text is deleted from the file produced rather than simply covered over. Processing happens entirely in your browser: the document is never sent to a server.',
  },
  {
    path: '/outils/caviarder',
    title: 'Redact PDF Free, Permanently, No Upload — VellumPDF',
    description:
      'Hide a confidential passage in a PDF: the text is destroyed inside the file, not covered with a black box. Local processing, free and unlimited.',
    h1: 'Redact a PDF',
    resume:
      'VellumPDF’s redaction genuinely removes the hidden content from the file produced, unlike a black rectangle drawn on top, whose text remains copyable. After processing, the redacted passage can no longer be extracted, which you can verify with a simple copy and paste. Everything happens on your device.',
  },
  {
    path: '/outils/ocr',
    title: 'OCR PDF Free Online, No Upload — VellumPDF',
    description:
      'Recognize the text in a scan and get a searchable PDF. The recognition engine runs in your browser: no third-party service, no upload.',
    h1: 'Text recognition (OCR)',
    resume:
      'VellumPDF turns a scanned document into reusable text and produces a searchable PDF that keeps the original layout. The optical character recognition engine runs in the browser and handles more than a hundred languages, Greek, Cyrillic, Arabic and Chinese included. The site’s languages are served from our own domain, the others download their model once from the Tesseract project’s public repository: no artificial intelligence service is called, and the document never leaves your device.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Unlock PDF Free, Remove Password — VellumPDF',
    description:
      'Remove the password and restrictions from a PDF you legitimately have access to. Local processing, with no upload.',
    h1: 'Unlock a PDF',
    resume:
      'This tool removes the encryption and restrictions from a PDF document whose password you know, or to which you are entitled. The operation runs in your browser, without the file being sent to a server.',
  },
  {
    path: '/outils/fusionner',
    title: 'Merge PDF Files Free, No Upload — VellumPDF',
    description:
      'Combine PDFs, JPG or PNG images and Word or Excel files into a single PDF, in the order you choose. Free, unlimited, no account, and nothing leaves your device.',
    h1: 'Merge PDF files',
    resume:
      'Drop several documents, put them in order, and get a single PDF. There is no imposed size limit, no queue and no account to create, because the assembly is done by your own machine.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Convert PDF to PDF/A Free, for Archiving — VellumPDF',
    description:
      'PDF/A-2B conversion for long-term archiving, in two modes: conforming (ISO 19005-2, validated with veraPDF) or faithful, text preserved. Processing entirely local.',
    h1: 'Convert to PDF/A',
    resume:
      'VellumPDF prepares a document for long-term archiving in the PDF/A-2B format, in either a conforming mode — rasterised pages, ISO 19005-2 conformance validated with veraPDF — or a faithful mode, which preserves the text without guaranteeing conformance. The conversion runs on your device, and no file is ever sent to a server.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Assemble PDF Dossier Free, Locally — VellumPDF',
    description:
      'Bring your documents into one PDF: cover page, contents, page numbers, bookmarks and the portal’s size limit. Nothing leaves your device.',
    h1: 'Assemble a dossier',
    resume:
      'VellumPDF assembles the documents of an application, grant or rental file into a single document: each one is converted to PDF — a PDF, a phone photo, a Word, Excel or PowerPoint file — then placed in the order you choose, behind a cover page and, beyond two documents, a contents page giving each one’s real page number. Pages are numbered, a bookmark is set for every document, and the title is written into the metadata. A portal profile then applies its constraint: if the file exceeds the maximum size on record, VellumPDF compresses it in steps and says which step it settled on; if a required document is missing, it refuses to produce anything until you explicitly ask for it. Every portal requirement shown carries the address of the page where it was read and the date it was checked. Everything happens in your browser: no document is sent to a server.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Split PDF Pages in Half, Free and Private — VellumPDF',
    description:
      'Separate the double pages of a scanned book or notebook into single pages. Left/right or top/bottom, text intact, no upload.',
    h1: 'Split pages in half',
    resume:
      'A book or notebook scanned open gives a PDF page that holds two pages. VellumPDF cuts each page into two halves, left and right or top and bottom, in the reading order you choose, and can cut only landscape pages so a cover scanned on its own stays whole. No image is recomputed: each half keeps the original content, the text stays selectable and the file never leaves your device.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Optimize a PDF for the Web (Linearize), Free — VellumPDF',
    description:
      'Linearize a PDF so its first page shows on a website before the download finishes. Lossless, and the file never leaves your device.',
    h1: 'Optimize a PDF for the web',
    resume:
      'A PDF published on a website is often downloaded in full before the first page appears. Linearization, also called “Fast Web View”, reorders the file so the viewer shows the first page from its first bytes. VellumPDF applies it with qpdf, running in your browser, and compacts the file along the way without touching the content, text or bookmarks.',
  },
  {
    path: '/outils/compresser',
    title: 'Compress PDF Free, No Upload — VellumPDF',
    description:
      'Reduce the size of your PDFs with the quality level of your choice. Local processing, free and with no size limit.',
    h1: 'Compress a PDF',
    resume:
      'VellumPDF reduces the weight of a document by recompressing oversized images while the text stays selectable, or by rasterizing its pages at the quality you choose. Processing happens on your device, which removes both the upload time and the usual size ceilings.',
  },
  {
    path: '/outils/diviser',
    title: 'Split PDF Free by Page Ranges, No Upload — VellumPDF',
    description:
      'Split a PDF by page ranges, page by page, in regular batches or into odd and even pages. Local processing, free and unlimited.',
    h1: 'Split a PDF',
    resume:
      'VellumPDF cuts a PDF document into several separate files according to the page ranges you specify, for example pages 1 to 3 in one file and 4 to 10 in another. Each range produces a clean PDF, ready to download immediately. The split is computed in your browser, without the document being transferred to a server.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Extract PDF Pages Free, No Upload — VellumPDF',
    description:
      'Select the pages worth keeping in a long PDF and export them as a new document. Fully local processing: no file passes through a server.',
    h1: 'Extract pages from a PDF',
    resume:
      'This tool lets you pick only the useful pages out of a PDF document, however long it is, and export them as a new file. The selection is made visually, page by page, before export. The extraction is computed by your browser, with no prior upload of the original document.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Delete PDF Pages Free, No Upload — VellumPDF',
    description:
      'Choose the pages to remove from a PDF; the remaining pages keep their order. Local processing, free and unlimited, with no file transfer.',
    h1: 'Delete pages from a PDF',
    resume:
      'This tool shows the pages of a PDF document and lets you tick the ones to remove, whether that is a single page or several ranges. The remaining pages keep their original order in the file produced. The deletion is computed in your browser, with no prior upload of the document.',
  },
  {
    path: '/outils/organiser',
    title: 'Reorder PDF Pages Free, Visual Preview — VellumPDF',
    description:
      'Show every page of a PDF as a thumbnail, move them forward or back, or delete the ones you no longer need. Nothing leaves your device.',
    h1: 'Organize the pages of a PDF',
    resume:
      'VellumPDF shows each page of a PDF document as a thumbnail: two buttons move it before or after its neighbour, another removes it, and a removed page can be restored until export. The visual preview means you never have to guess a page’s content from its number alone. The rearrangement is computed locally, in your browser.',
  },
  {
    path: '/outils/pivoter',
    title: 'Rotate PDF Pages Free, 90-270° — VellumPDF',
    description:
      'Straighten a sideways scan or an upside-down page: rotate the whole document or only the pages you choose. Free, local, in seconds.',
    h1: 'Rotate a PDF',
    resume:
      'This tool rotates the pages of a PDF by 90, 180 or 270 degrees, across the whole document or on a selection of pages only — useful after a badly oriented scan. The rotation applies instantly in the browser and the file produced is ready to download. Nothing is sent to a server.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Resize PDF Free to A4, Letter or A3 — VellumPDF',
    description:
      'Bring every page of a PDF to the same size — A0 to A6, Letter or made to measure — or to a free scale. Local processing, free, no upload.',
    h1: 'Resize a PDF',
    resume:
      'VellumPDF scales every page of a PDF document so they share a single format, chosen among the common sizes or set manually — useful before printing a document made of mismatched pages. The content of each page is repositioned so it stays readable in the new format. The computation happens in your browser, with no transfer to a server.',
  },
  {
    path: '/outils/livret',
    title: 'PDF Booklet Maker Free, 2-up or 4-up — VellumPDF',
    description:
      'Place two or four pages of a PDF on each sheet, to print a document using less paper. Local processing, free and unlimited.',
    h1: 'Create a booklet',
    resume:
      'This tool groups two or four pages of a PDF document onto each printed sheet, in the order suited to booklet binding. The number of sheets needed for printing falls accordingly. The layout is computed in your browser, without the document being sent to a server.',
  },
  {
    path: '/outils/poster',
    title: 'PDF Poster Printer Free, Multi-Page — VellumPDF',
    description:
      'Split a PDF page across a grid of A4, A3 or Letter sheets to print and glue together, with overlap and cutting guides. Local processing, free.',
    h1: 'Print as a poster',
    resume:
      'VellumPDF enlarges a PDF page and spreads it across several A4, A3 or Letter sheets, to be assembled after printing into a large-format poster — handy without a large-format printer on hand. An adjustable overlap between sheets makes gluing easier, and optional cutting marks show where to trim and how each sheet fits. The computation happens in your browser, with no document sent to a server.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Prepare PDF for Print Free, Bleed Marks — VellumPDF',
    description:
      'Add bleed, crop marks and registration marks to a PDF before sending it to a print shop. TrimBox and BleedBox are set automatically. Local, free.',
    h1: 'Prepare for the print shop',
    resume:
      'This tool adds what a professional print shop expects to a PDF document: bleed of the chosen width, crop marks at every page corner, and optionally registration marks and a color bar. The TrimBox and BleedBox of the file are set automatically, alongside the enlarged MediaBox. The whole computation happens in your browser, with no document transmitted to an online service.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Convert a PDF to PNG or JPG images, free — VellumPDF',
    description:
      'Export every page of a PDF as a PNG or JPG image, at the quality level you choose, bundled in a ZIP archive. Local conversion, free of charge.',
    h1: 'PDF to images',
    resume:
      'VellumPDF turns each page of a PDF into a PNG or JPG image file, with three quality levels available depending on the intended use, from quick sharing to printing. The result is delivered as a ZIP archive, ready to download. The conversion runs in your browser, without going through an online conversion server.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Extract PDF Images Free — VellumPDF',
    description:
      'Recover every image embedded in a PDF, each exported as a separate file inside a ZIP archive. Local processing, free and unlimited.',
    h1: 'Extract the images from a PDF',
    resume:
      'This tool walks through a PDF document and recovers every image embedded in it, exporting each one as a separate file rather than leaving it trapped inside the document. The extracted images are bundled into a ZIP archive, ready to download. The extraction runs in your browser, with no transmission of the PDF to a server.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'JPG/PNG to PDF Converter Free — VellumPDF',
    description:
      'Assemble several JPG and PNG photos or scans into one PDF document, in the order you choose. Free, unlimited, processed locally.',
    h1: 'Images to PDF',
    resume:
      'This tool assembles several image files, JPG or PNG, into a single, properly ordered PDF document — handy for sending a series of photos or scans as one file. You drop your images, adjust their order, and get the PDF. Everything happens in your browser, with no transfer to a third-party service.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'PDF to Text Converter Free, .txt File — VellumPDF',
    description:
      'Recover all the text contained in a PDF, page by page, in a reusable .txt file. Local extraction, without sending the document online.',
    h1: 'PDF to text',
    resume:
      'VellumPDF extracts the text of a PDF document and returns it as a .txt file organized page by page, ready to reuse in a word processor or another tool. The extraction relies on the text actually present in the file, with no external artificial intelligence service involved. Processing happens entirely in your browser.',
  },
  {
    path: '/outils/compter-mots',
    title: 'PDF Word Counter: Count Words in a PDF Free — VellumPDF',
    description:
      'Count the words and characters (with or without spaces) in a PDF, page by page or over a page range. Free, no sign-up, nothing is uploaded.',
    h1: 'Count the words in a PDF',
    resume:
      'VellumPDF counts the words in a PDF, its characters with and without spaces and its pages, and estimates reading and speaking time. The count is shown page by page and can be limited to a page range, to leave out the title page or the bibliography of a thesis. A word is counted as in a word processor, and Chinese, Japanese or Thai text is split into words by the browser’s dictionary. The PDF is read in your browser and sent nowhere.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'PDF to Markdown Converter Free — VellumPDF',
    description:
      'Turn a PDF into structured Markdown: headings are inferred from the font sizes in the document. Local processing, free, no upload.',
    h1: 'PDF to Markdown',
    resume:
      'VellumPDF analyzes the formatting of a PDF — font sizes, visual hierarchy — to infer a heading structure and produce a properly organized Markdown file, rather than one undifferentiated block of plain text. The result can be reused directly in a documentation editor or a static site generator. The conversion happens entirely in your browser.',
  },
  {
    path: '/outils/assistant',
    title: 'Summarize PDF Free, Ask Questions — VellumPDF',
    description:
      'Summarize a PDF, ask it a question, or translate a passage: a small language model that runs on your device, without sending the document.',
    h1: 'Local PDF assistant',
    resume:
      'VellumPDF downloads a small language model once, in your browser, which then answers entirely on your device: summary, answer to a question, extraction of dates and amounts, translation of a passage. The document is never sent to a server; only the model, whose size is announced before the click that downloads it, comes from another site. The quality remains that of a small model, not a lawyer.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Send a PDF from Phone to Computer, No Upload — VellumPDF',
    description:
      'Send a PDF or a scan from your phone to your computer by scanning a QR code: the file goes straight from one device to the other, with no server and no email.',
    h1: 'Phone to computer',
    resume:
      'VellumPDF shows a QR code on one device; the other scans it with its camera, and the two browsers open a direct connection (WebRTC) through which files travel both ways. Only two small pairing messages, encrypted with a key our server never sees, pass through vellumpdf.ch. Every received file is checked against its SHA-256 checksum. Same Wi-Fi recommended: some networks block direct connections.',
  },
  {
    path: '/outils/editer',
    title: 'Annotate PDF Online Free: Highlight, Draw — VellumPDF',
    description:
      'Add text, highlight a passage, draw freehand or stamp an image onto a PDF, directly in the browser. Free, with nothing to install.',
    h1: 'Annotate a PDF',
    resume:
      'This tool lets you write on a PDF as you would with a pen: add text at a precise spot, highlight a passage, draw a freehand line or stamp an image. There is no software to install; the annotation happens on screen. The annotated document is generated in your browser, without going through a server.',
  },
  {
    path: '/outils/filigrane',
    title: 'Add Watermark to PDF Free, Online — VellumPDF',
    description:
      'Apply a text or image watermark to the pages of a PDF: position, tiling, size, opacity, angle, color and font. Local, free and unlimited.',
    h1: 'Add a watermark',
    resume:
      'VellumPDF applies a text or image watermark (a logo, a stamp) across every page of a PDF document or the pages you choose, with full control over position or tiling, size, opacity, angle, color, font and layer, over or under the content. Useful for marking a draft or a confidential exhibit before circulating it. The watermark is burned in inside your browser, with no upload of the document.',
  },
  {
    path: '/outils/superposer',
    title: 'Overlay Two PDFs Free, Letterhead — VellumPDF',
    description:
      'Apply a second PDF above or below every page of the first: letterhead, page background or frame. Local processing, free of charge.',
    h1: 'Overlay two PDFs',
    resume:
      'VellumPDF applies a second PDF document onto every page of the first, above or below depending on your choice, to reproduce the effect of pre-printed letterhead, a page background or a decorative frame. The operation covers every page of the main document in one pass. Both files are processed in your browser, with nothing sent to a server.',
  },
  {
    path: '/outils/numeroter',
    title: 'Add PDF Page Numbers Free — VellumPDF',
    description:
      'Add page numbering to a PDF: six positions, custom format, font, color, margin and facing pages. Free and local.',
    h1: 'Number the pages',
    resume:
      'This tool adds page numbers to a PDF document, with six positions at the top or bottom, a customizable format, font, color, margin, adjustable first and last pages, and a facing-pages mode — the way a professional printer would do it. The numbering is computed and inserted directly in your browser. No file is sent to a server.',
  },
  {
    path: '/outils/signer',
    title: 'Sign PDF Online Free, No Printing — VellumPDF',
    description:
      'Draw your signature with a mouse or a finger and place it precisely on the page of a PDF, with no printing and no scanning. Free, processed locally.',
    h1: 'Sign a PDF',
    resume:
      'VellumPDF lets you draw your handwritten signature directly on screen and position it precisely on a PDF document, replacing the usual print, sign, and scan again cycle. The signature is embedded into the file inside your browser. The document never passes through an external server.',
  },
  {
    path: '/outils/qr-facture',
    title: 'Swiss QR-Bill Generator, Free and No Upload — VellumPDF',
    description:
      'Create a Swiss QR-bill or add the payment part to your PDF invoice: IBAN, QR-IBAN, QR or RF reference. Free, and nothing is sent anywhere.',
    h1: 'Swiss QR-bill',
    resume:
      'VellumPDF creates the payment part of a Swiss QR-bill, receipt and QR code included, following the Swiss Payment Standards: structured addresses, a checked IBAN or QR-IBAN, a 27-digit QR reference or an “RF” creditor reference computed from your invoice number, and an optional amount in CHF or EUR. It is added to your PDF invoice or forms a page of its own. Your bank details never leave your device.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Swiss Invoice Generator with QR-bill, Free — VellumPDF',
    description:
      'Create a Swiss invoice online: items, 8.1 % VAT, total, and the QR-bill payment part at the bottom of the page. Free, no sign-up, nothing uploaded.',
    h1: 'Swiss invoice generator with QR-bill',
    resume:
      'VellumPDF creates a complete Swiss invoice as a PDF: your details in the header, the customer’s address in the window of a C5 envelope, a table of items, VAT calculated by rate (8.1 %, 3.8 %, 2.6 % or 0 %), the total rounded to 5 centimes if you wish, and the QR-bill payment part at the bottom of the last page, in line with the Swiss Payment Standards. The reference is derived from the invoice number. The invoice can be written in English, French, German or Italian, and everything is calculated in your browser.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Create a fillable PDF form for free — VellumPDF',
    description:
      'Turn a PDF into a fillable form: text, checkboxes, lists, dates, signature. Automatic field detection, without uploading the file.',
    h1: 'Create a PDF form',
    resume:
      'VellumPDF turns a PDF, or a blank page, into a form people fill in on screen: single- or multi-line text fields, checkboxes, single-choice buttons, drop-down lists, date fields and signature areas. One button finds the runs of underscores or dots, the lines, the small boxes and the empty frames of a printable form on its own, and names each field after its label. Every field can be set: name, required, tooltip, default value, text size, maximum length, one character per box. The result is a standard PDF form that Acrobat Reader, macOS Preview or web browsers can fill in; the document never leaves the device.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Edit PDF Metadata Free, Online — VellumPDF',
    description:
      'View, edit or clear the title, author, subject, keywords and XMP metadata of a PDF before circulating it. Local processing, free.',
    h1: 'PDF metadata',
    resume:
      'This tool displays the metadata of a PDF document — title, author, subject, keywords — and lets you correct or erase it before sharing the file, for example to remove an author name or a piece of software left there by accident. The change is made in your browser, with no transmission of the document to a third party.',
  },
  {
    path: '/outils/proteger',
    title: 'Password Protect PDF Free, AES-256 — VellumPDF',
    description:
      'Encrypt a PDF with a password using AES-256, and restrict printing, copying or editing if needed. Runs locally, with no file upload.',
    h1: 'Protect a PDF',
    resume:
      'VellumPDF encrypts a PDF document with a password, following the AES-256 standard, and shows the strength of the chosen password in real time as you type. Once protected, the file no longer opens without that password. The encryption is computed in your browser: neither the document nor the password is sent to a server.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Sanitize PDF Free of JavaScript — VellumPDF',
    description:
      'Removes embedded JavaScript, actions triggered on opening and actions attached to links inside a PDF. Local processing, free, no upload.',
    h1: 'Sanitize a PDF',
    resume:
      'VellumPDF inspects a PDF document and removes the embedded JavaScript code, the actions scheduled to run when the file opens, and those attached to clickable links — mechanisms that are sometimes used for malicious purposes. The visible content of the document is left untouched; only these active elements are removed. The analysis and the cleanup happen directly in your browser.',
  },
  {
    path: '/outils/comparer',
    title: 'Compare PDF Files Free — VellumPDF',
    description:
      'Drop two versions of the same document and spot what changed, word by word in text mode or pixel by pixel in visual mode. Local, free comparison.',
    h1: 'Compare two PDFs',
    resume:
      'This tool compares two versions of a PDF document and reports what was added, changed or deleted, with two reading modes: a word-by-word comparison for the text, and a pixel-by-pixel comparison for the layout. The differences are highlighted directly on the pages. Both files are processed in your browser, with nothing sent to a server.',
  },
  {
    path: '/outils/lot',
    title: 'Batch Process PDFs Free — VellumPDF',
    description:
      'Apply the same watermark, rotation or compression to a whole batch of PDFs, then download everything as a single archive. Local processing.',
    h1: 'Batch processing',
    resume:
      'VellumPDF applies one and the same operation — watermark, rotation or compression — to several PDF documents at once, which saves repeating the same steps file by file. The result is delivered as a single archive, ready to download. Even with dozens of files, the processing stays local, in your browser.',
  },
  {
    path: '/outils/chaine',
    title: 'Build PDF Workflow Free, Reusable — VellumPDF',
    description:
      'Compose a recipe of steps (straighten, compress, number, PDF/A…) and apply it to dozens of files. Saved, exportable recipe. Local processing.',
    h1: 'Processing workflow',
    resume:
      'VellumPDF lets you compose a recipe, an ordered list of steps chosen among the application’s operations, then apply it to several PDF documents at once, rather than the single operation of batch processing. The recipe is saved in the browser, can be renamed, exported to a small shareable text file, and imported elsewhere. Every failed file is named along with the step that failed it, never mixed in with the successes. Processing, even across a hundred files, stays local, in your browser.',
  },
  {
    path: '/outils/rogner',
    title: 'Crop PDF Free, Live Preview — VellumPDF',
    description:
      'Trim the margins of a PDF across every page, with a live preview of the result before export. Free, unlimited, processed in your browser.',
    h1: 'Crop a PDF',
    resume:
      'This tool trims the margins of a PDF document across all of its pages, with a live preview showing the result before you confirm — handy for removing a useless scan edge or tightening a layout. The crop is computed in your browser. No file is sent to a server during the operation.',
  },
  {
    path: '/outils/aplatir',
    title: 'Flatten PDF Free: Forms, Annotations — VellumPDF',
    description:
      'Merge form fields and annotations into the content of the PDF to obtain a frozen, non-editable document. Local processing, free of charge.',
    h1: 'Flatten a PDF',
    resume:
      'VellumPDF merges the filled form fields and the annotations of a PDF with the page content, producing a frozen document where nothing can be changed or unticked by mistake — useful before archiving a completed form. The operation runs in your browser. The original file is never sent to a server.',
  },
  {
    path: '/outils/reparer',
    title: 'Repair Corrupted PDF Free — VellumPDF',
    description:
      'Rebuilds the internal structure of a corrupted PDF — cross-reference table rebuilt — so that it opens again. Local processing, free.',
    h1: 'Repair a PDF',
    resume:
      'VellumPDF analyzes a PDF that no longer opens or shows an error, then rebuilds its internal cross-reference table to produce a valid file again. Recoverable content — text and images — is preserved as far as possible during the operation. The repair happens entirely in your browser, without sending the damaged document to a server.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Enhance PDF Quality Online Free: Fix Blurry Scans — VellumPDF',
    description:
      'Enhance the quality of a scanned, blurry or photographed PDF online: shadows removed, white background, sharper text, straight page. Free, no upload.',
    h1: 'Enhance PDF quality',
    resume:
      'A page photographed in the shade, a blurry scan or a faint photocopy becomes readable again, and you see the result before generating it. The tool estimates the paper colour area by area and brings each one back to white, whereas an ordinary contrast setting blackens the dark part. Photos and colour blocks printed on the page are kept. All processing happens in your browser — no page is ever sent to a server.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Remove Blank PDF Pages Free — VellumPDF',
    description:
      'Spot the empty pages of a scanned PDF and remove them in one go. Adjustable sensitivity to ignore scanner noise. Free, local, with no file upload.',
    h1: 'Remove blank pages',
    resume:
      'VellumPDF examines every page of a scanned PDF, measures how much of its surface actually carries ink while ignoring a band around the edges — where a sheet feeder leaves a shadow or a dark rim — and shows the empty pages already ticked in a grid of thumbnails. A sensitivity slider moves the line between “truly blank” and “nearly empty”, and every tick box can be changed by hand before exporting. Kept pages are copied exactly as they are, with no rasterisation and no recompression: text, quality and original size survive untouched. Everything is computed by your browser, and no page is sent to a server.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Find Duplicate PDF Pages Free — VellumPDF',
    description:
      'Find pages scanned twice in a PDF and keep a single copy. Visual and text comparison, adjustable tolerance. Free, in your browser, with no upload.',
    h1: 'Find duplicate pages',
    resume:
      'VellumPDF computes a visual fingerprint for every page — a 64-bit signature derived from the low frequencies of the image, unaffected by scanner noise or a few millimetres of offset — then groups the pages whose fingerprints match. When the document has a text layer, that text is compared too, so two copies of the same form filled in with different values are not mistaken for one another. Groups are shown side by side: the first occurrence is kept, the later ones are proposed for removal and can be unticked. The resulting file keeps the original pages without recompressing them, and the whole analysis runs in your browser.',
  },
  {
    path: '/outils/redresser',
    title: 'Deskew Scanned PDF Pages Free, Online — VellumPDF',
    description:
      'Deskew tilted scans and set sideways or upside-down pages upright, page by page, without rasterising. Free, in your browser, no upload.',
    h1: 'Deskew and straighten a scanned PDF',
    resume:
      'VellumPDF works out the reading direction of each scanned page: the way text lines are spread tells first whether the page lies on its side or upright, then the way ink is distributed inside those lines tells whether it is the right way up or upside down; only when that is inconclusive does text recognition decide between the two remaining options. The proposed rotation appears on each thumbnail, already applied to the preview, and one click turns the page a further quarter turn. The correction is written into the PDF as a display instruction: nothing is rasterised, no quality is lost, and the change stays reversible. A page without text — a photo, an illustration, a blank sheet — offers no lines to measure and is left untouched. Recognition models and rendering are served from your own device: the document is never transmitted. The tilt of a slightly skewed scan is measured to a twentieth of a degree and corrected by rotating the page content inside the PDF, without turning it into an image.',
  },
  {
    path: '/outils/scanner',
    title: 'Scan Documents to PDF Free — VellumPDF',
    description:
      'Photograph your pages with the camera and get a multi-page PDF — no app to install, no file ever uploaded to a server.',
    h1: 'Scan with your camera',
    resume:
      'VellumPDF turns your phone’s or computer’s camera into a scanner: each photographed page is added to a list you can reorder or edit before generating the PDF. An option automatically cleans up the background and contrast of the photos, just like a real scanner. If the camera isn’t available, direct photo import takes over instead. No image ever leaves your device: all processing happens in the browser.',
  },
  {
    path: '/outils/rechercher',
    title: 'Search Text in PDFs Free, No Upload — VellumPDF',
    description:
      'Index a folder of PDFs in your browser and search a name, an amount or a date across every file at once. Free, nothing ever uploaded.',
    h1: 'Search across PDFs',
    resume:
      'VellumPDF reads the text of every page in a folder of PDFs dropped into the browser and files it into an IndexedDB index that lives only on this device. A search that ignores case and accents then finds a name, an amount or a date across every document at once, with a highlighted excerpt per page. The index holds only text: the files themselves are never copied, let alone sent to a server, and a button clears it entirely whenever you choose. A page with no text — an unrecognised scan — is counted and reported rather than silently skipped.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'PDF to Word Converter, Free — VellumPDF',
    description:
      'Export the text of a PDF as an editable Word document: headings, paragraphs, bold and italic inferred from the file. Local conversion, free, nothing uploaded.',
    h1: 'PDF to Word',
    resume:
      'VellumPDF converts a PDF document into a Word file (.docx) you can edit straight away in Word, LibreOffice or Pages. The tool takes the text of the document and infers a structure from it — heading levels read from font size, paragraphs recomposed, bold and italic preserved — then separates each PDF page with a page break. This is an export of the content, not a copy of the layout: columns, tables, images and exact positioning are not reproduced. The conversion is computed by your browser, and the file is never uploaded or stored.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'PDF to Excel/CSV Converter, Free — VellumPDF',
    description:
      'Extract tables from a PDF as an Excel file (.xlsx) or CSV, one sheet per page, separator of your choice. Local detection, free, with nothing uploaded.',
    h1: 'PDF to Excel',
    resume:
      'VellumPDF finds the tables in a PDF document from where the text sits on the page — the gutters that repeat from one line to the next define the columns — and returns them as an Excel workbook (.xlsx) with one sheet per page, or as a CSV file using the semicolon Excel expects in Switzerland and Europe. Amounts written the Swiss way, such as 1’234.50, are recognised as numbers, while ambiguous values stay as text instead of being converted wrongly. A preview shows the detected rows before download, and a document without a regular grid can be exported line by line. Everything is computed on your device.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF to PowerPoint, Free and No Upload — VellumPDF',
    description:
      'Convert a PDF to PowerPoint (.pptx): one faithful slide per page, with its text in the notes. Free, and the file never leaves your device.',
    h1: 'PDF to PowerPoint',
    resume:
      'VellumPDF turns each chosen page of a PDF into a PowerPoint slide in the page’s format, as a sharp image: fonts, charts and layout come out identical. The text cannot be edited on the slide, but it is copied into the speaker notes, where it stays readable and searchable. Everything is computed in your browser, with no server.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Word, Excel, PPT to PDF Free — VellumPDF',
    description:
      'Turn .docx, .xlsx and .pptx files into PDFs with selectable text, right in your browser. Free, no account, and nothing is ever uploaded.',
    h1: 'Office to PDF',
    resume:
      'VellumPDF converts a Word document (.docx), an Excel workbook (.xlsx) or a PowerPoint deck (.pptx) into a PDF without a server in between. The file is read exactly as it is written — paragraphs, headings, bold and italic, lists, tables, images, worksheets, slides — then rebuilt as a PDF made of real text: selectable, searchable and small, never a screenshot of the pages. The layout is reconstructed rather than copied: a letter, a report, a spreadsheet or a plain deck come out faithful, while an elaborate design shifts. Headers and footers appear on every page, page numbers included; footnotes are gathered at the end; whatever is left out — charts, floating shapes — is listed after the conversion instead of being glossed over. The old .doc, .xls and .ppt formats are not supported: they have to be saved in the current format first. Several files can be converted at once and downloaded as a ZIP archive. LibreOffice’s OpenDocument formats (.odt, .ods, .odp), Markdown and plain text are accepted too.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Convert ODT to PDF for free (LibreOffice) — VellumPDF',
    description:
      'Convert .odt, .ods and .odp files to PDF with selectable text, headers, footers and bookmarks included. Free, with no upload.',
    h1: 'ODT to PDF',
    resume:
      'VellumPDF converts an OpenDocument text (.odt), spreadsheet (.ods) or presentation (.odp), the format of LibreOffice, OpenOffice and Collabora, to PDF, without installing software or uploading the file. Styles, headings, numbered lists, tables, images and links are read from the document and rebuilt as a PDF with real, selectable and searchable text. Headers and footers, page numbers included, are carried over; footnotes are gathered at the end; headings become bookmarks. Charts, formulas and drawn shapes are not carried over: whatever is missing is listed after the conversion.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Convert Markdown to PDF for free — VellumPDF',
    description:
      'Convert a .md file or pasted Markdown to PDF: headings as bookmarks, tables, code, task lists, clickable links. Free, with no upload.',
    h1: 'Markdown to PDF',
    resume:
      'VellumPDF lays out a Markdown file (.md), or pasted text, as a PDF right in the browser. GitHub syntax is understood: headings, lists and task lists, aligned tables, quotes, code blocks in a monospace font, strikethrough, clickable links. You choose the paper size (A4, Letter, A5), orientation, margins, font (Helvetica, Times, Courier), text size and page numbering; headings become the PDF’s bookmarks. Images referenced by a path are included if you drop them with the file; online images are not downloaded.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Clean up ChatGPT and AI text for free — VellumPDF',
    description:
      'Remove invisible characters, leftover Markdown, utm trackers and chatbot phrases from AI text. Every fix can be undone. Free, nothing uploaded.',
    h1: 'Clean AI text',
    resume:
      'VellumPDF cleans text copied from ChatGPT, Claude, Gemini or Copilot, right in the browser. It removes invisible characters (zero-width spaces, soft hyphens, direction marks), replaces misplaced special spaces and Cyrillic or Greek letters slipped into Latin words, and strips leftover Markdown (#, **, bullets), orphaned source markers such as 【4:0†source】 or [1], tracking parameters such as utm_source=chatgpt.com, source chips copied with the answer, and the chatbot’s opening and closing lines. Every fix is listed and can be undone with one click. Phrasing that is common in AI output is highlighted as a hint, with no score: no “written by AI” percentage is shown, because such detectors are wrong too often.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Convert EPUB to PDF for free — VellumPDF',
    description:
      'Convert an EPUB ebook to a paginated PDF: chapters, images, table of contents as bookmarks. Free, without uploading the book.',
    h1: 'EPUB to PDF',
    resume:
      'VellumPDF converts an ebook in EPUB format to a paginated PDF, right in the browser. Chapters are carried over in reading order, with their headings, paragraphs, lists, tables, images and links; the book’s table of contents becomes the PDF’s clickable outline. You choose the page size (A5 by default, like a paperback, or A4 and Letter), orientation, margins, font (Times, Helvetica, Courier), text size and page numbering. The publisher’s own styling is not carried over, and a DRM-protected book cannot be converted. The file never leaves your device.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Convert RTF to PDF for free — VellumPDF',
    description:
      'Convert an RTF document from WordPad, TextEdit or Word to a PDF with real text: formatting, tables, images. Free, no upload.',
    h1: 'RTF to PDF',
    resume:
      'VellumPDF converts a document in RTF (Rich Text Format), the format of WordPad, TextEdit and many business applications, to PDF, without installing software or uploading the file. The document is read as written — fonts, bold, italics, underline, colours, alignment, indents, lists, simple tables, images and links — then typeset again as a PDF with real text, selectable and searchable. The layout is rebuilt: a letter or a memo come out faithful, an elaborate design shifts. Several files can be converted at once.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Bates Numbering Free for PDF — VellumPDF',
    description:
      'Apply a continuous Bates stamp (prefix + counter) across one or more PDFs, for document production. Local processing, free, with no file upload.',
    h1: 'Bates numbering',
    resume:
      'VellumPDF stamps every page of one or more PDFs with a continuous Bates identifier — prefix, fixed-digit counter, optional suffix — in the order you arrange your exhibits. The counter runs without interruption from one file to the next, the way document production works in a law firm, and a preview shows the first and last number of each file before you confirm. The numbering is computed directly in your browser: your exhibits, sometimes privileged, never pass through a server.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Split PDF by Size Free, for Email — VellumPDF',
    description:
      'Cut a PDF into chunks under a maximum size (5, 10, 20, 25 MB), to fit email attachment limits. Local processing, free, with no file upload.',
    h1: 'Split a PDF by size',
    resume:
      'VellumPDF cuts a large PDF into several files, each kept under the maximum size you choose, in MB — 10 MB by default, the most common email attachment limit. Every chunk is measured on the file actually exported, not estimated, and delivered in a ZIP archive along with the page count and weight of each part. A single page too heavy to fit under the limit on its own forms its own chunk and stays flagged. The split is computed in your browser, without the document ever leaving your device.',
  },
  {
    path: '/outils/signets',
    title: 'PDF Bookmarks Free, Clickable Outline — VellumPDF',
    description:
      'Read, rename and reorder the bookmarks of a PDF, or build a table of contents from scratch. Free, in your browser, with nothing ever uploaded.',
    h1: 'PDF bookmarks and outline',
    resume:
      'VellumPDF opens the table of contents of a PDF document and makes it editable: every bookmark can be renamed, pointed at another page, indented one level, moved or deleted. A document with no outline starts from an empty list, to which you add your own entries until you have a clickable plan — useful on a report, a dissertation or a contract running to dozens of pages. The saved file keeps its text, images and fonts untouched: only the bookmark tree is rewritten. Reading and writing both happen on your own device, and the document is never sent to a server.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'PDF Table of Contents Free, Auto — VellumPDF',
    description:
      'VellumPDF detects a PDF’s headings from font size and numbering, suggests an editable hierarchy, then writes it as bookmarks and a printed page. Free, local.',
    h1: 'Create a table of contents',
    resume:
      'VellumPDF scans a PDF’s text layer to spot its headings: font size clearly larger than the body text, bold weight, numbering (“1.”, “1.2”, “Article 3”), position near the top of the page. A hierarchy of two or three levels comes out of it, fully editable — rename, change level, delete, add an entry — before being written into the document as clickable bookmarks. An option additionally inserts, at the start of the file, a printed table-of-contents page listing each title with its page number, shifted by however many pages were inserted. Both the analysis and the writing happen entirely in your browser.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Manage PDF Attachments Free, Locally — VellumPDF',
    description:
      'List, extract, add or remove the files embedded in a PDF (name, size, type, description). Entirely local processing, nothing uploaded.',
    h1: 'PDF attachments',
    resume:
      'VellumPDF reads a PDF’s attachment mechanism (the same one electronic invoices or legal case files use to embed their appendices) and lists it out: name, size, type and description of every file. Each attachment can be extracted individually or all together as a ZIP archive; new files, of any type, are added by a simple drop, and an existing attachment is removed with one click. Nothing is sent to a server: both reading and writing the PDF happen on your device.',
  },
  {
    path: '/outils/inspecter',
    title: 'Check a PDF before sending it, free — VellumPDF',
    description:
      'Faulty redaction, earlier versions, metadata, tracking links, AI leftovers, scripts: one report before you send a PDF. Nothing leaves your device.',
    h1: 'Pre-send check',
    resume:
      'Before you send a PDF, VellumPDF tells you in one report what the document gives away without its author knowing, without changing anything: text still readable under a black box, earlier versions kept by an incremental save and the text they held, metadata (author, software, dates), links carrying trackers (campaign parameters, click IDs, links rewritten by an e-mail filter), technical leftovers from an AI assistant, JavaScript and automatic actions, invisible or off-page text, attachments, form fields, optional layers, annotations and their authors, encryption. No “written by AI” score is computed. Each issue links to the VellumPDF tool that fixes it, and the report downloads as a PDF carrying the SHA-256 fingerprint of the checked file. The check runs entirely in your browser: the document is never uploaded.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Check PDF Accessibility Free, Locally — VellumPDF',
    description:
      'A point-by-point report: title, language, real text or scan, tags, alternative text, contrast, restrictions. Nothing is changed and nothing is uploaded.',
    h1: 'Accessibility check',
    resume:
      'VellumPDF reads a PDF and tells you what a blind person will get from it: whether the document carries a title and asks for it to be displayed, whether it declares its language, whether it holds real text or only the image of a scan, whether it is tagged for a screen reader, whether its pictures carry alternative text, whether its headings are ranked, whether its form fields have a tooltip, whether its contrast reaches the 4.5:1 ratio WCAG 2.1 asks for, and whether its restrictions allow text extraction for accessibility purposes. Every red point links to the VellumPDF tool that fixes it when one exists; the report closes with the list of what it does not check, and downloads as a text file. The analysis runs entirely in your browser: the document is never sent to a server.',
  },
  {
    path: '/outils/inventaire',
    title: 'PDF Inventory Free, Export CSV/Excel — VellumPDF',
    description:
      'Drop several PDFs and get a summary table (pages, size, format, author, encryption, text, attachments), exportable as CSV or Excel. Local.',
    h1: 'PDF inventory',
    resume:
      'VellumPDF analyzes several PDFs at once and produces a table from them: page count, size, page format, title, author, creation date, whether the file is encrypted, whether it has a text layer, and how many attachments it carries. The table exports as CSV or as an Excel workbook — handy for sorting through a batch of received or archived documents. Every file is read directly by your browser, with nothing transferred to a server.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Convert PDF to Grayscale Free — VellumPDF',
    description:
      'Turn a colour PDF into grayscale to print more cheaply: choice of resolution, before/after preview. Processed locally, with no file sent anywhere.',
    h1: 'Convert a PDF to grayscale',
    resume:
      'VellumPDF takes the colour out of a PDF document by computing the perceived luminance of every pixel, the method that preserves the original contrasts — a green logo and a blue background do not end up as the same grey. Three resolutions are offered, from 150 dpi for on-screen reading to 300 dpi for professional printing, with a before/after preview of the first page. The document produced is made of images: its text can no longer be selected, and optical character recognition is what makes it searchable again. The conversion is computed by your browser, without the file being sent to a server.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Remove PDF Watermark Free, Locally — VellumPDF',
    description:
      'Detect overlaid watermarks in a PDF — stamps, “DRAFT” notices, repeated blocks — and remove them without uploading anything. Free and processed locally.',
    h1: 'Remove a watermark from a PDF',
    resume:
      'VellumPDF finds the watermarks laid over a PDF document — stamp annotations, marked artifacts, layers named “Draft” or “Watermark”, drawing blocks repeated identically on almost every page — then excises them from the content stream, without rasterising or recompressing the rest of the document. Every detected item is listed with the text it displays and the pages it affects: you tick what should go, and a before / after preview confirms the result before download. The limit is stated plainly rather than hidden: a watermark merged into the page image, as on any scanned document, is no longer a separable element and this tool will not remove it. Analysis and removal are computed by your browser, with no upload to a server, and the tool is meant for documents you hold the rights to.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Sign PDF with Certificate Free — VellumPDF',
    description:
      'Sign a PDF with your own certificate (.p12/.pfx): a PAdES signature computed in your browser. An advanced electronic signature — never a qualified one.',
    h1: 'Sign with a certificate',
    resume:
      'This tool signs a PDF with a certificate you supply yourself — a password-protected .p12 or .pfx file — parsed entirely in your browser using WebCrypto; the private key and the password never leave the page and are cleared from memory once the signature is applied. The result is a real cryptographic PAdES-B-B signature, a detached CMS/SignedData in SHA-256 embedded in the PDF, with an optional visible appearance on the page you choose (name, date, reason, place). An RFC 3161 timestamp (PAdES-B-T) is available as an opt-in, off by default: only a 32-byte hash of the signature then travels to a timestamp authority, relayed through vellumpdf.ch — never the document itself. With your own certificate, the result is an advanced electronic signature, not a qualified electronic signature under Swiss ZertES or the EU eIDAS regulation: a qualified signature requires a qualified certificate held on a secure device — a smart card, an HSM, or a qualified trust service such as Swisscom, SwissSign or QuoVadis — which a browser cannot produce from a .p12 file. It suits internal documents, correspondence or contracts with no formal requirement, not acts that Swiss law requires to be in writing.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Verify PDF Signature Free, Locally — VellumPDF',
    description:
      'VellumPDF reads every signature in a PDF: signer, dates, algorithm, integrity of the signed content — without validating the certificate chain. Local, free.',
    h1: 'Check a signature',
    resume:
      'VellumPDF finds every signature field in a PDF and reports, for each one, the signer’s name and organisation as read from the certificate, the issuing authority, the certificate’s validity window, the signing time recorded in the document and, when present, the RFC 3161 timestamp with the timestamp authority’s name, along with the digest algorithm used. The tool checks whether the cryptographic signature matches the signed byte range — in other words, whether the document stayed intact for that signature — and flags whether bytes were added after that range, which means the document was modified after signing through an incremental update, never described as tampering. The signature profile is stated too: PAdES or the legacy PKCS#7 format. Honest limitation: a browser has no trust store, so the certificate chain cannot be validated against a list of recognised authorities — the tool then reports that the chain could not be verified, never that it is invalid. The whole computation happens on your device, with no file sent anywhere.',
  },
]

const pagesSeoEnDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'VellumPDF legal notice — publisher, hosting, applicable law',
    description:
      'Who publishes VellumPDF, where the site is hosted, what happens to your documents and which law applies. Publisher based in Carouge, Canton of Geneva.',
    h1: 'Legal notice',
    resume:
      'VellumPDF is published by DOGBE MULTISYSTEM, a sole proprietorship based in Carouge, in the Canton of Geneva. This page states the publisher’s full identity, postal address and contact address, the site’s hosting provider and the applicable law. Documents processed with VellumPDF are neither transmitted nor stored: only the files of the site itself are hosted.',
  },
  {
    path: '/conditions',
    title: 'VellumPDF terms and conditions — Cabinet license, Swiss law',
    description:
      'What the annual VellumPDF Cabinet license includes, how it renews and how to cancel, what the publisher warrants. Swiss law, jurisdiction in Geneva.',
    h1: 'Terms and Conditions',
    resume:
      'The terms and conditions of vellumpdf.ch govern the free use of the PDF tools and the annual VellumPDF Cabinet license: what the license includes, prices in Swiss francs collected via Stripe, annual renewal with cancellation possible at any time before the renewal date and free of charge, electronic delivery, liability limited to the license amount, and jurisdiction in Geneva. The publisher is DOGBE MULTISYSTEM, a sole proprietorship based in Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — Free PDF tools, 100% private',
    description:
      'Free, unlimited PDF tools that work inside your browser: merge, redact, sign, OCR, edit text. Your documents never leave your device.',
    h1: 'Free PDF tools',
    resume:
      'VellumPDF is a suite of PDF tools whose processing happens entirely inside the user’s browser. Merging, splitting, converting, text recognition, redaction, signing, encryption and editing of existing text all run locally: no file is transmitted, stored or read by a server. The tools are free, with no size limit and no account to create.',
  },
  {
    path: '/outils',
    title: 'Free PDF tools that run locally — VellumPDF',
    description:
      'Organize, convert, edit, protect and optimize your PDFs. Every tool works inside your browser: no upload, no waiting, no account.',
    h1: 'All tools, zero compromise.',
    resume:
      'The suite covers page organization, conversion, editing, protection and optimization of PDF documents. Every tool runs locally in the browser, with no upload and no sign-up.',
  },
  {
    path: '/tarifs',
    title: 'Pricing — free for everyone, a license for firms — VellumPDF',
    description:
      'All tools are free and unlimited. VellumPDF Cabinet adds a written confirmation of local processing, an internal network installation and written support.',
    h1: 'Free for you. Paid for those who must prove it.',
    resume:
      'Every VellumPDF tool is free, with no quota and no account, because processing happens on the user’s own device and generates no server cost. The paid offer, aimed at organizations bound by professional secrecy, provides a written confirmation of local processing for their GDPR or Swiss FADP record, a version installable on the internal network, the client’s own visual identity and written support.',
  },
  {
    path: '/confidentialite',
    title: 'Privacy: why your files never leave your device — VellumPDF',
    description:
      'VellumPDF processes PDFs inside your browser. No upload, no server, no retention. You can check it in ten seconds in the Network tab.',
    h1: 'Your documents are none of our business.',
    resume:
      'VellumPDF’s tools are written in JavaScript and WebAssembly, and executed by the user’s browser. The program travels to the user, never the other way around: the document stays on their device. This architecture removes any data transfer to a third party, and it can be verified by watching the Network tab of the developer tools during a job.',
  },
  {
    path: '/attestation',
    title: 'PDF processing record for your GDPR / FADP register — VellumPDF',
    description:
      'Generate, free of charge, a record describing the local processing of your PDFs, ready to file in your register. Produced in your browser, in seconds.',
    h1: 'A register calls for an answer.',
    resume:
      'This page produces a processing record describing how VellumPDF is used: operations executed locally, no recipients, no transfer outside Switzerland, no retention. The document is generated in the browser and can be filed in the record of processing activities. It describes how the tool works and constitutes neither legal advice nor a certification.',
  },
  {
    path: '/faq',
    title: 'Frequently asked questions — VellumPDF',
    description:
      'Are your files sent to a server? Is it really free? Is redaction permanent? Straight answers.',
    h1: 'Everything you were about to ask.',
    resume:
      'Answers to the common questions about local processing, the free offer, size limits, offline use, permanent redaction and text recognition without a third-party service.',
  },
  {
    path: '/metiers/avocats',
    title: 'PDF tools for law firms and notaries — VellumPDF',
    description:
      'Redact an exhibit, compare two contracts, sign a deed without a single document leaving the firm. Local processing, compatible with professional secrecy.',
    h1: 'Professional secrecy cannot be outsourced.',
    resume:
      'Firms that use a conventional online PDF suite hand their clients’ files to a third-party provider, which amounts to data processing that has to be documented. VellumPDF performs redaction, the merging of exhibit bundles, version comparison and signing directly on the workstation, which removes that third-party processing. VellumPDF is neither legal advice nor a certification, and it does not replace the firm’s own register.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'PDF tools for accounting and trustee firms — VellumPDF',
    description:
      'Process fifty invoices at once, recognize the text of scanned receipts, archive — without your clients’ financial data ever leaving the firm.',
    h1: 'Your clients’ accounts stay with you.',
    resume:
      'Accounting firms handle large volumes of named and financial documents. VellumPDF allows batch processing, text recognition, compression and page extraction on the workstation, with no upload to a provider. VellumPDF supplies neither legal advice nor certification.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'PDF tools for HR and payroll departments — VellumPDF',
    description:
      'Payslips, employment reference letters, job applications: redact, correct and protect without sending that personal data to an online service.',
    h1: 'The most discreet HR file is the one that goes nowhere.',
    resume:
      'HR departments handle sensitive personal data. VellumPDF makes it possible to redact a file, correct an employment reference letter, split a batch of payslips and protect an outgoing document, all on the workstation, with no transmission to an external provider.',
  },
  {
    path: '/metiers/sante',
    title: 'PDF tools for medical practices and insurers — VellumPDF',
    description:
      'Redact a report before sending it, make a scanned medical report searchable, assemble a file — without any health data leaving the practice.',
    h1: 'Medical confidentiality does not stop at the practice door.',
    resume:
      'Health data ranks among the most sensitive there is. VellumPDF performs redaction, text recognition, assembly and protection of documents on the practitioner’s own device, with no transmission to a third-party service. VellumPDF provides no medical advice and no certification.',
  },
  {
    path: '/etude',
    title: 'Where do your PDFs go? A network measurement — VellumPDF',
    description:
      'We dropped the same PDF into iLovePDF, PDF2Go and PDF24 while recording network traffic. Result: the file leaves on drop, to German servers.',
    h1: 'Where do your PDFs go?',
    resume:
      'Network measurement conducted on 29 August 2026 from Switzerland. The same synthetic test PDF was dropped into the compression tool of several online PDF services, in a browser instrumented to log every outgoing request. Results: iLovePDF uploads the file to api110.ilovepdf.com (OVH, Germany) on drop, before any click; PDF2Go to www12.pdf2go.com (Hetzner, Nuremberg), with a simultaneous request to Microsoft Clarity; PDF24 to filetools14.pdf24.org (Hetzner, Nuremberg) despite the “Secure” badge displayed. Smallpdf could not be measured with this method and no conclusion is drawn. VellumPDF, on the same test, issues no network request at all: processing runs on the device. The deletion these services advertise happens after transmission, not instead of it.',
  },
  {
    path: '/alternatives',
    title: 'iLovePDF, Smallpdf & Adobe alternative with no upload — VellumPDF',
    description:
      'The same tasks — merge, compress, convert, sign — but your files never leave your device. An honest comparison with the online PDF suites.',
    h1: 'The same tools. A different path for your files.',
    resume:
      'This page compares VellumPDF with the online PDF suites iLovePDF, Smallpdf, Adobe Acrobat online and PDF24. The difference is not quality but architecture: those services upload the file to their servers and delete it after a while, whereas VellumPDF runs the processing in the browser, on the device, with no transmission. The consequences: no account, no quota, no watermark, offline operation — verifiable by simply cutting the connection.',
  },
  {
    path: '/bourse',
    title: 'Scholarship application in PDF: redact, merge, submit — VellumPDF',
    description:
      'A bank statement says more than the balance asked for. Redact what was not requested, bring everyone’s documents into one PDF, meet the deadline. Free.',
    h1: 'For a grant, you show your bank account before anything else.',
    resume:
      'A grant, housing assistance, a cantonal allowance: the form asks for one balance or one line, and to prove it demands a full bank statement, a parent’s tax assessment, sometimes a divorce ruling. The paperwork comes from several people, in several formats, under a cantonal deadline that does not move. These three cases are settled in the browser, with no account and no quota — and none of it leaves your device.',
  },
  {
    path: '/memoire',
    title: 'Submitting a thesis as PDF/A: merge, number, convert — VellumPDF',
    description:
      'Body, appendices, signed declaration: one file, continuous pagination, a table of contents that matches, and the PDF/A the library asks for. Free, no account.',
    h1: 'The thesis is due tomorrow morning, as a single PDF/A.',
    resume:
      'The body text, the appendices, the signed declaration of authenticity and the scanned internship certificate: four pieces written at different times, to be brought together into one file before submission. The registrar or the library often asks for a PDF/A for archiving, continuous pagination and a table of contents that matches the actual pages — three requirements a word processor does not handle on its own. Everything here happens in the browser, with no account and no upload to a server.',
  },
  {
    path: '/logement',
    title: 'Rental application in PDF: one file, ready to send again — VellumPDF',
    description:
      'An ID photographed at an angle, ten agencies to serve, a size cap per email. Straighten, merge, redact what was not asked for. Free.',
    h1: 'A rental file is prepared once, sent out ten times.',
    resume:
      'In Switzerland the same rental file goes out to several letting agencies within days: ID, payslips, a debt-collection extract, sometimes an employer’s confirmation. These documents are sensitive, need to fit in one PDF under a set size, and are worth preparing once rather than rebuilding for every submission. Three concrete moments, settled in the browser — your documents go nowhere.',
  },
  {
    path: '/candidature',
    title: 'Application file in PDF: too large, rejected, to be merged — VellumPDF',
    description:
      'The portal rejects your application? Compress it, split under the limit, bring every document into one PDF and redact what was not asked for. Free, no account.',
    h1: 'The portal rejects your application at 11.40 pm.',
    resume:
      'An application, a grant, an admission, a request for an internship or a flat: three rejections come back again and again on submission portals — the file is too large, only one PDF is accepted although the documents are many, or information that was not requested has to be redacted. VellumPDF settles all three in the browser, with no account and no quota: compression, splitting under a limit that is measured rather than estimated, merging in the required order, page numbering, redaction that genuinely removes the text from the file produced, and conversion to PDF/A when the submission demands it. The supporting documents never leave the device.',
  },
  {
    path: '/etudiants',
    title: 'Free PDF tools for students, no account, no quota — VellumPDF',
    description:
      'Compress an oversized submission, merge a thesis with its appendices, make a scanned course searchable. Free, no sign-up, and your files go nowhere.',
    h1: 'A midnight deadline shouldn’t depend on someone else’s server.',
    resume:
      'VellumPDF brings together free PDF tools, with no account, no daily quota and no watermark, built for the situations students actually face: a submission page that rejects an oversized file, appendices to assemble the night before a deadline, a scanned handout where search does not work. Processing runs inside the browser, which is why there is no limit: there is no server to pay for. The thesis, the lecture notes and the internship contract all stay on the student’s own device.',
  },
  {
    path: '/ecoles',
    title: 'PDF tools for schools and teachers, with no upload — VellumPDF',
    description:
      'Anonymize a paper, print two pages per sheet, assemble a student file. Nothing to install on the machines, and no student data ever leaves them.',
    h1: 'Your students’ work does not have to leave the school.',
    resume:
      'VellumPDF gives a school free PDF tools with nothing to install on its machines: an up-to-date browser is enough, even on locked-down computers. Student documents — report cards, certificates, enrollment files, assessments — are processed locally, which removes the transfer to a provider and therefore the processor that would otherwise go into the record of processing activities. The tools are free and unlimited; the Cabinet license adds a written confirmation and an installation on the internal network.',
  },
  ...outilsSeoEnDraft,
  {
    path: '/rectangle-noir',
    title: 'What your PDF hides: the black box hides nothing — VellumPDF',
    description:
      'Drop a PDF redacted with a black box: VellumPDF shows, in your browser, the text still readable underneath. Free, no account, nothing uploaded.',
    h1: 'The black box hides nothing.',
    resume:
      'A black box drawn over a name, a grade or an amount does not remove the text from the file: it is a drawing added on top, executed after the text, which stays selectable and copyable underneath. This page demonstrates it on your own document: it picks up the dark areas, checks on the rendered image that they really are opaque, then shows the text still hiding under them. The analysis is computed by the browser, with nothing uploaded, and the result leads to the redaction that genuinely removes the text layer.',
  },
]

export const pagesSeoDe: PageSeo[] = pagesSeoDeDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'de' }))
export const pagesSeoIt: PageSeo[] = pagesSeoItDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'it' }))
export const pagesSeoEn: PageSeo[] = pagesSeoEnDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'en' }))
export const pagesSeoEs: PageSeo[] = pagesSeoEsDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'es' }))
export const pagesSeoPt: PageSeo[] = pagesSeoPtDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'pt' }))
export const pagesSeoHi: PageSeo[] = pagesSeoHiDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'hi' }))
export const pagesSeoAr: PageSeo[] = pagesSeoArDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'ar' }))
export const pagesSeoTh: PageSeo[] = pagesSeoThDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'th' }))
export const pagesSeoJa: PageSeo[] = pagesSeoJaDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'ja' }))
export const pagesSeoUk: PageSeo[] = pagesSeoUkDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'uk' }))
export const pagesSeoKo: PageSeo[] = pagesSeoKoDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'ko' }))
export const pagesSeoRu: PageSeo[] = pagesSeoRuDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'ru' }))
export const pagesSeoZh: PageSeo[] = pagesSeoZhDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'zh' }))
export const pagesSeoPl: PageSeo[] = pagesSeoPlDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'pl' }))
export const pagesSeoTr: PageSeo[] = pagesSeoTrDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'tr' }))
export const pagesSeoId: PageSeo[] = pagesSeoIdDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'id' }))
export const pagesSeoNl: PageSeo[] = pagesSeoNlDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'nl' }))
export const pagesSeoVi: PageSeo[] = pagesSeoViDraft.map((p) => ({ ...p, title: titreSerre(p.title), lang: 'vi' }))

/** Toutes les langues concaténées, consommées par le script de prérendu. */
export const allPagesSeo: PageSeo[] = [...pagesSeo, ...pagesSeoDe, ...pagesSeoIt, ...pagesSeoEn, ...pagesSeoEs, ...pagesSeoPt, ...pagesSeoVi, ...pagesSeoNl, ...pagesSeoId, ...pagesSeoTr, ...pagesSeoPl, ...pagesSeoZh, ...pagesSeoRu, ...pagesSeoKo, ...pagesSeoUk, ...pagesSeoJa, ...pagesSeoTh, ...pagesSeoAr, ...pagesSeoHi]

function pagesForLang(lang: Lang): PageSeo[] {
  if (lang === 'de') return pagesSeoDe
  if (lang === 'it') return pagesSeoIt
  if (lang === 'en') return pagesSeoEn
  if (lang === 'es') return pagesSeoEs
  if (lang === 'pt') return pagesSeoPt
  if (lang === 'hi') return pagesSeoHi
  if (lang === 'ar') return pagesSeoAr
  if (lang === 'th') return pagesSeoTh
  if (lang === 'ja') return pagesSeoJa
  if (lang === 'uk') return pagesSeoUk
  if (lang === 'ko') return pagesSeoKo
  if (lang === 'ru') return pagesSeoRu
  if (lang === 'zh') return pagesSeoZh
  if (lang === 'pl') return pagesSeoPl
  if (lang === 'tr') return pagesSeoTr
  if (lang === 'id') return pagesSeoId
  if (lang === 'nl') return pagesSeoNl
  if (lang === 'vi') return pagesSeoVi
  return pagesSeo
}

/**
 * Image de partage (Open Graph / Twitter) de la page. Chaque outil a la
 * sienne, dans la langue de la page (public/og/<lang>/<slug>.png, produites
 * par scripts/og-outils.mjs) ; les autres pages gardent l'image du site.
 * `v` change quand la charte des images change : les réseaux mettent en
 * cache par URL.
 */
export function ogImage(page: PageSeo): { url: string; alt: string; width: number; height: number } {
  const slug = page.path.startsWith('/outils/') ? page.path.slice('/outils/'.length) : null
  const tool = slug ? getTool(slug) : undefined
  if (tool) {
    return {
      url: `${SITE_URL}/og/${page.lang}/${tool.slug}.png?v=2`,
      alt: `${page.h1} — VellumPDF. ${toolTagline(tool, page.lang)}`,
      width: 1200,
      height: 630,
    }
  }
  return {
    url: `${SITE_URL}/og.png?v=44`,
    alt: 'VellumPDF — Vos PDF méritent des gants blancs. Outils gratuits et illimités, traitement 100 % local.',
    width: 1200,
    height: 630,
  }
}

export function getPageSeo(pathname: string): PageSeo {
  const lang = langFromPath(pathname)
  const clean = stripLang(pathname).replace(/\/+$/, '')

  const match = pagesForLang(lang).find((p) => p.path === clean)
  if (match) return match

  // Repli sur le français tant que la traduction n'existe pas encore.
  if (lang !== 'fr') {
    const fallback = pagesSeo.find((p) => p.path === clean)
    if (fallback) return { ...fallback, lang }
  }

  return pagesSeo[0]
}

/**
 * Entité éditrice, sans « @context » : le même bloc sert tel quel de
 * `publisher` au SoftwareApplication et de schéma autonome via
 * organizationJsonLd(). Les valeurs viennent de commerce.ts (EDITEUR), la
 * source déjà utilisée par les mentions légales — rien n'est recopié à la
 * main. Pas de numéro IDE : il n'existe pas encore.
 */
const ORGANISATION = {
  '@type': 'Organization',
  name: EDITEUR.raisonSociale,
  legalName: EDITEUR.raisonSociale,
  url: SITE_URL,
  email: EDITEUR.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: EDITEUR.rue,
    postalCode: EDITEUR.codePostal,
    addressLocality: EDITEUR.ville,
    addressRegion: EDITEUR.canton,
    addressCountry: 'CH',
  },
  // Profils officiels : relient l'entité aux comptes sociaux (créés le
  // 16.08.2026) pour que les moteurs et Wikidata-like les rattachent à nous.
  logo: `${SITE_URL}/icons/pwa-512.png`,
  // Le fondateur, nommé : les moteurs génératifs répondent « qui est derrière
  // VellumPDF ? » à partir de ce champ, pas du texte des mentions légales.
  founder: { '@type': 'Person', name: EDITEUR.proprietaire },
  sameAs: [
    'https://www.linkedin.com/company/vellumpdf',
    'https://x.com/vellumpdf',
    'https://www.instagram.com/vellumpdf',
    'https://www.tiktok.com/@vellumpdf',
    'https://www.facebook.com/profile.php?id=61594420374296',
  ],
} as const

/**
 * Schéma Organization : déclare l'entité juridique derrière le site. Sans lui,
 * les moteurs de recherche et de réponse ne savent pas qui édite VellumPDF —
 * dommageable pour un produit qui vend de la confiance à des professions
 * réglementées.
 */
export function organizationJsonLd(): object {
  return { '@context': 'https://schema.org', ...ORGANISATION }
}

/** Code de langue déclaré aux moteurs pour chaque version du site. */
const LANGUE_SCHEMA: Record<Lang, string> = { fr: 'fr-CH', de: 'de-CH', it: 'it-CH', en: 'en', es: 'es', pt: 'pt', hi: 'hi', ar: 'ar', th: 'th', ja: 'ja', uk: 'uk', ko: 'ko', ru: 'ru', zh: 'zh-Hans', pl: 'pl', tr: 'tr', id: 'id', nl: 'nl', vi: 'vi' }

/**
 * Schéma WebSite de la page d'accueil, dans sa langue : il nomme le site
 * lui-même, distinct de l'application et de l'entreprise qui l'édite.
 */
export function websiteJsonLd(lang: Lang, url: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'Vellum',
    disambiguatingDescription: APPLICATION_I18N[lang].distinction,
    url,
    inLanguage: LANGUE_SCHEMA[lang],
    publisher: { '@type': 'Organization', name: EDITEUR.raisonSociale, url: SITE_URL },
    creator: { '@type': 'Organization', name: 'Visiblement', url: 'https://www.visiblement.ch/' },
  }
}

/** Champs du SoftwareApplication qui varient selon la langue de la page. */
const APPLICATION_I18N: Record<
  Lang,
  { systeme: string; offre: string; fonctions: string[]; description: string; distinction: string }
> = {
  fr: {
    systeme: 'Navigateur web',
    offre: 'Les outils PDF sont gratuits et sans limite d’usage.',
    fonctions: [
      'Traitement des PDF entièrement local, sans téléversement',
      'Modification du texte existant d’un PDF',
      'Caviardage définitif supprimant le texte du fichier',
      'Reconnaissance optique de caractères exécutée dans le navigateur',
      'Chiffrement et déverrouillage par mot de passe',
      'Comparaison de deux versions et traitement par lots',
    ],
    description:
      'Suite d’outils PDF dont le traitement s’exécute intégralement dans le navigateur : aucun fichier n’est transmis, stocké ni consulté par un serveur.',
    distinction:
      'VellumPDF (aussi écrit « Vellum ») est la suite d’outils PDF de DOGBE MULTISYSTEM, à Carouge (Suisse). Sans rapport avec d’autres produits ou logiciels nommés Vellum.',
  },
  de: {
    systeme: 'Webbrowser',
    offre: 'Die PDF-Werkzeuge sind kostenlos und ohne Nutzungslimite.',
    fonctions: [
      'Vollständig lokale PDF-Verarbeitung, ohne Hochladen',
      'Bearbeitung des bestehenden Textes eines PDF',
      'Endgültiges Schwärzen, das den Text aus der Datei entfernt',
      'Optische Zeichenerkennung, ausgeführt im Browser',
      'Verschlüsselung und Entsperrung per Passwort',
      'Vergleich zweier Versionen und Stapelverarbeitung',
    ],
    description:
      'Sammlung von PDF-Werkzeugen, deren Verarbeitung vollständig im Browser abläuft: Keine Datei wird übertragen, gespeichert oder von einem Server eingesehen.',
    distinction:
      'VellumPDF (auch „Vellum“ geschrieben) ist die PDF-Werkzeugsammlung von DOGBE MULTISYSTEM in Carouge (Schweiz). Ohne Bezug zu anderen Produkten oder Programmen namens Vellum.',
  },
  it: {
    systeme: 'Browser web',
    offre: 'Gli strumenti PDF sono gratuiti e senza limiti di utilizzo.',
    fonctions: [
      'Trattamento dei PDF interamente locale, senza caricamento',
      'Modifica del testo esistente di un PDF',
      'Oscuramento definitivo che elimina il testo dal file',
      'Riconoscimento ottico dei caratteri eseguito nel browser',
      'Cifratura e sblocco tramite password',
      'Confronto di due versioni ed elaborazione in serie',
    ],
    description:
      'Suite di strumenti PDF il cui trattamento si svolge interamente nel browser: nessun file viene trasmesso, salvato o consultato da un server.',
    distinction:
      'VellumPDF (scritto anche «Vellum») è la suite di strumenti PDF di DOGBE MULTISYSTEM, a Carouge (Svizzera). Nessun legame con altri prodotti o software chiamati Vellum.',
  },
  en: {
    systeme: 'Web browser',
    offre: 'All PDF tools are free and unlimited.',
    fonctions: [
      'Fully local PDF processing, with no upload',
      'Editing of the existing text of a PDF',
      'Permanent redaction that removes text from the file',
      'Optical character recognition running in the browser',
      'Password encryption and unlocking',
      'Comparison of two versions and batch processing',
    ],
    description:
      'A suite of PDF tools whose processing runs entirely in the browser: no file is transmitted, stored or read by a server.',
    distinction:
      'VellumPDF (also written “Vellum”) is the PDF toolkit of DOGBE MULTISYSTEM, Carouge, Switzerland. Unrelated to other products or software named Vellum.',
  },
  es: {
    systeme: 'Navegador web',
    offre: 'Las herramientas PDF son gratuitas y sin límite de uso.',
    fonctions: [
      'Procesamiento de PDF totalmente local, sin subir el archivo',
      'Edición del texto existente de un PDF',
      'Censura definitiva que elimina el texto del archivo',
      'Reconocimiento óptico de caracteres ejecutado en el navegador',
      'Cifrado y desbloqueo mediante contraseña',
      'Comparación de dos versiones y procesamiento por lotes',
    ],
    description:
      'Un conjunto de herramientas PDF cuyo procesamiento se ejecuta enteramente en el navegador: ningún archivo se transmite, se guarda ni es consultado por un servidor.',
    distinction:
      'VellumPDF (también escrito «Vellum») es el conjunto de herramientas PDF de DOGBE MULTISYSTEM, en Carouge (Suiza). Sin relación con otros productos o programas llamados Vellum.',
  },
  pt: {
    systeme: 'Navegador web',
    offre: 'As ferramentas PDF são gratuitas e sem limite de uso.',
    fonctions: [
      'Processamento de PDF totalmente local, sem enviar o arquivo',
      'Edição do texto existente de um PDF',
      'Ocultação definitiva que remove o texto do arquivo',
      'Reconhecimento óptico de caracteres executado no navegador',
      'Criptografia e desbloqueio por senha',
      'Comparação de duas versões e processamento em lote',
    ],
    description:
      'Um conjunto de ferramentas PDF cujo processamento é executado inteiramente no navegador: nenhum arquivo é transmitido, salvo ou consultado por um servidor.',
    distinction:
      'VellumPDF (também escrito “Vellum”) é o conjunto de ferramentas PDF da DOGBE MULTISYSTEM, em Carouge (Suíça). Sem relação com outros produtos ou programas chamados Vellum.',
  },
  hi: {
    systeme: 'वेब ब्राउज़र',
    offre: 'PDF टूल मुफ़्त हैं और उपयोग की कोई सीमा नहीं है।',
    fonctions: [
      'PDF की पूरी तरह स्थानीय प्रोसेसिंग, बिना अपलोड किए',
      'PDF के मौजूदा टेक्स्ट का संपादन',
      'फ़ाइल से टेक्स्ट को हटाने वाला स्थायी रिडैक्शन',
      'ब्राउज़र में चलने वाली ऑप्टिकल कैरेक्टर रिकग्निशन',
      'पासवर्ड से एन्क्रिप्शन और अनलॉक',
      'दो संस्करणों की तुलना और बैच प्रोसेसिंग',
    ],
    description:
      'PDF टूल्स का ऐसा सेट जिसकी पूरी प्रोसेसिंग ब्राउज़र में ही होती है: कोई फ़ाइल किसी सर्वर को भेजी, उस पर सहेजी या उसके द्वारा देखी नहीं जाती।',
    distinction:
      'VellumPDF (“Vellum” भी लिखा जाता है) स्विट्ज़रलैंड के कारूज स्थित DOGBE MULTISYSTEM का PDF टूलकिट है। Vellum नाम वाले अन्य उत्पादों या सॉफ़्टवेयर से इसका कोई संबंध नहीं है।',
  },
  ar: {
    systeme: 'متصفح الويب',
    offre: 'أدوات PDF مجانية وبلا حد للاستخدام.',
    fonctions: [
      'معالجة ملفات PDF محليًا بالكامل، دون رفع',
      'تعديل النص الموجود في ملف PDF',
      'تسويد نهائي يحذف النص من الملف',
      'تعرّف ضوئي على الحروف يُنفَّذ داخل المتصفح',
      'التشفير وإزالة كلمة المرور',
      'مقارنة نسختين والمعالجة الدفعية',
    ],
    description:
      'مجموعة أدوات PDF تُنفَّذ معالجتها بالكامل داخل المتصفح: فلا يُرسل أي ملف إلى خادم ولا يُخزَّن فيه ولا يطّلع عليه.',
    distinction:
      'VellumPDF (ويُكتب أيضًا «Vellum») هو مجموعة أدوات PDF التابعة لـ DOGBE MULTISYSTEM في كاروج (سويسرا). ولا صلة له بمنتجات أو برامج أخرى تحمل اسم Vellum.',
  },
  th: {
    systeme: 'เว็บเบราว์เซอร์',
    offre: 'เครื่องมือ PDF ใช้ฟรีและไม่จำกัดการใช้งาน',
    fonctions: [
      'ประมวลผล PDF ทั้งหมดในเครื่อง โดยไม่ต้องอัปโหลด',
      'แก้ไขข้อความที่มีอยู่ใน PDF',
      'ปกปิดข้อมูลแบบถาวร โดยลบข้อความออกจากไฟล์',
      'การรู้จำอักขระด้วยแสง (OCR) ที่ทำงานในเบราว์เซอร์',
      'เข้ารหัสและปลดล็อกด้วยรหัสผ่าน',
      'เปรียบเทียบสองเวอร์ชันและประมวลผลเป็นชุด',
    ],
    description:
      'ชุดเครื่องมือ PDF ที่ประมวลผลทั้งหมดในเบราว์เซอร์ ไม่มีไฟล์ใดถูกส่ง จัดเก็บ หรือเปิดดูโดยเซิร์ฟเวอร์',
    distinction:
      'VellumPDF (บางครั้งเขียนว่า “Vellum”) คือชุดเครื่องมือ PDF ของ DOGBE MULTISYSTEM ที่การูจ (สวิตเซอร์แลนด์) ไม่เกี่ยวข้องกับผลิตภัณฑ์หรือซอฟต์แวร์อื่นที่ใช้ชื่อ Vellum',
  },
  ja: {
    systeme: 'Webブラウザー',
    offre: 'PDFツールは無料で、利用回数の制限もありません。',
    fonctions: [
      'ファイルを送信しない、完全にローカルなPDF処理',
      'PDFにすでにあるテキストの編集',
      'ファイルからテキストを消去する、元に戻せない墨消し',
      'ブラウザー上で実行される光学文字認識（OCR）',
      'パスワードによる暗号化とロック解除',
      '2つのバージョンの比較とバッチ処理',
    ],
    description:
      'すべての処理がブラウザー内で実行されるPDFツール群です。ファイルがサーバーに送信されたり、保存されたり、閲覧されたりすることはありません。',
    distinction:
      'VellumPDF（「Vellum」とも表記されます）は、スイス・カルージュのDOGBE MULTISYSTEMが提供するPDFツール群です。Vellumという名前の他の製品やソフトウェアとは関係ありません。',
  },
  uk: {
    systeme: 'Веббраузер',
    offre: 'PDF-інструменти безкоштовні та без обмежень використання.',
    fonctions: [
      'Повністю локальна обробка PDF, без надсилання файлу',
      'Редагування наявного тексту PDF',
      'Остаточне приховування даних, що видаляє текст із файлу',
      'Оптичне розпізнавання символів, що виконується в браузері',
      'Шифрування та зняття захисту паролем',
      'Порівняння двох версій і пакетна обробка',
    ],
    description:
      'Набір PDF-інструментів, обробка яких виконується цілком у браузері: жоден файл не передається, не зберігається і не переглядається сервером.',
    distinction:
      'VellumPDF (також пишеться «Vellum») — це набір PDF-інструментів DOGBE MULTISYSTEM, у Каружі (Швейцарія). Не має стосунку до інших продуктів чи програм під назвою Vellum.',
  },
  ko: {
    systeme: '웹 브라우저',
    offre: 'PDF 도구는 무료이며 사용 횟수 제한이 없습니다.',
    fonctions: [
      '파일을 전송하지 않는 완전한 로컬 PDF 처리',
      'PDF에 이미 있는 텍스트 편집',
      '파일에서 텍스트를 제거하는 영구적인 민감 정보 가리기',
      '브라우저에서 실행되는 광학 문자 인식',
      '비밀번호 암호화 및 잠금 해제',
      '두 버전 비교 및 일괄 처리',
    ],
    description:
      '처리가 전적으로 브라우저 안에서 이루어지는 PDF 도구 모음입니다. 어떤 파일도 서버로 전송되거나 저장되거나 열람되지 않습니다.',
    distinction:
      'VellumPDF(“Vellum”이라고도 표기)는 스위스 카루주에 있는 DOGBE MULTISYSTEM의 PDF 도구 모음입니다. Vellum이라는 이름의 다른 제품이나 프로그램과는 관련이 없습니다.',
  },
  ru: {
    systeme: 'Веб-браузер',
    offre: 'Инструменты для PDF бесплатны и не имеют ограничений по использованию.',
    fonctions: [
      'Полностью локальная обработка PDF, без загрузки на сервер',
      'Изменение уже существующего текста в PDF',
      'Окончательное скрытие данных с удалением текста из файла',
      'Оптическое распознавание символов, выполняемое в браузере',
      'Шифрование и снятие защиты паролем',
      'Сравнение двух версий и пакетная обработка',
    ],
    description:
      'Набор инструментов для PDF, обработка в которых полностью выполняется в браузере: ни один файл не передаётся, не сохраняется и не просматривается сервером.',
    distinction:
      'VellumPDF (также пишется «Vellum») — набор инструментов для PDF компании DOGBE MULTISYSTEM из Каружа (Швейцария). Не имеет отношения к другим продуктам или программам с названием Vellum.',
  },
  zh: {
    systeme: '网页浏览器',
    offre: 'PDF 工具免费，使用不受限制。',
    fonctions: [
      '完全在本地处理 PDF，无需上传',
      '修改 PDF 中已有的文字',
      '永久涂黑，并从文件中删除文字',
      '在浏览器中运行的光学字符识别',
      '密码加密与解除密码',
      '对比两个版本，并支持批量处理',
    ],
    description:
      '一套完全在浏览器中运行的 PDF 工具：任何文件都不会被服务器传输、存储或查看。',
    distinction:
      'VellumPDF（也写作“Vellum”）是 DOGBE MULTISYSTEM（瑞士卡鲁日）推出的 PDF 工具套件，与其他名为 Vellum 的产品或软件无关。',
  },
  pl: {
    systeme: 'Przeglądarka internetowa',
    offre: 'Narzędzia PDF są bezpłatne i bez limitu użycia.',
    fonctions: [
      'Przetwarzanie PDF w całości lokalne, bez wysyłania pliku',
      'Edycja istniejącego tekstu PDF',
      'Trwałe zaczernianie usuwające tekst z pliku',
      'Optyczne rozpoznawanie znaków wykonywane w przeglądarce',
      'Szyfrowanie i odblokowanie hasłem',
      'Porównywanie dwóch wersji i przetwarzanie wsadowe',
    ],
    description:
      'Zestaw narzędzi PDF, których przetwarzanie odbywa się w całości w przeglądarce: żaden plik nie jest przesyłany, zapisywany ani przeglądany przez serwer.',
    distinction:
      'VellumPDF (pisane też „Vellum”) to zestaw narzędzi PDF firmy DOGBE MULTISYSTEM z Carouge (Szwajcaria). Bez związku z innymi produktami czy programami o nazwie Vellum.',
  },
  tr: {
    systeme: 'Web tarayıcısı',
    offre: 'PDF araçları ücretsizdir ve kullanım sınırı yoktur.',
    fonctions: [
      'Tamamen yerel PDF işleme, herhangi bir yükleme olmadan',
      'Bir PDF’in mevcut metninin düzenlenmesi',
      'Dosyadan metni tamamen kaldıran kalıcı karartma',
      'Tarayıcıda çalışan optik karakter tanıma',
      'Şifre ile şifreleme ve kilit açma',
      'İki sürümün karşılaştırılması ve toplu işleme',
    ],
    description:
      'İşlemenin tamamen tarayıcıda gerçekleştiği bir PDF araçları paketi: hiçbir dosya bir sunucuya iletilmez, saklanmaz veya sunucu tarafından okunmaz.',
    distinction:
      'VellumPDF (“Vellum” olarak da yazılır), İsviçre’nin Carouge kentindeki DOGBE MULTISYSTEM’in PDF araçları paketidir. Vellum adını taşıyan diğer ürün veya yazılımlarla hiçbir ilgisi yoktur.',
  },
  id: {
    systeme: 'Peramban web',
    offre: 'Alat PDF gratis dan tanpa batas penggunaan.',
    fonctions: [
      'Pemrosesan PDF sepenuhnya lokal, tanpa mengunggah berkas',
      'Penyuntingan teks yang sudah ada pada PDF',
      'Penyensoran permanen yang menghapus teks dari berkas',
      'Pengenalan karakter optik yang berjalan di peramban',
      'Enkripsi dan pembukaan kunci dengan kata sandi',
      'Perbandingan dua versi dan pemrosesan berkelompok',
    ],
    description:
      'Sekumpulan alat PDF yang pemrosesannya berjalan sepenuhnya di peramban: tidak ada berkas yang dikirim, disimpan, atau dibaca oleh server.',
    distinction:
      'VellumPDF (juga ditulis “Vellum”) adalah kumpulan alat PDF dari DOGBE MULTISYSTEM, Carouge, Swiss. Tidak berkaitan dengan produk atau perangkat lunak lain bernama Vellum.',
  },
  nl: {
    systeme: 'Webbrowser',
    offre: 'De PDF-tools zijn gratis en zonder gebruikslimiet.',
    fonctions: [
      'Volledig lokale PDF-verwerking, zonder upload',
      'Bewerking van bestaande tekst in een PDF',
      'Definitieve zwartmaking die de tekst uit het bestand verwijdert',
      'Optische tekenherkenning uitgevoerd in de browser',
      'Versleuteling en ontgrendeling met wachtwoord',
      'Vergelijking van twee versies en batchverwerking',
    ],
    description:
      'Een verzameling PDF-tools waarvan de verwerking volledig in de browser plaatsvindt: geen enkel bestand wordt verzonden, opgeslagen of geraadpleegd door een server.',
    distinction:
      'VellumPDF (ook geschreven als “Vellum”) is de PDF-toolset van DOGBE MULTISYSTEM, in Carouge (Zwitserland). Geen verband met andere producten of software genaamd Vellum.',
  },
  vi: {
    systeme: 'Trình duyệt web',
    offre: 'Các công cụ PDF miễn phí và không giới hạn sử dụng.',
    fonctions: [
      'Xử lý PDF hoàn toàn tại chỗ, không tải tệp lên máy chủ',
      'Chỉnh sửa văn bản đã có trong PDF',
      'Bôi đen vĩnh viễn, xóa hẳn văn bản khỏi tệp',
      'Nhận dạng ký tự quang học chạy ngay trong trình duyệt',
      'Mã hóa và mở khóa bằng mật khẩu',
      'So sánh hai phiên bản và xử lý hàng loạt',
    ],
    description:
      'Bộ công cụ PDF xử lý hoàn toàn trong trình duyệt: không tệp nào được gửi đi, lưu lại hay đọc bởi máy chủ.',
    distinction:
      'VellumPDF (còn viết là “Vellum”) là bộ công cụ PDF của DOGBE MULTISYSTEM, tại Carouge (Thụy Sĩ). Không liên quan đến các sản phẩm hay phần mềm khác mang tên Vellum.',
  },
}

/**
 * Schéma SoftwareApplication, dans la langue de la page : une page /de doit
 * déclarer une application en allemand, pas en français.
 */
export function softwareApplicationJsonLd(lang: Lang = 'fr'): object {
  const t = APPLICATION_I18N[lang]
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    // Ancienne graphie, encore citée par des pages tierces et des moteurs :
    // le nom officiel est VellumPDF, pour se distinguer des autres « Vellum ».
    alternateName: 'Vellum',
    disambiguatingDescription: t.distinction,
    url: SITE_URL,
    applicationCategory: 'BusinessApplication',
    operatingSystem: t.systeme,
    inLanguage: lang,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CHF',
      description: t.offre,
    },
    featureList: t.fonctions,
    description: t.description,
    // Gratuité explicite et image : les résultats enrichis et les moteurs
    // génératifs les reprennent tels quels.
    isAccessibleForFree: true,
    image: `${SITE_URL}/og.png`,
    screenshot: `${SITE_URL}/og.png`,
    browserRequirements: 'Requires JavaScript. Works in current versions of Chrome, Edge, Firefox and Safari.',
    softwareHelp: { '@type': 'CreativeWork', url: `${SITE_URL}${lang === 'fr' ? '' : `/${lang}`}/faq` },
    publisher: ORGANISATION,
  }
}
