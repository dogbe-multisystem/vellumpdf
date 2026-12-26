import { useEffect, useRef, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Sparkles, Loader2, Square, Trash2, TriangleAlert } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { readFileBytes, openPdfJsDoc, closePdfJsDoc, downloadBlob } from '../../lib/pdf'
import {
  decouperEnTranches,
  documentEstLong,
  selectionnerTranchesPertinentes,
  construirePromptResume,
  construirePromptResumePartiel,
  construirePromptResumeDesResumes,
  construirePromptReponse,
  construirePromptExtraction,
  construirePromptTraduction,
  maxTokensResume,
  maxTokensReponse,
  maxTokensExtraction,
  maxTokensTraduction,
  parserExtraction,
  releverDatesEtMontants,
  fusionnerExtractions,
  phraseDecoupage,
  type Tranche,
  type ElementExtrait,
  construirePromptFiches,
  maxTokensFiches,
  parserFiches,
  fichesEnTexteTabule,
  TRANCHES_FICHES_MAX,
  type Fiche,
} from '../../lib/assistant'
import { langFromPath, withLang, LANGS, type Lang } from '../../lib/i18n'
import { confierDernierDepot } from '../../lib/relais'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { ErrorNote, SegmentedControl, TemoinReseau } from '../../components/tool-ui'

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

/** Pluriel ukrainien à trois formes : 1, 21… / 2-4 (sauf 12-14) / le reste. */
function formaUk(n: number, odyn: string, kilka: string, bahato: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odyn
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return bahato
}

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

/**
 * WebLLM décrit sa progression en anglais (« Fetching param cache[8/30]: 227MB
 * fetched… »). On n'en garde que les faits — mégaoctets reçus, lecture du
 * cache, compilation sur la carte graphique — reformulés dans la langue de
 * l'interface. Un texte non reconnu n'est jamais affiché tel quel.
 */
function etapeChargement(
  texte: string,
  l: { mo: string; cache: string; gpu: string; debut: string },
): string {
  const mo = texte.match(/(\d+)\s*MB fetched/i)
  if (mo) return `${mo[1]} ${l.mo}`
  if (/cache/i.test(texte) && /load/i.test(texte)) return l.cache
  if (/shader|gpu|compil|init/i.test(texte)) return l.gpu
  return l.debut
}


const tool = getTool('assistant')!

/** Identifiants exacts des modèles WebLLM (voir `webllm.prebuiltAppConfig`). */
const MODELE_STANDARD = 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC'
const MODELE_PRECIS = 'Phi-3.5-mini-instruct-q4f16_1-MLC'

/** 2 Go, seuil sous lequel le modèle « plus précis » n'est même pas proposé. */
const SEUIL_VRAM_PRECIS = 2 * 1024 * 1024 * 1024
/**
 * WebLLM demande 10 tampons de stockage par étape (`maxStorageBuffersPerShaderStage`)
 * et certains noyaux du modèle en utilisent réellement 10 : avec moins, le
 * chargement échoue tard, sur `PipelineLayout … invalid`. Firefox 156 sur Mac
 * n'en offre que 9 (vérifié le 29.09.2026) ; Chrome et Safari 26 en donnent
 * davantage sur la même machine.
 */
const TAMPONS_STOCKAGE_REQUIS = 10

type EtatMoteur = 'verification' | 'indisponible' | 'limite' | 'a_choisir' | 'telechargement' | 'pret' | 'erreur'
/** Plateforme du visiteur, pour adapter le conseil quand WebGPU manque. */
type Plateforme = 'androidFirefox' | 'android' | 'ios' | 'desktop'
type Fonction = 'resume' | 'question' | 'extraction' | 'traduction' | 'fiches'

