import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Check, ChevronDown, Copy as IconeCopier, Download, FileText, PencilLine, Info } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob } from '../../lib/pdf'
import {
  FAMILLES,
  analyser,
  appliquer,
  normaliserFinsDeLigne,
  reperer,
  type CodeCorrection,
  type Correction,
  type Famille,
  type GenreIndice,
} from '../../lib/nettoyage-ia'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { ErrorNote } from '../../components/tool-ui'

const tool = getTool('nettoyer-texte-ia')!

interface Copy {
  textLabel: string
  textPlaceholder: string
  dropLabel: string
  dropHint: string
  /** {nom} : nom du fichier. */
  fileLoaded: string
  cleanButton: string
  errorEmpty: string
  errorRead: string
  resultHeading: string
  copyButton: string
  copied: string
  downloadButton: string
  editButton: string
  correctionsHeading: string
  /** {n} : nombre de corrections retenues. Libellé suivi d'un nombre, sans accord de pluriel. */
  correctionsCount: string
  correctionsHint: string
  correctionsNone: string
  /** {n} : corrections de la famille au-delà de celles affichées. */
  moreItems: string
  indicesHeading: string
  showIndices: string
  indicesNone: string
  indicesNote: string
  noScoreTitle: string
  noScore: string
  fileSuffix: string
  defaultName: string
  familles: Record<Famille, string>
  codes: Record<CodeCorrection, string>
  genres: Record<GenreIndice, string>
}

