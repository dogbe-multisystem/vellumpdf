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
    eyebrow: 'Pour un dossier de location',
    title: 'Un dossier de location se prépare une fois, il repart dix fois.',
    intro:
      'En Suisse, le même dossier de location part vers plusieurs régies en quelques jours : pièce d’identité, fiches de salaire, extrait du registre des poursuites, parfois une attestation de l’employeur. Ces pièces sont sensibles, doivent tenir dans un seul PDF sous une taille précise, et se préparent une fois pour toutes plutôt qu’à chaque envoi. Trois moments concrets, réglés dans le navigateur — vos documents ne partent nulle part. L’outil « Monter un dossier » part de la liste qu’une régie réclame et rend un seul PDF : page de garde, sommaire, pagination, photos nettoyées et taille ajustée.',
    momentsEyebrow: 'Trois moments du dossier',
    momentsTitle: 'Ce qui bloque avant l’envoi, régie après régie.',
    moments: [
      {
        title: 'Une pièce d’identité photographiée de travers',
        body: 'Posée sur la table de la cuisine, la carte d’identité ressort inclinée, avec un reflet sur la puce et un fond qui mange les bords. Une régie qui reçoit quarante dossiers pour un appartement ne s’attarde pas sur celui-là. Scannez-la avec la caméra du téléphone, redressez l’image et éclaircissez le fond au lieu de reprendre la photo dix fois.',
      },
      {
        title: '« Un seul PDF, merci, et pas plus de X Mo »',
        body: 'Certaines régies l’écrivent noir sur blanc dans l’annonce ou le courriel de réponse : un fichier, pas cinq pièces jointes séparées. Réunissez pièce d’identité, fiches de salaire et attestations dans l’ordre attendu, puis compressez l’ensemble si le poids dépasse la limite annoncée — la taille est mesurée sur le fichier réellement produit.',
      },
      {
        title: 'Trois mois de fiches de salaire, une ligne suffisait',
        body: 'Une fiche de salaire indique le revenu, mais aussi le numéro AVS, une adresse, parfois des indemnités qui ne regardent personne d’autre que l’employeur. On la transmet telle quelle, par habitude. Le caviardage retire réellement ces lignes du fichier produit, plutôt que de les recouvrir d’un rectangle noir qu’un copier-coller suffit à percer.',
      },
    ],
    change: {
      heading: 'Pourquoi c’est gratuit, et pourquoi ça compte ici',
      body: 'Les suites PDF en ligne envoient vos fichiers sur leurs serveurs : ce calcul leur coûte de l’argent, donc elles le rationnent — quelques fichiers par jour, un filigrane, un compte à créer, un abonnement au bout. VellumPDF calcule sur votre appareil. Il n’y a pas de serveur à financer, donc rien à rationner : pas de quota, pas de compte, pas de filigrane. Pour un dossier qui contient une pièce d’identité et des documents financiers, cela compte plus qu’ailleurs : rien ne transite, donc rien n’est à supprimer ensuite, ici ou chez un tiers.',
    },
    gestesEyebrow: 'Les six gestes utiles',
    gestesTitle: 'Ce que vous allez réellement faire.',
    gestes: [
      {
        title: 'Photographier une pièce avec le téléphone',
        body: 'Utiliser la caméra du navigateur pour capturer une pièce d’identité ou une attestation, sans installer d’application.',
      },
      {
        title: 'Redresser une page scannée de travers',
        body: 'Remettre d’aplomb une pièce photographiée en biais, quart de tour par quart de tour.',
      },
      {
        title: 'Nettoyer un scan flou ou gris',
        body: 'Blanchir le fond et renforcer le contraste d’une pièce scannée pour qu’elle reste lisible une fois imprimée par la régie.',
      },
      {
        title: 'Réunir toutes les pièces en un seul PDF',
        body: 'Assembler pièce d’identité, fiches de salaire, extrait des poursuites et attestations dans l’ordre attendu, en un document unique.',
      },
      {
        title: 'Masquer ce qui n’est pas demandé',
        body: 'Retirer du fichier produit un numéro AVS, une adresse ou un montant qui ne concerne pas la régie, et non le recouvrir.',
      },
      {
        title: 'Faire tenir le dossier sous la limite annoncée',
        body: 'Réduire le poids au niveau de qualité choisi, jusqu’à passer sous la taille maximale imposée par courriel.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF ne vérifie pas que votre dossier contient toutes les pièces exigées par la régie et ne remplit aucun formulaire à votre place. Il ne conserve rien : fermez l’onglet sans télécharger le résultat et il n’en reste rien. C’est le prix du traitement local — et c’est exactement ce qui garantit qu’aucune copie de votre pièce d’identité ne dort sur le serveur de quelqu’un d’autre.',
    },
    final: {
      badge: 'À transmettre',
      title: 'Un appartement libre ne le reste pas longtemps.',
      body: 'Le marché du logement ne laisse pas le temps de refaire un dossier. Si VellumPDF vous a évité d’envoyer un fichier illisible ou refusé, le plus utile est d’en parler à celles et ceux qui préparent le même dossier. Le site est gratuit pour tout le monde et le restera : aucun compte à créer, aucune application à installer, aucune version payante qui débloque un outil.',
      ctaPrimary: 'Monter mon dossier',
      ctaSecondary: 'Pourquoi c’est possible',
    },
    mesh: {
      pre: 'VellumPDF en détail : voyez notre',
      privacyLabel: 'page confidentialité',
      mid: ', ou le cas des',
      otherLabel: 'candidates et candidats',
    },
  },
  de: {
    eyebrow: 'Für ein Mietdossier',
    title: 'Ein Mietdossier wird einmal vorbereitet, aber zehnmal verschickt.',
    intro:
      'In der Schweiz geht dasselbe Mietdossier innert weniger Tage an mehrere Verwaltungen: Ausweis, Lohnabrechnungen, Betreibungsregisterauszug, manchmal eine Arbeitgeberbestätigung. Diese Unterlagen sind heikel, müssen in ein einziges PDF unter einer bestimmten Grösse passen und werden einmal vorbereitet statt bei jedem Versand neu zusammengestellt. Drei konkrete Momente, gelöst im Browser — Ihre Unterlagen verlassen Ihr Gerät nicht. Das Werkzeug «Dossier zusammenstellen» geht von der Liste aus, die eine Verwaltung verlangt, und liefert ein einziges PDF: Deckblatt, Inhaltsverzeichnis, Seitenzahlen, gereinigte Fotos und angepasste Grösse.',
    momentsEyebrow: 'Drei Momente des Dossiers',
    momentsTitle: 'Was vor dem Versand hakt, Verwaltung für Verwaltung.',
    moments: [
      {
        title: 'Ein schief fotografierter Ausweis',
        body: 'Auf dem Küchentisch fotografiert, wirkt der Ausweis geneigt, mit einer Spiegelung auf dem Chip und einem Rand, der abgeschnitten ist. Eine Verwaltung, die vierzig Dossiers für eine Wohnung erhält, hält sich dabei nicht auf. Scannen Sie den Ausweis mit der Handykamera, richten Sie das Bild gerade aus und hellen Sie den Hintergrund auf, statt das Foto zehnmal neu zu machen.',
      },
      {
        title: '«Nur ein PDF, bitte, und nicht mehr als X MB»',
        body: 'Manche Verwaltungen schreiben es klar in die Anzeige oder die Antwort-E-Mail: eine Datei, nicht fünf einzelne Anhänge. Führen Sie Ausweis, Lohnabrechnungen und Bestätigungen in der erwarteten Reihenfolge zusammen und komprimieren Sie das Ganze, falls es über der genannten Grenze liegt — die Grösse wird an der tatsächlich erzeugten Datei gemessen.',
      },
      {
        title: 'Drei Monate Lohnabrechnungen, eine Zeile hätte gereicht',
        body: 'Eine Lohnabrechnung zeigt das Einkommen, aber auch die AHV-Nummer, eine Adresse, manchmal Zulagen, die niemanden ausser dem Arbeitgeber etwas angehen. Man schickt sie unverändert mit, aus Gewohnheit. Das Schwärzen entfernt diese Zeilen tatsächlich aus der erzeugten Datei, statt sie mit einem schwarzen Rechteck zu überdecken, das ein Kopieren wieder sichtbar macht.',
      },
    ],
    change: {
      heading: 'Warum es kostenlos ist, und warum das hier zählt',
      body: 'Online-PDF-Suiten senden Ihre Dateien auf ihre Server: Diese Rechenleistung kostet sie Geld, also rationieren sie sie — ein paar Dateien pro Tag, ein Wasserzeichen, ein Konto, am Ende ein Abonnement. VellumPDF rechnet auf Ihrem Gerät. Es gibt keinen Server zu finanzieren, also nichts zu rationieren: keine Limite, kein Konto, kein Wasserzeichen. Für ein Dossier mit Ausweis und Finanzunterlagen zählt das mehr als anderswo: Nichts wird übertragen, also bleibt nachher nichts zu löschen, weder hier noch bei Dritten.',
    },
    gestesEyebrow: 'Die sechs nützlichen Handgriffe',
    gestesTitle: 'Was Sie tatsächlich tun werden.',
    gestes: [
      {
        title: 'Eine Unterlage mit dem Handy fotografieren',
        body: 'Die Kamera im Browser nutzen, um einen Ausweis oder eine Bestätigung zu erfassen, ohne eine App zu installieren.',
      },
      {
        title: 'Eine schief gescannte Seite ausrichten',
        body: 'Eine schräg fotografierte Unterlage geraderücken, Vierteldrehung für Vierteldrehung.',
      },
      {
        title: 'Einen unscharfen oder grauen Scan bereinigen',
        body: 'Den Hintergrund aufhellen und den Kontrast einer gescannten Unterlage verstärken, damit sie beim Ausdruck durch die Verwaltung lesbar bleibt.',
      },
      {
        title: 'Alle Unterlagen in einem PDF vereinen',
        body: 'Ausweis, Lohnabrechnungen, Betreibungsregisterauszug und Bestätigungen in der erwarteten Reihenfolge zu einem einzigen Dokument fügen.',
      },
      {
        title: 'Schwärzen, was nicht verlangt ist',
        body: 'Eine AHV-Nummer, eine Adresse oder einen Betrag aus der erzeugten Datei entfernen, der die Verwaltung nichts angeht — nicht bloss überdecken.',
      },
      {
        title: 'Das Dossier unter die genannte Grenze bringen',
        body: 'Das Gewicht auf der gewählten Qualitätsstufe senken, bis es unter die für den E-Mail-Versand vorgegebene Höchstgrösse fällt.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht tut',
      body: 'VellumPDF prüft nicht, ob Ihr Dossier alle von der Verwaltung verlangten Unterlagen enthält, und füllt kein Formular für Sie aus. Es bewahrt nichts auf: Schliessen Sie den Tab, ohne das Ergebnis herunterzuladen, bleibt nichts übrig. Das ist der Preis der lokalen Verarbeitung — und genau er garantiert, dass keine Kopie Ihres Ausweises auf dem Server eines anderen liegt.',
    },
    final: {
      badge: 'Weitersagen',
      title: 'Eine freie Wohnung bleibt selten lange frei.',
      body: 'Der Wohnungsmarkt lässt kaum Zeit, ein Dossier neu zusammenzustellen. Hat VellumPDF Ihnen einen unleserlichen oder abgelehnten Versand erspart, sprechen Sie am besten mit denen darüber, die dasselbe Dossier vorbereiten. Die Website ist für alle kostenlos und bleibt es: kein Konto, keine App, keine Bezahlversion, die ein Werkzeug freischaltet.',
      ctaPrimary: 'Mein Dossier zusammenstellen',
      ctaSecondary: 'Warum das möglich ist',
    },
    mesh: {
      pre: 'VellumPDF im Detail: siehe unsere',
      privacyLabel: 'Datenschutzseite',
      mid: ', oder der Fall der',
      otherLabel: 'Bewerberinnen und Bewerber',
    },
  },
  it: {
    eyebrow: 'Per un dossier di locazione',
    title: 'Un dossier di locazione si prepara una volta, parte dieci volte.',
    intro:
      'In Svizzera lo stesso dossier di locazione viene inviato a più agenzie immobiliari in pochi giorni: carta d’identità, buste paga, estratto dell’ufficio esecuzioni, talvolta un’attestazione del datore di lavoro. Questi documenti sono sensibili, devono stare in un unico PDF sotto una dimensione precisa e si preparano una volta per tutte anziché a ogni invio. Tre momenti concreti, risolti nel browser — i Suoi documenti non vanno da nessuna parte. Lo strumento «Preparare un dossier» parte dall’elenco che un’agenzia richiede e restituisce un solo PDF: copertina, indice, numerazione, foto ripulite e dimensione adattata.',
    momentsEyebrow: 'Tre momenti del dossier',
    momentsTitle: 'Ciò che blocca prima dell’invio, agenzia dopo agenzia.',
    moments: [
      {
        title: 'Una carta d’identità fotografata storta',
        body: 'Appoggiata sul tavolo della cucina, la carta d’identità risulta inclinata, con un riflesso sul chip e uno sfondo che mangia i bordi. Un’agenzia che riceve quaranta dossier per un appartamento non si sofferma su quello. Scansioni il documento con la fotocamera del telefono, raddrizzi l’immagine e schiarisca lo sfondo invece di rifare la foto dieci volte.',
      },
      {
        title: '«Un solo PDF, per favore, e non oltre X MB»',
        body: 'Alcune agenzie lo scrivono chiaramente nell’annuncio o nella risposta via e-mail: un file, non cinque allegati separati. Riunisca carta d’identità, buste paga e attestazioni nell’ordine richiesto, poi comprima l’insieme se il peso supera il limite indicato — la dimensione è misurata sul file realmente prodotto.',
      },
      {
        title: 'Tre mesi di buste paga, bastava una riga',
        body: 'Una busta paga indica il reddito, ma anche il numero AVS, un indirizzo, talvolta indennità che non riguardano nessuno all’infuori del datore di lavoro. La si trasmette così com’è, per abitudine. L’oscuramento rimuove davvero queste righe dal file prodotto, invece di coprirle con un rettangolo nero che un copia-incolla rende di nuovo leggibile.',
      },
    ],
    change: {
      heading: 'Perché è gratuito, e perché qui conta di più',
      body: 'Le suite PDF online inviano i Suoi file sui loro server: quel calcolo costa denaro, quindi lo razionano — qualche file al giorno, una filigrana, un account da creare, un abbonamento alla fine. VellumPDF calcola sul Suo dispositivo. Non c’è alcun server da finanziare, quindi nulla da razionare: nessun limite, nessun account, nessuna filigrana. Per un dossier che contiene una carta d’identità e documenti finanziari, questo conta più che altrove: nulla transita, quindi non resta nulla da cancellare dopo, né qui né presso terzi.',
    },
    gestesEyebrow: 'I sei gesti utili',
    gestesTitle: 'Cosa farà davvero.',
    gestes: [
      {
        title: 'Fotografare un documento con il telefono',
        body: 'Usare la fotocamera nel browser per acquisire una carta d’identità o un’attestazione, senza installare alcuna applicazione.',
      },
      {
        title: 'Raddrizzare una pagina scansionata storta',
        body: 'Rimettere dritto un documento fotografato in obliquo, un quarto di giro alla volta.',
      },
      {
        title: 'Ripulire una scansione sfocata o grigia',
        body: 'Schiarire lo sfondo e rafforzare il contrasto di un documento scansionato perché resti leggibile una volta stampato dall’agenzia.',
      },
      {
        title: 'Riunire tutti i documenti in un solo PDF',
        body: 'Assemblare carta d’identità, buste paga, estratto esecuzioni e attestazioni nell’ordine richiesto, in un documento unico.',
      },
      {
        title: 'Oscurare ciò che non è richiesto',
        body: 'Togliere dal file prodotto un numero AVS, un indirizzo o un importo che non riguarda l’agenzia, invece di coprirlo.',
      },
      {
        title: 'Far rientrare il dossier sotto il limite indicato',
        body: 'Ridurre il peso al livello di qualità scelto, finché non scende sotto la dimensione massima imposta per l’invio via e-mail.',
      },
    ],
    notDo: {
      heading: 'Cosa VellumPDF non fa',
      body: 'VellumPDF non verifica che il Suo dossier contenga tutti i documenti richiesti dall’agenzia e non compila alcun modulo al Suo posto. Non conserva nulla: chiuda la scheda senza scaricare il risultato e non ne resta traccia. È il prezzo del trattamento locale — ed è esattamente ciò che garantisce che nessuna copia della Sua carta d’identità dorma sul server di qualcun altro.',
    },
    final: {
      badge: 'Da passare parola',
      title: 'Un appartamento libero raramente lo resta a lungo.',
      body: 'Il mercato degli affitti lascia poco tempo per rifare un dossier. Se VellumPDF Le ha evitato un invio illeggibile o rifiutato, la cosa più utile è parlarne a chi prepara lo stesso dossier. Il sito è gratuito per tutti e lo resterà: nessun account da creare, nessuna applicazione da installare, nessuna versione a pagamento che sblocchi uno strumento.',
      ctaPrimary: 'Preparare il mio dossier',
      ctaSecondary: 'Perché è possibile',
    },
    mesh: {
      pre: 'VellumPDF in dettaglio: veda la nostra',
      privacyLabel: 'pagina sulla privacy',
      mid: ', o il caso delle',
      otherLabel: 'candidate e dei candidati',
    },
  },
  en: {
    eyebrow: 'For a rental application',
    title: 'A rental file is prepared once, sent out ten times.',
    intro:
      'In Switzerland the same rental file goes out to several letting agencies within days: ID, payslips, a debt-collection extract, sometimes an employer’s confirmation. These documents are sensitive, need to fit in one PDF under a set size, and are worth preparing once rather than rebuilding for every submission. Three concrete moments, settled in the browser — your documents go nowhere. The “Assemble a dossier” tool starts from the list a letting agency asks for and returns a single PDF: cover page, contents, page numbers, cleaned-up photos and an adjusted size.',
    momentsEyebrow: 'Three moments in the file',
    momentsTitle: 'What trips up the file before it is sent, agency after agency.',
    moments: [
      {
        title: 'An ID card photographed at an angle',
        body: 'Laid on the kitchen table, the ID card comes out tilted, with a glare on the chip and a background that eats into the edges. An agency handling forty applications for one flat will not linger over that one. Scan it with the phone camera, straighten the image and lighten the background instead of retaking the photo ten times.',
      },
      {
        title: '“One PDF only, please, and no more than X MB”',
        body: 'Some agencies spell it out in the listing or the reply email: one file, not five separate attachments. Bring ID, payslips and confirmations together in the order requested, then compress the whole if it is over the stated limit — the size is measured on the file actually produced.',
      },
      {
        title: 'Three months of payslips, one line would have done',
        body: 'A payslip shows income, but also a social-security number, an address, sometimes allowances that concern nobody but the employer. It gets sent as is, out of habit. Redaction genuinely removes those lines from the file produced, rather than covering them with a black rectangle that a copy and paste makes readable again.',
      },
    ],
    change: {
      heading: 'Why it is free, and why that matters here',
      body: 'Online PDF suites send your files to their servers: that computation costs them money, so they ration it — a few files a day, a watermark, an account to create, a subscription at the end of it. VellumPDF does the computing on your device. There is no server to pay for, so there is nothing to ration: no quota, no account, no watermark. For a file that contains an ID and financial documents, that matters more than elsewhere: nothing is transmitted, so there is nothing to delete afterwards, here or with anyone else.',
    },
    gestesEyebrow: 'The six useful moves',
    gestesTitle: 'What you will actually do.',
    gestes: [
      {
        title: 'Photograph a document with your phone',
        body: 'Use the camera in the browser to capture an ID or a confirmation letter, with no app to install.',
      },
      {
        title: 'Straighten a crooked scanned page',
        body: 'Set a document photographed at an angle upright, a quarter turn at a time.',
      },
      {
        title: 'Clean up a blurry or grey scan',
        body: 'Whiten the background and boost the contrast of a scanned document so it stays legible once the agency prints it.',
      },
      {
        title: 'Bring every document into one PDF',
        body: 'Assemble ID, payslips, the debt-collection extract and confirmations in the order requested, as a single document.',
      },
      {
        title: 'Redact what was not asked for',
        body: 'Remove a social-security number, an address or an amount from the file produced, rather than covering it.',
      },
      {
        title: 'Bring the file under the stated limit',
        body: 'Bring the weight down at the quality level you choose, until it clears the maximum size set for email.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF does not do',
      body: 'VellumPDF does not check that your file contains every document the agency asked for, and does not fill in any form for you. It keeps nothing: close the tab without downloading the result and nothing remains. That is the trade-off of local processing — and it is exactly what guarantees that no copy of your ID is sitting on somebody else’s server.',
    },
    final: {
      badge: 'Worth passing on',
      title: 'A vacant flat rarely stays vacant for long.',
      body: 'The rental market leaves little time to rebuild a file. If VellumPDF saved you from sending an unreadable or rejected file, the most useful thing you can do is tell the people preparing the same file. The site is free for everyone and will stay that way: no account to create, no app to install, no paid tier that unlocks a tool.',
      ctaPrimary: 'Assemble my dossier',
      ctaSecondary: 'How this is possible',
    },
    mesh: {
      pre: 'VellumPDF in detail: see our',
      privacyLabel: 'privacy page',
      mid: ', or the case of',
      otherLabel: 'applicants',
    },
  },
  es: {
    eyebrow: 'Para un expediente de alquiler',
    title: 'Un expediente de alquiler se prepara una vez, se envía diez veces.',
    intro:
      'En Suiza, el mismo expediente de alquiler se envía a varias agencias en pocos días: documento de identidad, nóminas, extracto del registro de ejecuciones, a veces un certificado del empleador. Estos documentos son sensibles, deben caber en un único PDF por debajo de un tamaño preciso, y conviene prepararlos una vez por todas en lugar de recomponerlos en cada envío. Tres momentos concretos, resueltos en el navegador — sus documentos no van a ninguna parte. La herramienta «Montar un expediente» parte de la lista que pide una agencia y entrega un único PDF: portada, sumario, numeración, fotos limpiadas y tamaño ajustado.',
    momentsEyebrow: 'Tres momentos del expediente',
    momentsTitle: 'Lo que bloquea antes del envío, agencia tras agencia.',
    moments: [
      {
        title: 'Un documento de identidad fotografiado torcido',
        body: 'Apoyado en la mesa de la cocina, el documento de identidad sale inclinado, con un reflejo sobre el chip y un fondo que se come los bordes. Una agencia que recibe cuarenta expedientes para un piso no se detiene en ese. Escanéelo con la cámara del teléfono, enderece la imagen y aclare el fondo en lugar de repetir la foto diez veces.',
      },
      {
        title: '«Un solo PDF, por favor, y no más de X MB»',
        body: 'Algunas agencias lo indican claramente en el anuncio o en el correo de respuesta: un archivo, no cinco adjuntos separados. Reúna el documento de identidad, las nóminas y los certificados en el orden esperado, y luego comprima el conjunto si el peso supera el límite indicado — el tamaño se mide sobre el archivo realmente generado.',
      },
      {
        title: 'Tres meses de nóminas, una línea habría bastado',
        body: 'Una nómina indica el ingreso, pero también el número AVS (seguro social suizo), una dirección, a veces indemnizaciones que no conciernen a nadie más que al empleador. Se envía tal cual, por costumbre. La censura retira realmente esas líneas del archivo generado, en lugar de cubrirlas con un rectángulo negro que un copiar y pegar basta para descubrir.',
      },
    ],
    change: {
      heading: 'Por qué es gratuito, y por qué eso importa aquí',
      body: 'Las suites de PDF en línea envían sus archivos a sus servidores: ese cálculo les cuesta dinero, así que lo racionan — unos pocos archivos al día, una marca de agua, una cuenta que crear, una suscripción al final. VellumPDF calcula en su dispositivo. No hay servidor que financiar, así que no hay nada que racionar: sin cuota, sin cuenta, sin marca de agua. Para un expediente que contiene un documento de identidad y documentos financieros, esto importa más que en otros casos: nada transita, así que no queda nada que borrar después, ni aquí ni con terceros.',
    },
    gestesEyebrow: 'Los seis gestos útiles',
    gestesTitle: 'Lo que realmente va a hacer.',
    gestes: [
      {
        title: 'Fotografiar un documento con el teléfono',
        body: 'Usar la cámara del navegador para captar un documento de identidad o un certificado, sin instalar ninguna aplicación.',
      },
      {
        title: 'Enderezar una página escaneada torcida',
        body: 'Poner recto un documento fotografiado en ángulo, un cuarto de vuelta cada vez.',
      },
      {
        title: 'Limpiar un escaneo borroso o gris',
        body: 'Blanquear el fondo y reforzar el contraste de un documento escaneado para que siga siendo legible una vez impreso por la agencia.',
      },
      {
        title: 'Reunir todos los documentos en un solo PDF',
        body: 'Ensamblar documento de identidad, nóminas, extracto de ejecuciones y certificados en el orden esperado, en un documento único.',
      },
      {
        title: 'Ocultar lo que no se ha pedido',
        body: 'Retirar del archivo generado un número AVS, una dirección o un importe que no concierne a la agencia, en lugar de cubrirlo.',
      },
      {
        title: 'Hacer que el expediente quede bajo el límite indicado',
        body: 'Reducir el peso al nivel de calidad elegido, hasta bajar del tamaño máximo impuesto para el envío por correo electrónico.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no comprueba que su expediente contenga todos los documentos exigidos por la agencia y no rellena ningún formulario en su lugar. No conserva nada: cierre la pestaña sin descargar el resultado y no queda nada. Ese es el precio del procesamiento local — y es exactamente lo que garantiza que ninguna copia de su documento de identidad quede dormida en el servidor de otra persona.',
    },
    final: {
      badge: 'Para transmitir',
      title: 'Un piso libre no lo sigue estando mucho tiempo.',
      body: 'El mercado de la vivienda no da tiempo a rehacer un expediente. Si VellumPDF le ha evitado enviar un archivo ilegible o rechazado, lo más útil es hablar de ello con quienes preparan el mismo expediente. El sitio es gratuito para todo el mundo y lo seguirá siendo: ninguna cuenta que crear, ninguna aplicación que instalar, ninguna versión de pago que desbloquee una herramienta.',
      ctaPrimary: 'Montar mi expediente',
      ctaSecondary: 'Por qué es posible',
    },
    mesh: {
      pre: 'VellumPDF en detalle: vea nuestra',
      privacyLabel: 'página de privacidad',
      mid: ', o el caso de los',
      otherLabel: 'candidatos y candidatas',
    },
  },
  pt: {
    eyebrow: 'Para um dossiê de aluguel',
    title: 'Um dossiê de aluguel se prepara uma vez e se envia dez vezes.',
    intro:
      'Na Suíça, o mesmo dossiê de aluguel é enviado a várias imobiliárias em poucos dias: documento de identidade, holerites, certidão do registro de execuções (cobranças), às vezes uma declaração do empregador. Esses documentos são sensíveis, precisam caber em um único PDF abaixo de um tamanho preciso, e vale a pena prepará-los de uma vez por todas em vez de remontá-los a cada envio. Três momentos concretos, resolvidos no navegador — os seus documentos não vão a lugar nenhum. A ferramenta «Montar um dossiê» parte da lista pedida por uma imobiliária e devolve um único PDF: página de rosto, sumário, numeração, fotos limpas e tamanho ajustado.',
    momentsEyebrow: 'Três momentos do dossiê',
    momentsTitle: 'O que trava antes do envio, imobiliária após imobiliária.',
    moments: [
      {
        title: 'Um documento de identidade fotografado torto',
        body: 'Apoiado na mesa da cozinha, o documento sai inclinado, com um reflexo sobre o chip e um fundo que invade as bordas. Uma imobiliária que recebe quarenta dossiês para um apartamento não se demora nesse. Digitalize-o com a câmera do celular, endireite a imagem e clareie o fundo em vez de refazer a foto dez vezes.',
      },
      {
        title: '«Um único PDF, por favor, e no máximo X MB»',
        body: 'Algumas imobiliárias dizem isso claramente no anúncio ou no e-mail de resposta: um arquivo, não cinco anexos separados. Reúna o documento de identidade, os holerites e as declarações na ordem esperada e, depois, comprima o conjunto se o peso ultrapassar o limite indicado — o tamanho é medido no arquivo realmente gerado.',
      },
      {
        title: 'Três meses de holerites, uma linha teria bastado',
        body: 'Um holerite indica a renda, mas também o número AVS (previdência social suíça), um endereço, às vezes indenizações que só dizem respeito ao empregador. Ele é enviado assim mesmo, por hábito. A ocultação remove de verdade essas linhas do arquivo gerado, em vez de cobri-las com um retângulo preto que um simples copiar e colar basta para revelar.',
      },
    ],
    change: {
      heading: 'Por que é gratuito, e por que isso importa aqui',
      body: 'As suítes de PDF on-line enviam os seus arquivos para os servidores delas: esse cálculo custa dinheiro, então elas o racionam — poucos arquivos por dia, uma marca d’água, uma conta a criar, uma assinatura no fim. O VellumPDF calcula no seu dispositivo. Não há servidor a financiar, então não há nada a racionar: sem cota, sem conta, sem marca d’água. Para um dossiê que contém um documento de identidade e documentos financeiros, isso importa mais do que em outros casos: nada transita, então não resta nada a apagar depois, nem aqui nem com terceiros.',
    },
    gestesEyebrow: 'Os seis gestos úteis',
    gestesTitle: 'O que você vai realmente fazer.',
    gestes: [
      {
        title: 'Fotografar um documento com o celular',
        body: 'Usar a câmera do navegador para capturar um documento de identidade ou uma declaração, sem instalar nenhum aplicativo.',
      },
      {
        title: 'Endireitar uma página digitalizada torta',
        body: 'Deixar reto um documento fotografado em ângulo, um quarto de volta de cada vez.',
      },
      {
        title: 'Limpar uma digitalização borrada ou acinzentada',
        body: 'Clarear o fundo e reforçar o contraste de um documento digitalizado para que continue legível depois de impresso pela imobiliária.',
      },
      {
        title: 'Reunir todos os documentos em um único PDF',
        body: 'Montar documento de identidade, holerites, certidão de execuções e declarações na ordem esperada, em um único documento.',
      },
      {
        title: 'Esconder o que não foi pedido',
        body: 'Remover do arquivo gerado um número AVS, um endereço ou um valor que não diz respeito à imobiliária, em vez de cobri-lo.',
      },
      {
        title: 'Fazer o dossiê caber abaixo do limite indicado',
        body: 'Reduzir o peso no nível de qualidade escolhido, até ficar abaixo do tamanho máximo imposto para o envio por e-mail.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não verifica se o seu dossiê contém todos os documentos exigidos pela imobiliária e não preenche nenhum formulário no seu lugar. Ele não guarda nada: feche a aba sem baixar o resultado e não resta nada. Esse é o preço do processamento local — e é exatamente o que garante que nenhuma cópia do seu documento de identidade fique parada no servidor de outra pessoa.',
    },
    final: {
      badge: 'Para repassar',
      title: 'Um apartamento livre não fica livre por muito tempo.',
      body: 'O mercado imobiliário não dá tempo de refazer um dossiê. Se o VellumPDF evitou que você enviasse um arquivo ilegível ou recusado, o mais útil é falar disso com quem prepara o mesmo dossiê. O site é gratuito para todos e continuará sendo: nenhuma conta a criar, nenhum aplicativo a instalar, nenhuma versão paga que desbloqueie uma ferramenta.',
      ctaPrimary: 'Montar o meu dossiê',
      ctaSecondary: 'Por que é possível',
    },
    mesh: {
      pre: 'O VellumPDF em detalhe: veja a nossa',
      privacyLabel: 'página de privacidade',
      mid: ', ou o caso dos',
      otherLabel: 'candidatos e candidatas',
    },
  },
  hi: {
    eyebrow: 'किराये की फ़ाइल के लिए',
    title: 'किराये की फ़ाइल एक बार तैयार होती है, दस बार जाती है।',
    intro:
      'स्विट्ज़रलैंड में, एक ही किराये की फ़ाइल कुछ ही दिनों में कई रियल एस्टेट एजेंसियों को जाती है: पहचान पत्र, वेतन पर्चियाँ, ऋण वसूली रजिस्टर का उद्धरण, कभी-कभी नियोक्ता का प्रमाण पत्र। ये कागज़ात संवेदनशील हैं, एक ही PDF में एक सटीक आकार के भीतर आने चाहिए, और हर बार भेजने के बजाय एक ही बार में हमेशा के लिए तैयार किए जाते हैं। तीन ठोस मौके, ब्राउज़र में सुलझे — आपके दस्तावेज़ कहीं नहीं जाते। “आवेदन फ़ाइल तैयार करें” टूल उस सूची से शुरू होता है जो कोई एजेंसी माँगती है और एक ही PDF देता है: कवर पेज, विषय-सूची, पृष्ठ संख्या, साफ़ की गई फ़ोटो और समायोजित आकार।',
    momentsEyebrow: 'फ़ाइल के तीन मौके',
    momentsTitle: 'भेजने से पहले क्या अटकाता है, एजेंसी-दर-एजेंसी।',
    moments: [
      {
        title: 'टेढ़ी खींची गई पहचान की फ़ोटो',
        body: 'रसोई की मेज़ पर रखा पहचान पत्र झुका हुआ निकलता है, चिप पर चमक के साथ और ऐसी पृष्ठभूमि के साथ जो किनारे खा जाती है। किसी फ़्लैट के लिए चालीस फ़ाइलें पाने वाली एजेंसी उस पर देर नहीं लगाती। उसे फ़ोन के कैमरे से स्कैन करें, इमेज सीधी करें और पृष्ठभूमि हल्की करें, फ़ोटो दस बार लेने के बजाय।',
      },
      {
        title: '“सिर्फ़ एक PDF, कृपया, और X MB से ज़्यादा नहीं”',
        body: 'कुछ एजेंसियाँ विज्ञापन या जवाबी ईमेल में इसे साफ़ लिख देती हैं: एक फ़ाइल, पाँच अलग अटैचमेंट नहीं। पहचान पत्र, वेतन पर्चियाँ और प्रमाण पत्र अपेक्षित क्रम में जोड़ें, फिर पूरे सेट को कंप्रेस करें अगर आकार घोषित सीमा से ऊपर हो — आकार असल में बनी फ़ाइल पर नापा जाता है।',
      },
      {
        title: 'तीन महीने की वेतन पर्चियाँ, जबकि एक पंक्ति काफ़ी थी',
        body: 'वेतन पर्ची आय बताती है, पर साथ में AVS नंबर, एक पता, कभी-कभी ऐसे भत्ते भी जो नियोक्ता के अलावा किसी और की चिंता नहीं। आदतन उसे जस का तस भेज दिया जाता है। रिडैक्शन इन पंक्तियों को बनने वाली फ़ाइल से सचमुच हटाता है, काले आयत से ढकने के बजाय, जिसे एक कॉपी-पेस्ट भेद देता है।',
      },
    ],
    change: {
      heading: 'यह मुफ़्त क्यों है, और यहाँ क्यों मायने रखता है',
      body: 'ऑनलाइन PDF सूट आपकी फ़ाइलें अपने सर्वरों पर भेजते हैं: यह गणना उन्हें पैसे में पड़ती है, इसलिए वे इसे राशन में बाँटते हैं — रोज़ कुछ फ़ाइलें, एक वॉटरमार्क, बनाने के लिए एक खाता, अंत में एक सब्सक्रिप्शन। VellumPDF गणना आपके डिवाइस पर करता है। चलाने के लिए कोई सर्वर नहीं, इसलिए राशन में बाँटने को कुछ नहीं: न सीमा, न खाता, न वॉटरमार्क। जिस फ़ाइल में पहचान पत्र और वित्तीय दस्तावेज़ हों, उसके लिए यह और कहीं से ज़्यादा मायने रखता है: कुछ भी बाहर से नहीं गुज़रता, इसलिए बाद में मिटाने को कुछ नहीं, यहाँ या किसी तीसरे पक्ष के यहाँ।',
    },
    gestesEyebrow: 'छह काम के काम',
    gestesTitle: 'जो आप सचमुच करेंगे।',
    gestes: [
      {
        title: 'फ़ोन से कागज़ की फ़ोटो लेना',
        body: 'पहचान पत्र या प्रमाण पत्र को कैप्चर करने के लिए ब्राउज़र का कैमरा इस्तेमाल करें, कोई ऐप इंस्टॉल किए बिना।',
      },
      {
        title: 'टेढ़ा स्कैन हुआ पृष्ठ सीधा करना',
        body: 'तिरछी खींची गई फ़ोटो को चौथाई घुमाव से सीधा करें।',
      },
      {
        title: 'धुंधले या भूरे स्कैन को साफ़ करना',
        body: 'स्कैन किए कागज़ की पृष्ठभूमि सफ़ेद करें और कंट्रास्ट बढ़ाएँ, ताकि एजेंसी के प्रिंट करने के बाद भी वह पढ़ने योग्य रहे।',
      },
      {
        title: 'सारे कागज़ात एक ही PDF में जोड़ना',
        body: 'पहचान पत्र, वेतन पर्चियाँ, ऋण वसूली का उद्धरण और प्रमाण पत्र अपेक्षित क्रम में एक ही दस्तावेज़ में जोड़ें।',
      },
      {
        title: 'जो माँगा नहीं गया उसे छिपाना',
        body: 'बनने वाली फ़ाइल से कोई AVS नंबर, पता या राशि हटाएँ जो एजेंसी से संबंधित नहीं है, उसे ढकें नहीं।',
      },
      {
        title: 'फ़ाइल को घोषित सीमा के भीतर लाना',
        body: 'चुनी गुणवत्ता के स्तर तक आकार घटाएँ, ईमेल द्वारा लगाई गई अधिकतम सीमा के नीचे आने तक।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF यह नहीं जाँचता कि आपकी फ़ाइल में एजेंसी द्वारा माँगे गए सारे कागज़ात हैं या नहीं, और आपकी जगह कोई फ़ॉर्म नहीं भरता। वह कुछ नहीं रखता: नतीजा डाउनलोड किए बिना टैब बंद करें तो उसमें से कुछ नहीं बचता। यह स्थानीय प्रोसेसिंग की कीमत है — और ठीक यही इस बात की गारंटी है कि आपके पहचान पत्र की कोई प्रति किसी और के सर्वर पर पड़ी नहीं रहती।',
    },
    final: {
      badge: 'आगे बढ़ाइए',
      title: 'खाली फ़्लैट ज़्यादा देर खाली नहीं रहता।',
      body: 'आवास का बाज़ार फ़ाइल दोबारा बनाने का समय नहीं देता। अगर VellumPDF ने आपको कोई अपठनीय या अस्वीकृत फ़ाइल भेजने से बचाया है, तो सबसे काम की बात यह है कि उन लोगों को बताएँ जो वही फ़ाइल तैयार कर रहे हैं। साइट सबके लिए मुफ़्त है और मुफ़्त रहेगी: न खाता बनाना है, न ऐप इंस्टॉल करना है, न कोई सशुल्क संस्करण जो कोई टूल खोले।',
      ctaPrimary: 'मेरी फ़ाइल तैयार करें',
      ctaSecondary: 'यह क्यों संभव है',
    },
    mesh: {
      pre: 'VellumPDF विस्तार से: देखें हमारा',
      privacyLabel: 'गोपनीयता पृष्ठ',
      mid: ', या',
      otherLabel: 'आवेदकों का मामला',
    },
  },
  ar: {
    eyebrow: 'لملف إيجار',
    title: 'ملف الإيجار يُعدّ مرة واحدة، ويُرسل عشر مرات.',
    intro:
      'في سويسرا، يُرسل ملف الإيجار نفسه إلى عدة وكالات عقارية في أيام قليلة: بطاقة الهوية، وكشوف الرواتب، ومستخرج سجل الملاحقات بالديون، وأحيانًا شهادة من صاحب العمل. وهذه المستندات حساسة، ويجب أن تتسع في ملف PDF واحد بحجم محدد، وأن تُعدّ مرة واحدة وإلى الأبد بدل إعدادها عند كل إرسال. ثلاث لحظات ملموسة، تُحلّ في المتصفح — فلا تذهب مستنداتك إلى أي مكان. وتنطلق أداة «تجميع ملف الطلب» من القائمة التي تطلبها وكالة عقارية وتخرج ملف PDF واحدًا: صفحة غلاف، وفهرس، وترقيم، وصور منظّفة، وحجم مضبوط.',
    momentsEyebrow: 'ثلاث لحظات من الملف',
    momentsTitle: 'ما يعطّل قبل الإرسال، وكالة بعد وكالة.',
    moments: [
      {
        title: 'بطاقة هوية مصوَّرة بشكل مائل',
        body: 'توضع على طاولة المطبخ، فتخرج بطاقة الهوية مائلة، مع انعكاس على الشريحة وخلفية تأكل الحواف. والوكالة العقارية التي تتلقى أربعين ملفًا لشقة واحدة لا تتوقف عند هذا الملف. امسحها بكاميرا الهاتف، وعدّل الصورة وافتح الخلفية بدل إعادة التصوير عشر مرات.',
      },
      {
        title: '«ملف PDF واحد، شكرًا، وبما لا يزيد عن X م.ب»',
        body: 'تكتبه بعض الوكالات صراحةً في الإعلان أو في رسالة الرد: ملف واحد، لا خمسة مرفقات منفصلة. اجمع بطاقة الهوية وكشوف الرواتب والشهادات بالترتيب المتوقع، ثم اضغط المجموع إن تجاوز الحجم الحد المعلن — ويُقاس الحجم على الملف المنتَج فعلًا.',
      },
      {
        title: 'ثلاثة أشهر من كشوف الرواتب، وكان يكفي سطر',
        body: 'يبيّن كشف الراتب الدخل، لكنه يبيّن أيضًا رقم AVS وعنوانًا، وأحيانًا تعويضات لا تعني أحدًا سوى صاحب العمل. وتُرسَل كما هي، بحكم العادة. ويزيل التسويد هذه الأسطر فعلًا من الملف الناتج، بدل تغطيتها بمستطيل أسود يكفي نسخ ولصق لاختراقه.',
      },
    ],
    change: {
      heading: 'لماذا هو مجاني، ولماذا يهم هنا',
      body: 'ترسل حزم PDF عبر الإنترنت ملفاتك إلى خوادمها: وهذه الحسابات تكلّفها مالًا، فتقنّنها — بضعة ملفات في اليوم، وعلامة مائية، وحساب يجب إنشاؤه، واشتراك في النهاية. أما VellumPDF فيحسب على جهازك. فلا خادم يلزم تمويله، فلا شيء يلزم تقنينه: لا حصص، ولا حساب، ولا علامة مائية. وفي ملف يحتوي على بطاقة هوية ومستندات مالية، يهم ذلك أكثر من غيره: لا شيء يمر، فلا شيء يلزم حذفه بعد ذلك، هنا أو لدى طرف ثالث.',
    },
    gestesEyebrow: 'العمليات الست المفيدة',
    gestesTitle: 'ما ستفعله فعلًا.',
    gestes: [
      {
        title: 'تصوير مستند بالهاتف',
        body: 'استخدام كاميرا المتصفح لالتقاط بطاقة هوية أو شهادة، دون تثبيت تطبيق.',
      },
      {
        title: 'تقويم صفحة ممسوحة مائلة',
        body: 'إعادة مستند مصوَّر بشكل مائل إلى وضعه القائم، ربع دورة في كل مرة.',
      },
      {
        title: 'تنظيف مسح ضبابي أو رمادي',
        body: 'تبييض الخلفية وتعزيز التباين في مستند ممسوح ليبقى مقروءًا حين تطبعه الوكالة.',
      },
      {
        title: 'جمع كل المستندات في ملف PDF واحد',
        body: 'تجميع بطاقة الهوية وكشوف الرواتب ومستخرج الملاحقات والشهادات بالترتيب المتوقع، في مستند واحد.',
      },
      {
        title: 'إخفاء ما لم يُطلب',
        body: 'إزالة رقم AVS أو عنوان أو مبلغ لا يخص الوكالة من الملف الناتج، لا تغطيته.',
      },
      {
        title: 'جعل الملف دون الحد المعلن',
        body: 'تقليل الحجم بمستوى الجودة المختار، حتى يقع دون الحجم الأقصى المفروض بالبريد الإلكتروني.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'لا يتحقق VellumPDF من أن ملفك يحتوي على كل المستندات التي تطلبها الوكالة، ولا يملأ أي نموذج نيابةً عنك. ولا يحتفظ بشيء: أغلق علامة التبويب دون تنزيل النتيجة فلا يبقى منها شيء. وهذا ثمن المعالجة المحلية — وهو بالضبط ما يضمن ألّا تنام نسخة من بطاقة هويتك على خادم شخص آخر.',
    },
    final: {
      badge: 'للتمرير',
      title: 'الشقة الشاغرة لا تبقى كذلك طويلًا.',
      body: 'لا يترك سوق السكن وقتًا لإعادة إعداد ملف. فإذا جنّبك VellumPDF إرسال ملف غير مقروء أو مرفوض، فأنفع ما تفعله أن تحدّث به من يعدّون الملف نفسه. والموقع مجاني للجميع وسيبقى كذلك: لا حساب يجب إنشاؤه، ولا تطبيق يجب تثبيته، ولا نسخة مدفوعة تفتح أداة.',
      ctaPrimary: 'تجميع ملف الطلب',
      ctaSecondary: 'لماذا هذا ممكن',
    },
    mesh: {
      pre: 'VellumPDF بالتفصيل: راجع',
      privacyLabel: 'صفحة الخصوصية',
      mid: '، أو حالة',
      otherLabel: 'المترشحات والمترشحين',
    },
  },
  th: {
    eyebrow: 'สำหรับแฟ้มสมัครเช่าที่พัก',
    title: 'แฟ้มสมัครเช่าเตรียมครั้งเดียว ส่งได้สิบครั้ง',
    intro:
      'ในสวิตเซอร์แลนด์ แฟ้มสมัครเช่าชุดเดียวกันมักถูกส่งไปยังบริษัทจัดการอสังหาริมทรัพย์หลายแห่งภายในไม่กี่วัน ประกอบด้วยบัตรประจำตัว สลิปเงินเดือน หนังสือรับรองจากทะเบียนการบังคับคดีหนี้ และบางครั้งหนังสือรับรองจากนายจ้าง เอกสารเหล่านี้ละเอียดอ่อน ต้องรวมอยู่ใน PDF ไฟล์เดียวที่มีขนาดตามกำหนด และควรเตรียมครั้งเดียวแทนที่จะทำใหม่ทุกครั้งที่ส่ง สามช่วงเวลาจริงที่จัดการได้ในเบราว์เซอร์ เอกสารของคุณไม่ถูกส่งไปที่ไหน เครื่องมือ “จัดทำแฟ้มเอกสาร” เริ่มจากรายการที่บริษัทจัดการอสังหาริมทรัพย์ขอ และให้ PDF ไฟล์เดียว พร้อมหน้าปก สารบัญ เลขหน้า รูปถ่ายที่ทำความสะอาดแล้ว และขนาดที่ปรับแล้ว',
    momentsEyebrow: 'สามช่วงของแฟ้ม',
    momentsTitle: 'สิ่งที่ติดขัดก่อนส่ง ทีละบริษัท',
    moments: [
      {
        title: 'บัตรประจำตัวที่ถ่ายเอียง',
        body: 'วางบนโต๊ะในครัว บัตรประจำตัวออกมาเอียง มีแสงสะท้อนบนชิป และพื้นหลังที่กลืนขอบ บริษัทที่ได้รับแฟ้มสี่สิบฉบับสำหรับห้องเดียวจะไม่เสียเวลากับแฟ้มนั้น สแกนด้วยกล้องโทรศัพท์ ปรับภาพให้ตรง และทำให้พื้นหลังสว่างขึ้น แทนที่จะถ่ายใหม่สิบครั้ง',
      },
      {
        title: '“PDF ไฟล์เดียว ขนาดไม่เกิน X MB”',
        body: 'บางบริษัทเขียนไว้ชัดเจนในประกาศหรืออีเมลตอบกลับ ไฟล์เดียว ไม่ใช่ไฟล์แนบแยกห้าไฟล์ รวมบัตรประจำตัว สลิปเงินเดือน และหนังสือรับรองตามลำดับที่คาดหวัง แล้วบีบอัดทั้งชุดหากน้ำหนักเกินขีดจำกัดที่ประกาศ ขนาดวัดจากไฟล์ที่สร้างจริง',
      },
      {
        title: 'สลิปเงินเดือนสามเดือน ทั้งที่บรรทัดเดียวก็พอ',
        body: 'สลิปเงินเดือนระบุรายได้ แต่ก็มีเลข AVS ที่อยู่ และบางครั้งเงินชดเชยที่ไม่เกี่ยวกับใครนอกจากนายจ้าง เรามักส่งไปทั้งอย่างนั้นด้วยความเคยชิน การปกปิดข้อมูลลบบรรทัดเหล่านี้ออกจากไฟล์ที่สร้างขึ้นจริง แทนที่จะปิดทับด้วยสี่เหลี่ยมสีดำที่การคัดลอกแล้ววางเพียงครั้งเดียวก็ทะลุได้',
      },
    ],
    change: {
      heading: 'ทำไมจึงฟรี และทำไมจึงสำคัญที่นี่',
      body: 'ชุดเครื่องมือ PDF ออนไลน์ส่งไฟล์ของคุณไปยังเซิร์ฟเวอร์ของตน การคำนวณนี้มีต้นทุน พวกเขาจึงจำกัดการใช้ ได้แก่ ไม่กี่ไฟล์ต่อวัน ลายน้ำ บัญชีที่ต้องสร้าง และท้ายที่สุดคือค่าสมาชิก VellumPDF คำนวณบนอุปกรณ์ของคุณ ไม่มีเซิร์ฟเวอร์ที่ต้องจ่ายค่าใช้จ่าย จึงไม่มีอะไรต้องจำกัด ไม่มีโควตา ไม่มีบัญชี ไม่มีลายน้ำ สำหรับแฟ้มที่มีบัตรประจำตัวและเอกสารทางการเงิน เรื่องนี้สำคัญกว่าที่อื่น เพราะไม่มีสิ่งใดถูกส่งผ่าน จึงไม่มีอะไรต้องลบภายหลัง ทั้งที่นี่และที่บุคคลที่สาม',
    },
    gestesEyebrow: 'หกงานที่มีประโยชน์',
    gestesTitle: 'สิ่งที่คุณจะได้ทำจริง',
    gestes: [
      {
        title: 'ถ่ายภาพเอกสารด้วยโทรศัพท์',
        body: 'ใช้กล้องของเบราว์เซอร์ถ่ายบัตรประจำตัวหรือหนังสือรับรอง โดยไม่ต้องติดตั้งแอปพลิเคชัน',
      },
      {
        title: 'ปรับหน้าที่สแกนเอียงให้ตรง',
        body: 'ปรับเอกสารที่ถ่ายเอียงให้ตั้งตรง ทีละหนึ่งในสี่รอบ',
      },
      {
        title: 'ทำความสะอาดภาพสแกนที่เบลอหรือเทา',
        body: 'ทำให้พื้นหลังขาวขึ้นและเพิ่มคอนทราสต์ของเอกสารที่สแกน เพื่อให้ยังอ่านได้เมื่อบริษัทพิมพ์ออกมา',
      },
      {
        title: 'รวมเอกสารทั้งหมดเป็น PDF เดียว',
        body: 'ประกอบบัตรประจำตัว สลิปเงินเดือน หนังสือรับรองจากทะเบียนการบังคับคดี และหนังสือรับรองตามลำดับที่คาดหวัง เป็นเอกสารเดียว',
      },
      {
        title: 'ปกปิดสิ่งที่ไม่ได้ขอ',
        body: 'ลบเลข AVS ที่อยู่ หรือจำนวนเงินที่ไม่เกี่ยวกับบริษัทออกจากไฟล์ที่สร้างขึ้นจริง ไม่ใช่เพียงปิดทับ',
      },
      {
        title: 'ทำให้แฟ้มอยู่ใต้ขีดจำกัดที่ประกาศ',
        body: 'ลดน้ำหนักตามระดับคุณภาพที่เลือก จนต่ำกว่าขนาดสูงสุดที่กำหนดทางอีเมล',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่ตรวจว่าแฟ้มของคุณมีเอกสารครบตามที่บริษัทกำหนด และไม่กรอกแบบฟอร์มใดแทนคุณ ไม่เก็บสิ่งใดไว้ หากปิดแท็บโดยไม่ได้ดาวน์โหลดผลลัพธ์ ก็ไม่เหลืออะไร นี่คือราคาของการประมวลผลในเครื่อง และเป็นสิ่งที่รับประกันว่าไม่มีสำเนาบัตรประจำตัวของคุณนอนอยู่บนเซิร์ฟเวอร์ของคนอื่น',
    },
    final: {
      badge: 'ช่วยบอกต่อ',
      title: 'ห้องที่ว่างอยู่ ไม่ว่างอยู่นาน',
      body: 'ตลาดที่พักไม่เหลือเวลาให้ทำแฟ้มใหม่ หาก VellumPDF ช่วยคุณให้พ้นจากการส่งไฟล์ที่อ่านไม่ออกหรือถูกปฏิเสธ สิ่งที่มีประโยชน์ที่สุดคือบอกคนที่เตรียมแฟ้มเดียวกัน เว็บไซต์ฟรีสำหรับทุกคนและจะฟรีต่อไป ไม่ต้องสร้างบัญชี ไม่ต้องติดตั้งแอปพลิเคชัน และไม่มีเวอร์ชันเสียเงินที่ปลดล็อกเครื่องมือ',
      ctaPrimary: 'จัดทำแฟ้มของฉัน',
      ctaSecondary: 'ทำไมจึงเป็นไปได้',
    },
    mesh: {
      pre: 'VellumPDF โดยละเอียด: ดู',
      privacyLabel: 'หน้าความเป็นส่วนตัว',
      mid: ' ของเรา หรือกรณีของ',
      otherLabel: 'ผู้สมัคร',
    },
  },
  ja: {
    eyebrow: '賃貸の申込書類のために',
    title: '賃貸の申込書類は、1回作って、10回送るものです。',
    intro:
      'スイスでは、同じ賃貸の申込書類を、数日のうちに複数の不動産会社に送ります。身分証明書、給与明細、債権回収登録簿の証明書（債務の有無）、ときには雇用主の証明書。これらの書類は機密性が高く、決まったサイズ以下の1つのPDFに収める必要があり、送るたびに作り直すより、一度ですべて準備しておく価値があります。ブラウザー上で解決できる、3つの具体的な場面です。書類は、どこにも行きません。「書類一式を作成」ツールは、不動産会社が求める一覧から始めて、1つのPDFを返します。表紙、目次、番号付け、きれいに整えた写真、調整されたサイズが揃います。',
    momentsEyebrow: '書類一式の3つの場面',
    momentsTitle: '送る前に引っかかること。不動産会社ごとに。',
    moments: [
      {
        title: '傾いて撮影された身分証明書',
        body: '台所のテーブルに置いて撮ると、書類は斜めになり、ICチップの上に反射が映り、背景が縁にはみ出します。1つの物件に40件の書類一式が届く不動産会社は、そんな書類には、時間をかけません。スマートフォンのカメラでスキャンし、画像の傾きを直し、背景を明るくしてください。写真を10回撮り直す必要はありません。',
      },
      {
        title: '「PDFは1つだけで、最大でX MBまで」',
        body: '一部の不動産会社は、募集の案内や返信メールで、はっきりこう書いています。5つの別々の添付ではなく、1つのファイルです。身分証明書、給与明細、証明書を、期待される順序でまとめ、重さが示された上限を超えるなら、全体を圧縮してください。サイズは、実際に作成されたファイルで測定されます。',
      },
      {
        title: '給与明細3か月分。1行で足りたのに',
        body: '給与明細は、収入を示しますが、AVS番号（スイスの社会保険番号）、住所、ときには雇用主にしか関係のない手当も示します。それでも、習慣で、そのまま送られます。墨消しは、それらの行を、作成されたファイルから本当に取り除きます。黒い四角形で覆っただけでは、コピーして貼り付けるだけで、中身が見えてしまいます。',
      },
    ],
    change: {
      heading: 'なぜ無料なのか、そしてここでそれが重要なのはなぜか',
      body: 'オンラインのPDFサービスは、ファイルを自社のサーバーに送ります。その計算には費用がかかるため、利用を制限します。1日に使えるファイル数が少ない、透かしが入る、アカウントを作る必要がある、最後に購読をすすめられる、といった形です。VellumPDFは、お使いのデバイス上で計算します。資金を要するサーバーがないので、制限するものもありません。割り当てもアカウントも透かしもありません。身分証明書と財務書類を含む書類一式にとって、これは、ほかの場合より重要です。何も通らないので、あとで消すべきものも、ここにも第三者のもとにも、残りません。',
    },
    gestesEyebrow: '役に立つ6つの操作',
    gestesTitle: '実際に行うこと。',
    gestes: [
      {
        title: 'スマートフォンで書類を撮影する',
        body: 'アプリをインストールせずに、ブラウザーのカメラで、身分証明書や証明書類を取り込みます。',
      },
      {
        title: '傾いたスキャンのページをまっすぐにする',
        body: '斜めに撮影した書類を、90度単位で、まっすぐに直します。',
      },
      {
        title: 'ぼやけた、または灰色がかったスキャンをきれいにする',
        body: '不動産会社が印刷したあとも読めるように、スキャンした書類の背景を明るくし、コントラストを強めます。',
      },
      {
        title: 'すべての書類を1つのPDFにまとめる',
        body: '身分証明書、給与明細、債権回収登録簿の証明書、各種証明書を、期待される順序で、1つのドキュメントにつなげます。',
      },
      {
        title: '求められていないものを隠す',
        body: '不動産会社に関係のないAVS番号、住所、金額を、覆うのではなく、作成されたファイルから取り除きます。',
      },
      {
        title: '書類一式を、示された上限以下に収める',
        body: 'メール送信で課される最大サイズを下回るまで、選んだ画質レベルでサイズを小さくします。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、不動産会社が求める書類がすべて、書類一式に含まれているかを確認することも、あなたに代わってフォームに記入することもしません。何も保管しません。結果をダウンロードせずにタブを閉じれば、何も残りません。これがローカル処理の代償であり、まさに、あなたの身分証明書の写しが、他人のサーバーに置かれたままにならない保証です。',
    },
    final: {
      badge: 'ほかの人にも伝えるために',
      title: '空いている物件は、長くは空いていません。',
      body: '不動産市場には、書類一式を作り直す時間がありません。VellumPDFが、読めないファイルや拒否されるファイルを送らずに済む助けになったなら、同じ書類一式を準備している人に、そのことを伝えるのが、いちばん役に立ちます。サイトは、すべての人に無料で、これからもそうです。アカウントの作成も、アプリのインストールも、ツールを解除する有料版もありません。',
      ctaPrimary: '自分の書類一式を作成',
      ctaSecondary: 'どうして可能なのか',
    },
    mesh: {
      pre: 'VellumPDFについて詳しくは、',
      privacyLabel: 'プライバシーのページ',
      mid: 'または',
      otherLabel: '応募者向けのページ',
    },
  },
  uk: {
    eyebrow: 'Для досьє на оренду',
    title: 'Досьє на оренду готують один раз, а надсилають десять.',
    intro:
      'У Швейцарії те саме досьє на оренду надсилають кільком агентствам нерухомості за кілька днів: посвідчення особи, розрахункові листки, довідка з реєстру стягнень (виконавчих проваджень), іноді довідка від роботодавця. Ці документи чутливі, мають вміститися в один PDF нижче за точний розмір, і їх варто підготувати раз і назавжди, а не збирати заново під час кожного надсилання. Три конкретні моменти, які вирішуються в браузері: Ваші документи нікуди не потрапляють. Інструмент «Зібрати досьє» виходить зі списку, який просить агентство нерухомості, і повертає один PDF: титульна сторінка, зміст, нумерація, чисті фотографії та підігнаний розмір.',
    momentsEyebrow: 'Три моменти досьє',
    momentsTitle: 'Що заважає перед надсиланням, агентство за агентством.',
    moments: [
      {
        title: 'Посвідчення особи, сфотографоване криво',
        body: 'Покладене на кухонний стіл, посвідчення виходить нахиленим, з відблиском на чипі та тлом, що заходить на краї. Агентство, яке отримує сорок досьє на одну квартиру, не затримується на такому. Відскануйте його камерою телефона, вирівняйте зображення та освітліть тло, замість того щоб десять разів перезнімати.',
      },
      {
        title: '«Один PDF, будь ласка, і не більше X МБ»',
        body: 'Деякі агентства чітко пишуть про це в оголошенні чи у відповідному листі: один файл, а не пʼять окремих вкладень. Зберіть посвідчення особи, розрахункові листки та декларації в очікуваному порядку, а потім стисніть увесь набір, якщо розмір перевищує вказаний ліміт: розмір вимірюється на фактично створеному файлі.',
      },
      {
        title: 'Три місяці розрахункових листків, а вистачило б одного рядка',
        body: 'Розрахунковий листок указує дохід, але й номер AVS (швейцарське соціальне страхування), адресу, іноді виплати, що стосуються лише роботодавця. Його надсилають усе одно, за звичкою. Приховування справді видаляє ці рядки зі створеного файлу, а не закриває їх чорним прямокутником, який розкриває просте копіювання та вставлення.',
      },
    ],
    change: {
      heading: 'Чому це безкоштовно і чому тут це особливо важливо',
      body: 'Онлайн-набори PDF-інструментів надсилають Ваші файли на свої сервери: ці обчислення коштують грошей, тож вони їх нормують: кілька файлів на день, водяний знак, обліковий запис, який треба створити, підписка наприкінці. VellumPDF обчислює на Вашому пристрої. Немає сервера, який треба фінансувати, отже, нічого нормувати: без квоти, без облікового запису, без водяного знака. Для досьє, що містить посвідчення особи та фінансові документи, це важливіше, ніж в інших випадках: нічого не передається, отже, потім нічого видаляти, ні тут, ні в третіх сторін.',
    },
    gestesEyebrow: 'Шість корисних дій',
    gestesTitle: 'Що Ви справді робитимете.',
    gestes: [
      {
        title: 'Сфотографувати документ телефоном',
        body: 'Використати камеру браузера, щоб зафіксувати посвідчення особи чи декларацію, нічого не встановлюючи.',
      },
      {
        title: 'Вирівняти криво відскановану сторінку',
        body: 'Виправити документ, сфотографований під кутом, по чверті оберту за раз.',
      },
      {
        title: 'Очистити розмитий або сіруватий скан',
        body: 'Освітлити тло та підсилити контраст відсканованого документа, щоб він залишався читабельним після друку в агентстві нерухомості.',
      },
      {
        title: 'Зібрати всі документи в один PDF',
        body: 'Скласти посвідчення особи, розрахункові листки, довідку про стягнення та декларації в очікуваному порядку в один документ.',
      },
      {
        title: 'Приховати те, чого не просили',
        body: 'Видалити зі створеного файлу номер AVS, адресу чи суму, що не стосується агентства нерухомості, а не закривати їх.',
      },
      {
        title: 'Вмістити досьє нижче вказаного ліміту',
        body: 'Зменшити розмір до обраного рівня якості, доки він не стане нижчим за максимальний розмір, установлений для надсилання електронною поштою.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF не перевіряє, чи Ваше досьє містить усі документи, яких вимагає агентство нерухомості, і не заповнює жодної форми замість Вас. Він нічого не зберігає: закрийте вкладку, не завантаживши результат, і нічого не залишиться. Це ціна локальної обробки, і саме вона гарантує, що жодна копія Вашого посвідчення особи не лежатиме на чужому сервері.',
    },
    final: {
      badge: 'Щоб передати далі',
      title: 'Вільна квартира не залишається вільною надовго.',
      body: 'Ринок нерухомості не дає часу перероблювати досьє. Якщо VellumPDF уберіг Вас від надсилання нечитабельного чи відхиленого файлу, найкорисніше — розповісти про це тим, хто готує таке саме досьє. Сайт безкоштовний для всіх і залишиться таким: без облікового запису, який треба створювати, без застосунку, який треба встановлювати, без платної версії, що відкриває якийсь інструмент.',
      ctaPrimary: 'Зібрати моє досьє',
      ctaSecondary: 'Чому це можливо',
    },
    mesh: {
      pre: 'VellumPDF докладно: перегляньте нашу',
      privacyLabel: 'сторінку конфіденційності',
      mid: ', або випадок',
      otherLabel: 'кандидатів і кандидаток',
    },
  },
  ko: {
    eyebrow: '임대 신청 서류를 위해',
    title: '임대 신청 서류는 한 번 준비하고 열 번 보냅니다.',
    intro:
      '스위스에서는 같은 임대 신청 서류를 며칠 사이에 여러 부동산 업체에 보냅니다: 신분증, 급여명세서, 채무 집행 등록부 발급 증명서, 때로는 고용주의 확인서까지 들어갑니다. 이 서류들은 민감하고, 정해진 용량 이하의 PDF 하나에 들어가야 하며, 보낼 때마다 다시 만드는 대신 한 번에 잘 준비해 두는 편이 낫습니다. 브라우저에서 해결하는 구체적인 세 가지 순간이며, 서류는 어디로도 가지 않습니다. 「제출 서류 묶음 만들기」 도구는 부동산 업체가 요청한 목록에서 출발하여 PDF 하나를 돌려줍니다. 표지, 목차, 번호, 깔끔한 사진, 맞춰진 용량이 포함됩니다.',
    momentsEyebrow: '서류의 세 순간',
    momentsTitle: '업체마다 보내기 전에 걸리는 것.',
    moments: [
      {
        title: '비뚤게 찍힌 신분증 사진',
        body: '부엌 식탁에 기대어 찍으면 신분증이 기울고, 칩 위에 반사가 생기고, 배경이 가장자리를 침범합니다. 아파트 한 채에 서류 마흔 건을 받는 부동산 업체는 그런 서류에 오래 머무르지 않습니다. 사진을 열 번 다시 찍는 대신 휴대폰 카메라로 스캔하고, 이미지를 바로잡고, 배경을 밝게 하세요.',
      },
      {
        title: '「PDF 하나로, 최대 X MB로 보내 주세요」',
        body: '일부 부동산 업체는 공고나 답장 메일에서 이를 분명히 밝힙니다. 첨부 파일 다섯 개가 아니라 파일 하나여야 합니다. 신분증, 급여명세서, 확인서를 기대하는 순서대로 모은 뒤, 용량이 안내된 제한을 넘으면 전체를 압축하세요. 용량은 실제로 만들어진 파일에서 측정합니다.',
      },
      {
        title: '3개월 치 급여명세서, 한 줄이면 충분했습니다',
        body: '급여명세서에는 소득뿐 아니라 AVS 번호(스위스 사회보장 번호), 주소, 때로는 고용주에게만 관련된 수당도 나와 있습니다. 습관적으로 그대로 보내게 됩니다. 가리기는 이런 줄을 생성된 파일에서 실제로 제거합니다. 위에 검은 사각형을 올려 두면 복사하여 붙여넣기만으로 드러납니다.',
      },
    ],
    change: {
      heading: '왜 무료인지, 그리고 여기서 왜 중요한지',
      body: '온라인 PDF 도구는 파일을 자신들의 서버로 보냅니다. 그 계산에는 비용이 들기 때문에 하루에 처리할 수 있는 파일 수 제한, 워터마크, 만들어야 하는 계정, 마지막의 구독 같은 방식으로 이를 제한합니다. VellumPDF는 사용자의 기기에서 계산합니다. 비용을 대야 할 서버가 없으니 제한할 것도 없습니다: 할당량도, 계정도, 워터마크도 없습니다. 신분증과 재무 서류가 들어 있는 서류에서는 이것이 다른 경우보다 더 중요합니다. 아무것도 오가지 않으므로 나중에 이곳에서든 제3자에게서든 지울 것도 남지 않습니다.',
    },
    gestesEyebrow: '유용한 여섯 가지 작업',
    gestesTitle: '실제로 하게 될 일.',
    gestes: [
      {
        title: '휴대폰으로 서류 촬영하기',
        body: '아무 앱도 설치하지 않고 브라우저의 카메라로 신분증이나 확인서를 촬영하세요.',
      },
      {
        title: '비뚤게 스캔된 페이지 바로잡기',
        body: '비스듬하게 찍은 서류를 한 번에 90도씩 돌려 바르게 맞추세요.',
      },
      {
        title: '흐리거나 회색빛이 도는 스캔본 정리하기',
        body: '부동산 업체가 인쇄한 뒤에도 읽을 수 있도록 스캔한 서류의 배경을 밝게 하고 대비를 높이세요.',
      },
      {
        title: '모든 서류를 PDF 하나로 모으기',
        body: '신분증, 급여명세서, 채무 집행 증명서, 확인서를 기대하는 순서대로 문서 하나로 병합하세요.',
      },
      {
        title: '요청하지 않은 내용 가리기',
        body: '부동산 업체와 관련 없는 AVS 번호, 주소, 금액을 덮어씌우는 대신 생성된 파일에서 제거하세요.',
      },
      {
        title: '서류를 안내된 제한 이하로 맞추기',
        body: '이메일 전송에 정해진 최대 용량 이하가 될 때까지 선택한 화질 수준으로 용량을 줄이세요.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 서류에 부동산 업체가 요구한 모든 서류가 들어 있는지 확인하지 않고, 대신 어떤 양식도 작성해 주지 않습니다. 아무것도 저장하지 않습니다. 결과를 내려받지 않고 탭을 닫으면 아무것도 남지 않습니다. 이것이 로컬 처리의 대가이며, 바로 그 덕분에 신분증 사본이 다른 사람의 서버에 남아 있지 않습니다.',
    },
    final: {
      badge: '전하기',
      title: '비어 있는 아파트는 오래 비어 있지 않습니다.',
      body: '부동산 시장은 서류를 다시 만들 시간을 주지 않습니다. VellumPDF 덕분에 읽을 수 없거나 거부될 파일을 보내는 일을 피했다면, 같은 서류를 준비하는 사람들에게 알려 주시는 것이 가장 큰 도움입니다. 이 사이트는 모두에게 무료이며 앞으로도 그렇습니다. 만들어야 하는 계정도, 설치할 앱도, 도구를 잠금 해제하는 유료 버전도 없습니다.',
      ctaPrimary: '내 서류 묶음 만들기',
      ctaSecondary: '왜 가능한가',
    },
    mesh: {
      pre: 'VellumPDF 자세히 보기:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는 사례:',
      otherLabel: '지원자',
    },
  },
  ru: {
    eyebrow: 'Для досье на аренду жилья',
    title: 'Досье на аренду готовится один раз, а уходит десять раз.',
    intro:
      'В Швейцарии одно и то же досье на аренду уходит в несколько агентств недвижимости за несколько дней: документ, удостоверяющий личность, расчётные листки, выписка из реестра взысканий, иногда справка от работодателя. Эти документы чувствительны, должны уместиться в один PDF определённого размера и готовятся раз и навсегда, а не при каждой отправке. Три конкретных момента, которые решаются в браузере — ваши документы никуда не уходят. Инструмент «Собрать досье» исходит из списка, которого требует агентство, и выдаёт один PDF: титульный лист, оглавление, нумерация страниц, очищенные фотографии и подогнанный размер.',
    momentsEyebrow: 'Три момента досье',
    momentsTitle: 'Что мешает перед отправкой, агентство за агентством.',
    moments: [
      {
        title: 'Документ, удостоверяющий личность, сфотографирован криво',
        body: 'Положенная на кухонный стол карта получается наклонённой, с бликом на чипе и фоном, который съедает края. Агентство, получающее сорок досье на одну квартиру, не станет задерживаться на этом. Отсканируйте её камерой телефона, выровняйте изображение и осветлите фон, вместо того чтобы переснимать фото десять раз.',
      },
      {
        title: '«Один PDF, пожалуйста, и не более X МБ»',
        body: 'Некоторые агентства пишут это чёрным по белому в объявлении или в ответном письме: один файл, а не пять отдельных вложений. Объедините документ, удостоверяющий личность, расчётные листки и справки в ожидаемом порядке, а затем сожмите всё, если вес превышает объявленный лимит, — размер измеряется на реально созданном файле.',
      },
      {
        title: 'Три месяца расчётных листков, а хватило бы одной строки',
        body: 'В расчётном листке указан доход, но также номер AVS, адрес, иногда выплаты, которые не касаются никого, кроме работодателя. Его отправляют как есть, по привычке. Скрытие данных по-настоящему удаляет эти строки из созданного файла, а не закрывает их чёрным прямоугольником, который пробивается простым копированием.',
      },
    ],
    change: {
      heading: 'Почему это бесплатно и почему здесь это важно',
      body: 'Онлайн-сервисы для PDF отправляют ваши файлы на свои серверы: эти вычисления стоят им денег, поэтому они их нормируют — несколько файлов в день, водяной знак, аккаунт, который нужно создать, и в конце подписка. VellumPDF считает на вашем устройстве. Нет сервера, который нужно оплачивать, а значит, нечего нормировать: ни квоты, ни аккаунта, ни водяного знака. Для досье, в котором есть документ, удостоверяющий личность, и финансовые документы, это важнее, чем где-либо: ничего не передаётся, а значит, потом нечего удалять — ни здесь, ни у третьей стороны.',
    },
    gestesEyebrow: 'Шесть полезных действий',
    gestesTitle: 'Что вы будете делать на самом деле.',
    gestes: [
      {
        title: 'Сфотографировать документ телефоном',
        body: 'Использовать камеру браузера, чтобы снять документ, удостоверяющий личность, или справку, без установки приложения.',
      },
      {
        title: 'Выровнять криво отсканированную страницу',
        body: 'Вернуть в нормальное положение документ, сфотографированный под углом, — на четверть оборота за раз.',
      },
      {
        title: 'Очистить размытый или серый скан',
        body: 'Осветлить фон и усилить контраст отсканированного документа, чтобы он оставался читаемым после печати в агентстве.',
      },
      {
        title: 'Собрать все документы в один PDF',
        body: 'Объединить документ, удостоверяющий личность, расчётные листки, выписку из реестра взысканий и справки в ожидаемом порядке в один документ.',
      },
      {
        title: 'Скрыть то, что не запрашивалось',
        body: 'Убрать из созданного файла номер AVS, адрес или сумму, которые не касаются агентства, а не закрыть их.',
      },
      {
        title: 'Уместить досье в объявленный лимит',
        body: 'Уменьшить вес до выбранного уровня качества, пока не уложитесь в максимальный размер, указанный в письме.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF не проверяет, что в вашем досье есть все документы, требуемые агентством, и не заполняет за вас никаких форм. Он ничего не хранит: закройте вкладку, не скачав результат, — и ничего не останется. Это цена локальной обработки — и именно это гарантирует, что никакая копия вашего документа, удостоверяющего личность, не лежит на чужом сервере.',
    },
    final: {
      badge: 'Передайте дальше',
      title: 'Свободная квартира долго свободной не остаётся.',
      body: 'Рынок жилья не оставляет времени переделывать досье. Если VellumPDF избавил вас от отправки нечитаемого или отклонённого файла, самое полезное — рассказать о нём тем, кто готовит такое же досье. Сайт бесплатен для всех и останется таким: не нужно создавать аккаунт, устанавливать приложение, и нет платной версии, которая открывает какой-то инструмент.',
      ctaPrimary: 'Собрать моё досье',
      ctaSecondary: 'Почему это возможно',
    },
    mesh: {
      pre: 'VellumPDF подробнее: посмотрите нашу',
      privacyLabel: 'страницу о конфиденциальности',
      mid: ', или случай',
      otherLabel: 'кандидатов',
    },
  },
  zh: {
    eyebrow: '面向租房材料',
    title: '一份租房材料只需准备一次，却要发出十次。',
    intro:
      '在瑞士，同一份租房材料，几天之内就会发给好几家房产中介：身份证件、工资单、强制执行登记册摘录，有时还有雇主的证明。这些材料很敏感，必须放在一个 PDF 里，大小要符合精确的要求，并且应该一次性准备好，而不是每次发送时都重来一遍。三个具体的环节，都在浏览器中解决——您的文档哪里也不去。“整理材料包”工具以房产中介要求的清单为起点，输出一个 PDF：封面、目录、页码、清理过的照片，以及调整好的大小。',
    momentsEyebrow: '材料的三个环节',
    momentsTitle: '发送之前卡住的地方，一家中介接着一家中介。',
    moments: [
      {
        title: '拍歪了的身份证件',
        body: '放在厨房的桌子上拍，身份证会拍得倾斜，芯片处有反光，背景还吞掉了边缘。一家为一套公寓收到四十份材料的中介，不会在这一份上多费时间。请用手机的相机来扫描它，把图像摆正，并把背景调亮，而不是把照片重拍十遍。',
      },
      {
        title: '“请只提供一个 PDF，且不超过 X MB”',
        body: '有些中介会在广告或回复邮件里白纸黑字地写明：一个文件，而不是五份单独的附件。请按预期的顺序，把身份证件、工资单和证明合并起来，如果体积超出所公布的限制，再对整体进行压缩——大小是按实际生成的文件测量的。',
      },
      {
        title: '三个月的工资单，其实一行就够了',
        body: '一张工资单上写着收入，但也有瑞士社保号（AVS）、地址，有时还有一些除了雇主之外与任何人无关的补贴。出于习惯，人们会原样转交。涂黑会真正把这些行从生成的文件中删除，而不是盖上一个黑色矩形——一次复制粘贴就能把它戳穿。',
      },
    ],
    change: {
      heading: '为什么它免费，又为什么在这里尤其重要',
      body: '在线 PDF 套件会把您的文件发送到它们的服务器：这些计算要花它们的钱，所以它们要限量供应——每天几个文件、一个水印、一个需要创建的账号、最后还有一个订阅。VellumPDF 在您的设备上计算。没有服务器需要出钱，也就没有什么需要限量：没有配额，没有账号，没有水印。对于一份包含身份证件和财务文档的材料来说，这一点比别处更为重要：什么都没有经过任何地方，因此之后也没有什么需要删除，不管是在这里，还是在第三方那里。',
    },
    gestesEyebrow: '六项实用操作',
    gestesTitle: '您真正会做的事。',
    gestes: [
      {
        title: '用手机拍摄一份材料',
        body: '使用浏览器的相机，拍下一份身份证件或证明，无需安装任何应用。',
      },
      {
        title: '摆正扫描歪斜的页面',
        body: '把拍歪了的材料摆正，每次转四分之一圈。',
      },
      {
        title: '清理模糊或发灰的扫描件',
        body: '把扫描材料的背景变白，并增强对比度，使它在中介打印出来之后仍然清晰可读。',
      },
      {
        title: '把所有材料合并为一个 PDF',
        body: '按预期的顺序，把身份证件、工资单、强制执行登记册摘录和证明组装成一个文档。',
      },
      {
        title: '遮盖未要求提供的内容',
        body: '把与中介无关的瑞士社保号（AVS）、地址或金额，从生成的文件中去除，而不是盖住它。',
      },
      {
        title: '让材料控制在所公布的限制之内',
        body: '按所选的质量级别缩小体积，直到低于邮件中规定的最大大小。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 不会核对您的材料是否包含房产中介所要求的全部材料，也不会替您填写任何表格。它不保存任何东西：如果您没有下载结果就关闭了标签页，就什么也不会留下。这是本地处理的代价——而这恰恰保证了，您的身份证件没有任何副本留在别人的服务器上。',
    },
    final: {
      badge: '请传出去',
      title: '一套空着的公寓，不会空很久。',
      body: '住房市场不会给您重做材料的时间。如果 VellumPDF 帮您避免了发出一个无法阅读或被拒收的文件，最有用的做法就是告诉那些正在准备同样材料的人。本站对所有人免费，并将一直免费：无需创建账号，无需安装应用，也没有解锁某个工具的付费版本。',
      ctaPrimary: '整理我的材料包',
      ctaSecondary: '为什么能做到',
    },
    mesh: {
      pre: '详细了解 VellumPDF：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者了解',
      otherLabel: '申请人',
    },
  },
  pl: {
    eyebrow: 'Do dokumentacji najmu',
    title: 'Dokumentację najmu przygotowuje się raz, a wysyła dziesięć razy.',
    intro:
      'W Szwajcarii ta sama dokumentacja najmu jest wysyłana do kilku agencji nieruchomości w ciągu kilku dni: dowód tożsamości, odcinki wypłaty, wyciąg z rejestru postępowań egzekucyjnych (długów), czasem zaświadczenie od pracodawcy. Te dokumenty są wrażliwe, muszą zmieścić się w jednym pliku PDF poniżej określonego rozmiaru, i warto przygotować je raz na zawsze zamiast montować od nowa przy każdej wysyłce. Trzy konkretne sytuacje, rozwiązane w przeglądarce — Twoje dokumenty nigdzie nie trafiają. Narzędzie „Zmontuj dokumentację” wychodzi od listy wymaganej przez agencję nieruchomości i zwraca jeden plik PDF: strona tytułowa, spis treści, numeracja, czyste zdjęcia i dopasowany rozmiar.',
    momentsEyebrow: 'Trzy momenty dokumentacji',
    momentsTitle: 'Co się zacina przed wysyłką, agencja po agencji.',
    moments: [
      {
        title: 'Dowód tożsamości sfotografowany krzywo',
        body: 'Położony na kuchennym stole, dokument wychodzi przekrzywiony, z odblaskiem na chipie i tłem wchodzącym na krawędzie. Agencja nieruchomości, która otrzymuje czterdzieści dokumentacji na jedno mieszkanie, nie zatrzymuje się przy takiej. Zeskanuj go kamerą telefonu, wyprostuj obraz i rozjaśnij tło zamiast robić zdjęcie od nowa dziesięć razy.',
      },
      {
        title: '„Jeden plik PDF, proszę, maksymalnie X MB”',
        body: 'Niektóre agencje mówią to wprost w ogłoszeniu albo w mailu zwrotnym: jeden plik, a nie pięć osobnych załączników. Połącz dowód tożsamości, odcinki wypłaty i zaświadczenia w oczekiwanej kolejności, a potem skompresuj całość, jeśli waga przekracza wskazany limit — rozmiar jest mierzony na faktycznie wygenerowanym pliku.',
      },
      {
        title: 'Trzy miesiące odcinków wypłaty, jedna linijka by wystarczyła',
        body: 'Odcinek wypłaty wskazuje dochód, ale też numer AVS (szwajcarskie ubezpieczenie społeczne), adres, czasem odszkodowania dotyczące wyłącznie pracodawcy. Mimo to jest wysyłany w całości, z przyzwyczajenia. Zaczernienie naprawdę usuwa te linijki z wygenerowanego pliku, zamiast je zakrywać czarnym prostokątem, który zwykłe kopiuj-wklej wystarcza, by odsłonić.',
      },
    ],
    change: {
      heading: 'Dlaczego to jest darmowe i dlaczego to tu ma znaczenie',
      body: 'Pakiety PDF online wysyłają Twoje pliki na swoje serwery: te obliczenia kosztują pieniądze, więc je racjonują — kilka plików dziennie, znak wodny, konto do założenia, subskrypcja na koniec. VellumPDF liczy na Twoim urządzeniu. Nie ma serwera do finansowania, więc nie ma czego racjonować: bez limitu, bez konta, bez znaku wodnego. Dla dokumentacji zawierającej dowód tożsamości i dokumenty finansowe ma to większe znaczenie niż gdzie indziej: nic nie krąży, więc nie zostaje potem nic do usunięcia, ani tutaj, ani u osób trzecich.',
    },
    gestesEyebrow: 'Sześć przydatnych czynności',
    gestesTitle: 'Co naprawdę zrobisz.',
    gestes: [
      {
        title: 'Sfotografować dokument telefonem',
        body: 'Użyć kamery przeglądarki, aby uchwycić dowód tożsamości lub zaświadczenie, bez instalowania żadnej aplikacji.',
      },
      {
        title: 'Wyprostować przekrzywioną zeskanowaną stronę',
        body: 'Wyprostować dokument sfotografowany pod kątem, ćwierć obrotu po ćwierć obrotu.',
      },
      {
        title: 'Wyczyścić rozmazany lub szary skan',
        body: 'Rozjaśnić tło i wzmocnić kontrast zeskanowanego dokumentu, aby pozostał czytelny po wydrukowaniu przez agencję.',
      },
      {
        title: 'Zebrać wszystkie dokumenty w jednym pliku PDF',
        body: 'Ułożyć dowód tożsamości, odcinki wypłaty, wyciąg z rejestru postępowań egzekucyjnych i zaświadczenia w oczekiwanej kolejności, w jednym dokumencie.',
      },
      {
        title: 'Ukryć to, o co nie proszono',
        body: 'Usunąć z wygenerowanego pliku numer AVS, adres lub kwotę, które nie dotyczą agencji, zamiast je zakrywać.',
      },
      {
        title: 'Zmieścić dokumentację poniżej wskazanego limitu',
        body: 'Zmniejszyć wagę na wybranym poziomie jakości, aż zmieści się poniżej maksymalnego rozmiaru narzuconego do wysyłki mailem.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF nie sprawdza, czy Twoja dokumentacja zawiera wszystkie dokumenty wymagane przez agencję, i nie wypełnia za Ciebie żadnego formularza. Niczego nie zapisuje: zamknij kartę bez pobrania wyniku i nic nie zostaje. To jest cena lokalnego przetwarzania — i to właśnie ona gwarantuje, że żadna kopia Twojego dowodu tożsamości nie zostanie na czyimś serwerze.',
    },
    final: {
      badge: 'Do przekazania dalej',
      title: 'Wolne mieszkanie nie zostaje wolne na długo.',
      body: 'Rynek nieruchomości nie daje czasu na przerobienie dokumentacji. Jeśli VellumPDF pomógł Ci uniknąć wysłania nieczytelnego lub odrzuconego pliku, najbardziej przydatne jest opowiedzieć o tym komuś, kto przygotowuje tę samą dokumentację. Strona jest darmowa dla wszystkich i taka pozostanie: żadnego konta do założenia, żadnej aplikacji do zainstalowania, żadnej płatnej wersji odblokowującej narzędzie.',
      ctaPrimary: 'Zmontuj moją dokumentację',
      ctaSecondary: 'Dlaczego to możliwe',
    },
    mesh: {
      pre: 'VellumPDF w szczegółach: zobacz naszą',
      privacyLabel: 'stronę o prywatności',
      mid: ', albo przypadek',
      otherLabel: 'kandydatów i kandydatek',
    },
  },
  tr: {
    eyebrow: 'Bir kira dosyası için',
    title: 'Bir kira dosyası bir kez hazırlanır, on kez gönderilir.',
    intro:
      'İsviçre’de aynı kira dosyası birkaç gün içinde birden çok emlakçıya gönderilir: kimlik belgesi, maaş bordroları, icra kayıtları belgesi, bazen bir işveren beyanı. Bu belgeler hassastır, kesin bir boyutun altında tek bir PDF’e sığması gerekir ve her gönderimde yeniden birleştirmek yerine bir kez ve iyice hazırlamaya değer. Tarayıcıda çözülen üç somut an — belgeleriniz hiçbir yere gitmez. «Dosya oluştur» aracı, bir emlakçının istediği listeden yola çıkar ve tek bir PDF döndürür: kapak sayfası, içindekiler, numaralandırma, temizlenmiş fotoğraflar ve ayarlanmış boyut.',
    momentsEyebrow: 'Dosyanın üç anı',
    momentsTitle: 'Gönderimden önce ne takılıyor, emlakçı emlakçı.',
    moments: [
      {
        title: 'Eğik çekilmiş bir kimlik belgesi',
        body: 'Mutfak masasına dayanan belge eğik çıkar, çip üzerinde bir yansıma ve kenarları aşan bir arka planla. Bir daire için kırk dosya alan bir emlakçı buna vakit ayırmaz. Telefonun kamerasıyla tarayın, görüntüyü düzeltin ve fotoğrafı on kez çekmek yerine arka planı aydınlatın.',
      },
      {
        title: '«Tek bir PDF lütfen, en fazla X MB»',
        body: 'Bazı emlakçılar ilanda veya yanıt e-postasında bunu açıkça belirtir: beş ayrı ek değil, tek bir dosya. Kimlik belgesini, maaş bordrolarını ve beyanları beklenen sırayla birleştirin, ardından ağırlık belirtilen sınırı aşarsa bütünü sıkıştırın — boyut, gerçekten oluşturulan dosyada ölçülür.',
      },
      {
        title: 'Üç aylık maaş bordrosu, tek bir satır yeterdi',
        body: 'Bir maaş bordrosu geliri gösterir, ama aynı zamanda sosyal güvenlik numarasını, bir adresi, bazen yalnızca işvereni ilgilendiren tazminatları da gösterir. Yine de alışkanlıkla olduğu gibi gönderilir. Karartma, basit bir kopyala-yapıştırın ortaya çıkarmaya yeteceği siyah bir dikdörtgenle kapatmak yerine, bu satırları oluşturulan dosyadan gerçekten kaldırır.',
      },
    ],
    change: {
      heading: 'Neden ücretsiz, ve burada neden önemli',
      body: 'Çevrimiçi PDF paketleri dosyalarınızı kendi sunucularına gönderir: bu hesaplama para mal olur, bu yüzden onu kısıtlarlar — günde birkaç dosya, bir filigran, oluşturulacak bir hesap, sonunda bir abonelik. VellumPDF cihazınızda hesaplama yapar. Finanse edilecek bir sunucu yoktur, dolayısıyla kısıtlanacak hiçbir şey yoktur: kota yok, hesap yok, filigran yok. Bir kimlik belgesi ve mali belgeler içeren bir dosya için bu, diğer durumlardan daha önemlidir: hiçbir şey geçiş yapmaz, dolayısıyla sonradan silinecek hiçbir şey kalmaz, ne burada ne üçüncü taraflarla.',
    },
    gestesEyebrow: 'Altı yararlı işlem',
    gestesTitle: 'Gerçekte ne yapacaksınız.',
    gestes: [
      {
        title: 'Telefonla bir belge fotoğraflayın',
        body: 'Hiçbir uygulama kurmadan bir kimlik belgesini veya bir beyanı yakalamak için tarayıcının kamerasını kullanın.',
      },
      {
        title: 'Eğik taranmış bir sayfayı düzeltin',
        body: 'Açılı çekilmiş bir belgeyi, her seferinde çeyrek tur olmak üzere düzeltin.',
      },
      {
        title: 'Bulanık veya grimsi bir taramayı temizleyin',
        body: 'Emlakçı tarafından yazdırıldıktan sonra okunaklı kalması için taranmış bir belgenin arka planını aydınlatın ve kontrastını güçlendirin.',
      },
      {
        title: 'Tüm belgeleri tek bir PDF’te birleştirin',
        body: 'Kimlik belgesini, maaş bordrolarını, icra belgesini ve beyanları beklenen sırayla, tek bir belgede toplayın.',
      },
      {
        title: 'İstenmeyeni gizleyin',
        body: 'Emlakçıyı ilgilendirmeyen bir sosyal güvenlik numarasını, bir adresi veya bir tutarı, üzerini kapatmak yerine oluşturulan dosyadan kaldırın.',
      },
      {
        title: 'Dosyayı belirtilen sınırın altına sığdırın',
        body: 'E-posta ile gönderim için belirlenen azami boyutun altına inene kadar, seçilen kalite düzeyinde ağırlığı küçültün.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF, dosyanızın emlakçının istediği tüm belgeleri içerip içermediğini kontrol etmez ve sizin yerinize hiçbir formu doldurmaz. Hiçbir şeyi saklamaz: sonucu indirmeden sekmeyi kapatın, geriye hiçbir şey kalmaz. Bu, yerel işlemenin bedelidir — ve kimlik belgenizin hiçbir kopyasının başkasının sunucusunda beklemediğini garanti eden de tam olarak budur.',
    },
    final: {
      badge: 'Paylaşılacak',
      title: 'Boş bir daire uzun süre boş kalmaz.',
      body: 'Emlak piyasası bir dosyayı yeniden hazırlamaya zaman tanımaz. VellumPDF okunamayan veya reddedilen bir dosya göndermenizi engellediyse, en yararlısı bunu aynı dosyayı hazırlayanlarla paylaşmaktır. Site herkes için ücretsizdir ve öyle kalacaktır: oluşturulacak hesap yok, kurulacak uygulama yok, bir aracın kilidini açan ücretli bir sürüm yok.',
      ctaPrimary: 'Dosyamı oluştur',
      ctaSecondary: 'Bu neden mümkün',
    },
    mesh: {
      pre: 'Daha fazla bilgi için',
      privacyLabel: 'gizlilik sayfamıza',
      mid: ' veya',
      otherLabel: 'aday sayfasına bakın',
    },
  },
  id: {
    eyebrow: 'Untuk berkas sewa rumah',
    title: 'Berkas sewa disiapkan sekali dan dikirim sepuluh kali.',
    intro:
      'Di Swiss, berkas sewa yang sama dikirim ke beberapa agen properti dalam beberapa hari: dokumen identitas, slip gaji, surat keterangan bebas tunggakan (catatan utang), terkadang surat keterangan dari pemberi kerja. Dokumen-dokumen ini sensitif, perlu dimuat dalam satu PDF di bawah ukuran yang presisi, dan lebih baik disiapkan sekali untuk selamanya daripada disusun ulang setiap kali mengirim. Tiga momen konkret, diselesaikan di peramban — dokumen Anda tidak pergi ke mana pun. Alat «Susun berkas» memulai dari daftar yang diminta agen properti dan menghasilkan satu PDF: halaman sampul, daftar isi, penomoran, foto yang bersih, dan ukuran yang disesuaikan.',
    momentsEyebrow: 'Tiga momen berkas',
    momentsTitle: 'Apa yang macet sebelum pengiriman, dari satu agen properti ke agen properti berikutnya.',
    moments: [
      {
        title: 'Dokumen identitas yang difoto miring',
        body: 'Ditopang di atas meja dapur, dokumen keluar miring, dengan pantulan cahaya di atas chip dan latar yang melebar ke tepi. Agen properti yang menerima empat puluh berkas untuk satu apartemen tidak akan berlama-lama dengan berkas seperti ini. Pindai dengan kamera ponsel, luruskan gambarnya, dan cerahkan latarnya alih-alih mengulang foto sepuluh kali.',
      },
      {
        title: '«Satu PDF saja, dan maksimal X MB»',
        body: 'Beberapa agen properti menyatakannya dengan jelas di iklan atau e-mail balasan: satu berkas, bukan lima lampiran terpisah. Gabungkan dokumen identitas, slip gaji, dan surat keterangan sesuai urutan yang diharapkan, lalu kompresi keseluruhannya jika ukurannya melebihi batas yang ditentukan — ukurannya diukur dari berkas yang benar-benar dihasilkan.',
      },
      {
        title: 'Tiga bulan slip gaji, padahal satu baris saja sudah cukup',
        body: 'Slip gaji menunjukkan pendapatan, tetapi juga nomor AVS (jaminan sosial Swiss), alamat, terkadang tunjangan yang hanya menyangkut pemberi kerja. Slip itu tetap dikirim apa adanya, karena kebiasaan. Penyensoran benar-benar menghapus baris-baris ini dari berkas yang dihasilkan, alih-alih menutupinya dengan persegi hitam yang cukup diungkap dengan sekadar salin-tempel.',
      },
    ],
    change: {
      heading: 'Mengapa gratis, dan mengapa ini penting di sini',
      body: 'Paket PDF daring mengirim berkas Anda ke server mereka: perhitungan itu memerlukan biaya, sehingga mereka membatasinya — sedikit berkas per hari, tanda air, akun yang harus dibuat, langganan di akhir. VellumPDF menghitung di perangkat Anda. Tidak ada server yang perlu dibiayai, sehingga tidak ada yang perlu dibatasi: tanpa kuota, tanpa akun, tanpa tanda air. Untuk berkas yang berisi dokumen identitas dan dokumen keuangan, hal ini lebih penting daripada kasus lain: tidak ada yang melewati jaringan, sehingga tidak ada yang tersisa untuk dihapus setelahnya, baik di sini maupun di pihak ketiga.',
    },
    gestesEyebrow: 'Enam tindakan yang berguna',
    gestesTitle: 'Apa yang akan benar-benar Anda lakukan.',
    gestes: [
      {
        title: 'Memotret dokumen dengan ponsel',
        body: 'Menggunakan kamera peramban untuk mengambil gambar dokumen identitas atau surat keterangan, tanpa memasang aplikasi apa pun.',
      },
      {
        title: 'Meluruskan halaman hasil pindai yang miring',
        body: 'Meluruskan dokumen yang difoto miring, seperempat putaran demi seperempat putaran.',
      },
      {
        title: 'Membersihkan hasil pindai yang buram atau keabu-abuan',
        body: 'Mencerahkan latar dan memperkuat kontras dokumen hasil pindai agar tetap terbaca setelah dicetak oleh agen properti.',
      },
      {
        title: 'Menggabungkan semua dokumen menjadi satu PDF',
        body: 'Menyusun dokumen identitas, slip gaji, surat keterangan bebas tunggakan, dan surat keterangan lain sesuai urutan yang diharapkan, dalam satu dokumen.',
      },
      {
        title: 'Menyembunyikan yang tidak diminta',
        body: 'Menghapus dari berkas yang dihasilkan nomor AVS, alamat, atau jumlah yang tidak berkaitan dengan agen properti, alih-alih menutupinya.',
      },
      {
        title: 'Membuat berkas muat di bawah batas yang ditentukan',
        body: 'Mengurangi ukuran pada tingkat kualitas pilihan, hingga berada di bawah ukuran maksimum yang ditetapkan untuk pengiriman lewat e-mail.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF tidak memeriksa apakah berkas Anda mengandung semua dokumen yang disyaratkan agen properti, dan tidak mengisi formulir apa pun untuk Anda. Alat ini tidak menyimpan apa pun: tutup tab tanpa mengunduh hasilnya dan tidak ada yang tersisa. Itulah harga dari pemrosesan lokal — dan justru itulah yang menjamin tidak ada salinan dokumen identitas Anda yang tertinggal di server milik orang lain.',
    },
    final: {
      badge: 'Untuk diteruskan',
      title: 'Apartemen kosong tidak akan lama kosong.',
      body: 'Pasar properti tidak memberi waktu untuk menyusun ulang berkas. Jika VellumPDF membantu Anda menghindari pengiriman berkas yang tidak dapat dibaca atau ditolak, yang paling berguna adalah membicarakannya dengan orang lain yang menyiapkan berkas serupa. Situs ini gratis untuk semua orang dan akan tetap begitu: tidak perlu membuat akun, tidak perlu memasang aplikasi, tidak ada versi berbayar yang membuka alat tertentu.',
      ctaPrimary: 'Susun berkas saya',
      ctaSecondary: 'Mengapa ini memungkinkan',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat',
      privacyLabel: 'halaman privasi kami',
      mid: ', atau kasus',
      otherLabel: 'pelamar',
    },
  },
  nl: {
    eyebrow: 'Voor een huurdossier',
    title: 'Een huurdossier stelt u één keer samen en verstuurt u tien keer.',
    intro:
      'In Zwitserland wordt hetzelfde huurdossier binnen enkele dagen naar verschillende makelaars gestuurd: identiteitsbewijs, loonstroken, een uittreksel uit het betalingsbevelenregister (schuldenregister), soms een verklaring van de werkgever. Deze documenten zijn gevoelig, moeten in één enkele PDF onder een precieze bestandsgrootte passen, en het loont om ze eens en voor altijd voor te bereiden in plaats van ze bij elk verzoek opnieuw samen te stellen. Drie concrete momenten, opgelost in de browser — uw documenten gaan nergens naartoe. De tool «Een dossier samenstellen» vertrekt van de lijst die een makelaar vraagt en levert één enkele PDF op: titelpagina, inhoudsopgave, nummering, opgeschoonde foto’s en aangepaste bestandsgrootte.',
    momentsEyebrow: 'Drie momenten van het dossier',
    momentsTitle: 'Wat vastloopt vóór het versturen, makelaar na makelaar.',
    moments: [
      {
        title: 'Een scheef gefotografeerd identiteitsbewijs',
        body: 'Op het keukentafelblad gelegd, komt het document schuin op de foto, met een reflectie op de chip en een achtergrond die over de randen loopt. Een makelaar die veertig dossiers voor één appartement ontvangt, blijft daar niet bij stilstaan. Scan het met de camera van uw telefoon, richt de afbeelding recht en maak de achtergrond lichter in plaats van de foto tien keer over te doen.',
      },
      {
        title: '«Eén enkele PDF, alstublieft, en maximaal X MB»',
        body: 'Sommige makelaars zeggen dit duidelijk in de advertentie of in het antwoordbericht: één bestand, geen vijf losse bijlagen. Voeg het identiteitsbewijs, de loonstroken en de verklaringen samen in de verwachte volgorde en comprimeer het geheel daarna als het gewicht de aangegeven limiet overschrijdt — de bestandsgrootte wordt gemeten aan het werkelijk gegenereerde bestand.',
      },
      {
        title: 'Drie maanden loonstroken, één regel had volstaan',
        body: 'Een loonstrook toont het inkomen, maar ook het AVS-nummer (Zwitserse sociale zekerheid), een adres, soms vergoedingen die alleen de werkgever aangaan. Ze wordt toch verstuurd, uit gewoonte. Zwartlakken verwijdert die regels daadwerkelijk uit het gegenereerde bestand, in plaats van ze te bedekken met een zwart vlak dat met een simpele kopieer-en-plak-actie alsnog te onthullen is.',
      },
    ],
    change: {
      heading: 'Waarom het gratis is, en waarom dat hier belangrijk is',
      body: 'Online-PDF-suites sturen uw bestanden naar hun servers: die rekenkracht kost hen geld, dus rantsoeneren ze die — een paar bestanden per dag, een watermerk, een account dat u moet aanmaken, uiteindelijk een abonnement. VellumPDF rekent op uw eigen apparaat. Er is geen server te financieren, dus niets te rantsoeneren: geen quotum, geen account, geen watermerk. Voor een dossier met een identiteitsbewijs en financiële documenten telt dat zwaarder dan elders: er gaat niets op reis, dus blijft er ook niets achteraf te wissen, noch bij ons, noch bij derden.',
    },
    gestesEyebrow: 'De zes nuttige handelingen',
    gestesTitle: 'Wat u daadwerkelijk gaat doen.',
    gestes: [
      {
        title: 'Een document fotograferen met de telefoon',
        body: 'De camera van de browser gebruiken om een identiteitsbewijs of een verklaring vast te leggen, zonder een app te installeren.',
      },
      {
        title: 'Een scheef gescande pagina recht zetten',
        body: 'Een onder een hoek gefotografeerd document recht trekken, telkens een kwartslag.',
      },
      {
        title: 'Een wazige of vergrijsde scan opschonen',
        body: 'De achtergrond lichter maken en het contrast versterken van een gescand document, zodat het leesbaar blijft nadat de makelaar het heeft afgedrukt.',
      },
      {
        title: 'Alle documenten samenvoegen tot één PDF',
        body: 'Identiteitsbewijs, loonstroken, uittreksel uit het betalingsbevelenregister en verklaringen samenvoegen in de verwachte volgorde, tot één document.',
      },
      {
        title: 'Verbergen wat niet is gevraagd',
        body: 'Een AVS-nummer, een adres of een bedrag dat de makelaar niet aangaat, uit het gegenereerde bestand verwijderen in plaats van het te bedekken.',
      },
      {
        title: 'Het dossier onder de aangegeven limiet krijgen',
        body: 'Het gewicht verminderen op het gekozen kwaliteitsniveau, tot onder de maximale bestandsgrootte die voor verzending per e-mail wordt opgelegd.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF controleert niet of uw dossier alle door de makelaar gevraagde documenten bevat en vult geen enkel formulier voor u in. Het bewaart niets: sluit het tabblad zonder het resultaat te downloaden en er blijft niets over. Dat is de prijs van lokale verwerking — en precies wat garandeert dat geen enkele kopie van uw identiteitsbewijs blijft staan op de server van iemand anders.',
    },
    final: {
      badge: 'Om door te sturen',
      title: 'Een vrij appartement blijft niet lang vrij.',
      body: 'De woningmarkt geeft geen tijd om een dossier over te doen. Als VellumPDF u heeft behoed voor het versturen van een onleesbaar of geweigerd bestand, is het nuttigste wat u kunt doen erover praten met wie hetzelfde dossier voorbereidt. De site is voor iedereen gratis en blijft dat: geen account om aan te maken, geen app om te installeren, geen betaalde versie die een tool ontgrendelt.',
      ctaPrimary: 'Mijn dossier samenstellen',
      ctaSecondary: 'Waarom dat mogelijk is',
    },
    mesh: {
      pre: 'VellumPDF in detail: bekijk onze',
      privacyLabel: 'privacypagina',
      mid: ', of het geval van',
      otherLabel: 'sollicitanten',
    },
  },
  vi: {
    eyebrow: 'Cho hồ sơ thuê nhà',
    title: 'Một hồ sơ thuê nhà chỉ cần chuẩn bị một lần, nhưng có thể gửi đi mười lần.',
    intro:
      'Tại Thụy Sĩ, cùng một hồ sơ thuê nhà được gửi đến nhiều công ty quản lý bất động sản chỉ trong vài ngày: giấy tờ tùy thân, phiếu lương, trích lục sổ nợ, đôi khi có cả giấy xác nhận của chủ sử dụng lao động. Các giấy tờ này đều nhạy cảm, cần vừa trong một tệp PDF duy nhất dưới một dung lượng nhất định, và nên chuẩn bị một lần cho tất cả thay vì làm lại mỗi khi gửi. Ba tình huống cụ thể, được giải quyết ngay trên trình duyệt — tài liệu của bạn không đi đến đâu cả. Công cụ «Gộp hồ sơ» xuất phát từ danh sách mà một công ty quản lý bất động sản yêu cầu và trả về một tệp PDF duy nhất: trang bìa, mục lục, đánh số trang, ảnh đã làm sạch và dung lượng được điều chỉnh.',
    momentsEyebrow: 'Ba tình huống của hồ sơ',
    momentsTitle: 'Điều gây cản trở trước khi gửi, hết công ty này đến công ty khác.',
    moments: [
      {
        title: 'Giấy tờ tùy thân chụp bị nghiêng',
        body: 'Đặt trên bàn bếp, tấm căn cước hiện ra bị nghiêng, có ánh phản chiếu trên chip và nền chụp lấn vào các cạnh. Một công ty quản lý bất động sản nhận bốn mươi hồ sơ cho một căn hộ sẽ không mất thời gian với hồ sơ như vậy. Hãy scan bằng camera điện thoại, làm thẳng hình ảnh và làm sáng nền thay vì chụp lại mười lần.',
      },
      {
        title: '«Chỉ một tệp PDF, và không quá X MB»',
        body: 'Một số công ty quản lý bất động sản ghi rõ điều này trong bài đăng hoặc trong email trả lời: một tệp duy nhất, không phải năm tệp đính kèm riêng lẻ. Hãy gộp giấy tờ tùy thân, phiếu lương và giấy chứng nhận theo đúng thứ tự yêu cầu, sau đó nén toàn bộ nếu dung lượng vượt quá giới hạn đã công bố — kích thước được đo trên tệp thực sự tạo ra.',
      },
      {
        title: 'Ba tháng phiếu lương, trong khi chỉ cần một dòng',
        body: 'Một phiếu lương thể hiện thu nhập, nhưng cũng cả số AVS (bảo hiểm xã hội Thụy Sĩ), một địa chỉ, đôi khi cả những khoản trợ cấp chỉ liên quan đến chủ sử dụng lao động. Người ta vẫn gửi nguyên như vậy, theo thói quen. Việc bôi đen thực sự xóa bỏ những dòng này khỏi tệp tạo ra, thay vì chỉ che chúng bằng một hình chữ nhật đen mà một thao tác sao chép và dán cũng đủ để lộ ra.',
      },
    ],
    change: {
      heading: 'Vì sao miễn phí, và vì sao điều đó quan trọng ở đây',
      body: 'Các bộ công cụ PDF trực tuyến gửi tệp của bạn lên máy chủ của họ: việc tính toán đó tốn tiền của họ, nên họ giới hạn nó lại — vài tệp mỗi ngày, một hình mờ, một tài khoản phải tạo, rồi cuối cùng là một gói thuê bao. VellumPDF tính toán ngay trên thiết bị của bạn. Không có máy chủ nào cần tài trợ, nên không có gì phải giới hạn: không giới hạn số lượt, không tài khoản, không hình mờ. Đối với một hồ sơ chứa giấy tờ tùy thân và tài liệu tài chính, điều này càng quan trọng hơn bình thường: không có gì được truyền đi, nên sau đó cũng không có gì phải xóa, dù ở đây hay ở bên thứ ba nào khác.',
    },
    gestesEyebrow: 'Sáu thao tác hữu ích',
    gestesTitle: 'Những gì bạn thực sự sẽ làm.',
    gestes: [
      {
        title: 'Chụp một giấy tờ bằng điện thoại',
        body: 'Sử dụng camera ngay trong trình duyệt để chụp giấy tờ tùy thân hoặc giấy chứng nhận, không cần cài đặt ứng dụng nào.',
      },
      {
        title: 'Làm thẳng một trang scan bị nghiêng',
        body: 'Chỉnh thẳng lại một giấy tờ được chụp bị nghiêng, xoay từng góc một phần tư.',
      },
      {
        title: 'Làm sạch một bản scan mờ hoặc xám',
        body: 'Làm trắng nền và tăng độ tương phản của một giấy tờ đã scan để nó vẫn rõ ràng khi được công ty quản lý bất động sản in ra.',
      },
      {
        title: 'Gộp tất cả giấy tờ thành một tệp PDF duy nhất',
        body: 'Gộp giấy tờ tùy thân, phiếu lương, trích lục sổ nợ và giấy chứng nhận theo đúng thứ tự yêu cầu, thành một tài liệu duy nhất.',
      },
      {
        title: 'Bôi đen những gì không được yêu cầu',
        body: 'Xóa khỏi tệp tạo ra một số AVS, một địa chỉ hoặc một khoản tiền không liên quan đến công ty quản lý bất động sản, chứ không chỉ che phủ lên trên.',
      },
      {
        title: 'Giảm hồ sơ xuống dưới giới hạn đã công bố',
        body: 'Giảm dung lượng theo mức chất lượng đã chọn, cho đến khi đạt dưới dung lượng tối đa được quy định qua email.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không kiểm tra xem hồ sơ của bạn có đầy đủ mọi giấy tờ mà công ty quản lý bất động sản yêu cầu hay không, và không điền bất kỳ biểu mẫu nào thay bạn. VellumPDF không lưu giữ gì cả: đóng tab lại mà không tải kết quả xuống thì không còn gì sót lại. Đó là cái giá của việc xử lý cục bộ — và chính điều đó đảm bảo rằng không có bản sao nào của giấy tờ tùy thân của bạn nằm im trên máy chủ của ai khác.',
    },
    final: {
      badge: 'Nên chia sẻ',
      title: 'Một căn hộ trống sẽ không trống lâu.',
      body: 'Thị trường nhà ở không cho phép nhiều thời gian để làm lại hồ sơ. Nếu VellumPDF đã giúp bạn tránh gửi một tệp không đọc được hoặc bị từ chối, điều hữu ích nhất là kể lại cho những người đang chuẩn bị cùng loại hồ sơ. Trang web này miễn phí cho tất cả mọi người và sẽ luôn như vậy: không cần tạo tài khoản, không cần cài đặt ứng dụng, không có phiên bản trả phí nào để mở khóa một công cụ.',
      ctaPrimary: 'Gộp hồ sơ của tôi',
      ctaSecondary: 'Vì sao điều này khả thi',
    },
    mesh: {
      pre: 'VellumPDF chi tiết hơn: xem',
      privacyLabel: 'trang quyền riêng tư',
      mid: ', hoặc trường hợp của',
      otherLabel: 'các ứng viên',
    },
  },
}
