import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { useLocation } from 'react-router-dom'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Copy,
  FilePlus,
  FileText,
  ListChecks,
  Loader2,
  MousePointer2,
  MousePointerClick,
  Signature,
  SquareCheck,
  SquareChevronDown,
  TextCursor,
  TextCursorInput,
  Trash2,
  WandSparkles,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, closePdfJsDoc, downloadBlob, openPdfJsDoc, readFileBytes, renderPageToCanvas } from '../../lib/pdf'
import {
  champParDefaut,
  detecterChamps,
  ecrireFormulaire,
  nomsExistants,
  nomsUniques,
  pageBlanche,
} from '../../lib/formulaire-creation'
import type { ActionBouton, Apparence, ChampFormulaire, FormatDate, TypeChamp } from '../../lib/formulaire-creation'
import { langFromPath, type Lang } from '../../lib/i18n'
import { messageCaracteresRemplaces } from '../../lib/filigrane'
import { messageTelechargementPolice, useBesoinsPolicesTexte } from '../../lib/annonce-polices'
import { AnnoncePolices } from '../../components/AnnoncePolices'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, SegmentedControl, SelectField, TextField } from '../../components/tool-ui'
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

const tool = getTool('creer-formulaire')!

const LARGEUR_AFFICHAGE = 680

type Outil = 'selection' | TypeChamp

/** Taille par défaut d'un champ posé d'un simple clic, en points. */
const TAILLE_DEFAUT: Record<TypeChamp, [number, number]> = {
  texte: [180, 20],
  zone: [260, 70],
  case: [13, 13],
  radio: [13, 13],
  liste: [150, 20],
  multiliste: [180, 80],
  date: [110, 20],
  signature: [180, 42],
  bouton: [120, 28],
}

/** Couleur de repère de chaque type, à l'écran seulement. */
const TEINTE: Record<TypeChamp, string> = {
  texte: '#1a3a8f',
  zone: '#1a3a8f',
  date: '#0f766e',
  case: '#9a6700',
  radio: '#9a6700',
  liste: '#6d28d9',
  multiliste: '#6d28d9',
  signature: '#b91c1c',
  bouton: '#b45309',
}

const ICONES: Record<Outil, LucideIcon> = {
  selection: MousePointer2,
  texte: TextCursorInput,
  zone: TextCursor,
  case: SquareCheck,
  radio: CircleDot,
  liste: SquareChevronDown,
  multiliste: ListChecks,
  date: CalendarDays,
  signature: Signature,
  bouton: MousePointerClick,
}

const FORMATS_DATE: { value: FormatDate; label: string }[] = [
  { value: 'dd.mm.yyyy', label: '31.12.2026' },
  { value: 'dd/mm/yyyy', label: '31/12/2026' },
  { value: 'yyyy-mm-dd', label: '2026-12-31' },
  { value: 'mm/dd/yyyy', label: '12/31/2026' },
]