// Textes tirés des fiches de traduction de l'outil (fr, de, it, en rédigées à
// la main ; les quinze autres langues traduites depuis elles).
const COPY: Record<Lang, Copy> = {
  fr: {
    textLabel: 'Texte à nettoyer',
    textPlaceholder: 'Collez ici le texte copié depuis ChatGPT, Claude, Gemini ou Copilot…',
    dropLabel: 'Ou déposez un fichier .txt ou .md',
    dropHint: 'Le fichier est lu dans votre navigateur.',
    fileLoaded: 'Fichier chargé : {nom}',
    cleanButton: 'Nettoyer le texte',
    errorEmpty: 'Collez un texte ou déposez un fichier .txt ou .md.',
    errorRead: 'Impossible de lire ce fichier. Enregistrez-le en texte UTF-8 et réessayez.',
    resultHeading: 'Texte nettoyé',
    copyButton: 'Copier le texte',
    copied: 'Texte copié',
    downloadButton: 'Télécharger (.txt)',
    editButton: 'Modifier le texte de départ',
    correctionsHeading: 'Corrections techniques',
    correctionsCount: 'Corrections : {n}',
    correctionsHint: 'Décochez une ligne pour annuler la correction : le texte nettoyé se met à jour aussitôt.',
    correctionsNone: 'Aucune correction technique : ni caractère invisible, ni reste de Markdown, ni traceur dans ce texte.',
    moreItems: 'Et {n} de plus, réglées par la case de la famille.',
    indicesHeading: 'Indices de style',
    showIndices: 'Surligner les indices',
    indicesNone: 'Aucune tournure typique des IA repérée.',
    indicesNote: 'Ce sont des indices, pas un verdict : chacune de ces tournures existe aussi sous la plume d’humains. Reformulez celles qui ne vous ressemblent pas. Tournures reconnues en français, en allemand, en italien et en anglais.',
    noScoreTitle: 'Pourquoi aucun score « écrit par une IA » ?',
    noScore: 'Les détecteurs d’IA se trompent souvent, surtout sur les textes de personnes qui écrivent dans une langue apprise. VellumPDF n’affiche donc aucun pourcentage et ne promet pas de « passer » un détecteur : l’outil retire des traces techniques et vous montre des tournures à revoir.',
    fileSuffix: 'nettoye',
    defaultName: 'texte',
    familles: {
      interface: 'Restes de l’interface du chatbot',
      formules: 'Phrases d’accueil et de fin du chatbot',
      citations: 'Renvois de sources orphelins',
      liens: 'Traceurs dans les liens',
      markdown: 'Mise en forme Markdown',
      homoglyphes: 'Lettres sosies (cyrillique, grec, pleine chasse)',
      espaces: 'Espaces spéciales',
      invisibles: 'Caractères invisibles',
    },
    codes: {
      interface: 'Ligne ajoutée par l’interface',
      ouverture: 'Phrase d’accueil du chatbot',
      cloture: 'Offre de suite du chatbot',
      reference: 'Renvoi de source orphelin',
      traceur: 'Paramètre de suivi retiré',
      titre: 'Dièses de titre (#)',
      gras: 'Astérisques du gras (**)',
      italique: 'Marques d’italique (*)',
      code: 'Accents graves du code (`)',
      'bloc-code': 'Clôture de bloc de code (```)',
      puce: 'Puce « - » devenue « • »',
      'citation-bloc': 'Chevron de citation (>)',
      separateur: 'Ligne de séparation (---)',
      lien: 'Lien Markdown mis en clair',
      homoglyphe: 'Lettre sosie remplacée',
      espace: 'Espace spéciale devenue normale',
      saut: 'Séparateur Unicode devenu saut de ligne',
      invisible: 'Caractère invisible retiré',
    },
    genres: {
      tournure: 'Tournures fréquentes chez les IA',
      tiret: 'Tirets cadratins en série',
      triade: 'Énumérations en trois',
      emoji: 'Émojis en tête de ligne',
    },
  },
  de: {
    textLabel: 'Zu bereinigender Text',
    textPlaceholder: 'Fügen Sie hier den aus ChatGPT, Claude, Gemini oder Copilot kopierten Text ein…',
    dropLabel: 'Oder legen Sie eine .txt- oder .md-Datei ab',
    dropHint: 'Die Datei wird in Ihrem Browser gelesen.',
    fileLoaded: 'Datei geladen: {nom}',
    cleanButton: 'Text bereinigen',
    errorEmpty: 'Fügen Sie einen Text ein oder legen Sie eine .txt- oder .md-Datei ab.',
    errorRead: 'Diese Datei kann nicht gelesen werden. Speichern Sie sie als UTF-8-Text und versuchen Sie es erneut.',
    resultHeading: 'Bereinigter Text',
    copyButton: 'Text kopieren',
    copied: 'Text kopiert',
    downloadButton: 'Herunterladen (.txt)',
    editButton: 'Ausgangstext bearbeiten',
    correctionsHeading: 'Technische Korrekturen',
    correctionsCount: 'Korrekturen: {n}',
    correctionsHint: 'Entfernen Sie das Häkchen einer Zeile, um die Korrektur rückgängig zu machen: Der bereinigte Text passt sich sofort an.',
    correctionsNone: 'Keine technische Korrektur: keine unsichtbaren Zeichen, keine Markdown-Reste und keine Tracker in diesem Text.',
    moreItems: 'Und {n} weitere, gesteuert über das Kästchen der Gruppe.',
    indicesHeading: 'Stilhinweise',
    showIndices: 'Hinweise markieren',
    indicesNone: 'Keine typische KI-Wendung gefunden.',
    indicesNote: 'Das sind Hinweise, kein Urteil: Jede dieser Wendungen verwenden auch Menschen. Formulieren Sie jene um, die nicht nach Ihnen klingen. Erkannt werden Wendungen auf Französisch, Deutsch, Italienisch und Englisch.',
    noScoreTitle: 'Warum keine Punktzahl «von KI geschrieben»?',
    noScore: 'KI-Detektoren irren sich oft, besonders bei Texten von Menschen, die in einer erlernten Sprache schreiben. Deshalb zeigt VellumPDF keinen Prozentsatz an und verspricht nicht, einen Detektor zu «überlisten»: Das Werkzeug entfernt technische Spuren und zeigt Ihnen Wendungen, die eine Überarbeitung lohnen.',
    fileSuffix: 'bereinigt',
    defaultName: 'text',
    familles: {
      interface: 'Reste der Chatbot-Oberfläche',
      formules: 'Begrüssungs- und Schlusssätze des Chatbots',
      citations: 'Verwaiste Quellenverweise',
      liens: 'Tracker in Links',
      markdown: 'Markdown-Formatierung',
      homoglyphes: 'Verwechselbare Buchstaben (kyrillisch, griechisch, volle Breite)',
      espaces: 'Sonderleerzeichen',
      invisibles: 'Unsichtbare Zeichen',
    },
    codes: {
      interface: 'Von der Oberfläche eingefügte Zeile',
      ouverture: 'Begrüssungssatz des Chatbots',
      cloture: 'Angebot des Chatbots zum Weitermachen',
      reference: 'Verwaister Quellenverweis',
      traceur: 'Tracking-Parameter entfernt',
      titre: 'Rauten einer Überschrift (#)',
      gras: 'Sternchen für Fett (**)',
      italique: 'Kursiv-Zeichen (*)',
      code: 'Backticks für Code (`)',
      'bloc-code': 'Begrenzung eines Codeblocks (```)',
      puce: 'Aufzählungszeichen «-» wird zu «•»',
      'citation-bloc': 'Zitatzeichen (>)',
      separateur: 'Trennlinie (---)',
      lien: 'Markdown-Link ausgeschrieben',
      homoglyphe: 'Verwechselbarer Buchstabe ersetzt',
      espace: 'Sonderleerzeichen wird normal',
      saut: 'Unicode-Trenner wird Zeilenumbruch',
      invisible: 'Unsichtbares Zeichen entfernt',
    },
    genres: {
      tournure: 'Bei KI häufige Wendungen',
      tiret: 'Geviertstriche in Serie',
      triade: 'Dreier-Aufzählungen',
      emoji: 'Emojis am Zeilenanfang',
    },
  },
  it: {
    textLabel: 'Testo da pulire',
    textPlaceholder: 'Incolli qui il testo copiato da ChatGPT, Claude, Gemini o Copilot…',
    dropLabel: 'Oppure depositi un file .txt o .md',
    dropHint: 'Il file viene letto nel Suo browser.',
    fileLoaded: 'File caricato: {nom}',
    cleanButton: 'Pulire il testo',
    errorEmpty: 'Incolli un testo o depositi un file .txt o .md.',
    errorRead: 'Impossibile leggere questo file. Lo salvi come testo UTF-8 e riprovi.',
    resultHeading: 'Testo pulito',
    copyButton: 'Copiare il testo',
    copied: 'Testo copiato',
    downloadButton: 'Scaricare (.txt)',
    editButton: 'Modificare il testo di partenza',
    correctionsHeading: 'Correzioni tecniche',
    correctionsCount: 'Correzioni: {n}',
    correctionsHint: 'Tolga la spunta a una riga per annullare la correzione: il testo pulito si aggiorna subito.',
    correctionsNone: 'Nessuna correzione tecnica: né caratteri invisibili, né resti di Markdown, né tracciatori in questo testo.',
    moreItems: 'E altre {n}, regolate dalla casella del gruppo.',
    indicesHeading: 'Indizi di stile',
    showIndices: 'Evidenziare gli indizi',
    indicesNone: 'Nessuna formula tipica delle IA individuata.',
    indicesNote: 'Sono indizi, non un verdetto: ognuna di queste formule la usano anche gli esseri umani. Riformuli quelle che non Le somigliano. Formule riconosciute in francese, tedesco, italiano e inglese.',
    noScoreTitle: 'Perché nessun punteggio «scritto da un’IA»?',
    noScore: 'I rilevatori di IA sbagliano spesso, soprattutto sui testi di persone che scrivono in una lingua imparata. VellumPDF non mostra quindi alcuna percentuale e non promette di «superare» un rilevatore: lo strumento toglie tracce tecniche e Le mostra formule da rivedere.',
    fileSuffix: 'pulito',
    defaultName: 'testo',
    familles: {
      interface: 'Resti dell’interfaccia del chatbot',
      formules: 'Frasi di apertura e di chiusura del chatbot',
      citations: 'Rimandi a fonti orfani',
      liens: 'Tracciatori nei link',
      markdown: 'Formattazione Markdown',
      homoglyphes: 'Lettere sosia (cirillico, greco, larghezza piena)',
      espaces: 'Spazi speciali',
      invisibles: 'Caratteri invisibili',
    },
    codes: {
      interface: 'Riga aggiunta dall’interfaccia',
      ouverture: 'Frase di apertura del chatbot',
      cloture: 'Offerta di seguito del chatbot',
      reference: 'Rimando a fonte orfano',
      traceur: 'Parametro di tracciamento tolto',
      titre: 'Cancelletti del titolo (#)',
      gras: 'Asterischi del grassetto (**)',
      italique: 'Segni del corsivo (*)',
      code: 'Accenti gravi del codice (`)',
      'bloc-code': 'Chiusura di blocco di codice (```)',
      puce: 'Punto elenco «-» diventato «•»',
      'citation-bloc': 'Segno di citazione (>)',
      separateur: 'Linea di separazione (---)',
      lien: 'Link Markdown scritto per esteso',
      homoglyphe: 'Lettera sosia sostituita',
      espace: 'Spazio speciale reso normale',
      saut: 'Separatore Unicode diventato a capo',
      invisible: 'Carattere invisibile tolto',
    },
    genres: {
      tournure: 'Formule frequenti nelle IA',
      tiret: 'Lineette lunghe in serie',
      triade: 'Elenchi di tre',
      emoji: 'Emoji a inizio riga',
    },
  },
  en: {
    textLabel: 'Text to clean',
    textPlaceholder: 'Paste the text copied from ChatGPT, Claude, Gemini or Copilot here…',
    dropLabel: 'Or drop a .txt or .md file',
    dropHint: 'The file is read in your browser.',
    fileLoaded: 'File loaded: {nom}',
    cleanButton: 'Clean the text',
    errorEmpty: 'Paste some text or drop a .txt or .md file.',
    errorRead: 'This file cannot be read. Save it as UTF-8 text and try again.',
    resultHeading: 'Cleaned text',
    copyButton: 'Copy text',
    copied: 'Text copied',
    downloadButton: 'Download (.txt)',
    editButton: 'Edit the original text',
    correctionsHeading: 'Technical fixes',
    correctionsCount: 'Fixes: {n}',
    correctionsHint: 'Untick a line to undo that fix: the cleaned text updates at once.',
    correctionsNone: 'No technical fixes: no invisible characters, leftover Markdown or trackers in this text.',
    moreItems: 'And {n} more, controlled by the group’s checkbox.',
    indicesHeading: 'Style hints',
    showIndices: 'Highlight the hints',
    indicesNone: 'No typical AI phrasing found.',
    indicesNote: 'These are hints, not a verdict: people use every one of these phrasings too. Rephrase the ones that don’t sound like you. Phrasing recognised in French, German, Italian and English.',
    noScoreTitle: 'Why no “written by AI” score?',
    noScore: 'AI detectors are often wrong, especially on texts by people writing in a language they learned. So VellumPDF shows no percentage and does not promise to “beat” a detector: the tool removes technical traces and shows you phrasing worth revising.',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: 'Chatbot interface leftovers',
      formules: 'Chatbot opening and closing lines',
      citations: 'Orphaned source markers',
      liens: 'Trackers in links',
      markdown: 'Markdown formatting',
      homoglyphes: 'Look-alike letters (Cyrillic, Greek, full-width)',
      espaces: 'Special spaces',
      invisibles: 'Invisible characters',
    },
    codes: {
      interface: 'Line added by the interface',
      ouverture: 'Chatbot opening line',
      cloture: 'Chatbot follow-up offer',
      reference: 'Orphaned source marker',
      traceur: 'Tracking parameter removed',
      titre: 'Heading hashes (#)',
      gras: 'Bold asterisks (**)',
      italique: 'Italic markers (*)',
      code: 'Code backticks (`)',
      'bloc-code': 'Code-block fence (```)',
      puce: '“- ” bullet turned into “• ”',
      'citation-bloc': 'Quote marker (>)',
      separateur: 'Horizontal rule (---)',
      lien: 'Markdown link written out',
      homoglyphe: 'Look-alike letter replaced',
      espace: 'Special space made normal',
      saut: 'Unicode separator turned into a line break',
      invisible: 'Invisible character removed',
    },
    genres: {
      tournure: 'Phrasing common in AI output',
      tiret: 'Em dashes in a row',
      triade: 'Lists of three',
      emoji: 'Emoji at the start of lines',
    },
  },
  es: {
    textLabel: 'Texto que limpiar',
    textPlaceholder: 'Pegue aquí el texto copiado de ChatGPT, Claude, Gemini o Copilot…',
    dropLabel: 'O suelte un archivo .txt o .md',
    dropHint: 'El archivo se lee en su navegador.',
    fileLoaded: 'Archivo cargado: {nom}',
    cleanButton: 'Limpiar el texto',
    errorEmpty: 'Pegue un texto o suelte un archivo .txt o .md.',
    errorRead: 'No se puede leer este archivo. Guárdelo como texto UTF-8 e inténtelo de nuevo.',
    resultHeading: 'Texto limpio',
    copyButton: 'Copiar el texto',
    copied: 'Texto copiado',
    downloadButton: 'Descargar (.txt)',
    editButton: 'Modificar el texto de partida',
    correctionsHeading: 'Correcciones técnicas',
    correctionsCount: 'Correcciones: {n}',
    correctionsHint: 'Desmarque una línea para deshacer la corrección: el texto limpio se actualiza al instante.',
    correctionsNone: 'Ninguna corrección técnica: este texto no tiene caracteres invisibles, restos de Markdown ni rastreadores.',
    moreItems: 'Y {n} más, que se controlan con la casilla de la familia.',
    indicesHeading: 'Indicios de estilo',
    showIndices: 'Resaltar los indicios',
    indicesNone: 'No se ha detectado ninguna expresión típica de las IA.',
    indicesNote: 'Son indicios, no un veredicto: cada una de estas expresiones también existe en la pluma de personas. Reformule las que no le representen. Expresiones reconocidas en francés, alemán, italiano e inglés.',
    noScoreTitle: '¿Por qué no hay puntuación de «escrito por una IA»?',
    noScore: 'Los detectores de IA se equivocan a menudo, sobre todo con los textos de personas que escriben en una lengua aprendida. Por eso VellumPDF no muestra ningún porcentaje y no promete «pasar» un detector: la herramienta quita huellas técnicas y le muestra expresiones que conviene revisar.',
    fileSuffix: 'limpio',
    defaultName: 'texto',
    familles: {
      interface: 'Restos de la interfaz del chatbot',
      formules: 'Frases de bienvenida y de cierre del chatbot',
      citations: 'Referencias a fuentes huérfanas',
      liens: 'Rastreadores en los enlaces',
      markdown: 'Formato Markdown',
      homoglyphes: 'Letras parecidas (cirílico, griego, ancho completo)',
      espaces: 'Espacios especiales',
      invisibles: 'Caracteres invisibles',
    },
    codes: {
      interface: 'Línea añadida por la interfaz',
      ouverture: 'Frase de bienvenida del chatbot',
      cloture: 'Oferta de continuación del chatbot',
      reference: 'Referencia a una fuente huérfana',
      traceur: 'Parámetro de seguimiento eliminado',
      titre: 'Almohadillas de título (#)',
      gras: 'Asteriscos de negrita (**)',
      italique: 'Marcas de cursiva (*)',
      code: 'Acentos graves del código (`)',
      'bloc-code': 'Cierre de bloque de código (```)',
      puce: 'Viñeta «-» convertida en «•»',
      'citation-bloc': 'Signo de cita (>)',
      separateur: 'Línea de separación (---)',
      lien: 'Enlace Markdown puesto en claro',
      homoglyphe: 'Letra parecida sustituida',
      espace: 'Espacio especial convertido en normal',
      saut: 'Separador Unicode convertido en salto de línea',
      invisible: 'Carácter invisible eliminado',
    },
    genres: {
      tournure: 'Expresiones frecuentes en las IA',
      tiret: 'Rayas largas en serie',
      triade: 'Enumeraciones de tres elementos',
      emoji: 'Emojis al principio de la línea',
    },
  },
  pt: {
    textLabel: 'Texto a limpar',
    textPlaceholder: 'Cole aqui o texto copiado do ChatGPT, do Claude, do Gemini ou do Copilot…',
    dropLabel: 'Ou solte um arquivo .txt ou .md',
    dropHint: 'O arquivo é lido no seu navegador.',
    fileLoaded: 'Arquivo carregado: {nom}',
    cleanButton: 'Limpar o texto',
    errorEmpty: 'Cole um texto ou solte um arquivo .txt ou .md.',
    errorRead: 'Não foi possível ler este arquivo. Salve-o como texto UTF-8 e tente de novo.',
    resultHeading: 'Texto limpo',
    copyButton: 'Copiar o texto',
    copied: 'Texto copiado',
    downloadButton: 'Baixar (.txt)',
    editButton: 'Modificar o texto original',
    correctionsHeading: 'Correções técnicas',
    correctionsCount: 'Correções: {n}',
    correctionsHint: 'Desmarque uma linha para desfazer a correção: o texto limpo é atualizado na hora.',
    correctionsNone: 'Nenhuma correção técnica: este texto não tem caracteres invisíveis, restos de Markdown nem rastreadores.',
    moreItems: 'E mais {n}, controladas pela caixa da família.',
    indicesHeading: 'Indícios de estilo',
    showIndices: 'Destacar os indícios',
    indicesNone: 'Nenhuma construção típica das IAs encontrada.',
    indicesNote: 'São indícios, não um veredito: cada uma dessas construções também existe na escrita de pessoas. Reformule as que não combinam com você. Construções reconhecidas em francês, alemão, italiano e inglês.',
    noScoreTitle: 'Por que nenhuma pontuação de «escrito por uma IA»?',
    noScore: 'Os detectores de IA erram com frequência, sobretudo com textos de pessoas que escrevem em uma língua aprendida. Por isso o VellumPDF não exibe nenhuma porcentagem e não promete «passar» por um detector: a ferramenta remove vestígios técnicos e mostra construções que vale a pena revisar.',
    fileSuffix: 'limpo',
    defaultName: 'texto',
    familles: {
      interface: 'Restos da interface do chatbot',
      formules: 'Frases de abertura e de encerramento do chatbot',
      citations: 'Referências a fontes órfãs',
      liens: 'Rastreadores nos links',
      markdown: 'Formatação Markdown',
      homoglyphes: 'Letras parecidas (cirílico, grego, largura total)',
      espaces: 'Espaços especiais',
      invisibles: 'Caracteres invisíveis',
    },
    codes: {
      interface: 'Linha adicionada pela interface',
      ouverture: 'Frase de abertura do chatbot',
      cloture: 'Oferta de continuação do chatbot',
      reference: 'Referência a uma fonte órfã',
      traceur: 'Parâmetro de rastreamento removido',
      titre: 'Jogos da velha de título (#)',
      gras: 'Asteriscos de negrito (**)',
      italique: 'Marcas de itálico (*)',
      code: 'Acentos graves do código (`)',
      'bloc-code': 'Cerca de bloco de código (```)',
      puce: 'Marcador «-» convertido em «•»',
      'citation-bloc': 'Sinal de citação (>)',
      separateur: 'Linha de separação (---)',
      lien: 'Link Markdown escrito por extenso',
      homoglyphe: 'Letra parecida substituída',
      espace: 'Espaço especial convertido em normal',
      saut: 'Separador Unicode convertido em quebra de linha',
      invisible: 'Caractere invisível removido',
    },
    genres: {
      tournure: 'Construções frequentes nas IAs',
      tiret: 'Travessões em sequência',
      triade: 'Enumerações de três itens',
      emoji: 'Emojis no início da linha',
    },
  },
  hi: {
    textLabel: 'साफ़ करने के लिए टेक्स्ट',
    textPlaceholder: 'ChatGPT, Claude, Gemini या Copilot से कॉपी किया टेक्स्ट यहाँ पेस्ट करें…',
    dropLabel: 'या .txt या .md फ़ाइल छोड़ें',
    dropHint: 'फ़ाइल आपके ब्राउज़र में पढ़ी जाती है।',
    fileLoaded: 'फ़ाइल लोड हुई: {nom}',
    cleanButton: 'टेक्स्ट साफ़ करें',
    errorEmpty: 'टेक्स्ट पेस्ट करें या .txt या .md फ़ाइल छोड़ें।',
    errorRead: 'यह फ़ाइल पढ़ी नहीं जा सकी। इसे UTF-8 टेक्स्ट के रूप में सहेजें और दोबारा कोशिश करें।',
    resultHeading: 'साफ़ किया हुआ टेक्स्ट',
    copyButton: 'टेक्स्ट कॉपी करें',
    copied: 'टेक्स्ट कॉपी हो गया',
    downloadButton: 'डाउनलोड करें (.txt)',
    editButton: 'मूल टेक्स्ट बदलें',
    correctionsHeading: 'तकनीकी सुधार',
    correctionsCount: 'सुधार: {n}',
    correctionsHint: 'किसी पंक्ति का चेक हटाने से वह सुधार वापस हो जाता है: साफ़ किया हुआ टेक्स्ट तुरंत अपडेट हो जाता है।',
    correctionsNone: 'कोई तकनीकी सुधार नहीं: इस टेक्स्ट में न अदृश्य अक्षर हैं, न बचा हुआ Markdown, न ट्रैकर।',
    moreItems: 'और {n} अन्य, जो समूह के चेकबॉक्स से तय होते हैं।',
    indicesHeading: 'शैली संकेत',
    showIndices: 'संकेत हाइलाइट करें',
    indicesNone: 'AI की विशिष्ट शैली वाला कोई वाक्यांश नहीं मिला।',
    indicesNote: 'ये संकेत हैं, फ़ैसला नहीं: इनमें से हर वाक्यांश इंसान भी लिखते हैं। जो आपकी अपनी शैली जैसे न लगें, उन्हें दोबारा लिखें। फ़्रेंच, जर्मन, इतालवी और अंग्रेज़ी के वाक्यांश पहचाने जाते हैं।',
    noScoreTitle: '“AI द्वारा लिखा गया” स्कोर क्यों नहीं?',
    noScore: 'AI डिटेक्टर अक्सर गलत होते हैं, ख़ासकर उन लोगों के टेक्स्ट पर जो सीखी हुई भाषा में लिखते हैं। इसलिए VellumPDF कोई प्रतिशत नहीं दिखाता और डिटेक्टर को “पार” करने का वादा नहीं करता: यह टूल तकनीकी निशान हटाता है और आपको ऐसे वाक्यांश दिखाता है जिन्हें दोबारा देखना ठीक रहेगा।',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: 'चैटबॉट इंटरफ़ेस के बचे हुए अंश',
      formules: 'चैटबॉट के शुरुआती और अंतिम वाक्य',
      citations: 'बिना ठिकाने के स्रोत-संकेत',
      liens: 'लिंक में ट्रैकर',
      markdown: 'Markdown फ़ॉर्मैटिंग',
      homoglyphes: 'हमशक्ल अक्षर (सिरिलिक, ग्रीक, पूर्ण-चौड़ाई)',
      espaces: 'विशेष स्पेस',
      invisibles: 'अदृश्य अक्षर',
    },
    codes: {
      interface: 'इंटरफ़ेस द्वारा जोड़ी गई पंक्ति',
      ouverture: 'चैटबॉट का शुरुआती वाक्य',
      cloture: 'चैटबॉट का आगे का प्रस्ताव',
      reference: 'बिना ठिकाने का स्रोत-संकेत',
      traceur: 'ट्रैकिंग पैरामीटर हटाया गया',
      titre: 'शीर्षक के हैश (#)',
      gras: 'बोल्ड के तारांकन (**)',
      italique: 'इटैलिक के चिह्न (*)',
      code: 'कोड के बैकटिक (`)',
      'bloc-code': 'कोड ब्लॉक की बाड़ (```)',
      puce: '“- ” बुलेट “• ” में बदला गया',
      'citation-bloc': 'उद्धरण-चिह्न (>)',
      separateur: 'विभाजक रेखा (---)',
      lien: 'Markdown लिंक सादे टेक्स्ट में बदला गया',
      homoglyphe: 'हमशक्ल अक्षर बदला गया',
      espace: 'विशेष स्पेस सामान्य बनाया गया',
      saut: 'Unicode विभाजक नई पंक्ति में बदला गया',
      invisible: 'अदृश्य अक्षर हटाया गया',
    },
    genres: {
      tournure: 'AI आउटपुट में आम वाक्यांश',
      tiret: 'लगातार आने वाले लंबे डैश',
      triade: 'तीन-तीन की गिनतियाँ',
      emoji: 'पंक्ति की शुरुआत में इमोजी',
    },
  },
  ar: {
    textLabel: 'النص المراد تنظيفه',
    textPlaceholder: 'الصق هنا النص المنسوخ من ChatGPT أو Claude أو Gemini أو Copilot…',
    dropLabel: 'أو أفلت ملف .txt أو .md',
    dropHint: 'يُقرأ الملف في متصفحك.',
    fileLoaded: 'تم تحميل الملف: {nom}',
    cleanButton: 'تنظيف النص',
    errorEmpty: 'الصق نصًا أو أفلت ملف .txt أو .md.',
    errorRead: 'تعذّرت قراءة هذا الملف. احفظه كنص UTF-8 وأعد المحاولة.',
    resultHeading: 'النص المنظَّف',
    copyButton: 'نسخ النص',
    copied: 'تم نسخ النص',
    downloadButton: 'تنزيل (.txt)',
    editButton: 'تعديل النص الأصلي',
    correctionsHeading: 'تصحيحات تقنية',
    correctionsCount: 'التصحيحات: {n}',
    correctionsHint: 'ألغِ تحديد سطر للتراجع عن التصحيح: يُحدَّث النص المنظَّف فورًا.',
    correctionsNone: 'لا تصحيحات تقنية: لا أحرف غير مرئية ولا بقايا Markdown ولا متتبّعات في هذا النص.',
    moreItems: 'و{n} أخرى، تتحكم بها خانة اختيار المجموعة.',
    indicesHeading: 'تلميحات الأسلوب',
    showIndices: 'تظليل التلميحات',
    indicesNone: 'لم تُرصد صياغات معتادة للذكاء الاصطناعي.',
    indicesNote: 'هذه تلميحات لا حكم: كل صياغة منها يستعملها البشر أيضًا. أعد صياغة ما لا يشبهك منها. تُعرف الصياغات في الفرنسية والألمانية والإيطالية والإنجليزية.',
    noScoreTitle: 'لماذا لا توجد درجة «كُتب بالذكاء الاصطناعي»؟',
    noScore: 'كواشف الذكاء الاصطناعي تخطئ كثيرًا، خصوصًا مع نصوص من يكتبون بلغة تعلّموها. لذلك لا يعرض VellumPDF أي نسبة ولا يعد بـ«التغلب» على أي كاشف: تزيل الأداة آثارًا تقنية وتريك صياغات تستحق المراجعة.',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: 'بقايا واجهة روبوت الدردشة',
      formules: 'عبارات الاستهلال والختام لروبوت الدردشة',
      citations: 'إحالات المصادر اليتيمة',
      liens: 'متتبّعات في الروابط',
      markdown: 'تنسيق Markdown',
      homoglyphes: 'أحرف مشابهة (سيريلية، يونانية، كاملة العرض)',
      espaces: 'مسافات خاصة',
      invisibles: 'أحرف غير مرئية',
    },
    codes: {
      interface: 'سطر أضافته الواجهة',
      ouverture: 'عبارة استهلال لروبوت الدردشة',
      cloture: 'عرض متابعة من روبوت الدردشة',
      reference: 'إحالة مصدر يتيمة',
      traceur: 'أُزيل معامل تتبع',
      titre: 'علامات العنوان (#)',
      gras: 'نجمات الخط الغامق (**)',
      italique: 'علامات الخط المائل (*)',
      code: 'علامات الاقتباس العكسية للشيفرة (`)',
      'bloc-code': 'سور كتلة الشيفرة (```)',
      puce: 'النقطة «-» أصبحت «•»',
      'citation-bloc': 'علامة الاقتباس (>)',
      separateur: 'خط الفصل (---)',
      lien: 'رابط Markdown كُتب نصًا صريحًا',
      homoglyphe: 'استُبدل حرف مشابه',
      espace: 'مسافة خاصة صارت عادية',
      saut: 'فاصل Unicode صار فاصل سطر',
      invisible: 'أُزيل حرف غير مرئي',
    },
    genres: {
      tournure: 'صياغات شائعة لدى الذكاء الاصطناعي',
      tiret: 'شرطات طويلة متتالية',
      triade: 'تعداد ثلاثي',
      emoji: 'رموز تعبيرية في بداية الأسطر',
    },
  },
  th: {
    textLabel: 'ข้อความที่จะล้าง',
    textPlaceholder: 'วางข้อความที่คัดลอกมาจาก ChatGPT, Claude, Gemini หรือ Copilot ที่นี่…',
    dropLabel: 'หรือวางไฟล์ .txt หรือ .md',
    dropHint: 'ไฟล์ถูกอ่านในเบราว์เซอร์ของคุณ',
    fileLoaded: 'โหลดไฟล์แล้ว: {nom}',
    cleanButton: 'ล้างข้อความ',
    errorEmpty: 'วางข้อความ หรือวางไฟล์ .txt หรือ .md',
    errorRead: 'อ่านไฟล์นี้ไม่ได้ โปรดบันทึกเป็นข้อความ UTF-8 แล้วลองอีกครั้ง',
    resultHeading: 'ข้อความที่ล้างแล้ว',
    copyButton: 'คัดลอกข้อความ',
    copied: 'คัดลอกข้อความแล้ว',
    downloadButton: 'ดาวน์โหลด (.txt)',
    editButton: 'แก้ไขข้อความต้นฉบับ',
    correctionsHeading: 'การแก้ไขทางเทคนิค',
    correctionsCount: 'การแก้ไข: {n}',
    correctionsHint: 'เอาเครื่องหมายถูกของบรรทัดออกเพื่อยกเลิกการแก้ไขนั้น ข้อความที่ล้างแล้วจะอัปเดตทันที',
    correctionsNone: 'ไม่มีการแก้ไขทางเทคนิค ข้อความนี้ไม่มีอักขระที่มองไม่เห็น Markdown ที่หลงเหลือ หรือตัวติดตาม',
    moreItems: 'และอีก {n} รายการ ควบคุมด้วยช่องเลือกของกลุ่ม',
    indicesHeading: 'คำใบ้เรื่องสไตล์',
    showIndices: 'ไฮไลต์คำใบ้',
    indicesNone: 'ไม่พบสำนวนที่เป็นแบบฉบับของ AI',
    indicesNote: 'นี่เป็นเพียงคำใบ้ ไม่ใช่การตัดสิน เพราะคนก็ใช้สำนวนเหล่านี้ทุกแบบเช่นกัน ลองเรียบเรียงใหม่ในส่วนที่ไม่เหมือนสำนวนของคุณ จดจำสำนวนในภาษาฝรั่งเศส เยอรมัน อิตาลี และอังกฤษ',
    noScoreTitle: 'ทำไมไม่มีคะแนน “เขียนโดย AI”',
    noScore: 'ตัวตรวจจับ AI ผิดพลาดบ่อย โดยเฉพาะกับข้อความของคนที่เขียนด้วยภาษาที่เรียนรู้มา VellumPDF จึงไม่แสดงเปอร์เซ็นต์ และไม่สัญญาว่าจะ “ผ่าน” ตัวตรวจจับได้ เครื่องมือนี้นำร่องรอยทางเทคนิคออก และแสดงสำนวนที่ควรทบทวนให้คุณดู',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: 'ส่วนที่หลงเหลือจากอินเทอร์เฟซของแชตบอต',
      formules: 'ประโยคเปิดและปิดของแชตบอต',
      citations: 'เครื่องหมายแหล่งที่มาที่ไม่มีที่ไป',
      liens: 'ตัวติดตามในลิงก์',
      markdown: 'การจัดรูปแบบ Markdown',
      homoglyphes: 'ตัวอักษรหน้าตาเหมือนกัน (ซีริลลิก กรีก เต็มความกว้าง)',
      espaces: 'ช่องว่างพิเศษ',
      invisibles: 'อักขระที่มองไม่เห็น',
    },
    codes: {
      interface: 'บรรทัดที่อินเทอร์เฟซเพิ่มเข้ามา',
      ouverture: 'ประโยคเปิดของแชตบอต',
      cloture: 'ข้อเสนอต่อท้ายของแชตบอต',
      reference: 'เครื่องหมายแหล่งที่มาที่ไม่มีที่ไป',
      traceur: 'นำพารามิเตอร์ติดตามออกแล้ว',
      titre: 'เครื่องหมาย # ของหัวเรื่อง',
      gras: 'ดอกจันของตัวหนา (**)',
      italique: 'เครื่องหมายตัวเอียง (*)',
      code: 'แบ็กทิกของโค้ด (`)',
      'bloc-code': 'รั้วของบล็อกโค้ด (```)',
      puce: 'สัญลักษณ์ “- ” เปลี่ยนเป็น “• ”',
      'citation-bloc': 'เครื่องหมายอ้างอิง (>)',
      separateur: 'เส้นคั่น (---)',
      lien: 'ลิงก์ Markdown เขียนเป็นข้อความธรรมดา',
      homoglyphe: 'แทนที่ตัวอักษรหน้าตาเหมือนกันแล้ว',
      espace: 'ช่องว่างพิเศษเปลี่ยนเป็นช่องว่างปกติ',
      saut: 'ตัวคั่น Unicode เปลี่ยนเป็นการขึ้นบรรทัดใหม่',
      invisible: 'นำอักขระที่มองไม่เห็นออกแล้ว',
    },
    genres: {
      tournure: 'สำนวนที่พบบ่อยในผลลัพธ์ของ AI',
      tiret: 'เส้นขีดยาวที่ใช้ติดกันหลายครั้ง',
      triade: 'การไล่เรียงสามข้อ',
      emoji: 'อีโมจิที่ต้นบรรทัด',
    },
  },
  ja: {
    textLabel: 'クリーンアップするテキスト',
    textPlaceholder: 'ChatGPT、Claude、Gemini、Copilotからコピーしたテキストをここに貼り付けてください…',
    dropLabel: 'または.txt・.mdファイルをドロップ',
    dropHint: 'ファイルはブラウザーの中で読み込まれます。',
    fileLoaded: 'ファイルを読み込みました：{nom}',
    cleanButton: 'テキストをクリーンアップ',
    errorEmpty: 'テキストを貼り付けるか、.txtまたは.mdファイルをドロップしてください。',
    errorRead: 'このファイルを読み込めません。UTF-8のテキストとして保存して、もう一度お試しください。',
    resultHeading: 'クリーンアップしたテキスト',
    copyButton: 'テキストをコピー',
    copied: 'テキストをコピーしました',
    downloadButton: 'ダウンロード（.txt）',
    editButton: '元のテキストを編集',
    correctionsHeading: '技術的な修正',
    correctionsCount: '修正：{n}件',
    correctionsHint: 'チェックを外すとその修正が取り消され、クリーンアップしたテキストはすぐに更新されます。',
    correctionsNone: '技術的な修正はありません。このテキストには、不可視文字も、残ったMarkdownも、トラッカーもありません。',
    moreItems: 'ほかに{n}件。グループのチェックボックスで切り替わります。',
    indicesHeading: 'スタイルのヒント',
    showIndices: 'ヒントをハイライト',
    indicesNone: 'AIに典型的な言い回しは見つかりませんでした。',
    indicesNote: 'これはヒントであり、判定ではありません。どの言い回しも、人間が使うことがあります。自分らしくないものは言い換えてください。認識される言い回しは、フランス語、ドイツ語、イタリア語、英語のものです。',
    noScoreTitle: 'なぜ「AIが書いた」スコアがないのですか？',
    noScore: 'AI検出器は誤ることが多く、特に、学んだ言語で書く人のテキストでは顕著です。そのためVellumPDFはパーセンテージを表示せず、検出器を「突破」できるとも約束しません。このツールは技術的な痕跡を取り除き、見直すとよい言い回しをお見せします。',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: 'チャットボットの画面の名残',
      formules: 'チャットボットの冒頭と末尾の定型文',
      citations: '宛先のない出典表記',
      liens: 'リンクのトラッカー',
      markdown: 'Markdownの書式',
      homoglyphes: '見た目が似た文字（キリル文字、ギリシャ文字、全角）',
      espaces: '特殊スペース',
      invisibles: '不可視文字',
    },
    codes: {
      interface: '画面によって追加された行',
      ouverture: 'チャットボットの冒頭の定型文',
      cloture: 'チャットボットの続きの申し出',
      reference: '宛先のない出典表記',
      traceur: '追跡パラメーターを除去',
      titre: '見出しの記号（#）',
      gras: '太字のアスタリスク（**）',
      italique: '斜体の記号（*）',
      code: 'コードのバッククォート（`）',
      'bloc-code': 'コードブロックのフェンス（```）',
      puce: '「- 」の箇条書きを「• 」に変更',
      'citation-bloc': '引用の記号（>）',
      separateur: '区切り線（---）',
      lien: 'Markdownのリンクを文字に展開',
      homoglyphe: '見た目が似た文字を置換',
      espace: '特殊スペースを通常のスペースに変更',
      saut: 'Unicodeの区切り文字を改行に変更',
      invisible: '不可視文字を除去',
    },
    genres: {
      tournure: 'AIの出力に多い言い回し',
      tiret: '連続するダッシュ（—）',
      triade: '3つ並べの列挙',
      emoji: '行頭の絵文字',
    },
  },
  uk: {
    textLabel: 'Текст для очищення',
    textPlaceholder: 'Вставте сюди текст, скопійований із ChatGPT, Claude, Gemini чи Copilot…',
    dropLabel: 'Або перетягніть файл .txt чи .md',
    dropHint: 'Файл читається у Вашому браузері.',
    fileLoaded: 'Файл завантажено: {nom}',
    cleanButton: 'Очистити текст',
    errorEmpty: 'Вставте текст або перетягніть файл .txt чи .md.',
    errorRead: 'Не вдалося прочитати цей файл. Збережіть його як текст в UTF-8 і спробуйте ще раз.',
    resultHeading: 'Очищений текст',
    copyButton: 'Копіювати текст',
    copied: 'Текст скопійовано',
    downloadButton: 'Завантажити (.txt)',
    editButton: 'Змінити вихідний текст',
    correctionsHeading: 'Технічні виправлення',
    correctionsCount: 'Виправлень: {n}',
    correctionsHint: 'Зніміть прапорець із рядка, щоб скасувати виправлення: очищений текст оновиться одразу.',
    correctionsNone: 'Технічних виправлень немає: у цьому тексті немає ні невидимих символів, ні залишків Markdown, ні трекерів.',
    moreItems: 'І ще {n}: ними керує прапорець групи.',
    indicesHeading: 'Підказки щодо стилю',
    showIndices: 'Підсвічувати підказки',
    indicesNone: 'Типових для ШІ зворотів не знайдено.',
    indicesNote: 'Це підказки, а не вердикт: кожен із цих зворотів трапляється й у людей. Перефразуйте ті, що звучать не як Ви. Звороти розпізнаються французькою, німецькою, італійською й англійською.',
    noScoreTitle: 'Чому немає оцінки «написано ШІ»?',
    noScore: 'Детектори ШІ часто помиляються, особливо на текстах людей, які пишуть вивченою мовою. Тому VellumPDF не показує відсоток і не обіцяє «обійти» детектор: інструмент прибирає технічні сліди й показує звороти, які варто переглянути.',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: 'Залишки інтерфейсу чат-бота',
      formules: 'Вітальні й завершальні фрази чат-бота',
      citations: 'Осиротілі посилання на джерела',
      liens: 'Трекери в посиланнях',
      markdown: 'Форматування Markdown',
      homoglyphes: 'Літери-двійники (кирилиця, грецька, повноширинні)',
      espaces: 'Спеціальні пробіли',
      invisibles: 'Невидимі символи',
    },
    codes: {
      interface: 'Рядок, доданий інтерфейсом',
      ouverture: 'Вітальна фраза чат-бота',
      cloture: 'Пропозиція чат-бота продовжити',
      reference: 'Осиротіле посилання на джерело',
      traceur: 'Параметр відстеження прибрано',
      titre: 'Решітки заголовка (#)',
      gras: 'Зірочки напівжирного (**)',
      italique: 'Позначки курсиву (*)',
      code: 'Зворотні лапки коду (`)',
      'bloc-code': 'Межа блоку коду (```)',
      puce: 'Маркер «-» замінено на «•»',
      'citation-bloc': 'Знак цитати (>)',
      separateur: 'Розділова лінія (---)',
      lien: 'Посилання Markdown записано відкритим текстом',
      homoglyphe: 'Літеру-двійника замінено',
      espace: 'Спеціальний пробіл став звичайним',
      saut: 'Роздільник Unicode замінено переведенням рядка',
      invisible: 'Невидимий символ прибрано',
    },
    genres: {
      tournure: 'Звороти, часті в ШІ',
      tiret: 'Довгі тире підряд',
      triade: 'Переліки з трьох',
      emoji: 'Емодзі на початку рядків',
    },
  },
  ko: {
    textLabel: '정리할 텍스트',
    textPlaceholder: 'ChatGPT, Claude, Gemini, Copilot에서 복사한 텍스트를 여기에 붙여넣으세요…',
    dropLabel: '또는 .txt, .md 파일을 놓으세요',
    dropHint: '파일은 브라우저에서 읽습니다.',
    fileLoaded: '파일을 불러왔습니다: {nom}',
    cleanButton: '텍스트 정리',
    errorEmpty: '텍스트를 붙여넣거나 .txt 또는 .md 파일을 놓으세요.',
    errorRead: '이 파일을 읽을 수 없습니다. UTF-8 텍스트로 저장한 뒤 다시 시도해 주세요.',
    resultHeading: '정리한 텍스트',
    copyButton: '텍스트 복사',
    copied: '텍스트를 복사했습니다',
    downloadButton: '다운로드(.txt)',
    editButton: '원본 텍스트 수정',
    correctionsHeading: '기술적 수정',
    correctionsCount: '수정: {n}건',
    correctionsHint: '줄의 체크를 해제하면 그 수정이 취소되며, 정리한 텍스트는 즉시 갱신됩니다.',
    correctionsNone: '기술적 수정이 없습니다. 이 텍스트에는 보이지 않는 문자도, 남은 Markdown도, 추적 정보도 없습니다.',
    moreItems: '그 밖에 {n}건이 더 있으며, 그룹의 체크 상자로 조정됩니다.',
    indicesHeading: '스타일 힌트',
    showIndices: '힌트 강조',
    indicesNone: 'AI에 전형적인 표현이 발견되지 않았습니다.',
    indicesNote: '이것은 판정이 아니라 힌트입니다. 이런 표현은 모두 사람도 씁니다. 자신의 말투 같지 않은 표현은 바꿔 쓰세요. 인식하는 표현은 프랑스어, 독일어, 이탈리아어, 영어의 것입니다.',
    noScoreTitle: '왜 「AI가 작성함」 점수가 없나요?',
    noScore: 'AI 검사기는 자주 틀리며, 특히 배워서 쓰는 언어로 글을 쓰는 사람의 텍스트에서 그렇습니다. 그래서 VellumPDF는 퍼센트를 표시하지 않고 검사기를 「통과」할 수 있다고 약속하지도 않습니다. 이 도구는 기술적인 흔적을 제거하고, 다시 살펴볼 만한 표현을 보여 드립니다.',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: '챗봇 화면의 잔재',
      formules: '챗봇의 첫인사와 맺음말',
      citations: '짝이 없는 출처 표시',
      liens: '링크 속 추적 정보',
      markdown: 'Markdown 서식',
      homoglyphes: '모양이 비슷한 문자(키릴 문자, 그리스 문자, 전각)',
      espaces: '특수 공백',
      invisibles: '보이지 않는 문자',
    },
    codes: {
      interface: '화면에서 추가된 줄',
      ouverture: '챗봇의 첫인사',
      cloture: '챗봇의 후속 제안',
      reference: '짝이 없는 출처 표시',
      traceur: '추적 매개변수 제거',
      titre: '제목 표시(#)',
      gras: '굵게 표시의 별표(**)',
      italique: '기울임 표시(*)',
      code: '코드의 백틱(`)',
      'bloc-code': '코드 블록 울타리(```)',
      puce: '「- 」 글머리 기호를 「• 」로 변경',
      'citation-bloc': '인용 표시(>)',
      separateur: '구분선(---)',
      lien: 'Markdown 링크를 일반 텍스트로 풀어 씀',
      homoglyphe: '모양이 비슷한 문자를 대체',
      espace: '특수 공백을 일반 공백으로 변경',
      saut: '유니코드 구분 문자를 줄바꿈으로 변경',
      invisible: '보이지 않는 문자 제거',
    },
    genres: {
      tournure: 'AI 결과물에 흔한 표현',
      tiret: '연달아 나오는 줄표(—)',
      triade: '세 가지씩 나열하는 표현',
      emoji: '줄 앞머리의 이모지',
    },
  },
  ru: {
    textLabel: 'Текст для очистки',
    textPlaceholder: 'Вставьте сюда текст, скопированный из ChatGPT, Claude, Gemini или Copilot…',
    dropLabel: 'Или перетащите файл .txt или .md',
    dropHint: 'Файл читается в вашем браузере.',
    fileLoaded: 'Файл загружен: {nom}',
    cleanButton: 'Очистить текст',
    errorEmpty: 'Вставьте текст или перетащите файл .txt или .md.',
    errorRead: 'Не удалось прочитать этот файл. Сохраните его как текст в UTF-8 и повторите попытку.',
    resultHeading: 'Очищенный текст',
    copyButton: 'Копировать текст',
    copied: 'Текст скопирован',
    downloadButton: 'Скачать (.txt)',
    editButton: 'Изменить исходный текст',
    correctionsHeading: 'Технические исправления',
    correctionsCount: 'Исправлений: {n}',
    correctionsHint: 'Снимите флажок со строки, чтобы отменить исправление: очищенный текст обновится сразу.',
    correctionsNone: 'Технических исправлений нет: в этом тексте нет ни невидимых символов, ни остатков Markdown, ни трекеров.',
    moreItems: 'И ещё {n}: ими управляет флажок группы.',
    indicesHeading: 'Подсказки по стилю',
    showIndices: 'Подсвечивать подсказки',
    indicesNone: 'Типичных для ИИ оборотов не найдено.',
    indicesNote: 'Это подсказки, а не вердикт: каждый из этих оборотов встречается и у людей. Перефразируйте те, что звучат не как вы. Обороты распознаются во французском, немецком, итальянском и английском.',
    noScoreTitle: 'Почему нет оценки «написано ИИ»?',
    noScore: 'Детекторы ИИ часто ошибаются, особенно на текстах людей, пишущих на выученном языке. Поэтому VellumPDF не показывает процент и не обещает «обойти» детектор: инструмент убирает технические следы и показывает обороты, которые стоит пересмотреть.',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: 'Остатки интерфейса чат-бота',
      formules: 'Приветственные и заключительные фразы чат-бота',
      citations: 'Потерянные отсылки к источникам',
      liens: 'Трекеры в ссылках',
      markdown: 'Разметка Markdown',
      homoglyphes: 'Буквы-двойники (кириллица, греческий, полноширинные)',
      espaces: 'Особые пробелы',
      invisibles: 'Невидимые символы',
    },
    codes: {
      interface: 'Строка, добавленная интерфейсом',
      ouverture: 'Приветственная фраза чат-бота',
      cloture: 'Предложение чат-бота продолжить',
      reference: 'Потерянная отсылка к источнику',
      traceur: 'Параметр отслеживания удалён',
      titre: 'Решётки заголовка (#)',
      gras: 'Звёздочки полужирного (**)',
      italique: 'Маркеры курсива (*)',
      code: 'Обратные кавычки кода (`)',
      'bloc-code': 'Граница блока кода (```)',
      puce: 'Маркер «-» заменён на «•»',
      'citation-bloc': 'Знак цитаты (>)',
      separateur: 'Разделительная линия (---)',
      lien: 'Ссылка Markdown записана открытым текстом',
      homoglyphe: 'Буква-двойник заменена',
      espace: 'Особый пробел стал обычным',
      saut: 'Разделитель Unicode заменён переводом строки',
      invisible: 'Невидимый символ удалён',
    },
    genres: {
      tournure: 'Обороты, частые у ИИ',
      tiret: 'Длинные тире подряд',
      triade: 'Перечисления из трёх',
      emoji: 'Эмодзи в начале строк',
    },
  },
  zh: {
    textLabel: '待清理的文本',
    textPlaceholder: '在此粘贴从 ChatGPT、Claude、Gemini 或 Copilot 复制的文本…',
    dropLabel: '或放入 .txt 或 .md 文件',
    dropHint: '文件在您的浏览器中读取。',
    fileLoaded: '已载入文件：{nom}',
    cleanButton: '清理文本',
    errorEmpty: '请粘贴文本，或放入 .txt 或 .md 文件。',
    errorRead: '无法读取此文件。请将其保存为 UTF-8 文本后重试。',
    resultHeading: '清理后的文本',
    copyButton: '复制文本',
    copied: '文本已复制',
    downloadButton: '下载 (.txt)',
    editButton: '修改原始文本',
    correctionsHeading: '技术修正',
    correctionsCount: '修正：{n} 处',
    correctionsHint: '取消勾选某一行即可撤销该处修正：清理后的文本会立即更新。',
    correctionsNone: '没有技术修正：此文本中没有不可见字符、残留的 Markdown 或追踪参数。',
    moreItems: '另有 {n} 处，由该类别的复选框控制。',
    indicesHeading: '风格提示',
    showIndices: '高亮提示',
    indicesNone: '未发现 AI 的典型表述。',
    indicesNote: '这些只是提示，不是结论：这里的每一种表述，人类也会使用。把不像您自己说话的地方改写一下。可识别法语、德语、意大利语和英语的表述。',
    noScoreTitle: '为什么没有“由 AI 撰写”的分数？',
    noScore: 'AI 检测器经常出错，尤其是对用后天学会的语言写作的人。因此 VellumPDF 不显示任何百分比，也不承诺能“通过”检测器：这个工具会清除技术痕迹，并向您展示值得修改的表述。',
    fileSuffix: 'cleaned',
    defaultName: 'text',
    familles: {
      interface: '聊天机器人界面的残留',
      formules: '聊天机器人的开场白和结束语',
      citations: '没有着落的来源标记',
      liens: '链接中的追踪参数',
      markdown: 'Markdown 格式',
      homoglyphes: '形近字母（西里尔字母、希腊字母、全角）',
      espaces: '特殊空格',
      invisibles: '不可见字符',
    },
    codes: {
      interface: '界面添加的行',
      ouverture: '聊天机器人的开场白',
      cloture: '聊天机器人的后续邀请',
      reference: '没有着落的来源标记',
      traceur: '已移除追踪参数',
      titre: '标题的井号 (#)',
      gras: '粗体的星号 (**)',
      italique: '斜体标记 (*)',
      code: '代码的反引号 (`)',
      'bloc-code': '代码块围栏 (```)',
      puce: '“- ”项目符号已改为“• ”',
      'citation-bloc': '引用标记 (>)',
      separateur: '分隔线 (---)',
      lien: 'Markdown 链接已转为明文',
      homoglyphe: '已替换形近字母',
      espace: '特殊空格已改为普通空格',
      saut: 'Unicode 分隔符已改为换行',
      invisible: '已移除不可见字符',
    },
    genres: {
      tournure: 'AI 输出中常见的表述',
      tiret: '连续出现的破折号',
      triade: '三项并列',
      emoji: '行首的表情符号',
    },
  },
  pl: {
    textLabel: 'Tekst do wyczyszczenia',
    textPlaceholder: 'Wklej tutaj tekst skopiowany z ChatGPT, Claude, Gemini lub Copilota…',
    dropLabel: 'Albo upuść plik .txt lub .md',
    dropHint: 'Plik jest odczytywany w Twojej przeglądarce.',
    fileLoaded: 'Wczytano plik: {nom}',
    cleanButton: 'Wyczyść tekst',
    errorEmpty: 'Wklej tekst albo upuść plik .txt lub .md.',
    errorRead: 'Nie można odczytać tego pliku. Zapisz go jako tekst UTF-8 i spróbuj ponownie.',
    resultHeading: 'Wyczyszczony tekst',
    copyButton: 'Kopiuj tekst',
    copied: 'Tekst skopiowany',
    downloadButton: 'Pobierz (.txt)',
    editButton: 'Zmień tekst wyjściowy',
    correctionsHeading: 'Poprawki techniczne',
    correctionsCount: 'Poprawki: {n}',
    correctionsHint: 'Odznacz wiersz, aby cofnąć poprawkę: wyczyszczony tekst aktualizuje się natychmiast.',
    correctionsNone: 'Brak poprawek technicznych: w tym tekście nie ma niewidocznych znaków, resztek Markdown ani znaczników śledzących.',
    moreItems: 'I jeszcze {n}, ustawiane polem wyboru grupy.',
    indicesHeading: 'Wskazówki stylistyczne',
    showIndices: 'Podświetl wskazówki',
    indicesNone: 'Nie znaleziono typowych dla AI sformułowań.',
    indicesNote: 'To wskazówki, a nie werdykt: każde z tych sformułowań występuje także w tekstach pisanych przez ludzi. Przeformułuj te, które nie brzmią jak Ty. Sformułowania rozpoznawane po francusku, niemiecku, włosku i angielsku.',
    noScoreTitle: 'Dlaczego nie ma wyniku „napisane przez AI”?',
    noScore: 'Detektory AI często się mylą, zwłaszcza przy tekstach osób piszących w języku, którego się nauczyły. Dlatego VellumPDF nie pokazuje żadnego procentu i nie obiecuje „przejść” detektora: narzędzie usuwa ślady techniczne i pokazuje Ci sformułowania do ponownego przejrzenia.',
    fileSuffix: 'czysty',
    defaultName: 'tekst',
    familles: {
      interface: 'Resztki interfejsu chatbota',
      formules: 'Zdania powitalne i końcowe chatbota',
      citations: 'Osierocone odwołania do źródeł',
      liens: 'Znaczniki śledzące w linkach',
      markdown: 'Formatowanie Markdown',
      homoglyphes: 'Litery-sobowtóry (cyrylica, greka, pełna szerokość)',
      espaces: 'Spacje specjalne',
      invisibles: 'Niewidoczne znaki',
    },
    codes: {
      interface: 'Wiersz dodany przez interfejs',
      ouverture: 'Zdanie powitalne chatbota',
      cloture: 'Oferta dalszej pomocy chatbota',
      reference: 'Osierocone odwołanie do źródła',
      traceur: 'Usunięty parametr śledzący',
      titre: 'Krzyżyki nagłówka (#)',
      gras: 'Gwiazdki pogrubienia (**)',
      italique: 'Znaki kursywy (*)',
      code: 'Odwrócone apostrofy kodu (`)',
      'bloc-code': 'Ogrodzenie bloku kodu (```)',
      puce: 'Punktor „-” zamieniony na „•”',
      'citation-bloc': 'Znak cytatu (>)',
      separateur: 'Linia oddzielająca (---)',
      lien: 'Link Markdown zapisany jawnie',
      homoglyphe: 'Zastąpiona litera-sobowtór',
      espace: 'Spacja specjalna zamieniona na zwykłą',
      saut: 'Separator Unicode zamieniony na podział wiersza',
      invisible: 'Usunięty niewidoczny znak',
    },
    genres: {
      tournure: 'Sformułowania częste u AI',
      tiret: 'Pauzy jedna po drugiej',
      triade: 'Wyliczenia po trzy',
      emoji: 'Emoji na początku wiersza',
    },
  },
  tr: {
    textLabel: 'Temizlenecek metin',
    textPlaceholder: 'ChatGPT, Claude, Gemini veya Copilot’tan kopyaladığınız metni buraya yapıştırın…',
    dropLabel: 'Ya da bir .txt veya .md dosyası bırakın',
    dropHint: 'Dosya tarayıcınızda okunur.',
    fileLoaded: 'Dosya yüklendi: {nom}',
    cleanButton: 'Metni temizle',
    errorEmpty: 'Bir metin yapıştırın veya bir .txt ya da .md dosyası bırakın.',
    errorRead: 'Bu dosya okunamıyor. UTF-8 metin olarak kaydedip yeniden deneyin.',
    resultHeading: 'Temizlenen metin',
    copyButton: 'Metni kopyala',
    copied: 'Metin kopyalandı',
    downloadButton: 'İndir (.txt)',
    editButton: 'İlk metni düzenle',
    correctionsHeading: 'Teknik düzeltmeler',
    correctionsCount: 'Düzeltmeler: {n}',
    correctionsHint: 'Düzeltmeyi geri almak için satırın işaretini kaldırın: temizlenen metin hemen güncellenir.',
    correctionsNone: 'Teknik düzeltme yok: bu metinde görünmez karakter, artık Markdown işareti ya da izleyici bulunmuyor.',
    moreItems: 'Ve {n} tane daha, grubun kutusuyla yönetilir.',
    indicesHeading: 'Üslup ipuçları',
    showIndices: 'İpuçlarını vurgula',
    indicesNone: 'Yapay zekâya özgü bir kalıp bulunmadı.',
    indicesNote: 'Bunlar bir hüküm değil, ipucudur: bu kalıpların her biri insanların kaleminden de çıkar. Size benzemeyenleri yeniden ifade edin. Kalıplar Fransızca, Almanca, İtalyanca ve İngilizcede tanınır.',
    noScoreTitle: 'Neden «yapay zekâ yazdı» puanı yok?',
    noScore: 'Yapay zekâ dedektörleri sık sık yanılır, özellikle sonradan öğrenilmiş bir dilde yazan kişilerin metinlerinde. Bu yüzden VellumPDF hiçbir yüzde göstermez ve bir dedektörü «geçeceğini» vaat etmez: araç teknik izleri kaldırır ve size gözden geçirilecek kalıpları gösterir.',
    fileSuffix: 'temiz',
    defaultName: 'metin',
    familles: {
      interface: 'Sohbet robotu arayüzünden artıklar',
      formules: 'Sohbet robotunun giriş ve kapanış cümleleri',
      citations: 'Sahipsiz kaynak göndermeleri',
      liens: 'Bağlantılardaki izleyiciler',
      markdown: 'Markdown biçimlendirmesi',
      homoglyphes: 'Benzer görünümlü harfler (Kiril, Yunan, tam genişlikli)',
      espaces: 'Özel boşluklar',
      invisibles: 'Görünmez karakterler',
    },
    codes: {
      interface: 'Arayüzün eklediği satır',
      ouverture: 'Sohbet robotunun giriş cümlesi',
      cloture: 'Sohbet robotunun devam teklifi',
      reference: 'Sahipsiz kaynak göndermesi',
      traceur: 'Kaldırılan izleme parametresi',
      titre: 'Başlık diyezleri (#)',
      gras: 'Kalın yıldızları (**)',
      italique: 'İtalik işaretleri (*)',
      code: 'Kodun ters tırnakları (`)',
      'bloc-code': 'Kod bloğu çiti (```)',
      puce: '«-» madde işareti «•» oldu',
      'citation-bloc': 'Alıntı işareti (>)',
      separateur: 'Ayırıcı çizgi (---)',
      lien: 'Açık yazılan Markdown bağlantısı',
      homoglyphe: 'Değiştirilen benzer görünümlü harf',
      espace: 'Normal boşluğa çevrilen özel boşluk',
      saut: 'Satır sonuna çevrilen Unicode ayırıcı',
      invisible: 'Kaldırılan görünmez karakter',
    },
    genres: {
      tournure: 'Yapay zekâda sık görülen kalıplar',
      tiret: 'Art arda uzun çizgiler',
      triade: 'Üçlü sıralamalar',
      emoji: 'Satır başında emojiler',
    },
  },
  id: {
    textLabel: 'Teks yang akan dibersihkan',
    textPlaceholder: 'Tempel di sini teks yang disalin dari ChatGPT, Claude, Gemini, atau Copilot…',
    dropLabel: 'Atau letakkan berkas .txt atau .md',
    dropHint: 'Berkas dibaca di peramban Anda.',
    fileLoaded: 'Berkas dimuat: {nom}',
    cleanButton: 'Bersihkan teks',
    errorEmpty: 'Tempel teks atau letakkan berkas .txt atau .md.',
    errorRead: 'Berkas ini tidak dapat dibaca. Simpan sebagai teks UTF-8 lalu coba lagi.',
    resultHeading: 'Teks yang sudah dibersihkan',
    copyButton: 'Salin teks',
    copied: 'Teks disalin',
    downloadButton: 'Unduh (.txt)',
    editButton: 'Ubah teks asli',
    correctionsHeading: 'Perbaikan teknis',
    correctionsCount: 'Perbaikan: {n}',
    correctionsHint: 'Hapus centang pada satu baris untuk membatalkan perbaikan: teks yang sudah dibersihkan langsung diperbarui.',
    correctionsNone: 'Tidak ada perbaikan teknis: tidak ada karakter tak terlihat, sisa Markdown, maupun pelacak dalam teks ini.',
    moreItems: 'Dan {n} lainnya, diatur oleh kotak centang kelompok.',
    indicesHeading: 'Petunjuk gaya',
    showIndices: 'Sorot petunjuk',
    indicesNone: 'Tidak ditemukan gaya bahasa khas AI.',
    indicesNote: 'Ini petunjuk, bukan vonis: setiap gaya bahasa ini juga dipakai manusia. Susun ulang yang terdengar tidak seperti Anda. Gaya bahasa dikenali dalam bahasa Prancis, Jerman, Italia, dan Inggris.',
    noScoreTitle: 'Mengapa tidak ada skor «ditulis oleh AI»?',
    noScore: 'Detektor AI sering keliru, terutama pada teks orang yang menulis dalam bahasa yang dipelajarinya. Karena itu VellumPDF tidak menampilkan persentase dan tidak menjanjikan dapat «mengalahkan» detektor: alat ini menghapus jejak teknis dan menunjukkan gaya bahasa yang layak ditinjau ulang.',
    fileSuffix: 'bersih',
    defaultName: 'teks',
    familles: {
      interface: 'Sisa antarmuka chatbot',
      formules: 'Kalimat pembuka dan penutup chatbot',
      citations: 'Rujukan sumber yang terlepas',
      liens: 'Pelacak dalam tautan',
      markdown: 'Pemformatan Markdown',
      homoglyphes: 'Huruf serupa (Sirilik, Yunani, lebar penuh)',
      espaces: 'Spasi khusus',
      invisibles: 'Karakter tak terlihat',
    },
    codes: {
      interface: 'Baris yang ditambahkan antarmuka',
      ouverture: 'Kalimat pembuka chatbot',
      cloture: 'Tawaran lanjutan dari chatbot',
      reference: 'Rujukan sumber yang terlepas',
      traceur: 'Parameter pelacakan dihapus',
      titre: 'Tanda pagar judul (#)',
      gras: 'Tanda bintang tebal (**)',
      italique: 'Penanda miring (*)',
      code: 'Tanda petik terbalik kode (`)',
      'bloc-code': 'Pagar blok kode (```)',
      puce: 'Butir «-» menjadi «•»',
      'citation-bloc': 'Penanda kutipan (>)',
      separateur: 'Garis pemisah (---)',
      lien: 'Tautan Markdown ditulis polos',
      homoglyphe: 'Huruf serupa diganti',
      espace: 'Spasi khusus dijadikan spasi biasa',
      saut: 'Pemisah Unicode dijadikan pemisah baris',
      invisible: 'Karakter tak terlihat dihapus',
    },
    genres: {
      tournure: 'Gaya bahasa khas AI',
      tiret: 'Tanda pisah panjang berderet',
      triade: 'Daftar tiga butir',
      emoji: 'Emoji di awal baris',
    },
  },
  nl: {
    textLabel: 'Tekst om op te schonen',
    textPlaceholder: 'Plak hier de tekst die u uit ChatGPT, Claude, Gemini of Copilot hebt gekopieerd…',
    dropLabel: 'Of sleep een .txt- of .md-bestand hierheen',
    dropHint: 'Het bestand wordt in uw browser gelezen.',
    fileLoaded: 'Bestand geladen: {nom}',
    cleanButton: 'Tekst opschonen',
    errorEmpty: 'Plak een tekst of sleep een .txt- of .md-bestand hierheen.',
    errorRead: 'Dit bestand kan niet worden gelezen. Sla het op als UTF-8-tekst en probeer het opnieuw.',
    resultHeading: 'Opgeschoonde tekst',
    copyButton: 'Tekst kopiëren',
    copied: 'Tekst gekopieerd',
    downloadButton: 'Downloaden (.txt)',
    editButton: 'Oorspronkelijke tekst bewerken',
    correctionsHeading: 'Technische correcties',
    correctionsCount: 'Correcties: {n}',
    correctionsHint: 'Vink een regel uit om de correctie ongedaan te maken: de opgeschoonde tekst wordt meteen bijgewerkt.',
    correctionsNone: 'Geen technische correcties: deze tekst bevat geen onzichtbare tekens, achtergebleven Markdown of trackers.',
    moreItems: 'En nog {n}, geregeld met het vakje van de groep.',
    indicesHeading: 'Stijlaanwijzingen',
    showIndices: 'Aanwijzingen markeren',
    indicesNone: 'Geen typische AI-formuleringen gevonden.',
    indicesNote: 'Dit zijn aanwijzingen, geen oordeel: elke van deze formuleringen wordt ook door mensen gebruikt. Herformuleer de zinnen die niet bij u passen. Formuleringen herkend in het Frans, Duits, Italiaans en Engels.',
    noScoreTitle: 'Waarom geen score “door AI geschreven”?',
    noScore: 'AI-detectors vergissen zich vaak, vooral bij teksten van mensen die in een aangeleerde taal schrijven. VellumPDF toont daarom geen percentage en belooft niet een detector te “verslaan”: de tool verwijdert technische sporen en toont u formuleringen die u beter herziet.',
    fileSuffix: 'opgeschoond',
    defaultName: 'tekst',
    familles: {
      interface: 'Resten van de chatbotinterface',
      formules: 'Openings- en slotzinnen van de chatbot',
      citations: 'Losse bronverwijzingen',
      liens: 'Trackers in links',
      markdown: 'Markdown-opmaak',
      homoglyphes: 'Gelijkende letters (Cyrillisch, Grieks, volledige breedte)',
      espaces: 'Speciale spaties',
      invisibles: 'Onzichtbare tekens',
    },
    codes: {
      interface: 'Door de interface toegevoegde regel',
      ouverture: 'Openingszin van de chatbot',
      cloture: 'Vervolgaanbod van de chatbot',
      reference: 'Losse bronverwijzing',
      traceur: 'Trackingparameter verwijderd',
      titre: 'Hekjes van een kop (#)',
      gras: 'Sterretjes voor vet (**)',
      italique: 'Tekens voor cursief (*)',
      code: 'Backticks van code (`)',
      'bloc-code': 'Afsluiting van een codeblok (```)',
      puce: 'Opsommingsteken “-” omgezet in “•”',
      'citation-bloc': 'Citaatteken (>)',
      separateur: 'Scheidingslijn (---)',
      lien: 'Markdown-link uitgeschreven',
      homoglyphe: 'Gelijkende letter vervangen',
      espace: 'Speciale spatie omgezet in gewone spatie',
      saut: 'Unicode-scheidingsteken omgezet in regeleinde',
      invisible: 'Onzichtbaar teken verwijderd',
    },
    genres: {
      tournure: 'Formuleringen die vaak in AI-teksten voorkomen',
      tiret: 'Lange streepjes achter elkaar',
      triade: 'Opsommingen van drie',
      emoji: 'Emoji aan het begin van regels',
    },
  },
  vi: {
    textLabel: 'Văn bản cần làm sạch',
    textPlaceholder: 'Dán vào đây văn bản sao chép từ ChatGPT, Claude, Gemini hoặc Copilot…',
    dropLabel: 'Hoặc thả một tệp .txt hay .md',
    dropHint: 'Tệp được đọc trong trình duyệt của bạn.',
    fileLoaded: 'Đã tải tệp: {nom}',
    cleanButton: 'Làm sạch văn bản',
    errorEmpty: 'Hãy dán văn bản hoặc thả một tệp .txt hay .md.',
    errorRead: 'Không thể đọc tệp này. Hãy lưu nó dưới dạng văn bản UTF-8 rồi thử lại.',
    resultHeading: 'Văn bản đã làm sạch',
    copyButton: 'Sao chép văn bản',
    copied: 'Đã sao chép văn bản',
    downloadButton: 'Tải xuống (.txt)',
    editButton: 'Sửa văn bản gốc',
    correctionsHeading: 'Chỉnh sửa kỹ thuật',
    correctionsCount: 'Số chỉnh sửa: {n}',
    correctionsHint: 'Bỏ chọn một dòng để hoàn tác chỉnh sửa: văn bản đã làm sạch được cập nhật ngay.',
    correctionsNone: 'Không có chỉnh sửa kỹ thuật: văn bản này không có ký tự vô hình, Markdown còn sót hay mã theo dõi nào.',
    moreItems: 'Và {n} mục nữa, do hộp kiểm của nhóm điều khiển.',
    indicesHeading: 'Gợi ý văn phong',
    showIndices: 'Tô sáng các gợi ý',
    indicesNone: 'Không tìm thấy cách diễn đạt đặc trưng của AI.',
    indicesNote: 'Đây là gợi ý, không phải kết luận: con người cũng dùng mọi cách diễn đạt này. Hãy viết lại những câu nghe không giống bạn. Các cách diễn đạt được nhận diện trong tiếng Pháp, tiếng Đức, tiếng Ý và tiếng Anh.',
    noScoreTitle: 'Vì sao không có điểm «do AI viết»?',
    noScore: 'Các công cụ phát hiện AI thường sai, nhất là với văn bản của những người viết bằng một ngôn ngữ họ đã học. Vì vậy VellumPDF không hiển thị phần trăm và không hứa sẽ «qua mặt» công cụ phát hiện: công cụ loại bỏ các dấu vết kỹ thuật và cho bạn thấy những cách diễn đạt đáng xem lại.',
    fileSuffix: 'sach',
    defaultName: 'vanban',
    familles: {
      interface: 'Phần còn sót của giao diện chatbot',
      formules: 'Câu mở đầu và kết thúc của chatbot',
      citations: 'Tham chiếu nguồn bị lạc',
      liens: 'Mã theo dõi trong liên kết',
      markdown: 'Định dạng Markdown',
      homoglyphes: 'Chữ cái giống hệt (Kirin, Hy Lạp, toàn chiều rộng)',
      espaces: 'Khoảng trắng đặc biệt',
      invisibles: 'Ký tự vô hình',
    },
    codes: {
      interface: 'Dòng do giao diện thêm vào',
      ouverture: 'Câu mở đầu của chatbot',
      cloture: 'Lời đề nghị tiếp tục của chatbot',
      reference: 'Tham chiếu nguồn bị lạc',
      traceur: 'Đã bỏ tham số theo dõi',
      titre: 'Dấu thăng của tiêu đề (#)',
      gras: 'Dấu sao của chữ đậm (**)',
      italique: 'Dấu chữ nghiêng (*)',
      code: 'Dấu backtick của mã (`)',
      'bloc-code': 'Rào khối mã (```)',
      puce: 'Dấu đầu dòng «-» thành «•»',
      'citation-bloc': 'Dấu trích dẫn (>)',
      separateur: 'Đường kẻ phân cách (---)',
      lien: 'Liên kết Markdown viết thành văn bản thường',
      homoglyphe: 'Đã thay chữ cái giống hệt',
      espace: 'Khoảng trắng đặc biệt thành khoảng trắng thường',
      saut: 'Dấu phân cách Unicode thành ngắt dòng',
      invisible: 'Đã bỏ ký tự vô hình',
    },
    genres: {
      tournure: 'Cách diễn đạt thường gặp ở AI',
      tiret: 'Dấu gạch ngang dài liên tiếp',
      triade: 'Liệt kê ba mục',
      emoji: 'Emoji ở đầu dòng',
    },
  },
}

