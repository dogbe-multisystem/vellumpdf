import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUp,
  FileJson,
  FileText,
  FolderOpen,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { getTool } from '../../lib/tools'
import { downloadBlob, formatBytes, readFileBytes, baseName } from '../../lib/pdf'
import { chargerJszip } from '../../lib/bibliotheques'
import { marquerDepot } from '../../lib/temoin'
import { SENSIBILITE_BLANCHE_DEFAUT } from '../../lib/scanTools'
import {
  ETAPES_CHAINE,
  MOTIF_DEFAUT,
  RECETTES_PRETES,
  SCHEMA_VERSION,
  creerIdRecette,
  dateDuJour,
  executerChaine,
  nommerSortie,
  validerRecette,
  verifierOrdreRecette,
} from '../../lib/chaine'
import type { ChaineEtapeOptions, EtapeChaine, EtapeId, Recette, ResultatFichier } from '../../lib/chaine'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  ResultPanel,
  SegmentedControl,
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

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

const tool = getTool('chaine')!

/** Clé de rangement dans le navigateur (voir le brief : lecture uniquement en useEffect). */
const STOCKAGE_RECETTES = 'vellum.chaines'

interface Item {
  id: number
  file: File
}

interface EtapeComposee {
  /** Clé React locale : deux étapes du même type peuvent coexister dans une recette. */
  cle: number
  id: EtapeId
  options: ChaineEtapeOptions
}

interface Failure {
  nom: string
  etape: string
  raison: string
}

type Resultat =
  | { type: 'zip'; blob: Blob; filename: string }
  | { type: 'unique'; data: Uint8Array; filename: string }

let prochaineCle = 1
let prochainItemId = 1

/* ------------------------------------------------------------------ */
/* Choix discrets <-> valeurs numériques persistées dans la recette     */
/* ------------------------------------------------------------------ */

type ChoixQualite = 'equilibre' | 'maximum'
const QUALITE_MAP: Record<ChoixQualite, number> = { equilibre: 0.72, maximum: 0.5 }
const qualiteVersChoix = (q?: number): ChoixQualite => (q === 0.5 ? 'maximum' : 'equilibre')

type ChoixDpi = '150' | '220' | '300'
const dpiVersChoix = (dpi?: number): ChoixDpi => {
  const s = String(dpi ?? 220)
  return s === '150' || s === '300' ? s : '220'
}

type ChoixAngle = '90' | '180' | '270'
const angleVersChoix = (angle?: number): ChoixAngle => {
  const s = String(angle ?? 90)
  return s === '180' || s === '270' ? s : '90'
}

type ChoixSensibilite = 'stricte' | 'normale' | 'large'
const SENSIBILITE_MAP: Record<ChoixSensibilite, number> = {
  stricte: SENSIBILITE_BLANCHE_DEFAUT / 3,
  normale: SENSIBILITE_BLANCHE_DEFAUT,
  large: SENSIBILITE_BLANCHE_DEFAUT * 3,
}
const sensibiliteVersChoix = (s?: number): ChoixSensibilite => {
  if (s === undefined) return 'normale'
  if (s <= SENSIBILITE_MAP.stricte * 1.3) return 'stricte'
  if (s >= SENSIBILITE_MAP.large * 0.8) return 'large'
  return 'normale'
}

/** Un PDF chiffré ne se traite plus : jamais d'étape après « protéger », dans une recette persistée. */
function sansMotsDePasse(etapes: EtapeChaine[]): EtapeChaine[] {
  return etapes.map((e) =>
    e.id === 'proteger' ? { ...e, options: { ...e.options, motDePasse: '' } } : e,
  )
}

/* ------------------------------------------------------------------ */
/* Stockage local — lu uniquement depuis useEffect, jamais au rendu     */
/* ------------------------------------------------------------------ */

function chargerRecettesStockees(): Recette[] {
  try {
    const brut = window.localStorage.getItem(STOCKAGE_RECETTES)
    if (!brut) return []
    const parsees = JSON.parse(brut)
    if (!Array.isArray(parsees)) return []
    const valides: Recette[] = []
    for (const item of parsees) {
      const v = validerRecette(item)
      if (v.ok) valides.push(v.recette)
    }
    return valides
  } catch {
    // Stockage indisponible (navigation privée stricte…) : la page repart sans recette enregistrée.
    return []
  }
}

function ecrireRecettesStockees(recettes: Recette[]): void {
  try {
    window.localStorage.setItem(STOCKAGE_RECETTES, JSON.stringify(recettes))
  } catch {
    // Rien à faire : les recettes restent utilisables pour la session en cours.
  }
}

/* ------------------------------------------------------------------ */
/* Textes                                                               */
/* ------------------------------------------------------------------ */

interface EtapeCopy {
  label: string
  description: string
}

interface Copy {
  etapes: Record<EtapeId, EtapeCopy>
  qualiteOptions: { value: ChoixQualite; label: string }[]
  dpiOptions: { value: ChoixDpi; label: string }[]
  angleOptions: { value: ChoixAngle; label: string }[]
  sensibiliteOptions: { value: ChoixSensibilite; label: string }[]
  defaultWatermark: string

  presetsHeading: string
  presetNames: Record<'archivage-annuel' | 'envoi-client' | 'nettoyage-publication', string>
  savedHeading: string
  savedEmpty: string
  chargerRecette: string
  renommer: string
  renommerValider: string
  supprimer: string
  enregistrer: string
  enregistrerSansEtape: string
  exporter: string
  importer: string
  importInvalide: (raison: string) => string
  importReussi: (nom: string) => string

  ajouterEtapeHeading: string
  etapesVides: string
  ocrHonesty: string
  monter: string
  descendre: string
  retirerEtape: string
  regleProtegerDernier: string
  reglePdfaProteger: string

  recetteNomLabel: string
  recetteNomPlaceholder: string

  watermarkTextLabel: string
  opacityLabel: string
  angleLabel: string
  qualityLabel: string
  dpiLabel: string
  passwordLabel: string
  confirmLabel: string
  passwordPlaceholder: string
  confirmPlaceholder: string
  passwordMismatch: string
  passwordKeptLocal: string
  titreLabel: string
  auteurLabel: string
  titrePlaceholder: string
  auteurPlaceholder: string
  sensibiliteLabel: string

  motifLabel: string
  motifHint: string
  motifPreview: (nom: string) => string
  motifPlaceholderNom: string
  motifPlaceholderChaine: string

  dropLabelInitial: string
  dropLabelMore: string
  dropHint: string
  folderButton: string
  removeAll: string
  remove: string
  fileCount: (n: number, size: string) => string

  processButton: (n: number) => string
  cancelButton: string
  busyPreparing: string
  busyProgress: (
    fichier: number,
    totalFichiers: number,
    etape: number,
    totalEtapes: number,
    nom: string,
  ) => string

  successLabel: (n: number) => string
  failuresHeading: (n: number) => string
  failureLine: (nom: string, etape: string, raison: string) => string
  noneProcessed: (list: string) => string
  genericError: string