interface Copy {
  dropLabel: string
  dropHint: string
  blankStart: string
  blankHint: string
  pages: (n: number) => string
  existingFields: (n: number) => string
  removeFile: string
  tools: Record<Outil, string>
  hints: Record<Outil, string>
  detect: string
  detecting: (page: number, total: number) => string
  detected: (n: number) => string
  detectedNone: string
  prevPage: string
  nextPage: string
  pageIndicator: (p: number, n: number) => string
  appearanceLabel: string
  appearanceHint: string
  appearance: Record<Apparence, string>
  fieldsHeading: (n: number) => string
  noFields: string
  propsHeading: string
  nameLabel: string
  optionValueLabel: string
  groupLabel: string
  groupHint: string
  typeLabel: string
  requiredLabel: string
  tooltipLabel: string
  tooltipHint: string
  defaultLabel: string
  fontSizeLabel: string
  fontAuto: string
  alignLabel: string
  alignLeft: string
  alignCenter: string
  alignRight: string
  maxLengthLabel: string
  maxLengthHint: string
  combLabel: string
  combHint: string
  dateFormatLabel: string
  choicesLabel: string
  choicesHint: string
  freeEntryLabel: string
  checkedLabel: string
  actionLabel: string
  actionButtons: Record<ActionBouton, string>
  buttonLabelText: string
  buttonEmailLabel: string
  buttonEmailHint: string
  duplicate: string
  remove: string
  removeAria: string
  defaultNames: Record<TypeChamp, string>
  defaultGroup: string
  signatureMark: string
  keyboardHint: string
  save: string
  backToFields: string
  busy: string
  errorOpen: string
  errorEncrypted: string
  errorSave: string
  errorDetect: string
  pageLabel: (n: number) => string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à transformer en formulaire',
    dropHint: 'Un formulaire imprimable, un contrat, une fiche d’inscription…',
    blankStart: 'Partir d’une page blanche',
    blankHint: 'Une page A4 vide, pour composer un formulaire de zéro.',
    pages: (n) => `${n} page${n > 1 ? 's' : ''}`,
    existingFields: (n) => `Ce PDF contient déjà ${n} champ${n > 1 ? 's' : ''} : ${n > 1 ? 'ils sont conservés' : 'il est conservé'}.`,
    removeFile: 'Retirer',
    tools: {
      selection: 'Sélection',
      texte: 'Texte',
      zone: 'Zone de texte',
      case: 'Case à cocher',
      radio: 'Choix unique',
      liste: 'Liste déroulante',
      multiliste: 'Liste à choix multiples',
      date: 'Date',
      signature: 'Signature',
      bouton: 'Bouton',
    },
    hints: {
      selection: 'Cliquez un champ pour le déplacer, le redimensionner ou régler ses propriétés. Les flèches du clavier l’ajustent au point près.',
      texte: 'Tracez un rectangle sur la page, ou cliquez pour poser un champ d’une ligne.',
      zone: 'Tracez un rectangle : le texte saisi pourra tenir sur plusieurs lignes.',
      case: 'Cliquez à l’endroit de la case.',
      radio: 'Posez chaque option d’un même groupe : une seule pourra être cochée.',
      liste: 'Posez la liste, puis écrivez ses choix dans le panneau de propriétés.',
      multiliste: 'Tracez le cadre de la liste : plusieurs choix pourront être sélectionnés à la fois.',
      date: 'Posez le champ : la date sera contrôlée à la saisie dans les lecteurs qui le permettent.',
      signature: 'Posez la zone où la personne signera (signature électronique ou certificat).',
      bouton: 'Cliquez pour poser le bouton, puis choisissez son action et son libellé dans le panneau de propriétés.',
    },
    detect: 'Détecter les champs',
    detecting: (p, n) => `Analyse de la page ${p} sur ${n}…`,
    detected: (n) => `${n} champ${n > 1 ? 's' : ''} proposé${n > 1 ? 's' : ''} : vérifiez noms et positions avant d’enregistrer.`,
    detectedNone: 'Aucune zone à remplir repérée : placez les champs vous-même avec les outils ci-dessus.',
    prevPage: 'Page précédente',
    nextPage: 'Page suivante',
    pageIndicator: (p, n) => `Page ${p} / ${n}`,
    appearanceLabel: 'Apparence des champs',
    appearanceHint: 'Surligné convient à la plupart des formulaires ; invisible, quand les lignes et cases sont déjà imprimées.',
    appearance: { cadre: 'Encadré', fond: 'Surligné', invisible: 'Invisible' },
    fieldsHeading: (n) => `${n} champ${n > 1 ? 's' : ''}`,
    noFields: 'Aucun champ pour l’instant.',
    propsHeading: 'Propriétés du champ',
    nameLabel: 'Nom du champ',
    optionValueLabel: 'Valeur de cette option',
    groupLabel: 'Groupe',
    groupHint: 'Les options d’un même groupe s’excluent.',
    typeLabel: 'Type',
    requiredLabel: 'Obligatoire',
    tooltipLabel: 'Infobulle',
    tooltipHint: 'Aide affichée au survol, lue par les lecteurs d’écran.',
    defaultLabel: 'Valeur par défaut',
    fontSizeLabel: 'Taille du texte',
    fontAuto: 'Automatique',
    alignLabel: 'Alignement',
    alignLeft: 'Gauche',
    alignCenter: 'Centre',
    alignRight: 'Droite',
    maxLengthLabel: 'Nombre maximal de caractères',
    maxLengthHint: '0 = sans limite.',
    combLabel: 'Un caractère par case',
    combHint: 'Pour un NPA, un numéro AVS : exige un nombre maximal de caractères.',
    dateFormatLabel: 'Format de la date',
    choicesLabel: 'Choix proposés',
    choicesHint: 'Un choix par ligne.',
    freeEntryLabel: 'Autoriser une autre réponse',
    checkedLabel: 'Coché par défaut',
    actionLabel: 'Action du bouton',
    actionButtons: { imprimer: 'Imprimer', effacer: 'Effacer le formulaire', envoyer: 'Envoyer par e-mail' },
    buttonLabelText: 'Libellé du bouton',
    buttonEmailLabel: 'Adresse e-mail de destination',
    buttonEmailHint: 'Le lecteur PDF de la personne ouvre sa messagerie avec le formulaire rempli en pièce jointe ; VellumPDF ne l’envoie jamais lui-même.',
    duplicate: 'Dupliquer',
    remove: 'Supprimer',
    removeAria: 'Supprimer ce champ',
    defaultNames: {
      texte: 'Texte',
      zone: 'Commentaire',
      case: 'Case',
      radio: 'Option',
      liste: 'Liste',
      multiliste: 'Liste multiple',
      date: 'Date',
      signature: 'Signature',
      bouton: 'Bouton',
    },
    defaultGroup: 'Choix',
    signatureMark: 'Signature',
    keyboardHint: 'Suppr efface le champ choisi ; Échap revient à la sélection.',
    save: 'Enregistrer le formulaire',
    backToFields: 'Revenir aux champs',
    busy: 'Écriture des champs dans le PDF…',
    errorOpen: 'Impossible d’ouvrir ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorEncrypted: 'Ce PDF est protégé par un mot de passe : déverrouillez-le d’abord avec l’outil « Déverrouiller un PDF ».',
    errorSave: 'L’enregistrement a échoué. Vérifiez qu’aucun champ ne porte le nom d’un champ existant, puis réessayez.',
    errorDetect: 'La détection a échoué sur ce document ; les outils de placement restent disponibles.',
    pageLabel: (n) => `p. ${n}`,
  },
  de: {
    dropLabel: 'Legen Sie das PDF ab, das ein Formular werden soll',
    dropHint: 'Ein Formular zum Ausdrucken, ein Vertrag, ein Anmeldeblatt…',
    blankStart: 'Mit einer leeren Seite beginnen',
    blankHint: 'Eine leere A4-Seite, um ein Formular von Grund auf zu gestalten.',
    pages: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    existingFields: (n) => `Dieses PDF enthält bereits ${n} Feld${n > 1 ? 'er' : ''}: ${n > 1 ? 'Sie bleiben' : 'Es bleibt'} erhalten.`,
    removeFile: 'Entfernen',
    tools: {
      selection: 'Auswahl',
      texte: 'Text',
      zone: 'Textbereich',
      case: 'Kontrollkästchen',
      radio: 'Einfachauswahl',
      liste: 'Dropdown-Liste',
      multiliste: 'Mehrfachauswahlliste',
      date: 'Datum',
      signature: 'Unterschrift',
      bouton: 'Schaltfläche',
    },
    hints: {
      selection: 'Klicken Sie auf ein Feld, um es zu verschieben, seine Grösse zu ändern oder seine Eigenschaften festzulegen. Die Pfeiltasten verschieben es punktgenau.',
      texte: 'Ziehen Sie ein Rechteck auf der Seite auf oder klicken Sie für ein einzeiliges Feld.',
      zone: 'Ziehen Sie ein Rechteck auf: Der eingegebene Text kann mehrere Zeilen umfassen.',
      case: 'Klicken Sie an die Stelle des Kästchens.',
      radio: 'Setzen Sie jede Option einer Gruppe: Nur eine kann ausgewählt werden.',
      liste: 'Setzen Sie die Liste und tragen Sie dann ihre Einträge im Eigenschaftenbereich ein.',
      multiliste: 'Ziehen Sie den Rahmen der Liste auf: Es können mehrere Einträge gleichzeitig ausgewählt werden.',
      date: 'Setzen Sie das Feld: In Programmen, die es unterstützen, wird das Datum bei der Eingabe geprüft.',
      signature: 'Setzen Sie den Bereich, in dem unterschrieben wird (elektronisch oder mit Zertifikat).',
      bouton: 'Klicken Sie, um die Schaltfläche zu setzen, und wählen Sie dann ihre Aktion und ihre Beschriftung im Eigenschaftenbereich.',
    },
    detect: 'Felder erkennen',
    detecting: (p, n) => `Seite ${p} von ${n} wird analysiert…`,
    detected: (n) => `${n} Feld${n > 1 ? 'er' : ''} vorgeschlagen: Prüfen Sie Namen und Positionen vor dem Speichern.`,
    detectedNone: 'Keine auszufüllenden Stellen gefunden: Setzen Sie die Felder mit den Werkzeugen oben selbst.',
    prevPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    pageIndicator: (p, n) => `Seite ${p} / ${n}`,
    appearanceLabel: 'Aussehen der Felder',
    appearanceHint: 'Hervorgehoben passt zu den meisten Formularen; unsichtbar, wenn Linien und Kästchen bereits gedruckt sind.',
    appearance: { cadre: 'Umrandet', fond: 'Hervorgehoben', invisible: 'Unsichtbar' },
    fieldsHeading: (n) => `${n} Feld${n > 1 ? 'er' : ''}`,
    noFields: 'Noch keine Felder.',
    propsHeading: 'Feldeigenschaften',
    nameLabel: 'Feldname',
    optionValueLabel: 'Wert dieser Option',
    groupLabel: 'Gruppe',
    groupHint: 'Die Optionen einer Gruppe schliessen sich gegenseitig aus.',
    typeLabel: 'Typ',
    requiredLabel: 'Pflichtfeld',
    tooltipLabel: 'Quickinfo',
    tooltipHint: 'Hilfetext beim Überfahren, von Screenreadern vorgelesen.',
    defaultLabel: 'Standardwert',
    fontSizeLabel: 'Schriftgrösse',
    fontAuto: 'Automatisch',
    alignLabel: 'Ausrichtung',
    alignLeft: 'Links',
    alignCenter: 'Mitte',
    alignRight: 'Rechts',
    maxLengthLabel: 'Maximale Zeichenzahl',
    maxLengthHint: '0 = unbegrenzt.',
    combLabel: 'Ein Zeichen pro Kästchen',
    combHint: 'Für eine PLZ oder AHV-Nummer: erfordert eine maximale Zeichenzahl.',
    dateFormatLabel: 'Datumsformat',
    choicesLabel: 'Auswahlmöglichkeiten',
    choicesHint: 'Eine pro Zeile.',
    freeEntryLabel: 'Andere Antwort erlauben',
    checkedLabel: 'Standardmässig ausgewählt',
    actionLabel: 'Aktion der Schaltfläche',
    actionButtons: { imprimer: 'Drucken', effacer: 'Formular leeren', envoyer: 'Per E-Mail senden' },
    buttonLabelText: 'Beschriftung der Schaltfläche',
    buttonEmailLabel: 'E-Mail-Adresse des Empfängers',
    buttonEmailHint: 'Das PDF-Programm der Person öffnet ihr E-Mail-Programm mit dem ausgefüllten Formular als Anhang; VellumPDF versendet es nie selbst.',
    duplicate: 'Duplizieren',
    remove: 'Löschen',
    removeAria: 'Dieses Feld löschen',
    defaultNames: {
      texte: 'Text',
      zone: 'Kommentar',
      case: 'Kästchen',
      radio: 'Option',
      liste: 'Liste',
      multiliste: 'Mehrfachliste',
      date: 'Datum',
      signature: 'Unterschrift',
      bouton: 'Schaltfläche',
    },
    defaultGroup: 'Auswahl',
    signatureMark: 'Unterschrift',
    keyboardHint: 'Entf löscht das gewählte Feld; Esc kehrt zur Auswahl zurück.',
    save: 'Formular speichern',
    backToFields: 'Zurück zu den Feldern',
    busy: 'Felder werden ins PDF geschrieben…',
    errorOpen: 'Dieses PDF lässt sich nicht öffnen. Prüfen Sie, ob die Datei gültig ist.',
    errorEncrypted: 'Dieses PDF ist passwortgeschützt: Entsperren Sie es zuerst mit dem Werkzeug „PDF entsperren“.',
    errorSave: 'Das Speichern ist fehlgeschlagen. Prüfen Sie, dass kein Feld den Namen eines bestehenden Feldes trägt, und versuchen Sie es erneut.',
    errorDetect: 'Die Erkennung ist bei diesem Dokument fehlgeschlagen; die Platzierungswerkzeuge bleiben verfügbar.',
    pageLabel: (n) => `S. ${n}`,
  },
  it: {
    dropLabel: 'Depositi il PDF da trasformare in modulo',
    dropHint: 'Un modulo da stampare, un contratto, una scheda d’iscrizione…',
    blankStart: 'Partire da una pagina bianca',
    blankHint: 'Una pagina A4 vuota, per comporre un modulo da zero.',
    pages: (n) => `${n} pagin${n > 1 ? 'e' : 'a'}`,
    existingFields: (n) => `Questo PDF contiene già ${n} camp${n > 1 ? 'i: vengono conservati' : 'o: viene conservato'}.`,
    removeFile: 'Rimuovi',
    tools: {
      selection: 'Selezione',
      texte: 'Testo',
      zone: 'Area di testo',
      case: 'Casella di controllo',
      radio: 'Scelta singola',
      liste: 'Elenco a discesa',
      multiliste: 'Elenco a scelta multipla',
      date: 'Data',
      signature: 'Firma',
      bouton: 'Pulsante',
    },
    hints: {
      selection: 'Clicchi un campo per spostarlo, ridimensionarlo o regolarne le proprietà. Le frecce della tastiera lo spostano al punto.',
      texte: 'Tracci un rettangolo sulla pagina, oppure clicchi per posare un campo di una riga.',
      zone: 'Tracci un rettangolo: il testo inserito potrà occupare più righe.',
      case: 'Clicchi nel punto della casella.',
      radio: 'Posi ogni opzione di uno stesso gruppo: se ne potrà scegliere una sola.',
      liste: 'Posi l’elenco, poi scriva le scelte nel pannello delle proprietà.',
      multiliste: 'Tracci il riquadro dell’elenco: sarà possibile selezionare più scelte insieme.',
      date: 'Posi il campo: nei programmi che lo consentono la data verrà controllata durante l’inserimento.',
      signature: 'Posi la zona in cui la persona firmerà (firma elettronica o certificato).',
      bouton: 'Clicchi per posare il pulsante, poi scelga la sua azione e la sua etichetta nel pannello delle proprietà.',
    },
    detect: 'Rileva i campi',
    detecting: (p, n) => `Analisi della pagina ${p} di ${n}…`,
    detected: (n) => `${n} camp${n > 1 ? 'i proposti' : 'o proposto'}: verifichi nomi e posizioni prima di salvare.`,
    detectedNone: 'Nessuna zona da compilare individuata: posi i campi con gli strumenti qui sopra.',
    prevPage: 'Pagina precedente',
    nextPage: 'Pagina successiva',
    pageIndicator: (p, n) => `Pagina ${p} / ${n}`,
    appearanceLabel: 'Aspetto dei campi',
    appearanceHint: 'Evidenziato va bene per la maggior parte dei moduli; invisibile, quando righe e caselle sono già stampate.',
    appearance: { cadre: 'Bordato', fond: 'Evidenziato', invisible: 'Invisibile' },
    fieldsHeading: (n) => `${n} camp${n > 1 ? 'i' : 'o'}`,
    noFields: 'Ancora nessun campo.',
    propsHeading: 'Proprietà del campo',
    nameLabel: 'Nome del campo',
    optionValueLabel: 'Valore di questa opzione',
    groupLabel: 'Gruppo',
    groupHint: 'Le opzioni di uno stesso gruppo si escludono a vicenda.',
    typeLabel: 'Tipo',
    requiredLabel: 'Obbligatorio',
    tooltipLabel: 'Descrizione comando',
    tooltipHint: 'Aiuto mostrato al passaggio del mouse, letto dai lettori di schermo.',
    defaultLabel: 'Valore predefinito',
    fontSizeLabel: 'Dimensione del testo',
    fontAuto: 'Automatica',
    alignLabel: 'Allineamento',
    alignLeft: 'Sinistra',
    alignCenter: 'Centro',
    alignRight: 'Destra',
    maxLengthLabel: 'Numero massimo di caratteri',
    maxLengthHint: '0 = senza limite.',
    combLabel: 'Un carattere per casella',
    combHint: 'Per un NPA o un numero AVS: richiede un numero massimo di caratteri.',
    dateFormatLabel: 'Formato della data',
    choicesLabel: 'Scelte proposte',
    choicesHint: 'Una scelta per riga.',
    freeEntryLabel: 'Consentire un’altra risposta',
    checkedLabel: 'Selezionato per impostazione predefinita',
    actionLabel: 'Azione del pulsante',
    actionButtons: { imprimer: 'Stampa', effacer: 'Svuota il modulo', envoyer: 'Invia per e-mail' },
    buttonLabelText: 'Etichetta del pulsante',
    buttonEmailLabel: 'Indirizzo e-mail di destinazione',
    buttonEmailHint: 'Il lettore PDF della persona apre la sua posta con il modulo compilato in allegato; VellumPDF non lo invia mai da sé.',
    duplicate: 'Duplica',
    remove: 'Elimina',
    removeAria: 'Elimina questo campo',
    defaultNames: {
      texte: 'Testo',
      zone: 'Commento',
      case: 'Casella',
      radio: 'Opzione',
      liste: 'Elenco',
      multiliste: 'Elenco multiplo',
      date: 'Data',
      signature: 'Firma',
      bouton: 'Pulsante',
    },
    defaultGroup: 'Scelta',
    signatureMark: 'Firma',
    keyboardHint: 'Canc elimina il campo scelto; Esc torna alla selezione.',
    save: 'Salva il modulo',
    backToFields: 'Tornare ai campi',
    busy: 'Scrittura dei campi nel PDF…',
    errorOpen: 'Impossibile aprire questo PDF. Verifichi che si tratti di un file valido.',
    errorEncrypted: 'Questo PDF è protetto da password: lo sblocchi prima con lo strumento «Sbloccare un PDF».',
    errorSave: 'Il salvataggio non è riuscito. Verifichi che nessun campo porti il nome di un campo esistente e riprovi.',
    errorDetect: 'Il rilevamento non è riuscito su questo documento; gli strumenti di posa restano disponibili.',
    pageLabel: (n) => `p. ${n}`,
  },
  en: {
    dropLabel: 'Drop the PDF to turn into a form',
    dropHint: 'A printable form, a contract, a registration sheet…',
    blankStart: 'Start from a blank page',
    blankHint: 'An empty A4 page, to build a form from scratch.',
    pages: (n) => `${n} page${n > 1 ? 's' : ''}`,
    existingFields: (n) => `This PDF already has ${n} field${n > 1 ? 's' : ''}: ${n > 1 ? 'they are' : 'it is'} kept.`,
    removeFile: 'Remove',
    tools: {
      selection: 'Select',
      texte: 'Text',
      zone: 'Text area',
      case: 'Checkbox',
      radio: 'Single choice',
      liste: 'Drop-down list',
      multiliste: 'Multi-select list',
      date: 'Date',
      signature: 'Signature',
      bouton: 'Button',
    },
    hints: {
      selection: 'Click a field to move it, resize it or set its properties. The arrow keys nudge it point by point.',
      texte: 'Drag a rectangle on the page, or click to place a single-line field.',
      zone: 'Drag a rectangle: the text typed in can span several lines.',
      case: 'Click where the box should go.',
      radio: 'Place each option of a group: only one can be ticked.',
      liste: 'Place the list, then type its choices in the properties panel.',
      multiliste: 'Drag a rectangle for the list: several choices can be selected at once.',
      date: 'Place the field: readers that support it check the date as it is typed.',
      signature: 'Place the area where the person will sign (electronic signature or certificate).',
      bouton: 'Click to place the button, then choose its action and its caption in the properties panel.',
    },
    detect: 'Detect fields',
    detecting: (p, n) => `Analysing page ${p} of ${n}…`,
    detected: (n) => `${n} field${n > 1 ? 's' : ''} suggested: check names and positions before saving.`,
    detectedNone: 'No fill-in area found: place the fields yourself with the tools above.',
    prevPage: 'Previous page',
    nextPage: 'Next page',
    pageIndicator: (p, n) => `Page ${p} / ${n}`,
    appearanceLabel: 'Field appearance',
    appearanceHint: 'Highlighted suits most forms; invisible, when lines and boxes are already printed.',
    appearance: { cadre: 'Outlined', fond: 'Highlighted', invisible: 'Invisible' },
    fieldsHeading: (n) => `${n} field${n > 1 ? 's' : ''}`,
    noFields: 'No fields yet.',
    propsHeading: 'Field properties',
    nameLabel: 'Field name',
    optionValueLabel: 'Value of this option',
    groupLabel: 'Group',
    groupHint: 'Options in the same group exclude each other.',
    typeLabel: 'Type',
    requiredLabel: 'Required',
    tooltipLabel: 'Tooltip',
    tooltipHint: 'Help shown on hover, read out by screen readers.',
    defaultLabel: 'Default value',
    fontSizeLabel: 'Text size',
    fontAuto: 'Automatic',
    alignLabel: 'Alignment',
    alignLeft: 'Left',
    alignCenter: 'Centre',
    alignRight: 'Right',
    maxLengthLabel: 'Maximum number of characters',
    maxLengthHint: '0 = no limit.',
    combLabel: 'One character per box',
    combHint: 'For a postcode or an ID number: needs a maximum number of characters.',
    dateFormatLabel: 'Date format',
    choicesLabel: 'Choices offered',
    choicesHint: 'One choice per line.',
    freeEntryLabel: 'Allow another answer',
    checkedLabel: 'Ticked by default',
    actionLabel: 'Button action',
    actionButtons: { imprimer: 'Print', effacer: 'Clear the form', envoyer: 'Send by email' },
    buttonLabelText: 'Button caption',
    buttonEmailLabel: 'Destination email address',
    buttonEmailHint: 'The person’s PDF reader opens their email software with the filled form attached; VellumPDF never sends it itself.',
    duplicate: 'Duplicate',
    remove: 'Delete',
    removeAria: 'Delete this field',
    defaultNames: {
      texte: 'Text',
      zone: 'Comment',
      case: 'Checkbox',
      radio: 'Option',
      liste: 'List',
      multiliste: 'Multi-select list',
      date: 'Date',
      signature: 'Signature',
      bouton: 'Button',
    },
    defaultGroup: 'Choice',
    signatureMark: 'Signature',
    keyboardHint: 'Delete removes the chosen field; Esc goes back to Select.',
    save: 'Save the form',
    backToFields: 'Back to the fields',
    busy: 'Writing the fields into the PDF…',
    errorOpen: 'This PDF could not be opened. Check that the file is valid.',
    errorEncrypted: 'This PDF is password-protected: unlock it first with the “Unlock a PDF” tool.',
    errorSave: 'Saving failed. Check that no field has the name of an existing field, then try again.',
    errorDetect: 'Detection failed on this document; the placement tools are still available.',
    pageLabel: (n) => `p. ${n}`,
  },
  es: {
    dropLabel: 'Suelte el PDF que quiere convertir en formulario',
    dropHint: 'Un formulario para imprimir, un contrato, una hoja de inscripción…',
    blankStart: 'Empezar con una página en blanco',
    blankHint: 'Una página A4 vacía, para crear un formulario desde cero.',
    pages: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    existingFields: (n) => `Este PDF ya contiene ${n} campo${n !== 1 ? 's: se conservan' : ': se conserva'}.`,
    removeFile: 'Quitar',
    tools: {
      selection: 'Selección',
      texte: 'Texto',
      zone: 'Área de texto',
      case: 'Casilla',
      radio: 'Opción única',
      liste: 'Lista desplegable',
      multiliste: 'Lista de selección múltiple',
      date: 'Fecha',
      signature: 'Firma',
      bouton: 'Botón',
    },
    hints: {
      selection: 'Haga clic en un campo para moverlo, cambiar su tamaño o ajustar sus propiedades. Las flechas del teclado lo desplazan punto a punto.',
      texte: 'Dibuje un rectángulo en la página, o haga clic para colocar un campo de una línea.',
      zone: 'Dibuje un rectángulo: el texto escrito podrá ocupar varias líneas.',
      case: 'Haga clic donde debe ir la casilla.',
      radio: 'Coloque cada opción de un mismo grupo: solo se podrá marcar una.',
      liste: 'Coloque la lista y escriba luego sus opciones en el panel de propiedades.',
      multiliste: 'Dibuje el rectángulo de la lista: se podrán seleccionar varias opciones a la vez.',
      date: 'Coloque el campo: en los lectores que lo admiten, la fecha se comprueba al escribirla.',
      signature: 'Coloque la zona donde firmará la persona (firma electrónica o certificado).',
      bouton: 'Haga clic para colocar el botón y luego elija su acción y su texto en el panel de propiedades.',
    },
    detect: 'Detectar los campos',
    detecting: (p, n) => `Analizando la página ${p} de ${n}…`,
    detected: (n) => `${n} campo${n !== 1 ? 's propuestos' : ' propuesto'}: revise nombres y posiciones antes de guardar.`,
    detectedNone: 'No se encontró ninguna zona para rellenar: coloque los campos usted mismo con las herramientas de arriba.',
    prevPage: 'Página anterior',
    nextPage: 'Página siguiente',
    pageIndicator: (p, n) => `Página ${p} / ${n}`,
    appearanceLabel: 'Aspecto de los campos',
    appearanceHint: 'Resaltado conviene a la mayoría de los formularios; invisible, cuando las líneas y casillas ya están impresas.',
    appearance: { cadre: 'Con borde', fond: 'Resaltado', invisible: 'Invisible' },
    fieldsHeading: (n) => `${n} campo${n !== 1 ? 's' : ''}`,
    noFields: 'Todavía no hay campos.',
    propsHeading: 'Propiedades del campo',
    nameLabel: 'Nombre del campo',
    optionValueLabel: 'Valor de esta opción',
    groupLabel: 'Grupo',
    groupHint: 'Las opciones de un mismo grupo se excluyen entre sí.',
    typeLabel: 'Tipo',
    requiredLabel: 'Obligatorio',
    tooltipLabel: 'Información sobre herramientas',
    tooltipHint: 'Ayuda que aparece al pasar el ratón, leída por los lectores de pantalla.',
    defaultLabel: 'Valor predeterminado',
    fontSizeLabel: 'Tamaño del texto',
    fontAuto: 'Automático',
    alignLabel: 'Alineación',
    alignLeft: 'Izquierda',
    alignCenter: 'Centro',
    alignRight: 'Derecha',
    maxLengthLabel: 'Número máximo de caracteres',
    maxLengthHint: '0 = sin límite.',
    combLabel: 'Un carácter por casilla',
    combHint: 'Para un código postal o un número de identificación: exige un número máximo de caracteres.',
    dateFormatLabel: 'Formato de la fecha',
    choicesLabel: 'Opciones propuestas',
    choicesHint: 'Una opción por línea.',
    freeEntryLabel: 'Permitir otra respuesta',
    checkedLabel: 'Marcado por defecto',
    actionLabel: 'Acción del botón',
    actionButtons: { imprimer: 'Imprimir', effacer: 'Borrar el formulario', envoyer: 'Enviar por correo electrónico' },
    buttonLabelText: 'Texto del botón',
    buttonEmailLabel: 'Dirección de correo de destino',
    buttonEmailHint: 'El lector de PDF de la persona abre su programa de correo con el formulario rellenado como adjunto; VellumPDF nunca lo envía por sí mismo.',
    duplicate: 'Duplicar',
    remove: 'Eliminar',
    removeAria: 'Eliminar este campo',
    defaultNames: {
      texte: 'Texto',
      zone: 'Comentario',
      case: 'Casilla',
      radio: 'Opción',
      liste: 'Lista',
      multiliste: 'Lista múltiple',
      date: 'Fecha',
      signature: 'Firma',
      bouton: 'Botón',
    },
    defaultGroup: 'Elección',
    signatureMark: 'Firma',
    keyboardHint: 'Supr borra el campo elegido; Esc vuelve a la selección.',
    save: 'Guardar el formulario',
    backToFields: 'Volver a los campos',
    busy: 'Escribiendo los campos en el PDF…',
    errorOpen: 'No se puede abrir este PDF. Compruebe que se trata de un archivo válido.',
    errorEncrypted: 'Este PDF está protegido con contraseña: desbloquéelo primero con la herramienta «Desbloquear un PDF».',
    errorSave: 'No se pudo guardar. Compruebe que ningún campo tenga el nombre de un campo existente y vuelva a intentarlo.',
    errorDetect: 'La detección falló en este documento; las herramientas de colocación siguen disponibles.',
    pageLabel: (n) => `p. ${n}`,
  },
  pt: {
    dropLabel: 'Solte o PDF que quer transformar em formulário',
    dropHint: 'Um formulário para imprimir, um contrato, uma ficha de inscrição…',
    blankStart: 'Começar com uma página em branco',
    blankHint: 'Uma página A4 vazia, para criar um formulário do zero.',
    pages: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    existingFields: (n) => `Este PDF já contém ${n} campo${n !== 1 ? 's: eles são mantidos' : ': ele é mantido'}.`,
    removeFile: 'Remover',
    tools: {
      selection: 'Seleção',
      texte: 'Texto',
      zone: 'Área de texto',
      case: 'Caixa de seleção',
      radio: 'Escolha única',
      liste: 'Lista suspensa',
      multiliste: 'Lista de seleção múltipla',
      date: 'Data',
      signature: 'Assinatura',
      bouton: 'Botão',
    },
    hints: {
      selection: 'Clique em um campo para movê-lo, redimensioná-lo ou ajustar as propriedades. As setas do teclado o deslocam ponto a ponto.',
      texte: 'Desenhe um retângulo na página, ou clique para colocar um campo de uma linha.',
      zone: 'Desenhe um retângulo: o texto digitado poderá ocupar várias linhas.',
      case: 'Clique onde deve ficar a caixa.',
      radio: 'Coloque cada opção de um mesmo grupo: só uma poderá ser marcada.',
      liste: 'Coloque a lista e depois escreva as opções no painel de propriedades.',
      multiliste: 'Desenhe o retângulo da lista: será possível selecionar várias opções ao mesmo tempo.',
      date: 'Coloque o campo: nos leitores que permitem, a data é verificada durante a digitação.',
      signature: 'Coloque a área onde a pessoa vai assinar (assinatura eletrônica ou certificado).',
      bouton: 'Clique para colocar o botão e depois escolha a ação e o texto dele no painel de propriedades.',
    },
    detect: 'Detectar os campos',
    detecting: (p, n) => `Analisando a página ${p} de ${n}…`,
    detected: (n) => `${n} campo${n !== 1 ? 's propostos' : ' proposto'}: confira nomes e posições antes de salvar.`,
    detectedNone: 'Nenhuma área para preencher foi encontrada: coloque os campos você mesmo com as ferramentas acima.',
    prevPage: 'Página anterior',
    nextPage: 'Próxima página',
    pageIndicator: (p, n) => `Página ${p} / ${n}`,
    appearanceLabel: 'Aparência dos campos',
    appearanceHint: 'Destacado serve para a maioria dos formulários; invisível, quando as linhas e caixas já estão impressas.',
    appearance: { cadre: 'Com borda', fond: 'Destacado', invisible: 'Invisível' },
    fieldsHeading: (n) => `${n} campo${n !== 1 ? 's' : ''}`,
    noFields: 'Ainda não há campos.',
    propsHeading: 'Propriedades do campo',
    nameLabel: 'Nome do campo',
    optionValueLabel: 'Valor desta opção',
    groupLabel: 'Grupo',
    groupHint: 'As opções de um mesmo grupo se excluem.',
    typeLabel: 'Tipo',
    requiredLabel: 'Obrigatório',
    tooltipLabel: 'Dica de ferramenta',
    tooltipHint: 'Ajuda exibida ao passar o mouse, lida pelos leitores de tela.',
    defaultLabel: 'Valor padrão',
    fontSizeLabel: 'Tamanho do texto',
    fontAuto: 'Automático',
    alignLabel: 'Alinhamento',
    alignLeft: 'Esquerda',
    alignCenter: 'Centro',
    alignRight: 'Direita',
    maxLengthLabel: 'Número máximo de caracteres',
    maxLengthHint: '0 = sem limite.',
    combLabel: 'Um caractere por caixa',
    combHint: 'Para um CEP ou um número de documento: exige um número máximo de caracteres.',
    dateFormatLabel: 'Formato da data',
    choicesLabel: 'Opções oferecidas',
    choicesHint: 'Uma opção por linha.',
    freeEntryLabel: 'Permitir outra resposta',
    checkedLabel: 'Marcado por padrão',
    actionLabel: 'Ação do botão',
    actionButtons: { imprimer: 'Imprimir', effacer: 'Limpar o formulário', envoyer: 'Enviar por e-mail' },
    buttonLabelText: 'Texto do botão',
    buttonEmailLabel: 'Endereço de e-mail de destino',
    buttonEmailHint: 'O leitor de PDF da pessoa abre o programa de e-mail dela com o formulário preenchido em anexo; o VellumPDF nunca o envia por conta própria.',
    duplicate: 'Duplicar',
    remove: 'Excluir',
    removeAria: 'Excluir este campo',
    defaultNames: {
      texte: 'Texto',
      zone: 'Comentário',
      case: 'Caixa',
      radio: 'Opção',
      liste: 'Lista',
      multiliste: 'Lista múltipla',
      date: 'Data',
      signature: 'Assinatura',
      bouton: 'Botão',
    },
    defaultGroup: 'Escolha',
    signatureMark: 'Assinatura',
    keyboardHint: 'Delete apaga o campo escolhido; Esc volta à seleção.',
    save: 'Salvar o formulário',
    backToFields: 'Voltar aos campos',
    busy: 'Gravando os campos no PDF…',
    errorOpen: 'Não foi possível abrir este PDF. Verifique se o arquivo é válido.',
    errorEncrypted: 'Este PDF está protegido por senha: desbloqueie-o primeiro com a ferramenta «Desbloquear um PDF».',
    errorSave: 'Não foi possível salvar. Verifique se nenhum campo tem o nome de um campo existente e tente novamente.',
    errorDetect: 'A detecção falhou neste documento; as ferramentas de posicionamento continuam disponíveis.',
    pageLabel: (n) => `p. ${n}`,
  },
  hi: {
    dropLabel: 'फ़ॉर्म में बदलने वाली PDF यहाँ छोड़ें',
    dropHint: 'प्रिंट करने योग्य फ़ॉर्म, अनुबंध, पंजीकरण पत्र…',
    blankStart: 'खाली पृष्ठ से शुरू करें',
    blankHint: 'एक खाली A4 पृष्ठ, शून्य से फ़ॉर्म बनाने के लिए।',
    pages: (n) => `${n} पृष्ठ`,
    existingFields: (n) => `इस PDF में पहले से ${n} फ़ील्ड हैं: वे रखे जाते हैं।`,
    removeFile: 'हटाएँ',
    tools: {
      selection: 'चयन',
      texte: 'टेक्स्ट',
      zone: 'टेक्स्ट क्षेत्र',
      case: 'चेकबॉक्स',
      radio: 'एक विकल्प',
      liste: 'ड्रॉपडाउन सूची',
      multiliste: 'बहु-विकल्प सूची',
      date: 'तारीख़',
      signature: 'हस्ताक्षर',
      bouton: 'बटन',
    },
    hints: {
      selection: 'किसी फ़ील्ड को हिलाने, उसका आकार बदलने या उसके गुण सेट करने के लिए उस पर क्लिक करें। कीबोर्ड के तीर उसे बिंदु-दर-बिंदु ठीक करते हैं।',
      texte: 'पृष्ठ पर एक आयत खींचें, या एक पंक्ति का फ़ील्ड रखने के लिए क्लिक करें।',
      zone: 'एक आयत खींचें: लिखा गया टेक्स्ट कई पंक्तियों में आ सकेगा।',
      case: 'चेकबॉक्स की जगह पर क्लिक करें।',
      radio: 'एक ही समूह का हर विकल्प रखें: उनमें से सिर्फ़ एक चुना जा सकेगा।',
      liste: 'सूची रखें, फिर गुण पैनल में उसके विकल्प लिखें।',
      multiliste: 'सूची का फ़्रेम खींचें: एक साथ कई विकल्प चुने जा सकेंगे।',
      date: 'फ़ील्ड रखें: जिन रीडर में संभव है, उनमें तारीख़ लिखते समय जाँची जाएगी।',
      signature: 'वह क्षेत्र रखें जहाँ व्यक्ति हस्ताक्षर करेगा (इलेक्ट्रॉनिक हस्ताक्षर या प्रमाणपत्र)।',
      bouton: 'बटन रखने के लिए क्लिक करें, फिर गुण पैनल में उसकी क्रिया और नाम चुनें।',
    },
    detect: 'फ़ील्ड पहचानें',
    detecting: (p, n) => `पृष्ठ ${p} / ${n} का विश्लेषण हो रहा है…`,
    detected: (n) => `${n} फ़ील्ड सुझाए गए: सहेजने से पहले नाम और स्थान जाँच लें।`,
    detectedNone: 'भरने की कोई जगह नहीं मिली: ऊपर के टूल से फ़ील्ड खुद रखें।',
    prevPage: 'पिछला पृष्ठ',
    nextPage: 'अगला पृष्ठ',
    pageIndicator: (p, n) => `पृष्ठ ${p} / ${n}`,
    appearanceLabel: 'फ़ील्ड का रूप',
    appearanceHint: 'हाइलाइट किया हुआ ज़्यादातर फ़ॉर्म के लिए ठीक है; अदृश्य, जब रेखाएँ और खाने पहले से छपे हों।',
    appearance: { cadre: 'फ़्रेम वाला', fond: 'हाइलाइट किया हुआ', invisible: 'अदृश्य' },
    fieldsHeading: (n) => `${n} फ़ील्ड`,
    noFields: 'अभी कोई फ़ील्ड नहीं।',
    propsHeading: 'फ़ील्ड के गुण',
    nameLabel: 'फ़ील्ड का नाम',
    optionValueLabel: 'इस विकल्प का मान',
    groupLabel: 'समूह',
    groupHint: 'एक ही समूह के विकल्प एक-दूसरे को बाहर करते हैं।',
    typeLabel: 'प्रकार',
    requiredLabel: 'अनिवार्य',
    tooltipLabel: 'टूलटिप',
    tooltipHint: 'ऊपर ले जाने पर दिखने वाली सहायता, जिसे स्क्रीन रीडर पढ़ते हैं।',
    defaultLabel: 'डिफ़ॉल्ट मान',
    fontSizeLabel: 'टेक्स्ट का आकार',
    fontAuto: 'ऑटो',
    alignLabel: 'संरेखण',
    alignLeft: 'बाएँ',
    alignCenter: 'बीच में',
    alignRight: 'दाएँ',
    maxLengthLabel: 'अक्षरों की अधिकतम संख्या',
    maxLengthHint: '0 = बिना सीमा।',
    combLabel: 'हर खाने में एक अक्षर',
    combHint: 'पिन कोड, AVS नंबर के लिए: अक्षरों की अधिकतम संख्या ज़रूरी।',
    dateFormatLabel: 'तारीख़ का फ़ॉर्मेट',
    choicesLabel: 'दिए जाने वाले विकल्प',
    choicesHint: 'हर पंक्ति में एक विकल्प।',
    freeEntryLabel: 'दूसरा उत्तर लिखने दें',
    checkedLabel: 'डिफ़ॉल्ट रूप से चुना हुआ',
    actionLabel: 'बटन की क्रिया',
    actionButtons: { imprimer: 'प्रिंट करें', effacer: 'फ़ॉर्म मिटाएँ', envoyer: 'ईमेल से भेजें' },
    buttonLabelText: 'बटन का नाम',
    buttonEmailLabel: 'गंतव्य ईमेल पता',
    buttonEmailHint: 'व्यक्ति का PDF रीडर भरे हुए फ़ॉर्म को अटैचमेंट के रूप में लेकर उसका मेल ऐप खोलता है; VellumPDF उसे खुद कभी नहीं भेजता।',
    duplicate: 'डुप्लिकेट करें',
    remove: 'हटाएँ',
    removeAria: 'यह फ़ील्ड हटाएँ',
    defaultNames: {
      texte: 'टेक्स्ट',
      zone: 'टिप्पणी',
      case: 'चेकबॉक्स',
      radio: 'विकल्प',
      liste: 'सूची',
      multiliste: 'बहु-सूची',
      date: 'तारीख़',
      signature: 'हस्ताक्षर',
      bouton: 'बटन',
    },
    defaultGroup: 'विकल्प',
    signatureMark: 'हस्ताक्षर',
    keyboardHint: 'Delete चुने हुए फ़ील्ड को मिटाता है; Esc चयन पर लौटाता है।',
    save: 'फ़ॉर्म सहेजें',
    backToFields: 'फ़ील्ड पर लौटें',
    busy: 'फ़ील्ड PDF में लिखे जा रहे हैं…',
    errorOpen: 'यह PDF खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है: पहले इसे “PDF अनलॉक करें” टूल से अनलॉक करें।',
    errorSave: 'सहेजना विफल रहा। जाँच लें कि कोई फ़ील्ड किसी मौजूदा फ़ील्ड के नाम का नहीं है, फिर कोशिश करें।',
    errorDetect: 'इस दस्तावेज़ पर पहचान विफल रही; रखने वाले टूल फिर भी उपलब्ध हैं।',
    pageLabel: (n) => `पृ. ${n}`,
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد تحويله إلى نموذج',
    dropHint: 'نموذج قابل للطباعة، أو عقد، أو استمارة تسجيل…',
    blankStart: 'البدء من صفحة بيضاء',
    blankHint: 'صفحة A4 فارغة، لتصميم نموذج من الصفر.',
    pages: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    existingFields: (n) => `يحتوي ملف PDF هذا بالفعل على ${formaAr(n, 'حقل واحد', 'حقلين', 'حقول', 'حقلًا')}: ${n === 1 ? 'وهو محفوظ' : n === 2 ? 'وهما محفوظان' : 'وهي محفوظة'}.`,
    removeFile: 'إزالة',
    tools: {
      selection: 'تحديد',
      texte: 'نص',
      zone: 'منطقة نص',
      case: 'خانة اختيار',
      radio: 'اختيار واحد',
      liste: 'قائمة منسدلة',
      multiliste: 'قائمة متعددة الاختيارات',
      date: 'تاريخ',
      signature: 'توقيع',
      bouton: 'زر',
    },
    hints: {
      selection: 'انقر على حقل لنقله أو تغيير حجمه أو ضبط خصائصه. تضبطه أسهم لوحة المفاتيح بدقة النقطة.',
      texte: 'ارسم مستطيلًا على الصفحة، أو انقر لوضع حقل من سطر واحد.',
      zone: 'ارسم مستطيلًا: يمكن للنص المُدخَل أن يمتد على عدة أسطر.',
      case: 'انقر في موضع الخانة.',
      radio: 'ضع كل خيار من المجموعة نفسها: لا يمكن تحديد سوى خيار واحد.',
      liste: 'ضع القائمة، ثم اكتب خياراتها في لوحة الخصائص.',
      multiliste: 'ارسم إطار القائمة: يمكن تحديد عدة خيارات في الوقت نفسه.',
      date: 'ضع الحقل: يُتحقق من التاريخ عند إدخاله في القارئات التي تتيح ذلك.',
      signature: 'ضع المنطقة التي سيوقّع فيها الشخص (توقيع إلكتروني أو شهادة).',
      bouton: 'انقر لوضع الزر، ثم اختر إجراءه وتسميته في لوحة الخصائص.',
    },
    detect: 'اكتشاف الحقول',
    detecting: (p, n) => `جارٍ تحليل الصفحة ${p} من ${n}…`,
    detected: (n) => `الحقول المقترحة: ${n} — تحقق من الأسماء والمواضع قبل الحفظ.`,
    detectedNone: 'لم تُرصد أي منطقة للتعبئة: ضع الحقول بنفسك بالأدوات أعلاه.',
    prevPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    pageIndicator: (p, n) => `الصفحة ${p} / ${n}`,
    appearanceLabel: 'مظهر الحقول',
    appearanceHint: 'التظليل يناسب أغلب النماذج؛ وغير مرئي عندما تكون الخطوط والخانات مطبوعة أصلًا.',
    appearance: { cadre: 'بإطار', fond: 'مظلَّل', invisible: 'غير مرئي' },
    fieldsHeading: (n) => formaAr(n, 'حقل واحد', 'حقلان', 'حقول', 'حقلًا'),
    noFields: 'لا يوجد أي حقل حتى الآن.',
    propsHeading: 'خصائص الحقل',
    nameLabel: 'اسم الحقل',
    optionValueLabel: 'قيمة هذا الخيار',
    groupLabel: 'المجموعة',
    groupHint: 'تستبعد خيارات المجموعة الواحدة بعضها بعضًا.',
    typeLabel: 'النوع',
    requiredLabel: 'إلزامي',
    tooltipLabel: 'تلميح',
    tooltipHint: 'مساعدة تظهر عند تمرير المؤشر، ويقرؤها قارئ الشاشة.',
    defaultLabel: 'القيمة الافتراضية',
    fontSizeLabel: 'حجم النص',
    fontAuto: 'تلقائي',
    alignLabel: 'المحاذاة',
    alignLeft: 'يسار',
    alignCenter: 'وسط',
    alignRight: 'يمين',
    maxLengthLabel: 'العدد الأقصى للأحرف',
    maxLengthHint: '0 = بلا حد.',
    combLabel: 'حرف واحد في كل خانة',
    combHint: 'للرمز البريدي أو رقم AVS: يتطلب عددًا أقصى من الأحرف.',
    dateFormatLabel: 'صيغة التاريخ',
    choicesLabel: 'الخيارات المقترحة',
    choicesHint: 'خيار واحد في كل سطر.',
    freeEntryLabel: 'السماح بإجابة أخرى',
    checkedLabel: 'محدَّد افتراضيًا',
    actionLabel: 'إجراء الزر',
    actionButtons: { imprimer: 'طباعة', effacer: 'مسح النموذج', envoyer: 'إرسال بالبريد الإلكتروني' },
    buttonLabelText: 'تسمية الزر',
    buttonEmailLabel: 'عنوان البريد الإلكتروني للوجهة',
    buttonEmailHint: 'يفتح قارئ PDF لدى الشخص برنامج بريده مع النموذج المعبّأ كمرفق؛ ولا يرسله VellumPDF بنفسه أبدًا.',
    duplicate: 'تكرار',
    remove: 'حذف',
    removeAria: 'حذف هذا الحقل',
    defaultNames: {
      texte: 'نص',
      zone: 'تعليق',
      case: 'خانة',
      radio: 'خيار',
      liste: 'قائمة',
      multiliste: 'قائمة متعددة',
      date: 'تاريخ',
      signature: 'توقيع',
      bouton: 'زر',
    },
    defaultGroup: 'اختيار',
    signatureMark: 'توقيع',
    keyboardHint: 'يحذف Delete الحقل المحدَّد؛ ويعيد Esc إلى التحديد.',
    save: 'حفظ النموذج',
    backToFields: 'العودة إلى الحقول',
    busy: 'جارٍ كتابة الحقول في ملف PDF…',
    errorOpen: 'تعذّر فتح ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور: أزل الحماية أولًا بأداة «إزالة كلمة مرور PDF».',
    errorSave: 'فشل الحفظ. تأكد من أن أي حقل لا يحمل اسم حقل موجود، ثم أعد المحاولة.',
    errorDetect: 'فشل الاكتشاف في هذا المستند؛ وتبقى أدوات الوضع متاحة.',
    pageLabel: (n) => `ص. ${n}`,
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการเปลี่ยนเป็นแบบฟอร์ม',
    dropHint: 'แบบฟอร์มที่พิมพ์ได้ สัญญา ใบลงทะเบียน…',
    blankStart: 'เริ่มจากหน้าว่าง',
    blankHint: 'หน้า A4 ว่าง สำหรับสร้างแบบฟอร์มตั้งแต่ต้น',
    pages: (n) => `${n} หน้า`,
    existingFields: (n) => `PDF นี้มี ${n} ช่องอยู่แล้ว ระบบเก็บไว้`,
    removeFile: 'นำออก',
    tools: {
      selection: 'เลือก',
      texte: 'ข้อความ',
      zone: 'กล่องข้อความ',
      case: 'ช่องทำเครื่องหมาย',
      radio: 'ตัวเลือกเดียว',
      liste: 'รายการแบบเลื่อนลง',
      multiliste: 'รายการเลือกได้หลายข้อ',
      date: 'วันที่',
      signature: 'ลายเซ็น',
      bouton: 'ปุ่ม',
    },
    hints: {
      selection: 'คลิกช่องเพื่อย้าย ปรับขนาด หรือตั้งค่าคุณสมบัติ ลูกศรบนแป้นพิมพ์ปรับได้ละเอียดถึงระดับจุด',
      texte: 'วาดสี่เหลี่ยมบนหน้า หรือคลิกเพื่อวางช่องหนึ่งบรรทัด',
      zone: 'วาดสี่เหลี่ยม ข้อความที่พิมพ์จะมีได้หลายบรรทัด',
      case: 'คลิกตรงตำแหน่งของช่อง',
      radio: 'วางแต่ละตัวเลือกของกลุ่มเดียวกัน จะเลือกได้เพียงตัวเดียว',
      liste: 'วางรายการ แล้วเขียนตัวเลือกในแผงคุณสมบัติ',
      multiliste: 'วาดกรอบของรายการ จะเลือกได้หลายข้อพร้อมกัน',
      date: 'วางช่อง ระบบจะตรวจสอบวันที่ขณะกรอกในโปรแกรมอ่านที่รองรับ',
      signature: 'วางพื้นที่ที่ผู้ลงนามจะลงนาม (ลายมือชื่ออิเล็กทรอนิกส์หรือใบรับรอง)',
      bouton: 'คลิกเพื่อวางปุ่ม แล้วเลือกการดำเนินการและป้ายกำกับในแผงคุณสมบัติ',
    },
    detect: 'ตรวจจับช่อง',
    detecting: (p, n) => `กำลังวิเคราะห์หน้า ${p} จาก ${n}…`,
    detected: (n) => `เสนอ ${n} ช่อง โปรดตรวจสอบชื่อและตำแหน่งก่อนบันทึก`,
    detectedNone: 'ไม่พบพื้นที่ที่ต้องกรอก โปรดวางช่องเองด้วยเครื่องมือด้านบน',
    prevPage: 'หน้าก่อนหน้า',
    nextPage: 'หน้าถัดไป',
    pageIndicator: (p, n) => `หน้า ${p} / ${n}`,
    appearanceLabel: 'รูปลักษณ์ของช่อง',
    appearanceHint: 'ไฮไลต์เหมาะกับแบบฟอร์มส่วนใหญ่ ส่วนแบบมองไม่เห็นเหมาะเมื่อเส้นและช่องถูกพิมพ์ไว้แล้ว',
    appearance: { cadre: 'มีกรอบ', fond: 'ไฮไลต์', invisible: 'มองไม่เห็น' },
    fieldsHeading: (n) => `${n} ช่อง`,
    noFields: 'ยังไม่มีช่อง',
    propsHeading: 'คุณสมบัติของช่อง',
    nameLabel: 'ชื่อช่อง',
    optionValueLabel: 'ค่าของตัวเลือกนี้',
    groupLabel: 'กลุ่ม',
    groupHint: 'ตัวเลือกในกลุ่มเดียวกันเลือกพร้อมกันไม่ได้',
    typeLabel: 'ประเภท',
    requiredLabel: 'จำเป็นต้องกรอก',
    tooltipLabel: 'คำแนะนำ',
    tooltipHint: 'ข้อความช่วยเหลือที่แสดงเมื่อวางเมาส์ และโปรแกรมอ่านหน้าจออ่านให้ฟัง',
    defaultLabel: 'ค่าเริ่มต้น',
    fontSizeLabel: 'ขนาดข้อความ',
    fontAuto: 'อัตโนมัติ',
    alignLabel: 'การจัดแนว',
    alignLeft: 'ซ้าย',
    alignCenter: 'กึ่งกลาง',
    alignRight: 'ขวา',
    maxLengthLabel: 'จำนวนอักขระสูงสุด',
    maxLengthHint: '0 = ไม่จำกัด',
    combLabel: 'หนึ่งอักขระต่อหนึ่งช่อง',
    combHint: 'สำหรับรหัสไปรษณีย์หรือเลข AVS ต้องกำหนดจำนวนอักขระสูงสุด',
    dateFormatLabel: 'รูปแบบวันที่',
    choicesLabel: 'ตัวเลือกที่เสนอ',
    choicesHint: 'หนึ่งตัวเลือกต่อบรรทัด',
    freeEntryLabel: 'อนุญาตให้ตอบอย่างอื่น',
    checkedLabel: 'ทำเครื่องหมายไว้เป็นค่าเริ่มต้น',
    actionLabel: 'การดำเนินการของปุ่ม',
    actionButtons: { imprimer: 'พิมพ์', effacer: 'ล้างแบบฟอร์ม', envoyer: 'ส่งทางอีเมล' },
    buttonLabelText: 'ป้ายกำกับของปุ่ม',
    buttonEmailLabel: 'ที่อยู่อีเมลปลายทาง',
    buttonEmailHint: 'โปรแกรมอ่าน PDF ของผู้ใช้จะเปิดโปรแกรมอีเมลพร้อมแนบแบบฟอร์มที่กรอกแล้ว VellumPDF ไม่ส่งเอง',
    duplicate: 'ทำซ้ำ',
    remove: 'ลบ',
    removeAria: 'ลบช่องนี้',
    defaultNames: {
      texte: 'ข้อความ',
      zone: 'ความคิดเห็น',
      case: 'ช่อง',
      radio: 'ตัวเลือก',
      liste: 'รายการ',
      multiliste: 'รายการหลายข้อ',
      date: 'วันที่',
      signature: 'ลายเซ็น',
      bouton: 'ปุ่ม',
    },
    defaultGroup: 'ตัวเลือก',
    signatureMark: 'ลายเซ็น',
    keyboardHint: 'กด Delete เพื่อลบช่องที่เลือก กด Esc เพื่อกลับไปที่การเลือก',
    save: 'บันทึกแบบฟอร์ม',
    backToFields: 'กลับไปที่ช่อง',
    busy: 'กำลังเขียนช่องลงใน PDF…',
    errorOpen: 'เปิด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อนด้วยเครื่องมือ “ปลดล็อก PDF”',
    errorSave: 'บันทึกไม่สำเร็จ โปรดตรวจสอบว่าไม่มีช่องใดใช้ชื่อซ้ำกับช่องที่มีอยู่ แล้วลองอีกครั้ง',
    errorDetect: 'การตรวจจับล้มเหลวกับเอกสารนี้ เครื่องมือวางช่องยังใช้ได้',
    pageLabel: (n) => `น. ${n}`,
  },
  ja: {
    dropLabel: '書式にするPDFをここにドロップ',
    dropHint: '印刷用の書式、契約書、申込用紙など…',
    blankStart: '白紙のページから始める',
    blankHint: '空のA4ページから、ゼロでフォームを作ります。',
    pages: (n) => `${n}ページ`,
    existingFields: (n) => `このPDFには、すでに${n}個の項目があります。そのまま保持されます。`,
    removeFile: '削除',
    tools: {
      selection: '選択',
      texte: 'テキスト',
      zone: 'テキストエリア',
      case: 'チェックボックス',
      radio: 'ラジオボタン',
      liste: 'ドロップダウンリスト',
      multiliste: '複数選択リスト',
      date: '日付',
      signature: '署名',
      bouton: 'ボタン',
    },
    hints: {
      selection: '項目をクリックすると、移動、サイズ変更、プロパティの調整ができます。キーボードの矢印キーで1ポイントずつ動かせます。',
      texte: 'ページ上に四角形を描くか、クリックして1行の項目を置きます。',
      zone: '四角形を描きます。入力したテキストは、複数行にできます。',
      case: 'チェックボックスを置く場所をクリックしてください。',
      radio: '同じグループの選択肢を、それぞれ置いてください。選べるのは1つだけです。',
      liste: 'リストを置いてから、プロパティパネルで選択肢を入力します。',
      multiliste: 'リストの四角形を描きます。複数の選択肢を同時に選べるようになります。',
      date: '項目を置きます。対応しているビューアーでは、入力中に日付が検証されます。',
      signature: '署名してもらう範囲を置きます（電子署名または証明書）。',
      bouton: 'クリックしてボタンを置き、プロパティパネルで、動作とボタンのテキストを選びます。',
    },
    detect: '項目を検出',
    detecting: (p, n) => `${n}ページ中${p}ページ目を解析しています…`,
    detected: (n) => `提案された項目：${n}個。保存する前に、名前と位置をご確認ください。`,
    detectedNone: '記入する範囲は見つかりませんでした。上のツールで、項目を自分で配置してください。',
    prevPage: '前のページ',
    nextPage: '次のページ',
    pageIndicator: (p, n) => `${p} / ${n}ページ`,
    appearanceLabel: '項目の見た目',
    appearanceHint: '「強調表示」は、ほとんどの書式に向いています。「透明」は、線や枠がすでに印刷されている場合に使います。',
    appearance: { cadre: '枠付き', fond: '強調表示', invisible: '透明' },
    fieldsHeading: (n) => `${n}個の項目`,
    noFields: '項目は、まだありません。',
    propsHeading: '項目のプロパティ',
    nameLabel: '項目名',
    optionValueLabel: 'この選択肢の値',
    groupLabel: 'グループ',
    groupHint: '同じグループの選択肢は、互いに排他的です。',
    typeLabel: '種類',
    requiredLabel: '必須',
    tooltipLabel: 'ツールチップ',
    tooltipHint: 'マウスを重ねると表示されるヘルプです。スクリーンリーダーが読み上げます。',
    defaultLabel: '既定値',
    fontSizeLabel: '文字サイズ',
    fontAuto: '自動',
    alignLabel: '配置',
    alignLeft: '左',
    alignCenter: '中央',
    alignRight: '右',
    maxLengthLabel: '最大文字数',
    maxLengthHint: '0 = 制限なし。',
    combLabel: '1マスに1文字',
    combHint: '郵便番号や書類番号向けです。最大文字数の指定が必要です。',
    dateFormatLabel: '日付の形式',
    choicesLabel: '提示する選択肢',
    choicesHint: '1行に1つの選択肢。',
    freeEntryLabel: 'ほかの回答を許可',
    checkedLabel: '既定でチェックする',
    actionLabel: 'ボタンの動作',
    actionButtons: { imprimer: '印刷', effacer: 'フォームを消去', envoyer: 'メールで送信' },
    buttonLabelText: 'ボタンのテキスト',
    buttonEmailLabel: '送信先のメールアドレス',
    buttonEmailHint: '利用者のPDFビューアーが、入力済みのフォームを添付した状態で、その人のメールソフトを開きます。VellumPDFが自分で送信することはありません。',
    duplicate: '複製',
    remove: '削除',
    removeAria: 'この項目を削除',
    defaultNames: {
      texte: 'テキスト',
      zone: 'コメント',
      case: 'チェック',
      radio: '選択肢',
      liste: 'リスト',
      multiliste: '複数選択リスト',
      date: '日付',
      signature: '署名',
      bouton: 'ボタン',
    },
    defaultGroup: '選択',
    signatureMark: '署名',
    keyboardHint: 'Deleteキーで選択中の項目を削除、Escキーで選択に戻ります。',
    save: 'フォームを保存',
    backToFields: '項目に戻る',
    busy: '項目をPDFに書き込んでいます…',
    errorOpen: 'このPDFを開けませんでした。ファイルが有効かどうかご確認ください。',
    errorEncrypted: 'このPDFはパスワードで保護されています。先に「PDFのロックを解除」ツールで解除してください。',
    errorSave: '保存できませんでした。既存の項目と同じ名前の項目がないかご確認のうえ、もう一度お試しください。',
    errorDetect: 'このドキュメントでは検出に失敗しました。配置のツールは、引き続き使えます。',
    pageLabel: (n) => `${n}ページ`,
  },
  uk: {
    dropLabel: 'Перетягніть PDF, який хочете перетворити на форму',
    dropHint: 'Форма для друку, договір, анкета для реєстрації…',
    blankStart: 'Почати з порожньої сторінки',
    blankHint: 'Порожня сторінка A4, щоб створити форму з нуля.',
    pages: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    existingFields: (n) => `Цей PDF уже містить полів: ${n}. Їх збережено.`,
    removeFile: 'Видалити',
    tools: {
      selection: 'Вибір',
      texte: 'Текст',
      zone: 'Текстова ділянка',
      case: 'Прапорець',
      radio: 'Єдиний вибір',
      liste: 'Випадний список',
      multiliste: 'Список множинного вибору',
      date: 'Дата',
      signature: 'Підпис',
      bouton: 'Кнопка',
    },
    hints: {
      selection: 'Натисніть на поле, щоб перемістити його, змінити розмір чи налаштувати властивості. Стрілки клавіатури зсувають його по пункту.',
      texte: 'Намалюйте прямокутник на сторінці або натисніть, щоб розмістити однорядкове поле.',
      zone: 'Намалюйте прямокутник: введений текст зможе займати кілька рядків.',
      case: 'Натисніть там, де має бути прапорець.',
      radio: 'Розмістіть кожен варіант однієї групи: позначити можна буде лише один.',
      liste: 'Розмістіть список, а потім впишіть варіанти на панелі властивостей.',
      multiliste: 'Намалюйте прямокутник списку: можна буде вибрати кілька варіантів одночасно.',
      date: 'Розмістіть поле: у програмах, що це дозволяють, дата перевіряється під час введення.',
      signature: 'Розмістіть ділянку, де людина підписуватиме (електронний підпис чи сертифікат).',
      bouton: 'Натисніть, щоб розмістити кнопку, а потім виберіть її дію й текст на панелі властивостей.',
    },
    detect: 'Виявити поля',
    detecting: (p, n) => `Аналіз сторінки ${p} із ${n}…`,
    detected: (n) => `Запропоновано полів: ${n}. Перевірте імена й положення перед збереженням.`,
    detectedNone: 'Жодної ділянки для заповнення не знайдено: розмістіть поля самі за допомогою інструментів вище.',
    prevPage: 'Попередня сторінка',
    nextPage: 'Наступна сторінка',
    pageIndicator: (p, n) => `Сторінка ${p} / ${n}`,
    appearanceLabel: 'Вигляд полів',
    appearanceHint: 'Підсвічений підходить для більшості форм; невидимий, коли лінії й клітинки вже надруковані.',
    appearance: { cadre: 'З рамкою', fond: 'Підсвічений', invisible: 'Невидимий' },
    fieldsHeading: (n) => `Полів: ${n}`,
    noFields: 'Полів ще немає.',
    propsHeading: 'Властивості поля',
    nameLabel: 'Імʼя поля',
    optionValueLabel: 'Значення цього варіанта',
    groupLabel: 'Група',
    groupHint: 'Варіанти однієї групи виключають один одного.',
    typeLabel: 'Тип',
    requiredLabel: 'Обовʼязкове',
    tooltipLabel: 'Підказка',
    tooltipHint: 'Довідка, що показується під час наведення миші, її зачитують програми екранного читання.',
    defaultLabel: 'Значення за замовчуванням',
    fontSizeLabel: 'Розмір тексту',
    fontAuto: 'Автоматично',
    alignLabel: 'Вирівнювання',
    alignLeft: 'Ліворуч',
    alignCenter: 'По центру',
    alignRight: 'Праворуч',
    maxLengthLabel: 'Максимальна кількість символів',
    maxLengthHint: '0 = без обмеження.',
    combLabel: 'Один символ на клітинку',
    combHint: 'Для поштового індексу чи номера документа: потребує максимальної кількості символів.',
    dateFormatLabel: 'Формат дати',
    choicesLabel: 'Пропоновані варіанти',
    choicesHint: 'Один варіант на рядок.',
    freeEntryLabel: 'Дозволити іншу відповідь',
    checkedLabel: 'Позначено за замовчуванням',
    actionLabel: 'Дія кнопки',
    actionButtons: { imprimer: 'Друкувати', effacer: 'Очистити форму', envoyer: 'Надіслати електронною поштою' },
    buttonLabelText: 'Текст кнопки',
    buttonEmailLabel: 'Адреса електронної пошти призначення',
    buttonEmailHint: 'Програма для PDF на пристрої людини відкриває її поштову програму із заповненою формою у вкладенні; VellumPDF ніколи не надсилає її самостійно.',
    duplicate: 'Дублювати',
    remove: 'Видалити',
    removeAria: 'Видалити це поле',
    defaultNames: {
      texte: 'Текст',
      zone: 'Коментар',
      case: 'Прапорець',
      radio: 'Варіант',
      liste: 'Список',
      multiliste: 'Багаторядковий список',
      date: 'Дата',
      signature: 'Підпис',
      bouton: 'Кнопка',
    },
    defaultGroup: 'Вибір',
    signatureMark: 'Підпис',
    keyboardHint: 'Delete видаляє вибране поле; Esc повертає до вибору.',
    save: 'Зберегти форму',
    backToFields: 'Повернутися до полів',
    busy: 'Запис полів у PDF…',
    errorOpen: 'Не вдалося відкрити цей PDF. Перевірте, чи файл дійсний.',
    errorEncrypted: 'Цей PDF захищено паролем: спершу зніміть захист інструментом «Зняти пароль із PDF».',
    errorSave: 'Не вдалося зберегти. Перевірте, що жодне поле не має імені наявного поля, і спробуйте ще раз.',
    errorDetect: 'Виявлення не вдалося в цьому документі; інструменти розміщення залишаються доступними.',
    pageLabel: (n) => `с. ${n}`,
  },
  ko: {
    dropLabel: '양식으로 만들 PDF를 놓으세요',
    dropHint: '인쇄용 양식, 계약서, 신청서…',
    blankStart: '빈 페이지로 시작하기',
    blankHint: '빈 A4 페이지에서 양식을 처음부터 만듭니다.',
    pages: (n) => `${n}페이지`,
    existingFields: (n) => `이 PDF에는 이미 필드 ${n}개가 있으며 그대로 유지됩니다.`,
    removeFile: '제거',
    tools: {
      selection: '선택',
      texte: '텍스트',
      zone: '텍스트 영역',
      case: '체크박스',
      radio: '단일 선택',
      liste: '드롭다운 목록',
      multiliste: '다중 선택 목록',
      date: '날짜',
      signature: '서명',
      bouton: '버튼',
    },
    hints: {
      selection: '필드를 클릭하면 이동하거나 크기를 바꾸거나 속성을 조정할 수 있습니다. 키보드 화살표 키로 한 포인트씩 옮길 수 있습니다.',
      texte: '페이지에 사각형을 그리거나, 클릭하여 한 줄짜리 필드를 놓으세요.',
      zone: '사각형을 그리세요. 입력한 텍스트가 여러 줄에 걸쳐 들어갈 수 있습니다.',
      case: '체크박스를 놓을 위치를 클릭하세요.',
      radio: '같은 그룹의 선택 항목을 각각 놓으세요. 하나만 선택할 수 있습니다.',
      liste: '목록을 놓은 뒤 속성 패널에서 선택 항목을 입력하세요.',
      multiliste: '목록의 사각형을 그리세요. 여러 항목을 동시에 선택할 수 있습니다.',
      date: '필드를 놓으세요. 지원하는 뷰어에서는 입력하는 동안 날짜가 검증됩니다.',
      signature: '서명할 영역을 놓으세요(전자서명 또는 인증서).',
      bouton: '클릭하여 버튼을 놓은 뒤, 속성 패널에서 동작과 텍스트를 선택하세요.',
    },
    detect: '필드 자동 감지',
    detecting: (p, n) => `${n}페이지 중 ${p}페이지를 분석하는 중…`,
    detected: (n) => `제안된 필드 ${n}개: 저장하기 전에 이름과 위치를 확인하세요.`,
    detectedNone: '채울 영역을 찾지 못했습니다. 위의 도구로 직접 필드를 놓으세요.',
    prevPage: '이전 페이지',
    nextPage: '다음 페이지',
    pageIndicator: (p, n) => `${p} / ${n}페이지`,
    appearanceLabel: '필드 모양',
    appearanceHint: '대부분의 양식에는 「배경 강조」가 알맞습니다. 줄과 칸이 이미 인쇄되어 있다면 「보이지 않음」을 선택하세요.',
    appearance: { cadre: '테두리', fond: '배경 강조', invisible: '보이지 않음' },
    fieldsHeading: (n) => `필드 ${n}개`,
    noFields: '아직 필드가 없습니다.',
    propsHeading: '필드 속성',
    nameLabel: '필드 이름',
    optionValueLabel: '이 선택 항목의 값',
    groupLabel: '그룹',
    groupHint: '같은 그룹의 선택 항목은 서로 배타적입니다.',
    typeLabel: '유형',
    requiredLabel: '필수',
    tooltipLabel: '툴팁',
    tooltipHint: '마우스를 올리면 표시되는 도움말이며, 화면 낭독기가 읽어 줍니다.',
    defaultLabel: '기본값',
    fontSizeLabel: '텍스트 크기',
    fontAuto: '자동',
    alignLabel: '정렬',
    alignLeft: '왼쪽',
    alignCenter: '가운데',
    alignRight: '오른쪽',
    maxLengthLabel: '최대 글자 수',
    maxLengthHint: '0 = 제한 없음.',
    combLabel: '칸마다 한 글자',
    combHint: '우편번호나 문서 번호용입니다. 최대 글자 수를 지정해야 합니다.',
    dateFormatLabel: '날짜 형식',
    choicesLabel: '제공할 선택 항목',
    choicesHint: '한 줄에 항목 하나씩 입력하세요.',
    freeEntryLabel: '다른 답변 허용',
    checkedLabel: '기본으로 선택됨',
    actionLabel: '버튼 동작',
    actionButtons: { imprimer: '인쇄', effacer: '양식 지우기', envoyer: '이메일로 보내기' },
    buttonLabelText: '버튼 텍스트',
    buttonEmailLabel: '받는 이메일 주소',
    buttonEmailHint: '사용자의 PDF 뷰어가 작성된 양식을 첨부한 상태로 사용자의 메일 프로그램을 엽니다. VellumPDF가 직접 보내는 일은 없습니다.',
    duplicate: '복제',
    remove: '삭제',
    removeAria: '이 필드 삭제',
    defaultNames: {
      texte: '텍스트',
      zone: '의견',
      case: '체크박스',
      radio: '선택 항목',
      liste: '목록',
      multiliste: '다중 목록',
      date: '날짜',
      signature: '서명',
      bouton: '버튼',
    },
    defaultGroup: '선택',
    signatureMark: '서명',
    keyboardHint: 'Delete 키는 선택한 필드를 삭제하고, Esc 키는 선택 도구로 돌아갑니다.',
    save: '양식 저장',
    backToFields: '필드로 돌아가기',
    busy: 'PDF에 필드를 기록하는 중…',
    errorOpen: '이 PDF를 열 수 없습니다. 파일이 올바른지 확인해 주세요.',
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있습니다. 먼저 「PDF 잠금 해제」 도구로 잠금을 해제해 주세요.',
    errorSave: '저장할 수 없습니다. 기존 필드와 이름이 같은 필드가 없는지 확인하고 다시 시도해 주세요.',
    errorDetect: '이 문서에서는 감지에 실패했습니다. 배치 도구는 계속 사용할 수 있습니다.',
    pageLabel: (n) => `${n}쪽`,
  },
  ru: {
    dropLabel: 'Перетащите PDF, который нужно превратить в форму',
    dropHint: 'Печатная форма, договор, регистрационная анкета…',
    blankStart: 'Начать с пустой страницы',
    blankHint: 'Пустая страница A4, чтобы собрать форму с нуля.',
    pages: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    existingFields: (n) => `В этом PDF уже есть полей: ${n} — они сохраняются.`,
    removeFile: 'Убрать',
    tools: {
      selection: 'Выделение',
      texte: 'Текст',
      zone: 'Текстовая область',
      case: 'Флажок',
      radio: 'Единственный выбор',
      liste: 'Выпадающий список',
      multiliste: 'Список с множественным выбором',
      date: 'Дата',
      signature: 'Подпись',
      bouton: 'Кнопка',
    },
    hints: {
      selection: 'Нажмите на поле, чтобы переместить его, изменить размер или настроить свойства. Стрелки на клавиатуре сдвигают его с точностью до пункта.',
      texte: 'Обведите прямоугольник на странице или нажмите, чтобы поставить однострочное поле.',
      zone: 'Обведите прямоугольник: введённый текст сможет занимать несколько строк.',
      case: 'Нажмите на место, где должен быть флажок.',
      radio: 'Расставьте каждый вариант одной группы: можно будет отметить только один.',
      liste: 'Поставьте список, затем впишите его варианты на панели свойств.',
      multiliste: 'Обведите рамку списка: можно будет выбрать сразу несколько вариантов.',
      date: 'Поставьте поле: дата будет проверяться при вводе в программах просмотра, которые это позволяют.',
      signature: 'Поставьте область, где человек будет подписывать (электронная подпись или сертификат).',
      bouton: 'Нажмите, чтобы поставить кнопку, затем выберите её действие и подпись на панели свойств.',
    },
    detect: 'Найти поля',
    detecting: (p, n) => `Анализ страницы ${p} из ${n}…`,
    detected: (n) => `Предложено полей: ${n} — проверьте имена и положение перед сохранением.`,
    detectedNone: 'Областей для заполнения не найдено: расставьте поля сами с помощью инструментов выше.',
    prevPage: 'Предыдущая страница',
    nextPage: 'Следующая страница',
    pageIndicator: (p, n) => `Страница ${p} / ${n}`,
    appearanceLabel: 'Вид полей',
    appearanceHint: 'Подсвеченный подходит для большинства форм; невидимый — когда линии и клетки уже напечатаны.',
    appearance: { cadre: 'С рамкой', fond: 'Подсвеченный', invisible: 'Невидимый' },
    fieldsHeading: (n) => `${n} ${formaRu(n, 'поле', 'поля', 'полей')}`,
    noFields: 'Пока нет ни одного поля.',
    propsHeading: 'Свойства поля',
    nameLabel: 'Имя поля',
    optionValueLabel: 'Значение этого варианта',
    groupLabel: 'Группа',
    groupHint: 'Варианты одной группы исключают друг друга.',
    typeLabel: 'Тип',
    requiredLabel: 'Обязательное',
    tooltipLabel: 'Подсказка',
    tooltipHint: 'Справка, показываемая при наведении и читаемая программами чтения с экрана.',
    defaultLabel: 'Значение по умолчанию',
    fontSizeLabel: 'Размер текста',
    fontAuto: 'Автоматически',
    alignLabel: 'Выравнивание',
    alignLeft: 'По левому краю',
    alignCenter: 'По центру',
    alignRight: 'По правому краю',
    maxLengthLabel: 'Максимальное число символов',
    maxLengthHint: '0 = без ограничения.',
    combLabel: 'Один символ в клетке',
    combHint: 'Для почтового индекса (NPA), номера AVS: требует максимального числа символов.',
    dateFormatLabel: 'Формат даты',
    choicesLabel: 'Предлагаемые варианты',
    choicesHint: 'Один вариант на строку.',
    freeEntryLabel: 'Разрешить другой ответ',
    checkedLabel: 'Отмечено по умолчанию',
    actionLabel: 'Действие кнопки',
    actionButtons: { imprimer: 'Печать', effacer: 'Очистить форму', envoyer: 'Отправить по электронной почте' },
    buttonLabelText: 'Подпись на кнопке',
    buttonEmailLabel: 'Адрес электронной почты получателя',
    buttonEmailHint: 'Программа просмотра PDF у человека открывает его почтовую программу с заполненной формой во вложении; VellumPDF сам её никогда не отправляет.',
    duplicate: 'Дублировать',
    remove: 'Удалить',
    removeAria: 'Удалить это поле',
    defaultNames: {
      texte: 'Текст',
      zone: 'Комментарий',
      case: 'Флажок',
      radio: 'Вариант',
      liste: 'Список',
      multiliste: 'Множественный список',
      date: 'Дата',
      signature: 'Подпись',
      bouton: 'Кнопка',
    },
    defaultGroup: 'Выбор',
    signatureMark: 'Подпись',
    keyboardHint: 'Del стирает выбранное поле; Esc возвращает к выделению.',
    save: 'Сохранить форму',
    backToFields: 'Вернуться к полям',
    busy: 'Запись полей в PDF…',
    errorOpen: 'Не удалось открыть этот PDF. Убедитесь, что это действительно исправный файл.',
    errorEncrypted: 'Этот PDF защищён паролем: сначала снимите защиту инструментом «Снять пароль с PDF».',
    errorSave: 'Сохранить не удалось. Убедитесь, что ни одно поле не носит имя уже существующего поля, и повторите попытку.',
    errorDetect: 'Не удалось определить поля в этом документе; инструменты размещения остаются доступными.',
    pageLabel: (n) => `с. ${n}`,
  },
  zh: {
    dropLabel: '请放入要变成表单的 PDF',
    dropHint: '可打印的表格、合同、报名表……',
    blankStart: '从空白页开始',
    blankHint: '一张空白的 A4 页面，用于从零开始制作表单。',
    pages: (n) => `${n} 页`,
    existingFields: (n) => `此 PDF 已经包含 ${n} 个字段：这些字段会被保留。`,
    removeFile: '移除',
    tools: {
      selection: '选择',
      texte: '文本',
      zone: '文本区域',
      case: '复选框',
      radio: '单选项',
      liste: '下拉列表',
      multiliste: '多选列表',
      date: '日期',
      signature: '签名',
      bouton: '按钮',
    },
    hints: {
      selection: '点击某个字段，可移动它、调整大小或设置属性。键盘方向键可逐点微调。',
      texte: '在页面上画一个矩形，或点击以放置单行字段。',
      zone: '画一个矩形：输入的文字可以占多行。',
      case: '在复选框所在的位置点击。',
      radio: '依次放置同一组的每个选项：同一时间只能勾选其中一个。',
      liste: '先放置列表，再在属性面板中写下它的选项。',
      multiliste: '画出列表的框：可以同时选择多个选项。',
      date: '放置字段：在支持的阅读器中，输入时会检查日期。',
      signature: '放置签名区域，让对方在此签名（电子签名或证书）。',
      bouton: '点击以放置按钮，然后在属性面板中选择它的操作和标签。',
    },
    detect: '检测字段',
    detecting: (p, n) => `正在分析第 ${p} 页，共 ${n} 页…`,
    detected: (n) => `已建议 ${n} 个字段：保存之前，请核对名称和位置。`,
    detectedNone: '没有发现需要填写的区域：请使用上方的工具自行放置字段。',
    prevPage: '上一页',
    nextPage: '下一页',
    pageIndicator: (p, n) => `第 ${p} / ${n} 页`,
    appearanceLabel: '字段外观',
    appearanceHint: '“高亮”适合大多数表单；如果横线和方框已经印在页面上，请选“隐形”。',
    appearance: { cadre: '边框', fond: '高亮', invisible: '隐形' },
    fieldsHeading: (n) => `${n} 个字段`,
    noFields: '目前还没有字段。',
    propsHeading: '字段属性',
    nameLabel: '字段名称',
    optionValueLabel: '此选项的值',
    groupLabel: '分组',
    groupHint: '同一组的选项互斥。',
    typeLabel: '类型',
    requiredLabel: '必填',
    tooltipLabel: '提示文字',
    tooltipHint: '鼠标悬停时显示的帮助，屏幕阅读器也会朗读。',
    defaultLabel: '默认值',
    fontSizeLabel: '文字大小',
    fontAuto: '自动',
    alignLabel: '对齐方式',
    alignLeft: '左对齐',
    alignCenter: '居中',
    alignRight: '右对齐',
    maxLengthLabel: '最大字符数',
    maxLengthHint: '0 表示不限制。',
    combLabel: '每格一个字符',
    combHint: '适用于邮编、社保号码：需要设定最大字符数。',
    dateFormatLabel: '日期格式',
    choicesLabel: '可选项',
    choicesHint: '每行一个选项。',
    freeEntryLabel: '允许填写其他答案',
    checkedLabel: '默认勾选',
    actionLabel: '按钮操作',
    actionButtons: { imprimer: '打印', effacer: '清空表单', envoyer: '通过电子邮件发送' },
    buttonLabelText: '按钮标签',
    buttonEmailLabel: '收件人电子邮件地址',
    buttonEmailHint: '对方的 PDF 阅读器会打开其邮件程序，并把填写好的表单作为附件；VellumPDF 自己绝不会发送。',
    duplicate: '复制',
    remove: '删除',
    removeAria: '删除此字段',
    defaultNames: {
      texte: '文本',
      zone: '备注',
      case: '复选框',
      radio: '选项',
      liste: '列表',
      multiliste: '多选列表',
      date: '日期',
      signature: '签名',
      bouton: '按钮',
    },
    defaultGroup: '选择',
    signatureMark: '签名',
    keyboardHint: '按 Delete 键删除所选字段；按 Esc 键返回选择状态。',
    save: '保存表单',
    backToFields: '返回字段',
    busy: '正在把字段写入 PDF…',
    errorOpen: '无法打开此 PDF。请确认它是有效的文件。',
    errorEncrypted: '此 PDF 受密码保护：请先用“解除 PDF 密码”工具将其解除。',
    errorSave: '保存失败。请确认没有字段与已有字段重名，然后重试。',
    errorDetect: '此文档上的检测失败；放置字段的工具仍然可用。',
    pageLabel: (n) => `第 ${n} 页`,
  },
  pl: {
    dropLabel: 'Upuść plik PDF, który chcesz przekształcić w formularz',
    dropHint: 'Formularz do wydruku, umowa, karta zgłoszeniowa…',
    blankStart: 'Zacznij od pustej strony',
    blankHint: 'Pusta strona A4, aby stworzyć formularz od zera.',
    pages: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    existingFields: (n) => `Ten plik PDF zawiera już ${n} ${n === 1 ? 'pole: zostaje zachowane' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pola: zostają zachowane' : 'pól: zostają zachowane'}.`,
    removeFile: 'Usuń',
    tools: {
      selection: 'Zaznaczenie',
      texte: 'Tekst',
      zone: 'Obszar tekstowy',
      case: 'Pole wyboru',
      radio: 'Wybór jednokrotny',
      liste: 'Lista rozwijana',
      multiliste: 'Lista wielokrotnego wyboru',
      date: 'Data',
      signature: 'Podpis',
      bouton: 'Przycisk',
    },
    hints: {
      selection: 'Kliknij pole, aby je przenieść, zmienić rozmiar lub dostosować właściwości. Strzałki klawiatury przesuwają je punkt po punkcie.',
      texte: 'Narysuj prostokąt na stronie albo kliknij, aby umieścić pole jednowierszowe.',
      zone: 'Narysuj prostokąt: wpisany tekst będzie mógł zajmować kilka wierszy.',
      case: 'Kliknij miejsce, w którym ma być pole wyboru.',
      radio: 'Umieść każdą opcję tej samej grupy: tylko jedna będzie mogła być zaznaczona.',
      liste: 'Umieść listę, a następnie wpisz opcje w panelu właściwości.',
      multiliste: 'Narysuj prostokąt listy: będzie można zaznaczyć kilka opcji jednocześnie.',
      date: 'Umieść pole: w czytnikach, które na to pozwalają, data jest sprawdzana podczas wpisywania.',
      signature: 'Umieść obszar, w którym dana osoba złoży podpis (podpis elektroniczny lub certyfikat).',
      bouton: 'Kliknij, aby umieścić przycisk, a następnie wybierz jego działanie i tekst w panelu właściwości.',
    },
    detect: 'Wykryj pola',
    detecting: (p, n) => `Analizowanie strony ${p} z ${n}…`,
    detected: (n) => `${n} ${n === 1 ? 'zaproponowane pole' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'zaproponowane pola' : 'zaproponowanych pól'}: sprawdź nazwy i pozycje przed zapisaniem.`,
    detectedNone: 'Nie znaleziono żadnego obszaru do wypełnienia: umieść pola samodzielnie za pomocą narzędzi powyżej.',
    prevPage: 'Poprzednia strona',
    nextPage: 'Następna strona',
    pageIndicator: (p, n) => `Strona ${p} / ${n}`,
    appearanceLabel: 'Wygląd pól',
    appearanceHint: 'Wyróżnione nadaje się do większości formularzy; niewidoczne — gdy linie i pola są już wydrukowane.',
    appearance: { cadre: 'Z obramowaniem', fond: 'Wyróżnione', invisible: 'Niewidoczne' },
    fieldsHeading: (n) => `${n} ${n === 1 ? 'pole' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pola' : 'pól'}`,
    noFields: 'Nie ma jeszcze żadnych pól.',
    propsHeading: 'Właściwości pola',
    nameLabel: 'Nazwa pola',
    optionValueLabel: 'Wartość tej opcji',
    groupLabel: 'Grupa',
    groupHint: 'Opcje tej samej grupy wzajemnie się wykluczają.',
    typeLabel: 'Typ',
    requiredLabel: 'Wymagane',
    tooltipLabel: 'Podpowiedź',
    tooltipHint: 'Pomoc wyświetlana po najechaniu myszą, odczytywana przez czytniki ekranu.',
    defaultLabel: 'Wartość domyślna',
    fontSizeLabel: 'Rozmiar tekstu',
    fontAuto: 'Automatyczny',
    alignLabel: 'Wyrównanie',
    alignLeft: 'Do lewej',
    alignCenter: 'Do środka',
    alignRight: 'Do prawej',
    maxLengthLabel: 'Maksymalna liczba znaków',
    maxLengthHint: '0 = bez limitu.',
    combLabel: 'Jeden znak na pole',
    combHint: 'Do kodu pocztowego lub numeru dokumentu: wymaga podania maksymalnej liczby znaków.',
    dateFormatLabel: 'Format daty',
    choicesLabel: 'Dostępne opcje',
    choicesHint: 'Jedna opcja na wiersz.',
    freeEntryLabel: 'Zezwól na inną odpowiedź',
    checkedLabel: 'Domyślnie zaznaczone',
    actionLabel: 'Działanie przycisku',
    actionButtons: { imprimer: 'Drukuj', effacer: 'Wyczyść formularz', envoyer: 'Wyślij e-mailem' },
    buttonLabelText: 'Tekst przycisku',
    buttonEmailLabel: 'Docelowy adres e-mail',
    buttonEmailHint: 'Czytnik PDF danej osoby otwiera jej program pocztowy z wypełnionym formularzem w załączniku; VellumPDF nigdy sam go nie wysyła.',
    duplicate: 'Duplikuj',
    remove: 'Usuń',
    removeAria: 'Usuń to pole',
    defaultNames: {
      texte: 'Tekst',
      zone: 'Komentarz',
      case: 'Pole',
      radio: 'Opcja',
      liste: 'Lista',
      multiliste: 'Lista wielokrotna',
      date: 'Data',
      signature: 'Podpis',
      bouton: 'Przycisk',
    },
    defaultGroup: 'Wybór',
    signatureMark: 'Podpis',
    keyboardHint: 'Delete usuwa wybrane pole; Esc wraca do zaznaczenia.',
    save: 'Zapisz formularz',
    backToFields: 'Wróć do pól',
    busy: 'Zapisywanie pól w pliku PDF…',
    errorOpen: 'Nie udało się otworzyć tego pliku PDF. Sprawdź, czy plik jest prawidłowy.',
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem: najpierw odblokuj go narzędziem „Odblokuj plik PDF”.',
    errorSave: 'Nie udało się zapisać. Sprawdź, czy żadne pole nie ma nazwy istniejącego pola, i spróbuj ponownie.',
    errorDetect: 'Wykrywanie nie powiodło się w tym dokumencie; narzędzia do rozmieszczania pozostają dostępne.',
    pageLabel: (n) => `s. ${n}`,
  },
  tr: {
    dropLabel: 'Forma dönüştürmek istediğiniz PDF’i bırakın',
    dropHint: 'Yazdırılacak bir form, bir sözleşme, bir kayıt formu…',
    blankStart: 'Boş bir sayfayla başla',
    blankHint: 'Sıfırdan bir form oluşturmak için boş bir A4 sayfası.',
    pages: (n) => `${n} sayfa`,
    existingFields: (n) => `Bu PDF zaten ${n} alan içeriyor: korunuyor.`,
    removeFile: 'Kaldır',
    tools: {
      selection: 'Seçim',
      texte: 'Metin',
      zone: 'Metin alanı',
      case: 'Onay kutusu',
      radio: 'Tekli seçim',
      liste: 'Açılır liste',
      multiliste: 'Çoklu seçim listesi',
      date: 'Tarih',
      signature: 'İmza',
      bouton: 'Düğme',
    },
    hints: {
      selection: 'Bir alanı taşımak, yeniden boyutlandırmak veya özelliklerini ayarlamak için üzerine tıklayın. Klavye okları onu nokta nokta hareket ettirir.',
      texte: 'Sayfada bir dikdörtgen çizin veya tek satırlık bir alan yerleştirmek için tıklayın.',
      zone: 'Bir dikdörtgen çizin: yazılan metin birden çok satır kaplayabilir.',
      case: 'Kutunun bulunması gereken yere tıklayın.',
      radio: 'Aynı gruba ait her seçeneği yerleştirin: yalnızca biri işaretlenebilir.',
      liste: 'Listeyi yerleştirin, ardından seçenekleri özellikler panelinde yazın.',
      multiliste: 'Listenin dikdörtgenini çizin: aynı anda birden çok seçenek seçilebilir.',
      date: 'Alanı yerleştirin: buna izin veren okuyucularda tarih, yazarken doğrulanır.',
      signature: 'Kişinin imzalayacağı alanı yerleştirin (elektronik imza veya sertifika).',
      bouton: 'Düğmeyi yerleştirmek için tıklayın, ardından özellikler panelinde eylemini ve metnini seçin.',
    },
    detect: 'Alanları tespit et',
    detecting: (p, n) => `${n} sayfadan ${p}. inceleniyor…`,
    detected: (n) => `${n} alan önerildi: kaydetmeden önce adları ve konumları kontrol edin.`,
    detectedNone: 'Doldurulacak bir alan bulunamadı: alanları yukarıdaki araçlarla kendiniz yerleştirin.',
    prevPage: 'Önceki sayfa',
    nextPage: 'Sonraki sayfa',
    pageIndicator: (p, n) => `Sayfa ${p} / ${n}`,
    appearanceLabel: 'Alanların görünümü',
    appearanceHint: 'Vurgulu, çoğu form için uygundur; görünmez, satırlar ve kutular zaten basılıysa kullanılır.',
    appearance: { cadre: 'Çerçeveli', fond: 'Vurgulu', invisible: 'Görünmez' },
    fieldsHeading: (n) => `${n} alan`,
    noFields: 'Henüz alan yok.',
    propsHeading: 'Alan özellikleri',
    nameLabel: 'Alan adı',
    optionValueLabel: 'Bu seçeneğin değeri',
    groupLabel: 'Grup',
    groupHint: 'Aynı gruptaki seçenekler birbirini dışlar.',
    typeLabel: 'Tür',
    requiredLabel: 'Zorunlu',
    tooltipLabel: 'Araç ipucu',
    tooltipHint: 'Fare üzerine getirildiğinde görüntülenen ve ekran okuyucular tarafından okunan yardım.',
    defaultLabel: 'Varsayılan değer',
    fontSizeLabel: 'Metin boyutu',
    fontAuto: 'Otomatik',
    alignLabel: 'Hizalama',
    alignLeft: 'Sol',
    alignCenter: 'Orta',
    alignRight: 'Sağ',
    maxLengthLabel: 'Azami karakter sayısı',
    maxLengthHint: '0 = sınırsız.',
    combLabel: 'Kutu başına bir karakter',
    combHint: 'Bir posta kodu veya belge numarası için: azami karakter sayısı gerektirir.',
    dateFormatLabel: 'Tarih biçimi',
    choicesLabel: 'Sunulan seçenekler',
    choicesHint: 'Satır başına bir seçenek.',
    freeEntryLabel: 'Başka bir yanıta izin ver',
    checkedLabel: 'Varsayılan olarak işaretli',
    actionLabel: 'Düğme eylemi',
    actionButtons: { imprimer: 'Yazdır', effacer: 'Formu temizle', envoyer: 'E-posta ile gönder' },
    buttonLabelText: 'Düğme metni',
    buttonEmailLabel: 'Hedef e-posta adresi',
    buttonEmailHint: 'Kişinin PDF okuyucusu, doldurulmuş formu ek olarak içeren e-posta programını açar; VellumPDF onu asla kendi başına göndermez.',
    duplicate: 'Çoğalt',
    remove: 'Sil',
    removeAria: 'Bu alanı sil',
    defaultNames: {
      texte: 'Metin',
      zone: 'Yorum',
      case: 'Kutu',
      radio: 'Seçenek',
      liste: 'Liste',
      multiliste: 'Çoklu liste',
      date: 'Tarih',
      signature: 'İmza',
      bouton: 'Düğme',
    },
    defaultGroup: 'Seçim',
    signatureMark: 'İmza',
    keyboardHint: 'Delete, seçili alanı siler; Esc, seçime geri döner.',
    save: 'Formu kaydet',
    backToFields: 'Alanlara dön',
    busy: 'Alanlar PDF’e kaydediliyor…',
    errorOpen: 'Bu PDF açılamadı. Dosyanın geçerli olduğundan emin olun.',
    errorEncrypted: 'Bu PDF parola ile korunuyor: önce «PDF kilidini aç» aracıyla kilidini açın.',
    errorSave: 'Kaydedilemedi. Hiçbir alanın mevcut bir alanla aynı ada sahip olmadığından emin olun ve tekrar deneyin.',
    errorDetect: 'Bu belgede tespit başarısız oldu; yerleştirme araçları kullanılabilir olmaya devam ediyor.',
    pageLabel: (n) => `s. ${n}`,
  },
  id: {
    dropLabel: 'Letakkan PDF yang ingin diubah menjadi formulir',
    dropHint: 'Formulir untuk dicetak, kontrak, formulir pendaftaran…',
    blankStart: 'Mulai dengan halaman kosong',
    blankHint: 'Satu halaman A4 kosong, untuk membuat formulir dari awal.',
    pages: (n) => `${n} halaman`,
    existingFields: (n) => `PDF ini sudah mengandung ${n} kolom: kolom itu dipertahankan.`,
    removeFile: 'Hapus',
    tools: {
      selection: 'Pilih',
      texte: 'Teks',
      zone: 'Area teks',
      case: 'Kotak centang',
      radio: 'Pilihan tunggal',
      liste: 'Daftar drop-down',
      multiliste: 'Daftar pilihan ganda',
      date: 'Tanggal',
      signature: 'Tanda tangan',
      bouton: 'Tombol',
    },
    hints: {
      selection: 'Klik sebuah kolom untuk memindahkannya, mengubah ukurannya, atau mengatur propertinya. Panah keyboard menggesernya titik demi titik.',
      texte: 'Gambar persegi pada halaman, atau klik untuk menempatkan kolom satu baris.',
      zone: 'Gambar persegi: teks yang diketik dapat menempati beberapa baris.',
      case: 'Klik di tempat kotak itu seharusnya berada.',
      radio: 'Tempatkan setiap opsi dari kelompok yang sama: hanya satu yang dapat dicentang.',
      liste: 'Tempatkan daftarnya lalu tulis opsi-opsinya di panel properti.',
      multiliste: 'Gambar persegi daftar: beberapa opsi dapat dipilih sekaligus.',
      date: 'Tempatkan kolomnya: pada pembaca yang mendukungnya, tanggal diperiksa saat pengetikan.',
      signature: 'Tempatkan area tempat orang tersebut akan menandatangani (tanda tangan elektronik atau sertifikat).',
      bouton: 'Klik untuk menempatkan tombol lalu pilih tindakan dan teksnya di panel properti.',
    },
    detect: 'Deteksi kolom',
    detecting: (p, n) => `Menganalisis halaman ${p} dari ${n}…`,
    detected: (n) => `${n} kolom diusulkan: periksa nama dan posisinya sebelum menyimpan.`,
    detectedNone: 'Tidak ada area yang perlu diisi ditemukan: tempatkan kolom sendiri dengan alat di atas.',
    prevPage: 'Halaman sebelumnya',
    nextPage: 'Halaman berikutnya',
    pageIndicator: (p, n) => `Halaman ${p} / ${n}`,
    appearanceLabel: 'Tampilan kolom',
    appearanceHint: 'Disorot cocok untuk sebagian besar formulir; tak terlihat, ketika garis dan kotak sudah tercetak.',
    appearance: { cadre: 'Dengan bingkai', fond: 'Disorot', invisible: 'Tak terlihat' },
    fieldsHeading: (n) => `${n} kolom`,
    noFields: 'Belum ada kolom.',
    propsHeading: 'Properti kolom',
    nameLabel: 'Nama kolom',
    optionValueLabel: 'Nilai opsi ini',
    groupLabel: 'Kelompok',
    groupHint: 'Opsi dalam kelompok yang sama saling meniadakan.',
    typeLabel: 'Jenis',
    requiredLabel: 'Wajib diisi',
    tooltipLabel: 'Keterangan alat',
    tooltipHint: 'Bantuan yang ditampilkan saat kursor diarahkan, dibaca oleh pembaca layar.',
    defaultLabel: 'Nilai baku',
    fontSizeLabel: 'Ukuran teks',
    fontAuto: 'Otomatis',
    alignLabel: 'Perataan',
    alignLeft: 'Kiri',
    alignCenter: 'Tengah',
    alignRight: 'Kanan',
    maxLengthLabel: 'Jumlah karakter maksimum',
    maxLengthHint: '0 = tanpa batas.',
    combLabel: 'Satu karakter per kotak',
    combHint: 'Untuk kode pos atau nomor dokumen: memerlukan jumlah karakter maksimum.',
    dateFormatLabel: 'Format tanggal',
    choicesLabel: 'Opsi yang ditawarkan',
    choicesHint: 'Satu opsi per baris.',
    freeEntryLabel: 'Izinkan jawaban lain',
    checkedLabel: 'Tercentang secara baku',
    actionLabel: 'Tindakan tombol',
    actionButtons: { imprimer: 'Cetak', effacer: 'Kosongkan formulir', envoyer: 'Kirim lewat e-mail' },
    buttonLabelText: 'Teks tombol',
    buttonEmailLabel: 'Alamat e-mail tujuan',
    buttonEmailHint: 'Pembaca PDF milik orang tersebut membuka aplikasi surelnya dengan formulir yang telah diisi sebagai lampiran; VellumPDF tidak pernah mengirimkannya sendiri.',
    duplicate: 'Duplikat',
    remove: 'Hapus',
    removeAria: 'Hapus kolom ini',
    defaultNames: {
      texte: 'Teks',
      zone: 'Komentar',
      case: 'Kotak',
      radio: 'Opsi',
      liste: 'Daftar',
      multiliste: 'Daftar ganda',
      date: 'Tanggal',
      signature: 'Tanda tangan',
      bouton: 'Tombol',
    },
    defaultGroup: 'Pilihan',
    signatureMark: 'Tanda tangan',
    keyboardHint: 'Delete menghapus kolom terpilih; Esc kembali ke pemilihan.',
    save: 'Simpan formulir',
    backToFields: 'Kembali ke kolom',
    busy: 'Menyimpan kolom ke PDF…',
    errorOpen: 'PDF ini tidak dapat dibuka. Periksa apakah berkas ini valid.',
    errorEncrypted: 'PDF ini dilindungi kata sandi: buka kuncinya terlebih dahulu dengan alat «Buka Kunci PDF».',
    errorSave: 'Formulir tidak dapat disimpan. Periksa apakah tidak ada kolom yang memiliki nama sama dengan kolom yang sudah ada, lalu coba lagi.',
    errorDetect: 'Deteksi gagal pada dokumen ini; alat penempatan tetap tersedia.',
    pageLabel: (n) => `hal. ${n}`,
  },
  nl: {
    dropLabel: 'Sleep de PDF die u wilt omzetten in een formulier',
    dropHint: 'Een afdrukbaar formulier, een contract, een inschrijfformulier…',
    blankStart: 'Beginnen met een blanco pagina',
    blankHint: 'Een lege pagina op A4-formaat, om een formulier helemaal zelf samen te stellen.',
    pages: (n) => `${n} pagina${n !== 1 ? '’s' : ''}`,
    existingFields: (n) => `Dit PDF-bestand bevat al ${n} veld${n !== 1 ? 'en: deze worden behouden' : ': dit wordt behouden'}.`,
    removeFile: 'Verwijderen',
    tools: {
      selection: 'Selectie',
      texte: 'Tekst',
      zone: 'Tekstvak',
      case: 'Selectievakje',
      radio: 'Enkele keuze',
      liste: 'Keuzelijst',
      multiliste: 'Lijst met meerdere keuzes',
      date: 'Datum',
      signature: 'Handtekening',
      bouton: 'Knop',
    },
    hints: {
      selection: 'Klik op een veld om het te verplaatsen, van grootte te veranderen of de eigenschappen aan te passen. De pijltjestoetsen verschuiven het nauwkeurig.',
      texte: 'Teken een rechthoek op de pagina, of klik om een veld van één regel te plaatsen.',
      zone: 'Teken een rechthoek: de ingevoerde tekst kan over meerdere regels lopen.',
      case: 'Klik op de plek van het vakje.',
      radio: 'Plaats elke optie van dezelfde groep: er kan er maar één worden aangevinkt.',
      liste: 'Plaats de lijst en schrijf daarna de keuzes in het eigenschappenpaneel.',
      multiliste: 'Teken het kader van de lijst: er kunnen dan meerdere keuzes tegelijk worden geselecteerd.',
      date: 'Plaats het veld: bij lezers die dit ondersteunen wordt de datum tijdens het invoeren gecontroleerd.',
      signature: 'Plaats het vak waar de persoon zal ondertekenen (elektronische handtekening of certificaat).',
      bouton: 'Klik om de knop te plaatsen en kies daarna de actie en het label ervan in het eigenschappenpaneel.',
    },
    detect: 'Velden detecteren',
    detecting: (p, n) => `Pagina ${p} van ${n} wordt geanalyseerd…`,
    detected: (n) => `${n} veld${n !== 1 ? 'en voorgesteld' : ' voorgesteld'}: controleer namen en posities voordat u opslaat.`,
    detectedNone: 'Geen enkel in te vullen gebied gevonden: plaats de velden zelf met de tools hierboven.',
    prevPage: 'Vorige pagina',
    nextPage: 'Volgende pagina',
    pageIndicator: (p, n) => `Pagina ${p} / ${n}`,
    appearanceLabel: 'Weergave van de velden',
    appearanceHint: 'Gemarkeerd past bij de meeste formulieren; onzichtbaar wanneer de lijnen en vakjes al zijn afgedrukt.',
    appearance: { cadre: 'Met kader', fond: 'Gemarkeerd', invisible: 'Onzichtbaar' },
    fieldsHeading: (n) => `${n} veld${n !== 1 ? 'en' : ''}`,
    noFields: 'Nog geen velden.',
    propsHeading: 'Eigenschappen van het veld',
    nameLabel: 'Naam van het veld',
    optionValueLabel: 'Waarde van deze optie',
    groupLabel: 'Groep',
    groupHint: 'De opties van dezelfde groep sluiten elkaar uit.',
    typeLabel: 'Type',
    requiredLabel: 'Verplicht',
    tooltipLabel: 'Tooltip',
    tooltipHint: 'Hulptekst die bij het aanwijzen verschijnt, voorgelezen door schermlezers.',
    defaultLabel: 'Standaardwaarde',
    fontSizeLabel: 'Tekstgrootte',
    fontAuto: 'Automatisch',
    alignLabel: 'Uitlijning',
    alignLeft: 'Links',
    alignCenter: 'Midden',
    alignRight: 'Rechts',
    maxLengthLabel: 'Maximumaantal tekens',
    maxLengthHint: '0 = zonder limiet.',
    combLabel: 'Eén teken per vakje',
    combHint: 'Voor een postcode of een burgerservicenummer: vereist een maximumaantal tekens.',
    dateFormatLabel: 'Datumnotatie',
    choicesLabel: 'Aangeboden keuzes',
    choicesHint: 'Eén keuze per regel.',
    freeEntryLabel: 'Een ander antwoord toestaan',
    checkedLabel: 'Standaard aangevinkt',
    actionLabel: 'Actie van de knop',
    actionButtons: { imprimer: 'Afdrukken', effacer: 'Formulier wissen', envoyer: 'Per e-mail versturen' },
    buttonLabelText: 'Tekst van de knop',
    buttonEmailLabel: 'E-mailadres van bestemming',
    buttonEmailHint: 'De pdf-lezer van de persoon opent diens e-mailprogramma met het ingevulde formulier als bijlage; VellumPDF verstuurt het nooit zelf.',
    duplicate: 'Dupliceren',
    remove: 'Verwijderen',
    removeAria: 'Dit veld verwijderen',
    defaultNames: {
      texte: 'Tekst',
      zone: 'Opmerking',
      case: 'Vakje',
      radio: 'Optie',
      liste: 'Lijst',
      multiliste: 'Meervoudige lijst',
      date: 'Datum',
      signature: 'Handtekening',
      bouton: 'Knop',
    },
    defaultGroup: 'Keuze',
    signatureMark: 'Handtekening',
    keyboardHint: 'Delete wist het gekozen veld; Esc keert terug naar de selectie.',
    save: 'Formulier opslaan',
    backToFields: 'Terug naar de velden',
    busy: 'Velden worden in de PDF geschreven…',
    errorOpen: 'Dit PDF-bestand kan niet worden geopend. Controleer of het om een geldig bestand gaat.',
    errorEncrypted: 'Dit PDF-bestand is beveiligd met een wachtwoord: ontgrendel het eerst met de tool “PDF ontgrendelen”.',
    errorSave: 'Opslaan is mislukt. Controleer of geen enkel veld de naam draagt van een bestaand veld, en probeer het opnieuw.',
    errorDetect: 'De detectie is mislukt voor dit document; de plaatsingstools blijven beschikbaar.',
    pageLabel: (n) => `p. ${n}`,
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần chuyển thành biểu mẫu',
    dropHint: 'Một biểu mẫu để in, một hợp đồng, một phiếu đăng ký…',
    blankStart: 'Bắt đầu từ trang trắng',
    blankHint: 'Một trang A4 trống, để tạo biểu mẫu từ đầu.',
    pages: (n) => `${n} trang`,
    existingFields: (n) => `Tệp PDF này đã có sẵn ${n} trường: chúng được giữ nguyên.`,
    removeFile: 'Xóa',
    tools: {
      selection: 'Chọn',
      texte: 'Văn bản',
      zone: 'Vùng văn bản',
      case: 'Ô chọn',
      radio: 'Chọn một',
      liste: 'Danh sách thả xuống',
      multiliste: 'Danh sách chọn nhiều',
      date: 'Ngày tháng',
      signature: 'Chữ ký',
      bouton: 'Nút bấm',
    },
    hints: {
      selection: 'Nhấp vào một trường để di chuyển, đổi kích thước hoặc chỉnh sửa thuộc tính của nó. Các phím mũi tên di chuyển từng điểm một.',
      texte: 'Vẽ một hình chữ nhật trên trang, hoặc nhấp để đặt một trường một dòng.',
      zone: 'Vẽ một hình chữ nhật: văn bản nhập vào có thể trải trên nhiều dòng.',
      case: 'Nhấp vào vị trí đặt ô chọn.',
      radio: 'Đặt từng lựa chọn của cùng một nhóm: chỉ một lựa chọn có thể được chọn.',
      liste: 'Đặt danh sách, rồi ghi các lựa chọn trong bảng thuộc tính.',
      multiliste: 'Vẽ khung của danh sách: có thể chọn nhiều lựa chọn cùng lúc.',
      date: 'Đặt trường này: các trình đọc hỗ trợ sẽ kiểm tra ngày tháng khi nhập.',
      signature: 'Đặt vùng nơi người dùng sẽ ký (chữ ký điện tử hoặc chứng chỉ).',
      bouton: 'Nhấp để đặt nút bấm, rồi chọn hành động và nhãn của nó trong bảng thuộc tính.',
    },
    detect: 'Phát hiện các trường',
    detecting: (p, n) => `Đang phân tích trang ${p} trên ${n}…`,
    detected: (n) => `${n} trường được đề xuất: hãy kiểm tra tên và vị trí trước khi lưu.`,
    detectedNone: 'Không phát hiện được vùng cần điền nào: hãy tự đặt các trường bằng những công cụ ở trên.',
    prevPage: 'Trang trước',
    nextPage: 'Trang sau',
    pageIndicator: (p, n) => `Trang ${p} / ${n}`,
    appearanceLabel: 'Hình thức các trường',
    appearanceHint: 'Tô sáng phù hợp với hầu hết biểu mẫu; ẩn, khi các dòng kẻ và ô chọn đã được in sẵn.',
    appearance: { cadre: 'Có khung', fond: 'Tô sáng', invisible: 'Ẩn' },
    fieldsHeading: (n) => `${n} trường`,
    noFields: 'Chưa có trường nào.',
    propsHeading: 'Thuộc tính của trường',
    nameLabel: 'Tên trường',
    optionValueLabel: 'Giá trị của lựa chọn này',
    groupLabel: 'Nhóm',
    groupHint: 'Các lựa chọn trong cùng một nhóm loại trừ lẫn nhau.',
    typeLabel: 'Loại',
    requiredLabel: 'Bắt buộc',
    tooltipLabel: 'Chú thích gợi ý',
    tooltipHint: 'Trợ giúp hiển thị khi rê chuột, được trình đọc màn hình đọc lên.',
    defaultLabel: 'Giá trị mặc định',
    fontSizeLabel: 'Cỡ chữ',
    fontAuto: 'Tự động',
    alignLabel: 'Căn chỉnh',
    alignLeft: 'Trái',
    alignCenter: 'Giữa',
    alignRight: 'Phải',
    maxLengthLabel: 'Số ký tự tối đa',
    maxLengthHint: '0 = không giới hạn.',
    combLabel: 'Một ký tự mỗi ô',
    combHint: 'Cho mã bưu chính hoặc số căn cước: yêu cầu số ký tự tối đa.',
    dateFormatLabel: 'Định dạng ngày tháng',
    choicesLabel: 'Các lựa chọn được đề xuất',
    choicesHint: 'Mỗi dòng một lựa chọn.',
    freeEntryLabel: 'Cho phép câu trả lời khác',
    checkedLabel: 'Chọn sẵn theo mặc định',
    actionLabel: 'Hành động của nút bấm',
    actionButtons: { imprimer: 'In', effacer: 'Xóa trắng biểu mẫu', envoyer: 'Gửi qua email' },
    buttonLabelText: 'Nhãn của nút bấm',
    buttonEmailLabel: 'Địa chỉ email nhận',
    buttonEmailHint: 'Trình đọc PDF của người dùng sẽ mở phần mềm email của họ với biểu mẫu đã điền đính kèm; VellumPDF không bao giờ tự gửi nó.',
    duplicate: 'Nhân bản',
    remove: 'Xóa',
    removeAria: 'Xóa trường này',
    defaultNames: {
      texte: 'Văn bản',
      zone: 'Bình luận',
      case: 'Ô chọn',
      radio: 'Lựa chọn',
      liste: 'Danh sách',
      multiliste: 'Danh sách nhiều lựa chọn',
      date: 'Ngày tháng',
      signature: 'Chữ ký',
      bouton: 'Nút bấm',
    },
    defaultGroup: 'Lựa chọn',
    signatureMark: 'Chữ ký',
    keyboardHint: 'Delete xóa trường đang chọn; Esc quay lại chế độ Chọn.',
    save: 'Lưu biểu mẫu',
    backToFields: 'Quay lại các trường',
    busy: 'Đang ghi các trường vào tệp PDF…',
    errorOpen: 'Không thể mở tệp PDF này. Hãy kiểm tra xem đây có phải là tệp hợp lệ không.',
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu: hãy mở khóa trước bằng công cụ « Mở khóa một tệp PDF ».',
    errorSave: 'Lưu thất bại. Hãy kiểm tra xem không có trường nào trùng tên với một trường đã có, rồi thử lại.',
    errorDetect: 'Việc phát hiện đã thất bại trên tài liệu này; các công cụ đặt trường vẫn khả dụng.',
    pageLabel: (n) => `tr. ${n}`,
  },
}

