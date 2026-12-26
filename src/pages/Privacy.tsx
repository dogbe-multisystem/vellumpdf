import { useLocation } from 'react-router-dom'
import {
  Ban,
  Check,
  Cookie,
  FileText,
  HandCoins,
  HeartPulse,
  Lock,
  Mail,
  Megaphone,
  Network,
  Receipt,
  Scale,
  ScanEye,
  Search,
  Server,
  Terminal,
  UploadCloud,
  UserX,
} from 'lucide-react'
import { LinkButton, SectionEyebrow, SectionTitle } from '../components/ui'
import { EDITEUR } from '../lib/commerce'
import { langFromPath, withLang, type Lang } from '../lib/i18n'

const absenceIcons = [UploadCloud, UserX, Cookie, Megaphone, HandCoins, ScanEye]
const sensitiveDocIcons = [FileText, Receipt, HeartPulse]
const processingIcons = [Receipt, Mail, Server]

interface PrivacyContent {
  badge: string
  h1Line1: string
  h1Line2: string
  heroSubtitle: string
  mechanicsEyebrow: string
  mechanicsTitle: string
  mechanicsP1: string
  mechanicsP2: string
  proof: {
    title: string
    intro: string
    step1Pre: string
    step1Post: string
    step2Pre: string
    step2Badge: string
    step2Post: string
    step3: string
    step4Pre: string
    step4Post: string
    /** Le moteur est public : on peut lire le code au lieu de nous croire. */
    sourcePre: string
    sourceLink: string
    sourcePost: string
    /** Trafic admis, à sens unique : le téléchargement des modèles (assistant, OCR). */
    assistantTitle: string
    assistantBody: string
    /** Modèles de langue de la reconnaissance de texte, hors des six servis par vellumpdf.ch. */
    ocrModelesBody: string
    /** Deuxième exception : les deux messages de mise en relation du transfert entre appareils. */
    transfertTitle: string
    transfertBody: string
    /** Troisième exception, optionnelle : l'horodatage d'une signature avec certificat. */
    horodatageTitle: string
    horodatageBody: string
  }
  guaranteesEyebrow: string
  guaranteesTitle: string
  absences: { title: string; body: string }[]
  complianceEyebrow: string
  complianceTitle: string
  euLawTitle: string
  euLawBody: string
  chLawTitle: string
  chLawBody: string
  adaptedTitle: string
  adaptedBody: string
  sensitiveDocs: string[]
  processing: {
    eyebrow: string
    title: string
    intro: string
    items: { title: string; body: string }[]
    controllerTitle: string
    controllerIntro: string
    rightsBody: string
  }
  ctaTitle: string
  ctaSubtitle: string
  ctaButton: string
}

