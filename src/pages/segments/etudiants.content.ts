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
    eyebrow: 'Pour les étudiantes et les étudiants',
    title: 'Le rendu de minuit ne devrait pas dépendre d’un serveur.',
    intro:
      'Des outils PDF gratuits, sans compte, sans quota journalier et sans filigrane. Ils s’exécutent dans votre navigateur : votre mémoire, vos notes de cours et votre contrat de stage restent sur votre machine.',
    momentsEyebrow: 'Trois soirs de rendu',
    momentsTitle: 'Les moments où ça coince.',
    moments: [
      {
        title: 'La plateforme refuse votre fichier',
        body: 'Le dépôt plafonne la taille des fichiers et votre PDF pèse deux mégaoctets de trop. Compressez-le au niveau de qualité que vous choisissez, sans file d’attente ni inscription.',
      },
      {
        title: 'Les annexes à assembler la veille',
        body: 'Un mémoire, ses annexes, une attestation scannée : fusionnez le tout dans l’ordre voulu, numérotez les pages, rendez un seul document propre.',
      },
      {
        title: 'Le polycopié scanné, illisible pour la recherche',
        body: 'La reconnaissance de texte transforme une photocopie en PDF cherchable. Retrouver un mot dans deux cents pages redevient une question de secondes.',
      },
    ],
    change: {
      heading: 'Pourquoi c’est gratuit, et pourquoi ça le reste',
      body: 'Les suites PDF en ligne envoient vos fichiers sur leurs serveurs : ce calcul leur coûte de l’argent, alors elles le rationnent — quelques fichiers par jour, un filigrane, un compte à créer, un abonnement au bout. VellumPDF fait le calcul sur votre appareil. Il n’y a aucun serveur à financer, donc rien à rationner : ni quota, ni compte, ni filigrane. Et comme votre document ne part nulle part, il n’y a rien à supprimer ensuite, ni chez nous ni ailleurs.',
    },
    gestesEyebrow: 'Les six gestes utiles',
    gestesTitle: 'Ce que vous ferez vraiment.',
    gestes: [
      {
        title: 'Faire entrer un PDF trop lourd',
        body: 'Réduisez le poids d’un rendu avec le niveau de qualité de votre choix, jusqu’à passer sous la limite de la plateforme.',
      },
      {
        title: 'Assembler mémoire et annexes',
        body: 'Réunissez plusieurs documents en un seul fichier, dans l’ordre que vous décidez, avant de le déposer.',
      },
      {
        title: 'Rendre un cours scanné cherchable',
        body: 'Reconnaissez le texte d’une photocopie et obtenez un PDF dans lequel la recherche fonctionne enfin.',
      },
      {
        title: 'Récupérer le texte pour vos fiches',
        body: 'Extrayez le texte d’un article ou d’un chapitre pour le citer, le reformuler ou le passer dans vos notes.',
      },
      {
        title: 'Annoter un article avant le séminaire',
        body: 'Surlignez, écrivez dans la marge, dessinez : vos remarques restent sur le document, sans logiciel à installer.',
      },
      {
        title: 'Imprimer moins cher',
        body: 'Placez deux ou quatre pages par feuille avant de lancer l’impression du polycopié : la carte d’impression dure plus longtemps.',
      },
    ],
    notDo: {
      heading: 'Ce que VellumPDF ne fait pas',
      body: 'VellumPDF ne rédige rien à votre place, ne corrige pas votre orthographe et ne détecte pas le plagiat. Il ne synchronise rien dans un espace en ligne : si vous fermez l’onglet sans télécharger le résultat, il est perdu. C’est la contrepartie du traitement local — et c’est précisément ce qui garantit qu’aucune copie de votre travail ne traîne sur le serveur de quelqu’un d’autre.',
    },
    final: {
      badge: 'À faire circuler',
      title: 'Le meilleur bouche-à-oreille se fait la veille d’un rendu.',
      body: 'Si VellumPDF vous a sorti d’un mauvais pas, le plus utile est d’en parler à votre volée ou à votre association d’étudiants. Le site est gratuit pour tout le monde et le restera : ni compte à créer, ni application à installer, ni version payante qui débloque un outil.',
      ctaPrimary: 'Voir tous les outils',
      ctaSecondary: 'Comment c’est possible',
    },
    mesh: {
      pre: 'VellumPDF en détail : voyez notre',
      privacyLabel: 'page Confidentialité',
      mid: ', ou le cas des',
      otherLabel: 'écoles et des enseignants',
    },
  },
  de: {
    eyebrow: 'Für Studentinnen und Studenten',
    title: 'Die Abgabe um Mitternacht sollte nicht von einem Server abhängen.',
    intro:
      'Kostenlose PDF-Werkzeuge, ohne Konto, ohne Tageslimite und ohne Wasserzeichen. Sie laufen in Ihrem Browser: Ihre Abschlussarbeit, Ihre Vorlesungsnotizen und Ihr Praktikumsvertrag bleiben auf Ihrem Gerät.',
    momentsEyebrow: 'Drei Abgabeabende',
    momentsTitle: 'Die Momente, in denen es klemmt.',
    moments: [
      {
        title: 'Die Plattform weist Ihre Datei ab',
        body: 'Die Abgabe begrenzt die Dateigrösse und Ihr PDF ist zwei Megabyte zu schwer. Komprimieren Sie es in der Qualität Ihrer Wahl, ohne Warteschlange und ohne Anmeldung.',
      },
      {
        title: 'Die Anhänge, die am Vorabend zusammenmüssen',
        body: 'Eine Arbeit, ihre Anhänge, eine eingescannte Bescheinigung: Fügen Sie alles in der gewünschten Reihenfolge zusammen, nummerieren Sie die Seiten, geben Sie ein einziges sauberes Dokument ab.',
      },
      {
        title: 'Das eingescannte Skript, das keine Suche kennt',
        body: 'Die Texterkennung macht aus einer Fotokopie ein durchsuchbares PDF. Ein Wort in zweihundert Seiten zu finden, dauert wieder Sekunden.',
      },
    ],
    change: {
      heading: 'Warum es kostenlos ist — und bleibt',
      body: 'Online-PDF-Suiten senden Ihre Dateien auf ihre Server: Diese Rechenleistung kostet sie Geld, also rationieren sie — ein paar Dateien pro Tag, ein Wasserzeichen, ein Konto, am Ende ein Abo. VellumPDF rechnet auf Ihrem Gerät. Es gibt keinen Server zu finanzieren, also nichts zu rationieren: keine Limite, kein Konto, kein Wasserzeichen. Und weil Ihr Dokument nirgendwohin geht, gibt es hinterher auch nichts zu löschen, weder bei uns noch anderswo.',
    },
    gestesEyebrow: 'Die sechs nützlichen Handgriffe',
    gestesTitle: 'Was Sie wirklich tun werden.',
    gestes: [
      {
        title: 'Ein zu schweres PDF hineinbringen',
        body: 'Reduzieren Sie das Gewicht einer Abgabe in der Qualität Ihrer Wahl, bis sie unter der Limite der Plattform liegt.',
      },
      {
        title: 'Arbeit und Anhänge zusammenfügen',
        body: 'Vereinen Sie mehrere Dokumente zu einer einzigen Datei, in der Reihenfolge, die Sie bestimmen, bevor Sie sie abgeben.',
      },
      {
        title: 'Ein eingescanntes Skript durchsuchbar machen',
        body: 'Erkennen Sie den Text einer Fotokopie und erhalten Sie ein PDF, in dem die Suche endlich funktioniert.',
      },
      {
        title: 'Text für Ihre Zusammenfassungen holen',
        body: 'Extrahieren Sie den Text eines Artikels oder Kapitels, um ihn zu zitieren, umzuformulieren oder in Ihre Notizen zu übernehmen.',
      },
      {
        title: 'Einen Artikel vor dem Seminar annotieren',
        body: 'Markieren, an den Rand schreiben, zeichnen: Ihre Anmerkungen bleiben im Dokument, ohne Software-Installation.',
      },
      {
        title: 'Günstiger drucken',
        body: 'Legen Sie zwei oder vier Seiten auf ein Blatt, bevor Sie das Skript ausdrucken: Das Druckguthaben hält länger.',
      },
    ],
    notDo: {
      heading: 'Was VellumPDF nicht tut',
      body: 'VellumPDF schreibt nichts für Sie, korrigiert Ihre Rechtschreibung nicht und erkennt kein Plagiat. Es synchronisiert nichts in einen Online-Speicher: Schliessen Sie den Tab, ohne das Ergebnis herunterzuladen, ist es verloren. Das ist der Preis der lokalen Verarbeitung — und genau das garantiert, dass keine Kopie Ihrer Arbeit auf dem Server eines anderen liegen bleibt.',
    },
    final: {
      badge: 'Zum Weitersagen',
      title: 'Die beste Mundpropaganda entsteht am Abend vor der Abgabe.',
      body: 'Wenn VellumPDF Sie aus der Klemme geholt hat, erzählen Sie es am besten Ihrem Jahrgang oder Ihrem Studierendenverband weiter. Die Website ist für alle kostenlos und bleibt es: kein Konto, keine App, keine Bezahlversion, die ein Werkzeug freischaltet.',
      ctaPrimary: 'Alle Werkzeuge ansehen',
      ctaSecondary: 'Wie das möglich ist',
    },
    mesh: {
      pre: 'VellumPDF im Detail: siehe unsere',
      privacyLabel: 'Datenschutzseite',
      mid: ', oder der Fall der',
      otherLabel: 'Schulen und Lehrpersonen',
    },
  },
  it: {
    eyebrow: 'Per le studentesse e gli studenti',
    title: 'La consegna di mezzanotte non dovrebbe dipendere da un server.',
    intro:
      'Strumenti PDF gratuiti, senza account, senza limiti giornalieri e senza filigrana. Funzionano nel Suo browser: la Sua tesi, i Suoi appunti e il Suo contratto di stage restano sul Suo dispositivo.',
    momentsEyebrow: 'Tre sere di consegna',
    momentsTitle: 'I momenti in cui ci si blocca.',
    moments: [
      {
        title: 'La piattaforma rifiuta il Suo file',
        body: 'La consegna limita la dimensione dei file e il Suo PDF pesa due megabyte di troppo. Lo comprima al livello di qualità che preferisce, senza code e senza iscrizione.',
      },
      {
        title: 'Gli allegati da montare la sera prima',
        body: 'Una tesi, i suoi allegati, un’attestazione scansionata: unisca tutto nell’ordine voluto, numeri le pagine, consegni un solo documento pulito.',
      },
      {
        title: 'La dispensa scansionata, muta alla ricerca',
        body: 'Il riconoscimento del testo trasforma una fotocopia in un PDF ricercabile. Ritrovare una parola in duecento pagine torna a essere questione di secondi.',
      },
    ],
    change: {
      heading: 'Perché è gratuito, e perché lo resta',
      body: 'Le suite PDF online inviano i Suoi file sui loro server: quel calcolo costa denaro, quindi lo razionano — qualche file al giorno, una filigrana, un account da creare, un abbonamento alla fine. VellumPDF calcola sul Suo dispositivo. Non c’è alcun server da finanziare, quindi nulla da razionare: nessun limite, nessun account, nessuna filigrana. E poiché il Suo documento non parte da nessuna parte, non c’è nulla da cancellare dopo, né da noi né altrove.',
    },
    gestesEyebrow: 'I sei gesti utili',
    gestesTitle: 'Quello che farà davvero.',
    gestes: [
      {
        title: 'Far entrare un PDF troppo pesante',
        body: 'Riduca il peso di una consegna con il livello di qualità che sceglie, fino a scendere sotto il limite della piattaforma.',
      },
      {
        title: 'Montare tesi e allegati',
        body: 'Riunisca più documenti in un unico file, nell’ordine che decide, prima di depositarlo.',
      },
      {
        title: 'Rendere ricercabile un corso scansionato',
        body: 'Riconosca il testo di una fotocopia e ottenga un PDF in cui la ricerca funziona finalmente.',
      },
      {
        title: 'Recuperare il testo per le Sue schede',
        body: 'Estragga il testo di un articolo o di un capitolo per citarlo, riformularlo o riportarlo nei Suoi appunti.',
      },
      {
        title: 'Annotare un articolo prima del seminario',
        body: 'Evidenzi, scriva a margine, disegni: le Sue osservazioni restano sul documento, senza installare nulla.',
      },
      {
        title: 'Stampare spendendo meno',
        body: 'Metta due o quattro pagine per foglio prima di stampare la dispensa: il credito di stampa dura più a lungo.',
      },
    ],
    notDo: {
      heading: 'Ciò che VellumPDF non fa',
      body: 'VellumPDF non scrive nulla al Suo posto, non corregge l’ortografia e non rileva il plagio. Non sincronizza nulla in uno spazio online: se chiude la scheda senza scaricare il risultato, è perso. È il prezzo del trattamento locale — ed è esattamente ciò che garantisce che nessuna copia del Suo lavoro resti sul server di qualcun altro.',
    },
    final: {
      badge: 'Da far girare',
      title: 'Il miglior passaparola nasce la sera prima di una consegna.',
      body: 'Se VellumPDF L’ha tolta da un guaio, la cosa più utile è parlarne alla Sua classe o alla Sua associazione studentesca. Il sito è gratuito per tutti e lo resterà: nessun account, nessuna applicazione, nessuna versione a pagamento che sblocca uno strumento.',
      ctaPrimary: 'Vedere tutti gli strumenti',
      ctaSecondary: 'Come è possibile',
    },
    mesh: {
      pre: 'VellumPDF nel dettaglio: veda la nostra',
      privacyLabel: 'pagina Privacy',
      mid: ', oppure il caso delle',
      otherLabel: 'scuole e degli insegnanti',
    },
  },
  en: {
    eyebrow: 'For students',
    title: 'A midnight deadline shouldn’t depend on someone else’s server.',
    intro:
      'Free PDF tools, with no account, no daily quota and no watermark. They run inside your browser: your thesis, your lecture notes and your internship contract stay on your own machine.',
    momentsEyebrow: 'Three deadline nights',
    momentsTitle: 'Where it actually goes wrong.',
    moments: [
      {
        title: 'The submission page rejects your file',
        body: 'The upload caps file size and your PDF is two megabytes over. Compress it at the quality level you choose, with no queue and no sign-up.',
      },
      {
        title: 'The appendices to assemble the night before',
        body: 'A thesis, its appendices, a scanned certificate: merge them all in the order you want, number the pages, hand in one clean document.',
      },
      {
        title: 'The scanned handout that search ignores',
        body: 'Text recognition turns a photocopy into a searchable PDF. Finding a word in two hundred pages becomes a matter of seconds again.',
      },
    ],
    change: {
      heading: 'Why it is free, and why it stays that way',
      body: 'Online PDF suites send your files to their servers: that computation costs them money, so they ration it — a few files a day, a watermark, an account to create, a subscription at the end of it. VellumPDF does the computing on your device. There is no server to pay for, so there is nothing to ration: no quota, no account, no watermark. And because your document never goes anywhere, there is nothing to delete afterwards, here or elsewhere.',
    },
    gestesEyebrow: 'The six useful moves',
    gestesTitle: 'What you will actually do.',
    gestes: [
      {
        title: 'Squeeze an oversized PDF through',
        body: 'Bring the weight of a submission down at the quality level you choose, until it clears the platform’s limit.',
      },
      {
        title: 'Assemble the thesis and its appendices',
        body: 'Bring several documents together into a single file, in the order you decide, before you upload it.',
      },
      {
        title: 'Make a scanned course searchable',
        body: 'Recognize the text of a photocopy and get a PDF where search finally works.',
      },
      {
        title: 'Pull the text out for your notes',
        body: 'Extract the text of an article or a chapter to quote it, rephrase it, or move it into your own notes.',
      },
      {
        title: 'Annotate a paper before the seminar',
        body: 'Highlight, write in the margin, draw: your remarks stay on the document, with nothing to install.',
      },
      {
        title: 'Print for less',
        body: 'Put two or four pages on each sheet before printing the handout: your print credit lasts longer.',
      },
    ],
    notDo: {
      heading: 'What VellumPDF does not do',
      body: 'VellumPDF writes nothing for you, does not fix your spelling and does not detect plagiarism. It syncs nothing to an online space: close the tab without downloading the result and it is gone. That is the trade-off of local processing — and it is exactly what guarantees that no copy of your work is sitting on somebody else’s server.',
    },
    final: {
      badge: 'Worth passing on',
      title: 'The best word of mouth happens the night before a deadline.',
      body: 'If VellumPDF got you out of a tight spot, the most useful thing you can do is tell your year group or your student association. The site is free for everyone and will stay that way: no account to create, no app to install, no paid tier that unlocks a tool.',
      ctaPrimary: 'See all the tools',
      ctaSecondary: 'How this is possible',
    },
    mesh: {
      pre: 'VellumPDF in detail: see our',
      privacyLabel: 'privacy page',
      mid: ', or the case of',
      otherLabel: 'schools and teachers',
    },
  },
  es: {
    eyebrow: 'Para estudiantes',
    title: 'La entrega de medianoche no debería depender de un servidor.',
    intro:
      'Herramientas PDF gratuitas, sin cuenta, sin cuota diaria y sin marca de agua. Se ejecutan en su navegador: su tesina, sus apuntes de clase y su contrato de prácticas permanecen en su equipo.',
    momentsEyebrow: 'Tres noches de entrega',
    momentsTitle: 'Los momentos en que se atasca.',
    moments: [
      {
        title: 'La plataforma rechaza su archivo',
        body: 'El sistema de entrega limita el tamaño de los archivos y su PDF pesa dos megabytes de más. Comprímalo con el nivel de calidad que elija, sin cola de espera ni registro.',
      },
      {
        title: 'Los anexos que hay que montar la víspera',
        body: 'Una tesina, sus anexos, un certificado escaneado: únalos todos en el orden que desee, numere las páginas y entregue un único documento limpio.',
      },
      {
        title: 'El apunte escaneado, ilegible para la búsqueda',
        body: 'El reconocimiento de texto convierte una fotocopia en un PDF con texto buscable. Encontrar una palabra en doscientas páginas vuelve a ser cuestión de segundos.',
      },
    ],
    change: {
      heading: 'Por qué es gratuito, y por qué lo sigue siendo',
      body: 'Las suites PDF en línea envían sus archivos a sus servidores: ese cálculo les cuesta dinero, así que lo racionan — unos pocos archivos al día, una marca de agua, una cuenta que crear, una suscripción al final. VellumPDF hace el cálculo en su dispositivo. No hay ningún servidor que financiar, así que no hay nada que racionar: ni cuota, ni cuenta, ni marca de agua. Y como su documento no va a ninguna parte, no queda nada que borrar después, ni aquí ni en otro lugar.',
    },
    gestesEyebrow: 'Los seis gestos útiles',
    gestesTitle: 'Lo que realmente hará.',
    gestes: [
      {
        title: 'Hacer que un PDF demasiado pesado pase',
        body: 'Reduzca el peso de una entrega con el nivel de calidad que elija, hasta situarse por debajo del límite de la plataforma.',
      },
      {
        title: 'Unir la tesina y sus anexos',
        body: 'Reúna varios documentos en un solo archivo, en el orden que usted decida, antes de subirlo.',
      },
      {
        title: 'Hacer buscable un apunte escaneado',
        body: 'Reconozca el texto de una fotocopia y obtenga un PDF en el que la búsqueda por fin funciona.',
      },
      {
        title: 'Recuperar el texto para sus fichas',
        body: 'Extraiga el texto de un artículo o de un capítulo para citarlo, reformularlo o incorporarlo a sus apuntes.',
      },
      {
        title: 'Anotar un artículo antes del seminario',
        body: 'Resalte, escriba en el margen, dibuje: sus observaciones permanecen en el documento, sin instalar nada.',
      },
      {
        title: 'Imprimir gastando menos',
        body: 'Coloque dos o cuatro páginas por hoja antes de imprimir el apunte: el crédito de impresión dura más.',
      },
    ],
    notDo: {
      heading: 'Lo que VellumPDF no hace',
      body: 'VellumPDF no redacta nada en su lugar, no corrige su ortografía y no detecta el plagio. No sincroniza nada en un espacio en línea: si cierra la pestaña sin descargar el resultado, se pierde. Es la contrapartida del procesamiento local — y es precisamente lo que garantiza que ninguna copia de su trabajo quede en el servidor de otra persona.',
    },
    final: {
      badge: 'Para compartir',
      title: 'El mejor boca a boca surge la víspera de una entrega.',
      body: 'Si VellumPDF le sacó de un apuro, lo más útil es contárselo a su promoción o a su asociación de estudiantes. El sitio es gratuito para todos y lo seguirá siendo: ni cuenta que crear, ni aplicación que instalar, ni versión de pago que desbloquee una herramienta.',
      ctaPrimary: 'Ver todas las herramientas',
      ctaSecondary: 'Cómo es posible',
    },
    mesh: {
      pre: 'VellumPDF en detalle: vea nuestra',
      privacyLabel: 'página de privacidad',
      mid: ', o el caso de las',
      otherLabel: 'escuelas y los docentes',
    },
  },
  pt: {
    eyebrow: 'Para estudantes',
    title: 'A entrega da meia-noite não deveria depender de um servidor.',
    intro:
      'Ferramentas PDF gratuitas, sem conta, sem cota diária e sem marca d’água. Elas rodam no seu navegador: o seu TCC, as suas anotações de aula e o seu contrato de estágio ficam no seu computador.',
    momentsEyebrow: 'Três noites de entrega',
    momentsTitle: 'Os momentos em que tudo trava.',
    moments: [
      {
        title: 'A plataforma recusa o seu arquivo',
        body: 'O sistema de entrega limita o tamanho dos arquivos e o seu PDF tem dois megabytes a mais. Comprima-o no nível de qualidade que você escolher, sem fila de espera nem cadastro.',
      },
      {
        title: 'Os anexos para montar na véspera',
        body: 'Um TCC, os anexos, um comprovante digitalizado: junte tudo na ordem que quiser, numere as páginas e entregue um único documento limpo.',
      },
      {
        title: 'A apostila digitalizada, impossível de pesquisar',
        body: 'O reconhecimento de texto transforma uma fotocópia em um PDF com texto pesquisável. Encontrar uma palavra em duzentas páginas volta a ser questão de segundos.',
      },
    ],
    change: {
      heading: 'Por que é gratuito, e por que continua sendo',
      body: 'As suítes de PDF on-line enviam os seus arquivos para os servidores delas: esse cálculo custa dinheiro, então elas o racionam — poucos arquivos por dia, uma marca d’água, uma conta a criar, uma assinatura no final. O VellumPDF faz o cálculo no seu dispositivo. Não há servidor a financiar, então não há nada a racionar: nem cota, nem conta, nem marca d’água. E como o seu documento não vai a lugar nenhum, não sobra nada para apagar depois, nem aqui nem em outro lugar.',
    },
    gestesEyebrow: 'Os seis gestos úteis',
    gestesTitle: 'O que você vai realmente fazer.',
    gestes: [
      {
        title: 'Fazer passar um PDF pesado demais',
        body: 'Reduza o peso de uma entrega no nível de qualidade que escolher, até ficar abaixo do limite da plataforma.',
      },
      {
        title: 'Juntar o TCC e os anexos',
        body: 'Reúna vários documentos em um único arquivo, na ordem que você decidir, antes de enviá-lo.',
      },
      {
        title: 'Tornar pesquisável uma apostila digitalizada',
        body: 'Reconheça o texto de uma fotocópia e obtenha um PDF em que a pesquisa finalmente funciona.',
      },
      {
        title: 'Recuperar o texto para os seus fichamentos',
        body: 'Extraia o texto de um artigo ou de um capítulo para citá-lo, reformulá-lo ou incorporá-lo às suas anotações.',
      },
      {
        title: 'Anotar um artigo antes do seminário',
        body: 'Destaque, escreva na margem, desenhe: as suas observações ficam no documento, sem instalar nada.',
      },
      {
        title: 'Imprimir gastando menos',
        body: 'Coloque duas ou quatro páginas por folha antes de imprimir a apostila: a cota de impressão dura mais.',
      },
    ],
    notDo: {
      heading: 'O que o VellumPDF não faz',
      body: 'O VellumPDF não escreve nada no seu lugar, não corrige a sua ortografia e não detecta plágio. Não sincroniza nada em um espaço on-line: se você fechar a aba sem baixar o resultado, ele se perde. É a contrapartida do processamento local — e é justamente o que garante que nenhuma cópia do seu trabalho fique no servidor de outra pessoa.',
    },
    final: {
      badge: 'Para compartilhar',
      title: 'O melhor boca a boca nasce na véspera de uma entrega.',
      body: 'Se o VellumPDF tirou você de um aperto, o mais útil é contar para a sua turma ou para o seu centro acadêmico. O site é gratuito para todos e continuará sendo: nem conta a criar, nem aplicativo a instalar, nem versão paga que desbloqueie uma ferramenta.',
      ctaPrimary: 'Ver todas as ferramentas',
      ctaSecondary: 'Como isso é possível',
    },
    mesh: {
      pre: 'O VellumPDF em detalhe: veja a nossa',
      privacyLabel: 'página de privacidade',
      mid: ', ou o caso das',
      otherLabel: 'escolas e professores',
    },
  },
  hi: {
    eyebrow: 'छात्र-छात्राओं के लिए',
    title: 'आधी रात की जमा-तारीख़ किसी सर्वर पर निर्भर नहीं होनी चाहिए।',
    intro:
      'मुफ़्त PDF टूल: न खाता, न रोज़ाना की सीमा, न वॉटरमार्क। वे आपके ब्राउज़र में चलते हैं: आपका शोध-प्रबंध, कक्षा के नोट्स और इंटर्नशिप का अनुबंध आपकी मशीन पर ही रहते हैं।',
    momentsEyebrow: 'जमा करने की तीन रातें',
    momentsTitle: 'जब काम अटकता है।',
    moments: [
      {
        title: 'प्लेटफ़ॉर्म आपकी फ़ाइल अस्वीकार कर देता है',
        body: 'जमा करने वाली जगह फ़ाइल के आकार की सीमा रखती है और आपकी PDF दो मेगाबाइट ज़्यादा भारी है। उसे अपनी चुनी हुई गुणवत्ता पर कंप्रेस करें, बिना कतार और बिना पंजीकरण के।',
      },
      {
        title: 'पिछली रात जोड़ने वाले परिशिष्ट',
        body: 'एक शोध-प्रबंध, उसके परिशिष्ट, एक स्कैन किया हुआ प्रमाण पत्र: सब कुछ मनचाहे क्रम में मर्ज करें, पृष्ठ संख्या डालें, एक ही साफ़ दस्तावेज़ जमा करें।',
      },
      {
        title: 'स्कैन किया हुआ हैंडआउट, जो खोज के लिए बेकार है',
        body: 'टेक्स्ट पहचान फ़ोटोकॉपी को खोजने योग्य PDF में बदल देती है। दो सौ पृष्ठों में कोई शब्द ढूँढना फिर से सेकंडों की बात हो जाता है।',
      },
    ],
    change: {
      heading: 'यह मुफ़्त क्यों है, और क्यों मुफ़्त रहेगा',
      body: 'ऑनलाइन PDF सूट आपकी फ़ाइलें अपने सर्वरों पर भेजते हैं: यह गणना उन्हें पैसे में पड़ती है, इसलिए वे इसे राशन में बाँटते हैं — रोज़ कुछ फ़ाइलें, एक वॉटरमार्क, बनाने के लिए एक खाता, अंत में एक सब्सक्रिप्शन। VellumPDF गणना आपके डिवाइस पर करता है। चलाने के लिए कोई सर्वर नहीं, इसलिए राशन में बाँटने को कुछ नहीं: न सीमा, न खाता, न वॉटरमार्क। और चूँकि आपका दस्तावेज़ कहीं जाता ही नहीं, बाद में मिटाने को कुछ नहीं बचता, न हमारे यहाँ, न कहीं और।',
    },
    gestesEyebrow: 'छह काम के काम',
    gestesTitle: 'जो आप सचमुच करेंगे।',
    gestes: [
      {
        title: 'बहुत भारी PDF को सीमा में लाना',
        body: 'अपनी चुनी गुणवत्ता से किसी जमा की जाने वाली फ़ाइल का आकार घटाएँ, प्लेटफ़ॉर्म की सीमा के नीचे आने तक।',
      },
      {
        title: 'शोध-प्रबंध और परिशिष्ट जोड़ना',
        body: 'कई दस्तावेज़ों को आपके तय किए क्रम में एक ही फ़ाइल में इकट्ठा करें, उसे जमा करने से पहले।',
      },
      {
        title: 'स्कैन किए पाठ्य को खोजने योग्य बनाना',
        body: 'फ़ोटोकॉपी का टेक्स्ट पहचानें और ऐसी PDF पाएँ जिसमें खोज आख़िरकार काम करती है।',
      },
      {
        title: 'अपने नोट्स के लिए टेक्स्ट निकालना',
        body: 'किसी लेख या अध्याय का टेक्स्ट निकालें, ताकि उसे उद्धृत करें, अपने शब्दों में लिखें या अपने नोट्स में डालें।',
      },
      {
        title: 'सेमिनार से पहले लेख पर एनोटेशन',
        body: 'हाइलाइट करें, हाशिये में लिखें, चित्र बनाएँ: आपकी टिप्पणियाँ दस्तावेज़ पर ही रहती हैं, कोई सॉफ़्टवेयर इंस्टॉल किए बिना।',
      },
      {
        title: 'सस्ता प्रिंट',
        body: 'हैंडआउट का प्रिंट शुरू करने से पहले प्रति शीट दो या चार पृष्ठ रखें: आपका प्रिंट कार्ड ज़्यादा चलता है।',
      },
    ],
    notDo: {
      heading: 'VellumPDF क्या नहीं करता',
      body: 'VellumPDF आपकी जगह कुछ नहीं लिखता, आपकी वर्तनी नहीं सुधारता और साहित्यिक चोरी नहीं पकड़ता। वह किसी ऑनलाइन जगह में कुछ सिंक नहीं करता: अगर आप नतीजा डाउनलोड किए बिना टैब बंद कर दें, तो वह खो जाता है। यह स्थानीय प्रोसेसिंग की कीमत है — और ठीक यही इस बात की गारंटी है कि आपके काम की कोई प्रति किसी और के सर्वर पर पड़ी नहीं रहती।',
    },
    final: {
      badge: 'आगे बढ़ाइए',
      title: 'सबसे अच्छा मुँहज़बानी प्रचार जमा करने से एक रात पहले होता है।',
      body: 'अगर VellumPDF ने आपको किसी मुश्किल से निकाला है, तो सबसे काम की बात यह है कि अपने बैच या अपने छात्र संघ को बताएँ। साइट सबके लिए मुफ़्त है और मुफ़्त रहेगी: न खाता बनाना है, न ऐप इंस्टॉल करना है, न कोई सशुल्क संस्करण जो कोई टूल खोले।',
      ctaPrimary: 'सभी टूल देखें',
      ctaSecondary: 'यह कैसे संभव है',
    },
    mesh: {
      pre: 'VellumPDF विस्तार से: देखें हमारा',
      privacyLabel: 'गोपनीयता पृष्ठ',
      mid: ', या',
      otherLabel: 'स्कूलों और शिक्षकों का मामला',
    },
  },
  ar: {
    eyebrow: 'للطالبات والطلاب',
    title: 'تسليم منتصف الليل لا ينبغي أن يعتمد على خادم.',
    intro:
      'أدوات PDF مجانية، بلا حساب وبلا حصص يومية وبلا علامة مائية. وهي تعمل داخل متصفحك: فرسالتك وملاحظات محاضراتك وعقد تدريبك تبقى على جهازك.',
    momentsEyebrow: 'ثلاث ليالٍ قبل التسليم',
    momentsTitle: 'اللحظات التي تتعثر فيها الأمور.',
    moments: [
      {
        title: 'المنصة ترفض ملفك',
        body: 'يحدّ الإيداع حجم الملفات، وملف PDF لديك يزيد بميغابايتين. اضغطه بمستوى الجودة الذي تختاره، دون طابور انتظار ودون تسجيل.',
      },
      {
        title: 'ملحقات يجب تجميعها عشية التسليم',
        body: 'رسالة وملحقاتها وشهادة ممسوحة ضوئيًا: ادمج كل ذلك بالترتيب المطلوب، ورقّم الصفحات، وسلّم مستندًا واحدًا نظيفًا.',
      },
      {
        title: 'المذكرة الممسوحة، غير قابلة للبحث',
        body: 'يحوّل التعرّف على النص الصورة المصوّرة إلى ملف PDF قابل للبحث. ويعود العثور على كلمة بين مئتي صفحة مسألة ثوانٍ.',
      },
    ],
    change: {
      heading: 'لماذا هو مجاني، ولماذا يبقى كذلك',
      body: 'ترسل حزم PDF عبر الإنترنت ملفاتك إلى خوادمها: وهذه الحسابات تكلّفها مالًا، فتقنّنها — بضعة ملفات في اليوم، وعلامة مائية، وحساب يجب إنشاؤه، واشتراك في النهاية. أما VellumPDF فيجري الحساب على جهازك. فلا خادم يلزم تمويله، فلا شيء يلزم تقنينه: لا حصص، ولا حساب، ولا علامة مائية. وبما أن مستندك لا يذهب إلى أي مكان، فلا شيء يلزم حذفه بعد ذلك، لا لدينا ولا في أي مكان آخر.',
    },
    gestesEyebrow: 'العمليات الست المفيدة',
    gestesTitle: 'ما ستفعله فعلًا.',
    gestes: [
      {
        title: 'إدخال ملف PDF ثقيل جدًا',
        body: 'قلّل حجم عملك المسلَّم بمستوى الجودة الذي تختاره، حتى يقع دون حد المنصة.',
      },
      {
        title: 'تجميع الرسالة وملحقاتها',
        body: 'اجمع عدة مستندات في ملف واحد، بالترتيب الذي تقرره، قبل إيداعه.',
      },
      {
        title: 'جعل مقرر ممسوح ضوئيًا قابلًا للبحث',
        body: 'تعرّف على نص صورة مصوّرة واحصل على ملف PDF يعمل فيه البحث أخيرًا.',
      },
      {
        title: 'استرجاع النص لبطاقاتك',
        body: 'استخرج نص مقال أو فصل لتقتبسه أو تعيد صياغته أو تنقله إلى ملاحظاتك.',
      },
      {
        title: 'التعليق على مقال قبل الندوة',
        body: 'ظلّل واكتب في الهامش وارسم: تبقى ملاحظاتك على المستند، دون برنامج يجب تثبيته.',
      },
      {
        title: 'الطباعة بكلفة أقل',
        body: 'ضع صفحتين أو أربعًا في الورقة قبل طباعة المذكرة: فتدوم بطاقة الطباعة وقتًا أطول.',
      },
    ],
    notDo: {
      heading: 'ما لا يفعله VellumPDF',
      body: 'لا يكتب VellumPDF شيئًا نيابةً عنك، ولا يصحح إملاءك، ولا يكتشف الانتحال. ولا يزامن شيئًا في مساحة عبر الإنترنت: فإذا أغلقت علامة التبويب دون تنزيل النتيجة، فُقدت. وهذا مقابل المعالجة المحلية — وهو بالضبط ما يضمن ألّا تبقى نسخة من عملك على خادم شخص آخر.',
    },
    final: {
      badge: 'للتداول',
      title: 'أفضل دعاية بالكلمة تحدث عشية التسليم.',
      body: 'إذا أنقذك VellumPDF من ورطة، فأنفع ما تفعله أن تحدّث به دفعتك أو جمعية الطلاب لديك. والموقع مجاني للجميع وسيبقى كذلك: لا حساب يجب إنشاؤه، ولا تطبيق يجب تثبيته، ولا نسخة مدفوعة تفتح أداة.',
      ctaPrimary: 'عرض كل الأدوات',
      ctaSecondary: 'كيف يكون ذلك ممكنًا',
    },
    mesh: {
      pre: 'VellumPDF بالتفصيل: راجع',
      privacyLabel: 'صفحة الخصوصية',
      mid: '، أو حالة',
      otherLabel: 'المدارس والمعلمين',
    },
  },
  th: {
    eyebrow: 'สำหรับนักศึกษา',
    title: 'งานที่ส่งตอนเที่ยงคืนไม่ควรต้องพึ่งเซิร์ฟเวอร์',
    intro:
      'เครื่องมือ PDF ฟรี ไม่ต้องมีบัญชี ไม่มีโควตารายวัน และไม่มีลายน้ำ ทำงานในเบราว์เซอร์ของคุณ วิทยานิพนธ์ โน้ตการเรียน และสัญญาฝึกงานของคุณอยู่บนเครื่องของคุณ',
    momentsEyebrow: 'สามคืนก่อนส่งงาน',
    momentsTitle: 'ช่วงเวลาที่ติดขัด',
    moments: [
      {
        title: 'ระบบไม่รับไฟล์ของคุณ',
        body: 'ระบบส่งงานจำกัดขนาดไฟล์ และ PDF ของคุณใหญ่เกินไปสองเมกะไบต์ บีบอัดตามระดับคุณภาพที่คุณเลือก โดยไม่ต้องรอคิวและไม่ต้องลงทะเบียน',
      },
      {
        title: 'ภาคผนวกที่ต้องประกอบก่อนวันส่ง',
        body: 'วิทยานิพนธ์ ภาคผนวก และหนังสือรับรองที่สแกนไว้ รวมทั้งหมดตามลำดับที่ต้องการ ใส่เลขหน้า แล้วส่งเอกสารที่เรียบร้อยเพียงฉบับเดียว',
      },
      {
        title: 'เอกสารเรียนที่สแกนมาแต่ค้นหาไม่ได้',
        body: 'การรู้จำข้อความเปลี่ยนสำเนาถ่ายเอกสารให้เป็น PDF ที่ค้นหาได้ การหาคำใดคำหนึ่งในสองร้อยหน้ากลับเป็นเรื่องของไม่กี่วินาที',
      },
    ],
    change: {
      heading: 'ทำไมจึงฟรี และทำไมจึงฟรีต่อไป',
      body: 'ชุดเครื่องมือ PDF ออนไลน์ส่งไฟล์ของคุณไปยังเซิร์ฟเวอร์ของตน การคำนวณนี้มีต้นทุน พวกเขาจึงจำกัดการใช้ ได้แก่ ไม่กี่ไฟล์ต่อวัน ลายน้ำ บัญชีที่ต้องสร้าง และท้ายที่สุดคือค่าสมาชิก VellumPDF คำนวณบนอุปกรณ์ของคุณ ไม่มีเซิร์ฟเวอร์ที่ต้องจ่ายค่าใช้จ่าย จึงไม่มีอะไรต้องจำกัด ไม่มีโควตา ไม่มีบัญชี ไม่มีลายน้ำ และเมื่อเอกสารของคุณไม่ถูกส่งไปที่ไหน ก็ไม่มีอะไรต้องลบภายหลัง ทั้งที่เราและที่อื่น',
    },
    gestesEyebrow: 'หกงานที่มีประโยชน์',
    gestesTitle: 'สิ่งที่คุณจะได้ทำจริง',
    gestes: [
      {
        title: 'ทำให้ PDF ที่ใหญ่เกินไปส่งได้',
        body: 'ลดน้ำหนักของงานที่ส่งตามระดับคุณภาพที่คุณเลือก จนต่ำกว่าขีดจำกัดของระบบ',
      },
      {
        title: 'ประกอบวิทยานิพนธ์และภาคผนวก',
        body: 'รวมหลายเอกสารเป็นไฟล์เดียว ตามลำดับที่คุณกำหนด ก่อนส่ง',
      },
      {
        title: 'ทำให้เอกสารเรียนที่สแกนค้นหาได้',
        body: 'รู้จำข้อความจากสำเนาถ่ายเอกสาร แล้วรับ PDF ที่ค้นหาได้เสียที',
      },
      {
        title: 'ดึงข้อความไปทำโน้ตสรุป',
        body: 'ดึงข้อความจากบทความหรือบทหนึ่ง เพื่ออ้างอิง เรียบเรียงใหม่ หรือนำไปใส่ในโน้ตของคุณ',
      },
      {
        title: 'ใส่คำอธิบายประกอบบทความก่อนสัมมนา',
        body: 'ไฮไลต์ เขียนที่ขอบ วาด ข้อสังเกตของคุณอยู่บนเอกสาร โดยไม่ต้องติดตั้งซอฟต์แวร์',
      },
      {
        title: 'พิมพ์ในราคาที่ถูกลง',
        body: 'วางสองหรือสี่หน้าต่อแผ่นก่อนสั่งพิมพ์เอกสารเรียน บัตรพิมพ์ของคุณจะอยู่ได้นานขึ้น',
      },
    ],
    notDo: {
      heading: 'สิ่งที่ VellumPDF ไม่ทำ',
      body: 'VellumPDF ไม่เขียนอะไรแทนคุณ ไม่แก้การสะกดคำของคุณ และไม่ตรวจจับการลอกเลียน ไม่ซิงก์สิ่งใดไปยังพื้นที่ออนไลน์ หากคุณปิดแท็บโดยไม่ได้ดาวน์โหลดผลลัพธ์ ผลลัพธ์จะหายไป นี่คือข้อแลกเปลี่ยนของการประมวลผลในเครื่อง และเป็นสิ่งที่รับประกันว่าไม่มีสำเนางานของคุณตกค้างอยู่บนเซิร์ฟเวอร์ของคนอื่น',
    },
    final: {
      badge: 'ช่วยบอกต่อ',
      title: 'การบอกต่อที่ดีที่สุดเกิดขึ้นคืนก่อนส่งงาน',
      body: 'หาก VellumPDF ช่วยคุณให้พ้นจากสถานการณ์ลำบาก สิ่งที่มีประโยชน์ที่สุดคือบอกเพื่อนร่วมรุ่นหรือชมรมนักศึกษาของคุณ เว็บไซต์ฟรีสำหรับทุกคนและจะฟรีต่อไป ไม่ต้องสร้างบัญชี ไม่ต้องติดตั้งแอปพลิเคชัน และไม่มีเวอร์ชันเสียเงินที่ปลดล็อกเครื่องมือ',
      ctaPrimary: 'ดูเครื่องมือทั้งหมด',
      ctaSecondary: 'ทำได้อย่างไร',
    },
    mesh: {
      pre: 'VellumPDF โดยละเอียด: ดู',
      privacyLabel: 'หน้าความเป็นส่วนตัว',
      mid: ' ของเรา หรือกรณีของ',
      otherLabel: 'โรงเรียนและครู',
    },
  },
  ja: {
    eyebrow: '学生のために',
    title: '真夜中の提出が、サーバーしだいであってはなりません。',
    intro:
      '無料のPDFツールです。アカウントも、1日の上限も、透かしもありません。ブラウザー上で動くので、卒業論文、講義のノート、インターンシップの契約書は、パソコンの中にとどまります。',
    momentsEyebrow: '提出前の3つの夜',
    momentsTitle: 'すべてが止まる瞬間。',
    moments: [
      {
        title: 'プラットフォームがファイルを受け付けない',
        body: '提出システムにファイルサイズの上限があり、PDFが2メガバイト超えています。選んだ画質レベルで圧縮しましょう。順番待ちも、登録も要りません。',
      },
      {
        title: '前日にまとめる付録',
        body: '論文、付録、スキャンした証明書。好きな順序でまとめ、ページ番号を付けて、きれいな1つのドキュメントを提出しましょう。',
      },
      {
        title: '検索できない、スキャンした配布資料',
        body: '文字認識は、コピーした紙の資料を、検索できるテキスト付きのPDFに変えます。200ページの中から言葉を探すのが、再び数秒で済むようになります。',
      },
    ],
    change: {
      heading: 'なぜ無料なのか、そしてなぜ無料であり続けるのか',
      body: 'オンラインのPDFサービスは、ファイルを自社のサーバーに送ります。その計算には費用がかかるため、利用を制限します。1日に使えるファイル数が少ない、透かしが入る、アカウントを作る必要がある、最後に購読をすすめられる、といった形です。VellumPDFは、お使いのデバイス上で計算します。資金を要するサーバーがないので、制限するものもありません。割り当てもアカウントも透かしもありません。そして、ドキュメントはどこにも行かないので、あとで消すべきものも、ここにも他の場所にも、残りません。',
    },
    gestesEyebrow: '役に立つ6つの操作',
    gestesTitle: '実際に行うこと。',
    gestes: [
      {
        title: '重すぎるPDFを通す',
        body: '提出物のサイズを、選んだ画質レベルで、プラットフォームの上限を下回るまで小さくします。',
      },
      {
        title: '論文と付録を結合する',
        body: '複数のドキュメントを、自分で決めた順序で、1つのファイルにまとめてから、送ります。',
      },
      {
        title: 'スキャンした配布資料を、検索できるようにする',
        body: 'コピーした資料の文字を認識し、ようやく検索が使えるPDFを手に入れます。',
      },
      {
        title: '読書カードのために、テキストを取り出す',
        body: '論文や章からテキストを取り出し、引用したり、言い換えたり、ノートに取り込んだりします。',
      },
      {
        title: 'ゼミの前に、論文に書き込む',
        body: 'ハイライトを引き、余白に書き、描き込みます。何もインストールせずに、気づきがドキュメントに残ります。',
      },
      {
        title: '印刷代を抑える',
        body: '配布資料を印刷する前に、1枚に2ページまたは4ページを割り付けます。印刷の割り当てが、長持ちします。',
      },
    ],
    notDo: {
      heading: 'VellumPDFにできないこと',
      body: 'VellumPDFは、あなたの代わりに何かを書くことも、スペルを直すことも、盗用を検出することもしません。オンライン上の保存領域に、何も同期しません。結果をダウンロードせずにタブを閉じれば、失われます。これがローカル処理の裏返しであり、まさに、あなたの課題の写しが、他人のサーバーに残らない保証です。',
    },
    final: {
      badge: '共有のために',
      title: '最良の口コミは、提出の前日に生まれます。',
      body: 'VellumPDFが、窮地を救ったなら、クラスの仲間や、学生自治会に伝えるのが、いちばん役に立ちます。サイトは、すべての人に無料で、これからもそうです。アカウントの作成も、アプリのインストールも、ツールを解除する有料版もありません。',
      ctaPrimary: 'すべてのツールを見る',
      ctaSecondary: 'どうして可能なのか',
    },
    mesh: {
      pre: 'VellumPDFについて詳しくは、',
      privacyLabel: 'プライバシーのページ',
      mid: 'または',
      otherLabel: '学校と教員向けのページ',
    },
  },
  uk: {
    eyebrow: 'Для студентів',
    title: 'Здача опівночі не повинна залежати від сервера.',
    intro:
      'Безкоштовні PDF-інструменти без облікового запису, без денної квоти й без водяного знака. Вони працюють у Вашому браузері: Ваша дипломна робота, конспекти лекцій і договір про стажування залишаються на Вашому компʼютері.',
    momentsEyebrow: 'Три ночі перед здачею',
    momentsTitle: 'Моменти, коли все зависає.',
    moments: [
      {
        title: 'Платформа відхиляє Ваш файл',
        body: 'Система здачі обмежує розмір файлів, а Ваш PDF на два мегабайти більший. Стисніть його до обраного Вами рівня якості, без черги й без реєстрації.',
      },
      {
        title: 'Додатки, які треба зібрати напередодні',
        body: 'Дипломна робота, додатки, відсканована довідка: обʼєднайте все в обраному порядку, пронумеруйте сторінки й здайте один охайний документ.',
      },
      {
        title: 'Відсканований конспект, у якому неможливо шукати',
        body: 'Розпізнавання тексту перетворює ксерокопію на PDF із текстом, придатним для пошуку. Знайти слово на двохстах сторінках знову стає справою секунд.',
      },
    ],
    change: {
      heading: 'Чому це безкоштовно і чому так залишиться',
      body: 'Онлайн-набори PDF-інструментів надсилають Ваші файли на свої сервери: ці обчислення коштують грошей, тож вони їх нормують: кілька файлів на день, водяний знак, обліковий запис, який треба створити, підписка наприкінці. VellumPDF виконує обчислення на Вашому пристрої. Немає сервера, який треба фінансувати, отже, нічого нормувати: ні квоти, ні облікового запису, ні водяного знака. А оскільки Ваш документ нікуди не потрапляє, потім нічого видаляти, ні тут, ні деінде.',
    },
    gestesEyebrow: 'Шість корисних дій',
    gestesTitle: 'Що Ви справді робитимете.',
    gestes: [
      {
        title: 'Пропустити надто важкий PDF',
        body: 'Зменште розмір роботи до обраного Вами рівня якості, доки вона не стане нижчою за ліміт платформи.',
      },
      {
        title: 'Обʼєднати дипломну роботу та додатки',
        body: 'Зберіть кілька документів в один файл, у порядку, який Ви визначите, перш ніж його надсилати.',
      },
      {
        title: 'Зробити відсканований конспект придатним для пошуку',
        body: 'Розпізнайте текст ксерокопії й отримайте PDF, у якому пошук нарешті працює.',
      },
      {
        title: 'Відновити текст для Ваших карток',
        body: 'Витягніть текст статті чи розділу, щоб його процитувати, переформулювати або додати до Ваших нотаток.',
      },
      {
        title: 'Зробити примітки до статті перед семінаром',
        body: 'Виділяйте, пишіть на полях, малюйте: Ваші зауваження залишаються в документі, нічого не встановлюючи.',
      },
      {
        title: 'Друкувати, витрачаючи менше',
        body: 'Розмістіть дві чи чотири сторінки на аркуші перед друком конспекту: квота друку триває довше.',
      },
    ],
    notDo: {
      heading: 'Чого VellumPDF не робить',
      body: 'VellumPDF нічого не пише замість Вас, не виправляє Вашу орфографію й не виявляє плагіат. Він нічого не синхронізує в онлайн-просторі: якщо Ви закриєте вкладку, не завантаживши результат, він втрачається. Це зворотний бік локальної обробки, і саме він гарантує, що жодна копія Вашої роботи не залишиться на чужому сервері.',
    },
    final: {
      badge: 'Щоб поділитися',
      title: 'Найкраща народна рекомендація народжується напередодні здачі.',
      body: 'Якщо VellumPDF виручив Вас, найкорисніше — розповісти про нього Вашій групі чи студентській спільноті. Сайт безкоштовний для всіх і залишиться таким: без облікового запису, який треба створювати, без застосунку, який треба встановлювати, без платної версії, що відкриває якийсь інструмент.',
      ctaPrimary: 'Переглянути всі інструменти',
      ctaSecondary: 'Як це можливо',
    },
    mesh: {
      pre: 'VellumPDF докладно: перегляньте нашу',
      privacyLabel: 'сторінку конфіденційності',
      mid: ', або випадок',
      otherLabel: 'шкіл і вчителів',
    },
  },
  ko: {
    eyebrow: '학생을 위해',
    title: '자정 마감 제출이 서버에 달려 있어서는 안 됩니다.',
    intro:
      '계정도, 하루 할당량도, 워터마크도 없는 무료 PDF 도구입니다. 브라우저에서 실행되므로 학위 논문, 수업 필기, 인턴십 계약서가 컴퓨터 밖으로 나가지 않습니다.',
    momentsEyebrow: '마감 전 세 번의 밤',
    momentsTitle: '모든 것이 막히는 순간들.',
    moments: [
      {
        title: '플랫폼이 파일을 거부합니다',
        body: '제출 시스템이 파일 크기를 제한하는데 PDF가 2 메가바이트 초과입니다. 원하는 화질 수준으로 압축하세요. 대기열도, 가입도 필요 없습니다.',
      },
      {
        title: '전날 밤에 조립해야 하는 첨부 서류',
        body: '논문, 부록, 스캔한 증빙 서류: 원하는 순서대로 병합하고, 페이지 번호를 매기고, 깔끔한 문서 하나로 제출하세요.',
      },
      {
        title: '검색이 불가능한 스캔 강의 자료',
        body: '텍스트 인식은 복사본을 검색 가능한 텍스트가 있는 PDF로 바꿔 줍니다. 200페이지에서 단어 하나를 찾는 일이 다시 몇 초면 끝나는 일이 됩니다.',
      },
    ],
    change: {
      heading: '왜 무료인지, 그리고 왜 계속 무료인지',
      body: '온라인 PDF 도구는 파일을 자신들의 서버로 보냅니다. 그 계산에는 비용이 들기 때문에 하루에 처리할 수 있는 파일 수 제한, 워터마크, 만들어야 하는 계정, 마지막의 구독 같은 방식으로 이를 제한합니다. VellumPDF는 계산을 사용자의 기기에서 합니다. 비용을 대야 할 서버가 없으니 제한할 것도 없습니다: 할당량도, 계정도, 워터마크도 없습니다. 그리고 문서가 어디로도 가지 않으므로 나중에 이곳에서든 다른 곳에서든 지울 것도 남지 않습니다.',
    },
    gestesEyebrow: '유용한 여섯 가지 작업',
    gestesTitle: '실제로 하게 될 일.',
    gestes: [
      {
        title: '너무 큰 PDF 제출하기',
        body: '플랫폼의 제한 이하가 될 때까지 원하는 화질 수준으로 제출물의 용량을 줄이세요.',
      },
      {
        title: '논문과 첨부 서류 병합하기',
        body: '제출하기 전에 여러 문서를 정한 순서대로 하나의 파일로 모으세요.',
      },
      {
        title: '스캔한 강의 자료를 검색 가능하게 만들기',
        body: '복사본의 텍스트를 인식하여 마침내 검색이 되는 PDF를 만드세요.',
      },
      {
        title: '요약 카드를 위한 텍스트 가져오기',
        body: '논문이나 한 장의 텍스트를 추출하여 인용하거나, 다시 쓰거나, 필기에 넣으세요.',
      },
      {
        title: '세미나 전에 논문에 주석 달기',
        body: '강조하고, 여백에 쓰고, 그리세요. 아무것도 설치하지 않아도 의견이 문서에 남습니다.',
      },
      {
        title: '적게 들이고 인쇄하기',
        body: '강의 자료를 인쇄하기 전에 한 장에 두 페이지 또는 네 페이지를 배치하세요. 인쇄 할당량이 더 오래갑니다.',
      },
    ],
    notDo: {
      heading: 'VellumPDF가 하지 않는 일',
      body: 'VellumPDF는 대신 글을 써 주지 않고, 맞춤법을 고쳐 주지 않으며, 표절을 감지하지 않습니다. 온라인 공간에 아무것도 동기화하지 않습니다. 결과를 내려받지 않고 탭을 닫으면 결과가 사라집니다. 로컬 처리의 대가이며, 바로 그 덕분에 다른 사람의 서버에 작업물 사본이 남지 않습니다.',
    },
    final: {
      badge: '공유하기',
      title: '가장 좋은 입소문은 마감 전날 밤에 생깁니다.',
      body: 'VellumPDF가 곤란한 상황에서 도움이 되었다면, 같은 반 친구들이나 학생회에 알려 주시는 것이 가장 큰 도움입니다. 이 사이트는 모두에게 무료이며 앞으로도 그렇습니다. 만들어야 하는 계정도, 설치할 앱도, 도구를 잠금 해제하는 유료 버전도 없습니다.',
      ctaPrimary: '모든 도구 보기',
      ctaSecondary: '어떻게 가능한가',
    },
    mesh: {
      pre: 'VellumPDF 자세히 보기:',
      privacyLabel: '개인정보 보호 페이지',
      mid: '또는 사례:',
      otherLabel: '학교와 교사',
    },
  },
  ru: {
    eyebrow: 'Для студентов',
    title: 'Сдача работы в полночь не должна зависеть от сервера.',
    intro:
      'Бесплатные инструменты для PDF: без аккаунта, без суточной квоты и без водяных знаков. Они работают в вашем браузере: ваша дипломная работа, ваши конспекты и ваш договор о стажировке остаются на вашем компьютере.',
    momentsEyebrow: 'Три вечера перед сдачей',
    momentsTitle: 'Моменты, когда что-то не получается.',
    moments: [
      {
        title: 'Платформа отклоняет ваш файл',
        body: 'Загрузка ограничивает размер файлов, а ваш PDF весит на два мегабайта больше. Сожмите его до выбранного вами уровня качества — без очереди и без регистрации.',
      },
      {
        title: 'Приложения, которые нужно собрать накануне',
        body: 'Работа, приложения к ней, отсканированная справка: объедините всё в нужном порядке, пронумеруйте страницы и сдайте один аккуратный документ.',
      },
      {
        title: 'Отсканированный конспект, по которому нельзя искать',
        body: 'Распознавание текста превращает фотокопию в PDF с возможностью поиска. Найти слово среди двухсот страниц снова дело нескольких секунд.',
      },
    ],
    change: {
      heading: 'Почему это бесплатно и почему так останется',
      body: 'Онлайн-сервисы для PDF отправляют ваши файлы на свои серверы: эти вычисления стоят им денег, поэтому они их нормируют — несколько файлов в день, водяной знак, аккаунт, который нужно создать, и в конце подписка. VellumPDF выполняет вычисления на вашем устройстве. Нет сервера, который нужно оплачивать, а значит, нечего нормировать: ни квоты, ни аккаунта, ни водяного знака. А поскольку ваш документ никуда не уходит, потом нечего удалять — ни у нас, ни где-либо ещё.',
    },
    gestesEyebrow: 'Шесть полезных действий',
    gestesTitle: 'Что вы будете делать на самом деле.',
    gestes: [
      {
        title: 'Уместить слишком тяжёлый PDF',
        body: 'Уменьшите размер работы, выбрав нужный уровень качества, пока не уложитесь в лимит платформы.',
      },
      {
        title: 'Собрать работу и приложения',
        body: 'Объедините несколько документов в один файл в порядке, который вы определите, прежде чем загрузить его.',
      },
      {
        title: 'Сделать отсканированный конспект доступным для поиска',
        body: 'Распознайте текст фотокопии и получите PDF, в котором наконец работает поиск.',
      },
      {
        title: 'Достать текст для ваших карточек',
        body: 'Извлеките текст статьи или главы, чтобы процитировать его, переформулировать или перенести в свои заметки.',
      },
      {
        title: 'Сделать пометки в статье перед семинаром',
        body: 'Выделяйте, пишите на полях, рисуйте: ваши замечания остаются на документе, без установки программ.',
      },
      {
        title: 'Печатать дешевле',
        body: 'Размещайте по две или по четыре страницы на листе перед печатью конспекта: карта для печати прослужит дольше.',
      },
    ],
    notDo: {
      heading: 'Чего VellumPDF не делает',
      body: 'VellumPDF ничего не пишет за вас, не исправляет вашу орфографию и не выявляет плагиат. Он ничего не синхронизирует в онлайн-пространстве: если закрыть вкладку, не скачав результат, он будет потерян. Это оборотная сторона локальной обработки — и именно это гарантирует, что никакая копия вашей работы не лежит на чужом сервере.',
    },
    final: {
      badge: 'Расскажите другим',
      title: 'Лучшее сарафанное радио работает накануне сдачи.',
      body: 'Если VellumPDF выручил вас в трудную минуту, самое полезное — рассказать о нём на вашем курсе или в студенческом объединении. Сайт бесплатен для всех и останется таким: не нужно создавать аккаунт, устанавливать приложение, и нет платной версии, которая открывает какой-то инструмент.',
      ctaPrimary: 'Посмотреть все инструменты',
      ctaSecondary: 'Как это возможно',
    },
    mesh: {
      pre: 'VellumPDF подробнее: посмотрите нашу',
      privacyLabel: 'страницу «Конфиденциальность»',
      mid: ', или случай',
      otherLabel: 'школ и преподавателей',
    },
  },
  zh: {
    eyebrow: '面向大学生',
    title: '午夜提交的作业，不该依赖某台服务器。',
    intro:
      '免费的 PDF 工具，无需账号，没有每日配额，没有水印。它们在您的浏览器中运行：您的毕业论文、课堂笔记和实习合同，都留在您自己的电脑上。',
    momentsEyebrow: '三个提交作业的夜晚',
    momentsTitle: '卡住的那些时刻。',
    moments: [
      {
        title: '平台拒收您的文件',
        body: '提交系统限制了文件大小，而您的 PDF 超出了两兆字节。按您选择的质量级别压缩它，无需排队，也无需注册。',
      },
      {
        title: '前一天晚上才要整理的附录',
        body: '一篇论文、它的附录、一份扫描的证明：把它们按想要的顺序合并起来，添加页码，交出一个整洁的文档。',
      },
      {
        title: '扫描的讲义，没法搜索',
        body: '文字识别能把一份复印件变成可搜索的 PDF。在两百页中找到一个词，又变成几秒钟的事。',
      },
    ],
    change: {
      heading: '为什么它免费，又为什么会一直免费',
      body: '在线 PDF 套件会把您的文件发送到它们的服务器：这些计算要花它们的钱，所以它们要限量供应——每天几个文件、一个水印、一个需要创建的账号、最后还有一个订阅。VellumPDF 在您的设备上完成计算。没有服务器需要出钱，也就没有什么需要限量：没有配额，没有账号，没有水印。而且因为您的文档哪里也不去，之后也没有什么需要删除，不管是在我们这里，还是在别处。',
    },
    gestesEyebrow: '六项实用操作',
    gestesTitle: '您真正会做的事。',
    gestes: [
      {
        title: '让过大的 PDF 能够提交',
        body: '按您选择的质量级别缩小作业的体积，直到低于平台的限制。',
      },
      {
        title: '合并论文和附录',
        body: '在提交之前，按您决定的顺序，把多个文档合并为一个文件。',
      },
      {
        title: '让扫描的课程资料可被搜索',
        body: '识别一份复印件中的文字，得到一个终于可以搜索的 PDF。',
      },
      {
        title: '提取文字做笔记卡片',
        body: '提取一篇文章或一个章节的文字，用来引用、改写，或放进您的笔记。',
      },
      {
        title: '在研讨课之前批注一篇文章',
        body: '高亮、在页边写字、绘图：您的批注留在文档上，无需安装任何软件。',
      },
      {
        title: '打印更省钱',
        body: '在打印讲义之前，每张纸放两页或四页：您的打印卡能用得更久。',
      },
    ],
    notDo: {
      heading: 'VellumPDF 不做的事',
      body: 'VellumPDF 不会替您写任何东西，不会纠正您的拼写，也不会检测抄袭。它不会把任何内容同步到线上空间：如果您没有下载结果就关闭了标签页，结果就丢了。这是本地处理的代价——而这恰恰保证了，您的作业没有任何副本留在别人的服务器上。',
    },
    final: {
      badge: '请传出去',
      title: '最好的口碑，诞生在提交作业的前一天晚上。',
      body: '如果 VellumPDF 帮您摆脱了困境，最有用的做法就是告诉您的同学或学生会。本站对所有人免费，并将一直免费：无需创建账号，无需安装应用，也没有解锁某个工具的付费版本。',
      ctaPrimary: '查看所有工具',
      ctaSecondary: '这是如何做到的',
    },
    mesh: {
      pre: '详细了解 VellumPDF：请看我们的',
      privacyLabel: '隐私页面',
      mid: '，或者了解',
      otherLabel: '学校与教师',
    },
  },
  pl: {
    eyebrow: 'Dla studentów',
    title: 'Oddanie pracy o północy nie powinno zależeć od serwera.',
    intro:
      'Darmowe narzędzia PDF, bez konta, bez dziennego limitu i bez znaku wodnego. Działają w Twojej przeglądarce: Twoja praca dyplomowa, notatki z zajęć i umowa o staż zostają na Twoim komputerze.',
    momentsEyebrow: 'Trzy noce przed oddaniem pracy',
    momentsTitle: 'Chwile, w których wszystko się zacina.',
    moments: [
      {
        title: 'Platforma odrzuca Twój plik',
        body: 'System oddawania prac ogranicza rozmiar plików, a Twój PDF ma dwa megabajty za dużo. Skompresuj go na poziomie jakości, który wybierzesz, bez kolejki i bez rejestracji.',
      },
      {
        title: 'Załączniki do zmontowania w ostatniej chwili',
        body: 'Praca dyplomowa, załączniki, zeskanowane zaświadczenie: połącz wszystko w wybranej kolejności, ponumeruj strony i oddaj jeden czysty dokument.',
      },
      {
        title: 'Zeskanowane materiały, niemożliwe do przeszukania',
        body: 'Rozpoznawanie tekstu zamienia kserokopię w plik PDF z przeszukiwalnym tekstem. Znalezienie słowa w dwustu stronach znów zajmuje sekundy.',
      },
    ],
    change: {
      heading: 'Dlaczego to jest darmowe i dlaczego takie pozostanie',
      body: 'Pakiety PDF online wysyłają Twoje pliki na swoje serwery: te obliczenia kosztują pieniądze, więc je racjonują — kilka plików dziennie, znak wodny, konto do założenia, subskrypcja na koniec. VellumPDF wykonuje obliczenia na Twoim urządzeniu. Nie ma serwera do finansowania, więc nie ma czego racjonować: ani limitu, ani konta, ani znaku wodnego. A ponieważ Twój dokument nigdzie nie trafia, nie zostaje potem nic do usunięcia, ani tutaj, ani gdzie indziej.',
    },
    gestesEyebrow: 'Sześć przydatnych czynności',
    gestesTitle: 'Co naprawdę zrobisz.',
    gestes: [
      {
        title: 'Przepuścić zbyt ciężki plik PDF',
        body: 'Zmniejsz wagę oddawanej pracy na poziomie jakości, który wybierzesz, aż zmieści się poniżej limitu platformy.',
      },
      {
        title: 'Połączyć pracę dyplomową i załączniki',
        body: 'Zbierz kilka dokumentów w jeden plik, w wybranej przez Ciebie kolejności, przed wysłaniem.',
      },
      {
        title: 'Uczynić zeskanowane materiały przeszukiwalnymi',
        body: 'Rozpoznaj tekst z kserokopii i uzyskaj plik PDF, w którym wyszukiwanie wreszcie działa.',
      },
      {
        title: 'Odzyskać tekst do swoich notatek',
        body: 'Wyodrębnij tekst artykułu lub rozdziału, aby go zacytować, przeformułować lub włączyć do swoich notatek.',
      },
      {
        title: 'Zrobić notatki na artykule przed seminarium',
        body: 'Zakreśl, napisz na marginesie, narysuj: Twoje uwagi zostają w dokumencie, bez instalowania czegokolwiek.',
      },
      {
        title: 'Drukować taniej',
        body: 'Umieść dwie lub cztery strony na arkuszu przed wydrukowaniem materiałów: limit wydruku starczy na dłużej.',
      },
    ],
    notDo: {
      heading: 'Czego VellumPDF nie robi',
      body: 'VellumPDF niczego za Ciebie nie pisze, nie poprawia Twojej ortografii i nie wykrywa plagiatu. Niczego nie synchronizuje w przestrzeni online: jeśli zamkniesz kartę bez pobrania wyniku, przepada on. To jest cena lokalnego przetwarzania — i to właśnie ona gwarantuje, że żadna kopia Twojej pracy nie trafi na czyjś serwer.',
    },
    final: {
      badge: 'Do udostępnienia',
      title: 'Najlepsza poczta pantoflowa rodzi się w noc przed oddaniem pracy.',
      body: 'Jeśli VellumPDF pomógł Ci wybrnąć z tarapatów, najbardziej przydatne jest opowiedzieć o tym swojej grupie albo swojemu samorządowi studenckiemu. Strona jest darmowa dla wszystkich i taka pozostanie: żadnego konta do założenia, żadnej aplikacji do zainstalowania, żadnej płatnej wersji odblokowującej narzędzie.',
      ctaPrimary: 'Zobacz wszystkie narzędzia',
      ctaSecondary: 'Jak to możliwe',
    },
    mesh: {
      pre: 'VellumPDF w szczegółach: zobacz naszą',
      privacyLabel: 'stronę o prywatności',
      mid: ', albo przypadek',
      otherLabel: 'szkół i nauczycieli',
    },
  },
  tr: {
    eyebrow: 'Öğrenciler için',
    title: 'Gece yarısı teslimi bir sunucuya bağlı olmamalı.',
    intro:
      'Hesap gerektirmeyen, günlük kota olmayan ve filigransız ücretsiz PDF araçları. Tarayıcınızda çalışırlar: tezinizi, ders notlarınızı ve staj sözleşmenizi bilgisayarınızda tutarlar.',
    momentsEyebrow: 'Üç teslim gecesi',
    momentsTitle: 'Her şeyin durduğu anlar.',
    moments: [
      {
        title: 'Platform dosyanızı reddediyor',
        body: 'Teslim sistemi dosya boyutunu sınırlıyor ve PDF’iniz iki megabayt fazla. Seçtiğiniz kalite düzeyinde sıkıştırın, sıra beklemeden veya kayıt olmadan.',
      },
      {
        title: 'Son dakikada birleştirilecek ekler',
        body: 'Bir tez, ekler, taranmış bir belge: hepsini istediğiniz sırayla birleştirin, sayfaları numaralandırın ve tek, temiz bir belge teslim edin.',
      },
      {
        title: 'Taranmış ders notları, aranamaz durumda',
        body: 'Metin tanıma, bir fotokopiyi aranabilir metinli bir PDF’e dönüştürür. İki yüz sayfada bir kelimeyi bulmak yeniden saniyeler meselesi olur.',
      },
    ],
    change: {
      heading: 'Neden ücretsiz, ve neden öyle kalıyor',
      body: 'Çevrimiçi PDF paketleri dosyalarınızı kendi sunucularına gönderir: bu hesaplama para mal olur, bu yüzden onu kısıtlarlar — günde birkaç dosya, bir filigran, oluşturulacak bir hesap, sonunda bir abonelik. VellumPDF hesaplamayı cihazınızda yapar. Finanse edilecek bir sunucu yoktur, dolayısıyla kısıtlanacak hiçbir şey yoktur: ne kota, ne hesap, ne filigran. Ve belgeniz hiçbir yere gitmediği için, sonradan silinecek hiçbir şey de kalmaz, ne burada ne başka bir yerde.',
    },
    gestesEyebrow: 'Altı yararlı işlem',
    gestesTitle: 'Gerçekte ne yapacaksınız.',
    gestes: [
      {
        title: 'Çok ağır bir PDF’i sınırın altına indirin',
        body: 'Seçtiğiniz kalite düzeyinde bir teslimin ağırlığını, platformun sınırının altına inene kadar küçültün.',
      },
      {
        title: 'Tezi ve ekleri birleştirin',
        body: 'Göndermeden önce, birden çok belgeyi kendi belirlediğiniz sırayla tek bir dosyada birleştirin.',
      },
      {
        title: 'Taranmış ders notlarını aranabilir yapın',
        body: 'Bir fotokopinin metnini tanıyın ve aramanın nihayet çalıştığı bir PDF elde edin.',
      },
      {
        title: 'Notlarınız için metni kurtarın',
        body: 'Bir makaleden veya bölümden metni çıkarın, alıntılamak, yeniden ifade etmek veya notlarınıza eklemek için.',
      },
      {
        title: 'Seminerden önce bir makaleyi notlandırın',
        body: 'Vurgulayın, kenar boşluğuna yazın, çizin: gözlemleriniz hiçbir şey kurmadan belgede kalır.',
      },
      {
        title: 'Daha az harcayarak yazdırın',
        body: 'Ders notlarını yazdırmadan önce yaprak başına iki veya dört sayfa yerleştirin: baskı kotanız daha uzun sürer.',
      },
    ],
    notDo: {
      heading: 'VellumPDF’in yapmadığı şey',
      body: 'VellumPDF sizin yerinize hiçbir şey yazmaz, yazım hatalarınızı düzeltmez ve intihal tespiti yapmaz. Çevrimiçi bir alanda hiçbir şeyi senkronize etmez: sonucu indirmeden sekmeyi kapatırsanız, kaybolur. Bu, yerel işlemenin karşılığıdır — ve çalışmanızın hiçbir kopyasının başkasının sunucusunda kalmadığını garanti eden de tam olarak budur.',
    },
    final: {
      badge: 'Paylaşılacak',
      title: 'En iyi ağızdan ağıza tavsiye, bir teslimin arifesinde doğar.',
      body: 'VellumPDF sizi bir sıkıntıdan kurtardıysa, en yararlısı bunu sınıfınıza veya öğrenci merkezinize anlatmaktır. Site herkes için ücretsizdir ve öyle kalacaktır: oluşturulacak hesap yok, kurulacak uygulama yok, bir aracın kilidini açan ücretli bir sürüm yok.',
      ctaPrimary: 'Tüm araçlara bak',
      ctaSecondary: 'Bu nasıl mümkün',
    },
    mesh: {
      pre: 'Daha fazla bilgi için',
      privacyLabel: 'gizlilik sayfamıza',
      mid: ' veya',
      otherLabel: 'okullar ve öğretmenler sayfasına bakın',
    },
  },
  id: {
    eyebrow: 'Untuk mahasiswa',
    title: 'Pengumpulan tengah malam seharusnya tidak bergantung pada server.',
    intro:
      'Alat PDF gratis, tanpa akun, tanpa kuota harian, dan tanpa tanda air. Alat ini berjalan di peramban Anda: skripsi Anda, catatan kuliah Anda, dan kontrak magang Anda tetap berada di komputer Anda.',
    momentsEyebrow: 'Tiga malam pengumpulan tugas',
    momentsTitle: 'Momen ketika semuanya macet.',
    moments: [
      {
        title: 'Platform menolak berkas Anda',
        body: 'Sistem pengumpulan membatasi ukuran berkas dan PDF Anda kelebihan dua megabita. Kompresi pada tingkat kualitas pilihan Anda, tanpa antrean maupun pendaftaran.',
      },
      {
        title: 'Lampiran yang harus disatukan malam sebelumnya',
        body: 'Skripsi, lampiran, bukti hasil pindai: gabungkan semuanya sesuai urutan yang Anda inginkan, beri nomor halaman, dan serahkan satu dokumen yang rapi.',
      },
      {
        title: 'Diktat hasil pindai, mustahil dicari',
        body: 'Pengenalan teks mengubah fotokopi menjadi PDF dengan teks yang dapat dicari. Menemukan satu kata di antara dua ratus halaman kembali menjadi soal beberapa detik.',
      },
    ],
    change: {
      heading: 'Mengapa gratis, dan mengapa tetap gratis',
      body: 'Paket PDF daring mengirim berkas Anda ke server mereka: perhitungan itu memerlukan biaya, sehingga mereka membatasinya — sedikit berkas per hari, tanda air, akun yang harus dibuat, langganan di akhir. VellumPDF melakukan perhitungan di perangkat Anda. Tidak ada server yang perlu dibiayai, sehingga tidak ada yang perlu dibatasi: tanpa kuota, tanpa akun, tanpa tanda air. Dan karena dokumen Anda tidak pergi ke mana pun, tidak ada yang tersisa untuk dihapus setelahnya, baik di sini maupun di tempat lain.',
    },
    gestesEyebrow: 'Enam tindakan yang berguna',
    gestesTitle: 'Apa yang akan benar-benar Anda lakukan.',
    gestes: [
      {
        title: 'Mengatasi PDF yang terlalu besar',
        body: 'Kurangi ukuran pengumpulan pada tingkat kualitas pilihan Anda, hingga berada di bawah batas platform.',
      },
      {
        title: 'Menggabungkan skripsi dan lampiran',
        body: 'Satukan beberapa dokumen menjadi satu berkas, sesuai urutan yang Anda tentukan, sebelum mengirimkannya.',
      },
      {
        title: 'Membuat diktat hasil pindai dapat dicari',
        body: 'Kenali teks dari sebuah fotokopi dan dapatkan PDF yang pencariannya akhirnya berfungsi.',
      },
      {
        title: 'Mengambil teks untuk catatan Anda',
        body: 'Ekstrak teks dari sebuah artikel atau bab untuk dikutip, disusun ulang, atau dimasukkan ke dalam catatan Anda.',
      },
      {
        title: 'Memberi anotasi pada artikel sebelum seminar',
        body: 'Sorot, tulis di margin, gambar: catatan Anda tetap berada di dalam dokumen, tanpa perlu memasang apa pun.',
      },
      {
        title: 'Mencetak dengan biaya lebih murah',
        body: 'Tempatkan dua atau empat halaman per lembar sebelum mencetak diktat: kuota cetak Anda bertahan lebih lama.',
      },
    ],
    notDo: {
      heading: 'Apa yang tidak dilakukan VellumPDF',
      body: 'VellumPDF tidak menulis apa pun untuk Anda, tidak memperbaiki ejaan Anda, dan tidak mendeteksi plagiarisme. Alat ini tidak menyinkronkan apa pun ke ruang daring: jika Anda menutup tab tanpa mengunduh hasilnya, hasil itu hilang. Itulah konsekuensi dari pemrosesan lokal — dan justru itulah yang menjamin tidak ada salinan tugas Anda yang tertinggal di server milik orang lain.',
    },
    final: {
      badge: 'Untuk dibagikan',
      title: 'Rekomendasi dari mulut ke mulut terbaik lahir malam sebelum pengumpulan tugas.',
      body: 'Jika VellumPDF membantu Anda keluar dari kesulitan, yang paling berguna adalah menceritakannya kepada teman sekelas atau pusat kemahasiswaan Anda. Situs ini gratis untuk semua orang dan akan tetap begitu: tidak perlu membuat akun, tidak perlu memasang aplikasi, tidak ada versi berbayar yang membuka alat tertentu.',
      ctaPrimary: 'Lihat semua alat',
      ctaSecondary: 'Bagaimana ini bisa terjadi',
    },
    mesh: {
      pre: 'VellumPDF secara rinci: lihat',
      privacyLabel: 'halaman privasi kami',
      mid: ', atau kasus',
      otherLabel: 'sekolah dan guru',
    },
  },
  nl: {
    eyebrow: 'Voor studenten',
    title: 'De inlevering om middernacht zou niet van een server mogen afhangen.',
    intro:
      'Gratis PDF-tools, zonder account, zonder dagelijks quotum en zonder watermerk. Ze draaien in uw browser: uw scriptie, uw collegeaantekeningen en uw stagecontract blijven op uw computer.',
    momentsEyebrow: 'Drie inlevernachten',
    momentsTitle: 'De momenten waarop alles vastloopt.',
    moments: [
      {
        title: 'Het platform weigert uw bestand',
        body: 'Het inleversysteem beperkt de bestandsgrootte en uw PDF is twee megabyte te groot. Comprimeer hem op het kwaliteitsniveau dat u kiest, zonder wachtrij en zonder registratie.',
      },
      {
        title: 'De bijlagen die u op het laatste moment moet samenvoegen',
        body: 'Een scriptie, de bijlagen, een gescand bewijsstuk: voeg alles samen in de volgorde die u wilt, nummer de pagina’s en lever één schoon document in.',
      },
      {
        title: 'Het gescande collegedictaat, onmogelijk te doorzoeken',
        body: 'Tekstherkenning zet een fotokopie om in een PDF met doorzoekbare tekst. Een woord terugvinden in tweehonderd pagina’s is dan weer een kwestie van seconden.',
      },
    ],
    change: {
      heading: 'Waarom het gratis is, en dat blijft',
      body: 'Online-PDF-suites sturen uw bestanden naar hun servers: die rekenkracht kost hen geld, dus rantsoeneren ze die — een paar bestanden per dag, een watermerk, een account dat u moet aanmaken, uiteindelijk een abonnement. VellumPDF rekent op uw eigen apparaat. Er is geen server te financieren, dus niets te rantsoeneren: geen quotum, geen account, geen watermerk. En aangezien uw document nergens naartoe gaat, blijft er ook niets achteraf te wissen, hier niet en elders niet.',
    },
    gestesEyebrow: 'De zes nuttige handelingen',
    gestesTitle: 'Wat u daadwerkelijk gaat doen.',
    gestes: [
      {
        title: 'Een te zware PDF verkleinen',
        body: 'Verminder het gewicht van een inlevering op het kwaliteitsniveau dat u kiest, tot onder de limiet van het platform.',
      },
      {
        title: 'De scriptie en de bijlagen samenvoegen',
        body: 'Voeg meerdere documenten samen tot één bestand, in de volgorde die u kiest, vóór het versturen.',
      },
      {
        title: 'Een gescand collegedictaat doorzoekbaar maken',
        body: 'Herken de tekst van een fotokopie en verkrijg een PDF waarin zoeken eindelijk werkt.',
      },
      {
        title: 'Tekst overnemen voor uw aantekeningen',
        body: 'Haal de tekst uit een artikel of een hoofdstuk om te citeren, te herformuleren of in uw aantekeningen te verwerken.',
      },
      {
        title: 'Een artikel annoteren vóór het werkcollege',
        body: 'Markeer, schrijf in de kantlijn, teken: uw opmerkingen blijven in het document, zonder iets te installeren.',
      },
      {
        title: 'Goedkoper afdrukken',
        body: 'Zet twee of vier pagina’s per blad vóór het afdrukken van het dictaat: uw afdrukquotum gaat langer mee.',
      },
    ],
    notDo: {
      heading: 'Wat VellumPDF niet doet',
      body: 'VellumPDF schrijft niets in uw plaats, corrigeert uw spelling niet en detecteert geen plagiaat. Het synchroniseert niets naar een online ruimte: sluit u het tabblad zonder het resultaat te downloaden, dan gaat het verloren. Dat is de keerzijde van lokale verwerking — en precies wat garandeert dat geen enkele kopie van uw werk op de server van iemand anders blijft staan.',
    },
    final: {
      badge: 'Om te delen',
      title: 'De beste mond-tot-mondreclame ontstaat de avond vóór een inlevering.',
      body: 'Als VellumPDF u uit de nood heeft geholpen, is het nuttigste wat u kunt doen het aan uw jaargenoten of uw studentenvereniging vertellen. De site is voor iedereen gratis en blijft dat: geen account om aan te maken, geen app om te installeren, geen betaalde versie die een tool ontgrendelt.',
      ctaPrimary: 'Bekijk alle tools',
      ctaSecondary: 'Hoe dat mogelijk is',
    },
    mesh: {
      pre: 'VellumPDF in detail: bekijk onze',
      privacyLabel: 'privacypagina',
      mid: ', of het geval van',
      otherLabel: 'scholen en docenten',
    },
  },
  vi: {
    eyebrow: 'Dành cho sinh viên',
    title: 'Hạn nộp bài lúc nửa đêm không nên phụ thuộc vào một máy chủ.',
    intro:
      'Các công cụ PDF miễn phí, không cần tài khoản, không giới hạn số lượt mỗi ngày và không có hình mờ. Chúng chạy ngay trong trình duyệt của bạn: khóa luận, ghi chú bài giảng và hợp đồng thực tập của bạn vẫn nằm trên máy tính của bạn.',
    momentsEyebrow: 'Ba đêm trước hạn nộp',
    momentsTitle: 'Những lúc mọi thứ bế tắc.',
    moments: [
      {
        title: 'Nền tảng từ chối tệp của bạn',
        body: 'Hệ thống nộp bài giới hạn dung lượng tệp và tệp PDF của bạn nặng hơn hai megabyte so với mức cho phép. Hãy nén nó ở mức chất lượng bạn chọn, không cần xếp hàng chờ cũng không cần đăng ký.',
      },
      {
        title: 'Các phụ lục cần gộp lại vào đêm trước',
        body: 'Một khóa luận, các phụ lục của nó, một giấy chứng nhận đã scan: gộp tất cả theo đúng thứ tự mong muốn, đánh số trang, và nộp một tài liệu duy nhất, gọn gàng.',
      },
      {
        title: 'Tài liệu scan không thể tìm kiếm được',
        body: 'Tính năng nhận diện văn bản biến một bản photocopy thành một tệp PDF có thể tìm kiếm được. Tìm lại một từ trong hai trăm trang chỉ còn mất vài giây.',
      },
    ],
    change: {
      heading: 'Vì sao miễn phí, và vì sao vẫn sẽ luôn miễn phí',
      body: 'Các bộ công cụ PDF trực tuyến gửi tệp của bạn lên máy chủ của họ: việc tính toán đó tốn tiền của họ, nên họ giới hạn nó lại — vài tệp mỗi ngày, một hình mờ, một tài khoản phải tạo, rồi cuối cùng là một gói thuê bao. VellumPDF thực hiện việc tính toán ngay trên thiết bị của bạn. Không có máy chủ nào cần tài trợ, nên không có gì phải giới hạn: không giới hạn số lượt, không tài khoản, không hình mờ. Và vì tài liệu của bạn không đi đến đâu cả, nên sau đó cũng không có gì phải xóa, dù ở chỗ chúng tôi hay bất cứ nơi nào khác.',
    },
    gestesEyebrow: 'Sáu thao tác hữu ích',
    gestesTitle: 'Những gì bạn thực sự sẽ làm.',
    gestes: [
      {
        title: 'Giảm dung lượng một tệp PDF quá nặng',
        body: 'Giảm dung lượng bài nộp với mức chất lượng bạn chọn, cho đến khi đạt dưới giới hạn của nền tảng.',
      },
      {
        title: 'Gộp khóa luận và các phụ lục',
        body: 'Gộp nhiều tài liệu thành một tệp duy nhất, theo thứ tự bạn quyết định, trước khi nộp.',
      },
      {
        title: 'Làm cho tài liệu học đã scan có thể tìm kiếm được',
        body: 'Nhận diện văn bản từ một bản photocopy và có được một tệp PDF mà chức năng tìm kiếm cuối cùng cũng hoạt động.',
      },
      {
        title: 'Lấy văn bản để làm tài liệu ghi chú',
        body: 'Trích xuất văn bản của một bài báo hay một chương sách để trích dẫn, diễn đạt lại hoặc đưa vào ghi chú của bạn.',
      },
      {
        title: 'Ghi chú lên một bài báo trước buổi hội thảo',
        body: 'Tô sáng, viết ghi chú bên lề, vẽ hình: các nhận xét của bạn vẫn nằm trên tài liệu, không cần cài đặt phần mềm nào.',
      },
      {
        title: 'In với chi phí thấp hơn',
        body: 'Đặt hai hoặc bốn trang trên một tờ giấy trước khi in tài liệu học: thẻ in của bạn sẽ dùng được lâu hơn.',
      },
    ],
    notDo: {
      heading: 'Những gì VellumPDF không làm',
      body: 'VellumPDF không viết bất cứ điều gì thay bạn, không sửa lỗi chính tả và không phát hiện đạo văn. VellumPDF không đồng bộ hóa gì lên một không gian trực tuyến: nếu bạn đóng tab mà không tải kết quả xuống, nó sẽ mất luôn. Đó là cái giá của việc xử lý cục bộ — và chính điều đó đảm bảo rằng không có bản sao nào của bài làm của bạn còn sót lại trên máy chủ của ai khác.',
    },
    final: {
      badge: 'Nên chia sẻ',
      title: 'Cách truyền miệng hiệu quả nhất diễn ra vào đêm trước hạn nộp bài.',
      body: 'Nếu VellumPDF đã giúp bạn thoát khỏi tình huống khó khăn, điều hữu ích nhất là kể lại cho khóa học của bạn hoặc hội sinh viên của bạn. Trang web này miễn phí cho tất cả mọi người và sẽ luôn như vậy: không cần tạo tài khoản, không cần cài đặt ứng dụng, không có phiên bản trả phí nào để mở khóa một công cụ.',
      ctaPrimary: 'Xem tất cả công cụ',
      ctaSecondary: 'Vì sao điều này khả thi',
    },
    mesh: {
      pre: 'VellumPDF chi tiết hơn: xem',
      privacyLabel: 'trang Quyền riêng tư',
      mid: ', hoặc trường hợp của',
      otherLabel: 'trường học và giáo viên',
    },
  },
}
