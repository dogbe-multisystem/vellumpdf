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
import type { AvocatsContent } from './Avocats'
import type { Lang } from '../../lib/i18n'

export const content: Record<Lang, AvocatsContent> = {
  fr: {
    eyebrow: 'Études d’avocats et de notaires',
    title: 'Le secret professionnel ne s’externalise pas.',
    intro:
      'Un mémoire, un projet d’acte ou un bordereau de pièces contient ce qu’un client vous a confié en confiance. Le déposer sur une suite PDF en ligne, c’est le confier à un tiers de plus — un tiers qui n’a jamais fait partie du secret.',
    problem: {
      heading: 'Le problème',
      p1: 'Aujourd’hui, pour caviarder une pièce, fusionner un bordereau ou faire signer un acte, la plupart des études passent par un convertisseur en ligne gratuit. Le PDF quitte alors le poste de travail, transite par les serveurs d’un prestataire — souvent situés hors de Suisse — puis en revient traité. Personne ne regarde vraiment où il est passé entre-temps.',
      p2: 'Or ce trajet constitue un traitement de données par un tiers, au sens du droit de la protection des données. Il suppose en principe un contrat avec ce prestataire, une vérification de ses garanties, et une ligne de plus dans le registre de traitement de l’étude. Pour un simple caviardage de pièce, la formalité est largement disproportionnée au service rendu — et pourtant elle existe, prestataire après prestataire.',
    },
    change: {
      heading: 'Ce que change VellumPDF',
      body: 'Chaque outil de VellumPDF tourne entièrement dans le navigateur : le caviardage, la fusion, la signature ou la comparaison de deux contrats se font sur votre propre poste, avec le processeur de votre machine. Le PDF ne part nulle part — il n’y a donc aucun tiers à qualifier, ni contrat de sous-traitance à négocier pour ce geste-là.',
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
      step3: 'Caviardez une pièce ou signez un acte avec VellumPDF.',
      step4Pre: 'Constatez',
      step4Post:
        'qu’aucune requête ne part avec le fichier — la liste reste muette pendant tout le traitement.',
    },
    gestesEyebrow: 'Au quotidien',
    gestesTitle: 'Les gestes du quotidien',
    gestes: [
      {
        title: 'Caviarder une pièce avant transmission',
        body: 'Masquez définitivement un passage confidentiel d’une pièce avant de la communiquer à la partie adverse — le texte est détruit du fichier, pas seulement recouvert d’un bandeau noir.',
      },
      {
        title: 'Comparer deux versions d’un contrat',
        body: 'Repérez au mot près ce qui a changé entre le projet envoyé et la version retournée par l’autre partie, sans relire ligne à ligne.',
      },
      {
        title: 'Signer un acte',
        body: 'Dessinez votre signature et placez-la précisément sur la page, sans imprimer, signer à l’encre puis rescanner.',
      },
      {
        title: 'Fusionner un bordereau de pièces',
        body: 'Assemblez les pièces d’un dossier dans l’ordre du bordereau, en un seul document prêt à déposer.',
      },
      {
        title: 'Numéroter les pièces',
        body: 'Ajoutez une numérotation nette à un jeu de pièces, avec la position et le format que vous choisissez.',
      },
      {
        title: 'Protéger un envoi par mot de passe',
        body: 'Chiffrez en AES-256 un dossier avant de l’envoyer par e-mail à un confrère ou à un client.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF n’est pas un conseil juridique et ne délivre aucune certification ni aucun agrément. Il ne remplace pas votre registre des activités de traitement, ni l’analyse que votre étude doit mener sur ses propres obligations de secret professionnel. Ce que VellumPDF apporte, c’est plus modeste et plus vérifiable : la suppression d’un traitement de données par un tiers pour les opérations courantes sur vos PDF, ce qui simplifie d’autant votre registre.',
    },
    cabinet: {
      badge: 'Pour votre étude',
      title: 'VellumPDF Cabinet, pensé pour le secret professionnel',
      body: 'La licence Cabinet ajoute une attestation écrite de traitement local à verser à votre registre, une version installable sur le réseau interne de l’étude, et votre propre charte graphique sur l’outil. Les outils, eux, restent gratuits pour tout le monde.',
      ctaTarifs: 'Voir les tarifs',
      ctaAttestation: 'Générer une fiche de traitement',
    },
    mesh: {
      pre: 'VellumPDF en détail : consultez notre page',
      privacyLabel: 'confidentialité',
      mid: ', ou découvrez le cas des',
      otherLabel: 'fiduciaires et cabinets comptables',
    },
  },
  de: {
    eyebrow: 'Anwaltskanzleien und Notariate',
    title: 'Das Berufsgeheimnis lässt sich nicht auslagern.',
    intro:
      'Ein Rechtsschriftsatz, ein Vertragsentwurf oder ein Aktenverzeichnis enthält, was Ihnen ein Mandant im Vertrauen anvertraut hat. Es auf einer Online-PDF-Suite hochzuladen, heisst, es einem weiteren Dritten anzuvertrauen — einem Dritten, der nie Teil des Geheimnisses war.',
    problem: {
      heading: 'Das Problem',
      p1: 'Um heute ein Aktenstück zu schwärzen, ein Aktenverzeichnis zusammenzufügen oder eine Urkunde unterschreiben zu lassen, greifen die meisten Kanzleien auf einen kostenlosen Online-Konverter zurück. Das PDF verlässt dabei den Arbeitsplatz, durchläuft die Server eines Anbieters — oft ausserhalb der Schweiz — und kommt anschliessend bearbeitet zurück. Niemand prüft wirklich, wo es in der Zwischenzeit war.',
      p2: 'Dieser Weg stellt jedoch eine Datenbearbeitung durch einen Dritten im Sinne des Datenschutzrechts dar. Sie setzt grundsätzlich einen Vertrag mit diesem Anbieter voraus, eine Prüfung seiner Garantien und einen weiteren Eintrag im Verarbeitungsverzeichnis der Kanzlei. Für ein einfaches Schwärzen eines Aktenstücks steht dieser Aufwand in keinem Verhältnis zur erbrachten Leistung — und dennoch besteht er, Anbieter für Anbieter.',
    },
    change: {
      heading: 'Was VellumPDF ändert',
      body: 'Jedes Werkzeug von VellumPDF läuft vollständig im Browser: Das Schwärzen, das Zusammenfügen, das Unterschreiben oder der Vergleich zweier Verträge geschehen auf Ihrem eigenen Arbeitsplatz, mit dem Prozessor Ihres Geräts. Das PDF verlässt Ihr Gerät nie — somit gibt es für diesen Vorgang keinen zu qualifizierenden Dritten und keinen Auftragsverarbeitungsvertrag zu verhandeln.',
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
      step3: 'Schwärzen Sie ein Aktenstück oder unterschreiben Sie eine Urkunde mit VellumPDF.',
      step4Pre: 'Stellen Sie fest,',
      step4Post:
        'dass keine einzige Anfrage mit der Datei abgeht — die Liste bleibt während der gesamten Verarbeitung stumm.',
    },
    gestesEyebrow: 'Im Alltag',
    gestesTitle: 'Die Handgriffe des Alltags',
    gestes: [
      {
        title: 'Ein Aktenstück vor der Übermittlung schwärzen',
        body: 'Verdecken Sie eine vertrauliche Passage eines Aktenstücks endgültig, bevor Sie es der Gegenpartei übermitteln — der Text wird aus der Datei gelöscht, nicht nur mit einem schwarzen Balken überdeckt.',
      },
      {
        title: 'Zwei Vertragsversionen vergleichen',
        body: 'Erkennen Sie wortgenau, was sich zwischen dem gesendeten Entwurf und der von der Gegenseite zurückgeschickten Version geändert hat, ohne Zeile für Zeile nachzulesen.',
      },
      {
        title: 'Eine Urkunde unterschreiben',
        body: 'Zeichnen Sie Ihre Unterschrift und platzieren Sie sie präzise auf der Seite, ohne zu drucken, mit Tinte zu unterschreiben und erneut einzuscannen.',
      },
      {
        title: 'Ein Aktenverzeichnis zusammenfügen',
        body: 'Fügen Sie die Aktenstücke eines Dossiers in der Reihenfolge des Verzeichnisses zu einem einzigen, einreichfertigen Dokument zusammen.',
      },
      {
        title: 'Aktenstücke nummerieren',
        body: 'Fügen Sie einem Aktensatz eine saubere Nummerierung hinzu, mit Position und Format nach Ihrer Wahl.',
      },
      {
        title: 'Eine Sendung mit Passwort schützen',
        body: 'Verschlüsseln Sie ein Dossier mit AES-256, bevor Sie es per E-Mail an einen Kollegen oder einen Mandanten senden.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht leistet',
      body: 'VellumPDF ist keine Rechtsberatung und stellt weder eine Zertifizierung noch eine Zulassung aus. Es ersetzt weder Ihr Verarbeitungsverzeichnis noch die Analyse, welche Ihre Kanzlei zu ihren eigenen Berufsgeheimnispflichten selbst vornehmen muss. Was VellumPDF leistet, ist bescheidener und zugleich überprüfbar: der Wegfall einer Datenbearbeitung durch einen Dritten für die laufenden Vorgänge an Ihren PDF — was Ihr Verzeichnis entsprechend vereinfacht.',
    },
    cabinet: {
      badge: 'Für Ihre Kanzlei',
      title: 'VellumPDF Cabinet, konzipiert für das Berufsgeheimnis',
      body: 'Die Cabinet-Lizenz ergänzt eine schriftliche Bestätigung der lokalen Verarbeitung für Ihr Verzeichnis, eine im internen Netzwerk der Kanzlei installierbare Version sowie Ihr eigenes Erscheinungsbild auf dem Werkzeug. Die Werkzeuge selbst bleiben für alle kostenlos.',
      ctaTarifs: 'Preise ansehen',
      ctaAttestation: 'Bearbeitungsnachweis erstellen',
    },
    mesh: {
      pre: 'VellumPDF im Detail: lesen Sie unsere Seite',
      privacyLabel: 'Datenschutz',
      mid: ', oder entdecken Sie den Fall der',
      otherLabel: 'Treuhand- und Buchhaltungsbüros',
    },
  },
  it: {
    eyebrow: 'Studi legali e notarili',
    title: 'Il segreto professionale non si esternalizza.',
    intro:
      'Una memoria, una bozza di atto o un indice degli atti contiene ciò che un cliente Le ha confidato con fiducia. Caricarlo su una suite PDF online significa affidarlo a un terzo in più — un terzo che non ha mai fatto parte del segreto.',
    problem: {
      heading: 'Il problema',
      p1: 'Oggi, per oscurare un atto, unire un indice degli atti o far firmare un documento, la maggior parte degli studi ricorre a un convertitore online gratuito. Il PDF lascia così la postazione di lavoro, transita sui server di un fornitore — spesso situati fuori dalla Svizzera — e ritorna elaborato. Nessuno verifica davvero dove sia passato nel frattempo.',
      p2: 'Questo percorso costituisce però un trattamento di dati da parte di un terzo, ai sensi del diritto sulla protezione dei dati. Esso presuppone in linea di principio un contratto con tale fornitore, una verifica delle sue garanzie e una riga in più nel registro dei trattamenti dello studio. Per un semplice oscuramento di un atto, la formalità è ampiamente sproporzionata rispetto al servizio reso — eppure esiste, fornitore dopo fornitore.',
    },
    change: {
      heading: 'Che cosa cambia con VellumPDF',
      body: 'Ogni strumento di VellumPDF funziona interamente nel browser: l’oscuramento, l’unione, la firma o il confronto di due contratti avvengono sulla Sua postazione, con il processore del Suo dispositivo. Il PDF non parte da nessuna parte — non vi è quindi alcun terzo da qualificare, né alcun contratto di sub-trattamento da negoziare per questa operazione.',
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
      step3: 'Oscuri un atto o firmi un documento con VellumPDF.',
      step4Pre: 'Constati',
      step4Post:
        'che nessuna richiesta parte con il file — l’elenco resta muto per tutta la durata dell’elaborazione.',
    },
    gestesEyebrow: 'Ogni giorno',
    gestesTitle: 'I gesti di ogni giorno',
    gestes: [
      {
        title: 'Oscurare un atto prima della trasmissione',
        body: 'Nasconda definitivamente un passaggio confidenziale di un atto prima di comunicarlo alla controparte — il testo viene distrutto dal file, non semplicemente coperto da una fascia nera.',
      },
      {
        title: 'Confrontare due versioni di un contratto',
        body: 'Individui parola per parola ciò che è cambiato tra la bozza inviata e la versione restituita dall’altra parte, senza rileggere riga per riga.',
      },
      {
        title: 'Firmare un atto',
        body: 'Disegni la Sua firma e la posizioni con precisione sulla pagina, senza stampare, firmare a inchiostro e poi riscansionare.',
      },
      {
        title: 'Unire un indice degli atti',
        body: 'Assembli gli atti di un incarto nell’ordine dell’indice, in un unico documento pronto per il deposito.',
      },
      {
        title: 'Numerare gli atti',
        body: 'Aggiunga una numerazione chiara a una serie di atti, con la posizione e il formato che sceglie Lei.',
      },
      {
        title: 'Proteggere un invio con password',
        body: 'Cifri in AES-256 un incarto prima di inviarlo via e-mail a un collega o a un cliente.',
      },
    ],
    notDo: {
      heading: 'Che cosa VellumPDF non fa',
      body: 'VellumPDF non fornisce consulenza legale e non rilascia alcuna certificazione né alcuna abilitazione. Non sostituisce il Suo registro delle attività di trattamento, né l’analisi che il Suo studio deve condurre sui propri obblighi di segreto professionale. Ciò che VellumPDF offre è più modesto e più verificabile: l’eliminazione di un trattamento di dati da parte di un terzo per le operazioni correnti sui Suoi PDF, il che semplifica di conseguenza il Suo registro.',
    },
    cabinet: {
      badge: 'Per il Suo studio',
      title: 'VellumPDF Cabinet, pensato per il segreto professionale',
      body: 'La licenza Cabinet aggiunge un’attestazione scritta di trattamento locale da inserire nel Suo registro, una versione installabile sulla rete interna dello studio e la Sua immagine grafica personalizzata sullo strumento. Gli strumenti restano invece gratuiti per tutti.',
      ctaTarifs: 'Vedere i prezzi',
      ctaAttestation: 'Generare una scheda di trattamento',
    },
    mesh: {
      pre: 'VellumPDF nel dettaglio: consulti la nostra pagina',
      privacyLabel: 'privacy',
      mid: ', oppure scopra il caso delle',
      otherLabel: 'fiduciarie e studi contabili',
    },
  },
  en: {
    eyebrow: 'Law firms and notary practices',
    title: 'Professional secrecy can’t be outsourced.',
    intro:
      'A brief, a draft deed, or a bundle of exhibits contains what a client entrusted to you in confidence. Uploading it to an online PDF suite means handing it to one more third party — a third party that was never part of that confidence.',
    problem: {
      heading: 'The problem',
      p1: 'Today, to redact an exhibit, merge a bundle, or get a deed signed, most firms turn to a free online converter. The PDF then leaves the workstation, passes through a provider’s servers — often located outside Switzerland — and comes back processed. No one really checks where it went in the meantime.',
      p2: 'Yet that trip constitutes data processing by a third party, within the meaning of data protection law. It presupposes, in principle, a contract with that provider, a review of its safeguards, and one more line in the firm’s record of processing activities. For a simple redaction, the formality is wildly disproportionate to the service rendered — and yet it exists, provider after provider.',
    },
    change: {
      heading: 'What VellumPDF changes',
      body: 'Every VellumPDF tool runs entirely in the browser: redacting, merging, signing, or comparing two contracts all happen on your own machine, using your machine’s processor. The PDF never goes anywhere — so there’s no third party to qualify, and no data-processing agreement to negotiate for that task.',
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
      step3: 'Redact an exhibit or sign a deed with VellumPDF.',
      step4Pre: 'Notice',
      step4Post:
        'that not a single request goes out with the file — the list stays silent throughout the process.',
    },
    gestesEyebrow: 'Day to day',
    gestesTitle: 'Everyday tasks',
    gestes: [
      {
        title: 'Redact an exhibit before disclosure',
        body: 'Permanently hide a confidential passage in an exhibit before sending it to opposing counsel — the text is destroyed from the file, not just covered with a black bar.',
      },
      {
        title: 'Compare two versions of a contract',
        body: 'Spot exactly what changed, word for word, between the draft you sent and the version the other party returned, without reading line by line.',
      },
      {
        title: 'Sign a deed',
        body: 'Draw your signature and place it precisely on the page — no printing, signing in ink, and rescanning.',
      },
      {
        title: 'Merge a bundle of exhibits',
        body: 'Assemble a case file’s exhibits in bundle order, into a single document ready to file.',
      },
      {
        title: 'Number the exhibits',
        body: 'Add clean numbering to a set of exhibits, with the position and format you choose.',
      },
      {
        title: 'Password-protect a document before sending',
        body: 'Encrypt a file in AES-256 before emailing it to a colleague or a client.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF doesn’t do',
      body: 'VellumPDF is not legal advice and issues no certification or accreditation. It doesn’t replace your record of processing activities, nor the analysis your firm must carry out on its own professional secrecy obligations. What VellumPDF offers is more modest and more verifiable: the elimination of third-party data processing for routine operations on your PDFs, which simplifies your record accordingly.',
    },
    cabinet: {
      badge: 'For your firm',
      title: 'VellumPDF Cabinet, built for professional secrecy',
      body: 'The Cabinet license, billed annually per firm, adds a written attestation of local processing for your record, an installable version for the firm’s internal network, and your own branding on the tool. The tools themselves stay free for everyone.',
      ctaTarifs: 'See pricing',
      ctaAttestation: 'Generate a processing record',
    },
    mesh: {
      pre: 'VellumPDF in detail: see our',
      privacyLabel: 'privacy page',
      mid: ', or explore the case of',
      otherLabel: 'accounting firms and trustees',
    },
  },
  es: {
    eyebrow: 'Despachos de abogados y notarías',
    title: 'El secreto profesional no se externaliza.',
    intro:
      'Un escrito, un proyecto de acta o un índice de documentos contiene lo que un cliente le ha confiado con confianza. Subirlo a una suite de PDF en línea es confiarlo a un tercero más — un tercero que nunca formó parte de ese secreto.',
    problem: {
      heading: 'El problema',
      p1: 'Hoy, para censurar un documento, unir un índice de documentos o hacer firmar un acta, la mayoría de los despachos recurren a un convertidor en línea gratuito. El PDF sale entonces del puesto de trabajo, transita por los servidores de un proveedor — a menudo situados fuera de Suiza — y vuelve procesado. Nadie comprueba realmente por dónde ha pasado mientras tanto.',
      p2: 'Sin embargo, ese trayecto constituye un tratamiento de datos por parte de un tercero, en el sentido del derecho de protección de datos. Supone en principio un contrato con ese proveedor, una verificación de sus garantías, y una línea más en el registro de tratamientos del despacho. Para una simple censura de un documento, la formalidad resulta ampliamente desproporcionada respecto al servicio prestado — y sin embargo existe, proveedor tras proveedor.',
    },
    change: {
      heading: 'Lo que cambia VellumPDF',
      body: 'Cada herramienta de VellumPDF funciona íntegramente en el navegador: la censura, la unión, la firma o la comparación de dos contratos se realizan en su propio equipo, con el procesador de su máquina. El PDF no sale a ningún sitio — por lo que no hay ningún tercero que calificar, ni contrato de subtratamiento que negociar para esta operación.',
    },
    proof: {
      heading: 'La prueba en diez segundos',
      intro:
        'No hace falta creernos bajo palabra. Un colaborador, aunque no tenga conocimientos técnicos, puede comprobarlo por sí mismo.',
      step1Pre: 'Abra las herramientas de desarrollo de su navegador (tecla',
      step1Post: ').',
      step2Pre: 'Haga clic en la pestaña',
      step2Tab: 'Red',
      step2Post: '(o «Network»).',
      step3: 'Censure un documento o firme un acta con VellumPDF.',
      step4Pre: 'Compruebe',
      step4Post:
        'que no sale ninguna solicitud con el archivo — la lista permanece muda durante todo el procesamiento.',
    },
    gestesEyebrow: 'En el día a día',
    gestesTitle: 'Los gestos del día a día',
    gestes: [
      {
        title: 'Censurar un documento antes de transmitirlo',
        body: 'Oculte de forma definitiva un pasaje confidencial de un documento antes de comunicarlo a la parte contraria — el texto se destruye del archivo, no solo se cubre con una franja negra.',
      },
      {
        title: 'Comparar dos versiones de un contrato',
        body: 'Localice, palabra por palabra, lo que ha cambiado entre el proyecto enviado y la versión devuelta por la otra parte, sin releer línea por línea.',
      },
      {
        title: 'Firmar un acta',
        body: 'Dibuje su firma y colóquela con precisión en la página, sin imprimir, firmar con tinta y volver a escanear.',
      },
      {
        title: 'Unir un índice de documentos',
        body: 'Ensamble los documentos de un expediente en el orden del índice, en un único documento listo para presentar.',
      },
      {
        title: 'Numerar los documentos',
        body: 'Añada una numeración clara a un conjunto de documentos, con la posición y el formato que usted elija.',
      },
      {
        title: 'Proteger un envío con contraseña',
        body: 'Cifre en AES-256 un expediente antes de enviarlo por correo electrónico a un colega o a un cliente.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no es asesoramiento jurídico y no expide ninguna certificación ni habilitación. No sustituye su registro de actividades de tratamiento, ni el análisis que su despacho debe llevar a cabo sobre sus propias obligaciones de secreto profesional. Lo que aporta VellumPDF es más modesto y más verificable: la eliminación de un tratamiento de datos por parte de un tercero para las operaciones habituales sobre sus PDF, lo que simplifica en igual medida su registro.',
    },
    cabinet: {
      badge: 'Para su despacho',
      title: 'VellumPDF Cabinet, pensado para el secreto profesional',
      body: 'La licencia Cabinet añade una certificación escrita de procesamiento local para incorporar a su registro, una versión instalable en la red interna del despacho, y su propia identidad gráfica en la herramienta. Las herramientas, por su parte, siguen siendo gratuitas para todos.',
      ctaTarifs: 'Ver los precios',
      ctaAttestation: 'Generar una ficha de tratamiento',
    },
    mesh: {
      pre: 'VellumPDF en detalle: consulte nuestra página de',
      privacyLabel: 'privacidad',
      mid: ', o descubra el caso de las',
      otherLabel: 'asesorías y despachos contables',
    },
  },
  pt: {
    eyebrow: 'Escritórios de advocacia e cartórios',
    title: 'O sigilo profissional não se terceiriza.',
    intro:
      'Uma petição, uma minuta de escritura ou um índice de documentos contém o que um cliente lhe confiou em confiança. Enviá-lo a uma suíte de PDF on-line é confiá-lo a mais um terceiro — um terceiro que nunca fez parte desse sigilo.',
    problem: {
      heading: 'O problema',
      p1: 'Hoje, para ocultar um documento, juntar um índice de documentos ou assinar uma escritura, a maioria dos escritórios recorre a um conversor on-line gratuito. O PDF sai então do posto de trabalho, passa pelos servidores de um fornecedor — muitas vezes situados fora da Suíça — e volta processado. Ninguém verifica de fato por onde ele passou nesse meio-tempo.',
      p2: 'No entanto, esse trajeto constitui um tratamento de dados por um terceiro, no sentido do direito de proteção de dados. Ele supõe, em princípio, um contrato com esse fornecedor, uma verificação das garantias dele e mais uma linha no registro de tratamentos do escritório. Para uma simples ocultação de um documento, a formalidade é amplamente desproporcional ao serviço prestado — e mesmo assim existe, fornecedor após fornecedor.',
    },
    change: {
      heading: 'O que o VellumPDF muda',
      body: 'Cada ferramenta do VellumPDF funciona inteiramente no navegador: a ocultação, a junção, a assinatura ou a comparação de dois contratos acontecem no seu próprio computador, com o processador da sua máquina. O PDF não vai a lugar nenhum — portanto não há nenhum terceiro a qualificar, nem contrato de suboperação a negociar para essa operação.',
    },
    proof: {
      heading: 'A prova em dez segundos',
      intro:
        'Não é preciso acreditar na nossa palavra. Um colaborador, mesmo sem conhecimentos técnicos, pode verificar por conta própria.',
      step1Pre: 'Abra as ferramentas de desenvolvedor do seu navegador (tecla',
      step1Post: ').',
      step2Pre: 'Clique na aba',
      step2Tab: 'Rede',
      step2Post: '(ou «Network»).',
      step3: 'Oculte um documento ou assine uma escritura com o VellumPDF.',
      step4Pre: 'Verifique',
      step4Post:
        'que nenhuma requisição sai com o arquivo — a lista permanece muda durante todo o processamento.',
    },
    gestesEyebrow: 'No dia a dia',
    gestesTitle: 'Os gestos do dia a dia',
    gestes: [
      {
        title: 'Ocultar um documento antes de transmiti-lo',
        body: 'Esconda de forma definitiva um trecho confidencial de um documento antes de comunicá-lo à parte contrária — o texto é destruído no arquivo, não apenas coberto por uma faixa preta.',
      },
      {
        title: 'Comparar duas versões de um contrato',
        body: 'Localize, palavra por palavra, o que mudou entre a minuta enviada e a versão devolvida pela outra parte, sem reler linha por linha.',
      },
      {
        title: 'Assinar uma escritura',
        body: 'Desenhe a sua assinatura e posicione-a com precisão na página, sem imprimir, assinar à caneta e digitalizar de novo.',
      },
      {
        title: 'Juntar um índice de documentos',
        body: 'Monte os documentos de um processo na ordem do índice, em um único documento pronto para protocolar.',
      },
      {
        title: 'Numerar os documentos',
        body: 'Acrescente uma numeração clara a um conjunto de documentos, com a posição e o formato que você escolher.',
      },
      {
        title: 'Proteger um envio com senha',
        body: 'Criptografe em AES-256 um processo antes de enviá-lo por e-mail a um colega ou a um cliente.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não é aconselhamento jurídico e não emite nenhuma certificação nem habilitação. Ele não substitui o seu registro de atividades de tratamento, nem a análise que o seu escritório deve conduzir sobre as próprias obrigações de sigilo profissional. O que o VellumPDF traz é mais modesto e mais verificável: a eliminação de um tratamento de dados por um terceiro nas operações rotineiras sobre os seus PDF, o que simplifica o seu registro na mesma medida.',
    },
    cabinet: {
      badge: 'Para o seu escritório',
      title: 'VellumPDF Cabinet, pensado para o sigilo profissional',
      body: 'A licença Cabinet acrescenta uma declaração escrita de processamento local para incluir no seu registro, uma versão instalável na rede interna do escritório e a sua própria identidade visual na ferramenta. As ferramentas, por sua vez, continuam gratuitas para todos.',
      ctaTarifs: 'Ver os preços',
      ctaAttestation: 'Gerar uma ficha de tratamento',
    },
    mesh: {
      pre: 'O VellumPDF em detalhe: consulte a nossa página de',
      privacyLabel: 'privacidade',
      mid: ', ou descubra o caso dos',
      otherLabel: 'escritórios de contabilidade e fiduciárias',
    },
  },
  hi: {
    eyebrow: 'वकीलों और नोटरी की फ़र्में',
    title: 'पेशेवर गोपनीयता को बाहर नहीं भेजा जाता।',
    intro:
      'कोई शोध-पत्र, किसी विलेख का मसौदा या कागज़ात की सूची वह सब रखती है जो किसी मुवक्किल ने आप पर भरोसा करके आपको सौंपा। उसे किसी ऑनलाइन PDF सूट पर डालना उसे एक और तीसरे पक्ष को सौंपना है — ऐसा तीसरा पक्ष जो उस गोपनीयता का हिस्सा कभी नहीं रहा।',
    problem: {
      heading: 'समस्या',
      p1: 'आज, किसी कागज़ को रिडैक्ट करने, कागज़ात की सूची मर्ज करने या किसी विलेख पर हस्ताक्षर कराने के लिए, ज़्यादातर फ़र्में एक मुफ़्त ऑनलाइन कन्वर्टर का सहारा लेती हैं। PDF तब कार्य-केंद्र से निकलती है, किसी सेवा-प्रदाता के सर्वरों से होकर गुज़रती है — जो अक्सर स्विट्ज़रलैंड के बाहर होते हैं — और प्रोसेस होकर लौटती है। बीच में वह कहाँ-कहाँ गई, इसे सचमुच कोई नहीं देखता।',
      p2: 'जबकि यह रास्ता डेटा संरक्षण क़ानून के अर्थ में किसी तीसरे पक्ष द्वारा डेटा की प्रोसेसिंग है। सिद्धांत रूप में इसके लिए उस सेवा-प्रदाता के साथ अनुबंध, उसकी गारंटियों की जाँच और फ़र्म के प्रोसेसिंग रजिस्टर में एक और पंक्ति चाहिए। किसी कागज़ को सिर्फ़ रिडैक्ट करने के लिए यह औपचारिकता मिली सेवा के अनुपात में कहीं ज़्यादा है — फिर भी वह सेवा-प्रदाता दर सेवा-प्रदाता मौजूद रहती है।',
    },
    change: {
      heading: 'VellumPDF क्या बदलता है',
      body: 'VellumPDF का हर टूल पूरी तरह ब्राउज़र में चलता है: रिडैक्शन, मर्ज, हस्ताक्षर या दो अनुबंधों की तुलना आपके अपने कंप्यूटर पर, आपकी मशीन के प्रोसेसर से होती है। PDF कहीं नहीं जाती — इसलिए इस काम के लिए न किसी तीसरे पक्ष को परिभाषित करना है, न कोई उप-ठेके का अनुबंध तय करना है।',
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
      step3: 'VellumPDF से कोई कागज़ रिडैक्ट करें या किसी विलेख पर हस्ताक्षर करें।',
      step4Pre: 'ध्यान दें',
      step4Post:
        'कि फ़ाइल के साथ कोई अनुरोध नहीं जाता — पूरी प्रोसेसिंग के दौरान सूची खाली रहती है।',
    },
    gestesEyebrow: 'रोज़मर्रा में',
    gestesTitle: 'रोज़मर्रा के काम',
    gestes: [
      {
        title: 'भेजने से पहले कागज़ को रिडैक्ट करना',
        body: 'विपक्षी पक्ष को सौंपने से पहले किसी कागज़ के गोपनीय अंश को हमेशा के लिए छिपाएँ — टेक्स्ट फ़ाइल से नष्ट होता है, सिर्फ़ काली पट्टी से नहीं ढका जाता।',
      },
      {
        title: 'किसी अनुबंध के दो संस्करणों की तुलना',
        body: 'भेजे गए मसौदे और दूसरे पक्ष से लौटे संस्करण के बीच जो बदला है, उसे शब्द-दर-शब्द पकड़ें, पंक्ति-दर-पंक्ति दोबारा पढ़े बिना।',
      },
      {
        title: 'विलेख पर हस्ताक्षर करना',
        body: 'अपना हस्ताक्षर बनाएँ और उसे पृष्ठ पर ठीक जगह लगाएँ, बिना प्रिंट किए, स्याही से हस्ताक्षर किए और दोबारा स्कैन किए।',
      },
      {
        title: 'कागज़ात की सूची मर्ज करना',
        body: 'किसी फ़ाइल के कागज़ात को सूची के क्रम में एक ही दस्तावेज़ में जोड़ें, जमा करने के लिए तैयार।',
      },
      {
        title: 'कागज़ों पर नंबर डालना',
        body: 'कागज़ों के किसी सेट में साफ़ नंबरिंग जोड़ें, उस स्थिति और फ़ॉर्मेट में जो आप चुनें।',
      },
      {
        title: 'भेजी जाने वाली चीज़ को पासवर्ड से सुरक्षित करना',
        body: 'किसी सहकर्मी या मुवक्किल को ईमेल से भेजने से पहले फ़ाइल को AES-256 में एन्क्रिप्ट करें।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF क़ानूनी सलाह नहीं है और कोई प्रमाणन या मान्यता नहीं देता। वह आपके प्रोसेसिंग गतिविधियों के रजिस्टर की जगह नहीं लेता, न उस विश्लेषण की जो आपकी फ़र्म को पेशेवर गोपनीयता के अपने दायित्वों पर करना होता है। VellumPDF जो देता है वह ज़्यादा विनम्र और ज़्यादा जाँचने योग्य है: आपकी PDF पर रोज़मर्रा की क्रियाओं के लिए तीसरे पक्ष द्वारा डेटा की प्रोसेसिंग का न रहना, जिससे उतना ही आपका रजिस्टर सरल हो जाता है।',
    },
    cabinet: {
      badge: 'आपकी फ़र्म के लिए',
      title: 'VellumPDF Cabinet, पेशेवर गोपनीयता को ध्यान में रखकर बना',
      body: 'Cabinet लाइसेंस में आपके रजिस्टर में जोड़ने के लिए स्थानीय प्रोसेसिंग का लिखित सत्यापन पत्र, फ़र्म के आंतरिक नेटवर्क पर इंस्टॉल होने वाला संस्करण, और टूल पर आपकी अपनी ग्राफ़िक पहचान जुड़ती है। टूल खुद सबके लिए मुफ़्त रहते हैं।',
      ctaTarifs: 'कीमतें देखें',
      ctaAttestation: 'प्रोसेसिंग पत्र बनाएँ',
    },
    mesh: {
      pre: 'VellumPDF विस्तार से: देखें हमारा पृष्ठ',
      privacyLabel: 'गोपनीयता',
      mid: ', या जानें',
      otherLabel: 'फ़िडुशियरी और लेखा फ़र्मों का मामला',
    },
  },
  ar: {
    eyebrow: 'مكاتب المحاماة وكتّاب العدل',
    title: 'السر المهني لا يُسنَد إلى جهة خارجية.',
    intro:
      'تحتوي المذكرة أو مشروع العقد أو جدول المستندات على ما أودعه عميل لديك بثقة. ووضعها على حزمة PDF عبر الإنترنت يعني ائتمان طرف ثالث إضافي عليها — طرف لم يكن يومًا جزءًا من السر.',
    problem: {
      heading: 'المشكلة',
      p1: 'اليوم، لتسويد مستند أو دمج جدول مستندات أو توقيع عقد، يلجأ أغلب المكاتب إلى محوّل مجاني عبر الإنترنت. فيغادر ملف PDF محطة العمل، ويمر عبر خوادم مزوّد خدمة — غالبًا خارج سويسرا — ثم يعود معالَجًا. ولا ينظر أحد فعلًا أين مرّ في هذه الأثناء.',
      p2: 'غير أن هذه الرحلة تُعدّ معالجة بيانات من قبل طرف ثالث بمفهوم قانون حماية البيانات. وهي تفترض مبدئيًا عقدًا مع هذا المزوّد، وتحققًا من ضماناته، وسطرًا إضافيًا في سجل معالجات المكتب. وفي مجرد تسويد مستند، يبدو هذا الإجراء الشكلي غير متناسب إطلاقًا مع الخدمة المقدَّمة — ومع ذلك فهو قائم، مزوّدًا بعد مزوّد.',
    },
    change: {
      heading: 'ما الذي يغيّره VellumPDF',
      body: 'تعمل كل أداة في VellumPDF بالكامل داخل المتصفح: فالتسويد والدمج والتوقيع ومقارنة عقدين تتم على محطتك الخاصة، بمعالج جهازك. ولا يذهب ملف PDF إلى أي مكان — فلا يوجد إذن أي طرف ثالث ينبغي توصيفه، ولا عقد معالجة من الباطن للتفاوض عليه لهذه العملية.',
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
      step3: 'سوِّد مستندًا أو وقّع عقدًا بواسطة VellumPDF.',
      step4Pre: 'لاحظ',
      step4Post:
        'أنه لا يخرج أي طلب يحمل الملف — تبقى القائمة صامتة طوال المعالجة.',
    },
    gestesEyebrow: 'في الحياة اليومية',
    gestesTitle: 'عمليات الحياة اليومية',
    gestes: [
      {
        title: 'تسويد مستند قبل إرساله',
        body: 'أخفِ نهائيًا مقطعًا سريًا من مستند قبل إبلاغه للطرف الخصم — فيُتلَف النص من الملف، ولا يُغطّى فحسب بشريط أسود.',
      },
      {
        title: 'مقارنة نسختين من عقد',
        body: 'اكتشف، كلمة بكلمة، ما تغيّر بين المشروع المُرسَل والنسخة المُعادة من الطرف الآخر، دون إعادة قراءة سطرًا سطرًا.',
      },
      {
        title: 'توقيع عقد',
        body: 'ارسم توقيعك وضعه بدقة على الصفحة، دون أن تطبع ثم توقّع بالحبر ثم تعيد المسح.',
      },
      {
        title: 'دمج جدول مستندات',
        body: 'اجمع مستندات ملف في مجلد واحد بترتيب الجدول، في مستند واحد جاهز للإيداع.',
      },
      {
        title: 'ترقيم المستندات',
        body: 'أضف ترقيمًا أنيقًا إلى مجموعة مستندات، بالموضع والصيغة اللذين تختارهما.',
      },
      {
        title: 'حماية إرسال بكلمة مرور',
        body: 'شفّر بمعيار AES-256 ملفًا قبل إرساله بالبريد الإلكتروني إلى زميل أو عميل.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'VellumPDF ليس مشورة قانونية ولا يمنح أي شهادة أو اعتماد. ولا يحل محل سجل أنشطة المعالجة لديك، ولا محل التحليل الذي يجب على مكتبك إجراؤه بشأن التزاماته بالسر المهني. ما يقدّمه VellumPDF أكثر تواضعًا وأكثر قابلية للتحقق: إزالة معالجة البيانات من قبل طرف ثالث في العمليات الجارية على ملفات PDF الخاصة بك، مما يبسّط سجلك بالقدر نفسه.',
    },
    cabinet: {
      badge: 'لمكتبك',
      title: 'VellumPDF Cabinet، المصمَّم للسر المهني',
      body: 'يضيف ترخيص Cabinet شهادة مكتوبة بالمعالجة المحلية تُضم إلى سجلك، ونسخة قابلة للتثبيت على الشبكة الداخلية للمكتب، وهويتك البصرية الخاصة على الأداة. أما الأدوات فتبقى مجانية للجميع.',
      ctaTarifs: 'عرض الأسعار',
      ctaAttestation: 'إنشاء ورقة معالجة',
    },
    mesh: {
      pre: 'VellumPDF بالتفصيل: راجع صفحة',
      privacyLabel: 'الخصوصية',
      mid: '، أو اكتشف حالة',
      otherLabel: 'الشركات المالية ومكاتب المحاسبة',
    },
  },
  th: {
    eyebrow: 'สำนักงานทนายความและโนตารี',
    title: 'ความลับทางวิชาชีพไม่ควรจ้างคนนอกดูแล',
    intro:
      'คำฟ้อง ร่างนิติกรรม หรือบัญชีเอกสารหลักฐาน ล้วนมีสิ่งที่ลูกความฝากไว้ด้วยความไว้วางใจ การนำไปวางบนชุดเครื่องมือ PDF ออนไลน์ก็คือการฝากให้บุคคลที่สามเพิ่มอีกราย ซึ่งไม่เคยเป็นส่วนหนึ่งของความลับนั้น',
    problem: {
      heading: 'ปัญหา',
      p1: 'ปัจจุบัน หากต้องการปกปิดข้อมูลในเอกสารหลักฐาน รวมบัญชีเอกสาร หรือให้ลงนามในนิติกรรม สำนักงานส่วนใหญ่ใช้ตัวแปลงออนไลน์ฟรี PDF จึงออกจากเครื่องทำงาน ผ่านเซิร์ฟเวอร์ของผู้ให้บริการ ซึ่งมักตั้งอยู่นอกสวิตเซอร์แลนด์ แล้วกลับมาในสภาพที่ประมวลผลแล้ว ไม่มีใครดูจริง ๆ ว่าระหว่างนั้นไฟล์ไปที่ไหน',
      p2: 'แต่เส้นทางนี้ถือเป็นการประมวลผลข้อมูลโดยบุคคลที่สามตามความหมายของกฎหมายคุ้มครองข้อมูล โดยหลักการแล้วต้องมีสัญญากับผู้ให้บริการรายนั้น การตรวจสอบหลักประกันของผู้ให้บริการ และอีกหนึ่งบรรทัดในทะเบียนการประมวลผลของสำนักงาน สำหรับการปกปิดข้อมูลในเอกสารหลักฐานเพียงชิ้นเดียว ขั้นตอนนี้ไม่สมดุลกับบริการที่ได้รับอย่างมาก แต่ก็ยังมีอยู่ ผู้ให้บริการแล้วผู้ให้บริการเล่า',
    },
    change: {
      heading: 'สิ่งที่ VellumPDF เปลี่ยน',
      body: 'ทุกเครื่องมือของ VellumPDF ทำงานทั้งหมดในเบราว์เซอร์ การปกปิดข้อมูล การรวม การลงนาม หรือการเปรียบเทียบสัญญาสองฉบับ เกิดขึ้นบนเครื่องทำงานของคุณเอง ด้วยโปรเซสเซอร์ของเครื่องคุณ PDF ไม่ไปที่ไหนเลย จึงไม่มีบุคคลที่สามให้ต้องระบุสถานะ และไม่มีสัญญาจ้างช่วงให้ต้องเจรจาสำหรับงานนั้น',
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
      step3: 'ปกปิดข้อมูลในเอกสารหลักฐานหรือลงนามในนิติกรรมด้วย VellumPDF',
      step4Pre: 'สังเกตว่า',
      step4Post:
        'ไม่มีคำขอใดออกไปพร้อมกับไฟล์ รายการยังคงว่างเปล่าตลอดการประมวลผล',
    },
    gestesEyebrow: 'ในชีวิตประจำวัน',
    gestesTitle: 'งานที่ทำทุกวัน',
    gestes: [
      {
        title: 'ปกปิดข้อมูลในเอกสารหลักฐานก่อนส่ง',
        body: 'ปกปิดข้อความลับในเอกสารหลักฐานอย่างถาวรก่อนส่งให้ฝ่ายตรงข้าม ข้อความถูกทำลายออกจากไฟล์ ไม่ใช่เพียงถูกปิดทับด้วยแถบสีดำ',
      },
      {
        title: 'เปรียบเทียบสัญญาสองเวอร์ชัน',
        body: 'ดูละเอียดถึงระดับคำว่าอะไรเปลี่ยนไประหว่างร่างที่ส่งไปกับฉบับที่อีกฝ่ายส่งกลับ โดยไม่ต้องอ่านทีละบรรทัด',
      },
      {
        title: 'ลงนามในนิติกรรม',
        body: 'วาดลายเซ็นของคุณและวางตำแหน่งบนหน้าอย่างแม่นยำ โดยไม่ต้องพิมพ์ เซ็นด้วยหมึก แล้วสแกนใหม่',
      },
      {
        title: 'รวมบัญชีเอกสารหลักฐาน',
        body: 'ประกอบเอกสารของแฟ้มตามลำดับของบัญชีเอกสาร เป็นเอกสารเดียวพร้อมยื่น',
      },
      {
        title: 'ใส่เลขเอกสารหลักฐาน',
        body: 'เพิ่มเลขที่เรียบร้อยให้ชุดเอกสารหลักฐาน ตามตำแหน่งและรูปแบบที่คุณเลือก',
      },
      {
        title: 'ป้องกันการส่งด้วยรหัสผ่าน',
        body: 'เข้ารหัสแฟ้มด้วย AES-256 ก่อนส่งอีเมลให้เพื่อนร่วมวิชาชีพหรือลูกความ',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่ใช่คำปรึกษาทางกฎหมาย และไม่ออกการรับรองหรือการอนุมัติใด ๆ ไม่ได้มาแทนทะเบียนบันทึกกิจกรรมการประมวลผลของคุณ หรือการวิเคราะห์ที่สำนักงานของคุณต้องทำเกี่ยวกับภาระผูกพันด้านความลับทางวิชาชีพของตนเอง สิ่งที่ VellumPDF มอบให้เรียบง่ายและตรวจสอบได้มากกว่า คือการตัดการประมวลผลข้อมูลโดยบุคคลที่สามสำหรับการดำเนินการทั่วไปกับ PDF ของคุณ ซึ่งทำให้ทะเบียนของคุณง่ายขึ้นตามไปด้วย',
    },
    cabinet: {
      badge: 'สำหรับสำนักงานของคุณ',
      title: 'VellumPDF Cabinet ออกแบบมาเพื่อความลับทางวิชาชีพ',
      body: 'ใบอนุญาต Cabinet เพิ่มใบรับรองเป็นลายลักษณ์อักษรว่าประมวลผลในเครื่องสำหรับนำไปเก็บในทะเบียนของคุณ เวอร์ชันที่ติดตั้งบนเครือข่ายภายในของสำนักงาน และอัตลักษณ์ภาพของคุณเองบนเครื่องมือ ส่วนเครื่องมือยังคงใช้ฟรีสำหรับทุกคน',
      ctaTarifs: 'ดูราคา',
      ctaAttestation: 'สร้างเอกสารบันทึกการประมวลผล',
    },
    mesh: {
      pre: 'VellumPDF โดยละเอียด: ดูหน้า',
      privacyLabel: 'ความเป็นส่วนตัว',
      mid: ' ของเรา หรือดูกรณีของ',
      otherLabel: 'สำนักงานบัญชีและที่ปรึกษาการเงิน',
    },
  },
  ja: {
    eyebrow: '法律事務所と公証人事務所',
    title: '守秘義務は、外部に委ねられません。',
    intro:
      '準備書面、証書の案、書類の目録には、依頼者が信頼して預けたものが含まれています。それをオンラインのPDFサービスに送ることは、もう1人の第三者に預けることです。その守秘義務の輪に、一度も入っていない第三者に。',
    problem: {
      heading: '問題',
      p1: '現在、書類を墨消しする、書類の目録をまとめる、証書に署名するために、多くの事務所は、無料のオンライン変換サービスに頼っています。PDFは作業用のパソコンから出て、事業者のサーバー（しばしばスイス国外にあります）を通り、処理されて戻ってきます。その間にどこを通ったのかを、実際に確かめた人はいません。',
      p2: 'しかし、この経路は、データ保護法の意味での、第三者によるデータ処理にあたります。原則として、その事業者との契約、保証の確認、そして事務所の処理記録への、もう1行を前提とします。書類を1つ墨消しするだけなら、この手続きは、提供されるサービスに比べて、あまりに大きすぎます。それでも、事業者ごとに、存在し続けています。',
    },
    change: {
      heading: 'VellumPDFが変えること',
      body: 'VellumPDFの各ツールは、すべてブラウザー内で動きます。墨消し、結合、署名、2つの契約書の比較は、お使いのパソコン上で、お使いの機械のプロセッサーで行われます。PDFはどこにも行きません。したがって、この操作について、位置づけを決める第三者も、交渉すべき再委託の契約もありません。',
    },
    proof: {
      heading: '10秒でわかる証拠',
      intro:
        '当社の言葉を信じる必要はありません。技術的な知識のない職員でも、ご自身で確かめられます。',
      step1Pre: 'お使いのブラウザーの開発者ツールを開きます（キー：',
      step1Post: '）。',
      step2Pre: '次のタブをクリックします：',
      step2Tab: 'ネットワーク',
      step2Post: '（英語表示では「Network」）。',
      step3: 'VellumPDFで、書類を墨消しするか、証書に署名します。',
      step4Pre: '確認します：',
      step4Post:
        'ファイルを含むリクエストが、1つも送信されていません。処理のあいだ、一覧はずっと静かなままです。',
    },
    gestesEyebrow: '日常の業務で',
    gestesTitle: '日常の操作',
    gestes: [
      {
        title: '送付する前に、書類を墨消しする',
        body: '相手方に伝える前に、書類の機密部分を取り消せない形で隠します。ファイル内のテキストは、黒い帯で覆うだけでなく、消去されます。',
      },
      {
        title: '契約書の2つのバージョンを比較する',
        body: '送った案と、相手方から戻ってきた版のあいだで、何が変わったかを、1行ずつ読み直さずに、単語ごとに特定します。',
      },
      {
        title: '証書に署名する',
        body: '署名を描いて、ページ上に正確に配置します。印刷して、ペンで署名して、再スキャンする必要はありません。',
      },
      {
        title: '書類の目録をまとめる',
        body: '訴訟の書類を、目録の順序で組み立て、提出できる1つのドキュメントにします。',
      },
      {
        title: '書類に番号を付ける',
        body: '書類の束に、位置と形式を選んで、はっきりとした番号を付けます。',
      },
      {
        title: 'パスワードで送付を保護する',
        body: '同僚や依頼者にメールで送る前に、案件の書類をAES-256で暗号化します。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、法律の助言ではなく、認証も資格も発行しません。処理活動の記録の代わりにはならず、事務所が自らの守秘義務について行うべき分析の代わりにもなりません。VellumPDFがもたらすのは、もっと控えめで、もっと確認しやすいことです。PDFを使った日常的な作業で、第三者によるデータ処理がなくなる、ということです。それに応じて、記録も簡素になります。',
    },
    cabinet: {
      badge: '貴事務所のために',
      title: '守秘義務のために作られた、VellumPDF Cabinet',
      body: 'Cabinetライセンスには、記録に含められる、ローカル処理の書面による宣言書、事務所の社内ネットワークにインストールできる版、ツールに反映できる事務所独自のビジュアルアイデンティティが加わります。ツールそのものは、すべての人に、これまでどおり無料です。',
      ctaTarifs: '料金を見る',
      ctaAttestation: '処理記録の資料を作成',
    },
    mesh: {
      pre: 'VellumPDFについて詳しくは、',
      privacyLabel: 'プライバシーのページ',
      mid: 'または',
      otherLabel: '会計事務所・税理士事務所向けのページ',
    },
  },
  uk: {
    eyebrow: 'Адвокатські бюро та нотаріальні контори',
    title: 'Професійну таємницю не віддають на аутсорсинг.',
    intro:
      'Позовна заява, проєкт нотаріального акта чи опис документів містять те, що клієнт довірив Вам у довірі. Надіслати їх до онлайн-набору PDF-інструментів означає довірити їх ще одній третій стороні, яка ніколи не була причетна до цієї таємниці.',
    problem: {
      heading: 'Проблема',
      p1: 'Сьогодні, щоб приховати дані в документі, обʼєднати опис документів чи підписати акт, більшість бюро вдаються до безкоштовного онлайн-конвертера. PDF тоді залишає робоче місце, проходить через сервери постачальника (часто розташовані за межами Швейцарії) і повертається обробленим. Ніхто насправді не перевіряє, куди він потрапляв за цей час.',
      p2: 'Проте цей шлях є обробкою даних третьою стороною у розумінні законодавства про захист даних. Він, у принципі, передбачає договір із цим постачальником, перевірку його гарантій і ще один рядок у реєстрі обробки даних бюро. Для простого приховування даних у документі формальність цілком непропорційна наданій послузі, і все ж вона існує, постачальник за постачальником.',
    },
    change: {
      heading: 'Що змінює VellumPDF',
      body: 'Кожен інструмент VellumPDF працює цілком у браузері: приховування даних, обʼєднання, підписання чи порівняння двох договорів відбуваються на Вашому власному компʼютері, процесором Вашої машини. PDF нікуди не потрапляє, отже, немає ні третьої сторони, яку треба кваліфікувати, ні договору субпідряду, який треба узгоджувати для цієї операції.',
    },
    proof: {
      heading: 'Доказ за десять секунд',
      intro:
        'Вірити нам на слово не потрібно. Співробітник, навіть без технічних знань, може перевірити це самостійно.',
      step1Pre: 'Відкрийте інструменти розробника у Вашому браузері (клавіша',
      step1Post: ').',
      step2Pre: 'Натисніть на вкладку',
      step2Tab: 'Мережа',
      step2Post: '(або «Network»).',
      step3: 'Приховайте дані в документі чи підпишіть акт за допомогою VellumPDF.',
      step4Pre: 'Переконайтеся,',
      step4Post:
        'що жоден запит із файлом не виходить: список залишається німим протягом усієї обробки.',
    },
    gestesEyebrow: 'У щоденній роботі',
    gestesTitle: 'Щоденні дії',
    gestes: [
      {
        title: 'Приховати дані в документі перед його передаванням',
        body: 'Остаточно приховайте конфіденційний фрагмент документа, перш ніж передавати його протилежній стороні: текст знищується у файлі, а не просто закривається чорною смугою.',
      },
      {
        title: 'Порівняти дві версії договору',
        body: 'Знайдіть, слово за словом, що змінилося між надісланим проєктом і версією, яку повернула інша сторона, без перечитування рядок за рядком.',
      },
      {
        title: 'Підписати акт',
        body: 'Намалюйте свій підпис і точно розмістіть його на сторінці, не друкуючи, не підписуючи ручкою й не скануючи знову.',
      },
      {
        title: 'Обʼєднати опис документів',
        body: 'Складіть документи справи в порядку опису в один документ, готовий до подання.',
      },
      {
        title: 'Пронумерувати документи',
        body: 'Додайте чітку нумерацію до набору документів, з обраною Вами позицією та форматом.',
      },
      {
        title: 'Захистити відправлення паролем',
        body: 'Зашифруйте справу в AES-256, перш ніж надсилати її електронною поштою колезі чи клієнтові.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF не є юридичною консультацією і не видає жодної сертифікації чи акредитації. Він не замінює Ваш реєстр діяльності з обробки даних, ані аналіз, який Ваше бюро має провести щодо власних зобовʼязань із професійної таємниці. Те, що дає VellumPDF, скромніше й легше піддається перевірці: усунення обробки даних третьою стороною у щоденних операціях із Вашими PDF, що відповідно спрощує Ваш реєстр.',
    },
    cabinet: {
      badge: 'Для Вашого бюро',
      title: 'VellumPDF Cabinet, створений для професійної таємниці',
      body: 'Ліцензія Cabinet додає письмову довідку про локальну обробку для Вашого реєстру, версію для встановлення у внутрішній мережі бюро та Вашу власну візуальну ідентичність в інструменті. Самі інструменти, зі свого боку, залишаються безкоштовними для всіх.',
      ctaTarifs: 'Переглянути ціни',
      ctaAttestation: 'Створити довідку про обробку даних',
    },
    mesh: {
      pre: 'VellumPDF докладно: перегляньте нашу сторінку',
      privacyLabel: 'конфіденційності',
      mid: ', або дізнайтеся про випадок',
      otherLabel: 'фідуціарних фірм і бухгалтерських бюро',
    },
  },
  ko: {
    eyebrow: '법률사무소 및 공증인 사무소',
    title: '직업상 비밀은 외주를 줄 수 없습니다.',
    intro:
      '소장, 증서 초안, 증거 목록에는 의뢰인이 신뢰하여 맡긴 내용이 담겨 있습니다. 이를 온라인 PDF 도구에 보내는 것은 제3자에게 맡기는 일이며, 그 제3자는 이 비밀 유지 의무의 범주에 한 번도 속한 적이 없습니다.',
    problem: {
      heading: '문제',
      p1: '오늘날 문서의 민감 정보를 가리거나, 증거 목록을 병합하거나, 증서에 서명할 때 대부분의 사무소는 무료 온라인 변환기를 이용합니다. 그러면 PDF는 업무용 컴퓨터를 떠나 공급업체의 서버(종종 스위스 밖에 있습니다)를 거쳐 처리된 상태로 돌아옵니다. 그 사이에 파일이 어디를 거쳤는지 실제로 확인하는 사람은 없습니다.',
      p2: '그런데 이 경로는 데이터 보호법상 제3자에 의한 데이터 처리에 해당합니다. 원칙적으로 해당 공급업체와의 계약, 그 보증에 대한 확인, 사무소의 처리 기록부에 한 줄 더 추가하는 일이 필요합니다. 문서 하나의 단순한 가리기에는 제공받는 서비스에 비해 형식 절차가 지나치게 크지만, 그럼에도 공급업체마다 계속 존재합니다.',
    },
    change: {
      heading: 'VellumPDF가 바꾸는 것',
      body: 'VellumPDF의 모든 도구는 전적으로 브라우저에서 작동합니다. 가리기, 병합, 서명, 두 계약서의 비교가 모두 사용자의 컴퓨터에서, 사용자의 기기 프로세서로 이루어집니다. PDF는 어디로도 가지 않으므로, 이 작업에는 규정해야 할 제3자도, 협상해야 할 재위탁 계약도 없습니다.',
    },
    proof: {
      heading: '10초 만에 확인하는 증거',
      intro:
        '저희 말을 믿으실 필요는 없습니다. 기술 지식이 없는 직원도 직접 확인할 수 있습니다.',
      step1Pre: '브라우저의 개발자 도구를 여세요(키:',
      step1Post: ').',
      step2Pre: '다음 탭을 클릭하세요:',
      step2Tab: '네트워크',
      step2Post: '(또는 「Network」).',
      step3: 'VellumPDF로 문서의 민감 정보를 가리거나 증서에 서명하세요.',
      step4Pre: '확인하세요:',
      step4Post:
        '파일이 담긴 요청이 나가지 않으며, 처리하는 동안 목록은 내내 조용합니다.',
    },
    gestesEyebrow: '일상 업무에서',
    gestesTitle: '일상의 작업',
    gestes: [
      {
        title: '전달하기 전에 문서의 민감 정보 가리기',
        body: '상대방에게 문서를 전달하기 전에 기밀 부분을 영구적으로 가리세요. 텍스트는 검은 띠로 덮이는 것이 아니라 파일에서 파기됩니다.',
      },
      {
        title: '계약서 두 버전 비교하기',
        body: '보낸 초안과 상대방이 돌려보낸 버전 사이에서 바뀐 부분을 한 줄씩 다시 읽지 않고도 단어 단위로 찾아내세요.',
      },
      {
        title: '증서에 서명하기',
        body: '인쇄하고, 펜으로 서명하고, 다시 스캔하지 않고도 서명을 그려서 페이지의 정확한 위치에 놓으세요.',
      },
      {
        title: '증거 목록 병합하기',
        body: '소송 서류를 목록의 순서대로 모아 바로 제출할 수 있는 문서 하나로 만드세요.',
      },
      {
        title: '문서에 번호 매기기',
        body: '선택한 위치와 형식으로 문서 묶음에 분명한 번호를 추가하세요.',
      },
      {
        title: '전송 문서를 비밀번호로 보호하기',
        body: '동료나 의뢰인에게 이메일로 보내기 전에 서류를 AES-256으로 암호화하세요.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 법률 자문이 아니며 어떤 인증이나 자격도 발급하지 않습니다. 처리 활동 기록부를 대신하지 않으며, 사무소가 직업상 비밀 유지 의무에 관해 직접 수행해야 하는 분석을 대신하지도 않습니다. VellumPDF가 가져오는 것은 더 소박하고 더 확인하기 쉬운 것입니다. PDF를 다루는 일상적인 작업에서 제3자에 의한 데이터 처리가 사라지고, 그만큼 기록부가 단순해진다는 점입니다.',
    },
    cabinet: {
      badge: '사무소를 위해',
      title: '직업상 비밀을 위해 설계된 VellumPDF Cabinet',
      body: 'Cabinet 라이선스는 기록부에 넣을 수 있는 로컬 처리 서면 확인서, 사무소 내부 네트워크에 설치할 수 있는 버전, 도구에 적용되는 사무소의 시각적 정체성을 더해 줍니다. 도구 자체는 모든 분께 계속 무료입니다.',
      ctaTarifs: '요금 보기',
      ctaAttestation: '처리 확인서 만들기',
    },
    mesh: {
      pre: 'VellumPDF 자세히 보기:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는 사례:',
      otherLabel: '회계 법인 및 회계 사무소',
    },
  },
  ru: {
    eyebrow: 'Адвокатские и нотариальные конторы',
    title: 'Профессиональную тайну нельзя отдавать на аутсорсинг.',
    intro:
      'Заключение, проект акта или опись документов содержит то, что клиент доверил вам по доверию. Загрузить его в онлайн-сервис для PDF — значит доверить его ещё одной третьей стороне, которая никогда не входила в круг хранителей тайны.',
    problem: {
      heading: 'Проблема',
      p1: 'Сегодня, чтобы скрыть данные в документе, объединить опись или подписать акт, большинство контор пользуются бесплатным онлайн-конвертером. PDF покидает рабочее место, проходит через серверы поставщика — зачастую расположенные за пределами Швейцарии — и возвращается обработанным. Никто по-настоящему не смотрит, где он побывал за это время.',
      p2: 'Но этот путь представляет собой обработку данных третьей стороной в смысле законодательства о защите данных. Он, как правило, предполагает договор с этим поставщиком, проверку его гарантий и ещё одну строку в реестре обработки данных конторы. Для простого скрытия данных в документе формальность несоразмерна оказанной услуге — и тем не менее она существует, поставщик за поставщиком.',
    },
    change: {
      heading: 'Что меняет VellumPDF',
      body: 'Каждый инструмент VellumPDF работает целиком в браузере: скрытие данных, объединение, подпись или сравнение двух договоров выполняются на вашем собственном компьютере, процессором вашей машины. PDF никуда не уходит — а значит, нет ни третьей стороны, которую нужно квалифицировать, ни договора субподряда, который нужно обсуждать для этой операции.',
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
      step3: 'Скройте данные в документе или подпишите акт с помощью VellumPDF.',
      step4Pre: 'Убедитесь,',
      step4Post:
        'что ни один запрос с файлом не уходит — список остаётся пустым всё время обработки.',
    },
    gestesEyebrow: 'В повседневной работе',
    gestesTitle: 'Повседневные действия',
    gestes: [
      {
        title: 'Скрыть данные в документе перед передачей',
        body: 'Окончательно скройте конфиденциальный фрагмент документа перед передачей противной стороне — текст уничтожается в файле, а не просто закрывается чёрной полосой.',
      },
      {
        title: 'Сравнить две версии договора',
        body: 'Найдите с точностью до слова, что изменилось между отправленным проектом и версией, которую вернула другая сторона, не перечитывая строку за строкой.',
      },
      {
        title: 'Подписать акт',
        body: 'Нарисуйте подпись и точно поместите её на страницу, без печати, подписи чернилами и повторного сканирования.',
      },
      {
        title: 'Объединить опись документов',
        body: 'Соберите документы дела в порядке описи в один документ, готовый к подаче.',
      },
      {
        title: 'Пронумеровать документы',
        body: 'Добавьте аккуратную нумерацию к набору документов, выбрав положение и формат.',
      },
      {
        title: 'Защитить отправку паролем',
        body: 'Зашифруйте дело по стандарту AES-256 перед отправкой по электронной почте коллеге или клиенту.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF — это не юридическая консультация, и он не выдаёт никаких сертификатов или аккредитаций. Он не заменяет ваш реестр действий по обработке данных и тот анализ, который ваша контора должна провести в отношении собственных обязательств по профессиональной тайне. То, что даёт VellumPDF, скромнее и проверяемее: отказ от обработки данных третьей стороной при повседневных операциях с вашими PDF, что соответственно упрощает ваш реестр.',
    },
    cabinet: {
      badge: 'Для вашей конторы',
      title: 'VellumPDF Cabinet — для профессиональной тайны',
      body: 'Лицензия Cabinet добавляет письменное подтверждение локальной обработки для вашего реестра, версию для установки во внутренней сети конторы и ваш собственный фирменный стиль в инструменте. Сами инструменты остаются бесплатными для всех.',
      ctaTarifs: 'Посмотреть тарифы',
      ctaAttestation: 'Создать справку об обработке',
    },
    mesh: {
      pre: 'VellumPDF подробнее: посмотрите нашу страницу',
      privacyLabel: 'о конфиденциальности',
      mid: ', или узнайте о случае',
      otherLabel: 'бухгалтерских и аудиторских фирм',
    },
  },
  zh: {
    eyebrow: '律师和公证人事务所',
    title: '职业保密不能外包。',
    intro:
      '一份诉状、一份契约草稿或一份证据清单，包含着客户出于信任托付给您的内容。把它放到在线 PDF 套件上，就是把它再多托付给一个第三方——而这个第三方从来不在保密的范围之内。',
    problem: {
      heading: '问题所在',
      p1: '如今，要涂黑一份证据、合并一份清单，或者让人签署一份文书，大多数事务所都会借助免费的在线转换器。这时，PDF 会离开工作电脑，经过某家服务商的服务器——这些服务器往往位于瑞士境外——处理完再传回来。其间它究竟去了哪里，没有人真正过问。',
      p2: '然而，从数据保护法的角度看，这一路径构成了由第三方进行的数据处理。原则上，它需要与该服务商签订合同，核实其保障措施，并在事务所的处理活动记录册中多添一行。对于仅仅涂黑一份证据而言，这一手续与所获得的服务完全不成比例——可它偏偏存在，一家服务商接着一家服务商。',
    },
    change: {
      heading: 'VellumPDF 带来的改变',
      body: 'VellumPDF 的每个工具都完全在浏览器中运行：涂黑、合并、签名，或者对比两份合同，都在您自己的电脑上，用您这台机器的处理器完成。PDF 哪里也不去——因此，对于这一操作而言，既没有需要界定的第三方，也没有需要谈判的分包合同。',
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
      step3: '用 VellumPDF 涂黑一份证据，或者签署一份文书。',
      step4Pre: '请确认',
      step4Post:
        '没有任何请求会携带文件发出——在整个处理过程中，列表始终保持沉默。',
    },
    gestesEyebrow: '日常工作',
    gestesTitle: '日常的操作',
    gestes: [
      {
        title: '在送出之前涂黑一份证据',
        body: '在把证据交给对方当事人之前，永久遮盖其中的保密段落——文字会从文件中被销毁，而不只是被黑色色块盖住。',
      },
      {
        title: '对比一份合同的两个版本',
        body: '精确到每个词，找出所发送的草稿与对方返回的版本之间有什么变化，无需逐行重读。',
      },
      {
        title: '签署一份文书',
        body: '绘制您的签名，并把它准确地放在页面上，无需打印、手写签名、再重新扫描。',
      },
      {
        title: '合并一份证据清单',
        body: '按清单的顺序，把一个案卷的各项证据组装成一个可以直接提交的文档。',
      },
      {
        title: '为证据编号',
        body: '为一组证据添加整洁的编号，位置和格式由您选择。',
      },
      {
        title: '用密码保护要发送的文件',
        body: '在通过电子邮件发送给同行或客户之前，用 AES-256 加密一个案卷。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 不是法律意见，也不颁发任何认证或许可。它不能取代您的处理活动记录册，也不能取代您的事务所就其自身的职业保密义务所必须进行的分析。VellumPDF 带来的东西更为朴实，也更容易验证：对于您 PDF 上的日常操作，它消除了由第三方进行数据处理这一环节，您的记录册也因此相应地得到简化。',
    },
    cabinet: {
      badge: '面向您的事务所',
      title: 'VellumPDF Cabinet，为职业保密而设计',
      body: 'Cabinet 许可证增加了一份本地处理的书面证明，可归入您的记录册，一个可安装在事务所内部网络上的版本，以及工具上您自己的视觉风格。而这些工具本身，对所有人依然免费。',
      ctaTarifs: '查看资费',
      ctaAttestation: '生成处理说明',
    },
    mesh: {
      pre: '详细了解 VellumPDF：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者了解',
      otherLabel: '会计与审计事务所',
    },
  },
  pl: {
    eyebrow: 'Kancelarie adwokackie i notarialne',
    title: 'Tajemnicy zawodowej nie da się zlecić na zewnątrz.',
    intro:
      'Pismo procesowe, projekt aktu notarialnego czy spis dokumentów zawierają to, co klient powierzył Państwu w zaufaniu. Wysłanie tego do pakietu PDF online oznacza powierzenie tego kolejnej stronie trzeciej — stronie, która nigdy nie była objęta tą tajemnicą.',
    problem: {
      heading: 'Problem',
      p1: 'Dziś, aby zaczernić dokument, połączyć spis dokumentów czy podpisać akt, większość kancelarii korzysta z darmowego konwertera online. Plik PDF opuszcza wtedy stanowisko pracy, przechodzi przez serwery dostawcy — często zlokalizowane poza Szwajcarią — i wraca przetworzony. Nikt tak naprawdę nie sprawdza, gdzie w tym czasie przebywał.',
      p2: 'Tymczasem taka trasa stanowi przetwarzanie danych przez podmiot trzeci w rozumieniu prawa ochrony danych. Zakłada ona co do zasady umowę z tym dostawcą, weryfikację jego gwarancji oraz kolejną pozycję w rejestrze czynności przetwarzania kancelarii. Dla zwykłego zaczernienia dokumentu formalność ta jest wyraźnie nieproporcjonalna do świadczonej usługi — a mimo to istnieje, dostawca za dostawcą.',
    },
    change: {
      heading: 'Co zmienia VellumPDF',
      body: 'Każde narzędzie VellumPDF działa całkowicie w przeglądarce: zaczernianie, łączenie, podpisywanie czy porównywanie dwóch umów odbywa się na Państwa własnym komputerze, z użyciem procesora Państwa maszyny. Plik PDF nigdzie nie trafia — nie ma więc żadnej strony trzeciej do zakwalifikowania ani umowy powierzenia przetwarzania do wynegocjowania dla tej operacji.',
    },
    proof: {
      heading: 'Dowód w dziesięć sekund',
      intro:
        'Nie trzeba wierzyć nam na słowo. Współpracownik, nawet bez wiedzy technicznej, może sam to zweryfikować.',
      step1Pre: 'Otwórz narzędzia deweloperskie swojej przeglądarki (klawisz',
      step1Post: ').',
      step2Pre: 'Kliknij kartę',
      step2Tab: 'Sieć',
      step2Post: '(albo „Network”).',
      step3: 'Zaczernij dokument albo podpisz akt za pomocą VellumPDF.',
      step4Pre: 'Sprawdź',
      step4Post:
        ', że żadne żądanie nie wychodzi razem z plikiem — lista pozostaje pusta przez cały czas przetwarzania.',
    },
    gestesEyebrow: 'Na co dzień',
    gestesTitle: 'Codzienne czynności',
    gestes: [
      {
        title: 'Zaczernić dokument przed przekazaniem',
        body: 'Trwale ukryj poufny fragment dokumentu przed przekazaniem go stronie przeciwnej — tekst jest usuwany z pliku, a nie tylko zakrywany czarnym paskiem.',
      },
      {
        title: 'Porównać dwie wersje umowy',
        body: 'Zlokalizuj co do słowa, co zmieniło się między wysłanym projektem a wersją odesłaną przez drugą stronę, bez czytania linijka po linijce.',
      },
      {
        title: 'Podpisać akt',
        body: 'Narysuj swój podpis i umieść go precyzyjnie na stronie, bez drukowania, podpisywania długopisem i ponownego skanowania.',
      },
      {
        title: 'Połączyć spis dokumentów',
        body: 'Ułóż dokumenty sprawy w kolejności spisu, w jeden dokument gotowy do wniesienia.',
      },
      {
        title: 'Ponumerować dokumenty',
        body: 'Dodaj przejrzystą numerację do zestawu dokumentów, w wybranej przez Ciebie pozycji i formacie.',
      },
      {
        title: 'Zabezpieczyć wysyłkę hasłem',
        body: 'Zaszyfruj akta w standardzie AES-256, zanim wyślesz je e-mailem do współpracownika lub klienta.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF nie jest doradztwem prawnym i nie wydaje żadnej certyfikacji ani uprawnień. Nie zastępuje Państwa rejestru czynności przetwarzania ani analizy, którą Państwa kancelaria musi przeprowadzić w zakresie własnych obowiązków tajemnicy zawodowej. To, co daje VellumPDF, jest skromniejsze i bardziej weryfikowalne: eliminację przetwarzania danych przez podmiot trzeci w rutynowych operacjach na Państwa plikach PDF, co w tej samej mierze upraszcza Państwa rejestr.',
    },
    cabinet: {
      badge: 'Dla Państwa kancelarii',
      title: 'VellumPDF Cabinet, pomyślany dla tajemnicy zawodowej',
      body: 'Licencja Cabinet dodaje pisemne oświadczenie o lokalnym przetwarzaniu do włączenia w Państwa rejestrze, wersję instalowalną w sieci wewnętrznej kancelarii oraz Państwa własną identyfikację wizualną w narzędziu. Same narzędzia z kolei pozostają darmowe dla wszystkich.',
      ctaTarifs: 'Zobacz cennik',
      ctaAttestation: 'Wygeneruj kartę przetwarzania',
    },
    mesh: {
      pre: 'VellumPDF w szczegółach: zobacz naszą stronę',
      privacyLabel: 'prywatności',
      mid: ', albo poznaj przypadek',
      otherLabel: 'biur rachunkowych i powierniczych',
    },
  },
  tr: {
    eyebrow: 'Avukatlık büroları ve noterlikler',
    title: 'Mesleki sır dışarıdan sağlanamaz.',
    intro:
      'Bir dilekçe, bir senet taslağı veya bir dosya içeriği listesi, bir müvekkilin size güvenerek emanet ettiği bilgileri içerir. Bunu çevrimiçi bir PDF paketine göndermek, o sırra hiç dahil olmamış başka bir üçüncü tarafa emanet etmektir.',
    problem: {
      heading: 'Sorun',
      p1: 'Bugün bir belgeyi karartmak, bir dosya içeriği listesini birleştirmek veya bir senedi imzalamak için çoğu büro ücretsiz bir çevrimiçi dönüştürücüye başvuruyor. PDF böylece iş istasyonundan çıkar, genellikle İsviçre dışında bulunan bir tedarikçinin sunucularından geçer ve işlenmiş olarak geri döner. Bu sırada gerçekten nereden geçtiğini kimse doğrulamaz.',
      p2: 'Ancak bu yol, veri koruma hukuku anlamında bir üçüncü taraf tarafından veri işleme oluşturur. Bu da ilke olarak o tedarikçiyle bir sözleşme, güvencelerinin kontrolü ve büronun işleme kaydına bir satır daha gerektirir. Basit bir belge karartma için bu formalite, sunulan hizmetle büyük ölçüde orantısızdır — yine de tedarikçi tedarikçi devam eder.',
    },
    change: {
      heading: 'VellumPDF’in değiştirdiği şey',
      body: 'VellumPDF’in her aracı tamamen tarayıcıda çalışır: karartma, birleştirme, imzalama veya iki sözleşmenin karşılaştırılması, kendi bilgisayarınızda, kendi makinenizin işlemcisiyle gerçekleşir. PDF hiçbir yere gitmez — dolayısıyla bu işlem için niteliklendirilecek bir üçüncü taraf, müzakere edilecek bir alt işleme sözleşmesi de yoktur.',
    },
    proof: {
      heading: 'On saniyede kanıt',
      intro:
        'Sözümüze inanmanız gerekmiyor. Teknik bilgisi olmayan bir çalışan bile bunu kendisi doğrulayabilir.',
      step1Pre: 'Tarayıcınızın geliştirici araçlarını açın (tuş',
      step1Post: ').',
      step2Pre: 'Şu sekmeye tıklayın:',
      step2Tab: 'Ağ',
      step2Post: '(«Network»).',
      step3: 'VellumPDF ile bir belgeyi karartın veya bir senedi imzalayın.',
      step4Pre: 'Kontrol edin:',
      step4Post:
        'dosyayla birlikte hiçbir istek çıkmıyor — liste, işlem boyunca sessiz kalır.',
    },
    gestesEyebrow: 'Günlük işler',
    gestesTitle: 'Günlük işlemler',
    gestes: [
      {
        title: 'Göndermeden önce bir belgeyi karartın',
        body: 'Karşı tarafa iletmeden önce bir belgenin gizli bir bölümünü kalıcı olarak gizleyin — metin dosyada yok edilir, yalnızca siyah bir şeritle kapatılmaz.',
      },
      {
        title: 'Bir sözleşmenin iki sürümünü karşılaştırın',
        body: 'Gönderilen taslak ile karşı tarafın geri gönderdiği sürüm arasında ne değiştiğini, satır satır okumadan, kelime kelime bulun.',
      },
      {
        title: 'Bir senedi imzalayın',
        body: 'İmzanızı çizin ve sayfada hassas bir şekilde konumlandırın, yazdırıp kalemle imzalayıp yeniden taramadan.',
      },
      {
        title: 'Bir dosya içeriği listesini birleştirin',
        body: 'Bir dosyanın belgelerini, listenin sırasına göre, dosyalamaya hazır tek bir belgede toplayın.',
      },
      {
        title: 'Belgeleri numaralandırın',
        body: 'Bir belge grubuna, seçtiğiniz konum ve biçimde net bir numaralandırma ekleyin.',
      },
      {
        title: 'Bir gönderimi parolayla koruyun',
        body: 'Bir meslektaşa veya bir müvekkile e-posta ile göndermeden önce bir dosyayı AES-256 ile şifreleyin.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF hukuki danışmanlık değildir ve hiçbir sertifika veya yetki belgesi vermez. İşleme faaliyetleri kaydınızın veya büronuzun kendi mesleki sır yükümlülükleri üzerine yapması gereken analizin yerini tutmaz. VellumPDF’in getirdiği şey daha mütevazı ve daha doğrulanabilir: PDF’lerinizle yapılan rutin işlemlerde bir üçüncü taraf veri işlemesinin ortadan kalkması, bu da kaydınızı aynı ölçüde basitleştirir.',
    },
    cabinet: {
      badge: 'Büronuz için',
      title: 'Mesleki sır için tasarlanmış VellumPDF Cabinet',
      body: 'Cabinet lisansı, kaydınıza ekleyeceğiniz yazılı bir yerel işleme beyanı, büronun iç ağına kurulabilen bir sürüm ve araçta kendi görsel kimliğinizi ekler. Araçlar ise herkes için ücretsiz kalmaya devam eder.',
      ctaTarifs: 'Fiyatlara bakın',
      ctaAttestation: 'Bir işleme belgesi oluştur',
    },
    mesh: {
      pre: 'VellumPDF ayrıntılarıyla: şu sayfamıza bakın:',
      privacyLabel: 'gizlilik',
      mid: ', veya şu duruma göz atın:',
      otherLabel: 'muhasebe büroları ve mali müşavirlik firmaları',
    },
  },
  id: {
    eyebrow: 'Kantor pengacara dan notaris',
    title: 'Kerahasiaan profesional tidak dapat dialihdayakan.',
    intro:
      'Sebuah gugatan, draf akta, atau daftar dokumen berisi apa yang telah dipercayakan klien kepada Anda dengan penuh kepercayaan. Mengirimkannya ke paket PDF daring berarti mempercayakannya kepada satu pihak ketiga lagi — pihak ketiga yang tidak pernah menjadi bagian dari kerahasiaan itu.',
    problem: {
      heading: 'Masalahnya',
      p1: 'Saat ini, untuk menyensor sebuah dokumen, menggabungkan daftar dokumen, atau menandatangani sebuah akta, sebagian besar kantor menggunakan konverter daring gratis. PDF pun keluar dari tempat kerja, melewati server sebuah penyedia — sering kali berlokasi di luar Swiss — dan kembali setelah diproses. Tidak ada yang benar-benar memeriksa ke mana dokumen itu pergi selama proses tersebut.',
      p2: 'Padahal, perjalanan itu merupakan pemrosesan data oleh pihak ketiga, menurut hukum perlindungan data. Pada prinsipnya diperlukan kontrak dengan penyedia tersebut, pemeriksaan jaminannya, dan satu baris tambahan dalam registrasi pemrosesan kantor. Untuk sekadar menyensor satu dokumen, formalitas ini jauh tidak sebanding dengan layanan yang diberikan — namun tetap ada, penyedia demi penyedia.',
    },
    change: {
      heading: 'Apa yang diubah VellumPDF',
      body: 'Setiap alat VellumPDF berjalan sepenuhnya di peramban: penyensoran, penggabungan, tanda tangan, atau perbandingan dua kontrak terjadi di komputer Anda sendiri, dengan prosesor mesin Anda. PDF tidak pergi ke mana pun — sehingga tidak ada pihak ketiga yang perlu dikualifikasi, maupun kontrak sub-pemrosesan yang perlu dinegosiasikan untuk operasi ini.',
    },
    proof: {
      heading: 'Buktinya dalam sepuluh detik',
      intro:
        'Anda tidak perlu memercayai kata-kata kami begitu saja. Bahkan kolega tanpa pengetahuan teknis pun dapat memeriksanya sendiri.',
      step1Pre: 'Buka alat pengembang peramban Anda (tombol',
      step1Post: ').',
      step2Pre: 'Klik tab',
      step2Tab: 'Network',
      step2Post: '(atau «Jaringan»).',
      step3: 'Sensor sebuah dokumen atau tandatangani sebuah akta dengan VellumPDF.',
      step4Pre: 'Periksa',
      step4Post:
        'bahwa tidak ada permintaan yang keluar bersama berkasnya — daftar tetap kosong selama seluruh proses.',
    },
    gestesEyebrow: 'Dalam keseharian',
    gestesTitle: 'Tindakan sehari-hari',
    gestes: [
      {
        title: 'Menyensor dokumen sebelum mengirimkannya',
        body: 'Sembunyikan secara permanen bagian rahasia sebuah dokumen sebelum mengirimkannya kepada pihak lawan — teksnya dihancurkan dalam berkas, bukan sekadar ditutupi garis hitam.',
      },
      {
        title: 'Membandingkan dua versi kontrak',
        body: 'Temukan, kata demi kata, apa yang berubah antara draf yang dikirim dan versi yang dikembalikan pihak lain, tanpa membaca ulang baris demi baris.',
      },
      {
        title: 'Menandatangani sebuah akta',
        body: 'Gambar tanda tangan Anda dan posisikan dengan presisi pada halaman, tanpa mencetak, menandatangani dengan pena, dan memindai lagi.',
      },
      {
        title: 'Menggabungkan daftar dokumen',
        body: 'Susun dokumen sebuah perkara sesuai urutan daftar, menjadi satu dokumen siap diajukan.',
      },
      {
        title: 'Menomori dokumen',
        body: 'Tambahkan penomoran yang jelas pada sekumpulan dokumen, dengan posisi dan format pilihan Anda.',
      },
      {
        title: 'Melindungi pengiriman dengan kata sandi',
        body: 'Enkripsi berkas perkara dengan AES-256 sebelum mengirimkannya lewat e-mail kepada kolega atau klien.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF bukan nasihat hukum dan tidak menerbitkan sertifikasi maupun izin apa pun. Alat ini tidak menggantikan registrasi kegiatan pemrosesan Anda, maupun analisis yang harus dilakukan kantor Anda tentang kewajiban kerahasiaan profesionalnya sendiri. Yang dihadirkan VellumPDF lebih sederhana dan dapat diverifikasi: hilangnya pemrosesan data oleh pihak ketiga pada operasi rutin PDF Anda, yang dengan sendirinya menyederhanakan registrasi Anda.',
    },
    cabinet: {
      badge: 'Untuk kantor Anda',
      title: 'VellumPDF Cabinet, dirancang untuk kerahasiaan profesional',
      body: 'Lisensi Cabinet menambahkan pernyataan tertulis pemrosesan lokal untuk dimasukkan ke dalam registrasi Anda, versi yang dapat dipasang di jaringan internal kantor, dan identitas visual Anda sendiri pada alat. Alat-alatnya sendiri tetap gratis untuk semua orang.',
      ctaTarifs: 'Lihat harga',
      ctaAttestation: 'Buat lembar pemrosesan',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat halaman',
      privacyLabel: 'privasi kami',
      mid: ', atau temukan kasus',
      otherLabel: 'kantor akuntansi dan fiduciary',
    },
  },
  nl: {
    eyebrow: 'Advocatenkantoren en notariaten',
    title: 'Het beroepsgeheim wordt niet uitbesteed.',
    intro:
      'Een verzoekschrift, een concept-akte of een inventaris van stukken bevat wat een cliënt u in vertrouwen heeft toevertrouwd. Het naar een online PDF-suite sturen betekent het toevertrouwen aan nog een derde partij — een derde partij die nooit deel heeft uitgemaakt van dat beroepsgeheim.',
    problem: {
      heading: 'Het probleem',
      p1: 'Vandaag grijpt de meerderheid van de kantoren, om een document te zwartlakken, een inventaris van stukken samen te voegen of een akte te ondertekenen, naar een gratis online converter. De PDF verlaat dan de werkplek, passeert de servers van een leverancier — vaak buiten Zwitserland gevestigd — en komt verwerkt terug. Niemand controleert werkelijk waar hij ondertussen is langsgegaan.',
      p2: 'Dat traject vormt echter een gegevensverwerking door een derde partij, in de zin van het recht op gegevensbescherming. Dit veronderstelt in principe een overeenkomst met die leverancier, een controle van diens garanties en nog een regel in het verwerkingsregister van het kantoor. Voor het eenvoudig zwartlakken van een document staat de formaliteit ruimschoots niet in verhouding tot de geleverde dienst — en toch bestaat ze, leverancier na leverancier.',
    },
    change: {
      heading: 'Wat VellumPDF verandert',
      body: 'Elke tool van VellumPDF werkt volledig in de browser: het zwartlakken, samenvoegen, ondertekenen of vergelijken van twee contracten gebeurt op uw eigen computer, met de processor van uw machine. De PDF gaat nergens naartoe — er is dus geen enkele derde partij te kwalificeren, noch een subverwerkersovereenkomst te onderhandelen voor deze bewerking.',
    },
    proof: {
      heading: 'Het bewijs in tien seconden',
      intro:
        'U hoeft ons niet op ons woord te geloven. Een medewerker, zelfs zonder technische kennis, kan het zelf controleren.',
      step1Pre: 'Open de ontwikkelaarstools van uw browser (toets',
      step1Post: ').',
      step2Pre: 'Klik op het tabblad',
      step2Tab: 'Netwerk',
      step2Post: '(of «Network»).',
      step3: 'Lak een document zwart of onderteken een akte met VellumPDF.',
      step4Pre: 'Controleer',
      step4Post:
        'dat er geen enkel verzoek vertrekt met het bestand — de lijst blijft stil tijdens de hele verwerking.',
    },
    gestesEyebrow: 'In de praktijk',
    gestesTitle: 'De dagelijkse handelingen',
    gestes: [
      {
        title: 'Een document zwartlakken vóór verzending',
        body: 'Verberg definitief een vertrouwelijk fragment van een document voordat u het aan de tegenpartij meedeelt — de tekst wordt vernietigd in het bestand, niet enkel bedekt met een zwarte balk.',
      },
      {
        title: 'Twee versies van een contract vergelijken',
        body: 'Spoor woord voor woord op wat er is veranderd tussen het verzonden concept en de door de andere partij teruggestuurde versie, zonder regel voor regel te herlezen.',
      },
      {
        title: 'Een akte ondertekenen',
        body: 'Teken uw handtekening en plaats haar nauwkeurig op de pagina, zonder af te drukken, met de pen te ondertekenen en opnieuw te scannen.',
      },
      {
        title: 'Een inventaris van stukken samenvoegen',
        body: 'Voeg de documenten van een dossier samen in de volgorde van de inventaris, tot één document dat klaar is om in te dienen.',
      },
      {
        title: 'De stukken nummeren',
        body: 'Voeg een duidelijke nummering toe aan een reeks documenten, met de positie en het formaat die u kiest.',
      },
      {
        title: 'Een verzending beveiligen met een wachtwoord',
        body: 'Versleutel een dossier in AES-256 vóór verzending per e-mail naar een collega of een cliënt.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF is geen juridisch advies en geeft geen enkele certificering of bevoegdheid af. Het vervangt noch uw verwerkingsregister, noch de analyse die uw kantoor zelf moet uitvoeren over de eigen verplichtingen inzake beroepsgeheim. Wat VellumPDF wél biedt, is bescheidener en verifieerbaar: het wegvallen van een gegevensverwerking door een derde partij bij routinematige bewerkingen op uw PDF’s, wat uw register in dezelfde mate vereenvoudigt.',
    },
    cabinet: {
      badge: 'Voor uw kantoor',
      title: 'VellumPDF Cabinet, ontworpen voor het beroepsgeheim',
      body: 'De Cabinet-licentie voegt een schriftelijke verklaring van lokale verwerking toe voor uw register, een installeerbare versie voor het interne netwerk van het kantoor en uw eigen visuele identiteit in de tool. De tools zelf blijven voor iedereen gratis.',
      ctaTarifs: 'Bekijk de prijzen',
      ctaAttestation: 'Een verwerkingsfiche genereren',
    },
    mesh: {
      pre: 'VellumPDF in detail: bekijk onze pagina',
      privacyLabel: 'privacy',
      mid: ', of ontdek het geval van',
      otherLabel: 'boekhoud- en fiduciaire kantoren',
    },
  },
  vi: {
    eyebrow: 'Văn phòng luật sư và công chứng',
    title: 'Bí mật nghề nghiệp không thể giao cho bên ngoài.',
    intro:
      'Một bản trình bày, một bản dự thảo văn kiện hay một danh mục tài liệu chứa đựng những gì khách hàng đã tin tưởng giao phó cho bạn. Tải nó lên một bộ công cụ PDF trực tuyến nghĩa là giao nó cho thêm một bên thứ ba nữa — một bên chưa từng là một phần của sự tin tưởng đó.',
    problem: {
      heading: 'Vấn đề',
      p1: 'Ngày nay, để bôi đen một tài liệu, gộp một danh mục tài liệu hay cho ký một văn kiện, phần lớn các văn phòng dùng một công cụ chuyển đổi trực tuyến miễn phí. Tệp PDF khi đó rời khỏi máy làm việc, đi qua máy chủ của một nhà cung cấp — thường đặt ngoài Thụy Sĩ — rồi quay lại sau khi đã được xử lý. Không ai thực sự kiểm tra xem trong lúc đó nó đã đi đâu.',
      p2: 'Thế nhưng hành trình đó chính là việc xử lý dữ liệu bởi bên thứ ba, theo nghĩa của luật bảo vệ dữ liệu. Về nguyên tắc, điều này đòi hỏi một hợp đồng với nhà cung cấp đó, một sự kiểm tra các cam kết bảo đảm của họ, và thêm một dòng nữa trong sổ theo dõi xử lý dữ liệu của văn phòng. Đối với chỉ một việc bôi đen tài liệu đơn giản, thủ tục này hoàn toàn không tương xứng với dịch vụ được cung cấp — vậy mà nó vẫn tồn tại, hết nhà cung cấp này đến nhà cung cấp khác.',
    },
    change: {
      heading: 'Điều VellumPDF thay đổi',
      body: 'Mỗi công cụ của VellumPDF chạy hoàn toàn trong trình duyệt: việc bôi đen, gộp, ký, hay so sánh hai hợp đồng đều diễn ra ngay trên máy của bạn, bằng bộ xử lý của chính máy đó. Tệp PDF không đi đâu cả — vì vậy không có bên thứ ba nào cần xác định, cũng không có hợp đồng xử lý dữ liệu nào cần đàm phán cho thao tác này.',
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
      step3: 'Bôi đen một tài liệu hoặc ký một văn kiện bằng VellumPDF.',
      step4Pre: 'Hãy quan sát',
      step4Post:
        'rằng không có yêu cầu nào rời đi cùng tệp — danh sách vẫn im lặng suốt quá trình xử lý.',
    },
    gestesEyebrow: 'Trong công việc hằng ngày',
    gestesTitle: 'Những thao tác thường ngày',
    gestes: [
      {
        title: 'Bôi đen một tài liệu trước khi gửi đi',
        body: 'Che vĩnh viễn một đoạn thông tin bảo mật trong một tài liệu trước khi gửi cho bên đối lập — văn bản bị xóa hẳn khỏi tệp, chứ không chỉ bị che bằng một dải màu đen.',
      },
      {
        title: 'So sánh hai phiên bản của một hợp đồng',
        body: 'Phát hiện chính xác từng từ đã thay đổi giữa bản dự thảo đã gửi và phiên bản được bên kia gửi lại, mà không cần đọc lại từng dòng.',
      },
      {
        title: 'Ký một văn kiện',
        body: 'Vẽ chữ ký của bạn và đặt nó chính xác trên trang, không cần in ra, ký bằng mực rồi quét lại.',
      },
      {
        title: 'Gộp một danh mục tài liệu',
        body: 'Ghép các tài liệu của một hồ sơ theo đúng thứ tự danh mục, thành một tệp duy nhất sẵn sàng để nộp.',
      },
      {
        title: 'Đánh số các tài liệu',
        body: 'Thêm đánh số rõ ràng cho một bộ tài liệu, với vị trí và định dạng do bạn chọn.',
      },
      {
        title: 'Bảo vệ một tệp gửi đi bằng mật khẩu',
        body: 'Mã hóa AES-256 một hồ sơ trước khi gửi qua email cho một đồng nghiệp hay khách hàng.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không phải là tư vấn pháp lý và không cấp bất kỳ chứng nhận hay giấy phép hành nghề nào. Nó không thay thế sổ theo dõi hoạt động xử lý dữ liệu của bạn, cũng không thay thế việc phân tích mà văn phòng của bạn phải tự thực hiện về nghĩa vụ bí mật nghề nghiệp của chính mình. Điều VellumPDF mang lại khiêm tốn hơn nhưng cũng dễ kiểm chứng hơn: loại bỏ việc xử lý dữ liệu bởi bên thứ ba đối với các thao tác thường nhật trên tệp PDF của bạn, qua đó đơn giản hóa sổ theo dõi của bạn.',
    },
    cabinet: {
      badge: 'Dành cho văn phòng của bạn',
      title: 'VellumPDF Cabinet, được thiết kế cho bí mật nghề nghiệp',
      body: 'Giấy phép Cabinet bổ sung một giấy xác nhận bằng văn bản về việc xử lý cục bộ để đưa vào sổ theo dõi của bạn, một phiên bản có thể cài đặt trên mạng nội bộ của văn phòng, và bộ nhận diện thương hiệu riêng của bạn trên công cụ. Còn bản thân các công cụ vẫn miễn phí cho tất cả mọi người.',
      ctaTarifs: 'Xem bảng giá',
      ctaAttestation: 'Tạo một tài liệu xử lý dữ liệu',
    },
    mesh: {
      pre: 'Tìm hiểu chi tiết về VellumPDF: xem trang',
      privacyLabel: 'quyền riêng tư',
      mid: ' của chúng tôi, hoặc khám phá trường hợp của',
      otherLabel: 'công ty ủy thác và văn phòng kế toán',
    },
  },
}
