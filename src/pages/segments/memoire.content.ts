/**
 * Contenu de la page, sorti du composant pour être importable par Node.
 *
 * scripts/prerender.mjs lit ce fichier pour écrire le corps de la page dans
 * le HTML statique. Tant que ce texte vivait dans le .tsx, Node ne pouvait
 * pas l'importer (le JSX n'est pas retiré par le retrait de types), et le
 * prérendu se limitait au titre et au résumé : 160 à 190 mots par page,
 * là où les pages d'outils en servaient 400 à 800.
 */
// Imports de type uniquement : Node les retire avant d'exécuter ce fichier,
// ce qui lui évite de résoudre un .tsx qu'il ne saurait pas analyser.
import type { SegmentContent } from '../../components/SegmentPage'
import type { Lang } from '../../lib/i18n'

export const content: Record<Lang, SegmentContent> = {
  fr: {
    eyebrow: 'Pour un mémoire ou une thèse à déposer',
    title: 'Le mémoire se dépose demain matin, en un seul PDF/A.',
    intro:
      'Le corps du texte, les annexes, la déclaration d’authenticité signée et l’attestation de stage scannée : quatre pièces écrites à des moments différents, à réunir en un seul fichier avant l’envoi. Le secrétariat ou la bibliothèque demande souvent un PDF/A pour l’archivage, une pagination continue et une table des matières qui correspond aux pages réelles — trois exigences qu’un traitement de texte ne gère pas tout seul. Tout se passe ici dans le navigateur, sans compte et sans envoi sur un serveur.',
    momentsEyebrow: 'Trois exigences du dépôt',
    momentsTitle: 'Ce que demande le règlement, et comment s’y prendre.',
    moments: [
      {
        title: '« Un seul fichier, dans l’ordre du plan »',
        body: 'Le corps, les annexes, la déclaration d’authenticité signée et l’attestation de stage scannée sont nés séparément — un traitement de texte, un scanner, parfois un autre logiciel pour les annexes. Réunissez-les dans l’ordre du plan, puis numérotez l’ensemble une fois assemblé : une pagination faite avant la fusion ne correspond plus à rien après. La table des matières se construit en dernier, sur le fichier final, pour pointer vers des pages qui existent vraiment.',
      },
      {
        title: '« PDF/A exigé pour le dépôt »',
        body: 'Beaucoup de bibliothèques universitaires et d’archives institutionnelles n’acceptent que le PDF/A, un format pensé pour rester lisible dans vingt ans. VellumPDF en propose deux versions : un mode conforme, dont la conformité est prouvée par le validateur veraPDF mais qui transforme les pages en images — le texte n’y est alors plus sélectionnable —, et un mode fidèle, qui préserve le texte mais sans garantie de conformité. Le choix dépend de ce que vérifie réellement votre dépôt.',
      },
      {
        title: '« Le fichier dépasse la limite du dépôt »',
        body: 'Les figures et les pièces scannées — déclaration signée, attestation tamponnée — pèsent largement plus que le texte, alors que la plupart des dépôts plafonnent la taille. Compressez avant l’envoi final, au niveau de qualité qui garde les graphiques lisibles. Une version imprimée et reliée est souvent demandée en plus : elle se prépare à part, une fois le fichier numérique validé.',
      },
    ],
    change: {
      heading: 'Pourquoi c’est gratuit, et pourquoi ça le reste',
      body: 'Les suites PDF en ligne envoient vos fichiers sur leurs serveurs : ce calcul leur coûte de l’argent, donc elles le rationnent — quelques fichiers par jour, un filigrane, un compte à créer, un abonnement au bout. VellumPDF calcule sur votre appareil. Il n’y a pas de serveur à financer, donc rien à rationner : pas de quota, pas de compte, pas de filigrane. Et comme un mémoire peut contenir des données de recherche non publiées, mieux vaut qu’il ne quitte jamais votre ordinateur avant le dépôt officiel.',
    },
    gestesEyebrow: 'Les six gestes utiles',
    gestesTitle: 'Ce que vous allez réellement faire.',
    gestes: [
      {
        title: 'Réunir toutes les pièces en un seul PDF',
        body: 'Assembler le corps, les annexes, la déclaration d’authenticité et l’attestation de stage scannée dans l’ordre du plan, en un document unique.',
      },
      {
        title: 'Numéroter l’ensemble une fois assemblé',
        body: 'Donner une pagination continue au fichier final, pour qu’une référence du plan pointe vers la bonne page.',
      },
      {
        title: 'Composer la table des matières',
        body: 'Détecter les titres du document assemblé et proposer une table, à vérifier avant d’enregistrer puisque la hiérarchie est automatique.',
      },
      {
        title: 'Produire un PDF/A pour l’archivage',
        body: 'Convertir au format que réclament bibliothèques et archives, en mode conforme (validé veraPDF) ou fidèle, selon ce qu’exige le dépôt.',
      },
      {
        title: 'Faire passer un fichier trop lourd',
        body: 'Réduire le poids des figures et des scans, jusqu’à passer sous la limite annoncée par le dépôt.',
      },
      {
        title: 'Préparer la version imprimée',
        body: 'Composer un livret à imprimer et relier, quand une copie papier est exigée en plus du dépôt numérique.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF ne rédige pas votre bibliographie, ne vérifie pas que la mise en page respecte les consignes de l’école et ne garantit pas la conformité PDF/A du mode fidèle — seul le mode conforme est prouvé par veraPDF. Il ne conserve rien : fermez l’onglet sans télécharger le résultat et il n’en reste rien, y compris pour des données de recherche qui ne doivent pas circuler avant publication.',
    },
    final: {
      badge: 'À transmettre',
      title: 'Un dépôt refusé pour un mauvais format ne se corrige pas la veille de la soutenance.',
      body: 'Les délais de dépôt ne se négocient pas plus que ceux d’une candidature. Si VellumPDF vous a évité un renvoi pour un format non conforme, le plus utile est d’en parler à ceux qui rédigent le même mémoire que vous, au même moment. Le site est gratuit pour tout le monde et le restera : aucun compte à créer, aucune application à installer, aucune version payante qui débloque un outil.',
      ctaPrimary: 'Voir tous les outils',
      ctaSecondary: 'Pourquoi c’est possible',
    },
    mesh: {
      pre: 'VellumPDF en détail : voyez notre',
      privacyLabel: 'page confidentialité',
      mid: ', ou le cas des',
      otherLabel: 'étudiantes et étudiants',
    },
  },
  de: {
    eyebrow: 'Für eine Masterarbeit oder Dissertation, die eingereicht werden muss',
    title: 'Die Abgabe ist morgen früh fällig, als ein einziges PDF/A.',
    intro:
      'Der Fliesstext, der Anhang, die unterschriebene Eigenständigkeitserklärung und die eingescannte Praktikumsbestätigung: vier Teile, die zu unterschiedlichen Zeitpunkten entstanden sind und vor dem Versand in einer einzigen Datei zusammengeführt werden müssen. Sekretariat oder Bibliothek verlangen oft ein PDF/A für die Archivierung, eine durchgehende Paginierung und ein Inhaltsverzeichnis, das mit den tatsächlichen Seiten übereinstimmt — drei Anforderungen, die eine Textverarbeitung allein nicht erfüllt. Alles läuft hier im Browser, ohne Konto und ohne Versand an einen Server.',
    momentsEyebrow: 'Drei Anforderungen der Abgabe',
    momentsTitle: 'Was das Reglement verlangt, und wie Sie vorgehen.',
    moments: [
      {
        title: '«Eine einzige Datei, in der Reihenfolge der Gliederung»',
        body: 'Fliesstext, Anhang, unterschriebene Eigenständigkeitserklärung und eingescannte Praktikumsbestätigung sind getrennt entstanden — aus einer Textverarbeitung, einem Scanner, manchmal einer weiteren Software für den Anhang. Führen Sie sie in der Reihenfolge der Gliederung zusammen und nummerieren Sie das Ganze erst danach: eine vor dem Zusammenführen vorgenommene Paginierung stimmt anschliessend mit nichts mehr überein. Das Inhaltsverzeichnis entsteht zuletzt, auf der fertigen Datei, damit es auf Seiten verweist, die wirklich existieren.',
      },
      {
        title: '«PDF/A für die Abgabe verlangt»',
        body: 'Viele Hochschulbibliotheken und institutionelle Archive akzeptieren nur PDF/A, ein Format, das auch in zwanzig Jahren noch lesbar bleiben soll. VellumPDF bietet dafür zwei Modi: einen konformen Modus, dessen Konformität der Validator veraPDF bestätigt, der die Seiten dabei aber in Bilder umwandelt — der Text ist dann nicht mehr markierbar —, und einen originalgetreuen Modus, der den Text erhält, ohne Konformität zu garantieren. Die Wahl hängt davon ab, was Ihre Abgabestelle tatsächlich prüft.',
      },
      {
        title: '«Die Datei überschreitet die Grenze der Abgabe»',
        body: 'Abbildungen und eingescannte Unterlagen — unterschriebene Erklärung, gestempelte Bestätigung — wiegen deutlich mehr als der reine Text, während die meisten Abgabestellen die Grösse begrenzen. Komprimieren Sie vor dem endgültigen Versand, auf einer Qualitätsstufe, die Grafiken lesbar hält. Eine gedruckte und gebundene Fassung wird oft zusätzlich verlangt: Sie wird separat vorbereitet, sobald die digitale Datei feststeht.',
      },
    ],
    change: {
      heading: 'Warum es kostenlos ist und bleibt',
      body: 'Online-PDF-Suiten senden Ihre Dateien auf ihre Server: Diese Rechenleistung kostet sie Geld, also rationieren sie sie — ein paar Dateien pro Tag, ein Wasserzeichen, ein Konto, am Ende ein Abonnement. VellumPDF rechnet auf Ihrem Gerät. Es gibt keinen Server zu finanzieren, also nichts zu rationieren: keine Limite, kein Konto, kein Wasserzeichen. Und da eine Abschlussarbeit unveröffentlichte Forschungsdaten enthalten kann, bleibt sie am besten auf Ihrem Computer, bis sie offiziell eingereicht ist.',
    },
    gestesEyebrow: 'Die sechs nützlichen Handgriffe',
    gestesTitle: 'Was Sie tatsächlich tun werden.',
    gestes: [
      {
        title: 'Alle Teile in einem PDF zusammenführen',
        body: 'Fliesstext, Anhang, Eigenständigkeitserklärung und eingescannte Praktikumsbestätigung in der Reihenfolge der Gliederung zu einem einzigen Dokument fügen.',
      },
      {
        title: 'Das Ganze nach dem Zusammenführen nummerieren',
        body: 'Der fertigen Datei eine durchgehende Paginierung geben, damit ein Verweis in der Gliederung auf die richtige Seite zeigt.',
      },
      {
        title: 'Das Inhaltsverzeichnis erstellen',
        body: 'Die Titel des zusammengeführten Dokuments erkennen und ein Verzeichnis vorschlagen lassen, vor dem Speichern zu prüfen, da die Hierarchie automatisch entsteht.',
      },
      {
        title: 'PDF/A für die Archivierung erzeugen',
        body: 'In das Format umwandeln, das Bibliotheken und Archive verlangen, im konformen (veraPDF-geprüften) oder originalgetreuen Modus, je nachdem, was die Abgabe fordert.',
      },
      {
        title: 'Eine zu schwere Datei durchbringen',
        body: 'Das Gewicht von Abbildungen und Scans senken, bis es unter der von der Abgabestelle genannten Grenze liegt.',
      },
      {
        title: 'Die gedruckte Fassung vorbereiten',
        body: 'Eine zu druckende und zu bindende Broschüre erstellen, wenn zusätzlich zur digitalen Abgabe ein Papierexemplar verlangt wird.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht tut',
      body: 'VellumPDF schreibt Ihr Literaturverzeichnis nicht, prüft nicht, ob das Layout den Vorgaben der Hochschule entspricht, und garantiert im originalgetreuen Modus keine PDF/A-Konformität — nur der konforme Modus ist durch veraPDF belegt. Es bewahrt nichts auf: Schliessen Sie den Tab, ohne das Ergebnis herunterzuladen, bleibt nichts übrig, auch nicht für Forschungsdaten, die vor der Veröffentlichung nicht kursieren sollen.',
    },
    final: {
      badge: 'Weitersagen',
      title: 'Eine wegen des Formats abgelehnte Abgabe lässt sich am Vorabend der Verteidigung nicht mehr korrigieren.',
      body: 'Abgabefristen verhandeln sich nicht anders als Bewerbungsfristen. Hat VellumPDF Ihnen eine Ablehnung wegen eines falschen Formats erspart, sprechen Sie am besten mit denen darüber, die zur gleichen Zeit an derselben Arbeit schreiben. Die Website ist für alle kostenlos und bleibt es: kein Konto, keine App, keine Bezahlversion, die ein Werkzeug freischaltet.',
      ctaPrimary: 'Alle Werkzeuge ansehen',
      ctaSecondary: 'Warum das möglich ist',
    },
    mesh: {
      pre: 'VellumPDF im Detail: siehe unsere',
      privacyLabel: 'Datenschutzseite',
      mid: ', oder der Fall der',
      otherLabel: 'Studierenden',
    },
  },
  it: {
    eyebrow: 'Per una tesi da depositare',
    title: 'La tesi va depositata domani mattina, in un solo PDF/A.',
    intro:
      'Il corpo del testo, gli allegati, la dichiarazione di autenticità firmata e l’attestato di stage scansionato: quattro parti nate in momenti diversi, da riunire in un unico file prima dell’invio. La segreteria o la biblioteca chiedono spesso un PDF/A per l’archiviazione, una paginazione continua e un sommario che corrisponda alle pagine reali — tre esigenze che un programma di videoscrittura non gestisce da solo. Qui tutto avviene nel browser, senza account e senza invio a un server.',
    momentsEyebrow: 'Tre esigenze del deposito',
    momentsTitle: 'Cosa chiede il regolamento, e come procedere.',
    moments: [
      {
        title: '«Un solo file, nell’ordine dell’indice»',
        body: 'Il corpo, gli allegati, la dichiarazione di autenticità firmata e l’attestato di stage scansionato sono nati separatamente — da un programma di videoscrittura, da uno scanner, talvolta da un altro software per gli allegati. Li riunisca nell’ordine dell’indice, poi numeri l’insieme una volta assemblato: una paginazione fatta prima dell’unione non corrisponde più a nulla dopo. Il sommario si costruisce per ultimo, sul file finale, per puntare a pagine che esistono davvero.',
      },
      {
        title: '«PDF/A richiesto per il deposito»',
        body: 'Molte biblioteche universitarie e archivi istituzionali accettano solo il PDF/A, un formato pensato per restare leggibile tra vent’anni. VellumPDF ne propone due versioni: una modalità conforme, la cui conformità è provata dal validatore veraPDF ma che trasforma le pagine in immagini — il testo non è più selezionabile —, e una modalità fedele, che preserva il testo ma senza garanzia di conformità. La scelta dipende da cosa verifica davvero il Suo deposito.',
      },
      {
        title: '«Il file supera il limite del deposito»',
        body: 'Le figure e i documenti scansionati — dichiarazione firmata, attestato timbrato — pesano molto più del testo, mentre la maggior parte dei depositi impone un tetto alla dimensione. Comprima prima dell’invio finale, al livello di qualità che mantiene leggibili i grafici. Spesso viene richiesta anche una copia stampata e rilegata: si prepara a parte, una volta convalidato il file digitale.',
      },
    ],
    change: {
      heading: 'Perché è gratuito e perché lo resta',
      body: 'Le suite PDF online inviano i Suoi file sui loro server: quel calcolo costa denaro, quindi lo razionano — qualche file al giorno, una filigrana, un account da creare, un abbonamento alla fine. VellumPDF calcola sul Suo dispositivo. Non c’è alcun server da finanziare, quindi nulla da razionare: nessun limite, nessun account, nessuna filigrana. E poiché una tesi può contenere dati di ricerca non pubblicati, è meglio che non lasci il Suo computer prima del deposito ufficiale.',
    },
    gestesEyebrow: 'I sei gesti utili',
    gestesTitle: 'Cosa farà davvero.',
    gestes: [
      {
        title: 'Riunire tutte le parti in un solo PDF',
        body: 'Assemblare corpo, allegati, dichiarazione di autenticità e attestato di stage scansionato nell’ordine dell’indice, in un documento unico.',
      },
      {
        title: 'Numerare l’insieme una volta assemblato',
        body: 'Dare al file finale una paginazione continua, perché un rimando dell’indice punti alla pagina giusta.',
      },
      {
        title: 'Comporre il sommario',
        body: 'Rilevare i titoli del documento assemblato e proporre un sommario, da verificare prima di salvare poiché la gerarchia è automatica.',
      },
      {
        title: 'Produrre un PDF/A per l’archiviazione',
        body: 'Convertire nel formato richiesto da biblioteche e archivi, in modalità conforme (convalidata veraPDF) o fedele, secondo ciò che esige il deposito.',
      },
      {
        title: 'Far passare un file troppo pesante',
        body: 'Ridurre il peso di figure e scansioni, fino a scendere sotto il limite annunciato dal deposito.',
      },
      {
        title: 'Preparare la versione stampata',
        body: 'Comporre un libretto da stampare e rilegare, quando è richiesta una copia cartacea in aggiunta al deposito digitale.',
      },
    ],
    notDo: {
      heading: 'Cosa VellumPDF non fa',
      body: 'VellumPDF non scrive la Sua bibliografia, non verifica che l’impaginazione rispetti le indicazioni dell’ateneo e non garantisce la conformità PDF/A della modalità fedele — solo la modalità conforme è provata da veraPDF. Non conserva nulla: chiuda la scheda senza scaricare il risultato e non ne resta traccia, nemmeno per dati di ricerca che non devono circolare prima della pubblicazione.',
    },
    final: {
      badge: 'Da passare parola',
      title: 'Un deposito rifiutato per il formato non si corregge la sera prima della discussione.',
      body: 'I termini di deposito non si negoziano più di quelli di una candidatura. Se VellumPDF Le ha evitato un rifiuto per un formato non conforme, la cosa più utile è parlarne con chi scrive la Sua stessa tesi, nello stesso periodo. Il sito è gratuito per tutti e lo resterà: nessun account da creare, nessuna applicazione da installare, nessuna versione a pagamento che sblocchi uno strumento.',
      ctaPrimary: 'Vedere tutti gli strumenti',
      ctaSecondary: 'Perché è possibile',
    },
    mesh: {
      pre: 'VellumPDF in dettaglio: veda la nostra',
      privacyLabel: 'pagina sulla privacy',
      mid: ', o il caso degli',
      otherLabel: 'studenti',
    },
  },
  en: {
    eyebrow: 'For a thesis or dissertation you have to submit',
    title: 'The thesis is due tomorrow morning, as a single PDF/A.',
    intro:
      'The body text, the appendices, the signed declaration of authenticity and the scanned internship certificate: four pieces written at different times, to be brought together into one file before submission. The registrar or the library often asks for a PDF/A for archiving, continuous pagination and a table of contents that matches the actual pages — three requirements a word processor does not handle on its own. Everything here happens in the browser, with no account and no upload to a server.',
    momentsEyebrow: 'Three requirements of the deposit',
    momentsTitle: 'What the regulations ask for, and how to meet them.',
    moments: [
      {
        title: '“One file, in the order of the outline”',
        body: 'The body, the appendices, the signed declaration of authenticity and the scanned internship certificate were born separately — from a word processor, a scanner, sometimes another piece of software for the appendices. Bring them together in the order of the outline, then number the whole thing once it is assembled: pagination done before merging matches nothing afterwards. The table of contents is built last, on the final file, to point to pages that actually exist.',
      },
      {
        title: '“PDF/A required for the deposit”',
        body: 'Many university libraries and institutional archives only accept PDF/A, a format built to stay readable twenty years from now. VellumPDF offers two versions of it: a conforming mode, whose conformance is proven by the veraPDF validator but which turns the pages into images — the text is no longer selectable — and a faithful mode, which keeps the text but without a guarantee of conformance. The right choice depends on what your deposit actually checks.',
      },
      {
        title: '“The file exceeds the deposit limit”',
        body: 'Figures and scanned documents — a signed declaration, a stamped certificate — weigh far more than plain text, while most deposits cap the file size. Compress before the final submission, at a quality level that keeps the diagrams readable. A printed, bound copy is often required as well: it is prepared separately, once the digital file is finalised.',
      },
    ],
    change: {
      heading: 'Why it is free, and why it stays that way',
      body: 'Online PDF suites send your files to their servers: that computation costs them money, so they ration it — a few files a day, a watermark, an account to create, a subscription at the end of it. VellumPDF does the computing on your device. There is no server to pay for, so there is nothing to ration: no quota, no account, no watermark. And because a thesis can hold unpublished research data, it is best kept on your own computer until it is officially submitted.',
    },
    gestesEyebrow: 'The six useful moves',
    gestesTitle: 'What you will actually do.',
    gestes: [
      {
        title: 'Bring every piece into one PDF',
        body: 'Assemble the body, the appendices, the declaration of authenticity and the scanned internship certificate in the order of the outline, as a single document.',
      },
      {
        title: 'Number the whole thing once assembled',
        body: 'Give the final file continuous pagination, so a reference in the outline points to the right page.',
      },
      {
        title: 'Build the table of contents',
        body: 'Detect the headings of the assembled document and propose a table, to check before saving since the hierarchy is generated automatically.',
      },
      {
        title: 'Produce a PDF/A for archiving',
        body: 'Convert to the format libraries and archives require, in a conforming (veraPDF-validated) or a faithful mode, depending on what the deposit demands.',
      },
      {
        title: 'Squeeze an oversized file through',
        body: 'Bring down the weight of figures and scans until it clears the limit stated by the deposit.',
      },
      {
        title: 'Prepare the printed copy',
        body: 'Lay out a booklet to print and bind, when a paper copy is required alongside the digital deposit.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF does not do',
      body: 'VellumPDF does not write your bibliography, does not check that your layout follows your institution’s formatting rules, and does not guarantee PDF/A conformance in faithful mode — only the conforming mode is proven by veraPDF. It keeps nothing: close the tab without downloading the result and nothing remains, including research data that should not circulate before publication.',
    },
    final: {
      badge: 'Worth passing on',
      title: 'A deposit rejected for the wrong format is rarely fixed the night before the defence.',
      body: 'Submission deadlines are no more negotiable than application ones. If VellumPDF saved you from a rejection over a non-conforming format, the most useful thing you can do is tell the people writing the same thesis at the same time. The site is free for everyone and will stay that way: no account to create, no app to install, no paid tier that unlocks a tool.',
      ctaPrimary: 'See all the tools',
      ctaSecondary: 'How this is possible',
    },
    mesh: {
      pre: 'VellumPDF in detail: see our',
      privacyLabel: 'privacy page',
      mid: ', or the case of',
      otherLabel: 'students',
    },
  },
  es: {
    eyebrow: 'Para un trabajo de fin de estudios o una tesis que hay que entregar',
    title: 'La entrega del trabajo de fin de estudios es mañana por la mañana, en un solo PDF/A.',
    intro:
      'El cuerpo del texto, los anexos, la declaración de autenticidad firmada y el certificado de prácticas escaneado: cuatro piezas escritas en momentos distintos, que hay que reunir en un solo archivo antes del envío. La secretaría o la biblioteca suelen exigir un PDF/A para el archivo, una paginación continua y un índice que se corresponda con las páginas reales — tres exigencias que un procesador de texto no gestiona por sí solo. Todo ocurre aquí en el navegador, sin cuenta y sin envío a ningún servidor.',
    momentsEyebrow: 'Tres exigencias de la entrega',
    momentsTitle: 'Lo que pide el reglamento, y cómo proceder.',
    moments: [
      {
        title: '«Un solo archivo, en el orden del índice»',
        body: 'El cuerpo, los anexos, la declaración de autenticidad firmada y el certificado de prácticas escaneado nacieron por separado — de un procesador de texto, de un escáner, a veces de otro programa para los anexos. Reúnalos en el orden del índice y numere el conjunto una vez ensamblado: una paginación hecha antes de la unión ya no corresponde a nada después. El índice se construye al final, sobre el archivo definitivo, para señalar páginas que realmente existen.',
      },
      {
        title: '«Se exige PDF/A para la entrega»',
        body: 'Muchas bibliotecas universitarias y archivos institucionales solo aceptan el PDF/A, un formato pensado para seguir siendo legible dentro de veinte años. VellumPDF ofrece dos versiones: un modo conforme, cuya conformidad demuestra el validador veraPDF pero que convierte las páginas en imágenes — el texto deja entonces de ser seleccionable —, y un modo fiel, que conserva el texto pero sin garantía de conformidad. La elección depende de lo que realmente verifique su entrega.',
      },
      {
        title: '«El archivo supera el límite de la entrega»',
        body: 'Las figuras y los documentos escaneados — declaración firmada, certificado sellado — pesan mucho más que el texto, mientras que la mayoría de las entregas limita el tamaño. Comprima antes del envío final, en el nivel de calidad que mantenga los gráficos legibles. A menudo se pide además una versión impresa y encuadernada: se prepara aparte, una vez validado el archivo digital.',
      },
    ],
    change: {
      heading: 'Por qué es gratuito, y por qué lo seguirá siendo',
      body: 'Las suites PDF en línea envían sus archivos a sus servidores: ese cálculo les cuesta dinero, así que lo racionan — unos pocos archivos al día, una marca de agua, una cuenta que crear, una suscripción al final. VellumPDF calcula en su dispositivo. No hay ningún servidor que financiar, así que no hay nada que racionar: sin cuota, sin cuenta, sin marca de agua. Y como un trabajo de fin de estudios puede contener datos de investigación aún no publicados, es mejor que nunca salga de su computadora antes de la entrega oficial.',
    },
    gestesEyebrow: 'Los seis gestos útiles',
    gestesTitle: 'Lo que va a hacer en realidad.',
    gestes: [
      {
        title: 'Reunir todas las piezas en un solo PDF',
        body: 'Ensamblar el cuerpo, los anexos, la declaración de autenticidad y el certificado de prácticas escaneado en el orden del índice, en un único documento.',
      },
      {
        title: 'Numerar el conjunto una vez ensamblado',
        body: 'Dar una paginación continua al archivo definitivo, para que una referencia del índice señale la página correcta.',
      },
      {
        title: 'Componer el índice',
        body: 'Detectar los títulos del documento ensamblado y proponer un índice, que hay que verificar antes de guardar puesto que la jerarquía es automática.',
      },
      {
        title: 'Producir un PDF/A para el archivo',
        body: 'Convertir al formato que exigen bibliotecas y archivos, en modo conforme (validado por veraPDF) o fiel, según lo que exija la entrega.',
      },
      {
        title: 'Reducir un archivo demasiado pesado',
        body: 'Reducir el peso de las figuras y los escaneos, hasta situarse por debajo del límite anunciado por la entrega.',
      },
      {
        title: 'Preparar la versión impresa',
        body: 'Componer un cuadernillo para imprimir y encuadernar, cuando se exige una copia en papel además de la entrega digital.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no redacta su bibliografía, no verifica que la maquetación respete las indicaciones de su centro y no garantiza la conformidad PDF/A del modo fiel — solo el modo conforme está demostrado por veraPDF. No conserva nada: cierre la pestaña sin descargar el resultado y no queda nada, tampoco de los datos de investigación que no deben circular antes de su publicación.',
    },
    final: {
      badge: 'Para compartir',
      title: 'Una entrega rechazada por un formato incorrecto no se corrige la víspera de la defensa.',
      body: 'Los plazos de entrega no se negocian más que los de una candidatura. Si VellumPDF le ha evitado un rechazo por un formato no conforme, lo más útil es hablar de ello con quienes están redactando el mismo trabajo de fin de estudios, en el mismo momento. El sitio es gratuito para todos y lo seguirá siendo: ninguna cuenta que crear, ninguna aplicación que instalar, ninguna versión de pago que desbloquee una herramienta.',
      ctaPrimary: 'Ver todas las herramientas',
      ctaSecondary: 'Por qué es posible',
    },
    mesh: {
      pre: 'VellumPDF en detalle: consulte nuestra',
      privacyLabel: 'página de privacidad',
      mid: ', o el caso de',
      otherLabel: 'las y los estudiantes',
    },
  },
  pt: {
    eyebrow: 'Para um TCC ou uma dissertação a entregar',
    title: 'A entrega do TCC é amanhã de manhã, em um único PDF/A.',
    intro:
      'O corpo do texto, os anexos, a declaração de autenticidade assinada e o certificado de estágio digitalizado: quatro peças escritas em momentos diferentes, que precisam ser reunidas em um único arquivo antes do envio. A secretaria ou a biblioteca costumam exigir um PDF/A para o arquivamento, uma paginação contínua e um sumário que corresponda às páginas reais — três exigências que um editor de texto não resolve sozinho. Tudo acontece aqui, no navegador, sem conta e sem envio a nenhum servidor.',
    momentsEyebrow: 'Três exigências da entrega',
    momentsTitle: 'O que o regulamento pede, e como proceder.',
    moments: [
      {
        title: '«Um único arquivo, na ordem do sumário»',
        body: 'O corpo, os anexos, a declaração de autenticidade assinada e o certificado de estágio digitalizado nasceram separados — de um editor de texto, de um scanner, às vezes de outro programa para os anexos. Reúna-os na ordem do sumário e numere o conjunto depois de montado: uma paginação feita antes da junção não corresponde mais a nada depois. O sumário se constrói no fim, sobre o arquivo definitivo, para apontar páginas que realmente existem.',
      },
      {
        title: '«Exige-se PDF/A para a entrega»',
        body: 'Muitas bibliotecas universitárias e repositórios institucionais só aceitam o PDF/A, um formato pensado para continuar legível daqui a vinte anos. O VellumPDF oferece duas versões: um modo conforme, cuja conformidade o validador veraPDF comprova, mas que transforma as páginas em imagens — o texto deixa então de ser selecionável —, e um modo fiel, que preserva o texto, mas sem garantia de conformidade. A escolha depende do que a sua entrega realmente verifica.',
      },
      {
        title: '«O arquivo ultrapassa o limite da entrega»',
        body: 'As figuras e os documentos digitalizados — declaração assinada, certificado carimbado — pesam muito mais que o texto, enquanto a maioria das entregas limita o tamanho. Comprima antes do envio final, no nível de qualidade que mantenha os gráficos legíveis. Muitas vezes também se pede uma versão impressa e encadernada: ela se prepara à parte, depois de validado o arquivo digital.',
      },
    ],
    change: {
      heading: 'Por que é gratuito, e por que continua sendo',
      body: 'As suítes de PDF on-line enviam os seus arquivos para os servidores delas: esse cálculo custa dinheiro, então elas o racionam — poucos arquivos por dia, uma marca d’água, uma conta a criar, uma assinatura no fim. O VellumPDF calcula no seu dispositivo. Não há servidor a financiar, então não há nada a racionar: sem cota, sem conta, sem marca d’água. E como um TCC pode conter dados de pesquisa ainda não publicados, é melhor que ele nunca saia do seu computador antes da entrega oficial.',
    },
    gestesEyebrow: 'Os seis gestos úteis',
    gestesTitle: 'O que você vai realmente fazer.',
    gestes: [
      {
        title: 'Reunir todas as peças em um único PDF',
        body: 'Montar o corpo, os anexos, a declaração de autenticidade e o certificado de estágio digitalizado na ordem do sumário, em um único documento.',
      },
      {
        title: 'Numerar o conjunto depois de montado',
        body: 'Dar uma paginação contínua ao arquivo definitivo, para que uma referência do sumário aponte a página certa.',
      },
      {
        title: 'Compor o sumário',
        body: 'Detectar os títulos do documento montado e propor um sumário, que deve ser conferido antes de salvar, já que a hierarquia é automática.',
      },
      {
        title: 'Produzir um PDF/A para o arquivamento',
        body: 'Converter para o formato que bibliotecas e repositórios exigem, em modo conforme (validado pelo veraPDF) ou fiel, conforme o que a entrega pede.',
      },
      {
        title: 'Reduzir um arquivo pesado demais',
        body: 'Reduzir o peso das figuras e das digitalizações, até ficar abaixo do limite anunciado pela entrega.',
      },
      {
        title: 'Preparar a versão impressa',
        body: 'Compor um livreto para imprimir e encadernar, quando uma cópia em papel é exigida além da entrega digital.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não redige a sua bibliografia, não verifica se a formatação respeita as normas da sua instituição e não garante a conformidade PDF/A do modo fiel — só o modo conforme é comprovado pelo veraPDF. Ele não guarda nada: feche a aba sem baixar o resultado e não resta nada, nem dos dados de pesquisa que não devem circular antes da publicação.',
    },
    final: {
      badge: 'Para compartilhar',
      title: 'Uma entrega recusada por formato errado não se corrige na véspera da defesa.',
      body: 'Os prazos de entrega não se negociam mais que os de uma candidatura. Se o VellumPDF evitou uma recusa por formato não conforme, o mais útil é falar disso com quem está escrevendo o mesmo TCC, no mesmo momento. O site é gratuito para todos e continuará sendo: nenhuma conta a criar, nenhum aplicativo a instalar, nenhuma versão paga que desbloqueie uma ferramenta.',
      ctaPrimary: 'Ver todas as ferramentas',
      ctaSecondary: 'Por que é possível',
    },
    mesh: {
      pre: 'O VellumPDF em detalhe: consulte a nossa',
      privacyLabel: 'página de privacidade',
      mid: ', ou o caso dos',
      otherLabel: 'estudantes',
    },
  },
  hi: {
    eyebrow: 'जमा किए जाने वाले शोध-प्रबंध या थीसिस के लिए',
    title: 'शोध-प्रबंध कल सुबह जमा होता है, एक ही PDF/A में।',
    intro:
      'मुख्य पाठ, परिशिष्ट, हस्ताक्षरित मौलिकता घोषणा और स्कैन किया गया इंटर्नशिप प्रमाण पत्र: चार कागज़ात, अलग-अलग समय पर लिखे गए, जिन्हें भेजने से पहले एक ही फ़ाइल में जोड़ना है। सचिवालय या पुस्तकालय अक्सर संग्रह के लिए PDF/A, लगातार पृष्ठ संख्या और असली पृष्ठों से मेल खाती विषय-सूची माँगता है — तीन आवश्यकताएँ जिन्हें कोई वर्ड प्रोसेसर अकेले नहीं सँभालता। यहाँ सब कुछ ब्राउज़र में होता है, बिना खाते और बिना किसी सर्वर पर भेजे।',
    momentsEyebrow: 'जमा करने की तीन आवश्यकताएँ',
    momentsTitle: 'नियम क्या माँगता है, और कैसे करें।',
    moments: [
      {
        title: '“एक ही फ़ाइल, रूपरेखा के क्रम में”',
        body: 'मुख्य पाठ, परिशिष्ट, हस्ताक्षरित मौलिकता घोषणा और स्कैन किया इंटर्नशिप प्रमाण पत्र अलग-अलग जन्मे हैं — एक वर्ड प्रोसेसर, एक स्कैनर, कभी-कभी परिशिष्टों के लिए कोई और सॉफ़्टवेयर। उन्हें रूपरेखा के क्रम में जोड़ें, फिर जोड़ने के बाद पूरे पर नंबर डालें: मर्ज से पहले की गई पृष्ठ संख्या बाद में किसी मतलब की नहीं रहती। विषय-सूची सबसे आख़िर में, अंतिम फ़ाइल पर बनती है, ताकि वह उन पृष्ठों की ओर इशारा करे जो सचमुच हैं।',
      },
      {
        title: '“जमा करने के लिए PDF/A ज़रूरी”',
        body: 'कई विश्वविद्यालय पुस्तकालय और संस्थागत अभिलेखागार सिर्फ़ PDF/A स्वीकार करते हैं, एक ऐसा फ़ॉर्मेट जो बीस साल बाद भी पढ़ने योग्य रहने के लिए बना है। VellumPDF इसके दो संस्करण देता है: एक अनुरूप मोड, जिसकी अनुरूपता veraPDF वैलिडेटर से साबित है पर जो पृष्ठों को इमेज में बदल देता है — तब टेक्स्ट चुना नहीं जा सकता —, और एक मूल-जैसा मोड, जो टेक्स्ट बचाता है पर अनुरूपता की गारंटी नहीं देता। चुनाव इस पर निर्भर है कि आपका जमा करने वाला सचमुच क्या जाँचता है।',
      },
      {
        title: '“फ़ाइल जमा करने की सीमा से बड़ी है”',
        body: 'चित्र और स्कैन किए कागज़ात — हस्ताक्षरित घोषणा, मुहर लगा प्रमाण पत्र — टेक्स्ट से कहीं ज़्यादा भारी होते हैं, जबकि ज़्यादातर जमा-स्थल आकार की सीमा रखते हैं। अंतिम भेजने से पहले कंप्रेस करें, उस गुणवत्ता पर जो ग्राफ़ पढ़ने योग्य रखे। अक्सर इसके अलावा एक छपी और जिल्द वाली प्रति भी माँगी जाती है: वह अलग से तैयार होती है, डिजिटल फ़ाइल के मान्य हो जाने के बाद।',
      },
    ],
    change: {
      heading: 'यह मुफ़्त क्यों है, और क्यों मुफ़्त रहेगा',
      body: 'ऑनलाइन PDF सूट आपकी फ़ाइलें अपने सर्वरों पर भेजते हैं: यह गणना उन्हें पैसे में पड़ती है, इसलिए वे इसे राशन में बाँटते हैं — रोज़ कुछ फ़ाइलें, एक वॉटरमार्क, बनाने के लिए एक खाता, अंत में एक सब्सक्रिप्शन। VellumPDF गणना आपके डिवाइस पर करता है। चलाने के लिए कोई सर्वर नहीं, इसलिए राशन में बाँटने को कुछ नहीं: न सीमा, न खाता, न वॉटरमार्क। और चूँकि किसी शोध-प्रबंध में अप्रकाशित शोध-डेटा हो सकता है, बेहतर है कि वह आधिकारिक जमा से पहले आपके कंप्यूटर से कभी बाहर न जाए।',
    },
    gestesEyebrow: 'छह काम के काम',
    gestesTitle: 'जो आप सचमुच करेंगे।',
    gestes: [
      {
        title: 'सारे कागज़ात एक ही PDF में जोड़ना',
        body: 'मुख्य पाठ, परिशिष्ट, मौलिकता घोषणा और स्कैन किया इंटर्नशिप प्रमाण पत्र रूपरेखा के क्रम में एक ही दस्तावेज़ में जोड़ें।',
      },
      {
        title: 'जोड़ने के बाद पूरे पर नंबर डालना',
        body: 'अंतिम फ़ाइल को लगातार पृष्ठ संख्या दें, ताकि रूपरेखा का कोई संदर्भ सही पृष्ठ की ओर इशारा करे।',
      },
      {
        title: 'विषय-सूची बनाना',
        body: 'जोड़े गए दस्तावेज़ के शीर्षक पहचानें और एक तालिका सुझाएँ, जिसे सहेजने से पहले जाँचना होगा क्योंकि पदानुक्रम स्वचालित है।',
      },
      {
        title: 'संग्रह के लिए PDF/A बनाना',
        body: 'पुस्तकालय और अभिलेखागार जिस फ़ॉर्मेट की माँग करते हैं उसमें बदलें, अनुरूप मोड (veraPDF से सत्यापित) या मूल-जैसे मोड में, जमा करने वाले की ज़रूरत के अनुसार।',
      },
      {
        title: 'बहुत भारी फ़ाइल को पास कराना',
        body: 'चित्रों और स्कैन का आकार घटाएँ, जमा-स्थल द्वारा बताई गई सीमा के नीचे आने तक।',
      },
      {
        title: 'छपी हुई प्रति तैयार करना',
        body: 'जब डिजिटल जमा के अलावा काग़ज़ की प्रति भी माँगी जाए, तो छापने और जिल्द कराने के लिए एक बुकलेट बनाएँ।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF आपकी संदर्भ-सूची नहीं लिखता, यह नहीं जाँचता कि लेआउट स्कूल के निर्देशों का पालन करता है, और मूल-जैसे मोड की PDF/A अनुरूपता की गारंटी नहीं देता — सिर्फ़ अनुरूप मोड veraPDF से साबित है। वह कुछ नहीं रखता: नतीजा डाउनलोड किए बिना टैब बंद करें तो उसमें से कुछ नहीं बचता, उन शोध-डेटा के लिए भी नहीं जिन्हें प्रकाशन से पहले घूमना नहीं चाहिए।',
    },
    final: {
      badge: 'आगे बढ़ाइए',
      title: 'गलत फ़ॉर्मेट की वजह से अस्वीकृत जमा को प्रस्तुति (डिफ़ेंस) की पूर्व-संध्या पर ठीक नहीं किया जाता।',
      body: 'जमा करने की समय-सीमाओं पर भी आवेदन की समय-सीमाओं जितना ही मोलभाव नहीं होता। अगर VellumPDF ने आपको अनुरूप न होने वाले फ़ॉर्मेट के कारण लौटाए जाने से बचाया है, तो सबसे काम की बात यह है कि उन लोगों को बताएँ जो उसी समय आपके ही जैसा शोध-प्रबंध लिख रहे हैं। साइट सबके लिए मुफ़्त है और मुफ़्त रहेगी: न खाता बनाना है, न ऐप इंस्टॉल करना है, न कोई सशुल्क संस्करण जो कोई टूल खोले।',
      ctaPrimary: 'सभी टूल देखें',
      ctaSecondary: 'यह क्यों संभव है',
    },
    mesh: {
      pre: 'VellumPDF विस्तार से: देखें हमारा',
      privacyLabel: 'गोपनीयता पृष्ठ',
      mid: ', या',
      otherLabel: 'छात्र-छात्राओं का मामला',
    },
  },
  ar: {
    eyebrow: 'لرسالة تخرج أو أطروحة مطلوب إيداعها',
    title: 'تُودَع الرسالة غدًا صباحًا، في ملف PDF/A واحد.',
    intro:
      'متن النص، والملحقات، وإعلان الأصالة الموقَّع، وشهادة التدريب الممسوحة ضوئيًا: أربعة مستندات كُتبت في أوقات مختلفة، يجب جمعها في ملف واحد قبل الإرسال. وغالبًا ما تطلب الأمانة أو المكتبة ملف PDF/A للأرشفة، وترقيمًا متصلًا للصفحات، وجدول محتويات يطابق الصفحات الفعلية — ثلاثة شروط لا يتولاها معالج النصوص وحده. ويجري كل شيء هنا في المتصفح، بلا حساب وبلا إرسال إلى خادم.',
    momentsEyebrow: 'ثلاثة شروط للإيداع',
    momentsTitle: 'ما تطلبه اللائحة، وكيف تتصرف.',
    moments: [
      {
        title: '«ملف واحد، بترتيب الخطة»',
        body: 'وُلدت المتن والملحقات وإعلان الأصالة الموقَّع وشهادة التدريب الممسوحة ضوئيًا منفصلة — معالج نصوص، وماسح ضوئي، وأحيانًا برنامج آخر للملحقات. اجمعها بترتيب الخطة، ثم رقّم المجموع بعد تجميعه: فالترقيم الذي يُجرى قبل الدمج لا يعود يطابق شيئًا بعده. ويُنشأ جدول المحتويات في الأخير، على الملف النهائي، ليشير إلى صفحات موجودة فعلًا.',
      },
      {
        title: '«ملف PDF/A مطلوب للإيداع»',
        body: 'كثير من مكتبات الجامعات والأرشيفات المؤسسية لا تقبل إلا PDF/A، وهي صيغة صُمّمت لتبقى مقروءة بعد عشرين عامًا. ويقدّم VellumPDF منه نسختين: وضعًا مطابقًا، تثبت مطابقته أداة التحقق veraPDF لكنه يحوّل الصفحات إلى صور — فلا يبقى النص قابلًا للتحديد —، ووضعًا وفيًّا، يحافظ على النص لكن دون ضمان المطابقة. والاختيار يتوقف على ما يتحقق منه إيداعك فعلًا.',
      },
      {
        title: '«الملف يتجاوز حد الإيداع»',
        body: 'الأشكال والمستندات الممسوحة ضوئيًا — إعلان موقَّع وشهادة مختومة — أثقل بكثير من النص، في حين تحدّ أغلب الإيداعات من الحجم. اضغط قبل الإرسال النهائي، بمستوى الجودة الذي يُبقي الرسوم البيانية مقروءة. وكثيرًا ما تُطلب نسخة مطبوعة ومجلَّدة إضافة إلى ذلك: وتُعدّ على حدة، بعد اعتماد الملف الرقمي.',
      },
    ],
    change: {
      heading: 'لماذا هو مجاني، ولماذا يبقى كذلك',
      body: 'ترسل حزم PDF عبر الإنترنت ملفاتك إلى خوادمها: وهذه الحسابات تكلّفها مالًا، فتقنّنها — بضعة ملفات في اليوم، وعلامة مائية، وحساب يجب إنشاؤه، واشتراك في النهاية. أما VellumPDF فيحسب على جهازك. فلا خادم يلزم تمويله، فلا شيء يلزم تقنينه: لا حصص، ولا حساب، ولا علامة مائية. وبما أن الرسالة قد تحتوي على بيانات بحثية غير منشورة، فالأفضل ألّا تغادر حاسوبك أبدًا قبل الإيداع الرسمي.',
    },
    gestesEyebrow: 'العمليات الست المفيدة',
    gestesTitle: 'ما ستفعله فعلًا.',
    gestes: [
      {
        title: 'جمع كل المستندات في ملف PDF واحد',
        body: 'تجميع المتن والملحقات وإعلان الأصالة وشهادة التدريب الممسوحة ضوئيًا بترتيب الخطة، في مستند واحد.',
      },
      {
        title: 'ترقيم المجموع بعد تجميعه',
        body: 'إعطاء ترقيم متصل للملف النهائي، ليشير مرجع في الخطة إلى الصفحة الصحيحة.',
      },
      {
        title: 'إنشاء جدول المحتويات',
        body: 'اكتشاف عناوين المستند المجمَّع واقتراح جدول، يُراجع قبل الحفظ لأن التسلسل الهرمي تلقائي.',
      },
      {
        title: 'إنتاج PDF/A للأرشفة',
        body: 'التحويل إلى الصيغة التي تطلبها المكتبات والأرشيفات، بالوضع المطابق (متحقَّق منه بـ veraPDF) أو الوفيّ، بحسب ما يشترطه الإيداع.',
      },
      {
        title: 'تمرير ملف أثقل من اللازم',
        body: 'تقليل حجم الأشكال والمسوحات الضوئية، حتى تقع دون الحد الذي يعلنه الإيداع.',
      },
      {
        title: 'تجهيز النسخة المطبوعة',
        body: 'تركيب كتيّب للطباعة والتجليد، عندما تُطلب نسخة ورقية إضافة إلى الإيداع الرقمي.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'لا يكتب VellumPDF قائمة مراجعك، ولا يتحقق من أن التنسيق يحترم تعليمات المدرسة، ولا يضمن مطابقة PDF/A في الوضع الوفيّ — فالوضع المطابق وحده تثبته veraPDF. ولا يحتفظ بشيء: أغلق علامة التبويب دون تنزيل النتيجة فلا يبقى منها شيء، بما في ذلك بيانات البحث التي لا ينبغي أن تتداول قبل النشر.',
    },
    final: {
      badge: 'للتمرير',
      title: 'الإيداع المرفوض بسبب صيغة سيئة لا يُصحَّح عشية المناقشة.',
      body: 'مهل الإيداع لا تقبل التفاوض، كما لا تقبله مهل طلب الالتحاق. فإذا جنّبك VellumPDF إعادة إرسال بسبب صيغة غير مطابقة، فأنفع ما تفعله أن تحدّث به من يكتبون الرسالة نفسها في اللحظة نفسها. والموقع مجاني للجميع وسيبقى كذلك: لا حساب يجب إنشاؤه، ولا تطبيق يجب تثبيته، ولا نسخة مدفوعة تفتح أداة.',
      ctaPrimary: 'عرض كل الأدوات',
      ctaSecondary: 'لماذا هذا ممكن',
    },
    mesh: {
      pre: 'VellumPDF بالتفصيل: راجع',
      privacyLabel: 'صفحة الخصوصية',
      mid: '، أو حالة',
      otherLabel: 'الطالبات والطلاب',
    },
  },
  th: {
    eyebrow: 'สำหรับวิทยานิพนธ์หรือปริญญานิพนธ์ที่ต้องยื่น',
    title: 'ต้องยื่นวิทยานิพนธ์พรุ่งนี้เช้า ในรูปแบบ PDF/A ไฟล์เดียว',
    intro:
      'เนื้อหาหลัก ภาคผนวก คำรับรองความเป็นต้นฉบับที่ลงนามแล้ว และหนังสือรับรองการฝึกงานที่สแกนไว้ รวมสี่ส่วนที่เขียนขึ้นต่างเวลากัน ต้องรวมเป็นไฟล์เดียวก่อนส่ง ธุรการหรือห้องสมุดมักขอ PDF/A เพื่อการเก็บถาวร เลขหน้าที่ต่อเนื่อง และสารบัญที่ตรงกับหน้าจริง ซึ่งเป็นสามข้อกำหนดที่โปรแกรมประมวลผลคำจัดการเองไม่ได้ ทุกอย่างทำที่นี่ในเบราว์เซอร์ โดยไม่ต้องมีบัญชีและไม่ส่งไปยังเซิร์ฟเวอร์',
    momentsEyebrow: 'สามข้อกำหนดของการยื่น',
    momentsTitle: 'สิ่งที่ระเบียบกำหนด และวิธีดำเนินการ',
    moments: [
      {
        title: '“ไฟล์เดียว ตามลำดับของโครงร่าง”',
        body: 'เนื้อหาหลัก ภาคผนวก คำรับรองความเป็นต้นฉบับที่ลงนามแล้ว และหนังสือรับรองการฝึกงานที่สแกนไว้ เกิดขึ้นแยกกัน จากโปรแกรมประมวลผลคำ เครื่องสแกน และบางครั้งซอฟต์แวร์อื่นสำหรับภาคผนวก รวมตามลำดับของโครงร่าง แล้วใส่เลขหน้าทั้งชุดหลังรวมแล้ว เลขหน้าที่ทำก่อนการรวมจะไม่ตรงกับอะไรเลยหลังรวม สารบัญสร้างเป็นขั้นสุดท้ายบนไฟล์สุดท้าย เพื่อชี้ไปยังหน้าที่มีอยู่จริง',
      },
      {
        title: '“ต้องใช้ PDF/A สำหรับการยื่น”',
        body: 'ห้องสมุดมหาวิทยาลัยและคลังเอกสารของสถาบันจำนวนมากรับเฉพาะ PDF/A ซึ่งเป็นรูปแบบที่ออกแบบมาให้ยังอ่านได้ในอีกยี่สิบปี VellumPDF มีให้สองแบบ โหมดสอดคล้องตามมาตรฐาน ซึ่งความสอดคล้องพิสูจน์ด้วยตัวตรวจสอบ veraPDF แต่แปลงหน้าเป็นรูปภาพ ข้อความจึงเลือกไม่ได้อีก และโหมดคงต้นฉบับ ซึ่งรักษาข้อความไว้แต่ไม่รับประกันความสอดคล้อง ตัวเลือกขึ้นอยู่กับสิ่งที่ระบบยื่นของคุณตรวจจริง ๆ',
      },
      {
        title: '“ไฟล์เกินขีดจำกัดของการยื่น”',
        body: 'ภาพประกอบและเอกสารที่สแกน เช่น คำรับรองที่ลงนามและหนังสือรับรองที่ประทับตรา มีน้ำหนักมากกว่าข้อความอย่างมาก ในขณะที่ระบบยื่นส่วนใหญ่จำกัดขนาด บีบอัดก่อนส่งครั้งสุดท้าย ที่ระดับคุณภาพที่ทำให้กราฟยังอ่านได้ มักมีการขอฉบับพิมพ์และเข้าเล่มเพิ่มเติมด้วย ซึ่งเตรียมแยกต่างหากเมื่อไฟล์ดิจิทัลได้รับการยืนยันแล้ว',
      },
    ],
    change: {
      heading: 'ทำไมจึงฟรี และทำไมจึงฟรีต่อไป',
      body: 'ชุดเครื่องมือ PDF ออนไลน์ส่งไฟล์ของคุณไปยังเซิร์ฟเวอร์ของตน การคำนวณนี้มีต้นทุน พวกเขาจึงจำกัดการใช้ ได้แก่ ไม่กี่ไฟล์ต่อวัน ลายน้ำ บัญชีที่ต้องสร้าง และท้ายที่สุดคือค่าสมาชิก VellumPDF คำนวณบนอุปกรณ์ของคุณ ไม่มีเซิร์ฟเวอร์ที่ต้องจ่ายค่าใช้จ่าย จึงไม่มีอะไรต้องจำกัด ไม่มีโควตา ไม่มีบัญชี ไม่มีลายน้ำ และเนื่องจากวิทยานิพนธ์อาจมีข้อมูลการวิจัยที่ยังไม่เผยแพร่ จึงควรไม่ให้ออกจากคอมพิวเตอร์ของคุณก่อนการยื่นอย่างเป็นทางการ',
    },
    gestesEyebrow: 'หกงานที่มีประโยชน์',
    gestesTitle: 'สิ่งที่คุณจะได้ทำจริง',
    gestes: [
      {
        title: 'รวมเอกสารทั้งหมดเป็น PDF เดียว',
        body: 'ประกอบเนื้อหาหลัก ภาคผนวก คำรับรองความเป็นต้นฉบับ และหนังสือรับรองการฝึกงานที่สแกนไว้ ตามลำดับของโครงร่าง เป็นเอกสารเดียว',
      },
      {
        title: 'ใส่เลขหน้าทั้งชุดหลังรวมแล้ว',
        body: 'ใส่เลขหน้าต่อเนื่องให้ไฟล์สุดท้าย เพื่อให้การอ้างอิงในโครงร่างชี้ไปยังหน้าที่ถูกต้อง',
      },
      {
        title: 'สร้างสารบัญ',
        body: 'ตรวจจับหัวเรื่องของเอกสารที่ประกอบแล้วและเสนอสารบัญ ควรตรวจสอบก่อนบันทึก เพราะลำดับชั้นเป็นแบบอัตโนมัติ',
      },
      {
        title: 'สร้าง PDF/A เพื่อการเก็บถาวร',
        body: 'แปลงเป็นรูปแบบที่ห้องสมุดและคลังเอกสารต้องการ ในโหมดสอดคล้องตามมาตรฐาน (ตรวจสอบด้วย veraPDF) หรือโหมดคงต้นฉบับ ตามที่การยื่นกำหนด',
      },
      {
        title: 'ทำให้ไฟล์ที่ใหญ่เกินไปส่งได้',
        body: 'ลดน้ำหนักของภาพประกอบและภาพสแกน จนต่ำกว่าขีดจำกัดที่ระบบยื่นประกาศ',
      },
      {
        title: 'เตรียมฉบับพิมพ์',
        body: 'จัดทำสมุดเล่มเล็กสำหรับพิมพ์และเข้าเล่ม เมื่อต้องส่งสำเนากระดาษเพิ่มเติมจากการยื่นแบบดิจิทัล',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่เขียนบรรณานุกรมของคุณ ไม่ตรวจว่าเลย์เอาต์ตรงตามแนวทางของสถาบัน และไม่รับประกันความสอดคล้องกับ PDF/A ของโหมดคงต้นฉบับ มีเพียงโหมดสอดคล้องตามมาตรฐานที่พิสูจน์ด้วย veraPDF ไม่เก็บสิ่งใดไว้ หากปิดแท็บโดยไม่ได้ดาวน์โหลดผลลัพธ์ ก็ไม่เหลืออะไร รวมถึงข้อมูลการวิจัยที่ไม่ควรเผยแพร่ก่อนตีพิมพ์',
    },
    final: {
      badge: 'ช่วยบอกต่อ',
      title: 'การยื่นที่ถูกปฏิเสธเพราะรูปแบบไม่ถูกต้อง แก้ไม่ทันวันก่อนสอบป้องกัน',
      body: 'กำหนดเวลาการยื่นต่อรองไม่ได้เช่นเดียวกับกำหนดของใบสมัคร หาก VellumPDF ช่วยคุณให้พ้นจากการถูกส่งกลับเพราะรูปแบบไม่สอดคล้อง สิ่งที่มีประโยชน์ที่สุดคือบอกคนที่กำลังเขียนวิทยานิพนธ์เดียวกับคุณในเวลาเดียวกัน เว็บไซต์ฟรีสำหรับทุกคนและจะฟรีต่อไป ไม่ต้องสร้างบัญชี ไม่ต้องติดตั้งแอปพลิเคชัน และไม่มีเวอร์ชันเสียเงินที่ปลดล็อกเครื่องมือ',
      ctaPrimary: 'ดูเครื่องมือทั้งหมด',
      ctaSecondary: 'ทำไมจึงเป็นไปได้',
    },
    mesh: {
      pre: 'VellumPDF โดยละเอียด: ดู',
      privacyLabel: 'หน้าความเป็นส่วนตัว',
      mid: ' ของเรา หรือกรณีของ',
      otherLabel: 'นักศึกษา',
    },
  },
  ja: {
    eyebrow: '提出する卒業論文・学位論文のために',
    title: '論文の提出は明日の朝、1つのPDF/Aで。',
    intro:
      '本文、付録、署名入りの真正性の宣誓書、スキャンしたインターンシップの証明書。別々の時期に作られた4つの部品を、送る前に、1つのファイルにまとめなければなりません。教務課や図書館は、保存用のPDF/A、通しのページ番号、実際のページに対応する目次を求めることが多くあります。ワープロソフトだけでは解決できない3つの要件です。すべて、ここで、ブラウザー上で行えます。アカウントも、サーバーへの送信も不要です。',
    momentsEyebrow: '提出時の3つの要件',
    momentsTitle: '規則が求めることと、その進め方。',
    moments: [
      {
        title: '「目次の順序で、1つのファイルに」',
        body: '本文、付録、署名入りの真正性の宣誓書、スキャンしたインターンシップの証明書は、別々に生まれました。ワープロソフト、スキャナー、付録には別のソフトのこともあります。目次の順序でまとめ、組み上げたあとに、全体へ番号を付けてください。結合の前に付けたページ番号は、結合のあとでは、何の意味も持ちません。目次は、最後に、最終的なファイルをもとに作り、実在するページを指すようにします。',
      },
      {
        title: '「提出にはPDF/Aが必要です」',
        body: '多くの大学図書館や機関リポジトリは、PDF/Aしか受け付けません。20年後にも読めることを目指した形式です。VellumPDFには2つのモードがあります。準拠モードは、準拠をveraPDFが検証しますが、ページが画像に変換され、テキストは選択できなくなります。忠実モードは、テキストを保ちますが、準拠は保証されません。選択は、提出で実際に何が検証されるかによります。',
      },
      {
        title: '「ファイルが提出の上限を超えています」',
        body: '図や、スキャンした書類（署名入りの宣誓書、押印された証明書）は、テキストよりずっと重く、提出の多くはサイズに上限があります。最終的な送信の前に、図表が読める画質レベルで圧縮してください。印刷して製本した版を求められることも多くあります。それは、デジタルファイルが確定してから、別に用意します。',
      },
    ],
    change: {
      heading: 'なぜ無料なのか、そしてなぜ無料であり続けるのか',
      body: 'オンラインのPDFサービスは、ファイルを自社のサーバーに送ります。その計算には費用がかかるため、利用を制限します。1日に使えるファイル数が少ない、透かしが入る、アカウントを作る必要がある、最後に購読をすすめられる、といった形です。VellumPDFは、お使いのデバイス上で計算します。資金を要するサーバーがないので、制限するものもありません。割り当てもアカウントも透かしもありません。そして、論文には、まだ公表されていない研究データが含まれていることがあるので、正式な提出の前に、それがパソコンの外に出ないのが、いちばんです。',
    },
    gestesEyebrow: '役に立つ6つの操作',
    gestesTitle: '実際に行うこと。',
    gestes: [
      {
        title: 'すべての部品を1つのPDFにまとめる',
        body: '本文、付録、真正性の宣誓書、スキャンしたインターンシップの証明書を、目次の順序で、1つのドキュメントに組み立てます。',
      },
      {
        title: '組み上げたあとで、全体に番号を付ける',
        body: '最終的なファイルに通しのページ番号を付け、目次の参照が、正しいページを指すようにします。',
      },
      {
        title: '目次を作る',
        body: '組み上げたドキュメントの見出しを検出し、目次を提案します。階層は自動で決まるので、保存の前にご確認ください。',
      },
      {
        title: '保存用のPDF/Aを作る',
        body: '図書館やリポジトリが求める形式に、準拠モード（veraPDFで検証済み）または忠実モードで、提出の要件に応じて変換します。',
      },
      {
        title: '重すぎるファイルを小さくする',
        body: '図やスキャンのサイズを、提出が告知する上限を下回るまで小さくします。',
      },
      {
        title: '印刷用の版を用意する',
        body: 'デジタルの提出に加えて紙の写しが求められる場合に、印刷して製本するための小冊子を組みます。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、参考文献を書くことも、書式が所属機関の規定に沿っているかを確認することも、忠実モードのPDF/A準拠を保証することもしません。veraPDFで裏づけられるのは、準拠モードだけです。何も保管しません。結果をダウンロードせずにタブを閉じれば、何も残りません。公表の前に外へ出してはいけない研究データも、同じです。',
    },
    final: {
      badge: '共有のために',
      title: '形式の誤りで拒否された提出は、口頭試問の前日には直せません。',
      body: '提出の期限は、応募の期限と同じく、交渉できません。VellumPDFが、形式が合わないための拒否を避ける助けになったなら、同じ時期に同じ論文を書いている人に、そのことを伝えるのが、いちばん役に立ちます。サイトは、すべての人に無料で、これからもそうです。アカウントの作成も、アプリのインストールも、ツールを解除する有料版もありません。',
      ctaPrimary: 'すべてのツールを見る',
      ctaSecondary: 'どうして可能なのか',
    },
    mesh: {
      pre: 'VellumPDFについて詳しくは、',
      privacyLabel: 'プライバシーのページ',
      mid: 'または',
      otherLabel: '学生向けのページ',
    },
  },
  uk: {
    eyebrow: 'Для дипломної чи магістерської роботи, яку треба здати',
    title: 'Здача дипломної роботи завтра зранку, в одному PDF/A.',
    intro:
      'Основний текст, додатки, підписана декларація автентичності та відсканована довідка про стажування: чотири частини, написані в різний час, які треба зібрати в один файл перед надсиланням. Деканат чи бібліотека зазвичай вимагають PDF/A для архівування, наскрізну нумерацію та зміст, що відповідає справжнім сторінкам: три вимоги, які текстовий редактор не виконає самотужки. Усе відбувається тут, у браузері, без облікового запису й без надсилання на жоден сервер.',
    momentsEyebrow: 'Три вимоги до здачі',
    momentsTitle: 'Чого вимагає регламент і як діяти.',
    moments: [
      {
        title: '«Один файл, у порядку змісту»',
        body: 'Основний текст, додатки, підписана декларація автентичності та відсканована довідка про стажування виникли окремо: із текстового редактора, зі сканера, іноді з іншої програми для додатків. Зберіть їх у порядку змісту й пронумеруйте весь набір після складання: нумерація, зроблена до обʼєднання, після нього вже ні з чим не збігається. Зміст складають наприкінці, на остаточному файлі, щоб він указував на сторінки, які справді існують.',
      },
      {
        title: '«Для здачі потрібен PDF/A»',
        body: 'Багато університетських бібліотек та інституційних репозиторіїв приймають лише PDF/A, формат, створений, щоб залишатися читабельним і через двадцять років. VellumPDF пропонує дві версії: відповідний режим, відповідність якого підтверджує валідатор veraPDF, але який перетворює сторінки на зображення, тож текст перестає бути придатним для виділення, та вірний режим, який зберігає текст, але без гарантії відповідності. Вибір залежить від того, що насправді перевіряє Ваша здача.',
      },
      {
        title: '«Файл перевищує ліміт здачі»',
        body: 'Малюнки та відскановані документи (підписана декларація, завірена довідка) важать значно більше за текст, тоді як більшість систем здачі обмежує розмір. Стисніть перед остаточним надсиланням, до рівня якості, який зберігає графіки читабельними. Часто також просять друковану та оправлену версію: її готують окремо, після того як цифровий файл затверджено.',
      },
    ],
    change: {
      heading: 'Чому це безкоштовно і чому так залишиться',
      body: 'Онлайн-набори PDF-інструментів надсилають Ваші файли на свої сервери: ці обчислення коштують грошей, тож вони їх нормують: кілька файлів на день, водяний знак, обліковий запис, який треба створити, підписка наприкінці. VellumPDF обчислює на Вашому пристрої. Немає сервера, який треба фінансувати, отже, нічого нормувати: без квоти, без облікового запису, без водяного знака. А оскільки дипломна робота може містити ще неопубліковані дослідницькі дані, краще, щоб вона ніколи не залишала Вашого компʼютера до офіційної здачі.',
    },
    gestesEyebrow: 'Шість корисних дій',
    gestesTitle: 'Що Ви справді робитимете.',
    gestes: [
      {
        title: 'Зібрати всі частини в один PDF',
        body: 'Скласти основний текст, додатки, декларацію автентичності та відскановану довідку про стажування в порядку змісту в один документ.',
      },
      {
        title: 'Пронумерувати весь набір після складання',
        body: 'Надати остаточному файлу наскрізну нумерацію, щоб посилання зі змісту вказувало на правильну сторінку.',
      },
      {
        title: 'Скласти зміст',
        body: 'Виявити заголовки складеного документа та запропонувати зміст, який слід перевірити перед збереженням, оскільки ієрархія автоматична.',
      },
      {
        title: 'Створити PDF/A для архівування',
        body: 'Конвертувати у формат, якого вимагають бібліотеки та репозиторії, у відповідному режимі (підтверджений veraPDF) або вірному, залежно від того, чого вимагає здача.',
      },
      {
        title: 'Зменшити надто важкий файл',
        body: 'Зменшити розмір малюнків і сканів, доки він не стане нижчим за ліміт, оголошений системою здачі.',
      },
      {
        title: 'Підготувати друковану версію',
        body: 'Скласти буклет для друку та оправлення, коли, окрім цифрової здачі, вимагають паперовий примірник.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF не складає Вашу бібліографію, не перевіряє, чи форматування відповідає нормам Вашої установи, і не гарантує відповідності PDF/A у вірному режимі: лише відповідний режим підтверджує veraPDF. Він нічого не зберігає: закрийте вкладку, не завантаживши результат, і нічого не залишиться, навіть дослідницьких даних, які не повинні циркулювати до публікації.',
    },
    final: {
      badge: 'Щоб поділитися',
      title: 'Здачу, відхилену через неправильний формат, не виправити напередодні захисту.',
      body: 'Терміни здачі обговорюються не більше, ніж терміни подання заявки. Якщо VellumPDF уберіг від відмови через невідповідний формат, найкорисніше — розповісти про це тим, хто пише таку саму роботу в той самий момент. Сайт безкоштовний для всіх і залишиться таким: без облікового запису, який треба створювати, без застосунку, який треба встановлювати, без платної версії, що відкриває якийсь інструмент.',
      ctaPrimary: 'Переглянути всі інструменти',
      ctaSecondary: 'Чому це можливо',
    },
    mesh: {
      pre: 'VellumPDF докладно: перегляньте нашу',
      privacyLabel: 'сторінку конфіденційності',
      mid: ', або випадок',
      otherLabel: 'студентів',
    },
  },
  ko: {
    eyebrow: '제출해야 하는 학위 논문을 위해',
    title: '논문 제출은 내일 아침, PDF/A 하나로.',
    intro:
      '본문, 부록, 서명한 진위 선언서, 스캔한 인턴십 증명서: 서로 다른 시점에 쓰인 네 가지 서류를 제출하기 전에 파일 하나로 모아야 합니다. 학과 사무실이나 도서관은 보관용 PDF/A, 연속된 페이지 번호, 실제 페이지와 일치하는 목차를 요구하는 경우가 많습니다. 문서 편집기 하나로는 해결되지 않는 세 가지 요구입니다. 모든 작업은 계정도, 서버 전송도 없이 여기 브라우저에서 이루어집니다.',
    momentsEyebrow: '제출 요건 세 가지',
    momentsTitle: '규정이 요구하는 것과 진행 방법.',
    moments: [
      {
        title: '「파일 하나, 목차 순서대로」',
        body: '본문, 부록, 서명한 진위 선언서, 스캔한 인턴십 증명서는 각각 따로 만들어졌습니다. 문서 편집기, 스캐너, 때로는 부록을 만든 다른 프로그램에서 나옵니다. 목차 순서대로 모은 뒤 조립이 끝난 전체에 페이지 번호를 매기세요. 병합하기 전에 붙인 페이지 번호는 병합 후에는 아무 의미가 없습니다. 목차는 맨 마지막에, 최종 파일을 바탕으로 만들어야 실제로 있는 페이지를 가리킵니다.',
      },
      {
        title: '「제출에는 PDF/A가 필요합니다」',
        body: '많은 대학 도서관과 기관 저장소는 PDF/A만 받습니다. 20년 뒤에도 읽을 수 있도록 설계된 형식입니다. VellumPDF는 두 가지 방식을 제공합니다. 준수 모드는 veraPDF 검증기가 준수를 확인하지만 페이지를 이미지로 바꾸므로 텍스트를 더 이상 선택할 수 없습니다. 충실 모드는 텍스트를 보존하지만 준수를 보장하지 않습니다. 선택은 제출 절차가 실제로 무엇을 검증하는지에 달려 있습니다.',
      },
      {
        title: '「파일이 제출 용량 제한을 넘습니다」',
        body: '그림과 스캔한 문서(서명한 선언서, 직인이 찍힌 증명서)는 텍스트보다 훨씬 무거운데, 대부분의 제출 시스템은 크기를 제한합니다. 최종 제출 전에 그래프가 읽을 수 있는 화질 수준으로 압축하세요. 인쇄하여 제본한 버전을 함께 요구하는 경우도 많습니다. 그것은 디지털 파일이 승인된 뒤에 따로 준비합니다.',
      },
    ],
    change: {
      heading: '왜 무료인지, 그리고 왜 계속 무료인지',
      body: '온라인 PDF 도구는 파일을 자신들의 서버로 보냅니다. 그 계산에는 비용이 들기 때문에 하루에 처리할 수 있는 파일 수 제한, 워터마크, 만들어야 하는 계정, 마지막의 구독 같은 방식으로 이를 제한합니다. VellumPDF는 사용자의 기기에서 계산합니다. 비용을 대야 할 서버가 없으니 제한할 것도 없습니다: 할당량도, 계정도, 워터마크도 없습니다. 그리고 논문에는 아직 발표되지 않은 연구 데이터가 들어 있을 수 있으므로, 공식 제출 전에는 컴퓨터 밖으로 나가지 않는 편이 낫습니다.',
    },
    gestesEyebrow: '유용한 여섯 가지 작업',
    gestesTitle: '실제로 하게 될 일.',
    gestes: [
      {
        title: '모든 서류를 PDF 하나로 모으기',
        body: '본문, 부록, 진위 선언서, 스캔한 인턴십 증명서를 목차 순서대로 문서 하나로 병합하세요.',
      },
      {
        title: '조립한 뒤 전체에 번호 매기기',
        body: '최종 파일에 연속된 페이지 번호를 붙여 목차의 참조가 올바른 페이지를 가리키게 하세요.',
      },
      {
        title: '목차 구성하기',
        body: '조립한 문서의 제목을 감지하여 목차를 제안합니다. 계층 구조는 자동이므로 저장하기 전에 확인하세요.',
      },
      {
        title: '보관용 PDF/A 만들기',
        body: '제출 절차가 요구하는 바에 따라 준수 모드(veraPDF로 검증) 또는 충실 모드로, 도서관과 저장소가 요구하는 형식으로 변환하세요.',
      },
      {
        title: '너무 무거운 파일 줄이기',
        body: '제출 시스템이 안내한 제한 이하가 될 때까지 그림과 스캔본의 용량을 줄이세요.',
      },
      {
        title: '인쇄용 버전 준비하기',
        body: '디지털 제출 외에 종이 사본도 요구될 때, 인쇄하여 제본할 소책자를 구성하세요.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 참고문헌을 대신 작성해 주지 않고, 서식이 소속 기관의 규정에 맞는지 확인하지 않으며, 충실 모드의 PDF/A 준수를 보장하지 않습니다. veraPDF로 검증되는 것은 준수 모드뿐입니다. 아무것도 저장하지 않습니다. 결과를 내려받지 않고 탭을 닫으면 아무것도 남지 않으며, 발표 전에 유통되어서는 안 되는 연구 데이터도 마찬가지입니다.',
    },
    final: {
      badge: '공유하기',
      title: '형식 오류로 반려된 제출은 심사 전날에는 바로잡을 수 없습니다.',
      body: '제출 기한은 지원 마감과 마찬가지로 협상할 수 없습니다. VellumPDF 덕분에 규정에 맞지 않는 형식으로 반려되는 일을 피했다면, 같은 시기에 같은 논문을 쓰고 있는 사람들에게 알려 주시는 것이 가장 큰 도움입니다. 이 사이트는 모두에게 무료이며 앞으로도 그렇습니다. 만들어야 하는 계정도, 설치할 앱도, 도구를 잠금 해제하는 유료 버전도 없습니다.',
      ctaPrimary: '모든 도구 보기',
      ctaSecondary: '왜 가능한가',
    },
    mesh: {
      pre: 'VellumPDF 자세히 보기:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는 사례:',
      otherLabel: '학생',
    },
  },
  ru: {
    eyebrow: 'Для сдачи дипломной работы или диссертации',
    title: 'Дипломную работу нужно сдать завтра утром — одним файлом PDF/A.',
    intro:
      'Основной текст, приложения, подписанное заявление о самостоятельности работы и отсканированная справка о стажировке: четыре документа, созданные в разное время, которые нужно объединить в один файл перед отправкой. Секретариат или библиотека часто требуют PDF/A для архивирования, сквозную нумерацию страниц и оглавление, которое соответствует реальным страницам, — три требования, с которыми текстовый редактор сам не справляется. Всё происходит здесь, в браузере, без аккаунта и без отправки на сервер.',
    momentsEyebrow: 'Три требования при сдаче',
    momentsTitle: 'Чего требует регламент и как за это взяться.',
    moments: [
      {
        title: '«Один файл, в порядке плана»',
        body: 'Основной текст, приложения, подписанное заявление о самостоятельности работы и отсканированная справка о стажировке появились по отдельности — текстовый редактор, сканер, иногда другая программа для приложений. Объедините их в порядке плана, а затем пронумеруйте всё вместе после сборки: нумерация, сделанная до слияния, после него уже ничему не соответствует. Оглавление создаётся в последнюю очередь, на итоговом файле, чтобы оно указывало на реально существующие страницы.',
      },
      {
        title: '«Для сдачи требуется PDF/A»',
        body: 'Многие университетские библиотеки и институциональные архивы принимают только PDF/A — формат, рассчитанный на то, чтобы оставаться читаемым и через двадцать лет. VellumPDF предлагает две версии: соответствующий режим, соответствие которого подтверждено валидатором veraPDF, но который превращает страницы в изображения — текст при этом перестаёт выделяться, — и точный режим, который сохраняет текст, но без гарантии соответствия. Выбор зависит от того, что на самом деле проверяет ваша сдача.',
      },
      {
        title: '«Файл превышает лимит для сдачи»',
        body: 'Рисунки и отсканированные документы — подписанное заявление, справка с печатью — весят гораздо больше текста, а большинство систем сдачи ограничивают размер. Сожмите перед окончательной отправкой до уровня качества, при котором графики остаются читаемыми. Часто дополнительно требуют печатную переплетённую версию: её готовят отдельно, после утверждения цифрового файла.',
      },
    ],
    change: {
      heading: 'Почему это бесплатно и почему так останется',
      body: 'Онлайн-сервисы для PDF отправляют ваши файлы на свои серверы: эти вычисления стоят им денег, поэтому они их нормируют — несколько файлов в день, водяной знак, аккаунт, который нужно создать, и в конце подписка. VellumPDF считает на вашем устройстве. Нет сервера, который нужно оплачивать, а значит, нечего нормировать: ни квоты, ни аккаунта, ни водяного знака. А поскольку дипломная работа может содержать неопубликованные данные исследования, лучше, чтобы она не покидала ваш компьютер до официальной сдачи.',
    },
    gestesEyebrow: 'Шесть полезных действий',
    gestesTitle: 'Что вы будете делать на самом деле.',
    gestes: [
      {
        title: 'Собрать все документы в один PDF',
        body: 'Объединить основной текст, приложения, заявление о самостоятельности работы и отсканированную справку о стажировке в порядке плана в один документ.',
      },
      {
        title: 'Пронумеровать всё после сборки',
        body: 'Задать итоговому файлу сквозную нумерацию, чтобы ссылка из плана указывала на нужную страницу.',
      },
      {
        title: 'Составить оглавление',
        body: 'Найти заголовки собранного документа и предложить оглавление, которое нужно проверить перед сохранением, поскольку иерархия определяется автоматически.',
      },
      {
        title: 'Создать PDF/A для архивирования',
        body: 'Преобразовать в формат, которого требуют библиотеки и архивы, в соответствующем стандарту режиме (проверен veraPDF) или в точном — в зависимости от требований сдачи.',
      },
      {
        title: 'Пропустить слишком тяжёлый файл',
        body: 'Уменьшить вес рисунков и сканов, пока не уложитесь в лимит, объявленный при сдаче.',
      },
      {
        title: 'Подготовить печатную версию',
        body: 'Составить буклет для печати и переплёта, когда помимо цифровой сдачи требуется бумажная копия.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF не составляет вашу библиографию, не проверяет, что вёрстка соответствует требованиям школы, и не гарантирует соответствие PDF/A в точном режиме — veraPDF подтверждает только режим соответствия стандарту. Он ничего не хранит: закройте вкладку, не скачав результат, — и ничего не останется, в том числе для данных исследования, которые не должны ходить по рукам до публикации.',
    },
    final: {
      badge: 'Передайте дальше',
      title: 'Сдачу, отклонённую из-за неподходящего формата, не исправить накануне защиты.',
      body: 'Сроки сдачи обсуждаются не больше, чем сроки подачи заявки. Если VellumPDF избавил вас от возврата из-за несоответствующего формата, самое полезное — рассказать о нём тем, кто пишет такую же работу в то же время. Сайт бесплатен для всех и останется таким: не нужно создавать аккаунт, устанавливать приложение, и нет платной версии, которая открывает какой-то инструмент.',
      ctaPrimary: 'Посмотреть все инструменты',
      ctaSecondary: 'Почему это возможно',
    },
    mesh: {
      pre: 'VellumPDF подробнее: посмотрите нашу',
      privacyLabel: 'страницу о конфиденциальности',
      mid: ', или случай',
      otherLabel: 'студентов',
    },
  },
  zh: {
    eyebrow: '面向要提交的毕业论文或博士论文',
    title: '论文明天早上提交，要一个单独的 PDF/A。',
    intro:
      '正文、附录、已签名的原创声明和扫描的实习证明：这四份材料写于不同的时间，要在发送之前合并为一个文件。教务处或图书馆往往要求用于归档的 PDF/A、连续的页码，以及与实际页码相符的目录——这三项要求，是文字处理软件自己无法完成的。这里的一切都在浏览器中进行，无需账号，也不向服务器发送任何内容。',
    momentsEyebrow: '提交的三项要求',
    momentsTitle: '规定要求什么，又该怎么做。',
    moments: [
      {
        title: '“一个文件，按大纲的顺序”',
        body: '正文、附录、已签名的原创声明和扫描的实习证明，各自诞生——一个文字处理软件，一台扫描仪，有时附录还用了另一个软件。请按大纲的顺序把它们合并起来，然后在合并完成后再给整体编页码：在合并之前编好的页码，合并之后就毫无意义了。目录要最后生成，基于最终的文件，才能指向真实存在的页面。',
      },
      {
        title: '“提交时要求 PDF/A”',
        body: '许多大学图书馆和机构档案库只接受 PDF/A，这是一种为二十年后仍能阅读而设计的格式。VellumPDF 提供两个版本：合规模式，其合规性经 veraPDF 验证器证明，但会把页面变成图像——这时文字就不能再被选中；以及保真模式，它保留文字，但不保证合规。选哪一个，取决于您的提交系统真正检查什么。',
      },
      {
        title: '“文件超出了提交系统的限制”',
        body: '图表和扫描件——已签名的声明、盖了章的证明——比文字重得多，而大多数提交系统都对大小设有上限。请在最终提交之前压缩，选择能让图表保持清晰的质量级别。通常还会额外要求一份印刷装订的版本：等数字版本通过之后，再另行准备。',
      },
    ],
    change: {
      heading: '为什么它免费，又为什么会一直免费',
      body: '在线 PDF 套件会把您的文件发送到它们的服务器：这些计算要花它们的钱，所以它们要限量供应——每天几个文件、一个水印、一个需要创建的账号、最后还有一个订阅。VellumPDF 在您的设备上计算。没有服务器需要出钱，也就没有什么需要限量：没有配额，没有账号，没有水印。而且论文里可能包含尚未发表的研究数据，在正式提交之前，最好永远不要离开您的电脑。',
    },
    gestesEyebrow: '六项实用操作',
    gestesTitle: '您真正会做的事。',
    gestes: [
      {
        title: '把所有材料合并为一个 PDF',
        body: '按大纲的顺序，把正文、附录、原创声明和扫描的实习证明组装成一个文档。',
      },
      {
        title: '在合并完成后再为整体编页码',
        body: '为最终的文件添加连续的页码，使大纲中的引用能指向正确的页面。',
      },
      {
        title: '生成目录',
        body: '检测合并后文档中的标题并给出目录建议；由于层级是自动生成的，保存之前请先核对。',
      },
      {
        title: '生成用于归档的 PDF/A',
        body: '转换为图书馆和档案库所要求的格式，按提交系统的要求，选择合规模式（经 veraPDF 验证）或保真模式。',
      },
      {
        title: '让过大的文件通过',
        body: '缩小图表和扫描件的体积，直到低于提交系统所公布的限制。',
      },
      {
        title: '准备印刷版本',
        body: '当除了数字提交之外，还要求纸质副本时，制作可供打印和装订的小册子。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 不会撰写您的参考文献，不会核对版式是否符合学校的规定，也不保证保真模式下的 PDF/A 合规——只有合规模式经过 veraPDF 的证明。它不保存任何东西：如果您没有下载结果就关闭了标签页，就什么也不会留下，对于在发表之前不应流转的研究数据，也同样如此。',
    },
    final: {
      badge: '请传出去',
      title: '因格式不对而被拒收的提交，不可能在答辩前一天再改。',
      body: '提交的截止日期和申请的截止日期一样，没法商量。如果 VellumPDF 帮您避免了因格式不合规而被退回，最有用的做法就是告诉那些与您同时写同样论文的人。本站对所有人免费，并将一直免费：无需创建账号，无需安装应用，也没有解锁某个工具的付费版本。',
      ctaPrimary: '查看所有工具',
      ctaSecondary: '为什么能做到',
    },
    mesh: {
      pre: '详细了解 VellumPDF：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者了解',
      otherLabel: '大学生',
    },
  },
  pl: {
    eyebrow: 'Do oddania pracy dyplomowej',
    title: 'Oddanie pracy dyplomowej jest jutro rano, w jednym pliku PDF/A.',
    intro:
      'Treść pracy, załączniki, podpisane oświadczenie o autentyczności i zeskanowane zaświadczenie o stażu: cztery elementy powstałe w różnym czasie, które trzeba połączyć w jeden plik przed wysłaniem. Dziekanat lub biblioteka zwykle wymagają pliku PDF/A do archiwizacji, ciągłej numeracji stron i spisu treści odpowiadającego rzeczywistym stronom — trzy wymagania, których nie rozwiąże sam edytor tekstu. Wszystko dzieje się tutaj, w przeglądarce, bez konta i bez wysyłania czegokolwiek na serwer.',
    momentsEyebrow: 'Trzy wymagania przy oddaniu pracy',
    momentsTitle: 'Co wymaga regulamin i jak postąpić.',
    moments: [
      {
        title: '„Jeden plik, w kolejności spisu treści”',
        body: 'Treść pracy, załączniki, podpisane oświadczenie o autentyczności i zeskanowane zaświadczenie o stażu powstały osobno — z edytora tekstu, ze skanera, czasem z innego programu do załączników. Połącz je w kolejności spisu treści i ponumeruj całość dopiero po zmontowaniu: numeracja zrobiona przed połączeniem niczemu już nie odpowiada potem. Spis treści buduje się na końcu, na ostatecznym pliku, aby wskazywał strony, które naprawdę istnieją.',
      },
      {
        title: '„Wymagany jest PDF/A przy oddaniu”',
        body: 'Wiele bibliotek uniwersyteckich i repozytoriów instytucjonalnych akceptuje tylko PDF/A, format pomyślany tak, by pozostać czytelnym za dwadzieścia lat. VellumPDF oferuje dwie wersje: tryb zgodny, którego zgodność potwierdza walidator veraPDF, ale który zamienia strony w obrazy — tekst przestaje być wtedy zaznaczalny — oraz tryb wierny, który zachowuje tekst, ale bez gwarancji zgodności. Wybór zależy od tego, co naprawdę sprawdza Twoje oddanie pracy.',
      },
      {
        title: '„Plik przekracza limit oddania pracy”',
        body: 'Ryciny i zeskanowane dokumenty — podpisane oświadczenie, ostemplowane zaświadczenie — ważą znacznie więcej niż tekst, podczas gdy większość systemów oddawania prac ogranicza rozmiar. Skompresuj przed ostateczną wysyłką, na poziomie jakości zachowującym czytelność wykresów. Często wymagana jest też wersja drukowana i oprawiona: przygotowuje się ją osobno, po zatwierdzeniu pliku cyfrowego.',
      },
    ],
    change: {
      heading: 'Dlaczego to jest darmowe i dlaczego takie pozostanie',
      body: 'Pakiety PDF online wysyłają Twoje pliki na swoje serwery: te obliczenia kosztują pieniądze, więc je racjonują — kilka plików dziennie, znak wodny, konto do założenia, subskrypcja na koniec. VellumPDF liczy na Twoim urządzeniu. Nie ma serwera do finansowania, więc nie ma czego racjonować: bez limitu, bez konta, bez znaku wodnego. A ponieważ praca dyplomowa może zawierać jeszcze niepublikowane dane badawcze, lepiej, żeby nigdy nie opuściła Twojego komputera przed oficjalnym oddaniem.',
    },
    gestesEyebrow: 'Sześć przydatnych czynności',
    gestesTitle: 'Co naprawdę zrobisz.',
    gestes: [
      {
        title: 'Zebrać wszystkie elementy w jednym pliku PDF',
        body: 'Ułożyć treść pracy, załączniki, oświadczenie o autentyczności i zeskanowane zaświadczenie o stażu w kolejności spisu treści, w jednym dokumencie.',
      },
      {
        title: 'Ponumerować całość po zmontowaniu',
        body: 'Nadać ciągłą numerację ostatecznemu plikowi, aby odniesienie ze spisu treści wskazywało właściwą stronę.',
      },
      {
        title: 'Zbudować spis treści',
        body: 'Wykryć nagłówki zmontowanego dokumentu i zaproponować spis treści, który należy sprawdzić przed zapisaniem, ponieważ hierarchia jest automatyczna.',
      },
      {
        title: 'Utworzyć plik PDF/A do archiwizacji',
        body: 'Przekonwertować na format wymagany przez biblioteki i repozytoria, w trybie zgodnym (zweryfikowanym przez veraPDF) lub wiernym, zależnie od tego, czego wymaga oddanie pracy.',
      },
      {
        title: 'Zmniejszyć zbyt ciężki plik',
        body: 'Zmniejszyć wagę rycin i skanów, aż zmieści się poniżej limitu ogłoszonego przy oddaniu pracy.',
      },
      {
        title: 'Przygotować wersję drukowaną',
        body: 'Złożyć broszurę do wydruku i oprawienia, gdy oprócz oddania cyfrowego wymagana jest kopia papierowa.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF nie pisze za Ciebie bibliografii, nie sprawdza, czy formatowanie jest zgodne z normami Twojej uczelni, i nie gwarantuje zgodności PDF/A trybu wiernego — tylko tryb zgodny jest potwierdzony przez veraPDF. Niczego nie zapisuje: zamknij kartę bez pobrania wyniku i nic nie zostaje, w tym danych badawczych, które nie powinny krążyć przed publikacją.',
    },
    final: {
      badge: 'Do udostępnienia',
      title: 'Odrzuconego z powodu złego formatu oddania nie da się naprawić w przeddzień obrony.',
      body: 'Terminów oddania prac nie negocjuje się bardziej niż terminów podań. Jeśli VellumPDF pomógł uniknąć odrzucenia z powodu niezgodnego formatu, najbardziej przydatne jest opowiedzieć o tym komuś, kto pisze tę samą pracę dyplomową, w tym samym momencie. Strona jest darmowa dla wszystkich i taka pozostanie: żadnego konta do założenia, żadnej aplikacji do zainstalowania, żadnej płatnej wersji odblokowującej narzędzie.',
      ctaPrimary: 'Zobacz wszystkie narzędzia',
      ctaSecondary: 'Dlaczego to możliwe',
    },
    mesh: {
      pre: 'VellumPDF w szczegółach: zobacz naszą',
      privacyLabel: 'stronę o prywatności',
      mid: ', albo przypadek',
      otherLabel: 'studentów',
    },
  },
  tr: {
    eyebrow: 'Teslim edilecek bir tez için',
    title: 'Tez teslimi yarın sabah, tek bir PDF/A içinde.',
    intro:
      'Metnin gövdesi, ekler, imzalı özgünlük beyanı ve taranmış staj sertifikası: farklı zamanlarda yazılmış dört parça, göndermeden önce tek bir dosyada birleştirilmesi gereken. Sekreterlik veya kütüphane genellikle arşivleme için bir PDF/A, sürekli bir sayfa numaralandırması ve gerçek sayfalara karşılık gelen bir içindekiler dizini ister — bir metin işlemcinin tek başına çözemeyeceği üç gereklilik. Her şey burada, tarayıcıda, hesap olmadan ve hiçbir sunucuya gönderim yapmadan gerçekleşir.',
    momentsEyebrow: 'Teslimin üç gerekliliği',
    momentsTitle: 'Yönetmeliğin istediği, ve nasıl ilerlenmeli.',
    moments: [
      {
        title: '«Tek bir dosya, içindekiler dizini sırasıyla»',
        body: 'Gövde, ekler, imzalı özgünlük beyanı ve taranmış staj sertifikası ayrı ayrı doğdu — bir metin işlemciden, bir tarayıcıdan, bazen ekler için başka bir programdan. Bunları içindekiler dizini sırasına göre birleştirin ve bütünü birleştirdikten sonra numaralandırın: birleştirmeden önce yapılan bir numaralandırma sonrasında hiçbir şeye karşılık gelmez. İçindekiler dizini, gerçekten var olan sayfaları göstermek için, nihai dosya üzerinde sonda oluşturulur.',
      },
      {
        title: '«Teslim için PDF/A isteniyor»',
        body: 'Birçok üniversite kütüphanesi ve kurumsal depo yalnızca PDF/A’yı, yirmi yıl sonra bile okunabilir kalmak üzere tasarlanmış bir biçimi kabul eder. VellumPDF iki sürüm sunar: veraPDF doğrulayıcısının uygunluğunu kanıtladığı ancak sayfaları görüntüye dönüştüren — metin böylece artık seçilemez olur — uyumlu bir mod, ve metni koruyan ama uygunluk garantisi olmayan sadık bir mod. Seçim, teslimin gerçekte neyi kontrol ettiğine bağlıdır.',
      },
      {
        title: '«Dosya teslim sınırını aşıyor»',
        body: 'Şekiller ve taranmış belgeler — imzalı beyan, damgalı sertifika — metinden çok daha ağırdır, çoğu teslim ise boyutu sınırlar. Grafiklerin okunaklı kalmasını sağlayan kalite düzeyinde, son gönderimden önce sıkıştırın. Genellikle basılı ve ciltli bir sürüm de istenir: bu, dijital dosya onaylandıktan sonra ayrıca hazırlanır.',
      },
    ],
    change: {
      heading: 'Neden ücretsiz, ve neden öyle kalıyor',
      body: 'Çevrimiçi PDF paketleri dosyalarınızı kendi sunucularına gönderir: bu hesaplama para mal olur, bu yüzden onu kısıtlarlar — günde birkaç dosya, bir filigran, oluşturulacak bir hesap, sonunda bir abonelik. VellumPDF cihazınızda hesaplama yapar. Finanse edilecek bir sunucu yoktur, dolayısıyla kısıtlanacak hiçbir şey yoktur: kota yok, hesap yok, filigran yok. Ve bir tez henüz yayımlanmamış araştırma verileri içerebileceğinden, resmi teslimden önce bilgisayarınızdan hiç çıkmaması en iyisidir.',
    },
    gestesEyebrow: 'Altı yararlı işlem',
    gestesTitle: 'Gerçekte ne yapacaksınız.',
    gestes: [
      {
        title: 'Tüm parçaları tek bir PDF’te birleştirin',
        body: 'Gövdeyi, ekleri, özgünlük beyanını ve taranmış staj sertifikasını içindekiler dizini sırasına göre, tek bir belgede birleştirin.',
      },
      {
        title: 'Bütünü birleştirdikten sonra numaralandırın',
        body: 'İçindekiler dizinindeki bir referansın doğru sayfayı göstermesi için nihai dosyaya sürekli bir sayfa numaralandırması verin.',
      },
      {
        title: 'İçindekiler dizinini oluşturun',
        body: 'Birleştirilmiş belgenin başlıklarını tespit edin ve bir içindekiler dizini önerin; hiyerarşi otomatik olduğundan kaydetmeden önce kontrol edilmelidir.',
      },
      {
        title: 'Arşivleme için bir PDF/A oluşturun',
        body: 'Teslimin istediğine göre, kütüphanelerin ve depoların istediği biçime, uyumlu modda (veraPDF tarafından doğrulanmış) veya sadık modda dönüştürün.',
      },
      {
        title: 'Çok ağır bir dosyayı küçültün',
        body: 'Şekillerin ve taramaların ağırlığını, teslimin duyurduğu sınırın altına inene kadar azaltın.',
      },
      {
        title: 'Basılı sürümü hazırlayın',
        body: 'Dijital teslimin yanında kağıt bir kopya istendiğinde, yazdırılıp ciltlenecek bir kitapçık oluşturun.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF kaynakçanızı yazmaz, biçimlendirmenin kurumunuzun kurallarına uyup uymadığını kontrol etmez ve sadık modun PDF/A uygunluğunu garanti etmez — yalnızca uyumlu mod veraPDF tarafından kanıtlanır. Hiçbir şeyi saklamaz: sonucu indirmeden sekmeyi kapatın, geriye hiçbir şey kalmaz, yayından önce dolaşmaması gereken araştırma verileri de dahil.',
    },
    final: {
      badge: 'Paylaşılacak',
      title: 'Yanlış biçim yüzünden reddedilen bir teslim, savunmanın arifesinde düzeltilmez.',
      body: 'Teslim süreleri, bir başvurununkinden daha fazla pazarlığa açık değildir. VellumPDF uygun olmayan bir biçim yüzünden bir reddi engellediyse, en yararlısı bunu aynı anda aynı tezi yazanlarla paylaşmaktır. Site herkes için ücretsizdir ve öyle kalacaktır: oluşturulacak hesap yok, kurulacak uygulama yok, bir aracın kilidini açan ücretli bir sürüm yok.',
      ctaPrimary: 'Tüm araçlara bak',
      ctaSecondary: 'Bu neden mümkün',
    },
    mesh: {
      pre: 'Daha fazla bilgi için',
      privacyLabel: 'gizlilik sayfamıza',
      mid: ' veya',
      otherLabel: 'öğrenciler sayfasına bakın',
    },
  },
  id: {
    eyebrow: 'Untuk skripsi atau tesis yang harus dikumpulkan',
    title: 'Pengumpulan skripsi besok pagi, dalam satu PDF/A saja.',
    intro:
      'Isi utama, lampiran, pernyataan keaslian yang ditandatangani, dan sertifikat magang hasil pindai: empat bagian yang ditulis pada waktu berbeda, yang perlu disatukan menjadi satu berkas sebelum dikirim. Sekretariat atau perpustakaan biasanya mensyaratkan PDF/A untuk pengarsipan, penomoran halaman yang berkelanjutan, dan daftar isi yang sesuai dengan halaman sebenarnya — tiga persyaratan yang tidak dapat diselesaikan sendiri oleh pengolah kata. Semuanya terjadi di sini, di peramban, tanpa akun dan tanpa pengiriman ke server mana pun.',
    momentsEyebrow: 'Tiga persyaratan pengumpulan',
    momentsTitle: 'Apa yang diminta peraturan, dan bagaimana caranya.',
    moments: [
      {
        title: '«Satu berkas saja, sesuai urutan daftar isi»',
        body: 'Isi utama, lampiran, pernyataan keaslian yang ditandatangani, dan sertifikat magang hasil pindai lahir terpisah — dari pengolah kata, dari pemindai, terkadang dari aplikasi lain untuk lampirannya. Gabungkan sesuai urutan daftar isi dan beri nomor keseluruhannya setelah disusun: penomoran yang dibuat sebelum penggabungan tidak lagi sesuai dengan apa pun setelahnya. Daftar isi dibangun di akhir, berdasarkan berkas final, agar menunjuk ke halaman yang benar-benar ada.',
      },
      {
        title: '«PDF/A disyaratkan untuk pengumpulan»',
        body: 'Banyak perpustakaan universitas dan repositori institusional hanya menerima PDF/A, format yang dirancang agar tetap dapat dibaca dua puluh tahun lagi. VellumPDF menawarkan dua versi: mode sesuai, yang kesesuaiannya dibuktikan oleh validator veraPDF, tetapi mengubah halaman menjadi gambar — teks pun tidak lagi dapat dipilih —, dan mode setia, yang mempertahankan teks, tetapi tanpa jaminan kesesuaian. Pilihannya bergantung pada apa yang sebenarnya diperiksa oleh sistem pengumpulan Anda.',
      },
      {
        title: '«Berkas melebihi batas pengumpulan»',
        body: 'Gambar dan dokumen hasil pindai — pernyataan yang ditandatangani, sertifikat berstempel — jauh lebih berat daripada teks, sementara sebagian besar sistem pengumpulan membatasi ukurannya. Kompresi sebelum pengiriman akhir, pada tingkat kualitas yang tetap menjaga grafik tetap terbaca. Seringkali juga diminta versi cetak yang dijilid: itu disiapkan secara terpisah, setelah berkas digital divalidasi.',
      },
    ],
    change: {
      heading: 'Mengapa gratis, dan mengapa tetap gratis',
      body: 'Paket PDF daring mengirim berkas Anda ke server mereka: perhitungan itu memerlukan biaya, sehingga mereka membatasinya — sedikit berkas per hari, tanda air, akun yang harus dibuat, langganan di akhir. VellumPDF menghitung di perangkat Anda. Tidak ada server yang perlu dibiayai, sehingga tidak ada yang perlu dibatasi: tanpa kuota, tanpa akun, tanpa tanda air. Dan karena skripsi bisa saja mengandung data penelitian yang belum dipublikasikan, lebih baik data itu tidak pernah meninggalkan komputer Anda sebelum pengumpulan resmi.',
    },
    gestesEyebrow: 'Enam tindakan yang berguna',
    gestesTitle: 'Apa yang akan benar-benar Anda lakukan.',
    gestes: [
      {
        title: 'Menggabungkan semua bagian menjadi satu PDF',
        body: 'Menyusun isi utama, lampiran, pernyataan keaslian, dan sertifikat magang hasil pindai sesuai urutan daftar isi, dalam satu dokumen.',
      },
      {
        title: 'Menomori keseluruhan setelah disusun',
        body: 'Memberi penomoran berkelanjutan pada berkas final, agar rujukan pada daftar isi menunjuk ke halaman yang tepat.',
      },
      {
        title: 'Menyusun daftar isi',
        body: 'Mendeteksi judul dari dokumen yang telah disusun dan mengusulkan daftar isi, yang perlu diperiksa ulang sebelum disimpan, karena hierarkinya otomatis.',
      },
      {
        title: 'Menghasilkan PDF/A untuk pengarsipan',
        body: 'Mengonversi ke format yang disyaratkan perpustakaan dan repositori, dalam mode sesuai (divalidasi veraPDF) atau setia, sesuai permintaan sistem pengumpulan.',
      },
      {
        title: 'Mengurangi berkas yang terlalu besar',
        body: 'Mengurangi ukuran gambar dan hasil pindai, hingga berada di bawah batas yang diumumkan sistem pengumpulan.',
      },
      {
        title: 'Menyiapkan versi cetak',
        body: 'Menyusun buklet untuk dicetak dan dijilid, ketika salinan kertas disyaratkan selain pengumpulan digital.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF tidak menulis daftar pustaka Anda, tidak memeriksa apakah pemformatan sesuai dengan pedoman institusi Anda, dan tidak menjamin kesesuaian PDF/A untuk mode setia — hanya mode sesuai yang dibuktikan oleh veraPDF. Alat ini tidak menyimpan apa pun: tutup tab tanpa mengunduh hasilnya dan tidak ada yang tersisa, termasuk data penelitian yang tidak boleh beredar sebelum publikasi.',
    },
    final: {
      badge: 'Untuk dibagikan',
      title: 'Pengumpulan yang ditolak karena format salah tidak dapat diperbaiki malam sebelum sidang.',
      body: 'Tenggat pengumpulan tidak dapat dinegosiasikan lebih dari tenggat lamaran. Jika VellumPDF membantu Anda menghindari penolakan karena format yang tidak sesuai, yang paling berguna adalah membicarakannya dengan orang lain yang sedang menulis skripsi serupa, pada saat yang sama. Situs ini gratis untuk semua orang dan akan tetap begitu: tidak perlu membuat akun, tidak perlu memasang aplikasi, tidak ada versi berbayar yang membuka alat tertentu.',
      ctaPrimary: 'Lihat semua alat',
      ctaSecondary: 'Mengapa ini memungkinkan',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat',
      privacyLabel: 'halaman privasi kami',
      mid: ', atau kasus',
      otherLabel: 'mahasiswa',
    },
  },
  nl: {
    eyebrow: 'Voor een scriptie of proefschrift dat u moet inleveren',
    title: 'De scriptie moet morgenochtend worden ingeleverd, als één enkele PDF/A.',
    intro:
      'De hoofdtekst, de bijlagen, de ondertekende verklaring van authenticiteit en het gescande stagecertificaat: vier onderdelen die op verschillende momenten zijn ontstaan en vóór verzending in één enkel bestand moeten worden samengevoegd. Het secretariaat of de bibliotheek vraagt vaak om een PDF/A voor archivering, een doorlopende paginering en een inhoudsopgave die overeenkomt met de werkelijke pagina’s — drie eisen die een tekstverwerker niet alleen kan afhandelen. Alles gebeurt hier in de browser, zonder account en zonder verzending naar een server.',
    momentsEyebrow: 'Drie eisen bij het inleveren',
    momentsTitle: 'Wat het reglement vraagt, en hoe u dat aanpakt.',
    moments: [
      {
        title: '«Eén enkel bestand, in de volgorde van de inhoudsopgave»',
        body: 'De hoofdtekst, de bijlagen, de ondertekende verklaring van authenticiteit en het gescande stagecertificaat zijn afzonderlijk ontstaan — vanuit een tekstverwerker, een scanner, soms een ander programma voor de bijlagen. Voeg ze samen in de volgorde van de inhoudsopgave en nummer het geheel pas daarna: een paginering die vóór het samenvoegen is gemaakt, klopt daarna nergens meer mee. De inhoudsopgave wordt als laatste opgesteld, op het definitieve bestand, zodat ze verwijst naar pagina’s die echt bestaan.',
      },
      {
        title: '«PDF/A vereist voor de inlevering»',
        body: 'Veel universiteitsbibliotheken en institutionele archieven aanvaarden alleen PDF/A, een formaat dat ook over twintig jaar nog leesbaar moet blijven. VellumPDF biedt hiervoor twee modi: een conforme modus, waarvan de conformiteit door de validator veraPDF wordt bevestigd, maar die de pagina’s omzet in afbeeldingen — de tekst is dan niet meer selecteerbaar —, en een getrouwe modus, die de tekst behoudt, maar zonder garantie op conformiteit. De keuze hangt af van wat uw instelling daadwerkelijk controleert.',
      },
      {
        title: '«Het bestand overschrijdt de limiet van de inlevering»',
        body: 'Afbeeldingen en gescande stukken — ondertekende verklaring, afgestempeld certificaat — wegen veel zwaarder dan de tekst, terwijl de meeste inleversystemen de bestandsgrootte begrenzen. Comprimeer vóór de definitieve verzending, op een kwaliteitsniveau dat de afbeeldingen leesbaar houdt. Vaak wordt ook een gedrukte en ingebonden versie gevraagd: die bereidt u apart voor, zodra het digitale bestand is vastgesteld.',
      },
    ],
    change: {
      heading: 'Waarom het gratis is, en dat blijft',
      body: 'Online-PDF-suites sturen uw bestanden naar hun servers: die rekenkracht kost hen geld, dus rantsoeneren ze die — een paar bestanden per dag, een watermerk, een account dat u moet aanmaken, uiteindelijk een abonnement. VellumPDF rekent op uw eigen apparaat. Er is geen server te financieren, dus niets te rantsoeneren: geen quotum, geen account, geen watermerk. En aangezien een scriptie nog niet-gepubliceerde onderzoeksgegevens kan bevatten, kan ze het best uw computer nooit verlaten vóór de officiële inlevering.',
    },
    gestesEyebrow: 'De zes nuttige handelingen',
    gestesTitle: 'Wat u daadwerkelijk gaat doen.',
    gestes: [
      {
        title: 'Alle onderdelen samenvoegen tot één PDF',
        body: 'De hoofdtekst, de bijlagen, de verklaring van authenticiteit en het gescande stagecertificaat in de volgorde van de inhoudsopgave samenvoegen tot één document.',
      },
      {
        title: 'Het geheel nummeren na het samenvoegen',
        body: 'Het definitieve bestand een doorlopende paginering geven, zodat een verwijzing in de inhoudsopgave naar de juiste pagina wijst.',
      },
      {
        title: 'De inhoudsopgave samenstellen',
        body: 'De titels van het samengevoegde document detecteren en een inhoudsopgave voorstellen, te controleren vóór het opslaan aangezien de hiërarchie automatisch is.',
      },
      {
        title: 'Een PDF/A produceren voor archivering',
        body: 'Converteren naar het formaat dat bibliotheken en archieven vereisen, in conforme modus (gevalideerd door veraPDF) of getrouwe modus, naargelang wat de inlevering vraagt.',
      },
      {
        title: 'Een te zwaar bestand verkleinen',
        body: 'Het gewicht van afbeeldingen en scans verminderen, tot onder de limiet die de inlevering aangeeft.',
      },
      {
        title: 'De gedrukte versie voorbereiden',
        body: 'Een boekje samenstellen om te drukken en in te binden, wanneer naast de digitale inlevering ook een papieren exemplaar wordt gevraagd.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF schrijft uw bibliografie niet, controleert niet of de opmaak voldoet aan de richtlijnen van uw instelling, en garandeert de PDF/A-conformiteit van de getrouwe modus niet — alleen de conforme modus wordt door veraPDF bevestigd. Het bewaart niets: sluit het tabblad zonder het resultaat te downloaden en er blijft niets over, ook niet van onderzoeksgegevens die vóór publicatie niet mogen circuleren.',
    },
    final: {
      badge: 'Om te delen',
      title: 'Een inlevering die om een verkeerd formaat wordt geweigerd, herstelt u niet meer de avond vóór de verdediging.',
      body: 'Inleverdeadlines zijn even weinig onderhandelbaar als die van een sollicitatie. Als VellumPDF u een weigering wegens een niet-conform formaat heeft bespaard, is het nuttigste wat u kunt doen erover praten met wie op hetzelfde moment aan dezelfde scriptie werkt. De site is voor iedereen gratis en blijft dat: geen account om aan te maken, geen app om te installeren, geen betaalde versie die een tool ontgrendelt.',
      ctaPrimary: 'Bekijk alle tools',
      ctaSecondary: 'Waarom dat mogelijk is',
    },
    mesh: {
      pre: 'VellumPDF in detail: bekijk onze',
      privacyLabel: 'privacypagina',
      mid: ', of het geval van',
      otherLabel: 'studenten',
    },
  },
  vi: {
    eyebrow: 'Cho luận văn hoặc luận án cần nộp',
    title: 'Luận văn phải nộp vào sáng mai, dưới dạng một tệp PDF/A duy nhất.',
    intro:
      'Phần nội dung chính, các phụ lục, bản cam kết trung thực đã ký và giấy chứng nhận thực tập đã scan: bốn phần được viết vào những thời điểm khác nhau, cần gộp lại thành một tệp duy nhất trước khi nộp. Văn phòng khoa hay thư viện thường yêu cầu tệp PDF/A để lưu trữ, đánh số trang liên tục và một mục lục khớp với các trang thực tế — ba yêu cầu mà một phần mềm soạn thảo văn bản không tự xử lý được. Tất cả đều diễn ra ngay trong trình duyệt, không cần tài khoản và không gửi lên bất kỳ máy chủ nào.',
    momentsEyebrow: 'Ba yêu cầu khi nộp bài',
    momentsTitle: 'Quy định yêu cầu gì, và cách thực hiện.',
    moments: [
      {
        title: '«Một tệp duy nhất, theo đúng thứ tự dàn ý»',
        body: 'Nội dung chính, các phụ lục, bản cam kết trung thực đã ký và giấy chứng nhận thực tập đã scan được tạo ra riêng lẻ — từ một phần mềm soạn thảo văn bản, một máy scan, đôi khi từ một phần mềm khác cho các phụ lục. Hãy gộp chúng lại theo đúng thứ tự dàn ý, rồi đánh số trang cho toàn bộ sau khi đã gộp xong: việc đánh số thực hiện trước khi gộp sẽ không còn khớp với gì cả sau đó. Mục lục được tạo sau cùng, trên tệp cuối cùng, để trỏ đến những trang thực sự tồn tại.',
      },
      {
        title: '«Yêu cầu định dạng PDF/A khi nộp bài»',
        body: 'Nhiều thư viện đại học và kho lưu trữ của các cơ quan chỉ chấp nhận định dạng PDF/A, một định dạng được thiết kế để vẫn đọc được sau hai mươi năm nữa. VellumPDF cung cấp hai chế độ: một chế độ tuân thủ chuẩn, được công cụ kiểm định veraPDF xác nhận nhưng biến các trang thành hình ảnh — khi đó văn bản không còn chọn được nữa —, và một chế độ giữ nguyên bản, bảo toàn văn bản nhưng không đảm bảo tuân thủ chuẩn. Lựa chọn nào phù hợp phụ thuộc vào điều mà nơi nộp bài của bạn thực sự kiểm tra.',
      },
      {
        title: '«Tệp vượt quá giới hạn khi nộp bài»',
        body: 'Các hình ảnh và giấy tờ đã scan — bản cam kết đã ký, giấy chứng nhận có đóng dấu — nặng hơn văn bản thuần túy rất nhiều, trong khi hầu hết các nơi nộp bài đều giới hạn dung lượng. Hãy nén trước khi gửi bản cuối cùng, ở mức chất lượng vẫn giữ cho hình ảnh rõ nét. Một bản in và đóng gáy thường được yêu cầu thêm: bản này được chuẩn bị riêng, sau khi tệp kỹ thuật số đã được xác nhận.',
      },
    ],
    change: {
      heading: 'Vì sao miễn phí, và vì sao vẫn sẽ luôn miễn phí',
      body: 'Các bộ công cụ PDF trực tuyến gửi tệp của bạn lên máy chủ của họ: việc tính toán đó tốn tiền của họ, nên họ giới hạn nó lại — vài tệp mỗi ngày, một hình mờ, một tài khoản phải tạo, rồi cuối cùng là một gói thuê bao. VellumPDF tính toán ngay trên thiết bị của bạn. Không có máy chủ nào cần tài trợ, nên không có gì phải giới hạn: không giới hạn số lượt, không tài khoản, không hình mờ. Và vì một luận văn có thể chứa dữ liệu nghiên cứu chưa công bố, tốt nhất là nó không bao giờ rời khỏi máy tính của bạn trước khi nộp chính thức.',
    },
    gestesEyebrow: 'Sáu thao tác hữu ích',
    gestesTitle: 'Những gì bạn thực sự sẽ làm.',
    gestes: [
      {
        title: 'Gộp tất cả các phần thành một tệp PDF duy nhất',
        body: 'Gộp nội dung chính, các phụ lục, bản cam kết trung thực và giấy chứng nhận thực tập đã scan theo đúng thứ tự dàn ý, thành một tài liệu duy nhất.',
      },
      {
        title: 'Đánh số trang cho toàn bộ sau khi đã gộp',
        body: 'Đánh số trang liên tục cho tệp cuối cùng, để một tham chiếu trong dàn ý trỏ đến đúng trang.',
      },
      {
        title: 'Tạo mục lục',
        body: 'Phát hiện các tiêu đề trong tài liệu đã gộp và đề xuất một mục lục, cần kiểm tra lại trước khi lưu vì cấu trúc phân cấp được tạo tự động.',
      },
      {
        title: 'Tạo tệp PDF/A để lưu trữ',
        body: 'Chuyển đổi sang định dạng mà thư viện và kho lưu trữ yêu cầu, ở chế độ tuân thủ chuẩn (được veraPDF xác nhận) hoặc chế độ giữ nguyên bản, tùy theo yêu cầu của nơi nộp bài.',
      },
      {
        title: 'Giảm dung lượng một tệp quá nặng',
        body: 'Giảm dung lượng của hình ảnh và các bản scan, cho đến khi đạt dưới giới hạn được nơi nộp bài công bố.',
      },
      {
        title: 'Chuẩn bị bản in',
        body: 'Tạo một tập tài liệu để in và đóng gáy, khi một bản giấy được yêu cầu thêm bên cạnh bản nộp kỹ thuật số.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không viết danh mục tài liệu tham khảo thay bạn, không kiểm tra xem trình bày có tuân theo quy định của trường hay không, và không đảm bảo tính tuân thủ chuẩn PDF/A ở chế độ giữ nguyên bản — chỉ chế độ tuân thủ chuẩn mới được veraPDF chứng minh. VellumPDF không lưu giữ gì cả: đóng tab lại mà không tải kết quả xuống thì không còn gì sót lại, kể cả đối với dữ liệu nghiên cứu không được phép lưu hành trước khi công bố.',
    },
    final: {
      badge: 'Nên chia sẻ',
      title: 'Một bài nộp bị từ chối vì sai định dạng không thể sửa kịp vào đêm trước buổi bảo vệ.',
      body: 'Thời hạn nộp bài không thể thương lượng hơn gì so với thời hạn ứng tuyển. Nếu VellumPDF đã giúp bạn tránh bị trả lại vì sai định dạng, điều hữu ích nhất là kể lại cho những người đang viết cùng loại luận văn như bạn, vào cùng thời điểm. Trang web này miễn phí cho tất cả mọi người và sẽ luôn như vậy: không cần tạo tài khoản, không cần cài đặt ứng dụng, không có phiên bản trả phí nào để mở khóa một công cụ.',
      ctaPrimary: 'Xem tất cả công cụ',
      ctaSecondary: 'Vì sao điều này khả thi',
    },
    mesh: {
      pre: 'VellumPDF chi tiết hơn: xem',
      privacyLabel: 'trang quyền riêng tư',
      mid: ', hoặc trường hợp của',
      otherLabel: 'sinh viên',
    },
  },
}
