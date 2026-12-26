/**
 * FAQ de l'outil « Contrôle d'accessibilité ».
 *
 * Les réponses décrivent ce que fait réellement src/lib/accessibilite.ts, et
 * les faits externes qu'elles citent ont été relevés le 17.09.2026 :
 *  - règles PDF/UA-1 et clauses ISO 14289-1 : profil de validation veraPDF,
 *    github.com/veraPDF/veraPDF-validation-profiles (PDF_UA/PDFUA-1.xml) ;
 *  - contraste 4,5:1 (texte courant) et 3:1 (grand texte), niveau AA :
 *    critère 1.4.3 de WCAG 2.1, w3.org/TR/WCAG21 ;
 *  - eCH-0059 version 3.0, approuvé le 25.06.2020, fondé sur WCAG 2.1 :
 *    ech.ch/fr/ech/ech-0059/3.0 ;
 *  - LHand (RS 151.3), en vigueur depuis 2004 : ebgb.admin.ch ;
 *  - European Accessibility Act applicable depuis le 28.06.2025 :
 *    accessible-eu-centre.ec.europa.eu (centre AccessibleEU de la Commission).
 */
import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

export const toolFaq10: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  accessibilite: {
    fr: [
      {
        q: 'Ce contrôle remplace-t-il une validation PDF/UA complète ?',
        a: 'Non, et le rapport le dit lui-même. Aucune bibliothèque libre ne valide la norme PDF/UA (ISO 14289-1) dans un navigateur : veraPDF est écrit en Java, les moteurs en WebAssembly sont sous licence payante, et les vérificateurs gratuits en ligne reçoivent votre fichier sur leur serveur. VellumPDF contrôle donc ce qui se lit sans ambiguïté dans le fichier, et termine par la liste de ce qu’il ne vérifie pas : la conformité PDF/UA complète, l’ordre de lecture réel, les tableaux et les listes balisés, et la qualité des textes de remplacement.',
      },
      {
        q: 'Que vérifie exactement le rapport ?',
        a: 'Onze points. Le titre du document (dans les informations et dans le XMP) et la demande de l’afficher dans la barre du lecteur ; la langue déclarée et sa validité ; la présence de texte réel page par page, par opposition à l’image d’un scan ; le balisage du document (MarkInfo /Marked et arbre de structure) ; les images balisées /Figure et leur texte de remplacement ; les titres hiérarchisés H1 à H6 ; les signets au-delà de vingt pages ; les info-bulles des champs de formulaire ; une estimation du contraste ; l’identifiant PDF/UA du XMP ; et les restrictions qui interdiraient l’extraction du texte à des fins d’accessibilité. Ces points suivent les clauses 6.2, 7.1, 7.2 et 7.3 du profil de validation PDF/UA-1 de veraPDF, relevé le 17.09.2026.',
      },
      {
        q: 'Pourquoi le contraste est-il annoncé comme une estimation ?',
        a: 'Parce que c’en est une. VellumPDF dessine les dix premières pages à définition réduite (environ 100 points par pouce), regroupe les couleurs, retient la plus fréquente comme fond, écarte les teintes intermédiaires bien moins peuplées qu’une encre plus sombre — ce sont les pixels de lissage des bords de lettres —, puis calcule le rapport de contraste WCAG entre le fond et chaque couleur d’encre restante. Le seuil retenu est 4,5:1, celui du critère 1.4.3 de WCAG 2.1 au niveau AA (w3.org/TR/WCAG21, consulté le 17.09.2026). Cette mesure ne connaît pas la taille des caractères — WCAG n’exige que 3:1 au-delà de 18 points —, ne distingue pas un texte posé sur une photographie, laisse passer une ligne isolée de gris clair noyée dans un long texte noir, et ne regarde pas au-delà de la dixième page.',
      },
      {
        q: 'VellumPDF peut-il corriger ce que le rapport signale ?',
        a: 'En partie seulement, et il le dit point par point. Une page sans texte se rattrape avec la reconnaissance de caractères ; un titre manquant s’écrit avec l’outil Métadonnées ; des restrictions de chiffrement se lèvent avec l’outil Déverrouiller. En revanche VellumPDF ne sait pas ajouter les balises de structure ni les textes de remplacement des images : cela demande de comprendre le sens du document, et se fait dans le logiciel qui l’a produit. L’outil Métadonnées de VellumPDF n’écrit pas non plus la langue du document ni la demande d’afficher le titre, deux réglages qui vivent ailleurs dans le fichier.',
      },
      {
        q: 'Qui est tenu de rendre ses PDF accessibles ?',
        a: 'En Suisse, la loi sur l’égalité pour les personnes handicapées (LHand, RS 151.3, en vigueur depuis 2004) impose aux autorités de rendre leurs prestations numériques utilisables par tous, et l’administration fédérale applique pour cela le standard eCH-0059, dont la version 3.0 a été approuvée le 25.06.2020 et reprend WCAG 2.1 au niveau AA. Dans l’Union européenne, l’European Accessibility Act (directive (UE) 2019/882) s’applique depuis le 28.06.2025 à de nombreux produits et services privés. Sources relevées le 17.09.2026 : ebgb.admin.ch, ech.ch et le centre AccessibleEU de la Commission européenne.',
      },
    ],
    de: [
      {
        q: 'Ersetzt diese Prüfung eine vollständige PDF/UA-Validierung?',
        a: 'Nein, und der Bericht sagt das selbst. Keine freie Bibliothek validiert die Norm PDF/UA (ISO 14289-1) im Browser: veraPDF ist in Java geschrieben, die WebAssembly-Engines sind kostenpflichtig lizenziert, und die kostenlosen Online-Prüfer erhalten Ihre Datei auf ihrem Server. VellumPDF prüft daher, was sich eindeutig aus der Datei lesen lässt, und schliesst mit der Liste dessen, was es nicht prüft: die vollständige PDF/UA-Konformität, die tatsächliche Lesereihenfolge, getaggte Tabellen und Listen sowie die Qualität der Alternativtexte.',
      },
      {
        q: 'Was genau prüft der Bericht?',
        a: 'Elf Punkte. Den Dokumenttitel (in den Informationen und im XMP) und die Anforderung, ihn in der Titelleiste anzuzeigen; die angegebene Sprache und ihre Gültigkeit; das Vorhandensein echten Textes Seite für Seite, im Gegensatz zum Bild eines Scans; die Auszeichnung des Dokuments (MarkInfo /Marked und Strukturbaum); die als /Figure getaggten Bilder und ihren Alternativtext; die hierarchisierten Überschriften H1 bis H6; die Lesezeichen jenseits von zwanzig Seiten; die Tooltips der Formularfelder; eine Schätzung des Kontrasts; die PDF/UA-Kennung im XMP; und die Einschränkungen, die eine Textentnahme zu Zwecken der Barrierefreiheit verbieten würden. Diese Punkte folgen den Klauseln 6.2, 7.1, 7.2 und 7.3 des PDF/UA-1-Validierungsprofils von veraPDF, erhoben am 17.09.2026.',
      },
      {
        q: 'Warum wird der Kontrast als Schätzung angekündigt?',
        a: 'Weil er eine ist. VellumPDF zeichnet die ersten zehn Seiten in reduzierter Auflösung (rund 100 Punkte pro Zoll), gruppiert die Farben, nimmt die häufigste als Hintergrund, verwirft die Zwischentöne, die deutlich seltener sind als eine dunklere Tinte — das sind die Pixel der Kantenglättung —, und berechnet dann das WCAG-Kontrastverhältnis zwischen dem Hintergrund und jeder verbleibenden Tintenfarbe. Die verwendete Schwelle ist 4,5:1, jene des Kriteriums 1.4.3 von WCAG 2.1 auf Stufe AA (w3.org/TR/WCAG21, abgerufen am 17.09.2026). Diese Messung kennt die Schriftgrösse nicht — WCAG verlangt jenseits von 18 Punkt nur 3:1 —, unterscheidet keinen Text auf einer Fotografie, übersieht eine einzelne hellgraue Zeile inmitten eines langen schwarzen Textes und schaut nicht über die zehnte Seite hinaus.',
      },
      {
        q: 'Kann VellumPDF beheben, was der Bericht meldet?',
        a: 'Nur teilweise, und es sagt das Punkt für Punkt. Eine Seite ohne Text holt die Texterkennung nach; ein fehlender Titel wird mit dem Werkzeug Metadaten geschrieben; Verschlüsselungseinschränkungen hebt das Werkzeug Entsperren auf. Dagegen kann VellumPDF weder Strukturtags noch Alternativtexte für Bilder hinzufügen: Das verlangt, den Sinn des Dokuments zu verstehen, und geschieht in der Software, die es erzeugt hat. Das Werkzeug Metadaten von VellumPDF schreibt auch die Dokumentsprache und die Anforderung zur Titelanzeige nicht, zwei Einstellungen, die anderswo in der Datei liegen.',
      },
      {
        q: 'Wer ist verpflichtet, seine PDF barrierefrei zu machen?',
        a: 'In der Schweiz verpflichtet das Behindertengleichstellungsgesetz (BehiG, SR 151.3, in Kraft seit 2004) die Behörden, ihre digitalen Leistungen für alle nutzbar zu machen, und die Bundesverwaltung wendet dafür den Standard eCH-0059 an, dessen Version 3.0 am 25.06.2020 genehmigt wurde und WCAG 2.1 auf Stufe AA übernimmt. In der Europäischen Union gilt der European Accessibility Act (Richtlinie (EU) 2019/882) seit dem 28.06.2025 für zahlreiche private Produkte und Dienstleistungen. Am 17.09.2026 erhobene Quellen: ebgb.admin.ch, ech.ch und das AccessibleEU-Zentrum der Europäischen Kommission.',
      },
    ],
    it: [
      {
        q: 'Questo controllo sostituisce una validazione PDF/UA completa?',
        a: 'No, e il rapporto lo dice da sé. Nessuna libreria libera valida la norma PDF/UA (ISO 14289-1) in un browser: veraPDF è scritto in Java, i motori in WebAssembly hanno una licenza a pagamento, e i verificatori gratuiti online ricevono il Suo file sul loro server. VellumPDF controlla quindi ciò che si legge senza ambiguità nel file, e si chiude con l’elenco di ciò che non verifica: la conformità PDF/UA completa, l’ordine di lettura reale, le tabelle e gli elenchi con tag, e la qualità dei testi alternativi.',
      },
      {
        q: 'Che cosa verifica esattamente il rapporto?',
        a: 'Undici punti. Il titolo del documento (nelle informazioni e nell’XMP) e la richiesta di mostrarlo nella barra del lettore; la lingua dichiarata e la sua validità; la presenza di testo reale pagina per pagina, in contrapposizione all’immagine di una scansione; i tag del documento (MarkInfo /Marked e albero di struttura); le immagini con tag /Figure e il loro testo alternativo; i titoli gerarchizzati da H1 a H6; i segnalibri oltre le venti pagine; le descrizioni dei campi modulo; una stima del contrasto; l’identificativo PDF/UA dell’XMP; e le restrizioni che vieterebbero l’estrazione del testo a fini di accessibilità. Questi punti seguono le clausole 6.2, 7.1, 7.2 e 7.3 del profilo di validazione PDF/UA-1 di veraPDF, rilevato il 17.09.2026.',
      },
      {
        q: 'Perché il contrasto è annunciato come una stima?',
        a: 'Perché lo è. VellumPDF disegna le prime dieci pagine a definizione ridotta (circa 100 punti per pollice), raggruppa i colori, considera il più frequente come sfondo, scarta le tinte intermedie assai meno popolate di un inchiostro più scuro — sono i pixel di sfumatura dei bordi delle lettere —, poi calcola il rapporto di contrasto WCAG fra lo sfondo e ogni colore d’inchiostro rimasto. La soglia adottata è 4,5:1, quella del criterio 1.4.3 di WCAG 2.1 al livello AA (w3.org/TR/WCAG21, consultato il 17.09.2026). Questa misura non conosce la dimensione dei caratteri — WCAG richiede solo 3:1 oltre i 18 punti —, non distingue un testo posato su una fotografia, lascia passare una riga isolata di grigio chiaro immersa in un lungo testo nero e non guarda oltre la decima pagina.',
      },
      {
        q: 'VellumPDF può correggere ciò che il rapporto segnala?',
        a: 'Solo in parte, e lo dice punto per punto. Una pagina senza testo si recupera con il riconoscimento dei caratteri; un titolo mancante si scrive con lo strumento Metadati; le restrizioni di cifratura si tolgono con lo strumento Sbloccare. VellumPDF non sa invece aggiungere i tag di struttura né i testi alternativi delle immagini: ciò richiede di comprendere il senso del documento e si fa nel programma che lo ha prodotto. Lo strumento Metadati di VellumPDF non scrive nemmeno la lingua del documento né la richiesta di mostrare il titolo, due impostazioni che vivono altrove nel file.',
      },
      {
        q: 'Chi è tenuto a rendere accessibili i propri PDF?',
        a: 'In Svizzera, la legge sui disabili (LDis, RS 151.3, in vigore dal 2004) impone alle autorità di rendere le proprie prestazioni digitali utilizzabili da tutti, e l’amministrazione federale applica a tal fine lo standard eCH-0059, la cui versione 3.0 è stata approvata il 25.06.2020 e riprende WCAG 2.1 al livello AA. Nell’Unione europea, l’European Accessibility Act (direttiva (UE) 2019/882) si applica dal 28.06.2025 a numerosi prodotti e servizi privati. Fonti rilevate il 17.09.2026: ebgb.admin.ch, ech.ch e il centro AccessibleEU della Commissione europea.',
      },
    ],
    en: [
      {
        q: 'Does this check replace a full PDF/UA validation?',
        a: 'No, and the report says so itself. No free library validates the PDF/UA standard (ISO 14289-1) inside a browser: veraPDF is written in Java, the WebAssembly engines are commercially licensed, and the free online checkers receive your file on their server. VellumPDF therefore checks what can be read unambiguously from the file, and closes with the list of what it does not check: full PDF/UA conformance, the real reading order, tagged tables and lists, and the quality of the alternative texts.',
      },
      {
        q: 'What exactly does the report check?',
        a: 'Eleven points. The document title (in the information dictionary and in the XMP) and the request to display it in the reader’s title bar; the declared language and its validity; the presence of real text page by page, as opposed to the image of a scan; the document’s tagging (MarkInfo /Marked and structure tree); the images tagged /Figure and their alternative text; the ranked headings H1 to H6; bookmarks beyond twenty pages; the tooltips on form fields; an estimate of the contrast; the PDF/UA identifier in the XMP; and the restrictions that would forbid extracting text for accessibility purposes. These points follow clauses 6.2, 7.1, 7.2 and 7.3 of veraPDF’s PDF/UA-1 validation profile, consulted on 17.09.2026.',
      },
      {
        q: 'Why is the contrast announced as an estimate?',
        a: 'Because that is what it is. VellumPDF draws the first ten pages at reduced resolution (about 100 dots per inch), groups the colours, keeps the most frequent one as the background, discards the in-between shades that are far less populated than a darker ink — those are the anti-aliasing pixels of letter edges — then computes the WCAG contrast ratio between the background and each remaining ink colour. The threshold used is 4.5:1, the one from success criterion 1.4.3 of WCAG 2.1 at level AA (w3.org/TR/WCAG21, consulted on 17.09.2026). This measurement does not know the size of the characters — WCAG only asks for 3:1 beyond 18 point — does not tell apart text laid over a photograph, misses a single light-grey line buried in a long black text, and does not look past the tenth page.',
      },
      {
        q: 'Can VellumPDF fix what the report flags?',
        a: 'Only in part, and it says so point by point. A page without text is recovered with character recognition; a missing title is written with the Metadata tool; encryption restrictions are lifted with the Unlock tool. VellumPDF, however, cannot add structure tags or alternative text for images: that requires understanding the meaning of the document, and is done in the software that produced it. VellumPDF’s Metadata tool also does not write the document language or the request to display the title, two settings that live elsewhere in the file.',
      },
      {
        q: 'Who is required to make their PDFs accessible?',
        a: 'In Switzerland, the Disability Discrimination Act (LHand, SR 151.3, in force since 2004) requires public authorities to make their digital services usable by everyone, and the federal administration applies the eCH-0059 standard for that, whose version 3.0 was approved on 25.06.2020 and adopts WCAG 2.1 at level AA. In the European Union, the European Accessibility Act (Directive (EU) 2019/882) has applied since 28.06.2025 to many private products and services. Sources consulted on 17.09.2026: ebgb.admin.ch, ech.ch and the European Commission’s AccessibleEU centre.',
      },
    ],
    es: [
      {
        q: '¿Este control sustituye una validación PDF/UA completa?',
        a: 'No, y el propio informe lo dice. Ninguna biblioteca libre valida la norma PDF/UA (ISO 14289-1) en un navegador: veraPDF está escrito en Java, los motores en WebAssembly tienen licencia de pago, y los verificadores gratuitos en línea reciben su archivo en su servidor. VellumPDF controla por tanto lo que se lee sin ambigüedad en el archivo, y termina con la lista de lo que no verifica: la conformidad PDF/UA completa, el orden de lectura real, las tablas y listas etiquetadas, y la calidad de los textos alternativos.',
      },
      {
        q: '¿Qué verifica exactamente el informe?',
        a: 'Once puntos. El título del documento (en la información y en el XMP) y la solicitud de mostrarlo en la barra del lector; el idioma declarado y su validez; la presencia de texto real página por página, en contraposición a la imagen de un escaneo; el etiquetado del documento (MarkInfo /Marked y árbol de estructura); las imágenes etiquetadas /Figure y su texto alternativo; los títulos jerarquizados de H1 a H6; los marcadores más allá de veinte páginas; las descripciones emergentes de los campos de formulario; una estimación del contraste; el identificador PDF/UA del XMP; y las restricciones que prohibirían la extracción de texto con fines de accesibilidad. Estos puntos siguen las cláusulas 6.2, 7.1, 7.2 y 7.3 del perfil de validación PDF/UA-1 de veraPDF, consultado el 17.09.2026.',
      },
      {
        q: '¿Por qué el contraste se anuncia como una estimación?',
        a: 'Porque lo es. VellumPDF dibuja las diez primeras páginas a resolución reducida (unos 100 puntos por pulgada), agrupa los colores, retiene el más frecuente como fondo, descarta los tonos intermedios mucho menos poblados que una tinta más oscura — son los píxeles de suavizado de los bordes de las letras —, y luego calcula el ratio de contraste WCAG entre el fondo y cada color de tinta restante. El umbral usado es 4,5:1, el del criterio 1.4.3 de WCAG 2.1 en el nivel AA (w3.org/TR/WCAG21, consultado el 17.09.2026). Esta medida no conoce el tamaño de los caracteres — WCAG solo exige 3:1 más allá de 18 puntos —, no distingue un texto colocado sobre una fotografía, deja pasar una línea aislada de gris claro inmersa en un largo texto negro, y no mira más allá de la décima página.',
      },
      {
        q: '¿Puede VellumPDF corregir lo que señala el informe?',
        a: 'Solo en parte, y lo dice punto por punto. Una página sin texto se recupera con el reconocimiento de caracteres; un título ausente se escribe con la herramienta Metadatos; las restricciones de cifrado se levantan con la herramienta Desbloquear. En cambio, VellumPDF no sabe añadir las etiquetas de estructura ni los textos alternativos de las imágenes: eso exige comprender el sentido del documento, y se hace en el programa que lo produjo. La herramienta Metadatos de VellumPDF tampoco escribe el idioma del documento ni la solicitud de mostrar el título, dos ajustes que viven en otro lugar del archivo.',
      },
      {
        q: '¿Quién está obligado a hacer accesibles sus PDF?',
        a: 'En Suiza, la ley sobre la igualdad de las personas con discapacidad (LHand, RS 151.3, en vigor desde 2004) obliga a las autoridades a hacer utilizables por todos sus prestaciones digitales, y la administración federal aplica para ello el estándar eCH-0059, cuya versión 3.0 fue aprobada el 25.06.2020 y retoma WCAG 2.1 en el nivel AA. En la Unión Europea, la European Accessibility Act (directiva (UE) 2019/882) se aplica desde el 28.06.2025 a numerosos productos y servicios privados. Fuentes consultadas el 17.09.2026: ebgb.admin.ch, ech.ch y el centro AccessibleEU de la Comisión Europea.',
      },
    ],
    pt: [
      {
        q: 'Esta verificação substitui uma validação PDF/UA completa?',
        a: 'Não, e o próprio relatório diz isso. Nenhuma biblioteca livre valida a norma PDF/UA (ISO 14289-1) em um navegador: o veraPDF é escrito em Java, os motores em WebAssembly têm licença paga, e os verificadores gratuitos on-line recebem o seu arquivo no servidor deles. O VellumPDF verifica, portanto, o que se lê sem ambiguidade no arquivo, e termina com a lista do que não verifica: a conformidade PDF/UA completa, a ordem de leitura real, as tabelas e listas etiquetadas e a qualidade dos textos alternativos.',
      },
      {
        q: 'O que exatamente o relatório verifica?',
        a: 'Onze pontos. O título do documento (nas informações e no XMP) e o pedido de exibi-lo na barra do leitor; o idioma declarado e a sua validade; a presença de texto real página por página, em oposição à imagem de uma digitalização; a etiquetagem do documento (MarkInfo /Marked e árvore de estrutura); as imagens etiquetadas /Figure e o seu texto alternativo; os títulos hierarquizados de H1 a H6; os marcadores além de vinte páginas; as descrições flutuantes dos campos de formulário; uma estimativa do contraste; o identificador PDF/UA do XMP; e as restrições que proibiriam a extração de texto para fins de acessibilidade. Esses pontos seguem as cláusulas 6.2, 7.1, 7.2 e 7.3 do perfil de validação PDF/UA-1 do veraPDF, consultado em 17.09.2026.',
      },
      {
        q: 'Por que o contraste é anunciado como uma estimativa?',
        a: 'Porque é uma. O VellumPDF desenha as dez primeiras páginas em resolução reduzida (cerca de 100 pontos por polegada), agrupa as cores, fica com a mais frequente como fundo, descarta os tons intermediários muito menos numerosos que uma tinta mais escura — são os pixels de suavização das bordas das letras — e depois calcula a razão de contraste WCAG entre o fundo e cada cor de tinta restante. O limite usado é 4,5:1, o do critério 1.4.3 da WCAG 2.1 no nível AA (w3.org/TR/WCAG21, consultado em 17.09.2026). Essa medida não conhece o tamanho dos caracteres — a WCAG só exige 3:1 acima de 18 pontos —, não distingue um texto colocado sobre uma fotografia, deixa passar uma linha isolada de cinza claro mergulhada em um longo texto preto e não olha além da décima página.',
      },
      {
        q: 'O VellumPDF consegue corrigir o que o relatório aponta?',
        a: 'Só em parte, e ele diz isso ponto por ponto. Uma página sem texto se recupera com o reconhecimento de caracteres; um título ausente se escreve com a ferramenta Metadados; as restrições de criptografia se removem com a ferramenta Desbloquear. Por outro lado, o VellumPDF não sabe acrescentar as etiquetas de estrutura nem os textos alternativos das imagens: isso exige compreender o sentido do documento, e se faz no programa que o produziu. A ferramenta Metadados do VellumPDF também não escreve o idioma do documento nem o pedido de exibição do título, dois ajustes que ficam em outra parte do arquivo.',
      },
      {
        q: 'Quem é obrigado a tornar os seus PDF acessíveis?',
        a: 'Na Suíça, a lei sobre a igualdade das pessoas com deficiência (LHand, RS 151.3, em vigor desde 2004) obriga as autoridades a tornar os seus serviços digitais utilizáveis por todos, e a administração federal aplica para isso o padrão eCH-0059, cuja versão 3.0 foi aprovada em 25.06.2020 e retoma a WCAG 2.1 no nível AA. Na União Europeia, o European Accessibility Act (diretiva (UE) 2019/882) se aplica desde 28.06.2025 a numerosos produtos e serviços privados. Fontes consultadas em 17.09.2026: ebgb.admin.ch, ech.ch e o centro AccessibleEU da Comissão Europeia.',
      },
    ],
    hi: [
      {
        q: 'क्या यह जाँच पूरी PDF/UA वैलिडेशन की जगह ले लेती है?',
        a: 'नहीं, और रिपोर्ट खुद यह कहती है। कोई भी मुफ़्त लाइब्रेरी ब्राउज़र में PDF/UA मानक (ISO 14289-1) को सत्यापित नहीं करती: veraPDF Java में लिखा है, WebAssembly इंजन सशुल्क लाइसेंस वाले हैं, और ऑनलाइन मुफ़्त चेकर आपकी फ़ाइल अपने सर्वर पर ले लेते हैं। इसलिए VellumPDF वही जाँचता है जो फ़ाइल में बिना किसी संदेह के पढ़ा जा सकता है, और अंत में उन चीज़ों की सूची देता है जो वह नहीं जाँचता: पूर्ण PDF/UA अनुपालन, असली पढ़ने का क्रम, टैग की गई तालिकाएँ और सूचियाँ, और वैकल्पिक टेक्स्ट की गुणवत्ता।',
      },
      {
        q: 'रिपोर्ट ठीक-ठीक क्या जाँचती है?',
        a: 'ग्यारह बिंदु। दस्तावेज़ का शीर्षक (जानकारी में और XMP में) और उसे रीडर की बार में दिखाने का अनुरोध; घोषित भाषा और उसकी वैधता; पृष्ठ-दर-पृष्ठ असली टेक्स्ट की मौजूदगी, स्कैन की इमेज के उलट; दस्तावेज़ की टैगिंग (MarkInfo /Marked और संरचना वृक्ष); /Figure टैग वाली इमेज और उनका वैकल्पिक टेक्स्ट; H1 से H6 तक श्रेणीबद्ध शीर्षक; बीस पृष्ठों से ऊपर बुकमार्क; फ़ॉर्म फ़ील्ड के टूलटिप; कंट्रास्ट का अनुमान; XMP का PDF/UA पहचानकर्ता; और वे पाबंदियाँ जो सुगम्यता के लिए टेक्स्ट निकालने से रोकेंगी। ये बिंदु veraPDF की PDF/UA-1 वैलिडेशन प्रोफ़ाइल के खंड 6.2, 7.1, 7.2 और 7.3 का अनुसरण करते हैं, जो 17.09.2026 को दर्ज की गई।',
      },
      {
        q: 'कंट्रास्ट को अनुमान क्यों कहा गया है?',
        a: 'क्योंकि वह अनुमान ही है। VellumPDF पहले दस पृष्ठों को घटे हुए रिज़ॉल्यूशन (लगभग 100 पॉइंट प्रति इंच) पर बनाता है, रंगों को समूहों में बाँटता है, सबसे आम रंग को पृष्ठभूमि मानता है, बीच के उन रंगों को छोड़ देता है जो किसी गहरी स्याही से कहीं कम आबादी वाले हैं — वे अक्षरों के किनारों को चिकना करने वाले पिक्सेल हैं —, फिर पृष्ठभूमि और बाकी हर स्याही-रंग के बीच WCAG कंट्रास्ट अनुपात निकालता है। चुनी गई सीमा 4.5:1 है, जो WCAG 2.1 के AA स्तर के मानदंड 1.4.3 की है (w3.org/TR/WCAG21, 17.09.2026 को देखा गया)। यह माप अक्षरों का आकार नहीं जानता — WCAG 18 पॉइंट से ऊपर सिर्फ़ 3:1 माँगता है —, फ़ोटो पर रखे टेक्स्ट में फ़र्क नहीं कर पाता, लंबे काले टेक्स्ट में डूबी हल्के ग्रे की एक अकेली पंक्ति को निकल जाने देता है, और दसवें पृष्ठ से आगे नहीं देखता।',
      },
      {
        q: 'क्या VellumPDF रिपोर्ट में बताई गई चीज़ों को ठीक कर सकता है?',
        a: 'सिर्फ़ आंशिक रूप से, और वह बिंदु-दर-बिंदु बताता है। बिना टेक्स्ट वाला पृष्ठ अक्षर पहचान से सुधर जाता है; गायब शीर्षक मेटाडेटा टूल से लिखा जाता है; एन्क्रिप्शन की पाबंदियाँ अनलॉक टूल से हट जाती हैं। लेकिन VellumPDF संरचना के टैग और इमेज के वैकल्पिक टेक्स्ट जोड़ना नहीं जानता: इसके लिए दस्तावेज़ का अर्थ समझना पड़ता है, और यह उसी सॉफ़्टवेयर में होता है जिसने उसे बनाया। VellumPDF का मेटाडेटा टूल दस्तावेज़ की भाषा या शीर्षक दिखाने का अनुरोध भी नहीं लिखता, जो फ़ाइल में कहीं और रहने वाली दो सेटिंग्स हैं।',
      },
      {
        q: 'अपनी PDF को सुगम्य बनाने के लिए कौन बाध्य है?',
        a: 'स्विट्ज़रलैंड में, दिव्यांग व्यक्तियों की समानता पर क़ानून (LHand, RS 151.3, 2004 से लागू) अधिकारियों पर बाध्यता डालता है कि वे अपनी डिजिटल सेवाएँ सबके लिए इस्तेमाल योग्य बनाएँ, और संघीय प्रशासन इसके लिए eCH-0059 मानक लागू करता है, जिसका संस्करण 3.0 25.06.2020 को मंज़ूर हुआ और जो AA स्तर पर WCAG 2.1 को अपनाता है। यूरोपीय संघ में, European Accessibility Act (निर्देश (EU) 2019/882) 28.06.2025 से कई निजी उत्पादों और सेवाओं पर लागू है। 17.09.2026 को दर्ज स्रोत: ebgb.admin.ch, ech.ch और यूरोपीय आयोग का AccessibleEU केंद्र।',
      },
    ],
    ar: [
      {
        q: 'هل يغني هذا الفحص عن تحقق كامل من PDF/UA؟',
        a: 'لا، ويقول التقرير ذلك بنفسه. فلا توجد مكتبة حرة تتحقق من معيار PDF/UA (ISO 14289-1) داخل متصفح: فـveraPDF مكتوبة بـJava، والمحركات بـWebAssembly بترخيص مدفوع، وأدوات التحقق المجانية عبر الإنترنت تتلقى ملفك على خادمها. لذلك يفحص VellumPDF ما يُقرأ دون لبس في الملف، وينتهي بقائمة ما لا يتحقق منه: المطابقة الكاملة لـPDF/UA، وترتيب القراءة الفعلي، والجداول والقوائم الموسومة، وجودة النصوص البديلة.',
      },
      {
        q: 'ما الذي يتحقق منه التقرير بالضبط؟',
        a: 'إحدى عشرة نقطة. عنوان المستند (في المعلومات وفي XMP) وطلب عرضه في شريط القارئ؛ واللغة المعلنة وصلاحيتها؛ ووجود نص حقيقي صفحة بصفحة، في مقابل صورة مسح ضوئي؛ ووسم المستند (MarkInfo /Marked وشجرة البنية)؛ والصور الموسومة /Figure ونصها البديل؛ والعناوين المرتبة هرميًا من H1 إلى H6؛ والإشارات المرجعية بعد عشرين صفحة؛ وتلميحات حقول النموذج؛ وتقدير للتباين؛ ومعرّف PDF/UA في XMP؛ والقيود التي تمنع استخراج النص لأغراض إمكانية الوصول. وتتبع هذه النقاط البنود 6.2 و7.1 و7.2 و7.3 من ملف التحقق PDF/UA-1 في veraPDF، المرصود في 17.09.2026.',
      },
      {
        q: 'لماذا يُعلَن التباين تقديرًا؟',
        a: 'لأنه كذلك. يرسم VellumPDF الصفحات العشر الأولى بدقة مخفَّضة (نحو 100 نقطة في البوصة)، ويجمّع الألوان، ويعتمد الأكثر تكرارًا خلفية، ويستبعد الدرجات الوسيطة الأقل عددًا بكثير من حبر أغمق — وهي بكسلات تنعيم حواف الحروف —، ثم يحسب نسبة التباين وفق WCAG بين الخلفية وكل لون حبر متبقٍّ. والعتبة المعتمدة هي 4.5:1، وهي عتبة المعيار 1.4.3 من WCAG 2.1 عند المستوى AA (w3.org/TR/WCAG21، اطُّلع عليه في 17.09.2026). ولا يعرف هذا القياس حجم الأحرف — إذ لا يشترط WCAG سوى 3:1 فوق 18 نقطة —، ولا يميّز نصًا موضوعًا على صورة فوتوغرافية، ويمرّر سطرًا منفردًا بلون رمادي فاتح ضائعًا في نص أسود طويل، ولا ينظر إلى ما بعد الصفحة العاشرة.',
      },
      {
        q: 'هل يستطيع VellumPDF تصحيح ما يشير إليه التقرير؟',
        a: 'جزئيًا فقط، ويقول ذلك نقطة بنقطة. فالصفحة بلا نص تُستدرك بالتعرّف على الحروف؛ والعنوان الناقص يُكتب بأداة البيانات الوصفية؛ وقيود التشفير تُرفع بأداة إزالة كلمة المرور. أما وسوم البنية والنصوص البديلة للصور فلا يعرف VellumPDF إضافتها: فهذا يتطلب فهم معنى المستند، ويتم في البرنامج الذي أنتجه. كما أن أداة البيانات الوصفية في VellumPDF لا تكتب لغة المستند ولا طلب عرض العنوان، وهما ضبطان يقعان في موضع آخر من الملف.',
      },
      {
        q: 'من ملزم بجعل ملفات PDF الخاصة به متاحة؟',
        a: 'في سويسرا، يفرض قانون المساواة لذوي الإعاقة (LHand، RS 151.3، ساري منذ 2004) على السلطات جعل خدماتها الرقمية قابلة للاستخدام من الجميع، وتطبّق الإدارة الاتحادية لذلك المعيار eCH-0059، الذي أُقرّ إصداره 3.0 في 25.06.2020 ويتبنى WCAG 2.1 عند المستوى AA. وفي الاتحاد الأوروبي، ينطبق European Accessibility Act (التوجيه (EU) 2019/882) منذ 28.06.2025 على كثير من المنتجات والخدمات الخاصة. والمصادر المرصودة في 17.09.2026: ebgb.admin.ch وech.ch ومركز AccessibleEU التابع للمفوضية الأوروبية.',
      },
    ],
    th: [
      {
        q: 'การตรวจสอบนี้มาแทนการตรวจสอบ PDF/UA ฉบับเต็มหรือไม่',
        a: 'ไม่ และรายงานก็บอกเองว่าไม่ ไม่มีไลบรารีเสรีใดตรวจสอบมาตรฐาน PDF/UA (ISO 14289-1) ในเบราว์เซอร์ได้ veraPDF เขียนด้วย Java เอนจิน WebAssembly อยู่ภายใต้ใบอนุญาตแบบเสียเงิน และเครื่องมือตรวจสอบออนไลน์ฟรีรับไฟล์ของคุณไปที่เซิร์ฟเวอร์ของตน VellumPDF จึงตรวจสิ่งที่อ่านได้ไม่กำกวมในไฟล์ และปิดท้ายด้วยรายการสิ่งที่ไม่ได้ตรวจ ได้แก่ ความสอดคล้องกับ PDF/UA ฉบับเต็ม ลำดับการอ่านจริง ตารางและรายการที่ทำแท็ก และคุณภาพของข้อความแทน',
      },
      {
        q: 'รายงานตรวจสอบอะไรบ้างแน่ชัด',
        a: 'สิบเอ็ดข้อ ได้แก่ ชื่อเรื่องของเอกสาร (ในข้อมูลและใน XMP) และคำขอให้แสดงในแถบของโปรแกรมอ่าน ภาษาที่ระบุและความถูกต้อง การมีข้อความจริงทีละหน้า เทียบกับภาพของการสแกน แท็กของเอกสาร (MarkInfo /Marked และโครงสร้างแบบต้นไม้) รูปภาพที่ทำแท็ก /Figure และข้อความแทน หัวเรื่องที่จัดลำดับชั้น H1 ถึง H6 บุ๊กมาร์กเมื่อเกินยี่สิบหน้า คำแนะนำของช่องแบบฟอร์ม การประมาณคอนทราสต์ ตัวระบุ PDF/UA ของ XMP และข้อจำกัดที่ห้ามการดึงข้อความเพื่อการเข้าถึง ข้อเหล่านี้เป็นไปตามข้อ 6.2, 7.1, 7.2 และ 7.3 ของโปรไฟล์การตรวจสอบ PDF/UA-1 ของ veraPDF ที่บันทึกเมื่อ 17.09.2026',
      },
      {
        q: 'ทำไมคอนทราสต์จึงถูกประกาศว่าเป็นการประมาณ',
        a: 'เพราะเป็นการประมาณจริง VellumPDF วาดสิบหน้าแรกที่ความละเอียดลดลง (ประมาณ 100 จุดต่อนิ้ว) จัดกลุ่มสี เลือกสีที่พบบ่อยที่สุดเป็นพื้นหลัง ตัดสีกลางที่มีจำนวนน้อยกว่าหมึกที่เข้มกว่ามาก ซึ่งเป็นพิกเซลปรับขอบของตัวอักษร จากนั้นคำนวณอัตราส่วนคอนทราสต์ตาม WCAG ระหว่างพื้นหลังกับสีหมึกที่เหลือแต่ละสี เกณฑ์ที่ใช้คือ 4.5:1 ของเกณฑ์ 1.4.3 ใน WCAG 2.1 ระดับ AA (w3.org/TR/WCAG21 เข้าดูเมื่อ 17.09.2026) การวัดนี้ไม่รู้ขนาดตัวอักษร ซึ่ง WCAG ต้องการเพียง 3:1 เมื่อเกิน 18 พอยต์ ไม่แยกข้อความที่วางบนรูปถ่าย ปล่อยผ่านบรรทัดเดี่ยวสีเทาอ่อนที่จมอยู่ในข้อความสีดำยาว และไม่ดูเกินหน้าที่สิบ',
      },
      {
        q: 'VellumPDF แก้สิ่งที่รายงานชี้ได้หรือไม่',
        a: 'ได้เพียงบางส่วน และบอกเป็นรายข้อ หน้าที่ไม่มีข้อความแก้ได้ด้วยการรู้จำอักขระ ชื่อเรื่องที่ขาดเขียนได้ด้วยเครื่องมือเมทาดาทา ข้อจำกัดของการเข้ารหัสยกเลิกได้ด้วยเครื่องมือปลดล็อก แต่ VellumPDF เพิ่มแท็กโครงสร้างหรือข้อความแทนของรูปภาพไม่ได้ เพราะต้องเข้าใจความหมายของเอกสาร และทำในซอฟต์แวร์ที่สร้างเอกสาร เครื่องมือเมทาดาทาของ VellumPDF ก็ไม่เขียนภาษาของเอกสารหรือคำขอให้แสดงชื่อเรื่อง ซึ่งเป็นสองการตั้งค่าที่อยู่ที่อื่นในไฟล์',
      },
      {
        q: 'ใครมีหน้าที่ต้องทำให้ PDF เข้าถึงได้',
        a: 'ในสวิตเซอร์แลนด์ กฎหมายว่าด้วยความเท่าเทียมสำหรับผู้พิการ (LHand, RS 151.3 มีผลตั้งแต่ปี 2004) กำหนดให้หน่วยงานรัฐทำให้บริการดิจิทัลใช้ได้กับทุกคน และฝ่ายบริหารของรัฐบาลกลางใช้มาตรฐาน eCH-0059 เวอร์ชัน 3.0 ซึ่งอนุมัติเมื่อ 25.06.2020 และอ้าง WCAG 2.1 ระดับ AA ในสหภาพยุโรป European Accessibility Act (ข้อบังคับ (EU) 2019/882) ใช้กับผลิตภัณฑ์และบริการเอกชนจำนวนมากตั้งแต่ 28.06.2025 แหล่งที่มาที่บันทึกเมื่อ 17.09.2026 ได้แก่ ebgb.admin.ch, ech.ch และศูนย์ AccessibleEU ของคณะกรรมาธิการยุโรป',
      },
    ],
    ja: [
      {
        q: 'この検査は、完全なPDF/UAの検証の代わりになりますか？',
        a: 'いいえ。レポート自身も、そう述べています。ブラウザー上で、PDF/UA規格（ISO 14289-1）を検証できる自由なライブラリはありません。veraPDFはJavaで書かれ、WebAssemblyのエンジンは有料のライセンスで、無料のオンライン検証サービスは、ファイルを自社のサーバーで受け取ります。そのため、VellumPDFが確認するのは、ファイルから曖昧さなく読み取れることです。そして、確認しないことの一覧で締めくくります。完全なPDF/UAへの適合、実際の読む順序、タグ付きの表やリスト、代替テキストの質です。',
      },
      {
        q: 'レポートは、具体的に何を確認しますか？',
        a: '11項目です。ドキュメントのタイトル（情報とXMP内）と、それをビューアーのバーに表示させる指定、宣言された言語とその有効性、ページごとの本物のテキストの有無（スキャン画像との対比）、ドキュメントのタグ付け（MarkInfo /Markedと構造ツリー）、/Figureとしてタグ付けされた画像とその代替テキスト、H1からH6までの階層化された見出し、20ページを超える場合のしおり、フォーム項目のツールチップ、コントラストの推定、XMPのPDF/UA識別子、そしてアクセシビリティ目的のテキスト抽出を禁じる制限です。これらの項目は、veraPDFのPDF/UA-1検証プロファイルの6.2、7.1、7.2、7.3の各項に沿っています（2026年9月17日に参照）。',
      },
      {
        q: 'コントラストが、推定とされているのは、なぜですか？',
        a: '推定だからです。VellumPDFは、最初の10ページを、縮小した解像度（約100ドット/インチ）で描画し、色をグループ化し、最も多い色を背景として採用します。文字の縁のアンチエイリアスにあたる、より暗いインクよりずっと数の少ない中間色は、除外します。そのあと、背景と、残った各インクの色との間のWCAGコントラスト比を計算します。使う基準は4.5:1で、WCAG 2.1のAAレベルの達成基準1.4.3のものです（w3.org/TR/WCAG21、2026年9月17日に参照）。この測定は、文字の大きさを知りません。WCAGでは18ポイントを超えると3:1で足ります。写真の上に置かれたテキストは区別せず、長い黒のテキストに埋もれた、薄い灰色の1行は見逃し、10ページより先は見ません。',
      },
      {
        q: 'VellumPDFは、レポートが指摘したことを、直せますか？',
        a: '一部だけで、項目ごとに、そう説明します。テキストのないページは、文字認識で取り戻せます。タイトルがないなら、メタデータのツールで書き込めます。暗号化による制限は、ロック解除のツールで外せます。一方、VellumPDFは、構造のタグも、画像の代替テキストも、加えられません。それにはドキュメントの意味を理解する必要があり、ドキュメントを作成したソフトで行うものです。また、VellumPDFのメタデータのツールは、ドキュメントの言語も、タイトルを表示させる指定も書き込みません。この2つの設定は、ファイルの別の場所にあります。',
      },
      {
        q: 'PDFをアクセシブルにする義務があるのは、誰ですか？',
        a: 'スイスでは、障害のある人の平等に関する法律（LHand、RS 151.3、2004年施行）が、当局に、デジタルサービスを誰もが使えるようにすることを義務づけており、連邦行政は、そのために、eCH-0059規格を適用しています。その3.0版は、2020年6月25日に承認され、WCAG 2.1のAAレベルを取り入れています。EUでは、European Accessibility Act（指令（EU）2019/882）が、2025年6月28日から、多くの民間の製品とサービスに適用されます。参照した情報源（2026年9月17日）：ebgb.admin.ch、ech.ch、欧州委員会のAccessibleEUセンターです。',
      },
    ],
    uk: [
      {
        q: 'Чи ця перевірка замінює повну валідацію PDF/UA?',
        a: 'Ні, і звіт сам про це каже. Жодна вільна бібліотека не перевіряє стандарт PDF/UA (ISO 14289-1) у браузері: veraPDF написано на Java, рушії на WebAssembly мають платну ліцензію, а безкоштовні онлайн-перевірники отримують Ваш файл на свій сервер. Тому VellumPDF контролює те, що однозначно читається у файлі, і завершує переліком того, чого він не перевіряє: повної відповідності PDF/UA, справжнього порядку читання, таблиць і списків із тегами та якості альтернативних текстів.',
      },
      {
        q: 'Що саме перевіряє звіт?',
        a: 'Одинадцять пунктів. Заголовок документа (в інформації та в XMP) і вимога показувати його в рядку переглядача; оголошена мова та її чинність; наявність справжнього тексту сторінка за сторінкою, на відміну від зображення скану; розмітка документа (MarkInfo /Marked і дерево структури); зображення, позначені /Figure, та їхній альтернативний текст; заголовки за ієрархією від H1 до H6; закладки понад двадцять сторінок; підказки полів форм; оцінка контрасту; ідентифікатор PDF/UA у XMP; і обмеження, що забороняли б витягнення тексту для потреб доступності. Ці пункти відповідають положенням 6.2, 7.1, 7.2 і 7.3 профілю валідації PDF/UA-1 veraPDF, переглянутого 17.09.2026.',
      },
      {
        q: 'Чому контраст оголошується як оцінка?',
        a: 'Тому що це оцінка. VellumPDF малює перші десять сторінок зі зниженою роздільною здатністю (близько 100 точок на дюйм), групує кольори, обирає найпоширеніший як тло, відкидає проміжні відтінки, значно менш численні, ніж темніше чорнило (це пікселі згладжування країв літер), а потім обчислює співвідношення контрасту WCAG між тлом і кожним кольором чорнила, що залишився. Прийнятий поріг становить 4,5:1, як у критерії 1.4.3 WCAG 2.1 на рівні AA (w3.org/TR/WCAG21, переглянуто 17.09.2026). Цей вимір не знає розміру символів (WCAG вимагає лише 3:1 понад 18 пунктів), не розрізняє текст на фотографії, пропускає окремий рядок світло-сірого, потонулий у довгому чорному тексті, і не дивиться далі за десяту сторінку.',
      },
      {
        q: 'Чи може VellumPDF виправити те, що позначає звіт?',
        a: 'Лише частково, і він говорить про це пункт за пунктом. Сторінку без тексту виправляє розпізнавання символів; бракуючий заголовок вписується інструментом «Метадані»; обмеження шифрування знімаються інструментом «Зняти пароль». Натомість VellumPDF не вміє додавати теги структури чи альтернативні тексти зображень: це вимагає розуміння змісту документа й робиться в програмі, що його створила. Інструмент «Метадані» VellumPDF також не записує мову документа та вимогу показувати заголовок, два налаштування, що живуть деінде у файлі.',
      },
      {
        q: 'Хто зобовʼязаний робити свої PDF доступними?',
        a: 'У Швейцарії закон про рівність для осіб з інвалідністю (LHand, RS 151.3, чинний із 2004 року) зобовʼязує органи влади робити свої цифрові послуги придатними для всіх, а федеральна адміністрація застосовує для цього стандарт eCH-0059, версію 3.0 якого затверджено 25.06.2020 і який переймає WCAG 2.1 на рівні AA. У Європейському Союзі European Accessibility Act (директива (ЄС) 2019/882) застосовується з 28.06.2025 до багатьох приватних продуктів і послуг. Джерела, переглянуті 17.09.2026: ebgb.admin.ch, ech.ch і центр AccessibleEU Європейської Комісії.',
      },
    ],
    ko: [
      {
        q: '이 검사는 PDF/UA 전체 검증을 대신하나요?',
        a: '아니요, 보고서 자체가 그렇게 말합니다. 브라우저에서 PDF/UA 표준(ISO 14289-1)을 검증하는 무료 라이브러리는 없습니다. veraPDF는 Java로 작성되어 있고, WebAssembly 엔진은 유료 라이선스이며, 무료 온라인 검사기는 파일을 자신들의 서버로 받습니다. 그래서 VellumPDF는 파일에서 모호함 없이 읽을 수 있는 것을 확인하고, 확인하지 않는 것의 목록으로 마무리합니다: PDF/UA 완전 준수, 실제 읽기 순서, 태그가 지정된 표와 목록, 대체 텍스트의 품질입니다.',
      },
      {
        q: '보고서는 정확히 무엇을 확인하나요?',
        a: '열한 가지 항목입니다. 문서 제목(정보와 XMP에 있는 것)과 뷰어의 표시줄에 표시하도록 하는 요청, 선언된 언어와 그 유효성, 스캔 이미지가 아닌 실제 텍스트의 페이지별 유무, 문서의 태그 지정(MarkInfo /Marked와 구조 트리), /Figure로 태그가 지정된 이미지와 그 대체 텍스트, H1부터 H6까지의 계층 구조 제목, 20페이지를 넘는 문서의 책갈피, 양식 필드의 툴팁, 대비 추정, XMP의 PDF/UA 식별자, 그리고 접근성을 위한 텍스트 추출을 금지하는 제한입니다. 이 항목들은 2026년 9월 17일에 참조한 veraPDF의 PDF/UA-1 검증 프로파일 6.2, 7.1, 7.2, 7.3절을 따릅니다.',
      },
      {
        q: '대비가 왜 추정이라고 안내되나요?',
        a: '실제로 추정이기 때문입니다. VellumPDF는 처음 열 페이지를 낮은 해상도(약 100 pixels per inch)로 그리고, 색을 묶어 가장 흔한 색을 배경으로 삼으며, 더 어두운 잉크보다 훨씬 수가 적은 중간 색조(글자 가장자리의 부드러운 처리 픽셀)를 버린 다음, 배경과 남은 각 잉크 색 사이의 WCAG 대비 비율을 계산합니다. 사용하는 기준은 4.5:1로, WCAG 2.1 AA 수준의 성공 기준 1.4.3입니다(w3.org/TR/WCAG21, 2026년 9월 17일 참조). 이 측정은 글자 크기를 알지 못하고(WCAG는 18포인트가 넘으면 3:1만 요구합니다), 사진 위에 놓인 텍스트는 구별하지 못하며, 긴 검은 텍스트 속에 들어 있는 연회색 한 줄은 놓치고, 열 번째 페이지 너머는 보지 않습니다.',
      },
      {
        q: 'VellumPDF가 보고서에서 지적한 것을 고칠 수 있나요?',
        a: '일부만 가능하며, 항목별로 그렇게 알려 드립니다. 텍스트가 없는 페이지는 문자 인식으로 되살릴 수 있고, 빠진 제목은 메타데이터 도구로 쓸 수 있으며, 암호화에 따른 제한은 잠금 해제 도구로 제거할 수 있습니다. 반면 VellumPDF는 구조 태그나 이미지의 대체 텍스트를 추가할 수 없습니다. 문서의 의미를 이해해야 하는 일이며, 문서를 만든 프로그램에서 해야 합니다. VellumPDF의 메타데이터 도구도 문서의 언어나 제목 표시 요청은 쓰지 못하며, 이 두 설정은 파일의 다른 곳에 있습니다.',
      },
      {
        q: '누가 PDF를 접근 가능하게 만들어야 하나요?',
        a: '스위스에서는 장애인 평등법(LHand, RS 151.3, 2004년 시행)에 따라 행정 기관은 디지털 서비스를 모두가 이용할 수 있게 해야 하며, 연방 행정부는 이를 위해 eCH-0059 표준을 적용합니다. 이 표준의 3.0 버전은 2020년 6월 25일에 승인되었고 WCAG 2.1 AA 수준을 따릅니다. 유럽 연합에서는 European Accessibility Act(지침 (EU) 2019/882)가 2025년 6월 28일부터 많은 민간 제품과 서비스에 적용됩니다. 2026년 9월 17일에 참조한 출처: ebgb.admin.ch, ech.ch, 유럽 위원회의 AccessibleEU 센터.',
      },
    ],
    ru: [
      {
        q: 'Заменяет ли эта проверка полную проверку PDF/UA?',
        a: 'Нет, и отчёт сам об этом говорит. Ни одна свободная библиотека не проверяет стандарт PDF/UA (ISO 14289-1) в браузере: veraPDF написан на Java, движки на WebAssembly распространяются по платной лицензии, а бесплатные онлайн-проверки получают ваш файл на свой сервер. Поэтому VellumPDF проверяет то, что однозначно читается в файле, и завершает списком того, чего он не проверяет: полное соответствие PDF/UA, реальный порядок чтения, размеченные таблицы и списки и качество альтернативных текстов.',
      },
      {
        q: 'Что именно проверяет отчёт?',
        a: 'Одиннадцать пунктов. Название документа (в информации и в XMP) и требование показывать его в строке программы просмотра; указанный язык и его допустимость; наличие настоящего текста постранично — в отличие от изображения скана; разметку документа (MarkInfo /Marked и дерево структуры); изображения, размеченные как /Figure, и их альтернативный текст; иерархию заголовков H1–H6; закладки при объёме более двадцати страниц; подсказки полей формы; оценку контраста; идентификатор PDF/UA в XMP; и ограничения, которые запретили бы извлечение текста в целях доступности. Эти пункты следуют разделам 6.2, 7.1, 7.2 и 7.3 профиля проверки PDF/UA-1 в veraPDF, сверенного 17.09.2026.',
      },
      {
        q: 'Почему контраст объявляется оценкой?',
        a: 'Потому что это и есть оценка. VellumPDF отрисовывает первые десять страниц в уменьшенном разрешении (около 100 точек на дюйм), группирует цвета, берёт самый частый как фон, отбрасывает промежуточные оттенки, гораздо менее многочисленные, чем более тёмные чернила, — это пиксели сглаживания краёв букв, — а затем вычисляет коэффициент контраста WCAG между фоном и каждым оставшимся цветом чернил. Принятый порог — 4,5:1, критерий 1.4.3 WCAG 2.1 уровня AA (w3.org/TR/WCAG21, просмотрено 17.09.2026). Это измерение не знает размера символов — WCAG требует всего 3:1 для текста крупнее 18 пунктов, — не различает текст на фотографии, пропускает отдельную строку светло-серого, утонувшую в длинном чёрном тексте, и не смотрит дальше десятой страницы.',
      },
      {
        q: 'Может ли VellumPDF исправить то, на что указывает отчёт?',
        a: 'Лишь отчасти, и он говорит об этом по пунктам. Страница без текста исправляется распознаванием символов; отсутствующее название записывается инструментом «Метаданные»; ограничения шифрования снимаются инструментом «Снять пароль». Однако VellumPDF не умеет добавлять теги структуры и альтернативные тексты изображений: для этого нужно понимать смысл документа, и это делается в программе, создавшей документ. Инструмент «Метаданные» VellumPDF также не записывает язык документа и требование показывать название — две настройки, которые находятся в другом месте файла.',
      },
      {
        q: 'Кто обязан делать свои PDF доступными?',
        a: 'В Швейцарии закон о равенстве людей с ограниченными возможностями (LHand, RS 151.3, действует с 2004 года) обязывает органы власти делать их цифровые услуги пригодными для всех, а федеральная администрация применяет для этого стандарт eCH-0059, версия 3.0 которого утверждена 25.06.2020 и опирается на WCAG 2.1 уровня AA. В Европейском союзе European Accessibility Act (директива (ЕС) 2019/882) с 28.06.2025 применяется ко многим частным продуктам и услугам. Источники, сверенные 17.09.2026: ebgb.admin.ch, ech.ch и центр AccessibleEU Европейской комиссии.',
      },
    ],
    zh: [
      {
        q: '这项检查能取代完整的 PDF/UA 验证吗？',
        a: '不能，而且报告自己也这样说。没有任何免费的库，能在浏览器中验证 PDF/UA（ISO 14289-1）标准：veraPDF 是用 Java 编写的，基于 WebAssembly 的引擎需要付费许可，而免费的在线检查工具，则会把您的文件发送到它们的服务器。因此，VellumPDF 检查的是文件中可以毫无歧义地读到的内容，并在最后列出它不检查的内容：完整的 PDF/UA 合规性、真实的阅读顺序、带标签的表格和列表，以及替代文字的质量。',
      },
      {
        q: '报告究竟检查了什么？',
        a: '十一项。文档的标题（在信息字典和 XMP 中），以及要求在阅读器标题栏中显示它的设置；声明的语言及其有效性；逐页检查是否有真实的文字，而不是扫描图像；文档的标签（MarkInfo /Marked 和结构树）；标记为 /Figure 的图片及其替代文字；H1 至 H6 的分级标题；二十页以上的书签；表单字段的提示文字；对比度的估算；XMP 中的 PDF/UA 标识；以及禁止出于无障碍目的提取文字的限制。这些项目遵循 veraPDF 的 PDF/UA-1 验证配置中的第 6.2、7.1、7.2 和 7.3 条款，查阅于 2026 年 9 月 17 日。',
      },
      {
        q: '为什么对比度被说成是估算？',
        a: '因为它确实是估算。VellumPDF 会以较低的分辨率（约每英寸 100 点）绘制前十页，对颜色归组，把出现最频繁的作为背景，剔除比更深的墨色少得多的中间色调——它们是字母边缘平滑处理产生的像素——然后计算背景与每种剩余墨色之间的 WCAG 对比度。采用的阈值是 4.5:1，即 WCAG 2.1 的 AA 级别中 1.4.3 条的阈值（w3.org/TR/WCAG21，查阅于 2026 年 9 月 17 日）。这项测量不了解字符的大小——WCAG 对 18 磅以上的文字，只要求 3:1——不能区分放在照片上的文字，会漏掉淹没在一大段黑色文字中的孤零零一行浅灰色，也不会查看第十页之后的内容。',
      },
      {
        q: 'VellumPDF 能更正报告所指出的问题吗？',
        a: '只能部分做到，而且它会逐项说明。没有文字的页面，可以通过字符识别来补救；缺少的标题，可以用元数据工具来写入；加密的限制，可以用解除密码的工具来解除。但是，VellumPDF 不能添加结构标签，也不能添加图片的替代文字：这需要理解文档的含义，只能在生成该文档的软件中完成。VellumPDF 的元数据工具，也不能写入文档的语言，或要求显示标题的设置，这两项设置位于文件中的其他地方。',
      },
      {
        q: '谁有义务让自己的 PDF 具备无障碍性？',
        a: '在瑞士，《残疾人平等法》（LHand，RS 151.3，自 2004 年起施行）要求主管部门让其数字化服务人人可用，联邦行政机关为此采用 eCH-0059 标准，其 3.0 版本已于 2020 年 6 月 25 日获得批准，并采纳了 AA 级别的 WCAG 2.1。在欧盟，《欧洲无障碍法案》（指令（EU）2019/882）自 2025 年 6 月 28 日起，适用于许多私营的产品和服务。查阅的来源，日期为 2026 年 9 月 17 日：ebgb.admin.ch、ech.ch 和欧盟委员会的 AccessibleEU 中心。',
      },
    ],
    pl: [
      {
        q: 'Czy ta weryfikacja zastępuje pełną walidację PDF/UA?',
        a: 'Nie, i sam raport to mówi. Żadna wolna biblioteka nie waliduje normy PDF/UA (ISO 14289-1) w przeglądarce: veraPDF jest napisane w Javie, silniki WebAssembly mają płatną licencję, a darmowe weryfikatory online odbierają Twój plik na swoim serwerze. VellumPDF sprawdza więc to, co da się jednoznacznie odczytać z pliku, i kończy listą tego, czego nie sprawdza: pełną zgodność PDF/UA, rzeczywistą kolejność czytania, otagowane tabele i listy oraz jakość tekstów alternatywnych.',
      },
      {
        q: 'Co dokładnie sprawdza raport?',
        a: 'Jedenaście punktów. Tytuł dokumentu (w informacjach i w XMP) oraz żądanie wyświetlenia go na pasku czytnika; zadeklarowany język i jego poprawność; obecność prawdziwego tekstu strona po stronie, w przeciwieństwie do obrazu skanu; otagowanie dokumentu (MarkInfo /Marked i drzewo struktury); obrazy otagowane /Figure i ich tekst alternatywny; hierarchiczne nagłówki od H1 do H6; zakładki powyżej dwudziestu stron; pływające opisy pól formularza; szacunek kontrastu; identyfikator PDF/UA w XMP; oraz ograniczenia, które zabraniałyby wyodrębniania tekstu do celów dostępności. Te punkty odpowiadają klauzulom 6.2, 7.1, 7.2 i 7.3 profilu walidacji PDF/UA-1 veraPDF, sprawdzonym 17.09.2026.',
      },
      {
        q: 'Dlaczego kontrast jest zapowiadany jako szacunek?',
        a: 'Ponieważ nim jest. VellumPDF rysuje pierwsze dziesięć stron w zmniejszonej rozdzielczości (około 100 punktów na cal), grupuje kolory, wybiera najczęstszy jako tło, odrzuca pośrednie odcienie znacznie mniej liczne niż ciemniejszy tusz — to piksele wygładzania krawędzi liter — a następnie oblicza współczynnik kontrastu WCAG między tłem a każdym pozostałym kolorem tuszu. Użyty próg to 4,5:1, ten z kryterium 1.4.3 WCAG 2.1 na poziomie AA (w3.org/TR/WCAG21, sprawdzone 17.09.2026). Ten pomiar nie zna rozmiaru znaków — WCAG wymaga tylko 3:1 powyżej 18 punktów —, nie odróżnia tekstu umieszczonego na fotografii, przepuszcza pojedynczą linię jasnoszarego tekstu zanurzoną w długim czarnym tekście i nie sięga poza dziesiątą stronę.',
      },
      {
        q: 'Czy VellumPDF potrafi poprawić to, co wskazuje raport?',
        a: 'Tylko częściowo, i mówi to punkt po punkcie. Strona bez tekstu naprawia się rozpoznawaniem znaków; brakujący tytuł zapisuje się narzędziem Metadane; ograniczenia szyfrowania usuwa się narzędziem Odblokuj. Z drugiej strony VellumPDF nie potrafi dodać tagów struktury ani tekstów alternatywnych obrazów: to wymaga zrozumienia sensu dokumentu i robi się w programie, który go stworzył. Narzędzie Metadane VellumPDF też nie zapisuje języka dokumentu ani żądania wyświetlenia tytułu, dwóch ustawień znajdujących się w innej części pliku.',
      },
      {
        q: 'Kto jest zobowiązany uczynić swoje pliki PDF dostępnymi?',
        a: 'W Szwajcarii ustawa o równouprawnieniu osób niepełnosprawnych (LHand, RS 151.3, obowiązująca od 2004) zobowiązuje władze do udostępniania swoich usług cyfrowych wszystkim, a administracja federalna stosuje w tym celu standard eCH-0059, którego wersja 3.0 została zatwierdzona 25.06.2020 i opiera się na WCAG 2.1 na poziomie AA. W Unii Europejskiej European Accessibility Act (dyrektywa (UE) 2019/882) obowiązuje od 28.06.2025 wobec licznych prywatnych produktów i usług. Źródła sprawdzone 17.09.2026: ebgb.admin.ch, ech.ch oraz centrum AccessibleEU Komisji Europejskiej.',
      },
    ],
    tr: [
      {
        q: 'Bu kontrol, eksiksiz bir PDF/UA doğrulamasının yerini tutar mı?',
        a: 'Hayır, ve rapor bunu kendisi söylüyor. Hiçbir açık kaynak kütüphane PDF/UA standardını (ISO 14289-1) bir tarayıcıda doğrulamaz: veraPDF Java ile yazılmıştır, WebAssembly motorları ticari lisanslıdır ve ücretsiz çevrimiçi doğrulayıcılar dosyanızı kendi sunucularında alır. VellumPDF bu nedenle dosyadan belirsizlik olmadan okunabileni kontrol eder ve neyi kontrol etmediğinin listesiyle biter: eksiksiz PDF/UA uygunluğu, gerçek okuma sırası, etiketlenmiş tablolar ve listeler, ve alternatif metinlerin kalitesi.',
      },
      {
        q: 'Rapor tam olarak neyi kontrol ediyor?',
        a: 'On bir nokta. Belge başlığı (bilgilerde ve XMP’de) ve bunu okuyucunun başlık çubuğunda gösterme isteği; belirtilen dil ve geçerliliği; bir taramanın görüntüsünün aksine, sayfa sayfa gerçek metnin varlığı; belgenin etiketlenmesi (MarkInfo /Marked ve yapı ağacı); /Figure olarak etiketlenmiş görseller ve alternatif metinleri; H1’den H6’ya sıralanmış başlıklar; yirmi sayfayı aşan yer imleri; form alanlarının araç ipuçları; bir kontrast tahmini; XMP’deki PDF/UA tanımlayıcısı; ve erişilebilirlik amacıyla metin çıkarmayı yasaklayacak kısıtlamalar. Bu noktalar, 17.09.2026’da incelenen veraPDF’in PDF/UA-1 doğrulama profilinin 6.2, 7.1, 7.2 ve 7.3 maddelerini izler.',
      },
      {
        q: 'Kontrast neden bir tahmin olarak duyuruluyor?',
        a: 'Çünkü öyle. VellumPDF, ilk on sayfayı düşük çözünürlükte (yaklaşık 100 inç başına nokta) çizer, renkleri gruplandırır, en sık olanı arka plan olarak tutar, daha koyu bir mürekkepten çok daha az bulunan ara tonları — bunlar harf kenarlarının yumuşatma pikselleridir — göz ardı eder, ardından arka plan ile kalan her mürekkep rengi arasındaki WCAG kontrast oranını hesaplar. Kullanılan eşik, AA düzeyinde WCAG 2.1’in 1.4.3 başarı kriterinden gelen 4,5:1’dir (w3.org/TR/WCAG21, 17.09.2026’da incelendi). Bu ölçüm karakterlerin boyutunu bilmez — WCAG 18 puntonun üzerinde yalnızca 3:1 ister —, bir fotoğrafın üzerine yerleştirilmiş bir metni ayırt etmez, uzun siyah bir metnin içine gömülü tek bir açık gri satırı kaçırır ve onuncu sayfanın ötesine bakmaz.',
      },
      {
        q: 'VellumPDF raporun işaretlediğini düzeltebilir mi?',
        a: 'Yalnızca kısmen, ve bunu nokta nokta söyler. Metni olmayan bir sayfa karakter tanımayla kurtarılır; eksik bir başlık Meta veriler aracıyla yazılır; şifreleme kısıtlamaları Kilidi aç aracıyla kaldırılır. Buna karşılık VellumPDF, yapı etiketlerini veya görsellerin alternatif metinlerini ekleyemez: bu, belgenin anlamını anlamayı gerektirir ve onu üreten yazılımda yapılır. VellumPDF’in Meta veriler aracı da belge dilini veya başlığı gösterme isteğini yazmaz, dosyanın başka bir yerinde bulunan iki ayar.',
      },
      {
        q: 'PDF’lerini erişilebilir yapmakla kim yükümlü?',
        a: 'İsviçre’de, 2004’ten beri yürürlükte olan engelli bireylerin eşitliği yasası (LHand, RS 151.3), yetkilileri dijital hizmetlerini herkes için kullanılabilir kılmakla yükümlü kılar ve federal yönetim bunun için, 25.06.2020’de onaylanan ve WCAG 2.1’i AA düzeyinde benimseyen eCH-0059 standardını 3.0 sürümüyle uygular. Avrupa Birliği’nde, European Accessibility Act (direktif (AB) 2019/882) 28.06.2025’ten beri birçok özel ürün ve hizmete uygulanmaktadır. 17.09.2026’da incelenen kaynaklar: ebgb.admin.ch, ech.ch ve Avrupa Komisyonu’nun AccessibleEU merkezi.',
      },
    ],
    id: [
      {
        q: 'Apakah pemeriksaan ini menggantikan validasi PDF/UA yang lengkap?',
        a: 'Tidak, dan laporan itu sendiri menyatakannya. Tidak ada pustaka gratis yang memvalidasi standar PDF/UA (ISO 14289-1) di dalam peramban: veraPDF ditulis dalam Java, mesin WebAssembly berlisensi berbayar, dan pemeriksa daring gratis menerima berkas Anda di server mereka. Oleh karena itu, VellumPDF memeriksa apa yang dapat dibaca tanpa ambiguitas dari berkas tersebut, dan diakhiri dengan daftar hal yang tidak diperiksanya: kesesuaian PDF/UA secara penuh, urutan baca yang sebenarnya, tabel dan daftar yang diberi tag, serta kualitas teks alternatif.',
      },
      {
        q: 'Apa saja yang benar-benar diperiksa oleh laporan ini?',
        a: 'Sebelas hal. Judul dokumen (pada informasi dokumen dan pada XMP) serta permintaan untuk menampilkannya di bilah judul pembaca; bahasa yang dinyatakan dan keabsahannya; keberadaan teks nyata di setiap halaman, berbeda dengan gambar hasil pindai; penandaan (tagging) dokumen (MarkInfo /Marked dan pohon struktur); gambar yang diberi tag /Figure beserta teks alternatifnya; judul berjenjang H1 hingga H6; penanda (bookmark) untuk dokumen di atas dua puluh halaman; keterangan (tooltip) pada bidang formulir; perkiraan kontras; pengenal PDF/UA pada XMP; serta pembatasan yang melarang ekstraksi teks untuk tujuan aksesibilitas. Poin-poin ini mengikuti klausul 6.2, 7.1, 7.2, dan 7.3 dari profil validasi PDF/UA-1 veraPDF, yang diperiksa pada 17.09.2026.',
      },
      {
        q: 'Mengapa kontras diumumkan sebagai perkiraan?',
        a: 'Karena memang begitu adanya. VellumPDF menggambar sepuluh halaman pertama dengan resolusi rendah (sekitar 100 titik per inci), mengelompokkan warna, menetapkan warna paling sering sebagai latar belakang, membuang warna-warna antara yang jauh lebih jarang muncul dibanding tinta yang lebih gelap — itu adalah piksel penghalusan tepi huruf — lalu menghitung rasio kontras WCAG antara latar belakang dan setiap warna tinta yang tersisa. Ambang batas yang digunakan adalah 4,5:1, yaitu kriteria keberhasilan 1.4.3 dari WCAG 2.1 tingkat AA (w3.org/TR/WCAG21, diakses pada 17.09.2026). Pengukuran ini tidak memperhitungkan ukuran huruf — WCAG hanya mensyaratkan 3:1 di atas 18 poin —, tidak membedakan teks yang diletakkan di atas foto, dapat melewatkan satu baris abu-abu terang yang tersembunyi dalam teks hitam yang panjang, dan tidak memeriksa lebih dari halaman kesepuluh.',
      },
      {
        q: 'Bisakah VellumPDF memperbaiki apa yang ditandai laporan ini?',
        a: 'Hanya sebagian, dan hal ini dijelaskan poin demi poin. Halaman tanpa teks dapat dipulihkan dengan pengenalan karakter; judul yang hilang ditulis dengan alat Metadata; pembatasan enkripsi dihapus dengan alat Buka Kunci. Namun, VellumPDF tidak dapat menambahkan tag struktur maupun teks alternatif untuk gambar: hal itu memerlukan pemahaman atas makna dokumen, dan dilakukan pada perangkat lunak yang membuatnya. Alat Metadata VellumPDF juga tidak menuliskan bahasa dokumen maupun permintaan untuk menampilkan judul, dua pengaturan yang berada di bagian lain berkas.',
      },
      {
        q: 'Siapa yang wajib membuat PDF-nya dapat diakses?',
        a: 'Di Swiss, undang-undang kesetaraan bagi penyandang disabilitas (LHand, RS 151.3, berlaku sejak 2004) mewajibkan otoritas publik membuat layanan digitalnya dapat digunakan oleh semua orang, dan pemerintah federal menerapkan standar eCH-0059 untuk itu, yang versi 3.0-nya disetujui pada 25.06.2020 dan mengambil alih WCAG 2.1 tingkat AA. Di Uni Eropa, European Accessibility Act (arahan (UE) 2019/882) berlaku sejak 28.06.2025 untuk banyak produk dan layanan swasta. Sumber yang diperiksa pada 17.09.2026: ebgb.admin.ch, ech.ch, dan pusat AccessibleEU milik Komisi Eropa.',
      },
    ],
    nl: [
      {
        q: 'Vervangt deze controle een volledige PDF/UA-validatie?',
        a: 'Nee, en het rapport zelf zegt dat ook. Geen enkele gratis bibliotheek valideert de PDF/UA-norm (ISO 14289-1) in een browser: veraPDF is in Java geschreven, WebAssembly-motoren zijn betaald gelicentieerd, en gratis online controles ontvangen uw bestand op hun eigen server. VellumPDF controleert daarom wat ondubbelzinnig uit het bestand valt af te lezen, en sluit af met de lijst van wat niet wordt gecontroleerd: volledige PDF/UA-conformiteit, de werkelijke leesvolgorde, getagde tabellen en lijsten, en de kwaliteit van de alternatieve teksten.',
      },
      {
        q: 'Wat controleert het rapport precies?',
        a: 'Elf punten. De titel van het document (in de documentinformatie en in XMP) en het verzoek om die in de titelbalk van de lezer te tonen; de opgegeven taal en de geldigheid ervan; de aanwezigheid van echte tekst per pagina, in tegenstelling tot het beeld van een scan; de tagging van het document (MarkInfo /Marked en structuurboom); de getagde afbeeldingen /Figure en hun alternatieve tekst; de hiërarchische kopteksten van H1 tot en met H6; de bladwijzers vanaf twintig pagina’s; de zwevende beschrijvingen van formuliervelden; een schatting van het contrast; de PDF/UA-identificatie in de XMP; en de beperkingen die tekstextractie voor toegankelijkheidsdoeleinden zouden verbieden. Deze punten volgen de clausules 6.2, 7.1, 7.2 en 7.3 van het PDF/UA-1-validatieprofiel van veraPDF, geraadpleegd op 17.09.2026.',
      },
      {
        q: 'Waarom wordt het contrast als een schatting aangeduid?',
        a: 'Omdat het er een is. VellumPDF rendert de eerste tien pagina’s op verlaagde resolutie (ongeveer 100 dpi), groepeert de kleuren, houdt de meest voorkomende aan als achtergrond, verwerpt de tussentinten die veel minder talrijk zijn dan een donkerdere inktkleur — dit zijn de anti-aliasingpixels van de letterranden — en berekent vervolgens de WCAG-contrastverhouding tussen de achtergrond en elke overblijvende inktkleur. De gebruikte drempel is 4,5:1, die van criterium 1.4.3 van WCAG 2.1 op niveau AA (w3.org/TR/WCAG21, geraadpleegd op 17.09.2026). Deze meting houdt geen rekening met de tekengrootte — WCAG vereist boven 18 punt slechts 3:1 —, maakt geen onderscheid voor tekst die over een foto is geplaatst, laat een geïsoleerde regel lichtgrijs tussen een lange zwarte tekst ongemerkt passeren, en kijkt niet verder dan de tiende pagina.',
      },
      {
        q: 'Kan VellumPDF verhelpen wat het rapport aanwijst?',
        a: 'Slechts gedeeltelijk, en dat wordt punt voor punt aangegeven. Een pagina zonder tekst wordt hersteld met tekstherkenning; een ontbrekende titel wordt toegevoegd met de tool Metadata; encryptiebeperkingen worden verwijderd met de tool Ontgrendelen. VellumPDF kan echter geen structuurtags of alternatieve teksten voor afbeeldingen toevoegen: dat vereist begrip van de inhoud van het document, en gebeurt in het programma waarmee het is gemaakt. Ook de tool Metadata van VellumPDF schrijft niet de taal van het document of het verzoek om de titel te tonen: die twee instellingen bevinden zich elders in het bestand.',
      },
      {
        q: 'Wie is verplicht om zijn PDF’s toegankelijk te maken?',
        a: 'In Zwitserland verplicht de wet op de gelijkheid van mensen met een handicap (LHand, RS 151.3, van kracht sinds 2004) de overheid om haar digitale diensten voor iedereen bruikbaar te maken, en de federale overheid past daarvoor de norm eCH-0059 toe, waarvan versie 3.0 op 25.06.2020 is goedgekeurd en WCAG 2.1 op niveau AA overneemt. In de Europese Unie is de European Accessibility Act (richtlijn (EU) 2019/882) sinds 28.06.2025 van toepassing op talrijke particuliere producten en diensten. Bronnen geraadpleegd op 17.09.2026: ebgb.admin.ch, ech.ch en het AccessibleEU-centrum van de Europese Commissie.',
      },
    ],
    vi: [
      {
        q: 'Việc kiểm tra này có thay thế một quá trình xác nhận PDF/UA đầy đủ không?',
        a: 'Không, và chính bản báo cáo cũng nói vậy. Không có thư viện mã nguồn mở nào xác nhận chuẩn PDF/UA (ISO 14289-1) ngay trong trình duyệt: veraPDF được viết bằng Java, các engine WebAssembly có giấy phép trả phí, còn các công cụ kiểm tra trực tuyến miễn phí thì nhận tệp của bạn trên máy chủ của họ. Vì vậy VellumPDF chỉ kiểm tra những gì đọc được rõ ràng từ tệp, và kết thúc bằng danh sách những gì công cụ không kiểm tra: sự tuân thủ PDF/UA đầy đủ, thứ tự đọc thực tế, các bảng và danh sách đã gắn thẻ, và chất lượng của văn bản thay thế.',
      },
      {
        q: 'Bản báo cáo kiểm tra chính xác những gì?',
        a: 'Mười một điểm. Tiêu đề tài liệu (trong phần thông tin và trong XMP) cùng yêu cầu hiển thị nó trên thanh tiêu đề của trình đọc; ngôn ngữ được khai báo và tính hợp lệ của nó; sự hiện diện của văn bản thật trên từng trang, khác với hình ảnh của một bản scan; việc gắn thẻ của tài liệu (MarkInfo /Marked và cây cấu trúc); các hình ảnh được gắn thẻ /Figure cùng văn bản thay thế của chúng; các tiêu đề phân cấp H1 đến H6; dấu trang khi tài liệu vượt quá hai mươi trang; chú giải của các ô điền biểu mẫu; một ước tính về độ tương phản; mã định danh PDF/UA trong XMP; và các giới hạn có thể cấm việc trích xuất văn bản vì mục đích tiếp cận. Các điểm này theo các mục 6.2, 7.1, 7.2 và 7.3 của hồ sơ xác nhận PDF/UA-1 của veraPDF, tham khảo ngày 17.09.2026.',
      },
      {
        q: 'Tại sao độ tương phản được thông báo là một ước tính?',
        a: 'Vì đúng là như vậy. VellumPDF vẽ lại mười trang đầu tiên ở độ phân giải thấp (khoảng 100 chấm mỗi inch), gom nhóm các màu, giữ lại màu xuất hiện nhiều nhất làm màu nền, loại bỏ các sắc độ trung gian ít xuất hiện hơn nhiều so với mực đậm — đó là các điểm ảnh khử răng cưa ở viền chữ — rồi tính tỷ lệ tương phản WCAG giữa nền và từng màu mực còn lại. Ngưỡng được dùng là 4,5:1, theo tiêu chí thành công 1.4.3 của WCAG 2.1 ở mức AA (w3.org/TR/WCAG21, tham khảo ngày 17.09.2026). Phép đo này không biết đến cỡ chữ — WCAG chỉ yêu cầu 3:1 với cỡ chữ trên 18 point — không phân biệt được văn bản đặt trên một bức ảnh, bỏ sót một dòng xám nhạt đơn lẻ nằm giữa một đoạn văn bản đen dài, và không xem xét quá trang thứ mười.',
      },
      {
        q: 'VellumPDF có sửa được những gì báo cáo chỉ ra không?',
        a: 'Chỉ một phần, và công cụ nói rõ từng điểm một. Một trang không có văn bản có thể khắc phục bằng tính năng nhận dạng ký tự; tiêu đề còn thiếu được viết bằng công cụ Siêu dữ liệu; các giới hạn mã hóa được gỡ bằng công cụ Mở khóa. Ngược lại, VellumPDF không biết cách thêm thẻ cấu trúc hay văn bản thay thế cho hình ảnh: việc đó đòi hỏi hiểu được ý nghĩa của tài liệu, và phải làm trong phần mềm đã tạo ra nó. Công cụ Siêu dữ liệu của VellumPDF cũng không ghi ngôn ngữ của tài liệu hay yêu cầu hiển thị tiêu đề, hai cài đặt nằm ở nơi khác trong tệp.',
      },
      {
        q: 'Ai có trách nhiệm làm cho PDF của mình có thể tiếp cận được?',
        a: 'Tại Thụy Sĩ, luật về bình đẳng cho người khuyết tật (LHand, RS 151.3, có hiệu lực từ năm 2004) buộc các cơ quan nhà nước phải làm cho dịch vụ số của mình sử dụng được với tất cả mọi người, và chính quyền liên bang áp dụng chuẩn eCH-0059 cho việc này, phiên bản 3.0 được phê duyệt ngày 25.06.2020 và dựa trên WCAG 2.1 ở mức AA. Trong Liên minh châu Âu, European Accessibility Act (chỉ thị (UE) 2019/882) có hiệu lực từ ngày 28.06.2025 đối với nhiều sản phẩm và dịch vụ tư nhân. Nguồn tham khảo ngày 17.09.2026: ebgb.admin.ch, ech.ch và trung tâm AccessibleEU của Ủy ban châu Âu.',
      },
    ],
  },
}
