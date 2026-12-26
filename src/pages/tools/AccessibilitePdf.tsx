/**
 * Contrôle d'accessibilité : un rapport en points, rien d'autre. Le document
 * n'est jamais modifié ni réenregistré (voir lib/accessibilite.ts), et chaque
 * point rouge renvoie vers l'outil VellumPDF qui le corrige — quand il en existe
 * un, ce que l'encadré final dit sans détour.
 */
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { CircleCheck, CircleHelp, Download, ShieldAlert, TriangleAlert } from 'lucide-react'
import { getTool, toolName } from '../../lib/tools'
import { downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { controlerAccessibilite, SEUIL_CONTRASTE } from '../../lib/accessibilite'
import type {
  EtatPoint,
  PointAccessibilite,
  PointId,
  RapportAccessibilite,
} from '../../lib/accessibilite'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, TemoinReseau } from '../../components/tool-ui'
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

const tool = getTool('accessibilite')!

/** Une phrase par point, écrite depuis les données que le module a mesurées. */
type Phrases = {
  [P in PointAccessibilite as P['id']]: (donnees: P['donnees'], etat: EtatPoint) => string
}

interface Copy {
  dropLabel: string
  dropHint: string
  busy: string
  fileInfo: (pages: number, taille: string) => string
  errorOpen: string
  chiffre: string
  etats: Record<EtatPoint, string>
  resume: (r: Record<EtatPoint, number>) => string
  titres: Record<PointId, string>
  phrases: Phrases
  fixLabel: string
  limitesTitre: string
  limites: string[]
  telecharger: string
  nomRapport: string
  rapportTitre: string
  rapportFichier: (nom: string, pages: number) => string
  rapportDate: (date: string) => string
  rapportLocal: string
}

const LOCALE_PAR_LANGUE: Record<Lang, string> = {
  fr: 'fr-CH',
  de: 'de-CH',
  it: 'it-CH',
  en: 'en-GB',
  es: 'es-ES',
  pt: 'pt-BR',
  hi: 'hi-IN',
  ar: 'ar-u-nu-latn',
  th: 'th-TH',
  ja: 'ja-JP',
  uk: 'uk-UA',
  ko: 'ko-KR',
  ru: 'ru-RU',
  zh: 'zh-CN',
  pl: 'pl-PL',
  tr: 'tr-TR',
  id: 'id-ID',
  nl: 'nl-NL',
  vi: 'vi-VN',
}

/** Liste de numéros de page, écourtée : un rapport n'est pas un listing. */
function listePages(pages: number[], et: string): string {
  const visibles = pages.slice(0, 12).join(', ')
  return pages.length > 12 ? `${visibles} ${et}` : visibles
}

function detailTitres(parNiveau: Record<string, number>): string {
  return Object.entries(parNiveau)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([niveau, n]) => `${niveau} × ${n}`)
    .join(', ')
}

/** Langues qui écrivent la décimale avec un point (les autres, une virgule). */
const DECIMALE_POINT: ReadonlySet<string> = new Set(['en', 'ja', 'ko', 'zh', 'ar', 'hi', 'th'])

function ratio(valeur: number | null, lang: Lang): string {
  if (valeur === null) return '—'
  return `${valeur.toFixed(1).replace('.', DECIMALE_POINT.has(lang) ? '.' : ',')}:1`
}

