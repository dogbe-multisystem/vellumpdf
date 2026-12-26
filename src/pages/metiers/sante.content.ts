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
import type { SanteContent } from './Sante'
import type { Lang } from '../../lib/i18n'

export const content: Record<Lang, SanteContent> = {
  fr: {
    badge: 'Cabinets médicaux et assurances',
    h1a: 'Le secret médical ne s’arrête pas',
    h1b: 'à la porte du cabinet.',
    heroIntro:
      'Rapports, comptes rendus, courriers destinés à un assureur : les documents qui circulent dans un cabinet médical comptent parmi les données personnelles les plus sensibles qui existent. VellumPDF les traite dans le navigateur, sans jamais les transmettre à un tiers.',
    problem: {
      eyebrow: 'Le problème',
      title: 'Ce qui se passe, sans que personne ne le remarque.',
      p1: 'Quand un cabinet médical ou un service d’assurance doit convertir, fusionner ou compresser un document avant de le transmettre, le réflexe le plus courant reste d’ouvrir une suite PDF trouvée en ligne. Le fichier est alors téléversé sur les serveurs de ce prestataire, le temps du traitement — des serveurs souvent hébergés hors de Suisse, parfois hors d’Europe.',
      p2: 'Ce geste, répété plusieurs fois par semaine, constitue un traitement de données par un tiers, à documenter comme tel — et la nature des documents concernés le rend particulièrement délicat. Un rapport médical, un compte rendu d’examen ou un courrier à l’attention d’un assureur relève de données de santé, une catégorie que la nLPD et le RGPD encadrent avec une rigueur accrue, et que le secret professionnel protège de longue date.',
    },
    change: {
      eyebrow: 'Ce que change VellumPDF',
      title: 'Le traitement a lieu chez vous, pas ailleurs.',
      body: 'Chaque outil de VellumPDF s’exécute dans le navigateur de votre poste de travail. Lorsque vous déposez un rapport ou un compte rendu, c’est le processeur de votre ordinateur qui le traite : aucun fichier ne quitte votre appareil, et aucun serveur VellumPDF n’y a jamais accès. Le détail technique complet figure sur notre page',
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
      step3: 'Traitez un document avec n’importe quel outil de VellumPDF.',
      step4Pre: 'Constatez',
      step4Post:
        'qu’aucune requête ne part avec votre fichier — la liste reste muette pendant tout le traitement.',
    },
    gestes: {
      eyebrow: 'Les gestes du quotidien',
      title: 'Six tâches que vous faites déjà, en restant chez vous.',
      items: [
        {
          title: 'Caviarder un rapport avant transmission à un assureur',
          body: 'Masquez les informations qui ne concernent pas la demande en cours : le texte est détruit du fichier, pas seulement recouvert d’un bandeau noir.',
        },
        {
          title: 'Rendre un compte rendu scanné cherchable',
          body: 'Un document numérisé au scanner devient un texte que l’on peut rechercher et copier, sans passer par un service de reconnaissance en ligne.',
        },
        {
          title: 'Assembler un dossier',
          body: 'Courriers, résultats et formulaires : réunissez plusieurs documents en un seul PDF ordonné avant de le transmettre ou de l’archiver.',
        },
        {
          title: 'Extraire les pages pertinentes',
          body: 'Ne transmettez que les pages utiles à la demande en cours, plutôt qu’un dossier complet pour une seule information.',
        },
        {
          title: 'Protéger un envoi',
          body: 'Chiffrez avec un mot de passe tout document destiné à quitter le cabinet, avant de le joindre à un e-mail.',
        },
        {
          title: 'Figer un formulaire',
          body: 'Une fois rempli, un formulaire aplati ne peut plus être modifié par erreur ni par une main indélicate.',
        },
      ],
    },
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      intro: 'Sur un sujet aussi sensible, autant être clair sur les limites.',
      items: [
        'VellumPDF ne donne aucun avis médical, ni clinique ni administratif, et ne remplace en rien les obligations du secret professionnel.',
        'VellumPDF n’est ni une certification officielle ni un label de conformité : c’est un outil de traitement de documents.',
        'VellumPDF ne remplace pas votre registre des activités de traitement ni votre analyse de risques ; il en simplifie une ligne, pas toutes.',
        'VellumPDF ne détecte pas automatiquement les données de santé dans un document : c’est vous qui décidez ce qui doit être caviardé, extrait ou protégé.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Pour votre cabinet.',
      body: 'VellumPDF Cabinet ajoute ce qu’impose un usage professionnel : une attestation écrite à verser à votre registre de traitement, une version installable sur votre réseau interne sans dépendre d’internet, et un support par écrit en cas de question. Les outils restent gratuits ; c’est cet environnement qui se facture.',
      ctaTarifs: 'Voir les tarifs',
      ctaAttestation: 'Générer une fiche de traitement',
    },
    mesh: {
      pre: 'Votre structure gère aussi de la paie ou des dossiers RH ? Voir la page',
      linkLabel: 'Services RH et paie',
    },
  },
  de: {
    badge: 'Arztpraxen und Versicherungen',
    h1a: 'Die ärztliche Schweigepflicht endet nicht',
    h1b: 'an der Praxistür.',
    heroIntro:
      'Berichte, Befunde, Schreiben an eine Versicherung: Die Dokumente, die in einer Arztpraxis zirkulieren, zählen zu den sensibelsten Personendaten überhaupt. VellumPDF bearbeitet sie im Browser, ohne sie je an einen Dritten zu übermitteln.',
    problem: {
      eyebrow: 'Das Problem',
      title: 'Was passiert, ohne dass es jemand bemerkt.',
      p1: 'Muss eine Arztpraxis oder eine Versicherungsstelle ein Dokument vor der Übermittlung konvertieren, zusammenfügen oder komprimieren, ist der übliche Reflex, eine online gefundene PDF-Suite zu öffnen. Die Datei wird dabei für die Dauer der Bearbeitung auf die Server dieses Anbieters hochgeladen — Server, die oft ausserhalb der Schweiz, mitunter ausserhalb Europas stehen.',
      p2: 'Dieser mehrmals wöchentlich wiederholte Vorgang stellt eine als solche zu dokumentierende Datenbearbeitung durch einen Dritten dar — und die Art der betroffenen Dokumente macht sie besonders heikel. Ein ärztlicher Bericht, ein Untersuchungsbefund oder ein Schreiben an eine Versicherung betrifft Gesundheitsdaten, eine Kategorie, die das revDSG und die DSGVO mit erhöhter Strenge regeln und die das Berufsgeheimnis seit jeher schützt.',
    },
    change: {
      eyebrow: 'Was VellumPDF ändert',
      title: 'Die Verarbeitung findet bei Ihnen statt, nicht anderswo.',
      body: 'Jedes Werkzeug von VellumPDF läuft im Browser Ihres Arbeitsplatzes. Wenn Sie einen Bericht oder einen Befund hochladen, ist es der Prozessor Ihres Computers, der ihn bearbeitet: Keine Datei verlässt Ihr Gerät, und kein VellumPDF-Server erhält je Zugriff darauf. Die vollständigen technischen Angaben finden Sie auf unserer Seite',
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
      step3: 'Bearbeiten Sie ein Dokument mit einem beliebigen VellumPDF-Werkzeug.',
      step4Pre: 'Stellen Sie fest,',
      step4Post:
        'dass keine einzige Anfrage mit Ihrer Datei abgeht — die Liste bleibt während der gesamten Verarbeitung stumm.',
    },
    gestes: {
      eyebrow: 'Die Handgriffe des Alltags',
      title: 'Sechs Aufgaben, die Sie schon heute erledigen — jetzt bei sich zu Hause.',
      items: [
        {
          title: 'Einen Bericht vor der Übermittlung an eine Versicherung schwärzen',
          body: 'Verdecken Sie Angaben, die das laufende Gesuch nicht betreffen: Der Text wird aus der Datei gelöscht, nicht nur mit einem schwarzen Balken überdeckt.',
        },
        {
          title: 'Einen gescannten Befund durchsuchbar machen',
          body: 'Ein am Scanner digitalisiertes Dokument wird zu durchsuchbarem und kopierbarem Text, ohne einen Online-Erkennungsdienst zu nutzen.',
        },
        {
          title: 'Ein Dossier zusammenstellen',
          body: 'Schreiben, Ergebnisse und Formulare: Vereinen Sie mehrere Dokumente zu einem einzigen geordneten PDF, bevor Sie es übermitteln oder archivieren.',
        },
        {
          title: 'Relevante Seiten extrahieren',
          body: 'Übermitteln Sie nur die für das laufende Gesuch nützlichen Seiten, statt eines vollständigen Dossiers für eine einzige Information.',
        },
        {
          title: 'Einen Versand schützen',
          body: 'Verschlüsseln Sie mit einem Passwort jedes Dokument, das die Praxis verlässt, bevor Sie es einer E-Mail beifügen.',
        },
        {
          title: 'Ein Formular fixieren',
          body: 'Einmal ausgefüllt, kann ein fixiertes Formular weder versehentlich noch durch eine unbefugte Hand mehr verändert werden.',
        },
      ],
    },
    notDo: {
      heading: 'Was VellumPDF nicht leistet',
      intro: 'Bei einem derart sensiblen Thema sind klare Grenzen angebracht.',
      items: [
        'VellumPDF gibt keinerlei medizinischen Rat, weder klinisch noch administrativ, und ersetzt in keiner Weise die Pflichten der ärztlichen Schweigepflicht.',
        'VellumPDF ist weder eine offizielle Zertifizierung noch ein Konformitätslabel: Es ist ein Werkzeug zur Dokumentenbearbeitung.',
        'VellumPDF ersetzt weder Ihr Verarbeitungsverzeichnis noch Ihre Risikoanalyse; es vereinfacht eine Zeile davon, nicht alle.',
        'VellumPDF erkennt Gesundheitsdaten in einem Dokument nicht automatisch: Sie entscheiden, was geschwärzt, extrahiert oder geschützt werden muss.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Für Ihre Praxis.',
      body: 'VellumPDF Cabinet ergänzt, was ein professioneller Einsatz erfordert: eine schriftliche Bestätigung zur Beilage in Ihr Verarbeitungsverzeichnis, eine im internen Netzwerk installierbare Version ohne Internetabhängigkeit sowie schriftlichen Support bei Fragen. Die Werkzeuge bleiben kostenlos; verrechnet wird nur dieses Umfeld.',
      ctaTarifs: 'Preise ansehen',
      ctaAttestation: 'Bearbeitungsnachweis erstellen',
    },
    mesh: {
      pre: 'Verwaltet Ihre Struktur auch Lohn- oder Personaldossiers? Siehe die Seite',
      linkLabel: 'Personalwesen und Lohnbuchhaltung',
    },
  },
  it: {
    badge: 'Studi medici e assicurazioni',
    h1a: 'Il segreto medico non si ferma',
    h1b: 'alla porta dello studio.',
    heroIntro:
      'Referti, resoconti, lettere destinate a un’assicurazione: i documenti che circolano in uno studio medico rientrano tra i dati personali più sensibili che esistano. VellumPDF li elabora nel browser, senza mai trasmetterli a terzi.',
    problem: {
      eyebrow: 'Il problema',
      title: 'Ciò che accade, senza che nessuno se ne accorga.',
      p1: 'Quando uno studio medico o un servizio assicurativo deve convertire, unire o comprimere un documento prima di trasmetterlo, il riflesso più comune resta aprire una suite PDF trovata online. Il file viene così caricato sui server di quel fornitore per la durata dell’elaborazione — server spesso ospitati fuori dalla Svizzera, talvolta fuori dall’Europa.',
      p2: 'Questo gesto, ripetuto più volte alla settimana, costituisce un trattamento di dati da parte di un terzo, da documentare come tale — e la natura dei documenti in questione lo rende particolarmente delicato. Un referto medico, un resoconto di esame o una lettera indirizzata a un’assicurazione riguarda dati sanitari, una categoria che la nLPD e il GDPR disciplinano con rigore accresciuto, e che il segreto professionale tutela da sempre.',
    },
    change: {
      eyebrow: 'Che cosa cambia con VellumPDF',
      title: 'L’elaborazione avviene da Lei, non altrove.',
      body: 'Ogni strumento di VellumPDF viene eseguito nel browser della Sua postazione di lavoro. Quando carica un referto o un resoconto, è il processore del Suo computer a elaborarlo: nessun file lascia il Suo dispositivo, e nessun server VellumPDF vi accede mai. Il dettaglio tecnico completo è disponibile sulla nostra pagina',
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
      step3: 'Elabori un documento con uno strumento qualsiasi di VellumPDF.',
      step4Pre: 'Constati',
      step4Post:
        'che nessuna richiesta parte con il Suo file — l’elenco resta muto per tutta la durata dell’elaborazione.',
    },
    gestes: {
      eyebrow: 'I gesti di ogni giorno',
      title: 'Sei compiti che già svolge, restando a casa Sua.',
      items: [
        {
          title: 'Oscurare un referto prima della trasmissione a un’assicurazione',
          body: 'Nasconda le informazioni non pertinenti alla richiesta in corso: il testo viene distrutto dal file, non semplicemente coperto da una fascia nera.',
        },
        {
          title: 'Rendere ricercabile un resoconto scansionato',
          body: 'Un documento digitalizzato allo scanner diventa un testo che si può ricercare e copiare, senza ricorrere a un servizio di riconoscimento online.',
        },
        {
          title: 'Assemblare un fascicolo',
          body: 'Lettere, risultati e moduli: riunisca più documenti in un unico PDF ordinato prima di trasmetterlo o archiviarlo.',
        },
        {
          title: 'Estrarre le pagine pertinenti',
          body: 'Trasmetta solo le pagine utili alla richiesta in corso, invece di un intero fascicolo per una sola informazione.',
        },
        {
          title: 'Proteggere un invio',
          body: 'Cifri con una password ogni documento destinato a uscire dallo studio, prima di allegarlo a un’e-mail.',
        },
        {
          title: 'Bloccare un modulo',
          body: 'Una volta compilato, un modulo appiattito non può più essere modificato per errore né da una mano indelicata.',
        },
      ],
    },
    notDo: {
      heading: 'Che cosa VellumPDF non fa',
      intro: 'Su un tema così delicato, meglio essere chiari sui limiti.',
      items: [
        'VellumPDF non fornisce alcun parere medico, né clinico né amministrativo, e non sostituisce in alcun modo gli obblighi del segreto professionale.',
        'VellumPDF non è né una certificazione ufficiale né un marchio di conformità: è uno strumento di elaborazione documenti.',
        'VellumPDF non sostituisce il Suo registro delle attività di trattamento né la Sua analisi dei rischi; ne semplifica una riga, non tutte.',
        'VellumPDF non rileva automaticamente i dati sanitari in un documento: spetta a Lei decidere che cosa deve essere oscurato, estratto o protetto.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Per il Suo studio.',
      body: 'VellumPDF Cabinet aggiunge ciò che richiede un uso professionale: un’attestazione scritta da versare nel Suo registro di trattamento, una versione installabile sulla Sua rete interna senza dipendere da internet, e un supporto scritto in caso di domande. Gli strumenti restano gratuiti; è questo ambiente a essere fatturato.',
      ctaTarifs: 'Vedere i prezzi',
      ctaAttestation: 'Generare una scheda di trattamento',
    },
    mesh: {
      pre: 'La Sua struttura gestisce anche salari o fascicoli HR? Veda la pagina',
      linkLabel: 'Risorse umane e salari',
    },
  },
  en: {
    badge: 'Medical practices and insurers',
    h1a: 'Medical confidentiality doesn’t stop',
    h1b: 'at the practice door.',
    heroIntro:
      'Reports, summaries, and letters addressed to an insurer: the documents that circulate through a medical practice are among the most sensitive personal data there is. VellumPDF processes them in the browser, without ever transmitting them to a third party.',
    problem: {
      eyebrow: 'The problem',
      title: 'What happens, without anyone noticing.',
      p1: 'When a medical practice or an insurance department needs to convert, merge, or compress a document before sending it, the most common reflex is still to open a PDF suite found online. The file is then uploaded to that provider’s servers for the duration of the processing — servers often hosted outside Switzerland, sometimes outside Europe.',
      p2: 'This action, repeated several times a week, constitutes data processing by a third party, to be documented as such — and the nature of the documents involved makes it particularly sensitive. A medical report, an examination summary, or a letter addressed to an insurer qualifies as health data, a category that the revised Swiss Federal Act on Data Protection (FADP) and the GDPR govern with heightened rigor, and that professional secrecy has long protected.',
    },
    change: {
      eyebrow: 'What VellumPDF changes',
      title: 'Processing happens on your machine, not elsewhere.',
      body: 'Every VellumPDF tool runs in your workstation’s browser. When you drop in a report or a summary, it’s your computer’s own processor that handles it: no file ever leaves your device, and no VellumPDF server ever gets access to it. The full technical detail is on our',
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
      step3: 'Process a document with any VellumPDF tool.',
      step4Pre: 'Notice',
      step4Post:
        'that not a single request goes out with your file — the list stays silent throughout the process.',
    },
    gestes: {
      eyebrow: 'Everyday tasks',
      title: 'Six tasks you already do — now staying local.',
      items: [
        {
          title: 'Redact a report before sending it to an insurer',
          body: 'Hide information unrelated to the current claim: the text is destroyed from the file, not just covered with a black bar.',
        },
        {
          title: 'Make a scanned report searchable',
          body: 'A document digitized by scanner becomes text you can search and copy, without going through an online recognition service.',
        },
        {
          title: 'Assemble a file',
          body: 'Letters, results, and forms: combine several documents into a single, ordered PDF before sending or archiving it.',
        },
        {
          title: 'Extract the relevant pages',
          body: 'Send only the pages relevant to the current claim, instead of a complete file for a single piece of information.',
        },
        {
          title: 'Protect a document before sending',
          body: 'Password-protect any document about to leave the practice, before attaching it to an email.',
        },
        {
          title: 'Flatten a form',
          body: 'Once filled in, a flattened form can no longer be altered by mistake or by an indiscreet hand.',
        },
      ],
    },
    notDo: {
      heading: 'What VellumPDF doesn’t do',
      intro: 'On a subject this sensitive, the limits deserve to be stated plainly.',
      items: [
        'VellumPDF gives no medical advice, clinical or administrative, and in no way replaces the obligations of professional secrecy.',
        'VellumPDF is neither an official certification nor a compliance label: it’s a document processing tool.',
        'VellumPDF doesn’t replace your record of processing activities or your risk analysis; it simplifies one line of it, not all of them.',
        'VellumPDF doesn’t automatically detect health data in a document: it’s up to you to decide what needs to be redacted, extracted, or protected.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'For your practice.',
      body: 'VellumPDF Cabinet — an annual license per firm — adds what professional use requires: a written attestation to file in your record of processing activities, a version installable on your internal network with no reliance on the internet, and written support for any questions. The tools remain free; it’s this environment that’s billed.',
      ctaTarifs: 'See pricing',
      ctaAttestation: 'Generate a processing record',
    },
    mesh: {
      pre: 'Does your organization also handle payroll or HR files? See the',
      linkLabel: 'Human resources and payroll page',
    },
  },
  es: {
    badge: 'Consultorios médicos y aseguradoras',
    h1a: 'El secreto médico no se detiene',
    h1b: 'en la puerta de la consulta.',
    heroIntro:
      'Informes, resúmenes, cartas dirigidas a una aseguradora: los documentos que circulan en un consultorio médico se encuentran entre los datos personales más sensibles que existen. VellumPDF los procesa en el navegador, sin transmitirlos jamás a un tercero.',
    problem: {
      eyebrow: 'El problema',
      title: 'Lo que ocurre, sin que nadie lo note.',
      p1: 'Cuando un consultorio médico o un servicio de seguros necesita convertir, unir o comprimir un documento antes de transmitirlo, el reflejo más habitual sigue siendo abrir una suite de PDF encontrada en línea. El archivo se sube entonces a los servidores de ese proveedor durante el procesamiento — servidores a menudo alojados fuera de Suiza, a veces fuera de Europa.',
      p2: 'Este gesto, repetido varias veces por semana, constituye un tratamiento de datos por parte de un tercero, que debe documentarse como tal — y la naturaleza de los documentos en cuestión lo vuelve particularmente delicado. Un informe médico, un resumen de examen o una carta dirigida a una aseguradora constituye datos de salud, una categoría que la nLPD y el RGPD regulan con un rigor reforzado, y que el secreto profesional protege desde hace tiempo.',
    },
    change: {
      eyebrow: 'Lo que cambia VellumPDF',
      title: 'El procesamiento tiene lugar en su equipo, no en otro lugar.',
      body: 'Cada herramienta de VellumPDF se ejecuta en el navegador de su puesto de trabajo. Cuando usted carga un informe o un resumen, es el procesador de su computadora el que lo trata: ningún archivo sale de su dispositivo, y ningún servidor de VellumPDF accede jamás a él. El detalle técnico completo figura en nuestra página',
      privacyLinkLabel: 'Privacidad',
    },
    proof: {
      heading: 'La prueba en diez segundos',
      intro: '¿No tiene ganas de creernos bajo palabra? Compruébelo usted mismo, sin necesidad de conocimientos técnicos.',
      step1Pre: 'Abra las herramientas de desarrollo de su navegador (tecla',
      step1Post: ').',
      step2Pre: 'Haga clic en la pestaña',
      step2Tab: 'Red',
      step2Post: '(o «Network»).',
      step3: 'Procese un documento con cualquier herramienta de VellumPDF.',
      step4Pre: 'Compruebe',
      step4Post:
        'que ninguna solicitud sale con su archivo — la lista permanece muda durante todo el procesamiento.',
    },
    gestes: {
      eyebrow: 'Los gestos del día a día',
      title: 'Seis tareas que ya realiza, sin salir de casa.',
      items: [
        {
          title: 'Censurar un informe antes de enviarlo a una aseguradora',
          body: 'Oculte la información que no concierne a la solicitud en curso: el texto se elimina del archivo, no solo se cubre con una franja negra.',
        },
        {
          title: 'Hacer que un resumen escaneado se pueda buscar',
          body: 'Un documento digitalizado con un escáner se convierte en un texto que se puede buscar y copiar, sin recurrir a un servicio de reconocimiento en línea.',
        },
        {
          title: 'Reunir un expediente',
          body: 'Cartas, resultados y formularios: reúna varios documentos en un solo PDF ordenado antes de transmitirlo o archivarlo.',
        },
        {
          title: 'Extraer las páginas pertinentes',
          body: 'Transmita solo las páginas útiles para la solicitud en curso, en lugar de un expediente completo por una sola información.',
        },
        {
          title: 'Proteger un envío',
          body: 'Cifre con una contraseña todo documento destinado a salir de la consulta, antes de adjuntarlo a un correo electrónico.',
        },
        {
          title: 'Fijar un formulario',
          body: 'Una vez completado, un formulario aplanado ya no puede modificarse por error ni por una mano indiscreta.',
        },
      ],
    },
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      intro: 'Sobre un tema tan sensible, mejor ser claros sobre los límites.',
      items: [
        'VellumPDF no ofrece ningún consejo médico, ni clínico ni administrativo, y no sustituye en absoluto las obligaciones del secreto profesional.',
        'VellumPDF no es ni una certificación oficial ni un sello de conformidad: es una herramienta de procesamiento de documentos.',
        'VellumPDF no sustituye su registro de actividades de tratamiento ni su análisis de riesgos; simplifica una línea de este, no todas.',
        'VellumPDF no detecta automáticamente los datos de salud en un documento: es usted quien decide qué debe censurarse, extraerse o protegerse.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Para su consulta.',
      body: 'VellumPDF Cabinet añade lo que exige un uso profesional: una certificación escrita para incorporar a su registro de tratamiento, una versión instalable en su red interna sin depender de internet, y soporte por escrito ante cualquier duda. Las herramientas siguen siendo gratuitas; es este entorno el que se factura.',
      ctaTarifs: 'Ver las tarifas',
      ctaAttestation: 'Generar una ficha de tratamiento',
    },
    mesh: {
      pre: '¿Su estructura también gestiona nóminas o expedientes de RR. HH.? Vea la página',
      linkLabel: 'Servicios de RR. HH. y nóminas',
    },
  },
  pt: {
    badge: 'Consultórios médicos e seguradoras',
    h1a: 'O sigilo médico não termina',
    h1b: 'na porta do consultório.',
    heroIntro:
      'Laudos, resumos, cartas endereçadas a uma seguradora: os documentos que circulam em um consultório médico estão entre os dados pessoais mais sensíveis que existem. O VellumPDF os processa no navegador, sem jamais transmiti-los a um terceiro.',
    problem: {
      eyebrow: 'O problema',
      title: 'O que acontece, sem que ninguém perceba.',
      p1: 'Quando um consultório médico ou um serviço de seguros precisa converter, juntar ou comprimir um documento antes de transmiti-lo, o reflexo mais comum continua sendo abrir uma suíte de PDF encontrada on-line. O arquivo é então enviado aos servidores desse fornecedor durante o processamento — servidores muitas vezes hospedados fora da Suíça, às vezes fora da Europa.',
      p2: 'Esse gesto, repetido várias vezes por semana, constitui um tratamento de dados por um terceiro, que deve ser documentado como tal — e a natureza dos documentos em questão o torna particularmente delicado. Um laudo médico, um resumo de exame ou uma carta endereçada a uma seguradora são dados de saúde, uma categoria que a nLPD e o RGPD regulam com rigor reforçado, e que o sigilo profissional protege há muito tempo.',
    },
    change: {
      eyebrow: 'O que o VellumPDF muda',
      title: 'O processamento acontece no seu computador, não em outro lugar.',
      body: 'Cada ferramenta do VellumPDF é executada no navegador do seu posto de trabalho. Quando você carrega um laudo ou um resumo, é o processador do seu computador que o processa: nenhum arquivo sai do seu dispositivo, e nenhum servidor do VellumPDF tem acesso a ele. O detalhe técnico completo está na nossa página',
      privacyLinkLabel: 'Privacidade',
    },
    proof: {
      heading: 'A prova em dez segundos',
      intro: 'Não quer acreditar na nossa palavra? Verifique você mesmo, sem precisar de conhecimentos técnicos.',
      step1Pre: 'Abra as ferramentas de desenvolvedor do seu navegador (tecla',
      step1Post: ').',
      step2Pre: 'Clique na aba',
      step2Tab: 'Rede',
      step2Post: '(ou «Network»).',
      step3: 'Processe um documento com qualquer ferramenta do VellumPDF.',
      step4Pre: 'Verifique',
      step4Post:
        'que nenhuma requisição sai com o seu arquivo — a lista permanece muda durante todo o processamento.',
    },
    gestes: {
      eyebrow: 'Os gestos do dia a dia',
      title: 'Seis tarefas que você já faz, sem sair do seu computador.',
      items: [
        {
          title: 'Ocultar um laudo antes de enviá-lo a uma seguradora',
          body: 'Esconda as informações que não dizem respeito ao pedido em curso: o texto é removido do arquivo, não apenas coberto por uma faixa preta.',
        },
        {
          title: 'Tornar pesquisável um resumo digitalizado',
          body: 'Um documento digitalizado com um scanner vira um texto que pode ser pesquisado e copiado, sem recorrer a um serviço de reconhecimento on-line.',
        },
        {
          title: 'Reunir um prontuário',
          body: 'Cartas, resultados e formulários: reúna vários documentos em um único PDF organizado antes de transmiti-lo ou arquivá-lo.',
        },
        {
          title: 'Extrair as páginas pertinentes',
          body: 'Transmita apenas as páginas úteis para o pedido em curso, em vez de um prontuário completo por uma única informação.',
        },
        {
          title: 'Proteger um envio',
          body: 'Criptografe com senha todo documento destinado a sair do consultório, antes de anexá-lo a um e-mail.',
        },
        {
          title: 'Fixar um formulário',
          body: 'Depois de preenchido, um formulário achatado não pode mais ser alterado por engano nem por mãos indiscretas.',
        },
      ],
    },
    notDo: {
      heading: 'O que o VellumPDF não faz',
      intro: 'Em um tema tão sensível, é melhor ser claro sobre os limites.',
      items: [
        'O VellumPDF não oferece nenhum conselho médico, clínico ou administrativo, e não substitui de forma alguma as obrigações do sigilo profissional.',
        'O VellumPDF não é nem uma certificação oficial nem um selo de conformidade: é uma ferramenta de processamento de documentos.',
        'O VellumPDF não substitui o seu registro de atividades de tratamento nem a sua análise de riscos; ele simplifica uma linha, não todas.',
        'O VellumPDF não detecta automaticamente os dados de saúde em um documento: é você quem decide o que deve ser ocultado, extraído ou protegido.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Para o seu consultório.',
      body: 'O VellumPDF Cabinet acrescenta o que um uso profissional exige: uma declaração escrita para incluir no seu registro de tratamentos, uma versão instalável na sua rede interna sem depender da internet e um suporte por escrito em caso de dúvida. As ferramentas continuam gratuitas; é esse enquadramento que é cobrado.',
      ctaTarifs: 'Ver os preços',
      ctaAttestation: 'Gerar uma ficha de tratamento',
    },
    mesh: {
      pre: 'A sua organização também lida com holerites ou dossiês de RH? Veja a página',
      linkLabel: 'Departamentos de RH e folha de pagamento',
    },
  },
  hi: {
    badge: 'चिकित्सा क्लिनिक और बीमा',
    h1a: 'चिकित्सकीय गोपनीयता रुकती नहीं',
    h1b: 'क्लिनिक के दरवाज़े पर।',
    heroIntro:
      'रिपोर्ट, जाँच के विवरण, किसी बीमाकर्ता को भेजे जाने वाले पत्र: किसी चिकित्सा क्लिनिक में घूमने वाले दस्तावेज़ मौजूद सबसे संवेदनशील व्यक्तिगत डेटा में गिने जाते हैं। VellumPDF उन्हें ब्राउज़र में प्रोसेस करता है, कभी किसी तीसरे पक्ष को भेजे बिना।',
    problem: {
      eyebrow: 'समस्या',
      title: 'जो होता है, और किसी का ध्यान नहीं जाता।',
      p1: 'जब किसी चिकित्सा क्लिनिक या बीमा सेवा को कोई दस्तावेज़ भेजने से पहले बदलना, मर्ज करना या कंप्रेस करना होता है, तो सबसे आम आदत ऑनलाइन मिल गया कोई PDF सूट खोल लेने की है। फ़ाइल तब प्रोसेसिंग के समय के लिए उस सेवा-प्रदाता के सर्वरों पर अपलोड हो जाती है — सर्वर जो अक्सर स्विट्ज़रलैंड के बाहर, कभी-कभी यूरोप के बाहर होते हैं।',
      p2: 'यह क्रिया, हफ़्ते में कई बार दोहराई जाने पर, तीसरे पक्ष द्वारा डेटा की प्रोसेसिंग है, जिसे वैसा ही दर्ज करना पड़ता है — और संबंधित दस्तावेज़ों की प्रकृति इसे ख़ास तौर पर नाज़ुक बनाती है। चिकित्सा रिपोर्ट, जाँच का विवरण या किसी बीमाकर्ता को भेजा गया पत्र स्वास्थ्य डेटा में आता है, एक ऐसी श्रेणी जिसे nLPD और GDPR अतिरिक्त सख़्ती से नियंत्रित करते हैं, और जिसकी रक्षा पेशेवर गोपनीयता लंबे समय से करती आई है।',
    },
    change: {
      eyebrow: 'VellumPDF क्या बदलता है',
      title: 'प्रोसेसिंग आपके यहाँ होती है, कहीं और नहीं।',
      body: 'VellumPDF का हर टूल आपके कार्य-केंद्र के ब्राउज़र में चलता है। जब आप कोई रिपोर्ट या विवरण डालते हैं, तो उसे आपके कंप्यूटर का प्रोसेसर प्रोसेस करता है: कोई फ़ाइल आपके डिवाइस से बाहर नहीं जाती, और कोई VellumPDF सर्वर उस तक कभी नहीं पहुँचता। पूरा तकनीकी ब्यौरा हमारे इस पृष्ठ पर है:',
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
      step3: 'VellumPDF के किसी भी टूल से कोई दस्तावेज़ प्रोसेस करें।',
      step4Pre: 'ध्यान दें',
      step4Post:
        'कि आपकी फ़ाइल के साथ कोई अनुरोध नहीं जाता — पूरी प्रोसेसिंग के दौरान सूची खाली रहती है।',
    },
    gestes: {
      eyebrow: 'रोज़मर्रा के काम',
      title: 'छह काम जो आप पहले से करते हैं, अपने यहाँ रहकर।',
      items: [
        {
          title: 'बीमाकर्ता को भेजने से पहले रिपोर्ट रिडैक्ट करना',
          body: 'जो जानकारी मौजूदा अनुरोध से जुड़ी नहीं है, उसे छिपाएँ: टेक्स्ट फ़ाइल से नष्ट होता है, सिर्फ़ काली पट्टी से नहीं ढका जाता।',
        },
        {
          title: 'स्कैन किए विवरण को खोजने योग्य बनाना',
          body: 'स्कैनर से डिजिटल किया गया दस्तावेज़ ऐसा टेक्स्ट बन जाता है जिसे खोजा और कॉपी किया जा सकता है, किसी ऑनलाइन पहचान सेवा से गुज़रे बिना।',
        },
        {
          title: 'फ़ाइल जोड़ना',
          body: 'पत्र, नतीजे और फ़ॉर्म: भेजने या संग्रहित करने से पहले कई दस्तावेज़ों को एक ही क्रमबद्ध PDF में जोड़ें।',
        },
        {
          title: 'काम के पृष्ठ निकालना',
          body: 'सिर्फ़ वही पृष्ठ भेजें जो मौजूदा अनुरोध के काम के हैं, एक ही जानकारी के लिए पूरी फ़ाइल नहीं।',
        },
        {
          title: 'भेजी जाने वाली चीज़ सुरक्षित करना',
          body: 'क्लिनिक से बाहर जाने वाले हर दस्तावेज़ को ईमेल में लगाने से पहले पासवर्ड से एन्क्रिप्ट करें।',
        },
        {
          title: 'फ़ॉर्म स्थिर करना',
          body: 'भरने के बाद, फ़्लैटन किया गया फ़ॉर्म न गलती से, न किसी बेईमान हाथ से बदला जा सकता है।',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      intro: 'इतने संवेदनशील विषय पर सीमाओं को साफ़ बता देना ही बेहतर है।',
      items: [
        'VellumPDF कोई चिकित्सकीय राय नहीं देता, न नैदानिक न प्रशासनिक, और पेशेवर गोपनीयता के दायित्वों की जगह किसी भी तरह नहीं लेता।',
        'VellumPDF न कोई आधिकारिक प्रमाणन है न अनुपालन का कोई लेबल: यह दस्तावेज़ प्रोसेसिंग का एक टूल है।',
        'VellumPDF आपके प्रोसेसिंग गतिविधियों के रजिस्टर या आपके जोखिम-विश्लेषण की जगह नहीं लेता; वह उसकी एक पंक्ति सरल करता है, सारी नहीं।',
        'VellumPDF किसी दस्तावेज़ में स्वास्थ्य डेटा अपने आप नहीं पहचानता: क्या रिडैक्ट, एक्सट्रैक्ट या सुरक्षित करना है, यह आप तय करते हैं।',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'आपके क्लिनिक के लिए।',
      body: 'VellumPDF Cabinet वह जोड़ता है जो पेशेवर इस्तेमाल की माँग है: आपके प्रोसेसिंग रजिस्टर में जोड़ने के लिए एक लिखित सत्यापन पत्र, इंटरनेट पर निर्भर हुए बिना आपके आंतरिक नेटवर्क पर इंस्टॉल होने वाला संस्करण, और किसी सवाल के लिए लिखित सहायता। टूल मुफ़्त रहते हैं; यही वातावरण है जिसका शुल्क लिया जाता है।',
      ctaTarifs: 'कीमतें देखें',
      ctaAttestation: 'प्रोसेसिंग पत्र बनाएँ',
    },
    mesh: {
      pre: 'क्या आपकी संस्था पेरोल या एचआर फ़ाइलें भी सँभालती है? पृष्ठ देखें',
      linkLabel: 'एचआर और पेरोल विभाग',
    },
  },
  ar: {
    badge: 'العيادات الطبية وشركات التأمين',
    h1a: 'السر الطبي لا يتوقف',
    h1b: 'عند باب العيادة.',
    heroIntro:
      'التقارير والمحاضر والرسائل الموجهة إلى شركة تأمين: المستندات المتداولة في عيادة طبية من أكثر البيانات الشخصية حساسية على الإطلاق. ويعالجها VellumPDF داخل المتصفح، دون أن يرسلها أبدًا إلى طرف ثالث.',
    problem: {
      eyebrow: 'المشكلة',
      title: 'ما يحدث دون أن يلاحظه أحد.',
      p1: 'عندما تحتاج عيادة طبية أو جهة تأمين إلى تحويل مستند أو دمجه أو ضغطه قبل إرساله، يبقى رد الفعل الأكثر شيوعًا هو فتح حزمة PDF موجودة على الإنترنت. فيُرفع الملف إلى خوادم هذا المزوّد طوال مدة المعالجة — وهي خوادم تُستضاف غالبًا خارج سويسرا، وأحيانًا خارج أوروبا.',
      p2: 'وهذه العملية، المتكررة عدة مرات في الأسبوع، تُعدّ معالجة بيانات من قبل طرف ثالث، يجب توثيقها بصفتها كذلك — وطبيعة المستندات المعنية تجعلها شديدة الحساسية. فالتقرير الطبي أو محضر الفحص أو الرسالة الموجهة إلى شركة تأمين تندرج ضمن بيانات الصحة، وهي فئة يضبطها nLPD وGDPR بصرامة أشد، ويحميها السر المهني منذ زمن طويل.',
    },
    change: {
      eyebrow: 'ما الذي يغيّره VellumPDF',
      title: 'تجري المعالجة عندك، لا في مكان آخر.',
      body: 'تعمل كل أداة في VellumPDF داخل متصفح محطة عملك. وعندما تفلت تقريرًا أو محضرًا، فإن معالج حاسوبك هو الذي يعالجه: لا يغادر أي ملف جهازك، ولا يملك أي خادم لـ VellumPDF الوصول إليه أبدًا. والتفاصيل التقنية الكاملة في صفحتنا',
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
      step3: 'عالج مستندًا بأي أداة من أدوات VellumPDF.',
      step4Pre: 'لاحظ',
      step4Post:
        'أنه لا يخرج أي طلب يحمل ملفك — تبقى القائمة صامتة طوال المعالجة.',
    },
    gestes: {
      eyebrow: 'عمليات الحياة اليومية',
      title: 'ست مهام تنجزها بالفعل، وأنت في مكانك.',
      items: [
        {
          title: 'تسويد تقرير قبل إرساله إلى شركة تأمين',
          body: 'أخفِ المعلومات التي لا تتعلق بالطلب الجاري: فيُتلَف النص من الملف، ولا يُغطّى فحسب بشريط أسود.',
        },
        {
          title: 'جعل محضر ممسوح ضوئيًا قابلًا للبحث',
          body: 'يصبح المستند الممسوح بالماسح نصًا يمكن البحث فيه ونسخه، دون المرور بخدمة تعرّف عبر الإنترنت.',
        },
        {
          title: 'تجميع ملف',
          body: 'رسائل ونتائج ونماذج: اجمع عدة مستندات في ملف PDF واحد مرتب قبل إرساله أو أرشفته.',
        },
        {
          title: 'استخراج الصفحات ذات الصلة',
          body: 'أرسل فقط الصفحات المفيدة للطلب الجاري، بدل ملف كامل من أجل معلومة واحدة.',
        },
        {
          title: 'حماية إرسال',
          body: 'شفّر بكلمة مرور كل مستند معدّ لمغادرة العيادة، قبل إرفاقه برسالة بريد إلكتروني.',
        },
        {
          title: 'تثبيت نموذج',
          body: 'بمجرد تعبئته، لا يمكن لنموذج مسطَّح أن يُعدَّل عن طريق الخطأ ولا بيد غير أمينة.',
        },
      ],
    },
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      intro: 'في موضوع بهذه الحساسية، من الأفضل أن نوضح الحدود.',
      items: [
        'لا يقدّم VellumPDF أي رأي طبي، لا سريري ولا إداري، ولا يحل بأي حال محل التزامات السر المهني.',
        'VellumPDF ليس شهادة رسمية ولا علامة امتثال: إنه أداة لمعالجة المستندات.',
        'لا يحل VellumPDF محل سجل أنشطة المعالجة لديك ولا تحليل المخاطر؛ بل يبسّط سطرًا واحدًا منه، لا كل السطور.',
        'لا يكتشف VellumPDF بيانات الصحة تلقائيًا في مستند: فأنت من يقرر ما يجب تسويده أو استخراجه أو حمايته.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'لعيادتك.',
      body: 'يضيف VellumPDF Cabinet ما يفرضه الاستخدام المهني: شهادة مكتوبة تُضم إلى سجل المعالجة لديك، ونسخة قابلة للتثبيت على شبكتك الداخلية دون الاعتماد على الإنترنت، ودعمًا مكتوبًا عند أي سؤال. وتبقى الأدوات مجانية؛ وهذه البيئة هي ما يُفوتَر.',
      ctaTarifs: 'عرض الأسعار',
      ctaAttestation: 'إنشاء ورقة معالجة',
    },
    mesh: {
      pre: 'هل تدير مؤسستك أيضًا رواتب أو ملفات موارد بشرية؟ راجع صفحة',
      linkLabel: 'الموارد البشرية والرواتب',
    },
  },
  th: {
    badge: 'คลินิกและบริษัทประกัน',
    h1a: 'ความลับทางการแพทย์ไม่ได้สิ้นสุด',
    h1b: 'ที่ประตูคลินิก',
    heroIntro:
      'รายงาน บันทึกสรุป จดหมายถึงบริษัทประกัน เอกสารที่หมุนเวียนในคลินิกเป็นข้อมูลส่วนบุคคลที่ละเอียดอ่อนที่สุดประเภทหนึ่งที่มีอยู่ VellumPDF ประมวลผลในเบราว์เซอร์ โดยไม่ส่งให้บุคคลที่สามเลย',
    problem: {
      eyebrow: 'ปัญหา',
      title: 'สิ่งที่เกิดขึ้นโดยไม่มีใครสังเกต',
      p1: 'เมื่อคลินิกหรือแผนกประกันต้องแปลง รวม หรือบีบอัดเอกสารก่อนส่ง ปฏิกิริยาแรกที่พบบ่อยที่สุดยังคงเป็นการเปิดชุดเครื่องมือ PDF ที่หาเจอบนอินเทอร์เน็ต ไฟล์จึงถูกอัปโหลดไปยังเซิร์ฟเวอร์ของผู้ให้บริการรายนั้นตลอดเวลาที่ประมวลผล ซึ่งเซิร์ฟเวอร์มักโฮสต์อยู่นอกสวิตเซอร์แลนด์ บางครั้งนอกยุโรป',
      p2: 'การกระทำนี้ ซึ่งทำซ้ำหลายครั้งต่อสัปดาห์ ถือเป็นการประมวลผลข้อมูลโดยบุคคลที่สามและต้องบันทึกเช่นนั้น และลักษณะของเอกสารที่เกี่ยวข้องทำให้เรื่องนี้ละเอียดอ่อนเป็นพิเศษ รายงานทางการแพทย์ บันทึกสรุปการตรวจ หรือจดหมายถึงบริษัทประกันเป็นข้อมูลสุขภาพ ซึ่งเป็นประเภทที่ nLPD และ GDPR กำกับดูแลอย่างเข้มงวดยิ่งขึ้น และความลับทางวิชาชีพคุ้มครองมาช้านาน',
    },
    change: {
      eyebrow: 'สิ่งที่ VellumPDF เปลี่ยน',
      title: 'การประมวลผลเกิดขึ้นที่บ้านคุณ ไม่ใช่ที่อื่น',
      body: 'ทุกเครื่องมือของ VellumPDF ทำงานในเบราว์เซอร์ของเครื่องทำงานของคุณ เมื่อคุณวางรายงานหรือบันทึกสรุป โปรเซสเซอร์ของคอมพิวเตอร์คุณเป็นผู้ประมวลผล ไม่มีไฟล์ใดออกจากอุปกรณ์ของคุณ และไม่มีเซิร์ฟเวอร์ของ VellumPDF เข้าถึงได้เลย รายละเอียดทางเทคนิคทั้งหมดอยู่ในหน้า',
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
      step3: 'ประมวลผลเอกสารด้วยเครื่องมือใดก็ได้ของ VellumPDF',
      step4Pre: 'สังเกตว่า',
      step4Post:
        'ไม่มีคำขอใดออกไปพร้อมกับไฟล์ของคุณ รายการยังคงว่างเปล่าตลอดการประมวลผล',
    },
    gestes: {
      eyebrow: 'งานที่ทำทุกวัน',
      title: 'งานหกอย่างที่คุณทำอยู่แล้ว โดยไม่ต้องออกจากที่ของคุณ',
      items: [
        {
          title: 'ปกปิดข้อมูลในรายงานก่อนส่งให้บริษัทประกัน',
          body: 'ปกปิดข้อมูลที่ไม่เกี่ยวกับคำขอที่กำลังดำเนินการ ข้อความถูกทำลายออกจากไฟล์ ไม่ใช่เพียงถูกปิดทับด้วยแถบสีดำ',
        },
        {
          title: 'ทำให้บันทึกสรุปที่สแกนค้นหาได้',
          body: 'เอกสารที่สแกนด้วยเครื่องสแกนกลายเป็นข้อความที่ค้นหาและคัดลอกได้ โดยไม่ต้องผ่านบริการรู้จำข้อความออนไลน์',
        },
        {
          title: 'ประกอบแฟ้มเอกสาร',
          body: 'จดหมาย ผลตรวจ และแบบฟอร์ม รวมหลายเอกสารเป็น PDF เดียวที่เรียงลำดับแล้วก่อนส่งหรือเก็บถาวร',
        },
        {
          title: 'ดึงหน้าที่เกี่ยวข้อง',
          body: 'ส่งเฉพาะหน้าที่จำเป็นต่อคำขอที่กำลังดำเนินการ แทนที่จะส่งแฟ้มทั้งชุดเพื่อข้อมูลเพียงอย่างเดียว',
        },
        {
          title: 'ป้องกันการส่ง',
          body: 'เข้ารหัสด้วยรหัสผ่านทุกเอกสารที่จะออกจากคลินิก ก่อนแนบกับอีเมล',
        },
        {
          title: 'ตรึงแบบฟอร์ม',
          body: 'เมื่อกรอกแล้ว แบบฟอร์มที่แฟลตเทนจะแก้ไขโดยพลาดหรือโดยมือที่ไม่หวังดีไม่ได้อีก',
        },
      ],
    },
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      intro: 'ในหัวข้อที่ละเอียดอ่อนเช่นนี้ ขอบอกข้อจำกัดให้ชัดเจน',
      items: [
        'VellumPDF ไม่ให้คำแนะนำทางการแพทย์ ทั้งทางคลินิกและทางธุรการ และไม่ได้มาแทนภาระผูกพันด้านความลับทางวิชาชีพแต่อย่างใด',
        'VellumPDF ไม่ใช่การรับรองอย่างเป็นทางการหรือเครื่องหมายแสดงความสอดคล้อง แต่เป็นเครื่องมือประมวลผลเอกสาร',
        'VellumPDF ไม่ได้มาแทนทะเบียนบันทึกกิจกรรมการประมวลผลหรือการวิเคราะห์ความเสี่ยงของคุณ แต่ช่วยลดไปหนึ่งบรรทัด ไม่ใช่ทุกบรรทัด',
        'VellumPDF ไม่ตรวจจับข้อมูลสุขภาพในเอกสารโดยอัตโนมัติ คุณเป็นผู้ตัดสินใจว่าสิ่งใดต้องปกปิด ดึงออก หรือป้องกัน',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'สำหรับคลินิกของคุณ',
      body: 'VellumPDF Cabinet เพิ่มสิ่งที่การใช้งานเชิงวิชาชีพกำหนด ได้แก่ ใบรับรองเป็นลายลักษณ์อักษรที่นำไปเก็บในทะเบียนการประมวลผลของคุณ เวอร์ชันที่ติดตั้งบนเครือข่ายภายในโดยไม่ต้องพึ่งอินเทอร์เน็ต และการสนับสนุนเป็นลายลักษณ์อักษรเมื่อมีคำถาม เครื่องมือยังคงฟรี สิ่งที่เรียกเก็บเงินคือสภาพแวดล้อมนี้',
      ctaTarifs: 'ดูราคา',
      ctaAttestation: 'สร้างเอกสารบันทึกการประมวลผล',
    },
    mesh: {
      pre: 'องค์กรของคุณจัดการเงินเดือนหรือแฟ้มบุคคลด้วยหรือไม่ ดูหน้า',
      linkLabel: 'ฝ่ายบุคคลและเงินเดือน',
    },
  },
  ja: {
    badge: '医療機関と保険会社',
    h1a: '医師の守秘義務は、',
    h1b: '診察室のドアで終わりません。',
    heroIntro:
      '診断書、サマリー、保険会社宛ての書簡。診療所で行き交う書類は、存在するなかでも、特に機密性の高い個人データです。VellumPDFは、それらをブラウザー内で処理し、第三者に送信することは決してありません。',
    problem: {
      eyebrow: '問題',
      title: '誰にも気づかれないまま、起きていること。',
      p1: '診療所や保険の担当部署が、書類を送る前に、変換、結合、圧縮をする必要があるとき、いちばんよくある反射的な行動は、今でも、オンラインで見つけたPDFサービスを開くことです。すると、処理のあいだ、ファイルがその事業者のサーバーに送られます。そのサーバーは、スイス国外、ときにはヨーロッパ外でホスティングされていることが多くあります。',
      p2: '週に何度も繰り返されるこの操作は、第三者によるデータ処理にあたり、そのように記録されなければなりません。しかも、対象の書類の性質が、これを特にデリケートにします。診断書、検査のサマリー、保険会社宛ての書簡は、健康に関するデータです。nLPDとGDPRが、より厳格に規律する区分であり、守秘義務が、昔から守ってきたものです。',
    },
    change: {
      eyebrow: 'VellumPDFが変えること',
      title: '処理は、他の場所ではなく、あなたのパソコンで行われます。',
      body: 'VellumPDFの各ツールは、作業用端末のブラウザー内で実行されます。診断書やサマリーを読み込むと、お使いのパソコンのプロセッサーがそれを処理します。ファイルがデバイスの外に出ることはなく、VellumPDFのサーバーが、それにアクセスすることもありません。詳しい技術的な内容は、次のページに記載しています：',
      privacyLinkLabel: 'プライバシー',
    },
    proof: {
      heading: '10秒でわかる証拠',
      intro: '当社の言葉を信じたくないですか？ ご自身で確かめてください。技術的な知識は要りません。',
      step1Pre: 'お使いのブラウザーの開発者ツールを開きます（キー：',
      step1Post: '）。',
      step2Pre: '次のタブをクリックします：',
      step2Tab: 'ネットワーク',
      step2Post: '（英語表示では「Network」）。',
      step3: 'VellumPDFの任意のツールで、ドキュメントを処理します。',
      step4Pre: '確認します：',
      step4Post:
        'ファイルを含むリクエストが、1つも送信されていません。処理のあいだ、一覧はずっと静かなままです。',
    },
    gestes: {
      eyebrow: '日常の操作',
      title: 'すでに行っている6つの作業を、パソコンの外に出さずに。',
      items: [
        {
          title: '保険会社に送る前に、診断書を墨消しする',
          body: '今回の請求に関係のない情報を隠します。テキストは、黒い帯で覆うだけでなく、ファイルから取り除かれます。',
        },
        {
          title: 'スキャンしたサマリーを、検索できるようにする',
          body: 'スキャナーで取り込んだドキュメントが、検索もコピーもできるテキストになります。オンラインの文字認識サービスに頼る必要はありません。',
        },
        {
          title: 'カルテをまとめる',
          body: '書簡、検査結果、書式。送ったり保管したりする前に、複数のドキュメントを、整理された1つのPDFにまとめます。',
        },
        {
          title: '該当するページを抽出する',
          body: '1つの情報のためにカルテ全体を送るのではなく、今回の請求に必要なページだけを送ります。',
        },
        {
          title: '送付を保護する',
          body: '診療所の外に出るドキュメントは、メールに添付する前に、すべてパスワードで暗号化します。',
        },
        {
          title: 'フォームを固定する',
          body: '記入したあとのフラット化したフォームは、うっかりでも、他人の手によっても、もう変更できません。',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDFにできないこと',
      intro: '特にデリケートなテーマだからこそ、限界ははっきり述べておくのがよいでしょう。',
      items: [
        'VellumPDFは、医療、臨床、事務についての助言を提供せず、守秘義務を、少しも代わりに果たすものではありません。',
        'VellumPDFは、公式の認証でも、適合のラベルでもありません。ドキュメントを処理するツールです。',
        'VellumPDFは、処理活動の記録や、リスク分析の代わりにはなりません。簡素にするのは1行であって、すべてではありません。',
        'VellumPDFは、ドキュメント内の健康データを自動で検出しません。何を隠し、抽出し、保護するかを決めるのは、あなたです。',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: '貴院のために。',
      body: 'VellumPDF Cabinetは、業務での利用に必要なものを加えます。処理記録に含められる書面の宣言書、インターネットに依存せず社内ネットワークにインストールできる版、疑問が生じたときの書面でのサポートです。ツールは、これまでどおり無料です。料金をいただくのは、この枠組みの部分です。',
      ctaTarifs: '料金を見る',
      ctaAttestation: '処理記録の資料を作成',
    },
    mesh: {
      pre: '貴組織では、給与明細や人事の書類も扱っていますか？ こちらのページをご覧ください：',
      linkLabel: '人事と給与計算',
    },
  },
  uk: {
    badge: 'Медичні кабінети та страхові компанії',
    h1a: 'Лікарська таємниця не закінчується',
    h1b: 'біля дверей кабінету.',
    heroIntro:
      'Висновки, виписки, листи до страхової компанії: документи, що циркулюють у медичному кабінеті, належать до найчутливіших персональних даних, які існують. VellumPDF обробляє їх у браузері, ніколи не передаючи третій стороні.',
    problem: {
      eyebrow: 'Проблема',
      title: 'Що відбувається, коли ніхто цього не помічає.',
      p1: 'Коли медичному кабінету чи страховому відділу треба конвертувати, обʼєднати чи стиснути документ перед його передаванням, найпоширеніший рефлекс — відкрити набір PDF-інструментів, знайдений в інтернеті. Тоді файл під час обробки надсилається на сервери цього постачальника: сервери часто розміщені за межами Швейцарії, іноді за межами Європи.',
      p2: 'Ця дія, повторювана кілька разів на тиждень, є обробкою даних третьою стороною, яку треба документувати як таку, а характер відповідних документів робить її особливо делікатною. Медичний висновок, виписка з обстеження чи лист до страхової компанії — це дані про здоровʼя, категорія, яку nLPD і GDPR регулюють із посиленою суворістю й яку професійна таємниця здавна захищає.',
    },
    change: {
      eyebrow: 'Що змінює VellumPDF',
      title: 'Обробка відбувається на Вашому компʼютері, а не деінде.',
      body: 'Кожен інструмент VellumPDF виконується в браузері Вашого робочого місця. Коли Ви завантажуєте висновок чи виписку, їх обробляє процесор Вашого компʼютера: жоден файл не залишає Вашого пристрою, і жоден сервер VellumPDF не має до нього доступу. Повний технічний опис наведено на нашій сторінці',
      privacyLinkLabel: 'Конфіденційність',
    },
    proof: {
      heading: 'Доказ за десять секунд',
      intro: 'Не хочете вірити нам на слово? Перевірте самі, технічних знань не потрібно.',
      step1Pre: 'Відкрийте інструменти розробника у Вашому браузері (клавіша',
      step1Post: ').',
      step2Pre: 'Натисніть на вкладку',
      step2Tab: 'Мережа',
      step2Post: '(або «Network»).',
      step3: 'Обробіть документ будь-яким інструментом VellumPDF.',
      step4Pre: 'Переконайтеся,',
      step4Post:
        'що жоден запит із Вашим файлом не виходить: список залишається німим протягом усієї обробки.',
    },
    gestes: {
      eyebrow: 'Щоденні дії',
      title: 'Шість завдань, які Ви вже виконуєте, не виходячи зі свого компʼютера.',
      items: [
        {
          title: 'Приховати дані у висновку перед надсиланням до страхової компанії',
          body: 'Приховайте відомості, що не стосуються поточного запиту: текст видаляється з файлу, а не просто закривається чорною смугою.',
        },
        {
          title: 'Зробити відсканований витяг придатним для пошуку',
          body: 'Документ, відсканований сканером, стає текстом, у якому можна шукати й який можна копіювати, без звернення до онлайн-сервісу розпізнавання.',
        },
        {
          title: 'Зібрати медичну картку',
          body: 'Листи, результати й форми: зберіть кілька документів в один упорядкований PDF, перш ніж передавати чи архівувати його.',
        },
        {
          title: 'Витягти доречні сторінки',
          body: 'Передайте лише сторінки, корисні для поточного запиту, а не цілу медичну картку заради однієї відомості.',
        },
        {
          title: 'Захистити відправлення',
          body: 'Зашифруйте паролем кожен документ, призначений залишити кабінет, перш ніж додавати його до електронного листа.',
        },
        {
          title: 'Зафіксувати форму',
          body: 'Після заповнення зведена форма вже не може бути змінена ні помилково, ні нескромними руками.',
        },
      ],
    },
    notDo: {
      heading: 'Чого VellumPDF не робить',
      intro: 'У такій чутливій темі краще чітко сказати про межі.',
      items: [
        'VellumPDF не надає жодних медичних, клінічних чи адміністративних порад і ніяк не замінює зобовʼязань професійної таємниці.',
        'VellumPDF не є ні офіційною сертифікацією, ні знаком відповідності: це інструмент обробки документів.',
        'VellumPDF не замінює Ваш реєстр діяльності з обробки даних і Ваш аналіз ризиків; він спрощує один рядок, а не всі.',
        'VellumPDF не виявляє автоматично дані про здоровʼя в документі: саме Ви вирішуєте, що треба приховати, витягти чи захистити.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Для Вашого кабінету.',
      body: 'VellumPDF Cabinet додає те, чого вимагає професійне використання: письмову довідку для додавання до Вашого реєстру обробки даних, версію для встановлення у Вашій внутрішній мережі без залежності від інтернету та письмову підтримку на випадок сумніву. Інструменти залишаються безкоштовними; платним є саме цей супровід.',
      ctaTarifs: 'Переглянути ціни',
      ctaAttestation: 'Створити довідку про обробку даних',
    },
    mesh: {
      pre: 'Ваша організація також працює з розрахунковими листками чи кадровими досьє? Перегляньте сторінку',
      linkLabel: 'Відділи кадрів і розрахунку заробітної плати',
    },
  },
  ko: {
    badge: '병의원 및 보험사',
    h1a: '의료 비밀은 진료실 문에서',
    h1b: '끝나지 않습니다.',
    heroIntro:
      '진단서, 요약서, 보험사에 보내는 서신: 병원에서 오가는 문서는 존재하는 개인정보 중에서도 가장 민감한 부류에 속합니다. VellumPDF는 이 문서들을 브라우저에서 처리하며, 제3자에게 전송하지 않습니다.',
    problem: {
      eyebrow: '문제',
      title: '아무도 모르는 사이에 일어나는 일.',
      p1: '병의원이나 보험 부서가 문서를 전달하기 전에 변환하거나, 병합하거나, 압축해야 할 때 가장 흔한 반응은 여전히 온라인에서 찾은 PDF 도구를 여는 것입니다. 그러면 파일은 처리되는 동안 그 공급업체의 서버로 전송됩니다. 그 서버는 스위스 밖, 때로는 유럽 밖에 호스팅되어 있는 경우가 많습니다.',
      p2: '일주일에 여러 번 반복되는 이 행동은 제3자에 의한 데이터 처리에 해당하며 그렇게 기록되어야 합니다. 더구나 문제가 되는 문서의 성격 때문에 특히 민감합니다. 진단서, 검사 요약서, 보험사에 보내는 서신은 건강 정보이며, nLPD와 GDPR이 강화된 엄격함으로 규율하고 직업상 비밀이 오래전부터 보호해 온 범주입니다.',
    },
    change: {
      eyebrow: 'VellumPDF가 바꾸는 것',
      title: '처리는 다른 곳이 아니라 사용자의 컴퓨터에서 이루어집니다.',
      body: 'VellumPDF의 모든 도구는 업무용 컴퓨터의 브라우저에서 실행됩니다. 진단서나 요약서를 불러오면 컴퓨터의 프로세서가 이를 처리합니다. 어떤 파일도 기기 밖으로 나가지 않으며, VellumPDF의 어떤 서버도 이에 접근할 수 없습니다. 기술적인 전체 내용은 다음 페이지에서 확인하세요:',
      privacyLinkLabel: '개인정보 보호',
    },
    proof: {
      heading: '10초 만에 확인하는 증거',
      intro: '저희 말을 믿고 싶지 않으신가요? 기술 지식 없이도 직접 확인해 보세요.',
      step1Pre: '브라우저의 개발자 도구를 여세요(키:',
      step1Post: ').',
      step2Pre: '다음 탭을 클릭하세요:',
      step2Tab: '네트워크',
      step2Post: '(또는 「Network」).',
      step3: 'VellumPDF의 아무 도구로 문서를 처리하세요.',
      step4Pre: '확인하세요:',
      step4Post:
        '파일이 담긴 요청이 나가지 않으며, 처리하는 동안 목록은 내내 조용합니다.',
    },
    gestes: {
      eyebrow: '일상의 작업',
      title: '이미 하고 있는 여섯 가지 작업, 컴퓨터를 떠나지 않고.',
      items: [
        {
          title: '보험사에 보내기 전에 진단서의 민감 정보 가리기',
          body: '진행 중인 요청과 관련 없는 정보를 가리세요. 텍스트는 검은 띠로 덮이는 것이 아니라 파일에서 제거됩니다.',
        },
        {
          title: '스캔한 요약서를 검색 가능하게 만들기',
          body: '스캐너로 읽은 문서가 검색하고 복사할 수 있는 텍스트가 되며, 온라인 인식 서비스를 이용하지 않아도 됩니다.',
        },
        {
          title: '진료 서류 모으기',
          body: '서신, 결과지, 양식: 전달하거나 보관하기 전에 여러 문서를 정리된 PDF 하나로 모으세요.',
        },
        {
          title: '관련 있는 페이지만 추출하기',
          body: '정보 하나 때문에 진료 서류 전체를 보내는 대신, 진행 중인 요청에 필요한 페이지만 전달하세요.',
        },
        {
          title: '전송 문서 보호하기',
          body: '진료실 밖으로 나갈 모든 문서는 이메일에 첨부하기 전에 비밀번호로 암호화하세요.',
        },
        {
          title: '양식 고정하기',
          body: '작성이 끝난 양식을 평면화하면 실수로든 남의 손으로든 더 이상 수정되지 않습니다.',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      intro: '이렇게 민감한 주제에서는 한계를 분명히 밝히는 편이 낫습니다.',
      items: [
        'VellumPDF는 의료, 임상, 행정 조언을 제공하지 않으며, 직업상 비밀 유지 의무를 어떤 방식으로도 대신하지 않습니다.',
        'VellumPDF는 공식 인증도 적합성 마크도 아닙니다. 문서 처리 도구입니다.',
        'VellumPDF는 처리 활동 기록부나 위험 분석을 대신하지 않습니다. 한 줄을 단순하게 해 줄 뿐 모든 줄은 아닙니다.',
        'VellumPDF는 문서에서 건강 정보를 자동으로 감지하지 않습니다. 무엇을 가리고, 추출하고, 보호할지는 사용자가 직접 결정합니다.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: '병의원을 위해.',
      body: 'VellumPDF Cabinet은 업무용으로 필요한 것들을 더해 줍니다: 처리 기록부에 넣을 서면 확인서, 인터넷에 의존하지 않는 내부 네트워크 설치 버전, 의문이 생겼을 때의 서면 지원입니다. 도구는 계속 무료이며, 비용이 청구되는 것은 이러한 틀입니다.',
      ctaTarifs: '요금 보기',
      ctaAttestation: '처리 확인서 만들기',
    },
    mesh: {
      pre: '조직에서 급여명세서나 인사 서류도 다루시나요? 다음 페이지를 참고하세요:',
      linkLabel: '인사 및 급여 부서',
    },
  },
  ru: {
    badge: 'Медицинские кабинеты и страховые компании',
    h1a: 'Врачебная тайна не заканчивается',
    h1b: 'у дверей кабинета.',
    heroIntro:
      'Заключения, отчёты о приёме, письма для страховой компании: документы, которые ходят по медицинскому кабинету, относятся к самым чувствительным персональным данным из существующих. VellumPDF обрабатывает их в браузере, ни разу не передавая третьей стороне.',
    problem: {
      eyebrow: 'Проблема',
      title: 'Что происходит, пока никто не замечает.',
      p1: 'Когда медицинскому кабинету или страховой службе нужно преобразовать, объединить или сжать документ перед отправкой, самый распространённый рефлекс — открыть онлайн-сервис для PDF. Файл при этом загружается на серверы этого поставщика на время обработки — серверы, часто расположенные за пределами Швейцарии, а иногда и за пределами Европы.',
      p2: 'Это действие, повторяющееся несколько раз в неделю, представляет собой обработку данных третьей стороной, которую нужно документировать как таковую, — а характер соответствующих документов делает его особенно деликатным. Медицинское заключение, отчёт об обследовании или письмо в адрес страховой компании относятся к данным о здоровье — категории, которую nLPD и GDPR регулируют с повышенной строгостью и которую профессиональная тайна защищает с давних пор.',
    },
    change: {
      eyebrow: 'Что меняет VellumPDF',
      title: 'Обработка происходит у вас, а не где-то ещё.',
      body: 'Каждый инструмент VellumPDF работает в браузере вашего рабочего компьютера. Когда вы загружаете заключение или отчёт, его обрабатывает процессор вашего компьютера: ни один файл не покидает ваше устройство, и ни один сервер VellumPDF никогда не получает к нему доступ. Полные технические подробности приведены на нашей странице',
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
      step3: 'Обработайте документ любым инструментом VellumPDF.',
      step4Pre: 'Убедитесь,',
      step4Post:
        'что ни один запрос с вашим файлом не уходит — список остаётся пустым всё время обработки.',
    },
    gestes: {
      eyebrow: 'Повседневные действия',
      title: 'Шесть задач, которые вы уже выполняете, — не выходя из дома.',
      items: [
        {
          title: 'Скрыть данные в отчёте перед передачей страховой компании',
          body: 'Скройте сведения, не относящиеся к текущему запросу: текст уничтожается в файле, а не просто закрывается чёрной полосой.',
        },
        {
          title: 'Сделать отсканированный отчёт доступным для поиска',
          body: 'Документ, оцифрованный на сканере, становится текстом, по которому можно искать и который можно копировать, без обращения к онлайн-сервису распознавания.',
        },
        {
          title: 'Собрать досье',
          body: 'Письма, результаты и формы: объедините несколько документов в один упорядоченный PDF перед отправкой или архивированием.',
        },
        {
          title: 'Извлечь нужные страницы',
          body: 'Передавайте только страницы, нужные для текущего запроса, а не всё досье ради одной информации.',
        },
        {
          title: 'Защитить отправку',
          body: 'Зашифруйте паролем любой документ, которому предстоит покинуть кабинет, прежде чем прикладывать его к электронному письму.',
        },
        {
          title: 'Зафиксировать форму',
          body: 'После заполнения форма со сведёнными слоями уже не может быть изменена ни по ошибке, ни недобросовестной рукой.',
        },
      ],
    },
    notDo: {
      heading: 'Чего VellumPDF не делает',
      intro: 'В таком чувствительном вопросе лучше прямо назвать ограничения.',
      items: [
        'VellumPDF не даёт никаких медицинских заключений — ни клинических, ни административных — и никак не заменяет обязательства по профессиональной тайне.',
        'VellumPDF — не официальная сертификация и не знак соответствия: это инструмент для обработки документов.',
        'VellumPDF не заменяет ваш реестр действий по обработке данных и анализ рисков; он упрощает одну строку, а не все.',
        'VellumPDF не определяет автоматически данные о здоровье в документе: вы сами решаете, что нужно скрыть, извлечь или защитить.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Для вашего кабинета.',
      body: 'VellumPDF Cabinet добавляет то, чего требует профессиональное использование: письменное подтверждение для приобщения к вашему реестру обработки данных, версию для установки во внутренней сети без зависимости от интернета и поддержку в письменном виде на случай вопросов. Инструменты остаются бесплатными; платным является именно это окружение.',
      ctaTarifs: 'Посмотреть тарифы',
      ctaAttestation: 'Создать справку об обработке',
    },
    mesh: {
      pre: 'ваша организация работает ещё и с расчётом зарплаты или кадровыми досье? Посмотрите страницу',
      linkLabel: 'Отделы кадров и расчёт зарплаты',
    },
  },
  zh: {
    badge: '诊所与保险机构',
    h1a: '医疗保密并不会',
    h1b: '止步于诊所的大门。',
    heroIntro:
      '报告、病历摘要、寄给保险公司的信函：在一家诊所里流转的文档，属于现存最敏感的个人数据之列。VellumPDF 在浏览器中处理它们，从不把它们传输给任何第三方。',
    problem: {
      eyebrow: '问题所在',
      title: '事情就这样发生了，却没有人注意到。',
      p1: '当诊所或保险机构需要在转交文档之前对其进行转换、合并或压缩时，最常见的反应依然是打开在网上找到的某个 PDF 套件。文件就会在处理期间，被上传到这家服务商的服务器上——这些服务器往往托管在瑞士境外，有时甚至在欧洲境外。',
      p2: '这一操作每周要重复好几次，构成了由第三方进行的数据处理，必须按此记录——而所涉及的文档性质，使它格外敏感。一份医疗报告、一份检查结果摘要，或者一封致保险公司的信函，属于健康数据，这是 nLPD 和 GDPR 以更严格的标准加以规范的一类，也是职业保密长期以来保护的对象。',
    },
    change: {
      eyebrow: 'VellumPDF 带来的改变',
      title: '处理发生在您这里，而不是别处。',
      body: 'VellumPDF 的每个工具都在您工作电脑的浏览器中运行。当您放入一份报告或一份病历摘要时，是您电脑的处理器在处理它：没有任何文件离开您的设备，VellumPDF 的任何服务器也从未接触到它。完整的技术细节见我们的',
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
      step3: '用 VellumPDF 的任意一个工具处理一份文档。',
      step4Pre: '请确认',
      step4Post:
        '没有任何请求会携带您的文件发出——在整个处理过程中，列表始终保持沉默。',
    },
    gestes: {
      eyebrow: '日常的操作',
      title: '您本来就在做的六项工作，现在无需离开自己的电脑。',
      items: [
        {
          title: '在转交给保险公司之前涂黑一份报告',
          body: '遮盖与当前申请无关的信息：文字会从文件中被销毁，而不只是被黑色色块盖住。',
        },
        {
          title: '让扫描的病历摘要可被搜索',
          body: '用扫描仪扫描的文档，变成可以搜索和复制的文字，无需借助在线识别服务。',
        },
        {
          title: '整理一份案卷',
          body: '信函、结果和表格：在转交或归档之前，把多个文档合并为一个有序的 PDF。',
        },
        {
          title: '提取相关的页面',
          body: '只转交与当前申请有关的页面，而不是为了一条信息而转交整个案卷。',
        },
        {
          title: '保护要发送的文件',
          body: '为任何要离开诊所的文档设置密码加密，然后再附到电子邮件中。',
        },
        {
          title: '固定一份表单',
          body: '填写完成后，经过拼合的表单就不会再被误改，也不会被不怀好意的人修改。',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF 不做的事',
      intro: '在如此敏感的话题上，不妨把局限说清楚。',
      items: [
        'VellumPDF 不提供任何医疗意见，无论是临床上的还是行政上的，也丝毫不能取代职业保密义务。',
        'VellumPDF 既不是官方认证，也不是合规标签：它是一个文档处理工具。',
        'VellumPDF 不能取代您的处理活动记录册和风险分析；它简化的是其中一行，而不是全部。',
        'VellumPDF 不会自动检测文档中的健康数据：哪些内容需要涂黑、提取或保护，由您自己决定。',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: '面向您的诊所。',
      body: 'VellumPDF Cabinet 增加了专业使用所要求的内容：一份可归入您处理记录册的书面证明，一个无需依赖互联网、可安装在您内部网络上的版本，以及遇到问题时的书面支持。工具依然免费；收费的是这一整套环境。',
      ctaTarifs: '查看资费',
      ctaAttestation: '生成处理说明',
    },
    mesh: {
      pre: '您的机构也处理薪资或人事档案吗？请看',
      linkLabel: '人力资源与薪资部门',
    },
  },
  pl: {
    badge: 'Gabinety lekarskie i ubezpieczyciele',
    h1a: 'Tajemnica lekarska nie kończy się',
    h1b: 'na drzwiach gabinetu.',
    heroIntro:
      'Wyniki badań, streszczenia, pisma do ubezpieczyciela: dokumenty krążące w gabinecie lekarskim należą do najbardziej wrażliwych danych osobowych, jakie istnieją. VellumPDF przetwarza je w przeglądarce, nigdy nie przekazując ich stronie trzeciej.',
    problem: {
      eyebrow: 'Problem',
      title: 'Co się dzieje, choć nikt tego nie zauważa.',
      p1: 'Gdy gabinet lekarski lub dział ubezpieczeń musi przekonwertować, połączyć lub skompresować dokument przed jego przekazaniem, najczęstszym odruchem wciąż jest otwarcie znalezionego online pakietu PDF. Plik jest wtedy wysyłany na serwery tego dostawcy podczas przetwarzania — serwery często hostowane poza Szwajcarią, czasem poza Europą.',
      p2: 'Ta czynność, powtarzana kilka razy w tygodniu, stanowi przetwarzanie danych przez podmiot trzeci, które należy udokumentować jako takie — a charakter danych dokumentów czyni to szczególnie delikatnym. Wynik badania, streszczenie badania czy pismo do ubezpieczyciela to dane o zdrowiu, kategoria, którą nLPD i RODO regulują ze wzmocnioną rygorystycznością, i którą tajemnica zawodowa chroni od dawna.',
    },
    change: {
      eyebrow: 'Co zmienia VellumPDF',
      title: 'Przetwarzanie odbywa się na Państwa komputerze, nigdzie indziej.',
      body: 'Każde narzędzie VellumPDF działa w przeglądarce Państwa stanowiska pracy. Gdy wczytują Państwo wynik badania lub streszczenie, to procesor Państwa komputera go przetwarza: żaden plik nie opuszcza Państwa urządzenia, a żaden serwer VellumPDF nie ma do niego dostępu. Pełny szczegół techniczny znajduje się na naszej stronie',
      privacyLinkLabel: 'Prywatność',
    },
    proof: {
      heading: 'Dowód w dziesięć sekund',
      intro: 'Nie chcą Państwo wierzyć nam na słowo? Proszę sprawdzić samodzielnie, bez potrzeby wiedzy technicznej.',
      step1Pre: 'Otwórz narzędzia deweloperskie swojej przeglądarki (klawisz',
      step1Post: ').',
      step2Pre: 'Kliknij kartę',
      step2Tab: 'Sieć',
      step2Post: '(albo „Network”).',
      step3: 'Proszę przetworzyć dokument dowolnym narzędziem VellumPDF.',
      step4Pre: 'Sprawdź',
      step4Post:
        ', że żadne żądanie nie wychodzi razem z Państwa plikiem — lista pozostaje pusta przez cały czas przetwarzania.',
    },
    gestes: {
      eyebrow: 'Codzienne czynności',
      title: 'Sześć zadań, które już Państwo wykonują, nie opuszczając komputera.',
      items: [
        {
          title: 'Zaczernić wynik badania przed wysłaniem do ubezpieczyciela',
          body: 'Ukryj informacje niezwiązane z bieżącym wnioskiem: tekst jest usuwany z pliku, a nie tylko zakrywany czarnym paskiem.',
        },
        {
          title: 'Uczynić zeskanowane streszczenie przeszukiwalnym',
          body: 'Dokument zeskanowany skanerem zamienia się w tekst, który można przeszukać i skopiować, bez korzystania z usługi rozpoznawania online.',
        },
        {
          title: 'Zebrać dokumentację pacjenta',
          body: 'Pisma, wyniki i formularze: zbierz kilka dokumentów w jeden uporządkowany plik PDF, zanim go przekażesz lub zarchiwizujesz.',
        },
        {
          title: 'Wyodrębnić istotne strony',
          body: 'Przekaż tylko strony przydatne do bieżącego wniosku, zamiast całej dokumentacji z powodu jednej informacji.',
        },
        {
          title: 'Zabezpieczyć wysyłkę',
          body: 'Zaszyfruj hasłem każdy dokument, który ma opuścić gabinet, zanim dołączysz go do e-maila.',
        },
        {
          title: 'Utrwalić formularz',
          body: 'Po wypełnieniu spłaszczony formularz nie może już zostać zmieniony przez pomyłkę ani przez niepowołane ręce.',
        },
      ],
    },
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      intro: 'W tak wrażliwym temacie lepiej jasno określić granice.',
      items: [
        'VellumPDF nie udziela żadnej porady medycznej, klinicznej ani administracyjnej i w żaden sposób nie zastępuje obowiązków tajemnicy zawodowej.',
        'VellumPDF nie jest ani oficjalną certyfikacją, ani pieczęcią zgodności: to narzędzie do przetwarzania dokumentów.',
        'VellumPDF nie zastępuje Państwa rejestru czynności przetwarzania ani analizy ryzyka; upraszcza jedną pozycję, nie wszystkie.',
        'VellumPDF nie wykrywa automatycznie danych o zdrowiu w dokumencie: to Państwo decydują, co należy zaczernić, wyodrębnić lub zabezpieczyć.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Dla Państwa gabinetu.',
      body: 'VellumPDF Cabinet dodaje to, czego wymaga użytek profesjonalny: pisemne oświadczenie do włączenia w Państwa rejestrze czynności przetwarzania, wersję instalowalną w Państwa sieci wewnętrznej bez zależności od internetu oraz wsparcie na piśmie w razie wątpliwości. Narzędzia pozostają darmowe; to właśnie ta otoczka jest płatna.',
      ctaTarifs: 'Zobacz cennik',
      ctaAttestation: 'Wygeneruj kartę przetwarzania',
    },
    mesh: {
      pre: 'Państwa organizacja zajmuje się też odcinkami wypłaty lub dokumentacją kadrową? Zobacz stronę',
      linkLabel: 'Dział HR i płace',
    },
  },
  tr: {
    badge: 'Tıp muayenehaneleri ve sigorta şirketleri',
    h1a: 'Hekimlik sırrı',
    h1b: 'muayenehane kapısında bitmez.',
    heroIntro:
      'Raporlar, özetler, bir sigorta şirketine gönderilen mektuplar: bir tıp muayenehanesinde dolaşan belgeler, var olan en hassas kişisel veriler arasındadır. VellumPDF bunları, hiçbir zaman üçüncü bir tarafa iletmeden, tarayıcıda işler.',
    problem: {
      eyebrow: 'Sorun',
      title: 'Kimse fark etmeden olan şey.',
      p1: 'Bir tıp muayenehanesi veya bir sigorta hizmeti bir belgeyi dönüştürmesi, birleştirmesi veya iletmeden önce sıkıştırması gerektiğinde, en yaygın refleks hâlâ çevrimiçi bulunan bir PDF paketini açmaktır. Dosya, işlem sırasında bu tedarikçinin sunucularına gönderilir — genellikle İsviçre dışında, bazen Avrupa dışında barındırılan sunucular.',
      p2: 'Haftada birkaç kez tekrarlanan bu hareket, bu şekilde belgelenmesi gereken üçüncü bir taraf tarafından veri işleme oluşturur — ve söz konusu belgelerin niteliği bunu özellikle hassas kılar. Bir tıbbi rapor, bir muayene özeti veya bir sigorta şirketine gönderilen bir mektup, nLPD ve GDPR’nin artırılmış bir titizlikle düzenlediği ve hekimlik sırrının uzun zamandır koruduğu bir kategori olan sağlık verisidir.',
    },
    change: {
      eyebrow: 'VellumPDF’in değiştirdiği şey',
      title: 'İşlem bilgisayarınızda gerçekleşir, başka bir yerde değil.',
      body: 'VellumPDF’in her aracı iş istasyonunuzun tarayıcısında çalışır. Bir rapor veya bir özet yüklediğinizde, onu işleyen bilgisayarınızın işlemcisidir: hiçbir dosya cihazınızdan çıkmaz ve VellumPDF’in hiçbir sunucusu ona erişemez. Tam teknik ayrıntı şu sayfamızda:',
      privacyLinkLabel: 'Gizlilik',
    },
    proof: {
      heading: 'On saniyede kanıt',
      intro: 'Sözümüze inanmak istemiyor musunuz? Hiçbir teknik bilgiye ihtiyaç duymadan kendiniz doğrulayın.',
      step1Pre: 'Tarayıcınızın geliştirici araçlarını açın (tuş',
      step1Post: ').',
      step2Pre: 'Şu sekmeye tıklayın:',
      step2Tab: 'Ağ',
      step2Post: '(«Network»).',
      step3: 'VellumPDF’in herhangi bir aracıyla bir belgeyi işleyin.',
      step4Pre: 'Kontrol edin:',
      step4Post:
        'dosyanızla birlikte hiçbir istek çıkmıyor — liste, işlem boyunca sessiz kalır.',
    },
    gestes: {
      eyebrow: 'Günlük işler',
      title: 'Bilgisayarınızdan ayrılmadan zaten yaptığınız altı görev.',
      items: [
        {
          title: 'Bir sigorta şirketine göndermeden önce bir raporu karartın',
          body: 'Süregelen talebi ilgilendirmeyen bilgileri gizleyin: metin dosyadan kaldırılır, yalnızca siyah bir şeritle kapatılmaz.',
        },
        {
          title: 'Taranmış bir özeti aranabilir yapın',
          body: 'Bir tarayıcıyla taranmış bir belge, çevrimiçi bir tanıma hizmetine başvurmadan, aranabilir ve kopyalanabilir bir metne dönüşür.',
        },
        {
          title: 'Bir dosyayı bir araya getirin',
          body: 'Mektuplar, sonuçlar ve formlar: iletmeden veya arşivlemeden önce birden çok belgeyi düzenli, tek bir PDF’te birleştirin.',
        },
        {
          title: 'İlgili sayfaları çıkarın',
          body: 'Tek bir bilgi için eksiksiz bir dosya yerine, yalnızca süregelen talep için yararlı sayfaları iletin.',
        },
        {
          title: 'Bir gönderimi koruyun',
          body: 'Bir e-postaya eklemeden önce, muayenehaneden çıkması amaçlanan her belgeyi parolayla şifreleyin.',
        },
        {
          title: 'Bir formu sabitleyin',
          body: 'Doldurulduktan sonra düzleştirilmiş bir form, yanlışlıkla veya meraklı ellerle artık değiştirilemez.',
        },
      ],
    },
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      intro: 'Bu kadar hassas bir konuda, sınırlar hakkında net olmak daha iyi.',
      items: [
        'VellumPDF hiçbir tıbbi, klinik veya idari tavsiye sunmaz ve hekimlik sırrı yükümlülüklerinin hiçbir şekilde yerini tutmaz.',
        'VellumPDF ne resmi bir sertifika ne de bir uygunluk mührüdür: bir belge işleme aracıdır.',
        'VellumPDF işleme faaliyetleri kaydınızın veya risk analizinizin yerini tutmaz; yalnızca bir satırı basitleştirir, hepsini değil.',
        'VellumPDF bir belgedeki sağlık verilerini otomatik olarak tespit etmez: neyin karartılması, çıkarılması veya korunması gerektiğine siz karar verirsiniz.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Muayenehaneniz için.',
      body: 'VellumPDF Cabinet, profesyonel bir kullanımın gerektirdiği şeyi ekler: işleme kaydınıza ekleyeceğiniz yazılı bir beyan, internete bağlı olmadan iç ağınıza kurulabilen bir sürüm ve şüphe durumunda yazılı destek. Araçlar ücretsiz kalır; ücretlendirilen bu çerçevedir.',
      ctaTarifs: 'Fiyatlara bakın',
      ctaAttestation: 'Bir işleme belgesi oluştur',
    },
    mesh: {
      pre: 'Kuruluşunuz maaş bordroları veya İK dosyalarıyla da mı uğraşıyor? Şu sayfaya bakın:',
      linkLabel: 'İK ve bordro departmanları',
    },
  },
  id: {
    badge: 'Praktik medis dan perusahaan asuransi',
    h1a: 'Kerahasiaan medis tidak berakhir',
    h1b: 'di pintu praktik.',
    heroIntro:
      'Hasil pemeriksaan, ringkasan, surat yang ditujukan ke perusahaan asuransi: dokumen yang beredar di sebuah praktik medis termasuk data pribadi paling sensitif yang ada. VellumPDF memprosesnya di peramban, tanpa pernah mengirimkannya ke pihak ketiga.',
    problem: {
      eyebrow: 'Masalahnya',
      title: 'Apa yang terjadi, tanpa disadari siapa pun.',
      p1: 'Ketika sebuah praktik medis atau layanan asuransi perlu mengonversi, menggabungkan, atau mengompresi dokumen sebelum mengirimkannya, reaksi paling umum tetaplah membuka paket PDF yang ditemukan secara daring. Berkas itu pun dikirim ke server penyedia tersebut selama pemrosesan — server yang sering kali dihosting di luar Swiss, terkadang di luar Eropa.',
      p2: 'Tindakan ini, yang diulang beberapa kali dalam seminggu, merupakan pemrosesan data oleh pihak ketiga, yang harus didokumentasikan sebagai itu — dan sifat dokumen yang bersangkutan membuatnya sangat sensitif. Hasil pemeriksaan medis, ringkasan pemeriksaan, atau surat yang ditujukan ke perusahaan asuransi adalah data kesehatan, kategori yang diatur dengan sangat ketat oleh nLPD dan RGPD, dan yang telah lama dilindungi oleh kerahasiaan profesional.',
    },
    change: {
      eyebrow: 'Apa yang diubah VellumPDF',
      title: 'Pemrosesan terjadi di komputer Anda, bukan di tempat lain.',
      body: 'Setiap alat VellumPDF berjalan di peramban tempat kerja Anda. Saat Anda mengunggah hasil pemeriksaan atau ringkasan, prosesor komputer Andalah yang memprosesnya: tidak ada berkas yang meninggalkan perangkat Anda, dan tidak ada server VellumPDF yang memiliki akses ke sana. Rincian teknis lengkapnya ada di halaman kami',
      privacyLinkLabel: 'Privasi',
    },
    proof: {
      heading: 'Buktinya dalam sepuluh detik',
      intro: 'Tidak ingin memercayai kata-kata kami begitu saja? Periksa sendiri, tanpa perlu pengetahuan teknis apa pun.',
      step1Pre: 'Buka alat pengembang peramban Anda (tombol',
      step1Post: ').',
      step2Pre: 'Klik tab',
      step2Tab: 'Network',
      step2Post: '(atau «Jaringan»).',
      step3: 'Proses sebuah dokumen dengan alat VellumPDF mana pun.',
      step4Pre: 'Periksa',
      step4Post:
        'bahwa tidak ada permintaan yang keluar bersama berkas Anda — daftar tetap kosong selama seluruh proses.',
    },
    gestes: {
      eyebrow: 'Tugas sehari-hari',
      title: 'Enam tugas yang sudah Anda lakukan, tanpa meninggalkan komputer Anda.',
      items: [
        {
          title: 'Menyensor hasil pemeriksaan sebelum mengirimkannya ke perusahaan asuransi',
          body: 'Sembunyikan informasi yang tidak berkaitan dengan permohonan yang sedang berjalan: teksnya dihapus dari berkas, bukan sekadar ditutupi garis hitam.',
        },
        {
          title: 'Membuat ringkasan hasil pindai dapat dicari',
          body: 'Dokumen yang dipindai dengan pemindai menjadi teks yang dapat dicari dan disalin, tanpa perlu menggunakan layanan pengenalan daring.',
        },
        {
          title: 'Menggabungkan rekam medis',
          body: 'Surat, hasil, dan formulir: gabungkan beberapa dokumen menjadi satu PDF yang tersusun rapi sebelum dikirim atau diarsipkan.',
        },
        {
          title: 'Mengekstrak halaman yang relevan',
          body: 'Kirimkan hanya halaman yang berguna untuk permohonan yang sedang berjalan, alih-alih rekam medis lengkap hanya untuk satu informasi.',
        },
        {
          title: 'Melindungi pengiriman',
          body: 'Enkripsi dengan kata sandi setiap dokumen yang akan keluar dari praktik, sebelum melampirkannya ke e-mail.',
        },
        {
          title: 'Membekukan formulir',
          body: 'Setelah diisi, formulir yang diratakan tidak dapat lagi diubah secara tidak sengaja maupun oleh tangan yang tidak berhak.',
        },
      ],
    },
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      intro: 'Pada topik yang begitu sensitif, lebih baik jelas tentang batasannya.',
      items: [
        'VellumPDF tidak menawarkan nasihat medis, klinis, atau administratif apa pun, dan sama sekali tidak menggantikan kewajiban kerahasiaan profesional.',
        'VellumPDF bukan sertifikasi resmi maupun label kesesuaian: ini adalah alat pemrosesan dokumen.',
        'VellumPDF tidak menggantikan registrasi kegiatan pemrosesan Anda maupun analisis risiko Anda; alat ini menyederhanakan satu baris, bukan semuanya.',
        'VellumPDF tidak mendeteksi secara otomatis data kesehatan dalam sebuah dokumen: Andalah yang memutuskan apa yang perlu disensor, diekstrak, atau dilindungi.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Untuk praktik Anda.',
      body: 'VellumPDF Cabinet menambahkan apa yang disyaratkan penggunaan profesional: pernyataan tertulis untuk dimasukkan ke dalam registrasi pemrosesan Anda, versi yang dapat dipasang di jaringan internal Anda tanpa bergantung pada internet, dan dukungan tertulis jika ada pertanyaan. Alat-alatnya tetap gratis; yang dikenakan biaya adalah kerangka kerja ini.',
      ctaTarifs: 'Lihat harga',
      ctaAttestation: 'Buat lembar pemrosesan',
    },
    mesh: {
      pre: 'Organisasi Anda juga menangani slip gaji atau berkas SDM? Lihat halaman',
      linkLabel: 'Departemen SDM dan penggajian',
    },
  },
  nl: {
    badge: 'Medische praktijken en verzekeraars',
    h1a: 'Het medisch beroepsgeheim stopt niet',
    h1b: 'bij de deur van de praktijk.',
    heroIntro:
      'Verslagen, samenvattingen, brieven aan een verzekeraar: de documenten die in een medische praktijk circuleren behoren tot de gevoeligste persoonsgegevens die er zijn. VellumPDF verwerkt ze in de browser, zonder ze ooit aan een derde partij door te geven.',
    problem: {
      eyebrow: 'Het probleem',
      title: 'Wat er gebeurt, zonder dat iemand het merkt.',
      p1: 'Wanneer een medische praktijk of een verzekeringsdienst een document moet converteren, samenvoegen of comprimeren vóór verzending, blijft de meest voorkomende reflex het openen van een online gevonden PDF-suite. Het bestand wordt dan tijdens de verwerking naar de servers van die leverancier gestuurd — servers die vaak buiten Zwitserland worden gehost, soms zelfs buiten Europa.',
      p2: 'Deze handeling, meerdere keren per week herhaald, vormt een gegevensverwerking door een derde partij, die als zodanig moet worden gedocumenteerd — en de aard van de betrokken documenten maakt dit bijzonder gevoelig. Een medisch verslag, een onderzoekssamenvatting of een brief aan een verzekeraar zijn gezondheidsgegevens, een categorie die de nLPD en de AVG met verzwaarde striktheid regelen, en die het beroepsgeheim al lang beschermt.',
    },
    change: {
      eyebrow: 'Wat VellumPDF verandert',
      title: 'De verwerking gebeurt op uw computer, nergens anders.',
      body: 'Elke tool van VellumPDF wordt uitgevoerd in de browser van uw werkplek. Wanneer u een verslag of een samenvatting laadt, is het de processor van uw computer die het verwerkt: er verlaat geen enkel bestand uw apparaat, en geen enkele server van VellumPDF heeft er toegang toe. Het volledige technische detail staat op onze pagina',
      privacyLinkLabel: 'Privacy',
    },
    proof: {
      heading: 'Het bewijs in tien seconden',
      intro: 'Wilt u ons niet op ons woord geloven? Controleer het zelf, zonder technische kennis nodig te hebben.',
      step1Pre: 'Open de ontwikkelaarstools van uw browser (toets',
      step1Post: ').',
      step2Pre: 'Klik op het tabblad',
      step2Tab: 'Netwerk',
      step2Post: '(of «Network»).',
      step3: 'Verwerk een document met een willekeurige tool van VellumPDF.',
      step4Pre: 'Controleer',
      step4Post:
        'dat er geen enkel verzoek vertrekt met uw bestand — de lijst blijft stil tijdens de hele verwerking.',
    },
    gestes: {
      eyebrow: 'De dagelijkse handelingen',
      title: 'Zes taken die u al doet, zonder uw computer te verlaten.',
      items: [
        {
          title: 'Een verslag zwartlakken vóór verzending naar een verzekeraar',
          body: 'Verberg de informatie die niet relevant is voor de lopende aanvraag: de tekst wordt uit het bestand verwijderd, niet enkel bedekt met een zwarte balk.',
        },
        {
          title: 'Een gescande samenvatting doorzoekbaar maken',
          body: 'Een met een scanner gedigitaliseerd document wordt tekst die doorzoekbaar en kopieerbaar is, zonder een beroep te doen op een online herkenningsdienst.',
        },
        {
          title: 'Een patiëntendossier samenvoegen',
          body: 'Brieven, resultaten en formulieren: voeg meerdere documenten samen tot één geordende PDF vóór verzending of archivering.',
        },
        {
          title: 'De relevante pagina’s eruit halen',
          body: 'Verstuur alleen de pagina’s die nuttig zijn voor de lopende aanvraag, in plaats van een volledig dossier voor één enkel gegeven.',
        },
        {
          title: 'Een verzending beveiligen',
          body: 'Versleutel met een wachtwoord elk document dat de praktijk gaat verlaten, vóór het als bijlage bij een e-mail wordt gevoegd.',
        },
        {
          title: 'Een formulier vastzetten',
          body: 'Na het invullen kan een afgevlakt formulier niet meer per ongeluk of door onbevoegde handen worden gewijzigd.',
        },
      ],
    },
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      intro: 'Bij zo’n gevoelig onderwerp is het beter duidelijk te zijn over de grenzen.',
      items: [
        'VellumPDF geeft geen enkel medisch, klinisch of administratief advies, en vervangt op geen enkele manier de verplichtingen van het beroepsgeheim.',
        'VellumPDF is noch een officiële certificering, noch een conformiteitskeurmerk: het is een documentverwerkingstool.',
        'VellumPDF vervangt uw verwerkingsregister noch uw risicoanalyse; het vereenvoudigt één regel, niet alles.',
        'VellumPDF detecteert geen gezondheidsgegevens automatisch in een document: u beslist zelf wat moet worden zwartgelakt, uitgelicht of beveiligd.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Voor uw praktijk.',
      body: 'VellumPDF Cabinet voegt toe wat professioneel gebruik vereist: een schriftelijke verklaring voor uw verwerkingsregister, een installeerbare versie voor uw interne netwerk zonder afhankelijkheid van internet, en schriftelijke ondersteuning bij vragen. De tools blijven gratis; het is dit kader dat wordt aangerekend.',
      ctaTarifs: 'Bekijk de prijzen',
      ctaAttestation: 'Een verwerkingsfiche genereren',
    },
    mesh: {
      pre: 'Werkt uw organisatie ook met loonstroken of HR-dossiers? Bekijk de pagina',
      linkLabel: 'HR- en loonadministratie',
    },
  },
  vi: {
    badge: 'Phòng khám y tế và công ty bảo hiểm',
    h1a: 'Bí mật y khoa không dừng lại',
    h1b: 'ở cửa phòng khám.',
    heroIntro:
      'Báo cáo, biên bản, thư gửi cho công ty bảo hiểm: các tài liệu lưu hành trong một phòng khám y tế nằm trong số những dữ liệu cá nhân nhạy cảm nhất hiện có. VellumPDF xử lý chúng trong trình duyệt, không bao giờ gửi chúng cho bên thứ ba.',
    problem: {
      eyebrow: 'Vấn đề',
      title: 'Điều xảy ra, mà không ai để ý.',
      p1: 'Khi một phòng khám y tế hay một bộ phận bảo hiểm cần chuyển đổi, gộp hay nén một tài liệu trước khi gửi đi, phản xạ thường gặp nhất vẫn là mở một bộ công cụ PDF tìm thấy trên mạng. Tệp khi đó được tải lên máy chủ của nhà cung cấp đó trong suốt thời gian xử lý — những máy chủ thường đặt ngoài Thụy Sĩ, đôi khi ngoài châu Âu.',
      p2: 'Thao tác này, được lặp lại nhiều lần mỗi tuần, chính là việc xử lý dữ liệu bởi bên thứ ba, cần được ghi lại đúng như vậy — và bản chất của các tài liệu liên quan khiến nó đặc biệt nhạy cảm. Một báo cáo y tế, một biên bản khám bệnh hay một lá thư gửi cho công ty bảo hiểm đều thuộc dữ liệu sức khỏe, một loại dữ liệu mà nLPD và GDPR quản lý với sự nghiêm ngặt cao hơn, và mà bí mật nghề nghiệp đã bảo vệ từ lâu.',
    },
    change: {
      eyebrow: 'Điều VellumPDF thay đổi',
      title: 'Việc xử lý diễn ra tại chỗ bạn, không phải nơi khác.',
      body: 'Mỗi công cụ của VellumPDF chạy trong trình duyệt trên máy làm việc của bạn. Khi bạn thả vào một báo cáo hay một biên bản, chính bộ xử lý của máy tính bạn là bên xử lý nó: không tệp nào rời khỏi thiết bị của bạn, và không máy chủ nào của VellumPDF từng có quyền truy cập vào đó. Chi tiết kỹ thuật đầy đủ được nêu tại trang',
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
      step3: 'Xử lý một tài liệu bằng bất kỳ công cụ nào của VellumPDF.',
      step4Pre: 'Hãy quan sát',
      step4Post:
        'rằng không có yêu cầu nào rời đi cùng tệp của bạn — danh sách vẫn im lặng suốt quá trình xử lý.',
    },
    gestes: {
      eyebrow: 'Những thao tác thường ngày',
      title: 'Sáu công việc bạn đã làm, giờ đây thực hiện ngay tại máy của mình.',
      items: [
        {
          title: 'Bôi đen một báo cáo trước khi gửi cho công ty bảo hiểm',
          body: 'Che các thông tin không liên quan đến yêu cầu đang xử lý: văn bản bị xóa hẳn khỏi tệp, chứ không chỉ bị che bằng một dải màu đen.',
        },
        {
          title: 'Làm cho một biên bản đã quét có thể tìm kiếm được',
          body: 'Một tài liệu được số hóa bằng máy quét trở thành văn bản có thể tìm kiếm và sao chép, mà không cần qua một dịch vụ nhận diện trực tuyến.',
        },
        {
          title: 'Ghép một hồ sơ',
          body: 'Thư từ, kết quả và biểu mẫu: gộp nhiều tài liệu thành một tệp PDF duy nhất có thứ tự trước khi gửi đi hoặc lưu trữ.',
        },
        {
          title: 'Trích xuất các trang liên quan',
          body: 'Chỉ gửi những trang cần thiết cho yêu cầu đang xử lý, thay vì gửi cả một hồ sơ đầy đủ chỉ vì một thông tin duy nhất.',
        },
        {
          title: 'Bảo vệ một tệp gửi đi',
          body: 'Mã hóa bằng mật khẩu mọi tài liệu sắp rời khỏi phòng khám, trước khi đính kèm vào một email.',
        },
        {
          title: 'Cố định một biểu mẫu',
          body: 'Một khi đã điền xong, một biểu mẫu đã cố định không thể bị chỉnh sửa nhầm hay bởi một bàn tay không được phép nữa.',
        },
      ],
    },
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      intro: 'Với một chủ đề nhạy cảm như vậy, cần nói rõ về giới hạn.',
      items: [
        'VellumPDF không đưa ra bất kỳ ý kiến y khoa nào, dù là lâm sàng hay hành chính, và không thay thế các nghĩa vụ về bí mật nghề nghiệp dưới bất kỳ hình thức nào.',
        'VellumPDF không phải là chứng nhận chính thức cũng không phải nhãn tuân thủ: đó là một công cụ xử lý tài liệu.',
        'VellumPDF không thay thế sổ theo dõi hoạt động xử lý dữ liệu hay việc phân tích rủi ro của bạn; nó chỉ đơn giản hóa một dòng trong đó, không phải tất cả.',
        'VellumPDF không tự động phát hiện dữ liệu sức khỏe trong một tài liệu: chính bạn là người quyết định điều gì cần được bôi đen, trích xuất hay bảo vệ.',
      ],
    },
    cabinet: {
      badge: 'VellumPDF Cabinet',
      title: 'Dành cho phòng khám của bạn.',
      body: 'VellumPDF Cabinet bổ sung những gì mà việc sử dụng chuyên nghiệp đòi hỏi: một giấy xác nhận bằng văn bản để đưa vào sổ theo dõi xử lý dữ liệu của bạn, một phiên bản có thể cài đặt trên mạng nội bộ mà không phụ thuộc internet, và hỗ trợ bằng văn bản khi có thắc mắc. Các công cụ vẫn miễn phí; chỉ môi trường này mới được tính phí.',
      ctaTarifs: 'Xem bảng giá',
      ctaAttestation: 'Tạo một tài liệu xử lý dữ liệu',
    },
    mesh: {
      pre: 'Tổ chức của bạn cũng xử lý tiền lương hay hồ sơ nhân sự? Xem trang',
      linkLabel: 'Bộ phận nhân sự và tiền lương',
    },
  },
}
