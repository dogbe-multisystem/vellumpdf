import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FileSearch, FolderOpen, Loader2, Search, Trash2, X } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import {
  calculerStatistiques,
  effacerArmoire,
  extrairePagesTexte,
  indexerFichier,
  ouvrirArmoire,
  rechercher,
  rechercherDansPages,
  statistiques,
  type FichierIndexe,
  type PageIndexee,
  type ResultatRecherche,
  type StatistiquesArmoire,
} from '../../lib/armoire'
import { closePdfJsDoc, formatBytes, openPdfJsDoc, renderPageToCanvas } from '../../lib/pdf'
import { marquerDepot } from '../../lib/temoin'
import { ToolShell } from '../../components/ToolShell'
import { Button } from '../../components/ui'

/**
 * Pluriel arabe (1 ; 2 ; 3 à 10 ; 11 et plus ; 0 au singulier) : renvoie
 * l'expression complète, nombre compris.
 */
function formaAr(n: number, un: string, deux: string, peu: string, beaucoup: string): string {
  if (n === 1) return un
  if (n === 2) return deux
  if (n >= 3 && n <= 10) return `${n} ${peu}`
  if (n === 0) return `0 ${beaucoup.replace(/ً[ا]?$/, '')}`
  return `${n} ${beaucoup}`
}

const tool = getTool('rechercher')!

interface Progression {
  fichier: string
  indexFichier: number
  totalFichiers: number
  page: number
  totalPages: number
}

interface Resume {
  nbOk: number
  nbDejaIndexe: number
  nbIgnoresNonPdf: number
  nbPagesSansTexte: number
  erreurs: { nom: string; type: 'chiffre' | 'invalide' }[]
  annule: boolean
}

