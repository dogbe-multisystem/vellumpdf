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
import type { RhContent } from './Rh'
import type { Lang } from '../../lib/i18n'

export const content: Record<Lang, RhContent> = {
  fr: {
    badge: 'Ressources humaines et paie',
    h1a: 'Le dossier RH le plus discret',
    h1b: 'est celui qui ne part nulle part.',
    heroIntro:
      'Fiches de paie, certificats de travail, dossiers de candidature, procédures disciplinaires : votre service RH manipule chaque jour des données parmi les plus personnelles de l’entreprise. VellumPDF traite ces documents directement dans le navigateur de votre poste, sans jamais les faire transiter par un serveur tiers.',
    problem: {
      eyebrow: 'Le problème',
      title: 'Ce qui se passe, sans que personne ne le remarque.',
      p1: 'Quand un service RH doit fusionner deux fichiers, retirer une page ou compresser une fiche de paie avant de l’envoyer, le réflexe le plus courant est d’ouvrir la première suite PDF venue, trouvée en ligne. Le document est alors téléversé sur les serveurs de ce prestataire, le temps du traitement — des serveurs souvent hébergés hors de Suisse, parfois hors d’Europe, sans que personne au service RH n’en soit vraiment informé.',
      p2: 'Cette étape, anodine en apparence, constitue un traitement de données par un tiers : le prestataire reçoit, le temps d’un calcul, le contenu d’une fiche de paie, d’un certificat d’absence ou d’un dossier disciplinaire. Un tel transfert doit en principe apparaître dans le registre des activités de traitement de l’entreprise, accompagné du contrat de sous-traitance qui va avec — une formalité à laquelle peu de services RH pensent au moment de cliquer sur « convertir ».',
    },
    change: {
      eyebrow: 'Ce que change VellumPDF',
      title: 'Le traitement a lieu chez vous, pas ailleurs.',
      body: 'Chaque outil de VellumPDF s’exécute dans le navigateur de votre ordinateur. Lorsque vous déposez une fiche de paie ou un dossier de candidature, c’est le processeur de votre poste qui le fusionne, le caviarde ou le protège : aucun fichier ne quitte votre appareil, et aucun serveur VellumPDF n’intervient dans l’opération. Le détail technique complet figure sur notre page',
      privacyLinkPre: '',
      privacyLinkLabel: 'Confidentialité',
    },
    proof: {
      heading: 'La preuve en dix secondes',
      intro: 'Pas envie de nous croire sur parole ? Vérifiez-le vous-même, aucune compétence technique requise.',
      step1Pre: 'Ouvrez les outils de développement de votre navigateur (touche',
      step1Post: ').',
      step2Pre: 'Cliquez sur l’onglet',
      step2Tab: 'Réseau',
      step2Post: '(ou « Network »).',
      step3: 'Traitez une fiche de paie ou un certificat de travail avec n’importe quel outil de VellumPDF.',
      step4Pre: 'Constatez',
      step4Post:
        'qu’aucune requête ne part avec votre fichier — la liste reste muette pendant tout le traitement.',
    },
    gestes: {
      eyebrow: 'Les gestes du quotidien',
      title: 'Six tâches RH que vous faites déjà, en restant chez vous.',
      items: [
        {
          title: 'Caviarder un dossier avant transmission',
          body: 'Masquez un numéro AVS, une adresse ou une remarque confidentielle avant de faire circuler un dossier en interne : le texte est détruit, pas seulement recouvert d’un bandeau noir.',
        },
        {
          title: 'Corriger une erreur sur un certificat de travail',
          body: 'Une date, un intitulé de poste, une faute de frappe : rectifiez directement le texte déjà présent dans le PDF, sans redemander le document original à personne.',
        },
        {
          title: 'Diviser un lot de fiches de paie',
          body: 'Un PDF mensuel unique devient autant de documents individuels que de collaborateurs, prêts à être distribués ou archivés séparément.',
        },
        {
          title: 'Protéger un envoi sensible',
          body: 'Chiffrez avec un mot de passe tout document destiné à quitter le service : procédure disciplinaire, dossier de candidature, courrier RH.',
        },
        {
          title: 'Apposer un filigrane « copie »',
          body: 'Marquez visuellement un document transmis pour information, afin qu’il ne soit jamais confondu avec l’original signé qui fait foi.',
        },
        {
          title: 'Assembler un dossier de candidature',
          body: 'CV, lettre de motivation, diplômes, références : réunissez plusieurs fichiers en un seul PDF ordonné avant de le transmettre au recrutement.',
        },
      ],
    },
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      intro: 'Par honnêteté envers votre service, autant être clair sur les limites.',
      items: [
        'VellumPDF ne donne aucun conseil juridique et ne remplace ni votre service juridique ni votre fiduciaire sur les questions de droit du travail.',
        'VellumPDF n’est ni une certification officielle ni un label de conformité : c’est un outil de traitement de documents.',
        'VellumPDF ne remplace pas votre registre des activités de traitement ni votre analyse de risques ; il en simplifie une ligne, pas toutes.',
        'VellumPDF ne lit pas le contenu de vos documents : c’est à vous de repérer ce qui doit être caviardé, protégé ou corrigé.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Pour votre service RH.',
      body: 'VellumPDF Cabinet ajoute ce qu’exige un usage professionnel : une attestation écrite à joindre à votre registre de traitement, une version installable sur votre réseau interne sans dépendre d’internet, et un support par écrit en cas de question. Les outils restent gratuits ; c’est cet environnement qui se facture.',
      ctaTarifs: 'Voir les tarifs',
      ctaAttestation: 'Générer une fiche de traitement',
    },
    mesh: {
      pre: 'Votre organisation gère aussi des dossiers médicaux ? Voir la page',
      linkLabel: 'Cabinets médicaux et assurances',
    },
  },
  de: {
    badge: 'Personalwesen und Lohnbuchhaltung',
    h1a: 'Das diskreteste Personaldossier',
    h1b: 'ist jenes, das nirgendwo hingeht.',
    heroIntro:
      'Lohnabrechnungen, Arbeitszeugnisse, Bewerbungsdossiers, Disziplinarverfahren: Ihr HR-Bereich bearbeitet täglich einige der persönlichsten Daten des Unternehmens. VellumPDF verarbeitet diese Dokumente direkt im Browser Ihres Arbeitsplatzes, ohne sie je über einen fremden Server laufen zu lassen.',
    problem: {
      eyebrow: 'Das Problem',
      title: 'Was passiert, ohne dass es jemand bemerkt.',
      p1: 'Muss der HR-Bereich zwei Dateien zusammenfügen, eine Seite entfernen oder eine Lohnabrechnung vor dem Versand komprimieren, ist der übliche Reflex, die erstbeste online gefundene PDF-Suite zu öffnen. Das Dokument wird dabei für die Dauer der Bearbeitung auf die Server dieses Anbieters hochgeladen — Server, die oft ausserhalb der Schweiz, mitunter ausserhalb Europas stehen, ohne dass jemand im HR-Bereich wirklich darüber informiert wäre.',
      p2: 'Dieser scheinbar harmlose Schritt stellt eine Datenbearbeitung durch einen Dritten dar: Der Anbieter erhält für die Dauer einer Berechnung den Inhalt einer Lohnabrechnung, eines Absenzzeugnisses oder eines Disziplinardossiers. Eine solche Übermittlung müsste grundsätzlich im Verarbeitungsverzeichnis des Unternehmens erscheinen, samt dem dazugehörigen Auftragsverarbeitungsvertrag — eine Formalität, an die im Moment des Klicks auf «Konvertieren» kaum jemand im HR-Bereich denkt.',
    },
    change: {
      eyebrow: 'Was VellumPDF ändert',
      title: 'Die Verarbeitung findet bei Ihnen statt, nicht anderswo.',
      body: 'Jedes Werkzeug von VellumPDF läuft im Browser Ihres Computers. Wenn Sie eine Lohnabrechnung oder ein Bewerbungsdossier hochladen, ist es der Prozessor Ihres Geräts, der es zusammenfügt, schwärzt oder schützt: Keine Datei verlässt Ihr Gerät, und kein VellumPDF-Server ist an diesem Vorgang beteiligt. Die vollständigen technischen Angaben finden Sie auf unserer Seite',
      privacyLinkPre: '',
      privacyLinkLabel: 'Datenschutz',
    },
    proof: {
      heading: 'Der Beweis in zehn Sekunden',
      intro: 'Keine Lust, uns einfach zu glauben? Prüfen Sie es selbst nach, ganz ohne technische Kenntnisse.',
      step1Pre: 'Öffnen Sie die Entwicklertools Ihres Browsers (Taste',
      step1Post: ').',
      step2Pre: 'Klicken Sie auf den Tab',
      step2Tab: 'Netzwerk',
      step2Post: '(oder „Network“).',
      step3: 'Bearbeiten Sie eine Lohnabrechnung oder ein Arbeitszeugnis mit einem beliebigen VellumPDF-Werkzeug.',
      step4Pre: 'Stellen Sie fest,',
      step4Post:
        'dass keine einzige Anfrage mit Ihrer Datei abgeht — die Liste bleibt während der gesamten Verarbeitung stumm.',
    },
    gestes: {
      eyebrow: 'Die Handgriffe des Alltags',
      title: 'Sechs HR-Aufgaben, die Sie schon heute erledigen — jetzt bei sich zu Hause.',
      items: [
        {
          title: 'Ein Dossier vor der Übermittlung schwärzen',
          body: 'Verdecken Sie eine AHV-Nummer, eine Adresse oder eine vertrauliche Anmerkung, bevor Sie ein Dossier intern weitergeben: Der Text wird gelöscht, nicht nur mit einem schwarzen Balken überdeckt.',
        },
        {
          title: 'Einen Fehler in einem Arbeitszeugnis korrigieren',
          body: 'Ein Datum, eine Stellenbezeichnung, ein Tippfehler: Berichtigen Sie den bereits im PDF vorhandenen Text direkt, ohne bei jemandem das Originaldokument anzufordern.',
        },
        {
          title: 'Einen Stapel Lohnabrechnungen teilen',
          body: 'Aus einem einzigen Monats-PDF werden so viele Einzeldokumente wie Mitarbeitende, bereit zur separaten Verteilung oder Archivierung.',
        },
        {
          title: 'Einen sensiblen Versand schützen',
          body: 'Verschlüsseln Sie mit einem Passwort jedes Dokument, das den Bereich verlässt: Disziplinarverfahren, Bewerbungsdossier, HR-Schreiben.',
        },
        {
          title: 'Ein «Kopie»-Wasserzeichen anbringen',
          body: 'Kennzeichnen Sie ein zur Information übermitteltes Dokument visuell, damit es nie mit dem massgeblichen unterschriebenen Original verwechselt wird.',
        },
        {
          title: 'Ein Bewerbungsdossier zusammenstellen',
          body: 'Lebenslauf, Motivationsschreiben, Diplome, Referenzen: Vereinen Sie mehrere Dateien zu einem einzigen geordneten PDF, bevor Sie es an die Rekrutierung weiterleiten.',
        },
      ],
    },
    notDo: {
      heading: 'Was VellumPDF nicht leistet',
      intro: 'Aus Fairness gegenüber Ihrem Bereich, hier klar die Grenzen.',
      items: [
        'VellumPDF erteilt keine Rechtsberatung und ersetzt weder Ihre Rechtsabteilung noch Ihren Treuhänder bei arbeitsrechtlichen Fragen.',
        'VellumPDF ist weder eine offizielle Zertifizierung noch ein Konformitätslabel: Es ist ein Werkzeug zur Dokumentenbearbeitung.',
        'VellumPDF ersetzt weder Ihr Verarbeitungsverzeichnis noch Ihre Risikoanalyse; es vereinfacht eine Zeile davon, nicht alle.',
        'VellumPDF liest den Inhalt Ihrer Dokumente nicht: Es liegt an Ihnen zu erkennen, was geschwärzt, geschützt oder korrigiert werden muss.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Für Ihren HR-Bereich.',
      body: 'VellumPDF Cabinet ergänzt, was ein professioneller Einsatz erfordert: eine schriftliche Bestätigung zur Beilage in Ihr Verarbeitungsverzeichnis, eine im internen Netzwerk installierbare Version ohne Internetabhängigkeit sowie schriftlichen Support bei Fragen. Die Werkzeuge bleiben kostenlos; verrechnet wird nur dieses Umfeld.',
      ctaTarifs: 'Preise ansehen',
      ctaAttestation: 'Bearbeitungsnachweis erstellen',
    },
    mesh: {
      pre: 'Verwaltet Ihre Organisation auch medizinische Dossiers? Siehe die Seite',
      linkLabel: 'Arztpraxen und Versicherungen',
    },
  },
  it: {
    badge: 'Risorse umane e salari',
    h1a: 'Il fascicolo HR più riservato',
    h1b: 'è quello che non va da nessuna parte.',
    heroIntro:
      'Buste paga, certificati di lavoro, fascicoli di candidatura, procedure disciplinari: il Suo servizio HR gestisce ogni giorno alcuni dei dati più personali dell’azienda. VellumPDF elabora questi documenti direttamente nel browser della Sua postazione, senza mai farli transitare su un server di terzi.',
    problem: {
      eyebrow: 'Il problema',
      title: 'Ciò che accade, senza che nessuno se ne accorga.',
      p1: 'Quando un servizio HR deve unire due file, togliere una pagina o comprimere una busta paga prima di inviarla, il riflesso più comune è aprire la prima suite PDF trovata online. Il documento viene così caricato sui server di quel fornitore per la durata dell’elaborazione — server spesso ospitati fuori dalla Svizzera, talvolta fuori dall’Europa, senza che nessuno nel servizio HR ne sia davvero informato.',
      p2: 'Questo passaggio, apparentemente innocuo, costituisce un trattamento di dati da parte di un terzo: il fornitore riceve, per il tempo di un calcolo, il contenuto di una busta paga, di un certificato di assenza o di un fascicolo disciplinare. Un simile trasferimento dovrebbe in linea di principio comparire nel registro delle attività di trattamento dell’azienda, unitamente al relativo contratto di sub-trattamento — una formalità a cui pochi servizi HR pensano al momento di cliccare su «converti».',
    },
    change: {
      eyebrow: 'Che cosa cambia con VellumPDF',
      title: 'L’elaborazione avviene da Lei, non altrove.',
      body: 'Ogni strumento di VellumPDF viene eseguito nel browser del Suo computer. Quando carica una busta paga o un fascicolo di candidatura, è il processore della Sua postazione a unirlo, oscurarlo o proteggerlo: nessun file lascia il Suo dispositivo e nessun server VellumPDF interviene nell’operazione. Il dettaglio tecnico completo è disponibile sulla nostra pagina',
      privacyLinkPre: '',
      privacyLinkLabel: 'Privacy',
    },
    proof: {
      heading: 'La prova in dieci secondi',
      intro: 'Non ha voglia di crederci sulla parola? Lo verifichi da sé, senza alcuna competenza tecnica richiesta.',
      step1Pre: 'Apra gli strumenti di sviluppo del Suo browser (tasto',
      step1Post: ').',
      step2Pre: 'Clicchi sulla scheda',
      step2Tab: 'Rete',
      step2Post: '(o «Network»).',
      step3: 'Elabori una busta paga o un certificato di lavoro con uno strumento qualsiasi di VellumPDF.',
      step4Pre: 'Constati',
      step4Post:
        'che nessuna richiesta parte con il Suo file — l’elenco resta muto per tutta la durata dell’elaborazione.',
    },
    gestes: {
      eyebrow: 'I gesti di ogni giorno',
      title: 'Sei compiti HR che già svolge, restando a casa Sua.',
      items: [
        {
          title: 'Oscurare un fascicolo prima della trasmissione',
          body: 'Nasconda un numero AVS, un indirizzo o un’annotazione confidenziale prima di far circolare un fascicolo internamente: il testo viene distrutto, non semplicemente coperto da una fascia nera.',
        },
        {
          title: 'Correggere un errore su un certificato di lavoro',
          body: 'Una data, una qualifica, un errore di battitura: corregga direttamente il testo già presente nel PDF, senza richiedere a nessuno il documento originale.',
        },
        {
          title: 'Dividere un lotto di buste paga',
          body: 'Un unico PDF mensile diventa tanti documenti individuali quanti sono i collaboratori, pronti per essere distribuiti o archiviati separatamente.',
        },
        {
          title: 'Proteggere un invio sensibile',
          body: 'Cifri con una password ogni documento destinato a uscire dal servizio: procedura disciplinare, fascicolo di candidatura, corrispondenza HR.',
        },
        {
          title: 'Applicare una filigrana «copia»',
          body: 'Contrassegni visivamente un documento trasmesso per informazione, affinché non venga mai confuso con l’originale firmato che fa fede.',
        },
        {
          title: 'Assemblare un fascicolo di candidatura',
          body: 'CV, lettera di motivazione, diplomi, referenze: riunisca più file in un unico PDF ordinato prima di trasmetterlo al reclutamento.',
        },
      ],
    },
    notDo: {
      heading: 'Che cosa VellumPDF non fa',
      intro: 'Per onestà verso il Suo servizio, meglio essere chiari sui limiti.',
      items: [
        'VellumPDF non fornisce alcuna consulenza legale e non sostituisce né il Suo servizio giuridico né il Suo fiduciario sulle questioni di diritto del lavoro.',
        'VellumPDF non è né una certificazione ufficiale né un marchio di conformità: è uno strumento di elaborazione documenti.',
        'VellumPDF non sostituisce il Suo registro delle attività di trattamento né la Sua analisi dei rischi; ne semplifica una riga, non tutte.',
        'VellumPDF non legge il contenuto dei Suoi documenti: spetta a Lei individuare ciò che deve essere oscurato, protetto o corretto.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Per il Suo servizio HR.',
      body: 'VellumPDF Cabinet aggiunge ciò che richiede un uso professionale: un’attestazione scritta da allegare al Suo registro di trattamento, una versione installabile sulla Sua rete interna senza dipendere da internet, e un supporto scritto in caso di domande. Gli strumenti restano gratuiti; è questo ambiente a essere fatturato.',
      ctaTarifs: 'Vedere i prezzi',
      ctaAttestation: 'Generare una scheda di trattamento',
    },
    mesh: {
      pre: 'La Sua organizzazione gestisce anche fascicoli medici? Veda la pagina',
      linkLabel: 'Studi medici e assicurazioni',
    },
  },
  en: {
    badge: 'Human resources and payroll',
    h1a: 'The most discreet HR file',
    h1b: 'is the one that goes nowhere.',
    heroIntro:
      'Payslips, employment reference letters, job application files, disciplinary proceedings: your HR team handles some of the company’s most personal data every day. VellumPDF processes these documents directly in your browser, without ever routing them through a third-party server.',
    problem: {
      eyebrow: 'The problem',
      title: 'What happens, without anyone noticing.',
      p1: 'When an HR team needs to merge two files, remove a page, or compress a payslip before sending it, the most common reflex is to open whatever PDF suite comes up first online. The document is then uploaded to that provider’s servers for the duration of the processing — servers often hosted outside Switzerland, sometimes outside Europe, without anyone in HR really being aware of it.',
      p2: 'This step, harmless as it looks, constitutes data processing by a third party: for the length of a calculation, the provider receives the content of a payslip, an absence certificate, or a disciplinary file. Such a transfer should, in principle, appear in the company’s record of processing activities, along with the data-processing agreement that goes with it — a formality few HR teams think about at the moment they click “convert.”',
    },
    change: {
      eyebrow: 'What VellumPDF changes',
      title: 'Processing happens on your machine, not elsewhere.',
      body: 'Every VellumPDF tool runs in your computer’s browser. When you drop in a payslip or a job application file, it’s your machine’s own processor that merges, redacts, or protects it: no file ever leaves your device, and no VellumPDF server is involved in the operation. The full technical detail is on our',
      privacyLinkPre: '',
      privacyLinkLabel: 'Privacy page',
    },
    proof: {
      heading: 'The proof, in ten seconds',
      intro: 'Don’t feel like taking our word for it? Check it yourself — no technical skill required.',
      step1Pre: 'Open your browser’s developer tools (press',
      step1Post: ').',
      step2Pre: 'Click the',
      step2Tab: 'Network',
      step2Post: 'tab.',
      step3: 'Process a payslip or an employment reference letter with any VellumPDF tool.',
      step4Pre: 'Notice',
      step4Post:
        'that not a single request goes out with your file — the list stays silent throughout the process.',
    },
    gestes: {
      eyebrow: 'Everyday tasks',
      title: 'Six HR tasks you already handle — now staying local.',
      items: [
        {
          title: 'Redact a file before sending it on',
          body: 'Hide a social security number, an address, or a confidential note before circulating a file internally: the text is destroyed, not just covered with a black bar.',
        },
        {
          title: 'Fix a mistake on an employment reference letter',
          body: 'A date, a job title, a typo: correct the text already in the PDF directly, without asking anyone for the original document again.',
        },
        {
          title: 'Split a batch of payslips',
          body: 'A single monthly PDF becomes as many individual documents as there are employees, ready to be distributed or archived separately.',
        },
        {
          title: 'Protect a sensitive document before sending',
          body: 'Password-protect any document about to leave the department: a disciplinary proceeding, a job application file, HR correspondence.',
        },
        {
          title: 'Add a “copy” watermark',
          body: 'Visually mark a document sent for information only, so it’s never mistaken for the signed original that governs.',
        },
        {
          title: 'Assemble a job application file',
          body: 'Resume, cover letter, diplomas, references: combine several files into a single, ordered PDF before sending it on to recruiting.',
        },
      ],
    },
    notDo: {
      heading: 'What VellumPDF doesn’t do',
      intro: 'In fairness to your team, here are the limits, stated plainly.',
      items: [
        'VellumPDF gives no legal advice and replaces neither your legal department nor your accounting firm on employment law questions.',
        'VellumPDF is neither an official certification nor a compliance label: it’s a document processing tool.',
        'VellumPDF doesn’t replace your record of processing activities or your risk analysis; it simplifies one line of it, not all of them.',
        'VellumPDF doesn’t read the content of your documents: it’s up to you to spot what needs to be redacted, protected, or corrected.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'For your HR team.',
      body: 'VellumPDF Cabinet — an annual license per firm — adds what professional use requires: a written attestation to attach to your record of processing activities, a version installable on your internal network with no reliance on the internet, and written support for any questions. The tools remain free; it’s this environment that’s billed.',
      ctaTarifs: 'See pricing',
      ctaAttestation: 'Generate a processing record',
    },
    mesh: {
      pre: 'Does your organization also handle medical files? See the',
      linkLabel: 'Medical practices and insurers page',
    },
  },
  es: {
    badge: 'Recursos humanos y nóminas',
    h1a: 'El expediente de RR. HH. más discreto',
    h1b: 'es el que no va a ninguna parte.',
    heroIntro:
      'Nóminas, certificados de trabajo, expedientes de candidatura, procedimientos disciplinarios: su departamento de RR. HH. maneja a diario algunos de los datos más personales de la empresa. VellumPDF procesa estos documentos directamente en el navegador de su puesto, sin hacerlos transitar nunca por un servidor de terceros.',
    problem: {
      eyebrow: 'El problema',
      title: 'Lo que ocurre, sin que nadie lo note.',
      p1: 'Cuando un departamento de RR. HH. necesita unir dos archivos, quitar una página o comprimir una nómina antes de enviarla, el reflejo más habitual es abrir la primera suite PDF que aparece en línea. El documento se sube entonces a los servidores de ese proveedor durante el tiempo del procesamiento — servidores a menudo alojados fuera de Suiza, a veces fuera de Europa, sin que nadie en RR. HH. esté realmente informado de ello.',
      p2: 'Este paso, aparentemente inofensivo, constituye un tratamiento de datos por un tercero: el proveedor recibe, durante el tiempo de un cálculo, el contenido de una nómina, un certificado de ausencia o un expediente disciplinario. Dicha transferencia debería en principio figurar en el registro de actividades de tratamiento de la empresa, junto con el contrato de subencargado de tratamiento correspondiente — una formalidad en la que pocos departamentos de RR. HH. piensan al hacer clic en «convertir».',
    },
    change: {
      eyebrow: 'Lo que cambia VellumPDF',
      title: 'El procesamiento tiene lugar en su equipo, no en otro sitio.',
      body: 'Cada herramienta de VellumPDF se ejecuta en el navegador de su computadora. Cuando suelta una nómina o un expediente de candidatura, es el procesador de su puesto el que lo une, lo censura o lo protege: ningún archivo sale de su dispositivo, y ningún servidor de VellumPDF interviene en la operación. El detalle técnico completo figura en nuestra página',
      privacyLinkPre: '',
      privacyLinkLabel: 'Privacidad',
    },
    proof: {
      heading: 'La prueba en diez segundos',
      intro: '¿No le apetece confiar solo en nuestra palabra? Compruébelo usted mismo, sin necesitar ningún conocimiento técnico.',
      step1Pre: 'Abra las herramientas de desarrollo de su navegador (tecla',
      step1Post: ').',
      step2Pre: 'Haga clic en la pestaña',
      step2Tab: 'Red',
      step2Post: '(o «Network»).',
      step3: 'Procese una nómina o un certificado de trabajo con cualquier herramienta de VellumPDF.',
      step4Pre: 'Compruebe',
      step4Post:
        'que ninguna solicitud sale con su archivo — la lista permanece muda durante todo el procesamiento.',
    },
    gestes: {
      eyebrow: 'Las tareas del día a día',
      title: 'Seis tareas de RR. HH. que ya realiza, quedándose en su equipo.',
      items: [
        {
          title: 'Censurar un expediente antes de transmitirlo',
          body: 'Oculte un número AVS (seguro social suizo), una dirección o una observación confidencial antes de hacer circular un expediente internamente: el texto se destruye, no se limita a cubrirse con una banda negra.',
        },
        {
          title: 'Corregir un error en un certificado de trabajo',
          body: 'Una fecha, un cargo, una errata: corrija directamente el texto ya presente en el PDF, sin volver a pedirle a nadie el documento original.',
        },
        {
          title: 'Dividir un lote de nóminas',
          body: 'Un único PDF mensual se convierte en tantos documentos individuales como colaboradores, listos para distribuirse o archivarse por separado.',
        },
        {
          title: 'Proteger un envío sensible',
          body: 'Cifre con una contraseña cualquier documento destinado a salir del departamento: procedimiento disciplinario, expediente de candidatura, correspondencia de RR. HH.',
        },
        {
          title: 'Añadir una marca de agua «copia»',
          body: 'Marque visualmente un documento transmitido a título informativo, para que nunca se confunda con el original firmado que da fe.',
        },
        {
          title: 'Componer un expediente de candidatura',
          body: 'CV, carta de presentación, diplomas, referencias: reúna varios archivos en un único PDF ordenado antes de transmitirlo a selección de personal.',
        },
      ],
    },
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      intro: 'Por honestidad hacia su departamento, más vale ser claros sobre los límites.',
      items: [
        'VellumPDF no ofrece ningún asesoramiento jurídico y no sustituye ni a su servicio legal ni a su asesoría en cuestiones de derecho laboral.',
        'VellumPDF no es ni una certificación oficial ni un sello de conformidad: es una herramienta de procesamiento de documentos.',
        'VellumPDF no sustituye su registro de actividades de tratamiento ni su análisis de riesgos; simplifica una línea de este, no todas.',
        'VellumPDF no lee el contenido de sus documentos: le corresponde a usted detectar lo que debe censurarse, protegerse o corregirse.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Para su departamento de RR. HH.',
      body: 'VellumPDF Cabinet añade lo que exige un uso profesional: un certificado escrito para adjuntar a su registro de tratamiento, una versión instalable en su red interna sin depender de internet, y un soporte por escrito en caso de duda. Las herramientas siguen siendo gratuitas; es este entorno el que se factura.',
      ctaTarifs: 'Ver las tarifas',
      ctaAttestation: 'Generar una ficha de tratamiento',
    },
    mesh: {
      pre: '¿Su organización también gestiona expedientes médicos? Vea la página',
      linkLabel: 'Consultas médicas y aseguradoras',
    },
  },
  pt: {
    badge: 'Recursos humanos e folha de pagamento',
    h1a: 'O dossiê de RH mais discreto',
    h1b: 'é aquele que não vai a lugar nenhum.',
    heroIntro:
      'Holerites, atestados de trabalho, dossiês de candidatura, processos disciplinares: o seu departamento de RH lida diariamente com alguns dos dados mais pessoais da empresa. O VellumPDF processa esses documentos diretamente no navegador do seu posto, sem nunca fazê-los passar por um servidor de terceiros.',
    problem: {
      eyebrow: 'O problema',
      title: 'O que acontece, sem que ninguém perceba.',
      p1: 'Quando um departamento de RH precisa juntar dois arquivos, retirar uma página ou comprimir um holerite antes de enviá-lo, o reflexo mais comum é abrir a primeira suíte de PDF que aparece on-line. O documento é então enviado aos servidores desse fornecedor durante o processamento — servidores muitas vezes hospedados fora da Suíça, às vezes fora da Europa, sem que ninguém no RH esteja realmente ciente disso.',
      p2: 'Essa etapa, aparentemente inofensiva, constitui um tratamento de dados por um terceiro: o fornecedor recebe, durante um cálculo, o conteúdo de um holerite, de um atestado de ausência ou de um processo disciplinar. Essa transferência deveria, em princípio, constar no registro de atividades de tratamento da empresa, com o contrato de suboperador correspondente — uma formalidade em que poucos departamentos de RH pensam ao clicar em «converter».',
    },
    change: {
      eyebrow: 'O que o VellumPDF muda',
      title: 'O processamento acontece no seu computador, não em outro lugar.',
      body: 'Cada ferramenta do VellumPDF é executada no navegador do seu computador. Quando você solta um holerite ou um dossiê de candidatura, é o processador do seu posto que o junta, oculta ou protege: nenhum arquivo sai do seu dispositivo, e nenhum servidor do VellumPDF participa da operação. O detalhe técnico completo está na nossa página',
      privacyLinkPre: '',
      privacyLinkLabel: 'Privacidade',
    },
    proof: {
      heading: 'A prova em dez segundos',
      intro: 'Não quer confiar apenas na nossa palavra? Verifique você mesmo, sem precisar de nenhum conhecimento técnico.',
      step1Pre: 'Abra as ferramentas de desenvolvedor do seu navegador (tecla',
      step1Post: ').',
      step2Pre: 'Clique na aba',
      step2Tab: 'Rede',
      step2Post: '(ou «Network»).',
      step3: 'Processe um holerite ou um atestado de trabalho com qualquer ferramenta do VellumPDF.',
      step4Pre: 'Verifique',
      step4Post:
        'que nenhuma requisição sai com o seu arquivo — a lista permanece muda durante todo o processamento.',
    },
    gestes: {
      eyebrow: 'As tarefas do dia a dia',
      title: 'Seis tarefas de RH que você já faz, sem sair do seu computador.',
      items: [
        {
          title: 'Ocultar um dossiê antes de transmiti-lo',
          body: 'Esconda um número AVS (previdência social suíça), um endereço ou uma observação confidencial antes de fazer um dossiê circular internamente: o texto é destruído, não apenas coberto por uma faixa preta.',
        },
        {
          title: 'Corrigir um erro em um atestado de trabalho',
          body: 'Uma data, um cargo, um erro de digitação: corrija diretamente o texto já presente no PDF, sem pedir de novo o documento original a ninguém.',
        },
        {
          title: 'Dividir um lote de holerites',
          body: 'Um único PDF mensal vira tantos documentos individuais quantos forem os colaboradores, prontos para distribuir ou arquivar separadamente.',
        },
        {
          title: 'Proteger um envio sensível',
          body: 'Criptografe com senha qualquer documento destinado a sair do departamento: processo disciplinar, dossiê de candidatura, correspondência de RH.',
        },
        {
          title: 'Acrescentar uma marca d’água «cópia»',
          body: 'Marque visualmente um documento transmitido a título informativo, para que nunca seja confundido com o original assinado que faz prova.',
        },
        {
          title: 'Montar um dossiê de candidatura',
          body: 'Currículo, carta de apresentação, diplomas, referências: reúna vários arquivos em um único PDF organizado antes de transmiti-lo ao recrutamento.',
        },
      ],
    },
    notDo: {
      heading: 'O que o VellumPDF não faz',
      intro: 'Por honestidade com o seu departamento, é melhor ser claro sobre os limites.',
      items: [
        'O VellumPDF não oferece nenhum aconselhamento jurídico e não substitui nem o seu departamento jurídico nem a sua fiduciária em questões de direito do trabalho.',
        'O VellumPDF não é nem uma certificação oficial nem um selo de conformidade: é uma ferramenta de processamento de documentos.',
        'O VellumPDF não substitui o seu registro de atividades de tratamento nem a sua análise de riscos; ele simplifica uma linha, não todas.',
        'O VellumPDF não lê o conteúdo dos seus documentos: cabe a você identificar o que deve ser ocultado, protegido ou corrigido.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Para o seu departamento de RH',
      body: 'O VellumPDF Cabinet acrescenta o que um uso profissional exige: uma declaração escrita para anexar ao seu registro de tratamentos, uma versão instalável na sua rede interna sem depender da internet e um suporte por escrito em caso de dúvida. As ferramentas continuam gratuitas; é esse enquadramento que é cobrado.',
      ctaTarifs: 'Ver os preços',
      ctaAttestation: 'Gerar uma ficha de tratamento',
    },
    mesh: {
      pre: 'A sua organização também lida com prontuários médicos? Veja a página',
      linkLabel: 'Consultórios médicos e seguradoras',
    },
  },
  hi: {
    badge: 'मानव संसाधन और पेरोल',
    h1a: 'सबसे चुपचाप एचआर फ़ाइल',
    h1b: 'वह है जो कहीं नहीं जाती।',
    heroIntro:
      'वेतन पर्चियाँ, कार्य प्रमाण पत्र, आवेदन फ़ाइलें, अनुशासनात्मक कार्यवाहियाँ: आपका एचआर विभाग हर दिन कंपनी के सबसे निजी डेटा में से कुछ सँभालता है। VellumPDF इन दस्तावेज़ों को सीधे आपके कार्य-केंद्र के ब्राउज़र में प्रोसेस करता है, उन्हें किसी तीसरे पक्ष के सर्वर से कभी गुज़ारे बिना।',
    problem: {
      eyebrow: 'समस्या',
      title: 'जो होता है, और किसी का ध्यान नहीं जाता।',
      p1: 'जब किसी एचआर विभाग को दो फ़ाइलें मर्ज करनी हों, कोई पृष्ठ हटाना हो या भेजने से पहले वेतन पर्ची कंप्रेस करनी हो, तो सबसे आम आदत ऑनलाइन मिल गया पहला PDF सूट खोल लेने की है। दस्तावेज़ तब प्रोसेसिंग के समय के लिए उस सेवा-प्रदाता के सर्वरों पर अपलोड हो जाता है — सर्वर जो अक्सर स्विट्ज़रलैंड के बाहर, कभी-कभी यूरोप के बाहर होते हैं, बिना एचआर विभाग में किसी को सचमुच इसकी जानकारी हुए।',
      p2: 'यह चरण, देखने में मामूली, तीसरे पक्ष द्वारा डेटा की प्रोसेसिंग है: सेवा-प्रदाता को एक गणना के लिए वेतन पर्ची, अनुपस्थिति प्रमाण पत्र या अनुशासनात्मक फ़ाइल की सामग्री मिलती है। ऐसे ट्रांसफ़र को सिद्धांत रूप में कंपनी के प्रोसेसिंग गतिविधियों के रजिस्टर में दिखना चाहिए, साथ में उप-ठेके का अनुबंध — एक औपचारिकता जिसके बारे में “कन्वर्ट” पर क्लिक करते समय बहुत कम एचआर विभाग सोचते हैं।',
    },
    change: {
      eyebrow: 'VellumPDF क्या बदलता है',
      title: 'प्रोसेसिंग आपके यहाँ होती है, कहीं और नहीं।',
      body: 'VellumPDF का हर टूल आपके कंप्यूटर के ब्राउज़र में चलता है। जब आप कोई वेतन पर्ची या आवेदन फ़ाइल डालते हैं, तो आपके कार्य-केंद्र का प्रोसेसर उसे मर्ज, रिडैक्ट या सुरक्षित करता है: कोई फ़ाइल आपके डिवाइस से बाहर नहीं जाती, और कोई VellumPDF सर्वर इस क्रिया में शामिल नहीं होता। पूरा तकनीकी ब्यौरा हमारे इस पृष्ठ पर है:',
      privacyLinkPre: '',
      privacyLinkLabel: 'गोपनीयता',
    },
    proof: {
      heading: 'दस सेकंड में सबूत',
      intro: 'हमारी बात पर यक़ीन नहीं करना चाहते? खुद जाँच लें, किसी तकनीकी जानकारी की ज़रूरत नहीं।',
      step1Pre: 'अपने ब्राउज़र के डेवलपर टूल खोलें (कुंजी',
      step1Post: ')।',
      step2Pre: 'यह टैब खोलें:',
      step2Tab: 'Network',
      step2Post: '(या “नेटवर्क”)।',
      step3: 'VellumPDF के किसी भी टूल से कोई वेतन पर्ची या कार्य प्रमाण पत्र प्रोसेस करें।',
      step4Pre: 'ध्यान दें',
      step4Post:
        'कि आपकी फ़ाइल के साथ कोई अनुरोध नहीं जाता — पूरी प्रोसेसिंग के दौरान सूची खाली रहती है।',
    },
    gestes: {
      eyebrow: 'रोज़मर्रा के काम',
      title: 'छह एचआर काम जो आप पहले से करते हैं, अपने यहाँ रहकर।',
      items: [
        {
          title: 'भेजने से पहले फ़ाइल रिडैक्ट करना',
          body: 'किसी फ़ाइल को अंदर घुमाने से पहले AVS नंबर, पता या कोई गोपनीय टिप्पणी छिपाएँ: टेक्स्ट नष्ट होता है, सिर्फ़ काली पट्टी से नहीं ढका जाता।',
        },
        {
          title: 'कार्य प्रमाण पत्र की गलती सुधारना',
          body: 'कोई तारीख़, पद का नाम, कोई टाइपो: PDF में पहले से मौजूद टेक्स्ट को सीधे सुधारें, किसी से मूल दस्तावेज़ दोबारा माँगे बिना।',
        },
        {
          title: 'वेतन पर्चियों के बैच को बाँटना',
          body: 'एक मासिक PDF उतने अलग-अलग दस्तावेज़ बन जाती है जितने कर्मचारी हैं, बाँटने या अलग से संग्रहित करने के लिए तैयार।',
        },
        {
          title: 'संवेदनशील भेजी जाने वाली चीज़ सुरक्षित करना',
          body: 'विभाग से बाहर जाने वाले हर दस्तावेज़ को पासवर्ड से एन्क्रिप्ट करें: अनुशासनात्मक कार्यवाही, आवेदन फ़ाइल, एचआर पत्र।',
        },
        {
          title: '“प्रति” वॉटरमार्क लगाना',
          body: 'जानकारी के लिए भेजे गए दस्तावेज़ को दिखने में चिह्नित करें, ताकि उसे कभी उस हस्ताक्षरित मूल से न मिलाया जाए जो प्रमाण है।',
        },
        {
          title: 'आवेदन फ़ाइल जोड़ना',
          body: 'सीवी, कवर लेटर, डिग्रियाँ, संदर्भ: भर्ती टीम को भेजने से पहले कई फ़ाइलों को एक ही क्रमबद्ध PDF में जोड़ें।',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      intro: 'आपके विभाग के प्रति ईमानदारी के नाते, सीमाओं को साफ़ बता देना बेहतर है।',
      items: [
        'VellumPDF कोई क़ानूनी सलाह नहीं देता और श्रम क़ानून के सवालों पर न आपके क़ानूनी विभाग की जगह लेता है न आपकी फ़िडुशियरी की।',
        'VellumPDF न कोई आधिकारिक प्रमाणन है न अनुपालन का कोई लेबल: यह दस्तावेज़ प्रोसेसिंग का एक टूल है।',
        'VellumPDF आपके प्रोसेसिंग गतिविधियों के रजिस्टर या आपके जोखिम-विश्लेषण की जगह नहीं लेता; वह उसकी एक पंक्ति सरल करता है, सारी नहीं।',
        'VellumPDF आपके दस्तावेज़ों की सामग्री नहीं पढ़ता: क्या रिडैक्ट, सुरक्षित या सुधारना है, यह पहचानना आपका काम है।',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'आपके एचआर विभाग के लिए।',
      body: 'VellumPDF Cabinet वह जोड़ता है जो पेशेवर इस्तेमाल माँगता है: आपके प्रोसेसिंग रजिस्टर के साथ लगाने के लिए एक लिखित सत्यापन पत्र, इंटरनेट पर निर्भर हुए बिना आपके आंतरिक नेटवर्क पर इंस्टॉल होने वाला संस्करण, और किसी सवाल के लिए लिखित सहायता। टूल मुफ़्त रहते हैं; यही वातावरण है जिसका शुल्क लिया जाता है।',
      ctaTarifs: 'कीमतें देखें',
      ctaAttestation: 'प्रोसेसिंग पत्र बनाएँ',
    },
    mesh: {
      pre: 'क्या आपकी संस्था चिकित्सा फ़ाइलें भी सँभालती है? पृष्ठ देखें',
      linkLabel: 'चिकित्सा क्लिनिक और बीमा',
    },
  },
  ar: {
    badge: 'الموارد البشرية والرواتب',
    h1a: 'أكثر ملف موارد بشرية سرّية',
    h1b: 'هو الذي لا يذهب إلى أي مكان.',
    heroIntro:
      'كشوف الرواتب، وشهادات العمل، وملفات الترشح، والإجراءات التأديبية: يتعامل قسم الموارد البشرية لديك كل يوم مع بعض أكثر بيانات المؤسسة شخصية. ويعالج VellumPDF هذه المستندات مباشرة في متصفح محطتك، دون أن يمررها أبدًا عبر خادم تابع لطرف ثالث.',
    problem: {
      eyebrow: 'المشكلة',
      title: 'ما يحدث دون أن يلاحظه أحد.',
      p1: 'عندما يحتاج قسم الموارد البشرية إلى دمج ملفين أو حذف صفحة أو ضغط كشف راتب قبل إرساله، يكون رد الفعل الأكثر شيوعًا هو فتح أول حزمة PDF تُوجد على الإنترنت. فيُرفع المستند إلى خوادم هذا المزوّد طوال مدة المعالجة — وهي خوادم تُستضاف غالبًا خارج سويسرا، وأحيانًا خارج أوروبا، دون أن يكون أحد في قسم الموارد البشرية على علم حقيقي بذلك.',
      p2: 'وهذه الخطوة، البريئة في ظاهرها، تُعدّ معالجة بيانات من قبل طرف ثالث: إذ يتلقى المزوّد، لمدة عملية حسابية، محتوى كشف راتب أو شهادة غياب أو ملف تأديبي. ومن حيث المبدأ، ينبغي أن يظهر هذا النقل في سجل أنشطة المعالجة للمؤسسة، مع عقد المعالجة من الباطن المصاحب له — وهو إجراء شكلي لا يفكر فيه إلا القليل من أقسام الموارد البشرية لحظة النقر على «تحويل».',
    },
    change: {
      eyebrow: 'ما الذي يغيّره VellumPDF',
      title: 'تجري المعالجة عندك، لا في مكان آخر.',
      body: 'تعمل كل أداة في VellumPDF داخل متصفح حاسوبك. وعندما تفلت كشف راتب أو ملف ترشح، فإن معالج محطتك هو الذي يدمجه أو يسوّده أو يحميه: لا يغادر أي ملف جهازك، ولا يتدخل أي خادم لـ VellumPDF في العملية. والتفاصيل التقنية الكاملة في صفحتنا',
      privacyLinkPre: '',
      privacyLinkLabel: 'الخصوصية',
    },
    proof: {
      heading: 'الدليل في عشر ثوانٍ',
      intro: 'لا ترغب في تصديقنا على كلامنا؟ تحقق بنفسك، دون أي كفاءة تقنية.',
      step1Pre: 'افتح أدوات المطوّر في متصفحك (المفتاح',
      step1Post: ').',
      step2Pre: 'انقر على علامة التبويب',
      step2Tab: 'الشبكة',
      step2Post: '(أو «Network»).',
      step3: 'عالج كشف راتب أو شهادة عمل بأي أداة من أدوات VellumPDF.',
      step4Pre: 'لاحظ',
      step4Post:
        'أنه لا يخرج أي طلب يحمل ملفك — تبقى القائمة صامتة طوال المعالجة.',
    },
    gestes: {
      eyebrow: 'عمليات الحياة اليومية',
      title: 'ست مهام للموارد البشرية تنجزها بالفعل، وأنت في مكانك.',
      items: [
        {
          title: 'تسويد ملف قبل إرساله',
          body: 'أخفِ رقم AVS أو عنوانًا أو ملاحظة سرية قبل تداول ملف داخليًا: فيُتلَف النص، ولا يُغطّى فحسب بشريط أسود.',
        },
        {
          title: 'تصحيح خطأ في شهادة عمل',
          body: 'تاريخ أو مسمى وظيفي أو خطأ مطبعي: صحّح النص الموجود أصلًا في ملف PDF مباشرة، دون أن تطلب المستند الأصلي من أحد.',
        },
        {
          title: 'تقسيم دفعة كشوف رواتب',
          body: 'يصبح ملف PDF شهري واحد بعدد المستندات الفردية بقدر عدد الموظفين، جاهزة للتوزيع أو الأرشفة كل على حدة.',
        },
        {
          title: 'حماية إرسال حساس',
          body: 'شفّر بكلمة مرور كل مستند معدّ لمغادرة القسم: إجراء تأديبي أو ملف ترشح أو رسالة موارد بشرية.',
        },
        {
          title: 'وضع علامة مائية «نسخة»',
          body: 'ضع علامة بصرية على مستند مُرسَل للإعلام، حتى لا يُخلط أبدًا بالأصل الموقَّع الذي له الحجية.',
        },
        {
          title: 'تجميع ملف ترشح',
          body: 'السيرة الذاتية ورسالة التحفيز والشهادات والمراجع: اجمع عدة ملفات في ملف PDF واحد مرتب قبل إرساله إلى التوظيف.',
        },
      ],
    },
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      intro: 'أمانةً تجاه قسمك، من الأفضل أن نوضح الحدود.',
      items: [
        'لا يقدّم VellumPDF أي مشورة قانونية، ولا يحل محل قسمك القانوني ولا شركتك المالية في مسائل قانون العمل.',
        'VellumPDF ليس شهادة رسمية ولا علامة امتثال: إنه أداة لمعالجة المستندات.',
        'لا يحل VellumPDF محل سجل أنشطة المعالجة لديك ولا تحليل المخاطر؛ بل يبسّط سطرًا واحدًا منه، لا كل السطور.',
        'لا يقرأ VellumPDF محتوى مستنداتك: فعليك أنت أن تحدد ما يجب تسويده أو حمايته أو تصحيحه.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'لقسم الموارد البشرية لديك.',
      body: 'يضيف VellumPDF Cabinet ما يتطلبه الاستخدام المهني: شهادة مكتوبة تُرفق بسجل المعالجة لديك، ونسخة قابلة للتثبيت على شبكتك الداخلية دون الاعتماد على الإنترنت، ودعمًا مكتوبًا عند أي سؤال. وتبقى الأدوات مجانية؛ وهذه البيئة هي ما يُفوتَر.',
      ctaTarifs: 'عرض الأسعار',
      ctaAttestation: 'إنشاء ورقة معالجة',
    },
    mesh: {
      pre: 'هل تدير مؤسستك أيضًا ملفات طبية؟ راجع صفحة',
      linkLabel: 'العيادات الطبية وشركات التأمين',
    },
  },
  th: {
    badge: 'ทรัพยากรบุคคลและเงินเดือน',
    h1a: 'แฟ้มบุคคลที่เงียบที่สุด',
    h1b: 'คือแฟ้มที่ไม่ถูกส่งไปที่ไหนเลย',
    heroIntro:
      'สลิปเงินเดือน หนังสือรับรองการทำงาน แฟ้มใบสมัคร ขั้นตอนทางวินัย ฝ่ายบุคคลของคุณจัดการข้อมูลที่เป็นส่วนตัวที่สุดของบริษัทอยู่ทุกวัน VellumPDF ประมวลผลเอกสารเหล่านี้โดยตรงในเบราว์เซอร์ของเครื่องคุณ โดยไม่ผ่านเซิร์ฟเวอร์ของบุคคลที่สามเลย',
    problem: {
      eyebrow: 'ปัญหา',
      title: 'สิ่งที่เกิดขึ้นโดยไม่มีใครสังเกต',
      p1: 'เมื่อฝ่ายบุคคลต้องรวมสองไฟล์ ลบหนึ่งหน้า หรือบีบอัดสลิปเงินเดือนก่อนส่ง ปฏิกิริยาแรกที่พบบ่อยที่สุดคือเปิดชุดเครื่องมือ PDF ตัวแรกที่หาเจอบนอินเทอร์เน็ต เอกสารจึงถูกอัปโหลดไปยังเซิร์ฟเวอร์ของผู้ให้บริการรายนั้นตลอดเวลาที่ประมวลผล ซึ่งเซิร์ฟเวอร์มักโฮสต์อยู่นอกสวิตเซอร์แลนด์ บางครั้งนอกยุโรป โดยไม่มีใครในฝ่ายบุคคลทราบจริง ๆ',
      p2: 'ขั้นตอนนี้ที่ดูไม่มีพิษภัยถือเป็นการประมวลผลข้อมูลโดยบุคคลที่สาม ผู้ให้บริการได้รับเนื้อหาของสลิปเงินเดือน ใบรับรองการลา หรือแฟ้มทางวินัยตลอดเวลาที่คำนวณ การโอนเช่นนี้โดยหลักการต้องปรากฏในทะเบียนบันทึกกิจกรรมการประมวลผลของบริษัท พร้อมสัญญาจ้างช่วงที่เกี่ยวข้อง ซึ่งเป็นขั้นตอนที่ฝ่ายบุคคลไม่กี่แห่งนึกถึงในเวลาที่คลิก “แปลง”',
    },
    change: {
      eyebrow: 'สิ่งที่ VellumPDF เปลี่ยน',
      title: 'การประมวลผลเกิดขึ้นที่บ้านคุณ ไม่ใช่ที่อื่น',
      body: 'ทุกเครื่องมือของ VellumPDF ทำงานในเบราว์เซอร์ของคอมพิวเตอร์คุณ เมื่อคุณวางสลิปเงินเดือนหรือแฟ้มใบสมัคร โปรเซสเซอร์ของเครื่องคุณเป็นผู้รวม ปกปิดข้อมูล หรือป้องกัน ไม่มีไฟล์ใดออกจากอุปกรณ์ของคุณ และไม่มีเซิร์ฟเวอร์ของ VellumPDF เข้ามาเกี่ยวข้องกับการดำเนินการนี้ รายละเอียดทางเทคนิคทั้งหมดอยู่ในหน้า',
      privacyLinkPre: '',
      privacyLinkLabel: 'ความเป็นส่วนตัว',
    },
    proof: {
      heading: 'พิสูจน์ได้ในสิบวินาที',
      intro: 'ไม่อยากเชื่อเราง่าย ๆ ใช่ไหม ตรวจสอบด้วยตัวคุณเองได้ ไม่ต้องมีทักษะทางเทคนิค',
      step1Pre: 'เปิดเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์ของคุณ (กดปุ่ม',
      step1Post: ')',
      step2Pre: 'คลิกที่แท็บ',
      step2Tab: 'Network',
      step2Post: '(ในบางเบราว์เซอร์แสดงเป็น “เครือข่าย”)',
      step3: 'ประมวลผลสลิปเงินเดือนหรือหนังสือรับรองการทำงานด้วยเครื่องมือใดก็ได้ของ VellumPDF',
      step4Pre: 'สังเกตว่า',
      step4Post:
        'ไม่มีคำขอใดออกไปพร้อมกับไฟล์ของคุณ รายการยังคงว่างเปล่าตลอดการประมวลผล',
    },
    gestes: {
      eyebrow: 'งานที่ทำทุกวัน',
      title: 'งานฝ่ายบุคคลหกอย่างที่คุณทำอยู่แล้ว โดยไม่ต้องออกจากที่ของคุณ',
      items: [
        {
          title: 'ปกปิดข้อมูลในแฟ้มก่อนส่ง',
          body: 'ปกปิดเลข AVS ที่อยู่ หรือหมายเหตุลับ ก่อนเผยแพร่แฟ้มภายใน ข้อความถูกทำลาย ไม่ใช่เพียงถูกปิดทับด้วยแถบสีดำ',
        },
        {
          title: 'แก้ข้อผิดพลาดในหนังสือรับรองการทำงาน',
          body: 'วันที่ ชื่อตำแหน่ง ตัวสะกดผิด แก้ข้อความที่มีอยู่ใน PDF ได้โดยตรง โดยไม่ต้องขอเอกสารต้นฉบับจากใคร',
        },
        {
          title: 'แยกสลิปเงินเดือนที่รวมกันเป็นชุด',
          body: 'PDF รายเดือนไฟล์เดียวกลายเป็นเอกสารรายบุคคลตามจำนวนพนักงาน พร้อมแจกจ่ายหรือเก็บถาวรแยกกัน',
        },
        {
          title: 'ป้องกันการส่งเอกสารที่ละเอียดอ่อน',
          body: 'เข้ารหัสด้วยรหัสผ่านทุกเอกสารที่จะออกจากแผนก เช่น ขั้นตอนทางวินัย แฟ้มใบสมัคร จดหมายฝ่ายบุคคล',
        },
        {
          title: 'ประทับลายน้ำ “สำเนา”',
          body: 'ทำเครื่องหมายให้เห็นชัดบนเอกสารที่ส่งเพื่อทราบ เพื่อไม่ให้สับสนกับต้นฉบับที่ลงนามซึ่งเป็นหลักฐาน',
        },
        {
          title: 'ประกอบแฟ้มใบสมัคร',
          body: 'CV จดหมายแสดงเจตจำนง ประกาศนียบัตร ผู้รับรอง รวมหลายไฟล์เป็น PDF เดียวที่เรียงลำดับแล้วก่อนส่งให้ฝ่ายสรรหา',
        },
      ],
    },
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      intro: 'เพื่อความซื่อตรงต่อแผนกของคุณ ขอบอกข้อจำกัดให้ชัดเจน',
      items: [
        'VellumPDF ไม่ให้คำปรึกษาทางกฎหมาย และไม่ได้มาแทนฝ่ายกฎหมายหรือสำนักงานบัญชีของคุณในเรื่องกฎหมายแรงงาน',
        'VellumPDF ไม่ใช่การรับรองอย่างเป็นทางการหรือเครื่องหมายแสดงความสอดคล้อง แต่เป็นเครื่องมือประมวลผลเอกสาร',
        'VellumPDF ไม่ได้มาแทนทะเบียนบันทึกกิจกรรมการประมวลผลหรือการวิเคราะห์ความเสี่ยงของคุณ แต่ช่วยลดไปหนึ่งบรรทัด ไม่ใช่ทุกบรรทัด',
        'VellumPDF ไม่อ่านเนื้อหาของเอกสารของคุณ คุณเป็นผู้ระบุเองว่าสิ่งใดต้องปกปิด ป้องกัน หรือแก้ไข',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'สำหรับฝ่ายบุคคลของคุณ',
      body: 'VellumPDF Cabinet เพิ่มสิ่งที่การใช้งานเชิงวิชาชีพต้องการ ได้แก่ ใบรับรองเป็นลายลักษณ์อักษรที่แนบกับทะเบียนการประมวลผลของคุณ เวอร์ชันที่ติดตั้งบนเครือข่ายภายในโดยไม่ต้องพึ่งอินเทอร์เน็ต และการสนับสนุนเป็นลายลักษณ์อักษรเมื่อมีคำถาม เครื่องมือยังคงฟรี สิ่งที่เรียกเก็บเงินคือสภาพแวดล้อมนี้',
      ctaTarifs: 'ดูราคา',
      ctaAttestation: 'สร้างเอกสารบันทึกการประมวลผล',
    },
    mesh: {
      pre: 'องค์กรของคุณจัดการแฟ้มทางการแพทย์ด้วยหรือไม่ ดูหน้า',
      linkLabel: 'คลินิกและบริษัทประกัน',
    },
  },
  ja: {
    badge: '人事と給与計算',
    h1a: 'もっとも慎重に扱える人事書類は、',
    h1b: 'どこにも出ていかないものです。',
    heroIntro:
      '給与明細、在職証明書、応募書類、懲戒の記録。人事部門は、毎日、会社の中でも特に個人的なデータを扱っています。VellumPDFは、これらの書類を、お使いの端末のブラウザー内で直接処理し、第三者のサーバーを一度も通しません。',
    problem: {
      eyebrow: '問題',
      title: '誰にも気づかれないまま、起きていること。',
      p1: '人事部門が、2つのファイルを結合したり、1ページを取り除いたり、送る前に給与明細を圧縮したりする必要があるとき、いちばんよくある反射的な行動は、オンラインで最初に見つかったPDFサービスを開くことです。すると、処理のあいだ、書類がその事業者のサーバーに送られます。そのサーバーは、スイス国外、ときにはヨーロッパ外でホスティングされていることが多く、人事部門の誰も、実際にはそれを把握していません。',
      p2: '一見無害なこの手順は、第三者によるデータ処理にあたります。事業者は、計算のあいだに、給与明細、欠勤の証明、懲戒の記録の中身を受け取るのです。この移転は、原則として、会社の処理活動の記録に、対応する再委託の契約とともに記載されるべきものです。「変換」をクリックするとき、これを思い浮かべる人事部門は、ほとんどありません。',
    },
    change: {
      eyebrow: 'VellumPDFが変えること',
      title: '処理は、他の場所ではなく、あなたのパソコンで行われます。',
      body: 'VellumPDFの各ツールは、お使いのパソコンのブラウザー内で実行されます。給与明細や応募書類をドロップすると、作業用端末のプロセッサーが、それを結合し、墨消しし、保護します。ファイルがデバイスの外に出ることはなく、VellumPDFのサーバーが、この操作に関わることもありません。詳しい技術的な内容は、次のページに記載しています：',
      privacyLinkPre: '',
      privacyLinkLabel: 'プライバシー',
    },
    proof: {
      heading: '10秒でわかる証拠',
      intro: '当社の言葉だけを信じたくないですか？ ご自身で確かめてください。技術的な知識は要りません。',
      step1Pre: 'お使いのブラウザーの開発者ツールを開きます（キー：',
      step1Post: '）。',
      step2Pre: '次のタブをクリックします：',
      step2Tab: 'ネットワーク',
      step2Post: '（英語表示では「Network」）。',
      step3: 'VellumPDFの任意のツールで、給与明細や在職証明書を処理します。',
      step4Pre: '確認します：',
      step4Post:
        'ファイルを含むリクエストが、1つも送信されていません。処理のあいだ、一覧はずっと静かなままです。',
    },
    gestes: {
      eyebrow: '日常の作業',
      title: 'すでに行っている6つの人事の作業を、パソコンの外に出さずに。',
      items: [
        {
          title: '送付する前に、書類を墨消しする',
          body: 'AVS番号（スイスの社会保険番号）、住所、機密のメモを、書類を社内で回す前に隠します。テキストは、黒い帯で覆うだけでなく、消去されます。',
        },
        {
          title: '在職証明書の誤りを直す',
          body: '日付、役職、誤字。PDFにすでにあるテキストを、そのまま直接修正します。元の書類を、誰かにもう一度頼む必要はありません。',
        },
        {
          title: '給与明細の束を分割する',
          body: '月ごとの1つのPDFが、従業員の数だけの個別のドキュメントになり、配布も保管も、別々にできる状態になります。',
        },
        {
          title: '機密性の高い送付を保護する',
          body: '部門の外に出る書類（懲戒の記録、応募書類、人事の書簡）は、すべてパスワードで暗号化します。',
        },
        {
          title: '「コピー」の透かしを入れる',
          body: '参考として渡す書類に、見てわかる印を付け、証拠力のある署名入りの原本と、決して混同されないようにします。',
        },
        {
          title: '応募書類一式を作成する',
          body: '履歴書、志望動機書、卒業証書、推薦状。採用担当に渡す前に、複数のファイルを、整理された1つのPDFにまとめます。',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDFにできないこと',
      intro: '人事部門に誠実であるために、限界ははっきり述べておくのがよいでしょう。',
      items: [
        'VellumPDFは、法律の助言を提供せず、貴社の法務部門や、労働法についての会計事務所の代わりにもなりません。',
        'VellumPDFは、公式の認証でも、適合のラベルでもありません。ドキュメントを処理するツールです。',
        'VellumPDFは、処理活動の記録や、リスク分析の代わりにはなりません。簡素にするのは1行であって、すべてではありません。',
        'VellumPDFは、書類の内容を読みません。何を隠し、保護し、直すべきかを見極めるのは、あなたです。',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: '貴社の人事部門のために',
      body: 'VellumPDF Cabinetは、業務での利用に必要なものを加えます。処理記録に添付できる書面の宣言書、インターネットに依存せず社内ネットワークにインストールできる版、疑問が生じたときの書面でのサポートです。ツールは、これまでどおり無料です。料金をいただくのは、この枠組みの部分です。',
      ctaTarifs: '料金を見る',
      ctaAttestation: '処理記録の資料を作成',
    },
    mesh: {
      pre: '貴組織では、診療記録も扱っていますか？ こちらのページをご覧ください：',
      linkLabel: '医療機関と保険会社',
    },
  },
  uk: {
    badge: 'Кадри та розрахунок заробітної плати',
    h1a: 'Найдискретніше кадрове досьє',
    h1b: 'це те, що нікуди не потрапляє.',
    heroIntro:
      'Розрахункові листки, довідки з місця роботи, досьє кандидатів, дисциплінарні справи: Ваш відділ кадрів щодня має справу з одними з найособистіших даних підприємства. VellumPDF обробляє ці документи безпосередньо в браузері Вашого робочого місця, ніколи не пропускаючи їх через сервер третьої сторони.',
    problem: {
      eyebrow: 'Проблема',
      title: 'Що відбувається, коли ніхто цього не помічає.',
      p1: 'Коли відділу кадрів треба обʼєднати два файли, видалити сторінку чи стиснути розрахунковий листок перед надсиланням, найпоширеніший рефлекс — відкрити перший-ліпший онлайн-набір PDF-інструментів. Тоді документ під час обробки надсилається на сервери цього постачальника: сервери часто розміщені за межами Швейцарії, іноді за межами Європи, а в кадровій службі ніхто цього по-справжньому не усвідомлює.',
      p2: 'Цей на вигляд безневинний крок є обробкою даних третьою стороною: постачальник отримує під час обчислення вміст розрахункового листка, довідки про відсутність чи дисциплінарної справи. Це передавання в принципі слід вносити до реєстру діяльності з обробки даних підприємства разом із відповідним договором із субпідрядником, а про цю формальність мало хто з кадровиків думає, натискаючи «конвертувати».',
    },
    change: {
      eyebrow: 'Що змінює VellumPDF',
      title: 'Обробка відбувається на Вашому компʼютері, а не деінде.',
      body: 'Кожен інструмент VellumPDF виконується в браузері Вашого компʼютера. Коли Ви перетягуєте розрахунковий листок чи досьє кандидата, саме процесор Вашого робочого місця його обʼєднує, приховує дані в ньому чи захищає: жоден файл не залишає Вашого пристрою, і жоден сервер VellumPDF не бере участі в операції. Повний технічний опис наведено на нашій сторінці',
      privacyLinkPre: '',
      privacyLinkLabel: 'Конфіденційність',
    },
    proof: {
      heading: 'Доказ за десять секунд',
      intro: 'Не хочете довіряти лише нашому слову? Перевірте самі, жодних технічних знань не потрібно.',
      step1Pre: 'Відкрийте інструменти розробника у Вашому браузері (клавіша',
      step1Post: ').',
      step2Pre: 'Натисніть на вкладку',
      step2Tab: 'Мережа',
      step2Post: '(або «Network»).',
      step3: 'Обробіть розрахунковий листок чи довідку з місця роботи будь-яким інструментом VellumPDF.',
      step4Pre: 'Переконайтеся,',
      step4Post:
        'що жоден запит із Вашим файлом не виходить: список залишається німим протягом усієї обробки.',
    },
    gestes: {
      eyebrow: 'Щоденні завдання',
      title: 'Шість кадрових завдань, які Ви вже виконуєте, не виходячи зі свого компʼютера.',
      items: [
        {
          title: 'Приховати дані в досьє перед його передаванням',
          body: 'Приховайте номер AVS (швейцарське соціальне страхування), адресу чи конфіденційну примітку, перш ніж пускати досьє по внутрішньому колу: текст знищується, а не просто закривається чорною смугою.',
        },
        {
          title: 'Виправити помилку в довідці з місця роботи',
          body: 'Дата, посада, друкарська помилка: виправте безпосередньо текст, що вже є в PDF, не просячи ні в кого оригінал документа знову.',
        },
        {
          title: 'Розділити пачку розрахункових листків',
          body: 'Один місячний PDF стає стількома окремими документами, скільки є співробітників, готовими до роздачі чи архівування окремо.',
        },
        {
          title: 'Захистити чутливе відправлення',
          body: 'Зашифруйте паролем будь-який документ, призначений залишити відділ: дисциплінарну справу, досьє кандидата, кадрове листування.',
        },
        {
          title: 'Додати водяний знак «копія»',
          body: 'Візуально позначте документ, переданий для інформації, щоб його ніколи не сплутали з підписаним оригіналом, який має силу доказу.',
        },
        {
          title: 'Скласти досьє кандидата',
          body: 'Резюме, супровідний лист, дипломи, рекомендації: зберіть кілька файлів в один упорядкований PDF, перш ніж передавати його на підбір персоналу.',
        },
      ],
    },
    notDo: {
      heading: 'Чого VellumPDF не робить',
      intro: 'З чесності до Вашого відділу краще чітко сказати про межі.',
      items: [
        'VellumPDF не надає жодних юридичних консультацій і не замінює ні Ваш юридичний відділ, ні Вашу фідуціарну фірму в питаннях трудового права.',
        'VellumPDF не є ні офіційною сертифікацією, ні знаком відповідності: це інструмент обробки документів.',
        'VellumPDF не замінює Ваш реєстр діяльності з обробки даних і Ваш аналіз ризиків; він спрощує один рядок, а не всі.',
        'VellumPDF не читає вміст Ваших документів: Вам самим слід визначити, що треба приховати, захистити чи виправити.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Для Вашого відділу кадрів',
      body: 'VellumPDF Cabinet додає те, чого вимагає професійне використання: письмову довідку для додавання до Вашого реєстру обробки даних, версію для встановлення у Вашій внутрішній мережі без залежності від інтернету та письмову підтримку на випадок сумніву. Інструменти залишаються безкоштовними; платним є саме цей супровід.',
      ctaTarifs: 'Переглянути ціни',
      ctaAttestation: 'Створити довідку про обробку даних',
    },
    mesh: {
      pre: 'Ваша організація також працює з медичними картками? Перегляньте сторінку',
      linkLabel: 'Медичні кабінети та страхові компанії',
    },
  },
  ko: {
    badge: '인사 및 급여',
    h1a: '가장 은밀한 인사 서류는',
    h1b: '어디로도 가지 않는 서류입니다.',
    heroIntro:
      '급여명세서, 근무 증명서, 지원 서류, 징계 서류: 인사 부서는 매일 회사에서 가장 개인적인 데이터를 다룹니다. VellumPDF는 이 문서들을 업무용 컴퓨터의 브라우저에서 바로 처리하며, 제3자의 서버를 거치지 않습니다.',
    problem: {
      eyebrow: '문제',
      title: '아무도 모르는 사이에 일어나는 일.',
      p1: '인사 부서가 파일 두 개를 합치거나, 페이지를 빼거나, 급여명세서를 보내기 전에 압축해야 할 때 가장 흔한 반응은 온라인에서 처음 나오는 PDF 도구를 여는 것입니다. 그러면 문서는 처리되는 동안 그 공급업체의 서버로 전송됩니다. 그 서버는 스위스 밖, 때로는 유럽 밖에 호스팅되어 있는 경우가 많으며, 인사 부서의 누구도 이를 실제로 알지 못합니다.',
      p2: '겉보기에는 무해한 이 단계는 제3자에 의한 데이터 처리에 해당합니다. 공급업체는 계산하는 동안 급여명세서, 결근 증명서, 징계 서류의 내용을 받게 됩니다. 원칙적으로 이 전송은 회사의 처리 활동 기록부에, 해당하는 재수탁 계약과 함께 기재되어야 합니다. 「변환」을 클릭할 때 이를 떠올리는 인사 부서는 거의 없습니다.',
    },
    change: {
      eyebrow: 'VellumPDF가 바꾸는 것',
      title: '처리는 다른 곳이 아니라 사용자의 컴퓨터에서 이루어집니다.',
      body: 'VellumPDF의 모든 도구는 사용자 컴퓨터의 브라우저에서 실행됩니다. 급여명세서나 지원 서류를 놓으면 업무용 컴퓨터의 프로세서가 이를 병합하고, 가리고, 보호합니다. 어떤 파일도 기기 밖으로 나가지 않으며, VellumPDF의 어떤 서버도 이 작업에 참여하지 않습니다. 기술적인 전체 내용은 다음 페이지에서 확인하세요:',
      privacyLinkPre: '',
      privacyLinkLabel: '개인정보 보호',
    },
    proof: {
      heading: '10초 만에 확인하는 증거',
      intro: '저희 말만 믿고 싶지 않으신가요? 기술 지식 없이도 직접 확인해 보세요.',
      step1Pre: '브라우저의 개발자 도구를 여세요(키:',
      step1Post: ').',
      step2Pre: '다음 탭을 클릭하세요:',
      step2Tab: '네트워크',
      step2Post: '(또는 「Network」).',
      step3: 'VellumPDF의 아무 도구로 급여명세서나 근무 증명서를 처리하세요.',
      step4Pre: '확인하세요:',
      step4Post:
        '파일이 담긴 요청이 나가지 않으며, 처리하는 동안 목록은 내내 조용합니다.',
    },
    gestes: {
      eyebrow: '일상의 작업',
      title: '이미 하고 있는 인사 업무 여섯 가지, 컴퓨터를 떠나지 않고.',
      items: [
        {
          title: '전달하기 전에 서류의 민감 정보 가리기',
          body: '서류를 내부에 유통하기 전에 AVS 번호(스위스 사회보장 번호), 주소, 기밀 메모를 가리세요. 텍스트는 검은 띠로 덮이는 것이 아니라 파기됩니다.',
        },
        {
          title: '근무 증명서의 오류 바로잡기',
          body: '날짜, 직책, 오타: 누구에게도 원본 문서를 다시 요청하지 않고 PDF에 이미 있는 텍스트를 바로 수정하세요.',
        },
        {
          title: '급여명세서 묶음 나누기',
          body: '매달 하나로 나오는 PDF가 직원 수만큼의 개별 문서가 되어, 따로 배포하거나 보관할 수 있습니다.',
        },
        {
          title: '민감한 전송 보호하기',
          body: '징계 서류, 지원 서류, 인사 서신처럼 부서 밖으로 나갈 문서에는 비밀번호 암호화를 적용하세요.',
        },
        {
          title: '「사본」 워터마크 넣기',
          body: '참고용으로 전달하는 문서를 눈에 띄게 표시하여, 증거력을 갖는 서명된 원본과 혼동되지 않게 하세요.',
        },
        {
          title: '지원 서류 묶음 만들기',
          body: '이력서, 자기소개서, 학위증, 추천서: 채용 담당자에게 전달하기 전에 여러 파일을 정리된 PDF 하나로 모으세요.',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      intro: '부서를 위해 솔직하게, 한계를 분명히 밝히는 편이 낫습니다.',
      items: [
        'VellumPDF는 법률 자문을 제공하지 않으며, 노동법 사안에서 법무 부서나 회계 법인을 대신하지 않습니다.',
        'VellumPDF는 공식 인증도 적합성 마크도 아닙니다. 문서 처리 도구입니다.',
        'VellumPDF는 처리 활동 기록부나 위험 분석을 대신하지 않습니다. 한 줄을 단순하게 해 줄 뿐 모든 줄은 아닙니다.',
        'VellumPDF는 문서의 내용을 읽지 않습니다. 무엇을 가리고, 보호하고, 바로잡아야 하는지는 사용자가 직접 판단해야 합니다.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: '인사 부서를 위해',
      body: 'VellumPDF Cabinet은 업무용으로 필요한 것들을 더해 줍니다: 처리 기록부에 첨부할 서면 확인서, 인터넷에 의존하지 않는 내부 네트워크 설치 버전, 의문이 생겼을 때의 서면 지원입니다. 도구는 계속 무료이며, 비용이 청구되는 것은 이러한 틀입니다.',
      ctaTarifs: '요금 보기',
      ctaAttestation: '처리 확인서 만들기',
    },
    mesh: {
      pre: '조직에서 의료 기록도 다루시나요? 다음 페이지를 참고하세요:',
      linkLabel: '병의원 및 보험사',
    },
  },
  ru: {
    badge: 'Управление персоналом и расчёт зарплаты',
    h1a: 'Самое скрытное кадровое досье —',
    h1b: 'то, которое никуда не уходит.',
    heroIntro:
      'Расчётные листки, трудовые справки, досье кандидатов, дисциплинарные процедуры: ваш отдел кадров ежедневно работает с одними из самых личных данных предприятия. VellumPDF обрабатывает эти документы прямо в браузере вашего компьютера, ни разу не пропуская их через сторонний сервер.',
    problem: {
      eyebrow: 'Проблема',
      title: 'Что происходит, пока никто не замечает.',
      p1: 'Когда отделу кадров нужно объединить два файла, убрать страницу или сжать расчётный листок перед отправкой, самый распространённый рефлекс — открыть первый попавшийся онлайн-сервис для PDF. Документ при этом загружается на серверы этого поставщика на время обработки — серверы, часто расположенные за пределами Швейцарии, а иногда и за пределами Европы, причём никто в отделе кадров толком об этом не знает.',
      p2: 'Этот шаг, внешне безобидный, представляет собой обработку данных третьей стороной: поставщик на время вычисления получает содержимое расчётного листка, справки о нетрудоспособности или дисциплинарного дела. Такая передача, как правило, должна фигурировать в реестре действий по обработке данных предприятия вместе с соответствующим договором субподряда — формальность, о которой мало кто в отделах кадров вспоминает, нажимая «преобразовать».',
    },
    change: {
      eyebrow: 'Что меняет VellumPDF',
      title: 'Обработка происходит у вас, а не где-то ещё.',
      body: 'Каждый инструмент VellumPDF работает в браузере вашего компьютера. Когда вы загружаете расчётный листок или досье кандидата, его объединяет, скрывает в нём данные или защищает процессор вашего компьютера: ни один файл не покидает ваше устройство, и ни один сервер VellumPDF в операции не участвует. Полные технические подробности приведены на нашей странице',
      privacyLinkPre: '',
      privacyLinkLabel: 'Конфиденциальность',
    },
    proof: {
      heading: 'Доказательство за десять секунд',
      intro: 'Не хотите верить нам на слово? Проверьте сами — никаких технических навыков не требуется.',
      step1Pre: 'Откройте инструменты разработчика вашего браузера (клавиша',
      step1Post: ').',
      step2Pre: 'Нажмите на вкладку',
      step2Tab: 'Сеть',
      step2Post: '(или «Network»).',
      step3: 'Обработайте расчётный листок или трудовую справку любым инструментом VellumPDF.',
      step4Pre: 'Убедитесь,',
      step4Post:
        'что ни один запрос с вашим файлом не уходит — список остаётся пустым всё время обработки.',
    },
    gestes: {
      eyebrow: 'Повседневные действия',
      title: 'Шесть кадровых задач, которые вы уже выполняете, — не выходя из дома.',
      items: [
        {
          title: 'Скрыть данные в досье перед передачей',
          body: 'Скройте номер AVS, адрес или конфиденциальное замечание перед тем, как досье пойдёт по внутренним инстанциям: текст уничтожается, а не просто закрывается чёрной полосой.',
        },
        {
          title: 'Исправить ошибку в трудовой справке',
          body: 'Дата, название должности, опечатка: исправьте прямо текст, уже находящийся в PDF, не запрашивая исходный документ ни у кого.',
        },
        {
          title: 'Разделить пакет расчётных листков',
          body: 'Один ежемесячный PDF превращается в столько отдельных документов, сколько сотрудников, готовых к раздаче или раздельному архивированию.',
        },
        {
          title: 'Защитить чувствительную отправку',
          body: 'Зашифруйте паролем любой документ, которому предстоит покинуть отдел: дисциплинарная процедура, досье кандидата, кадровое письмо.',
        },
        {
          title: 'Нанести водяной знак «копия»',
          body: 'Пометьте документ, переданный для сведения, чтобы его никогда не путали с подписанным оригиналом, который имеет силу.',
        },
        {
          title: 'Собрать досье кандидата',
          body: 'Резюме, мотивационное письмо, дипломы, рекомендации: объедините несколько файлов в один упорядоченный PDF перед передачей на подбор персонала.',
        },
      ],
    },
    notDo: {
      heading: 'Чего VellumPDF не делает',
      intro: 'Из честности по отношению к вашему отделу лучше прямо назвать ограничения.',
      items: [
        'VellumPDF не даёт никаких юридических консультаций и не заменяет ни вашу юридическую службу, ни вашу бухгалтерскую фирму по вопросам трудового права.',
        'VellumPDF — не официальная сертификация и не знак соответствия: это инструмент для обработки документов.',
        'VellumPDF не заменяет ваш реестр действий по обработке данных и анализ рисков; он упрощает одну строку, а не все.',
        'VellumPDF не читает содержимое ваших документов: вам самим предстоит определить, что нужно скрыть, защитить или исправить.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Для вашего отдела кадров.',
      body: 'VellumPDF Cabinet добавляет то, чего требует профессиональное использование: письменное подтверждение для приобщения к вашему реестру обработки данных, версию для установки во внутренней сети без зависимости от интернета и поддержку в письменном виде на случай вопросов. Инструменты остаются бесплатными; платным является именно это окружение.',
      ctaTarifs: 'Посмотреть тарифы',
      ctaAttestation: 'Создать справку об обработке',
    },
    mesh: {
      pre: 'ваша организация работает ещё и с медицинскими делами? Посмотрите страницу',
      linkLabel: 'Медицинские кабинеты и страховые компании',
    },
  },
  zh: {
    badge: '人力资源与薪资',
    h1a: '最保密的人事档案，',
    h1b: '是哪里也不去的那一份。',
    heroIntro:
      '工资单、工作证明、求职材料、纪律处分程序：您的人力资源部门每天处理的，是企业里最属于个人的一些数据。VellumPDF 直接在您电脑的浏览器中处理这些文档，从不让它们经过任何第三方服务器。',
    problem: {
      eyebrow: '问题所在',
      title: '事情就这样发生了，却没有人注意到。',
      p1: '当人力资源部门需要合并两个文件、删掉一页，或者在发送之前压缩一张工资单时，最常见的反应，是打开在网上随便找到的第一个 PDF 套件。文档就会在处理期间，被上传到这家服务商的服务器上——这些服务器往往托管在瑞士境外，有时甚至在欧洲境外，而人力资源部门里并没有人真正了解这一点。',
      p2: '这一步看似无害，实际上构成了由第三方进行的数据处理：在一次计算的时间里，服务商收到了一张工资单、一份缺勤证明或一份纪律处分材料的内容。原则上，这样的传输应当出现在企业的处理活动记录册中，并附上相应的分包合同——而很少有人力资源部门会在点击“转换”的时候想到这一手续。',
    },
    change: {
      eyebrow: 'VellumPDF 带来的改变',
      title: '处理发生在您这里，而不是别处。',
      body: 'VellumPDF 的每个工具都在您电脑的浏览器中运行。当您放入一张工资单或一份求职材料时，是您电脑的处理器在合并、涂黑或保护它：没有任何文件离开您的设备，VellumPDF 的任何服务器也不参与这一操作。完整的技术细节见我们的',
      privacyLinkPre: '',
      privacyLinkLabel: '隐私页面',
    },
    proof: {
      heading: '十秒钟的证明',
      intro: '不想只听我们说？请您亲自验证，无需任何技术能力。',
      step1Pre: '打开您浏览器的开发者工具（按',
      step1Post: '键）。',
      step2Pre: '点击',
      step2Tab: '网络',
      step2Post: '标签页（或“Network”）。',
      step3: '用 VellumPDF 的任意一个工具处理一张工资单或一份工作证明。',
      step4Pre: '请确认',
      step4Post:
        '没有任何请求会携带您的文件发出——在整个处理过程中，列表始终保持沉默。',
    },
    gestes: {
      eyebrow: '日常的操作',
      title: '您本来就在做的六项人事工作，现在无需离开自己的电脑。',
      items: [
        {
          title: '在转交之前涂黑一份档案',
          body: '在档案在内部流转之前，遮盖其中的瑞士社保号（AVS）、地址或保密的备注：文字会被销毁，而不只是被黑色色块盖住。',
        },
        {
          title: '更正工作证明上的错误',
          body: '一个日期、一个职位名称、一处笔误：直接修改 PDF 中已有的文字，无需再向任何人索要原始文档。',
        },
        {
          title: '拆分一批工资单',
          body: '一个月度的 PDF，变成与员工人数相同的单独文档，可以分别发放或归档。',
        },
        {
          title: '保护敏感的发送内容',
          body: '为任何要离开本部门的文档设置密码加密：纪律处分程序、求职材料、人事信函。',
        },
        {
          title: '加上“副本”水印',
          body: '为作为参考而转发的文档加上直观的标记，使其永远不会与具有效力的已签署原件混淆。',
        },
        {
          title: '整理一份求职材料',
          body: '简历、动机信、学位证书、推荐材料：在转交给招聘部门之前，把多个文件合并为一个有序的 PDF。',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF 不做的事',
      intro: '为了对您的部门坦诚，不妨把局限说清楚。',
      items: [
        'VellumPDF 不提供任何法律意见，在劳动法问题上，也不能取代您的法务部门或会计师事务所。',
        'VellumPDF 既不是官方认证，也不是合规标签：它是一个文档处理工具。',
        'VellumPDF 不能取代您的处理活动记录册和风险分析；它简化的是其中一行，而不是全部。',
        'VellumPDF 不会读取您文档的内容：哪些内容需要涂黑、保护或更正，要由您自己去判断。',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: '面向您的人力资源部门。',
      body: 'VellumPDF Cabinet 增加了专业使用所要求的内容：一份可附在您的处理记录册上的书面证明，一个无需依赖互联网、可安装在您内部网络上的版本，以及遇到问题时的书面支持。工具依然免费；收费的是这一整套环境。',
      ctaTarifs: '查看资费',
      ctaAttestation: '生成处理说明',
    },
    mesh: {
      pre: '您的机构也处理病历吗？请看',
      linkLabel: '诊所与保险机构',
    },
  },
  pl: {
    badge: 'Dział HR i płace',
    h1a: 'Najdyskretniejsza dokumentacja kadrowa',
    h1b: 'to ta, która nigdzie nie trafia.',
    heroIntro:
      'Odcinki wypłaty, zaświadczenia o zatrudnieniu, dokumentacja kandydatów, postępowania dyscyplinarne: Państwa dział HR zajmuje się codziennie jednymi z najbardziej osobistych danych firmy. VellumPDF przetwarza te dokumenty bezpośrednio w przeglądarce Państwa stanowiska, nigdy nie przepuszczając ich przez serwer osoby trzeciej.',
    problem: {
      eyebrow: 'Problem',
      title: 'Co się dzieje, choć nikt tego nie zauważa.',
      p1: 'Gdy dział HR musi połączyć dwa pliki, usunąć stronę lub skompresować odcinek wypłaty przed wysłaniem, najczęstszym odruchem jest otwarcie pierwszego pakietu PDF, jaki pojawi się online. Dokument jest wtedy wysyłany na serwery tego dostawcy podczas przetwarzania — serwery często hostowane poza Szwajcarią, czasem poza Europą, choć nikt w HR tak naprawdę nie zdaje sobie z tego sprawy.',
      p2: 'Ten pozornie niegroźny etap stanowi przetwarzanie danych przez podmiot trzeci: dostawca otrzymuje, w trakcie obliczeń, treść odcinka wypłaty, zaświadczenia o nieobecności czy postępowania dyscyplinarnego. Taki transfer powinien co do zasady znaleźć się w rejestrze czynności przetwarzania firmy, wraz z odpowiadającą mu umową powierzenia przetwarzania — formalność, o której niewiele działów HR myśli, klikając „konwertuj”.',
    },
    change: {
      eyebrow: 'Co zmienia VellumPDF',
      title: 'Przetwarzanie odbywa się na Państwa komputerze, nigdzie indziej.',
      body: 'Każde narzędzie VellumPDF działa w przeglądarce Państwa komputera. Gdy upuszczają Państwo odcinek wypłaty lub dokumentację kandydata, to procesor Państwa stanowiska go łączy, zaczernia lub zabezpiecza: żaden plik nie opuszcza Państwa urządzenia, a żaden serwer VellumPDF nie uczestniczy w operacji. Pełny szczegół techniczny znajduje się na naszej stronie',
      privacyLinkPre: '',
      privacyLinkLabel: 'Prywatność',
    },
    proof: {
      heading: 'Dowód w dziesięć sekund',
      intro: 'Nie chcą Państwo wierzyć nam wyłącznie na słowo? Proszę sprawdzić samodzielnie, bez żadnej wiedzy technicznej.',
      step1Pre: 'Otwórz narzędzia deweloperskie swojej przeglądarki (klawisz',
      step1Post: ').',
      step2Pre: 'Kliknij kartę',
      step2Tab: 'Sieć',
      step2Post: '(albo „Network”).',
      step3: 'Proszę przetworzyć odcinek wypłaty albo zaświadczenie o zatrudnieniu dowolnym narzędziem VellumPDF.',
      step4Pre: 'Sprawdź',
      step4Post:
        ', że żadne żądanie nie wychodzi razem z Państwa plikiem — lista pozostaje pusta przez cały czas przetwarzania.',
    },
    gestes: {
      eyebrow: 'Codzienne zadania',
      title: 'Sześć zadań HR, które już Państwo wykonują, nie opuszczając komputera.',
      items: [
        {
          title: 'Zaczernić dokumentację przed przekazaniem',
          body: 'Ukryj numer AVS (szwajcarskie ubezpieczenie społeczne), adres lub poufną uwagę, zanim dokumentacja zacznie krążyć wewnętrznie: tekst jest usuwany, a nie tylko zakrywany czarnym paskiem.',
        },
        {
          title: 'Poprawić błąd w zaświadczeniu o zatrudnieniu',
          body: 'Data, stanowisko, literówka: popraw bezpośrednio tekst już obecny w pliku PDF, bez proszenia nikogo ponownie o oryginalny dokument.',
        },
        {
          title: 'Podzielić partię odcinków wypłaty',
          body: 'Jeden miesięczny plik PDF zamienia się w tyle osobnych dokumentów, ilu jest pracowników, gotowych do rozdania lub osobnej archiwizacji.',
        },
        {
          title: 'Zabezpieczyć wrażliwą wysyłkę',
          body: 'Zaszyfruj hasłem każdy dokument, który ma opuścić dział: postępowanie dyscyplinarne, dokumentację kandydata, korespondencję HR.',
        },
        {
          title: 'Dodać znak wodny „kopia”',
          body: 'Oznacz wizualnie dokument przekazany informacyjnie, aby nigdy nie został pomylony z podpisanym oryginałem stanowiącym dowód.',
        },
        {
          title: 'Zmontować dokumentację kandydata',
          body: 'CV, list motywacyjny, dyplomy, referencje: zbierz kilka plików w jeden uporządkowany plik PDF, zanim przekażesz go do rekrutacji.',
        },
      ],
    },
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      intro: 'Dla uczciwości wobec Państwa działu, lepiej jasno określić granice.',
      items: [
        'VellumPDF nie oferuje żadnego doradztwa prawnego i nie zastępuje ani Państwa działu prawnego, ani biura powierniczego w kwestiach prawa pracy.',
        'VellumPDF nie jest ani oficjalną certyfikacją, ani pieczęcią zgodności: to narzędzie do przetwarzania dokumentów.',
        'VellumPDF nie zastępuje Państwa rejestru czynności przetwarzania ani analizy ryzyka; upraszcza jedną pozycję, nie wszystkie.',
        'VellumPDF nie czyta treści Państwa dokumentów: to Państwo muszą określić, co należy zaczernić, zabezpieczyć lub poprawić.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Dla Państwa działu HR',
      body: 'VellumPDF Cabinet dodaje to, czego wymaga użytek profesjonalny: pisemne oświadczenie do dołączenia do Państwa rejestru przetwarzania, wersję instalowalną w Państwa sieci wewnętrznej bez zależności od internetu oraz wsparcie na piśmie w razie wątpliwości. Narzędzia pozostają darmowe; to właśnie ta otoczka jest płatna.',
      ctaTarifs: 'Zobacz cennik',
      ctaAttestation: 'Wygeneruj kartę przetwarzania',
    },
    mesh: {
      pre: 'Państwa organizacja zajmuje się też dokumentacją medyczną? Zobacz stronę',
      linkLabel: 'Gabinety lekarskie i ubezpieczyciele',
    },
  },
  tr: {
    badge: 'İnsan kaynakları ve bordro',
    h1a: 'En gizli İK dosyası',
    h1b: 'hiçbir yere gitmeyendir.',
    heroIntro:
      'Maaş bordroları, iş sertifikaları, başvuru dosyaları, disiplin süreçleri: İK departmanınız her gün şirketin en kişisel verilerinden bazılarıyla uğraşır. VellumPDF bu belgeleri, hiçbir zaman üçüncü bir tarafın sunucusundan geçirmeden, doğrudan bilgisayarınızın tarayıcısında işler.',
    problem: {
      eyebrow: 'Sorun',
      title: 'Kimse fark etmeden olan şey.',
      p1: 'Bir İK departmanının iki dosyayı birleştirmesi, bir sayfayı çıkarması veya göndermeden önce bir maaş bordrosunu sıkıştırması gerektiğinde, en yaygın refleks çevrimiçi karşılaşılan ilk PDF paketini açmaktır. Belge, işlem sırasında bu tedarikçinin sunucularına gönderilir — genellikle İsviçre dışında, bazen Avrupa dışında barındırılan sunucular, İK’daki kimse bunun gerçekten farkında olmadan.',
      p2: 'Görünüşte zararsız olan bu adım, üçüncü bir taraf tarafından veri işleme oluşturur: tedarikçi, bir hesaplama sırasında bir maaş bordrosunun, bir devamsızlık belgesinin veya bir disiplin sürecinin içeriğini alır. Bu aktarım, ilke olarak, şirketin işleme faaliyetleri kaydında karşılık gelen alt işleyici sözleşmesiyle birlikte yer almalıdır — «dönüştür»e tıklarken çok az İK departmanının düşündüğü bir formalite.',
    },
    change: {
      eyebrow: 'VellumPDF’in değiştirdiği şey',
      title: 'İşlem bilgisayarınızda gerçekleşir, başka bir yerde değil.',
      body: 'VellumPDF’in her aracı bilgisayarınızın tarayıcısında çalışır. Bir maaş bordrosu veya bir başvuru dosyası bıraktığınızda, onu birleştiren, karartan veya koruyan iş istasyonunuzun işlemcisidir: hiçbir dosya cihazınızdan çıkmaz ve VellumPDF’in hiçbir sunucusu işleme katılmaz. Tam teknik ayrıntı şu sayfamızda:',
      privacyLinkPre: '',
      privacyLinkLabel: 'Gizlilik',
    },
    proof: {
      heading: 'On saniyede kanıt',
      intro: 'Yalnızca sözümüze güvenmek istemiyor musunuz? Hiçbir teknik bilgiye ihtiyaç duymadan kendiniz doğrulayın.',
      step1Pre: 'Tarayıcınızın geliştirici araçlarını açın (tuş',
      step1Post: ').',
      step2Pre: 'Şu sekmeye tıklayın:',
      step2Tab: 'Ağ',
      step2Post: '(«Network»).',
      step3: 'VellumPDF’in herhangi bir aracıyla bir maaş bordrosunu veya bir iş sertifikasını işleyin.',
      step4Pre: 'Kontrol edin:',
      step4Post:
        'dosyanızla birlikte hiçbir istek çıkmıyor — liste, işlem boyunca sessiz kalır.',
    },
    gestes: {
      eyebrow: 'Günlük görevler',
      title: 'Bilgisayarınızdan ayrılmadan zaten yaptığınız altı İK görevi.',
      items: [
        {
          title: 'Göndermeden önce bir dosyayı karartın',
          body: 'Bir dosyayı şirket içinde dolaştırmadan önce bir sosyal güvenlik numarasını, bir adresi veya gizli bir notu gizleyin: metin yok edilir, yalnızca siyah bir şeritle kapatılmaz.',
        },
        {
          title: 'Bir iş sertifikasındaki bir hatayı düzeltin',
          body: 'Bir tarih, bir unvan, bir yazım hatası: PDF’te zaten var olan metni doğrudan düzeltin, orijinal belgeyi kimseden yeniden istemeden.',
        },
        {
          title: 'Bir maaş bordrosu grubunu bölün',
          body: 'Aylık tek bir PDF, çalışan sayısı kadar bireysel belgeye dönüşür, ayrı ayrı dağıtmaya veya arşivlemeye hazır.',
        },
        {
          title: 'Hassas bir gönderimi koruyun',
          body: 'Departmandan çıkması amaçlanan her belgeyi parolayla şifreleyin: disiplin süreci, başvuru dosyası, İK yazışması.',
        },
        {
          title: 'Bir «kopya» filigranı ekleyin',
          body: 'Bilgilendirme amacıyla iletilen bir belgeyi görsel olarak işaretleyin, kanıt teşkil eden imzalı orijinaliyle asla karıştırılmasın diye.',
        },
        {
          title: 'Bir başvuru dosyası oluşturun',
          body: 'Özgeçmiş, ön yazı, diplomalar, referanslar: işe alıma iletmeden önce birden çok dosyayı tek, düzenli bir PDF’te birleştirin.',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      intro: 'Departmanınıza karşı dürüst olmak için, sınırlar hakkında net olmak daha iyi.',
      items: [
        'VellumPDF hiçbir hukuki danışmanlık sunmaz ve iş hukuku konularında ne hukuk departmanınızın ne de mali müşavirinizin yerini tutar.',
        'VellumPDF ne resmi bir sertifika ne de bir uygunluk mührüdür: bir belge işleme aracıdır.',
        'VellumPDF işleme faaliyetleri kaydınızın veya risk analizinizin yerini tutmaz; yalnızca bir satırı basitleştirir, hepsini değil.',
        'VellumPDF belgelerinizin içeriğini okumaz: neyin karartılması, korunması veya düzeltilmesi gerektiğini belirlemek size kalır.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'İK departmanınız için',
      body: 'VellumPDF Cabinet, profesyonel bir kullanımın gerektirdiği şeyi ekler: işleme kaydınıza ekleyeceğiniz yazılı bir beyan, internete bağlı olmadan iç ağınıza kurulabilen bir sürüm ve şüphe durumunda yazılı destek. Araçlar ücretsiz kalır; ücretlendirilen bu çerçevedir.',
      ctaTarifs: 'Fiyatlara bakın',
      ctaAttestation: 'Bir işleme belgesi oluştur',
    },
    mesh: {
      pre: 'Kuruluşunuz tıbbi kayıtlarla da mı uğraşıyor? Şu sayfaya bakın:',
      linkLabel: 'Tıp muayenehaneleri ve sigorta şirketleri',
    },
  },
  id: {
    badge: 'Sumber daya manusia dan penggajian',
    h1a: 'Berkas SDM paling rahasia',
    h1b: 'adalah yang tidak pergi ke mana pun.',
    heroIntro:
      'Slip gaji, surat keterangan kerja, berkas lamaran, kasus disipliner: departemen SDM Anda menangani setiap hari data paling pribadi milik perusahaan. VellumPDF memproses dokumen-dokumen ini langsung di peramban tempat kerja Anda, tanpa pernah melewati server pihak ketiga.',
    problem: {
      eyebrow: 'Masalahnya',
      title: 'Apa yang terjadi, tanpa disadari siapa pun.',
      p1: 'Ketika departemen SDM perlu menggabungkan dua berkas, menghapus satu halaman, atau mengompresi slip gaji sebelum mengirimkannya, reaksi paling umum adalah membuka paket PDF pertama yang muncul secara daring. Dokumen itu pun dikirim ke server penyedia tersebut selama pemrosesan — server yang sering kali dihosting di luar Swiss, terkadang di luar Eropa, tanpa ada seorang pun di SDM yang benar-benar menyadarinya.',
      p2: 'Langkah yang tampak tidak berbahaya ini merupakan pemrosesan data oleh pihak ketiga: penyedia menerima, selama satu perhitungan, isi slip gaji, surat keterangan absen, atau kasus disipliner. Transfer ini seharusnya, pada prinsipnya, tercantum dalam registrasi kegiatan pemrosesan perusahaan, beserta kontrak sub-pemroses yang sesuai — formalitas yang jarang dipikirkan departemen SDM saat mengklik «konversi».',
    },
    change: {
      eyebrow: 'Apa yang diubah VellumPDF',
      title: 'Pemrosesan terjadi di komputer Anda, bukan di tempat lain.',
      body: 'Setiap alat VellumPDF berjalan di peramban komputer Anda. Saat Anda mengunggah slip gaji atau berkas lamaran, prosesor tempat kerja Andalah yang menggabungkan, menyensor, atau melindunginya: tidak ada berkas yang meninggalkan perangkat Anda, dan tidak ada server VellumPDF yang terlibat dalam operasi itu. Rincian teknis lengkapnya ada di halaman kami',
      privacyLinkPre: '',
      privacyLinkLabel: 'Privasi',
    },
    proof: {
      heading: 'Buktinya dalam sepuluh detik',
      intro: 'Tidak ingin hanya memercayai kata-kata kami? Periksa sendiri, tanpa perlu pengetahuan teknis apa pun.',
      step1Pre: 'Buka alat pengembang peramban Anda (tombol',
      step1Post: ').',
      step2Pre: 'Klik tab',
      step2Tab: 'Network',
      step2Post: '(atau «Jaringan»).',
      step3: 'Proses slip gaji atau surat keterangan kerja dengan alat VellumPDF mana pun.',
      step4Pre: 'Periksa',
      step4Post:
        'bahwa tidak ada permintaan yang keluar bersama berkas Anda — daftar tetap kosong selama seluruh proses.',
    },
    gestes: {
      eyebrow: 'Tugas sehari-hari',
      title: 'Enam tugas SDM yang sudah Anda lakukan, tanpa meninggalkan komputer Anda.',
      items: [
        {
          title: 'Menyensor berkas sebelum mengirimkannya',
          body: 'Sembunyikan nomor AVS (jaminan sosial Swiss), alamat, atau catatan rahasia sebelum menyebarkan sebuah berkas secara internal: teksnya dihancurkan, bukan sekadar ditutupi garis hitam.',
        },
        {
          title: 'Memperbaiki kesalahan dalam surat keterangan kerja',
          body: 'Tanggal, jabatan, kesalahan ketik: perbaiki langsung teks yang sudah ada dalam PDF, tanpa perlu meminta lagi dokumen aslinya kepada siapa pun.',
        },
        {
          title: 'Membagi kumpulan slip gaji',
          body: 'Satu PDF bulanan menjadi sebanyak dokumen individual sesuai jumlah karyawan, siap dibagikan atau diarsipkan secara terpisah.',
        },
        {
          title: 'Melindungi pengiriman yang sensitif',
          body: 'Enkripsi dengan kata sandi dokumen apa pun yang akan keluar dari departemen: kasus disipliner, berkas lamaran, korespondensi SDM.',
        },
        {
          title: 'Menambahkan tanda air «salinan»',
          body: 'Tandai secara visual dokumen yang dikirim sebagai informasi saja, agar tidak pernah tertukar dengan aslinya yang ditandatangani dan sah sebagai bukti.',
        },
        {
          title: 'Menyusun berkas lamaran',
          body: 'Riwayat hidup, surat lamaran, ijazah, referensi: gabungkan beberapa berkas menjadi satu PDF yang tersusun rapi sebelum diserahkan ke bagian rekrutmen.',
        },
      ],
    },
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      intro: 'Demi kejujuran kepada departemen Anda, lebih baik jelas tentang batasannya.',
      items: [
        'VellumPDF tidak menawarkan nasihat hukum apa pun dan tidak menggantikan departemen hukum maupun fiduciary Anda dalam urusan hukum ketenagakerjaan.',
        'VellumPDF bukan sertifikasi resmi maupun label kesesuaian: ini adalah alat pemrosesan dokumen.',
        'VellumPDF tidak menggantikan registrasi kegiatan pemrosesan Anda maupun analisis risiko Anda; alat ini menyederhanakan satu baris, bukan semuanya.',
        'VellumPDF tidak membaca isi dokumen Anda: Andalah yang perlu mengidentifikasi apa yang perlu disensor, dilindungi, atau diperbaiki.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Untuk departemen SDM Anda',
      body: 'VellumPDF Cabinet menambahkan apa yang disyaratkan penggunaan profesional: pernyataan tertulis untuk dilampirkan pada registrasi pemrosesan Anda, versi yang dapat dipasang di jaringan internal Anda tanpa bergantung pada internet, dan dukungan tertulis jika ada pertanyaan. Alat-alatnya tetap gratis; yang dikenakan biaya adalah kerangka kerja ini.',
      ctaTarifs: 'Lihat harga',
      ctaAttestation: 'Buat lembar pemrosesan',
    },
    mesh: {
      pre: 'Organisasi Anda juga menangani rekam medis? Lihat halaman',
      linkLabel: 'Praktik medis dan perusahaan asuransi',
    },
  },
  nl: {
    badge: 'HR en loonadministratie',
    h1a: 'Het meest discrete HR-dossier',
    h1b: 'is het dossier dat nergens naartoe gaat.',
    heroIntro:
      'Loonstroken, werkgeversverklaringen, sollicitatiedossiers, tuchtprocedures: uw HR-afdeling verwerkt dagelijks enkele van de meest persoonlijke gegevens van het bedrijf. VellumPDF verwerkt deze documenten rechtstreeks in de browser van uw werkplek, zonder ze ooit via een server van derden te laten passeren.',
    problem: {
      eyebrow: 'Het probleem',
      title: 'Wat er gebeurt, zonder dat iemand het merkt.',
      p1: 'Wanneer een HR-afdeling twee bestanden moet samenvoegen, een pagina moet verwijderen of een loonstrook moet comprimeren vóór verzending, blijft de meest voorkomende reflex het openen van de eerste online gevonden PDF-suite. Het document wordt dan tijdens de verwerking naar de servers van die leverancier gestuurd — servers die vaak buiten Zwitserland worden gehost, soms zelfs buiten Europa, zonder dat iemand bij HR zich daar echt van bewust is.',
      p2: 'Deze op het eerste gezicht onschuldige stap vormt een gegevensverwerking door een derde partij: de leverancier ontvangt tijdens een bewerking de inhoud van een loonstrook, een afwezigheidsverklaring of een tuchtdossier. Deze overdracht zou in principe in het verwerkingsregister van het bedrijf moeten staan, met de bijbehorende subverwerkersovereenkomst — een formaliteit waar weinig HR-afdelingen aan denken bij het klikken op «converteren».',
    },
    change: {
      eyebrow: 'Wat VellumPDF verandert',
      title: 'De verwerking gebeurt op uw computer, nergens anders.',
      body: 'Elke tool van VellumPDF wordt uitgevoerd in de browser van uw computer. Wanneer u een loonstrook of een sollicitatiedossier neerzet, is het de processor van uw werkplek die het samenvoegt, zwartlakt of beveiligt: er verlaat geen enkel bestand uw apparaat, en geen enkele server van VellumPDF neemt deel aan de bewerking. Het volledige technische detail staat op onze pagina',
      privacyLinkPre: '',
      privacyLinkLabel: 'Privacy',
    },
    proof: {
      heading: 'Het bewijs in tien seconden',
      intro: 'Wilt u niet alleen op ons woord vertrouwen? Controleer het zelf, zonder enige technische kennis nodig te hebben.',
      step1Pre: 'Open de ontwikkelaarstools van uw browser (toets',
      step1Post: ').',
      step2Pre: 'Klik op het tabblad',
      step2Tab: 'Netwerk',
      step2Post: '(of «Network»).',
      step3: 'Verwerk een loonstrook of een werkgeversverklaring met een willekeurige tool van VellumPDF.',
      step4Pre: 'Controleer',
      step4Post:
        'dat er geen enkel verzoek vertrekt met uw bestand — de lijst blijft stil tijdens de hele verwerking.',
    },
    gestes: {
      eyebrow: 'De dagelijkse taken',
      title: 'Zes HR-taken die u al doet, zonder uw computer te verlaten.',
      items: [
        {
          title: 'Een dossier zwartlakken vóór verzending',
          body: 'Verberg een AVS-nummer (Zwitserse sociale zekerheid), een adres of een vertrouwelijke opmerking vóór u een dossier intern laat circuleren: de tekst wordt vernietigd, niet enkel bedekt met een zwarte balk.',
        },
        {
          title: 'Een fout in een werkgeversverklaring corrigeren',
          body: 'Een datum, een functietitel, een tikfout: corrigeer rechtstreeks de tekst die al in de PDF staat, zonder het originele document opnieuw bij iemand op te vragen.',
        },
        {
          title: 'Een reeks loonstroken splitsen',
          body: 'Eén enkele maandelijkse PDF wordt evenveel afzonderlijke documenten als er medewerkers zijn, klaar om apart te verspreiden of te archiveren.',
        },
        {
          title: 'Een gevoelige verzending beveiligen',
          body: 'Versleutel met een wachtwoord elk document dat de afdeling gaat verlaten: tuchtdossier, sollicitatiedossier, HR-correspondentie.',
        },
        {
          title: 'Een watermerk «kopie» toevoegen',
          body: 'Markeer visueel een document dat ter informatie wordt doorgegeven, zodat het nooit wordt verward met het ondertekende origineel dat bewijskracht heeft.',
        },
        {
          title: 'Een sollicitatiedossier samenstellen',
          body: 'Cv, motivatiebrief, diploma’s, referenties: voeg meerdere bestanden samen tot één geordende PDF vóór verzending naar de wervingsafdeling.',
        },
      ],
    },
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      intro: 'Uit eerlijkheid tegenover uw afdeling is het beter duidelijk te zijn over de grenzen.',
      items: [
        'VellumPDF geeft geen enkel juridisch advies en vervangt noch uw juridische afdeling, noch uw fiduciaire in kwesties van arbeidsrecht.',
        'VellumPDF is noch een officiële certificering, noch een conformiteitskeurmerk: het is een documentverwerkingstool.',
        'VellumPDF vervangt uw verwerkingsregister noch uw risicoanalyse; het vereenvoudigt één regel, niet alles.',
        'VellumPDF leest de inhoud van uw documenten niet: het is aan u om te bepalen wat moet worden zwartgelakt, beveiligd of gecorrigeerd.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Voor uw HR-afdeling',
      body: 'VellumPDF Cabinet voegt toe wat professioneel gebruik vereist: een schriftelijke verklaring om aan uw verwerkingsregister toe te voegen, een installeerbare versie voor uw interne netwerk zonder afhankelijkheid van internet, en schriftelijke ondersteuning bij vragen. De tools blijven gratis; het is dit kader dat wordt aangerekend.',
      ctaTarifs: 'Bekijk de prijzen',
      ctaAttestation: 'Een verwerkingsfiche genereren',
    },
    mesh: {
      pre: 'Werkt uw organisatie ook met medische dossiers? Bekijk de pagina',
      linkLabel: 'Medische praktijken en verzekeraars',
    },
  },
  vi: {
    badge: 'Nhân sự và tiền lương',
    h1a: 'Hồ sơ nhân sự kín đáo nhất',
    h1b: 'là hồ sơ không đi đâu cả.',
    heroIntro:
      'Phiếu lương, giấy chứng nhận công tác, hồ sơ ứng tuyển, thủ tục kỷ luật: bộ phận nhân sự của bạn xử lý mỗi ngày một số dữ liệu mang tính cá nhân nhất của công ty. VellumPDF xử lý các tài liệu này trực tiếp trong trình duyệt trên máy của bạn, không bao giờ đưa chúng qua một máy chủ của bên thứ ba.',
    problem: {
      eyebrow: 'Vấn đề',
      title: 'Điều xảy ra, mà không ai để ý.',
      p1: 'Khi bộ phận nhân sự cần gộp hai tệp, xóa một trang hay nén một phiếu lương trước khi gửi đi, phản xạ thường gặp nhất là mở bộ công cụ PDF đầu tiên tìm thấy trên mạng. Tài liệu khi đó được tải lên máy chủ của nhà cung cấp đó trong suốt thời gian xử lý — những máy chủ thường đặt ngoài Thụy Sĩ, đôi khi ngoài châu Âu, mà không ai trong bộ phận nhân sự thực sự biết đến điều đó.',
      p2: 'Bước này, tưởng chừng vô hại, chính là việc xử lý dữ liệu bởi bên thứ ba: nhà cung cấp nhận được, trong suốt thời gian tính toán, nội dung của một phiếu lương, một giấy chứng nhận nghỉ phép hay một hồ sơ kỷ luật. Việc chuyển giao như vậy về nguyên tắc phải xuất hiện trong sổ theo dõi hoạt động xử lý dữ liệu của công ty, kèm theo hợp đồng xử lý dữ liệu tương ứng — một thủ tục mà ít bộ phận nhân sự nào nghĩ đến vào lúc nhấp vào « chuyển đổi ».',
    },
    change: {
      eyebrow: 'Điều VellumPDF thay đổi',
      title: 'Việc xử lý diễn ra tại chỗ bạn, không phải nơi khác.',
      body: 'Mỗi công cụ của VellumPDF chạy trong trình duyệt của máy tính bạn. Khi bạn thả vào một phiếu lương hay một hồ sơ ứng tuyển, chính bộ xử lý của máy bạn là bên gộp, bôi đen hay bảo vệ nó: không tệp nào rời khỏi thiết bị của bạn, và không máy chủ nào của VellumPDF tham gia vào thao tác này. Chi tiết kỹ thuật đầy đủ được nêu tại trang',
      privacyLinkPre: '',
      privacyLinkLabel: 'Quyền riêng tư',
    },
    proof: {
      heading: 'Bằng chứng trong mười giây',
      intro: 'Không muốn chỉ tin vào lời chúng tôi nói? Hãy tự kiểm chứng, không cần kỹ năng kỹ thuật nào cả.',
      step1Pre: 'Mở công cụ dành cho nhà phát triển của trình duyệt (phím',
      step1Post: ').',
      step2Pre: 'Nhấp vào tab',
      step2Tab: 'Mạng',
      step2Post: '(hay « Network »).',
      step3: 'Xử lý một phiếu lương hay một giấy chứng nhận công tác bằng bất kỳ công cụ nào của VellumPDF.',
      step4Pre: 'Hãy quan sát',
      step4Post:
        'rằng không có yêu cầu nào rời đi cùng tệp của bạn — danh sách vẫn im lặng suốt quá trình xử lý.',
    },
    gestes: {
      eyebrow: 'Những thao tác thường ngày',
      title: 'Sáu công việc nhân sự bạn đã làm, giờ đây thực hiện ngay tại máy của mình.',
      items: [
        {
          title: 'Bôi đen một hồ sơ trước khi gửi đi',
          body: 'Che một số AVS, một địa chỉ hay một ghi chú bảo mật trước khi cho một hồ sơ lưu hành nội bộ: văn bản bị xóa hẳn, chứ không chỉ bị che bằng một dải màu đen.',
        },
        {
          title: 'Sửa một lỗi trên giấy chứng nhận công tác',
          body: 'Một ngày tháng, một chức danh, một lỗi đánh máy: chỉnh sửa trực tiếp văn bản đã có sẵn trong tệp PDF, mà không cần xin lại tài liệu gốc từ bất kỳ ai.',
        },
        {
          title: 'Tách một lô phiếu lương',
          body: 'Một tệp PDF hằng tháng duy nhất trở thành nhiều tài liệu riêng lẻ đúng bằng số nhân viên, sẵn sàng để phân phát hoặc lưu trữ riêng biệt.',
        },
        {
          title: 'Bảo vệ một tệp gửi đi nhạy cảm',
          body: 'Mã hóa bằng mật khẩu mọi tài liệu sắp rời khỏi bộ phận: thủ tục kỷ luật, hồ sơ ứng tuyển, thư từ nhân sự.',
        },
        {
          title: 'Đóng hình mờ « bản sao »',
          body: 'Đánh dấu rõ ràng một tài liệu được gửi chỉ để tham khảo, để nó không bao giờ bị nhầm với bản gốc đã ký có giá trị pháp lý.',
        },
        {
          title: 'Ghép một hồ sơ ứng tuyển',
          body: 'CV, thư xin việc, bằng cấp, thư giới thiệu: gộp nhiều tệp thành một tệp PDF duy nhất có thứ tự trước khi gửi cho bộ phận tuyển dụng.',
        },
      ],
    },
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      intro: 'Vì sự trung thực với bộ phận của bạn, cần nói rõ về giới hạn.',
      items: [
        'VellumPDF không đưa ra bất kỳ tư vấn pháp lý nào và không thay thế bộ phận pháp chế hay công ty ủy thác của bạn về các vấn đề luật lao động.',
        'VellumPDF không phải là chứng nhận chính thức cũng không phải nhãn tuân thủ: đó là một công cụ xử lý tài liệu.',
        'VellumPDF không thay thế sổ theo dõi hoạt động xử lý dữ liệu hay việc phân tích rủi ro của bạn; nó chỉ đơn giản hóa một dòng trong đó, không phải tất cả.',
        'VellumPDF không đọc nội dung tài liệu của bạn: chính bạn phải xác định điều gì cần được bôi đen, bảo vệ hay chỉnh sửa.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Dành cho bộ phận nhân sự của bạn.',
      body: 'VellumPDF Cabinet bổ sung những gì mà việc sử dụng chuyên nghiệp đòi hỏi: một giấy xác nhận bằng văn bản để đính kèm vào sổ theo dõi xử lý dữ liệu của bạn, một phiên bản có thể cài đặt trên mạng nội bộ mà không phụ thuộc internet, và hỗ trợ bằng văn bản khi có thắc mắc. Các công cụ vẫn miễn phí; chỉ môi trường này mới được tính phí.',
      ctaTarifs: 'Xem bảng giá',
      ctaAttestation: 'Tạo một tài liệu xử lý dữ liệu',
    },
    mesh: {
      pre: 'Tổ chức của bạn cũng xử lý hồ sơ y tế? Xem trang',
      linkLabel: 'Phòng khám y tế và công ty bảo hiểm',
    },
  },
}
