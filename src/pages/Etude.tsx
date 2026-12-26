import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FlaskConical, ShieldCheck, UploadCloud } from 'lucide-react'
import { LinkButton, SectionEyebrow, SectionTitle } from '../components/ui'
import { EnBref } from '../components/EnBref'
import { langFromPath, withLang, type Lang } from '../lib/i18n'

/*
 * Page « Étude » (/etude) : la mesure réseau du 29.08.2026.
 *
 * Tout ce qui est affirmé ici a été OBSERVÉ, pas déduit : un même PDF de test
 * déposé dans l'outil de compression de chaque service, navigateur
 * instrumenté, hôtes résolus par DNS puis whois/RDAP. Les données brutes
 * vivent dans etude/DONNEES.json et le rendu long dans
 * etude/ou-passent-vos-pdf.html.
 *
 * Règles d'écriture, à tenir si la page est modifiée :
 *   - aucun jugement de valeur sur les concurrents, uniquement des faits
 *     datés et vérifiables ;
 *   - Smallpdf reste marqué « non mesuré » — ne jamais combler ce trou par
 *     une supposition ;
 *   - la date du relevé est affichée partout : une mesure est un instantané.
 */

const DATE_RELEVE = '2026-08-29'

interface Releve {
  id: string
  service: string
  /** null = non mesuré. */
  transmis: boolean | null
  quand: string
  destinataire: string
  serveur: string
  tiers?: string
}

interface EtudeContent {
  eyebrow: string
  title: string
  intro: string
  protocolHeading: string
  protocolBody: string
  tableEyebrow: string
  tableTitle: string
  colService: string
  colVerdict: string
  colQuand: string
  colServeur: string
  verdictSent: string
  verdictLocal: string
  verdictNa: string
  releves: Releve[]
  readingHeading: string
  readingBody: string
  closing: { badge: string; title: string; body: string; cta: string }
  caveat: string
  dateLabel: string
}

