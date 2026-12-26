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
    eyebrow: 'Pour un dossier à déposer',
    title: 'Le portail refuse votre dossier à 23 h 40.',
    intro:
      'Candidature, bourse, admission, demande de stage ou de logement : le dossier est prêt et la plateforme le rejette. Trop lourd, plusieurs fichiers alors qu’un seul est accepté, ou des pièces qui en disent trop. Ces trois cas se règlent dans le navigateur, sans compte et sans quota — et vos justificatifs ne partent nulle part. L’outil « Monter un dossier » enchaîne le tout : il réunit vos pièces en un seul PDF, avec page de garde, sommaire, pagination et signets, sous la taille qu’exige le portail.',
    momentsEyebrow: 'Trois refus classiques',
    momentsTitle: 'Ce que dit le portail, et ce qu’il faut faire.',
    moments: [
      {
        title: '« Fichier trop volumineux »',
        body: 'Commencez par compresser : le poids d’un dossier vient presque toujours des pages scannées, pas du texte. Si une pièce reste au-dessus, découpez-la en morceaux qui tiennent sous la limite — la taille est mesurée sur le fichier réellement produit, pas estimée. Et prenez une marge : un portail qui annonce 10 Mo refuse parfois un fichier de 9,9 Mo une fois l’envoi encodé.',
      },
      {
        title: '« Un seul document PDF est accepté »',
        body: 'Diplôme, lettre de motivation, curriculum vitæ, attestations : réunissez les pièces dans l’ordre demandé, puis numérotez les pages. Un jury qui reçoit trois cents dossiers ne cherche pas la page 14 dans un fichier sans pagination.',
      },
      {
        title: '« Merci de masquer les informations non demandées »',
        body: 'Un relevé bancaire pour une bourse, une fiche de salaire pour un logement : on ne demande qu’une ligne, vous en donnez trente. Le caviardage retire réellement le texte du fichier produit, là où un rectangle noir dessiné par-dessus laisse tout lisible en dessous, d’un simple copier-coller.',
      },
    ],
    change: {
      heading: 'Pourquoi c’est gratuit, et pourquoi ça le reste',
      body: 'Les suites PDF en ligne envoient vos fichiers sur leurs serveurs : ce calcul leur coûte de l’argent, donc elles le rationnent — quelques fichiers par jour, un filigrane, un compte à créer, un abonnement au bout. VellumPDF calcule sur votre appareil. Il n’y a pas de serveur à financer, donc rien à rationner : pas de quota, pas de compte, pas de filigrane. Et comme votre dossier ne part nulle part, il n’y a rien à supprimer ensuite, ici ou ailleurs.',
    },
    gestesEyebrow: 'Les six gestes utiles',
    gestesTitle: 'Ce que vous allez réellement faire.',
    gestes: [
      {
        title: 'Faire passer un dossier trop lourd',
        body: 'Réduire le poids au niveau de qualité que vous choisissez, jusqu’à passer sous la limite du portail.',
      },
      {
        title: 'Découper sous une limite précise',
        body: 'Quand la compression ne suffit pas, produire des morceaux dont chacun tient sous le plafond annoncé.',
      },
      {
        title: 'Réunir toutes les pièces en un seul PDF',
        body: 'Assembler diplôme, lettre et attestations dans l’ordre exigé par le formulaire, en un document unique.',
      },
      {
        title: 'Numéroter les pages du dossier',
        body: 'Donner une pagination continue à l’ensemble, pour qu’une pièce puisse être citée par son numéro.',
      },
      {
        title: 'Masquer ce qui n’est pas demandé',
        body: 'Retirer du fichier produit un numéro de compte, une adresse ou un montant, et non le recouvrir.',
      },
      {
        title: 'Produire un PDF/A si le dépôt l’exige',
        body: 'Convertir au format d’archivage que réclament certaines administrations et universités.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF ne remplit pas votre dossier à votre place, ne relit pas votre lettre et ne vérifie pas que toutes les pièces exigées s’y trouvent. Il ne conserve rien : fermez l’onglet sans télécharger le résultat et il n’en reste rien. C’est le prix du traitement local — et c’est exactement ce qui garantit qu’aucune copie de votre relevé bancaire ne dort sur le serveur de quelqu’un d’autre.',
    },
    final: {
      badge: 'À transmettre',
      title: 'Un dossier refusé se rattrape rarement le lendemain.',
      body: 'Les délais de candidature ne se négocient pas. Si VellumPDF vous a évité un dépôt refusé, le plus utile est d’en parler à ceux qui déposent le même dossier que vous. Le site est gratuit pour tout le monde et le restera : aucun compte à créer, aucune application à installer, aucune version payante qui débloque un outil.',
      ctaPrimary: 'Monter mon dossier',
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
    eyebrow: 'Für ein Dossier, das eingereicht werden muss',
    title: 'Das Portal weist Ihr Dossier um 23.40 Uhr ab.',
    intro:
      'Bewerbung, Stipendium, Zulassung, Praktikums- oder Wohnungsgesuch: Das Dossier ist fertig, und die Plattform lehnt es ab. Zu schwer, mehrere Dateien statt einer einzigen, oder Unterlagen, die zu viel preisgeben. Diese drei Fälle lösen sich im Browser, ohne Konto und ohne Limite — und Ihre Belege verlassen Ihr Gerät nicht. Das Werkzeug «Dossier zusammenstellen» erledigt alles in einem Zug: Es führt Ihre Unterlagen zu einem einzigen PDF zusammen, mit Deckblatt, Inhaltsverzeichnis, Seitenzahlen und Lesezeichen, unter der vom Portal verlangten Grösse.',
    momentsEyebrow: 'Drei klassische Ablehnungen',
    momentsTitle: 'Was das Portal sagt, und was zu tun ist.',
    moments: [
      {
        title: '«Datei zu gross»',
        body: 'Komprimieren Sie zuerst: Das Gewicht eines Dossiers stammt fast immer von gescannten Seiten, nicht vom Text. Bleibt eine Unterlage darüber, teilen Sie sie in Stücke, die unter der Grenze bleiben — die Grösse wird an der tatsächlich erzeugten Datei gemessen, nicht geschätzt. Und rechnen Sie mit einer Reserve: Ein Portal, das 10 MB nennt, weist eine Datei von 9,9 MB nach der Kodierung mitunter ab.',
      },
      {
        title: '«Es wird nur ein einziges PDF akzeptiert»',
        body: 'Diplom, Motivationsschreiben, Lebenslauf, Bescheinigungen: Führen Sie die Unterlagen in der verlangten Reihenfolge zusammen und nummerieren Sie die Seiten. Eine Kommission, die dreihundert Dossiers erhält, sucht Seite 14 nicht in einer Datei ohne Paginierung.',
      },
      {
        title: '«Bitte nicht verlangte Angaben schwärzen»',
        body: 'Ein Kontoauszug für ein Stipendium, eine Lohnabrechnung für eine Wohnung: Verlangt wird eine Zeile, geliefert werden dreissig. Das Schwärzen entfernt den Text tatsächlich aus der erzeugten Datei, während ein darübergelegtes schwarzes Rechteck alles darunter lesbar lässt — ein Kopieren genügt.',
      },
    ],
    change: {
      heading: 'Warum es kostenlos ist und bleibt',
      body: 'Online-PDF-Suiten senden Ihre Dateien auf ihre Server: Diese Rechenleistung kostet sie Geld, also rationieren sie sie — ein paar Dateien pro Tag, ein Wasserzeichen, ein Konto, am Ende ein Abonnement. VellumPDF rechnet auf Ihrem Gerät. Es gibt keinen Server zu finanzieren, also nichts zu rationieren: keine Limite, kein Konto, kein Wasserzeichen. Und da Ihr Dossier nirgendwohin geht, bleibt nachher nichts zu löschen, weder hier noch anderswo.',
    },
    gestesEyebrow: 'Die sechs nützlichen Handgriffe',
    gestesTitle: 'Was Sie tatsächlich tun werden.',
    gestes: [
      {
        title: 'Ein zu schweres Dossier durchbringen',
        body: 'Das Gewicht auf der von Ihnen gewählten Qualitätsstufe senken, bis es unter der Portalgrenze liegt.',
      },
      {
        title: 'Unter eine genaue Grenze teilen',
        body: 'Wenn Komprimieren nicht reicht, Teile erzeugen, von denen jeder unter der genannten Obergrenze bleibt.',
      },
      {
        title: 'Alle Unterlagen in einem PDF vereinen',
        body: 'Diplom, Schreiben und Bescheinigungen in der vom Formular verlangten Reihenfolge zu einem Dokument fügen.',
      },
      {
        title: 'Die Seiten des Dossiers nummerieren',
        body: 'Dem Ganzen eine durchgehende Paginierung geben, damit eine Unterlage über ihre Nummer zitierbar wird.',
      },
      {
        title: 'Schwärzen, was nicht verlangt ist',
        body: 'Eine Kontonummer, eine Adresse oder einen Betrag aus der erzeugten Datei entfernen, nicht bloss überdecken.',
      },
      {
        title: 'PDF/A erzeugen, wenn es verlangt wird',
        body: 'In das Archivformat umwandeln, das manche Verwaltungen und Hochschulen fordern.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht tut',
      body: 'VellumPDF füllt Ihr Dossier nicht für Sie aus, liest Ihr Schreiben nicht gegen und prüft nicht, ob alle verlangten Unterlagen enthalten sind. Es bewahrt nichts auf: Schliessen Sie den Tab, ohne das Ergebnis herunterzuladen, bleibt nichts übrig. Das ist der Preis der lokalen Verarbeitung — und genau er garantiert, dass keine Kopie Ihres Kontoauszugs auf dem Server eines anderen liegt.',
    },
    final: {
      badge: 'Weitersagen',
      title: 'Ein abgelehntes Dossier holt man am nächsten Tag selten nach.',
      body: 'Bewerbungsfristen lassen sich nicht verhandeln. Hat VellumPDF Ihnen eine abgelehnte Einreichung erspart, sprechen Sie am besten mit denen darüber, die dasselbe Dossier einreichen. Die Website ist für alle kostenlos und bleibt es: kein Konto, keine App, keine Bezahlversion, die ein Werkzeug freischaltet.',
      ctaPrimary: 'Mein Dossier zusammenstellen',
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
    eyebrow: 'Per un dossier da depositare',
    title: 'Il portale rifiuta il Suo dossier alle 23.40.',
    intro:
      'Candidatura, borsa di studio, ammissione, domanda di stage o di alloggio: il dossier è pronto e la piattaforma lo respinge. Troppo pesante, più file quando ne è accettato uno solo, oppure documenti che dicono troppo. Questi tre casi si risolvono nel browser, senza account e senza limiti — e i Suoi giustificativi non vanno da nessuna parte. Lo strumento «Preparare un dossier» fa tutto in una volta: riunisce i Suoi documenti in un solo PDF, con copertina, indice, numerazione e segnalibri, sotto la dimensione richiesta dal portale.',
    momentsEyebrow: 'Tre rifiuti classici',
    momentsTitle: 'Cosa dice il portale, e cosa fare.',
    moments: [
      {
        title: '«File troppo grande»',
        body: 'Cominci col comprimere: il peso di un dossier viene quasi sempre dalle pagine scansionate, non dal testo. Se un documento resta sopra la soglia, lo divida in parti che stiano sotto il limite — la dimensione è misurata sul file realmente prodotto, non stimata. E tenga un margine: un portale che annuncia 10 MB rifiuta talvolta un file di 9,9 MB una volta codificato l’invio.',
      },
      {
        title: '«È accettato un solo documento PDF»',
        body: 'Diploma, lettera motivazionale, curriculum, attestati: riunisca i documenti nell’ordine richiesto, poi numeri le pagine. Una commissione che riceve trecento dossier non cerca la pagina 14 in un file senza paginazione.',
      },
      {
        title: '«Si prega di oscurare le informazioni non richieste»',
        body: 'Un estratto conto per una borsa, una busta paga per un alloggio: si chiede una riga, Lei ne consegna trenta. L’oscuramento rimuove davvero il testo dal file prodotto, mentre un rettangolo nero disegnato sopra lascia tutto leggibile sotto, con un semplice copia-incolla.',
      },
    ],
    change: {
      heading: 'Perché è gratuito e perché lo resta',
      body: 'Le suite PDF online inviano i Suoi file sui loro server: quel calcolo costa denaro, quindi lo razionano — qualche file al giorno, una filigrana, un account da creare, un abbonamento alla fine. VellumPDF calcola sul Suo dispositivo. Non c’è alcun server da finanziare, quindi nulla da razionare: nessun limite, nessun account, nessuna filigrana. E poiché il Suo dossier non va da nessuna parte, non resta nulla da cancellare dopo, né qui né altrove.',
    },
    gestesEyebrow: 'I sei gesti utili',
    gestesTitle: 'Cosa farà davvero.',
    gestes: [
      {
        title: 'Far passare un dossier troppo pesante',
        body: 'Ridurre il peso al livello di qualità che sceglie, fino a scendere sotto il limite del portale.',
      },
      {
        title: 'Dividere sotto un limite preciso',
        body: 'Quando la compressione non basta, produrre parti che stiano ciascuna sotto la soglia annunciata.',
      },
      {
        title: 'Riunire tutti i documenti in un solo PDF',
        body: 'Assemblare diploma, lettera e attestati nell’ordine richiesto dal modulo, in un documento unico.',
      },
      {
        title: 'Numerare le pagine del dossier',
        body: 'Dare all’insieme una paginazione continua, perché un documento possa essere citato per numero.',
      },
      {
        title: 'Oscurare ciò che non è richiesto',
        body: 'Togliere dal file prodotto un numero di conto, un indirizzo o un importo, invece di coprirlo.',
      },
      {
        title: 'Produrre un PDF/A se il deposito lo esige',
        body: 'Convertire nel formato di archiviazione richiesto da certe amministrazioni e università.',
      },
    ],
    notDo: {
      heading: 'Cosa VellumPDF non fa',
      body: 'VellumPDF non compila il dossier al Suo posto, non rilegge la Sua lettera e non verifica che tutti i documenti richiesti ci siano. Non conserva nulla: chiuda la scheda senza scaricare il risultato e non ne resta traccia. È il prezzo del trattamento locale — ed è esattamente ciò che garantisce che nessuna copia del Suo estratto conto dorma sul server di qualcun altro.',
    },
    final: {
      badge: 'Da passare parola',
      title: 'Un dossier rifiutato raramente si recupera il giorno dopo.',
      body: 'I termini di candidatura non si negoziano. Se VellumPDF Le ha evitato un deposito rifiutato, la cosa più utile è parlarne a chi presenta il Suo stesso dossier. Il sito è gratuito per tutti e lo resterà: nessun account da creare, nessuna applicazione da installare, nessuna versione a pagamento che sblocchi uno strumento.',
      ctaPrimary: 'Preparare il mio dossier',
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
    eyebrow: 'For an application you have to file',
    title: 'The portal rejects your application at 11.40 pm.',
    intro:
      'An application, a grant, an admission, a request for an internship or a flat: the file is ready and the platform turns it down. Too heavy, several documents where only one is accepted, or paperwork that says more than it should. These three cases are settled in the browser, with no account and no quota — and your supporting documents go nowhere. The “Assemble a dossier” tool does all of it in one go: it brings your documents together into a single PDF, with a cover page, contents, page numbers and bookmarks, under the size the portal requires.',
    momentsEyebrow: 'Three classic rejections',
    momentsTitle: 'What the portal says, and what to do about it.',
    moments: [
      {
        title: '“File too large”',
        body: 'Start by compressing: the weight of an application almost always comes from scanned pages, not from the text. If one document is still over, split it into chunks that fit under the limit — the size is measured on the file actually produced, not estimated. And leave a margin: a portal that states 10 MB sometimes rejects a 9.9 MB file once the upload is encoded.',
      },
      {
        title: '“Only one PDF document is accepted”',
        body: 'Degree, cover letter, CV, certificates: bring the documents together in the order requested, then number the pages. A panel receiving three hundred applications will not hunt for page 14 in a file with no pagination.',
      },
      {
        title: '“Please redact information that was not requested”',
        body: 'A bank statement for a grant, a payslip for a flat: one line is asked for, thirty are handed over. Redaction genuinely removes the text from the file produced, whereas a black rectangle drawn on top leaves everything readable underneath, with a simple copy and paste.',
      },
    ],
    change: {
      heading: 'Why it is free, and why it stays that way',
      body: 'Online PDF suites send your files to their servers: that computation costs them money, so they ration it — a few files a day, a watermark, an account to create, a subscription at the end of it. VellumPDF does the computing on your device. There is no server to pay for, so there is nothing to ration: no quota, no account, no watermark. And because your application never goes anywhere, there is nothing to delete afterwards, here or elsewhere.',
    },
    gestesEyebrow: 'The six useful moves',
    gestesTitle: 'What you will actually do.',
    gestes: [
      {
        title: 'Squeeze an oversized application through',
        body: 'Bring the weight down at the quality level you choose, until it clears the portal’s limit.',
      },
      {
        title: 'Split under a precise limit',
        body: 'When compression is not enough, produce chunks that each stay under the stated ceiling.',
      },
      {
        title: 'Bring every document into one PDF',
        body: 'Assemble degree, letter and certificates in the order the form requires, as a single document.',
      },
      {
        title: 'Number the pages of the file',
        body: 'Give the whole thing continuous pagination, so a document can be cited by its number.',
      },
      {
        title: 'Redact what was not asked for',
        body: 'Remove an account number, an address or an amount from the file produced, rather than covering it.',
      },
      {
        title: 'Produce a PDF/A if the submission requires it',
        body: 'Convert to the archiving format that some administrations and universities insist on.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF does not do',
      body: 'VellumPDF does not fill in your application for you, does not proofread your letter and does not check that every required document is there. It keeps nothing: close the tab without downloading the result and nothing remains. That is the trade-off of local processing — and it is exactly what guarantees that no copy of your bank statement is sitting on somebody else’s server.',
    },
    final: {
      badge: 'Worth passing on',
      title: 'A rejected application is rarely recovered the next day.',
      body: 'Application deadlines are not negotiable. If VellumPDF saved you from a rejected submission, the most useful thing you can do is tell the people filing the same application. The site is free for everyone and will stay that way: no account to create, no app to install, no paid tier that unlocks a tool.',
      ctaPrimary: 'Assemble my dossier',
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
    eyebrow: 'Para un expediente que presentar',
    title: 'El portal rechaza su expediente a las 23:40.',
    intro:
      'Solicitud de empleo, beca, admisión, prácticas o alquiler: el expediente está listo y la plataforma lo rechaza. Demasiado pesado, varios archivos cuando solo se acepta uno, o documentos que dicen demasiado. Estos tres casos se resuelven en el navegador, sin cuenta y sin cuota, y sus justificantes no se envían a ninguna parte. La herramienta «Preparar un expediente» lo encadena todo: reúne sus documentos en un solo PDF, con portada, índice, paginación y marcadores, por debajo del tamaño que exige el portal.',
    momentsEyebrow: 'Tres rechazos clásicos',
    momentsTitle: 'Lo que dice el portal, y lo que hay que hacer.',
    moments: [
      {
        title: '«Archivo demasiado grande»',
        body: 'Empiece por comprimir: el peso de un expediente casi siempre viene de las páginas escaneadas, no del texto. Si un documento sigue por encima, divídalo en partes que quepan por debajo del límite: el tamaño se mide sobre el archivo realmente generado, no se estima. Y deje un margen: un portal que anuncia 10 MB a veces rechaza un archivo de 9,9 MB una vez codificado el envío.',
      },
      {
        title: '«Solo se acepta un documento PDF»',
        body: 'Título, carta de motivación, currículum, certificados: reúna los documentos en el orden solicitado y numere las páginas. Un tribunal que recibe trescientos expedientes no va a buscar la página 14 en un archivo sin paginación.',
      },
      {
        title: '«Oculte la información no solicitada»',
        body: 'Un extracto bancario para una beca, una nómina para un alquiler: solo se pide una línea y usted entrega treinta. La censura elimina realmente el texto del archivo generado, mientras que un rectángulo negro dibujado encima lo deja todo legible debajo, con un simple copiar y pegar.',
      },
    ],
    change: {
      heading: 'Por qué es gratis, y por qué lo seguirá siendo',
      body: 'Las suites PDF en línea envían sus archivos a sus servidores: ese cálculo les cuesta dinero, así que lo racionan —unos pocos archivos al día, una marca de agua, una cuenta que crear, una suscripción al final—. VellumPDF calcula en su dispositivo. No hay servidor que financiar, así que no hay nada que racionar: sin cuota, sin cuenta, sin marca de agua. Y como su expediente no se envía a ninguna parte, no hay nada que borrar después, ni aquí ni en otro lugar.',
    },
    gestesEyebrow: 'Los seis gestos útiles',
    gestesTitle: 'Lo que realmente va a hacer.',
    gestes: [
      {
        title: 'Hacer pasar un expediente demasiado pesado',
        body: 'Reducir el peso al nivel de calidad que usted elija, hasta quedar por debajo del límite del portal.',
      },
      {
        title: 'Dividir por debajo de un límite preciso',
        body: 'Cuando la compresión no basta, generar partes que quepan cada una por debajo del tope anunciado.',
      },
      {
        title: 'Reunir todos los documentos en un solo PDF',
        body: 'Juntar título, carta y certificados en el orden exigido por el formulario, en un único documento.',
      },
      {
        title: 'Numerar las páginas del expediente',
        body: 'Dar una paginación continua al conjunto, para que cada documento pueda citarse por su número.',
      },
      {
        title: 'Ocultar lo que no se pide',
        body: 'Eliminar del archivo generado un número de cuenta, una dirección o un importe, y no taparlo.',
      },
      {
        title: 'Generar un PDF/A si el trámite lo exige',
        body: 'Convertir al formato de archivo que reclaman algunas administraciones y universidades.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no rellena su expediente por usted, no revisa su carta ni comprueba que estén todos los documentos exigidos. No conserva nada: cierre la pestaña sin descargar el resultado y no quedará nada. Es el precio del procesamiento local, y es exactamente lo que garantiza que ninguna copia de su extracto bancario quede almacenada en el servidor de otra persona.',
    },
    final: {
      badge: 'Para compartir',
      title: 'Un expediente rechazado rara vez se recupera al día siguiente.',
      body: 'Los plazos de solicitud no se negocian. Si VellumPDF le ha evitado un envío rechazado, lo más útil es contárselo a quienes presentan el mismo expediente que usted. El sitio es gratuito para todos y lo seguirá siendo: ninguna cuenta que crear, ninguna aplicación que instalar, ninguna versión de pago que desbloquee una herramienta.',
      ctaPrimary: 'Preparar mi expediente',
      ctaSecondary: 'Por qué es posible',
    },
    mesh: {
      pre: 'VellumPDF en detalle: consulte nuestra',
      privacyLabel: 'página de privacidad',
      mid: ', o el caso de los',
      otherLabel: 'estudiantes',
    },
  },
  pt: {
    eyebrow: 'Para um dossiê a apresentar',
    title: 'O portal recusa o seu dossiê às 23h40.',
    intro:
      'Candidatura a emprego, bolsa, admissão, estágio ou aluguel: o dossiê está pronto e a plataforma o recusa. Pesado demais, vários arquivos quando só um é aceito, ou documentos que dizem demais. Esses três casos se resolvem no navegador, sem conta e sem cota, e os seus comprovantes não são enviados a lugar nenhum. A ferramenta «Montar um dossiê» encadeia tudo: reúne os seus documentos em um único PDF, com página de rosto, sumário, paginação e marcadores, abaixo do tamanho exigido pelo portal.',
    momentsEyebrow: 'Três recusas clássicas',
    momentsTitle: 'O que o portal diz, e o que é preciso fazer.',
    moments: [
      {
        title: '«Arquivo grande demais»',
        body: 'Comece comprimindo: o peso de um dossiê quase sempre vem das páginas digitalizadas, não do texto. Se um documento continuar acima, divida-o em partes que caibam abaixo do limite: o tamanho é medido no arquivo realmente gerado, não é estimado. E deixe uma margem: um portal que anuncia 10 MB às vezes recusa um arquivo de 9,9 MB depois que o envio é codificado.',
      },
      {
        title: '«Apenas um documento PDF é aceito»',
        body: 'Diploma, carta de motivação, currículo, certificados: reúna os documentos na ordem pedida e numere as páginas. Uma banca que recebe trezentos dossiês não vai procurar a página 14 em um arquivo sem paginação.',
      },
      {
        title: '«Oculte as informações não solicitadas»',
        body: 'Um extrato bancário para uma bolsa, um holerite para um aluguel: só uma linha é pedida e você entrega trinta. A ocultação remove de verdade o texto do arquivo gerado, enquanto um retângulo preto desenhado por cima deixa tudo legível embaixo, com um simples copiar e colar.',
      },
    ],
    change: {
      heading: 'Por que é gratuito, e por que continua sendo',
      body: 'As suítes de PDF on-line enviam os seus arquivos para os servidores delas: esse cálculo custa dinheiro, então elas o racionam — poucos arquivos por dia, uma marca d’água, uma conta a criar, uma assinatura no fim. O VellumPDF calcula no seu dispositivo. Não há servidor a financiar, então não há nada a racionar: sem cota, sem conta, sem marca d’água. E como o seu dossiê não é enviado a lugar nenhum, não há nada a apagar depois, nem aqui nem em outro lugar.',
    },
    gestesEyebrow: 'Os seis gestos úteis',
    gestesTitle: 'O que você vai realmente fazer.',
    gestes: [
      {
        title: 'Fazer passar um dossiê pesado demais',
        body: 'Reduzir o peso no nível de qualidade que você escolher, até ficar abaixo do limite do portal.',
      },
      {
        title: 'Dividir abaixo de um limite preciso',
        body: 'Quando a compressão não basta, gerar partes que caibam, cada uma, abaixo do teto anunciado.',
      },
      {
        title: 'Reunir todos os documentos em um único PDF',
        body: 'Juntar diploma, carta e certificados na ordem exigida pelo formulário, em um único documento.',
      },
      {
        title: 'Numerar as páginas do dossiê',
        body: 'Dar uma paginação contínua ao conjunto, para que cada documento possa ser citado pelo número.',
      },
      {
        title: 'Esconder o que não é pedido',
        body: 'Remover do arquivo gerado um número de conta, um endereço ou um valor, em vez de cobri-lo.',
      },
      {
        title: 'Gerar um PDF/A se o procedimento exigir',
        body: 'Converter para o formato de arquivamento que algumas administrações e universidades pedem.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não preenche o seu dossiê no seu lugar, não revisa a sua carta nem verifica se todos os documentos exigidos estão presentes. Ele não guarda nada: feche a aba sem baixar o resultado e não resta nada. Esse é o preço do processamento local, e é exatamente o que garante que nenhuma cópia do seu extrato bancário fique armazenada no servidor de outra pessoa.',
    },
    final: {
      badge: 'Para compartilhar',
      title: 'Um dossiê recusado raramente se recupera no dia seguinte.',
      body: 'Os prazos de candidatura não se negociam. Se o VellumPDF evitou um envio recusado, o mais útil é contar isso a quem apresenta o mesmo dossiê que você. O site é gratuito para todos e continuará sendo: nenhuma conta a criar, nenhum aplicativo a instalar, nenhuma versão paga que desbloqueie uma ferramenta.',
      ctaPrimary: 'Montar o meu dossiê',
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
    eyebrow: 'जमा की जाने वाली फ़ाइल के लिए',
    title: 'पोर्टल रात 11:40 पर आपकी फ़ाइल अस्वीकार कर देता है।',
    intro:
      'आवेदन, छात्रवृत्ति, प्रवेश, इंटर्नशिप या आवास का अनुरोध: फ़ाइल तैयार है और प्लेटफ़ॉर्म उसे ठुकरा देता है। बहुत भारी, एक ही स्वीकार होने पर कई फ़ाइलें, या ऐसे कागज़ात जो ज़रूरत से ज़्यादा बता देते हैं। ये तीनों मामले ब्राउज़र में, बिना खाते और बिना सीमा के सुलझ जाते हैं — और आपके सहायक कागज़ात कहीं नहीं जाते। “आवेदन फ़ाइल तैयार करें” टूल सब कुछ एक साथ करता है: वह आपके कागज़ात को एक ही PDF में जोड़ता है, कवर पेज, विषय-सूची, पृष्ठ संख्या और बुकमार्क के साथ, उस आकार के भीतर जो पोर्टल माँगता है।',
    momentsEyebrow: 'तीन आम अस्वीकृतियाँ',
    momentsTitle: 'पोर्टल क्या कहता है, और क्या करना चाहिए।',
    moments: [
      {
        title: '“फ़ाइल बहुत बड़ी है”',
        body: 'कंप्रेस करके शुरू करें: किसी फ़ाइल का आकार लगभग हमेशा स्कैन किए पृष्ठों से आता है, टेक्स्ट से नहीं। अगर कोई कागज़ फिर भी ऊपर रहे, तो उसे उन टुकड़ों में काटें जो सीमा के भीतर आएँ — आकार असल में बनी फ़ाइल पर नापा जाता है, अनुमान से नहीं। और कुछ गुंजाइश रखें: जो पोर्टल 10 MB बताता है, वह कभी-कभी भेजने के एन्कोड होने के बाद 9.9 MB की फ़ाइल भी अस्वीकार कर देता है।',
      },
      {
        title: '“सिर्फ़ एक PDF दस्तावेज़ स्वीकार है”',
        body: 'डिग्री, कवर लेटर, बायोडाटा, प्रमाण पत्र: कागज़ात को माँगे गए क्रम में जोड़ें, फिर पृष्ठों पर नंबर डालें। तीन सौ फ़ाइलें पाने वाला कोई जूरी बिना पृष्ठ संख्या वाली फ़ाइल में पृष्ठ 14 नहीं ढूँढता।',
      },
      {
        title: '“कृपया जो जानकारी नहीं माँगी गई उसे छिपाएँ”',
        body: 'छात्रवृत्ति के लिए बैंक स्टेटमेंट, आवास के लिए वेतन पर्ची: सिर्फ़ एक पंक्ति माँगी जाती है, आप तीस दे देते हैं। रिडैक्शन बनने वाली फ़ाइल से टेक्स्ट सचमुच हटाता है, जबकि ऊपर से खींचा गया काला आयत नीचे सब कुछ पढ़ने योग्य छोड़ देता है, एक साधारण कॉपी-पेस्ट से।',
      },
    ],
    change: {
      heading: 'यह मुफ़्त क्यों है, और क्यों मुफ़्त रहेगा',
      body: 'ऑनलाइन PDF सूट आपकी फ़ाइलें अपने सर्वरों पर भेजते हैं: यह गणना उन्हें पैसे में पड़ती है, इसलिए वे इसे राशन में बाँटते हैं — रोज़ कुछ फ़ाइलें, एक वॉटरमार्क, बनाने के लिए एक खाता, अंत में एक सब्सक्रिप्शन। VellumPDF गणना आपके डिवाइस पर करता है। चलाने के लिए कोई सर्वर नहीं, इसलिए राशन में बाँटने को कुछ नहीं: न सीमा, न खाता, न वॉटरमार्क। और चूँकि आपकी फ़ाइल कहीं जाती ही नहीं, बाद में मिटाने को कुछ नहीं बचता, यहाँ या कहीं और।',
    },
    gestesEyebrow: 'छह काम के काम',
    gestesTitle: 'जो आप सचमुच करेंगे।',
    gestes: [
      {
        title: 'बहुत भारी फ़ाइल को पास कराना',
        body: 'गुणवत्ता का स्तर अपनी पसंद से चुनकर आकार घटाएँ, पोर्टल की सीमा के नीचे आने तक।',
      },
      {
        title: 'किसी सटीक सीमा के नीचे काटना',
        body: 'जब कंप्रेशन काफ़ी न हो, ऐसे टुकड़े बनाएँ जिनमें से हर एक घोषित सीमा के भीतर आए।',
      },
      {
        title: 'सारे कागज़ात एक ही PDF में जोड़ना',
        body: 'डिग्री, पत्र और प्रमाण पत्र को फ़ॉर्म द्वारा माँगे गए क्रम में, एक ही दस्तावेज़ में जोड़ें।',
      },
      {
        title: 'फ़ाइल के पृष्ठों पर नंबर डालना',
        body: 'पूरे सेट को लगातार पृष्ठ संख्या दें, ताकि किसी कागज़ को उसके नंबर से उद्धृत किया जा सके।',
      },
      {
        title: 'जो माँगा नहीं गया उसे छिपाना',
        body: 'बनने वाली फ़ाइल से कोई खाता नंबर, पता या राशि हटाएँ, उसे ढकें नहीं।',
      },
      {
        title: 'अगर जमा करने के लिए ज़रूरी हो तो PDF/A बनाना',
        body: 'उस आर्काइव फ़ॉर्मेट में बदलें जिसकी कुछ प्रशासनिक संस्थाएँ और विश्वविद्यालय माँग करते हैं।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF आपकी जगह आपकी फ़ाइल नहीं भरता, आपका पत्र दोबारा नहीं पढ़ता और यह नहीं जाँचता कि माँगे गए सारे कागज़ात उसमें हैं या नहीं। वह कुछ नहीं रखता: नतीजा डाउनलोड किए बिना टैब बंद करें तो उसमें से कुछ नहीं बचता। यह स्थानीय प्रोसेसिंग की कीमत है — और ठीक यही इस बात की गारंटी है कि आपके बैंक स्टेटमेंट की कोई प्रति किसी और के सर्वर पर पड़ी नहीं रहती।',
    },
    final: {
      badge: 'आगे बढ़ाइए',
      title: 'अस्वीकृत फ़ाइल को अगले दिन शायद ही सुधारा जा सकता है।',
      body: 'आवेदन की समय-सीमाओं पर मोलभाव नहीं होता। अगर VellumPDF ने आपको अस्वीकृत जमा से बचाया है, तो सबसे काम की बात यह है कि उन लोगों को बताएँ जो आपकी ही जैसी फ़ाइल जमा करते हैं। साइट सबके लिए मुफ़्त है और मुफ़्त रहेगी: न खाता बनाना है, न ऐप इंस्टॉल करना है, न कोई सशुल्क संस्करण जो कोई टूल खोले।',
      ctaPrimary: 'मेरी फ़ाइल तैयार करें',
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
    eyebrow: 'لملف مطلوب إيداعه',
    title: 'ترفض البوابة ملفك عند الساعة 23:40.',
    intro:
      'طلب التحاق، أو منحة، أو قبول، أو طلب تدريب أو سكن: الملف جاهز والمنصة ترفضه. إما ثقيل جدًا، أو عدة ملفات في حين يُقبل ملف واحد فقط، أو مستندات تقول أكثر مما ينبغي. وتُحلّ هذه الحالات الثلاث في المتصفح، بلا حساب وبلا حصص — ولا تذهب مستنداتك الداعمة إلى أي مكان. وتجمع أداة «تجميع ملف الطلب» ذلك كله: فهي توحّد مستنداتك في ملف PDF واحد، مع صفحة غلاف وفهرس وترقيم وإشارات مرجعية، بحجم دون ما تشترطه البوابة.',
    momentsEyebrow: 'ثلاثة رفضات كلاسيكية',
    momentsTitle: 'ما تقوله البوابة، وما يجب فعله.',
    moments: [
      {
        title: '«الملف كبير جدًا»',
        body: 'ابدأ بالضغط: فحجم الملف يأتي دائمًا تقريبًا من الصفحات الممسوحة ضوئيًا، لا من النص. وإذا بقي مستند فوق الحد، فقسّمه إلى أجزاء تقع دون الحد — ويُقاس الحجم على الملف الناتج فعلًا، لا بالتقدير. واترك هامشًا: فالبوابة التي تعلن 10 م.ب ترفض أحيانًا ملفًا من 9.9 م.ب بعد ترميز الإرسال.',
      },
      {
        title: '«يُقبل مستند PDF واحد فقط»',
        body: 'الشهادة ورسالة التحفيز والسيرة الذاتية والإفادات: اجمع المستندات بالترتيب المطلوب، ثم رقّم الصفحات. فاللجنة التي تتلقى ثلاثمئة ملف لا تبحث عن الصفحة 14 في ملف بلا ترقيم.',
      },
      {
        title: '«يُرجى إخفاء المعلومات غير المطلوبة»',
        body: 'كشف مصرفي لمنحة، أو كشف راتب لسكن: يُطلب سطر واحد وتعطي ثلاثين. ويزيل التسويد النص فعلًا من الملف الناتج، في حين يترك مستطيل أسود مرسوم فوقه كل شيء مقروءًا تحته، بنسخ ولصق بسيط.',
      },
    ],
    change: {
      heading: 'لماذا هو مجاني، ولماذا يبقى كذلك',
      body: 'ترسل حزم PDF عبر الإنترنت ملفاتك إلى خوادمها: وهذه الحسابات تكلّفها مالًا، فتقنّنها — بضعة ملفات في اليوم، وعلامة مائية، وحساب يجب إنشاؤه، واشتراك في النهاية. أما VellumPDF فيحسب على جهازك. فلا خادم يلزم تمويله، فلا شيء يلزم تقنينه: لا حصص، ولا حساب، ولا علامة مائية. وبما أن ملفك لا يذهب إلى أي مكان، فلا شيء يلزم حذفه بعد ذلك، هنا أو في مكان آخر.',
    },
    gestesEyebrow: 'العمليات الست المفيدة',
    gestesTitle: 'ما ستفعله فعلًا.',
    gestes: [
      {
        title: 'تمرير ملف أثقل من اللازم',
        body: 'تقليل الحجم إلى مستوى الجودة الذي تختاره، حتى يقع دون حد البوابة.',
      },
      {
        title: 'التقسيم دون حد دقيق',
        body: 'عندما لا يكفي الضغط، إنتاج أجزاء يقع كل منها دون السقف المعلن.',
      },
      {
        title: 'جمع كل المستندات في ملف PDF واحد',
        body: 'تجميع الشهادة والرسالة والإفادات بالترتيب الذي يشترطه النموذج، في مستند واحد.',
      },
      {
        title: 'ترقيم صفحات الملف',
        body: 'إعطاء ترقيم متصل للمجموع، ليمكن الاستشهاد بمستند ما برقمه.',
      },
      {
        title: 'إخفاء ما لم يُطلب',
        body: 'إزالة رقم حساب أو عنوان أو مبلغ من الملف الناتج، لا تغطيته.',
      },
      {
        title: 'إنتاج PDF/A إن اشترطه الإيداع',
        body: 'التحويل إلى صيغة الأرشفة التي تطلبها بعض الإدارات والجامعات.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'لا يملأ VellumPDF ملفك نيابةً عنك، ولا يراجع رسالتك، ولا يتحقق من وجود كل المستندات المطلوبة فيه. ولا يحتفظ بشيء: أغلق علامة التبويب دون تنزيل النتيجة فلا يبقى منها شيء. وهذا ثمن المعالجة المحلية — وهو بالضبط ما يضمن ألّا تنام نسخة من كشفك المصرفي على خادم شخص آخر.',
    },
    final: {
      badge: 'للتمرير',
      title: 'الملف المرفوض نادرًا ما يُستدرك في اليوم التالي.',
      body: 'مهل التقدم لا تقبل التفاوض. فإذا جنّبك VellumPDF إيداعًا مرفوضًا، فأنفع ما تفعله أن تحدّث به من يقدّمون الملف نفسه. والموقع مجاني للجميع وسيبقى كذلك: لا حساب يجب إنشاؤه، ولا تطبيق يجب تثبيته، ولا نسخة مدفوعة تفتح أداة.',
      ctaPrimary: 'تجميع ملف الطلب',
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
    eyebrow: 'สำหรับแฟ้มที่ต้องยื่น',
    title: 'ระบบปฏิเสธแฟ้มของคุณตอน 23:40 น.',
    intro:
      'ใบสมัครงาน ทุนการศึกษา การรับเข้าเรียน คำขอฝึกงานหรือที่พัก แฟ้มพร้อมแล้วแต่แพลตฟอร์มปฏิเสธ ไฟล์ใหญ่เกินไป รับไฟล์เดียวแต่มีหลายไฟล์ หรือเอกสารที่เปิดเผยมากเกินไป ทั้งสามกรณีนี้จัดการได้ในเบราว์เซอร์ โดยไม่ต้องมีบัญชีและไม่มีโควตา และหลักฐานของคุณไม่ถูกส่งไปที่ไหน เครื่องมือ “จัดทำแฟ้มเอกสาร” ทำต่อเนื่องให้ทั้งหมด รวมเอกสารของคุณเป็น PDF เดียว พร้อมหน้าปก สารบัญ เลขหน้า และบุ๊กมาร์ก ในขนาดที่พอร์ทัลต้องการ',
    momentsEyebrow: 'สามการปฏิเสธที่พบบ่อย',
    momentsTitle: 'สิ่งที่พอร์ทัลบอก และสิ่งที่ต้องทำ',
    moments: [
      {
        title: '“ไฟล์ใหญ่เกินไป”',
        body: 'เริ่มจากบีบอัด น้ำหนักของแฟ้มแทบทุกครั้งมาจากหน้าที่สแกน ไม่ใช่ข้อความ หากเอกสารใดยังเกินอยู่ ให้แบ่งเป็นส่วนที่อยู่ใต้ขีดจำกัด ขนาดวัดจากไฟล์ที่สร้างจริง ไม่ใช่ประมาณ และเผื่อไว้บ้าง พอร์ทัลที่ประกาศ 10 MB บางครั้งปฏิเสธไฟล์ 9.9 MB เมื่อการส่งถูกเข้ารหัสแล้ว',
      },
      {
        title: '“รับเอกสาร PDF เพียงไฟล์เดียว”',
        body: 'ประกาศนียบัตร จดหมายแสดงเจตจำนง ประวัติย่อ หนังสือรับรอง รวมเอกสารตามลำดับที่ขอ แล้วใส่เลขหน้า คณะกรรมการที่ได้รับแฟ้มสามร้อยฉบับจะไม่ไล่หาหน้า 14 ในไฟล์ที่ไม่มีเลขหน้า',
      },
      {
        title: '“กรุณาปกปิดข้อมูลที่ไม่ได้ขอ”',
        body: 'รายการเดินบัญชีสำหรับทุนการศึกษา สลิปเงินเดือนสำหรับที่พัก ขอเพียงบรรทัดเดียวแต่คุณให้สามสิบบรรทัด การปกปิดข้อมูลลบข้อความออกจากไฟล์ที่สร้างขึ้นจริง ในขณะที่สี่เหลี่ยมสีดำที่วาดทับยังทำให้อ่านทุกอย่างข้างใต้ได้ด้วยการคัดลอกแล้ววางเพียงครั้งเดียว',
      },
    ],
    change: {
      heading: 'ทำไมจึงฟรี และทำไมจึงฟรีต่อไป',
      body: 'ชุดเครื่องมือ PDF ออนไลน์ส่งไฟล์ของคุณไปยังเซิร์ฟเวอร์ของตน การคำนวณนี้มีต้นทุน พวกเขาจึงจำกัดการใช้ ได้แก่ ไม่กี่ไฟล์ต่อวัน ลายน้ำ บัญชีที่ต้องสร้าง และท้ายที่สุดคือค่าสมาชิก VellumPDF คำนวณบนอุปกรณ์ของคุณ ไม่มีเซิร์ฟเวอร์ที่ต้องจ่ายค่าใช้จ่าย จึงไม่มีอะไรต้องจำกัด ไม่มีโควตา ไม่มีบัญชี ไม่มีลายน้ำ และเมื่อแฟ้มของคุณไม่ถูกส่งไปที่ไหน ก็ไม่มีอะไรต้องลบภายหลัง ทั้งที่นี่และที่อื่น',
    },
    gestesEyebrow: 'หกงานที่มีประโยชน์',
    gestesTitle: 'สิ่งที่คุณจะได้ทำจริง',
    gestes: [
      {
        title: 'ทำให้แฟ้มที่ใหญ่เกินไปส่งได้',
        body: 'ลดน้ำหนักตามระดับคุณภาพที่คุณเลือก จนต่ำกว่าขีดจำกัดของพอร์ทัล',
      },
      {
        title: 'แบ่งให้ต่ำกว่าขีดจำกัดที่แน่นอน',
        body: 'เมื่อการบีบอัดไม่พอ ให้สร้างส่วนที่แต่ละส่วนอยู่ใต้เพดานที่ประกาศไว้',
      },
      {
        title: 'รวมเอกสารทั้งหมดเป็น PDF เดียว',
        body: 'ประกอบประกาศนียบัตร จดหมาย และหนังสือรับรองตามลำดับที่แบบฟอร์มกำหนด เป็นเอกสารเดียว',
      },
      {
        title: 'ใส่เลขหน้าให้แฟ้ม',
        body: 'ใส่เลขหน้าต่อเนื่องให้ทั้งชุด เพื่อให้อ้างอิงเอกสารด้วยเลขหน้าได้',
      },
      {
        title: 'ปกปิดสิ่งที่ไม่ได้ขอ',
        body: 'ลบเลขบัญชี ที่อยู่ หรือจำนวนเงินออกจากไฟล์ที่สร้างขึ้นจริง ไม่ใช่เพียงปิดทับ',
      },
      {
        title: 'สร้าง PDF/A หากการยื่นต้องการ',
        body: 'แปลงเป็นรูปแบบเก็บถาวรที่หน่วยงานราชการและมหาวิทยาลัยบางแห่งต้องการ',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่กรอกแฟ้มแทนคุณ ไม่ตรวจทานจดหมายของคุณ และไม่ตรวจว่ามีเอกสารที่ต้องการครบทุกฉบับ ไม่เก็บสิ่งใดไว้ หากปิดแท็บโดยไม่ได้ดาวน์โหลดผลลัพธ์ ก็ไม่เหลืออะไร นี่คือราคาของการประมวลผลในเครื่อง และเป็นสิ่งที่รับประกันว่าไม่มีสำเนารายการเดินบัญชีของคุณนอนอยู่บนเซิร์ฟเวอร์ของคนอื่น',
    },
    final: {
      badge: 'ช่วยบอกต่อ',
      title: 'แฟ้มที่ถูกปฏิเสธแทบแก้ไม่ทันในวันรุ่งขึ้น',
      body: 'กำหนดเวลาสมัครต่อรองไม่ได้ หาก VellumPDF ช่วยคุณให้พ้นจากการยื่นที่ถูกปฏิเสธ สิ่งที่มีประโยชน์ที่สุดคือบอกคนที่ยื่นแฟ้มเดียวกับคุณ เว็บไซต์ฟรีสำหรับทุกคนและจะฟรีต่อไป ไม่ต้องสร้างบัญชี ไม่ต้องติดตั้งแอปพลิเคชัน และไม่มีเวอร์ชันเสียเงินที่ปลดล็อกเครื่องมือ',
      ctaPrimary: 'จัดทำแฟ้มของฉัน',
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
    eyebrow: '提出する書類一式のために',
    title: 'ポータルが、23時40分に書類一式を受け付けてくれません。',
    intro:
      '就職の応募、奨学金、入学、インターンシップ、賃貸の申込み。書類一式は揃っているのに、プラットフォームに拒否されます。重すぎる、1つしか受け付けないのに複数のファイルがある、あるいは書類が語りすぎている。この3つの場合は、ブラウザー上で、アカウントも割り当てもなしに解決できます。証明書類は、どこにも送信されません。「書類一式を作成」ツールがすべてをつなぎます。書類を1つのPDFにまとめ、表紙、目次、ページ番号、しおりを付け、ポータルが求めるサイズ以下に収めます。',
    momentsEyebrow: '定番の3つの拒否',
    momentsTitle: 'ポータルの言い分と、すべきこと。',
    moments: [
      {
        title: '「ファイルが大きすぎます」',
        body: 'まず圧縮してください。書類一式の重さは、ほとんどの場合、テキストではなく、スキャンしたページから来ています。それでも1つの書類が上限を超える場合は、上限以下に収まるパートに分割します。サイズは、実際に作成されたファイルで測定され、見積もりではありません。そして余裕を残してください。10 MBと表示するポータルが、送信時のエンコード後に、9.9 MBのファイルを拒否することがあります。',
      },
      {
        title: '「PDFのドキュメントを1つだけ受け付けます」',
        body: '卒業証書、志望動機書、履歴書、証明書。求められた順序で書類をまとめ、ページ番号を付けてください。300件の書類一式を受け取る選考委員会は、ページ番号のないファイルの中から、14ページ目を探してはくれません。',
      },
      {
        title: '「求めていない情報は隠してください」',
        body: '奨学金のための銀行の取引明細書、賃貸のための給与明細。求められているのは1行だけなのに、30行を渡してしまいます。墨消しは、作成されたファイルからテキストを本当に取り除きます。上に黒い四角形を描いただけでは、下がすべて読めてしまい、コピーして貼り付けるだけで見えてしまいます。',
      },
    ],
    change: {
      heading: 'なぜ無料なのか、そしてなぜ無料であり続けるのか',
      body: 'オンラインのPDFサービスは、ファイルを自社のサーバーに送ります。その計算には費用がかかるため、利用を制限します。1日に使えるファイル数が少ない、透かしが入る、アカウントを作る必要がある、最後に購読をすすめられる、といった形です。VellumPDFは、お使いのデバイス上で計算します。資金を要するサーバーがないので、制限するものもありません。割り当てもアカウントも透かしもありません。そして、書類一式はどこにも送信されないので、あとで消すべきものも、ここにも他の場所にも、ありません。',
    },
    gestesEyebrow: '役に立つ6つの操作',
    gestesTitle: '実際に行うこと。',
    gestes: [
      {
        title: '重すぎる書類一式を通す',
        body: '選んだ画質レベルで、ポータルの上限を下回るまで、サイズを小さくします。',
      },
      {
        title: '正確な上限以下に分割する',
        body: '圧縮だけでは足りないとき、告知された上限を、それぞれが下回るパートを作ります。',
      },
      {
        title: 'すべての書類を1つのPDFにまとめる',
        body: '卒業証書、志望動機書、証明書を、フォームが求める順序で、1つのドキュメントにつなげます。',
      },
      {
        title: '書類一式にページ番号を付ける',
        body: '全体に通しのページ番号を付け、各書類を番号で引用できるようにします。',
      },
      {
        title: '求められていないものを隠す',
        body: '口座番号、住所、金額を、覆うのではなく、作成されたファイルから取り除きます。',
      },
      {
        title: '手続きで求められる場合は、PDF/Aにする',
        body: '一部の行政機関や大学が求める、保存用の形式に変換します。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、あなたに代わって書類一式に記入することも、志望動機書を添削することも、求められる書類がすべて揃っているかを確認することもしません。何も保管しません。結果をダウンロードせずにタブを閉じれば、何も残りません。これがローカル処理の代償であり、まさに、あなたの銀行の取引明細書の写しが、他人のサーバーに保管されたままにならない保証です。',
    },
    final: {
      badge: '共有のために',
      title: '拒否された書類一式を、翌日に取り戻せることは、めったにありません。',
      body: '応募の期限は、交渉できません。VellumPDFが、拒否される送信を避ける助けになったなら、同じ書類一式を出す人に、そのことを伝えるのが、いちばん役に立ちます。サイトは、すべての人に無料で、これからもそうです。アカウントの作成も、アプリのインストールも、ツールを解除する有料版もありません。',
      ctaPrimary: '自分の書類一式を作成',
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
    eyebrow: 'Для досьє, яке треба подати',
    title: 'Портал відхиляє Ваше досьє о 23:40.',
    intro:
      'Заявка на роботу, стипендію, вступ, стажування чи оренду: досьє готове, а платформа його відхиляє. Надто важке, кілька файлів, коли приймається лише один, або документи, які розкривають забагато. Ці три випадки вирішуються в браузері, без облікового запису й без квоти, а Ваші підтвердні документи нікуди не надсилаються. Інструмент «Зібрати досьє» поєднує все: він збирає Ваші документи в один PDF, із титульною сторінкою, змістом, нумерацією та закладками, нижче за розмір, якого вимагає портал.',
    momentsEyebrow: 'Три класичні відмови',
    momentsTitle: 'Що каже портал і що треба зробити.',
    moments: [
      {
        title: '«Файл завеликий»',
        body: 'Почніть зі стиснення: вага досьє майже завжди походить зі сканованих сторінок, а не з тексту. Якщо якийсь документ усе ще перевищує ліміт, розділіть його на частини, що вміщаються під лімітом: розмір вимірюється на фактично створеному файлі, а не оцінюється. І залиште запас: портал, який оголошує 10 МБ, іноді відхиляє файл на 9,9 МБ після того, як надсилання закодовано.',
      },
      {
        title: '«Приймається лише один PDF-документ»',
        body: 'Диплом, мотиваційний лист, резюме, сертифікати: зберіть документи в потрібному порядку й пронумеруйте сторінки. Комісія, яка отримує триста досьє, не шукатиме сторінку 14 у файлі без нумерації.',
      },
      {
        title: '«Приховайте незапитану інформацію»',
        body: 'Банківська виписка для стипендії, розрахунковий листок для оренди: просять лише один рядок, а Ви надаєте тридцять. Приховування справді видаляє текст зі створеного файлу, тоді як чорний прямокутник, намальований зверху, залишає все читабельним під ним: достатньо простого копіювання та вставлення.',
      },
    ],
    change: {
      heading: 'Чому це безкоштовно і чому так залишиться',
      body: 'Онлайн-набори PDF-інструментів надсилають Ваші файли на свої сервери: ці обчислення коштують грошей, тож вони їх нормують: кілька файлів на день, водяний знак, обліковий запис, який треба створити, підписка наприкінці. VellumPDF обчислює на Вашому пристрої. Немає сервера, який треба фінансувати, отже, нічого нормувати: без квоти, без облікового запису, без водяного знака. А оскільки Ваше досьє нікуди не надсилається, потім нічого видаляти, ні тут, ні деінде.',
    },
    gestesEyebrow: 'Шість корисних дій',
    gestesTitle: 'Що Ви справді робитимете.',
    gestes: [
      {
        title: 'Пропустити надто важке досьє',
        body: 'Зменшити розмір до обраного Вами рівня якості, доки він не стане нижчим за ліміт порталу.',
      },
      {
        title: 'Розділити нижче точного ліміту',
        body: 'Коли стиснення недостатньо, створити частини, кожна з яких вміщується під оголошеною межею.',
      },
      {
        title: 'Зібрати всі документи в один PDF',
        body: 'Обʼєднати диплом, лист і сертифікати в порядку, якого вимагає форма, в один документ.',
      },
      {
        title: 'Пронумерувати сторінки досьє',
        body: 'Надати всьому набору наскрізну нумерацію, щоб на кожен документ можна було посилатися за номером.',
      },
      {
        title: 'Приховати те, чого не просять',
        body: 'Видалити зі створеного файлу номер рахунку, адресу чи суму, а не закривати їх.',
      },
      {
        title: 'Створити PDF/A, якщо цього вимагає процедура',
        body: 'Конвертувати у формат архівування, якого вимагають деякі адміністрації та університети.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF не заповнює Ваше досьє замість Вас, не перевіряє Ваш лист і не звіряє, чи всі потрібні документи на місці. Він нічого не зберігає: закрийте вкладку, не завантаживши результат, і нічого не залишиться. Це ціна локальної обробки, і саме вона гарантує, що жодна копія Вашої банківської виписки не залишиться на чужому сервері.',
    },
    final: {
      badge: 'Щоб поділитися',
      title: 'Відхилене досьє рідко вдається виправити наступного дня.',
      body: 'Терміни подання заявок не обговорюються. Якщо VellumPDF уберіг Вас від відхиленого відправлення, найкорисніше — розповісти про це тим, хто подає таке саме досьє, як Ваше. Сайт безкоштовний для всіх і залишиться таким: без облікового запису, який треба створювати, без застосунку, який треба встановлювати, без платної версії, що відкриває якийсь інструмент.',
      ctaPrimary: 'Зібрати моє досьє',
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
    eyebrow: '제출해야 하는 서류를 위해',
    title: '포털이 밤 11시 40분에 서류를 거부합니다.',
    intro:
      '입사 지원, 장학금, 입학, 인턴십, 임대 신청: 서류는 준비되었는데 플랫폼이 거부합니다. 용량이 너무 크거나, 파일 하나만 받는데 여러 개이거나, 서류가 너무 많은 것을 드러내기 때문입니다. 이 세 가지는 계정도 할당량도 없이 브라우저에서 해결할 수 있으며, 증빙 서류는 어디로도 전송되지 않습니다. 「제출 서류 묶음 만들기」 도구가 모든 것을 이어서 처리합니다. 서류를 표지, 목차, 페이지 번호, 책갈피가 있는 하나의 PDF로 모으고 포털이 요구하는 용량 이하로 맞춥니다.',
    momentsEyebrow: '흔한 세 가지 거부 사유',
    momentsTitle: '포털이 말하는 것과 해야 할 일.',
    moments: [
      {
        title: '「파일이 너무 큽니다」',
        body: '먼저 압축하세요. 서류 묶음의 용량은 대개 텍스트가 아니라 스캔한 페이지에서 나옵니다. 문서 하나가 그래도 크다면 제한 이하로 들어가는 여러 부분으로 나누세요. 용량은 추정이 아니라 실제로 만들어진 파일에서 측정합니다. 그리고 여유를 두세요. 10 MB라고 안내하는 포털도 전송 과정의 인코딩 뒤에는 9.9 MB 파일을 거부하는 경우가 있습니다.',
      },
      {
        title: '「PDF 문서 하나만 허용됩니다」',
        body: '학위증, 자기소개서, 이력서, 증명서: 요청된 순서대로 서류를 모으고 페이지 번호를 매기세요. 서류 300건을 받는 심사 위원은 페이지 번호가 없는 파일에서 14페이지를 찾아 주지 않습니다.',
      },
      {
        title: '「요청하지 않은 정보는 가려 주세요」',
        body: '장학금에 은행 거래 내역서, 임대에 급여명세서: 요청한 것은 한 줄인데 서른 줄을 내게 됩니다. 가리기는 생성된 파일에서 텍스트를 실제로 제거하지만, 위에 그린 검은 사각형은 복사하여 붙여넣기만 해도 아래가 그대로 읽힙니다.',
      },
    ],
    change: {
      heading: '왜 무료인지, 그리고 왜 계속 무료인지',
      body: '온라인 PDF 도구는 파일을 자신들의 서버로 보냅니다. 그 계산에는 비용이 들기 때문에 하루에 처리할 수 있는 파일 수 제한, 워터마크, 만들어야 하는 계정, 마지막의 구독 같은 방식으로 이를 제한합니다. VellumPDF는 사용자의 기기에서 계산합니다. 비용을 대야 할 서버가 없으니 제한할 것도 없습니다: 할당량도, 계정도, 워터마크도 없습니다. 그리고 서류가 어디로도 전송되지 않으므로 나중에 이곳에서든 다른 곳에서든 지울 것도 남지 않습니다.',
    },
    gestesEyebrow: '유용한 여섯 가지 작업',
    gestesTitle: '실제로 하게 될 일.',
    gestes: [
      {
        title: '너무 큰 서류 묶음 제출하기',
        body: '포털의 제한 이하가 될 때까지 원하는 화질 수준으로 용량을 줄이세요.',
      },
      {
        title: '정해진 제한 이하로 나누기',
        body: '압축만으로 부족할 때, 각각 안내된 상한 이하로 들어가는 부분들을 만드세요.',
      },
      {
        title: '모든 서류를 PDF 하나로 모으기',
        body: '학위증, 편지, 증명서를 양식이 요구하는 순서대로 문서 하나로 병합하세요.',
      },
      {
        title: '서류 묶음의 페이지 번호 매기기',
        body: '전체에 연속된 페이지 번호를 붙여 각 서류를 번호로 인용할 수 있게 하세요.',
      },
      {
        title: '요청하지 않은 내용 가리기',
        body: '계좌 번호, 주소, 금액을 덮어씌우는 대신 생성된 파일에서 제거하세요.',
      },
      {
        title: '절차에서 요구하면 PDF/A 만들기',
        body: '일부 행정 기관과 대학이 요구하는 보관용 형식으로 변환하세요.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 대신 서류를 작성해 주지 않고, 자기소개서를 검토해 주지 않으며, 요구된 서류가 모두 있는지 확인하지 않습니다. 아무것도 저장하지 않습니다. 결과를 내려받지 않고 탭을 닫으면 아무것도 남지 않습니다. 이것이 로컬 처리의 대가이며, 바로 그 덕분에 은행 거래 내역서 사본이 다른 사람의 서버에 저장되어 남지 않습니다.',
    },
    final: {
      badge: '공유하기',
      title: '거부된 서류 묶음은 다음 날 만회하기 어렵습니다.',
      body: '지원 마감은 협상할 수 없습니다. VellumPDF 덕분에 서류가 거부되는 일을 피했다면, 같은 서류를 내는 사람들에게 알려 주시는 것이 가장 큰 도움입니다. 이 사이트는 모두에게 무료이며 앞으로도 그렇습니다. 만들어야 하는 계정도, 설치할 앱도, 도구를 잠금 해제하는 유료 버전도 없습니다.',
      ctaPrimary: '내 서류 묶음 만들기',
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
    eyebrow: 'Для досье, которое нужно подать',
    title: 'Портал отклоняет ваше досье в 23:40.',
    intro:
      'Заявка кандидата, стипендия, поступление, заявка на стажировку или на жильё: досье готово, а платформа его отклоняет. Слишком тяжёлый файл, несколько файлов, когда принимается только один, или документы, которые говорят слишком много. Эти три случая решаются в браузере, без аккаунта и без квоты — и ваши подтверждающие документы никуда не уходят. Инструмент «Собрать досье» делает всё сразу: он объединяет ваши документы в один PDF с титульным листом, оглавлением, нумерацией страниц и закладками, в пределах размера, который требует портал.',
    momentsEyebrow: 'Три классических отказа',
    momentsTitle: 'Что говорит портал и что нужно делать.',
    moments: [
      {
        title: '«Файл слишком большой»',
        body: 'Начните со сжатия: вес досье почти всегда определяют отсканированные страницы, а не текст. Если какой-то документ остаётся больше лимита, разрежьте его на части, укладывающиеся в предел, — размер измеряется на реально созданном файле, а не оценивается. И оставьте запас: портал, заявляющий 10 МБ, иногда отклоняет файл в 9,9 МБ после кодирования при отправке.',
      },
      {
        title: '«Принимается только один PDF-документ»',
        body: 'Диплом, мотивационное письмо, резюме, справки: объедините документы в запрошенном порядке, затем пронумеруйте страницы. Комиссия, получающая триста досье, не станет искать страницу 14 в файле без нумерации.',
      },
      {
        title: '«Просим скрыть информацию, которая не запрашивалась»',
        body: 'Банковская выписка для стипендии, расчётный листок для жилья: просят одну строку, а вы отдаёте тридцать. Скрытие данных по-настоящему удаляет текст из созданного файла, тогда как чёрный прямоугольник, нарисованный сверху, оставляет всё читаемым под ним — простым копированием.',
      },
    ],
    change: {
      heading: 'Почему это бесплатно и почему так останется',
      body: 'Онлайн-сервисы для PDF отправляют ваши файлы на свои серверы: эти вычисления стоят им денег, поэтому они их нормируют — несколько файлов в день, водяной знак, аккаунт, который нужно создать, и в конце подписка. VellumPDF считает на вашем устройстве. Нет сервера, который нужно оплачивать, а значит, нечего нормировать: ни квоты, ни аккаунта, ни водяного знака. А поскольку ваше досье никуда не уходит, потом нечего удалять — ни здесь, ни где-либо ещё.',
    },
    gestesEyebrow: 'Шесть полезных действий',
    gestesTitle: 'Что вы будете делать на самом деле.',
    gestes: [
      {
        title: 'Пропустить слишком тяжёлое досье',
        body: 'Уменьшить вес до выбранного вами уровня качества, пока не уложитесь в лимит портала.',
      },
      {
        title: 'Разрезать под точный лимит',
        body: 'Когда сжатия недостаточно, получить части, каждая из которых укладывается в объявленный предел.',
      },
      {
        title: 'Собрать все документы в один PDF',
        body: 'Объединить диплом, письмо и справки в порядке, который требует форма, в один документ.',
      },
      {
        title: 'Пронумеровать страницы досье',
        body: 'Задать всему досье сквозную нумерацию, чтобы на документ можно было сослаться по номеру.',
      },
      {
        title: 'Скрыть то, что не запрашивалось',
        body: 'Убрать из созданного файла номер счёта, адрес или сумму, а не закрыть их.',
      },
      {
        title: 'Создать PDF/A, если этого требует подача',
        body: 'Преобразовать в архивный формат, которого требуют некоторые ведомства и университеты.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF не заполняет ваше досье за вас, не вычитывает ваше письмо и не проверяет, что в нём есть все необходимые документы. Он ничего не хранит: закройте вкладку, не скачав результат, — и ничего не останется. Это цена локальной обработки — и именно это гарантирует, что никакая копия вашей банковской выписки не лежит на чужом сервере.',
    },
    final: {
      badge: 'Передайте дальше',
      title: 'Отклонённое досье редко удаётся исправить на следующий день.',
      body: 'Сроки подачи заявок не обсуждаются. Если VellumPDF избавил вас от отклонённой подачи, самое полезное — рассказать о нём тем, кто подаёт такое же досье, как вы. Сайт бесплатен для всех и останется таким: не нужно создавать аккаунт, устанавливать приложение, и нет платной версии, которая открывает какой-то инструмент.',
      ctaPrimary: 'Собрать моё досье',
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
    eyebrow: '面向需要提交的材料',
    title: '晚上 11 点 40 分，门户拒收了您的材料。',
    intro:
      '申请、奖学金、入学、实习或租房：材料已经备好，平台却把它退了回来。文件太大，只接受一个文件却传了好几个，或者有些材料透露得太多。这三种情况都可以在浏览器中解决，无需账号，没有配额——而且您的证明材料哪里也不去。“整理材料包”工具会把这一切串起来：它把您的各项材料合并为一个 PDF，附带封面、目录、页码和书签，大小符合门户的要求。',
    momentsEyebrow: '三种典型的拒收',
    momentsTitle: '门户怎么说，该怎么做。',
    moments: [
      {
        title: '“文件过大”',
        body: '先压缩：一份材料的体积几乎总是来自扫描的页面，而不是文字。如果某项材料仍然超出，就把它拆成若干部分，使每一部分都在限制之内——大小是按实际生成的文件测量的，而不是估算的。另外要留有余量：门户声称限制 10 MB，有时一个 9.9 MB 的文件在上传编码之后也会被拒收。',
      },
      {
        title: '“只接受一个 PDF 文档”',
        body: '学位证书、动机信、个人简历、证明：把各项材料按要求的顺序合并，然后添加页码。一个要收到三百份材料的评审委员会，不会在没有页码的文件里去找第 14 页。',
      },
      {
        title: '“请遮盖未要求提供的信息”',
        body: '为了奖学金提供银行对账单，为了租房提供工资单：对方只要一行，您却给了三十行。涂黑会真正把文字从生成的文件中删除，而盖在上面的黑色矩形，只需一次复制粘贴，就能让下面的一切都看得见。',
      },
    ],
    change: {
      heading: '为什么它免费，又为什么会一直免费',
      body: '在线 PDF 套件会把您的文件发送到它们的服务器：这些计算要花它们的钱，所以它们要限量供应——每天几个文件、一个水印、一个需要创建的账号、最后还有一个订阅。VellumPDF 在您的设备上计算。没有服务器需要出钱，也就没有什么需要限量：没有配额，没有账号，没有水印。而且因为您的材料哪里也不去，之后也没有什么需要删除，不管是在这里，还是在别处。',
    },
    gestesEyebrow: '六项实用操作',
    gestesTitle: '您真正会做的事。',
    gestes: [
      {
        title: '让过大的材料通过',
        body: '按您选择的质量级别缩小体积，直到低于门户的限制。',
      },
      {
        title: '按精确的限制拆分',
        body: '当压缩还不够时，生成若干部分，使每一部分都在所公布的上限之内。',
      },
      {
        title: '把所有材料合并为一个 PDF',
        body: '按表格要求的顺序，把学位证书、信件和证明组装成一个文档。',
      },
      {
        title: '为材料添加页码',
        body: '为整体添加连续的页码，以便可以通过页码来引用某项材料。',
      },
      {
        title: '遮盖未要求提供的内容',
        body: '把账号、地址或金额从生成的文件中去除，而不是盖住它。',
      },
      {
        title: '提交要求时，生成 PDF/A',
        body: '转换为某些行政机构和大学所要求的归档格式。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 不会替您填写材料，不会审读您的信，也不会核对所要求的全部材料是否齐全。它不保存任何东西：如果您没有下载结果就关闭了标签页，就什么也不会留下。这是本地处理的代价——而这恰恰保证了，您的银行对账单没有任何副本留在别人的服务器上。',
    },
    final: {
      badge: '请传出去',
      title: '被退回的材料，第二天很难再补救。',
      body: '申请的截止日期没法商量。如果 VellumPDF 帮您避免了一次被拒收的提交，最有用的做法就是告诉那些要提交和您相同材料的人。本站对所有人免费，并将一直免费：无需创建账号，无需安装应用，也没有解锁某个工具的付费版本。',
      ctaPrimary: '整理我的材料包',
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
    eyebrow: 'Do złożenia dokumentacji',
    title: 'Portal odrzuca Twoją dokumentację o 23:40.',
    intro:
      'Podanie o pracę, stypendium, przyjęcie, staż albo wynajem: dokumentacja jest gotowa, a platforma ją odrzuca. Za ciężka, kilka plików, gdy akceptowany jest tylko jeden, albo dokumenty, które mówią za dużo. Te trzy przypadki rozwiązuje się w przeglądarce, bez konta i bez limitu, a Twoje zaświadczenia nigdzie nie są wysyłane. Narzędzie „Zmontuj dokumentację” łączy wszystko: zbiera Twoje dokumenty w jeden plik PDF, ze stroną tytułową, spisem treści, numeracją stron i zakładkami, poniżej rozmiaru wymaganego przez portal.',
    momentsEyebrow: 'Trzy klasyczne odrzucenia',
    momentsTitle: 'Co mówi portal i co trzeba zrobić.',
    moments: [
      {
        title: '„Plik zbyt duży”',
        body: 'Zacznij od kompresji: waga dokumentacji niemal zawsze pochodzi ze zeskanowanych stron, a nie z tekstu. Jeśli dokument nadal przekracza limit, podziel go na części mieszczące się poniżej limitu: rozmiar jest mierzony na faktycznie wygenerowanym pliku, a nie szacowany. I zostaw margines: portal ogłaszający 10 MB czasem odrzuca plik 9,9 MB po zakodowaniu przesyłki.',
      },
      {
        title: '„Akceptowany jest tylko jeden dokument PDF”',
        body: 'Dyplom, list motywacyjny, CV, zaświadczenia: połącz dokumenty w wymaganej kolejności i ponumeruj strony. Komisja, która otrzymuje trzysta dokumentacji, nie będzie szukać strony 14 w pliku bez numeracji.',
      },
      {
        title: '„Ukryj informacje, o które nie proszono”',
        body: 'Wyciąg bankowy do stypendium, odcinek wypłaty do wynajmu: proszona jest tylko jedna linijka, a Ty przekazujesz trzydzieści. Zaczernienie naprawdę usuwa tekst z wygenerowanego pliku, podczas gdy czarny prostokąt narysowany na wierzchu zostawia wszystko czytelne pod spodem, przy zwykłym kopiuj-wklej.',
      },
    ],
    change: {
      heading: 'Dlaczego to jest darmowe i dlaczego takie pozostanie',
      body: 'Pakiety PDF online wysyłają Twoje pliki na swoje serwery: te obliczenia kosztują pieniądze, więc je racjonują — kilka plików dziennie, znak wodny, konto do założenia, subskrypcja na koniec. VellumPDF liczy na Twoim urządzeniu. Nie ma serwera do finansowania, więc nie ma czego racjonować: bez limitu, bez konta, bez znaku wodnego. A ponieważ Twoja dokumentacja nigdzie nie jest wysyłana, nie ma potem nic do usunięcia, ani tutaj, ani gdzie indziej.',
    },
    gestesEyebrow: 'Sześć przydatnych czynności',
    gestesTitle: 'Co naprawdę zrobisz.',
    gestes: [
      {
        title: 'Przepuścić zbyt ciężką dokumentację',
        body: 'Zmniejszyć wagę na poziomie jakości, który wybierzesz, aż zmieści się poniżej limitu portalu.',
      },
      {
        title: 'Podzielić poniżej określonego limitu',
        body: 'Gdy kompresja nie wystarcza, utworzyć części, z których każda mieści się poniżej ogłoszonego pułapu.',
      },
      {
        title: 'Zebrać wszystkie dokumenty w jednym pliku PDF',
        body: 'Połączyć dyplom, list i zaświadczenia w kolejności wymaganej przez formularz, w jednym dokumencie.',
      },
      {
        title: 'Ponumerować strony dokumentacji',
        body: 'Nadać ciągłą numerację całości, aby każdy dokument mógł być przywołany po numerze.',
      },
      {
        title: 'Ukryć to, o co nie proszono',
        body: 'Usunąć z wygenerowanego pliku numer konta, adres lub kwotę, zamiast go zakrywać.',
      },
      {
        title: 'Utworzyć plik PDF/A, jeśli procedura tego wymaga',
        body: 'Przekonwertować na format archiwizacyjny, którego wymagają niektóre urzędy i uczelnie.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF nie wypełnia za Ciebie dokumentacji, nie sprawdza Twojego listu ani nie weryfikuje, czy wszystkie wymagane dokumenty są obecne. Niczego nie zapisuje: zamknij kartę bez pobrania wyniku i nic nie zostaje. To jest cena lokalnego przetwarzania, i to właśnie ona gwarantuje, że żadna kopia Twojego wyciągu bankowego nie trafi na czyjś serwer.',
    },
    final: {
      badge: 'Do udostępnienia',
      title: 'Odrzucona dokumentacja rzadko daje się naprawić następnego dnia.',
      body: 'Terminów składania podań się nie negocjuje. Jeśli VellumPDF pomógł uniknąć odrzuconej wysyłki, najbardziej przydatne jest opowiedzieć o tym komuś, kto składa tę samą dokumentację co Ty. Strona jest darmowa dla wszystkich i taka pozostanie: żadnego konta do założenia, żadnej aplikacji do zainstalowania, żadnej płatnej wersji odblokowującej narzędzie.',
      ctaPrimary: 'Zmontuj moją dokumentację',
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
    eyebrow: 'Sunulacak bir dosya için',
    title: 'Portal, dosyanızı saat 23.40’ta reddediyor.',
    intro:
      'İş başvurusu, burs, kabul, staj veya kiralama: dosya hazır ve platform onu reddediyor. Çok ağır, yalnızca bir tanesi kabul edilirken birden çok dosya, veya fazlasını söyleyen belgeler. Bu üç durum tarayıcıda, hesap ve kota olmadan çözülür ve belgeleriniz hiçbir yere gönderilmez. «Dosya oluştur» aracı her şeyi zincirler: belgelerinizi kapak sayfası, içindekiler, sayfa numaraları ve yer imleriyle, portalın istediği boyutun altında, tek bir PDF’te birleştirir.',
    momentsEyebrow: 'Üç klasik ret nedeni',
    momentsTitle: 'Portalın söylediği, ve yapılması gereken.',
    moments: [
      {
        title: '«Dosya çok büyük»',
        body: 'Önce sıkıştırarak başlayın: bir dosyanın ağırlığı neredeyse her zaman taranmış sayfalardan gelir, metinden değil. Bir belge hâlâ sınırın üzerindeyse, sınırın altına sığan parçalara bölün: boyut, gerçekten oluşturulan dosyada ölçülür, tahmin edilmez. Ve bir pay bırakın: 10 MB duyuran bir portal, gönderim kodlandıktan sonra bazen 9,9 MB’lık bir dosyayı bile reddeder.',
      },
      {
        title: '«Yalnızca tek bir PDF belgesi kabul edilir»',
        body: 'Diploma, ön yazı, özgeçmiş, sertifikalar: belgeleri istenen sırayla birleştirin ve sayfaları numaralandırın. Üç yüz dosya alan bir jüri, sayfalandırılmamış bir dosyada 14. sayfayı aramayacaktır.',
      },
      {
        title: '«İstenmeyen bilgileri gizleyin»',
        body: 'Bir burs için banka ekstresi, bir kiralama için maaş bordrosu: yalnızca bir satır istenir ve siz otuz tane teslim edersiniz. Karartma, metni oluşturulan dosyadan gerçekten kaldırırken, üzerine çizilen siyah bir dikdörtgen basit bir kopyala-yapıştırla altındaki her şeyi okunabilir bırakır.',
      },
    ],
    change: {
      heading: 'Neden ücretsiz, ve neden öyle kalıyor',
      body: 'Çevrimiçi PDF paketleri dosyalarınızı kendi sunucularına gönderir: bu hesaplama para mal olur, bu yüzden onu kısıtlarlar — günde birkaç dosya, bir filigran, oluşturulacak bir hesap, sonunda bir abonelik. VellumPDF cihazınızda hesaplama yapar. Finanse edilecek bir sunucu yoktur, dolayısıyla kısıtlanacak hiçbir şey yoktur: kota yok, hesap yok, filigran yok. Ve dosyanız hiçbir yere gönderilmediği için, sonradan silinecek hiçbir şey de yoktur, ne burada ne başka bir yerde.',
    },
    gestesEyebrow: 'Altı yararlı işlem',
    gestesTitle: 'Gerçekte ne yapacaksınız.',
    gestes: [
      {
        title: 'Çok ağır bir dosyayı sınırın altına indirin',
        body: 'Seçtiğiniz kalite düzeyinde ağırlığı, portalın sınırının altına inene kadar küçültün.',
      },
      {
        title: 'Kesin bir sınırın altında bölün',
        body: 'Sıkıştırma yeterli olmadığında, her biri duyurulan üst sınırın altına sığan parçalar oluşturun.',
      },
      {
        title: 'Tüm belgeleri tek bir PDF’te birleştirin',
        body: 'Diplomayı, ön yazıyı ve sertifikaları, formun istediği sırayla, tek bir belgede birleştirin.',
      },
      {
        title: 'Dosyanın sayfalarını numaralandırın',
        body: 'Her belgenin numarayla belirtilebilmesi için tüm belgeye sürekli bir sayfa numaralandırması verin.',
      },
      {
        title: 'İstenmeyeni gizleyin',
        body: 'Bir hesap numarasını, bir adresi veya bir tutarı, üzerini kapatmak yerine oluşturulan dosyadan kaldırın.',
      },
      {
        title: 'İşlem gerektiriyorsa bir PDF/A oluşturun',
        body: 'Bazı kurumların ve üniversitelerin istediği arşivleme biçimine dönüştürün.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF, dosyanızı sizin yerinize doldurmaz, ön yazınızı gözden geçirmez ve istenen tüm belgelerin mevcut olup olmadığını kontrol etmez. Hiçbir şeyi saklamaz: sonucu indirmeden sekmeyi kapatın, geriye hiçbir şey kalmaz. Bu, yerel işlemenin bedelidir ve banka ekstrenizin hiçbir kopyasının başkasının sunucusunda saklanmadığını garanti eden de tam olarak budur.',
    },
    final: {
      badge: 'Paylaşılacak',
      title: 'Reddedilen bir dosya, ertesi gün nadiren telafi edilir.',
      body: 'Başvuru süreleri pazarlığa açık değildir. VellumPDF reddedilen bir gönderimi engellediyse, en yararlısı bunu sizinle aynı dosyayı sunanlarla paylaşmaktır. Site herkes için ücretsizdir ve öyle kalacaktır: oluşturulacak hesap yok, kurulacak uygulama yok, bir aracın kilidini açan ücretli bir sürüm yok.',
      ctaPrimary: 'Dosyamı oluştur',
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
    eyebrow: 'Untuk berkas yang perlu diserahkan',
    title: 'Portal menolak berkas Anda pukul 23.40.',
    intro:
      'Lamaran kerja, beasiswa, penerimaan, magang, atau sewa: berkas sudah siap dan platform menolaknya. Terlalu besar, beberapa berkas padahal hanya satu yang diterima, atau dokumen yang mengungkap terlalu banyak. Ketiga kasus ini dapat diselesaikan di peramban, tanpa akun dan tanpa kuota, dan bukti Anda tidak dikirim ke mana pun. Alat «Susun berkas» menangani semuanya sekaligus: menggabungkan dokumen Anda menjadi satu PDF, dengan halaman sampul, daftar isi, penomoran halaman, dan markah, di bawah ukuran yang disyaratkan portal.',
    momentsEyebrow: 'Tiga penolakan klasik',
    momentsTitle: 'Apa yang dikatakan portal, dan apa yang perlu dilakukan.',
    moments: [
      {
        title: '«Berkas terlalu besar»',
        body: 'Mulailah dengan mengompresi: ukuran sebuah berkas hampir selalu berasal dari halaman hasil pindai, bukan dari teksnya. Jika sebuah dokumen masih melebihi batas, bagi menjadi beberapa bagian yang muat di bawah batas tersebut: ukurannya diukur dari berkas yang benar-benar dihasilkan, bukan diperkirakan. Dan sisakan sedikit margin: portal yang mengumumkan 10 MB terkadang menolak berkas 9,9 MB setelah pengiriman disandikan.',
      },
      {
        title: '«Hanya satu dokumen PDF yang diterima»',
        body: 'Ijazah, surat motivasi, riwayat hidup, sertifikat: gabungkan dokumen sesuai urutan yang diminta dan beri nomor halaman. Panitia yang menerima tiga ratus berkas tidak akan mencari halaman 14 dalam berkas tanpa penomoran.',
      },
      {
        title: '«Sembunyikan informasi yang tidak diminta»',
        body: 'Rekening koran untuk beasiswa, slip gaji untuk sewa rumah: hanya satu baris yang diminta dan Anda menyerahkan tiga puluh. Penyensoran benar-benar menghapus teks dari berkas yang dihasilkan, sementara persegi hitam yang digambar di atasnya membiarkan semuanya tetap terbaca di bawahnya, dengan sekadar salin-tempel.',
      },
    ],
    change: {
      heading: 'Mengapa gratis, dan mengapa tetap gratis',
      body: 'Paket PDF daring mengirim berkas Anda ke server mereka: perhitungan itu memerlukan biaya, sehingga mereka membatasinya — sedikit berkas per hari, tanda air, akun yang harus dibuat, langganan di akhir. VellumPDF menghitung di perangkat Anda. Tidak ada server yang perlu dibiayai, sehingga tidak ada yang perlu dibatasi: tanpa kuota, tanpa akun, tanpa tanda air. Dan karena berkas Anda tidak dikirim ke mana pun, tidak ada yang perlu dihapus setelahnya, baik di sini maupun di tempat lain.',
    },
    gestesEyebrow: 'Enam tindakan yang berguna',
    gestesTitle: 'Apa yang akan benar-benar Anda lakukan.',
    gestes: [
      {
        title: 'Mengatasi berkas yang terlalu besar',
        body: 'Mengurangi ukuran pada tingkat kualitas pilihan Anda, hingga berada di bawah batas portal.',
      },
      {
        title: 'Membagi hingga batas yang presisi',
        body: 'Ketika kompresi tidak cukup, menghasilkan bagian-bagian yang masing-masing muat di bawah batas yang diumumkan.',
      },
      {
        title: 'Menggabungkan semua dokumen menjadi satu PDF',
        body: 'Menyatukan ijazah, surat, dan sertifikat sesuai urutan yang disyaratkan formulir, dalam satu dokumen.',
      },
      {
        title: 'Menomori halaman berkas',
        body: 'Memberi penomoran berkelanjutan pada keseluruhan, agar setiap dokumen dapat dirujuk dengan nomornya.',
      },
      {
        title: 'Menyembunyikan yang tidak diminta',
        body: 'Menghapus nomor rekening, alamat, atau jumlah dari berkas yang dihasilkan, alih-alih menutupinya.',
      },
      {
        title: 'Membuat PDF/A jika prosedur mensyaratkannya',
        body: 'Mengonversi ke format pengarsipan yang diminta beberapa instansi dan universitas.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF tidak mengisi berkas Anda untuk Anda, tidak memeriksa surat Anda, maupun memverifikasi apakah semua dokumen yang disyaratkan sudah lengkap. Alat ini tidak menyimpan apa pun: tutup tab tanpa mengunduh hasilnya dan tidak ada yang tersisa. Itulah harga dari pemrosesan lokal, dan justru itulah yang menjamin tidak ada salinan rekening koran Anda yang tersimpan di server milik orang lain.',
    },
    final: {
      badge: 'Untuk dibagikan',
      title: 'Berkas yang ditolak jarang bisa diperbaiki keesokan harinya.',
      body: 'Tenggat waktu lamaran tidak dapat dinegosiasikan. Jika VellumPDF membantu Anda menghindari pengiriman yang ditolak, yang paling berguna adalah menceritakannya kepada orang lain yang menyerahkan berkas serupa dengan Anda. Situs ini gratis untuk semua orang dan akan tetap begitu: tidak perlu membuat akun, tidak perlu memasang aplikasi, tidak ada versi berbayar yang membuka alat tertentu.',
      ctaPrimary: 'Susun berkas saya',
      ctaSecondary: 'Mengapa ini memungkinkan',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat',
      privacyLabel: 'halaman privasi kami',
      mid: ', atau kasus',
      otherLabel: 'siswa',
    },
  },
  nl: {
    eyebrow: 'Voor een dossier dat u moet indienen',
    title: 'Het portaal weigert uw dossier om 23.40 uur.',
    intro:
      'Sollicitatie, beurs, toelating, stage of huurdossier: het dossier is klaar en het platform weigert het. Te zwaar, meerdere bestanden terwijl er maar één wordt aanvaard, of documenten die te veel prijsgeven. Deze drie gevallen worden opgelost in de browser, zonder account en zonder quotum, en uw bewijsstukken worden nergens naartoe gestuurd. De tool «Een dossier samenstellen» doet alles achter elkaar: ze voegt uw documenten samen tot één enkele PDF, met titelpagina, inhoudsopgave, paginering en bladwijzers, onder de door het portaal vereiste bestandsgrootte.',
    momentsEyebrow: 'Drie klassieke weigeringen',
    momentsTitle: 'Wat het portaal zegt, en wat u moet doen.',
    moments: [
      {
        title: '«Bestand te groot»',
        body: 'Begin met comprimeren: het gewicht van een dossier komt bijna altijd van gescande pagina’s, niet van de tekst. Blijft een document nog te groot, splits het dan in delen die elk onder de limiet vallen: de bestandsgrootte wordt gemeten aan het werkelijk gegenereerde bestand, niet geschat. En laat een marge: een portaal dat 10 MB aankondigt, weigert soms een bestand van 9,9 MB zodra de verzending is gecodeerd.',
      },
      {
        title: '«Er wordt slechts één PDF-document aanvaard»',
        body: 'Diploma, motivatiebrief, cv, certificaten: voeg de documenten samen in de gevraagde volgorde en nummer de pagina’s. Een commissie die driehonderd dossiers ontvangt, gaat niet op zoek naar pagina 14 in een bestand zonder paginering.',
      },
      {
        title: '«Verberg de niet-gevraagde informatie»',
        body: 'Een bankafschrift voor een beurs, een loonstrook voor een huurwoning: er wordt maar één regel gevraagd en u levert er dertig aan. Zwartlakken verwijdert de tekst daadwerkelijk uit het gegenereerde bestand, terwijl een zwart vlak eroverheen alles daaronder leesbaar laat, met een simpele kopieer-en-plak-actie.',
      },
    ],
    change: {
      heading: 'Waarom het gratis is, en dat blijft',
      body: 'Online-PDF-suites sturen uw bestanden naar hun servers: die rekenkracht kost hen geld, dus rantsoeneren ze die — een paar bestanden per dag, een watermerk, een account dat u moet aanmaken, uiteindelijk een abonnement. VellumPDF rekent op uw eigen apparaat. Er is geen server te financieren, dus niets te rantsoeneren: geen quotum, geen account, geen watermerk. En aangezien uw dossier nergens naartoe wordt gestuurd, blijft er ook niets achteraf te wissen, hier niet en elders niet.',
    },
    gestesEyebrow: 'De zes nuttige handelingen',
    gestesTitle: 'Wat u daadwerkelijk gaat doen.',
    gestes: [
      {
        title: 'Een te zwaar dossier verkleinen',
        body: 'Het gewicht verminderen op het kwaliteitsniveau dat u kiest, tot onder de limiet van het portaal.',
      },
      {
        title: 'Splitsen onder een precieze limiet',
        body: 'Wanneer comprimeren niet volstaat, delen genereren die elk onder de aangekondigde grens blijven.',
      },
      {
        title: 'Alle documenten samenvoegen tot één PDF',
        body: 'Diploma, brief en certificaten samenvoegen in de door het formulier vereiste volgorde, tot één document.',
      },
      {
        title: 'De pagina’s van het dossier nummeren',
        body: 'Het geheel een doorlopende paginering geven, zodat elk document bij nummer kan worden aangehaald.',
      },
      {
        title: 'Verbergen wat niet is gevraagd',
        body: 'Een rekeningnummer, een adres of een bedrag uit het gegenereerde bestand verwijderen, in plaats van het te bedekken.',
      },
      {
        title: 'Een PDF/A genereren als de procedure dat vereist',
        body: 'Converteren naar het archiveringsformaat dat sommige overheidsdiensten en universiteiten vragen.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF vult uw dossier niet voor u in, herleest uw brief niet en controleert niet of alle vereiste documenten aanwezig zijn. Het bewaart niets: sluit het tabblad zonder het resultaat te downloaden en er blijft niets over. Dat is de prijs van lokale verwerking, en precies wat garandeert dat geen enkele kopie van uw bankafschrift blijft staan op de server van iemand anders.',
    },
    final: {
      badge: 'Om te delen',
      title: 'Een geweigerd dossier herstelt zich zelden de volgende dag.',
      body: 'Sollicitatietermijnen zijn niet onderhandelbaar. Als VellumPDF u een geweigerde inzending heeft bespaard, is het nuttigste wat u kunt doen erover praten met wie hetzelfde dossier indient als u. De site is voor iedereen gratis en blijft dat: geen account om aan te maken, geen app om te installeren, geen betaalde versie die een tool ontgrendelt.',
      ctaPrimary: 'Mijn dossier samenstellen',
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
    eyebrow: 'Cho hồ sơ cần nộp',
    title: 'Cổng thông tin từ chối hồ sơ của bạn lúc 23 giờ 40.',
    intro:
      'Đơn ứng tuyển, học bổng, nhập học, đơn xin thực tập hay xin thuê nhà: hồ sơ đã chuẩn bị xong nhưng nền tảng lại từ chối. Quá nặng, nhiều tệp trong khi chỉ một tệp được chấp nhận, hoặc giấy tờ tiết lộ quá nhiều thông tin. Ba trường hợp này đều giải quyết được ngay trên trình duyệt, không cần tài khoản và không giới hạn số lượt — và các giấy tờ chứng minh của bạn không đi đến đâu cả. Công cụ «Gộp hồ sơ» xử lý tất cả cùng lúc: gộp giấy tờ của bạn thành một tệp PDF duy nhất, với trang bìa, mục lục, đánh số trang và dấu trang, dưới mức dung lượng mà cổng thông tin yêu cầu.',
    momentsEyebrow: 'Ba lý do từ chối thường gặp',
    momentsTitle: 'Cổng thông tin nói gì, và bạn cần làm gì.',
    moments: [
      {
        title: '«Tệp quá lớn»',
        body: 'Trước tiên hãy nén tệp lại: dung lượng của một hồ sơ hầu như luôn đến từ các trang đã scan, chứ không phải từ văn bản. Nếu một giấy tờ vẫn còn vượt giới hạn, hãy tách nó thành nhiều phần nằm dưới mức cho phép — kích thước được đo trên tệp thực sự tạo ra, không phải ước tính. Và hãy chừa một khoảng dự phòng: một cổng thông tin công bố giới hạn 10 MB đôi khi vẫn từ chối một tệp 9,9 MB sau khi việc gửi được mã hóa.',
      },
      {
        title: '«Chỉ chấp nhận một tệp PDF duy nhất»',
        body: 'Bằng cấp, thư xin việc, sơ yếu lý lịch, giấy chứng nhận: hãy gộp các giấy tờ theo đúng thứ tự yêu cầu, sau đó đánh số trang. Một hội đồng nhận ba trăm hồ sơ sẽ không mất công tìm trang 14 trong một tệp không được đánh số.',
      },
      {
        title: '«Vui lòng bôi đen những thông tin không được yêu cầu»',
        body: 'Một bản sao kê ngân hàng cho học bổng, một phiếu lương cho việc thuê nhà: người ta chỉ hỏi một dòng, còn bạn lại đưa ra ba mươi dòng. Việc bôi đen thực sự xóa bỏ văn bản khỏi tệp tạo ra, trong khi một hình chữ nhật đen vẽ đè lên trên vẫn để lại toàn bộ nội dung đọc được bên dưới, chỉ cần một thao tác sao chép và dán.',
      },
    ],
    change: {
      heading: 'Vì sao miễn phí, và vì sao vẫn sẽ luôn miễn phí',
      body: 'Các bộ công cụ PDF trực tuyến gửi tệp của bạn lên máy chủ của họ: việc tính toán đó tốn tiền của họ, nên họ giới hạn nó lại — vài tệp mỗi ngày, một hình mờ, một tài khoản phải tạo, rồi cuối cùng là một gói thuê bao. VellumPDF tính toán ngay trên thiết bị của bạn. Không có máy chủ nào cần tài trợ, nên không có gì phải giới hạn: không giới hạn số lượt, không tài khoản, không hình mờ. Và vì hồ sơ của bạn không đi đến đâu cả, nên sau đó cũng không có gì phải xóa, dù ở đây hay bất cứ nơi nào khác.',
    },
    gestesEyebrow: 'Sáu thao tác hữu ích',
    gestesTitle: 'Những gì bạn thực sự sẽ làm.',
    gestes: [
      {
        title: 'Giảm dung lượng hồ sơ quá nặng',
        body: 'Giảm dung lượng theo mức chất lượng bạn chọn, cho đến khi đạt dưới giới hạn của cổng thông tin.',
      },
      {
        title: 'Tách hồ sơ dưới một giới hạn cụ thể',
        body: 'Khi việc nén không đủ, tạo ra các phần mà mỗi phần đều nằm dưới mức trần đã công bố.',
      },
      {
        title: 'Gộp tất cả giấy tờ thành một tệp PDF duy nhất',
        body: 'Gộp bằng cấp, thư xin việc và giấy chứng nhận theo đúng thứ tự biểu mẫu yêu cầu, thành một tài liệu duy nhất.',
      },
      {
        title: 'Đánh số trang hồ sơ',
        body: 'Đánh số trang liên tục cho toàn bộ hồ sơ, để một giấy tờ có thể được trích dẫn theo số trang.',
      },
      {
        title: 'Bôi đen những gì không được yêu cầu',
        body: 'Xóa khỏi tệp tạo ra một số tài khoản, một địa chỉ hoặc một khoản tiền, chứ không chỉ che phủ lên trên.',
      },
      {
        title: 'Tạo tệp PDF/A nếu nơi nộp hồ sơ yêu cầu',
        body: 'Chuyển đổi sang định dạng lưu trữ mà một số cơ quan hành chính và trường đại học yêu cầu.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không điền hồ sơ thay bạn, không đọc lại thư xin việc của bạn và không kiểm tra xem tất cả giấy tờ yêu cầu đã có đủ hay chưa. VellumPDF không lưu giữ gì cả: đóng tab lại mà không tải kết quả xuống thì không còn gì sót lại. Đó là cái giá của việc xử lý cục bộ — và chính điều đó đảm bảo rằng không có bản sao nào của bản sao kê ngân hàng của bạn nằm im trên máy chủ của ai khác.',
    },
    final: {
      badge: 'Nên chia sẻ',
      title: 'Một hồ sơ bị từ chối hiếm khi có thể sửa kịp vào ngày hôm sau.',
      body: 'Thời hạn nộp hồ sơ ứng tuyển không thể thương lượng. Nếu VellumPDF đã giúp bạn tránh được việc nộp hồ sơ bị từ chối, điều hữu ích nhất là kể lại cho những người đang nộp cùng loại hồ sơ như bạn. Trang web này miễn phí cho tất cả mọi người và sẽ luôn như vậy: không cần tạo tài khoản, không cần cài đặt ứng dụng, không có phiên bản trả phí nào để mở khóa một công cụ.',
      ctaPrimary: 'Gộp hồ sơ của tôi',
      ctaSecondary: 'Vì sao điều này khả thi',
    },
    mesh: {
      pre: 'VellumPDF chi tiết hơn: xem',
      privacyLabel: 'trang quyền riêng tư',
      mid: ', hoặc trường hợp của',
      otherLabel: 'sinh viên và học viên',
    },
  },
}
