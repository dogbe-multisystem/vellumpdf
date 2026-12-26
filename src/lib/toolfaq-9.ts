import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/**
 * FAQ de l'outil « Monter un dossier ». Chaque réponse décrit ce que
 * `src/lib/dossier.ts` fait réellement — page de garde, seuil du sommaire,
 * paliers de compression, refus des pièces obligatoires manquantes — et rien
 * de plus.
 */
export const toolFaq9: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'monter-un-dossier': {
    fr: [
      {
        q: 'Que contient la page de garde ajoutée au début du dossier ?',
        a: 'Le titre que vous avez saisi, votre nom si vous l’avez renseigné, la date du jour et le nombre de pièces réunies. Elle n’est pas numérotée. Au-delà de deux pièces, une page de sommaire suit : chaque pièce y figure avec le numéro de page où elle commence réellement, pages de garde et de sommaire comprises. Un signet est en outre posé par pièce, pour que le volet de navigation du lecteur PDF mène directement à la bonne page.',
      },
      {
        q: 'Que se passe-t-il si le dossier dépasse la taille du portail ?',
        a: 'VellumPDF le compresse par paliers successifs — 200, 150, 120, 96 puis 72 points par pouce — et s’arrête au premier qui tient sous la limite. Le compte rendu indique lequel a été retenu : « compressé en 150 dpi pour tenir sous 10 Mo ». La compression transforme les pages en images : le texte n’y est plus sélectionnable, et les signets sont reposés après coup pour ne pas être perdus. Si même le dernier palier ne suffit pas, l’outil le dit et renvoie vers « Diviser par taille ».',
      },
      {
        q: 'Que fait l’outil s’il manque une pièce obligatoire ?',
        a: 'Il refuse de produire le dossier et nomme les pièces absentes. C’est volontaire : un dossier incomplet déposé est un dossier refusé, et la perte de temps est bien plus grande que la seconde gagnée. Si vous savez ce que vous faites — une pièce fournie par ailleurs, un dépôt en deux temps — cochez « Produire malgré les pièces manquantes » : le dossier est alors monté et le compte rendu liste noir sur blanc ce qui n’y est pas.',
      },
      {
        q: 'Quels formats peut-on déposer dans une case ?',
        a: 'Un PDF, une photo ou un scan (JPEG, PNG, WEBP) et un document Word, Excel ou PowerPoint au format récent (.docx, .xlsx, .pptx). Les photos deviennent une page A4 avec une marge ; l’option « Améliorer les photos » leur applique au passage le nettoyage de l’outil « Rendre un document lisible » — fond blanchi, contraste relevé. Les anciens formats binaires .doc, .xls et .ppt ne sont pas pris en charge.',
      },
      {
        q: 'Et si l’une des pièces est un PDF protégé ?',
        a: 'S’il s’agit d’une simple restriction — le document s’ouvre sans mot de passe mais interdit l’assemblage, comme beaucoup de relevés bancaires — VellumPDF retire la protection et le signale dans le compte rendu. Si un mot de passe d’ouverture est réellement exigé, il s’arrête et vous demande de déverrouiller la pièce d’abord, avec l’outil dédié. Il ne tente jamais de deviner un mot de passe.',
      },
      {
        q: 'Les pièces partent-elles quelque part pendant le montage ?',
        a: 'Non. La conversion, l’assemblage, la compression et la conversion PDF/A sont calculés par votre navigateur. Les exigences des portails affichées par l’outil sont écrites dans le code du site, avec l’adresse de la page où elles ont été lues et la date du relevé ; aucune requête n’est envoyée à ces portails. Fermez l’onglet sans télécharger et il ne reste rien, ici comme ailleurs.',
      },
    ],
    de: [
      {
        q: 'Was steht auf dem Deckblatt am Anfang des Dossiers?',
        a: 'Der Titel, den Sie eingegeben haben, Ihr Name, falls Sie ihn angegeben haben, das Tagesdatum und die Anzahl der zusammengeführten Unterlagen. Das Deckblatt wird nicht nummeriert. Ab drei Unterlagen folgt ein Inhaltsverzeichnis: Jede Unterlage erscheint dort mit der Seitenzahl, auf der sie tatsächlich beginnt, Deckblatt und Inhaltsverzeichnis mitgezählt. Zusätzlich wird pro Unterlage ein Lesezeichen gesetzt, damit die Navigationsleiste des PDF-Lesers direkt zur richtigen Seite führt.',
      },
      {
        q: 'Was geschieht, wenn das Dossier die Grösse des Portals überschreitet?',
        a: 'VellumPDF komprimiert es in aufeinanderfolgenden Stufen — 200, 150, 120, 96 und dann 72 Punkte pro Zoll — und hält bei der ersten Stufe an, die unter der Grenze bleibt. Der Bericht nennt die gewählte Stufe: «auf 150 dpi komprimiert, um unter 10 MB zu bleiben». Die Komprimierung macht aus den Seiten Bilder: Der Text ist dort nicht mehr auswählbar, und die Lesezeichen werden danach neu gesetzt, damit sie nicht verloren gehen. Reicht selbst die letzte Stufe nicht, sagt das Werkzeug es und verweist auf «Nach Grösse teilen».',
      },
      {
        q: 'Was tut das Werkzeug, wenn eine erforderliche Unterlage fehlt?',
        a: 'Es erstellt das Dossier nicht und nennt die fehlenden Unterlagen. Das ist Absicht: Ein unvollständig eingereichtes Dossier ist ein abgewiesenes Dossier, und der Zeitverlust ist weit grösser als die gewonnene Sekunde. Wenn Sie wissen, was Sie tun — eine anderweitig gelieferte Unterlage, eine Einreichung in zwei Schritten — wählen Sie «Trotz fehlender Unterlagen erstellen»: Das Dossier wird dann zusammengestellt, und der Bericht führt schwarz auf weiss auf, was fehlt.',
      },
      {
        q: 'Welche Formate lassen sich in ein Feld ablegen?',
        a: 'Ein PDF, ein Foto oder ein Scan (JPEG, PNG, WEBP) sowie ein Word-, Excel- oder PowerPoint-Dokument im neueren Format (.docx, .xlsx, .pptx). Fotos werden zu einer A4-Seite mit Rand; die Option «Fotos verbessern» wendet dabei die Reinigung des Werkzeugs «Dokument lesbar machen» an — aufgehellter Hintergrund, verstärkter Kontrast. Die alten Binärformate .doc, .xls und .ppt werden nicht unterstützt.',
      },
      {
        q: 'Und wenn eine der Unterlagen ein geschütztes PDF ist?',
        a: 'Handelt es sich nur um eine Einschränkung — das Dokument öffnet sich ohne Passwort, verbietet aber das Zusammenführen, wie viele Kontoauszüge —, entfernt VellumPDF den Schutz und hält es im Bericht fest. Wird wirklich ein Öffnungspasswort verlangt, hält es an und bittet Sie, die Unterlage zuerst mit dem entsprechenden Werkzeug zu entsperren. Es versucht nie, ein Passwort zu erraten.',
      },
      {
        q: 'Gehen die Unterlagen während des Zusammenstellens irgendwohin?',
        a: 'Nein. Umwandlung, Zusammenstellung, Komprimierung und PDF/A-Umwandlung rechnet Ihr Browser. Die angezeigten Portalanforderungen stehen im Code der Website, samt Adresse der Seite, auf der sie gelesen wurden, und Datum der Erhebung; an diese Portale wird keine Anfrage gesendet. Schliessen Sie den Tab, ohne herunterzuladen, bleibt nichts übrig — hier wie anderswo.',
      },
    ],
    it: [
      {
        q: 'Che cosa contiene la copertina aggiunta all’inizio del dossier?',
        a: 'Il titolo che ha inserito, il Suo nome se lo ha indicato, la data del giorno e il numero di documenti riuniti. La copertina non è numerata. Oltre i due documenti segue una pagina di indice: ogni documento vi compare con il numero di pagina in cui comincia davvero, copertina e indice compresi. Viene inoltre posto un segnalibro per documento, affinché il pannello di navigazione del lettore PDF porti direttamente alla pagina giusta.',
      },
      {
        q: 'Che cosa succede se il dossier supera la dimensione del portale?',
        a: 'VellumPDF lo comprime per gradi successivi — 200, 150, 120, 96 e poi 72 punti per pollice — e si ferma al primo che rientra sotto il limite. Il rapporto indica quale è stato scelto: «compresso a 150 dpi per rientrare sotto 10 MB». La compressione trasforma le pagine in immagini: il testo non è più selezionabile, e i segnalibri vengono riposti dopo per non andare perduti. Se nemmeno l’ultimo grado basta, lo strumento lo dichiara e rimanda a «Dividere per dimensione».',
      },
      {
        q: 'Che cosa fa lo strumento se manca un documento obbligatorio?',
        a: 'Rifiuta di produrre il dossier e nomina i documenti assenti. È voluto: un dossier incompleto depositato è un dossier rifiutato, e la perdita di tempo è ben maggiore del secondo guadagnato. Se sa quel che fa — un documento fornito per altra via, un deposito in due tempi — spunti «Produrre nonostante i documenti mancanti»: il dossier viene allora preparato e il rapporto elenca nero su bianco ciò che non c’è.',
      },
      {
        q: 'Quali formati si possono depositare in una casella?',
        a: 'Un PDF, una foto o una scansione (JPEG, PNG, WEBP) e un documento Word, Excel o PowerPoint in formato recente (.docx, .xlsx, .pptx). Le foto diventano una pagina A4 con un margine; l’opzione «Migliorare le foto» applica loro la pulizia dello strumento «Rendere leggibile un documento» — sfondo schiarito, contrasto rialzato. I vecchi formati binari .doc, .xls e .ppt non sono supportati.',
      },
      {
        q: 'E se uno dei documenti è un PDF protetto?',
        a: 'Se si tratta di una semplice restrizione — il documento si apre senza password ma vieta l’assemblaggio, come molti estratti conto — VellumPDF rimuove la protezione e lo segnala nel rapporto. Se è davvero richiesta una password di apertura, si ferma e Le chiede di sbloccare prima il documento, con lo strumento apposito. Non tenta mai di indovinare una password.',
      },
      {
        q: 'I documenti vanno da qualche parte durante la preparazione?',
        a: 'No. Conversione, assemblaggio, compressione e conversione in PDF/A sono calcolati dal Suo browser. Le esigenze dei portali mostrate dallo strumento sono scritte nel codice del sito, con l’indirizzo della pagina su cui sono state lette e la data del rilevamento; nessuna richiesta viene inviata a quei portali. Chiuda la scheda senza scaricare e non resta nulla, qui come altrove.',
      },
    ],
    en: [
      {
        q: 'What does the cover page added at the start of the file contain?',
        a: 'The title you typed, your name if you filled it in, today’s date and the number of documents brought together. The cover page is not numbered. Beyond two documents, a contents page follows: every document appears there with the page number where it actually starts, cover page and contents included. A bookmark is also set for each document, so the PDF reader’s navigation panel leads straight to the right page.',
      },
      {
        q: 'What happens if the file exceeds the portal’s size limit?',
        a: 'VellumPDF compresses it in successive steps — 200, 150, 120, 96 and then 72 dots per inch — and stops at the first one that fits under the limit. The report names the step it settled on: “compressed at 150 dpi to stay under 10 MB”. Compression turns the pages into images: their text is no longer selectable, and the bookmarks are put back afterwards so they are not lost. If even the last step is not enough, the tool says so and points to “Split by size”.',
      },
      {
        q: 'What does the tool do if a required document is missing?',
        a: 'It refuses to produce the file and names what is missing. That is deliberate: an incomplete file that has been submitted is a rejected file, and the time lost is far greater than the second saved. If you know what you are doing — a document supplied another way, a submission in two stages — tick “Produce despite the missing documents”: the file is then assembled, and the report lists in black and white what is not in it.',
      },
      {
        q: 'Which formats can be dropped into a slot?',
        a: 'A PDF, a photo or a scan (JPEG, PNG, WEBP), and a Word, Excel or PowerPoint document in the recent format (.docx, .xlsx, .pptx). Photos become an A4 page with a margin; the “Improve photos” option applies the cleanup from the “Make a document readable” tool along the way — whitened background, raised contrast. The old binary formats .doc, .xls and .ppt are not supported.',
      },
      {
        q: 'What if one of the documents is a protected PDF?',
        a: 'If it is merely a restriction — the document opens without a password but forbids assembly, as many bank statements do — VellumPDF removes the protection and records it in the report. If an opening password is genuinely required, it stops and asks you to unlock that document first, with the dedicated tool. It never tries to guess a password.',
      },
      {
        q: 'Do the documents go anywhere while the file is being assembled?',
        a: 'No. Conversion, assembly, compression and PDF/A conversion are computed by your browser. The portal requirements the tool displays are written into the site’s code, with the address of the page where they were read and the date they were checked; no request is sent to those portals. Close the tab without downloading and nothing is left, here or anywhere else.',
      },
    ],
    es: [
      {
        q: '¿Qué contiene la portada añadida al principio del expediente?',
        a: 'El título que ha escrito, su nombre si lo ha indicado, la fecha del día y el número de documentos reunidos. No está numerada. A partir de dos documentos, sigue una página de índice: cada documento aparece con el número de página en el que realmente empieza, incluidas la portada y el índice. Además, se coloca un marcador por documento, para que el panel de navegación del lector de PDF lleve directamente a la página correcta.',
      },
      {
        q: '¿Qué ocurre si el expediente supera el tamaño del portal?',
        a: 'VellumPDF lo comprime por niveles sucesivos — 200, 150, 120, 96 y luego 72 puntos por pulgada — y se detiene en el primero que cabe bajo el límite. El informe indica cuál se ha elegido: «comprimido a 150 dpi para quedar por debajo de 10 MB». La compresión convierte las páginas en imágenes: el texto deja de poder seleccionarse, y los marcadores se vuelven a colocar después para no perderse. Si ni siquiera el último nivel basta, la herramienta lo indica y remite a «Dividir por tamaño».',
      },
      {
        q: '¿Qué hace la herramienta si falta un documento obligatorio?',
        a: 'Se niega a generar el expediente y nombra los documentos ausentes. Es intencionado: un expediente incompleto presentado es un expediente rechazado, y la pérdida de tiempo es mucho mayor que el segundo ganado. Si sabe lo que hace — un documento entregado por otra vía, una presentación en dos tiempos — marque «Generar a pesar de los documentos faltantes»: el expediente se monta entonces y el informe enumera con claridad lo que falta.',
      },
      {
        q: '¿Qué formatos se pueden depositar en una casilla?',
        a: 'Un PDF, una foto o un escaneado (JPEG, PNG, WEBP) y un documento Word, Excel o PowerPoint en formato reciente (.docx, .xlsx, .pptx). Las fotos se convierten en una página A4 con margen; la opción «Mejorar las fotos» les aplica de paso la limpieza de la herramienta «Hacer legible un documento» — fondo blanqueado, contraste realzado. Los antiguos formatos binarios .doc, .xls y .ppt no son compatibles.',
      },
      {
        q: '¿Y si uno de los documentos es un PDF protegido?',
        a: 'Si se trata de una simple restricción — el documento se abre sin contraseña pero prohíbe el ensamblaje, como ocurre con muchos extractos bancarios — VellumPDF retira la protección y lo indica en el informe. Si realmente se exige una contraseña de apertura, se detiene y le pide que desbloquee antes el documento con la herramienta correspondiente. Nunca intenta adivinar una contraseña.',
      },
      {
        q: '¿Los documentos van a algún sitio durante el montaje?',
        a: 'No. La conversión, el ensamblaje, la compresión y la conversión a PDF/A se calculan en su navegador. Los requisitos de los portales que muestra la herramienta están escritos en el código del sitio, con la dirección de la página donde se leyeron y la fecha de la comprobación; no se envía ninguna solicitud a esos portales. Cierre la pestaña sin descargar y no queda nada, ni aquí ni en otro lugar.',
      },
    ],
    pt: [
      {
        q: 'O que contém a página de rosto acrescentada no início do dossiê?',
        a: 'O título que você digitou, o seu nome se você o informou, a data do dia e o número de documentos reunidos. Ela não é numerada. A partir de dois documentos, segue-se uma página de sumário: cada documento aparece com o número da página em que realmente começa, incluindo a página de rosto e o sumário. Além disso, é colocado um marcador por documento, para que o painel de navegação do leitor de PDF leve diretamente à página certa.',
      },
      {
        q: 'O que acontece se o dossiê ultrapassar o tamanho do portal?',
        a: 'O VellumPDF o comprime em níveis sucessivos — 200, 150, 120, 96 e depois 72 pontos por polegada — e para no primeiro que fica abaixo do limite. O relatório indica qual foi escolhido: «comprimido a 150 dpi para ficar abaixo de 10 MB». A compressão transforma as páginas em imagens: o texto deixa de ser selecionável, e os marcadores são recolocados depois para não se perderem. Se nem o último nível bastar, a ferramenta avisa e indica «Dividir por tamanho».',
      },
      {
        q: 'O que a ferramenta faz se faltar um documento obrigatório?',
        a: 'Ela se recusa a gerar o dossiê e nomeia os documentos ausentes. É intencional: um dossiê incompleto entregue é um dossiê recusado, e a perda de tempo é muito maior que o segundo ganho. Se você sabe o que está fazendo — um documento entregue por outro caminho, uma entrega em duas etapas — marque «Gerar mesmo com documentos faltando»: o dossiê é então montado e o relatório lista com clareza o que falta.',
      },
      {
        q: 'Que formatos podem ser depositados em uma casa?',
        a: 'Um PDF, uma foto ou uma digitalização (JPEG, PNG, WEBP) e um documento Word, Excel ou PowerPoint em formato recente (.docx, .xlsx, .pptx). As fotos são convertidas em uma página A4 com margem; a opção «Melhorar as fotos» aplica a elas, de passagem, a limpeza da ferramenta «Tornar um documento legível» — fundo clareado, contraste reforçado. Os antigos formatos binários .doc, .xls e .ppt não são compatíveis.',
      },
      {
        q: 'E se um dos documentos for um PDF protegido?',
        a: 'Se for uma simples restrição — o documento abre sem senha, mas proíbe a montagem, como acontece com muitos extratos bancários — o VellumPDF remove a proteção e indica isso no relatório. Se uma senha de abertura for realmente exigida, ele para e pede que você desbloqueie antes o documento com a ferramenta correspondente. Ele nunca tenta adivinhar uma senha.',
      },
      {
        q: 'Os documentos vão a algum lugar durante a montagem?',
        a: 'Não. A conversão, a montagem, a compressão e a conversão para PDF/A são calculadas no seu navegador. Os requisitos dos portais que a ferramenta exibe estão escritos no código do site, com o endereço da página onde foram lidos e a data da verificação; nenhuma requisição é enviada a esses portais. Feche a aba sem baixar e não resta nada, nem aqui nem em outro lugar.',
      },
    ],
    hi: [
      {
        q: 'आवेदन फ़ाइल की शुरुआत में जोड़े गए कवर पेज में क्या होता है?',
        a: 'आपका लिखा शीर्षक, आपका नाम (अगर आपने भरा हो), आज की तारीख़ और जुड़े हुए कागज़ात की संख्या। उसकी पृष्ठ संख्या नहीं डाली जाती। दो से ज़्यादा कागज़ात होने पर विषय-सूची का एक पृष्ठ आता है: उसमें हर कागज़ उस पृष्ठ संख्या के साथ दिखता है जहाँ वह असल में शुरू होता है, कवर और विषय-सूची के पृष्ठ गिनकर। साथ में हर कागज़ के लिए एक बुकमार्क भी लगाया जाता है, ताकि PDF रीडर का नेविगेशन पैनल सीधे सही पृष्ठ पर ले जाए।',
      },
      {
        q: 'अगर फ़ाइल पोर्टल की सीमा से बड़ी हो जाए तो क्या होता है?',
        a: 'VellumPDF उसे क्रमिक स्तरों में कंप्रेस करता है — 200, 150, 120, 96 और फिर 72 पॉइंट प्रति इंच — और पहले उस स्तर पर रुक जाता है जो सीमा के भीतर आ जाए। रिपोर्ट बताती है कि कौन सा चुना गया: “10 MB के भीतर आने के लिए 150 dpi पर कंप्रेस किया गया”। कंप्रेशन पृष्ठों को इमेज में बदल देता है: टेक्स्ट अब चुना नहीं जा सकता, और बुकमार्क बाद में फिर से लगाए जाते हैं ताकि खो न जाएँ। अगर आख़िरी स्तर भी काफ़ी न हो, तो टूल यह बता देता है और “आकार के अनुसार विभाजित करें” की ओर भेजता है।',
      },
      {
        q: 'अगर कोई ज़रूरी कागज़ गायब हो तो टूल क्या करता है?',
        a: 'वह फ़ाइल बनाने से इनकार करता है और गायब कागज़ों के नाम बताता है। यह जानबूझकर है: जमा की गई अधूरी फ़ाइल अस्वीकृत फ़ाइल है, और समय की बर्बादी बचाए गए सेकंड से कहीं ज़्यादा होती है। अगर आप जानते हैं कि आप क्या कर रहे हैं — कोई कागज़ कहीं और से दिया गया है, दो चरणों में जमा करना है — तो “गायब कागज़ात के बावजूद बनाएँ” चुनें: तब फ़ाइल बन जाती है और रिपोर्ट साफ़-साफ़ लिख देती है कि उसमें क्या नहीं है।',
      },
      {
        q: 'एक खाने में कौन-से फ़ॉर्मेट डाले जा सकते हैं?',
        a: 'एक PDF, एक फ़ोटो या स्कैन (JPEG, PNG, WEBP) और नए फ़ॉर्मेट (.docx, .xlsx, .pptx) में Word, Excel या PowerPoint दस्तावेज़। फ़ोटो हाशिये के साथ A4 पृष्ठ बन जाती हैं; “फ़ोटो बेहतर बनाएँ” विकल्प इसी बीच उन पर “दस्तावेज़ को पढ़ने योग्य बनाएँ” टूल की सफ़ाई लगा देता है — सफ़ेद की गई पृष्ठभूमि, बढ़ा हुआ कंट्रास्ट। पुराने बाइनरी फ़ॉर्मेट .doc, .xls और .ppt समर्थित नहीं हैं।',
      },
      {
        q: 'और अगर कोई कागज़ सुरक्षित PDF हो?',
        a: 'अगर वह सिर्फ़ एक पाबंदी है — दस्तावेज़ बिना पासवर्ड के खुलता है पर जोड़ने की मनाही है, जैसा कई बैंक स्टेटमेंट में होता है — तो VellumPDF सुरक्षा हटा देता है और रिपोर्ट में बता देता है। अगर खोलने के लिए सचमुच पासवर्ड चाहिए, तो वह रुक जाता है और आपसे पहले उस कागज़ को समर्पित टूल से अनलॉक करने को कहता है। वह कभी पासवर्ड का अंदाज़ा लगाने की कोशिश नहीं करता।',
      },
      {
        q: 'क्या जोड़ने के दौरान कागज़ात कहीं भेजे जाते हैं?',
        a: 'नहीं। रूपांतरण, जोड़ना, कंप्रेशन और PDF/A रूपांतरण आपके ब्राउज़र में गणना होते हैं। टूल जो पोर्टलों की आवश्यकताएँ दिखाता है, वे साइट के कोड में लिखी हैं, उस पृष्ठ के पते और जाँच की तारीख़ के साथ जहाँ वे पढ़ी गईं; इन पोर्टलों को कोई अनुरोध नहीं भेजा जाता। डाउनलोड किए बिना टैब बंद करें और यहाँ कुछ नहीं बचता, कहीं और भी नहीं।',
      },
    ],
    ar: [
      {
        q: 'ماذا تحتوي صفحة الغلاف المضافة إلى بداية ملف الطلب؟',
        a: 'العنوان الذي أدخلته، واسمك إن أدخلته، وتاريخ اليوم، وعدد المستندات المجمَّعة. ولا تُرقَّم. وإذا زادت المستندات على اثنين، تليها صفحة فهرس: يرد فيها كل مستند مع رقم الصفحة التي يبدأ فيها فعلًا، بما فيها صفحتا الغلاف والفهرس. وتوضع علاوة على ذلك إشارة مرجعية لكل مستند، لتقود لوحة التنقل في قارئ PDF مباشرة إلى الصفحة الصحيحة.',
      },
      {
        q: 'ماذا يحدث إذا تجاوز ملف الطلب حجم البوابة؟',
        a: 'يضغطه VellumPDF على مراحل متتالية — 200 و150 و120 و96 ثم 72 نقطة في البوصة — ويتوقف عند أول مرحلة تقع دون الحد. ويبيّن التقرير أيها اعتُمدت: «تم الضغط بدقة 150 dpi ليبقى دون 10 م.ب». ويحوّل الضغط الصفحات إلى صور: فلا يبقى النص قابلًا للتحديد، وتُوضع الإشارات المرجعية من جديد بعد ذلك حتى لا تضيع. وإذا لم تكفِ حتى المرحلة الأخيرة، تقول الأداة ذلك وتحيل إلى «التقسيم حسب الحجم».',
      },
      {
        q: 'ماذا تفعل الأداة إذا نقص مستند إلزامي؟',
        a: 'ترفض إنتاج ملف الطلب وتسمّي المستندات الغائبة. وهذا مقصود: فملف ناقص يُودَع هو ملف مرفوض، وضياع الوقت أكبر بكثير من الثانية المكتسبة. وإذا كنت تعلم ما تفعل — مستند يُقدَّم من جهة أخرى، أو إيداع على مرحلتين — فحدّد «الإنتاج رغم المستندات الناقصة»: فيُجمَّع ملف الطلب ويسرد التقرير أسود على أبيض ما ليس فيه.',
      },
      {
        q: 'ما الصيغ التي يمكن إفلاتها في خانة؟',
        a: 'ملف PDF، أو صورة أو مسح ضوئي (JPEG وPNG وWEBP)، ومستند Word أو Excel أو PowerPoint بالصيغة الحديثة (.docx و.xlsx و.pptx). وتصبح الصور صفحة A4 بهامش؛ ويطبّق عليها الخيار «تحسين الصور» في أثنائه تنظيف أداة «جعل المستند مقروءًا» — خلفية أنصع وتباين أعلى. ولا تُدعم الصيغ الثنائية القديمة .doc و.xls و.ppt.',
      },
      {
        q: 'وماذا لو كان أحد المستندات ملف PDF محميًا؟',
        a: 'إذا كان الأمر مجرد قيد — يُفتح المستند دون كلمة مرور لكنه يمنع التجميع، كما في كثير من كشوف الحساب المصرفي — يزيل VellumPDF الحماية ويشير إلى ذلك في التقرير. وإذا كانت كلمة مرور الفتح مطلوبة فعلًا، يتوقف ويطلب منك إزالة الحماية عن المستند أولًا، بالأداة المخصصة. ولا يحاول أبدًا تخمين كلمة مرور.',
      },
      {
        q: 'هل تذهب المستندات إلى مكان ما أثناء التجميع؟',
        a: 'لا. يُحسب التحويل والتجميع والضغط وتحويل PDF/A بواسطة متصفحك. أما متطلبات البوابات التي تعرضها الأداة فمكتوبة في شيفرة الموقع، مع عنوان الصفحة التي قُرئت فيها وتاريخ الرصد؛ ولا يُرسل أي طلب إلى هذه البوابات. وإذا أغلقت علامة التبويب دون تنزيل، فلا يبقى شيء، هنا كما في أي مكان آخر.',
      },
    ],
    th: [
      {
        q: 'หน้าปกที่เพิ่มไว้ต้นแฟ้มมีอะไรบ้าง',
        a: 'ชื่อแฟ้มที่คุณป้อน ชื่อของคุณหากกรอกไว้ วันที่ปัจจุบัน และจำนวนเอกสารที่รวม หน้าปกไม่มีเลขหน้า หากมีเอกสารเกินสองรายการ จะมีหน้าสารบัญตามมา โดยแต่ละรายการแสดงเลขหน้าที่เริ่มจริง รวมหน้าปกและหน้าสารบัญ และมีบุ๊กมาร์กหนึ่งรายการต่อเอกสาร เพื่อให้แผงนำทางของโปรแกรมอ่าน PDF ไปยังหน้าที่ถูกต้องโดยตรง',
      },
      {
        q: 'จะเกิดอะไรขึ้นหากแฟ้มเกินขนาดของพอร์ทัล',
        a: 'VellumPDF บีบอัดเป็นขั้น ๆ คือ 200, 150, 120, 96 แล้ว 72 จุดต่อนิ้ว และหยุดที่ขั้นแรกที่อยู่ใต้ขีดจำกัด รายงานระบุว่าเลือกขั้นใด เช่น “บีบอัดที่ 150 dpi เพื่อให้ต่ำกว่า 10 MB” การบีบอัดเปลี่ยนหน้าเป็นรูปภาพ ข้อความจึงเลือกไม่ได้อีก และบุ๊กมาร์กจะถูกใส่กลับภายหลังเพื่อไม่ให้สูญหาย หากแม้ขั้นสุดท้ายก็ยังไม่พอ เครื่องมือจะแจ้งและแนะนำไปที่ “แยกตามขนาด”',
      },
      {
        q: 'เครื่องมือทำอย่างไรหากขาดเอกสารที่จำเป็น',
        a: 'เครื่องมือปฏิเสธที่จะสร้างแฟ้มและระบุชื่อเอกสารที่ขาด นี่เป็นความตั้งใจ แฟ้มที่ไม่ครบเมื่อยื่นก็คือแฟ้มที่ถูกปฏิเสธ และเวลาที่เสียไปมากกว่าวินาทีที่ประหยัดได้มาก หากคุณรู้ว่ากำลังทำอะไร เช่น เอกสารที่ส่งมาจากที่อื่น หรือยื่นสองครั้ง ให้เลือก “สร้างไฟล์แม้ขาดเอกสาร” แฟ้มจะถูกจัดทำ และรายงานจะระบุสิ่งที่ไม่มีอยู่เป็นลายลักษณ์อักษรชัดเจน',
      },
      {
        q: 'วางไฟล์รูปแบบใดในแต่ละช่องได้บ้าง',
        a: 'PDF รูปถ่ายหรือภาพสแกน (JPEG, PNG, WEBP) และเอกสาร Word, Excel หรือ PowerPoint ในรูปแบบรุ่นใหม่ (.docx, .xlsx, .pptx) รูปถ่ายกลายเป็นหน้า A4 พร้อมระยะขอบ ตัวเลือก “ปรับปรุงรูปถ่าย” ใช้การทำความสะอาดของเครื่องมือ “ทำให้เอกสารอ่านออก” ได้แก่ พื้นหลังขาวขึ้น คอนทราสต์สูงขึ้น ไม่รองรับรูปแบบไบนารีเก่า .doc, .xls และ .ppt',
      },
      {
        q: 'แล้วถ้าเอกสารหนึ่งเป็น PDF ที่ป้องกันไว้ล่ะ',
        a: 'หากเป็นเพียงข้อจำกัด คือเอกสารเปิดได้โดยไม่ใช้รหัสผ่านแต่ห้ามการประกอบ เหมือนรายการเดินบัญชีธนาคารหลายฉบับ VellumPDF จะลบการป้องกันและแจ้งในรายงาน หากต้องใช้รหัสผ่านสำหรับเปิดไฟล์จริง ๆ เครื่องมือจะหยุดและขอให้คุณปลดล็อกเอกสารนั้นก่อน ด้วยเครื่องมือเฉพาะ เครื่องมือไม่เคยพยายามเดารหัสผ่าน',
      },
      {
        q: 'เอกสารถูกส่งไปที่ไหนระหว่างการจัดทำหรือไม่',
        a: 'ไม่ การแปลง การประกอบ การบีบอัด และการแปลงเป็น PDF/A คำนวณโดยเบราว์เซอร์ของคุณ ข้อกำหนดของพอร์ทัลที่เครื่องมือแสดงถูกเขียนไว้ในโค้ดของเว็บไซต์ พร้อมที่อยู่ของหน้าที่อ่านพบและวันที่บันทึก ไม่มีคำขอใดถูกส่งไปยังพอร์ทัลเหล่านั้น ปิดแท็บโดยไม่ดาวน์โหลดก็ไม่เหลืออะไร ที่นี่เหมือนที่อื่น',
      },
    ],
    ja: [
      {
        q: '書類一式の冒頭に加えられる表紙には、何が含まれますか？',
        a: '入力したタイトル、お名前（入力した場合）、その日の日付、まとめたドキュメントの数です。番号は付きません。2つ以上のドキュメントがある場合は、そのあとに、目次ページが続きます。各ドキュメントが、実際に始まるページの番号とともに表示されます。表紙と目次も含めた番号です。さらに、ドキュメントごとに1つ、しおりが付くので、PDFビューアーの移動パネルから、正しいページへ直接移動できます。',
      },
      {
        q: '書類一式が、ポータルのサイズを超えると、どうなりますか？',
        a: 'VellumPDFは、段階的に、200、150、120、96、そして72ドット/インチの順に圧縮し、上限を下回った最初のレベルで止まります。レポートには、選ばれたものが示されます。「10 MBを下回るよう、150 dpiに圧縮しました」のように。圧縮は、ページを画像に変換するので、テキストは選択できなくなります。しおりは、失われないよう、あとから付け直されます。最後のレベルでも足りない場合は、ツールが警告し、「サイズで分割」を案内します。',
      },
      {
        q: '必須の書類が不足している場合、ツールはどうしますか？',
        a: '書類一式の作成を拒み、足りないドキュメントの名前を挙げます。これは意図的です。不完全な書類一式を出せば、それは差し戻される書類一式になり、失う時間は、得られる数秒より、ずっと大きいからです。ご自分が何をしているかわかっている場合（別の経路で渡した書類、2段階での提出）は、「書類が足りなくても作成する」にチェックを入れてください。書類一式は組み立てられ、レポートには、足りないものが、はっきり一覧になります。',
      },
      {
        q: '1つの欄に、どんな形式をドロップできますか？',
        a: 'PDF、写真やスキャン（JPEG、PNG、WEBP）、そして最近の形式（.docx、.xlsx、.pptx）のWord、Excel、PowerPointのドキュメントです。写真は、余白付きのA4の1ページに変換されます。「写真を補正」のオプションは、ついでに、「書類を読みやすくする」ツールのクリーンアップ（背景を明るくし、コントラストを強める）を適用します。古いバイナリ形式の.doc、.xls、.pptには、対応していません。',
      },
      {
        q: '書類の1つが、保護されたPDFだった場合は？',
        a: '単なる制限（パスワードなしで開けるが、組み立てを禁じている。多くの銀行の取引明細書がそうです）なら、VellumPDFは保護を外し、そのことをレポートに示します。開くためのパスワードが本当に必要な場合は、そこで止まり、先に、対応するツールでドキュメントのロックを解除するよう求めます。パスワードを推測することは、決してありません。',
      },
      {
        q: '組み立ての間に、書類はどこかに送られますか？',
        a: 'いいえ。変換、組み立て、圧縮、PDF/Aへの変換は、お使いのブラウザー内で計算されます。ツールが表示するポータルの要件は、サイトのコードの中に、それを確認したページのアドレスと確認日とともに書かれており、それらのポータルへリクエストが送られることはありません。ダウンロードせずにタブを閉じれば、何も残りません。ここにも、ほかの場所にも。',
      },
    ],
    uk: [
      {
        q: 'Що містить титульна сторінка, додана на початку досьє?',
        a: 'Введений Вами заголовок, Ваше імʼя, якщо Ви його вказали, сьогоднішня дата та кількість зібраних документів. Вона не нумерується. Від двох документів далі йде сторінка змісту: кожен документ указано зі справжнім номером сторінки, з якої він починається, зі сторінками титульною та змісту включно. Окрім того, на кожен документ ставиться закладка, щоб панель навігації програми для PDF вела безпосередньо до потрібної сторінки.',
      },
      {
        q: 'Що буде, якщо досьє перевищує розмір порталу?',
        a: 'VellumPDF стискає його послідовними ступенями (200, 150, 120, 96, а потім 72 точки на дюйм) і зупиняється на першому, що вміщується під лімітом. Звіт указує, який було обрано: «стиснуто до 150 dpi, щоб вміститися під 10 МБ». Стиснення перетворює сторінки на зображення: текст у них більше не придатний для виділення, а закладки ставляться потім заново, щоб їх не втратити. Якщо навіть останнього ступеня недостатньо, інструмент про це повідомляє й відсилає до «Розділити за розміром».',
      },
      {
        q: 'Що робить інструмент, якщо бракує обовʼязкового документа?',
        a: 'Він відмовляється створювати досьє й називає відсутні документи. Це свідомо: подане неповне досьє є відхиленим досьє, а втрата часу значно більша, ніж виграна секунда. Якщо Ви знаєте, що робите (документ надано деінде, подання у два етапи), позначте «Створити, навіть якщо бракує документів»: тоді досьє збирається, а звіт чорним по білому перелічує те, чого в ньому немає.',
      },
      {
        q: 'Які формати можна перетягнути в клітинку?',
        a: 'PDF, фото чи скан (JPEG, PNG, WEBP) і документ Word, Excel чи PowerPoint у чинному форматі (.docx, .xlsx, .pptx). Фото стають сторінкою A4 з полем; опція «Покращити фото» попутно застосовує до них очищення інструмента «Зробити документ читабельним»: освітлене тло, підвищений контраст. Старі двійкові формати .doc, .xls і .ppt не підтримуються.',
      },
      {
        q: 'А якщо один із документів є захищеним PDF?',
        a: 'Якщо це просте обмеження (документ відкривається без пароля, але забороняє складання, як багато банківських виписок), VellumPDF знімає захист і повідомляє про це у звіті. Якщо пароль для відкриття справді вимагається, він зупиняється й просить спершу розблокувати документ за допомогою окремого інструмента. Він ніколи не намагається вгадати пароль.',
      },
      {
        q: 'Чи документи кудись надсилаються під час складання?',
        a: 'Ні. Конвертацію, складання, стиснення й конвертацію у PDF/A обчислює Ваш браузер. Вимоги порталів, які показує інструмент, записані в коді сайту, разом з адресою сторінки, на якій їх прочитано, і датою перегляду; жодного запиту до цих порталів не надсилається. Закрийте вкладку, не завантаживши, і нічого не залишиться, тут як і деінде.',
      },
    ],
    ko: [
      {
        q: '서류 앞부분에 추가되는 표지에는 무엇이 들어 있나요?',
        a: '입력한 제목, 입력했다면 이름, 오늘 날짜, 모은 문서의 수입니다. 표지에는 번호가 매겨지지 않습니다. 문서가 둘 이상이면 목차 페이지가 이어지며, 각 문서가 표지와 목차를 포함하여 실제로 시작하는 페이지 번호와 함께 표시됩니다. 또한 문서마다 책갈피가 하나씩 추가되어, PDF 뷰어의 탐색 패널에서 바로 올바른 페이지로 이동할 수 있습니다.',
      },
      {
        q: '서류가 포털의 용량을 넘으면 어떻게 되나요?',
        a: 'VellumPDF는 200, 150, 120, 96, 72 pixels per inch로 단계적으로 압축하며 제한 이하가 되는 첫 단계에서 멈춥니다. 보고서에 어느 단계가 선택되었는지 표시됩니다: 「10 MB 이하로 맞추기 위해 150 dpi로 압축했습니다」. 압축하면 페이지가 이미지로 바뀌어 텍스트를 더 이상 선택할 수 없게 되며, 책갈피는 나중에 다시 넣어서 사라지지 않게 합니다. 마지막 단계로도 부족하면 도구가 알려 주고 「용량별 분할」을 안내합니다.',
      },
      {
        q: '필수 서류가 빠져 있으면 도구는 어떻게 하나요?',
        a: '서류 만들기를 거부하고 빠진 서류의 이름을 알려 줍니다. 의도된 동작입니다. 불완전한 서류를 제출하면 반려되므로 시간 손실이 몇 초의 이득보다 훨씬 큽니다. 무엇을 하는지 알고 있다면(다른 경로로 제출한 서류, 두 단계로 나누어 하는 제출) 「서류가 빠져 있어도 만들기」를 선택하세요. 그러면 서류가 만들어지며 보고서에 빠진 것이 분명하게 나열됩니다.',
      },
      {
        q: '서류 항목마다 어떤 형식을 올릴 수 있나요?',
        a: 'PDF, 사진이나 스캔본(JPEG, PNG, WEBP), 최신 형식의 Word, Excel, PowerPoint 문서(.docx, .xlsx, .pptx)입니다. 사진은 여백이 있는 A4 페이지로 변환되며, 「사진 개선」 옵션은 「문서를 읽기 쉽게 만들기」 도구의 정리, 즉 배경을 밝게 하고 대비를 높이는 처리를 그 사진에 함께 적용합니다. 구형 바이너리 형식인 .doc, .xls, .ppt는 지원되지 않습니다.',
      },
      {
        q: '서류 중 하나가 보호된 PDF라면 어떻게 되나요?',
        a: '단순한 제한(문서가 비밀번호 없이 열리지만 조립을 금지하는 경우로, 많은 은행 거래 내역서가 그렇습니다)이라면 VellumPDF가 보호를 해제하고 보고서에 이를 표시합니다. 열기 비밀번호가 실제로 필요한 경우에는 중단하고 먼저 해당 도구로 문서의 잠금을 해제하라고 요청합니다. 비밀번호를 추측하려 하지 않습니다.',
      },
      {
        q: '조립하는 동안 서류가 어딘가로 가나요?',
        a: '아니요. 변환, 조립, 압축, PDF/A 변환은 브라우저에서 계산됩니다. 도구가 표시하는 포털의 요구 사항은 사이트의 코드에 확인한 페이지의 주소와 검증 날짜와 함께 적혀 있으며, 해당 포털에는 어떤 요청도 전송되지 않습니다. 내려받지 않고 탭을 닫으면 이곳에도 다른 곳에도 아무것도 남지 않습니다.',
      },
    ],
    ru: [
      {
        q: 'Что содержит титульный лист, добавляемый в начало досье?',
        a: 'Введённое вами название, ваше имя, если вы его указали, сегодняшнюю дату и число собранных документов. Он не нумеруется. Если документов больше двух, следом идёт страница оглавления: в ней каждый документ указан с номером страницы, на которой он реально начинается, считая титульный лист и оглавление. Кроме того, для каждого документа ставится закладка, чтобы панель навигации программы просмотра PDF вела прямо на нужную страницу.',
      },
      {
        q: 'Что будет, если досье превышает размер, допустимый порталом?',
        a: 'VellumPDF сжимает его последовательными ступенями — 200, 150, 120, 96, затем 72 точки на дюйм — и останавливается на первой, которая укладывается в лимит. Отчёт указывает, какая была выбрана: «сжато до 150 dpi, чтобы уложиться в 10 МБ». Сжатие превращает страницы в изображения: текст в них больше не выделяется, а закладки расставляются заново, чтобы не потеряться. Если не хватает даже последней ступени, инструмент так и говорит и отсылает к «Разделить по размеру».',
      },
      {
        q: 'Что делает инструмент, если не хватает обязательного документа?',
        a: 'Он отказывается создавать досье и называет отсутствующие документы. Это намеренно: поданное неполное досье — это отклонённое досье, а потеря времени куда больше выигранной секунды. Если вы знаете, что делаете, — документ предоставляется отдельно, подача в два приёма, — отметьте «Создать, несмотря на недостающие документы»: тогда досье собирается, а отчёт чёрным по белому перечисляет, чего в нём нет.',
      },
      {
        q: 'Какие форматы можно загрузить в одну ячейку?',
        a: 'PDF, фотографию или скан (JPEG, PNG, WEBP) и документ Word, Excel или PowerPoint в новом формате (.docx, .xlsx, .pptx). Фотографии становятся страницей A4 с полем; параметр «Улучшить фотографии» заодно применяет к ним очистку инструмента «Сделать документ читаемым» — отбеленный фон, повышенный контраст. Старые двоичные форматы .doc, .xls и .ppt не поддерживаются.',
      },
      {
        q: 'А если один из документов — защищённый PDF?',
        a: 'Если это простое ограничение — документ открывается без пароля, но запрещает сборку, как у многих банковских выписок, — VellumPDF снимает защиту и отмечает это в отчёте. Если действительно требуется пароль на открытие, он останавливается и просит сначала разблокировать документ специальным инструментом. Он никогда не пытается угадать пароль.',
      },
      {
        q: 'Уходят ли документы куда-либо во время сборки?',
        a: 'Нет. Преобразование, сборка, сжатие и преобразование в PDF/A вычисляются вашим браузером. Требования порталов, показываемые инструментом, записаны в коде сайта вместе с адресом страницы, на которой они были прочитаны, и датой получения сведений; к этим порталам не отправляется ни одного запроса. Закройте вкладку, не скачав, — и ничего не останется, здесь, как и везде.',
      },
    ],
    zh: [
      {
        q: '添加在材料包开头的封面，包含什么内容？',
        a: '您填写的标题，如果您填写了姓名，则包括您的姓名，当天的日期，以及合并的材料数量。封面不编页码。材料超过两项时，随后会有一页目录：每项材料都列在其中，并给出它实际起始的页码，封面页和目录页也计算在内。此外，每项材料还会设置一个书签，使 PDF 阅读器的导航窗格，可以直接跳转到正确的页面。',
      },
      {
        q: '如果材料包超出了门户的大小限制，会怎样？',
        a: 'VellumPDF 会分档逐级压缩——每英寸 200、150、120、96，然后是 72 点——并在第一个低于限制的档位停下。报告会说明采用了哪一档：“已压缩为 150 dpi，以控制在 10 MB 以内”。压缩会把页面变成图像：其中的文字不能再被选中，而书签会在事后重新设置，以免丢失。如果连最后一档也不够，工具会如实说明，并引导您去使用“按大小拆分”。',
      },
      {
        q: '如果缺少必需的材料，工具会怎么做？',
        a: '它会拒绝生成材料包，并点名指出缺少的材料。这是有意为之：提交一份不完整的材料，就等于被拒收，浪费的时间，远远超过节省下来的那一秒。如果您清楚自己在做什么——某项材料另外提供，或者分两次提交——请勾选“即使缺少材料，也照常生成”：材料包会照常整理，报告则会白纸黑字地列出缺少的内容。',
      },
      {
        q: '一个格子里可以放入哪些格式？',
        a: '一个 PDF、一张照片或扫描件（JPEG、PNG、WEBP），以及较新格式（.docx、.xlsx、.pptx）的 Word、Excel 或 PowerPoint 文档。照片会变成带页边距的一页 A4；“优化照片”选项，会顺带对它们应用“让文档变得清晰可读”工具的清理——背景变白，对比度提高。旧的二进制格式 .doc、.xls 和 .ppt 不受支持。',
      },
      {
        q: '如果其中一项材料是受保护的 PDF 呢？',
        a: '如果只是一项限制——文档无需密码就能打开，但禁止组合，许多银行对账单就是这样——VellumPDF 会移除保护，并在报告中指出这一点。如果确实需要打开密码，它会停下来，请您先用专用的工具，把这项材料解除密码。它绝不会去猜测密码。',
      },
      {
        q: '在整理期间，这些材料会被发送到什么地方吗？',
        a: '不会。转换、组装、压缩和 PDF/A 转换，都由您的浏览器计算。工具所显示的各个门户的要求，写在本站的代码里，附有查阅这些要求的页面地址和查阅日期；不会向这些门户发送任何请求。关闭标签页而不下载，就什么也不会留下，这里和别处都一样。',
      },
    ],
    pl: [
      {
        q: 'Co zawiera strona tytułowa dodana na początku teczki?',
        a: 'Tytuł, który wpisałeś, Twoje imię i nazwisko, jeśli je podałeś, dzisiejszą datę i liczbę zebranych dokumentów. Nie jest numerowana. Od dwóch dokumentów następuje strona spisu treści: każdy dokument pojawia się z numerem strony, na której faktycznie się zaczyna, wliczając stronę tytułową i spis treści. Ponadto dla każdego dokumentu umieszczana jest zakładka, aby panel nawigacji czytnika PDF prowadził bezpośrednio do właściwej strony.',
      },
      {
        q: 'Co się dzieje, jeśli teczka przekroczy rozmiar dopuszczony przez portal?',
        a: 'VellumPDF kompresuje ją kolejnymi poziomami — 200, 150, 120, 96, a następnie 72 punkty na cal — i zatrzymuje się na pierwszym, który mieści się poniżej limitu. Raport wskazuje, który został wybrany: „skompresowano do 150 dpi, aby zmieścić się poniżej 10 MB”. Kompresja zamienia strony w obrazy: tekst przestaje być zaznaczalny, a zakładki są potem przywracane, aby się nie zgubiły. Jeśli nawet ostatni poziom nie wystarczy, narzędzie ostrzega i wskazuje „Podziel według rozmiaru”.',
      },
      {
        q: 'Co robi narzędzie, jeśli brakuje obowiązkowego dokumentu?',
        a: 'Odmawia utworzenia teczki i wymienia brakujące dokumenty. To celowe: niekompletna teczka to odrzucona teczka, a strata czasu jest znacznie większa niż zysk z pominięcia. Jeśli wiesz, co robisz — dokument dostarczony innym kanałem, dostawa w dwóch etapach — zaznacz „Utwórz mimo brakujących dokumentów”: teczka jest wtedy składana, a raport jasno wymienia, czego brakuje.',
      },
      {
        q: 'Jakie formaty można umieścić w jednej teczce?',
        a: 'Plik PDF, zdjęcie lub skan (JPEG, PNG, WEBP) oraz dokument Word, Excel lub PowerPoint w nowym formacie (.docx, .xlsx, .pptx). Zdjęcia są konwertowane na stronę A4 z marginesem; opcja „Popraw zdjęcia” stosuje do nich przy okazji czyszczenie z narzędzia „Popraw czytelność dokumentu” — rozjaśnione tło, wzmocniony kontrast. Stare formaty binarne .doc, .xls i .ppt nie są obsługiwane.',
      },
      {
        q: 'A jeśli jeden z dokumentów to zabezpieczony plik PDF?',
        a: 'Jeśli to zwykłe ograniczenie — dokument otwiera się bez hasła, ale zabrania łączenia, jak w wielu wyciągach bankowych — VellumPDF usuwa zabezpieczenie i wskazuje to w raporcie. Jeśli rzeczywiście wymagane jest hasło otwarcia, zatrzymuje się i prosi o wcześniejsze odblokowanie dokumentu odpowiednim narzędziem. Nigdy nie próbuje odgadnąć hasła.',
      },
      {
        q: 'Czy dokumenty gdzieś trafiają podczas składania?',
        a: 'Nie. Konwersja, składanie, kompresja i konwersja do PDF/A są obliczane w Twojej przeglądarce. Wymagania portali wyświetlane przez narzędzie są zapisane w kodzie strony, z adresem strony, na której zostały odczytane, i datą weryfikacji; do tych portali nie jest wysyłane żadne zapytanie. Zamknij kartę bez pobierania, a nic nie zostaje, ani tu, ani nigdzie indziej.',
      },
    ],
    tr: [
      {
        q: 'Dosyanın başına eklenen kapak sayfası neler içerir?',
        a: 'Girdiğiniz başlık, doldurduysanız adınız, günün tarihi ve bir araya getirilen belge sayısı. Kapak sayfası numaralandırılmaz. İki belgeden fazlası olduğunda bir içindekiler sayfası izler: her belge, kapak sayfası ve içindekiler dahil, gerçekten başladığı sayfa numarasıyla burada görünür. Ayrıca belge başına bir yer imi yerleştirilir, böylece PDF okuyucunun gezinme paneli doğrudan doğru sayfaya götürür.',
      },
      {
        q: 'Dosya, portalın boyut sınırını aşarsa ne olur?',
        a: 'VellumPDF onu ardışık kademelerde — 200, 150, 120, 96 ve ardından 72 inç başına nokta — sıkıştırır ve sınırın altına sığan ilk kademede durur. Rapor, hangisinin seçildiğini belirtir: «10 MB’ın altında kalmak için 150 dpi’ye sıkıştırıldı». Sıkıştırma, sayfaları görüntüye dönüştürür: metin artık seçilemez, ve kaybolmamaları için yer imleri sonradan yeniden yerleştirilir. Son kademe bile yetmezse, araç bunu söyler ve «Boyuta göre böl»e yönlendirir.',
      },
      {
        q: 'Zorunlu bir belge eksikse araç ne yapar?',
        a: 'Dosyayı oluşturmayı reddeder ve eksik belgeleri adlandırır. Bu kasıtlıdır: gönderilen eksik bir dosya reddedilen bir dosyadır, ve kaybedilen zaman kazanılan saniyeden çok daha fazladır. Ne yaptığınızı biliyorsanız — başka bir yoldan sağlanan bir belge, iki aşamalı bir gönderim — «Eksik belgelerle birlikte de oluştur»u işaretleyin: dosya o zaman oluşturulur ve rapor eksik olanı açıkça listeler.',
      },
      {
        q: 'Bir alana hangi biçimler bırakılabilir?',
        a: 'Bir PDF, bir fotoğraf veya bir tarama (JPEG, PNG, WEBP) ve güncel biçimde (.docx, .xlsx, .pptx) bir Word, Excel veya PowerPoint belgesi. Fotoğraflar bir kenar boşluğu olan bir A4 sayfasına dönüşür; «Fotoğrafları iyileştir» seçeneği bu sırada «Belgeyi okunaklı hale getir» aracının temizliğini uygular — aydınlatılmış arka plan, güçlendirilmiş kontrast. Eski .doc, .xls ve .ppt ikili biçimleri desteklenmez.',
      },
      {
        q: 'Belgelerden biri korumalı bir PDF ise ne olur?',
        a: 'Yalnızca bir kısıtlamaysa — belge parola olmadan açılır ama birleştirmeyi yasaklar, birçok banka ekstresinde olduğu gibi — VellumPDF korumayı kaldırır ve bunu raporda belirtir. Gerçekten bir açma parolası gerekiyorsa, durur ve önce ilgili araçla belgenin kilidini açmanızı ister. Asla bir parolayı tahmin etmeye çalışmaz.',
      },
      {
        q: 'Belgeler oluşturma sırasında bir yere mi gidiyor?',
        a: 'Hayır. Dönüştürme, birleştirme, sıkıştırma ve PDF/A dönüştürmesi tarayıcınız tarafından hesaplanır. Aracın gösterdiği portal gereksinimleri, okundukları sayfanın adresi ve inceleme tarihiyle birlikte sitenin kodunda yazılıdır; bu portallara hiçbir istek gönderilmez. Sekmeyi indirmeden kapatın, ne burada ne başka bir yerde hiçbir şey kalmaz.',
      },
    ],
    id: [
      {
        q: 'Apa isi halaman sampul yang ditambahkan di awal berkas gabungan?',
        a: 'Judul yang Anda masukkan, nama Anda jika Anda mengisinya, tanggal hari ini, dan jumlah dokumen yang digabungkan. Halaman ini tidak diberi nomor. Jika lebih dari dua dokumen, halaman daftar isi menyusul: setiap dokumen tercantum di sana dengan nomor halaman tempat ia benar-benar dimulai, termasuk halaman sampul dan daftar isi. Selain itu, sebuah penanda (bookmark) dipasang untuk setiap dokumen, agar panel navigasi pembaca PDF langsung menuju ke halaman yang tepat.',
      },
      {
        q: 'Apa yang terjadi jika berkas gabungan melebihi ukuran maksimum portal?',
        a: 'VellumPDF mengompresnya secara bertahap — 200, 150, 120, 96, lalu 72 titik per inci — dan berhenti pada tahap pertama yang berada di bawah batas. Laporan menunjukkan tahap mana yang dipilih: «dikompres ke 150 dpi agar tetap di bawah 10 MB». Kompresi mengubah halaman menjadi gambar: teksnya tidak lagi dapat dipilih, dan penanda dipasang kembali sesudahnya agar tidak hilang. Jika bahkan tahap terakhir pun tidak cukup, alat ini memberitahukannya dan mengarahkan Anda ke «Bagi berdasarkan ukuran».',
      },
      {
        q: 'Apa yang dilakukan alat ini jika ada dokumen wajib yang hilang?',
        a: 'Alat ini menolak membuat berkas gabungan dan menyebutkan dokumen yang tidak ada. Ini disengaja: berkas gabungan yang tidak lengkap yang diserahkan adalah berkas yang ditolak, dan waktu yang terbuang jauh lebih besar daripada detik yang dihemat. Jika Anda tahu apa yang Anda lakukan — dokumen yang diserahkan melalui cara lain, penyerahan dalam dua tahap — centang «Buat meskipun ada dokumen yang hilang»: berkas gabungan tetap dibuat dan laporan mencantumkan dengan jelas apa yang tidak ada.',
      },
      {
        q: 'Format apa saja yang dapat dimasukkan ke dalam satu kotak?',
        a: 'Satu berkas PDF, foto atau hasil pindai (JPEG, PNG, WEBP), serta dokumen Word, Excel, atau PowerPoint dalam format terbaru (.docx, .xlsx, .pptx). Foto akan diubah menjadi halaman A4 dengan margin; opsi «Perbaiki foto» sekaligus menerapkan pembersihan dari alat «Jadikan dokumen mudah dibaca» — latar belakang diputihkan, kontras ditingkatkan. Format biner lama .doc, .xls, dan .ppt tidak didukung.',
      },
      {
        q: 'Bagaimana jika salah satu dokumen adalah PDF yang dilindungi?',
        a: 'Jika hanya berupa pembatasan sederhana — dokumen terbuka tanpa kata sandi tetapi melarang penggabungan, seperti banyak rekening koran — VellumPDF menghapus perlindungan tersebut dan mencatatnya dalam laporan. Jika kata sandi pembuka benar-benar diperlukan, alat ini berhenti dan meminta Anda membuka kunci dokumen tersebut terlebih dahulu dengan alat khusus. Alat ini tidak pernah mencoba menebak kata sandi.',
      },
      {
        q: 'Apakah dokumen dikirim ke suatu tempat selama proses penggabungan?',
        a: 'Tidak. Konversi, penggabungan, kompresi, dan konversi ke PDF/A dihitung oleh peramban Anda. Persyaratan portal yang ditampilkan alat ini tertulis dalam kode situs, lengkap dengan alamat halaman tempat persyaratan itu dibaca dan tanggal pemeriksaannya; tidak ada permintaan yang dikirim ke portal tersebut. Tutup tab tanpa mengunduh, dan tidak ada yang tersisa, di sini maupun di tempat lain.',
      },
    ],
    nl: [
      {
        q: 'Wat staat er op de titelpagina die aan het begin van het dossier wordt toegevoegd?',
        a: 'De titel die u hebt ingevoerd, uw naam als u die hebt opgegeven, de datum van vandaag en het aantal samengevoegde documenten. Deze pagina wordt niet genummerd. Vanaf twee documenten volgt een inhoudsopgave: elk document verschijnt met het paginanummer waarop het daadwerkelijk begint, inclusief de titelpagina en de inhoudsopgave zelf. Bovendien wordt per document een bladwijzer geplaatst, zodat het navigatiepaneel van de PDF-lezer rechtstreeks naar de juiste pagina leidt.',
      },
      {
        q: 'Wat gebeurt er als het dossier groter is dan de limiet van het portaal?',
        a: 'VellumPDF comprimeert het in opeenvolgende stappen — 200, 150, 120, 96 en vervolgens 72 dpi — en stopt bij het eerste niveau dat onder de limiet uitkomt. Het rapport vermeldt welk niveau is gekozen: “gecomprimeerd naar 150 dpi om onder 10 MB te blijven”. Door de compressie worden de pagina’s omgezet in afbeeldingen: de tekst is dan niet meer selecteerbaar, en de bladwijzers worden achteraf teruggeplaatst zodat ze niet verloren gaan. Als zelfs het laatste niveau niet volstaat, waarschuwt de tool en stelt hij “Splitsen op bestandsgrootte” voor.',
      },
      {
        q: 'Wat doet de tool als een verplicht document ontbreekt?',
        a: 'Hij weigert het dossier te genereren en noemt de ontbrekende documenten. Dat is met opzet: een onvolledig ingediend dossier is een afgewezen dossier, en het tijdverlies is veel groter dan de paar seconden die u ermee wint. Weet u wat u doet — een document dat via een andere weg wordt aangeleverd, een indiening in twee stappen — vink dan “Toch genereren met ontbrekende documenten” aan: het dossier wordt dan samengesteld en het rapport vermeldt duidelijk wat ontbreekt.',
      },
      {
        q: 'Welke bestandsformaten kunnen in een vak worden geplaatst?',
        a: 'Een PDF, een foto of scan (JPEG, PNG, WEBP) en een Word-, Excel- of PowerPoint-document in een recent formaat (.docx, .xlsx, .pptx). Foto’s worden omgezet naar een A4-pagina met marge; de optie “Foto’s verbeteren” past daarbij meteen de opschoning van de tool “Een document leesbaar maken” toe — achtergrond opgehelderd, contrast versterkt. De oude binaire formaten .doc, .xls en .ppt worden niet ondersteund.',
      },
      {
        q: 'En als een van de documenten een beveiligde PDF is?',
        a: 'Gaat het om een eenvoudige beperking — het document opent zonder wachtwoord, maar verbiedt samenvoeging, zoals bij veel bankafschriften — dan verwijdert VellumPDF de beveiliging en vermeldt dit in het rapport. Is er echt een wachtwoord nodig om het document te openen, dan stopt de tool en vraagt u het document eerst te ontgrendelen met het bijbehorende gereedschap. Er wordt nooit geprobeerd een wachtwoord te raden.',
      },
      {
        q: 'Gaan de documenten ergens naartoe tijdens het samenstellen?',
        a: 'Nee. De conversie, de samenstelling, de compressie en de omzetting naar PDF/A worden allemaal in uw browser berekend. De portaaleisen die de tool toont, staan vastgelegd in de code van de site, met het adres van de pagina waar ze zijn gelezen en de datum van controle; er wordt geen enkel verzoek naar die portalen gestuurd. Sluit u het tabblad zonder te downloaden, dan blijft er niets over, hier niet en elders niet.',
      },
    ],
    vi: [
      {
        q: 'Trang bìa được thêm vào đầu bộ hồ sơ chứa những gì?',
        a: 'Tiêu đề mà bạn đã nhập, tên của bạn nếu bạn đã điền, ngày hiện tại và số lượng tài liệu được gộp lại. Trang bìa không được đánh số. Từ hai tài liệu trở lên, một trang mục lục sẽ theo sau: mỗi tài liệu xuất hiện ở đó cùng số trang mà nó thực sự bắt đầu, tính cả trang bìa và trang mục lục. Ngoài ra, một dấu trang được đặt cho mỗi tài liệu, để bảng điều hướng của trình đọc PDF dẫn thẳng đến đúng trang.',
      },
      {
        q: 'Điều gì xảy ra nếu bộ hồ sơ vượt quá dung lượng cho phép của cổng nộp hồ sơ?',
        a: 'VellumPDF nén hồ sơ theo từng mức liên tiếp — 200, 150, 120, 96 rồi 72 chấm mỗi inch — và dừng lại ở mức đầu tiên nằm dưới giới hạn. Bản tổng kết cho biết mức nào đã được chọn: «đã nén ở 150 dpi để nằm dưới 10 MB». Việc nén biến các trang thành hình ảnh: văn bản không còn chọn được nữa, và các dấu trang được đặt lại sau đó để không bị mất. Nếu ngay cả mức cuối cùng cũng không đủ, công cụ sẽ báo và hướng dẫn dùng «Chia theo dung lượng».',
      },
      {
        q: 'Công cụ làm gì nếu thiếu một tài liệu bắt buộc?',
        a: 'Công cụ từ chối tạo bộ hồ sơ và nêu tên các tài liệu còn thiếu. Đây là điều có chủ đích: một bộ hồ sơ nộp thiếu là một bộ hồ sơ bị từ chối, và thời gian mất đi lớn hơn nhiều so với giây phút tiết kiệm được. Nếu bạn biết rõ mình đang làm gì — một tài liệu đã cung cấp qua kênh khác, một lần nộp chia làm hai đợt — hãy chọn «Vẫn tạo dù thiếu tài liệu»: bộ hồ sơ khi đó vẫn được lắp ráp và bản tổng kết liệt kê rõ ràng những gì còn thiếu.',
      },
      {
        q: 'Có thể thả những định dạng nào vào một ô?',
        a: 'Một tệp PDF, một bức ảnh hoặc bản scan (JPEG, PNG, WEBP) và một tài liệu Word, Excel hoặc PowerPoint ở định dạng gần đây (.docx, .xlsx, .pptx). Ảnh sẽ trở thành một trang A4 có lề; tùy chọn «Cải thiện ảnh» áp dụng luôn phần xử lý của công cụ «Làm rõ tài liệu khó đọc» — làm sáng nền, tăng độ tương phản. Các định dạng nhị phân cũ .doc, .xls và .ppt không được hỗ trợ.',
      },
      {
        q: 'Nếu một trong các tài liệu là PDF được bảo vệ thì sao?',
        a: 'Nếu chỉ là một giới hạn đơn giản — tài liệu mở được mà không cần mật khẩu nhưng cấm việc ghép lại, như nhiều bảng sao kê ngân hàng — VellumPDF sẽ gỡ bỏ giới hạn đó và ghi lại điều này trong bản tổng kết. Nếu thực sự cần mật khẩu để mở, công cụ sẽ dừng lại và yêu cầu bạn mở khóa tài liệu đó trước bằng công cụ chuyên dụng. Công cụ không bao giờ cố đoán mật khẩu.',
      },
      {
        q: 'Các tài liệu có bị gửi đi đâu trong quá trình lắp ráp không?',
        a: 'Không. Việc chuyển đổi, ghép, nén và chuyển sang PDF/A đều được tính toán ngay trong trình duyệt của bạn. Các yêu cầu của cổng nộp hồ sơ mà công cụ hiển thị được viết sẵn trong mã nguồn của trang web, cùng địa chỉ trang đã tham khảo và ngày kiểm tra; không có yêu cầu nào được gửi đến các cổng đó. Đóng thẻ trình duyệt mà không tải xuống thì không còn lại gì, ở đây cũng như bất cứ nơi nào khác.',
      },
    ],
  },
}