const content: Record<Lang, EtudeContent> = {
  fr: {
    eyebrow: `Mesure réseau — relevé du ${DATE_RELEVE}`,
    title: 'Où passent vos PDF ?',
    intro:
      'Les outils PDF en ligne promettent tous la même chose : gratuit, sécurisé, fichiers supprimés. Aucun ne ment sur la suppression. Mais supprimer suppose d’abord de recevoir. Nous avons déposé un même document de test dans les plus utilisés d’entre eux, en enregistrant le trafic réseau, pour voir ce qui quitte vraiment l’appareil — et vers où.',
    protocolHeading: 'Le protocole',
    protocolBody:
      'Un seul et même PDF de test — huit pages, contenu explicitement fictif — est déposé dans l’outil de compression de chaque service, dans un navigateur instrumenté qui journalise chaque requête sortante : méthode, hôte destinataire, taille des données envoyées. L’hôte qui reçoit le fichier est ensuite résolu en adresse IP, et son hébergeur identifié par whois. Aucune donnée réelle n’a été exposée, et le test est reproductible par n’importe qui.',
    tableEyebrow: 'Les relevés',
    tableTitle: 'Ce que le réseau a montré',
    colService: 'Service',
    colVerdict: 'Le fichier',
    colQuand: 'Quand',
    colServeur: 'Destination',
    verdictSent: 'Transmis',
    verdictLocal: 'Reste sur l’appareil',
    verdictNa: 'Non mesuré',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Dès le dépôt, avant tout clic sur « Compress »',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Allemagne',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Au dépôt du fichier',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Nuremberg',
        tiers: 'Requête simultanée vers Microsoft Clarity (analyse comportementale de session)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Au dépôt, malgré la mention « Secure » affichée à l’écran',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Nuremberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Sélecteur de fichier natif : notre méthode automatisée n’a pas pu le déclencher',
        serveur: 'Nous préférons ne rien affirmer plutôt que de supposer',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Compression menée à son terme',
        destinataire: 'Aucune requête réseau — zéro octet envoyé',
        serveur: 'Aucun serveur : votre appareil',
      },
    ],
    readingHeading: 'Comment lire ce tableau',
    readingBody:
      'Le point qui compte n’est pas qu’un fichier soit envoyé — c’est le moment où il l’est. Chez les trois services mesurés, le document part au dépôt, avant même que l’utilisateur ait demandé quoi que ce soit. La suppression annoncée intervient donc après le voyage, pas à sa place. Pour un contrat, un bulletin de salaire ou un rapport médical, c’est cette nuance qui décide de la conformité.',
    closing: {
      badge: 'Vérifiez-le vous-même',
      title: 'La meilleure preuve tient en un geste : coupez votre connexion.',
      body:
        'Ouvrez un outil de VellumPDF, coupez le Wi-Fi, traitez votre fichier : tout fonctionne, parce que rien n’a besoin de partir. Aucune suite en ligne ne peut passer ce test — leur serveur est le moteur. Votre service informatique peut refaire la mesure ci-dessus en deux minutes, onglet Réseau ouvert.',
      cta: 'Voir la comparaison outil par outil',
    },
    caveat:
      'Cette mesure est un instantané : les infrastructures et les politiques des services cités peuvent évoluer. Les faits rapportés valent pour la date du relevé et concernent l’outil de compression de chaque service. Aucun d’eux n’a été contacté avant publication ; toute correction documentée sera intégrée.',
    dateLabel: 'Relevé effectué depuis la Suisse le',
  },
  de: {
    eyebrow: `Netzwerkmessung — Erhebung vom ${DATE_RELEVE}`,
    title: 'Wohin gehen Ihre PDF?',
    intro:
      'Online-PDF-Dienste versprechen alle dasselbe: gratis, sicher, Dateien werden gelöscht. Keiner lügt beim Löschen. Doch Löschen setzt Empfangen voraus. Wir haben dasselbe Testdokument bei den meistgenutzten Diensten hochgeladen und dabei den Netzwerkverkehr aufgezeichnet, um zu sehen, was das Gerät wirklich verlässt — und wohin.',
    protocolHeading: 'Das Vorgehen',
    protocolBody:
      'Ein und dasselbe Test-PDF — acht Seiten, ausdrücklich fiktiver Inhalt — wird im Komprimierungswerkzeug jedes Dienstes abgelegt, in einem Browser, der jede ausgehende Anfrage protokolliert: Methode, Zielhost, Grösse der gesendeten Daten. Der empfangende Host wird anschliessend in eine IP-Adresse aufgelöst und sein Hoster per whois bestimmt. Es wurden keine echten Daten preisgegeben, und der Test ist von jedem reproduzierbar.',
    tableEyebrow: 'Die Messwerte',
    tableTitle: 'Was das Netzwerk gezeigt hat',
    colService: 'Dienst',
    colVerdict: 'Die Datei',
    colQuand: 'Wann',
    colServeur: 'Ziel',
    verdictSent: 'Übertragen',
    verdictLocal: 'Bleibt auf dem Gerät',
    verdictNa: 'Nicht gemessen',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Schon beim Ablegen, vor jedem Klick auf « Compress »',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Deutschland',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Beim Ablegen der Datei',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Nürnberg',
        tiers: 'Gleichzeitige Anfrage an Microsoft Clarity (Analyse des Nutzerverhaltens)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Beim Ablegen, trotz des eingeblendeten Hinweises « Secure »',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Nürnberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Nativer Dateidialog: unsere automatisierte Methode konnte ihn nicht auslösen',
        serveur: 'Wir behaupten lieber nichts, als zu vermuten',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Komprimierung vollständig durchgeführt',
        destinataire: 'Keine Netzwerkanfrage — null Byte gesendet',
        serveur: 'Kein Server: Ihr Gerät',
      },
    ],
    readingHeading: 'Wie diese Tabelle zu lesen ist',
    readingBody:
      'Entscheidend ist nicht, dass eine Datei gesendet wird — sondern wann. Bei den drei gemessenen Diensten verlässt das Dokument das Gerät beim Ablegen, noch bevor die Person überhaupt etwas angefordert hat. Das angekündigte Löschen erfolgt also nach der Reise, nicht an ihrer Stelle. Bei einem Vertrag, einer Lohnabrechnung oder einem Arztbericht entscheidet genau dieser Unterschied über die Konformität.',
    closing: {
      badge: 'Prüfen Sie es selbst',
      title: 'Der beste Beweis ist ein Handgriff: trennen Sie die Verbindung.',
      body:
        'Öffnen Sie ein VellumPDF-Werkzeug, schalten Sie das WLAN aus, verarbeiten Sie Ihre Datei: Alles funktioniert, weil nichts übertragen werden muss. Kein Online-Dienst besteht diesen Test — dort ist der Server der Motor. Ihre Informatik kann die obige Messung in zwei Minuten wiederholen, mit offenem Netzwerk-Tab.',
      cta: 'Vergleich Dienst für Dienst ansehen',
    },
    caveat:
      'Diese Messung ist eine Momentaufnahme: Infrastrukturen und Richtlinien der genannten Dienste können sich ändern. Die berichteten Fakten gelten für das Datum der Erhebung und betreffen das Komprimierungswerkzeug des jeweiligen Dienstes. Keiner wurde vor der Veröffentlichung kontaktiert; jede belegte Korrektur wird übernommen.',
    dateLabel: 'Erhebung aus der Schweiz am',
  },
  it: {
    eyebrow: `Misurazione di rete — rilevamento del ${DATE_RELEVE}`,
    title: 'Dove vanno i vostri PDF?',
    intro:
      'Gli strumenti PDF online promettono tutti la stessa cosa: gratuito, sicuro, file cancellati. Nessuno mente sulla cancellazione. Ma cancellare presuppone prima di tutto ricevere. Abbiamo caricato uno stesso documento di test nei servizi più utilizzati, registrando il traffico di rete, per vedere che cosa lascia davvero il dispositivo — e verso dove.',
    protocolHeading: 'Il protocollo',
    protocolBody:
      'Un unico PDF di test — otto pagine, contenuto esplicitamente fittizio — viene caricato nello strumento di compressione di ogni servizio, in un browser strumentato che registra ogni richiesta in uscita: metodo, host destinatario, dimensione dei dati inviati. L’host che riceve il file viene poi risolto in indirizzo IP e il suo hoster identificato tramite whois. Nessun dato reale è stato esposto, e il test è riproducibile da chiunque.',
    tableEyebrow: 'I rilevamenti',
    tableTitle: 'Che cosa ha mostrato la rete',
    colService: 'Servizio',
    colVerdict: 'Il file',
    colQuand: 'Quando',
    colServeur: 'Destinazione',
    verdictSent: 'Trasmesso',
    verdictLocal: 'Resta sul dispositivo',
    verdictNa: 'Non misurato',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Già al caricamento, prima di ogni clic su « Compress »',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Germania',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Al caricamento del file',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Norimberga',
        tiers: 'Richiesta simultanea a Microsoft Clarity (analisi comportamentale di sessione)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Al caricamento, nonostante la dicitura « Secure » mostrata a schermo',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Norimberga',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Selettore di file nativo: il nostro metodo automatizzato non ha potuto attivarlo',
        serveur: 'Preferiamo non affermare nulla piuttosto che supporre',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Compressione portata a termine',
        destinataire: 'Nessuna richiesta di rete — zero byte inviati',
        serveur: 'Nessun server: il vostro dispositivo',
      },
    ],
    readingHeading: 'Come leggere questa tabella',
    readingBody:
      'Il punto non è che un file venga inviato — è quando lo è. Nei tre servizi misurati, il documento parte al caricamento, prima ancora che l’utente abbia chiesto qualcosa. La cancellazione annunciata avviene quindi dopo il viaggio, non al suo posto. Per un contratto, una busta paga o un referto medico, è questa sfumatura a decidere della conformità.',
    closing: {
      badge: 'Verificatelo voi stessi',
      title: 'La prova migliore sta in un gesto: staccate la connessione.',
      body:
        'Aprite uno strumento di VellumPDF, spegnete il Wi-Fi, elaborate il vostro file: tutto funziona, perché nulla deve partire. Nessuna suite online supera questa prova — il loro server è il motore. Il vostro reparto informatico può rifare la misurazione qui sopra in due minuti, con la scheda Rete aperta.',
      cta: 'Vedere il confronto servizio per servizio',
    },
    caveat:
      'Questa misurazione è un’istantanea: le infrastrutture e le politiche dei servizi citati possono evolvere. I fatti riportati valgono per la data del rilevamento e riguardano lo strumento di compressione di ciascun servizio. Nessuno di essi è stato contattato prima della pubblicazione; ogni correzione documentata sarà integrata.',
    dateLabel: 'Rilevamento effettuato dalla Svizzera il',
  },
  en: {
    eyebrow: `Network measurement — recorded ${DATE_RELEVE}`,
    title: 'Where do your PDFs go?',
    intro:
      'Online PDF tools all promise the same thing: free, secure, files deleted. None of them lie about the deletion. But deleting requires receiving first. We dropped the same test document into the most widely used ones while recording network traffic, to see what actually leaves your device — and where it goes.',
    protocolHeading: 'The protocol',
    protocolBody:
      'One and the same test PDF — eight pages, explicitly fictional content — is dropped into each service’s compression tool, in a browser instrumented to log every outgoing request: method, destination host, size of the data sent. The host receiving the file is then resolved to an IP address and its hosting provider identified via whois. No real data was exposed, and the test is reproducible by anyone.',
    tableEyebrow: 'The measurements',
    tableTitle: 'What the network showed',
    colService: 'Service',
    colVerdict: 'The file',
    colQuand: 'When',
    colServeur: 'Destination',
    verdictSent: 'Uploaded',
    verdictLocal: 'Stays on device',
    verdictNa: 'Not measured',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'On drop, before any click on “Compress”',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Germany',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'On file drop',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Nuremberg',
        tiers: 'Simultaneous request to Microsoft Clarity (session behaviour analytics)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'On drop, despite the “Secure” badge shown on screen',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Nuremberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Native file picker: our automated method could not trigger it',
        serveur: 'We would rather state nothing than assume',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Compression completed',
        destinataire: 'No network request — zero bytes sent',
        serveur: 'No server: your own device',
      },
    ],
    readingHeading: 'How to read this table',
    readingBody:
      'The point is not that a file gets sent — it is when. In all three measured services, the document leaves on drop, before the person has asked for anything at all. The advertised deletion therefore happens after the journey, not instead of it. For a contract, a payslip or a medical report, that nuance is what decides compliance.',
    closing: {
      badge: 'Verify it yourself',
      title: 'The best proof takes one gesture: cut your connection.',
      body:
        'Open a VellumPDF tool, switch off Wi-Fi, process your file: everything works, because nothing needs to leave. No online suite passes this test — their server is the engine. Your IT department can reproduce the measurement above in two minutes with the Network tab open.',
      cta: 'See the tool-by-tool comparison',
    },
    caveat:
      'This measurement is a snapshot: the infrastructure and policies of the services named may change. The facts reported hold for the date of the measurement and concern each service’s compression tool. None of them was contacted before publication; any documented correction will be incorporated.',
    dateLabel: 'Measured from Switzerland on',
  },
  es: {
    eyebrow: `Medición de red — registro del ${DATE_RELEVE}`,
    title: '¿A dónde van sus PDF?',
    intro:
      'Las herramientas de PDF en línea prometen todas lo mismo: gratis, seguro, archivos eliminados. Ninguna miente sobre la eliminación. Pero eliminar supone antes recibir. Hemos depositado un mismo documento de prueba en las herramientas más utilizadas, registrando el tráfico de red, para ver qué sale realmente del dispositivo — y hacia dónde.',
    protocolHeading: 'El protocolo',
    protocolBody:
      'Un mismo PDF de prueba — ocho páginas, contenido explícitamente ficticio — se deposita en la herramienta de compresión de cada servicio, en un navegador instrumentado que registra cada solicitud saliente: método, host de destino, tamaño de los datos enviados. El host que recibe el archivo se resuelve después a una dirección IP, y su proveedor de alojamiento se identifica mediante whois. No se expuso ningún dato real, y la prueba es reproducible por cualquiera.',
    tableEyebrow: 'Los registros',
    tableTitle: 'Lo que mostró la red',
    colService: 'Servicio',
    colVerdict: 'El archivo',
    colQuand: 'Cuándo',
    colServeur: 'Destino',
    verdictSent: 'Enviado',
    verdictLocal: 'Permanece en el dispositivo',
    verdictNa: 'No medido',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Ya desde el depósito, antes de hacer clic en «Compress»',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Alemania',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Al depositar el archivo',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Núremberg',
        tiers: 'Solicitud simultánea a Microsoft Clarity (análisis de comportamiento de sesión)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Al depositar, pese al aviso «Secure» que aparece en pantalla',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Núremberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Selector de archivos nativo: nuestro método automatizado no pudo activarlo',
        serveur: 'Preferimos no afirmar nada antes que suponer',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Compresión llevada a término',
        destinataire: 'Ninguna solicitud de red — cero bytes enviados',
        serveur: 'Ningún servidor: su propio dispositivo',
      },
    ],
    readingHeading: 'Cómo leer esta tabla',
    readingBody:
      'Lo que importa no es que se envíe un archivo — es el momento en que se envía. En los tres servicios medidos, el documento sale al depositarlo, antes incluso de que el usuario haya pedido nada. La eliminación anunciada llega, por tanto, después del viaje, no en su lugar. Para un contrato, una nómina o un informe médico, es este matiz el que decide la conformidad.',
    closing: {
      badge: 'Compruébelo usted mismo',
      title: 'La mejor prueba cabe en un gesto: corte su conexión.',
      body:
        'Abra una herramienta de VellumPDF, apague el Wi-Fi, procese su archivo: todo funciona, porque no hace falta que nada salga. Ninguna suite en línea puede pasar esta prueba — su servidor es el motor. Su departamento de informática puede repetir la medición anterior en dos minutos, con la pestaña Red abierta.',
      cta: 'Ver la comparación herramienta por herramienta',
    },
    caveat:
      'Esta medición es un instante: las infraestructuras y las políticas de los servicios citados pueden cambiar. Los hechos indicados son válidos para la fecha del registro y se refieren a la herramienta de compresión de cada servicio. Ninguno de ellos fue contactado antes de la publicación; toda corrección documentada será incorporada.',
    dateLabel: 'Registro realizado desde Suiza el',
  },
  pt: {
    eyebrow: `Medição de rede — levantamento de ${DATE_RELEVE}`,
    title: 'Para onde vão os seus PDF?',
    intro:
      'As ferramentas de PDF on-line prometem todas a mesma coisa: gratuito, seguro, arquivos apagados. Nenhuma mente sobre a exclusão. Mas apagar supõe primeiro receber. Depositamos um mesmo documento de teste nas ferramentas mais usadas, registrando o tráfego de rede, para ver o que realmente sai do dispositivo — e para onde.',
    protocolHeading: 'O protocolo',
    protocolBody:
      'Um mesmo PDF de teste — oito páginas, conteúdo explicitamente fictício — é depositado na ferramenta de compressão de cada serviço, em um navegador instrumentado que registra cada requisição de saída: método, host de destino, tamanho dos dados enviados. O host que recebe o arquivo é então resolvido para um endereço IP, e o seu provedor de hospedagem é identificado por whois. Nenhum dado real foi exposto, e o teste pode ser reproduzido por qualquer pessoa.',
    tableEyebrow: 'Os levantamentos',
    tableTitle: 'O que a rede mostrou',
    colService: 'Serviço',
    colVerdict: 'O arquivo',
    colQuand: 'Quando',
    colServeur: 'Destino',
    verdictSent: 'Enviado',
    verdictLocal: 'Permanece no dispositivo',
    verdictNa: 'Não medido',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Já no depósito, antes de clicar em «Compress»',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Alemanha',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Ao depositar o arquivo',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Nuremberg',
        tiers: 'Requisição simultânea ao Microsoft Clarity (análise de comportamento da sessão)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Ao depositar, apesar do aviso «Secure» exibido na tela',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Nuremberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Seletor de arquivos nativo: o nosso método automatizado não conseguiu acioná-lo',
        serveur: 'Preferimos não afirmar nada a supor',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Compressão concluída',
        destinataire: 'Nenhuma requisição de rede — zero byte enviado',
        serveur: 'Nenhum servidor: o seu próprio dispositivo',
      },
    ],
    readingHeading: 'Como ler esta tabela',
    readingBody:
      'O que importa não é que um arquivo seja enviado — é o momento em que ele é enviado. Nos três serviços medidos, o documento sai no depósito, antes mesmo de o usuário ter pedido qualquer coisa. A exclusão anunciada vem, portanto, depois da viagem, não no lugar dela. Para um contrato, um holerite ou um laudo médico, é essa nuance que decide a conformidade.',
    closing: {
      badge: 'Verifique você mesmo',
      title: 'A melhor prova cabe em um gesto: desligue a sua conexão.',
      body:
        'Abra uma ferramenta do VellumPDF, desligue o Wi-Fi, processe o seu arquivo: tudo funciona, porque nada precisa sair. Nenhuma suíte on-line consegue passar nesse teste — o servidor dela é o motor. O seu departamento de TI pode refazer a medição acima em dois minutos, com a aba Rede aberta.',
      cta: 'Ver a comparação ferramenta por ferramenta',
    },
    caveat:
      'Esta medição é um instante: as infraestruturas e as políticas dos serviços citados podem mudar. Os fatos indicados valem para a data do levantamento e se referem à ferramenta de compressão de cada serviço. Nenhum deles foi contatado antes da publicação; toda correção documentada será incorporada.',
    dateLabel: 'Levantamento feito a partir da Suíça em',
  },
  hi: {
    eyebrow: `नेटवर्क माप — ${DATE_RELEVE} का आँकड़ा`,
    title: 'आपकी PDF कहाँ जाती हैं?',
    intro:
      'ऑनलाइन PDF टूल सब एक ही वादा करते हैं: मुफ़्त, सुरक्षित, फ़ाइलें मिटाई गईं। कोई भी मिटाने के बारे में झूठ नहीं बोलता। लेकिन मिटाने के लिए पहले प्राप्त करना पड़ता है। हमने इनमें सबसे ज़्यादा इस्तेमाल होने वालों में एक ही परीक्षण दस्तावेज़ डाला और नेटवर्क ट्रैफ़िक दर्ज किया, यह देखने के लिए कि डिवाइस से सचमुच क्या बाहर जाता है — और कहाँ।',
    protocolHeading: 'प्रोटोकॉल',
    protocolBody:
      'एक ही परीक्षण PDF — आठ पृष्ठ, स्पष्ट रूप से काल्पनिक सामग्री — हर सेवा के कंप्रेशन टूल में डाली जाती है, एक ऐसे ब्राउज़र में जो हर बाहर जाने वाले अनुरोध को दर्ज करता है: तरीका, प्राप्तकर्ता होस्ट, भेजे गए डेटा का आकार। फ़ाइल पाने वाले होस्ट को फिर IP पते में बदला जाता है, और whois से उसके होस्टिंग प्रदाता की पहचान की जाती है। कोई असली डेटा उजागर नहीं हुआ, और यह परीक्षण कोई भी दोहरा सकता है।',
    tableEyebrow: 'दर्ज आँकड़े',
    tableTitle: 'नेटवर्क ने क्या दिखाया',
    colService: 'सेवा',
    colVerdict: 'फ़ाइल',
    colQuand: 'कब',
    colServeur: 'गंतव्य',
    verdictSent: 'भेजी गई',
    verdictLocal: 'डिवाइस पर रहती है',
    verdictNa: 'नापा नहीं गया',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'डाले जाते ही, “Compress” पर किसी भी क्लिक से पहले',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, जर्मनी',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'फ़ाइल डालते समय',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, नूरेमबर्ग',
        tiers: 'Microsoft Clarity को साथ-साथ अनुरोध (सत्र के व्यवहार का विश्लेषण)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'डालते समय, स्क्रीन पर दिखाए गए “Secure” के बावजूद',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, नूरेमबर्ग',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'नेटिव फ़ाइल चयनकर्ता: हमारी स्वचालित विधि उसे चालू नहीं कर सकी',
        serveur: 'हम अनुमान लगाने के बजाय कुछ भी न कहना बेहतर समझते हैं',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'कंप्रेशन अंत तक पूरा हुआ',
        destinataire: 'कोई नेटवर्क अनुरोध नहीं — शून्य बाइट भेजे गए',
        serveur: 'कोई सर्वर नहीं: आपका डिवाइस',
      },
    ],
    readingHeading: 'इस तालिका को कैसे पढ़ें',
    readingBody:
      'मायने यह नहीं रखता कि फ़ाइल भेजी जाती है — मायने यह रखता है कि कब भेजी जाती है। मापी गई तीनों सेवाओं में दस्तावेज़ डालते ही चला जाता है, उपयोगकर्ता के कुछ भी माँगने से पहले। इसलिए बताया गया मिटाना यात्रा के बाद होता है, उसकी जगह नहीं। किसी अनुबंध, वेतन पर्ची या मेडिकल रिपोर्ट के लिए, अनुपालन यही बारीकी तय करती है।',
    closing: {
      badge: 'खुद जाँचें',
      title: 'सबसे अच्छा सबूत एक कदम में है: अपना कनेक्शन बंद कर दें।',
      body:
        'VellumPDF का कोई टूल खोलें, Wi-Fi बंद करें, अपनी फ़ाइल प्रोसेस करें: सब कुछ चलता है, क्योंकि कुछ भी बाहर जाने की ज़रूरत नहीं। कोई ऑनलाइन सूट यह परीक्षण पास नहीं कर सकता — उनका सर्वर ही उनका इंजन है। आपका आईटी विभाग ऊपर का माप दो मिनट में दोबारा कर सकता है, नेटवर्क टैब खोलकर।',
      cta: 'टूल-दर-टूल तुलना देखें',
    },
    caveat:
      'यह माप एक तात्कालिक तस्वीर है: उल्लिखित सेवाओं का बुनियादी ढाँचा और नीतियाँ बदल सकती हैं। जो तथ्य बताए गए हैं वे माप की तारीख़ के लिए सही हैं और हर सेवा के कंप्रेशन टूल से जुड़े हैं। प्रकाशन से पहले इनमें से किसी से संपर्क नहीं किया गया; कोई भी प्रलेखित सुधार शामिल किया जाएगा।',
    dateLabel: 'स्विट्ज़रलैंड से किया गया माप, तारीख़:',
  },
  ar: {
    eyebrow: `قياس الشبكة — تسجيل بتاريخ ${DATE_RELEVE}`,
    title: 'أين تمر ملفات PDF الخاصة بك؟',
    intro:
      'تعد أدوات PDF عبر الإنترنت جميعها بالشيء نفسه: مجانية وآمنة وتُحذف الملفات. ولا أحد منها يكذب بشأن الحذف. لكن الحذف يفترض أولًا أن تتلقى الملف. وضعنا مستندًا تجريبيًا واحدًا في أكثرها استخدامًا، مع تسجيل حركة الشبكة، لنرى ما الذي يغادر الجهاز فعلًا — وإلى أين.',
    protocolHeading: 'المنهجية',
    protocolBody:
      'يُوضع ملف PDF تجريبي واحد — من ثماني صفحات، ومحتواه وهمي صراحةً — في أداة الضغط لدى كل خدمة، داخل متصفح مجهَّز يسجّل كل طلب صادر: الطريقة، والمضيف المستلم، وحجم البيانات المرسلة. ثم يُحلَّل المضيف الذي يستلم الملف إلى عنوان IP، وتُحدَّد الجهة المستضيفة له بأداة whois. ولم تُعرَّض أي بيانات حقيقية، ويمكن لأي شخص إعادة الاختبار.',
    tableEyebrow: 'التسجيلات',
    tableTitle: 'ما أظهرته الشبكة',
    colService: 'الخدمة',
    colVerdict: 'الملف',
    colQuand: 'متى',
    colServeur: 'الوجهة',
    verdictSent: 'أُرسل',
    verdictLocal: 'يبقى على الجهاز',
    verdictNa: 'لم يُقَس',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'منذ لحظة الإفلات، قبل أي نقرة على «Compress»',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH، ألمانيا',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'عند إفلات الملف',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner، نورمبرغ',
        tiers: 'طلب متزامن إلى Microsoft Clarity (تحليل سلوك الجلسة)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'عند الإفلات، رغم عبارة «Secure» المعروضة على الشاشة',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner، نورمبرغ',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'منتقي الملفات الأصلي: لم تستطع طريقتنا الآلية تشغيله',
        serveur: 'نفضّل ألا نؤكد شيئًا على أن نفترض',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'الضغط جرى حتى نهايته',
        destinataire: 'لا يوجد أي طلب شبكة — صفر بايت مُرسَل',
        serveur: 'لا يوجد خادم: جهازك',
      },
    ],
    readingHeading: 'كيف تقرأ هذا الجدول',
    readingBody:
      'ليس المهم أن يُرسل ملف — بل اللحظة التي يُرسل فيها. فعند الخدمات الثلاث التي قِيست، يغادر المستند عند الإفلات، قبل أن يطلب المستخدم أي شيء. فالحذف المعلن يأتي بعد الرحلة، لا بدلًا منها. وبالنسبة إلى عقد أو كشف راتب أو تقرير طبي، فإن هذه الفروق الدقيقة هي ما يحسم الامتثال.',
    closing: {
      badge: 'تحقق بنفسك',
      title: 'أفضل دليل يكمن في حركة واحدة: اقطع اتصالك.',
      body:
        'افتح إحدى أدوات VellumPDF، واقطع الـ Wi-Fi، وعالج ملفك: يعمل كل شيء، لأن شيئًا لا يحتاج إلى المغادرة. ولا تستطيع أي حزمة عبر الإنترنت اجتياز هذا الاختبار — فخادمها هو المحرك. ويستطيع قسم تقنية المعلومات لديك إعادة القياس أعلاه في دقيقتين، وعلامة تبويب الشبكة مفتوحة.',
      cta: 'عرض المقارنة أداة بأداة',
    },
    caveat:
      'هذا القياس لقطة: قد تتغير البنى التحتية وسياسات الخدمات المذكورة. وتسري الوقائع المذكورة على تاريخ التسجيل وتخص أداة الضغط لدى كل خدمة. ولم يُتصل بأي منها قبل النشر؛ وسيُدرج أي تصحيح موثَّق.',
    dateLabel: 'سُجِّل من سويسرا بتاريخ',
  },
  th: {
    eyebrow: `การวัดเครือข่าย — บันทึกเมื่อ ${DATE_RELEVE}`,
    title: 'PDF ของคุณไปที่ไหน',
    intro:
      'เครื่องมือ PDF ออนไลน์ทุกแห่งสัญญาเรื่องเดียวกัน คือฟรี ปลอดภัย ลบไฟล์ให้ ไม่มีแห่งใดโกหกเรื่องการลบ แต่การลบต้องเริ่มจากการได้รับไฟล์ก่อน เรานำเอกสารทดสอบฉบับเดียวกันไปวางในบริการที่ใช้กันมากที่สุด พร้อมบันทึกทราฟฟิกเครือข่าย เพื่อดูว่าอะไรออกจากอุปกรณ์จริง ๆ และไปที่ไหน',
    protocolHeading: 'วิธีการ',
    protocolBody:
      'PDF ทดสอบฉบับเดียว ยาวแปดหน้า เนื้อหาเป็นเรื่องสมมติอย่างชัดเจน ถูกวางในเครื่องมือบีบอัดของแต่ละบริการ ในเบราว์เซอร์ที่ติดตั้งเครื่องมือบันทึกทุกคำขอขาออก ได้แก่ วิธีการ โฮสต์ปลายทาง และขนาดข้อมูลที่ส่ง จากนั้นโฮสต์ที่รับไฟล์ถูกแปลงเป็นที่อยู่ IP และระบุผู้ให้บริการโฮสติ้งด้วย whois ไม่มีข้อมูลจริงถูกเปิดเผย และใครก็ทำการทดสอบซ้ำได้',
    tableEyebrow: 'บันทึกที่ได้',
    tableTitle: 'สิ่งที่เครือข่ายแสดงให้เห็น',
    colService: 'บริการ',
    colVerdict: 'ไฟล์',
    colQuand: 'เมื่อไร',
    colServeur: 'ปลายทาง',
    verdictSent: 'ถูกส่ง',
    verdictLocal: 'อยู่บนอุปกรณ์',
    verdictNa: 'ไม่ได้วัด',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'ทันทีที่วาง ก่อนคลิก “Compress”',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, เยอรมนี',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'เมื่อวางไฟล์',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, นูเรมเบิร์ก',
        tiers: 'คำขอพร้อมกันไปยัง Microsoft Clarity (การวิเคราะห์พฤติกรรมในเซสชัน)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'เมื่อวาง ทั้งที่หน้าจอแสดงข้อความ “Secure”',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, นูเรมเบิร์ก',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'ตัวเลือกไฟล์ของระบบ วิธีอัตโนมัติของเราเรียกใช้ไม่ได้',
        serveur: 'เราเลือกที่จะไม่ยืนยันสิ่งใด แทนที่จะสันนิษฐาน',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'บีบอัดเสร็จสมบูรณ์',
        destinataire: 'ไม่มีคำขอเครือข่าย ส่งออกศูนย์ไบต์',
        serveur: 'ไม่มีเซิร์ฟเวอร์ คืออุปกรณ์ของคุณ',
      },
    ],
    readingHeading: 'วิธีอ่านตารางนี้',
    readingBody:
      'ประเด็นสำคัญไม่ใช่ว่าไฟล์ถูกส่งหรือไม่ แต่คือช่วงเวลาที่ถูกส่ง ในสามบริการที่วัด เอกสารถูกส่งตั้งแต่เมื่อวาง ก่อนที่ผู้ใช้จะสั่งอะไรเสียอีก การลบที่ประกาศไว้จึงเกิดหลังการเดินทาง ไม่ได้มาแทนที่การเดินทาง สำหรับสัญญา สลิปเงินเดือน หรือรายงานทางการแพทย์ ความแตกต่างนี้ตัดสินว่าสอดคล้องกับกฎหมายหรือไม่',
    closing: {
      badge: 'ตรวจสอบด้วยตัวคุณเอง',
      title: 'หลักฐานที่ดีที่สุดใช้เพียงการกระทำเดียว คือตัดการเชื่อมต่ออินเทอร์เน็ต',
      body:
        'เปิดเครื่องมือของ VellumPDF ปิด Wi-Fi แล้วประมวลผลไฟล์ของคุณ ทุกอย่างทำงานได้ เพราะไม่มีสิ่งใดต้องถูกส่งออกไป ไม่มีชุดเครื่องมือออนไลน์ใดผ่านการทดสอบนี้ได้ เพราะเซิร์ฟเวอร์ของพวกเขาคือตัวเครื่องมือ ฝ่ายไอทีของคุณทำการวัดข้างต้นซ้ำได้ในสองนาที โดยเปิดแท็บ Network',
      cta: 'ดูการเปรียบเทียบทีละเครื่องมือ',
    },
    caveat:
      'การวัดนี้เป็นภาพ ณ ขณะหนึ่ง โครงสร้างพื้นฐานและนโยบายของบริการที่กล่าวถึงอาจเปลี่ยนแปลงได้ ข้อเท็จจริงที่รายงานใช้ได้ ณ วันที่บันทึก และเกี่ยวกับเครื่องมือบีบอัดของแต่ละบริการ ไม่มีบริการใดถูกติดต่อก่อนเผยแพร่ และการแก้ไขที่มีหลักฐานจะถูกนำมารวมไว้',
    dateLabel: 'บันทึกจากสวิตเซอร์แลนด์เมื่อ',
  },
  ja: {
    eyebrow: `ネットワーク計測 — ${DATE_RELEVE}の調査`,
    title: 'あなたのPDFは、どこへ行きますか？',
    intro:
      'オンラインのPDFツールは、どれも同じことを約束します。無料で、安全で、ファイルは削除される、と。削除について嘘をつくサービスはありません。しかし、削除するには、まず受け取っていなければなりません。そこで、同じテスト用ドキュメントを、よく使われるツールに入れ、ネットワークの通信を記録して、実際に何がデバイスから出ていくのか、そして、どこへ行くのかを調べました。',
    protocolHeading: '手順',
    protocolBody:
      '同じテスト用のPDF（8ページ、内容は明らかに架空のもの）を、各サービスの圧縮ツールに入れます。計測用のブラウザーが、外に出るすべてのリクエスト（メソッド、宛先ホスト、送信データのサイズ）を記録します。次に、ファイルを受け取ったホストをIPアドレスに解決し、そのホスティング事業者をwhoisで特定します。実際のデータは一切さらされておらず、このテストは、誰でも再現できます。',
    tableEyebrow: '調査結果',
    tableTitle: 'ネットワークが示したもの',
    colService: 'サービス',
    colVerdict: 'ファイル',
    colQuand: 'タイミング',
    colServeur: '送信先',
    verdictSent: '送信された',
    verdictLocal: 'デバイスに残った',
    verdictNa: '未計測',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'ドロップした時点で。「Compress」をクリックする前から',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH、ドイツ',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'ファイルをドロップしたとき',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner、ニュルンベルク',
        tiers: 'Microsoft Clarity（セッションの行動分析）への同時リクエスト',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: '画面に「Secure」と表示されているにもかかわらず、ドロップしたとき',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner、ニュルンベルク',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'ネイティブのファイル選択画面です。当社の自動化の手法では、操作できませんでした',
        serveur: '推測で述べるより、何も断定しない方を選びます',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: '圧縮の完了時',
        destinataire: 'ネットワークへのリクエストはありません — 送信は0バイト',
        serveur: 'サーバーはありません。お使いのデバイスそのものです',
      },
    ],
    readingHeading: 'この表の読み方',
    readingBody:
      '重要なのは、ファイルが送信されるかどうかではなく、いつ送信されるかです。計測した3つのサービスでは、ユーザーが何かを頼む前の、ドロップした時点で、ドキュメントが外に出ていました。ですから、予告されている削除は、移動のあとに来るもので、移動の代わりにはなりません。契約書、給与明細、診断書にとっては、この違いが、法令への適合を左右します。',
    closing: {
      badge: 'ご自身で確かめてください',
      title: '最良の証拠は、ひとつの動作に収まります。接続を切ってみてください。',
      body:
        'VellumPDFのツールを開き、Wi-Fiを切って、ファイルを処理してみてください。何も外に出る必要がないので、すべてが動きます。このテストに通るオンラインサービスはありません。サーバーこそが、エンジンだからです。上の計測は、ネットワークのタブを開けば、IT部門が2分でやり直せます。',
      cta: 'ツールごとの比較を見る',
    },
    caveat:
      'この計測は、ある一瞬のものです。取り上げたサービスの基盤や方針は、変わることがあります。記載した事実は、調査の日付における、各サービスの圧縮ツールについてのものです。公開の前に、いずれのサービスにも連絡していません。根拠のある訂正は、すべて反映します。',
    dateLabel: 'スイスから実施した調査の日付：',
  },
  uk: {
    eyebrow: `Вимірювання мережі — спостереження від ${DATE_RELEVE}`,
    title: 'Куди потрапляють Ваші PDF?',
    intro:
      'Усі онлайн-інструменти для PDF обіцяють те саме: безкоштовно, безпечно, файли видаляються. Ніхто не бреше щодо видалення. Але видалити можна лише те, що спершу отримано. Ми завантажили один і той самий тестовий документ у найпоширеніші інструменти, записуючи мережевий трафік, щоб побачити, що насправді залишає пристрій і куди саме.',
    protocolHeading: 'Протокол',
    protocolBody:
      'Один і той самий тестовий PDF (вісім сторінок, вміст явно вигаданий) завантажують в інструмент стиснення кожного сервісу, у браузері з вимірювальним обладнанням, який записує кожен вихідний запит: метод, цільовий хост, обсяг надісланих даних. Потім хост, що отримує файл, зіставляють з IP-адресою, а його хостинг-провайдера визначають через whois. Жодних реальних даних не розкрито, і будь-хто може відтворити цей тест.',
    tableEyebrow: 'Спостереження',
    tableTitle: 'Що показала мережа',
    colService: 'Сервіс',
    colVerdict: 'Файл',
    colQuand: 'Коли',
    colServeur: 'Призначення',
    verdictSent: 'Надіслано',
    verdictLocal: 'Залишається на пристрої',
    verdictNa: 'Не виміряно',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Одразу під час завантаження, ще до натискання «Compress»',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Німеччина',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Під час завантаження файлу',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Нюрнберг',
        tiers: 'Одночасний запит до Microsoft Clarity (аналіз поведінки під час сеансу)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Під час завантаження, попри повідомлення «Secure» на екрані',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Нюрнберг',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Рідний засіб вибору файлів: наш автоматизований метод не зміг його задіяти',
        serveur: 'Ми воліємо нічого не стверджувати, ніж припускати',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Стиснення завершено',
        destinataire: 'Жодного мережевого запиту: нуль байтів надіслано',
        serveur: 'Жодного сервера: Ваш власний пристрій',
      },
    ],
    readingHeading: 'Як читати цю таблицю',
    readingBody:
      'Важливо не те, що файл надсилається, а те, коли саме це відбувається. У всіх трьох виміряних сервісах документ залишає пристрій під час завантаження, ще до того, як користувач щось запросив. Заявлене видалення відбувається, отже, після подорожі, а не замість неї. Для договору, розрахункового листка чи медичного висновку саме цей нюанс вирішує питання відповідності.',
    closing: {
      badge: 'Перевірте самі',
      title: 'Найкращий доказ вміщується в один жест: вимкніть зʼєднання.',
      body:
        'Відкрийте інструмент VellumPDF, вимкніть Wi-Fi, обробіть файл: усе працює, бо нічому залишати пристрій. Жоден онлайн-набір не пройде цей тест: його сервер і є його рушієм. Ваш ІТ-відділ може повторити наведене вище вимірювання за дві хвилини, з відкритою вкладкою «Мережа».',
      cta: 'Переглянути порівняння інструмент за інструментом',
    },
    caveat:
      'Це вимірювання — знімок моменту: інфраструктура та політики названих сервісів можуть змінюватися. Наведені факти чинні на дату спостереження й стосуються інструмента стиснення кожного сервісу. Жоден із них не отримував повідомлення до публікації; будь-яке задокументоване виправлення буде враховано.',
    dateLabel: 'Спостереження здійснено зі Швейцарії',
  },
  ko: {
    eyebrow: `네트워크 측정 — ${DATE_RELEVE} 조사`,
    title: 'PDF는 어디로 가나요?',
    intro:
      '온라인 PDF 도구는 모두 똑같이 약속합니다: 무료, 안전, 파일 삭제. 삭제에 대해 거짓말을 하는 곳은 없습니다. 그러나 삭제하려면 먼저 받아야 합니다. 가장 많이 쓰이는 도구들에 같은 테스트 문서를 올리고 네트워크 트래픽을 기록하여, 실제로 기기에서 무엇이 어디로 나가는지 확인했습니다.',
    protocolHeading: '측정 방법',
    protocolBody:
      '8페이지 분량이며 내용이 명백히 가상인 동일한 테스트 PDF를 각 서비스의 압축 도구에 올립니다. 브라우저에는 모든 외부 요청의 메서드, 대상 호스트, 전송된 데이터 크기를 기록하는 계측 장치를 두었습니다. 그런 다음 파일을 받는 호스트를 IP 주소로 확인하고, 호스팅 업체를 whois로 파악합니다. 실제 데이터는 노출되지 않았으며, 누구나 이 테스트를 재현할 수 있습니다.',
    tableEyebrow: '조사 결과',
    tableTitle: '네트워크가 보여 준 것',
    colService: '서비스',
    colVerdict: '파일',
    colQuand: '시점',
    colServeur: '전송 대상',
    verdictSent: '전송됨',
    verdictLocal: '기기에 남음',
    verdictNa: '측정하지 못함',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: '「Compress」를 클릭하기 전, 파일을 올리는 순간',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, 독일',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: '파일을 올릴 때',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, 뉘른베르크',
        tiers: 'Microsoft Clarity(세션 행동 분석)에 대한 동시 요청',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: '화면에 「Secure」라는 안내가 표시되는데도 파일을 올릴 때',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, 뉘른베르크',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: '기본 파일 선택기: 저희의 자동화된 방법으로는 이를 실행하지 못했습니다',
        serveur: '추측하기보다 아무것도 단정하지 않기로 했습니다',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: '압축 완료',
        destinataire: '네트워크 요청 없음 — 전송된 데이터 0바이트',
        serveur: '서버 없음: 사용자의 기기 자체',
      },
    ],
    readingHeading: '이 표를 읽는 방법',
    readingBody:
      '중요한 것은 파일이 전송된다는 사실이 아니라 전송되는 시점입니다. 측정한 세 서비스 모두에서 문서는 사용자가 아무것도 요청하기 전, 올리는 순간에 나갑니다. 따라서 안내된 삭제는 이동을 대신하는 것이 아니라 이동 뒤에 옵니다. 계약서, 급여명세서, 진단서에서는 이 미묘한 차이가 준수 여부를 가릅니다.',
    closing: {
      badge: '직접 확인해 보세요',
      title: '가장 좋은 증거는 한 동작이면 됩니다: 연결을 끄세요.',
      body:
        'VellumPDF 도구를 열고 Wi-Fi를 끈 다음 파일을 처리해 보세요. 아무것도 나갈 필요가 없으므로 모든 것이 작동합니다. 어떤 온라인 도구 모음도 이 시험을 통과하지 못합니다. 그들의 서버가 곧 엔진이기 때문입니다. IT 부서에서도 네트워크 탭을 열어 두고 2분 만에 위의 측정을 다시 해 볼 수 있습니다.',
      cta: '도구별 비교 보기',
    },
    caveat:
      '이 측정은 한 시점의 결과입니다. 언급된 서비스의 인프라와 정책은 바뀔 수 있습니다. 표시된 사실은 조사 날짜를 기준으로 하며, 각 서비스의 압축 도구에 관한 것입니다. 게시 전에 어느 서비스에도 연락하지 않았으며, 근거가 있는 정정은 모두 반영하겠습니다.',
    dateLabel: '스위스에서 조사한 날짜:',
  },
  ru: {
    eyebrow: `Сетевое измерение — замер от ${DATE_RELEVE}`,
    title: 'Куда попадают ваши PDF?',
    intro:
      'Все онлайн-инструменты для PDF обещают одно и то же: бесплатно, безопасно, файлы удаляются. Никто не лжёт об удалении. Но чтобы удалять, сначала нужно получить. Мы загрузили один и тот же тестовый документ в самые популярные из них, записывая сетевой трафик, чтобы увидеть, что на самом деле покидает устройство — и куда.',
    protocolHeading: 'Методика',
    protocolBody:
      'Один и тот же тестовый PDF — восемь страниц, содержимое заведомо вымышленное — загружается в инструмент сжатия каждого сервиса в специально оснащённом браузере, который регистрирует каждый исходящий запрос: метод, принимающий хост, объём отправленных данных. Хост, который принимает файл, затем преобразуется в IP-адрес, а его хостинг-провайдер определяется через whois. Никакие реальные данные не раскрывались, и тест может повторить кто угодно.',
    tableEyebrow: 'Результаты замеров',
    tableTitle: 'Что показала сеть',
    colService: 'Сервис',
    colVerdict: 'Файл',
    colQuand: 'Когда',
    colServeur: 'Назначение',
    verdictSent: 'Передан',
    verdictLocal: 'Остаётся на устройстве',
    verdictNa: 'Не измерено',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Сразу при загрузке, до нажатия на «Compress»',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Германия',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'При загрузке файла',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Нюрнберг',
        tiers: 'Одновременный запрос к Microsoft Clarity (анализ поведения в сессии)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'При загрузке, несмотря на надпись «Secure» на экране',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Нюрнберг',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Встроенный диалог выбора файла: наш автоматизированный метод не смог его вызвать',
        serveur: 'Мы предпочитаем ничего не утверждать, а не предполагать',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Сжатие доведено до конца',
        destinataire: 'Ни одного сетевого запроса — ноль байт отправлено',
        serveur: 'Никакого сервера: ваше устройство',
      },
    ],
    readingHeading: 'Как читать эту таблицу',
    readingBody:
      'Важно не то, что файл отправляется, а то, в какой момент это происходит. У трёх измеренных сервисов документ уходит при загрузке, ещё до того, как пользователь о чём-либо попросил. Заявленное удаление происходит после путешествия, а не вместо него. Для договора, расчётного листка или медицинского заключения именно этот нюанс решает вопрос о соответствии требованиям.',
    closing: {
      badge: 'Проверьте сами',
      title: 'Лучшее доказательство — одно действие: отключите соединение.',
      body:
        'Откройте любой инструмент VellumPDF, отключите Wi-Fi, обработайте файл: всё работает, потому что ничего не нужно отправлять. Ни один онлайн-сервис не пройдёт этот тест — их сервер и есть движок. Ваш ИТ-отдел может повторить приведённое выше измерение за две минуты, открыв вкладку «Сеть».',
      cta: 'Посмотреть сравнение по инструментам',
    },
    caveat:
      'Это измерение — мгновенный снимок: инфраструктура и политика упомянутых сервисов могут меняться. Приведённые факты действительны на дату замера и относятся к инструменту сжатия каждого сервиса. Ни с одним из них не связывались до публикации; любая документально подтверждённая поправка будет учтена.',
    dateLabel: 'Замер выполнен из Швейцарии:',
  },
  zh: {
    eyebrow: `网络测量——${DATE_RELEVE} 的记录`,
    title: '您的 PDF 去了哪里？',
    intro:
      '在线 PDF 工具都做出同样的承诺：免费、安全、文件会被删除。没有谁在“删除”这件事上撒谎。但要删除，首先得先收到。我们把同一份测试文档，放入其中使用最广泛的几个工具，并记录了网络流量，看看究竟有什么离开了设备——又去了哪里。',
    protocolHeading: '测试方法',
    protocolBody:
      '同一份测试 PDF——八页，内容明确为虚构——被放入每个服务的压缩工具中，浏览器经过仪器化处理，会记录每一个对外的请求：方法、目标主机、发送的数据大小。接收文件的主机随后被解析为 IP 地址，并通过 whois 识别其托管商。没有暴露任何真实数据，任何人都可以重现这项测试。',
    tableEyebrow: '测量记录',
    tableTitle: '网络显示了什么',
    colService: '服务',
    colVerdict: '文件',
    colQuand: '时间',
    colServeur: '目的地',
    verdictSent: '已传输',
    verdictLocal: '留在设备上',
    verdictNa: '未测量',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: '一放入文件就传输，早于点击“Compress”之前',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252——OVH，德国',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: '放入文件时',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219——Hetzner，纽伦堡',
        tiers: '同时向 Microsoft Clarity 发出请求（会话行为分析）',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: '放入文件时，尽管屏幕上显示着“Secure”字样',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86——Hetzner，纽伦堡',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: '原生文件选择器：我们的自动化方法无法触发它',
        serveur: '我们宁可什么都不断言，也不去臆测',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: '压缩完整执行完毕',
        destinataire: '没有任何网络请求——发送了零字节',
        serveur: '没有服务器：就是您的设备',
      },
    ],
    readingHeading: '如何阅读这张表',
    readingBody:
      '重要的不是文件是否被发送——而是它在什么时候被发送。在测量的这三个服务中，文档在放入时就发出了，甚至早于用户提出任何要求。因此，所宣称的删除发生在这趟旅程之后，而不是代替这趟旅程。对于一份合同、一张工资单或一份医疗报告，决定是否合规的，正是这一细微之处。',
    closing: {
      badge: '请您亲自验证',
      title: '最好的证明只需一个动作：断开您的网络。',
      body:
        '打开 VellumPDF 的一个工具，关掉 Wi-Fi，处理您的文件：一切照常运行，因为没有任何东西需要发送出去。没有任何在线套件能通过这项测试——它们的服务器就是引擎。您所在单位的信息技术部门可以在两分钟内重新做一遍上述测量，只需打开“网络”标签页。',
      cta: '查看逐个工具的对比',
    },
    caveat:
      '这次测量只是一个快照：所提及服务的基础设施和政策可能会发生变化。所报告的事实以记录日期为准，且仅针对各服务的压缩工具。发布之前，没有联系过其中任何一家；任何有据可查的更正都会被采纳。',
    dateLabel: '在瑞士完成的测量，日期：',
  },
  pl: {
    eyebrow: `Pomiar sieci — badanie z ${DATE_RELEVE}`,
    title: 'Dokąd trafiają Twoje pliki PDF?',
    intro:
      'Narzędzia PDF online obiecują wszystkie to samo: darmowe, bezpieczne, pliki usuwane. Żadne nie kłamie w sprawie usuwania. Ale usunięcie zakłada najpierw otrzymanie. Wgraliśmy ten sam dokument testowy do najczęściej używanych narzędzi, rejestrując ruch sieciowy, aby zobaczyć, co naprawdę opuszcza urządzenie — i dokąd.',
    protocolHeading: 'Protokół',
    protocolBody:
      'Ten sam testowy plik PDF — osiem stron, treść wyraźnie fikcyjna — jest wgrywany do narzędzia kompresji każdej usługi, w przeglądarce wyposażonej w rejestrator każdego wychodzącego żądania: metoda, host docelowy, rozmiar wysłanych danych. Host odbierający plik jest następnie rozwiązywany do adresu IP, a jego dostawca hostingu identyfikowany przez whois. Żadne prawdziwe dane nie zostały ujawnione, a test może odtworzyć każdy.',
    tableEyebrow: 'Wyniki badania',
    tableTitle: 'Co pokazała sieć',
    colService: 'Usługa',
    colVerdict: 'Plik',
    colQuand: 'Kiedy',
    colServeur: 'Cel',
    verdictSent: 'Wysłany',
    verdictLocal: 'Pozostaje na urządzeniu',
    verdictNa: 'Niezmierzone',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Już przy wgrywaniu, przed kliknięciem „Compress”',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Niemcy',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Przy wgrywaniu pliku',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Norymberga',
        tiers: 'Równoczesne żądanie do Microsoft Clarity (analiza zachowania sesji)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Przy wgrywaniu, mimo napisu „Secure” wyświetlanego na ekranie',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Norymberga',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Natywny selektor plików: nasza zautomatyzowana metoda nie zdołała go uruchomić',
        serveur: 'Wolimy nic nie twierdzić niż zgadywać',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Kompresja zakończona',
        destinataire: 'Żadne żądanie sieciowe — zero wysłanych bajtów',
        serveur: 'Żaden serwer: Twoje własne urządzenie',
      },
    ],
    readingHeading: 'Jak czytać tę tabelę',
    readingBody:
      'Nie chodzi o to, że plik jest wysyłany — chodzi o moment, w którym jest wysyłany. W trzech zmierzonych usługach dokument wychodzi już przy wgrywaniu, zanim użytkownik zdążył o cokolwiek poprosić. Ogłoszone usunięcie następuje więc po podróży, nie zamiast niej. Dla umowy, odcinka wypłaty czy wyniku badania to właśnie ten niuans decyduje o zgodności.',
    closing: {
      badge: 'Sprawdź sam',
      title: 'Najlepszy dowód mieści się w jednym geście: wyłącz swoje połączenie.',
      body:
        'Otwórz narzędzie VellumPDF, wyłącz Wi-Fi, przetwórz swój plik: wszystko działa, bo nic nie musi wyjść. Żaden pakiet online nie przejdzie tego testu — jego silnikiem jest właśnie serwer. Twój dział IT może powtórzyć powyższy pomiar w dwie minuty, z otwartą kartą Sieć.',
      cta: 'Zobacz porównanie narzędzie po narzędziu',
    },
    caveat:
      'Ten pomiar jest chwilowym zdjęciem sytuacji: infrastruktury i polityki wymienionych usług mogą się zmienić. Podane fakty dotyczą daty badania i odnoszą się do narzędzia kompresji każdej usługi. Żadna z nich nie została skontaktowana przed publikacją; każda udokumentowana poprawka zostanie uwzględniona.',
    dateLabel: 'Badanie przeprowadzone ze Szwajcarii w dniu',
  },
  tr: {
    eyebrow: `Ağ ölçümü — ${DATE_RELEVE} tarihli inceleme`,
    title: 'PDF’leriniz nereye gidiyor?',
    intro:
      'Çevrimiçi PDF araçlarının hepsi aynı şeyi vaat eder: ücretsiz, güvenli, dosyalar silinir. Hiçbiri silme konusunda yalan söylemez. Ama silmek önce almayı gerektirir. Aynı test belgesini en çok kullanılan araçlara bırakıp, cihazdan gerçekte neyin çıktığını — ve nereye gittiğini — görmek için ağ trafiğini kaydettik.',
    protocolHeading: 'Protokol',
    protocolBody:
      'Aynı test PDF’i — sekiz sayfa, açıkça kurgusal içerik — her hizmetin sıkıştırma aracına, her giden isteği kaydeden özel donanımlı bir tarayıcıda bırakılır: yöntem, hedef sunucu, gönderilen veri boyutu. Dosyayı alan sunucu ardından bir IP adresine çözümlenir ve barındırma sağlayıcısı whois ile belirlenir. Hiçbir gerçek veri ifşa edilmedi ve test herkes tarafından tekrarlanabilir.',
    tableEyebrow: 'İncelemeler',
    tableTitle: 'Ağın gösterdiği',
    colService: 'Hizmet',
    colVerdict: 'Dosya',
    colQuand: 'Ne zaman',
    colServeur: 'Hedef',
    verdictSent: 'Gönderildi',
    verdictLocal: 'Cihazda kalıyor',
    verdictNa: 'Ölçülmedi',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Bırakır bırakmaz, «Compress»’e tıklamadan önce',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Almanya',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Dosya bırakılırken',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Nürnberg',
        tiers: 'Microsoft Clarity’ye (oturum davranışı analizi) eşzamanlı istek',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Ekranda «Secure» uyarısı gösterilmesine rağmen bırakırken',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Nürnberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Yerel dosya seçici: otomatik yöntemimiz onu tetikleyemedi',
        serveur: 'Varsaymaktansa hiçbir şey öne sürmemeyi tercih ediyoruz',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Sıkıştırma tamamlandı',
        destinataire: 'Hiçbir ağ isteği yok — sıfır bayt gönderildi',
        serveur: 'Hiçbir sunucu yok: kendi cihazınız',
      },
    ],
    readingHeading: 'Bu tabloyu nasıl okumalı',
    readingBody:
      'Önemli olan bir dosyanın gönderilmesi değil — gönderildiği andır. Ölçülen üç hizmette, belge, kullanıcı henüz herhangi bir şey istemeden, bırakılır bırakılmaz çıkıyor. Duyurulan silme işlemi bu nedenle bu yolculuğun yerine değil, ardından gelir. Bir sözleşme, bir maaş bordrosu veya bir tıbbi rapor için, uygunluğu belirleyen bu nüanstır.',
    closing: {
      badge: 'Kendiniz doğrulayın',
      title: 'En iyi kanıt tek bir harekette gizli: bağlantınızı kesin.',
      body:
        'Bir VellumPDF aracını açın, Wi-Fi’ı kapatın, dosyanızı işleyin: her şey çalışır, çünkü hiçbir şeyin çıkmasına gerek yoktur. Hiçbir çevrimiçi paket bu testi geçemez — onların sunucusu motorun ta kendisidir. BT departmanınız, Ağ sekmesi açıkken yukarıdaki ölçümü iki dakikada tekrarlayabilir.',
      cta: 'Araç araç karşılaştırmayı gör',
    },
    caveat:
      'Bu ölçüm bir andı yansıtır: belirtilen hizmetlerin altyapıları ve politikaları değişebilir. Belirtilen olgular inceleme tarihinde geçerlidir ve her hizmetin sıkıştırma aracına ilişkindir. Yayından önce hiçbiriyle iletişime geçilmedi; belgelenen her düzeltme dikkate alınacaktır.',
    dateLabel: 'İsviçre’den yapılan inceleme tarihi',
  },
  id: {
    eyebrow: `Pengukuran jaringan — survei ${DATE_RELEVE}`,
    title: 'Ke mana perginya PDF Anda?',
    intro:
      'Alat PDF daring semuanya menjanjikan hal yang sama: gratis, aman, berkas dihapus. Tidak ada yang berbohong soal penghapusan. Tetapi menghapus mengandaikan menerima terlebih dahulu. Kami mengunggah dokumen uji yang sama ke alat-alat yang paling banyak digunakan, mencatat lalu lintas jaringan, untuk melihat apa yang sebenarnya keluar dari perangkat — dan ke mana.',
    protocolHeading: 'Protokol',
    protocolBody:
      'PDF uji yang sama — delapan halaman, isi yang secara eksplisit fiktif — diunggah ke alat kompresi setiap layanan, di peramban yang diinstrumentasi yang mencatat setiap permintaan keluar: metode, host tujuan, ukuran data yang dikirim. Host yang menerima berkas kemudian diselesaikan menjadi alamat IP, dan penyedia hostingnya diidentifikasi melalui whois. Tidak ada data sungguhan yang terpapar, dan pengujian ini dapat direproduksi oleh siapa pun.',
    tableEyebrow: 'Hasil survei',
    tableTitle: 'Apa yang ditunjukkan jaringan',
    colService: 'Layanan',
    colVerdict: 'Berkas',
    colQuand: 'Kapan',
    colServeur: 'Tujuan',
    verdictSent: 'Dikirim',
    verdictLocal: 'Tetap di perangkat',
    verdictNa: 'Tidak diukur',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Sudah saat diunggah, sebelum mengklik «Compress»',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Jerman',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Saat mengunggah berkas',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Nuremberg',
        tiers: 'Permintaan bersamaan ke Microsoft Clarity (analisis perilaku sesi)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Saat mengunggah, meskipun ada peringatan «Secure» yang ditampilkan di layar',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Nuremberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Pemilih berkas bawaan: metode otomatis kami tidak dapat mengaktifkannya',
        serveur: 'Kami memilih untuk tidak menyatakan apa pun daripada berasumsi',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Kompresi selesai',
        destinataire: 'Tidak ada permintaan jaringan — nol byte terkirim',
        serveur: 'Tidak ada server: perangkat Anda sendiri',
      },
    ],
    readingHeading: 'Cara membaca tabel ini',
    readingBody:
      'Yang penting bukan apakah sebuah berkas dikirim — melainkan kapan berkas itu dikirim. Pada tiga layanan yang diukur, dokumen keluar saat diunggah, bahkan sebelum pengguna meminta apa pun. Penghapusan yang diumumkan pun terjadi setelah perjalanan itu, bukan menggantikannya. Untuk sebuah kontrak, slip gaji, atau hasil pemeriksaan medis, nuansa inilah yang menentukan kepatuhan.',
    closing: {
      badge: 'Periksa sendiri',
      title: 'Bukti terbaik hanya perlu satu gerakan: matikan koneksi Anda.',
      body:
        'Buka sebuah alat VellumPDF, matikan Wi-Fi, proses berkas Anda: semuanya tetap berfungsi, karena tidak ada yang perlu keluar. Tidak ada paket daring yang dapat lolos dari pengujian ini — server merekalah mesinnya. Departemen TI Anda dapat mengulangi pengukuran di atas dalam dua menit, dengan tab Network terbuka.',
      cta: 'Lihat perbandingan alat demi alat',
    },
    caveat:
      'Pengukuran ini adalah potret sesaat: infrastruktur dan kebijakan layanan yang disebutkan dapat berubah. Fakta yang disampaikan berlaku untuk tanggal survei dan mengacu pada alat kompresi masing-masing layanan. Tidak satu pun dari mereka dihubungi sebelum publikasi; setiap koreksi yang terdokumentasi akan dimasukkan.',
    dateLabel: 'Survei dilakukan dari Swiss pada',
  },
  nl: {
    eyebrow: `Netwerkmeting — meting van ${DATE_RELEVE}`,
    title: 'Waar gaan uw PDF’s naartoe?',
    intro:
      'Online pdf-tools beloven allemaal hetzelfde: gratis, veilig, bestanden worden verwijderd. Geen enkele liegt over het verwijderen. Maar verwijderen veronderstelt eerst ontvangen. Wij hebben hetzelfde testdocument geüpload bij de meest gebruikte diensten en daarbij het netwerkverkeer geregistreerd, om te zien wat het apparaat werkelijk verlaat — en waarheen.',
    protocolHeading: 'De werkwijze',
    protocolBody:
      'Eén en hetzelfde test-PDF-bestand — acht pagina’s, expliciet fictieve inhoud — wordt geüpload naar de compressietool van elke dienst, in een geïnstrumenteerde browser die elk uitgaand verzoek registreert: methode, doelhost, omvang van de verzonden gegevens. De host die het bestand ontvangt, wordt vervolgens herleid tot een IP-adres, en de bijbehorende hostingprovider geïdentificeerd via whois. Er zijn geen echte gegevens blootgesteld, en de test is door iedereen te reproduceren.',
    tableEyebrow: 'De metingen',
    tableTitle: 'Wat het netwerk liet zien',
    colService: 'Dienst',
    colVerdict: 'Het bestand',
    colQuand: 'Wanneer',
    colServeur: 'Bestemming',
    verdictSent: 'Verzonden',
    verdictLocal: 'Blijft op het apparaat',
    verdictNa: 'Niet gemeten',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Meteen bij het uploaden, vóór elke klik op "Compress"',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Duitsland',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Bij het uploaden van het bestand',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Neurenberg',
        tiers: 'Gelijktijdig verzoek aan Microsoft Clarity (gedragsanalyse van de sessie)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Bij het uploaden, ondanks de melding "Secure" op het scherm',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Neurenberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Systeemeigen bestandskiezer: onze geautomatiseerde methode kon deze niet activeren',
        serveur: 'Wij beweren liever niets dan te veronderstellen',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Compressie volledig uitgevoerd',
        destinataire: 'Geen enkel netwerkverzoek — nul bytes verzonden',
        serveur: 'Geen server: uw eigen apparaat',
      },
    ],
    readingHeading: 'Hoe u deze tabel moet lezen',
    readingBody:
      'Het punt is niet dát een bestand wordt verzonden — het is wanneer. Bij de drie gemeten diensten vertrekt het document al bij het uploaden, nog vóórdat de gebruiker ook maar iets heeft gevraagd. De aangekondigde verwijdering vindt dus plaats ná de reis, niet in plaats daarvan. Bij een contract, een loonstrook of een medisch verslag is precies die nuance bepalend voor de naleving.',
    closing: {
      badge: 'Controleer het zelf',
      title: 'Het beste bewijs zit in één gebaar: verbreek uw verbinding.',
      body:
        'Open een tool van VellumPDF, schakel de wifi uit, verwerk uw bestand: alles werkt, omdat er niets hoeft te vertrekken. Geen enkele online suite doorstaat deze test — hun server is de motor. Uw IT-afdeling kan de meting hierboven in twee minuten herhalen, met het tabblad Netwerk geopend.',
      cta: 'Bekijk de vergelijking tool voor tool',
    },
    caveat:
      'Deze meting is een momentopname: de infrastructuur en het beleid van de genoemde diensten kunnen veranderen. De gerapporteerde feiten gelden voor de datum van de meting en betreffen de compressietool van elke dienst. Geen van hen is vóór publicatie gecontacteerd; elke gedocumenteerde correctie wordt verwerkt.',
    dateLabel: 'Meting uitgevoerd vanuit Zwitserland op',
  },
  vi: {
    eyebrow: `Đo lường mạng — ghi nhận ngày ${DATE_RELEVE}`,
    title: 'Tệp PDF của bạn đi đâu?',
    intro:
      'Các công cụ PDF trực tuyến đều hứa hẹn cùng một điều: miễn phí, an toàn, tệp bị xóa. Không dịch vụ nào nói dối về việc xóa tệp. Nhưng xóa trước hết đòi hỏi phải nhận được tệp đã. Chúng tôi đã thả cùng một tài liệu thử nghiệm vào các dịch vụ được dùng nhiều nhất, đồng thời ghi lại lưu lượng mạng, để xem điều gì thực sự rời khỏi thiết bị — và đi về đâu.',
    protocolHeading: 'Quy trình thực hiện',
    protocolBody:
      'Một tệp PDF thử nghiệm duy nhất — tám trang, nội dung hoàn toàn hư cấu — được thả vào công cụ nén của mỗi dịch vụ, trong một trình duyệt được cài đặt để ghi lại mọi yêu cầu gửi đi: phương thức, máy chủ đích, dung lượng dữ liệu được gửi. Máy chủ nhận tệp sau đó được phân giải thành địa chỉ IP, và nhà cung cấp lưu trữ của nó được xác định qua whois. Không dữ liệu thực nào bị lộ ra, và bất kỳ ai cũng có thể lặp lại phép thử này.',
    tableEyebrow: 'Các kết quả ghi nhận',
    tableTitle: 'Những gì mạng lưới đã cho thấy',
    colService: 'Dịch vụ',
    colVerdict: 'Tệp',
    colQuand: 'Thời điểm',
    colServeur: 'Đích đến',
    verdictSent: 'Đã gửi đi',
    verdictLocal: 'Ở lại trên thiết bị',
    verdictNa: 'Chưa đo được',
    releves: [
      {
        id: 'ilovepdf',
        service: 'iLovePDF',
        transmis: true,
        quand: 'Ngay khi thả tệp, trước cả khi nhấp vào « Compress »',
        destinataire: 'api110.ilovepdf.com/v1/upload',
        serveur: '57.129.84.252 — OVH, Đức',
      },
      {
        id: 'pdf2go',
        service: 'PDF2Go',
        transmis: true,
        quand: 'Ngay khi thả tệp',
        destinataire: 'www12.pdf2go.com/…/upload-file',
        serveur: '213.133.98.219 — Hetzner, Nuremberg',
        tiers: 'Yêu cầu đồng thời gửi đến Microsoft Clarity (phân tích hành vi phiên truy cập)',
      },
      {
        id: 'pdf24',
        service: 'PDF24 Tools',
        transmis: true,
        quand: 'Ngay khi thả tệp, bất chấp dòng chữ « Secure » hiển thị trên màn hình',
        destinataire: 'filetools14.pdf24.org/client.php',
        serveur: '116.203.221.86 — Hetzner, Nuremberg',
      },
      {
        id: 'smallpdf',
        service: 'Smallpdf',
        transmis: null,
        quand: '—',
        destinataire: 'Hộp thoại chọn tệp gốc của hệ điều hành: phương pháp tự động của chúng tôi không thể kích hoạt được',
        serveur: 'Chúng tôi thà không khẳng định gì còn hơn là suy đoán',
      },
      {
        id: 'vellum',
        service: 'VellumPDF',
        transmis: false,
        quand: 'Nén hoàn tất',
        destinataire: 'Không có yêu cầu mạng nào — không byte nào được gửi đi',
        serveur: 'Không máy chủ nào cả: chính thiết bị của bạn',
      },
    ],
    readingHeading: 'Cách đọc bảng này',
    readingBody:
      'Điều quan trọng không phải là việc một tệp có được gửi đi hay không — mà là thời điểm nó được gửi đi. Ở cả ba dịch vụ được đo, tài liệu rời đi ngay khi thả vào, thậm chí trước khi người dùng yêu cầu bất cứ điều gì. Việc xóa được công bố vì vậy diễn ra sau chuyến đi đó, chứ không thay thế cho nó. Đối với một hợp đồng, một phiếu lương hay một báo cáo y tế, chính sự khác biệt tinh tế này quyết định việc có tuân thủ hay không.',
    closing: {
      badge: 'Hãy tự kiểm chứng',
      title: 'Bằng chứng tốt nhất chỉ gói gọn trong một thao tác: ngắt kết nối mạng của bạn.',
      body:
        'Hãy mở một công cụ của VellumPDF, tắt Wi-Fi, xử lý tệp của bạn: mọi thứ vẫn hoạt động, vì không có gì cần phải rời đi. Không bộ công cụ trực tuyến nào vượt qua được phép thử này — máy chủ của họ chính là động cơ vận hành. Bộ phận công nghệ thông tin của bạn có thể lặp lại phép đo trên đây chỉ trong hai phút, với tab Mạng đang mở.',
      cta: 'Xem so sánh từng công cụ một',
    },
    caveat:
      'Phép đo này chỉ là một lát cắt thời điểm: hạ tầng và chính sách của các dịch vụ được nêu có thể thay đổi. Các sự kiện được báo cáo có giá trị cho ngày ghi nhận và liên quan đến công cụ nén của từng dịch vụ. Không dịch vụ nào được liên hệ trước khi công bố; mọi đính chính có bằng chứng sẽ được cập nhật.',
    dateLabel: 'Ghi nhận được thực hiện từ Thụy Sĩ vào ngày',
  },
}

