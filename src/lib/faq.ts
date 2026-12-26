/**
 * Questions fréquentes, dans les trois langues.
 *
 * Sorties de la page pour servir deux fois : la page les affiche, et le script
 * de prérendu en tire le balisage FAQPage. Sans ce balisage, ces réponses
 * n'existent que dans le JavaScript — invisibles pour les résultats enrichis
 * de Google comme pour les moteurs génératifs, alors que ce sont exactement
 * les questions que se posent les gens avant d'essayer VellumPDF.
 *
 * Ce fichier ne contient donc aucun JSX : Node doit pouvoir l'importer tel
 * quel au moment du build.
 */
import type { Lang } from './i18n.ts'

export interface FaqItem {
  q: string
  a: string
}

export interface FaqCopy {
  eyebrow: string
  title: string
  items: FaqItem[]
}

export const FAQ_COPY: Record<Lang, FaqCopy> = {
  fr: {
    eyebrow: 'Questions fréquentes',
    title: 'Tout ce que vous vous demandez.',
    items: [
      {
        q: 'Mes fichiers sont-ils envoyés sur un serveur ?',
        a: 'Non. VellumPDF fonctionne entièrement dans votre navigateur : vos PDF sont lus, transformés et sauvegardés sur votre propre appareil, sans jamais transiter par un serveur. Vous pouvez le vérifier vous-même en ouvrant l’onglet « Réseau » des outils de développement de votre navigateur pendant que vous utilisez un outil : aucune requête contenant votre fichier n’en sort.',
      },
      {
        q: 'Est-ce vraiment gratuit ?',
        a: 'Oui, les outils de la suite sont gratuits, sans limite de fichiers et sans compte à créer, et ils le resteront. C’est possible parce que le traitement se fait sur votre appareil : nous n’avons pas de serveur de calcul à financer pour chaque conversion. Ce que nous facturons est réservé aux organisations tenues au secret professionnel, qui ont besoin d’une attestation écrite et d’une installation sur leur propre réseau — pas d’une fonction débloquée.',
      },
      {
        q: 'Y a-t-il une limite de taille de fichier ?',
        a: 'Il n’existe pas de plafond fixé arbitrairement par VellumPDF. La seule limite réelle est celle de la mémoire disponible sur votre appareil : un ordinateur récent traite sans peine des PDF de plusieurs centaines de mégaoctets, tandis qu’un appareil plus modeste ou un très gros fichier pourra ralentir.',
      },
      {
        q: 'Ça fonctionne hors-ligne ?',
        a: 'Partiellement. Un outil déjà ouvert continue de fonctionner si la connexion tombe, puisque tout le traitement a lieu localement. Ouvrir un nouvel outil ou recharger la page nécessite en revanche un accès au réseau. Pour un véritable usage hors ligne, vous pouvez installer vous-même la version libre, dont le code est public ; la licence VellumPDF Cabinet y ajoute une version préparée pour votre réseau interne et une aide écrite à l’installation.',
      },
      {
        q: 'Quels navigateurs sont pris en charge ?',
        a: 'VellumPDF fonctionne sur les navigateurs modernes à jour : Chrome, Firefox, Safari et Edge, sur ordinateur comme sur mobile. Les versions anciennes ou les navigateurs très minoritaires peuvent manquer de certaines fonctions techniques dont nous avons besoin.',
      },
      {
        q: 'Peut-on convertir un document Word en PDF ?',
        a: 'Oui, avec l’outil Office vers PDF, qui accepte aussi les fichiers Excel et PowerPoint (.docx, .xlsx, .pptx). La mise en page est reconstruite dans votre navigateur à partir du contenu réel du fichier : un courrier, un rapport, une facture ou un tableau sortent très proches de l’original, et le texte reste du vrai texte. Une maquette complexe — colonnes, zones de texte flottantes — peut s’écarter de l’original ; relisez le résultat avant de l’envoyer.',
      },
      {
        q: 'VellumPDF fonctionne-t-il avec des PDF protégés par mot de passe ?',
        a: 'Oui. L’outil Déverrouiller retire le mot de passe et les restrictions d’un PDF auquel vous avez légitimement accès (le mot de passe d’ouverture vous sera demandé s’il en existe un), et l’outil Protéger fait l’inverse : il chiffre votre document en AES-256. Comme tout le reste, ces opérations se déroulent intégralement sur votre appareil.',
      },
      {
        q: 'Le caviardage masque-t-il vraiment le texte ?',
        a: 'Oui, et c’est la différence essentielle avec un rectangle noir dessiné par-dessus, que l’on peut retirer ou dont on peut copier le texte caché. VellumPDF rastérise les pages et supprime le contenu masqué du fichier produit : après caviardage, le texte n’existe plus dans le document, ce que vous pouvez vérifier en tentant une recherche ou un copier-coller. En contrepartie, le document exporté devient une image et son texte n’est plus sélectionnable.',
      },
      {
        q: 'L’OCR envoie-t-il mes scans à un service d’intelligence artificielle ?',
        a: 'Non. Le moteur de reconnaissance de texte s’exécute lui aussi dans votre navigateur, et ses fichiers sont hébergés sur notre propre domaine — aucun service tiers n’est appelé. Seul le moteur lui-même est téléchargé, une seule fois ; votre document, lui, ne quitte jamais votre appareil. C’est précisément ce que la plupart des suites PDF en ligne ne peuvent pas promettre.',
      },
      {
        q: 'Qui est derrière VellumPDF ?',
        a: 'VellumPDF est conçu et développé par un éditeur indépendant établi dans le canton de Genève, sans levée de fonds ni investisseurs à satisfaire. Cette indépendance est ce qui nous permet de garder l’essentiel gratuit et de refuser tout traqueur ou publicité.',
      },
    ],
  },
  de: {
    eyebrow: 'Häufige Fragen',
    title: 'Alles, was Sie sich fragen.',
    items: [
      {
        q: 'Werden meine Dateien an einen Server gesendet?',
        a: 'Nein. VellumPDF funktioniert vollständig in Ihrem Browser: Ihre PDF werden auf Ihrem eigenen Gerät gelesen, bearbeitet und gespeichert, ohne je über einen Server zu laufen. Sie können dies selbst überprüfen, indem Sie während der Nutzung eines Werkzeugs den Reiter «Netzwerk» der Entwicklertools Ihres Browsers öffnen: Es erscheint keine Anfrage, die Ihre Datei enthält.',
      },
      {
        q: 'Ist es wirklich kostenlos?',
        a: 'Ja, die Werkzeuge der Suite sind kostenlos, ohne Dateilimit und ohne Konto — und das bleibt so. Das ist möglich, weil die Bearbeitung auf Ihrem Gerät stattfindet: Wir müssen keinen Rechenserver für jede Konvertierung finanzieren. Was wir in Rechnung stellen, ist Organisationen vorbehalten, die dem Berufsgeheimnis unterliegen und einen schriftlichen Nachweis sowie eine Installation in ihrem eigenen Netzwerk benötigen — keine freigeschaltete Funktion.',
      },
      {
        q: 'Gibt es eine Grenze für die Dateigrösse?',
        a: 'Es gibt keine von VellumPDF willkürlich festgelegte Obergrenze. Die einzige tatsächliche Grenze ist der auf Ihrem Gerät verfügbare Arbeitsspeicher: Ein aktueller Computer verarbeitet PDF von mehreren Hundert Megabyte mühelos, während ein schwächeres Gerät oder eine sehr grosse Datei die Verarbeitung verlangsamen kann.',
      },
      {
        q: 'Funktioniert es offline?',
        a: 'Teilweise. Ein bereits geöffnetes Werkzeug funktioniert weiter, wenn die Verbindung abbricht, da die gesamte Bearbeitung lokal stattfindet. Ein neues Werkzeug zu öffnen oder die Seite neu zu laden, benötigt hingegen einen Netzwerkzugang. Für eine echte Offline-Nutzung können Sie die freie Version, deren Code öffentlich ist, selbst installieren; die Lizenz VellumPDF Cabinet ergänzt sie um eine für Ihr internes Netzwerk vorbereitete Version und eine schriftliche Installationshilfe.',
      },
      {
        q: 'Welche Browser werden unterstützt?',
        a: 'VellumPDF funktioniert auf aktuellen, modernen Browsern: Chrome, Firefox, Safari und Edge, auf Computer wie auf Mobilgerät. Ältere Versionen oder sehr wenig verbreitete Browser verfügen mitunter nicht über bestimmte technische Funktionen, die wir benötigen.',
      },
      {
        q: 'Kann ich ein Word-Dokument in ein PDF umwandeln?',
        a: 'Ja, mit dem Werkzeug «Office in PDF», das auch Excel- und PowerPoint-Dateien annimmt (.docx, .xlsx, .pptx). Das Layout wird in Ihrem Browser aus dem tatsächlichen Inhalt der Datei aufgebaut: Ein Brief, ein Bericht, eine Rechnung oder eine Tabelle kommen dem Original sehr nahe, und der Text bleibt echter Text. Ein komplexes Layout — Spalten, frei schwebende Textfelder — kann vom Original abweichen; prüfen Sie das Ergebnis vor dem Versand.',
      },
      {
        q: 'Funktioniert VellumPDF mit passwortgeschützten PDF?',
        a: 'Ja. Das Werkzeug PDF entsperren entfernt Passwort und Einschränkungen eines PDF, auf das Sie rechtmässig Zugriff haben (das Öffnungspasswort wird bei Bedarf abgefragt), und das Werkzeug PDF schützen bewirkt das Gegenteil: Es verschlüsselt Ihr Dokument mit AES-256. Wie alles andere laufen auch diese Vorgänge vollständig auf Ihrem Gerät ab.',
      },
      {
        q: 'Verbirgt das Schwärzen den Text wirklich?',
        a: 'Ja, und genau das ist der entscheidende Unterschied zu einem schwarzen Rechteck, das lediglich darübergelegt wird: Es lässt sich entfernen, und sein verborgener Text bleibt kopierbar. VellumPDF rastert die Seiten und entfernt den geschwärzten Inhalt aus der erzeugten Datei: Nach dem Schwärzen existiert der Text nicht mehr im Dokument, was Sie mit einer Suche oder einem Kopierversuch selbst prüfen können. Im Gegenzug wird das exportierte Dokument zu einem Bild, und sein Text ist nicht mehr auswählbar.',
      },
      {
        q: 'Sendet die Texterkennung meine Scans an einen KI-Dienst?',
        a: 'Nein. Auch die Texterkennungs-Engine läuft in Ihrem Browser, und ihre Dateien werden auf unserer eigenen Domain gehostet — es wird kein Drittdienst aufgerufen. Nur die Engine selbst wird einmalig heruntergeladen; Ihr Dokument hingegen verlässt nie Ihr Gerät. Genau das können die meisten Online-PDF-Suiten nicht versprechen.',
      },
      {
        q: 'Wer steht hinter VellumPDF?',
        a: 'VellumPDF wird von einem unabhängigen Herausgeber mit Sitz im Kanton Genf konzipiert und entwickelt, ohne Kapitalbeschaffung und ohne Investoren, die zufriedenzustellen wären. Diese Unabhängigkeit ist es, die es uns erlaubt, das Wesentliche kostenlos zu halten und jeden Tracker sowie jede Werbung abzulehnen.',
      },
    ],
  },
  it: {
    eyebrow: 'Domande frequenti',
    title: 'Tutto quello che si è sempre chiesto.',
    items: [
      {
        q: 'I miei file vengono inviati a un server?',
        a: 'No. VellumPDF funziona interamente nel Suo browser: i Suoi PDF vengono letti, trasformati e salvati sul Suo stesso dispositivo, senza mai transitare da un server. Può verificarlo Lei stesso aprendo la scheda «Rete» degli strumenti di sviluppo del Suo browser mentre utilizza uno strumento: non compare alcuna richiesta contenente il Suo file.',
      },
      {
        q: 'È davvero gratuito?',
        a: 'Sì, gli strumenti della suite sono gratuiti, senza limiti di file e senza dover creare un account, e lo resteranno. Ciò è possibile perché il trattamento avviene sul Suo dispositivo: non dobbiamo finanziare un server di calcolo per ogni conversione. Ciò che fatturiamo è riservato alle organizzazioni soggette al segreto professionale, che necessitano di un’attestazione scritta e di un’installazione sulla propria rete — non di una funzione sbloccata.',
      },
      {
        q: 'C’è un limite di dimensione del file?',
        a: 'Non esiste un tetto fissato arbitrariamente da VellumPDF. L’unico limite reale è quello della memoria disponibile sul Suo dispositivo: un computer recente tratta senza difficoltà PDF di diverse centinaia di megabyte, mentre un dispositivo più modesto o un file molto pesante potrebbe rallentare.',
      },
      {
        q: 'Funziona offline?',
        a: 'Parzialmente. Uno strumento già aperto continua a funzionare se la connessione cade, poiché l’intero trattamento avviene localmente. Aprire un nuovo strumento o ricaricare la pagina richiede invece un accesso alla rete. Per un vero utilizzo offline può installare da sé la versione libera, il cui codice è pubblico; la licenza VellumPDF Cabinet vi aggiunge una versione preparata per la Sua rete interna e un aiuto scritto all’installazione.',
      },
      {
        q: 'Quali browser sono supportati?',
        a: 'VellumPDF funziona sui browser moderni aggiornati: Chrome, Firefox, Safari ed Edge, su computer come su dispositivo mobile. Le versioni datate o i browser molto minoritari potrebbero non disporre di alcune funzioni tecniche di cui abbiamo bisogno.',
      },
      {
        q: 'Si può convertire un documento Word in PDF?',
        a: 'Sì, con lo strumento «Office in PDF», che accetta anche file Excel e PowerPoint (.docx, .xlsx, .pptx). L’impaginazione viene ricostruita nel Suo browser a partire dal contenuto reale del file: una lettera, un rapporto, una fattura o una tabella escono molto vicini all’originale, e il testo resta testo vero. Un’impaginazione complessa — colonne, caselle di testo mobili — può scostarsi dall’originale; ricontrolli il risultato prima di inviarlo.',
      },
      {
        q: 'VellumPDF funziona con PDF protetti da password?',
        a: 'Sì. Lo strumento Sbloccare PDF rimuove la password e le restrizioni di un PDF a cui Lei ha legittimamente accesso (Le verrà richiesta la password di apertura, se esistente), mentre lo strumento Proteggere PDF fa l’inverso: cifra il Suo documento con AES-256. Come tutto il resto, queste operazioni si svolgono interamente sul Suo dispositivo.',
      },
      {
        q: 'L’oscuramento nasconde davvero il testo?',
        a: 'Sì, ed è questa la differenza essenziale rispetto a un rettangolo nero disegnato sopra, che si può rimuovere o il cui testo nascosto si può copiare. VellumPDF rasterizza le pagine ed elimina il contenuto oscurato dal file prodotto: dopo l’oscuramento, il testo non esiste più nel documento, cosa che Lei può verificare tentando una ricerca o una copia. In cambio, il documento esportato diventa un’immagine e il suo testo non è più selezionabile.',
      },
      {
        q: 'L’OCR invia le mie scansioni a un servizio di intelligenza artificiale?',
        a: 'No. Anche il motore di riconoscimento del testo viene eseguito nel Suo browser, e i suoi file sono ospitati sul nostro stesso dominio — nessun servizio terzo viene contattato. Solo il motore stesso viene scaricato, una sola volta; il Suo documento, invece, non lascia mai il Suo dispositivo. È esattamente ciò che la maggior parte delle suite PDF online non può promettere.',
      },
      {
        q: 'Chi c’è dietro VellumPDF?',
        a: 'VellumPDF è ideato e sviluppato da un editore indipendente con sede nel Cantone di Ginevra, senza raccolta di capitali né investitori da soddisfare. Questa indipendenza è ciò che ci permette di mantenere gratuito l’essenziale e di rifiutare qualsiasi tracciante o pubblicità.',
      },
    ],
  },
  en: {
    eyebrow: 'Frequently asked questions',
    title: 'Everything you’ve been wondering about.',
    items: [
      {
        q: 'Are my files sent to a server?',
        a: 'No. VellumPDF runs entirely in your browser: your PDFs are read, transformed, and saved on your own device, without ever passing through a server. You can check this yourself by opening the “Network” tab in your browser’s developer tools while using a tool — no request containing your file ever goes out.',
      },
      {
        q: 'Is it really free?',
        a: 'Yes — all the tools in the suite are free, with no file limits and no account required, and they’ll stay that way. That’s possible because processing happens on your device: we don’t have a computing server to fund for every conversion. What we charge for is reserved for organizations bound by professional confidentiality, who need a written processing record and an installation on their own network — not an unlocked feature.',
      },
      {
        q: 'Is there a file size limit?',
        a: 'There’s no cap set arbitrarily by VellumPDF. The only real limit is the memory available on your device: a recent computer handles PDFs of several hundred megabytes without trouble, while a more modest device or a very large file may slow things down.',
      },
      {
        q: 'Does it work offline?',
        a: 'Partly. A tool that is already open keeps working if the connection drops, since all processing happens locally. Opening a new tool or reloading the page does require network access. For genuine offline use, you can install the open-source version yourself; the VellumPDF Cabinet licence adds a version prepared for your internal network and written installation help.',
      },
      {
        q: 'Which browsers are supported?',
        a: 'VellumPDF works on up-to-date modern browsers: Chrome, Firefox, Safari, and Edge, on both desktop and mobile. Older versions or very niche browsers may be missing some of the technical features we rely on.',
      },
      {
        q: 'Can I convert a Word document to PDF?',
        a: 'Yes, with the Office to PDF tool, which also takes Excel and PowerPoint files (.docx, .xlsx, .pptx). The layout is rebuilt in your browser from what the file actually contains: a letter, a report, an invoice or a spreadsheet come out very close to the original, and the text stays real text. A complex layout — columns, floating text boxes — may drift from the original, so check the result before sending it.',
      },
      {
        q: 'Does VellumPDF work with password-protected PDFs?',
        a: 'Yes. The Unlock tool removes the password and restrictions from a PDF you legitimately have access to (you’ll be asked for the opening password if one exists), and the Protect tool does the opposite: it encrypts your document with AES-256. Like everything else, these operations happen entirely on your device.',
      },
      {
        q: 'Does redaction really hide the text?',
        a: 'Yes — and that’s the key difference from a black rectangle drawn on top, which can be removed or whose hidden text can still be copied. VellumPDF rasterizes the pages and strips the masked content out of the resulting file: after redaction, the text no longer exists in the document, which you can verify by trying to search or copy-paste it. The trade-off is that the exported document becomes an image, and its text is no longer selectable.',
      },
      {
        q: 'Does OCR send my scans to an AI service?',
        a: 'No. The text-recognition engine also runs in your browser, and its files are hosted on our own domain — no third-party service is ever called. Only the engine itself is downloaded, just once; your document, meanwhile, never leaves your device. That’s exactly what most online PDF suites can’t promise.',
      },
      {
        q: 'Who’s behind VellumPDF?',
        a: 'VellumPDF is designed and built by an independent publisher based in the canton of Geneva, with no funding round and no investors to satisfy. That independence is what lets us keep the essentials free and turn down every tracker and every ad.',
      },
    ],
  },
  es: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Todo lo que se ha preguntado.',
    items: [
      {
        q: '¿Se envían mis archivos a un servidor?',
        a: 'No. VellumPDF funciona íntegramente en su navegador: sus PDF se leen, transforman y guardan en su propio dispositivo, sin pasar nunca por un servidor. Puede comprobarlo usted mismo abriendo la pestaña «Red» de las herramientas de desarrollo de su navegador mientras usa una herramienta: no sale ninguna solicitud que contenga su archivo.',
      },
      {
        q: '¿Es realmente gratuito?',
        a: 'Sí, las herramientas de la suite son gratuitas, sin límite de archivos ni cuenta que crear, y seguirán siéndolo. Esto es posible porque el procesamiento se realiza en su dispositivo: no tenemos que financiar un servidor de cálculo por cada conversión. Lo que facturamos está reservado a las organizaciones sujetas al secreto profesional, que necesitan una constancia escrita del tratamiento y una instalación en su propia red — no una función desbloqueada.',
      },
      {
        q: '¿Hay un límite de tamaño de archivo?',
        a: 'No existe un tope fijado arbitrariamente por VellumPDF. El único límite real es la memoria disponible en su dispositivo: un equipo reciente procesa sin problema PDF de varios cientos de megabytes, mientras que un dispositivo más modesto o un archivo muy pesado puede ralentizarse.',
      },
      {
        q: '¿Funciona sin conexión?',
        a: 'Parcialmente. Una herramienta ya abierta sigue funcionando si se pierde la conexión, ya que todo el procesamiento ocurre localmente. Abrir una nueva herramienta o recargar la página, en cambio, requiere acceso a la red. Para un uso realmente sin conexión, puede instalar usted mismo la versión libre, cuyo código es público; la licencia VellumPDF Cabinet añade una versión preparada para su red interna y ayuda escrita para la instalación.',
      },
      {
        q: '¿Qué navegadores son compatibles?',
        a: 'VellumPDF funciona en navegadores modernos y actualizados: Chrome, Firefox, Safari y Edge, tanto en computadora como en teléfono. Las versiones antiguas o los navegadores muy minoritarios pueden carecer de algunas funciones técnicas que necesitamos.',
      },
      {
        q: '¿Se puede convertir un documento Word en PDF?',
        a: 'Sí, con la herramienta «Office a PDF», que también acepta archivos Excel y PowerPoint (.docx, .xlsx, .pptx). La maquetación se reconstruye en su navegador a partir del contenido real del archivo: una carta, un informe, una factura o una tabla salen muy parecidos al original, y el texto sigue siendo texto real. Una maquetación compleja — columnas, cuadros de texto flotantes — puede apartarse del original; revise el resultado antes de enviarlo.',
      },
      {
        q: '¿VellumPDF funciona con PDF protegidos por contraseña?',
        a: 'Sí. La herramienta Desbloquear PDF retira la contraseña y las restricciones de un PDF al que usted tiene acceso legítimo (se le pedirá la contraseña de apertura si existe), y la herramienta Proteger PDF hace lo contrario: cifra su documento en AES-256. Como todo lo demás, estas operaciones se realizan íntegramente en su dispositivo.',
      },
      {
        q: '¿La censura oculta de verdad el texto?',
        a: 'Sí, y esa es la diferencia esencial con un rectángulo negro dibujado encima, que se puede retirar o cuyo texto oculto se puede copiar. VellumPDF rasteriza las páginas y elimina el contenido censurado del archivo generado: tras la censura, el texto ya no existe en el documento, algo que puede comprobar intentando una búsqueda o un copiar y pegar. A cambio, el documento exportado se convierte en una imagen y su texto deja de ser seleccionable.',
      },
      {
        q: '¿El OCR envía mis escaneos a un servicio de inteligencia artificial?',
        a: 'No. El motor de reconocimiento de texto también se ejecuta en su navegador, y sus archivos están alojados en nuestro propio dominio — no se llama a ningún servicio externo. Solo el motor en sí se descarga, una única vez; su documento, en cambio, nunca sale de su dispositivo. Es exactamente lo que la mayoría de las suites de PDF en línea no pueden prometer.',
      },
      {
        q: '¿Quién está detrás de VellumPDF?',
        a: 'VellumPDF está diseñado y desarrollado por un editor independiente establecido en el cantón de Ginebra, sin ronda de financiación ni inversores que satisfacer. Esa independencia es lo que nos permite mantener gratis lo esencial y rechazar todo rastreador y toda publicidad.',
      },
    ],
  },
  pt: {
    eyebrow: 'Perguntas frequentes',
    title: 'Tudo o que já nos perguntaram.',
    items: [
      {
        q: 'Os meus arquivos são enviados a um servidor?',
        a: 'Não. O VellumPDF funciona inteiramente no seu navegador: os seus PDF são lidos, transformados e salvos no seu próprio dispositivo, sem nunca passar por um servidor. Você mesmo pode verificar, abrindo a aba «Rede» das ferramentas de desenvolvedor do seu navegador enquanto usa uma ferramenta: nenhuma solicitação contendo o seu arquivo sai.',
      },
      {
        q: 'É realmente gratuito?',
        a: 'Sim, as ferramentas da suíte são gratuitas, sem limite de arquivos nem conta a criar, e continuarão sendo. Isso é possível porque o processamento acontece no seu dispositivo: não precisamos financiar um servidor de cálculo para cada conversão. O que cobramos é reservado às organizações sujeitas ao sigilo profissional, que precisam de um comprovante escrito do tratamento e de uma instalação na própria rede — não de uma função desbloqueada.',
      },
      {
        q: 'Há um limite de tamanho de arquivo?',
        a: 'Não existe um teto fixado arbitrariamente pelo VellumPDF. O único limite real é a memória disponível no seu dispositivo: um computador recente processa sem problema PDF de várias centenas de megabytes, enquanto um dispositivo mais modesto ou um arquivo muito pesado pode ficar lento.',
      },
      {
        q: 'Funciona sem conexão?',
        a: 'Em parte. Uma ferramenta já aberta continua funcionando se a conexão cair, pois todo o processamento acontece localmente. Abrir uma nova ferramenta ou recarregar a página, por outro lado, exige acesso à rede. Para um uso realmente sem conexão, você mesmo pode instalar a versão livre, cujo código é público; a licença VellumPDF Cabinet acrescenta uma versão preparada para a sua rede interna e ajuda escrita para a instalação.',
      },
      {
        q: 'Quais navegadores são compatíveis?',
        a: 'O VellumPDF funciona nos navegadores modernos e atualizados: Chrome, Firefox, Safari e Edge, tanto no computador quanto no celular. Versões antigas ou navegadores muito pouco usados podem não ter algumas funções técnicas de que precisamos.',
      },
      {
        q: 'Dá para converter um documento Word em PDF?',
        a: 'Sim, com a ferramenta «Office para PDF», que também aceita arquivos Excel e PowerPoint (.docx, .xlsx, .pptx). A diagramação é reconstruída no seu navegador a partir do conteúdo real do arquivo: uma carta, um relatório, uma fatura ou uma planilha saem muito parecidos com o original, e o texto continua sendo texto de verdade. Uma diagramação complexa — colunas, caixas de texto flutuantes — pode se afastar do original; revise o resultado antes de enviá-lo.',
      },
      {
        q: 'O VellumPDF funciona com PDF protegidos por senha?',
        a: 'Sim. A ferramenta Desbloquear PDF remove a senha e as restrições de um PDF ao qual você tem acesso legítimo (a senha de abertura será pedida, se houver), e a ferramenta Proteger PDF faz o contrário: criptografa o seu documento em AES-256. Como todo o resto, essas operações acontecem inteiramente no seu dispositivo.',
      },
      {
        q: 'A ocultação esconde de verdade o texto?',
        a: 'Sim, e essa é a diferença essencial em relação a um retângulo preto desenhado por cima, que pode ser removido ou cujo texto escondido pode ser copiado. O VellumPDF rasteriza as páginas e remove o conteúdo ocultado do arquivo gerado: após a ocultação, o texto não existe mais no documento, o que você pode verificar tentando uma pesquisa ou um copiar e colar. Em contrapartida, o documento exportado se torna uma imagem e o texto deixa de ser selecionável.',
      },
      {
        q: 'O OCR envia as minhas digitalizações a um serviço de inteligência artificial?',
        a: 'Não. O motor de reconhecimento de texto também roda no seu navegador, e os arquivos dele ficam hospedados no nosso próprio domínio — nenhum serviço externo é chamado. Só o próprio motor é baixado, uma única vez; o seu documento, por outro lado, nunca sai do seu dispositivo. É exatamente o que a maioria das suítes de PDF on-line não pode prometer.',
      },
      {
        q: 'Quem está por trás do VellumPDF?',
        a: 'O VellumPDF é concebido e desenvolvido por um editor independente estabelecido no cantão de Genebra, sem rodada de financiamento nem investidores a satisfazer. Essa independência é o que nos permite manter o essencial gratuito e recusar qualquer rastreador e qualquer publicidade.',
      },
    ],
  },
  hi: {
    eyebrow: 'अक्सर पूछे जाने वाले प्रश्न',
    title: 'वह सब जो आप सोचते हैं।',
    items: [
      {
        q: 'क्या मेरी फ़ाइलें किसी सर्वर पर भेजी जाती हैं?',
        a: 'नहीं। VellumPDF पूरी तरह आपके ब्राउज़र में चलता है: आपकी PDF आपके अपने डिवाइस पर पढ़ी, बदली और सहेजी जाती हैं, कभी किसी सर्वर से होकर नहीं गुज़रतीं। आप खुद जाँच सकते हैं: कोई टूल इस्तेमाल करते समय अपने ब्राउज़र के डेवलपर टूल का “Network” टैब खोलें: आपकी फ़ाइल वाला कोई अनुरोध वहाँ से बाहर नहीं जाता।',
      },
      {
        q: 'क्या यह सचमुच मुफ़्त है?',
        a: 'हाँ, सूट के टूल मुफ़्त हैं, फ़ाइलों की कोई सीमा नहीं और बनाने को कोई खाता नहीं, और वे मुफ़्त ही रहेंगे। यह इसलिए संभव है क्योंकि प्रोसेसिंग आपके डिवाइस पर होती है: हमें हर रूपांतरण के लिए गणना वाला सर्वर नहीं चलाना पड़ता। हम जिसके लिए शुल्क लेते हैं वह पेशेवर गोपनीयता से बंधे संगठनों के लिए है, जिन्हें लिखित सत्यापन पत्र और अपने नेटवर्क पर इंस्टॉलेशन चाहिए — कोई खोला गया फ़ीचर नहीं।',
      },
      {
        q: 'क्या फ़ाइल के आकार की कोई सीमा है?',
        a: 'VellumPDF की तय की हुई कोई मनमानी सीमा नहीं है। असली सीमा सिर्फ़ आपके डिवाइस की उपलब्ध मेमोरी है: कोई नया कंप्यूटर कई सौ मेगाबाइट की PDF आसानी से प्रोसेस कर लेता है, जबकि कोई कमज़ोर डिवाइस या बहुत बड़ी फ़ाइल धीमी पड़ सकती है।',
      },
      {
        q: 'क्या यह ऑफ़लाइन चलता है?',
        a: 'आंशिक रूप से। जो टूल पहले से खुला है वह कनेक्शन टूटने पर भी चलता रहता है, क्योंकि सारी प्रोसेसिंग स्थानीय है। लेकिन नया टूल खोलने या पृष्ठ दोबारा लोड करने के लिए नेटवर्क चाहिए। सचमुच ऑफ़लाइन इस्तेमाल के लिए आप ओपन-सोर्स संस्करण स्वयं इंस्टॉल कर सकते हैं; VellumPDF Cabinet लाइसेंस इसमें आपके आंतरिक नेटवर्क के लिए तैयार संस्करण और इंस्टॉल करने की लिखित सहायता जोड़ता है।',
      },
      {
        q: 'कौन-से ब्राउज़र समर्थित हैं?',
        a: 'VellumPDF अद्यतन आधुनिक ब्राउज़रों पर चलता है: Chrome, Firefox, Safari और Edge, कंप्यूटर पर भी और मोबाइल पर भी। पुराने संस्करणों या बहुत कम इस्तेमाल होने वाले ब्राउज़रों में कुछ तकनीकी सुविधाएँ नहीं हो सकतीं जिनकी हमें ज़रूरत है।',
      },
      {
        q: 'क्या Word दस्तावेज़ को PDF में बदला जा सकता है?',
        a: 'हाँ, “Office से PDF” टूल से, जो Excel और PowerPoint फ़ाइलें (.docx, .xlsx, .pptx) भी स्वीकार करता है। लेआउट आपके ब्राउज़र में फ़ाइल की असली सामग्री से दोबारा बनाया जाता है: पत्र, रिपोर्ट, बिल या तालिका मूल के बहुत क़रीब निकलते हैं, और टेक्स्ट असली टेक्स्ट ही रहता है। कोई जटिल डिज़ाइन — कॉलम, तैरते टेक्स्ट बॉक्स — मूल से अलग हो सकता है; भेजने से पहले नतीजा दोबारा पढ़ लें।',
      },
      {
        q: 'क्या VellumPDF पासवर्ड से सुरक्षित PDF के साथ काम करता है?',
        a: 'हाँ। “PDF अनलॉक करें” टूल उस PDF का पासवर्ड और पाबंदियाँ हटा देता है जिस तक आपकी वैध पहुँच है (अगर खोलने का पासवर्ड है तो वह आपसे माँगा जाएगा), और “PDF सुरक्षित करें” टूल उलटा करता है: आपके दस्तावेज़ को AES-256 में एन्क्रिप्ट करता है। बाकी सब की तरह, ये क्रियाएँ पूरी तरह आपके डिवाइस पर होती हैं।',
      },
      {
        q: 'क्या रिडैक्शन सचमुच टेक्स्ट छिपाता है?',
        a: 'हाँ, और यही ऊपर से बनाए गए काले आयत से ज़रूरी फ़र्क है, जिसे हटाया जा सकता है या जिसके छिपे टेक्स्ट को कॉपी किया जा सकता है। VellumPDF पृष्ठों को रास्टराइज़ करता है और छिपाई गई सामग्री को बनने वाली फ़ाइल से हटा देता है: रिडैक्शन के बाद टेक्स्ट दस्तावेज़ में रहता ही नहीं, जिसे आप खोज या कॉपी-पेस्ट आज़माकर जाँच सकते हैं। बदले में, एक्सपोर्ट किया गया दस्तावेज़ इमेज बन जाता है और उसका टेक्स्ट चुना नहीं जा सकता।',
      },
      {
        q: 'क्या OCR मेरे स्कैन किसी आर्टिफ़िशियल इंटेलिजेंस सेवा को भेजता है?',
        a: 'नहीं। टेक्स्ट पहचान का इंजन भी आपके ब्राउज़र में चलता है, और उसकी फ़ाइलें हमारे अपने डोमेन पर होस्ट हैं — कोई तीसरे पक्ष की सेवा नहीं बुलाई जाती। सिर्फ़ इंजन खुद, एक ही बार डाउनलोड होता है; आपका दस्तावेज़ आपके डिवाइस से कभी बाहर नहीं जाता। यही वह बात है जिसका वादा ज़्यादातर ऑनलाइन PDF सूट नहीं कर सकते।',
      },
      {
        q: 'VellumPDF के पीछे कौन है?',
        a: 'VellumPDF को जिनेवा कैंटन में स्थित एक स्वतंत्र प्रकाशक ने बनाया और विकसित किया है, बिना किसी फ़ंड जुटाने और बिना ख़ुश करने को निवेशकों के। यही स्वतंत्रता हमें ज़रूरी चीज़ें मुफ़्त रखने और किसी भी ट्रैकर या विज्ञापन को मना करने देती है।',
      },
    ],
  },
  ar: {
    eyebrow: 'أسئلة شائعة',
    title: 'كل ما تتساءل عنه.',
    items: [
      {
        q: 'هل تُرسل ملفاتي إلى خادم؟',
        a: 'لا. يعمل VellumPDF بالكامل داخل متصفحك: تُقرأ ملفات PDF الخاصة بك وتُحوَّل وتُحفظ على جهازك أنت، دون أن تمر عبر أي خادم. ويمكنك التحقق من ذلك بنفسك بفتح علامة تبويب «الشبكة» في أدوات المطوّر بمتصفحك أثناء استخدام أداة: لا يخرج منها أي طلب يحتوي ملفك.',
      },
      {
        q: 'هل هو مجاني فعلًا؟',
        a: 'نعم، أدوات المجموعة مجانية، بلا حد للملفات وبلا حساب يجب إنشاؤه، وستبقى كذلك. وهذا ممكن لأن المعالجة تجري على جهازك: فليس لدينا خادم حسابات يلزم تمويله لكل عملية تحويل. وما نفوتره مخصص للجهات الملزمة بالسر المهني، التي تحتاج إلى شهادة مكتوبة وإلى تثبيت على شبكتها الخاصة — لا إلى ميزة تُفتح.',
      },
      {
        q: 'هل هناك حد لحجم الملف؟',
        a: 'لا يوجد سقف يحدده VellumPDF اعتباطيًا. والحد الحقيقي الوحيد هو الذاكرة المتاحة على جهازك: فالحاسوب الحديث يعالج بسهولة ملفات PDF بمئات الميغابايتات، أما الجهاز الأكثر تواضعًا أو الملف الضخم جدًا فقد يبطؤ.',
      },
      {
        q: 'هل يعمل دون اتصال بالإنترنت؟',
        a: 'جزئيًا. فالأداة المفتوحة بالفعل تواصل العمل إذا انقطع الاتصال، لأن كل المعالجة تجري محليًا. أما فتح أداة جديدة أو إعادة تحميل الصفحة فيتطلب الوصول إلى الشبكة. وللاستخدام الفعلي دون اتصال، يمكنك تثبيت النسخة المفتوحة المصدر بنفسك؛ ويضيف ترخيص VellumPDF Cabinet نسخة مُعدّة لشبكتك الداخلية ومساعدة مكتوبة على التثبيت.',
      },
      {
        q: 'ما المتصفحات المدعومة؟',
        a: 'يعمل VellumPDF على المتصفحات الحديثة المحدّثة: Chrome وFirefox وSafari وEdge، على الحاسوب كما على الهاتف المحمول. أما الإصدارات القديمة أو المتصفحات قليلة الانتشار جدًا فقد تفتقر إلى بعض الميزات التقنية التي نحتاج إليها.',
      },
      {
        q: 'هل يمكن تحويل مستند Word إلى PDF؟',
        a: 'نعم، بأداة Office إلى PDF، التي تقبل أيضًا ملفات Excel وPowerPoint (.docx و.xlsx و.pptx). يُعاد بناء التنسيق في متصفحك انطلاقًا من المحتوى الفعلي للملف: فالرسالة أو التقرير أو الفاتورة أو الجدول تخرج قريبة جدًا من الأصل، ويبقى النص نصًا حقيقيًا. أما التصميم المعقّد — الأعمدة ومربعات النص العائمة — فقد يبتعد عن الأصل؛ فراجع النتيجة قبل إرسالها.',
      },
      {
        q: 'هل يعمل VellumPDF مع ملفات PDF المحمية بكلمة مرور؟',
        a: 'نعم. تزيل أداة إزالة كلمة المرور كلمة المرور والقيود عن ملف PDF يحق لك الوصول إليه (وستُطلب منك كلمة مرور الفتح إن وُجدت)، وتفعل أداة الحماية العكس: فهي تشفّر مستندك بمعيار AES-256. وكما هو الحال مع كل شيء آخر، تجري هذه العمليات بالكامل على جهازك.',
      },
      {
        q: 'هل يخفي التسويد النص فعلًا؟',
        a: 'نعم، وهذا هو الفرق الجوهري عن مستطيل أسود مرسوم فوق النص، يمكن إزالته أو نسخ النص المخفي تحته. فيحوّل VellumPDF الصفحات إلى صور نقطية ويحذف المحتوى المخفي من الملف الناتج: فبعد التسويد لا يعود النص موجودًا في المستند، وهذا ما يمكنك التحقق منه بمحاولة بحث أو نسخ ولصق. وفي المقابل، يصبح المستند المصدَّر صورة ولا يبقى نصه قابلًا للتحديد.',
      },
      {
        q: 'هل يرسل OCR مسوحاتي الضوئية إلى خدمة ذكاء اصطناعي؟',
        a: 'لا. يعمل محرك التعرّف على النص هو أيضًا داخل متصفحك، وملفاته مستضافة على نطاقنا الخاص — فلا يُستدعى أي طرف ثالث. وما يُنزَّل هو المحرك نفسه فقط، مرة واحدة؛ أما مستندك فلا يغادر جهازك أبدًا. وهذا بالضبط ما لا تستطيع معظم حزم PDF عبر الإنترنت أن تعد به.',
      },
      {
        q: 'من يقف وراء VellumPDF؟',
        a: 'صمّم VellumPDF وطوّره ناشر مستقل مقيم في كانتون جنيف، دون جمع تمويل ولا مستثمرين يجب إرضاؤهم. وهذا الاستقلال هو ما يتيح لنا إبقاء الأساس مجانيًا ورفض أي متتبع أو إعلان.',
      },
    ],
  },
  th: {
    eyebrow: 'คำถามที่พบบ่อย',
    title: 'ทุกอย่างที่คุณอยากรู้',
    items: [
      {
        q: 'ไฟล์ของฉันถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ VellumPDF ทำงานทั้งหมดในเบราว์เซอร์ของคุณ PDF ของคุณถูกอ่าน แปลง และบันทึกบนอุปกรณ์ของคุณเอง โดยไม่ผ่านเซิร์ฟเวอร์ใดเลย คุณตรวจสอบได้ด้วยตนเองโดยเปิดแท็บ “Network” ในเครื่องมือสำหรับนักพัฒนาของเบราว์เซอร์ขณะใช้เครื่องมือ จะไม่มีคำขอใดที่มีไฟล์ของคุณออกไป',
      },
      {
        q: 'ฟรีจริงหรือ',
        a: 'จริง เครื่องมือในชุดนี้ใช้ฟรี ไม่จำกัดจำนวนไฟล์ ไม่ต้องสร้างบัญชี และจะเป็นเช่นนี้ต่อไป ที่ทำได้เพราะการประมวลผลเกิดขึ้นบนอุปกรณ์ของคุณ เราไม่มีเซิร์ฟเวอร์ประมวลผลที่ต้องจ่ายค่าใช้จ่ายสำหรับการแปลงแต่ละครั้ง สิ่งที่เราเรียกเก็บเงินสงวนไว้สำหรับองค์กรที่ต้องรักษาความลับทางวิชาชีพ ซึ่งต้องการใบรับรองเป็นลายลักษณ์อักษรและการติดตั้งบนเครือข่ายของตนเอง ไม่ใช่ฟังก์ชันที่ถูกล็อกไว้',
      },
      {
        q: 'มีขีดจำกัดขนาดไฟล์หรือไม่',
        a: 'VellumPDF ไม่ได้กำหนดเพดานตามอำเภอใจ ขีดจำกัดที่แท้จริงเพียงอย่างเดียวคือหน่วยความจำที่มีบนอุปกรณ์ของคุณ คอมพิวเตอร์รุ่นใหม่ประมวลผล PDF ขนาดหลายร้อยเมกะไบต์ได้อย่างสบาย ส่วนอุปกรณ์ที่ด้อยกว่าหรือไฟล์ที่ใหญ่มากอาจช้าลง',
      },
      {
        q: 'ใช้งานแบบออฟไลน์ได้หรือไม่',
        a: 'ได้บางส่วน เครื่องมือที่เปิดอยู่แล้วจะทำงานต่อไปได้หากการเชื่อมต่อขาด เพราะการประมวลผลทั้งหมดเกิดขึ้นในเครื่อง แต่การเปิดเครื่องมือใหม่หรือการโหลดหน้าใหม่ต้องใช้เครือข่าย หากต้องการใช้งานแบบออฟไลน์จริง ๆ คุณติดตั้งเวอร์ชันโอเพนซอร์สได้ด้วยตนเอง ส่วนใบอนุญาต VellumPDF Cabinet เพิ่มเวอร์ชันที่เตรียมไว้สำหรับเครือข่ายภายในของคุณและความช่วยเหลือในการติดตั้งเป็นลายลักษณ์อักษร',
      },
      {
        q: 'รองรับเบราว์เซอร์ใดบ้าง',
        a: 'VellumPDF ทำงานบนเบราว์เซอร์สมัยใหม่ที่อัปเดตแล้ว ได้แก่ Chrome, Firefox, Safari และ Edge ทั้งบนคอมพิวเตอร์และมือถือ เวอร์ชันเก่าหรือเบราว์เซอร์ที่มีผู้ใช้น้อยมากอาจขาดฟังก์ชันทางเทคนิคบางอย่างที่เราต้องใช้',
      },
      {
        q: 'แปลงเอกสาร Word เป็น PDF ได้หรือไม่',
        a: 'ได้ ด้วยเครื่องมือ Office เป็น PDF ซึ่งรับไฟล์ Excel และ PowerPoint (.docx, .xlsx, .pptx) ด้วย เลย์เอาต์ถูกสร้างขึ้นใหม่ในเบราว์เซอร์ของคุณจากเนื้อหาจริงของไฟล์ จดหมาย รายงาน ใบแจ้งหนี้ หรือตารางจะออกมาใกล้เคียงต้นฉบับมาก และข้อความยังเป็นข้อความจริง แบบที่ซับซ้อน เช่น คอลัมน์และกล่องข้อความลอย อาจต่างจากต้นฉบับ โปรดตรวจทานผลลัพธ์ก่อนส่ง',
      },
      {
        q: 'VellumPDF ใช้กับ PDF ที่ป้องกันด้วยรหัสผ่านได้หรือไม่',
        a: 'ได้ เครื่องมือปลดล็อกลบรหัสผ่านและข้อจำกัดของ PDF ที่คุณมีสิทธิ์เข้าถึงโดยชอบธรรม (หากมีรหัสผ่านสำหรับเปิดไฟล์ ระบบจะขอรหัสนั้นจากคุณ) และเครื่องมือป้องกันทำตรงข้าม คือเข้ารหัสเอกสารของคุณด้วย AES-256 เหมือนทุกอย่างที่เหลือ การดำเนินการเหล่านี้เกิดขึ้นทั้งหมดบนอุปกรณ์ของคุณ',
      },
      {
        q: 'การปกปิดข้อมูลซ่อนข้อความจริงหรือไม่',
        a: 'จริง และนี่คือความแตกต่างสำคัญจากสี่เหลี่ยมสีดำที่วาดทับ ซึ่งนำออกได้หรือคัดลอกข้อความที่ซ่อนอยู่ได้ VellumPDF แรสเตอร์ไรซ์หน้าและลบเนื้อหาที่ถูกซ่อนออกจากไฟล์ที่สร้างขึ้น หลังปกปิดข้อมูลแล้ว ข้อความจะไม่มีอยู่ในเอกสารอีกต่อไป ซึ่งคุณตรวจสอบได้ด้วยการลองค้นหาหรือคัดลอกแล้ววาง แต่เอกสารที่ส่งออกจะกลายเป็นรูปภาพและเลือกข้อความไม่ได้อีก',
      },
      {
        q: 'OCR ส่งภาพสแกนของฉันไปยังบริการปัญญาประดิษฐ์หรือไม่',
        a: 'ไม่ เครื่องมือรู้จำข้อความทำงานในเบราว์เซอร์ของคุณเช่นกัน และไฟล์ของเครื่องมือโฮสต์อยู่บนโดเมนของเราเอง จึงไม่มีการเรียกบริการของบุคคลที่สาม ตัวเครื่องมือเองเท่านั้นที่ถูกดาวน์โหลด และดาวน์โหลดเพียงครั้งเดียว ส่วนเอกสารของคุณไม่เคยออกจากอุปกรณ์ นี่คือสิ่งที่ชุดเครื่องมือ PDF ออนไลน์ส่วนใหญ่สัญญาไม่ได้',
      },
      {
        q: 'ใครอยู่เบื้องหลัง VellumPDF',
        a: 'VellumPDF ออกแบบและพัฒนาโดยผู้จัดทำอิสระที่ตั้งอยู่ในรัฐเจนีวา โดยไม่มีการระดมทุนและไม่มีนักลงทุนที่ต้องทำให้พอใจ ความเป็นอิสระนี้ทำให้เราคงสิ่งสำคัญไว้ให้ใช้ฟรี และปฏิเสธตัวติดตามและโฆษณาทุกชนิด',
      },
    ],
  },
  ja: {
    eyebrow: 'よくある質問',
    title: 'これまでにいただいた質問のすべて。',
    items: [
      {
        q: 'ファイルは、サーバーに送られますか？',
        a: 'いいえ。VellumPDFは、すべてお使いのブラウザー内で動きます。PDFは、サーバーを一度も通らずに、お使いのデバイス上で、読み取られ、変換され、保存されます。ご自身で確かめることもできます。ツールを使っている間に、ブラウザーの開発者ツールの「ネットワーク」タブを開いてください。ファイルを含むリクエストは、1つも出ていきません。',
      },
      {
        q: '本当に無料ですか？',
        a: 'はい。ツール群のツールは無料で、ファイル数の制限も、作成するアカウントもなく、これからもそうです。処理がお使いのデバイス上で行われるため、変換のたびに計算用のサーバーに資金を出す必要がないからです。当社が料金をいただくのは、守秘義務を負う組織のための部分だけです。処理についての書面の証明と、自前のネットワークへのインストールが必要な組織で、解除された機能が目的ではありません。',
      },
      {
        q: 'ファイルサイズの上限はありますか？',
        a: 'VellumPDFが恣意的に決めた上限は、ありません。実際の限界は、お使いのデバイスで使えるメモリだけです。最近のパソコンなら、数百メガバイトのPDFも問題なく処理できます。一方、性能が控えめなデバイスや、非常に重いファイルでは、動作が遅くなることがあります。',
      },
      {
        q: 'オフラインで使えますか？',
        a: '一部は使えます。すでに開いているツールは、接続が切れても動き続けます。処理がすべてローカルで行われるためです。一方で、新しいツールを開いたり、ページを再読み込みしたりするには、ネットワークへの接続が必要です。本当にオフラインで使うには、ソースコードが公開されているオープンソース版をご自身でインストールできます。VellumPDF Cabinetライセンスでは、社内ネットワーク向けに準備した版と、書面によるインストール支援が加わります。',
      },
      {
        q: 'どのブラウザーに対応していますか？',
        a: 'VellumPDFは、最新の状態に更新された、モダンなブラウザーで動きます。Chrome、Firefox、Safari、Edgeで、パソコンでもスマートフォンでも使えます。古いバージョンや、ほとんど使われていないブラウザーには、当社が必要とする技術的な機能の一部がない場合があります。',
      },
      {
        q: 'Wordの文書をPDFに変換できますか？',
        a: 'はい。「OfficeをPDFに変換」ツールで、ExcelやPowerPointのファイル（.docx、.xlsx、.pptx）にも対応しています。レイアウトは、ファイルの実際の内容から、お使いのブラウザー内で再構成されます。手紙、報告書、請求書、表計算は、元にとてもよく似た形で仕上がり、テキストは本物のテキストのままです。段組みや浮動のテキストボックスなど、複雑なレイアウトは、元から離れることがあります。送る前に、結果をご確認ください。',
      },
      {
        q: 'VellumPDFは、パスワードで保護されたPDFでも使えますか？',
        a: 'はい。「PDFのロックを解除」ツールは、正当にアクセスできるPDFから、パスワードと制限を取り除きます（パスワードがある場合は、開くためのパスワードが求められます）。「PDFをパスワードで保護」ツールは、その逆で、ドキュメントをAES-256で暗号化します。ほかのすべてと同じく、これらの操作も、すべてお使いのデバイス上で行われます。',
      },
      {
        q: '墨消しは、本当にテキストを隠すのですか？',
        a: 'はい。これが、上に描いただけの黒い四角形との、本質的な違いです。四角形は取り除くことができ、隠れたテキストはコピーできてしまいます。VellumPDFは、ページをラスター化し、墨消しした内容を、作成されたファイルから取り除きます。墨消しのあと、テキストはドキュメントの中にもう存在しません。検索やコピーと貼り付けを試して、確かめられます。引き換えに、書き出されたドキュメントは画像になり、テキストは選択できなくなります。',
      },
      {
        q: 'OCRは、スキャンした書類を、人工知能のサービスに送りますか？',
        a: 'いいえ。文字認識のエンジンも、お使いのブラウザー内で動き、そのファイルは、当社自身のドメインでホスティングされています。外部のサービスは、呼び出されません。ダウンロードされるのは、エンジンそのものだけで、1回だけです。ドキュメントは、お使いのデバイスの外に出ることは決してありません。これは、オンラインのPDFサービスの多くが、約束できないことです。',
      },
      {
        q: 'VellumPDFの運営は、誰ですか？',
        a: 'VellumPDFは、ジュネーブ州に拠点を置く、独立した発行者が設計し、開発しています。資金調達のラウンドも、満足させるべき投資家もありません。この独立性のおかげで、基本の機能を無料に保ち、あらゆるトラッカーと広告を断ることができます。',
      },
    ],
  },
  uk: {
    eyebrow: 'Поширені запитання',
    title: 'Усе, про що нас уже питали.',
    items: [
      {
        q: 'Мої файли надсилаються на сервер?',
        a: 'Ні. VellumPDF працює цілком у Вашому браузері: Ваші PDF читаються, перетворюються та зберігаються на Вашому власному пристрої, ніколи не проходячи через сервер. Ви можете перевірити це самі, відкривши вкладку «Мережа» інструментів розробника у Вашому браузері під час роботи з інструментом: жоден запит із Вашим файлом не виходить.',
      },
      {
        q: 'Це справді безкоштовно?',
        a: 'Так, інструменти набору безкоштовні, без обмеження кількості файлів і без облікового запису, і так залишиться. Це можливо, тому що обробка відбувається на Вашому пристрої: нам не потрібно фінансувати обчислювальний сервер для кожної конвертації. Те, за що ми беремо плату, призначене для організацій, які зобовʼязані дотримуватися професійної таємниці, і яким потрібні письмове підтвердження обробки та встановлення у власній мережі, а не розблокована функція.',
      },
      {
        q: 'Чи є обмеження розміру файлу?',
        a: 'Немає стелі, довільно встановленої VellumPDF. Єдине реальне обмеження — памʼять, доступна на Вашому пристрої: сучасний компʼютер без проблем обробляє PDF на кілька сотень мегабайтів, тоді як скромніший пристрій чи дуже важкий файл можуть працювати повільно.',
      },
      {
        q: 'Чи працює без зʼєднання?',
        a: 'Частково. Уже відкритий інструмент продовжує працювати, якщо зʼєднання пропало, адже вся обробка відбувається локально. Натомість відкриття нового інструмента чи перезавантаження сторінки вимагає доступу до мережі. Для справді автономного використання Ви можете самостійно встановити версію з відкритим кодом; ліцензія VellumPDF Cabinet додає версію, підготовлену для Вашої внутрішньої мережі, і письмову допомогу з установленням.',
      },
      {
        q: 'Які браузери підтримуються?',
        a: 'VellumPDF працює в сучасних оновлених браузерах: Chrome, Firefox, Safari та Edge, і на компʼютері, і на телефоні. Старі версії чи дуже рідко вживані браузери можуть не мати деяких технічних функцій, які нам потрібні.',
      },
      {
        q: 'Чи можна конвертувати документ Word у PDF?',
        a: 'Так, за допомогою інструмента «Office у PDF», який також приймає файли Excel і PowerPoint (.docx, .xlsx, .pptx). Верстка відтворюється у Вашому браузері на основі справжнього вмісту файлу: лист, звіт, рахунок чи таблиця виходять дуже схожими на оригінал, а текст залишається справжнім текстом. Складна верстка (колонки, плаваючі текстові поля) може відхилитися від оригіналу; перевірте результат, перш ніж його надсилати.',
      },
      {
        q: 'Чи працює VellumPDF із PDF, захищеними паролем?',
        a: 'Так. Інструмент «Зняти пароль із PDF» прибирає пароль і обмеження з PDF, до якого Ви маєте законний доступ (пароль для відкриття буде запитано, якщо він є), а інструмент «Захистити PDF» робить навпаки: шифрує Ваш документ в AES-256. Як і все інше, ці операції відбуваються цілком на Вашому пристрої.',
      },
      {
        q: 'Чи приховування справді ховає текст?',
        a: 'Так, і саме в цьому суттєва відмінність від чорного прямокутника, намальованого зверху, який можна прибрати або з якого можна скопіювати прихований текст. VellumPDF растеризує сторінки та видаляє приховуваний вміст зі створеного файлу: після приховування тексту в документі більше немає, що Ви можете перевірити, спробувавши пошук чи копіювання та вставлення. Натомість експортований документ стає зображенням, а текст перестає бути придатним для виділення.',
      },
      {
        q: 'Чи OCR надсилає мої скани до сервісу штучного інтелекту?',
        a: 'Ні. Рушій розпізнавання тексту також працює у Вашому браузері, а його файли розміщено на нашому власному домені: жоден зовнішній сервіс не викликається. Завантажується лише сам рушій, один раз; Ваш документ натомість ніколи не залишає Вашого пристрою. Саме цього не може пообіцяти більшість онлайн-наборів PDF-інструментів.',
      },
      {
        q: 'Хто стоїть за VellumPDF?',
        a: 'VellumPDF створює й розробляє незалежний видавець, розташований у кантоні Женева, без раунду фінансування та інвесторів, яких треба задовольняти. Ця незалежність дає нам змогу залишати основне безкоштовним і відмовлятися від будь-яких трекерів і будь-якої реклами.',
      },
    ],
  },
  ko: {
    eyebrow: '자주 묻는 질문',
    title: '지금까지 받은 질문을 모았습니다.',
    items: [
      {
        q: '제 파일이 서버로 전송되나요?',
        a: '아니요. VellumPDF는 전적으로 브라우저 안에서 작동합니다. PDF는 사용자의 기기에서 읽고, 변환하고, 저장되며 서버를 거치지 않습니다. 도구를 사용하는 동안 브라우저 개발자 도구의 「네트워크」 탭을 열어 직접 확인하실 수 있습니다. 파일이 담긴 요청은 전송되지 않습니다.',
      },
      {
        q: '정말 무료인가요?',
        a: '네, 이 도구 모음의 도구는 파일 수 제한도, 만들어야 하는 계정도 없이 무료이며 앞으로도 그렇게 유지됩니다. 처리가 사용자의 기기에서 이루어지기 때문에 가능한 일입니다. 변환할 때마다 계산용 서버 비용을 마련할 필요가 없습니다. 비용을 받는 대상은 직업상 비밀 유지 의무가 있는 조직에 한정되며, 이들은 처리에 대한 서면 증빙과 자체 네트워크 내 설치가 필요한 곳입니다. 기능을 잠금 해제하는 것이 아닙니다.',
      },
      {
        q: '파일 크기 제한이 있나요?',
        a: 'VellumPDF가 임의로 정한 상한은 없습니다. 실질적인 제한은 기기에서 사용할 수 있는 메모리뿐입니다. 최신 컴퓨터는 수백 메가바이트의 PDF도 문제없이 처리하지만, 사양이 낮은 기기나 매우 큰 파일은 느려질 수 있습니다.',
      },
      {
        q: '인터넷 연결 없이도 작동하나요?',
        a: '일부는 그렇습니다. 이미 열려 있는 도구는 모든 처리가 로컬에서 이루어지므로 연결이 끊겨도 계속 작동합니다. 반면 새 도구를 열거나 페이지를 다시 불러오려면 네트워크 접속이 필요합니다. 완전한 오프라인 사용을 원하시면 오픈 소스 버전을 직접 설치하실 수 있습니다. VellumPDF Cabinet 라이선스에는 내부 네트워크용으로 준비된 버전과 서면 설치 지원이 추가됩니다.',
      },
      {
        q: '어떤 브라우저를 지원하나요?',
        a: 'VellumPDF는 최신 상태로 업데이트된 최신 브라우저에서 작동합니다: Chrome, Firefox, Safari, Edge이며 컴퓨터와 휴대폰 모두 해당됩니다. 오래된 버전이나 사용자가 매우 적은 브라우저에는 필요한 일부 기술 기능이 없을 수 있습니다.',
      },
      {
        q: 'Word 문서를 PDF로 변환할 수 있나요?',
        a: '네, 「Office를 PDF로」 도구를 사용하세요. Excel과 PowerPoint 파일(.docx, .xlsx, .pptx)도 지원합니다. 레이아웃은 파일의 실제 내용에서 브라우저가 다시 구성합니다. 편지, 보고서, 청구서, 스프레드시트는 원본과 매우 비슷하게 나오며 텍스트도 실제 텍스트로 유지됩니다. 열이나 떠 있는 텍스트 상자처럼 복잡한 레이아웃은 원본과 달라질 수 있으니, 보내기 전에 결과를 확인해 주세요.',
      },
      {
        q: 'VellumPDF는 비밀번호로 보호된 PDF에도 사용할 수 있나요?',
        a: '네. PDF 잠금 해제 도구는 열람 권한이 있는 PDF의 비밀번호와 제한을 해제하며(열기 비밀번호가 있다면 입력을 요청합니다), PDF 비밀번호 보호 도구는 반대로 문서를 AES-256으로 암호화합니다. 다른 모든 작업과 마찬가지로 이 작업도 전적으로 사용자의 기기에서 이루어집니다.',
      },
      {
        q: '민감 정보 가리기는 정말로 텍스트를 숨기나요?',
        a: '네, 그리고 이 점이 위에 검은 사각형을 그려 넣은 방식과의 본질적인 차이입니다. 검은 사각형은 제거할 수 있고, 숨겨진 텍스트를 복사할 수도 있습니다. VellumPDF는 페이지를 래스터화하고 가려진 내용을 생성된 파일에서 제거합니다. 가리기를 마친 후에는 텍스트가 문서에 더 이상 존재하지 않으며, 검색하거나 복사하여 붙여넣어 보시면 확인할 수 있습니다. 대신 내보낸 문서는 이미지가 되어 텍스트를 선택할 수 없게 됩니다.',
      },
      {
        q: 'OCR은 스캔한 문서를 인공지능 서비스로 보내나요?',
        a: '아니요. 텍스트 인식 엔진도 브라우저에서 실행되며, 엔진 파일은 저희 도메인에 직접 호스팅되어 있어 외부 서비스를 호출하지 않습니다. 엔진 자체만 한 번 내려받으며, 문서는 사용자의 기기 밖으로 나가지 않습니다. 이는 대부분의 온라인 PDF 도구 모음이 약속할 수 없는 부분입니다.',
      },
      {
        q: 'VellumPDF는 누가 만들었나요?',
        a: 'VellumPDF는 제네바 주에 기반을 둔 독립 개발자가 기획하고 개발했으며, 투자 유치 라운드도 만족시켜야 할 투자자도 없습니다. 이러한 독립성 덕분에 핵심 기능을 무료로 유지하고, 추적기와 광고를 모두 거부할 수 있습니다.',
      },
    ],
  },
  ru: {
    eyebrow: 'Частые вопросы',
    title: 'Всё, что вы хотели узнать.',
    items: [
      {
        q: 'Отправляются ли мои файлы на сервер?',
        a: 'Нет. VellumPDF работает целиком в вашем браузере: ваши PDF читаются, преобразуются и сохраняются на вашем собственном устройстве и никогда не проходят через сервер. Вы можете убедиться в этом сами: откройте вкладку «Сеть» в инструментах разработчика вашего браузера, пока пользуетесь инструментом, — ни один запрос с вашим файлом не уходит наружу.',
      },
      {
        q: 'Это действительно бесплатно?',
        a: 'Да, инструменты набора бесплатны, без ограничений по числу файлов и без необходимости создавать аккаунт, и такими останутся. Это возможно потому, что обработка происходит на вашем устройстве: нам не нужно оплачивать вычислительный сервер для каждого преобразования. Платно предлагается только то, что нужно организациям, связанным профессиональной тайной, — письменное подтверждение и установка в их собственной сети, а не открытая функция.',
      },
      {
        q: 'Есть ли ограничение на размер файла?',
        a: 'VellumPDF не устанавливает произвольного потолка. Единственный реальный предел — объём памяти, доступной на вашем устройстве: современный компьютер без труда обрабатывает PDF в несколько сотен мегабайт, а более скромное устройство или очень большой файл могут работать медленнее.',
      },
      {
        q: 'Работает ли это без подключения к интернету?',
        a: 'Частично. Уже открытый инструмент продолжает работать, если соединение пропадает, поскольку вся обработка идёт локально. Чтобы открыть новый инструмент или перезагрузить страницу, доступ к сети всё же нужен. Для полноценной работы без сети вы можете сами установить версию с открытым кодом; лицензия VellumPDF Cabinet добавляет версию, подготовленную для вашей внутренней сети, и письменную помощь с установкой.',
      },
      {
        q: 'Какие браузеры поддерживаются?',
        a: 'VellumPDF работает в современных обновлённых браузерах: Chrome, Firefox, Safari и Edge, как на компьютере, так и на мобильном устройстве. В устаревших версиях или очень редких браузерах могут отсутствовать некоторые необходимые нам технические функции.',
      },
      {
        q: 'Можно ли преобразовать документ Word в PDF?',
        a: 'Да, с помощью инструмента «Office в PDF», который принимает также файлы Excel и PowerPoint (.docx, .xlsx, .pptx). Вёрстка воссоздаётся в вашем браузере по реальному содержимому файла: письмо, отчёт, счёт или таблица получаются очень близкими к оригиналу, а текст остаётся настоящим текстом. Сложный макет — колонки, плавающие текстовые поля — может отличаться от оригинала; перед отправкой проверьте результат.',
      },
      {
        q: 'Работает ли VellumPDF с PDF, защищёнными паролем?',
        a: 'Да. Инструмент «Снять пароль» удаляет пароль и ограничения с PDF, к которому у вас есть законный доступ (если есть пароль на открытие, он будет запрошен), а инструмент «Защитить» делает обратное: шифрует ваш документ по стандарту AES-256. Как и всё остальное, эти операции полностью выполняются на вашем устройстве.',
      },
      {
        q: 'Действительно ли скрытие данных удаляет текст?',
        a: 'Да, и в этом главное отличие от чёрного прямоугольника, нарисованного поверх: его можно убрать, а скрытый под ним текст — скопировать. VellumPDF преобразует страницы в растровые изображения и удаляет скрытое содержимое из созданного файла: после скрытия текста в документе больше нет, в чём можно убедиться, попробовав выполнить поиск или копирование. Взамен экспортированный документ становится изображением, и его текст больше нельзя выделить.',
      },
      {
        q: 'Отправляет ли OCR мои сканы в сервис искусственного интеллекта?',
        a: 'Нет. Движок распознавания текста тоже работает в вашем браузере, а его файлы размещены на нашем собственном домене — ни один сторонний сервис не вызывается. Загружается только сам движок, один раз; ваш документ никогда не покидает ваше устройство. Именно этого не могут пообещать большинство онлайн-сервисов для PDF.',
      },
      {
        q: 'Кто стоит за VellumPDF?',
        a: 'VellumPDF создаётся и разрабатывается независимым издателем из кантона Женева, без привлечения средств и без инвесторов, которых нужно удовлетворять. Эта независимость позволяет нам оставлять основное бесплатным и отказываться от любых трекеров и рекламы.',
      },
    ],
  },
  zh: {
    eyebrow: '常见问题',
    title: '您想知道的，都在这里。',
    items: [
      {
        q: '我的文件会被发送到服务器吗？',
        a: '不会。VellumPDF 完全在您的浏览器中运行：您的 PDF 在您自己的设备上被读取、转换和保存，不会经过任何服务器。您可以自己验证：使用某个工具时，打开浏览器开发者工具的“网络”标签页，不会有任何包含您文件的请求发出。',
      },
      {
        q: '真的免费吗？',
        a: '是的，这套工具免费，不限文件数量，也无需注册账号，并且会一直如此。之所以能做到，是因为处理在您的设备上完成：我们不需要为每一次转换承担服务器的计算成本。我们收费的对象，仅限于负有职业保密义务的机构，它们需要书面证明，并需要部署在自己的内部网络中——而不是解锁某项功能。',
      },
      {
        q: '文件大小有限制吗？',
        a: 'VellumPDF 没有人为设定的上限。真正的限制只有您设备的可用内存：较新的电脑可以轻松处理几百兆字节的 PDF，而配置较低的设备或特别大的文件，则可能会变慢。',
      },
      {
        q: '可以离线使用吗？',
        a: '部分可以。已经打开的工具，即使网络中断也会继续工作，因为所有处理都在本地进行。但打开新的工具或重新加载页面，则需要联网。若要真正离线使用，您可以自行安装开源版本；VellumPDF Cabinet 许可证另外提供为您的内部网络准备好的版本和书面安装协助。',
      },
      {
        q: '支持哪些浏览器？',
        a: 'VellumPDF 可在保持更新的现代浏览器上运行：Chrome、Firefox、Safari 和 Edge，电脑和手机均可。较旧的版本或非常小众的浏览器，可能缺少我们所需的某些技术功能。',
      },
      {
        q: '可以把 Word 文档转换为 PDF 吗？',
        a: '可以，使用“Office 转 PDF”工具，它同样支持 Excel 和 PowerPoint 文件（.docx、.xlsx、.pptx）。页面版式会根据文件的实际内容在您的浏览器中重新构建：信函、报告、发票或表格的输出都非常接近原件，文字也依然是真正的文字。复杂的版式——分栏、浮动文本框——可能与原件略有出入；发送之前，请先检查结果。',
      },
      {
        q: 'VellumPDF 能处理有密码保护的 PDF 吗？',
        a: '可以。“解除密码”工具会移除您有权访问的 PDF 的密码和使用限制（如果文件设有打开密码，会请您输入），而“密码保护”工具则相反：用 AES-256 为您的文档加密。和其他功能一样，这些操作都完全在您的设备上进行。',
      },
      {
        q: '涂黑真的能把文字遮住吗？',
        a: '能，这正是它与在页面上画一个黑色矩形的本质区别——黑色矩形可以被移除，被遮住的文字也可以被复制。VellumPDF 会把页面栅格化，并从生成的文件中删除被遮盖的内容：涂黑之后，文字在文档中已不复存在，您可以尝试搜索或复制粘贴来验证。代价是，导出的文档会变成图片，其中的文字不能再被选中。',
      },
      {
        q: 'OCR 会把我的扫描件发送给人工智能服务吗？',
        a: '不会。文字识别引擎同样在您的浏览器中运行，其文件托管在我们自己的域名上——不会调用任何第三方服务。只有引擎本身需要下载，而且只下载一次；您的文档始终不会离开您的设备。这正是大多数在线 PDF 工具无法承诺的。',
      },
      {
        q: 'VellumPDF 的背后是谁？',
        a: 'VellumPDF 由一家位于日内瓦州的独立出版商设计并开发，没有融资，也没有需要讨好的投资人。正是这份独立，让我们得以让核心功能保持免费，并拒绝任何追踪器和广告。',
      },
    ],
  },
  pl: {
    eyebrow: 'Najczęściej zadawane pytania',
    title: 'Wszystko, co chcieliby Państwo wiedzieć.',
    items: [
      {
        q: 'Czy moje pliki są wysyłane na serwer?',
        a: 'Nie. VellumPDF działa w całości w Państwa przeglądarce: pliki PDF są odczytywane, przekształcane i zapisywane na własnym urządzeniu, nigdy nie przechodząc przez serwer. Mogą Państwo sami to sprawdzić, otwierając kartę „Sieć” narzędzi deweloperskich przeglądarki podczas korzystania z narzędzia: żadne żądanie zawierające plik nie wychodzi na zewnątrz.',
      },
      {
        q: 'Czy to naprawdę bezpłatne?',
        a: 'Tak, narzędzia pakietu są bezpłatne, bez limitu plików i bez konieczności zakładania konta, i tak pozostanie. Jest to możliwe, ponieważ przetwarzanie odbywa się na Państwa urządzeniu: nie musimy finansować serwera obliczeniowego dla każdej konwersji. To, co jest płatne, zarezerwowane jest dla organizacji objętych tajemnicą zawodową, które potrzebują pisemnego zaświadczenia i instalacji we własnej sieci — a nie odblokowanej funkcji.',
      },
      {
        q: 'Czy istnieje limit rozmiaru pliku?',
        a: 'Nie ma pułapu ustalonego dowolnie przez VellumPDF. Jedynym rzeczywistym ograniczeniem jest pamięć dostępna na Państwa urządzeniu: nowoczesny komputer bez trudu przetwarza pliki PDF liczące setki megabajtów, podczas gdy słabsze urządzenie lub bardzo duży plik mogą spowolnić działanie.',
      },
      {
        q: 'Czy działa offline?',
        a: 'Częściowo. Już otwarte narzędzie działa dalej, nawet jeśli połączenie zostanie przerwane, ponieważ całe przetwarzanie odbywa się lokalnie. Otwarcie nowego narzędzia lub odświeżenie strony wymaga jednak dostępu do sieci. Do prawdziwego użytku offline mogą Państwo samodzielnie zainstalować wersję open source; licencja VellumPDF Cabinet dodaje wersję przygotowaną dla Państwa sieci wewnętrznej oraz pisemną pomoc w instalacji.',
      },
      {
        q: 'Jakie przeglądarki są obsługiwane?',
        a: 'VellumPDF działa w aktualnych, nowoczesnych przeglądarkach: Chrome, Firefox, Safari i Edge, zarówno na komputerze, jak i na telefonie. Starsze wersje lub bardzo rzadko używane przeglądarki mogą nie mieć niektórych potrzebnych funkcji technicznych.',
      },
      {
        q: 'Czy można przekonwertować dokument Word na PDF?',
        a: 'Tak, za pomocą narzędzia Office na PDF, które przyjmuje też pliki Excel i PowerPoint (.docx, .xlsx, .pptx). Układ odtwarzany jest w przeglądarce na podstawie rzeczywistej zawartości pliku: list, raport, faktura czy arkusz wychodzą bardzo zbliżone do oryginału, a tekst pozostaje prawdziwym tekstem. Złożony układ — kolumny, pływające pola tekstowe — może odbiegać od oryginału; proszę sprawdzić wynik przed wysłaniem.',
      },
      {
        q: 'Czy VellumPDF działa z PDF-ami zabezpieczonymi hasłem?',
        a: 'Tak. Narzędzie Odblokuj usuwa hasło i ograniczenia z PDF, do którego mają Państwo uprawniony dostęp (jeśli istnieje hasło otwarcia, zostanie ono poproszone), a narzędzie Zabezpiecz robi coś przeciwnego: szyfruje dokument w AES-256. Jak wszystko inne, te operacje odbywają się w całości na Państwa urządzeniu.',
      },
      {
        q: 'Czy zaczernianie naprawdę ukrywa tekst?',
        a: 'Tak, i to zasadnicza różnica względem czarnego prostokąta narysowanego na wierzchu, który można usunąć albo z którego wciąż da się skopiować ukryty tekst. VellumPDF rasteryzuje strony i usuwa zaczerniony fragment z powstałego pliku: po zaczernieniu tekst już nie istnieje w dokumencie, co można sprawdzić, próbując go wyszukać lub skopiować. W zamian wyeksportowany dokument staje się obrazem, a jego tekst przestaje być zaznaczalny.',
      },
      {
        q: 'Czy OCR wysyła moje skany do usługi sztucznej inteligencji?',
        a: 'Nie. Silnik rozpoznawania tekstu również działa w Państwa przeglądarce, a jego pliki są hostowane na naszej własnej domenie — żadna usługa zewnętrzna nie jest wywoływana. Pobierany jest tylko sam silnik, jednorazowo; dokument natomiast nigdy nie opuszcza urządzenia. To dokładnie to, czego większość internetowych pakietów PDF nie może obiecać.',
      },
      {
        q: 'Kto stoi za VellumPDF?',
        a: 'VellumPDF jest projektowany i rozwijany przez niezależnego wydawcę z siedzibą w kantonie Genewa, bez rundy finansowania i bez inwestorów do zadowolenia. Ta niezależność pozwala nam zachować bezpłatność tego, co najważniejsze, i odrzucać każdy tracker oraz każdą reklamę.',
      },
    ],
  },
  tr: {
    eyebrow: 'Sık sorulan sorular',
    title: 'Bugüne kadar sorulan her şey.',
    items: [
      {
        q: 'Dosyalarım bir sunucuya gönderiliyor mu?',
        a: 'Hayır. VellumPDF tamamen tarayıcınızda çalışır: PDF’leriniz okunur, dönüştürülür ve kendi cihazınızda kaydedilir, hiçbir zaman bir sunucudan geçmeden. Bir aracı kullanırken tarayıcınızın geliştirici araçlarındaki «Ağ» sekmesini açarak bunu kendiniz doğrulayabilirsiniz: dosyanızı içeren hiçbir istek çıkmaz.',
      },
      {
        q: 'Gerçekten ücretsiz mi?',
        a: 'Evet, paketin araçları ücretsizdir, dosya sınırı veya oluşturulacak bir hesap yoktur ve öyle kalacaktır. Bu, işlemin cihazınızda yapılması sayesinde mümkündür: her dönüştürme için bir hesaplama sunucusu finanse etmemiz gerekmez. Ücretlendirdiğimiz şey, mesleki sır yükümlülüğüne tabi kuruluşlara ayrılmıştır — bunlar işlemin yazılı bir kanıtına ve kendi ağlarında bir kuruluma ihtiyaç duyar, kilidi açılan bir işleve değil.',
      },
      {
        q: 'Dosya boyutu sınırı var mı?',
        a: 'VellumPDF tarafından keyfi olarak belirlenmiş bir üst sınır yoktur. Tek gerçek sınır cihazınızdaki kullanılabilir bellektir: güncel bir bilgisayar yüzlerce megabaytlık PDF’leri sorunsuz işler, daha mütevazı bir cihaz veya çok ağır bir dosya ise yavaşlayabilir.',
      },
      {
        q: 'Çevrimdışı çalışır mı?',
        a: 'Kısmen. Zaten açık olan bir araç, bağlantı kesilse bile çalışmaya devam eder, çünkü tüm işlem yerel olarak gerçekleşir. Yeni bir araç açmak veya sayfayı yeniden yüklemek ise ağ erişimi gerektirir. Gerçek anlamda çevrimdışı kullanım için açık kaynaklı sürümü kendiniz kurabilirsiniz; VellumPDF Cabinet lisansı buna iç ağınız için hazırlanmış bir sürüm ve yazılı kurulum yardımı ekler.',
      },
      {
        q: 'Hangi tarayıcılar destekleniyor?',
        a: 'VellumPDF, modern ve güncel tarayıcılarda çalışır: Chrome, Firefox, Safari ve Edge, hem bilgisayarda hem telefonda. Eski sürümler veya çok az kullanılan tarayıcılar, ihtiyaç duyduğumuz bazı teknik işlevlerden yoksun olabilir.',
      },
      {
        q: 'Bir Word belgesi PDF’e dönüştürülebilir mi?',
        a: 'Evet, Excel ve PowerPoint dosyalarını da (.docx, .xlsx, .pptx) kabul eden «Office’ten PDF’e» aracıyla. Sayfa düzeni, dosyanın gerçek içeriğinden yola çıkarak tarayıcınızda yeniden oluşturulur: bir mektup, rapor, fatura veya tablo orijinaline çok yakın çıkar ve metin gerçek metin olarak kalır. Karmaşık bir sayfa düzeni — sütunlar, kayan metin kutuları — orijinalinden uzaklaşabilir; göndermeden önce sonucu kontrol edin.',
      },
      {
        q: 'VellumPDF parola korumalı PDF’lerle çalışır mı?',
        a: 'Evet. PDF kilidini aç aracı, meşru erişiminiz olan bir PDF’in parolasını ve kısıtlamalarını kaldırır (varsa açma parolası sizden istenecektir), PDF koru aracı ise tersini yapar: belgenizi AES-256 ile şifreler. Diğer her şey gibi, bu işlemler tamamen cihazınızda gerçekleşir.',
      },
      {
        q: 'Karartma metni gerçekten gizliyor mu?',
        a: 'Evet, ve üzerine çizilmiş, kaldırılabilen veya gizlenen metni kopyalanabilen bir siyah dikdörtgenden temel farkı da budur. VellumPDF sayfaları görüntüye dönüştürür ve karartılan içeriği oluşturulan dosyadan kaldırır: karartmadan sonra metin belgede artık mevcut değildir, bunu bir arama veya kopyala-yapıştır deneyerek doğrulayabilirsiniz. Buna karşılık, dışa aktarılan belge bir görüntüye dönüşür ve metni artık seçilemez.',
      },
      {
        q: 'OCR taramalarımı bir yapay zeka hizmetine gönderiyor mu?',
        a: 'Hayır. Metin tanıma motoru da tarayıcınızda çalışır ve dosyaları kendi alan adımızda barındırılır — hiçbir üçüncü taraf hizmeti çağrılmaz. Yalnızca motorun kendisi, bir kez olmak üzere indirilir; belgeniz ise cihazınızdan asla çıkmaz. Bu, çoğu çevrimiçi PDF paketinin garanti edemediği bir şeydir.',
      },
      {
        q: 'VellumPDF’in arkasında kim var?',
        a: 'VellumPDF, Cenevre kantonunda yerleşik, herhangi bir finansman turu veya memnun edilecek yatırımcısı olmayan bağımsız bir yayıncı tarafından tasarlanıp geliştirilmektedir. Bu bağımsızlık, temel işlevleri ücretsiz tutmamızı ve her türlü izleyiciyi ve reklamı reddetmemizi sağlar.',
      },
    ],
  },
  id: {
    eyebrow: 'Pertanyaan yang sering diajukan',
    title: 'Semua yang ingin Anda ketahui.',
    items: [
      {
        q: 'Apakah berkas saya dikirim ke server?',
        a: 'Tidak. VellumPDF berjalan sepenuhnya di peramban Anda: PDF Anda dibaca, diubah, dan disimpan di perangkat Anda sendiri, tanpa pernah melewati server. Anda dapat memeriksanya sendiri dengan membuka tab «Jaringan» pada alat pengembang peramban Anda saat menggunakan sebuah alat: tidak ada permintaan yang berisi berkas Anda yang keluar.',
      },
      {
        q: 'Apakah ini benar-benar gratis?',
        a: 'Ya, alat-alat dalam paket ini gratis, tanpa batas jumlah berkas dan tanpa perlu membuat akun, dan akan tetap begitu. Ini mungkin karena pemrosesan terjadi di perangkat Anda: kami tidak perlu membiayai server komputasi untuk setiap konversi. Yang kami kenakan biaya khusus untuk organisasi yang terikat kerahasiaan profesi, yang membutuhkan konfirmasi tertulis dan instalasi pada jaringan mereka sendiri — bukan fitur yang dibuka.',
      },
      {
        q: 'Apakah ada batas ukuran berkas?',
        a: 'Tidak ada batas yang ditetapkan secara sewenang-wenang oleh VellumPDF. Satu-satunya batas nyata adalah memori yang tersedia di perangkat Anda: komputer yang cukup baru memproses PDF berukuran ratusan megabita tanpa kesulitan, sementara perangkat yang lebih sederhana atau berkas yang sangat besar dapat memperlambat prosesnya.',
      },
      {
        q: 'Apakah ini berfungsi tanpa koneksi internet?',
        a: 'Sebagian. Alat yang sudah terbuka akan terus berfungsi jika koneksi terputus, karena seluruh pemrosesan berlangsung secara lokal. Namun, membuka alat baru atau memuat ulang halaman memerlukan akses jaringan. Untuk penggunaan tanpa koneksi yang sesungguhnya, Anda dapat memasang sendiri versi sumber terbuka; lisensi VellumPDF Cabinet menambahkan versi yang disiapkan untuk jaringan internal Anda dan bantuan pemasangan tertulis.',
      },
      {
        q: 'Peramban apa saja yang didukung?',
        a: 'VellumPDF berjalan pada peramban modern yang terkini: Chrome, Firefox, Safari, dan Edge, baik di komputer maupun di ponsel. Versi lama atau peramban yang sangat jarang digunakan mungkin tidak memiliki beberapa fitur teknis yang kami perlukan.',
      },
      {
        q: 'Bisakah dokumen Word diubah menjadi PDF?',
        a: 'Bisa, dengan alat Office ke PDF, yang juga menerima berkas Excel dan PowerPoint (.docx, .xlsx, .pptx). Tata letak dibangun ulang di peramban Anda berdasarkan isi sebenarnya dari berkas: surat, laporan, faktur, atau tabel akan keluar sangat mirip dengan aslinya, dan teksnya tetap berupa teks asli. Tata letak yang rumit — kolom, kotak teks mengambang — dapat menyimpang dari aslinya; periksa kembali hasilnya sebelum mengirimkannya.',
      },
      {
        q: 'Apakah VellumPDF berfungsi dengan PDF yang dilindungi kata sandi?',
        a: 'Ya. Alat Buka Kunci menghapus kata sandi dan pembatasan dari PDF yang Anda punya akses sah untuk membukanya (Anda akan diminta memasukkan kata sandi pembuka jika ada), dan alat Lindungi melakukan kebalikannya: alat ini mengenkripsi dokumen Anda dengan AES-256. Seperti yang lainnya, operasi ini berlangsung sepenuhnya di perangkat Anda.',
      },
      {
        q: 'Apakah sensor benar-benar menyembunyikan teks?',
        a: 'Ya, dan itulah perbedaan mendasar dengan kotak hitam yang hanya digambar di atasnya, yang bisa dihapus atau teks tersembunyinya bisa disalin. VellumPDF merasterisasi halaman dan menghapus konten yang disensor dari berkas yang dihasilkan: setelah disensor, teksnya benar-benar tidak ada lagi dalam dokumen, yang dapat Anda periksa dengan mencoba mencari atau menyalinnya. Sebagai konsekuensinya, dokumen yang diekspor menjadi gambar dan teksnya tidak lagi dapat dipilih.',
      },
      {
        q: 'Apakah OCR mengirim hasil pindai saya ke layanan kecerdasan buatan?',
        a: 'Tidak. Mesin pengenalan teks juga berjalan di peramban Anda, dan berkasnya dihosting di domain kami sendiri — tidak ada layanan pihak ketiga yang dipanggil. Hanya mesinnya sendiri yang diunduh, satu kali saja; dokumen Anda sendiri tidak pernah keluar dari perangkat Anda. Inilah yang tidak dapat dijanjikan oleh sebagian besar paket PDF daring lainnya.',
      },
      {
        q: 'Siapa yang berada di balik VellumPDF?',
        a: 'VellumPDF dirancang dan dikembangkan oleh penerbit independen yang berkedudukan di kanton Jenewa, tanpa putaran pendanaan maupun investor yang harus dipuaskan. Independensi inilah yang memungkinkan kami menjaga hal-hal penting tetap gratis dan menolak semua pelacak serta iklan.',
      },
    ],
  },
  nl: {
    eyebrow: 'Veelgestelde vragen',
    title: 'Alles wat we al gevraagd zijn.',
    items: [
      {
        q: 'Worden mijn bestanden naar een server verzonden?',
        a: 'Nee. VellumPDF werkt volledig in uw browser: uw PDF’s worden gelezen, bewerkt en opgeslagen op uw eigen apparaat, zonder ooit via een server te gaan. U kunt dit zelf controleren door tijdens het gebruik van een tool het tabblad Netwerk van de ontwikkelaarstools van uw browser te openen: er verlaat geen enkel verzoek met uw bestand het apparaat.',
      },
      {
        q: 'Is het echt gratis?',
        a: 'Ja, de tools van de suite zijn gratis, zonder bestandslimiet en zonder dat u een account hoeft aan te maken, en dat zal zo blijven. Dat is mogelijk omdat de verwerking op uw eigen apparaat plaatsvindt: wij hoeven geen rekenserver te financieren voor elke conversie. Wat wij in rekening brengen, is voorbehouden aan organisaties die aan het beroepsgeheim gebonden zijn en een schriftelijk bewijs van de verwerking en een installatie op hun eigen netwerk nodig hebben — geen ontgrendelde functie.',
      },
      {
        q: 'Is er een limiet voor de bestandsgrootte?',
        a: 'Er bestaat geen door VellumPDF willekeurig vastgestelde limiet. De enige echte grens is het beschikbare geheugen van uw apparaat: een recente computer verwerkt PDF’s van enkele honderden megabytes zonder probleem, terwijl een bescheidener apparaat of een zeer zwaar bestand traag kan worden.',
      },
      {
        q: 'Werkt het zonder internetverbinding?',
        a: 'Gedeeltelijk. Een tool die al geopend is, blijft werken als de verbinding wegvalt, omdat alle verwerking lokaal plaatsvindt. Een nieuwe tool openen of de pagina vernieuwen vereist daarentegen netwerktoegang. Voor echt gebruik zonder verbinding kunt u de opensourceversie zelf installeren; de licentie VellumPDF Cabinet voegt daar een voor uw interne netwerk voorbereide versie en schriftelijke installatiehulp aan toe.',
      },
      {
        q: 'Welke browsers worden ondersteund?',
        a: 'VellumPDF werkt in moderne, bijgewerkte browsers: Chrome, Firefox, Safari en Edge, zowel op de computer als op de telefoon. Oudere versies of weinig gebruikte browsers missen mogelijk bepaalde technische functies die wij nodig hebben.',
      },
      {
        q: 'Kan ik een Word-document omzetten naar PDF?',
        a: 'Ja, met de tool «Office naar PDF», die ook Excel- en PowerPoint-bestanden accepteert (.docx, .xlsx, .pptx). De opmaak wordt in uw browser gereconstrueerd op basis van de werkelijke inhoud van het bestand: een brief, een rapport, een factuur of een rekenblad lijken sterk op het origineel, en de tekst blijft echte tekst. Een complexe opmaak — kolommen, zwevende tekstvakken — kan van het origineel afwijken; controleer het resultaat voordat u het verstuurt.',
      },
      {
        q: 'Werkt VellumPDF met PDF’s die met een wachtwoord zijn beveiligd?',
        a: 'Ja. De tool Ontgrendelen verwijdert het wachtwoord en de beperkingen van een PDF waartoe u rechtmatig toegang hebt (het openingswachtwoord wordt gevraagd, indien van toepassing), en de tool Beveiligen doet het omgekeerde: uw document wordt versleuteld in AES-256. Zoals al het andere gebeurt dit volledig op uw eigen apparaat.',
      },
      {
        q: 'Verbergt het zwartlakken de tekst ook echt?',
        a: 'Ja, en dat is het wezenlijke verschil met een zwart vlak dat eroverheen wordt getekend, dat verwijderd kan worden of waarvan de verborgen tekst nog steeds gekopieerd kan worden. VellumPDF rasterizeert de pagina’s en verwijdert de zwartgelakte inhoud uit het gegenereerde bestand: na het zwartlakken bestaat de tekst niet meer in het document, wat u kunt controleren door te proberen te zoeken of te kopiëren en plakken. Het geëxporteerde document wordt daardoor wel een afbeelding en de tekst is niet meer selecteerbaar.',
      },
      {
        q: 'Stuurt de OCR mijn scans naar een dienst voor kunstmatige intelligentie?',
        a: 'Nee. De tekstherkenningsengine draait eveneens in uw browser, en de bijbehorende bestanden worden gehost op ons eigen domein — er wordt geen enkele externe dienst aangeroepen. Alleen de engine zelf wordt eenmalig gedownload; uw document daarentegen verlaat nooit uw apparaat. Dat is precies wat de meeste online PDF-suites niet kunnen beloven.',
      },
      {
        q: 'Wie zit er achter VellumPDF?',
        a: 'VellumPDF wordt ontworpen en ontwikkeld door een onafhankelijke uitgever gevestigd in het kanton Genève, zonder financieringsronde of investeerders om tevreden te houden. Die onafhankelijkheid stelt ons in staat het belangrijkste gratis te houden en elke tracker en elke advertentie te weigeren.',
      },
    ],
  },
  vi: {
    eyebrow: 'Câu hỏi thường gặp',
    title: 'Tất cả những gì bạn thắc mắc.',
    items: [
      {
        q: 'Tệp của tôi có được gửi đến máy chủ nào không?',
        a: 'Không. VellumPDF hoạt động hoàn toàn trong trình duyệt của bạn: tệp PDF của bạn được đọc, xử lý và lưu ngay trên thiết bị của bạn, không bao giờ đi qua máy chủ nào. Bạn có thể tự kiểm chứng điều này bằng cách mở tab « Network » (Mạng) trong công cụ dành cho nhà phát triển của trình duyệt trong khi sử dụng một công cụ: không có yêu cầu nào chứa tệp của bạn được gửi đi.',
      },
      {
        q: 'Có thực sự miễn phí không?',
        a: 'Có, các công cụ trong bộ này miễn phí, không giới hạn số tệp và không cần tạo tài khoản, và sẽ luôn như vậy. Điều này khả thi vì việc xử lý diễn ra trên thiết bị của bạn: chúng tôi không phải trả tiền cho một máy chủ tính toán cho mỗi lần chuyển đổi. Những gì chúng tôi tính phí chỉ dành cho các tổ chức chịu nghĩa vụ bảo mật nghề nghiệp, cần một xác nhận bằng văn bản và một bản cài đặt trên mạng riêng của họ — không phải một tính năng được mở khóa.',
      },
      {
        q: 'Có giới hạn dung lượng tệp không?',
        a: 'Không có giới hạn nào được VellumPDF đặt ra một cách tùy tiện. Giới hạn thực sự duy nhất là bộ nhớ khả dụng trên thiết bị của bạn: một máy tính đời mới xử lý dễ dàng các tệp PDF nặng vài trăm megabyte, trong khi một thiết bị khiêm tốn hơn hoặc một tệp rất lớn có thể làm chậm quá trình.',
      },
      {
        q: 'Công cụ có hoạt động khi không có kết nối mạng không?',
        a: 'Một phần. Một công cụ đã mở sẵn vẫn tiếp tục hoạt động nếu mất kết nối, vì toàn bộ quá trình xử lý diễn ra cục bộ. Tuy nhiên, việc mở một công cụ mới hoặc tải lại trang cần có kết nối mạng. Để sử dụng thực sự không cần mạng, bạn có thể tự cài đặt phiên bản mã nguồn mở; giấy phép VellumPDF Cabinet bổ sung một phiên bản được chuẩn bị cho mạng nội bộ của bạn và hướng dẫn cài đặt bằng văn bản.',
      },
      {
        q: 'Những trình duyệt nào được hỗ trợ?',
        a: 'VellumPDF hoạt động trên các trình duyệt hiện đại đã cập nhật: Chrome, Firefox, Safari và Edge, trên máy tính cũng như trên điện thoại. Các phiên bản cũ hoặc các trình duyệt rất ít người dùng có thể thiếu một số tính năng kỹ thuật mà chúng tôi cần.',
      },
      {
        q: 'Có thể chuyển một tài liệu Word sang PDF không?',
        a: 'Có, với công cụ Office sang PDF, công cụ này cũng chấp nhận các tệp Excel và PowerPoint (.docx, .xlsx, .pptx). Bố cục được dựng lại ngay trong trình duyệt của bạn từ nội dung thực của tệp: một lá thư, một báo cáo, một hóa đơn hay một bảng tính cho ra kết quả rất gần với bản gốc, và văn bản vẫn là văn bản thật. Một bố cục phức tạp — cột, hộp văn bản nổi — có thể khác với bản gốc; hãy kiểm tra lại kết quả trước khi gửi đi.',
      },
      {
        q: 'VellumPDF có hoạt động với PDF được bảo vệ bằng mật khẩu không?',
        a: 'Có. Công cụ Mở khóa gỡ bỏ mật khẩu và các hạn chế của một PDF mà bạn có quyền truy cập hợp pháp (bạn sẽ được yêu cầu nhập mật khẩu mở tệp nếu có), còn công cụ Bảo vệ thì làm điều ngược lại: mã hóa tài liệu của bạn bằng AES-256. Như mọi thứ khác, các thao tác này diễn ra hoàn toàn trên thiết bị của bạn.',
      },
      {
        q: 'Việc bôi đen có thực sự che giấu văn bản không?',
        a: 'Có, và đó chính là điểm khác biệt cốt yếu so với một hình chữ nhật đen vẽ đè lên trên, thứ có thể bị gỡ bỏ hoặc văn bản ẩn bên dưới vẫn có thể sao chép được. VellumPDF chuyển các trang thành hình ảnh và xóa bỏ nội dung bị che khỏi tệp tạo ra: sau khi bôi đen, văn bản không còn tồn tại trong tài liệu nữa, điều bạn có thể tự kiểm chứng bằng cách thử tìm kiếm hoặc sao chép — dán. Đổi lại, tài liệu xuất ra trở thành một hình ảnh và văn bản của nó không còn chọn được nữa.',
      },
      {
        q: 'OCR có gửi bản quét của tôi đến một dịch vụ trí tuệ nhân tạo nào không?',
        a: 'Không. Bộ máy nhận dạng văn bản cũng chạy ngay trong trình duyệt của bạn, và các tệp của nó được lưu trữ trên chính tên miền của chúng tôi — không có dịch vụ bên thứ ba nào được gọi tới. Chỉ riêng bộ máy được tải xuống một lần duy nhất; còn tài liệu của bạn thì không bao giờ rời khỏi thiết bị. Đây chính xác là điều mà phần lớn các bộ công cụ PDF trực tuyến khác không thể cam kết.',
      },
      {
        q: 'Ai đứng sau VellumPDF?',
        a: 'VellumPDF được thiết kế và phát triển bởi một nhà xuất bản độc lập có trụ sở tại bang Genève, không gọi vốn và không có nhà đầu tư nào cần làm hài lòng. Chính sự độc lập này cho phép chúng tôi giữ những tính năng thiết yếu miễn phí và từ chối mọi trình theo dõi hay quảng cáo.',
      },
    ],
  },
}

/**
 * Balisage schema.org FAQPage pour une langue.
 *
 * Google n'affiche le résultat enrichi que si les questions et réponses
 * balisées sont visibles à l'identique sur la page : elles le sont, puisque
 * les deux proviennent de FAQ_COPY.
 */
export function faqJsonLd(lang: Lang): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: FAQ_COPY[lang].items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}
