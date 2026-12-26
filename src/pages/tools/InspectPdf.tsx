/**
 * Contrôle avant envoi (slug historique « inspecter ») : rapport en lecture
 * seule de ce qu'un PDF révèle, rien n'est jamais modifié ni réenregistré
 * ici (voir lib/controle-envoi.ts et lib/inspect.ts). Chaque constat
 * renvoie, quand cela a du sens, vers l'outil VellumPDF qui le corrige
 * réellement ; le rapport PDF se télécharge sans quitter l'appareil.
 */
import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { AlertTriangle, CircleCheck, Download, Info, ShieldAlert } from 'lucide-react'
import { getTool, toolName } from '../../lib/tools'
import { baseName, downloadBlob, formatBytes, readFileBytes, savePdf } from '../../lib/pdf'
import type { InspectionReport } from '../../lib/inspect'
import { aCorriger, constats, controlerAvantEnvoi } from '../../lib/controle-envoi'
import type { CleConstat, Constat, EtapeControle, RapportControle, Severite } from '../../lib/controle-envoi'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { creerRedacteur } from '../../lib/rapport-pdf'
import { copyControle } from './controle-envoi-copy'
import type { CopyControle } from './controle-envoi-copy'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { BusyPanel, ErrorNote } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { useToolUiCopy } from '../../components/tool-ui-copy'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'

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

const tool = getTool('inspecter')!


