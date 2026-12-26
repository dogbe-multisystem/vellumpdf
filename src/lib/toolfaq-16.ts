import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'

/** FAQ de nettoyer-texte-ia, ajouté le 26.10.2026. */
export const toolFaq16: Record<string, Partial<Record<Lang, ToolFaqEntry[]>>> = {
  'nettoyer-texte-ia': {
    fr: [
      {
        q: 'L’outil dit-il si un texte a été écrit par une IA ?',
        a: 'Non. Il ne donne ni score ni pourcentage. Les détecteurs d’IA se trompent souvent, en particulier sur les textes de personnes qui écrivent dans une langue apprise, et VellumPDF n’affiche pas un chiffre qu’il ne peut pas vérifier. L’outil retire des traces techniques et surligne des « Indices de style » : des tournures fréquentes chez les IA, qui existent aussi sous la plume d’humains.',
      },
      {
        q: 'Quels caractères invisibles sont retirés ?',
        a: 'Les espaces sans chasse (U+200B), le gluon de mots (U+2060), l’indicateur d’ordre des octets (U+FEFF), le trait d’union conditionnel (U+00AD), les marques de sens d’écriture (U+200E, U+200F, U+202A à U+202E, U+2066 à U+2069), les étiquettes Unicode, qui peuvent porter un texte caché, et quelques autres caractères sans largeur. Les liants U+200C et U+200D ne sont retirés qu’entre lettres latines : ils restent dans les émojis composés, en persan ou en hindi. Les marques de sens restent dans un texte en arabe ou en hébreu.',
      },
      {
        q: 'Les espaces insécables du français sont-elles conservées ?',
        a: 'Oui. Une espace insécable reste devant les deux-points, le point-virgule, les points d’exclamation et d’interrogation et le guillemet fermant, après le guillemet ouvrant, et à côté d’un chiffre (1 250 francs, 10 km). Ailleurs, elle redevient une espace normale. Les espaces idéographiques restent dans un texte chinois, japonais ou coréen.',
      },
      {
        q: 'Que devient la mise en forme Markdown ?',
        a: 'Les dièses des titres, les astérisques du gras et de l’italique, les accents graves du code, les chevrons des citations, les lignes de séparation et les clôtures de blocs de code sont retirés. Les puces « - » deviennent « • », et un lien [texte](adresse) devient « texte (adresse) ». Les tableaux Markdown restent tels quels.',
      },
      {
        q: 'Quelles phrases du chatbot sont retirées ?',
        a: 'En tête, une formule comme « Bien sûr ! Voici une version améliorée : ». En fin, une offre de l’assistant comme « Souhaitez-vous que je le raccourcisse ? » ou « N’hésitez pas à me demander une autre version ». Une formule adressée au destinataire d’une lettre, comme « N’hésitez pas à me contacter », est gardée. Ces formules sont reconnues en français, en allemand, en italien et en anglais. Si une suppression vous semble fausse, décochez-la.',
      },
      {
        q: 'Tout ce que le chatbot ajoute est-il retiré ?',
        a: 'Non. Les légendes d’images d’une réponse avec recherche web, par exemple, ressemblent à du texte ordinaire et restent en place. L’outil liste ce qu’il a changé, pas ce qu’il aurait pu manquer : relisez toujours le texte nettoyé.',
      },
      {
        q: 'Le texte est-il envoyé à un serveur ?',
        a: 'Non. L’analyse et les corrections sont faites par votre navigateur : le texte collé ou le fichier déposé ne quitte pas votre appareil. « Copier le texte » passe par le presse-papiers de votre système, et « Télécharger (.txt) » enregistre un fichier texte en UTF-8.',
      },
    ],
    de: [
      {
        q: 'Sagt das Werkzeug, ob ein Text von einer KI geschrieben wurde?',
        a: 'Nein. Es gibt weder eine Punktzahl noch einen Prozentsatz an. KI-Detektoren irren sich oft, besonders bei Texten von Menschen, die in einer erlernten Sprache schreiben, und VellumPDF zeigt keine Zahl an, die es nicht überprüfen kann. Das Werkzeug entfernt technische Spuren und markiert «Stilhinweise»: Wendungen, die bei KI häufig sind und die auch Menschen verwenden.',
      },
      {
        q: 'Welche unsichtbaren Zeichen werden entfernt?',
        a: 'Leerzeichen ohne Breite (U+200B), der Wortverbinder (U+2060), die Byte-Reihenfolge-Markierung (U+FEFF), der bedingte Trennstrich (U+00AD), Schreibrichtungsmarken (U+200E, U+200F, U+202A bis U+202E, U+2066 bis U+2069), Unicode-Tag-Zeichen, die versteckten Text tragen können, und einige weitere Zeichen ohne Breite. Die Verbinder U+200C und U+200D werden nur zwischen lateinischen Buchstaben entfernt: In zusammengesetzten Emojis, im Persischen oder im Hindi bleiben sie. Schreibrichtungsmarken bleiben in arabischem oder hebräischem Text.',
      },
      {
        q: 'Bleiben die geschützten Leerzeichen der französischen Typografie erhalten?',
        a: 'Ja. Ein geschütztes Leerzeichen bleibt vor Doppelpunkt, Strichpunkt, Ausrufe- und Fragezeichen und schliessendem Guillemet, nach öffnendem Guillemet und neben einer Ziffer (1 250 Franken, 10 km). Anderswo wird es zu einem normalen Leerzeichen. Ideografische Leerzeichen bleiben in chinesischem, japanischem oder koreanischem Text.',
      },
      {
        q: 'Was geschieht mit der Markdown-Formatierung?',
        a: 'Rauten von Überschriften, Sternchen für Fett und Kursiv, Backticks für Code, Zitatzeichen, Trennlinien und die Begrenzungen von Codeblöcken werden entfernt. Aufzählungszeichen «-» werden zu «•», und ein Link [Text](Adresse) wird zu «Text (Adresse)». Markdown-Tabellen bleiben, wie sie sind.',
      },
      {
        q: 'Welche Chatbot-Sätze werden entfernt?',
        a: 'Am Anfang eine Floskel wie «Gerne! Hier ist eine überarbeitete Fassung:». Am Ende ein Angebot des Assistenten wie «Möchten Sie, dass ich ihn kürze?» oder «Lassen Sie mich wissen, wenn Sie etwas brauchen». Ein Schlusssatz an die Empfängerin oder den Empfänger eines Briefs bleibt erhalten. Diese Sätze werden auf Französisch, Deutsch, Italienisch und Englisch erkannt. Wirkt eine Entfernung falsch, entfernen Sie das Häkchen.',
      },
      {
        q: 'Wird alles entfernt, was der Chatbot hinzufügt?',
        a: 'Nein. Bildlegenden in einer Antwort mit Websuche zum Beispiel sehen wie gewöhnlicher Text aus und bleiben stehen. Das Werkzeug listet auf, was es geändert hat, nicht was ihm entgangen sein könnte: Lesen Sie den bereinigten Text immer nochmals durch.',
      },
      {
        q: 'Wird der Text an einen Server gesendet?',
        a: 'Nein. Analyse und Korrekturen laufen in Ihrem Browser: Der eingefügte Text oder die abgelegte Datei verlässt Ihr Gerät nicht. «Text kopieren» nutzt die Zwischenablage Ihres Systems, und «Herunterladen (.txt)» speichert eine Textdatei in UTF-8.',
      },
    ],
    it: [
      {
        q: 'Lo strumento dice se un testo è stato scritto da un’IA?',
        a: 'No. Non dà né punteggio né percentuale. I rilevatori di IA sbagliano spesso, in particolare sui testi di persone che scrivono in una lingua imparata, e VellumPDF non mostra una cifra che non può verificare. Lo strumento toglie tracce tecniche ed evidenzia «Indizi di stile»: formule frequenti nelle IA, che usano anche gli esseri umani.',
      },
      {
        q: 'Quali caratteri invisibili vengono tolti?',
        a: 'Gli spazi a larghezza zero (U+200B), il congiuntore di parole (U+2060), il marcatore dell’ordine dei byte (U+FEFF), il trattino facoltativo (U+00AD), i marcatori di direzione (U+200E, U+200F, da U+202A a U+202E, da U+2066 a U+2069), i caratteri tag Unicode, che possono portare un testo nascosto, e alcuni altri caratteri senza larghezza. I congiuntori U+200C e U+200D vengono tolti solo tra lettere latine: restano negli emoji composti, in persiano o in hindi. I marcatori di direzione restano in un testo arabo o ebraico.',
      },
      {
        q: 'Gli spazi unificatori della tipografia francese vengono mantenuti?',
        a: 'Sì. Uno spazio unificatore resta davanti ai due punti, al punto e virgola, ai punti esclamativo e interrogativo e alla virgoletta di chiusura, dopo la virgoletta di apertura, e accanto a una cifra (1 250 franchi, 10 km). Altrove torna uno spazio normale. Gli spazi ideografici restano in un testo cinese, giapponese o coreano.',
      },
      {
        q: 'Che cosa succede alla formattazione Markdown?',
        a: 'I cancelletti dei titoli, gli asterischi del grassetto e del corsivo, gli accenti gravi del codice, i segni di citazione, le linee di separazione e le chiusure dei blocchi di codice vengono tolti. I punti elenco «-» diventano «•», e un link [testo](indirizzo) diventa «testo (indirizzo)». Le tabelle Markdown restano come sono.',
      },
      {
        q: 'Quali frasi del chatbot vengono tolte?',
        a: 'In apertura, una formula come «Certo! Ecco una versione migliorata:». In chiusura, un’offerta dell’assistente come «Vuole che lo accorci?» o «Mi faccia sapere se desidera altre modifiche». Una frase di chiusura rivolta al destinatario di una lettera viene mantenuta. Queste formule sono riconosciute in francese, tedesco, italiano e inglese. Se una rimozione Le sembra sbagliata, tolga la spunta.',
      },
      {
        q: 'Viene tolto tutto ciò che il chatbot aggiunge?',
        a: 'No. Le didascalie delle immagini in una risposta con ricerca web, per esempio, sembrano testo normale e restano al loro posto. Lo strumento elenca ciò che ha cambiato, non ciò che potrebbe essergli sfuggito: rilegga sempre il testo pulito.',
      },
      {
        q: 'Il testo viene inviato a un server?',
        a: 'No. L’analisi e le correzioni avvengono nel Suo browser: il testo incollato o il file depositato non lasciano il Suo dispositivo. «Copiare il testo» passa per gli appunti del Suo sistema, e «Scaricare (.txt)» salva un file di testo in UTF-8.',
      },
    ],
    en: [
      {
        q: 'Does the tool tell whether a text was written by AI?',
        a: 'No. It gives no score and no percentage. AI detectors are often wrong, especially on texts by people writing in a language they learned, and VellumPDF does not show a number it cannot check. The tool removes technical traces and highlights “Style hints”: phrasing that is common in AI output and that people use too.',
      },
      {
        q: 'Which invisible characters are removed?',
        a: 'Zero-width spaces (U+200B), the word joiner (U+2060), the byte order mark (U+FEFF), the soft hyphen (U+00AD), direction marks (U+200E, U+200F, U+202A to U+202E, U+2066 to U+2069), Unicode tag characters, which can carry hidden text, and a few other zero-width characters. The joiners U+200C and U+200D are only removed between Latin letters: they stay in combined emoji and in Persian or Hindi. Direction marks stay in Arabic or Hebrew text.',
      },
      {
        q: 'Are French non-breaking spaces kept?',
        a: 'Yes. A non-breaking space stays before a colon, a semicolon, an exclamation or question mark and a closing guillemet, after an opening guillemet, and next to a digit (1 250 francs, 10 km). Anywhere else it becomes a normal space. Ideographic spaces stay in Chinese, Japanese or Korean text.',
      },
      {
        q: 'What happens to Markdown formatting?',
        a: 'Heading hashes, bold and italic asterisks, code backticks, quote markers, horizontal rules and code-block fences are removed. “- ” bullets become “• ”, and a [text](address) link becomes “text (address)”. Markdown tables are left as they are.',
      },
      {
        q: 'Which chatbot phrases are removed?',
        a: 'At the start, a line such as “Sure! Here’s a polished version:”. At the end, an offer from the assistant such as “Would you like me to shorten it?” or “Let me know if you need anything else”. A closing line addressed to the recipient of a letter is kept. These phrases are recognised in French, German, Italian and English. If a removal looks wrong, untick it.',
      },
      {
        q: 'Is everything the chatbot adds removed?',
        a: 'No. Image captions in an answer with web search, for example, look like ordinary text and stay in place. The tool lists what it changed, not what it may have missed: always reread the cleaned text.',
      },
      {
        q: 'Is the text sent to a server?',
        a: 'No. The analysis and the fixes run in your browser: the pasted text or the dropped file never leaves your device. “Copy text” goes through your system clipboard, and “Download (.txt)” saves a UTF-8 text file.',
      },
    ],
    es: [
      {
        q: '¿Cómo quitar los rastros de IA de un texto?',
        a: 'Pegue el texto o suelte el archivo: la herramienta quita los rastros técnicos que deja la copia desde ChatGPT, Claude, Gemini o Copilot, como caracteres invisibles, restos de Markdown y parámetros utm. No reescribe sus frases y no promete que un detector de IA cambie de opinión.',
      },
      {
        q: '¿La herramienta dice si un texto lo ha escrito una IA?',
        a: 'No. No da ninguna puntuación ni ningún porcentaje. Los detectores de IA se equivocan a menudo, en particular con los textos de personas que escriben en una lengua aprendida, y VellumPDF no muestra una cifra que no puede verificar. La herramienta quita huellas técnicas y resalta «Indicios de estilo»: expresiones frecuentes en las IA, que también existen en la pluma de personas.',
      },
      {
        q: '¿Qué caracteres invisibles se quitan?',
        a: 'Los espacios de ancho cero (U+200B), el unificador de palabras (U+2060), la marca de orden de bytes (U+FEFF), el guion blando (U+00AD), las marcas de dirección de escritura (U+200E, U+200F, U+202A a U+202E, U+2066 a U+2069), los caracteres de etiqueta Unicode, que pueden llevar un texto oculto, y algunos otros caracteres sin ancho. Los conectores U+200C y U+200D solo se quitan entre letras latinas: se conservan en los emojis compuestos, en persa o en hindi. Las marcas de dirección se conservan en un texto en árabe o en hebreo.',
      },
      {
        q: '¿Se conservan los espacios de no separación del francés?',
        a: 'Sí. Un espacio de no separación se mantiene delante de los dos puntos, el punto y coma, los signos de exclamación e interrogación y la comilla de cierre, después de la comilla de apertura, y junto a una cifra (1 250 francos, 10 km). En cualquier otro sitio vuelve a ser un espacio normal. Los espacios ideográficos se conservan en un texto en chino, japonés o coreano.',
      },
      {
        q: '¿Qué ocurre con el formato Markdown?',
        a: 'Se quitan las almohadillas de los títulos, los asteriscos de la negrita y la cursiva, los acentos graves del código, los signos de las citas, las líneas de separación y los cierres de los bloques de código. Las viñetas «-» pasan a ser «•», y un enlace [texto](dirección) pasa a ser «texto (dirección)». Las tablas Markdown se dejan tal cual.',
      },
      {
        q: '¿Qué frases del chatbot se quitan?',
        a: 'Al principio, una fórmula como «¡Claro! Aquí tiene una versión mejorada:». Al final, una oferta del asistente como «¿Quiere que lo acorte?» o «No dude en pedirme otra versión». Una fórmula dirigida al destinatario de una carta, como «No dude en ponerse en contacto conmigo», se conserva. Estas fórmulas se reconocen en francés, alemán, italiano e inglés. Si una supresión le parece errónea, desmárquela.',
      },
      {
        q: '¿Se quita todo lo que añade el chatbot?',
        a: 'No. Los pies de imagen de una respuesta con búsqueda web, por ejemplo, parecen texto normal y se quedan en su sitio. La herramienta lista lo que ha cambiado, no lo que haya podido pasar por alto: relea siempre el texto limpio.',
      },
      {
        q: '¿Se envía el texto a un servidor?',
        a: 'No. El análisis y las correcciones los hace su navegador: el texto pegado o el archivo soltado no sale de su dispositivo. «Copiar el texto» pasa por el portapapeles de su sistema, y «Descargar (.txt)» guarda un archivo de texto en UTF-8.',
      },
    ],
    pt: [
      {
        q: 'A ferramenta diz se um texto foi escrito por uma IA?',
        a: 'Não. Ela não dá pontuação nem porcentagem. Os detectores de IA erram com frequência, em especial com textos de pessoas que escrevem em uma língua aprendida, e o VellumPDF não exibe um número que não pode verificar. A ferramenta remove vestígios técnicos e destaca «Indícios de estilo»: construções frequentes nas IAs, que também existem na escrita de pessoas.',
      },
      {
        q: 'Quais caracteres invisíveis são removidos?',
        a: 'Os espaços de largura zero (U+200B), o unificador de palavras (U+2060), a marca de ordem de bytes (U+FEFF), o hífen condicional (U+00AD), as marcas de direção de escrita (U+200E, U+200F, U+202A a U+202E, U+2066 a U+2069), os caracteres de etiqueta Unicode, que podem carregar um texto oculto, e alguns outros caracteres sem largura. Os conectores U+200C e U+200D só são removidos entre letras latinas: eles permanecem nos emojis compostos, em persa ou em híndi. As marcas de direção permanecem em um texto em árabe ou em hebraico.',
      },
      {
        q: 'Os espaços não separáveis do francês são mantidos?',
        a: 'Sim. Um espaço não separável permanece antes dos dois-pontos, do ponto e vírgula, dos pontos de exclamação e de interrogação e das aspas de fechamento, depois das aspas de abertura, e ao lado de um número (1 250 francos, 10 km). Em qualquer outro lugar, ele volta a ser um espaço normal. Os espaços ideográficos permanecem em um texto em chinês, japonês ou coreano.',
      },
      {
        q: 'O que acontece com a formatação Markdown?',
        a: 'Os jogos da velha dos títulos, os asteriscos do negrito e do itálico, os acentos graves do código, os sinais das citações, as linhas de separação e as cercas dos blocos de código são removidos. Os marcadores «-» viram «•», e um link [texto](endereço) vira «texto (endereço)». As tabelas Markdown ficam como estão.',
      },
      {
        q: 'Quais frases do chatbot são removidas?',
        a: 'No início, uma fórmula como «Claro! Aqui está uma versão aprimorada:». No fim, uma oferta do assistente como «Quer que eu a encurte?» ou «Fique à vontade para me pedir outra versão». Uma fórmula dirigida ao destinatário de uma carta, como «Fique à vontade para entrar em contato comigo», é mantida. Essas fórmulas são reconhecidas em francês, alemão, italiano e inglês. Se uma remoção parecer errada, desmarque-a.',
      },
      {
        q: 'Tudo o que o chatbot acrescenta é removido?',
        a: 'Não. As legendas de imagens de uma resposta com busca na web, por exemplo, parecem texto comum e continuam no lugar. A ferramenta lista o que mudou, não o que pode ter deixado passar: releia sempre o texto limpo.',
      },
      {
        q: 'O texto é enviado a um servidor?',
        a: 'Não. A análise e as correções são feitas pelo seu navegador: o texto colado ou o arquivo solto não sai do seu aparelho. «Copiar o texto» passa pela área de transferência do seu sistema, e «Baixar (.txt)» salva um arquivo de texto em UTF-8.',
      },
    ],
    hi: [
      {
        q: 'क्या यह टूल बताता है कि टेक्स्ट AI ने लिखा है या नहीं?',
        a: 'नहीं। यह न स्कोर देता है, न प्रतिशत। AI डिटेक्टर अक्सर गलत होते हैं, ख़ासकर उन लोगों के टेक्स्ट पर जो सीखी हुई भाषा में लिखते हैं, और VellumPDF ऐसा आँकड़ा नहीं दिखाता जिसे वह जाँच नहीं सकता। यह टूल तकनीकी निशान हटाता है और “शैली संकेत” हाइलाइट करता है: AI आउटपुट में आम वाक्यांश, जो इंसान भी लिखते हैं।',
      },
      {
        q: 'कौन-से अदृश्य अक्षर हटाए जाते हैं?',
        a: 'शून्य-चौड़ाई वाले स्पेस (U+200B), वर्ड जॉइनर (U+2060), बाइट ऑर्डर मार्क (U+FEFF), सॉफ़्ट हाइफ़न (U+00AD), दिशा-चिह्न (U+200E, U+200F, U+202A से U+202E, U+2066 से U+2069), Unicode टैग अक्षर, जिनमें छिपा टेक्स्ट हो सकता है, और कुछ अन्य शून्य-चौड़ाई वाले अक्षर। जॉइनर U+200C और U+200D केवल लैटिन अक्षरों के बीच हटाए जाते हैं: वे जुड़े हुए इमोजी में और फ़ारसी या हिन्दी में बने रहते हैं। दिशा-चिह्न अरबी या हिब्रू टेक्स्ट में बने रहते हैं।',
      },
      {
        q: 'क्या फ़्रेंच के नॉन-ब्रेकिंग स्पेस रखे जाते हैं?',
        a: 'हाँ। फ़्रेंच वर्तनी में नॉन-ब्रेकिंग स्पेस कोलन, सेमीकोलन, विस्मयादिबोधक और प्रश्न चिह्न तथा बंद होने वाले गीमे (») से पहले, खुलने वाले गीमे («) के बाद और अंकों के पास (1 250 francs, 10 km) बना रहता है। बाकी हर जगह वह सामान्य स्पेस बन जाता है। विचारलिपि वाले स्पेस (पूर्ण-चौड़ाई स्पेस) चीनी, जापानी या कोरियाई टेक्स्ट में बने रहते हैं।',
      },
      {
        q: 'Markdown फ़ॉर्मैटिंग का क्या होता है?',
        a: 'शीर्षक के हैश, बोल्ड और इटैलिक के तारांकन, कोड के बैकटिक, उद्धरण-चिह्न, विभाजक रेखाएँ और कोड ब्लॉक की बाड़ें हटा दी जाती हैं। “- ” वाले बुलेट “• ” बन जाते हैं, और [टेक्स्ट](पता) वाला लिंक “टेक्स्ट (पता)” बन जाता है। Markdown तालिकाएँ जैसी हैं वैसी ही रहती हैं।',
      },
      {
        q: 'चैटबॉट के कौन-से वाक्य हटाए जाते हैं?',
        a: 'शुरू में “ज़रूर! यह रहा सुधारा हुआ संस्करण:” जैसा वाक्य। अंत में असिस्टेंट की ओर से “क्या आप चाहेंगे कि मैं इसे छोटा कर दूँ?” या “कोई और संस्करण चाहिए तो बताइए” जैसा प्रस्ताव। पत्र पाने वाले को संबोधित अंतिम वाक्य, जैसे “कृपया मुझसे संपर्क करने में संकोच न करें”, रखा जाता है। ये वाक्य फ़्रेंच, जर्मन, इतालवी और अंग्रेज़ी में पहचाने जाते हैं। कोई हटाव गलत लगे तो उसका चेक हटा दें।',
      },
      {
        q: 'क्या चैटबॉट का जोड़ा हुआ सब कुछ हटा दिया जाता है?',
        a: 'नहीं। उदाहरण के लिए, वेब खोज वाले उत्तर में इमेज के कैप्शन साधारण टेक्स्ट जैसे दिखते हैं और जगह पर बने रहते हैं। टूल वही सूचीबद्ध करता है जो उसने बदला, वह नहीं जो उससे छूट गया हो सकता है: साफ़ किया हुआ टेक्स्ट हमेशा दोबारा पढ़ें।',
      },
      {
        q: 'क्या टेक्स्ट किसी सर्वर को भेजा जाता है?',
        a: 'नहीं। विश्लेषण और सुधार आपके ब्राउज़र में होते हैं: पेस्ट किया गया टेक्स्ट या छोड़ी गई फ़ाइल आपके डिवाइस से बाहर नहीं जाती। “टेक्स्ट कॉपी करें” आपके सिस्टम के क्लिपबोर्ड से होकर जाता है, और “डाउनलोड करें (.txt)” UTF-8 टेक्स्ट फ़ाइल सहेजता है।',
      },
    ],
    ar: [
      {
        q: 'هل تخبر الأداة إن كان النص مكتوبًا بالذكاء الاصطناعي؟',
        a: 'لا. لا تعطي الأداة درجة ولا نسبة مئوية. كواشف الذكاء الاصطناعي تخطئ كثيرًا، خصوصًا مع نصوص من يكتبون بلغة تعلّموها، ولا يعرض VellumPDF رقمًا لا يستطيع التحقق منه. تزيل الأداة آثارًا تقنية وتظلّل «تلميحات الأسلوب»: صياغات شائعة لدى الذكاء الاصطناعي، ويستعملها البشر أيضًا.',
      },
      {
        q: 'ما الأحرف غير المرئية التي تُزال؟',
        a: 'المسافات عديمة العرض (U+200B)، ورابط الكلمات (U+2060)، وعلامة ترتيب البايتات (U+FEFF)، والواصلة الاختيارية (U+00AD)، وعلامات اتجاه الكتابة (U+200E وU+200F ومن U+202A إلى U+202E ومن U+2066 إلى U+2069)، وأحرف وسوم Unicode التي قد تحمل نصًا مخفيًا، وبعض الأحرف الأخرى عديمة العرض. ولا تُزال الوصلتان U+200C وU+200D إلا بين الأحرف اللاتينية: فتبقيان في الرموز التعبيرية المركبة وفي الفارسية أو الهندية. وتبقى علامات الاتجاه في النص العربي أو العبري.',
      },
      {
        q: 'هل تُحفظ المسافات غير القابلة للكسر الفرنسية؟',
        a: 'نعم. تبقى المسافة غير القابلة للكسر قبل النقطتين والفاصلة المنقوطة وعلامتي التعجب والاستفهام وعلامة الاقتباس الفرنسية الختامية، وبعد علامة الاقتباس الفرنسية الافتتاحية، وبجوار الرقم (1 250 فرنك، 10 كم). وفي غير ذلك تصبح مسافة عادية. وتبقى المسافات الإيديوغرافية في النص الصيني أو الياباني أو الكوري.',
      },
      {
        q: 'ماذا يحدث لتنسيق Markdown؟',
        a: 'تُزال علامات # في العناوين، ونجمات الخط الغامق والمائل، وعلامات الاقتباس العكسية في الشيفرة، وأقواس الاقتباس الزاوية، وخطوط الفصل، وأسوار كتل الشيفرة. وتصبح النقاط «-» «•»، ويصبح الرابط [النص](العنوان) «النص (العنوان)». وتبقى جداول Markdown كما هي.',
      },
      {
        q: 'ما عبارات روبوت الدردشة التي تُزال؟',
        a: 'في البداية، عبارة مثل «بالتأكيد! إليك نسخة محسّنة:». وفي النهاية، عرض من المساعد مثل «هل تريد أن أختصره؟» أو «لا تتردد في أن تطلب مني نسخة أخرى». أما العبارة الموجّهة إلى مستلم الرسالة، مثل «لا تتردد في التواصل معي»، فتبقى. وتُعرف هذه العبارات في الفرنسية والألمانية والإيطالية والإنجليزية. وإن بدت لك إزالة خاطئة، فألغِ تحديدها.',
      },
      {
        q: 'هل يُزال كل ما يضيفه روبوت الدردشة؟',
        a: 'لا. فتعليقات الصور في إجابة مع بحث على الويب، مثلًا، تشبه النص العادي وتبقى في مكانها. تُدرج الأداة ما غيّرته، لا ما قد يفوتها: أعد قراءة النص المنظَّف دائمًا.',
      },
      {
        q: 'هل يُرسل النص إلى خادم؟',
        a: 'لا. يجري التحليل والتصحيح في متصفحك: لا يغادر النص الملصوق ولا الملف المُفلَت جهازك. ويمر «نسخ النص» عبر حافظة نظامك، ويحفظ «تنزيل (.txt)» ملف نص بترميز UTF-8.',
      },
    ],
    th: [
      {
        q: 'เครื่องมือนี้บอกได้ไหมว่าข้อความเขียนโดย AI หรือไม่',
        a: 'ไม่ได้ เครื่องมือนี้ไม่ให้คะแนนและไม่แสดงเปอร์เซ็นต์ ตัวตรวจจับ AI ผิดพลาดบ่อย โดยเฉพาะกับข้อความของคนที่เขียนด้วยภาษาที่เรียนรู้มา และ VellumPDF ไม่แสดงตัวเลขที่ตรวจสอบไม่ได้ เครื่องมือนี้นำร่องรอยทางเทคนิคออก และไฮไลต์ “คำใบ้เรื่องสไตล์” ซึ่งเป็นสำนวนที่พบบ่อยในผลลัพธ์ของ AI แต่คนก็ใช้เช่นกัน',
      },
      {
        q: 'อักขระที่มองไม่เห็นตัวใดบ้างที่ถูกนำออก',
        a: 'ช่องว่างความกว้างศูนย์ (U+200B) ตัวเชื่อมคำ (U+2060) เครื่องหมายลำดับไบต์ (U+FEFF) ยัติภังค์อ่อน (U+00AD) เครื่องหมายทิศทาง (U+200E, U+200F, U+202A ถึง U+202E, U+2066 ถึง U+2069) อักขระแท็ก Unicode ซึ่งอาจซ่อนข้อความไว้ และอักขระความกว้างศูนย์อื่น ๆ อีกเล็กน้อย ตัวเชื่อม U+200C และ U+200D จะถูกนำออกเฉพาะเมื่ออยู่ระหว่างตัวอักษรละติน ส่วนในอีโมจิแบบรวม และในภาษาเปอร์เซียหรือฮินดีจะคงไว้ เครื่องหมายทิศทางจะคงไว้ในข้อความภาษาอาหรับหรือฮีบรู',
      },
      {
        q: 'ช่องว่างไม่ตัดบรรทัดของภาษาฝรั่งเศสยังคงอยู่หรือไม่',
        a: 'ยังคงอยู่ ตามหลักการเขียนภาษาฝรั่งเศส ช่องว่างไม่ตัดบรรทัดจะคงไว้หน้าเครื่องหมายทวิภาค อัฒภาค เครื่องหมายตกใจ เครื่องหมายคำถาม และเครื่องหมายคำพูดปิด (») หลังเครื่องหมายคำพูดเปิด («) และติดกับตัวเลข (1 250 francs, 10 km) ส่วนที่อื่นจะกลายเป็นช่องว่างปกติ ช่องว่างแบบอักษรภาพ (ช่องว่างเต็มความกว้าง) จะคงไว้ในข้อความภาษาจีน ญี่ปุ่น หรือเกาหลี',
      },
      {
        q: 'การจัดรูปแบบ Markdown จะเป็นอย่างไร',
        a: 'เครื่องหมาย # ของหัวเรื่อง ดอกจันของตัวหนาและตัวเอียง เครื่องหมายแบ็กทิกของโค้ด เครื่องหมายอ้างอิง เส้นคั่น และรั้วของบล็อกโค้ดจะถูกนำออก สัญลักษณ์หัวข้อย่อย “- ” จะกลายเป็น “• ” และลิงก์รูปแบบ [ข้อความ](ที่อยู่) จะกลายเป็น “ข้อความ (ที่อยู่)” ตาราง Markdown จะคงไว้ตามเดิม',
      },
      {
        q: 'ประโยคของแชตบอตแบบใดบ้างที่ถูกนำออก',
        a: 'ตอนต้นคือประโยคอย่าง “ได้เลย! นี่คือเวอร์ชันที่ปรับให้ดีขึ้นแล้ว:” ตอนท้ายคือข้อเสนอจากผู้ช่วย เช่น “ต้องการให้ฉันย่อให้สั้นลงไหม” หรือ “หากต้องการเวอร์ชันอื่น บอกได้เลย” ประโยคปิดที่เขียนถึงผู้รับจดหมาย เช่น “โปรดอย่าลังเลที่จะติดต่อฉัน” จะคงไว้ ประโยคเหล่านี้ได้รับการจดจำในภาษาฝรั่งเศส เยอรมัน อิตาลี และอังกฤษ หากเห็นว่าการลบรายการใดไม่ถูกต้อง ให้เอาเครื่องหมายถูกออก',
      },
      {
        q: 'สิ่งที่แชตบอตเพิ่มเข้ามาถูกนำออกทั้งหมดหรือไม่',
        a: 'ไม่ทั้งหมด เช่น คำบรรยายภาพในคำตอบที่มีการค้นหาเว็บ ดูเหมือนข้อความธรรมดาและจะคงอยู่ที่เดิม เครื่องมือนี้แสดงรายการสิ่งที่แก้ไข ไม่ใช่สิ่งที่อาจพลาดไป ดังนั้นโปรดอ่านข้อความที่ล้างแล้วอีกครั้งเสมอ',
      },
      {
        q: 'ข้อความถูกส่งไปยังเซิร์ฟเวอร์หรือไม่',
        a: 'ไม่ การวิเคราะห์และการแก้ไขทำในเบราว์เซอร์ของคุณ ข้อความที่วางหรือไฟล์ที่ลากมาวางจะไม่ออกจากอุปกรณ์ของคุณ “คัดลอกข้อความ” ใช้คลิปบอร์ดของระบบ และ “ดาวน์โหลด (.txt)” จะบันทึกเป็นไฟล์ข้อความ UTF-8',
      },
    ],
    ja: [
      {
        q: 'このツールは、テキストがAIによって書かれたかどうかを判定しますか？',
        a: 'いいえ。スコアもパーセンテージも出しません。AI検出器は誤ることが多く、特に、学んだ言語で書く人のテキストでは顕著です。VellumPDFは、確かめようのない数字を表示しません。このツールは技術的な痕跡を取り除き、「スタイルのヒント」をハイライトします。これはAIの出力に多い言い回しですが、人間も使うものです。',
      },
      {
        q: 'どの不可視文字が取り除かれますか？',
        a: 'ゼロ幅スペース（U+200B）、ワードジョイナー（U+2060）、バイトオーダーマーク（U+FEFF）、ソフトハイフン（U+00AD）、書字方向マーク（U+200E、U+200F、U+202AからU+202E、U+2066からU+2069）、隠れた文章を含みうるUnicodeのタグ文字、そのほかの幅のない文字がいくつかです。結合子のU+200CとU+200Dは、ラテン文字の間にあるときだけ取り除かれます。合成された絵文字、ペルシア語、ヒンディー語では残ります。書字方向マークも、アラビア語やヘブライ語のテキストでは残ります。',
      },
      {
        q: 'フランス語のノーブレークスペースは残りますか？',
        a: 'はい。フランス語の表記では、ノーブレークスペースは、コロン、セミコロン、感嘆符、疑問符、閉じるギュメの前、開くギュメの後、数字の隣（1 250 francs、10 km）に残ります。それ以外の場所では、通常のスペースになります。全角スペースは、中国語、日本語、韓国語のテキストでは残ります。',
      },
      {
        q: 'Markdownの書式はどうなりますか？',
        a: '見出しの#、太字と斜体のアスタリスク、コードのバッククォート、引用の記号、区切り線、コードブロックのフェンスは取り除かれます。「- 」の箇条書きは「• 」になり、[テキスト](アドレス)のリンクは「テキスト (アドレス)」になります。Markdownの表は、そのまま残ります。',
      },
      {
        q: 'チャットボットのどの定型文が取り除かれますか？',
        a: '冒頭では、「もちろんです！改善したバージョンをご用意しました：」のような一文です。末尾では、「短くしましょうか？」や「別のバージョンが必要でしたら、お知らせください」のような、アシスタントからの申し出です。手紙の受取人に向けた「お気軽にご連絡ください」のような結びの一文は残します。これらの定型文は、フランス語、ドイツ語、イタリア語、英語で認識されます。取り除かれた箇所がおかしいと思ったら、チェックを外してください。',
      },
      {
        q: 'チャットボットが加えたものは、すべて取り除かれますか？',
        a: 'いいえ。たとえば、Web検索付きの回答にある画像のキャプションは、普通の文章に見えるため、そのまま残ります。このツールが一覧にするのは変更した箇所であり、見逃したかもしれない箇所ではありません。クリーンアップしたテキストは、必ず読み直してください。',
      },
      {
        q: 'テキストはサーバーに送信されますか？',
        a: 'いいえ。解析と修正はブラウザーの中で行われます。貼り付けたテキストやドロップしたファイルが、お使いの端末の外に出ることはありません。「テキストをコピー」はシステムのクリップボードを使い、「ダウンロード（.txt）」はUTF-8のテキストファイルを保存します。',
      },
    ],
    uk: [
      {
        q: 'Чи визначає інструмент, що текст написав ШІ?',
        a: 'Ні. Він не дає ні оцінки, ні відсотка. Детектори ШІ часто помиляються, особливо на текстах людей, які пишуть вивченою мовою, а VellumPDF не показує число, яке не може перевірити. Інструмент прибирає технічні сліди й підсвічує «Підказки щодо стилю»: звороти, часті в ШІ, які трапляються й у людей.',
      },
      {
        q: 'Які невидимі символи прибираються?',
        a: 'Пробіли нульової ширини (U+200B), зʼєднувач слів (U+2060), позначка порядку байтів (U+FEFF), мʼякий перенос (U+00AD), позначки напрямку письма (U+200E, U+200F, від U+202A до U+202E, від U+2066 до U+2069), теґові символи Unicode, які можуть нести прихований текст, і ще кілька символів нульової ширини. Зʼєднувачі U+200C і U+200D прибираються лише між латинськими літерами: у складених емодзі, а також у перській мові та гінді вони залишаються. У тексті арабською чи івритом позначки напрямку залишаються.',
      },
      {
        q: 'Чи зберігаються французькі нерозривні пробіли?',
        a: 'Так. Нерозривний пробіл залишається перед двокрапкою, крапкою з комою, знаками оклику й питання та закривною французькою лапкою, після відкривної лапки й поруч із цифрою (1 250 франків, 10 км). В інших місцях він стає звичайним пробілом. Ідеографічні пробіли залишаються в китайському, японському чи корейському тексті.',
      },
      {
        q: 'Що відбувається з форматуванням Markdown?',
        a: 'Решітки заголовків, зірочки напівжирного й курсиву, зворотні лапки коду, знаки цитат, розділові лінії та межі блоків коду прибираються. Маркери «-» стають «•», а посилання [текст](адреса) — «текст (адреса)». Таблиці Markdown залишаються без змін.',
      },
      {
        q: 'Які фрази чат-бота прибираються?',
        a: 'На початку — фраза на кшталт «Звісно! Ось покращена версія:». Наприкінці — пропозиція асистента на кшталт «Хочете, я скорочу текст?» або «Звертайтеся, якщо потрібна інша версія». Завершальна фраза, адресована отримувачу листа, наприклад «Не соромтеся звʼязатися зі мною», зберігається. Ці фрази розпізнаються французькою, німецькою, італійською й англійською. Якщо видалення здається хибним, зніміть прапорець.',
      },
      {
        q: 'Чи прибирається все, що додає чат-бот?',
        a: 'Ні. Підписи до зображень у відповіді з вебпошуком, наприклад, схожі на звичайний текст і залишаються на місці. Інструмент перелічує те, що змінив, а не те, що міг пропустити: завжди перечитуйте очищений текст.',
      },
      {
        q: 'Чи надсилається текст на сервер?',
        a: 'Ні. Аналіз і виправлення виконує Ваш браузер: вставлений текст чи перетягнутий файл не залишає Ваш пристрій. «Копіювати текст» використовує буфер обміну Вашої системи, а «Завантажити (.txt)» зберігає текстовий файл в UTF-8.',
      },
    ],
    ko: [
      {
        q: '이 도구는 텍스트를 AI가 썼는지 알려 주나요?',
        a: '아니요. 점수도 퍼센트도 제공하지 않습니다. AI 검사기는 자주 틀리며, 특히 배워서 쓰는 언어로 글을 쓰는 사람의 텍스트에서 그렇습니다. VellumPDF는 확인할 수 없는 숫자를 표시하지 않습니다. 이 도구는 기술적인 흔적을 제거하고 「스타일 힌트」를 강조합니다. AI 결과물에 흔하지만 사람도 쓰는 표현입니다.',
      },
      {
        q: '어떤 보이지 않는 문자가 제거되나요?',
        a: '제로폭 공백(U+200B), 워드 조이너(U+2060), 바이트 순서 표시(U+FEFF), 소프트 하이픈(U+00AD), 방향 표시(U+200E, U+200F, U+202A부터 U+202E, U+2066부터 U+2069), 숨은 텍스트를 담을 수 있는 유니코드 태그 문자, 그 밖의 폭이 없는 문자 몇 가지입니다. 결합 문자 U+200C와 U+200D는 라틴 문자 사이에서만 제거되며, 결합 이모지와 페르시아어, 힌디어에서는 그대로 남습니다. 방향 표시도 아랍어나 히브리어 텍스트에서는 그대로 남습니다.',
      },
      {
        q: '프랑스어의 줄바꿈 없는 공백은 유지되나요?',
        a: '네. 프랑스어 표기법에서 줄바꿈 없는 공백은 콜론, 세미콜론, 느낌표, 물음표, 닫는 기유메 앞과 여는 기유메 뒤, 숫자 옆(1 250 francs, 10 km)에 그대로 남습니다. 그 밖의 위치에서는 일반 공백이 됩니다. 표의 문자용 공백(전각 공백)은 중국어, 일본어, 한국어 텍스트에서 그대로 남습니다.',
      },
      {
        q: 'Markdown 서식은 어떻게 되나요?',
        a: '제목의 #, 굵게와 기울임의 별표, 코드의 백틱, 인용 표시, 구분선, 코드 블록 울타리가 제거됩니다. 「- 」 글머리 기호는 「• 」로 바뀌고, [텍스트](주소) 링크는 「텍스트 (주소)」가 됩니다. Markdown 표는 그대로 둡니다.',
      },
      {
        q: '챗봇의 어떤 문구가 제거되나요?',
        a: '처음에는 「물론이죠! 다듬은 버전입니다:」 같은 문구입니다. 끝에는 「더 짧게 줄여 드릴까요?」나 「다른 버전이 필요하시면 말씀해 주세요」 같은 어시스턴트의 제안입니다. 편지를 받는 사람에게 건네는 「언제든지 연락해 주세요」 같은 맺음말은 그대로 둡니다. 이런 문구는 프랑스어, 독일어, 이탈리아어, 영어로 인식됩니다. 제거된 것이 잘못되었다고 생각되면 체크를 해제하세요.',
      },
      {
        q: '챗봇이 덧붙인 것이 모두 제거되나요?',
        a: '아니요. 예를 들어 웹 검색이 포함된 답변의 이미지 캡션은 평범한 텍스트처럼 보여서 그대로 남습니다. 이 도구는 바꾼 것을 알려 줄 뿐, 놓쳤을 수 있는 것은 알려 주지 않습니다. 정리한 텍스트는 항상 다시 읽어 보세요.',
      },
      {
        q: '텍스트가 서버로 전송되나요?',
        a: '아니요. 분석과 수정은 브라우저에서 이루어집니다. 붙여넣은 텍스트나 놓은 파일은 기기 밖으로 나가지 않습니다. 「텍스트 복사」는 시스템 클립보드를 거치며, 「다운로드(.txt)」는 UTF-8 텍스트 파일로 저장합니다.',
      },
    ],
    ru: [
      {
        q: 'Говорит ли инструмент, написан ли текст ИИ?',
        a: 'Нет. Он не даёт ни оценки, ни процента. Детекторы ИИ часто ошибаются, особенно на текстах людей, пишущих на выученном языке, а VellumPDF не показывает число, которое не может проверить. Инструмент убирает технические следы и подсвечивает «Подсказки по стилю»: обороты, частые у ИИ, которые встречаются и у людей.',
      },
      {
        q: 'Какие невидимые символы удаляются?',
        a: 'Пробелы нулевой ширины (U+200B), соединитель слов (U+2060), метка порядка байтов (U+FEFF), мягкий перенос (U+00AD), маркеры направления письма (U+200E, U+200F, с U+202A по U+202E, с U+2066 по U+2069), теговые символы Unicode, которые могут нести скрытый текст, и ещё несколько символов нулевой ширины. Соединители U+200C и U+200D удаляются только между латинскими буквами: в составных эмодзи, а также в персидском языке и хинди они остаются. В тексте на арабском или иврите маркеры направления остаются.',
      },
      {
        q: 'Сохраняются ли французские неразрывные пробелы?',
        a: 'Да. Неразрывный пробел остаётся перед двоеточием, точкой с запятой, восклицательным и вопросительным знаками и закрывающей французской кавычкой, после открывающей кавычки и рядом с цифрой (1 250 франков, 10 км). В остальных местах он становится обычным пробелом. Идеографические пробелы остаются в китайском, японском или корейском тексте.',
      },
      {
        q: 'Что происходит с разметкой Markdown?',
        a: 'Решётки заголовков, звёздочки полужирного и курсива, обратные кавычки кода, знаки цитат, разделительные линии и границы блоков кода удаляются. Маркеры «-» превращаются в «•», а ссылка [текст](адрес) — в «текст (адрес)». Таблицы Markdown остаются как есть.',
      },
      {
        q: 'Какие фразы чат-бота удаляются?',
        a: 'В начале — фраза вроде «Конечно! Вот улучшенная версия:». В конце — предложение ассистента вроде «Хотите, я сокращу текст?» или «Обращайтесь, если понадобится другая версия». Заключительная фраза, адресованная получателю письма, например «Не стесняйтесь связаться со мной», сохраняется. Эти фразы распознаются во французском, немецком, итальянском и английском. Если удаление кажется неверным, снимите флажок.',
      },
      {
        q: 'Удаляется ли всё, что добавляет чат-бот?',
        a: 'Нет. Подписи к изображениям в ответе с веб-поиском, например, выглядят как обычный текст и остаются на месте. Инструмент перечисляет то, что изменил, а не то, что мог упустить: всегда перечитывайте очищенный текст.',
      },
      {
        q: 'Отправляется ли текст на сервер?',
        a: 'Нет. Анализ и исправления выполняет ваш браузер: вставленный текст или загруженный файл не покидает ваше устройство. «Копировать текст» использует буфер обмена вашей системы, а «Скачать (.txt)» сохраняет текстовый файл в UTF-8.',
      },
    ],
    zh: [
      {
        q: '这个工具能判断文本是不是 AI 写的吗？',
        a: '不能。它不给分数，也不给百分比。AI 检测器经常出错，尤其是对用后天学会的语言写作的人。VellumPDF 不会显示一个无法核实的数字。这个工具会清除技术痕迹，并高亮“风格提示”：这些表述在 AI 输出中很常见，但人类也会这样写。',
      },
      {
        q: '会清除哪些不可见字符？',
        a: '零宽空格（U+200B）、词连接符（U+2060）、字节顺序标记（U+FEFF）、软连字符（U+00AD）、方向标记（U+200E、U+200F、U+202A 至 U+202E、U+2066 至 U+2069）、可能携带隐藏文字的 Unicode 标签字符，以及其他几种零宽字符。连接符 U+200C 和 U+200D 只在拉丁字母之间才会被清除：它们会保留在组合表情符号中，以及波斯文或印地文中。方向标记会保留在阿拉伯文或希伯来文文本中。',
      },
      {
        q: '法语的不换行空格会保留吗？',
        a: '会。按照法语排版习惯，不换行空格会保留在冒号、分号、感叹号、问号和右引号（»）之前，左引号（«）之后，以及数字旁边（1 250 francs、10 km）。在其他位置，它会变成普通空格。表意文字空格（全角空格）会保留在中文、日文或韩文文本中。',
      },
      {
        q: 'Markdown 格式会怎样处理？',
        a: '标题的 #、粗体和斜体的星号、代码的反引号、引用标记、分隔线和代码块围栏都会被清除。“- ”项目符号会变成“• ”，[文字](地址) 形式的链接会变成“文字 (地址)”。Markdown 表格保持原样。',
      },
      {
        q: '会清除聊天机器人的哪些套话？',
        a: '开头是类似“当然可以！这是润色后的版本：”的一句话。结尾是助手提出的类似“需要我把它缩短吗？”或“如果还需要别的版本，请告诉我”的邀请。写给信件收件人的类似“欢迎随时与我联系”的结束语会保留。这些套话可以按法语、德语、意大利语和英语识别。如果觉得某处清除有误，取消勾选即可。',
      },
      {
        q: '聊天机器人加的内容都会被清除吗？',
        a: '不会。例如，带网络搜索的回答中的图片说明，看起来和普通文字一样，会保留原样。这个工具只列出它改动过的地方，不会列出可能漏掉的地方：请务必再读一遍清理后的文本。',
      },
      {
        q: '文本会被发送到服务器吗？',
        a: '不会。分析和修正都在您的浏览器中完成：粘贴的文本或放入的文件不会离开您的设备。“复制文本”会经由系统剪贴板，“下载 (.txt)”会保存为 UTF-8 文本文件。',
      },
    ],
    pl: [
      {
        q: 'Czy narzędzie mówi, czy tekst napisała AI?',
        a: 'Nie. Nie podaje ani wyniku, ani procentu. Detektory AI często się mylą, zwłaszcza przy tekstach osób piszących w języku, którego się nauczyły, a VellumPDF nie wyświetla liczby, której nie może zweryfikować. Narzędzie usuwa ślady techniczne i podświetla „Wskazówki stylistyczne”: sformułowania częste u AI, które występują także w tekstach pisanych przez ludzi.',
      },
      {
        q: 'Jakie niewidoczne znaki są usuwane?',
        a: 'Spacje o zerowej szerokości (U+200B), łącznik słów (U+2060), znacznik kolejności bajtów (U+FEFF), miękki łącznik (U+00AD), znaki kierunku pisma (U+200E, U+200F, U+202A do U+202E, U+2066 do U+2069), znaki tagów Unicode, które mogą zawierać ukryty tekst, oraz kilka innych znaków bez szerokości. Łączniki U+200C i U+200D są usuwane tylko między literami łacińskimi: zostają w złożonych emoji, w języku perskim i w hindi. Znaki kierunku pisma zostają w tekście arabskim lub hebrajskim.',
      },
      {
        q: 'Czy francuskie spacje niełamliwe są zachowywane?',
        a: 'Tak. Spacja niełamliwa zostaje przed dwukropkiem, średnikiem, wykrzyknikiem i znakiem zapytania oraz zamykającym cudzysłowem francuskim, po otwierającym cudzysłowie francuskim i obok cyfry (1 250 franków, 10 km). W innych miejscach wraca do zwykłej spacji. Spacje ideograficzne zostają w tekście chińskim, japońskim lub koreańskim.',
      },
      {
        q: 'Co dzieje się z formatowaniem Markdown?',
        a: 'Usuwane są krzyżyki nagłówków, gwiazdki pogrubienia i kursywy, odwrócone apostrofy kodu, znaki cytatów, linie oddzielające i ogrodzenia bloków kodu. Punktory „-” zamieniają się w „•”, a link [tekst](adres) zamienia się w „tekst (adres)”. Tabele Markdown zostają bez zmian.',
      },
      {
        q: 'Jakie zdania chatbota są usuwane?',
        a: 'Na początku formuła w rodzaju „Jasne! Oto ulepszona wersja:”. Na końcu oferta asystenta, taka jak „Czy chcesz, abym to skrócił?” albo „Śmiało poproś mnie o inną wersję”. Formuła skierowana do adresata listu, na przykład „Proszę się ze mną skontaktować”, zostaje. Te formuły są rozpoznawane po francusku, niemiecku, włosku i angielsku. Jeśli jakieś usunięcie wydaje się błędne, odznacz je.',
      },
      {
        q: 'Czy usuwane jest wszystko, co dodaje chatbot?',
        a: 'Nie. Podpisy pod obrazami w odpowiedzi z wyszukiwaniem w sieci wyglądają na zwykły tekst i na przykład zostają na miejscu. Narzędzie wypisuje to, co zmieniło, a nie to, co mogło przeoczyć: zawsze przeczytaj wyczyszczony tekst jeszcze raz.',
      },
      {
        q: 'Czy tekst jest wysyłany na serwer?',
        a: 'Nie. Analizę i poprawki wykonuje Twoja przeglądarka: wklejony tekst lub upuszczony plik nie opuszcza Twojego urządzenia. „Kopiuj tekst” korzysta ze schowka Twojego systemu, a „Pobierz (.txt)” zapisuje plik tekstowy w UTF-8.',
      },
    ],
    tr: [
      {
        q: 'Araç, bir metnin yapay zekâ tarafından yazılıp yazılmadığını söyler mi?',
        a: 'Hayır. Ne puan verir ne de yüzde. Yapay zekâ dedektörleri sık sık yanılır, özellikle sonradan öğrenilmiş bir dilde yazan kişilerin metinlerinde, ve VellumPDF doğrulayamayacağı bir sayı göstermez. Araç teknik izleri kaldırır ve «Üslup ipuçları» olarak yapay zekâda sık görülen, ama insanların kaleminden de çıkan kalıpları vurgular.',
      },
      {
        q: 'Hangi görünmez karakterler kaldırılır?',
        a: 'Sıfır genişlikli boşluklar (U+200B), sözcük birleştirici (U+2060), bayt sırası işareti (U+FEFF), yumuşak tire (U+00AD), yazı yönü işaretleri (U+200E, U+200F, U+202A ile U+202E arası, U+2066 ile U+2069 arası), gizli metin taşıyabilen Unicode etiket karakterleri ve genişliği olmayan birkaç başka karakter. U+200C ve U+200D birleştiricileri yalnızca Latin harfler arasında kaldırılır: birleşik emojilerde, Farsçada ve Hintçede kalırlar. Yön işaretleri Arapça veya İbranice bir metinde kalır.',
      },
      {
        q: 'Fransızcadaki bölünmez boşluklar korunur mu?',
        a: 'Evet. Bölünmez boşluk; iki nokta, noktalı virgül, ünlem ve soru işaretinden ve kapatan Fransız tırnağından önce, açan tırnaktan sonra ve bir rakamın yanında kalır (1 250 frank, 10 km). Başka her yerde yeniden normal boşluk olur. İdeografik boşluklar Çince, Japonca veya Korece bir metinde kalır.',
      },
      {
        q: 'Markdown biçimlendirmesine ne olur?',
        a: 'Başlıkların diyezleri, kalın ve italiğin yıldızları, kodun ters tırnakları, alıntı işaretleri, ayırıcı çizgiler ve kod bloklarının çitleri kaldırılır. «-» madde işaretleri «•» olur ve bir [metin](adres) bağlantısı «metin (adres)» olur. Markdown tabloları olduğu gibi bırakılır.',
      },
      {
        q: 'Sohbet robotunun hangi cümleleri kaldırılır?',
        a: 'Başta «Tabii! İşte geliştirilmiş bir sürüm:» gibi bir kalıp. Sonda asistanın «Kısaltmamı ister misiniz?» veya «Başka bir sürüm istemekten çekinmeyin» gibi bir teklifi. Bir mektubun alıcısına yöneltilmiş «Benimle iletişime geçmekten çekinmeyin» gibi bir kapanış cümlesi korunur. Bu kalıplar Fransızca, Almanca, İtalyanca ve İngilizcede tanınır. Bir silme size yanlış görünüyorsa, işaretini kaldırın.',
      },
      {
        q: 'Sohbet robotunun eklediği her şey kaldırılır mı?',
        a: 'Hayır. Örneğin web aramalı bir yanıttaki görsel altyazıları sıradan metne benzer ve yerinde kalır. Araç, kaçırmış olabileceği şeyleri değil, değiştirdiği şeyleri listeler: temizlenen metni her zaman yeniden okuyun.',
      },
      {
        q: 'Metin bir sunucuya gönderiliyor mu?',
        a: 'Hayır. Analiz ve düzeltmeleri tarayıcınız yapar: yapıştırılan metin veya bırakılan dosya cihazınızdan çıkmaz. «Metni kopyala» sisteminizin panosunu kullanır, «İndir (.txt)» ise UTF-8 biçiminde bir metin dosyası kaydeder.',
      },
    ],
    id: [
      {
        q: 'Apakah alat ini memberi tahu bahwa suatu teks ditulis oleh AI?',
        a: 'Tidak. Alat ini tidak memberi skor maupun persentase. Detektor AI sering keliru, terutama pada teks orang yang menulis dalam bahasa yang dipelajarinya, dan VellumPDF tidak menampilkan angka yang tidak dapat diverifikasinya. Alat ini menghapus jejak teknis dan menyorot «Petunjuk gaya»: gaya bahasa yang sering muncul pada AI, tetapi juga dipakai manusia.',
      },
      {
        q: 'Karakter tak terlihat apa saja yang dihapus?',
        a: 'Spasi lebar nol (U+200B), penyambung kata (U+2060), penanda urutan byte (U+FEFF), tanda hubung lunak (U+00AD), tanda arah penulisan (U+200E, U+200F, U+202A sampai U+202E, U+2066 sampai U+2069), karakter tag Unicode yang dapat membawa teks tersembunyi, dan beberapa karakter lebar nol lainnya. Penyambung U+200C dan U+200D hanya dihapus di antara huruf Latin: keduanya tetap ada dalam emoji gabungan serta dalam bahasa Persia atau Hindi. Tanda arah penulisan tetap ada dalam teks Arab atau Ibrani.',
      },
      {
        q: 'Apakah spasi tak terputus gaya Prancis dipertahankan?',
        a: 'Ya. Spasi tak terputus tetap ada sebelum titik dua, titik koma, tanda seru, tanda tanya, dan tanda kutip Prancis penutup, setelah tanda kutip Prancis pembuka, serta di samping angka (1 250 franc, 10 km). Di tempat lain, spasi itu menjadi spasi biasa. Spasi ideografis tetap ada dalam teks Tionghoa, Jepang, atau Korea.',
      },
      {
        q: 'Apa yang terjadi pada pemformatan Markdown?',
        a: 'Tanda pagar judul, tanda bintang tebal dan miring, tanda petik terbalik kode, penanda kutipan, garis pemisah, dan pagar blok kode dihapus. Butir «-» diubah menjadi «•», dan tautan [teks](alamat) menjadi «teks (alamat)». Tabel Markdown dibiarkan apa adanya.',
      },
      {
        q: 'Kalimat chatbot apa saja yang dihapus?',
        a: 'Di awal, kalimat seperti «Tentu! Ini versi yang lebih baik:». Di akhir, tawaran dari asisten seperti «Apakah Anda ingin saya mempersingkatnya?» atau «Jangan ragu meminta versi lain». Kalimat penutup yang ditujukan kepada penerima surat, seperti «Jangan ragu menghubungi saya», dipertahankan. Kalimat-kalimat ini dikenali dalam bahasa Prancis, Jerman, Italia, dan Inggris. Jika suatu penghapusan tampak keliru, hapus centangnya.',
      },
      {
        q: 'Apakah semua yang ditambahkan chatbot dihapus?',
        a: 'Tidak. Keterangan gambar dalam jawaban dengan pencarian web, misalnya, tampak seperti teks biasa dan tetap di tempatnya. Alat ini mendaftar apa yang diubahnya, bukan apa yang mungkin terlewat: selalu baca ulang teks yang sudah dibersihkan.',
      },
      {
        q: 'Apakah teks dikirim ke server?',
        a: 'Tidak. Analisis dan perbaikan dijalankan oleh peramban Anda: teks yang ditempel atau berkas yang dilepas tidak pernah meninggalkan perangkat Anda. «Salin teks» melewati papan klip sistem Anda, dan «Unduh (.txt)» menyimpan berkas teks UTF-8.',
      },
    ],
    nl: [
      {
        q: 'Zegt de tool of een tekst door AI is geschreven?',
        a: 'Nee. Er is geen score en geen percentage. AI-detectors vergissen zich vaak, vooral bij teksten van mensen die in een aangeleerde taal schrijven, en VellumPDF toont geen getal dat het niet kan controleren. De tool verwijdert technische sporen en markeert “Stijlaanwijzingen”: formuleringen die vaak in AI-teksten voorkomen en die ook door mensen worden gebruikt.',
      },
      {
        q: 'Welke onzichtbare tekens worden verwijderd?',
        a: 'Spaties zonder breedte (U+200B), de woordverbinder (U+2060), de bytevolgordemarkering (U+FEFF), het zachte afbreekstreepje (U+00AD), richtingtekens (U+200E, U+200F, U+202A tot en met U+202E, U+2066 tot en met U+2069), Unicode-tagtekens, die verborgen tekst kunnen bevatten, en enkele andere tekens zonder breedte. De verbinders U+200C en U+200D worden alleen tussen Latijnse letters verwijderd: in samengestelde emoji’s, in het Perzisch en in het Hindi blijven ze staan. Richtingtekens blijven staan in een Arabische of Hebreeuwse tekst.',
      },
      {
        q: 'Blijven de Franse harde spaties behouden?',
        a: 'Ja. Een harde spatie blijft staan vóór een dubbele punt, een puntkomma, een uitroepteken of vraagteken en een sluitend aanhalingsteken (»), na een openend aanhalingsteken («), en naast een cijfer (1 250 frank, 10 km). Overal elders wordt het weer een gewone spatie. Ideografische spaties blijven staan in een Chinese, Japanse of Koreaanse tekst.',
      },
      {
        q: 'Wat gebeurt er met de Markdown-opmaak?',
        a: 'De hekjes van koppen, de sterretjes voor vet en cursief, de backticks van code, de tekens van citaten, de scheidingslijnen en de afsluitingen van codeblokken worden verwijderd. De opsommingstekens “-” worden “•”, en een link [tekst](adres) wordt “tekst (adres)”. Markdown-tabellen blijven zoals ze zijn.',
      },
      {
        q: 'Welke chatbotzinnen worden verwijderd?',
        a: 'Aan het begin een formule zoals “Natuurlijk! Hier is een verbeterde versie:”. Aan het einde een aanbod van de assistent zoals “Wilt u dat ik het inkort?” of “Aarzel niet om me om een andere versie te vragen”. Een slotformule gericht aan de ontvanger van een brief, zoals “Aarzel niet om contact met mij op te nemen”, blijft behouden. Deze formules worden herkend in het Frans, Duits, Italiaans en Engels. Lijkt een verwijdering onjuist, vink haar dan uit.',
      },
      {
        q: 'Wordt alles verwijderd wat de chatbot toevoegt?',
        a: 'Nee. Onderschriften van afbeeldingen in een antwoord met zoeken op het web lijken bijvoorbeeld op gewone tekst en blijven staan. De tool vermeldt wat hij heeft gewijzigd, niet wat hij mogelijk heeft gemist: lees de opgeschoonde tekst altijd na.',
      },
      {
        q: 'Wordt de tekst naar een server verzonden?',
        a: 'Nee. De analyse en de correcties worden door uw browser uitgevoerd: de geplakte tekst of het neergezette bestand verlaat uw apparaat niet. “Tekst kopiëren” loopt via het klembord van uw systeem, en “Downloaden (.txt)” slaat een tekstbestand in UTF-8 op.',
      },
    ],
    vi: [
      {
        q: 'Công cụ có cho biết một văn bản do AI viết không?',
        a: 'Không. Công cụ không đưa ra điểm số hay phần trăm. Các công cụ phát hiện AI thường sai, nhất là với văn bản của những người viết bằng một ngôn ngữ họ đã học, và VellumPDF không hiển thị một con số mà nó không thể kiểm chứng. Công cụ loại bỏ các dấu vết kỹ thuật và tô sáng «Gợi ý văn phong»: những cách diễn đạt thường gặp ở AI, nhưng con người cũng dùng.',
      },
      {
        q: 'Những ký tự vô hình nào bị loại bỏ?',
        a: 'Khoảng trắng có độ rộng bằng không (U+200B), ký tự nối từ (U+2060), dấu thứ tự byte (U+FEFF), dấu gạch nối mềm (U+00AD), dấu hướng viết (U+200E, U+200F, U+202A đến U+202E, U+2066 đến U+2069), các ký tự thẻ Unicode có thể mang văn bản ẩn, và vài ký tự độ rộng bằng không khác. Các ký tự nối U+200C và U+200D chỉ bị loại bỏ giữa các chữ cái Latin: chúng được giữ trong emoji ghép, cũng như trong tiếng Ba Tư hoặc tiếng Hindi. Dấu hướng viết được giữ trong văn bản tiếng Ả Rập hoặc tiếng Do Thái.',
      },
      {
        q: 'Khoảng trắng không ngắt dòng kiểu Pháp có được giữ lại không?',
        a: 'Có. Khoảng trắng không ngắt dòng được giữ trước dấu hai chấm, dấu chấm phẩy, dấu chấm than, dấu chấm hỏi và dấu ngoặc kép kiểu Pháp đóng, sau dấu ngoặc kép kiểu Pháp mở, và bên cạnh chữ số (1 250 franc, 10 km). Ở những chỗ khác, nó trở thành khoảng trắng thường. Khoảng trắng biểu ý được giữ trong văn bản tiếng Trung, tiếng Nhật hoặc tiếng Hàn.',
      },
      {
        q: 'Định dạng Markdown được xử lý thế nào?',
        a: 'Dấu thăng của tiêu đề, dấu sao của chữ đậm và chữ nghiêng, dấu backtick của mã, dấu trích dẫn, đường kẻ phân cách và rào khối mã bị loại bỏ. Dấu đầu dòng «-» chuyển thành «•», còn liên kết [văn bản](địa chỉ) chuyển thành «văn bản (địa chỉ)». Bảng Markdown được giữ nguyên.',
      },
      {
        q: 'Những câu nào của chatbot bị loại bỏ?',
        a: 'Ở đầu: một câu như «Chắc chắn rồi! Đây là phiên bản được cải thiện:». Ở cuối: lời đề nghị của trợ lý như «Bạn có muốn tôi rút gọn không?» hoặc «Đừng ngại yêu cầu tôi một phiên bản khác». Câu kết gửi cho người nhận thư, như «Đừng ngại liên hệ với tôi», được giữ lại. Các câu này được nhận diện trong tiếng Pháp, tiếng Đức, tiếng Ý và tiếng Anh. Nếu một lần loại bỏ có vẻ sai, hãy bỏ chọn nó.',
      },
      {
        q: 'Mọi thứ chatbot thêm vào có bị loại bỏ không?',
        a: 'Không. Chẳng hạn, chú thích hình ảnh trong câu trả lời có tìm kiếm web trông như văn bản thông thường và vẫn ở nguyên chỗ. Công cụ liệt kê những gì nó đã đổi, không phải những gì nó có thể đã bỏ sót: hãy luôn đọc lại văn bản đã làm sạch.',
      },
      {
        q: 'Văn bản có được gửi đến máy chủ không?',
        a: 'Không. Việc phân tích và chỉnh sửa do trình duyệt của bạn thực hiện: văn bản đã dán hoặc tệp đã thả không bao giờ rời khỏi thiết bị của bạn. «Sao chép văn bản» đi qua bộ nhớ tạm của hệ thống, còn «Tải xuống (.txt)» lưu một tệp văn bản UTF-8.',
      },
    ],
  },
}