  raisons: {
    encrypted: string
    passwordRequired: string
    encryptFailed: string
    blankAll: string
    renderFailed: string
    invalid: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    etapes: {
      compresser: {
        label: 'Compresser',
        description: 'Réduit le poids du document en rastérisant les pages.',
      },
      filigrane: {
        label: 'Filigrane',
        description: 'Appose un filigrane texte sur toutes les pages.',
      },
      numeroter: {
        label: 'Numéroter',
        description: 'Ajoute une pagination en bas de page.',
      },
      pivoter: {
        label: 'Pivoter',
        description: 'Fait pivoter toutes les pages.',
      },
      proteger: {
        label: 'Protéger',
        description: 'Chiffre le document avec un mot de passe, en AES-256.',
      },
      aplatir: {
        label: 'Aplatir',
        description: 'Fige les champs de formulaire.',
      },
      'niveaux-de-gris': {
        label: 'Niveaux de gris',
        description:
          'Reconstruit chaque page en image niveaux de gris (le texte n’est alors plus sélectionnable).',
      },
      nettoyer: {
        label: 'Nettoyer',
        description: 'Retire les actions automatiques et les scripts embarqués dans le document.',
      },
      metadonnees: {
        label: 'Métadonnées',
        description: 'Fixe le titre et/ou l’auteur du document.',
      },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Prépare le document pour l’archivage long terme (mode au mieux, sans garantie de conformité — voir la FAQ).',
      },
      'pages-blanches': {
        label: 'Pages blanches',
        description: 'Retire les pages jugées vides d’un document scanné.',
      },
      redresser: {
        label: 'Redresser',
        description:
          'Remet à l’endroit les pages scannées de travers, à partir de leurs lignes de texte (sans reconnaissance de texte).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Équilibré' },
      { value: 'maximum', label: 'Maximum' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Stricte' },
      { value: 'normale', label: 'Normale' },
      { value: 'large', label: 'Large' },
    ],
    defaultWatermark: 'CONFIDENTIEL',

    presetsHeading: 'Recettes prêtes',
    presetNames: {
      'archivage-annuel': 'Archivage annuel',
      'envoi-client': 'Envoi à un client',
      'nettoyage-publication': 'Nettoyage avant publication',
    },
    savedHeading: 'Recettes enregistrées',
    savedEmpty: 'Aucune recette enregistrée pour l’instant.',
    chargerRecette: 'Charger',
    renommer: 'Renommer',
    renommerValider: 'Valider',
    supprimer: 'Supprimer',
    enregistrer: 'Enregistrer cette recette',
    enregistrerSansEtape: 'Ajoutez au moins une étape avant d’enregistrer.',
    exporter: 'Exporter (.json)',
    importer: 'Importer une recette',
    importInvalide: (raison) => `Fichier de recette invalide : ${raison}`,
    importReussi: (nom) => `Recette « ${nom} » importée et enregistrée.`,

    ajouterEtapeHeading: 'Composer la recette',
    etapesVides: 'Ajoutez une première étape ci-dessus.',
    ocrHonesty:
      'La reconnaissance de texte (OCR) n’est pas proposée dans la chaîne : trop lourde pour être répétée sur des dizaines de fichiers. Passez vos scans par l’outil OCR dédié, avant ou après.',
    monter: 'Monter',
    descendre: 'Descendre',
    retirerEtape: 'Retirer cette étape',
    regleProtegerDernier: '« Protéger » doit être la dernière étape : un PDF chiffré ne se retraite plus.',
    reglePdfaProteger: 'PDF/A et « protéger » sont incompatibles : PDF/A interdit le chiffrement.',

    recetteNomLabel: 'Nom de la recette',
    recetteNomPlaceholder: 'ex. Archivage annuel',

    watermarkTextLabel: 'Texte du filigrane',
    opacityLabel: 'Opacité',
    angleLabel: 'Angle',
    qualityLabel: 'Qualité',
    dpiLabel: 'Définition',
    passwordLabel: 'Mot de passe',
    confirmLabel: 'Confirmation',
    passwordPlaceholder: 'Choisissez un mot de passe',
    confirmPlaceholder: 'Confirmez le mot de passe',
    passwordMismatch: 'Les mots de passe ne correspondent pas.',
    passwordKeptLocal:
      'Le mot de passe n’est jamais enregistré ni exporté avec la recette : ressaisissez-le à chaque lancement.',
    titreLabel: 'Titre',
    auteurLabel: 'Auteur',
    titrePlaceholder: 'Laisser vide pour ne pas toucher au titre',
    auteurPlaceholder: 'Laisser vide pour ne pas toucher à l’auteur',
    sensibiliteLabel: 'Sensibilité',

    motifLabel: 'Nom de sortie',
    motifHint: 'Jetons disponibles : {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Aperçu : ${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recette',

    dropLabelInitial: 'Déposez vos PDF ici',
    dropLabelMore: 'Ajouter d’autres PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    folderButton: 'Choisir un dossier entier',
    removeAll: 'Tout retirer',
    remove: 'Retirer',
    fileCount: (n, size) => `${n} document${n > 1 ? 's' : ''} — poids total ${size}`,

    processButton: (n) => `Lancer la recette sur ${n} document${n > 1 ? 's' : ''}`,
    cancelButton: 'Annuler',
    busyPreparing: 'Préparation…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Document ${fichier} sur ${totalFichiers} — étape ${etape} sur ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} document${n > 1 ? 's' : ''} traité${n > 1 ? 's' : ''}`,
    failuresHeading: (n) => `${n} document${n > 1 ? 's' : ''} en échec`,
    failureLine: (nom, etape, raison) => `${nom} — étape « ${etape} » : ${raison}`,
    noneProcessed: (list) =>
      `Aucun document n’a pu être traité : ${list}. Vérifiez qu’il s’agit bien de PDF valides.`,
    genericError: 'Le traitement a été interrompu. Réessayez.',

    raisons: {
      encrypted: 'protégé par mot de passe',
      passwordRequired: 'mot de passe requis',
      encryptFailed: 'échec du chiffrement',
      blankAll: 'toutes les pages jugées blanches',
      renderFailed: 'échec du rendu de la page',
      invalid: 'fichier invalide ou corrompu',
    },
  },
  de: {
    etapes: {
      compresser: { label: 'Komprimieren', description: 'Verringert die Dateigrösse durch Rasterisieren der Seiten.' },
      filigrane: { label: 'Wasserzeichen', description: 'Setzt ein Text-Wasserzeichen auf alle Seiten.' },
      numeroter: { label: 'Nummerieren', description: 'Fügt eine Seitenzahl am unteren Rand hinzu.' },
      pivoter: { label: 'Drehen', description: 'Dreht alle Seiten.' },
      proteger: { label: 'Schützen', description: 'Verschlüsselt das Dokument mit einem Passwort, in AES-256.' },
      aplatir: { label: 'Fixieren', description: 'Fixiert die Formularfelder.' },
      'niveaux-de-gris': {
        label: 'Graustufen',
        description:
          'Baut jede Seite als Graustufen-Bild neu auf (der Text ist danach nicht mehr auswählbar).',
      },
      nettoyer: {
        label: 'Bereinigen',
        description: 'Entfernt automatische Aktionen und eingebettete Skripte aus dem Dokument.',
      },
      metadonnees: { label: 'Metadaten', description: 'Legt Titel und/oder Autor des Dokuments fest.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Bereitet das Dokument für die Langzeitarchivierung vor (Bestmöglich-Modus, ohne Konformitätsgarantie — siehe FAQ).',
      },
      'pages-blanches': {
        label: 'Leere Seiten',
        description: 'Entfernt als leer erkannte Seiten eines gescannten Dokuments.',
      },
      redresser: {
        label: 'Ausrichten',
        description:
          'Richtet schief gescannte Seiten anhand ihrer Textzeilen wieder auf (ohne Texterkennung).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Ausgewogen' },
      { value: 'maximum', label: 'Maximum' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Streng' },
      { value: 'normale', label: 'Normal' },
      { value: 'large', label: 'Grosszügig' },
    ],
    defaultWatermark: 'VERTRAULICH',

    presetsHeading: 'Fertige Rezepte',
    presetNames: {
      'archivage-annuel': 'Jahresarchivierung',
      'envoi-client': 'Versand an eine Kundschaft',
      'nettoyage-publication': 'Bereinigung vor Veröffentlichung',
    },
    savedHeading: 'Gespeicherte Rezepte',
    savedEmpty: 'Noch kein gespeichertes Rezept.',
    chargerRecette: 'Laden',
    renommer: 'Umbenennen',
    renommerValider: 'Bestätigen',
    supprimer: 'Löschen',
    enregistrer: 'Dieses Rezept speichern',
    enregistrerSansEtape: 'Fügen Sie mindestens einen Schritt hinzu, bevor Sie speichern.',
    exporter: 'Exportieren (.json)',
    importer: 'Rezept importieren',
    importInvalide: (raison) => `Ungültige Rezeptdatei: ${raison}`,
    importReussi: (nom) => `Rezept „${nom}“ importiert und gespeichert.`,

    ajouterEtapeHeading: 'Rezept zusammenstellen',
    etapesVides: 'Fügen Sie oben einen ersten Schritt hinzu.',
    ocrHonesty:
      'Die Texterkennung (OCR) ist in der Kette nicht verfügbar: zu aufwendig, um auf Dutzende Dateien wiederholt zu werden. Lassen Sie Ihre Scans vor oder nach der Kette durch das eigene OCR-Werkzeug laufen.',
    monter: 'Nach oben',
    descendre: 'Nach unten',
    retirerEtape: 'Diesen Schritt entfernen',
    regleProtegerDernier:
      '„Schützen“ muss der letzte Schritt sein: Ein verschlüsseltes PDF lässt sich nicht mehr weiterverarbeiten.',
    reglePdfaProteger: 'PDF/A und „Schützen“ sind unvereinbar: PDF/A verbietet die Verschlüsselung.',

    recetteNomLabel: 'Rezeptname',
    recetteNomPlaceholder: 'z. B. Jahresarchivierung',

    watermarkTextLabel: 'Wasserzeichentext',
    opacityLabel: 'Deckkraft',
    angleLabel: 'Winkel',
    qualityLabel: 'Qualität',
    dpiLabel: 'Auflösung',
    passwordLabel: 'Passwort',
    confirmLabel: 'Bestätigung',
    passwordPlaceholder: 'Wählen Sie ein Passwort',
    confirmPlaceholder: 'Bestätigen Sie das Passwort',
    passwordMismatch: 'Die Passwörter stimmen nicht überein.',
    passwordKeptLocal:
      'Das Passwort wird nie mit dem Rezept gespeichert oder exportiert: Geben Sie es bei jedem Start erneut ein.',
    titreLabel: 'Titel',
    auteurLabel: 'Autor',
    titrePlaceholder: 'Leer lassen, um den Titel nicht zu ändern',
    auteurPlaceholder: 'Leer lassen, um den Autor nicht zu ändern',
    sensibiliteLabel: 'Empfindlichkeit',

    motifLabel: 'Ausgabename',
    motifHint: 'Verfügbare Platzhalter: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Vorschau: ${nom}`,
    motifPlaceholderNom: 'dokument',
    motifPlaceholderChaine: 'rezept',

    dropLabelInitial: 'Legen Sie Ihre PDF hier ab',
    dropLabelMore: 'Weitere PDF hinzufügen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    folderButton: 'Ganzen Ordner auswählen',
    removeAll: 'Alle entfernen',
    remove: 'Entfernen',
    fileCount: (n, size) => `${n} Dokument${n > 1 ? 'e' : ''} — Gesamtgrösse ${size}`,

    processButton: (n) => `Rezept auf ${n} Dokument${n > 1 ? 'e' : ''} anwenden`,
    cancelButton: 'Abbrechen',
    busyPreparing: 'Vorbereitung…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Dokument ${fichier} von ${totalFichiers} — Schritt ${etape} von ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} Dokument${n > 1 ? 'e' : ''} verarbeitet`,
    failuresHeading: (n) => `${n} Dokument${n > 1 ? 'e' : ''} fehlgeschlagen`,
    failureLine: (nom, etape, raison) => `${nom} — Schritt „${etape}“: ${raison}`,
    noneProcessed: (list) =>
      `Kein Dokument konnte verarbeitet werden: ${list}. Prüfen Sie, ob es sich um gültige PDF handelt.`,
    genericError: 'Die Verarbeitung wurde unterbrochen. Versuchen Sie es erneut.',

    raisons: {
      encrypted: 'passwortgeschützt',
      passwordRequired: 'Passwort erforderlich',
      encryptFailed: 'Verschlüsselung fehlgeschlagen',
      blankAll: 'alle Seiten als leer erkannt',
      renderFailed: 'Seitenrendering fehlgeschlagen',
      invalid: 'ungültige oder beschädigte Datei',
    },
  },
  it: {
    etapes: {
      compresser: { label: 'Comprimere', description: 'Riduce il peso del documento rasterizzando le pagine.' },
      filigrane: { label: 'Filigrana', description: 'Applica una filigrana testuale su tutte le pagine.' },
      numeroter: { label: 'Numerare', description: 'Aggiunge una numerazione in fondo alla pagina.' },
      pivoter: { label: 'Ruotare', description: 'Ruota tutte le pagine.' },
      proteger: { label: 'Proteggere', description: 'Cifra il documento con una password, in AES-256.' },
      aplatir: { label: 'Appiattire', description: 'Blocca i campi modulo.' },
      'niveaux-de-gris': {
        label: 'Scala di grigi',
        description:
          'Ricostruisce ogni pagina come immagine in scala di grigi (il testo non sarà più selezionabile).',
      },
      nettoyer: {
        label: 'Ripulire',
        description: 'Rimuove le azioni automatiche e gli script incorporati nel documento.',
      },
      metadonnees: { label: 'Metadati', description: 'Imposta il titolo e/o l’autore del documento.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Prepara il documento per l’archiviazione a lungo termine (modalità migliore possibile, senza garanzia di conformità — vedi le FAQ).',
      },
      'pages-blanches': {
        label: 'Pagine bianche',
        description: 'Rimuove le pagine ritenute vuote di un documento scansionato.',
      },
      redresser: {
        label: 'Raddrizzare',
        description:
          'Rimette dritte le pagine scansionate storte, a partire dalle loro righe di testo (senza riconoscimento del testo).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Bilanciata' },
      { value: 'maximum', label: 'Massima' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Rigorosa' },
      { value: 'normale', label: 'Normale' },
      { value: 'large', label: 'Ampia' },
    ],
    defaultWatermark: 'CONFIDENZIALE',

    presetsHeading: 'Ricette pronte',
    presetNames: {
      'archivage-annuel': 'Archiviazione annuale',
      'envoi-client': 'Invio a un cliente',
      'nettoyage-publication': 'Pulizia prima della pubblicazione',
    },
    savedHeading: 'Ricette salvate',
    savedEmpty: 'Nessuna ricetta salvata per il momento.',
    chargerRecette: 'Carica',
    renommer: 'Rinomina',
    renommerValider: 'Conferma',
    supprimer: 'Elimina',
    enregistrer: 'Salvi questa ricetta',
    enregistrerSansEtape: 'Aggiunga almeno un passaggio prima di salvare.',
    exporter: 'Esporta (.json)',
    importer: 'Importa una ricetta',
    importInvalide: (raison) => `File di ricetta non valido: ${raison}`,
    importReussi: (nom) => `Ricetta «${nom}» importata e salvata.`,

    ajouterEtapeHeading: 'Componga la ricetta',
    etapesVides: 'Aggiunga un primo passaggio qui sopra.',
    ocrHonesty:
      'Il riconoscimento del testo (OCR) non è proposto nella catena: troppo pesante per essere ripetuto su decine di file. Faccia passare le Sue scansioni dallo strumento OCR dedicato, prima o dopo.',
    monter: 'Sposta su',
    descendre: 'Sposta giù',
    retirerEtape: 'Rimuovi questo passaggio',
    regleProtegerDernier:
      '«Proteggere» deve essere l’ultimo passaggio: un PDF cifrato non può più essere rielaborato.',
    reglePdfaProteger: 'PDF/A e «proteggere» sono incompatibili: PDF/A vieta la cifratura.',

    recetteNomLabel: 'Nome della ricetta',
    recetteNomPlaceholder: 'es. Archiviazione annuale',

    watermarkTextLabel: 'Testo della filigrana',
    opacityLabel: 'Opacità',
    angleLabel: 'Angolo',
    qualityLabel: 'Qualità',
    dpiLabel: 'Definizione',
    passwordLabel: 'Password',
    confirmLabel: 'Conferma',
    passwordPlaceholder: 'Scelga una password',
    confirmPlaceholder: 'Confermi la password',
    passwordMismatch: 'Le password non corrispondono.',
    passwordKeptLocal:
      'La password non viene mai salvata né esportata con la ricetta: la reinserisca a ogni avvio.',
    titreLabel: 'Titolo',
    auteurLabel: 'Autore',
    titrePlaceholder: 'Lasci vuoto per non toccare il titolo',
    auteurPlaceholder: 'Lasci vuoto per non toccare l’autore',
    sensibiliteLabel: 'Sensibilità',

    motifLabel: 'Nome di uscita',
    motifHint: 'Segnaposto disponibili: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Anteprima: ${nom}`,
    motifPlaceholderNom: 'documento',
    motifPlaceholderChaine: 'ricetta',

    dropLabelInitial: 'Depositi qui i Suoi PDF',
    dropLabelMore: 'Aggiungi altri PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    folderButton: 'Scelga una cartella intera',
    removeAll: 'Rimuovi tutto',
    remove: 'Rimuovi',
    fileCount: (n, size) => `${n} document${n > 1 ? 'i' : 'o'} — peso totale ${size}`,

    processButton: (n) => `Avvii la ricetta su ${n} document${n > 1 ? 'i' : 'o'}`,
    cancelButton: 'Annulla',
    busyPreparing: 'Preparazione…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Documento ${fichier} di ${totalFichiers} — passaggio ${etape} di ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} document${n > 1 ? 'i' : 'o'} elaborat${n > 1 ? 'i' : 'o'}`,
    failuresHeading: (n) => `${n} document${n > 1 ? 'i' : 'o'} non riuscit${n > 1 ? 'i' : 'o'}`,
    failureLine: (nom, etape, raison) => `${nom} — passaggio «${etape}»: ${raison}`,
    noneProcessed: (list) =>
      `Nessun documento è stato elaborato: ${list}. Verifichi che si tratti di PDF validi.`,
    genericError: 'L’elaborazione è stata interrotta. Riprovi.',

    raisons: {
      encrypted: 'protetto da password',
      passwordRequired: 'password richiesta',
      encryptFailed: 'cifratura non riuscita',
      blankAll: 'tutte le pagine ritenute bianche',
      renderFailed: 'resa della pagina non riuscita',
      invalid: 'file non valido o danneggiato',
    },
  },
  en: {
    etapes: {
      compresser: { label: 'Compress', description: 'Reduces the file size by rasterizing the pages.' },
      filigrane: { label: 'Watermark', description: 'Applies a text watermark to every page.' },
      numeroter: { label: 'Number pages', description: 'Adds page numbers to the bottom of the page.' },
      pivoter: { label: 'Rotate', description: 'Rotates every page.' },
      proteger: { label: 'Protect', description: 'Encrypts the document with a password, using AES-256.' },
      aplatir: { label: 'Flatten', description: 'Flattens the form fields.' },
      'niveaux-de-gris': {
        label: 'Grayscale',
        description: 'Rebuilds each page as a grayscale image (the text is no longer selectable).',
      },
      nettoyer: {
        label: 'Sanitize',
        description: 'Removes automatic actions and embedded scripts from the document.',
      },
      metadonnees: { label: 'Metadata', description: 'Sets the title and/or author of the document.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Prepares the document for long-term archiving (best-effort mode, no conformance guarantee — see the FAQ).',
      },
      'pages-blanches': {
        label: 'Blank pages',
        description: 'Removes pages judged blank in a scanned document.',
      },
      redresser: {
        label: 'Straighten',
        description:
          'Turns crooked scanned pages back upright, based on their text lines (no text recognition).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Balanced' },
      { value: 'maximum', label: 'Maximum' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Strict' },
      { value: 'normale', label: 'Normal' },
      { value: 'large', label: 'Generous' },
    ],
    defaultWatermark: 'CONFIDENTIAL',

    presetsHeading: 'Ready-made recipes',
    presetNames: {
      'archivage-annuel': 'Yearly archiving',
      'envoi-client': 'Sending to a client',
      'nettoyage-publication': 'Cleanup before publishing',
    },
    savedHeading: 'Saved recipes',
    savedEmpty: 'No saved recipe yet.',
    chargerRecette: 'Load',
    renommer: 'Rename',
    renommerValider: 'Confirm',
    supprimer: 'Delete',
    enregistrer: 'Save this recipe',
    enregistrerSansEtape: 'Add at least one step before saving.',
    exporter: 'Export (.json)',
    importer: 'Import a recipe',
    importInvalide: (raison) => `Invalid recipe file: ${raison}`,
    importReussi: (nom) => `Recipe “${nom}” imported and saved.`,

    ajouterEtapeHeading: 'Build the recipe',
    etapesVides: 'Add a first step above.',
    ocrHonesty:
      'Text recognition (OCR) is not offered in the workflow: too heavy to repeat across dozens of files. Run your scans through the dedicated OCR tool, before or after.',
    monter: 'Move up',
    descendre: 'Move down',
    retirerEtape: 'Remove this step',
    regleProtegerDernier: '“Protect” must be the last step: an encrypted PDF can no longer be reprocessed.',
    reglePdfaProteger: 'PDF/A and “Protect” are incompatible: PDF/A forbids encryption.',

    recetteNomLabel: 'Recipe name',
    recetteNomPlaceholder: 'e.g. Yearly archiving',

    watermarkTextLabel: 'Watermark text',
    opacityLabel: 'Opacity',
    angleLabel: 'Angle',
    qualityLabel: 'Quality',
    dpiLabel: 'Resolution',
    passwordLabel: 'Password',
    confirmLabel: 'Confirmation',
    passwordPlaceholder: 'Choose a password',
    confirmPlaceholder: 'Confirm the password',
    passwordMismatch: 'The passwords do not match.',
    passwordKeptLocal:
      'The password is never saved or exported with the recipe: type it again each time you run it.',
    titreLabel: 'Title',
    auteurLabel: 'Author',
    titrePlaceholder: 'Leave empty to leave the title untouched',
    auteurPlaceholder: 'Leave empty to leave the author untouched',
    sensibiliteLabel: 'Sensitivity',

    motifLabel: 'Output name',
    motifHint: 'Available tokens: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Preview: ${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recipe',

    dropLabelInitial: 'Drop your PDFs here',
    dropLabelMore: 'Add more PDFs',
    dropHint: 'or click to browse your files',
    folderButton: 'Choose a whole folder',
    removeAll: 'Remove all',
    remove: 'Remove',
    fileCount: (n, size) => `${n} document${n > 1 ? 's' : ''} — total size ${size}`,

    processButton: (n) => `Run the recipe on ${n} document${n > 1 ? 's' : ''}`,
    cancelButton: 'Cancel',
    busyPreparing: 'Preparing…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Document ${fichier} of ${totalFichiers} — step ${etape} of ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} document${n > 1 ? 's' : ''} processed`,
    failuresHeading: (n) => `${n} document${n > 1 ? 's' : ''} failed`,
    failureLine: (nom, etape, raison) => `${nom} — step “${etape}”: ${raison}`,
    noneProcessed: (list) =>
      `No document could be processed: ${list}. Check that these are valid PDF files.`,
    genericError: 'Processing was interrupted. Please try again.',

    raisons: {
      encrypted: 'password-protected',
      passwordRequired: 'password required',
      encryptFailed: 'encryption failed',
      blankAll: 'every page judged blank',
      renderFailed: 'page rendering failed',
      invalid: 'invalid or corrupted file',
    },
  },
  es: {
    etapes: {
      compresser: { label: 'Comprimir', description: 'Reduce el peso del documento rasterizando las páginas.' },
      filigrane: { label: 'Marca de agua', description: 'Aplica una marca de agua de texto en todas las páginas.' },
      numeroter: { label: 'Numerar', description: 'Añade una numeración al pie de página.' },
      pivoter: { label: 'Rotar', description: 'Rota todas las páginas.' },
      proteger: { label: 'Proteger', description: 'Cifra el documento con una contraseña, en AES-256.' },
      aplatir: { label: 'Aplanar', description: 'Fija los campos de formulario.' },
      'niveaux-de-gris': {
        label: 'Escala de grises',
        description:
          'Reconstruye cada página como imagen en escala de grises (el texto deja de ser seleccionable).',
      },
      nettoyer: {
        label: 'Limpiar',
        description: 'Retira las acciones automáticas y los scripts incrustados en el documento.',
      },
      metadonnees: { label: 'Metadatos', description: 'Fija el título y/o el autor del documento.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Prepara el documento para el archivado a largo plazo (modo al mejor esfuerzo, sin garantía de conformidad — véanse las preguntas frecuentes).',
      },
      'pages-blanches': {
        label: 'Páginas en blanco',
        description: 'Retira las páginas consideradas vacías de un documento escaneado.',
      },
      redresser: {
        label: 'Enderezar',
        description:
          'Endereza las páginas escaneadas torcidas, a partir de sus líneas de texto (sin reconocimiento de texto).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Equilibrada' },
      { value: 'maximum', label: 'Máxima' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Estricta' },
      { value: 'normale', label: 'Normal' },
      { value: 'large', label: 'Amplia' },
    ],
    defaultWatermark: 'CONFIDENCIAL',

    presetsHeading: 'Recetas listas',
    presetNames: {
      'archivage-annuel': 'Archivado anual',
      'envoi-client': 'Envío a un cliente',
      'nettoyage-publication': 'Limpieza antes de publicar',
    },
    savedHeading: 'Recetas guardadas',
    savedEmpty: 'Ninguna receta guardada por el momento.',
    chargerRecette: 'Cargar',
    renommer: 'Renombrar',
    renommerValider: 'Confirmar',
    supprimer: 'Eliminar',
    enregistrer: 'Guardar esta receta',
    enregistrerSansEtape: 'Añada al menos un paso antes de guardar.',
    exporter: 'Exportar (.json)',
    importer: 'Importar una receta',
    importInvalide: (raison) => `Archivo de receta no válido: ${raison}`,
    importReussi: (nom) => `Receta «${nom}» importada y guardada.`,

    ajouterEtapeHeading: 'Componer la receta',
    etapesVides: 'Añada un primer paso arriba.',
    ocrHonesty:
      'El reconocimiento de texto (OCR) no está disponible en la cadena: demasiado pesado para repetirlo en decenas de archivos. Pase sus escaneos por la herramienta OCR dedicada, antes o después.',
    monter: 'Subir',
    descendre: 'Bajar',
    retirerEtape: 'Retirar este paso',
    regleProtegerDernier: '«Proteger» debe ser el último paso: un PDF cifrado ya no puede volver a procesarse.',
    reglePdfaProteger: 'PDF/A y «proteger» son incompatibles: PDF/A prohíbe el cifrado.',

    recetteNomLabel: 'Nombre de la receta',
    recetteNomPlaceholder: 'p. ej. Archivado anual',

    watermarkTextLabel: 'Texto de la marca de agua',
    opacityLabel: 'Opacidad',
    angleLabel: 'Ángulo',
    qualityLabel: 'Calidad',
    dpiLabel: 'Resolución',
    passwordLabel: 'Contraseña',
    confirmLabel: 'Confirmación',
    passwordPlaceholder: 'Elija una contraseña',
    confirmPlaceholder: 'Confirme la contraseña',
    passwordMismatch: 'Las contraseñas no coinciden.',
    passwordKeptLocal:
      'La contraseña nunca se guarda ni se exporta con la receta: vuelva a escribirla en cada ejecución.',
    titreLabel: 'Título',
    auteurLabel: 'Autor',
    titrePlaceholder: 'Déjelo vacío para no tocar el título',
    auteurPlaceholder: 'Déjelo vacío para no tocar el autor',
    sensibiliteLabel: 'Sensibilidad',

    motifLabel: 'Nombre de salida',
    motifHint: 'Marcadores disponibles: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Vista previa: ${nom}`,
    motifPlaceholderNom: 'documento',
    motifPlaceholderChaine: 'receta',

    dropLabelInitial: 'Arrastre sus PDF aquí',
    dropLabelMore: 'Añadir más PDF',
    dropHint: 'o haga clic para buscar en sus archivos',
    folderButton: 'Elegir una carpeta completa',
    removeAll: 'Retirar todo',
    remove: 'Retirar',
    fileCount: (n, size) => `${n} documento${n !== 1 ? 's' : ''} — peso total ${size}`,

    processButton: (n) => `Ejecutar la receta en ${n} documento${n !== 1 ? 's' : ''}`,
    cancelButton: 'Cancelar',
    busyPreparing: 'Preparando…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Documento ${fichier} de ${totalFichiers} — paso ${etape} de ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} documento${n !== 1 ? 's' : ''} procesado${n !== 1 ? 's' : ''}`,
    failuresHeading: (n) => `${n} documento${n !== 1 ? 's' : ''} con error`,
    failureLine: (nom, etape, raison) => `${nom} — paso «${etape}»: ${raison}`,
    noneProcessed: (list) =>
      `No se pudo procesar ningún documento: ${list}. Compruebe que se trate de archivos PDF válidos.`,
    genericError: 'El procesamiento se interrumpió. Vuelva a intentarlo.',

    raisons: {
      encrypted: 'protegido con contraseña',
      passwordRequired: 'se requiere contraseña',
      encryptFailed: 'error de cifrado',
      blankAll: 'todas las páginas consideradas en blanco',
      renderFailed: 'error al generar la página',
      invalid: 'archivo no válido o dañado',
    },
  },
  pt: {
    etapes: {
      compresser: { label: 'Comprimir', description: 'Reduz o peso do documento rasterizando as páginas.' },
      filigrane: { label: 'Marca d’água', description: 'Aplica uma marca d’água de texto em todas as páginas.' },
      numeroter: { label: 'Numerar', description: 'Adiciona uma numeração no rodapé.' },
      pivoter: { label: 'Girar', description: 'Gira todas as páginas.' },
      proteger: { label: 'Proteger', description: 'Criptografa o documento com uma senha, em AES-256.' },
      aplatir: { label: 'Achatar', description: 'Fixa os campos de formulário.' },
      'niveaux-de-gris': {
        label: 'Tons de cinza',
        description:
          'Reconstrói cada página como imagem em tons de cinza (o texto deixa de ser selecionável).',
      },
      nettoyer: {
        label: 'Limpar',
        description: 'Remove as ações automáticas e os scripts incorporados ao documento.',
      },
      metadonnees: { label: 'Metadados', description: 'Define o título e/ou o autor do documento.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Prepara o documento para o arquivamento de longo prazo (modo de melhor esforço, sem garantia de conformidade — veja as perguntas frequentes).',
      },
      'pages-blanches': {
        label: 'Páginas em branco',
        description: 'Remove as páginas consideradas vazias de um documento digitalizado.',
      },
      redresser: {
        label: 'Endireitar',
        description:
          'Endireita as páginas digitalizadas tortas, a partir das linhas de texto (sem reconhecimento de texto).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Equilibrada' },
      { value: 'maximum', label: 'Máxima' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Estrita' },
      { value: 'normale', label: 'Normal' },
      { value: 'large', label: 'Ampla' },
    ],
    defaultWatermark: 'CONFIDENCIAL',

    presetsHeading: 'Receitas prontas',
    presetNames: {
      'archivage-annuel': 'Arquivamento anual',
      'envoi-client': 'Envio a um cliente',
      'nettoyage-publication': 'Limpeza antes de publicar',
    },
    savedHeading: 'Receitas salvas',
    savedEmpty: 'Nenhuma receita salva por enquanto.',
    chargerRecette: 'Carregar',
    renommer: 'Renomear',
    renommerValider: 'Confirmar',
    supprimer: 'Excluir',
    enregistrer: 'Salvar esta receita',
    enregistrerSansEtape: 'Adicione pelo menos uma etapa antes de salvar.',
    exporter: 'Exportar (.json)',
    importer: 'Importar uma receita',
    importInvalide: (raison) => `Arquivo de receita inválido: ${raison}`,
    importReussi: (nom) => `Receita «${nom}» importada e salva.`,

    ajouterEtapeHeading: 'Montar a receita',
    etapesVides: 'Adicione uma primeira etapa acima.',
    ocrHonesty:
      'O reconhecimento de texto (OCR) não está disponível na cadeia: é pesado demais para repetir em dezenas de arquivos. Passe as suas digitalizações pela ferramenta de OCR dedicada, antes ou depois.',
    monter: 'Subir',
    descendre: 'Descer',
    retirerEtape: 'Remover esta etapa',
    regleProtegerDernier: '«Proteger» deve ser a última etapa: um PDF criptografado não pode mais ser processado.',
    reglePdfaProteger: 'PDF/A e «proteger» são incompatíveis: o PDF/A proíbe a criptografia.',

    recetteNomLabel: 'Nome da receita',
    recetteNomPlaceholder: 'por ex. Arquivamento anual',

    watermarkTextLabel: 'Texto da marca d’água',
    opacityLabel: 'Opacidade',
    angleLabel: 'Ângulo',
    qualityLabel: 'Qualidade',
    dpiLabel: 'Resolução',
    passwordLabel: 'Senha',
    confirmLabel: 'Confirmação',
    passwordPlaceholder: 'Escolha uma senha',
    confirmPlaceholder: 'Confirme a senha',
    passwordMismatch: 'As senhas não coincidem.',
    passwordKeptLocal:
      'A senha nunca é salva nem exportada com a receita: digite-a novamente a cada execução.',
    titreLabel: 'Título',
    auteurLabel: 'Autor',
    titrePlaceholder: 'Deixe vazio para não alterar o título',
    auteurPlaceholder: 'Deixe vazio para não alterar o autor',
    sensibiliteLabel: 'Sensibilidade',

    motifLabel: 'Nome de saída',
    motifHint: 'Marcadores disponíveis: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Pré-visualização: ${nom}`,
    motifPlaceholderNom: 'documento',
    motifPlaceholderChaine: 'receita',

    dropLabelInitial: 'Arraste os seus PDF para cá',
    dropLabelMore: 'Adicionar mais PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    folderButton: 'Escolher uma pasta inteira',
    removeAll: 'Remover tudo',
    remove: 'Remover',
    fileCount: (n, size) => `${n} documento${n !== 1 ? 's' : ''} — peso total ${size}`,

    processButton: (n) => `Executar a receita em ${n} documento${n !== 1 ? 's' : ''}`,
    cancelButton: 'Cancelar',
    busyPreparing: 'Preparando…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Documento ${fichier} de ${totalFichiers} — etapa ${etape} de ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} ${n !== 1 ? 'documentos processados' : 'documento processado'}`,
    failuresHeading: (n) => `${n} ${n !== 1 ? 'documentos com erro' : 'documento com erro'}`,
    failureLine: (nom, etape, raison) => `${nom} — etapa «${etape}»: ${raison}`,
    noneProcessed: (list) =>
      `Nenhum documento pôde ser processado: ${list}. Verifique se são arquivos PDF válidos.`,
    genericError: 'O processamento foi interrompido. Tente novamente.',

    raisons: {
      encrypted: 'protegido por senha',
      passwordRequired: 'senha necessária',
      encryptFailed: 'falha na criptografia',
      blankAll: 'todas as páginas consideradas em branco',
      renderFailed: 'erro ao gerar a página',
      invalid: 'arquivo inválido ou danificado',
    },
  },
  hi: {
    etapes: {
      compresser: {
        label: 'कंप्रेस करें',
        description: 'पृष्ठों को रास्टराइज़ करके दस्तावेज़ का आकार घटाता है।',
      },
      filigrane: {
        label: 'वॉटरमार्क',
        description: 'सभी पृष्ठों पर टेक्स्ट वॉटरमार्क लगाता है।',
      },
      numeroter: {
        label: 'पृष्ठ संख्या',
        description: 'पृष्ठ के नीचे पृष्ठ संख्या जोड़ता है।',
      },
      pivoter: {
        label: 'घुमाएँ',
        description: 'सभी पृष्ठ घुमाता है।',
      },
      proteger: {
        label: 'सुरक्षित करें',
        description: 'दस्तावेज़ को पासवर्ड से AES-256 में एन्क्रिप्ट करता है।',
      },
      aplatir: {
        label: 'फ़्लैटन करें',
        description: 'फ़ॉर्म फ़ील्ड स्थिर कर देता है।',
      },
      'niveaux-de-gris': {
        label: 'ग्रेस्केल',
        description:
          'हर पृष्ठ को ग्रेस्केल इमेज के रूप में दोबारा बनाता है (तब टेक्स्ट चुना नहीं जा सकता)।',
      },
      nettoyer: {
        label: 'साफ़ करें',
        description: 'दस्तावेज़ में जड़ी स्वचालित क्रियाएँ और स्क्रिप्ट हटाता है।',
      },
      metadonnees: {
        label: 'मेटाडेटा',
        description: 'दस्तावेज़ का शीर्षक और/या लेखक तय करता है।',
      },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'दस्तावेज़ को लंबे समय के संग्रह के लिए तैयार करता है (यथासंभव मोड, अनुरूपता की गारंटी नहीं — FAQ देखें)।',
      },
      'pages-blanches': {
        label: 'खाली पृष्ठ',
        description: 'स्कैन किए दस्तावेज़ के खाली माने गए पृष्ठ हटाता है।',
      },
      redresser: {
        label: 'सीधा करें',
        description:
          'टेढ़े स्कैन हुए पृष्ठों को उनकी टेक्स्ट पंक्तियों से सीधा करता है (टेक्स्ट पहचान के बिना)।',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'संतुलित' },
      { value: 'maximum', label: 'अधिकतम' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'सख़्त' },
      { value: 'normale', label: 'सामान्य' },
      { value: 'large', label: 'उदार' },
    ],
    defaultWatermark: 'गोपनीय',

    presetsHeading: 'तैयार रेसिपी',
    presetNames: {
      'archivage-annuel': 'वार्षिक संग्रह',
      'envoi-client': 'ग्राहक को भेजना',
      'nettoyage-publication': 'प्रकाशन से पहले सफ़ाई',
    },
    savedHeading: 'सहेजी गई रेसिपी',
    savedEmpty: 'अभी कोई रेसिपी सहेजी नहीं गई।',
    chargerRecette: 'लोड करें',
    renommer: 'नाम बदलें',
    renommerValider: 'पुष्टि करें',
    supprimer: 'हटाएँ',
    enregistrer: 'यह रेसिपी सहेजें',
    enregistrerSansEtape: 'सहेजने से पहले कम से कम एक चरण जोड़ें।',
    exporter: 'एक्सपोर्ट (.json)',
    importer: 'रेसिपी इंपोर्ट करें',
    importInvalide: (raison) => `अमान्य रेसिपी फ़ाइल: ${raison}`,
    importReussi: (nom) => `रेसिपी “${nom}” इंपोर्ट और सहेज ली गई।`,

    ajouterEtapeHeading: 'रेसिपी बनाएँ',
    etapesVides: 'ऊपर से पहला चरण जोड़ें।',
    ocrHonesty:
      'टेक्स्ट पहचान (OCR) चेन में नहीं दी गई है: दर्जनों फ़ाइलों पर दोहराने के लिए बहुत भारी। अपने स्कैन पहले या बाद में समर्पित OCR टूल से गुज़ारें।',
    monter: 'ऊपर करें',
    descendre: 'नीचे करें',
    retirerEtape: 'यह चरण हटाएँ',
    regleProtegerDernier: '“सुरक्षित करें” आख़िरी चरण होना चाहिए: एन्क्रिप्टेड PDF दोबारा प्रोसेस नहीं होती।',
    reglePdfaProteger: 'PDF/A और “सुरक्षित करें” साथ नहीं चल सकते: PDF/A एन्क्रिप्शन की मनाही करता है।',

    recetteNomLabel: 'रेसिपी का नाम',
    recetteNomPlaceholder: 'जैसे: वार्षिक संग्रह',

    watermarkTextLabel: 'वॉटरमार्क का टेक्स्ट',
    opacityLabel: 'अपारदर्शिता',
    angleLabel: 'कोण',
    qualityLabel: 'गुणवत्ता',
    dpiLabel: 'रिज़ॉल्यूशन',
    passwordLabel: 'पासवर्ड',
    confirmLabel: 'पुष्टि',
    passwordPlaceholder: 'कोई पासवर्ड चुनें',
    confirmPlaceholder: 'पासवर्ड की पुष्टि करें',
    passwordMismatch: 'पासवर्ड आपस में मेल नहीं खाते।',
    passwordKeptLocal:
      'पासवर्ड कभी रेसिपी के साथ सहेजा या एक्सपोर्ट नहीं होता: हर बार चलाने पर उसे दोबारा लिखें।',
    titreLabel: 'शीर्षक',
    auteurLabel: 'लेखक',
    titrePlaceholder: 'शीर्षक को न छूने के लिए खाली छोड़ें',
    auteurPlaceholder: 'लेखक को न छूने के लिए खाली छोड़ें',
    sensibiliteLabel: 'संवेदनशीलता',

    motifLabel: 'आउटपुट का नाम',
    motifHint: 'उपलब्ध टोकन: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `प्रीव्यू: ${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recipe',

    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelMore: 'और PDF जोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    folderButton: 'पूरा फ़ोल्डर चुनें',
    removeAll: 'सब हटाएँ',
    remove: 'हटाएँ',
    fileCount: (n, size) => `${n} दस्तावेज़ — कुल आकार ${size}`,

    processButton: (n) => `${n} दस्तावेज़ों पर रेसिपी चलाएँ`,
    cancelButton: 'रद्द करें',
    busyPreparing: 'तैयारी हो रही है…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `दस्तावेज़ ${fichier} / ${totalFichiers} — चरण ${etape} / ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} दस्तावेज़ प्रोसेस हुए`,
    failuresHeading: (n) => `${n} दस्तावेज़ विफल`,
    failureLine: (nom, etape, raison) => `${nom} — चरण “${etape}”: ${raison}`,
    noneProcessed: (list) =>
      `कोई भी दस्तावेज़ प्रोसेस नहीं हो सका: ${list}। जाँच लें कि ये सचमुच मान्य PDF हैं।`,
    genericError: 'प्रोसेसिंग बीच में रुक गई। फिर से कोशिश करें।',

    raisons: {
      encrypted: 'पासवर्ड से सुरक्षित',
      passwordRequired: 'पासवर्ड ज़रूरी',
      encryptFailed: 'एन्क्रिप्शन विफल',
      blankAll: 'सभी पृष्ठ खाली माने गए',
      renderFailed: 'पृष्ठ बनाना विफल',
      invalid: 'अमान्य या क्षतिग्रस्त फ़ाइल',
    },
  },
  ar: {
    etapes: {
      compresser: {
        label: 'ضغط',
        description: 'يقلّل حجم المستند بتحويل الصفحات إلى صور نقطية.',
      },
      filigrane: {
        label: 'علامة مائية',
        description: 'يضع علامة مائية نصية على كل الصفحات.',
      },
      numeroter: {
        label: 'ترقيم',
        description: 'يضيف ترقيمًا أسفل الصفحة.',
      },
      pivoter: {
        label: 'تدوير',
        description: 'يدوّر كل الصفحات.',
      },
      proteger: {
        label: 'حماية',
        description: 'يشفّر المستند بكلمة مرور، بمعيار AES-256.',
      },
      aplatir: {
        label: 'تسطيح',
        description: 'يثبّت حقول النموذج.',
      },
      'niveaux-de-gris': {
        label: 'تدرجات الرمادي',
        description:
          'يعيد بناء كل صفحة كصورة بتدرجات الرمادي (ولن يبقى النص قابلًا للتحديد).',
      },
      nettoyer: {
        label: 'تنظيف',
        description: 'يزيل الإجراءات التلقائية والبرامج النصية المضمّنة في المستند.',
      },
      metadonnees: {
        label: 'البيانات الوصفية',
        description: 'يضبط عنوان المستند و/أو مؤلفه.',
      },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'يجهّز المستند للأرشفة طويلة الأمد (بأقصى جهد، دون ضمان المطابقة — راجع الأسئلة الشائعة).',
      },
      'pages-blanches': {
        label: 'الصفحات الفارغة',
        description: 'يزيل الصفحات التي تُعدّ فارغة من مستند ممسوح ضوئيًا.',
      },
      redresser: {
        label: 'تصحيح الاتجاه',
        description:
          'يعيد الصفحات الممسوحة المائلة إلى وضعها القائم، انطلاقًا من أسطر نصها (دون تعرّف على النص).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'متوازنة' },
      { value: 'maximum', label: 'الحد الأقصى' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'صارمة' },
      { value: 'normale', label: 'عادية' },
      { value: 'large', label: 'واسعة' },
    ],
    defaultWatermark: 'سري',

    presetsHeading: 'وصفات جاهزة',
    presetNames: {
      'archivage-annuel': 'أرشفة سنوية',
      'envoi-client': 'إرسال إلى عميل',
      'nettoyage-publication': 'تنظيف قبل النشر',
    },
    savedHeading: 'الوصفات المحفوظة',
    savedEmpty: 'لا توجد وصفة محفوظة حتى الآن.',
    chargerRecette: 'تحميل',
    renommer: 'إعادة تسمية',
    renommerValider: 'تأكيد',
    supprimer: 'حذف',
    enregistrer: 'حفظ هذه الوصفة',
    enregistrerSansEtape: 'أضف خطوة واحدة على الأقل قبل الحفظ.',
    exporter: 'تصدير (.json)',
    importer: 'استيراد وصفة',
    importInvalide: (raison) => `ملف الوصفة غير صالح: ${raison}`,
    importReussi: (nom) => `تم استيراد الوصفة «${nom}» وحفظها.`,

    ajouterEtapeHeading: 'تركيب الوصفة',
    etapesVides: 'أضف أول خطوة أعلاه.',
    ocrHonesty:
      'لا يُتاح التعرّف على النص (OCR) في السلسلة: فهو ثقيل جدًا بحيث لا يصح تكراره على عشرات الملفات. مرّر مسوحاتك الضوئية عبر أداة OCR المخصصة، قبل السلسلة أو بعدها.',
    monter: 'تحريك لأعلى',
    descendre: 'تحريك لأسفل',
    retirerEtape: 'إزالة هذه الخطوة',
    regleProtegerDernier: 'يجب أن تكون «الحماية» الخطوة الأخيرة: فلا يمكن معالجة ملف PDF المشفّر بعد ذلك.',
    reglePdfaProteger: 'PDF/A و«الحماية» غير متوافقين: يمنع PDF/A التشفير.',

    recetteNomLabel: 'اسم الوصفة',
    recetteNomPlaceholder: 'مثلًا: أرشفة سنوية',

    watermarkTextLabel: 'نص العلامة المائية',
    opacityLabel: 'الشفافية',
    angleLabel: 'الزاوية',
    qualityLabel: 'الجودة',
    dpiLabel: 'الدقة',
    passwordLabel: 'كلمة المرور',
    confirmLabel: 'التأكيد',
    passwordPlaceholder: 'اختر كلمة مرور',
    confirmPlaceholder: 'أكّد كلمة المرور',
    passwordMismatch: 'كلمتا المرور غير متطابقتين.',
    passwordKeptLocal:
      'لا تُحفظ كلمة المرور ولا تُصدَّر مع الوصفة أبدًا: أعد إدخالها في كل مرة تشغّل فيها الوصفة.',
    titreLabel: 'العنوان',
    auteurLabel: 'المؤلف',
    titrePlaceholder: 'اتركه فارغًا لعدم تغيير العنوان',
    auteurPlaceholder: 'اتركه فارغًا لعدم تغيير المؤلف',
    sensibiliteLabel: 'الحساسية',

    motifLabel: 'اسم الملف الناتج',
    motifHint: 'الرموز المتاحة: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `معاينة: ${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recipe',

    dropLabelInitial: 'أفلت ملفات PDF هنا',
    dropLabelMore: 'إضافة ملفات PDF أخرى',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    folderButton: 'اختيار مجلد كامل',
    removeAll: 'إزالة الكل',
    remove: 'إزالة',
    fileCount: (n, size) => `${formaAr(n, 'مستند واحد', 'مستندان', 'مستندات', 'مستندًا')} — الحجم الإجمالي ${size}`,

    processButton: (n) => `تشغيل الوصفة على ${formaAr(n, 'مستند واحد', 'مستندين', 'مستندات', 'مستندًا')}`,
    cancelButton: 'إلغاء',
    busyPreparing: 'جارٍ التحضير…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `المستند ${fichier} من ${totalFichiers} — الخطوة ${etape} من ${totalEtapes} — ${nom}`,

    successLabel: (n) => `تمت معالجة ${formaAr(n, 'مستند واحد', 'مستندين', 'مستندات', 'مستندًا')}`,
    failuresHeading: (n) => `مستندات تعذّرت معالجتها: ${n}`,
    failureLine: (nom, etape, raison) => `${nom} — الخطوة «${etape}»: ${raison}`,
    noneProcessed: (list) =>
      `تعذّرت معالجة أي مستند: ${list}. تأكد من أنها ملفات PDF صالحة.`,
    genericError: 'توقفت المعالجة. أعد المحاولة.',

    raisons: {
      encrypted: 'محمي بكلمة مرور',
      passwordRequired: 'كلمة المرور مطلوبة',
      encryptFailed: 'فشل التشفير',
      blankAll: 'كل الصفحات اعتُبرت فارغة',
      renderFailed: 'فشل رسم الصفحة',
      invalid: 'ملف غير صالح أو تالف',
    },
  },
  th: {
    etapes: {
      compresser: {
        label: 'บีบอัด',
        description: 'ลดน้ำหนักของเอกสารโดยแรสเตอร์ไรซ์หน้า',
      },
      filigrane: {
        label: 'ลายน้ำ',
        description: 'ประทับลายน้ำข้อความบนทุกหน้า',
      },
      numeroter: {
        label: 'ใส่เลขหน้า',
        description: 'เพิ่มเลขหน้าที่ด้านล่างของหน้า',
      },
      pivoter: {
        label: 'หมุน',
        description: 'หมุนทุกหน้า',
      },
      proteger: {
        label: 'ป้องกัน',
        description: 'เข้ารหัสเอกสารด้วยรหัสผ่าน ด้วย AES-256',
      },
      aplatir: {
        label: 'แฟลตเทน',
        description: 'ตรึงช่องแบบฟอร์ม',
      },
      'niveaux-de-gris': {
        label: 'ระดับสีเทา',
        description:
          'สร้างแต่ละหน้าใหม่เป็นรูปภาพระดับสีเทา (ข้อความจะเลือกไม่ได้อีก)',
      },
      nettoyer: {
        label: 'ล้างข้อมูลอันตราย',
        description: 'ลบการดำเนินการอัตโนมัติและสคริปต์ที่ฝังอยู่ในเอกสาร',
      },
      metadonnees: {
        label: 'เมทาดาทา',
        description: 'กำหนดชื่อเรื่องและ/หรือผู้เขียนของเอกสาร',
      },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'เตรียมเอกสารสำหรับการเก็บถาวรระยะยาว (โหมดทำเต็มที่ ไม่รับประกันความสอดคล้อง ดูคำถามที่พบบ่อย)',
      },
      'pages-blanches': {
        label: 'หน้าว่าง',
        description: 'นำหน้าที่ถือว่าว่างออกจากเอกสารที่สแกน',
      },
      redresser: {
        label: 'ปรับให้ตรง',
        description:
          'ปรับหน้าที่สแกนเอียงให้ตั้งตรง จากบรรทัดข้อความของหน้า (ไม่ต้องรู้จำข้อความ)',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'สมดุล' },
      { value: 'maximum', label: 'สูงสุด' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'เข้มงวด' },
      { value: 'normale', label: 'ปกติ' },
      { value: 'large', label: 'กว้าง' },
    ],
    defaultWatermark: 'ข้อมูลลับ',
  
    presetsHeading: 'สูตรสำเร็จรูป',
    presetNames: {
      'archivage-annuel': 'เก็บถาวรประจำปี',
      'envoi-client': 'ส่งให้ลูกค้า',
      'nettoyage-publication': 'ทำความสะอาดก่อนเผยแพร่',
    },
    savedHeading: 'สูตรที่บันทึกไว้',
    savedEmpty: 'ยังไม่มีสูตรที่บันทึกไว้',
    chargerRecette: 'โหลด',
    renommer: 'เปลี่ยนชื่อ',
    renommerValider: 'ยืนยัน',
    supprimer: 'ลบ',
    enregistrer: 'บันทึกสูตรนี้',
    enregistrerSansEtape: 'เพิ่มขั้นตอนอย่างน้อยหนึ่งขั้นตอนก่อนบันทึก',
    exporter: 'ส่งออก (.json)',
    importer: 'นำเข้าสูตร',
    importInvalide: (raison) => `ไฟล์สูตรไม่ถูกต้อง: ${raison}`,
    importReussi: (nom) => `นำเข้าและบันทึกสูตร “${nom}” แล้ว`,
  
    ajouterEtapeHeading: 'ประกอบสูตร',
    etapesVides: 'เพิ่มขั้นตอนแรกจากด้านบน',
    ocrHonesty:
      'การรู้จำข้อความ (OCR) ไม่มีในสายการประมวลผลนี้ เพราะหนักเกินกว่าจะทำซ้ำกับไฟล์หลายสิบไฟล์ โปรดนำภาพสแกนของคุณไปผ่านเครื่องมือ OCR โดยเฉพาะ ก่อนหรือหลังก็ได้',
    monter: 'เลื่อนขึ้น',
    descendre: 'เลื่อนลง',
    retirerEtape: 'นำขั้นตอนนี้ออก',
    regleProtegerDernier: '“ป้องกัน” ต้องเป็นขั้นตอนสุดท้าย เพราะ PDF ที่เข้ารหัสแล้วประมวลผลต่อไม่ได้',
    reglePdfaProteger: 'PDF/A และ “ป้องกัน” ใช้ร่วมกันไม่ได้ เพราะ PDF/A ห้ามการเข้ารหัส',
  
    recetteNomLabel: 'ชื่อสูตร',
    recetteNomPlaceholder: 'เช่น เก็บถาวรประจำปี',
  
    watermarkTextLabel: 'ข้อความของลายน้ำ',
    opacityLabel: 'ความทึบ',
    angleLabel: 'มุม',
    qualityLabel: 'คุณภาพ',
    dpiLabel: 'ความละเอียด',
    passwordLabel: 'รหัสผ่าน',
    confirmLabel: 'ยืนยัน',
    passwordPlaceholder: 'ตั้งรหัสผ่าน',
    confirmPlaceholder: 'ยืนยันรหัสผ่าน',
    passwordMismatch: 'รหัสผ่านไม่ตรงกัน',
    passwordKeptLocal:
      'รหัสผ่านจะไม่ถูกบันทึกหรือส่งออกพร้อมสูตร โปรดป้อนใหม่ทุกครั้งที่เริ่มใช้',
    titreLabel: 'ชื่อเรื่อง',
    auteurLabel: 'ผู้เขียน',
    titrePlaceholder: 'เว้นว่างไว้หากไม่ต้องการแก้ชื่อเรื่อง',
    auteurPlaceholder: 'เว้นว่างไว้หากไม่ต้องการแก้ผู้เขียน',
    sensibiliteLabel: 'ความไว',
  
    motifLabel: 'ชื่อไฟล์ผลลัพธ์',
    motifHint: 'โทเค็นที่ใช้ได้: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `ตัวอย่าง: ${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recette',
  
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelMore: 'เพิ่ม PDF อีก',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    folderButton: 'เลือกทั้งโฟลเดอร์',
    removeAll: 'นำออกทั้งหมด',
    remove: 'นำออก',
    fileCount: (n, size) => `${n} เอกสาร — น้ำหนักรวม ${size}`,
  
    processButton: (n) => `เริ่มใช้สูตรกับ ${n} เอกสาร`,
    cancelButton: 'ยกเลิก',
    busyPreparing: 'กำลังเตรียม…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `เอกสารที่ ${fichier} จาก ${totalFichiers} — ขั้นตอนที่ ${etape} จาก ${totalEtapes} — ${nom}`,
  
    successLabel: (n) => `ประมวลผลแล้ว ${n} เอกสาร`,
    failuresHeading: (n) => `ล้มเหลว ${n} เอกสาร`,
    failureLine: (nom, etape, raison) => `${nom} — ขั้นตอน “${etape}”: ${raison}`,
    noneProcessed: (list) =>
      `ไม่มีเอกสารใดที่ประมวลผลได้: ${list} โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง`,
    genericError: 'การประมวลผลถูกขัดจังหวะ โปรดลองอีกครั้ง',
  
    raisons: {
      encrypted: 'ป้องกันด้วยรหัสผ่าน',
      passwordRequired: 'ต้องใช้รหัสผ่าน',
      encryptFailed: 'เข้ารหัสไม่สำเร็จ',
      blankAll: 'ทุกหน้าถือว่าว่าง',
      renderFailed: 'เรนเดอร์หน้าไม่สำเร็จ',
      invalid: 'ไฟล์ไม่ถูกต้องหรือเสียหาย',
    },
  },
  ja: {
    etapes: {
      compresser: { label: '圧縮', description: 'ページをラスター化して、ドキュメントのサイズを小さくします。' },
      filigrane: { label: '透かし', description: 'すべてのページに、テキストの透かしを適用します。' },
      numeroter: { label: 'ページ番号', description: 'フッターにページ番号を追加します。' },
      pivoter: { label: '回転', description: 'すべてのページを回転します。' },
      proteger: { label: '保護', description: 'ドキュメントを、パスワードを使ってAES-256で暗号化します。' },
      aplatir: { label: 'フラット化', description: 'フォーム項目を固定します。' },
      'niveaux-de-gris': {
        label: 'グレースケール',
        description:
          '各ページを、グレースケールの画像として再構築します（テキストは選択できなくなります）。',
      },
      nettoyer: {
        label: 'クリーンアップ',
        description: 'ドキュメントに埋め込まれた自動アクションとスクリプトを削除します。',
      },
      metadonnees: { label: 'メタデータ', description: 'ドキュメントのタイトルまたは作成者（あるいは両方）を設定します。' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          '長期保存に向けてドキュメントを準備します（ベストエフォートのモードで、準拠は保証されません。よくある質問をご覧ください）。',
      },
      'pages-blanches': {
        label: '白紙ページ',
        description: 'スキャンしたドキュメントから、空白とみなされたページを削除します。',
      },
      redresser: {
        label: '傾き補正',
        description:
          '傾いてスキャンされたページを、テキスト行をもとに補正します（文字認識は使いません）。',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'バランス型' },
      { value: 'maximum', label: '最高' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: '厳格' },
      { value: 'normale', label: '標準' },
      { value: 'large', label: '広め' },
    ],
    defaultWatermark: '社外秘',

    presetsHeading: '用意されたレシピ',
    presetNames: {
      'archivage-annuel': '年次アーカイブ',
      'envoi-client': '顧客への送付',
      'nettoyage-publication': '公開前のクリーンアップ',
    },
    savedHeading: '保存したレシピ',
    savedEmpty: 'レシピは、まだ保存されていません。',
    chargerRecette: '読み込む',
    renommer: '名前を変更',
    renommerValider: '確定',
    supprimer: '削除',
    enregistrer: 'このレシピを保存',
    enregistrerSansEtape: '保存する前に、工程を少なくとも1つ追加してください。',
    exporter: '書き出す（.json）',
    importer: 'レシピを読み込む',
    importInvalide: (raison) => `レシピファイルが無効です：${raison}`,
    importReussi: (nom) => `レシピ「${nom}」を読み込んで保存しました。`,

    ajouterEtapeHeading: 'レシピを組み立てる',
    etapesVides: '上から、最初の工程を追加してください。',
    ocrHonesty:
      '文字認識（OCR）は、チェーンでは利用できません。数十個のファイルに繰り返すには重すぎるためです。スキャンした書類は、前後どちらかで、専用のOCRツールに通してください。',
    monter: '上へ',
    descendre: '下へ',
    retirerEtape: 'この工程を削除',
    regleProtegerDernier: '「保護」は最後の工程にしてください。暗号化されたPDFは、それ以降処理できません。',
    reglePdfaProteger: 'PDF/Aと「保護」は両立しません。PDF/Aは暗号化を禁止しています。',

    recetteNomLabel: 'レシピの名前',
    recetteNomPlaceholder: '例：年次アーカイブ',

    watermarkTextLabel: '透かしのテキスト',
    opacityLabel: '不透明度',
    angleLabel: '角度',
    qualityLabel: '品質',
    dpiLabel: '解像度',
    passwordLabel: 'パスワード',
    confirmLabel: '確認',
    passwordPlaceholder: 'パスワードを決めてください',
    confirmPlaceholder: 'パスワードをもう一度入力',
    passwordMismatch: 'パスワードが一致しません。',
    passwordKeptLocal:
      'パスワードは、レシピと一緒に保存も書き出しもされません。実行のたびに、入力し直してください。',
    titreLabel: 'タイトル',
    auteurLabel: '作成者',
    titrePlaceholder: 'タイトルを変更しない場合は空欄のままにしてください',
    auteurPlaceholder: '作成者を変更しない場合は空欄のままにしてください',
    sensibiliteLabel: '感度',

    motifLabel: '出力ファイル名',
    motifHint: '使えるプレースホルダー：{nom} {n} {date} {chaine}',
    motifPreview: (nom) => `プレビュー：${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recipe',

    dropLabelInitial: 'ここにPDFをドラッグ',
    dropLabelMore: 'PDFを追加',
    dropHint: 'またはクリックしてファイルを選択',
    folderButton: 'フォルダーごと選択',
    removeAll: 'すべて削除',
    remove: '削除',
    fileCount: (n, size) => `${n}件のドキュメント — 合計サイズ ${size}`,

    processButton: (n) => `${n}件のドキュメントにレシピを実行`,
    cancelButton: 'キャンセル',
    busyPreparing: '準備しています…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `${totalFichiers}件中${fichier}件目のドキュメント — ${totalEtapes}工程中${etape}工程目 — ${nom}`,

    successLabel: (n) => `処理済みのドキュメント：${n}件`,
    failuresHeading: (n) => `エラーのあったドキュメント：${n}件`,
    failureLine: (nom, etape, raison) => `${nom} — 工程「${etape}」：${raison}`,
    noneProcessed: (list) =>
      `処理できたドキュメントはありませんでした：${list}。有効なPDFファイルかどうかご確認ください。`,
    genericError: '処理が中断されました。もう一度お試しください。',

    raisons: {
      encrypted: 'パスワードで保護されています',
      passwordRequired: 'パスワードが必要です',
      encryptFailed: '暗号化に失敗しました',
      blankAll: 'すべてのページが白紙と判定されました',
      renderFailed: 'ページの作成中にエラーが発生しました',
      invalid: 'ファイルが無効または破損しています',
    },
  },
  uk: {
    etapes: {
      compresser: { label: 'Стиснути', description: 'Зменшує вагу документа, растеризуючи сторінки.' },
      filigrane: { label: 'Водяний знак', description: 'Застосовує текстовий водяний знак на всіх сторінках.' },
      numeroter: { label: 'Пронумерувати', description: 'Додає нумерацію внизу сторінок.' },
      pivoter: { label: 'Повернути', description: 'Повертає всі сторінки.' },
      proteger: { label: 'Захистити', description: 'Шифрує документ паролем, в AES-256.' },
      aplatir: { label: 'Звести шари', description: 'Фіксує поля форм.' },
      'niveaux-de-gris': {
        label: 'Відтінки сірого',
        description:
          'Перебудовує кожну сторінку як зображення у відтінках сірого (текст перестає бути придатним для виділення).',
      },
      nettoyer: {
        label: 'Очистити',
        description: 'Видаляє автоматичні дії та скрипти, вбудовані в документ.',
      },
      metadonnees: { label: 'Метадані', description: 'Задає заголовок і/або автора документа.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Готує документ до довготривалого архівування (режим максимальних зусиль, без гарантії відповідності: див. поширені запитання).',
      },
      'pages-blanches': {
        label: 'Порожні сторінки',
        description: 'Видаляє сторінки, які вважаються порожніми, із відсканованого документа.',
      },
      redresser: {
        label: 'Вирівняти',
        description:
          'Вирівнює криво відскановані сторінки за рядками тексту (без розпізнавання тексту).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Збалансована' },
      { value: 'maximum', label: 'Максимальна' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Сувора' },
      { value: 'normale', label: 'Нормальна' },
      { value: 'large', label: 'Широка' },
    ],
    defaultWatermark: 'КОНФІДЕНЦІЙНО',

    presetsHeading: 'Готові рецепти',
    presetNames: {
      'archivage-annuel': 'Річне архівування',
      'envoi-client': 'Надсилання клієнтові',
      'nettoyage-publication': 'Очищення перед публікацією',
    },
    savedHeading: 'Збережені рецепти',
    savedEmpty: 'Поки що жодного збереженого рецепта.',
    chargerRecette: 'Завантажити',
    renommer: 'Перейменувати',
    renommerValider: 'Підтвердити',
    supprimer: 'Видалити',
    enregistrer: 'Зберегти цей рецепт',
    enregistrerSansEtape: 'Додайте принаймні один крок перед збереженням.',
    exporter: 'Експортувати (.json)',
    importer: 'Імпортувати рецепт',
    importInvalide: (raison) => `Недійсний файл рецепта: ${raison}`,
    importReussi: (nom) => `Рецепт «${nom}» імпортовано й збережено.`,

    ajouterEtapeHeading: 'Скласти рецепт',
    etapesVides: 'Додайте перший крок вище.',
    ocrHonesty:
      'Розпізнавання тексту (OCR) недоступне в ланцюгу: воно надто важке, щоб повторювати його на десятках файлів. Пропустіть Ваші скани через окремий інструмент OCR, до або після.',
    monter: 'Вгору',
    descendre: 'Вниз',
    retirerEtape: 'Видалити цей крок',
    regleProtegerDernier: '«Захистити» має бути останнім кроком: зашифрований PDF уже не можна обробляти.',
    reglePdfaProteger: 'PDF/A і «захистити» несумісні: PDF/A забороняє шифрування.',

    recetteNomLabel: 'Назва рецепта',
    recetteNomPlaceholder: 'напр. Річне архівування',

    watermarkTextLabel: 'Текст водяного знака',
    opacityLabel: 'Прозорість',
    angleLabel: 'Кут',
    qualityLabel: 'Якість',
    dpiLabel: 'Роздільна здатність',
    passwordLabel: 'Пароль',
    confirmLabel: 'Підтвердження',
    passwordPlaceholder: 'Оберіть пароль',
    confirmPlaceholder: 'Підтвердіть пароль',
    passwordMismatch: 'Паролі не збігаються.',
    passwordKeptLocal:
      'Пароль ніколи не зберігається й не експортується разом із рецептом: вводьте його заново під час кожного запуску.',
    titreLabel: 'Заголовок',
    auteurLabel: 'Автор',
    titrePlaceholder: 'Залиште порожнім, щоб не змінювати заголовок',
    auteurPlaceholder: 'Залиште порожнім, щоб не змінювати автора',
    sensibiliteLabel: 'Чутливість',

    motifLabel: 'Імʼя на виході',
    motifHint: 'Доступні мітки: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Попередній перегляд: ${nom}`,
    motifPlaceholderNom: 'dokument',
    motifPlaceholderChaine: 'retsept',

    dropLabelInitial: 'Перетягніть сюди Ваші PDF',
    dropLabelMore: 'Додати ще PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    folderButton: 'Вибрати цілу папку',
    removeAll: 'Видалити все',
    remove: 'Видалити',
    fileCount: (n, size) => `${n} ${formaUk(n, 'документ', 'документи', 'документів')} — загальна вага ${size}`,

    processButton: (n) => `Виконати рецепт на ${n} ${formaUk(n, 'документі', 'документах', 'документах')}`,
    cancelButton: 'Скасувати',
    busyPreparing: 'Підготовка…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Документ ${fichier} із ${totalFichiers}, крок ${etape} із ${totalEtapes}: ${nom}`,

    successLabel: (n) => `Оброблено документів: ${n}`,
    failuresHeading: (n) => `Документів із помилкою: ${n}`,
    failureLine: (nom, etape, raison) => `${nom}, крок «${etape}»: ${raison}`,
    noneProcessed: (list) =>
      `Жоден документ не вдалося обробити: ${list}. Перевірте, чи це дійсні PDF-файли.`,
    genericError: 'Обробку перервано. Спробуйте ще раз.',

    raisons: {
      encrypted: 'захищено паролем',
      passwordRequired: 'потрібен пароль',
      encryptFailed: 'збій шифрування',
      blankAll: 'усі сторінки вважаються порожніми',
      renderFailed: 'помилка створення сторінки',
      invalid: 'недійсний або пошкоджений файл',
    },
  },
  ko: {
    etapes: {
      compresser: { label: '압축', description: '페이지를 래스터화하여 문서 용량을 줄입니다.' },
      filigrane: { label: '워터마크', description: '모든 페이지에 텍스트 워터마크를 넣습니다.' },
      numeroter: { label: '번호 매기기', description: '하단에 페이지 번호를 추가합니다.' },
      pivoter: { label: '회전', description: '모든 페이지를 회전합니다.' },
      proteger: { label: '보호', description: '비밀번호로 문서를 AES-256 암호화합니다.' },
      aplatir: { label: '평면화', description: '양식 필드를 고정합니다.' },
      'niveaux-de-gris': {
        label: '회색조',
        description:
          '각 페이지를 회색조 이미지로 다시 만듭니다(텍스트를 더 이상 선택할 수 없게 됩니다).',
      },
      nettoyer: {
        label: '정리',
        description: '문서에 포함된 자동 실행 동작과 스크립트를 제거합니다.',
      },
      metadonnees: { label: '메타데이터', description: '문서의 제목 및/또는 작성자를 지정합니다.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          '문서를 장기 보관용으로 준비합니다(최선 노력 방식이며 준수를 보장하지 않습니다. 자주 묻는 질문을 참고하세요).',
      },
      'pages-blanches': {
        label: '빈 페이지',
        description: '스캔한 문서에서 비어 있다고 판단된 페이지를 제거합니다.',
      },
      redresser: {
        label: '방향 바로잡기',
        description:
          '텍스트 줄을 바탕으로 비뚤게 스캔된 페이지를 바로잡습니다(텍스트 인식은 사용하지 않습니다).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: '균형' },
      { value: 'maximum', label: '최고' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: '엄격' },
      { value: 'normale', label: '보통' },
      { value: 'large', label: '넓음' },
    ],
    defaultWatermark: '대외비',

    presetsHeading: '준비된 레시피',
    presetNames: {
      'archivage-annuel': '연간 보관',
      'envoi-client': '고객에게 보내기',
      'nettoyage-publication': '게시 전 정리',
    },
    savedHeading: '저장된 레시피',
    savedEmpty: '아직 저장된 레시피가 없습니다.',
    chargerRecette: '불러오기',
    renommer: '이름 바꾸기',
    renommerValider: '확인',
    supprimer: '삭제',
    enregistrer: '이 레시피 저장',
    enregistrerSansEtape: '저장하기 전에 단계를 하나 이상 추가하세요.',
    exporter: '내보내기(.json)',
    importer: '레시피 가져오기',
    importInvalide: (raison) => `레시피 파일이 올바르지 않습니다: ${raison}`,
    importReussi: (nom) => `레시피 「${nom}」을(를) 가져와서 저장했습니다.`,

    ajouterEtapeHeading: '레시피 구성',
    etapesVides: '위에서 첫 번째 단계를 추가하세요.',
    ocrHonesty:
      '텍스트 인식(OCR)은 체인에서 사용할 수 없습니다. 수십 개의 파일에 반복하기에는 너무 무겁습니다. 스캔한 문서는 앞이나 뒤에서 별도의 OCR 도구로 처리하세요.',
    monter: '위로 이동',
    descendre: '아래로 이동',
    retirerEtape: '이 단계 제거',
    regleProtegerDernier: '「보호」는 마지막 단계여야 합니다. 암호화된 PDF는 더 이상 처리할 수 없습니다.',
    reglePdfaProteger: 'PDF/A와 「보호」는 함께 쓸 수 없습니다. PDF/A는 암호화를 금지합니다.',

    recetteNomLabel: '레시피 이름',
    recetteNomPlaceholder: '예: 연간 보관',

    watermarkTextLabel: '워터마크 텍스트',
    opacityLabel: '불투명도',
    angleLabel: '각도',
    qualityLabel: '화질',
    dpiLabel: '해상도',
    passwordLabel: '비밀번호',
    confirmLabel: '확인',
    passwordPlaceholder: '비밀번호를 정하세요',
    confirmPlaceholder: '비밀번호를 다시 입력하세요',
    passwordMismatch: '비밀번호가 일치하지 않습니다.',
    passwordKeptLocal:
      '비밀번호는 레시피와 함께 저장되거나 내보내지지 않습니다. 실행할 때마다 다시 입력해 주세요.',
    titreLabel: '제목',
    auteurLabel: '작성자',
    titrePlaceholder: '제목을 바꾸지 않으려면 비워 두세요',
    auteurPlaceholder: '작성자를 바꾸지 않으려면 비워 두세요',
    sensibiliteLabel: '민감도',

    motifLabel: '출력 파일 이름',
    motifHint: '사용할 수 있는 표시자: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `미리보기: ${nom}`,
    motifPlaceholderNom: '문서',
    motifPlaceholderChaine: '레시피',

    dropLabelInitial: 'PDF를 여기에 끌어다 놓으세요',
    dropLabelMore: 'PDF 더 추가',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    folderButton: '폴더 전체 선택',
    removeAll: '모두 제거',
    remove: '제거',
    fileCount: (n, size) => `문서 ${n}개 — 총 용량 ${size}`,

    processButton: (n) => `문서 ${n}개에 레시피 실행`,
    cancelButton: '취소',
    busyPreparing: '준비하는 중…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `문서 ${totalFichiers}개 중 ${fichier}번째 — ${totalEtapes}단계 중 ${etape}단계 — ${nom}`,

    successLabel: (n) => `처리된 문서 ${n}개`,
    failuresHeading: (n) => `오류가 난 문서 ${n}개`,
    failureLine: (nom, etape, raison) => `${nom} — 「${etape}」 단계: ${raison}`,
    noneProcessed: (list) =>
      `처리할 수 있는 문서가 없습니다: ${list}. 올바른 PDF 파일인지 확인해 주세요.`,
    genericError: '처리가 중단되었습니다. 다시 시도해 주세요.',

    raisons: {
      encrypted: '비밀번호로 보호됨',
      passwordRequired: '비밀번호 필요',
      encryptFailed: '암호화 실패',
      blankAll: '모든 페이지가 비어 있는 것으로 판단됨',
      renderFailed: '페이지를 만드는 중 오류 발생',
      invalid: '유효하지 않거나 손상된 파일',
    },
  },
  ru: {
    etapes: {
      compresser: {
        label: 'Сжать',
        description: 'Уменьшает вес документа, преобразуя страницы в растровые изображения.',
      },
      filigrane: {
        label: 'Водяной знак',
        description: 'Наносит текстовый водяной знак на все страницы.',
      },
      numeroter: {
        label: 'Нумеровать',
        description: 'Добавляет нумерацию внизу страницы.',
      },
      pivoter: {
        label: 'Повернуть',
        description: 'Поворачивает все страницы.',
      },
      proteger: {
        label: 'Защитить',
        description: 'Шифрует документ паролем по стандарту AES-256.',
      },
      aplatir: {
        label: 'Свести слои',
        description: 'Фиксирует поля формы.',
      },
      'niveaux-de-gris': {
        label: 'Оттенки серого',
        description:
          'Пересобирает каждую страницу как изображение в оттенках серого (текст при этом перестаёт выделяться).',
      },
      nettoyer: {
        label: 'Очистить',
        description: 'Удаляет автоматические действия и скрипты, встроенные в документ.',
      },
      metadonnees: {
        label: 'Метаданные',
        description: 'Задаёт название и/или автора документа.',
      },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Готовит документ к долгосрочному хранению (по возможности, без гарантии соответствия — см. раздел вопросов и ответов).',
      },
      'pages-blanches': {
        label: 'Пустые страницы',
        description: 'Удаляет страницы, признанные пустыми, из отсканированного документа.',
      },
      redresser: {
        label: 'Выровнять',
        description:
          'Возвращает в правильное положение криво отсканированные страницы по строкам их текста (без распознавания текста).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Сбалансированное' },
      { value: 'maximum', label: 'Максимальное' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Строгая' },
      { value: 'normale', label: 'Обычная' },
      { value: 'large', label: 'Мягкая' },
    ],
    defaultWatermark: 'КОНФИДЕНЦИАЛЬНО',

    presetsHeading: 'Готовые рецепты',
    presetNames: {
      'archivage-annuel': 'Годовое архивирование',
      'envoi-client': 'Отправка клиенту',
      'nettoyage-publication': 'Очистка перед публикацией',
    },
    savedHeading: 'Сохранённые рецепты',
    savedEmpty: 'Пока нет ни одного сохранённого рецепта.',
    chargerRecette: 'Загрузить',
    renommer: 'Переименовать',
    renommerValider: 'Подтвердить',
    supprimer: 'Удалить',
    enregistrer: 'Сохранить этот рецепт',
    enregistrerSansEtape: 'Добавьте хотя бы один шаг перед сохранением.',
    exporter: 'Экспортировать (.json)',
    importer: 'Импортировать рецепт',
    importInvalide: (raison) => `Недопустимый файл рецепта: ${raison}`,
    importReussi: (nom) => `Рецепт «${nom}» импортирован и сохранён.`,

    ajouterEtapeHeading: 'Составить рецепт',
    etapesVides: 'Добавьте первый шаг выше.',
    ocrHonesty:
      'Распознавание текста (OCR) в цепочку не включено: оно слишком тяжёлое, чтобы повторять его на десятках файлов. Пропускайте сканы через отдельный инструмент OCR — до или после.',
    monter: 'Поднять',
    descendre: 'Опустить',
    retirerEtape: 'Убрать этот шаг',
    regleProtegerDernier: '«Защитить» должно быть последним шагом: зашифрованный PDF больше не обрабатывается.',
    reglePdfaProteger: 'PDF/A и «защитить» несовместимы: PDF/A запрещает шифрование.',

    recetteNomLabel: 'Название рецепта',
    recetteNomPlaceholder: 'напр. Годовое архивирование',

    watermarkTextLabel: 'Текст водяного знака',
    opacityLabel: 'Непрозрачность',
    angleLabel: 'Угол',
    qualityLabel: 'Качество',
    dpiLabel: 'Разрешение',
    passwordLabel: 'Пароль',
    confirmLabel: 'Подтверждение',
    passwordPlaceholder: 'Придумайте пароль',
    confirmPlaceholder: 'Подтвердите пароль',
    passwordMismatch: 'Пароли не совпадают.',
    passwordKeptLocal:
      'Пароль никогда не сохраняется и не экспортируется вместе с рецептом: вводите его заново при каждом запуске.',
    titreLabel: 'Название',
    auteurLabel: 'Автор',
    titrePlaceholder: 'Оставьте пустым, чтобы не менять название',
    auteurPlaceholder: 'Оставьте пустым, чтобы не менять автора',
    sensibiliteLabel: 'Чувствительность',

    motifLabel: 'Имя результата',
    motifHint: 'Доступные метки: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Предварительный вид: ${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recette',

    dropLabelInitial: 'Перетащите сюда ваши PDF',
    dropLabelMore: 'Добавить ещё PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    folderButton: 'Выбрать папку целиком',
    removeAll: 'Убрать все',
    remove: 'Убрать',
    fileCount: (n, size) => `${n} ${formaRu(n, 'документ', 'документа', 'документов')} — общий вес ${size}`,

    processButton: (n) => `Запустить рецепт для документов: ${n}`,
    cancelButton: 'Отмена',
    busyPreparing: 'Подготовка…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Документ ${fichier} из ${totalFichiers} — шаг ${etape} из ${totalEtapes} — ${nom}`,

    successLabel: (n) => `Обработано документов: ${n}`,
    failuresHeading: (n) => `Документов с ошибкой: ${n}`,
    failureLine: (nom, etape, raison) => `${nom} — шаг «${etape}»: ${raison}`,
    noneProcessed: (list) =>
      `Ни один документ не удалось обработать: ${list}. Убедитесь, что это действительно исправные PDF.`,
    genericError: 'Обработка была прервана. Повторите попытку.',

    raisons: {
      encrypted: 'защищён паролем',
      passwordRequired: 'требуется пароль',
      encryptFailed: 'сбой шифрования',
      blankAll: 'все страницы признаны пустыми',
      renderFailed: 'сбой отрисовки страницы',
      invalid: 'файл недопустим или повреждён',
    },
  },
  zh: {
    etapes: {
      compresser: {
        label: '压缩',
        description: '通过将页面栅格化，减小文档的体积。',
      },
      filigrane: {
        label: '水印',
        description: '在所有页面上添加文字水印。',
      },
      numeroter: {
        label: '页码',
        description: '在页面底部添加页码。',
      },
      pivoter: {
        label: '旋转',
        description: '旋转所有页面。',
      },
      proteger: {
        label: '密码保护',
        description: '用密码以 AES-256 加密文档。',
      },
      aplatir: {
        label: '拼合',
        description: '固定表单字段。',
      },
      'niveaux-de-gris': {
        label: '灰度',
        description:
          '将每一页重建为灰度图像（此后文字将不能再被选中）。',
      },
      nettoyer: {
        label: '清理',
        description: '移除文档中内嵌的自动操作和脚本。',
      },
      metadonnees: {
        label: '元数据',
        description: '设定文档的标题和/或作者。',
      },
      'pdf-a': {
        label: 'PDF/A',
        description:
          '为长期归档准备文档（尽力而为的模式，不保证合规——详见常见问题）。',
      },
      'pages-blanches': {
        label: '空白页',
        description: '删除扫描文档中被判定为空白的页面。',
      },
      redresser: {
        label: '校正',
        description:
          '根据文字行，把扫描歪斜的页面摆正（无需文字识别）。',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: '均衡' },
      { value: 'maximum', label: '最高' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: '严格' },
      { value: 'normale', label: '标准' },
      { value: 'large', label: '宽松' },
    ],
    defaultWatermark: '机密',
  
    presetsHeading: '现成的配方',
    presetNames: {
      'archivage-annuel': '年度归档',
      'envoi-client': '发送给客户',
      'nettoyage-publication': '发布前清理',
    },
    savedHeading: '已保存的配方',
    savedEmpty: '目前还没有保存任何配方。',
    chargerRecette: '载入',
    renommer: '重命名',
    renommerValider: '确定',
    supprimer: '删除',
    enregistrer: '保存此配方',
    enregistrerSansEtape: '保存之前，请至少添加一个步骤。',
    exporter: '导出（.json）',
    importer: '导入配方',
    importInvalide: (raison) => `配方文件无效：${raison}`,
    importReussi: (nom) => `配方“${nom}”已导入并保存。`,
  
    ajouterEtapeHeading: '组合配方',
    etapesVides: '请在上方添加第一个步骤。',
    ocrHonesty:
      '处理流程中不提供文字识别（OCR）：它太耗资源，不适合在几十个文件上重复运行。请先或之后，把您的扫描件交给专门的 OCR 工具处理。',
    monter: '上移',
    descendre: '下移',
    retirerEtape: '移除此步骤',
    regleProtegerDernier: '“密码保护”必须是最后一步：加密后的 PDF 无法再继续处理。',
    reglePdfaProteger: 'PDF/A 与“密码保护”互不兼容：PDF/A 禁止加密。',
  
    recetteNomLabel: '配方名称',
    recetteNomPlaceholder: '例如：年度归档',
  
    watermarkTextLabel: '水印文字',
    opacityLabel: '不透明度',
    angleLabel: '角度',
    qualityLabel: '质量',
    dpiLabel: '分辨率',
    passwordLabel: '密码',
    confirmLabel: '确认密码',
    passwordPlaceholder: '请设置一个密码',
    confirmPlaceholder: '请再次输入密码',
    passwordMismatch: '两次输入的密码不一致。',
    passwordKeptLocal:
      '密码不会随配方一起保存或导出：每次运行时，请重新输入。',
    titreLabel: '标题',
    auteurLabel: '作者',
    titrePlaceholder: '留空则不改动标题',
    auteurPlaceholder: '留空则不改动作者',
    sensibiliteLabel: '灵敏度',
  
    motifLabel: '输出文件名',
    motifHint: '可用的占位符：{nom} {n} {date} {chaine}',
    motifPreview: (nom) => `预览：${nom}`,
    motifPlaceholderNom: '文档',
    motifPlaceholderChaine: '配方',
  
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelMore: '添加更多 PDF',
    dropHint: '或点击浏览您的文件',
    folderButton: '选择整个文件夹',
    removeAll: '全部移除',
    remove: '移除',
    fileCount: (n, size) => `${n} 个文档——总大小 ${size}`,
  
    processButton: (n) => `对 ${n} 个文档运行配方`,
    cancelButton: '取消',
    busyPreparing: '正在准备…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `第 ${fichier} 个文档，共 ${totalFichiers} 个——第 ${etape} 步，共 ${totalEtapes} 步——${nom}`,
  
    successLabel: (n) => `已处理 ${n} 个文档`,
    failuresHeading: (n) => `${n} 个文档处理失败`,
    failureLine: (nom, etape, raison) => `${nom}——步骤“${etape}”：${raison}`,
    noneProcessed: (list) =>
      `没有任何文档被成功处理：${list}。请确认它们是有效的 PDF。`,
    genericError: '处理已中断。请重试。',
  
    raisons: {
      encrypted: '受密码保护',
      passwordRequired: '需要密码',
      encryptFailed: '加密失败',
      blankAll: '所有页面都被判定为空白',
      renderFailed: '页面渲染失败',
      invalid: '文件无效或已损坏',
    },
  },
  pl: {
    etapes: {
      compresser: { label: 'Skompresuj', description: 'Zmniejsza wagę dokumentu, rasteryzując strony.' },
      filigrane: { label: 'Znak wodny', description: 'Nakłada tekstowy znak wodny na wszystkie strony.' },
      numeroter: { label: 'Numeruj', description: 'Dodaje numerację w stopce.' },
      pivoter: { label: 'Obróć', description: 'Obraca wszystkie strony.' },
      proteger: { label: 'Zabezpiecz', description: 'Szyfruje dokument hasłem, w standardzie AES-256.' },
      aplatir: { label: 'Spłaszcz', description: 'Utrwala pola formularza.' },
      'niveaux-de-gris': {
        label: 'Odcienie szarości',
        description:
          'Odtwarza każdą stronę jako obraz w odcieniach szarości (tekst przestaje być zaznaczalny).',
      },
      nettoyer: {
        label: 'Wyczyść',
        description: 'Usuwa automatyczne akcje i skrypty osadzone w dokumencie.',
      },
      metadonnees: { label: 'Metadane', description: 'Ustawia tytuł i/lub autora dokumentu.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Przygotowuje dokument do długoterminowej archiwizacji (tryb najlepszego wysiłku, bez gwarancji zgodności — zobacz najczęstsze pytania).',
      },
      'pages-blanches': {
        label: 'Puste strony',
        description: 'Usuwa strony uznane za puste w zeskanowanym dokumencie.',
      },
      redresser: {
        label: 'Wyprostuj',
        description:
          'Prostuje przekrzywione zeskanowane strony na podstawie linii tekstu (bez rozpoznawania tekstu).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Zrównoważona' },
      { value: 'maximum', label: 'Maksymalna' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Ścisła' },
      { value: 'normale', label: 'Normalna' },
      { value: 'large', label: 'Szeroka' },
    ],
    defaultWatermark: 'POUFNE',

    presetsHeading: 'Gotowe przepisy',
    presetNames: {
      'archivage-annuel': 'Archiwizacja roczna',
      'envoi-client': 'Wysyłka do klienta',
      'nettoyage-publication': 'Czyszczenie przed publikacją',
    },
    savedHeading: 'Zapisane przepisy',
    savedEmpty: 'Na razie brak zapisanych przepisów.',
    chargerRecette: 'Wczytaj',
    renommer: 'Zmień nazwę',
    renommerValider: 'Potwierdź',
    supprimer: 'Usuń',
    enregistrer: 'Zapisz ten przepis',
    enregistrerSansEtape: 'Dodaj przynajmniej jeden krok przed zapisaniem.',
    exporter: 'Eksportuj (.json)',
    importer: 'Zaimportuj przepis',
    importInvalide: (raison) => `Nieprawidłowy plik przepisu: ${raison}`,
    importReussi: (nom) => `Przepis „${nom}” zaimportowany i zapisany.`,

    ajouterEtapeHeading: 'Zbuduj przepis',
    etapesVides: 'Dodaj pierwszy krok powyżej.',
    ocrHonesty:
      'Rozpoznawanie tekstu (OCR) nie jest dostępne w łańcuchu: jest zbyt obciążające, by powtarzać je dla dziesiątek plików. Przepuść swoje skany przez dedykowane narzędzie OCR, przed lub po.',
    monter: 'W górę',
    descendre: 'W dół',
    retirerEtape: 'Usuń ten krok',
    regleProtegerDernier: '„Zabezpiecz” musi być ostatnim krokiem: zaszyfrowanego pliku PDF nie da się już przetwarzać.',
    reglePdfaProteger: 'PDF/A i „zabezpiecz” są niekompatybilne: PDF/A zabrania szyfrowania.',

    recetteNomLabel: 'Nazwa przepisu',
    recetteNomPlaceholder: 'np. Archiwizacja roczna',

    watermarkTextLabel: 'Tekst znaku wodnego',
    opacityLabel: 'Przezroczystość',
    angleLabel: 'Kąt',
    qualityLabel: 'Jakość',
    dpiLabel: 'Rozdzielczość',
    passwordLabel: 'Hasło',
    confirmLabel: 'Potwierdzenie',
    passwordPlaceholder: 'Wybierz hasło',
    confirmPlaceholder: 'Potwierdź hasło',
    passwordMismatch: 'Hasła się nie zgadzają.',
    passwordKeptLocal:
      'Hasło nigdy nie jest zapisywane ani eksportowane wraz z przepisem: wpisuj je ponownie przy każdym uruchomieniu.',
    titreLabel: 'Tytuł',
    auteurLabel: 'Autor',
    titrePlaceholder: 'Zostaw puste, aby nie zmieniać tytułu',
    auteurPlaceholder: 'Zostaw puste, aby nie zmieniać autora',
    sensibiliteLabel: 'Czułość',

    motifLabel: 'Nazwa wyjściowa',
    motifHint: 'Dostępne znaczniki: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Podgląd: ${nom}`,
    motifPlaceholderNom: 'dokument',
    motifPlaceholderChaine: 'przepis',

    dropLabelInitial: 'Przeciągnij tutaj swoje pliki PDF',
    dropLabelMore: 'Dodaj więcej plików PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    folderButton: 'Wybierz cały folder',
    removeAll: 'Usuń wszystko',
    remove: 'Usuń',
    fileCount: (n, size) => `${n} ${n === 1 ? 'dokument' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dokumenty' : 'dokumentów'} — łączna waga ${size}`,

    processButton: (n) => `Uruchom przepis na ${n} ${n === 1 ? 'dokumencie' : 'dokumentach'}`,
    cancelButton: 'Anuluj',
    busyPreparing: 'Przygotowywanie…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Dokument ${fichier} z ${totalFichiers} — krok ${etape} z ${totalEtapes} — ${nom}`,

    successLabel: (n) => (n === 1 ? `${n} przetworzony dokument` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} przetworzone dokumenty` : `${n} przetworzonych dokumentów`),
    failuresHeading: (n) => (n === 1 ? `${n} dokument z błędem` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} dokumenty z błędem` : `${n} dokumentów z błędem`),
    failureLine: (nom, etape, raison) => `${nom} — krok „${etape}”: ${raison}`,
    noneProcessed: (list) =>
      `Żaden dokument nie mógł zostać przetworzony: ${list}. Sprawdź, czy to prawidłowe pliki PDF.`,
    genericError: 'Przetwarzanie zostało przerwane. Spróbuj ponownie.',

    raisons: {
      encrypted: 'zabezpieczony hasłem',
      passwordRequired: 'wymagane hasło',
      encryptFailed: 'błąd szyfrowania',
      blankAll: 'wszystkie strony uznane za puste',
      renderFailed: 'błąd podczas renderowania strony',
      invalid: 'plik nieprawidłowy lub uszkodzony',
    },
  },
  tr: {
    etapes: {
      compresser: { label: 'Sıkıştır', description: 'Sayfaları görüntüye dönüştürerek belgenin boyutunu küçültür.' },
      filigrane: { label: 'Filigran', description: 'Tüm sayfalara bir metin filigranı uygular.' },
      numeroter: { label: 'Numaralandır', description: 'Alt bilgiye sayfa numarası ekler.' },
      pivoter: { label: 'Döndür', description: 'Tüm sayfaları döndürür.' },
      proteger: { label: 'Koru', description: 'Belgeyi bir parolayla, AES-256 ile şifreler.' },
      aplatir: { label: 'Düzleştir', description: 'Form alanlarını sabitler.' },
      'niveaux-de-gris': {
        label: 'Gri tonlama',
        description:
          'Her sayfayı gri tonlamalı bir görüntü olarak yeniden oluşturur (metin artık seçilemez).',
      },
      nettoyer: {
        label: 'Temizle',
        description: 'Belgeye gömülü otomatik eylemleri ve betikleri kaldırır.',
      },
      metadonnees: { label: 'Meta veriler', description: 'Belgenin başlığını ve/veya yazarını belirler.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Belgeyi uzun vadeli arşivleme için hazırlar (en iyi çaba modu, uygunluk garantisi yoktur — sık sorulan sorulara bakın).',
      },
      'pages-blanches': {
        label: 'Boş sayfalar',
        description: 'Taranmış bir belgede boş sayılan sayfaları kaldırır.',
      },
      redresser: {
        label: 'Düzelt',
        description:
          'Metin satırlarına dayanarak eğri taranmış sayfaları düzeltir (metin tanıma olmadan).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Dengeli' },
      { value: 'maximum', label: 'Azami' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Katı' },
      { value: 'normale', label: 'Normal' },
      { value: 'large', label: 'Geniş' },
    ],
    defaultWatermark: 'GİZLİ',

    presetsHeading: 'Hazır tarifler',
    presetNames: {
      'archivage-annuel': 'Yıllık arşivleme',
      'envoi-client': 'Müşteriye gönderim',
      'nettoyage-publication': 'Yayınlamadan önce temizlik',
    },
    savedHeading: 'Kaydedilen tarifler',
    savedEmpty: 'Şu anda kaydedilmiş tarif yok.',
    chargerRecette: 'Yükle',
    renommer: 'Yeniden adlandır',
    renommerValider: 'Onayla',
    supprimer: 'Sil',
    enregistrer: 'Bu tarifi kaydet',
    enregistrerSansEtape: 'Kaydetmeden önce en az bir adım ekleyin.',
    exporter: 'Dışa aktar (.json)',
    importer: 'Bir tarif içe aktar',
    importInvalide: (raison) => `Geçersiz tarif dosyası: ${raison}`,
    importReussi: (nom) => `«${nom}» tarifi içe aktarıldı ve kaydedildi.`,

    ajouterEtapeHeading: 'Tarifi oluştur',
    etapesVides: 'Yukarıdan ilk adımı ekleyin.',
    ocrHonesty:
      'Metin tanıma (OCR) zincirde kullanılamaz: düzinelerce dosyada tekrarlamak için fazla ağırdır. Taramalarınızı önce veya sonra özel OCR aracından geçirin.',
    monter: 'Yukarı taşı',
    descendre: 'Aşağı taşı',
    retirerEtape: 'Bu adımı kaldır',
    regleProtegerDernier: '«Koru» son adım olmalıdır: şifrelenmiş bir PDF artık işlenemez.',
    reglePdfaProteger: 'PDF/A ile «koru» uyumsuzdur: PDF/A şifrelemeyi yasaklar.',

    recetteNomLabel: 'Tarif adı',
    recetteNomPlaceholder: 'örn. Yıllık arşivleme',

    watermarkTextLabel: 'Filigran metni',
    opacityLabel: 'Opaklık',
    angleLabel: 'Açı',
    qualityLabel: 'Kalite',
    dpiLabel: 'Çözünürlük',
    passwordLabel: 'Parola',
    confirmLabel: 'Onay',
    passwordPlaceholder: 'Bir parola seçin',
    confirmPlaceholder: 'Parolayı onaylayın',
    passwordMismatch: 'Parolalar eşleşmiyor.',
    passwordKeptLocal:
      'Parola tarifle birlikte hiçbir zaman kaydedilmez veya dışa aktarılmaz: her çalıştırmada yeniden girin.',
    titreLabel: 'Başlık',
    auteurLabel: 'Yazar',
    titrePlaceholder: 'Başlığı değiştirmemek için boş bırakın',
    auteurPlaceholder: 'Yazarı değiştirmemek için boş bırakın',
    sensibiliteLabel: 'Duyarlılık',

    motifLabel: 'Çıktı adı',
    motifHint: 'Kullanılabilir yer tutucular: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Önizleme: ${nom}`,
    motifPlaceholderNom: 'belge',
    motifPlaceholderChaine: 'tarif',

    dropLabelInitial: 'PDF’lerinizi buraya sürükleyin',
    dropLabelMore: 'Daha fazla PDF ekle',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    folderButton: 'Bütün bir klasör seç',
    removeAll: 'Tümünü kaldır',
    remove: 'Kaldır',
    fileCount: (n, size) => `${n} belge — toplam boyut ${size}`,

    processButton: (n) => `Tarifi ${n} belgede çalıştır`,
    cancelButton: 'İptal et',
    busyPreparing: 'Hazırlanıyor…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `${totalFichiers} belgeden ${fichier}. — ${totalEtapes} adımdan ${etape}. — ${nom}`,

    successLabel: (n) => `${n} belge işlendi`,
    failuresHeading: (n) => `${n} belgede hata`,
    failureLine: (nom, etape, raison) => `${nom} — «${etape}» adımı: ${raison}`,
    noneProcessed: (list) =>
      `Hiçbir belge işlenemedi: ${list}. Geçerli PDF dosyaları olduğundan emin olun.`,
    genericError: 'İşlem durduruldu. Lütfen tekrar deneyin.',

    raisons: {
      encrypted: 'parola korumalı',
      passwordRequired: 'parola gerekli',
      encryptFailed: 'şifreleme başarısız',
      blankAll: 'tüm sayfalar boş sayıldı',
      renderFailed: 'sayfa oluşturulurken hata',
      invalid: 'geçersiz veya bozuk dosya',
    },
  },
  id: {
    etapes: {
      compresser: { label: 'Kompresi', description: 'Mengurangi ukuran dokumen dengan merasterisasi halaman.' },
      filigrane: { label: 'Tanda air', description: 'Menerapkan tanda air teks pada semua halaman.' },
      numeroter: { label: 'Nomori', description: 'Menambahkan penomoran di bagian bawah halaman.' },
      pivoter: { label: 'Putar', description: 'Memutar semua halaman.' },
      proteger: { label: 'Lindungi', description: 'Mengenkripsi dokumen dengan kata sandi, dalam AES-256.' },
      aplatir: { label: 'Ratakan', description: 'Membekukan kolom formulir.' },
      'niveaux-de-gris': {
        label: 'Skala abu-abu',
        description:
          'Membangun ulang setiap halaman sebagai gambar dalam skala abu-abu (teks tidak lagi dapat dipilih).',
      },
      nettoyer: {
        label: 'Bersihkan',
        description: 'Menghapus tindakan otomatis dan skrip yang tertanam dalam dokumen.',
      },
      metadonnees: { label: 'Metadata', description: 'Menentukan judul dan/atau penulis dokumen.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Menyiapkan dokumen untuk pengarsipan jangka panjang (mode upaya terbaik, tanpa jaminan kesesuaian — lihat pertanyaan yang sering diajukan).',
      },
      'pages-blanches': {
        label: 'Halaman kosong',
        description: 'Menghapus halaman yang dianggap kosong dari dokumen hasil pindai.',
      },
      redresser: {
        label: 'Luruskan',
        description:
          'Meluruskan halaman hasil pindai yang miring, berdasarkan baris teks (tanpa pengenalan teks).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Seimbang' },
      { value: 'maximum', label: 'Maksimum' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Ketat' },
      { value: 'normale', label: 'Normal' },
      { value: 'large', label: 'Luas' },
    ],
    defaultWatermark: 'RAHASIA',

    presetsHeading: 'Resep siap pakai',
    presetNames: {
      'archivage-annuel': 'Pengarsipan tahunan',
      'envoi-client': 'Pengiriman ke klien',
      'nettoyage-publication': 'Pembersihan sebelum publikasi',
    },
    savedHeading: 'Resep tersimpan',
    savedEmpty: 'Belum ada resep yang disimpan.',
    chargerRecette: 'Muat',
    renommer: 'Ganti nama',
    renommerValider: 'Konfirmasi',
    supprimer: 'Hapus',
    enregistrer: 'Simpan resep ini',
    enregistrerSansEtape: 'Tambahkan setidaknya satu langkah sebelum menyimpan.',
    exporter: 'Ekspor (.json)',
    importer: 'Impor resep',
    importInvalide: (raison) => `Berkas resep tidak valid: ${raison}`,
    importReussi: (nom) => `Resep «${nom}» diimpor dan disimpan.`,

    ajouterEtapeHeading: 'Susun resep',
    etapesVides: 'Tambahkan langkah pertama di atas.',
    ocrHonesty:
      'Pengenalan teks (OCR) tidak tersedia dalam rantai: terlalu berat untuk diulang pada puluhan berkas. Jalankan hasil pindai Anda melalui alat OCR khusus, sebelum atau sesudahnya.',
    monter: 'Naikkan',
    descendre: 'Turunkan',
    retirerEtape: 'Hapus langkah ini',
    regleProtegerDernier: '«Lindungi» harus menjadi langkah terakhir: PDF yang terenkripsi tidak dapat diproses lagi.',
    reglePdfaProteger: 'PDF/A dan «lindungi» tidak kompatibel: PDF/A melarang enkripsi.',

    recetteNomLabel: 'Nama resep',
    recetteNomPlaceholder: 'mis. Pengarsipan tahunan',

    watermarkTextLabel: 'Teks tanda air',
    opacityLabel: 'Opasitas',
    angleLabel: 'Sudut',
    qualityLabel: 'Kualitas',
    dpiLabel: 'Resolusi',
    passwordLabel: 'Kata sandi',
    confirmLabel: 'Konfirmasi',
    passwordPlaceholder: 'Pilih kata sandi',
    confirmPlaceholder: 'Konfirmasi kata sandi',
    passwordMismatch: 'Kata sandi tidak cocok.',
    passwordKeptLocal:
      'Kata sandi tidak pernah disimpan maupun diekspor bersama resep: masukkan kembali setiap kali dijalankan.',
    titreLabel: 'Judul',
    auteurLabel: 'Penulis',
    titrePlaceholder: 'Biarkan kosong untuk tidak mengubah judul',
    auteurPlaceholder: 'Biarkan kosong untuk tidak mengubah penulis',
    sensibiliteLabel: 'Sensitivitas',

    motifLabel: 'Nama keluaran',
    motifHint: 'Token yang tersedia: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Pratinjau: ${nom}`,
    motifPlaceholderNom: 'dokumen',
    motifPlaceholderChaine: 'resep',

    dropLabelInitial: 'Seret PDF Anda ke sini',
    dropLabelMore: 'Tambahkan PDF lagi',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    folderButton: 'Pilih satu folder penuh',
    removeAll: 'Hapus semua',
    remove: 'Hapus',
    fileCount: (n, size) => `${n} dokumen — total ukuran ${size}`,

    processButton: (n) => `Jalankan resep pada ${n} dokumen`,
    cancelButton: 'Batalkan',
    busyPreparing: 'Menyiapkan…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Dokumen ${fichier} dari ${totalFichiers} — langkah ${etape} dari ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} dokumen diproses`,
    failuresHeading: (n) => `${n} dokumen bermasalah`,
    failureLine: (nom, etape, raison) => `${nom} — langkah «${etape}»: ${raison}`,
    noneProcessed: (list) =>
      `Tidak ada dokumen yang dapat diproses: ${list}. Periksa apakah berkas ini PDF yang valid.`,
    genericError: 'Pemrosesan dihentikan. Coba lagi.',

    raisons: {
      encrypted: 'dilindungi kata sandi',
      passwordRequired: 'kata sandi diperlukan',
      encryptFailed: 'enkripsi gagal',
      blankAll: 'semua halaman dianggap kosong',
      renderFailed: 'kesalahan saat membuat halaman',
      invalid: 'berkas tidak valid atau rusak',
    },
  },
  nl: {
    etapes: {
      compresser: { label: 'Comprimeren', description: 'Verkleint het document door de pagina’s te rasteriseren.' },
      filigrane: { label: 'Watermerk', description: 'Past een tekstwatermerk toe op alle pagina’s.' },
      numeroter: { label: 'Paginanummers', description: 'Voegt een nummering toe onderaan de pagina.' },
      pivoter: { label: 'Draaien', description: 'Draait alle pagina’s.' },
      proteger: { label: 'Beveiligen', description: 'Versleutelt het document met een wachtwoord, in AES-256.' },
      aplatir: { label: 'Afvlakken', description: 'Legt de formuliervelden vast.' },
      'niveaux-de-gris': {
        label: 'Grijstinten',
        description:
          'Bouwt elke pagina opnieuw op als afbeelding in grijstinten (de tekst kan daarna niet meer worden geselecteerd).',
      },
      nettoyer: {
        label: 'Opschonen',
        description: 'Verwijdert de automatische acties en scripts die in het document zijn ingebed.',
      },
      metadonnees: { label: 'Metadata', description: 'Stelt de titel en/of de auteur van het document in.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Bereidt het document voor op langetermijnarchivering (beste-poging-modus, zonder garantie op conformiteit — zie de veelgestelde vragen).',
      },
      'pages-blanches': {
        label: 'Blanco pagina’s',
        description: 'Verwijdert de als leeg beschouwde pagina’s uit een gescand document.',
      },
      redresser: {
        label: 'Rechtzetten',
        description:
          'Zet scheve gescande pagina’s recht, op basis van de tekstregels (zonder tekstherkenning).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Uitgebalanceerd' },
      { value: 'maximum', label: 'Maximaal' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Strikt' },
      { value: 'normale', label: 'Normaal' },
      { value: 'large', label: 'Ruim' },
    ],
    defaultWatermark: 'VERTROUWELIJK',

    presetsHeading: 'Kant-en-klare recepten',
    presetNames: {
      'archivage-annuel': 'Jaarlijkse archivering',
      'envoi-client': 'Versturen naar een klant',
      'nettoyage-publication': 'Opschonen vóór publicatie',
    },
    savedHeading: 'Opgeslagen recepten',
    savedEmpty: 'Nog geen enkel recept opgeslagen.',
    chargerRecette: 'Laden',
    renommer: 'Hernoemen',
    renommerValider: 'Bevestigen',
    supprimer: 'Verwijderen',
    enregistrer: 'Dit recept opslaan',
    enregistrerSansEtape: 'Voeg minstens één stap toe voordat u opslaat.',
    exporter: 'Exporteren (.json)',
    importer: 'Een recept importeren',
    importInvalide: (raison) => `Ongeldig receptbestand: ${raison}`,
    importReussi: (nom) => `Recept “${nom}” geïmporteerd en opgeslagen.`,

    ajouterEtapeHeading: 'Recept samenstellen',
    etapesVides: 'Voeg hierboven een eerste stap toe.',
    ocrHonesty:
      'Tekstherkenning (OCR) is niet beschikbaar in de keten: te zwaar om over tientallen bestanden te herhalen. Laat uw scans vóór of na afloop door de speciale OCR-tool lopen.',
    monter: 'Omhoog',
    descendre: 'Omlaag',
    retirerEtape: 'Deze stap verwijderen',
    regleProtegerDernier: '“Beveiligen” moet de laatste stap zijn: een versleutelde PDF kan niet meer worden verwerkt.',
    reglePdfaProteger: 'PDF/A en “beveiligen” zijn onverenigbaar: PDF/A verbiedt versleuteling.',

    recetteNomLabel: 'Naam van het recept',
    recetteNomPlaceholder: 'bijv. Jaarlijkse archivering',

    watermarkTextLabel: 'Tekst van het watermerk',
    opacityLabel: 'Dekking',
    angleLabel: 'Hoek',
    qualityLabel: 'Kwaliteit',
    dpiLabel: 'Resolutie',
    passwordLabel: 'Wachtwoord',
    confirmLabel: 'Bevestiging',
    passwordPlaceholder: 'Kies een wachtwoord',
    confirmPlaceholder: 'Bevestig het wachtwoord',
    passwordMismatch: 'De wachtwoorden komen niet overeen.',
    passwordKeptLocal:
      'Het wachtwoord wordt nooit opgeslagen of geëxporteerd met het recept: voer het bij elke uitvoering opnieuw in.',
    titreLabel: 'Titel',
    auteurLabel: 'Auteur',
    titrePlaceholder: 'Laat leeg om de titel niet te wijzigen',
    auteurPlaceholder: 'Laat leeg om de auteur niet te wijzigen',
    sensibiliteLabel: 'Gevoeligheid',

    motifLabel: 'Naam van uitvoerbestand',
    motifHint: 'Beschikbare tags: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Voorbeeld: ${nom}`,
    motifPlaceholderNom: 'document',
    motifPlaceholderChaine: 'recept',

    dropLabelInitial: 'Sleep uw PDF’s hierheen',
    dropLabelMore: 'Meer PDF’s toevoegen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    folderButton: 'Een hele map kiezen',
    removeAll: 'Alles verwijderen',
    remove: 'Verwijderen',
    fileCount: (n, size) => `${n} document${n !== 1 ? 'en' : ''} — totale grootte ${size}`,

    processButton: (n) => `Recept uitvoeren op ${n} document${n !== 1 ? 'en' : ''}`,
    cancelButton: 'Annuleren',
    busyPreparing: 'Bezig met voorbereiden…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Document ${fichier} van ${totalFichiers} — stap ${etape} van ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} ${n !== 1 ? 'documenten verwerkt' : 'document verwerkt'}`,
    failuresHeading: (n) => `${n} ${n !== 1 ? 'documenten met een fout' : 'document met een fout'}`,
    failureLine: (nom, etape, raison) => `${nom} — stap “${etape}”: ${raison}`,
    noneProcessed: (list) =>
      `Geen enkel document kon worden verwerkt: ${list}. Controleer of het om geldige PDF-bestanden gaat.`,
    genericError: 'De verwerking is onderbroken. Probeer het opnieuw.',

    raisons: {
      encrypted: 'beveiligd met wachtwoord',
      passwordRequired: 'wachtwoord vereist',
      encryptFailed: 'versleuteling mislukt',
      blankAll: 'alle pagina’s als blanco beschouwd',
      renderFailed: 'fout bij het genereren van de pagina',
      invalid: 'ongeldig of beschadigd bestand',
    },
  },
  vi: {
    etapes: {
      compresser: { label: 'Nén', description: 'Giảm dung lượng tài liệu bằng cách chuyển các trang thành ảnh.' },
      filigrane: { label: 'Hình mờ', description: 'Đóng một hình mờ văn bản lên mọi trang.' },
      numeroter: { label: 'Đánh số trang', description: 'Thêm số trang ở cuối mỗi trang.' },
      pivoter: { label: 'Xoay', description: 'Xoay toàn bộ các trang.' },
      proteger: { label: 'Bảo vệ', description: 'Mã hóa tài liệu bằng một mật khẩu, theo chuẩn AES-256.' },
      aplatir: { label: 'Làm phẳng', description: 'Cố định các trường biểu mẫu.' },
      'niveaux-de-gris': {
        label: 'Thang độ xám',
        description:
          'Dựng lại mỗi trang thành ảnh thang độ xám (văn bản khi đó không còn chọn được nữa).',
      },
      nettoyer: {
        label: 'Dọn sạch',
        description: 'Loại bỏ các hành động tự động và tập lệnh nhúng trong tài liệu.',
      },
      metadonnees: { label: 'Siêu dữ liệu', description: 'Đặt tiêu đề và/hoặc tác giả của tài liệu.' },
      'pdf-a': {
        label: 'PDF/A',
        description:
          'Chuẩn bị tài liệu để lưu trữ lâu dài (chế độ cố gắng tối đa, không đảm bảo tuân thủ đầy đủ — xem phần Hỏi đáp).',
      },
      'pages-blanches': {
        label: 'Trang trắng',
        description: 'Xóa các trang bị coi là trống trong một tài liệu đã quét.',
      },
      redresser: {
        label: 'Chỉnh thẳng',
        description:
          'Đưa các trang quét bị lệch về đúng hướng, dựa trên các dòng văn bản của chúng (không dùng nhận dạng văn bản).',
      },
    },
    qualiteOptions: [
      { value: 'equilibre', label: 'Cân bằng' },
      { value: 'maximum', label: 'Tối đa' },
    ],
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    angleOptions: [
      { value: '90', label: '90° →' },
      { value: '180', label: '180°' },
      { value: '270', label: '← 90°' },
    ],
    sensibiliteOptions: [
      { value: 'stricte', label: 'Nghiêm ngặt' },
      { value: 'normale', label: 'Bình thường' },
      { value: 'large', label: 'Rộng rãi' },
    ],
    defaultWatermark: 'BẢO MẬT',

    presetsHeading: 'Công thức có sẵn',
    presetNames: {
      'archivage-annuel': 'Lưu trữ hằng năm',
      'envoi-client': 'Gửi cho khách hàng',
      'nettoyage-publication': 'Dọn dẹp trước khi đăng',
    },
    savedHeading: 'Công thức đã lưu',
    savedEmpty: 'Chưa có công thức nào được lưu.',
    chargerRecette: 'Nạp',
    renommer: 'Đổi tên',
    renommerValider: 'Xác nhận',
    supprimer: 'Xóa',
    enregistrer: 'Lưu công thức này',
    enregistrerSansEtape: 'Hãy thêm ít nhất một bước trước khi lưu.',
    exporter: 'Xuất ra (.json)',
    importer: 'Nhập một công thức',
    importInvalide: (raison) => `Tệp công thức không hợp lệ: ${raison}`,
    importReussi: (nom) => `Công thức « ${nom} » đã được nhập và lưu.`,

    ajouterEtapeHeading: 'Soạn công thức',
    etapesVides: 'Hãy thêm bước đầu tiên ở trên.',
    ocrHonesty:
      'Nhận dạng văn bản (OCR) không được cung cấp trong chuỗi xử lý: quá nặng để lặp lại trên hàng chục tệp. Hãy đưa các bản quét của bạn qua công cụ OCR riêng, trước hoặc sau đó.',
    monter: 'Di chuyển lên',
    descendre: 'Di chuyển xuống',
    retirerEtape: 'Xóa bước này',
    regleProtegerDernier: '« Bảo vệ » phải là bước cuối cùng: một tệp PDF đã mã hóa không thể xử lý tiếp được nữa.',
    reglePdfaProteger: 'PDF/A và « bảo vệ » không tương thích với nhau: PDF/A cấm mã hóa.',

    recetteNomLabel: 'Tên công thức',
    recetteNomPlaceholder: 'ví dụ Lưu trữ hằng năm',

    watermarkTextLabel: 'Nội dung hình mờ',
    opacityLabel: 'Độ mờ',
    angleLabel: 'Góc',
    qualityLabel: 'Chất lượng',
    dpiLabel: 'Độ phân giải',
    passwordLabel: 'Mật khẩu',
    confirmLabel: 'Xác nhận',
    passwordPlaceholder: 'Chọn một mật khẩu',
    confirmPlaceholder: 'Xác nhận mật khẩu',
    passwordMismatch: 'Mật khẩu không khớp.',
    passwordKeptLocal:
      'Mật khẩu không bao giờ được lưu hay xuất ra cùng công thức: hãy nhập lại mỗi lần chạy.',
    titreLabel: 'Tiêu đề',
    auteurLabel: 'Tác giả',
    titrePlaceholder: 'Để trống nếu không muốn thay đổi tiêu đề',
    auteurPlaceholder: 'Để trống nếu không muốn thay đổi tác giả',
    sensibiliteLabel: 'Độ nhạy',

    motifLabel: 'Tên tệp đầu ra',
    motifHint: 'Các token có sẵn: {nom} {n} {date} {chaine}',
    motifPreview: (nom) => `Xem trước: ${nom}`,
    motifPlaceholderNom: 'tai-lieu',
    motifPlaceholderChaine: 'cong-thuc',

    dropLabelInitial: 'Thả các tệp PDF của bạn vào đây',
    dropLabelMore: 'Thêm tệp PDF khác',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    folderButton: 'Chọn cả một thư mục',
    removeAll: 'Xóa tất cả',
    remove: 'Xóa',
    fileCount: (n, size) => `${n} tài liệu — tổng dung lượng ${size}`,

    processButton: (n) => `Chạy công thức trên ${n} tài liệu`,
    cancelButton: 'Hủy',
    busyPreparing: 'Đang chuẩn bị…',
    busyProgress: (fichier, totalFichiers, etape, totalEtapes, nom) =>
      `Tài liệu ${fichier} trên ${totalFichiers} — bước ${etape} trên ${totalEtapes} — ${nom}`,

    successLabel: (n) => `${n} tài liệu đã xử lý`,
    failuresHeading: (n) => `${n} tài liệu thất bại`,
    failureLine: (nom, etape, raison) => `${nom} — bước « ${etape} »: ${raison}`,
    noneProcessed: (list) =>
      `Không có tài liệu nào được xử lý: ${list}. Hãy kiểm tra xem đây có phải là các tệp PDF hợp lệ không.`,
    genericError: 'Quá trình xử lý đã bị gián đoạn. Hãy thử lại.',

    raisons: {
      encrypted: 'được bảo vệ bằng mật khẩu',
      passwordRequired: 'cần có mật khẩu',
      encryptFailed: 'mã hóa thất bại',
      blankAll: 'tất cả các trang bị coi là trắng',
      renderFailed: 'hiển thị trang thất bại',
      invalid: 'tệp không hợp lệ hoặc bị hỏng',
    },
  },
}

/** Options par défaut d'une étape nouvellement ajoutée à la recette. */
function optionsParDefaut(id: EtapeId, t: Copy): ChaineEtapeOptions {
  switch (id) {
    case 'filigrane':
      return { texte: t.defaultWatermark, opacite: 0.18 }
    case 'pivoter':
      return { angle: 90 }
    case 'proteger':
      return { motDePasse: '' }
    case 'compresser':
      return { qualite: QUALITE_MAP.equilibre }
    case 'niveaux-de-gris':
      return { dpi: 220 }
    case 'metadonnees':
      return { titre: '', auteur: '' }
    case 'pages-blanches':
      return { sensibilite: SENSIBILITE_MAP.normale }
    default:
      return {}
  }
}

/** Résume la raison d'un échec en motif court, à partir du code posé par batch.ts / chaine-etapes.ts. */
function raisonCourte(raison: string, t: Copy): string {
  if (/encrypted|password/i.test(raison)) return t.raisons.encrypted
  if (/BATCH_PASSPHRASE_REQUIRED/.test(raison)) return t.raisons.passwordRequired
  if (/BATCH_ENCRYPT_FAILED/.test(raison)) return t.raisons.encryptFailed
  if (/AUCUNE_PAGE_CONSERVEE/.test(raison)) return t.raisons.blankAll
  if (/BATCH_RENDER_FAILED|CHAINE_JPEG_FAILED|NO_CANVAS_CTX/.test(raison)) return t.raisons.renderFailed
  return t.raisons.invalid
}

/** Traduit le code renvoyé par validerRecette() en message affichable. */
function traduireErreurRecette(erreur: string, t: Copy): string {
  if (erreur.startsWith('RECETTE_ETAPES:')) return t.enregistrerSansEtape
  if (erreur.startsWith('RECETTE_ORDRE:')) {
    return /PROTEGER_PAS_DERNIER|dernière étape/.test(erreur)
      ? t.regleProtegerDernier
      : t.reglePdfaProteger
  }
  return erreur
}

export default function ChainePdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [etapes, setEtapes] = useState<EtapeComposee[]>([])
  const [nomRecette, setNomRecette] = useState('')
  const [motif, setMotif] = useState(MOTIF_DEFAUT)
  const [confirmations, setConfirmations] = useState<Record<number, string>>({})
  const [recetteActuelleId, setRecetteActuelleId] = useState<string | null>(null)

  const [recettesEnregistrees, setRecettesEnregistrees] = useState<Recette[]>([])
  const [renommageId, setRenommageId] = useState<string | null>(null)
  const [renommageValeur, setRenommageValeur] = useState('')
  const [importErreur, setImportErreur] = useState('')
  const [importInfo, setImportInfo] = useState('')

  const [dateAujourdhui, setDateAujourdhui] = useState('')

  const [items, setItems] = useState<Item[]>([])
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progress, setProgress] = useState<{
    fichier: number
    totalFichiers: number
    etape: number
    totalEtapes: number
    nomFichier: string
  } | null>(null)
  const [resultat, setResultat] = useState<Resultat | null>(null)
  const [successCount, setSuccessCount] = useState(0)
  const [failures, setFailures] = useState<Failure[]>([])

  const abortRef = useRef<AbortController | null>(null)
  const folderInputRef = useRef<HTMLInputElement>(null)
  const importInputRef = useRef<HTMLInputElement>(null)

  // Lecture du stockage local et calcul de la date du jour : jamais au
  // premier rendu (le prérendu n'a ni localStorage ni la bonne horloge),
  // uniquement une fois la page montée dans le navigateur.
  useEffect(() => {
    setRecettesEnregistrees(chargerRecettesStockees())
    setDateAujourdhui(dateDuJour())
  }, [])

  // L'attribut n'est pas une prop HTML standard en React : posé sur le nœud
  // DOM directement, après le montage.
  useEffect(() => {
    folderInputRef.current?.setAttribute('webkitdirectory', 'true')
  }, [])

  /* ---------------------------------------------------------------- */
  /* Composition de la recette                                         */
  /* ---------------------------------------------------------------- */

  const ajouterEtape = (id: EtapeId) => {
    setEtapes((prev) => [...prev, { cle: prochaineCle++, id, options: optionsParDefaut(id, t) }])
  }

  const retirerEtape = (cle: number) => {
    setEtapes((prev) => prev.filter((e) => e.cle !== cle))
    setConfirmations((prev) => {
      const next = { ...prev }
      delete next[cle]
      return next
    })
  }

  const deplacerEtape = (index: number, delta: number) => {
    setEtapes((prev) => {
      const cible = index + delta
      if (cible < 0 || cible >= prev.length) return prev
      const copie = [...prev]
      ;[copie[index], copie[cible]] = [copie[cible], copie[index]]
      return copie
    })
  }

  const majOptions = (cle: number, options: Partial<ChaineEtapeOptions>) => {
    setEtapes((prev) => prev.map((e) => (e.cle === cle ? { ...e, options: { ...e.options, ...options } } : e)))
  }

  const chargerRecetteDansComposeur = (recette: Recette) => {
    setEtapes(recette.etapes.map((e) => ({ cle: prochaineCle++, id: e.id, options: e.options ?? {} })))
    setNomRecette(recette.nom)
    setMotif(recette.motif || MOTIF_DEFAUT)
    setRecetteActuelleId(recette.id)
    setConfirmations({})
  }

  const chargerPreset = (cle: (typeof RECETTES_PRETES)[number]['cle']) => {
    const preset = RECETTES_PRETES.find((p) => p.cle === cle)
    if (!preset) return
    setEtapes(
      preset.etapes.map((e) => ({ cle: prochaineCle++, id: e.id, options: optionsParDefaut(e.id, t) })),
    )
    setNomRecette(t.presetNames[cle])
    setMotif(MOTIF_DEFAUT)
    setRecetteActuelleId(null)
    setConfirmations({})
  }

  const etapesRecette: EtapeChaine[] = etapes.map((e) => ({ id: e.id, options: e.options }))
  const erreurOrdre = verifierOrdreRecette(etapesRecette)

  /* ---------------------------------------------------------------- */
  /* Recettes enregistrées                                             */
  /* ---------------------------------------------------------------- */

  const enregistrerRecette = () => {
    if (etapes.length === 0) return
    const id = recetteActuelleId ?? creerIdRecette()
    const recette: Recette = {
      id,
      nom: nomRecette.trim() || t.recetteNomPlaceholder,
      etapes: sansMotsDePasse(etapesRecette),
      motif: motif.trim() || MOTIF_DEFAUT,
    }
    setRecettesEnregistrees((prev) => {
      const sansAncienne = prev.filter((r) => r.id !== id)
      const next = [...sansAncienne, recette]
      ecrireRecettesStockees(next)
      return next
    })
    setRecetteActuelleId(id)
  }

  const supprimerRecette = (id: string) => {
    setRecettesEnregistrees((prev) => {
      const next = prev.filter((r) => r.id !== id)
      ecrireRecettesStockees(next)
      return next
    })
    if (recetteActuelleId === id) setRecetteActuelleId(null)
  }

  const validerRenommage = (id: string) => {
    const nom = renommageValeur.trim()
    if (!nom) {
      setRenommageId(null)
      return
    }
    setRecettesEnregistrees((prev) => {
      const next = prev.map((r) => (r.id === id ? { ...r, nom } : r))
      ecrireRecettesStockees(next)
      return next
    })
    if (recetteActuelleId === id) setNomRecette(nom)
    setRenommageId(null)
  }

  const exporterRecette = (recette: Recette) => {
    const donnees = { schemaVersion: SCHEMA_VERSION, ...recette, etapes: sansMotsDePasse(recette.etapes) }
    const blob = new Blob([JSON.stringify(donnees, null, 2)], { type: 'application/json' })
    const nomFichier = `${recette.nom.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'recette'}.vellum-chaine.json`
    downloadBlob(blob, nomFichier, 'application/json')
  }

  const importerRecette = async (file: File | undefined) => {
    if (!file) return
    setImportErreur('')
    setImportInfo('')
    try {
      const texte = await file.text()
      const json = JSON.parse(texte)
      const v = validerRecette(json)
      if (!v.ok) {
        setImportErreur(t.importInvalide(traduireErreurRecette(v.erreur, t)))
        return
      }
      const recette: Recette = {
        ...v.recette,
        id: creerIdRecette(),
        etapes: sansMotsDePasse(v.recette.etapes),
      }
      setRecettesEnregistrees((prev) => {
        const next = [...prev, recette]
        ecrireRecettesStockees(next)
        return next
      })
      chargerRecetteDansComposeur(recette)
      setImportInfo(t.importReussi(recette.nom))
    } catch {
      setImportErreur(t.importInvalide(t.raisons.invalid))
    }
  }

  /* ---------------------------------------------------------------- */
  /* Fichiers                                                           */
  /* ---------------------------------------------------------------- */

  const addFiles = (files: File[]) => {
    setItems((prev) => [...prev, ...files.map((file) => ({ id: prochainItemId++, file }))])
  }

  const removeItem = (id: number) => setItems((prev) => prev.filter((it) => it.id !== id))
  const removeAll = () => setItems([])

  const handleFolderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fichiers = [...(e.target.files ?? [])].filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'),
    )
    if (fichiers.length > 0) {
      marquerDepot()
      addFiles(fichiers)
    }
    e.target.value = ''
  }

  const reset = () => {
    setItems([])
    setError('')
    setProgress(null)
    setResultat(null)
    setSuccessCount(0)
    setFailures([])
    setState('idle')
  }

  /* ---------------------------------------------------------------- */
  /* Aperçu du nom de sortie                                            */
  /* ---------------------------------------------------------------- */

  const nomPourApercu = items[0] ? baseName(items[0].file.name) : t.motifPlaceholderNom
  const apercuMotif = dateAujourdhui
    ? nommerSortie(motif, {
        nom: nomPourApercu,
        n: 1,
        date: dateAujourdhui,
        chaine: nomRecette.trim() || t.motifPlaceholderChaine,
      })
    : ''

  /* ---------------------------------------------------------------- */
  /* Lancement                                                          */
  /* ---------------------------------------------------------------- */

  const motDePasseManquantOuInvalide = etapes.some(
    (e) =>
      e.id === 'proteger' &&
      (!e.options.motDePasse || e.options.motDePasse !== (confirmations[e.cle] ?? '')),
  )

  const peutLancer =
    items.length > 0 && etapes.length > 0 && !erreurOrdre && !motDePasseManquantOuInvalide

  const process = async () => {
    if (!peutLancer) return
    setState('working')
    setError('')
    setProgress(null)

    const controleur = new AbortController()
    abortRef.current = controleur

    const recette: Recette = {
      id: recetteActuelleId ?? creerIdRecette(),
      nom: nomRecette.trim() || t.motifPlaceholderChaine,
      etapes: etapesRecette,
      motif: motif.trim() || MOTIF_DEFAUT,
    }

    try {
      const fichiers = await Promise.all(
        items.map(async (it) => ({ nom: it.file.name, bytes: await readFileBytes(it.file) })),
      )
      const resultats: ResultatFichier[] = await executerChaine(
        fichiers,
        recette,
        (p) => setProgress(p),
        controleur.signal,
      )
      setProgress(null)

      const reussites = resultats.filter((r) => r.ok)
      const echouees = resultats.filter((r) => !r.ok)
      const failuresLocalisees: Failure[] = echouees.map((e) => ({
        nom: e.nomOrigine,
        etape: t.etapes[e.etape].label,
        raison: raisonCourte(e.raison, t),
      }))

      if (reussites.length === 0) {
        setError(
          t.noneProcessed(failuresLocalisees.map((f) => `${f.nom} (${f.raison})`).join(', ')),
        )
        setState('ready')
        return
      }

      if (items.length === 1) {
        setResultat({ type: 'unique', data: reussites[0].data, filename: reussites[0].nomSortie })
      } else {
        const JSZip = await chargerJszip()
        const zip = new JSZip()
        reussites.forEach((r) => zip.file(r.nomSortie, r.data))
        const blob = await zip.generateAsync({ type: 'blob' })
        const nomZip = `${(nomRecette.trim() || 'chaine').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}.zip`
        setResultat({ type: 'zip', blob, filename: `vellumpdf-${nomZip}` })
      }

      setSuccessCount(reussites.length)
      setFailures(failuresLocalisees)
      setState('done')
    } catch (e) {
      if (e instanceof Error && e.message === 'CHAINE_ANNULEE') {
        reset()
        return
      }
      setError(t.genericError)
      setState('ready')
    } finally {
      abortRef.current = null
    }
  }

  /* ---------------------------------------------------------------- */
  /* Rendu                                                              */
  /* ---------------------------------------------------------------- */

  if (state === 'working') {
    return (
      <ToolShell tool={tool} wide>
        <div className="flex flex-col items-center gap-4">
          <BusyPanel
            message={
              progress
                ? t.busyProgress(progress.fichier, progress.totalFichiers, progress.etape, progress.totalEtapes, progress.nomFichier)
                : t.busyPreparing
            }
          />
          <button
            onClick={() => abortRef.current?.abort()}
            className="cursor-pointer text-xs font-medium text-ink-500 underline underline-offset-4 transition hover:text-ink-900"
          >
            {t.cancelButton}
          </button>
        </div>
      </ToolShell>
    )
  }

  if (state === 'done' && resultat) {
    const filename = resultat.filename
    const size = resultat.type === 'zip' ? resultat.blob.size : resultat.data.byteLength
    return (
      <ToolShell tool={tool} wide>
        <ResultPanel
          filename={filename}
          size={size}
          onDownload={() =>
            downloadBlob(resultat.type === 'zip' ? resultat.blob : resultat.data.slice(), filename)
          }
          onReset={reset}
          extra={
            <div className="flex flex-col items-center gap-3">
              <p className="text-sm text-vellum-300">{t.successLabel(successCount)}</p>
              {failures.length > 0 && (
                <div className="w-full max-w-sm rounded-xl border border-gold-400/40 bg-white/5 px-4 py-3 text-left">
                  <p className="mb-1.5 text-xs font-semibold text-gold-300">
                    {t.failuresHeading(failures.length)}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {failures.map((f, i) => (
                      <li key={`${f.nom}-${i}`} className="truncate text-xs text-vellum-300">
                        {t.failureLine(f.nom, f.etape, f.raison)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool} wide>
      <div className="flex flex-col gap-8">
        {/* Recettes prêtes et enregistrées */}
        <section className="flex flex-col gap-4">
          <div>
            <p className="mb-3 text-sm font-semibold text-ink-900">{t.presetsHeading}</p>
            <div className="flex flex-wrap gap-2">
              {RECETTES_PRETES.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => chargerPreset(preset.cle)}
                  className="cursor-pointer rounded-full border border-ink-900/15 bg-white px-4 py-2 text-xs font-semibold text-ink-900 transition hover:border-gold-400/60 hover:bg-vellum-100"
                >
                  {t.presetNames[preset.cle]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-ink-900">{t.savedHeading}</p>
            {recettesEnregistrees.length === 0 ? (
              <p className="text-xs text-ink-500">{t.savedEmpty}</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {recettesEnregistrees.map((r) => (
                  <li
                    key={r.id}
                    className="flex flex-wrap items-center gap-2 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-2.5"
                  >
                    {renommageId === r.id ? (
                      <>
                        <TextField
                          value={renommageValeur}
                          onChange={(e) => setRenommageValeur(e.target.value)}
                          className="min-w-0 flex-1"
                          autoFocus
                        />
                        <button
                          onClick={() => validerRenommage(r.id)}
                          className="cursor-pointer text-xs font-semibold text-ink-900 underline underline-offset-4"
                        >
                          {t.renommerValider}
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-900">
                          {r.nom}
                        </span>
                        <button
                          onClick={() => chargerRecetteDansComposeur(r)}
                          className="cursor-pointer text-xs font-medium text-ink-700 underline underline-offset-4 hover:text-ink-900"
                        >
                          {t.chargerRecette}
                        </button>
                        <button
                          onClick={() => exporterRecette(r)}
                          aria-label={t.exporter}
                          className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-white hover:text-ink-900"
                        >
                          <FileJson className="size-4" />
                        </button>
                        <button
                          onClick={() => {
                            setRenommageId(r.id)
                            setRenommageValeur(r.nom)
                          }}
                          aria-label={t.renommer}
                          className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-white hover:text-ink-900"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          onClick={() => supprimerRecette(r.id)}
                          aria-label={t.supprimer}
                          className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => importInputRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-700 underline underline-offset-4 hover:text-ink-900"
              >
                <Upload className="size-3.5" />
                {t.importer}
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  void importerRecette(e.target.files?.[0])
                  e.target.value = ''
                }}
              />
            </div>
            {importErreur && <div className="mt-2"><ErrorNote message={importErreur} /></div>}
            {importInfo && <p className="mt-2 text-xs text-ink-500">{importInfo}</p>}
          </div>
        </section>

        {/* Composition de la recette */}
        <section className="flex flex-col gap-4 border-t border-ink-900/8 pt-6">
          <OptionRow label={t.recetteNomLabel}>
            <TextField
              value={nomRecette}
              onChange={(e) => setNomRecette(e.target.value)}
              placeholder={t.recetteNomPlaceholder}
              className="w-64"
            />
          </OptionRow>

          <div>
            <p className="mb-3 text-sm font-semibold text-ink-900">{t.ajouterEtapeHeading}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {ETAPES_CHAINE.map((id) => (
                <button
                  key={id}
                  onClick={() => ajouterEtape(id)}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-ink-900/10 bg-white px-3 py-2.5 text-left text-xs font-semibold text-ink-900 transition hover:border-gold-400/60 hover:bg-vellum-100"
                >
                  {t.etapes[id].label}
                  <Plus className="size-3.5 shrink-0 text-gold-500" />
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-500">{t.ocrHonesty}</p>
          </div>

          {etapes.length === 0 ? (
            <p className="text-sm text-ink-500">{t.etapesVides}</p>
          ) : (
            <ol className="flex flex-col gap-3">
              {etapes.map((e, index) => (
                <li key={e.cle} className="rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-ink-900">
                        {index + 1}. {t.etapes[e.id].label}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-500">{t.etapes[e.id].description}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => deplacerEtape(index, -1)}
                        disabled={index === 0}
                        aria-label={t.monter}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-white hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ArrowUp className="size-4" />
                      </button>
                      <button
                        onClick={() => deplacerEtape(index, 1)}
                        disabled={index === etapes.length - 1}
                        aria-label={t.descendre}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-white hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ArrowDown className="size-4" />
                      </button>
                      <button
                        onClick={() => retirerEtape(e.cle)}
                        aria-label={t.retirerEtape}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>

                  {e.id === 'filigrane' && (
                    <div className="mt-3 flex flex-col border-t border-ink-900/8 pt-3">
                      <OptionRow label={t.watermarkTextLabel}>
                        <TextField
                          value={e.options.texte ?? ''}
                          onChange={(ev) => majOptions(e.cle, { texte: ev.target.value })}
                          className="w-48"
                        />
                      </OptionRow>
                      <OptionRow label={t.opacityLabel} hint={`${Math.round((e.options.opacite ?? 0.18) * 100)}%`}>
                        <input
                          type="range"
                          min={5}
                          max={60}
                          value={Math.round((e.options.opacite ?? 0.18) * 100)}
                          onChange={(ev) => majOptions(e.cle, { opacite: Number(ev.target.value) / 100 })}
                          className="w-40 accent-gold-400"
                        />
                      </OptionRow>
                    </div>
                  )}

                  {e.id === 'pivoter' && (
                    <div className="mt-3 border-t border-ink-900/8 pt-3">
                      <OptionRow label={t.angleLabel}>
                        <SegmentedControl<ChoixAngle>
                          value={angleVersChoix(e.options.angle)}
                          onChange={(v) => majOptions(e.cle, { angle: Number(v) })}
                          options={t.angleOptions}
                        />
                      </OptionRow>
                    </div>
                  )}

                  {e.id === 'compresser' && (
                    <div className="mt-3 border-t border-ink-900/8 pt-3">
                      <OptionRow label={t.qualityLabel}>
                        <SegmentedControl<ChoixQualite>
                          value={qualiteVersChoix(e.options.qualite)}
                          onChange={(v) => majOptions(e.cle, { qualite: QUALITE_MAP[v] })}
                          options={t.qualiteOptions}
                        />
                      </OptionRow>
                    </div>
                  )}

                  {e.id === 'niveaux-de-gris' && (
                    <div className="mt-3 border-t border-ink-900/8 pt-3">
                      <OptionRow label={t.dpiLabel}>
                        <SegmentedControl<ChoixDpi>
                          value={dpiVersChoix(e.options.dpi)}
                          onChange={(v) => majOptions(e.cle, { dpi: Number(v) })}
                          options={t.dpiOptions}
                        />
                      </OptionRow>
                    </div>
                  )}

                  {e.id === 'pages-blanches' && (
                    <div className="mt-3 border-t border-ink-900/8 pt-3">
                      <OptionRow label={t.sensibiliteLabel}>
                        <SegmentedControl<ChoixSensibilite>
                          value={sensibiliteVersChoix(e.options.sensibilite)}
                          onChange={(v) => majOptions(e.cle, { sensibilite: SENSIBILITE_MAP[v] })}
                          options={t.sensibiliteOptions}
                        />
                      </OptionRow>
                    </div>
                  )}

                  {e.id === 'metadonnees' && (
                    <div className="mt-3 flex flex-col gap-3 border-t border-ink-900/8 pt-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-ink-900">
                          {t.titreLabel}
                        </label>
                        <TextField
                          value={e.options.titre ?? ''}
                          onChange={(ev) => majOptions(e.cle, { titre: ev.target.value })}
                          placeholder={t.titrePlaceholder}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-ink-900">
                          {t.auteurLabel}
                        </label>
                        <TextField
                          value={e.options.auteur ?? ''}
                          onChange={(ev) => majOptions(e.cle, { auteur: ev.target.value })}
                          placeholder={t.auteurPlaceholder}
                          className="w-full"
                        />
                      </div>
                    </div>
                  )}

                  {e.id === 'proteger' && (
                    <div className="mt-3 flex flex-col gap-3 border-t border-ink-900/8 pt-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-ink-900">
                          {t.passwordLabel}
                        </label>
                        <TextField
                          type="password"
                          value={e.options.motDePasse ?? ''}
                          onChange={(ev) => majOptions(e.cle, { motDePasse: ev.target.value })}
                          placeholder={t.passwordPlaceholder}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-ink-900">
                          {t.confirmLabel}
                        </label>
                        <TextField
                          type="password"
                          value={confirmations[e.cle] ?? ''}
                          onChange={(ev) =>
                            setConfirmations((prev) => ({ ...prev, [e.cle]: ev.target.value }))
                          }
                          placeholder={t.confirmPlaceholder}
                          className="w-full"
                        />
                      </div>
                      {(e.options.motDePasse || confirmations[e.cle]) &&
                        e.options.motDePasse !== (confirmations[e.cle] ?? '') && (
                          <p className="text-xs text-red-700">{t.passwordMismatch}</p>
                        )}
                      <p className="text-xs leading-relaxed text-ink-500">{t.passwordKeptLocal}</p>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          )}

          {erreurOrdre && (
            <ErrorNote
              message={erreurOrdre === 'PROTEGER_PAS_DERNIER' ? t.regleProtegerDernier : t.reglePdfaProteger}
            />
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-ink-900/8 pt-4">
            <Button variant="ghost" onClick={enregistrerRecette} disabled={etapes.length === 0}>
              <Save className="size-4" />
              {t.enregistrer}
            </Button>
          </div>
        </section>

        {/* Nom de sortie */}
        <section className="flex flex-col gap-2 border-t border-ink-900/8 pt-6">
          <OptionRow label={t.motifLabel} hint={t.motifHint}>
            <TextField
              value={motif}
              onChange={(e) => setMotif(e.target.value)}
              placeholder={MOTIF_DEFAUT}
              className="w-56"
            />
          </OptionRow>
          {apercuMotif && <p className="text-xs text-ink-500">{t.motifPreview(apercuMotif)}</p>}
        </section>

        {/* Fichiers */}
        <section className="flex flex-col gap-4 border-t border-ink-900/8 pt-6">
          <FileDropzone
            accept="application/pdf"
            multiple
            onFiles={addFiles}
            label={items.length === 0 ? t.dropLabelInitial : t.dropLabelMore}
            hint={t.dropHint}
            compact={items.length > 0}
          />

          <div>
            <button
              onClick={() => folderInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-700 underline underline-offset-4 hover:text-ink-900"
            >
              <FolderOpen className="size-3.5" />
              {t.folderButton}
            </button>
            <input
              ref={folderInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={handleFolderChange}
            />
          </div>

          {error && <ErrorNote message={error} />}

          {items.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-ink-900">
                  {t.fileCount(items.length, formatBytes(items.reduce((s, it) => s + it.file.size, 0), lang))}
                </p>
                <button
                  onClick={removeAll}
                  className="cursor-pointer text-xs font-medium text-ink-500 transition hover:text-red-700"
                >
                  {t.removeAll}
                </button>
              </div>
              <ul className="flex max-h-72 flex-col gap-2 overflow-y-auto">
                {items.map((it) => (
                  <li
                    key={it.id}
                    className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3"
                  >
                    <FileText className="size-4 shrink-0 text-gold-500" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink-900">{it.file.name}</p>
                      <p className="text-xs text-ink-500">{formatBytes(it.file.size, lang)}</p>
                    </div>
                    <button
                      onClick={() => removeItem(it.id)}
                      aria-label={t.remove}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {items.length > 0 && etapes.length > 0 && (
          <Button onClick={process} disabled={!peutLancer} className="self-center">
            {t.processButton(items.length)}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