interface Copy {
  dropTitle: string
  dropHint: string
  folderButton: string
  filesButton: string
  dragActive: string
  cancelButton: string
  indexingProgress: (indexFichier: number, totalFichiers: number, fichier: string) => string
  indexingPage: (page: number, total: number) => string
  summaryOk: (n: number) => string
  summaryAlready: (n: number) => string
  summaryIgnoredNonPdf: (n: number) => string
  summaryErrors: (n: number) => string
  summaryCancelled: string
  errorEncrypted: (nom: string) => string
  errorInvalid: (nom: string) => string
  pagesWithoutText: (n: number) => string
  ocrLinkLabel: string
  searchPlaceholder: string
  searchHintMinChars: string
  noResults: string
  resultsCount: (n: number) => string
  resultFileLabel: (nom: string, page: number) => string
  occurrencesLabel: (n: number) => string
  previewButton: string
  previewLoading: string
  previewUnavailable: string
  closePreview: string
  statsHeading: string
  statsFiles: (n: number) => string
  statsPages: (n: number) => string
  statsSize: (taille: string) => string
  statsLastIndexed: (date: string) => string
  statsNever: string
  clearButton: string
  clearConfirmQuestion: string
  clearConfirmYes: string
  clearConfirmNo: string
  honestyLine: string
  sessionModeWarning: string
  intro: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropTitle: 'Déposez vos PDF ici',
    dropHint: 'ou glissez plusieurs fichiers à la fois',
    folderButton: 'Choisir un dossier',
    filesButton: 'Choisir des fichiers PDF',
    dragActive: 'Déposez pour indexer',
    cancelButton: 'Annuler l’indexation',
    indexingProgress: (i, total, fichier) => `Fichier ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `page ${page} / ${total}`,
    summaryOk: (n) => `${n} fichier${n > 1 ? 's' : ''} indexé${n > 1 ? 's' : ''}`,
    summaryAlready: (n) => `${n} déjà présent${n > 1 ? 's' : ''} dans l’index`,
    summaryIgnoredNonPdf: (n) => `${n} fichier${n > 1 ? 's' : ''} ignoré${n > 1 ? 's' : ''} (pas un PDF)`,
    summaryErrors: (n) => `${n} en échec`,
    summaryCancelled: 'Indexation interrompue — les fichiers déjà traités restent dans l’index.',
    errorEncrypted: (nom) => `${nom} : protégé par mot de passe, non indexé.`,
    errorInvalid: (nom) => `${nom} : illisible, non indexé.`,
    pagesWithoutText: (n) =>
      `${n} page${n > 1 ? 's' : ''} sans texte, non cherchable${n > 1 ? 's' : ''} — passez-les par l’outil de`,
    ocrLinkLabel: 'reconnaissance de texte',
    searchPlaceholder: 'Un nom, un montant, une date…',
    searchHintMinChars: 'Tapez au moins deux caractères pour lancer la recherche.',
    noResults: 'Aucun résultat pour cette recherche.',
    resultsCount: (n) => `${n} résultat${n > 1 ? 's' : ''}`,
    resultFileLabel: (nom, page) => `${nom} — page ${page}`,
    occurrencesLabel: (n) => `${n} occurrence${n > 1 ? 's' : ''}`,
    previewButton: 'Aperçu',
    previewLoading: 'Génération de l’aperçu…',
    previewUnavailable:
      'Ce fichier doit être redéposé pour afficher l’aperçu : l’index garde le texte, jamais le fichier lui-même.',
    closePreview: 'Fermer l’aperçu',
    statsHeading: 'Votre armoire',
    statsFiles: (n) => `${n} fichier${n > 1 ? 's' : ''}`,
    statsPages: (n) => `${n} page${n > 1 ? 's' : ''} indexée${n > 1 ? 's' : ''}`,
    statsSize: (taille) => `${taille} environ`,
    statsLastIndexed: (date) => `Dernière indexation : ${date}`,
    statsNever: 'Aucun index pour l’instant.',
    clearButton: 'Effacer l’index',
    clearConfirmQuestion:
      'Effacer tout l’index ? Vos PDF ne sont pas touchés, seul leur texte indexé disparaît.',
    clearConfirmYes: 'Oui, effacer',
    clearConfirmNo: 'Annuler',
    honestyLine:
      'L’index reste dans ce navigateur, sur cet appareil, jusqu’à ce que vous l’effaciez. Rien n’est envoyé.',
    sessionModeWarning:
      'IndexedDB est bloqué dans ce navigateur (navigation privée, par exemple) : l’armoire fonctionne quand même, mais rien n’est conservé après la fermeture de cet onglet.',
    intro:
      'Déposez un dossier entier de PDF : VellumPDF lit le texte de chaque page et le range dans un index sur cet appareil, puis vous cherchez un nom, un montant ou une date dans tous les documents à la fois.',
  },
  de: {
    dropTitle: 'PDF hier ablegen',
    dropHint: 'oder mehrere Dateien gleichzeitig ziehen',
    folderButton: 'Ordner auswählen',
    filesButton: 'PDF-Dateien auswählen',
    dragActive: 'Loslassen zum Indexieren',
    cancelButton: 'Indexierung abbrechen',
    indexingProgress: (i, total, fichier) => `Datei ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `Seite ${page} / ${total}`,
    summaryOk: (n) => `${n} Datei${n > 1 ? 'en' : ''} indexiert`,
    summaryAlready: (n) => `${n} bereits im Index`,
    summaryIgnoredNonPdf: (n) => `${n} Datei${n > 1 ? 'en' : ''} übersprungen (kein PDF)`,
    summaryErrors: (n) => `${n} fehlgeschlagen`,
    summaryCancelled: 'Indexierung abgebrochen — bereits verarbeitete Dateien bleiben im Index.',
    errorEncrypted: (nom) => `${nom}: passwortgeschützt, nicht indexiert.`,
    errorInvalid: (nom) => `${nom}: nicht lesbar, nicht indexiert.`,
    pagesWithoutText: (n) =>
      `${n} Seite${n > 1 ? 'n' : ''} ohne Text, nicht durchsuchbar — nutzen Sie dafür die`,
    ocrLinkLabel: 'Texterkennung',
    searchPlaceholder: 'Ein Name, ein Betrag, ein Datum…',
    searchHintMinChars: 'Geben Sie mindestens zwei Zeichen ein, um zu suchen.',
    noResults: 'Kein Ergebnis für diese Suche.',
    resultsCount: (n) => `${n} Ergebnis${n > 1 ? 'se' : ''}`,
    resultFileLabel: (nom, page) => `${nom} — Seite ${page}`,
    occurrencesLabel: (n) => `${n} Fund${n > 1 ? 'e' : ''}`,
    previewButton: 'Vorschau',
    previewLoading: 'Vorschau wird erstellt…',
    previewUnavailable:
      'Diese Datei muss erneut abgelegt werden, um eine Vorschau zu zeigen: Der Index behält den Text, nie die Datei selbst.',
    closePreview: 'Vorschau schliessen',
    statsHeading: 'Ihre Aktenablage',
    statsFiles: (n) => `${n} Datei${n > 1 ? 'en' : ''}`,
    statsPages: (n) => `${n} indexierte Seite${n > 1 ? 'n' : ''}`,
    statsSize: (taille) => `etwa ${taille}`,
    statsLastIndexed: (date) => `Letzte Indexierung: ${date}`,
    statsNever: 'Noch kein Index vorhanden.',
    clearButton: 'Index löschen',
    clearConfirmQuestion:
      'Den gesamten Index löschen? Ihre PDF-Dateien bleiben unberührt, nur ihr indexierter Text verschwindet.',
    clearConfirmYes: 'Ja, löschen',
    clearConfirmNo: 'Abbrechen',
    honestyLine:
      'Der Index bleibt in diesem Browser, auf diesem Gerät, bis Sie ihn löschen. Es wird nichts gesendet.',
    sessionModeWarning:
      'IndexedDB ist in diesem Browser blockiert (z. B. privates Fenster): Die Aktenablage funktioniert trotzdem, aber nach dem Schliessen dieses Tabs bleibt nichts erhalten.',
    intro:
      'Legen Sie einen ganzen Ordner mit PDF-Dateien ab: VellumPDF liest den Text jeder Seite und legt ihn in einem Index auf diesem Gerät ab. Danach suchen Sie einen Namen, einen Betrag oder ein Datum in allen Dokumenten gleichzeitig.',
  },
  it: {
    dropTitle: 'Trascini qui i Suoi PDF',
    dropHint: 'oppure trascini più file alla volta',
    folderButton: 'Scelga una cartella',
    filesButton: 'Scelga i file PDF',
    dragActive: 'Rilasci per indicizzare',
    cancelButton: 'Annulli l’indicizzazione',
    indexingProgress: (i, total, fichier) => `File ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `pagina ${page} / ${total}`,
    summaryOk: (n) => `${n} file indicizzat${n > 1 ? 'i' : 'o'}`,
    summaryAlready: (n) => `${n} già presente${n > 1 ? 'i' : ''} nell’indice`,
    summaryIgnoredNonPdf: (n) => `${n} file ignorat${n > 1 ? 'i' : 'o'} (non è un PDF)`,
    summaryErrors: (n) => `${n} non riuscit${n > 1 ? 'i' : 'o'}`,
    summaryCancelled: 'Indicizzazione interrotta — i file già elaborati restano nell’indice.',
    errorEncrypted: (nom) => `${nom}: protetto da password, non indicizzato.`,
    errorInvalid: (nom) => `${nom}: illeggibile, non indicizzato.`,
    pagesWithoutText: (n) =>
      `${n} pagin${n > 1 ? 'e' : 'a'} senza testo, non cercabil${n > 1 ? 'i' : 'e'} — le passi con lo strumento di`,
    ocrLinkLabel: 'riconoscimento del testo',
    searchPlaceholder: 'Un nome, un importo, una data…',
    searchHintMinChars: 'Digiti almeno due caratteri per avviare la ricerca.',
    noResults: 'Nessun risultato per questa ricerca.',
    resultsCount: (n) => `${n} risultat${n > 1 ? 'i' : 'o'}`,
    resultFileLabel: (nom, page) => `${nom} — pagina ${page}`,
    occurrencesLabel: (n) => `${n} occorrenz${n > 1 ? 'e' : 'a'}`,
    previewButton: 'Anteprima',
    previewLoading: 'Generazione dell’anteprima…',
    previewUnavailable:
      'Questo file deve essere ridepositato per mostrare l’anteprima: l’indice conserva il testo, mai il file stesso.',
    closePreview: 'Chiuda l’anteprima',
    statsHeading: 'La Sua armadio di PDF',
    statsFiles: (n) => `${n} file`,
    statsPages: (n) => `${n} pagin${n > 1 ? 'e' : 'a'} indicizzat${n > 1 ? 'e' : 'a'}`,
    statsSize: (taille) => `circa ${taille}`,
    statsLastIndexed: (date) => `Ultima indicizzazione: ${date}`,
    statsNever: 'Nessun indice per ora.',
    clearButton: 'Cancelli l’indice',
    clearConfirmQuestion:
      'Cancellare tutto l’indice? I Suoi PDF non vengono toccati, scompare solo il testo indicizzato.',
    clearConfirmYes: 'Sì, cancelli',
    clearConfirmNo: 'Annulli',
    honestyLine:
      'L’indice resta in questo browser, su questo dispositivo, finché non lo cancella. Nulla viene inviato.',
    sessionModeWarning:
      'IndexedDB è bloccato in questo browser (ad esempio in navigazione privata): l’armadio funziona comunque, ma nulla resta dopo la chiusura di questa scheda.',
    intro:
      'Depositi un’intera cartella di PDF: VellumPDF legge il testo di ogni pagina e lo colloca in un indice su questo dispositivo; poi cerchi un nome, un importo o una data in tutti i documenti insieme.',
  },
  en: {
    dropTitle: 'Drop your PDFs here',
    dropHint: 'or drag many files at once',
    folderButton: 'Choose a folder',
    filesButton: 'Choose PDF files',
    dragActive: 'Drop to index',
    cancelButton: 'Cancel indexing',
    indexingProgress: (i, total, fichier) => `File ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `page ${page} / ${total}`,
    summaryOk: (n) => `${n} file${n > 1 ? 's' : ''} indexed`,
    summaryAlready: (n) => `${n} already in the index`,
    summaryIgnoredNonPdf: (n) => `${n} file${n > 1 ? 's' : ''} skipped (not a PDF)`,
    summaryErrors: (n) => `${n} failed`,
    summaryCancelled: 'Indexing stopped — files already processed stay in the index.',
    errorEncrypted: (nom) => `${nom}: password-protected, not indexed.`,
    errorInvalid: (nom) => `${nom}: unreadable, not indexed.`,
    pagesWithoutText: (n) =>
      `${n} page${n > 1 ? 's' : ''} with no text, not searchable — run ${n > 1 ? 'them' : 'it'} through the`,
    ocrLinkLabel: 'text recognition tool',
    searchPlaceholder: 'A name, an amount, a date…',
    searchHintMinChars: 'Type at least two characters to search.',
    noResults: 'No result for this search.',
    resultsCount: (n) => `${n} result${n > 1 ? 's' : ''}`,
    resultFileLabel: (nom, page) => `${nom} — page ${page}`,
    occurrencesLabel: (n) => `${n} match${n > 1 ? 'es' : ''}`,
    previewButton: 'Preview',
    previewLoading: 'Building preview…',
    previewUnavailable:
      'This file needs to be dropped again to show a preview: the index keeps the text, never the file itself.',
    closePreview: 'Close preview',
    statsHeading: 'Your cabinet',
    statsFiles: (n) => `${n} file${n > 1 ? 's' : ''}`,
    statsPages: (n) => `${n} page${n > 1 ? 's' : ''} indexed`,
    statsSize: (taille) => `about ${taille}`,
    statsLastIndexed: (date) => `Last indexed: ${date}`,
    statsNever: 'No index yet.',
    clearButton: 'Clear the index',
    clearConfirmQuestion:
      'Clear the whole index? Your PDFs are untouched — only their indexed text disappears.',
    clearConfirmYes: 'Yes, clear it',
    clearConfirmNo: 'Cancel',
    honestyLine:
      'The index stays in this browser, on this device, until you clear it. Nothing is ever sent.',
    sessionModeWarning:
      'IndexedDB is blocked in this browser (private browsing, for instance): the cabinet still works, but nothing survives closing this tab.',
    intro:
      'Drop a whole folder of PDFs: VellumPDF reads the text of every page and files it into an index on this device, then you search a name, an amount or a date across every document at once.',
  },
  es: {
    dropTitle: 'Suelte aquí sus PDF',
    dropHint: 'o arrastre varios archivos a la vez',
    folderButton: 'Elegir una carpeta',
    filesButton: 'Elegir archivos PDF',
    dragActive: 'Suelte para indexar',
    cancelButton: 'Cancelar la indexación',
    indexingProgress: (i, total, fichier) => `Archivo ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `página ${page} / ${total}`,
    summaryOk: (n) => `${n} archivo${n !== 1 ? 's' : ''} indexado${n !== 1 ? 's' : ''}`,
    summaryAlready: (n) => `${n} ya presente${n !== 1 ? 's' : ''} en el índice`,
    summaryIgnoredNonPdf: (n) => `${n} archivo${n !== 1 ? 's' : ''} ignorado${n !== 1 ? 's' : ''} (no es un PDF)`,
    summaryErrors: (n) => `${n} con errores`,
    summaryCancelled: 'Indexación interrumpida — los archivos ya procesados permanecen en el índice.',
    errorEncrypted: (nom) => `${nom}: protegido por contraseña, no indexado.`,
    errorInvalid: (nom) => `${nom}: ilegible, no indexado.`,
    pagesWithoutText: (n) =>
      `${n} página${n !== 1 ? 's' : ''} sin texto, no localizable${n !== 1 ? 's' : ''} — páselas por la herramienta de`,
    ocrLinkLabel: 'reconocimiento de texto',
    searchPlaceholder: 'Un nombre, un importe, una fecha…',
    searchHintMinChars: 'Escriba al menos dos caracteres para iniciar la búsqueda.',
    noResults: 'Ningún resultado para esta búsqueda.',
    resultsCount: (n) => `${n} resultado${n !== 1 ? 's' : ''}`,
    resultFileLabel: (nom, page) => `${nom} — página ${page}`,
    occurrencesLabel: (n) => `${n} coincidencia${n !== 1 ? 's' : ''}`,
    previewButton: 'Vista previa',
    previewLoading: 'Generando la vista previa…',
    previewUnavailable:
      'Este archivo debe volver a soltarse para mostrar la vista previa: el índice conserva el texto, nunca el archivo en sí.',
    closePreview: 'Cerrar la vista previa',
    statsHeading: 'Su archivador',
    statsFiles: (n) => `${n} archivo${n !== 1 ? 's' : ''}`,
    statsPages: (n) => `${n} página${n !== 1 ? 's' : ''} indexada${n !== 1 ? 's' : ''}`,
    statsSize: (taille) => `${taille} aproximadamente`,
    statsLastIndexed: (date) => `Última indexación: ${date}`,
    statsNever: 'Todavía no hay ningún índice.',
    clearButton: 'Borrar el índice',
    clearConfirmQuestion:
      '¿Borrar todo el índice? Sus PDF no se modifican, solo desaparece su texto indexado.',
    clearConfirmYes: 'Sí, borrar',
    clearConfirmNo: 'Cancelar',
    honestyLine:
      'El índice permanece en este navegador, en este dispositivo, hasta que usted lo borre. Nada se envía.',
    sessionModeWarning:
      'IndexedDB está bloqueado en este navegador (navegación privada, por ejemplo): el archivador funciona de todos modos, pero nada se conserva tras cerrar esta pestaña.',
    intro:
      'Suelte una carpeta entera de PDF: VellumPDF lee el texto de cada página y lo guarda en un índice en este dispositivo; luego busque un nombre, un importe o una fecha en todos los documentos a la vez.',
  },
  pt: {
    dropTitle: 'Solte aqui os seus PDF',
    dropHint: 'ou arraste vários arquivos de uma vez',
    folderButton: 'Escolher uma pasta',
    filesButton: 'Escolher arquivos PDF',
    dragActive: 'Solte para indexar',
    cancelButton: 'Cancelar a indexação',
    indexingProgress: (i, total, fichier) => `Arquivo ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `página ${page} / ${total}`,
    summaryOk: (n) => `${n} ${n !== 1 ? 'arquivos indexados' : 'arquivo indexado'}`,
    summaryAlready: (n) => `${n} já ${n !== 1 ? 'presentes' : 'presente'} no índice`,
    summaryIgnoredNonPdf: (n) => `${n} ${n !== 1 ? 'arquivos ignorados' : 'arquivo ignorado'} (não é PDF)`,
    summaryErrors: (n) => `${n} com erro`,
    summaryCancelled: 'Indexação interrompida — os arquivos já processados permanecem no índice.',
    errorEncrypted: (nom) => `${nom}: protegido por senha, não indexado.`,
    errorInvalid: (nom) => `${nom}: ilegível, não indexado.`,
    pagesWithoutText: (n) =>
      `${n} ${n !== 1 ? 'páginas sem texto, não pesquisáveis' : 'página sem texto, não pesquisável'} — passe-as pela ferramenta de`,
    ocrLinkLabel: 'reconhecimento de texto',
    searchPlaceholder: 'Um nome, um valor, uma data…',
    searchHintMinChars: 'Digite pelo menos dois caracteres para iniciar a pesquisa.',
    noResults: 'Nenhum resultado para esta pesquisa.',
    resultsCount: (n) => `${n} resultado${n !== 1 ? 's' : ''}`,
    resultFileLabel: (nom, page) => `${nom} — página ${page}`,
    occurrencesLabel: (n) => `${n} ${n !== 1 ? 'ocorrências' : 'ocorrência'}`,
    previewButton: 'Pré-visualização',
    previewLoading: 'Gerando a pré-visualização…',
    previewUnavailable:
      'Este arquivo precisa ser solto novamente para exibir a pré-visualização: o índice guarda o texto, nunca o próprio arquivo.',
    closePreview: 'Fechar a pré-visualização',
    statsHeading: 'O seu arquivo de PDF',
    statsFiles: (n) => `${n} arquivo${n !== 1 ? 's' : ''}`,
    statsPages: (n) => `${n} ${n !== 1 ? 'páginas indexadas' : 'página indexada'}`,
    statsSize: (taille) => `cerca de ${taille}`,
    statsLastIndexed: (date) => `Última indexação: ${date}`,
    statsNever: 'Ainda não há nenhum índice.',
    clearButton: 'Apagar o índice',
    clearConfirmQuestion:
      'Apagar o índice inteiro? Os seus PDF não são modificados, apenas o texto indexado desaparece.',
    clearConfirmYes: 'Sim, apagar',
    clearConfirmNo: 'Cancelar',
    honestyLine:
      'O índice permanece neste navegador, neste dispositivo, até que você o apague. Nada é enviado.',
    sessionModeWarning:
      'O IndexedDB está bloqueado neste navegador (navegação privada, por exemplo): o arquivo de PDF funciona mesmo assim, mas nada é mantido após fechar esta aba.',
    intro:
      'Solte uma pasta inteira de PDF: o VellumPDF lê o texto de cada página e o guarda em um índice neste dispositivo; depois, pesquise um nome, um valor ou uma data em todos os documentos de uma vez.',
  },
  hi: {
    dropTitle: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'या एक साथ कई फ़ाइलें खींचें',
    folderButton: 'फ़ोल्डर चुनें',
    filesButton: 'PDF फ़ाइलें चुनें',
    dragActive: 'इंडेक्स करने के लिए छोड़ें',
    cancelButton: 'इंडेक्सिंग रद्द करें',
    indexingProgress: (i, total, fichier) => `फ़ाइल ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `पृष्ठ ${page} / ${total}`,
    summaryOk: (n) => (n === 1 ? '1 फ़ाइल इंडेक्स हुई' : `${n} फ़ाइलें इंडेक्स हुईं`),
    summaryAlready: (n) => `${n} पहले से इंडेक्स में हैं`,
    summaryIgnoredNonPdf: (n) => `${n} फ़ाइल छोड़ी गईं (PDF नहीं)`,
    summaryErrors: (n) => `${n} विफल`,
    summaryCancelled: 'इंडेक्सिंग रोक दी गई — जो फ़ाइलें पहले हो चुकी हैं वे इंडेक्स में रहती हैं।',
    errorEncrypted: (nom) => `${nom}: पासवर्ड से सुरक्षित, इंडेक्स नहीं हुई।`,
    errorInvalid: (nom) => `${nom}: पढ़ी नहीं जा सकी, इंडेक्स नहीं हुई।`,
    pagesWithoutText: (n) =>
      `${n} पृष्ठ बिना टेक्स्ट के हैं, खोजे नहीं जा सकते — उन्हें इस टूल से गुज़ारें:`,
    ocrLinkLabel: 'टेक्स्ट पहचान',
    searchPlaceholder: 'कोई नाम, कोई राशि, कोई तारीख़…',
    searchHintMinChars: 'खोज शुरू करने के लिए कम से कम दो अक्षर लिखें।',
    noResults: 'इस खोज का कोई नतीजा नहीं मिला।',
    resultsCount: (n) => `${n} नतीजे`,
    resultFileLabel: (nom, page) => `${nom} — पृष्ठ ${page}`,
    occurrencesLabel: (n) => `${n} बार`,
    previewButton: 'प्रीव्यू',
    previewLoading: 'प्रीव्यू बन रहा है…',
    previewUnavailable:
      'प्रीव्यू दिखाने के लिए यह फ़ाइल दोबारा छोड़नी होगी: इंडेक्स टेक्स्ट रखता है, फ़ाइल कभी नहीं।',
    closePreview: 'प्रीव्यू बंद करें',
    statsHeading: 'आपकी अलमारी',
    statsFiles: (n) => `${n} फ़ाइल`,
    statsPages: (n) => `${n} पृष्ठ इंडेक्स हुए`,
    statsSize: (taille) => `लगभग ${taille}`,
    statsLastIndexed: (date) => `आख़िरी इंडेक्सिंग: ${date}`,
    statsNever: 'अभी तक कोई इंडेक्स नहीं।',
    clearButton: 'इंडेक्स मिटाएँ',
    clearConfirmQuestion:
      'पूरा इंडेक्स मिटा दें? आपकी PDF को कुछ नहीं होता, सिर्फ़ उनका इंडेक्स किया हुआ टेक्स्ट मिटता है।',
    clearConfirmYes: 'हाँ, मिटाएँ',
    clearConfirmNo: 'रद्द करें',
    honestyLine:
      'इंडेक्स इसी ब्राउज़र में, इसी डिवाइस पर रहता है, जब तक आप उसे मिटा न दें। कुछ भी भेजा नहीं जाता।',
    sessionModeWarning:
      'इस ब्राउज़र में IndexedDB बंद है (जैसे प्राइवेट ब्राउज़िंग में): अलमारी फिर भी काम करती है, पर इस टैब के बंद होने के बाद कुछ भी सुरक्षित नहीं रहता।',
    intro:
      'PDF का पूरा फ़ोल्डर छोड़ें: VellumPDF हर पृष्ठ का टेक्स्ट पढ़कर इस डिवाइस पर एक इंडेक्स में रख देता है, फिर आप सभी दस्तावेज़ों में एक साथ कोई नाम, राशि या तारीख़ खोज सकते हैं।',
  },
  ar: {
    dropTitle: 'أفلت ملفات PDF هنا',
    dropHint: 'أو اسحب عدة ملفات في آن واحد',
    folderButton: 'اختيار مجلد',
    filesButton: 'اختيار ملفات PDF',
    dragActive: 'أفلت للفهرسة',
    cancelButton: 'إلغاء الفهرسة',
    indexingProgress: (i, total, fichier) => `الملف ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `الصفحة ${page} / ${total}`,
    summaryOk: (n) => `الملفات المفهرَسة: ${n}`,
    summaryAlready: (n) => `الموجود منها بالفعل في الفهرس: ${n}`,
    summaryIgnoredNonPdf: (n) => `الملفات المتجاهَلة (ليست PDF): ${n}`,
    summaryErrors: (n) => `الفاشلة: ${n}`,
    summaryCancelled: 'توقفت الفهرسة — وتبقى الملفات التي عولجت بالفعل في الفهرس.',
    errorEncrypted: (nom) => `${nom}: محمي بكلمة مرور، لم يُفهرَس.`,
    errorInvalid: (nom) => `${nom}: غير مقروء، لم يُفهرَس.`,
    pagesWithoutText: (n) =>
      `الصفحات التي لا نص فيها وتتعذّر فيها عملية البحث: ${n} — مرّرها بأداة`,
    ocrLinkLabel: 'التعرّف على النص',
    searchPlaceholder: 'اسم أو مبلغ أو تاريخ…',
    searchHintMinChars: 'اكتب حرفين على الأقل لبدء البحث.',
    noResults: 'لا توجد نتائج لهذا البحث.',
    resultsCount: (n) => `النتائج: ${n}`,
    resultFileLabel: (nom, page) => `${nom} — الصفحة ${page}`,
    occurrencesLabel: (n) => `عدد مرات الورود: ${n}`,
    previewButton: 'معاينة',
    previewLoading: 'جارٍ إنشاء المعاينة…',
    previewUnavailable:
      'يجب إعادة إفلات هذا الملف لعرض المعاينة: يحتفظ الفهرس بالنص، لا بالملف نفسه أبدًا.',
    closePreview: 'إغلاق المعاينة',
    statsHeading: 'خزانتك',
    statsFiles: (n) => formaAr(n, 'ملف واحد', 'ملفان', 'ملفات', 'ملفًا'),
    statsPages: (n) => `الصفحات المفهرَسة: ${n}`,
    statsSize: (taille) => `نحو ${taille}`,
    statsLastIndexed: (date) => `آخر فهرسة: ${date}`,
    statsNever: 'لا يوجد فهرس حتى الآن.',
    clearButton: 'مسح الفهرس',
    clearConfirmQuestion:
      'هل تريد مسح الفهرس بالكامل؟ لا تتأثر ملفات PDF لديك، وإنما يختفي نصها المفهرَس فقط.',
    clearConfirmYes: 'نعم، امسح',
    clearConfirmNo: 'إلغاء',
    honestyLine:
      'يبقى الفهرس في هذا المتصفح، على هذا الجهاز، إلى أن تمسحه. لا يُرسل أي شيء.',
    sessionModeWarning:
      'IndexedDB محجوب في هذا المتصفح (التصفح الخاص مثلًا): تعمل الخزانة مع ذلك، لكن لا يُحفظ أي شيء بعد إغلاق هذه العلامة.',
    intro:
      'أفلت مجلدًا كاملًا من ملفات PDF: يقرأ VellumPDF نص كل صفحة ويخزّنه في فهرس على هذا الجهاز، ثم تبحث عن اسم أو مبلغ أو تاريخ في كل المستندات دفعة واحدة.',
  },
  th: {
    dropTitle: 'วาง PDF ของคุณที่นี่',
    dropHint: 'หรือลากหลายไฟล์พร้อมกัน',
    folderButton: 'เลือกโฟลเดอร์',
    filesButton: 'เลือกไฟล์ PDF',
    dragActive: 'วางเพื่อสร้างดัชนี',
    cancelButton: 'ยกเลิกการสร้างดัชนี',
    indexingProgress: (i, total, fichier) => `ไฟล์ที่ ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `หน้า ${page} / ${total}`,
    summaryOk: (n) => `สร้างดัชนีแล้ว ${n} ไฟล์`,
    summaryAlready: (n) => `มีอยู่ในดัชนีแล้ว ${n} ไฟล์`,
    summaryIgnoredNonPdf: (n) => `ข้าม ${n} ไฟล์ (ไม่ใช่ PDF)`,
    summaryErrors: (n) => `ล้มเหลว ${n} ไฟล์`,
    summaryCancelled: 'การสร้างดัชนีถูกขัดจังหวะ ไฟล์ที่ประมวลผลแล้วยังอยู่ในดัชนี',
    errorEncrypted: (nom) => `${nom}: ป้องกันด้วยรหัสผ่าน ไม่ได้สร้างดัชนี`,
    errorInvalid: (nom) => `${nom}: อ่านไม่ได้ ไม่ได้สร้างดัชนี`,
    pagesWithoutText: (n) =>
      `${n} หน้าไม่มีข้อความ จึงค้นหาไม่ได้ โปรดนำไปผ่านเครื่องมือ`,
    ocrLinkLabel: 'การรู้จำข้อความ',
    searchPlaceholder: 'ชื่อ จำนวนเงิน วันที่…',
    searchHintMinChars: 'พิมพ์อย่างน้อยสองตัวอักษรเพื่อเริ่มค้นหา',
    noResults: 'ไม่พบผลลัพธ์สำหรับการค้นหานี้',
    resultsCount: (n) => `${n} ผลลัพธ์`,
    resultFileLabel: (nom, page) => `${nom} — หน้า ${page}`,
    occurrencesLabel: (n) => `${n} ตำแหน่ง`,
    previewButton: 'ตัวอย่าง',
    previewLoading: 'กำลังสร้างตัวอย่าง…',
    previewUnavailable:
      'ต้องวางไฟล์นี้ใหม่เพื่อแสดงตัวอย่าง เพราะดัชนีเก็บเฉพาะข้อความ ไม่เก็บตัวไฟล์',
    closePreview: 'ปิดตัวอย่าง',
    statsHeading: 'ตู้เอกสารของคุณ',
    statsFiles: (n) => `${n} ไฟล์`,
    statsPages: (n) => `สร้างดัชนีแล้ว ${n} หน้า`,
    statsSize: (taille) => `ประมาณ ${taille}`,
    statsLastIndexed: (date) => `สร้างดัชนีล่าสุด: ${date}`,
    statsNever: 'ยังไม่มีดัชนี',
    clearButton: 'ล้างดัชนี',
    clearConfirmQuestion:
      'ล้างดัชนีทั้งหมดหรือไม่ PDF ของคุณจะไม่ถูกแตะต้อง มีเพียงข้อความที่ทำดัชนีไว้ที่หายไป',
    clearConfirmYes: 'ใช่ ล้างเลย',
    clearConfirmNo: 'ยกเลิก',
    honestyLine:
      'ดัชนีอยู่ในเบราว์เซอร์นี้ บนอุปกรณ์นี้ จนกว่าคุณจะล้าง ไม่มีสิ่งใดถูกส่งออกไป',
    sessionModeWarning:
      'IndexedDB ถูกบล็อกในเบราว์เซอร์นี้ (เช่น โหมดส่วนตัว) ตู้เอกสารยังทำงานได้ แต่จะไม่มีสิ่งใดถูกเก็บไว้หลังปิดแท็บนี้',
    intro:
      'วางโฟลเดอร์ PDF ทั้งโฟลเดอร์ VellumPDF จะอ่านข้อความของแต่ละหน้าแล้วจัดเก็บไว้ในดัชนีบนอุปกรณ์นี้ จากนั้นคุณค้นหาชื่อ จำนวนเงิน หรือวันที่ในทุกเอกสารพร้อมกัน',
  },
  ja: {
    dropTitle: 'ここにPDFをドロップ',
    dropHint: 'または、複数のファイルを一度にドラッグ',
    folderButton: 'フォルダーを選択',
    filesButton: 'PDFファイルを選択',
    dragActive: 'ドロップしてインデックス化',
    cancelButton: 'インデックス化をキャンセル',
    indexingProgress: (i, total, fichier) => `${total}件中${i}件目のファイル — ${fichier}`,
    indexingPage: (page, total) => `${page} / ${total}ページ`,
    summaryOk: (n) => `インデックス化したファイル：${n}件`,
    summaryAlready: (n) => `すでにインデックスにあるもの：${n}件`,
    summaryIgnoredNonPdf: (n) => `無視したファイル：${n}件（PDFではありません）`,
    summaryErrors: (n) => `エラー：${n}件`,
    summaryCancelled: 'インデックス化を中断しました。すでに処理したファイルは、インデックスに残ります。',
    errorEncrypted: (nom) => `${nom}：パスワードで保護されているため、インデックス化しませんでした。`,
    errorInvalid: (nom) => `${nom}：読み取れないため、インデックス化しませんでした。`,
    pagesWithoutText: (n) =>
      `テキストのないページ（検索できません）：${n}ページ — 次のツールに通してください：`,
    ocrLinkLabel: '文字認識',
    searchPlaceholder: '名前、金額、日付など…',
    searchHintMinChars: '検索を始めるには、2文字以上入力してください。',
    noResults: 'この検索に該当する結果はありません。',
    resultsCount: (n) => `${n}件の結果`,
    resultFileLabel: (nom, page) => `${nom} — ${page}ページ`,
    occurrencesLabel: (n) => `${n}件の一致`,
    previewButton: 'プレビュー',
    previewLoading: 'プレビューを作成しています…',
    previewUnavailable:
      'プレビューを表示するには、このファイルをもう一度ドロップする必要があります。インデックスが保存するのはテキストだけで、ファイルそのものは保存しません。',
    closePreview: 'プレビューを閉じる',
    statsHeading: 'あなたのPDFアーカイブ',
    statsFiles: (n) => `${n}件のファイル`,
    statsPages: (n) => `インデックス化したページ：${n}ページ`,
    statsSize: (taille) => `約${taille}`,
    statsLastIndexed: (date) => `最終インデックス化：${date}`,
    statsNever: 'インデックスは、まだありません。',
    clearButton: 'インデックスを削除',
    clearConfirmQuestion:
      'インデックスをすべて削除しますか？ PDFは変更されません。インデックス化したテキストが消えるだけです。',
    clearConfirmYes: 'はい、削除する',
    clearConfirmNo: 'キャンセル',
    honestyLine:
      'インデックスは、削除するまで、このデバイスのこのブラウザーに残ります。何も送信されません。',
    sessionModeWarning:
      'このブラウザーでは、IndexedDBがブロックされています（たとえばプライベートブラウズ）。PDFアーカイブは動作しますが、このタブを閉じると、何も保持されません。',
    intro:
      'PDFのフォルダーごとドロップしてください。VellumPDFが各ページのテキストを読み取り、このデバイス上のインデックスに保存します。そのあと、名前、金額、日付を、すべてのドキュメントから一度に検索できます。',
  },
  uk: {
    dropTitle: 'Перетягніть сюди Ваші PDF',
    dropHint: 'або перетягніть кілька файлів одразу',
    folderButton: 'Вибрати папку',
    filesButton: 'Вибрати PDF-файли',
    dragActive: 'Відпустіть, щоб проіндексувати',
    cancelButton: 'Скасувати індексацію',
    indexingProgress: (i, total, fichier) => `Файл ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `сторінка ${page} / ${total}`,
    summaryOk: (n) => `Проіндексовано файлів: ${n}`,
    summaryAlready: (n) => `Уже є в індексі: ${n}`,
    summaryIgnoredNonPdf: (n) => `Проігноровано файлів: ${n} (не PDF)`,
    summaryErrors: (n) => `З помилкою: ${n}`,
    summaryCancelled: 'Індексацію перервано: файли, оброблені раніше, залишаються в індексі.',
    errorEncrypted: (nom) => `${nom}: захищено паролем, не проіндексовано.`,
    errorInvalid: (nom) => `${nom}: нечитабельний, не проіндексовано.`,
    pagesWithoutText: (n) =>
      `Сторінок без тексту, у яких не можна шукати: ${n}. Пропустіть їх через інструмент`,
    ocrLinkLabel: 'розпізнавання тексту',
    searchPlaceholder: 'Імʼя, сума, дата…',
    searchHintMinChars: 'Введіть принаймні два символи, щоб почати пошук.',
    noResults: 'Нічого не знайдено за цим запитом.',
    resultsCount: (n) => `Результатів: ${n}`,
    resultFileLabel: (nom, page) => `${nom} — сторінка ${page}`,
    occurrencesLabel: (n) => `Збігів: ${n}`,
    previewButton: 'Попередній перегляд',
    previewLoading: 'Створення попереднього перегляду…',
    previewUnavailable:
      'Щоб показати попередній перегляд, цей файл треба перетягнути знову: індекс зберігає текст, а ніколи сам файл.',
    closePreview: 'Закрити попередній перегляд',
    statsHeading: 'Ваш архів PDF',
    statsFiles: (n) => `Файлів: ${n}`,
    statsPages: (n) => `Проіндексовано сторінок: ${n}`,
    statsSize: (taille) => `близько ${taille}`,
    statsLastIndexed: (date) => `Остання індексація: ${date}`,
    statsNever: 'Індексу ще немає.',
    clearButton: 'Стерти індекс',
    clearConfirmQuestion:
      'Стерти весь індекс? Ваші PDF не змінюються, зникає лише проіндексований текст.',
    clearConfirmYes: 'Так, стерти',
    clearConfirmNo: 'Скасувати',
    honestyLine:
      'Індекс залишається в цьому браузері, на цьому пристрої, доки Ви його не сотрете. Нічого не надсилається.',
    sessionModeWarning:
      'IndexedDB заблоковано в цьому браузері (наприклад, приватний режим): архів PDF усе одно працює, але після закриття цієї вкладки нічого не зберігається.',
    intro:
      'Перетягніть цілу папку з PDF: VellumPDF читає текст кожної сторінки й зберігає його в індексі на цьому пристрої; потім шукайте імʼя, суму чи дату в усіх документах одразу.',
  },
  ko: {
    dropTitle: 'PDF를 여기에 놓으세요',
    dropHint: '또는 여러 파일을 한 번에 끌어다 놓으세요',
    folderButton: '폴더 선택',
    filesButton: 'PDF 파일 선택',
    dragActive: '놓으면 색인을 만듭니다',
    cancelButton: '색인 만들기 취소',
    indexingProgress: (i, total, fichier) => `파일 ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `${page} / ${total}페이지`,
    summaryOk: (n) => `색인된 파일 ${n}개`,
    summaryAlready: (n) => `이미 색인에 있는 파일 ${n}개`,
    summaryIgnoredNonPdf: (n) => `무시된 파일 ${n}개(PDF가 아님)`,
    summaryErrors: (n) => `오류 ${n}개`,
    summaryCancelled: '색인 만들기가 중단되었습니다. 이미 처리된 파일은 색인에 남아 있습니다.',
    errorEncrypted: (nom) => `${nom}: 비밀번호로 보호되어 있어 색인하지 않았습니다.`,
    errorInvalid: (nom) => `${nom}: 읽을 수 없어 색인하지 않았습니다.`,
    pagesWithoutText: (n) =>
      `텍스트가 없어 검색할 수 없는 페이지 ${n}개 — 다음 도구로 처리하세요:`,
    ocrLinkLabel: '텍스트 인식',
    searchPlaceholder: '이름, 금액, 날짜…',
    searchHintMinChars: '검색을 시작하려면 두 글자 이상 입력하세요.',
    noResults: '이 검색에 대한 결과가 없습니다.',
    resultsCount: (n) => `결과 ${n}건`,
    resultFileLabel: (nom, page) => `${nom} — ${page}페이지`,
    occurrencesLabel: (n) => `${n}회 등장`,
    previewButton: '미리보기',
    previewLoading: '미리보기를 만드는 중…',
    previewUnavailable:
      '미리보기를 표시하려면 이 파일을 다시 놓아야 합니다. 색인에는 텍스트만 저장되며 파일 자체는 저장되지 않습니다.',
    closePreview: '미리보기 닫기',
    statsHeading: '내 PDF 보관함',
    statsFiles: (n) => `파일 ${n}개`,
    statsPages: (n) => `색인된 페이지 ${n}개`,
    statsSize: (taille) => `약 ${taille}`,
    statsLastIndexed: (date) => `마지막 색인: ${date}`,
    statsNever: '아직 색인이 없습니다.',
    clearButton: '색인 삭제',
    clearConfirmQuestion:
      '색인 전체를 삭제할까요? PDF는 수정되지 않으며 색인된 텍스트만 사라집니다.',
    clearConfirmYes: '예, 삭제',
    clearConfirmNo: '취소',
    honestyLine:
      '색인은 사용자가 삭제할 때까지 이 기기의 이 브라우저에 남아 있습니다. 아무것도 전송되지 않습니다.',
    sessionModeWarning:
      '이 브라우저에서는 IndexedDB가 차단되어 있습니다(예: 비공개 탐색). PDF 보관함은 그래도 작동하지만, 이 탭을 닫으면 아무것도 유지되지 않습니다.',
    intro:
      'PDF가 들어 있는 폴더 전체를 놓으세요. VellumPDF가 각 페이지의 텍스트를 읽어 이 기기의 색인에 저장하고, 그 뒤로는 모든 문서에서 이름, 금액, 날짜를 한꺼번에 검색할 수 있습니다.',
  },
  ru: {
    dropTitle: 'Перетащите сюда ваши PDF',
    dropHint: 'или перетащите сразу несколько файлов',
    folderButton: 'Выбрать папку',
    filesButton: 'Выбрать файлы PDF',
    dragActive: 'Отпустите для индексирования',
    cancelButton: 'Отменить индексирование',
    indexingProgress: (i, total, fichier) => `Файл ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `страница ${page} / ${total}`,
    summaryOk: (n) => `Проиндексировано файлов: ${n}`,
    summaryAlready: (n) => `Уже есть в индексе: ${n}`,
    summaryIgnoredNonPdf: (n) => `Пропущено файлов: ${n} (не PDF)`,
    summaryErrors: (n) => `Неудачно: ${n}`,
    summaryCancelled: 'Индексирование прервано — уже обработанные файлы остаются в индексе.',
    errorEncrypted: (nom) => `${nom}: защищён паролем, не проиндексирован.`,
    errorInvalid: (nom) => `${nom}: нечитаем, не проиндексирован.`,
    pagesWithoutText: (n) =>
      `Страниц без текста, по которым нельзя искать: ${n} — пропустите их через инструмент`,
    ocrLinkLabel: 'распознавания текста',
    searchPlaceholder: 'Имя, сумма, дата…',
    searchHintMinChars: 'Введите не менее двух символов, чтобы запустить поиск.',
    noResults: 'По этому запросу ничего не найдено.',
    resultsCount: (n) => `Результатов: ${n}`,
    resultFileLabel: (nom, page) => `${nom} — страница ${page}`,
    occurrencesLabel: (n) => `Вхождений: ${n}`,
    previewButton: 'Просмотр',
    previewLoading: 'Создание предварительного просмотра…',
    previewUnavailable:
      'Чтобы показать просмотр, этот файл нужно загрузить заново: индекс хранит текст, но никогда не сам файл.',
    closePreview: 'Закрыть просмотр',
    statsHeading: 'ваш архив',
    statsFiles: (n) => `Файлов: ${n}`,
    statsPages: (n) => `Проиндексировано страниц: ${n}`,
    statsSize: (taille) => `около ${taille}`,
    statsLastIndexed: (date) => `Последнее индексирование: ${date}`,
    statsNever: 'Индекса пока нет.',
    clearButton: 'Очистить индекс',
    clearConfirmQuestion:
      'Очистить весь индекс? Ваши PDF не затрагиваются, исчезает только их проиндексированный текст.',
    clearConfirmYes: 'Да, очистить',
    clearConfirmNo: 'Отмена',
    honestyLine:
      'Индекс остаётся в этом браузере, на этом устройстве, пока вы его не очистите. Ничего не отправляется.',
    sessionModeWarning:
      'IndexedDB заблокирован в этом браузере (например, в приватном режиме): архив всё равно работает, но после закрытия этой вкладки ничего не сохраняется.',
    intro:
      'Загрузите целую папку с PDF: VellumPDF прочитает текст каждой страницы и поместит его в индекс на этом устройстве, после чего вы ищете имя, сумму или дату сразу во всех документах.',
  },
  zh: {
    dropTitle: '请把您的 PDF 放到这里',
    dropHint: '或一次拖入多个文件',
    folderButton: '选择文件夹',
    filesButton: '选择 PDF 文件',
    dragActive: '放开以建立索引',
    cancelButton: '取消建立索引',
    indexingProgress: (i, total, fichier) => `第 ${i} / ${total} 个文件——${fichier}`,
    indexingPage: (page, total) => `第 ${page} / ${total} 页`,
    summaryOk: (n) => `已为 ${n} 个文件建立索引`,
    summaryAlready: (n) => `${n} 个已在索引中`,
    summaryIgnoredNonPdf: (n) => `已忽略 ${n} 个文件（不是 PDF）`,
    summaryErrors: (n) => `${n} 个失败`,
    summaryCancelled: '建立索引已中断——已处理的文件仍保留在索引中。',
    errorEncrypted: (nom) => `${nom}：受密码保护，未建立索引。`,
    errorInvalid: (nom) => `${nom}：无法读取，未建立索引。`,
    pagesWithoutText: (n) =>
      `${n} 页没有文字，无法搜索——请先用`,
    ocrLinkLabel: '文字识别',
    searchPlaceholder: '一个姓名、一个金额、一个日期……',
    searchHintMinChars: '请至少输入两个字符，才会开始搜索。',
    noResults: '没有找到与此搜索相关的结果。',
    resultsCount: (n) => `${n} 条结果`,
    resultFileLabel: (nom, page) => `${nom}——第 ${page} 页`,
    occurrencesLabel: (n) => `出现 ${n} 次`,
    previewButton: '预览',
    previewLoading: '正在生成预览…',
    previewUnavailable:
      '需要重新放入此文件才能显示预览：索引只保存文字，从不保存文件本身。',
    closePreview: '关闭预览',
    statsHeading: '您的文件柜',
    statsFiles: (n) => `${n} 个文件`,
    statsPages: (n) => `已为 ${n} 页建立索引`,
    statsSize: (taille) => `约 ${taille}`,
    statsLastIndexed: (date) => `最近一次建立索引：${date}`,
    statsNever: '目前还没有索引。',
    clearButton: '清除索引',
    clearConfirmQuestion:
      '要清除整个索引吗？您的 PDF 不会受到影响，只是已建立索引的文字会消失。',
    clearConfirmYes: '是，清除',
    clearConfirmNo: '取消',
    honestyLine:
      '索引会一直保存在这台设备的这个浏览器中，直到您将其清除。不会发送任何内容。',
    sessionModeWarning:
      '此浏览器中 IndexedDB 被阻止（例如在隐私浏览模式下）：文件柜仍可使用，但关闭此标签页后，任何内容都不会保留。',
    intro:
      '请放入一整个 PDF 文件夹：VellumPDF 会读取每一页的文字，并把它们存入这台设备上的索引，然后您就可以在所有文档中同时搜索某个姓名、金额或日期。',
  },
  pl: {
    dropTitle: 'Upuść tutaj swoje pliki PDF',
    dropHint: 'albo przeciągnij kilka plików naraz',
    folderButton: 'Wybierz folder',
    filesButton: 'Wybierz pliki PDF',
    dragActive: 'Upuść, aby zaindeksować',
    cancelButton: 'Anuluj indeksowanie',
    indexingProgress: (i, total, fichier) => `Plik ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `strona ${page} / ${total}`,
    summaryOk: (n) => (n === 1 ? `${n} plik zaindeksowany` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} pliki zaindeksowane` : `${n} plików zaindeksowanych`),
    summaryAlready: (n) => `${n} już w indeksie`,
    summaryIgnoredNonPdf: (n) => (n === 1 ? `${n} pominięty plik (to nie PDF)` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} pominięte pliki (to nie PDF)` : `${n} pominiętych plików (to nie PDF)`),
    summaryErrors: (n) => `${n} z błędem`,
    summaryCancelled: 'Indeksowanie przerwane — już przetworzone pliki pozostają w indeksie.',
    errorEncrypted: (nom) => `${nom}: zabezpieczony hasłem, niezaindeksowany.`,
    errorInvalid: (nom) => `${nom}: nieczytelny, niezaindeksowany.`,
    pagesWithoutText: (n) =>
      `${n} ${n === 1 ? 'strona bez tekstu, nieprzeszukiwalna' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony bez tekstu, nieprzeszukiwalne' : 'stron bez tekstu, nieprzeszukiwalnych'} — przepuść je przez narzędzie`,
    ocrLinkLabel: 'rozpoznawania tekstu',
    searchPlaceholder: 'Nazwisko, wartość, data…',
    searchHintMinChars: 'Wpisz przynajmniej dwa znaki, aby rozpocząć wyszukiwanie.',
    noResults: 'Brak wyników dla tego wyszukiwania.',
    resultsCount: (n) => `${n} ${n === 1 ? 'wynik' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'wyniki' : 'wyników'}`,
    resultFileLabel: (nom, page) => `${nom} — strona ${page}`,
    occurrencesLabel: (n) => `${n} ${n === 1 ? 'wystąpienie' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'wystąpienia' : 'wystąpień'}`,
    previewButton: 'Podgląd',
    previewLoading: 'Tworzenie podglądu…',
    previewUnavailable:
      'Ten plik trzeba upuścić ponownie, aby wyświetlić podgląd: indeks przechowuje tekst, nigdy sam plik.',
    closePreview: 'Zamknij podgląd',
    statsHeading: 'Twoje archiwum PDF',
    statsFiles: (n) => `${n} ${n === 1 ? 'plik' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki' : 'plików'}`,
    statsPages: (n) => (n === 1 ? `${n} strona zaindeksowana` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} strony zaindeksowane` : `${n} stron zaindeksowanych`),
    statsSize: (taille) => `około ${taille}`,
    statsLastIndexed: (date) => `Ostatnie indeksowanie: ${date}`,
    statsNever: 'Nie ma jeszcze żadnego indeksu.',
    clearButton: 'Usuń indeks',
    clearConfirmQuestion:
      'Usunąć cały indeks? Twoje pliki PDF nie zostaną zmienione, zniknie tylko zaindeksowany tekst.',
    clearConfirmYes: 'Tak, usuń',
    clearConfirmNo: 'Anuluj',
    honestyLine:
      'Indeks pozostaje w tej przeglądarce, na tym urządzeniu, dopóki go nie usuniesz. Nic nie jest wysyłane.',
    sessionModeWarning:
      'IndexedDB jest zablokowany w tej przeglądarce (na przykład tryb prywatny): archiwum PDF mimo to działa, ale nic nie zostaje zachowane po zamknięciu tej karty.',
    intro:
      'Upuść cały folder plików PDF: VellumPDF odczytuje tekst każdej strony i zapisuje go w indeksie na tym urządzeniu; następnie wyszukaj nazwisko, wartość lub datę we wszystkich dokumentach naraz.',
  },
  tr: {
    dropTitle: 'PDF’lerinizi buraya bırakın',
    dropHint: 'veya tek seferde birden çok dosya sürükleyin',
    folderButton: 'Bir klasör seç',
    filesButton: 'PDF dosyaları seç',
    dragActive: 'Dizinlemek için bırakın',
    cancelButton: 'Dizinlemeyi iptal et',
    indexingProgress: (i, total, fichier) => `${total} dosyadan ${i}. — ${fichier}`,
    indexingPage: (page, total) => `${total} sayfadan ${page}.`,
    summaryOk: (n) => `${n} dosya dizinlendi`,
    summaryAlready: (n) => `${n} tanesi zaten dizinde`,
    summaryIgnoredNonPdf: (n) => `${n} dosya yok sayıldı (PDF değil)`,
    summaryErrors: (n) => `${n} tanesinde hata`,
    summaryCancelled: 'Dizinleme durduruldu — halihazırda işlenen dosyalar dizinde kalır.',
    errorEncrypted: (nom) => `${nom}: parola korumalı, dizinlenmedi.`,
    errorInvalid: (nom) => `${nom}: okunamıyor, dizinlenmedi.`,
    pagesWithoutText: (n) =>
      `${n} sayfada metin yok, aranamaz — bunları şu araçtan geçirin:`,
    ocrLinkLabel: 'metin tanıma',
    searchPlaceholder: 'Bir isim, bir değer, bir tarih…',
    searchHintMinChars: 'Aramayı başlatmak için en az iki karakter girin.',
    noResults: 'Bu arama için sonuç yok.',
    resultsCount: (n) => `${n} sonuç`,
    resultFileLabel: (nom, page) => `${nom} — sayfa ${page}`,
    occurrencesLabel: (n) => `${n} eşleşme`,
    previewButton: 'Önizleme',
    previewLoading: 'Önizleme oluşturuluyor…',
    previewUnavailable:
      'Önizlemeyi görüntülemek için bu dosyanın yeniden bırakılması gerekiyor: dizin metni saklar, dosyanın kendisini asla.',
    closePreview: 'Önizlemeyi kapat',
    statsHeading: 'PDF arşiviniz',
    statsFiles: (n) => `${n} dosya`,
    statsPages: (n) => `${n} sayfa dizinlendi`,
    statsSize: (taille) => `yaklaşık ${taille}`,
    statsLastIndexed: (date) => `Son dizinleme: ${date}`,
    statsNever: 'Henüz bir dizin yok.',
    clearButton: 'Dizini sil',
    clearConfirmQuestion:
      'Dizinin tamamı silinsin mi? PDF’leriniz değiştirilmez, yalnızca dizinlenmiş metin kaybolur.',
    clearConfirmYes: 'Evet, sil',
    clearConfirmNo: 'İptal',
    honestyLine:
      'Dizin, siz silene kadar bu tarayıcıda, bu cihazda kalır. Hiçbir şey gönderilmez.',
    sessionModeWarning:
      'IndexedDB bu tarayıcıda engellenmiş (örneğin gizli gezinme): PDF arşivi yine de çalışır, ancak bu sekmeyi kapattıktan sonra hiçbir şey saklanmaz.',
    intro:
      'Bütün bir PDF klasörünü bırakın: VellumPDF her sayfanın metnini okur ve bu cihazda bir dizine kaydeder; ardından tüm belgelerde bir isim, değer veya tarih arayın.',
  },
  id: {
    dropTitle: 'Letakkan PDF Anda di sini',
    dropHint: 'atau seret beberapa berkas sekaligus',
    folderButton: 'Pilih folder',
    filesButton: 'Pilih berkas PDF',
    dragActive: 'Lepaskan untuk mengindeks',
    cancelButton: 'Batalkan pengindeksan',
    indexingProgress: (i, total, fichier) => `Berkas ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `halaman ${page} / ${total}`,
    summaryOk: (n) => `${n} berkas diindeks`,
    summaryAlready: (n) => `${n} sudah ada dalam indeks`,
    summaryIgnoredNonPdf: (n) => `${n} berkas diabaikan (bukan PDF)`,
    summaryErrors: (n) => `${n} dengan kesalahan`,
    summaryCancelled: 'Pengindeksan dihentikan — berkas yang sudah diproses tetap berada dalam indeks.',
    errorEncrypted: (nom) => `${nom}: dilindungi kata sandi, tidak diindeks.`,
    errorInvalid: (nom) => `${nom}: tidak dapat dibaca, tidak diindeks.`,
    pagesWithoutText: (n) =>
      `${n} halaman tanpa teks, tidak dapat dicari — jalankan melalui alat`,
    ocrLinkLabel: 'pengenalan teks',
    searchPlaceholder: 'Nama, nilai, tanggal…',
    searchHintMinChars: 'Ketik setidaknya dua karakter untuk memulai pencarian.',
    noResults: 'Tidak ada hasil untuk pencarian ini.',
    resultsCount: (n) => `${n} hasil`,
    resultFileLabel: (nom, page) => `${nom} — halaman ${page}`,
    occurrencesLabel: (n) => `${n} kemunculan`,
    previewButton: 'Pratinjau',
    previewLoading: 'Membuat pratinjau…',
    previewUnavailable:
      'Berkas ini perlu diunggah kembali untuk menampilkan pratinjau: indeks menyimpan teksnya, tidak pernah berkasnya sendiri.',
    closePreview: 'Tutup pratinjau',
    statsHeading: 'Lemari PDF Anda',
    statsFiles: (n) => `${n} berkas`,
    statsPages: (n) => `${n} halaman diindeks`,
    statsSize: (taille) => `sekitar ${taille}`,
    statsLastIndexed: (date) => `Pengindeksan terakhir: ${date}`,
    statsNever: 'Belum ada indeks sama sekali.',
    clearButton: 'Hapus indeks',
    clearConfirmQuestion:
      'Hapus seluruh indeks? PDF Anda tidak diubah, hanya teks yang diindeks yang hilang.',
    clearConfirmYes: 'Ya, hapus',
    clearConfirmNo: 'Batalkan',
    honestyLine:
      'Indeks tetap berada di peramban ini, di perangkat ini, hingga Anda menghapusnya. Tidak ada yang dikirim.',
    sessionModeWarning:
      'IndexedDB diblokir di peramban ini (mode penjelajahan pribadi, misalnya): lemari PDF tetap berfungsi, tetapi tidak ada yang disimpan setelah tab ini ditutup.',
    intro:
      'Unggah satu folder PDF secara penuh: VellumPDF membaca teks setiap halaman dan menyimpannya dalam indeks di perangkat ini; setelah itu, cari nama, nilai, atau tanggal di semua dokumen sekaligus.',
  },
  nl: {
    dropTitle: 'Sleep hier uw PDF’s naartoe',
    dropHint: 'of sleep meerdere bestanden tegelijk',
    folderButton: 'Een map kiezen',
    filesButton: 'PDF-bestanden kiezen',
    dragActive: 'Loslaten om te indexeren',
    cancelButton: 'Indexering annuleren',
    indexingProgress: (i, total, fichier) => `Bestand ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `pagina ${page} / ${total}`,
    summaryOk: (n) => `${n} ${n !== 1 ? 'bestanden geïndexeerd' : 'bestand geïndexeerd'}`,
    summaryAlready: (n) => `${n} al ${n !== 1 ? 'aanwezig' : 'aanwezig'} in de index`,
    summaryIgnoredNonPdf: (n) => `${n} ${n !== 1 ? 'bestanden genegeerd' : 'bestand genegeerd'} (geen PDF)`,
    summaryErrors: (n) => `${n} met een fout`,
    summaryCancelled: 'Indexering onderbroken — de reeds verwerkte bestanden blijven in de index.',
    errorEncrypted: (nom) => `${nom}: met wachtwoord beveiligd, niet geïndexeerd.`,
    errorInvalid: (nom) => `${nom}: onleesbaar, niet geïndexeerd.`,
    pagesWithoutText: (n) =>
      `${n} ${n !== 1 ? 'pagina’s zonder tekst, niet doorzoekbaar' : 'pagina zonder tekst, niet doorzoekbaar'} — gebruik hiervoor de tool voor`,
    ocrLinkLabel: 'tekstherkenning',
    searchPlaceholder: 'Een naam, een waarde, een datum…',
    searchHintMinChars: 'Typ minstens twee tekens om de zoekopdracht te starten.',
    noResults: 'Geen resultaat voor deze zoekopdracht.',
    resultsCount: (n) => `${n} resultaat${n !== 1 ? 'en' : ''}`,
    resultFileLabel: (nom, page) => `${nom} — pagina ${page}`,
    occurrencesLabel: (n) => `${n} ${n !== 1 ? 'voorkomens' : 'voorkomen'}`,
    previewButton: 'Voorbeeld',
    previewLoading: 'Voorbeeld wordt gemaakt…',
    previewUnavailable:
      'Dit bestand moet opnieuw worden losgelaten om het voorbeeld te tonen: de index bewaart de tekst, nooit het bestand zelf.',
    closePreview: 'Voorbeeld sluiten',
    statsHeading: 'Uw PDF-archief',
    statsFiles: (n) => `${n} bestand${n !== 1 ? 'en' : ''}`,
    statsPages: (n) => `${n} ${n !== 1 ? 'pagina’s geïndexeerd' : 'pagina geïndexeerd'}`,
    statsSize: (taille) => `ongeveer ${taille}`,
    statsLastIndexed: (date) => `Laatste indexering: ${date}`,
    statsNever: 'Er is nog geen index.',
    clearButton: 'Index wissen',
    clearConfirmQuestion:
      'De hele index wissen? Uw PDF’s worden niet gewijzigd, alleen de geïndexeerde tekst verdwijnt.',
    clearConfirmYes: 'Ja, wissen',
    clearConfirmNo: 'Annuleren',
    honestyLine:
      'De index blijft in deze browser, op dit apparaat, tot u hem wist. Er wordt niets verzonden.',
    sessionModeWarning:
      'IndexedDB is geblokkeerd in deze browser (bijvoorbeeld privénavigatie): het PDF-archief werkt toch, maar niets blijft bewaard nadat u dit tabblad sluit.',
    intro:
      'Sleep hier een hele map met PDF’s naartoe: VellumPDF leest de tekst van elke pagina en bewaart deze in een index op dit apparaat; zoek daarna in één keer naar een naam, een waarde of een datum in alle documenten.',
  },
  vi: {
    dropTitle: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'hoặc kéo nhiều tệp cùng lúc',
    folderButton: 'Chọn một thư mục',
    filesButton: 'Chọn các tệp PDF',
    dragActive: 'Thả để lập chỉ mục',
    cancelButton: 'Hủy việc lập chỉ mục',
    indexingProgress: (i, total, fichier) => `Tệp ${i} / ${total} — ${fichier}`,
    indexingPage: (page, total) => `trang ${page} / ${total}`,
    summaryOk: (n) => `${n} tệp đã lập chỉ mục`,
    summaryAlready: (n) => `${n} đã có sẵn trong chỉ mục`,
    summaryIgnoredNonPdf: (n) => `${n} tệp bị bỏ qua (không phải PDF)`,
    summaryErrors: (n) => `${n} bị lỗi`,
    summaryCancelled: 'Việc lập chỉ mục đã bị gián đoạn — các tệp đã xử lý vẫn ở trong chỉ mục.',
    errorEncrypted: (nom) => `${nom}: được bảo vệ bằng mật khẩu, chưa lập chỉ mục.`,
    errorInvalid: (nom) => `${nom}: không đọc được, chưa lập chỉ mục.`,
    pagesWithoutText: (n) =>
      `${n} trang không có văn bản, không thể tìm kiếm — hãy xử lý qua công cụ`,
    ocrLinkLabel: 'nhận dạng văn bản',
    searchPlaceholder: 'Một tên, một số tiền, một ngày…',
    searchHintMinChars: 'Nhập ít nhất hai ký tự để bắt đầu tìm kiếm.',
    noResults: 'Không có kết quả nào cho tìm kiếm này.',
    resultsCount: (n) => `${n} kết quả`,
    resultFileLabel: (nom, page) => `${nom} — trang ${page}`,
    occurrencesLabel: (n) => `${n} lần xuất hiện`,
    previewButton: 'Xem trước',
    previewLoading: 'Đang tạo bản xem trước…',
    previewUnavailable:
      'Cần thả lại tệp này để hiển thị bản xem trước: chỉ mục chỉ lưu văn bản, không bao giờ lưu chính tệp đó.',
    closePreview: 'Đóng bản xem trước',
    statsHeading: 'Tủ tài liệu của bạn',
    statsFiles: (n) => `${n} tệp`,
    statsPages: (n) => `${n} trang đã lập chỉ mục`,
    statsSize: (taille) => `khoảng ${taille}`,
    statsLastIndexed: (date) => `Lần lập chỉ mục gần nhất: ${date}`,
    statsNever: 'Chưa có chỉ mục nào.',
    clearButton: 'Xóa chỉ mục',
    clearConfirmQuestion:
      'Xóa toàn bộ chỉ mục? Các tệp PDF của bạn không bị ảnh hưởng, chỉ có văn bản đã lập chỉ mục biến mất.',
    clearConfirmYes: 'Có, xóa',
    clearConfirmNo: 'Hủy',
    honestyLine:
      'Chỉ mục vẫn lưu trong trình duyệt này, trên thiết bị này, cho đến khi bạn xóa nó. Không có gì được gửi đi.',
    sessionModeWarning:
      'IndexedDB bị chặn trong trình duyệt này (ví dụ chế độ duyệt web riêng tư): tủ tài liệu vẫn hoạt động, nhưng không có gì được lưu lại sau khi đóng thẻ này.',
    intro:
      'Thả cả một thư mục PDF vào đây: VellumPDF đọc văn bản của mỗi trang và lưu vào một chỉ mục trên thiết bị này, sau đó bạn có thể tìm một tên, một số tiền hoặc một ngày trong tất cả các tài liệu cùng lúc.',
  },
}

const LOCALE: Record<Lang, string> = { fr: 'fr-CH', de: 'de-CH', it: 'it-CH', en: 'en-GB', es: 'es-ES', pt: 'pt-BR', hi: 'hi-IN', ar: 'ar-u-nu-latn', th: 'th-TH', ja: 'ja-JP', uk: 'uk-UA', ko: 'ko-KR', ru: 'ru-RU', zh: 'zh-CN', pl: 'pl-PL', tr: 'tr-TR', id: 'id-ID', nl: 'nl-NL', vi: 'vi-VN' }

function formaterDate(ms: number, lang: Lang): string {
  return new Date(ms).toLocaleString(LOCALE[lang], { dateStyle: 'medium', timeStyle: 'short' })
}

export default function RechercherPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  // null = pas encore su ; true/false = IndexedDB indisponible ou non.
  const [modeSession, setModeSession] = useState<boolean | null>(null)
  const [stats, setStats] = useState<StatistiquesArmoire | null>(null)

  // Mode sans persistance (IndexedDB refusé) : tout vit en mémoire, pour la
  // durée de cet onglet seulement.
  const [pagesSession, setPagesSession] = useState<PageIndexee[]>([])
  const [fichiersSession, setFichiersSession] = useState<FichierIndexe[]>([])
  const idsSessionVus = useRef<Set<string>>(new Set())

  // Fichiers gardés en mémoire pour cette session, pour pouvoir rendre un
  // aperçu — jamais écrits dans l'index (voir armoire.ts).
  const fichiersEnMemoire = useRef<Map<string, File>>(new Map())

  const [dragOver, setDragOver] = useState(false)
  const [enCours, setEnCours] = useState(false)
  const [progression, setProgression] = useState<Progression | null>(null)
  const [resume, setResume] = useState<Resume | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  const [query, setQuery] = useState('')
  const [resultats, setResultats] = useState<ResultatRecherche[] | null>(null)

  const [apercu, setApercu] = useState<{
    resultat: ResultatRecherche
    dataUrl: string | null
    chargement: boolean
    indisponible: boolean
  } | null>(null)

  const [confirmationEffacement, setConfirmationEffacement] = useState(false)

  const dossierInputRef = useRef<HTMLInputElement>(null)
  const fichiersInputRef = useRef<HTMLInputElement>(null)

  // Détection d'IndexedDB et chargement des statistiques existantes — jamais
  // au rendu, seulement une fois la page montée dans le navigateur.
  useEffect(() => {
    let annule = false
    ;(async () => {
      try {
        await ouvrirArmoire()
        const s = await statistiques()
        if (!annule) {
          setModeSession(false)
          setStats(s)
        }
      } catch {
        if (!annule) {
          setModeSession(true)
          setStats(calculerStatistiques([], []))
        }
      }
    })()
    return () => {
      annule = true
    }
  }, [])

  // Recherche instantanée dès deux caractères. Redéclenchée après chaque
  // indexation (dépendance sur `stats`) pour que de nouveaux résultats
  // apparaissent sans retaper la requête.
  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      setResultats(q.length === 0 ? null : [])
      return
    }
    let annule = false
    ;(async () => {
      try {
        const r = modeSession ? rechercherDansPages(query, pagesSession) : await rechercher(query)
        if (!annule) setResultats(r)
      } catch {
        if (!annule) setResultats([])
      }
    })()
    return () => {
      annule = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, modeSession, pagesSession, stats])

  async function traiterFichiers(liste: File[]) {
    const tous = liste
    const pdfs = tous.filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'),
    )
    const nbIgnoresNonPdf = tous.length - pdfs.length
    if (pdfs.length === 0) {
      if (nbIgnoresNonPdf > 0) {
        setResume({
          nbOk: 0,
          nbDejaIndexe: 0,
          nbIgnoresNonPdf,
          nbPagesSansTexte: 0,
          erreurs: [],
          annule: false,
        })
      }
      return
    }

    marquerDepot()
    setResume(null)
    setEnCours(true)
    const controller = new AbortController()
    controllerRef.current = controller

    let nbOk = 0
    let nbDejaIndexe = 0
    let nbPagesSansTexte = 0
    let annuleTot = false
    const erreurs: { nom: string; type: 'chiffre' | 'invalide' }[] = []

    // Accumulateurs locaux plutôt que des mises à jour d'état à chaque
    // fichier : plus rapide sur un dossier de deux cents PDF, et surtout
    // sûr — lire l'état React entre deux `await` renverrait une valeur
    // périmée.
    const nouvellesPages: PageIndexee[] = []
    const nouveauxFichiers: FichierIndexe[] = []

    for (let i = 0; i < pdfs.length; i++) {
      const file = pdfs[i]
      setProgression({
        fichier: file.name,
        indexFichier: i + 1,
        totalFichiers: pdfs.length,
        page: 0,
        totalPages: 0,
      })
      if (controller.signal.aborted) {
        annuleTot = true
        break
      }

      const majProgression = (page: number, total: number) =>
        setProgression((p) => (p ? { ...p, page, totalPages: total } : p))

      const id = `${file.name}::${file.size}::${file.lastModified}`

      if (modeSession) {
        if (idsSessionVus.current.has(id)) {
          nbDejaIndexe++
          continue
        }
        const resultat = await extrairePagesTexte(file, majProgression, controller.signal)
        if (resultat.statut === 'annule') {
          annuleTot = true
          break
        }
        if (resultat.statut === 'erreur') {
          erreurs.push({ nom: file.name, type: resultat.type })
          continue
        }
        idsSessionVus.current.add(id)
        fichiersEnMemoire.current.set(id, file)
        nouvellesPages.push(...resultat.pages)
        nouveauxFichiers.push({
          id,
          nom: file.name,
          taille: file.size,
          dateModifiee: file.lastModified,
          nbPages: resultat.nbPages,
          pagesSansTexte: resultat.pagesSansTexte,
          dateIndexation: Date.now(),
        })
        nbOk++
        nbPagesSansTexte += resultat.pagesSansTexte
      } else {
        const resultat = await indexerFichier(file, majProgression, controller.signal)
        if (resultat.statut === 'annule') {
          annuleTot = true
          break
        }
        if (resultat.statut === 'erreur') {
          erreurs.push({ nom: file.name, type: resultat.type })
          continue
        }
        if (resultat.statut === 'deja-indexe') {
          nbDejaIndexe++
          continue
        }
        fichiersEnMemoire.current.set(id, file)
        nbOk++
        nbPagesSansTexte += resultat.pagesSansTexte
      }
    }

    controllerRef.current = null
    setEnCours(false)
    setProgression(null)
    setResume({ nbOk, nbDejaIndexe, nbIgnoresNonPdf, nbPagesSansTexte, erreurs, annule: annuleTot })

    if (modeSession) {
      const pagesFinales = [...pagesSession, ...nouvellesPages]
      const fichiersFinaux = [...fichiersSession, ...nouveauxFichiers]
      setPagesSession(pagesFinales)
      setFichiersSession(fichiersFinaux)
      setStats(calculerStatistiques(fichiersFinaux, pagesFinales))
    } else {
      try {
        setStats(await statistiques())
      } catch {
        // Rien à faire : les statistiques réapparaîtront à la prochaine action.
      }
    }
  }

  function annulerIndexation() {
    controllerRef.current?.abort()
  }

  async function ouvrirApercu(resultat: ResultatRecherche) {
    setApercu({ resultat, dataUrl: null, chargement: true, indisponible: false })
    const file = fichiersEnMemoire.current.get(resultat.fichierId)
    if (!file) {
      setApercu({ resultat, dataUrl: null, chargement: false, indisponible: true })
      return
    }
    try {
      const bytes = new Uint8Array(await file.arrayBuffer())
      const doc = await openPdfJsDoc(bytes)
      const { canvas } = await renderPageToCanvas(doc, resultat.pageIndex, 1.2)
      const dataUrl = canvas.toDataURL('image/png')
      await closePdfJsDoc(doc)
      setApercu({ resultat, dataUrl, chargement: false, indisponible: false })
    } catch {
      setApercu({ resultat, dataUrl: null, chargement: false, indisponible: true })
    }
  }

  async function effacer() {
    if (modeSession) {
      setPagesSession([])
      setFichiersSession([])
      idsSessionVus.current.clear()
    } else {
      try {
        await effacerArmoire()
      } catch {
        // Rien à faire de plus : l'utilisateur reverra l'échec via les
        // statistiques, qui resteront celles d'avant l'effacement.
      }
    }
    fichiersEnMemoire.current.clear()
    setResultats(null)
    setQuery('')
    setResume(null)
    setApercu(null)
    setConfirmationEffacement(false)
    if (modeSession) {
      setStats(calculerStatistiques([], []))
    } else {
      try {
        setStats(await statistiques())
      } catch {
        setStats(calculerStatistiques([], []))
      }
    }
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-6">
        <p className="text-sm leading-relaxed text-ink-600">{t.intro}</p>

        {modeSession && (
          <div className="rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 text-xs leading-relaxed text-ink-700">
            {t.sessionModeWarning}
          </div>
        )}

        {/* Zone de dépôt : dossier entier (webkitdirectory) ou plusieurs
            fichiers, par clic ou glisser-déposer. Composant propre à cet
            outil plutôt que FileDropzone : il faut compter les fichiers
            non-PDF ignorés, ce que FileDropzone ne renvoie pas. */}
        <div
          role="group"
          aria-label={t.dropTitle}
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragOver(false)
            if (e.dataTransfer.files.length > 0) void traiterFichiers([...e.dataTransfer.files])
          }}
          className={`flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed px-8 py-12 text-center transition-all duration-200 ${
            dragOver
              ? 'border-gold-400 bg-gold-400/10 scale-[1.01]'
              : 'border-ink-900/15 bg-vellum-100/60'
          }`}
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-ink-900 text-vellum-50">
            <FolderOpen className="size-6" />
          </span>
          <div>
            <p className="text-lg font-semibold text-ink-900">
              {dragOver ? t.dragActive : t.dropTitle}
            </p>
            <p className="mt-1 text-sm text-ink-500">{t.dropHint}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" onClick={() => dossierInputRef.current?.click()}>
              <FolderOpen className="size-4" />
              {t.folderButton}
            </Button>
            <Button variant="ghost" onClick={() => fichiersInputRef.current?.click()}>
              <FileSearch className="size-4" />
              {t.filesButton}
            </Button>
          </div>
          <input
            ref={dossierInputRef}
            type="file"
            multiple
            // @ts-expect-error webkitdirectory n'est pas dans le typage standard des attributs input
            webkitdirectory="true"
            directory=""
            className="hidden"
            onChange={(e) => {
              if (e.target.files) void traiterFichiers([...e.target.files])
              e.target.value = ''
            }}
          />
          <input
            ref={fichiersInputRef}
            type="file"
            multiple
            accept="application/pdf"
            className="hidden"
            onChange={(e) => {
              if (e.target.files) void traiterFichiers([...e.target.files])
              e.target.value = ''
            }}
          />
        </div>

        {enCours && progression && (
          <div className="flex flex-col gap-3 rounded-xl bg-vellum-100 px-5 py-4">
            <div className="flex items-center gap-3">
              <Loader2 className="size-4 shrink-0 animate-spin text-gold-500" />
              <p className="min-w-0 flex-1 truncate text-sm font-medium text-ink-900">
                {t.indexingProgress(progression.indexFichier, progression.totalFichiers, progression.fichier)}
              </p>
            </div>
            {progression.totalPages > 0 && (
              <div className="flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-900/10">
                  <div
                    className="h-full rounded-full bg-gold-400 transition-all"
                    style={{ width: `${(progression.page / progression.totalPages) * 100}%` }}
                  />
                </div>
                <span className="shrink-0 text-xs text-ink-500">
                  {t.indexingPage(progression.page, progression.totalPages)}
                </span>
              </div>
            )}
            <Button variant="ghost" onClick={annulerIndexation} className="self-start">
              <X className="size-4" />
              {t.cancelButton}
            </Button>
          </div>
        )}

        {resume && !enCours && (
          <div className="flex flex-col gap-2 rounded-xl border border-ink-900/10 bg-white px-5 py-4 text-sm text-ink-700">
            {resume.annule && <p className="font-medium text-ink-900">{t.summaryCancelled}</p>}
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {resume.nbOk > 0 && <li>{t.summaryOk(resume.nbOk)}</li>}
              {resume.nbDejaIndexe > 0 && <li>{t.summaryAlready(resume.nbDejaIndexe)}</li>}
              {resume.nbIgnoresNonPdf > 0 && <li>{t.summaryIgnoredNonPdf(resume.nbIgnoresNonPdf)}</li>}
              {resume.erreurs.length > 0 && <li>{t.summaryErrors(resume.erreurs.length)}</li>}
            </ul>
            {resume.nbPagesSansTexte > 0 && (
              <p className="text-xs text-ink-500">
                {t.pagesWithoutText(resume.nbPagesSansTexte)}{' '}
                <Link
                  to={withLang('/outils/ocr', lang)}
                  className="underline decoration-ink-400/40 underline-offset-2"
                >
                  {t.ocrLinkLabel}
                </Link>
                .
              </p>
            )}
            {resume.erreurs.length > 0 && (
              <ul className="mt-1 flex flex-col gap-0.5 text-xs text-ink-500">
                {resume.erreurs.map((e) => (
                  <li key={e.nom}>
                    {e.type === 'chiffre' ? t.errorEncrypted(e.nom) : t.errorInvalid(e.nom)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Recherche */}
        <div className="flex flex-col gap-3">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full rounded-full border border-ink-900/15 bg-white py-3 pl-10 pr-4 text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            />
          </label>

          {query.trim().length === 1 && (
            <p className="text-xs text-ink-500">{t.searchHintMinChars}</p>
          )}

          {resultats !== null && (
            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium text-ink-500">{t.resultsCount(resultats.length)}</p>
              {resultats.length === 0 ? (
                <p className="text-sm text-ink-500">{t.noResults}</p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {resultats.map((r) => (
                    <li key={`${r.fichierId}::${r.pageIndex}`}>
                      <button
                        type="button"
                        onClick={() => void ouvrirApercu(r)}
                        className="w-full cursor-pointer rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-left transition hover:border-gold-400/60 hover:bg-vellum-100/60"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="min-w-0 truncate text-sm font-semibold text-ink-900">
                            {t.resultFileLabel(r.nomFichier, r.pageIndex + 1)}
                          </p>
                          <span className="shrink-0 text-xs text-ink-500">
                            {t.occurrencesLabel(r.occurrences)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-600">
                          {r.extrait.avant}
                          <mark className="rounded bg-gold-300/60 px-0.5 text-ink-900">
                            {r.extrait.trouve}
                          </mark>
                          {r.extrait.apres}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {apercu && (
          <div className="flex flex-col gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-ink-900">
                {t.resultFileLabel(apercu.resultat.nomFichier, apercu.resultat.pageIndex + 1)}
              </p>
              <button
                type="button"
                onClick={() => setApercu(null)}
                className="cursor-pointer text-ink-500 transition hover:text-ink-900"
                aria-label={t.closePreview}
              >
                <X className="size-4" />
              </button>
            </div>
            {apercu.chargement && (
              <p className="flex items-center gap-2 text-xs text-ink-500">
                <Loader2 className="size-3.5 animate-spin" />
                {t.previewLoading}
              </p>
            )}
            {!apercu.chargement && apercu.indisponible && (
              <p className="text-xs italic text-ink-500">{t.previewUnavailable}</p>
            )}
            {!apercu.chargement && apercu.dataUrl && (
              <img
                src={apercu.dataUrl}
                alt=""
                className="mx-auto max-h-[60vh] rounded-lg border border-ink-900/10 shadow-card"
              />
            )}
          </div>
        )}

        {/* Gestion de l'index */}
        <div className="flex flex-col gap-3 border-t border-ink-900/10 pt-5">
          <h2 className="text-sm font-semibold text-ink-900">{t.statsHeading}</h2>
          {stats && (stats.nbFichiers > 0 ? (
            <ul className="flex flex-col gap-1 text-sm text-ink-700">
              <li>{t.statsFiles(stats.nbFichiers)}</li>
              <li>{t.statsPages(stats.nbPages)}</li>
              <li>{t.statsSize(formatBytes(stats.tailleApproxOctets, lang))}</li>
              {stats.dateDerniereIndexation !== null && (
                <li>{t.statsLastIndexed(formaterDate(stats.dateDerniereIndexation, lang))}</li>
              )}
            </ul>
          ) : (
            <p className="text-sm text-ink-500">{t.statsNever}</p>
          ))}

          {stats && stats.nbFichiers > 0 && (
            <div>
              {!confirmationEffacement ? (
                <Button variant="ghost" onClick={() => setConfirmationEffacement(true)}>
                  <Trash2 className="size-4" />
                  {t.clearButton}
                </Button>
              ) : (
                <div className="flex flex-col gap-2 rounded-xl border border-red-800/20 bg-red-50 px-4 py-3">
                  <p className="text-sm text-red-900">{t.clearConfirmQuestion}</p>
                  <div className="flex gap-3">
                    <Button variant="primary" onClick={() => void effacer()}>
                      {t.clearConfirmYes}
                    </Button>
                    <Button variant="ghost" onClick={() => setConfirmationEffacement(false)}>
                      {t.clearConfirmNo}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="text-xs leading-relaxed text-ink-500">{t.honestyLine}</p>
        </div>
      </div>
    </ToolShell>
  )
}