function Verdict({ t, releve }: { t: EtudeContent; releve: Releve }) {
  if (releve.transmis === null) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-ink-500">
        {t.verdictNa}
      </span>
    )
  }
  if (releve.transmis) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f6e5df] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#b4442f]">
        <UploadCloud className="size-3.5" />
        {t.verdictSent}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dfece2] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#2f6b46]">
      <CheckCircle2 className="size-3.5" />
      {t.verdictLocal}
    </span>
  )
}

export default function Etude() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-24">
      {/* En-tête */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-300 shadow-card">
          <FlaskConical className="size-5" />
        </span>
        <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
        <SectionTitle as="h1">{t.title}</SectionTitle>
        <EnBref lang={lang} className="mt-5" />
        <p className="mt-4 leading-relaxed text-ink-500">{t.intro}</p>
      </div>

      {/* Protocole */}
      <section className="mb-14 rounded-3xl border border-ink-900/8 bg-vellum-100/60 p-8">
        <h2 className="mb-3 font-display text-xl font-semibold text-ink-900">
          {t.protocolHeading}
        </h2>
        <p className="leading-relaxed text-ink-500">{t.protocolBody}</p>
      </section>

      {/* Relevés */}
      <section className="mb-14">
        <div className="mb-8">
          <SectionEyebrow>{t.tableEyebrow}</SectionEyebrow>
          <h2 className="font-display text-2xl font-semibold text-ink-900">{t.tableTitle}</h2>
        </div>

        <div className="space-y-4">
          {t.releves.map((r) => (
            <article
              key={r.id}
              id={r.id}
              className={`rounded-2xl bg-white p-6 shadow-card ${
                r.transmis === false ? 'ring-1 ring-[#2f6b46]/25' : ''
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-ink-900">{r.service}</h3>
                <Verdict t={t} releve={r} />
              </div>
              <dl className="space-y-2 font-mono text-[13px] leading-relaxed">
                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="shrink-0 text-[11px] uppercase tracking-[0.08em] text-ink-400 sm:w-28">
                    {t.colQuand}
                  </dt>
                  <dd className="text-ink-700">{r.quand}</dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="shrink-0 text-[11px] uppercase tracking-[0.08em] text-ink-400 sm:w-28">
                    {t.colVerdict}
                  </dt>
                  <dd className="break-all text-ink-700">{r.destinataire}</dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt className="shrink-0 text-[11px] uppercase tracking-[0.08em] text-ink-400 sm:w-28">
                    {t.colServeur}
                  </dt>
                  <dd className="text-ink-700">{r.serveur}</dd>
                </div>
                {r.tiers ? (
                  <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                    <dt className="shrink-0 text-[11px] uppercase tracking-[0.08em] text-ink-400 sm:w-28">
                      +
                    </dt>
                    <dd className="text-gold-700">{r.tiers}</dd>
                  </div>
                ) : null}
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Lecture */}
      <section className="mb-14">
        <h2 className="mb-3 font-display text-2xl font-semibold text-ink-900">
          {t.readingHeading}
        </h2>
        <p className="leading-relaxed text-ink-500">{t.readingBody}</p>
      </section>

      {/* Appel à l'action */}
      <section className="ink-texture rounded-3xl bg-ink-900 p-8 md:p-10">
        <div className="mb-2 flex items-center gap-2 text-gold-300">
          <ShieldCheck className="size-4" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em]">
            {t.closing.badge}
          </span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-vellum-50">{t.closing.title}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-vellum-300">{t.closing.body}</p>
        <div className="mt-6">
          <LinkButton to={withLang('/alternatives', lang)} variant="gold">
            {t.closing.cta}
            <ArrowRight className="size-4" />
          </LinkButton>
        </div>
      </section>

      {/* Réserve méthodologique */}
      <p className="mt-10 text-center text-sm leading-relaxed text-ink-500">
        {t.caveat}
        <br />
        <span className="text-ink-400">
          {t.dateLabel} {DATE_RELEVE}.{' '}
          <Link
            to={withLang('/confidentialite', lang)}
            className="font-medium text-ink-800 underline-offset-4 hover:underline"
          >
            VellumPDF
          </Link>
        </span>
      </p>
    </div>
  )
}
