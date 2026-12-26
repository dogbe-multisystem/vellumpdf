import { Link, useLocation } from 'react-router-dom'
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  PlugZap,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { LinkButton, SectionEyebrow, SectionTitle } from '../components/ui'
import { EnBref } from '../components/EnBref'
import { langFromPath, withLang, type Lang } from '../lib/i18n'

/**
 * Page « Alternatives » (/alternatives) : la comparaison que cherchent les
 * personnes qui tapent « alternative à iLovePDF » ou « Smallpdf sans
 * téléverser ». Le parti pris : jamais dénigrer — ces suites font bien leur
 * travail — mais montrer la différence d'architecture, qui est factuelle et
 * vérifiable : chez elles le fichier part sur un serveur, chez VellumPDF il
 * reste sur l'appareil. Les affirmations sur les tiers restent générales
 * (« selon l'offre », « souvent ») pour ne jamais devenir fausses quand
 * leurs grilles tarifaires bougent.
 */

interface ServiceBloc {
  id: string
  name: string
  title: string
  body: string
}

interface AltContent {
  eyebrow: string
  title: string
  intro: string
  tableTitle: string
  tableEyebrow: string
  colVellum: string
  colOthers: string
  rows: { label: string; vellum: string; others: string }[]
  servicesEyebrow: string
  servicesTitle: string
  services: ServiceBloc[]
  verify: { heading: string; body: string }
  final: {
    badge: string
    title: string
    body: string
    ctaPrimary: string
    ctaSecondary: string
  }
  mesh: { pre: string; privacyLabel: string; mid: string; otherLabel: string }
}

