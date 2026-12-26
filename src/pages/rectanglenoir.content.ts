/**
 * Contenu rédactionnel de la page « Ce que cache votre PDF ».
 *
 * Sorti du composant pour que Node puisse le lire : scripts/prerender.mjs
 * importe ce fichier et écrit ce texte dans le HTML statique. Les libellés
 * d'interface (boutons, zone de dépôt, messages d'erreur) restent dans le
 * composant : ils n'apprennent rien à un lecteur et feraient du bruit dans le
 * corps prérendu.
 */
import type { Lang } from '../lib/i18n'

export interface BlocTexte {
  heading: string
  body: string
}

export interface RectangleNoirContent {
  /** Surtitre décoratif, ignoré par le prérendu. */
  eyebrow: string
  title: string
  intro: string
  sections: BlocTexte[]
  questions: BlocTexte[]
}

export const content: Record<Lang, RectangleNoirContent> = {
  fr: {
    eyebrow: 'Démonstration, sur votre document',
    title: 'Le rectangle noir ne cache rien.',
    intro:
      'Poser un rectangle noir sur un nom, une note ou un montant ne retire pas le texte du fichier : le rectangle est un dessin posé par-dessus, et le texte continue de vivre en dessous, sélectionnable et copiable. Déposez ici un document que vous croyez caviardé — VellumPDF vous montre ce qui se lit encore dessous. Rien n’est envoyé nulle part, et c’est précisément ce qui vous permet d’essayer avec un vrai document plutôt qu’avec un exemple.',
    sections: [
      {
        heading: 'Pourquoi ce geste échoue presque toujours',
        body: 'Un PDF n’est pas une image : c’est une liste d’instructions de dessin, où le texte garde ses caractères et ses coordonnées. Un rectangle ajouté par-dessus est une instruction de plus, exécutée après les autres. À l’écran, il masque ; dans le fichier, il n’efface rien. Un copier-coller, une extraction de texte ou une simple recherche retrouvent le mot recouvert en une seconde. C’est ainsi que des noms de patients, des salaires et des adresses ressortent de rapports publiés officiellement caviardés.',
      },
      {
        heading: 'Cinq gestes courants, essayés le 24 septembre 2026',
        body: 'Nous avons noirci un faux numéro AVS dans une attestation fictive de cinq façons, puis cherché s’il se lisait encore. Surligneur noir de Word, puis export en PDF : le numéro reste copiable. Rectangle noir dessiné dans Word : même résultat. Rectangle rempli de noir dans Aperçu : le numéro reste copiable, même si Aperçu prévient que le contenu dessous n’est pas supprimé. Rectangle de commentaire à fond noir dans Acrobat, version gratuite : le numéro reste copiable, sans avertissement. Seul l’outil « Caviarder » d’Aperçu a supprimé le texte. Quatre gestes sur cinq échouent, et le surligneur de Word, le plus répandu, ne prévient de rien.',
      },
      {
        heading: 'Ce qui retire vraiment un texte',
        body: 'Il faut supprimer la couche de texte, pas la recouvrir. Le caviardage de VellumPDF rend en image chaque page qui porte une zone, y peint les zones choisies, puis remplace la page par cette image : le texte visé n’existe plus dans le fichier produit, parce que la page caviardée n’a plus de texte du tout. La contrepartie est assumée et doit être connue : une page caviardée n’est plus sélectionnable ni cherchable ; les autres pages restent intactes, ou deviennent elles aussi des images si l’on préfère la solution la plus sûre. C’est le prix d’un masquage réel.',
      },
      {
        heading: 'Ce que cette page peut voir, et ce qu’elle ne voit pas',
        body: 'L’analyse relève les rectangles sombres dessinés dans la page et les annotations carrées, puis vérifie sur le rendu que la zone est bien opaque avant d’annoncer quoi que ce soit : un bandeau de titre foncé portant du texte clair n’est pas une cachette, et il n’est pas compté comme telle. Si votre document est un scan sans couche de texte, il n’y a rien à extraire et la page vous le dira plutôt que de vous rassurer à tort. Les quarante premières pages sont examinées.',
      },
    ],
    questions: [
      {
        heading: 'Mon fichier est-il envoyé quelque part ?',
        body: 'Non. L’analyse est calculée par votre navigateur, sur votre appareil, comme le reste des outils de VellumPDF. Vous pouvez couper votre connexion avant de déposer le document : la démonstration fonctionne quand même, et c’est la vérification la plus simple de cette promesse.',
      },
      {
        heading: 'Du texte apparaît. Que faire du document ?',
        body: 'Ne le rediffusez pas, et ne travaillez pas depuis la version au rectangle : reprenez le document d’origine et passez-le par l’outil de caviardage, qui supprime réellement le texte. Si le document a déjà circulé, considérez l’information comme lue : un fichier partagé ne se rattrape pas.',
      },
      {
        heading: 'Rien n’a été trouvé : c’est bon signe ?',
        body: 'Deux cas différents se cachent derrière ce résultat, et la page les distingue. Soit le masquage a été fait correctement et aucun texte ne subsiste sous les zones. Soit le document ne contient pas de texte du tout — un scan non reconnu, par exemple —, auquel cas l’analyse n’a rien à lire et ne prouve rien.',
      },
    ],
  },
  de: {
    eyebrow: 'Vorführung, an Ihrem Dokument',
    title: 'Das schwarze Rechteck verbirgt nichts.',
    intro:
      'Ein schwarzes Rechteck über einem Namen, einer Note oder einem Betrag entfernt den Text nicht aus der Datei: Das Rechteck ist eine Zeichnung darüber, und der Text lebt darunter weiter, markierbar und kopierbar. Legen Sie hier ein Dokument ab, das Sie für geschwärzt halten — VellumPDF zeigt Ihnen, was darunter noch zu lesen ist. Nichts wird irgendwohin gesendet, und genau das erlaubt Ihnen, es mit einem echten Dokument zu versuchen statt mit einem Beispiel.',
    sections: [
      {
        heading: 'Warum dieser Handgriff fast immer misslingt',
        body: 'Ein PDF ist kein Bild, sondern eine Liste von Zeichenanweisungen, in der Text seine Zeichen und Koordinaten behält. Ein darübergelegtes Rechteck ist eine weitere Anweisung, die nach den anderen ausgeführt wird. Auf dem Bildschirm verdeckt sie; in der Datei löscht sie nichts. Kopieren und Einfügen, eine Textextraktion oder eine einfache Suche holen das verdeckte Wort in einer Sekunde zurück. So tauchen Patientennamen, Löhne und Adressen aus Berichten wieder auf, die offiziell als geschwärzt gelten.',
      },
      {
        heading: 'Fünf gängige Handgriffe, getestet am 24. September 2026',
        body: 'Wir haben in einer erfundenen Bescheinigung eine falsche AHV-Nummer auf fünf Arten geschwärzt und dann geprüft, ob sie noch lesbar ist. Schwarzer Textmarker in Word, danach Export als PDF: Die Nummer lässt sich weiterhin kopieren. Schwarzes Rechteck in Word gezeichnet: dasselbe Ergebnis. Schwarz gefülltes Rechteck in Vorschau (Preview) auf dem Mac: Die Nummer lässt sich weiterhin kopieren, auch wenn Vorschau warnt, dass der Inhalt darunter nicht gelöscht wird. Kommentar-Rechteck mit schwarzer Füllung in der kostenlosen Version von Acrobat: Die Nummer lässt sich weiterhin kopieren, ohne Warnung. Nur das Werkzeug «Schwärzen» von Vorschau hat den Text entfernt. Vier von fünf Handgriffen scheitern, und der Textmarker in Word, der verbreitetste, warnt vor gar nichts.',
      },
      {
        heading: 'Was Text wirklich entfernt',
        body: 'Die Textebene muss verschwinden, nicht zugedeckt werden. Das Schwärzen von VellumPDF rendert jede Seite mit einer Zone als Bild, malt die gewählten Zonen darauf und ersetzt die Seite durch dieses Bild: Der betroffene Text existiert in der erzeugten Datei nicht mehr, weil die geschwärzte Seite überhaupt keinen Text mehr hat. Der Preis dafür ist bewusst gewählt und sollte bekannt sein: Eine geschwärzte Seite ist weder markierbar noch durchsuchbar; die übrigen Seiten bleiben unverändert oder werden, wer die sicherste Lösung vorzieht, ebenfalls zu Bildern. Das ist die Gegenleistung für eine echte Schwärzung.',
      },
      {
        heading: 'Was diese Seite sieht — und was nicht',
        body: 'Die Analyse erfasst dunkle Rechtecke im Seiteninhalt sowie quadratische Anmerkungen und prüft anschliessend am gerenderten Bild, ob die Zone wirklich undurchsichtig ist, bevor sie irgendetwas meldet: Ein dunkles Titelband mit heller Schrift ist kein Versteck und wird auch nicht als solches gezählt. Ist Ihr Dokument ein Scan ohne Textebene, gibt es nichts zu extrahieren, und die Seite sagt es Ihnen, statt Sie fälschlich zu beruhigen. Geprüft werden die ersten vierzig Seiten.',
      },
    ],
    questions: [
      {
        heading: 'Wird meine Datei irgendwohin gesendet?',
        body: 'Nein. Die Analyse rechnet Ihr Browser auf Ihrem Gerät, wie alle übrigen Werkzeuge von VellumPDF. Sie können die Internetverbindung trennen, bevor Sie das Dokument ablegen: Die Vorführung läuft trotzdem — die einfachste Prüfung dieses Versprechens.',
      },
      {
        heading: 'Es erscheint Text. Was tue ich mit dem Dokument?',
        body: 'Geben Sie es nicht weiter und arbeiten Sie nicht mit der Fassung mit dem Rechteck: Nehmen Sie das Originaldokument und führen Sie es durch das Werkzeug zum Schwärzen, das den Text tatsächlich entfernt. Ist das Dokument bereits verschickt worden, gilt die Information als gelesen — eine geteilte Datei holt man nicht zurück.',
      },
      {
        heading: 'Nichts gefunden: ein gutes Zeichen?',
        body: 'Hinter diesem Ergebnis stehen zwei verschiedene Fälle, und die Seite unterscheidet sie. Entweder wurde sauber geschwärzt und unter den Zonen bleibt kein Text. Oder das Dokument enthält überhaupt keinen Text — etwa ein nicht erkannter Scan —, dann hat die Analyse nichts zu lesen und beweist nichts.',
      },
    ],
  },
  it: {
    eyebrow: 'Dimostrazione, sul Suo documento',
    title: 'Il rettangolo nero non nasconde nulla.',
    intro:
      'Mettere un rettangolo nero su un nome, un voto o un importo non toglie il testo dal file: il rettangolo è un disegno posato sopra, e il testo continua a vivere sotto, selezionabile e copiabile. Depositi qui un documento che crede oscurato — VellumPDF Le mostra ciò che vi si legge ancora sotto. Nulla viene inviato da nessuna parte, ed è proprio questo che Le permette di provare con un documento vero anziché con un esempio.',
    sections: [
      {
        heading: 'Perché questo gesto fallisce quasi sempre',
        body: 'Un PDF non è un’immagine: è un elenco di istruzioni di disegno in cui il testo conserva i suoi caratteri e le sue coordinate. Un rettangolo aggiunto sopra è un’istruzione in più, eseguita dopo le altre. Sullo schermo copre; nel file non cancella nulla. Un copia e incolla, un’estrazione di testo o una semplice ricerca ritrovano la parola coperta in un secondo. È così che nomi di pazienti, salari e indirizzi riemergono da rapporti pubblicati come oscurati.',
      },
      {
        heading: 'Cinque gesti comuni, provati il 24 settembre 2026',
        body: 'Abbiamo annerito un falso numero AVS in un’attestazione fittizia in cinque modi, poi abbiamo verificato se si leggeva ancora. Evidenziatore nero di Word, poi esportazione in PDF: il numero resta copiabile. Rettangolo nero disegnato in Word: stesso risultato. Rettangolo riempito di nero in Anteprima (Preview) su Mac: il numero resta copiabile, anche se Anteprima avverte che il contenuto sottostante non viene eliminato. Rettangolo di commento con riempimento nero nella versione gratuita di Acrobat: il numero resta copiabile, senza avviso. Solo lo strumento di oscuramento di Anteprima, nel menu Strumenti, ha eliminato il testo. Quattro gesti su cinque falliscono, e l’evidenziatore di Word, il più diffuso, non avverte di nulla.',
      },
      {
        heading: 'Che cosa toglie davvero un testo',
        body: 'Occorre eliminare lo strato di testo, non coprirlo. L’oscuramento di VellumPDF trasforma in immagine ogni pagina che contiene una zona, vi dipinge sopra le zone scelte e sostituisce la pagina con quell’immagine: il testo interessato non esiste più nel file prodotto, perché la pagina oscurata non ha più testo affatto. Il prezzo è assunto e va conosciuto: una pagina oscurata non è più selezionabile né ricercabile; le altre pagine restano intatte, oppure diventano anch’esse immagini per chi preferisce la soluzione più sicura. È il costo di un mascheramento reale.',
      },
      {
        heading: 'Che cosa vede questa pagina, e che cosa non vede',
        body: 'L’analisi rileva i rettangoli scuri disegnati nella pagina e le annotazioni quadrate, poi verifica sull’immagine renderizzata che la zona sia davvero opaca prima di annunciare alcunché: una fascia di titolo scura con testo chiaro non è un nascondiglio e non viene contata come tale. Se il Suo documento è una scansione senza strato di testo non c’è nulla da estrarre, e la pagina glielo dirà invece di rassicurarla a torto. Vengono esaminate le prime quaranta pagine.',
      },
    ],
    questions: [
      {
        heading: 'Il mio file viene inviato da qualche parte?',
        body: 'No. L’analisi è calcolata dal Suo browser, sul Suo dispositivo, come il resto degli strumenti di VellumPDF. Può interrompere la connessione prima di depositare il documento: la dimostrazione funziona lo stesso, ed è la verifica più semplice di questa promessa.',
      },
      {
        heading: 'Compare del testo. Che cosa faccio del documento?',
        body: 'Non lo ridiffonda e non lavori sulla versione con il rettangolo: riprenda il documento originale e lo passi nello strumento di oscuramento, che elimina davvero il testo. Se il documento è già circolato, consideri l’informazione come letta: un file condiviso non si recupera.',
      },
      {
        heading: 'Non è stato trovato nulla: è un buon segno?',
        body: 'Dietro questo risultato si nascondono due casi diversi, e la pagina li distingue. O il mascheramento è stato fatto correttamente e sotto le zone non resta testo. Oppure il documento non contiene testo del tutto — una scansione non riconosciuta, per esempio — e allora l’analisi non ha nulla da leggere e non prova niente.',
      },
    ],
  },
  en: {
    eyebrow: 'A demonstration, on your own document',
    title: 'The black box hides nothing.',
    intro:
      'Drawing a black box over a name, a grade or an amount does not remove the text from the file: the box is a drawing placed on top, and the text goes on living underneath, selectable and copyable. Drop a document you believe is redacted — VellumPDF shows you what can still be read under it. Nothing is sent anywhere, which is exactly what lets you try it with a real document rather than a sample.',
    sections: [
      {
        heading: 'Why this gesture almost always fails',
        body: 'A PDF is not an image: it is a list of drawing instructions in which text keeps its characters and its coordinates. A box added on top is one more instruction, executed after the others. On screen it covers; in the file it erases nothing. A copy and paste, a text extraction or a plain search brings the covered word back in a second. That is how patient names, salaries and addresses resurface from reports published as redacted.',
      },
      {
        heading: 'Five common gestures, tested on 24 September 2026',
        body: 'We blacked out a fake Swiss social security (AVS) number in a made-up certificate in five ways, then checked whether it could still be read. Black highlighter in Word, then export to PDF: the number can still be copied. Black rectangle drawn in Word: same result. Rectangle filled with black in Preview on a Mac: the number can still be copied, even though Preview warns that the content underneath is not removed. Comment rectangle with a black fill in the free version of Acrobat: the number can still be copied, with no warning. Only Preview’s Redact tool removed the text. Four gestures out of five fail, and Word’s highlighter, the most common of them, warns about nothing.',
      },
      {
        heading: 'What actually removes text',
        body: 'The text layer has to go, not be covered. VellumPDF’s redaction renders every page that carries an area as an image, paints the chosen areas onto it, then replaces the page with that image: the targeted text no longer exists in the file produced, because the redacted page has no text left at all. The trade-off is deliberate and worth knowing: a redacted page is neither selectable nor searchable; the other pages stay intact, or become images too for those who prefer the safest option. That is the price of a real blackout.',
      },
      {
        heading: 'What this page can see, and what it cannot',
        body: 'The analysis picks up dark rectangles drawn in the page and square annotations, then checks on the rendered image that the area really is opaque before announcing anything: a dark title band carrying light text is not a hiding place, and it is not counted as one. If your document is a scan with no text layer there is nothing to extract, and the page says so rather than reassuring you wrongly. The first forty pages are examined.',
      },
    ],
    questions: [
      {
        heading: 'Is my file sent anywhere?',
        body: 'No. The analysis is computed by your browser, on your device, like every other VellumPDF tool. You can cut your internet connection before dropping the document: the demonstration still works, and that is the simplest way to check the promise.',
      },
      {
        heading: 'Text appears. What do I do with the document?',
        body: 'Do not pass it on, and do not work from the version with the box: go back to the original document and run it through the redaction tool, which genuinely removes the text. If the document has already circulated, treat the information as read — a shared file cannot be recalled.',
      },
      {
        heading: 'Nothing was found: is that good news?',
        body: 'Two different cases hide behind that result, and the page tells them apart. Either the masking was done properly and no text remains under the areas. Or the document holds no text at all — an unrecognised scan, for instance — in which case the analysis has nothing to read and proves nothing.',
      },
    ],
  },
  es: {
    eyebrow: 'Demostración, en su propio documento',
    title: 'El rectángulo negro no oculta nada.',
    intro:
      'Poner un rectángulo negro sobre un nombre, una nota o un importe no elimina el texto del archivo: el rectángulo es un dibujo colocado encima, y el texto sigue existiendo debajo, seleccionable y copiable. Suelte aquí un documento que crea censurado — VellumPDF le muestra lo que todavía se puede leer debajo. Nada se envía a ningún sitio, y es precisamente eso lo que le permite probarlo con un documento real en lugar de con un ejemplo.',
    sections: [
      {
        heading: 'Por qué este gesto casi siempre falla',
        body: 'Un PDF no es una imagen: es una lista de instrucciones de dibujo, en la que el texto conserva sus caracteres y sus coordenadas. Un rectángulo añadido encima es una instrucción más, ejecutada después de las demás. En la pantalla, oculta; en el archivo, no borra nada. Un copiar y pegar, una extracción de texto o una simple búsqueda recuperan la palabra tapada en un segundo. Así es como nombres de pacientes, salarios y direcciones reaparecen en informes publicados oficialmente como censurados.',
      },
      {
        heading: 'Cinco gestos habituales, probados el 24 de septiembre de 2026',
        body: 'Ennegrecimos un falso número AVS (seguro social suizo) en un certificado ficticio de cinco maneras distintas, y luego comprobamos si todavía se podía leer. Resaltador negro de Word, seguido de exportación a PDF: el número se puede seguir copiando. Rectángulo negro dibujado en Word: mismo resultado. Rectángulo relleno de negro en Vista Previa, en Mac: el número se puede seguir copiando, aunque Vista Previa advierte de que el contenido debajo no se elimina. Rectángulo de comentario con relleno negro en la versión gratuita de Acrobat: el número se puede seguir copiando, sin ningún aviso. Solo la herramienta de censura de Vista Previa, en el menú Herramientas, eliminó el texto. Cuatro gestos de cinco fallan, y el resaltador de Word, el más extendido, no avisa de nada.',
      },
      {
        heading: 'Qué elimina realmente un texto',
        body: 'Hay que suprimir la capa de texto, no taparla. La censura de VellumPDF convierte en imagen cada página que contiene una zona, pinta encima las zonas elegidas y luego sustituye la página por esa imagen: el texto afectado ya no existe en el archivo generado, porque la página censurada ya no tiene texto en absoluto. La contrapartida es asumida y conviene conocerla: una página censurada deja de ser seleccionable y de poder buscarse; las demás páginas quedan intactas, o se convierten también en imágenes para quien prefiere la opción más segura. Es el precio de un ocultamiento real.',
      },
      {
        heading: 'Qué puede ver esta página, y qué no puede ver',
        body: 'El análisis detecta los rectángulos oscuros dibujados en la página y las anotaciones cuadradas, y luego comprueba en la imagen renderizada que la zona es realmente opaca antes de anunciar nada: una franja de título oscura con texto claro no es un escondite y no se cuenta como tal. Si su documento es un escaneo sin capa de texto, no hay nada que extraer, y la página se lo dirá en lugar de tranquilizarle erróneamente. Se examinan las primeras cuarenta páginas.',
      },
    ],
    questions: [
      {
        heading: '¿Se envía mi archivo a algún sitio?',
        body: 'No. El análisis lo calcula su navegador, en su dispositivo, como el resto de las herramientas de VellumPDF. Puede cortar su conexión a internet antes de soltar el documento: la demostración funciona igual, y esa es la comprobación más sencilla de esta promesa.',
      },
      {
        heading: 'Aparece texto. ¿Qué hago con el documento?',
        body: 'No lo vuelva a difundir, y no trabaje a partir de la versión con el rectángulo: recupere el documento original y páselo por la herramienta de censura, que elimina realmente el texto. Si el documento ya ha circulado, considere la información como leída: un archivo compartido no se puede recuperar.',
      },
      {
        heading: 'No se ha encontrado nada: ¿es buena señal?',
        body: 'Detrás de este resultado se esconden dos casos distintos, y la página los diferencia. O bien la censura se hizo correctamente y no queda texto bajo las zonas. O bien el documento no contiene texto en absoluto — un escaneo no reconocido, por ejemplo —, en cuyo caso el análisis no tiene nada que leer y no demuestra nada.',
      },
    ],
  },
  pt: {
    eyebrow: 'Demonstração, no seu próprio documento',
    title: 'O retângulo preto não esconde nada.',
    intro:
      'Colocar um retângulo preto sobre um nome, uma nota ou um valor não remove o texto do arquivo: o retângulo é um desenho colocado por cima, e o texto continua existindo embaixo, selecionável e copiável. Solte aqui um documento que você acredita estar ocultado — o VellumPDF mostra o que ainda se pode ler embaixo. Nada é enviado a lugar nenhum, e é exatamente isso que permite testar com um documento real em vez de um exemplo.',
    sections: [
      {
        heading: 'Por que este gesto quase sempre falha',
        body: 'Um PDF não é uma imagem: é uma lista de instruções de desenho, em que o texto mantém os seus caracteres e as suas coordenadas. Um retângulo adicionado por cima é mais uma instrução, executada depois das outras. Na tela, ele esconde; no arquivo, não apaga nada. Um copiar e colar, uma extração de texto ou uma simples pesquisa recuperam a palavra coberta em um segundo. É assim que nomes de pacientes, salários e endereços reaparecem em relatórios publicados oficialmente como ocultados.',
      },
      {
        heading: 'Cinco gestos comuns, testados em 24 de setembro de 2026',
        body: 'Escurecemos um número AVS falso (previdência social suíça) em uma declaração fictícia de cinco maneiras diferentes e depois verificamos se ainda era possível lê-lo. Marca-texto preto do Word, seguido de exportação para PDF: o número continua copiável. Retângulo preto desenhado no Word: mesmo resultado. Retângulo preenchido de preto no Pré-Visualização, no Mac: o número continua copiável, embora o Pré-Visualização avise que o conteúdo embaixo não é removido. Retângulo de comentário com preenchimento preto na versão gratuita do Acrobat: o número continua copiável, sem nenhum aviso. Somente a ferramenta de ocultação do Pré-Visualização, no menu Ferramentas, removeu o texto. Quatro gestos em cinco falham, e o marca-texto do Word, o mais difundido, não avisa de nada.',
      },
      {
        heading: 'O que remove de verdade um texto',
        body: 'É preciso suprimir a camada de texto, não cobri-la. A ocultação do VellumPDF converte em imagem cada página que contém uma área, pinta por cima as áreas escolhidas e depois substitui a página por essa imagem: o texto visado não existe mais no arquivo gerado, porque a página ocultada não tem mais texto nenhum. A contrapartida é assumida e convém conhecê-la: uma página ocultada deixa de ser selecionável e pesquisável; as outras páginas ficam intactas, ou viram imagens também para quem prefere a opção mais segura. É o preço de uma ocultação real.',
      },
      {
        heading: 'O que esta página consegue ver, e o que não consegue',
        body: 'A análise detecta os retângulos escuros desenhados na página e as anotações quadradas, depois verifica na imagem renderizada que a área é realmente opaca antes de anunciar qualquer coisa: uma faixa de título escura com texto claro não é um esconderijo e não é contada como tal. Se o seu documento é uma digitalização sem camada de texto, não há nada a extrair, e a página vai dizer isso em vez de tranquilizá-lo por engano. As primeiras quarenta páginas são examinadas.',
      },
    ],
    questions: [
      {
        heading: 'O meu arquivo é enviado para algum lugar?',
        body: 'Não. A análise é calculada pelo seu navegador, no seu dispositivo, como as demais ferramentas do VellumPDF. Você pode cortar a conexão com a internet antes de soltar o documento: a demonstração funciona do mesmo jeito, e essa é a verificação mais simples desta promessa.',
      },
      {
        heading: 'Aparece texto. O que faço com o documento?',
        body: 'Não o divulgue de novo e não trabalhe a partir da versão com o retângulo: recupere o documento original e passe-o pela ferramenta de ocultação, que remove de verdade o texto. Se o documento já circulou, considere a informação como lida: um arquivo compartilhado não se recupera.',
      },
      {
        heading: 'Nada foi encontrado: é um bom sinal?',
        body: 'Por trás deste resultado há dois casos diferentes, e a página os distingue. Ou a ocultação foi feita corretamente e não resta texto sob as áreas. Ou o documento não contém texto nenhum — uma digitalização não reconhecida, por exemplo —, e nesse caso a análise não tem nada para ler e não prova nada.',
      },
    ],
  },
  hi: {
    eyebrow: 'डेमो, आपके अपने दस्तावेज़ पर',
    title: 'काला आयत कुछ भी नहीं छिपाता।',
    intro:
      'किसी नाम, नोट या राशि पर काला आयत रख देने से टेक्स्ट फ़ाइल से नहीं हटता: आयत ऊपर से रखा गया एक चित्र है, और टेक्स्ट उसके नीचे ज़िंदा रहता है, चुनने और कॉपी करने योग्य। यहाँ वह दस्तावेज़ छोड़ें जिसे आप रिडैक्ट किया हुआ मानते हैं — VellumPDF दिखाता है कि उसके नीचे अब भी क्या पढ़ा जा सकता है। कुछ भी कहीं नहीं भेजा जाता, और यही वजह है कि आप किसी उदाहरण की जगह असली दस्तावेज़ से आज़मा सकते हैं।',
    sections: [
      {
        heading: 'यह तरीका लगभग हमेशा क्यों विफल होता है',
        body: 'PDF कोई इमेज नहीं है: यह चित्र बनाने के निर्देशों की सूची है, जिसमें टेक्स्ट अपने अक्षर और निर्देशांक रखता है। ऊपर से जोड़ा गया आयत एक और निर्देश है, जो बाकी निर्देशों के बाद चलाया जाता है। स्क्रीन पर वह ढकता है; फ़ाइल में वह कुछ नहीं मिटाता। कॉपी-पेस्ट, टेक्स्ट निकालना या एक सादी खोज ढके हुए शब्द को एक सेकंड में खोज लेती है। इसी तरह मरीज़ों के नाम, वेतन और पते आधिकारिक रूप से रिडैक्ट कहकर प्रकाशित रिपोर्टों से बाहर निकल आते हैं।',
      },
      {
        heading: 'पाँच आम तरीके, 24 सितंबर 2026 को आज़माए गए',
        body: 'हमने एक काल्पनिक प्रमाण पत्र में एक नकली AVS नंबर को पाँच तरीकों से काला किया, फिर देखा कि वह अब भी पढ़ा जा सकता है या नहीं। Word का काला हाइलाइटर, फिर PDF में एक्सपोर्ट: नंबर कॉपी हो जाता है। Word में बनाया गया काला आयत: वही नतीजा। Preview में काले से भरा आयत: नंबर कॉपी हो जाता है, भले ही Preview चेताता है कि नीचे की सामग्री हटाई नहीं गई है। Acrobat के मुफ़्त संस्करण में काली पृष्ठभूमि वाला टिप्पणी-आयत: नंबर कॉपी हो जाता है, बिना किसी चेतावनी के। सिर्फ़ Preview के “रिडैक्ट” टूल ने टेक्स्ट हटाया। पाँच में से चार तरीके विफल होते हैं, और Word का हाइलाइटर, जो सबसे ज़्यादा फैला है, कोई चेतावनी नहीं देता।',
      },
      {
        heading: 'जो सचमुच टेक्स्ट हटाता है',
        body: 'टेक्स्ट की परत को हटाना होता है, उसे ढकना नहीं। VellumPDF का रिडैक्शन हर उस पृष्ठ को इमेज में बदल देता है जिसमें कोई हिस्सा है, उसमें चुने हुए हिस्से रंग देता है, फिर पृष्ठ की जगह वह इमेज रख देता है: निशाना बना टेक्स्ट बनने वाली फ़ाइल में रहता ही नहीं, क्योंकि रिडैक्ट किए गए पृष्ठ में अब कोई टेक्स्ट है ही नहीं। इसकी कीमत स्वीकार की गई है और जाननी चाहिए: रिडैक्ट किया गया पृष्ठ अब चुना या खोजा नहीं जा सकता; बाकी पृष्ठ सही-सलामत रहते हैं, या अगर सबसे सुरक्षित हल पसंद हो तो वे भी इमेज बन जाते हैं। असली छिपाव की यही कीमत है।',
      },
      {
        heading: 'यह पृष्ठ क्या देख सकता है, और क्या नहीं',
        body: 'विश्लेषण पृष्ठ में खींचे गए गहरे आयतों और वर्गाकार एनोटेशन को पकड़ता है, फिर कुछ भी बताने से पहले रेंडर पर जाँचता है कि वह हिस्सा सचमुच अपारदर्शी है: हल्के टेक्स्ट वाली गहरी शीर्षक-पट्टी कोई छिपने की जगह नहीं है, और उसे वैसा गिना भी नहीं जाता। अगर आपका दस्तावेज़ बिना टेक्स्ट परत वाला स्कैन है, तो निकालने को कुछ नहीं है और पृष्ठ आपको झूठी तसल्ली देने के बजाय यही बता देगा। पहले चालीस पृष्ठ जाँचे जाते हैं।',
      },
    ],
    questions: [
      {
        heading: 'क्या मेरी फ़ाइल कहीं भेजी जाती है?',
        body: 'नहीं। विश्लेषण आपके ब्राउज़र में, आपके डिवाइस पर होता है, VellumPDF के बाकी टूल की तरह। आप दस्तावेज़ डालने से पहले अपना कनेक्शन बंद कर सकते हैं: डेमो फिर भी चलता है, और इस वादे की यही सबसे आसान जाँच है।',
      },
      {
        heading: 'टेक्स्ट दिख रहा है। दस्तावेज़ का क्या करें?',
        body: 'उसे दोबारा न बाँटें, और आयत वाले संस्करण से काम न करें: मूल दस्तावेज़ लें और उसे रिडैक्शन टूल से गुज़ारें, जो टेक्स्ट सचमुच हटाता है। अगर दस्तावेज़ पहले ही बँट चुका है, तो जानकारी को पढ़ी जा चुकी मानें: साझा की गई फ़ाइल वापस नहीं बुलाई जा सकती।',
      },
      {
        heading: 'कुछ नहीं मिला: क्या यह अच्छा संकेत है?',
        body: 'इस नतीजे के पीछे दो अलग मामले छिपे हैं, और पृष्ठ उनमें फ़र्क करता है। या तो छिपाव सही ढंग से हुआ है और हिस्सों के नीचे कोई टेक्स्ट नहीं बचा। या दस्तावेज़ में कोई टेक्स्ट है ही नहीं — जैसे बिना पहचाना हुआ स्कैन —, तब विश्लेषण के पास पढ़ने को कुछ नहीं है और वह कुछ साबित नहीं करता।',
      },
    ],
  },
  ar: {
    eyebrow: 'عرض توضيحي، على مستندك',
    title: 'المستطيل الأسود لا يخفي شيئًا.',
    intro:
      'وضع مستطيل أسود فوق اسم أو ملاحظة أو مبلغ لا يزيل النص من الملف: فالمستطيل رسم موضوع فوقه، ويظل النص حيًّا تحته، قابلًا للتحديد والنسخ. أفلت هنا مستندًا تظن أنه مسوَّد — وسيُريك VellumPDF ما ما يزال يُقرأ تحته. ولا يُرسل شيء إلى أي مكان، وهذا بالضبط ما يتيح لك التجربة بمستند حقيقي بدل مثال.',
    sections: [
      {
        heading: 'لماذا يفشل هذا الإجراء دائمًا تقريبًا',
        body: 'ملف PDF ليس صورة: إنه قائمة تعليمات رسم، يحتفظ فيها النص بأحرفه وإحداثياته. والمستطيل المضاف فوقه تعليمة إضافية، تُنفَّذ بعد غيرها. وعلى الشاشة يُخفي؛ أما في الملف فلا يمحو شيئًا. فالنسخ واللصق أو استخراج النص أو بحث بسيط تعيد العثور على الكلمة المغطاة في ثانية. وهكذا تظهر أسماء مرضى ورواتب وعناوين من تقارير نُشرت رسميًا على أنها مسوَّدة.',
      },
      {
        heading: 'خمس عمليات شائعة، جُرّبت في 24 سبتمبر 2026',
        body: 'سوّدنا رقم AVS وهميًا في شهادة وهمية بخمس طرق، ثم بحثنا هل ما زال مقروءًا. قلم التظليل الأسود في Word ثم التصدير إلى PDF: يبقى الرقم قابلًا للنسخ. مستطيل أسود مرسوم في Word: النتيجة نفسها. مستطيل مملوء بالأسود في Preview: يبقى الرقم قابلًا للنسخ، وإن كان Preview ينبّه إلى أن المحتوى تحته لم يُحذف. مستطيل تعليق بخلفية سوداء في Acrobat، النسخة المجانية: يبقى الرقم قابلًا للنسخ، دون أي تنبيه. وحدها أداة «Redact» في Preview حذفت النص. أربع عمليات من خمس تفشل، وقلم التظليل في Word، الأكثر انتشارًا، لا ينبّه إلى شيء.',
      },
      {
        heading: 'ما يزيل نصًا فعلًا',
        body: 'يجب حذف طبقة النص، لا تغطيتها. ويحوّل تسويد VellumPDF كل صفحة تحمل منطقة إلى صورة، ويرسم عليها المناطق المختارة، ثم يستبدل الصفحة بهذه الصورة: فلا يعود النص المستهدف موجودًا في الملف الناتج، لأن الصفحة المسوَّدة لم يعد فيها أي نص. والمقابل معلن ويجب معرفته: فالصفحة المسوَّدة لم تعد قابلة للتحديد ولا للبحث؛ وتبقى الصفحات الأخرى كما هي، أو تصبح هي أيضًا صورًا إذا فضّلت الحل الأكثر أمانًا. وهذا ثمن إخفاء حقيقي.',
      },
      {
        heading: 'ما تراه هذه الصفحة، وما لا تراه',
        body: 'يرصد التحليل المستطيلات الداكنة المرسومة في الصفحة والتعليقات المربعة، ثم يتحقق على العرض من أن المنطقة معتمة فعلًا قبل أن يعلن أي شيء: فشريط عنوان داكن يحمل نصًا فاتحًا ليس مخبأً، ولا يُحتسب كذلك. وإذا كان مستندك مسحًا ضوئيًا بلا طبقة نص، فلا شيء يُستخرج، وستقول لك الصفحة ذلك بدل أن تطمئنك خطأً. وتُفحص الصفحات الأربعون الأولى.',
      },
    ],
    questions: [
      {
        heading: 'هل يُرسل ملفي إلى مكان ما؟',
        body: 'لا. يُحسب التحليل بواسطة متصفحك، على جهازك، مثل بقية أدوات VellumPDF. ويمكنك قطع اتصالك قبل إفلات المستند: يعمل العرض مع ذلك، وهذا أبسط تحقق من هذا الوعد.',
      },
      {
        heading: 'ظهر نص. ماذا أفعل بالمستند؟',
        body: 'لا تعد نشره، ولا تعمل انطلاقًا من النسخة ذات المستطيل: خذ المستند الأصلي ومرّره على أداة التسويد، التي تحذف النص فعلًا. وإذا كان المستند قد تداول بالفعل، فاعتبر المعلومة قد قُرئت: فلا يمكن استدراك ملف تمت مشاركته.',
      },
      {
        heading: 'لم يُعثر على شيء: هل هذه علامة جيدة؟',
        body: 'تختبئ حالتان مختلفتان وراء هذه النتيجة، وتميّز الصفحة بينهما. فإما أن الإخفاء تم بشكل صحيح ولا يبقى أي نص تحت المناطق. وإما أن المستند لا يحتوي على نص أصلًا — مسح ضوئي غير متعرَّف عليه مثلًا —، وفي هذه الحالة لا يجد التحليل ما يقرؤه ولا يثبت شيئًا.',
      },
    ],
  },
  th: {
    eyebrow: 'การสาธิตกับเอกสารของคุณเอง',
    title: 'สี่เหลี่ยมสีดำไม่ได้ซ่อนอะไรเลย',
    intro:
      'การวางสี่เหลี่ยมสีดำทับชื่อ เกรด หรือจำนวนเงิน ไม่ได้ลบข้อความออกจากไฟล์ สี่เหลี่ยมเป็นภาพวาดที่วางทับอยู่ด้านบน ส่วนข้อความยังอยู่ข้างใต้ เลือกและคัดลอกได้ วางเอกสารที่คุณคิดว่าปกปิดข้อมูลแล้วไว้ที่นี่ VellumPDF จะแสดงสิ่งที่ยังอ่านได้ข้างใต้ ไม่มีสิ่งใดถูกส่งไปที่ไหน และนี่คือเหตุผลที่คุณลองกับเอกสารจริงได้ แทนที่จะลองกับตัวอย่าง',
    sections: [
      {
        heading: 'ทำไมวิธีนี้เกือบทุกครั้งจึงล้มเหลว',
        body: 'PDF ไม่ใช่รูปภาพ แต่เป็นรายการคำสั่งวาด ซึ่งข้อความยังคงอักขระและพิกัดของตนไว้ สี่เหลี่ยมที่เพิ่มทับเป็นอีกหนึ่งคำสั่งที่ทำงานหลังคำสั่งอื่น บนหน้าจอ มันซ่อนข้อความ แต่ในไฟล์ มันไม่ได้ลบสิ่งใด การคัดลอกแล้ววาง การดึงข้อความ หรือการค้นหาธรรมดา ก็พบคำที่ถูกปิดทับได้ในพริบตา นี่คือเหตุผลที่ชื่อผู้ป่วย เงินเดือน และที่อยู่โผล่ออกมาจากรายงานที่เผยแพร่อย่างเป็นทางการโดยอ้างว่าปกปิดข้อมูลแล้ว',
      },
      {
        heading: 'ห้าวิธีที่ใช้กันทั่วไป ทดลองเมื่อวันที่ 24 กันยายน 2026',
        body: 'เราระบายดำเลข AVS ปลอมในใบรับรองสมมติด้วยห้าวิธี แล้วค้นหาว่ายังอ่านได้หรือไม่ ไฮไลต์สีดำของ Word แล้วส่งออกเป็น PDF เลขยังคัดลอกได้ สี่เหลี่ยมสีดำที่วาดใน Word ผลเหมือนกัน สี่เหลี่ยมที่เติมสีดำใน Preview เลขยังคัดลอกได้ แม้ Preview จะเตือนว่าเนื้อหาข้างใต้ไม่ได้ถูกลบ สี่เหลี่ยมความคิดเห็นพื้นดำใน Acrobat เวอร์ชันฟรี เลขยังคัดลอกได้ โดยไม่มีคำเตือน มีเพียงเครื่องมือ “ปกปิดข้อมูล” ของ Preview ที่ลบข้อความได้ ห้าวิธีล้มเหลวสี่วิธี และไฮไลต์ของ Word ซึ่งแพร่หลายที่สุดไม่เตือนอะไรเลย',
      },
      {
        heading: 'สิ่งที่ลบข้อความได้จริง',
        body: 'ต้องลบชั้นข้อความ ไม่ใช่ปิดทับ การปกปิดข้อมูลของ VellumPDF เรนเดอร์แต่ละหน้าที่มีพื้นที่ปกปิดเป็นรูปภาพ ระบายพื้นที่ที่เลือกลงไป แล้วแทนที่หน้านั้นด้วยรูปภาพนี้ ข้อความที่ต้องการจะไม่มีอยู่ในไฟล์ที่สร้างขึ้นอีกต่อไป เพราะหน้าที่ปกปิดข้อมูลแล้วไม่มีข้อความเหลือเลย ข้อแลกเปลี่ยนเป็นสิ่งที่ยอมรับและควรรู้ไว้ หน้าที่ปกปิดข้อมูลแล้วเลือกและค้นหาไม่ได้อีก หน้าอื่นคงเดิม หรือกลายเป็นรูปภาพด้วยหากคุณต้องการวิธีที่ปลอดภัยที่สุด นี่คือราคาของการปกปิดที่เป็นจริง',
      },
      {
        heading: 'สิ่งที่หน้านี้มองเห็น และสิ่งที่มองไม่เห็น',
        body: 'การวิเคราะห์ตรวจหาสี่เหลี่ยมสีเข้มที่วาดในหน้าและคำอธิบายประกอบรูปสี่เหลี่ยม แล้วตรวจจากภาพที่เรนเดอร์ว่าพื้นที่ทึบจริงก่อนจะประกาศสิ่งใด แถบหัวเรื่องสีเข้มที่มีข้อความสีอ่อนไม่ใช่ที่ซ่อน และไม่ถูกนับเป็นที่ซ่อน หากเอกสารของคุณเป็นภาพสแกนที่ไม่มีชั้นข้อความ ก็ไม่มีสิ่งใดให้ดึง และหน้านี้จะบอกคุณแทนที่จะทำให้คุณสบายใจอย่างผิด ๆ ระบบตรวจสี่สิบหน้าแรก',
      },
    ],
    questions: [
      {
        heading: 'ไฟล์ของฉันถูกส่งไปที่ไหนหรือไม่',
        body: 'ไม่ การวิเคราะห์คำนวณโดยเบราว์เซอร์ของคุณ บนอุปกรณ์ของคุณ เหมือนเครื่องมืออื่นของ VellumPDF คุณตัดการเชื่อมต่อก่อนวางเอกสารได้ การสาธิตยังทำงานได้อยู่ดี และนี่คือวิธีตรวจสอบคำสัญญานี้ที่ง่ายที่สุด',
      },
      {
        heading: 'มีข้อความปรากฏขึ้น ควรทำอย่างไรกับเอกสาร',
        body: 'อย่าเผยแพร่ซ้ำ และอย่าทำงานต่อจากฉบับที่มีสี่เหลี่ยม ให้นำเอกสารต้นฉบับมาผ่านเครื่องมือปกปิดข้อมูล ซึ่งลบข้อความจริง หากเอกสารเผยแพร่ไปแล้ว ให้ถือว่าข้อมูลถูกอ่านแล้ว ไฟล์ที่แชร์ไปแล้วเรียกคืนไม่ได้',
      },
      {
        heading: 'ไม่พบอะไรเลย เป็นสัญญาณที่ดีหรือไม่',
        body: 'มีสองกรณีที่แตกต่างกันซ่อนอยู่เบื้องหลังผลนี้ และหน้านี้แยกให้เห็น กรณีแรก การปกปิดทำถูกต้องและไม่มีข้อความเหลืออยู่ใต้พื้นที่เหล่านั้น กรณีที่สอง เอกสารไม่มีข้อความเลย เช่น ภาพสแกนที่ยังไม่ได้รู้จำข้อความ ซึ่งการวิเคราะห์ไม่มีสิ่งใดให้อ่านและไม่ได้พิสูจน์อะไร',
      },
    ],
  },
  ja: {
    eyebrow: 'あなたのドキュメントで、実演します',
    title: '黒い四角形は、何も隠していません。',
    intro:
      '名前、成績、金額の上に黒い四角形を重ねても、ファイルからテキストが消えるわけではありません。四角形は上に置かれた図形にすぎず、テキストは、その下に存在し続け、選択もコピーもできます。墨消し済みだと思っているドキュメントを、ここにドロップしてください。VellumPDFが、下にまだ読み取れるものを示します。何もどこにも送信されません。だからこそ、例ではなく、実際のドキュメントで試せます。',
    sections: [
      {
        heading: 'この操作が、ほぼ必ず失敗する理由',
        body: 'PDFは画像ではありません。描画命令の一覧であり、テキストは、文字と座標をそのまま保っています。上に追加された四角形は、ほかの命令のあとに実行される、もう1つの命令です。画面上では隠れますが、ファイルの中では何も消えていません。コピーして貼り付ける、テキストを抽出する、あるいは単なる検索で、覆われた言葉は1秒で取り戻せます。公式に墨消し済みとして公表された報告書の中で、患者の名前、給与、住所が再び現れるのは、このためです。',
      },
      {
        heading: '2026年9月24日に検証した、よくある5つの操作',
        body: '架空の申告書にある偽のAVS番号（スイスの社会保険番号）を、5通りの方法で黒く塗りつぶし、そのあとで、まだ読み取れるかを確認しました。Wordの黒い蛍光ペンで塗り、PDFに書き出す方法：番号はコピーできます。Wordで描いた黒い四角形：同じ結果です。Macのプレビューで黒く塗りつぶした四角形：番号はコピーできます（ただし、プレビューは、下のコンテンツが取り除かれないことを警告します）。Acrobat無料版で、黒く塗りつぶしたコメントの四角形：番号はコピーでき、警告は一切ありません。プレビューの「ツール」メニューにある墨消しツールだけが、テキストを取り除きました。5つの操作のうち4つが失敗し、最も普及しているWordの蛍光ペンは、何も警告しません。',
      },
      {
        heading: 'テキストを本当に取り除くもの',
        body: 'テキストのレイヤーは、覆うのではなく、取り除かなければなりません。VellumPDFの墨消しは、範囲を含む各ページを画像に変換し、選んだ範囲を上から塗りつぶし、そのページをその画像で置き換えます。対象のテキストは、作成されたファイルにはもう存在しません。墨消ししたページには、テキストが一切残っていないからです。引き換えに失うものは明らかで、知っておく価値があります。墨消ししたページは、選択も検索もできなくなります。ほかのページはそのまま残るか、いちばん安全な方法を好む方には、それらも画像になります。これが、本当の墨消しの代償です。',
      },
      {
        heading: 'このページが見えるものと、見えないもの',
        body: '解析は、ページ上に描かれた暗い四角形と、四角形の注釈を検出し、何かを告げる前に、描画した画像で、その範囲が本当に不透明であることを確認します。明るい文字の入った暗い見出しの帯は、隠し場所ではなく、そのようには数えません。ドキュメントが、テキストレイヤーのないスキャンなら、取り出すものがなく、ページは、誤って安心させるのではなく、そう伝えます。調べるのは、最初の40ページです。',
      },
    ],
    questions: [
      {
        heading: '私のファイルは、どこかに送られますか？',
        body: 'いいえ。解析は、VellumPDFのほかのツールと同じく、お使いのブラウザーが、お使いのデバイス上で計算します。ドキュメントをドロップする前に、インターネットの接続を切ってもかまいません。デモは同じように動きます。これが、この約束を確かめる、いちばん簡単な方法です。',
      },
      {
        heading: 'テキストが表示されました。ドキュメントをどうすればよいですか？',
        body: 'もう一度公開せず、四角形の入った版をもとに作業しないでください。元のドキュメントを取り戻し、本当にテキストを取り除く墨消しツールに通してください。そのドキュメントがすでに出回っている場合は、その情報は読まれたものと考えてください。共有されたファイルは、取り戻せません。',
      },
      {
        heading: '何も見つかりませんでした。それは良い知らせですか？',
        body: 'この結果の裏には、2つの違う場合があり、ページはそれらを区別します。墨消しが正しく行われ、範囲の下にテキストが残っていないか。あるいは、ドキュメントにテキストがまったくないか（たとえば、文字認識していないスキャン）です。後者では、解析は読むものがなく、何も証明しません。',
      },
    ],
  },
  uk: {
    eyebrow: 'Демонстрація на Вашому власному документі',
    title: 'Чорний прямокутник нічого не приховує.',
    intro:
      'Чорний прямокутник, накладений на імʼя, оцінку чи суму, не видаляє текст із файлу: прямокутник — це малюнок, накладений зверху, а текст далі існує під ним, його можна виділити й скопіювати. Перетягніть сюди документ, який, на Вашу думку, приховано: VellumPDF покаже, що під ним усе ще можна прочитати. Нічого нікуди не надсилається, і саме це дає змогу перевірити реальний документ, а не зразок.',
    sections: [
      {
        heading: 'Чому цей жест майже завжди не спрацьовує',
        body: 'PDF — це не зображення, а перелік інструкцій малювання, у якому текст зберігає свої символи та координати. Прямокутник, доданий зверху, — це ще одна інструкція, виконана після інших. На екрані він приховує; у файлі нічого не стирає. Копіювання та вставлення, витягнення тексту чи простий пошук відновлюють закрите слово за секунду. Саме так імена пацієнтів, зарплати й адреси знову зʼявляються у звітах, офіційно опублікованих як приховані.',
      },
      {
        heading: 'Пʼять поширених жестів, перевірених 24 вересня 2026 року',
        body: 'Ми затемнили вигаданий номер AVS (швейцарське соціальне страхування) у фіктивній декларації пʼятьма різними способами, а потім перевірили, чи його все ще можна прочитати. Чорний маркер Word з наступним експортом у PDF: номер усе ще копіюється. Чорний прямокутник, намальований у Word: той самий результат. Прямокутник із чорною заливкою в «Перегляді» на Mac: номер усе ще копіюється, хоча «Перегляд» попереджає, що вміст під ним не видаляється. Прямокутник-коментар із чорною заливкою в безкоштовній версії Acrobat: номер усе ще копіюється, без жодного попередження. Лише інструмент приховування в «Перегляді», у меню «Інструменти», справді видалив текст. Чотири жести з пʼяти не спрацьовують, а маркер Word, найпоширеніший, ні про що не попереджає.',
      },
      {
        heading: 'Що справді видаляє текст',
        body: 'Потрібно видалити текстовий шар, а не закрити його. Приховування у VellumPDF перетворює на зображення кожну сторінку, що містить ділянку, зафарбовує вибрані ділянки, а потім замінює сторінку цим зображенням: цільового тексту більше немає у створеному файлі, бо на приховуваній сторінці вже немає жодного тексту. Ціна відома, і її варто знати: приховувана сторінка перестає бути придатною для виділення та пошуку; інші сторінки залишаються недоторканими або також стають зображеннями для тих, хто віддає перевагу найнадійнішому варіанту. Це ціна справжнього приховування.',
      },
      {
        heading: 'Що ця сторінка бачить, а чого не бачить',
        body: 'Аналіз виявляє темні прямокутники, намальовані на сторінці, та квадратні анотації, а потім на відтвореному зображенні перевіряє, що ділянка справді непрозора, перш ніж щось повідомити: темна смуга заголовка зі світлим текстом не є схованкою і так не враховується. Якщо Ваш документ — скан без текстового шару, нічого витягати, і сторінка скаже про це, а не заспокоїть Вас помилково. Перевіряються перші сорок сторінок.',
      },
    ],
    questions: [
      {
        heading: 'Мій файл кудись надсилається?',
        body: 'Ні. Аналіз обчислює Ваш браузер, на Вашому пристрої, як і інші інструменти VellumPDF. Перш ніж перетягнути документ, Ви можете вимкнути зʼєднання з інтернетом: демонстрація працюватиме так само, і це найпростіша перевірка цієї обіцянки.',
      },
      {
        heading: 'Текст зʼявляється. Що робити з документом?',
        body: 'Не поширюйте його знову й не працюйте з версією з прямокутником: знайдіть оригінальний документ і пропустіть його через інструмент приховування, який справді видаляє текст. Якщо документ уже поширився, вважайте інформацію прочитаною: поширений файл повернути неможливо.',
      },
      {
        heading: 'Нічого не знайдено: це добрий знак?',
        body: 'За цим результатом стоять два різні випадки, і сторінка їх розрізняє. Або приховування виконано правильно й під ділянками не залишилося тексту. Або документ узагалі не містить тексту (наприклад, нерозпізнаний скан), і тоді аналізові нічого читати, а результат нічого не доводить.',
      },
    ],
  },
  ko: {
    eyebrow: '내 문서로 확인하는 데모',
    title: '검은 사각형은 아무것도 숨기지 못합니다.',
    intro:
      '이름, 점수, 금액 위에 검은 사각형을 올려도 파일에서 텍스트가 제거되지는 않습니다. 사각형은 위에 올려 놓은 그림이고, 텍스트는 그 아래에 그대로 남아 선택하고 복사할 수 있습니다. 가려졌다고 생각하는 문서를 여기에 놓아 보세요. VellumPDF가 그 아래에서 여전히 읽히는 내용을 보여 줍니다. 아무것도 어디로도 전송되지 않으며, 바로 그래서 예시 문서가 아니라 실제 문서로 시험해 볼 수 있습니다.',
    sections: [
      {
        heading: '이 방법이 거의 언제나 실패하는 이유',
        body: 'PDF는 이미지가 아니라 그리기 명령의 목록이며, 텍스트는 글자와 좌표를 그대로 유지합니다. 위에 추가한 사각형은 다른 명령들 뒤에 실행되는 명령 하나일 뿐입니다. 화면에서는 가려 주지만 파일에서는 아무것도 지우지 않습니다. 복사하여 붙여넣기, 텍스트 추출, 간단한 검색만으로도 가려진 단어는 1초 만에 되살아납니다. 환자 이름, 급여, 주소가 공식적으로 가려졌다고 공개된 보고서에서 다시 나타나는 이유가 바로 이것입니다.',
      },
      {
        heading: '2026년 9월 24일에 시험한 흔한 방법 다섯 가지',
        body: '가상의 신고서에 있는 가짜 AVS 번호(스위스 사회보장 번호)를 다섯 가지 방법으로 어둡게 만든 다음, 여전히 읽을 수 있는지 확인했습니다. Word의 검은색 형광펜 후 PDF로 내보내기: 번호를 여전히 복사할 수 있습니다. Word에서 그린 검은 사각형: 같은 결과입니다. Mac 미리보기에서 검은색으로 채운 사각형: 번호를 여전히 복사할 수 있으며, 미리보기는 아래의 내용이 제거되지 않는다고 경고합니다. Acrobat 무료 버전에서 검은색으로 채운 주석 사각형: 아무 경고 없이 번호를 여전히 복사할 수 있습니다. 미리보기의 도구 메뉴에 있는 가리기 도구만이 텍스트를 제거했습니다. 다섯 가지 중 네 가지가 실패하며, 가장 널리 쓰이는 Word의 형광펜은 아무 경고도 하지 않습니다.',
      },
      {
        heading: '텍스트를 정말로 제거하는 방법',
        body: '텍스트 레이어를 덮는 것이 아니라 없애야 합니다. VellumPDF의 가리기는 영역이 포함된 각 페이지를 이미지로 변환하고, 선택한 영역을 그 위에서 칠한 다음, 페이지를 그 이미지로 교체합니다. 가려진 페이지에는 더 이상 텍스트가 전혀 없으므로, 대상 텍스트는 생성된 파일에 존재하지 않습니다. 대가는 분명하며 알고 계셔야 합니다. 가려진 페이지는 더 이상 선택하거나 검색할 수 없게 됩니다. 다른 페이지는 그대로 유지되며, 가장 안전한 방식을 원하는 경우에는 이 페이지들도 이미지가 됩니다. 이것이 진정한 가리기의 대가입니다.',
      },
      {
        heading: '이 페이지가 볼 수 있는 것과 볼 수 없는 것',
        body: '분석은 페이지에 그려진 어두운 사각형과 사각형 주석을 감지한 뒤, 무언가를 알리기 전에 렌더링된 이미지에서 그 영역이 실제로 불투명한지 확인합니다. 밝은 텍스트가 들어 있는 어두운 제목 띠는 숨기는 용도가 아니므로 그렇게 집계되지 않습니다. 문서가 텍스트 레이어가 없는 스캔본이라면 추출할 것이 없으며, 이 페이지는 잘못 안심시키는 대신 그렇게 알려 줍니다. 처음 마흔 페이지를 검사합니다.',
      },
    ],
    questions: [
      {
        heading: '내 파일이 어딘가로 전송되나요?',
        body: '아니요. 분석은 VellumPDF의 다른 도구와 마찬가지로 사용자의 기기에 있는 브라우저가 계산합니다. 문서를 놓기 전에 인터넷 연결을 끊어도 데모는 똑같이 작동하며, 이것이 이 약속을 확인하는 가장 간단한 방법입니다.',
      },
      {
        heading: '텍스트가 나타납니다. 문서를 어떻게 해야 하나요?',
        body: '다시 배포하지 말고 사각형이 있는 버전으로 작업하지도 마세요. 원본 문서를 되찾아 가리기 도구로 처리하세요. 이 도구는 텍스트를 실제로 제거합니다. 문서가 이미 유포되었다면 그 정보는 읽힌 것으로 간주하세요. 공유된 파일은 되돌릴 수 없습니다.',
      },
      {
        heading: '아무것도 발견되지 않았습니다. 좋은 신호인가요?',
        body: '이 결과 뒤에는 서로 다른 두 경우가 있으며, 이 페이지는 이를 구분합니다. 가리기가 제대로 이루어져 영역 아래에 텍스트가 남아 있지 않은 경우이거나, 문서에 텍스트가 전혀 없는 경우(예: 인식되지 않은 스캔본)입니다. 후자의 경우 분석할 읽을 거리가 없으므로 아무것도 증명하지 못합니다.',
      },
    ],
  },
  ru: {
    eyebrow: 'Демонстрация на вашем документе',
    title: 'Чёрный прямоугольник ничего не скрывает.',
    intro:
      'Если положить чёрный прямоугольник на имя, заметку или сумму, текст из файла не удаляется: прямоугольник — это рисунок, положенный сверху, а текст продолжает жить под ним, его можно выделить и скопировать. Загрузите сюда документ, который, по-вашему, скрыт, — VellumPDF покажет, что под ним всё ещё читается. Ничего никуда не отправляется, и именно это позволяет вам попробовать на настоящем документе, а не на примере.',
    sections: [
      {
        heading: 'Почему этот приём почти всегда не работает',
        body: 'PDF — это не изображение, а список команд рисования, в котором текст сохраняет свои символы и координаты. Прямоугольник, добавленный сверху, — это ещё одна команда, выполняемая после остальных. На экране он скрывает; в файле он ничего не стирает. Копирование и вставка, извлечение текста или простой поиск находят закрытое слово за секунду. Именно так имена пациентов, зарплаты и адреса оказываются видны в отчётах, опубликованных официально как «скрытые».',
      },
      {
        heading: 'Пять привычных приёмов, проверенных 24 сентября 2026 года',
        body: 'Мы закрасили вымышленный номер AVS (швейцарского страхования по старости) в вымышленной справке пятью способами, а затем проверили, читается ли он ещё. Чёрный маркер выделения в Word, затем экспорт в PDF: номер можно скопировать. Чёрный прямоугольник, нарисованный в Word: тот же результат. Прямоугольник с чёрной заливкой в «Просмотре» (Aperçu): номер можно скопировать, хотя «Просмотр» предупреждает, что содержимое под ним не удаляется. Прямоугольник-комментарий с чёрным фоном в Acrobat, бесплатная версия: номер можно скопировать, без всякого предупреждения. Только инструмент «Redact» в «Просмотре» удалил текст. Четыре приёма из пяти не срабатывают, а маркер выделения в Word, самый распространённый, ни о чём не предупреждает.',
      },
      {
        heading: 'Что действительно удаляет текст',
        body: 'Нужно удалить текстовый слой, а не закрыть его. Скрытие данных в VellumPDF превращает в изображение каждую страницу, на которой есть область, закрашивает на нём выбранные области, а затем заменяет страницу этим изображением: нужного текста в созданном файле больше нет, потому что на странице со скрытыми данными вообще нет текста. Обратная сторона известна и должна быть понятна: страницу со скрытыми данными больше нельзя ни выделять, ни искать по ней; остальные страницы остаются нетронутыми или тоже становятся изображениями, если вы предпочитаете самое надёжное решение. Это цена настоящего скрытия.',
      },
      {
        heading: 'Что эта страница может увидеть, а что нет',
        body: 'Анализ находит тёмные прямоугольники, нарисованные на странице, и квадратные аннотации, а затем проверяет по отрисовке, что область действительно непрозрачна, прежде чем что-либо объявить: тёмная полоса заголовка со светлым текстом — не укрытие, и она не считается таковым. Если ваш документ — скан без текстового слоя, извлекать нечего, и страница скажет вам об этом, а не станет напрасно успокаивать. Проверяются первые сорок страниц.',
      },
    ],
    questions: [
      {
        heading: 'Отправляется ли мой файл куда-нибудь?',
        body: 'Нет. Анализ вычисляется вашим браузером, на вашем устройстве, как и остальные инструменты VellumPDF. Вы можете отключить соединение перед загрузкой документа: демонстрация всё равно работает, и это самая простая проверка этого обещания.',
      },
      {
        heading: 'Текст появился. Что делать с документом?',
        body: 'Не распространяйте его и не работайте с версией с прямоугольником: возьмите исходный документ и пропустите его через инструмент скрытия данных, который по-настоящему удаляет текст. Если документ уже разошёлся, считайте информацию прочитанной: отправленный файл не вернуть.',
      },
      {
        heading: 'Ничего не найдено: это хороший знак?',
        body: 'За этим результатом скрываются два разных случая, и страница их различает. Либо скрытие выполнено правильно и под областями не осталось никакого текста. Либо в документе вообще нет текста — например, нераспознанный скан, — и тогда анализу нечего читать, и он ничего не доказывает.',
      },
    ],
  },
  zh: {
    eyebrow: '演示，用您自己的文档',
    title: '黑色矩形什么也遮不住。',
    intro:
      '在姓名、备注或金额上盖一个黑色矩形，并不会把文字从文件中删除：矩形只是盖在上面的一幅图，文字依然留在下面，可以选中，也可以复制。请在这里放入一个您以为已经涂黑的文档——VellumPDF 会向您展示下面仍然可以读到什么。任何内容都不会发送到任何地方，这正是您可以拿真实文档来试，而不必用示例的原因。',
    sections: [
      {
        heading: '为什么这样做几乎总是失败',
        body: 'PDF 不是图片：它是一系列绘制指令，其中文字保留着它的字符和坐标。盖在上面的矩形，只是多出来的一条指令，在其他指令之后执行。在屏幕上，它遮住了内容；在文件里，它什么也没有擦除。复制粘贴、提取文字，或者一次简单的搜索，一秒钟就能找回被盖住的词。患者的姓名、薪资和地址，就是这样从官方发布的、所谓已涂黑的报告中泄露出来的。',
      },
      {
        heading: '五种常见做法，2026 年 9 月 24 日的试验',
        body: '我们在一份虚构的证明中，用五种方式涂黑了一个虚假的瑞士社保号（AVS），然后检查它是否仍然可以读到。用 Word 的黑色荧光笔，再导出为 PDF：号码仍然可以复制。在 Word 中绘制黑色矩形：结果相同。在“预览”中画一个填充黑色的矩形：号码仍然可以复制，尽管“预览”会提示下面的内容并没有被删除。在 Acrobat 免费版中添加黑色背景的批注矩形：号码仍然可以复制，且没有任何提示。只有“预览”的“涂黑”工具真正删除了文字。五种做法中有四种失败，而使用最广泛的 Word 荧光笔，没有给出任何提示。',
      },
      {
        heading: '真正能删除文字的做法',
        body: '必须删除文字层，而不是盖住它。VellumPDF 的涂黑功能，会把每一页带有区域的页面渲染成图像，在其上涂出所选的区域，然后用这幅图像替换该页：被涂黑的文字在生成的文件中已不存在，因为被涂黑的页面根本不再有文字。其代价是明确的，也必须让您知道：被涂黑的页面不能再被选中，也不能再被搜索；其他页面保持原样，或者如果您想要最稳妥的方案，也可以让它们同样变成图像。这就是真正遮盖所要付出的代价。',
      },
      {
        heading: '这个页面能看到什么，不能看到什么',
        body: '分析会找出页面中绘制的深色矩形和方形批注，然后在渲染结果上核实该区域确实是不透明的，再作出判断：带有浅色文字的深色标题栏不是藏匿之处，也不会被算作藏匿之处。如果您的文档是没有文字层的扫描件，就没有任何东西可以提取，页面会如实告诉您，而不会让您误以为安全。只检查前四十页。',
      },
    ],
    questions: [
      {
        heading: '我的文件会被发送到什么地方吗？',
        body: '不会。分析由您的浏览器在您的设备上完成，与 VellumPDF 的其他工具一样。您可以在放入文档之前先断开网络：演示照样能运行，而这正是验证这一承诺的最简单的方法。',
      },
      {
        heading: '出现了文字。这个文档该怎么办？',
        body: '不要再转发它，也不要再使用带矩形的那个版本：请取回原始文档，用涂黑工具处理，它会真正删除文字。如果该文档已经流传出去，请把这些信息视为已被读到：已经分享出去的文件是无法追回的。',
      },
      {
        heading: '什么也没有发现：这是好兆头吗？',
        body: '这个结果背后有两种不同的情况，页面会加以区分。一种是遮盖做得正确，区域之下没有留下任何文字。另一种是文档根本不包含文字——例如未经识别的扫描件——这时分析没有可读取的内容，也说明不了什么。',
      },
    ],
  },
  pl: {
    eyebrow: 'Demonstracja na Twoim własnym dokumencie',
    title: 'Czarny prostokąt niczego nie ukrywa.',
    intro:
      'Umieszczenie czarnego prostokąta na nazwisku, notatce czy kwocie nie usuwa tekstu z pliku: prostokąt to rysunek nałożony na wierzch, a tekst nadal istnieje pod spodem, zaznaczalny i możliwy do skopiowania. Upuść tutaj dokument, który Twoim zdaniem został zaczerniony — VellumPDF pokaże, co wciąż da się pod nim przeczytać. Nic nigdzie nie jest wysyłane, i właśnie to pozwala przetestować to na prawdziwym dokumencie zamiast na przykładzie.',
    sections: [
      {
        heading: 'Dlaczego ten gest niemal zawsze zawodzi',
        body: 'Plik PDF nie jest obrazem: to lista instrukcji rysowania, w której tekst zachowuje swoje znaki i swoje współrzędne. Prostokąt dodany na wierzchu to po prostu kolejna instrukcja, wykonana po pozostałych. Na ekranie ukrywa; w pliku niczego nie usuwa. Kopiuj-wklej, wyodrębnienie tekstu albo zwykłe wyszukiwanie odzyskują zakryte słowo w ciągu sekundy. Tak właśnie nazwiska pacjentów, wynagrodzenia i adresy pojawiają się ponownie w raportach oficjalnie opublikowanych jako zaczernione.',
      },
      {
        heading: 'Pięć popularnych gestów, przetestowanych 24 września 2026',
        body: 'Zaczerniliśmy fałszywy numer AVS (szwajcarskie ubezpieczenie społeczne) w fikcyjnej deklaracji na pięć różnych sposobów, a następnie sprawdziliśmy, czy nadal dało się go odczytać. Czarny zakreślacz z Worda, po którym nastąpił eksport do PDF: numer nadal można skopiować. Czarny prostokąt narysowany w Wordzie: ten sam wynik. Prostokąt wypełniony na czarno w Podglądzie, na Macu: numer nadal można skopiować, mimo że Podgląd ostrzega, że treść pod spodem nie jest usuwana. Prostokąt komentarza z czarnym wypełnieniem w darmowej wersji Acrobata: numer nadal można skopiować, bez żadnego ostrzeżenia. Tylko narzędzie zaczerniania Podglądu, w menu Narzędzia, usunęło tekst. Cztery gesty na pięć zawodzą, a zakreślacz Worda, najbardziej rozpowszechniony, w ogóle nie ostrzega.',
      },
      {
        heading: 'Co naprawdę usuwa tekst',
        body: 'Trzeba usunąć warstwę tekstu, a nie ją zakryć. Zaczernianie VellumPDF konwertuje na obraz każdą stronę zawierającą obszar, maluje na wierzchu wybrane obszary, a następnie zastępuje stronę tym obrazem: docelowy tekst już nie istnieje w wygenerowanym pliku, ponieważ zaczerniona strona nie ma już żadnego tekstu. Ta cena jest świadoma i warto ją znać: zaczerniona strona przestaje być zaznaczalna i przeszukiwalna; pozostałe strony zostają nietknięte albo też zamieniają się w obrazy dla tych, którzy wolą bezpieczniejszą opcję. To jest cena prawdziwego zaczernienia.',
      },
      {
        heading: 'Co ta strona potrafi zobaczyć, a czego nie',
        body: 'Analiza wykrywa ciemne prostokąty narysowane na stronie oraz kwadratowe adnotacje, a następnie sprawdza na wyrenderowanym obrazie, czy obszar jest naprawdę nieprzezroczysty, zanim cokolwiek ogłosi: ciemny pasek tytułowy z jasnym tekstem nie jest ukryciem i nie jest tak liczony. Jeśli Twój dokument jest skanem bez warstwy tekstu, nie ma nic do wyodrębnienia, a strona powie to wprost, zamiast fałszywie Cię uspokajać. Sprawdzane jest pierwszych czterdzieści stron.',
      },
    ],
    questions: [
      {
        heading: 'Czy mój plik jest gdzieś wysyłany?',
        body: 'Nie. Analizę oblicza Twoja przeglądarka, na Twoim urządzeniu, tak jak pozostałe narzędzia VellumPDF. Możesz odłączyć internet przed upuszczeniem dokumentu: demonstracja działa tak samo, i to jest najprostszy sposób sprawdzenia tej obietnicy.',
      },
      {
        heading: 'Pojawia się tekst. Co robić z dokumentem?',
        body: 'Nie udostępniaj go ponownie i nie pracuj na wersji z prostokątem: odzyskaj oryginalny dokument i przepuść go przez narzędzie zaczerniania, które naprawdę usuwa tekst. Jeśli dokument już krążył, uznaj informację za ujawnioną: udostępnionego pliku nie da się odzyskać.',
      },
      {
        heading: 'Nic nie znaleziono: czy to dobry znak?',
        body: 'Za tym wynikiem kryją się dwa różne przypadki, i ta strona je rozróżnia. Albo zaczernienie zostało wykonane poprawnie i pod obszarami nie zostaje żaden tekst. Albo dokument nie zawiera żadnego tekstu — na przykład nierozpoznany skan — i w takim wypadku analiza nie ma nic do odczytania i niczego nie dowodzi.',
      },
    ],
  },
  tr: {
    eyebrow: 'Kendi belgenizde gösterim',
    title: 'Siyah dikdörtgen hiçbir şeyi gizlemez.',
    intro:
      'Bir isim, not veya tutarın üzerine siyah bir dikdörtgen koymak, metni dosyadan kaldırmaz: dikdörtgen üzerine yerleştirilmiş bir çizimdir ve metin altında seçilebilir ve kopyalanabilir şekilde varlığını sürdürür. Karartıldığına inandığınız bir belgeyi buraya bırakın — VellumPDF altında hâlâ neyin okunabildiğini size gösterir. Hiçbir şey hiçbir yere gönderilmez, ve bu tam olarak bir örnekle değil gerçek bir belgeyle denemenize olanak tanıyan şeydir.',
    sections: [
      {
        heading: 'Bu hareket neden neredeyse her zaman başarısız olur',
        body: 'Bir PDF bir görüntü değildir: metnin karakterlerini ve koordinatlarını koruduğu bir çizim talimatları listesidir. Üzerine eklenen bir dikdörtgen, diğerlerinden sonra çalıştırılan bir talimat daha demektir. Ekranda gizler; dosyada hiçbir şeyi silmez. Bir kopyala-yapıştır, bir metin çıkarma veya basit bir arama, kaplanan kelimeyi bir saniyede bulur. Resmi olarak karartılmış yayımlanan raporlarda hasta isimlerinin, maaşların ve adreslerin ortaya çıkmasının nedeni budur.',
      },
      {
        heading: '24 Eylül 2026’da denenen beş yaygın yöntem',
        body: 'Kurgusal bir belgede sahte bir sosyal güvenlik numarasını beş farklı şekilde karartıp hâlâ okunup okunmadığını kontrol ettik. Word’ün siyah vurgulayıcısı, ardından PDF’e aktarım: numara kopyalanabilir kalıyor. Word’de çizilen siyah dikdörtgen: aynı sonuç. Mac’teki Önizleme’de siyahla doldurulmuş dikdörtgen: Önizleme altındaki içeriğin kaldırılmadığını belirtse bile numara kopyalanabilir kalıyor. Acrobat’ın ücretsiz sürümünde siyah dolgulu yorum dikdörtgeni: hiçbir uyarı olmadan numara kopyalanabilir kalıyor. Yalnızca Önizleme’nin Araçlar menüsündeki karartma aracı metni kaldırdı. Beşte dört yöntem başarısız oluyor ve en yaygın olanı, Word’ün vurgulayıcısı, hiçbir uyarı vermiyor.',
      },
      {
        heading: 'Bir metni gerçekten kaldıran şey',
        body: 'Metin katmanını kaplamak değil, kaldırmak gerekir. VellumPDF’in karartması, bir alan içeren her sayfayı görüntüye dönüştürür, seçilen alanları üzerine boyar, ardından sayfayı bu görüntüyle değiştirir: hedeflenen metin, oluşturulan dosyada artık mevcut değildir, çünkü karartılan sayfada hiç metin kalmaz. Karşılığı kabul edilmelidir ve bilinmesi gerekir: karartılan bir sayfa artık seçilemez ve aranamaz; diğer sayfalar olduğu gibi kalır, veya daha güvenli çözümü tercih edenler için onlar da görüntüye dönüştürülebilir. Gerçek bir gizlemenin bedeli budur.',
      },
      {
        heading: 'Bu sayfanın görebildikleri, ve göremedikleri',
        body: 'Analiz, sayfaya çizilmiş koyu dikdörtgenleri ve kare notları tespit eder, ardından herhangi bir şey bildirmeden önce oluşturulan görüntüde alanın gerçekten opak olduğunu doğrular: açık renkli metin taşıyan koyu bir başlık şeridi bir saklanma yeri değildir ve öyle sayılmaz. Belgeniz metin katmanı olmayan bir tarama ise, çıkarılacak hiçbir şey yoktur ve sayfa, sizi yanlışlıkla rahatlatmak yerine bunu size söyler. İlk kırk sayfa incelenir.',
      },
    ],
    questions: [
      {
        heading: 'Dosyam bir yere gönderiliyor mu?',
        body: 'Hayır. Analiz, VellumPDF’in diğer araçları gibi tarayıcınız tarafından, cihazınızda hesaplanır. Belgeyi bırakmadan önce internet bağlantınızı kesebilirsiniz: gösterim yine de çalışır, ve bu, bu taahhüdün en basit doğrulamasıdır.',
      },
      {
        heading: 'Metin görünüyor. Belgeyle ne yapmalıyım?',
        body: 'Onu tekrar yaymayın ve dikdörtgenli sürümden çalışmayın: orijinal belgeyi geri alın ve metni gerçekten kaldıran karartma aracından geçirin. Belge zaten dolaşımdaysa, bilgiyi okunmuş sayın: paylaşılan bir dosya geri alınamaz.',
      },
      {
        heading: 'Hiçbir şey bulunamadı: bu iyi bir işaret mi?',
        body: 'Bu sonucun arkasında iki farklı durum var, ve sayfa bunları ayırt eder. Ya karartma doğru şekilde yapılmıştır ve alanların altında metin kalmamıştır. Ya da belge hiç metin içermiyordur — örneğin tanınmayan bir tarama — ve bu durumda analizin okuyacak hiçbir şeyi yoktur ve hiçbir şeyi kanıtlamaz.',
      },
    ],
  },
  id: {
    eyebrow: 'Demonstrasi, pada dokumen Anda sendiri',
    title: 'Persegi hitam tidak menyembunyikan apa pun.',
    intro:
      'Menempatkan persegi hitam di atas nama, catatan, atau jumlah tidak menghapus teks dari berkas: persegi itu adalah gambar yang ditempatkan di atasnya, dan teks di bawahnya tetap ada, dapat dipilih dan disalin. Letakkan dokumen yang Anda anggap sudah disensor di sini — VellumPDF menunjukkan apa yang masih dapat dibaca di bawahnya. Tidak ada yang dikirim ke mana pun, dan justru itulah yang memungkinkan pengujian dengan dokumen sungguhan alih-alih hanya contoh.',
    sections: [
      {
        heading: 'Mengapa cara ini hampir selalu gagal',
        body: 'PDF bukan gambar: ini adalah daftar instruksi gambar, tempat teks mempertahankan karakter dan koordinatnya. Persegi yang ditambahkan di atas hanyalah satu instruksi lagi, dijalankan setelah yang lain. Di layar, itu menyembunyikan; dalam berkas, tidak menghapus apa pun. Salin-tempel, ekstraksi teks, atau sekadar pencarian akan memulihkan kata yang tertutup dalam sekejap. Begitulah nama pasien, gaji, dan alamat muncul kembali dalam laporan yang diterbitkan secara resmi sebagai «disensor».',
      },
      {
        heading: 'Lima cara umum, diuji pada 24 September 2026',
        body: 'Kami menggelapkan nomor AVS palsu (jaminan sosial Swiss) dalam deklarasi fiktif dengan lima cara berbeda, lalu memeriksa apakah masih dapat dibaca. Sorotan hitam dari Word, diikuti ekspor ke PDF: nomor itu tetap dapat disalin. Persegi hitam yang digambar di Word: hasil yang sama. Persegi yang diisi hitam di Pratinjau (Preview) di Mac: nomor itu tetap dapat disalin, meskipun Pratinjau memperingatkan bahwa isi di bawahnya tidak dihapus. Persegi komentar dengan isian hitam di versi gratis Acrobat: nomor itu tetap dapat disalin, tanpa peringatan apa pun. Hanya alat penyensoran di Pratinjau, pada menu Alat, yang benar-benar menghapus teksnya. Empat dari lima cara gagal, dan sorotan Word, yang paling banyak digunakan, tidak memperingatkan apa pun.',
      },
      {
        heading: 'Apa yang benar-benar menghapus teks',
        body: 'Yang perlu dilakukan adalah menghapus lapisan teksnya, bukan menutupinya. Penyensoran VellumPDF mengubah setiap halaman yang memiliki area menjadi gambar, mengecat area yang dipilih di atasnya, lalu mengganti halaman dengan gambar itu: teks yang dituju tidak lagi ada dalam berkas yang dihasilkan, karena halaman yang disensor tidak lagi memiliki teks sama sekali. Konsekuensinya disadari sepenuhnya dan perlu diketahui: halaman yang disensor tidak lagi dapat dipilih maupun dicari; halaman lain tetap utuh, atau juga diubah menjadi gambar bagi yang memilih opsi paling aman. Itulah harga dari penyensoran yang sesungguhnya.',
      },
      {
        heading: 'Apa yang dapat dan tidak dapat dilihat halaman ini',
        body: 'Analisis ini mendeteksi persegi gelap yang digambar pada halaman dan anotasi persegi, lalu memverifikasi pada gambar yang dirender bahwa area itu benar-benar opak sebelum mengumumkan apa pun: pita judul gelap dengan teks terang bukan tempat persembunyian dan tidak dihitung sebagai itu. Jika dokumen Anda adalah hasil pindai tanpa lapisan teks, tidak ada apa pun untuk diekstrak, dan halaman ini akan menyatakannya alih-alih menenangkan Anda secara keliru. Empat puluh halaman pertama diperiksa.',
      },
    ],
    questions: [
      {
        heading: 'Apakah berkas saya dikirim ke suatu tempat?',
        body: 'Tidak. Analisis dihitung oleh peramban Anda, di perangkat Anda, seperti alat VellumPDF lainnya. Anda dapat memutus koneksi internet sebelum mengunggah dokumen: demonstrasi tetap berfungsi dengan cara yang sama, dan itulah pengujian paling sederhana untuk janji ini.',
      },
      {
        heading: 'Teks muncul. Apa yang harus saya lakukan dengan dokumen itu?',
        body: 'Jangan sebarkan lagi dan jangan bekerja dari versi dengan persegi tersebut: ambil dokumen aslinya dan jalankan melalui alat penyensoran, yang benar-benar menghapus teksnya. Jika dokumen sudah beredar, anggap informasinya sudah terbaca: berkas yang sudah dibagikan tidak dapat dipulihkan kembali.',
      },
      {
        heading: 'Tidak ditemukan apa pun: apakah itu tanda baik?',
        body: 'Di balik hasil ini ada dua kemungkinan berbeda, dan halaman ini membedakannya. Bisa jadi penyensoran sudah dilakukan dengan benar dan tidak ada teks tersisa di bawah area itu. Atau dokumen tersebut sama sekali tidak mengandung teks — hasil pindai yang belum dikenali, misalnya —, dan dalam kasus itu analisis tidak memiliki apa pun untuk dibaca dan tidak membuktikan apa pun.',
      },
    ],
  },
  nl: {
    eyebrow: 'Demonstratie, op uw eigen document',
    title: 'De zwarte rechthoek verbergt niets.',
    intro:
      'Een zwarte rechthoek over een naam, een cijfer of een bedrag plaatsen haalt de tekst niet uit het bestand: de rechthoek is een tekening die erbovenop is geplaatst, en de tekst blijft eronder bestaan, selecteerbaar en kopieerbaar. Sleep hier een document naartoe waarvan u denkt dat het zwartgelakt is — VellumPDF laat u zien wat daaronder nog te lezen is. Er wordt niets naar waar dan ook verzonden, en dat is precies wat u in staat stelt het met een echt document te proberen in plaats van met een voorbeeld.',
    sections: [
      {
        heading: 'Waarom dit gebaar bijna altijd mislukt',
        body: 'Een PDF is geen afbeelding: het is een lijst tekeninstructies, waarin tekst zijn tekens en coördinaten behoudt. Een rechthoek die erbovenop wordt geplaatst is gewoon nog een instructie, uitgevoerd na de andere. Op het scherm verbergt hij; in het bestand wist hij niets. Kopiëren en plakken, een tekstextractie of een simpele zoekopdracht halen het bedekte woord in een seconde terug. Zo duiken namen van patiënten, salarissen en adressen weer op uit rapporten die officieel als zwartgelakt zijn gepubliceerd.',
      },
      {
        heading: 'Vijf gangbare methoden, getest op 24 september 2026',
        body: 'We hebben een verzonnen AVS-nummer (Zwitsers socialezekerheidsnummer) in een fictieve verklaring op vijf manieren zwartgemaakt en vervolgens gecontroleerd of het nog leesbaar was. Zwarte markeerstift in Word, gevolgd door export naar PDF: het nummer blijft kopieerbaar. Zwarte rechthoek getekend in Word: hetzelfde resultaat. Rechthoek gevuld met zwart in Voorvertoning: het nummer blijft kopieerbaar, ook al waarschuwt Voorvertoning dat de inhoud eronder niet wordt verwijderd. Opmerkingsrechthoek met zwarte vulling in de gratis versie van Acrobat: het nummer blijft kopieerbaar, zonder enige waarschuwing. Alleen het hulpmiddel “Zwartlakken” van Voorvertoning heeft de tekst verwijderd. Vier van de vijf methoden falen, en de markeerstift van Word, de meest gebruikte, waarschuwt nergens voor.',
      },
      {
        heading: 'Wat een tekst écht verwijdert',
        body: 'De tekstlaag moet verdwijnen, niet worden afgedekt. Het zwartlakken van VellumPDF zet elke pagina met een zone om in een afbeelding, schildert daarop de gekozen zones en vervangt de pagina vervolgens door die afbeelding: de betrokken tekst bestaat niet meer in het geproduceerde bestand, omdat de zwartgelakte pagina helemaal geen tekst meer heeft. De tegenprestatie is bewust gekozen en moet bekend zijn: een zwartgelakte pagina is niet langer selecteerbaar of doorzoekbaar; de overige pagina’s blijven intact, of worden ook afbeeldingen voor wie de veiligste oplossing verkiest. Dat is de prijs van een echte afscherming.',
      },
      {
        heading: 'Wat deze pagina wel en niet kan zien',
        body: 'De analyse spoort donkere rechthoeken op die in de pagina zijn getekend, en vierkante annotaties, en controleert vervolgens op de weergave of de zone echt ondoorzichtig is voordat er iets wordt gemeld: een donkere titelbalk met lichte tekst is geen verstopplek en wordt niet als zodanig geteld. Als uw document een scan zonder tekstlaag is, valt er niets te extraheren, en de pagina zegt u dat liever dan u ten onrechte gerust te stellen. De eerste veertig pagina’s worden onderzocht.',
      },
    ],
    questions: [
      {
        heading: 'Wordt mijn bestand ergens naartoe verzonden?',
        body: 'Nee. De analyse wordt berekend door uw browser, op uw eigen apparaat, net als alle andere hulpmiddelen van VellumPDF. U kunt uw internetverbinding verbreken voordat u het document sleept: de demonstratie werkt evengoed, en dat is de eenvoudigste manier om deze belofte te controleren.',
      },
      {
        heading: 'Er verschijnt tekst. Wat moet ik met het document doen?',
        body: 'Verspreid het niet opnieuw en werk niet verder met de versie met de rechthoek: ga terug naar het oorspronkelijke document en laat het door het zwartlak-hulpmiddel lopen, dat de tekst echt verwijdert. Als het document al is verspreid, beschouw de informatie dan als gelezen: een gedeeld bestand kan niet worden teruggehaald.',
      },
      {
        heading: 'Er is niets gevonden: is dat goed nieuws?',
        body: 'Achter dit resultaat schuilen twee verschillende gevallen, en de pagina maakt het onderscheid. Ofwel is de afscherming correct uitgevoerd en blijft er geen tekst over onder de zones. Ofwel bevat het document helemaal geen tekst — bijvoorbeeld een niet-herkende scan —, en in dat geval heeft de analyse niets te lezen en bewijst ze niets.',
      },
    ],
  },
  vi: {
    eyebrow: 'Trình diễn, trên chính tài liệu của bạn',
    title: 'Hình chữ nhật đen không che giấu được gì.',
    intro:
      'Đặt một hình chữ nhật đen lên một cái tên, một ghi chú hay một số tiền không hề xóa văn bản khỏi tệp: hình chữ nhật chỉ là một hình vẽ đặt đè lên trên, còn văn bản vẫn tồn tại bên dưới, có thể chọn và sao chép được. Hãy thả vào đây một tài liệu mà bạn nghĩ đã được bôi đen — VellumPDF sẽ cho bạn thấy những gì vẫn còn đọc được bên dưới. Không có gì được gửi đi đâu cả, và chính điều đó cho phép bạn thử với một tài liệu thật thay vì một ví dụ mẫu.',
    sections: [
      {
        heading: 'Vì sao thao tác này gần như luôn thất bại',
        body: 'Một tệp PDF không phải là hình ảnh: đó là một danh sách các lệnh vẽ, trong đó văn bản vẫn giữ nguyên các ký tự và tọa độ của nó. Một hình chữ nhật thêm vào phía trên chỉ là một lệnh nữa, được thực thi sau các lệnh khác. Trên màn hình, nó che khuất; trong tệp, nó không xóa gì cả. Một thao tác sao chép và dán, một lần trích xuất văn bản hay chỉ một tìm kiếm đơn giản cũng lấy lại được từ bị che chỉ trong một giây. Đó là lý do vì sao tên bệnh nhân, mức lương và địa chỉ lại xuất hiện trở lại từ những báo cáo đã được công bố chính thức là đã bôi đen.',
      },
      {
        heading: 'Năm thao tác thông dụng, được thử nghiệm ngày 24 tháng 9 năm 2026',
        body: 'Chúng tôi đã làm đen một số AVS (bảo hiểm xã hội Thụy Sĩ) giả trong một giấy chứng nhận hư cấu theo năm cách khác nhau, rồi kiểm tra xem có còn đọc được không. Bút đánh dấu đen của Word, sau đó xuất ra PDF: số vẫn còn sao chép được. Hình chữ nhật đen vẽ trong Word: kết quả tương tự. Hình chữ nhật tô đen trong Preview trên Mac: số vẫn còn sao chép được, dù Preview có cảnh báo rằng nội dung bên dưới không bị xóa. Hình chữ nhật chú thích tô nền đen trong phiên bản miễn phí của Acrobat: số vẫn còn sao chép được, không có cảnh báo nào. Chỉ có công cụ bôi đen của Preview mới thực sự xóa được văn bản. Bốn trong năm thao tác thất bại, và bút đánh dấu của Word, thao tác phổ biến nhất, lại không cảnh báo gì cả.',
      },
      {
        heading: 'Điều thực sự xóa được một đoạn văn bản',
        body: 'Cần phải xóa hẳn lớp văn bản, chứ không phải che nó đi. Tính năng bôi đen của VellumPDF chuyển mỗi trang có vùng cần che thành hình ảnh, tô lên đó các vùng đã chọn, rồi thay thế trang đó bằng chính hình ảnh này: văn bản mục tiêu không còn tồn tại trong tệp tạo ra, vì trang đã bôi đen hoàn toàn không còn văn bản nào nữa. Cái giá phải trả là có chủ đích và cần được biết rõ: một trang đã bôi đen không còn chọn được cũng không tìm kiếm được nữa; các trang khác vẫn giữ nguyên, hoặc cũng trở thành hình ảnh nếu bạn muốn chọn giải pháp an toàn nhất. Đó là cái giá của việc che giấu thực sự.',
      },
      {
        heading: 'Những gì trang này có thể thấy, và những gì không thể',
        body: 'Việc phân tích phát hiện các hình chữ nhật tối được vẽ trong trang cùng các chú thích hình vuông, sau đó kiểm tra trên hình ảnh đã dựng xem vùng đó có thực sự mờ đục hay không trước khi thông báo bất cứ điều gì: một dải tiêu đề tối có chữ sáng không phải là một nơi che giấu, và không được tính như vậy. Nếu tài liệu của bạn là bản quét không có lớp văn bản thì không có gì để trích xuất, và trang này sẽ nói rõ điều đó thay vì trấn an bạn một cách sai lệch. Bốn mươi trang đầu tiên được kiểm tra.',
      },
    ],
    questions: [
      {
        heading: 'Tệp của tôi có được gửi đi đâu không?',
        body: 'Không. Việc phân tích được tính toán bởi trình duyệt của bạn, trên thiết bị của bạn, giống như mọi công cụ khác của VellumPDF. Bạn có thể ngắt kết nối internet trước khi thả tài liệu vào: bản trình diễn vẫn hoạt động bình thường, và đó là cách kiểm chứng đơn giản nhất cho lời hứa này.',
      },
      {
        heading: 'Có văn bản xuất hiện. Tôi nên làm gì với tài liệu này?',
        body: 'Đừng phát tán nó, và đừng làm việc từ phiên bản có hình chữ nhật: hãy quay lại tài liệu gốc và đưa nó qua công cụ bôi đen, công cụ thực sự xóa văn bản. Nếu tài liệu đã được lưu hành rồi, hãy xem như thông tin đó đã bị đọc: một tệp đã chia sẻ thì không thể thu hồi lại được.',
      },
      {
        heading: 'Không tìm thấy gì cả: đó có phải là dấu hiệu tốt?',
        body: 'Đằng sau kết quả này ẩn chứa hai trường hợp khác nhau, và trang này phân biệt rõ hai trường hợp đó. Hoặc là việc che đã được thực hiện đúng cách và không còn văn bản nào dưới các vùng đó. Hoặc là tài liệu hoàn toàn không chứa văn bản nào — chẳng hạn một bản quét không được nhận diện — trong trường hợp đó việc phân tích không có gì để đọc và không chứng minh được điều gì.',
      },
    ],
  },
}
