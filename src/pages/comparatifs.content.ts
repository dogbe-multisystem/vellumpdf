/**
 * Textes des comparatifs détaillés (/alternatives/ilovepdf…), français et
 * allemand.
 *
 * Règles de rédaction, à tenir à chaque mise à jour :
 * - Chaque fait sur un tiers vient de SA propre page, citée dans `sources`
 *   avec la date de consultation (COMMUN.sourcesNote). Relevé et contrôlé le
 *   06.10.2026 ; un fait non trouvé chez l'éditeur n'est pas écrit.
 * - Jamais dénigrer : dire ce que l'autre fait bien et quand le garder.
 * - Les faits sur VellumPDF sont ceux du code : traitement dans le
 *   navigateur, aucun compte, aucun plafond fixé par le site, pas de
 *   filigrane, application installable utilisable hors ligne.
 * - La mesure réseau citée est celle de /etude (29.08.2026). Smallpdf et
 *   Adobe n'y ont pas été mesurés : on ne leur attribue aucun résultat.
 *
 * Importé aussi par scripts/prerender.mjs pour le balisage FAQPage : la FAQ
 * balisée est exactement celle que la page affiche.
 */
import type { Lang } from '../lib/i18n.ts'

export type LangComparatif = 'fr' | 'de'

export interface ComparatifContent {
  /** Nom du service comparé, tel qu'il s'écrit. */
  nom: string
  eyebrow: string
  h1: string
  /** Réponse directe, en tête : ce que reprennent les moteurs de réponse. */
  reponse: string
  tableTitle: string
  rows: { label: string; vellum: string; autre: string }[]
  forces: { titre: string; points: string[] }
  choisir: { titre: string; points: string[] }
  difference: { titre: string; paragraphes: string[] }
  outils: { titre: string; slugs: string[] }
  verifier: string
  faq: { q: string; a: string }[]
  sources: { label: string; url: string }[]
  /** Date de relevé propre à ce comparatif, si elle diffère de COMMUN.sourcesNote. */
  sourcesNote?: string
}

export const COMMUN: Record<
  LangComparatif,
  {
    retour: string
    tableEyebrow: string
    outilsEyebrow: string
    verifierTitre: string
    faqTitre: string
    sourcesTitre: string
    sourcesNote: string
    ctaBadge: string
    ctaTitre: string
    ctaTexte: string
    ctaBouton: string
    ctaEtude: string
  }
> = {
  fr: {
    retour: 'Toutes les alternatives',
    tableEyebrow: 'Point par point',
    outilsEyebrow: 'Les mêmes gestes',
    verifierTitre: 'Vérifiez-le vous-même',
    faqTitre: 'Questions fréquentes',
    sourcesTitre: 'Sources',
    sourcesNote:
      'Les informations sur les services tiers proviennent de leurs propres pages, consultées le 6 octobre 2026. Leurs offres peuvent changer : en cas de doute, leur page fait foi.',
    ctaBadge: 'Le geste suivant',
    ctaTitre: 'Essayez sur le prochain PDF qui vous passe entre les mains.',
    ctaTexte: 'Des outils PDF gratuits, sans compte, sans quota et sans filigrane. Le fichier reste sur votre appareil.',
    ctaBouton: 'Voir tous les outils',
    ctaEtude: 'Lire la mesure réseau',
  },
  de: {
    retour: 'Alle Alternativen',
    tableEyebrow: 'Punkt für Punkt',
    outilsEyebrow: 'Die gleichen Handgriffe',
    verifierTitre: 'Prüfen Sie es selbst',
    faqTitre: 'Häufige Fragen',
    sourcesTitre: 'Quellen',
    sourcesNote:
      'Die Angaben zu Drittanbietern stammen von deren eigenen Seiten, abgerufen am 6. Oktober 2026. Ihre Angebote können sich ändern: Im Zweifel gilt deren Seite.',
    ctaBadge: 'Der nächste Schritt',
    ctaTitre: 'Probieren Sie es am nächsten PDF aus, das Ihnen begegnet.',
    ctaTexte: 'Kostenlose PDF-Werkzeuge, ohne Konto, ohne Limite und ohne Wasserzeichen. Die Datei bleibt auf Ihrem Gerät.',
    ctaBouton: 'Alle Werkzeuge ansehen',
    ctaEtude: 'Zur Netzwerkmessung',
  },
}

const ETUDE = { fr: 'Mesure réseau VellumPDF du 29 août 2026', de: 'Netzwerkmessung VellumPDF vom 29. August 2026' }