const content: Record<Lang, AltContent> = {
  fr: {
    eyebrow: 'Alternatives aux suites PDF en ligne',
    title: 'Les mêmes outils. Un autre chemin pour vos fichiers.',
    intro:
      'iLovePDF, Smallpdf, Adobe en ligne ou PDF24 font correctement leur travail. La différence n’est pas la qualité : c’est le trajet du document. Chez eux, votre fichier est téléversé sur un serveur, traité, puis supprimé après un délai. Chez VellumPDF, il ne part jamais : le traitement s’exécute dans votre navigateur, sur votre appareil.',
    tableEyebrow: 'La comparaison honnête',
    tableTitle: 'Ce qui change vraiment.',
    colVellum: 'VellumPDF',
    colOthers: 'Suites en ligne (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Où s’exécute le traitement',
        vellum: 'Dans votre navigateur, sur votre appareil',
        others: 'Sur leurs serveurs',
      },
      {
        label: 'Vos fichiers quittent l’appareil',
        vellum: 'Jamais',
        others: 'Oui — téléversés, puis supprimés après un délai',
      },
      {
        label: 'Compte requis',
        vellum: 'Aucun',
        others: 'Souvent, au-delà des premiers usages',
      },
      {
        label: 'Limites de la version gratuite',
        vellum: 'Aucune : ni taille, ni nombre de tâches',
        others: 'Taille et tâches par jour plafonnées, selon l’offre',
      },
      {
        label: 'Filigrane',
        vellum: 'Jamais',
        others: 'Selon l’outil et l’offre',
      },
      {
        label: 'Fonctionne hors ligne',
        vellum: 'Oui — le site s’installe comme une application',
        others: 'Non',
      },
      {
        label: 'Comment le vérifier',
        vellum: 'Coupez votre connexion : tout fonctionne encore',
        others: '—',
      },
    ],
    servicesEyebrow: 'Service par service',
    servicesTitle: 'Ce que vous cherchez, selon d’où vous venez.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternative à iLovePDF',
        body: 'iLovePDF couvre un large éventail de gestes et sa politique de confidentialité annonce la suppression des fichiers téléversés après quelques heures. Il reste que vos documents transitent par leurs serveurs — c’est précisément ce que votre registre de traitement, votre employeur ou votre déontologie peuvent interdire. VellumPDF offre les mêmes gestes courants, sans que le fichier quitte votre machine, sans compte et sans plafond journalier.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternative à Smallpdf',
        body: 'Smallpdf, société suisse elle aussi, soigne son interface et annonce une suppression rapide des fichiers traités. L’architecture reste celle du cloud : téléverser, traiter, télécharger. Si votre besoin est précisément qu’aucun tiers ne reçoive le document — contrat, bulletin de salaire, dossier médical — le traitement local de VellumPDF remplace la promesse de suppression par une absence de transmission.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat en ligne',
        title: 'Alternative à Adobe Acrobat en ligne',
        body: 'Les outils en ligne d’Acrobat s’appuient sur le cloud d’Adobe et demandent un compte pour la plupart des usages suivis. C’est cohérent avec leur écosystème d’abonnement. Pour le geste ponctuel — compresser, fusionner, convertir, signer — VellumPDF le fait gratuitement, sans compte, et le document ne rejoint aucun cloud.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternative à PDF24',
        body: 'PDF24 est gratuit et généreux, et propose aussi une application de bureau. Ses outils en ligne, eux, font transiter les fichiers par leurs serveurs. VellumPDF tient la gratuité ET le traitement local dans le navigateur, sur ordinateur comme sur téléphone, sans installation obligatoire — et fonctionne encore une fois la connexion coupée.',
      },
    ],
    verify: {
      heading: 'Ne nous croyez pas sur parole',
      body: 'Ouvrez un outil de VellumPDF, coupez le Wi-Fi, puis traitez votre fichier : tout fonctionne, parce que rien n’a besoin de partir. Aucune suite en ligne ne peut passer ce test — leur serveur est le moteur. C’est aussi ce que votre service informatique peut vérifier en deux minutes, onglet Réseau ouvert.',
    },
    final: {
      badge: 'Le geste suivant',
      title: 'Essayez sur le prochain PDF qui vous passe entre les mains.',
      body: 'Des outils PDF gratuits, sans compte, sans quota et sans filigrane. Si VellumPDF vous convainc, le meilleur relais est d’en parler autour de vous — c’est notre seul budget marketing.',
      ctaPrimary: 'Voir tous les outils',
      ctaSecondary: 'Comment c’est possible',
    },
    mesh: {
      pre: 'Pour aller plus loin : notre',
      privacyLabel: 'page Confidentialité',
      mid: ', ou la',
      otherLabel: 'fiche pour votre registre de traitement',
    },
  },
  de: {
    eyebrow: 'Alternativen zu Online-PDF-Diensten',
    title: 'Die gleichen Werkzeuge. Ein anderer Weg für Ihre Dateien.',
    intro:
      'iLovePDF, Smallpdf, Adobe online oder PDF24 machen ihre Arbeit ordentlich. Der Unterschied liegt nicht in der Qualität, sondern im Weg des Dokuments. Dort wird Ihre Datei auf einen Server hochgeladen, verarbeitet und nach einer Frist gelöscht. Bei VellumPDF verlässt sie Ihr Gerät nie: Die Verarbeitung läuft im Browser, auf Ihrem Rechner.',
    tableEyebrow: 'Der ehrliche Vergleich',
    tableTitle: 'Was sich wirklich unterscheidet.',
    colVellum: 'VellumPDF',
    colOthers: 'Online-Dienste (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Wo die Verarbeitung läuft',
        vellum: 'In Ihrem Browser, auf Ihrem Gerät',
        others: 'Auf deren Servern',
      },
      {
        label: 'Ihre Dateien verlassen das Gerät',
        vellum: 'Nie',
        others: 'Ja — hochgeladen, nach einer Frist gelöscht',
      },
      {
        label: 'Konto erforderlich',
        vellum: 'Keines',
        others: 'Oft, über die ersten Nutzungen hinaus',
      },
      {
        label: 'Grenzen der Gratisversion',
        vellum: 'Keine: weder Grösse noch Anzahl',
        others: 'Grösse und Aufgaben pro Tag begrenzt, je nach Angebot',
      },
      {
        label: 'Wasserzeichen',
        vellum: 'Nie',
        others: 'Je nach Werkzeug und Angebot',
      },
      {
        label: 'Funktioniert offline',
        vellum: 'Ja — die Website lässt sich als App installieren',
        others: 'Nein',
      },
      {
        label: 'So prüfen Sie es',
        vellum: 'Trennen Sie die Verbindung: alles läuft weiter',
        others: '—',
      },
    ],
    servicesEyebrow: 'Dienst für Dienst',
    servicesTitle: 'Was Sie suchen, je nachdem, woher Sie kommen.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternative zu iLovePDF',
        body: 'iLovePDF deckt viele Handgriffe ab, und die Datenschutzerklärung verspricht die Löschung hochgeladener Dateien nach einigen Stunden. Dennoch laufen Ihre Dokumente über deren Server — genau das können Ihr Verarbeitungsverzeichnis, Ihr Arbeitgeber oder Ihre Standesregeln untersagen. VellumPDF bietet die gleichen gängigen Handgriffe, ohne dass die Datei Ihr Gerät verlässt, ohne Konto und ohne Tageslimite.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternative zu Smallpdf',
        body: 'Smallpdf, ebenfalls ein Schweizer Unternehmen, pflegt seine Oberfläche und verspricht eine rasche Löschung der verarbeiteten Dateien. Die Architektur bleibt Cloud: hochladen, verarbeiten, herunterladen. Wenn es Ihnen genau darum geht, dass kein Dritter das Dokument erhält — Vertrag, Lohnabrechnung, Krankenakte — ersetzt VellumPDFs lokale Verarbeitung das Löschversprechen durch das Ausbleiben jeder Übertragung.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat online',
        title: 'Alternative zu Adobe Acrobat online',
        body: 'Die Online-Werkzeuge von Acrobat stützen sich auf die Adobe-Cloud und verlangen für die meisten wiederholten Nutzungen ein Konto — stimmig für dieses Abo-Ökosystem. Für den einzelnen Handgriff — komprimieren, zusammenfügen, umwandeln, signieren — erledigt VellumPDF das gratis, ohne Konto, und das Dokument landet in keiner Cloud.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternative zu PDF24',
        body: 'PDF24 ist gratis und grosszügig und bietet auch eine Desktop-Anwendung. Die Online-Werkzeuge führen die Dateien jedoch über deren Server. VellumPDF verbindet Gratisnutzung UND lokale Verarbeitung im Browser, auf Computer wie Telefon, ohne Installationspflicht — und läuft auch mit getrennter Verbindung weiter.',
      },
    ],
    verify: {
      heading: 'Glauben Sie uns nicht einfach',
      body: 'Öffnen Sie ein VellumPDF-Werkzeug, schalten Sie das WLAN aus und verarbeiten Sie Ihre Datei: Alles funktioniert, weil nichts übertragen werden muss. Kein Online-Dienst besteht diesen Test — dort ist der Server der Motor. Ihre Informatik kann das in zwei Minuten prüfen, mit offenem Netzwerk-Tab.',
    },
    final: {
      badge: 'Der nächste Schritt',
      title: 'Probieren Sie es am nächsten PDF aus, das Ihnen begegnet.',
      body: 'Kostenlose PDF-Werkzeuge, ohne Konto, ohne Limite und ohne Wasserzeichen. Wenn VellumPDF Sie überzeugt, ist Weitererzählen die beste Unterstützung — es ist unser einziges Marketingbudget.',
      ctaPrimary: 'Alle Werkzeuge ansehen',
      ctaSecondary: 'Wie das möglich ist',
    },
    mesh: {
      pre: 'Zum Vertiefen: unsere',
      privacyLabel: 'Datenschutz-Seite',
      mid: ' oder das',
      otherLabel: 'Blatt für Ihr Verarbeitungsverzeichnis',
    },
  },
  it: {
    eyebrow: 'Alternative alle suite PDF online',
    title: 'Gli stessi strumenti. Un altro percorso per i vostri file.',
    intro:
      'iLovePDF, Smallpdf, Adobe online o PDF24 fanno bene il loro lavoro. La differenza non è la qualità: è il percorso del documento. Da loro, il file viene caricato su un server, elaborato, poi cancellato dopo un certo tempo. Con VellumPDF non parte mai: l’elaborazione avviene nel browser, sul vostro dispositivo.',
    tableEyebrow: 'Il confronto onesto',
    tableTitle: 'Che cosa cambia davvero.',
    colVellum: 'VellumPDF',
    colOthers: 'Suite online (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Dove avviene l’elaborazione',
        vellum: 'Nel vostro browser, sul vostro dispositivo',
        others: 'Sui loro server',
      },
      {
        label: 'I file lasciano il dispositivo',
        vellum: 'Mai',
        others: 'Sì — caricati, poi cancellati dopo un certo tempo',
      },
      {
        label: 'Account richiesto',
        vellum: 'Nessuno',
        others: 'Spesso, oltre i primi utilizzi',
      },
      {
        label: 'Limiti della versione gratuita',
        vellum: 'Nessuno: né dimensione né numero di operazioni',
        others: 'Dimensione e operazioni al giorno limitate, secondo l’offerta',
      },
      {
        label: 'Filigrana',
        vellum: 'Mai',
        others: 'Secondo lo strumento e l’offerta',
      },
      {
        label: 'Funziona offline',
        vellum: 'Sì — il sito si installa come un’app',
        others: 'No',
      },
      {
        label: 'Come verificarlo',
        vellum: 'Staccate la connessione: tutto funziona ancora',
        others: '—',
      },
    ],
    servicesEyebrow: 'Servizio per servizio',
    servicesTitle: 'Quello che cercate, a seconda da dove venite.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternativa a iLovePDF',
        body: 'iLovePDF copre molte operazioni e la sua informativa sulla privacy annuncia la cancellazione dei file caricati dopo alcune ore. Resta il fatto che i vostri documenti passano dai loro server — esattamente ciò che il vostro registro dei trattamenti, il vostro datore di lavoro o la vostra deontologia possono vietare. VellumPDF offre le stesse operazioni correnti senza che il file lasci la vostra macchina, senza account e senza tetto giornaliero.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternativa a Smallpdf',
        body: 'Smallpdf, anch’essa società svizzera, cura la sua interfaccia e annuncia una cancellazione rapida dei file elaborati. L’architettura resta quella del cloud: caricare, elaborare, scaricare. Se il vostro bisogno è proprio che nessun terzo riceva il documento — contratto, busta paga, cartella clinica — l’elaborazione locale di VellumPDF sostituisce la promessa di cancellazione con l’assenza di trasmissione.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat online',
        title: 'Alternativa ad Adobe Acrobat online',
        body: 'Gli strumenti online di Acrobat si appoggiano al cloud di Adobe e chiedono un account per la maggior parte degli usi ripetuti — coerente con quell’ecosistema in abbonamento. Per il gesto puntuale — comprimere, unire, convertire, firmare — VellumPDF lo fa gratuitamente, senza account, e il documento non raggiunge alcun cloud.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternativa a PDF24',
        body: 'PDF24 è gratuito e generoso, e propone anche un’applicazione desktop. I suoi strumenti online, però, fanno transitare i file dai loro server. VellumPDF tiene insieme gratuità ED elaborazione locale nel browser, su computer come su telefono, senza installazione obbligatoria — e continua a funzionare a connessione staccata.',
      },
    ],
    verify: {
      heading: 'Non credeteci sulla parola',
      body: 'Aprite uno strumento di VellumPDF, spegnete il Wi-Fi, poi elaborate il vostro file: tutto funziona, perché nulla deve partire. Nessuna suite online supera questa prova — il loro server è il motore. È anche ciò che il vostro reparto informatico può verificare in due minuti, con la scheda Rete aperta.',
    },
    final: {
      badge: 'Il gesto successivo',
      title: 'Provate sul prossimo PDF che vi passa tra le mani.',
      body: 'Strumenti PDF gratuiti, senza account, senza quote e senza filigrana. Se VellumPDF vi convince, il miglior sostegno è parlarne attorno a voi — è il nostro unico budget marketing.',
      ctaPrimary: 'Vedere tutti gli strumenti',
      ctaSecondary: 'Come è possibile',
    },
    mesh: {
      pre: 'Per approfondire: la nostra',
      privacyLabel: 'pagina Riservatezza',
      mid: ', o la',
      otherLabel: 'scheda per il registro dei trattamenti',
    },
  },
  en: {
    eyebrow: 'Alternatives to online PDF suites',
    title: 'The same tools. A different path for your files.',
    intro:
      'iLovePDF, Smallpdf, Adobe online and PDF24 do their job well. The difference is not quality — it is the journey of your document. There, your file is uploaded to a server, processed, then deleted after a while. With VellumPDF it never leaves: processing runs in your browser, on your device.',
    tableEyebrow: 'The honest comparison',
    tableTitle: 'What actually changes.',
    colVellum: 'VellumPDF',
    colOthers: 'Online suites (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Where processing runs',
        vellum: 'In your browser, on your device',
        others: 'On their servers',
      },
      {
        label: 'Your files leave the device',
        vellum: 'Never',
        others: 'Yes — uploaded, then deleted after a while',
      },
      {
        label: 'Account required',
        vellum: 'None',
        others: 'Often, beyond the first few uses',
      },
      {
        label: 'Free-tier limits',
        vellum: 'None: no size cap, no task cap',
        others: 'Size and daily tasks capped, depending on the plan',
      },
      {
        label: 'Watermark',
        vellum: 'Never',
        others: 'Depends on the tool and the plan',
      },
      {
        label: 'Works offline',
        vellum: 'Yes — the site installs like an app',
        others: 'No',
      },
      {
        label: 'How to verify',
        vellum: 'Cut your connection: everything still works',
        others: '—',
      },
    ],
    servicesEyebrow: 'Service by service',
    servicesTitle: 'What you are looking for, depending on where you come from.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'iLovePDF alternative',
        body: 'iLovePDF covers a wide range of tasks, and its privacy policy promises deletion of uploaded files after a few hours. Still, your documents travel through their servers — which is exactly what your records of processing, your employer or your professional rules may forbid. VellumPDF offers the same everyday tasks without the file ever leaving your machine, with no account and no daily cap.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Smallpdf alternative',
        body: 'Smallpdf, a Swiss company as well, has a polished interface and promises quick deletion of processed files. The architecture remains cloud: upload, process, download. If your requirement is precisely that no third party receives the document — a contract, a payslip, a medical file — VellumPDF’s local processing replaces the deletion promise with the absence of any transmission.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat online',
        title: 'Adobe Acrobat online alternative',
        body: 'Acrobat’s online tools rely on Adobe’s cloud and require an account for most repeated use — consistent with that subscription ecosystem. For the one-off task — compress, merge, convert, sign — VellumPDF does it for free, without an account, and the document joins no cloud.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'PDF24 alternative',
        body: 'PDF24 is free and generous, and also offers a desktop application. Its online tools, however, route files through their servers. VellumPDF keeps both the free access AND local processing in the browser, on desktop and phone alike, with nothing to install — and it keeps working once the connection is cut.',
      },
    ],
    verify: {
      heading: 'Don’t take our word for it',
      body: 'Open a VellumPDF tool, switch off Wi-Fi, then process your file: everything works, because nothing needs to leave. No online suite can pass this test — their server is the engine. It is also what your IT department can verify in two minutes with the Network tab open.',
    },
    final: {
      badge: 'The next step',
      title: 'Try it on the next PDF that crosses your desk.',
      body: 'Free PDF tools with no account, no quota and no watermark. If VellumPDF wins you over, telling people around you is the best support — it is our entire marketing budget.',
      ctaPrimary: 'See all tools',
      ctaSecondary: 'How this is possible',
    },
    mesh: {
      pre: 'To dig deeper: our',
      privacyLabel: 'Privacy page',
      mid: ', or the',
      otherLabel: 'sheet for your records of processing',
    },
  },
  es: {
    eyebrow: 'Alternativas a las suites PDF en línea',
    title: 'Las mismas herramientas. Otro camino para sus archivos.',
    intro:
      'iLovePDF, Smallpdf, Adobe en línea o PDF24 hacen bien su trabajo. La diferencia no es la calidad: es el trayecto del documento. Con ellas, su archivo se sube a un servidor, se procesa y luego se elimina tras un plazo. Con VellumPDF, nunca sale: el procesamiento se ejecuta en su navegador, en su dispositivo.',
    tableEyebrow: 'La comparación honesta',
    tableTitle: 'Lo que realmente cambia.',
    colVellum: 'VellumPDF',
    colOthers: 'Suites en línea (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Dónde se ejecuta el procesamiento',
        vellum: 'En su navegador, en su dispositivo',
        others: 'En sus servidores',
      },
      {
        label: 'Sus archivos salen del dispositivo',
        vellum: 'Nunca',
        others: 'Sí — subidos y luego eliminados tras un plazo',
      },
      {
        label: 'Cuenta requerida',
        vellum: 'Ninguna',
        others: 'A menudo, más allá de los primeros usos',
      },
      {
        label: 'Límites de la versión gratuita',
        vellum: 'Ninguno: ni tamaño ni número de tareas',
        others: 'Tamaño y tareas por día limitados, según la oferta',
      },
      {
        label: 'Marca de agua',
        vellum: 'Nunca',
        others: 'Según la herramienta y la oferta',
      },
      {
        label: 'Funciona sin conexión',
        vellum: 'Sí — el sitio se instala como una aplicación',
        others: 'No',
      },
      {
        label: 'Cómo comprobarlo',
        vellum: 'Corte su conexión: todo sigue funcionando',
        others: '—',
      },
    ],
    servicesEyebrow: 'Servicio por servicio',
    servicesTitle: 'Lo que busca, según de dónde venga.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternativa a iLovePDF',
        body: 'iLovePDF cubre una amplia gama de tareas y su política de privacidad anuncia la eliminación de los archivos subidos al cabo de unas horas. Aun así, sus documentos transitan por sus servidores — precisamente lo que su registro de tratamiento, su empleador o su deontología pueden prohibir. VellumPDF ofrece las mismas tareas habituales sin que el archivo salga de su equipo, sin cuenta y sin límite diario.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternativa a Smallpdf',
        body: 'Smallpdf, también una empresa suiza, cuida su interfaz y anuncia una eliminación rápida de los archivos procesados. La arquitectura sigue siendo la de la nube: subir, procesar, descargar. Si su necesidad es precisamente que ningún tercero reciba el documento — contrato, nómina, expediente médico — el procesamiento local de VellumPDF sustituye la promesa de eliminación por la ausencia de transmisión.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat en línea',
        title: 'Alternativa a Adobe Acrobat en línea',
        body: 'Las herramientas en línea de Acrobat se apoyan en la nube de Adobe y piden una cuenta para la mayoría de los usos repetidos — coherente con ese ecosistema de suscripción. Para la tarea puntual — comprimir, unir, convertir, firmar — VellumPDF lo hace de forma gratuita, sin cuenta, y el documento no llega a ninguna nube.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternativa a PDF24',
        body: 'PDF24 es gratuito y generoso, y también ofrece una aplicación de escritorio. Sus herramientas en línea, en cambio, hacen transitar los archivos por sus servidores. VellumPDF mantiene a la vez la gratuidad Y el procesamiento local en el navegador, tanto en computadora como en teléfono, sin instalación obligatoria — y sigue funcionando incluso con la conexión cortada.',
      },
    ],
    verify: {
      heading: 'No confíe solo en nuestra palabra',
      body: 'Abra una herramienta de VellumPDF, corte el Wi-Fi y luego procese su archivo: todo funciona, porque nada necesita salir. Ninguna suite en línea puede superar esta prueba — su servidor es el motor. Es también lo que su departamento de informática puede comprobar en dos minutos, con la pestaña Red abierta.',
    },
    final: {
      badge: 'El siguiente paso',
      title: 'Pruébelo con el próximo PDF que pase por sus manos.',
      body: 'Herramientas PDF gratuitas, sin cuenta, sin cuota y sin marca de agua. Si VellumPDF le convence, el mejor apoyo es hablar de ello a su alrededor — es nuestro único presupuesto de marketing.',
      ctaPrimary: 'Ver todas las herramientas',
      ctaSecondary: 'Cómo es posible',
    },
    mesh: {
      pre: 'Para saber más: nuestra',
      privacyLabel: 'página de Privacidad',
      mid: ', o la',
      otherLabel: 'ficha para su registro de tratamiento',
    },
  },
  pt: {
    eyebrow: 'Alternativas às suítes de PDF on-line',
    title: 'As mesmas ferramentas. Outro caminho para os seus arquivos.',
    intro:
      'iLovePDF, Smallpdf, Adobe on-line ou PDF24 fazem bem o seu trabalho. A diferença não é a qualidade: é o trajeto do documento. Com eles, o seu arquivo é enviado a um servidor, processado e depois apagado após um prazo. Com o VellumPDF, ele nunca sai: o processamento é executado no seu navegador, no seu dispositivo.',
    tableEyebrow: 'A comparação honesta',
    tableTitle: 'O que realmente muda.',
    colVellum: 'VellumPDF',
    colOthers: 'Suítes on-line (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Onde o processamento é executado',
        vellum: 'No seu navegador, no seu dispositivo',
        others: 'Nos servidores deles',
      },
      {
        label: 'Os seus arquivos saem do dispositivo',
        vellum: 'Nunca',
        others: 'Sim — enviados e depois apagados após um prazo',
      },
      {
        label: 'Conta obrigatória',
        vellum: 'Nenhuma',
        others: 'Muitas vezes, depois dos primeiros usos',
      },
      {
        label: 'Limites da versão gratuita',
        vellum: 'Nenhum: nem tamanho nem número de tarefas',
        others: 'Tamanho e tarefas por dia limitados, conforme o plano',
      },
      {
        label: 'Marca d’água',
        vellum: 'Nunca',
        others: 'Conforme a ferramenta e o plano',
      },
      {
        label: 'Funciona off-line',
        vellum: 'Sim — o site se instala como um aplicativo',
        others: 'Não',
      },
      {
        label: 'Como verificar',
        vellum: 'Desligue a sua conexão: tudo continua funcionando',
        others: '—',
      },
    ],
    servicesEyebrow: 'Serviço por serviço',
    servicesTitle: 'O que você procura, conforme de onde vem.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternativa ao iLovePDF',
        body: 'O iLovePDF cobre uma ampla gama de tarefas e a sua política de privacidade anuncia a exclusão dos arquivos enviados após algumas horas. Mesmo assim, os seus documentos passam pelos servidores dele — exatamente o que o seu registro de tratamentos, o seu empregador ou a sua deontologia podem proibir. O VellumPDF oferece as mesmas tarefas rotineiras sem que o arquivo saia do seu computador, sem conta e sem limite diário.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternativa ao Smallpdf',
        body: 'O Smallpdf, também uma empresa suíça, cuida da interface e anuncia uma exclusão rápida dos arquivos processados. A arquitetura continua sendo a da nuvem: enviar, processar, baixar. Se a sua necessidade é justamente que nenhum terceiro receba o documento — contrato, holerite, prontuário médico — o processamento local do VellumPDF substitui a promessa de exclusão pela ausência de transmissão.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat on-line',
        title: 'Alternativa ao Adobe Acrobat on-line',
        body: 'As ferramentas on-line do Acrobat se apoiam na nuvem da Adobe e pedem uma conta para a maioria dos usos repetidos — coerente com esse ecossistema de assinatura. Para a tarefa pontual — comprimir, juntar, converter, assinar — o VellumPDF faz isso gratuitamente, sem conta, e o documento não chega a nenhuma nuvem.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternativa ao PDF24',
        body: 'O PDF24 é gratuito e generoso, e também oferece um aplicativo de desktop. Já as suas ferramentas on-line fazem os arquivos passarem pelos servidores dele. O VellumPDF mantém ao mesmo tempo a gratuidade E o processamento local no navegador, tanto no computador quanto no celular, sem instalação obrigatória — e continua funcionando mesmo com a conexão desligada.',
      },
    ],
    verify: {
      heading: 'Não confie apenas na nossa palavra',
      body: 'Abra uma ferramenta do VellumPDF, desligue o Wi-Fi e processe o seu arquivo: tudo funciona, porque nada precisa sair. Nenhuma suíte on-line consegue passar nesse teste — o servidor dela é o motor. É também o que o seu departamento de TI pode verificar em dois minutos, com a aba Rede aberta.',
    },
    final: {
      badge: 'O próximo passo',
      title: 'Experimente com o próximo PDF que passar pelas suas mãos.',
      body: 'Ferramentas de PDF gratuitas, sem conta, sem cota e sem marca d’água. Se o VellumPDF convencer você, o melhor apoio é falar dele ao seu redor — é o nosso único orçamento de marketing.',
      ctaPrimary: 'Ver todas as ferramentas',
      ctaSecondary: 'Como é possível',
    },
    mesh: {
      pre: 'Para saber mais: a nossa',
      privacyLabel: 'página de Privacidade',
      mid: ', ou a',
      otherLabel: 'ficha para o seu registro de tratamentos',
    },
  },
  hi: {
    eyebrow: 'ऑनलाइन PDF सूट के विकल्प',
    title: 'वही टूल। आपकी फ़ाइलों के लिए एक दूसरा रास्ता।',
    intro:
      'iLovePDF, Smallpdf, Adobe ऑनलाइन या PDF24 अपना काम ठीक से करते हैं। फ़र्क गुणवत्ता का नहीं है: दस्तावेज़ के सफ़र का है। उनके यहाँ आपकी फ़ाइल किसी सर्वर पर अपलोड होती है, प्रोसेस होती है, फिर कुछ देर बाद मिटाई जाती है। VellumPDF में वह कभी बाहर नहीं जाती: प्रोसेसिंग आपके ब्राउज़र में, आपके डिवाइस पर चलती है।',
    tableEyebrow: 'ईमानदार तुलना',
    tableTitle: 'जो सचमुच बदलता है।',
    colVellum: 'VellumPDF',
    colOthers: 'ऑनलाइन सूट (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'प्रोसेसिंग कहाँ चलती है',
        vellum: 'आपके ब्राउज़र में, आपके डिवाइस पर',
        others: 'उनके सर्वरों पर',
      },
      {
        label: 'आपकी फ़ाइलें डिवाइस से बाहर जाती हैं',
        vellum: 'कभी नहीं',
        others: 'हाँ — अपलोड होती हैं, फिर कुछ देर बाद मिटाई जाती हैं',
      },
      {
        label: 'खाता ज़रूरी',
        vellum: 'कोई नहीं',
        others: 'अक्सर, शुरुआती इस्तेमाल के बाद',
      },
      {
        label: 'मुफ़्त संस्करण की सीमाएँ',
        vellum: 'कोई नहीं: न आकार की, न कामों की संख्या की',
        others: 'आकार और रोज़ के काम सीमित, पैकेज के अनुसार',
      },
      {
        label: 'वॉटरमार्क',
        vellum: 'कभी नहीं',
        others: 'टूल और पैकेज के अनुसार',
      },
      {
        label: 'ऑफ़लाइन चलता है',
        vellum: 'हाँ — साइट एक ऐप की तरह इंस्टॉल होती है',
        others: 'नहीं',
      },
      {
        label: 'इसे कैसे जाँचें',
        vellum: 'अपना कनेक्शन बंद करें: सब कुछ अब भी चलता है',
        others: '—',
      },
    ],
    servicesEyebrow: 'सेवा-दर-सेवा',
    servicesTitle: 'आप जो खोज रहे हैं, इस पर निर्भर कि आप कहाँ से आ रहे हैं।',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'iLovePDF का विकल्प',
        body: 'iLovePDF कई तरह के काम करता है और उसकी गोपनीयता नीति कुछ घंटों बाद अपलोड की गई फ़ाइलें मिटाने की बात कहती है। फिर भी आपके दस्तावेज़ उनके सर्वरों से होकर गुज़रते हैं — ठीक वही चीज़ जिसे आपका प्रोसेसिंग रजिस्टर, आपका नियोक्ता या आपकी आचार-संहिता मना कर सकती है। VellumPDF वही आम काम देता है, बिना फ़ाइल को आपकी मशीन से बाहर निकाले, बिना खाते और बिना रोज़ की सीमा के।',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Smallpdf का विकल्प',
        body: 'Smallpdf, जो खुद भी स्विस कंपनी है, अपने इंटरफ़ेस का ध्यान रखती है और प्रोसेस की गई फ़ाइलों को जल्दी मिटाने की बात कहती है। बनावट फिर भी क्लाउड वाली है: अपलोड करें, प्रोसेस करें, डाउनलोड करें। अगर आपकी ज़रूरत ठीक यही है कि कोई तीसरा पक्ष दस्तावेज़ न पाए — अनुबंध, वेतन पर्ची, चिकित्सा फ़ाइल — तो VellumPDF की स्थानीय प्रोसेसिंग मिटाने के वादे की जगह भेजे ही न जाने की स्थिति रख देती है।',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat ऑनलाइन',
        title: 'Adobe Acrobat ऑनलाइन का विकल्प',
        body: 'Acrobat के ऑनलाइन टूल Adobe के क्लाउड पर आधारित हैं और ज़्यादातर लगातार इस्तेमाल के लिए खाता माँगते हैं। यह उनके सब्सक्रिप्शन तंत्र के अनुरूप ही है। किसी एक बार के काम के लिए — कंप्रेस, मर्ज, रूपांतरण, हस्ताक्षर — VellumPDF यह मुफ़्त में, बिना खाते के करता है, और दस्तावेज़ किसी क्लाउड तक नहीं पहुँचता।',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'PDF24 का विकल्प',
        body: 'PDF24 मुफ़्त और उदार है, और एक डेस्कटॉप ऐप भी देता है। उसके ऑनलाइन टूल फ़ाइलों को अपने सर्वरों से गुज़ारते हैं। VellumPDF मुफ़्त होने और ब्राउज़र में स्थानीय प्रोसेसिंग, दोनों को निभाता है, कंप्यूटर पर भी और फ़ोन पर भी, बिना अनिवार्य इंस्टॉलेशन के — और कनेक्शन बंद होने के बाद भी चलता है।',
      },
    ],
    verify: {
      heading: 'हमारी बात पर यक़ीन न करें',
      body: 'VellumPDF का कोई टूल खोलें, Wi-Fi बंद करें, फिर अपनी फ़ाइल प्रोसेस करें: सब कुछ चलता है, क्योंकि कुछ भी बाहर जाने की ज़रूरत नहीं। कोई ऑनलाइन सूट यह परीक्षण पास नहीं कर सकता — उनका सर्वर ही उनका इंजन है। आपका आईटी विभाग भी यह दो मिनट में जाँच सकता है, नेटवर्क टैब खोलकर।',
    },
    final: {
      badge: 'अगला कदम',
      title: 'अगली PDF पर आज़माएँ जो आपके हाथ में आए।',
      body: 'मुफ़्त PDF टूल: न खाता, न सीमा, न वॉटरमार्क। अगर VellumPDF आपको जँचता है, तो सबसे अच्छा सहारा यह है कि अपने आसपास इसकी बात करें — यही हमारा अकेला मार्केटिंग बजट है।',
      ctaPrimary: 'सभी टूल देखें',
      ctaSecondary: 'यह कैसे संभव है',
    },
    mesh: {
      pre: 'और आगे जानने के लिए: हमारा',
      privacyLabel: 'गोपनीयता पृष्ठ',
      mid: ', या',
      otherLabel: 'आपके प्रोसेसिंग रजिस्टर के लिए पत्र',
    },
  },
  ar: {
    eyebrow: 'بدائل لحزم PDF عبر الإنترنت',
    title: 'الأدوات نفسها. وطريق آخر لملفاتك.',
    intro:
      'يؤدي iLovePDF وSmallpdf وAdobe عبر الإنترنت وPDF24 عملها على نحو جيد. والفرق ليس في الجودة: بل في رحلة المستند. فعندهم، يُرفع ملفك إلى خادم، ويُعالَج، ثم يُحذف بعد مهلة. أما مع VellumPDF فلا يغادر جهازك أبدًا: تُنفَّذ المعالجة داخل متصفحك، على جهازك.',
    tableEyebrow: 'المقارنة الصريحة',
    tableTitle: 'ما الذي يتغيّر فعلًا.',
    colVellum: 'VellumPDF',
    colOthers: 'الحزم عبر الإنترنت (iLovePDF وSmallpdf وAdobe…)',
    rows: [
      {
        label: 'أين تُنفَّذ المعالجة',
        vellum: 'داخل متصفحك، على جهازك',
        others: 'على خوادمهم',
      },
      {
        label: 'هل تغادر ملفاتك جهازك',
        vellum: 'أبدًا',
        others: 'نعم — تُرفع، ثم تُحذف بعد مهلة',
      },
      {
        label: 'الحساب المطلوب',
        vellum: 'لا شيء',
        others: 'غالبًا، بعد الاستخدامات الأولى',
      },
      {
        label: 'حدود النسخة المجانية',
        vellum: 'لا حدود: لا في الحجم ولا في عدد المهام',
        others: 'سقف للحجم وللمهام اليومية، بحسب العرض',
      },
      {
        label: 'العلامة المائية',
        vellum: 'أبدًا',
        others: 'بحسب الأداة والعرض',
      },
      {
        label: 'يعمل دون اتصال',
        vellum: 'نعم — يُثبَّت الموقع مثل تطبيق',
        others: 'لا',
      },
      {
        label: 'كيف تتحقق',
        vellum: 'اقطع اتصالك: يظل كل شيء يعمل',
        others: '—',
      },
    ],
    servicesEyebrow: 'خدمة بخدمة',
    servicesTitle: 'ما تبحث عنه، بحسب المكان الذي تأتي منه.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'بديل لـ iLovePDF',
        body: 'يغطي iLovePDF طيفًا واسعًا من العمليات، وتعلن سياسة الخصوصية لديه حذف الملفات المرفوعة بعد ساعات قليلة. ومع ذلك، تمر مستنداتك عبر خوادمهم — وهذا بالضبط ما قد يمنعه سجل المعالجة لديك أو جهة عملك أو أخلاقيات مهنتك. ويقدّم VellumPDF العمليات الشائعة نفسها، دون أن يغادر الملف جهازك، ودون حساب ودون سقف يومي.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'بديل لـ Smallpdf',
        body: 'Smallpdf، وهي شركة سويسرية أيضًا، تعتني بواجهتها وتعلن حذفًا سريعًا للملفات المعالَجة. لكن البنية تظل بنية السحابة: رفع، فمعالجة، فتنزيل. وإذا كانت حاجتك أن لا يتلقى أي طرف ثالث المستند — عقدًا أو كشف راتب أو ملفًا طبيًا — فإن المعالجة المحلية في VellumPDF تستبدل بوعد الحذف غيابًا تامًا للإرسال.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat عبر الإنترنت',
        title: 'بديل لـ Adobe Acrobat عبر الإنترنت',
        body: 'تعتمد أدوات Acrobat عبر الإنترنت على سحابة Adobe وتطلب حسابًا لمعظم الاستخدامات المتكررة. وهذا منسجم مع منظومة الاشتراكات لديهم. أما للعملية العابرة — ضغط أو دمج أو تحويل أو توقيع — فيجريها VellumPDF مجانًا ودون حساب، ولا يصل المستند إلى أي سحابة.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'بديل لـ PDF24',
        body: 'PDF24 مجاني وسخي، ويقدّم أيضًا تطبيقًا للحاسوب. أما أدواته عبر الإنترنت فتُمرِّر الملفات عبر خوادمه. ويجمع VellumPDF بين المجانية والمعالجة المحلية في المتصفح، على الحاسوب كما على الهاتف، دون تثبيت إلزامي — ويعمل حتى عند قطع الاتصال.',
      },
    ],
    verify: {
      heading: 'لا تصدّقنا على كلامنا',
      body: 'افتح إحدى أدوات VellumPDF، واقطع الـ Wi-Fi، ثم عالج ملفك: يعمل كل شيء، لأن شيئًا لا يحتاج إلى المغادرة. ولا تستطيع أي حزمة عبر الإنترنت اجتياز هذا الاختبار — فخادمها هو المحرك. وهذا ما يمكن لقسم تقنية المعلومات لديك التحقق منه في دقيقتين، وعلامة تبويب الشبكة مفتوحة.',
    },
    final: {
      badge: 'الخطوة التالية',
      title: 'جرّبه على ملف PDF التالي الذي يقع بين يديك.',
      body: 'أدوات PDF مجانية، بلا حساب ولا حصص ولا علامة مائية. وإذا أقنعك VellumPDF، فأفضل دعم هو أن تحدّث من حولك عنه — فهذه ميزانيتنا التسويقية الوحيدة.',
      ctaPrimary: 'عرض كل الأدوات',
      ctaSecondary: 'كيف يكون ذلك ممكنًا',
    },
    mesh: {
      pre: 'للمزيد، راجع',
      privacyLabel: 'صفحة الخصوصية',
      mid: '، أو',
      otherLabel: 'ورقة سجل المعالجة الخاصة بك',
    },
  },
  th: {
    eyebrow: 'ทางเลือกแทนชุดเครื่องมือ PDF ออนไลน์',
    title: 'เครื่องมือเดียวกัน แต่ไฟล์ของคุณเดินทางคนละเส้นทาง',
    intro:
      'iLovePDF, Smallpdf, Adobe ออนไลน์ หรือ PDF24 ทำงานของตนได้ดี ความต่างไม่ใช่คุณภาพ แต่คือเส้นทางของเอกสาร ที่บริการเหล่านั้น ไฟล์ของคุณถูกอัปโหลดไปยังเซิร์ฟเวอร์ ประมวลผล แล้วลบหลังจากผ่านไประยะหนึ่ง ที่ VellumPDF ไฟล์ไม่เคยถูกส่งออกไป การประมวลผลทำงานในเบราว์เซอร์ บนอุปกรณ์ของคุณ',
    tableEyebrow: 'การเปรียบเทียบอย่างตรงไปตรงมา',
    tableTitle: 'สิ่งที่เปลี่ยนไปจริง ๆ',
    colVellum: 'VellumPDF',
    colOthers: 'ชุดเครื่องมือออนไลน์ (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'การประมวลผลทำงานที่ไหน',
        vellum: 'ในเบราว์เซอร์ของคุณ บนอุปกรณ์ของคุณ',
        others: 'บนเซิร์ฟเวอร์ของพวกเขา',
      },
      {
        label: 'ไฟล์ของคุณออกจากอุปกรณ์หรือไม่',
        vellum: 'ไม่เคย',
        others: 'ใช่ ถูกอัปโหลด แล้วลบหลังผ่านไประยะหนึ่ง',
      },
      {
        label: 'ต้องมีบัญชีหรือไม่',
        vellum: 'ไม่ต้อง',
        others: 'มักต้องมี เมื่อใช้เกินช่วงแรก',
      },
      {
        label: 'ข้อจำกัดของเวอร์ชันฟรี',
        vellum: 'ไม่มี ทั้งขนาดและจำนวนงาน',
        others: 'จำกัดขนาดและจำนวนงานต่อวัน ตามแพ็กเกจ',
      },
      {
        label: 'ลายน้ำ',
        vellum: 'ไม่เคย',
        others: 'ขึ้นอยู่กับเครื่องมือและแพ็กเกจ',
      },
      {
        label: 'ใช้งานแบบออฟไลน์ได้',
        vellum: 'ได้ เว็บไซต์ติดตั้งได้เหมือนแอปพลิเคชัน',
        others: 'ไม่ได้',
      },
      {
        label: 'ตรวจสอบได้อย่างไร',
        vellum: 'ตัดการเชื่อมต่ออินเทอร์เน็ต ทุกอย่างยังทำงานได้',
        others: '—',
      },
    ],
    servicesEyebrow: 'ทีละบริการ',
    servicesTitle: 'สิ่งที่คุณมองหา ตามที่คุณมาจาก',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'ทางเลือกแทน iLovePDF',
        body: 'iLovePDF ครอบคลุมการใช้งานหลากหลาย และนโยบายความเป็นส่วนตัวระบุว่าจะลบไฟล์ที่อัปโหลดหลังผ่านไปไม่กี่ชั่วโมง แต่เอกสารของคุณยังผ่านเซิร์ฟเวอร์ของพวกเขา ซึ่งเป็นสิ่งที่ทะเบียนการประมวลผล นายจ้าง หรือจรรยาบรรณวิชาชีพของคุณอาจห้าม VellumPDF ให้การทำงานทั่วไปแบบเดียวกัน โดยไฟล์ไม่ออกจากเครื่องของคุณ ไม่ต้องมีบัญชี และไม่มีเพดานรายวัน',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'ทางเลือกแทน Smallpdf',
        body: 'Smallpdf ซึ่งเป็นบริษัทสวิสเช่นกัน ใส่ใจหน้าตาของอินเทอร์เฟซและประกาศว่าจะลบไฟล์ที่ประมวลผลอย่างรวดเร็ว แต่สถาปัตยกรรมยังเป็นแบบคลาวด์ คืออัปโหลด ประมวลผล ดาวน์โหลด หากความต้องการของคุณคือไม่ให้บุคคลที่สามได้รับเอกสาร เช่น สัญญา สลิปเงินเดือน หรือแฟ้มทางการแพทย์ การประมวลผลในเครื่องของ VellumPDF เปลี่ยนคำสัญญาว่าจะลบเป็นการไม่มีการส่งข้อมูลเลย',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat ออนไลน์',
        title: 'ทางเลือกแทน Adobe Acrobat ออนไลน์',
        body: 'เครื่องมือออนไลน์ของ Acrobat อาศัยคลาวด์ของ Adobe และต้องมีบัญชีสำหรับการใช้งานต่อเนื่องส่วนใหญ่ ซึ่งสอดคล้องกับระบบสมาชิกของพวกเขา สำหรับงานครั้งเดียว เช่น บีบอัด รวม แปลง ลงนาม VellumPDF ทำให้ได้ฟรี ไม่ต้องมีบัญชี และเอกสารไม่ไปอยู่บนคลาวด์ใดเลย',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'ทางเลือกแทน PDF24',
        body: 'PDF24 ฟรีและใจกว้าง และมีแอปพลิเคชันเดสก์ท็อปด้วย แต่เครื่องมือออนไลน์ของเขาส่งไฟล์ผ่านเซิร์ฟเวอร์ของพวกเขา VellumPDF ให้ทั้งความฟรีและการประมวลผลในเครื่องในเบราว์เซอร์ ทั้งบนคอมพิวเตอร์และโทรศัพท์ โดยไม่บังคับให้ติดตั้ง และยังทำงานได้แม้ตัดการเชื่อมต่อแล้ว',
      },
    ],
    verify: {
      heading: 'อย่าเพิ่งเชื่อเรา',
      body: 'เปิดเครื่องมือของ VellumPDF ปิด Wi-Fi แล้วประมวลผลไฟล์ของคุณ ทุกอย่างทำงานได้ เพราะไม่มีสิ่งใดต้องถูกส่งออกไป ไม่มีชุดเครื่องมือออนไลน์ใดผ่านการทดสอบนี้ได้ เพราะเซิร์ฟเวอร์ของพวกเขาคือตัวเครื่องมือ ฝ่ายไอทีของคุณก็ตรวจสอบได้ในสองนาที โดยเปิดแท็บ Network',
    },
    final: {
      badge: 'ขั้นตอนต่อไป',
      title: 'ลองกับ PDF ฉบับต่อไปที่ผ่านมือคุณ',
      body: 'เครื่องมือ PDF ฟรี ไม่ต้องมีบัญชี ไม่มีโควตา และไม่มีลายน้ำ หาก VellumPDF โน้มน้าวคุณได้ วิธีสนับสนุนที่ดีที่สุดคือบอกต่อคนรอบตัว นั่นคืองบการตลาดเพียงอย่างเดียวของเรา',
      ctaPrimary: 'ดูเครื่องมือทั้งหมด',
      ctaSecondary: 'ทำได้อย่างไร',
    },
    mesh: {
      pre: 'หากต้องการทราบเพิ่มเติม ดู',
      privacyLabel: 'หน้าความเป็นส่วนตัว',
      mid: ' ของเรา หรือ',
      otherLabel: 'เอกสารสำหรับทะเบียนการประมวลผลของคุณ',
    },
  },
  ja: {
    eyebrow: 'オンラインPDFサービスの代わりに',
    title: '同じツール。ファイルの行き先は別の道。',
    intro:
      'iLovePDF、Smallpdf、AdobeのオンラインサービスやPDF24は、それぞれの仕事をきちんとこなします。違いは品質ではなく、ドキュメントの通り道です。それらでは、ファイルがサーバーに送られ、処理され、一定期間のあとに削除されます。VellumPDFでは、ファイルがデバイスの外に出ることはありません。処理は、お使いのブラウザー上、お使いのデバイスで実行されます。',
    tableEyebrow: '正直な比較',
    tableTitle: '本当に変わること。',
    colVellum: 'VellumPDF',
    colOthers: 'オンラインサービス（iLovePDF、Smallpdf、Adobeなど）',
    rows: [
      {
        label: '処理が実行される場所',
        vellum: 'お使いのブラウザー、お使いのデバイス',
        others: '各社のサーバー',
      },
      {
        label: 'ファイルがデバイスの外に出るか',
        vellum: '出ません',
        others: '出ます — 送信され、一定期間のあとに削除されます',
      },
      {
        label: 'アカウントが必須か',
        vellum: '不要',
        others: '数回使ったあとは、必要になることが多い',
      },
      {
        label: '無料版の制限',
        vellum: 'なし：サイズも、作業の回数も',
        others: 'プランに応じて、サイズと1日の作業回数に上限あり',
      },
      {
        label: '透かし',
        vellum: '入りません',
        others: 'ツールとプランによる',
      },
      {
        label: 'オフラインで使えるか',
        vellum: '使えます — サイトをアプリとしてインストールできます',
        others: '使えません',
      },
      {
        label: '確かめ方',
        vellum: '接続を切ってみてください。すべてそのまま動きます',
        others: '—',
      },
    ],
    servicesEyebrow: 'サービスごとに',
    servicesTitle: 'どこから来たかに応じて、探しているもの。',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'iLovePDFの代わりに',
        body: 'iLovePDFは幅広い作業に対応しており、プライバシーポリシーでは、アップロードされたファイルを数時間後に削除すると説明しています。それでも、ドキュメントは同社のサーバーを通ります。処理記録、勤務先、あるいは職業倫理が、まさに禁じていることかもしれません。VellumPDFなら、日常的な作業は同じように行えて、ファイルはお使いのパソコンの外に出ず、アカウントも、1日の上限もありません。',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Smallpdfの代わりに',
        body: 'Smallpdfもスイスの会社で、画面づくりに力を入れ、処理したファイルをすぐに削除すると説明しています。それでも、仕組みはクラウドのものです。送信し、処理し、ダウンロードします。契約書、給与明細、診療記録のように、どの第三者にもドキュメントが渡らないことこそが必要なら、VellumPDFのローカル処理が、削除の約束を、送信がないという事実に置き換えます。',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat オンライン',
        title: 'Adobe Acrobat オンラインの代わりに',
        body: 'Acrobatのオンラインツールは、Adobeのクラウドの上に成り立っており、繰り返しの利用の多くでアカウントが求められます。これは、購読のエコシステムとして筋が通っています。圧縮、結合、変換、署名のような、その場かぎりの作業なら、VellumPDFが、無料で、アカウントなしで行い、ドキュメントがどのクラウドにも届くことはありません。',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'PDF24の代わりに',
        body: 'PDF24は無料で太っ腹であり、デスクトップアプリも提供しています。一方、そのオンラインツールでは、ファイルが同社のサーバーを通ります。VellumPDFは、無料であることと、ブラウザー内でのローカル処理を両立します。パソコンでもスマートフォンでも、インストールは必須ではなく、接続を切っても動き続けます。',
      },
    ],
    verify: {
      heading: '当社の言葉だけを信じないでください',
      body: 'VellumPDFのツールを開き、Wi-Fiを切って、ファイルを処理してみてください。何も外に出る必要がないので、すべてが動きます。このテストに通るオンラインサービスはありません。サーバーこそが、エンジンだからです。ネットワークのタブを開けば、IT部門が2分で確認できることでもあります。',
    },
    final: {
      badge: '次のステップ',
      title: '次にお手元に来るPDFで、試してみてください。',
      body: '無料のPDFツール。アカウントも、割り当ても、透かしもありません。VellumPDFが気に入ったら、いちばんの応援は、周りの方に話してくださることです。それが、当社の唯一のマーケティング予算です。',
      ctaPrimary: 'すべてのツールを見る',
      ctaSecondary: 'どうして可能なのか',
    },
    mesh: {
      pre: '詳しくは、当社の',
      privacyLabel: 'プライバシーのページ',
      mid: '、または',
      otherLabel: '処理記録のための資料',
    },
  },
  uk: {
    eyebrow: 'Альтернативи онлайн-наборам PDF-інструментів',
    title: 'Ті самі інструменти. Інший шлях для Ваших файлів.',
    intro:
      'iLovePDF, Smallpdf, Adobe online чи PDF24 добре виконують свою роботу. Різниця не в якості, а в шляху документа. З ними Ваш файл надсилається на сервер, обробляється, а потім видаляється через певний час. З VellumPDF він ніколи не залишає пристрою: обробка виконується у Вашому браузері, на Вашому пристрої.',
    tableEyebrow: 'Чесне порівняння',
    tableTitle: 'Що справді змінюється.',
    colVellum: 'VellumPDF',
    colOthers: 'Онлайн-набори (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Де виконується обробка',
        vellum: 'У Вашому браузері, на Вашому пристрої',
        others: 'На їхніх серверах',
      },
      {
        label: 'Ваші файли залишають пристрій',
        vellum: 'Ніколи',
        others: 'Так: надсилаються, а потім видаляються через певний час',
      },
      {
        label: 'Обовʼязковий обліковий запис',
        vellum: 'Жодного',
        others: 'Часто, після перших використань',
      },
      {
        label: 'Обмеження безкоштовної версії',
        vellum: 'Жодних: ні за розміром, ні за кількістю завдань',
        others: 'Обмежені розмір і кількість завдань на день, залежно від плану',
      },
      {
        label: 'Водяний знак',
        vellum: 'Ніколи',
        others: 'Залежно від інструмента та плану',
      },
      {
        label: 'Працює офлайн',
        vellum: 'Так: сайт встановлюється як застосунок',
        others: 'Ні',
      },
      {
        label: 'Як перевірити',
        vellum: 'Вимкніть зʼєднання: усе й далі працює',
        others: '—',
      },
    ],
    servicesEyebrow: 'Сервіс за сервісом',
    servicesTitle: 'Те, що Ви шукаєте, залежно від того, звідки Ви приходите.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Альтернатива iLovePDF',
        body: 'iLovePDF охоплює широкий спектр завдань, а його політика конфіденційності обіцяє видалення надісланих файлів через кілька годин. Проте Ваші документи все одно проходять через його сервери, а саме це може заборонити Ваш реєстр обробки даних, Ваш роботодавець чи Ваша професійна етика. VellumPDF пропонує ті самі щоденні завдання без того, щоб файл залишав Ваш компʼютер, без облікового запису й без денного ліміту.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Альтернатива Smallpdf',
        body: 'Smallpdf, теж швейцарська компанія, дбає про інтерфейс і обіцяє швидке видалення оброблених файлів. Архітектура все одно хмарна: надіслати, обробити, завантажити. Якщо Вам потрібно саме те, щоб жодна третя сторона не отримувала документ (договір, розрахунковий листок, медична картка), то локальна обробка VellumPDF замінює обіцянку видалення відсутністю передавання.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat online',
        title: 'Альтернатива Adobe Acrobat online',
        body: 'Онлайн-інструменти Acrobat спираються на хмару Adobe та вимагають обліковий запис для більшості повторних використань, що узгоджується з цією екосистемою підписок. Для разового завдання (стиснути, обʼєднати, конвертувати, підписати) VellumPDF робить це безкоштовно, без облікового запису, а документ не потрапляє в жодну хмару.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Альтернатива PDF24',
        body: 'PDF24 безкоштовний і щедрий, а також пропонує застосунок для компʼютера. Проте його онлайн-інструменти пропускають файли через його сервери. VellumPDF поєднує безкоштовність І локальну обробку в браузері, на компʼютері та на телефоні, без обовʼязкового встановлення, і продовжує працювати навіть за вимкненого зʼєднання.',
      },
    ],
    verify: {
      heading: 'Не довіряйте лише нашому слову',
      body: 'Відкрийте інструмент VellumPDF, вимкніть Wi-Fi та обробіть файл: усе працює, бо нічому залишати пристрій. Жоден онлайн-набір не пройде цей тест: його сервер і є його рушієм. Це також те, що Ваш ІТ-відділ може перевірити за дві хвилини, з відкритою вкладкою «Мережа».',
    },
    final: {
      badge: 'Наступний крок',
      title: 'Спробуйте на наступному PDF, що потрапить Вам до рук.',
      body: 'Безкоштовні PDF-інструменти без облікового запису, без квот і без водяного знака. Якщо VellumPDF Вас переконає, найкраща підтримка — розповісти про нього навколо: це наш єдиний маркетинговий бюджет.',
      ctaPrimary: 'Переглянути всі інструменти',
      ctaSecondary: 'Як це можливо',
    },
    mesh: {
      pre: 'Щоб дізнатися більше: наша',
      privacyLabel: 'сторінка «Конфіденційність»',
      mid: ', або',
      otherLabel: 'довідка для Вашого реєстру обробки даних',
    },
  },
  ko: {
    eyebrow: '온라인 PDF 도구 모음의 대안',
    title: '같은 도구, 파일이 가는 다른 길.',
    intro:
      'iLovePDF, Smallpdf, Adobe 온라인, PDF24는 각자의 일을 잘 해냅니다. 차이는 품질이 아니라 문서가 지나는 경로입니다. 그 서비스들에서는 파일이 서버로 전송되어 처리된 뒤 일정 시간이 지나면 삭제됩니다. VellumPDF에서는 파일이 기기 밖으로 나가지 않습니다. 처리는 사용자의 브라우저, 사용자의 기기에서 실행됩니다.',
    tableEyebrow: '솔직한 비교',
    tableTitle: '실제로 달라지는 것.',
    colVellum: 'VellumPDF',
    colOthers: '온라인 도구 모음(iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: '처리가 실행되는 곳',
        vellum: '사용자의 브라우저, 사용자의 기기',
        others: '해당 업체의 서버',
      },
      {
        label: '파일이 기기를 떠나는지',
        vellum: '절대 떠나지 않음',
        others: '떠남 — 전송된 뒤 일정 시간 후 삭제',
      },
      {
        label: '계정 필수 여부',
        vellum: '없음',
        others: '처음 몇 번 이후에는 필요한 경우가 많음',
      },
      {
        label: '무료 버전의 제한',
        vellum: '없음: 크기도 작업 수도 제한 없음',
        others: '요금제에 따라 크기와 하루 작업 수 제한',
      },
      {
        label: '워터마크',
        vellum: '없음',
        others: '도구와 요금제에 따라 다름',
      },
      {
        label: '오프라인 작동',
        vellum: '가능 — 사이트를 앱처럼 설치할 수 있음',
        others: '불가능',
      },
      {
        label: '확인하는 방법',
        vellum: '연결을 끄세요. 모든 것이 계속 작동합니다',
        others: '—',
      },
    ],
    servicesEyebrow: '서비스별로',
    servicesTitle: '어디서 오셨느냐에 따라 찾는 것.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'iLovePDF 대안',
        body: 'iLovePDF는 폭넓은 작업을 다루며, 개인정보 처리방침에서 전송된 파일을 몇 시간 뒤에 삭제한다고 안내합니다. 그래도 문서는 그 서비스의 서버를 거칩니다. 이는 처리 기록부, 고용주, 직업 윤리가 금지할 수 있는 바로 그 부분입니다. VellumPDF는 파일이 컴퓨터를 떠나지 않고, 계정도 하루 사용 제한도 없이 같은 일상적인 작업을 제공합니다.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Smallpdf 대안',
        body: '역시 스위스 기업인 Smallpdf는 인터페이스를 세심하게 다듬었고, 처리된 파일을 빠르게 삭제한다고 안내합니다. 구조는 여전히 클라우드 방식입니다: 전송하고, 처리하고, 내려받습니다. 계약서, 급여명세서, 의료 기록처럼 어떤 제3자도 문서를 받지 않는 것이 필요한 경우라면, VellumPDF의 로컬 처리는 삭제하겠다는 약속을 전송 자체가 없다는 사실로 바꿔 줍니다.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat 온라인',
        title: 'Adobe Acrobat 온라인 대안',
        body: 'Acrobat의 온라인 도구는 Adobe의 클라우드를 기반으로 하며, 반복적으로 사용하려면 대부분 계정이 필요합니다. 구독형 생태계다운 방식입니다. 압축, 병합, 변환, 서명처럼 일회성 작업이라면 VellumPDF가 무료로, 계정 없이 처리하며 문서는 어떤 클라우드에도 도달하지 않습니다.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'PDF24 대안',
        body: 'PDF24는 무료이며 넉넉하고, 데스크톱 앱도 제공합니다. 다만 온라인 도구는 파일이 해당 업체의 서버를 거칩니다. VellumPDF는 무료라는 점과 브라우저에서의 로컬 처리를 함께 유지하며, 컴퓨터와 휴대폰 모두에서 별도 설치 없이 사용할 수 있고 연결을 꺼도 계속 작동합니다.',
      },
    ],
    verify: {
      heading: '저희 말만 믿지 마세요',
      body: 'VellumPDF 도구를 열고 Wi-Fi를 끈 다음 파일을 처리해 보세요. 아무것도 나갈 필요가 없으므로 모든 것이 작동합니다. 어떤 온라인 도구 모음도 이 시험을 통과하지 못합니다. 그들의 서버가 곧 엔진이기 때문입니다. 네트워크 탭을 열어 두면 IT 부서에서도 2분 만에 확인할 수 있는 내용입니다.',
    },
    final: {
      badge: '다음 단계',
      title: '다음에 손에 쥐게 되는 PDF로 한번 써 보세요.',
      body: '계정도, 할당량도, 워터마크도 없는 무료 PDF 도구입니다. VellumPDF가 마음에 드셨다면 가장 좋은 응원은 주변에 소개해 주시는 것입니다. 그것이 저희의 유일한 마케팅 예산입니다.',
      ctaPrimary: '모든 도구 보기',
      ctaSecondary: '어떻게 가능한가',
    },
    mesh: {
      pre: '더 알아보려면 다음을 참고하세요:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는',
      otherLabel: '처리 기록부용 확인서',
    },
  },
  ru: {
    eyebrow: 'Альтернативы онлайн-сервисам для PDF',
    title: 'Те же инструменты. Другой путь для ваших файлов.',
    intro:
      'iLovePDF, Smallpdf, Adobe онлайн и PDF24 делают свою работу как следует. Разница не в качестве, а в пути документа. У них ваш файл загружается на сервер, обрабатывается, а затем удаляется спустя какое-то время. У VellumPDF он не уходит никогда: обработка выполняется в вашем браузере, на вашем устройстве.',
    tableEyebrow: 'Честное сравнение',
    tableTitle: 'Что действительно меняется.',
    colVellum: 'VellumPDF',
    colOthers: 'Онлайн-сервисы (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Где выполняется обработка',
        vellum: 'В вашем браузере, на вашем устройстве',
        others: 'На их серверах',
      },
      {
        label: 'ваши файлы покидают устройство',
        vellum: 'Никогда',
        others: 'Да — загружаются, затем удаляются спустя какое-то время',
      },
      {
        label: 'Нужен аккаунт',
        vellum: 'Нет',
        others: 'Часто, после первых использований',
      },
      {
        label: 'Ограничения бесплатной версии',
        vellum: 'Никаких: ни по размеру, ни по числу задач',
        others: 'Размер и число задач в день ограничены, в зависимости от тарифа',
      },
      {
        label: 'Водяной знак',
        vellum: 'Никогда',
        others: 'В зависимости от инструмента и тарифа',
      },
      {
        label: 'Работает без подключения к интернету',
        vellum: 'Да — сайт устанавливается как приложение',
        others: 'Нет',
      },
      {
        label: 'Как это проверить',
        vellum: 'Отключите соединение: всё по-прежнему работает',
        others: '—',
      },
    ],
    servicesEyebrow: 'Сервис за сервисом',
    servicesTitle: 'То, что вы ищете, в зависимости от того, откуда вы пришли.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Альтернатива iLovePDF',
        body: 'iLovePDF охватывает широкий круг операций, а его политика конфиденциальности сообщает об удалении загруженных файлов через несколько часов. Тем не менее ваши документы проходят через его серверы — а именно это могут запрещать ваш реестр обработки данных, ваш работодатель или ваша профессиональная этика. VellumPDF предлагает те же привычные операции, при этом файл не покидает ваш компьютер, не нужен аккаунт и нет суточного лимита.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Альтернатива Smallpdf',
        body: 'Smallpdf — тоже швейцарская компания — заботится об интерфейсе и сообщает о быстром удалении обработанных файлов. Но архитектура остаётся облачной: загрузить, обработать, скачать. Если вам нужно именно то, чтобы документ не получила ни одна третья сторона — договор, расчётный листок, медицинское дело, — локальная обработка VellumPDF заменяет обещание удаления отсутствием передачи.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat онлайн',
        title: 'Альтернатива Adobe Acrobat онлайн',
        body: 'Онлайн-инструменты Acrobat опираются на облако Adobe и для большинства регулярных задач требуют аккаунт. Это согласуется с их экосистемой подписок. Для разовой операции — сжать, объединить, преобразовать, подписать — VellumPDF делает это бесплатно, без аккаунта, и документ не попадает ни в какое облако.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Альтернатива PDF24',
        body: 'PDF24 бесплатен и щедр, а также предлагает настольное приложение. Однако его онлайн-инструменты пропускают файлы через свои серверы. VellumPDF сочетает бесплатность И локальную обработку в браузере — на компьютере и на телефоне, без обязательной установки — и продолжает работать даже при отключённом соединении.',
      },
    ],
    verify: {
      heading: 'Не верьте нам на слово',
      body: 'Откройте инструмент VellumPDF, отключите Wi-Fi, затем обработайте файл: всё работает, потому что ничего не нужно отправлять. Ни один онлайн-сервис не пройдёт этот тест — их сервер и есть движок. Это же ваш ИТ-отдел может проверить за две минуты, открыв вкладку «Сеть».',
    },
    final: {
      badge: 'Следующий шаг',
      title: 'Попробуйте на следующем PDF, который попадёт вам в руки.',
      body: 'Бесплатные инструменты для PDF, без аккаунта, без квот и без водяных знаков. Если VellumPDF вас убедит, лучшая поддержка — рассказать о нём окружающим: это наш единственный маркетинговый бюджет.',
      ctaPrimary: 'Посмотреть все инструменты',
      ctaSecondary: 'Как это возможно',
    },
    mesh: {
      pre: 'Чтобы узнать больше: наша',
      privacyLabel: 'страница «Конфиденциальность»',
      mid: ', или',
      otherLabel: 'справка для вашего реестра обработки данных',
    },
  },
  zh: {
    eyebrow: '在线 PDF 套件的替代方案',
    title: '同样的工具，您的文件走另一条路。',
    intro:
      'iLovePDF、Smallpdf、Adobe 在线版或 PDF24 都把工作做得不错。差别不在质量，而在文档所走的路径。在它们那里，您的文件会被上传到服务器、处理，然后在一段时间后删除。在 VellumPDF，文件永远不会离开：处理在您的浏览器中、在您的设备上进行。',
    tableEyebrow: '坦诚的对比',
    tableTitle: '真正不同的地方。',
    colVellum: 'VellumPDF',
    colOthers: '在线套件（iLovePDF、Smallpdf、Adobe……）',
    rows: [
      {
        label: '处理在哪里进行',
        vellum: '在您的浏览器中，在您的设备上',
        others: '在它们的服务器上',
      },
      {
        label: '您的文件是否离开设备',
        vellum: '从不',
        others: '是——先上传，一段时间后再删除',
      },
      {
        label: '是否需要账号',
        vellum: '无需',
        others: '用过几次之后，通常需要',
      },
      {
        label: '免费版的限制',
        vellum: '没有：不限大小，也不限任务数',
        others: '每天的大小和任务数有上限，视套餐而定',
      },
      {
        label: '水印',
        vellum: '从不添加',
        others: '视工具和套餐而定',
      },
      {
        label: '能否离线使用',
        vellum: '可以——网站可以像应用一样安装',
        others: '不能',
      },
      {
        label: '如何验证',
        vellum: '断开网络：一切仍能正常运行',
        others: '—',
      },
    ],
    servicesEyebrow: '逐个服务来看',
    servicesTitle: '您要找的东西，取决于您从哪里来。',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'iLovePDF 的替代方案',
        body: 'iLovePDF 涵盖的操作范围很广，其隐私政策声称，上传的文件会在数小时后删除。但您的文档仍然要经过它们的服务器——而这恰恰可能是您的处理记录册、您的雇主或您的职业操守所禁止的。VellumPDF 提供同样的常用操作，文件不会离开您的电脑，无需账号，也没有每日上限。',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Smallpdf 的替代方案',
        body: 'Smallpdf 同样是一家瑞士公司，界面做得很用心，并声称会很快删除已处理的文件。但其架构依然是云端的：上传、处理、下载。如果您的需求恰恰是不让任何第三方收到文档——合同、工资单、病历——VellumPDF 的本地处理就把“承诺删除”换成了“根本没有传输”。',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat 在线版',
        title: 'Adobe Acrobat 在线版的替代方案',
        body: 'Acrobat 的在线工具依托 Adobe 的云，大多数持续性的使用都需要账号。这与它们的订阅生态是一致的。对于偶尔的操作——压缩、合并、转换、签名——VellumPDF 免费完成，无需账号，文档也不会进入任何云端。',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'PDF24 的替代方案',
        body: 'PDF24 免费而且慷慨，还提供桌面应用。但它的在线工具会让文件经过它们的服务器。VellumPDF 既保持免费，又在浏览器中本地处理，电脑和手机上都一样，无需强制安装——而且网络断开之后仍然可以使用。',
      },
    ],
    verify: {
      heading: '不必只听我们说',
      body: '打开 VellumPDF 的一个工具，关掉 Wi-Fi，然后处理您的文件：一切照常运行，因为没有任何东西需要发送出去。没有任何在线套件能通过这项测试——它们的服务器就是引擎。您所在单位的信息技术部门也可以在两分钟内验证这一点，只需打开“网络”标签页。',
    },
    final: {
      badge: '下一步',
      title: '就拿下一个到您手上的 PDF 来试试。',
      body: '免费的 PDF 工具，无需账号，没有配额，没有水印。如果 VellumPDF 让您信服，最好的接力就是向身边的人介绍它——这是我们唯一的营销预算。',
      ctaPrimary: '查看所有工具',
      ctaSecondary: '这是如何做到的',
    },
    mesh: {
      pre: '想进一步了解：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者',
      otherLabel: '供您的处理记录册使用的说明',
    },
  },
  pl: {
    eyebrow: 'Alternatywy dla pakietów PDF online',
    title: 'Te same narzędzia. Inna droga dla Twoich plików.',
    intro:
      'iLovePDF, Smallpdf, Adobe online czy PDF24 wykonują swoją pracę dobrze. Różnica nie tkwi w jakości: tkwi w trasie dokumentu. U nich Twój plik jest wysyłany na serwer, przetwarzany, a potem usuwany po pewnym czasie. W VellumPDF nigdy nie wychodzi: przetwarzanie odbywa się w Twojej przeglądarce, na Twoim urządzeniu.',
    tableEyebrow: 'Uczciwe porównanie',
    tableTitle: 'Co naprawdę się zmienia.',
    colVellum: 'VellumPDF',
    colOthers: 'Pakiety online (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Gdzie odbywa się przetwarzanie',
        vellum: 'W Twojej przeglądarce, na Twoim urządzeniu',
        others: 'Na ich serwerach',
      },
      {
        label: 'Twoje pliki opuszczają urządzenie',
        vellum: 'Nigdy',
        others: 'Tak — wysyłane, a potem usuwane po pewnym czasie',
      },
      {
        label: 'Obowiązkowe konto',
        vellum: 'Brak',
        others: 'Często, po pierwszych użyciach',
      },
      {
        label: 'Limity wersji darmowej',
        vellum: 'Brak: ani rozmiaru, ani liczby zadań',
        others: 'Rozmiar i liczba zadań dziennie ograniczone, zależnie od planu',
      },
      {
        label: 'Znak wodny',
        vellum: 'Nigdy',
        others: 'Zależnie od narzędzia i planu',
      },
      {
        label: 'Działa offline',
        vellum: 'Tak — stronę można zainstalować jak aplikację',
        others: 'Nie',
      },
      {
        label: 'Jak to sprawdzić',
        vellum: 'Wyłącz swoje połączenie: wszystko nadal działa',
        others: '—',
      },
    ],
    servicesEyebrow: 'Usługa po usłudze',
    servicesTitle: 'Czego szukasz, zależnie od tego, skąd przychodzisz.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternatywa dla iLovePDF',
        body: 'iLovePDF obejmuje szeroki zakres zadań, a jego polityka prywatności zapowiada usunięcie przesłanych plików po kilku godzinach. Mimo to Twoje dokumenty przechodzą przez jego serwery — dokładnie to, czego może zabraniać Twój rejestr przetwarzania, Twój pracodawca lub Twoja deontologia. VellumPDF oferuje te same rutynowe zadania, bez opuszczania pliku Twojego komputera, bez konta i bez dziennego limitu.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternatywa dla Smallpdf',
        body: 'Smallpdf, również szwajcarska firma, dba o interfejs i zapowiada szybkie usuwanie przetworzonych plików. Architektura pozostaje jednak chmurowa: wyślij, przetwórz, pobierz. Jeśli Twoją potrzebą jest właśnie to, by żaden podmiot trzeci nie otrzymał dokumentu — umowa, odcinek wypłaty, dokumentacja medyczna — lokalne przetwarzanie VellumPDF zastępuje obietnicę usunięcia brakiem transferu.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat online',
        title: 'Alternatywa dla Adobe Acrobat online',
        body: 'Narzędzia online Acrobata opierają się na chmurze Adobe i wymagają konta przy większości powtarzanych zastosowań — spójne z tym ekosystemem subskrypcyjnym. Do jednorazowego zadania — kompresji, łączenia, konwersji, podpisania — VellumPDF robi to za darmo, bez konta, a dokument nie trafia do żadnej chmury.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternatywa dla PDF24',
        body: 'PDF24 jest darmowy i hojny, oferuje też aplikację desktopową. Jednak jego narzędzia online przepuszczają pliki przez jego serwery. VellumPDF łączy jednocześnie darmowość I lokalne przetwarzanie w przeglądarce, zarówno na komputerze, jak i na telefonie, bez obowiązkowej instalacji — i nadal działa nawet przy wyłączonym połączeniu.',
      },
    ],
    verify: {
      heading: 'Nie wierz nam wyłącznie na słowo',
      body: 'Otwórz narzędzie VellumPDF, wyłącz Wi-Fi i przetwórz swój plik: wszystko działa, bo nic nie musi wyjść. Żaden pakiet online nie przejdzie tego testu — jego silnikiem jest właśnie serwer. To też może sprawdzić Twój dział IT w dwie minuty, z otwartą kartą Sieć.',
    },
    final: {
      badge: 'Kolejny krok',
      title: 'Wypróbuj przy następnym pliku PDF, który przejdzie przez Twoje ręce.',
      body: 'Darmowe narzędzia PDF, bez konta, bez limitu i bez znaku wodnego. Jeśli VellumPDF Cię przekona, najlepszym wsparciem jest opowiedzieć o nim wokół siebie — to nasz jedyny budżet marketingowy.',
      ctaPrimary: 'Zobacz wszystkie narzędzia',
      ctaSecondary: 'Jak to możliwe',
    },
    mesh: {
      pre: 'Aby dowiedzieć się więcej: nasza',
      privacyLabel: 'strona Prywatność',
      mid: ', albo',
      otherLabel: 'karta do Twojego rejestru czynności przetwarzania',
    },
  },
  tr: {
    eyebrow: 'Çevrimiçi PDF paketlerine alternatifler',
    title: 'Aynı araçlar. Dosyalarınız için başka bir yol.',
    intro:
      'iLovePDF, Smallpdf, çevrimiçi Adobe veya PDF24 işlerini iyi yapıyor. Fark kalitede değil: belgenin izlediği yolda. Onlarla, dosyanız bir sunucuya gönderilir, işlenir ve ardından bir süre sonra silinir. VellumPDF ile hiç çıkmaz: işlem tarayıcınızda, cihazınızda gerçekleştirilir.',
    tableEyebrow: 'Dürüst karşılaştırma',
    tableTitle: 'Gerçekte değişen şey.',
    colVellum: 'VellumPDF',
    colOthers: 'Çevrimiçi paketler (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'İşlemin gerçekleştiği yer',
        vellum: 'Tarayıcınızda, cihazınızda',
        others: 'Onların sunucularında',
      },
      {
        label: 'Dosyalarınız cihazdan çıkıyor mu',
        vellum: 'Asla',
        others: 'Evet — gönderilir, sonra bir süre sonra silinir',
      },
      {
        label: 'Zorunlu hesap',
        vellum: 'Yok',
        others: 'Çoğunlukla, ilk kullanımlardan sonra',
      },
      {
        label: 'Ücretsiz sürümün sınırları',
        vellum: 'Yok: ne boyut ne de görev sayısı',
        others: 'Plana göre günlük boyut ve görev sınırları',
      },
      {
        label: 'Filigran',
        vellum: 'Asla',
        others: 'Araca ve plana göre',
      },
      {
        label: 'Çevrimdışı çalışır mı',
        vellum: 'Evet — site bir uygulama gibi kurulabilir',
        others: 'Hayır',
      },
      {
        label: 'Nasıl doğrulanır',
        vellum: 'Bağlantınızı kesin: her şey çalışmaya devam eder',
        others: '—',
      },
    ],
    servicesEyebrow: 'Hizmet hizmet',
    servicesTitle: 'Nereden geldiğinize göre aradığınız şey.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'iLovePDF’e alternatif',
        body: 'iLovePDF geniş bir görev yelpazesini kapsıyor ve gizlilik politikası, gönderilen dosyaların birkaç saat sonra silindiğini duyuruyor. Yine de belgeleriniz onun sunucularından geçiyor — tam olarak işleme kaydınızın, işvereninizin veya mesleki etik kurallarınızın yasaklayabileceği şey. VellumPDF, dosyanın bilgisayarınızdan çıkmadan, hesapsız ve günlük sınır olmadan aynı rutin görevleri sunar.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Smallpdf’e alternatif',
        body: 'Yine bir İsviçre şirketi olan Smallpdf, arayüze özen gösteriyor ve işlenen dosyaların hızlı bir şekilde silindiğini duyuruyor. Mimari yine de bulut mimarisi: gönder, işle, indir. İhtiyacınız tam olarak hiçbir üçüncü tarafın belgeyi almaması ise — sözleşme, maaş bordrosu, tıbbi kayıt — VellumPDF’in yerel işlemesi, silme vaadinin yerine iletim yapılmamasını koyar.',
      },
      {
        id: 'adobe',
        name: 'Çevrimiçi Adobe Acrobat',
        title: 'Çevrimiçi Adobe Acrobat’a alternatif',
        body: 'Acrobat’ın çevrimiçi araçları Adobe’nin bulutuna dayanır ve çoğu tekrarlanan kullanım için bir hesap ister — bu abonelik ekosistemiyle tutarlı bir durum. Tek seferlik bir görev için — sıkıştırma, birleştirme, dönüştürme, imzalama — VellumPDF bunu ücretsiz, hesapsız yapar ve belge hiçbir buluta ulaşmaz.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'PDF24’e alternatif',
        body: 'PDF24 ücretsiz ve cömert, ayrıca bir masaüstü uygulaması da sunuyor. Ancak çevrimiçi araçları dosyaların onun sunucularından geçmesine neden oluyor. VellumPDF hem ücretsizliği HEM DE tarayıcıda yerel işlemeyi aynı anda korur, hem bilgisayarda hem telefonda, zorunlu kurulum olmadan — ve bağlantı kesildiğinde bile çalışmaya devam eder.',
      },
    ],
    verify: {
      heading: 'Yalnızca sözümüze güvenmeyin',
      body: 'Bir VellumPDF aracını açın, Wi-Fi’ı kapatın ve dosyanızı işleyin: her şey çalışır, çünkü hiçbir şeyin çıkmasına gerek yoktur. Hiçbir çevrimiçi paket bu testi geçemez — onların sunucusu motorun ta kendisidir. Bu, BT departmanınızın Ağ sekmesi açıkken iki dakikada doğrulayabileceği bir şeydir.',
    },
    final: {
      badge: 'Sonraki adım',
      title: 'Elinizden geçecek bir sonraki PDF ile deneyin.',
      body: 'Hesapsız, kotasız ve filigransız ücretsiz PDF araçları. VellumPDF sizi ikna ettiyse, en iyi destek çevrenize bahsetmenizdir — tek pazarlama bütçemiz bu.',
      ctaPrimary: 'Tüm araçlara bak',
      ctaSecondary: 'Bu nasıl mümkün',
    },
    mesh: {
      pre: 'Daha fazla bilgi için:',
      privacyLabel: 'gizlilik sayfamız',
      mid: ', veya',
      otherLabel: 'işleme kaydınız için belge',
    },
  },
  id: {
    eyebrow: 'Alternatif untuk paket PDF daring',
    title: 'Alat yang sama. Jalur lain untuk berkas Anda.',
    intro:
      'iLovePDF, Smallpdf, Adobe daring, atau PDF24 mengerjakan tugasnya dengan baik. Bedanya bukan pada kualitas: melainkan pada perjalanan dokumennya. Dengan mereka, berkas Anda dikirim ke server, diproses, lalu dihapus setelah jangka waktu tertentu. Dengan VellumPDF, berkas itu tidak pernah keluar: pemrosesan dijalankan di peramban Anda, di perangkat Anda.',
    tableEyebrow: 'Perbandingan yang jujur',
    tableTitle: 'Apa yang sebenarnya berubah.',
    colVellum: 'VellumPDF',
    colOthers: 'Paket daring (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Di mana pemrosesan dijalankan',
        vellum: 'Di peramban Anda, di perangkat Anda',
        others: 'Di server mereka',
      },
      {
        label: 'Berkas Anda keluar dari perangkat',
        vellum: 'Tidak pernah',
        others: 'Ya — dikirim lalu dihapus setelah jangka waktu tertentu',
      },
      {
        label: 'Akun wajib',
        vellum: 'Tidak ada',
        others: 'Sering kali, setelah penggunaan pertama',
      },
      {
        label: 'Batasan versi gratis',
        vellum: 'Tidak ada: baik ukuran maupun jumlah tugas',
        others: 'Ukuran dan jumlah tugas per hari dibatasi, sesuai paket',
      },
      {
        label: 'Tanda air',
        vellum: 'Tidak pernah',
        others: 'Tergantung alat dan paket',
      },
      {
        label: 'Berfungsi tanpa koneksi internet',
        vellum: 'Ya — situs dapat dipasang seperti aplikasi',
        others: 'Tidak',
      },
      {
        label: 'Cara memeriksa',
        vellum: 'Matikan koneksi Anda: semuanya tetap berfungsi',
        others: '—',
      },
    ],
    servicesEyebrow: 'Layanan demi layanan',
    servicesTitle: 'Apa yang Anda cari, tergantung asal Anda.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternatif untuk iLovePDF',
        body: 'iLovePDF mencakup berbagai tugas dan kebijakan privasinya mengumumkan penghapusan berkas yang diunggah setelah beberapa jam. Meski begitu, dokumen Anda tetap melewati server mereka — persis yang mungkin dilarang oleh registrasi pemrosesan, pemberi kerja, atau kode etik Anda. VellumPDF menawarkan tugas rutin yang sama tanpa berkas keluar dari komputer Anda, tanpa akun, dan tanpa batas harian.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternatif untuk Smallpdf',
        body: 'Smallpdf, juga perusahaan Swiss, memperhatikan antarmukanya dan mengumumkan penghapusan cepat berkas yang diproses. Namun arsitekturnya tetap berbasis cloud: unggah, proses, unduh. Jika kebutuhan Anda justru agar tidak ada pihak ketiga yang menerima dokumen — kontrak, slip gaji, rekam medis — pemrosesan lokal VellumPDF menggantikan janji penghapusan dengan ketiadaan pengiriman sama sekali.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat on-line',
        title: 'Alternatif untuk Adobe Acrobat daring',
        body: 'Alat daring Acrobat mengandalkan cloud Adobe dan meminta akun untuk sebagian besar penggunaan berulang — sesuai dengan ekosistem langganannya. Untuk tugas sesekali — mengompresi, menggabungkan, mengonversi, menandatangani — VellumPDF melakukannya secara gratis, tanpa akun, dan dokumen tidak pernah sampai ke cloud mana pun.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternatif untuk PDF24',
        body: 'PDF24 gratis dan cukup lengkap, dan juga menawarkan aplikasi desktop. Namun alat daringnya tetap mengirim berkas melalui servernya. VellumPDF mempertahankan sekaligus keduanya, gratis DAN pemrosesan lokal di peramban, baik di komputer maupun ponsel, tanpa instalasi wajib — dan tetap berfungsi bahkan tanpa koneksi internet.',
      },
    ],
    verify: {
      heading: 'Jangan hanya percaya kata-kata kami',
      body: 'Buka sebuah alat VellumPDF, matikan Wi-Fi, dan proses berkas Anda: semuanya tetap berfungsi, karena tidak ada yang perlu keluar. Tidak ada paket daring yang dapat lolos dari pengujian ini — server merekalah mesinnya. Ini juga yang dapat diperiksa departemen TI Anda dalam dua menit, dengan tab Network terbuka.',
    },
    final: {
      badge: 'Langkah berikutnya',
      title: 'Coba dengan PDF berikutnya yang melewati tangan Anda.',
      body: 'Alat PDF gratis, tanpa akun, tanpa kuota, dan tanpa tanda air. Jika VellumPDF meyakinkan Anda, dukungan terbaik adalah membicarakannya kepada orang di sekitar Anda — itulah satu-satunya anggaran pemasaran kami.',
      ctaPrimary: 'Lihat semua alat',
      ctaSecondary: 'Bagaimana ini bisa terjadi',
    },
    mesh: {
      pre: 'Untuk mengetahui lebih lanjut, lihat',
      privacyLabel: 'halaman Privasi kami',
      mid: ', atau',
      otherLabel: 'lembar untuk registrasi pemrosesan Anda',
    },
  },
  nl: {
    eyebrow: 'Alternatieven voor online pdf-suites',
    title: 'Dezelfde tools. Een andere weg voor uw bestanden.',
    intro:
      'iLovePDF, Smallpdf, Adobe online of PDF24 doen hun werk goed. Het verschil zit niet in de kwaliteit: het zit in het traject van het document. Bij hen wordt uw bestand naar een server verzonden, verwerkt en na een bepaalde termijn verwijderd. Bij VellumPDF verlaat het nooit uw apparaat: de verwerking gebeurt in uw browser, op uw eigen apparaat.',
    tableEyebrow: 'De eerlijke vergelijking',
    tableTitle: 'Wat er werkelijk verandert.',
    colVellum: 'VellumPDF',
    colOthers: 'Online suites (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Waar de verwerking plaatsvindt',
        vellum: 'In uw browser, op uw apparaat',
        others: 'Op hun servers',
      },
      {
        label: 'Verlaten uw bestanden het apparaat',
        vellum: 'Nooit',
        others: 'Ja — verzonden en na een bepaalde termijn verwijderd',
      },
      {
        label: 'Verplicht account',
        vellum: 'Geen',
        others: 'Vaak wel, na het eerste gebruik',
      },
      {
        label: 'Beperkingen van de gratis versie',
        vellum: 'Geen: geen limiet op omvang of aantal taken',
        others: 'Omvang en taken per dag beperkt, afhankelijk van het abonnement',
      },
      {
        label: 'Watermerk',
        vellum: 'Nooit',
        others: 'Afhankelijk van de tool en het abonnement',
      },
      {
        label: 'Werkt offline',
        vellum: 'Ja — de site installeert zich als app',
        others: 'Nee',
      },
      {
        label: 'Hoe u het kunt controleren',
        vellum: 'Verbreek uw verbinding: alles blijft werken',
        others: '—',
      },
    ],
    servicesEyebrow: 'Dienst per dienst',
    servicesTitle: 'Wat u zoekt, afhankelijk van waar u vandaan komt.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Alternatief voor iLovePDF',
        body: 'iLovePDF dekt een breed scala aan taken en het privacybeleid kondigt aan dat geüploade bestanden na enkele uren worden verwijderd. Toch gaan uw documenten via hun servers — precies wat uw verwerkingsregister, uw werkgever of uw beroepsethiek kan verbieden. VellumPDF biedt dezelfde alledaagse taken zonder dat het bestand uw computer verlaat, zonder account en zonder dagelijkse limiet.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Alternatief voor Smallpdf',
        body: 'Smallpdf, ook een Zwitsers bedrijf, besteedt zorg aan de interface en kondigt een snelle verwijdering van verwerkte bestanden aan. De architectuur blijft echter die van de cloud: uploaden, verwerken, downloaden. Als uw behoefte juist is dat geen enkele derde partij het document ontvangt — contract, loonstrook, medisch dossier — dan vervangt de lokale verwerking van VellumPDF de belofte van verwijdering door de afwezigheid van verzending.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat online',
        title: 'Alternatief voor Adobe Acrobat online',
        body: 'De online tools van Acrobat steunen op de cloud van Adobe en vragen voor de meeste herhaalde toepassingen een account — logisch binnen dat abonnementsecosysteem. Voor de eenmalige taak — comprimeren, samenvoegen, converteren, ondertekenen — doet VellumPDF dit gratis, zonder account, en komt het document nooit in een cloud terecht.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Alternatief voor PDF24',
        body: 'PDF24 is gratis en genereus, en biedt ook een desktoptoepassing. De online tools ervan laten bestanden echter via hun servers lopen. VellumPDF combineert gratis gebruik MET lokale verwerking in de browser, zowel op de computer als op de telefoon, zonder verplichte installatie — en blijft werken zelfs zonder internetverbinding.',
      },
    ],
    verify: {
      heading: 'Geloof ons niet zomaar op ons woord',
      body: 'Open een tool van VellumPDF, schakel de wifi uit en verwerk uw bestand: alles werkt, omdat er niets hoeft te vertrekken. Geen enkele online suite doorstaat deze test — hun server is de motor. Dit is ook wat uw IT-afdeling in twee minuten kan controleren, met het tabblad Netwerk geopend.',
    },
    final: {
      badge: 'De volgende stap',
      title: 'Probeer het bij het volgende PDF-bestand dat door uw handen gaat.',
      body: 'Gratis pdf-tools, zonder account, zonder quotum en zonder watermerk. Als VellumPDF u overtuigt, is de beste steun erover te vertellen in uw omgeving — dat is ons enige marketingbudget.',
      ctaPrimary: 'Alle tools bekijken',
      ctaSecondary: 'Hoe dit mogelijk is',
    },
    mesh: {
      pre: 'Meer weten: onze',
      privacyLabel: 'privacypagina',
      mid: ', of het',
      otherLabel: 'document voor uw verwerkingsregister',
    },
  },
  vi: {
    eyebrow: 'Lựa chọn thay thế cho các bộ công cụ PDF trực tuyến',
    title: 'Cùng những công cụ đó. Một con đường khác cho tệp của bạn.',
    intro:
      'iLovePDF, Smallpdf, Adobe trực tuyến hay PDF24 đều làm tốt công việc của mình. Khác biệt không nằm ở chất lượng: mà ở hành trình của tài liệu. Ở những dịch vụ đó, tệp của bạn được tải lên máy chủ, xử lý, rồi xóa sau một khoảng thời gian. Với VellumPDF, tệp không bao giờ rời đi: việc xử lý diễn ra trong trình duyệt của bạn, trên thiết bị của bạn.',
    tableEyebrow: 'So sánh trung thực',
    tableTitle: 'Điều thực sự thay đổi.',
    colVellum: 'VellumPDF',
    colOthers: 'Các bộ công cụ trực tuyến (iLovePDF, Smallpdf, Adobe…)',
    rows: [
      {
        label: 'Nơi diễn ra việc xử lý',
        vellum: 'Trong trình duyệt của bạn, trên thiết bị của bạn',
        others: 'Trên máy chủ của họ',
      },
      {
        label: 'Tệp của bạn rời khỏi thiết bị',
        vellum: 'Không bao giờ',
        others: 'Có — được tải lên rồi xóa sau một khoảng thời gian',
      },
      {
        label: 'Yêu cầu tài khoản',
        vellum: 'Không cần',
        others: 'Thường có, sau vài lần sử dụng đầu tiên',
      },
      {
        label: 'Giới hạn của phiên bản miễn phí',
        vellum: 'Không giới hạn: cả dung lượng lẫn số lượng tác vụ',
        others: 'Dung lượng và số tác vụ mỗi ngày bị giới hạn, tùy gói',
      },
      {
        label: 'Hình mờ',
        vellum: 'Không bao giờ',
        others: 'Tùy công cụ và gói sử dụng',
      },
      {
        label: 'Hoạt động ngoại tuyến',
        vellum: 'Có — trang web cài đặt được như một ứng dụng',
        others: 'Không',
      },
      {
        label: 'Cách kiểm chứng',
        vellum: 'Ngắt kết nối mạng: mọi thứ vẫn hoạt động',
        others: '—',
      },
    ],
    servicesEyebrow: 'Từng dịch vụ một',
    servicesTitle: 'Điều bạn đang tìm kiếm, tùy vào nơi bạn đến.',
    services: [
      {
        id: 'ilovepdf',
        name: 'iLovePDF',
        title: 'Lựa chọn thay thế cho iLovePDF',
        body: 'iLovePDF bao phủ nhiều thao tác và chính sách quyền riêng tư của họ cam kết xóa các tệp đã tải lên sau vài giờ. Dù vậy, tài liệu của bạn vẫn đi qua máy chủ của họ — đúng điều mà sổ theo dõi xử lý dữ liệu, người sử dụng lao động hoặc quy tắc đạo đức nghề nghiệp của bạn có thể cấm. VellumPDF cung cấp cùng những thao tác thông dụng đó mà tệp không bao giờ rời khỏi máy của bạn, không cần tài khoản và không giới hạn theo ngày.',
      },
      {
        id: 'smallpdf',
        name: 'Smallpdf',
        title: 'Lựa chọn thay thế cho Smallpdf',
        body: 'Smallpdf, cũng là một công ty Thụy Sĩ, chăm chút giao diện và cam kết xóa nhanh các tệp đã xử lý. Kiến trúc vẫn là điện toán đám mây: tải lên, xử lý, tải xuống. Nếu nhu cầu của bạn chính xác là không để bên thứ ba nào nhận được tài liệu — hợp đồng, phiếu lương, hồ sơ y tế — thì việc xử lý cục bộ của VellumPDF thay thế lời hứa xóa dữ liệu bằng việc hoàn toàn không truyền dữ liệu đi.',
      },
      {
        id: 'adobe',
        name: 'Adobe Acrobat trực tuyến',
        title: 'Lựa chọn thay thế cho Adobe Acrobat trực tuyến',
        body: 'Các công cụ trực tuyến của Acrobat dựa trên đám mây của Adobe và yêu cầu tài khoản cho phần lớn các lần sử dụng lặp lại — điều này phù hợp với hệ sinh thái thuê bao của họ. Với thao tác đơn lẻ — nén, gộp, chuyển đổi, ký — VellumPDF thực hiện miễn phí, không cần tài khoản, và tài liệu không đi vào bất kỳ đám mây nào.',
      },
      {
        id: 'pdf24',
        name: 'PDF24',
        title: 'Lựa chọn thay thế cho PDF24',
        body: 'PDF24 miễn phí và hào phóng, đồng thời cũng cung cấp một ứng dụng máy tính để bàn. Tuy nhiên, các công cụ trực tuyến của họ vẫn đưa tệp đi qua máy chủ. VellumPDF giữ được cả sự miễn phí VÀ việc xử lý cục bộ trong trình duyệt, trên máy tính cũng như điện thoại, không cần cài đặt — và vẫn hoạt động ngay cả khi ngắt kết nối mạng.',
      },
    ],
    verify: {
      heading: 'Đừng chỉ tin vào lời chúng tôi nói',
      body: 'Hãy mở một công cụ của VellumPDF, tắt Wi-Fi, rồi xử lý tệp của bạn: mọi thứ vẫn hoạt động, vì không có gì cần phải rời đi. Không bộ công cụ trực tuyến nào vượt qua được phép thử này — máy chủ của họ chính là động cơ vận hành. Đây cũng là điều bộ phận công nghệ thông tin của bạn có thể kiểm chứng trong hai phút, chỉ cần mở tab Mạng (Network).',
    },
    final: {
      badge: 'Bước tiếp theo',
      title: 'Hãy thử ngay với tệp PDF tiếp theo đi qua tay bạn.',
      body: 'Những công cụ PDF miễn phí, không cần tài khoản, không giới hạn số lần dùng và không hình mờ. Nếu VellumPDF thuyết phục được bạn, cách hỗ trợ tốt nhất là kể lại với những người xung quanh — đó là toàn bộ ngân sách marketing của chúng tôi.',
      ctaPrimary: 'Xem tất cả công cụ',
      ctaSecondary: 'Vì sao có thể làm được điều đó',
    },
    mesh: {
      pre: 'Để tìm hiểu thêm: trang',
      privacyLabel: 'Quyền riêng tư',
      mid: ' của chúng tôi, hoặc',
      otherLabel: 'tài liệu dành cho sổ theo dõi xử lý dữ liệu của bạn',
    },
  },
}