const content: Record<Lang, PrivacyContent> = {
  fr: {
    badge: 'Confidentialité',
    h1Line1: 'Vos documents ne nous',
    h1Line2: 'concernent pas.',
    heroSubtitle:
      'VellumPDF est une suite PDF où la confidentialité n’est pas une promesse commerciale, mais une impossibilité technique de faire autrement.',
    mechanicsEyebrow: 'La mécanique',
    mechanicsTitle: 'Comment c’est possible.',
    mechanicsP1:
      'Chaque outil de VellumPDF est écrit en JavaScript et en WebAssembly, deux langages que votre navigateur sait exécuter tout seul, sans rien envoyer à l’extérieur. Quand vous ouvrez un outil, c’est le programme qui voyage jusqu’à vous, jamais l’inverse.',
    mechanicsP2:
      'Concrètement : lorsque vous déposez un PDF, c’est le processeur de votre propre ordinateur qui le lit, le modifie et le recompose. Aucun serveur VellumPDF n’intervient dans cette opération, pour la simple raison qu’il n’a rien à y faire. Fermez votre onglet, et tout redevient comme si de rien n’était : rien n’a été gardé, rien n’a été transmis.',
    proof: {
      title: 'La preuve en 10 secondes',
      intro:
        'Pas envie de nous croire sur parole ? Vérifiez-le vous-même, aucune compétence technique requise.',
      step1Pre: 'Ouvrez les outils de développement de votre navigateur (touche',
      step1Post: ').',
      step2Pre: 'Cliquez sur l’onglet',
      step2Badge: 'Réseau',
      step2Post: '(ou « Network »).',
      step3: 'Traitez un PDF avec n’importe quel outil de VellumPDF.',
      step4Pre: 'Constatez',
      step4Post:
        'qu’aucune requête ne part avec votre fichier — la liste reste muette pendant tout le traitement.',
      sourcePre: 'Vous pouvez aussi lire le code plutôt que de nous croire : le moteur de traitement est publié sous licence MIT, sur ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Une première exception, annoncée : les modèles de l’assistant et de la reconnaissance de texte',
      assistantBody: 'L’assistant PDF local a besoin d’un modèle de langue. Au premier usage, et seulement après votre clic sur « Télécharger le modèle », votre navigateur le télécharge depuis huggingface.co, et son moteur d’exécution depuis raw.githubusercontent.com (environ 850 Mo, ou 2,2 Go pour la version plus précise), puis le garde dans son cache. Ce téléchargement va dans un seul sens : rien de votre document ne part. Le témoin réseau l’affiche sur une ligne à part, et un bouton supprime le modèle de votre appareil.',
      ocrModelesBody: 'La reconnaissance de texte (OCR) comprend les langues du site, dont vellumpdf.ch sert lui-même les modèles. Pour une autre langue, au premier usage et après l’annonce affichée avant le lancement, votre navigateur télécharge le modèle de cette langue depuis raw.githubusercontent.com, où le moteur Tesseract publie ses modèles officiels (de 0,4 à 12 Mo selon la langue, 2 à 3 Mo le plus souvent), puis le garde dans son cache. Ce téléchargement va lui aussi dans un seul sens : rien de votre document ne part, et le témoin réseau l’affiche sur une ligne à part. Les conversions en PDF font de même pour la police d’un document en chinois, en japonais ou en coréen : 10 à 18 Mo, téléchargés une fois depuis le dépôt Google Fonts sur le même hôte, et annoncés avant le clic. Effacer les données du site dans votre navigateur supprime ces modèles et ces polices.',
      transfertTitle: 'Une deuxième exception : les deux messages du transfert entre appareils',
      transfertBody: 'Pour le transfert entre appareils, deux petits messages de mise en relation, chiffrés dans votre navigateur, transitent par vellumpdf.ch (/api/relais) : ils sont gardés cinq minutes au plus, puis effacés, et illisibles pour notre serveur puisque la clé de déchiffrement reste dans le code QR. Chaque appareil interroge aussi un serveur STUN de Cloudflare pour connaître son adresse publique. Les fichiers eux-mêmes vont directement d’un appareil à l’autre et ne passent jamais par nos serveurs.',
      horodatageTitle: 'Une troisième exception, optionnelle : l’horodatage d’une signature',
      horodatageBody: 'Si vous cochez l’horodatage en signant avec votre certificat, votre navigateur envoie par vellumpdf.ch (/api/timestamp) l’empreinte SHA-256 de la signature, soit 32 octets, à l’autorité d’horodatage de DigiCert, qui renvoie un jeton daté. Ni le document, ni une page, ni votre certificat, ni votre mot de passe ne partent ; le relais ne garde rien. L’option est décochée par défaut.',
    },
    guaranteesEyebrow: 'Les garanties',
    guaranteesTitle: 'Ce que nous ne faisons pas.',
    absences: [
      {
        title: 'Pas de téléversement',
        body: 'Vos fichiers ne transitent jamais par un serveur, même le nôtre. Il n’existe littéralement aucune route réseau pour eux.',
      },
      {
        title: 'Pas de compte',
        body: 'Aucune inscription, aucun mot de passe, aucune adresse e-mail à fournir pour utiliser un outil.',
      },
      {
        title: 'Pas de cookies de suivi',
        body: 'Aucun traceur publicitaire ou analytique ne surveille votre navigation d’un site à l’autre.',
      },
      {
        title: 'Pas de publicité',
        body: 'Sans régie publicitaire, il n’y a aucune raison commerciale de collecter le moindre profil sur vous.',
      },
      {
        title: 'Pas de revente de données',
        body: 'Nous ne vendons ni ne louons aucune donnée, à personne. Vos documents ne nous parviennent jamais, et les rares données que nous détenons par ailleurs — facturation, correspondance — ne servent qu’à cela.',
      },
      {
        title: 'Pas d’analyse du contenu',
        body: 'Le contenu de vos documents n’est ni lu, ni indexé, ni utilisé pour entraîner quoi que ce soit.',
      },
    ],
    complianceEyebrow: 'Conformité',
    complianceTitle: 'Conforme par construction, pas par contrat.',
    euLawTitle: 'RGPD (Union européenne)',
    euLawBody:
      'Le RGPD encadre la collecte et le traitement de données à caractère personnel. Pour les documents que vous traitez avec nos outils, VellumPDF ne collecte rien : ils ne quittent jamais votre appareil, il n’y a donc rien à sécuriser côté serveur ni rien qui puisse fuiter lors d’une violation. Les quelques données que nous traitons par ailleurs — facturation, correspondance, journaux d’hébergement — sont décrites plus bas.',
    chLawTitle: 'nLPD (Suisse)',
    chLawBody:
      'La loi suisse révisée sur la protection des données impose les mêmes exigences de rigueur. S’agissant des documents traités par les outils, notre réponse est sans ambiguïté : aucun d’entre eux n’atteint jamais nos infrastructures, quel que soit l’outil utilisé. Pour le reste — achat d’une licence, e-mails, hébergement du site — nous traitons le strict minimum, détaillé dans la section suivante.',
    adaptedTitle: 'Adapté aux documents les plus sensibles',
    adaptedBody:
      'Cette architecture n’est pas un détail technique : c’est ce qui rend VellumPDF utilisable là où une suite en ligne classique ne le devrait pas.',
    sensitiveDocs: [
      'Contrats et actes juridiques',
      'Fiches de paie et documents comptables',
      'Dossiers et résultats médicaux',
    ],
    processing: {
      eyebrow: 'Transparence',
      title: 'Ce que nous traitons malgré tout.',
      intro:
        'La promesse « rien ne quitte votre appareil » vaut pour les documents traités par les outils. Autour d’eux, trois situations nous amènent à détenir des données personnelles — les voici, sans détour.',
      items: [
        {
          title: 'Achat d’une licence Cabinet',
          body: 'Le paiement est traité par Stripe Payments Europe, Limited (Irlande). Nous recevons de Stripe les données de facturation — nom de l’étude, adresse e-mail, montant réglé — nécessaires pour établir la facture et l’attestation. Nous les conservons pendant la durée exigée par le droit comptable suisse.',
        },
        {
          title: 'E-mails adressés à contact@vellumpdf.ch',
          body: 'Si vous nous écrivez, nous conservons votre message et votre adresse le temps de traiter votre demande et d’assurer le suivi de nos échanges. Rien d’autre n’en est fait.',
        },
        {
          title: 'Journaux techniques de l’hébergeur',
          body: 'Le site est hébergé par Vercel Inc. (États-Unis). Comme tout hébergeur, Vercel enregistre lors de chaque visite des journaux techniques qui incluent votre adresse IP. Ces journaux servent à la sécurité et au fonctionnement du site ; nous ne les utilisons pas pour vous identifier. Le même hébergeur nous fournit une mesure d’audience agrégée (pages vues, outil utilisé, pays, type d’appareil), sans cookie ni identifiant persistant, qui ne suit personne d’un site à l’autre et ne concerne jamais le nom ni le contenu de vos documents.',
        },
      ],
      controllerTitle: 'Responsable du traitement et vos droits',
      controllerIntro: 'Le responsable du traitement de ces données est :',
      rightsBody:
        'Conformément à la LPD révisée — et au RGPD lorsque vous vous trouvez dans l’Union européenne — vous pouvez demander l’accès aux données qui vous concernent, leur rectification ou leur effacement, en écrivant à l’adresse e-mail ci-dessus. Nous répondons par écrit.',
    },
    ctaTitle: 'Vérifiez-le vous-même, dès maintenant.',
    ctaSubtitle: 'Ouvrez n’importe quel outil, l’onglet Réseau à côté, et regardez le silence.',
    ctaButton: 'Explorer les outils',
  },
  de: {
    badge: 'Datenschutz',
    h1Line1: 'Ihre Dokumente gehen uns',
    h1Line2: 'nichts an.',
    heroSubtitle:
      'VellumPDF ist eine PDF-Suite, bei der Datenschutz kein Marketingversprechen ist, sondern eine technische Unmöglichkeit, es anders zu machen.',
    mechanicsEyebrow: 'Die Funktionsweise',
    mechanicsTitle: 'Wie das möglich ist.',
    mechanicsP1:
      'Jedes Werkzeug von VellumPDF ist in JavaScript und WebAssembly geschrieben — zwei Sprachen, die Ihr Browser ganz allein ausführen kann, ohne irgendetwas nach aussen zu senden. Wenn Sie ein Werkzeug öffnen, reist das Programm zu Ihnen, nie umgekehrt.',
    mechanicsP2:
      'Konkret heisst das: Wenn Sie ein PDF ablegen, ist es der Prozessor Ihres eigenen Computers, der es liest, verändert und neu zusammensetzt. Kein VellumPDF-Server ist an diesem Vorgang beteiligt — aus dem einfachen Grund, dass er dabei nichts zu tun hat. Schliessen Sie Ihren Tab, und alles ist wieder, als wäre nichts gewesen: Es wurde nichts gespeichert, nichts übermittelt.',
    proof: {
      title: 'Der Beweis in 10 Sekunden',
      intro:
        'Wollen Sie uns nicht einfach so glauben? Prüfen Sie es selbst nach — keine technischen Vorkenntnisse nötig.',
      step1Pre: 'Öffnen Sie die Entwicklertools Ihres Browsers (Taste',
      step1Post: ').',
      step2Pre: 'Klicken Sie auf den Reiter',
      step2Badge: 'Netzwerk',
      step2Post: '(auf Englisch «Network»).',
      step3: 'Bearbeiten Sie ein PDF mit einem beliebigen Werkzeug von VellumPDF.',
      step4Pre: 'Stellen Sie fest',
      step4Post:
        'dass keine einzige Anfrage mit Ihrer Datei abgeht — die Liste bleibt während der gesamten Verarbeitung stumm.',
      sourcePre: 'Sie können auch den Code lesen, statt uns zu glauben: Die Verarbeitungs-Engine ist unter der MIT-Lizenz veröffentlicht, auf ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Eine erste, angekündigte Ausnahme: die Modelle des Assistenten und der Texterkennung',
      assistantBody: 'Der lokale PDF-Assistent braucht ein Sprachmodell. Bei der ersten Nutzung, und erst nachdem Sie auf «Modell herunterladen» geklickt haben, lädt Ihr Browser es von huggingface.co herunter, seine Laufzeitumgebung von raw.githubusercontent.com (rund 850 MB, oder 2,2 GB für die genauere Version) und behält es in seinem Cache. Dieser Download geht nur in eine Richtung: Nichts aus Ihrem Dokument wird übertragen. Der Netzwerkzähler zeigt ihn auf einer eigenen Zeile an, und eine Schaltfläche entfernt das Modell von Ihrem Gerät.',
      ocrModelesBody: 'Die Texterkennung (OCR) umfasst die Sprachen der Website, deren Modelle vellumpdf.ch selbst bereitstellt. Für eine andere Sprache lädt Ihr Browser bei der ersten Nutzung, nach dem vor dem Start angezeigten Hinweis, das Modell dieser Sprache von raw.githubusercontent.com herunter, wo die Tesseract-Engine ihre offiziellen Modelle veröffentlicht (0,4 bis 12 MB je nach Sprache, meist 2 bis 3 MB), und behält es in seinem Cache. Auch dieser Download geht nur in eine Richtung: Nichts aus Ihrem Dokument wird übertragen, und der Netzwerkzähler zeigt ihn auf einer eigenen Zeile an. Die Umwandlungen in PDF tun dasselbe für die Schrift eines chinesischen, japanischen oder koreanischen Dokuments: 10 bis 18 MB, einmal aus dem Google-Fonts-Archiv auf demselben Host geladen und vor dem Klick angekündigt. Wenn Sie die Website-Daten in Ihrem Browser löschen, werden diese Modelle und Schriften entfernt.',
      transfertTitle: 'Eine zweite Ausnahme: die beiden Nachrichten der Geräteübertragung',
      transfertBody: 'Für die Übertragung zwischen Geräten laufen zwei kleine, in Ihrem Browser verschlüsselte Nachrichten für den Verbindungsaufbau über vellumpdf.ch (/api/relais): Sie werden höchstens fünf Minuten aufbewahrt und dann gelöscht, und für unseren Server unlesbar, da der Entschlüsselungsschlüssel im QR-Code bleibt. Jedes Gerät fragt zudem einen STUN-Server von Cloudflare nach seiner öffentlichen Adresse. Die Dateien selbst gehen direkt von einem Gerät zum anderen und laufen nie über unsere Server.',
      horodatageTitle: 'Eine dritte, freiwillige Ausnahme: der Zeitstempel einer Signatur',
      horodatageBody: 'Wenn Sie beim Signieren mit Ihrem Zertifikat den Zeitstempel ankreuzen, sendet Ihr Browser über vellumpdf.ch (/api/timestamp) den SHA-256-Hashwert der Signatur, also 32 Byte, an den Zeitstempeldienst von DigiCert, der ein datiertes Token zurückgibt. Weder das Dokument noch eine Seite, noch Ihr Zertifikat oder Ihr Passwort werden übertragen; das Relais speichert nichts. Die Option ist standardmässig nicht angekreuzt.',
    },
    guaranteesEyebrow: 'Die Garantien',
    guaranteesTitle: 'Was wir nicht tun.',
    absences: [
      {
        title: 'Kein Hochladen',
        body: 'Ihre Dateien laufen nie über einen Server — auch nicht über unseren. Es gibt für sie schlicht keinen Netzwerkweg.',
      },
      {
        title: 'Kein Konto',
        body: 'Keine Registrierung, kein Passwort, keine E-Mail-Adresse nötig, um ein Werkzeug zu nutzen.',
      },
      {
        title: 'Keine Tracking-Cookies',
        body: 'Kein Werbe- oder Analyse-Tracker verfolgt Ihr Surfverhalten von einer Seite zur nächsten.',
      },
      {
        title: 'Keine Werbung',
        body: 'Ohne Werbevermarktung gibt es keinen kommerziellen Grund, auch nur das kleinste Profil über Sie anzulegen.',
      },
      {
        title: 'Kein Datenverkauf',
        body: 'Wir verkaufen und vermieten keinerlei Daten, an niemanden. Ihre Dokumente erreichen uns nie, und die wenigen Daten, die wir daneben halten — Rechnungsstellung, Korrespondenz —, dienen ausschliesslich diesem Zweck.',
      },
      {
        title: 'Keine Inhaltsanalyse',
        body: 'Der Inhalt Ihrer Dokumente wird weder gelesen noch indexiert noch zum Trainieren irgendeines Systems verwendet.',
      },
    ],
    complianceEyebrow: 'Konformität',
    complianceTitle: 'Konform von Natur aus, nicht per Vertrag.',
    euLawTitle: 'DSGVO (Europäische Union)',
    euLawBody:
      'Die DSGVO regelt die Erhebung und Verarbeitung personenbezogener Daten. Für die Dokumente, die Sie mit unseren Werkzeugen bearbeiten, erhebt VellumPDF nichts: Sie verlassen Ihr Gerät nie — es gibt also nichts serverseitig abzusichern und nichts, das bei einer Datenpanne durchsickern könnte. Die wenigen Daten, die wir daneben verarbeiten — Rechnungsstellung, Korrespondenz, Hosting-Protokolle —, sind weiter unten beschrieben.',
    chLawTitle: 'revDSG (Schweiz)',
    chLawBody:
      'Das revidierte Schweizer Datenschutzgesetz stellt dieselben strengen Anforderungen. Für die mit den Werkzeugen bearbeiteten Dokumente ist unsere Antwort unmissverständlich: Keines von ihnen erreicht jemals unsere Infrastruktur, unabhängig vom verwendeten Werkzeug. Für alles andere — Lizenzkauf, E-Mails, Hosting der Website — verarbeiten wir das strikte Minimum, das im folgenden Abschnitt beschrieben ist.',
    adaptedTitle: 'Geeignet für die sensibelsten Dokumente',
    adaptedBody:
      'Diese Architektur ist kein technisches Detail: Sie ist der Grund, weshalb VellumPDF dort einsetzbar ist, wo eine gewöhnliche Online-Suite es eigentlich nicht sein dürfte.',
    sensitiveDocs: [
      'Verträge und Rechtsurkunden',
      'Lohnabrechnungen und Buchhaltungsunterlagen',
      'Krankenakten und medizinische Befunde',
    ],
    processing: {
      eyebrow: 'Transparenz',
      title: 'Was wir dennoch verarbeiten.',
      intro:
        'Das Versprechen «nichts verlässt Ihr Gerät» gilt für die mit den Werkzeugen bearbeiteten Dokumente. Drumherum gibt es drei Situationen, in denen wir personenbezogene Daten halten — hier sind sie, ohne Umschweife.',
      items: [
        {
          title: 'Kauf einer Cabinet-Lizenz',
          body: 'Die Zahlung wird von Stripe Payments Europe, Limited (Irland) abgewickelt. Von Stripe erhalten wir die Rechnungsdaten — Name des Unternehmens, E-Mail-Adresse, bezahlter Betrag —, die wir für Rechnung und Bestätigung benötigen. Wir bewahren sie so lange auf, wie es das Schweizer Buchführungsrecht verlangt.',
        },
        {
          title: 'E-Mails an contact@vellumpdf.ch',
          body: 'Wenn Sie uns schreiben, bewahren wir Ihre Nachricht und Ihre Adresse auf, solange die Bearbeitung Ihres Anliegens und die Nachverfolgung unseres Austauschs es erfordern. Etwas anderes geschieht damit nicht.',
        },
        {
          title: 'Technische Protokolle des Hosting-Anbieters',
          body: 'Die Website wird von Vercel Inc. (USA) gehostet. Wie jeder Hosting-Anbieter zeichnet Vercel bei jedem Besuch technische Protokolle auf, die Ihre IP-Adresse enthalten. Diese Protokolle dienen der Sicherheit und dem Betrieb der Website; wir verwenden sie nicht, um Sie zu identifizieren. Derselbe Hosting-Anbieter liefert uns eine aggregierte Besuchsstatistik (Seitenaufrufe, verwendetes Werkzeug, Land, Gerätetyp) ohne Cookie und ohne dauerhafte Kennung, die niemanden von einer Website zur nächsten verfolgt und nie den Namen oder den Inhalt Ihrer Dokumente betrifft.',
        },
      ],
      controllerTitle: 'Verantwortlicher und Ihre Rechte',
      controllerIntro: 'Für die Bearbeitung dieser Daten verantwortlich ist:',
      rightsBody:
        'Gemäss dem revidierten Schweizer Datenschutzgesetz — und der DSGVO, wenn Sie sich in der Europäischen Union befinden — können Sie Auskunft über die Sie betreffenden Daten sowie deren Berichtigung oder Löschung verlangen. Schreiben Sie dazu an die oben genannte E-Mail-Adresse; wir antworten schriftlich.',
    },
    ctaTitle: 'Überprüfen Sie es jetzt selbst.',
    ctaSubtitle: 'Öffnen Sie ein beliebiges Werkzeug, den Reiter Netzwerk daneben, und beobachten Sie die Stille.',
    ctaButton: 'Werkzeuge entdecken',
  },
  it: {
    badge: 'Privacy',
    h1Line1: 'I Suoi documenti non ci',
    h1Line2: 'riguardano.',
    heroSubtitle:
      'VellumPDF è una suite PDF in cui la riservatezza non è una promessa commerciale, ma un’impossibilità tecnica di fare altrimenti.',
    mechanicsEyebrow: 'Il meccanismo',
    mechanicsTitle: 'Com’è possibile.',
    mechanicsP1:
      'Ogni strumento di VellumPDF è scritto in JavaScript e WebAssembly, due linguaggi che il Suo browser sa eseguire da solo, senza inviare nulla all’esterno. Quando apre uno strumento, è il programma a viaggiare fino a Lei, mai il contrario.',
    mechanicsP2:
      'In concreto: quando carica un PDF, è il processore del Suo stesso computer a leggerlo, modificarlo e ricomporlo. Nessun server VellumPDF interviene in questa operazione, per il semplice motivo che non ha nulla da farci. Chiuda la scheda, e tutto torna come se nulla fosse: nulla è stato conservato, nulla è stato trasmesso.',
    proof: {
      title: 'La prova in 10 secondi',
      intro: 'Non ha voglia di crederci sulla parola? Lo verifichi da sé, nessuna competenza tecnica richiesta.',
      step1Pre: 'Apra gli strumenti di sviluppo del Suo browser (tasto',
      step1Post: ').',
      step2Pre: 'Clicchi sulla scheda',
      step2Badge: 'Rete',
      step2Post: '(in inglese «Network»).',
      step3: 'Elabori un PDF con uno strumento qualsiasi di VellumPDF.',
      step4Pre: 'Constati',
      step4Post:
        'che nessuna richiesta parte con il Suo file — l’elenco resta muto per tutta la durata dell’elaborazione.',
      sourcePre: 'Può anche leggere il codice invece di crederci sulla parola: il motore di elaborazione è pubblicato con licenza MIT, su ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Una prima eccezione, dichiarata: i modelli dell’assistente e del riconoscimento del testo',
      assistantBody: 'L’assistente PDF locale ha bisogno di un modello linguistico. Al primo utilizzo, e solo dopo il Suo clic su «Scaricare il modello», il Suo browser lo scarica da huggingface.co, con il suo motore di esecuzione da raw.githubusercontent.com (circa 850 MB, o 2,2 GB per la versione più precisa) e lo conserva nella sua cache. Questo download va in un solo senso: nulla del Suo documento viene inviato. Il contatore di rete lo mostra su una riga a parte, e un pulsante elimina il modello dal Suo dispositivo.',
      ocrModelesBody: 'Il riconoscimento del testo (OCR) comprende le lingue del sito, i cui modelli sono forniti da vellumpdf.ch stesso. Per un’altra lingua, al primo utilizzo e dopo l’avviso mostrato prima dell’avvio, il Suo browser scarica il modello di quella lingua da raw.githubusercontent.com, dove il motore Tesseract pubblica i suoi modelli ufficiali (da 0,4 a 12 MB secondo la lingua, per lo più da 2 a 3 MB), e lo conserva nella sua cache. Anche questo download va in un solo senso: nulla del Suo documento viene inviato, e il contatore di rete lo mostra su una riga a parte. Le conversioni in PDF fanno lo stesso per il carattere di un documento in cinese, giapponese o coreano: da 10 a 18 MB, scaricati una volta dall’archivio Google Fonts sullo stesso host e annunciati prima del clic. Cancellando i dati del sito nel Suo browser, questi modelli e caratteri vengono eliminati.',
      transfertTitle: 'Una seconda eccezione: i due messaggi del trasferimento tra dispositivi',
      transfertBody: 'Per il trasferimento tra dispositivi, due piccoli messaggi di messa in contatto, cifrati nel Suo browser, transitano da vellumpdf.ch (/api/relais): vengono conservati al massimo cinque minuti e poi cancellati, illeggibili per il nostro server poiché la chiave di decifratura resta nel codice QR. Ogni dispositivo interroga inoltre un server STUN di Cloudflare per conoscere il proprio indirizzo pubblico. I file stessi vanno direttamente da un dispositivo all’altro e non passano mai dai nostri server.',
      horodatageTitle: 'Una terza eccezione, facoltativa: la marca temporale di una firma',
      horodatageBody: 'Se, firmando con il Suo certificato, spunta la marca temporale, il Suo browser invia tramite vellumpdf.ch (/api/timestamp) l’impronta SHA-256 della firma, cioè 32 byte, all’autorità di marcatura temporale di DigiCert, che restituisce un token datato. Né il documento, né una pagina, né il Suo certificato, né la Sua password vengono inviati; il relè non conserva nulla. L’opzione è disattivata per impostazione predefinita.',
    },
    guaranteesEyebrow: 'Le garanzie',
    guaranteesTitle: 'Ciò che non facciamo.',
    absences: [
      {
        title: 'Nessun caricamento',
        body: 'I Suoi file non transitano mai su un server, nemmeno il nostro. Non esiste letteralmente alcuna via di rete per loro.',
      },
      {
        title: 'Nessun account',
        body: 'Nessuna registrazione, nessuna password, nessun indirizzo e-mail da fornire per usare uno strumento.',
      },
      {
        title: 'Nessun cookie di tracciamento',
        body: 'Nessun tracciante pubblicitario o analitico sorveglia la Sua navigazione da un sito all’altro.',
      },
      {
        title: 'Nessuna pubblicità',
        body: 'Senza concessionaria pubblicitaria, non c’è alcuna ragione commerciale per raccogliere il minimo profilo su di Lei.',
      },
      {
        title: 'Nessuna rivendita di dati',
        body: 'Non vendiamo né cediamo alcun dato, a nessuno. I Suoi documenti non ci pervengono mai, e i pochi dati che deteniamo per il resto — fatturazione, corrispondenza — servono soltanto a questo.',
      },
      {
        title: 'Nessuna analisi del contenuto',
        body: 'Il contenuto dei Suoi documenti non viene letto, né indicizzato, né utilizzato per addestrare alcunché.',
      },
    ],
    complianceEyebrow: 'Conformità',
    complianceTitle: 'Conforme per costruzione, non per contratto.',
    euLawTitle: 'GDPR (Unione europea)',
    euLawBody:
      'Il GDPR disciplina la raccolta e il trattamento dei dati personali. Per i documenti che Lei elabora con i nostri strumenti, VellumPDF non raccoglie nulla: non lasciano mai il Suo dispositivo — non c’è quindi nulla da proteggere lato server, né nulla che possa trapelare in caso di violazione. I pochi dati che trattiamo per il resto — fatturazione, corrispondenza, registri di hosting — sono descritti più sotto.',
    chLawTitle: 'nLPD (Svizzera)',
    chLawBody:
      'La legge svizzera riveduta sulla protezione dei dati impone le medesime esigenze di rigore. Per i documenti elaborati con gli strumenti, la nostra risposta è senza ambiguità: nessuno di essi raggiunge mai le nostre infrastrutture, qualunque sia lo strumento utilizzato. Per tutto il resto — acquisto di una licenza, e-mail, hosting del sito — trattiamo lo stretto necessario, descritto nella sezione seguente.',
    adaptedTitle: 'Adatto ai documenti più sensibili',
    adaptedBody:
      'Questa architettura non è un dettaglio tecnico: è ciò che rende VellumPDF utilizzabile laddove una suite online tradizionale non dovrebbe esserlo.',
    sensitiveDocs: [
      'Contratti e atti giuridici',
      'Buste paga e documenti contabili',
      'Cartelle e referti medici',
    ],
    processing: {
      eyebrow: 'Trasparenza',
      title: 'Ciò che trattiamo comunque.',
      intro:
        'La promessa «nulla lascia il Suo dispositivo» vale per i documenti elaborati con gli strumenti. Attorno a essi, tre situazioni ci portano a detenere dati personali — eccole, senza giri di parole.',
      items: [
        {
          title: 'Acquisto di una licenza Cabinet',
          body: 'Il pagamento è gestito da Stripe Payments Europe, Limited (Irlanda). Da Stripe riceviamo i dati di fatturazione — nome dello studio, indirizzo e-mail, importo versato — necessari per emettere la fattura e l’attestazione. Li conserviamo per la durata prevista dal diritto contabile svizzero.',
        },
        {
          title: 'E-mail indirizzate a contact@vellumpdf.ch',
          body: 'Se ci scrive, conserviamo il Suo messaggio e il Suo indirizzo per il tempo necessario a trattare la Sua richiesta e a dare seguito ai nostri scambi. Non ne facciamo nient’altro.',
        },
        {
          title: 'Registri tecnici del fornitore di hosting',
          body: 'Il sito è ospitato da Vercel Inc. (Stati Uniti). Come ogni fornitore di hosting, Vercel registra a ogni visita dei log tecnici che includono il Suo indirizzo IP. Questi registri servono alla sicurezza e al funzionamento del sito; non li utilizziamo per identificarLa. Lo stesso fornitore ci offre una misurazione aggregata del pubblico (pagine viste, strumento utilizzato, Paese, tipo di dispositivo), senza cookie né identificativi persistenti, che non segue nessuno da un sito all’altro e non riguarda mai il nome né il contenuto dei Suoi documenti.',
        },
      ],
      controllerTitle: 'Titolare del trattamento e i Suoi diritti',
      controllerIntro: 'Il titolare del trattamento di questi dati è:',
      rightsBody:
        'Conformemente alla nLPD — e al GDPR quando Lei si trova nell’Unione europea — può chiedere l’accesso ai dati che La riguardano, la loro rettifica o la loro cancellazione, scrivendo all’indirizzo e-mail qui sopra. Rispondiamo per iscritto.',
    },
    ctaTitle: 'Lo verifichi Lei stesso, subito.',
    ctaSubtitle: 'Apra uno strumento qualsiasi, con la scheda Rete accanto, e osservi il silenzio.',
    ctaButton: 'Esplori gli strumenti',
  },
  en: {
    badge: 'Privacy',
    h1Line1: 'Your documents are',
    h1Line2: 'none of our concern.',
    heroSubtitle:
      'VellumPDF is a PDF suite where privacy is not a marketing promise, but a technical impossibility to do otherwise.',
    mechanicsEyebrow: 'The mechanics',
    mechanicsTitle: 'How this is possible.',
    mechanicsP1:
      'Every VellumPDF tool is written in JavaScript and WebAssembly, two languages your browser can run entirely on its own, without sending anything outside. When you open a tool, it is the program that travels to you, never the other way around.',
    mechanicsP2:
      'In concrete terms: when you drop in a PDF, it is your own computer’s processor that reads it, modifies it, and reassembles it. No VellumPDF server is involved in this operation, for the simple reason that it has nothing to do there. Close your tab, and everything reverts to how it was: nothing was kept, nothing was transmitted.',
    proof: {
      title: 'The proof, in 10 seconds',
      intro:
        'Would rather not take our word for it? Check it yourself — no technical skills required.',
      step1Pre: 'Open your browser’s developer tools (key',
      step1Post: ').',
      step2Pre: 'Click the',
      step2Badge: 'Network',
      step2Post: 'tab.',
      step3: 'Process a PDF with any VellumPDF tool.',
      step4Pre: 'Notice',
      step4Post:
        'that no request leaves with your file — the list stays silent throughout the whole operation.',
      sourcePre: 'You can also read the code instead of taking our word for it: the processing engine is published under the MIT licence, at ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'A first, declared exception: the models of the assistant and of text recognition',
      assistantBody: 'The local PDF assistant needs a language model. On first use, and only after you click “Download the model”, your browser downloads it from huggingface.co, with its runtime from raw.githubusercontent.com (about 850 MB, or 2.2 GB for the more accurate version), then keeps it in its cache. This download goes one way only: nothing from your document is sent. The network witness shows it on a separate line, and a button removes the model from your device.',
      ocrModelesBody: 'Text recognition (OCR) includes the site’s languages, whose models vellumpdf.ch serves itself. For any other language, on first use and after the notice shown before you start, your browser downloads that language’s model from raw.githubusercontent.com, where the Tesseract engine publishes its official models (0.4 to 12 MB depending on the language, 2 to 3 MB in most cases), then keeps it in its cache. This download also goes one way only: nothing from your document is sent, and the network witness shows it on a separate line. PDF conversions do the same for the font of a Chinese, Japanese or Korean document: 10 to 18 MB, downloaded once from the Google Fonts repository on the same host and announced before you click. Clearing the site’s data in your browser removes these models and fonts.',
      transfertTitle: 'A second exception: the two device-transfer messages',
      transfertBody: 'For the device-to-device transfer, two small pairing messages, encrypted in your browser, pass through vellumpdf.ch (/api/relais): they are kept for five minutes at most, then erased, and unreadable to our server since the decryption key stays in the QR code. Each device also asks a Cloudflare STUN server for its public address. The files themselves go directly from one device to the other and never pass through our servers.',
      horodatageTitle: 'A third, optional exception: timestamping a signature',
      horodatageBody: 'If you tick the timestamp option when signing with your certificate, your browser sends the SHA-256 hash of the signature, 32 bytes, through vellumpdf.ch (/api/timestamp) to DigiCert’s timestamping authority, which returns a dated token. Neither the document, nor a page, nor your certificate, nor your password is sent; the relay keeps nothing. The option is off by default.',
    },
    guaranteesEyebrow: 'The guarantees',
    guaranteesTitle: 'What we do not do.',
    absences: [
      {
        title: 'No uploading',
        body: 'Your files never pass through a server, not even ours. There is, quite literally, no network route for them.',
      },
      {
        title: 'No account',
        body: 'No registration, no password, no email address required to use a tool.',
      },
      {
        title: 'No tracking cookies',
        body: 'No advertising or analytics tracker follows your browsing from one site to the next.',
      },
      {
        title: 'No advertising',
        body: 'Without an ad network, there is no commercial reason to collect even the slightest profile on you.',
      },
      {
        title: 'No data resale',
        body: 'We sell and rent no data, to anyone. Your documents never reach us, and the little data we do hold elsewhere — billing, correspondence — serves that purpose alone.',
      },
      {
        title: 'No content analysis',
        body: 'The content of your documents is neither read, nor indexed, nor used to train anything.',
      },
    ],
    complianceEyebrow: 'Compliance',
    complianceTitle: 'Compliant by design, not by contract.',
    euLawTitle: 'GDPR (European Union)',
    euLawBody:
      'The GDPR governs the collection and processing of personal data. For the documents you process with our tools, VellumPDF collects nothing: they never leave your device — so there is nothing to secure on a server, and nothing that could leak in the event of a breach. The little data we do process elsewhere — billing, correspondence, hosting logs — is described below.',
    chLawTitle: 'FADP (Switzerland)',
    chLawBody:
      'The revised Swiss Federal Act on Data Protection (FADP) imposes the same rigorous requirements. For documents processed with the tools, our answer is unambiguous: none of them ever reaches our infrastructure, whichever tool is used. For everything else — license purchases, emails, website hosting — we process the strict minimum, detailed in the next section.',
    adaptedTitle: 'Suited to the most sensitive documents',
    adaptedBody:
      'This architecture is not a technical detail: it is what makes VellumPDF usable where an ordinary online suite should not be.',
    sensitiveDocs: [
      'Contracts and legal instruments',
      'Payslips and accounting documents',
      'Medical records and results',
    ],
    processing: {
      eyebrow: 'Transparency',
      title: 'What we do process, nonetheless.',
      intro:
        'The promise that nothing leaves your device applies to the documents processed by the tools. Around them, three situations lead us to hold personal data — here they are, plainly.',
      items: [
        {
          title: 'Purchasing a Cabinet license',
          body: 'Payment is handled by Stripe Payments Europe, Limited (Ireland). From Stripe we receive the billing details — firm name, email address, amount paid — needed to issue the invoice and the processing record. We keep them for as long as Swiss accounting law requires.',
        },
        {
          title: 'Emails sent to contact@vellumpdf.ch',
          body: 'If you write to us, we keep your message and your address for as long as it takes to handle your request and follow up on our exchange. Nothing else is done with them.',
        },
        {
          title: 'The hosting provider’s technical logs',
          body: 'The website is hosted by Vercel Inc. (United States). Like any hosting provider, Vercel records technical logs on each visit, which include your IP address. These logs serve the security and operation of the website; we do not use them to identify you. The same host provides us with aggregated audience figures (page views, tool used, country, device type), with no cookie and no persistent identifier, which follow no one from one site to the next and never concern the name or content of your documents.',
        },
      ],
      controllerTitle: 'Data controller and your rights',
      controllerIntro: 'The controller for this data is:',
      rightsBody:
        'Under the revised Swiss FADP — and the GDPR when you are located in the European Union — you may request access to the data concerning you, its rectification, or its erasure, by writing to the email address above. We reply in writing.',
    },
    ctaTitle: 'Check it yourself, right now.',
    ctaSubtitle: 'Open any tool, the Network tab alongside it, and watch the silence.',
    ctaButton: 'Explore the tools',
  },
  es: {
    badge: 'Privacidad',
    h1Line1: 'Sus documentos no nos',
    h1Line2: 'conciernen.',
    heroSubtitle:
      'VellumPDF es una suite de PDF en la que la privacidad no es una promesa comercial, sino una imposibilidad técnica de hacerlo de otro modo.',
    mechanicsEyebrow: 'El mecanismo',
    mechanicsTitle: 'Cómo es posible.',
    mechanicsP1:
      'Cada herramienta de VellumPDF está escrita en JavaScript y en WebAssembly, dos lenguajes que su navegador sabe ejecutar por sí solo, sin enviar nada al exterior. Cuando abre una herramienta, es el programa el que viaja hasta usted, nunca al revés.',
    mechanicsP2:
      'En concreto: cuando suelta un PDF, es el procesador de su propia computadora el que lo lee, lo modifica y lo recompone. Ningún servidor de VellumPDF interviene en esta operación, por la simple razón de que no tiene nada que hacer ahí. Cierre su pestaña, y todo vuelve a ser como si nada hubiera pasado: nada se ha guardado, nada se ha transmitido.',
    proof: {
      title: 'La prueba en 10 segundos',
      intro:
        '¿No tiene ganas de creernos bajo palabra? Compruébelo usted mismo, no se requiere ninguna competencia técnica.',
      step1Pre: 'Abra las herramientas de desarrollo de su navegador (tecla',
      step1Post: ').',
      step2Pre: 'Haga clic en la pestaña',
      step2Badge: 'Red',
      step2Post: '(o «Network»).',
      step3: 'Procese un PDF con cualquier herramienta de VellumPDF.',
      step4Pre: 'Compruebe',
      step4Post:
        'que ninguna solicitud parte con su archivo — la lista permanece muda durante todo el procesamiento.',
      sourcePre: 'También puede leer el código en lugar de creernos bajo palabra: el motor de procesamiento está publicado bajo licencia MIT, en ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Una primera excepción, declarada: los modelos del asistente y del reconocimiento de texto',
      assistantBody: 'El asistente de PDF local necesita un modelo de lenguaje. En el primer uso, y solo después de que haga clic en «Descargar el modelo», su navegador lo descarga desde huggingface.co, y su motor de ejecución desde raw.githubusercontent.com (unos 850 MB, o 2,2 GB para la versión más precisa), y luego lo guarda en su caché. Esta descarga va en un solo sentido: nada de su documento sale. El testigo de red lo muestra en una línea aparte, y un botón elimina el modelo de su dispositivo.',
      ocrModelesBody: 'El reconocimiento de texto (OCR) incluye los idiomas del sitio, cuyos modelos sirve el propio vellumpdf.ch. Para otro idioma, en el primer uso y tras el aviso que se muestra antes de iniciar, su navegador descarga el modelo de ese idioma desde raw.githubusercontent.com, donde el motor Tesseract publica sus modelos oficiales (de 0,4 a 12 MB según el idioma, de 2 a 3 MB en la mayoría de los casos), y luego lo guarda en su caché. Esta descarga también va en un solo sentido: nada de su documento sale, y el testigo de red la muestra en una línea aparte. Las conversiones a PDF hacen lo mismo con la fuente de un documento en chino, japonés o coreano: de 10 a 18 MB, descargados una vez desde el repositorio de Google Fonts en el mismo servidor y anunciados antes del clic. Borrar los datos del sitio en su navegador elimina estos modelos y fuentes.',
      transfertTitle: 'Una segunda excepción: los dos mensajes de la transferencia entre dispositivos',
      transfertBody: 'Para la transferencia entre dispositivos, dos pequeños mensajes de emparejamiento, cifrados en su navegador, transitan por vellumpdf.ch (/api/relais): se conservan cinco minutos como máximo, luego se borran, y son ilegibles para nuestro servidor ya que la clave de descifrado permanece en el código QR. Cada dispositivo también consulta a un servidor STUN de Cloudflare para conocer su dirección pública. Los archivos en sí van directamente de un dispositivo a otro y nunca pasan por nuestros servidores.',
      horodatageTitle: 'Una tercera excepción, opcional: el sellado de tiempo de una firma',
      horodatageBody: 'Si marca el sellado de tiempo al firmar con su certificado, su navegador envía a través de vellumpdf.ch (/api/timestamp) la huella SHA-256 de la firma, es decir 32 bytes, a la autoridad de sellado de tiempo de DigiCert, que devuelve un token fechado. No salen ni el documento, ni una página, ni su certificado, ni su contraseña; el relé no guarda nada. La opción está desactivada de forma predeterminada.',
    },
    guaranteesEyebrow: 'Las garantías',
    guaranteesTitle: 'Lo que no hacemos.',
    absences: [
      {
        title: 'Sin subida de archivos',
        body: 'Sus archivos nunca transitan por un servidor, ni siquiera el nuestro. Literalmente no existe ninguna ruta de red para ellos.',
      },
      {
        title: 'Sin cuenta',
        body: 'Ningún registro, ninguna contraseña, ninguna dirección de correo electrónico que proporcionar para usar una herramienta.',
      },
      {
        title: 'Sin cookies de seguimiento',
        body: 'Ningún rastreador publicitario o analítico vigila su navegación de un sitio a otro.',
      },
      {
        title: 'Sin publicidad',
        body: 'Sin una red publicitaria, no hay ninguna razón comercial para recopilar el más mínimo perfil sobre usted.',
      },
      {
        title: 'Sin reventa de datos',
        body: 'No vendemos ni alquilamos ningún dato, a nadie. Sus documentos nunca nos llegan, y los escasos datos que conservamos por otro lado — facturación, correspondencia — solo sirven para eso.',
      },
      {
        title: 'Sin análisis del contenido',
        body: 'El contenido de sus documentos no se lee, ni se indexa, ni se utiliza para entrenar nada.',
      },
    ],
    complianceEyebrow: 'Conformidad',
    complianceTitle: 'Conforme por construcción, no por contrato.',
    euLawTitle: 'RGPD (Unión Europea)',
    euLawBody:
      'El RGPD regula la recopilación y el tratamiento de datos de carácter personal. Respecto a los documentos que usted procesa con nuestras herramientas, VellumPDF no recopila nada: nunca salen de su dispositivo, por lo que no hay nada que proteger en el servidor ni nada que pueda filtrarse en caso de una violación de datos. Los escasos datos que tratamos por otro lado — facturación, correspondencia, registros de alojamiento — se describen más abajo.',
    chLawTitle: 'nLPD (Suiza)',
    chLawBody:
      'La ley suiza revisada de protección de datos impone las mismas exigencias de rigor. En cuanto a los documentos tratados por las herramientas, nuestra respuesta es inequívoca: ninguno de ellos llega jamás a nuestra infraestructura, sea cual sea la herramienta utilizada. Para el resto — compra de una licencia, correos electrónicos, alojamiento del sitio —, tratamos el estricto mínimo, detallado en la sección siguiente.',
    adaptedTitle: 'Adaptado a los documentos más sensibles',
    adaptedBody:
      'Esta arquitectura no es un detalle técnico: es lo que hace que VellumPDF pueda usarse allí donde una suite en línea convencional no debería.',
    sensitiveDocs: [
      'Contratos y documentos jurídicos',
      'Nóminas y documentos contables',
      'Historiales y resultados médicos',
    ],
    processing: {
      eyebrow: 'Transparencia',
      title: 'Lo que tratamos, pese a todo.',
      intro:
        'La promesa de que «nada sale de su dispositivo» es válida para los documentos procesados por las herramientas. A su alrededor, tres situaciones nos llevan a conservar datos personales — aquí están, sin rodeos.',
      items: [
        {
          title: 'Compra de una licencia Cabinet',
          body: 'El pago es procesado por Stripe Payments Europe, Limited (Irlanda). Recibimos de Stripe los datos de facturación — nombre de la asesoría, dirección de correo electrónico, importe abonado — necesarios para emitir la factura y el justificante. Los conservamos durante el plazo exigido por el derecho contable suizo.',
        },
        {
          title: 'Correos electrónicos dirigidos a contact@vellumpdf.ch',
          body: 'Si nos escribe, conservamos su mensaje y su dirección durante el tiempo necesario para tramitar su solicitud y dar seguimiento a nuestros intercambios. No se hace nada más con ellos.',
        },
        {
          title: 'Registros técnicos del proveedor de alojamiento',
          body: 'El sitio está alojado por Vercel Inc. (Estados Unidos). Como todo proveedor de alojamiento, Vercel registra en cada visita registros técnicos que incluyen su dirección IP. Estos registros sirven para la seguridad y el funcionamiento del sitio; no los utilizamos para identificarle. El mismo proveedor de alojamiento nos ofrece una medición de audiencia agregada (páginas vistas, herramienta utilizada, país, tipo de dispositivo), sin cookie ni identificador persistente, que no sigue a nadie de un sitio a otro y que nunca concierne al nombre ni al contenido de sus documentos.',
        },
      ],
      controllerTitle: 'Responsable del tratamiento y sus derechos',
      controllerIntro: 'El responsable del tratamiento de estos datos es:',
      rightsBody:
        'Conforme a la nLPD revisada — y al RGPD cuando usted se encuentre en la Unión Europea — puede solicitar el acceso a los datos que le conciernen, su rectificación o su supresión, escribiendo a la dirección de correo electrónico indicada arriba. Respondemos por escrito.',
    },
    ctaTitle: 'Compruébelo usted mismo, ahora mismo.',
    ctaSubtitle: 'Abra cualquier herramienta, con la pestaña Red al lado, y observe el silencio.',
    ctaButton: 'Explorar las herramientas',
  },
  pt: {
    badge: 'Privacidade',
    h1Line1: 'Os seus documentos não',
    h1Line2: 'nos dizem respeito.',
    heroSubtitle:
      'O VellumPDF é uma suíte de PDF em que a privacidade não é uma promessa comercial, mas uma impossibilidade técnica de fazer de outro jeito.',
    mechanicsEyebrow: 'O mecanismo',
    mechanicsTitle: 'Como é possível.',
    mechanicsP1:
      'Cada ferramenta do VellumPDF é escrita em JavaScript e em WebAssembly, duas linguagens que o seu navegador sabe executar sozinho, sem enviar nada para fora. Quando você abre uma ferramenta, é o programa que viaja até você, nunca o contrário.',
    mechanicsP2:
      'Na prática: quando você solta um PDF, é o processador do seu próprio computador que o lê, modifica e recompõe. Nenhum servidor do VellumPDF participa dessa operação, pela simples razão de que ele não tem nada a fazer ali. Feche a aba, e tudo volta a ser como se nada tivesse acontecido: nada foi guardado, nada foi transmitido.',
    proof: {
      title: 'A prova em 10 segundos',
      intro:
        'Não quer acreditar na nossa palavra? Verifique você mesmo, nenhuma competência técnica é necessária.',
      step1Pre: 'Abra as ferramentas de desenvolvedor do seu navegador (tecla',
      step1Post: ').',
      step2Pre: 'Clique na aba',
      step2Badge: 'Rede',
      step2Post: '(ou «Network»).',
      step3: 'Processe um PDF com qualquer ferramenta do VellumPDF.',
      step4Pre: 'Verifique',
      step4Post:
        'que nenhuma requisição sai com o seu arquivo — a lista permanece muda durante todo o processamento.',
      sourcePre: 'Você também pode ler o código em vez de acreditar na nossa palavra: o motor de processamento está publicado sob licença MIT, em ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Uma primeira exceção, declarada: os modelos do assistente e do reconhecimento de texto',
      assistantBody: 'O assistente de PDF local precisa de um modelo de linguagem. No primeiro uso, e somente depois que você clicar em «Baixar o modelo», o seu navegador o baixa de huggingface.co, e o seu motor de execução de raw.githubusercontent.com (cerca de 850 MB, ou 2,2 GB para a versão mais precisa) e depois o guarda no cache. Esse download vai em um único sentido: nada do seu documento sai. O indicador de rede o mostra em uma linha à parte, e um botão remove o modelo do seu dispositivo.',
      ocrModelesBody: 'O reconhecimento de texto (OCR) inclui os idiomas do site, cujos modelos o próprio vellumpdf.ch fornece. Para outro idioma, no primeiro uso e após o aviso exibido antes do início, o seu navegador baixa o modelo desse idioma de raw.githubusercontent.com, onde o motor Tesseract publica os seus modelos oficiais (de 0,4 a 12 MB conforme o idioma, de 2 a 3 MB na maioria dos casos), e depois o guarda no cache. Esse download também vai em um único sentido: nada do seu documento sai, e o indicador de rede o mostra em uma linha à parte. As conversões em PDF fazem o mesmo com a fonte de um documento em chinês, japonês ou coreano: de 10 a 18 MB, baixados uma vez do repositório do Google Fonts no mesmo servidor e anunciados antes do clique. Apagar os dados do site no seu navegador remove esses modelos e fontes.',
      transfertTitle: 'Uma segunda exceção: as duas mensagens da transferência entre dispositivos',
      transfertBody: 'Para a transferência entre dispositivos, duas pequenas mensagens de pareamento, criptografadas no seu navegador, passam por vellumpdf.ch (/api/relais): são guardadas por no máximo cinco minutos, depois apagadas, e são ilegíveis para o nosso servidor, já que a chave de descriptografia fica no código QR. Cada dispositivo também consulta um servidor STUN da Cloudflare para conhecer o seu endereço público. Os arquivos em si vão diretamente de um dispositivo para o outro e nunca passam pelos nossos servidores.',
      horodatageTitle: 'Uma terceira exceção, opcional: o carimbo de tempo de uma assinatura',
      horodatageBody: 'Se você marcar o carimbo de tempo ao assinar com o seu certificado, o seu navegador envia por vellumpdf.ch (/api/timestamp) a impressão digital SHA-256 da assinatura, ou seja 32 bytes, à autoridade de carimbo de tempo da DigiCert, que devolve um token datado. Não saem nem o documento, nem uma página, nem o seu certificado, nem a sua senha; o relé não guarda nada. A opção vem desmarcada por padrão.',
    },
    guaranteesEyebrow: 'As garantias',
    guaranteesTitle: 'O que não fazemos.',
    absences: [
      {
        title: 'Nenhum envio de arquivos',
        body: 'Os seus arquivos nunca passam por um servidor, nem mesmo o nosso. Literalmente não existe nenhum caminho de rede para eles.',
      },
      {
        title: 'Nenhuma conta',
        body: 'Nenhum cadastro, nenhuma senha, nenhum endereço de e-mail a fornecer para usar uma ferramenta.',
      },
      {
        title: 'Nenhum cookie de rastreamento',
        body: 'Nenhum rastreador publicitário ou analítico acompanha a sua navegação de um site a outro.',
      },
      {
        title: 'Nenhuma publicidade',
        body: 'Sem rede publicitária, não há nenhuma razão comercial para coletar o menor perfil sobre você.',
      },
      {
        title: 'Nenhuma revenda de dados',
        body: 'Não vendemos nem alugamos nenhum dado, a ninguém. Os seus documentos nunca chegam até nós, e os poucos dados que guardamos por outro lado — faturamento, correspondência — servem apenas para isso.',
      },
      {
        title: 'Nenhuma análise do conteúdo',
        body: 'O conteúdo dos seus documentos não é lido, nem indexado, nem usado para treinar o que quer que seja.',
      },
    ],
    complianceEyebrow: 'Conformidade',
    complianceTitle: 'Conforme por construção, não por contrato.',
    euLawTitle: 'RGPD (União Europeia)',
    euLawBody:
      'O RGPD regula a coleta e o tratamento de dados pessoais. Quanto aos documentos que você processa com as nossas ferramentas, o VellumPDF não coleta nada: eles nunca saem do seu dispositivo, então não há nada a proteger no servidor nem nada que possa vazar em caso de violação de dados. Os poucos dados que tratamos por outro lado — faturamento, correspondência, registros de hospedagem — estão descritos mais abaixo.',
    chLawTitle: 'nLPD (Suíça)',
    chLawBody:
      'A lei suíça revisada de proteção de dados impõe as mesmas exigências de rigor. Quanto aos documentos processados pelas ferramentas, a nossa resposta é inequívoca: nenhum deles jamais chega à nossa infraestrutura, qualquer que seja a ferramenta usada. Para o resto — compra de uma licença, e-mails, hospedagem do site —, tratamos o mínimo estrito, detalhado na seção seguinte.',
    adaptedTitle: 'Adequado aos documentos mais sensíveis',
    adaptedBody:
      'Essa arquitetura não é um detalhe técnico: é o que permite usar o VellumPDF onde uma suíte on-line convencional não deveria ser usada.',
    sensitiveDocs: [
      'Contratos e documentos jurídicos',
      'Holerites e documentos contábeis',
      'Prontuários e resultados médicos',
    ],
    processing: {
      eyebrow: 'Transparência',
      title: 'O que tratamos, apesar de tudo.',
      intro:
        'A promessa de que «nada sai do seu dispositivo» vale para os documentos processados pelas ferramentas. Em torno delas, três situações nos levam a guardar dados pessoais — aqui estão, sem rodeios.',
      items: [
        {
          title: 'Compra de uma licença Cabinet',
          body: 'O pagamento é processado pela Stripe Payments Europe, Limited (Irlanda). Recebemos da Stripe os dados de faturamento — nome do escritório, endereço de e-mail, valor pago — necessários para emitir a fatura e a declaração. Nós os guardamos pelo prazo exigido pelo direito contábil suíço.',
        },
        {
          title: 'E-mails enviados para contact@vellumpdf.ch',
          body: 'Se você nos escrever, guardamos a sua mensagem e o seu endereço pelo tempo necessário para tratar o seu pedido e dar seguimento às nossas conversas. Nada mais é feito com eles.',
        },
        {
          title: 'Registros técnicos do provedor de hospedagem',
          body: 'O site é hospedado pela Vercel Inc. (Estados Unidos). Como todo provedor de hospedagem, a Vercel registra a cada visita registros técnicos que incluem o seu endereço IP. Esses registros servem para a segurança e o funcionamento do site; não os usamos para identificar você. O mesmo provedor nos oferece uma medição de audiência agregada (páginas vistas, ferramenta usada, país, tipo de dispositivo), sem cookie nem identificador persistente, que não acompanha ninguém de um site a outro e nunca diz respeito ao nome nem ao conteúdo dos seus documentos.',
        },
      ],
      controllerTitle: 'Responsável pelo tratamento e os seus direitos',
      controllerIntro: 'O responsável pelo tratamento desses dados é:',
      rightsBody:
        'Conforme a nLPD revisada — e o RGPD quando você estiver na União Europeia — você pode solicitar o acesso aos dados que lhe dizem respeito, a retificação ou a exclusão deles, escrevendo para o endereço de e-mail indicado acima. Respondemos por escrito.',
    },
    ctaTitle: 'Verifique você mesmo, agora mesmo.',
    ctaSubtitle: 'Abra qualquer ferramenta, com a aba Rede ao lado, e observe o silêncio.',
    ctaButton: 'Explorar as ferramentas',
  },
  hi: {
    badge: 'गोपनीयता',
    h1Line1: 'आपके दस्तावेज़ हमारे',
    h1Line2: 'काम के नहीं हैं।',
    heroSubtitle:
      'VellumPDF एक PDF सूट है जहाँ गोपनीयता कोई व्यावसायिक वादा नहीं, बल्कि तकनीकी रूप से किसी और तरह करने की असंभवता है।',
    mechanicsEyebrow: 'तंत्र',
    mechanicsTitle: 'यह कैसे संभव है।',
    mechanicsP1:
      'VellumPDF का हर टूल JavaScript और WebAssembly में लिखा है, दो भाषाएँ जिन्हें आपका ब्राउज़र खुद चला सकता है, बाहर कुछ भेजे बिना। जब आप कोई टूल खोलते हैं, तो प्रोग्राम आपके पास चलकर आता है, कभी उलटा नहीं।',
    mechanicsP2:
      'ठोस रूप से: जब आप कोई PDF डालते हैं, तो उसे आपके अपने कंप्यूटर का प्रोसेसर पढ़ता, बदलता और दोबारा बनाता है। इस क्रिया में कोई VellumPDF सर्वर शामिल नहीं होता, सीधी-सी वजह से कि उसे वहाँ कुछ करना ही नहीं है। अपना टैब बंद करें, और सब कुछ ऐसा हो जाता है जैसे कुछ हुआ ही न हो: कुछ रखा नहीं गया, कुछ भेजा नहीं गया।',
    proof: {
      title: '10 सेकंड में सबूत',
      intro:
        'हमारी बात पर यक़ीन नहीं करना चाहते? खुद जाँच लें, किसी तकनीकी जानकारी की ज़रूरत नहीं।',
      step1Pre: 'अपने ब्राउज़र के डेवलपर टूल खोलें (कुंजी',
      step1Post: ')।',
      step2Pre: 'यह टैब खोलें:',
      step2Badge: 'Network',
      step2Post: '(या “नेटवर्क”)।',
      step3: 'VellumPDF के किसी भी टूल से कोई PDF प्रोसेस करें।',
      step4Pre: 'ध्यान दें',
      step4Post:
        'कि आपकी फ़ाइल के साथ कोई अनुरोध नहीं जाता — पूरी प्रोसेसिंग के दौरान सूची खाली रहती है।',
      sourcePre: 'आप हमारी बात मानने के बजाय कोड भी पढ़ सकते हैं: प्रोसेसिंग इंजन MIT लाइसेंस के तहत यहाँ प्रकाशित है: ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '।',
      assistantTitle: 'पहला अपवाद, जिसकी घोषणा की गई है: असिस्टेंट और टेक्स्ट पहचान के मॉडल',
      assistantBody: 'लोकल PDF असिस्टेंट को एक भाषा मॉडल चाहिए। पहली बार इस्तेमाल पर, और सिर्फ़ आपके “मॉडल डाउनलोड करें” पर क्लिक करने के बाद, आपका ब्राउज़र उसे huggingface.co से, और उसका रनटाइम इंजन raw.githubusercontent.com से डाउनलोड करता है (लगभग 850 MB, या ज़्यादा सटीक संस्करण के लिए 2.2 GB), फिर उसे अपने कैश में रखता है। यह डाउनलोड सिर्फ़ एक दिशा में जाता है: आपके दस्तावेज़ का कुछ भी बाहर नहीं जाता। नेटवर्क सूचक इसे अलग पंक्ति में दिखाता है, और एक बटन मॉडल को आपके डिवाइस से हटा देता है।',
      ocrModelesBody: 'टेक्स्ट पहचान (OCR) में साइट की भाषाएँ शामिल हैं, जिनके मॉडल vellumpdf.ch खुद परोसता है। किसी दूसरी भाषा के लिए, पहली बार इस्तेमाल पर और शुरू करने से पहले दिखाई गई घोषणा के बाद, आपका ब्राउज़र उस भाषा का मॉडल raw.githubusercontent.com से डाउनलोड करता है, जहाँ Tesseract इंजन अपने आधिकारिक मॉडल प्रकाशित करता है (भाषा के अनुसार 0.4 से 12 MB, ज़्यादातर 2 से 3 MB), फिर उसे अपने कैश में रखता है। यह डाउनलोड भी सिर्फ़ एक दिशा में जाता है: आपके दस्तावेज़ का कुछ भी बाहर नहीं जाता, और नेटवर्क सूचक इसे अलग पंक्ति में दिखाता है। PDF रूपांतरण चीनी, जापानी या कोरियाई दस्तावेज़ के फ़ॉन्ट के लिए भी यही करते हैं: 10 से 18 MB, उसी होस्ट पर Google Fonts रिपॉज़िटरी से एक बार डाउनलोड, और क्लिक से पहले घोषित। अपने ब्राउज़र में साइट का डेटा मिटाने से ये मॉडल और फ़ॉन्ट हट जाते हैं।',
      transfertTitle: 'दूसरा अपवाद: डिवाइसों के बीच ट्रांसफ़र के दो संदेश',
      transfertBody: 'डिवाइसों के बीच ट्रांसफ़र के लिए, कनेक्शन मिलाने वाले दो छोटे संदेश, जो आपके ब्राउज़र में एन्क्रिप्ट होते हैं, vellumpdf.ch (/api/relais) से होकर जाते हैं: वे अधिकतम पाँच मिनट रखे जाते हैं, फिर मिटा दिए जाते हैं, और हमारे सर्वर के लिए अपठनीय हैं क्योंकि डिक्रिप्शन की कुंजी QR कोड में ही रहती है। हर डिवाइस अपना सार्वजनिक पता जानने के लिए Cloudflare के एक STUN सर्वर से भी पूछता है। फ़ाइलें खुद सीधे एक डिवाइस से दूसरे तक जाती हैं और हमारे सर्वरों से कभी नहीं गुज़रतीं।',
      horodatageTitle: 'तीसरा अपवाद, वैकल्पिक: हस्ताक्षर का टाइमस्टैंप',
      horodatageBody: 'अगर आप अपने प्रमाणपत्र से हस्ताक्षर करते समय टाइमस्टैंप चुनते हैं, तो आपका ब्राउज़र vellumpdf.ch (/api/timestamp) से होकर हस्ताक्षर का SHA-256 फ़िंगरप्रिंट, यानी 32 बाइट, DigiCert के टाइमस्टैंप प्राधिकरण को भेजता है, जो तारीख़ वाला टोकन लौटाता है। न दस्तावेज़, न कोई पृष्ठ, न आपका प्रमाणपत्र, न आपका पासवर्ड बाहर जाता है; रिले कुछ नहीं रखता। यह विकल्प डिफ़ॉल्ट रूप से बंद है।',
    },
    guaranteesEyebrow: 'गारंटियाँ',
    guaranteesTitle: 'जो हम नहीं करते।',
    absences: [
      {
        title: 'कोई अपलोड नहीं',
        body: 'आपकी फ़ाइलें कभी किसी सर्वर से नहीं गुज़रतीं, हमारे से भी नहीं। उनके लिए शब्दशः कोई नेटवर्क रास्ता है ही नहीं।',
      },
      {
        title: 'कोई खाता नहीं',
        body: 'टूल इस्तेमाल करने के लिए कोई पंजीकरण, कोई पासवर्ड, कोई ईमेल पता नहीं देना है।',
      },
      {
        title: 'कोई ट्रैकिंग कुकी नहीं',
        body: 'कोई विज्ञापन या एनालिटिक्स ट्रैकर एक साइट से दूसरी साइट तक आपकी ब्राउज़िंग पर नज़र नहीं रखता।',
      },
      {
        title: 'कोई विज्ञापन नहीं',
        body: 'विज्ञापन एजेंसी के बिना, आपकी कोई प्रोफ़ाइल जुटाने का कोई व्यावसायिक कारण ही नहीं है।',
      },
      {
        title: 'डेटा की कोई पुनर्बिक्री नहीं',
        body: 'हम किसी को कोई डेटा न बेचते हैं, न किराए पर देते हैं। आपके दस्तावेज़ हम तक कभी नहीं पहुँचते, और बाकी जो थोड़ा-सा डेटा हमारे पास है — बिलिंग, पत्राचार — सिर्फ़ उसी काम आता है।',
      },
      {
        title: 'सामग्री का कोई विश्लेषण नहीं',
        body: 'आपके दस्तावेज़ों की सामग्री न पढ़ी जाती है, न इंडेक्स होती है, न किसी चीज़ को सिखाने में इस्तेमाल होती है।',
      },
    ],
    complianceEyebrow: 'अनुपालन',
    complianceTitle: 'बनावट से अनुरूप, अनुबंध से नहीं।',
    euLawTitle: 'GDPR (यूरोपीय संघ)',
    euLawBody:
      'GDPR व्यक्तिगत डेटा के संग्रह और प्रोसेसिंग को नियंत्रित करता है। हमारे टूल से आप जिन दस्तावेज़ों को प्रोसेस करते हैं, उनके लिए VellumPDF कुछ भी इकट्ठा नहीं करता: वे आपके डिवाइस से कभी बाहर नहीं जाते, इसलिए सर्वर की तरफ़ सुरक्षित करने को कुछ नहीं और किसी उल्लंघन में लीक होने को भी कुछ नहीं। जो थोड़ा-सा डेटा हम और जगहों पर प्रोसेस करते हैं — बिलिंग, पत्राचार, होस्टिंग के लॉग — उसका ब्यौरा नीचे है।',
    chLawTitle: 'nLPD (स्विट्ज़रलैंड)',
    chLawBody:
      'संशोधित स्विस डेटा संरक्षण क़ानून भी उतनी ही सख़्ती माँगता है। टूल से प्रोसेस किए गए दस्तावेज़ों के बारे में हमारा जवाब बिना किसी संदेह के है: उनमें से कोई हमारे बुनियादी ढाँचे तक कभी नहीं पहुँचता, चाहे कोई भी टूल इस्तेमाल हो। बाकी के लिए — लाइसेंस की ख़रीद, ईमेल, साइट की होस्टिंग — हम बिल्कुल न्यूनतम प्रोसेस करते हैं, जिसका ब्यौरा अगले खंड में है।',
    adaptedTitle: 'सबसे संवेदनशील दस्तावेज़ों के अनुकूल',
    adaptedBody:
      'यह बनावट कोई तकनीकी ब्यौरा भर नहीं है: यही VellumPDF को वहाँ इस्तेमाल योग्य बनाती है जहाँ कोई सामान्य ऑनलाइन सूट नहीं होना चाहिए।',
    sensitiveDocs: [
      'अनुबंध और क़ानूनी विलेख',
      'वेतन पर्चियाँ और लेखा दस्तावेज़',
      'चिकित्सा फ़ाइलें और नतीजे',
    ],
    processing: {
      eyebrow: 'पारदर्शिता',
      title: 'जो हम फिर भी प्रोसेस करते हैं।',
      intro:
        '“कुछ भी आपके डिवाइस से बाहर नहीं जाता” का वादा टूल से प्रोसेस किए गए दस्तावेज़ों पर लागू होता है। उनके इर्द-गिर्द, तीन स्थितियाँ हमें व्यक्तिगत डेटा रखने पर मजबूर करती हैं — वे ये हैं, बिना किसी घुमाव के।',
      items: [
        {
          title: 'Cabinet लाइसेंस की ख़रीद',
          body: 'भुगतान Stripe Payments Europe, Limited (आयरलैंड) प्रोसेस करता है। हमें Stripe से बिलिंग डेटा मिलता है — फ़र्म का नाम, ईमेल पता, चुकाई गई राशि — जो बिल और सत्यापन पत्र बनाने के लिए ज़रूरी है। हम उसे उतने समय तक रखते हैं जितना स्विस लेखा क़ानून माँगता है।',
        },
        {
          title: 'contact@vellumpdf.ch को भेजे गए ईमेल',
          body: 'अगर आप हमें लिखते हैं, तो हम आपका संदेश और आपका पता आपके अनुरोध को निपटाने और हमारे आदान-प्रदान का फ़ॉलो-अप रखने तक रखते हैं। इसके अलावा उसका कुछ नहीं किया जाता।',
        },
        {
          title: 'होस्टिंग प्रदाता के तकनीकी लॉग',
          body: 'साइट Vercel Inc. (संयुक्त राज्य अमेरिका) द्वारा होस्ट की जाती है। हर होस्टिंग प्रदाता की तरह, Vercel हर विज़िट पर तकनीकी लॉग दर्ज करता है जिनमें आपका IP पता शामिल होता है। ये लॉग साइट की सुरक्षा और संचालन के काम आते हैं; हम इन्हें आपको पहचानने के लिए इस्तेमाल नहीं करते। वही प्रदाता हमें एकत्र किए गए दर्शक आँकड़े देता है (पृष्ठ दृश्य, इस्तेमाल हुआ टूल, देश, डिवाइस का प्रकार), बिना कुकी और बिना स्थायी पहचानकर्ता के, जो किसी को एक साइट से दूसरी साइट तक नहीं ट्रैक करते और आपके दस्तावेज़ों के नाम या सामग्री से कभी संबंधित नहीं होते।',
        },
      ],
      controllerTitle: 'प्रोसेसिंग का ज़िम्मेदार और आपके अधिकार',
      controllerIntro: 'इस डेटा की प्रोसेसिंग का ज़िम्मेदार है:',
      rightsBody:
        'संशोधित LPD के अनुसार — और GDPR के अनुसार जब आप यूरोपीय संघ में हों — आप ऊपर दिए ईमेल पते पर लिखकर अपने से जुड़े डेटा तक पहुँच, उसके सुधार या मिटाए जाने का अनुरोध कर सकते हैं। हम लिखित में जवाब देते हैं।',
    },
    ctaTitle: 'खुद जाँचें, अभी।',
    ctaSubtitle: 'कोई भी टूल खोलें, बगल में नेटवर्क टैब रखें, और ख़ामोशी देखें।',
    ctaButton: 'टूल देखें',
  },
  ar: {
    badge: 'الخصوصية',
    h1Line1: 'مستنداتك لا',
    h1Line2: 'تعنينا.',
    heroSubtitle:
      'VellumPDF مجموعة أدوات PDF لا تكون فيها الخصوصية وعدًا تجاريًا، بل استحالة تقنية أن يكون الأمر على غير ذلك.',
    mechanicsEyebrow: 'الآلية',
    mechanicsTitle: 'كيف يكون ذلك ممكنًا.',
    mechanicsP1:
      'كل أداة في VellumPDF مكتوبة بـ JavaScript وWebAssembly، وهما لغتان يستطيع متصفحك تنفيذهما وحده، دون إرسال أي شيء إلى الخارج. وعندما تفتح أداة، فإن البرنامج هو الذي يسافر إليك، لا العكس أبدًا.',
    mechanicsP2:
      'عمليًا: عندما تفلت ملف PDF، فإن معالج حاسوبك أنت هو الذي يقرؤه ويعدّله ويعيد تركيبه. ولا يتدخل أي خادم لـ VellumPDF في هذه العملية، لسبب بسيط هو أنه لا شأن له بها. أغلق علامة التبويب، فيعود كل شيء كأن شيئًا لم يكن: لم يُحتفظ بشيء، ولم يُرسل شيء.',
    proof: {
      title: 'الدليل في 10 ثوانٍ',
      intro:
        'لا ترغب في تصديقنا على كلامنا؟ تحقق بنفسك، دون أي كفاءة تقنية.',
      step1Pre: 'افتح أدوات المطوّر في متصفحك (المفتاح',
      step1Post: ').',
      step2Pre: 'انقر على علامة التبويب',
      step2Badge: 'الشبكة',
      step2Post: '(أو «Network»).',
      step3: 'عالج ملف PDF بأي أداة من أدوات VellumPDF.',
      step4Pre: 'لاحظ',
      step4Post:
        'أنه لا يخرج أي طلب يحمل ملفك — تبقى القائمة صامتة طوال المعالجة.',
      sourcePre: 'يمكنك أيضًا قراءة الشيفرة بدل أن تصدقنا: محرك المعالجة منشور برخصة MIT، على ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'استثناء أول مُعلَن: نماذج المساعد والتعرّف على النص',
      assistantBody: 'يحتاج مساعد PDF المحلي إلى نموذج لغوي. وعند أول استخدام، وبعد نقرتك على «تنزيل النموذج» فقط، ينزّله متصفحك من huggingface.co، وينزّل محرك تشغيله من raw.githubusercontent.com (نحو 850 م.ب، أو 2.2 غيغابايت للنسخة الأكثر دقة)، ثم يحتفظ به في ذاكرته المؤقتة. ويسير هذا التنزيل في اتجاه واحد: لا يخرج شيء من مستندك. ويعرضه مؤشر الشبكة في سطر منفصل، ويحذف زرٌّ النموذجَ من جهازك.',
      ocrModelesBody: 'يشمل التعرّف على النص (OCR) لغات الموقع، التي يقدّم vellumpdf.ch نماذجها بنفسه. أما للغة أخرى، فعند أول استخدام وبعد الإعلان المعروض قبل البدء، ينزّل متصفحك نموذج تلك اللغة من raw.githubusercontent.com، حيث ينشر محرك Tesseract نماذجه الرسمية (من 0.4 إلى 12 م.ب بحسب اللغة، وغالبًا من 2 إلى 3 م.ب)، ثم يحتفظ به في ذاكرته المؤقتة. ويسير هذا التنزيل أيضًا في اتجاه واحد: لا يخرج شيء من مستندك، ويعرضه مؤشر الشبكة في سطر منفصل. وتفعل تحويلات PDF الأمر نفسه مع خط مستند بالصينية أو اليابانية أو الكورية: من 10 إلى 18 م.ب، تُنزَّل مرة واحدة من مستودع Google Fonts على المضيف نفسه، ويُعلَن عنها قبل النقر. ويؤدي مسح بيانات الموقع في متصفحك إلى حذف هذه النماذج وهذه الخطوط.',
      transfertTitle: 'استثناء ثانٍ: الرسالتان في النقل بين الأجهزة',
      transfertBody: 'في النقل بين الأجهزة، تمر عبر vellumpdf.ch (/api/relais) رسالتان صغيرتان للربط بين الجهازين، مشفّرتان داخل متصفحك: تُحفظان خمس دقائق على الأكثر ثم تُمحيان، ولا يستطيع خادمنا قراءتهما لأن مفتاح فك التشفير يبقى في رمز QR. كما يستعلم كل جهاز من خادم STUN لدى Cloudflare ليعرف عنوانه العام. أما الملفات نفسها فتنتقل مباشرة من جهاز إلى آخر ولا تمر أبدًا عبر خوادمنا.',
      horodatageTitle: 'استثناء ثالث، اختياري: الختم الزمني للتوقيع',
      horodatageBody: 'إذا حدّدت الختم الزمني عند التوقيع بشهادتك، يرسل متصفحك عبر vellumpdf.ch (/api/timestamp) بصمة SHA-256 للتوقيع، أي 32 بايتًا، إلى جهة الختم الزمني لدى DigiCert، التي تعيد رمزًا مؤرَّخًا. ولا يخرج المستند ولا أي صفحة ولا شهادتك ولا كلمة مرورك؛ ولا يحتفظ الوسيط بأي شيء. والخيار غير محدّد افتراضيًا.',
    },
    guaranteesEyebrow: 'الضمانات',
    guaranteesTitle: 'ما لا نفعله.',
    absences: [
      {
        title: 'لا رفع للملفات',
        body: 'لا تمر ملفاتك أبدًا عبر خادم، حتى خادمنا. لا يوجد حرفيًا أي مسار شبكي لها.',
      },
      {
        title: 'لا حساب',
        body: 'لا تسجيل، ولا كلمة مرور، ولا عنوان بريد إلكتروني يجب تقديمه لاستخدام أداة.',
      },
      {
        title: 'لا ملفات تعريف ارتباط للتتبع',
        body: 'لا يراقب أي متتبع إعلاني أو تحليلي تصفحك من موقع إلى آخر.',
      },
      {
        title: 'لا إعلانات',
        body: 'من دون جهة إعلانية، لا يوجد أي مبرر تجاري لجمع أي ملف تعريفي عنك.',
      },
      {
        title: 'لا بيع للبيانات',
        body: 'لا نبيع ولا نؤجّر أي بيانات، لأي أحد. فمستنداتك لا تصلنا أبدًا، والبيانات القليلة التي نحتفظ بها في سياق آخر — الفوترة والمراسلات — لا تُستخدم إلا لذلك.',
      },
      {
        title: 'لا تحليل للمحتوى',
        body: 'لا يُقرأ محتوى مستنداتك، ولا يُفهرس، ولا يُستخدم لتدريب أي شيء.',
      },
    ],
    complianceEyebrow: 'الامتثال',
    complianceTitle: 'ممتثل بالبناء، لا بالعقد.',
    euLawTitle: 'اللائحة العامة لحماية البيانات (GDPR) — الاتحاد الأوروبي',
    euLawBody:
      'تنظّم اللائحة العامة لحماية البيانات جمع البيانات الشخصية ومعالجتها. وفي المستندات التي تعالجها بأدواتنا، لا يجمع VellumPDF شيئًا: فهي لا تغادر جهازك أبدًا، فلا شيء يلزم تأمينه على جانب الخادم، ولا شيء قد يتسرب عند وقوع اختراق. أما البيانات القليلة التي نعالجها في سياق آخر — الفوترة والمراسلات وسجلات الاستضافة — فيرد وصفها أدناه.',
    chLawTitle: 'قانون حماية البيانات السويسري الجديد (nLPD) — سويسرا',
    chLawBody:
      'يفرض القانون السويسري المنقَّح لحماية البيانات متطلبات الصرامة نفسها. وفيما يخص المستندات التي تعالجها الأدوات، فجوابنا لا لبس فيه: لا يصل أي منها أبدًا إلى بنيتنا التحتية، أيًّا كانت الأداة المستخدمة. أما فيما عدا ذلك — شراء ترخيص، والرسائل الإلكترونية، واستضافة الموقع — فنعالج الحد الأدنى الضروري، المفصّل في القسم التالي.',
    adaptedTitle: 'مناسب لأكثر المستندات حساسية',
    adaptedBody:
      'هذه البنية ليست تفصيلًا تقنيًا: بل هي ما يجعل VellumPDF صالحًا للاستخدام حيث لا ينبغي لحزمة تقليدية عبر الإنترنت أن تُستخدم.',
    sensitiveDocs: [
      'العقود والمستندات القانونية',
      'كشوف الرواتب والمستندات المحاسبية',
      'الملفات والنتائج الطبية',
    ],
    processing: {
      eyebrow: 'الشفافية',
      title: 'ما نعالجه رغم ذلك.',
      intro:
        'ينطبق وعد «لا شيء يغادر جهازك» على المستندات التي تعالجها الأدوات. وحولها، توجد ثلاث حالات تجعلنا نحتفظ ببيانات شخصية — وهذه هي، بلا مواربة.',
      items: [
        {
          title: 'شراء ترخيص Cabinet',
          body: 'تُعالَج عملية الدفع بواسطة Stripe Payments Europe, Limited (أيرلندا). ونتلقى من Stripe بيانات الفوترة — اسم المكتب وعنوان البريد الإلكتروني والمبلغ المسدَّد — اللازمة لإصدار الفاتورة والشهادة. ونحتفظ بها للمدة التي يقتضيها قانون المحاسبة السويسري.',
        },
        {
          title: 'رسائل البريد الإلكتروني المرسلة إلى contact@vellumpdf.ch',
          body: 'إذا راسلتنا، فإننا نحتفظ برسالتك وعنوانك للمدة اللازمة لمعالجة طلبك ومتابعة مراسلاتنا. ولا يُفعل بها شيء آخر.',
        },
        {
          title: 'سجلات الاستضافة التقنية',
          body: 'يُستضاف الموقع لدى Vercel Inc. (الولايات المتحدة). وكأي مضيف، تسجّل Vercel عند كل زيارة سجلات تقنية تتضمن عنوان IP الخاص بك. وتخدم هذه السجلات أمن الموقع وتشغيله؛ ولا نستخدمها لتحديد هويتك. ويزوّدنا المضيف نفسه بقياس مجمَّع للجمهور (مشاهدات الصفحات، والأداة المستخدمة، والبلد، ونوع الجهاز)، دون ملف تعريف ارتباط ولا معرّف دائم، لا يتتبع أحدًا من موقع إلى آخر، ولا يتعلق أبدًا باسم مستنداتك ولا بمحتواها.',
        },
      ],
      controllerTitle: 'المسؤول عن المعالجة وحقوقك',
      controllerIntro: 'المسؤول عن معالجة هذه البيانات هو:',
      rightsBody:
        'وفقًا لقانون حماية البيانات السويسري المنقَّح — واللائحة العامة لحماية البيانات حين تكون في الاتحاد الأوروبي — يمكنك طلب الاطلاع على البيانات المتعلقة بك أو تصحيحها أو محوها، بالكتابة إلى عنوان البريد الإلكتروني أعلاه. ونرد كتابةً.',
    },
    ctaTitle: 'تحقق بنفسك، الآن.',
    ctaSubtitle: 'افتح أي أداة، وعلامة تبويب الشبكة بجانبها، وشاهد الصمت.',
    ctaButton: 'استكشف الأدوات',
  },
  th: {
    badge: 'ความเป็นส่วนตัว',
    h1Line1: 'เอกสารของคุณ',
    h1Line2: 'ไม่ใช่เรื่องของเรา',
    heroSubtitle:
      'VellumPDF คือชุดเครื่องมือ PDF ที่ความเป็นส่วนตัวไม่ใช่คำสัญญาทางการค้า แต่เป็นความเป็นไปไม่ได้ทางเทคนิคที่จะทำเป็นอย่างอื่น',
    mechanicsEyebrow: 'กลไก',
    mechanicsTitle: 'ทำได้อย่างไร',
    mechanicsP1:
      'ทุกเครื่องมือของ VellumPDF เขียนด้วย JavaScript และ WebAssembly ซึ่งเป็นสองภาษาที่เบราว์เซอร์ของคุณรันได้เอง โดยไม่ส่งอะไรออกไปภายนอก เมื่อคุณเปิดเครื่องมือ โปรแกรมคือสิ่งที่เดินทางมาหาคุณ ไม่เคยเป็นในทางกลับกัน',
    mechanicsP2:
      'ในทางปฏิบัติ เมื่อคุณวาง PDF โปรเซสเซอร์ของคอมพิวเตอร์ของคุณเองเป็นผู้อ่าน แก้ไข และประกอบเอกสารขึ้นใหม่ ไม่มีเซิร์ฟเวอร์ของ VellumPDF เข้ามาเกี่ยวข้องกับการดำเนินการนี้ ด้วยเหตุผลง่าย ๆ ว่าไม่มีอะไรให้ทำ ปิดแท็บของคุณ ทุกอย่างก็กลับเป็นเหมือนไม่มีอะไรเกิดขึ้น ไม่มีสิ่งใดถูกเก็บ ไม่มีสิ่งใดถูกส่ง',
    proof: {
      title: 'พิสูจน์ได้ใน 10 วินาที',
      intro:
        'ไม่อยากเชื่อเราง่าย ๆ ใช่ไหม ตรวจสอบด้วยตัวคุณเองได้ ไม่ต้องมีทักษะทางเทคนิค',
      step1Pre: 'เปิดเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์ของคุณ (กดปุ่ม',
      step1Post: ')',
      step2Pre: 'คลิกที่แท็บ',
      step2Badge: 'Network',
      step2Post: '(ในบางเบราว์เซอร์แสดงเป็น “เครือข่าย”)',
      step3: 'ประมวลผล PDF ด้วยเครื่องมือใดก็ได้ของ VellumPDF',
      step4Pre: 'สังเกตว่า',
      step4Post:
        'ไม่มีคำขอใดออกไปพร้อมกับไฟล์ของคุณ รายการยังคงว่างเปล่าตลอดการประมวลผล',
      sourcePre: 'คุณยังอ่านโค้ดได้เองแทนที่จะเชื่อเรา เอนจินประมวลผลเผยแพร่ภายใต้ใบอนุญาต MIT ที่ ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '',
      assistantTitle: 'ข้อยกเว้นประการแรกที่แจ้งไว้: โมเดลของผู้ช่วยและของการรู้จำข้อความ',
      assistantBody: 'ผู้ช่วย PDF ในเครื่องต้องใช้โมเดลภาษา เมื่อใช้ครั้งแรก และหลังจากคุณคลิก “ดาวน์โหลดโมเดล” เท่านั้น เบราว์เซอร์ของคุณจะดาวน์โหลดโมเดลจาก huggingface.co และเอนจินสำหรับรันจาก raw.githubusercontent.com (ประมาณ 850 MB หรือ 2.2 GB สำหรับเวอร์ชันที่แม่นยำกว่า) แล้วเก็บไว้ในแคช การดาวน์โหลดนี้ไปทางเดียว ไม่มีส่วนใดของเอกสารถูกส่งออกไป ตัววัดเครือข่ายแสดงเป็นบรรทัดแยกต่างหาก และมีปุ่มลบโมเดลออกจากอุปกรณ์ของคุณ',
      ocrModelesBody: 'การรู้จำข้อความ (OCR) รองรับภาษาของเว็บไซต์ ซึ่ง vellumpdf.ch ให้บริการโมเดลเอง สำหรับภาษาอื่น เมื่อใช้ครั้งแรกและหลังจากประกาศที่แสดงก่อนเริ่มทำงาน เบราว์เซอร์ของคุณจะดาวน์โหลดโมเดลของภาษานั้นจาก raw.githubusercontent.com ซึ่งเอนจิน Tesseract เผยแพร่โมเดลอย่างเป็นทางการ (ตั้งแต่ 0.4 ถึง 12 MB ตามภาษา โดยส่วนใหญ่ 2 ถึง 3 MB) แล้วเก็บไว้ในแคช การดาวน์โหลดนี้ก็ไปทางเดียวเช่นกัน ไม่มีส่วนใดของเอกสารถูกส่งออกไป และตัววัดเครือข่ายแสดงเป็นบรรทัดแยกต่างหาก การแปลงเป็น PDF ก็ทำเช่นเดียวกันสำหรับแบบอักษรของเอกสารภาษาจีน ญี่ปุ่น หรือเกาหลี ขนาด 10 ถึง 18 MB ดาวน์โหลดหนึ่งครั้งจากคลัง Google Fonts บนโฮสต์เดียวกัน และประกาศก่อนการคลิก การล้างข้อมูลของเว็บไซต์ในเบราว์เซอร์ของคุณจะลบโมเดลและแบบอักษรเหล่านี้',
      transfertTitle: 'ข้อยกเว้นประการที่สอง: ข้อความสองข้อความของการถ่ายโอนระหว่างอุปกรณ์',
      transfertBody: 'สำหรับการถ่ายโอนระหว่างอุปกรณ์ ข้อความเชื่อมต่อขนาดเล็กสองข้อความ ซึ่งเข้ารหัสในเบราว์เซอร์ของคุณ ผ่าน vellumpdf.ch (/api/relais) เก็บไว้ไม่เกินห้านาทีแล้วลบทิ้ง และเซิร์ฟเวอร์ของเราอ่านไม่ได้ เพราะกุญแจถอดรหัสอยู่ในคิวอาร์โค้ด แต่ละอุปกรณ์ยังสอบถามเซิร์ฟเวอร์ STUN ของ Cloudflare เพื่อทราบที่อยู่สาธารณะของตน ตัวไฟล์ไปจากอุปกรณ์หนึ่งสู่อีกอุปกรณ์หนึ่งโดยตรง และไม่เคยผ่านเซิร์ฟเวอร์ของเรา',
      horodatageTitle: 'ข้อยกเว้นประการที่สามซึ่งเป็นตัวเลือก: การประทับเวลาของลายมือชื่อ',
      horodatageBody: 'หากคุณเลือกการประทับเวลาเมื่อลงนามด้วยใบรับรองของคุณ เบราว์เซอร์ของคุณจะส่งค่าแฮช SHA-256 ของลายมือชื่อ ขนาด 32 ไบต์ ผ่าน vellumpdf.ch (/api/timestamp) ไปยังหน่วยงานประทับเวลาของ DigiCert ซึ่งส่งโทเค็นที่ระบุวันที่กลับมา ไม่มีตัวเอกสาร หน้าใด ใบรับรอง หรือรหัสผ่านของคุณถูกส่งออกไป ตัวส่งต่อไม่เก็บสิ่งใด ตัวเลือกนี้ปิดไว้เป็นค่าเริ่มต้น',
    },
    guaranteesEyebrow: 'คำรับประกัน',
    guaranteesTitle: 'สิ่งที่เราไม่ทำ',
    absences: [
      {
        title: 'ไม่มีการอัปโหลด',
        body: 'ไฟล์ของคุณไม่เคยผ่านเซิร์ฟเวอร์ใด แม้แต่ของเราเอง ไม่มีเส้นทางเครือข่ายสำหรับไฟล์เหล่านั้นอยู่จริง ๆ',
      },
      {
        title: 'ไม่มีบัญชี',
        body: 'ไม่ต้องสมัคร ไม่ต้องมีรหัสผ่าน ไม่ต้องให้ที่อยู่อีเมลเพื่อใช้เครื่องมือ',
      },
      {
        title: 'ไม่มีคุกกี้ติดตามพฤติกรรม',
        body: 'ไม่มีตัวติดตามเพื่อการโฆษณาหรือการวิเคราะห์คอยสอดส่องการท่องเว็บของคุณจากเว็บไซต์หนึ่งไปอีกเว็บไซต์หนึ่ง',
      },
      {
        title: 'ไม่มีโฆษณา',
        body: 'เมื่อไม่มีตัวแทนโฆษณา ก็ไม่มีเหตุผลทางการค้าใดที่จะเก็บโปรไฟล์ใด ๆ ของคุณ',
      },
      {
        title: 'ไม่ขายข้อมูล',
        body: 'เราไม่ขายหรือให้เช่าข้อมูลใด ๆ แก่ใครทั้งสิ้น เอกสารของคุณไม่เคยมาถึงเรา และข้อมูลไม่กี่อย่างที่เราเก็บไว้ในส่วนอื่น เช่น การออกใบแจ้งหนี้และการติดต่อ ใช้เพื่อเรื่องนั้นเท่านั้น',
      },
      {
        title: 'ไม่วิเคราะห์เนื้อหา',
        body: 'เนื้อหาของเอกสารของคุณไม่ถูกอ่าน ไม่ถูกทำดัชนี และไม่ถูกใช้ฝึกสิ่งใดทั้งสิ้น',
      },
    ],
    complianceEyebrow: 'การปฏิบัติตามกฎหมาย',
    complianceTitle: 'สอดคล้องโดยการออกแบบ ไม่ใช่โดยสัญญา',
    euLawTitle: 'GDPR (สหภาพยุโรป)',
    euLawBody:
      'GDPR กำกับการเก็บรวบรวมและการประมวลผลข้อมูลส่วนบุคคล สำหรับเอกสารที่คุณประมวลผลด้วยเครื่องมือของเรา VellumPDF ไม่เก็บรวบรวมสิ่งใด เอกสารไม่เคยออกจากอุปกรณ์ของคุณ จึงไม่มีสิ่งใดต้องรักษาความปลอดภัยฝั่งเซิร์ฟเวอร์ และไม่มีสิ่งใดรั่วไหลได้เมื่อเกิดการละเมิด ข้อมูลไม่กี่อย่างที่เราประมวลผลในส่วนอื่น เช่น การออกใบแจ้งหนี้ การติดต่อ และบันทึกของโฮสติ้ง อธิบายไว้ด้านล่าง',
    chLawTitle: 'nLPD (สวิตเซอร์แลนด์)',
    chLawBody:
      'กฎหมายคุ้มครองข้อมูลของสวิตเซอร์แลนด์ฉบับแก้ไข (nLPD) กำหนดข้อกำหนดที่เข้มงวดเช่นเดียวกัน สำหรับเอกสารที่ประมวลผลด้วยเครื่องมือ คำตอบของเราชัดเจนไม่กำกวม ไม่มีเอกสารใดเลยที่ไปถึงโครงสร้างพื้นฐานของเรา ไม่ว่าจะใช้เครื่องมือใด สำหรับส่วนที่เหลือ เช่น การซื้อใบอนุญาต อีเมล และการโฮสต์เว็บไซต์ เราประมวลผลเท่าที่จำเป็นขั้นต่ำสุด ซึ่งอธิบายรายละเอียดในหัวข้อถัดไป',
    adaptedTitle: 'เหมาะกับเอกสารที่ละเอียดอ่อนที่สุด',
    adaptedBody:
      'สถาปัตยกรรมนี้ไม่ใช่รายละเอียดทางเทคนิค แต่คือสิ่งที่ทำให้ VellumPDF ใช้ได้ในที่ที่ชุดเครื่องมือออนไลน์แบบทั่วไปไม่ควรถูกใช้',
    sensitiveDocs: [
      'สัญญาและเอกสารทางกฎหมาย',
      'สลิปเงินเดือนและเอกสารบัญชี',
      'แฟ้มและผลตรวจทางการแพทย์',
    ],
    processing: {
      eyebrow: 'ความโปร่งใส',
      title: 'สิ่งที่เราประมวลผลอยู่ดี',
      intro:
        'คำสัญญาที่ว่า “ไม่มีสิ่งใดออกจากอุปกรณ์ของคุณ” ใช้กับเอกสารที่ประมวลผลด้วยเครื่องมือ นอกเหนือจากนั้น มีสามสถานการณ์ที่ทำให้เราเก็บข้อมูลส่วนบุคคล ขอบอกตรง ๆ ดังนี้',
      items: [
        {
          title: 'การซื้อใบอนุญาต Cabinet',
          body: 'การชำระเงินดำเนินการโดย Stripe Payments Europe, Limited (ไอร์แลนด์) เราได้รับข้อมูลการเรียกเก็บเงินจาก Stripe ได้แก่ ชื่อสำนักงาน ที่อยู่อีเมล จำนวนเงินที่ชำระ ซึ่งจำเป็นต่อการออกใบแจ้งหนี้และใบรับรอง เราเก็บข้อมูลเหล่านี้ตามระยะเวลาที่กฎหมายบัญชีของสวิตเซอร์แลนด์กำหนด',
        },
        {
          title: 'อีเมลที่ส่งถึง contact@vellumpdf.ch',
          body: 'หากคุณเขียนถึงเรา เราจะเก็บข้อความและที่อยู่อีเมลของคุณไว้ตราบเท่าที่ต้องดำเนินการตามคำขอและติดตามการติดต่อของเรา ไม่มีการนำไปใช้อย่างอื่น',
        },
        {
          title: 'บันทึกทางเทคนิคของผู้ให้บริการโฮสติ้ง',
          body: 'เว็บไซต์โฮสต์โดย Vercel Inc. (สหรัฐอเมริกา) เช่นเดียวกับผู้ให้บริการโฮสติ้งทุกราย Vercel บันทึกข้อมูลทางเทคนิคทุกครั้งที่มีผู้เข้าชม ซึ่งรวมที่อยู่ IP ของคุณ บันทึกเหล่านี้ใช้เพื่อความปลอดภัยและการทำงานของเว็บไซต์ เราไม่ใช้บันทึกเหล่านี้เพื่อระบุตัวคุณ ผู้ให้บริการรายเดียวกันให้การวัดจำนวนผู้เข้าชมแบบรวม (จำนวนการดูหน้า เครื่องมือที่ใช้ ประเทศ ประเภทอุปกรณ์) โดยไม่มีคุกกี้หรือตัวระบุถาวร ไม่ติดตามใครจากเว็บไซต์หนึ่งไปอีกเว็บไซต์หนึ่ง และไม่เกี่ยวกับชื่อหรือเนื้อหาของเอกสารของคุณเลย',
        },
      ],
      controllerTitle: 'ผู้รับผิดชอบการประมวลผลและสิทธิ์ของคุณ',
      controllerIntro: 'ผู้รับผิดชอบการประมวลผลข้อมูลเหล่านี้คือ',
      rightsBody:
        'ตามกฎหมาย nLPD ฉบับแก้ไข และตาม GDPR เมื่อคุณอยู่ในสหภาพยุโรป คุณขอเข้าถึงข้อมูลที่เกี่ยวกับคุณ ขอแก้ไข หรือขอลบข้อมูลนั้นได้ โดยเขียนมาที่ที่อยู่อีเมลข้างต้น เราตอบเป็นลายลักษณ์อักษร',
    },
    ctaTitle: 'ตรวจสอบด้วยตัวคุณเองได้เลยตอนนี้',
    ctaSubtitle: 'เปิดเครื่องมือใดก็ได้ โดยเปิดแท็บ Network ไว้ข้าง ๆ แล้วดูความเงียบ',
    ctaButton: 'ดูเครื่องมือทั้งหมด',
  },
  ja: {
    badge: 'プライバシー',
    h1Line1: 'あなたのドキュメントは、',
    h1Line2: '当社の関知するところではありません。',
    heroSubtitle:
      'VellumPDFは、プライバシーを営業上の約束ではなく、他の方法では実現できないという技術上の事実として備えた、PDFツール群です。',
    mechanicsEyebrow: '仕組み',
    mechanicsTitle: 'どうして可能なのか。',
    mechanicsP1:
      'VellumPDFの各ツールは、JavaScriptとWebAssemblyで書かれています。この2つは、ブラウザーが、外に何も送らずに自分で実行できる言語です。ツールを開くとき、移動するのはプログラムの方で、あなたのデータではありません。',
    mechanicsP2:
      '具体的には、PDFをドロップすると、お使いのパソコンのプロセッサー自身が、それを読み取り、変更し、組み直します。この処理に、VellumPDFのサーバーは関わりません。そこで行うことが、何もないからです。タブを閉じれば、何事もなかったかのように元に戻ります。何も保存されず、何も送信されていません。',
    proof: {
      title: '10秒でわかる証拠',
      intro:
        '当社の言葉を信じたくないですか？ ご自身で確かめてください。技術的な知識は要りません。',
      step1Pre: 'お使いのブラウザーの開発者ツールを開きます（キー：',
      step1Post: '）。',
      step2Pre: '次のタブをクリックします：',
      step2Badge: 'ネットワーク',
      step2Post: '（英語表示では「Network」）。',
      step3: 'VellumPDFの任意のツールで、PDFを処理します。',
      step4Pre: '確認します：',
      step4Post:
        'ファイルを含むリクエストが、1つも送信されていません。処理のあいだ、一覧はずっと静かなままです。',
      sourcePre: 'コードを読んでご自身で確かめることもできます。処理エンジンはMITライセンスで、次のページに公開されています：',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '。',
      assistantTitle: '最初の例外（明示）：アシスタントと文字認識のモデル',
      assistantBody: 'ローカルPDFアシスタントには、言語モデルが必要です。初回の使用時、そして「モデルをダウンロード」をクリックしたあとに限り、ブラウザーは、モデルをhuggingface.coから、その実行エンジンをraw.githubusercontent.comからダウンロードし（約850 MB、高精度の版では2.2 GB）、キャッシュに保存します。このダウンロードは一方向です。ドキュメントのデータは何も外に出ません。ネットワークのインジケーターには、別の行として表示され、ボタン1つで、お使いのデバイスからモデルを削除できます。',
      ocrModelesBody: 'テキスト認識（OCR）には、サイトの言語が含まれ、そのモデルはvellumpdf.ch自身が提供します。それ以外の言語では、初回の使用時、開始前に表示される通知のあとに、ブラウザーが、その言語のモデルを、Tesseractエンジンが公式モデルを公開しているraw.githubusercontent.comからダウンロードし（言語により0.4〜12 MB、ほとんどは2〜3 MB）、キャッシュに保存します。このダウンロードも一方向です。ドキュメントのデータは何も外に出ず、ネットワークのインジケーターには、別の行として表示されます。PDFへの変換でも、中国語、日本語、韓国語のドキュメントのフォントについて、同じことを行います。10〜18 MBを、同じサーバー上のGoogle Fontsのリポジトリから1回だけダウンロードし、クリックの前にお知らせします。お使いのブラウザーでサイトのデータを消去すると、これらのモデルとフォントも削除されます。',
      transfertTitle: '2つ目の例外：デバイス間転送の2通のメッセージ',
      transfertBody: 'デバイス間の転送では、ブラウザー内で暗号化された、ペアリング用の2通の小さなメッセージが、vellumpdf.ch（/api/relais）を通ります。保管されるのは最長5分間で、その後は削除されます。復号の鍵はQRコードの中にあるため、当社のサーバーでは読み取れません。また、各デバイスは、自分の公開アドレスを知るために、CloudflareのSTUNサーバーに問い合わせます。ファイルそのものは、デバイスからデバイスへ直接移動し、当社のサーバーを通ることはありません。',
      horodatageTitle: '3つ目の例外（任意）：署名のタイムスタンプ',
      horodatageBody: 'ご自身の証明書で署名する際にタイムスタンプにチェックを入れると、お使いのブラウザーは、vellumpdf.ch（/api/timestamp）経由で、署名のSHA-256フィンガープリント（つまり32バイト）を、DigiCertのタイムスタンプ局に送り、日付入りのトークンを受け取ります。ドキュメントも、ページも、証明書も、パスワードも、外に出ません。中継は、何も保存しません。このオプションは、既定ではチェックが外れています。',
    },
    guaranteesEyebrow: '保証',
    guaranteesTitle: '当社がしないこと。',
    absences: [
      {
        title: 'ファイルを一切送信しません',
        body: 'ファイルは、サーバーを一切通りません。当社のサーバーも同じです。ファイルへのネットワーク上の道が、文字どおり存在しません。',
      },
      {
        title: 'アカウントはありません',
        body: 'ツールを使うために、登録も、パスワードも、メールアドレスの入力も不要です。',
      },
      {
        title: '追跡Cookieはありません',
        body: '広告用や分析用のトラッカーが、サイトからサイトへ、あなたの閲覧を追いかけることはありません。',
      },
      {
        title: '広告はありません',
        body: '広告ネットワークがなければ、あなたについてのわずかなプロファイルでも集める、営業上の理由はありません。',
      },
      {
        title: 'データの転売はありません',
        body: 'どのデータも、誰にも、売ることも貸すこともありません。ドキュメントは当社に届きませんし、ほかに当社が保管する少量のデータ（請求、やり取り）は、そのためだけに使います。',
      },
      {
        title: '内容の分析はありません',
        body: 'ドキュメントの内容は、読まれることも、インデックス化されることも、何かの学習に使われることもありません。',
      },
    ],
    complianceEyebrow: '法令への適合',
    complianceTitle: '契約ではなく、構造によって適合。',
    euLawTitle: 'GDPR（EU一般データ保護規則）',
    euLawBody:
      'GDPRは、個人データの収集と処理を規律しています。当社のツールで処理されるドキュメントについて、VellumPDFは何も収集しません。ドキュメントはデバイスの外に出ないため、サーバー上で守るべきものも、データ侵害の際に漏れうるものもありません。ほかに当社が処理する少量のデータ（請求、やり取り、ホスティングのログ）については、以下に記載しています。',
    chLawTitle: 'スイス連邦データ保護法（nLPD）',
    chLawBody:
      '改正されたスイスのデータ保護法も、同じ水準の厳格さを求めています。ツールで処理されるドキュメントについての当社の答えは、明確です。どのツールを使っても、そのドキュメントが、当社のインフラに届くことはありません。それ以外（ライセンスの購入、メール、サイトのホスティング）については、必要最小限だけを処理し、次の節で詳しく説明しています。',
    adaptedTitle: '最も機密性の高いドキュメントにも対応',
    adaptedBody:
      'この構造は、技術上の細部ではありません。従来型のオンラインサービスを使うべきでない場面で、VellumPDFを使えるようにするものです。',
    sensitiveDocs: [
      '契約書と法律文書',
      '給与明細と会計書類',
      'カルテと検査結果',
    ],
    processing: {
      eyebrow: '透明性',
      title: 'それでも、当社が処理するもの。',
      intro:
        '「何もデバイスの外に出ない」という約束は、ツールで処理されるドキュメントについてのものです。その周辺で、個人データを保管することになる状況が3つあります。包み隠さず、ここに記します。',
      items: [
        {
          title: 'Cabinetライセンスの購入',
          body: 'お支払いは、Stripe Payments Europe, Limited（アイルランド）が処理します。請求書と宣言書の発行に必要な請求情報（事務所名、メールアドレス、支払額）を、Stripeから受け取ります。それらは、スイスの会計法が求める期間、保管します。',
        },
        {
          title: 'contact@vellumpdf.chに送られたメール',
          body: 'メールをいただいた場合、ご依頼に対応し、やり取りを続けるために必要な間、メッセージとアドレスを保管します。それ以外のことには使いません。',
        },
        {
          title: 'ホスティング事業者の技術ログ',
          body: 'サイトは、Vercel Inc.（アメリカ合衆国）でホスティングされています。ホスティング事業者の例にもれず、Vercelは、訪問のたびに、IPアドレスを含む技術ログを記録します。これらのログは、サイトの安全性と動作のためのもので、あなたを特定するためには使いません。同じ事業者が、集計された閲覧統計（閲覧ページ、使われたツール、国、デバイスの種類）を提供しています。Cookieも永続的な識別子も使わず、サイトをまたいで誰かを追跡することはなく、ドキュメントの名前や内容に関わることも決してありません。',
        },
      ],
      controllerTitle: '処理の責任者と、あなたの権利',
      controllerIntro: 'これらのデータの処理責任者は、次のとおりです。',
      rightsBody:
        '改正されたスイスのデータ保護法（nLPD）に基づき、あなたがEUにいる場合はGDPRに基づき、上記のメールアドレスに書面で連絡することで、ご自身に関するデータの開示、訂正、削除を求めることができます。書面でお答えします。',
    },
    ctaTitle: 'ご自身で、今すぐ確かめてください。',
    ctaSubtitle: 'ツールを開き、横にネットワークのタブを置いて、静けさを見届けてください。',
    ctaButton: 'ツールを見る',
  },
  uk: {
    badge: 'Конфіденційність',
    h1Line1: 'Ваші документи нас',
    h1Line2: 'не стосуються.',
    heroSubtitle:
      'VellumPDF — це набір PDF-інструментів, у якому конфіденційність не комерційна обіцянка, а технічна неможливість діяти інакше.',
    mechanicsEyebrow: 'Механізм',
    mechanicsTitle: 'Як це можливо.',
    mechanicsP1:
      'Кожен інструмент VellumPDF написано на JavaScript і WebAssembly: це дві мови, які Ваш браузер уміє виконувати самостійно, нічого не надсилаючи назовні. Коли Ви відкриваєте інструмент, до Вас подорожує програма, а ніколи не навпаки.',
    mechanicsP2:
      'На практиці: коли Ви перетягуєте PDF, його читає, змінює й перескладає процесор Вашого власного компʼютера. Жоден сервер VellumPDF не бере участі в цій операції з тієї простої причини, що йому там нічого робити. Закрийте вкладку, і все стає так, ніби нічого не було: нічого не збережено, нічого не передано.',
    proof: {
      title: 'Доказ за 10 секунд',
      intro:
        'Не хочете вірити нам на слово? Перевірте самі, жодних технічних навичок не потрібно.',
      step1Pre: 'Відкрийте інструменти розробника у Вашому браузері (клавіша',
      step1Post: ').',
      step2Pre: 'Натисніть на вкладку',
      step2Badge: 'Мережа',
      step2Post: '(або «Network»).',
      step3: 'Обробіть PDF будь-яким інструментом VellumPDF.',
      step4Pre: 'Переконайтеся,',
      step4Post:
        'що жоден запит із Вашим файлом не виходить: список залишається німим протягом усієї обробки.',
      sourcePre: 'Ви також можете прочитати код, замість того щоб вірити нам на слово: рушій обробки опубліковано під ліцензією MIT, на ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Перший виняток, про який ми заявляємо: моделі асистента та розпізнавання тексту',
      assistantBody: 'Локальному асистентові PDF потрібна мовна модель. Під час першого використання, і лише після того, як Ви натиснете «Завантажити модель», Ваш браузер завантажує її з huggingface.co, а її рушій виконання з raw.githubusercontent.com (близько 850 МБ, або 2,2 ГБ для точнішої версії), а потім зберігає в кеші. Це завантаження відбувається лише в один бік: з Вашого документа не виходить нічого. Індикатор мережі показує його окремим рядком, а кнопка видаляє модель із Вашого пристрою.',
      ocrModelesBody: 'Розпізнавання тексту (OCR) містить мови сайту, моделі яких надає сам vellumpdf.ch. Для іншої мови під час першого використання та після повідомлення, що зʼявляється перед початком, Ваш браузер завантажує модель цієї мови з raw.githubusercontent.com, де рушій Tesseract публікує свої офіційні моделі (від 0,4 до 12 МБ залежно від мови, від 2 до 3 МБ у більшості випадків), а потім зберігає її в кеші. Це завантаження також відбувається лише в один бік: з Вашого документа не виходить нічого, а індикатор мережі показує його окремим рядком. Конвертації в PDF роблять те саме зі шрифтом для документа китайською, японською чи корейською: від 10 до 18 МБ, які завантажуються один раз із репозиторію Google Fonts на тому самому сервері та про які повідомляють до натискання. Видалення даних сайту у Вашому браузері прибирає ці моделі та шрифти.',
      transfertTitle: 'Другий виняток: два повідомлення передавання між пристроями',
      transfertBody: 'Для передавання між пристроями два невеликі повідомлення зіставлення, зашифровані у Вашому браузері, проходять через vellumpdf.ch (/api/relais): вони зберігаються щонайбільше пʼять хвилин, потім стираються, і наш сервер не може їх прочитати, оскільки ключ розшифрування міститься в QR-коді. Кожен пристрій також звертається до сервера STUN від Cloudflare, щоб дізнатися свою публічну адресу. Самі файли передаються безпосередньо з одного пристрою на інший і ніколи не проходять через наші сервери.',
      horodatageTitle: 'Третій виняток, необовʼязковий: позначка часу підпису',
      horodatageBody: 'Якщо Ви позначите позначку часу під час підписання своїм сертифікатом, Ваш браузер надсилає через vellumpdf.ch (/api/timestamp) відбиток SHA-256 підпису, тобто 32 байти, до органу позначок часу DigiCert, який повертає токен із датою. Не виходить ні документ, ні сторінка, ні Ваш сертифікат, ні Ваш пароль; ретранслятор нічого не зберігає. Цю опцію за замовчуванням не позначено.',
    },
    guaranteesEyebrow: 'Гарантії',
    guaranteesTitle: 'Чого ми не робимо.',
    absences: [
      {
        title: 'Жодного надсилання файлів',
        body: 'Ваші файли ніколи не проходять через сервер, навіть наш. Для них буквально не існує жодного мережевого шляху.',
      },
      {
        title: 'Жодного облікового запису',
        body: 'Жодної реєстрації, жодного пароля, жодної адреси електронної пошти, яку потрібно вказати, щоб скористатися інструментом.',
      },
      {
        title: 'Жодного cookie для відстеження',
        body: 'Жоден рекламний чи аналітичний трекер не стежить за Вашим переходом із сайту на сайт.',
      },
      {
        title: 'Жодної реклами',
        body: 'Без рекламної мережі немає жодної комерційної причини збирати бодай найменший профіль про Вас.',
      },
      {
        title: 'Жодного перепродажу даних',
        body: 'Ми не продаємо й не здаємо в оренду жодних даних нікому. Ваші документи до нас ніколи не потрапляють, а ті небагато даних, які ми зберігаємо в іншому випадку (виставлення рахунків, листування), слугують лише для цього.',
      },
      {
        title: 'Жодного аналізу вмісту',
        body: 'Вміст Ваших документів не читається, не індексується й не використовується для навчання чого б то не було.',
      },
    ],
    complianceEyebrow: 'Відповідність',
    complianceTitle: 'Відповідність за конструкцією, а не за договором.',
    euLawTitle: 'GDPR (Європейський Союз)',
    euLawBody:
      'Загальний регламент із захисту даних (GDPR) регулює збирання та обробку персональних даних. Щодо документів, які Ви обробляєте нашими інструментами, VellumPDF нічого не збирає: вони ніколи не залишають Вашого пристрою, тож на сервері немає чого захищати й немає чого, що могло б витекти в разі порушення безпеки даних. Ті небагато даних, які ми обробляємо в іншому випадку (виставлення рахунків, листування, журнали хостингу), описано нижче.',
    chLawTitle: 'nLPD (Швейцарія)',
    chLawBody:
      'Переглянутий швейцарський закон про захист даних (nLPD) висуває такі самі вимоги до ретельності. Щодо документів, оброблених інструментами, наша відповідь однозначна: жоден із них ніколи не потрапляє до нашої інфраструктури, незалежно від використаного інструмента. Для решти (придбання ліцензії, електронні листи, хостинг сайту) ми обробляємо суворий мінімум, докладно описаний у наступному розділі.',
    adaptedTitle: 'Підходить для найчутливіших документів',
    adaptedBody:
      'Ця архітектура не технічна деталь: саме вона дає змогу користуватися VellumPDF там, де звичайним онлайн-набором користуватися не слід.',
    sensitiveDocs: [
      'Договори та юридичні документи',
      'Розрахункові листки та бухгалтерські документи',
      'Медичні картки та результати аналізів',
    ],
    processing: {
      eyebrow: 'Прозорість',
      title: 'Що ми все ж таки обробляємо.',
      intro:
        'Обіцянка, що «нічого не залишає Вашого пристрою», стосується документів, оброблених інструментами. Навколо них є три ситуації, у яких ми зберігаємо персональні дані: ось вони, без недомовок.',
      items: [
        {
          title: 'Придбання ліцензії Cabinet',
          body: 'Платіж обробляє Stripe Payments Europe, Limited (Ірландія). Від Stripe ми отримуємо дані для виставлення рахунку (назва бюро, адреса електронної пошти, сплачена сума), потрібні для оформлення рахунку та довідки. Ми зберігаємо їх протягом строку, який вимагає швейцарське бухгалтерське право.',
        },
        {
          title: 'Електронні листи на адресу contact@vellumpdf.ch',
          body: 'Якщо Ви нам напишете, ми зберігаємо Ваше повідомлення та Вашу адресу стільки, скільки потрібно, щоб опрацювати Ваш запит і підтримувати нашу переписку. Більше з ними нічого не робиться.',
        },
        {
          title: 'Технічні журнали хостинг-провайдера',
          body: 'Сайт розміщено на хостингу компанії Vercel Inc. (Сполучені Штати Америки). Як і кожен хостинг-провайдер, Vercel під час кожного відвідування веде технічні журнали, що містять Вашу IP-адресу. Ці журнали слугують для безпеки та роботи сайту; ми не використовуємо їх, щоб Вас ідентифікувати. Той самий провайдер надає нам агреговане вимірювання аудиторії (переглянуті сторінки, використаний інструмент, країна, тип пристрою) без cookie та без постійного ідентифікатора, яке ні за ким не стежить із сайту на сайт і ніколи не стосується назви чи вмісту Ваших документів.',
        },
      ],
      controllerTitle: 'Відповідальний за обробку та Ваші права',
      controllerIntro: 'Відповідальним за обробку цих даних є:',
      rightsBody:
        'Відповідно до переглянутого nLPD (і GDPR, коли Ви перебуваєте в Європейському Союзі), Ви можете вимагати доступу до даних, що Вас стосуються, їх виправлення чи видалення, написавши на вказану вище адресу електронної пошти. Ми відповідаємо письмово.',
    },
    ctaTitle: 'Перевірте самі, просто зараз.',
    ctaSubtitle: 'Відкрийте будь-який інструмент, поруч із вкладкою «Мережа», і спостерігайте тишу.',
    ctaButton: 'Переглянути інструменти',
  },
  ko: {
    badge: '개인정보 보호',
    h1Line1: '사용자의 문서는',
    h1Line2: '저희와 무관합니다.',
    heroSubtitle:
      'VellumPDF는 개인정보 보호가 상업적 약속이 아니라, 다르게는 할 수 없는 기술적 구조인 PDF 도구 모음입니다.',
    mechanicsEyebrow: '작동 원리',
    mechanicsTitle: '어떻게 가능한가.',
    mechanicsP1:
      'VellumPDF의 모든 도구는 JavaScript와 WebAssembly로 작성되어 있습니다. 두 언어 모두 브라우저가 스스로 실행할 수 있어 밖으로 아무것도 보내지 않습니다. 도구를 열 때 사용자에게 오는 것은 프로그램이며, 그 반대가 아닙니다.',
    mechanicsP2:
      '실제로는 이렇습니다. PDF를 놓으면 사용자의 컴퓨터 프로세서가 직접 읽고, 수정하고, 다시 구성합니다. VellumPDF의 어떤 서버도 이 작업에 참여하지 않습니다. 그곳에서 할 일이 전혀 없기 때문입니다. 탭을 닫으면 모든 것이 아무 일도 없었던 것처럼 돌아갑니다. 저장된 것도, 전송된 것도 없습니다.',
    proof: {
      title: '10초 만에 확인하는 증거',
      intro:
        '저희 말을 그대로 믿고 싶지 않으신가요? 직접 확인해 보세요. 기술 지식은 필요 없습니다.',
      step1Pre: '브라우저의 개발자 도구를 여세요(키:',
      step1Post: ').',
      step2Pre: '다음 탭을 클릭하세요:',
      step2Badge: '네트워크',
      step2Post: '(또는 「Network」).',
      step3: 'VellumPDF의 아무 도구로 PDF를 처리하세요.',
      step4Pre: '확인하세요:',
      step4Post:
        '파일이 담긴 요청이 나가지 않으며, 처리하는 동안 목록은 내내 조용합니다.',
      sourcePre: '저희 말을 믿는 대신 코드를 직접 읽어 보실 수도 있습니다. 처리 엔진은 MIT 라이선스로 공개되어 있으며, 주소는 ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '입니다.',
      assistantTitle: '첫 번째 예외(공개합니다): 어시스턴트와 텍스트 인식의 모델',
      assistantBody: '로컬 PDF 어시스턴트에는 언어 모델이 필요합니다. 처음 사용할 때, 그리고 「모델 내려받기」를 클릭한 뒤에만 브라우저가 huggingface.co에서 모델을, raw.githubusercontent.com에서 실행 엔진을 내려받습니다(약 850 MB, 더 정확한 버전은 2.2 GB). 그런 다음 캐시에 보관합니다. 이 내려받기는 한 방향으로만 이루어집니다. 문서는 어떤 것도 나가지 않습니다. 네트워크 표시기에는 별도의 한 줄로 표시되며, 버튼 하나로 기기에서 모델을 삭제할 수 있습니다.',
      ocrModelesBody: '텍스트 인식(OCR)에는 사이트가 지원하는 언어가 포함되어 있으며, 그 모델은 vellumpdf.ch가 직접 제공합니다. 다른 언어는 처음 사용할 때, 시작하기 전에 표시되는 안내 이후에 브라우저가 Tesseract 엔진이 공식 모델을 게시하는 raw.githubusercontent.com에서 해당 언어의 모델을 내려받습니다(언어에 따라 0.4~12 MB, 대부분 2~3 MB). 그런 다음 캐시에 보관합니다. 이 내려받기 역시 한 방향으로만 이루어집니다. 문서는 어떤 것도 나가지 않으며, 네트워크 표시기에는 별도의 한 줄로 표시됩니다. 중국어, 일본어 또는 한국어 문서의 PDF 변환도 글꼴에 대해 같은 방식으로 이루어집니다. 같은 서버에서 Google Fonts 저장소로부터 10~18 MB를 한 번 내려받으며, 클릭하기 전에 안내됩니다. 브라우저에서 사이트 데이터를 삭제하면 이 모델과 글꼴이 제거됩니다.',
      transfertTitle: '두 번째 예외: 기기 간 전송의 메시지 두 개',
      transfertBody: '기기 간 전송에서는 브라우저에서 암호화된 작은 페어링 메시지 두 개가 vellumpdf.ch(/api/relais)를 거칩니다. 이 메시지는 최대 5분 동안만 보관된 뒤 삭제되며, 복호화 키가 QR 코드 안에 있으므로 저희 서버에서는 읽을 수 없습니다. 각 기기는 또한 공인 주소를 알아내기 위해 Cloudflare의 STUN 서버에 문의합니다. 파일 자체는 한 기기에서 다른 기기로 직접 전달되며 저희 서버를 거치지 않습니다.',
      horodatageTitle: '세 번째 예외(선택 사항): 서명의 타임스탬프',
      horodatageBody: '인증서로 서명할 때 타임스탬프를 선택하면, 브라우저가 vellumpdf.ch(/api/timestamp)를 통해 서명의 SHA-256 지문(32바이트)을 DigiCert의 타임스탬프 기관으로 보내고, 기관은 날짜가 찍힌 토큰을 돌려줍니다. 문서도, 페이지도, 인증서도, 비밀번호도 나가지 않으며, 중계 서버는 아무것도 보관하지 않습니다. 이 옵션은 기본적으로 선택되어 있지 않습니다.',
    },
    guaranteesEyebrow: '보증',
    guaranteesTitle: '저희가 하지 않는 일.',
    absences: [
      {
        title: '파일 전송 없음',
        body: '파일은 서버를 거치지 않으며, 저희 서버도 마찬가지입니다. 파일이 지나갈 수 있는 네트워크 경로 자체가 없습니다.',
      },
      {
        title: '계정 없음',
        body: '도구를 사용하기 위해 가입하거나, 비밀번호나 이메일 주소를 입력할 필요가 없습니다.',
      },
      {
        title: '추적 쿠키 없음',
        body: '광고용이나 분석용 추적기가 사이트를 옮겨 다니는 사용자의 탐색을 따라다니지 않습니다.',
      },
      {
        title: '광고 없음',
        body: '광고 네트워크가 없으므로 사용자에 대한 최소한의 프로필이라도 수집할 상업적 이유가 전혀 없습니다.',
      },
      {
        title: '데이터 판매 없음',
        body: '저희는 어떤 데이터도 누구에게도 판매하거나 임대하지 않습니다. 사용자의 문서는 저희에게 도달하지 않으며, 그 밖에 저희가 보관하는 소수의 데이터(청구, 서신)는 그 용도로만 사용됩니다.',
      },
      {
        title: '콘텐츠 분석 없음',
        body: '문서의 내용은 읽히지도, 색인되지도, 무언가를 학습시키는 데 사용되지도 않습니다.',
      },
    ],
    complianceEyebrow: '규정 준수',
    complianceTitle: '계약이 아니라 구조로 준수합니다.',
    euLawTitle: 'GDPR(유럽 연합)',
    euLawBody:
      'GDPR(EU 개인정보보호법)은 개인정보의 수집과 처리를 규율합니다. 사용자가 저희 도구로 처리하는 문서에 대해 VellumPDF는 아무것도 수집하지 않습니다. 문서는 기기 밖으로 나가지 않으므로 서버에서 보호할 것도, 데이터 침해 시 유출될 것도 없습니다. 그 밖에 저희가 처리하는 소수의 데이터(청구, 서신, 호스팅 기록)는 아래에서 설명합니다.',
    chLawTitle: 'nLPD(스위스)',
    chLawBody:
      '개정된 스위스 연방 데이터 보호법(nLPD)도 같은 수준의 엄격함을 요구합니다. 도구로 처리하는 문서에 대한 저희의 답은 분명합니다. 어떤 도구를 사용하든 어떤 문서도 저희 인프라에 도달하지 않습니다. 그 밖의 부분(라이선스 구입, 이메일, 사이트 호스팅)에서는 엄격하게 필요한 최소한만 처리하며, 다음 섹션에서 자세히 설명합니다.',
    adaptedTitle: '가장 민감한 문서에도 적합합니다',
    adaptedBody:
      '이 구조는 기술적 세부 사항이 아닙니다. 일반적인 온라인 도구 모음을 써서는 안 되는 곳에서 VellumPDF를 사용할 수 있게 해 주는 바로 그 요소입니다.',
    sensitiveDocs: [
      '계약서와 법률 문서',
      '급여명세서와 회계 문서',
      '의료 기록과 검사 결과',
    ],
    processing: {
      eyebrow: '투명성',
      title: '그래도 저희가 처리하는 것.',
      intro:
        '「아무것도 기기 밖으로 나가지 않습니다」라는 약속은 도구로 처리하는 문서에 해당합니다. 도구 주변에서 개인정보를 보관하게 되는 상황이 세 가지 있으며, 숨김없이 알려 드립니다.',
      items: [
        {
          title: 'Cabinet 라이선스 구입',
          body: '결제는 Stripe Payments Europe, Limited(아일랜드)가 처리합니다. 청구서와 확인서를 발급하는 데 필요한 청구 정보(사무소 이름, 이메일 주소, 결제 금액)는 Stripe로부터 전달받습니다. 이 정보는 스위스 회계법이 요구하는 기간 동안 보관합니다.',
        },
        {
          title: 'contact@vellumpdf.ch로 보낸 이메일',
          body: '저희에게 메일을 보내시면, 요청을 처리하고 대화를 이어 가는 데 필요한 기간 동안 메시지와 주소를 보관합니다. 그 밖의 용도로는 사용하지 않습니다.',
        },
        {
          title: '호스팅 업체의 기술 로그',
          body: '사이트는 Vercel Inc.(미국)가 호스팅합니다. 모든 호스팅 업체와 마찬가지로 Vercel은 방문할 때마다 IP 주소가 포함된 기술 로그를 기록합니다. 이 로그는 사이트의 보안과 운영을 위한 것이며, 저희는 이를 사용자를 식별하는 데 사용하지 않습니다. 같은 업체가 집계된 방문 통계(조회된 페이지, 사용한 도구, 국가, 기기 유형)도 제공합니다. 쿠키나 지속적인 식별자가 없으며, 사이트를 옮겨 다니는 사용자를 따라가지 않고, 문서의 이름이나 내용과도 전혀 관련이 없습니다.',
        },
      ],
      controllerTitle: '처리 책임자와 사용자의 권리',
      controllerIntro: '이 데이터의 처리 책임자는 다음과 같습니다.',
      rightsBody:
        '개정 nLPD에 따라(그리고 유럽 연합에 계시는 경우 GDPR에 따라) 사용자는 자신에 관한 데이터의 열람, 정정 또는 삭제를 위 이메일 주소로 요청할 수 있습니다. 서면으로 답변드립니다.',
    },
    ctaTitle: '지금 바로 직접 확인해 보세요.',
    ctaSubtitle: '아무 도구나 열고 옆에 네트워크 탭을 둔 채, 고요함을 지켜보세요.',
    ctaButton: '도구 둘러보기',
  },
  ru: {
    badge: 'Конфиденциальность',
    h1Line1: 'ваши документы нас',
    h1Line2: 'не касаются.',
    heroSubtitle:
      'VellumPDF — набор инструментов для PDF, где конфиденциальность — не коммерческое обещание, а техническая невозможность поступить иначе.',
    mechanicsEyebrow: 'Как это устроено',
    mechanicsTitle: 'Как это возможно.',
    mechanicsP1:
      'Каждый инструмент VellumPDF написан на JavaScript и WebAssembly — двух языках, которые ваш браузер умеет выполнять сам, ничего не отправляя наружу. Когда вы открываете инструмент, к вам приходит программа, а не наоборот.',
    mechanicsP2:
      'На практике: когда вы загружаете PDF, его читает, изменяет и собирает заново процессор вашего собственного компьютера. Ни один сервер VellumPDF в этой операции не участвует — просто потому, что ему там нечего делать. Закройте вкладку — и всё возвращается как было: ничего не сохранено, ничего не передано.',
    proof: {
      title: 'Доказательство за 10 секунд',
      intro:
        'Не хотите верить нам на слово? Проверьте сами — никаких технических навыков не требуется.',
      step1Pre: 'Откройте инструменты разработчика вашего браузера (клавиша',
      step1Post: ').',
      step2Pre: 'Нажмите на вкладку',
      step2Badge: 'Сеть',
      step2Post: '(или «Network»).',
      step3: 'Обработайте PDF любым инструментом VellumPDF.',
      step4Pre: 'Убедитесь,',
      step4Post:
        'что ни один запрос с вашим файлом не уходит — список остаётся пустым всё время обработки.',
      sourcePre: 'вы также можете прочитать код, а не верить нам: движок обработки опубликован под лицензией MIT на ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Первое объявленное исключение: модели помощника и распознавания текста',
      assistantBody: 'Локальному помощнику для PDF нужна языковая модель. При первом использовании и только после вашего нажатия на «Загрузить модель» ваш браузер загружает её с huggingface.co, а её среду выполнения — с raw.githubusercontent.com (около 850 МБ или 2,2 ГБ для более точной версии), а затем хранит в своём кэше. Эта загрузка идёт только в одну сторону: ничего из вашего документа не отправляется. Сетевой индикатор показывает её отдельной строкой, а кнопка удаляет модель с вашего устройства.',
      ocrModelesBody: 'Распознавание текста (OCR) охватывает языки сайта, модели которых vellumpdf.ch отдаёт сам. Для другого языка при первом использовании и после объявления, показанного перед запуском, ваш браузер загружает модель этого языка с raw.githubusercontent.com, где движок Tesseract публикует свои официальные модели (от 0,4 до 12 МБ в зависимости от языка, чаще всего 2–3 МБ), а затем хранит её в своём кэше. Эта загрузка тоже идёт только в одну сторону: ничего из вашего документа не отправляется, а сетевой индикатор показывает её отдельной строкой. Преобразования в PDF поступают так же со шрифтом для документа на китайском, японском или корейском языке: 10–18 МБ, загружаются один раз из репозитория Google Fonts на том же хосте и объявляются до нажатия кнопки. Очистка данных сайта в вашем браузере удаляет эти модели и шрифты.',
      transfertTitle: 'Второе исключение: два сообщения при передаче между устройствами',
      transfertBody: 'Для передачи между устройствами два небольших служебных сообщения для установления связи, зашифрованные в вашем браузере, проходят через vellumpdf.ch (/api/relais): они хранятся не более пяти минут, затем удаляются и недоступны для чтения нашему серверу, поскольку ключ расшифровки остаётся в QR-коде. Каждое устройство также обращается к серверу STUN компании Cloudflare, чтобы узнать свой публичный адрес. Сами файлы идут напрямую с одного устройства на другое и никогда не проходят через наши серверы.',
      horodatageTitle: 'Третье исключение, необязательное: отметка времени подписи',
      horodatageBody: 'Если вы отметите отметку времени при подписании сертификатом, ваш браузер отправляет через vellumpdf.ch (/api/timestamp) хэш SHA-256 подписи — 32 байта — в службу отметок времени DigiCert, которая возвращает токен с датой. Ни документ, ни страница, ни ваш сертификат, ни ваш пароль не отправляются; ретранслятор ничего не хранит. По умолчанию этот параметр отключён.',
    },
    guaranteesEyebrow: 'Гарантии',
    guaranteesTitle: 'Чего мы не делаем.',
    absences: [
      {
        title: 'Никакой загрузки на сервер',
        body: 'ваши файлы никогда не проходят через сервер, даже наш. Для них буквально не существует сетевого маршрута.',
      },
      {
        title: 'Никаких аккаунтов',
        body: 'Для использования инструмента не нужны ни регистрация, ни пароль, ни адрес электронной почты.',
      },
      {
        title: 'Никаких cookie для отслеживания',
        body: 'Никакие рекламные или аналитические трекеры не следят за вашими перемещениями с сайта на сайт.',
      },
      {
        title: 'Никакой рекламы',
        body: 'Без рекламной сети нет никакой коммерческой причины собирать хоть какой-то профиль о вас.',
      },
      {
        title: 'Никакой перепродажи данных',
        body: 'Мы не продаём и не сдаём в аренду никакие данные и никому. Ваши документы к нам не попадают никогда, а те немногие данные, которые мы храним в остальном, — выставление счетов, переписка — служат только для этого.',
      },
      {
        title: 'Никакого анализа содержимого',
        body: 'Содержимое ваших документов не читается, не индексируется и не используется для обучения чего-либо.',
      },
    ],
    complianceEyebrow: 'Соответствие требованиям',
    complianceTitle: 'Соответствие по устройству, а не по договору.',
    euLawTitle: 'GDPR (Европейский союз)',
    euLawBody:
      'Общий регламент по защите данных (GDPR) регулирует сбор и обработку персональных данных. Для документов, которые вы обрабатываете нашими инструментами, VellumPDF ничего не собирает: они никогда не покидают ваше устройство, поэтому на стороне сервера нечего защищать и нечему утечь при нарушении безопасности. Те немногие данные, которые мы обрабатываем в остальном, — выставление счетов, переписка, журналы хостинга — описаны ниже.',
    chLawTitle: 'nLPD (Швейцария)',
    chLawBody:
      'Пересмотренный швейцарский закон о защите данных (nLPD) предъявляет те же строгие требования. Что касается документов, обрабатываемых инструментами, наш ответ однозначен: ни один из них никогда не попадает в нашу инфраструктуру, каким бы инструментом вы ни пользовались. Что до остального — покупки лицензии, электронных писем, хостинга сайта — мы обрабатываем строго необходимый минимум, подробно описанный в следующем разделе.',
    adaptedTitle: 'Подходит для самых чувствительных документов',
    adaptedBody:
      'Эта архитектура — не техническая деталь: именно она делает VellumPDF применимым там, где обычный онлайн-сервис применять не следует.',
    sensitiveDocs: [
      'Договоры и юридические акты',
      'Расчётные листки и бухгалтерские документы',
      'Медицинские дела и результаты анализов',
    ],
    processing: {
      eyebrow: 'Прозрачность',
      title: 'Что мы всё же обрабатываем.',
      intro:
        'Обещание «ничто не покидает ваше устройство» относится к документам, обрабатываемым инструментами. Вокруг них есть три ситуации, из-за которых у нас оказываются персональные данные, — вот они, без обиняков.',
      items: [
        {
          title: 'Покупка лицензии Cabinet',
          body: 'Платёж обрабатывается Stripe Payments Europe, Limited (Ирландия). От Stripe мы получаем платёжные данные — название организации, адрес электронной почты, оплаченную сумму, — необходимые для оформления счёта и подтверждения. Мы храним их в течение срока, требуемого швейцарским бухгалтерским законодательством.',
        },
        {
          title: 'Письма на адрес contact@vellumpdf.ch',
          body: 'Если вы нам пишете, мы храним ваше сообщение и ваш адрес в течение времени, необходимого для обработки вашего обращения и ведения нашей переписки. Больше с ними ничего не делается.',
        },
        {
          title: 'Технические журналы хостинг-провайдера',
          body: 'Сайт размещён у Vercel Inc. (США). Как и любой хостинг-провайдер, Vercel при каждом посещении записывает технические журналы, включающие ваш IP-адрес. Эти журналы служат безопасности и работе сайта; мы не используем их, чтобы вас идентифицировать. Тот же провайдер предоставляет нам агрегированную статистику посещаемости (просмотры страниц, использованный инструмент, страна, тип устройства) без cookie и без постоянного идентификатора: она никого не отслеживает от сайта к сайту и никогда не касается ни названий, ни содержимого ваших документов.',
        },
      ],
      controllerTitle: 'Ответственный за обработку и ваши права',
      controllerIntro: 'Ответственный за обработку этих данных:',
      rightsBody:
        'В соответствии с пересмотренным швейцарским законом о защите данных (LPD) — и GDPR, если вы находитесь в Европейском союзе, — вы можете запросить доступ к данным, которые вас касаются, их исправление или удаление, написав на указанный выше адрес электронной почты. Мы отвечаем в письменном виде.',
    },
    ctaTitle: 'Проверьте сами, прямо сейчас.',
    ctaSubtitle: 'Откройте любой инструмент, рядом — вкладку «Сеть», и посмотрите на тишину.',
    ctaButton: 'Посмотреть инструменты',
  },
  zh: {
    badge: '隐私',
    h1Line1: '您的文档，',
    h1Line2: '与我们无关。',
    heroSubtitle:
      'VellumPDF 是一套 PDF 工具，其隐私并非商业承诺，而是在技术上别无他法。',
    mechanicsEyebrow: '运作机制',
    mechanicsTitle: '这是如何做到的。',
    mechanicsP1:
      'VellumPDF 的每个工具都用 JavaScript 和 WebAssembly 编写，这两种语言您的浏览器可以自己执行，无需向外部发送任何内容。当您打开一个工具时，是程序来到您这里，而不是反过来。',
    mechanicsP2:
      '具体来说：当您放入一个 PDF 时，读取、修改和重新生成它的，是您自己电脑的处理器。VellumPDF 的任何服务器都不会参与这一操作，原因很简单：它根本没有什么可做的。关闭您的标签页，一切就恢复原状，仿佛什么都没有发生过：没有保留任何东西，也没有传输任何东西。',
    proof: {
      title: '10 秒钟的证明',
      intro:
        '不想只听我们说？请您亲自验证，无需任何技术能力。',
      step1Pre: '打开您浏览器的开发者工具（按',
      step1Post: '键）。',
      step2Pre: '点击',
      step2Badge: '网络',
      step2Post: '标签页（或“Network”）。',
      step3: '用 VellumPDF 的任意一个工具处理一个 PDF。',
      step4Pre: '请确认',
      step4Post:
        '没有任何请求会携带您的文件发出——在整个处理过程中，列表始终保持沉默。',
      sourcePre: '您也可以直接阅读代码，而不必相信我们：处理引擎以 MIT 许可证发布，地址是 ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '。',
      assistantTitle: '第一个已公开说明的例外：助手和文字识别的模型',
      assistantBody: '本地 PDF 助手需要一个语言模型。首次使用时，并且只有在您点击“下载模型”之后，您的浏览器才会从 huggingface.co 下载该模型，并从 raw.githubusercontent.com 下载其运行引擎（约 850 MB，更精确的版本约 2.2 GB），然后把它保存在缓存中。这次下载只有一个方向：您文档中的任何内容都不会发送出去。网络监测会在单独的一行显示它，还有一个按钮可以把模型从您的设备上删除。',
      ocrModelesBody: '文字识别（OCR）涵盖本站提供的各种语言，其模型由 vellumpdf.ch 自己提供。对于其他语言，首次使用时，并且在启动前显示提示之后，您的浏览器会从 raw.githubusercontent.com 下载该语言的模型，Tesseract 引擎在那里发布其官方模型（视语言而定，从 0.4 到 12 MB，最常见的为 2 至 3 MB），然后把它保存在缓存中。这次下载同样只有一个方向：您文档中的任何内容都不会发送出去，网络监测会在单独的一行显示它。转换为 PDF 时，对中文、日文或韩文文档的字体也是同样的做法：10 至 18 MB，从同一主机上的 Google Fonts 仓库下载一次，并在点击之前给出提示。清除您浏览器中的网站数据，就会删除这些模型和字体。',
      transfertTitle: '第二个例外：设备间传输的两条消息',
      transfertBody: '对于设备之间的传输，有两条用于建立连接的小消息，在您的浏览器中加密后，经由 vellumpdf.ch（/api/relais）传递：它们最多保存五分钟，之后即被清除，而且我们的服务器无法读取，因为解密密钥留在二维码中。每台设备还会向 Cloudflare 的 STUN 服务器查询自己的公网地址。文件本身则直接在设备之间传输，绝不会经过我们的服务器。',
      horodatageTitle: '第三个例外，可选：签名的时间戳',
      horodatageBody: '如果您在用证书签名时勾选了时间戳，您的浏览器会经由 vellumpdf.ch（/api/timestamp），把签名的 SHA-256 指纹（共 32 个字节）发送给 DigiCert 的时间戳机构，由其返回一个带日期的令牌。文档、任何一页、您的证书和您的密码都不会发送；中继不保留任何内容。该选项默认不勾选。',
    },
    guaranteesEyebrow: '保证',
    guaranteesTitle: '我们不做的事。',
    absences: [
      {
        title: '不上传',
        body: '您的文件绝不会经过任何服务器，包括我们自己的。对它们来说，字面意义上就不存在任何网络通路。',
      },
      {
        title: '不需要账号',
        body: '使用工具时，无需注册，无需密码，也无需提供任何电子邮件地址。',
      },
      {
        title: '没有追踪类 Cookie',
        body: '没有任何广告或分析类追踪器，在不同网站之间监视您的浏览行为。',
      },
      {
        title: '没有广告',
        body: '没有广告联盟，就没有任何商业理由去收集关于您的任何画像。',
      },
      {
        title: '不转售数据',
        body: '我们不向任何人出售或出租任何数据。您的文档从不会到达我们这里，而我们另外持有的少量数据——开具发票、往来信函——也只用于这些用途。',
      },
      {
        title: '不分析内容',
        body: '您文档的内容不会被读取，不会被建立索引，也不会被用来训练任何东西。',
      },
    ],
    complianceEyebrow: '合规',
    complianceTitle: '依靠设计而合规，而不是依靠合同。',
    euLawTitle: 'GDPR（欧盟）',
    euLawBody:
      '《通用数据保护条例》（GDPR）规范个人数据的收集和处理。对于您用我们的工具处理的文档，VellumPDF 不收集任何内容：它们始终不会离开您的设备，因此服务器端没有什么需要保护的，在发生数据泄露时也没有什么会外泄。我们另外处理的少量数据——开具发票、往来信函、托管日志——在下文有说明。',
    chLawTitle: 'nLPD（瑞士）',
    chLawBody:
      '瑞士修订后的数据保护法提出了同样严格的要求。对于工具所处理的文档，我们的回答毫不含糊：无论使用哪个工具，它们都绝不会到达我们的基础设施。至于其余部分——购买许可证、电子邮件、网站托管——我们只处理最低限度的数据，详见下一节。',
    adaptedTitle: '适用于最敏感的文档',
    adaptedBody:
      '这种架构不是一个技术细节：正是它使 VellumPDF 可以用在传统在线套件不应使用的地方。',
    sensitiveDocs: [
      '合同和法律文书',
      '工资单和会计文件',
      '病历和医疗结果',
    ],
    processing: {
      eyebrow: '透明',
      title: '尽管如此，我们仍会处理的内容。',
      intro:
        '“没有任何内容离开您的设备”这一承诺，适用于由工具处理的文档。在这些文档之外，有三种情形会使我们持有个人数据——我们不加回避地列在这里。',
      items: [
        {
          title: '购买 Cabinet 许可证',
          body: '付款由 Stripe Payments Europe, Limited（爱尔兰）处理。我们从 Stripe 收到开具发票和证明所需的账单数据——事务所名称、电子邮件地址、已支付的金额。我们会按照瑞士会计法要求的期限保存这些数据。',
        },
        {
          title: '发送到 contact@vellumpdf.ch 的电子邮件',
          body: '如果您给我们写信，我们会在处理您的请求和跟进我们往来的期间，保留您的邮件和地址。除此之外，不会作任何其他用途。',
        },
        {
          title: '托管商的技术日志',
          body: '本网站由 Vercel Inc.（美国）托管。与任何托管商一样，Vercel 会在每次访问时记录技术日志，其中包括您的 IP 地址。这些日志用于网站的安全和运行；我们不会用它们来识别您。同一家托管商还为我们提供汇总的访问统计（页面浏览量、所用的工具、国家、设备类型），不使用 Cookie，也没有持久标识符，不会在不同网站之间跟踪任何人，也绝不涉及您文档的名称或内容。',
        },
      ],
      controllerTitle: '处理负责人和您的权利',
      controllerIntro: '这些数据的处理负责人是：',
      rightsBody:
        '根据修订后的瑞士数据保护法（LPD）——以及您身处欧盟时适用的 GDPR——您可以通过写信到上述电子邮件地址，请求查阅与您有关的数据、更正或删除这些数据。我们会以书面方式回复。',
    },
    ctaTitle: '现在就亲自验证。',
    ctaSubtitle: '打开任意一个工具，旁边开着“网络”标签页，看看那份寂静。',
    ctaButton: '浏览工具',
  },
  pl: {
    badge: 'Prywatność',
    h1Line1: 'Twoje dokumenty nas',
    h1Line2: 'nie obchodzą.',
    heroSubtitle:
      'VellumPDF to pakiet PDF, w którym prywatność nie jest obietnicą marketingową, lecz techniczną niemożliwością zrobienia tego inaczej.',
    mechanicsEyebrow: 'Mechanizm',
    mechanicsTitle: 'Jak to możliwe.',
    mechanicsP1:
      'Każde narzędzie VellumPDF jest napisane w JavaScript i WebAssembly, dwóch językach, które Twoja przeglądarka potrafi wykonać samodzielnie, bez wysyłania czegokolwiek na zewnątrz. Gdy otwierasz narzędzie, to program przemieszcza się do Ciebie, nigdy odwrotnie.',
    mechanicsP2:
      'W praktyce: gdy upuszczasz plik PDF, to procesor Twojego własnego komputera go odczytuje, modyfikuje i składa na nowo. Żaden serwer VellumPDF nie uczestniczy w tej operacji, z prostego powodu — nie ma tam nic do zrobienia. Zamknij kartę, a wszystko wraca do stanu, jakby nic się nie wydarzyło: nic nie zostało zapisane, nic nie zostało przekazane.',
    proof: {
      title: 'Dowód w 10 sekund',
      intro:
        'Nie chcesz wierzyć nam na słowo? Sprawdź sam, żadna wiedza techniczna nie jest potrzebna.',
      step1Pre: 'Otwórz narzędzia deweloperskie swojej przeglądarki (klawisz',
      step1Post: ').',
      step2Pre: 'Kliknij kartę',
      step2Badge: 'Sieć',
      step2Post: '(albo „Network”).',
      step3: 'Przetwórz plik PDF dowolnym narzędziem VellumPDF.',
      step4Pre: 'Sprawdź',
      step4Post:
        ', że żadne żądanie nie wychodzi razem z Twoim plikiem — lista pozostaje pusta przez cały czas przetwarzania.',
      sourcePre: 'Możesz też przeczytać kod zamiast wierzyć nam na słowo: silnik przetwarzania jest opublikowany na licencji MIT, pod adresem ',
      sourceLink: 'github.com/mabebakatala-cmyk/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Pierwszy zadeklarowany wyjątek: modele asystenta i rozpoznawania tekstu',
      assistantBody: 'Lokalny asystent PDF potrzebuje modelu językowego. Przy pierwszym użyciu, i dopiero po kliknięciu „Pobierz model”, Twoja przeglądarka pobiera go z huggingface.co, a jego silnik wykonawczy z raw.githubusercontent.com (około 850 MB, albo 2,2 GB dla dokładniejszej wersji), a następnie zapisuje go w pamięci podręcznej. To pobieranie odbywa się w jedną stronę: nic z Twojego dokumentu nie wychodzi. Wskaźnik sieci pokazuje to w osobnym wierszu, a przycisk usuwa model z Twojego urządzenia.',
      ocrModelesBody: 'Rozpoznawanie tekstu (OCR) obejmuje języki serwisu, których modele dostarcza sam vellumpdf.ch. Dla innego języka, przy pierwszym użyciu i po ostrzeżeniu wyświetlonym przed rozpoczęciem, Twoja przeglądarka pobiera model tego języka z raw.githubusercontent.com, gdzie silnik Tesseract publikuje swoje oficjalne modele (od 0,4 do 12 MB zależnie od języka, od 2 do 3 MB w większości przypadków), a następnie zapisuje go w pamięci podręcznej. To pobieranie także odbywa się w jedną stronę: nic z Twojego dokumentu nie wychodzi, a wskaźnik sieci pokazuje to w osobnym wierszu. Konwersje na PDF robią to samo z czcionką dokumentu w języku chińskim, japońskim lub koreańskim: od 10 do 18 MB, pobierane raz z repozytorium Google Fonts na tym samym serwerze i zapowiadane przed kliknięciem. Usunięcie danych witryny w Twojej przeglądarce usuwa te modele i czcionki.',
      transfertTitle: 'Drugi wyjątek: dwie wiadomości transferu między urządzeniami',
      transfertBody: 'Przy transferze między urządzeniami dwie małe wiadomości parowania, zaszyfrowane w Twojej przeglądarce, przechodzą przez vellumpdf.ch (/api/relais): są przechowywane maksymalnie przez pięć minut, potem usuwane, i są nieczytelne dla naszego serwera, ponieważ klucz deszyfrujący znajduje się w kodzie QR. Każde urządzenie odpytuje też serwer STUN Cloudflare, aby poznać swój publiczny adres. Same pliki idą bezpośrednio z jednego urządzenia na drugie i nigdy nie przechodzą przez nasze serwery.',
      horodatageTitle: 'Trzeci, opcjonalny wyjątek: znacznik czasu podpisu',
      horodatageBody: 'Jeśli zaznaczysz znacznik czasu przy podpisywaniu swoim certyfikatem, Twoja przeglądarka wysyła przez vellumpdf.ch (/api/timestamp) odcisk SHA-256 podpisu, czyli 32 bajty, do urzędu znacznika czasu DigiCert, który zwraca oznaczony datą token. Nie wychodzi ani dokument, ani strona, ani Twój certyfikat, ani Twoje hasło; przekaźnik niczego nie przechowuje. Opcja jest domyślnie odznaczona.',
    },
    guaranteesEyebrow: 'Gwarancje',
    guaranteesTitle: 'Czego nie robimy.',
    absences: [
      {
        title: 'Żadnej wysyłki plików',
        body: 'Twoje pliki nigdy nie przechodzą przez serwer, nawet nasz. Dosłownie nie istnieje dla nich żadna droga sieciowa.',
      },
      {
        title: 'Żadnego konta',
        body: 'Żadnej rejestracji, żadnego hasła, żadnego adresu e-mail do podania, aby użyć narzędzia.',
      },
      {
        title: 'Żadnych ciasteczek śledzących',
        body: 'Żaden tracker reklamowy ani analityczny nie śledzi Twojego poruszania się między stronami.',
      },
      {
        title: 'Żadnych reklam',
        body: 'Bez sieci reklamowej nie ma żadnego komercyjnego powodu, by zbierać jakikolwiek profil na Twój temat.',
      },
      {
        title: 'Żadnej odsprzedaży danych',
        body: 'Nie sprzedajemy ani nie wynajmujemy żadnych danych, nikomu. Twoje dokumenty nigdy do nas nie docierają, a te nieliczne dane, które przechowujemy z innych powodów — rozliczenia, korespondencja — służą wyłącznie temu celowi.',
      },
      {
        title: 'Żadnej analizy treści',
        body: 'Treść Twoich dokumentów nie jest odczytywana, ani indeksowana, ani używana do trenowania czegokolwiek.',
      },
    ],
    complianceEyebrow: 'Zgodność',
    complianceTitle: 'Zgodny z założenia, nie na mocy umowy.',
    euLawTitle: 'RODO (Unia Europejska)',
    euLawBody:
      'RODO reguluje zbieranie i przetwarzanie danych osobowych. Co do dokumentów, które przetwarzasz naszymi narzędziami, VellumPDF nic nie zbiera: nigdy nie opuszczają Twojego urządzenia, więc nie ma nic do ochrony na serwerze ani nic, co mogłoby wyciec w razie naruszenia danych. Nieliczne dane, które przetwarzamy z innych powodów — rozliczenia, korespondencja, logi hostingowe — są opisane poniżej.',
    chLawTitle: 'nLPD (Szwajcaria)',
    chLawBody:
      'Znowelizowana szwajcarska ustawa o ochronie danych nakłada te same wymogi rygoru. Co do dokumentów przetwarzanych przez narzędzia, nasza odpowiedź jest jednoznaczna: żaden z nich nigdy nie trafia do naszej infrastruktury, niezależnie od użytego narzędzia. W pozostałym zakresie — zakup licencji, e-maile, hosting strony — przetwarzamy ścisłe minimum, opisane w kolejnej sekcji.',
    adaptedTitle: 'Dostosowane do najbardziej wrażliwych dokumentów',
    adaptedBody:
      'Ta architektura nie jest szczegółem technicznym: to właśnie ona pozwala używać VellumPDF tam, gdzie zwykły pakiet online nie powinien być używany.',
    sensitiveDocs: [
      'Umowy i dokumenty prawne',
      'Odcinki wypłaty i dokumenty księgowe',
      'Dokumentacja i wyniki medyczne',
    ],
    processing: {
      eyebrow: 'Przejrzystość',
      title: 'Co jednak przetwarzamy.',
      intro:
        'Obietnica, że „nic nie opuszcza Twojego urządzenia”, dotyczy dokumentów przetwarzanych przez narzędzia. Wokół nich trzy sytuacje skłaniają nas do przechowywania danych osobowych — oto one, bez owijania w bawełnę.',
      items: [
        {
          title: 'Zakup licencji Cabinet',
          body: 'Płatność jest przetwarzana przez Stripe Payments Europe, Limited (Irlandia). Otrzymujemy od Stripe dane rozliczeniowe — nazwę biura, adres e-mail, zapłaconą kwotę — niezbędne do wystawienia faktury i oświadczenia. Przechowujemy je przez okres wymagany przez szwajcarskie prawo księgowe.',
        },
        {
          title: 'E-maile wysłane na contact@vellumpdf.ch',
          body: 'Jeśli do nas napiszesz, przechowujemy Twoją wiadomość i adres przez czas potrzebny do rozpatrzenia Twojej prośby i kontynuowania naszej rozmowy. Nic więcej z nimi nie robimy.',
        },
        {
          title: 'Logi techniczne dostawcy hostingu',
          body: 'Strona jest hostowana przez Vercel Inc. (Stany Zjednoczone). Jak każdy dostawca hostingu, Vercel rejestruje przy każdej wizycie logi techniczne zawierające Twój adres IP. Te logi służą bezpieczeństwu i działaniu strony; nie używamy ich do identyfikowania Ciebie. Ten sam dostawca oferuje nam zagregowany pomiar odwiedzin (wyświetlone strony, użyte narzędzie, kraj, typ urządzenia), bez ciasteczka ani trwałego identyfikatora, który nikogo nie śledzi między stronami i nigdy nie dotyczy nazwy ani treści Twoich dokumentów.',
        },
      ],
      controllerTitle: 'Administrator danych i Twoje prawa',
      controllerIntro: 'Administratorem tych danych jest:',
      rightsBody:
        'Zgodnie ze znowelizowaną nLPD — oraz z RODO, jeśli znajdujesz się w Unii Europejskiej — możesz zażądać dostępu do danych, które Cię dotyczą, ich sprostowania lub usunięcia, pisząc na adres e-mail wskazany powyżej. Odpowiadamy na piśmie.',
    },
    ctaTitle: 'Sprawdź sam, już teraz.',
    ctaSubtitle: 'Otwórz dowolne narzędzie, z otwartą obok kartą Sieć, i obserwuj ciszę.',
    ctaButton: 'Poznaj narzędzia',
  },
  tr: {
    badge: 'Gizlilik',
    h1Line1: 'Belgeleriniz',
    h1Line2: 'bizi ilgilendirmez.',
    heroSubtitle:
      'VellumPDF, gizliliğin ticari bir vaat değil, başka türlü yapmanın teknik olarak imkansız olduğu bir PDF paketidir.',
    mechanicsEyebrow: 'Mekanizma',
    mechanicsTitle: 'Bu nasıl mümkün.',
    mechanicsP1:
      'VellumPDF’in her aracı, tarayıcınızın hiçbir şeyi dışarı göndermeden tek başına çalıştırabildiği iki dil olan JavaScript ve WebAssembly ile yazılmıştır. Bir aracı açtığınızda, size doğru yolculuk eden programdır, asla tersi değil.',
    mechanicsP2:
      'Pratikte: bir PDF bıraktığınızda, onu okuyan, değiştiren ve yeniden oluşturan kendi bilgisayarınızın işlemcisidir. VellumPDF’in hiçbir sunucusu bu işleme katılmaz, çünkü basitçe orada yapacak hiçbir şeyi yoktur. Sekmeyi kapatın, her şey hiçbir şey olmamış gibi geri döner: hiçbir şey saklanmadı, hiçbir şey iletilmedi.',
    proof: {
      title: '10 saniyede kanıt',
      intro:
        'Sözümüze inanmak istemiyor musunuz? Hiçbir teknik yetkinliğe gerek olmadan kendiniz doğrulayın.',
      step1Pre: 'Tarayıcınızın geliştirici araçlarını açın (tuş',
      step1Post: ').',
      step2Pre: 'Şu sekmeye tıklayın:',
      step2Badge: 'Ağ',
      step2Post: '(«Network»).',
      step3: 'VellumPDF’in herhangi bir aracıyla bir PDF işleyin.',
      step4Pre: 'Kontrol edin:',
      step4Post:
        'dosyanızla birlikte hiçbir istek çıkmıyor — liste, işlem boyunca sessiz kalır.',
      sourcePre: 'Sözümüze inanmak yerine kodu da okuyabilirsiniz: işleme motoru MIT lisansı altında yayımlanmıştır, ',
      sourceLink: 'github.com/mabebakatala-cmyk/vellum-engine',
      sourcePost: ' adresinde.',
      assistantTitle: 'Bildirilen bir ilk istisna: asistan ve metin tanıma modelleri',
      assistantBody: 'Yerel PDF asistanının bir dil modeline ihtiyacı vardır. İlk kullanımda, ve yalnızca «Modeli indir» düğmesine tıkladıktan sonra, tarayıcınız bunu huggingface.co’dan, çalıştırma motorunu ise raw.githubusercontent.com’dan indirir (yaklaşık 850 MB, ya da daha kesin sürüm için 2,2 GB) ve ardından önbelleğe kaydeder. Bu indirme tek yönlüdür: belgenizden hiçbir şey çıkmaz. Ağ göstergesi bunu ayrı bir satırda gösterir ve bir düğme modeli cihazınızdan kaldırır.',
      ocrModelesBody: 'Metin tanıma (OCR), sitenin dillerini içerir; bu dillerin modellerini vellumpdf.ch kendisi sunar. Başka bir dil için, ilk kullanımda ve başlamadan önce gösterilen uyarıdan sonra, tarayıcınız o dilin modelini, Tesseract motorunun resmi modellerini yayımladığı raw.githubusercontent.com’dan indirir (dile göre 0,4 ile 12 MB arası, çoğu durumda 2 ila 3 MB) ve ardından önbelleğe kaydeder. Bu indirme de tek yönlüdür: belgenizden hiçbir şey çıkmaz, ve ağ göstergesi bunu ayrı bir satırda gösterir. PDF dönüştürmeleri, Çince, Japonca veya Korece bir belgenin yazı tipi için aynısını yapar: aynı sunucudaki Google Fonts deposundan bir kez indirilen ve tıklamadan önce duyurulan 10 ila 18 MB. Tarayıcınızda sitenin verilerini silmek bu modelleri ve yazı tiplerini kaldırır.',
      transfertTitle: 'İkinci bir istisna: cihazlar arası aktarımın iki mesajı',
      transfertBody: 'Cihazlar arası aktarım için, tarayıcınızda şifrelenmiş iki küçük eşleştirme mesajı vellumpdf.ch (/api/relais) üzerinden geçer: en fazla beş dakika saklanır, ardından silinir ve çözme anahtarı QR kodunda kaldığından sunucumuz için okunamazdır. Her cihaz ayrıca genel adresini öğrenmek için Cloudflare’ın bir STUN sunucusuna başvurur. Dosyaların kendisi doğrudan bir cihazdan diğerine gider ve sunucularımızdan asla geçmez.',
      horodatageTitle: 'İsteğe bağlı üçüncü bir istisna: bir imzanın zaman damgası',
      horodatageBody: 'Sertifikanızla imzalarken zaman damgasını işaretlerseniz, tarayıcınız vellumpdf.ch (/api/timestamp) üzerinden imzanın SHA-256 parmak izini, yani 32 baytı, tarihli bir jeton döndüren DigiCert’in zaman damgası otoritesine gönderir. Ne belge, ne bir sayfa, ne sertifikanız, ne de parolanız çıkmaz; röle hiçbir şey saklamaz. Seçenek varsayılan olarak işaretsizdir.',
    },
    guaranteesEyebrow: 'Güvenceler',
    guaranteesTitle: 'Yapmadıklarımız.',
    absences: [
      {
        title: 'Dosya gönderimi yok',
        body: 'Dosyalarınız hiçbir zaman bir sunucudan, bizimkinden bile, geçmez. Onlar için gerçek anlamda hiçbir ağ yolu yoktur.',
      },
      {
        title: 'Hesap yok',
        body: 'Bir aracı kullanmak için kayıt, parola veya e-posta adresi vermeye gerek yoktur.',
      },
      {
        title: 'İzleme çerezi yok',
        body: 'Hiçbir reklam veya analiz izleyicisi, gezinmenizi bir siteden diğerine takip etmez.',
      },
      {
        title: 'Reklam yok',
        body: 'Reklam ağı olmadığı için, sizin hakkınızda en ufak bir profil toplamanın hiçbir ticari nedeni yoktur.',
      },
      {
        title: 'Veri yeniden satışı yok',
        body: 'Hiçbir veriyi kimseye satmayız veya kiralamayız. Belgeleriniz bize hiç ulaşmaz, ve bunun dışında sakladığımız az sayıdaki veri — faturalama, yazışma — yalnızca bu amaca hizmet eder.',
      },
      {
        title: 'İçerik analizi yok',
        body: 'Belgelerinizin içeriği okunmaz, dizinlenmez veya herhangi bir şeyi eğitmek için kullanılmaz.',
      },
    ],
    complianceEyebrow: 'Uyumluluk',
    complianceTitle: 'Sözleşmeyle değil, yapı gereği uyumlu.',
    euLawTitle: 'GDPR (Avrupa Birliği)',
    euLawBody:
      'GDPR, kişisel verilerin toplanmasını ve işlenmesini düzenler. Araçlarımızla işlediğiniz belgeler söz konusu olduğunda, VellumPDF hiçbir şey toplamaz: bunlar cihazınızdan asla çıkmaz, dolayısıyla sunucuda korunacak hiçbir şey ve bir veri ihlali durumunda sızabilecek hiçbir şey yoktur. Bunun dışında işlediğimiz az sayıdaki veri — faturalama, yazışma, barındırma kayıtları — aşağıda ayrıntılı olarak açıklanmıştır.',
    chLawTitle: 'nLPD (İsviçre)',
    chLawBody:
      'Revize edilmiş İsviçre veri koruma yasası aynı titizlik gerekliliklerini getirir. Araçlar tarafından işlenen belgeler söz konusu olduğunda, yanıtımız açıktır: hangi araç kullanılırsa kullanılsın, hiçbiri altyapımıza ulaşmaz. Geri kalanı için — bir lisans satın alma, e-postalar, sitenin barındırılması — yalnızca kesinlikle gerekli asgari düzeyi işleriz, aşağıdaki bölümde ayrıntılandırılmıştır.',
    adaptedTitle: 'En hassas belgelere uygun',
    adaptedBody:
      'Bu mimari teknik bir ayrıntı değildir: VellumPDF’i, sıradan bir çevrimiçi paketin kullanılmaması gereken yerlerde kullanmanıza olanak tanıyan şey budur.',
    sensitiveDocs: [
      'Sözleşmeler ve hukuki belgeler',
      'Maaş bordroları ve muhasebe belgeleri',
      'Tıbbi kayıtlar ve sonuçlar',
    ],
    processing: {
      eyebrow: 'Şeffaflık',
      title: 'Yine de işlediğimiz şey.',
      intro:
        '«Cihazınızdan hiçbir şey çıkmaz» vaadi, araçlar tarafından işlenen belgeler için geçerlidir. Bunun dışında, üç durum bizi kişisel veri saklamaya götürür — hiçbir şeyi saklamadan işte bunlar.',
      items: [
        {
          title: 'Bir Cabinet lisansının satın alınması',
          body: 'Ödeme, Stripe Payments Europe, Limited (İrlanda) tarafından işlenir. Stripe’tan, faturayı ve beyanı düzenlemek için gerekli faturalama verilerini — büro adı, e-posta adresi, ödenen tutar — alırız. Bunları İsviçre muhasebe hukukunun gerektirdiği süre boyunca saklarız.',
        },
        {
          title: 'contact@vellumpdf.ch adresine gönderilen e-postalar',
          body: 'Bize yazarsanız, mesajınızı ve adresinizi talebinizi işlemek ve yazışmalarımızı sürdürmek için gerekli süre boyunca saklarız. Bunlarla başka hiçbir şey yapılmaz.',
        },
        {
          title: 'Barındırma sağlayıcısının teknik kayıtları',
          body: 'Site, Vercel Inc. (Amerika Birleşik Devletleri) tarafından barındırılmaktadır. Her barındırma sağlayıcısı gibi, Vercel her ziyarette IP adresinizi içeren teknik kayıtlar tutar. Bu kayıtlar sitenin güvenliği ve işleyişi için kullanılır; sizi tanımlamak için kullanmayız. Aynı sağlayıcı bize, hiçbir çerez veya kalıcı tanımlayıcı olmadan, kimseyi bir siteden diğerine takip etmeyen ve belgelerinizin adını veya içeriğini hiçbir zaman ilgilendirmeyen toplu bir ziyaretçi ölçümü sunar (görüntülenen sayfalar, kullanılan araç, ülke, cihaz türü).',
        },
      ],
      controllerTitle: 'Veri sorumlusu ve haklarınız',
      controllerIntro: 'Bu verilerin işlenmesinden sorumlu kişi şudur:',
      rightsBody:
        'Revize edilmiş nLPD uyarınca — ve Avrupa Birliği’ndeyseniz GDPR uyarınca — sizi ilgilendiren verilere erişim, düzeltme veya silinmelerini yukarıda belirtilen e-posta adresine yazarak talep edebilirsiniz. Yazılı olarak yanıtlarız.',
    },
    ctaTitle: 'Şimdi, kendiniz doğrulayın.',
    ctaSubtitle: 'Yanında Ağ sekmesi açık olarak herhangi bir aracı açın ve sessizliği gözlemleyin.',
    ctaButton: 'Araçları keşfet',
  },
  id: {
    badge: 'Privasi',
    h1Line1: 'Dokumen Anda tidak',
    h1Line2: 'menjadi urusan kami.',
    heroSubtitle:
      'VellumPDF adalah paket PDF yang privasinya bukan janji komersial, melainkan ketidakmungkinan teknis untuk melakukannya dengan cara lain.',
    mechanicsEyebrow: 'Mekanismenya',
    mechanicsTitle: 'Bagaimana ini bisa terjadi.',
    mechanicsP1:
      'Setiap alat VellumPDF ditulis dalam JavaScript dan WebAssembly, dua bahasa yang dapat dijalankan sendiri oleh peramban Anda, tanpa mengirim apa pun keluar. Saat Anda membuka sebuah alat, programlah yang berpindah kepada Anda, bukan sebaliknya.',
    mechanicsP2:
      'Dalam praktiknya: saat Anda mengunggah PDF, prosesor komputer Anda sendirilah yang membaca, mengubah, dan menyusun ulangnya. Tidak ada server VellumPDF yang terlibat dalam operasi ini, dengan alasan sederhana bahwa tidak ada yang perlu dilakukannya di sana. Tutup tab, dan semuanya kembali seolah tidak terjadi apa-apa: tidak ada yang disimpan, tidak ada yang dikirim.',
    proof: {
      title: 'Buktinya dalam 10 detik',
      intro:
        'Tidak ingin memercayai kata-kata kami begitu saja? Periksa sendiri, tidak diperlukan keahlian teknis apa pun.',
      step1Pre: 'Buka alat pengembang peramban Anda (tombol',
      step1Post: ').',
      step2Pre: 'Klik tab',
      step2Badge: 'Network',
      step2Post: '(atau «Jaringan»).',
      step3: 'Proses PDF dengan alat VellumPDF mana pun.',
      step4Pre: 'Periksa',
      step4Post:
        'bahwa tidak ada permintaan yang keluar bersama berkas Anda — daftar tetap kosong selama seluruh proses.',
      sourcePre: 'Anda juga dapat membaca kodenya alih-alih memercayai kata-kata kami: mesin pemrosesan dipublikasikan di bawah lisensi MIT, di ',
      sourceLink: 'github.com/mabebakatala-cmyk/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Pengecualian pertama, dinyatakan secara terbuka: model asisten dan pengenalan teks',
      assistantBody: 'Asisten PDF lokal memerlukan model bahasa. Pada penggunaan pertama, dan hanya setelah Anda mengklik «Unduh model», peramban Anda mengunduhnya dari huggingface.co, dan mesin eksekusinya dari raw.githubusercontent.com (sekitar 850 MB, atau 2,2 GB untuk versi yang lebih akurat), lalu menyimpannya di tembolok. Unduhan ini hanya satu arah: tidak ada bagian dokumen Anda yang keluar. Indikator jaringan menunjukkannya pada baris terpisah, dan sebuah tombol menghapus model dari perangkat Anda.',
      ocrModelesBody: 'Pengenalan teks (OCR) mencakup bahasa-bahasa situs ini, yang modelnya disediakan sendiri oleh vellumpdf.ch. Untuk bahasa lain, pada penggunaan pertama dan setelah peringatan yang ditampilkan sebelum dimulai, peramban Anda mengunduh model bahasa itu dari raw.githubusercontent.com, tempat mesin Tesseract mempublikasikan model resminya (0,4 hingga 12 MB tergantung bahasa, 2 hingga 3 MB pada sebagian besar kasus), lalu menyimpannya di tembolok. Unduhan ini juga hanya satu arah: tidak ada bagian dokumen Anda yang keluar, dan indikator jaringan menunjukkannya pada baris terpisah. Konversi ke PDF melakukan hal yang sama dengan font dokumen berbahasa Tionghoa, Jepang, atau Korea: 10 hingga 18 MB, diunduh sekali dari repositori Google Fonts pada server yang sama dan diumumkan sebelum diklik. Menghapus data situs di peramban Anda menghapus model dan font ini.',
      transfertTitle: 'Pengecualian kedua: dua pesan transfer antar perangkat',
      transfertBody: 'Untuk transfer antar perangkat, dua pesan kecil pemasangan, yang dienkripsi di peramban Anda, melewati vellumpdf.ch (/api/relais): disimpan paling lama lima menit, lalu dihapus, dan tidak dapat dibaca oleh server kami, karena kunci dekripsinya berada dalam kode QR. Setiap perangkat juga memeriksa server STUN milik Cloudflare untuk mengetahui alamat publiknya. Berkas itu sendiri berpindah langsung dari satu perangkat ke perangkat lain dan tidak pernah melewati server kami.',
      horodatageTitle: 'Pengecualian ketiga, opsional: stempel waktu tanda tangan',
      horodatageBody: 'Jika Anda mengaktifkan stempel waktu saat menandatangani dengan sertifikat Anda, peramban Anda mengirim melalui vellumpdf.ch (/api/timestamp) sidik jari SHA-256 tanda tangan, yaitu 32 byte, ke otoritas stempel waktu milik DigiCert, yang mengembalikan token bertanggal. Tidak ada dokumen, satu halaman pun, sertifikat, maupun kata sandi Anda yang keluar; relai tidak menyimpan apa pun. Opsi ini tidak tercentang secara baku.',
    },
    guaranteesEyebrow: 'Jaminannya',
    guaranteesTitle: 'Apa yang tidak kami lakukan.',
    absences: [
      {
        title: 'Tidak ada pengiriman berkas',
        body: 'Berkas Anda tidak pernah melewati server, bahkan server kami sendiri. Secara harfiah tidak ada jalur jaringan apa pun untuknya.',
      },
      {
        title: 'Tidak ada akun',
        body: 'Tidak ada pendaftaran, tidak ada kata sandi, tidak ada alamat e-mail yang perlu diberikan untuk menggunakan sebuah alat.',
      },
      {
        title: 'Tidak ada cookie pelacak',
        body: 'Tidak ada pelacak iklan maupun analitik yang mengikuti penjelajahan Anda dari satu situs ke situs lain.',
      },
      {
        title: 'Tidak ada iklan',
        body: 'Tanpa jaringan iklan, tidak ada alasan komersial apa pun untuk mengumpulkan profil sekecil apa pun tentang Anda.',
      },
      {
        title: 'Tidak ada penjualan data',
        body: 'Kami tidak menjual maupun menyewakan data apa pun, kepada siapa pun. Dokumen Anda tidak pernah sampai kepada kami, dan sedikit data yang kami simpan di sisi lain — penagihan, korespondensi — hanya digunakan untuk itu.',
      },
      {
        title: 'Tidak ada analisis isi',
        body: 'Isi dokumen Anda tidak dibaca, tidak diindeks, maupun digunakan untuk melatih apa pun.',
      },
    ],
    complianceEyebrow: 'Kepatuhan',
    complianceTitle: 'Sesuai karena rancangan, bukan karena kontrak.',
    euLawTitle: 'RGPD (Uni Eropa)',
    euLawBody:
      'RGPD mengatur pengumpulan dan pemrosesan data pribadi. Untuk dokumen yang Anda proses dengan alat kami, VellumPDF tidak mengumpulkan apa pun: dokumen itu tidak pernah meninggalkan perangkat Anda, sehingga tidak ada yang perlu dilindungi di server maupun yang dapat bocor jika terjadi pelanggaran data. Sedikit data yang kami tangani di sisi lain — penagihan, korespondensi, log hosting — dijelaskan lebih lanjut di bawah.',
    chLawTitle: 'nLPD (Swiss)',
    chLawBody:
      'Hukum perlindungan data Swiss yang direvisi menetapkan persyaratan ketat yang sama. Untuk dokumen yang diproses oleh alat-alat ini, jawaban kami tegas: tidak satu pun pernah sampai ke infrastruktur kami, apa pun alat yang digunakan. Untuk sisanya — pembelian lisensi, e-mail, hosting situs —, kami menangani seminimal mungkin, dirinci pada bagian berikutnya.',
    adaptedTitle: 'Sesuai untuk dokumen paling sensitif',
    adaptedBody:
      'Arsitektur ini bukan sekadar detail teknis: inilah yang memungkinkan VellumPDF digunakan di tempat yang seharusnya tidak digunakan paket daring biasa.',
    sensitiveDocs: [
      'Kontrak dan dokumen hukum',
      'Slip gaji dan dokumen akuntansi',
      'Rekam medis dan hasil pemeriksaan',
    ],
    processing: {
      eyebrow: 'Transparansi',
      title: 'Apa yang kami tangani, meski begitu.',
      intro:
        'Janji bahwa «tidak ada yang keluar dari perangkat Anda» berlaku untuk dokumen yang diproses oleh alat-alat ini. Di sekitarnya, ada tiga situasi yang membuat kami menyimpan data pribadi — berikut penjelasannya, tanpa berbelit-belit.',
      items: [
        {
          title: 'Pembelian lisensi Cabinet',
          body: 'Pembayaran diproses oleh Stripe Payments Europe, Limited (Irlandia). Kami menerima dari Stripe data penagihan — nama kantor, alamat e-mail, jumlah yang dibayarkan — yang diperlukan untuk menerbitkan faktur dan pernyataan. Kami menyimpannya selama jangka waktu yang disyaratkan hukum akuntansi Swiss.',
        },
        {
          title: 'E-mail yang dikirim ke contact@vellumpdf.ch',
          body: 'Jika Anda menulis kepada kami, kami menyimpan pesan dan alamat Anda selama diperlukan untuk menangani permintaan Anda dan melanjutkan percakapan kami. Tidak ada hal lain yang dilakukan dengan data itu.',
        },
        {
          title: 'Log teknis penyedia hosting',
          body: 'Situs ini dihosting oleh Vercel Inc. (Amerika Serikat). Seperti semua penyedia hosting, Vercel mencatat pada setiap kunjungan log teknis yang mencakup alamat IP Anda. Log ini digunakan untuk keamanan dan operasional situs; kami tidak menggunakannya untuk mengidentifikasi Anda. Penyedia yang sama menawarkan kepada kami pengukuran audiens agregat (halaman yang dilihat, alat yang digunakan, negara, jenis perangkat), tanpa cookie maupun pengenal persisten, yang tidak mengikuti siapa pun dari satu situs ke situs lain dan tidak pernah menyangkut nama maupun isi dokumen Anda.',
        },
      ],
      controllerTitle: 'Penanggung jawab pemrosesan dan hak Anda',
      controllerIntro: 'Penanggung jawab pemrosesan data ini adalah:',
      rightsBody:
        'Sesuai nLPD yang direvisi — dan RGPD jika Anda berada di Uni Eropa — Anda dapat meminta akses ke data yang menyangkut Anda, perbaikan, atau penghapusannya, dengan menulis ke alamat e-mail yang tercantum di atas. Kami merespons secara tertulis.',
    },
    ctaTitle: 'Periksa sendiri, sekarang juga.',
    ctaSubtitle: 'Buka alat apa pun, dengan tab Network di sampingnya, dan perhatikan keheningannya.',
    ctaButton: 'Jelajahi alat-alatnya',
  },
  nl: {
    badge: 'Privacy',
    h1Line1: 'Uw documenten gaan',
    h1Line2: 'ons niets aan.',
    heroSubtitle:
      'VellumPDF is een PDF-suite waarin privacy geen commerciële belofte is, maar een technische onmogelijkheid om het anders te doen.',
    mechanicsEyebrow: 'Het mechanisme',
    mechanicsTitle: 'Hoe dat mogelijk is.',
    mechanicsP1:
      'Elke tool van VellumPDF is geschreven in JavaScript en WebAssembly, twee talen die uw browser zelfstandig kan uitvoeren, zonder iets naar buiten te sturen. Wanneer u een tool opent, is het het programma dat naar u toe reist, nooit andersom.',
    mechanicsP2:
      'In de praktijk: wanneer u een PDF neerzet, is het de processor van uw eigen computer die hem leest, wijzigt en opnieuw samenstelt. Geen enkele server van VellumPDF neemt deel aan die bewerking, om de eenvoudige reden dat hij daar niets te zoeken heeft. Sluit het tabblad, en alles wordt weer alsof er niets is gebeurd: er is niets bewaard, niets verzonden.',
    proof: {
      title: 'Het bewijs in 10 seconden',
      intro:
        'Wilt u ons niet op ons woord geloven? Controleer het zelf, geen enkele technische kennis is nodig.',
      step1Pre: 'Open de ontwikkelaarstools van uw browser (toets',
      step1Post: ').',
      step2Pre: 'Klik op het tabblad',
      step2Badge: 'Netwerk',
      step2Post: '(of «Network»).',
      step3: 'Verwerk een PDF met een willekeurige tool van VellumPDF.',
      step4Pre: 'Controleer',
      step4Post:
        'dat er geen enkel verzoek vertrekt met uw bestand — de lijst blijft stil tijdens de hele verwerking.',
      sourcePre: 'U kunt ook de code lezen in plaats van ons op ons woord te geloven: de verwerkingsengine is gepubliceerd onder MIT-licentie, op ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Eén verklaarde eerste uitzondering: de modellen van de assistent en de tekstherkenning',
      assistantBody: 'De lokale PDF-assistent heeft een taalmodel nodig. Bij het eerste gebruik, en pas nadat u op «Model downloaden» heeft geklikt, haalt uw browser dit op van huggingface.co, en de uitvoeringsengine van raw.githubusercontent.com (ongeveer 850 MB, of 2,2 GB voor de nauwkeurigste versie), en slaat het daarna op in de cache. Die download gaat maar één kant op: er verlaat niets van uw document. De netwerkindicator toont dit op een aparte regel, en een knop verwijdert het model van uw apparaat.',
      ocrModelesBody: 'Tekstherkenning (OCR) omvat de talen van de site, waarvan vellumpdf.ch de modellen zelf aanbiedt. Voor een andere taal downloadt uw browser bij het eerste gebruik en na de melding die vooraf wordt getoond, het model van die taal van raw.githubusercontent.com, waar de Tesseract-engine zijn officiële modellen publiceert (0,4 tot 12 MB afhankelijk van de taal, meestal 2 tot 3 MB), en slaat het daarna op in de cache. Ook die download gaat maar één kant op: er verlaat niets van uw document, en de netwerkindicator toont dit op een aparte regel. PDF-conversies doen hetzelfde met het lettertype van een Chinees, Japans of Koreaans document: 10 tot 18 MB, eenmalig gedownload van de Google Fonts-repository op dezelfde server en vooraf aangekondigd vóór het klikken. Het wissen van de sitegegevens in uw browser verwijdert deze modellen en lettertypen.',
      transfertTitle: 'Een tweede uitzondering: de twee berichten van de overdracht tussen apparaten',
      transfertBody: 'Voor de overdracht tussen apparaten passeren twee kleine koppelingsberichten, versleuteld in uw browser, via vellumpdf.ch (/api/relais): ze worden hoogstens vijf minuten bewaard, daarna gewist, en zijn onleesbaar voor onze server, aangezien de decryptiesleutel in de QR-code zit. Elk apparaat raadpleegt ook een STUN-server van Cloudflare om zijn openbare adres te kennen. De bestanden zelf gaan rechtstreeks van het ene apparaat naar het andere en passeren nooit onze servers.',
      horodatageTitle: 'Een derde, optionele uitzondering: het tijdstempel van een handtekening',
      horodatageBody: 'Als u het tijdstempel aanvinkt bij het ondertekenen met uw certificaat, stuurt uw browser via vellumpdf.ch (/api/timestamp) de SHA-256-vingerafdruk van de handtekening, dus 32 bytes, naar de tijdstempelautoriteit van DigiCert, die een gedateerd token teruggeeft. Er verlaat noch het document, noch een pagina, noch uw certificaat, noch uw wachtwoord; de relay bewaart niets. De optie staat standaard uit.',
    },
    guaranteesEyebrow: 'De garanties',
    guaranteesTitle: 'Wat wij niet doen.',
    absences: [
      {
        title: 'Geen enkele verzending van bestanden',
        body: 'Uw bestanden passeren nooit een server, zelfs niet de onze. Er bestaat letterlijk geen enkel netwerkpad voor hen.',
      },
      {
        title: 'Geen enkel account',
        body: 'Geen registratie, geen wachtwoord, geen e-mailadres nodig om een tool te gebruiken.',
      },
      {
        title: 'Geen enkele trackingcookie',
        body: 'Geen enkele reclame- of analysetracker volgt uw navigatie van de ene site naar de andere.',
      },
      {
        title: 'Geen enkele reclame',
        body: 'Zonder advertentienetwerk is er geen enkele commerciële reden om ook maar het kleinste profiel over u te verzamelen.',
      },
      {
        title: 'Geen enkele doorverkoop van gegevens',
        body: 'Wij verkopen of verhuren geen enkel gegeven, aan wie dan ook. Uw documenten bereiken ons nooit, en de weinige gegevens die wij daarnaast bewaren — facturatie, correspondentie — dienen alleen daarvoor.',
      },
      {
        title: 'Geen enkele analyse van de inhoud',
        body: 'De inhoud van uw documenten wordt niet gelezen, niet geïndexeerd, en niet gebruikt om wat dan ook te trainen.',
      },
    ],
    complianceEyebrow: 'Naleving',
    complianceTitle: 'Conform door constructie, niet door contract.',
    euLawTitle: 'AVG (Europese Unie)',
    euLawBody:
      'De AVG regelt het verzamelen en verwerken van persoonsgegevens. Wat de documenten betreft die u met onze tools verwerkt, verzamelt VellumPDF niets: ze verlaten nooit uw apparaat, dus er is niets te beschermen op de server en niets dat kan lekken bij een datalek. De weinige gegevens die wij daarnaast verwerken — facturatie, correspondentie, hostinglogs — staan hieronder beschreven.',
    chLawTitle: 'nLPD (Zwitserland)',
    chLawBody:
      'De herziene Zwitserse wet op gegevensbescherming legt dezelfde strenge eisen op. Wat de documenten betreft die door de tools worden verwerkt, is ons antwoord ondubbelzinnig: geen enkel document bereikt ooit onze infrastructuur, welke tool ook wordt gebruikt. Voor de rest — aankoop van een licentie, e-mails, hosting van de site — verwerken wij het strikte minimum, gedetailleerd in de volgende sectie.',
    adaptedTitle: 'Geschikt voor de gevoeligste documenten',
    adaptedBody:
      'Deze architectuur is geen technisch detail: het is wat het mogelijk maakt om VellumPDF te gebruiken waar een gewone online suite niet zou moeten worden gebruikt.',
    sensitiveDocs: [
      'Contracten en juridische documenten',
      'Loonstroken en boekhoudkundige documenten',
      'Medische dossiers en resultaten',
    ],
    processing: {
      eyebrow: 'Transparantie',
      title: 'Wat wij toch verwerken.',
      intro:
        'De belofte dat «niets uw apparaat verlaat» geldt voor de documenten die door de tools worden verwerkt. Daaromheen brengen drie situaties ons ertoe persoonsgegevens te bewaren — hier zijn ze, zonder omwegen.',
      items: [
        {
          title: 'Aankoop van een Cabinet-licentie',
          body: 'De betaling wordt verwerkt door Stripe Payments Europe, Limited (Ierland). Wij ontvangen van Stripe de facturatiegegevens — naam van het kantoor, e-mailadres, betaald bedrag — die nodig zijn om de factuur en de aangifte op te stellen. Wij bewaren ze gedurende de termijn die het Zwitserse boekhoudrecht voorschrijft.',
        },
        {
          title: 'E-mails verzonden naar contact@vellumpdf.ch',
          body: 'Als u ons schrijft, bewaren wij uw bericht en uw adres gedurende de tijd die nodig is om uw verzoek te behandelen en onze gesprekken voort te zetten. Er wordt verder niets mee gedaan.',
        },
        {
          title: 'Technische logs van de hostingprovider',
          body: 'De site wordt gehost door Vercel Inc. (Verenigde Staten). Zoals elke hostingprovider registreert Vercel bij elk bezoek technische logs die uw IP-adres bevatten. Deze logs dienen voor de beveiliging en werking van de site; wij gebruiken ze niet om u te identificeren. Dezelfde hostingprovider biedt ons een geaggregeerde bezoekersmeting (bekeken pagina’s, gebruikte tool, land, apparaattype), zonder cookie of permanente identificator, die niemand van de ene site naar de andere volgt en nooit betrekking heeft op de naam of de inhoud van uw documenten.',
        },
      ],
      controllerTitle: 'Verwerkingsverantwoordelijke en uw rechten',
      controllerIntro: 'De verwerkingsverantwoordelijke voor deze gegevens is:',
      rightsBody:
        'Conform de herziene nLPD — en de AVG wanneer u zich in de Europese Unie bevindt — kunt u toegang vragen tot de gegevens die op u betrekking hebben, de rectificatie of de verwijdering ervan, door te schrijven naar het hierboven vermelde e-mailadres. Wij antwoorden schriftelijk.',
    },
    ctaTitle: 'Controleer het zelf, meteen.',
    ctaSubtitle: 'Open een willekeurige tool, met het tabblad Netwerk ernaast, en observeer de stilte.',
    ctaButton: 'Ontdek de tools',
  },
  vi: {
    badge: 'Quyền riêng tư',
    h1Line1: 'Tài liệu của bạn không',
    h1Line2: 'liên quan gì đến chúng tôi.',
    heroSubtitle:
      'VellumPDF là một bộ công cụ PDF nơi quyền riêng tư không phải là một lời hứa marketing, mà là một điều không thể làm khác về mặt kỹ thuật.',
    mechanicsEyebrow: 'Cơ chế hoạt động',
    mechanicsTitle: 'Làm sao có thể làm được điều đó.',
    mechanicsP1:
      'Mỗi công cụ của VellumPDF được viết bằng JavaScript và WebAssembly, hai ngôn ngữ mà trình duyệt của bạn tự thực thi được, không gửi bất cứ thứ gì ra bên ngoài. Khi bạn mở một công cụ, chính chương trình di chuyển đến với bạn, chứ không bao giờ ngược lại.',
    mechanicsP2:
      'Cụ thể là: khi bạn thả một tệp PDF vào, chính bộ xử lý của máy tính bạn đọc, chỉnh sửa và ghép lại tệp đó. Không máy chủ nào của VellumPDF tham gia vào thao tác này, đơn giản vì nó không có gì để làm ở đó. Đóng tab lại, và mọi thứ trở về như chưa từng có gì xảy ra: không gì được lưu giữ, không gì được truyền đi.',
    proof: {
      title: 'Bằng chứng trong 10 giây',
      intro:
        'Không muốn chỉ tin vào lời chúng tôi nói? Hãy tự kiểm chứng, không cần kỹ năng kỹ thuật nào cả.',
      step1Pre: 'Mở công cụ dành cho nhà phát triển của trình duyệt (phím',
      step1Post: ').',
      step2Pre: 'Nhấp vào tab',
      step2Badge: 'Mạng',
      step2Post: '(hay « Network »).',
      step3: 'Xử lý một tệp PDF với bất kỳ công cụ nào của VellumPDF.',
      step4Pre: 'Hãy quan sát',
      step4Post:
        'rằng không có yêu cầu nào rời đi cùng tệp của bạn — danh sách vẫn im lặng suốt quá trình xử lý.',
      sourcePre: 'Bạn cũng có thể đọc mã nguồn thay vì chỉ tin vào lời chúng tôi nói: bộ máy xử lý được công bố theo giấy phép MIT, tại ',
      sourceLink: 'github.com/dogbe-multisystem/vellum-engine',
      sourcePost: '.',
      assistantTitle: 'Một ngoại lệ đầu tiên, được công bố rõ ràng: mô hình của trợ lý và của tính năng nhận diện văn bản',
      assistantBody: 'Trợ lý PDF cục bộ cần một mô hình ngôn ngữ. Ở lần sử dụng đầu tiên, và chỉ sau khi bạn nhấp vào « Tải mô hình », trình duyệt của bạn sẽ tải mô hình đó từ huggingface.co, cùng bộ thực thi của nó từ raw.githubusercontent.com (khoảng 850 MB, hoặc 2,2 GB cho phiên bản chính xác hơn), rồi giữ lại trong bộ nhớ đệm. Việc tải này chỉ diễn ra một chiều: không có gì từ tài liệu của bạn được gửi đi. Bảng theo dõi mạng hiển thị việc này trên một dòng riêng, và một nút bấm cho phép xóa mô hình khỏi thiết bị của bạn.',
      ocrModelesBody: 'Tính năng nhận diện văn bản (OCR) bao gồm các ngôn ngữ của trang, với mô hình do chính vellumpdf.ch cung cấp. Với một ngôn ngữ khác, ở lần sử dụng đầu tiên và sau thông báo hiện ra trước khi bắt đầu, trình duyệt của bạn sẽ tải mô hình của ngôn ngữ đó từ raw.githubusercontent.com, nơi bộ máy Tesseract công bố các mô hình chính thức của mình (từ 0,4 đến 12 MB tùy ngôn ngữ, phần lớn là 2 đến 3 MB), rồi giữ lại trong bộ nhớ đệm. Việc tải này cũng chỉ diễn ra một chiều: không có gì từ tài liệu của bạn được gửi đi, và bảng theo dõi mạng hiển thị việc này trên một dòng riêng. Các thao tác chuyển đổi sang PDF cũng làm tương tự với phông chữ của một tài liệu tiếng Trung, tiếng Nhật hoặc tiếng Hàn: từ 10 đến 18 MB, được tải một lần từ kho Google Fonts trên cùng máy chủ và được thông báo trước khi bạn nhấp. Xóa dữ liệu trang web trong trình duyệt sẽ xóa các mô hình và phông chữ này.',
      transfertTitle: 'Một ngoại lệ thứ hai: hai thông điệp của tính năng chuyển giữa các thiết bị',
      transfertBody: 'Đối với việc chuyển tệp giữa các thiết bị, hai thông điệp nhỏ dùng để kết nối, đã được mã hóa ngay trong trình duyệt của bạn, đi qua vellumpdf.ch (/api/relais): chúng được giữ lại tối đa năm phút rồi bị xóa, và không thể đọc được đối với máy chủ của chúng tôi vì khóa giải mã vẫn nằm trong mã QR. Mỗi thiết bị cũng hỏi một máy chủ STUN của Cloudflare để biết địa chỉ công khai của mình. Bản thân các tệp đi trực tiếp từ thiết bị này sang thiết bị kia và không bao giờ đi qua máy chủ của chúng tôi.',
      horodatageTitle: 'Một ngoại lệ thứ ba, không bắt buộc: đóng dấu thời gian cho chữ ký',
      horodatageBody: 'Nếu bạn chọn đóng dấu thời gian khi ký bằng chứng chỉ của mình, trình duyệt của bạn sẽ gửi qua vellumpdf.ch (/api/timestamp) mã băm SHA-256 của chữ ký, tức 32 byte, đến cơ quan đóng dấu thời gian của DigiCert, nơi trả về một mã thông báo có ghi ngày. Không tài liệu, không trang nào, không chứng chỉ, cũng không mật khẩu của bạn được gửi đi; bộ chuyển tiếp không giữ lại gì cả. Tùy chọn này mặc định không được chọn.',
    },
    guaranteesEyebrow: 'Các cam kết',
    guaranteesTitle: 'Những gì chúng tôi không làm.',
    absences: [
      {
        title: 'Không tải lên',
        body: 'Tệp của bạn không bao giờ đi qua bất kỳ máy chủ nào, kể cả máy chủ của chúng tôi. Về mặt kỹ thuật không hề tồn tại đường truyền mạng nào cho chúng.',
      },
      {
        title: 'Không tài khoản',
        body: 'Không cần đăng ký, không mật khẩu, không cần cung cấp địa chỉ email để sử dụng một công cụ.',
      },
      {
        title: 'Không cookie theo dõi',
        body: 'Không có công cụ theo dõi quảng cáo hay phân tích nào giám sát việc bạn duyệt web từ trang này sang trang khác.',
      },
      {
        title: 'Không quảng cáo',
        body: 'Không có mạng lưới quảng cáo, nên không có lý do thương mại nào để thu thập dù chỉ một hồ sơ nhỏ về bạn.',
      },
      {
        title: 'Không bán lại dữ liệu',
        body: 'Chúng tôi không bán cũng không cho thuê bất kỳ dữ liệu nào, cho bất kỳ ai. Tài liệu của bạn không bao giờ đến với chúng tôi, và số ít dữ liệu chúng tôi giữ ở nơi khác — hóa đơn, thư từ trao đổi — chỉ phục vụ đúng mục đích đó.',
      },
      {
        title: 'Không phân tích nội dung',
        body: 'Nội dung tài liệu của bạn không được đọc, không được lập chỉ mục, cũng không được dùng để huấn luyện bất cứ thứ gì.',
      },
    ],
    complianceEyebrow: 'Tuân thủ pháp luật',
    complianceTitle: 'Tuân thủ nhờ cấu trúc, không phải nhờ hợp đồng.',
    euLawTitle: 'GDPR (Liên minh châu Âu)',
    euLawBody:
      'GDPR điều chỉnh việc thu thập và xử lý dữ liệu cá nhân. Đối với các tài liệu bạn xử lý bằng công cụ của chúng tôi, VellumPDF không thu thập gì cả: chúng không bao giờ rời khỏi thiết bị của bạn, nên không có gì cần bảo vệ ở phía máy chủ, cũng không có gì có thể bị rò rỉ nếu xảy ra sự cố. Số ít dữ liệu chúng tôi xử lý ở nơi khác — hóa đơn, thư từ trao đổi, nhật ký lưu trữ — được mô tả bên dưới.',
    chLawTitle: 'nLPD (Thụy Sĩ)',
    chLawBody:
      'Luật bảo vệ dữ liệu sửa đổi của Thụy Sĩ đặt ra những yêu cầu chặt chẽ tương tự. Về các tài liệu được xử lý bằng công cụ, câu trả lời của chúng tôi rất rõ ràng: không tài liệu nào trong số đó từng chạm đến hạ tầng của chúng tôi, dù bạn dùng công cụ nào. Đối với phần còn lại — mua giấy phép, email, lưu trữ trang web — chúng tôi chỉ xử lý mức tối thiểu cần thiết, được trình bày chi tiết ở phần tiếp theo.',
    adaptedTitle: 'Phù hợp với những tài liệu nhạy cảm nhất',
    adaptedBody:
      'Kiến trúc này không phải là một chi tiết kỹ thuật: đó chính là điều khiến VellumPDF có thể được sử dụng ở những nơi mà một bộ công cụ trực tuyến thông thường lẽ ra không nên được dùng.',
    sensitiveDocs: [
      'Hợp đồng và văn bản pháp lý',
      'Phiếu lương và tài liệu kế toán',
      'Hồ sơ và kết quả y tế',
    ],
    processing: {
      eyebrow: 'Minh bạch',
      title: 'Những gì chúng tôi vẫn xử lý.',
      intro:
        'Lời hứa « không gì rời khỏi thiết bị của bạn » áp dụng cho các tài liệu được xử lý bằng công cụ. Xung quanh đó, có ba tình huống khiến chúng tôi phải giữ dữ liệu cá nhân — dưới đây là các tình huống đó, không vòng vo.',
      items: [
        {
          title: 'Mua giấy phép Cabinet',
          body: 'Việc thanh toán được xử lý bởi Stripe Payments Europe, Limited (Ireland). Chúng tôi nhận từ Stripe các dữ liệu hóa đơn — tên tổ chức, địa chỉ email, số tiền đã thanh toán — cần thiết để lập hóa đơn và giấy xác nhận. Chúng tôi lưu giữ chúng trong thời gian mà luật kế toán Thụy Sĩ yêu cầu.',
        },
        {
          title: 'Email gửi đến contact@vellumpdf.ch',
          body: 'Nếu bạn viết thư cho chúng tôi, chúng tôi lưu giữ tin nhắn và địa chỉ của bạn trong thời gian cần thiết để xử lý yêu cầu và theo dõi trao đổi giữa hai bên. Không có gì khác được làm với chúng.',
        },
        {
          title: 'Nhật ký kỹ thuật của nhà cung cấp lưu trữ',
          body: 'Trang web được lưu trữ bởi Vercel Inc. (Hoa Kỳ). Như mọi nhà cung cấp lưu trữ khác, Vercel ghi lại nhật ký kỹ thuật ở mỗi lượt truy cập, trong đó có địa chỉ IP của bạn. Các nhật ký này phục vụ cho việc bảo mật và vận hành trang web; chúng tôi không dùng chúng để nhận diện bạn. Cùng nhà cung cấp này cho chúng tôi số liệu thống kê lượng truy cập tổng hợp (số lượt xem trang, công cụ được dùng, quốc gia, loại thiết bị), không có cookie hay mã định danh lâu dài, không theo dõi bất kỳ ai từ trang này sang trang khác và không bao giờ liên quan đến tên hay nội dung tài liệu của bạn.',
        },
      ],
      controllerTitle: 'Đơn vị chịu trách nhiệm xử lý và các quyền của bạn',
      controllerIntro: 'Đơn vị chịu trách nhiệm xử lý các dữ liệu này là:',
      rightsBody:
        'Theo luật nLPD sửa đổi — và GDPR khi bạn ở trong Liên minh châu Âu — bạn có thể yêu cầu truy cập vào dữ liệu liên quan đến mình, yêu cầu chỉnh sửa hoặc xóa dữ liệu đó, bằng cách viết thư đến địa chỉ email nêu trên. Chúng tôi trả lời bằng văn bản.',
    },
    ctaTitle: 'Hãy tự kiểm chứng ngay bây giờ.',
    ctaSubtitle: 'Mở bất kỳ công cụ nào, mở tab Mạng bên cạnh, và quan sát sự im lặng đó.',
    ctaButton: 'Khám phá các công cụ',
  },
}

