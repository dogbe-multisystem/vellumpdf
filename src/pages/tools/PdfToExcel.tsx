import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Download, RefreshCw, Table2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, loadPdf, parsePageRanges, readFileBytes } from '../../lib/pdf'
import {
  blobCsv,
  detecterTableau,
  extrairePages,
  lignesBrutes,
  sansTexte,
  versCsv,
  versXlsx,
  type Feuille,
  type PageTexte,
  type SeparateurCsv,
} from '../../lib/office'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  SegmentedControl,
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

const tool = getTool('pdf-vers-excel')!

type Format = 'xlsx' | 'csv'

/** Nombre de rangées montrées dans l'aperçu de chaque page. */
const RANGEES_APERCU = 6

interface Copy {
  dropLabelInitial: string
  dropLabelReplace: string
  dropHint: string
  rangeLabel: string
  rangeHint: string
  rangePlaceholder: string
  rangeInvalid: string
  analyseLabel: string
  busyOpening: string
  busyPage: (n: number, total: number) => string
  formatLabel: string
  formatHint: string
  separatorLabel: string
  separatorHint: string
  separatorOptions: { value: SeparateurCsv; label: string }[]
  downloadLabel: (format: Format) => string
  restart: string
  pageTitle: (n: number) => string
  tableFound: (rangees: number, colonnes: number) => string
  noTableOnPage: string
  moreRows: (n: number) => string
  noTableTitle: string
  noTableBody: string
  rawLabel: string
  rawHint: string
  disclaimer: string
  errorNoText: string
  errorPassword: string
  errorOpen: string
  errorConvert: string
  errorNothing: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    rangeLabel: 'Pages à analyser',
    rangeHint: 'Vide = tout le document. Exemple : 1-3, 5, 8-10',
    rangePlaceholder: 'Toutes les pages',
    rangeInvalid: 'Cette plage ne correspond à aucune page du document.',
    analyseLabel: 'Détecter les tableaux',
    busyOpening: 'Lecture de votre PDF…',
    busyPage: (n, total) => `Page ${n} sur ${total}`,
    formatLabel: 'Format de sortie',
    formatHint: 'Excel garde une feuille par page ; le CSV réunit tout dans un seul fichier.',
    separatorLabel: 'Séparateur du CSV',
    separatorHint: 'Le point-virgule est celui qu’attend Excel en Suisse et en Europe.',
    separatorOptions: [
      { value: ';', label: 'Point-virgule ;' },
      { value: ',', label: 'Virgule ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Télécharger .xlsx' : 'Télécharger .csv'),
    restart: 'Recommencer',
    pageTitle: (n) => `Page ${n}`,
    tableFound: (rangees, colonnes) =>
      `${rangees} rangées × ${colonnes} colonnes détectées`,
    noTableOnPage: 'Aucun tableau détecté — texte repris ligne par ligne.',
    moreRows: (n) => `… et ${n} rangées de plus`,
    noTableTitle: 'Aucun tableau détecté dans ce document.',
    noTableBody:
      'Les colonnes se repèrent aux blancs qui se répètent d’une ligne à l’autre ; un document sans grille régulière n’en offre aucun. Vous pouvez tout de même exporter le contenu ligne par ligne, une ligne du PDF par rangée, et le remettre en colonnes dans votre tableur.',
    rawLabel: 'Inclure les pages sans tableau',
    rawHint: 'Leur texte est repris ligne par ligne, une ligne du PDF par rangée.',
    disclaimer:
      'Les tableaux sont reconstruits d’après la position des textes sur la page : les cellules fusionnées, les rangées sur deux lignes et les tableaux sans espacement régulier peuvent être mal découpés. Vérifiez le résultat avant de vous en servir.',
    errorNoText:
      'Aucun texte n’a pu être extrait de ce PDF. Il s’agit probablement d’un document scanné, composé d’images.',
    errorPassword: 'Ce PDF est protégé par mot de passe : son texte ne peut pas être extrait.',
    errorOpen: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorConvert: 'Impossible d’analyser ce PDF. Réessayez.',
    errorNothing: 'Le fichier n’a pas pu être généré : aucune donnée à exporter.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihr PDF hier ab',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    rangeLabel: 'Zu analysierende Seiten',
    rangeHint: 'Leer = ganzes Dokument. Beispiel: 1-3, 5, 8-10',
    rangePlaceholder: 'Alle Seiten',
    rangeInvalid: 'Dieser Bereich entspricht keiner Seite des Dokuments.',
    analyseLabel: 'Tabellen erkennen',
    busyOpening: 'Ihr PDF wird gelesen…',
    busyPage: (n, total) => `Seite ${n} von ${total}`,
    formatLabel: 'Ausgabeformat',
    formatHint:
      'Excel behält ein Blatt pro Seite; die CSV-Datei fasst alles in einer einzigen Datei zusammen.',
    separatorLabel: 'CSV-Trennzeichen',
    separatorHint: 'Das Semikolon erwartet Excel in der Schweiz und in Europa.',
    separatorOptions: [
      { value: ';', label: 'Semikolon ;' },
      { value: ',', label: 'Komma ,' },
    ],
    downloadLabel: (format) =>
      format === 'xlsx' ? '.xlsx herunterladen' : '.csv herunterladen',
    restart: 'Neu starten',
    pageTitle: (n) => `Seite ${n}`,
    tableFound: (rangees, colonnes) => `${rangees} Zeilen × ${colonnes} Spalten erkannt`,
    noTableOnPage: 'Keine Tabelle erkannt — Text wird Zeile für Zeile übernommen.',
    moreRows: (n) => `… und ${n} weitere Zeilen`,
    noTableTitle: 'In diesem Dokument wurde keine Tabelle erkannt.',
    noTableBody:
      'Spalten werden an den Zwischenräumen erkannt, die sich von Zeile zu Zeile wiederholen; ein Dokument ohne regelmässiges Raster bietet keine. Sie können den Inhalt dennoch Zeile für Zeile exportieren — eine PDF-Zeile pro Zeile — und ihn in Ihrer Tabellenkalkulation in Spalten aufteilen.',
    rawLabel: 'Seiten ohne Tabelle einbeziehen',
    rawHint: 'Ihr Text wird Zeile für Zeile übernommen, eine PDF-Zeile pro Zeile.',
    disclaimer:
      'Die Tabellen werden anhand der Textpositionen auf der Seite rekonstruiert: Verbundene Zellen, zweizeilige Datensätze und Tabellen ohne gleichmässige Abstände können falsch aufgeteilt werden. Prüfen Sie das Ergebnis, bevor Sie es verwenden.',
    errorNoText:
      'Aus diesem PDF konnte kein Text extrahiert werden. Es handelt sich wahrscheinlich um ein gescanntes Dokument aus Bildern.',
    errorPassword: 'Dieses PDF ist passwortgeschützt: Sein Text kann nicht extrahiert werden.',
    errorOpen:
      'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    errorConvert: 'Dieses PDF konnte nicht analysiert werden. Versuchen Sie es erneut.',
    errorNothing: 'Die Datei konnte nicht erstellt werden: keine Daten zum Exportieren.',
  },
  it: {
    dropLabelInitial: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    rangeLabel: 'Pagine da analizzare',
    rangeHint: 'Vuoto = tutto il documento. Esempio: 1-3, 5, 8-10',
    rangePlaceholder: 'Tutte le pagine',
    rangeInvalid: 'Questo intervallo non corrisponde a nessuna pagina del documento.',
    analyseLabel: 'Rileva le tabelle',
    busyOpening: 'Lettura del Suo PDF in corso…',
    busyPage: (n, total) => `Pagina ${n} di ${total}`,
    formatLabel: 'Formato di uscita',
    formatHint: 'Excel mantiene un foglio per pagina; il CSV riunisce tutto in un unico file.',
    separatorLabel: 'Separatore del CSV',
    separatorHint: 'Il punto e virgola è quello atteso da Excel in Svizzera e in Europa.',
    separatorOptions: [
      { value: ';', label: 'Punto e virgola ;' },
      { value: ',', label: 'Virgola ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Scarica .xlsx' : 'Scarica .csv'),
    restart: 'Ricominci',
    pageTitle: (n) => `Pagina ${n}`,
    tableFound: (rangees, colonnes) => `${rangees} righe × ${colonnes} colonne rilevate`,
    noTableOnPage: 'Nessuna tabella rilevata — testo ripreso riga per riga.',
    moreRows: (n) => `… e altre ${n} righe`,
    noTableTitle: 'Nessuna tabella rilevata in questo documento.',
    noTableBody:
      'Le colonne si riconoscono dagli spazi che si ripetono da una riga all’altra; un documento privo di una griglia regolare non ne offre. Può comunque esportare il contenuto riga per riga, una riga del PDF per rigo, e ridistribuirlo in colonne nel Suo foglio di calcolo.',
    rawLabel: 'Includa le pagine senza tabella',
    rawHint: 'Il loro testo è ripreso riga per riga, una riga del PDF per rigo.',
    disclaimer:
      'Le tabelle vengono ricostruite in base alla posizione dei testi sulla pagina: celle unite, righe su due livelli e tabelle senza spaziatura regolare possono essere suddivise male. Verifichi il risultato prima di utilizzarlo.',
    errorNoText:
      'Non è stato possibile estrarre testo da questo PDF. Si tratta probabilmente di un documento scansionato, composto da immagini.',
    errorPassword: 'Questo PDF è protetto da password: il suo testo non può essere estratto.',
    errorOpen: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    errorConvert: 'Impossibile analizzare questo PDF. Riprovi.',
    errorNothing: 'Non è stato possibile generare il file: nessun dato da esportare.',
  },
  en: {
    dropLabelInitial: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    rangeLabel: 'Pages to analyse',
    rangeHint: 'Empty = the whole document. Example: 1-3, 5, 8-10',
    rangePlaceholder: 'All pages',
    rangeInvalid: 'This range does not match any page in the document.',
    analyseLabel: 'Detect tables',
    busyOpening: 'Reading your PDF…',
    busyPage: (n, total) => `Page ${n} of ${total}`,
    formatLabel: 'Output format',
    formatHint: 'Excel keeps one sheet per page; CSV gathers everything into a single file.',
    separatorLabel: 'CSV separator',
    separatorHint: 'The semicolon is what Excel expects in Switzerland and Europe.',
    separatorOptions: [
      { value: ';', label: 'Semicolon ;' },
      { value: ',', label: 'Comma ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Download .xlsx' : 'Download .csv'),
    restart: 'Start over',
    pageTitle: (n) => `Page ${n}`,
    tableFound: (rangees, colonnes) => `${rangees} rows × ${colonnes} columns detected`,
    noTableOnPage: 'No table detected — text taken line by line.',
    moreRows: (n) => `… and ${n} more rows`,
    noTableTitle: 'No table was detected in this document.',
    noTableBody:
      'Columns are found from the gaps that repeat from one line to the next; a document without a regular grid offers none. You can still export the content line by line — one PDF line per row — and split it into columns in your spreadsheet.',
    rawLabel: 'Include pages with no table',
    rawHint: 'Their text is taken line by line, one PDF line per row.',
    disclaimer:
      'Tables are rebuilt from where the text sits on the page: merged cells, records spanning two lines and tables without regular spacing may be split incorrectly. Check the result before relying on it.',
    errorNoText:
      'No text could be extracted from this PDF. It’s probably a scanned document made of images.',
    errorPassword: 'This PDF is password-protected: its text cannot be extracted.',
    errorOpen: 'This file cannot be opened. Check that it is a valid PDF.',
    errorConvert: 'This PDF could not be analysed. Try again.',
    errorNothing: 'The file could not be produced: there is no data to export.',
  },
  es: {
    dropLabelInitial: 'Suelte su PDF aquí',
    dropLabelReplace: 'Sustituir el PDF',
    dropHint: 'o haga clic para buscar en sus archivos',
    rangeLabel: 'Páginas que analizar',
    rangeHint: 'Vacío = todo el documento. Ejemplo: 1-3, 5, 8-10',
    rangePlaceholder: 'Todas las páginas',
    rangeInvalid: 'Este intervalo no corresponde a ninguna página del documento.',
    analyseLabel: 'Detectar las tablas',
    busyOpening: 'Leyendo su PDF…',
    busyPage: (n, total) => `Página ${n} de ${total}`,
    formatLabel: 'Formato de salida',
    formatHint: 'Excel conserva una hoja por página; el CSV lo reúne todo en un solo archivo.',
    separatorLabel: 'Separador del CSV',
    separatorHint: 'El punto y coma es el que espera Excel en Suiza y en buena parte de Europa y América Latina.',
    separatorOptions: [
      { value: ';', label: 'Punto y coma ;' },
      { value: ',', label: 'Coma ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Descargar .xlsx' : 'Descargar .csv'),
    restart: 'Empezar de nuevo',
    pageTitle: (n) => `Página ${n}`,
    tableFound: (rangees, colonnes) =>
      `${rangees} filas × ${colonnes} columnas detectadas`,
    noTableOnPage: 'No se ha detectado ninguna tabla: texto recuperado línea por línea.',
    moreRows: (n) => `… y ${n} filas más`,
    noTableTitle: 'No se ha detectado ninguna tabla en este documento.',
    noTableBody:
      'Las columnas se reconocen por los espacios en blanco que se repiten de una línea a otra; un documento sin cuadrícula regular no ofrece ninguno. Aun así, puede exportar el contenido línea por línea, una línea del PDF por fila, y volver a ponerlo en columnas en su hoja de cálculo.',
    rawLabel: 'Incluir las páginas sin tabla',
    rawHint: 'Su texto se recupera línea por línea, una línea del PDF por fila.',
    disclaimer:
      'Las tablas se reconstruyen según la posición de los textos en la página: las celdas combinadas, las filas en dos líneas y las tablas sin espaciado regular pueden dividirse mal. Revise el resultado antes de utilizarlo.',
    errorNoText:
      'No se ha podido extraer ningún texto de este PDF. Probablemente se trata de un documento escaneado, compuesto por imágenes.',
    errorPassword: 'Este PDF está protegido con contraseña: no se puede extraer su texto.',
    errorOpen: 'No se puede abrir este archivo. Compruebe que se trata de un PDF válido.',
    errorConvert: 'No se puede analizar este PDF. Inténtelo de nuevo.',
    errorNothing: 'No se ha podido generar el archivo: no hay datos que exportar.',
  },
  pt: {
    dropLabelInitial: 'Solte o seu PDF aqui',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    rangeLabel: 'Páginas a analisar',
    rangeHint: 'Vazio = o documento inteiro. Exemplo: 1-3, 5, 8-10',
    rangePlaceholder: 'Todas as páginas',
    rangeInvalid: 'Este intervalo não corresponde a nenhuma página do documento.',
    analyseLabel: 'Detectar as tabelas',
    busyOpening: 'Lendo o seu PDF…',
    busyPage: (n, total) => `Página ${n} de ${total}`,
    formatLabel: 'Formato de saída',
    formatHint: 'O Excel mantém uma planilha por página; o CSV reúne tudo em um único arquivo.',
    separatorLabel: 'Separador do CSV',
    separatorHint: 'O ponto e vírgula é o que o Excel espera na Suíça, no Brasil, em Portugal e em boa parte da Europa.',
    separatorOptions: [
      { value: ';', label: 'Ponto e vírgula ;' },
      { value: ',', label: 'Vírgula ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Baixar .xlsx' : 'Baixar .csv'),
    restart: 'Recomeçar',
    pageTitle: (n) => `Página ${n}`,
    tableFound: (rangees, colonnes) =>
      `${rangees} linhas × ${colonnes} colunas detectadas`,
    noTableOnPage: 'Nenhuma tabela detectada — texto recuperado linha por linha.',
    moreRows: (n) => `… e mais ${n} linhas`,
    noTableTitle: 'Nenhuma tabela detectada neste documento.',
    noTableBody:
      'As colunas são reconhecidas pelos espaços em branco que se repetem de uma linha para outra; um documento sem grade regular não oferece nenhum. Mesmo assim, você pode exportar o conteúdo linha por linha, uma linha do PDF por linha da planilha, e recolocá-lo em colunas na sua planilha.',
    rawLabel: 'Incluir as páginas sem tabela',
    rawHint: 'O texto delas é recuperado linha por linha, uma linha do PDF por linha da planilha.',
    disclaimer:
      'As tabelas são reconstruídas de acordo com a posição dos textos na página: células mescladas, linhas em duas linhas e tabelas sem espaçamento regular podem ser mal divididas. Confira o resultado antes de usá-lo.',
    errorNoText:
      'Não foi possível extrair nenhum texto deste PDF. Provavelmente é um documento digitalizado, composto de imagens.',
    errorPassword: 'Este PDF está protegido por senha: o texto não pode ser extraído.',
    errorOpen: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    errorConvert: 'Não foi possível analisar este PDF. Tente novamente.',
    errorNothing: 'Não foi possível gerar o arquivo: não há dados a exportar.',
  },
  hi: {
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    rangeLabel: 'विश्लेषण करने वाले पृष्ठ',
    rangeHint: 'खाली = पूरा दस्तावेज़। उदाहरण: 1-3, 5, 8-10',
    rangePlaceholder: 'सभी पृष्ठ',
    rangeInvalid: 'यह सीमा दस्तावेज़ के किसी भी पृष्ठ से मेल नहीं खाती।',
    analyseLabel: 'तालिकाएँ पहचानें',
    busyOpening: 'आपकी PDF पढ़ी जा रही है…',
    busyPage: (n, total) => `पृष्ठ ${n} / ${total}`,
    formatLabel: 'आउटपुट फ़ॉर्मेट',
    formatHint: 'Excel में हर पृष्ठ की एक शीट रहती है; CSV सब कुछ एक ही फ़ाइल में जोड़ देता है।',
    separatorLabel: 'CSV का विभाजक',
    separatorHint: 'स्विट्ज़रलैंड और यूरोप में Excel अर्धविराम की अपेक्षा करता है।',
    separatorOptions: [
      { value: ';', label: 'अर्धविराम ;' },
      { value: ',', label: 'अल्पविराम ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? '.xlsx डाउनलोड करें' : '.csv डाउनलोड करें'),
    restart: 'फिर से शुरू करें',
    pageTitle: (n) => `पृष्ठ ${n}`,
    tableFound: (rangees, colonnes) =>
      `${rangees} पंक्तियाँ × ${colonnes} स्तंभ पहचाने गए`,
    noTableOnPage: 'कोई तालिका नहीं मिली — टेक्स्ट पंक्ति-दर-पंक्ति लिया गया।',
    moreRows: (n) => `… और ${n} पंक्तियाँ`,
    noTableTitle: 'इस दस्तावेज़ में कोई तालिका नहीं मिली।',
    noTableBody:
      'स्तंभ उन खाली जगहों से पहचाने जाते हैं जो एक पंक्ति से दूसरी में दोहराई जाती हैं; जिस दस्तावेज़ में नियमित ग्रिड नहीं है, उसमें ऐसा कुछ नहीं मिलता। फिर भी आप सामग्री को पंक्ति-दर-पंक्ति एक्सपोर्ट कर सकते हैं, PDF की हर पंक्ति एक पंक्ति बनकर, और उसे अपनी स्प्रेडशीट में स्तंभों में दोबारा बाँट सकते हैं।',
    rawLabel: 'बिना तालिका वाले पृष्ठ भी शामिल करें',
    rawHint: 'उनका टेक्स्ट पंक्ति-दर-पंक्ति लिया जाता है, PDF की हर पंक्ति एक पंक्ति।',
    disclaimer:
      'तालिकाएँ पृष्ठ पर टेक्स्ट की स्थिति से दोबारा बनाई जाती हैं: मर्ज किए गए सेल, दो पंक्तियों में फैली पंक्तियाँ और अनियमित अंतर वाली तालिकाएँ गलत बँट सकती हैं। इस्तेमाल करने से पहले नतीजा जाँच लें।',
    errorNoText:
      'इस PDF से कोई टेक्स्ट नहीं निकाला जा सका। संभवतः यह स्कैन किया हुआ दस्तावेज़ है, जो इमेज से बना है।',
    errorPassword: 'यह PDF पासवर्ड से सुरक्षित है: इसका टेक्स्ट नहीं निकाला जा सकता।',
    errorOpen: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorConvert: 'इस PDF का विश्लेषण नहीं हो सका। फिर से कोशिश करें।',
    errorNothing: 'फ़ाइल नहीं बन सकी: एक्सपोर्ट करने के लिए कोई डेटा नहीं।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    rangeLabel: 'الصفحات المراد تحليلها',
    rangeHint: 'فارغ = المستند كله. مثال: 1-3, 5, 8-10',
    rangePlaceholder: 'كل الصفحات',
    rangeInvalid: 'لا يطابق هذا النطاق أي صفحة من المستند.',
    analyseLabel: 'اكتشاف الجداول',
    busyOpening: 'جارٍ قراءة ملف PDF…',
    busyPage: (n, total) => `الصفحة ${n} من ${total}`,
    formatLabel: 'صيغة الإخراج',
    formatHint: 'يحتفظ Excel بورقة لكل صفحة؛ أما CSV فيجمع كل شيء في ملف واحد.',
    separatorLabel: 'فاصل CSV',
    separatorHint: 'الفاصلة المنقوطة هي ما يتوقعه Excel في سويسرا وأوروبا.',
    separatorOptions: [
      { value: ';', label: 'فاصلة منقوطة ;' },
      { value: ',', label: 'فاصلة ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'تنزيل .xlsx' : 'تنزيل .csv'),
    restart: 'البدء من جديد',
    pageTitle: (n) => `الصفحة ${n}`,
    tableFound: (rangees, colonnes) =>
      `اكتُشف جدول: الصفوف ${rangees} × الأعمدة ${colonnes}`,
    noTableOnPage: 'لم يُكتشف أي جدول — يُؤخذ النص سطرًا بسطر.',
    moreRows: (n) => `… وصفوف أخرى (${n})`,
    noTableTitle: 'لم يُكتشف أي جدول في هذا المستند.',
    noTableBody:
      'تُرصد الأعمدة من الفراغات التي تتكرر من سطر إلى آخر؛ والمستند الخالي من شبكة منتظمة لا يوفّر أيًّا منها. ويمكنك مع ذلك تصدير المحتوى سطرًا بسطر، بحيث يكون كل سطر من ملف PDF صفًا، ثم إعادته إلى أعمدة في برنامج الجداول الخاص بك.',
    rawLabel: 'تضمين الصفحات التي لا جداول فيها',
    rawHint: 'يؤخذ نصها سطرًا بسطر، بحيث يكون كل سطر من ملف PDF صفًا.',
    disclaimer:
      'تُعاد بناء الجداول بحسب موضع النصوص في الصفحة: قد تُقسَّم الخلايا المدمجة والصفوف الممتدة على سطرين والجداول غير المنتظمة التباعد تقسيمًا خاطئًا. تحقق من النتيجة قبل استخدامها.',
    errorNoText:
      'تعذّر استخراج أي نص من ملف PDF هذا. غالبًا ما يكون مستندًا ممسوحًا ضوئيًا، مكوّنًا من صور.',
    errorPassword: 'ملف PDF هذا محمي بكلمة مرور: لا يمكن استخراج نصه.',
    errorOpen: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    errorConvert: 'تعذّر تحليل ملف PDF هذا. أعد المحاولة.',
    errorNothing: 'تعذّر إنشاء الملف: لا توجد بيانات للتصدير.',
  },
  th: {
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    rangeLabel: 'หน้าที่ต้องการวิเคราะห์',
    rangeHint: 'เว้นว่าง = ทั้งเอกสาร ตัวอย่าง: 1-3, 5, 8-10',
    rangePlaceholder: 'ทุกหน้า',
    rangeInvalid: 'ช่วงนี้ไม่ตรงกับหน้าใดของเอกสาร',
    analyseLabel: 'ตรวจจับตาราง',
    busyOpening: 'กำลังอ่าน PDF ของคุณ…',
    busyPage: (n, total) => `หน้า ${n} จาก ${total}`,
    formatLabel: 'รูปแบบเอาต์พุต',
    formatHint: 'Excel เก็บหนึ่งชีตต่อหน้า ส่วน CSV รวมทุกอย่างไว้ในไฟล์เดียว',
    separatorLabel: 'ตัวคั่นของ CSV',
    separatorHint: 'อัฒภาคคือตัวคั่นที่ Excel ในสวิตเซอร์แลนด์และยุโรปต้องการ',
    separatorOptions: [
      { value: ';', label: 'อัฒภาค ;' },
      { value: ',', label: 'จุลภาค ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'ดาวน์โหลด .xlsx' : 'ดาวน์โหลด .csv'),
    restart: 'เริ่มใหม่',
    pageTitle: (n) => `หน้า ${n}`,
    tableFound: (rangees, colonnes) =>
      `ตรวจพบ ${rangees} แถว × ${colonnes} คอลัมน์`,
    noTableOnPage: 'ไม่พบตาราง นำข้อความมาทีละบรรทัด',
    moreRows: (n) => `… และอีก ${n} แถว`,
    noTableTitle: 'ไม่พบตารางในเอกสารนี้',
    noTableBody:
      'คอลัมน์ตรวจพบจากช่องว่างที่ซ้ำกันจากบรรทัดหนึ่งไปอีกบรรทัดหนึ่ง เอกสารที่ไม่มีตารางสม่ำเสมอจึงไม่มีคอลัมน์ให้ตรวจ คุณยังส่งออกเนื้อหาทีละบรรทัดได้ โดยหนึ่งบรรทัดของ PDF ต่อหนึ่งแถว แล้วจัดเป็นคอลัมน์ใหม่ในโปรแกรมสเปรดชีตของคุณ',
    rawLabel: 'รวมหน้าที่ไม่มีตาราง',
    rawHint: 'นำข้อความมาทีละบรรทัด โดยหนึ่งบรรทัดของ PDF ต่อหนึ่งแถว',
    disclaimer:
      'ตารางถูกสร้างขึ้นใหม่จากตำแหน่งของข้อความบนหน้า เซลล์ที่ผสาน แถวที่กินสองบรรทัด และตารางที่ไม่มีระยะห่างสม่ำเสมออาจถูกแบ่งผิด โปรดตรวจสอบผลลัพธ์ก่อนนำไปใช้',
    errorNoText:
      'ดึงข้อความจาก PDF นี้ไม่ได้ น่าจะเป็นเอกสารที่สแกนมาและประกอบด้วยรูปภาพ',
    errorPassword: 'PDF นี้ป้องกันด้วยรหัสผ่าน จึงดึงข้อความไม่ได้',
    errorOpen: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorConvert: 'วิเคราะห์ PDF นี้ไม่ได้ โปรดลองอีกครั้ง',
    errorNothing: 'สร้างไฟล์ไม่ได้ เพราะไม่มีข้อมูลให้ส่งออก',
  },
  ja: {
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    rangeLabel: '解析するページ',
    rangeHint: '空欄の場合はドキュメント全体です。例：1-3, 5, 8-10',
    rangePlaceholder: 'すべてのページ',
    rangeInvalid: 'この範囲に該当するページは、ドキュメントにありません。',
    analyseLabel: '表を検出',
    busyOpening: 'PDFを読み取っています…',
    busyPage: (n, total) => `${total}ページ中${n}ページ目`,
    formatLabel: '出力形式',
    formatHint: 'Excelでは、1ページにつき1シートになります。CSVでは、すべてが1つのファイルにまとまります。',
    separatorLabel: 'CSVの区切り文字',
    separatorHint: 'セミコロンは、スイス、ブラジル、ポルトガル、およびヨーロッパの多くの地域でExcelが想定する区切り文字です。',
    separatorOptions: [
      { value: ';', label: 'セミコロン ;' },
      { value: ',', label: 'カンマ ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? '.xlsxをダウンロード' : '.csvをダウンロード'),
    restart: 'やり直す',
    pageTitle: (n) => `${n}ページ`,
    tableFound: (rangees, colonnes) =>
      `${rangees}行 × ${colonnes}列を検出`,
    noTableOnPage: '表は検出されませんでした。テキストを1行ずつ取り出しました。',
    moreRows: (n) => `…ほか${n}行`,
    noTableTitle: 'このドキュメントでは、表が検出されませんでした。',
    noTableBody:
      '列は、行から行へ繰り返される空白によって認識されます。規則的な格子のないドキュメントでは、それができません。それでも、内容を1行ずつ書き出し（PDFの1行を表計算の1行にして）、表計算ソフトの中で列に分け直すことはできます。',
    rawLabel: '表のないページも含める',
    rawHint: 'そのテキストを1行ずつ取り出し、PDFの1行を表計算の1行にします。',
    disclaimer:
      '表は、ページ上のテキストの位置から再構成されます。結合セル、2行にまたがる行、間隔が規則的でない表は、正しく分割されないことがあります。使う前に結果を確認してください。',
    errorNoText:
      'このPDFからテキストを取り出せませんでした。画像で構成されたスキャン文書の可能性があります。',
    errorPassword: 'このPDFはパスワードで保護されているため、テキストを取り出せません。',
    errorOpen: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    errorConvert: 'このPDFを解析できませんでした。もう一度お試しください。',
    errorNothing: 'ファイルを作成できませんでした。書き出すデータがありません。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    rangeLabel: 'Сторінки для аналізу',
    rangeHint: 'Порожнє поле = весь документ. Приклад: 1-3, 5, 8-10',
    rangePlaceholder: 'Усі сторінки',
    rangeInvalid: 'Цей діапазон не відповідає жодній сторінці документа.',
    analyseLabel: 'Виявити таблиці',
    busyOpening: 'Читання Вашого PDF…',
    busyPage: (n, total) => `Сторінка ${n} із ${total}`,
    formatLabel: 'Формат виводу',
    formatHint: 'Excel зберігає один аркуш на сторінку; CSV збирає все в один файл.',
    separatorLabel: 'Роздільник CSV',
    separatorHint: 'Крапка з комою — це те, чого очікує Excel у Швейцарії, Україні та значній частині Європи.',
    separatorOptions: [
      { value: ';', label: 'Крапка з комою ;' },
      { value: ',', label: 'Кома ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Завантажити .xlsx' : 'Завантажити .csv'),
    restart: 'Почати спочатку',
    pageTitle: (n) => `Сторінка ${n}`,
    tableFound: (rangees, colonnes) =>
      `Виявлено: рядків ${rangees} × стовпців ${colonnes}`,
    noTableOnPage: 'Таблицю не виявлено: текст відновлено рядок за рядком.',
    moreRows: (n) => `… і ще рядків: ${n}`,
    noTableTitle: 'У цьому документі таблиць не виявлено.',
    noTableBody:
      'Стовпці розпізнаються за порожніми проміжками, що повторюються від рядка до рядка; документ без регулярної сітки їх не має. Втім, Ви можете експортувати вміст рядок за рядком, один рядок PDF на один рядок таблиці, і знову розкласти його на стовпці у Вашій електронній таблиці.',
    rawLabel: 'Включити сторінки без таблиці',
    rawHint: 'Їхній текст відновлюється рядок за рядком, один рядок PDF на один рядок таблиці.',
    disclaimer:
      'Таблиці відтворюються за положенням текстів на сторінці: обʼєднані комірки, рядки у два рядки та таблиці без регулярних проміжків можуть бути розділені неправильно. Перевірте результат, перш ніж його використовувати.',
    errorNoText:
      'Не вдалося витягти жодного тексту з цього PDF. Імовірно, це відсканований документ, складений із зображень.',
    errorPassword: 'Цей PDF захищено паролем: текст витягти не можна.',
    errorOpen: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    errorConvert: 'Не вдалося проаналізувати цей PDF. Спробуйте ще раз.',
    errorNothing: 'Не вдалося створити файл: немає даних для експорту.',
  },
  ko: {
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    rangeLabel: '분석할 페이지',
    rangeHint: '비워 두면 문서 전체입니다. 예: 1-3, 5, 8-10',
    rangePlaceholder: '모든 페이지',
    rangeInvalid: '이 범위에 해당하는 페이지가 문서에 없습니다.',
    analyseLabel: '표 감지',
    busyOpening: 'PDF를 읽는 중…',
    busyPage: (n, total) => `${total}페이지 중 ${n}페이지`,
    formatLabel: '출력 형식',
    formatHint: 'Excel은 페이지마다 시트 하나를 유지하고, CSV는 모든 내용을 파일 하나로 모읍니다.',
    separatorLabel: 'CSV 구분 기호',
    separatorHint: '스위스와 유럽에서 Excel이 기대하는 구분 기호는 세미콜론입니다.',
    separatorOptions: [
      { value: ';', label: '세미콜론 ;' },
      { value: ',', label: '쉼표 ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? '.xlsx 내려받기' : '.csv 내려받기'),
    restart: '다시 시작',
    pageTitle: (n) => `${n}페이지`,
    tableFound: (rangees, colonnes) =>
      `${rangees}행 × ${colonnes}열 감지됨`,
    noTableOnPage: '감지된 표가 없습니다. 텍스트를 줄 단위로 가져왔습니다.',
    moreRows: (n) => `… 그 외 ${n}행`,
    noTableTitle: '이 문서에서 표가 감지되지 않았습니다.',
    noTableBody:
      '열은 줄마다 반복되는 공백으로 인식됩니다. 규칙적인 격자가 없는 문서에서는 열을 찾을 수 없습니다. 그래도 내용을 줄 단위로, 즉 PDF의 한 줄을 시트의 한 행으로 내보낸 다음 스프레드시트에서 다시 열로 나눌 수 있습니다.',
    rawLabel: '표가 없는 페이지 포함',
    rawHint: '해당 페이지의 텍스트를 줄 단위로, PDF의 한 줄을 시트의 한 행으로 가져옵니다.',
    disclaimer:
      '표는 페이지에서 텍스트가 놓인 위치를 바탕으로 다시 구성됩니다. 병합된 셀, 두 줄에 걸친 행, 간격이 일정하지 않은 표는 잘못 나뉠 수 있습니다. 사용하기 전에 결과를 확인해 주세요.',
    errorNoText:
      '이 PDF에서 텍스트를 추출할 수 없습니다. 이미지로 이루어진 스캔 문서일 가능성이 높습니다.',
    errorPassword: '이 PDF는 비밀번호로 보호되어 있어 텍스트를 추출할 수 없습니다.',
    errorOpen: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorConvert: '이 PDF를 분석할 수 없습니다. 다시 시도해 주세요.',
    errorNothing: '파일을 만들 수 없습니다. 내보낼 데이터가 없습니다.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    rangeLabel: 'Страницы для анализа',
    rangeHint: 'Пусто = весь документ. Пример: 1-3, 5, 8-10',
    rangePlaceholder: 'Все страницы',
    rangeInvalid: 'Этот диапазон не соответствует ни одной странице документа.',
    analyseLabel: 'Найти таблицы',
    busyOpening: 'Чтение вашего PDF…',
    busyPage: (n, total) => `Страница ${n} из ${total}`,
    formatLabel: 'Формат результата',
    formatHint: 'Excel сохраняет по листу на страницу; CSV собирает всё в один файл.',
    separatorLabel: 'Разделитель CSV',
    separatorHint: 'Точка с запятой — тот разделитель, которого ждёт Excel в Швейцарии и в Европе.',
    separatorOptions: [
      { value: ';', label: 'Точка с запятой ;' },
      { value: ',', label: 'Запятая ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Скачать .xlsx' : 'Скачать .csv'),
    restart: 'Начать заново',
    pageTitle: (n) => `Страница ${n}`,
    tableFound: (rangees, colonnes) =>
      `Обнаружено: строк — ${rangees}, столбцов — ${colonnes}`,
    noTableOnPage: 'Таблица не обнаружена — текст перенесён построчно.',
    moreRows: (n) => `… и ещё строк: ${n}`,
    noTableTitle: 'В этом документе таблицы не обнаружены.',
    noTableBody:
      'Столбцы определяются по пробелам, которые повторяются от строки к строке; в документе без регулярной сетки их нет. Вы всё же можете экспортировать содержимое построчно — одна строка PDF на одну строку таблицы — и снова разбить его на столбцы в вашей электронной таблице.',
    rawLabel: 'Включить страницы без таблицы',
    rawHint: 'Их текст переносится построчно — одна строка PDF на одну строку таблицы.',
    disclaimer:
      'Таблицы восстанавливаются по положению текста на странице: объединённые ячейки, строки, занимающие две линии, и таблицы с нерегулярными интервалами могут быть разбиты неверно. Проверьте результат, прежде чем им пользоваться.',
    errorNoText:
      'Не удалось извлечь текст из этого PDF. Скорее всего, это отсканированный документ, состоящий из изображений.',
    errorPassword: 'Этот PDF защищён паролем: его текст невозможно извлечь.',
    errorOpen: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    errorConvert: 'Не удалось проанализировать этот PDF. Повторите попытку.',
    errorNothing: 'Не удалось создать файл: нет данных для экспорта.',
  },
  zh: {
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    rangeLabel: '要分析的页面',
    rangeHint: '留空表示整个文档。例如：1-3, 5, 8-10',
    rangePlaceholder: '所有页面',
    rangeInvalid: '此范围与文档中的任何页面都不对应。',
    analyseLabel: '检测表格',
    busyOpening: '正在读取您的 PDF…',
    busyPage: (n, total) => `第 ${n} 页，共 ${total} 页`,
    formatLabel: '输出格式',
    formatHint: 'Excel 每页保留一个工作表；CSV 则把所有内容合并为一个文件。',
    separatorLabel: 'CSV 分隔符',
    separatorHint: '分号是瑞士和欧洲的 Excel 所期望的分隔符。',
    separatorOptions: [
      { value: ';', label: '分号 ;' },
      { value: ',', label: '逗号 ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? '下载 .xlsx' : '下载 .csv'),
    restart: '重新开始',
    pageTitle: (n) => `第 ${n} 页`,
    tableFound: (rangees, colonnes) =>
      `检测到 ${rangees} 行 × ${colonnes} 列`,
    noTableOnPage: '没有检测到表格——文字按行逐行取用。',
    moreRows: (n) => `……还有 ${n} 行`,
    noTableTitle: '在此文档中没有检测到表格。',
    noTableBody:
      '各列是根据逐行重复出现的空白识别出来的；没有规则网格的文档，就没有这样的空白。您仍然可以逐行导出内容，PDF 的每一行对应一行，然后在您的电子表格软件中重新分列。',
    rawLabel: '包含没有表格的页面',
    rawHint: '它们的文字按行逐行取用，PDF 的每一行对应一行。',
    disclaimer:
      '表格是根据文字在页面上的位置重建的：合并单元格、跨两行的行，以及间距不规则的表格，可能会被错误地切分。使用之前，请先检查结果。',
    errorNoText:
      '无法从此 PDF 中提取任何文字。它很可能是由图片组成的扫描文档。',
    errorPassword: '此 PDF 受密码保护：无法提取其中的文字。',
    errorOpen: '无法打开此文件。请确认它是有效的 PDF。',
    errorConvert: '无法分析此 PDF。请重试。',
    errorNothing: '无法生成文件：没有可导出的数据。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    rangeLabel: 'Strony do przeanalizowania',
    rangeHint: 'Puste = cały dokument. Przykład: 1-3, 5, 8-10',
    rangePlaceholder: 'Wszystkie strony',
    rangeInvalid: 'Ten zakres nie odpowiada żadnej stronie dokumentu.',
    analyseLabel: 'Wykryj tabele',
    busyOpening: 'Odczytywanie pliku PDF…',
    busyPage: (n, total) => `Strona ${n} z ${total}`,
    formatLabel: 'Format wyjściowy',
    formatHint: 'Excel zachowuje jeden arkusz na stronę; CSV zbiera wszystko w jednym pliku.',
    separatorLabel: 'Separator CSV',
    separatorHint: 'Średnik to znak, którego Excel oczekuje w Polsce i w większości Europy.',
    separatorOptions: [
      { value: ';', label: 'Średnik ;' },
      { value: ',', label: 'Przecinek ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Pobierz .xlsx' : 'Pobierz .csv'),
    restart: 'Zacznij od nowa',
    pageTitle: (n) => `Strona ${n}`,
    tableFound: (rangees, colonnes) =>
      `wykryto ${rangees} wierszy × ${colonnes} kolumn`,
    noTableOnPage: 'Nie wykryto tabeli — tekst odzyskany wiersz po wierszu.',
    moreRows: (n) => `… i jeszcze ${n} ${n === 1 ? 'wiersz' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'wiersze' : 'wierszy'}`,
    noTableTitle: 'W tym dokumencie nie wykryto żadnej tabeli.',
    noTableBody:
      'Kolumny są rozpoznawane po pustych odstępach powtarzających się z wiersza na wiersz; dokument bez regularnej siatki żadnych nie daje. Mimo to możesz wyeksportować treść wiersz po wierszu, jeden wiersz pliku PDF na jeden wiersz arkusza, i samodzielnie rozdzielić ją na kolumny w swoim arkuszu.',
    rawLabel: 'Uwzględnij strony bez tabeli',
    rawHint: 'Ich tekst jest odzyskiwany wiersz po wierszu, jeden wiersz pliku PDF na jeden wiersz arkusza.',
    disclaimer:
      'Tabele są odtwarzane na podstawie pozycji tekstu na stronie: scalone komórki, wiersze zawijane w dwie linie i tabele bez regularnych odstępów mogą zostać źle podzielone. Sprawdź wynik przed jego użyciem.',
    errorNoText:
      'Nie udało się wyodrębnić żadnego tekstu z tego pliku PDF. To prawdopodobnie zeskanowany dokument, złożony z obrazów.',
    errorPassword: 'Ten plik PDF jest zabezpieczony hasłem: nie można wyodrębnić tekstu.',
    errorOpen: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    errorConvert: 'Nie udało się przeanalizować tego pliku PDF. Spróbuj ponownie.',
    errorNothing: 'Nie udało się utworzyć pliku: brak danych do wyeksportowania.',
  },
  tr: {
    dropLabelInitial: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    rangeLabel: 'İncelenecek sayfalar',
    rangeHint: 'Boş = belgenin tamamı. Örnek: 1-3, 5, 8-10',
    rangePlaceholder: 'Tüm sayfalar',
    rangeInvalid: 'Bu aralık belgenin hiçbir sayfasına uymuyor.',
    analyseLabel: 'Tabloları tespit et',
    busyOpening: 'PDF’iniz okunuyor…',
    busyPage: (n, total) => `${total} sayfadan ${n}.`,
    formatLabel: 'Çıktı biçimi',
    formatHint: 'Excel sayfa başına bir çalışma sayfası tutar; CSV her şeyi tek bir dosyada toplar.',
    separatorLabel: 'CSV ayırıcısı',
    separatorHint: 'Noktalı virgül, İsviçre’de ve Avrupa’nın büyük bölümünde Excel’in beklediği ayırıcıdır.',
    separatorOptions: [
      { value: ';', label: 'Noktalı virgül ;' },
      { value: ',', label: 'Virgül ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? '.xlsx indir' : '.csv indir'),
    restart: 'Yeniden başla',
    pageTitle: (n) => `Sayfa ${n}`,
    tableFound: (rangees, colonnes) =>
      `${rangees} satır × ${colonnes} sütun tespit edildi`,
    noTableOnPage: 'Tablo tespit edilmedi — metin satır satır kurtarıldı.',
    moreRows: (n) => `… ve ${n} satır daha`,
    noTableTitle: 'Bu belgede tablo tespit edilmedi.',
    noTableBody:
      'Sütunlar, bir satırdan diğerine tekrarlanan boşluklardan tanınır; düzenli bir ızgarası olmayan bir belge hiçbirini sunmaz. Yine de içeriği satır satır, PDF’in her satırı elektronik tablonun bir satırına gelecek şekilde dışa aktarabilir ve kendi tablonuzda sütunlara yeniden yerleştirebilirsiniz.',
    rawLabel: 'Tablosuz sayfaları dahil et',
    rawHint: 'Bunların metni satır satır kurtarılır, PDF’in her satırı elektronik tablonun bir satırına gelir.',
    disclaimer:
      'Tablolar, metinlerin sayfadaki konumuna göre yeniden oluşturulur: birleştirilmiş hücreler, iki satıra yayılan satırlar ve düzenli aralığı olmayan tablolar yanlış bölünebilir. Kullanmadan önce sonucu kontrol edin.',
    errorNoText:
      'Bu PDF’ten hiç metin çıkarılamadı. Muhtemelen görüntülerden oluşan, taranmış bir belge.',
    errorPassword: 'Bu PDF parola korumalı: metin çıkarılamıyor.',
    errorOpen: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    errorConvert: 'Bu PDF incelenemedi. Lütfen tekrar deneyin.',
    errorNothing: 'Dosya oluşturulamadı: dışa aktarılacak veri yok.',
  },
  id: {
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    rangeLabel: 'Halaman yang dianalisis',
    rangeHint: 'Kosong = seluruh dokumen. Contoh: 1-3, 5, 8-10',
    rangePlaceholder: 'Semua halaman',
    rangeInvalid: 'Rentang ini tidak sesuai dengan halaman mana pun dalam dokumen.',
    analyseLabel: 'Deteksi tabel',
    busyOpening: 'Membaca PDF Anda…',
    busyPage: (n, total) => `Halaman ${n} dari ${total}`,
    formatLabel: 'Format keluaran',
    formatHint: 'Excel mempertahankan satu lembar per halaman; CSV menyatukan semuanya dalam satu berkas.',
    separatorLabel: 'Pemisah CSV',
    separatorHint: 'Titik koma adalah yang diharapkan Excel di Swiss, Brasil, Portugal, dan sebagian besar Eropa.',
    separatorOptions: [
      { value: ';', label: 'Titik koma ;' },
      { value: ',', label: 'Koma ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Unduh .xlsx' : 'Unduh .csv'),
    restart: 'Mulai lagi',
    pageTitle: (n) => `Halaman ${n}`,
    tableFound: (rangees, colonnes) =>
      `${rangees} baris × ${colonnes} kolom terdeteksi`,
    noTableOnPage: 'Tidak ada tabel yang terdeteksi — teks diambil baris demi baris.',
    moreRows: (n) => `… dan ${n} baris lagi`,
    noTableTitle: 'Tidak ada tabel yang terdeteksi dalam dokumen ini.',
    noTableBody:
      'Kolom dikenali dari ruang kosong yang berulang dari satu baris ke baris lain; dokumen tanpa kisi teratur tidak menawarkan satu pun. Meski begitu, Anda dapat mengekspor isinya baris demi baris, satu baris PDF per baris lembar kerja, dan menyusunnya kembali ke dalam kolom di aplikasi lembar kerja Anda.',
    rawLabel: 'Sertakan halaman tanpa tabel',
    rawHint: 'Teksnya diambil baris demi baris, satu baris PDF per baris lembar kerja.',
    disclaimer:
      'Tabel dibangun ulang berdasarkan posisi teks pada halaman: sel yang digabung, baris dalam dua baris, dan tabel tanpa jarak teratur bisa terpotong dengan tidak tepat. Periksa hasilnya sebelum digunakan.',
    errorNoText:
      'Tidak ada teks yang dapat diekstrak dari PDF ini. Kemungkinan ini dokumen hasil pindai, terdiri dari gambar.',
    errorPassword: 'PDF ini dilindungi kata sandi: teks tidak dapat diekstrak.',
    errorOpen: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    errorConvert: 'PDF ini tidak dapat dianalisis. Coba lagi.',
    errorNothing: 'Berkas tidak dapat dihasilkan: tidak ada data untuk diekspor.',
  },
  nl: {
    dropLabelInitial: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'De PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    rangeLabel: 'Te analyseren pagina’s',
    rangeHint: 'Leeg = het hele document. Voorbeeld: 1-3, 5, 8-10',
    rangePlaceholder: 'Alle pagina’s',
    rangeInvalid: 'Dit bereik komt met geen enkele pagina van het document overeen.',
    analyseLabel: 'Tabellen detecteren',
    busyOpening: 'Uw PDF wordt gelezen…',
    busyPage: (n, total) => `Pagina ${n} van ${total}`,
    formatLabel: 'Uitvoerformaat',
    formatHint: 'Excel houdt één blad per pagina aan; CSV bundelt alles in één bestand.',
    separatorLabel: 'CSV-scheidingsteken',
    separatorHint: 'De puntkomma is wat Excel in Nederland en België verwacht.',
    separatorOptions: [
      { value: ';', label: 'Puntkomma ;' },
      { value: ',', label: 'Komma ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? '.xlsx downloaden' : '.csv downloaden'),
    restart: 'Opnieuw beginnen',
    pageTitle: (n) => `Pagina ${n}`,
    tableFound: (rangees, colonnes) =>
      `${rangees} rijen × ${colonnes} kolommen gedetecteerd`,
    noTableOnPage: 'Geen tabel gedetecteerd — tekst overgenomen regel voor regel.',
    moreRows: (n) => `… en nog ${n} rijen`,
    noTableTitle: 'Er is geen tabel gedetecteerd in dit document.',
    noTableBody:
      'Kolommen worden herkend aan de witruimtes die zich van regel tot regel herhalen; een document zonder regelmatig raster levert er geen op. U kunt de inhoud toch regel voor regel exporteren — één PDF-regel per rij — en die in uw rekenblad weer in kolommen verdelen.',
    rawLabel: 'Pagina’s zonder tabel meenemen',
    rawHint: 'Hun tekst wordt regel voor regel overgenomen, één PDF-regel per rij.',
    disclaimer:
      'De tabellen worden gereconstrueerd op basis van de positie van de tekst op de pagina: samengevoegde cellen, rijen die over twee regels lopen en tabellen zonder regelmatige tussenruimte kunnen verkeerd worden opgesplitst. Controleer het resultaat voordat u het gebruikt.',
    errorNoText:
      'Er kon geen tekst uit deze PDF worden gehaald. Waarschijnlijk gaat het om een gescand document van afbeeldingen.',
    errorPassword: 'Deze PDF is beveiligd met een wachtwoord: de tekst ervan kan niet worden gehaald.',
    errorOpen: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    errorConvert: 'Deze PDF kon niet worden geanalyseerd. Probeer het opnieuw.',
    errorNothing: 'Het bestand kon niet worden gemaakt: er zijn geen gegevens om te exporteren.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    rangeLabel: 'Trang cần phân tích',
    rangeHint: 'Để trống = toàn bộ tài liệu. Ví dụ: 1-3, 5, 8-10',
    rangePlaceholder: 'Tất cả các trang',
    rangeInvalid: 'Phạm vi này không khớp với trang nào trong tài liệu.',
    analyseLabel: 'Phát hiện bảng',
    busyOpening: 'Đang đọc tệp PDF của bạn…',
    busyPage: (n, total) => `Trang ${n} trên ${total}`,
    formatLabel: 'Định dạng đầu ra',
    formatHint: 'Excel giữ mỗi trang thành một bảng tính; CSV gộp tất cả vào một tệp duy nhất.',
    separatorLabel: 'Dấu phân cách CSV',
    separatorHint: 'Dấu chấm phẩy là dấu mà Excel dùng ở Thụy Sĩ và phần lớn châu Âu.',
    separatorOptions: [
      { value: ';', label: 'Chấm phẩy ;' },
      { value: ',', label: 'Phẩy ,' },
    ],
    downloadLabel: (format) => (format === 'xlsx' ? 'Tải xuống .xlsx' : 'Tải xuống .csv'),
    restart: 'Bắt đầu lại',
    pageTitle: (n) => `Trang ${n}`,
    tableFound: (rangees, colonnes) =>
      `Đã phát hiện ${rangees} hàng × ${colonnes} cột`,
    noTableOnPage: 'Không phát hiện bảng nào — văn bản được lấy lại theo từng dòng.',
    moreRows: (n) => `… và ${n} hàng khác`,
    noTableTitle: 'Không phát hiện bảng nào trong tài liệu này.',
    noTableBody:
      'Các cột được nhận diện qua khoảng trắng lặp lại từ dòng này sang dòng khác; một tài liệu không có lưới đều đặn sẽ không cho ra bảng nào. Bạn vẫn có thể xuất nội dung theo từng dòng, mỗi dòng của PDF thành một hàng, rồi sắp lại thành cột trong bảng tính của mình.',
    rawLabel: 'Bao gồm các trang không có bảng',
    rawHint: 'Văn bản của các trang này được lấy lại theo từng dòng, mỗi dòng của PDF thành một hàng.',
    disclaimer:
      'Các bảng được dựng lại dựa trên vị trí văn bản trên trang: ô gộp, hàng trải trên hai dòng và bảng không có khoảng cách đều đặn có thể bị tách sai. Hãy kiểm tra kết quả trước khi sử dụng.',
    errorNoText:
      'Không thể trích xuất văn bản nào từ tệp PDF này. Có lẽ đây là tài liệu đã quét, gồm toàn hình ảnh.',
    errorPassword: 'Tệp PDF này được bảo vệ bằng mật khẩu: không thể trích xuất văn bản.',
    errorOpen: 'Không thể mở tệp này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorConvert: 'Không thể phân tích tệp PDF này. Hãy thử lại.',
    errorNothing: 'Không thể tạo tệp: không có dữ liệu để xuất.',
  },
}

interface PageAnalysee {
  /** Numéro de page affiché à l'utilisateur (1-based). */
  numero: number
  /** Rangées reconstruites, ou `null` si aucun tableau n'a été reconnu. */
  tableau: string[][] | null
  /** Repli : le texte de la page, une ligne par rangée. */
  brut: string[][]
}

function estProtege(e: unknown): boolean {
  const nom = e instanceof Error ? e.name : ''
  const message = e instanceof Error ? e.message : ''
  return nom === 'PasswordException' || /password|encrypt/i.test(message)
}

export default function PdfToExcel() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [range, setRange] = useState('')
  const [progress, setProgress] = useState('')
  const [analyse, setAnalyse] = useState<PageAnalysee[] | null>(null)
  const [format, setFormat] = useState<Format>('xlsx')
  const [separateur, setSeparateur] = useState<SeparateurCsv>(';')
  const [exportBrut, setExportBrut] = useState(false)

  const trimmedRange = range.trim()
  const targetIndices = trimmedRange
    ? parsePageRanges(trimmedRange, pageCount)
    : Array.from({ length: pageCount }, (_, i) => i)
  const rangeInvalid = trimmedRange.length > 0 && targetIndices.length === 0

  const aucunTableau = analyse !== null && analyse.every((p) => p.tableau === null)
  const tableauxPartiels = analyse !== null && !aucunTableau && analyse.some((p) => p.tableau === null)

  /** Feuilles réellement exportées, selon la détection et le repli demandé. */
  const feuilles: Feuille[] = useMemo(() => {
    if (!analyse) return []
    return analyse
      .map((page) => ({
        nom: t.pageTitle(page.numero),
        rangees: page.tableau ?? (exportBrut || aucunTableau ? page.brut : []),
      }))
      .filter((f) => f.rangees.length > 0)
  }, [analyse, exportBrut, aucunTableau, t])

  const handleFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    setAnalyse(null)
    try {
      const raw = await readFileBytes(f)
      const count = (await loadPdf(raw)).getPageCount()
      setBytes(raw)
      setFileMeta({ name: f.name, size: f.size })
      setPageCount(count)
      setRange('')
      setExportBrut(false)
      setState('ready')
    } catch (e) {
      setError(estProtege(e) ? t.errorPassword : t.errorOpen)
      setState('idle')
    }
  }

  const reset = () => {
    setBytes(null)
    setFileMeta(null)
    setPageCount(0)
    setRange('')
    setProgress('')
    setAnalyse(null)
    setExportBrut(false)
    setError('')
    setState('idle')
  }

  const analyser = async () => {
    if (!bytes || targetIndices.length === 0) return
    setState('working')
    setError('')
    setProgress(t.busyOpening)
    try {
      const pages: PageTexte[] = await extrairePages(bytes, {
        pages: targetIndices,
        onPage: (fait, total) => setProgress(t.busyPage(fait, total)),
      })

      if (sansTexte(pages)) {
        setError(t.errorNoText)
        setState('ready')
        return
      }

      setAnalyse(
        pages.map((page) => ({
          numero: page.index + 1,
          tableau: detecterTableau(page),
          brut: lignesBrutes(page),
        })),
      )
      setState('done')
    } catch (e) {
      setError(estProtege(e) ? t.errorPassword : t.errorConvert)
      setState('ready')
    }
  }

  const telecharger = async () => {
    if (!fileMeta || feuilles.length === 0) {
      setError(t.errorNothing)
      return
    }
    setError('')
    const nom = baseName(fileMeta.name)
    if (format === 'csv') {
      downloadBlob(blobCsv(versCsv(feuilles, separateur)), `${nom}.csv`, 'text/csv;charset=utf-8')
      return
    }
    const blob = await versXlsx(feuilles)
    downloadBlob(
      blob,
      `${nom}.xlsx`,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    )
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progress || t.busyOpening} />
      </ToolShell>
    )
  }

  if (state === 'done' && analyse) {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          {aucunTableau && (
            <div className="rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-5">
              <p className="font-display text-base font-semibold text-ink-900">
                {t.noTableTitle}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{t.noTableBody}</p>
            </div>
          )}

          <div className="flex flex-col gap-4">
            {analyse.map((page) => {
              const rangees = page.tableau ?? page.brut
              const apercu = rangees.slice(0, RANGEES_APERCU)
              const reste = rangees.length - apercu.length
              return (
                <div
                  key={page.numero}
                  className="overflow-hidden rounded-2xl border border-ink-900/10 bg-white"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-900/8 bg-vellum-100/60 px-4 py-2.5">
                    <span className="text-sm font-semibold text-ink-900">
                      {t.pageTitle(page.numero)}
                    </span>
                    <span className="text-xs text-ink-500">
                      {page.tableau
                        ? t.tableFound(page.tableau.length, page.tableau[0]?.length ?? 0)
                        : t.noTableOnPage}
                    </span>
                  </div>
                  <div className="max-h-64 overflow-auto">
                    <table className="w-full border-collapse text-xs">
                      <tbody>
                        {apercu.map((rangee, i) => (
                          <tr key={i} className="border-b border-ink-900/5 last:border-b-0">
                            {rangee.map((cellule, j) => (
                              <td
                                key={j}
                                className="max-w-[16rem] truncate px-3 py-1.5 align-top text-ink-800"
                                title={cellule}
                              >
                                {cellule}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {reste > 0 && (
                    <p className="border-t border-ink-900/8 px-4 py-2 text-xs text-ink-500">
                      {t.moreRows(reste)}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
            <OptionRow label={t.formatLabel} hint={t.formatHint}>
              <SegmentedControl
                value={format}
                onChange={setFormat}
                options={[
                  { value: 'xlsx' as Format, label: 'Excel .xlsx' },
                  { value: 'csv' as Format, label: 'CSV' },
                ]}
              />
            </OptionRow>
            {format === 'csv' && (
              <OptionRow label={t.separatorLabel} hint={t.separatorHint}>
                <SegmentedControl
                  value={separateur}
                  onChange={setSeparateur}
                  options={t.separatorOptions}
                />
              </OptionRow>
            )}
            {tableauxPartiels && (
              <OptionRow label={t.rawLabel} hint={t.rawHint}>
                <input
                  type="checkbox"
                  checked={exportBrut}
                  onChange={(e) => setExportBrut(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            )}
          </div>

          <p className="text-xs leading-relaxed text-ink-500">{t.disclaimer}</p>

          {error && <ErrorNote message={error} />}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="gold" onClick={telecharger} disabled={feuilles.length === 0}>
              <Download className="size-4" />
              {t.downloadLabel(format)}
            </Button>
            <button
              onClick={reset}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-ink-500 transition hover:text-ink-900"
            >
              <RefreshCw className="size-4" />
              {t.restart}
            </button>
          </div>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={handleFile}
          label={fileMeta ? t.dropLabelReplace : t.dropLabelInitial}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && (
          <>
            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <OptionRow label={t.rangeLabel} hint={t.rangeHint}>
                <TextField
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                  placeholder={t.rangePlaceholder}
                  className="w-56"
                />
              </OptionRow>
            </div>

            {rangeInvalid && <ErrorNote message={t.rangeInvalid} />}

            <p className="text-xs leading-relaxed text-ink-500">{t.disclaimer}</p>

            <Button
              onClick={analyser}
              disabled={targetIndices.length === 0}
              className="bouton-final self-center"
            >
              <Table2 className="size-4" />
              {t.analyseLabel}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
