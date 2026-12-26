import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  CircleAlert,
  FileText,
  Plus,
  Trash2,
} from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import { downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { todayIso } from '../../lib/attestation'
import {
  MODELES_PIECES,
  monterDossier,
  type ContraintesPortail,
  type ErreurDossier,
  type PieceDossier,
  type RapportDossier,
  type SituationDossier,
  type SourcePiece,
  type TypeSource,
} from '../../lib/dossier'
import { PROFILS_PORTAILS, PROFIL_AUCUN, PROFIL_PERSONNALISE } from '../../lib/dossier-portails'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  NumberField,
  OptionRow,
  ResultPanel,
  SelectField,
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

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

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('monter-un-dossier')!

/**
 * Types acceptés par case. Les types MIME complets des formats Office sont
 * écrits en toutes lettres : la zone de dépôt compare le type du fichier, et
 * une simple extension « .docx » ne serait jamais reconnue par ce filtre.
 */
const TYPES_ACCEPTES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.oasis.opendocument.text',
  'application/vnd.oasis.opendocument.spreadsheet',
  'application/vnd.oasis.opendocument.presentation',
  '.odt',
  '.ods',
  '.odp',
].join(',')

/** Type de source déduit du fichier ; `null` si VellumPDF ne sait pas le traiter. */
function typeDeSource(file: File): TypeSource | null {
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) return 'pdf'
  if (file.type.startsWith('image/')) return 'image'
  if (/\.(docx|xlsx|pptx|odt|ods|odp)$/i.test(file.name)) return 'office'
  return null
}