/** Lignes affichées par famille ; au-delà, la case de la famille les règle toutes. */
const LIGNES_MAX = 60

const remplir = (modele: string, valeurs: Record<string, string | number>) =>
  modele.replace(/\{(\w+)\}/g, (_, cle: string) => String(valeurs[cle] ?? ''))

/** Caractères que l'outil retire ou remplace : affichés par leur point de code. */
function special(cp: number): boolean {
  return (
    cp === 0xa0 ||
    cp === 0xad ||
    cp === 0x61c ||
    cp === 0x115f ||
    cp === 0x1160 ||
    cp === 0x180e ||
    (cp >= 0x2000 && cp <= 0x200f) ||
    (cp >= 0x2028 && cp <= 0x202f) ||
    (cp >= 0x205f && cp <= 0x206f) ||
    cp === 0x3000 ||
    cp === 0x3164 ||
    cp === 0xfeff ||
    cp === 0xffa0 ||
    cp === 0xfffc ||
    (cp >= 0xe000 && cp <= 0xf8ff) ||
    (cp >= 0xe0000 && cp <= 0xe007f)
  )
}

/** Extrait lisible d'une correction : invisibles nommés, sauts de ligne marqués, milieu coupé. */
function lisible(s: string): string {
  const rendu = [...s]
    .map((c) => {
      const cp = c.codePointAt(0)!
      if (c === '\n') return '↵'
      if (c === '\t') return '⇥'
      return special(cp) ? `⟨U+${cp.toString(16).toUpperCase().padStart(4, '0')}⟩` : c
    })
    .join('')
  return rendu.length > 90 ? `${rendu.slice(0, 60)} … ${rendu.slice(-24)}` : rendu
}