function seuil(lang: Lang): string {
  return `${SEUIL_CONTRASTE.toFixed(1).replace('.', DECIMALE_POINT.has(lang) ? '.' : ',')}:1`
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'Rien n’est modifié : ce contrôle se contente de lire le document.',
    busy: 'Contrôle du document…',
    fileInfo: (pages, taille) => `${pages} page${pages > 1 ? 's' : ''} · ${taille}`,
    errorOpen: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    chiffre:
      'Ce PDF est chiffré : sa structure reste illisible tant qu’il est protégé, et les points correspondants sont marqués « non vérifié » plutôt que déclarés conformes.',
    etats: {
      conforme: 'Conforme',
      'a-ameliorer': 'À améliorer',
      bloquant: 'Bloquant',
      'non-verifie': 'Non vérifié',
    },
    resume: (r) =>
      `${r.conforme} point${r.conforme > 1 ? 's' : ''} conforme${r.conforme > 1 ? 's' : ''}, ${r['a-ameliorer']} à améliorer, ${r.bloquant} bloquant${r.bloquant > 1 ? 's' : ''}, ${r['non-verifie']} non vérifié${r['non-verifie'] > 1 ? 's' : ''}.`,
    titres: {
      titre: 'Titre du document',
      langue: 'Langue déclarée',
      texte: 'Texte réel ou image scannée',
      balisage: 'Document balisé',
      alternatives: 'Images avec texte de remplacement',
      titres: 'Titres hiérarchisés',
      signets: 'Signets',
      formulaire: 'Champs de formulaire',
      contraste: 'Contraste (estimation)',
      pdfua: 'Identifiant PDF/UA',
      permissions: 'Restrictions d’accès au contenu',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifié : le chiffrement empêche de lire les informations du document.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Le document ne porte aucun titre. Un lecteur d’écran annoncera le nom du fichier, rarement parlant.'
        return d.afficherLeTitre
          ? `Titre « ${titre} » présent, et le document demande de l’afficher.`
          : `Titre « ${titre} » présent, mais le document ne demande pas de l’afficher : le lecteur montrera quand même le nom du fichier.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifié : le chiffrement empêche de lire le catalogue du document.'
        if (!d.code) return 'Aucune langue n’est déclarée : la synthèse vocale lira le texte avec la prononciation par défaut du lecteur.'
        if (!d.valide) return `La langue déclarée (« ${d.code} ») n’est pas une étiquette de langue valide.`
        return `Langue déclarée : ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifié : le texte du document n’a pas pu être lu.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Les ${d.pages} page${d.pages > 1 ? 's' : ''} contiennent du texte réel.`
        return `${n} page${n > 1 ? 's' : ''} ne contien${n > 1 ? 'nent' : 't'} que l’image d’un scan (page${n > 1 ? 's' : ''} ${listePages(d.pagesImageSeule, 'et suivantes')}) : un lecteur d’écran n’y trouve rien à lire.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifié : le chiffrement empêche de lire la structure du document.'
        if (d.marked && d.structTreeRoot) return 'Le document est balisé et porte un arbre de structure.'
        return 'Le document n’est pas balisé : un lecteur d’écran n’a aucune structure à suivre et doit deviner l’ordre de lecture. VellumPDF ne sait pas ajouter ces balises — cela se fait dans le logiciel qui a produit le document.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifiable : sans arbre de structure, aucune image n’est rattachée à un texte de remplacement.'
        if (d.figures === 0) return 'Aucune image balisée comme figure dans la structure.'
        if (d.sansAlt > 0) return `${d.sansAlt} image${d.sansAlt > 1 ? 's' : ''} sur ${d.figures} sans texte de remplacement.`
        return `Les ${d.figures} image${d.figures > 1 ? 's' : ''} balisée${d.figures > 1 ? 's' : ''} portent un texte de remplacement.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifiable : sans arbre de structure, aucun titre n’est repérable.'
        if (d.total === 0) return 'Aucun titre hiérarchisé dans la structure : le document se parcourt d’un seul bloc.'
        return `${d.total} titre${d.total > 1 ? 's' : ''} hiérarchisé${d.total > 1 ? 's' : ''} : ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifié : le chiffrement empêche de lire les signets.'
        if (d.signets > 0) return `${d.signets} signet${d.signets > 1 ? 's' : ''} pour ${d.pages} pages.`
        if (d.attendu) return `${d.pages} pages sans aucun signet : la navigation au clavier devient laborieuse.`
        return `Document court (${d.pages} page${d.pages > 1 ? 's' : ''}) : les signets ne sont pas indispensables.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifié : le chiffrement empêche de lire le formulaire.'
        if (d.champs === 0) return 'Aucun champ de formulaire.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} champ${sans > 1 ? 's' : ''} sur ${d.champs} sans info-bulle : un lecteur d’écran n’a rien à annoncer. Cela se corrige dans l’application qui a créé le formulaire — VellumPDF ne l’écrit pas.`
        return `Les ${d.champs} champs portent une info-bulle.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Non vérifié : l’estimation demande de dessiner les pages, ce que cet environnement ne permet pas.'
        if (d.pagesAnalysees === 0) return 'Non vérifié : aucune couleur de fond dominante ne s’est dégagée — sur des pages photographiques, cette estimation n’aurait aucun sens.'
        const base = `Estimation sur ${d.pagesAnalysees} page${d.pagesAnalysees > 1 ? 's' : ''} : le rapport le plus faible est de ${ratio(d.ratioMinimal, 'fr')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, au-dessus du seuil de ${seuil('fr')}.`
        return `${base}, sous le seuil de ${seuil('fr')} (page${d.pagesSousLeSeuil.length > 1 ? 's' : ''} ${listePages(d.pagesSousLeSeuil, 'et suivantes')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Le fichier déclare l’identifiant PDF/UA, partie ${d.part}. Ce n’est qu’une déclaration : elle n’a pas été vérifiée ici.`
          : 'Le fichier ne déclare aucun identifiant PDF/UA. Sa présence ne prouverait rien, son absence non plus.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Non vérifié : les permissions du document n’ont pas pu être lues.'
        if (d.extractionAccessibilite === false) return 'Les restrictions du document interdisent l’extraction du texte à des fins d’accessibilité : certaines technologies d’assistance refuseront de le lire.'
        if (d.chiffre) return 'Le document est chiffré, mais ses restrictions autorisent l’extraction du texte à des fins d’accessibilité.'
        return 'Aucune restriction n’empêche une technologie d’assistance de lire le contenu.'
      },
    },
    fixLabel: 'Corriger avec',
    limitesTitre: 'Ce que ce contrôle ne vérifie pas',
    limites: [
      'la conformité PDF/UA complète (ISO 14289-1) : seuls les points ci-dessus sont contrôlés ;',
      'l’ordre de lecture réel : une structure peut exister et être dans le désordre ;',
      'les tableaux et les listes balisés, leurs en-têtes et leurs cellules ;',
      'la lisibilité des textes de remplacement : leur présence est comptée, jamais leur pertinence.',
    ],
    telecharger: 'Télécharger le rapport',
    nomRapport: 'rapport-accessibilite',
    rapportTitre: 'CONTRÔLE D’ACCESSIBILITÉ — VELLUM',
    rapportFichier: (nom, pages) => `Fichier : ${nom} (${pages} page${pages > 1 ? 's' : ''})`,
    rapportDate: (date) => `Contrôle du ${date}`,
    rapportLocal: 'Analyse effectuée dans le navigateur : le document n’a été envoyé nulle part.',
  },
  de: {
    dropLabel: 'Legen Sie Ihr PDF hier ab',
    dropHint: 'Nichts wird verändert: Diese Prüfung liest das Dokument nur.',
    busy: 'Dokument wird geprüft…',
    fileInfo: (pages, taille) => `${pages} Seite${pages > 1 ? 'n' : ''} · ${taille}`,
    errorOpen: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    chiffre:
      'Dieses PDF ist verschlüsselt: Seine Struktur bleibt unlesbar, solange es geschützt ist, und die betroffenen Punkte gelten als «nicht geprüft» statt als konform.',
    etats: {
      conforme: 'Konform',
      'a-ameliorer': 'Zu verbessern',
      bloquant: 'Blockierend',
      'non-verifie': 'Nicht geprüft',
    },
    resume: (r) =>
      `${r.conforme} Punkt${r.conforme > 1 ? 'e' : ''} konform, ${r['a-ameliorer']} zu verbessern, ${r.bloquant} blockierend, ${r['non-verifie']} nicht geprüft.`,
    titres: {
      titre: 'Dokumenttitel',
      langue: 'Angegebene Sprache',
      texte: 'Echter Text oder eingescanntes Bild',
      balisage: 'Getaggtes Dokument',
      alternatives: 'Bilder mit Alternativtext',
      titres: 'Hierarchisierte Überschriften',
      signets: 'Lesezeichen',
      formulaire: 'Formularfelder',
      contraste: 'Kontrast (Schätzung)',
      pdfua: 'PDF/UA-Kennung',
      permissions: 'Einschränkungen des Inhaltszugriffs',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht geprüft: Die Verschlüsselung verhindert das Lesen der Dokumentinformationen.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Das Dokument trägt keinen Titel. Ein Screenreader nennt den Dateinamen, der selten aussagekräftig ist.'
        return d.afficherLeTitre
          ? `Titel «${titre}» vorhanden, und das Dokument verlangt dessen Anzeige.`
          : `Titel «${titre}» vorhanden, aber das Dokument verlangt dessen Anzeige nicht: Der Reader zeigt weiterhin den Dateinamen.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht geprüft: Die Verschlüsselung verhindert das Lesen des Dokumentkatalogs.'
        if (!d.code) return 'Es ist keine Sprache angegeben: Die Sprachausgabe liest den Text mit der Standardaussprache des Readers.'
        if (!d.valide) return `Die angegebene Sprache («${d.code}») ist keine gültige Sprachkennung.`
        return `Angegebene Sprache: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht geprüft: Der Text des Dokuments konnte nicht gelesen werden.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Die ${d.pages} Seite${d.pages > 1 ? 'n' : ''} enthalten echten Text.`
        return `${n} Seite${n > 1 ? 'n' : ''} enthält nur das Bild eines Scans (Seite${n > 1 ? 'n' : ''} ${listePages(d.pagesImageSeule, 'und folgende')}): Ein Screenreader findet dort nichts zu lesen.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht geprüft: Die Verschlüsselung verhindert das Lesen der Dokumentstruktur.'
        if (d.marked && d.structTreeRoot) return 'Das Dokument ist getaggt und trägt einen Strukturbaum.'
        return 'Das Dokument ist nicht getaggt: Ein Screenreader hat keine Struktur, der er folgen könnte, und muss die Lesereihenfolge erraten. VellumPDF kann diese Tags nicht hinzufügen — das geschieht in der Software, die das Dokument erzeugt hat.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht prüfbar: Ohne Strukturbaum ist kein Bild mit einem Alternativtext verknüpft.'
        if (d.figures === 0) return 'Kein als Abbildung getaggtes Bild in der Struktur.'
        if (d.sansAlt > 0) return `${d.sansAlt} von ${d.figures} Bild${d.figures > 1 ? 'ern' : ''} ohne Alternativtext.`
        return `Die ${d.figures} getaggten Bilder tragen einen Alternativtext.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht prüfbar: Ohne Strukturbaum ist keine Überschrift auffindbar.'
        if (d.total === 0) return 'Keine hierarchisierte Überschrift in der Struktur: Das Dokument liest sich als ein einziger Block.'
        return `${d.total} hierarchisierte Überschrift${d.total > 1 ? 'en' : ''}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht geprüft: Die Verschlüsselung verhindert das Lesen der Lesezeichen.'
        if (d.signets > 0) return `${d.signets} Lesezeichen für ${d.pages} Seiten.`
        if (d.attendu) return `${d.pages} Seiten ohne jedes Lesezeichen: Die Navigation mit der Tastatur wird mühsam.`
        return `Kurzes Dokument (${d.pages} Seite${d.pages > 1 ? 'n' : ''}): Lesezeichen sind nicht zwingend.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht geprüft: Die Verschlüsselung verhindert das Lesen des Formulars.'
        if (d.champs === 0) return 'Keine Formularfelder.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} von ${d.champs} Feld${d.champs > 1 ? 'ern' : ''} ohne Tooltip: Ein Screenreader hat nichts anzusagen. Das wird in der Anwendung korrigiert, die das Formular erstellt hat — VellumPDF schreibt es nicht.`
        return `Die ${d.champs} Felder tragen einen Tooltip.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Nicht geprüft: Die Schätzung verlangt, die Seiten zu zeichnen, was diese Umgebung nicht erlaubt.'
        if (d.pagesAnalysees === 0) return 'Nicht geprüft: Es ergab sich keine dominante Hintergrundfarbe — bei fotografischen Seiten hätte diese Schätzung keinen Sinn.'
        const base = `Schätzung über ${d.pagesAnalysees} Seite${d.pagesAnalysees > 1 ? 'n' : ''}: Das schwächste Verhältnis beträgt ${ratio(d.ratioMinimal, 'de')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, über der Schwelle von ${seuil('de')}.`
        return `${base}, unter der Schwelle von ${seuil('de')} (Seite${d.pagesSousLeSeuil.length > 1 ? 'n' : ''} ${listePages(d.pagesSousLeSeuil, 'und folgende')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Die Datei gibt die PDF/UA-Kennung an, Teil ${d.part}. Das ist nur eine Angabe: Sie wurde hier nicht überprüft.`
          : 'Die Datei gibt keine PDF/UA-Kennung an. Ihr Vorhandensein bewiese nichts, ihr Fehlen ebenso wenig.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Nicht geprüft: Die Berechtigungen des Dokuments konnten nicht gelesen werden.'
        if (d.extractionAccessibilite === false) return 'Die Einschränkungen des Dokuments verbieten die Textentnahme zu Zwecken der Barrierefreiheit: Manche Hilfstechnologien werden es nicht vorlesen.'
        if (d.chiffre) return 'Das Dokument ist verschlüsselt, seine Einschränkungen erlauben aber die Textentnahme zu Zwecken der Barrierefreiheit.'
        return 'Keine Einschränkung hindert eine Hilfstechnologie daran, den Inhalt zu lesen.'
      },
    },
    fixLabel: 'Beheben mit',
    limitesTitre: 'Was diese Prüfung nicht prüft',
    limites: [
      'die vollständige PDF/UA-Konformität (ISO 14289-1): Nur die obigen Punkte werden geprüft;',
      'die tatsächliche Lesereihenfolge: Eine Struktur kann bestehen und dennoch ungeordnet sein;',
      'getaggte Tabellen und Listen, ihre Kopfzeilen und ihre Zellen;',
      'die Verständlichkeit der Alternativtexte: Gezählt wird ihr Vorhandensein, nie ihre Treffsicherheit.',
    ],
    telecharger: 'Bericht herunterladen',
    nomRapport: 'barrierefreiheit-bericht',
    rapportTitre: 'PRÜFUNG DER BARRIEREFREIHEIT — VELLUM',
    rapportFichier: (nom, pages) => `Datei: ${nom} (${pages} Seite${pages > 1 ? 'n' : ''})`,
    rapportDate: (date) => `Prüfung vom ${date}`,
    rapportLocal: 'Die Analyse fand im Browser statt: Das Dokument wurde nirgendwohin gesendet.',
  },
  it: {
    dropLabel: 'Depositi qui il Suo PDF',
    dropHint: 'Nulla viene modificato: questo controllo si limita a leggere il documento.',
    busy: 'Controllo del documento in corso…',
    fileInfo: (pages, taille) => `${pages} ${pages > 1 ? 'pagine' : 'pagina'} · ${taille}`,
    errorOpen: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    chiffre:
      'Questo PDF è cifrato: la sua struttura resta illeggibile finché è protetto, e i punti interessati sono indicati come «non verificati» anziché dichiarati conformi.',
    etats: {
      conforme: 'Conforme',
      'a-ameliorer': 'Da migliorare',
      bloquant: 'Bloccante',
      'non-verifie': 'Non verificato',
    },
    resume: (r) =>
      `${r.conforme} punt${r.conforme > 1 ? 'i conformi' : 'o conforme'}, ${r['a-ameliorer']} da migliorare, ${r.bloquant} bloccant${r.bloquant > 1 ? 'i' : 'e'}, ${r['non-verifie']} non verificat${r['non-verifie'] > 1 ? 'i' : 'o'}.`,
    titres: {
      titre: 'Titolo del documento',
      langue: 'Lingua dichiarata',
      texte: 'Testo reale o immagine scansionata',
      balisage: 'Documento con tag',
      alternatives: 'Immagini con testo alternativo',
      titres: 'Titoli gerarchizzati',
      signets: 'Segnalibri',
      formulaire: 'Campi del modulo',
      contraste: 'Contrasto (stima)',
      pdfua: 'Identificativo PDF/UA',
      permissions: 'Restrizioni di accesso al contenuto',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificato: la cifratura impedisce di leggere le informazioni del documento.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Il documento non porta alcun titolo. Un lettore di schermo annuncerà il nome del file, di rado eloquente.'
        return d.afficherLeTitre
          ? `Titolo «${titre}» presente, e il documento ne chiede la visualizzazione.`
          : `Titolo «${titre}» presente, ma il documento non ne chiede la visualizzazione: il lettore mostrerà comunque il nome del file.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificato: la cifratura impedisce di leggere il catalogo del documento.'
        if (!d.code) return 'Nessuna lingua è dichiarata: la sintesi vocale leggerà il testo con la pronuncia predefinita del lettore.'
        if (!d.valide) return `La lingua dichiarata («${d.code}») non è un identificatore di lingua valido.`
        return `Lingua dichiarata: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificato: il testo del documento non ha potuto essere letto.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Le ${d.pages} ${d.pages > 1 ? 'pagine contengono' : 'pagina contiene'} testo reale.`
        return `${n} ${n > 1 ? 'pagine contengono' : 'pagina contiene'} solo l’immagine di una scansione (${n > 1 ? 'pagine' : 'pagina'} ${listePages(d.pagesImageSeule, 'e seguenti')}): un lettore di schermo non vi trova nulla da leggere.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificato: la cifratura impedisce di leggere la struttura del documento.'
        if (d.marked && d.structTreeRoot) return 'Il documento è dotato di tag e porta un albero di struttura.'
        return 'Il documento non è dotato di tag: un lettore di schermo non ha alcuna struttura da seguire e deve indovinare l’ordine di lettura. VellumPDF non sa aggiungere questi tag — ciò avviene nel programma che ha prodotto il documento.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificabile: senza albero di struttura, nessuna immagine è collegata a un testo alternativo.'
        if (d.figures === 0) return 'Nessuna immagine contrassegnata come figura nella struttura.'
        if (d.sansAlt > 0) return `${d.sansAlt} immagin${d.sansAlt > 1 ? 'i' : 'e'} su ${d.figures} senza testo alternativo.`
        return `Le ${d.figures} immagini contrassegnate portano un testo alternativo.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificabile: senza albero di struttura, nessun titolo è individuabile.'
        if (d.total === 0) return 'Nessun titolo gerarchizzato nella struttura: il documento si percorre in un blocco solo.'
        return `${d.total} titol${d.total > 1 ? 'i gerarchizzati' : 'o gerarchizzato'}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificato: la cifratura impedisce di leggere i segnalibri.'
        if (d.signets > 0) return `${d.signets} segnalibr${d.signets > 1 ? 'i' : 'o'} per ${d.pages} pagine.`
        if (d.attendu) return `${d.pages} pagine senza alcun segnalibro: la navigazione da tastiera diventa laboriosa.`
        return `Documento breve (${d.pages} ${d.pages > 1 ? 'pagine' : 'pagina'}): i segnalibri non sono indispensabili.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificato: la cifratura impedisce di leggere il modulo.'
        if (d.champs === 0) return 'Nessun campo di modulo.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} camp${sans > 1 ? 'i' : 'o'} su ${d.champs} senza descrizione: un lettore di schermo non ha nulla da annunciare. Si corregge nell’applicazione che ha creato il modulo — VellumPDF non la scrive.`
        return `I ${d.champs} campi portano una descrizione.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Non verificato: la stima richiede di disegnare le pagine, cosa che questo ambiente non permette.'
        if (d.pagesAnalysees === 0) return 'Non verificato: non è emerso alcun colore di sfondo dominante — su pagine fotografiche questa stima non avrebbe senso.'
        const base = `Stima su ${d.pagesAnalysees} ${d.pagesAnalysees > 1 ? 'pagine' : 'pagina'}: il rapporto più debole è di ${ratio(d.ratioMinimal, 'it')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, sopra la soglia di ${seuil('it')}.`
        return `${base}, sotto la soglia di ${seuil('it')} (${d.pagesSousLeSeuil.length > 1 ? 'pagine' : 'pagina'} ${listePages(d.pagesSousLeSeuil, 'e seguenti')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Il file dichiara l’identificativo PDF/UA, parte ${d.part}. È soltanto una dichiarazione: qui non è stata verificata.`
          : 'Il file non dichiara alcun identificativo PDF/UA. La sua presenza non proverebbe nulla, né la sua assenza.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Non verificato: i permessi del documento non hanno potuto essere letti.'
        if (d.extractionAccessibilite === false) return 'Le restrizioni del documento vietano l’estrazione del testo a fini di accessibilità: alcune tecnologie assistive rifiuteranno di leggerlo.'
        if (d.chiffre) return 'Il documento è cifrato, ma le sue restrizioni consentono l’estrazione del testo a fini di accessibilità.'
        return 'Nessuna restrizione impedisce a una tecnologia assistiva di leggere il contenuto.'
      },
    },
    fixLabel: 'Corregga con',
    limitesTitre: 'Ciò che questo controllo non verifica',
    limites: [
      'la conformità PDF/UA completa (ISO 14289-1): sono controllati solo i punti qui sopra;',
      'l’ordine di lettura reale: una struttura può esistere ed essere in disordine;',
      'le tabelle e gli elenchi con tag, le loro intestazioni e le loro celle;',
      'la leggibilità dei testi alternativi: se ne conta la presenza, mai la pertinenza.',
    ],
    telecharger: 'Scaricare il rapporto',
    nomRapport: 'rapporto-accessibilita',
    rapportTitre: 'CONTROLLO DI ACCESSIBILITÀ — VELLUM',
    rapportFichier: (nom, pages) => `File: ${nom} (${pages} ${pages > 1 ? 'pagine' : 'pagina'})`,
    rapportDate: (date) => `Controllo del ${date}`,
    rapportLocal: 'Analisi eseguita nel browser: il documento non è stato inviato da nessuna parte.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'Nothing is changed: this check only reads the document.',
    busy: 'Checking the document…',
    fileInfo: (pages, taille) => `${pages} page${pages > 1 ? 's' : ''} · ${taille}`,
    errorOpen: 'This PDF cannot be read. Check that it is a valid file.',
    chiffre:
      'This PDF is encrypted: its structure stays unreadable while it is protected, and the affected points are marked “not checked” rather than declared compliant.',
    etats: {
      conforme: 'Compliant',
      'a-ameliorer': 'To improve',
      bloquant: 'Blocking',
      'non-verifie': 'Not checked',
    },
    resume: (r) =>
      `${r.conforme} point${r.conforme > 1 ? 's' : ''} compliant, ${r['a-ameliorer']} to improve, ${r.bloquant} blocking, ${r['non-verifie']} not checked.`,
    titres: {
      titre: 'Document title',
      langue: 'Declared language',
      texte: 'Real text or scanned image',
      balisage: 'Tagged document',
      alternatives: 'Images with alternative text',
      titres: 'Ranked headings',
      signets: 'Bookmarks',
      formulaire: 'Form fields',
      contraste: 'Contrast (estimate)',
      pdfua: 'PDF/UA identifier',
      permissions: 'Restrictions on access to the content',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checked: encryption prevents reading the document information.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'The document carries no title. A screen reader will announce the file name, which rarely says much.'
        return d.afficherLeTitre
          ? `Title “${titre}” present, and the document asks for it to be displayed.`
          : `Title “${titre}” present, but the document does not ask for it to be displayed: the reader will still show the file name.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checked: encryption prevents reading the document catalog.'
        if (!d.code) return 'No language is declared: speech synthesis will read the text with the reader’s default pronunciation.'
        if (!d.valide) return `The declared language (“${d.code}”) is not a valid language tag.`
        return `Declared language: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checked: the document text could not be read.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `All ${d.pages} page${d.pages > 1 ? 's' : ''} contain real text.`
        return `${n} page${n > 1 ? 's' : ''} hold${n > 1 ? '' : 's'} only the image of a scan (page${n > 1 ? 's' : ''} ${listePages(d.pagesImageSeule, 'and following')}): a screen reader finds nothing to read there.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checked: encryption prevents reading the document structure.'
        if (d.marked && d.structTreeRoot) return 'The document is tagged and carries a structure tree.'
        return 'The document is not tagged: a screen reader has no structure to follow and must guess the reading order. VellumPDF cannot add those tags — that is done in the software that produced the document.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checkable: without a structure tree, no image is tied to any alternative text.'
        if (d.figures === 0) return 'No image tagged as a figure in the structure.'
        if (d.sansAlt > 0) return `${d.sansAlt} image${d.sansAlt > 1 ? 's' : ''} out of ${d.figures} without alternative text.`
        return `All ${d.figures} tagged image${d.figures > 1 ? 's' : ''} carry alternative text.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checkable: without a structure tree, no heading can be found.'
        if (d.total === 0) return 'No ranked heading in the structure: the document reads as a single block.'
        return `${d.total} ranked heading${d.total > 1 ? 's' : ''}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checked: encryption prevents reading the bookmarks.'
        if (d.signets > 0) return `${d.signets} bookmark${d.signets > 1 ? 's' : ''} for ${d.pages} pages.`
        if (d.attendu) return `${d.pages} pages without a single bookmark: keyboard navigation becomes laborious.`
        return `Short document (${d.pages} page${d.pages > 1 ? 's' : ''}): bookmarks are not essential.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checked: encryption prevents reading the form.'
        if (d.champs === 0) return 'No form fields.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} field${sans > 1 ? 's' : ''} out of ${d.champs} without a tooltip: a screen reader has nothing to announce. This is fixed in the application that created the form — VellumPDF does not write it.`
        return `All ${d.champs} fields carry a tooltip.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Not checked: the estimate needs the pages to be drawn, which this environment does not allow.'
        if (d.pagesAnalysees === 0) return 'Not checked: no dominant background colour emerged — on photographic pages this estimate would mean nothing.'
        const base = `Estimate over ${d.pagesAnalysees} page${d.pagesAnalysees > 1 ? 's' : ''}: the weakest ratio is ${ratio(d.ratioMinimal, 'en')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, above the ${seuil('en')} threshold.`
        return `${base}, below the ${seuil('en')} threshold (page${d.pagesSousLeSeuil.length > 1 ? 's' : ''} ${listePages(d.pagesSousLeSeuil, 'and following')}).`
      },
      pdfua: (d) =>
        d.part
          ? `The file declares the PDF/UA identifier, part ${d.part}. That is only a declaration: it was not verified here.`
          : 'The file declares no PDF/UA identifier. Its presence would prove nothing, and neither does its absence.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Not checked: the document permissions could not be read.'
        if (d.extractionAccessibilite === false) return 'The document restrictions forbid extracting text for accessibility purposes: some assistive technologies will refuse to read it.'
        if (d.chiffre) return 'The document is encrypted, but its restrictions allow text to be extracted for accessibility purposes.'
        return 'No restriction stops an assistive technology from reading the content.'
      },
    },
    fixLabel: 'Fix with',
    limitesTitre: 'What this check does not verify',
    limites: [
      'full PDF/UA conformance (ISO 14289-1): only the points above are checked;',
      'the real reading order: a structure can exist and still be out of order;',
      'tagged tables and lists, their headers and their cells;',
      'how readable the alternative texts are: their presence is counted, never their relevance.',
    ],
    telecharger: 'Download the report',
    nomRapport: 'accessibility-report',
    rapportTitre: 'ACCESSIBILITY CHECK — VELLUM',
    rapportFichier: (nom, pages) => `File: ${nom} (${pages} page${pages > 1 ? 's' : ''})`,
    rapportDate: (date) => `Check of ${date}`,
    rapportLocal: 'The analysis ran in the browser: the document was never sent anywhere.',
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    dropHint: 'Nada se modifica: este control se limita a leer el documento.',
    busy: 'Comprobando el documento…',
    fileInfo: (pages, taille) => `${pages} página${pages !== 1 ? 's' : ''} · ${taille}`,
    errorOpen: 'No se puede leer este PDF. Compruebe que se trata de un archivo válido.',
    chiffre:
      'Este PDF está cifrado: su estructura permanece ilegible mientras esté protegido, y los puntos correspondientes se marcan como «no verificado» en lugar de declararse conformes.',
    etats: {
      conforme: 'Conforme',
      'a-ameliorer': 'Por mejorar',
      bloquant: 'Bloqueante',
      'non-verifie': 'No verificado',
    },
    resume: (r) =>
      `${r.conforme} punto${r.conforme !== 1 ? 's' : ''} conforme${r.conforme !== 1 ? 's' : ''}, ${r['a-ameliorer']} por mejorar, ${r.bloquant} bloqueante${r.bloquant !== 1 ? 's' : ''}, ${r['non-verifie']} no verificado${r['non-verifie'] > 1 ? 's' : ''}.`,
    titres: {
      titre: 'Título del documento',
      langue: 'Idioma declarado',
      texte: 'Texto real o imagen escaneada',
      balisage: 'Documento etiquetado',
      alternatives: 'Imágenes con texto alternativo',
      titres: 'Encabezados jerarquizados',
      signets: 'Marcadores',
      formulaire: 'Campos de formulario',
      contraste: 'Contraste (estimación)',
      pdfua: 'Identificador PDF/UA',
      permissions: 'Restricciones de acceso al contenido',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificado: el cifrado impide leer la información del documento.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'El documento no lleva ningún título. Un lector de pantalla anunciará el nombre del archivo, que rara vez dice mucho.'
        return d.afficherLeTitre
          ? `Título «${titre}» presente, y el documento pide que se muestre.`
          : `Título «${titre}» presente, pero el documento no pide que se muestre: el lector mostrará de todos modos el nombre del archivo.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificado: el cifrado impide leer el catálogo del documento.'
        if (!d.code) return 'No se declara ningún idioma: la síntesis de voz leerá el texto con la pronunciación predeterminada del lector.'
        if (!d.valide) return `El idioma declarado («${d.code}») no es una etiqueta de idioma válida.`
        return `Idioma declarado: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificado: no se pudo leer el texto del documento.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Las ${d.pages} página${d.pages !== 1 ? 's' : ''} contienen texto real.`
        return `${n} página${n !== 1 ? 's' : ''} solo contiene${n !== 1 ? 'n' : ''} la imagen de un escaneo (página${n !== 1 ? 's' : ''} ${listePages(d.pagesImageSeule, 'y siguientes')}): un lector de pantalla no encuentra nada que leer allí.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificado: el cifrado impide leer la estructura del documento.'
        if (d.marked && d.structTreeRoot) return 'El documento está etiquetado y lleva un árbol de estructura.'
        return 'El documento no está etiquetado: un lector de pantalla no tiene ninguna estructura que seguir y debe adivinar el orden de lectura. VellumPDF no puede añadir estas etiquetas — eso se hace en el programa que produjo el documento.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificable: sin árbol de estructura, ninguna imagen está vinculada a un texto alternativo.'
        if (d.figures === 0) return 'Ninguna imagen etiquetada como figura en la estructura.'
        if (d.sansAlt > 0) return `${d.sansAlt} imagen${d.sansAlt !== 1 ? 'es' : ''} de ${d.figures} sin texto alternativo.`
        return `Las ${d.figures} imagen${d.figures !== 1 ? 'es' : ''} etiquetada${d.figures !== 1 ? 's' : ''} llevan un texto alternativo.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificable: sin árbol de estructura, no se puede localizar ningún encabezado.'
        if (d.total === 0) return 'Ningún encabezado jerarquizado en la estructura: el documento se recorre como un solo bloque.'
        return `${d.total} encabezado${d.total !== 1 ? 's' : ''} jerarquizado${d.total !== 1 ? 's' : ''}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificado: el cifrado impide leer los marcadores.'
        if (d.signets > 0) return `${d.signets} marcador${d.signets !== 1 ? 'es' : ''} para ${d.pages} páginas.`
        if (d.attendu) return `${d.pages} páginas sin ningún marcador: la navegación con el teclado se vuelve laboriosa.`
        return `Documento corto (${d.pages} página${d.pages !== 1 ? 's' : ''}): los marcadores no son indispensables.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificado: el cifrado impide leer el formulario.'
        if (d.champs === 0) return 'Ningún campo de formulario.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} campo${sans !== 1 ? 's' : ''} de ${d.champs} sin información sobre herramientas: un lector de pantalla no tiene nada que anunciar. Esto se corrige en la aplicación que creó el formulario — VellumPDF no la escribe.`
        return `Los ${d.champs} campos llevan información sobre herramientas.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'No verificado: la estimación requiere dibujar las páginas, algo que este entorno no permite.'
        if (d.pagesAnalysees === 0) return 'No verificado: no se detectó ningún color de fondo dominante — en páginas fotográficas, esta estimación no tendría sentido.'
        const base = `Estimación sobre ${d.pagesAnalysees} página${d.pagesAnalysees !== 1 ? 's' : ''}: la relación más débil es de ${ratio(d.ratioMinimal, 'es')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, por encima del umbral de ${seuil('es')}.`
        return `${base}, por debajo del umbral de ${seuil('es')} (página${d.pagesSousLeSeuil.length !== 1 ? 's' : ''} ${listePages(d.pagesSousLeSeuil, 'y siguientes')}).`
      },
      pdfua: (d) =>
        d.part
          ? `El archivo declara el identificador PDF/UA, parte ${d.part}. Es solo una declaración: no se ha verificado aquí.`
          : 'El archivo no declara ningún identificador PDF/UA. Su presencia no demostraría nada, y su ausencia tampoco.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'No verificado: no se pudieron leer los permisos del documento.'
        if (d.extractionAccessibilite === false) return 'Las restricciones del documento prohíben la extracción del texto con fines de accesibilidad: algunas tecnologías de asistencia se negarán a leerlo.'
        if (d.chiffre) return 'El documento está cifrado, pero sus restricciones permiten la extracción del texto con fines de accesibilidad.'
        return 'Ninguna restricción impide que una tecnología de asistencia lea el contenido.'
      },
    },
    fixLabel: 'Corregir con',
    limitesTitre: 'Lo que este control no verifica',
    limites: [
      'la conformidad PDF/UA completa (ISO 14289-1): solo se controlan los puntos anteriores;',
      'el orden de lectura real: una estructura puede existir y estar desordenada;',
      'las tablas y listas etiquetadas, sus encabezados y sus celdas;',
      'la legibilidad de los textos alternativos: se cuenta su presencia, nunca su pertinencia.',
    ],
    telecharger: 'Descargar el informe',
    nomRapport: 'informe-accesibilidad',
    rapportTitre: 'CONTROL DE ACCESIBILIDAD — VELLUM',
    rapportFichier: (nom, pages) => `Archivo: ${nom} (${pages} página${pages !== 1 ? 's' : ''})`,
    rapportDate: (date) => `Control del ${date}`,
    rapportLocal: 'Análisis realizado en el navegador: el documento no se envió a ningún sitio.',
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    dropHint: 'Nada é modificado: esta verificação apenas lê o documento.',
    busy: 'Verificando o documento…',
    fileInfo: (pages, taille) => `${pages} página${pages !== 1 ? 's' : ''} · ${taille}`,
    errorOpen: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    chiffre:
      'Este PDF está criptografado: a sua estrutura permanece ilegível enquanto estiver protegido, e os pontos correspondentes são marcados como «não verificado» em vez de declarados conformes.',
    etats: {
      conforme: 'Conforme',
      'a-ameliorer': 'A melhorar',
      bloquant: 'Bloqueante',
      'non-verifie': 'Não verificado',
    },
    resume: (r) =>
      `${r.conforme} ${r.conforme !== 1 ? 'pontos conformes' : 'ponto conforme'}, ${r['a-ameliorer']} a melhorar, ${r.bloquant} ${r.bloquant !== 1 ? 'bloqueantes' : 'bloqueante'}, ${r['non-verifie']} ${r['non-verifie'] !== 1 ? 'não verificados' : 'não verificado'}.`,
    titres: {
      titre: 'Título do documento',
      langue: 'Idioma declarado',
      texte: 'Texto real ou imagem digitalizada',
      balisage: 'Documento etiquetado',
      alternatives: 'Imagens com texto alternativo',
      titres: 'Títulos hierarquizados',
      signets: 'Marcadores',
      formulaire: 'Campos de formulário',
      contraste: 'Contraste (estimativa)',
      pdfua: 'Identificador PDF/UA',
      permissions: 'Restrições de acesso ao conteúdo',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificado: a criptografia impede a leitura das informações do documento.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'O documento não tem nenhum título. Um leitor de tela anunciará o nome do arquivo, que raramente diz muito.'
        return d.afficherLeTitre
          ? `Título «${titre}» presente, e o documento pede que ele seja exibido.`
          : `Título «${titre}» presente, mas o documento não pede que ele seja exibido: o leitor mostrará mesmo assim o nome do arquivo.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificado: a criptografia impede a leitura do catálogo do documento.'
        if (!d.code) return 'Nenhum idioma declarado: a síntese de voz lerá o texto com a pronúncia padrão do leitor.'
        if (!d.valide) return `O idioma declarado («${d.code}») não é uma etiqueta de idioma válida.`
        return `Idioma declarado: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificado: não foi possível ler o texto do documento.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `As ${d.pages} página${d.pages !== 1 ? 's' : ''} contêm texto real.`
        return `${n} ${n !== 1 ? 'páginas contêm' : 'página contém'} apenas a imagem de uma digitalização (página${n !== 1 ? 's' : ''} ${listePages(d.pagesImageSeule, 'e seguintes')}): um leitor de tela não encontra nada para ler nelas.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificado: a criptografia impede a leitura da estrutura do documento.'
        if (d.marked && d.structTreeRoot) return 'O documento está etiquetado e tem uma árvore de estrutura.'
        return 'O documento não está etiquetado: um leitor de tela não tem nenhuma estrutura a seguir e precisa adivinhar a ordem de leitura. O VellumPDF não pode adicionar essas etiquetas — isso é feito no programa que produziu o documento.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificável: sem árvore de estrutura, nenhuma imagem está ligada a um texto alternativo.'
        if (d.figures === 0) return 'Nenhuma imagem etiquetada como figura na estrutura.'
        if (d.sansAlt > 0) return `${d.sansAlt} ${d.sansAlt !== 1 ? 'imagens' : 'imagem'} de ${d.figures} sem texto alternativo.`
        return `As ${d.figures} ${d.figures !== 1 ? 'imagens etiquetadas têm' : 'imagem etiquetada tem'} um texto alternativo.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificável: sem árvore de estrutura, nenhum título pode ser localizado.'
        if (d.total === 0) return 'Nenhum título hierarquizado na estrutura: o documento é percorrido como um único bloco.'
        return `${d.total} ${d.total !== 1 ? 'títulos hierarquizados' : 'título hierarquizado'}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificado: a criptografia impede a leitura dos marcadores.'
        if (d.signets > 0) return `${d.signets} ${d.signets !== 1 ? 'marcadores' : 'marcador'} para ${d.pages} páginas.`
        if (d.attendu) return `${d.pages} páginas sem nenhum marcador: a navegação pelo teclado fica trabalhosa.`
        return `Documento curto (${d.pages} página${d.pages !== 1 ? 's' : ''}): os marcadores não são indispensáveis.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificado: a criptografia impede a leitura do formulário.'
        if (d.champs === 0) return 'Nenhum campo de formulário.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} ${sans !== 1 ? 'campos' : 'campo'} de ${d.champs} sem dica de ferramenta: um leitor de tela não tem nada a anunciar. Isso se corrige no aplicativo que criou o formulário — o VellumPDF não o escreve.`
        return `Os ${d.champs} campos têm dica de ferramenta.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Não verificado: a estimativa exige desenhar as páginas, o que este ambiente não permite.'
        if (d.pagesAnalysees === 0) return 'Não verificado: nenhuma cor de fundo dominante detectada — em páginas fotográficas, esta estimativa não faria sentido.'
        const base = `Estimativa sobre ${d.pagesAnalysees} página${d.pagesAnalysees !== 1 ? 's' : ''}: a menor relação é de ${ratio(d.ratioMinimal, 'pt')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, acima do limite de ${seuil('pt')}.`
        return `${base}, abaixo do limite de ${seuil('pt')} (página${d.pagesSousLeSeuil.length !== 1 ? 's' : ''} ${listePages(d.pagesSousLeSeuil, 'e seguintes')}).`
      },
      pdfua: (d) =>
        d.part
          ? `O arquivo declara o identificador PDF/UA, parte ${d.part}. É apenas uma declaração: ela não foi verificada aqui.`
          : 'O arquivo não declara nenhum identificador PDF/UA. A presença dele não provaria nada, e a ausência também não.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Não verificado: não foi possível ler as permissões do documento.'
        if (d.extractionAccessibilite === false) return 'As restrições do documento proíbem a extração do texto para fins de acessibilidade: algumas tecnologias assistivas vão se recusar a lê-lo.'
        if (d.chiffre) return 'O documento está criptografado, mas as suas restrições permitem a extração do texto para fins de acessibilidade.'
        return 'Nenhuma restrição impede uma tecnologia assistiva de ler o conteúdo.'
      },
    },
    fixLabel: 'Corrigir com',
    limitesTitre: 'O que esta verificação não verifica',
    limites: [
      'a conformidade PDF/UA completa (ISO 14289-1): somente os pontos acima são controlados;',
      'a ordem de leitura real: uma estrutura pode existir e estar desordenada;',
      'as tabelas e listas etiquetadas, os seus cabeçalhos e as suas células;',
      'a qualidade dos textos alternativos: conta-se a presença deles, nunca a pertinência.',
    ],
    telecharger: 'Baixar o relatório',
    nomRapport: 'relatorio-acessibilidade',
    rapportTitre: 'VERIFICAÇÃO DE ACESSIBILIDADE — VELLUM',
    rapportFichier: (nom, pages) => `Arquivo: ${nom} (${pages} página${pages !== 1 ? 's' : ''})`,
    rapportDate: (date) => `Verificação de ${date}`,
    rapportLocal: 'Análise realizada no navegador: o documento não foi enviado a lugar nenhum.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'कुछ भी बदला नहीं जाता: यह जाँच सिर्फ़ दस्तावेज़ पढ़ती है।',
    busy: 'दस्तावेज़ की जाँच हो रही है…',
    fileInfo: (pages, taille) => `${pages} पृष्ठ · ${taille}`,
    errorOpen: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    chiffre:
      'यह PDF एन्क्रिप्टेड है: जब तक वह सुरक्षित है उसकी संरचना पढ़ी नहीं जा सकती, और संबंधित बिंदुओं को अनुरूप घोषित करने के बजाय “सत्यापित नहीं” चिह्नित किया जाता है।',
    etats: {
      conforme: 'अनुरूप',
      'a-ameliorer': 'सुधार योग्य',
      bloquant: 'बाधक',
      'non-verifie': 'सत्यापित नहीं',
    },
    resume: (r) =>
      `${r.conforme} बिंदु अनुरूप, ${r['a-ameliorer']} सुधार योग्य, ${r.bloquant} बाधक, ${r['non-verifie']} सत्यापित नहीं।`,
    titres: {
      titre: 'दस्तावेज़ का शीर्षक',
      langue: 'घोषित भाषा',
      texte: 'असली टेक्स्ट या स्कैन की इमेज',
      balisage: 'टैग किया गया दस्तावेज़',
      alternatives: 'वैकल्पिक टेक्स्ट वाली इमेज',
      titres: 'श्रेणीबद्ध शीर्षक',
      signets: 'बुकमार्क',
      formulaire: 'फ़ॉर्म फ़ील्ड',
      contraste: 'कंट्रास्ट (अनुमान)',
      pdfua: 'PDF/UA पहचानकर्ता',
      permissions: 'सामग्री तक पहुँच की पाबंदियाँ',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं: एन्क्रिप्शन दस्तावेज़ की जानकारी पढ़ने से रोकता है।'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'दस्तावेज़ का कोई शीर्षक नहीं है। स्क्रीन रीडर फ़ाइल का नाम बोलेगा, जो शायद ही कुछ बताता है।'
        return d.afficherLeTitre
          ? `शीर्षक “${titre}” मौजूद है, और दस्तावेज़ उसे दिखाने का अनुरोध करता है।`
          : `शीर्षक “${titre}” मौजूद है, पर दस्तावेज़ उसे दिखाने का अनुरोध नहीं करता: रीडर फिर भी फ़ाइल का नाम दिखाएगा।`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं: एन्क्रिप्शन दस्तावेज़ का कैटलॉग पढ़ने से रोकता है।'
        if (!d.code) return 'कोई भाषा घोषित नहीं है: वाक् संश्लेषण टेक्स्ट को रीडर के डिफ़ॉल्ट उच्चारण से पढ़ेगा।'
        if (!d.valide) return `घोषित भाषा (“${d.code}”) कोई मान्य भाषा-लेबल नहीं है।`
        return `घोषित भाषा: ${d.code}।`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं: दस्तावेज़ का टेक्स्ट पढ़ा नहीं जा सका।'
        const n = d.pagesImageSeule.length
        if (n === 0) return `सभी ${d.pages} पृष्ठों में असली टेक्स्ट है।`
        return `${n} पृष्ठों में सिर्फ़ किसी स्कैन की इमेज है (पृष्ठ ${listePages(d.pagesImageSeule, 'और आगे')}): स्क्रीन रीडर को वहाँ पढ़ने को कुछ नहीं मिलता।`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं: एन्क्रिप्शन दस्तावेज़ की संरचना पढ़ने से रोकता है।'
        if (d.marked && d.structTreeRoot) return 'दस्तावेज़ टैग किया गया है और उसमें संरचना वृक्ष है।'
        return 'दस्तावेज़ टैग नहीं किया गया है: स्क्रीन रीडर के पास अनुसरण करने को कोई संरचना नहीं है और उसे पढ़ने का क्रम अंदाज़े से तय करना पड़ता है। VellumPDF ये टैग जोड़ना नहीं जानता — यह उस सॉफ़्टवेयर में होता है जिसने दस्तावेज़ बनाया।'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं हो सकता: संरचना वृक्ष के बिना कोई इमेज किसी वैकल्पिक टेक्स्ट से जुड़ी नहीं होती।'
        if (d.figures === 0) return 'संरचना में कोई इमेज फ़िगर के रूप में टैग नहीं की गई।'
        if (d.sansAlt > 0) return `${d.figures} में से ${d.sansAlt} इमेज बिना वैकल्पिक टेक्स्ट के।`
        return `टैग की गई सभी ${d.figures} इमेज में वैकल्पिक टेक्स्ट है।`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं हो सकता: संरचना वृक्ष के बिना कोई शीर्षक पहचाना नहीं जा सकता।'
        if (d.total === 0) return 'संरचना में कोई श्रेणीबद्ध शीर्षक नहीं: दस्तावेज़ एक ही खंड की तरह पढ़ा जाता है।'
        return `${d.total} श्रेणीबद्ध शीर्षक: ${detailTitres(d.parNiveau)}।`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं: एन्क्रिप्शन बुकमार्क पढ़ने से रोकता है।'
        if (d.signets > 0) return `${d.pages} पृष्ठों के लिए ${d.signets} बुकमार्क।`
        if (d.attendu) return `${d.pages} पृष्ठ बिना किसी बुकमार्क के: कीबोर्ड से नेविगेशन थकाऊ हो जाता है।`
        return `छोटा दस्तावेज़ (${d.pages} पृष्ठ): बुकमार्क ज़रूरी नहीं हैं।`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं: एन्क्रिप्शन फ़ॉर्म पढ़ने से रोकता है।'
        if (d.champs === 0) return 'कोई फ़ॉर्म फ़ील्ड नहीं।'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${d.champs} में से ${sans} फ़ील्ड बिना टूलटिप के: स्क्रीन रीडर के पास बोलने को कुछ नहीं। इसे उस एप्लिकेशन में ठीक किया जाता है जिसने फ़ॉर्म बनाया — VellumPDF इसे नहीं लिखता।`
        return `सभी ${d.champs} फ़ील्ड में टूलटिप है।`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'सत्यापित नहीं: अनुमान के लिए पृष्ठ बनाने पड़ते हैं, जिसकी इजाज़त यह वातावरण नहीं देता।'
        if (d.pagesAnalysees === 0) return 'सत्यापित नहीं: कोई प्रमुख पृष्ठभूमि रंग नहीं उभरा — फ़ोटो वाले पृष्ठों पर यह अनुमान बेमानी होता।'
        const base = `${d.pagesAnalysees} पृष्ठों पर अनुमान: सबसे कमज़ोर अनुपात ${ratio(d.ratioMinimal, 'en')} है`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, ${seuil('en')} की सीमा से ऊपर।`
        return `${base}, ${seuil('en')} की सीमा से नीचे (पृष्ठ ${listePages(d.pagesSousLeSeuil, 'और आगे')})।`
      },
      pdfua: (d) =>
        d.part
          ? `फ़ाइल PDF/UA पहचानकर्ता घोषित करती है, भाग ${d.part}। यह सिर्फ़ एक घोषणा है: यहाँ इसकी जाँच नहीं की गई।`
          : 'फ़ाइल कोई PDF/UA पहचानकर्ता घोषित नहीं करती। उसका होना कुछ साबित नहीं करता, न होना भी नहीं।',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'सत्यापित नहीं: दस्तावेज़ की अनुमतियाँ पढ़ी नहीं जा सकीं।'
        if (d.extractionAccessibilite === false) return 'दस्तावेज़ की पाबंदियाँ सुगम्यता के लिए टेक्स्ट निकालने की मनाही करती हैं: कुछ सहायक तकनीकें उसे पढ़ने से इनकार करेंगी।'
        if (d.chiffre) return 'दस्तावेज़ एन्क्रिप्टेड है, पर उसकी पाबंदियाँ सुगम्यता के लिए टेक्स्ट निकालने की अनुमति देती हैं।'
        return 'कोई पाबंदी किसी सहायक तकनीक को सामग्री पढ़ने से नहीं रोकती।'
      },
    },
    fixLabel: 'इससे ठीक करें',
    limitesTitre: 'यह जाँच क्या नहीं जाँचती',
    limites: [
      'पूर्ण PDF/UA अनुपालन (ISO 14289-1): सिर्फ़ ऊपर के बिंदु जाँचे जाते हैं;',
      'असली पढ़ने का क्रम: संरचना हो सकती है और बेतरतीब भी;',
      'टैग की गई तालिकाएँ और सूचियाँ, उनके शीर्षक और उनके सेल;',
      'वैकल्पिक टेक्स्ट की पठनीयता: उनकी मौजूदगी गिनी जाती है, उनकी सार्थकता कभी नहीं।',
    ],
    telecharger: 'रिपोर्ट डाउनलोड करें',
    nomRapport: 'accessibility-report',
    rapportTitre: 'सुगम्यता जाँच — VELLUM',
    rapportFichier: (nom, pages) => `फ़ाइल: ${nom} (${pages} पृष्ठ)`,
    rapportDate: (date) => `जाँच की तारीख़: ${date}`,
    rapportLocal: 'विश्लेषण ब्राउज़र में किया गया: दस्तावेज़ कहीं नहीं भेजा गया।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'لا يتغيّر أي شيء: يكتفي هذا الفحص بقراءة المستند.',
    busy: 'جارٍ فحص المستند…',
    fileInfo: (pages, taille) => `${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} · ${taille}`,
    errorOpen: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    chiffre:
      'ملف PDF هذا مشفّر: تبقى بنيته غير مقروءة ما دام محميًا، وتُوسَم النقاط المعنية بعبارة «لم يُتحقق منه» بدل إعلانها مطابقة.',
    etats: {
      conforme: 'مطابق',
      'a-ameliorer': 'يحتاج إلى تحسين',
      bloquant: 'مانع',
      'non-verifie': 'لم يُتحقق منه',
    },
    resume: (r) =>
      `${r.conforme} مطابقة، ${r['a-ameliorer']} تحتاج إلى تحسين، ${r.bloquant} مانعة، ${r['non-verifie']} لم يُتحقق منها.`,
    titres: {
      titre: 'عنوان المستند',
      langue: 'اللغة المعلنة',
      texte: 'نص حقيقي أم صورة ممسوحة',
      balisage: 'مستند موسوم',
      alternatives: 'صور ذات نص بديل',
      titres: 'عناوين مرتبة هرميًا',
      signets: 'الإشارات المرجعية',
      formulaire: 'حقول النموذج',
      contraste: 'التباين (تقدير)',
      pdfua: 'معرّف PDF/UA',
      permissions: 'قيود الوصول إلى المحتوى',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'لم يُتحقق منه: التشفير يمنع قراءة معلومات المستند.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'لا يحمل المستند أي عنوان. سيقرأ قارئ الشاشة اسم الملف، وهو نادرًا ما يكون معبّرًا.'
        return d.afficherLeTitre
          ? `العنوان «${titre}» موجود، والمستند يطلب عرضه.`
          : `العنوان «${titre}» موجود، لكن المستند لا يطلب عرضه: سيعرض القارئ اسم الملف مع ذلك.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'لم يُتحقق منه: التشفير يمنع قراءة البنية الأساسية للمستند.'
        if (!d.code) return 'لم تُعلَن أي لغة: سيقرأ الصوت الاصطناعي النص بالنطق الافتراضي للقارئ.'
        if (!d.valide) return `اللغة المعلنة («${d.code}») ليست وسم لغة صالحًا.`
        return `اللغة المعلنة: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'لم يُتحقق منه: تعذّرت قراءة نص المستند.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `جميع الصفحات (${d.pages}) تحتوي على نص حقيقي.`
        return `الصفحات التي لا تحتوي إلا على صورة مسح ضوئي: ${n} (الصفحات ${listePages(d.pagesImageSeule, 'وما بعدها')}) — لا يجد قارئ الشاشة فيها ما يقرؤه.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'لم يُتحقق منه: التشفير يمنع قراءة بنية المستند.'
        if (d.marked && d.structTreeRoot) return 'المستند موسوم ويحمل شجرة بنية.'
        return 'المستند غير موسوم: لا يجد قارئ الشاشة أي بنية يتبعها، فيضطر إلى تخمين ترتيب القراءة. لا يستطيع VellumPDF إضافة هذه الوسوم — يتم ذلك في البرنامج الذي أنتج المستند.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'تعذّر التحقق: من دون شجرة بنية، لا ترتبط أي صورة بنص بديل.'
        if (d.figures === 0) return 'لا توجد أي صورة موسومة كشكل في البنية.'
        if (d.sansAlt > 0) return `${d.sansAlt} من أصل ${d.figures} صور بلا نص بديل.`
        return `جميع الصور الموسومة (${d.figures}) تحمل نصًا بديلًا.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'تعذّر التحقق: من دون شجرة بنية، لا يمكن رصد أي عنوان.'
        if (d.total === 0) return 'لا توجد عناوين مرتبة هرميًا في البنية: يُتصفَّح المستند ككتلة واحدة.'
        return `عدد العناوين المرتبة هرميًا: ${d.total} — ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'لم يُتحقق منه: التشفير يمنع قراءة الإشارات المرجعية.'
        if (d.signets > 0) return `عدد الإشارات المرجعية: ${d.signets}، لمستند من ${d.pages} صفحة.`
        if (d.attendu) return `${d.pages} صفحة بلا أي إشارة مرجعية: يصبح التنقل بلوحة المفاتيح شاقًا.`
        return `مستند قصير (${d.pages} صفحة): الإشارات المرجعية ليست ضرورية.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'لم يُتحقق منه: التشفير يمنع قراءة النموذج.'
        if (d.champs === 0) return 'لا توجد حقول نموذج.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} من أصل ${d.champs} حقول بلا تلميح: لا يجد قارئ الشاشة ما يعلنه. يُصحَّح ذلك في التطبيق الذي أنشأ النموذج — لا يكتبه VellumPDF.`
        return `جميع حقول النموذج (${d.champs}) تحمل تلميحًا.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'لم يُتحقق منه: يتطلب التقدير رسم الصفحات، وهذه البيئة لا تسمح بذلك.'
        if (d.pagesAnalysees === 0) return 'لم يُتحقق منه: لم يظهر لون خلفية سائد — وفي الصفحات المصوّرة لن يكون لهذا التقدير أي معنى.'
        const base = `تقدير على ${formaAr(d.pagesAnalysees, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}: أضعف نسبة هي ${ratio(d.ratioMinimal, 'ar')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}، أي فوق عتبة ${seuil('ar')}.`
        return `${base}، أي دون عتبة ${seuil('ar')} (الصفحات ${listePages(d.pagesSousLeSeuil, 'وما بعدها')}).`
      },
      pdfua: (d) =>
        d.part
          ? `يعلن الملف معرّف PDF/UA، الجزء ${d.part}. وهو مجرد إعلان: لم يُتحقق منه هنا.`
          : 'لا يعلن الملف أي معرّف PDF/UA. ووجوده لا يثبت شيئًا، وغيابه كذلك.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'لم يُتحقق منه: تعذّرت قراءة أذونات المستند.'
        if (d.extractionAccessibilite === false) return 'تمنع قيود المستند استخراج النص لأغراض إمكانية الوصول: سترفض بعض التقنيات المساعدة قراءته.'
        if (d.chiffre) return 'المستند مشفّر، لكن قيوده تسمح باستخراج النص لأغراض إمكانية الوصول.'
        return 'لا يوجد أي قيد يمنع تقنية مساعدة من قراءة المحتوى.'
      },
    },
    fixLabel: 'صحّح باستخدام',
    limitesTitre: 'ما لا يتحقق منه هذا الفحص',
    limites: [
      'المطابقة الكاملة لمعيار PDF/UA (ISO 14289-1): لا تُفحص سوى النقاط المذكورة أعلاه؛',
      'ترتيب القراءة الفعلي: قد توجد بنية لكنها غير مرتبة؛',
      'الجداول والقوائم الموسومة، وعناوينها وخلاياها؛',
      'وضوح النصوص البديلة: يُحصى وجودها، ولا تُقيَّم ملاءمتها أبدًا.',
    ],
    telecharger: 'تنزيل التقرير',
    nomRapport: 'accessibility-report',
    rapportTitre: 'فحص إمكانية الوصول — VELLUM',
    rapportFichier: (nom, pages) => `الملف: ${nom} (${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')})`,
    rapportDate: (date) => `فحص بتاريخ ${date}`,
    rapportLocal: 'جرى التحليل داخل المتصفح: لم يُرسل المستند إلى أي جهة.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'ไม่มีสิ่งใดถูกแก้ไข การตรวจสอบนี้เพียงอ่านเอกสาร',
    busy: 'กำลังตรวจสอบเอกสาร…',
    fileInfo: (pages, taille) => `${pages} หน้า · ${taille}`,
    errorOpen: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    chiffre:
      'PDF นี้ถูกเข้ารหัส โครงสร้างจะอ่านไม่ได้ตราบที่ยังถูกป้องกัน และข้อที่เกี่ยวข้องจะถูกทำเครื่องหมาย “ยังไม่ได้ตรวจสอบ” แทนที่จะประกาศว่าสอดคล้อง',
    etats: {
      conforme: 'สอดคล้อง',
      'a-ameliorer': 'ควรปรับปรุง',
      bloquant: 'เป็นอุปสรรคร้ายแรง',
      'non-verifie': 'ยังไม่ได้ตรวจสอบ',
    },
    resume: (r) =>
      `สอดคล้อง ${r.conforme} ข้อ ควรปรับปรุง ${r['a-ameliorer']} ข้อ เป็นอุปสรรคร้ายแรง ${r.bloquant} ข้อ ยังไม่ได้ตรวจสอบ ${r['non-verifie']} ข้อ`,
    titres: {
      titre: 'ชื่อเรื่องของเอกสาร',
      langue: 'ภาษาที่ระบุ',
      texte: 'ข้อความจริงหรือภาพสแกน',
      balisage: 'เอกสารที่มีแท็ก',
      alternatives: 'รูปภาพที่มีข้อความแทน',
      titres: 'หัวเรื่องที่จัดลำดับชั้น',
      signets: 'บุ๊กมาร์ก',
      formulaire: 'ช่องแบบฟอร์ม',
      contraste: 'คอนทราสต์ (โดยประมาณ)',
      pdfua: 'ตัวระบุ PDF/UA',
      permissions: 'ข้อจำกัดการเข้าถึงเนื้อหา',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'ยังไม่ได้ตรวจสอบ การเข้ารหัสทำให้อ่านข้อมูลของเอกสารไม่ได้'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'เอกสารไม่มีชื่อเรื่อง โปรแกรมอ่านหน้าจอจะอ่านชื่อไฟล์ซึ่งมักสื่อความหมายได้น้อย'
        return d.afficherLeTitre
          ? `มีชื่อเรื่อง “${titre}” และเอกสารตั้งให้แสดงชื่อเรื่อง`
          : `มีชื่อเรื่อง “${titre}” แต่เอกสารไม่ได้ตั้งให้แสดง โปรแกรมอ่านจึงยังแสดงชื่อไฟล์`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'ยังไม่ได้ตรวจสอบ การเข้ารหัสทำให้อ่านแคตตาล็อกของเอกสารไม่ได้'
        if (!d.code) return 'ไม่ได้ระบุภาษา เสียงสังเคราะห์จะอ่านข้อความด้วยการออกเสียงเริ่มต้นของโปรแกรมอ่าน'
        if (!d.valide) return `ภาษาที่ระบุ (“${d.code}”) ไม่ใช่รหัสภาษาที่ถูกต้อง`
        return `ภาษาที่ระบุ: ${d.code}`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'ยังไม่ได้ตรวจสอบ อ่านข้อความของเอกสารไม่ได้'
        const n = d.pagesImageSeule.length
        if (n === 0) return `ทั้ง ${d.pages} หน้ามีข้อความจริง`
        return `มี ${n} หน้าที่เป็นเพียงภาพของการสแกน (หน้า ${listePages(d.pagesImageSeule, 'และหน้าถัดไป')}) โปรแกรมอ่านหน้าจอไม่พบสิ่งใดให้อ่านในหน้าเหล่านั้น`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'ยังไม่ได้ตรวจสอบ การเข้ารหัสทำให้อ่านโครงสร้างของเอกสารไม่ได้'
        if (d.marked && d.structTreeRoot) return 'เอกสารมีแท็กและมีโครงสร้างแบบต้นไม้'
        return 'เอกสารไม่มีแท็ก โปรแกรมอ่านหน้าจอไม่มีโครงสร้างให้ตามและต้องเดาลำดับการอ่าน VellumPDF เพิ่มแท็กเหล่านี้ไม่ได้ ต้องทำในซอฟต์แวร์ที่สร้างเอกสาร'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'ตรวจสอบไม่ได้ หากไม่มีโครงสร้างแบบต้นไม้ จะไม่มีรูปภาพใดผูกกับข้อความแทน'
        if (d.figures === 0) return 'ไม่มีรูปภาพที่ทำแท็กเป็นรูปในโครงสร้าง'
        if (d.sansAlt > 0) return `${d.sansAlt} จาก ${d.figures} รูปภาพไม่มีข้อความแทน`
        return `ทั้ง ${d.figures} รูปภาพที่ทำแท็กไว้มีข้อความแทน`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'ตรวจสอบไม่ได้ หากไม่มีโครงสร้างแบบต้นไม้ จะระบุหัวเรื่องไม่ได้'
        if (d.total === 0) return 'ไม่มีหัวเรื่องที่จัดลำดับชั้นในโครงสร้าง เอกสารจึงต้องไล่อ่านเป็นก้อนเดียว'
        return `มีหัวเรื่องที่จัดลำดับชั้น ${d.total} รายการ: ${detailTitres(d.parNiveau)}`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'ยังไม่ได้ตรวจสอบ การเข้ารหัสทำให้อ่านบุ๊กมาร์กไม่ได้'
        if (d.signets > 0) return `มีบุ๊กมาร์ก ${d.signets} รายการสำหรับ ${d.pages} หน้า`
        if (d.attendu) return `${d.pages} หน้าโดยไม่มีบุ๊กมาร์กเลย การนำทางด้วยแป้นพิมพ์จะยุ่งยาก`
        return `เอกสารสั้น (${d.pages} หน้า) บุ๊กมาร์กจึงไม่จำเป็น`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'ยังไม่ได้ตรวจสอบ การเข้ารหัสทำให้อ่านแบบฟอร์มไม่ได้'
        if (d.champs === 0) return 'ไม่มีช่องแบบฟอร์ม'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} จาก ${d.champs} ช่องไม่มีคำแนะนำ โปรแกรมอ่านหน้าจอไม่มีสิ่งใดให้ประกาศ ต้องแก้ในแอปพลิเคชันที่สร้างแบบฟอร์ม VellumPDF ไม่ได้เขียนส่วนนี้`
        return `ทั้ง ${d.champs} ช่องมีคำแนะนำ`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'ยังไม่ได้ตรวจสอบ การประมาณต้องวาดหน้า ซึ่งสภาพแวดล้อมนี้ทำไม่ได้'
        if (d.pagesAnalysees === 0) return 'ยังไม่ได้ตรวจสอบ ไม่พบสีพื้นหลังหลักที่ชัดเจน สำหรับหน้าที่เป็นภาพถ่าย การประมาณนี้ไม่มีความหมาย'
        const base = `ประมาณจาก ${d.pagesAnalysees} หน้า อัตราส่วนที่ต่ำที่สุดคือ ${ratio(d.ratioMinimal, 'th')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base} สูงกว่าเกณฑ์ ${seuil('th')}`
        return `${base} ต่ำกว่าเกณฑ์ ${seuil('th')} (หน้า ${listePages(d.pagesSousLeSeuil, 'และหน้าถัดไป')})`
      },
      pdfua: (d) =>
        d.part
          ? `ไฟล์ประกาศตัวระบุ PDF/UA ส่วนที่ ${d.part} นี่เป็นเพียงการประกาศ ซึ่งยังไม่ได้ตรวจสอบที่นี่`
          : 'ไฟล์ไม่ได้ประกาศตัวระบุ PDF/UA การมีตัวระบุไม่ได้พิสูจน์อะไร และการไม่มีก็เช่นกัน',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'ยังไม่ได้ตรวจสอบ อ่านสิทธิ์ของเอกสารไม่ได้'
        if (d.extractionAccessibilite === false) return 'ข้อจำกัดของเอกสารห้ามการดึงข้อความเพื่อการเข้าถึง เทคโนโลยีช่วยเหลือบางอย่างจะปฏิเสธที่จะอ่านเอกสารนี้'
        if (d.chiffre) return 'เอกสารถูกเข้ารหัส แต่ข้อจำกัดอนุญาตให้ดึงข้อความเพื่อการเข้าถึงได้'
        return 'ไม่มีข้อจำกัดใดที่ขัดขวางเทคโนโลยีช่วยเหลือจากการอ่านเนื้อหา'
      },
    },
    fixLabel: 'แก้ไขด้วย',
    limitesTitre: 'สิ่งที่การตรวจสอบนี้ไม่ได้ตรวจ',
    limites: [
      'ความสอดคล้องกับ PDF/UA ฉบับเต็ม (ISO 14289-1) ตรวจเฉพาะข้อด้านบน',
      'ลำดับการอ่านจริง โครงสร้างอาจมีอยู่แต่เรียงสลับกัน',
      'ตารางและรายการที่ทำแท็ก ส่วนหัว และเซลล์ของตารางและรายการเหล่านั้น',
      'ความชัดเจนของข้อความแทน นับเฉพาะการมีอยู่ ไม่เคยประเมินความเหมาะสม',
    ],
    telecharger: 'ดาวน์โหลดรายงาน',
    nomRapport: 'rapport-accessibilite',
    rapportTitre: 'การตรวจสอบการเข้าถึง — VELLUM',
    rapportFichier: (nom, pages) => `ไฟล์: ${nom} (${pages} หน้า)`,
    rapportDate: (date) => `ตรวจสอบเมื่อ ${date}`,
    rapportLocal: 'วิเคราะห์ในเบราว์เซอร์ เอกสารไม่ได้ถูกส่งไปที่ไหน',
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    dropHint: '何も変更されません。この検査はドキュメントを読み取るだけです。',
    busy: 'ドキュメントを検査しています…',
    fileInfo: (pages, taille) => `${pages}ページ · ${taille}`,
    errorOpen: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    chiffre:
      'このPDFは暗号化されています。保護されている間は構造を読み取れないため、該当する項目は「適合」ではなく「未確認」としています。',
    etats: {
      conforme: '適合',
      'a-ameliorer': '要改善',
      bloquant: '阻害要因',
      'non-verifie': '未確認',
    },
    resume: (r) =>
      `適合 ${r.conforme}件、要改善 ${r['a-ameliorer']}件、阻害要因 ${r.bloquant}件、未確認 ${r['non-verifie']}件。`,
    titres: {
      titre: 'ドキュメントのタイトル',
      langue: '宣言された言語',
      texte: '実際のテキストか、スキャン画像か',
      balisage: 'タグ付きドキュメント',
      alternatives: '代替テキスト付きの画像',
      titres: '階層化された見出し',
      signets: 'しおり',
      formulaire: 'フォーム項目',
      contraste: 'コントラスト（推定）',
      pdfua: 'PDF/UA識別子',
      permissions: 'コンテンツへのアクセス制限',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return '未確認：暗号化のため、ドキュメントの情報を読み取れません。'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'ドキュメントにタイトルがありません。スクリーンリーダーはファイル名を読み上げますが、ファイル名はあまり内容を表しません。'
        return d.afficherLeTitre
          ? `タイトル「${titre}」があり、ドキュメントはそれを表示するよう指定しています。`
          : `タイトル「${titre}」はありますが、ドキュメントはそれを表示するよう指定していません。ビューアーには、代わりにファイル名が表示されます。`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return '未確認：暗号化のため、ドキュメントのカタログを読み取れません。'
        if (!d.code) return '言語が宣言されていません。音声合成は、リーダーの既定の発音でテキストを読み上げます。'
        if (!d.valide) return `宣言された言語（「${d.code}」）は、有効な言語タグではありません。`
        return `宣言された言語：${d.code}。`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return '未確認：ドキュメントのテキストを読み取れませんでした。'
        const n = d.pagesImageSeule.length
        if (n === 0) return `${d.pages}ページすべてに、実際のテキストが含まれています。`
        return `${n}ページには、スキャンの画像だけがあります（ページ：${listePages(d.pagesImageSeule, 'ほか')}）。スクリーンリーダーが読み上げられるものがありません。`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return '未確認：暗号化のため、ドキュメントの構造を読み取れません。'
        if (d.marked && d.structTreeRoot) return 'ドキュメントにはタグが付けられており、構造ツリーがあります。'
        return 'ドキュメントにタグが付けられていません。スクリーンリーダーがたどる構造がなく、読む順序を推測するしかありません。VellumPDFはこのタグを追加できません。それは、ドキュメントを作成したソフトで行います。'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return '確認できません：構造ツリーがないため、どの画像も代替テキストと結び付いていません。'
        if (d.figures === 0) return '構造の中に、図としてタグ付けされた画像はありません。'
        if (d.sansAlt > 0) return `${d.figures}枚の画像のうち、${d.sansAlt}枚に代替テキストがありません。`
        return `タグ付けされた${d.figures}枚の画像すべてに、代替テキストがあります。`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return '確認できません：構造ツリーがないため、見出しを特定できません。'
        if (d.total === 0) return '構造の中に、階層化された見出しがありません。ドキュメントは1つのかたまりとして読み進められます。'
        return `階層化された見出し${d.total}件：${detailTitres(d.parNiveau)}。`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return '未確認：暗号化のため、しおりを読み取れません。'
        if (d.signets > 0) return `${d.pages}ページに対して、しおりが${d.signets}件あります。`
        if (d.attendu) return `${d.pages}ページあってしおりがありません。キーボードでの移動が大変になります。`
        return `短いドキュメント（${d.pages}ページ）：しおりは必須ではありません。`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return '未確認：暗号化のため、フォームを読み取れません。'
        if (d.champs === 0) return 'フォーム項目はありません。'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${d.champs}個の項目のうち、${sans}個にツールチップがありません。スクリーンリーダーが読み上げられるものがありません。これは、フォームを作成したアプリで修正します。VellumPDFでは書き込めません。`
        return `${d.champs}個の項目すべてに、ツールチップがあります。`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return '未確認：推定にはページの描画が必要ですが、この環境ではできません。'
        if (d.pagesAnalysees === 0) return '未確認：支配的な背景色が検出されませんでした。写真のページでは、この推定は意味を持ちません。'
        const base = `${d.pagesAnalysees}ページでの推定：最小の比率は ${ratio(d.ratioMinimal, 'ja')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}で、基準の${seuil('ja')}を上回っています。`
        return `${base}で、基準の${seuil('ja')}を下回っています（ページ：${listePages(d.pagesSousLeSeuil, 'ほか')}）。`
      },
      pdfua: (d) =>
        d.part
          ? `ファイルはPDF/UA識別子（パート${d.part}）を宣言しています。これは宣言にすぎず、ここでは検証していません。`
          : 'ファイルはPDF/UA識別子を宣言していません。識別子があっても何の証明にもならず、ないことも何の証明にもなりません。',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return '未確認：ドキュメントの権限を読み取れませんでした。'
        if (d.extractionAccessibilite === false) return 'ドキュメントの制限により、アクセシビリティ目的でのテキスト抽出が禁止されています。一部の支援技術は、読み上げを拒否します。'
        if (d.chiffre) return 'ドキュメントは暗号化されていますが、制限により、アクセシビリティ目的でのテキスト抽出は許可されています。'
        return '支援技術がコンテンツを読み取ることを妨げる制限は、ありません。'
      },
    },
    fixLabel: '修正に使うツール：',
    limitesTitre: 'この検査で確認しないこと',
    limites: [
      'PDF/UA（ISO 14289-1）への完全な適合。確認するのは、上記の項目だけです。',
      '実際の読む順序。構造があっても、順序が乱れていることがあります。',
      'タグ付きの表やリスト、その見出しやセル。',
      '代替テキストの質。あるかどうかを数えるだけで、適切かどうかは見ません。',
    ],
    telecharger: 'レポートをダウンロード',
    nomRapport: 'accessibility-report',
    rapportTitre: 'アクセシビリティ検査 — VELLUM',
    rapportFichier: (nom, pages) => `ファイル：${nom}（${pages}ページ）`,
    rapportDate: (date) => `検査日：${date}`,
    rapportLocal: 'ブラウザー上で実行した解析です。ドキュメントはどこにも送信されていません。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'Нічого не змінюється: ця перевірка лише читає документ.',
    busy: 'Перевірка документа…',
    fileInfo: (pages, taille) => `${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')} · ${taille}`,
    errorOpen: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    chiffre:
      'Цей PDF зашифровано: його структура залишається нечитабельною, доки він захищений, а відповідні пункти позначаються як «не перевірено», а не оголошуються відповідними.',
    etats: {
      conforme: 'Відповідає',
      'a-ameliorer': 'До покращення',
      bloquant: 'Блокувальний',
      'non-verifie': 'Не перевірено',
    },
    resume: (r) =>
      `Відповідних пунктів: ${r.conforme}, до покращення: ${r['a-ameliorer']}, блокувальних: ${r.bloquant}, неперевірених: ${r['non-verifie']}.`,
    titres: {
      titre: 'Заголовок документа',
      langue: 'Оголошена мова',
      texte: 'Справжній текст чи зображення скану',
      balisage: 'Документ із тегами',
      alternatives: 'Зображення з альтернативним текстом',
      titres: 'Заголовки за ієрархією',
      signets: 'Закладки',
      formulaire: 'Поля форм',
      contraste: 'Контраст (оцінка)',
      pdfua: 'Ідентифікатор PDF/UA',
      permissions: 'Обмеження доступу до вмісту',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Не перевірено: шифрування не дозволяє прочитати відомості про документ.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'У документа немає жодного заголовка. Програма екранного читання оголосить імʼя файлу, яке рідко про щось говорить.'
        return d.afficherLeTitre
          ? `Заголовок «${titre}» є, і документ просить його показувати.`
          : `Заголовок «${titre}» є, але документ не просить його показувати: переглядач усе одно покаже імʼя файлу.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Не перевірено: шифрування не дозволяє прочитати каталог документа.'
        if (!d.code) return 'Мову не оголошено: мовний синтез прочитає текст зі стандартною вимовою програми.'
        if (!d.valide) return `Оголошена мова («${d.code}») не є дійсним мовним тегом.`
        return `Оголошена мова: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Не перевірено: не вдалося прочитати текст документа.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Справжній текст містять усі сторінки (${d.pages}).`
        return `Сторінок, що містять лише зображення скану: ${n} (сторінки ${listePages(d.pagesImageSeule, 'та наступні')}): програма екранного читання не знаходить на них нічого для читання.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Не перевірено: шифрування не дозволяє прочитати структуру документа.'
        if (d.marked && d.structTreeRoot) return 'Документ має теги й дерево структури.'
        return 'Документ не має тегів: програма екранного читання не має структури, за якою йти, і мусить вгадувати порядок читання. VellumPDF не може додати ці теги: це робиться в програмі, що створила документ.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Не можна перевірити: без дерева структури жодне зображення не повʼязане з альтернативним текстом.'
        if (d.figures === 0) return 'У структурі немає жодного зображення, позначеного як рисунок.'
        if (d.sansAlt > 0) return `Зображень без альтернативного тексту: ${d.sansAlt} із ${d.figures}.`
        return `Усі позначені зображення (${d.figures}) мають альтернативний текст.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Не можна перевірити: без дерева структури жоден заголовок не можна знайти.'
        if (d.total === 0) return 'У структурі немає жодного заголовка за ієрархією: документ проходиться як один блок.'
        return `Заголовків в ієрархії: ${d.total}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Не перевірено: шифрування не дозволяє прочитати закладки.'
        if (d.signets > 0) return `Закладок: ${d.signets}; сторінок: ${d.pages}.`
        if (d.attendu) return `Сторінок: ${d.pages}, і жодної закладки: навігація клавіатурою стає виснажливою.`
        return `Короткий документ (сторінок: ${d.pages}): закладки не обовʼязкові.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Не перевірено: шифрування не дозволяє прочитати форму.'
        if (d.champs === 0) return 'Полів форм немає.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `Полів без підказки: ${sans} із ${d.champs}: програмі екранного читання нічого оголошувати. Це виправляється в застосунку, що створив форму: VellumPDF її не пише.`
        return `Усі поля (${d.champs}) мають підказку.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Не перевірено: оцінка потребує відтворення сторінок, чого це середовище не дозволяє.'
        if (d.pagesAnalysees === 0) return 'Не перевірено: домінівного кольору тла не виявлено; на фотографічних сторінках ця оцінка не мала б сенсу.'
        const base = `Оцінка (проаналізовано сторінок: ${d.pagesAnalysees}): найменше співвідношення становить ${ratio(d.ratioMinimal, 'uk')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, вище порогу ${seuil('uk')}.`
        return `${base}, нижче порогу ${seuil('uk')} (сторінки ${listePages(d.pagesSousLeSeuil, 'та наступні')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Файл оголошує ідентифікатор PDF/UA, частина ${d.part}. Це лише декларація: тут її не перевірено.`
          : 'Файл не оголошує жодного ідентифікатора PDF/UA. Його наявність нічого б не довела, а відсутність теж.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Не перевірено: не вдалося прочитати дозволи документа.'
        if (d.extractionAccessibilite === false) return 'Обмеження документа забороняють витягнення тексту для потреб доступності: деякі допоміжні технології відмовляться його читати.'
        if (d.chiffre) return 'Документ зашифровано, але його обмеження дозволяють витягнення тексту для потреб доступності.'
        return 'Жодне обмеження не заважає допоміжній технології читати вміст.'
      },
    },
    fixLabel: 'Виправити за допомогою',
    limitesTitre: 'Чого ця перевірка не перевіряє',
    limites: [
      'повну відповідність PDF/UA (ISO 14289-1): контролюються лише наведені вище пункти;',
      'справжній порядок читання: структура може існувати й бути невпорядкованою;',
      'таблиці та списки з тегами, їхні заголовки й комірки;',
      'якість альтернативних текстів: враховується їхня наявність, а ніколи не доречність.',
    ],
    telecharger: 'Завантажити звіт',
    nomRapport: 'zvit-dostupnosti',
    rapportTitre: 'ПЕРЕВІРКА ДОСТУПНОСТІ — VELLUM',
    rapportFichier: (nom, pages) => `Файл: ${nom} (сторінок: ${pages})`,
    rapportDate: (date) => `Перевірка від ${date}`,
    rapportLocal: 'Аналіз виконано в браузері: документ нікуди не надсилався.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 끌어다 놓으세요',
    dropHint: '아무것도 수정되지 않습니다. 이 검사는 문서를 읽기만 합니다.',
    busy: '문서를 검사하는 중…',
    fileInfo: (pages, taille) => `${pages}페이지 · ${taille}`,
    errorOpen: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    chiffre:
      '이 PDF는 암호화되어 있습니다. 보호되어 있는 동안에는 구조를 읽을 수 없으며, 해당 항목은 적합하다고 판정하지 않고 「미확인」으로 표시됩니다.',
    etats: {
      conforme: '적합',
      'a-ameliorer': '개선 필요',
      bloquant: '차단',
      'non-verifie': '미확인',
    },
    resume: (r) =>
      `적합 ${r.conforme}개, 개선 필요 ${r['a-ameliorer']}개, 차단 ${r.bloquant}개, 미확인 ${r['non-verifie']}개입니다.`,
    titres: {
      titre: '문서 제목',
      langue: '선언된 언어',
      texte: '실제 텍스트 또는 스캔 이미지',
      balisage: '태그가 지정된 문서',
      alternatives: '대체 텍스트가 있는 이미지',
      titres: '계층 구조의 제목',
      signets: '책갈피',
      formulaire: '양식 필드',
      contraste: '대비(추정)',
      pdfua: 'PDF/UA 식별자',
      permissions: '콘텐츠 접근 제한',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return '미확인: 암호화 때문에 문서 정보를 읽을 수 없습니다.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return '문서에 제목이 없습니다. 화면 낭독기는 파일 이름을 읽어 주는데, 파일 이름은 내용을 잘 알려 주지 못하는 경우가 많습니다.'
        return d.afficherLeTitre
          ? `제목 「${titre}」이(가) 있으며, 문서가 제목을 표시하도록 요청하고 있습니다.`
          : `제목 「${titre}」이(가) 있지만, 문서가 제목을 표시하도록 요청하지 않습니다. 낭독기는 그래도 파일 이름을 표시합니다.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return '미확인: 암호화 때문에 문서 카탈로그를 읽을 수 없습니다.'
        if (!d.code) return '선언된 언어가 없습니다. 음성 합성은 낭독기의 기본 발음으로 텍스트를 읽습니다.'
        if (!d.valide) return `선언된 언어(「${d.code}」)는 올바른 언어 태그가 아닙니다.`
        return `선언된 언어: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return '미확인: 문서의 텍스트를 읽을 수 없었습니다.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `${d.pages}페이지 모두에 실제 텍스트가 들어 있습니다.`
        return `${n}페이지가 스캔 이미지로만 되어 있습니다(${listePages(d.pagesImageSeule, '외')}페이지). 화면 낭독기는 이 페이지에서 읽을 내용을 찾을 수 없습니다.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return '미확인: 암호화 때문에 문서 구조를 읽을 수 없습니다.'
        if (d.marked && d.structTreeRoot) return '문서에 태그가 지정되어 있으며 구조 트리가 있습니다.'
        return '문서에 태그가 지정되어 있지 않습니다. 화면 낭독기가 따라갈 구조가 없어 읽는 순서를 추측해야 합니다. VellumPDF는 이 태그를 추가할 수 없습니다. 문서를 만든 프로그램에서 해야 하는 작업입니다.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return '확인할 수 없음: 구조 트리가 없어 어떤 이미지도 대체 텍스트와 연결되어 있지 않습니다.'
        if (d.figures === 0) return '구조에서 그림으로 태그가 지정된 이미지가 없습니다.'
        if (d.sansAlt > 0) return `이미지 ${d.figures}개 중 ${d.sansAlt}개에 대체 텍스트가 없습니다.`
        return `태그가 지정된 이미지 ${d.figures}개 모두에 대체 텍스트가 있습니다.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return '확인할 수 없음: 구조 트리가 없어 제목을 찾을 수 없습니다.'
        if (d.total === 0) return '구조에 계층 구조의 제목이 없습니다. 문서가 하나의 덩어리로 탐색됩니다.'
        return `계층 구조의 제목 ${d.total}개: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return '미확인: 암호화 때문에 책갈피를 읽을 수 없습니다.'
        if (d.signets > 0) return `${d.pages}페이지에 책갈피 ${d.signets}개가 있습니다.`
        if (d.attendu) return `${d.pages}페이지인데 책갈피가 하나도 없습니다. 키보드로 이동하기가 번거롭습니다.`
        return `짧은 문서(${d.pages}페이지)입니다. 책갈피가 꼭 필요하지는 않습니다.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return '미확인: 암호화 때문에 양식을 읽을 수 없습니다.'
        if (d.champs === 0) return '양식 필드가 없습니다.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `필드 ${d.champs}개 중 ${sans}개에 툴팁이 없습니다. 화면 낭독기가 안내할 내용이 없습니다. 양식을 만든 응용 프로그램에서 고쳐야 하며, VellumPDF는 이를 작성하지 않습니다.`
        return `필드 ${d.champs}개 모두에 툴팁이 있습니다.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return '미확인: 추정하려면 페이지를 그려야 하는데 이 환경에서는 할 수 없습니다.'
        if (d.pagesAnalysees === 0) return '미확인: 주된 배경색이 감지되지 않았습니다. 사진 페이지에서는 이 추정이 의미가 없습니다.'
        const base = `${d.pagesAnalysees}페이지에 대한 추정: 가장 낮은 비율은 ${ratio(d.ratioMinimal, 'en')}입니다`
        if (d.pagesSousLeSeuil.length === 0) return `${base}. 기준값 ${seuil('en')}보다 높습니다.`
        return `${base}. 기준값 ${seuil('en')}보다 낮습니다(${listePages(d.pagesSousLeSeuil, '외')}페이지).`
      },
      pdfua: (d) =>
        d.part
          ? `파일이 PDF/UA 식별자(파트 ${d.part})를 선언하고 있습니다. 이는 선언일 뿐이며 여기서 검증한 것은 아닙니다.`
          : '파일이 PDF/UA 식별자를 선언하지 않았습니다. 식별자가 있다고 해서 아무것도 증명되지 않으며, 없다고 해서 마찬가지입니다.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return '미확인: 문서의 권한을 읽을 수 없었습니다.'
        if (d.extractionAccessibilite === false) return '문서의 제한 사항이 접근성을 위한 텍스트 추출을 금지합니다. 일부 보조 기술은 이 문서 읽기를 거부합니다.'
        if (d.chiffre) return '문서가 암호화되어 있지만, 제한 사항은 접근성을 위한 텍스트 추출을 허용합니다.'
        return '보조 기술이 콘텐츠를 읽는 것을 막는 제한 사항이 없습니다.'
      },
    },
    fixLabel: '수정 도구:',
    limitesTitre: '이 검사가 확인하지 않는 것',
    limites: [
      'PDF/UA(ISO 14289-1) 완전 준수 여부: 위의 항목만 점검합니다.',
      '실제 읽기 순서: 구조가 있어도 순서가 뒤섞여 있을 수 있습니다.',
      '태그가 지정된 표와 목록, 그 제목 셀과 데이터 셀',
      '대체 텍스트의 품질: 대체 텍스트가 있는지만 확인하며 적절한지는 판단하지 않습니다.',
    ],
    telecharger: '보고서 내려받기',
    nomRapport: '접근성-보고서',
    rapportTitre: '접근성 검사 — VELLUM',
    rapportFichier: (nom, pages) => `파일: ${nom} (${pages}페이지)`,
    rapportDate: (date) => `검사일: ${date}`,
    rapportLocal: '분석은 브라우저에서 이루어졌으며, 문서는 어디에도 전송되지 않았습니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'Ничего не изменяется: эта проверка лишь читает документ.',
    busy: 'Проверка документа…',
    fileInfo: (pages, taille) => `${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')} · ${taille}`,
    errorOpen: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    chiffre:
      'Этот PDF зашифрован: его структура остаётся нечитаемой, пока он защищён, поэтому соответствующие пункты помечены как «не проверено», а не объявлены соответствующими.',
    etats: {
      conforme: 'Соответствует',
      'a-ameliorer': 'Нужно улучшить',
      bloquant: 'Блокирующая проблема',
      'non-verifie': 'Не проверено',
    },
    resume: (r) =>
      `Пунктов, которые соответствуют: ${r.conforme}; нужно улучшить: ${r['a-ameliorer']}; блокирующих проблем: ${r.bloquant}; не проверено: ${r['non-verifie']}.`,
    titres: {
      titre: 'Название документа',
      langue: 'Указанный язык',
      texte: 'Настоящий текст или отсканированное изображение',
      balisage: 'Размеченный документ',
      alternatives: 'Изображения с альтернативным текстом',
      titres: 'Иерархия заголовков',
      signets: 'Закладки',
      formulaire: 'Поля формы',
      contraste: 'Контраст (оценка)',
      pdfua: 'Идентификатор PDF/UA',
      permissions: 'Ограничения доступа к содержимому',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Не проверено: шифрование не позволяет прочитать сведения о документе.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'У документа нет названия. Программа чтения с экрана объявит имя файла, которое редко что-то говорит.'
        return d.afficherLeTitre
          ? `Название «${titre}» есть, и документ требует его показывать.`
          : `Название «${titre}» есть, но документ не требует его показывать: программа просмотра всё равно покажет имя файла.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Не проверено: шифрование не позволяет прочитать каталог документа.'
        if (!d.code) return 'Язык не указан: синтезатор речи будет читать текст с произношением по умолчанию.'
        if (!d.valide) return `Указанный язык («${d.code}») не является допустимым языковым тегом.`
        return `Указанный язык: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Не проверено: не удалось прочитать текст документа.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Страниц с настоящим текстом: ${d.pages}.`
        return `Страниц, на которых только изображение скана: ${n} (${listePages(d.pagesImageSeule, 'и далее')}): программа чтения с экрана ничего на них не найдёт.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Не проверено: шифрование не позволяет прочитать структуру документа.'
        if (d.marked && d.structTreeRoot) return 'Документ размечен и содержит дерево структуры.'
        return 'Документ не размечен: у программы чтения с экрана нет структуры, которой можно следовать, и ей приходится угадывать порядок чтения. VellumPDF не умеет добавлять такую разметку — это делается в программе, создавшей документ.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Проверить невозможно: без дерева структуры ни одно изображение не связано с альтернативным текстом.'
        if (d.figures === 0) return 'В структуре нет ни одного изображения, помеченного как рисунок.'
        if (d.sansAlt > 0) return `Изображений без альтернативного текста: ${d.sansAlt} из ${d.figures}.`
        return `У всех размеченных изображений (${d.figures}) есть альтернативный текст.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Проверить невозможно: без дерева структуры ни один заголовок не найти.'
        if (d.total === 0) return 'В структуре нет иерархии заголовков: документ воспринимается как один сплошной блок.'
        return `Заголовков в иерархии: ${d.total}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Не проверено: шифрование не позволяет прочитать закладки.'
        if (d.signets > 0) return `Закладок: ${d.signets} на ${d.pages} ${formaRu(d.pages, 'страницу', 'страницы', 'страниц')}.`
        if (d.attendu) return `${d.pages} ${formaRu(d.pages, 'страница', 'страницы', 'страниц')} без единой закладки: навигация с клавиатуры становится утомительной.`
        return `Короткий документ (${d.pages} ${formaRu(d.pages, 'страница', 'страницы', 'страниц')}): закладки не обязательны.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Не проверено: шифрование не позволяет прочитать форму.'
        if (d.champs === 0) return 'Полей формы нет.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `Полей без подсказки: ${sans} из ${d.champs}: программе чтения с экрана нечего объявлять. Это исправляется в приложении, создавшем форму, — VellumPDF этого не записывает.`
        return `У всех полей (${d.champs}) есть подсказка.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Не проверено: для оценки нужно отрисовать страницы, а эта среда этого не позволяет.'
        if (d.pagesAnalysees === 0) return 'Не проверено: преобладающий цвет фона не выделился — на фотографических страницах эта оценка была бы бессмысленной.'
        const base = `Оценка по ${d.pagesAnalysees} ${formaRu(d.pagesAnalysees, 'странице', 'страницам', 'страницам')}: самое низкое отношение — ${ratio(d.ratioMinimal, 'ru')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, выше порога ${seuil('ru')}.`
        return `${base}, ниже порога ${seuil('ru')} (${formaRu(d.pagesSousLeSeuil.length, 'страница', 'страницы', 'страницы')} ${listePages(d.pagesSousLeSeuil, 'и далее')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Файл объявляет идентификатор PDF/UA, часть ${d.part}. Это лишь заявление: здесь оно не проверялось.`
          : 'Файл не объявляет идентификатора PDF/UA. Его наличие ничего бы не доказало, как и отсутствие.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Не проверено: не удалось прочитать разрешения документа.'
        if (d.extractionAccessibilite === false) return 'Ограничения документа запрещают извлечение текста для целей доступности: некоторые вспомогательные технологии откажутся его читать.'
        if (d.chiffre) return 'Документ зашифрован, но его ограничения разрешают извлечение текста для целей доступности.'
        return 'Никакие ограничения не мешают вспомогательной технологии читать содержимое.'
      },
    },
    fixLabel: 'Исправить с помощью',
    limitesTitre: 'Чего эта проверка не проверяет',
    limites: [
      'полное соответствие PDF/UA (ISO 14289-1): проверяются только пункты выше;',
      'реальный порядок чтения: структура может существовать и быть в беспорядке;',
      'размеченные таблицы и списки, их заголовки и ячейки;',
      'удобочитаемость альтернативных текстов: учитывается их наличие, но не уместность.',
    ],
    telecharger: 'Скачать отчёт',
    nomRapport: 'otchet-o-dostupnosti',
    rapportTitre: 'ПРОВЕРКА ДОСТУПНОСТИ — VELLUM',
    rapportFichier: (nom, pages) => `Файл: ${nom} (${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')})`,
    rapportDate: (date) => `Проверка от ${date}`,
    rapportLocal: 'Анализ выполнен в браузере: документ никуда не отправлялся.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '不会做任何修改：此项检查只读取文档。',
    busy: '正在检查文档…',
    fileInfo: (pages, taille) => `${pages} 页 · ${taille}`,
    errorOpen: '无法读取此 PDF。请确认它是有效的文件。',
    chiffre:
      '此 PDF 已加密：只要受保护，其结构就无法读取，相应的检查项会标为“未验证”，而不会被判定为合规。',
    etats: {
      conforme: '合规',
      'a-ameliorer': '有待改进',
      bloquant: '严重问题',
      'non-verifie': '未验证',
    },
    resume: (r) =>
      `${r.conforme} 项合规，${r['a-ameliorer']} 项有待改进，${r.bloquant} 项严重问题，${r['non-verifie']} 项未验证。`,
    titres: {
      titre: '文档标题',
      langue: '声明的语言',
      texte: '真实文字还是扫描图像',
      balisage: '带标签的文档',
      alternatives: '带替代文字的图片',
      titres: '分级标题',
      signets: '书签',
      formulaire: '表单字段',
      contraste: '对比度（估算）',
      pdfua: 'PDF/UA 标识',
      permissions: '内容访问限制',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return '未验证：加密使得无法读取文档的信息。'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return '文档没有任何标题。屏幕阅读器会朗读文件名，而文件名往往意义不大。'
        return d.afficherLeTitre
          ? `已有标题“${titre}”，且文档要求显示该标题。`
          : `已有标题“${titre}”，但文档没有要求显示它：阅读器仍会显示文件名。`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return '未验证：加密使得无法读取文档的目录。'
        if (!d.code) return '没有声明任何语言：语音合成会按阅读器的默认发音朗读文字。'
        if (!d.valide) return `声明的语言（“${d.code}”）不是有效的语言标签。`
        return `声明的语言：${d.code}。`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return '未验证：无法读取文档中的文字。'
        const n = d.pagesImageSeule.length
        if (n === 0) return `全部 ${d.pages} 页都包含真实文字。`
        return `有 ${n} 页只包含扫描图像（第 ${listePages(d.pagesImageSeule, '等')} 页）：屏幕阅读器在这些页面上读不到任何内容。`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return '未验证：加密使得无法读取文档的结构。'
        if (d.marked && d.structTreeRoot) return '文档带有标签，并包含结构树。'
        return '文档没有标签：屏幕阅读器没有可遵循的结构，只能自行猜测阅读顺序。VellumPDF 无法添加这些标签——需要在生成该文档的软件中完成。'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return '无法验证：没有结构树，就没有任何图片关联到替代文字。'
        if (d.figures === 0) return '结构中没有任何被标记为图形的图片。'
        if (d.sansAlt > 0) return `${d.figures} 张图片中有 ${d.sansAlt} 张没有替代文字。`
        return `已标记的 ${d.figures} 张图片都带有替代文字。`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return '无法验证：没有结构树，就无法识别任何标题。'
        if (d.total === 0) return '结构中没有任何分级标题：文档只能整块地浏览。'
        return `${d.total} 个分级标题：${detailTitres(d.parNiveau)}。`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return '未验证：加密使得无法读取书签。'
        if (d.signets > 0) return `${d.pages} 页中有 ${d.signets} 个书签。`
        if (d.attendu) return `${d.pages} 页却没有任何书签：用键盘浏览会变得很费力。`
        return `文档较短（${d.pages} 页）：书签并非必需。`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return '未验证：加密使得无法读取表单。'
        if (d.champs === 0) return '没有表单字段。'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${d.champs} 个字段中有 ${sans} 个没有提示文字：屏幕阅读器没有内容可朗读。这需要在创建该表单的应用程序中修正——VellumPDF 不会写入提示文字。`
        return `全部 ${d.champs} 个字段都带有提示文字。`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return '未验证：估算需要绘制页面，而当前环境无法做到。'
        if (d.pagesAnalysees === 0) return '未验证：没有得出占主导的底色——对于照片类页面，这项估算没有意义。'
        const base = `基于 ${d.pagesAnalysees} 页的估算：最低对比度为 ${ratio(d.ratioMinimal, 'zh')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}，高于 ${seuil('zh')} 的阈值。`
        return `${base}，低于 ${seuil('zh')} 的阈值（第 ${listePages(d.pagesSousLeSeuil, '等')} 页）。`
      },
      pdfua: (d) =>
        d.part
          ? `文件声明了 PDF/UA 标识，第 ${d.part} 部分。这只是一项声明：此处并未对其进行验证。`
          : '文件没有声明任何 PDF/UA 标识。有这个标识说明不了什么，没有也同样说明不了什么。',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return '未验证：无法读取文档的权限。'
        if (d.extractionAccessibilite === false) return '文档的限制禁止出于无障碍目的提取文字：某些辅助技术将无法读取它。'
        if (d.chiffre) return '文档已加密，但其限制允许出于无障碍目的提取文字。'
        return '没有任何限制会妨碍辅助技术读取内容。'
      },
    },
    fixLabel: '使用以下工具修正',
    limitesTitre: '此项检查不会验证的内容',
    limites: [
      '完整的 PDF/UA 合规性（ISO 14289-1）：只检查上面列出的各项；',
      '真实的阅读顺序：结构可能存在，但顺序是混乱的；',
      '带标签的表格和列表，及其表头和单元格；',
      '替代文字是否易读：只统计它们是否存在，从不评判其是否恰当。',
    ],
    telecharger: '下载报告',
    nomRapport: 'rapport-accessibilite',
    rapportTitre: '无障碍检查——VELLUM',
    rapportFichier: (nom, pages) => `文件：${nom}（${pages} 页）`,
    rapportDate: (date) => `检查日期：${date}`,
    rapportLocal: '分析在浏览器中完成：文档没有被发送到任何地方。',
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropHint: 'Nic nie jest zmieniane: ta kontrola tylko odczytuje dokument.',
    busy: 'Sprawdzanie dokumentu…',
    fileInfo: (pages, taille) => `${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'} · ${taille}`,
    errorOpen: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    chiffre:
      'Ten plik PDF jest zaszyfrowany: jego struktura pozostaje nieczytelna, dopóki jest zabezpieczony, a odpowiadające punkty są oznaczone jako „niezweryfikowane” zamiast uznane za zgodne.',
    etats: {
      conforme: 'Zgodne',
      'a-ameliorer': 'Do poprawy',
      bloquant: 'Blokujące',
      'non-verifie': 'Niezweryfikowane',
    },
    resume: (r) =>
      `${r.conforme} ${r.conforme === 1 ? 'punkt zgodny' : r.conforme % 10 >= 2 && r.conforme % 10 <= 4 && !(r.conforme % 100 >= 12 && r.conforme % 100 <= 14) ? 'punkty zgodne' : 'punktów zgodnych'}, ${r['a-ameliorer']} do poprawy, ${r.bloquant} ${r.bloquant === 1 ? 'blokujący' : r.bloquant % 10 >= 2 && r.bloquant % 10 <= 4 && !(r.bloquant % 100 >= 12 && r.bloquant % 100 <= 14) ? 'blokujące' : 'blokujących'}, ${r['non-verifie']} ${r['non-verifie'] === 1 ? 'niezweryfikowany' : r['non-verifie'] % 10 >= 2 && r['non-verifie'] % 10 <= 4 && !(r['non-verifie'] % 100 >= 12 && r['non-verifie'] % 100 <= 14) ? 'niezweryfikowane' : 'niezweryfikowanych'}.`,
    titres: {
      titre: 'Tytuł dokumentu',
      langue: 'Zadeklarowany język',
      texte: 'Prawdziwy tekst czy zeskanowany obraz',
      balisage: 'Dokument otagowany',
      alternatives: 'Obrazy z tekstem alternatywnym',
      titres: 'Nagłówki w hierarchii',
      signets: 'Zakładki',
      formulaire: 'Pola formularza',
      contraste: 'Kontrast (szacunek)',
      pdfua: 'Identyfikator PDF/UA',
      permissions: 'Ograniczenia dostępu do treści',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Niezweryfikowane: szyfrowanie uniemożliwia odczyt informacji o dokumencie.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Dokument nie ma żadnego tytułu. Czytnik ekranu ogłosi nazwę pliku, która rzadko mówi wiele.'
        return d.afficherLeTitre
          ? `Tytuł „${titre}” obecny, a dokument prosi o jego wyświetlenie.`
          : `Tytuł „${titre}” obecny, ale dokument nie prosi o jego wyświetlenie: czytnik i tak pokaże nazwę pliku.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Niezweryfikowane: szyfrowanie uniemożliwia odczyt katalogu dokumentu.'
        if (!d.code) return 'Nie zadeklarowano żadnego języka: synteza mowy odczyta tekst z domyślną wymową czytnika.'
        if (!d.valide) return `Zadeklarowany język („${d.code}”) nie jest prawidłowym znacznikiem języka.`
        return `Zadeklarowany język: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Niezweryfikowane: nie udało się odczytać tekstu dokumentu.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `${d.pages} ${d.pages === 1 ? 'strona zawiera' : d.pages % 10 >= 2 && d.pages % 10 <= 4 && !(d.pages % 100 >= 12 && d.pages % 100 <= 14) ? 'strony zawierają' : 'stron zawiera'} prawdziwy tekst.`
        return `${n} ${n === 1 ? 'strona zawiera' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony zawierają' : 'stron zawiera'} tylko obraz skanu (${n === 1 ? 'strona' : 'strony'} ${listePages(d.pagesImageSeule, 'i kolejne')}): czytnik ekranu nie znajduje tam nic do odczytania.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Niezweryfikowane: szyfrowanie uniemożliwia odczyt struktury dokumentu.'
        if (d.marked && d.structTreeRoot) return 'Dokument jest otagowany i ma drzewo struktury.'
        return 'Dokument nie jest otagowany: czytnik ekranu nie ma żadnej struktury do naśladowania i musi zgadywać kolejność czytania. VellumPDF nie może dodać tych tagów — robi się to w programie, który stworzył dokument.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Niemożliwe do zweryfikowania: bez drzewa struktury żaden obraz nie jest powiązany z tekstem alternatywnym.'
        if (d.figures === 0) return 'Żaden obraz nie jest otagowany jako figura w strukturze.'
        if (d.sansAlt > 0) return `${d.sansAlt} ${d.sansAlt === 1 ? 'obraz' : d.sansAlt % 10 >= 2 && d.sansAlt % 10 <= 4 && !(d.sansAlt % 100 >= 12 && d.sansAlt % 100 <= 14) ? 'obrazy' : 'obrazów'} z ${d.figures} bez tekstu alternatywnego.`
        return `${d.figures} ${d.figures === 1 ? 'otagowany obraz ma' : 'otagowane obrazy mają'} tekst alternatywny.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Niemożliwe do zweryfikowania: bez drzewa struktury nie można zlokalizować żadnego nagłówka.'
        if (d.total === 0) return 'Brak nagłówków w hierarchii struktury: dokument jest przemierzany jako jeden blok.'
        return `${d.total} ${d.total === 1 ? 'nagłówek w hierarchii' : d.total % 10 >= 2 && d.total % 10 <= 4 && !(d.total % 100 >= 12 && d.total % 100 <= 14) ? 'nagłówki w hierarchii' : 'nagłówków w hierarchii'}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Niezweryfikowane: szyfrowanie uniemożliwia odczyt zakładek.'
        if (d.signets > 0) return `${d.signets} ${d.signets === 1 ? 'zakładka' : d.signets % 10 >= 2 && d.signets % 10 <= 4 && !(d.signets % 100 >= 12 && d.signets % 100 <= 14) ? 'zakładki' : 'zakładek'} na ${d.pages} stron.`
        if (d.attendu) return `${d.pages} stron bez żadnej zakładki: nawigacja z klawiatury staje się uciążliwa.`
        return `Krótki dokument (${d.pages} ${d.pages === 1 ? 'strona' : d.pages % 10 >= 2 && d.pages % 10 <= 4 && !(d.pages % 100 >= 12 && d.pages % 100 <= 14) ? 'strony' : 'stron'}): zakładki nie są niezbędne.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Niezweryfikowane: szyfrowanie uniemożliwia odczyt formularza.'
        if (d.champs === 0) return 'Brak pól formularza.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} ${sans === 1 ? 'pole' : sans % 10 >= 2 && sans % 10 <= 4 && !(sans % 100 >= 12 && sans % 100 <= 14) ? 'pola' : 'pól'} z ${d.champs} bez podpowiedzi: czytnik ekranu nie ma nic do ogłoszenia. Poprawia się to w aplikacji, która stworzyła formularz — VellumPDF go nie zapisuje.`
        return `Wszystkie ${d.champs} pola mają podpowiedź.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Niezweryfikowane: szacunek wymaga wyrenderowania stron, na co to środowisko nie pozwala.'
        if (d.pagesAnalysees === 0) return 'Niezweryfikowane: nie wykryto żadnego dominującego koloru tła — na stronach fotograficznych ten szacunek nie miałby sensu.'
        const base = `Szacunek dla ${d.pagesAnalysees} ${d.pagesAnalysees === 1 ? 'strony' : 'stron'}: najniższy stosunek wynosi ${ratio(d.ratioMinimal, 'pl')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, powyżej progu ${seuil('pl')}.`
        return `${base}, poniżej progu ${seuil('pl')} (${d.pagesSousLeSeuil.length === 1 ? 'strona' : 'strony'} ${listePages(d.pagesSousLeSeuil, 'i kolejne')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Plik deklaruje identyfikator PDF/UA, część ${d.part}. To tylko deklaracja: nie została tu zweryfikowana.`
          : 'Plik nie deklaruje żadnego identyfikatora PDF/UA. Jego obecność niczego by nie dowodziła, a brak też nie.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Niezweryfikowane: nie udało się odczytać uprawnień dokumentu.'
        if (d.extractionAccessibilite === false) return 'Ograniczenia dokumentu zabraniają wyodrębniania tekstu do celów dostępności: niektóre technologie wspomagające odmówią jego odczytania.'
        if (d.chiffre) return 'Dokument jest zaszyfrowany, ale jego ograniczenia pozwalają na wyodrębnianie tekstu do celów dostępności.'
        return 'Żadne ograniczenie nie uniemożliwia technologii wspomagającej odczytania treści.'
      },
    },
    fixLabel: 'Napraw za pomocą',
    limitesTitre: 'Czego ta kontrola nie sprawdza',
    limites: [
      'pełnej zgodności z PDF/UA (ISO 14289-1): kontrolowane są tylko powyższe punkty;',
      'rzeczywistej kolejności czytania: struktura może istnieć i być nieuporządkowana;',
      'otagowanych tabel i list, ich nagłówków i komórek;',
      'jakości tekstów alternatywnych: liczy się ich obecność, nigdy trafność.',
    ],
    telecharger: 'Pobierz raport',
    nomRapport: 'raport-dostepnosci',
    rapportTitre: 'KONTROLA DOSTĘPNOŚCI — VELLUM',
    rapportFichier: (nom, pages) => `Plik: ${nom} (${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'})`,
    rapportDate: (date) => `Kontrola z ${date}`,
    rapportLocal: 'Analiza wykonana w przeglądarce: dokument nie został nigdzie wysłany.',
  },
  tr: {
    dropLabel: 'PDF dosyanızı buraya bırakın',
    dropHint: 'Hiçbir şey değiştirilmez: bu kontrol yalnızca belgeyi okur.',
    busy: 'Belge kontrol ediliyor…',
    fileInfo: (pages, taille) => `${pages} sayfa · ${taille}`,
    errorOpen: 'Bu PDF okunamıyor. Geçerli bir dosya olduğundan emin olun.',
    chiffre:
      'Bu PDF şifrelenmiş: korumalı olduğu sürece yapısı okunamaz durumda kalır ve buna karşılık gelen maddeler “uygun” yerine “denetlenmedi” olarak işaretlenir.',
    etats: {
      conforme: 'Uygun',
      'a-ameliorer': 'İyileştirilmeli',
      bloquant: 'Engelleyici',
      'non-verifie': 'Denetlenmedi',
    },
    resume: (r) =>
      `${r.conforme} uygun madde, ${r['a-ameliorer']} iyileştirilmeli, ${r.bloquant} engelleyici, ${r['non-verifie']} denetlenmedi.`,
    titres: {
      titre: 'Belge başlığı',
      langue: 'Belirtilen dil',
      texte: 'Gerçek metin veya taranmış görüntü',
      balisage: 'Etiketlenmiş belge',
      alternatives: 'Alternatif metinli görseller',
      titres: 'Hiyerarşik başlıklar',
      signets: 'Yer imleri',
      formulaire: 'Form alanları',
      contraste: 'Kontrast (tahmini)',
      pdfua: 'PDF/UA tanımlayıcısı',
      permissions: 'İçeriğe erişim kısıtlamaları',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenmedi: şifreleme belge bilgilerinin okunmasını engelliyor.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Belgenin hiçbir başlığı yok. Ekran okuyucu, çoğu zaman pek bir şey ifade etmeyen dosya adını duyuracaktır.'
        return d.afficherLeTitre
          ? `“${titre}” başlığı var ve belge bunun gösterilmesini istiyor.`
          : `“${titre}” başlığı var, ama belge bunun gösterilmesini istemiyor: okuyucu yine de dosya adını gösterecektir.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenmedi: şifreleme belge kataloğunun okunmasını engelliyor.'
        if (!d.code) return 'Hiçbir dil belirtilmemiş: sesli okuma, metni okuyucunun varsayılan telaffuzuyla okuyacaktır.'
        if (!d.valide) return `Belirtilen dil (“${d.code}”) geçerli bir dil etiketi değil.`
        return `Belirtilen dil: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenmedi: belgenin metni okunamadı.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `${d.pages} sayfanın tamamı gerçek metin içeriyor.`
        return `${n} sayfa yalnızca bir taramanın görüntüsünü içeriyor (sayfa ${listePages(d.pagesImageSeule, 've devamı')}): ekran okuyucu burada okuyacak hiçbir şey bulamaz.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenmedi: şifreleme belge yapısının okunmasını engelliyor.'
        if (d.marked && d.structTreeRoot) return 'Belge etiketlenmiş ve bir yapı ağacına sahip.'
        return 'Belge etiketlenmemiş: ekran okuyucunun izleyebileceği hiçbir yapı yok ve okuma sırasını tahmin etmesi gerekiyor. VellumPDF bu etiketleri ekleyemez — bu işlem belgeyi oluşturan yazılımda yapılır.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenemedi: yapı ağacı olmadan hiçbir görsel bir alternatif metne bağlanamaz.'
        if (d.figures === 0) return 'Yapıda figür olarak etiketlenmiş hiçbir görsel yok.'
        if (d.sansAlt > 0) return `${d.figures} görselden ${d.sansAlt} tanesinde alternatif metin yok.`
        return `Etiketlenmiş ${d.figures} görselin tamamında alternatif metin var.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenemedi: yapı ağacı olmadan hiçbir başlık bulunamaz.'
        if (d.total === 0) return 'Yapıda hiyerarşik başlık yok: belge tek bir blok halinde okunuyor.'
        return `${d.total} hiyerarşik başlık: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenmedi: şifreleme yer imlerinin okunmasını engelliyor.'
        if (d.signets > 0) return `${d.pages} sayfa için ${d.signets} yer imi.`
        if (d.attendu) return `${d.pages} sayfa ve hiç yer imi yok: klavyeyle gezinmek zahmetli hale geliyor.`
        return `Kısa belge (${d.pages} sayfa): yer imleri şart değil.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenmedi: şifreleme formun okunmasını engelliyor.'
        if (d.champs === 0) return 'Hiçbir form alanı yok.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${d.champs} alandan ${sans} tanesinde ipucu yok: ekran okuyucunun duyuracağı hiçbir şey yok. Bu, formu oluşturan uygulamada düzeltilir — VellumPDF bunu yazmaz.`
        return `${d.champs} alanın tamamında ipucu var.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Denetlenmedi: bu tahmin sayfaların çizilmesini gerektiriyor, bu ortam buna izin vermiyor.'
        if (d.pagesAnalysees === 0) return 'Denetlenmedi: baskın hiçbir arka plan rengi bulunamadı — fotoğraflı sayfalarda bu tahminin bir anlamı olmazdı.'
        const base = `${d.pagesAnalysees} sayfa üzerinde tahmin: en düşük oran ${ratio(d.ratioMinimal, 'tr')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, ${seuil('tr')} eşiğinin üzerinde.`
        return `${base}, ${seuil('tr')} eşiğinin altında (sayfa ${listePages(d.pagesSousLeSeuil, 've devamı')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Dosya, PDF/UA tanımlayıcısını (bölüm ${d.part}) belirtiyor. Bu yalnızca bir beyandır: burada doğrulanmamıştır.`
          : 'Dosya hiçbir PDF/UA tanımlayıcısı belirtmiyor. Bunun varlığı hiçbir şey kanıtlamazdı, yokluğu da kanıtlamaz.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Denetlenmedi: belgenin izinleri okunamadı.'
        if (d.extractionAccessibilite === false) return 'Belgenin kısıtlamaları, erişilebilirlik amacıyla metin çıkarmayı yasaklıyor: bazı yardımcı teknolojiler bunu okumayı reddedecektir.'
        if (d.chiffre) return 'Belge şifrelenmiş, ancak kısıtlamaları erişilebilirlik amacıyla metin çıkarmaya izin veriyor.'
        return 'Hiçbir kısıtlama, yardımcı bir teknolojinin içeriği okumasını engellemiyor.'
      },
    },
    fixLabel: 'Düzeltme aracı:',
    limitesTitre: 'Bu kontrolün denetlemediği noktalar',
    limites: [
      'PDF/UA tam uyumluluğu (ISO 14289-1): yalnızca yukarıdaki maddeler denetlenir;',
      'gerçek okuma sırası: bir yapı var olabilir ama düzensiz olabilir;',
      'etiketlenmiş tablolar ve listeler, bunların başlıkları ve hücreleri;',
      'alternatif metinlerin okunabilirliği: yalnızca varlıkları sayılır, hiçbir zaman uygunlukları.',
    ],
    telecharger: 'Raporu indirin',
    nomRapport: 'erisilebilirlik-raporu',
    rapportTitre: 'ERİŞİLEBİLİRLİK KONTROLÜ — VELLUM',
    rapportFichier: (nom, pages) => `Dosya: ${nom} (${pages} sayfa)`,
    rapportDate: (date) => `${date} tarihli kontrol`,
    rapportLocal: 'Analiz tarayıcıda yapıldı: belge hiçbir yere gönderilmedi.',
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    dropHint: 'Tidak ada yang diubah: pemeriksaan ini hanya membaca dokumen.',
    busy: 'Memeriksa dokumen…',
    fileInfo: (pages, taille) => `${pages} halaman · ${taille}`,
    errorOpen: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    chiffre:
      'PDF ini terenkripsi: strukturnya tetap tidak dapat dibaca selama dilindungi, dan poin terkait ditandai «tidak diperiksa» alih-alih dinyatakan sesuai.',
    etats: {
      conforme: 'Sesuai',
      'a-ameliorer': 'Perlu ditingkatkan',
      bloquant: 'Menghalangi',
      'non-verifie': 'Tidak diperiksa',
    },
    resume: (r) =>
      `${r.conforme} poin sesuai, ${r['a-ameliorer']} perlu ditingkatkan, ${r.bloquant} menghalangi, ${r['non-verifie']} tidak diperiksa.`,
    titres: {
      titre: 'Judul dokumen',
      langue: 'Bahasa yang tercantum',
      texte: 'Teks sungguhan atau gambar hasil pindai',
      balisage: 'Dokumen yang ditandai',
      alternatives: 'Gambar dengan teks pengganti',
      titres: 'Judul berjenjang',
      signets: 'Markah',
      formulaire: 'Kolom formulir',
      contraste: 'Kontras (perkiraan)',
      pdfua: 'Pengenal PDF/UA',
      permissions: 'Pembatasan akses isi',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak diperiksa: enkripsi mencegah pembacaan informasi dokumen.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Dokumen ini tidak memiliki judul apa pun. Pembaca layar akan mengumumkan nama berkas, yang jarang memberi banyak informasi.'
        return d.afficherLeTitre
          ? `Judul «${titre}» ada, dan dokumen meminta agar judul itu ditampilkan.`
          : `Judul «${titre}» ada, tetapi dokumen tidak meminta agar judul itu ditampilkan: pembaca tetap akan menampilkan nama berkas.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak diperiksa: enkripsi mencegah pembacaan katalog dokumen.'
        if (!d.code) return 'Tidak ada bahasa yang tercantum: sintesis suara akan membaca teks dengan pelafalan baku pembaca.'
        if (!d.valide) return `Bahasa yang tercantum («${d.code}») bukan kode bahasa yang valid.`
        return `Bahasa yang tercantum: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak diperiksa: teks dokumen tidak dapat dibaca.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Kesemua ${d.pages} halaman mengandung teks sungguhan.`
        return `${n} halaman hanya mengandung gambar hasil pindai (halaman ${listePages(d.pagesImageSeule, 'dan seterusnya')}): pembaca layar tidak menemukan apa pun untuk dibaca di sana.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak diperiksa: enkripsi mencegah pembacaan struktur dokumen.'
        if (d.marked && d.structTreeRoot) return 'Dokumen ini ditandai dan memiliki pohon struktur.'
        return 'Dokumen ini tidak ditandai: pembaca layar tidak memiliki struktur apa pun untuk diikuti dan harus menebak urutan bacanya. VellumPDF tidak dapat menambahkan penandaan ini — itu dilakukan di perangkat lunak yang membuat dokumen.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak dapat diperiksa: tanpa pohon struktur, tidak ada gambar yang terkait dengan teks pengganti.'
        if (d.figures === 0) return 'Tidak ada gambar yang ditandai sebagai figur dalam struktur.'
        if (d.sansAlt > 0) return `${d.sansAlt} gambar dari ${d.figures} tanpa teks pengganti.`
        return `Kesemua ${d.figures} gambar yang ditandai memiliki teks pengganti.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak dapat diperiksa: tanpa pohon struktur, tidak ada judul yang dapat ditemukan.'
        if (d.total === 0) return 'Tidak ada judul berjenjang dalam struktur: dokumen dibaca sebagai satu blok tunggal.'
        return `${d.total} judul berjenjang: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak diperiksa: enkripsi mencegah pembacaan markah.'
        if (d.signets > 0) return `${d.signets} markah untuk ${d.pages} halaman.`
        if (d.attendu) return `${d.pages} halaman tanpa markah sama sekali: navigasi dengan keyboard menjadi merepotkan.`
        return `Dokumen pendek (${d.pages} halaman): markah tidak mutlak diperlukan.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak diperiksa: enkripsi mencegah pembacaan formulir.'
        if (d.champs === 0) return 'Tidak ada kolom formulir.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} kolom dari ${d.champs} tanpa keterangan alat: pembaca layar tidak memiliki apa pun untuk diumumkan. Ini diperbaiki di aplikasi yang membuat formulir — VellumPDF tidak menuliskannya.`
        return `Kesemua ${d.champs} kolom memiliki keterangan alat.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Tidak diperiksa: perkiraan ini memerlukan penggambaran halaman, yang tidak diizinkan lingkungan ini.'
        if (d.pagesAnalysees === 0) return 'Tidak diperiksa: tidak ada warna latar dominan yang terdeteksi — pada halaman berupa foto, perkiraan ini tidak masuk akal.'
        const base = `Perkiraan pada ${d.pagesAnalysees} halaman: rasio terendah adalah ${ratio(d.ratioMinimal, 'id')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, di atas batas ${seuil('id')}.`
        return `${base}, di bawah batas ${seuil('id')} (halaman ${listePages(d.pagesSousLeSeuil, 'dan seterusnya')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Berkas ini mencantumkan pengenal PDF/UA, bagian ${d.part}. Ini hanya sebuah pernyataan: pernyataan itu tidak diverifikasi di sini.`
          : 'Berkas ini tidak mencantumkan pengenal PDF/UA apa pun. Keberadaannya tidak akan membuktikan apa pun, begitu pula ketiadaannya.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Tidak diperiksa: izin dokumen tidak dapat dibaca.'
        if (d.extractionAccessibilite === false) return 'Pembatasan dokumen ini melarang ekstraksi teks untuk keperluan aksesibilitas: beberapa teknologi bantu akan menolak membacanya.'
        if (d.chiffre) return 'Dokumen ini terenkripsi, tetapi pembatasannya mengizinkan ekstraksi teks untuk keperluan aksesibilitas.'
        return 'Tidak ada pembatasan yang mencegah teknologi bantu membaca isinya.'
      },
    },
    fixLabel: 'Perbaiki dengan',
    limitesTitre: 'Apa yang tidak diperiksa oleh pemeriksaan ini',
    limites: [
      'kepatuhan PDF/UA (ISO 14289-1) secara lengkap: hanya poin di atas yang diperiksa;',
      'urutan baca sesungguhnya: sebuah struktur bisa ada tetapi tidak beraturan;',
      'tabel dan daftar yang ditandai, header, dan selnya;',
      'kualitas teks pengganti: hanya keberadaannya yang dihitung, bukan relevansinya.',
    ],
    telecharger: 'Unduh laporan',
    nomRapport: 'laporan-aksesibilitas',
    rapportTitre: 'PEMERIKSAAN AKSESIBILITAS — VELLUM',
    rapportFichier: (nom, pages) => `Berkas: ${nom} (${pages} halaman)`,
    rapportDate: (date) => `Pemeriksaan ${date}`,
    rapportLocal: 'Analisis dilakukan di peramban: dokumen tidak dikirim ke mana pun.',
  },
  nl: {
    dropLabel: 'Sleep uw PDF hierheen',
    dropHint: 'Er wordt niets gewijzigd: deze controle leest alleen het document.',
    busy: 'Document wordt gecontroleerd…',
    fileInfo: (pages, taille) => `${pages} pagina${pages !== 1 ? '’s' : ''} · ${taille}`,
    errorOpen: 'Dit PDF-bestand kan niet worden gelezen. Controleer of het om een geldig bestand gaat.',
    chiffre:
      'Dit PDF-bestand is versleuteld: de structuur blijft onleesbaar zolang het beveiligd is, en de bijbehorende punten worden gemarkeerd als “niet gecontroleerd” in plaats van als conform.',
    etats: {
      conforme: 'Conform',
      'a-ameliorer': 'Te verbeteren',
      bloquant: 'Blokkerend',
      'non-verifie': 'Niet gecontroleerd',
    },
    resume: (r) =>
      `${r.conforme} ${r.conforme !== 1 ? 'conforme punten' : 'conform punt'}, ${r['a-ameliorer']} te verbeteren, ${r.bloquant} ${r.bloquant !== 1 ? 'blokkerende punten' : 'blokkerend punt'}, ${r['non-verifie']} ${r['non-verifie'] !== 1 ? 'niet-gecontroleerde punten' : 'niet gecontroleerd punt'}.`,
    titres: {
      titre: 'Titel van het document',
      langue: 'Opgegeven taal',
      texte: 'Echte tekst of gescande afbeelding',
      balisage: 'Getagd document',
      alternatives: 'Afbeeldingen met alternatieve tekst',
      titres: 'Gestructureerde koppen',
      signets: 'Bladwijzers',
      formulaire: 'Formuliervelden',
      contraste: 'Contrast (schatting)',
      pdfua: 'PDF/UA-identificator',
      permissions: 'Toegangsbeperkingen voor de inhoud',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet gecontroleerd: de versleuteling verhindert het lezen van de documentgegevens.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Het document heeft geen titel. Een schermlezer kondigt de bestandsnaam aan, die zelden veel zegt.'
        return d.afficherLeTitre
          ? `Titel “${titre}” aanwezig, en het document vraagt om deze weer te geven.`
          : `Titel “${titre}” aanwezig, maar het document vraagt niet om deze weer te geven: de lezer toont toch de bestandsnaam.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet gecontroleerd: de versleuteling verhindert het lezen van de documentcatalogus.'
        if (!d.code) return 'Er is geen taal opgegeven: de spraaksynthese leest de tekst voor met de standaarduitspraak van de lezer.'
        if (!d.valide) return `De opgegeven taal (“${d.code}”) is geen geldige taalcode.`
        return `Opgegeven taal: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet gecontroleerd: de tekst van het document kon niet worden gelezen.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `De ${d.pages} pagina${d.pages !== 1 ? '’s' : ''} bevatten echte tekst.`
        return `${n} pagina${n !== 1 ? '’s bevatten' : ' bevat'} alleen de afbeelding van een scan (pagina${n !== 1 ? '’s' : ''} ${listePages(d.pagesImageSeule, 'en volgende')}): een schermlezer vindt daar niets om voor te lezen.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet gecontroleerd: de versleuteling verhindert het lezen van de documentstructuur.'
        if (d.marked && d.structTreeRoot) return 'Het document is getagd en heeft een structuurboom.'
        return 'Het document is niet getagd: een schermlezer heeft geen structuur om te volgen en moet de leesvolgorde raden. VellumPDF kan deze tags niet toevoegen — dat gebeurt in de toepassing die het document heeft gemaakt.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet controleerbaar: zonder structuurboom is geen enkele afbeelding gekoppeld aan alternatieve tekst.'
        if (d.figures === 0) return 'Geen enkele afbeelding is als figuur getagd in de structuur.'
        if (d.sansAlt > 0) return `${d.sansAlt} afbeelding${d.sansAlt !== 1 ? 'en' : ''} van de ${d.figures} zonder alternatieve tekst.`
        return `De ${d.figures} getagde afbeelding${d.figures !== 1 ? 'en hebben' : ' heeft'} een alternatieve tekst.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet controleerbaar: zonder structuurboom is geen enkele kop terug te vinden.'
        if (d.total === 0) return 'Geen enkele gestructureerde kop in de structuur: het document wordt als één enkel blok doorlopen.'
        return `${d.total} gestructureerde kop${d.total !== 1 ? 'pen' : ''}: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet gecontroleerd: de versleuteling verhindert het lezen van de bladwijzers.'
        if (d.signets > 0) return `${d.signets} bladwijzer${d.signets !== 1 ? 's' : ''} voor ${d.pages} pagina’s.`
        if (d.attendu) return `${d.pages} pagina’s zonder enige bladwijzer: navigeren met het toetsenbord wordt omslachtig.`
        return `Kort document (${d.pages} pagina${d.pages !== 1 ? '’s' : ''}): bladwijzers zijn niet onmisbaar.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet gecontroleerd: de versleuteling verhindert het lezen van het formulier.'
        if (d.champs === 0) return 'Geen enkel formulierveld.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} veld${sans !== 1 ? 'en' : ''} van de ${d.champs} zonder tooltip: een schermlezer heeft niets om aan te kondigen. Dit wordt verholpen in de toepassing die het formulier heeft gemaakt — VellumPDF schrijft die niet.`
        return `De ${d.champs} velden hebben een tooltip.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Niet gecontroleerd: de schatting vereist het tekenen van de pagina’s, wat deze omgeving niet toestaat.'
        if (d.pagesAnalysees === 0) return 'Niet gecontroleerd: er is geen dominante achtergrondkleur gevonden — bij fotografische pagina’s zou deze schatting geen zin hebben.'
        const base = `Schatting op ${d.pagesAnalysees} pagina${d.pagesAnalysees !== 1 ? '’s' : ''}: de zwakste verhouding is ${ratio(d.ratioMinimal, 'nl')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, boven de drempel van ${seuil('nl')}.`
        return `${base}, onder de drempel van ${seuil('nl')} (pagina${d.pagesSousLeSeuil.length !== 1 ? '’s' : ''} ${listePages(d.pagesSousLeSeuil, 'en volgende')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Het bestand geeft de PDF/UA-identificator op, deel ${d.part}. Dit is slechts een opgave: ze is hier niet gecontroleerd.`
          : 'Het bestand geeft geen enkele PDF/UA-identificator op. De aanwezigheid ervan zou niets bewijzen, en de afwezigheid evenmin.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Niet gecontroleerd: de rechten van het document konden niet worden gelezen.'
        if (d.extractionAccessibilite === false) return 'De beperkingen van het document verbieden het extraheren van tekst voor toegankelijkheidsdoeleinden: sommige hulptechnologieën zullen weigeren het te lezen.'
        if (d.chiffre) return 'Het document is versleuteld, maar de beperkingen ervan staan het extraheren van tekst voor toegankelijkheidsdoeleinden toe.'
        return 'Geen enkele beperking verhindert een hulptechnologie om de inhoud te lezen.'
      },
    },
    fixLabel: 'Corrigeren met',
    limitesTitre: 'Wat deze controle niet controleert',
    limites: [
      'de volledige PDF/UA-conformiteit (ISO 14289-1): alleen de bovenstaande punten worden gecontroleerd;',
      'de werkelijke leesvolgorde: een structuur kan bestaan en toch door elkaar staan;',
      'getagde tabellen en lijsten, hun koppen en hun cellen;',
      'de leesbaarheid van alternatieve teksten: alleen hun aanwezigheid wordt geteld, nooit hun relevantie.',
    ],
    telecharger: 'Rapport downloaden',
    nomRapport: 'toegankelijkheidsrapport',
    rapportTitre: 'TOEGANKELIJKHEIDSCONTROLE — VELLUM',
    rapportFichier: (nom, pages) => `Bestand: ${nom} (${pages} pagina${pages !== 1 ? '’s' : ''})`,
    rapportDate: (date) => `Controle van ${date}`,
    rapportLocal: 'Analyse uitgevoerd in de browser: het document is nergens naartoe verzonden.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'Không có gì bị thay đổi: việc kiểm tra này chỉ đọc tài liệu.',
    busy: 'Đang kiểm tra tài liệu…',
    fileInfo: (pages, taille) => `${pages} trang · ${taille}`,
    errorOpen: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có phải là tệp hợp lệ không.',
    chiffre:
      'Tệp PDF này đã được mã hóa: cấu trúc của nó vẫn không thể đọc được khi còn được bảo vệ, và các điểm liên quan được đánh dấu là «chưa kiểm tra» thay vì được coi là đạt chuẩn.',
    etats: {
      conforme: 'Đạt chuẩn',
      'a-ameliorer': 'Cần cải thiện',
      bloquant: 'Chặn',
      'non-verifie': 'Chưa kiểm tra',
    },
    resume: (r) =>
      `${r.conforme} điểm đạt chuẩn, ${r['a-ameliorer']} cần cải thiện, ${r.bloquant} điểm chặn, ${r['non-verifie']} chưa kiểm tra.`,
    titres: {
      titre: 'Tiêu đề tài liệu',
      langue: 'Ngôn ngữ đã khai báo',
      texte: 'Văn bản thật hay ảnh quét',
      balisage: 'Tài liệu có gắn thẻ',
      alternatives: 'Hình ảnh có văn bản thay thế',
      titres: 'Tiêu đề phân cấp',
      signets: 'Dấu trang',
      formulaire: 'Trường biểu mẫu',
      contraste: 'Độ tương phản (ước tính)',
      pdfua: 'Mã định danh PDF/UA',
      permissions: 'Hạn chế truy cập nội dung',
    },
    phrases: {
      titre: (d, etat) => {
        if (etat === 'non-verifie') return 'Chưa kiểm tra: mã hóa ngăn việc đọc thông tin tài liệu.'
        const titre = d.titreXmp || d.titreInfo
        if (!titre) return 'Tài liệu không có tiêu đề nào. Trình đọc màn hình sẽ đọc tên tệp, vốn hiếm khi có ý nghĩa.'
        return d.afficherLeTitre
          ? `Có tiêu đề «${titre}», và tài liệu yêu cầu hiển thị nó.`
          : `Có tiêu đề «${titre}», nhưng tài liệu không yêu cầu hiển thị nó: trình đọc vẫn sẽ hiện tên tệp.`
      },
      langue: (d, etat) => {
        if (etat === 'non-verifie') return 'Chưa kiểm tra: mã hóa ngăn việc đọc danh mục tài liệu.'
        if (!d.code) return 'Không có ngôn ngữ nào được khai báo: giọng đọc tổng hợp sẽ đọc văn bản theo cách phát âm mặc định của trình đọc.'
        if (!d.valide) return `Ngôn ngữ đã khai báo («${d.code}») không phải là một mã ngôn ngữ hợp lệ.`
        return `Ngôn ngữ đã khai báo: ${d.code}.`
      },
      texte: (d, etat) => {
        if (etat === 'non-verifie') return 'Chưa kiểm tra: không thể đọc văn bản của tài liệu.'
        const n = d.pagesImageSeule.length
        if (n === 0) return `Cả ${d.pages} trang đều chứa văn bản thật.`
        return `${n} trang chỉ chứa ảnh quét (trang ${listePages(d.pagesImageSeule, 'và các trang tiếp theo')}): trình đọc màn hình không tìm thấy gì để đọc ở đó.`
      },
      balisage: (d, etat) => {
        if (etat === 'non-verifie') return 'Chưa kiểm tra: mã hóa ngăn việc đọc cấu trúc tài liệu.'
        if (d.marked && d.structTreeRoot) return 'Tài liệu đã được gắn thẻ và có cây cấu trúc.'
        return 'Tài liệu chưa được gắn thẻ: trình đọc màn hình không có cấu trúc nào để theo và phải đoán thứ tự đọc. VellumPDF không thể thêm các thẻ này — việc đó được thực hiện trong phần mềm đã tạo ra tài liệu.'
      },
      alternatives: (d, etat) => {
        if (etat === 'non-verifie') return 'Không thể kiểm tra: không có cây cấu trúc, không hình ảnh nào được gắn với văn bản thay thế.'
        if (d.figures === 0) return 'Không có hình ảnh nào được gắn thẻ là hình minh họa trong cấu trúc.'
        if (d.sansAlt > 0) return `${d.sansAlt} trên ${d.figures} hình ảnh không có văn bản thay thế.`
        return `Cả ${d.figures} hình ảnh được gắn thẻ đều có văn bản thay thế.`
      },
      titres: (d, etat) => {
        if (etat === 'non-verifie') return 'Không thể kiểm tra: không có cây cấu trúc, không tìm thấy tiêu đề nào.'
        if (d.total === 0) return 'Không có tiêu đề phân cấp nào trong cấu trúc: tài liệu được đọc như một khối duy nhất.'
        return `${d.total} tiêu đề phân cấp: ${detailTitres(d.parNiveau)}.`
      },
      signets: (d, etat) => {
        if (etat === 'non-verifie') return 'Chưa kiểm tra: mã hóa ngăn việc đọc dấu trang.'
        if (d.signets > 0) return `${d.signets} dấu trang cho ${d.pages} trang.`
        if (d.attendu) return `${d.pages} trang không có bất kỳ dấu trang nào: điều hướng bằng bàn phím trở nên khó khăn.`
        return `Tài liệu ngắn (${d.pages} trang): dấu trang không phải là bắt buộc.`
      },
      formulaire: (d, etat) => {
        if (etat === 'non-verifie') return 'Chưa kiểm tra: mã hóa ngăn việc đọc biểu mẫu.'
        if (d.champs === 0) return 'Không có trường biểu mẫu nào.'
        const sans = d.champs - d.avecInfobulle
        if (sans > 0) return `${sans} trên ${d.champs} trường không có chú thích: trình đọc màn hình không có gì để thông báo. Điều này được khắc phục trong ứng dụng đã tạo biểu mẫu — VellumPDF không viết nó.`
        return `Cả ${d.champs} trường đều có chú thích.`
      },
      contraste: (d) => {
        if (d.raison === 'sans-rendu') return 'Chưa kiểm tra: ước tính này cần vẽ lại các trang, điều mà môi trường này không cho phép.'
        if (d.pagesAnalysees === 0) return 'Chưa kiểm tra: không phát hiện được màu nền chủ đạo nào — trên các trang dạng ảnh chụp, ước tính này sẽ không có ý nghĩa.'
        const base = `Ước tính trên ${d.pagesAnalysees} trang: tỷ lệ thấp nhất là ${ratio(d.ratioMinimal, 'vi')}`
        if (d.pagesSousLeSeuil.length === 0) return `${base}, trên ngưỡng ${seuil('vi')}.`
        return `${base}, dưới ngưỡng ${seuil('vi')} (trang ${listePages(d.pagesSousLeSeuil, 'và các trang tiếp theo')}).`
      },
      pdfua: (d) =>
        d.part
          ? `Tệp khai báo mã định danh PDF/UA, phần ${d.part}. Đây chỉ là một khai báo: nó chưa được kiểm chứng ở đây.`
          : 'Tệp không khai báo mã định danh PDF/UA nào. Sự hiện diện của nó không chứng minh được gì, và sự vắng mặt cũng vậy.',
      permissions: (d, etat) => {
        if (etat === 'non-verifie') return 'Chưa kiểm tra: không thể đọc quyền hạn của tài liệu.'
        if (d.extractionAccessibilite === false) return 'Các hạn chế của tài liệu cấm trích xuất văn bản vì mục đích tiếp cận: một số công nghệ hỗ trợ sẽ từ chối đọc nó.'
        if (d.chiffre) return 'Tài liệu đã được mã hóa, nhưng các hạn chế của nó cho phép trích xuất văn bản vì mục đích tiếp cận.'
        return 'Không có hạn chế nào ngăn công nghệ hỗ trợ đọc nội dung.'
      },
    },
    fixLabel: 'Sửa bằng',
    limitesTitre: 'Những gì việc kiểm tra này không kiểm tra',
    limites: [
      'sự tuân thủ PDF/UA đầy đủ (ISO 14289-1): chỉ các điểm trên được kiểm tra;',
      'thứ tự đọc thực tế: một cấu trúc có thể tồn tại nhưng vẫn bị lộn xộn;',
      'các bảng và danh sách được gắn thẻ, tiêu đề cột và các ô của chúng;',
      'độ dễ hiểu của văn bản thay thế: chỉ đếm sự hiện diện, không bao giờ đánh giá mức độ phù hợp.',
    ],
    telecharger: 'Tải xuống báo cáo',
    nomRapport: 'bao-cao-kha-nang-tiep-can',
    rapportTitre: 'KIỂM TRA KHẢ NĂNG TIẾP CẬN — VELLUM',
    rapportFichier: (nom, pages) => `Tệp: ${nom} (${pages} trang)`,
    rapportDate: (date) => `Kiểm tra ngày ${date}`,
    rapportLocal: 'Phân tích được thực hiện trong trình duyệt: tài liệu không được gửi đi bất cứ đâu.',
  },
}

const ETAT_STYLE: Record<EtatPoint, string> = {
  conforme: 'border-green-800/20 bg-green-50 text-green-900',
  'a-ameliorer': 'border-gold-400/40 bg-gold-400/10 text-gold-700',
  bloquant: 'border-red-800/20 bg-red-50 text-red-900',
  'non-verifie': 'border-ink-900/10 bg-vellum-100/60 text-ink-500',
}

const ETAT_ICONE: Record<EtatPoint, ReactNode> = {
  conforme: <CircleCheck className="size-4 shrink-0" />,
  'a-ameliorer': <TriangleAlert className="size-4 shrink-0" />,
  bloquant: <ShieldAlert className="size-4 shrink-0" />,
  'non-verifie': <CircleHelp className="size-4 shrink-0" />,
}

/** Une phrase par point : le `switch` garde le typage exact de chaque jeu de données. */
function phrase(t: Copy, point: PointAccessibilite): string {
  switch (point.id) {
    case 'titre':
      return t.phrases.titre(point.donnees, point.etat)
    case 'langue':
      return t.phrases.langue(point.donnees, point.etat)
    case 'texte':
      return t.phrases.texte(point.donnees, point.etat)
    case 'balisage':
      return t.phrases.balisage(point.donnees, point.etat)
    case 'alternatives':
      return t.phrases.alternatives(point.donnees, point.etat)
    case 'titres':
      return t.phrases.titres(point.donnees, point.etat)
    case 'signets':
      return t.phrases.signets(point.donnees, point.etat)
    case 'formulaire':
      return t.phrases.formulaire(point.donnees, point.etat)
    case 'contraste':
      return t.phrases.contraste(point.donnees, point.etat)
    case 'pdfua':
      return t.phrases.pdfua(point.donnees, point.etat)
    case 'permissions':
      return t.phrases.permissions(point.donnees, point.etat)
  }
}

/** Le rapport en texte brut, dans la langue de la page. */
function rapportTexte(
  t: Copy,
  lang: Lang,
  rapport: RapportAccessibilite,
  nomFichier: string,
): string {
  const lignes = [
    t.rapportTitre,
    '='.repeat(t.rapportTitre.length),
    '',
    t.rapportFichier(nomFichier, rapport.pages),
    t.rapportDate(new Date().toLocaleDateString(LOCALE_PAR_LANGUE[lang])),
    t.rapportLocal,
    '',
    t.resume(rapport.resume),
    '',
  ]
  if (rapport.limiteParChiffrement) lignes.push(t.chiffre, '')
  for (const point of rapport.points) {
    lignes.push(`[${t.etats[point.etat].toUpperCase()}] ${t.titres[point.id]}`)
    lignes.push(`    ${phrase(t, point)}`)
    lignes.push('')
  }
  lignes.push(t.limitesTitre, '-'.repeat(t.limitesTitre.length))
  for (const limite of t.limites) lignes.push(`- ${limite}`)
  lignes.push('', 'vellumpdf.ch')
  return lignes.join('\n')
}

export default function AccessibilitePdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const uiCopy = useToolUiCopy()

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fichier, setFichier] = useState<{ nom: string; taille: number } | null>(null)
  const [rapport, setRapport] = useState<RapportAccessibilite | null>(null)

  const controler = async (file: File) => {
    setError('')
    setState('working')
    try {
      const bytes = await readFileBytes(file)
      const resultat = await controlerAccessibilite(bytes)
      setFichier({ nom: file.name, taille: file.size })
      setRapport(resultat)
      setState('done')
    } catch {
      setError(t.errorOpen)
      setState('idle')
    }
  }

  const reset = () => {
    setFichier(null)
    setRapport(null)
    setError('')
    setState('idle')
  }

  const telecharger = () => {
    if (!rapport || !fichier) return
    const texte = rapportTexte(t, lang, rapport, fichier.nom)
    const base = fichier.nom.replace(/\.[^.]+$/, '')
    downloadBlob(texte, `${t.nomRapport}-${base}.txt`, 'text/plain;charset=utf-8')
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busy} />
      </ToolShell>
    )
  }

  if (state === 'done' && rapport && fichier) {
    return (
      <ToolShell tool={tool} wide>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-900/8 pb-4">
            <p className="min-w-0 truncate text-sm font-medium text-ink-900">{fichier.nom}</p>
            <div className="flex items-center gap-3">
              <p className="text-xs text-ink-500">
                {t.fileInfo(rapport.pages, formatBytes(fichier.taille, lang))}
              </p>
              <button
                type="button"
                onClick={reset}
                className="text-xs font-medium text-ink-500 underline decoration-ink-500/30 underline-offset-4 hover:text-ink-900"
              >
                {uiCopy.restart}
              </button>
            </div>
          </div>

          <p className="text-sm font-semibold text-ink-900">{t.resume(rapport.resume)}</p>

          {rapport.limiteParChiffrement && (
            <p className="rounded-xl border border-gold-400/40 bg-gold-400/10 px-4 py-3 text-sm text-gold-700">
              {t.chiffre}
            </p>
          )}

          {rapport.points.map((point) => {
            const outil = point.outil ? getTool(point.outil) : undefined
            return (
              <div key={point.id} className={`rounded-xl border px-4 py-3 ${ETAT_STYLE[point.etat]}`}>
                <div className="flex items-start gap-3">
                  {ETAT_ICONE[point.etat]}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold">{t.titres[point.id]}</p>
                      <span className="rounded-full border border-current/30 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide">
                        {t.etats[point.etat]}
                      </span>
                    </div>
                    <p className="mt-1 text-sm">{phrase(t, point)}</p>
                    {outil && (
                      <Link
                        to={withLang(`/outils/${outil.slug}`, lang)}
                        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current"
                      >
                        {t.fixLabel} {toolName(outil, lang)}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          <div className="rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <p className="text-sm font-semibold text-ink-900">{t.limitesTitre}</p>
            <ul className="mt-1 list-inside list-disc text-sm text-ink-700">
              {t.limites.map((limite) => (
                <li key={limite}>{limite}</li>
              ))}
            </ul>
          </div>

          <Button onClick={telecharger} className="self-center">
            <Download className="size-4" />
            {t.telecharger}
          </Button>
          <TemoinReseau tone="clair" />
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={(files) => controler(files[0])}
          label={t.dropLabel}
          hint={t.dropHint}
        />
        {error && <ErrorNote message={error} />}
      </div>
    </ToolShell>
  )
}