/** Lien vers le comparatif détaillé, écrit en français et en allemand seulement. */
const LIEN_COMPARATIF: Partial<Record<Lang, string>> = {
  fr: 'Comparaison détaillée',
  de: 'Ausführlicher Vergleich',
}

/** Comparatif avec PDF.de, l'autre outil suisse qui travaille dans le navigateur (FR/DE seulement). */
const LIEN_PDF_DE: Partial<Record<Lang, string>> = {
  fr: 'VellumPDF ou PDF.de : l’autre outil suisse sans téléversement',
  de: 'VellumPDF oder PDF.de: das andere Schweizer Werkzeug ohne Upload',
}

export default function Alternatives() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
      {/* En-tête */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300 shadow-card">
          <ArrowLeftRight className="size-5" />
        </span>
        <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
        <SectionTitle as="h1">{t.title}</SectionTitle>
        <EnBref lang={lang} className="mt-5" />
        <p className="mt-4 leading-relaxed text-ink-500">{t.intro}</p>
      </div>

      {/* Tableau comparatif */}
      <section className="mb-16">
        <div className="mb-8">
          <SectionEyebrow>{t.tableEyebrow}</SectionEyebrow>
          <h2 className="font-display text-2xl font-semibold text-ink-900">{t.tableTitle}</h2>
        </div>
        <div className="overflow-x-auto rounded-2xl bg-white shadow-card">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-900/8">
                <th className="p-4" />
                <th className="p-4 font-display text-base font-semibold text-ink-900">
                  {t.colVellum}
                </th>
                <th className="p-4 font-display text-base font-semibold text-ink-500">
                  {t.colOthers}
                </th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.label} className="border-b border-ink-900/5 last:border-0">
                  <th scope="row" className="p-4 align-top font-medium text-ink-800">
                    {row.label}
                  </th>
                  <td className="p-4 align-top">
                    <span className="flex items-start gap-2 text-ink-800">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-600" />
                      {row.vellum}
                    </span>
                  </td>
                  <td className="p-4 align-top leading-relaxed text-ink-500">{row.others}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Service par service */}
      <section className="mb-16">
        <div className="mb-8">
          <SectionEyebrow>{t.servicesEyebrow}</SectionEyebrow>
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            {t.servicesTitle}
          </h2>
        </div>
        <div className="space-y-4">
          {t.services.map((s) => (
            <article key={s.id} id={s.id} className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold text-ink-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-500">{s.body}</p>
              {LIEN_COMPARATIF[lang] && (
                <Link
                  to={withLang(`/alternatives/${s.id === 'adobe' ? 'adobe-acrobat' : s.id}`, lang)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink-800 underline-offset-4 hover:underline"
                >
                  {LIEN_COMPARATIF[lang]}
                  <ArrowRight className="size-4" />
                </Link>
              )}
            </article>
          ))}
        </div>
        {LIEN_PDF_DE[lang] && (
          <p className="mt-6 text-sm text-ink-500">
            <Link
              to={withLang('/alternatives/pdf-de', lang)}
              className="inline-flex items-center gap-1.5 font-medium text-ink-800 underline-offset-4 hover:underline"
            >
              {LIEN_PDF_DE[lang]}
              <ArrowRight className="size-4" />
            </Link>
          </p>
        )}
      </section>

      {/* La vérification */}
      <section className="mb-16 rounded-3xl border border-ink-900/8 bg-vellum-100/60 p-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
            <PlugZap className="size-5" />
          </span>
          <h2 className="font-display text-xl font-semibold text-ink-900">{t.verify.heading}</h2>
        </div>
        <p className="leading-relaxed text-ink-500">{t.verify.body}</p>
      </section>

      {/* Appel à l'action */}
      <section className="ink-texture rounded-3xl bg-ink-900 p-8 md:p-10">
        <div className="mb-2 flex items-center gap-2 text-gold-300">
          <Wrench className="size-4" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">
            {t.final.badge}
          </span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-vellum-50">{t.final.title}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-vellum-300">{t.final.body}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <LinkButton to={withLang('/outils', lang)} variant="gold">
            {t.final.ctaPrimary}
            <ArrowRight className="size-4" />
          </LinkButton>
          <Link
            to={withLang('/confidentialite', lang)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-vellum-200 underline-offset-4 hover:underline"
          >
            <ShieldCheck className="size-4" />
            {t.final.ctaSecondary}
          </Link>
        </div>
      </section>

      {/* Maillage interne */}
      <p className="mt-10 text-center text-sm text-ink-500">
        {t.mesh.pre}{' '}
        <Link
          to={withLang('/confidentialite', lang)}
          className="font-medium text-ink-800 underline-offset-4 hover:underline"
        >
          {t.mesh.privacyLabel}
        </Link>
        {t.mesh.mid}{' '}
        <Link
          to={withLang('/attestation', lang)}
          className="font-medium text-ink-800 underline-offset-4 hover:underline"
        >
          {t.mesh.otherLabel}
        </Link>
        .
      </p>
    </div>
  )
}