interface Copy {
  etapeSituation: string
  etapePieces: string
  etapePortail: string
  situations: { value: SituationDossier; label: string; hint: string }[]
  titreDefaut: Record<SituationDossier, string>
  obligatoire: string
  siApplicable: string
  monter: string
  descendre: string
  retirerPiece: string
  retirerFichier: string
  dropLabel: string
  dropHint: string
  ajouterPiece: string
  ajouterPiecePlaceholder: string
  aucunePiece: string
  profilLabel: string
  profilHint: string
  profilAucun: string
  profilPersonnalise: string
  releveLe: (date: string) => string
  voirLaSource: string
  tailleMax: string
  tailleMaxUnite: string
  nonReleve: string
  pdfAExige: string
  pdfAExigeHint: string
  chiffrementInterdit: string
  unSeulFichier: string
  titreLabel: string
  titreHint: string
  nomLabel: string
  nomHint: string
  ameliorerLabel: string
  ameliorerHint: string
  produireQuandMeme: string
  produireQuandMemeHint: string
  bouton: string
  busy: Record<'conversion' | 'assemblage' | 'pdfa' | 'compression', string>
  rapportTitre: string
  ligneIncluse: (titre: string, page: number, pages: number) => string
  ligneAbsente: (titre: string) => string
  manquantes: (liste: string) => string
  tailleFinale: (taille: string) => string
  sousLaLimite: (limite: string) => string
  auDessusDeLaLimite: (limite: string) => string
  proposerDiviser: string
  compressionFaite: (dpi: number, limite: string) => string
  compressionTexteImage: string
  pdfAOui: string
  pdfANon: string
  protectionRetiree: (liste: string) => string
  ameliorationIndisponible: string
  erreurs: {
    obligatoires: (liste: string) => string
    chiffree: (liste: string) => string
    illisible: (liste: string) => string
    format: (liste: string) => string
    aucunePiece: string
    generique: string
    fichierIllisible: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    etapeSituation: '1. Pour quoi montez-vous ce dossier ?',
    etapePieces: '2. Les pièces, dans l’ordre du dépôt',
    etapePortail: '3. Les exigences du portail',
    situations: [
      {
        value: 'candidature',
        label: 'Candidature',
        hint: 'Admission, poste, stage',
      },
      { value: 'bourse', label: 'Bourse d’études', hint: 'Demande cantonale' },
      { value: 'logement', label: 'Logement', hint: 'Dossier pour une régie' },
      { value: 'libre', label: 'Liste libre', hint: 'Vous nommez les pièces' },
    ],
    titreDefaut: {
      candidature: 'Dossier de candidature',
      bourse: 'Dossier de bourse',
      logement: 'Dossier de location',
      libre: 'Dossier',
    },
    obligatoire: 'Obligatoire',
    siApplicable: 'Si applicable',
    monter: 'Monter cette pièce',
    descendre: 'Descendre cette pièce',
    retirerPiece: 'Retirer cette pièce de la liste',
    retirerFichier: 'Retirer le fichier',
    dropLabel: 'Déposez cette pièce',
    dropHint: 'PDF, photo (JPEG, PNG, WEBP), Word, Excel, PowerPoint ou LibreOffice',
    ajouterPiece: 'Ajouter une pièce',
    ajouterPiecePlaceholder: 'Intitulé de la pièce',
    aucunePiece: 'Ajoutez au moins une pièce pour commencer.',
    profilLabel: 'Portail de dépôt',
    profilHint: 'Chaque profil porte la page où l’exigence a été lue, et sa date.',
    profilAucun: 'Aucune contrainte',
    profilPersonnalise: 'Limite personnalisée',
    releveLe: (date) => `Relevé le ${date}`,
    voirLaSource: 'Voir la page citée',
    tailleMax: 'Taille maximale',
    tailleMaxUnite: 'Mo',
    nonReleve: 'non relevé',
    pdfAExige: 'PDF/A exigé',
    pdfAExigeHint: 'Convertit le dossier au format d’archivage avant de le rendre.',
    chiffrementInterdit: 'Les PDF protégés sont refusés par ce portail.',
    unSeulFichier: 'Ce portail n’accepte qu’un seul fichier par pièce demandée.',
    titreLabel: 'Titre du dossier',
    titreHint: 'Il s’affiche en haut de la page de garde.',
    nomLabel: 'Votre nom',
    nomHint: 'Facultatif. Vide, la ligne disparaît de la page de garde.',
    ameliorerLabel: 'Améliorer les photos',
    ameliorerHint: 'Fond blanchi, contraste relevé : utile pour une pièce photographiée au téléphone.',
    produireQuandMeme: 'Produire malgré les pièces manquantes',
    produireQuandMemeHint: 'Le compte rendu les listera quand même.',
    bouton: 'Monter le dossier',
    busy: {
      conversion: 'Conversion des pièces…',
      assemblage: 'Assemblage du dossier…',
      pdfa: 'Conversion en PDF/A…',
      compression: 'Ajustement à la taille demandée…',
    },
    rapportTitre: 'Ce que contient le dossier',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — page ${page}${pages > 1 ? ` (${pages} pages)` : ''}`,
    ligneAbsente: (titre) => `${titre} — absente`,
    manquantes: (liste) => `Pièces obligatoires manquantes : ${liste}.`,
    tailleFinale: (taille) => `Taille finale : ${taille}.`,
    sousLaLimite: (limite) => `Sous la limite de ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Toujours au-dessus de la limite de ${limite}, même à la qualité la plus basse.`,
    proposerDiviser: 'Découper le dossier sous une taille précise',
    compressionFaite: (dpi, limite) => `Compressé en ${dpi} dpi pour tenir sous ${limite}.`,
    compressionTexteImage:
      'Les pages compressées sont devenues des images : le texte n’y est plus sélectionnable.',
    pdfAOui: 'Converti au format d’archivage PDF/A-2B (mode fidèle, conformité non garantie).',
    pdfANon: 'PDF/A non demandé par ce profil.',
    protectionRetiree: (liste) => `Protection retirée pour : ${liste}.`,
    ameliorationIndisponible:
      'L’amélioration des photos n’a pas pu s’exécuter sur cet appareil ; les images sont reprises telles quelles.',
    erreurs: {
      obligatoires: (liste) =>
        `Il manque des pièces obligatoires : ${liste}. Déposez-les, ou cochez « Produire malgré les pièces manquantes ».`,
      chiffree: (liste) =>
        `Cette pièce est protégée par un mot de passe d’ouverture : ${liste}. Déverrouillez-la d’abord, puis redéposez-la.`,
      illisible: (liste) => `Ce fichier n’a pas pu être lu : ${liste}.`,
      format: (liste) => `Ce format n’est pas pris en charge : ${liste}.`,
      aucunePiece: 'Déposez au moins une pièce avant de monter le dossier.',
      generique: 'Le dossier n’a pas pu être monté. Vérifiez les fichiers déposés.',
      fichierIllisible: 'Ce fichier n’a pas pu être lu.',
    },
  },
  de: {
    etapeSituation: '1. Wofür stellen Sie dieses Dossier zusammen?',
    etapePieces: '2. Die Unterlagen, in der Reihenfolge der Einreichung',
    etapePortail: '3. Die Anforderungen des Portals',
    situations: [
      { value: 'candidature', label: 'Bewerbung', hint: 'Zulassung, Stelle, Praktikum' },
      { value: 'bourse', label: 'Stipendium', hint: 'Kantonales Gesuch' },
      { value: 'logement', label: 'Wohnung', hint: 'Dossier für eine Verwaltung' },
      { value: 'libre', label: 'Freie Liste', hint: 'Sie benennen die Unterlagen' },
    ],
    titreDefaut: {
      candidature: 'Bewerbungsdossier',
      bourse: 'Stipendiendossier',
      logement: 'Wohnungsdossier',
      libre: 'Dossier',
    },
    obligatoire: 'Erforderlich',
    siApplicable: 'Falls zutreffend',
    monter: 'Diese Unterlage nach oben',
    descendre: 'Diese Unterlage nach unten',
    retirerPiece: 'Diese Unterlage aus der Liste entfernen',
    retirerFichier: 'Datei entfernen',
    dropLabel: 'Diese Unterlage hier ablegen',
    dropHint: 'PDF, Foto (JPEG, PNG, WEBP), Word, Excel, PowerPoint oder LibreOffice',
    ajouterPiece: 'Unterlage hinzufügen',
    ajouterPiecePlaceholder: 'Bezeichnung der Unterlage',
    aucunePiece: 'Fügen Sie mindestens eine Unterlage hinzu, um zu beginnen.',
    profilLabel: 'Einreichungsportal',
    profilHint: 'Jedes Profil nennt die Seite, auf der die Anforderung gelesen wurde, samt Datum.',
    profilAucun: 'Keine Vorgabe',
    profilPersonnalise: 'Eigene Grenze',
    releveLe: (date) => `Erhoben am ${date}`,
    voirLaSource: 'Zur zitierten Seite',
    tailleMax: 'Höchstgrösse',
    tailleMaxUnite: 'MB',
    nonReleve: 'nicht erhoben',
    pdfAExige: 'PDF/A verlangt',
    pdfAExigeHint: 'Wandelt das Dossier vor der Ausgabe ins Archivformat um.',
    chiffrementInterdit: 'Geschützte PDF werden von diesem Portal zurückgewiesen.',
    unSeulFichier: 'Dieses Portal nimmt pro verlangter Unterlage nur eine einzige Datei entgegen.',
    titreLabel: 'Titel des Dossiers',
    titreHint: 'Er erscheint oben auf dem Deckblatt.',
    nomLabel: 'Ihr Name',
    nomHint: 'Freiwillig. Bleibt das Feld leer, entfällt die Zeile auf dem Deckblatt.',
    ameliorerLabel: 'Fotos verbessern',
    ameliorerHint:
      'Aufgehellter Hintergrund, verstärkter Kontrast: nützlich für eine mit dem Telefon fotografierte Unterlage.',
    produireQuandMeme: 'Trotz fehlender Unterlagen erstellen',
    produireQuandMemeHint: 'Der Bericht führt sie dennoch auf.',
    bouton: 'Dossier zusammenstellen',
    busy: {
      conversion: 'Die Unterlagen werden umgewandelt…',
      assemblage: 'Das Dossier wird zusammengestellt…',
      pdfa: 'Umwandlung in PDF/A…',
      compression: 'Anpassung an die verlangte Grösse…',
    },
    rapportTitre: 'Was das Dossier enthält',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — Seite ${page}${pages > 1 ? ` (${pages} Seiten)` : ''}`,
    ligneAbsente: (titre) => `${titre} — fehlt`,
    manquantes: (liste) => `Fehlende erforderliche Unterlagen: ${liste}.`,
    tailleFinale: (taille) => `Endgrösse: ${taille}.`,
    sousLaLimite: (limite) => `Unter der Grenze von ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Weiterhin über der Grenze von ${limite}, selbst in der niedrigsten Qualität.`,
    proposerDiviser: 'Das Dossier unter eine genaue Grösse teilen',
    compressionFaite: (dpi, limite) =>
      `Auf ${dpi} dpi komprimiert, um unter ${limite} zu bleiben.`,
    compressionTexteImage:
      'Die komprimierten Seiten sind zu Bildern geworden: Der Text ist dort nicht mehr auswählbar.',
    pdfAOui:
      'In das Archivformat PDF/A-2B umgewandelt (originalgetreuer Modus, Konformität nicht garantiert).',
    pdfANon: 'PDF/A wird von diesem Profil nicht verlangt.',
    protectionRetiree: (liste) => `Schutz entfernt bei: ${liste}.`,
    ameliorationIndisponible:
      'Die Bildverbesserung liess sich auf diesem Gerät nicht ausführen; die Bilder werden unverändert übernommen.',
    erreurs: {
      obligatoires: (liste) =>
        `Es fehlen erforderliche Unterlagen: ${liste}. Legen Sie sie ab oder wählen Sie «Trotz fehlender Unterlagen erstellen».`,
      chiffree: (liste) =>
        `Diese Unterlage ist mit einem Öffnungspasswort geschützt: ${liste}. Entsperren Sie sie zuerst und legen Sie sie erneut ab.`,
      illisible: (liste) => `Diese Datei konnte nicht gelesen werden: ${liste}.`,
      format: (liste) => `Dieses Format wird nicht unterstützt: ${liste}.`,
      aucunePiece: 'Legen Sie mindestens eine Unterlage ab, bevor Sie das Dossier zusammenstellen.',
      generique:
        'Das Dossier konnte nicht zusammengestellt werden. Prüfen Sie die abgelegten Dateien.',
      fichierIllisible: 'Diese Datei konnte nicht gelesen werden.',
    },
  },
  it: {
    etapeSituation: '1. Per che cosa prepara questo dossier?',
    etapePieces: '2. I documenti, nell’ordine del deposito',
    etapePortail: '3. Le esigenze del portale',
    situations: [
      { value: 'candidature', label: 'Candidatura', hint: 'Ammissione, posto, stage' },
      { value: 'bourse', label: 'Borsa di studio', hint: 'Domanda cantonale' },
      { value: 'logement', label: 'Alloggio', hint: 'Dossier per un’agenzia' },
      { value: 'libre', label: 'Elenco libero', hint: 'Sceglie Lei i nomi' },
    ],
    titreDefaut: {
      candidature: 'Dossier di candidatura',
      bourse: 'Dossier per borsa di studio',
      logement: 'Dossier di locazione',
      libre: 'Dossier',
    },
    obligatoire: 'Obbligatorio',
    siApplicable: 'Se applicabile',
    monter: 'Sposta questo documento su',
    descendre: 'Sposta questo documento giù',
    retirerPiece: 'Togli questo documento dall’elenco',
    retirerFichier: 'Togli il file',
    dropLabel: 'Depositi qui questo documento',
    dropHint: 'PDF, foto (JPEG, PNG, WEBP), Word, Excel, PowerPoint o LibreOffice',
    ajouterPiece: 'Aggiungi un documento',
    ajouterPiecePlaceholder: 'Denominazione del documento',
    aucunePiece: 'Aggiunga almeno un documento per cominciare.',
    profilLabel: 'Portale di deposito',
    profilHint: 'Ogni profilo indica la pagina su cui l’esigenza è stata letta, e la data.',
    profilAucun: 'Nessun vincolo',
    profilPersonnalise: 'Limite personalizzato',
    releveLe: (date) => `Rilevato il ${date}`,
    voirLaSource: 'Vedere la pagina citata',
    tailleMax: 'Dimensione massima',
    tailleMaxUnite: 'MB',
    nonReleve: 'non rilevato',
    pdfAExige: 'PDF/A richiesto',
    pdfAExigeHint: 'Converte il dossier nel formato di archiviazione prima di consegnarlo.',
    chiffrementInterdit: 'I PDF protetti vengono rifiutati da questo portale.',
    unSeulFichier: 'Questo portale accetta un solo file per ogni documento richiesto.',
    titreLabel: 'Titolo del dossier',
    titreHint: 'Compare in alto sulla pagina di copertina.',
    nomLabel: 'Il Suo nome',
    nomHint: 'Facoltativo. Se resta vuoto, la riga scompare dalla copertina.',
    ameliorerLabel: 'Migliorare le foto',
    ameliorerHint:
      'Sfondo schiarito, contrasto rialzato: utile per un documento fotografato con il telefono.',
    produireQuandMeme: 'Produrre nonostante i documenti mancanti',
    produireQuandMemeHint: 'Il rapporto li elencherà comunque.',
    bouton: 'Prepara il dossier',
    busy: {
      conversion: 'Conversione dei documenti…',
      assemblage: 'Assemblaggio del dossier…',
      pdfa: 'Conversione in PDF/A…',
      compression: 'Adeguamento alla dimensione richiesta…',
    },
    rapportTitre: 'Che cosa contiene il dossier',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — pagina ${page}${pages > 1 ? ` (${pages} pagine)` : ''}`,
    ligneAbsente: (titre) => `${titre} — assente`,
    manquantes: (liste) => `Documenti obbligatori mancanti: ${liste}.`,
    tailleFinale: (taille) => `Dimensione finale: ${taille}.`,
    sousLaLimite: (limite) => `Sotto il limite di ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Ancora sopra il limite di ${limite}, anche alla qualità più bassa.`,
    proposerDiviser: 'Dividere il dossier sotto una dimensione precisa',
    compressionFaite: (dpi, limite) => `Compresso a ${dpi} dpi per rientrare sotto ${limite}.`,
    compressionTexteImage:
      'Le pagine compresse sono diventate immagini: il testo non è più selezionabile.',
    pdfAOui:
      'Convertito nel formato di archiviazione PDF/A-2B (modalità fedele, conformità non garantita).',
    pdfANon: 'PDF/A non richiesto da questo profilo.',
    protectionRetiree: (liste) => `Protezione rimossa per: ${liste}.`,
    ameliorationIndisponible:
      'Il miglioramento delle foto non ha potuto funzionare su questo dispositivo; le immagini sono riprese così come sono.',
    erreurs: {
      obligatoires: (liste) =>
        `Mancano documenti obbligatori: ${liste}. Li depositi, oppure spunti «Produrre nonostante i documenti mancanti».`,
      chiffree: (liste) =>
        `Questo documento è protetto da una password di apertura: ${liste}. Lo sblocchi prima, poi lo depositi di nuovo.`,
      illisible: (liste) => `Questo file non ha potuto essere letto: ${liste}.`,
      format: (liste) => `Questo formato non è supportato: ${liste}.`,
      aucunePiece: 'Depositi almeno un documento prima di preparare il dossier.',
      generique: 'Il dossier non ha potuto essere preparato. Verifichi i file depositati.',
      fichierIllisible: 'Questo file non ha potuto essere letto.',
    },
  },
  en: {
    etapeSituation: '1. What are you putting this file together for?',
    etapePieces: '2. The documents, in submission order',
    etapePortail: '3. What the portal requires',
    situations: [
      { value: 'candidature', label: 'Application', hint: 'Admission, job, internship' },
      { value: 'bourse', label: 'Study grant', hint: 'Cantonal application' },
      { value: 'logement', label: 'Housing', hint: 'File for a letting agency' },
      { value: 'libre', label: 'Free list', hint: 'You name the documents' },
    ],
    titreDefaut: {
      candidature: 'Application file',
      bourse: 'Grant application file',
      logement: 'Rental application file',
      libre: 'File',
    },
    obligatoire: 'Required',
    siApplicable: 'If applicable',
    monter: 'Move this document up',
    descendre: 'Move this document down',
    retirerPiece: 'Remove this document from the list',
    retirerFichier: 'Remove the file',
    dropLabel: 'Drop this document here',
    dropHint: 'PDF, photo (JPEG, PNG, WEBP), Word, Excel, PowerPoint or LibreOffice',
    ajouterPiece: 'Add a document',
    ajouterPiecePlaceholder: 'Name of the document',
    aucunePiece: 'Add at least one document to begin.',
    profilLabel: 'Submission portal',
    profilHint: 'Each profile carries the page where the requirement was read, and its date.',
    profilAucun: 'No constraint',
    profilPersonnalise: 'Custom limit',
    releveLe: (date) => `Checked on ${date}`,
    voirLaSource: 'See the page quoted',
    tailleMax: 'Maximum size',
    tailleMaxUnite: 'MB',
    nonReleve: 'not found',
    pdfAExige: 'PDF/A required',
    pdfAExigeHint: 'Converts the file to the archiving format before handing it over.',
    chiffrementInterdit: 'Protected PDFs are rejected by this portal.',
    unSeulFichier: 'This portal accepts only one file per requested document.',
    titreLabel: 'Title of the file',
    titreHint: 'It appears at the top of the cover page.',
    nomLabel: 'Your name',
    nomHint: 'Optional. Left empty, the line disappears from the cover page.',
    ameliorerLabel: 'Improve photos',
    ameliorerHint:
      'Whitened background, raised contrast: useful for a document photographed with a phone.',
    produireQuandMeme: 'Produce despite the missing documents',
    produireQuandMemeHint: 'The report will list them anyway.',
    bouton: 'Assemble the file',
    busy: {
      conversion: 'Converting the documents…',
      assemblage: 'Assembling the file…',
      pdfa: 'Converting to PDF/A…',
      compression: 'Fitting the requested size…',
    },
    rapportTitre: 'What the file contains',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — page ${page}${pages > 1 ? ` (${pages} pages)` : ''}`,
    ligneAbsente: (titre) => `${titre} — missing`,
    manquantes: (liste) => `Missing required documents: ${liste}.`,
    tailleFinale: (taille) => `Final size: ${taille}.`,
    sousLaLimite: (limite) => `Under the ${limite} limit.`,
    auDessusDeLaLimite: (limite) =>
      `Still above the ${limite} limit, even at the lowest quality.`,
    proposerDiviser: 'Split the file under a precise size',
    compressionFaite: (dpi, limite) => `Compressed at ${dpi} dpi to stay under ${limite}.`,
    compressionTexteImage:
      'The compressed pages have become images: their text is no longer selectable.',
    pdfAOui:
      'Converted to the PDF/A-2B archiving format (faithful mode, conformance not guaranteed).',
    pdfANon: 'PDF/A is not required by this profile.',
    protectionRetiree: (liste) => `Protection removed from: ${liste}.`,
    ameliorationIndisponible:
      'Photo enhancement could not run on this device; the images are used as they are.',
    erreurs: {
      obligatoires: (liste) =>
        `Required documents are missing: ${liste}. Drop them in, or tick “Produce despite the missing documents”.`,
      chiffree: (liste) =>
        `This document is protected by an opening password: ${liste}. Unlock it first, then drop it again.`,
      illisible: (liste) => `This file could not be read: ${liste}.`,
      format: (liste) => `This format is not supported: ${liste}.`,
      aucunePiece: 'Drop at least one document before assembling the file.',
      generique: 'The file could not be assembled. Check the documents you dropped in.',
      fichierIllisible: 'This file could not be read.',
    },
  },
  es: {
    etapeSituation: '1. ¿Para qué está preparando este expediente?',
    etapePieces: '2. Los documentos, en el orden de presentación',
    etapePortail: '3. Los requisitos del portal',
    situations: [
      {
        value: 'candidature',
        label: 'Candidatura',
        hint: 'Admisión, puesto, prácticas',
      },
      { value: 'bourse', label: 'Beca de estudios', hint: 'Solicitud cantonal' },
      { value: 'logement', label: 'Vivienda', hint: 'Expediente para una inmobiliaria' },
      { value: 'libre', label: 'Lista libre', hint: 'Usted nombra los documentos' },
    ],
    titreDefaut: {
      candidature: 'Expediente de candidatura',
      bourse: 'Expediente de beca',
      logement: 'Expediente de alquiler',
      libre: 'Expediente',
    },
    obligatoire: 'Obligatorio',
    siApplicable: 'Si corresponde',
    monter: 'Subir este documento',
    descendre: 'Bajar este documento',
    retirerPiece: 'Retirar este documento de la lista',
    retirerFichier: 'Retirar el archivo',
    dropLabel: 'Suelte este documento',
    dropHint: 'PDF, foto (JPEG, PNG, WEBP), Word, Excel, PowerPoint o LibreOffice',
    ajouterPiece: 'Añadir un documento',
    ajouterPiecePlaceholder: 'Nombre del documento',
    aucunePiece: 'Añada al menos un documento para empezar.',
    profilLabel: 'Portal de presentación',
    profilHint: 'Cada perfil indica la página donde se consultó el requisito, y su fecha.',
    profilAucun: 'Sin restricción',
    profilPersonnalise: 'Límite personalizado',
    releveLe: (date) => `Consultado el ${date}`,
    voirLaSource: 'Ver la página citada',
    tailleMax: 'Tamaño máximo',
    tailleMaxUnite: 'MB',
    nonReleve: 'no consultado',
    pdfAExige: 'PDF/A exigido',
    pdfAExigeHint: 'Convierte el expediente al formato de archivo antes de entregarlo.',
    chiffrementInterdit: 'Este portal rechaza los PDF protegidos.',
    unSeulFichier: 'Este portal solo acepta un archivo por documento solicitado.',
    titreLabel: 'Título del expediente',
    titreHint: 'Aparece en la parte superior de la portada.',
    nomLabel: 'Su nombre',
    nomHint: 'Opcional. Si queda vacío, la línea desaparece de la portada.',
    ameliorerLabel: 'Mejorar las fotos',
    ameliorerHint: 'Fondo blanqueado, contraste realzado: útil para un documento fotografiado con el teléfono.',
    produireQuandMeme: 'Generar a pesar de los documentos faltantes',
    produireQuandMemeHint: 'El informe los enumerará de todos modos.',
    bouton: 'Preparar el expediente',
    busy: {
      conversion: 'Convirtiendo los documentos…',
      assemblage: 'Ensamblando el expediente…',
      pdfa: 'Convirtiendo a PDF/A…',
      compression: 'Ajustando al tamaño solicitado…',
    },
    rapportTitre: 'Lo que contiene el expediente',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — página ${page}${pages !== 1 ? ` (${pages} páginas)` : ''}`,
    ligneAbsente: (titre) => `${titre} — ausente`,
    manquantes: (liste) => `Documentos obligatorios faltantes: ${liste}.`,
    tailleFinale: (taille) => `Tamaño final: ${taille}.`,
    sousLaLimite: (limite) => `Por debajo del límite de ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Sigue por encima del límite de ${limite}, incluso con la calidad más baja.`,
    proposerDiviser: 'Dividir el expediente por debajo de un tamaño preciso',
    compressionFaite: (dpi, limite) => `Comprimido a ${dpi} dpi para quedar bajo ${limite}.`,
    compressionTexteImage:
      'Las páginas comprimidas se han convertido en imágenes: el texto ya no es seleccionable en ellas.',
    pdfAOui: 'Convertido al formato de archivo PDF/A-2B (modo fiel, conformidad no garantizada).',
    pdfANon: 'Este perfil no exige PDF/A.',
    protectionRetiree: (liste) => `Protección retirada de: ${liste}.`,
    ameliorationIndisponible:
      'La mejora de las fotos no se pudo ejecutar en este dispositivo; las imágenes se conservan tal cual.',
    erreurs: {
      obligatoires: (liste) =>
        `Faltan documentos obligatorios: ${liste}. Deposítelos, o marque «Generar a pesar de los documentos faltantes».`,
      chiffree: (liste) =>
        `Este documento está protegido por una contraseña de apertura: ${liste}. Desbloquéelo primero y vuelva a depositarlo.`,
      illisible: (liste) => `Este archivo no pudo leerse: ${liste}.`,
      format: (liste) => `Este formato no es compatible: ${liste}.`,
      aucunePiece: 'Deposite al menos un documento antes de preparar el expediente.',
      generique: 'El expediente no pudo prepararse. Verifique los archivos depositados.',
      fichierIllisible: 'Este archivo no pudo leerse.',
    },
  },
  pt: {
    etapeSituation: '1. Para que você está montando este dossiê?',
    etapePieces: '2. Os documentos, na ordem de envio',
    etapePortail: '3. As exigências do portal',
    situations: [
      {
        value: 'candidature',
        label: 'Candidatura',
        hint: 'Admissão, vaga, estágio',
      },
      { value: 'bourse', label: 'Bolsa de estudos', hint: 'Pedido cantonal' },
      { value: 'logement', label: 'Moradia', hint: 'Dossiê para uma imobiliária' },
      { value: 'libre', label: 'Lista livre', hint: 'Você nomeia os documentos' },
    ],
    titreDefaut: {
      candidature: 'Dossiê de candidatura',
      bourse: 'Dossiê de bolsa de estudos',
      logement: 'Dossiê de aluguel',
      libre: 'Dossiê',
    },
    obligatoire: 'Obrigatório',
    siApplicable: 'Se aplicável',
    monter: 'Subir este documento',
    descendre: 'Descer este documento',
    retirerPiece: 'Remover este documento da lista',
    retirerFichier: 'Remover o arquivo',
    dropLabel: 'Solte este documento',
    dropHint: 'PDF, foto (JPEG, PNG, WEBP), Word, Excel, PowerPoint ou LibreOffice',
    ajouterPiece: 'Adicionar um documento',
    ajouterPiecePlaceholder: 'Nome do documento',
    aucunePiece: 'Adicione pelo menos um documento para começar.',
    profilLabel: 'Portal de envio',
    profilHint: 'Cada perfil indica a página em que a exigência foi consultada, e a data.',
    profilAucun: 'Sem restrição',
    profilPersonnalise: 'Limite personalizado',
    releveLe: (date) => `Consultado em ${date}`,
    voirLaSource: 'Ver a página citada',
    tailleMax: 'Tamanho máximo',
    tailleMaxUnite: 'MB',
    nonReleve: 'não consultado',
    pdfAExige: 'PDF/A exigido',
    pdfAExigeHint: 'Converte o dossiê para o formato de arquivamento antes da entrega.',
    chiffrementInterdit: 'Este portal recusa PDF protegidos.',
    unSeulFichier: 'Este portal aceita apenas um arquivo por documento solicitado.',
    titreLabel: 'Título do dossiê',
    titreHint: 'Aparece no alto da página de rosto.',
    nomLabel: 'O seu nome',
    nomHint: 'Opcional. Se ficar vazio, a linha desaparece da página de rosto.',
    ameliorerLabel: 'Melhorar as fotos',
    ameliorerHint: 'Fundo clareado, contraste reforçado: útil para um documento fotografado com o celular.',
    produireQuandMeme: 'Gerar mesmo com documentos faltando',
    produireQuandMemeHint: 'O relatório vai listá-los mesmo assim.',
    bouton: 'Montar o dossiê',
    busy: {
      conversion: 'Convertendo os documentos…',
      assemblage: 'Montando o dossiê…',
      pdfa: 'Convertendo para PDF/A…',
      compression: 'Ajustando ao tamanho solicitado…',
    },
    rapportTitre: 'O que o dossiê contém',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — página ${page}${pages !== 1 ? ` (${pages} páginas)` : ''}`,
    ligneAbsente: (titre) => `${titre} — ausente`,
    manquantes: (liste) => `Documentos obrigatórios faltando: ${liste}.`,
    tailleFinale: (taille) => `Tamanho final: ${taille}.`,
    sousLaLimite: (limite) => `Abaixo do limite de ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Continua acima do limite de ${limite}, mesmo com a qualidade mais baixa.`,
    proposerDiviser: 'Dividir o dossiê abaixo de um tamanho preciso',
    compressionFaite: (dpi, limite) => `Comprimido a ${dpi} dpi para ficar abaixo de ${limite}.`,
    compressionTexteImage:
      'As páginas comprimidas foram convertidas em imagens: o texto não é mais selecionável nelas.',
    pdfAOui: 'Convertido para o formato de arquivamento PDF/A-2B (modo fiel, conformidade não garantida).',
    pdfANon: 'Este perfil não exige PDF/A.',
    protectionRetiree: (liste) => `Proteção removida de: ${liste}.`,
    ameliorationIndisponible:
      'A melhoria das fotos não pôde ser executada neste dispositivo; as imagens foram mantidas como estavam.',
    erreurs: {
      obligatoires: (liste) =>
        `Faltam documentos obrigatórios: ${liste}. Envie-os, ou marque «Gerar mesmo com documentos faltando».`,
      chiffree: (liste) =>
        `Este documento está protegido por uma senha de abertura: ${liste}. Desbloqueie-o primeiro e envie-o novamente.`,
      illisible: (liste) => `Este arquivo não pôde ser lido: ${liste}.`,
      format: (liste) => `Este formato não é aceito: ${liste}.`,
      aucunePiece: 'Envie pelo menos um documento antes de montar o dossiê.',
      generique: 'Não foi possível montar o dossiê. Verifique os arquivos enviados.',
      fichierIllisible: 'Este arquivo não pôde ser lido.',
    },
  },
  hi: {
    etapeSituation: '1. आप यह फ़ाइल किस लिए तैयार कर रहे हैं?',
    etapePieces: '2. कागज़ात, जमा करने के क्रम में',
    etapePortail: '3. पोर्टल की आवश्यकताएँ',
    situations: [
      {
        value: 'candidature',
        label: 'आवेदन',
        hint: 'प्रवेश, नौकरी, इंटर्नशिप',
      },
      { value: 'bourse', label: 'छात्रवृत्ति', hint: 'कैंटन का आवेदन' },
      { value: 'logement', label: 'आवास', hint: 'रियल एस्टेट एजेंसी की फ़ाइल' },
      { value: 'libre', label: 'मनचाही सूची', hint: 'कागज़ों के नाम आप तय करते हैं' },
    ],
    titreDefaut: {
      candidature: 'आवेदन फ़ाइल',
      bourse: 'छात्रवृत्ति फ़ाइल',
      logement: 'किराये की फ़ाइल',
      libre: 'फ़ाइल',
    },
    obligatoire: 'अनिवार्य',
    siApplicable: 'अगर लागू हो',
    monter: 'यह कागज़ ऊपर करें',
    descendre: 'यह कागज़ नीचे करें',
    retirerPiece: 'इस कागज़ को सूची से हटाएँ',
    retirerFichier: 'फ़ाइल हटाएँ',
    dropLabel: 'यह कागज़ यहाँ छोड़ें',
    dropHint: 'PDF, फ़ोटो (JPEG, PNG, WEBP), Word, Excel, PowerPoint या LibreOffice',
    ajouterPiece: 'कागज़ जोड़ें',
    ajouterPiecePlaceholder: 'कागज़ का नाम',
    aucunePiece: 'शुरू करने के लिए कम से कम एक कागज़ जोड़ें।',
    profilLabel: 'जमा करने का पोर्टल',
    profilHint: 'हर प्रोफ़ाइल में वह पृष्ठ दिया है जहाँ आवश्यकता पढ़ी गई, और उसकी तारीख़।',
    profilAucun: 'कोई बाध्यता नहीं',
    profilPersonnalise: 'कस्टम सीमा',
    releveLe: (date) => `${date} को दर्ज`,
    voirLaSource: 'उद्धृत पृष्ठ देखें',
    tailleMax: 'अधिकतम आकार',
    tailleMaxUnite: 'MB',
    nonReleve: 'दर्ज नहीं',
    pdfAExige: 'PDF/A ज़रूरी',
    pdfAExigeHint: 'फ़ाइल सौंपने से पहले उसे आर्काइव फ़ॉर्मेट में बदलता है।',
    chiffrementInterdit: 'यह पोर्टल सुरक्षित PDF अस्वीकार करता है।',
    unSeulFichier: 'यह पोर्टल माँगे गए हर कागज़ के लिए सिर्फ़ एक फ़ाइल स्वीकार करता है।',
    titreLabel: 'फ़ाइल का शीर्षक',
    titreHint: 'यह कवर पेज के ऊपर दिखता है।',
    nomLabel: 'आपका नाम',
    nomHint: 'वैकल्पिक। खाली होने पर वह पंक्ति कवर पेज से गायब हो जाती है।',
    ameliorerLabel: 'फ़ोटो बेहतर बनाएँ',
    ameliorerHint: 'सफ़ेद की गई पृष्ठभूमि, बढ़ा हुआ कंट्रास्ट: फ़ोन से खींचे गए कागज़ के लिए उपयोगी।',
    produireQuandMeme: 'गायब कागज़ात के बावजूद बनाएँ',
    produireQuandMemeHint: 'रिपोर्ट फिर भी उन्हें सूचीबद्ध करेगी।',
    bouton: 'आवेदन फ़ाइल तैयार करें',
    busy: {
      conversion: 'कागज़ात बदले जा रहे हैं…',
      assemblage: 'फ़ाइल जोड़ी जा रही है…',
      pdfa: 'PDF/A में बदला जा रहा है…',
      compression: 'माँगे गए आकार तक लाया जा रहा है…',
    },
    rapportTitre: 'फ़ाइल में क्या है',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — पृष्ठ ${page}${pages > 1 ? ` (${pages} पृष्ठ)` : ''}`,
    ligneAbsente: (titre) => `${titre} — गायब`,
    manquantes: (liste) => `गायब अनिवार्य कागज़ात: ${liste}।`,
    tailleFinale: (taille) => `अंतिम आकार: ${taille}।`,
    sousLaLimite: (limite) => `${limite} की सीमा के भीतर।`,
    auDessusDeLaLimite: (limite) =>
      `सबसे कम गुणवत्ता पर भी, ${limite} की सीमा से ऊपर।`,
    proposerDiviser: 'फ़ाइल को किसी सटीक आकार तक काटें',
    compressionFaite: (dpi, limite) => `${limite} के भीतर आने के लिए ${dpi} dpi पर कंप्रेस किया गया।`,
    compressionTexteImage:
      'कंप्रेस किए गए पृष्ठ इमेज बन गए हैं: उनमें टेक्स्ट अब चुना नहीं जा सकता।',
    pdfAOui: 'PDF/A-2B आर्काइव फ़ॉर्मेट में बदला गया (मूल-जैसा मोड, अनुरूपता की गारंटी नहीं)।',
    pdfANon: 'इस प्रोफ़ाइल ने PDF/A नहीं माँगा।',
    protectionRetiree: (liste) => `इनके लिए सुरक्षा हटाई गई: ${liste}।`,
    ameliorationIndisponible:
      'फ़ोटो को बेहतर बनाना इस डिवाइस पर चल नहीं सका; इमेज जस की तस ली गईं।',
    erreurs: {
      obligatoires: (liste) =>
        `अनिवार्य कागज़ात गायब हैं: ${liste}। उन्हें डालें, या “गायब कागज़ात के बावजूद बनाएँ” चुनें।`,
      chiffree: (liste) =>
        `यह कागज़ खोलने के पासवर्ड से सुरक्षित है: ${liste}। पहले इसे अनलॉक करें, फिर दोबारा डालें।`,
      illisible: (liste) => `यह फ़ाइल पढ़ी नहीं जा सकी: ${liste}।`,
      format: (liste) => `यह फ़ॉर्मेट समर्थित नहीं है: ${liste}।`,
      aucunePiece: 'फ़ाइल तैयार करने से पहले कम से कम एक कागज़ डालें।',
      generique: 'फ़ाइल तैयार नहीं हो सकी। डाली गई फ़ाइलें जाँचें।',
      fichierIllisible: 'यह फ़ाइल पढ़ी नहीं जा सकी।',
    },
  },
  ar: {
    etapeSituation: '1. لأي غرض تجمع ملف الطلب هذا؟',
    etapePieces: '2. المستندات، بترتيب الإيداع',
    etapePortail: '3. متطلبات البوابة',
    situations: [
      {
        value: 'candidature',
        label: 'طلب التحاق',
        hint: 'قبول جامعي، وظيفة، تدريب',
      },
      { value: 'bourse', label: 'منحة دراسية', hint: 'طلب على مستوى الكانتون' },
      { value: 'logement', label: 'سكن', hint: 'ملف لدى وكالة عقارية' },
      { value: 'libre', label: 'قائمة حرة', hint: 'أنت تسمّي المستندات' },
    ],
    titreDefaut: {
      candidature: 'ملف طلب التحاق',
      bourse: 'ملف طلب منحة',
      logement: 'ملف استئجار',
      libre: 'ملف',
    },
    obligatoire: 'إلزامي',
    siApplicable: 'إن انطبق',
    monter: 'نقل هذا المستند لأعلى',
    descendre: 'نقل هذا المستند لأسفل',
    retirerPiece: 'إزالة هذا المستند من القائمة',
    retirerFichier: 'إزالة الملف',
    dropLabel: 'أفلت هذا المستند',
    dropHint: 'PDF أو صورة (JPEG وPNG وWEBP) أو Word أو Excel أو PowerPoint أو LibreOffice',
    ajouterPiece: 'إضافة مستند',
    ajouterPiecePlaceholder: 'عنوان المستند',
    aucunePiece: 'أضف مستندًا واحدًا على الأقل للبدء.',
    profilLabel: 'بوابة الإيداع',
    profilHint: 'يحمل كل ملف تعريفي الصفحة التي قُرئ فيها الشرط وتاريخها.',
    profilAucun: 'بلا قيود',
    profilPersonnalise: 'حد مخصّص',
    releveLe: (date) => `رُصد بتاريخ ${date}`,
    voirLaSource: 'عرض الصفحة المقتبسة',
    tailleMax: 'الحجم الأقصى',
    tailleMaxUnite: 'م.ب',
    nonReleve: 'لم يُرصد',
    pdfAExige: 'PDF/A مطلوب',
    pdfAExigeHint: 'يحوّل ملف الطلب إلى صيغة الأرشفة قبل تسليمه.',
    chiffrementInterdit: 'ترفض هذه البوابة ملفات PDF المحمية.',
    unSeulFichier: 'لا تقبل هذه البوابة سوى ملف واحد لكل مستند مطلوب.',
    titreLabel: 'عنوان ملف الطلب',
    titreHint: 'يظهر في أعلى صفحة الغلاف.',
    nomLabel: 'اسمك',
    nomHint: 'اختياري. إذا تُرك فارغًا، يختفي هذا السطر من صفحة الغلاف.',
    ameliorerLabel: 'تحسين الصور',
    ameliorerHint: 'خلفية أنصع وتباين أعلى: مفيد لمستند صُوِّر بالهاتف.',
    produireQuandMeme: 'الإنتاج رغم المستندات الناقصة',
    produireQuandMemeHint: 'سيُدرجها التقرير مع ذلك.',
    bouton: 'تجميع ملف الطلب',
    busy: {
      conversion: 'جارٍ تحويل المستندات…',
      assemblage: 'جارٍ تجميع ملف الطلب…',
      pdfa: 'جارٍ التحويل إلى PDF/A…',
      compression: 'جارٍ الضبط على الحجم المطلوب…',
    },
    rapportTitre: 'محتويات ملف الطلب',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — الصفحة ${page}${pages > 1 ? ` (${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')})` : ''}`,
    ligneAbsente: (titre) => `${titre} — غير موجود`,
    manquantes: (liste) => `المستندات الإلزامية الناقصة: ${liste}.`,
    tailleFinale: (taille) => `الحجم النهائي: ${taille}.`,
    sousLaLimite: (limite) => `دون الحد البالغ ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `لا يزال فوق الحد البالغ ${limite}، حتى بأدنى جودة.`,
    proposerDiviser: 'تقسيم ملف الطلب إلى أجزاء دون حجم محدد',
    compressionFaite: (dpi, limite) => `تم الضغط بدقة ${dpi} dpi ليبقى دون ${limite}.`,
    compressionTexteImage:
      'أصبحت الصفحات المضغوطة صورًا: لم يعد النص فيها قابلًا للتحديد.',
    pdfAOui: 'حُوّل إلى صيغة الأرشفة PDF/A-2B (الوضع الوفيّ، والمطابقة غير مضمونة).',
    pdfANon: 'لا يطلب هذا الملف التعريفي PDF/A.',
    protectionRetiree: (liste) => `أُزيلت الحماية عن: ${liste}.`,
    ameliorationIndisponible:
      'تعذّر تنفيذ تحسين الصور على هذا الجهاز؛ وتؤخذ الصور كما هي.',
    erreurs: {
      obligatoires: (liste) =>
        `تنقص مستندات إلزامية: ${liste}. أفلتها، أو حدّد «الإنتاج رغم المستندات الناقصة».`,
      chiffree: (liste) =>
        `هذا المستند محمي بكلمة مرور للفتح: ${liste}. أزل الحماية أولًا، ثم أعد إفلاته.`,
      illisible: (liste) => `تعذّرت قراءة هذا الملف: ${liste}.`,
      format: (liste) => `هذه الصيغة غير مدعومة: ${liste}.`,
      aucunePiece: 'أفلت مستندًا واحدًا على الأقل قبل تجميع ملف الطلب.',
      generique: 'تعذّر تجميع ملف الطلب. تحقق من الملفات المُفلتة.',
      fichierIllisible: 'تعذّرت قراءة هذا الملف.',
    },
  },
  th: {
    etapeSituation: '1. คุณจัดทำแฟ้มนี้เพื่ออะไร',
    etapePieces: '2. เอกสาร ตามลำดับการยื่น',
    etapePortail: '3. ข้อกำหนดของพอร์ทัล',
    situations: [
      {
        value: 'candidature',
        label: 'ใบสมัคร',
        hint: 'การรับเข้าเรียน งาน ฝึกงาน',
      },
      { value: 'bourse', label: 'ทุนการศึกษา', hint: 'คำขอระดับรัฐ' },
      { value: 'logement', label: 'ที่พัก', hint: 'แฟ้มสำหรับบริษัทจัดการอสังหาริมทรัพย์' },
      { value: 'libre', label: 'รายการอิสระ', hint: 'คุณตั้งชื่อเอกสารเอง' },
    ],
    titreDefaut: {
      candidature: 'แฟ้มสมัครงาน',
      bourse: 'แฟ้มสมัครทุนการศึกษา',
      logement: 'แฟ้มสมัครเช่าที่พัก',
      libre: 'แฟ้มเอกสาร',
    },
    obligatoire: 'จำเป็น',
    siApplicable: 'หากเกี่ยวข้อง',
    monter: 'เลื่อนเอกสารนี้ขึ้น',
    descendre: 'เลื่อนเอกสารนี้ลง',
    retirerPiece: 'นำเอกสารนี้ออกจากรายการ',
    retirerFichier: 'นำไฟล์ออก',
    dropLabel: 'วางเอกสารนี้',
    dropHint: 'PDF รูปถ่าย (JPEG, PNG, WEBP) Word, Excel, PowerPoint หรือ LibreOffice',
    ajouterPiece: 'เพิ่มเอกสาร',
    ajouterPiecePlaceholder: 'ชื่อเอกสาร',
    aucunePiece: 'เพิ่มเอกสารอย่างน้อยหนึ่งรายการเพื่อเริ่มต้น',
    profilLabel: 'พอร์ทัลสำหรับยื่น',
    profilHint: 'แต่ละโปรไฟล์ระบุหน้าที่อ่านพบข้อกำหนด และวันที่',
    profilAucun: 'ไม่มีข้อจำกัด',
    profilPersonnalise: 'ขีดจำกัดที่กำหนดเอง',
    releveLe: (date) => `บันทึกเมื่อ ${date}`,
    voirLaSource: 'ดูหน้าที่อ้างถึง',
    tailleMax: 'ขนาดสูงสุด',
    tailleMaxUnite: 'MB',
    nonReleve: 'ยังไม่ได้บันทึก',
    pdfAExige: 'ต้องใช้ PDF/A',
    pdfAExigeHint: 'แปลงแฟ้มเป็นรูปแบบเก็บถาวรก่อนส่งมอบ',
    chiffrementInterdit: 'พอร์ทัลนี้ปฏิเสธ PDF ที่ป้องกันไว้',
    unSeulFichier: 'พอร์ทัลนี้รับเพียงหนึ่งไฟล์ต่อหนึ่งเอกสารที่ขอ',
    titreLabel: 'ชื่อแฟ้ม',
    titreHint: 'แสดงที่ด้านบนของหน้าปก',
    nomLabel: 'ชื่อของคุณ',
    nomHint: 'ไม่บังคับ หากเว้นว่าง บรรทัดนี้จะหายไปจากหน้าปก',
    ameliorerLabel: 'ปรับปรุงรูปถ่าย',
    ameliorerHint: 'พื้นหลังขาวขึ้น คอนทราสต์สูงขึ้น มีประโยชน์กับเอกสารที่ถ่ายด้วยโทรศัพท์',
    produireQuandMeme: 'สร้างไฟล์แม้ขาดเอกสาร',
    produireQuandMemeHint: 'รายงานจะระบุเอกสารที่ขาดอยู่ดี',
    bouton: 'จัดทำแฟ้มเอกสาร',
    busy: {
      conversion: 'กำลังแปลงเอกสาร…',
      assemblage: 'กำลังประกอบแฟ้ม…',
      pdfa: 'กำลังแปลงเป็น PDF/A…',
      compression: 'กำลังปรับให้ได้ขนาดที่ต้องการ…',
    },
    rapportTitre: 'สิ่งที่อยู่ในแฟ้ม',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — หน้า ${page}${pages > 1 ? ` (${pages} หน้า)` : ''}`,
    ligneAbsente: (titre) => `${titre} — ไม่มี`,
    manquantes: (liste) => `เอกสารที่จำเป็นแต่ขาดไป: ${liste}`,
    tailleFinale: (taille) => `ขนาดสุดท้าย: ${taille}`,
    sousLaLimite: (limite) => `ต่ำกว่าขีดจำกัด ${limite}`,
    auDessusDeLaLimite: (limite) =>
      `ยังเกินขีดจำกัด ${limite} แม้ที่คุณภาพต่ำสุด`,
    proposerDiviser: 'แบ่งแฟ้มให้ต่ำกว่าขนาดที่กำหนด',
    compressionFaite: (dpi, limite) => `บีบอัดที่ ${dpi} dpi เพื่อให้ต่ำกว่า ${limite}`,
    compressionTexteImage:
      'หน้าที่บีบอัดกลายเป็นรูปภาพ ข้อความจึงเลือกไม่ได้อีก',
    pdfAOui: 'แปลงเป็นรูปแบบเก็บถาวร PDF/A-2B แล้ว (โหมดคงต้นฉบับ ไม่รับประกันความสอดคล้อง)',
    pdfANon: 'โปรไฟล์นี้ไม่ได้ขอ PDF/A',
    protectionRetiree: (liste) => `นำการป้องกันออกแล้วสำหรับ: ${liste}`,
    ameliorationIndisponible:
      'การปรับปรุงรูปถ่ายทำงานบนอุปกรณ์นี้ไม่ได้ ระบบนำรูปภาพมาตามเดิม',
    erreurs: {
      obligatoires: (liste) =>
        `ขาดเอกสารที่จำเป็น: ${liste} โปรดวางเอกสารเหล่านั้น หรือเลือก “สร้างไฟล์แม้ขาดเอกสาร”`,
      chiffree: (liste) =>
        `เอกสารนี้ป้องกันด้วยรหัสผ่านสำหรับเปิดไฟล์: ${liste} โปรดปลดล็อกก่อน แล้ววางใหม่`,
      illisible: (liste) => `อ่านไฟล์นี้ไม่ได้: ${liste}`,
      format: (liste) => `ไม่รองรับรูปแบบนี้: ${liste}`,
      aucunePiece: 'วางเอกสารอย่างน้อยหนึ่งรายการก่อนจัดทำแฟ้ม',
      generique: 'จัดทำแฟ้มไม่สำเร็จ โปรดตรวจสอบไฟล์ที่วาง',
      fichierIllisible: 'อ่านไฟล์นี้ไม่ได้',
    },
  },
  ja: {
    etapeSituation: '1. 何のために、この書類一式を作りますか？',
    etapePieces: '2. 書類を、送る順序で',
    etapePortail: '3. ポータルの要件',
    situations: [
      {
        value: 'candidature',
        label: '応募',
        hint: '入学、求人、インターンシップ',
      },
      { value: 'bourse', label: '奨学金', hint: '州への申請' },
      { value: 'logement', label: '住まい', hint: '不動産会社向けの書類一式' },
      { value: 'libre', label: '自由な一覧', hint: '書類の名前を自分で付けます' },
    ],
    titreDefaut: {
      candidature: '応募書類一式',
      bourse: '奨学金の申請書類',
      logement: '賃貸の申込書類',
      libre: '書類一式',
    },
    obligatoire: '必須',
    siApplicable: '該当する場合',
    monter: 'この書類を上へ',
    descendre: 'この書類を下へ',
    retirerPiece: 'この書類を一覧から削除',
    retirerFichier: 'ファイルを削除',
    dropLabel: 'この書類をドロップ',
    dropHint: 'PDF、写真（JPEG、PNG、WEBP）、Word、Excel、PowerPoint、LibreOffice',
    ajouterPiece: '書類を追加',
    ajouterPiecePlaceholder: '書類の名前',
    aucunePiece: '始めるには、書類を少なくとも1つ追加してください。',
    profilLabel: '提出先のポータル',
    profilHint: '各プロファイルには、要件を確認したページと日付が記載されています。',
    profilAucun: '制限なし',
    profilPersonnalise: 'カスタムの上限',
    releveLe: (date) => `確認日：${date}`,
    voirLaSource: '引用元のページを見る',
    tailleMax: '最大サイズ',
    tailleMaxUnite: 'MB',
    nonReleve: '未確認',
    pdfAExige: 'PDF/Aが必要',
    pdfAExigeHint: '提出の前に、書類一式を保存用の形式に変換します。',
    chiffrementInterdit: 'このポータルは、保護されたPDFを受け付けません。',
    unSeulFichier: 'このポータルは、求められる書類ごとに1つのファイルしか受け付けません。',
    titreLabel: '書類一式のタイトル',
    titreHint: '表紙の上部に表示されます。',
    nomLabel: 'お名前',
    nomHint: '任意です。空欄の場合、表紙からこの行が消えます。',
    ameliorerLabel: '写真を補正',
    ameliorerHint: '背景を明るくし、コントラストを強めます。スマートフォンで撮影した書類に役立ちます。',
    produireQuandMeme: '書類が足りなくても作成する',
    produireQuandMemeHint: 'レポートには、それでも不足分が一覧表示されます。',
    bouton: '書類一式を作成',
    busy: {
      conversion: '書類を変換しています…',
      assemblage: '書類一式を組み立てています…',
      pdfa: 'PDF/Aに変換しています…',
      compression: '求められたサイズに合わせています…',
    },
    rapportTitre: '書類一式の内容',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — ${page}ページ目${pages > 1 ? `（全${pages}ページ）` : ''}`,
    ligneAbsente: (titre) => `${titre} — なし`,
    manquantes: (liste) => `不足している必須書類：${liste}。`,
    tailleFinale: (taille) => `最終サイズ：${taille}。`,
    sousLaLimite: (limite) => `上限（${limite}）を下回っています。`,
    auDessusDeLaLimite: (limite) =>
      `最低の画質にしても、上限（${limite}）を上回ったままです。`,
    proposerDiviser: '正確なサイズ以下になるよう、書類一式を分割する',
    compressionFaite: (dpi, limite) => `${limite}を下回るよう、${dpi} dpiに圧縮しました。`,
    compressionTexteImage:
      '圧縮したページは画像に変換されたため、そのテキストは選択できなくなっています。',
    pdfAOui: '保存用のPDF/A-2B形式に変換しました（忠実モード。準拠は保証されません）。',
    pdfANon: 'このプロファイルでは、PDF/Aは必要ありません。',
    protectionRetiree: (liste) => `保護を解除したもの：${liste}。`,
    ameliorationIndisponible:
      'このデバイスでは、写真の補正を実行できませんでした。画像は、そのまま残しています。',
    erreurs: {
      obligatoires: (liste) =>
        `必須の書類が不足しています：${liste}。追加するか、「書類が足りなくても作成する」にチェックを入れてください。`,
      chiffree: (liste) =>
        `この書類は、開くためのパスワードで保護されています：${liste}。先にロックを解除してから、もう一度追加してください。`,
      illisible: (liste) => `このファイルを読み取れませんでした：${liste}。`,
      format: (liste) => `この形式には対応していません：${liste}。`,
      aucunePiece: '書類一式を作成する前に、書類を少なくとも1つ追加してください。',
      generique: '書類一式を作成できませんでした。追加したファイルをご確認ください。',
      fichierIllisible: 'このファイルを読み取れませんでした。',
    },
  },
  uk: {
    etapeSituation: '1. Для чого Ви складаєте це досьє?',
    etapePieces: '2. Документи в порядку надсилання',
    etapePortail: '3. Вимоги порталу',
    situations: [
      {
        value: 'candidature',
        label: 'Заявка',
        hint: 'Вступ, вакансія, стажування',
      },
      { value: 'bourse', label: 'Стипендія', hint: 'Кантональна заявка' },
      { value: 'logement', label: 'Житло', hint: 'Досьє для агентства нерухомості' },
      { value: 'libre', label: 'Вільний список', hint: 'Документи називаєте Ви' },
    ],
    titreDefaut: {
      candidature: 'Досьє кандидата',
      bourse: 'Досьє на стипендію',
      logement: 'Досьє на оренду',
      libre: 'Досьє',
    },
    obligatoire: 'Обовʼязковий',
    siApplicable: 'За потреби',
    monter: 'Підняти цей документ',
    descendre: 'Опустити цей документ',
    retirerPiece: 'Видалити цей документ зі списку',
    retirerFichier: 'Видалити файл',
    dropLabel: 'Перетягніть цей документ',
    dropHint: 'PDF, фото (JPEG, PNG, WEBP), Word, Excel, PowerPoint чи LibreOffice',
    ajouterPiece: 'Додати документ',
    ajouterPiecePlaceholder: 'Назва документа',
    aucunePiece: 'Додайте принаймні один документ, щоб почати.',
    profilLabel: 'Портал надсилання',
    profilHint: 'Кожен профіль указує сторінку, на якій прочитано вимогу, і дату.',
    profilAucun: 'Без обмежень',
    profilPersonnalise: 'Власний ліміт',
    releveLe: (date) => `Переглянуто ${date}`,
    voirLaSource: 'Переглянути цитовану сторінку',
    tailleMax: 'Максимальний розмір',
    tailleMaxUnite: 'МБ',
    nonReleve: 'не переглянуто',
    pdfAExige: 'Вимагається PDF/A',
    pdfAExigeHint: 'Конвертує досьє у формат архівування перед поданням.',
    chiffrementInterdit: 'Цей портал відхиляє захищені PDF.',
    unSeulFichier: 'Цей портал приймає лише один файл на кожен запитаний документ.',
    titreLabel: 'Заголовок досьє',
    titreHint: 'Зʼявляється вгорі титульної сторінки.',
    nomLabel: 'Ваше імʼя',
    nomHint: 'Необовʼязково. Якщо залишити порожнім, рядок зникає з титульної сторінки.',
    ameliorerLabel: 'Покращити фото',
    ameliorerHint: 'Освітлене тло, підсилений контраст: корисно для документа, сфотографованого телефоном.',
    produireQuandMeme: 'Створити, навіть якщо бракує документів',
    produireQuandMemeHint: 'Звіт усе одно їх перелічить.',
    bouton: 'Зібрати досьє',
    busy: {
      conversion: 'Конвертація документів…',
      assemblage: 'Складання досьє…',
      pdfa: 'Конвертація в PDF/A…',
      compression: 'Підгонка до запитаного розміру…',
    },
    rapportTitre: 'Що містить досьє',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — сторінка ${page}${pages !== 1 ? ` (сторінок: ${pages})` : ''}`,
    ligneAbsente: (titre) => `${titre} — відсутній`,
    manquantes: (liste) => `Бракує обовʼязкових документів: ${liste}.`,
    tailleFinale: (taille) => `Остаточний розмір: ${taille}.`,
    sousLaLimite: (limite) => `Нижче ліміту ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Усе ще вище ліміту ${limite}, навіть за найнижчої якості.`,
    proposerDiviser: 'Розділити досьє нижче точного розміру',
    compressionFaite: (dpi, limite) => `Стиснуто до ${dpi} dpi, щоб опуститися нижче ${limite}.`,
    compressionTexteImage:
      'Стиснуті сторінки конвертовано в зображення: текст на них більше не придатний для виділення.',
    pdfAOui: 'Конвертовано у формат архівування PDF/A-2B (вірний режим, відповідність не гарантується).',
    pdfANon: 'Цей профіль не вимагає PDF/A.',
    protectionRetiree: (liste) => `Захист знято з: ${liste}.`,
    ameliorationIndisponible:
      'Покращення фото не вдалося виконати на цьому пристрої; зображення залишено як були.',
    erreurs: {
      obligatoires: (liste) =>
        `Бракує обовʼязкових документів: ${liste}. Завантажте їх або позначте «Створити, навіть якщо бракує документів».`,
      chiffree: (liste) =>
        `Цей документ захищено паролем для відкриття: ${liste}. Спершу зніміть захист і завантажте його знову.`,
      illisible: (liste) => `Цей файл не вдалося прочитати: ${liste}.`,
      format: (liste) => `Цей формат не приймається: ${liste}.`,
      aucunePiece: 'Завантажте принаймні один документ, перш ніж складати досьє.',
      generique: 'Не вдалося зібрати досьє. Перевірте завантажені файли.',
      fichierIllisible: 'Цей файл не вдалося прочитати.',
    },
  },
  ko: {
    etapeSituation: '1. 이 서류 묶음을 무엇을 위해 만드시나요?',
    etapePieces: '2. 제출 순서대로 정리한 서류',
    etapePortail: '3. 포털의 요구 사항',
    situations: [
      {
        value: 'candidature',
        label: '지원',
        hint: '입학, 채용, 인턴십',
      },
      { value: 'bourse', label: '장학금', hint: '주(칸톤)에 제출하는 신청' },
      { value: 'logement', label: '주거', hint: '부동산 업체에 제출하는 서류' },
      { value: 'libre', label: '자유 목록', hint: '서류 이름을 직접 정합니다' },
    ],
    titreDefaut: {
      candidature: '지원 서류',
      bourse: '장학금 신청 서류',
      logement: '임대 신청 서류',
      libre: '서류 묶음',
    },
    obligatoire: '필수',
    siApplicable: '해당하는 경우',
    monter: '이 서류를 위로 이동',
    descendre: '이 서류를 아래로 이동',
    retirerPiece: '목록에서 이 서류 제거',
    retirerFichier: '파일 제거',
    dropLabel: '이 서류를 놓으세요',
    dropHint: 'PDF, 사진(JPEG, PNG, WEBP), Word, Excel, PowerPoint 또는 LibreOffice',
    ajouterPiece: '서류 추가',
    ajouterPiecePlaceholder: '서류 이름',
    aucunePiece: '시작하려면 서류를 하나 이상 추가하세요.',
    profilLabel: '제출 포털',
    profilHint: '각 프로필에는 요구 사항을 확인한 페이지와 날짜가 표시됩니다.',
    profilAucun: '제한 없음',
    profilPersonnalise: '사용자 지정 제한',
    releveLe: (date) => `확인일: ${date}`,
    voirLaSource: '인용한 페이지 보기',
    tailleMax: '최대 용량',
    tailleMaxUnite: 'MB',
    nonReleve: '확인되지 않음',
    pdfAExige: 'PDF/A 필수',
    pdfAExigeHint: '제출하기 전에 서류 묶음을 보관용 형식으로 변환합니다.',
    chiffrementInterdit: '이 포털은 보호된 PDF를 거부합니다.',
    unSeulFichier: '이 포털은 요청된 서류마다 파일 하나만 받습니다.',
    titreLabel: '서류 묶음 제목',
    titreHint: '표지 상단에 표시됩니다.',
    nomLabel: '이름',
    nomHint: '선택 사항입니다. 비워 두면 표지에서 이 줄이 빠집니다.',
    ameliorerLabel: '사진 개선',
    ameliorerHint: '배경을 밝게 하고 대비를 높입니다. 휴대폰으로 촬영한 서류에 유용합니다.',
    produireQuandMeme: '서류가 빠져 있어도 만들기',
    produireQuandMemeHint: '보고서에는 빠진 서류가 그대로 나열됩니다.',
    bouton: '서류 묶음 만들기',
    busy: {
      conversion: '서류를 변환하는 중…',
      assemblage: '서류 묶음을 만드는 중…',
      pdfa: 'PDF/A로 변환하는 중…',
      compression: '요청된 용량에 맞추는 중…',
    },
    rapportTitre: '서류 묶음의 구성',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — ${page}페이지${pages !== 1 ? `(${pages}페이지)` : ''}`,
    ligneAbsente: (titre) => `${titre} — 없음`,
    manquantes: (liste) => `빠진 필수 서류: ${liste}.`,
    tailleFinale: (taille) => `최종 용량: ${taille}.`,
    sousLaLimite: (limite) => `제한 ${limite} 이하입니다.`,
    auDessusDeLaLimite: (limite) =>
      `가장 낮은 화질로 줄여도 제한 ${limite}을(를) 넘습니다.`,
    proposerDiviser: '서류 묶음을 정해진 용량 이하로 나누기',
    compressionFaite: (dpi, limite) => `${limite} 이하로 맞추기 위해 ${dpi} dpi로 압축했습니다.`,
    compressionTexteImage:
      '압축된 페이지는 이미지로 변환되어, 해당 페이지의 텍스트를 더 이상 선택할 수 없습니다.',
    pdfAOui: '보관용 형식인 PDF/A-2B로 변환했습니다(충실 모드이며 준수는 보장되지 않습니다).',
    pdfANon: '이 프로필은 PDF/A를 요구하지 않습니다.',
    protectionRetiree: (liste) => `보호를 해제한 서류: ${liste}.`,
    ameliorationIndisponible:
      '이 기기에서는 사진 개선을 실행할 수 없어 이미지를 원래대로 유지했습니다.',
    erreurs: {
      obligatoires: (liste) =>
        `필수 서류가 빠져 있습니다: ${liste}. 서류를 올리거나 「서류가 빠져 있어도 만들기」를 선택하세요.`,
      chiffree: (liste) =>
        `이 서류는 열기 비밀번호로 보호되어 있습니다: ${liste}. 먼저 잠금을 해제한 다음 다시 올려 주세요.`,
      illisible: (liste) => `이 파일을 읽을 수 없습니다: ${liste}.`,
      format: (liste) => `지원하지 않는 형식입니다: ${liste}.`,
      aucunePiece: '서류 묶음을 만들기 전에 서류를 하나 이상 올려 주세요.',
      generique: '서류 묶음을 만들 수 없습니다. 올린 파일을 확인해 주세요.',
      fichierIllisible: '이 파일을 읽을 수 없습니다.',
    },
  },
  ru: {
    etapeSituation: '1. Для чего вы собираете это досье?',
    etapePieces: '2. Документы в порядке подачи',
    etapePortail: '3. Требования портала',
    situations: [
      {
        value: 'candidature',
        label: 'Заявка кандидата',
        hint: 'Поступление, должность, стажировка',
      },
      { value: 'bourse', label: 'Учебная стипендия', hint: 'Заявка в кантон' },
      { value: 'logement', label: 'Жильё', hint: 'Досье для агентства недвижимости' },
      { value: 'libre', label: 'Свободный список', hint: 'Названия документов задаёте вы' },
    ],
    titreDefaut: {
      candidature: 'Досье кандидата',
      bourse: 'Досье на стипендию',
      logement: 'Досье на аренду жилья',
      libre: 'Досье',
    },
    obligatoire: 'Обязательно',
    siApplicable: 'Если применимо',
    monter: 'Поднять этот документ',
    descendre: 'Опустить этот документ',
    retirerPiece: 'Убрать этот документ из списка',
    retirerFichier: 'Убрать файл',
    dropLabel: 'Перетащите сюда этот документ',
    dropHint: 'PDF, фото (JPEG, PNG, WEBP), Word, Excel, PowerPoint или LibreOffice',
    ajouterPiece: 'Добавить документ',
    ajouterPiecePlaceholder: 'Название документа',
    aucunePiece: 'Добавьте хотя бы один документ, чтобы начать.',
    profilLabel: 'Портал подачи',
    profilHint: 'В каждом профиле указана страница, на которой было прочитано требование, и её дата.',
    profilAucun: 'Без ограничений',
    profilPersonnalise: 'Свой лимит',
    releveLe: (date) => `Сведения от ${date}`,
    voirLaSource: 'Открыть указанную страницу',
    tailleMax: 'Максимальный размер',
    tailleMaxUnite: 'МБ',
    nonReleve: 'не указано',
    pdfAExige: 'Требуется PDF/A',
    pdfAExigeHint: 'Преобразует досье в архивный формат перед выдачей.',
    chiffrementInterdit: 'Защищённые PDF этим порталом отклоняются.',
    unSeulFichier: 'Этот портал принимает только один файл на каждый запрошенный документ.',
    titreLabel: 'Название досье',
    titreHint: 'Оно показывается вверху титульного листа.',
    nomLabel: 'ваше имя',
    nomHint: 'Необязательно. Если оставить пустым, строка на титульном листе исчезает.',
    ameliorerLabel: 'Улучшить фотографии',
    ameliorerHint: 'Отбеленный фон, повышенный контраст: полезно для документа, сфотографированного на телефон.',
    produireQuandMeme: 'Создать, несмотря на недостающие документы',
    produireQuandMemeHint: 'В отчёте они всё равно будут перечислены.',
    bouton: 'Собрать досье',
    busy: {
      conversion: 'Преобразование документов…',
      assemblage: 'Сборка досье…',
      pdfa: 'Преобразование в PDF/A…',
      compression: 'Подгонка под нужный размер…',
    },
    rapportTitre: 'Что содержит досье',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — страница ${page}${pages > 1 ? ` (${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')})` : ''}`,
    ligneAbsente: (titre) => `${titre} — отсутствует`,
    manquantes: (liste) => `Недостающие обязательные документы: ${liste}.`,
    tailleFinale: (taille) => `Итоговый размер: ${taille}.`,
    sousLaLimite: (limite) => `В пределах лимита ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `По-прежнему выше лимита ${limite}, даже при самом низком качестве.`,
    proposerDiviser: 'Разрезать досье под точный размер',
    compressionFaite: (dpi, limite) => `Сжато до ${dpi} dpi, чтобы уложиться в ${limite}.`,
    compressionTexteImage:
      'Сжатые страницы стали изображениями: текст на них больше не выделяется.',
    pdfAOui: 'Преобразовано в архивный формат PDF/A-2B (точный режим, соответствие не гарантируется).',
    pdfANon: 'Этот профиль не требует PDF/A.',
    protectionRetiree: (liste) => `Защита снята для: ${liste}.`,
    ameliorationIndisponible:
      'Улучшение фотографий не удалось выполнить на этом устройстве; изображения взяты как есть.',
    erreurs: {
      obligatoires: (liste) =>
        `Не хватает обязательных документов: ${liste}. Загрузите их или отметьте «Создать, несмотря на недостающие документы».`,
      chiffree: (liste) =>
        `Этот документ защищён паролем на открытие: ${liste}. Сначала снимите защиту, затем загрузите его снова.`,
      illisible: (liste) => `Не удалось прочитать этот файл: ${liste}.`,
      format: (liste) => `Этот формат не поддерживается: ${liste}.`,
      aucunePiece: 'Загрузите хотя бы один документ, прежде чем собирать досье.',
      generique: 'Не удалось собрать досье. Проверьте загруженные файлы.',
      fichierIllisible: 'Не удалось прочитать этот файл.',
    },
  },
  zh: {
    etapeSituation: '1. 您为什么要整理这份材料？',
    etapePieces: '2. 各项材料，按提交顺序排列',
    etapePortail: '3. 门户网站的要求',
    situations: [
      {
        value: 'candidature',
        label: '申请',
        hint: '入学、求职、实习',
      },
      { value: 'bourse', label: '助学金', hint: '州级申请' },
      { value: 'logement', label: '租房', hint: '提交给房产中介的材料' },
      { value: 'libre', label: '自定义清单', hint: '由您自己为各项材料命名' },
    ],
    titreDefaut: {
      candidature: '申请材料',
      bourse: '奖学金材料',
      logement: '租房材料',
      libre: '材料',
    },
    obligatoire: '必需',
    siApplicable: '如适用',
    monter: '上移此项材料',
    descendre: '下移此项材料',
    retirerPiece: '将此项材料从列表中移除',
    retirerFichier: '移除文件',
    dropLabel: '请放入此项材料',
    dropHint: 'PDF、照片（JPEG、PNG、WEBP）、Word、Excel、PowerPoint 或 LibreOffice',
    ajouterPiece: '添加材料',
    ajouterPiecePlaceholder: '材料名称',
    aucunePiece: '请至少添加一项材料，以便开始。',
    profilLabel: '提交门户',
    profilHint: '每个配置都标明了查阅该要求的页面及其日期。',
    profilAucun: '无限制',
    profilPersonnalise: '自定义限制',
    releveLe: (date) => `查阅日期：${date}`,
    voirLaSource: '查看所引用的页面',
    tailleMax: '最大大小',
    tailleMaxUnite: 'MB',
    nonReleve: '未查到',
    pdfAExige: '要求 PDF/A',
    pdfAExigeHint: '在交付之前，先把材料转换为归档格式。',
    chiffrementInterdit: '此门户会拒收受保护的 PDF。',
    unSeulFichier: '此门户对每项所需材料只接受一个文件。',
    titreLabel: '材料标题',
    titreHint: '它会显示在封面的顶部。',
    nomLabel: '您的姓名',
    nomHint: '可选。留空时，封面上的这一行会消失。',
    ameliorerLabel: '优化照片',
    ameliorerHint: '背景变白，对比度提高：对用手机拍摄的材料很有用。',
    produireQuandMeme: '即使缺少材料，也照常生成',
    produireQuandMemeHint: '报告仍会列出这些缺少的材料。',
    bouton: '整理材料包',
    busy: {
      conversion: '正在转换各项材料…',
      assemblage: '正在组装材料包…',
      pdfa: '正在转换为 PDF/A…',
      compression: '正在调整到要求的大小…',
    },
    rapportTitre: '材料包的内容',
    ligneIncluse: (titre, page, pages) =>
      `${titre}——第 ${page} 页${pages > 1 ? `（共 ${pages} 页）` : ''}`,
    ligneAbsente: (titre) => `${titre}——缺失`,
    manquantes: (liste) => `缺少必需的材料：${liste}。`,
    tailleFinale: (taille) => `最终大小：${taille}。`,
    sousLaLimite: (limite) => `未超出 ${limite} 的限制。`,
    auDessusDeLaLimite: (limite) =>
      `即使采用最低画质，仍然超出 ${limite} 的限制。`,
    proposerDiviser: '将材料包拆分到指定大小以内',
    compressionFaite: (dpi, limite) => `已压缩为 ${dpi} dpi，以控制在 ${limite} 以内。`,
    compressionTexteImage:
      '被压缩的页面已变成图片：其中的文字不能再被选中。',
    pdfAOui: '已转换为 PDF/A-2B 归档格式（保真模式，不保证合规）。',
    pdfANon: '此配置不要求 PDF/A。',
    protectionRetiree: (liste) => `已移除以下文件的保护：${liste}。`,
    ameliorationIndisponible:
      '在此设备上无法执行照片优化；图片按原样使用。',
    erreurs: {
      obligatoires: (liste) =>
        `缺少必需的材料：${liste}。请放入这些材料，或勾选“即使缺少材料，也照常生成”。`,
      chiffree: (liste) =>
        `此项材料受打开密码保护：${liste}。请先解除密码，然后重新放入。`,
      illisible: (liste) => `无法读取此文件：${liste}。`,
      format: (liste) => `不支持此格式：${liste}。`,
      aucunePiece: '整理材料包之前，请至少放入一项材料。',
      generique: '无法整理材料包。请检查所放入的文件。',
      fichierIllisible: '无法读取此文件。',
    },
  },
  pl: {
    etapeSituation: '1. Do czego przygotowujesz tę dokumentację?',
    etapePieces: '2. Dokumenty, w kolejności wysyłki',
    etapePortail: '3. Wymagania portalu',
    situations: [
      {
        value: 'candidature',
        label: 'Kandydatura',
        hint: 'Przyjęcie, praca, staż',
      },
      { value: 'bourse', label: 'Stypendium', hint: 'Wniosek kantonalny' },
      { value: 'logement', label: 'Mieszkanie', hint: 'Dokumentacja dla agencji nieruchomości' },
      { value: 'libre', label: 'Lista dowolna', hint: 'Ty nazywasz dokumenty' },
    ],
    titreDefaut: {
      candidature: 'Dokumentacja kandydatury',
      bourse: 'Dokumentacja stypendialna',
      logement: 'Dokumentacja najmu',
      libre: 'Dokumentacja',
    },
    obligatoire: 'Obowiązkowe',
    siApplicable: 'Jeśli dotyczy',
    monter: 'Przenieś ten dokument w górę',
    descendre: 'Przenieś ten dokument w dół',
    retirerPiece: 'Usuń ten dokument z listy',
    retirerFichier: 'Usuń plik',
    dropLabel: 'Upuść ten dokument',
    dropHint: 'PDF, zdjęcie (JPEG, PNG, WEBP), Word, Excel, PowerPoint lub LibreOffice',
    ajouterPiece: 'Dodaj dokument',
    ajouterPiecePlaceholder: 'Nazwa dokumentu',
    aucunePiece: 'Dodaj przynajmniej jeden dokument, aby zacząć.',
    profilLabel: 'Portal wysyłki',
    profilHint: 'Każdy profil wskazuje stronę, na której sprawdzono wymóg, oraz datę.',
    profilAucun: 'Bez ograniczeń',
    profilPersonnalise: 'Limit niestandardowy',
    releveLe: (date) => `Sprawdzono ${date}`,
    voirLaSource: 'Zobacz cytowaną stronę',
    tailleMax: 'Maksymalny rozmiar',
    tailleMaxUnite: 'MB',
    nonReleve: 'niesprawdzone',
    pdfAExige: 'Wymagany PDF/A',
    pdfAExigeHint: 'Konwertuje dokumentację na format archiwizacyjny przed przekazaniem.',
    chiffrementInterdit: 'Ten portal odrzuca zabezpieczone pliki PDF.',
    unSeulFichier: 'Ten portal akceptuje tylko jeden plik na wymagany dokument.',
    titreLabel: 'Tytuł dokumentacji',
    titreHint: 'Pojawia się u góry strony tytułowej.',
    nomLabel: 'Twoje imię i nazwisko',
    nomHint: 'Opcjonalnie. Jeśli pozostanie puste, wiersz zniknie ze strony tytułowej.',
    ameliorerLabel: 'Popraw jakość zdjęć',
    ameliorerHint: 'Rozjaśnione tło, wzmocniony kontrast: przydatne dla dokumentu sfotografowanego telefonem.',
    produireQuandMeme: 'Utwórz mimo brakujących dokumentów',
    produireQuandMemeHint: 'Raport i tak je wymieni.',
    bouton: 'Zmontuj dokumentację',
    busy: {
      conversion: 'Konwertowanie dokumentów…',
      assemblage: 'Montowanie dokumentacji…',
      pdfa: 'Konwertowanie na PDF/A…',
      compression: 'Dopasowywanie do wymaganego rozmiaru…',
    },
    rapportTitre: 'Co zawiera dokumentacja',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — strona ${page}${pages !== 1 ? ` (${pages} stron)` : ''}`,
    ligneAbsente: (titre) => `${titre} — brak`,
    manquantes: (liste) => `Brakujące dokumenty obowiązkowe: ${liste}.`,
    tailleFinale: (taille) => `Rozmiar końcowy: ${taille}.`,
    sousLaLimite: (limite) => `Poniżej limitu ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Nadal powyżej limitu ${limite}, nawet przy najniższej jakości.`,
    proposerDiviser: 'Podziel dokumentację poniżej określonego rozmiaru',
    compressionFaite: (dpi, limite) => `Skompresowano do ${dpi} dpi, aby zmieścić się poniżej ${limite}.`,
    compressionTexteImage:
      'Skompresowane strony zostały przekonwertowane na obrazy: tekst nie jest już na nich zaznaczalny.',
    pdfAOui: 'Przekonwertowano na format archiwizacyjny PDF/A-2B (tryb wierny, zgodność niegwarantowana).',
    pdfANon: 'Ten profil nie wymaga PDF/A.',
    protectionRetiree: (liste) => `Usunięto zabezpieczenie z: ${liste}.`,
    ameliorationIndisponible:
      'Nie udało się poprawić jakości zdjęć na tym urządzeniu; obrazy zostały zachowane bez zmian.',
    erreurs: {
      obligatoires: (liste) =>
        `Brakuje obowiązkowych dokumentów: ${liste}. Wyślij je albo zaznacz „Utwórz mimo brakujących dokumentów”.`,
      chiffree: (liste) =>
        `Ten dokument jest zabezpieczony hasłem otwarcia: ${liste}. Najpierw go odblokuj i wyślij ponownie.`,
      illisible: (liste) => `Nie udało się odczytać tego pliku: ${liste}.`,
      format: (liste) => `Ten format nie jest akceptowany: ${liste}.`,
      aucunePiece: 'Wyślij przynajmniej jeden dokument przed zmontowaniem dokumentacji.',
      generique: 'Nie udało się zmontować dokumentacji. Sprawdź przesłane pliki.',
      fichierIllisible: 'Nie udało się odczytać tego pliku.',
    },
  },
  tr: {
    etapeSituation: '1. Bu dosyayı ne için hazırlıyorsunuz?',
    etapePieces: '2. Belgeler, gönderim sırasına göre',
    etapePortail: '3. Portalın gereksinimleri',
    situations: [
      {
        value: 'candidature',
        label: 'Başvuru',
        hint: 'Kabul, iş ilanı, staj',
      },
      { value: 'bourse', label: 'Burs', hint: 'Kantonal başvuru' },
      { value: 'logement', label: 'Konut', hint: 'Bir emlakçı için dosya' },
      { value: 'libre', label: 'Serbest liste', hint: 'Belgeleri siz adlandırırsınız' },
    ],
    titreDefaut: {
      candidature: 'Başvuru dosyası',
      bourse: 'Burs dosyası',
      logement: 'Kira dosyası',
      libre: 'Dosya',
    },
    obligatoire: 'Zorunlu',
    siApplicable: 'Uygulanabiliyorsa',
    monter: 'Bu belgeyi yukarı taşı',
    descendre: 'Bu belgeyi aşağı taşı',
    retirerPiece: 'Bu belgeyi listeden kaldır',
    retirerFichier: 'Dosyayı kaldır',
    dropLabel: 'Bu belgeyi bırakın',
    dropHint: 'PDF, fotoğraf (JPEG, PNG, WEBP), Word, Excel, PowerPoint veya LibreOffice',
    ajouterPiece: 'Belge ekle',
    ajouterPiecePlaceholder: 'Belge adı',
    aucunePiece: 'Başlamak için en az bir belge ekleyin.',
    profilLabel: 'Gönderim portalı',
    profilHint: 'Her profil, gereksinimin alındığı sayfayı ve tarihi belirtir.',
    profilAucun: 'Kısıtlama yok',
    profilPersonnalise: 'Özel sınır',
    releveLe: (date) => `${date} tarihinde incelendi`,
    voirLaSource: 'Belirtilen sayfaya bak',
    tailleMax: 'Azami boyut',
    tailleMaxUnite: 'MB',
    nonReleve: 'incelenmedi',
    pdfAExige: 'PDF/A zorunlu',
    pdfAExigeHint: 'Teslimden önce dosyayı arşivleme biçimine dönüştürür.',
    chiffrementInterdit: 'Bu portal korumalı PDF’leri kabul etmiyor.',
    unSeulFichier: 'Bu portal, istenen belge başına yalnızca bir dosya kabul eder.',
    titreLabel: 'Dosya başlığı',
    titreHint: 'Kapak sayfasının üst kısmında görünür.',
    nomLabel: 'Adınız',
    nomHint: 'İsteğe bağlı. Boş bırakılırsa satır kapak sayfasından kaybolur.',
    ameliorerLabel: 'Fotoğrafları iyileştir',
    ameliorerHint: 'Aydınlatılmış arka plan, güçlendirilmiş kontrast: telefonla çekilmiş bir belge için kullanışlıdır.',
    produireQuandMeme: 'Eksik belgelerle birlikte de oluştur',
    produireQuandMemeHint: 'Rapor onları yine de listeleyecektir.',
    bouton: 'Dosyayı oluştur',
    busy: {
      conversion: 'Belgeler dönüştürülüyor…',
      assemblage: 'Dosya oluşturuluyor…',
      pdfa: 'PDF/A’ya dönüştürülüyor…',
      compression: 'İstenen boyuta ayarlanıyor…',
    },
    rapportTitre: 'Dosyada ne var',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — sayfa ${page}${pages !== 1 ? ` (${pages} sayfa)` : ''}`,
    ligneAbsente: (titre) => `${titre} — eksik`,
    manquantes: (liste) => `Eksik zorunlu belgeler: ${liste}.`,
    tailleFinale: (taille) => `Son boyut: ${taille}.`,
    sousLaLimite: (limite) => `${limite} sınırının altında.`,
    auDessusDeLaLimite: (limite) =>
      `En düşük kalitede bile ${limite} sınırının üzerinde kalıyor.`,
    proposerDiviser: 'Dosyayı belirli bir boyutun altında böl',
    compressionFaite: (dpi, limite) => `${limite} altına inmek için ${dpi} dpi’ye sıkıştırıldı.`,
    compressionTexteImage:
      'Sıkıştırılan sayfalar görüntüye dönüştürüldü: bu sayfalarda metin artık seçilemiyor.',
    pdfAOui: 'PDF/A-2B arşivleme biçimine dönüştürüldü (sadık mod, uygunluk garanti edilmez).',
    pdfANon: 'Bu profil PDF/A gerektirmiyor.',
    protectionRetiree: (liste) => `Şu belgelerden koruma kaldırıldı: ${liste}.`,
    ameliorationIndisponible:
      'Fotoğraf iyileştirme bu cihazda çalıştırılamadı; görseller olduğu gibi bırakıldı.',
    erreurs: {
      obligatoires: (liste) =>
        `Eksik zorunlu belgeler: ${liste}. Bunları gönderin veya «Eksik belgelerle birlikte de oluştur» seçeneğini işaretleyin.`,
      chiffree: (liste) =>
        `Bu belge bir açma parolasıyla korunuyor: ${liste}. Önce kilidini açın ve yeniden gönderin.`,
      illisible: (liste) => `Bu dosya okunamadı: ${liste}.`,
      format: (liste) => `Bu biçim kabul edilmiyor: ${liste}.`,
      aucunePiece: 'Dosyayı oluşturmadan önce en az bir belge gönderin.',
      generique: 'Dosya oluşturulamadı. Gönderilen dosyaları kontrol edin.',
      fichierIllisible: 'Bu dosya okunamadı.',
    },
  },
  id: {
    etapeSituation: '1. Untuk keperluan apa Anda menyusun berkas ini?',
    etapePieces: '2. Dokumen, sesuai urutan pengiriman',
    etapePortail: '3. Persyaratan portal',
    situations: [
      {
        value: 'candidature',
        label: 'Lamaran',
        hint: 'Penerimaan, lowongan, magang',
      },
      { value: 'bourse', label: 'Beasiswa', hint: 'Permohonan kanton' },
      { value: 'logement', label: 'Perumahan', hint: 'Berkas untuk agen properti' },
      { value: 'libre', label: 'Daftar bebas', hint: 'Anda menentukan sendiri dokumennya' },
    ],
    titreDefaut: {
      candidature: 'Berkas lamaran',
      bourse: 'Berkas beasiswa',
      logement: 'Berkas sewa',
      libre: 'Berkas',
    },
    obligatoire: 'Wajib',
    siApplicable: 'Jika berlaku',
    monter: 'Naikkan dokumen ini',
    descendre: 'Turunkan dokumen ini',
    retirerPiece: 'Hapus dokumen ini dari daftar',
    retirerFichier: 'Hapus berkas',
    dropLabel: 'Letakkan dokumen ini',
    dropHint: 'PDF, foto (JPEG, PNG, WEBP), Word, Excel, PowerPoint, atau LibreOffice',
    ajouterPiece: 'Tambahkan dokumen',
    ajouterPiecePlaceholder: 'Nama dokumen',
    aucunePiece: 'Tambahkan setidaknya satu dokumen untuk memulai.',
    profilLabel: 'Portal pengiriman',
    profilHint: 'Setiap profil menunjukkan halaman tempat persyaratan diperiksa, dan tanggalnya.',
    profilAucun: 'Tanpa batasan',
    profilPersonnalise: 'Batas kustom',
    releveLe: (date) => `Diperiksa pada ${date}`,
    voirLaSource: 'Lihat halaman yang dikutip',
    tailleMax: 'Ukuran maksimum',
    tailleMaxUnite: 'MB',
    nonReleve: 'belum diperiksa',
    pdfAExige: 'PDF/A diwajibkan',
    pdfAExigeHint: 'Mengonversi berkas ke format pengarsipan sebelum dikirim.',
    chiffrementInterdit: 'Portal ini menolak PDF yang dilindungi.',
    unSeulFichier: 'Portal ini hanya menerima satu berkas per dokumen yang diminta.',
    titreLabel: 'Judul berkas',
    titreHint: 'Muncul di bagian atas halaman sampul.',
    nomLabel: 'Nama Anda',
    nomHint: 'Opsional. Jika dibiarkan kosong, baris ini hilang dari halaman sampul.',
    ameliorerLabel: 'Tingkatkan kualitas foto',
    ameliorerHint: 'Latar dicerahkan, kontras diperkuat: berguna untuk dokumen yang difoto dengan ponsel.',
    produireQuandMeme: 'Buat meski ada dokumen yang hilang',
    produireQuandMemeHint: 'Laporan akan tetap mencantumkannya.',
    bouton: 'Susun berkas',
    busy: {
      conversion: 'Mengonversi dokumen…',
      assemblage: 'Menyusun berkas…',
      pdfa: 'Mengonversi ke PDF/A…',
      compression: 'Menyesuaikan ukuran yang diminta…',
    },
    rapportTitre: 'Isi berkas',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — halaman ${page}${pages !== 1 ? ` (${pages} halaman)` : ''}`,
    ligneAbsente: (titre) => `${titre} — tidak ada`,
    manquantes: (liste) => `Dokumen wajib yang hilang: ${liste}.`,
    tailleFinale: (taille) => `Ukuran akhir: ${taille}.`,
    sousLaLimite: (limite) => `Di bawah batas ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Masih di atas batas ${limite}, bahkan dengan kualitas terendah.`,
    proposerDiviser: 'Bagi berkas menjadi ukuran yang presisi',
    compressionFaite: (dpi, limite) => `Dikompresi pada ${dpi} dpi agar berada di bawah ${limite}.`,
    compressionTexteImage:
      'Halaman yang dikompresi diubah menjadi gambar: teksnya tidak lagi dapat dipilih.',
    pdfAOui: 'Dikonversi ke format pengarsipan PDF/A-2B (mode setia, kesesuaian tidak dijamin).',
    pdfANon: 'Profil ini tidak mensyaratkan PDF/A.',
    protectionRetiree: (liste) => `Perlindungan dihapus dari: ${liste}.`,
    ameliorationIndisponible:
      'Peningkatan foto tidak dapat dijalankan di perangkat ini; gambar dipertahankan apa adanya.',
    erreurs: {
      obligatoires: (liste) =>
        `Dokumen wajib yang hilang: ${liste}. Kirimkan dokumennya, atau centang «Buat meski ada dokumen yang hilang».`,
      chiffree: (liste) =>
        `Dokumen ini dilindungi kata sandi pembuka: ${liste}. Buka kuncinya terlebih dahulu dan kirim ulang.`,
      illisible: (liste) => `Berkas ini tidak dapat dibaca: ${liste}.`,
      format: (liste) => `Format ini tidak diterima: ${liste}.`,
      aucunePiece: 'Unggah setidaknya satu dokumen sebelum menyusun berkas.',
      generique: 'Berkas ini tidak dapat disusun. Periksa berkas yang diunggah.',
      fichierIllisible: 'Berkas ini tidak dapat dibaca.',
    },
  },
  nl: {
    etapeSituation: '1. Waarvoor stelt u dit dossier samen?',
    etapePieces: '2. De documenten, in de volgorde van indiening',
    etapePortail: '3. De eisen van het portaal',
    situations: [
      {
        value: 'candidature',
        label: 'Sollicitatie',
        hint: 'Toelating, functie, stage',
      },
      { value: 'bourse', label: 'Studiebeurs', hint: 'Kantonnale aanvraag' },
      { value: 'logement', label: 'Huisvesting', hint: 'Dossier voor een verhuurmakelaar' },
      { value: 'libre', label: 'Vrije lijst', hint: 'U benoemt zelf de documenten' },
    ],
    titreDefaut: {
      candidature: 'Sollicitatiedossier',
      bourse: 'Beursdossier',
      logement: 'Huurdossier',
      libre: 'Dossier',
    },
    obligatoire: 'Verplicht',
    siApplicable: 'Indien van toepassing',
    monter: 'Dit document omhoog verplaatsen',
    descendre: 'Dit document omlaag verplaatsen',
    retirerPiece: 'Dit document uit de lijst verwijderen',
    retirerFichier: 'Het bestand verwijderen',
    dropLabel: 'Sleep dit document hierheen',
    dropHint: 'PDF, foto (JPEG, PNG, WEBP), Word, Excel, PowerPoint of LibreOffice',
    ajouterPiece: 'Een document toevoegen',
    ajouterPiecePlaceholder: 'Naam van het document',
    aucunePiece: 'Voeg minstens één document toe om te beginnen.',
    profilLabel: 'Portaal van indiening',
    profilHint: 'Elk profiel vermeldt de pagina waar de eis is opgezocht, en de datum.',
    profilAucun: 'Geen beperking',
    profilPersonnalise: 'Aangepaste limiet',
    releveLe: (date) => `Geraadpleegd op ${date}`,
    voirLaSource: 'De geciteerde pagina bekijken',
    tailleMax: 'Maximale grootte',
    tailleMaxUnite: 'MB',
    nonReleve: 'niet opgezocht',
    pdfAExige: 'PDF/A vereist',
    pdfAExigeHint: 'Zet het dossier om naar het archiveringsformaat vóór het wordt ingediend.',
    chiffrementInterdit: 'Dit portaal weigert beveiligde PDF’s.',
    unSeulFichier: 'Dit portaal aanvaardt slechts één bestand per gevraagd document.',
    titreLabel: 'Titel van het dossier',
    titreHint: 'Verschijnt bovenaan de titelpagina.',
    nomLabel: 'Uw naam',
    nomHint: 'Optioneel. Blijft dit leeg, dan verdwijnt de regel van de titelpagina.',
    ameliorerLabel: 'Foto’s verbeteren',
    ameliorerHint: 'Opgehelderde achtergrond, verhoogd contrast: handig voor een document dat met de telefoon is gefotografeerd.',
    produireQuandMeme: 'Genereren ondanks de ontbrekende documenten',
    produireQuandMemeHint: 'Het rapport vermeldt ze toch.',
    bouton: 'Het dossier samenstellen',
    busy: {
      conversion: 'De documenten worden omgezet…',
      assemblage: 'Het dossier wordt samengesteld…',
      pdfa: 'Omzetten naar PDF/A…',
      compression: 'De gevraagde grootte wordt bereikt…',
    },
    rapportTitre: 'Wat het dossier bevat',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — pagina ${page}${pages !== 1 ? ` (${pages} pagina’s)` : ''}`,
    ligneAbsente: (titre) => `${titre} — ontbreekt`,
    manquantes: (liste) => `Ontbrekende verplichte documenten: ${liste}.`,
    tailleFinale: (taille) => `Uiteindelijke grootte: ${taille}.`,
    sousLaLimite: (limite) => `Onder de limiet van ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Nog altijd boven de limiet van ${limite}, zelfs bij de laagste kwaliteit.`,
    proposerDiviser: 'Het dossier splitsen onder een precieze grootte',
    compressionFaite: (dpi, limite) => `Gecomprimeerd naar ${dpi} dpi om onder ${limite} te blijven.`,
    compressionTexteImage:
      'De gecomprimeerde pagina’s zijn afbeeldingen geworden: hun tekst is niet meer selecteerbaar.',
    pdfAOui: 'Omgezet naar het archiveringsformaat PDF/A-2B (getrouwe modus, conformiteit niet gegarandeerd).',
    pdfANon: 'PDF/A is niet vereist voor dit profiel.',
    protectionRetiree: (liste) => `Beveiliging verwijderd bij: ${liste}.`,
    ameliorationIndisponible:
      'De fotoverbetering kon niet worden uitgevoerd op dit apparaat; de afbeeldingen worden ongewijzigd gebruikt.',
    erreurs: {
      obligatoires: (liste) =>
        `Er ontbreken verplichte documenten: ${liste}. Sleep ze erbij, of vink „Genereren ondanks de ontbrekende documenten” aan.`,
      chiffree: (liste) =>
        `Dit document is beveiligd met een openingswachtwoord: ${liste}. Ontgrendel het eerst en sleep het opnieuw hierheen.`,
      illisible: (liste) => `Dit bestand kon niet worden gelezen: ${liste}.`,
      format: (liste) => `Dit formaat wordt niet ondersteund: ${liste}.`,
      aucunePiece: 'Sleep minstens één document hierheen voordat u het dossier samenstelt.',
      generique: 'Het dossier kon niet worden samengesteld. Controleer de bestanden die u heeft toegevoegd.',
      fichierIllisible: 'Dit bestand kon niet worden gelezen.',
    },
  },
  vi: {
    etapeSituation: '1. Bạn lập hồ sơ này để làm gì?',
    etapePieces: '2. Các tài liệu, theo thứ tự nộp',
    etapePortail: '3. Yêu cầu của cổng nộp hồ sơ',
    situations: [
      {
        value: 'candidature',
        label: 'Hồ sơ ứng tuyển',
        hint: 'Nhập học, vị trí, thực tập',
      },
      { value: 'bourse', label: 'Học bổng', hint: 'Đơn xin học bổng bang' },
      { value: 'logement', label: 'Nhà ở', hint: 'Hồ sơ cho công ty quản lý bất động sản' },
      { value: 'libre', label: 'Danh sách tự do', hint: 'Bạn tự đặt tên tài liệu' },
    ],
    titreDefaut: {
      candidature: 'Hồ sơ ứng tuyển',
      bourse: 'Hồ sơ học bổng',
      logement: 'Hồ sơ thuê nhà',
      libre: 'Hồ sơ',
    },
    obligatoire: 'Bắt buộc',
    siApplicable: 'Nếu áp dụng',
    monter: 'Đưa tài liệu này lên',
    descendre: 'Đưa tài liệu này xuống',
    retirerPiece: 'Xóa tài liệu này khỏi danh sách',
    retirerFichier: 'Xóa tệp',
    dropLabel: 'Thả tài liệu này vào đây',
    dropHint: 'PDF, ảnh (JPEG, PNG, WEBP), Word, Excel, PowerPoint hoặc LibreOffice',
    ajouterPiece: 'Thêm một tài liệu',
    ajouterPiecePlaceholder: 'Tên tài liệu',
    aucunePiece: 'Thêm ít nhất một tài liệu để bắt đầu.',
    profilLabel: 'Cổng nộp hồ sơ',
    profilHint: 'Mỗi hồ sơ mẫu ghi rõ trang đã đọc yêu cầu, cùng ngày tháng.',
    profilAucun: 'Không có ràng buộc',
    profilPersonnalise: 'Giới hạn tùy chỉnh',
    releveLe: (date) => `Đã ghi nhận ngày ${date}`,
    voirLaSource: 'Xem trang được trích dẫn',
    tailleMax: 'Kích thước tối đa',
    tailleMaxUnite: 'MB',
    nonReleve: 'chưa ghi nhận',
    pdfAExige: 'Yêu cầu PDF/A',
    pdfAExigeHint: 'Chuyển hồ sơ sang định dạng lưu trữ trước khi nộp.',
    chiffrementInterdit: 'Cổng này từ chối các PDF được bảo vệ bằng mật khẩu.',
    unSeulFichier: 'Cổng này chỉ chấp nhận một tệp cho mỗi tài liệu được yêu cầu.',
    titreLabel: 'Tiêu đề hồ sơ',
    titreHint: 'Tiêu đề này hiện ở đầu trang bìa.',
    nomLabel: 'Tên của bạn',
    nomHint: 'Không bắt buộc. Nếu để trống, dòng này sẽ biến mất khỏi trang bìa.',
    ameliorerLabel: 'Cải thiện ảnh chụp',
    ameliorerHint: 'Làm trắng nền, tăng độ tương phản: hữu ích cho tài liệu được chụp bằng điện thoại.',
    produireQuandMeme: 'Vẫn tạo hồ sơ dù thiếu tài liệu',
    produireQuandMemeHint: 'Báo cáo vẫn sẽ liệt kê các tài liệu đó.',
    bouton: 'Lập hồ sơ',
    busy: {
      conversion: 'Đang chuyển đổi tài liệu…',
      assemblage: 'Đang ghép hồ sơ…',
      pdfa: 'Đang chuyển đổi sang PDF/A…',
      compression: 'Đang điều chỉnh theo kích thước yêu cầu…',
    },
    rapportTitre: 'Nội dung hồ sơ',
    ligneIncluse: (titre, page, pages) =>
      `${titre} — trang ${page}${pages > 1 ? ` (${pages} trang)` : ''}`,
    ligneAbsente: (titre) => `${titre} — thiếu`,
    manquantes: (liste) => `Thiếu tài liệu bắt buộc: ${liste}.`,
    tailleFinale: (taille) => `Kích thước cuối cùng: ${taille}.`,
    sousLaLimite: (limite) => `Dưới giới hạn ${limite}.`,
    auDessusDeLaLimite: (limite) =>
      `Vẫn vượt quá giới hạn ${limite}, ngay cả ở chất lượng thấp nhất.`,
    proposerDiviser: 'Chia nhỏ hồ sơ theo một kích thước cụ thể',
    compressionFaite: (dpi, limite) => `Đã nén ở ${dpi} dpi để nằm dưới ${limite}.`,
    compressionTexteImage:
      'Các trang đã nén trở thành hình ảnh: văn bản không còn chọn được nữa.',
    pdfAOui: 'Đã chuyển sang định dạng lưu trữ PDF/A-2B (chế độ trung thực, không đảm bảo tuân thủ đầy đủ).',
    pdfANon: 'Hồ sơ mẫu này không yêu cầu PDF/A.',
    protectionRetiree: (liste) => `Đã gỡ bảo vệ cho: ${liste}.`,
    ameliorationIndisponible:
      'Không thể cải thiện ảnh trên thiết bị này; hình ảnh được giữ nguyên như ban đầu.',
    erreurs: {
      obligatoires: (liste) =>
        `Còn thiếu tài liệu bắt buộc: ${liste}. Hãy thả tài liệu vào, hoặc chọn «Vẫn tạo hồ sơ dù thiếu tài liệu».`,
      chiffree: (liste) =>
        `Tài liệu này được bảo vệ bằng mật khẩu mở: ${liste}. Hãy mở khóa trước, rồi thả lại.`,
      illisible: (liste) => `Không thể đọc tệp này: ${liste}.`,
      format: (liste) => `Định dạng này không được hỗ trợ: ${liste}.`,
      aucunePiece: 'Thả ít nhất một tài liệu trước khi lập hồ sơ.',
      generique: 'Không thể lập hồ sơ. Hãy kiểm tra các tệp đã thả vào.',
      fichierIllisible: 'Không thể đọc tệp này.',
    },
  },
}

let prochainId = 1

export default function MonterDossier() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [situation, setSituation] = useState<SituationDossier | null>(null)
  const [pieces, setPieces] = useState<PieceDossier[]>([])
  const [nouvellePiece, setNouvellePiece] = useState('')
  const [profilId, setProfilId] = useState<string>(PROFIL_AUCUN)
  const [tailleMaxPerso, setTailleMaxPerso] = useState(10)
  const [pdfAPerso, setPdfAPerso] = useState(false)
  const [titre, setTitre] = useState('')
  const [nomCandidat, setNomCandidat] = useState('')
  const [ameliorerPhotos, setAmeliorerPhotos] = useState(false)
  const [produireQuandMeme, setProduireQuandMeme] = useState(false)

  const [state, setState] = useState<JobState>('idle')
  const [avancement, setAvancement] = useState('')
  const [error, setError] = useState('')
  const [resultat, setResultat] = useState<{ pdf: Uint8Array; rapport: RapportDossier } | null>(null)

  const profil = PROFILS_PORTAILS.find((p) => p.id === profilId)

  const choisirSituation = (valeur: SituationDossier) => {
    setSituation(valeur)
    setTitre(t.titreDefaut[valeur])
    setError('')
    setPieces(
      valeur === 'libre'
        ? []
        : MODELES_PIECES[valeur].map((modele) => ({
            id: `${modele.id}-${prochainId++}`,
            titre: modele.nom[lang],
            obligatoire: modele.obligatoire,
            source: null,
          })),
    )
    setState('ready')
  }

  const deposer = async (id: string, files: File[]) => {
    const file = files[0]
    if (!file) return
    const type = typeDeSource(file)
    if (!type) {
      setError(t.erreurs.format(file.name))
      return
    }
    try {
      const bytes = await readFileBytes(file)
      const source: SourcePiece = { type, nom: file.name, bytes, mime: file.type }
      setPieces((prev) => prev.map((p) => (p.id === id ? { ...p, source } : p)))
      setError('')
    } catch {
      setError(t.erreurs.fichierIllisible)
    }
  }

  const retirerFichier = (id: string) =>
    setPieces((prev) => prev.map((p) => (p.id === id ? { ...p, source: null } : p)))

  const retirerPiece = (id: string) => setPieces((prev) => prev.filter((p) => p.id !== id))

  const deplacer = (index: number, delta: number) =>
    setPieces((prev) => {
      const suivant = [...prev]
      const j = index + delta
      if (j < 0 || j >= suivant.length) return prev
      ;[suivant[index], suivant[j]] = [suivant[j], suivant[index]]
      return suivant
    })

  const ajouterPiece = () => {
    const intitule = nouvellePiece.trim()
    if (!intitule) return
    setPieces((prev) => [
      ...prev,
      { id: `libre-${prochainId++}`, titre: intitule, obligatoire: false, source: null },
    ])
    setNouvellePiece('')
  }

  const reinitialiser = () => {
    setSituation(null)
    setPieces([])
    setResultat(null)
    setError('')
    setProduireQuandMeme(false)
    setState('idle')
  }

  const contraintes = (): ContraintesPortail => {
    if (profilId === PROFIL_PERSONNALISE) {
      return {
        tailleMaxMo: tailleMaxPerso > 0 ? tailleMaxPerso : null,
        pdfAExige: pdfAPerso,
        chiffrementInterdit: null,
        unSeulFichier: null,
        motifNom: null,
      }
    }
    if (!profil) {
      return {
        tailleMaxMo: null,
        pdfAExige: null,
        chiffrementInterdit: null,
        unSeulFichier: null,
        motifNom: null,
      }
    }
    return {
      tailleMaxMo: profil.tailleMaxMo,
      pdfAExige: profil.pdfAExige,
      chiffrementInterdit: profil.chiffrementInterdit,
      unSeulFichier: profil.unSeulFichier,
      motifNom: profil.motifNom,
    }
  }

  const monter = async () => {
    if (!situation) return
    setState('working')
    setError('')
    setAvancement(t.busy.conversion)
    try {
      // La date n'est lue qu'ici, jamais au rendu : la page est prérendue au
      // build, et une date lue au premier rendu casserait l'hydratation.
      const sortie = await monterDossier(
        pieces,
        {
          situation,
          langue: lang,
          titre: titre.trim() || t.titreDefaut[situation],
          nomCandidat,
          dateIso: todayIso(),
          contraintes: contraintes(),
          produireQuandMeme,
          ameliorerPhotos,
          outils: (await import('../../lib/dossier-navigateur')).outilsNavigateur(),
        },
        (_fraction, etape) => setAvancement(t.busy[etape]),
      )
      setResultat(sortie)
      setState('done')
    } catch (e) {
      const err = e as ErreurDossier
      const liste = (err.pieces ?? []).join(', ')
      switch (err.code) {
        case 'pieces-obligatoires-manquantes':
          setError(t.erreurs.obligatoires(liste))
          break
        case 'piece-chiffree':
          setError(t.erreurs.chiffree(liste))
          break
        case 'piece-illisible':
          setError(t.erreurs.illisible(liste))
          break
        case 'format-non-pris-en-charge':
          setError(t.erreurs.format(liste))
          break
        case 'aucune-piece':
          setError(t.erreurs.aucunePiece)
          break
        default:
          setError(t.erreurs.generique)
      }
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={avancement || t.busy.assemblage} />
      </ToolShell>
    )
  }

  if (state === 'done' && resultat) {
    const { pdf, rapport } = resultat
    const nom = rapport.nomFichier
    const limite =
      rapport.limiteOctets !== null ? formatBytes(rapport.limiteOctets, lang) : null
    const protegees = rapport.pieces.filter((p) => p.protectionRetiree).map((p) => p.titre)
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={nom}
          size={rapport.tailleFinale}
          onDownload={() => downloadBlob(pdf.slice(), nom)}
          onReset={reinitialiser}
          extra={
            <div className="w-full max-w-md text-left text-sm text-vellum-300">
              <p className="mb-2 font-semibold text-vellum-50">{t.rapportTitre}</p>
              <ul className="mb-3 flex flex-col gap-1 text-xs">
                {rapport.pieces.map((p) => (
                  <li key={p.titre} className="flex items-start gap-2">
                    {p.incluse ? (
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-gold-300" aria-hidden />
                    ) : (
                      <CircleAlert className="mt-0.5 size-3.5 shrink-0 text-vellum-400" aria-hidden />
                    )}
                    <span>
                      {p.incluse
                        ? t.ligneIncluse(p.titre, p.premierePage!, p.pages)
                        : t.ligneAbsente(p.titre)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-1 text-xs leading-relaxed">
                {rapport.manquantesObligatoires.length > 0 && (
                  <p>{t.manquantes(rapport.manquantesObligatoires.join(', '))}</p>
                )}
                <p>{t.tailleFinale(formatBytes(rapport.tailleFinale, lang))}</p>
                {limite && (
                  <p>
                    {rapport.tientDansLaLimite
                      ? t.sousLaLimite(limite)
                      : t.auDessusDeLaLimite(limite)}
                  </p>
                )}
                {rapport.compression.appliquee && limite && (
                  <>
                    <p>{t.compressionFaite(rapport.compression.dpi!, limite)}</p>
                    <p>{t.compressionTexteImage}</p>
                  </>
                )}
                {!rapport.tientDansLaLimite && (
                  <Link
                    to={withLang('/outils/diviser-par-taille', lang)}
                    className="underline decoration-vellum-400/40 underline-offset-4 transition hover:text-gold-300"
                  >
                    {t.proposerDiviser}
                  </Link>
                )}
                <p>{rapport.pdfA ? t.pdfAOui : t.pdfANon}</p>
                {protegees.length > 0 && <p>{t.protectionRetiree(protegees.join(', '))}</p>}
                {rapport.ameliorationIndisponible && <p>{t.ameliorationIndisponible}</p>}
              </div>
            </div>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-8">
        {/* Étape 1 : la situation */}
        <section>
          <h2 className="mb-3 text-sm font-semibold text-ink-900">{t.etapeSituation}</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {t.situations.map((s) => (
              <button
                key={s.value}
                type="button"
                aria-pressed={situation === s.value}
                onClick={() => choisirSituation(s.value)}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-left transition ${
                  situation === s.value
                    ? 'border-gold-400 bg-gold-400/10'
                    : 'border-ink-900/15 bg-white hover:border-gold-400/60'
                }`}
              >
                <span className="block text-sm font-semibold text-ink-900">{s.label}</span>
                <span className="block text-xs text-ink-500">{s.hint}</span>
              </button>
            ))}
          </div>
        </section>

        {error && <ErrorNote message={error} />}

        {/* Étape 2 : les pièces */}
        {situation && (
          <section>
            <h2 className="mb-3 text-sm font-semibold text-ink-900">{t.etapePieces}</h2>
            {pieces.length === 0 && <p className="text-sm text-ink-500">{t.aucunePiece}</p>}
            <ul className="flex flex-col gap-3">
              {pieces.map((piece, i) => (
                <li
                  key={piece.id}
                  className="rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3"
                >
                  <div className="mb-2 flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink-900">
                        {i + 1}. {piece.titre}
                      </p>
                      <p className="text-xs text-ink-500">
                        {piece.obligatoire ? t.obligatoire : t.siApplicable}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => deplacer(i, -1)}
                        disabled={i === 0}
                        aria-label={t.monter}
                        className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                      >
                        <ArrowUp className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deplacer(i, 1)}
                        disabled={i === pieces.length - 1}
                        aria-label={t.descendre}
                        className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                      >
                        <ArrowDown className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => retirerPiece(piece.id)}
                        aria-label={t.retirerPiece}
                        className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>

                  {piece.source ? (
                    <div className="flex items-center gap-3 rounded-lg border border-ink-900/10 bg-white px-3 py-2">
                      <FileText className="size-4 shrink-0 text-gold-500" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-ink-900">
                          {piece.source.nom}
                        </p>
                        <p className="text-xs text-ink-500">
                          {formatBytes(piece.source.bytes.byteLength, lang)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => retirerFichier(piece.id)}
                        aria-label={t.retirerFichier}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  ) : (
                    <FileDropzone
                      accept={TYPES_ACCEPTES}
                      onFiles={(files) => void deposer(piece.id, files)}
                      label={t.dropLabel}
                      hint={t.dropHint}
                      compact
                    />
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <TextField
                value={nouvellePiece}
                onChange={(e) => setNouvellePiece(e.target.value)}
                placeholder={t.ajouterPiecePlaceholder}
                aria-label={t.ajouterPiecePlaceholder}
                className="min-w-0 flex-1"
              />
              <Button variant="ghost" onClick={ajouterPiece} className="px-4 py-2">
                <Plus className="size-4" />
                {t.ajouterPiece}
              </Button>
            </div>
          </section>
        )}

        {/* Étape 3 : les exigences du portail */}
        {situation && pieces.length > 0 && (
          <section>
            <h2 className="mb-1 text-sm font-semibold text-ink-900">{t.etapePortail}</h2>
            <div className="flex flex-col">
              <OptionRow label={t.profilLabel} hint={t.profilHint}>
                <SelectField
                  value={profilId}
                  onChange={(e) => setProfilId(e.target.value)}
                  options={[
                    { value: PROFIL_AUCUN, label: t.profilAucun },
                    ...PROFILS_PORTAILS.map((p) => ({ value: p.id, label: p.nom[lang] })),
                    { value: PROFIL_PERSONNALISE, label: t.profilPersonnalise },
                  ]}
                />
              </OptionRow>

              {profil && (
                <div className="border-b border-ink-900/8 py-4 text-xs leading-relaxed text-ink-500">
                  <p className="mb-1 font-medium text-ink-700">
                    {t.tailleMax} :{' '}
                    {profil.tailleMaxMo !== null
                      ? `${profil.tailleMaxMo} ${t.tailleMaxUnite}`
                      : t.nonReleve}
                  </p>
                  <p>{profil.note[lang]}</p>
                  {profil.chiffrementInterdit && <p className="mt-1">{t.chiffrementInterdit}</p>}
                  {profil.unSeulFichier && <p className="mt-1">{t.unSeulFichier}</p>}
                  <p className="mt-2">
                    {t.releveLe(profil.releveLe)} —{' '}
                    <a
                      href={profil.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-gold-300 underline-offset-4 transition hover:text-ink-900"
                    >
                      {t.voirLaSource}
                    </a>
                  </p>
                </div>
              )}

              {profilId === PROFIL_PERSONNALISE && (
                <>
                  <OptionRow label={`${t.tailleMax} (${t.tailleMaxUnite})`}>
                    <NumberField
                      min={1}
                      max={500}
                      value={tailleMaxPerso}
                      onChange={(e) => {
                        const n = Number(e.target.value)
                        setTailleMaxPerso(Number.isFinite(n) ? Math.min(500, Math.max(1, n)) : 1)
                      }}
                    />
                  </OptionRow>
                  <OptionRow label={t.pdfAExige} hint={t.pdfAExigeHint}>
                    <input
                      type="checkbox"
                      checked={pdfAPerso}
                      onChange={(e) => setPdfAPerso(e.target.checked)}
                      className="size-5 cursor-pointer accent-gold-500"
                    />
                  </OptionRow>
                </>
              )}

              <OptionRow label={t.titreLabel} hint={t.titreHint}>
                <TextField value={titre} onChange={(e) => setTitre(e.target.value)} />
              </OptionRow>

              <OptionRow label={t.nomLabel} hint={t.nomHint}>
                <TextField
                  value={nomCandidat}
                  onChange={(e) => setNomCandidat(e.target.value)}
                />
              </OptionRow>

              <OptionRow label={t.ameliorerLabel} hint={t.ameliorerHint}>
                <input
                  type="checkbox"
                  checked={ameliorerPhotos}
                  onChange={(e) => setAmeliorerPhotos(e.target.checked)}
                  className="size-5 cursor-pointer accent-gold-500"
                />
              </OptionRow>

              {pieces.some((p) => p.obligatoire && p.source === null) && (
                <OptionRow label={t.produireQuandMeme} hint={t.produireQuandMemeHint}>
                  <input
                    type="checkbox"
                    checked={produireQuandMeme}
                    onChange={(e) => setProduireQuandMeme(e.target.checked)}
                    className="size-5 cursor-pointer accent-gold-500"
                  />
                </OptionRow>
              )}
            </div>

            <div className="mt-5 flex justify-center">
              <Button
                onClick={monter}
                disabled={pieces.every((p) => p.source === null)}
              >
                {t.bouton}
              </Button>
            </div>
          </section>
        )}
      </div>
    </ToolShell>
  )
}