const TYPES_OUTILS: TypeChamp[] = ['texte', 'zone', 'case', 'radio', 'liste', 'multiliste', 'date', 'signature', 'bouton']

function borne(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v))
}

/** Date par défaut selon la langue de la page : suisse, sauf l'anglais. */
function formatDateDefaut(lang: Lang): FormatDate {
  if (lang === 'ja' || lang === 'ko' || lang === 'zh') return 'yyyy-mm-dd'
  return lang === 'en' ? 'dd/mm/yyyy' : lang === 'es' || lang === 'pt' || lang === 'hi' || lang === 'th' || lang === 'ar' ? 'dd/mm/yyyy' : 'dd.mm.yyyy'
}

/** Texte affiché pour un champ : le libellé visible pour un bouton (distinct de son nom interne), le nom sinon. */
function libelleAffiche(c: ChampFormulaire): string {
  return c.type === 'bouton' ? c.libelleBouton || c.nom : c.nom
}

interface Glisse {
  id: string
  mode: 'deplacer' | 'redimensionner'
  depart: { x: number; y: number }
  origine: { x: number; y: number; l: number; h: number }
}

export default function CreerFormulaire() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [nomFichier, setNomFichier] = useState('')
  const [tailles, setTailles] = useState<{ l: number; h: number }[]>([])
  const [pageIndex, setPageIndex] = useState(0)
  const [existants, setExistants] = useState<string[]>([])
  const [champs, setChamps] = useState<ChampFormulaire[]>([])
  const [outil, setOutil] = useState<Outil>('selection')
  const [choisi, setChoisi] = useState<string | null>(null)
  const [apparence, setApparence] = useState<Apparence>('fond')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [resultat, setResultat] = useState<Uint8Array | null>(null)
  const [chargement, setChargement] = useState(false)
  const [detection, setDetection] = useState('')
  const [enDetection, setEnDetection] = useState(false)
  const [brouillon, setBrouillon] = useState<{ x: number; y: number; l: number; h: number } | null>(null)
  const [progression, setProgression] = useState('')
  const [avertissementPolice, setAvertissementPolice] = useState('')

  const hoteRef = useRef<HTMLDivElement | null>(null)
  const calqueRef = useRef<HTMLDivElement | null>(null)
  const glisseRef = useRef<Glisse | null>(null)
  const departRef = useRef<{ x: number; y: number } | null>(null)

  const taillePage = tailles[pageIndex] ?? { l: 595, h: 842 }
  const champsPage = champs.filter((c) => c.page === pageIndex)
  const champChoisi = champs.find((c) => c.id === choisi) ?? null

  // Polonais, grec, russe, arabe, hébreu, chinois, japonais, coréen… dans la
  // valeur par défaut ou les options du champ choisi : annonce avant clic du
  // téléchargement d'une police chinoise/japonaise/coréenne (voir
  // lib/annonce-polices.ts), sous le champ concerné.
  const besoinsValeurDefaut = useBesoinsPolicesTexte(champChoisi?.valeurDefaut ?? '')
  const besoinsOptions = useBesoinsPolicesTexte(champChoisi?.options.join('\n') ?? '')
  const besoinsLibelleBouton = useBesoinsPolicesTexte(champChoisi?.type === 'bouton' ? champChoisi.libelleBouton : '')

  // Rendu de la page courante.
  useEffect(() => {
    if (state !== 'ready' || !bytes) return
    let annule = false
    setChargement(true)
    ;(async () => {
      try {
        const doc = await openPdfJsDoc(bytes)
        const page = await doc.getPage(pageIndex + 1)
        const base = page.getViewport({ scale: 1 })
        const dpr = window.devicePixelRatio || 1
        const echelle = LARGEUR_AFFICHAGE / base.width
        const { canvas } = await renderPageToCanvas(doc, pageIndex, echelle * dpr)
        canvas.style.width = `${echelle * base.width}px`
        // Hauteur libre : sur un écran étroit, max-w-full réduit la largeur ;
        // une hauteur fixée en pixels écrasait alors la page en largeur.
        canvas.style.height = 'auto'
        canvas.className = 'block h-auto max-w-full'
        await closePdfJsDoc(doc)
        if (annule) return
        const hote = hoteRef.current
        if (hote) {
          hote.innerHTML = ''
          hote.appendChild(canvas)
        }
      } catch {
        if (!annule) setError(t.errorOpen)
      } finally {
        if (!annule) setChargement(false)
      }
    })()
    return () => {
      annule = true
    }
  }, [state, bytes, pageIndex, t])

  const ouvrir = async (octets: Uint8Array, nom: string) => {
    setError('')
    try {
      const doc = await openPdfJsDoc(octets)
      const t0: { l: number; h: number }[] = []
      for (let i = 1; i <= doc.numPages; i++) {
        const vp = (await doc.getPage(i)).getViewport({ scale: 1 })
        t0.push({ l: vp.width, h: vp.height })
      }
      await closePdfJsDoc(doc)
      setExistants(await nomsExistants(octets))
      setBytes(octets)
      setNomFichier(nom)
      setTailles(t0)
      setPageIndex(0)
      setChamps([])
      setChoisi(null)
      setOutil('selection')
      setDetection('')
      setResultat(null)
      setState('ready')
    } catch (e) {
      const nomErreur = (e as { name?: string } | null)?.name
      setError(nomErreur === 'PasswordException' ? t.errorEncrypted : t.errorOpen)
    }
  }

  const onFichier = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    await ouvrir(await readFileBytes(f), f.name)
  }

  const commencerBlanc = async () => {
    await ouvrir(await pageBlanche(lang === 'en' ? 'letter' : 'a4'), '')
  }

  const reset = () => {
    setBytes(null)
    setNomFichier('')
    setTailles([])
    setChamps([])
    setChoisi(null)
    setExistants([])
    setResultat(null)
    setDetection('')
    setError('')
    setState('idle')
  }

  const relatif = (e: { clientX: number; clientY: number }) => {
    const r = calqueRef.current?.getBoundingClientRect()
    if (!r || r.width === 0) return { x: 0, y: 0 }
    return { x: borne((e.clientX - r.left) / r.width, 0, 1), y: borne((e.clientY - r.top) / r.height, 0, 1) }
  }

  const nomSuivant = useCallback(
    (type: TypeChamp, liste: ChampFormulaire[]) => {
      const base = t.defaultNames[type]
      const pris = new Set([...existants.map((n) => n.toLowerCase()), ...liste.map((c) => c.nom.toLowerCase())])
      for (let n = 1; ; n++) if (!pris.has(`${base} ${n}`.toLowerCase())) return `${base} ${n}`
    },
    [t, existants],
  )

  const poser = (type: TypeChamp, r: { x: number; y: number; l: number; h: number }) => {
    setChamps((prev) => {
      const precedent = prev.find((c) => c.id === choisi)
      let groupe = ''
      if (type === 'radio') {
        groupe =
          precedent?.type === 'radio'
            ? precedent.groupe
            : (() => {
                for (let n = 1; ; n++) {
                  const g = `${t.defaultGroup} ${n}`
                  if (!prev.some((c) => c.groupe === g)) return g
                }
              })()
      }
      const nom =
        type === 'radio'
          ? (() => {
              const du = prev.filter((c) => c.type === 'radio' && c.groupe === groupe).length
              return `${t.defaultNames.radio} ${du + 1}`
            })()
          : nomSuivant(type, prev)
      const champ = champParDefaut(type, {
        page: pageIndex,
        ...r,
        nom,
        groupe,
        formatDate: formatDateDefaut(lang),
        options: type === 'liste' || type === 'multiliste' ? ['—'] : [],
        // Un bouton part sur une action et un libellé cohérents entre eux ;
        // les deux se changent ensuite dans le panneau de propriétés.
        ...(type === 'bouton' ? { actionBouton: 'imprimer' as const, libelleBouton: t.actionButtons.imprimer } : {}),
      })
      setChoisi(champ.id)
      return [...prev, champ]
    })
  }

  const calqueDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (outil === 'selection') {
      if (e.target === calqueRef.current) setChoisi(null)
      return
    }
    e.currentTarget.setPointerCapture(e.pointerId)
    const p = relatif(e)
    departRef.current = p
    setBrouillon({ x: p.x, y: p.y, l: 0, h: 0 })
  }

  const calqueMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = departRef.current
    if (!d || outil === 'selection') return
    const p = relatif(e)
    setBrouillon({ x: Math.min(d.x, p.x), y: Math.min(d.y, p.y), l: Math.abs(p.x - d.x), h: Math.abs(p.y - d.y) })
  }

  const calqueUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = departRef.current
    departRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    if (!d || outil === 'selection') return
    const b = brouillon
    setBrouillon(null)
    const [lPt, hPt] = TAILLE_DEFAUT[outil]
    const carre = outil === 'case' || outil === 'radio'
    let r: { x: number; y: number; l: number; h: number }
    if (!b || b.l * taillePage.l < 6 || b.h * taillePage.h < 6) {
      // Simple clic : taille par défaut, posée sous le pointeur.
      const l = lPt / taillePage.l
      const h = hPt / taillePage.h
      r = { x: borne(d.x - (carre ? l / 2 : 0), 0, 1 - l), y: borne(d.y - h / 2, 0, 1 - h), l, h }
    } else if (carre) {
      const cote = Math.min(b.l * taillePage.l, b.h * taillePage.h)
      r = { x: b.x, y: b.y, l: cote / taillePage.l, h: cote / taillePage.h }
    } else {
      r = b
    }
    poser(outil, r)
  }

  const commencerGlisse = (e: ReactPointerEvent<HTMLElement>, c: ChampFormulaire, mode: Glisse['mode']) => {
    if (outil !== 'selection') return
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    setChoisi(c.id)
    glisseRef.current = { id: c.id, mode, depart: relatif(e), origine: { x: c.x, y: c.y, l: c.l, h: c.h } }
  }

  const continuerGlisse = (e: ReactPointerEvent<HTMLElement>) => {
    const g = glisseRef.current
    if (!g) return
    const p = relatif(e)
    const dx = p.x - g.depart.x
    const dy = p.y - g.depart.y
    setChamps((prev) =>
      prev.map((c) => {
        if (c.id !== g.id) return c
        if (g.mode === 'deplacer') {
          return { ...c, x: borne(g.origine.x + dx, 0, 1 - c.l), y: borne(g.origine.y + dy, 0, 1 - c.h) }
        }
        const minL = 8 / taillePage.l
        const minH = 8 / taillePage.h
        let l = borne(g.origine.l + dx, minL, 1 - c.x)
        let h = borne(g.origine.h + dy, minH, 1 - c.y)
        if (c.type === 'case' || c.type === 'radio') {
          const cote = Math.min(l * taillePage.l, h * taillePage.h)
          l = cote / taillePage.l
          h = cote / taillePage.h
        }
        return { ...c, l, h }
      }),
    )
  }

  const finirGlisse = (e: ReactPointerEvent<HTMLElement>) => {
    glisseRef.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const modifier = (id: string, partiel: Partial<ChampFormulaire>) =>
    setChamps((prev) => prev.map((c) => (c.id === id ? { ...c, ...partiel } : c)))

  const supprimer = (id: string) => {
    setChamps((prev) => prev.filter((c) => c.id !== id))
    setChoisi((cur) => (cur === id ? null : cur))
  }

  const dupliquer = (c: ChampFormulaire) => {
    const decalage = (c.h * taillePage.h + 6) / taillePage.h
    const copie = champParDefaut(c.type, {
      ...c,
      id: undefined,
      y: borne(c.y + decalage, 0, 1 - c.h),
      nom: c.type === 'radio' ? `${t.defaultNames.radio} ${champs.filter((x) => x.groupe === c.groupe).length + 1}` : nomSuivant(c.type, champs),
      cochee: false,
    })
    setChamps((prev) => [...prev, copie])
    setChoisi(copie.id)
  }

  // Clavier : Suppr, Échap, flèches (1 point, 10 avec Maj).
  useEffect(() => {
    if (state !== 'ready') return
    const surTouche = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement | null
      if (cible && /^(INPUT|TEXTAREA|SELECT)$/.test(cible.tagName)) return
      if (e.key === 'Escape') {
        setOutil('selection')
        setBrouillon(null)
        return
      }
      if (!choisi) return
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault()
        supprimer(choisi)
        return
      }
      const pas = e.shiftKey ? 10 : 1
      const delta: Record<string, [number, number]> = {
        ArrowLeft: [-pas, 0],
        ArrowRight: [pas, 0],
        ArrowUp: [0, -pas],
        ArrowDown: [0, pas],
      }
      const d = delta[e.key]
      if (!d) return
      e.preventDefault()
      setChamps((prev) =>
        prev.map((c) =>
          c.id === choisi
            ? {
                ...c,
                x: borne(c.x + d[0] / taillePage.l, 0, 1 - c.l),
                y: borne(c.y + d[1] / taillePage.h, 0, 1 - c.h),
              }
            : c,
        ),
      )
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [state, choisi, taillePage.l, taillePage.h])

  const detecter = async () => {
    if (!bytes) return
    setEnDetection(true)
    setDetection('')
    try {
      const trouves = await detecterChamps(bytes, (p, n) => setDetection(t.detecting(p, n)))
      const nouveaux = trouves
        .filter(
          (d) =>
            !champs.some(
              (c) => c.page === d.page && c.x < d.x + d.l && d.x < c.x + c.l && c.y < d.y + d.h && d.y < c.y + c.h,
            ),
        )
        .map((d) => ({
          ...d,
          nom: d.nom || nomSuivant(d.type, champs),
          formatDate: formatDateDefaut(lang),
        }))
      const tous = nomsUniques([...champs, ...nouveaux], new Set(existants.map((n) => n.toLowerCase())))
      setChamps(tous)
      setDetection(nouveaux.length > 0 ? t.detected(nouveaux.length) : t.detectedNone)
      const premiere = nouveaux[0]?.page
      if (premiere !== undefined && !champs.some((c) => c.page === pageIndex)) setPageIndex(premiere)
    } catch {
      setDetection(t.errorDetect)
    } finally {
      setEnDetection(false)
    }
  }

  const enregistrer = async () => {
    if (!bytes || champs.length === 0) return
    setState('working')
    setError('')
    setProgression('')
    setAvertissementPolice('')
    try {
      const propres = nomsUniques(champs, new Set(existants.map((n) => n.toLowerCase())))
      const { octets, remplaces } = await ecrireFormulaire(bytes, propres, {
        apparence,
        mentionSignature: t.signatureMark,
        onPolice: (v, recus, tot) => setProgression(recus >= tot ? '' : messageTelechargementPolice(lang, v, recus, tot)),
      })
      if (remplaces > 0) setAvertissementPolice(await messageCaracteresRemplaces(lang))
      setResultat(octets)
      setState('done')
    } catch {
      setError(t.errorSave)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progression || t.busy} />
      </ToolShell>
    )
  }

  if (state === 'done' && resultat) {
    const nom = nomFichier ? `${baseName(nomFichier)}-formulaire.pdf` : 'vellumpdf-formulaire.pdf'
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={nom}
          size={resultat.byteLength}
          onDownload={() => downloadBlob(resultat.slice(), nom)}
          onReset={reset}
          extra={
            <div className="flex flex-col items-center gap-3">
              {avertissementPolice && <p className="max-w-md text-xs text-vellum-300">{avertissementPolice}</p>}
              <button
                onClick={() => setState('ready')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-vellum-50/25 px-5 py-2.5 text-sm font-medium text-vellum-100 transition hover:bg-vellum-50/10"
              >
                {t.backToFields}
              </button>
            </div>
          }
        />
      </ToolShell>
    )
  }

  const pxParPt = LARGEUR_AFFICHAGE / taillePage.l

  const caseACocher = (checked: boolean, onChange: (v: boolean) => void, label: string, hint?: string) => (
    <label className="flex items-start gap-3 py-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
      />
      <span>
        <span className="text-sm font-medium text-ink-900">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-ink-500">{hint}</span>}
      </span>
    </label>
  )

  return (
    <ToolShell tool={tool} wide>
      <div className="flex flex-col gap-5">
        {state === 'idle' && (
          <>
            <FileDropzone accept="application/pdf" onFiles={onFichier} label={t.dropLabel} hint={t.dropHint} />
            <button
              onClick={commencerBlanc}
              className="flex cursor-pointer items-center gap-3 self-center rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-left transition hover:border-gold-400"
            >
              <FilePlus className="size-5 shrink-0 text-gold-500" />
              <span>
                <span className="block text-sm font-semibold text-ink-900">{t.blankStart}</span>
                <span className="block text-xs text-ink-500">{t.blankHint}</span>
              </span>
            </button>
          </>
        )}

        {error && <ErrorNote message={error} />}

        {state === 'ready' && bytes && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{nomFichier || t.blankStart}</p>
                <p className="text-xs text-ink-500">
                  {t.pages(tailles.length)}
                  {existants.length > 0 && ` — ${t.existingFields(existants.length)}`}
                </p>
              </div>
              <button
                onClick={reset}
                aria-label={t.removeFile}
                className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-ink-900/8 bg-vellum-100/60 p-3">
              <div className="flex flex-wrap items-center gap-1">
                {(['selection', ...TYPES_OUTILS] as Outil[]).map((o) => {
                  const Icone = ICONES[o]
                  return (
                    <button
                      key={o}
                      onClick={() => setOutil(o)}
                      aria-pressed={outil === o}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition ${
                        outil === o ? 'bg-ink-900 text-vellum-50' : 'text-ink-700 hover:bg-vellum-200/70'
                      }`}
                    >
                      <Icone className="size-4" />
                      {t.tools[o]}
                    </button>
                  )
                })}
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-ink-900/8 pt-2">
                <Button variant="ghost" onClick={detecter} disabled={enDetection}>
                  {enDetection ? <Loader2 className="size-4 animate-spin" /> : <WandSparkles className="size-4" />}
                  {t.detect}
                </Button>
                {detection && (
                  <p className="text-xs text-ink-500" role="status">
                    {detection}
                  </p>
                )}
              </div>
            </div>

            <p className="text-center text-xs text-ink-500">
              {t.hints[outil]} {t.keyboardHint}
            </p>

            <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
              <div className="flex min-w-0 flex-1 flex-col items-center gap-3">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                    disabled={pageIndex === 0}
                    aria-label={t.prevPage}
                    className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <span className="text-sm font-medium text-ink-700">{t.pageIndicator(pageIndex + 1, tailles.length)}</span>
                  <button
                    onClick={() => setPageIndex((p) => Math.min(tailles.length - 1, p + 1))}
                    disabled={pageIndex >= tailles.length - 1}
                    aria-label={t.nextPage}
                    className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>

                <div className="relative mx-auto inline-block max-w-full">
                  <div ref={hoteRef} className="overflow-hidden rounded-lg border border-ink-900/10 bg-white shadow-card" />
                  {chargement && (
                    <div className="absolute right-2 top-2 rounded-full bg-white/85 p-1.5 shadow-card">
                      <Loader2 className="size-4 animate-spin text-gold-500" />
                    </div>
                  )}
                  <div
                    ref={calqueRef}
                    onPointerDown={calqueDown}
                    onPointerMove={calqueMove}
                    onPointerUp={calqueUp}
                    className={`absolute inset-0 touch-none select-none ${outil === 'selection' ? 'cursor-default' : 'cursor-crosshair'}`}
                  >
                    {champsPage.map((c) => {
                      const actif = c.id === choisi
                      const couleur = TEINTE[c.type]
                      const rond = c.type === 'radio'
                      return (
                        <div
                          key={c.id}
                          onPointerDown={(e) => commencerGlisse(e, c, 'deplacer')}
                          onPointerMove={continuerGlisse}
                          onPointerUp={finirGlisse}
                          className={`absolute ${outil === 'selection' ? 'cursor-move' : 'pointer-events-none'} ${rond ? 'rounded-full' : 'rounded-[3px]'}`}
                          style={{
                            left: `${c.x * 100}%`,
                            top: `${c.y * 100}%`,
                            width: `${c.l * 100}%`,
                            height: `${c.h * 100}%`,
                            backgroundColor: `${couleur}1f`,
                            border: `${actif ? 2 : 1}px solid ${couleur}`,
                            boxShadow: actif ? `0 0 0 3px ${couleur}33` : undefined,
                          }}
                          title={c.type === 'radio' ? `${c.groupe} — ${c.nom}` : libelleAffiche(c)}
                        >
                          {c.l * taillePage.l * pxParPt > 44 && c.type !== 'case' && c.type !== 'radio' && (
                            <span
                              className="pointer-events-none absolute left-1 top-0 max-w-[calc(100%-8px)] truncate text-[10px] font-medium leading-[14px]"
                              style={{ color: couleur }}
                            >
                              {libelleAffiche(c)}
                            </span>
                          )}
                          {actif && outil === 'selection' && (
                            <>
                              <button
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  supprimer(c.id)
                                }}
                                aria-label={t.removeAria}
                                className="absolute -right-2.5 -top-2.5 flex size-5 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white shadow"
                              >
                                <X className="size-3" />
                              </button>
                              <span
                                onPointerDown={(e) => commencerGlisse(e, c, 'redimensionner')}
                                onPointerMove={continuerGlisse}
                                onPointerUp={finirGlisse}
                                className="absolute -bottom-1.5 -right-1.5 size-3 cursor-nwse-resize rounded-sm border border-white"
                                style={{ backgroundColor: couleur }}
                              />
                            </>
                          )}
                        </div>
                      )
                    })}
                    {brouillon && outil !== 'selection' && (
                      <div
                        className="pointer-events-none absolute rounded-[3px] border border-dashed"
                        style={{
                          left: `${brouillon.x * 100}%`,
                          top: `${brouillon.y * 100}%`,
                          width: `${brouillon.l * 100}%`,
                          height: `${brouillon.h * 100}%`,
                          borderColor: TEINTE[outil],
                          backgroundColor: `${TEINTE[outil]}14`,
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>

              <aside className="flex w-full flex-col gap-4 lg:w-80 lg:shrink-0">
                {champChoisi ? (
                  <div className="rounded-2xl border border-ink-900/10 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{t.propsHeading}</p>
                    <div className="mt-3 flex flex-col gap-3">
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-700">
                          {champChoisi.type === 'radio' ? t.optionValueLabel : t.nameLabel}
                        </span>
                        <TextField
                          value={champChoisi.nom}
                          onChange={(e) => modifier(champChoisi.id, { nom: e.target.value })}
                        />
                      </label>
                      {champChoisi.type === 'radio' && (
                        <label className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-ink-700">{t.groupLabel}</span>
                          <TextField
                            value={champChoisi.groupe}
                            onChange={(e) => modifier(champChoisi.id, { groupe: e.target.value })}
                          />
                          <span className="text-xs text-ink-500">{t.groupHint}</span>
                        </label>
                      )}
                      {champChoisi.type !== 'case' &&
                        champChoisi.type !== 'radio' &&
                        champChoisi.type !== 'multiliste' &&
                        champChoisi.type !== 'bouton' && (
                          <label className="flex flex-col gap-1">
                            <span className="text-xs font-medium text-ink-700">{t.typeLabel}</span>
                            <SelectField
                              value={champChoisi.type}
                              onChange={(e) => modifier(champChoisi.id, { type: e.target.value as TypeChamp })}
                              options={(['texte', 'zone', 'date', 'liste', 'signature'] as TypeChamp[]).map((v) => ({
                                value: v,
                                label: t.tools[v],
                              }))}
                            />
                          </label>
                        )}
                      {champChoisi.type === 'bouton' && (
                        <>
                          <label className="flex flex-col gap-1">
                            <span className="text-xs font-medium text-ink-700">{t.buttonLabelText}</span>
                            <TextField
                              value={champChoisi.libelleBouton}
                              onChange={(e) => modifier(champChoisi.id, { libelleBouton: e.target.value })}
                            />
                          </label>
                          <AnnoncePolices besoins={besoinsLibelleBouton} lang={lang} />
                          <label className="flex flex-col gap-1">
                            <span className="text-xs font-medium text-ink-700">{t.actionLabel}</span>
                            <SelectField
                              value={champChoisi.actionBouton}
                              onChange={(e) => modifier(champChoisi.id, { actionBouton: e.target.value as ActionBouton })}
                              options={(['imprimer', 'effacer', 'envoyer'] as ActionBouton[]).map((v) => ({
                                value: v,
                                label: t.actionButtons[v],
                              }))}
                            />
                          </label>
                          {champChoisi.actionBouton === 'envoyer' && (
                            <label className="flex flex-col gap-1">
                              <span className="text-xs font-medium text-ink-700">{t.buttonEmailLabel}</span>
                              <TextField
                                type="email"
                                value={champChoisi.emailBouton}
                                onChange={(e) => modifier(champChoisi.id, { emailBouton: e.target.value })}
                              />
                              <span className="text-xs text-ink-500">{t.buttonEmailHint}</span>
                            </label>
                          )}
                        </>
                      )}
                      {champChoisi.type !== 'bouton' &&
                        caseACocher(champChoisi.obligatoire, (v) => modifier(champChoisi.id, { obligatoire: v }), t.requiredLabel)}
                      {(champChoisi.type === 'case' || champChoisi.type === 'radio') &&
                        caseACocher(champChoisi.cochee, (v) => {
                          // Une seule option cochée d'office par groupe.
                          if (v && champChoisi.type === 'radio') {
                            setChamps((prev) =>
                              prev.map((c) =>
                                c.type === 'radio' && c.groupe === champChoisi.groupe ? { ...c, cochee: c.id === champChoisi.id } : c,
                              ),
                            )
                          } else modifier(champChoisi.id, { cochee: v })
                        }, t.checkedLabel)}
                      {(champChoisi.type === 'liste' || champChoisi.type === 'multiliste') && (
                        <>
                          <label className="flex flex-col gap-1">
                            <span className="text-xs font-medium text-ink-700">{t.choicesLabel}</span>
                            <textarea
                              rows={4}
                              value={champChoisi.options.join('\n')}
                              onChange={(e) => modifier(champChoisi.id, { options: e.target.value.split('\n') })}
                              className="rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
                            />
                            <span className="text-xs text-ink-500">{t.choicesHint}</span>
                          </label>
                          <AnnoncePolices besoins={besoinsOptions} lang={lang} />
                          {/* Réponse libre : seule la liste déroulante (ComboBox) le permet dans pdf-lib, pas la liste à choix multiples (OptionList). */}
                          {champChoisi.type === 'liste' &&
                            caseACocher(champChoisi.saisieLibre, (v) => modifier(champChoisi.id, { saisieLibre: v }), t.freeEntryLabel)}
                        </>
                      )}
                      {(champChoisi.type === 'texte' || champChoisi.type === 'zone' || champChoisi.type === 'liste') && (
                        <label className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-ink-700">{t.defaultLabel}</span>
                          <TextField
                            value={champChoisi.valeurDefaut}
                            onChange={(e) => modifier(champChoisi.id, { valeurDefaut: e.target.value })}
                          />
                        </label>
                      )}
                      {(champChoisi.type === 'texte' || champChoisi.type === 'zone' || champChoisi.type === 'liste') && (
                        <AnnoncePolices besoins={besoinsValeurDefaut} lang={lang} />
                      )}
                      {champChoisi.type === 'date' && (
                        <label className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-ink-700">{t.dateFormatLabel}</span>
                          <SelectField
                            value={champChoisi.formatDate}
                            onChange={(e) => modifier(champChoisi.id, { formatDate: e.target.value as FormatDate })}
                            options={FORMATS_DATE}
                          />
                        </label>
                      )}
                      {(champChoisi.type === 'texte' ||
                        champChoisi.type === 'zone' ||
                        champChoisi.type === 'date' ||
                        champChoisi.type === 'liste' ||
                        champChoisi.type === 'multiliste' ||
                        champChoisi.type === 'bouton') && (
                        <label className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-ink-700">{t.fontSizeLabel}</span>
                          <SelectField
                            value={String(champChoisi.taillePolice)}
                            onChange={(e) => modifier(champChoisi.id, { taillePolice: Number(e.target.value) })}
                            options={[{ value: '0', label: t.fontAuto }, ...[8, 9, 10, 11, 12, 14, 16].map((n) => ({ value: String(n), label: `${n} pt` }))]}
                          />
                        </label>
                      )}
                      {(champChoisi.type === 'texte' || champChoisi.type === 'zone' || champChoisi.type === 'date') && (
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-ink-700">{t.alignLabel}</span>
                          <SegmentedControl<ChampFormulaire['alignement']>
                            value={champChoisi.alignement}
                            onChange={(v) => modifier(champChoisi.id, { alignement: v })}
                            options={[
                              { value: 'gauche', label: t.alignLeft },
                              { value: 'centre', label: t.alignCenter },
                              { value: 'droite', label: t.alignRight },
                            ]}
                          />
                        </div>
                      )}
                      {champChoisi.type === 'texte' && (
                        <>
                          <label className="flex flex-col gap-1">
                            <span className="text-xs font-medium text-ink-700">{t.maxLengthLabel}</span>
                            <input
                              type="number"
                              min={0}
                              max={500}
                              value={champChoisi.longueurMax}
                              onChange={(e) =>
                                modifier(champChoisi.id, { longueurMax: borne(Math.trunc(Number(e.target.value) || 0), 0, 500) })
                              }
                              className="w-28 rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
                            />
                            <span className="text-xs text-ink-500">{t.maxLengthHint}</span>
                          </label>
                          {champChoisi.longueurMax > 0 &&
                            caseACocher(champChoisi.peigne, (v) => modifier(champChoisi.id, { peigne: v }), t.combLabel, t.combHint)}
                        </>
                      )}
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-ink-700">{t.tooltipLabel}</span>
                        <TextField
                          value={champChoisi.infobulle}
                          onChange={(e) => modifier(champChoisi.id, { infobulle: e.target.value })}
                        />
                        <span className="text-xs text-ink-500">{t.tooltipHint}</span>
                      </label>
                      <div className="flex gap-2 pt-1">
                        <Button variant="ghost" onClick={() => dupliquer(champChoisi)}>
                          <Copy className="size-4" />
                          {t.duplicate}
                        </Button>
                        <Button variant="ghost" onClick={() => supprimer(champChoisi.id)}>
                          <Trash2 className="size-4" />
                          {t.remove}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="rounded-2xl border border-ink-900/10 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{t.fieldsHeading(champs.length)}</p>
                  {champs.length === 0 ? (
                    <p className="mt-2 text-xs text-ink-500">{t.noFields}</p>
                  ) : (
                    <ul className="mt-2 flex max-h-64 flex-col gap-1 overflow-y-auto">
                      {champs.map((c) => {
                        const Icone = ICONES[c.type]
                        return (
                          <li key={c.id}>
                            <button
                              onClick={() => {
                                setPageIndex(c.page)
                                setChoisi(c.id)
                                setOutil('selection')
                              }}
                              className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition ${
                                c.id === choisi ? 'bg-vellum-200/70 text-ink-900' : 'text-ink-700 hover:bg-vellum-100'
                              }`}
                            >
                              <Icone className="size-3.5 shrink-0" style={{ color: TEINTE[c.type] }} />
                              <span className="min-w-0 flex-1 truncate">
                                {c.type === 'radio' ? `${c.groupe} · ${c.nom}` : libelleAffiche(c)}
                              </span>
                              <span className="shrink-0 text-ink-400">{t.pageLabel(c.page + 1)}</span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              </aside>
            </div>

            <OptionRow label={t.appearanceLabel} hint={t.appearanceHint}>
              <SegmentedControl<Apparence>
                value={apparence}
                onChange={setApparence}
                options={[
                  { value: 'fond', label: t.appearance.fond },
                  { value: 'cadre', label: t.appearance.cadre },
                  { value: 'invisible', label: t.appearance.invisible },
                ]}
              />
            </OptionRow>

            <div className="flex justify-center">
              <Button variant="gold" onClick={enregistrer} disabled={champs.length === 0}>
                {t.save}
              </Button>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  )
}