export default function Privacy() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]

  return (
    <>
      {/* En-tête */}
      <section className="ink-texture bg-ink-900">
        <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center md:py-28">
          <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-1.5 text-xs font-medium text-gold-300">
            <Lock className="size-3.5" />
            {t.badge}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-vellum-50 md:text-6xl">
            {t.h1Line1}
            <br />
            <span className="text-gold-300">{t.h1Line2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-vellum-300">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Comment c'est possible */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
        <SectionEyebrow>{t.mechanicsEyebrow}</SectionEyebrow>
        <SectionTitle>{t.mechanicsTitle}</SectionTitle>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
          <p>{t.mechanicsP1}</p>
          <p>{t.mechanicsP2}</p>
        </div>

        {/* Cible du lien « Vérifiez vous-même » du témoin réseau affiché sous
            chaque résultat d'outil (tool-ui.tsx). */}
        <div
          id="verifier"
          className="mt-10 scroll-mt-24 rounded-3xl border-2 border-gold-300/40 bg-vellum-100 p-8 shadow-card"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
              <Terminal className="size-5" />
            </span>
            <h3 className="font-display text-lg font-semibold text-ink-900">
              {t.proof.title}
            </h3>
          </div>
          <p className="mt-3 text-sm text-ink-500">{t.proof.intro}</p>
          <ol className="mt-5 space-y-3 text-sm text-ink-800">
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                1
              </span>
              <span className="inline-flex flex-wrap items-center gap-1.5">
                {t.proof.step1Pre}
                <kbd className="rounded-md bg-white px-1.5 py-0.5 font-sans text-xs shadow-card">F12</kbd>
                {t.proof.step1Post}
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                2
              </span>
              <span className="inline-flex flex-wrap items-center gap-1.5">
                {t.proof.step2Pre}
                <span className="inline-flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 font-medium shadow-card">
                  <Network className="size-3.5 text-gold-500" /> {t.proof.step2Badge}
                </span>
                {t.proof.step2Post}
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                3
              </span>
              <span>{t.proof.step3}</span>
            </li>
            <li className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-vellum-50">
                4
              </span>
              <span className="inline-flex flex-wrap items-center gap-1.5">
                {t.proof.step4Pre}
                <Search className="size-3.5 text-gold-500" />
                {t.proof.step4Post}
              </span>
            </li>
          </ol>
          <p className="mt-5 text-sm text-ink-500">
            {t.proof.sourcePre}
            <a
              href="https://github.com/dogbe-multisystem/vellum-engine"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-800 underline decoration-ink-900/30 underline-offset-4 hover:decoration-ink-900"
            >
              {t.proof.sourceLink}
            </a>
            {t.proof.sourcePost}
          </p>
          <div className="mt-5 border-t border-ink-900/10 pt-5">
            <p className="text-sm font-semibold text-ink-900">{t.proof.assistantTitle}</p>
            <p className="mt-1 text-sm text-ink-500">{t.proof.assistantBody}</p>
            <p className="mt-2 text-sm text-ink-500">{t.proof.ocrModelesBody}</p>
          </div>
          <div className="mt-5 border-t border-ink-900/10 pt-5">
            <p className="text-sm font-semibold text-ink-900">{t.proof.transfertTitle}</p>
            <p className="mt-1 text-sm text-ink-500">{t.proof.transfertBody}</p>
          </div>
          <div className="mt-5 border-t border-ink-900/10 pt-5">
            <p className="text-sm font-semibold text-ink-900">{t.proof.horodatageTitle}</p>
            <p className="mt-1 text-sm text-ink-500">{t.proof.horodatageBody}</p>
          </div>
        </div>
      </section>

      {/* Ce que nous ne faisons pas */}
      <section className="border-y border-ink-900/8 bg-vellum-100/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
          <div className="mb-12 max-w-2xl">
            <SectionEyebrow>{t.guaranteesEyebrow}</SectionEyebrow>
            <SectionTitle>{t.guaranteesTitle}</SectionTitle>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.absences.map((item, i) => {
              const Icon = absenceIcons[i]
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-6 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300">
                      <Icon className="size-5" />
                    </span>
                    <Check className="size-5 text-gold-500" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Conformité par conception */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
        <div className="mb-12 max-w-2xl">
          <SectionEyebrow>{t.complianceEyebrow}</SectionEyebrow>
          <SectionTitle>{t.complianceTitle}</SectionTitle>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300">
              <Scale className="size-5" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">
              {t.euLawTitle}
            </h3>
            <p className="mt-2 leading-relaxed text-ink-500">{t.euLawBody}</p>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300">
              <Scale className="size-5" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">
              {t.chLawTitle}
            </h3>
            <p className="mt-2 leading-relaxed text-ink-500">{t.chLawBody}</p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-ink-900/10 bg-vellum-100/60 p-8">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
              <Ban className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink-900">
                {t.adaptedTitle}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-500">{t.adaptedBody}</p>
            </div>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {t.sensitiveDocs.map((label, i) => {
              const Icon = sensitiveDocIcons[i]
              return (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-medium text-ink-800 shadow-card"
                >
                  <Icon className="size-4 shrink-0 text-gold-500" />
                  {label}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Ce que nous traitons malgré tout */}
      <section className="border-y border-ink-900/8 bg-vellum-100/60">
        <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
          <SectionEyebrow>{t.processing.eyebrow}</SectionEyebrow>
          <SectionTitle>{t.processing.title}</SectionTitle>
          <p className="mt-6 text-base leading-relaxed text-ink-500">{t.processing.intro}</p>

          <div className="mt-10 space-y-4">
            {t.processing.items.map((item, i) => {
              const Icon = processingIcons[i]
              return (
                <div key={item.title} className="rounded-2xl bg-white p-6 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.body}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-10 rounded-3xl border border-ink-900/10 bg-white p-8 shadow-card">
            <h3 className="font-display text-lg font-semibold text-ink-900">
              {t.processing.controllerTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              {t.processing.controllerIntro}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-800">
              {EDITEUR.raisonSociale} — {EDITEUR.proprietaire}
              <br />
              {EDITEUR.rue}, {EDITEUR.codePostal} {EDITEUR.ville}, {EDITEUR.pays}
              <br />
              <a
                href={`mailto:${EDITEUR.email}`}
                className="underline decoration-gold-400 underline-offset-2"
              >
                {EDITEUR.email}
              </a>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">{t.processing.rightsBody}</p>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="ink-texture bg-ink-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center md:py-20">
          <h2 className="font-display text-3xl font-semibold text-vellum-50 md:text-4xl">
            {t.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-vellum-300">{t.ctaSubtitle}</p>
          <div className="mt-8">
            <LinkButton to={withLang('/outils', lang)} variant="gold">
              {t.ctaButton}
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  )
}