const contenus: Record<string, Record<LangComparatif, ComparatifContent>> = {
  // ------------------------------------------------------------------ iLovePDF
  ilovepdf: {
    fr: {
      nom: 'iLovePDF',
      eyebrow: 'Alternative à iLovePDF',
      h1: 'Alternative à iLovePDF, sans téléverser vos fichiers',
      reponse:
        'VellumPDF fait les mêmes gestes courants qu’iLovePDF — fusionner, compresser, convertir en Word, OCR, signer, protéger — mais dans votre navigateur : le fichier ne quitte jamais votre appareil. iLovePDF traite les documents sur ses serveurs et les supprime dans les deux heures. VellumPDF est gratuit, sans compte, sans plafond de taille fixé par le site, et fonctionne hors connexion.',
      tableTitle: 'VellumPDF et iLovePDF, côte à côte.',
      rows: [
        { label: 'Où le fichier est traité', vellum: 'Dans votre navigateur, sur votre appareil', autre: 'Sur les serveurs d’iLovePDF (traitement dans l’Espace économique européen)' },
        { label: 'Conservation du fichier', vellum: 'Aucune : il n’est jamais transmis', autre: 'Supprimé automatiquement dans les deux heures (documents signés : jusqu’à cinq ans)' },
        { label: 'Taille maximale, version gratuite', vellum: 'Aucun plafond fixé par le site ; seule la mémoire de l’appareil limite', autre: 'Selon l’outil : 15 Mo pour PDF vers Word et l’OCR, 100 Mo pour la fusion, 200 Mo pour la compression' },
        { label: 'Fichiers par tâche, version gratuite', vellum: 'Pas de limite fixée', autre: 'Par exemple 25 pour la fusion, 2 pour la compression' },
        { label: 'Compte', vellum: 'Aucun', autre: 'Version gratuite sans inscription, selon ses conditions d’utilisation' },
        { label: 'Hors connexion', vellum: 'Oui, dans le navigateur, une fois le site installé', autre: 'Avec l’application de bureau (Windows, macOS), certaines fonctions demandant Internet' },
        { label: 'Prix', vellum: 'Gratuit', autre: 'Version gratuite limitée ; Premium à 60 € par an ou 9 € par mois' },
      ],
      forces: {
        titre: 'Ce qu’iLovePDF fait bien',
        points: [
          'Un catalogue d’outils large et une interface connue de beaucoup de monde.',
          'Des applications pour Windows, macOS, iOS et Android, et un espace de travail en ligne pour les équipes.',
          'Des demandes de signature envoyées à d’autres personnes, avec suivi.',
          'Une politique claire : suppression automatique des fichiers dans les deux heures.',
        ],
      },
      choisir: {
        titre: 'Quand choisir l’un ou l’autre',
        points: [
          'Gardez iLovePDF si vous faites signer des documents par des tiers à distance, ou si votre équipe travaille déjà dans son espace partagé.',
          'Choisissez VellumPDF quand le document ne doit pas sortir de votre poste : contrat, bulletin de salaire, dossier médical, pièce d’identité.',
          'Choisissez VellumPDF quand un fichier dépasse les plafonds gratuits, ou quand la connexion manque.',
        ],
      },
      difference: {
        titre: 'La vraie différence : le trajet du document',
        paragraphes: [
          'iLovePDF fonctionne comme la plupart des suites en ligne : vous déposez le fichier, il part sur un serveur, le résultat revient, puis l’original est effacé dans les deux heures. Lors de notre mesure réseau du 29 août 2026, le fichier déposé dans l’outil de compression partait vers api110.ilovepdf.com (hébergeur OVH, Allemagne) dès le dépôt, avant même un clic sur « Compresser ».',
          'VellumPDF exécute le même travail dans le navigateur, grâce à WebAssembly. Il n’y a pas de serveur de traitement : rien à supprimer, rien à déclarer comme sous-traitant dans un registre de traitement, rien à expliquer à un client soumis au secret professionnel.',
        ],
      },
      outils: {
        titre: 'Les outils VellumPDF qui remplacent les plus utilisés d’iLovePDF',
        slugs: ['fusionner', 'compresser', 'pdf-vers-word', 'ocr', 'signer', 'proteger', 'diviser', 'office-vers-pdf'],
      },
      verifier:
        'Ouvrez un outil VellumPDF, coupez le Wi-Fi, puis déposez votre fichier : le traitement aboutit, parce que rien n’a besoin de partir. Faites le même essai sur iLovePDF : sans connexion, le dépôt échoue, puisque le serveur fait le travail. Votre service informatique peut aussi le constater dans l’onglet Réseau des outils de développement.',
      faq: [
        {
          q: 'VellumPDF est-il vraiment gratuit, comme iLovePDF ?',
          a: 'Oui. Les outils de VellumPDF sont gratuits, sans compte, sans filigrane et sans plafond de taille fixé par le site. Une offre payante existe pour les études d’avocats et les fiduciaires (attestation de traitement local, installation sur site), mais les outils restent gratuits pour tout le monde.',
        },
        {
          q: 'Où iLovePDF traite-t-il mes fichiers ?',
          a: 'Sur ses propres serveurs : ses conditions d’utilisation parlent de fichiers traités « sur les serveurs d’iLovePDF » et supprimés dans les deux heures. Sa politique de confidentialité indique un traitement des données dans l’Espace économique européen. Lors de notre mesure du 29 août 2026, le fichier partait vers un serveur OVH situé en Allemagne.',
        },
        {
          q: 'VellumPDF fait-il tout ce que fait iLovePDF ?',
          a: 'Les gestes courants, oui : fusionner, diviser, compresser, convertir vers et depuis Word, OCR, signer, protéger, caviarder, numéroter. Ce que VellumPDF ne fait pas : envoyer une demande de signature à une autre personne et la suivre, ni stocker vos documents dans un espace en ligne. C’est la contrepartie d’un outil qui ne transmet rien.',
        },
        {
          q: 'Puis-je utiliser VellumPDF sans connexion ?',
          a: 'Oui. Une fois le site ouvert, ou installé comme application depuis le navigateur, les outils fonctionnent hors connexion, sur ordinateur comme sur téléphone, sans rien télécharger d’autre.',
        },
      ],
      sources: [
        { label: 'iLovePDF, sécurité (suppression dans les deux heures)', url: 'https://www.ilovepdf.com/help/security' },
        { label: 'iLovePDF, conditions d’utilisation', url: 'https://www.ilovepdf.com/help/terms' },
        { label: 'iLovePDF, tarifs et limites de la version gratuite', url: 'https://www.ilovepdf.com/pricing' },
        { label: 'iLovePDF, application de bureau', url: 'https://www.ilovepdf.com/desktop' },
        { label: ETUDE.fr, url: '/etude' },
      ],
    },
    de: {
      nom: 'iLovePDF',
      eyebrow: 'Alternative zu iLovePDF',
      h1: 'Alternative zu iLovePDF, ohne Ihre Dateien hochzuladen',
      reponse:
        'VellumPDF erledigt die gleichen gängigen Handgriffe wie iLovePDF — zusammenfügen, komprimieren, in Word umwandeln, OCR, signieren, schützen —, aber in Ihrem Browser: Die Datei verlässt Ihr Gerät nie. iLovePDF verarbeitet Dokumente auf seinen Servern und löscht sie innerhalb von zwei Stunden. VellumPDF ist kostenlos, ohne Konto, ohne von der Website festgelegte Grössenlimite und funktioniert offline.',
      tableTitle: 'VellumPDF und iLovePDF im Vergleich.',
      rows: [
        { label: 'Wo die Datei verarbeitet wird', vellum: 'In Ihrem Browser, auf Ihrem Gerät', autre: 'Auf den Servern von iLovePDF (Verarbeitung im Europäischen Wirtschaftsraum)' },
        { label: 'Aufbewahrung der Datei', vellum: 'Keine: Sie wird nie übertragen', autre: 'Automatisch gelöscht innert zwei Stunden (signierte Dokumente: bis zu fünf Jahre)' },
        { label: 'Maximale Grösse, Gratisversion', vellum: 'Keine Limite der Website; nur der Arbeitsspeicher des Geräts begrenzt', autre: 'Je nach Werkzeug: 15 MB für PDF in Word und OCR, 100 MB für Zusammenfügen, 200 MB für Komprimieren' },
        { label: 'Dateien pro Aufgabe, Gratisversion', vellum: 'Keine festgelegte Limite', autre: 'Zum Beispiel 25 beim Zusammenfügen, 2 beim Komprimieren' },
        { label: 'Konto', vellum: 'Keines', autre: 'Gratisversion ohne Registrierung, laut Nutzungsbedingungen' },
        { label: 'Offline', vellum: 'Ja, im Browser, sobald die Website installiert ist', autre: 'Mit der Desktop-App (Windows, macOS); einige Funktionen brauchen Internet' },
        { label: 'Preis', vellum: 'Kostenlos', autre: 'Begrenzte Gratisversion; Premium 60 € pro Jahr oder 9 € pro Monat' },
      ],
      forces: {
        titre: 'Was iLovePDF gut macht',
        points: [
          'Ein breites Werkzeugangebot und eine Oberfläche, die viele kennen.',
          'Apps für Windows, macOS, iOS und Android sowie ein Online-Arbeitsbereich für Teams.',
          'Signaturanfragen an andere Personen, mit Nachverfolgung.',
          'Eine klare Regel: automatische Löschung der Dateien innert zwei Stunden.',
        ],
      },
      choisir: {
        titre: 'Wann Sie welches wählen',
        points: [
          'Bleiben Sie bei iLovePDF, wenn Sie Dokumente aus der Ferne von Dritten signieren lassen oder Ihr Team bereits in dessen Arbeitsbereich arbeitet.',
          'Wählen Sie VellumPDF, wenn das Dokument Ihren Rechner nicht verlassen darf: Vertrag, Lohnabrechnung, Krankenakte, Ausweis.',
          'Wählen Sie VellumPDF, wenn eine Datei die Gratislimiten überschreitet oder keine Verbindung besteht.',
        ],
      },
      difference: {
        titre: 'Der eigentliche Unterschied: der Weg des Dokuments',
        paragraphes: [
          'iLovePDF funktioniert wie die meisten Online-Dienste: Sie legen die Datei ab, sie geht an einen Server, das Ergebnis kommt zurück, und das Original wird innert zwei Stunden gelöscht. Bei unserer Netzwerkmessung vom 29. August 2026 ging die im Komprimierungswerkzeug abgelegte Datei schon beim Ablegen an api110.ilovepdf.com (Hoster OVH, Deutschland), noch vor einem Klick auf «Komprimieren».',
          'VellumPDF erledigt dieselbe Arbeit im Browser, dank WebAssembly. Es gibt keinen Verarbeitungsserver: nichts zu löschen, kein Auftragsbearbeiter für Ihr Bearbeitungsverzeichnis, nichts einer Mandantschaft zu erklären, die dem Berufsgeheimnis untersteht.',
        ],
      },
      outils: {
        titre: 'Die VellumPDF-Werkzeuge für die meistgenutzten Funktionen von iLovePDF',
        slugs: ['fusionner', 'compresser', 'pdf-vers-word', 'ocr', 'signer', 'proteger', 'diviser', 'office-vers-pdf'],
      },
      verifier:
        'Öffnen Sie ein VellumPDF-Werkzeug, schalten Sie das WLAN aus und legen Sie Ihre Datei ab: Die Verarbeitung klappt, weil nichts übertragen werden muss. Machen Sie denselben Versuch bei iLovePDF: Ohne Verbindung scheitert das Hochladen, denn dort arbeitet der Server. Ihre Informatik kann es auch im Netzwerk-Tab der Entwicklertools nachprüfen.',
      faq: [
        {
          q: 'Ist VellumPDF wirklich kostenlos, wie iLovePDF?',
          a: 'Ja. Die Werkzeuge von VellumPDF sind kostenlos, ohne Konto, ohne Wasserzeichen und ohne von der Website festgelegte Grössenlimite. Für Anwaltskanzleien und Treuhandbüros gibt es ein kostenpflichtiges Angebot (Bescheinigung der lokalen Verarbeitung, Installation vor Ort); die Werkzeuge bleiben für alle kostenlos.',
        },
        {
          q: 'Wo verarbeitet iLovePDF meine Dateien?',
          a: 'Auf eigenen Servern: Die Nutzungsbedingungen sprechen von Dateien, die «auf den Servern von iLovePDF» verarbeitet und innert zwei Stunden gelöscht werden. Laut Datenschutzerklärung erfolgt die Verarbeitung im Europäischen Wirtschaftsraum. Bei unserer Messung vom 29. August 2026 ging die Datei an einen OVH-Server in Deutschland.',
        },
        {
          q: 'Kann VellumPDF alles, was iLovePDF kann?',
          a: 'Die gängigen Handgriffe ja: zusammenfügen, teilen, komprimieren, von und nach Word umwandeln, OCR, signieren, schützen, schwärzen, nummerieren. Was VellumPDF nicht tut: eine Signaturanfrage an eine andere Person senden und verfolgen oder Ihre Dokumente online speichern. Das ist die Kehrseite eines Werkzeugs, das nichts überträgt.',
        },
        {
          q: 'Kann ich VellumPDF ohne Verbindung nutzen?',
          a: 'Ja. Sobald die Website geöffnet oder über den Browser als App installiert ist, funktionieren die Werkzeuge offline, auf dem Computer wie auf dem Telefon, ohne weiteren Download.',
        },
      ],
      sources: [
        { label: 'iLovePDF, Sicherheit (Löschung innert zwei Stunden)', url: 'https://www.ilovepdf.com/help/security' },
        { label: 'iLovePDF, Nutzungsbedingungen', url: 'https://www.ilovepdf.com/help/terms' },
        { label: 'iLovePDF, Preise und Limiten der Gratisversion', url: 'https://www.ilovepdf.com/pricing' },
        { label: 'iLovePDF, Desktop-App', url: 'https://www.ilovepdf.com/desktop' },
        { label: ETUDE.de, url: '/etude' },
      ],
    },
  },

  // ------------------------------------------------------------------ Smallpdf
  smallpdf: {
    fr: {
      nom: 'Smallpdf',
      eyebrow: 'Alternative à Smallpdf',
      h1: 'Alternative à Smallpdf : gratuite, sans limite de deux tâches par jour',
      reponse:
        'VellumPDF est une alternative suisse et gratuite à Smallpdf. La version gratuite de Smallpdf permet deux tâches par jour et traite les fichiers sur des serveurs dans l’Union européenne, d’où ils sont supprimés après une heure. VellumPDF n’impose aucune limite quotidienne et traite tout dans votre navigateur : le document ne quitte jamais votre appareil, sans compte et même hors connexion.',
      tableTitle: 'VellumPDF et Smallpdf, côte à côte.',
      rows: [
        { label: 'Où le fichier est traité', vellum: 'Dans votre navigateur, sur votre appareil', autre: 'Sur des serveurs Hetzner situés dans l’Union européenne' },
        { label: 'Conservation du fichier', vellum: 'Aucune : il n’est jamais transmis', autre: 'Supprimé des serveurs après une heure, sauf si vous l’enregistrez dans votre espace' },
        { label: 'Usage gratuit', vellum: 'Illimité', autre: 'Deux tâches par jour' },
        { label: 'Compte', vellum: 'Aucun', autre: 'Pas nécessaire pour les outils ; nécessaire pour le partage' },
        { label: 'OCR et traitement par lots', vellum: 'Gratuits', autre: 'Réservés à l’abonnement Pro' },
        { label: 'Hors connexion', vellum: 'Oui, dans le navigateur, sur ordinateur et téléphone', autre: 'Avec l’application de bureau pour Windows, réservée au Pro' },
        { label: 'Prix', vellum: 'Gratuit', autre: 'Pro dès 10 CHF par mois, facturé 120 CHF par an' },
        { label: 'Éditeur', vellum: 'Éditeur indépendant, canton de Genève', autre: 'Smallpdf AG, Zurich' },
      ],
      forces: {
        titre: 'Ce que Smallpdf fait bien',
        points: [
          'Une interface soignée et simple, qui a rendu ces outils accessibles à tous.',
          'Un espace de stockage et de partage en ligne pour retrouver ses documents.',
          'Une entreprise suisse, qui annonce clairement où et combien de temps elle garde les fichiers.',
        ],
      },
      choisir: {
        titre: 'Quand choisir l’un ou l’autre',
        points: [
          'Gardez Smallpdf si vous voulez stocker et partager vos PDF depuis un espace en ligne, et si l’abonnement Pro vous convient.',
          'Choisissez VellumPDF si vous dépassez deux tâches par jour sans vouloir payer d’abonnement.',
          'Choisissez VellumPDF quand le document ne doit être confié à aucun serveur, même pour une heure.',
        ],
      },
      difference: {
        titre: 'La vraie différence : suppression promise ou transmission absente',
        paragraphes: [
          'Smallpdf indique traiter les fichiers téléversés avec l’hébergeur Hetzner, sur des serveurs de l’Union européenne, et les supprimer après une heure. C’est une promesse de suppression, sérieuse, mais qui intervient après la transmission.',
          'VellumPDF supprime la question : le traitement se fait dans le navigateur, grâce à WebAssembly, et aucun fichier n’est envoyé. Pour une fiduciaire, une étude d’avocats ou un service RH, il n’y a donc aucun sous-traitant à inscrire au registre de traitement pour ces opérations. Note d’honnêteté : notre mesure réseau du 29 août 2026 n’a pas pu observer Smallpdf ; nous ne lui attribuons donc aucun résultat de mesure.',
        ],
      },
      outils: {
        titre: 'Les outils VellumPDF qui remplacent les plus utilisés de Smallpdf',
        slugs: ['compresser', 'fusionner', 'pdf-vers-word', 'ocr', 'signer', 'diviser', 'lot', 'pdf-vers-images'],
      },
      verifier:
        'Ouvrez un outil VellumPDF, coupez le Wi-Fi, puis déposez votre fichier : le traitement aboutit, parce que rien n’a besoin de partir. Votre service informatique peut le confirmer en deux minutes dans l’onglet Réseau des outils de développement du navigateur : aucune requête ne part avec le document.',
      faq: [
        {
          q: 'Existe-t-il une alternative gratuite à Smallpdf sans limite quotidienne ?',
          a: 'Oui. VellumPDF propose les mêmes gestes courants — compresser, fusionner, convertir en Word, OCR, signer — gratuitement et sans limite de tâches. La version gratuite de Smallpdf, elle, permet deux tâches par jour.',
        },
        {
          q: 'Smallpdf est suisse : mes fichiers restent-ils en Suisse ?',
          a: 'Smallpdf AG a son siège à Zurich, mais sa politique de confidentialité indique que les fichiers téléversés sont traités par l’hébergeur Hetzner et peuvent être stockés temporairement sur des serveurs situés dans l’Union européenne. Avec VellumPDF, le fichier reste sur votre propre appareil.',
        },
        {
          q: 'L’OCR est-il gratuit sur VellumPDF ?',
          a: 'Oui. La reconnaissance de texte s’exécute dans votre navigateur et rend un PDF scanné cherchable et copiable, sans compte. Chez Smallpdf, l’OCR fait partie des fonctions de l’abonnement Pro.',
        },
        {
          q: 'Faut-il installer quelque chose ?',
          a: 'Non. VellumPDF fonctionne dans le navigateur, sur Windows, macOS, Linux, Android et iPhone. On peut l’installer comme application depuis le navigateur pour l’utiliser hors connexion, mais ce n’est pas obligatoire.',
        },
      ],
      sources: [
        { label: 'Smallpdf, assistance (deux tâches par jour)', url: 'https://smallpdf.com/support' },
        { label: 'Smallpdf, politique de confidentialité (Hetzner, Union européenne, siège à Zurich)', url: 'https://smallpdf.com/privacy' },
        { label: 'Smallpdf, outil de fusion (suppression après une heure)', url: 'https://smallpdf.com/merge-pdf' },
        { label: 'Smallpdf, tarifs', url: 'https://smallpdf.com/pricing' },
        { label: 'Smallpdf, guide de démarrage (fonctions Pro)', url: 'https://smallpdf.com/starter-guide-to-smallpdf' },
        { label: ETUDE.fr, url: '/etude' },
      ],
    },
    de: {
      nom: 'Smallpdf',
      eyebrow: 'Alternative zu Smallpdf',
      h1: 'Alternative zu Smallpdf: kostenlos, ohne Limite von zwei Aufgaben pro Tag',
      reponse:
        'VellumPDF ist eine kostenlose Schweizer Alternative zu Smallpdf. Die Gratisversion von Smallpdf erlaubt zwei Aufgaben pro Tag und verarbeitet die Dateien auf Servern in der Europäischen Union, wo sie nach einer Stunde gelöscht werden. VellumPDF kennt keine Tageslimite und verarbeitet alles in Ihrem Browser: Das Dokument verlässt Ihr Gerät nie, ohne Konto und auch offline.',
      tableTitle: 'VellumPDF und Smallpdf im Vergleich.',
      rows: [
        { label: 'Wo die Datei verarbeitet wird', vellum: 'In Ihrem Browser, auf Ihrem Gerät', autre: 'Auf Hetzner-Servern in der Europäischen Union' },
        { label: 'Aufbewahrung der Datei', vellum: 'Keine: Sie wird nie übertragen', autre: 'Nach einer Stunde von den Servern gelöscht, ausser Sie speichern sie in Ihrem Bereich' },
        { label: 'Gratisnutzung', vellum: 'Unbegrenzt', autre: 'Zwei Aufgaben pro Tag' },
        { label: 'Konto', vellum: 'Keines', autre: 'Für die Werkzeuge nicht nötig; für das Teilen nötig' },
        { label: 'OCR und Stapelverarbeitung', vellum: 'Kostenlos', autre: 'Dem Pro-Abo vorbehalten' },
        { label: 'Offline', vellum: 'Ja, im Browser, auf Computer und Telefon', autre: 'Mit der Desktop-App für Windows, dem Pro-Abo vorbehalten' },
        { label: 'Preis', vellum: 'Kostenlos', autre: 'Pro ab 10 CHF pro Monat, verrechnet mit 120 CHF pro Jahr' },
        { label: 'Anbieter', vellum: 'Unabhängiger Anbieter, Kanton Genf', autre: 'Smallpdf AG, Zürich' },
      ],
      forces: {
        titre: 'Was Smallpdf gut macht',
        points: [
          'Eine gepflegte, einfache Oberfläche, die diese Werkzeuge allen zugänglich gemacht hat.',
          'Ein Online-Speicher zum Wiederfinden und Teilen von Dokumenten.',
          'Ein Schweizer Unternehmen, das klar angibt, wo und wie lange es die Dateien aufbewahrt.',
        ],
      },
      choisir: {
        titre: 'Wann Sie welches wählen',
        points: [
          'Bleiben Sie bei Smallpdf, wenn Sie Ihre PDF online speichern und teilen möchten und das Pro-Abo für Sie passt.',
          'Wählen Sie VellumPDF, wenn Sie mehr als zwei Aufgaben pro Tag erledigen, ohne ein Abo zu bezahlen.',
          'Wählen Sie VellumPDF, wenn das Dokument keinem Server anvertraut werden darf, auch nicht für eine Stunde.',
        ],
      },
      difference: {
        titre: 'Der eigentliche Unterschied: Löschversprechen oder gar keine Übertragung',
        paragraphes: [
          'Smallpdf gibt an, hochgeladene Dateien mit dem Hoster Hetzner auf Servern in der Europäischen Union zu verarbeiten und nach einer Stunde zu löschen. Das ist ein ernsthaftes Löschversprechen, aber es greift nach der Übertragung.',
          'VellumPDF erspart die Frage: Die Verarbeitung läuft im Browser, dank WebAssembly, und keine Datei wird gesendet. Für ein Treuhandbüro, eine Anwaltskanzlei oder eine Personalabteilung gibt es für diese Vorgänge also keinen Auftragsbearbeiter im Bearbeitungsverzeichnis. Der Ehrlichkeit halber: Unsere Netzwerkmessung vom 29. August 2026 konnte Smallpdf nicht erfassen; wir schreiben Smallpdf deshalb kein Messergebnis zu.',
        ],
      },
      outils: {
        titre: 'Die VellumPDF-Werkzeuge für die meistgenutzten Funktionen von Smallpdf',
        slugs: ['compresser', 'fusionner', 'pdf-vers-word', 'ocr', 'signer', 'diviser', 'lot', 'pdf-vers-images'],
      },
      verifier:
        'Öffnen Sie ein VellumPDF-Werkzeug, schalten Sie das WLAN aus und legen Sie Ihre Datei ab: Die Verarbeitung klappt, weil nichts übertragen werden muss. Ihre Informatik kann das in zwei Minuten im Netzwerk-Tab der Entwicklertools bestätigen: Keine Anfrage verlässt das Gerät mit dem Dokument.',
      faq: [
        {
          q: 'Gibt es eine kostenlose Alternative zu Smallpdf ohne Tageslimite?',
          a: 'Ja. VellumPDF bietet die gleichen gängigen Handgriffe — komprimieren, zusammenfügen, in Word umwandeln, OCR, signieren — kostenlos und ohne Aufgabenlimite. Die Gratisversion von Smallpdf erlaubt zwei Aufgaben pro Tag.',
        },
        {
          q: 'Smallpdf ist schweizerisch: Bleiben meine Dateien in der Schweiz?',
          a: 'Die Smallpdf AG hat ihren Sitz in Zürich, doch laut ihrer Datenschutzerklärung werden hochgeladene Dateien vom Hoster Hetzner verarbeitet und können vorübergehend auf Servern in der Europäischen Union gespeichert werden. Mit VellumPDF bleibt die Datei auf Ihrem eigenen Gerät.',
        },
        {
          q: 'Ist die OCR bei VellumPDF kostenlos?',
          a: 'Ja. Die Texterkennung läuft in Ihrem Browser und macht ein gescanntes PDF durchsuchbar und kopierbar, ohne Konto. Bei Smallpdf gehört die OCR zu den Funktionen des Pro-Abos.',
        },
        {
          q: 'Muss ich etwas installieren?',
          a: 'Nein. VellumPDF läuft im Browser, auf Windows, macOS, Linux, Android und iPhone. Sie können es über den Browser als App installieren, um es offline zu nutzen, müssen es aber nicht.',
        },
      ],
      sources: [
        { label: 'Smallpdf, Support (zwei Aufgaben pro Tag)', url: 'https://smallpdf.com/support' },
        { label: 'Smallpdf, Datenschutzerklärung (Hetzner, Europäische Union, Sitz in Zürich)', url: 'https://smallpdf.com/privacy' },
        { label: 'Smallpdf, Werkzeug Zusammenfügen (Löschung nach einer Stunde)', url: 'https://smallpdf.com/merge-pdf' },
        { label: 'Smallpdf, Preise', url: 'https://smallpdf.com/pricing' },
        { label: 'Smallpdf, Einstiegsleitfaden (Pro-Funktionen)', url: 'https://smallpdf.com/starter-guide-to-smallpdf' },
        { label: ETUDE.de, url: '/etude' },
      ],
    },
  },

  // ------------------------------------------------------------------ PDF24
  pdf24: {
    fr: {
      nom: 'PDF24',
      eyebrow: 'Alternative à PDF24',
      h1: 'Alternative à PDF24 : le traitement local, sur Mac, Linux et téléphone',
      reponse:
        'PDF24 est gratuit et sans limite, mais ses outils en ligne traitent les fichiers sur ses serveurs ; le traitement local n’existe qu’avec PDF24 Creator, réservé à Windows. VellumPDF est lui aussi gratuit et sans limite, et traite tout dans le navigateur, sur n’importe quel système — Windows, macOS, Linux, Android, iPhone — sans installation : le fichier ne quitte jamais l’appareil.',
      tableTitle: 'VellumPDF et PDF24, côte à côte.',
      rows: [
        { label: 'Où le fichier est traité (outils en ligne)', vellum: 'Dans votre navigateur, sur votre appareil', autre: 'Sur les serveurs de PDF24, dans des centres de données de l’Union européenne' },
        { label: 'Conservation du fichier', vellum: 'Aucune : il n’est jamais transmis', autre: 'Supprimé du serveur dans l’heure qui suit le traitement' },
        { label: 'Traitement local', vellum: 'Partout, dans le navigateur', autre: 'Avec PDF24 Creator, à installer, sur Windows seulement' },
        { label: 'Limites', vellum: 'Aucune limite fixée', autre: 'Aucune limite artificielle annoncée' },
        { label: 'Compte', vellum: 'Aucun', autre: 'Aucun' },
        { label: 'Financement', vellum: 'Gratuit ; offre payante pour les cabinets soumis au secret', autre: 'Gratuit, financé par de la publicité discrète' },
        { label: 'Éditeur', vellum: 'Éditeur indépendant, canton de Genève', autre: 'Geek Software GmbH, Berlin' },
      ],
      forces: {
        titre: 'Ce que PDF24 fait bien',
        points: [
          'Une gratuité réelle et généreuse, sans inscription et sans limite artificielle.',
          'Un très large choix d’outils.',
          'PDF24 Creator, une application Windows gratuite qui travaille aussi hors connexion.',
        ],
      },
      choisir: {
        titre: 'Quand choisir l’un ou l’autre',
        points: [
          'Sur un PC Windows où vous pouvez installer des logiciels, PDF24 Creator traite aussi vos fichiers en local : c’est une bonne option.',
          'Choisissez VellumPDF sur Mac, Linux, téléphone ou tablette, ou sur un poste où l’installation de logiciels est bloquée.',
          'Choisissez VellumPDF plutôt que les outils en ligne de PDF24 dès que le document ne doit pas partir sur un serveur.',
        ],
      },
      difference: {
        titre: 'La vraie différence : deux PDF24, un seul VellumPDF',
        paragraphes: [
          'PDF24 existe sous deux formes. Les outils en ligne, utilisables partout, envoient le fichier sur les serveurs de l’éditeur. Lors de notre mesure réseau du 29 août 2026, le fichier déposé dans l’outil de compression partait vers filetools14.pdf24.org (hébergeur Hetzner, Nuremberg), malgré la mention « Secure » affichée. Le logiciel PDF24 Creator, lui, travaille en local, mais seulement sur Windows.',
          'VellumPDF réunit les deux avantages : la simplicité d’un site web et le traitement local d’un logiciel installé. Le travail s’exécute dans le navigateur grâce à WebAssembly, sur tous les systèmes, et le site peut s’installer comme une application pour fonctionner hors connexion.',
        ],
      },
      outils: {
        titre: 'Les outils VellumPDF qui remplacent les plus utilisés de PDF24',
        slugs: ['fusionner', 'compresser', 'diviser', 'pdf-vers-word', 'ocr', 'signer', 'proteger', 'pdf-a'],
      },
      verifier:
        'Ouvrez un outil VellumPDF, coupez le Wi-Fi, puis déposez votre fichier : le traitement aboutit, parce que rien n’a besoin de partir. Avec les outils en ligne de PDF24, le même essai échoue, puisque le serveur fait le travail. Votre service informatique peut aussi le constater dans l’onglet Réseau des outils de développement.',
      faq: [
        {
          q: 'PDF24 envoie-t-il mes fichiers sur un serveur ?',
          a: 'Les outils en ligne de PDF24, oui : l’éditeur indique qu’ils traitent les fichiers sur des serveurs PDF24 situés dans des centres de données de l’Union européenne, et qu’ils les suppriment dans l’heure. Seul le logiciel PDF24 Creator, pour Windows, traite les fichiers en local.',
        },
        {
          q: 'Existe-t-il un équivalent de PDF24 Creator pour Mac ?',
          a: 'PDF24 indique que Creator ne s’installe que sur Windows. Sur Mac, VellumPDF offre un traitement local comparable sans rien installer : il fonctionne dans Safari, Chrome ou Firefox, et peut s’installer comme application depuis le navigateur pour travailler hors connexion.',
        },
        {
          q: 'VellumPDF est-il gratuit comme PDF24 ?',
          a: 'Oui : outils gratuits, sans compte, sans filigrane, sans plafond de taille fixé par le site. Une offre payante existe pour les études d’avocats et les fiduciaires, qui ont besoin d’une attestation écrite de traitement local.',
        },
        {
          q: 'Puis-je convertir en PDF/A pour l’archivage ?',
          a: 'Oui. L’outil « Convertir en PDF/A » de VellumPDF produit un fichier destiné à l’archivage, dans le navigateur, sans envoyer le document.',
        },
      ],
      sources: [
        { label: 'PDF24 Tools, page d’accueil (traitement sur serveurs, pas de limite artificielle)', url: 'https://tools.pdf24.org/en/' },
        { label: 'PDF24 Tools, FAQ (suppression dans l’heure, centres de données dans l’UE, financement)', url: 'https://tools.pdf24.org/en/faq' },
        { label: 'PDF24 Creator (Windows seulement)', url: 'https://tools.pdf24.org/en/creator' },
        { label: 'PDF24, mentions légales', url: 'https://www.pdf24.org/en/legal-notice' },
        { label: ETUDE.fr, url: '/etude' },
      ],
    },
    de: {
      nom: 'PDF24',
      eyebrow: 'Alternative zu PDF24',
      h1: 'Alternative zu PDF24: lokale Verarbeitung auch auf Mac, Linux und Telefon',
      reponse:
        'PDF24 ist kostenlos und ohne Limite, doch seine Online-Werkzeuge verarbeiten die Dateien auf eigenen Servern; lokal arbeitet nur PDF24 Creator, und das nur unter Windows. VellumPDF ist ebenfalls kostenlos und ohne Limite und verarbeitet alles im Browser, auf jedem System — Windows, macOS, Linux, Android, iPhone — ohne Installation: Die Datei verlässt das Gerät nie.',
      tableTitle: 'VellumPDF und PDF24 im Vergleich.',
      rows: [
        { label: 'Wo die Datei verarbeitet wird (Online-Werkzeuge)', vellum: 'In Ihrem Browser, auf Ihrem Gerät', autre: 'Auf PDF24-Servern in Rechenzentren der Europäischen Union' },
        { label: 'Aufbewahrung der Datei', vellum: 'Keine: Sie wird nie übertragen', autre: 'Innert einer Stunde nach der Verarbeitung vom Server gelöscht' },
        { label: 'Lokale Verarbeitung', vellum: 'Überall, im Browser', autre: 'Mit PDF24 Creator, zu installieren, nur unter Windows' },
        { label: 'Limiten', vellum: 'Keine festgelegte Limite', autre: 'Keine künstlichen Limiten angegeben' },
        { label: 'Konto', vellum: 'Keines', autre: 'Keines' },
        { label: 'Finanzierung', vellum: 'Kostenlos; kostenpflichtiges Angebot für Kanzleien mit Berufsgeheimnis', autre: 'Kostenlos, finanziert durch dezente Werbung' },
        { label: 'Anbieter', vellum: 'Unabhängiger Anbieter, Kanton Genf', autre: 'Geek Software GmbH, Berlin' },
      ],
      forces: {
        titre: 'Was PDF24 gut macht',
        points: [
          'Echte, grosszügige Gratisnutzung, ohne Anmeldung und ohne künstliche Limite.',
          'Eine sehr grosse Auswahl an Werkzeugen.',
          'PDF24 Creator, eine kostenlose Windows-Anwendung, die auch offline arbeitet.',
        ],
      },
      choisir: {
        titre: 'Wann Sie welches wählen',
        points: [
          'Auf einem Windows-PC, auf dem Sie Software installieren dürfen, verarbeitet PDF24 Creator Ihre Dateien ebenfalls lokal: eine gute Wahl.',
          'Wählen Sie VellumPDF auf Mac, Linux, Telefon oder Tablet oder auf einem Arbeitsplatz, auf dem Installationen gesperrt sind.',
          'Wählen Sie VellumPDF statt der Online-Werkzeuge von PDF24, sobald das Dokument nicht auf einen Server gehen darf.',
        ],
      },
      difference: {
        titre: 'Der eigentliche Unterschied: zwei PDF24, ein VellumPDF',
        paragraphes: [
          'PDF24 gibt es in zwei Formen. Die Online-Werkzeuge, überall nutzbar, senden die Datei an die Server des Anbieters. Bei unserer Netzwerkmessung vom 29. August 2026 ging die im Komprimierungswerkzeug abgelegte Datei an filetools14.pdf24.org (Hoster Hetzner, Nürnberg), trotz des eingeblendeten Hinweises «Secure». Die Software PDF24 Creator arbeitet dagegen lokal, aber nur unter Windows.',
          'VellumPDF verbindet beide Vorteile: die Einfachheit einer Website und die lokale Verarbeitung einer installierten Software. Die Arbeit läuft dank WebAssembly im Browser, auf allen Systemen, und die Website lässt sich als App installieren, um offline zu funktionieren.',
        ],
      },
      outils: {
        titre: 'Die VellumPDF-Werkzeuge für die meistgenutzten Funktionen von PDF24',
        slugs: ['fusionner', 'compresser', 'diviser', 'pdf-vers-word', 'ocr', 'signer', 'proteger', 'pdf-a'],
      },
      verifier:
        'Öffnen Sie ein VellumPDF-Werkzeug, schalten Sie das WLAN aus und legen Sie Ihre Datei ab: Die Verarbeitung klappt, weil nichts übertragen werden muss. Mit den Online-Werkzeugen von PDF24 scheitert derselbe Versuch, denn dort arbeitet der Server. Ihre Informatik kann es auch im Netzwerk-Tab der Entwicklertools nachprüfen.',
      faq: [
        {
          q: 'Sendet PDF24 meine Dateien an einen Server?',
          a: 'Die Online-Werkzeuge von PDF24 ja: Der Anbieter gibt an, die Dateien auf PDF24-Servern in Rechenzentren der Europäischen Union zu verarbeiten und innert einer Stunde zu löschen. Nur die Software PDF24 Creator für Windows verarbeitet die Dateien lokal.',
        },
        {
          q: 'Gibt es ein Gegenstück zu PDF24 Creator für den Mac?',
          a: 'Laut PDF24 lässt sich Creator nur unter Windows installieren. Auf dem Mac bietet VellumPDF eine vergleichbare lokale Verarbeitung ohne Installation: Es läuft in Safari, Chrome oder Firefox und lässt sich über den Browser als App installieren, um offline zu arbeiten.',
        },
        {
          q: 'Ist VellumPDF kostenlos wie PDF24?',
          a: 'Ja: kostenlose Werkzeuge, ohne Konto, ohne Wasserzeichen, ohne von der Website festgelegte Grössenlimite. Für Anwaltskanzleien und Treuhandbüros, die eine schriftliche Bescheinigung der lokalen Verarbeitung brauchen, gibt es ein kostenpflichtiges Angebot.',
        },
        {
          q: 'Kann ich für die Archivierung in PDF/A umwandeln?',
          a: 'Ja. Das Werkzeug «In PDF/A umwandeln» von VellumPDF erstellt eine Datei für die Archivierung, im Browser, ohne das Dokument zu senden.',
        },
      ],
      sources: [
        { label: 'PDF24 Tools, Startseite (Verarbeitung auf Servern, keine künstlichen Limiten)', url: 'https://tools.pdf24.org/en/' },
        { label: 'PDF24 Tools, FAQ (Löschung innert einer Stunde, Rechenzentren in der EU, Finanzierung)', url: 'https://tools.pdf24.org/en/faq' },
        { label: 'PDF24 Creator (nur Windows)', url: 'https://tools.pdf24.org/en/creator' },
        { label: 'PDF24, Impressum', url: 'https://www.pdf24.org/en/legal-notice' },
        { label: ETUDE.de, url: '/etude' },
      ],
    },
  },

  // ------------------------------------------------------------------ Adobe
  'adobe-acrobat': {
    fr: {
      nom: 'Adobe Acrobat en ligne',
      eyebrow: 'Alternative à Adobe Acrobat',
      h1: 'Alternative gratuite à Adobe Acrobat en ligne, sans compte',
      reponse:
        'Sans connexion à un compte Adobe, la plupart des outils en ligne d’Acrobat permettent une seule opération gratuite ; avec un compte gratuit, les outils premium donnent droit à une opération tous les trente jours. VellumPDF fait ces gestes — convertir en Word, compresser, fusionner, signer, modifier le texte — gratuitement, sans compte et sans limite, dans votre navigateur : le fichier ne rejoint aucun serveur.',
      tableTitle: 'VellumPDF et Acrobat en ligne, côte à côte.',
      rows: [
        { label: 'Où le fichier est traité', vellum: 'Dans votre navigateur, sur votre appareil', autre: 'Sur les serveurs d’Adobe ; conservé dans le compte si vous êtes connecté' },
        { label: 'Usage gratuit sans compte', vellum: 'Illimité', autre: 'Une opération et un téléchargement pour la plupart des outils' },
        { label: 'Usage gratuit avec compte', vellum: 'Aucun compte nécessaire', autre: 'Outils premium : une opération tous les trente jours ; remplir, signer et commenter restent gratuits' },
        { label: 'Taille maximale', vellum: 'Aucun plafond fixé par le site ; seule la mémoire de l’appareil limite', autre: '100 Mo en général, 200 Mo pour PDF vers Word, 2 Go pour la compression' },
        { label: 'Hors connexion', vellum: 'Oui, dans le navigateur', autre: 'Avec les logiciels de bureau Acrobat (Reader gratuit, Acrobat sur abonnement)' },
        { label: 'Prix', vellum: 'Gratuit', autre: 'Acrobat Standard dès 17,30 CHF par mois (engagement annuel)' },
      ],
      forces: {
        titre: 'Ce qu’Acrobat fait bien',
        points: [
          'La référence historique du PDF, avec l’éditeur le plus complet du marché.',
          'Acrobat Reader, gratuit, pour lire, annoter et signer sur ordinateur et mobile.',
          'Un écosystème complet : stockage Adobe, signature électronique envoyée à des tiers, intégrations d’entreprise.',
        ],
      },
      choisir: {
        titre: 'Quand choisir l’un ou l’autre',
        points: [
          'Gardez Acrobat si vous travaillez chaque jour sur des mises en page complexes, ou si votre organisation est déjà équipée et compte sur ses circuits de signature.',
          'Choisissez VellumPDF pour le geste ponctuel — convertir, compresser, fusionner, signer — sans compte ni abonnement.',
          'Choisissez VellumPDF quand le document ne doit pas être téléversé sur un service en ligne.',
        ],
      },
      difference: {
        titre: 'La vraie différence : le cloud ou votre appareil',
        paragraphes: [
          'Les outils en ligne d’Acrobat envoient le fichier sur les serveurs d’Adobe. Si vous vous connectez pour utiliser un outil ou enregistrer le résultat, Adobe garde le fichier dans votre compte ; sans connexion, Adobe indique le supprimer peu après. Les opérations gratuites sont comptées, et le compte devient vite nécessaire.',
          'VellumPDF exécute le travail dans le navigateur, grâce à WebAssembly : pas de compte, pas de compteur, pas de copie dans un cloud. Il ne remplace pas l’éditeur de bureau d’Acrobat pour la mise en page avancée, mais il couvre les gestes du quotidien, y compris la signature avec un certificat et la comparaison de deux versions. Notre mesure réseau du 29 août 2026 n’a pas porté sur Adobe : nous ne lui attribuons aucun résultat de mesure.',
        ],
      },
      outils: {
        titre: 'Les outils VellumPDF qui remplacent les gestes courants d’Acrobat en ligne',
        slugs: ['pdf-vers-word', 'compresser', 'fusionner', 'modifier-texte', 'signer', 'signer-certificat', 'comparer', 'formulaire'],
      },
      verifier:
        'Ouvrez un outil VellumPDF, coupez le Wi-Fi, puis déposez votre fichier : le traitement aboutit, sans compte et sans compteur d’opérations. Votre service informatique peut confirmer dans l’onglet Réseau des outils de développement qu’aucune requête ne part avec le document.',
      faq: [
        {
          q: 'Peut-on convertir un PDF en Word gratuitement sans compte Adobe ?',
          a: 'Oui, avec VellumPDF : l’outil « PDF vers Word » convertit dans le navigateur, gratuitement, sans compte et sans limite. Chez Adobe, sans connexion, la plupart des outils en ligne permettent une seule opération gratuite.',
        },
        {
          q: 'Combien d’opérations gratuites Acrobat en ligne permet-il ?',
          a: 'D’après la FAQ d’Adobe : sans connexion, une opération et un téléchargement pour la plupart des outils ; avec un compte gratuit, une opération tous les trente jours sur les outils premium, tandis que remplir, signer, partager et commenter restent gratuits.',
        },
        {
          q: 'Puis-je signer un PDF avec un certificat sans Acrobat ?',
          a: 'Oui. L’outil « Signer avec un certificat » de VellumPDF appose une signature numérique à partir de votre certificat, dans le navigateur, et l’outil « Vérifier une signature » contrôle les signatures existantes.',
        },
        {
          q: 'VellumPDF remplace-t-il Acrobat Pro ?',
          a: 'Pour les gestes courants, oui : convertir, compresser, fusionner, modifier le texte, signer, comparer, remplir des formulaires. Pour la mise en page avancée et les circuits de signature envoyés à des tiers, Acrobat reste plus complet.',
        },
      ],
      sources: [
        { label: 'Adobe, FAQ des services Acrobat en ligne (opérations gratuites, tailles, suppression)', url: 'https://helpx.adobe.com/document-cloud/faq/try-acrobat-online-services.html' },
        { label: 'Adobe, outil de fusion en ligne (traitement sur les serveurs d’Adobe)', url: 'https://www.adobe.com/acrobat/online/merge-pdf.html' },
        { label: 'Adobe, Acrobat Reader', url: 'https://www.adobe.com/acrobat/pdf-reader.html' },
        { label: 'Adobe, plans Acrobat (prix en CHF)', url: 'https://www.adobe.com/acrobat/plans.html' },
      ],
    },
    de: {
      nom: 'Adobe Acrobat online',
      eyebrow: 'Alternative zu Adobe Acrobat',
      h1: 'Kostenlose Alternative zu Adobe Acrobat online, ohne Konto',
      reponse:
        'Ohne Anmeldung bei einem Adobe-Konto erlauben die meisten Online-Werkzeuge von Acrobat einen einzigen kostenlosen Vorgang; mit einem Gratiskonto geben die Premium-Werkzeuge Anspruch auf einen Vorgang alle dreissig Tage. VellumPDF erledigt diese Handgriffe — in Word umwandeln, komprimieren, zusammenfügen, signieren, Text ändern — kostenlos, ohne Konto und ohne Limite in Ihrem Browser: Die Datei landet auf keinem Server.',
      tableTitle: 'VellumPDF und Acrobat online im Vergleich.',
      rows: [
        { label: 'Wo die Datei verarbeitet wird', vellum: 'In Ihrem Browser, auf Ihrem Gerät', autre: 'Auf Adobe-Servern; im Konto gespeichert, wenn Sie angemeldet sind' },
        { label: 'Gratisnutzung ohne Konto', vellum: 'Unbegrenzt', autre: 'Ein Vorgang und ein Download bei den meisten Werkzeugen' },
        { label: 'Gratisnutzung mit Konto', vellum: 'Kein Konto nötig', autre: 'Premium-Werkzeuge: ein Vorgang alle dreissig Tage; Ausfüllen, Signieren und Kommentieren bleiben kostenlos' },
        { label: 'Maximale Grösse', vellum: 'Keine Limite der Website; nur der Arbeitsspeicher des Geräts begrenzt', autre: 'In der Regel 100 MB, 200 MB für PDF in Word, 2 GB für Komprimieren' },
        { label: 'Offline', vellum: 'Ja, im Browser', autre: 'Mit den Acrobat-Desktopprogrammen (Reader kostenlos, Acrobat im Abo)' },
        { label: 'Preis', vellum: 'Kostenlos', autre: 'Acrobat Standard ab 17,30 CHF pro Monat (Jahresvertrag)' },
      ],
      forces: {
        titre: 'Was Acrobat gut macht',
        points: [
          'Die historische Referenz für PDF, mit dem umfassendsten Editor auf dem Markt.',
          'Acrobat Reader, kostenlos, zum Lesen, Kommentieren und Signieren auf Computer und Mobilgerät.',
          'Ein ganzes Ökosystem: Adobe-Speicher, an Dritte gesendete elektronische Signaturen, Unternehmensintegrationen.',
        ],
      },
      choisir: {
        titre: 'Wann Sie welches wählen',
        points: [
          'Bleiben Sie bei Acrobat, wenn Sie täglich an komplexen Layouts arbeiten oder Ihre Organisation bereits ausgerüstet ist und auf ihre Signaturabläufe zählt.',
          'Wählen Sie VellumPDF für den einzelnen Handgriff — umwandeln, komprimieren, zusammenfügen, signieren — ohne Konto und ohne Abo.',
          'Wählen Sie VellumPDF, wenn das Dokument nicht auf einen Online-Dienst hochgeladen werden darf.',
        ],
      },
      difference: {
        titre: 'Der eigentliche Unterschied: Cloud oder Ihr Gerät',
        paragraphes: [
          'Die Online-Werkzeuge von Acrobat senden die Datei an die Server von Adobe. Wenn Sie sich anmelden, um ein Werkzeug zu nutzen oder das Ergebnis zu speichern, behält Adobe die Datei in Ihrem Konto; ohne Anmeldung gibt Adobe an, sie bald danach zu löschen. Die Gratisvorgänge werden gezählt, und das Konto wird rasch nötig.',
          'VellumPDF erledigt die Arbeit im Browser, dank WebAssembly: kein Konto, kein Zähler, keine Kopie in einer Cloud. Es ersetzt den Desktop-Editor von Acrobat nicht für anspruchsvolles Layout, deckt aber die Handgriffe des Alltags ab, einschliesslich Signatur mit Zertifikat und Vergleich zweier Versionen. Unsere Netzwerkmessung vom 29. August 2026 umfasste Adobe nicht: Wir schreiben Adobe kein Messergebnis zu.',
        ],
      },
      outils: {
        titre: 'Die VellumPDF-Werkzeuge für die gängigen Handgriffe von Acrobat online',
        slugs: ['pdf-vers-word', 'compresser', 'fusionner', 'modifier-texte', 'signer', 'signer-certificat', 'comparer', 'formulaire'],
      },
      verifier:
        'Öffnen Sie ein VellumPDF-Werkzeug, schalten Sie das WLAN aus und legen Sie Ihre Datei ab: Die Verarbeitung klappt, ohne Konto und ohne Vorgangszähler. Ihre Informatik kann im Netzwerk-Tab der Entwicklertools bestätigen, dass keine Anfrage das Gerät mit dem Dokument verlässt.',
      faq: [
        {
          q: 'Kann man ein PDF ohne Adobe-Konto kostenlos in Word umwandeln?',
          a: 'Ja, mit VellumPDF: Das Werkzeug «PDF in Word» wandelt im Browser um, kostenlos, ohne Konto und ohne Limite. Bei Adobe erlauben die meisten Online-Werkzeuge ohne Anmeldung einen einzigen Gratisvorgang.',
        },
        {
          q: 'Wie viele Gratisvorgänge erlaubt Acrobat online?',
          a: 'Laut der FAQ von Adobe: ohne Anmeldung ein Vorgang und ein Download bei den meisten Werkzeugen; mit einem Gratiskonto ein Vorgang alle dreissig Tage bei den Premium-Werkzeugen, während Ausfüllen, Signieren, Teilen und Kommentieren kostenlos bleiben.',
        },
        {
          q: 'Kann ich ein PDF ohne Acrobat mit einem Zertifikat signieren?',
          a: 'Ja. Das Werkzeug «Mit Zertifikat signieren» von VellumPDF setzt eine digitale Signatur mit Ihrem Zertifikat, im Browser, und das Werkzeug «Signatur prüfen» kontrolliert bestehende Signaturen.',
        },
        {
          q: 'Ersetzt VellumPDF Acrobat Pro?',
          a: 'Für die gängigen Handgriffe ja: umwandeln, komprimieren, zusammenfügen, Text ändern, signieren, vergleichen, Formulare ausfüllen. Für anspruchsvolles Layout und an Dritte gesendete Signaturabläufe bleibt Acrobat umfassender.',
        },
      ],
      sources: [
        { label: 'Adobe, FAQ zu den Acrobat-Onlinediensten (Gratisvorgänge, Grössen, Löschung)', url: 'https://helpx.adobe.com/document-cloud/faq/try-acrobat-online-services.html' },
        { label: 'Adobe, Online-Werkzeug Zusammenfügen (Verarbeitung auf Adobe-Servern)', url: 'https://www.adobe.com/acrobat/online/merge-pdf.html' },
        { label: 'Adobe, Acrobat Reader', url: 'https://www.adobe.com/acrobat/pdf-reader.html' },
        { label: 'Adobe, Acrobat-Abos (Preise in CHF)', url: 'https://www.adobe.com/acrobat/plans.html' },
      ],
    },
  },
  // ------------------------------------------------------------------ PDF.de
  // Relevé du 12.10.2026 sur pdf.de (accueil, /datenschutz/, /impressum/,
  // /ki-credits/). PDF.de traite déjà la plupart des outils dans le
  // navigateur : la page le dit franchement, et ne compare que ce qui diffère.
  'pdf-de': {
    fr: {
      nom: 'PDF.de',
      eyebrow: 'Alternative à PDF.de',
      h1: 'VellumPDF ou PDF.de : deux outils PDF suisses, et ce qui part encore sur un serveur',
      reponse:
        'PDF.de, édité par Gull AG à Zoug, traite la plupart de ses outils dans le navigateur, sans téléversement. Selon sa propre déclaration de confidentialité, trois familles partent toutefois sur ses serveurs en Allemagne : la conversion depuis et vers les formats Office, HTML vers PDF et la reconnaissance de texte (OCR) ; ses outils d’intelligence artificielle transmettent le contenu à OpenAI, aux États-Unis. Dans VellumPDF, ces mêmes gestes — Office vers PDF, PDF vers Word, OCR, assistant de lecture — s’exécutent aussi sur l’appareil : aucun outil n’envoie le document.',
      tableTitle: 'VellumPDF et PDF.de, côte à côte.',
      rows: [
        { label: 'Outils courants (fusionner, diviser, caviarder, signer…)', vellum: 'Dans votre navigateur', autre: 'Dans votre navigateur, sans téléversement, pour la plupart' },
        { label: 'Conversion Office (Word, Excel, PowerPoint)', vellum: 'Dans votre navigateur', autre: 'Sur le serveur de PDF.de, fichier supprimé juste après le traitement' },
        { label: 'Reconnaissance de texte (OCR)', vellum: 'Dans votre navigateur', autre: 'Sur le serveur de PDF.de' },
        { label: 'Fonctions d’intelligence artificielle', vellum: 'Assistant local : le modèle tourne sur l’appareil (navigateur compatible WebGPU requis)', autre: 'Contenu transmis à OpenAI (États-Unis), système de crédits avec une part gratuite quotidienne' },
        { label: 'Hébergement', vellum: 'Le document n’est hébergé nulle part', autre: 'Hetzner, serveurs en Allemagne' },
        { label: 'Compte', vellum: 'Aucun', autre: 'Aucun pour les outils gratuits' },
        { label: 'Éditeur', vellum: 'Éditeur indépendant, canton de Genève', autre: 'Gull AG, Zoug' },
      ],
      forces: {
        titre: 'Ce que PDF.de fait bien',
        points: [
          'La plupart des outils travaillent déjà dans le navigateur, et chaque outil indique s’il téléverse ou non.',
          'Une déclaration de confidentialité précise : hébergeur, délais de suppression et prestataires d’IA y sont nommés.',
          'Aucun cookie de publicité ni de mesure d’audience annoncé, et des outils d’IA variés (résumé, traduction, fiches de révision).',
        ],
      },
      choisir: {
        titre: 'Quand choisir l’un ou l’autre',
        points: [
          'Pour fusionner, diviser ou caviarder, les deux font le travail sur votre appareil : prenez celui dont l’interface vous convient.',
          'Choisissez VellumPDF dès qu’il faut convertir un document Word, Excel ou PowerPoint, lancer un OCR ou interroger un document avec une IA sans que le contenu quitte l’appareil.',
          'Choisissez PDF.de si vous voulez les outils d’IA les plus complets et que l’envoi du texte à OpenAI est acceptable pour ce document.',
        ],
      },
      difference: {
        titre: 'La vraie différence : les outils lourds',
        paragraphes: [
          'Fusionner ou réorganiser des pages se fait sans peine dans un navigateur. Les outils lourds — conversion bureautique, OCR, intelligence artificielle — sont ceux que la plupart des services renvoient vers un serveur, et PDF.de le fait pour ceux-là, en le disant clairement dans sa déclaration de confidentialité. Ce sont aussi, souvent, les documents les plus sensibles : un contrat en Word, un scan de pièce d’identité, un dossier qu’on veut faire résumer.',
          'VellumPDF a fait le choix de ne garder aucune exception : la conversion Office recompose le document dans le navigateur, l’OCR télécharge seulement les données de langue, et l’assistant télécharge un modèle qui tourne ensuite sur l’appareil. Notre mesure réseau du 29 août 2026 n’a pas porté sur PDF.de : nous ne lui attribuons aucun résultat de mesure.',
        ],
      },
      outils: {
        titre: 'Les outils VellumPDF qui restent locaux là où d’autres téléversent',
        slugs: ['office-vers-pdf', 'pdf-vers-word', 'ocr', 'assistant', 'caviarder', 'compresser', 'fusionner', 'signer'],
      },
      verifier:
        'Ouvrez l’outil « Office vers PDF » ou « OCR » de VellumPDF, coupez le Wi-Fi une fois la page chargée, puis déposez votre fichier : le traitement aboutit. Votre service informatique peut le confirmer dans l’onglet Réseau des outils de développement : aucune requête ne part avec le document.',
      faq: [
        {
          q: 'PDF.de envoie-t-il mes fichiers sur un serveur ?',
          a: 'Pour la plupart des outils, non : PDF.de indique qu’ils travaillent entièrement dans le navigateur. Sa déclaration de confidentialité précise que la conversion depuis et vers les formats Office, HTML vers PDF et la reconnaissance de texte transmettent le fichier à son serveur, hébergé chez Hetzner en Allemagne, où il est supprimé juste après le traitement.',
        },
        {
          q: 'Les outils d’IA de PDF.de envoient-ils mes documents à OpenAI ?',
          a: 'Selon la déclaration de confidentialité de PDF.de, le texte traité par ses fonctions d’IA est transmis à OpenAI, aux États-Unis. L’assistant de VellumPDF fonctionne autrement : il télécharge un modèle qui s’exécute dans le navigateur, et le document ne quitte pas l’appareil.',
        },
        {
          q: 'Existe-t-il un outil PDF suisse qui ne téléverse aucun fichier ?',
          a: 'Oui, VellumPDF : tous ses outils, y compris la conversion Office, l’OCR et l’assistant, s’exécutent dans le navigateur. Il est gratuit, sans compte, et fonctionne hors connexion une fois installé comme application.',
        },
        {
          q: 'Faut-il un compte pour utiliser VellumPDF ?',
          a: 'Non. Les outils sont gratuits, sans compte, sans filigrane et sans plafond de taille fixé par le site. Une offre payante existe seulement pour les études d’avocats et les fiduciaires qui veulent une attestation écrite de traitement local.',
        },
      ],
      sources: [
        { label: 'PDF.de, page d’accueil (outils « ohne Upload »)', url: 'https://www.pdf.de/' },
        { label: 'PDF.de, déclaration de confidentialité (serveur, Hetzner, OpenAI, suppression)', url: 'https://www.pdf.de/datenschutz/' },
        { label: 'PDF.de, crédits IA', url: 'https://www.pdf.de/ki-credits/' },
        { label: 'PDF.de, mentions légales (Gull AG, Zoug)', url: 'https://www.pdf.de/impressum/' },
      ],
      sourcesNote:
        'Les informations sur PDF.de proviennent de ses propres pages, consultées le 12 octobre 2026. Son offre peut changer : en cas de doute, sa page fait foi.',
    },
    de: {
      nom: 'PDF.de',
      eyebrow: 'Alternative zu PDF.de',
      h1: 'VellumPDF oder PDF.de: zwei Schweizer PDF-Werkzeuge, und was noch auf einen Server geht',
      reponse:
        'PDF.de, betrieben von der Gull AG in Zug, verarbeitet die meisten Werkzeuge im Browser, ohne Upload. Laut seiner eigenen Datenschutzerklärung gehen jedoch drei Bereiche auf seine Server in Deutschland: die Umwandlung von und nach Office-Formaten, HTML in PDF und die Texterkennung (OCR); die KI-Werkzeuge übermitteln den Inhalt an OpenAI in den USA. In VellumPDF laufen auch diese Handgriffe — Office in PDF, PDF in Word, OCR, Leseassistent — auf dem Gerät: Kein Werkzeug sendet das Dokument.',
      tableTitle: 'VellumPDF und PDF.de im Vergleich.',
      rows: [
        { label: 'Gängige Werkzeuge (zusammenfügen, teilen, schwärzen, signieren …)', vellum: 'In Ihrem Browser', autre: 'Grösstenteils im Browser, ohne Upload' },
        { label: 'Office-Umwandlung (Word, Excel, PowerPoint)', vellum: 'In Ihrem Browser', autre: 'Auf dem Server von PDF.de, Datei unmittelbar nach der Verarbeitung gelöscht' },
        { label: 'Texterkennung (OCR)', vellum: 'In Ihrem Browser', autre: 'Auf dem Server von PDF.de' },
        { label: 'KI-Funktionen', vellum: 'Lokaler Assistent: Das Modell läuft auf dem Gerät (Browser mit WebGPU nötig)', autre: 'Inhalt an OpenAI (USA) übermittelt, Credits mit täglichem Gratisguthaben' },
        { label: 'Hosting', vellum: 'Das Dokument wird nirgends gehostet', autre: 'Hetzner, Server in Deutschland' },
        { label: 'Konto', vellum: 'Keines', autre: 'Keines für die Gratiswerkzeuge' },
        { label: 'Anbieter', vellum: 'Unabhängiger Anbieter, Kanton Genf', autre: 'Gull AG, Zug' },
      ],
      forces: {
        titre: 'Was PDF.de gut macht',
        points: [
          'Die meisten Werkzeuge arbeiten bereits im Browser, und jedes Werkzeug zeigt an, ob es hochlädt oder nicht.',
          'Eine genaue Datenschutzerklärung: Hoster, Löschfristen und KI-Anbieter werden genannt.',
          'Keine Cookies für Werbung oder Reichweitenmessung angekündigt, dazu vielseitige KI-Werkzeuge (Zusammenfassung, Übersetzung, Lernkarten).',
        ],
      },
      choisir: {
        titre: 'Wann Sie welches wählen',
        points: [
          'Zum Zusammenfügen, Teilen oder Schwärzen arbeiten beide auf Ihrem Gerät: Nehmen Sie das, dessen Oberfläche Ihnen zusagt.',
          'Wählen Sie VellumPDF, sobald ein Word-, Excel- oder PowerPoint-Dokument umgewandelt, ein OCR durchgeführt oder ein Dokument mit KI befragt werden soll, ohne dass der Inhalt das Gerät verlässt.',
          'Wählen Sie PDF.de, wenn Sie die umfangreichsten KI-Werkzeuge möchten und die Übermittlung des Textes an OpenAI für dieses Dokument vertretbar ist.',
        ],
      },
      difference: {
        titre: 'Der eigentliche Unterschied: die schweren Werkzeuge',
        paragraphes: [
          'Seiten zusammenfügen oder ordnen ist im Browser einfach. Die schweren Werkzeuge — Office-Umwandlung, OCR, künstliche Intelligenz — schicken die meisten Dienste auf einen Server, und PDF.de tut das bei genau diesen, offen in seiner Datenschutzerklärung beschrieben. Oft sind es auch die heikelsten Dokumente: ein Vertrag in Word, ein gescannter Ausweis, ein Dossier, das man zusammenfassen lassen will.',
          'VellumPDF macht keine Ausnahme: Die Office-Umwandlung setzt das Dokument im Browser neu zusammen, das OCR lädt nur die Sprachdaten herunter, und der Assistent lädt ein Modell, das danach auf dem Gerät läuft. Unsere Netzwerkmessung vom 29. August 2026 umfasste PDF.de nicht: Wir schreiben PDF.de kein Messergebnis zu.',
        ],
      },
      outils: {
        titre: 'Die VellumPDF-Werkzeuge, die lokal bleiben, wo andere hochladen',
        slugs: ['office-vers-pdf', 'pdf-vers-word', 'ocr', 'assistant', 'caviarder', 'compresser', 'fusionner', 'signer'],
      },
      verifier:
        'Öffnen Sie das Werkzeug «Office in PDF» oder «OCR» von VellumPDF, schalten Sie nach dem Laden der Seite das WLAN aus und legen Sie Ihre Datei ab: Die Verarbeitung klappt. Ihre Informatik kann im Netzwerk-Tab der Entwicklertools bestätigen, dass keine Anfrage das Gerät mit dem Dokument verlässt.',
      faq: [
        {
          q: 'Lädt PDF.de meine Dateien auf einen Server hoch?',
          a: 'Bei den meisten Werkzeugen nicht: PDF.de gibt an, dass sie vollständig im Browser arbeiten. Laut seiner Datenschutzerklärung übertragen die Umwandlung von und nach Office-Formaten, HTML in PDF und die Texterkennung die Datei an seinen Server bei Hetzner in Deutschland, wo sie unmittelbar nach der Verarbeitung gelöscht wird.',
        },
        {
          q: 'Senden die KI-Werkzeuge von PDF.de meine Dokumente an OpenAI?',
          a: 'Laut der Datenschutzerklärung von PDF.de wird der Text, den seine KI-Funktionen verarbeiten, an OpenAI in den USA übermittelt. Der Assistent von VellumPDF arbeitet anders: Er lädt ein Modell, das im Browser läuft, und das Dokument verlässt das Gerät nicht.',
        },
        {
          q: 'Gibt es ein Schweizer PDF-Werkzeug, das keine Datei hochlädt?',
          a: 'Ja, VellumPDF: Alle Werkzeuge, auch Office-Umwandlung, OCR und Assistent, laufen im Browser. Es ist kostenlos, ohne Konto, und funktioniert offline, sobald es als App installiert ist.',
        },
        {
          q: 'Braucht man für VellumPDF ein Konto?',
          a: 'Nein. Die Werkzeuge sind kostenlos, ohne Konto, ohne Wasserzeichen und ohne Grössenlimite der Website. Ein kostenpflichtiges Angebot gibt es nur für Anwaltskanzleien und Treuhandbüros, die eine schriftliche Bestätigung der lokalen Verarbeitung wünschen.',
        },
      ],
      sources: [
        { label: 'PDF.de, Startseite (Werkzeuge «ohne Upload»)', url: 'https://www.pdf.de/' },
        { label: 'PDF.de, Datenschutzerklärung (Server, Hetzner, OpenAI, Löschung)', url: 'https://www.pdf.de/datenschutz/' },
        { label: 'PDF.de, KI-Credits', url: 'https://www.pdf.de/ki-credits/' },
        { label: 'PDF.de, Impressum (Gull AG, Zug)', url: 'https://www.pdf.de/impressum/' },
      ],
      sourcesNote:
        'Die Angaben zu PDF.de stammen von dessen eigenen Seiten, abgerufen am 12. Oktober 2026. Das Angebot kann sich ändern: Im Zweifel gilt die Seite des Anbieters.',
    },
  },
}

/** Les slugs de comparatifs existants, dans l'ordre d'affichage. */
export const SLUGS_COMPARATIFS = Object.keys(contenus)

/** Contenu d'un comparatif, ou `undefined` (slug inconnu ou langue non rédigée). */
export function comparatif(slug: string, lang: Lang): ComparatifContent | undefined {
  if (lang !== 'fr' && lang !== 'de') return undefined
  return contenus[slug]?.[lang]
}