interface Copy {
  dropLabel: string
  dropHint: string
  fileInfo: (pageCount: number, size: string) => string
  busyMessage: string
  openError: string
  encryptedError: string
  limitedBanner: string
  limitedLink: string
  sectionMetadata: string
  metaFields: { label: string; key: keyof InspectionReport['metadata'] }[]
  metaEmpty: string
  metaFound: (n: number) => string
  xmpPresent: string
  xmpAbsent: string
  sectionAutomations: string
  automationsNone: string
  automationsFound: (js: number, actions: number) => string
  sectionLinks: string
  linksNone: string
  linksFound: (n: number) => string
  sectionAttachments: string
  attachmentsNone: string
  attachmentsFound: (n: number) => string
  sectionAnnotations: string
  annotationsNone: string
  annotationsFound: (n: number, types: string) => string
  annotationsAuthors: (names: string) => string
  sectionForm: string
  formNone: string
  formFound: (n: number) => string
  sectionHidden: string
  hiddenNone: string
  hiddenInvisible: (n: number) => string
  hiddenOutside: (n: number) => string
  sectionOcg: string
  ocgNone: string
  ocgFound: (names: string) => string
  sectionFonts: string
  fontsNone: string
  fontsSummary: (embedded: number, total: number) => string
  sectionEncryption: string
  encryptedYes: string
  encryptedNo: string
  sectionPages: string
  pagesSummary: (n: number, size: string) => string
  fixLink: string
  severityLabels: Record<Severite, string>
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'Rien n’est modifié : ce rapport se contente de lire le document.',
    fileInfo: (pageCount, size) => `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size}`,
    busyMessage: 'Analyse du document…',
    openError: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    encryptedError: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    limitedBanner:
      'Ce PDF est chiffré : au-delà de ce simple constat, aucune autre analyse n’est possible sans le déverrouiller d’abord (les métadonnées, le texte et les scripts restent illisibles tant que le fichier est protégé).',
    limitedLink: 'Déverrouiller ce PDF',
    sectionMetadata: 'Métadonnées du document',
    metaFields: [
      { label: 'Titre', key: 'title' },
      { label: 'Auteur', key: 'author' },
      { label: 'Sujet', key: 'subject' },
      { label: 'Mots-clés', key: 'keywords' },
      { label: 'Application (créateur)', key: 'creator' },
      { label: 'Producteur', key: 'producer' },
    ],
    metaEmpty: 'Aucune métadonnée identifiante trouvée.',
    metaFound: (n) => `${n} champ${n > 1 ? 's' : ''} de métadonnées renseigné${n > 1 ? 's' : ''}.`,
    xmpPresent: 'Un paquet de métadonnées XMP est également présent dans le fichier.',
    xmpAbsent: 'Aucune métadonnée XMP.',
    sectionAutomations: 'JavaScript et actions automatiques',
    automationsNone: 'Aucun script ni action automatique détecté.',
    automationsFound: (js, actions) =>
      `${js} bloc${js > 1 ? 's' : ''} JavaScript et ${actions} action${actions > 1 ? 's' : ''} automatique${actions > 1 ? 's' : ''} détectés — un mécanisme peut s’exécuter à l’ouverture du document.`,
    sectionLinks: 'Liens externes',
    linksNone: 'Aucun lien externe.',
    linksFound: (n) => `${n} lien${n > 1 ? 's' : ''} externe${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''}.`,
    sectionAttachments: 'Pièces jointes',
    attachmentsNone: 'Aucune pièce jointe.',
    attachmentsFound: (n) => `${n} pièce${n > 1 ? 's' : ''} jointe${n > 1 ? 's' : ''} intégrée${n > 1 ? 's' : ''} au fichier.`,
    sectionAnnotations: 'Annotations et commentaires',
    annotationsNone: 'Aucune annotation ni commentaire.',
    annotationsFound: (n, types) => `${n} annotation${n > 1 ? 's' : ''} (${types}).`,
    annotationsAuthors: (names) => `Auteurs identifiés : ${names}.`,
    sectionForm: 'Champs de formulaire',
    formNone: 'Aucun champ de formulaire.',
    formFound: (n) => `${n} champ${n > 1 ? 's' : ''} de formulaire, potentiellement pré-rempli${n > 1 ? 's' : ''}.`,
    sectionHidden: 'Texte caché',
    hiddenNone: 'Aucun texte invisible ni contenu hors page détecté.',
    hiddenInvisible: (n) => `${n} passage${n > 1 ? 's' : ''} de texte en rendu invisible (couche OCR ou dissimulation).`,
    hiddenOutside: (n) => `${n} élément${n > 1 ? 's' : ''} de texte positionné${n > 1 ? 's' : ''} hors de la zone visible de la page.`,
    sectionOcg: 'Calques optionnels',
    ocgNone: 'Aucun calque optionnel (OCG).',
    ocgFound: (names) => `Calques présents : ${names}.`,
    sectionFonts: 'Polices utilisées',
    fontsNone: 'Aucune police référencée.',
    fontsSummary: (embedded, total) => `${embedded} sur ${total} police${total > 1 ? 's' : ''} intégrée${embedded > 1 ? 's' : ''} au fichier.`,
    sectionEncryption: 'Chiffrement',
    encryptedYes: 'Le document est déjà protégé par mot de passe.',
    encryptedNo: 'Le document n’est pas chiffré : n’importe qui peut l’ouvrir.',
    sectionPages: 'Pages',
    pagesSummary: (n, size) => `${n} page${n > 1 ? 's' : ''}, format le plus courant ${size}.`,
    fixLink: 'Corriger avec',
    severityLabels: { haute: 'Élevée', moyenne: 'Moyenne', basse: 'Faible', info: 'Info', ok: 'OK' },
  },
  de: {
    dropLabel: 'Legen Sie Ihr PDF hier ab',
    dropHint: 'Nichts wird verändert: Dieser Bericht liest das Dokument nur.',
    fileInfo: (pageCount, size) => `${pageCount} Seite${pageCount > 1 ? 'n' : ''} · ${size}`,
    busyMessage: 'Dokument wird analysiert…',
    openError: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    encryptedError: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    limitedBanner:
      'Dieses PDF ist verschlüsselt: Über diese Feststellung hinaus ist keine weitere Analyse möglich, ohne es zuerst zu entsperren (Metadaten, Text und Skripte bleiben unlesbar, solange die Datei geschützt ist).',
    limitedLink: 'Dieses PDF entsperren',
    sectionMetadata: 'Metadaten des Dokuments',
    metaFields: [
      { label: 'Titel', key: 'title' },
      { label: 'Autor', key: 'author' },
      { label: 'Betreff', key: 'subject' },
      { label: 'Schlagwörter', key: 'keywords' },
      { label: 'Anwendung (Ersteller)', key: 'creator' },
      { label: 'Hersteller', key: 'producer' },
    ],
    metaEmpty: 'Keine identifizierenden Metadaten gefunden.',
    metaFound: (n) => `${n} Metadatenfeld${n > 1 ? 'er' : ''} ausgefüllt.`,
    xmpPresent: 'Im Dokument ist zusätzlich ein XMP-Metadatenpaket vorhanden.',
    xmpAbsent: 'Keine XMP-Metadaten.',
    sectionAutomations: 'JavaScript und automatische Aktionen',
    automationsNone: 'Kein Skript und keine automatische Aktion gefunden.',
    automationsFound: (js, actions) =>
      `${js} JavaScript-Block${js > 1 ? 'öcke' : ''} und ${actions} automatische Aktion${actions > 1 ? 'en' : ''} gefunden — ein Mechanismus kann beim Öffnen des Dokuments ausgeführt werden.`,
    sectionLinks: 'Externe Links',
    linksNone: 'Keine externen Links.',
    linksFound: (n) => `${n} externe${n > 1 ? '' : 'r'} Link${n > 1 ? 's' : ''} gefunden.`,
    sectionAttachments: 'Anhänge',
    attachmentsNone: 'Keine Anhänge.',
    attachmentsFound: (n) => `${n} Anhang${n > 1 ? 'gänge' : ''} in der Datei eingebettet.`,
    sectionAnnotations: 'Anmerkungen und Kommentare',
    annotationsNone: 'Keine Anmerkung und kein Kommentar.',
    annotationsFound: (n, types) => `${n} Anmerkung${n > 1 ? 'en' : ''} (${types}).`,
    annotationsAuthors: (names) => `Erkannte Autoren: ${names}.`,
    sectionForm: 'Formularfelder',
    formNone: 'Keine Formularfelder.',
    formFound: (n) => `${n} Formularfeld${n > 1 ? 'er' : ''}, möglicherweise bereits ausgefüllt.`,
    sectionHidden: 'Verborgener Text',
    hiddenNone: 'Kein unsichtbarer Text und kein Inhalt ausserhalb der Seite gefunden.',
    hiddenInvisible: (n) => `${n} Textstelle${n > 1 ? 'n' : ''} mit unsichtbarem Rendermodus (OCR-Ebene oder Verschleierung).`,
    hiddenOutside: (n) => `${n} Textelement${n > 1 ? 'e' : ''} ausserhalb des sichtbaren Seitenbereichs.`,
    sectionOcg: 'Optionale Ebenen',
    ocgNone: 'Keine optionale Ebene (OCG).',
    ocgFound: (names) => `Vorhandene Ebenen: ${names}.`,
    sectionFonts: 'Verwendete Schriften',
    fontsNone: 'Keine Schrift referenziert.',
    fontsSummary: (embedded, total) => `${embedded} von ${total} Schrift${total > 1 ? 'en' : ''} in die Datei eingebettet.`,
    sectionEncryption: 'Verschlüsselung',
    encryptedYes: 'Das Dokument ist bereits passwortgeschützt.',
    encryptedNo: 'Das Dokument ist nicht verschlüsselt: Jeder kann es öffnen.',
    sectionPages: 'Seiten',
    pagesSummary: (n, size) => `${n} Seite${n > 1 ? 'n' : ''}, häufigstes Format ${size}.`,
    fixLink: 'Beheben mit',
    severityLabels: { haute: 'Hoch', moyenne: 'Mittel', basse: 'Gering', info: 'Info', ok: 'OK' },
  },
  it: {
    dropLabel: 'Depositi qui il Suo PDF',
    dropHint: 'Nulla viene modificato: questo rapporto si limita a leggere il documento.',
    fileInfo: (pageCount, size) => `${pageCount} ${pageCount > 1 ? 'pagine' : 'pagina'} · ${size}`,
    busyMessage: 'Analisi del documento in corso…',
    openError: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    encryptedError: 'Questo PDF è protetto da password e non può essere aperto.',
    limitedBanner:
      'Questo PDF è cifrato: oltre a questa constatazione, nessun’altra analisi è possibile senza prima sbloccarlo (metadati, testo e script restano illeggibili finché il file è protetto).',
    limitedLink: 'Sblocchi questo PDF',
    sectionMetadata: 'Metadati del documento',
    metaFields: [
      { label: 'Titolo', key: 'title' },
      { label: 'Autore', key: 'author' },
      { label: 'Oggetto', key: 'subject' },
      { label: 'Parole chiave', key: 'keywords' },
      { label: 'Applicazione (creatore)', key: 'creator' },
      { label: 'Produttore', key: 'producer' },
    ],
    metaEmpty: 'Nessun metadato identificativo trovato.',
    metaFound: (n) => `${n} camp${n > 1 ? 'i' : 'o'} di metadati compilat${n > 1 ? 'i' : 'o'}.`,
    xmpPresent: 'Nel file è presente anche un pacchetto di metadati XMP.',
    xmpAbsent: 'Nessun metadato XMP.',
    sectionAutomations: 'JavaScript e azioni automatiche',
    automationsNone: 'Nessuno script né azione automatica rilevati.',
    automationsFound: (js, actions) =>
      `${js} blocc${js > 1 ? 'hi' : 'o'} JavaScript e ${actions} azion${actions > 1 ? 'i' : 'e'} automatic${actions > 1 ? 'he' : 'a'} rilevati — un meccanismo può eseguirsi all’apertura del documento.`,
    sectionLinks: 'Link esterni',
    linksNone: 'Nessun link esterno.',
    linksFound: (n) => `${n} link esterno${n > 1 ? 'i' : ''} trovat${n > 1 ? 'i' : 'o'}.`,
    sectionAttachments: 'Allegati',
    attachmentsNone: 'Nessun allegato.',
    attachmentsFound: (n) => `${n} allegat${n > 1 ? 'i' : 'o'} integrat${n > 1 ? 'i' : 'o'} nel file.`,
    sectionAnnotations: 'Annotazioni e commenti',
    annotationsNone: 'Nessuna annotazione né commento.',
    annotationsFound: (n, types) => `${n} annotazion${n > 1 ? 'i' : 'e'} (${types}).`,
    annotationsAuthors: (names) => `Autori identificati: ${names}.`,
    sectionForm: 'Campi del modulo',
    formNone: 'Nessun campo di modulo.',
    formFound: (n) => `${n} camp${n > 1 ? 'i' : 'o'} di modulo, potenzialmente già compilat${n > 1 ? 'i' : 'o'}.`,
    sectionHidden: 'Testo nascosto',
    hiddenNone: 'Nessun testo invisibile né contenuto fuori pagina rilevato.',
    hiddenInvisible: (n) => `${n} passagg${n > 1 ? 'i' : 'io'} di testo a rendering invisibile (livello OCR o occultamento).`,
    hiddenOutside: (n) => `${n} element${n > 1 ? 'i' : 'o'} di testo posizionat${n > 1 ? 'i' : 'o'} fuori dall’area visibile della pagina.`,
    sectionOcg: 'Livelli opzionali',
    ocgNone: 'Nessun livello opzionale (OCG).',
    ocgFound: (names) => `Livelli presenti: ${names}.`,
    sectionFonts: 'Caratteri utilizzati',
    fontsNone: 'Nessun carattere referenziato.',
    fontsSummary: (embedded, total) => `${embedded} su ${total} caratter${total > 1 ? 'i' : 'e'} incorporat${embedded > 1 ? 'i' : 'o'} nel file.`,
    sectionEncryption: 'Cifratura',
    encryptedYes: 'Il documento è già protetto da password.',
    encryptedNo: 'Il documento non è cifrato: chiunque può aprirlo.',
    sectionPages: 'Pagine',
    pagesSummary: (n, size) => `${n} pagin${n > 1 ? 'e' : 'a'}, formato più comune ${size}.`,
    fixLink: 'Corregga con',
    severityLabels: { haute: 'Alta', moyenne: 'Media', basse: 'Bassa', info: 'Info', ok: 'OK' },
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'Nothing is changed: this report only reads the document.',
    fileInfo: (pageCount, size) => `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size}`,
    busyMessage: 'Analyzing the document…',
    openError: 'This PDF cannot be read. Check that it is a valid file.',
    encryptedError: 'This PDF is password-protected and cannot be opened.',
    limitedBanner:
      'This PDF is encrypted: beyond this simple finding, no further analysis is possible without unlocking it first (metadata, text and scripts stay unreadable while the file is protected).',
    limitedLink: 'Unlock this PDF',
    sectionMetadata: 'Document metadata',
    metaFields: [
      { label: 'Title', key: 'title' },
      { label: 'Author', key: 'author' },
      { label: 'Subject', key: 'subject' },
      { label: 'Keywords', key: 'keywords' },
      { label: 'Application (creator)', key: 'creator' },
      { label: 'Producer', key: 'producer' },
    ],
    metaEmpty: 'No identifying metadata found.',
    metaFound: (n) => `${n} metadata field${n > 1 ? 's' : ''} filled in.`,
    xmpPresent: 'An XMP metadata packet is also present in the file.',
    xmpAbsent: 'No XMP metadata.',
    sectionAutomations: 'JavaScript and automatic actions',
    automationsNone: 'No script or automatic action detected.',
    automationsFound: (js, actions) =>
      `${js} JavaScript block${js > 1 ? 's' : ''} and ${actions} automatic action${actions > 1 ? 's' : ''} found — a mechanism may run when the document is opened.`,
    sectionLinks: 'External links',
    linksNone: 'No external links.',
    linksFound: (n) => `${n} external link${n > 1 ? 's' : ''} found.`,
    sectionAttachments: 'Attachments',
    attachmentsNone: 'No attachments.',
    attachmentsFound: (n) => `${n} attachment${n > 1 ? 's' : ''} embedded in the file.`,
    sectionAnnotations: 'Annotations and comments',
    annotationsNone: 'No annotation or comment.',
    annotationsFound: (n, types) => `${n} annotation${n > 1 ? 's' : ''} (${types}).`,
    annotationsAuthors: (names) => `Identified authors: ${names}.`,
    sectionForm: 'Form fields',
    formNone: 'No form fields.',
    formFound: (n) => `${n} form field${n > 1 ? 's' : ''}, potentially already filled in.`,
    sectionHidden: 'Hidden text',
    hiddenNone: 'No invisible text and no off-page content detected.',
    hiddenInvisible: (n) => `${n} text run${n > 1 ? 's' : ''} in invisible render mode (OCR layer or concealment).`,
    hiddenOutside: (n) => `${n} text item${n > 1 ? 's' : ''} positioned outside the page’s visible area.`,
    sectionOcg: 'Optional layers',
    ocgNone: 'No optional layer (OCG).',
    ocgFound: (names) => `Layers present: ${names}.`,
    sectionFonts: 'Fonts used',
    fontsNone: 'No font referenced.',
    fontsSummary: (embedded, total) => `${embedded} of ${total} font${total > 1 ? 's' : ''} embedded in the file.`,
    sectionEncryption: 'Encryption',
    encryptedYes: 'The document is already password-protected.',
    encryptedNo: 'The document is not encrypted: anyone can open it.',
    sectionPages: 'Pages',
    pagesSummary: (n, size) => `${n} page${n > 1 ? 's' : ''}, most common size ${size}.`,
    fixLink: 'Fix with',
    severityLabels: { haute: 'High', moyenne: 'Medium', basse: 'Low', info: 'Info', ok: 'OK' },
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    dropHint: 'Nada se modifica: este informe se limita a leer el documento.',
    fileInfo: (pageCount, size) => `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size}`,
    busyMessage: 'Analizando el documento…',
    openError: 'No se puede leer este PDF. Compruebe que se trate de un archivo válido.',
    encryptedError: 'Este PDF está protegido con contraseña y no se puede abrir.',
    limitedBanner:
      'Este PDF está cifrado: más allá de esta simple constatación, no es posible ningún otro análisis sin desbloquearlo antes (los metadatos, el texto y los scripts permanecen ilegibles mientras el archivo esté protegido).',
    limitedLink: 'Desbloquear este PDF',
    sectionMetadata: 'Metadatos del documento',
    metaFields: [
      { label: 'Título', key: 'title' },
      { label: 'Autor', key: 'author' },
      { label: 'Asunto', key: 'subject' },
      { label: 'Palabras clave', key: 'keywords' },
      { label: 'Aplicación (creador)', key: 'creator' },
      { label: 'Productor', key: 'producer' },
    ],
    metaEmpty: 'No se encontraron metadatos identificativos.',
    metaFound: (n) => `${n} campo${n !== 1 ? 's' : ''} de metadatos completado${n !== 1 ? 's' : ''}.`,
    xmpPresent: 'También hay un paquete de metadatos XMP presente en el archivo.',
    xmpAbsent: 'Sin metadatos XMP.',
    sectionAutomations: 'JavaScript y acciones automáticas',
    automationsNone: 'No se detectó ningún script ni acción automática.',
    automationsFound: (js, actions) =>
      `${js} bloque${js !== 1 ? 's' : ''} de JavaScript y ${actions} acción${actions !== 1 ? 'es' : ''} automática${actions !== 1 ? 's' : ''} detectados — un mecanismo puede ejecutarse al abrir el documento.`,
    sectionLinks: 'Enlaces externos',
    linksNone: 'Ningún enlace externo.',
    linksFound: (n) => `${n} enlace${n !== 1 ? 's' : ''} externo${n !== 1 ? 's' : ''} encontrado${n !== 1 ? 's' : ''}.`,
    sectionAttachments: 'Archivos adjuntos',
    attachmentsNone: 'Ningún archivo adjunto.',
    attachmentsFound: (n) => `${n} archivo${n !== 1 ? 's' : ''} adjunto${n !== 1 ? 's' : ''} incrustado${n !== 1 ? 's' : ''} en el archivo.`,
    sectionAnnotations: 'Anotaciones y comentarios',
    annotationsNone: 'Ninguna anotación ni comentario.',
    annotationsFound: (n, types) => `${n} anotación${n !== 1 ? 'es' : ''} (${types}).`,
    annotationsAuthors: (names) => `Autores identificados: ${names}.`,
    sectionForm: 'Campos de formulario',
    formNone: 'Ningún campo de formulario.',
    formFound: (n) => `${n} campo${n !== 1 ? 's' : ''} de formulario, posiblemente ya rellenado${n !== 1 ? 's' : ''}.`,
    sectionHidden: 'Texto oculto',
    hiddenNone: 'No se detectó texto invisible ni contenido fuera de página.',
    hiddenInvisible: (n) => `${n} fragmento${n !== 1 ? 's' : ''} de texto en modo de renderizado invisible (capa OCR u ocultación).`,
    hiddenOutside: (n) => `${n} elemento${n !== 1 ? 's' : ''} de texto posicionado${n !== 1 ? 's' : ''} fuera del área visible de la página.`,
    sectionOcg: 'Capas opcionales',
    ocgNone: 'Ninguna capa opcional (OCG).',
    ocgFound: (names) => `Capas presentes: ${names}.`,
    sectionFonts: 'Fuentes utilizadas',
    fontsNone: 'Ninguna fuente referenciada.',
    fontsSummary: (embedded, total) => `${embedded} de ${total} fuente${total !== 1 ? 's' : ''} incrustada${embedded !== 1 ? 's' : ''} en el archivo.`,
    sectionEncryption: 'Cifrado',
    encryptedYes: 'El documento ya está protegido con contraseña.',
    encryptedNo: 'El documento no está cifrado: cualquiera puede abrirlo.',
    sectionPages: 'Páginas',
    pagesSummary: (n, size) => `${n} página${n !== 1 ? 's' : ''}, tamaño más frecuente ${size}.`,
    fixLink: 'Corregir con',
    severityLabels: { haute: 'Alta', moyenne: 'Media', basse: 'Baja', info: 'Info', ok: 'OK' },
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    dropHint: 'Nada é modificado: este relatório apenas lê o documento.',
    fileInfo: (pageCount, size) => `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size}`,
    busyMessage: 'Analisando o documento…',
    openError: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    encryptedError: 'Este PDF está protegido por senha e não pode ser aberto.',
    limitedBanner:
      'Este PDF está criptografado: além desta simples constatação, nenhuma outra análise é possível sem desbloqueá-lo antes (metadados, texto e scripts permanecem ilegíveis enquanto o arquivo estiver protegido).',
    limitedLink: 'Desbloquear este PDF',
    sectionMetadata: 'Metadados do documento',
    metaFields: [
      { label: 'Título', key: 'title' },
      { label: 'Autor', key: 'author' },
      { label: 'Assunto', key: 'subject' },
      { label: 'Palavras-chave', key: 'keywords' },
      { label: 'Aplicativo (criador)', key: 'creator' },
      { label: 'Produtor', key: 'producer' },
    ],
    metaEmpty: 'Nenhum metadado identificador encontrado.',
    metaFound: (n) => `${n} ${n !== 1 ? 'campos de metadados preenchidos' : 'campo de metadados preenchido'}.`,
    xmpPresent: 'Um pacote de metadados XMP também está presente no arquivo.',
    xmpAbsent: 'Sem metadados XMP.',
    sectionAutomations: 'JavaScript e ações automáticas',
    automationsNone: 'Nenhum script nem ação automática detectados.',
    automationsFound: (js, actions) =>
      `${js} bloco${js !== 1 ? 's' : ''} de JavaScript e ${actions} ${actions !== 1 ? 'ações automáticas' : 'ação automática'} detectados — um mecanismo pode ser executado ao abrir o documento.`,
    sectionLinks: 'Links externos',
    linksNone: 'Nenhum link externo.',
    linksFound: (n) => `${n} ${n !== 1 ? 'links externos encontrados' : 'link externo encontrado'}.`,
    sectionAttachments: 'Arquivos anexados',
    attachmentsNone: 'Nenhum arquivo anexado.',
    attachmentsFound: (n) => `${n} ${n !== 1 ? 'arquivos anexados incorporados' : 'arquivo anexado incorporado'} ao arquivo.`,
    sectionAnnotations: 'Anotações e comentários',
    annotationsNone: 'Nenhuma anotação nem comentário.',
    annotationsFound: (n, types) => `${n} ${n !== 1 ? 'anotações' : 'anotação'} (${types}).`,
    annotationsAuthors: (names) => `Autores identificados: ${names}.`,
    sectionForm: 'Campos de formulário',
    formNone: 'Nenhum campo de formulário.',
    formFound: (n) => `${n} ${n !== 1 ? 'campos de formulário, possivelmente já preenchidos' : 'campo de formulário, possivelmente já preenchido'}.`,
    sectionHidden: 'Texto oculto',
    hiddenNone: 'Nenhum texto invisível nem conteúdo fora da página detectado.',
    hiddenInvisible: (n) => `${n} ${n !== 1 ? 'fragmentos' : 'fragmento'} de texto em modo de renderização invisível (camada de OCR ou ocultação).`,
    hiddenOutside: (n) => `${n} ${n !== 1 ? 'elementos de texto posicionados' : 'elemento de texto posicionado'} fora da área visível da página.`,
    sectionOcg: 'Camadas opcionais',
    ocgNone: 'Nenhuma camada opcional (OCG).',
    ocgFound: (names) => `Camadas presentes: ${names}.`,
    sectionFonts: 'Fontes utilizadas',
    fontsNone: 'Nenhuma fonte referenciada.',
    fontsSummary: (embedded, total) => `${embedded} de ${total} fonte${total !== 1 ? 's' : ''} ${embedded !== 1 ? 'incorporadas' : 'incorporada'} ao arquivo.`,
    sectionEncryption: 'Criptografia',
    encryptedYes: 'O documento já está protegido por senha.',
    encryptedNo: 'O documento não está criptografado: qualquer pessoa pode abri-lo.',
    sectionPages: 'Páginas',
    pagesSummary: (n, size) => `${n} página${n !== 1 ? 's' : ''}, tamanho mais frequente ${size}.`,
    fixLink: 'Corrigir com',
    severityLabels: { haute: 'Alta', moyenne: 'Média', basse: 'Baixa', info: 'Info', ok: 'OK' },
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'कुछ भी बदला नहीं जाता: यह रिपोर्ट सिर्फ़ दस्तावेज़ पढ़ती है।',
    fileInfo: (pageCount, size) => `${pageCount} पृष्ठ · ${size}`,
    busyMessage: 'दस्तावेज़ का विश्लेषण हो रहा है…',
    openError: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    encryptedError: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    limitedBanner:
      'यह PDF एन्क्रिप्टेड है: इस सरल जाँच से आगे, इसे पहले अनलॉक किए बिना कोई और विश्लेषण संभव नहीं (जब तक फ़ाइल सुरक्षित है, मेटाडेटा, टेक्स्ट और स्क्रिप्ट पढ़े नहीं जा सकते)।',
    limitedLink: 'इस PDF को अनलॉक करें',
    sectionMetadata: 'दस्तावेज़ का मेटाडेटा',
    metaFields: [
      { label: 'शीर्षक', key: 'title' },
      { label: 'लेखक', key: 'author' },
      { label: 'विषय', key: 'subject' },
      { label: 'कीवर्ड', key: 'keywords' },
      { label: 'एप्लिकेशन (निर्माता)', key: 'creator' },
      { label: 'प्रोड्यूसर', key: 'producer' },
    ],
    metaEmpty: 'कोई पहचान कराने वाला मेटाडेटा नहीं मिला।',
    metaFound: (n) => `${n} मेटाडेटा फ़ील्ड भरे हुए हैं।`,
    xmpPresent: 'फ़ाइल में एक XMP मेटाडेटा पैकेट भी मौजूद है।',
    xmpAbsent: 'कोई XMP मेटाडेटा नहीं।',
    sectionAutomations: 'JavaScript और स्वचालित क्रियाएँ',
    automationsNone: 'कोई स्क्रिप्ट या स्वचालित क्रिया नहीं मिली।',
    automationsFound: (js, actions) =>
      `${js} JavaScript ब्लॉक और ${actions} स्वचालित क्रियाएँ मिलीं — दस्तावेज़ खुलते समय कोई प्रक्रिया चल सकती है।`,
    sectionLinks: 'बाहरी लिंक',
    linksNone: 'कोई बाहरी लिंक नहीं।',
    linksFound: (n) => `${n} बाहरी लिंक मिले।`,
    sectionAttachments: 'संलग्न फ़ाइलें',
    attachmentsNone: 'कोई संलग्न फ़ाइल नहीं।',
    attachmentsFound: (n) => `फ़ाइल में ${n} संलग्न फ़ाइलें जड़ी हैं।`,
    sectionAnnotations: 'एनोटेशन और टिप्पणियाँ',
    annotationsNone: 'कोई एनोटेशन या टिप्पणी नहीं।',
    annotationsFound: (n, types) => `${n} एनोटेशन (${types})।`,
    annotationsAuthors: (names) => `पहचाने गए लेखक: ${names}।`,
    sectionForm: 'फ़ॉर्म फ़ील्ड',
    formNone: 'कोई फ़ॉर्म फ़ील्ड नहीं।',
    formFound: (n) => `${n} फ़ॉर्म फ़ील्ड, जो संभवतः पहले से भरे हुए हों।`,
    sectionHidden: 'छिपा हुआ टेक्स्ट',
    hiddenNone: 'कोई अदृश्य टेक्स्ट या पृष्ठ से बाहर की सामग्री नहीं मिली।',
    hiddenInvisible: (n) => `अदृश्य रेंडरिंग वाले टेक्स्ट के ${n} अंश (OCR परत या छिपाव)।`,
    hiddenOutside: (n) => `पृष्ठ के दिखने वाले क्षेत्र के बाहर रखे गए टेक्स्ट के ${n} तत्व।`,
    sectionOcg: 'वैकल्पिक परतें',
    ocgNone: 'कोई वैकल्पिक परत (OCG) नहीं।',
    ocgFound: (names) => `मौजूद परतें: ${names}।`,
    sectionFonts: 'इस्तेमाल किए गए फ़ॉन्ट',
    fontsNone: 'कोई फ़ॉन्ट संदर्भित नहीं।',
    fontsSummary: (embedded, total) => `${total} में से ${embedded} फ़ॉन्ट फ़ाइल में जड़े हैं।`,
    sectionEncryption: 'एन्क्रिप्शन',
    encryptedYes: 'दस्तावेज़ पहले से पासवर्ड से सुरक्षित है।',
    encryptedNo: 'दस्तावेज़ एन्क्रिप्टेड नहीं है: कोई भी उसे खोल सकता है।',
    sectionPages: 'पृष्ठ',
    pagesSummary: (n, size) => `${n} पृष्ठ, सबसे आम आकार ${size}।`,
    fixLink: 'इससे ठीक करें',
    severityLabels: { haute: 'उच्च', moyenne: 'मध्यम', basse: 'निम्न', info: 'जानकारी', ok: 'ठीक' },
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'لا يتغيّر أي شيء: يكتفي هذا التقرير بقراءة المستند.',
    fileInfo: (pageCount, size) => `${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} · ${size}`,
    busyMessage: 'جارٍ تحليل المستند…',
    openError: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    encryptedError: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    limitedBanner:
      'ملف PDF هذا مشفّر: وبعد هذه الملاحظة البسيطة، لا يمكن إجراء أي تحليل آخر من دون إزالة الحماية أولًا (تبقى البيانات الوصفية والنص والبرامج النصية غير مقروءة ما دام الملف محميًا).',
    limitedLink: 'إزالة الحماية عن ملف PDF هذا',
    sectionMetadata: 'البيانات الوصفية للمستند',
    metaFields: [
      { label: 'العنوان', key: 'title' },
      { label: 'المؤلف', key: 'author' },
      { label: 'الموضوع', key: 'subject' },
      { label: 'الكلمات المفتاحية', key: 'keywords' },
      { label: 'التطبيق (المنشئ)', key: 'creator' },
      { label: 'المُنتِج', key: 'producer' },
    ],
    metaEmpty: 'لم يُعثر على أي بيانات وصفية تعريفية.',
    metaFound: (n) => `حقول البيانات الوصفية المعبّأة: ${n}.`,
    xmpPresent: 'توجد أيضًا حزمة بيانات وصفية XMP في الملف.',
    xmpAbsent: 'لا توجد بيانات وصفية XMP.',
    sectionAutomations: 'JavaScript والإجراءات التلقائية',
    automationsNone: 'لم يُكتشف أي برنامج نصي أو إجراء تلقائي.',
    automationsFound: (js, actions) =>
      `اكتُشفت كتل JavaScript (${js}) وإجراءات تلقائية (${actions}) — قد تعمل آلية ما عند فتح المستند.`,
    sectionLinks: 'الروابط الخارجية',
    linksNone: 'لا توجد روابط خارجية.',
    linksFound: (n) => `الروابط الخارجية التي عُثر عليها: ${n}.`,
    sectionAttachments: 'المرفقات',
    attachmentsNone: 'لا توجد مرفقات.',
    attachmentsFound: (n) => `المرفقات المضمّنة في الملف: ${n}.`,
    sectionAnnotations: 'التعليقات والملاحظات',
    annotationsNone: 'لا توجد تعليقات ولا ملاحظات.',
    annotationsFound: (n, types) => `التعليقات: ${n} (${types}).`,
    annotationsAuthors: (names) => `المؤلفون المحدَّدون: ${names}.`,
    sectionForm: 'حقول النموذج',
    formNone: 'لا توجد حقول نموذج.',
    formFound: (n) => `حقول النموذج: ${n}، وقد تكون معبّأة مسبقًا.`,
    sectionHidden: 'النص المخفي',
    hiddenNone: 'لم يُكتشف أي نص غير مرئي ولا محتوى خارج الصفحة.',
    hiddenInvisible: (n) => `مقاطع النص غير المرئية: ${n} (طبقة OCR أو إخفاء).`,
    hiddenOutside: (n) => `عناصر النص الموضوعة خارج المنطقة المرئية من الصفحة: ${n}.`,
    sectionOcg: 'الطبقات الاختيارية',
    ocgNone: 'لا توجد طبقات اختيارية (OCG).',
    ocgFound: (names) => `الطبقات الموجودة: ${names}.`,
    sectionFonts: 'الخطوط المستخدمة',
    fontsNone: 'لا توجد أي خطوط مُشار إليها.',
    fontsSummary: (embedded, total) => `الخطوط المضمّنة في الملف: ${embedded} من ${total}.`,
    sectionEncryption: 'التشفير',
    encryptedYes: 'المستند محمي بكلمة مرور بالفعل.',
    encryptedNo: 'المستند غير مشفّر: يستطيع أي شخص فتحه.',
    sectionPages: 'الصفحات',
    pagesSummary: (n, size) => `${formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}، والمقاس الأكثر شيوعًا ${size}.`,
    fixLink: 'صحّح باستخدام',
    severityLabels: { haute: 'عالية', moyenne: 'متوسطة', basse: 'منخفضة', info: 'معلومة', ok: 'سليم' },
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'ไม่มีสิ่งใดถูกแก้ไข รายงานนี้เพียงอ่านเอกสาร',
    fileInfo: (pageCount, size) => `${pageCount} หน้า · ${size}`,
    busyMessage: 'กำลังวิเคราะห์เอกสาร…',
    openError: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    encryptedError: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    limitedBanner:
      'PDF นี้ถูกเข้ารหัส นอกจากข้อสังเกตนี้แล้ว จะวิเคราะห์เพิ่มเติมไม่ได้หากไม่ปลดล็อกก่อน (เมทาดาทา ข้อความ และสคริปต์ยังอ่านไม่ได้ตราบที่ไฟล์ถูกป้องกัน)',
    limitedLink: 'ปลดล็อก PDF นี้',
    sectionMetadata: 'เมทาดาทาของเอกสาร',
    metaFields: [
      { label: 'ชื่อเรื่อง', key: 'title' },
      { label: 'ผู้เขียน', key: 'author' },
      { label: 'หัวข้อ', key: 'subject' },
      { label: 'คำสำคัญ', key: 'keywords' },
      { label: 'แอปพลิเคชัน (ผู้สร้าง)', key: 'creator' },
      { label: 'ผู้ผลิต', key: 'producer' },
    ],
    metaEmpty: 'ไม่พบเมทาดาทาที่ระบุตัวตนได้',
    metaFound: (n) => `มีเมทาดาทาที่กรอกไว้ ${n} ช่อง`,
    xmpPresent: 'มีชุดเมทาดาทา XMP อยู่ในไฟล์ด้วย',
    xmpAbsent: 'ไม่มีเมทาดาทา XMP',
    sectionAutomations: 'JavaScript และการดำเนินการอัตโนมัติ',
    automationsNone: 'ไม่พบสคริปต์หรือการดำเนินการอัตโนมัติ',
    automationsFound: (js, actions) =>
      `ตรวจพบบล็อก JavaScript ${js} บล็อก และการดำเนินการอัตโนมัติ ${actions} รายการ กลไกอาจทำงานเมื่อเปิดเอกสาร`,
    sectionLinks: 'ลิงก์ภายนอก',
    linksNone: 'ไม่มีลิงก์ภายนอก',
    linksFound: (n) => `พบลิงก์ภายนอก ${n} ลิงก์`,
    sectionAttachments: 'ไฟล์แนบ',
    attachmentsNone: 'ไม่มีไฟล์แนบ',
    attachmentsFound: (n) => `มีไฟล์แนบ ${n} รายการฝังอยู่ในไฟล์`,
    sectionAnnotations: 'คำอธิบายประกอบและความคิดเห็น',
    annotationsNone: 'ไม่มีคำอธิบายประกอบหรือความคิดเห็น',
    annotationsFound: (n, types) => `คำอธิบายประกอบ ${n} รายการ (${types})`,
    annotationsAuthors: (names) => `ผู้เขียนที่ระบุได้: ${names}`,
    sectionForm: 'ช่องแบบฟอร์ม',
    formNone: 'ไม่มีช่องแบบฟอร์ม',
    formFound: (n) => `ช่องแบบฟอร์ม ${n} ช่อง ซึ่งอาจมีการกรอกไว้ล่วงหน้า`,
    sectionHidden: 'ข้อความที่ซ่อน',
    hiddenNone: 'ไม่พบข้อความที่มองไม่เห็นหรือเนื้อหานอกหน้า',
    hiddenInvisible: (n) => `ข้อความที่แสดงแบบมองไม่เห็น ${n} ตอน (ชั้น OCR หรือการซ่อน)`,
    hiddenOutside: (n) => `องค์ประกอบข้อความ ${n} รายการวางอยู่นอกพื้นที่ที่มองเห็นของหน้า`,
    sectionOcg: 'เลเยอร์ที่เลือกได้',
    ocgNone: 'ไม่มีเลเยอร์ที่เลือกได้ (OCG)',
    ocgFound: (names) => `เลเยอร์ที่มี: ${names}`,
    sectionFonts: 'แบบอักษรที่ใช้',
    fontsNone: 'ไม่มีแบบอักษรที่อ้างถึง',
    fontsSummary: (embedded, total) => `ฝังแบบอักษรไว้ในไฟล์ ${embedded} จาก ${total} แบบ`,
    sectionEncryption: 'การเข้ารหัส',
    encryptedYes: 'เอกสารนี้ป้องกันด้วยรหัสผ่านอยู่แล้ว',
    encryptedNo: 'เอกสารนี้ไม่ได้เข้ารหัส ใครก็เปิดได้',
    sectionPages: 'หน้า',
    pagesSummary: (n, size) => `${n} หน้า ขนาดที่พบบ่อยที่สุดคือ ${size}`,
    fixLink: 'แก้ไขด้วย',
    severityLabels: { haute: 'สูง', moyenne: 'ปานกลาง', basse: 'ต่ำ', info: 'ข้อมูล', ok: 'ปกติ' },
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    dropHint: '何も変更されません。このレポートはドキュメントを読み取るだけです。',
    fileInfo: (pageCount, size) => `${pageCount}ページ · ${size}`,
    busyMessage: 'ドキュメントを解析しています…',
    openError: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    encryptedError: 'このPDFはパスワードで保護されているため、開けません。',
    limitedBanner:
      'このPDFは暗号化されています。この確認以外の解析は、先にロックを解除しないとできません（ファイルが保護されている間は、メタデータ、テキスト、スクリプトを読み取れません）。',
    limitedLink: 'このPDFのロックを解除',
    sectionMetadata: 'ドキュメントのメタデータ',
    metaFields: [
      { label: 'タイトル', key: 'title' },
      { label: '作成者', key: 'author' },
      { label: '件名', key: 'subject' },
      { label: 'キーワード', key: 'keywords' },
      { label: 'アプリケーション（作成元）', key: 'creator' },
      { label: 'PDF変換ソフト', key: 'producer' },
    ],
    metaEmpty: '個人を特定できるメタデータは見つかりませんでした。',
    metaFound: (n) => `入力済みのメタデータ項目：${n}件。`,
    xmpPresent: 'ファイルにはXMPメタデータのパケットも含まれています。',
    xmpAbsent: 'XMPメタデータはありません。',
    sectionAutomations: 'JavaScriptと自動アクション',
    automationsNone: 'スクリプトも自動アクションも検出されませんでした。',
    automationsFound: (js, actions) =>
      `JavaScriptブロック${js}件と自動アクション${actions}件が検出されました。ドキュメントを開くと、何らかの処理が実行される可能性があります。`,
    sectionLinks: '外部リンク',
    linksNone: '外部リンクはありません。',
    linksFound: (n) => `外部リンクが${n}件見つかりました。`,
    sectionAttachments: '添付ファイル',
    attachmentsNone: '添付ファイルはありません。',
    attachmentsFound: (n) => `ファイルに埋め込まれた添付ファイル：${n}件。`,
    sectionAnnotations: '注釈とコメント',
    annotationsNone: '注釈もコメントもありません。',
    annotationsFound: (n, types) => `注釈${n}件（${types}）。`,
    annotationsAuthors: (names) => `確認された作成者：${names}。`,
    sectionForm: 'フォーム項目',
    formNone: 'フォーム項目はありません。',
    formFound: (n) => `フォーム項目が${n}件あります。すでに入力されている可能性があります。`,
    sectionHidden: '隠しテキスト',
    hiddenNone: '見えないテキストも、ページ外のコンテンツも検出されませんでした。',
    hiddenInvisible: (n) => `不可視の描画モードのテキスト断片：${n}件（OCRレイヤーまたは隠蔽）。`,
    hiddenOutside: (n) => `ページの可視領域の外に配置されたテキスト要素：${n}件。`,
    sectionOcg: 'オプションのレイヤー',
    ocgNone: 'オプションのレイヤー（OCG）はありません。',
    ocgFound: (names) => `含まれているレイヤー：${names}。`,
    sectionFonts: '使用されているフォント',
    fontsNone: '参照されているフォントはありません。',
    fontsSummary: (embedded, total) => `${total}個のフォントのうち、${embedded}個がファイルに埋め込まれています。`,
    sectionEncryption: '暗号化',
    encryptedYes: 'このドキュメントは、すでにパスワードで保護されています。',
    encryptedNo: 'このドキュメントは暗号化されていません。誰でも開けます。',
    sectionPages: 'ページ',
    pagesSummary: (n, size) => `${n}ページ。最も多いサイズは${size}です。`,
    fixLink: '修正に使うツール：',
    severityLabels: { haute: '高', moyenne: '中', basse: '低', info: '情報', ok: 'OK' },
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'Нічого не змінюється: цей звіт лише читає документ.',
    fileInfo: (pageCount, size) => `${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')} · ${size}`,
    busyMessage: 'Аналіз документа…',
    openError: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    encryptedError: 'Цей PDF захищено паролем, і його не можна відкрити.',
    limitedBanner:
      'Цей PDF зашифровано: окрім цього простого твердження, жодного іншого аналізу неможливо виконати, не розблокувавши його спершу (метадані, текст і скрипти залишаються нечитабельними, доки файл захищено).',
    limitedLink: 'Розблокувати цей PDF',
    sectionMetadata: 'Метадані документа',
    metaFields: [
      { label: 'Заголовок', key: 'title' },
      { label: 'Автор', key: 'author' },
      { label: 'Тема', key: 'subject' },
      { label: 'Ключові слова', key: 'keywords' },
      { label: 'Застосунок (творець)', key: 'creator' },
      { label: 'Виробник', key: 'producer' },
    ],
    metaEmpty: 'Жодних ідентифікувальних метаданих не знайдено.',
    metaFound: (n) => `Заповнених полів метаданих: ${n}.`,
    xmpPresent: 'У файлі також є пакет метаданих XMP.',
    xmpAbsent: 'Без метаданих XMP.',
    sectionAutomations: 'JavaScript і автоматичні дії',
    automationsNone: 'Жодного скрипта чи автоматичної дії не виявлено.',
    automationsFound: (js, actions) =>
      `Виявлено: блоків JavaScript: ${js}, автоматичних дій: ${actions}. Механізм може виконатися під час відкриття документа.`,
    sectionLinks: 'Зовнішні посилання',
    linksNone: 'Зовнішніх посилань немає.',
    linksFound: (n) => `Знайдено зовнішніх посилань: ${n}.`,
    sectionAttachments: 'Вкладені файли',
    attachmentsNone: 'Вкладених файлів немає.',
    attachmentsFound: (n) => `У файл вбудовано вкладених файлів: ${n}.`,
    sectionAnnotations: 'Анотації та коментарі',
    annotationsNone: 'Анотацій і коментарів немає.',
    annotationsFound: (n, types) => `Анотацій: ${n} (${types}).`,
    annotationsAuthors: (names) => `Виявлені автори: ${names}.`,
    sectionForm: 'Поля форм',
    formNone: 'Полів форм немає.',
    formFound: (n) => `Полів форм: ${n}, можливо, уже заповнених.`,
    sectionHidden: 'Прихований текст',
    hiddenNone: 'Невидимого тексту чи вмісту за межами сторінки не виявлено.',
    hiddenInvisible: (n) => `Фрагментів тексту в режимі невидимого відтворення (шар OCR чи приховування): ${n}.`,
    hiddenOutside: (n) => `Текстових елементів, розміщених за межами видимої ділянки сторінки: ${n}.`,
    sectionOcg: 'Необовʼязкові шари',
    ocgNone: 'Необовʼязкових шарів (OCG) немає.',
    ocgFound: (names) => `Наявні шари: ${names}.`,
    sectionFonts: 'Використані шрифти',
    fontsNone: 'Жодного шрифту не вказано.',
    fontsSummary: (embedded, total) => `Шрифтів, вбудованих у файл: ${embedded} із ${total}.`,
    sectionEncryption: 'Шифрування',
    encryptedYes: 'Документ уже захищено паролем.',
    encryptedNo: 'Документ не зашифровано: будь-хто може його відкрити.',
    sectionPages: 'Сторінки',
    pagesSummary: (n, size) => `Сторінок: ${n}; найпоширеніший розмір: ${size}.`,
    fixLink: 'Виправити за допомогою',
    severityLabels: { haute: 'Висока', moyenne: 'Середня', basse: 'Низька', info: 'Інфо', ok: 'OK' },
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropHint: '아무것도 수정되지 않습니다. 이 보고서는 문서를 읽기만 합니다.',
    fileInfo: (pageCount, size) => `${pageCount}페이지 · ${size}`,
    busyMessage: '문서를 분석하는 중…',
    openError: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    encryptedError: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    limitedBanner:
      '이 PDF는 암호화되어 있습니다. 이 사실 확인 외에는 먼저 잠금을 해제하지 않으면 다른 분석을 할 수 없습니다(파일이 보호되어 있는 동안 메타데이터, 텍스트, 스크립트를 읽을 수 없습니다).',
    limitedLink: '이 PDF 잠금 해제',
    sectionMetadata: '문서 메타데이터',
    metaFields: [
      { label: '제목', key: 'title' },
      { label: '작성자', key: 'author' },
      { label: '주제', key: 'subject' },
      { label: '키워드', key: 'keywords' },
      { label: '응용 프로그램(작성 프로그램)', key: 'creator' },
      { label: '생성 프로그램', key: 'producer' },
    ],
    metaEmpty: '신원을 알 수 있는 메타데이터가 없습니다.',
    metaFound: (n) => `입력된 메타데이터 필드가 ${n}개 있습니다.`,
    xmpPresent: '파일에 XMP 메타데이터 패키지도 들어 있습니다.',
    xmpAbsent: 'XMP 메타데이터가 없습니다.',
    sectionAutomations: 'JavaScript 및 자동 동작',
    automationsNone: '스크립트나 자동 동작이 감지되지 않았습니다.',
    automationsFound: (js, actions) =>
      `JavaScript 블록 ${js}개와 자동 동작 ${actions}개가 감지되었습니다. 문서를 열 때 실행될 수 있습니다.`,
    sectionLinks: '외부 링크',
    linksNone: '외부 링크가 없습니다.',
    linksFound: (n) => `외부 링크 ${n}개를 찾았습니다.`,
    sectionAttachments: '첨부 파일',
    attachmentsNone: '첨부 파일이 없습니다.',
    attachmentsFound: (n) => `파일에 포함된 첨부 파일이 ${n}개 있습니다.`,
    sectionAnnotations: '주석 및 댓글',
    annotationsNone: '주석이나 댓글이 없습니다.',
    annotationsFound: (n, types) => `주석 ${n}개(${types}).`,
    annotationsAuthors: (names) => `확인된 작성자: ${names}.`,
    sectionForm: '양식 필드',
    formNone: '양식 필드가 없습니다.',
    formFound: (n) => `양식 필드 ${n}개이며, 이미 입력되어 있을 수 있습니다.`,
    sectionHidden: '숨겨진 텍스트',
    hiddenNone: '보이지 않는 텍스트나 페이지 밖의 콘텐츠가 감지되지 않았습니다.',
    hiddenInvisible: (n) => `보이지 않는 렌더링 모드의 텍스트 조각 ${n}개(OCR 레이어 또는 가려진 내용).`,
    hiddenOutside: (n) => `페이지의 보이는 영역 밖에 배치된 텍스트 요소 ${n}개.`,
    sectionOcg: '선택적 레이어',
    ocgNone: '선택적 레이어(OCG)가 없습니다.',
    ocgFound: (names) => `있는 레이어: ${names}.`,
    sectionFonts: '사용된 글꼴',
    fontsNone: '참조된 글꼴이 없습니다.',
    fontsSummary: (embedded, total) => `글꼴 ${total}개 중 ${embedded}개가 파일에 포함되어 있습니다.`,
    sectionEncryption: '암호화',
    encryptedYes: '문서가 이미 비밀번호로 보호되어 있습니다.',
    encryptedNo: '문서가 암호화되어 있지 않아 누구나 열 수 있습니다.',
    sectionPages: '페이지',
    pagesSummary: (n, size) => `${n}페이지이며, 가장 많이 쓰인 크기는 ${size}입니다.`,
    fixLink: '수정 도구:',
    severityLabels: { haute: '높음', moyenne: '보통', basse: '낮음', info: '정보', ok: '양호' },
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'Ничего не изменяется: этот отчёт лишь читает документ.',
    fileInfo: (pageCount, size) => `${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')} · ${size}`,
    busyMessage: 'Анализ документа…',
    openError: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    encryptedError: 'Этот PDF защищён паролем и не может быть открыт.',
    limitedBanner:
      'Этот PDF зашифрован: кроме этого факта, никакой другой анализ невозможен, пока не снять защиту (метаданные, текст и скрипты остаются нечитаемыми, пока файл защищён).',
    limitedLink: 'Снять защиту с этого PDF',
    sectionMetadata: 'Метаданные документа',
    metaFields: [
      { label: 'Название', key: 'title' },
      { label: 'Автор', key: 'author' },
      { label: 'Тема', key: 'subject' },
      { label: 'Ключевые слова', key: 'keywords' },
      { label: 'Приложение (создатель)', key: 'creator' },
      { label: 'Производитель', key: 'producer' },
    ],
    metaEmpty: 'Идентифицирующих метаданных не найдено.',
    metaFound: (n) => `Заполнено полей метаданных: ${n}.`,
    xmpPresent: 'В файле также есть пакет метаданных XMP.',
    xmpAbsent: 'Метаданных XMP нет.',
    sectionAutomations: 'JavaScript и автоматические действия',
    automationsNone: 'Скриптов и автоматических действий не обнаружено.',
    automationsFound: (js, actions) =>
      `Обнаружено блоков JavaScript: ${js}, автоматических действий: ${actions} — какой-то механизм может выполниться при открытии документа.`,
    sectionLinks: 'Внешние ссылки',
    linksNone: 'Внешних ссылок нет.',
    linksFound: (n) => `Найдено внешних ссылок: ${n}.`,
    sectionAttachments: 'Вложения',
    attachmentsNone: 'Вложений нет.',
    attachmentsFound: (n) => `Вложений, встроенных в файл: ${n}.`,
    sectionAnnotations: 'Аннотации и комментарии',
    annotationsNone: 'Аннотаций и комментариев нет.',
    annotationsFound: (n, types) => `Аннотаций: ${n} (${types}).`,
    annotationsAuthors: (names) => `Выявленные авторы: ${names}.`,
    sectionForm: 'Поля формы',
    formNone: 'Полей формы нет.',
    formFound: (n) => `Полей формы: ${n}, возможно, уже заполненных.`,
    sectionHidden: 'Скрытый текст',
    hiddenNone: 'Невидимого текста и содержимого за пределами страницы не обнаружено.',
    hiddenInvisible: (n) => `Фрагментов текста с невидимой отрисовкой (слой OCR или маскировка): ${n}.`,
    hiddenOutside: (n) => `Элементов текста, расположенных за пределами видимой области страницы: ${n}.`,
    sectionOcg: 'Необязательные слои',
    ocgNone: 'Необязательных слоёв (OCG) нет.',
    ocgFound: (names) => `Имеющиеся слои: ${names}.`,
    sectionFonts: 'Используемые шрифты',
    fontsNone: 'Ни один шрифт не указан.',
    fontsSummary: (embedded, total) => `Шрифтов, встроенных в файл: ${embedded} из ${total}.`,
    sectionEncryption: 'Шифрование',
    encryptedYes: 'Документ уже защищён паролем.',
    encryptedNo: 'Документ не зашифрован: открыть его может кто угодно.',
    sectionPages: 'Страницы',
    pagesSummary: (n, size) => `Страниц: ${n}, самый распространённый формат — ${size}.`,
    fixLink: 'Исправить с помощью',
    severityLabels: { haute: 'Высокая', moyenne: 'Средняя', basse: 'Низкая', info: 'Инфо', ok: 'ОК' },
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '不会做任何修改：此报告只读取文档。',
    fileInfo: (pageCount, size) => `${pageCount} 页 · ${size}`,
    busyMessage: '正在分析文档…',
    openError: '无法读取此 PDF。请确认它是有效的文件。',
    encryptedError: '此 PDF 受密码保护，无法打开。',
    limitedBanner:
      '此 PDF 已加密：除了这一点之外，不先解除密码就无法进行任何其他分析（只要文件仍受保护，元数据、文字和脚本就无法读取）。',
    limitedLink: '解除此 PDF 的密码',
    sectionMetadata: '文档元数据',
    metaFields: [
      { label: '标题', key: 'title' },
      { label: '作者', key: 'author' },
      { label: '主题', key: 'subject' },
      { label: '关键词', key: 'keywords' },
      { label: '应用程序（创建程序）', key: 'creator' },
      { label: '生成程序', key: 'producer' },
    ],
    metaEmpty: '没有发现可识别身份的元数据。',
    metaFound: (n) => `已填写 ${n} 个元数据字段。`,
    xmpPresent: '文件中还包含一个 XMP 元数据包。',
    xmpAbsent: '没有 XMP 元数据。',
    sectionAutomations: 'JavaScript 与自动操作',
    automationsNone: '没有检测到任何脚本或自动操作。',
    automationsFound: (js, actions) =>
      `检测到 ${js} 段 JavaScript 和 ${actions} 项自动操作——打开文档时可能会执行某种机制。`,
    sectionLinks: '外部链接',
    linksNone: '没有外部链接。',
    linksFound: (n) => `找到 ${n} 个外部链接。`,
    sectionAttachments: '附件',
    attachmentsNone: '没有附件。',
    attachmentsFound: (n) => `文件中嵌入了 ${n} 个附件。`,
    sectionAnnotations: '批注与评论',
    annotationsNone: '没有批注或评论。',
    annotationsFound: (n, types) => `${n} 条批注（${types}）。`,
    annotationsAuthors: (names) => `已识别的作者：${names}。`,
    sectionForm: '表单字段',
    formNone: '没有表单字段。',
    formFound: (n) => `${n} 个表单字段，可能已预先填写。`,
    sectionHidden: '隐藏文字',
    hiddenNone: '没有检测到不可见的文字，也没有页面之外的内容。',
    hiddenInvisible: (n) => `${n} 段文字以不可见方式呈现（OCR 层或刻意隐藏）。`,
    hiddenOutside: (n) => `${n} 个文字元素位于页面可见区域之外。`,
    sectionOcg: '可选图层',
    ocgNone: '没有可选图层（OCG）。',
    ocgFound: (names) => `存在的图层：${names}。`,
    sectionFonts: '使用的字体',
    fontsNone: '没有引用任何字体。',
    fontsSummary: (embedded, total) => `${total} 种字体中，有 ${embedded} 种已嵌入文件。`,
    sectionEncryption: '加密',
    encryptedYes: '文档已经受密码保护。',
    encryptedNo: '文档没有加密：任何人都可以打开它。',
    sectionPages: '页面',
    pagesSummary: (n, size) => `${n} 页，最常见的页面尺寸为 ${size}。`,
    fixLink: '使用以下工具修正',
    severityLabels: { haute: '高', moyenne: '中', basse: '低', info: '提示', ok: '正常' },
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropHint: 'Nic nie jest zmieniane: ten raport tylko odczytuje dokument.',
    fileInfo: (pageCount, size) => `${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'} · ${size}`,
    busyMessage: 'Analizowanie dokumentu…',
    openError: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    encryptedError: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    limitedBanner:
      'Ten plik PDF jest zaszyfrowany: poza tym prostym stwierdzeniem żadna inna analiza nie jest możliwa bez wcześniejszego odblokowania go (metadane, tekst i skrypty pozostają nieczytelne, dopóki plik jest zabezpieczony).',
    limitedLink: 'Odblokuj ten plik PDF',
    sectionMetadata: 'Metadane dokumentu',
    metaFields: [
      { label: 'Tytuł', key: 'title' },
      { label: 'Autor', key: 'author' },
      { label: 'Temat', key: 'subject' },
      { label: 'Słowa kluczowe', key: 'keywords' },
      { label: 'Aplikacja (twórca)', key: 'creator' },
      { label: 'Producent', key: 'producer' },
    ],
    metaEmpty: 'Nie znaleziono żadnych identyfikujących metadanych.',
    metaFound: (n) => (n === 1 ? `${n} wypełnione pole metadanych.` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} wypełnione pola metadanych.` : `${n} wypełnionych pól metadanych.`),
    xmpPresent: 'W pliku obecny jest też pakiet metadanych XMP.',
    xmpAbsent: 'Brak metadanych XMP.',
    sectionAutomations: 'JavaScript i akcje automatyczne',
    automationsNone: 'Nie wykryto żadnego skryptu ani akcji automatycznej.',
    automationsFound: (js, actions) =>
      `Wykryto ${js} ${js === 1 ? 'blok' : js % 10 >= 2 && js % 10 <= 4 && !(js % 100 >= 12 && js % 100 <= 14) ? 'bloki' : 'bloków'} JavaScript i ${actions} ${actions === 1 ? 'akcję automatyczną' : actions % 10 >= 2 && actions % 10 <= 4 && !(actions % 100 >= 12 && actions % 100 <= 14) ? 'akcje automatyczne' : 'akcji automatycznych'} — mechanizm może się uruchomić przy otwarciu dokumentu.`,
    sectionLinks: 'Linki zewnętrzne',
    linksNone: 'Brak linków zewnętrznych.',
    linksFound: (n) => (n === 1 ? `Znaleziono ${n} link zewnętrzny.` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `Znaleziono ${n} linki zewnętrzne.` : `Znaleziono ${n} linków zewnętrznych.`),
    sectionAttachments: 'Załączone pliki',
    attachmentsNone: 'Brak załączonych plików.',
    attachmentsFound: (n) => (n === 1 ? `${n} plik załączony w dokumencie.` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} pliki załączone w dokumencie.` : `${n} plików załączonych w dokumencie.`),
    sectionAnnotations: 'Adnotacje i komentarze',
    annotationsNone: 'Brak adnotacji i komentarzy.',
    annotationsFound: (n, types) => `${n} ${n === 1 ? 'adnotacja' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'adnotacje' : 'adnotacji'} (${types}).`,
    annotationsAuthors: (names) => `Zidentyfikowani autorzy: ${names}.`,
    sectionForm: 'Pola formularza',
    formNone: 'Brak pól formularza.',
    formFound: (n) => (n === 1 ? `${n} pole formularza, możliwe że już wypełnione.` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} pola formularza, możliwe że już wypełnione.` : `${n} pól formularza, możliwe że już wypełnione.`),
    sectionHidden: 'Ukryty tekst',
    hiddenNone: 'Nie wykryto niewidocznego tekstu ani treści poza stroną.',
    hiddenInvisible: (n) => `${n} ${n === 1 ? 'fragment' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'fragmenty' : 'fragmentów'} tekstu w trybie niewidocznego renderowania (warstwa OCR lub ukrycie).`,
    hiddenOutside: (n) => `${n} ${n === 1 ? 'element tekstowy umieszczony' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'elementy tekstowe umieszczone' : 'elementów tekstowych umieszczonych'} poza widocznym obszarem strony.`,
    sectionOcg: 'Warstwy opcjonalne',
    ocgNone: 'Brak warstw opcjonalnych (OCG).',
    ocgFound: (names) => `Obecne warstwy: ${names}.`,
    sectionFonts: 'Użyte czcionki',
    fontsNone: 'Brak przywołanych czcionek.',
    fontsSummary: (embedded, total) => `${embedded} z ${total} ${total === 1 ? 'czcionki' : 'czcionek'} osadzonych w pliku.`,
    sectionEncryption: 'Szyfrowanie',
    encryptedYes: 'Dokument jest już zabezpieczony hasłem.',
    encryptedNo: 'Dokument nie jest zaszyfrowany: każdy może go otworzyć.',
    sectionPages: 'Strony',
    pagesSummary: (n, size) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}, najczęstszy rozmiar ${size}.`,
    fixLink: 'Napraw za pomocą',
    severityLabels: { haute: 'Wysoka', moyenne: 'Średnia', basse: 'Niska', info: 'Info', ok: 'OK' },
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropHint: 'Hiçbir şey değiştirilmez: bu rapor belgeyi yalnızca okur.',
    fileInfo: (pageCount, size) => `${pageCount} sayfa · ${size}`,
    busyMessage: 'Belge inceleniyor…',
    openError: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    encryptedError: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    limitedBanner:
      'Bu PDF şifrelenmiş: bu basit tespitin ötesinde, önce kilidini açmadan başka bir analiz yapılamaz (meta veriler, metin ve betikler dosya korumalı olduğu sürece okunamaz kalır).',
    limitedLink: 'Bu PDF’in kilidini aç',
    sectionMetadata: 'Belge meta verileri',
    metaFields: [
      { label: 'Başlık', key: 'title' },
      { label: 'Yazar', key: 'author' },
      { label: 'Konu', key: 'subject' },
      { label: 'Anahtar kelimeler', key: 'keywords' },
      { label: 'Uygulama (oluşturan)', key: 'creator' },
      { label: 'Üretici', key: 'producer' },
    ],
    metaEmpty: 'Belirleyici bir meta veri bulunamadı.',
    metaFound: (n) => `${n} meta veri alanı dolduruldu.`,
    xmpPresent: 'Dosyada bir XMP meta veri paketi de bulunuyor.',
    xmpAbsent: 'XMP meta verisi yok.',
    sectionAutomations: 'JavaScript ve otomatik eylemler',
    automationsNone: 'Betik veya otomatik eylem tespit edilmedi.',
    automationsFound: (js, actions) =>
      `${js} JavaScript bloğu ve ${actions} otomatik eylem tespit edildi — belge açılırken bir mekanizma çalışabilir.`,
    sectionLinks: 'Dış bağlantılar',
    linksNone: 'Dış bağlantı yok.',
    linksFound: (n) => `${n} dış bağlantı bulundu.`,
    sectionAttachments: 'Ek dosyalar',
    attachmentsNone: 'Ek dosya yok.',
    attachmentsFound: (n) => `Dosyaya gömülü ${n} ek dosya.`,
    sectionAnnotations: 'Notlar ve yorumlar',
    annotationsNone: 'Not veya yorum yok.',
    annotationsFound: (n, types) => `${n} not (${types}).`,
    annotationsAuthors: (names) => `Tespit edilen yazarlar: ${names}.`,
    sectionForm: 'Form alanları',
    formNone: 'Form alanı yok.',
    formFound: (n) => `${n} form alanı, muhtemelen zaten dolduruldu.`,
    sectionHidden: 'Gizli metin',
    hiddenNone: 'Görünmez metin veya sayfa dışı içerik tespit edilmedi.',
    hiddenInvisible: (n) => `Görünmez işleme modunda ${n} metin parçası (OCR katmanı veya gizleme).`,
    hiddenOutside: (n) => `Sayfanın görünür alanının dışına yerleştirilmiş ${n} metin öğesi.`,
    sectionOcg: 'İsteğe bağlı katmanlar',
    ocgNone: 'İsteğe bağlı katman (OCG) yok.',
    ocgFound: (names) => `Mevcut katmanlar: ${names}.`,
    sectionFonts: 'Kullanılan yazı tipleri',
    fontsNone: 'Referans verilen yazı tipi yok.',
    fontsSummary: (embedded, total) => `${total} yazı tipinden ${embedded} tanesi dosyaya gömülü.`,
    sectionEncryption: 'Şifreleme',
    encryptedYes: 'Belge zaten parola ile korunuyor.',
    encryptedNo: 'Belge şifrelenmemiş: herkes açabilir.',
    sectionPages: 'Sayfalar',
    pagesSummary: (n, size) => `${n} sayfa, en sık boyut ${size}.`,
    fixLink: 'Şununla düzelt:',
    severityLabels: { haute: 'Yüksek', moyenne: 'Orta', basse: 'Düşük', info: 'Bilgi', ok: 'Tamam' },
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    dropHint: 'Tidak ada yang diubah: laporan ini hanya membaca dokumen.',
    fileInfo: (pageCount, size) => `${pageCount} halaman · ${size}`,
    busyMessage: 'Menganalisis dokumen…',
    openError: 'PDF ini tidak dapat dibaca. Periksa apakah berkas tersebut valid.',
    encryptedError: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    limitedBanner:
      'PDF ini terenkripsi: selain temuan sederhana ini, tidak ada analisis lain yang mungkin dilakukan tanpa membuka kuncinya terlebih dahulu (metadata, teks, dan skrip tetap tidak dapat dibaca selama berkas ini dilindungi).',
    limitedLink: 'Buka kunci PDF ini',
    sectionMetadata: 'Metadata dokumen',
    metaFields: [
      { label: 'Judul', key: 'title' },
      { label: 'Penulis', key: 'author' },
      { label: 'Subjek', key: 'subject' },
      { label: 'Kata kunci', key: 'keywords' },
      { label: 'Aplikasi (pembuat)', key: 'creator' },
      { label: 'Produsen', key: 'producer' },
    ],
    metaEmpty: 'Tidak ditemukan metadata identitas apa pun.',
    metaFound: (n) => `${n} bidang metadata terisi.`,
    xmpPresent: 'Paket metadata XMP juga terdapat dalam berkas ini.',
    xmpAbsent: 'Tidak ada metadata XMP.',
    sectionAutomations: 'JavaScript dan tindakan otomatis',
    automationsNone: 'Tidak ada skrip maupun tindakan otomatis yang terdeteksi.',
    automationsFound: (js, actions) =>
      `${js} blok JavaScript dan ${actions} tindakan otomatis terdeteksi — sebuah mekanisme dapat dijalankan saat dokumen dibuka.`,
    sectionLinks: 'Tautan eksternal',
    linksNone: 'Tidak ada tautan eksternal.',
    linksFound: (n) => `${n} tautan eksternal ditemukan.`,
    sectionAttachments: 'Lampiran',
    attachmentsNone: 'Tidak ada lampiran.',
    attachmentsFound: (n) => `${n} lampiran tertanam dalam berkas ini.`,
    sectionAnnotations: 'Anotasi dan komentar',
    annotationsNone: 'Tidak ada anotasi maupun komentar.',
    annotationsFound: (n, types) => `${n} anotasi (${types}).`,
    annotationsAuthors: (names) => `Penulis yang teridentifikasi: ${names}.`,
    sectionForm: 'Bidang formulir',
    formNone: 'Tidak ada bidang formulir.',
    formFound: (n) => `${n} bidang formulir, mungkin sudah terisi sebelumnya.`,
    sectionHidden: 'Teks tersembunyi',
    hiddenNone: 'Tidak ada teks tak terlihat maupun konten di luar halaman yang terdeteksi.',
    hiddenInvisible: (n) => `${n} bagian teks dalam mode render tak terlihat (lapisan OCR atau penyembunyian).`,
    hiddenOutside: (n) => `${n} elemen teks yang diposisikan di luar area terlihat halaman.`,
    sectionOcg: 'Lapisan opsional',
    ocgNone: 'Tidak ada lapisan opsional (OCG).',
    ocgFound: (names) => `Lapisan yang ada: ${names}.`,
    sectionFonts: 'Font yang digunakan',
    fontsNone: 'Tidak ada font yang dirujuk.',
    fontsSummary: (embedded, total) => `${embedded} dari ${total} font tertanam dalam berkas ini.`,
    sectionEncryption: 'Enkripsi',
    encryptedYes: 'Dokumen ini sudah dilindungi kata sandi.',
    encryptedNo: 'Dokumen ini tidak terenkripsi: siapa pun dapat membukanya.',
    sectionPages: 'Halaman',
    pagesSummary: (n, size) => `${n} halaman, ukuran paling umum ${size}.`,
    fixLink: 'Perbaiki dengan',
    severityLabels: { haute: 'Tinggi', moyenne: 'Sedang', basse: 'Rendah', info: 'Info', ok: 'OK' },
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'Er wordt niets gewijzigd: dit rapport leest alleen het document.',
    fileInfo: (pageCount, size) => `${pageCount} pagina${pageCount !== 1 ? '’s' : ''} · ${size}`,
    busyMessage: 'Document wordt geanalyseerd…',
    openError: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    encryptedError: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden geopend.',
    limitedBanner:
      'Deze PDF is versleuteld: afgezien van deze eenvoudige vaststelling is geen andere analyse mogelijk zonder hem eerst te ontgrendelen (metadata, tekst en scripts blijven onleesbaar zolang het bestand beveiligd is).',
    limitedLink: 'Deze PDF ontgrendelen',
    sectionMetadata: 'Documentmetadata',
    metaFields: [
      { label: 'Titel', key: 'title' },
      { label: 'Auteur', key: 'author' },
      { label: 'Onderwerp', key: 'subject' },
      { label: 'Trefwoorden', key: 'keywords' },
      { label: 'Toepassing (maker)', key: 'creator' },
      { label: 'Producent', key: 'producer' },
    ],
    metaEmpty: 'Geen identificerende metadata gevonden.',
    metaFound: (n) => `${n} ${n !== 1 ? 'metadatavelden ingevuld' : 'metadataveld ingevuld'}.`,
    xmpPresent: 'Er is ook een XMP-metadatapakket aanwezig in het bestand.',
    xmpAbsent: 'Geen XMP-metadata.',
    sectionAutomations: 'JavaScript en automatische acties',
    automationsNone: 'Geen scripts of automatische acties gedetecteerd.',
    automationsFound: (js, actions) =>
      `${js} JavaScript-blok${js !== 1 ? 'ken' : ''} en ${actions} ${actions !== 1 ? 'automatische acties' : 'automatische actie'} gedetecteerd — er kan een mechanisme worden uitgevoerd bij het openen van het document.`,
    sectionLinks: 'Externe links',
    linksNone: 'Geen externe links.',
    linksFound: (n) => `${n} ${n !== 1 ? 'externe links gevonden' : 'externe link gevonden'}.`,
    sectionAttachments: 'Bijgevoegde bestanden',
    attachmentsNone: 'Geen bijgevoegde bestanden.',
    attachmentsFound: (n) => `${n} ${n !== 1 ? 'bijgevoegde bestanden ingesloten' : 'bijgevoegd bestand ingesloten'} in het bestand.`,
    sectionAnnotations: 'Annotaties en opmerkingen',
    annotationsNone: 'Geen annotaties of opmerkingen.',
    annotationsFound: (n, types) => `${n} ${n !== 1 ? 'annotaties' : 'annotatie'} (${types}).`,
    annotationsAuthors: (names) => `Geïdentificeerde auteurs: ${names}.`,
    sectionForm: 'Formuliervelden',
    formNone: 'Geen formulierveld.',
    formFound: (n) => `${n} ${n !== 1 ? 'formuliervelden, mogelijk al ingevuld' : 'formulierveld, mogelijk al ingevuld'}.`,
    sectionHidden: 'Verborgen tekst',
    hiddenNone: 'Geen onzichtbare tekst of inhoud buiten de pagina gedetecteerd.',
    hiddenInvisible: (n) => `${n} tekst${n !== 1 ? 'fragmenten' : 'fragment'} in onzichtbare weergavemodus (OCR-laag of verberging).`,
    hiddenOutside: (n) => `${n} ${n !== 1 ? 'tekstelementen geplaatst' : 'tekstelement geplaatst'} buiten het zichtbare gebied van de pagina.`,
    sectionOcg: 'Optionele lagen',
    ocgNone: 'Geen optionele laag (OCG).',
    ocgFound: (names) => `Aanwezige lagen: ${names}.`,
    sectionFonts: 'Gebruikte lettertypen',
    fontsNone: 'Geen lettertype gerefereerd.',
    fontsSummary: (embedded, total) => `${embedded} van ${total} lettertype${total !== 1 ? 'n' : ''} ${embedded !== 1 ? 'ingesloten' : 'ingesloten'} in het bestand.`,
    sectionEncryption: 'Versleuteling',
    encryptedYes: 'Het document is al met een wachtwoord beveiligd.',
    encryptedNo: 'Het document is niet versleuteld: iedereen kan het openen.',
    sectionPages: 'Pagina’s',
    pagesSummary: (n, size) => `${n} pagina${n !== 1 ? '’s' : ''}, meest voorkomend formaat ${size}.`,
    fixLink: 'Corrigeren met',
    severityLabels: { haute: 'Hoog', moyenne: 'Gemiddeld', basse: 'Laag', info: 'Info', ok: 'OK' },
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'Không có gì bị thay đổi: báo cáo này chỉ đọc tài liệu.',
    fileInfo: (pageCount, size) => `${pageCount} trang · ${size}`,
    busyMessage: 'Đang phân tích tài liệu…',
    openError: 'Không thể đọc tệp PDF này. Hãy kiểm tra đây là tệp hợp lệ.',
    encryptedError: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    limitedBanner:
      'Tệp PDF này đã được mã hóa: ngoài nhận định đơn giản này, không thể phân tích thêm gì nếu không mở khóa trước (siêu dữ liệu, văn bản và các tập lệnh vẫn không thể đọc được khi tệp còn được bảo vệ).',
    limitedLink: 'Mở khóa tệp PDF này',
    sectionMetadata: 'Siêu dữ liệu tài liệu',
    metaFields: [
      { label: 'Tiêu đề', key: 'title' },
      { label: 'Tác giả', key: 'author' },
      { label: 'Chủ đề', key: 'subject' },
      { label: 'Từ khóa', key: 'keywords' },
      { label: 'Ứng dụng (người tạo)', key: 'creator' },
      { label: 'Nhà sản xuất', key: 'producer' },
    ],
    metaEmpty: 'Không tìm thấy siêu dữ liệu nhận dạng nào.',
    metaFound: (n) => `${n} trường siêu dữ liệu đã được điền.`,
    xmpPresent: 'Một gói siêu dữ liệu XMP cũng có mặt trong tệp.',
    xmpAbsent: 'Không có siêu dữ liệu XMP.',
    sectionAutomations: 'JavaScript và hành động tự động',
    automationsNone: 'Không phát hiện tập lệnh hay hành động tự động nào.',
    automationsFound: (js, actions) =>
      `Phát hiện ${js} khối JavaScript và ${actions} hành động tự động — một cơ chế có thể chạy khi mở tài liệu.`,
    sectionLinks: 'Liên kết bên ngoài',
    linksNone: 'Không có liên kết bên ngoài nào.',
    linksFound: (n) => `Tìm thấy ${n} liên kết bên ngoài.`,
    sectionAttachments: 'Tệp đính kèm',
    attachmentsNone: 'Không có tệp đính kèm nào.',
    attachmentsFound: (n) => `${n} tệp đính kèm được nhúng trong tệp.`,
    sectionAnnotations: 'Chú thích và bình luận',
    annotationsNone: 'Không có chú thích hay bình luận nào.',
    annotationsFound: (n, types) => `${n} chú thích (${types}).`,
    annotationsAuthors: (names) => `Tác giả được xác định: ${names}.`,
    sectionForm: 'Trường biểu mẫu',
    formNone: 'Không có trường biểu mẫu nào.',
    formFound: (n) => `${n} trường biểu mẫu, có thể đã được điền sẵn.`,
    sectionHidden: 'Văn bản ẩn',
    hiddenNone: 'Không phát hiện văn bản vô hình hay nội dung nằm ngoài trang.',
    hiddenInvisible: (n) => `${n} đoạn văn bản ở chế độ hiển thị vô hình (lớp OCR hoặc bị che giấu).`,
    hiddenOutside: (n) => `${n} phần tử văn bản được đặt ngoài vùng hiển thị của trang.`,
    sectionOcg: 'Lớp tùy chọn',
    ocgNone: 'Không có lớp tùy chọn nào (OCG).',
    ocgFound: (names) => `Các lớp hiện có: ${names}.`,
    sectionFonts: 'Phông chữ được sử dụng',
    fontsNone: 'Không có phông chữ nào được tham chiếu.',
    fontsSummary: (embedded, total) => `${embedded} trên ${total} phông chữ được nhúng trong tệp.`,
    sectionEncryption: 'Mã hóa',
    encryptedYes: 'Tài liệu đã được bảo vệ bằng mật khẩu.',
    encryptedNo: 'Tài liệu không được mã hóa: bất kỳ ai cũng có thể mở nó.',
    sectionPages: 'Trang',
    pagesSummary: (n, size) => `${n} trang, khổ phổ biến nhất ${size}.`,
    fixLink: 'Sửa bằng',
    severityLabels: { haute: 'Cao', moyenne: 'Trung bình', basse: 'Thấp', info: 'Thông tin', ok: 'OK' },
  },
}