/** Case à cocher d'une famille : cochée, décochée ou partielle. */
function CaseFamille({ etat, onChange, label }: { etat: 'tout' | 'rien' | 'partiel'; onChange: () => void; label: string }) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = etat === 'partiel'
  }, [etat])
  return (
    <input
      ref={ref}
      type="checkbox"
      checked={etat === 'tout'}
      onChange={onChange}
      aria-label={label}
      className="size-4 shrink-0 cursor-pointer accent-ink-900"
    />
  )
}

export default function NettoyerTexteIa() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [source, setSource] = useState('')
  const [nomFichier, setNomFichier] = useState<string | null>(null)
  const [erreur, setErreur] = useState('')
  const [analyse, setAnalyse] = useState<{ texte: string; corrections: Correction[] } | null>(null)
  const [ignorees, setIgnorees] = useState<ReadonlySet<number>>(new Set())
  const [ouvertes, setOuvertes] = useState<ReadonlySet<Famille>>(new Set())
  const [surligner, setSurligner] = useState(true)
  const [copie, setCopie] = useState(false)

  const resultat = useMemo(
    () => (analyse ? appliquer(analyse.texte, analyse.corrections, ignorees) : ''),
    [analyse, ignorees],
  )
  const indices = useMemo(() => reperer(resultat), [resultat])

  const ajouterFichier = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setErreur('')
    try {
      setSource(await file.text())
      setNomFichier(file.name)
    } catch {
      setErreur(t.errorRead)
    }
  }

  const nettoyer = () => {
    if (!source.trim()) {
      setErreur(t.errorEmpty)
      return
    }
    setErreur('')
    const texte = normaliserFinsDeLigne(source)
    setAnalyse({ texte, corrections: analyser(texte) })
    setIgnorees(new Set())
    setOuvertes(new Set())
    setCopie(false)
  }

  const basculer = (ids: number[], garder: boolean) =>
    setIgnorees((avant) => {
      const apres = new Set(avant)
      for (const id of ids) {
        if (garder) apres.delete(id)
        else apres.add(id)
      }
      return apres
    })

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(resultat)
      window.dispatchEvent(new Event('vellum:usage'))
    } catch {
      // Presse-papiers refusé (contexte non sécurisé, ancien navigateur) :
      // copie par sélection d'une zone de texte temporaire.
      const zone = document.createElement('textarea')
      zone.value = resultat
      zone.style.position = 'fixed'
      zone.style.opacity = '0'
      document.body.appendChild(zone)
      zone.select()
      document.execCommand('copy')
      zone.remove()
    }
    setCopie(true)
    window.setTimeout(() => setCopie(false), 2500)
  }

  const telecharger = () => {
    const base = nomFichier ? baseName(nomFichier) : t.defaultName
    downloadBlob(resultat, `${base}-${t.fileSuffix}.txt`, 'text/plain;charset=utf-8')
  }

  const note = (
    <div className="flex gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3 text-xs leading-relaxed text-ink-700">
      <Info className="mt-0.5 size-4 shrink-0 text-gold-500" />
      <p>
        <span className="font-semibold text-ink-900">{t.noScoreTitle}</span> {t.noScore}
      </p>
    </div>
  )

  if (!analyse) {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-ink-900">{t.textLabel}</span>
            <textarea
              value={source}
              onChange={(e) => {
                setSource(e.target.value)
                setErreur('')
              }}
              rows={12}
              dir="auto"
              placeholder={t.textPlaceholder}
              className="rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-sm leading-relaxed text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            />
          </label>
          <FileDropzone
            compact
            accept=".txt,.md,.markdown,text/plain,text/markdown"
            onFiles={ajouterFichier}
            label={t.dropLabel}
            hint={t.dropHint}
          />
          {nomFichier && (
            <p className="flex items-center gap-2 text-xs text-ink-500">
              <FileText className="size-3.5 shrink-0 text-gold-500" />
              {remplir(t.fileLoaded, { nom: nomFichier })}
            </p>
          )}
          {erreur && <ErrorNote message={erreur} />}
          <Button onClick={nettoyer} disabled={!source.trim()} className="self-center">
            {t.cleanButton}
          </Button>
          {note}
        </div>
      </ToolShell>
    )
  }

  const retenues = analyse.corrections.filter((c) => !ignorees.has(c.id)).length
  const parFamille = FAMILLES.map((f) => ({ famille: f, liste: analyse.corrections.filter((c) => c.famille === f) })).filter(
    (g) => g.liste.length > 0,
  )
  const parGenre = (['tournure', 'tiret', 'triade', 'emoji'] as GenreIndice[])
    .map((g) => ({ genre: g, n: indices.filter((i) => i.genre === g).length }))
    .filter((g) => g.n > 0)

  // Texte nettoyé découpé autour des indices, pour les surligner.
  const morceaux: { texte: string; genre?: GenreIndice }[] = []
  {
    let curseur = 0
    for (const i of surligner ? indices : []) {
      if (i.debut > curseur) morceaux.push({ texte: resultat.slice(curseur, i.debut) })
      morceaux.push({ texte: resultat.slice(i.debut, i.fin), genre: i.genre })
      curseur = i.fin
    }
    morceaux.push({ texte: resultat.slice(curseur) })
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-6">
        <section aria-labelledby="titre-resultat" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="titre-resultat" className="text-sm font-semibold text-ink-900">
              {t.resultHeading}
            </h2>
            {indices.length > 0 && (
              <label className="flex cursor-pointer items-center gap-2 text-xs text-ink-700">
                <input
                  type="checkbox"
                  checked={surligner}
                  onChange={(e) => setSurligner(e.target.checked)}
                  className="size-4 cursor-pointer accent-ink-900"
                />
                {t.showIndices}
              </label>
            )}
          </div>
          {/* Chaque paragraphe prend le sens de sa propre écriture : un texte
              anglais collé sur la page arabe reste aligné à gauche. */}
          <div
            tabIndex={0}
            className="max-h-[32rem] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-start text-sm leading-relaxed text-ink-900 [unicode-bidi:plaintext]"
          >
            {morceaux.map((m, k) =>
              m.genre ? (
                <mark key={k} title={t.genres[m.genre]} className="rounded-sm bg-gold-300/45 text-ink-900">
                  {m.texte}
                </mark>
              ) : (
                <span key={k}>{m.texte}</span>
              ),
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button onClick={copier}>
              {copie ? <Check className="size-4" /> : <IconeCopier className="size-4" />}
              {copie ? t.copied : t.copyButton}
            </Button>
            <Button variant="ghost" onClick={telecharger}>
              <Download className="size-4" />
              {t.downloadButton}
            </Button>
            <Button variant="ghost" onClick={() => setAnalyse(null)}>
              <PencilLine className="size-4" />
              {t.editButton}
            </Button>
          </div>
        </section>

        <section aria-labelledby="titre-corrections" className="rounded-2xl border border-ink-900/8 bg-vellum-100/40 px-4 py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="titre-corrections" className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
              {t.correctionsHeading}
            </h2>
            {parFamille.length > 0 && (
              <p className="text-xs font-medium text-ink-700">{remplir(t.correctionsCount, { n: retenues })}</p>
            )}
          </div>
          {parFamille.length === 0 ? (
            <p className="mt-3 text-sm text-ink-700">{t.correctionsNone}</p>
          ) : (
            <>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">{t.correctionsHint}</p>
              <ul className="mt-3 flex flex-col divide-y divide-ink-900/8">
                {parFamille.map(({ famille, liste }) => {
                  const actives = liste.filter((c) => !ignorees.has(c.id)).length
                  const etat = actives === liste.length ? 'tout' : actives === 0 ? 'rien' : 'partiel'
                  const ouverte = ouvertes.has(famille)
                  const ids = liste.map((c) => c.id)
                  return (
                    <li key={famille} className="py-2.5">
                      <div className="flex items-center gap-3">
                        <CaseFamille
                          etat={etat}
                          label={t.familles[famille]}
                          onChange={() => basculer(ids, etat !== 'tout')}
                        />
                        <button
                          type="button"
                          aria-expanded={ouverte}
                          onClick={() =>
                            setOuvertes((avant) => {
                              const apres = new Set(avant)
                              if (apres.has(famille)) apres.delete(famille)
                              else apres.add(famille)
                              return apres
                            })
                          }
                          className="flex flex-1 cursor-pointer items-center justify-between gap-3 text-start text-sm text-ink-900"
                        >
                          <span>
                            {t.familles[famille]} <span className="text-ink-500">({liste.length})</span>
                          </span>
                          <ChevronDown className={`size-4 shrink-0 text-ink-500 transition ${ouverte ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      {ouverte && (
                        <ul className="mt-2 flex flex-col gap-1.5 ps-7">
                          {liste.slice(0, LIGNES_MAX).map((c) => (
                            <li key={c.id}>
                              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-ink-700">
                                <input
                                  type="checkbox"
                                  checked={!ignorees.has(c.id)}
                                  onChange={(e) => basculer([c.id], e.target.checked)}
                                  className="mt-0.5 size-3.5 shrink-0 cursor-pointer accent-ink-900"
                                />
                                <span className="min-w-0">
                                  <span className="font-medium text-ink-900">{t.codes[c.code]}</span>
                                  {c.detail && <span className="text-ink-500"> · {c.detail}</span>}
                                  <span dir="auto" className="mt-0.5 block break-all font-mono text-[11px] text-ink-500">
                                    {ignorees.has(c.id) ? (
                                      lisible(c.avant)
                                    ) : (
                                      <>
                                        <del className="decoration-red-700/60">{lisible(c.avant)}</del>
                                        {c.apres && <> → {lisible(c.apres)}</>}
                                      </>
                                    )}
                                  </span>
                                </span>
                              </label>
                            </li>
                          ))}
                          {liste.length > LIGNES_MAX && (
                            <li className="text-xs text-ink-500">{remplir(t.moreItems, { n: liste.length - LIGNES_MAX })}</li>
                          )}
                        </ul>
                      )}
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </section>

        <section aria-labelledby="titre-indices" className="rounded-2xl border border-ink-900/8 bg-vellum-100/40 px-4 py-4">
          <h2 id="titre-indices" className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
            {t.indicesHeading}
          </h2>
          {parGenre.length === 0 ? (
            <p className="mt-3 text-sm text-ink-700">{t.indicesNone}</p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {parGenre.map(({ genre, n }) => (
                <li key={genre} className="rounded-full bg-gold-300/45 px-3 py-1 text-xs text-ink-900">
                  {t.genres[genre]} ({n})
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs leading-relaxed text-ink-500">{t.indicesNote}</p>
        </section>

        {note}
      </div>
    </ToolShell>
  )
}