interface Copy {
  dropLabel: string
  replaceLabel: string
  dropHint: string
  pageCountLabel: (n: number) => string
  disclaimer: string
  noWebgpuTitle: string
  /** Première phrase : pourquoi WebGPU est requis. */
  noWebgpuLead: string
  /** Conseil selon la plateforme détectée au moment du refus. */
  noWebgpuHints: Record<Plateforme, string>
  webgpuLimiteTitle: string
  webgpuLimiteLead: string
  /** Dernière phrase : aucun repli par serveur. */
  noWebgpuTail: string
  memoryWarning: string
  modelChoiceTitle: string
  modelStandardLabel: string
  modelPreciseLabel: string
  alreadyCached: string
  downloadButton: (mo: number) => string
  loadButton: string
  deleteModelButton: string
  modelDeleted: string
  progress: (pct: number, text: string) => string
  tabs: Record<Fonction, string>
  resumeButton: string
  questionPlaceholder: string
  askButton: string
  extractButton: string
  translateButton: string
  translatePlaceholder: string
  translateTargetLabel: string
  stopButton: string
  busySummarizing: string
  busyAnswering: string
  busyExtracting: string
  busyTranslating: string
  busyFlashcards: (fait: number, total: number) => string
  flashcardsButton: string
  flashcardsIntro: string
  flashcardsEmpty: string
  showAnswer: string
  hideAnswer: string
  foundInDocument: string
  toCheck: string
  exportAnki: string
  exportNote: string
  flashcardsPartial: (lues: number, total: number) => string
  extractionEmpty: string
  extractionType: string
  extractionValue: string
  extractionContext: string
  ecartesMessage: (n: number) => string
  errorNoText: string
  errorNoTextLink: string
  errorPassword: string
  errorGeneric: string
  errorModel: string
  langNames: Record<Lang, string>
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    replaceLabel: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    disclaimer:
      'Un petit modèle qui tourne sur votre appareil : un résumé fidèle, pas un avis de juriste. Vérifiez toujours dans le document.',
    noWebgpuTitle: 'Votre navigateur n’expose pas WebGPU',
    noWebgpuLead: 'L’assistant a besoin de WebGPU pour calculer sur votre carte graphique.',
    noWebgpuHints: {
      androidFirefox: 'Firefox pour Android n’expose pas encore WebGPU : ouvrez cette page dans Chrome, Edge ou Samsung Internet (Android 12 ou plus récent).',
      android: 'Sur Android, WebGPU demande Chrome, Edge ou Samsung Internet à jour, sur Android 12 ou plus récent ; certains appareils en restent exclus.',
      ios: 'Sur iPhone et iPad, WebGPU demande iOS 26 ou plus récent : mettez l’appareil à jour, puis rouvrez cette page dans Safari.',
      desktop: 'Utilisez une version récente de Chrome ou Edge, Safari 26, ou une version récente de Firefox.',
    },
    webgpuLimiteTitle: 'Votre navigateur limite WebGPU',
    webgpuLimiteLead: 'Le modèle a besoin de 10 tampons de stockage par étape de calcul ; ce navigateur n’en offre que {n}. C’est le cas de Firefox sur ordinateur aujourd’hui : ouvrez cette page dans Chrome, Edge ou Safari 26.',
    noWebgpuTail: 'Il n’existe pas de repli par serveur : sans WebGPU, cet outil reste inutilisable ici, plutôt que d’envoyer votre document ailleurs.',
    memoryWarning:
      'Votre appareil signale moins de 4 Go de mémoire : le modèle peut charger lentement ou échouer. Vous pouvez tout de même essayer.',
    modelChoiceTitle: 'Choisissez un modèle',
    modelStandardLabel: 'Standard',
    modelPreciseLabel: 'Plus précis',
    alreadyCached: 'déjà sur cet appareil',
    downloadButton: (mo) => `Télécharger le modèle (≈ ${mo} Mo, une fois, reste dans le cache du navigateur)`,
    loadButton: 'Charger le modèle',
    deleteModelButton: 'Supprimer le modèle de cet appareil',
    modelDeleted: 'Modèle supprimé de cet appareil.',
    progress: (pct, text) => `${Math.round(pct * 100)} % — ${etapeChargement(text, { mo: 'Mo téléchargés', cache: 'lecture depuis le cache de cet appareil', gpu: 'préparation sur la carte graphique', debut: 'préparation du téléchargement' })}`,
    tabs: { resume: 'Résumer', question: 'Poser une question', extraction: 'Dates et montants', traduction: 'Traduire', fiches: 'Fiches de révision' },
    resumeButton: 'Résumer le document',
    questionPlaceholder: 'Votre question sur le document…',
    askButton: 'Poser la question',
    extractButton: 'Extraire les dates et les montants',
    translateButton: 'Traduire',
    translatePlaceholder: 'Collez ou tapez le passage à traduire…',
    translateTargetLabel: 'Langue cible',
    stopButton: 'Arrêter',
    busySummarizing: 'Résumé en cours…',
    busyAnswering: 'Réponse en cours…',
    busyExtracting: 'Extraction en cours…',
    busyTranslating: 'Traduction en cours…',
    extractionEmpty: 'Aucune date ni aucun montant retrouvé littéralement dans le document.',
    extractionType: 'Type',
    extractionValue: 'Valeur',
    extractionContext: 'Contexte',
    ecartesMessage: (n) =>
      `${n} élément${n > 1 ? 's' : ''} proposé${n > 1 ? 's' : ''} par le modèle et introuvable${n > 1 ? 's' : ''} dans le document ${n > 1 ? 'ont' : 'a'} été écarté${n > 1 ? 's' : ''}.`,
    errorNoText:
      'Ce PDF ne contient pas assez de texte pour être résumé ou questionné : il s’agit probablement d’un document scanné.',
    errorNoTextLink: 'Rendre ce PDF lisible (OCR)',
    errorPassword: 'Ce PDF est protégé par mot de passe : son texte ne peut pas être extrait.',
    errorGeneric: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorModel: 'Le modèle n’a pas pu répondre. Réessayez, ou choisissez l’autre modèle.',
    langNames: { fr: 'français', de: 'allemand', it: 'italien', en: 'anglais', es: 'espagnol', pt: 'portugais', vi: 'vietnamien', nl: 'néerlandais', id: 'indonésien', tr: 'turc', pl: 'polonais', ru: 'russe', uk: 'ukrainien', ja: 'japonais', ko: 'coréen', zh: 'chinois', ar: 'arabe', hi: 'hindi', th: 'thaï' },
    busyFlashcards: (fait, total) => `Fiches en cours : partie ${fait} sur ${total}…`,
    flashcardsButton: 'Créer les fiches',
    flashcardsIntro:
      'Des questions-réponses tirées du document, pour réviser. Chaque réponse est comparée au texte du document.',
    flashcardsEmpty:
      'Le modèle n’a produit aucune fiche exploitable. Réessayez, ou choisissez le modèle « plus précis ».',
    showAnswer: 'Voir la réponse',
    hideAnswer: 'Masquer la réponse',
    foundInDocument: 'trouvée dans le document',
    toCheck: 'à vérifier dans le cours',
    exportAnki: 'Télécharger pour Anki (.txt)',
    exportNote:
      'Un fichier texte, une fiche par ligne : Anki, Quizlet et Mnemosyne l’importent tel quel.',
    flashcardsPartial: (lues, total) => `Fiches tirées des ${lues} premières parties sur ${total} : le document est long.`,
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    replaceLabel: 'PDF ersetzen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    disclaimer:
      'Ein kleines Modell, das auf Ihrem Gerät läuft: eine wortgetreue Zusammenfassung, keine juristische Einschätzung. Prüfen Sie stets im Dokument nach.',
    noWebgpuTitle: 'Ihr Browser bietet kein WebGPU',
    noWebgpuLead: 'Der Assistent benötigt WebGPU, um auf Ihrer Grafikkarte zu rechnen.',
    noWebgpuHints: {
      androidFirefox: 'Firefox für Android bietet noch kein WebGPU: Öffnen Sie diese Seite in Chrome, Edge oder Samsung Internet (Android 12 oder neuer).',
      android: 'Unter Android setzt WebGPU ein aktuelles Chrome, Edge oder Samsung Internet auf Android 12 oder neuer voraus; einzelne Geräte bleiben ausgeschlossen.',
      ios: 'Auf iPhone und iPad setzt WebGPU iOS 26 oder neuer voraus: Aktualisieren Sie das Gerät und öffnen Sie diese Seite dann erneut in Safari.',
      desktop: 'Verwenden Sie eine aktuelle Version von Chrome oder Edge, Safari 26 oder eine aktuelle Version von Firefox.',
    },
    webgpuLimiteTitle: 'Ihr Browser beschränkt WebGPU',
    webgpuLimiteLead: 'Das Modell braucht 10 Speicherpuffer pro Rechenstufe; dieser Browser bietet nur {n}. Das gilt heute für Firefox auf dem Computer: Öffnen Sie diese Seite in Chrome, Edge oder Safari 26.',
    noWebgpuTail: 'Es gibt keinen Server-Rückgriff: ohne WebGPU bleibt dieses Werkzeug hier unbenutzbar, statt Ihr Dokument anderswohin zu senden.',
    memoryWarning:
      'Ihr Gerät meldet weniger als 4 GB Speicher: Das Modell kann langsam laden oder fehlschlagen. Sie können es trotzdem versuchen.',
    modelChoiceTitle: 'Wählen Sie ein Modell',
    modelStandardLabel: 'Standard',
    modelPreciseLabel: 'Präziser',
    alreadyCached: 'bereits auf diesem Gerät',
    downloadButton: (mo) => `Modell herunterladen (≈ ${mo} MB, einmalig, bleibt im Browser-Cache)`,
    loadButton: 'Modell laden',
    deleteModelButton: 'Modell von diesem Gerät entfernen',
    modelDeleted: 'Modell von diesem Gerät entfernt.',
    progress: (pct, text) => `${Math.round(pct * 100)} % — ${etapeChargement(text, { mo: 'MB heruntergeladen', cache: 'aus dem Cache dieses Geräts gelesen', gpu: 'Vorbereitung auf der Grafikkarte', debut: 'Download wird vorbereitet' })}`,
    tabs: { resume: 'Zusammenfassen', question: 'Frage stellen', extraction: 'Daten und Beträge', traduction: 'Übersetzen', fiches: 'Lernkarten' },
    resumeButton: 'Dokument zusammenfassen',
    questionPlaceholder: 'Ihre Frage zum Dokument…',
    askButton: 'Frage stellen',
    extractButton: 'Daten und Beträge extrahieren',
    translateButton: 'Übersetzen',
    translatePlaceholder: 'Fügen Sie den zu übersetzenden Abschnitt ein…',
    translateTargetLabel: 'Zielsprache',
    stopButton: 'Stopp',
    busySummarizing: 'Zusammenfassung läuft…',
    busyAnswering: 'Antwort läuft…',
    busyExtracting: 'Extraktion läuft…',
    busyTranslating: 'Übersetzung läuft…',
    extractionEmpty: 'Kein Datum und kein Betrag wortwörtlich im Dokument wiedergefunden.',
    extractionType: 'Typ',
    extractionValue: 'Wert',
    extractionContext: 'Kontext',
    ecartesMessage: (n) =>
      `${n} vom Modell vorgeschlagene${n > 1 ? '' : 's'} Element${n > 1 ? 'e' : ''}, ${n > 1 ? 'die' : 'das'} im Dokument nicht wiedergefunden wurde${n > 1 ? 'n' : ''}, wurde${n > 1 ? 'n' : ''} verworfen.`,
    errorNoText:
      'Dieses PDF enthält nicht genug Text, um zusammengefasst oder befragt zu werden: Es handelt sich wahrscheinlich um ein gescanntes Dokument.',
    errorNoTextLink: 'Dieses PDF lesbar machen (OCR)',
    errorPassword: 'Dieses PDF ist passwortgeschützt: Sein Text kann nicht extrahiert werden.',
    errorGeneric: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorModel: 'Das Modell konnte nicht antworten. Versuchen Sie es erneut oder wählen Sie das andere Modell.',
    langNames: { fr: 'Französisch', de: 'Deutsch', it: 'Italienisch', en: 'Englisch', es: 'Spanisch', pt: 'Portugiesisch', vi: 'Vietnamesisch', nl: 'Niederländisch', id: 'Indonesisch', tr: 'Türkisch', pl: 'Polnisch', ru: 'Russisch', uk: 'Ukrainisch', ja: 'Japanisch', ko: 'Koreanisch', zh: 'Chinesisch', ar: 'Arabisch', hi: 'Hindi', th: 'Thailändisch' },
    busyFlashcards: (fait, total) => `Lernkarten werden erstellt: Teil ${fait} von ${total}…`,
    flashcardsButton: 'Lernkarten erstellen',
    flashcardsIntro:
      'Fragen und Antworten aus dem Dokument, zum Lernen. Jede Antwort wird mit dem Text des Dokuments verglichen.',
    flashcardsEmpty:
      'Das Modell hat keine verwertbare Karte erzeugt. Versuchen Sie es erneut oder wählen Sie das Modell «Präziser».',
    showAnswer: 'Antwort zeigen',
    hideAnswer: 'Antwort verbergen',
    foundInDocument: 'im Dokument gefunden',
    toCheck: 'im Kurs prüfen',
    exportAnki: 'Für Anki herunterladen (.txt)',
    exportNote:
      'Eine Textdatei, eine Karte pro Zeile: Anki, Quizlet und Mnemosyne importieren sie direkt.',
    flashcardsPartial: (lues, total) => `Karten aus den ersten ${lues} von ${total} Teilen: Das Dokument ist lang.`,
  },
  it: {
    dropLabel: 'Depositi qui il Suo PDF',
    replaceLabel: 'Sostituire il PDF',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    disclaimer:
      'Un piccolo modello che gira sul Suo dispositivo: un riassunto fedele, non un parere legale. Verifichi sempre nel documento.',
    noWebgpuTitle: 'Il Suo browser non espone WebGPU',
    noWebgpuLead: 'L’assistente necessita di WebGPU per calcolare sulla Sua scheda grafica.',
    noWebgpuHints: {
      androidFirefox: 'Firefox per Android non espone ancora WebGPU: apra questa pagina in Chrome, Edge o Samsung Internet (Android 12 o successivo).',
      android: 'Su Android, WebGPU richiede Chrome, Edge o Samsung Internet aggiornati, su Android 12 o successivo; alcuni dispositivi restano esclusi.',
      ios: 'Su iPhone e iPad, WebGPU richiede iOS 26 o successivo: aggiorni il dispositivo, poi riapra questa pagina in Safari.',
      desktop: 'Utilizzi una versione recente di Chrome o Edge, Safari 26, oppure una versione recente di Firefox.',
    },
    webgpuLimiteTitle: 'Il suo browser limita WebGPU',
    webgpuLimiteLead: 'Il modello richiede 10 buffer di archiviazione per fase di calcolo; questo browser ne offre solo {n}. È il caso di Firefox su computer oggi: apra questa pagina in Chrome, Edge o Safari 26.',
    noWebgpuTail: 'Non esiste un ripiego lato server: senza WebGPU questo strumento resta qui inutilizzabile, invece di inviare il Suo documento altrove.',
    memoryWarning:
      'Il Suo dispositivo segnala meno di 4 GB di memoria: il modello potrebbe caricarsi lentamente o non riuscire. Può comunque provare.',
    modelChoiceTitle: 'Scelga un modello',
    modelStandardLabel: 'Standard',
    modelPreciseLabel: 'Più preciso',
    alreadyCached: 'già su questo dispositivo',
    downloadButton: (mo) => `Scaricare il modello (≈ ${mo} MB, una volta sola, resta nella cache del browser)`,
    loadButton: 'Caricare il modello',
    deleteModelButton: 'Eliminare il modello da questo dispositivo',
    modelDeleted: 'Modello eliminato da questo dispositivo.',
    progress: (pct, text) => `${Math.round(pct * 100)} % — ${etapeChargement(text, { mo: 'MB scaricati', cache: 'lettura dalla cache di questo dispositivo', gpu: 'preparazione sulla scheda grafica', debut: 'preparazione del download' })}`,
    tabs: { resume: 'Riassumere', question: 'Fare una domanda', extraction: 'Date e importi', traduction: 'Tradurre', fiches: 'Schede di ripasso' },
    resumeButton: 'Riassumere il documento',
    questionPlaceholder: 'La Sua domanda sul documento…',
    askButton: 'Porre la domanda',
    extractButton: 'Estrarre date e importi',
    translateButton: 'Tradurre',
    translatePlaceholder: 'Incolli o digiti il passaggio da tradurre…',
    translateTargetLabel: 'Lingua di destinazione',
    stopButton: 'Fermare',
    busySummarizing: 'Riassunto in corso…',
    busyAnswering: 'Risposta in corso…',
    busyExtracting: 'Estrazione in corso…',
    busyTranslating: 'Traduzione in corso…',
    extractionEmpty: 'Nessuna data né alcun importo ritrovato letteralmente nel documento.',
    extractionType: 'Tipo',
    extractionValue: 'Valore',
    extractionContext: 'Contesto',
    ecartesMessage: (n) =>
      `${n} element${n > 1 ? 'i proposti' : 'o proposto'} dal modello e non ${n > 1 ? 'ritrovati' : 'ritrovato'} nel documento ${n > 1 ? 'sono stati' : 'è stato'} scartat${n > 1 ? 'i' : 'o'}.`,
    errorNoText:
      'Questo PDF non contiene abbastanza testo per essere riassunto o interrogato: si tratta probabilmente di un documento scansionato.',
    errorNoTextLink: 'Renda leggibile questo PDF (OCR)',
    errorPassword: 'Questo PDF è protetto da password: il suo testo non può essere estratto.',
    errorGeneric: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorModel: 'Il modello non ha potuto rispondere. Riprovi, oppure scelga l’altro modello.',
    langNames: { fr: 'francese', de: 'tedesco', it: 'italiano', en: 'inglese', es: 'spagnolo', pt: 'portoghese', vi: 'vietnamita', nl: 'olandese', id: 'indonesiano', tr: 'turco', pl: 'polacco', ru: 'russo', uk: 'ucraino', ja: 'giapponese', ko: 'coreano', zh: 'cinese', ar: 'arabo', hi: 'hindi', th: 'thailandese' },
    busyFlashcards: (fait, total) => `Schede in corso: parte ${fait} di ${total}…`,
    flashcardsButton: 'Creare le schede',
    flashcardsIntro:
      'Domande e risposte tratte dal documento, per ripassare. Ogni risposta è confrontata con il testo del documento.',
    flashcardsEmpty:
      'Il modello non ha prodotto nessuna scheda utilizzabile. Riprovi, oppure scelga il modello «più preciso».',
    showAnswer: 'Vedere la risposta',
    hideAnswer: 'Nascondere la risposta',
    foundInDocument: 'trovata nel documento',
    toCheck: 'da verificare nel corso',
    exportAnki: 'Scaricare per Anki (.txt)',
    exportNote:
      'Un file di testo, una scheda per riga: Anki, Quizlet e Mnemosyne lo importano così com’è.',
    flashcardsPartial: (lues, total) => `Schede tratte dalle prime ${lues} parti su ${total}: il documento è lungo.`,
  },
  en: {
    dropLabel: 'Drop your PDF here',
    replaceLabel: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    disclaimer:
      'A small model that runs on your device: a faithful summary, not a legal opinion. Always check the document itself.',
    noWebgpuTitle: 'Your browser does not expose WebGPU',
    noWebgpuLead: 'The assistant needs WebGPU to compute on your graphics card.',
    noWebgpuHints: {
      androidFirefox: 'Firefox for Android does not expose WebGPU yet: open this page in Chrome, Edge or Samsung Internet (Android 12 or later).',
      android: 'On Android, WebGPU requires an up-to-date Chrome, Edge or Samsung Internet on Android 12 or later; some devices remain excluded.',
      ios: 'On iPhone and iPad, WebGPU requires iOS 26 or later: update the device, then reopen this page in Safari.',
      desktop: 'Use a recent version of Chrome or Edge, Safari 26, or a recent version of Firefox.',
    },
    webgpuLimiteTitle: 'Your browser limits WebGPU',
    webgpuLimiteLead: 'The model needs 10 storage buffers per compute stage; this browser offers only {n}. That is the case for Firefox on desktop today: open this page in Chrome, Edge or Safari 26.',
    noWebgpuTail: 'There is no server fallback: without WebGPU, this tool simply stays unusable here, rather than sending your document elsewhere.',
    memoryWarning:
      'Your device reports less than 4 GB of memory: the model may load slowly or fail. You can still try.',
    modelChoiceTitle: 'Choose a model',
    modelStandardLabel: 'Standard',
    modelPreciseLabel: 'More precise',
    alreadyCached: 'already on this device',
    downloadButton: (mo) => `Download the model (≈ ${mo} MB, once, stays in the browser cache)`,
    loadButton: 'Load the model',
    deleteModelButton: 'Delete the model from this device',
    modelDeleted: 'Model deleted from this device.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB downloaded', cache: 'reading from this device’s cache', gpu: 'preparing on the graphics card', debut: 'preparing the download' })}`,
    tabs: { resume: 'Summarize', question: 'Ask a question', extraction: 'Dates and amounts', traduction: 'Translate', fiches: 'Flashcards' },
    resumeButton: 'Summarize the document',
    questionPlaceholder: 'Your question about the document…',
    askButton: 'Ask the question',
    extractButton: 'Extract dates and amounts',
    translateButton: 'Translate',
    translatePlaceholder: 'Paste or type the passage to translate…',
    translateTargetLabel: 'Target language',
    stopButton: 'Stop',
    busySummarizing: 'Summarizing…',
    busyAnswering: 'Answering…',
    busyExtracting: 'Extracting…',
    busyTranslating: 'Translating…',
    extractionEmpty: 'No date and no amount found literally in the document.',
    extractionType: 'Type',
    extractionValue: 'Value',
    extractionContext: 'Context',
    ecartesMessage: (n) =>
      `${n} item${n > 1 ? 's' : ''} proposed by the model and not found in the document ${n > 1 ? 'were' : 'was'} discarded.`,
    errorNoText:
      'This PDF does not contain enough text to be summarized or questioned: it is probably a scanned document.',
    errorNoTextLink: 'Make this PDF readable (OCR)',
    errorPassword: 'This PDF is password-protected: its text cannot be extracted.',
    errorGeneric: 'This PDF cannot be read. Check that it is a valid file.',
    errorModel: 'The model could not answer. Try again, or choose the other model.',
    langNames: { fr: 'French', de: 'German', it: 'Italian', en: 'English', es: 'Spanish', pt: 'Portuguese', vi: 'Vietnamese', nl: 'Dutch', id: 'Indonesian', tr: 'Turkish', pl: 'Polish', ru: 'Russian', uk: 'Ukrainian', ja: 'Japanese', ko: 'Korean', zh: 'Chinese', ar: 'Arabic', hi: 'Hindi', th: 'Thai' },
    busyFlashcards: (fait, total) => `Making flashcards: part ${fait} of ${total}…`,
    flashcardsButton: 'Make flashcards',
    flashcardsIntro:
      'Questions and answers drawn from the document, for revision. Each answer is checked against the document’s text.',
    flashcardsEmpty:
      'The model produced no usable card. Try again, or choose the “more precise” model.',
    showAnswer: 'Show answer',
    hideAnswer: 'Hide answer',
    foundInDocument: 'found in the document',
    toCheck: 'check in your notes',
    exportAnki: 'Download for Anki (.txt)',
    exportNote:
      'A text file, one card per line: Anki, Quizlet and Mnemosyne import it as it is.',
    flashcardsPartial: (lues, total) => `Cards drawn from the first ${lues} of ${total} parts: the document is long.`,
  },
  es: {
    dropLabel: 'Suelte su PDF aquí',
    replaceLabel: 'Reemplazar el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    disclaimer:
      'Un modelo pequeño que se ejecuta en su dispositivo: un resumen fiel, no una opinión jurídica. Compruebe siempre el propio documento.',
    noWebgpuTitle: 'Su navegador no expone WebGPU',
    noWebgpuLead: 'El asistente necesita WebGPU para calcular en su tarjeta gráfica.',
    noWebgpuHints: {
      androidFirefox: 'Firefox para Android todavía no expone WebGPU: abra esta página en Chrome, Edge o Samsung Internet (Android 12 o posterior).',
      android: 'En Android, WebGPU requiere Chrome, Edge o Samsung Internet actualizados, en Android 12 o posterior; algunos dispositivos quedan excluidos.',
      ios: 'En iPhone y iPad, WebGPU requiere iOS 26 o posterior: actualice el dispositivo y vuelva a abrir esta página en Safari.',
      desktop: 'Utilice una versión reciente de Chrome o Edge, Safari 26, o una versión reciente de Firefox.',
    },
    webgpuLimiteTitle: 'Su navegador limita WebGPU',
    webgpuLimiteLead: 'El modelo necesita 10 búferes de almacenamiento por etapa de cálculo; este navegador solo ofrece {n}. Es el caso de Firefox en ordenador hoy: abra esta página en Chrome, Edge o Safari 26.',
    noWebgpuTail: 'No hay alternativa en el servidor: sin WebGPU, esta herramienta simplemente permanece inutilizable aquí, en lugar de enviar su documento a otro lugar.',
    memoryWarning:
      'Su dispositivo indica menos de 4 GB de memoria: el modelo puede cargarse lentamente o fallar. Aun así puede intentarlo.',
    modelChoiceTitle: 'Elija un modelo',
    modelStandardLabel: 'Estándar',
    modelPreciseLabel: 'Más preciso',
    alreadyCached: 'ya presente en este dispositivo',
    downloadButton: (mo) => `Descargar el modelo (≈ ${mo} MB, una sola vez, permanece en la caché del navegador)`,
    loadButton: 'Cargar el modelo',
    deleteModelButton: 'Eliminar el modelo de este dispositivo',
    modelDeleted: 'Modelo eliminado de este dispositivo.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB descargados', cache: 'leyendo desde la caché de este dispositivo', gpu: 'preparando en la tarjeta gráfica', debut: 'preparando la descarga' })}`,
    tabs: { resume: 'Resumir', question: 'Hacer una pregunta', extraction: 'Fechas e importes', traduction: 'Traducir', fiches: 'Fichas de repaso' },
    resumeButton: 'Resumir el documento',
    questionPlaceholder: 'Su pregunta sobre el documento…',
    askButton: 'Hacer la pregunta',
    extractButton: 'Extraer fechas e importes',
    translateButton: 'Traducir',
    translatePlaceholder: 'Pegue o escriba el pasaje que desea traducir…',
    translateTargetLabel: 'Idioma de destino',
    stopButton: 'Detener',
    busySummarizing: 'Resumiendo…',
    busyAnswering: 'Respondiendo…',
    busyExtracting: 'Extrayendo…',
    busyTranslating: 'Traduciendo…',
    extractionEmpty: 'No se ha encontrado ninguna fecha ni ningún importe literalmente en el documento.',
    extractionType: 'Tipo',
    extractionValue: 'Valor',
    extractionContext: 'Contexto',
    ecartesMessage: (n) =>
      `${n} elemento${n !== 1 ? 's' : ''} propuesto${n !== 1 ? 's' : ''} por el modelo y no encontrado${n !== 1 ? 's' : ''} en el documento ${n !== 1 ? 'fueron descartados' : 'fue descartado'}.`,
    errorNoText:
      'Este PDF no contiene suficiente texto para ser resumido o consultado: probablemente es un documento escaneado.',
    errorNoTextLink: 'Hacer legible este PDF (OCR)',
    errorPassword: 'Este PDF está protegido con contraseña: su texto no se puede extraer.',
    errorGeneric: 'Este PDF no se puede leer. Compruebe que sea un archivo válido.',
    errorModel: 'El modelo no ha podido responder. Vuelva a intentarlo o elija el otro modelo.',
    langNames: { fr: 'francés', de: 'alemán', it: 'italiano', en: 'inglés', es: 'español', pt: 'portugués', vi: 'vietnamita', nl: 'neerlandés', id: 'indonesio', tr: 'turco', pl: 'polaco', ru: 'ruso', uk: 'ucraniano', ja: 'japonés', ko: 'coreano', zh: 'chino', ar: 'árabe', hi: 'hindi', th: 'tailandés' },
    busyFlashcards: (fait, total) => `Creando fichas: parte ${fait} de ${total}…`,
    flashcardsButton: 'Crear las fichas',
    flashcardsIntro:
      'Preguntas y respuestas sacadas del documento, para repasar. Cada respuesta se compara con el texto del documento.',
    flashcardsEmpty:
      'El modelo no produjo ninguna ficha aprovechable. Vuelva a intentarlo o elija el modelo «más preciso».',
    showAnswer: 'Ver la respuesta',
    hideAnswer: 'Ocultar la respuesta',
    foundInDocument: 'encontrada en el documento',
    toCheck: 'a verificar en el curso',
    exportAnki: 'Descargar para Anki (.txt)',
    exportNote:
      'Un archivo de texto, una ficha por línea: Anki, Quizlet y Mnemosyne lo importan tal cual.',
    flashcardsPartial: (lues, total) => `Fichas sacadas de las primeras ${lues} partes de ${total}: el documento es largo.`,
  },
  pt: {
    dropLabel: 'Solte o seu PDF aqui',
    replaceLabel: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    disclaimer:
      'Um modelo pequeno que roda no seu dispositivo: um resumo fiel, não um parecer jurídico. Confira sempre o próprio documento.',
    noWebgpuTitle: 'O seu navegador não oferece WebGPU',
    noWebgpuLead: 'O assistente precisa de WebGPU para calcular na sua placa de vídeo.',
    noWebgpuHints: {
      androidFirefox: 'O Firefox para Android ainda não oferece WebGPU: abra esta página no Chrome, no Edge ou no Samsung Internet (Android 12 ou mais recente).',
      android: 'No Android, o WebGPU exige Chrome, Edge ou Samsung Internet atualizados, no Android 12 ou mais recente; alguns aparelhos ficam de fora.',
      ios: 'No iPhone e no iPad, o WebGPU exige iOS 26 ou mais recente: atualize o aparelho e reabra esta página no Safari.',
      desktop: 'Use uma versão recente do Chrome ou do Edge, o Safari 26 ou uma versão recente do Firefox.',
    },
    webgpuLimiteTitle: 'O seu navegador limita o WebGPU',
    webgpuLimiteLead: 'O modelo precisa de 10 buffers de armazenamento por etapa de cálculo; este navegador oferece apenas {n}. É o caso do Firefox no computador hoje: abra esta página no Chrome, no Edge ou no Safari 26.',
    noWebgpuTail: 'Não há alternativa no servidor: sem WebGPU, esta ferramenta simplesmente fica indisponível aqui, em vez de enviar o seu documento para outro lugar.',
    memoryWarning:
      'O seu dispositivo indica menos de 4 GB de memória: o modelo pode carregar devagar ou falhar. Mesmo assim, você pode tentar.',
    modelChoiceTitle: 'Escolha um modelo',
    modelStandardLabel: 'Padrão',
    modelPreciseLabel: 'Mais preciso',
    alreadyCached: 'já presente neste dispositivo',
    downloadButton: (mo) => `Baixar o modelo (≈ ${mo} MB, uma única vez, fica no cache do navegador)`,
    loadButton: 'Carregar o modelo',
    deleteModelButton: 'Excluir o modelo deste dispositivo',
    modelDeleted: 'Modelo excluído deste dispositivo.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB baixados', cache: 'lendo do cache deste dispositivo', gpu: 'preparando na placa de vídeo', debut: 'preparando o download' })}`,
    tabs: { resume: 'Resumir', question: 'Fazer uma pergunta', extraction: 'Datas e valores', traduction: 'Traduzir', fiches: 'Fichas de revisão' },
    resumeButton: 'Resumir o documento',
    questionPlaceholder: 'A sua pergunta sobre o documento…',
    askButton: 'Fazer a pergunta',
    extractButton: 'Extrair datas e valores',
    translateButton: 'Traduzir',
    translatePlaceholder: 'Cole ou digite o trecho que deseja traduzir…',
    translateTargetLabel: 'Idioma de destino',
    stopButton: 'Parar',
    busySummarizing: 'Resumindo…',
    busyAnswering: 'Respondendo…',
    busyExtracting: 'Extraindo…',
    busyTranslating: 'Traduzindo…',
    extractionEmpty: 'Nenhuma data e nenhum valor foram encontrados literalmente no documento.',
    extractionType: 'Tipo',
    extractionValue: 'Valor',
    extractionContext: 'Contexto',
    ecartesMessage: (n) =>
      `${n} ${n !== 1 ? 'elementos propostos pelo modelo e não encontrados no documento foram descartados' : 'elemento proposto pelo modelo e não encontrado no documento foi descartado'}.`,
    errorNoText:
      'Este PDF não contém texto suficiente para ser resumido ou consultado: provavelmente é um documento digitalizado.',
    errorNoTextLink: 'Tornar este PDF legível (OCR)',
    errorPassword: 'Este PDF está protegido por senha: o texto não pode ser extraído.',
    errorGeneric: 'Não é possível ler este PDF. Verifique se é um arquivo válido.',
    errorModel: 'O modelo não conseguiu responder. Tente novamente ou escolha o outro modelo.',
    langNames: { fr: 'francês', de: 'alemão', it: 'italiano', en: 'inglês', es: 'espanhol', pt: 'português', vi: 'vietnamita', nl: 'neerlandês', id: 'indonésio', tr: 'turco', pl: 'polonês', ru: 'russo', uk: 'ucraniano', ja: 'japonês', ko: 'coreano', zh: 'chinês', ar: 'árabe', hi: 'híndi', th: 'tailandês' },
    busyFlashcards: (fait, total) => `Criando fichas: parte ${fait} de ${total}…`,
    flashcardsButton: 'Criar as fichas',
    flashcardsIntro:
      'Perguntas e respostas tiradas do documento, para revisar. Cada resposta é comparada com o texto do documento.',
    flashcardsEmpty:
      'O modelo não produziu nenhuma ficha aproveitável. Tente de novo ou escolha o modelo «mais preciso».',
    showAnswer: 'Ver a resposta',
    hideAnswer: 'Ocultar a resposta',
    foundInDocument: 'encontrada no documento',
    toCheck: 'a verificar no curso',
    exportAnki: 'Baixar para o Anki (.txt)',
    exportNote:
      'Um arquivo de texto, uma ficha por linha: Anki, Quizlet e Mnemosyne importam-no tal como está.',
    flashcardsPartial: (lues, total) => `Fichas tiradas das primeiras ${lues} partes de ${total}: o documento é longo.`,
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    replaceLabel: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    disclaimer:
      'आपके डिवाइस पर चलने वाला एक छोटा मॉडल: निष्ठापूर्वक सारांश, किसी वकील की राय नहीं। हमेशा दस्तावेज़ में जाँच लें।',
    noWebgpuTitle: 'आपका ब्राउज़र WebGPU उपलब्ध नहीं कराता',
    noWebgpuLead: 'असिस्टेंट को आपके ग्राफ़िक्स कार्ड पर गणना के लिए WebGPU चाहिए।',
    noWebgpuHints: {
      androidFirefox: 'Android के लिए Firefox अभी WebGPU उपलब्ध नहीं कराता: इस पृष्ठ को Chrome, Edge या Samsung Internet (Android 12 या नए) में खोलें।',
      android: 'Android पर, WebGPU के लिए अद्यतन Chrome, Edge या Samsung Internet चाहिए, Android 12 या नए पर; कुछ डिवाइस इससे बाहर रहते हैं।',
      ios: 'iPhone और iPad पर, WebGPU के लिए iOS 26 या नया चाहिए: डिवाइस अपडेट करें, फिर इस पृष्ठ को Safari में दोबारा खोलें।',
      desktop: 'Chrome या Edge का हाल का संस्करण, Safari 26, या Firefox का हाल का संस्करण इस्तेमाल करें।',
    },
    webgpuLimiteTitle: 'आपका ब्राउज़र WebGPU को सीमित करता है',
    webgpuLimiteLead: 'मॉडल को हर गणना-चरण में 10 स्टोरेज बफ़र चाहिए; यह ब्राउज़र सिर्फ़ {n} देता है। आज कंप्यूटर पर Firefox का यही हाल है: इस पृष्ठ को Chrome, Edge या Safari 26 में खोलें।',
    noWebgpuTail: 'सर्वर पर लौटने का कोई विकल्प नहीं है: WebGPU के बिना यह टूल यहाँ इस्तेमाल के लायक नहीं रहता, आपका दस्तावेज़ कहीं और भेजने के बजाय।',
    memoryWarning:
      'आपका डिवाइस 4 GB से कम मेमोरी बताता है: मॉडल धीमे लोड हो सकता है या विफल हो सकता है। फिर भी आप कोशिश कर सकते हैं।',
    modelChoiceTitle: 'कोई मॉडल चुनें',
    modelStandardLabel: 'सामान्य',
    modelPreciseLabel: 'ज़्यादा सटीक',
    alreadyCached: 'पहले से इस डिवाइस पर',
    downloadButton: (mo) => `मॉडल डाउनलोड करें (≈ ${mo} MB, एक बार, ब्राउज़र के कैश में रहता है)`,
    loadButton: 'मॉडल लोड करें',
    deleteModelButton: 'इस डिवाइस से मॉडल हटाएँ',
    modelDeleted: 'मॉडल इस डिवाइस से हटा दिया गया।',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB डाउनलोड हुए', cache: 'इस डिवाइस के कैश से पढ़ा जा रहा है', gpu: 'ग्राफ़िक्स कार्ड पर तैयारी', debut: 'डाउनलोड की तैयारी' })}`,
    tabs: { resume: 'सारांश', question: 'सवाल पूछें', extraction: 'तारीख़ें और राशियाँ', traduction: 'अनुवाद', fiches: 'रिवीज़न कार्ड' },
    resumeButton: 'दस्तावेज़ का सारांश बनाएँ',
    questionPlaceholder: 'दस्तावेज़ के बारे में आपका सवाल…',
    askButton: 'सवाल पूछें',
    extractButton: 'तारीख़ें और राशियाँ निकालें',
    translateButton: 'अनुवाद करें',
    translatePlaceholder: 'जिस अंश का अनुवाद करना है, उसे पेस्ट करें या टाइप करें…',
    translateTargetLabel: 'लक्षित भाषा',
    stopButton: 'रोकें',
    busySummarizing: 'सारांश बन रहा है…',
    busyAnswering: 'जवाब बन रहा है…',
    busyExtracting: 'निकालना जारी है…',
    busyTranslating: 'अनुवाद जारी है…',
    extractionEmpty: 'दस्तावेज़ में कोई तारीख़ या राशि अक्षरशः नहीं मिली।',
    extractionType: 'प्रकार',
    extractionValue: 'मान',
    extractionContext: 'संदर्भ',
    ecartesMessage: (n) =>
      `मॉडल द्वारा सुझाए गए ${n} तत्व, जो दस्तावेज़ में नहीं मिले, हटा दिए गए।`,
    errorNoText:
      'इस PDF में सारांश या सवाल के लिए पर्याप्त टेक्स्ट नहीं है: संभवतः यह स्कैन किया हुआ दस्तावेज़ है।',
    errorNoTextLink: 'इस PDF को पढ़ने योग्य बनाएँ (OCR)',
    errorPassword: 'यह PDF पासवर्ड से सुरक्षित है: इसका टेक्स्ट नहीं निकाला जा सकता।',
    errorGeneric: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorModel: 'मॉडल जवाब नहीं दे सका। फिर से कोशिश करें, या दूसरा मॉडल चुनें।',
    langNames: { fr: 'फ़्रेंच', de: 'जर्मन', it: 'इतालवी', en: 'अंग्रेज़ी', es: 'स्पेनिश', pt: 'पुर्तगाली', vi: 'वियतनामी', nl: 'डच', id: 'इंडोनेशियाई', tr: 'तुर्की', pl: 'पोलिश', ru: 'रूसी', uk: 'यूक्रेनी', ja: 'जापानी', ko: 'कोरियाई', zh: 'चीनी', ar: 'अरबी', hi: 'हिन्दी', th: 'थाई' },
    busyFlashcards: (fait, total) => `कार्ड बन रहे हैं: भाग ${fait} / ${total}…`,
    flashcardsButton: 'कार्ड बनाएँ',
    flashcardsIntro:
      'दस्तावेज़ से लिए गए सवाल-जवाब, दोहराने के लिए। हर जवाब की तुलना दस्तावेज़ के टेक्स्ट से की जाती है।',
    flashcardsEmpty:
      'मॉडल ने कोई उपयोगी कार्ड नहीं बनाया। फिर से कोशिश करें, या “ज़्यादा सटीक” मॉडल चुनें।',
    showAnswer: 'जवाब देखें',
    hideAnswer: 'जवाब छिपाएँ',
    foundInDocument: 'दस्तावेज़ में मिला',
    toCheck: 'पाठ्यक्रम में जाँचें',
    exportAnki: 'Anki के लिए डाउनलोड करें (.txt)',
    exportNote:
      'एक टेक्स्ट फ़ाइल, हर पंक्ति में एक कार्ड: Anki, Quizlet और Mnemosyne उसे जस का तस इंपोर्ट करते हैं।',
    flashcardsPartial: (lues, total) => `${total} में से पहले ${lues} भागों से लिए गए कार्ड: दस्तावेज़ लंबा है।`,
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    replaceLabel: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    disclaimer:
      'نموذج صغير يعمل على جهازك: ملخص أمين، وليس رأي مختص قانوني. تحقق دائمًا من المستند نفسه.',
    noWebgpuTitle: 'متصفحك لا يتيح WebGPU',
    noWebgpuLead: 'يحتاج المساعد إلى WebGPU لإجراء الحساب على بطاقتك الرسومية.',
    noWebgpuHints: {
      androidFirefox: 'لا يتيح Firefox لنظام Android تقنية WebGPU بعد: افتح هذه الصفحة في Chrome أو Edge أو Samsung Internet (على Android 12 أو أحدث).',
      android: 'على Android، تتطلب WebGPU متصفح Chrome أو Edge أو Samsung Internet محدّثًا، على Android 12 أو أحدث؛ وتبقى بعض الأجهزة مستبعدة.',
      ios: 'على iPhone وiPad، تتطلب WebGPU نظام iOS 26 أو أحدث: حدّث الجهاز، ثم أعد فتح هذه الصفحة في Safari.',
      desktop: 'استخدم إصدارًا حديثًا من Chrome أو Edge، أو Safari 26، أو إصدارًا حديثًا من Firefox.',
    },
    webgpuLimiteTitle: 'متصفحك يضع حدًّا على WebGPU',
    webgpuLimiteLead: 'يحتاج النموذج إلى 10 مخازن تخزين في كل خطوة حساب؛ وهذا المتصفح لا يوفّر منها سوى {n}. وهذا هو حال Firefox على الحاسوب اليوم: افتح هذه الصفحة في Chrome أو Edge أو Safari 26.',
    noWebgpuTail: 'لا يوجد بديل عبر خادم: ومن دون WebGPU تبقى هذه الأداة غير قابلة للاستخدام هنا، بدل إرسال مستندك إلى مكان آخر.',
    memoryWarning:
      'يشير جهازك إلى أقل من 4 غيغابايت من الذاكرة: قد يتحمّل النموذج ببطء أو يفشل. يمكنك المحاولة مع ذلك.',
    modelChoiceTitle: 'اختر نموذجًا',
    modelStandardLabel: 'قياسي',
    modelPreciseLabel: 'أكثر دقة',
    alreadyCached: 'موجود بالفعل على هذا الجهاز',
    downloadButton: (mo) => `تنزيل النموذج (≈ ${mo} م.ب، مرة واحدة، ويبقى في ذاكرة التخزين المؤقت للمتصفح)`,
    loadButton: 'تحميل النموذج',
    deleteModelButton: 'حذف النموذج من هذا الجهاز',
    modelDeleted: 'تم حذف النموذج من هذا الجهاز.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'م.ب تم تنزيلها', cache: 'القراءة من ذاكرة التخزين المؤقت لهذا الجهاز', gpu: 'التحضير على البطاقة الرسومية', debut: 'التحضير للتنزيل' })}`,
    tabs: { resume: 'تلخيص', question: 'طرح سؤال', extraction: 'التواريخ والمبالغ', traduction: 'ترجمة', fiches: 'بطاقات مراجعة' },
    resumeButton: 'لخّص المستند',
    questionPlaceholder: 'سؤالك عن المستند…',
    askButton: 'اطرح السؤال',
    extractButton: 'استخرج التواريخ والمبالغ',
    translateButton: 'ترجمة',
    translatePlaceholder: 'الصق المقطع المراد ترجمته أو اكتبه…',
    translateTargetLabel: 'اللغة المستهدفة',
    stopButton: 'إيقاف',
    busySummarizing: 'التلخيص جارٍ…',
    busyAnswering: 'الإجابة جارية…',
    busyExtracting: 'الاستخراج جارٍ…',
    busyTranslating: 'الترجمة جارية…',
    extractionEmpty: 'لم يُعثر حرفيًا في المستند على أي تاريخ أو مبلغ.',
    extractionType: 'النوع',
    extractionValue: 'القيمة',
    extractionContext: 'السياق',
    ecartesMessage: (n) =>
      `عدد العناصر التي اقترحها النموذج ولم يُعثر عليها في المستند، فاستُبعدت: ${n}.`,
    errorNoText:
      'لا يحتوي ملف PDF هذا على نص كافٍ لتلخيصه أو الاستفسار عنه: غالبًا ما يكون مستندًا ممسوحًا ضوئيًا.',
    errorNoTextLink: 'اجعل هذا الملف قابلًا للقراءة (OCR)',
    errorPassword: 'ملف PDF هذا محمي بكلمة مرور: لا يمكن استخراج نصه.',
    errorGeneric: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorModel: 'تعذّر على النموذج الإجابة. أعد المحاولة، أو اختر النموذج الآخر.',
    langNames: { fr: 'الفرنسية', de: 'الألمانية', it: 'الإيطالية', en: 'الإنجليزية', es: 'الإسبانية', pt: 'البرتغالية', vi: 'الفيتنامية', nl: 'الهولندية', id: 'الإندونيسية', tr: 'التركية', pl: 'البولندية', ru: 'الروسية', uk: 'الأوكرانية', ja: 'اليابانية', ko: 'الكورية', zh: 'الصينية', ar: 'العربية', hi: 'الهندية', th: 'التايلاندية' },
    busyFlashcards: (fait, total) => `البطاقات قيد الإنشاء: الجزء ${fait} من ${total}…`,
    flashcardsButton: 'إنشاء البطاقات',
    flashcardsIntro:
      'أسئلة وأجوبة مستخرجة من المستند للمراجعة. تُقارَن كل إجابة بنص المستند.',
    flashcardsEmpty:
      'لم ينتج النموذج أي بطاقة صالحة للاستخدام. أعد المحاولة، أو اختر النموذج «الأكثر دقة».',
    showAnswer: 'عرض الإجابة',
    hideAnswer: 'إخفاء الإجابة',
    foundInDocument: 'موجودة في المستند',
    toCheck: 'للتحقق منها في الدرس',
    exportAnki: 'تنزيل لـ Anki (.txt)',
    exportNote:
      'ملف نصي، وبطاقة واحدة في كل سطر: يستوردها Anki وQuizlet وMnemosyne كما هي.',
    flashcardsPartial: (lues, total) => `البطاقات مستخرجة من الأجزاء الأولى (${lues} من ${total}): المستند طويل.`,
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    replaceLabel: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageCountLabel: (n) => `${n} หน้า`,
    disclaimer:
      'โมเดลขนาดเล็กที่ทำงานบนอุปกรณ์ของคุณ ให้บทสรุปที่ซื่อตรง ไม่ใช่ความเห็นของนักกฎหมาย โปรดตรวจสอบกับเอกสารเสมอ',
    noWebgpuTitle: 'เบราว์เซอร์ของคุณไม่รองรับ WebGPU',
    noWebgpuLead: 'ผู้ช่วยต้องใช้ WebGPU เพื่อคำนวณบนการ์ดจอของคุณ',
    noWebgpuHints: {
      androidFirefox: 'Firefox สำหรับ Android ยังไม่รองรับ WebGPU โปรดเปิดหน้านี้ใน Chrome, Edge หรือ Samsung Internet (Android 12 หรือใหม่กว่า)',
      android: 'บน Android WebGPU ต้องใช้ Chrome, Edge หรือ Samsung Internet เวอร์ชันล่าสุด บน Android 12 หรือใหม่กว่า อุปกรณ์บางรุ่นยังใช้ไม่ได้',
      ios: 'บน iPhone และ iPad WebGPU ต้องใช้ iOS 26 หรือใหม่กว่า โปรดอัปเดตอุปกรณ์แล้วเปิดหน้านี้ใหม่ใน Safari',
      desktop: 'ใช้ Chrome หรือ Edge เวอร์ชันล่าสุด Safari 26 หรือ Firefox เวอร์ชันล่าสุด',
    },
    webgpuLimiteTitle: 'เบราว์เซอร์ของคุณจำกัด WebGPU',
    webgpuLimiteLead: 'โมเดลต้องใช้บัฟเฟอร์จัดเก็บ 10 ตัวต่อขั้นตอนการคำนวณ แต่เบราว์เซอร์นี้ให้ได้เพียง {n} ตัว ปัจจุบัน Firefox บนคอมพิวเตอร์เป็นเช่นนี้ โปรดเปิดหน้านี้ใน Chrome, Edge หรือ Safari 26',
    noWebgpuTail: 'ไม่มีทางเลือกสำรองผ่านเซิร์ฟเวอร์ หากไม่มี WebGPU เครื่องมือนี้จะใช้งานไม่ได้ที่นี่ แทนที่จะส่งเอกสารของคุณไปที่อื่น',
    memoryWarning:
      'อุปกรณ์ของคุณรายงานว่ามีหน่วยความจำน้อยกว่า 4 GB โมเดลอาจโหลดช้าหรือล้มเหลว คุณยังลองใช้ได้',
    modelChoiceTitle: 'เลือกโมเดล',
    modelStandardLabel: 'มาตรฐาน',
    modelPreciseLabel: 'แม่นยำกว่า',
    alreadyCached: 'อยู่บนอุปกรณ์นี้แล้ว',
    downloadButton: (mo) => `ดาวน์โหลดโมเดล (ประมาณ ${mo} MB ครั้งเดียว เก็บไว้ในแคชของเบราว์เซอร์)`,
    loadButton: 'โหลดโมเดล',
    deleteModelButton: 'ลบโมเดลออกจากอุปกรณ์นี้',
    modelDeleted: 'ลบโมเดลออกจากอุปกรณ์นี้แล้ว',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB ที่ดาวน์โหลดแล้ว', cache: 'กำลังอ่านจากแคชของอุปกรณ์นี้', gpu: 'กำลังเตรียมบนการ์ดจอ', debut: 'กำลังเตรียมการดาวน์โหลด' })}`,
    tabs: { resume: 'สรุป', question: 'ถามคำถาม', extraction: 'วันที่และจำนวนเงิน', traduction: 'แปล', fiches: 'การ์ดทบทวน' },
    resumeButton: 'สรุปเอกสาร',
    questionPlaceholder: 'คำถามของคุณเกี่ยวกับเอกสาร…',
    askButton: 'ถามคำถาม',
    extractButton: 'ดึงวันที่และจำนวนเงิน',
    translateButton: 'แปล',
    translatePlaceholder: 'วางหรือพิมพ์ข้อความที่ต้องการแปล…',
    translateTargetLabel: 'ภาษาปลายทาง',
    stopButton: 'หยุด',
    busySummarizing: 'กำลังสรุป…',
    busyAnswering: 'กำลังตอบ…',
    busyExtracting: 'กำลังดึงข้อมูล…',
    busyTranslating: 'กำลังแปล…',
    extractionEmpty: 'ไม่พบวันที่หรือจำนวนเงินใดที่ตรงตามตัวอักษรในเอกสาร',
    extractionType: 'ประเภท',
    extractionValue: 'ค่า',
    extractionContext: 'บริบท',
    ecartesMessage: (n) =>
      `ตัดรายการที่โมเดลเสนอและไม่พบในเอกสารออก ${n} รายการ`,
    errorNoText:
      'PDF นี้มีข้อความไม่พอที่จะสรุปหรือถามคำถามได้ น่าจะเป็นเอกสารที่สแกนมา',
    errorNoTextLink: 'ทำให้ PDF นี้อ่านได้ (OCR)',
    errorPassword: 'PDF นี้ป้องกันด้วยรหัสผ่าน จึงดึงข้อความไม่ได้',
    errorGeneric: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorModel: 'โมเดลตอบไม่ได้ ลองอีกครั้ง หรือเลือกโมเดลอีกตัว',
    langNames: { fr: 'ภาษาฝรั่งเศส', de: 'ภาษาเยอรมัน', it: 'ภาษาอิตาลี', en: 'ภาษาอังกฤษ', es: 'ภาษาสเปน', pt: 'ภาษาโปรตุเกส', vi: 'ภาษาเวียดนาม', nl: 'ภาษาดัตช์', id: 'ภาษาอินโดนีเซีย', tr: 'ภาษาตุรกี', pl: 'ภาษาโปแลนด์', ru: 'ภาษารัสเซีย', uk: 'ภาษายูเครน', ja: 'ภาษาญี่ปุ่น', ko: 'ภาษาเกาหลี', zh: 'ภาษาจีน', ar: 'ภาษาอาหรับ', hi: 'ภาษาฮินดี', th: 'ภาษาไทย' },
    busyFlashcards: (fait, total) => `กำลังทำการ์ด: ส่วนที่ ${fait} จาก ${total}…`,
    flashcardsButton: 'สร้างการ์ด',
    flashcardsIntro:
      'คำถามและคำตอบที่ดึงจากเอกสาร ไว้ทบทวน แต่ละคำตอบถูกเทียบกับข้อความในเอกสาร',
    flashcardsEmpty:
      'โมเดลไม่ได้สร้างการ์ดที่ใช้ได้ ลองอีกครั้ง หรือเลือกโมเดล “แม่นยำกว่า”',
    showAnswer: 'ดูคำตอบ',
    hideAnswer: 'ซ่อนคำตอบ',
    foundInDocument: 'พบในเอกสาร',
    toCheck: 'ควรตรวจสอบกับเนื้อหาบทเรียน',
    exportAnki: 'ดาวน์โหลดสำหรับ Anki (.txt)',
    exportNote:
      'ไฟล์ข้อความ หนึ่งบรรทัดต่อหนึ่งการ์ด Anki, Quizlet และ Mnemosyne นำเข้าได้ทันที',
    flashcardsPartial: (lues, total) => `การ์ดที่ดึงจาก ${lues} ส่วนแรกจากทั้งหมด ${total} ส่วน เพราะเอกสารยาว`,
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    replaceLabel: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageCountLabel: (n) => `${n}ページ`,
    disclaimer:
      '小さなモデルがお使いのデバイス上で動作します。法的な見解ではなく、忠実な要約です。必ずドキュメント自体をご確認ください。',
    noWebgpuTitle: 'お使いのブラウザーはWebGPUに対応していません',
    noWebgpuLead: 'アシスタントは、グラフィックカード上で計算するために、WebGPUを必要とします。',
    noWebgpuHints: {
      androidFirefox: 'Android版のFirefoxは、まだWebGPUに対応していません。このページを、Chrome、Edge、またはSamsung Internet（Android 12以降）で開いてください。',
      android: 'AndroidでWebGPUを使うには、Android 12以降で、最新のChrome、Edge、またはSamsung Internetが必要です。一部の機種は対象外です。',
      ios: 'iPhoneとiPadでWebGPUを使うには、iOS 26以降が必要です。端末を更新して、このページをSafariで開き直してください。',
      desktop: 'Chrome、Edgeの最新版、Safari 26、またはFirefoxの最新版をお使いください。',
    },
    webgpuLimiteTitle: 'お使いのブラウザーは、WebGPUを制限しています',
    webgpuLimiteLead: 'モデルは、計算の1段階につき10個のストレージバッファを必要としますが、このブラウザーが提供するのは{n}個だけです。現時点では、パソコン版のFirefoxがこれに当たります。このページを、Chrome、Edge、またはSafari 26で開いてください。',
    noWebgpuTail: 'サーバー側の代替手段はありません。WebGPUがなければ、このツールは、ドキュメントを別の場所に送る代わりに、ここでは単に使えないままになります。',
    memoryWarning:
      'お使いのデバイスのメモリが4 GB未満と表示されています。モデルの読み込みが遅くなるか、失敗する可能性があります。それでも、試すことはできます。',
    modelChoiceTitle: 'モデルを選択',
    modelStandardLabel: '標準',
    modelPreciseLabel: '高精度',
    alreadyCached: 'すでにこのデバイスにあります',
    downloadButton: (mo) => `モデルをダウンロード（約${mo} MB。1回だけで、ブラウザーのキャッシュに保存されます）`,
    loadButton: 'モデルを読み込む',
    deleteModelButton: 'このデバイスからモデルを削除',
    modelDeleted: 'このデバイスからモデルを削除しました。',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MBダウンロード済み', cache: 'このデバイスのキャッシュから読み込み中', gpu: 'グラフィックカード上で準備中', debut: 'ダウンロードを準備中' })}`,
    tabs: { resume: '要約', question: '質問する', extraction: '日付と金額', traduction: '翻訳', fiches: '復習カード' },
    resumeButton: 'ドキュメントを要約',
    questionPlaceholder: 'ドキュメントについての質問…',
    askButton: '質問する',
    extractButton: '日付と金額を抽出',
    translateButton: '翻訳',
    translatePlaceholder: '翻訳したい部分を貼り付けるか、入力してください…',
    translateTargetLabel: '翻訳先の言語',
    stopButton: '停止',
    busySummarizing: '要約しています…',
    busyAnswering: '回答しています…',
    busyExtracting: '抽出しています…',
    busyTranslating: '翻訳しています…',
    extractionEmpty: 'ドキュメント内に、そのままの形で見つかった日付や金額はありませんでした。',
    extractionType: '種類',
    extractionValue: '値',
    extractionContext: '文脈',
    ecartesMessage: (n) =>
      `モデルが提案したもののうち、ドキュメントに見つからなかった${n}件を除外しました。`,
    errorNoText:
      'このPDFには、要約や質問に使えるだけのテキストが含まれていません。スキャン文書の可能性があります。',
    errorNoTextLink: 'このPDFを読み取れる状態にする（OCR）',
    errorPassword: 'このPDFはパスワードで保護されているため、テキストを取り出せません。',
    errorGeneric: 'このPDFを読み取れません。有効なファイルかどうかご確認ください。',
    errorModel: 'モデルが回答できませんでした。もう一度お試しいただくか、別のモデルを選んでください。',
    langNames: { fr: 'フランス語', de: 'ドイツ語', it: 'イタリア語', en: '英語', es: 'スペイン語', pt: 'ポルトガル語', vi: 'ベトナム語', nl: 'オランダ語', id: 'インドネシア語', tr: 'トルコ語', pl: 'ポーランド語', ru: 'ロシア語', uk: 'ウクライナ語', ja: '日本語', ko: '韓国語', zh: '中国語', ar: 'アラビア語', hi: 'ヒンディー語', th: 'タイ語' },
    busyFlashcards: (fait, total) => `カードを作成しています：${total}パート中${fait}パート目…`,
    flashcardsButton: 'カードを作成',
    flashcardsIntro:
      'ドキュメントから作った、復習用の問いと答えです。各答えは、ドキュメントのテキストと照合されます。',
    flashcardsEmpty:
      'モデルは、使えるカードを作れませんでした。もう一度お試しいただくか、「高精度」のモデルを選んでください。',
    showAnswer: '答えを見る',
    hideAnswer: '答えを隠す',
    foundInDocument: 'ドキュメント内で確認済み',
    toCheck: '授業の内容で要確認',
    exportAnki: 'Anki用にダウンロード（.txt）',
    exportNote:
      'テキストファイルで、1行に1枚のカードです。Anki、Quizlet、Mnemosyneが、そのまま取り込めます。',
    flashcardsPartial: (lues, total) => `${total}パートのうち、最初の${lues}パートから作ったカードです。ドキュメントが長いためです。`,
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    replaceLabel: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    disclaimer:
      'Невелика модель, що працює на Вашому пристрої: точне резюме, а не юридичний висновок. Завжди звіряйтеся із самим документом.',
    noWebgpuTitle: 'Ваш браузер не підтримує WebGPU',
    noWebgpuLead: 'Асистентові потрібен WebGPU, щоб виконувати обчислення на Вашій відеокарті.',
    noWebgpuHints: {
      androidFirefox: 'Firefox для Android ще не підтримує WebGPU: відкрийте цю сторінку в Chrome, Edge або Samsung Internet (Android 12 або новіший).',
      android: 'На Android WebGPU вимагає оновлених Chrome, Edge або Samsung Internet на Android 12 або новішому; деякі пристрої не підходять.',
      ios: 'На iPhone та iPad WebGPU вимагає iOS 26 або новішої: оновіть пристрій і знову відкрийте цю сторінку в Safari.',
      desktop: 'Скористайтеся свіжою версією Chrome чи Edge, Safari 26 або свіжою версією Firefox.',
    },
    webgpuLimiteTitle: 'Ваш браузер обмежує WebGPU',
    webgpuLimiteLead: 'Моделі потрібно 10 буферів зберігання на кожен етап обчислень; цей браузер пропонує лише {n}. Сьогодні так буває з Firefox на компʼютері: відкрийте цю сторінку в Chrome, Edge або Safari 26.',
    noWebgpuTail: 'Резервного варіанта на сервері немає: без WebGPU цей інструмент тут просто недоступний, замість того щоб надсилати Ваш документ кудись в інше місце.',
    memoryWarning:
      'Ваш пристрій повідомляє про менш ніж 4 ГБ памʼяті: модель може завантажуватися повільно або не завантажитися. Втім, Ви можете спробувати.',
    modelChoiceTitle: 'Оберіть модель',
    modelStandardLabel: 'Стандартна',
    modelPreciseLabel: 'Точніша',
    alreadyCached: 'вже наявна на цьому пристрої',
    downloadButton: (mo) => `Завантажити модель (≈ ${mo} МБ, один раз, зберігається в кеші браузера)`,
    loadButton: 'Завантажити модель у памʼять',
    deleteModelButton: 'Видалити модель із цього пристрою',
    modelDeleted: 'Модель видалено з цього пристрою.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'МБ завантажено', cache: 'читання з кешу цього пристрою', gpu: 'підготовка на відеокарті', debut: 'підготовка до завантаження' })}`,
    tabs: { resume: 'Резюмувати', question: 'Поставити запитання', extraction: 'Дати та суми', traduction: 'Перекласти', fiches: 'Картки для повторення' },
    resumeButton: 'Резюмувати документ',
    questionPlaceholder: 'Ваше запитання щодо документа…',
    askButton: 'Поставити запитання',
    extractButton: 'Витягти дати та суми',
    translateButton: 'Перекласти',
    translatePlaceholder: 'Вставте або введіть уривок, який хочете перекласти…',
    translateTargetLabel: 'Мова перекладу',
    stopButton: 'Зупинити',
    busySummarizing: 'Складання резюме…',
    busyAnswering: 'Підготовка відповіді…',
    busyExtracting: 'Витягнення…',
    busyTranslating: 'Переклад…',
    extractionEmpty: 'У документі не знайдено дослівно жодної дати та жодної суми.',
    extractionType: 'Тип',
    extractionValue: 'Значення',
    extractionContext: 'Контекст',
    ecartesMessage: (n) =>
      `Відкинуто елементів, запропонованих моделлю, але не знайдених у документі: ${n}.`,
    errorNoText:
      'У цьому PDF недостатньо тексту, щоб його резюмувати чи ставити запитання: імовірно, це відсканований документ.',
    errorNoTextLink: 'Зробити цей PDF читабельним (OCR)',
    errorPassword: 'Цей PDF захищено паролем: текст не можна витягти.',
    errorGeneric: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorModel: 'Модель не змогла відповісти. Спробуйте ще раз або оберіть іншу модель.',
    langNames: { fr: 'французька', de: 'німецька', it: 'італійська', en: 'англійська', es: 'іспанська', pt: 'португальська', vi: 'вʼєтнамська', nl: 'нідерландська', id: 'індонезійська', tr: 'турецька', pl: 'польська', ru: 'російська', uk: 'українська', ja: 'японська', ko: 'корейська', zh: 'китайська', ar: 'арабська', hi: 'гінді', th: 'тайська' },
    busyFlashcards: (fait, total) => `Створення карток: частина ${fait} із ${total}…`,
    flashcardsButton: 'Створити картки',
    flashcardsIntro:
      'Запитання та відповіді з документа для повторення. Кожну відповідь порівнюють із текстом документа.',
    flashcardsEmpty:
      'Модель не створила жодної придатної картки. Спробуйте ще раз або оберіть «точнішу» модель.',
    showAnswer: 'Показати відповідь',
    hideAnswer: 'Приховати відповідь',
    foundInDocument: 'знайдено в документі',
    toCheck: 'перевірити за конспектом',
    exportAnki: 'Завантажити для Anki (.txt)',
    exportNote:
      'Текстовий файл, одна картка в рядку: Anki, Quizlet і Mnemosyne імпортують його як є.',
    flashcardsPartial: (lues, total) => `Картки створено з перших ${lues} частин із ${total}: документ довгий.`,
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    replaceLabel: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageCountLabel: (n) => `${n}페이지`,
    disclaimer:
      '기기에서 실행되는 소형 모델입니다. 충실한 요약일 뿐 법률 의견이 아닙니다. 항상 문서 자체를 확인하세요.',
    noWebgpuTitle: '브라우저가 WebGPU를 지원하지 않습니다',
    noWebgpuLead: '어시스턴트는 그래픽 카드에서 계산하기 위해 WebGPU가 필요합니다.',
    noWebgpuHints: {
      androidFirefox: 'Android용 Firefox는 아직 WebGPU를 지원하지 않습니다. 이 페이지를 Chrome, Edge 또는 Samsung Internet에서 열어 주세요(Android 12 이상).',
      android: 'Android에서 WebGPU를 사용하려면 최신 버전의 Chrome, Edge 또는 Samsung Internet과 Android 12 이상이 필요합니다. 일부 기기는 지원되지 않습니다.',
      ios: 'iPhone과 iPad에서 WebGPU를 사용하려면 iOS 26 이상이 필요합니다. 기기를 업데이트한 뒤 Safari에서 이 페이지를 다시 열어 주세요.',
      desktop: '최신 버전의 Chrome 또는 Edge, Safari 26, 또는 최신 버전의 Firefox를 사용하세요.',
    },
    webgpuLimiteTitle: '브라우저가 WebGPU를 제한하고 있습니다',
    webgpuLimiteLead: '모델은 계산 단계마다 저장 버퍼 10개가 필요한데, 이 브라우저는 {n}개만 제공합니다. 현재 컴퓨터용 Firefox가 이에 해당합니다. 이 페이지를 Chrome, Edge 또는 Safari 26에서 열어 주세요.',
    noWebgpuTail: '서버에서 대신 처리하는 방법은 없습니다. WebGPU가 없으면 문서를 다른 곳으로 보내는 대신 이 도구를 여기서 사용할 수 없습니다.',
    memoryWarning:
      '기기의 메모리가 4 GB 미만으로 표시됩니다. 모델을 불러오는 데 시간이 오래 걸리거나 실패할 수 있습니다. 그래도 시도해 보실 수 있습니다.',
    modelChoiceTitle: '모델을 선택하세요',
    modelStandardLabel: '표준',
    modelPreciseLabel: '더 정확함',
    alreadyCached: '이미 이 기기에 있습니다',
    downloadButton: (mo) => `모델 내려받기(약 ${mo} MB, 한 번만, 브라우저 캐시에 보관됨)`,
    loadButton: '모델 불러오기',
    deleteModelButton: '이 기기에서 모델 삭제',
    modelDeleted: '이 기기에서 모델을 삭제했습니다.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB 내려받음', cache: '이 기기의 캐시에서 읽는 중', gpu: '그래픽 카드에서 준비하는 중', debut: '내려받기를 준비하는 중' })}`,
    tabs: { resume: '요약', question: '질문하기', extraction: '날짜와 금액', traduction: '번역', fiches: '복습 카드' },
    resumeButton: '문서 요약하기',
    questionPlaceholder: '문서에 대한 질문을 입력하세요…',
    askButton: '질문하기',
    extractButton: '날짜와 금액 추출',
    translateButton: '번역',
    translatePlaceholder: '번역할 구절을 붙여넣거나 입력하세요…',
    translateTargetLabel: '대상 언어',
    stopButton: '중지',
    busySummarizing: '요약하는 중…',
    busyAnswering: '답변하는 중…',
    busyExtracting: '추출하는 중…',
    busyTranslating: '번역하는 중…',
    extractionEmpty: '문서에서 글자 그대로 나온 날짜와 금액을 찾지 못했습니다.',
    extractionType: '유형',
    extractionValue: '값',
    extractionContext: '문맥',
    ecartesMessage: (n) =>
      `모델이 제안했지만 문서에서 찾지 못한 항목 ${n}개를 제외했습니다.`,
    errorNoText:
      '이 PDF에는 요약하거나 질문하기에 충분한 텍스트가 없습니다. 스캔한 문서일 가능성이 높습니다.',
    errorNoTextLink: '이 PDF를 읽을 수 있게 만들기(OCR)',
    errorPassword: '이 PDF는 비밀번호로 보호되어 있어 텍스트를 추출할 수 없습니다.',
    errorGeneric: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorModel: '모델이 답변하지 못했습니다. 다시 시도하거나 다른 모델을 선택해 주세요.',
    langNames: { fr: '프랑스어', de: '독일어', it: '이탈리아어', en: '영어', es: '스페인어', pt: '포르투갈어', vi: '베트남어', nl: '네덜란드어', id: '인도네시아어', tr: '튀르키예어', pl: '폴란드어', ru: '러시아어', uk: '우크라이나어', ja: '일본어', ko: '한국어', zh: '중국어', ar: '아랍어', hi: '힌디어', th: '태국어' },
    busyFlashcards: (fait, total) => `카드를 만드는 중: ${total}개 부분 중 ${fait}번째…`,
    flashcardsButton: '카드 만들기',
    flashcardsIntro:
      '복습할 수 있도록 문서에서 뽑은 질문과 답입니다. 각 답은 문서의 텍스트와 대조됩니다.',
    flashcardsEmpty:
      '모델이 쓸 만한 카드를 만들지 못했습니다. 다시 시도하거나 「더 정확함」 모델을 선택해 주세요.',
    showAnswer: '답 보기',
    hideAnswer: '답 숨기기',
    foundInDocument: '문서에서 확인됨',
    toCheck: '교재에서 확인 필요',
    exportAnki: 'Anki용으로 내려받기(.txt)',
    exportNote:
      '한 줄에 카드 하나가 들어 있는 텍스트 파일입니다. Anki, Quizlet, Mnemosyne에서 그대로 가져올 수 있습니다.',
    flashcardsPartial: (lues, total) => `문서가 길어서 전체 ${total}개 부분 중 처음 ${lues}개 부분에서 카드를 뽑았습니다.`,
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    replaceLabel: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файл',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    disclaimer:
      'Небольшая модель, которая работает на вашем устройстве: точный пересказ, а не заключение юриста. Всегда сверяйтесь с документом.',
    noWebgpuTitle: 'ваш браузер не поддерживает WebGPU',
    noWebgpuLead: 'Помощнику нужен WebGPU, чтобы выполнять вычисления на вашей видеокарте.',
    noWebgpuHints: {
      androidFirefox: 'Firefox для Android пока не поддерживает WebGPU: откройте эту страницу в Chrome, Edge или Samsung Internet (Android 12 или новее).',
      android: 'На Android для WebGPU нужен обновлённый Chrome, Edge или Samsung Internet и Android 12 или новее; некоторые устройства остаются без поддержки.',
      ios: 'На iPhone и iPad для WebGPU нужна iOS 26 или новее: обновите устройство, затем снова откройте эту страницу в Safari.',
      desktop: 'Используйте свежую версию Chrome или Edge, Safari 26 либо свежую версию Firefox.',
    },
    webgpuLimiteTitle: 'ваш браузер ограничивает WebGPU',
    webgpuLimiteLead: 'Модели нужно 10 буферов хранения на каждый шаг вычислений; этот браузер предоставляет только {n}. Сейчас так обстоит дело с Firefox на компьютере: откройте эту страницу в Chrome, Edge или Safari 26.',
    noWebgpuTail: 'Запасного варианта через сервер нет: без WebGPU этот инструмент здесь недоступен, но ваш документ не будет отправлен куда-то ещё.',
    memoryWarning:
      'ваше устройство сообщает о памяти менее 4 ГБ: модель может загружаться медленно или не загрузиться. Вы всё же можете попробовать.',
    modelChoiceTitle: 'Выберите модель',
    modelStandardLabel: 'Стандартная',
    modelPreciseLabel: 'Более точная',
    alreadyCached: 'уже на этом устройстве',
    downloadButton: (mo) => `Загрузить модель (≈ ${mo} МБ, один раз, остаётся в кэше браузера)`,
    loadButton: 'Запустить модель',
    deleteModelButton: 'Удалить модель с этого устройства',
    modelDeleted: 'Модель удалена с этого устройства.',
    progress: (pct, text) => `${Math.round(pct * 100)} % — ${etapeChargement(text, { mo: 'МБ загружено', cache: 'чтение из кэша этого устройства', gpu: 'подготовка на видеокарте', debut: 'подготовка к загрузке' })}`,
    tabs: { resume: 'Краткое содержание', question: 'Задать вопрос', extraction: 'Даты и суммы', traduction: 'Перевести', fiches: 'Карточки для повторения' },
    resumeButton: 'Кратко пересказать документ',
    questionPlaceholder: 'ваш вопрос по документу…',
    askButton: 'Задать вопрос',
    extractButton: 'Извлечь даты и суммы',
    translateButton: 'Перевести',
    translatePlaceholder: 'Вставьте или введите фрагмент для перевода…',
    translateTargetLabel: 'Язык перевода',
    stopButton: 'Остановить',
    busySummarizing: 'Идёт составление краткого содержания…',
    busyAnswering: 'Идёт подготовка ответа…',
    busyExtracting: 'Идёт извлечение…',
    busyTranslating: 'Идёт перевод…',
    extractionEmpty: 'В документе не найдено ни одной даты и ни одной суммы в буквальном виде.',
    extractionType: 'Тип',
    extractionValue: 'Значение',
    extractionContext: 'Контекст',
    ecartesMessage: (n) =>
      `Исключено элементов, предложенных моделью, но не найденных в документе: ${n}.`,
    errorNoText:
      'В этом PDF недостаточно текста, чтобы составить краткое содержание или ответить на вопросы: скорее всего, это отсканированный документ.',
    errorNoTextLink: 'Сделать этот PDF читаемым (OCR)',
    errorPassword: 'Этот PDF защищён паролем: его текст невозможно извлечь.',
    errorGeneric: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorModel: 'Модель не смогла ответить. Повторите попытку или выберите другую модель.',
    langNames: { fr: 'французский', de: 'немецкий', it: 'итальянский', en: 'английский', es: 'испанский', pt: 'португальский', vi: 'вьетнамский', nl: 'нидерландский', id: 'индонезийский', tr: 'турецкий', pl: 'польский', ru: 'русский', uk: 'украинский', ja: 'японский', ko: 'корейский', zh: 'китайский', ar: 'арабский', hi: 'хинди', th: 'тайский' },
    busyFlashcards: (fait, total) => `Идёт создание карточек: часть ${fait} из ${total}…`,
    flashcardsButton: 'Создать карточки',
    flashcardsIntro:
      'Вопросы и ответы по документу — для повторения. Каждый ответ сверяется с текстом документа.',
    flashcardsEmpty:
      'Модель не создала ни одной пригодной карточки. Повторите попытку или выберите «более точную» модель.',
    showAnswer: 'Показать ответ',
    hideAnswer: 'Скрыть ответ',
    foundInDocument: 'найдено в документе',
    toCheck: 'проверьте по конспекту',
    exportAnki: 'Скачать для Anki (.txt)',
    exportNote:
      'Текстовый файл, одна карточка в строке: Anki, Quizlet и Mnemosyne импортируют его как есть.',
    flashcardsPartial: (lues, total) => `Карточки составлены по первым ${lues} из ${total} частей: документ длинный.`,
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    replaceLabel: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageCountLabel: (n) => `${n} 页`,
    disclaimer:
      '这是一个运行在您设备上的小型模型：给出的是忠实的摘要，而不是律师的意见。请务必回到文档中核实。',
    noWebgpuTitle: '您的浏览器不支持 WebGPU',
    noWebgpuLead: '助手需要 WebGPU，才能在您的显卡上进行计算。',
    noWebgpuHints: {
      androidFirefox: 'Android 版 Firefox 目前还不支持 WebGPU：请在 Chrome、Edge 或三星浏览器（Samsung Internet）中打开此页面（需要 Android 12 或更高版本）。',
      android: '在 Android 上，WebGPU 需要最新版本的 Chrome、Edge 或三星浏览器，且系统为 Android 12 或更高版本；有些设备仍无法使用。',
      ios: '在 iPhone 和 iPad 上，WebGPU 需要 iOS 26 或更高版本：请先更新设备，然后在 Safari 中重新打开此页面。',
      desktop: '请使用较新版本的 Chrome 或 Edge、Safari 26，或较新版本的 Firefox。',
    },
    webgpuLimiteTitle: '您的浏览器限制了 WebGPU',
    webgpuLimiteLead: '模型每个计算步骤需要 10 个存储缓冲区，而此浏览器只提供 {n} 个。目前电脑版 Firefox 就是这种情况：请在 Chrome、Edge 或 Safari 26 中打开此页面。',
    noWebgpuTail: '这里没有通过服务器的备用方案：没有 WebGPU，此工具就无法使用，而不会把您的文档发送到别处。',
    memoryWarning:
      '您的设备报告的内存不足 4 GB：模型可能加载缓慢或失败。您仍然可以尝试。',
    modelChoiceTitle: '请选择模型',
    modelStandardLabel: '标准',
    modelPreciseLabel: '更精确',
    alreadyCached: '已在此设备上',
    downloadButton: (mo) => `下载模型（约 ${mo} MB，仅一次，保存在浏览器缓存中）`,
    loadButton: '加载模型',
    deleteModelButton: '从此设备上删除模型',
    modelDeleted: '模型已从此设备上删除。',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB 已下载', cache: '正在从此设备的缓存中读取', gpu: '正在显卡上准备', debut: '正在准备下载' })}`,
    tabs: { resume: '总结', question: '提问', extraction: '日期和金额', traduction: '翻译', fiches: '复习卡片' },
    resumeButton: '总结文档',
    questionPlaceholder: '请输入您关于文档的问题…',
    askButton: '提问',
    extractButton: '提取日期和金额',
    translateButton: '翻译',
    translatePlaceholder: '请粘贴或输入要翻译的段落…',
    translateTargetLabel: '目标语言',
    stopButton: '停止',
    busySummarizing: '正在总结…',
    busyAnswering: '正在回答…',
    busyExtracting: '正在提取…',
    busyTranslating: '正在翻译…',
    extractionEmpty: '文档中没有逐字找到任何日期或金额。',
    extractionType: '类型',
    extractionValue: '值',
    extractionContext: '上下文',
    ecartesMessage: (n) =>
      `模型提出但在文档中找不到的 ${n} 项内容已被舍弃。`,
    errorNoText:
      '此 PDF 包含的文字不足，无法总结或提问：它很可能是扫描文档。',
    errorNoTextLink: '让此 PDF 可读（OCR）',
    errorPassword: '此 PDF 受密码保护：无法提取其中的文字。',
    errorGeneric: '无法读取此 PDF。请确认它是有效的文件。',
    errorModel: '模型未能回答。请重试，或选择另一个模型。',
    langNames: { fr: '法语', de: '德语', it: '意大利语', en: '英语', es: '西班牙语', pt: '葡萄牙语', vi: '越南语', nl: '荷兰语', id: '印度尼西亚语', tr: '土耳其语', pl: '波兰语', ru: '俄语', uk: '乌克兰语', ja: '日语', ko: '韩语', zh: '中文', ar: '阿拉伯语', hi: '印地语', th: '泰语' },
    busyFlashcards: (fait, total) => `正在制作卡片：第 ${fait} 部分，共 ${total} 部分…`,
    flashcardsButton: '制作卡片',
    flashcardsIntro:
      '从文档中提取的问答，供您复习。每个答案都会与文档的文字进行比对。',
    flashcardsEmpty:
      '模型没有生成任何可用的卡片。请重试，或选择“更精确”的模型。',
    showAnswer: '查看答案',
    hideAnswer: '隐藏答案',
    foundInDocument: '已在文档中找到',
    toCheck: '请对照教材核实',
    exportAnki: '下载为 Anki 文件（.txt）',
    exportNote:
      '一个文本文件，每行一张卡片：Anki、Quizlet 和 Mnemosyne 都可以直接导入。',
    flashcardsPartial: (lues, total) => `卡片取自前 ${lues} 个部分（共 ${total} 个）：文档较长。`,
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    replaceLabel: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    disclaimer:
      'Mały model działający na Twoim urządzeniu: rzetelne podsumowanie, a nie opinia prawna. Zawsze sprawdzaj sam dokument.',
    noWebgpuTitle: 'Twoja przeglądarka nie oferuje WebGPU',
    noWebgpuLead: 'Asystent potrzebuje WebGPU, aby obliczać na Twojej karcie graficznej.',
    noWebgpuHints: {
      androidFirefox: 'Firefox na Androida wciąż nie oferuje WebGPU: otwórz tę stronę w Chrome, Edge lub Samsung Internet (Android 12 lub nowszy).',
      android: 'Na Androidzie WebGPU wymaga zaktualizowanego Chrome, Edge lub Samsung Internet, na Androidzie 12 lub nowszym; niektóre urządzenia pozostają wykluczone.',
      ios: 'Na iPhonie i iPadzie WebGPU wymaga iOS 26 lub nowszego: zaktualizuj urządzenie i otwórz ponownie tę stronę w Safari.',
      desktop: 'Użyj aktualnej wersji Chrome lub Edge, Safari 26 albo aktualnej wersji Firefox.',
    },
    webgpuLimiteTitle: 'Twoja przeglądarka ogranicza WebGPU',
    webgpuLimiteLead: 'Model potrzebuje 10 buforów pamięci na etap obliczeń; ta przeglądarka oferuje tylko {n}. Tak jest dziś w Firefoksie na komputerze: otwórz tę stronę w Chrome, Edge lub Safari 26.',
    noWebgpuTail: 'Nie ma alternatywy po stronie serwera: bez WebGPU to narzędzie po prostu staje się tu niedostępne, zamiast wysyłać Twój dokument gdzie indziej.',
    memoryWarning:
      'Twoje urządzenie zgłasza mniej niż 4 GB pamięci: model może wczytywać się wolno albo się nie powieść. Mimo to możesz spróbować.',
    modelChoiceTitle: 'Wybierz model',
    modelStandardLabel: 'Standardowy',
    modelPreciseLabel: 'Dokładniejszy',
    alreadyCached: 'już obecny na tym urządzeniu',
    downloadButton: (mo) => `Pobierz model (≈ ${mo} MB, jednorazowo, zostaje w pamięci podręcznej przeglądarki)`,
    loadButton: 'Wczytaj model',
    deleteModelButton: 'Usuń model z tego urządzenia',
    modelDeleted: 'Model usunięty z tego urządzenia.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB pobranych', cache: 'odczytywanie z pamięci podręcznej urządzenia', gpu: 'przygotowywanie na karcie graficznej', debut: 'przygotowywanie pobierania' })}`,
    tabs: { resume: 'Podsumuj', question: 'Zadaj pytanie', extraction: 'Daty i kwoty', traduction: 'Przetłumacz', fiches: 'Fiszki do nauki' },
    resumeButton: 'Podsumuj dokument',
    questionPlaceholder: 'Twoje pytanie o dokument…',
    askButton: 'Zadaj pytanie',
    extractButton: 'Wyodrębnij daty i kwoty',
    translateButton: 'Przetłumacz',
    translatePlaceholder: 'Wklej lub wpisz fragment, który chcesz przetłumaczyć…',
    translateTargetLabel: 'Język docelowy',
    stopButton: 'Zatrzymaj',
    busySummarizing: 'Podsumowywanie…',
    busyAnswering: 'Odpowiadanie…',
    busyExtracting: 'Wyodrębnianie…',
    busyTranslating: 'Tłumaczenie…',
    extractionEmpty: 'W dokumencie nie znaleziono dosłownie żadnej daty ani kwoty.',
    extractionType: 'Typ',
    extractionValue: 'Wartość',
    extractionContext: 'Kontekst',
    ecartesMessage: (n) =>
      n === 1
        ? `${n} element zaproponowany przez model i nieznaleziony w dokumencie został odrzucony.`
        : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)
          ? `${n} elementy zaproponowane przez model i nieznalezione w dokumencie zostały odrzucone.`
          : `${n} elementów zaproponowanych przez model i nieznalezionych w dokumencie zostało odrzuconych.`,
    errorNoText:
      'Ten plik PDF nie zawiera wystarczająco dużo tekstu, aby go podsumować lub przeszukać: to prawdopodobnie zeskanowany dokument.',
    errorNoTextLink: 'Uczyń ten plik PDF czytelnym (OCR)',
    errorPassword: 'Ten plik PDF jest zabezpieczony hasłem: nie można wyodrębnić tekstu.',
    errorGeneric: 'Nie można odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorModel: 'Model nie zdołał odpowiedzieć. Spróbuj ponownie albo wybierz inny model.',
    langNames: { fr: 'francuski', de: 'niemiecki', it: 'włoski', en: 'angielski', es: 'hiszpański', pt: 'portugalski', vi: 'wietnamski', nl: 'niderlandzki', id: 'indonezyjski', tr: 'turecki', pl: 'polski', ru: 'rosyjski', uk: 'ukraiński', ja: 'japoński', ko: 'koreański', zh: 'chiński', ar: 'arabski', hi: 'hindi', th: 'tajski' },
    busyFlashcards: (fait, total) => `Tworzenie fiszek: część ${fait} z ${total}…`,
    flashcardsButton: 'Utwórz fiszki',
    flashcardsIntro:
      'Pytania i odpowiedzi zaczerpnięte z dokumentu, do powtórki. Każda odpowiedź jest porównywana z tekstem dokumentu.',
    flashcardsEmpty:
      'Model nie utworzył żadnej użytecznej fiszki. Spróbuj ponownie albo wybierz model „Dokładniejszy”.',
    showAnswer: 'Pokaż odpowiedź',
    hideAnswer: 'Ukryj odpowiedź',
    foundInDocument: 'znaleziona w dokumencie',
    toCheck: 'do sprawdzenia w materiale',
    exportAnki: 'Pobierz dla Anki (.txt)',
    exportNote:
      'Plik tekstowy, jedna fiszka na wiersz: Anki, Quizlet i Mnemosyne importują go bez zmian.',
    flashcardsPartial: (lues, total) => `Fiszki zaczerpnięte z pierwszych ${lues} części z ${total}: dokument jest długi.`,
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    replaceLabel: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageCountLabel: (n) => `${n} sayfa`,
    disclaimer:
      'Cihazınızda çalışan küçük bir model: sadık bir özet, hukuki bir görüş değil. Her zaman belgenin kendisini kontrol edin.',
    noWebgpuTitle: 'Tarayıcınız WebGPU sunmuyor',
    noWebgpuLead: 'Asistanın ekran kartınızda hesaplama yapabilmesi için WebGPU gerekiyor.',
    noWebgpuHints: {
      androidFirefox: 'Android için Firefox henüz WebGPU sunmuyor: bu sayfayı Chrome, Edge veya Samsung Internet’te açın (Android 12 veya üzeri).',
      android: 'Android’de WebGPU, güncel Chrome, Edge veya Samsung Internet gerektirir, Android 12 veya üzerinde; bazı cihazlar kapsam dışında kalır.',
      ios: 'iPhone ve iPad’de WebGPU, iOS 26 veya üzerini gerektirir: cihazı güncelleyin ve bu sayfayı Safari’de yeniden açın.',
      desktop: 'Chrome veya Edge’in güncel bir sürümünü, Safari 26’yı veya Firefox’un güncel bir sürümünü kullanın.',
    },
    webgpuLimiteTitle: 'Tarayıcınız WebGPU’yu sınırlıyor',
    webgpuLimiteLead: 'Model, hesaplama aşaması başına 10 depolama arabelleği istiyor; bu tarayıcı yalnızca {n} sunuyor. Bugün masaüstü Firefox’ta durum böyle: bu sayfayı Chrome, Edge veya Safari 26’da açın.',
    noWebgpuTail: 'Sunucuda bir alternatif yok: WebGPU olmadan, bu araç belgenizi başka bir yere göndermek yerine burada basitçe kullanılamaz hale gelir.',
    memoryWarning:
      'Cihazınız 4 GB’tan az bellek gösteriyor: model yavaş yüklenebilir veya başarısız olabilir. Yine de deneyebilirsiniz.',
    modelChoiceTitle: 'Bir model seçin',
    modelStandardLabel: 'Standart',
    modelPreciseLabel: 'Daha kesin',
    alreadyCached: 'bu cihazda zaten mevcut',
    downloadButton: (mo) => `Modeli indir (≈ ${mo} MB, yalnızca bir kez, tarayıcı önbelleğinde kalır)`,
    loadButton: 'Modeli yükle',
    deleteModelButton: 'Modeli bu cihazdan sil',
    modelDeleted: 'Model bu cihazdan silindi.',
    progress: (pct, text) => `%${Math.round(pct * 100)} — ${etapeChargement(text, { mo: 'MB indirildi', cache: 'bu cihazın önbelleğinden okunuyor', gpu: 'ekran kartında hazırlanıyor', debut: 'indirme hazırlanıyor' })}`,
    tabs: { resume: 'Özetle', question: 'Soru sor', extraction: 'Tarihler ve tutarlar', traduction: 'Çevir', fiches: 'Tekrar kartları' },
    resumeButton: 'Belgeyi özetle',
    questionPlaceholder: 'Belge hakkındaki sorunuz…',
    askButton: 'Soruyu sor',
    extractButton: 'Tarihleri ve tutarları çıkar',
    translateButton: 'Çevir',
    translatePlaceholder: 'Çevirmek istediğiniz bölümü yapıştırın veya yazın…',
    translateTargetLabel: 'Hedef dil',
    stopButton: 'Durdur',
    busySummarizing: 'Özetleniyor…',
    busyAnswering: 'Yanıtlanıyor…',
    busyExtracting: 'Çıkarılıyor…',
    busyTranslating: 'Çevriliyor…',
    extractionEmpty: 'Belgede hiçbir tarih veya tutar birebir bulunamadı.',
    extractionType: 'Tür',
    extractionValue: 'Değer',
    extractionContext: 'Bağlam',
    ecartesMessage: (n) =>
      `Modelin önerdiği ve belgede bulunamayan ${n} öğe göz ardı edildi.`,
    errorNoText:
      'Bu PDF, özetlenmek veya sorgulanmak için yeterli metin içermiyor: muhtemelen taranmış bir belge.',
    errorNoTextLink: 'Bu PDF’i okunabilir yap (OCR)',
    errorPassword: 'Bu PDF parola korumalı: metin çıkarılamıyor.',
    errorGeneric: 'Bu PDF okunamıyor. Geçerli bir dosya olduğundan emin olun.',
    errorModel: 'Model yanıt veremedi. Tekrar deneyin veya diğer modeli seçin.',
    langNames: { fr: 'Fransızca', de: 'Almanca', it: 'İtalyanca', en: 'İngilizce', es: 'İspanyolca', pt: 'Portekizce', vi: 'Vietnamca', nl: 'Hollandaca', id: 'Endonezce', tr: 'Türkçe', pl: 'Lehçe', ru: 'Rusça', uk: 'Ukraynaca', ja: 'Japonca', ko: 'Korece', zh: 'Çince', ar: 'Arapça', hi: 'Hintçe', th: 'Tayca' },
    busyFlashcards: (fait, total) => `Kartlar oluşturuluyor: ${total} bölümden ${fait}.…`,
    flashcardsButton: 'Kartları oluştur',
    flashcardsIntro:
      'Tekrar etmek için belgeden alınan sorular ve yanıtlar. Her yanıt, belgenin metniyle karşılaştırılır.',
    flashcardsEmpty:
      'Model kullanılabilir bir kart üretemedi. Tekrar deneyin veya «daha kesin» modeli seçin.',
    showAnswer: 'Yanıtı göster',
    hideAnswer: 'Yanıtı gizle',
    foundInDocument: 'belgede bulundu',
    toCheck: 'derste kontrol edilecek',
    exportAnki: 'Anki için indir (.txt)',
    exportNote:
      'Bir metin dosyası, satır başına bir kart: Anki, Quizlet ve Mnemosyne bunu olduğu gibi içe aktarır.',
    flashcardsPartial: (lues, total) => `Kartlar, ${total} bölümden ilk ${lues} tanesinden alındı: belge uzun.`,
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    replaceLabel: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageCountLabel: (n) => `${n} halaman`,
    disclaimer:
      'Model kecil yang berjalan di perangkat Anda: ringkasan yang setia, bukan pendapat hukum. Selalu periksa dokumen aslinya.',
    noWebgpuTitle: 'Peramban Anda tidak mendukung WebGPU',
    noWebgpuLead: 'Asisten memerlukan WebGPU untuk menghitung pada kartu grafis Anda.',
    noWebgpuHints: {
      androidFirefox: 'Firefox untuk Android belum mendukung WebGPU: buka halaman ini di Chrome, Edge, atau Samsung Internet (Android 12 atau lebih baru).',
      android: 'Di Android, WebGPU memerlukan Chrome, Edge, atau Samsung Internet versi terbaru, pada Android 12 atau lebih baru; beberapa perangkat tidak mendukungnya.',
      ios: 'Di iPhone dan iPad, WebGPU memerlukan iOS 26 atau lebih baru: perbarui perangkat Anda dan buka kembali halaman ini di Safari.',
      desktop: 'Gunakan versi terbaru Chrome atau Edge, Safari 26, atau versi terbaru Firefox.',
    },
    webgpuLimiteTitle: 'Browser Anda membatasi WebGPU',
    webgpuLimiteLead: 'Model membutuhkan 10 buffer penyimpanan per tahap komputasi; browser ini hanya menyediakan {n}. Saat ini hal itu terjadi pada Firefox di komputer: buka halaman ini di Chrome, Edge, atau Safari 26.',
    noWebgpuTail: 'Tidak ada alternatif di server: tanpa WebGPU, alat ini sekadar tidak tersedia di sini, alih-alih mengirim dokumen Anda ke tempat lain.',
    memoryWarning:
      'Perangkat Anda menunjukkan memori kurang dari 4 GB: model bisa memuat lambat atau gagal. Anda tetap bisa mencobanya.',
    modelChoiceTitle: 'Pilih model',
    modelStandardLabel: 'Standar',
    modelPreciseLabel: 'Lebih akurat',
    alreadyCached: 'sudah ada di perangkat ini',
    downloadButton: (mo) => `Unduh model (≈ ${mo} MB, satu kali, disimpan di tembolok peramban)`,
    loadButton: 'Muat model',
    deleteModelButton: 'Hapus model dari perangkat ini',
    modelDeleted: 'Model dihapus dari perangkat ini.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB diunduh', cache: 'membaca dari tembolok perangkat ini', gpu: 'menyiapkan pada kartu grafis', debut: 'menyiapkan unduhan' })}`,
    tabs: { resume: 'Ringkas', question: 'Ajukan pertanyaan', extraction: 'Tanggal dan jumlah', traduction: 'Terjemahkan', fiches: 'Kartu belajar' },
    resumeButton: 'Ringkas dokumen',
    questionPlaceholder: 'Pertanyaan Anda tentang dokumen…',
    askButton: 'Ajukan pertanyaan',
    extractButton: 'Ekstrak tanggal dan jumlah',
    translateButton: 'Terjemahkan',
    translatePlaceholder: 'Tempel atau ketik bagian yang ingin diterjemahkan…',
    translateTargetLabel: 'Bahasa tujuan',
    stopButton: 'Berhenti',
    busySummarizing: 'Meringkas…',
    busyAnswering: 'Menjawab…',
    busyExtracting: 'Mengekstrak…',
    busyTranslating: 'Menerjemahkan…',
    extractionEmpty: 'Tidak ada tanggal maupun jumlah yang ditemukan secara harfiah dalam dokumen.',
    extractionType: 'Jenis',
    extractionValue: 'Nilai',
    extractionContext: 'Konteks',
    ecartesMessage: (n) =>
      `${n} elemen yang diusulkan model tetapi tidak ditemukan dalam dokumen telah disingkirkan.`,
    errorNoText:
      'PDF ini tidak mengandung cukup teks untuk diringkas atau ditanyai: kemungkinan ini dokumen hasil pindai.',
    errorNoTextLink: 'Buat PDF ini dapat dibaca (OCR)',
    errorPassword: 'PDF ini dilindungi kata sandi: teks tidak dapat diekstrak.',
    errorGeneric: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorModel: 'Model tidak dapat memberikan jawaban. Coba lagi atau pilih model lain.',
    langNames: { fr: 'bahasa Prancis', de: 'bahasa Jerman', it: 'bahasa Italia', en: 'bahasa Inggris', es: 'bahasa Spanyol', pt: 'bahasa Portugis', vi: 'bahasa Vietnam', nl: 'bahasa Belanda', id: 'bahasa Indonesia', tr: 'bahasa Turki', pl: 'bahasa Polandia', ru: 'bahasa Rusia', uk: 'bahasa Ukraina', ja: 'bahasa Jepang', ko: 'bahasa Korea', zh: 'bahasa Mandarin', ar: 'bahasa Arab', hi: 'bahasa Hindi', th: 'bahasa Thai' },
    busyFlashcards: (fait, total) => `Membuat kartu: bagian ${fait} dari ${total}…`,
    flashcardsButton: 'Buat kartu',
    flashcardsIntro:
      'Pertanyaan dan jawaban diambil dari dokumen, untuk dipelajari kembali. Setiap jawaban dibandingkan dengan teks dokumen.',
    flashcardsEmpty:
      'Model tidak menghasilkan kartu yang dapat digunakan. Coba lagi atau pilih model «lebih akurat».',
    showAnswer: 'Lihat jawaban',
    hideAnswer: 'Sembunyikan jawaban',
    foundInDocument: 'ditemukan dalam dokumen',
    toCheck: 'perlu diperiksa dalam materi',
    exportAnki: 'Unduh untuk Anki (.txt)',
    exportNote:
      'Berkas teks, satu kartu per baris: Anki, Quizlet, dan Mnemosyne dapat mengimpornya apa adanya.',
    flashcardsPartial: (lues, total) => `Kartu diambil dari ${lues} bagian pertama dari ${total}: dokumen ini panjang.`,
  },
  nl: {
    dropLabel: 'Sleep uw PDF hierheen',
    replaceLabel: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageCountLabel: (n) => `${n} pagina${n !== 1 ? '’s' : ''}`,
    disclaimer:
      'Een klein model dat op uw apparaat draait: een getrouwe samenvatting, geen juridisch advies. Controleer altijd het document zelf.',
    noWebgpuTitle: 'Uw browser biedt geen WebGPU',
    noWebgpuLead: 'De assistent heeft WebGPU nodig om te rekenen op uw videokaart.',
    noWebgpuHints: {
      androidFirefox: 'Firefox voor Android biedt nog geen WebGPU: open deze pagina in Chrome, Edge of Samsung Internet (Android 12 of nieuwer).',
      android: 'Op Android vereist WebGPU een actuele versie van Chrome, Edge of Samsung Internet op Android 12 of nieuwer; sommige toestellen blijven uitgesloten.',
      ios: 'Op iPhone en iPad vereist WebGPU iOS 26 of nieuwer: werk het toestel bij en open deze pagina daarna opnieuw in Safari.',
      desktop: 'Gebruik een recente versie van Chrome of Edge, Safari 26, of een recente versie van Firefox.',
    },
    webgpuLimiteTitle: 'Uw browser beperkt WebGPU',
    webgpuLimiteLead: 'Het model heeft 10 opslagbuffers per rekenstap nodig; deze browser biedt er maar {n}. Dat geldt vandaag voor Firefox op de computer: open deze pagina in Chrome, Edge of Safari 26.',
    noWebgpuTail: 'Er is geen alternatief via de server: zonder WebGPU blijft deze tool hier gewoon onbruikbaar, in plaats van uw document elders naartoe te sturen.',
    memoryWarning:
      'Uw apparaat meldt minder dan 4 GB geheugen: het model kan traag laden of mislukken. U kunt het toch proberen.',
    modelChoiceTitle: 'Kies een model',
    modelStandardLabel: 'Standaard',
    modelPreciseLabel: 'Preciezer',
    alreadyCached: 'al op dit apparaat',
    downloadButton: (mo) => `Model downloaden (≈ ${mo} MB, eenmalig, blijft in de cache van de browser)`,
    loadButton: 'Model laden',
    deleteModelButton: 'Model van dit apparaat verwijderen',
    modelDeleted: 'Model van dit apparaat verwijderd.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB gedownload', cache: 'lezen uit de cache van dit apparaat', gpu: 'voorbereiden op de videokaart', debut: 'download wordt voorbereid' })}`,
    tabs: { resume: 'Samenvatten', question: 'Vraag stellen', extraction: 'Data en bedragen', traduction: 'Vertalen', fiches: 'Studiekaarten' },
    resumeButton: 'Document samenvatten',
    questionPlaceholder: 'Uw vraag over het document…',
    askButton: 'Vraag stellen',
    extractButton: 'Data en bedragen extraheren',
    translateButton: 'Vertalen',
    translatePlaceholder: 'Plak of typ de te vertalen passage…',
    translateTargetLabel: 'Doeltaal',
    stopButton: 'Stoppen',
    busySummarizing: 'Bezig met samenvatten…',
    busyAnswering: 'Bezig met antwoorden…',
    busyExtracting: 'Bezig met extraheren…',
    busyTranslating: 'Bezig met vertalen…',
    extractionEmpty: 'Geen enkele datum en geen enkel bedrag letterlijk teruggevonden in het document.',
    extractionType: 'Type',
    extractionValue: 'Waarde',
    extractionContext: 'Context',
    ecartesMessage: (n) =>
      `${n} ${n !== 1 ? 'door het model voorgestelde elementen die niet in het document zijn teruggevonden, zijn verworpen' : 'door het model voorgesteld element dat niet in het document is teruggevonden, is verworpen'}.`,
    errorNoText:
      'Dit PDF-bestand bevat niet genoeg tekst om te worden samengevat of bevraagd: het gaat waarschijnlijk om een gescand document.',
    errorNoTextLink: 'Dit PDF-bestand leesbaar maken (OCR)',
    errorPassword: 'Dit PDF-bestand is beveiligd met een wachtwoord: de tekst kan niet worden geëxtraheerd.',
    errorGeneric: 'Dit PDF-bestand kan niet worden gelezen. Controleer of het om een geldig bestand gaat.',
    errorModel: 'Het model kon niet antwoorden. Probeer het opnieuw, of kies het andere model.',
    langNames: { fr: 'Frans', de: 'Duits', it: 'Italiaans', en: 'Engels', es: 'Spaans', pt: 'Portugees', vi: 'Vietnamees', nl: 'Nederlands', id: 'Indonesisch', tr: 'Turks', pl: 'Pools', ru: 'Russisch', uk: 'Oekraïens', ja: 'Japans', ko: 'Koreaans', zh: 'Chinees', ar: 'Arabisch', hi: 'Hindi', th: 'Thai' },
    busyFlashcards: (fait, total) => `Studiekaarten worden gemaakt: deel ${fait} van ${total}…`,
    flashcardsButton: 'Studiekaarten maken',
    flashcardsIntro:
      'Vragen en antwoorden uit het document, om te oefenen. Elk antwoord wordt vergeleken met de tekst van het document.',
    flashcardsEmpty:
      'Het model heeft geen enkele bruikbare kaart geproduceerd. Probeer het opnieuw, of kies het model “preciezer”.',
    showAnswer: 'Antwoord tonen',
    hideAnswer: 'Antwoord verbergen',
    foundInDocument: 'gevonden in het document',
    toCheck: 'te controleren in de cursus',
    exportAnki: 'Downloaden voor Anki (.txt)',
    exportNote:
      'Een tekstbestand, één kaart per regel: Anki, Quizlet en Mnemosyne importeren het zoals het is.',
    flashcardsPartial: (lues, total) => `Kaarten uit de eerste ${lues} van ${total} delen: het document is lang.`,
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    replaceLabel: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageCountLabel: (n) => `${n} trang`,
    disclaimer:
      'Một mô hình nhỏ chạy trên thiết bị của bạn: bản tóm tắt trung thực, không phải ý kiến pháp lý. Luôn kiểm tra lại trong tài liệu.',
    noWebgpuTitle: 'Trình duyệt của bạn không hỗ trợ WebGPU',
    noWebgpuLead: 'Trợ lý cần WebGPU để tính toán trên card đồ họa của bạn.',
    noWebgpuHints: {
      androidFirefox: 'Firefox cho Android chưa hỗ trợ WebGPU: hãy mở trang này bằng Chrome, Edge hoặc Samsung Internet (Android 12 trở lên).',
      android: 'Trên Android, WebGPU cần Chrome, Edge hoặc Samsung Internet phiên bản mới, trên Android 12 trở lên; một số thiết bị vẫn không hỗ trợ.',
      ios: 'Trên iPhone và iPad, WebGPU cần iOS 26 trở lên: hãy cập nhật thiết bị rồi mở lại trang này bằng Safari.',
      desktop: 'Hãy dùng phiên bản mới của Chrome hoặc Edge, Safari 26, hoặc phiên bản mới của Firefox.',
    },
    webgpuLimiteTitle: 'Trình duyệt của bạn giới hạn WebGPU',
    webgpuLimiteLead: 'Mô hình cần 10 bộ đệm lưu trữ cho mỗi giai đoạn tính toán; trình duyệt này chỉ cung cấp {n}. Hiện nay Firefox trên máy tính là như vậy: hãy mở trang này bằng Chrome, Edge hoặc Safari 26.',
    noWebgpuTail: 'Không có phương án dự phòng trên máy chủ: nếu không có WebGPU, công cụ này chỉ đơn giản là không dùng được ở đây, thay vì gửi tài liệu của bạn đi nơi khác.',
    memoryWarning:
      'Thiết bị của bạn báo có ít hơn 4 GB bộ nhớ: mô hình có thể tải chậm hoặc thất bại. Bạn vẫn có thể thử.',
    modelChoiceTitle: 'Chọn một mô hình',
    modelStandardLabel: 'Tiêu chuẩn',
    modelPreciseLabel: 'Chính xác hơn',
    alreadyCached: 'đã có trên thiết bị này',
    downloadButton: (mo) => `Tải mô hình (≈ ${mo} MB, một lần duy nhất, lưu trong bộ nhớ đệm của trình duyệt)`,
    loadButton: 'Nạp mô hình',
    deleteModelButton: 'Xóa mô hình khỏi thiết bị này',
    modelDeleted: 'Đã xóa mô hình khỏi thiết bị này.',
    progress: (pct, text) => `${Math.round(pct * 100)}% — ${etapeChargement(text, { mo: 'MB đã tải', cache: 'đang đọc từ bộ nhớ đệm của thiết bị này', gpu: 'đang chuẩn bị trên card đồ họa', debut: 'đang chuẩn bị tải xuống' })}`,
    tabs: { resume: 'Tóm tắt', question: 'Đặt câu hỏi', extraction: 'Ngày tháng và số tiền', traduction: 'Dịch', fiches: 'Thẻ ôn tập' },
    resumeButton: 'Tóm tắt tài liệu',
    questionPlaceholder: 'Câu hỏi của bạn về tài liệu…',
    askButton: 'Đặt câu hỏi',
    extractButton: 'Trích xuất ngày tháng và số tiền',
    translateButton: 'Dịch',
    translatePlaceholder: 'Dán hoặc gõ đoạn văn cần dịch…',
    translateTargetLabel: 'Ngôn ngữ đích',
    stopButton: 'Dừng',
    busySummarizing: 'Đang tóm tắt…',
    busyAnswering: 'Đang trả lời…',
    busyExtracting: 'Đang trích xuất…',
    busyTranslating: 'Đang dịch…',
    extractionEmpty: 'Không tìm thấy ngày tháng hay số tiền nào xuất hiện nguyên văn trong tài liệu.',
    extractionType: 'Loại',
    extractionValue: 'Giá trị',
    extractionContext: 'Ngữ cảnh',
    ecartesMessage: (n) =>
      `${n} mục do mô hình đề xuất nhưng không tìm thấy trong tài liệu đã bị loại bỏ.`,
    errorNoText:
      'Tệp PDF này không chứa đủ văn bản để tóm tắt hay đặt câu hỏi: đây có lẽ là một tài liệu đã quét.',
    errorNoTextLink: 'Làm cho tệp PDF này có thể đọc được (OCR)',
    errorPassword: 'Tệp PDF này được bảo vệ bằng mật khẩu: không thể trích xuất văn bản của nó.',
    errorGeneric: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có phải là tệp hợp lệ không.',
    errorModel: 'Mô hình không thể trả lời. Hãy thử lại, hoặc chọn mô hình khác.',
    langNames: { fr: 'tiếng Pháp', de: 'tiếng Đức', it: 'tiếng Ý', en: 'tiếng Anh', es: 'tiếng Tây Ban Nha', pt: 'tiếng Bồ Đào Nha', vi: 'tiếng Việt', nl: 'tiếng Hà Lan', id: 'tiếng Indonesia', tr: 'tiếng Thổ Nhĩ Kỳ', pl: 'tiếng Ba Lan', ru: 'tiếng Nga', uk: 'tiếng Ukraina', ja: 'tiếng Nhật', ko: 'tiếng Hàn', zh: 'tiếng Trung', ar: 'tiếng Ả Rập', hi: 'tiếng Hindi', th: 'tiếng Thái' },
    busyFlashcards: (fait, total) => `Đang tạo thẻ ôn tập: phần ${fait} trên ${total}…`,
    flashcardsButton: 'Tạo thẻ ôn tập',
    flashcardsIntro:
      'Các câu hỏi và câu trả lời rút ra từ tài liệu, để ôn tập. Mỗi câu trả lời đều được đối chiếu với văn bản của tài liệu.',
    flashcardsEmpty:
      'Mô hình không tạo ra được thẻ nào dùng được. Hãy thử lại, hoặc chọn mô hình «chính xác hơn».',
    showAnswer: 'Xem câu trả lời',
    hideAnswer: 'Ẩn câu trả lời',
    foundInDocument: 'tìm thấy trong tài liệu',
    toCheck: 'cần kiểm tra lại trong bài học',
    exportAnki: 'Tải xuống cho Anki (.txt)',
    exportNote:
      'Một tệp văn bản, mỗi dòng một thẻ: Anki, Quizlet và Mnemosyne nhập vào nguyên trạng.',
    flashcardsPartial: (lues, total) => `Thẻ ôn tập được tạo từ ${lues} phần đầu trên ${total}: tài liệu này dài.`,
  },
}

/**
 * Firefox pour Android n'expose pas WebGPU (désactivé par défaut, état vérifié
 * le 25.09.2026) ; iOS l'a depuis la version 26 ; Android depuis Chrome 121 sur
 * Android 12. Le conseil affiché en cas de refus dépend donc de la plateforme.
 */
function detecterPlateforme(): Plateforme {
  const ua = navigator.userAgent
  if (/Android/i.test(ua)) return /Firefox\//.test(ua) ? 'androidFirefox' : 'android'
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  return ios ? 'ios' : 'desktop'
}

/** Détection au montage seulement : `navigator.gpu` n'existe pas au rendu serveur. */
function useEtatMoteur() {
  const [etat, setEtat] = useState<EtatMoteur>('verification')
  const [plateforme, setPlateforme] = useState<Plateforme>('desktop')
  const [memoireLimitee, setMemoireLimitee] = useState(false)
  const [modelePrecisAutorise, setModelePrecisAutorise] = useState(false)
  const [cacheStandard, setCacheStandard] = useState(false)
  const [cachePrecis, setCachePrecis] = useState(false)
  const [tamponsOfferts, setTamponsOfferts] = useState(0)

  useEffect(() => {
    let annule = false
    ;(async () => {
      try {
        setPlateforme(detecterPlateforme())
        const gpu = (navigator as Navigator & { gpu?: { requestAdapter: (o?: unknown) => Promise<unknown> } }).gpu
        if (!gpu) {
          if (!annule) setEtat('indisponible')
          return
        }
        const adapter = (await gpu.requestAdapter()) as {
          limits?: { maxBufferSize?: number; maxStorageBuffersPerShaderStage?: number }
        } | null
        if (!adapter) {
          if (!annule) setEtat('indisponible')
          return
        }
        const tampons = adapter.limits?.maxStorageBuffersPerShaderStage ?? 0
        if (tampons < TAMPONS_STOCKAGE_REQUIS) {
          if (!annule) {
            setTamponsOfferts(tampons)
            setEtat('limite')
          }
          return
        }
        const memoire = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
        if (typeof memoire === 'number' && memoire < 4) setMemoireLimitee(true)
        const maxBuffer = adapter.limits?.maxBufferSize ?? 0
        const precisAutorise = maxBuffer >= SEUIL_VRAM_PRECIS
        if (annule) return
        setModelePrecisAutorise(precisAutorise)

        const { hasModelInCache } = await import('@mlc-ai/web-llm')
        const [std, precis] = await Promise.all([
          hasModelInCache(MODELE_STANDARD).catch(() => false),
          precisAutorise ? hasModelInCache(MODELE_PRECIS).catch(() => false) : Promise.resolve(false),
        ])
        if (annule) return
        setCacheStandard(std)
        setCachePrecis(precis)
        setEtat('a_choisir')
      } catch {
        if (!annule) setEtat('indisponible')
      }
    })()
    return () => {
      annule = true
    }
  }, [])

  return { etat, setEtat, plateforme, memoireLimitee, modelePrecisAutorise, cacheStandard, cachePrecis, setCacheStandard, setCachePrecis, tamponsOfferts }
}

export default function AssistantPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const {
    etat,
    setEtat,
    plateforme,
    memoireLimitee,
    modelePrecisAutorise,
    cacheStandard,
    cachePrecis,
    setCacheStandard,
    setCachePrecis,
    tamponsOfferts,
  } = useEtatMoteur()

  const [modeleChoisi, setModeleChoisi] = useState<'standard' | 'precis'>('standard')
  const [progression, setProgression] = useState({ progress: 0, text: '' })
  // Le moteur et le worker vivent en dehors de l'état React : les recréer à
  // chaque rendu romprait la connexion avec le worker déjà chargé.
  const engineRef = useRef<import('@mlc-ai/web-llm').WebWorkerMLCEngine | null>(null)

  const [file, setFile] = useState<File | null>(null)
  const [filename, setFilename] = useState('')
  const [pagesTexte, setPagesTexte] = useState<string[] | null>(null)
  const [tranches, setTranches] = useState<Tranche[]>([])
  const [erreurFichier, setErreurFichier] = useState('')

  const [fonction, setFonction] = useState<Fonction>('resume')
  const [question, setQuestion] = useState('')
  const [passage, setPassage] = useState('')
  const [langueCible, setLangueCible] = useState<Lang>(LANGS.find((l) => l.code !== lang)?.code ?? 'en')
  const [reponse, setReponse] = useState('')
  const [enCours, setEnCours] = useState(false)
  const [erreurReponse, setErreurReponse] = useState('')
  const [messageDecoupage, setMessageDecoupage] = useState('')
  const [extraction, setExtraction] = useState<{ elements: ElementExtrait[]; ecartes: number } | null>(null)
  const [fiches, setFiches] = useState<Fiche[] | null>(null)
  const [fichesPartielles, setFichesPartielles] = useState(false)
  const [progresFiches, setProgresFiches] = useState('')
  const [reponsesVues, setReponsesVues] = useState<Set<number>>(new Set())

  const pageCount = pagesTexte?.length ?? 0
  const pagesVides = pagesTexte ? pagesTexte.filter((p) => p.trim() === '').length : 0
  const texteInsuffisant = pagesTexte !== null && pageCount > 0 && pagesVides > pageCount / 2

  const modeleId = modeleChoisi === 'standard' ? MODELE_STANDARD : MODELE_PRECIS
  const dejaEnCache = modeleChoisi === 'standard' ? cacheStandard : cachePrecis
  const tailleModeleMo = modeleChoisi === 'standard' ? 850 : 2200

  const addFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setFile(f)
    setFilename(f.name)
    setErreurFichier('')
    setPagesTexte(null)
    setReponse('')
    setExtraction(null)
    setFiches(null)
    setMessageDecoupage('')
    try {
      const bytes = await readFileBytes(f)
      const doc = await openPdfJsDoc(bytes)
      const pages: string[] = []
      for (let i = 0; i < doc.numPages; i++) {
        const page = await doc.getPage(i + 1)
        const content = await page.getTextContent()
        let pageText = ''
        for (const item of content.items) {
          if ('str' in item) {
            pageText += item.str
            pageText += item.hasEOL ? '\n' : ' '
          }
        }
        pages.push(pageText.trim())
      }
      await closePdfJsDoc(doc)
      setPagesTexte(pages)
      const nouvellesTranches = decouperEnTranches(pages)
      setTranches(nouvellesTranches)
      if (documentEstLong(nouvellesTranches)) {
        setMessageDecoupage(phraseDecoupage(lang, nouvellesTranches.length))
      }
    } catch (e) {
      const name = e instanceof Error ? e.name : ''
      const message = e instanceof Error ? e.message : ''
      setErreurFichier(
        name === 'PasswordException' || /password|encrypt/i.test(message) ? t.errorPassword : t.errorGeneric,
      )
      setFile(null)
    }
  }

  const chargerMoteur = async () => {
    setEtat('telechargement')
    setProgression({ progress: 0, text: '' })
    try {
      const { CreateWebWorkerMLCEngine } = await import('@mlc-ai/web-llm')
      const worker = new Worker(new URL('../../lib/assistant.worker.ts', import.meta.url), { type: 'module' })
      const engine = await CreateWebWorkerMLCEngine(worker, modeleId, {
        initProgressCallback: (report) => setProgression({ progress: report.progress, text: report.text }),
      })
      engineRef.current = engine
      setEtat('pret')
      if (modeleChoisi === 'standard') setCacheStandard(true)
      else setCachePrecis(true)
    } catch (e) {
      console.error('Assistant local : chargement du modèle impossible', modeleId, e)
      setEtat('erreur')
    }
  }

  const supprimerModele = async () => {
    const { deleteModelAllInfoInCache } = await import('@mlc-ai/web-llm')
    await deleteModelAllInfoInCache(modeleId).catch(() => undefined)
    if (modeleChoisi === 'standard') setCacheStandard(false)
    else setCachePrecis(false)
    if (engineRef.current) {
      await engineRef.current.unload().catch(() => undefined)
      engineRef.current = null
      setEtat('a_choisir')
    }
  }

  const arreter = () => {
    engineRef.current?.interruptGenerate()
  }

  const genererFlux = async (messages: { role: 'system' | 'user'; content: string }[], maxTokens: number) => {
    const engine = engineRef.current
    if (!engine) return ''
    const flux = await engine.chat.completions.create({
      messages,
      temperature: 0.2,
      frequency_penalty: 0.6,
      presence_penalty: 0.3,
      max_tokens: maxTokens,
      stream: true,
    })
    let complet = ''
    for await (const morceau of flux) {
      const delta = morceau.choices[0]?.delta?.content ?? ''
      complet += delta
      setReponse((precedent) => precedent + delta)
    }
    return complet
  }

  const resumer = async () => {
    if (!pagesTexte) return
    setEnCours(true)
    setErreurReponse('')
    setReponse('')
    try {
      if (!documentEstLong(tranches)) {
        await genererFlux(construirePromptResume(lang, tranches[0]?.texte ?? ''), maxTokensResume())
      } else {
        const resumesPartiels: string[] = []
        for (const tr of tranches) {
          const engine = engineRef.current
          if (!engine) break
          const res = await engine.chat.completions.create({
            messages: construirePromptResumePartiel(lang, tr.texte),
            temperature: 0.2,
            frequency_penalty: 0.6,
            presence_penalty: 0.3,
            max_tokens: maxTokensResume(),
            stream: false,
          })
          resumesPartiels.push(res.choices[0]?.message?.content ?? '')
        }
        await genererFlux(construirePromptResumeDesResumes(lang, resumesPartiels), maxTokensResume())
      }
    } catch {
      setErreurReponse(t.errorModel)
    } finally {
      setEnCours(false)
    }
  }

  const repondre = async () => {
    if (!pagesTexte || question.trim() === '') return
    setEnCours(true)
    setErreurReponse('')
    setReponse('')
    try {
      const pertinentes = selectionnerTranchesPertinentes(tranches, question, 2)
      const contexte = pertinentes.map((tr) => tr.texte).join('\n\n')
      await genererFlux(construirePromptReponse(lang, question, contexte), maxTokensReponse())
    } catch {
      setErreurReponse(t.errorModel)
    } finally {
      setEnCours(false)
    }
  }

  const extraire = async () => {
    if (!pagesTexte) return
    setEnCours(true)
    setErreurReponse('')
    setExtraction(null)
    try {
      const texteComplet = pagesTexte.join('\n\n')
      // L'extraction porte sur l'ensemble du document, une tranche à la fois
      // (le contexte du modèle ne tient pas un long document entier) : chaque
      // sortie est analysée et validée séparément, contre le texte complet
      // (une valeur d'une tranche peut être recopiée avec la ponctuation
      // exacte d'une autre page), puis les résultats validés s'additionnent.
      let elements: ElementExtrait[] = []
      let ecartes = 0
      for (const tr of tranches) {
        const engine = engineRef.current
        if (!engine) break
        const res = await engine.chat.completions.create({
          messages: construirePromptExtraction(lang, tr.texte),
          temperature: 0.2,
          frequency_penalty: 0.6,
          presence_penalty: 0.3,
          max_tokens: maxTokensExtraction(),
          stream: false,
        })
        const r = parserExtraction(res.choices[0]?.message?.content ?? '', texteComplet)
        elements = elements.concat(r.elements)
        ecartes += r.ecartes
      }
      // Le relevé déterministe du texte passe en premier ; les propositions
      // du modèle, déjà validées contre le texte, n'ajoutent que ce qu'il n'a
      // pas vu (dates en toutes lettres inhabituelles, montants sans devise).
      setExtraction({ elements: fusionnerExtractions(releverDatesEtMontants(texteComplet), elements), ecartes })
    } catch {
      setErreurReponse(t.errorModel)
    } finally {
      setEnCours(false)
    }
  }

  const traduire = async () => {
    if (passage.trim() === '') return
    setEnCours(true)
    setErreurReponse('')
    setReponse('')
    try {
      await genererFlux(construirePromptTraduction(lang, langueCible, passage), maxTokensTraduction(passage))
    } catch {
      setErreurReponse(t.errorModel)
    } finally {
      setEnCours(false)
    }
  }

  /**
   * Fiches de révision : une demande par tranche (le contexte du modèle ne
   * tient pas un long cours entier), quatre tranches au plus pour une
   * attente raisonnable. Chaque réponse est comparée au texte du document
   * complet (parserFiches) ; les fiches s'affichent au fil des tranches.
   */
  const reviser = async () => {
    if (!pagesTexte) return
    setEnCours(true)
    setErreurReponse('')
    setFiches([])
    setReponsesVues(new Set())
    const texteComplet = pagesTexte.join('\n\n')
    const aLire = tranches.slice(0, TRANCHES_FICHES_MAX)
    setFichesPartielles(tranches.length > aLire.length)
    try {
      let toutes: Fiche[] = []
      for (const [i, tr] of aLire.entries()) {
        const engine = engineRef.current
        if (!engine) break
        setProgresFiches(t.busyFlashcards(i + 1, aLire.length))
        const res = await engine.chat.completions.create({
          messages: construirePromptFiches(lang, tr.texte),
          temperature: 0.3,
          frequency_penalty: 0.6,
          presence_penalty: 0.3,
          max_tokens: maxTokensFiches(),
          stream: false,
        })
        const vues = new Set(toutes.map((f) => f.question.toLowerCase()))
        const nouvelles = parserFiches(res.choices[0]?.message?.content ?? '', texteComplet).filter(
          (f) => !vues.has(f.question.toLowerCase()),
        )
        toutes = toutes.concat(nouvelles)
        setFiches(toutes)
      }
    } catch {
      setErreurReponse(t.errorModel)
    } finally {
      setProgresFiches('')
      setEnCours(false)
    }
  }

  const exporterFiches = () => {
    if (!fiches?.length) return
    const base = filename.replace(/\.pdf$/i, '') || 'fiches'
    downloadBlob(fichesEnTexteTabule(fiches), `${base}-fiches.txt`, 'text/plain;charset=utf-8')
  }

  const lancer = () => {
    if (fonction === 'fiches') void reviser()
    else if (fonction === 'resume') void resumer()
    else if (fonction === 'question') void repondre()
    else if (fonction === 'extraction') void extraire()
    else void traduire()
  }

  // ---- Rendu ----

  if (etat === 'verification') {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
          <Loader2 className="size-6 animate-spin text-gold-500" />
        </div>
      </ToolShell>
    )
  }

  if (etat === 'indisponible' || etat === 'limite') {
    const limite = etat === 'limite'
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-ink-900/10 bg-vellum-100/60 px-8 py-12 text-center">
          <TriangleAlert className="size-8 text-gold-600" />
          <p className="font-display text-lg font-semibold text-ink-900">
            {limite ? t.webgpuLimiteTitle : t.noWebgpuTitle}
          </p>
          <p className="max-w-md text-sm leading-relaxed text-ink-500">
            {limite
              ? t.webgpuLimiteLead.replace('{n}', String(tamponsOfferts))
              : `${t.noWebgpuLead} ${t.noWebgpuHints[plateforme]}`}{' '}
            {t.noWebgpuTail}
          </p>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <p className="flex items-start gap-2 rounded-xl border border-gold-300/40 bg-vellum-100/70 px-4 py-3 text-xs leading-relaxed text-ink-700">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
          {t.disclaimer}
        </p>

        {memoireLimitee && (
          <p className="rounded-xl border border-gold-300/40 bg-gold-400/10 px-4 py-3 text-xs text-ink-700">
            {t.memoryWarning}
          </p>
        )}

        {(etat === 'a_choisir' || etat === 'telechargement' || etat === 'erreur') && (
          <div className="flex flex-col gap-3 rounded-2xl border border-ink-900/10 bg-vellum-100/60 px-4 py-4">
            <p className="text-sm font-semibold text-ink-900">{t.modelChoiceTitle}</p>
            <SegmentedControl
              value={modeleChoisi}
              onChange={(v) => setModeleChoisi(v)}
              options={[
                { value: 'standard', label: `${t.modelStandardLabel}${cacheStandard ? ` (${t.alreadyCached})` : ''}` },
                ...(modelePrecisAutorise
                  ? [{ value: 'precis' as const, label: `${t.modelPreciseLabel}${cachePrecis ? ` (${t.alreadyCached})` : ''}` }]
                  : []),
              ]}
            />
            {etat === 'telechargement' ? (
              <div className="flex flex-col gap-2">
                <div className="h-2 w-full overflow-hidden rounded-full bg-ink-900/10">
                  <div
                    className="h-full rounded-full bg-gold-400 transition-all"
                    style={{ width: `${Math.round(progression.progress * 100)}%` }}
                  />
                </div>
                <p className="text-xs text-ink-500">{t.progress(progression.progress, progression.text)}</p>
              </div>
            ) : (
              <Button onClick={chargerMoteur} className="self-start">
                {dejaEnCache ? t.loadButton : t.downloadButton(tailleModeleMo)}
              </Button>
            )}
            {etat === 'erreur' && <ErrorNote message={t.errorModel} />}
          </div>
        )}

        {etat === 'pret' && (
          <>
            <FileDropzone
              accept="application/pdf"
              onFiles={addFile}
              label={file ? t.replaceLabel : t.dropLabel}
              hint={t.dropHint}
              compact={file !== null}
            />

            {erreurFichier && <ErrorNote message={erreurFichier} />}

            {file && pagesTexte && (
              <div className="flex flex-col gap-4">
                <p className="text-xs text-ink-500">
                  {filename} — {t.pageCountLabel(pageCount)}
                </p>

                {texteInsuffisant ? (
                  <div className="flex flex-col gap-2">
                    <ErrorNote message={t.errorNoText} />
                    <Link
                      to={withLang('/outils/ocr', lang)}
                      onClick={() => confierDernierDepot(withLang('/outils/ocr', lang))}
                      className="self-start text-sm font-semibold text-gold-600 hover:text-gold-500"
                    >
                      {t.errorNoTextLink}
                    </Link>
                  </div>
                ) : (
                  <>
                    {messageDecoupage && <p className="text-xs italic text-ink-500">{messageDecoupage}</p>}

                    <SegmentedControl
                      value={fonction}
                      onChange={setFonction}
                      options={(['resume', 'question', 'extraction', 'traduction', 'fiches'] as Fonction[]).map((f) => ({
                        value: f,
                        label: t.tabs[f],
                      }))}
                    />

                    {fonction === 'question' && (
                      <textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder={t.questionPlaceholder}
                        rows={2}
                        className="rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
                      />
                    )}

                    {fonction === 'traduction' && (
                      <div className="flex flex-col gap-3">
                        <textarea
                          value={passage}
                          onChange={(e) => setPassage(e.target.value)}
                          placeholder={t.translatePlaceholder}
                          rows={4}
                          className="rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
                        />
                        <label className="flex items-center gap-2 text-sm text-ink-700">
                          {t.translateTargetLabel}
                          <select
                            value={langueCible}
                            onChange={(e) => setLangueCible(e.target.value as Lang)}
                            className="rounded-lg border border-ink-900/15 bg-white px-2 py-1 text-sm text-ink-900 outline-none focus:border-gold-400"
                          >
                            {LANGS.map((l) => (
                              <option key={l.code} value={l.code}>
                                {t.langNames[l.code]}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <Button
                        onClick={lancer}
                        disabled={
                          enCours ||
                          (fonction === 'question' && question.trim() === '') ||
                          (fonction === 'traduction' && passage.trim() === '')
                        }
                      >
                        {enCours && <Loader2 className="size-4 animate-spin" />}
                        {enCours
                          ? {
                              resume: t.busySummarizing,
                              question: t.busyAnswering,
                              extraction: t.busyExtracting,
                              traduction: t.busyTranslating,
                              fiches: progresFiches || t.busyFlashcards(1, 1),
                            }[fonction]
                          : {
                              resume: t.resumeButton,
                              question: t.askButton,
                              extraction: t.extractButton,
                              traduction: t.translateButton,
                              fiches: t.flashcardsButton,
                            }[fonction]}
                      </Button>
                      {enCours && (
                        <button
                          type="button"
                          onClick={arreter}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-900"
                        >
                          <Square className="size-3.5" />
                          {t.stopButton}
                        </button>
                      )}
                    </div>

                    {erreurReponse && <ErrorNote message={erreurReponse} />}

                    {fonction === 'fiches' && !fiches && !enCours && (
                      <p className="text-sm text-ink-500">{t.flashcardsIntro}</p>
                    )}

                    {fonction === 'fiches' && fiches && (
                      <div className="flex flex-col gap-3">
                        {fiches.length === 0 && !enCours ? (
                          <p className="text-sm italic text-ink-500">{t.flashcardsEmpty}</p>
                        ) : (
                          <ol className="flex flex-col gap-2.5">
                            {fiches.map((f, i) => {
                              const vue = reponsesVues.has(i)
                              return (
                                <li key={i} className="rounded-2xl border border-ink-900/10 bg-white p-4">
                                  <p className="text-sm font-semibold text-ink-900">{f.question}</p>
                                  {vue && <p className="mt-2 text-sm leading-relaxed text-ink-700">{f.reponse}</p>}
                                  <div className="mt-2 flex flex-wrap items-center gap-3">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setReponsesVues((prev) => {
                                          const next = new Set(prev)
                                          if (next.has(i)) next.delete(i)
                                          else next.add(i)
                                          return next
                                        })
                                      }
                                      className="cursor-pointer text-xs font-semibold text-gold-600 hover:text-gold-500"
                                    >
                                      {vue ? t.hideAnswer : t.showAnswer}
                                    </button>
                                    {vue && (
                                      <span
                                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                                          f.trouveeDansDocument ? 'bg-vellum-100 text-ink-700' : 'bg-gold-400/15 text-gold-700'
                                        }`}
                                      >
                                        {f.trouveeDansDocument ? t.foundInDocument : t.toCheck}
                                      </span>
                                    )}
                                  </div>
                                </li>
                              )
                            })}
                          </ol>
                        )}
                        {fichesPartielles && !enCours && fiches.length > 0 && (
                          <p className="text-xs italic text-ink-500">
                            {t.flashcardsPartial(TRANCHES_FICHES_MAX, tranches.length)}
                          </p>
                        )}
                        {!enCours && fiches.length > 0 && (
                          <div className="flex flex-col items-start gap-1">
                            <Button variant="ghost" onClick={exporterFiches}>
                              {t.exportAnki}
                            </Button>
                            <p className="text-xs text-ink-500">{t.exportNote}</p>
                          </div>
                        )}
                        {!enCours && <TemoinReseau tone="clair" />}
                      </div>
                    )}

                    {fonction !== 'extraction' && fonction !== 'fiches' && (reponse || enCours) && (
                      <div className="flex flex-col gap-3">
                        <p className="whitespace-pre-wrap rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-5 text-sm leading-relaxed text-ink-800">
                          {reponse}
                        </p>
                        {!enCours && <TemoinReseau tone="clair" />}
                      </div>
                    )}

                    {fonction === 'extraction' && extraction && (
                      <div className="flex flex-col gap-3">
                        {extraction.elements.length === 0 ? (
                          <p className="text-sm italic text-ink-500">{t.extractionEmpty}</p>
                        ) : (
                          <div className="overflow-x-auto rounded-2xl border border-ink-900/10">
                            <table className="w-full text-left text-sm">
                              <thead className="bg-vellum-100/80 text-xs uppercase text-ink-500">
                                <tr>
                                  <th className="px-4 py-2">{t.extractionType}</th>
                                  <th className="px-4 py-2">{t.extractionValue}</th>
                                  <th className="px-4 py-2">{t.extractionContext}</th>
                                </tr>
                              </thead>
                              <tbody>
                                {extraction.elements.map((el, i) => (
                                  <tr key={i} className="border-t border-ink-900/10">
                                    <td className="px-4 py-2 text-ink-500">{el.type}</td>
                                    <td className="px-4 py-2 font-medium text-ink-900">{el.valeur}</td>
                                    <td className="px-4 py-2 text-ink-500">{el.contexte}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                        {extraction.ecartes > 0 && (
                          <p className="text-xs italic text-ink-500">{t.ecartesMessage(extraction.ecartes)}</p>
                        )}
                        <TemoinReseau tone="clair" />
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={supprimerModele}
              className="inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-medium text-ink-500 hover:text-red-700"
            >
              <Trash2 className="size-3.5" />
              {t.deleteModelButton}
            </button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