const SEVERITY_STYLE: Record<Severite, string> = {
  haute: 'border-red-800/20 bg-red-50 text-red-900',
  moyenne: 'border-gold-400/40 bg-gold-400/10 text-gold-700',
  basse: 'border-ink-900/10 bg-vellum-100/60 text-ink-700',
  info: 'border-ink-900/10 bg-vellum-100/40 text-ink-500',
  ok: 'border-green-800/20 bg-green-50 text-green-900',
}

const SEVERITY_ICON: Record<Severite, ReactNode> = {
  haute: <ShieldAlert className="size-4 shrink-0" />,
  moyenne: <AlertTriangle className="size-4 shrink-0" />,
  basse: <Info className="size-4 shrink-0" />,
  info: <Info className="size-4 shrink-0" />,
  ok: <CircleCheck className="size-4 shrink-0" />,
}

function Finding({
  severite,
  severityLabel,
  title,
  children,
  fixSlug,
  fixLabel,
  lang,
}: {
  severite: Severite
  severityLabel: string
  title: string
  children: ReactNode
  fixSlug?: string
  fixLabel?: string
  lang: Lang
}) {
  return (
    <div className={`rounded-xl border px-4 py-3 ${SEVERITY_STYLE[severite]}`}>
      <div className="flex items-start gap-3">
        {SEVERITY_ICON[severite]}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold">{title}</p>
            <span className="rounded-full border border-current/30 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide">
              {severityLabel}
            </span>
          </div>
          <div className="mt-1 text-sm">{children}</div>
          {fixSlug && fixLabel && (
            <Link
              to={withLang(`/outils/${fixSlug}`, lang)}
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current"
            >
              {fixLabel} {toolName(getTool(fixSlug)!, lang)}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

const LOCALE_PAR_LANGUE: Record<Lang, string> = { fr: 'fr-CH', de: 'de-CH', it: 'it-CH', en: 'en-US', es: 'es-ES', pt: 'pt-BR', hi: 'hi-IN', ar: 'ar-u-nu-latn', th: 'th-TH', ja: 'ja-JP', uk: 'uk-UA', ko: 'ko-KR', ru: 'ru-RU', zh: 'zh-CN', pl: 'pl-PL', tr: 'tr-TR', id: 'id-ID', nl: 'nl-NL', vi: 'vi-VN' }

function formatDate(d: Date | null, lang: Lang): string | null {
  if (!d) return null
  return d.toLocaleDateString(LOCALE_PAR_LANGUE[lang], { year: 'numeric', month: 'long', day: 'numeric' })
}

/** Ordre d'affichage : les points à corriger d'abord, du plus grave au moins grave. */
const RANG: Record<Severite, number> = { haute: 0, moyenne: 1, basse: 2, info: 3, ok: 3 }

/** Le rapport PDF : nombres et constats, jamais le texte caché ni le texte retiré. */
async function construireRapportPdf(
  r: RapportControle,
  liste: Constat[],
  fichier: { name: string; size: number; date: Date },
  lang: Lang,
  t: Copy,
  c: CopyControle,
  titres: Record<CleConstat, string>,
  resume: (cle: CleConstat) => string,
): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const doc = await PDFDocument.create()
  doc.setTitle(`${c.pdf.titre} — ${fichier.name}`)
  doc.setProducer('VellumPDF')
  doc.setCreator('VellumPDF — vellumpdf.ch')
  doc.setLanguage(lang)

  const date = fichier.date.toLocaleString(LOCALE_PAR_LANGUE[lang], { dateStyle: 'long', timeStyle: 'short' })
  const lignes = liste.map((k) => resume(k.cle))
  const n = aCorriger(liste).length
  const red = await creerRedacteur(doc, lang, [
    JSON.stringify(c.pdf),
    JSON.stringify(titres),
    JSON.stringify(t.severityLabels),
    fichier.name,
    date,
    ...lignes,
  ])

  red.titre(c.pdf.titre)
  red.note(c.pdf.genere(date))
  red.filet()
  red.champ(c.pdf.fichier, fichier.name)
  red.champ(c.pdf.taille, formatBytes(fichier.size, lang))
  red.champ(c.pdf.pages, String(r.inspection.pageCount))
  red.champ(c.pdf.empreinte, r.empreinte)
  red.filet()
  red.rubrique(c.pdf.resume)
  red.paragraphe(n > 0 ? c.resumeAcorriger(n) : c.resumeRien)
  red.filet()
  liste.forEach((k, i) => {
    red.rubrique(`${titres[k.cle]} — ${t.severityLabels[k.severite]}`)
    red.paragraphe(lignes[i])
    const outil = k.correcteur ? getTool(k.correcteur) : undefined
    // Même tournure que le lien de l'écran (« Corriger avec Caviarder PDF »).
    if (outil) red.note(`${t.fixLink} ${toolName(outil, lang)}`)
  })
  red.filet()
  red.note(c.pdf.pied)
  return savePdf(doc)
}

export default function InspectPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const c = copyControle(lang)
  const uiCopy = useToolUiCopy()
  const [state, setState] = useState<JobState>('idle')
  const [etape, setEtape] = useState<EtapeControle>('structure')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number; date: Date } | null>(null)
  const [report, setReport] = useState<RapportControle | null>(null)
  const [pdfEnCours, setPdfEnCours] = useState(false)

  const handleFile = async (file: File) => {
    setError('')
    setEtape('structure')
    setState('working')
    try {
      const bytes = await readFileBytes(file)
      // Un fichier qui n'est pas un PDF lisible fait échouer pdf-lib dans
      // inspecterPdf ; un PDF chiffré, lui, rend un rapport limité
      // (`limitedByEncryption`), qui est un résultat et non une erreur.
      const rapport = await controlerAvantEnvoi(bytes, { onEtape: setEtape })
      setFileMeta({ name: file.name, size: file.size, date: new Date() })
      setReport(rapport)
      setState('done')
    } catch (e) {
      setError(e instanceof Error && /encrypted/i.test(e.message) ? t.encryptedError : t.openError)
      setState('idle')
    }
  }

  const reset = () => {
    setFileMeta(null)
    setReport(null)
    setError('')
    setState('idle')
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={c.etapes[etape]} />
      </ToolShell>
    )
  }

  if (state === 'done' && report && fileMeta) {
    const i = report.inspection
    if (i.limitedByEncryption) {
      return (
        <ToolShell tool={tool}>
          <div className="flex flex-col gap-5">
            <Finding severite="moyenne" severityLabel={t.severityLabels.moyenne} title={fileMeta.name} lang={lang}>
              {t.limitedBanner}
            </Finding>
            <Link
              to={withLang('/outils/deverrouiller', lang)}
              className="self-center text-sm font-semibold text-ink-900 underline decoration-ink-900/30 underline-offset-4 hover:decoration-ink-900"
            >
              {t.limitedLink}
            </Link>
            <button
              type="button"
              onClick={reset}
              className="self-center text-sm text-ink-500 underline decoration-ink-500/30 underline-offset-4 hover:text-ink-900"
            >
              {uiCopy.restart}
            </button>
          </div>
        </ToolShell>
      )
    }

    const metaEntries = t.metaFields.filter((f) => i.metadata[f.key])
    const creation = formatDate(i.metadata.creationDate, lang)
    const modification = formatDate(i.metadata.modificationDate, lang)
    const tailleFrequente = (() => {
      const compte = new Map<string, number>()
      for (const s of i.pageSizes) {
        const cle = `${Math.round(s.width)}×${Math.round(s.height)} pt`
        compte.set(cle, (compte.get(cle) ?? 0) + 1)
      }
      let meilleure = '—'
      let max = -1
      for (const [cle, n] of compte) {
        if (n > max) {
          max = n
          meilleure = cle
        }
      }
      return meilleure
    })()
    const annotTypes = Object.entries(i.annotations.byType)
      .map(([type, n]) => `${type} × ${n}`)
      .join(', ')
    const cav = report.caviardage
    const ver = report.versions
    const ia = report.ia

    const titres: Record<CleConstat, string> = {
      caviardage: c.sectionCaviardage,
      versions: c.sectionVersions,
      texteCache: t.sectionHidden,
      automatisations: t.sectionAutomations,
      metadonnees: t.sectionMetadata,
      ia: c.sectionIa,
      traceurs: c.sectionTraceurs,
      piecesJointes: t.sectionAttachments,
      formulaire: t.sectionForm,
      calques: t.sectionOcg,
      annotations: t.sectionAnnotations,
      liens: t.sectionLinks,
      chiffrement: t.sectionEncryption,
      polices: t.sectionFonts,
      pages: t.sectionPages,
    }

    /** Une phrase par constat : la page l'affiche, le rapport PDF la reprend. */
    const resume = (cle: CleConstat): string => {
      switch (cle) {
        case 'caviardage': {
          if (!cav) return ''
          const base =
            cav.fragments.length > 0
              ? c.caviardageTrouve(cav.mots, cav.pagesConcernees.map((p) => p + 1).join(', '))
              : cav.zones > 0
                ? c.caviardageZonesPropres(cav.zones)
                : c.caviardageRien
          return cav.pagesExaminees < cav.pagesTotal
            ? `${base} ${c.caviardageLimite(cav.pagesExaminees, cav.pagesTotal)}`
            : base
        }
        case 'versions': {
          if (!ver || ver.anterieures === 0) return c.versionsRien
          return [
            c.versionsTrouvees(ver.anterieures),
            ver.lignesRetirees.length > 0 ? c.versionsTexteRetire(ver.lignesRetirees.length) : c.versionsSansRetrait,
            ver.signe ? c.versionsSigne : '',
          ]
            .filter(Boolean)
            .join(' ')
        }
        case 'texteCache': {
          const parts = [
            i.hiddenText.invisibleTextRuns > 0 ? t.hiddenInvisible(i.hiddenText.invisibleTextRuns) : '',
            i.hiddenText.outsideCropBoxItems > 0 ? t.hiddenOutside(i.hiddenText.outsideCropBoxItems) : '',
          ].filter(Boolean)
          return parts.length > 0 ? parts.join(' ') : t.hiddenNone
        }
        case 'automatisations':
          return i.javascriptBlocks + i.autoActions > 0
            ? t.automationsFound(i.javascriptBlocks, i.autoActions)
            : t.automationsNone
        case 'metadonnees':
          return [
            metaEntries.length > 0 ? t.metaFound(metaEntries.length) : t.metaEmpty,
            ...metaEntries.map((f) => `${f.label} : ${i.metadata[f.key] as string}`),
            creation ? c.metaCree(creation) : '',
            modification ? c.metaModifie(modification) : '',
            i.hasXmp ? t.xmpPresent : t.xmpAbsent,
          ]
            .filter(Boolean)
            .join(' · ')
        case 'ia':
          if (!ia || ia.techniques + ia.formules === 0) return c.iaRien
          return [ia.techniques > 0 ? c.iaTechniques(ia.techniques) : '', ia.formules > 0 ? c.iaFormules(ia.formules) : '']
            .filter(Boolean)
            .join(' ')
        case 'traceurs':
          return report.traceurs.length > 0 ? c.traceursTrouves(report.traceurs.length) : c.traceursRien
        case 'piecesJointes':
          return i.attachments.length > 0
            ? `${t.attachmentsFound(i.attachments.length)} ${i.attachments.map((a) => a.name).join(', ')}`
            : t.attachmentsNone
        case 'formulaire':
          return i.formFields.total > 0 ? t.formFound(i.formFields.total) : t.formNone
        case 'calques':
          return i.ocgLayers.length > 0 ? t.ocgFound(i.ocgLayers.join(', ')) : t.ocgNone
        case 'annotations':
          if (i.annotations.total === 0) return t.annotationsNone
          return [
            t.annotationsFound(i.annotations.total, annotTypes),
            i.annotations.authors.length > 0 ? t.annotationsAuthors(i.annotations.authors.join(', ')) : '',
          ]
            .filter(Boolean)
            .join(' ')
        case 'liens':
          return i.externalLinks.length > 0 ? t.linksFound(i.externalLinks.length) : t.linksNone
        case 'chiffrement':
          return i.encrypted ? t.encryptedYes : t.encryptedNo
        case 'polices':
          return i.fonts.length > 0
            ? t.fontsSummary(i.fonts.filter((f) => f.embedded).length, i.fonts.length)
            : t.fontsNone
        case 'pages':
          return t.pagesSummary(i.pageCount, tailleFrequente)
      }
    }

    /** Détails propres à l'écran (listes, extraits) sous la phrase du constat. */
    const details = (cle: CleConstat): ReactNode => {
      switch (cle) {
        case 'caviardage':
          return cav && cav.fragments.length > 0 ? (
            <ul className="mt-1 list-inside list-disc break-words">
              {cav.fragments.slice(0, 20).map((f, n) => (
                <li key={n}>« {f.texte} »</li>
              ))}
            </ul>
          ) : null
        case 'versions':
          return ver && ver.lignesRetirees.length > 0 ? (
            <>
              <p className="mt-1">{c.versionsApercu}</p>
              <ul className="mt-1 list-inside list-disc break-words">
                {ver.lignesRetirees.slice(0, 15).map((l, n) => (
                  <li key={n}>{l}</li>
                ))}
              </ul>
            </>
          ) : null
        case 'metadonnees':
          return metaEntries.length > 0 || creation || modification ? (
            <ul className="mt-1 list-inside list-disc">
              {metaEntries.map((f) => (
                <li key={f.key}>
                  {f.label} : {i.metadata[f.key] as string}
                </li>
              ))}
              {creation && <li>{c.metaCree(creation)}</li>}
              {modification && <li>{c.metaModifie(modification)}</li>}
            </ul>
          ) : null
        case 'ia':
          return ia && ia.exemples.length > 0 ? (
            <>
              <ul className="mt-1 list-inside list-disc break-words">
                {ia.exemples.slice(0, 8).map((e, n) => (
                  <li key={n}>
                    <code className="text-xs">{e.texte}</code>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-xs opacity-80">{c.iaConseil}</p>
            </>
          ) : null
        case 'traceurs':
          return report.traceurs.length > 0 ? (
            <ul className="mt-1 flex flex-col gap-1.5">
              {report.traceurs.map((tr, n) => (
                <li key={n}>
                  <p className="break-all text-xs">{tr.url}</p>
                  <p className="text-xs opacity-80">
                    {[
                      tr.parametres.length > 0 ? c.traceurParametres(tr.parametres.join(', ')) : '',
                      tr.enveloppe ? c.traceurEnveloppe(tr.enveloppe) : '',
                      tr.courriel ? c.traceurCourriel : '',
                      tr.assistant ? c.traceurAssistant : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          ) : null
        case 'piecesJointes':
          return i.attachments.length > 0 ? (
            <ul className="mt-1 list-inside list-disc">
              {i.attachments.map((a) => (
                <li key={a.name}>
                  {a.name} — {formatBytes(a.size, lang)}
                </li>
              ))}
            </ul>
          ) : null
        case 'liens':
          return i.externalLinks.length > 0 ? (
            <ul className="mt-1 list-inside list-disc break-all">
              {i.externalLinks.map((u, n) => (
                <li key={`${u}-${n}`}>{u}</li>
              ))}
            </ul>
          ) : null
        default:
          return null
      }
    }

    // Sur l'écran, la phrase des métadonnées est remplacée par sa liste.
    const phrase = (cle: CleConstat): string => {
      if (cle === 'metadonnees') {
        return `${metaEntries.length > 0 ? t.metaFound(metaEntries.length) : t.metaEmpty}`
      }
      if (cle === 'piecesJointes' && i.attachments.length > 0) return t.attachmentsFound(i.attachments.length)
      return resume(cle)
    }

    const liste = constats(report)
    // Les points à corriger d'abord, sur l'écran comme dans le rapport PDF.
    const affichage = [...liste].sort((a, b) => RANG[a.severite] - RANG[b.severite])
    const nb = aCorriger(liste).length
    const graviteResume: Severite = liste.some((k) => k.severite === 'haute') ? 'haute' : nb > 0 ? 'moyenne' : 'ok'

    const telecharger = async () => {
      setPdfEnCours(true)
      try {
        const octets = await construireRapportPdf(report, affichage, fileMeta, lang, t, c, titres, resume)
        downloadBlob(octets.slice(), `${baseName(fileMeta.name)}-${c.pdf.nomFichier}.pdf`)
      } finally {
        setPdfEnCours(false)
      }
    }

    return (
      <ToolShell tool={tool} wide>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-900/8 pb-4">
            <p className="min-w-0 truncate text-sm font-medium text-ink-900">{fileMeta.name}</p>
            <div className="flex items-center gap-3">
              <p className="text-xs text-ink-500">{t.fileInfo(i.pageCount, formatBytes(fileMeta.size, lang))}</p>
              <button
                type="button"
                onClick={reset}
                className="text-xs font-medium text-ink-500 underline decoration-ink-500/30 underline-offset-4 hover:text-ink-900"
              >
                {uiCopy.restart}
              </button>
            </div>
          </div>

          <div className={`rounded-xl border px-4 py-4 ${SEVERITY_STYLE[graviteResume]}`}>
            <div className="flex items-start gap-3">
              {SEVERITY_ICON[graviteResume]}
              <div className="min-w-0 flex-1">
                <p className="text-base font-semibold">{nb > 0 ? c.resumeAcorriger(nb) : c.resumeRien}</p>
                <p className="mt-1 text-sm">{c.resumeLocal}</p>
                <button
                  type="button"
                  onClick={telecharger}
                  disabled={pdfEnCours}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-vellum-50 hover:bg-ink-700 disabled:opacity-60"
                >
                  <Download className="size-4" />
                  {c.telecharger}
                </button>
                <p className="mt-2 text-xs opacity-80">{c.telechargerAide}</p>
              </div>
            </div>
          </div>

          {affichage.map((k) => (
            <Finding
              key={k.cle}
              severite={k.severite}
              severityLabel={t.severityLabels[k.severite]}
              title={titres[k.cle]}
              fixSlug={k.correcteur}
              fixLabel={t.fixLink}
              lang={lang}
            >
              <p>{phrase(k.cle)}</p>
              {details(k.cle)}
              {k.cle === 'metadonnees' && <p className="mt-1 text-xs opacity-80">{i.hasXmp ? t.xmpPresent : t.xmpAbsent}</p>}
            </Finding>
          ))}
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone accept="application/pdf" onFiles={(files) => handleFile(files[0])} label={t.dropLabel} hint={t.dropHint} />
        {error && <ErrorNote message={error} />}
      </div>
    </ToolShell>
  )
}
