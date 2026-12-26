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
    eyebrow: 'Pour un dossier de bourse',
    title: 'Pour une bourse, il faut d’abord montrer son compte en banque.',
    intro:
      'Bourse d’études, aide au logement, allocation cantonale : le formulaire ne demande qu’un solde ou une ligne, et exige pour le prouver un relevé bancaire complet, un avis de taxation des parents, parfois un jugement de divorce. Les pièces viennent de plusieurs personnes, dans plusieurs formats, sous un délai cantonal qui ne se prolonge pas. Ces trois cas se règlent dans le navigateur, sans compte et sans quota — et rien de tout cela ne quitte votre appareil. L’outil « Monter un dossier » part d’une liste de pièces de bourse et rend un seul PDF : page de garde, sommaire, pagination, et la taille maximale du portail respectée.',
    momentsEyebrow: 'Trois situations propres à un dossier de bourse',
    momentsTitle: 'Ce qui distingue ce dossier des autres candidatures.',
    moments: [
      {
        title: 'Les pièces de deux parents et d’un employeur',
        body: 'Un avis de taxation envoyé par un parent en pièce jointe, une attestation de salaire scannée au bureau par l’autre, une capture bancaire prise au téléphone à la dernière minute : trois provenances, trois formats. Réunissez-les dans l’ordre demandé, et donnez d’abord à la photo prise au téléphone la tenue d’une page scannée — un jury remarque tout de suite la pièce qui détonne.',
      },
      {
        title: 'Un relevé bancaire qui en dit plus qu’un solde',
        body: 'Le formulaire demande le solde au 31 décembre, le relevé liste six mois de dépenses ; un jugement de divorce joint pour prouver une pension alimentaire révèle aussi le partage des biens. Le caviardage retire réellement le texte visé du fichier produit, là où un rectangle noir dessiné par-dessus laisse tout lisible en dessous, d’un simple copier-coller.',
      },
      {
        title: 'Un délai cantonal qui ne se négocie pas',
        body: 'Un dossier jugé incomplet est renvoyé, pas complété par l’office. Numérotez les pages pour qu’une pièce se retrouve d’un coup d’œil, puis vérifiez ce que le fichier contient vraiment avant de l’envoyer : un nom resté dans les métadonnées après un caviardage manqué se voit autant qu’un texte noirci à moitié.',
      },
    ],
    change: {
      heading: 'Pourquoi c’est gratuit, et pourquoi ça le reste',
      body: 'Les suites PDF en ligne envoient vos fichiers sur leurs serveurs : ce calcul leur coûte de l’argent, donc elles le rationnent — quelques fichiers par jour, un filigrane, un compte à créer. VellumPDF calcule sur votre appareil. Il n’y a pas de serveur à financer, donc rien à rationner : pas de quota, pas de compte, pas de filigrane. Et pour un dossier qui tient déjà tout entier dans les comptes d’une famille, ne rien envoyer nulle part compte double.',
    },
    gestesEyebrow: 'Les six gestes utiles',
    gestesTitle: 'Ce que vous allez réellement faire.',
    gestes: [
      {
        title: 'Masquer ce qui n’est pas demandé',
        body: 'Retirer d’un relevé bancaire ou d’un avis de taxation les lignes que le formulaire ne réclame pas, en les ôtant réellement du fichier produit plutôt qu’en les recouvrant.',
      },
      {
        title: 'Réunir les pièces de plusieurs personnes',
        body: 'Assembler dans l’ordre demandé les documents venus des deux parents et d’un employeur, même arrivés séparément, en un seul PDF.',
      },
      {
        title: 'Faire passer un dossier trop lourd',
        body: 'Réduire le poids des pages scannées jusqu’à passer sous la limite annoncée par le guichet cantonal.',
      },
      {
        title: 'Uniformiser une photo prise au téléphone',
        body: 'Donner à une attestation photographiée dans l’urgence la tenue d’une page scannée, avant de la joindre au reste du dossier.',
      },
      {
        title: 'Numéroter les pages du dossier',
        body: 'Donner une pagination continue à l’ensemble, pour qu’un dossier volumineux se contrôle d’un coup d’œil.',
      },
      {
        title: 'Vérifier ce que le fichier contient vraiment',
        body: 'Lire les métadonnées et les éléments cachés du PDF avant l’envoi, pour s’assurer qu’aucune trace du document d’origine n’a survécu au caviardage.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF ne calcule pas si vous avez droit à la bourse, ne vérifie pas que le dossier est complet au sens du formulaire cantonal, et ne remplit aucun champ à votre place. Il ne conserve rien : fermez l’onglet sans télécharger le résultat et il n’en reste rien. C’est le prix du traitement local — et c’est exactement ce qui garantit qu’aucune copie du compte en banque de vos parents ne dort sur le serveur de quelqu’un d’autre.',
    },
    final: {
      badge: 'À transmettre',
      title: 'Un dossier de bourse incomplet ne se rattrape pas après le délai.',
      body: 'Les délais cantonaux ne se négocient pas, et l’office qui les fixe ne renvoie pas de rappel. Si VellumPDF vous a évité un dossier renvoyé, le plus utile est d’en parler à ceux qui déposent la même demande la même année. Le site est gratuit pour tout le monde et le restera : aucun compte à créer, aucune application à installer, aucune version payante qui débloque un outil.',
      ctaPrimary: 'Monter mon dossier',
      ctaSecondary: 'Pourquoi c’est possible',
    },
    mesh: {
      pre: 'VellumPDF en détail : voyez notre',
      privacyLabel: 'page confidentialité',
      mid: ', ou le cas des',
      otherLabel: 'dossiers à déposer',
    },
  },
  de: {
    eyebrow: 'Für ein Stipendiengesuch',
    title: 'Für ein Stipendium zeigt man zuerst das eigene Bankkonto.',
    intro:
      'Stipendium, Wohnbeihilfe, kantonale Unterstützung: Das Formular verlangt nur einen Saldo oder eine Zeile, fordert zum Nachweis aber einen vollständigen Kontoauszug, den Steuerausweis der Eltern, manchmal ein Scheidungsurteil. Die Unterlagen stammen von mehreren Personen, in mehreren Formaten, unter einer kantonalen Frist, die sich nicht verlängert. Diese drei Fälle lösen sich im Browser, ohne Konto und ohne Limite — und nichts davon verlässt Ihr Gerät. Das Werkzeug «Dossier zusammenstellen» geht von einer Liste der Stipendienunterlagen aus und liefert ein einziges PDF: Deckblatt, Inhaltsverzeichnis, Seitenzahlen — und die Höchstgrösse des Portals eingehalten.',
    momentsEyebrow: 'Drei Situationen, die für ein Stipendiendossier typisch sind',
    momentsTitle: 'Was dieses Dossier von anderen Bewerbungen unterscheidet.',
    moments: [
      {
        title: 'Unterlagen von zwei Elternteilen und einem Arbeitgeber',
        body: 'Ein Steuerausweis, den ein Elternteil als Anhang schickt, eine Lohnbescheinigung, die der andere im Büro scannt, ein Kontoauszug, der in letzter Minute mit dem Telefon fotografiert wird: drei Quellen, drei Formate. Führen Sie sie in der verlangten Reihenfolge zusammen, und geben Sie dem Foto zuerst die Anmutung einer gescannten Seite — eine Kommission bemerkt sofort das Dokument, das aus der Reihe fällt.',
      },
      {
        title: 'Ein Kontoauszug, der mehr sagt als einen Saldo',
        body: 'Das Formular verlangt den Saldo per 31. Dezember, der Auszug listet sechs Monate Ausgaben; ein beigelegtes Scheidungsurteil, das Unterhaltszahlungen belegen soll, zeigt auch die Vermögensaufteilung. Das Schwärzen entfernt den betroffenen Text tatsächlich aus der erzeugten Datei, während ein darübergelegtes schwarzes Rechteck alles darunter lesbar lässt — ein Kopieren genügt.',
      },
      {
        title: 'Eine kantonale Frist, die sich nicht verhandeln lässt',
        body: 'Ein als unvollständig beurteiltes Dossier wird zurückgeschickt, nicht vom Amt ergänzt. Nummerieren Sie die Seiten, damit sich eine Unterlage auf einen Blick wiederfindet, und prüfen Sie vor dem Versand, was die Datei tatsächlich enthält: Ein Name, der in den Metadaten nach einem misslungenen Schwärzen stehen bleibt, fällt genauso auf wie ein halb geschwärzter Text.',
      },
    ],
    change: {
      heading: 'Warum es kostenlos ist und bleibt',
      body: 'Online-PDF-Suiten senden Ihre Dateien auf ihre Server: Diese Rechenleistung kostet sie Geld, also rationieren sie sie — ein paar Dateien pro Tag, ein Wasserzeichen, ein Konto. VellumPDF rechnet auf Ihrem Gerät. Es gibt keinen Server zu finanzieren, also nichts zu rationieren: keine Limite, kein Konto, kein Wasserzeichen. Und bei einem Dossier, das ohnehin die ganzen Finanzen einer Familie enthält, zählt es doppelt, wenn nirgendwohin etwas gesendet wird.',
    },
    gestesEyebrow: 'Die sechs nützlichen Handgriffe',
    gestesTitle: 'Was Sie tatsächlich tun werden.',
    gestes: [
      {
        title: 'Schwärzen, was nicht verlangt ist',
        body: 'Aus einem Kontoauszug oder Steuerausweis die Zeilen entfernen, die das Formular nicht verlangt — tatsächlich aus der erzeugten Datei, nicht nur überdeckt.',
      },
      {
        title: 'Unterlagen mehrerer Personen vereinen',
        body: 'Die Dokumente beider Elternteile und eines Arbeitgebers, auch getrennt eingegangen, in der verlangten Reihenfolge zu einem PDF zusammenfügen.',
      },
      {
        title: 'Ein zu schweres Dossier durchbringen',
        body: 'Das Gewicht der gescannten Seiten senken, bis es unter der vom kantonalen Amt genannten Grenze liegt.',
      },
      {
        title: 'Ein mit dem Telefon fotografiertes Dokument angleichen',
        body: 'Einer in der Eile fotografierten Bescheinigung die Anmutung einer gescannten Seite geben, bevor sie dem restlichen Dossier beigefügt wird.',
      },
      {
        title: 'Die Seiten des Dossiers nummerieren',
        body: 'Dem Ganzen eine durchgehende Paginierung geben, damit sich ein umfangreiches Dossier auf einen Blick kontrollieren lässt.',
      },
      {
        title: 'Prüfen, was die Datei tatsächlich enthält',
        body: 'Die Metadaten und verborgenen Elemente des PDF vor dem Versand lesen, um sicherzustellen, dass nach dem Schwärzen keine Spur des Ausgangsdokuments zurückgeblieben ist.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht tut',
      body: 'VellumPDF berechnet nicht, ob Sie Anspruch auf das Stipendium haben, prüft nicht, ob das Dossier im Sinne des kantonalen Formulars vollständig ist, und füllt kein Feld für Sie aus. Es bewahrt nichts auf: Schliessen Sie den Tab, ohne das Ergebnis herunterzuladen, bleibt nichts übrig. Das ist der Preis der lokalen Verarbeitung — und genau er garantiert, dass keine Kopie des Bankkontos Ihrer Eltern auf dem Server eines anderen liegt.',
    },
    final: {
      badge: 'Weitersagen',
      title: 'Ein unvollständiges Stipendiendossier holt man nach der Frist nicht mehr nach.',
      body: 'Kantonale Fristen lassen sich nicht verhandeln, und das Amt, das sie setzt, erinnert nicht daran. Hat VellumPDF Ihnen ein zurückgeschicktes Dossier erspart, sprechen Sie am besten mit denen darüber, die im selben Jahr dasselbe Gesuch einreichen. Die Website ist für alle kostenlos und bleibt es: kein Konto, keine App, keine Bezahlversion, die ein Werkzeug freischaltet.',
      ctaPrimary: 'Mein Dossier zusammenstellen',
      ctaSecondary: 'Warum das möglich ist',
    },
    mesh: {
      pre: 'VellumPDF im Detail: siehe unsere',
      privacyLabel: 'Datenschutzseite',
      mid: ', oder der Fall der',
      otherLabel: 'einzureichenden Dossiers',
    },
  },
  it: {
    eyebrow: 'Per un dossier di borsa di studio',
    title: 'Per una borsa di studio si mostra prima il proprio conto in banca.',
    intro:
      'Borsa di studio, sussidio per l’alloggio, aiuto cantonale: il modulo chiede solo un saldo o una riga, ma per dimostrarlo esige un estratto conto completo, l’avviso di tassazione dei genitori, a volte una sentenza di divorzio. I documenti arrivano da più persone, in più formati, entro un termine cantonale che non si prolunga. Questi tre casi si risolvono nel browser, senza account e senza limiti — e nulla di tutto ciò lascia il Suo dispositivo. Lo strumento «Preparare un dossier» parte da un elenco di documenti per la borsa di studio e restituisce un solo PDF: copertina, indice, numerazione, e la dimensione massima del portale rispettata.',
    momentsEyebrow: 'Tre situazioni tipiche di un dossier di borsa di studio',
    momentsTitle: 'Cosa distingue questo dossier dalle altre candidature.',
    moments: [
      {
        title: 'I documenti di due genitori e di un datore di lavoro',
        body: 'Un avviso di tassazione inviato in allegato da un genitore, un’attestazione di stipendio scansionata in ufficio dall’altro, un estratto conto fotografato con il telefono all’ultimo momento: tre provenienze, tre formati. Li riunisca nell’ordine richiesto, e dia prima alla foto scattata col telefono l’aspetto di una pagina scansionata — una commissione nota subito il documento che stona.',
      },
      {
        title: 'Un estratto conto che dice più di un saldo',
        body: 'Il modulo chiede il saldo al 31 dicembre, l’estratto elenca sei mesi di spese; una sentenza di divorzio allegata per provare un assegno alimentare rivela anche la divisione dei beni. L’oscuramento rimuove davvero il testo interessato dal file prodotto, mentre un rettangolo nero disegnato sopra lascia tutto leggibile sotto, con un semplice copia-incolla.',
      },
      {
        title: 'Un termine cantonale che non si negozia',
        body: 'Un dossier giudicato incompleto viene respinto, non completato dall’ufficio. Numeri le pagine perché un documento si ritrovi con un colpo d’occhio, poi verifichi cosa contiene davvero il file prima di inviarlo: un nome rimasto nei metadati dopo un oscuramento mancato si nota quanto un testo cancellato a metà.',
      },
    ],
    change: {
      heading: 'Perché è gratuito e perché lo resta',
      body: 'Le suite PDF online inviano i Suoi file sui loro server: quel calcolo costa denaro, quindi lo razionano — qualche file al giorno, una filigrana, un account. VellumPDF calcola sul Suo dispositivo. Non c’è alcun server da finanziare, quindi nulla da razionare: nessun limite, nessun account, nessuna filigrana. E per un dossier che racchiude già tutte le finanze di una famiglia, non inviare nulla da nessuna parte conta doppio.',
    },
    gestesEyebrow: 'I sei gesti utili',
    gestesTitle: 'Cosa farà davvero.',
    gestes: [
      {
        title: 'Oscurare ciò che non è richiesto',
        body: 'Togliere da un estratto conto o da un avviso di tassazione le righe che il modulo non richiede, rimuovendole davvero dal file prodotto invece di coprirle.',
      },
      {
        title: 'Riunire i documenti di più persone',
        body: 'Assemblare nell’ordine richiesto i documenti arrivati dai due genitori e da un datore di lavoro, anche se pervenuti separatamente, in un solo PDF.',
      },
      {
        title: 'Far passare un dossier troppo pesante',
        body: 'Ridurre il peso delle pagine scansionate fino a scendere sotto il limite indicato dall’ufficio cantonale.',
      },
      {
        title: 'Uniformare una foto scattata col telefono',
        body: 'Dare a un’attestazione fotografata in fretta l’aspetto di una pagina scansionata, prima di allegarla al resto del dossier.',
      },
      {
        title: 'Numerare le pagine del dossier',
        body: 'Dare all’insieme una paginazione continua, perché un dossier corposo si controlli con un colpo d’occhio.',
      },
      {
        title: 'Verificare cosa contiene davvero il file',
        body: 'Leggere i metadati e gli elementi nascosti del PDF prima dell’invio, per assicurarsi che nessuna traccia del documento originale sia sopravvissuta all’oscuramento.',
      },
    ],
    notDo: {
      heading: 'Cosa VellumPDF non fa',
      body: 'VellumPDF non calcola se ha diritto alla borsa di studio, non verifica che il dossier sia completo secondo il modulo cantonale e non compila alcun campo al Suo posto. Non conserva nulla: chiuda la scheda senza scaricare il risultato e non ne resta traccia. È il prezzo del trattamento locale — ed è esattamente ciò che garantisce che nessuna copia del conto in banca dei Suoi genitori dorma sul server di qualcun altro.',
    },
    final: {
      badge: 'Da passare parola',
      title: 'Un dossier di borsa incompleto non si recupera dopo la scadenza.',
      body: 'I termini cantonali non si negoziano, e l’ufficio che li fissa non manda promemoria. Se VellumPDF Le ha evitato un dossier respinto, la cosa più utile è parlarne con chi presenta la stessa domanda lo stesso anno. Il sito è gratuito per tutti e lo resterà: nessun account da creare, nessuna applicazione da installare, nessuna versione a pagamento che sblocchi uno strumento.',
      ctaPrimary: 'Preparare il mio dossier',
      ctaSecondary: 'Perché è possibile',
    },
    mesh: {
      pre: 'VellumPDF in dettaglio: veda la nostra',
      privacyLabel: 'pagina sulla privacy',
      mid: ', o il caso dei',
      otherLabel: 'dossier da depositare',
    },
  },
  en: {
    eyebrow: 'For a grant application',
    title: 'For a grant, you show your bank account before anything else.',
    intro:
      'A grant, housing assistance, a cantonal allowance: the form asks for one balance or one line, and to prove it demands a full bank statement, a parent’s tax assessment, sometimes a divorce ruling. The paperwork comes from several people, in several formats, under a cantonal deadline that does not move. These three cases are settled in the browser, with no account and no quota — and none of it leaves your device. The “Assemble a dossier” tool starts from a list of grant documents and returns a single PDF: cover page, contents, page numbers, and the portal’s maximum size respected.',
    momentsEyebrow: 'Three situations specific to a grant application',
    momentsTitle: 'What sets this file apart from other applications.',
    moments: [
      {
        title: 'Documents from two parents and an employer',
        body: 'A tax assessment one parent emails as an attachment, a payslip the other scans at the office, a bank statement photographed on a phone at the last minute: three sources, three formats. Bring them together in the order requested, and give the phone photo the look of a scanned page first — a panel notices the odd one out immediately.',
      },
      {
        title: 'A bank statement that says more than a balance',
        body: 'The form asks for the balance on 31 December, the statement lists six months of spending; a divorce ruling attached to prove maintenance payments also shows how the assets were split. Redaction genuinely removes the relevant text from the file produced, whereas a black rectangle drawn on top leaves everything readable underneath, with a simple copy and paste.',
      },
      {
        title: 'A cantonal deadline that does not move',
        body: 'A file judged incomplete is sent back, not completed by the office. Number the pages so any document can be found at a glance, then check what the file actually contains before sending it: a name left in the metadata after a missed redaction stands out as much as text that is only half blacked out.',
      },
    ],
    change: {
      heading: 'Why it is free, and why it stays that way',
      body: 'Online PDF suites send your files to their servers: that computation costs them money, so they ration it — a few files a day, a watermark, an account. VellumPDF does the computing on your device. There is no server to pay for, so there is nothing to ration: no quota, no account, no watermark. And for a file that already holds an entire family’s finances, sending nothing anywhere counts twice.',
    },
    gestesEyebrow: 'The six useful moves',
    gestesTitle: 'What you will actually do.',
    gestes: [
      {
        title: 'Redact what was not asked for',
        body: 'Remove the lines a bank statement or tax assessment carries that the form does not ask for, taking them out of the file produced rather than covering them.',
      },
      {
        title: 'Bring documents from several people together',
        body: 'Assemble the documents from both parents and an employer, even received separately, into one PDF in the order requested.',
      },
      {
        title: 'Squeeze an oversized file through',
        body: 'Bring the weight of the scanned pages down until it clears the limit stated by the cantonal office.',
      },
      {
        title: 'Even out a photo taken on a phone',
        body: 'Give a certificate photographed in a hurry the look of a scanned page, before attaching it to the rest of the file.',
      },
      {
        title: 'Number the pages of the file',
        body: 'Give the whole thing continuous pagination, so a lengthy file can be checked at a glance.',
      },
      {
        title: 'Check what the file actually contains',
        body: 'Read the PDF’s metadata and hidden elements before sending it, to make sure no trace of the original document survived the redaction.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF does not do',
      body: 'VellumPDF does not calculate whether you qualify for the grant, does not check that the file is complete under the cantonal form, and does not fill in any field for you. It keeps nothing: close the tab without downloading the result and nothing remains. That is the trade-off of local processing — and it is exactly what guarantees that no copy of your parents’ bank account sits on somebody else’s server.',
    },
    final: {
      badge: 'Worth passing on',
      title: 'An incomplete grant application is not recovered after the deadline.',
      body: 'Cantonal deadlines are not negotiable, and the office that sets them sends no reminder. If VellumPDF saved you from a file sent back, the most useful thing you can do is tell the people filing the same application the same year. The site is free for everyone and will stay that way: no account to create, no app to install, no paid tier that unlocks a tool.',
      ctaPrimary: 'Assemble my dossier',
      ctaSecondary: 'How this is possible',
    },
    mesh: {
      pre: 'VellumPDF in detail: see our',
      privacyLabel: 'privacy page',
      mid: ', or the case of',
      otherLabel: 'applications to file',
    },
  },
  es: {
    eyebrow: 'Para un expediente de beca',
    title: 'Para una beca, primero hay que mostrar la cuenta bancaria.',
    intro:
      'Beca de estudios, ayuda a la vivienda, subsidio cantonal: el formulario solo pide un saldo o una línea, y para demostrarlo exige un extracto bancario completo, el aviso de tasación de los padres, a veces una sentencia de divorcio. Los documentos provienen de varias personas, en varios formatos, con un plazo cantonal que no se prolonga. Estos tres casos se resuelven en el navegador, sin cuenta y sin cuota — y nada de ello sale de su dispositivo. La herramienta «Preparar un expediente» parte de una lista de documentos de la beca y devuelve un solo PDF: portada, índice, paginación, y el tamaño máximo del portal respetado.',
    momentsEyebrow: 'Tres situaciones propias de un expediente de beca',
    momentsTitle: 'Lo que distingue este expediente de otras solicitudes.',
    moments: [
      {
        title: 'Los documentos de dos progenitores y de un empleador',
        body: 'Un aviso de tasación enviado por un progenitor como adjunto, un certificado de salario escaneado en la oficina por el otro, una captura bancaria hecha con el teléfono en el último momento: tres procedencias, tres formatos. Reúnalos en el orden solicitado, y dé primero a la foto tomada con el teléfono el aspecto de una página escaneada — un jurado nota de inmediato el documento que desentona.',
      },
      {
        title: 'Un extracto bancario que dice más que un saldo',
        body: 'El formulario pide el saldo al 31 de diciembre, el extracto enumera seis meses de gastos; una sentencia de divorcio adjuntada para demostrar una pensión alimenticia también revela el reparto de bienes. La censura retira realmente el texto señalado del archivo producido, mientras que un rectángulo negro dibujado encima deja todo legible debajo, con un simple copiar y pegar.',
      },
      {
        title: 'Un plazo cantonal que no se negocia',
        body: 'Un expediente considerado incompleto se devuelve, no lo completa la oficina. Numere las páginas para que un documento se localice de un vistazo, y luego verifique lo que el archivo realmente contiene antes de enviarlo: un nombre que permanece en los metadatos tras una censura fallida se nota tanto como un texto tachado a medias.',
      },
    ],
    change: {
      heading: 'Por qué es gratuito, y por qué lo sigue siendo',
      body: 'Las suites de PDF en línea envían sus archivos a sus servidores: ese cálculo les cuesta dinero, por lo que lo racionan — unos pocos archivos al día, una marca de agua, una cuenta que crear. VellumPDF calcula en su dispositivo. No hay servidor que financiar, así que no hay nada que racionar: sin cuota, sin cuenta, sin marca de agua. Y para un expediente que ya reúne por sí solo las finanzas de toda una familia, no enviar nada a ningún sitio cuenta doble.',
    },
    gestesEyebrow: 'Los seis gestos útiles',
    gestesTitle: 'Lo que hará realmente.',
    gestes: [
      {
        title: 'Ocultar lo que no se pide',
        body: 'Retirar de un extracto bancario o de un aviso de tasación las líneas que el formulario no exige, quitándolas realmente del archivo producido en lugar de cubrirlas.',
      },
      {
        title: 'Reunir los documentos de varias personas',
        body: 'Ensamblar en el orden solicitado los documentos procedentes de los dos progenitores y de un empleador, aunque hayan llegado por separado, en un solo PDF.',
      },
      {
        title: 'Hacer pasar un expediente demasiado pesado',
        body: 'Reducir el peso de las páginas escaneadas hasta situarse por debajo del límite indicado por la oficina cantonal.',
      },
      {
        title: 'Uniformar una foto tomada con el teléfono',
        body: 'Dar a un certificado fotografiado con prisas el aspecto de una página escaneada, antes de adjuntarlo al resto del expediente.',
      },
      {
        title: 'Numerar las páginas del expediente',
        body: 'Dar al conjunto una paginación continua, para que un expediente voluminoso se controle de un vistazo.',
      },
      {
        title: 'Verificar lo que el archivo realmente contiene',
        body: 'Leer los metadatos y los elementos ocultos del PDF antes del envío, para asegurarse de que ningún rastro del documento original ha sobrevivido a la censura.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no calcula si usted tiene derecho a la beca, no verifica que el expediente esté completo según el formulario cantonal, y no rellena ningún campo en su lugar. No conserva nada: cierre la pestaña sin descargar el resultado y no queda nada. Ese es el precio del procesamiento local — y es exactamente lo que garantiza que ninguna copia de la cuenta bancaria de sus padres duerma en el servidor de otra persona.',
    },
    final: {
      badge: 'Para compartir',
      title: 'Un expediente de beca incompleto no se recupera después del plazo.',
      body: 'Los plazos cantonales no se negocian, y la oficina que los fija no envía recordatorios. Si VellumPDF le ha evitado un expediente devuelto, lo más útil es hablar de ello con quienes presentan la misma solicitud el mismo año. El sitio es gratuito para todos y lo seguirá siendo: ninguna cuenta que crear, ninguna aplicación que instalar, ninguna versión de pago que desbloquee una herramienta.',
      ctaPrimary: 'Preparar mi expediente',
      ctaSecondary: 'Por qué es posible',
    },
    mesh: {
      pre: 'VellumPDF en detalle: consulte nuestra',
      privacyLabel: 'página de privacidad',
      mid: ', o el caso de los',
      otherLabel: 'expedientes que presentar',
    },
  },
  pt: {
    eyebrow: 'Para um dossiê de bolsa de estudos',
    title: 'Para uma bolsa, primeiro é preciso mostrar a conta bancária.',
    intro:
      'Bolsa de estudos, auxílio-moradia, subsídio cantonal: o formulário pede apenas um saldo ou uma linha e, para comprová-lo, exige um extrato bancário completo, a declaração de imposto dos pais, às vezes uma sentença de divórcio. Os documentos vêm de várias pessoas, em vários formatos, com um prazo cantonal que não se prorroga. Esses três casos se resolvem no navegador, sem conta e sem cota — e nada disso sai do seu dispositivo. A ferramenta «Montar um dossiê» parte de uma lista de documentos da bolsa e devolve um único PDF: página de rosto, sumário, paginação e o tamanho máximo do portal respeitado.',
    momentsEyebrow: 'Três situações próprias de um dossiê de bolsa',
    momentsTitle: 'O que distingue este dossiê de outros pedidos.',
    moments: [
      {
        title: 'Os documentos de dois pais e de um empregador',
        body: 'Uma declaração de imposto enviada como anexo por um dos pais, um comprovante de salário digitalizado no escritório pelo outro, uma captura bancária feita com o celular no último minuto: três origens, três formatos. Reúna-os na ordem pedida e dê primeiro à foto tirada com o celular a aparência de uma página digitalizada — uma banca percebe na hora o documento que destoa.',
      },
      {
        title: 'Um extrato bancário que diz mais que um saldo',
        body: 'O formulário pede o saldo em 31 de dezembro, o extrato lista seis meses de gastos; uma sentença de divórcio anexada para comprovar uma pensão alimentícia também revela a partilha de bens. A ocultação remove de verdade o texto indicado do arquivo gerado, enquanto um retângulo preto desenhado por cima deixa tudo legível embaixo, com um simples copiar e colar.',
      },
      {
        title: 'Um prazo cantonal que não se negocia',
        body: 'Um dossiê considerado incompleto é devolvido, não é completado pelo órgão. Numere as páginas para que um documento seja localizado de relance e, depois, verifique o que o arquivo realmente contém antes de enviá-lo: um nome que permanece nos metadados após uma ocultação malfeita chama tanta atenção quanto um texto riscado pela metade.',
      },
    ],
    change: {
      heading: 'Por que é gratuito, e por que continua sendo',
      body: 'As suítes de PDF on-line enviam os seus arquivos para os servidores delas: esse cálculo custa dinheiro, então elas o racionam — poucos arquivos por dia, uma marca d’água, uma conta a criar. O VellumPDF calcula no seu dispositivo. Não há servidor a financiar, então não há nada a racionar: sem cota, sem conta, sem marca d’água. E para um dossiê que já reúne sozinho as finanças de uma família inteira, não enviar nada a lugar nenhum conta em dobro.',
    },
    gestesEyebrow: 'Os seis gestos úteis',
    gestesTitle: 'O que você vai realmente fazer.',
    gestes: [
      {
        title: 'Esconder o que não é pedido',
        body: 'Remover de um extrato bancário ou de uma declaração de imposto as linhas que o formulário não exige, retirando-as de verdade do arquivo gerado em vez de cobri-las.',
      },
      {
        title: 'Reunir os documentos de várias pessoas',
        body: 'Montar na ordem pedida os documentos vindos dos dois pais e de um empregador, mesmo que tenham chegado separados, em um único PDF.',
      },
      {
        title: 'Fazer passar um dossiê pesado demais',
        body: 'Reduzir o peso das páginas digitalizadas até ficar abaixo do limite indicado pelo órgão cantonal.',
      },
      {
        title: 'Padronizar uma foto tirada com o celular',
        body: 'Dar a um comprovante fotografado às pressas a aparência de uma página digitalizada, antes de juntá-lo ao resto do dossiê.',
      },
      {
        title: 'Numerar as páginas do dossiê',
        body: 'Dar ao conjunto uma paginação contínua, para que um dossiê volumoso seja conferido de relance.',
      },
      {
        title: 'Verificar o que o arquivo realmente contém',
        body: 'Ler os metadados e os elementos ocultos do PDF antes do envio, para ter certeza de que nenhum vestígio do documento original sobreviveu à ocultação.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não calcula se você tem direito à bolsa, não verifica se o dossiê está completo segundo o formulário cantonal e não preenche nenhum campo no seu lugar. Ele não guarda nada: feche a aba sem baixar o resultado e não resta nada. Esse é o preço do processamento local — e é exatamente o que garante que nenhuma cópia da conta bancária dos seus pais fique parada no servidor de outra pessoa.',
    },
    final: {
      badge: 'Para compartilhar',
      title: 'Um dossiê de bolsa incompleto não se recupera depois do prazo.',
      body: 'Os prazos cantonais não se negociam, e o órgão que os fixa não envia lembretes. Se o VellumPDF evitou que o seu dossiê fosse devolvido, o mais útil é falar disso com quem faz o mesmo pedido no mesmo ano. O site é gratuito para todos e continuará sendo: nenhuma conta a criar, nenhum aplicativo a instalar, nenhuma versão paga que desbloqueie uma ferramenta.',
      ctaPrimary: 'Montar o meu dossiê',
      ctaSecondary: 'Por que é possível',
    },
    mesh: {
      pre: 'O VellumPDF em detalhe: consulte a nossa',
      privacyLabel: 'página de privacidade',
      mid: ', ou o caso dos',
      otherLabel: 'dossiês a apresentar',
    },
  },
  hi: {
    eyebrow: 'छात्रवृत्ति की फ़ाइल के लिए',
    title: 'छात्रवृत्ति के लिए सबसे पहले अपना बैंक खाता दिखाना पड़ता है।',
    intro:
      'शिक्षा छात्रवृत्ति, आवास सहायता, कैंटन का भत्ता: फ़ॉर्म सिर्फ़ एक बैलेंस या एक पंक्ति माँगता है, और उसे साबित करने के लिए पूरा बैंक स्टेटमेंट, माता-पिता का कर निर्धारण नोटिस, कभी-कभी तलाक़ का फ़ैसला माँगता है। कागज़ात कई लोगों से आते हैं, कई फ़ॉर्मेट में, एक ऐसी कैंटन की समय-सीमा के भीतर जो बढ़ती नहीं। ये तीनों मामले ब्राउज़र में, बिना खाते और बिना सीमा के सुलझ जाते हैं — और इनमें से कुछ भी आपके डिवाइस से बाहर नहीं जाता। “आवेदन फ़ाइल तैयार करें” टूल छात्रवृत्ति के कागज़ात की सूची से शुरू होता है और एक ही PDF देता है: कवर पेज, विषय-सूची, पृष्ठ संख्या, और पोर्टल की अधिकतम सीमा का पालन।',
    momentsEyebrow: 'छात्रवृत्ति फ़ाइल की तीन ख़ास स्थितियाँ',
    momentsTitle: 'जो इस फ़ाइल को दूसरे आवेदनों से अलग करता है।',
    moments: [
      {
        title: 'दो माता-पिता और एक नियोक्ता के कागज़ात',
        body: 'एक अभिभावक द्वारा अटैचमेंट में भेजा गया कर निर्धारण नोटिस, दूसरे द्वारा दफ़्तर में स्कैन किया गया वेतन प्रमाण पत्र, आख़िरी मिनट में फ़ोन से लिया गया बैंक का स्क्रीनशॉट: तीन स्रोत, तीन फ़ॉर्मेट। उन्हें माँगे गए क्रम में जोड़ें, और फ़ोन से ली गई फ़ोटो को पहले स्कैन किए पृष्ठ जैसा रूप दें — जूरी को वह कागज़ तुरंत दिख जाता है जो अलग-सा लगे।',
      },
      {
        title: 'एक बैंक स्टेटमेंट जो बैलेंस से ज़्यादा बता देता है',
        body: 'फ़ॉर्म 31 दिसंबर का बैलेंस माँगता है, स्टेटमेंट छह महीने का खर्च गिनाता है; गुज़ारा-भत्ता साबित करने के लिए लगाया गया तलाक़ का फ़ैसला संपत्ति के बँटवारे को भी उजागर कर देता है। रिडैक्शन बनने वाली फ़ाइल से निशाना बना टेक्स्ट सचमुच हटाता है, जबकि ऊपर से खींचा गया काला आयत नीचे सब कुछ पढ़ने योग्य छोड़ देता है, एक साधारण कॉपी-पेस्ट से।',
      },
      {
        title: 'कैंटन की एक समय-सीमा जिस पर मोलभाव नहीं होता',
        body: 'अधूरी मानी गई फ़ाइल लौटा दी जाती है, दफ़्तर उसे पूरा नहीं करता। पृष्ठों पर नंबर डालें ताकि कोई कागज़ एक नज़र में मिल जाए, फिर भेजने से पहले जाँचें कि फ़ाइल में सचमुच क्या है: किसी चूके हुए रिडैक्शन के बाद मेटाडेटा में बचा रह गया नाम उतना ही दिखता है जितना आधा काला किया गया टेक्स्ट।',
      },
    ],
    change: {
      heading: 'यह मुफ़्त क्यों है, और क्यों मुफ़्त रहेगा',
      body: 'ऑनलाइन PDF सूट आपकी फ़ाइलें अपने सर्वरों पर भेजते हैं: यह गणना उन्हें पैसे में पड़ती है, इसलिए वे इसे राशन में बाँटते हैं — रोज़ कुछ फ़ाइलें, एक वॉटरमार्क, बनाने के लिए एक खाता। VellumPDF गणना आपके डिवाइस पर करता है। चलाने के लिए कोई सर्वर नहीं, इसलिए राशन में बाँटने को कुछ नहीं: न सीमा, न खाता, न वॉटरमार्क। और जिस फ़ाइल में पहले से ही किसी परिवार के पूरे खाते आ चुके हों, उसके लिए कुछ भी कहीं न भेजना दोगुना मायने रखता है।',
    },
    gestesEyebrow: 'छह काम के काम',
    gestesTitle: 'जो आप सचमुच करेंगे।',
    gestes: [
      {
        title: 'जो माँगा नहीं गया उसे छिपाना',
        body: 'किसी बैंक स्टेटमेंट या कर निर्धारण नोटिस से वे पंक्तियाँ हटाएँ जो फ़ॉर्म नहीं माँगता, उन्हें ढकने के बजाय बनने वाली फ़ाइल से सचमुच निकालकर।',
      },
      {
        title: 'कई लोगों के कागज़ात जोड़ना',
        body: 'दोनों अभिभावकों और एक नियोक्ता से आए दस्तावेज़ों को, भले अलग-अलग आए हों, माँगे गए क्रम में एक ही PDF में जोड़ें।',
      },
      {
        title: 'बहुत भारी फ़ाइल को पास कराना',
        body: 'स्कैन किए पृष्ठों का आकार घटाएँ, कैंटन के काउंटर द्वारा बताई गई सीमा के नीचे आने तक।',
      },
      {
        title: 'फ़ोन से खींची फ़ोटो को एक जैसा रूप देना',
        body: 'जल्दबाज़ी में खींचे गए प्रमाण पत्र को स्कैन किए पृष्ठ जैसा रूप दें, बाकी फ़ाइल में जोड़ने से पहले।',
      },
      {
        title: 'फ़ाइल के पृष्ठों पर नंबर डालना',
        body: 'पूरे सेट को लगातार पृष्ठ संख्या दें, ताकि बड़ी फ़ाइल एक नज़र में जाँची जा सके।',
      },
      {
        title: 'जाँचना कि फ़ाइल में सचमुच क्या है',
        body: 'भेजने से पहले PDF का मेटाडेटा और छिपे तत्व पढ़ें, यह पक्का करने के लिए कि रिडैक्शन के बाद मूल दस्तावेज़ का कोई निशान नहीं बचा।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF यह नहीं गिनता कि आप छात्रवृत्ति के हक़दार हैं या नहीं, यह नहीं जाँचता कि कैंटन के फ़ॉर्म के अर्थ में फ़ाइल पूरी है, और आपकी जगह कोई फ़ील्ड नहीं भरता। वह कुछ नहीं रखता: नतीजा डाउनलोड किए बिना टैब बंद करें तो उसमें से कुछ नहीं बचता। यह स्थानीय प्रोसेसिंग की कीमत है — और ठीक यही इस बात की गारंटी है कि आपके माता-पिता के बैंक खाते की कोई प्रति किसी और के सर्वर पर पड़ी नहीं रहती।',
    },
    final: {
      badge: 'आगे बढ़ाइए',
      title: 'अधूरी छात्रवृत्ति फ़ाइल समय-सीमा के बाद सुधारी नहीं जा सकती।',
      body: 'कैंटन की समय-सीमाओं पर मोलभाव नहीं होता, और उन्हें तय करने वाला दफ़्तर कोई याद दिलाने वाला संदेश नहीं भेजता। अगर VellumPDF ने आपको लौटाई गई फ़ाइल से बचाया है, तो सबसे काम की बात यह है कि उन लोगों को बताएँ जो उसी साल वही आवेदन जमा करते हैं। साइट सबके लिए मुफ़्त है और मुफ़्त रहेगी: न खाता बनाना है, न ऐप इंस्टॉल करना है, न कोई सशुल्क संस्करण जो कोई टूल खोले।',
      ctaPrimary: 'मेरी फ़ाइल तैयार करें',
      ctaSecondary: 'यह क्यों संभव है',
    },
    mesh: {
      pre: 'VellumPDF विस्तार से: देखें हमारा',
      privacyLabel: 'गोपनीयता पृष्ठ',
      mid: ', या',
      otherLabel: 'जमा की जाने वाली फ़ाइलों का मामला',
    },
  },
  ar: {
    eyebrow: 'لملف منحة',
    title: 'للحصول على منحة، عليك أولًا أن تُظهر حسابك المصرفي.',
    intro:
      'منحة دراسية، أو مساعدة سكنية، أو إعانة كانتونية: لا يطلب النموذج سوى رصيد أو سطر، ويشترط لإثباته كشف حساب مصرفي كاملًا، وإشعار تقدير ضريبي للوالدين، وأحيانًا حكم طلاق. وتأتي المستندات من عدة أشخاص، بعدة صيغ، في مهلة كانتونية لا تُمدَّد. وتُحلّ هذه الحالات الثلاث في المتصفح، بلا حساب وبلا حصص — ولا شيء من ذلك يغادر جهازك. وتنطلق أداة «تجميع ملف الطلب» من قائمة مستندات المنحة وتخرج ملف PDF واحدًا: صفحة غلاف، وفهرس، وترقيم، مع احترام الحجم الأقصى للبوابة.',
    momentsEyebrow: 'ثلاث حالات خاصة بملف المنحة',
    momentsTitle: 'ما يميّز هذا الملف عن طلبات الالتحاق الأخرى.',
    moments: [
      {
        title: 'مستندات والدين وصاحب عمل',
        body: 'إشعار تقدير ضريبي أرسله أحد الوالدين كمرفق، وشهادة راتب مسحها الآخر ضوئيًا في مكتبه، ولقطة مصرفية التُقطت بالهاتف في اللحظة الأخيرة: ثلاثة مصادر، وثلاث صيغ. اجمعها بالترتيب المطلوب، وأعطِ أولًا للصورة الملتقطة بالهاتف مظهر صفحة ممسوحة ضوئيًا — فاللجنة تلاحظ فورًا المستند النشاز.',
      },
      {
        title: 'كشف مصرفي يقول أكثر من الرصيد',
        body: 'يطلب النموذج الرصيد في 31 ديسمبر، ويسرد الكشف نفقات ستة أشهر؛ وحكم الطلاق المرفق لإثبات نفقة يكشف أيضًا قسمة الممتلكات. ويزيل التسويد النص المستهدف فعلًا من الملف الناتج، في حين يترك مستطيل أسود مرسوم فوقه كل شيء مقروءًا تحته، بنسخ ولصق بسيط.',
      },
      {
        title: 'مهلة كانتونية لا تقبل التفاوض',
        body: 'الملف الذي يُعدّ ناقصًا يُرجَع، ولا يستكمله المكتب. رقّم الصفحات ليُعثر على المستند من النظرة الأولى، ثم تحقق مما يحتويه الملف فعلًا قبل إرساله: فاسم بقي في البيانات الوصفية بعد تسويد فاشل يُرى بقدر ما يُرى نص سُوِّد إلى النصف.',
      },
    ],
    change: {
      heading: 'لماذا هو مجاني، ولماذا يبقى كذلك',
      body: 'ترسل حزم PDF عبر الإنترنت ملفاتك إلى خوادمها: وهذه الحسابات تكلّفها مالًا، فتقنّنها — بضعة ملفات في اليوم، وعلامة مائية، وحساب يجب إنشاؤه. أما VellumPDF فيحسب على جهازك. فلا خادم يلزم تمويله، فلا شيء يلزم تقنينه: لا حصص، ولا حساب، ولا علامة مائية. ولملف يقع كله أصلًا في حسابات أسرة، فإن عدم إرسال أي شيء إلى أي مكان له وزن مضاعف.',
    },
    gestesEyebrow: 'العمليات الست المفيدة',
    gestesTitle: 'ما ستفعله فعلًا.',
    gestes: [
      {
        title: 'إخفاء ما لم يُطلب',
        body: 'إزالة الأسطر التي لا يطلبها النموذج من كشف مصرفي أو إشعار تقدير ضريبي، بحذفها فعلًا من الملف الناتج بدل تغطيتها.',
      },
      {
        title: 'جمع مستندات عدة أشخاص',
        body: 'تجميع المستندات الواردة من الوالدين وصاحب العمل بالترتيب المطلوب، حتى لو وصلت منفصلة، في ملف PDF واحد.',
      },
      {
        title: 'تمرير ملف أثقل من اللازم',
        body: 'تقليل حجم الصفحات الممسوحة ضوئيًا حتى تقع دون الحد الذي يعلنه الشباك الكانتوني.',
      },
      {
        title: 'توحيد مظهر صورة ملتقطة بالهاتف',
        body: 'إعطاء شهادة صُوِّرت على عجل مظهر صفحة ممسوحة ضوئيًا، قبل إلحاقها ببقية الملف.',
      },
      {
        title: 'ترقيم صفحات الملف',
        body: 'إعطاء ترقيم متصل للمجموع، ليسهل فحص ملف ضخم بنظرة واحدة.',
      },
      {
        title: 'التحقق مما يحتويه الملف فعلًا',
        body: 'قراءة البيانات الوصفية والعناصر المخفية في ملف PDF قبل الإرسال، للتأكد من أن أي أثر للمستند الأصلي لم ينجُ من التسويد.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'لا يحسب VellumPDF ما إذا كنت تستحق المنحة، ولا يتحقق من اكتمال الملف بمفهوم النموذج الكانتوني، ولا يملأ أي حقل نيابةً عنك. ولا يحتفظ بشيء: أغلق علامة التبويب دون تنزيل النتيجة فلا يبقى منها شيء. وهذا ثمن المعالجة المحلية — وهو بالضبط ما يضمن ألّا تنام نسخة من الحساب المصرفي لوالديك على خادم شخص آخر.',
    },
    final: {
      badge: 'للتمرير',
      title: 'ملف المنحة الناقص لا يُستدرك بعد المهلة.',
      body: 'المهل الكانتونية لا تقبل التفاوض، والمكتب الذي يحددها لا يرسل تذكيرًا. فإذا جنّبك VellumPDF ملفًا مُرجَعًا، فأنفع ما تفعله أن تحدّث به من يقدّمون الطلب نفسه في السنة نفسها. والموقع مجاني للجميع وسيبقى كذلك: لا حساب يجب إنشاؤه، ولا تطبيق يجب تثبيته، ولا نسخة مدفوعة تفتح أداة.',
      ctaPrimary: 'تجميع ملف الطلب',
      ctaSecondary: 'لماذا هذا ممكن',
    },
    mesh: {
      pre: 'VellumPDF بالتفصيل: راجع',
      privacyLabel: 'صفحة الخصوصية',
      mid: '، أو حالة',
      otherLabel: 'الملفات الواجب إيداعها',
    },
  },
  th: {
    eyebrow: 'สำหรับแฟ้มสมัครทุนการศึกษา',
    title: 'การขอทุนการศึกษาต้องเริ่มจากเปิดบัญชีธนาคารให้ดู',
    intro:
      'ทุนการศึกษา เงินช่วยเหลือค่าที่พัก เงินอุดหนุนระดับรัฐ ฟอร์มขอเพียงยอดเงินหรือบรรทัดเดียว แต่เพื่อพิสูจน์กลับต้องแนบรายการเดินบัญชีธนาคารฉบับเต็ม ใบแจ้งการประเมินภาษีของผู้ปกครอง บางครั้งรวมถึงคำพิพากษาหย่า เอกสารมาจากหลายคน หลายรูปแบบ ภายใต้กำหนดเวลาระดับรัฐที่ไม่ขยาย ทั้งสามกรณีนี้จัดการได้ในเบราว์เซอร์ โดยไม่ต้องมีบัญชีและไม่มีโควตา และไม่มีสิ่งใดออกจากอุปกรณ์ของคุณ เครื่องมือ “จัดทำแฟ้มเอกสาร” เริ่มจากรายการเอกสารของทุนการศึกษาและให้ PDF ไฟล์เดียว พร้อมหน้าปก สารบัญ เลขหน้า และขนาดสูงสุดของพอร์ทัลที่ถูกต้อง',
    momentsEyebrow: 'สามสถานการณ์เฉพาะของแฟ้มสมัครทุนการศึกษา',
    momentsTitle: 'สิ่งที่ทำให้แฟ้มนี้ต่างจากใบสมัครอื่น',
    moments: [
      {
        title: 'เอกสารของผู้ปกครองสองคนและนายจ้าง',
        body: 'ใบแจ้งการประเมินภาษีที่ผู้ปกครองคนหนึ่งส่งมาเป็นไฟล์แนบ หนังสือรับรองเงินเดือนที่อีกคนสแกนที่ออฟฟิศ ภาพหน้าจอธนาคารที่ถ่ายด้วยโทรศัพท์ในนาทีสุดท้าย สามที่มา สามรูปแบบ รวมตามลำดับที่ขอ และปรับภาพถ่ายจากโทรศัพท์ให้มีหน้าตาเหมือนหน้าที่สแกนก่อน เพราะคณะกรรมการสังเกตเห็นทันทีว่าเอกสารใดแปลกแยก',
      },
      {
        title: 'รายการเดินบัญชีที่บอกมากกว่ายอดเงิน',
        body: 'ฟอร์มขอยอดเงิน ณ วันที่ 31 ธันวาคม แต่รายการเดินบัญชีแสดงค่าใช้จ่ายหกเดือน คำพิพากษาหย่าที่แนบเพื่อพิสูจน์ค่าเลี้ยงดูก็เผยการแบ่งทรัพย์สินด้วย การปกปิดข้อมูลลบข้อความที่ต้องการออกจากไฟล์ที่สร้างขึ้นจริง ในขณะที่สี่เหลี่ยมสีดำที่วาดทับยังทำให้อ่านทุกอย่างข้างใต้ได้ด้วยการคัดลอกแล้ววางเพียงครั้งเดียว',
      },
      {
        title: 'กำหนดเวลาระดับรัฐที่ต่อรองไม่ได้',
        body: 'แฟ้มที่ถือว่าไม่ครบจะถูกส่งกลับ ไม่ได้ถูกหน่วยงานเติมให้ครบ ใส่เลขหน้าเพื่อให้พบเอกสารได้ในพริบตา แล้วตรวจสอบว่าไฟล์มีอะไรอยู่จริงก่อนส่ง ชื่อที่หลงเหลืออยู่ในเมทาดาทาหลังการปกปิดข้อมูลที่ไม่สำเร็จมองเห็นได้ชัดพอ ๆ กับข้อความที่ระบายดำไม่หมด',
      },
    ],
    change: {
      heading: 'ทำไมจึงฟรี และทำไมจึงฟรีต่อไป',
      body: 'ชุดเครื่องมือ PDF ออนไลน์ส่งไฟล์ของคุณไปยังเซิร์ฟเวอร์ของตน การคำนวณนี้มีต้นทุน พวกเขาจึงจำกัดการใช้ ได้แก่ ไม่กี่ไฟล์ต่อวัน ลายน้ำ บัญชีที่ต้องสร้าง VellumPDF คำนวณบนอุปกรณ์ของคุณ ไม่มีเซิร์ฟเวอร์ที่ต้องจ่ายค่าใช้จ่าย จึงไม่มีอะไรต้องจำกัด ไม่มีโควตา ไม่มีบัญชี ไม่มีลายน้ำ และสำหรับแฟ้มที่ทั้งหมดอยู่ในบัญชีของครอบครัวอยู่แล้ว การไม่ส่งสิ่งใดไปที่ไหนยิ่งมีค่าสองเท่า',
    },
    gestesEyebrow: 'หกงานที่มีประโยชน์',
    gestesTitle: 'สิ่งที่คุณจะได้ทำจริง',
    gestes: [
      {
        title: 'ปกปิดสิ่งที่ไม่ได้ขอ',
        body: 'ลบบรรทัดที่ฟอร์มไม่ได้ขอออกจากรายการเดินบัญชีหรือใบแจ้งการประเมินภาษี โดยนำออกจากไฟล์ที่สร้างขึ้นจริง แทนที่จะปิดทับ',
      },
      {
        title: 'รวมเอกสารของหลายคน',
        body: 'ประกอบเอกสารที่มาจากผู้ปกครองสองคนและนายจ้างตามลำดับที่ขอ แม้มาถึงแยกกัน ให้เป็น PDF ไฟล์เดียว',
      },
      {
        title: 'ทำให้แฟ้มที่ใหญ่เกินไปส่งได้',
        body: 'ลดน้ำหนักของหน้าที่สแกนจนต่ำกว่าขีดจำกัดที่หน่วยงานระดับรัฐประกาศ',
      },
      {
        title: 'ปรับภาพถ่ายจากโทรศัพท์ให้สม่ำเสมอ',
        body: 'ทำให้หนังสือรับรองที่ถ่ายอย่างรีบร้อนมีหน้าตาเหมือนหน้าที่สแกน ก่อนแนบกับแฟ้มส่วนที่เหลือ',
      },
      {
        title: 'ใส่เลขหน้าให้แฟ้ม',
        body: 'ใส่เลขหน้าต่อเนื่องให้ทั้งชุด เพื่อให้แฟ้มขนาดใหญ่ตรวจสอบได้ในพริบตา',
      },
      {
        title: 'ตรวจสอบว่าไฟล์มีอะไรอยู่จริง',
        body: 'อ่านเมทาดาทาและองค์ประกอบที่ซ่อนของ PDF ก่อนส่ง เพื่อให้แน่ใจว่าไม่มีร่องรอยของเอกสารต้นฉบับหลงเหลือหลังการปกปิดข้อมูล',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่คำนวณว่าคุณมีสิทธิ์ได้ทุนหรือไม่ ไม่ตรวจว่าแฟ้มครบถ้วนตามแบบฟอร์มของรัฐ และไม่กรอกช่องใดแทนคุณ ไม่เก็บสิ่งใดไว้ หากปิดแท็บโดยไม่ได้ดาวน์โหลดผลลัพธ์ ก็ไม่เหลืออะไร นี่คือราคาของการประมวลผลในเครื่อง และเป็นสิ่งที่รับประกันว่าไม่มีสำเนาบัญชีธนาคารของผู้ปกครองคุณนอนอยู่บนเซิร์ฟเวอร์ของคนอื่น',
    },
    final: {
      badge: 'ช่วยบอกต่อ',
      title: 'แฟ้มสมัครทุนการศึกษาที่ไม่ครบ แก้ไม่ได้หลังพ้นกำหนด',
      body: 'กำหนดเวลาระดับรัฐต่อรองไม่ได้ และหน่วยงานที่กำหนดก็ไม่ส่งการแจ้งเตือนซ้ำ หาก VellumPDF ช่วยคุณให้พ้นจากแฟ้มที่ถูกส่งกลับ สิ่งที่มีประโยชน์ที่สุดคือบอกคนที่ยื่นคำขอเดียวกันในปีเดียวกัน เว็บไซต์ฟรีสำหรับทุกคนและจะฟรีต่อไป ไม่ต้องสร้างบัญชี ไม่ต้องติดตั้งแอปพลิเคชัน และไม่มีเวอร์ชันเสียเงินที่ปลดล็อกเครื่องมือ',
      ctaPrimary: 'จัดทำแฟ้มของฉัน',
      ctaSecondary: 'ทำไมจึงเป็นไปได้',
    },
    mesh: {
      pre: 'VellumPDF โดยละเอียด: ดู',
      privacyLabel: 'หน้าความเป็นส่วนตัว',
      mid: ' ของเรา หรือกรณีของ',
      otherLabel: 'แฟ้มที่ต้องยื่น',
    },
  },
  ja: {
    eyebrow: '奨学金の申請書類のために',
    title: '奨学金のためには、まず銀行口座を見せなければなりません。',
    intro:
      '奨学金、住居手当、州の補助金。フォームが求めるのは、1つの残高か1行だけなのに、それを証明するために、銀行の取引明細書の全体、両親の納税申告書、ときには離婚の判決書まで求められます。書類は、複数の人から、複数の形式で届き、州の期限は延長されません。この3つの場合は、ブラウザー上で、アカウントも割り当てもなしに解決できます。そのどれもが、お使いのデバイスの外に出ません。「書類一式を作成」ツールは、奨学金の書類の一覧から始めて、1つのPDFを返します。表紙、目次、ページ番号が付き、ポータルの最大サイズが守られています。',
    momentsEyebrow: '奨学金の申請書類に特有の3つの状況',
    momentsTitle: 'この書類一式が、ほかの申請と違うところ。',
    moments: [
      {
        title: '両親2人と雇用主の書類',
        body: '一方の親が添付ファイルで送ってきた納税申告書、もう一方が事務所でスキャンした給与証明書、直前にスマートフォンで撮った銀行の画面。3つの出どころ、3つの形式です。求められた順序でまとめ、まず、スマートフォンで撮った写真を、スキャンしたページのような見た目に整えてください。選考委員会は、ひとつだけ浮いている書類に、すぐ気づきます。',
      },
      {
        title: '残高以上のことを語ってしまう銀行の取引明細書',
        body: 'フォームが求めるのは12月31日の残高ですが、取引明細書には6か月分の支出が並んでいます。扶養料を証明するために添付した離婚の判決書は、財産の分け方まで明らかにします。墨消しは、指定したテキストを、作成されたファイルから本当に取り除きます。上に黒い四角形を描いただけでは、下がすべて読めてしまい、コピーして貼り付けるだけで見えてしまいます。',
      },
      {
        title: '交渉できない、州の期限',
        body: '不完全とみなされた書類一式は、窓口で補われるのではなく、差し戻されます。ページ番号を付けて、書類をひと目で見つけられるようにし、送る前に、ファイルが実際に何を含んでいるかを確認してください。不完全な墨消しのあとにメタデータに残った名前は、半分だけ線で消されたテキストと同じくらい、目を引きます。',
      },
    ],
    change: {
      heading: 'なぜ無料なのか、そしてなぜ無料であり続けるのか',
      body: 'オンラインのPDFサービスは、ファイルを自社のサーバーに送ります。その計算には費用がかかるため、利用を制限します。1日に使えるファイル数が少ない、透かしが入る、アカウントを作る必要がある、といった形です。VellumPDFは、お使いのデバイス上で計算します。資金を要するサーバーがないので、制限するものもありません。割り当てもアカウントも透かしもありません。そして、一世帯の家計をまるごと集めている書類一式にとって、どこにも送らないことは、二重の意味を持ちます。',
    },
    gestesEyebrow: '役に立つ6つの操作',
    gestesTitle: '実際に行うこと。',
    gestes: [
      {
        title: '求められていないものを隠す',
        body: '銀行の取引明細書や納税申告書から、フォームが求めていない行を、覆うのではなく、作成されたファイルから本当に取り除きます。',
      },
      {
        title: '複数の人の書類をまとめる',
        body: '両親2人と雇用主から別々に届いた書類を、求められた順序で組み立て、1つのPDFにします。',
      },
      {
        title: '重すぎる書類一式を通す',
        body: 'スキャンしたページのサイズを、州の窓口が示す上限を下回るまで小さくします。',
      },
      {
        title: 'スマートフォンで撮った写真を整える',
        body: '急いで撮影した証明書類を、スキャンしたページのような見た目に整えてから、書類一式の残りと結合します。',
      },
      {
        title: '書類一式にページ番号を付ける',
        body: '全体に通しのページ番号を付け、分量の多い書類一式を、ひと目で確認できるようにします。',
      },
      {
        title: 'ファイルが実際に何を含んでいるかを確認する',
        body: '送信の前に、PDFのメタデータと隠れた要素を読み取り、元の書類の痕跡が、墨消しのあとに残っていないことを確かめます。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、奨学金を受ける資格があるかを計算することも、州のフォームに照らして書類一式が完全かを確認することも、あなたに代わって項目に記入することもしません。何も保管しません。結果をダウンロードせずにタブを閉じれば、何も残りません。これがローカル処理の代償であり、まさに、両親の銀行口座の写しが、他人のサーバーに置かれたままにならない保証です。',
    },
    final: {
      badge: '共有のために',
      title: '不完全な奨学金の申請書類は、期限が過ぎてからでは取り戻せません。',
      body: '州の期限は交渉できず、それを定めた窓口が、催促を送ってくることもありません。VellumPDFが、書類一式の差し戻しを避ける助けになったなら、同じ年に同じ申請をする人に、そのことを伝えるのが、いちばん役に立ちます。サイトは、すべての人に無料で、これからもそうです。アカウントの作成も、アプリのインストールも、ツールを解除する有料版もありません。',
      ctaPrimary: '自分の書類一式を作成',
      ctaSecondary: 'どうして可能なのか',
    },
    mesh: {
      pre: 'VellumPDFについて詳しくは、',
      privacyLabel: 'プライバシーのページ',
      mid: 'または',
      otherLabel: '提出する書類一式のページ',
    },
  },
  uk: {
    eyebrow: 'Для досьє на стипендію',
    title: 'Щоб отримати стипендію, спершу треба показати банківський рахунок.',
    intro:
      'Стипендія, допомога на житло, кантональна субсидія: форма просить лише залишок або один рядок, а для підтвердження вимагає повну банківську виписку, податкову декларацію батьків, іноді навіть рішення про розлучення. Документи надходять від кількох людей, у різних форматах, із кантональним терміном, який не продовжується. Ці три випадки вирішуються в браузері, без облікового запису й без квоти, і нічого з цього не залишає Вашого пристрою. Інструмент «Зібрати досьє» виходить зі списку документів стипендії та повертає один PDF: титульна сторінка, зміст, нумерація та дотримання максимального розміру порталу.',
    momentsEyebrow: 'Три ситуації, властиві досьє на стипендію',
    momentsTitle: 'Чим це досьє відрізняється від інших заявок.',
    moments: [
      {
        title: 'Документи двох батьків і роботодавця',
        body: 'Податкова декларація, надіслана вкладенням одним із батьків, довідка про зарплату, відсканована в офісі другим, знімок банківського рахунку, зроблений телефоном в останню хвилину: три джерела, три формати. Зберіть їх у потрібному порядку й спершу надайте фотографії, зробленій телефоном, вигляду відсканованої сторінки: комісія одразу помічає документ, що вибивається.',
      },
      {
        title: 'Банківська виписка, що каже більше, ніж залишок',
        body: 'Форма просить залишок на 31 грудня, а виписка містить шість місяців витрат; рішення про розлучення, додане для підтвердження аліментів, також розкриває розподіл майна. Приховування справді видаляє вказаний текст зі створеного файлу, тоді як чорний прямокутник, намальований зверху, залишає все читабельним під ним: достатньо простого копіювання та вставлення.',
      },
      {
        title: 'Кантональний термін, який не обговорюється',
        body: 'Досьє, визнане неповним, повертають, а не доповнюють на місці. Пронумеруйте сторінки, щоб документ можна було знайти одним поглядом, а потім перевірте, що насправді міститься у файлі, перш ніж його надсилати: імʼя, що залишилося в метаданих після невдалого приховування, привертає стільки ж уваги, як наполовину закреслений текст.',
      },
    ],
    change: {
      heading: 'Чому це безкоштовно і чому так залишиться',
      body: 'Онлайн-набори PDF-інструментів надсилають Ваші файли на свої сервери: ці обчислення коштують грошей, тож вони їх нормують: кілька файлів на день, водяний знак, обліковий запис, який треба створити. VellumPDF обчислює на Вашому пристрої. Немає сервера, який треба фінансувати, отже, нічого нормувати: без квоти, без облікового запису, без водяного знака. А для досьє, яке саме по собі збирає фінанси цілої родини, нічого нікуди не надсилати вартує вдвічі більше.',
    },
    gestesEyebrow: 'Шість корисних дій',
    gestesTitle: 'Що Ви справді робитимете.',
    gestes: [
      {
        title: 'Приховати те, чого не просять',
        body: 'Видалити з банківської виписки чи податкової декларації рядки, яких форма не вимагає, прибравши їх зі створеного файлу назовсім, а не закривши.',
      },
      {
        title: 'Зібрати документи від кількох людей',
        body: 'Скласти в потрібному порядку документи від обох батьків і роботодавця, навіть якщо вони надійшли окремо, в один PDF.',
      },
      {
        title: 'Пропустити надто важке досьє',
        body: 'Зменшити розмір відсканованих сторінок, доки він не стане нижчим за ліміт, указаний кантональним органом.',
      },
      {
        title: 'Привести до єдиного вигляду фотографію, зроблену телефоном',
        body: 'Надати поспіхом сфотографованій довідці вигляду відсканованої сторінки, перш ніж додати її до решти досьє.',
      },
      {
        title: 'Пронумерувати сторінки досьє',
        body: 'Надати всьому набору наскрізну нумерацію, щоб обʼємне досьє можна було перевірити одним поглядом.',
      },
      {
        title: 'Перевірити, що насправді міститься у файлі',
        body: 'Прочитати метадані та приховані елементи PDF перед надсиланням, щоб переконатися, що жодного сліду початкового документа не вціліло після приховування.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF не обчислює, чи маєте Ви право на стипендію, не перевіряє, чи досьє повне згідно з кантональною формою, і не заповнює жодного поля замість Вас. Він нічого не зберігає: закрийте вкладку, не завантаживши результат, і нічого не залишиться. Це ціна локальної обробки, і саме вона гарантує, що жодна копія банківського рахунку Ваших батьків не лежатиме на чужому сервері.',
    },
    final: {
      badge: 'Щоб поділитися',
      title: 'Неповне досьє на стипендію не виправити після терміну.',
      body: 'Кантональні терміни не обговорюються, а орган, що їх встановлює, не надсилає нагадувань. Якщо VellumPDF уберіг Ваше досьє від повернення, найкорисніше — розповісти про це тим, хто подає ту саму заявку того самого року. Сайт безкоштовний для всіх і залишиться таким: без облікового запису, який треба створювати, без застосунку, який треба встановлювати, без платної версії, що відкриває якийсь інструмент.',
      ctaPrimary: 'Зібрати моє досьє',
      ctaSecondary: 'Чому це можливо',
    },
    mesh: {
      pre: 'VellumPDF докладно: перегляньте нашу',
      privacyLabel: 'сторінку конфіденційності',
      mid: ', або випадок',
      otherLabel: 'досьє, які треба подати',
    },
  },
  ko: {
    eyebrow: '장학금 신청 서류를 위해',
    title: '장학금을 받으려면 먼저 은행 계좌를 보여 줘야 합니다.',
    intro:
      '장학금, 주거 지원금, 주(칸톤) 보조금: 양식은 잔액이나 한 줄만 요구하는데, 이를 증명하려면 은행 거래 내역서 전체, 부모님의 세금 신고서, 때로는 이혼 판결문까지 내라고 합니다. 서류는 여러 사람에게서 여러 형식으로 오며, 주 정부의 기한은 연장되지 않습니다. 이 세 가지는 계정도 할당량도 없이 브라우저에서 해결할 수 있으며, 어느 것도 기기 밖으로 나가지 않습니다. 「제출 서류 묶음 만들기」 도구는 장학금 서류 목록에서 출발하여 PDF 하나를 돌려줍니다. 표지, 목차, 페이지 번호가 들어가고 포털의 최대 용량도 지켜집니다.',
    momentsEyebrow: '장학금 서류에서만 나타나는 세 가지 상황',
    momentsTitle: '이 서류를 다른 신청서와 구별하는 점.',
    moments: [
      {
        title: '부모님 두 분과 고용주에게서 오는 서류',
        body: '한쪽 부모님이 첨부 파일로 보낸 세금 신고서, 다른 쪽 부모님이 사무실에서 스캔한 급여 증빙, 마지막 순간에 휴대폰으로 찍은 은행 화면: 출처가 셋이고 형식도 셋입니다. 요청된 순서대로 모으고, 먼저 휴대폰으로 찍은 사진을 스캔한 페이지처럼 보이게 만드세요. 심사 위원은 어울리지 않는 서류를 바로 알아봅니다.',
      },
      {
        title: '잔액 이상을 말해 주는 은행 거래 내역서',
        body: '양식은 12월 31일의 잔액을 요구하는데 내역서에는 6개월 치 지출이 나열되어 있습니다. 양육비를 증명하려고 첨부한 이혼 판결문에는 재산 분할도 드러납니다. 가리기는 생성된 파일에서 지정한 텍스트를 실제로 제거하지만, 위에 그린 검은 사각형은 복사하여 붙여넣기만 해도 아래가 그대로 읽힙니다.',
      },
      {
        title: '협상할 수 없는 주 정부의 기한',
        body: '불완전하다고 판단된 서류는 기관이 보완해 주지 않고 반려됩니다. 서류를 한눈에 찾을 수 있도록 페이지 번호를 매기고, 보내기 전에 파일에 실제로 무엇이 들어 있는지 확인하세요. 잘못 가린 뒤 메타데이터에 남은 이름은 반쯤 지운 텍스트만큼이나 눈에 띕니다.',
      },
    ],
    change: {
      heading: '왜 무료인지, 그리고 왜 계속 무료인지',
      body: '온라인 PDF 도구는 파일을 자신들의 서버로 보냅니다. 그 계산에는 비용이 들기 때문에 하루에 처리할 수 있는 파일 수 제한, 워터마크, 만들어야 하는 계정 같은 방식으로 이를 제한합니다. VellumPDF는 사용자의 기기에서 계산합니다. 비용을 대야 할 서버가 없으니 제한할 것도 없습니다: 할당량도, 계정도, 워터마크도 없습니다. 그리고 온 가족의 재정이 한꺼번에 담긴 서류에서는 아무것도 어디로도 보내지 않는다는 점이 두 배로 중요합니다.',
    },
    gestesEyebrow: '유용한 여섯 가지 작업',
    gestesTitle: '실제로 하게 될 일.',
    gestes: [
      {
        title: '요청하지 않은 내용 가리기',
        body: '은행 거래 내역서나 세금 신고서에서 양식이 요구하지 않는 줄을 덮어씌우는 대신 생성된 파일에서 실제로 제거하세요.',
      },
      {
        title: '여러 사람의 서류 모으기',
        body: '부모님 두 분과 고용주에게서 따로 도착한 서류를 요청된 순서대로 PDF 하나로 구성하세요.',
      },
      {
        title: '너무 큰 서류 묶음 제출하기',
        body: '주 정부 기관이 안내한 제한 이하가 될 때까지 스캔한 페이지의 용량을 줄이세요.',
      },
      {
        title: '휴대폰으로 찍은 사진 정돈하기',
        body: '서둘러 찍은 증빙 서류를 나머지 서류와 합치기 전에 스캔한 페이지처럼 보이게 만드세요.',
      },
      {
        title: '서류 묶음의 페이지 번호 매기기',
        body: '전체에 연속된 페이지 번호를 붙여 분량이 많은 서류도 한눈에 확인할 수 있게 하세요.',
      },
      {
        title: '파일에 실제로 무엇이 들어 있는지 확인하기',
        body: '보내기 전에 PDF의 메타데이터와 숨겨진 요소를 읽어, 원본 문서의 흔적이 가리기 이후에도 남아 있지 않은지 확인하세요.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 장학금 수급 자격이 있는지 계산하지 않고, 주 정부 양식에 따라 서류가 완전한지 확인하지 않으며, 대신 어떤 입력란도 채워 주지 않습니다. 아무것도 저장하지 않습니다. 결과를 내려받지 않고 탭을 닫으면 아무것도 남지 않습니다. 이것이 로컬 처리의 대가이며, 바로 그 덕분에 부모님의 은행 계좌 사본이 다른 사람의 서버에 남아 있지 않습니다.',
    },
    final: {
      badge: '공유하기',
      title: '불완전한 장학금 서류는 기한이 지나면 만회할 수 없습니다.',
      body: '주 정부의 기한은 협상할 수 없으며, 기한을 정한 기관은 알림을 보내 주지 않습니다. VellumPDF 덕분에 서류가 반려되는 일을 피했다면, 같은 해에 같은 신청을 하는 사람들에게 알려 주시는 것이 가장 큰 도움입니다. 이 사이트는 모두에게 무료이며 앞으로도 그렇습니다. 만들어야 하는 계정도, 설치할 앱도, 도구를 잠금 해제하는 유료 버전도 없습니다.',
      ctaPrimary: '내 서류 묶음 만들기',
      ctaSecondary: '왜 가능한가',
    },
    mesh: {
      pre: 'VellumPDF 자세히 보기:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는 사례:',
      otherLabel: '제출해야 하는 서류',
    },
  },
  ru: {
    eyebrow: 'Для досье на стипендию',
    title: 'Чтобы получить стипендию, сначала нужно показать свой банковский счёт.',
    intro:
      'Учебная стипендия, пособие на жильё, кантональное пособие: форма запрашивает только остаток или одну строку, а для подтверждения требует полную банковскую выписку, налоговое уведомление родителей, иногда решение о разводе. Документы приходят от нескольких людей, в разных форматах, в кантональный срок, который не продлевается. Эти три случая решаются в браузере, без аккаунта и без квоты — и ничто из этого не покидает ваше устройство. Инструмент «Собрать досье» исходит из списка документов для стипендии и выдаёт один PDF: титульный лист, оглавление, нумерация страниц и соблюдённый максимальный размер портала.',
    momentsEyebrow: 'Три ситуации, характерные для досье на стипендию',
    momentsTitle: 'Чем это досье отличается от других заявок.',
    moments: [
      {
        title: 'Документы двух родителей и работодателя',
        body: 'Налоговое уведомление, присланное одним из родителей вложением, справка о зарплате, отсканированная на работе другим, снимок банковского приложения, сделанный на телефон в последнюю минуту: три источника, три формата. Объедините их в запрошенном порядке и сначала придайте снимку с телефона вид отсканированной страницы — комиссия сразу замечает документ, выбивающийся из ряда.',
      },
      {
        title: 'Банковская выписка, которая говорит больше, чем остаток',
        body: 'Форма запрашивает остаток на 31 декабря, а выписка перечисляет шесть месяцев расходов; решение о разводе, приложенное для подтверждения алиментов, раскрывает и раздел имущества. Скрытие данных по-настоящему удаляет нужный текст из созданного файла, тогда как чёрный прямоугольник, нарисованный сверху, оставляет всё читаемым под ним — простым копированием.',
      },
      {
        title: 'Кантональный срок, который не обсуждается',
        body: 'Досье, признанное неполным, возвращают, а не дополняют силами ведомства. Пронумеруйте страницы, чтобы документ находился с одного взгляда, а затем проверьте, что файл на самом деле содержит, прежде чем отправлять: имя, оставшееся в метаданных после неудавшегося скрытия, заметно так же, как наполовину закрашенный текст.',
      },
    ],
    change: {
      heading: 'Почему это бесплатно и почему так останется',
      body: 'Онлайн-сервисы для PDF отправляют ваши файлы на свои серверы: эти вычисления стоят им денег, поэтому они их нормируют — несколько файлов в день, водяной знак, аккаунт, который нужно создать. VellumPDF считает на вашем устройстве. Нет сервера, который нужно оплачивать, а значит, нечего нормировать: ни квоты, ни аккаунта, ни водяного знака. А для досье, которое целиком состоит из финансов семьи, ничего никуда не отправлять — вдвойне важно.',
    },
    gestesEyebrow: 'Шесть полезных действий',
    gestesTitle: 'Что вы будете делать на самом деле.',
    gestes: [
      {
        title: 'Скрыть то, что не запрашивалось',
        body: 'Убрать из банковской выписки или налогового уведомления строки, которые форма не требует, по-настоящему удалив их из созданного файла, а не закрыв.',
      },
      {
        title: 'Собрать документы нескольких людей',
        body: 'Объединить в запрошенном порядке документы от обоих родителей и работодателя, даже пришедшие по отдельности, в один PDF.',
      },
      {
        title: 'Пропустить слишком тяжёлое досье',
        body: 'Уменьшить вес отсканированных страниц, пока не уложитесь в лимит, объявленный кантональным окном.',
      },
      {
        title: 'Привести к единому виду снимок с телефона',
        body: 'Придать справке, сфотографированной в спешке, вид отсканированной страницы, прежде чем приложить её к остальному досье.',
      },
      {
        title: 'Пронумеровать страницы досье',
        body: 'Задать всему досье сквозную нумерацию, чтобы объёмное досье проверялось с одного взгляда.',
      },
      {
        title: 'Проверить, что файл действительно содержит',
        body: 'Прочитать метаданные и скрытые элементы PDF перед отправкой, чтобы убедиться, что после скрытия не уцелело никаких следов исходного документа.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF не вычисляет, есть ли у вас право на стипендию, не проверяет, что досье полно в смысле кантональной формы, и не заполняет никаких полей за вас. Он ничего не хранит: закройте вкладку, не скачав результат, — и ничего не останется. Это цена локальной обработки — и именно это гарантирует, что никакая копия банковского счёта ваших родителей не лежит на чужом сервере.',
    },
    final: {
      badge: 'Передайте дальше',
      title: 'Неполное досье на стипендию после срока не исправить.',
      body: 'Кантональные сроки не обсуждаются, а ведомство, которое их устанавливает, не присылает напоминаний. Если VellumPDF избавил вас от возвращённого досье, самое полезное — рассказать о нём тем, кто подаёт ту же заявку в тот же год. Сайт бесплатен для всех и останется таким: не нужно создавать аккаунт, устанавливать приложение, и нет платной версии, которая открывает какой-то инструмент.',
      ctaPrimary: 'Собрать моё досье',
      ctaSecondary: 'Почему это возможно',
    },
    mesh: {
      pre: 'VellumPDF подробнее: посмотрите нашу',
      privacyLabel: 'страницу о конфиденциальности',
      mid: ', или случай',
      otherLabel: 'досье, которые нужно подать',
    },
  },
  zh: {
    eyebrow: '面向奖学金材料',
    title: '申请奖学金，先得亮出自己的银行账户。',
    intro:
      '助学金、住房补贴、州级津贴：表格只要一个余额或一行数据，却要求用完整的银行对账单、父母的税务评估通知，有时甚至是离婚判决书来证明。这些材料来自好几个人，格式各异，而州里的截止日期不会延长。这三种情况都可以在浏览器中解决，无需账号，没有配额——而且这一切都不会离开您的设备。“整理材料包”工具从一份奖学金材料清单出发，输出一个 PDF：封面、目录、页码，并符合门户的最大大小限制。',
    momentsEyebrow: '奖学金材料特有的三种情况',
    momentsTitle: '这份材料与其他申请的不同之处。',
    moments: [
      {
        title: '来自父母双方和雇主的材料',
        body: '一方家长作为附件发来的税务评估通知，另一方在办公室扫描的工资证明，最后一刻用手机拍下的银行截图：三个来源，三种格式。请按要求的顺序把它们合并起来，并且先让手机拍的照片具备扫描页面的样子——评审会立刻注意到那份格格不入的材料。',
      },
      {
        title: '透露的比余额更多的银行对账单',
        body: '表格要的是 12 月 31 日的余额，而对账单列出了六个月的开支；为了证明赡养费而附上的离婚判决书，还会暴露财产的分割情况。涂黑会真正把被选中的文字从生成的文件中删除，而盖在上面的黑色矩形，只需一次复制粘贴，就能让下面的一切都看得见。',
      },
      {
        title: '没法商量的州级截止日期',
        body: '被判定为不完整的材料会被退回，而不是由办事处帮您补全。请添加页码，使某项材料一眼就能找到，然后在发送之前，核实文件里到底有什么：涂黑失败之后留在元数据里的一个姓名，和涂了一半的文字一样显眼。',
      },
    ],
    change: {
      heading: '为什么它免费，又为什么会一直免费',
      body: '在线 PDF 套件会把您的文件发送到它们的服务器：这些计算要花它们的钱，所以它们要限量供应——每天几个文件、一个水印、一个需要创建的账号。VellumPDF 在您的设备上计算。没有服务器需要出钱，也就没有什么需要限量：没有配额，没有账号，没有水印。而对于一份整个就是一个家庭财务状况的材料来说，什么都不发送到任何地方，意义加倍。',
    },
    gestesEyebrow: '六项实用操作',
    gestesTitle: '您真正会做的事。',
    gestes: [
      {
        title: '遮盖未要求提供的内容',
        body: '把银行对账单或税务评估通知中，表格并不需要的那几行去除——是真正从生成的文件中去掉，而不是盖住。',
      },
      {
        title: '合并来自多个人的材料',
        body: '把来自父母双方和雇主的文档，即使是分开收到的，也按要求的顺序合并为一个 PDF。',
      },
      {
        title: '让过大的材料通过',
        body: '缩小扫描页面的体积，直到低于州办事窗口所公布的限制。',
      },
      {
        title: '统一手机拍摄的照片',
        body: '让匆忙拍下的证明，具备扫描页面的样子，然后再附到材料的其余部分中。',
      },
      {
        title: '为材料添加页码',
        body: '为整体添加连续的页码，使一份篇幅较大的材料，一眼就能核对。',
      },
      {
        title: '核实文件里到底有什么',
        body: '在发送之前，读取 PDF 的元数据和隐藏元素，确保原始文档没有任何痕迹在涂黑之后留存下来。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 不会计算您是否有资格获得奖学金，不会核对材料是否按州级表格的要求齐全，也不会替您填写任何字段。它不保存任何东西：如果您没有下载结果就关闭了标签页，就什么也不会留下。这是本地处理的代价——而这恰恰保证了，您父母的银行账户没有任何副本留在别人的服务器上。',
    },
    final: {
      badge: '请传出去',
      title: '不完整的奖学金材料，过了截止日期就无法补救。',
      body: '州里的截止日期没法商量，而制定截止日期的办事处也不会发来提醒。如果 VellumPDF 帮您避免了材料被退回，最有用的做法就是告诉同一年提交同样申请的人。本站对所有人免费，并将一直免费：无需创建账号，无需安装应用，也没有解锁某个工具的付费版本。',
      ctaPrimary: '整理我的材料包',
      ctaSecondary: '为什么能做到',
    },
    mesh: {
      pre: '详细了解 VellumPDF：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者了解',
      otherLabel: '需要提交的材料',
    },
  },
  pl: {
    eyebrow: 'Do wniosku stypendialnego',
    title: 'Aby dostać stypendium, najpierw trzeba pokazać konto bankowe.',
    intro:
      'Stypendium, dodatek mieszkaniowy, dofinansowanie kantonalne: formularz prosi tylko o jedno saldo albo jedną linijkę, a jako dowód wymaga pełnego wyciągu bankowego, deklaracji podatkowej rodziców, czasem wyroku rozwodowego. Dokumenty pochodzą od kilku osób, w różnych formatach, z kantonalnym terminem, który się nie przedłuża. Te trzy przypadki rozwiązuje się w przeglądarce, bez konta i bez limitu — i nic z tego nie opuszcza Twojego urządzenia. Narzędzie „Zmontuj dokumentację” wychodzi od listy dokumentów wymaganych do stypendium i zwraca jeden plik PDF: strona tytułowa, spis treści, numeracja stron i zachowany maksymalny rozmiar portalu.',
    momentsEyebrow: 'Trzy sytuacje typowe dla wniosku stypendialnego',
    momentsTitle: 'Co odróżnia ten wniosek od innych.',
    moments: [
      {
        title: 'Dokumenty od dwojga rodziców i pracodawcy',
        body: 'Deklaracja podatkowa przesłana jako załącznik przez jedno z rodziców, zaświadczenie o wynagrodzeniu zeskanowane w biurze przez drugie, zrzut ekranu z banku zrobiony telefonem w ostatniej chwili: trzy źródła, trzy formaty. Połącz je w wymaganej kolejności i nadaj najpierw zdjęciu zrobionemu telefonem wygląd zeskanowanej strony — komisja od razu zauważa dokument, który odstaje.',
      },
      {
        title: 'Wyciąg bankowy, który mówi więcej niż saldo',
        body: 'Formularz prosi o saldo na 31 grudnia, wyciąg wymienia sześć miesięcy wydatków; wyrok rozwodowy dołączony jako dowód alimentów ujawnia też podział majątku. Zaczernienie naprawdę usuwa wskazany tekst z wygenerowanego pliku, podczas gdy czarny prostokąt narysowany na wierzchu zostawia wszystko czytelne pod spodem, przy zwykłym kopiuj-wklej.',
      },
      {
        title: 'Kantonalny termin, którego się nie negocjuje',
        body: 'Dokumentacja uznana za niekompletną jest odsyłana, a nie uzupełniana przez urząd. Ponumeruj strony, aby dokument dało się odnaleźć od razu, a potem sprawdź, co plik naprawdę zawiera przed wysłaniem: nazwisko, które pozostaje w metadanych po źle wykonanym zaczernieniu, przyciąga tyle samo uwagi co tekst przekreślony do połowy.',
      },
    ],
    change: {
      heading: 'Dlaczego to jest darmowe i dlaczego takie pozostanie',
      body: 'Pakiety PDF online wysyłają Twoje pliki na swoje serwery: te obliczenia kosztują pieniądze, więc je racjonują — kilka plików dziennie, znak wodny, konto do założenia. VellumPDF liczy na Twoim urządzeniu. Nie ma serwera do finansowania, więc nie ma czego racjonować: bez limitu, bez konta, bez znaku wodnego. A dla dokumentacji, która sama w sobie gromadzi finanse całej rodziny, niewysyłanie niczego nigdzie liczy się podwójnie.',
    },
    gestesEyebrow: 'Sześć przydatnych czynności',
    gestesTitle: 'Co naprawdę zrobisz.',
    gestes: [
      {
        title: 'Ukryć to, o co nie proszono',
        body: 'Usunąć z wyciągu bankowego lub deklaracji podatkowej linijki, których formularz nie wymaga, naprawdę je usuwając z wygenerowanego pliku zamiast je zakrywać.',
      },
      {
        title: 'Zebrać dokumenty od kilku osób',
        body: 'Ułożyć w wymaganej kolejności dokumenty pochodzące od dwojga rodziców i pracodawcy, nawet jeśli dotarły osobno, w jednym pliku PDF.',
      },
      {
        title: 'Przepuścić zbyt ciężką dokumentację',
        body: 'Zmniejszyć wagę zeskanowanych stron, aż zmieści się poniżej limitu wskazanego przez urząd kantonalny.',
      },
      {
        title: 'Ujednolicić zdjęcie zrobione telefonem',
        body: 'Nadać dokumentowi sfotografowanemu w pośpiechu wygląd zeskanowanej strony, zanim dołączysz go do reszty dokumentacji.',
      },
      {
        title: 'Ponumerować strony dokumentacji',
        body: 'Nadać całości ciągłą numerację, aby obszerną dokumentację dało się sprawdzić od razu.',
      },
      {
        title: 'Sprawdzić, co plik naprawdę zawiera',
        body: 'Odczytać metadane i ukryte elementy pliku PDF przed wysłaniem, aby mieć pewność, że żaden ślad oryginalnego dokumentu nie przetrwał zaczernienia.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF nie oblicza, czy masz prawo do stypendium, nie sprawdza, czy dokumentacja jest kompletna według formularza kantonalnego, i nie wypełnia za Ciebie żadnego pola. Niczego nie zapisuje: zamknij kartę bez pobrania wyniku i nic nie zostaje. To jest cena lokalnego przetwarzania — i to właśnie ona gwarantuje, że żadna kopia konta bankowego Twoich rodziców nie zostanie na czyimś serwerze.',
    },
    final: {
      badge: 'Do udostępnienia',
      title: 'Niekompletny wniosek stypendialny nie da się naprawić po terminie.',
      body: 'Kantonalnych terminów się nie negocjuje, a urząd, który je wyznacza, nie wysyła przypomnień. Jeśli VellumPDF pomógł uniknąć odesłania Twojej dokumentacji, najbardziej przydatne jest opowiedzieć o tym komuś, kto składa ten sam wniosek w tym samym roku. Strona jest darmowa dla wszystkich i taka pozostanie: żadnego konta do założenia, żadnej aplikacji do zainstalowania, żadnej płatnej wersji odblokowującej narzędzie.',
      ctaPrimary: 'Zmontuj moją dokumentację',
      ctaSecondary: 'Dlaczego to możliwe',
    },
    mesh: {
      pre: 'VellumPDF w szczegółach: zobacz naszą',
      privacyLabel: 'stronę o prywatności',
      mid: ', albo przypadek',
      otherLabel: 'dokumentacji do złożenia',
    },
  },
  tr: {
    eyebrow: 'Bir burs dosyası için',
    title: 'Bir burs için önce banka hesabınızı göstermeniz gerekir.',
    intro:
      'Burs, konut yardımı, kantonal ödenek: form yalnızca bir bakiye veya tek bir satır ister, ancak bunu kanıtlamak için tam bir banka ekstresi, ebeveynlerin vergi beyannamesi, bazen bir boşanma kararı ister. Belgeler birden çok kişiden, birden çok biçimde, uzatılamayan bir kantonal süre içinde gelir. Bu üç durum tarayıcıda, hesap ve kota olmadan çözülür — ve hiçbiri cihazınızdan çıkmaz. «Dosya oluştur» aracı, burs belgelerinin bir listesinden yola çıkar ve tek bir PDF döndürür: kapak sayfası, içindekiler, sayfa numaraları ve portalın azami boyutuna uyularak.',
    momentsEyebrow: 'Bir burs dosyasına özgü üç durum',
    momentsTitle: 'Bu dosyayı diğer başvurulardan ayıran şey.',
    moments: [
      {
        title: 'İki ebeveynden ve bir işverenden gelen belgeler',
        body: 'Bir ebeveynin ek olarak gönderdiği bir vergi beyannamesi, diğerinin ofiste taradığı bir maaş belgesi, son dakikada telefonla çekilen bir banka görüntüsü: üç kaynak, üç biçim. Bunları istenen sırayla bir araya getirin ve önce telefonla çekilen fotoğrafa taranmış bir sayfa görünümü verin — bir jüri, uyumsuz belgeyi hemen fark eder.',
      },
      {
        title: 'Bir bakiyeden fazlasını anlatan banka ekstresi',
        body: 'Form 31 Aralık’taki bakiyeyi ister, ekstre ise altı aylık harcamaları listeler; bir nafakayı kanıtlamak için eklenen bir boşanma kararı, mal paylaşımını da ortaya çıkarır. Karartma, hedeflenen metni oluşturulan dosyadan gerçekten kaldırırken, üzerine çizilen siyah bir dikdörtgen basit bir kopyala-yapıştırla altındaki her şeyi okunabilir bırakır.',
      },
      {
        title: 'Pazarlığa açık olmayan kantonal bir süre',
        body: 'Eksik sayılan bir dosya geri gönderilir, kurum tarafından tamamlanmaz. Bir belgenin tek bakışta bulunabilmesi için sayfaları numaralandırın, ardından göndermeden önce dosyanın gerçekte ne içerdiğini kontrol edin: başarısız bir karartmadan sonra meta verilerde kalan bir isim, yarım karartılmış bir metin kadar dikkat çeker.',
      },
    ],
    change: {
      heading: 'Neden ücretsiz, ve neden öyle kalıyor',
      body: 'Çevrimiçi PDF paketleri dosyalarınızı kendi sunucularına gönderir: bu hesaplama onlara para mal olur, bu yüzden bunu kısıtlarlar — günde birkaç dosya, bir filigran, oluşturulacak bir hesap. VellumPDF cihazınızda hesaplama yapar. Finanse edilecek bir sunucu yoktur, dolayısıyla kısıtlanacak hiçbir şey yoktur: kota yok, hesap yok, filigran yok. Ve tek başına bir ailenin tüm mali durumunu barındıran bir dosya için, hiçbir şeyi hiçbir yere göndermemek iki kat önemlidir.',
    },
    gestesEyebrow: 'Altı yararlı işlem',
    gestesTitle: 'Gerçekte ne yapacaksınız.',
    gestes: [
      {
        title: 'İstenmeyeni gizleyin',
        body: 'Bir banka ekstresinden veya vergi beyannamesinden formun istemediği satırları, üzerini kapatmak yerine oluşturulan dosyadan gerçekten kaldırarak silin.',
      },
      {
        title: 'Birden çok kişiden gelen belgeleri bir araya getirin',
        body: 'İki ebeveynden ve bir işverenden gelen, ayrı ayrı ulaşsalar bile, belgeleri istenen sırayla tek bir PDF’te birleştirin.',
      },
      {
        title: 'Çok ağır bir dosyayı sınırın altına indirin',
        body: 'Taranmış sayfaların boyutunu, kantonal kurumun belirttiği sınırın altına inene kadar küçültün.',
      },
      {
        title: 'Telefonla çekilen bir fotoğrafı standartlaştırın',
        body: 'Aceleyle fotoğraflanan bir belgeye, dosyanın geri kalanına eklemeden önce taranmış bir sayfa görünümü verin.',
      },
      {
        title: 'Dosyanın sayfalarını numaralandırın',
        body: 'Hacimli bir dosyanın tek bakışta kontrol edilebilmesi için tüm belgeye sürekli bir sayfa numaralandırması verin.',
      },
      {
        title: 'Dosyanın gerçekte ne içerdiğini kontrol edin',
        body: 'Göndermeden önce PDF’in meta verilerini ve gizli öğelerini okuyun, orijinal belgeden hiçbir izin karartmadan sağ çıkmadığından emin olmak için.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF, bursa hak kazanıp kazanmadığınızı hesaplamaz, dosyanın kantonal formun anlamında eksiksiz olup olmadığını kontrol etmez ve sizin yerinize hiçbir alanı doldurmaz. Hiçbir şeyi saklamaz: sonucu indirmeden sekmeyi kapatın, geriye hiçbir şey kalmaz. Bu, yerel işlemenin bedelidir — ve ebeveynlerinizin banka hesabının hiçbir kopyasının başkasının sunucusunda beklemediğini garanti eden de tam olarak budur.',
    },
    final: {
      badge: 'Paylaşılacak',
      title: 'Eksik bir burs dosyası, süre geçtikten sonra telafi edilemez.',
      body: 'Kantonal süreler pazarlığa açık değildir ve bunları belirleyen kurum hatırlatma göndermez. VellumPDF dosyanızın geri gönderilmesini engellediyse, en yararlısı bunu aynı yıl aynı başvuruyu yapanlarla paylaşmaktır. Site herkes için ücretsizdir ve öyle kalacaktır: oluşturulacak hesap yok, kurulacak uygulama yok, bir aracın kilidini açan ücretli bir sürüm yok.',
      ctaPrimary: 'Dosyamı oluştur',
      ctaSecondary: 'Bu neden mümkün',
    },
    mesh: {
      pre: 'Daha fazla bilgi için',
      privacyLabel: 'gizlilik sayfamıza',
      mid: ' veya',
      otherLabel: 'sunulacak dosyalar sayfasına bakın',
    },
  },
  id: {
    eyebrow: 'Untuk berkas beasiswa',
    title: 'Untuk beasiswa, hal pertama yang harus ditunjukkan adalah rekening bank.',
    intro:
      'Beasiswa, bantuan perumahan, subsidi kanton: formulir hanya meminta satu saldo atau satu baris, tetapi untuk membuktikannya diperlukan rekening koran lengkap, SPT orang tua, terkadang putusan perceraian. Dokumen-dokumen ini berasal dari beberapa orang, dalam beberapa format, dengan tenggat kanton yang tidak dapat diperpanjang. Ketiga kasus ini dapat diselesaikan di peramban, tanpa akun dan tanpa kuota — dan semuanya tidak pernah meninggalkan perangkat Anda. Alat «Susun berkas» memulai dari daftar dokumen beasiswa dan menghasilkan satu PDF: halaman sampul, daftar isi, penomoran halaman, dan ukuran maksimum portal yang dipatuhi.',
    momentsEyebrow: 'Tiga situasi khas berkas beasiswa',
    momentsTitle: 'Apa yang membedakan berkas ini dari permohonan lain.',
    moments: [
      {
        title: 'Dokumen dari dua orang tua dan satu pemberi kerja',
        body: 'SPT yang dikirim sebagai lampiran oleh salah satu orang tua, slip gaji hasil pindai di kantor oleh yang lain, tangkapan layar rekening bank yang dibuat dengan ponsel di menit terakhir: tiga sumber, tiga format. Gabungkan sesuai urutan yang diminta dan berikan terlebih dahulu pada foto yang diambil dengan ponsel tampilan seperti halaman hasil pindai — panitia langsung menyadari dokumen yang tidak sesuai.',
      },
      {
        title: 'Rekening koran yang mengungkap lebih dari sekadar saldo',
        body: 'Formulir meminta saldo per 31 Desember, rekening koran mencantumkan enam bulan pengeluaran; putusan perceraian yang dilampirkan untuk membuktikan tunjangan juga mengungkap pembagian harta. Penyensoran benar-benar menghapus teks yang ditunjuk dari berkas yang dihasilkan, sementara persegi hitam yang digambar di atasnya membiarkan semuanya tetap terbaca di bawahnya, dengan sekadar salin-tempel.',
      },
      {
        title: 'Tenggat kanton yang tidak dapat dinegosiasikan',
        body: 'Berkas yang dianggap tidak lengkap dikembalikan, bukan dilengkapi oleh instansi. Beri nomor halaman agar sebuah dokumen dapat ditemukan sekilas, lalu periksa apa yang sebenarnya terkandung dalam berkas sebelum mengirimkannya: nama yang tertinggal dalam metadata setelah penyensoran yang tidak sempurna menarik perhatian sama besarnya dengan teks yang dicoret setengah-setengah.',
      },
    ],
    change: {
      heading: 'Mengapa gratis, dan mengapa tetap gratis',
      body: 'Paket PDF daring mengirim berkas Anda ke server mereka: perhitungan itu memerlukan biaya, sehingga mereka membatasinya — sedikit berkas per hari, tanda air, akun yang harus dibuat. VellumPDF menghitung di perangkat Anda. Tidak ada server yang perlu dibiayai, sehingga tidak ada yang perlu dibatasi: tanpa kuota, tanpa akun, tanpa tanda air. Dan untuk berkas yang sudah menghimpun sendiri keuangan seluruh keluarga, tidak mengirimkan apa pun ke mana pun bernilai dua kali lipat.',
    },
    gestesEyebrow: 'Enam tindakan yang berguna',
    gestesTitle: 'Apa yang akan benar-benar Anda lakukan.',
    gestes: [
      {
        title: 'Menyembunyikan yang tidak diminta',
        body: 'Menghapus dari rekening koran atau SPT baris-baris yang tidak disyaratkan formulir, benar-benar mengeluarkannya dari berkas yang dihasilkan alih-alih menutupinya.',
      },
      {
        title: 'Menggabungkan dokumen dari beberapa orang',
        body: 'Menyusun sesuai urutan yang diminta dokumen yang berasal dari kedua orang tua dan seorang pemberi kerja, meskipun tiba secara terpisah, menjadi satu PDF.',
      },
      {
        title: 'Mengatasi berkas yang terlalu besar',
        body: 'Mengurangi ukuran halaman hasil pindai hingga berada di bawah batas yang ditentukan instansi kanton.',
      },
      {
        title: 'Menstandardisasi foto yang diambil dengan ponsel',
        body: 'Memberikan pada bukti yang difoto secara terburu-buru tampilan seperti halaman hasil pindai, sebelum digabungkan dengan sisa berkas.',
      },
      {
        title: 'Menomori halaman berkas',
        body: 'Memberi penomoran berkelanjutan pada keseluruhan, agar berkas yang tebal dapat diperiksa sekilas.',
      },
      {
        title: 'Memeriksa apa yang sebenarnya terkandung dalam berkas',
        body: 'Membaca metadata dan elemen tersembunyi PDF sebelum dikirim, untuk memastikan tidak ada jejak dokumen asli yang selamat dari penyensoran.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF tidak menghitung apakah Anda berhak menerima beasiswa, tidak memeriksa apakah berkas sudah lengkap sesuai formulir kanton, dan tidak mengisi kolom apa pun untuk Anda. Alat ini tidak menyimpan apa pun: tutup tab tanpa mengunduh hasilnya dan tidak ada yang tersisa. Itulah harga dari pemrosesan lokal — dan justru itulah yang menjamin tidak ada salinan rekening bank orang tua Anda yang tertinggal di server milik orang lain.',
    },
    final: {
      badge: 'Untuk dibagikan',
      title: 'Berkas beasiswa yang tidak lengkap tidak dapat diperbaiki setelah tenggat.',
      body: 'Tenggat kanton tidak dapat dinegosiasikan, dan instansi yang menetapkannya tidak mengirim pengingat. Jika VellumPDF mencegah berkas Anda dikembalikan, yang paling berguna adalah membicarakannya dengan orang lain yang mengajukan permohonan sama di tahun yang sama. Situs ini gratis untuk semua orang dan akan tetap begitu: tidak perlu membuat akun, tidak perlu memasang aplikasi, tidak ada versi berbayar yang membuka alat tertentu.',
      ctaPrimary: 'Susun berkas saya',
      ctaSecondary: 'Mengapa ini memungkinkan',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat',
      privacyLabel: 'halaman privasi kami',
      mid: ', atau kasus',
      otherLabel: 'berkas yang perlu diserahkan',
    },
  },
  nl: {
    eyebrow: 'Voor een studiebeursdossier',
    title: 'Voor een studiebeurs moet u eerst uw bankrekening laten zien.',
    intro:
      'Studiebeurs, huursubsidie, kantonnale toelage: het formulier vraagt slechts één saldo of één regel, maar om dat te bewijzen wordt een volledig bankafschrift geëist, de belastingaangifte van de ouders, soms een echtscheidingsvonnis. De documenten komen van verschillende mensen, in verschillende formaten, met een kantonnale deadline die niet wordt verlengd. Deze drie gevallen worden opgelost in de browser, zonder account en zonder quotum — en niets daarvan verlaat uw apparaat. De tool «Een dossier samenstellen» vertrekt van een lijst met documenten voor de beurs en levert één enkele PDF op: titelpagina, inhoudsopgave, paginering en de maximale bestandsgrootte van het portaal gerespecteerd.',
    momentsEyebrow: 'Drie situaties eigen aan een beursdossier',
    momentsTitle: 'Wat dit dossier onderscheidt van andere aanvragen.',
    moments: [
      {
        title: 'Documenten van twee ouders en een werkgever',
        body: 'Een belastingaangifte die door een van de ouders als bijlage is verstuurd, een loonstrook die op kantoor door de andere is gescand, een bankscreenshot dat op het laatste moment met de telefoon is gemaakt: drie bronnen, drie formaten. Voeg ze samen in de gevraagde volgorde en geef de met de telefoon gemaakte foto eerst het uiterlijk van een gescande pagina — een commissie ziet het afwijkende document meteen.',
      },
      {
        title: 'Een bankafschrift dat meer zegt dan één saldo',
        body: 'Het formulier vraagt het saldo op 31 december, het afschrift toont zes maanden aan uitgaven; een echtscheidingsvonnis dat als bewijs voor alimentatie wordt bijgevoegd, onthult ook de boedelverdeling. Zwartlakken verwijdert de aangeduide tekst daadwerkelijk uit het gegenereerde bestand, terwijl een zwart vlak eroverheen alles daaronder leesbaar laat, met een simpele kopieer-en-plak-actie.',
      },
      {
        title: 'Een kantonnale deadline die niet onderhandelbaar is',
        body: 'Een dossier dat als onvolledig wordt beschouwd, wordt teruggestuurd, niet aangevuld door de instantie. Nummer de pagina’s zodat een document in één oogopslag te vinden is, en controleer daarna wat het bestand werkelijk bevat vóór verzending: een naam die na een slordige zwartlakking in de metadata blijft staan, valt net zo op als een half doorgestreepte tekst.',
      },
    ],
    change: {
      heading: 'Waarom het gratis is, en dat blijft',
      body: 'Online-PDF-suites sturen uw bestanden naar hun servers: die rekenkracht kost hen geld, dus rantsoeneren ze die — een paar bestanden per dag, een watermerk, een account dat u moet aanmaken. VellumPDF rekent op uw eigen apparaat. Er is geen server te financieren, dus niets te rantsoeneren: geen quotum, geen account, geen watermerk. En voor een dossier dat op zichzelf al de financiën van een hele familie bundelt, telt het niets versturen dubbel zo zwaar.',
    },
    gestesEyebrow: 'De zes nuttige handelingen',
    gestesTitle: 'Wat u daadwerkelijk gaat doen.',
    gestes: [
      {
        title: 'Verbergen wat niet is gevraagd',
        body: 'De regels die het formulier niet vereist, uit een bankafschrift of een belastingaangifte verwijderen, door ze daadwerkelijk uit het gegenereerde bestand te halen in plaats van ze te bedekken.',
      },
      {
        title: 'Documenten van meerdere personen samenvoegen',
        body: 'De documenten van de twee ouders en een werkgever samenvoegen in de gevraagde volgorde, ook al zijn ze apart binnengekomen, tot één PDF.',
      },
      {
        title: 'Een te zwaar dossier verkleinen',
        body: 'Het gewicht van gescande pagina’s verminderen tot onder de door de kantonnale instantie aangegeven limiet.',
      },
      {
        title: 'Een met de telefoon gemaakte foto standaardiseren',
        body: 'Een haastig gefotografeerd bewijsstuk het uiterlijk van een gescande pagina geven, vóór het samenvoegen met de rest van het dossier.',
      },
      {
        title: 'De pagina’s van het dossier nummeren',
        body: 'Het geheel een doorlopende paginering geven, zodat een omvangrijk dossier in één oogopslag kan worden gecontroleerd.',
      },
      {
        title: 'Controleren wat het bestand werkelijk bevat',
        body: 'De metadata en verborgen elementen van de PDF lezen vóór verzending, om zeker te zijn dat geen enkel spoor van het oorspronkelijke document de zwartlakking heeft overleefd.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF berekent niet of u recht heeft op de beurs, controleert niet of het dossier compleet is volgens het kantonnale formulier en vult geen enkel veld voor u in. Het bewaart niets: sluit het tabblad zonder het resultaat te downloaden en er blijft niets over. Dat is de prijs van lokale verwerking — en precies wat garandeert dat geen enkele kopie van de bankrekening van uw ouders blijft staan op de server van iemand anders.',
    },
    final: {
      badge: 'Om te delen',
      title: 'Een onvolledig beursdossier herstelt zich niet meer na de deadline.',
      body: 'Kantonnale deadlines zijn niet onderhandelbaar, en de instantie die ze vaststelt, stuurt geen herinneringen. Als VellumPDF heeft voorkomen dat uw dossier werd teruggestuurd, is het nuttigste wat u kunt doen erover praten met wie dezelfde aanvraag indient in hetzelfde jaar. De site is voor iedereen gratis en blijft dat: geen account om aan te maken, geen app om te installeren, geen betaalde versie die een tool ontgrendelt.',
      ctaPrimary: 'Mijn dossier samenstellen',
      ctaSecondary: 'Waarom dat mogelijk is',
    },
    mesh: {
      pre: 'VellumPDF in detail: bekijk onze',
      privacyLabel: 'privacypagina',
      mid: ', of het geval van',
      otherLabel: 'in te dienen dossiers',
    },
  },
  vi: {
    eyebrow: 'Cho hồ sơ xin học bổng',
    title: 'Để xin học bổng, trước tiên bạn phải cho xem tài khoản ngân hàng của mình.',
    intro:
      'Học bổng, trợ cấp nhà ở, phụ cấp của bang: biểu mẫu chỉ hỏi một số dư tài khoản hoặc một dòng thông tin, nhưng để chứng minh lại đòi hỏi một bản sao kê ngân hàng đầy đủ, giấy báo thuế của cha mẹ, đôi khi cả bản án ly hôn. Các giấy tờ đến từ nhiều người, ở nhiều định dạng khác nhau, trong thời hạn của bang không thể gia hạn. Ba trường hợp này đều giải quyết được ngay trên trình duyệt, không cần tài khoản và không giới hạn số lượt — và không có gì trong số đó rời khỏi thiết bị của bạn. Công cụ «Gộp hồ sơ» xuất phát từ danh sách giấy tờ học bổng và trả về một tệp PDF duy nhất: trang bìa, mục lục, đánh số trang, và kích thước tối đa của cổng thông tin được tôn trọng.',
    momentsEyebrow: 'Ba tình huống riêng của hồ sơ xin học bổng',
    momentsTitle: 'Điều làm hồ sơ này khác với các hồ sơ ứng tuyển khác.',
    moments: [
      {
        title: 'Giấy tờ từ hai phụ huynh và một chủ sử dụng lao động',
        body: 'Một giấy báo thuế được một phụ huynh gửi dưới dạng tệp đính kèm, một giấy xác nhận lương được người kia scan tại văn phòng, một ảnh chụp sao kê ngân hàng chụp vội bằng điện thoại vào phút chót: ba nguồn gốc, ba định dạng khác nhau. Hãy gộp chúng lại theo đúng thứ tự được yêu cầu, và trước tiên hãy làm cho tấm ảnh chụp bằng điện thoại trông giống một trang được scan — hội đồng xét duyệt nhận ra ngay giấy tờ nào lạc lõng.',
      },
      {
        title: 'Bản sao kê ngân hàng nói lên nhiều hơn một số dư',
        body: 'Biểu mẫu chỉ yêu cầu số dư tính đến ngày 31 tháng 12, nhưng bản sao kê lại liệt kê sáu tháng chi tiêu; một bản án ly hôn đính kèm để chứng minh khoản trợ cấp nuôi con cũng để lộ cách phân chia tài sản. Việc bôi đen thực sự xóa bỏ đoạn văn bản liên quan khỏi tệp tạo ra, trong khi một hình chữ nhật đen vẽ đè lên trên vẫn để lại toàn bộ nội dung đọc được bên dưới, chỉ cần một thao tác sao chép và dán.',
      },
      {
        title: 'Thời hạn của bang không thể thương lượng',
        body: 'Một hồ sơ bị coi là chưa đầy đủ sẽ bị trả lại, chứ cơ quan không tự bổ sung giúp bạn. Hãy đánh số trang để có thể tìm thấy một giấy tờ chỉ bằng một cái liếc mắt, sau đó kiểm tra xem tệp thực sự chứa những gì trước khi gửi đi: một cái tên còn sót lại trong siêu dữ liệu sau một lần bôi đen chưa triệt để cũng dễ bị phát hiện như một đoạn văn bản chỉ bị che đen một nửa.',
      },
    ],
    change: {
      heading: 'Vì sao miễn phí, và vì sao vẫn sẽ luôn miễn phí',
      body: 'Các bộ công cụ PDF trực tuyến gửi tệp của bạn lên máy chủ của họ: việc tính toán đó tốn tiền của họ, nên họ giới hạn nó lại — vài tệp mỗi ngày, một hình mờ, một tài khoản phải tạo. VellumPDF tính toán ngay trên thiết bị của bạn. Không có máy chủ nào cần tài trợ, nên không có gì phải giới hạn: không giới hạn số lượt, không tài khoản, không hình mờ. Và với một hồ sơ vốn đã chứa toàn bộ tài chính của cả một gia đình, việc không gửi bất cứ điều gì đi đâu cả càng quan trọng gấp đôi.',
    },
    gestesEyebrow: 'Sáu thao tác hữu ích',
    gestesTitle: 'Những gì bạn thực sự sẽ làm.',
    gestes: [
      {
        title: 'Bôi đen những gì không được yêu cầu',
        body: 'Xóa khỏi bản sao kê ngân hàng hoặc giấy báo thuế những dòng mà biểu mẫu không yêu cầu, bằng cách thực sự loại bỏ chúng khỏi tệp tạo ra thay vì chỉ che phủ lên trên.',
      },
      {
        title: 'Gộp giấy tờ từ nhiều người',
        body: 'Gộp theo đúng thứ tự yêu cầu các tài liệu đến từ hai phụ huynh và một chủ sử dụng lao động, dù chúng đến riêng lẻ, thành một tệp PDF duy nhất.',
      },
      {
        title: 'Giảm dung lượng hồ sơ quá nặng',
        body: 'Giảm dung lượng các trang đã scan cho đến khi đạt dưới giới hạn được văn phòng của bang công bố.',
      },
      {
        title: 'Đồng nhất hóa một tấm ảnh chụp bằng điện thoại',
        body: 'Làm cho một giấy xác nhận được chụp vội trông giống một trang đã scan, trước khi đính kèm vào phần còn lại của hồ sơ.',
      },
      {
        title: 'Đánh số trang hồ sơ',
        body: 'Đánh số trang liên tục cho toàn bộ hồ sơ, để một hồ sơ dày có thể được kiểm tra chỉ bằng một cái liếc mắt.',
      },
      {
        title: 'Kiểm tra xem tệp thực sự chứa những gì',
        body: 'Đọc siêu dữ liệu và các thành phần ẩn của tệp PDF trước khi gửi, để đảm bảo không còn dấu vết nào của tài liệu gốc sót lại sau khi bôi đen.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không tính toán xem bạn có đủ điều kiện nhận học bổng hay không, không kiểm tra xem hồ sơ có đầy đủ theo yêu cầu của biểu mẫu bang hay không, và không điền bất kỳ trường nào thay bạn. VellumPDF không lưu giữ gì cả: đóng tab lại mà không tải kết quả xuống thì không còn gì sót lại. Đó là cái giá của việc xử lý cục bộ — và chính điều đó đảm bảo rằng không có bản sao nào của tài khoản ngân hàng cha mẹ bạn nằm im trên máy chủ của ai khác.',
    },
    final: {
      badge: 'Nên chia sẻ',
      title: 'Một hồ sơ học bổng thiếu sót không thể bổ sung sau khi hết hạn.',
      body: 'Thời hạn của bang không thể thương lượng, và cơ quan quy định thời hạn đó cũng không gửi lời nhắc nhở. Nếu VellumPDF đã giúp bạn tránh được một hồ sơ bị trả lại, điều hữu ích nhất là kể lại cho những người nộp cùng một loại đơn trong cùng năm đó. Trang web này miễn phí cho tất cả mọi người và sẽ luôn như vậy: không cần tạo tài khoản, không cần cài đặt ứng dụng, không có phiên bản trả phí nào để mở khóa một công cụ.',
      ctaPrimary: 'Gộp hồ sơ của tôi',
      ctaSecondary: 'Vì sao điều này khả thi',
    },
    mesh: {
      pre: 'VellumPDF chi tiết hơn: xem',
      privacyLabel: 'trang quyền riêng tư',
      mid: ', hoặc trường hợp của',
      otherLabel: 'các hồ sơ cần nộp',
    },
  },
}
