/**
 * Contenu de la page, sorti du composant pour être importable par Node.
 *
 * scripts/prerender.mjs lit ce fichier pour écrire le corps de la page dans
 * le HTML statique. Tant que ce texte vivait dans le .tsx, le prérendu se
 * limitait au titre et au résumé — 156 mots par page métier.
 *
 * Imports de type uniquement : Node les retire avant d'exécuter le fichier,
 * ce qui lui évite de résoudre un .tsx qu'il ne saurait pas analyser.
 */
import type { FiduciairesContent } from './Fiduciaires'
import type { Lang } from '../../lib/i18n'

export const content: Record<Lang, FiduciairesContent> = {
  fr: {
    eyebrow: 'Fiduciaires et cabinets comptables',
    title: 'Des volumes élevés, des chiffres nominatifs.',
    intro:
      'Une fiduciaire manipule chaque jour des dizaines de factures, de fiches de salaire et de relevés bancaires, tous rattachés à un client identifié. Les faire transiter par un service en ligne multiplie les traitements par un tiers à documenter — un par prestataire, parfois un par dossier.',
    problem: {
      heading: 'Le problème',
      p1: 'Compresser un dossier annuel, reconnaître le texte d’un scan de factures ou déverrouiller un relevé bancaire : ce sont des gestes répétés à haut volume dans une fiduciaire. Faits sur un convertisseur en ligne gratuit, chacun envoie les documents d’un client — souvent nominatifs, souvent financiers — sur les serveurs d’un prestataire, généralement situé hors de Suisse.',
      p2: 'Sur un dossier isolé, la formalité paraît négligeable. Multipliée par le nombre de clients et par le nombre d’opérations menées chaque mois, elle représente une quantité de traitements par des tiers difficile à suivre — et chacun d’eux devrait, en principe, apparaître dans le registre de traitement du cabinet.',
    },
    change: {
      heading: 'Ce que change VellumPDF',
      body: 'VellumPDF traite chaque facture, chaque relevé et chaque lot de justificatifs directement dans le navigateur, avec le processeur de votre poste de travail. Le traitement par lots comme l’OCR fonctionnent sans jamais faire sortir un fichier du poste — que vous traitiez un document ou cinquante, aucun ne quitte votre machine.',
    },
    proof: {
      heading: 'La preuve en dix secondes',
      intro:
        'Pas besoin de nous croire sur parole. Un collaborateur, même sans compétence technique, peut le vérifier lui-même.',
      step1Pre: 'Ouvrez les outils de développement de votre navigateur (touche',
      step1Post: ').',
      step2Pre: 'Cliquez sur l’onglet',
      step2Tab: 'Réseau',
      step2Post: '(ou « Network »).',
      step3: 'Traitez un lot de factures ou un relevé avec VellumPDF.',
      step4Pre: 'Constatez',
      step4Post:
        'qu’aucune requête ne part avec les fichiers — la liste reste muette pendant tout le traitement.',
    },
    gestesEyebrow: 'Au quotidien',
    gestesTitle: 'Les gestes du quotidien',
    gestes: [
      {
        title: 'Traiter cinquante factures d’un coup',
        body: 'Appliquez la même opération — renommage, compression, conversion — à tout un lot de factures ou de justificatifs, en un seul geste.',
      },
      {
        title: 'Reconnaître le texte d’un justificatif scanné',
        body: 'Rendez lisible et exploitable un reçu ou une facture scannée, sans envoyer son contenu à un service d’analyse externe.',
      },
      {
        title: 'Compresser un dossier volumineux pour l’archivage',
        body: 'Réduisez le poids d’un exercice comptable complet avant de l’archiver ou de le transmettre par e-mail.',
      },
      {
        title: 'Extraire les pages utiles d’un relevé',
        body: 'Ne conservez que les pages d’un relevé bancaire ou d’un grand livre réellement nécessaires au dossier du client.',
      },
      {
        title: 'Déverrouiller un PDF bancaire protégé',
        body: 'Retirez le mot de passe d’un relevé bancaire dont le client vous a communiqué le code, pour le traiter plus facilement.',
      },
      {
        title: 'Figer un formulaire rempli',
        body: 'Fondez un formulaire fiscal ou une attestation remplie dans le contenu du PDF, pour qu’il ne soit plus modifiable avant envoi.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF ne délivre aucun conseil juridique ou fiscal et ne constitue ni une certification ni un agrément. Il ne remplace pas le registre des activités de traitement de votre cabinet, ni l’analyse de risque que vous devez mener sur vos propres obligations de discrétion envers vos clients. Ce que VellumPDF apporte, c’est plus modeste et plus vérifiable : la suppression d’un traitement de données par un tiers pour vos opérations courantes sur les PDF, ce qui allège d’autant ce registre.',
    },
    cabinet: {
      badge: 'Pour votre cabinet',
      title: 'VellumPDF Cabinet, pensé pour le volume',
      body: 'La licence Cabinet ajoute une attestation écrite de traitement local à verser à votre registre, une version installable sur le réseau interne du cabinet, et votre propre charte graphique sur l’outil. Les outils, eux, restent gratuits et sans limite pour tout le monde.',
      ctaTarifs: 'Voir les tarifs',
      ctaAttestation: 'Générer une fiche de traitement',
    },
    mesh: {
      pre: 'VellumPDF en détail : consultez notre page',
      privacyLabel: 'confidentialité',
      mid: ', ou découvrez le cas des',
      otherLabel: 'études d’avocats et de notaires',
    },
  },
  de: {
    eyebrow: 'Treuhand- und Buchhaltungsbüros',
    title: 'Hohe Volumen, namentlich zuordenbare Zahlen.',
    intro:
      'Ein Treuhandbüro bearbeitet täglich Dutzende Rechnungen, Lohnabrechnungen und Kontoauszüge, die alle einem identifizierten Kunden zugeordnet sind. Diese über einen Online-Dienst laufen zu lassen, vervielfacht die zu dokumentierenden Bearbeitungen durch Dritte — eine pro Anbieter, mitunter eine pro Dossier.',
    problem: {
      heading: 'Das Problem',
      p1: 'Ein Jahresdossier komprimieren, den Text eines gescannten Rechnungsstapels erkennen oder einen Kontoauszug entsperren: Das sind Handgriffe, die in einem Treuhandbüro mit hohem Volumen wiederholt werden. Über einen kostenlosen Online-Konverter ausgeführt, sendet jeder davon die Unterlagen eines Kunden — oft namentlich zuordenbar, oft finanzieller Natur — auf die Server eines Anbieters, meist ausserhalb der Schweiz.',
      p2: 'Bei einem einzelnen Dossier erscheint die Formalität vernachlässigbar. Multipliziert mit der Anzahl der Kunden und der Anzahl der monatlich durchgeführten Vorgänge, ergibt sie eine kaum mehr überblickbare Menge an Bearbeitungen durch Dritte — und jede davon müsste grundsätzlich im Verarbeitungsverzeichnis des Büros aufgeführt sein.',
    },
    change: {
      heading: 'Was VellumPDF ändert',
      body: 'VellumPDF bearbeitet jede Rechnung, jeden Kontoauszug und jeden Stapel Belege direkt im Browser, mit dem Prozessor Ihres Arbeitsplatzes. Die Stapelverarbeitung wie auch die OCR-Erkennung funktionieren, ohne dass je eine Datei den Arbeitsplatz verlässt — ob Sie ein einzelnes Dokument oder fünfzig bearbeiten, keines verlässt Ihr Gerät.',
    },
    proof: {
      heading: 'Der Beweis in zehn Sekunden',
      intro:
        'Sie müssen uns nicht einfach glauben. Auch ein Mitarbeiter ohne technische Kenntnisse kann dies selbst nachprüfen.',
      step1Pre: 'Öffnen Sie die Entwicklertools Ihres Browsers (Taste',
      step1Post: ').',
      step2Pre: 'Klicken Sie auf den Tab',
      step2Tab: 'Netzwerk',
      step2Post: '(oder „Network“).',
      step3: 'Verarbeiten Sie einen Stapel Rechnungen oder einen Kontoauszug mit VellumPDF.',
      step4Pre: 'Stellen Sie fest,',
      step4Post:
        'dass keine einzige Anfrage mit den Dateien abgeht — die Liste bleibt während der gesamten Verarbeitung stumm.',
    },
    gestesEyebrow: 'Im Alltag',
    gestesTitle: 'Die Handgriffe des Alltags',
    gestes: [
      {
        title: 'Fünfzig Rechnungen auf einmal bearbeiten',
        body: 'Wenden Sie denselben Vorgang — Umbenennen, Komprimieren, Konvertieren — mit einem einzigen Handgriff auf einen ganzen Stapel Rechnungen oder Belege an.',
      },
      {
        title: 'Text eines gescannten Belegs erkennen',
        body: 'Machen Sie eine gescannte Quittung oder Rechnung lesbar und weiterverwendbar, ohne deren Inhalt an einen externen Analysedienst zu senden.',
      },
      {
        title: 'Ein umfangreiches Dossier für die Archivierung komprimieren',
        body: 'Verringern Sie die Dateigrösse eines vollständigen Geschäftsjahres, bevor Sie es archivieren oder per E-Mail versenden.',
      },
      {
        title: 'Nützliche Seiten aus einem Auszug extrahieren',
        body: 'Behalten Sie nur die Seiten eines Kontoauszugs oder Hauptbuchs, die für das Kundendossier tatsächlich nötig sind.',
      },
      {
        title: 'Ein geschütztes Bank-PDF entsperren',
        body: 'Entfernen Sie das Passwort eines Kontoauszugs, dessen Code Ihnen der Kunde mitgeteilt hat, um ihn leichter zu bearbeiten.',
      },
      {
        title: 'Ein ausgefülltes Formular fixieren',
        body: 'Verschmelzen Sie ein ausgefülltes Steuerformular oder eine Bescheinigung mit dem Inhalt des PDF, damit es vor dem Versand nicht mehr veränderbar ist.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht leistet',
      body: 'VellumPDF erteilt weder Rechts- noch Steuerberatung und stellt weder eine Zertifizierung noch eine Zulassung dar. Es ersetzt weder das Verarbeitungsverzeichnis Ihres Büros noch die Risikoanalyse, die Sie zu Ihren eigenen Diskretionspflichten gegenüber Ihren Kunden selbst vornehmen müssen. Was VellumPDF leistet, ist bescheidener und zugleich überprüfbar: der Wegfall einer Datenbearbeitung durch einen Dritten für Ihre laufenden Vorgänge an PDF-Dateien — was dieses Verzeichnis entsprechend entlastet.',
    },
    cabinet: {
      badge: 'Für Ihr Büro',
      title: 'VellumPDF Cabinet, konzipiert für hohes Volumen',
      body: 'Die Cabinet-Lizenz ergänzt eine schriftliche Bestätigung der lokalen Verarbeitung für Ihr Verzeichnis, eine im internen Netzwerk des Büros installierbare Version sowie Ihr eigenes Erscheinungsbild auf dem Werkzeug. Die Werkzeuge selbst bleiben für alle kostenlos und ohne Einschränkung.',
      ctaTarifs: 'Preise ansehen',
      ctaAttestation: 'Bearbeitungsnachweis erstellen',
    },
    mesh: {
      pre: 'VellumPDF im Detail: lesen Sie unsere Seite',
      privacyLabel: 'Datenschutz',
      mid: ', oder entdecken Sie den Fall der',
      otherLabel: 'Anwaltskanzleien und Notariate',
    },
  },
  it: {
    eyebrow: 'Fiduciarie e studi contabili',
    title: 'Volumi elevati, cifre nominative.',
    intro:
      'Una fiduciaria gestisce ogni giorno decine di fatture, buste paga ed estratti conto, tutti riconducibili a un cliente identificato. Farli transitare tramite un servizio online moltiplica i trattamenti da parte di terzi da documentare — uno per fornitore, talvolta uno per incarto.',
    problem: {
      heading: 'Il problema',
      p1: 'Comprimere un incarto annuale, riconoscere il testo di una scansione di fatture o sbloccare un estratto conto: sono gesti ripetuti ad alto volume in una fiduciaria. Se eseguiti su un convertitore online gratuito, ciascuno invia i documenti di un cliente — spesso nominativi, spesso finanziari — sui server di un fornitore, generalmente situato fuori dalla Svizzera.',
      p2: 'Su un singolo incarto, la formalità appare trascurabile. Moltiplicata per il numero di clienti e per il numero di operazioni svolte ogni mese, essa rappresenta una quantità di trattamenti da parte di terzi difficile da seguire — e ciascuno di essi dovrebbe, in linea di principio, comparire nel registro dei trattamenti dello studio.',
    },
    change: {
      heading: 'Che cosa cambia con VellumPDF',
      body: 'VellumPDF elabora ogni fattura, ogni estratto conto e ogni lotto di giustificativi direttamente nel browser, con il processore della Sua postazione di lavoro. L’elaborazione in blocco così come l’OCR funzionano senza mai far uscire un file dalla postazione — che elabori un documento o cinquanta, nessuno lascia il Suo dispositivo.',
    },
    proof: {
      heading: 'La prova in dieci secondi',
      intro:
        'Non deve crederci sulla parola. Un collaboratore, anche senza competenze tecniche, può verificarlo da sé.',
      step1Pre: 'Apra gli strumenti di sviluppo del Suo browser (tasto',
      step1Post: ').',
      step2Pre: 'Clicchi sulla scheda',
      step2Tab: 'Rete',
      step2Post: '(o «Network»).',
      step3: 'Elabori un lotto di fatture o un estratto conto con VellumPDF.',
      step4Pre: 'Constati',
      step4Post:
        'che nessuna richiesta parte con i file — l’elenco resta muto per tutta la durata dell’elaborazione.',
    },
    gestesEyebrow: 'Ogni giorno',
    gestesTitle: 'I gesti di ogni giorno',
    gestes: [
      {
        title: 'Elaborare cinquanta fatture in un colpo solo',
        body: 'Applichi la stessa operazione — rinomina, compressione, conversione — a un intero lotto di fatture o giustificativi, con un solo gesto.',
      },
      {
        title: 'Riconoscere il testo di un giustificativo scansionato',
        body: 'Renda leggibile e utilizzabile una ricevuta o una fattura scansionata, senza inviarne il contenuto a un servizio di analisi esterno.',
      },
      {
        title: 'Comprimere un incarto voluminoso per l’archiviazione',
        body: 'Riduca il peso di un intero esercizio contabile prima di archiviarlo o trasmetterlo via e-mail.',
      },
      {
        title: 'Estrarre le pagine utili di un estratto',
        body: 'Conservi solo le pagine di un estratto conto o di un libro mastro realmente necessarie al fascicolo del cliente.',
      },
      {
        title: 'Sbloccare un PDF bancario protetto',
        body: 'Rimuova la password di un estratto conto il cui codice Le è stato comunicato dal cliente, per elaborarlo più facilmente.',
      },
      {
        title: 'Bloccare un modulo compilato',
        body: 'Fonda un modulo fiscale o un’attestazione compilata nel contenuto del PDF, affinché non sia più modificabile prima dell’invio.',
      },
    ],
    notDo: {
      heading: 'Che cosa VellumPDF non fa',
      body: 'VellumPDF non fornisce alcuna consulenza legale o fiscale e non costituisce né una certificazione né un’abilitazione. Non sostituisce il registro delle attività di trattamento del Suo studio, né l’analisi dei rischi che deve condurre sui propri obblighi di discrezione verso i Suoi clienti. Ciò che VellumPDF offre è più modesto e più verificabile: l’eliminazione di un trattamento di dati da parte di un terzo per le Sue operazioni correnti sui PDF, il che alleggerisce di conseguenza tale registro.',
    },
    cabinet: {
      badge: 'Per il Suo studio',
      title: 'VellumPDF Cabinet, pensato per il volume',
      body: 'La licenza Cabinet aggiunge un’attestazione scritta di trattamento locale da inserire nel Suo registro, una versione installabile sulla rete interna dello studio e la Sua immagine grafica personalizzata sullo strumento. Gli strumenti restano invece gratuiti e senza limiti per tutti.',
      ctaTarifs: 'Vedere i prezzi',
      ctaAttestation: 'Generare una scheda di trattamento',
    },
    mesh: {
      pre: 'VellumPDF nel dettaglio: consulti la nostra pagina',
      privacyLabel: 'privacy',
      mid: ', oppure scopra il caso degli',
      otherLabel: 'studi legali e notarili',
    },
  },
  en: {
    eyebrow: 'Accounting firms and trustees',
    title: 'High volumes, numbers with names on them.',
    intro:
      'An accounting firm handles dozens of invoices, payslips, and bank statements every day, each tied to an identified client. Routing them through an online service multiplies the third-party processing you have to document — one per provider, sometimes one per file.',
    problem: {
      heading: 'The problem',
      p1: 'Compressing an annual file, running OCR on a scanned batch of invoices, or unlocking a bank statement: these are high-volume, repeated tasks in an accounting firm. Done on a free online converter, each one sends a client’s documents — often identifiable, often financial — to a provider’s servers, usually located outside Switzerland.',
      p2: 'For a single file, the formality seems negligible. Multiplied by the number of clients and the number of operations carried out each month, it adds up to a volume of third-party processing that’s hard to track — and each instance should, in principle, appear in the firm’s record of processing activities.',
    },
    change: {
      heading: 'What VellumPDF changes',
      body: 'VellumPDF processes every invoice, every statement, and every batch of receipts directly in the browser, using your workstation’s processor. Batch processing and OCR both work without ever letting a file leave your machine — whether you’re processing one document or fifty, none of them leave your computer.',
    },
    proof: {
      heading: 'The proof, in ten seconds',
      intro:
        'You don’t have to take our word for it. Any team member, even without technical skills, can verify it themselves.',
      step1Pre: 'Open your browser’s developer tools (press',
      step1Post: ').',
      step2Pre: 'Click the',
      step2Tab: 'Network',
      step2Post: 'tab.',
      step3: 'Process a batch of invoices or a statement with VellumPDF.',
      step4Pre: 'Notice',
      step4Post:
        'that not a single request goes out with the files — the list stays silent throughout the process.',
    },
    gestesEyebrow: 'Day to day',
    gestesTitle: 'Everyday tasks',
    gestes: [
      {
        title: 'Process fifty invoices at once',
        body: 'Apply the same operation — renaming, compressing, converting — to an entire batch of invoices or receipts, in a single step.',
      },
      {
        title: 'Run OCR on a scanned receipt',
        body: 'Make a scanned receipt or invoice readable and searchable, without sending its content to an external analysis service.',
      },
      {
        title: 'Compress a large file for archiving',
        body: 'Reduce the size of a full financial year before archiving it or sending it by email.',
      },
      {
        title: 'Extract the relevant pages from a statement',
        body: 'Keep only the pages of a bank statement or general ledger that are actually needed for the client’s file.',
      },
      {
        title: 'Unlock a protected bank PDF',
        body: 'Remove the password from a bank statement once the client has given you the code, so you can work with it more easily.',
      },
      {
        title: 'Flatten a filled-in form',
        body: 'Flatten a completed tax form or certificate into the PDF’s content, so it can no longer be edited before it’s sent.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF doesn’t do',
      body: 'VellumPDF provides no legal or tax advice and constitutes neither a certification nor an accreditation. It doesn’t replace your firm’s record of processing activities, nor the risk analysis you must carry out on your own confidentiality obligations to your clients. What VellumPDF offers is more modest and more verifiable: the elimination of third-party data processing for your routine PDF operations, which lightens that record accordingly.',
    },
    cabinet: {
      badge: 'For your firm',
      title: 'VellumPDF Cabinet, built for volume',
      body: 'The Cabinet license, billed annually per firm, adds a written attestation of local processing for your record, an installable version for the firm’s internal network, and your own branding on the tool. The tools themselves remain free and unlimited for everyone.',
      ctaTarifs: 'See pricing',
      ctaAttestation: 'Generate a processing record',
    },
    mesh: {
      pre: 'VellumPDF in detail: see our',
      privacyLabel: 'privacy page',
      mid: ', or explore the case of',
      otherLabel: 'law firms and notary practices',
    },
  },
  es: {
    eyebrow: 'Asesorías y despachos contables',
    title: 'Volúmenes elevados, cifras con nombre y apellido.',
    intro:
      'Una asesoría maneja a diario decenas de facturas, nóminas y extractos bancarios, todos vinculados a un cliente identificado. Hacerlos transitar por un servicio en línea multiplica los tratamientos por terceros que hay que documentar — uno por proveedor, a veces uno por expediente.',
    problem: {
      heading: 'El problema',
      p1: 'Comprimir un expediente anual, reconocer el texto de un escaneo de facturas o desbloquear un extracto bancario: son tareas repetidas de alto volumen en una asesoría. Hechas en un convertidor en línea gratuito, cada una envía los documentos de un cliente — a menudo nominativos, a menudo financieros — a los servidores de un proveedor, generalmente ubicado fuera de Suiza.',
      p2: 'En un expediente aislado, la formalidad parece insignificante. Multiplicada por el número de clientes y por el número de operaciones realizadas cada mes, representa una cantidad de tratamientos por terceros difícil de seguir — y cada uno de ellos debería, en principio, figurar en el registro de tratamiento del despacho.',
    },
    change: {
      heading: 'Lo que cambia VellumPDF',
      body: 'VellumPDF procesa cada factura, cada extracto y cada lote de justificantes directamente en el navegador, con el procesador de su puesto de trabajo. El procesamiento por lotes y el OCR funcionan sin que ningún archivo salga nunca del puesto — ya procese un documento o cincuenta, ninguno sale de su equipo.',
    },
    proof: {
      heading: 'La prueba en diez segundos',
      intro:
        'No hace falta confiar solo en nuestra palabra. Cualquier colaborador, incluso sin conocimientos técnicos, puede comprobarlo por sí mismo.',
      step1Pre: 'Abra las herramientas de desarrollo de su navegador (tecla',
      step1Post: ').',
      step2Pre: 'Haga clic en la pestaña',
      step2Tab: 'Red',
      step2Post: '(o «Network»).',
      step3: 'Procese un lote de facturas o un extracto con VellumPDF.',
      step4Pre: 'Compruebe',
      step4Post:
        'que ninguna solicitud sale con los archivos — la lista permanece muda durante todo el procesamiento.',
    },
    gestesEyebrow: 'En el día a día',
    gestesTitle: 'Las tareas del día a día',
    gestes: [
      {
        title: 'Procesar cincuenta facturas de una vez',
        body: 'Aplique la misma operación — renombrado, compresión, conversión — a todo un lote de facturas o justificantes, en un solo gesto.',
      },
      {
        title: 'Reconocer el texto de un justificante escaneado',
        body: 'Haga legible y utilizable un recibo o una factura escaneada, sin enviar su contenido a un servicio de análisis externo.',
      },
      {
        title: 'Comprimir un expediente voluminoso para archivarlo',
        body: 'Reduzca el peso de un ejercicio contable completo antes de archivarlo o transmitirlo por correo electrónico.',
      },
      {
        title: 'Extraer las páginas útiles de un extracto',
        body: 'Conserve solo las páginas de un extracto bancario o de un libro mayor realmente necesarias para el expediente del cliente.',
      },
      {
        title: 'Desbloquear un PDF bancario protegido',
        body: 'Quite la contraseña de un extracto bancario cuyo código le haya comunicado el cliente, para procesarlo más fácilmente.',
      },
      {
        title: 'Fijar un formulario cumplimentado',
        body: 'Funda un formulario fiscal o un certificado cumplimentado en el contenido del PDF, para que ya no pueda modificarse antes del envío.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no ofrece ningún asesoramiento jurídico o fiscal y no constituye ni una certificación ni una habilitación. No sustituye el registro de actividades de tratamiento de su despacho, ni el análisis de riesgos que usted debe llevar a cabo sobre sus propias obligaciones de discreción hacia sus clientes. Lo que aporta VellumPDF es más modesto y más verificable: la eliminación de un tratamiento de datos por un tercero para sus operaciones habituales sobre PDF, lo que alivia en esa misma medida dicho registro.',
    },
    cabinet: {
      badge: 'Para su despacho',
      title: 'VellumPDF Cabinet, pensado para el volumen',
      body: 'La licencia Cabinet añade un certificado escrito de procesamiento local para incorporar a su registro, una versión instalable en la red interna del despacho y su propia identidad gráfica en la herramienta. Las herramientas, por su parte, siguen siendo gratuitas y sin límite para todo el mundo.',
      ctaTarifs: 'Ver las tarifas',
      ctaAttestation: 'Generar una ficha de tratamiento',
    },
    mesh: {
      pre: 'VellumPDF en detalle: consulte nuestra página',
      privacyLabel: 'privacidad',
      mid: ', o descubra el caso de los',
      otherLabel: 'despachos de abogados y notarías',
    },
  },
  pt: {
    eyebrow: 'Fiduciárias e escritórios de contabilidade',
    title: 'Volumes altos, números com nome e sobrenome.',
    intro:
      'Uma fiduciária lida diariamente com dezenas de faturas, holerites e extratos bancários, todos ligados a um cliente identificado. Fazê-los passar por um serviço on-line multiplica os tratamentos por terceiros a documentar — um por fornecedor, às vezes um por processo.',
    problem: {
      heading: 'O problema',
      p1: 'Comprimir um dossiê anual, reconhecer o texto de uma digitalização de faturas ou desbloquear um extrato bancário: são tarefas repetitivas e de alto volume em uma fiduciária. Feitas em um conversor on-line gratuito, cada uma envia os documentos de um cliente — muitas vezes nominativos, muitas vezes financeiros — aos servidores de um fornecedor, geralmente situado fora da Suíça.',
      p2: 'Em um processo isolado, a formalidade parece insignificante. Multiplicada pelo número de clientes e pelo número de operações feitas a cada mês, ela representa uma quantidade de tratamentos por terceiros difícil de acompanhar — e cada um deles deveria, em princípio, constar no registro de tratamentos do escritório.',
    },
    change: {
      heading: 'O que o VellumPDF muda',
      body: 'O VellumPDF processa cada fatura, cada extrato e cada lote de comprovantes diretamente no navegador, com o processador do seu posto de trabalho. O processamento em lote e o OCR funcionam sem que nenhum arquivo jamais saia do posto — processe um documento ou cinquenta, nenhum sai do seu computador.',
    },
    proof: {
      heading: 'A prova em dez segundos',
      intro:
        'Não é preciso confiar apenas na nossa palavra. Qualquer colaborador, mesmo sem conhecimentos técnicos, pode verificar por conta própria.',
      step1Pre: 'Abra as ferramentas de desenvolvedor do seu navegador (tecla',
      step1Post: ').',
      step2Pre: 'Clique na aba',
      step2Tab: 'Rede',
      step2Post: '(ou «Network»).',
      step3: 'Processe um lote de faturas ou um extrato com o VellumPDF.',
      step4Pre: 'Verifique',
      step4Post:
        'que nenhuma requisição sai com os arquivos — a lista permanece muda durante todo o processamento.',
    },
    gestesEyebrow: 'No dia a dia',
    gestesTitle: 'As tarefas do dia a dia',
    gestes: [
      {
        title: 'Processar cinquenta faturas de uma vez',
        body: 'Aplique a mesma operação — renomeação, compressão, conversão — a um lote inteiro de faturas ou comprovantes, em um único gesto.',
      },
      {
        title: 'Reconhecer o texto de um comprovante digitalizado',
        body: 'Torne legível e utilizável um recibo ou uma fatura digitalizada, sem enviar o conteúdo a um serviço de análise externo.',
      },
      {
        title: 'Comprimir um dossiê volumoso para arquivar',
        body: 'Reduza o peso de um exercício contábil completo antes de arquivá-lo ou enviá-lo por e-mail.',
      },
      {
        title: 'Extrair as páginas úteis de um extrato',
        body: 'Mantenha apenas as páginas de um extrato bancário ou de um livro-razão realmente necessárias para o dossiê do cliente.',
      },
      {
        title: 'Desbloquear um PDF bancário protegido',
        body: 'Remova a senha de um extrato bancário cujo código o cliente lhe informou, para processá-lo com mais facilidade.',
      },
      {
        title: 'Fixar um formulário preenchido',
        body: 'Incorpore um formulário fiscal ou uma declaração preenchida ao conteúdo do PDF, para que não possa mais ser alterado antes do envio.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não oferece nenhum aconselhamento jurídico ou fiscal e não constitui nem uma certificação nem uma habilitação. Ele não substitui o registro de atividades de tratamento do seu escritório, nem a análise de riscos que você deve conduzir sobre as próprias obrigações de discrição para com os seus clientes. O que o VellumPDF traz é mais modesto e mais verificável: a eliminação de um tratamento de dados por um terceiro nas suas operações rotineiras sobre PDF, o que alivia esse registro na mesma medida.',
    },
    cabinet: {
      badge: 'Para o seu escritório',
      title: 'VellumPDF Cabinet, pensado para o volume',
      body: 'A licença Cabinet acrescenta uma declaração escrita de processamento local para incluir no seu registro, uma versão instalável na rede interna do escritório e a sua própria identidade visual na ferramenta. As ferramentas, por sua vez, continuam gratuitas e sem limite para todos.',
      ctaTarifs: 'Ver os preços',
      ctaAttestation: 'Gerar uma ficha de tratamento',
    },
    mesh: {
      pre: 'O VellumPDF em detalhe: consulte a nossa página de',
      privacyLabel: 'privacidade',
      mid: ', ou descubra o caso dos',
      otherLabel: 'escritórios de advocacia e cartórios',
    },
  },
  hi: {
    eyebrow: 'फ़िडुशियरी और लेखा फ़र्में',
    title: 'बड़ी मात्रा, नाम वाले आँकड़े।',
    intro:
      'एक फ़िडुशियरी हर दिन दर्जनों बिल, वेतन पर्चियाँ और बैंक स्टेटमेंट सँभालती है, सब किसी पहचाने हुए ग्राहक से जुड़े। इन्हें किसी ऑनलाइन सेवा से गुज़ारना तीसरे पक्ष द्वारा प्रोसेसिंग की संख्या बढ़ा देता है, जिन्हें दर्ज करना पड़ता है — हर सेवा-प्रदाता के लिए एक, कभी-कभी हर फ़ाइल के लिए एक।',
    problem: {
      heading: 'समस्या',
      p1: 'पूरे साल की फ़ाइल कंप्रेस करना, बिलों के स्कैन का टेक्स्ट पहचानना या बैंक स्टेटमेंट अनलॉक करना: फ़िडुशियरी में ये बड़ी मात्रा में बार-बार किए जाने वाले काम हैं। मुफ़्त ऑनलाइन कन्वर्टर पर किए जाएँ तो हर एक किसी ग्राहक के दस्तावेज़ — अक्सर नाम वाले, अक्सर वित्तीय — किसी सेवा-प्रदाता के सर्वरों पर भेजता है, जो आम तौर पर स्विट्ज़रलैंड के बाहर होता है।',
      p2: 'किसी अकेली फ़ाइल पर औपचारिकता नगण्य लगती है। ग्राहकों की संख्या और हर महीने की जाने वाली क्रियाओं की संख्या से गुणा करने पर, वह तीसरे पक्षों द्वारा प्रोसेसिंग की ऐसी मात्रा बन जाती है जिसे संभालना मुश्किल है — और उनमें से हर एक को, सिद्धांत रूप में, फ़र्म के प्रोसेसिंग रजिस्टर में दिखना चाहिए।',
    },
    change: {
      heading: 'VellumPDF क्या बदलता है',
      body: 'VellumPDF हर बिल, हर स्टेटमेंट और सहायक कागज़ों के हर बैच को सीधे ब्राउज़र में, आपके कार्य-केंद्र के प्रोसेसर से प्रोसेस करता है। बैच प्रोसेसिंग और OCR दोनों किसी फ़ाइल को कंप्यूटर से बाहर निकाले बिना चलते हैं — आप एक दस्तावेज़ प्रोसेस करें या पचास, कोई भी आपकी मशीन से बाहर नहीं जाता।',
    },
    proof: {
      heading: 'दस सेकंड में सबूत',
      intro:
        'हमारी बात पर यक़ीन करने की ज़रूरत नहीं। कोई सहकर्मी, तकनीकी जानकारी के बिना भी, इसे खुद जाँच सकता है।',
      step1Pre: 'अपने ब्राउज़र के डेवलपर टूल खोलें (कुंजी',
      step1Post: ')।',
      step2Pre: 'यह टैब खोलें:',
      step2Tab: 'Network',
      step2Post: '(या “नेटवर्क”)।',
      step3: 'VellumPDF से बिलों का कोई बैच या कोई स्टेटमेंट प्रोसेस करें।',
      step4Pre: 'ध्यान दें',
      step4Post:
        'कि फ़ाइलों के साथ कोई अनुरोध नहीं जाता — पूरी प्रोसेसिंग के दौरान सूची खाली रहती है।',
    },
    gestesEyebrow: 'रोज़मर्रा में',
    gestesTitle: 'रोज़मर्रा के काम',
    gestes: [
      {
        title: 'पचास बिल एक साथ प्रोसेस करना',
        body: 'एक ही क्रिया — नाम बदलना, कंप्रेशन, रूपांतरण — बिलों या सहायक कागज़ात के पूरे बैच पर, एक ही बार में लागू करें।',
      },
      {
        title: 'स्कैन किए सहायक कागज़ का टेक्स्ट पहचानना',
        body: 'किसी स्कैन की हुई रसीद या बिल को पढ़ने और इस्तेमाल करने योग्य बनाएँ, उसकी सामग्री किसी बाहरी विश्लेषण सेवा को भेजे बिना।',
      },
      {
        title: 'संग्रह के लिए भारी फ़ाइल कंप्रेस करना',
        body: 'किसी पूरे लेखा वर्ष का आकार घटाएँ, उसे संग्रहित करने या ईमेल से भेजने से पहले।',
      },
      {
        title: 'स्टेटमेंट के काम के पृष्ठ निकालना',
        body: 'बैंक स्टेटमेंट या खाता-बही के सिर्फ़ वही पृष्ठ रखें जो सचमुच ग्राहक की फ़ाइल के लिए ज़रूरी हैं।',
      },
      {
        title: 'सुरक्षित बैंक PDF अनलॉक करना',
        body: 'किसी बैंक स्टेटमेंट का पासवर्ड हटाएँ जिसका कोड ग्राहक ने आपको दिया है, ताकि उसे आसानी से प्रोसेस किया जा सके।',
      },
      {
        title: 'भरा हुआ फ़ॉर्म स्थिर करना',
        body: 'किसी कर-फ़ॉर्म या भरे हुए प्रमाण पत्र को PDF की सामग्री में मिला दें, ताकि भेजने से पहले वह बदला न जा सके।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF कोई क़ानूनी या कर संबंधी सलाह नहीं देता और न कोई प्रमाणन या मान्यता है। वह आपकी फ़र्म के प्रोसेसिंग गतिविधियों के रजिस्टर की जगह नहीं लेता, न उस जोखिम-विश्लेषण की जो आपको अपने ग्राहकों के प्रति गोपनीयता के अपने दायित्वों पर करना होता है। VellumPDF जो देता है वह ज़्यादा विनम्र और ज़्यादा जाँचने योग्य है: PDF पर आपकी रोज़मर्रा की क्रियाओं के लिए तीसरे पक्ष द्वारा डेटा की प्रोसेसिंग का न रहना, जिससे उतना ही वह रजिस्टर हल्का हो जाता है।',
    },
    cabinet: {
      badge: 'आपकी फ़र्म के लिए',
      title: 'VellumPDF Cabinet, बड़ी मात्रा को ध्यान में रखकर बना',
      body: 'Cabinet लाइसेंस में आपके रजिस्टर में जोड़ने के लिए स्थानीय प्रोसेसिंग का लिखित सत्यापन पत्र, फ़र्म के आंतरिक नेटवर्क पर इंस्टॉल होने वाला संस्करण, और टूल पर आपकी अपनी ग्राफ़िक पहचान जुड़ती है। टूल खुद सबके लिए मुफ़्त और बिना सीमा के रहते हैं।',
      ctaTarifs: 'कीमतें देखें',
      ctaAttestation: 'प्रोसेसिंग पत्र बनाएँ',
    },
    mesh: {
      pre: 'VellumPDF विस्तार से: देखें हमारा पृष्ठ',
      privacyLabel: 'गोपनीयता',
      mid: ', या जानें',
      otherLabel: 'वकीलों और नोटरी की फ़र्मों का मामला',
    },
  },
  ar: {
    eyebrow: 'الشركات المالية ومكاتب المحاسبة',
    title: 'أحجام كبيرة، وأرقام اسمية.',
    intro:
      'تتعامل الشركة المالية كل يوم مع عشرات الفواتير وكشوف الرواتب وكشوف الحسابات المصرفية، وكلها مرتبطة بعميل محدَّد. ومرورها عبر خدمة عبر الإنترنت يضاعف عدد المعالجات من قبل طرف ثالث الواجب توثيقها — واحدة لكل مزوّد، وأحيانًا واحدة لكل ملف.',
    problem: {
      heading: 'المشكلة',
      p1: 'ضغط ملف سنوي، أو التعرّف على نص مسح ضوئي لفواتير، أو إزالة الحماية عن كشف حساب مصرفي: هذه عمليات متكررة بحجم كبير في الشركات المالية. وإذا أُجريت على محوّل مجاني عبر الإنترنت، أرسلت كل عملية مستندات عميل — غالبًا اسمية، وغالبًا مالية — إلى خوادم مزوّد خدمة، يقع عادةً خارج سويسرا.',
      p2: 'وفي ملف منفرد، يبدو هذا الإجراء الشكلي ضئيل الأهمية. أما إذا ضُرب في عدد العملاء وفي عدد العمليات المنفَّذة كل شهر، فهو يمثل كمًّا من المعالجات لدى أطراف ثالثة يصعب تتبعه — وينبغي، من حيث المبدأ، أن يظهر كل منها في سجل معالجات المكتب.',
    },
    change: {
      heading: 'ما الذي يغيّره VellumPDF',
      body: 'يعالج VellumPDF كل فاتورة وكل كشف وكل دفعة مستندات داعمة مباشرة داخل المتصفح، بمعالج محطة عملك. وتعمل المعالجة الدفعية كما يعمل OCR دون أن يخرج أي ملف من المحطة — سواء عالجت مستندًا واحدًا أو خمسين، لا يغادر أي منها جهازك.',
    },
    proof: {
      heading: 'الدليل في عشر ثوانٍ',
      intro:
        'لا حاجة إلى تصديقنا على كلامنا. يستطيع أحد معاونيك، حتى دون كفاءة تقنية، أن يتحقق بنفسه.',
      step1Pre: 'افتح أدوات المطوّر في متصفحك (المفتاح',
      step1Post: ').',
      step2Pre: 'انقر على علامة التبويب',
      step2Tab: 'الشبكة',
      step2Post: '(أو «Network»).',
      step3: 'عالج دفعة فواتير أو كشفًا بواسطة VellumPDF.',
      step4Pre: 'لاحظ',
      step4Post:
        'أنه لا يخرج أي طلب يحمل الملفات — تبقى القائمة صامتة طوال المعالجة.',
    },
    gestesEyebrow: 'في الحياة اليومية',
    gestesTitle: 'عمليات الحياة اليومية',
    gestes: [
      {
        title: 'معالجة خمسين فاتورة دفعة واحدة',
        body: 'طبّق العملية نفسها — إعادة تسمية أو ضغط أو تحويل — على دفعة كاملة من الفواتير أو المستندات الداعمة، بحركة واحدة.',
      },
      {
        title: 'التعرّف على نص مستند داعم ممسوح ضوئيًا',
        body: 'اجعل إيصالًا أو فاتورة ممسوحة ضوئيًا مقروءة وقابلة للاستغلال، دون إرسال محتواها إلى خدمة تحليل خارجية.',
      },
      {
        title: 'ضغط ملف ضخم للأرشفة',
        body: 'قلّل حجم سنة محاسبية كاملة قبل أرشفتها أو إرسالها بالبريد الإلكتروني.',
      },
      {
        title: 'استخراج الصفحات المفيدة من كشف',
        body: 'احتفظ فقط بصفحات كشف مصرفي أو دفتر أستاذ الضرورية فعلًا لملف العميل.',
      },
      {
        title: 'إزالة الحماية عن ملف PDF مصرفي محمي',
        body: 'أزل كلمة المرور عن كشف مصرفي أعطاك العميل رمزه، لمعالجته بسهولة أكبر.',
      },
      {
        title: 'تثبيت نموذج معبّأ',
        body: 'ادمج نموذجًا ضريبيًا أو شهادة معبّأة في محتوى ملف PDF، حتى لا يعود قابلًا للتعديل قبل الإرسال.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'لا يقدم VellumPDF أي مشورة قانونية أو ضريبية، وليس شهادة ولا اعتمادًا. ولا يحل محل سجل أنشطة المعالجة في مكتبك، ولا تحليل المخاطر الذي يجب أن تجريه بشأن التزاماتك بالسرية تجاه عملائك. ما يقدّمه VellumPDF أكثر تواضعًا وأكثر قابلية للتحقق: إزالة معالجة البيانات من قبل طرف ثالث في عملياتك الجارية على ملفات PDF، مما يخفف هذا السجل بالقدر نفسه.',
    },
    cabinet: {
      badge: 'لمكتبك',
      title: 'VellumPDF Cabinet، المصمَّم للأحجام الكبيرة',
      body: 'يضيف ترخيص Cabinet شهادة مكتوبة بالمعالجة المحلية تُضم إلى سجلك، ونسخة قابلة للتثبيت على الشبكة الداخلية للمكتب، وهويتك البصرية الخاصة على الأداة. أما الأدوات فتبقى مجانية وبلا حدود للجميع.',
      ctaTarifs: 'عرض الأسعار',
      ctaAttestation: 'إنشاء ورقة معالجة',
    },
    mesh: {
      pre: 'VellumPDF بالتفصيل: راجع صفحة',
      privacyLabel: 'الخصوصية',
      mid: '، أو اكتشف حالة',
      otherLabel: 'مكاتب المحاماة وكتّاب العدل',
    },
  },
  th: {
    eyebrow: 'สำนักงานบัญชีและที่ปรึกษาการเงิน',
    title: 'ปริมาณมาก ตัวเลขที่ระบุตัวบุคคล',
    intro:
      'สำนักงานบัญชีจัดการใบแจ้งหนี้ สลิปเงินเดือน และรายการเดินบัญชีธนาคารนับสิบฉบับทุกวัน ทั้งหมดผูกกับลูกค้าที่ระบุตัวได้ การส่งผ่านบริการออนไลน์ทำให้จำนวนการประมวลผลโดยบุคคลที่สามที่ต้องบันทึกเพิ่มขึ้น หนึ่งรายการต่อผู้ให้บริการ บางครั้งหนึ่งรายการต่อแฟ้ม',
    problem: {
      heading: 'ปัญหา',
      p1: 'การบีบอัดแฟ้มประจำปี การรู้จำข้อความจากภาพสแกนใบแจ้งหนี้ หรือการปลดล็อกรายการเดินบัญชีธนาคาร เป็นงานที่ทำซ้ำในปริมาณมากในสำนักงานบัญชี เมื่อทำบนตัวแปลงออนไลน์ฟรี แต่ละครั้งส่งเอกสารของลูกค้า ซึ่งมักระบุตัวบุคคลและมักเป็นข้อมูลการเงิน ไปยังเซิร์ฟเวอร์ของผู้ให้บริการ ซึ่งโดยทั่วไปตั้งอยู่นอกสวิตเซอร์แลนด์',
      p2: 'กับแฟ้มเดียว ขั้นตอนนี้ดูเล็กน้อย แต่เมื่อคูณด้วยจำนวนลูกค้าและจำนวนการดำเนินการต่อเดือน จะกลายเป็นการประมวลผลโดยบุคคลที่สามจำนวนมากที่ติดตามได้ยาก และโดยหลักการ ทุกรายการควรปรากฏในทะเบียนการประมวลผลของสำนักงาน',
    },
    change: {
      heading: 'สิ่งที่ VellumPDF เปลี่ยน',
      body: 'VellumPDF ประมวลผลใบแจ้งหนี้ รายการเดินบัญชี และชุดเอกสารประกอบทุกฉบับโดยตรงในเบราว์เซอร์ ด้วยโปรเซสเซอร์ของเครื่องทำงานของคุณ ทั้งการประมวลผลเป็นชุดและ OCR ทำงานโดยไม่ให้ไฟล์ออกจากเครื่องเลย ไม่ว่าคุณจะประมวลผลหนึ่งเอกสารหรือห้าสิบเอกสาร ไม่มีเอกสารใดออกจากเครื่องของคุณ',
    },
    proof: {
      heading: 'พิสูจน์ได้ในสิบวินาที',
      intro:
        'ไม่จำเป็นต้องเชื่อเราง่าย ๆ เพื่อนร่วมงานที่ไม่มีทักษะทางเทคนิคก็ตรวจสอบได้ด้วยตนเอง',
      step1Pre: 'เปิดเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์ของคุณ (กดปุ่ม',
      step1Post: ')',
      step2Pre: 'คลิกที่แท็บ',
      step2Tab: 'Network',
      step2Post: '(ในบางเบราว์เซอร์แสดงเป็น “เครือข่าย”)',
      step3: 'ประมวลผลชุดใบแจ้งหนี้หรือรายการเดินบัญชีด้วย VellumPDF',
      step4Pre: 'สังเกตว่า',
      step4Post:
        'ไม่มีคำขอใดออกไปพร้อมกับไฟล์ รายการยังคงว่างเปล่าตลอดการประมวลผล',
    },
    gestesEyebrow: 'ในชีวิตประจำวัน',
    gestesTitle: 'งานที่ทำทุกวัน',
    gestes: [
      {
        title: 'ประมวลผลใบแจ้งหนี้ห้าสิบฉบับในคราวเดียว',
        body: 'ใช้การดำเนินการเดียวกัน เช่น เปลี่ยนชื่อ บีบอัด แปลง กับใบแจ้งหนี้หรือหลักฐานทั้งชุดในครั้งเดียว',
      },
      {
        title: 'รู้จำข้อความจากหลักฐานที่สแกน',
        body: 'ทำให้ใบเสร็จหรือใบแจ้งหนี้ที่สแกนมาอ่านและใช้งานได้ โดยไม่ส่งเนื้อหาไปยังบริการวิเคราะห์ภายนอก',
      },
      {
        title: 'บีบอัดแฟ้มขนาดใหญ่เพื่อเก็บถาวร',
        body: 'ลดน้ำหนักของงบการเงินทั้งรอบบัญชีก่อนเก็บถาวรหรือส่งทางอีเมล',
      },
      {
        title: 'ดึงหน้าที่ต้องใช้จากรายการเดินบัญชี',
        body: 'เก็บเฉพาะหน้าของรายการเดินบัญชีธนาคารหรือบัญชีแยกประเภทที่จำเป็นต่อแฟ้มของลูกค้าจริง ๆ',
      },
      {
        title: 'ปลดล็อก PDF ของธนาคารที่ป้องกันไว้',
        body: 'ลบรหัสผ่านของรายการเดินบัญชีที่ลูกค้าแจ้งรหัสให้คุณ เพื่อประมวลผลได้ง่ายขึ้น',
      },
      {
        title: 'ตรึงแบบฟอร์มที่กรอกแล้ว',
        body: 'รวมแบบฟอร์มภาษีหรือใบรับรองที่กรอกแล้วเข้ากับเนื้อหาของ PDF เพื่อให้แก้ไขไม่ได้อีกก่อนส่ง',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่ให้คำปรึกษาทางกฎหมายหรือภาษี และไม่ใช่การรับรองหรือการอนุมัติ ไม่ได้มาแทนทะเบียนบันทึกกิจกรรมการประมวลผลของสำนักงานคุณ หรือการวิเคราะห์ความเสี่ยงที่คุณต้องทำเกี่ยวกับภาระผูกพันด้านการรักษาความลับต่อลูกค้า สิ่งที่ VellumPDF มอบให้เรียบง่ายและตรวจสอบได้มากกว่า คือการตัดการประมวลผลข้อมูลโดยบุคคลที่สามสำหรับการดำเนินการทั่วไปกับ PDF ของคุณ ซึ่งทำให้ทะเบียนเบาลงตามไปด้วย',
    },
    cabinet: {
      badge: 'สำหรับสำนักงานของคุณ',
      title: 'VellumPDF Cabinet ออกแบบมาสำหรับปริมาณงานมาก',
      body: 'ใบอนุญาต Cabinet เพิ่มใบรับรองเป็นลายลักษณ์อักษรว่าประมวลผลในเครื่องสำหรับนำไปเก็บในทะเบียนของคุณ เวอร์ชันที่ติดตั้งบนเครือข่ายภายในของสำนักงาน และอัตลักษณ์ภาพของคุณเองบนเครื่องมือ ส่วนเครื่องมือยังคงใช้ฟรีและไม่จำกัดสำหรับทุกคน',
      ctaTarifs: 'ดูราคา',
      ctaAttestation: 'สร้างเอกสารบันทึกการประมวลผล',
    },
    mesh: {
      pre: 'VellumPDF โดยละเอียด: ดูหน้า',
      privacyLabel: 'ความเป็นส่วนตัว',
      mid: ' ของเรา หรือดูกรณีของ',
      otherLabel: 'สำนักงานทนายความและโนตารี',
    },
  },
  ja: {
    eyebrow: '会計事務所と税理士事務所',
    title: '大量の書類、そして、氏名の付いた数字。',
    intro:
      '会計事務所は、毎日、何十もの請求書、給与明細、銀行の取引明細書を扱います。そのどれもが、特定された顧客に結び付いています。それらをオンラインのサービスに通すと、記録すべき第三者による処理が増えていきます。事業者ごとに1つ、ときには案件ごとに1つです。',
    problem: {
      heading: '問題',
      p1: '年次の書類一式を圧縮する、請求書のスキャンの文字を認識する、銀行の取引明細書のロックを解除する。会計事務所では、繰り返し行われる、大量の作業です。無料のオンライン変換サービスで行うと、そのたびに、顧客の書類（氏名入りで、財務に関するものも多い）が、事業者のサーバー（たいていスイス国外にあります）に送られます。',
      p2: '1件の案件だけなら、この手続きは些細に見えます。顧客の数と、毎月行う操作の数を掛け合わせると、追いきれないほどの数の、第三者による処理になります。そのそれぞれが、原則として、事務所の処理記録に記載されるべきものです。',
    },
    change: {
      heading: 'VellumPDFが変えること',
      body: 'VellumPDFは、請求書も、取引明細書も、証憑の束も、ブラウザー内で、お使いの作業用パソコンのプロセッサーで直接処理します。バッチ処理とOCRは、ファイルが作業用パソコンから出ることなく動きます。1つ処理しても50個処理しても、パソコンの外には何も出ません。',
    },
    proof: {
      heading: '10秒でわかる証拠',
      intro:
        '当社の言葉だけを信じる必要はありません。技術的な知識のない職員でも、ご自身で確かめられます。',
      step1Pre: 'お使いのブラウザーの開発者ツールを開きます（キー：',
      step1Post: '）。',
      step2Pre: '次のタブをクリックします：',
      step2Tab: 'ネットワーク',
      step2Post: '（英語表示では「Network」）。',
      step3: 'VellumPDFで、請求書の束や取引明細書を処理します。',
      step4Pre: '確認します：',
      step4Post:
        'ファイルを含むリクエストが、1つも送信されていません。処理のあいだ、一覧はずっと静かなままです。',
    },
    gestesEyebrow: '日常の業務で',
    gestesTitle: '日々の作業',
    gestes: [
      {
        title: '50件の請求書を、一度に処理する',
        body: '請求書や証憑の束全体に、同じ操作（名前の変更、圧縮、変換）を、ひと息で適用します。',
      },
      {
        title: 'スキャンした証憑の文字を認識する',
        body: 'スキャンした領収書や請求書を、外部の解析サービスに内容を送らずに、読めて使える状態にします。',
      },
      {
        title: '分量の多い書類一式を、保管用に圧縮する',
        body: '1事業年度分の会計書類をまとめて、保管したり、メールで送ったりする前に、サイズを小さくします。',
      },
      {
        title: '取引明細書から、必要なページを抽出する',
        body: '銀行の取引明細書や元帳から、顧客の書類に本当に必要なページだけを残します。',
      },
      {
        title: '保護された銀行のPDFのロックを解除する',
        body: '顧客からコードを教えてもらった銀行の取引明細書のパスワードを外し、扱いやすくします。',
      },
      {
        title: '入力済みのフォームを固定する',
        body: '入力済みの税務書式や申告書を、PDFの内容に組み込み、送信の前に、もう変更できないようにします。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、法律や税務の助言を提供せず、認証でも資格でもありません。事務所の処理活動の記録の代わりにはならず、顧客に対する守秘の義務について、貴事務所が行うべきリスク分析の代わりにもなりません。VellumPDFがもたらすのは、もっと控えめで、もっと確認しやすいことです。PDFを使った日常的な作業で、第三者によるデータ処理がなくなる、ということです。それに応じて、記録の負担も軽くなります。',
    },
    cabinet: {
      badge: '貴事務所のために',
      title: '大量の書類のために作られた、VellumPDF Cabinet',
      body: 'Cabinetライセンスには、記録に含められる、ローカル処理の書面による宣言書、事務所の社内ネットワークにインストールできる版、ツールに反映できる事務所独自のビジュアルアイデンティティが加わります。ツールそのものは、すべての人に、これまでどおり無料で、制限もありません。',
      ctaTarifs: '料金を見る',
      ctaAttestation: '処理記録の資料を作成',
    },
    mesh: {
      pre: 'VellumPDFについて詳しくは、',
      privacyLabel: 'プライバシーのページ',
      mid: 'または',
      otherLabel: '法律事務所と公証人事務所向けのページ',
    },
  },
  uk: {
    eyebrow: 'Фідуціарні фірми та бухгалтерські бюро',
    title: 'Великі обсяги, цифри з іменем і прізвищем.',
    intro:
      'Фідуціарна фірма щодня має справу з десятками рахунків, розрахункових листків і банківських виписок, кожен із яких повʼязаний із конкретним клієнтом. Пропускати їх через онлайн-сервіс означає примножувати обробки третіми сторонами, які треба документувати: по одній на постачальника, іноді по одній на справу.',
    problem: {
      heading: 'Проблема',
      p1: 'Стиснути річне досьє, розпізнати текст скану рахунків чи зняти захист із банківської виписки: це повторювані завдання великого обсягу у фідуціарній фірмі. Виконані у безкоштовному онлайн-конвертері, кожне з них надсилає документи клієнта (часто іменні, часто фінансові) на сервери постачальника, зазвичай розташовані за межами Швейцарії.',
      p2: 'В одній справі формальність здається незначною. Помножена на кількість клієнтів і кількість операцій щомісяця, вона дає стільки обробок третіми сторонами, що за ними важко стежити, а кожну з них у принципі слід вносити до реєстру обробки даних бюро.',
    },
    change: {
      heading: 'Що змінює VellumPDF',
      body: 'VellumPDF обробляє кожен рахунок, кожну виписку та кожну пачку підтвердних документів безпосередньо в браузері, процесором Вашого робочого місця. Пакетна обробка та OCR працюють так, що жоден файл ніколи не залишає робочого місця: обробіть один документ чи пʼятдесят, жоден не виходить зі шляху Вашого компʼютера.',
    },
    proof: {
      heading: 'Доказ за десять секунд',
      intro:
        'Довіряти лише нашому слову не потрібно. Будь-який співробітник, навіть без технічних знань, може перевірити це самостійно.',
      step1Pre: 'Відкрийте інструменти розробника у Вашому браузері (клавіша',
      step1Post: ').',
      step2Pre: 'Натисніть на вкладку',
      step2Tab: 'Мережа',
      step2Post: '(або «Network»).',
      step3: 'Обробіть пачку рахунків чи виписку за допомогою VellumPDF.',
      step4Pre: 'Переконайтеся,',
      step4Post:
        'що жоден запит із файлами не виходить: список залишається німим протягом усієї обробки.',
    },
    gestesEyebrow: 'У щоденній роботі',
    gestesTitle: 'Щоденні завдання',
    gestes: [
      {
        title: 'Обробити пʼятдесят рахунків одразу',
        body: 'Застосуйте ту саму операцію (перейменування, стиснення, конвертацію) до цілої пачки рахунків чи підтвердних документів одним жестом.',
      },
      {
        title: 'Розпізнати текст відсканованого документа',
        body: 'Зробіть читабельним і придатним до використання відсканований чек чи рахунок, не надсилаючи вміст до зовнішнього сервісу аналізу.',
      },
      {
        title: 'Стиснути обʼємне досьє для архівування',
        body: 'Зменшіть розмір цілого бухгалтерського року, перш ніж його архівувати чи надсилати електронною поштою.',
      },
      {
        title: 'Витягти потрібні сторінки з виписки',
        body: 'Залиште лише ті сторінки банківської виписки чи головної книги, які справді потрібні для досьє клієнта.',
      },
      {
        title: 'Зняти захист із захищеного банківського PDF',
        body: 'Приберіть пароль із банківської виписки, код до якої клієнт повідомив Вам, щоб обробляти її зручніше.',
      },
      {
        title: 'Зафіксувати заповнену форму',
        body: 'Вбудуйте податкову форму чи заповнену декларацію у вміст PDF, щоб її вже не можна було змінити перед надсиланням.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF не надає жодних юридичних чи податкових консультацій і не є ні сертифікацією, ні акредитацією. Він не замінює реєстр діяльності з обробки даних Вашого бюро, ані аналіз ризиків, який Ви маєте провести щодо власних зобовʼязань зберігати конфіденційність перед клієнтами. Те, що дає VellumPDF, скромніше й легше піддається перевірці: усунення обробки даних третьою стороною у Ваших щоденних операціях із PDF, що відповідно полегшує цей реєстр.',
    },
    cabinet: {
      badge: 'Для Вашого бюро',
      title: 'VellumPDF Cabinet, створений для великих обсягів',
      body: 'Ліцензія Cabinet додає письмову довідку про локальну обробку для Вашого реєстру, версію для встановлення у внутрішній мережі бюро та Вашу власну візуальну ідентичність в інструменті. Самі інструменти, зі свого боку, залишаються безкоштовними й без обмежень для всіх.',
      ctaTarifs: 'Переглянути ціни',
      ctaAttestation: 'Створити довідку про обробку даних',
    },
    mesh: {
      pre: 'VellumPDF докладно: перегляньте нашу сторінку',
      privacyLabel: 'конфіденційності',
      mid: ', або дізнайтеся про випадок',
      otherLabel: 'адвокатських бюро та нотаріальних контор',
    },
  },
  ko: {
    eyebrow: '회계 법인 및 회계 사무소',
    title: '많은 분량, 이름이 붙은 숫자.',
    intro:
      '회계 법인은 매일 수십 건의 청구서, 급여명세서, 은행 거래 내역서를 다루며, 모두 특정 고객과 연결되어 있습니다. 이를 온라인 서비스에 통과시키면 기록해야 할 제3자 처리가 공급업체마다, 때로는 건마다 늘어납니다.',
    problem: {
      heading: '문제',
      p1: '연간 서류를 압축하고, 스캔한 청구서의 텍스트를 인식하고, 은행 거래 내역서의 잠금을 해제하는 일은 회계 법인에서 반복적이고 분량이 많은 작업입니다. 무료 온라인 변환기로 처리하면 매번 고객의 문서, 대개 실명이 드러나고 재무 정보가 담긴 문서를 보통 스위스 밖에 있는 공급업체의 서버로 보내게 됩니다.',
      p2: '단일 건에서는 이 절차가 사소해 보입니다. 그러나 고객 수와 매달 하는 작업 수를 곱하면 추적하기 어려울 만큼 많은 제3자 처리가 되며, 원칙적으로 각각이 사무소의 처리 기록부에 기재되어야 합니다.',
    },
    change: {
      heading: 'VellumPDF가 바꾸는 것',
      body: 'VellumPDF는 모든 청구서, 거래 내역서, 증빙 묶음을 업무용 컴퓨터의 프로세서로 브라우저에서 바로 처리합니다. 일괄 처리와 OCR은 어떤 파일도 업무용 컴퓨터를 떠나지 않고 작동합니다. 문서 하나를 처리하든 쉰 개를 처리하든 컴퓨터 밖으로 나가지 않습니다.',
    },
    proof: {
      heading: '10초 만에 확인하는 증거',
      intro:
        '저희 말만 믿으실 필요는 없습니다. 기술 지식이 없는 직원도 직접 확인할 수 있습니다.',
      step1Pre: '브라우저의 개발자 도구를 여세요(키:',
      step1Post: ').',
      step2Pre: '다음 탭을 클릭하세요:',
      step2Tab: '네트워크',
      step2Post: '(또는 「Network」).',
      step3: 'VellumPDF로 청구서 묶음이나 거래 내역서를 처리하세요.',
      step4Pre: '확인하세요:',
      step4Post:
        '파일이 담긴 요청이 나가지 않으며, 처리하는 동안 목록은 내내 조용합니다.',
    },
    gestesEyebrow: '일상 업무에서',
    gestesTitle: '일상의 작업',
    gestes: [
      {
        title: '청구서 쉰 건을 한꺼번에 처리하기',
        body: '이름 바꾸기, 압축, 변환 같은 같은 작업을 청구서나 증빙 묶음 전체에 한 번에 적용하세요.',
      },
      {
        title: '스캔한 증빙 서류의 텍스트 인식하기',
        body: '외부 분석 서비스에 내용을 보내지 않고 스캔한 영수증이나 청구서를 읽고 활용할 수 있게 만드세요.',
      },
      {
        title: '보관을 위해 분량이 큰 서류 압축하기',
        body: '회계 연도 전체의 서류를 보관하거나 이메일로 보내기 전에 용량을 줄이세요.',
      },
      {
        title: '거래 내역서에서 필요한 페이지만 추출하기',
        body: '은행 거래 내역서나 원장에서 고객 서류에 실제로 필요한 페이지만 남기세요.',
      },
      {
        title: '보호된 은행 PDF 잠금 해제하기',
        body: '고객이 코드를 알려 준 은행 거래 내역서의 비밀번호를 제거하여 더 쉽게 처리하세요.',
      },
      {
        title: '작성한 양식 고정하기',
        body: '작성한 세무 양식이나 신고서를 PDF 내용에 합쳐, 보내기 전에 더 이상 수정할 수 없게 하세요.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 법률이나 세무 자문을 제공하지 않으며, 인증이나 자격도 아닙니다. 사무소의 처리 활동 기록부를 대신하지 않으며, 고객에 대한 비밀 유지 의무와 관련하여 직접 수행해야 하는 위험 분석을 대신하지도 않습니다. VellumPDF가 가져오는 것은 더 소박하고 더 확인하기 쉬운 것입니다. PDF를 다루는 일상적인 작업에서 제3자에 의한 데이터 처리가 사라지고, 그만큼 기록부 부담이 줄어든다는 점입니다.',
    },
    cabinet: {
      badge: '사무소를 위해',
      title: '많은 분량을 위해 설계된 VellumPDF Cabinet',
      body: 'Cabinet 라이선스는 기록부에 넣을 수 있는 로컬 처리 서면 확인서, 사무소 내부 네트워크에 설치할 수 있는 버전, 도구에 적용되는 사무소의 시각적 정체성을 더해 줍니다. 도구 자체는 모든 분께 계속 무료이며 제한이 없습니다.',
      ctaTarifs: '요금 보기',
      ctaAttestation: '처리 확인서 만들기',
    },
    mesh: {
      pre: 'VellumPDF 자세히 보기:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는 사례:',
      otherLabel: '법률사무소 및 공증인 사무소',
    },
  },
  ru: {
    eyebrow: 'Бухгалтерские и аудиторские фирмы',
    title: 'Большие объёмы, документы с именами и цифрами.',
    intro:
      'Бухгалтерская фирма ежедневно работает с десятками счетов, расчётных листков и банковских выписок, каждый из которых связан с конкретным клиентом. Пропускать их через онлайн-сервис значит умножать число обработок третьей стороной, которые нужно документировать, — по одной на поставщика, а иногда по одной на дело.',
    problem: {
      heading: 'Проблема',
      p1: 'Сжать годовое дело, распознать текст отсканированных счетов или снять защиту с банковской выписки — эти операции в бухгалтерской фирме повторяются в больших объёмах. Если выполнять их в бесплатном онлайн-конвертере, каждая из них отправляет документы клиента — зачастую именные, зачастую финансовые — на серверы поставщика, как правило, расположенные за пределами Швейцарии.',
      p2: 'По одному делу формальность кажется ничтожной. Умноженная на число клиентов и на число операций, выполняемых каждый месяц, она превращается в такое количество обработок третьими сторонами, за которым трудно уследить, — и каждая из них, как правило, должна была бы фигурировать в реестре обработки данных фирмы.',
    },
    change: {
      heading: 'Что меняет VellumPDF',
      body: 'VellumPDF обрабатывает каждый счёт, каждую выписку и каждую партию подтверждающих документов прямо в браузере, процессором вашего рабочего компьютера. Пакетная обработка и OCR работают, ни разу не выпуская файл за пределы компьютера, — обрабатываете ли вы один документ или пятьдесят, ни один не покидает вашу машину.',
    },
    proof: {
      heading: 'Доказательство за десять секунд',
      intro:
        'Не нужно верить нам на слово. Сотрудник, даже без технических навыков, может проверить это сам.',
      step1Pre: 'Откройте инструменты разработчика вашего браузера (клавиша',
      step1Post: ').',
      step2Pre: 'Нажмите на вкладку',
      step2Tab: 'Сеть',
      step2Post: '(или «Network»).',
      step3: 'Обработайте партию счетов или выписку с помощью VellumPDF.',
      step4Pre: 'Убедитесь,',
      step4Post:
        'что ни один запрос с файлами не уходит — список остаётся пустым всё время обработки.',
    },
    gestesEyebrow: 'В повседневной работе',
    gestesTitle: 'Повседневные действия',
    gestes: [
      {
        title: 'Обработать пятьдесят счетов сразу',
        body: 'Примените одну и ту же операцию — переименование, сжатие, преобразование — ко всей партии счетов или подтверждающих документов одним действием.',
      },
      {
        title: 'Распознать текст отсканированного подтверждающего документа',
        body: 'Сделайте читаемой и пригодной для работы отсканированную квитанцию или счёт, не отправляя её содержимое во внешний сервис анализа.',
      },
      {
        title: 'Сжать объёмное дело для архивирования',
        body: 'Уменьшите вес полного бухгалтерского года перед архивированием или отправкой по электронной почте.',
      },
      {
        title: 'Извлечь нужные страницы из выписки',
        body: 'Оставьте только те страницы банковской выписки или главной книги, которые действительно нужны для дела клиента.',
      },
      {
        title: 'Снять защиту с банковского PDF',
        body: 'Удалите пароль банковской выписки, код от которой вам сообщил клиент, чтобы было удобнее с ней работать.',
      },
      {
        title: 'Зафиксировать заполненную форму',
        body: 'Объедините налоговую форму или заполненную справку с содержимым PDF, чтобы её нельзя было изменить перед отправкой.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF не даёт никаких юридических или налоговых консультаций и не является ни сертификацией, ни аккредитацией. Он не заменяет реестр действий по обработке данных вашей фирмы и анализ рисков, который вы должны провести в отношении собственных обязательств соблюдать конфиденциальность перед клиентами. То, что даёт VellumPDF, скромнее и проверяемее: отказ от обработки данных третьей стороной при ваших повседневных операциях с PDF, что соответственно облегчает этот реестр.',
    },
    cabinet: {
      badge: 'Для вашей фирмы',
      title: 'VellumPDF Cabinet — для больших объёмов',
      body: 'Лицензия Cabinet добавляет письменное подтверждение локальной обработки для вашего реестра, версию для установки во внутренней сети фирмы и ваш собственный фирменный стиль в инструменте. Сами инструменты остаются бесплатными и без ограничений для всех.',
      ctaTarifs: 'Посмотреть тарифы',
      ctaAttestation: 'Создать справку об обработке',
    },
    mesh: {
      pre: 'VellumPDF подробнее: посмотрите нашу страницу',
      privacyLabel: 'о конфиденциальности',
      mid: ', или узнайте о случае',
      otherLabel: 'адвокатских и нотариальных контор',
    },
  },
  zh: {
    eyebrow: '会计与审计事务所',
    title: '业务量大，数字都带着姓名。',
    intro:
      '一家会计师事务所每天要处理几十张发票、工资单和银行对账单，每一份都对应着一位明确的客户。让它们经过在线服务，就会成倍地增加需要记录的第三方处理——每个服务商一项，有时每个案卷一项。',
    problem: {
      heading: '问题所在',
      p1: '压缩一份年度案卷、识别一批扫描发票的文字，或者解除一份银行对账单的密码：这些都是会计师事务所里高频重复的操作。如果在免费的在线转换器上完成，每一次都会把一位客户的文档——往往带有姓名，往往涉及财务——发送到某家服务商的服务器上，而这些服务器通常位于瑞士境外。',
      p2: '对于单个案卷，这一手续看起来微不足道。但乘以客户的数量，再乘以每月进行的操作次数，就成了难以追踪的大量第三方处理——而每一项，原则上都应该出现在事务所的处理活动记录册中。',
    },
    change: {
      heading: 'VellumPDF 带来的改变',
      body: 'VellumPDF 直接在浏览器中处理每一张发票、每一份对账单和每一批凭证，用的是您工作电脑的处理器。批量处理和 OCR 的运行，从不需要让任何文件离开这台电脑——无论您处理的是一份文档还是五十份，没有一份会离开您的机器。',
    },
    proof: {
      heading: '十秒钟的证明',
      intro:
        '不必只听我们说。一位同事，即使没有任何技术能力，也能自己验证。',
      step1Pre: '打开您浏览器的开发者工具（按',
      step1Post: '键）。',
      step2Pre: '点击',
      step2Tab: '网络',
      step2Post: '标签页（或“Network”）。',
      step3: '用 VellumPDF 处理一批发票或一份对账单。',
      step4Pre: '请确认',
      step4Post:
        '没有任何请求会携带这些文件发出——在整个处理过程中，列表始终保持沉默。',
    },
    gestesEyebrow: '日常工作',
    gestesTitle: '日常的操作',
    gestes: [
      {
        title: '一次处理五十张发票',
        body: '对一整批发票或凭证，一次性应用同一种操作——重命名、压缩、转换。',
      },
      {
        title: '识别扫描凭证中的文字',
        body: '让一张扫描的收据或发票变得可读、可用，而不必把其内容发送给外部的分析服务。',
      },
      {
        title: '压缩体积庞大的案卷以便归档',
        body: '在归档或通过电子邮件发送之前，缩小一个完整会计年度的文件体积。',
      },
      {
        title: '提取对账单中有用的页面',
        body: '只保留银行对账单或总账中，客户案卷真正需要的那几页。',
      },
      {
        title: '解除受保护的银行 PDF 的密码',
        body: '为客户已告知您密码的银行对账单移除密码，以便更方便地处理。',
      },
      {
        title: '固定已填写的表单',
        body: '把税务表格或已填写的证明，融入 PDF 的内容，使其在发送之前不能再被修改。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 不提供任何法律或税务意见，也不构成认证或许可。它不能取代您事务所的处理活动记录册，也不能取代您对客户所负的保密义务所必须进行的风险分析。VellumPDF 带来的东西更为朴实，也更容易验证：对于您 PDF 上的日常操作，它消除了由第三方进行数据处理这一环节，这份记录册也因此相应地减轻了负担。',
    },
    cabinet: {
      badge: '面向您的事务所',
      title: 'VellumPDF Cabinet，为大业务量而设计',
      body: 'Cabinet 许可证增加了一份本地处理的书面证明，可归入您的记录册，一个可安装在事务所内部网络上的版本，以及工具上您自己的视觉风格。而这些工具本身，对所有人依然免费且不受限制。',
      ctaTarifs: '查看资费',
      ctaAttestation: '生成处理说明',
    },
    mesh: {
      pre: '详细了解 VellumPDF：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者了解',
      otherLabel: '律师和公证人事务所',
    },
  },
  pl: {
    eyebrow: 'Biura powiernicze i rachunkowe',
    title: 'Duże wolumeny, liczby z imieniem i nazwiskiem.',
    intro:
      'Biuro powiernicze zajmuje się codziennie dziesiątkami faktur, odcinków wypłaty i wyciągów bankowych, wszystkie powiązane z konkretnym, zidentyfikowanym klientem. Przepuszczanie ich przez usługę online mnoży liczbę przetwarzań przez podmioty trzecie wymagających udokumentowania — jedno na dostawcę, czasem jedno na proces.',
    problem: {
      heading: 'Problem',
      p1: 'Skompresowanie rocznej dokumentacji, rozpoznanie tekstu ze skanu faktur czy odblokowanie wyciągu bankowego: to powtarzalne, wysokowolumenowe zadania w biurze powierniczym. Wykonywane w darmowym konwerterze online, każde z nich wysyła dokumenty klienta — często imienne, często finansowe — na serwery dostawcy, zwykle zlokalizowanego poza Szwajcarią.',
      p2: 'W pojedynczym przypadku formalność wydaje się nieistotna. Pomnożona przez liczbę klientów i liczbę operacji wykonywanych co miesiąc, stanowi ilość przetwarzań przez podmioty trzecie trudną do prześledzenia — a każde z nich co do zasady powinno znaleźć się w rejestrze czynności przetwarzania biura.',
    },
    change: {
      heading: 'Co zmienia VellumPDF',
      body: 'VellumPDF przetwarza każdą fakturę, każdy wyciąg i każdą partię dowodów bezpośrednio w przeglądarce, przy użyciu procesora Państwa stanowiska pracy. Przetwarzanie wsadowe i OCR działają tak, że żaden plik nigdy nie opuszcza stanowiska — czy przetwarzają Państwo jeden dokument, czy pięćdziesiąt, żaden nie opuszcza komputera.',
    },
    proof: {
      heading: 'Dowód w dziesięć sekund',
      intro:
        'Nie trzeba wierzyć nam wyłącznie na słowo. Każdy współpracownik, nawet bez wiedzy technicznej, może sam to zweryfikować.',
      step1Pre: 'Otwórz narzędzia deweloperskie swojej przeglądarki (klawisz',
      step1Post: ').',
      step2Pre: 'Kliknij kartę',
      step2Tab: 'Sieć',
      step2Post: '(albo „Network”).',
      step3: 'Przetwórz partię faktur albo wyciąg za pomocą VellumPDF.',
      step4Pre: 'Sprawdź',
      step4Post:
        ', że żadne żądanie nie wychodzi razem z plikami — lista pozostaje pusta przez cały czas przetwarzania.',
    },
    gestesEyebrow: 'Na co dzień',
    gestesTitle: 'Codzienne zadania',
    gestes: [
      {
        title: 'Przetworzyć pięćdziesiąt faktur naraz',
        body: 'Zastosuj tę samą operację — zmianę nazwy, kompresję, konwersję — do całej partii faktur lub dowodów, jednym gestem.',
      },
      {
        title: 'Rozpoznać tekst zeskanowanego dowodu',
        body: 'Uczyń czytelnym i użytecznym paragon lub zeskanowaną fakturę, bez wysyłania treści do zewnętrznej usługi analizy.',
      },
      {
        title: 'Skompresować obszerną dokumentację do archiwizacji',
        body: 'Zmniejsz wagę całego roku obrachunkowego przed zarchiwizowaniem go lub wysłaniem e-mailem.',
      },
      {
        title: 'Wyodrębnić przydatne strony wyciągu',
        body: 'Zachowaj tylko te strony wyciągu bankowego lub księgi głównej, które są naprawdę potrzebne do dokumentacji klienta.',
      },
      {
        title: 'Odblokować zabezpieczony plik bankowy',
        body: 'Usuń hasło wyciągu bankowego, którego kod przekazał Państwu klient, aby łatwiej go przetworzyć.',
      },
      {
        title: 'Utrwalić wypełniony formularz',
        body: 'Wtop formularz podatkowy lub wypełnioną deklarację w treść pliku PDF, aby nie dało się jej już zmienić przed wysłaniem.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF nie oferuje żadnego doradztwa prawnego ani podatkowego i nie stanowi ani certyfikacji, ani uprawnień. Nie zastępuje rejestru czynności przetwarzania Państwa biura ani analizy ryzyka, którą muszą Państwo przeprowadzić w zakresie własnych obowiązków dyskrecji wobec klientów. To, co daje VellumPDF, jest skromniejsze i bardziej weryfikowalne: eliminację przetwarzania danych przez podmiot trzeci w Państwa rutynowych operacjach na plikach PDF, co w tej samej mierze odciąża ten rejestr.',
    },
    cabinet: {
      badge: 'Dla Państwa biura',
      title: 'VellumPDF Cabinet, pomyślany dla dużych wolumenów',
      body: 'Licencja Cabinet dodaje pisemne oświadczenie o lokalnym przetwarzaniu do włączenia w Państwa rejestrze, wersję instalowalną w sieci wewnętrznej biura oraz Państwa własną identyfikację wizualną w narzędziu. Same narzędzia z kolei pozostają darmowe i bez limitu dla wszystkich.',
      ctaTarifs: 'Zobacz cennik',
      ctaAttestation: 'Wygeneruj kartę przetwarzania',
    },
    mesh: {
      pre: 'VellumPDF w szczegółach: zobacz naszą stronę',
      privacyLabel: 'prywatności',
      mid: ', albo poznaj przypadek',
      otherLabel: 'kancelarii adwokackich i notarialnych',
    },
  },
  tr: {
    eyebrow: 'Mali müşavirlik ve muhasebe büroları',
    title: 'Yüksek hacimler, ad soyadı belli rakamlar.',
    intro:
      'Bir mali müşavirlik bürosu her gün, tanımlanmış bir müvekkile bağlı onlarca fatura, maaş bordrosu ve banka ekstresiyle uğraşır. Bunları çevrimiçi bir hizmetten geçirmek, belgelenmesi gereken üçüncü taraf işlemelerini çoğaltır — tedarikçi başına bir tane, bazen işlem başına bir tane.',
    problem: {
      heading: 'Sorun',
      p1: 'Yıllık bir dosyayı sıkıştırmak, taranmış faturaların metnini tanımak veya bir banka ekstresinin kilidini açmak: bir mali müşavirlik bürosunda bunlar tekrarlayan ve yüksek hacimli görevlerdir. Ücretsiz bir çevrimiçi dönüştürücüde yapıldığında, her biri bir müvekkilin belgelerini — genellikle isimli, genellikle mali — çoğunlukla İsviçre dışında bulunan bir tedarikçinin sunucularına gönderir.',
      p2: 'Tek bir işlemde bu formalite önemsiz görünür. Müvekkil sayısıyla ve her ay yapılan işlem sayısıyla çarpıldığında, takip edilmesi zor bir üçüncü taraf işleme miktarı oluşturur — ve her biri ilke olarak büronun işleme kaydında yer almalıdır.',
    },
    change: {
      heading: 'VellumPDF’in değiştirdiği şey',
      body: 'VellumPDF her faturayı, her ekstreyi ve her belge grubunu doğrudan tarayıcıda, iş istasyonunuzun işlemcisiyle işler. Toplu işleme ve OCR, hiçbir dosya istasyondan çıkmadan çalışır — bir belgeyi veya elli belgeyi işleyin, hiçbiri bilgisayarınızdan çıkmaz.',
    },
    proof: {
      heading: 'On saniyede kanıt',
      intro:
        'Yalnızca sözümüze güvenmeniz gerekmiyor. Teknik bilgisi olmayan herhangi bir çalışan bile bunu kendisi doğrulayabilir.',
      step1Pre: 'Tarayıcınızın geliştirici araçlarını açın (tuş',
      step1Post: ').',
      step2Pre: 'Şu sekmeye tıklayın:',
      step2Tab: 'Ağ',
      step2Post: '(«Network»).',
      step3: 'VellumPDF ile bir fatura grubunu veya bir ekstreyi işleyin.',
      step4Pre: 'Kontrol edin:',
      step4Post:
        'dosyalarla birlikte hiçbir istek çıkmıyor — liste, işlem boyunca sessiz kalır.',
    },
    gestesEyebrow: 'Günlük işler',
    gestesTitle: 'Günlük görevler',
    gestes: [
      {
        title: 'Elli faturayı tek seferde işleyin',
        body: 'Aynı işlemi — yeniden adlandırma, sıkıştırma, dönüştürme — tek bir hareketle bütün bir fatura veya belge grubuna uygulayın.',
      },
      {
        title: 'Taranmış bir belgenin metnini tanıyın',
        body: 'Taranmış bir fişi veya faturayı, içeriği dışarıdaki bir analiz hizmetine göndermeden okunaklı ve kullanılabilir hale getirin.',
      },
      {
        title: 'Arşivlemek için hacimli bir dosyayı sıkıştırın',
        body: 'Arşivlemeden veya e-posta ile göndermeden önce tam bir muhasebe döneminin ağırlığını azaltın.',
      },
      {
        title: 'Bir ekstrenin yararlı sayfalarını çıkarın',
        body: 'Bir banka ekstresinin veya defterinin yalnızca müvekkil dosyası için gerçekten gerekli sayfalarını tutun.',
      },
      {
        title: 'Korumalı bir banka PDF’inin kilidini açın',
        body: 'Müvekkilin size bildirdiği kodla korunan bir banka ekstresinin parolasını, daha kolay işlemek için kaldırın.',
      },
      {
        title: 'Doldurulmuş bir formu sabitleyin',
        body: 'Bir vergi formunu veya doldurulmuş bir beyanı PDF içeriğine sabitleyin, göndermeden önce artık değiştirilemesin diye.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF hiçbir hukuki veya mali danışmanlık sunmaz ve ne bir sertifika ne de bir yetki belgesidir. Büronuzun işleme faaliyetleri kaydının veya müvekkillerinize karşı gizlilik yükümlülükleriniz üzerine yapmanız gereken risk analizinin yerini tutmaz. VellumPDF’in getirdiği şey daha mütevazı ve daha doğrulanabilir: PDF ile yapılan rutin işlemlerinizde bir üçüncü taraf veri işlemesinin ortadan kalkması, bu da kaydı aynı ölçüde hafifletir.',
    },
    cabinet: {
      badge: 'Büronuz için',
      title: 'Hacim için tasarlanmış VellumPDF Cabinet',
      body: 'Cabinet lisansı, kaydınıza ekleyeceğiniz yazılı bir yerel işleme beyanı, büronun iç ağına kurulabilen bir sürüm ve araçta kendi görsel kimliğinizi ekler. Araçlar ise herkes için ücretsiz ve sınırsız kalmaya devam eder.',
      ctaTarifs: 'Fiyatlara bakın',
      ctaAttestation: 'Bir işleme belgesi oluştur',
    },
    mesh: {
      pre: 'VellumPDF ayrıntılarıyla: şu sayfamıza bakın:',
      privacyLabel: 'gizlilik',
      mid: ', veya şu duruma göz atın:',
      otherLabel: 'avukatlık büroları ve noterlikler',
    },
  },
  id: {
    eyebrow: 'Fiduciary dan kantor akuntansi',
    title: 'Volume tinggi, angka dengan nama dan identitas jelas.',
    intro:
      'Sebuah fiduciary menangani puluhan faktur, slip gaji, dan rekening koran setiap hari, semuanya terkait dengan klien yang teridentifikasi. Memprosesnya lewat layanan daring melipatgandakan pemrosesan oleh pihak ketiga yang perlu didokumentasikan — satu per penyedia, terkadang satu per proses.',
    problem: {
      heading: 'Masalahnya',
      p1: 'Mengompresi berkas tahunan, mengenali teks dari hasil pindai faktur, atau membuka kunci rekening koran: ini adalah tugas berulang dan bervolume tinggi di sebuah fiduciary. Jika dilakukan lewat konverter daring gratis, masing-masing mengirim dokumen klien — sering kali berisi nama dan data finansial — ke server sebuah penyedia, biasanya berlokasi di luar Swiss.',
      p2: 'Untuk satu proses tersendiri, formalitas ini tampak sepele. Dikalikan dengan jumlah klien dan jumlah operasi yang dilakukan setiap bulan, ini mewakili sejumlah besar pemrosesan oleh pihak ketiga yang sulit dilacak — dan masing-masing seharusnya, pada prinsipnya, tercantum dalam registrasi pemrosesan kantor.',
    },
    change: {
      heading: 'Apa yang diubah VellumPDF',
      body: 'VellumPDF memproses setiap faktur, setiap rekening koran, dan setiap kumpulan bukti langsung di peramban, dengan prosesor tempat kerja Anda. Pemrosesan massal dan OCR berfungsi tanpa satu pun berkas pernah keluar dari tempat kerja — proses satu dokumen atau lima puluh, tidak ada yang keluar dari komputer Anda.',
    },
    proof: {
      heading: 'Buktinya dalam sepuluh detik',
      intro:
        'Anda tidak perlu hanya memercayai kata-kata kami. Kolega mana pun, bahkan tanpa pengetahuan teknis, dapat memeriksanya sendiri.',
      step1Pre: 'Buka alat pengembang peramban Anda (tombol',
      step1Post: ').',
      step2Pre: 'Klik tab',
      step2Tab: 'Network',
      step2Post: '(atau «Jaringan»).',
      step3: 'Proses kumpulan faktur atau rekening koran dengan VellumPDF.',
      step4Pre: 'Periksa',
      step4Post:
        'bahwa tidak ada permintaan yang keluar bersama berkasnya — daftar tetap kosong selama seluruh proses.',
    },
    gestesEyebrow: 'Dalam keseharian',
    gestesTitle: 'Tugas sehari-hari',
    gestes: [
      {
        title: 'Memproses lima puluh faktur sekaligus',
        body: 'Terapkan operasi yang sama — mengganti nama, kompresi, konversi — pada seluruh kumpulan faktur atau bukti, dalam satu tindakan.',
      },
      {
        title: 'Mengenali teks dari bukti hasil pindai',
        body: 'Buat kuitansi atau faktur hasil pindai menjadi terbaca dan dapat digunakan, tanpa mengirim isinya ke layanan analisis eksternal.',
      },
      {
        title: 'Mengompresi berkas besar untuk diarsipkan',
        body: 'Kurangi ukuran satu tahun buku lengkap sebelum diarsipkan atau dikirim lewat e-mail.',
      },
      {
        title: 'Mengekstrak halaman yang berguna dari rekening koran',
        body: 'Pertahankan hanya halaman rekening koran atau buku besar yang benar-benar diperlukan untuk berkas klien.',
      },
      {
        title: 'Membuka kunci PDF bank yang dilindungi',
        body: 'Hapus kata sandi rekening koran yang kodenya sudah diberitahukan klien kepada Anda, agar lebih mudah diproses.',
      },
      {
        title: 'Membekukan formulir yang telah diisi',
        body: 'Satukan formulir pajak atau deklarasi yang telah diisi ke dalam isi PDF, agar tidak dapat diubah lagi sebelum dikirim.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF tidak menawarkan nasihat hukum atau pajak apa pun dan bukan merupakan sertifikasi maupun izin. Alat ini tidak menggantikan registrasi kegiatan pemrosesan kantor Anda, maupun analisis risiko yang harus Anda lakukan tentang kewajiban kerahasiaan Anda sendiri terhadap klien. Yang dihadirkan VellumPDF lebih sederhana dan dapat diverifikasi: hilangnya pemrosesan data oleh pihak ketiga pada operasi rutin PDF Anda, yang dengan sendirinya meringankan registrasi tersebut.',
    },
    cabinet: {
      badge: 'Untuk kantor Anda',
      title: 'VellumPDF Cabinet, dirancang untuk volume tinggi',
      body: 'Lisensi Cabinet menambahkan pernyataan tertulis pemrosesan lokal untuk dimasukkan ke dalam registrasi Anda, versi yang dapat dipasang di jaringan internal kantor, dan identitas visual Anda sendiri pada alat. Alat-alatnya sendiri tetap gratis dan tanpa batas untuk semua orang.',
      ctaTarifs: 'Lihat harga',
      ctaAttestation: 'Buat lembar pemrosesan',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat halaman',
      privacyLabel: 'privasi kami',
      mid: ', atau temukan kasus',
      otherLabel: 'kantor pengacara dan notaris',
    },
  },
  nl: {
    eyebrow: 'Fiduciaire en boekhoudkantoren',
    title: 'Hoge volumes, cijfers met een naam erop.',
    intro:
      'Een fiduciair kantoor verwerkt dagelijks tientallen facturen, loonstroken en bankafschriften, elk gekoppeld aan een geïdentificeerde cliënt. Ze via een online dienst laten lopen, vermenigvuldigt het aantal te documenteren verwerkingen door derden — één per leverancier, soms één per dossier.',
    problem: {
      heading: 'Het probleem',
      p1: 'Een jaardossier comprimeren, de tekst van een gescande factuur herkennen of een bankafschrift ontgrendelen: dit zijn repetitieve taken met een hoog volume in een fiduciair kantoor. Uitgevoerd op een gratis online converter, stuurt elke handeling de documenten van een cliënt — vaak op naam, vaak financieel — naar de servers van een leverancier, meestal gevestigd buiten Zwitserland.',
      p2: 'Voor één enkel dossier lijkt de formaliteit onbeduidend. Vermenigvuldigd met het aantal cliënten en het aantal bewerkingen dat elke maand wordt uitgevoerd, vertegenwoordigt ze een hoeveelheid verwerkingen door derden die moeilijk bij te houden is — en elk daarvan zou in principe in het verwerkingsregister van het kantoor moeten staan.',
    },
    change: {
      heading: 'Wat VellumPDF verandert',
      body: 'VellumPDF verwerkt elke factuur, elk afschrift en elke reeks bonnen rechtstreeks in de browser, met de processor van uw werkplek. De batchverwerking en de OCR werken zonder dat ooit een bestand de werkplek verlaat — verwerk één document of vijftig, geen enkel verlaat uw computer.',
    },
    proof: {
      heading: 'Het bewijs in tien seconden',
      intro:
        'U hoeft niet enkel op ons woord te vertrouwen. Elke medewerker, zelfs zonder technische kennis, kan het zelf controleren.',
      step1Pre: 'Open de ontwikkelaarstools van uw browser (toets',
      step1Post: ').',
      step2Pre: 'Klik op het tabblad',
      step2Tab: 'Netwerk',
      step2Post: '(of «Network»).',
      step3: 'Verwerk een reeks facturen of een afschrift met VellumPDF.',
      step4Pre: 'Controleer',
      step4Post:
        'dat er geen enkel verzoek vertrekt met de bestanden — de lijst blijft stil tijdens de hele verwerking.',
    },
    gestesEyebrow: 'In de praktijk',
    gestesTitle: 'De dagelijkse taken',
    gestes: [
      {
        title: 'Vijftig facturen tegelijk verwerken',
        body: 'Pas dezelfde bewerking — hernoemen, comprimeren, converteren — toe op een hele reeks facturen of bonnen, in één handeling.',
      },
      {
        title: 'De tekst van een gescand bewijsstuk herkennen',
        body: 'Maak een gescande kwitantie of factuur leesbaar en bruikbaar, zonder de inhoud naar een externe analysedienst te sturen.',
      },
      {
        title: 'Een omvangrijk dossier comprimeren voor archivering',
        body: 'Verminder het gewicht van een volledig boekjaar vóór archivering of verzending per e-mail.',
      },
      {
        title: 'De nuttige pagina’s van een afschrift eruit halen',
        body: 'Behoud alleen de pagina’s van een bankafschrift of een grootboek die echt nodig zijn voor het cliëntendossier.',
      },
      {
        title: 'Een beveiligde bank-PDF ontgrendelen',
        body: 'Verwijder het wachtwoord van een bankafschrift waarvan de cliënt u de code heeft doorgegeven, om het gemakkelijker te verwerken.',
      },
      {
        title: 'Een ingevuld formulier vastzetten',
        body: 'Voeg een ingevuld belastingformulier of een aangifte samen met de inhoud van de PDF, zodat het niet meer kan worden gewijzigd vóór verzending.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF geeft geen enkel juridisch of fiscaal advies en vormt noch een certificering, noch een bevoegdheid. Het vervangt het verwerkingsregister van uw kantoor niet, noch de risicoanalyse die u zelf moet uitvoeren over uw eigen discretieverplichtingen tegenover uw cliënten. Wat VellumPDF wél biedt, is bescheidener en verifieerbaar: het wegvallen van een gegevensverwerking door een derde partij bij uw routinematige bewerkingen op PDF’s, wat dat register in dezelfde mate verlicht.',
    },
    cabinet: {
      badge: 'Voor uw kantoor',
      title: 'VellumPDF Cabinet, ontworpen voor volume',
      body: 'De Cabinet-licentie voegt een schriftelijke verklaring van lokale verwerking toe voor uw register, een installeerbare versie voor het interne netwerk van het kantoor en uw eigen visuele identiteit in de tool. De tools zelf blijven gratis en zonder limiet voor iedereen.',
      ctaTarifs: 'Bekijk de prijzen',
      ctaAttestation: 'Een verwerkingsfiche genereren',
    },
    mesh: {
      pre: 'VellumPDF in detail: bekijk onze pagina',
      privacyLabel: 'privacy',
      mid: ', of ontdek het geval van',
      otherLabel: 'advocatenkantoren en notariaten',
    },
  },
  vi: {
    eyebrow: 'Công ty ủy thác và văn phòng kế toán',
    title: 'Khối lượng lớn, những con số gắn liền với tên tuổi.',
    intro:
      'Một công ty ủy thác xử lý hàng chục hóa đơn, phiếu lương và sao kê ngân hàng mỗi ngày, tất cả đều gắn với một khách hàng cụ thể. Đưa chúng qua một dịch vụ trực tuyến làm tăng gấp bội số lượt xử lý bởi bên thứ ba cần phải ghi lại — một lượt cho mỗi nhà cung cấp, đôi khi một lượt cho mỗi hồ sơ.',
    problem: {
      heading: 'Vấn đề',
      p1: 'Nén một hồ sơ hằng năm, nhận diện văn bản từ một loạt hóa đơn được quét, hay mở khóa một bản sao kê ngân hàng: đó là những thao tác lặp lại với khối lượng lớn trong một công ty ủy thác. Nếu thực hiện trên một công cụ chuyển đổi trực tuyến miễn phí, mỗi lần như vậy sẽ gửi tài liệu của một khách hàng — thường mang tên riêng, thường liên quan đến tài chính — đến máy chủ của một nhà cung cấp, thường đặt ngoài Thụy Sĩ.',
      p2: 'Với một hồ sơ riêng lẻ, thủ tục này có vẻ không đáng kể. Nhưng nhân với số lượng khách hàng và số thao tác thực hiện mỗi tháng, nó trở thành một khối lượng xử lý bởi bên thứ ba khó theo dõi — và về nguyên tắc, mỗi lần như vậy đều phải xuất hiện trong sổ theo dõi xử lý dữ liệu của văn phòng.',
    },
    change: {
      heading: 'Điều VellumPDF thay đổi',
      body: 'VellumPDF xử lý mỗi hóa đơn, mỗi sao kê và mỗi lô chứng từ trực tiếp trong trình duyệt, bằng bộ xử lý của máy làm việc của bạn. Cả xử lý hàng loạt lẫn OCR đều hoạt động mà không bao giờ để một tệp rời khỏi máy — dù bạn xử lý một tài liệu hay năm mươi tài liệu, không tệp nào rời khỏi máy của bạn.',
    },
    proof: {
      heading: 'Bằng chứng trong mười giây',
      intro:
        'Bạn không cần chỉ tin vào lời chúng tôi nói. Bất kỳ đồng nghiệp nào, kể cả không có kỹ năng kỹ thuật, cũng có thể tự mình kiểm chứng.',
      step1Pre: 'Mở công cụ dành cho nhà phát triển của trình duyệt (phím',
      step1Post: ').',
      step2Pre: 'Nhấp vào tab',
      step2Tab: 'Mạng',
      step2Post: '(hay « Network »).',
      step3: 'Xử lý một lô hóa đơn hay một bản sao kê bằng VellumPDF.',
      step4Pre: 'Hãy quan sát',
      step4Post:
        'rằng không có yêu cầu nào rời đi cùng các tệp — danh sách vẫn im lặng suốt quá trình xử lý.',
    },
    gestesEyebrow: 'Trong công việc hằng ngày',
    gestesTitle: 'Những thao tác thường ngày',
    gestes: [
      {
        title: 'Xử lý năm mươi hóa đơn cùng lúc',
        body: 'Áp dụng cùng một thao tác — đổi tên, nén, chuyển đổi — cho cả một lô hóa đơn hay chứng từ, chỉ trong một thao tác duy nhất.',
      },
      {
        title: 'Nhận diện văn bản từ một chứng từ đã quét',
        body: 'Làm cho một biên lai hay hóa đơn đã quét trở nên đọc được và sử dụng được, mà không cần gửi nội dung của nó đến một dịch vụ phân tích bên ngoài.',
      },
      {
        title: 'Nén một hồ sơ dung lượng lớn để lưu trữ',
        body: 'Giảm dung lượng của cả một năm tài chính trước khi lưu trữ hay gửi qua email.',
      },
      {
        title: 'Trích xuất các trang cần thiết từ một bản sao kê',
        body: 'Chỉ giữ lại những trang thực sự cần thiết cho hồ sơ khách hàng, từ một bản sao kê ngân hàng hay sổ cái.',
      },
      {
        title: 'Mở khóa một tệp PDF ngân hàng được bảo vệ',
        body: 'Gỡ bỏ mật khẩu của một bản sao kê ngân hàng mà khách hàng đã cung cấp mã cho bạn, để xử lý dễ dàng hơn.',
      },
      {
        title: 'Cố định một biểu mẫu đã điền',
        body: 'Hợp nhất một tờ khai thuế hay một giấy chứng nhận đã điền vào nội dung của tệp PDF, để nó không thể chỉnh sửa được nữa trước khi gửi đi.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không đưa ra bất kỳ tư vấn pháp lý hay thuế vụ nào và không cấu thành chứng nhận hay giấy phép hành nghề. Nó không thay thế sổ theo dõi hoạt động xử lý dữ liệu của văn phòng bạn, cũng không thay thế việc phân tích rủi ro mà bạn phải tự thực hiện về nghĩa vụ giữ kín thông tin đối với khách hàng của mình. Điều VellumPDF mang lại khiêm tốn hơn nhưng cũng dễ kiểm chứng hơn: loại bỏ việc xử lý dữ liệu bởi bên thứ ba đối với các thao tác PDF thường nhật của bạn, qua đó giảm nhẹ sổ theo dõi này.',
    },
    cabinet: {
      badge: 'Dành cho văn phòng của bạn',
      title: 'VellumPDF Cabinet, được thiết kế cho khối lượng lớn',
      body: 'Giấy phép Cabinet bổ sung một giấy xác nhận bằng văn bản về việc xử lý cục bộ để đưa vào sổ theo dõi của bạn, một phiên bản có thể cài đặt trên mạng nội bộ của văn phòng, và bộ nhận diện thương hiệu riêng của bạn trên công cụ. Còn bản thân các công cụ vẫn miễn phí và không giới hạn cho tất cả mọi người.',
      ctaTarifs: 'Xem bảng giá',
      ctaAttestation: 'Tạo một tài liệu xử lý dữ liệu',
    },
    mesh: {
      pre: 'Tìm hiểu chi tiết về VellumPDF: xem trang',
      privacyLabel: 'quyền riêng tư',
      mid: ' của chúng tôi, hoặc khám phá trường hợp của',
      otherLabel: 'văn phòng luật sư và công chứng',
    },
  },
}
