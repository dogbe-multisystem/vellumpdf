import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eraser,
  FileText,
  Filter,
  Info,
  Loader2,
  Search,
  ShieldAlert,
  Trash2,
  Undo2,
  X,
} from 'lucide-react'
import { getTool } from '../../lib/tools'
import {
  baseName,
  downloadBlob,
  formatBytes,
  openPdfJsDoc,
  readFileBytes,
  renderPageToCanvas,
  closePdfJsDoc,
} from '../../lib/pdf'
import {
  redactPdf,
  trouverMotifs,
  creerDetecteurRegex,
  creerDetecteurTexteLibre,
  DETECTEURS_INTEGRES,
} from '../../lib/redact'
import type { Detecteur, RedactionBox } from '../../lib/redact'
import { confierDernierDepot } from '../../lib/relais'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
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

const tool = getTool('caviarder')!

const DISPLAY_W = 620
// En dessous de ce ratio de la surface de la page, on ignore la zone (clic accidentel).
const MIN_AREA_RATIO = 0.005

interface Box extends RedactionBox {
  id: number
}

let nextId = 1

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v))
}

/** Identifiants des détecteurs intégrés, dans l'ordre d'affichage des cases à cocher. */
const IDS_DETECTEURS_INTEGRES = DETECTEURS_INTEGRES.map((d) => d.id)

/** Tolérance de comparaison des boîtes (unités relatives 0–1) pour éviter les doublons. */
const EPS_BOITE = 0.0008

function memeBoite(a: RedactionBox, b: RedactionBox): boolean {
  return (
    a.pageIndex === b.pageIndex &&
    Math.abs(a.x - b.x) < EPS_BOITE &&
    Math.abs(a.y - b.y) < EPS_BOITE &&
    Math.abs(a.w - b.w) < EPS_BOITE &&
    Math.abs(a.h - b.h) < EPS_BOITE
  )
}

interface Copy {
  dropLabel: string
  dropHint: string
  displayError: string
  openErrorPassword: string
  openErrorGeneric: string
  busyPage: (page: number, total: number) => string
  busyGeneric: string
  removeFile: string
  dragHint: string
  prevPage: string
  nextPage: string
  pageOf: (page: number, total: number) => string
  pageWord: (n: number) => string
  removeZone: string
  zonesOnPage: (onPage: number, total: number) => string
  undoLast: string
  clearAll: string
  redactedFinalTitle: string
  redactedFinalBody: string
  allPagesLabel: string
  allPagesHint: string
  applyButton: string
  noZonesHint: string
  sizeSummary: (size: string, pages: number) => string
  redactErrorPassword: string
  redactErrorGeneric: string
  resultZones: (n: number) => string
  // Caviardage par motif.
  patternPanelTitle: string
  patternPanelHint: string
  detectorLabels: Record<string, string>
  freeTextLabel: string
  freeTextPlaceholder: string
  wholeWordLabel: string
  regexLabel: string
  regexPlaceholder: string
  regexInvalid: string
  searchButton: string
  searching: string
  proposedSummary: (n: number, pages: number) => string
  noMatches: string
  removeProposed: string
  proposedOnPage: (n: number) => string
  ocrHint: string
  ocrLink: string
  matchTooltip: (label: string, texte: string) => string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à caviarder',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    displayError: 'Impossible d’afficher cette page.',
    openErrorPassword: 'Ce fichier est protégé par mot de passe et ne peut pas être caviardé.',
    openErrorGeneric: 'Impossible d’ouvrir ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    busyPage: (page, total) => `Page ${page} sur ${total}`,
    busyGeneric: 'Caviardage en cours…',
    removeFile: 'Retirer',
    dragHint: 'Cliquez-glissez sur l’aperçu pour tracer une zone à caviarder.',
    prevPage: 'Page précédente',
    nextPage: 'Page suivante',
    pageOf: (page, total) => `Page ${page} / ${total}`,
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    removeZone: 'Retirer cette zone',
    zonesOnPage: (onPage, total) =>
      `${onPage} zone${onPage !== 1 ? 's' : ''} sur cette page — ${total} au total`,
    undoLast: 'Annuler la dernière',
    clearAll: 'Tout effacer',
    redactedFinalTitle: 'Le caviardage est définitif',
    allPagesLabel: 'Convertir toutes les pages en images',
    allPagesHint: 'Le plus sûr si le document peut cacher du texte ailleurs (texte blanc, texte sous une image) : aucune page ne garde de texte.',
    redactedFinalBody:
      'Les zones masquées sont supprimées du fichier produit — impossible de les récupérer ensuite. Les pages caviardées deviennent des images (leur texte n’est plus sélectionnable) ; les autres pages restent telles quelles. Conservez l’original si vous avez besoin d’une version encore modifiable.',
    applyButton: 'Caviarder et télécharger',
    noZonesHint: 'Tracez au moins une zone sur l’aperçu pour activer l’export.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages > 1 ? 'pages' : 'page'}`,
    redactErrorPassword: 'Ce fichier est protégé par mot de passe et ne peut pas être caviardé.',
    redactErrorGeneric: 'Impossible de caviarder ce document. Vérifiez qu’il s’agit bien d’un PDF valide.',
    resultZones: (n) =>
      `${n} zone${n > 1 ? 's' : ''} caviardée${n > 1 ? 's' : ''}. Le texte masqué n’existe plus dans ce fichier.`,
    patternPanelTitle: 'Caviarder par motif',
    patternPanelHint:
      'Sélectionnez un ou plusieurs motifs : les zones correspondantes sont proposées sur l’aperçu, à vérifier avant application.',
    detectorLabels: {
      avs: 'Numéro AVS',
      iban: 'IBAN',
      email: 'Adresse e-mail',
      telephone: 'Téléphone suisse',
      date: 'Date',
      montant: 'Montant CHF/EUR',
      texte: 'Texte libre',
      regex: 'Expression régulière',
    },
    freeTextLabel: 'Texte libre',
    freeTextPlaceholder: 'Ex. : Jean Dupont',
    wholeWordLabel: 'Mot entier uniquement',
    regexLabel: 'Expression régulière',
    regexPlaceholder: 'Ex. : CH-\\d{6}',
    regexInvalid: 'Cette expression régulière n’est pas valide.',
    searchButton: 'Rechercher',
    searching: 'Recherche en cours…',
    proposedSummary: (n, pages) =>
      `${n} zone${n > 1 ? 's' : ''} proposée${n > 1 ? 's' : ''} sur ${pages} page${pages > 1 ? 's' : ''} — vérifiez-les avant d’appliquer.`,
    noMatches: 'Aucune correspondance trouvée pour ces motifs.',
    removeProposed: 'Retirer les zones proposées',
    proposedOnPage: (n) => `dont ${n} proposée${n > 1 ? 's' : ''}`,
    ocrHint:
      'Certaines pages semblent être des scans sans texte reconnu : la recherche par motif n’y trouve rien.',
    ocrLink: 'Lancer l’OCR sur ce PDF',
    matchTooltip: (label, texte) => `${label} : « ${texte} »`,
  },
  de: {
    dropLabel: 'Legen Sie das zu schwärzende PDF hier ab',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    displayError: 'Diese Seite kann nicht angezeigt werden.',
    openErrorPassword: 'Diese Datei ist passwortgeschützt und kann nicht geschwärzt werden.',
    openErrorGeneric: 'Dieses PDF kann nicht geöffnet werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    busyPage: (page, total) => `Seite ${page} von ${total}`,
    busyGeneric: 'Schwärzung läuft…',
    removeFile: 'Entfernen',
    dragHint: 'Klicken und ziehen Sie über die Vorschau, um eine zu schwärzende Zone zu zeichnen.',
    prevPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    pageOf: (page, total) => `Seite ${page} / ${total}`,
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    removeZone: 'Diese Zone entfernen',
    zonesOnPage: (onPage, total) =>
      `${onPage} Zone${onPage !== 1 ? 'n' : ''} auf dieser Seite — ${total} insgesamt`,
    undoLast: 'Letzte rückgängig machen',
    clearAll: 'Alles löschen',
    redactedFinalTitle: 'Die Schwärzung ist endgültig',
    allPagesLabel: 'Alle Seiten in Bilder umwandeln',
    allPagesHint: 'Am sichersten, wenn das Dokument anderswo versteckten Text enthalten kann (weisser Text, Text unter einem Bild): Keine Seite behält Text.',
    redactedFinalBody:
      'Die geschwärzten Zonen werden aus der erzeugten Datei entfernt — eine spätere Wiederherstellung ist nicht möglich. Die geschwärzten Seiten werden zu Bildern (ihr Text ist nicht mehr auswählbar); die übrigen Seiten bleiben unverändert. Bewahren Sie das Original auf, falls Sie noch eine bearbeitbare Version benötigen.',
    applyButton: 'Schwärzen und herunterladen',
    noZonesHint: 'Zeichnen Sie mindestens eine Zone in der Vorschau, um den Export zu aktivieren.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages > 1 ? 'Seiten' : 'Seite'}`,
    redactErrorPassword: 'Diese Datei ist passwortgeschützt und kann nicht geschwärzt werden.',
    redactErrorGeneric: 'Dieses Dokument kann nicht geschwärzt werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    resultZones: (n) =>
      `${n} Zone${n > 1 ? 'n' : ''} geschwärzt. Der geschwärzte Text existiert nicht mehr in dieser Datei.`,
    patternPanelTitle: 'Nach Muster schwärzen',
    patternPanelHint:
      'Wählen Sie ein oder mehrere Muster: Die entsprechenden Zonen werden in der Vorschau vorgeschlagen — bitte vor dem Anwenden prüfen.',
    detectorLabels: {
      avs: 'AHV-Nummer',
      iban: 'IBAN',
      email: 'E-Mail-Adresse',
      telephone: 'Schweizer Telefonnummer',
      date: 'Datum',
      montant: 'Betrag CHF/EUR',
      texte: 'Freitext',
      regex: 'Regulärer Ausdruck',
    },
    freeTextLabel: 'Freitext',
    freeTextPlaceholder: 'Z. B.: Hans Muster',
    wholeWordLabel: 'Nur ganzes Wort',
    regexLabel: 'Regulärer Ausdruck',
    regexPlaceholder: 'Z. B.: CH-\\d{6}',
    regexInvalid: 'Dieser reguläre Ausdruck ist ungültig.',
    searchButton: 'Suchen',
    searching: 'Suche läuft…',
    proposedSummary: (n, pages) =>
      `${n} vorgeschlagene Zone${n > 1 ? 'n' : ''} auf ${pages} Seite${pages > 1 ? 'n' : ''} — bitte vor dem Anwenden prüfen.`,
    noMatches: 'Für diese Muster wurde nichts gefunden.',
    removeProposed: 'Vorgeschlagene Zonen entfernen',
    proposedOnPage: (n) => `davon ${n} vorgeschlagen`,
    ocrHint:
      'Einige Seiten scheinen gescannte Dokumente ohne erkannten Text zu sein: Die Mustersuche findet dort nichts.',
    ocrLink: 'OCR für dieses PDF starten',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  it: {
    dropLabel: 'Depositi qui il PDF da oscurare',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    displayError: 'Impossibile visualizzare questa pagina.',
    openErrorPassword: 'Questo file è protetto da password e non può essere oscurato.',
    openErrorGeneric: 'Impossibile aprire questo PDF. Verifichi che si tratti di un file valido.',
    busyPage: (page, total) => `Pagina ${page} di ${total}`,
    busyGeneric: 'Oscuramento in corso…',
    removeFile: 'Rimuovi',
    dragHint: 'Clicchi e trascini sull’anteprima per tracciare una zona da oscurare.',
    prevPage: 'Pagina precedente',
    nextPage: 'Pagina successiva',
    pageOf: (page, total) => `Pagina ${page} / ${total}`,
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    removeZone: 'Rimuovi questa zona',
    zonesOnPage: (onPage, total) =>
      `${onPage} zon${onPage !== 1 ? 'e' : 'a'} su questa pagina — ${total} in totale`,
    undoLast: 'Annulla l’ultima',
    clearAll: 'Cancella tutto',
    redactedFinalTitle: 'L’oscuramento è definitivo',
    allPagesLabel: 'Convertire tutte le pagine in immagini',
    allPagesHint: 'La scelta più sicura se il documento può nascondere testo altrove (testo bianco, testo sotto un’immagine): nessuna pagina conserva testo.',
    redactedFinalBody:
      'Le zone nascoste vengono eliminate dal file prodotto — non è possibile recuperarle in seguito. Le pagine oscurate diventano immagini (il loro testo non è più selezionabile); le altre pagine restano invariate. Conservi l’originale se Le occorre ancora una versione modificabile.',
    applyButton: 'Oscura e scarica',
    noZonesHint: 'Tracci almeno una zona sull’anteprima per attivare l’esportazione.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages > 1 ? 'pagine' : 'pagina'}`,
    redactErrorPassword: 'Questo file è protetto da password e non può essere oscurato.',
    redactErrorGeneric: 'Impossibile oscurare questo documento. Verifichi che si tratti di un PDF valido.',
    resultZones: (n) =>
      `${n} zon${n > 1 ? 'e oscurate' : 'a oscurata'}. Il testo nascosto non esiste più in questo file.`,
    patternPanelTitle: 'Oscura per motivo',
    patternPanelHint:
      'Selezioni uno o più motivi: le zone corrispondenti vengono proposte sull’anteprima — le verifichi prima di applicarle.',
    detectorLabels: {
      avs: 'Numero AVS',
      iban: 'IBAN',
      email: 'Indirizzo e-mail',
      telephone: 'Telefono svizzero',
      date: 'Data',
      montant: 'Importo CHF/EUR',
      texte: 'Testo libero',
      regex: 'Espressione regolare',
    },
    freeTextLabel: 'Testo libero',
    freeTextPlaceholder: 'Es.: Mario Rossi',
    wholeWordLabel: 'Solo parola intera',
    regexLabel: 'Espressione regolare',
    regexPlaceholder: 'Es.: CH-\\d{6}',
    regexInvalid: 'Questa espressione regolare non è valida.',
    searchButton: 'Cerca',
    searching: 'Ricerca in corso…',
    proposedSummary: (n, pages) =>
      `${n} zon${n > 1 ? 'e proposte' : 'a proposta'} su ${pages} pagin${pages > 1 ? 'e' : 'a'} — le verifichi prima di applicarle.`,
    noMatches: 'Nessuna corrispondenza trovata per questi motivi.',
    removeProposed: 'Rimuovi le zone proposte',
    proposedOnPage: (n) => `di cui ${n} proposte`,
    ocrHint:
      'Alcune pagine sembrano scansioni senza testo riconosciuto: la ricerca per motivo non vi trova nulla.',
    ocrLink: 'Avvia l’OCR su questo PDF',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  en: {
    dropLabel: 'Drop the PDF to redact',
    dropHint: 'or click to browse your files',
    displayError: 'This page could not be displayed.',
    openErrorPassword: 'This file is password-protected and cannot be redacted.',
    openErrorGeneric: 'This PDF could not be opened. Check that it is a valid file.',
    busyPage: (page, total) => `Page ${page} of ${total}`,
    busyGeneric: 'Redacting…',
    removeFile: 'Remove',
    dragHint: 'Click and drag on the preview to draw a zone to redact.',
    prevPage: 'Previous page',
    nextPage: 'Next page',
    pageOf: (page, total) => `Page ${page} / ${total}`,
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    removeZone: 'Remove this zone',
    zonesOnPage: (onPage, total) =>
      `${onPage} zone${onPage !== 1 ? 's' : ''} on this page — ${total} in total`,
    undoLast: 'Undo last',
    clearAll: 'Clear all',
    redactedFinalTitle: 'Redaction is permanent',
    allPagesLabel: 'Turn every page into an image',
    allPagesHint: 'Safest if the document may hide text elsewhere (white text, text under a picture): no page keeps any text.',
    redactedFinalBody:
      'The text under each redacted zone is destroyed, not merely covered up — it cannot be recovered from the exported file. Redacted pages become images (their text is no longer selectable); the other pages stay as they are. Keep the original if you still need an editable version.',
    applyButton: 'Redact and download',
    noZonesHint: 'Draw at least one zone on the preview to enable the export.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages > 1 ? 'pages' : 'page'}`,
    redactErrorPassword: 'This file is password-protected and cannot be redacted.',
    redactErrorGeneric: 'This document could not be redacted. Check that it is a valid PDF.',
    resultZones: (n) =>
      `${n} zone${n > 1 ? 's' : ''} redacted. The text is destroyed, not merely covered up — it no longer exists in this file.`,
    patternPanelTitle: 'Redact by pattern',
    patternPanelHint:
      'Pick one or more patterns: matching zones are proposed on the preview — review them before applying.',
    detectorLabels: {
      avs: 'Swiss AVS number',
      iban: 'IBAN',
      email: 'Email address',
      telephone: 'Swiss phone number',
      date: 'Date',
      montant: 'CHF/EUR amount',
      texte: 'Free text',
      regex: 'Regular expression',
    },
    freeTextLabel: 'Free text',
    freeTextPlaceholder: 'E.g.: Jane Doe',
    wholeWordLabel: 'Whole word only',
    regexLabel: 'Regular expression',
    regexPlaceholder: 'E.g.: CH-\\d{6}',
    regexInvalid: 'This regular expression is not valid.',
    searchButton: 'Search',
    searching: 'Searching…',
    proposedSummary: (n, pages) =>
      `${n} zone${n > 1 ? 's' : ''} proposed on ${pages} page${pages > 1 ? 's' : ''} — review them before applying.`,
    noMatches: 'No match found for these patterns.',
    removeProposed: 'Remove proposed zones',
    proposedOnPage: (n) => `${n} proposed`,
    ocrHint:
      'Some pages look like scans with no recognised text: pattern search finds nothing there.',
    ocrLink: 'Run OCR on this PDF',
    matchTooltip: (label, texte) => `${label}: "${texte}"`,
  },
  es: {
    dropLabel: 'Suelte aquí el PDF a censurar',
    dropHint: 'o haga clic para explorar sus archivos',
    displayError: 'No se puede mostrar esta página.',
    openErrorPassword: 'Este archivo está protegido con contraseña y no puede censurarse.',
    openErrorGeneric: 'No se puede abrir este PDF. Compruebe que se trata de un archivo válido.',
    busyPage: (page, total) => `Página ${page} de ${total}`,
    busyGeneric: 'Censura en curso…',
    removeFile: 'Quitar',
    dragHint: 'Haga clic y arrastre sobre la vista previa para trazar una zona a censurar.',
    prevPage: 'Página anterior',
    nextPage: 'Página siguiente',
    pageOf: (page, total) => `Página ${page} / ${total}`,
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    removeZone: 'Quitar esta zona',
    zonesOnPage: (onPage, total) =>
      `${onPage} zona${onPage !== 1 ? 's' : ''} en esta página — ${total} en total`,
    undoLast: 'Deshacer la última',
    clearAll: 'Borrar todo',
    redactedFinalTitle: 'La censura es definitiva',
    allPagesLabel: 'Convertir todas las páginas en imágenes',
    allPagesHint: 'Lo más seguro si el documento puede ocultar texto en otro lugar (texto blanco, texto bajo una imagen): ninguna página conserva texto.',
    redactedFinalBody:
      'El texto de cada zona censurada se destruye, no solo se cubre — no puede recuperarse del archivo exportado. Las páginas censuradas se convierten en imágenes (su texto ya no es seleccionable); las demás páginas quedan como están. Conserve el original si aún necesita una versión editable.',
    applyButton: 'Censurar y descargar',
    noZonesHint: 'Trace al menos una zona en la vista previa para activar la exportación.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages !== 1 ? 'páginas' : 'página'}`,
    redactErrorPassword: 'Este archivo está protegido con contraseña y no puede censurarse.',
    redactErrorGeneric: 'No se puede censurar este documento. Compruebe que se trata de un PDF válido.',
    resultZones: (n) =>
      `${n} zona${n !== 1 ? 's' : ''} censurada${n !== 1 ? 's' : ''}. El texto destruido ya no existe en este archivo.`,
    patternPanelTitle: 'Censurar por patrón',
    patternPanelHint:
      'Seleccione uno o varios patrones: las zonas correspondientes se proponen en la vista previa — verifíquelas antes de aplicar.',
    detectorLabels: {
      avs: 'Número AVS (seguro social suizo)',
      iban: 'IBAN',
      email: 'Dirección de correo electrónico',
      telephone: 'Teléfono suizo',
      date: 'Fecha',
      montant: 'Importe CHF/EUR',
      texte: 'Texto libre',
      regex: 'Expresión regular',
    },
    freeTextLabel: 'Texto libre',
    freeTextPlaceholder: 'Ej.: Juan Pérez',
    wholeWordLabel: 'Solo palabra completa',
    regexLabel: 'Expresión regular',
    regexPlaceholder: 'Ej.: CH-\\d{6}',
    regexInvalid: 'Esta expresión regular no es válida.',
    searchButton: 'Buscar',
    searching: 'Búsqueda en curso…',
    proposedSummary: (n, pages) =>
      `${n} zona${n !== 1 ? 's' : ''} propuesta${n !== 1 ? 's' : ''} en ${pages} página${pages !== 1 ? 's' : ''} — verifíquelas antes de aplicar.`,
    noMatches: 'No se encontró ninguna coincidencia para estos patrones.',
    removeProposed: 'Quitar las zonas propuestas',
    proposedOnPage: (n) => `de las cuales ${n} propuesta${n !== 1 ? 's' : ''}`,
    ocrHint:
      'Algunas páginas parecen ser escaneos sin texto reconocido: la búsqueda por patrón no encuentra nada allí.',
    ocrLink: 'Ejecutar OCR en este PDF',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  pt: {
    dropLabel: 'Solte aqui o PDF a ocultar',
    dropHint: 'ou clique para procurar seus arquivos',
    displayError: 'Não é possível exibir esta página.',
    openErrorPassword: 'Este arquivo está protegido por senha e não pode ser ocultado.',
    openErrorGeneric: 'Não é possível abrir este PDF. Verifique se é um arquivo válido.',
    busyPage: (page, total) => `Página ${page} de ${total}`,
    busyGeneric: 'Ocultação em andamento…',
    removeFile: 'Remover',
    dragHint: 'Clique e arraste sobre a pré-visualização para traçar uma área a ocultar.',
    prevPage: 'Página anterior',
    nextPage: 'Próxima página',
    pageOf: (page, total) => `Página ${page} / ${total}`,
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    removeZone: 'Remover esta área',
    zonesOnPage: (onPage, total) =>
      `${onPage} ${onPage !== 1 ? 'áreas' : 'área'} nesta página — ${total} no total`,
    undoLast: 'Desfazer a última',
    clearAll: 'Apagar tudo',
    redactedFinalTitle: 'A ocultação é definitiva',
    allPagesLabel: 'Converter todas as páginas em imagens',
    allPagesHint: 'O mais seguro se o documento puder esconder texto em outro lugar (texto branco, texto sob uma imagem): nenhuma página mantém texto.',
    redactedFinalBody:
      'O texto de cada área ocultada é destruído, não apenas coberto — ele não pode ser recuperado do arquivo exportado. As páginas ocultadas viram imagens (o texto delas deixa de ser selecionável); as outras páginas ficam como estão. Guarde o original se ainda precisar de uma versão editável.',
    applyButton: 'Ocultar e baixar',
    noZonesHint: 'Trace pelo menos uma área na pré-visualização para ativar a exportação.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages !== 1 ? 'páginas' : 'página'}`,
    redactErrorPassword: 'Este arquivo está protegido por senha e não pode ser ocultado.',
    redactErrorGeneric: 'Não é possível ocultar o texto deste documento. Verifique se é um PDF válido.',
    resultZones: (n) =>
      `${n} ${n !== 1 ? 'áreas ocultadas' : 'área ocultada'}. O texto destruído não existe mais neste arquivo.`,
    patternPanelTitle: 'Ocultar por padrão',
    patternPanelHint:
      'Selecione um ou vários padrões: as áreas correspondentes são propostas na pré-visualização — verifique-as antes de aplicar.',
    detectorLabels: {
      avs: 'Número AVS (previdência social suíça)',
      iban: 'IBAN',
      email: 'Endereço de e-mail',
      telephone: 'Telefone suíço',
      date: 'Data',
      montant: 'Valor em CHF/EUR',
      texte: 'Texto livre',
      regex: 'Expressão regular',
    },
    freeTextLabel: 'Texto livre',
    freeTextPlaceholder: 'Ex.: João Silva',
    wholeWordLabel: 'Somente a palavra inteira',
    regexLabel: 'Expressão regular',
    regexPlaceholder: 'Ex.: CH-\\d{6}',
    regexInvalid: 'Esta expressão regular não é válida.',
    searchButton: 'Pesquisar',
    searching: 'Pesquisa em andamento…',
    proposedSummary: (n, pages) =>
      `${n} ${n !== 1 ? 'áreas propostas' : 'área proposta'} em ${pages} página${pages !== 1 ? 's' : ''} — verifique-as antes de aplicar.`,
    noMatches: 'Nenhuma ocorrência encontrada para estes padrões.',
    removeProposed: 'Remover as áreas propostas',
    proposedOnPage: (n) => `das quais ${n} ${n !== 1 ? 'propostas' : 'proposta'}`,
    ocrHint:
      'Algumas páginas parecem ser digitalizações sem texto reconhecido: a pesquisa por padrão não encontra nada nelas.',
    ocrLink: 'Executar o OCR neste PDF',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  hi: {
    dropLabel: 'रिडैक्ट करने वाली PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    displayError: 'यह पृष्ठ दिखाया नहीं जा सका।',
    openErrorPassword: 'यह फ़ाइल पासवर्ड से सुरक्षित है और रिडैक्ट नहीं की जा सकती।',
    openErrorGeneric: 'यह PDF खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    busyPage: (page, total) => `पृष्ठ ${page} / ${total}`,
    busyGeneric: 'रिडैक्शन जारी है…',
    removeFile: 'हटाएँ',
    dragHint: 'रिडैक्ट करने वाला हिस्सा बनाने के लिए प्रीव्यू पर क्लिक करके खींचें।',
    prevPage: 'पिछला पृष्ठ',
    nextPage: 'अगला पृष्ठ',
    pageOf: (page, total) => `पृष्ठ ${page} / ${total}`,
    pageWord: () => 'पृष्ठ',
    removeZone: 'यह हिस्सा हटाएँ',
    zonesOnPage: (onPage, total) =>
      `इस पृष्ठ पर ${onPage} हिस्से — कुल ${total}`,
    undoLast: 'आख़िरी वाला रद्द करें',
    clearAll: 'सब मिटाएँ',
    redactedFinalTitle: 'रिडैक्शन अंतिम होता है',
    allPagesLabel: 'सभी पृष्ठ इमेज में बदलें',
    allPagesHint: 'सबसे सुरक्षित तब, जब दस्तावेज़ में टेक्स्ट कहीं और छिपा हो सकता हो (सफ़ेद टेक्स्ट, इमेज के नीचे टेक्स्ट): किसी पृष्ठ में टेक्स्ट नहीं बचता।',
    redactedFinalBody:
      'छिपाए गए हिस्से बनने वाली फ़ाइल से हटा दिए जाते हैं — बाद में उन्हें वापस पाना असंभव है। रिडैक्ट किए गए पृष्ठ इमेज बन जाते हैं (उनका टेक्स्ट अब चुना नहीं जा सकता); बाकी पृष्ठ जस के तस रहते हैं। अगर आपको अब भी संपादित की जा सकने वाली प्रति चाहिए, तो मूल फ़ाइल सँभालकर रखें।',
    applyButton: 'रिडैक्ट करें और डाउनलोड करें',
    noZonesHint: 'एक्सपोर्ट चालू करने के लिए प्रीव्यू पर कम से कम एक हिस्सा बनाएँ।',
    sizeSummary: (size, pages) => `${size} — ${pages} पृष्ठ`,
    redactErrorPassword: 'यह फ़ाइल पासवर्ड से सुरक्षित है और रिडैक्ट नहीं की जा सकती।',
    redactErrorGeneric: 'इस दस्तावेज़ को रिडैक्ट नहीं किया जा सका। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    resultZones: (n) =>
      `${n} हिस्से रिडैक्ट किए गए। छिपाया गया टेक्स्ट अब इस फ़ाइल में मौजूद नहीं है।`,
    patternPanelTitle: 'पैटर्न से रिडैक्ट करें',
    patternPanelHint:
      'एक या कई पैटर्न चुनें: मेल खाने वाले हिस्से प्रीव्यू पर सुझाए जाते हैं, लागू करने से पहले जाँचने के लिए।',
    detectorLabels: {
      avs: 'AVS नंबर',
      iban: 'IBAN',
      email: 'ईमेल पता',
      telephone: 'स्विस फ़ोन नंबर',
      date: 'तारीख़',
      montant: 'राशि CHF/EUR',
      texte: 'मनचाहा टेक्स्ट',
      regex: 'रेगुलर एक्सप्रेशन',
    },
    freeTextLabel: 'मनचाहा टेक्स्ट',
    freeTextPlaceholder: 'जैसे: राहुल शर्मा',
    wholeWordLabel: 'सिर्फ़ पूरा शब्द',
    regexLabel: 'रेगुलर एक्सप्रेशन',
    regexPlaceholder: 'जैसे: CH-\\d{6}',
    regexInvalid: 'यह रेगुलर एक्सप्रेशन मान्य नहीं है।',
    searchButton: 'खोजें',
    searching: 'खोज जारी है…',
    proposedSummary: (n, pages) =>
      `${pages} पृष्ठों पर ${n} हिस्से सुझाए गए — लागू करने से पहले उन्हें जाँच लें।`,
    noMatches: 'इन पैटर्न के लिए कोई मेल नहीं मिला।',
    removeProposed: 'सुझाए गए हिस्से हटाएँ',
    proposedOnPage: (n) => `जिनमें ${n} सुझाए गए`,
    ocrHint:
      'कुछ पृष्ठ बिना पहचाने टेक्स्ट वाले स्कैन लगते हैं: पैटर्न से खोज उनमें कुछ नहीं पाती।',
    ocrLink: 'इस PDF पर OCR चलाएँ',
    matchTooltip: (label, texte) => `${label}: “${texte}”`,
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد تسويده',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    displayError: 'تعذّر عرض هذه الصفحة.',
    openErrorPassword: 'هذا الملف محمي بكلمة مرور ولا يمكن تسويده.',
    openErrorGeneric: 'تعذّر فتح ملف PDF هذا. تأكد من أنه ملف صالح.',
    busyPage: (page, total) => `الصفحة ${page} من ${total}`,
    busyGeneric: 'التسويد جارٍ…',
    removeFile: 'إزالة',
    dragHint: 'انقر واسحب على المعاينة لرسم منطقة للتسويد.',
    prevPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    pageOf: (page, total) => `الصفحة ${page} / ${total}`,
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    removeZone: 'إزالة هذه المنطقة',
    zonesOnPage: (onPage, total) =>
      `المناطق في هذه الصفحة: ${onPage} — والمجموع: ${total}`,
    undoLast: 'التراجع عن الأخيرة',
    clearAll: 'مسح الكل',
    redactedFinalTitle: 'التسويد نهائي',
    allPagesLabel: 'تحويل كل الصفحات إلى صور',
    allPagesHint: 'الأكثر أمانًا إذا كان المستند قد يخفي نصًا في مكان آخر (نص أبيض، أو نص تحت صورة): فلا تحتفظ أي صفحة بنص.',
    redactedFinalBody:
      'تُحذف المناطق المخفية من الملف الناتج — ولا يمكن استرجاعها بعد ذلك. تتحول الصفحات المسوَّدة إلى صور (ولا يبقى نصها قابلًا للتحديد)؛ وتبقى الصفحات الأخرى كما هي. احتفظ بالأصل إذا احتجت إلى نسخة ما زالت قابلة للتعديل.',
    applyButton: 'تسويد وتنزيل',
    noZonesHint: 'ارسم منطقة واحدة على الأقل على المعاينة لتفعيل التصدير.',
    sizeSummary: (size, pages) => `${size} — ${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    redactErrorPassword: 'هذا الملف محمي بكلمة مرور ولا يمكن تسويده.',
    redactErrorGeneric: 'تعذّر تسويد هذا المستند. تأكد من أنه ملف PDF صالح.',
    resultZones: (n) =>
      `المناطق المسوَّدة: ${n}. لم يعد النص المخفي موجودًا في هذا الملف.`,
    patternPanelTitle: 'التسويد بحسب النمط',
    patternPanelHint:
      'حدّد نمطًا واحدًا أو أكثر: تُقترح المناطق المطابقة على المعاينة، لتتحقق منها قبل التطبيق.',
    detectorLabels: {
      avs: 'رقم AVS',
      iban: 'IBAN',
      email: 'عنوان البريد الإلكتروني',
      telephone: 'هاتف سويسري',
      date: 'تاريخ',
      montant: 'مبلغ CHF/EUR',
      texte: 'نص حر',
      regex: 'تعبير نمطي',
    },
    freeTextLabel: 'نص حر',
    freeTextPlaceholder: 'مثلًا: أحمد محمد',
    wholeWordLabel: 'الكلمة الكاملة فقط',
    regexLabel: 'تعبير نمطي',
    regexPlaceholder: 'مثلًا: CH-\\d{6}',
    regexInvalid: 'هذا التعبير النمطي غير صالح.',
    searchButton: 'بحث',
    searching: 'البحث جارٍ…',
    proposedSummary: (n, pages) =>
      `المناطق المقترحة: ${n} في ${formaAr(pages, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')} — تحقق منها قبل التطبيق.`,
    noMatches: 'لم يُعثر على أي تطابق لهذه الأنماط.',
    removeProposed: 'إزالة المناطق المقترحة',
    proposedOnPage: (n) => `منها ${n} مقترحة`,
    ocrHint:
      'يبدو أن بعض الصفحات مسوحات ضوئية بلا نص متعرَّف عليه: لا يجد البحث بالنمط فيها شيئًا.',
    ocrLink: 'تشغيل OCR على ملف PDF هذا',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการปกปิดข้อมูล',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    displayError: 'แสดงหน้านี้ไม่ได้',
    openErrorPassword: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและปกปิดข้อมูลไม่ได้',
    openErrorGeneric: 'เปิด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    busyPage: (page, total) => `หน้า ${page} จาก ${total}`,
    busyGeneric: 'กำลังปกปิดข้อมูล…',
    removeFile: 'นำออก',
    dragHint: 'คลิกแล้วลากบนตัวอย่างเพื่อวาดพื้นที่ที่ต้องการปกปิด',
    prevPage: 'หน้าก่อนหน้า',
    nextPage: 'หน้าถัดไป',
    pageOf: (page, total) => `หน้า ${page} / ${total}`,
    pageWord: () => 'หน้า',
    removeZone: 'นำพื้นที่นี้ออก',
    zonesOnPage: (onPage, total) =>
      `${onPage} พื้นที่บนหน้านี้ — รวม ${total} พื้นที่`,
    undoLast: 'ยกเลิกรายการล่าสุด',
    clearAll: 'ล้างทั้งหมด',
    redactedFinalTitle: 'การปกปิดข้อมูลเป็นแบบถาวร',
    allPagesLabel: 'แปลงทุกหน้าเป็นรูปภาพ',
    allPagesHint: 'ปลอดภัยที่สุดหากเอกสารอาจซ่อนข้อความไว้ที่อื่น (ข้อความสีขาว ข้อความใต้รูปภาพ) จะไม่มีหน้าใดเหลือข้อความ',
    redactedFinalBody:
      'พื้นที่ที่ปกปิดจะถูกลบออกจากไฟล์ที่สร้างขึ้น และกู้คืนภายหลังไม่ได้ หน้าที่ปกปิดข้อมูลจะกลายเป็นรูปภาพ (ข้อความเลือกไม่ได้อีก) ส่วนหน้าอื่นคงเดิม โปรดเก็บต้นฉบับไว้หากต้องการเวอร์ชันที่ยังแก้ไขได้',
    applyButton: 'ปกปิดข้อมูลและดาวน์โหลด',
    noZonesHint: 'วาดพื้นที่อย่างน้อยหนึ่งแห่งบนตัวอย่างเพื่อเปิดใช้การส่งออก',
    sizeSummary: (size, pages) => `${size} — ${pages} หน้า`,
    redactErrorPassword: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและปกปิดข้อมูลไม่ได้',
    redactErrorGeneric: 'ปกปิดข้อมูลในเอกสารนี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    resultZones: (n) =>
      `ปกปิดข้อมูลแล้ว ${n} พื้นที่ ข้อความที่ปกปิดไม่มีอยู่ในไฟล์นี้อีกต่อไป`,
    patternPanelTitle: 'ปกปิดข้อมูลตามรูปแบบ',
    patternPanelHint:
      'เลือกรูปแบบหนึ่งรูปแบบหรือมากกว่า พื้นที่ที่ตรงกันจะแสดงบนตัวอย่าง โปรดตรวจสอบก่อนใช้',
    detectorLabels: {
      avs: 'เลข AVS',
      iban: 'IBAN',
      email: 'ที่อยู่อีเมล',
      telephone: 'หมายเลขโทรศัพท์สวิส',
      date: 'วันที่',
      montant: 'จำนวนเงิน CHF/EUR',
      texte: 'ข้อความอิสระ',
      regex: 'นิพจน์ปรกติ (Regex)',
    },
    freeTextLabel: 'ข้อความอิสระ',
    freeTextPlaceholder: 'เช่น: สมชาย ใจดี',
    wholeWordLabel: 'เฉพาะคำที่ตรงทั้งคำ',
    regexLabel: 'นิพจน์ปรกติ (Regex)',
    regexPlaceholder: 'เช่น: CH-\\d{6}',
    regexInvalid: 'นิพจน์ปรกตินี้ไม่ถูกต้อง',
    searchButton: 'ค้นหา',
    searching: 'กำลังค้นหา…',
    proposedSummary: (n, pages) =>
      `เสนอ ${n} พื้นที่ ใน ${pages} หน้า โปรดตรวจสอบก่อนใช้`,
    noMatches: 'ไม่พบสิ่งที่ตรงกับรูปแบบเหล่านี้',
    removeProposed: 'นำพื้นที่ที่เสนอออก',
    proposedOnPage: (n) => `ในนั้นเป็นพื้นที่ที่เสนอ ${n} แห่ง`,
    ocrHint:
      'บางหน้าดูเหมือนเป็นภาพสแกนที่ไม่มีข้อความที่รู้จำได้ การค้นหาตามรูปแบบจึงไม่พบสิ่งใดในหน้าเหล่านั้น',
    ocrLink: 'เริ่ม OCR กับ PDF นี้',
    matchTooltip: (label, texte) => `${label}: “${texte}”`,
  },
  ja: {
    dropLabel: '墨消しするPDFをここにドロップ',
    dropHint: 'またはクリックしてファイルを選択',
    displayError: 'このページを表示できません。',
    openErrorPassword: 'このファイルはパスワードで保護されているため、墨消しできません。',
    openErrorGeneric: 'このPDFを開けません。有効なファイルかどうかご確認ください。',
    busyPage: (page, total) => `${total}ページ中${page}ページ目`,
    busyGeneric: '墨消しを実行しています…',
    removeFile: '削除',
    dragHint: 'プレビュー上でクリックしてドラッグすると、墨消しする範囲を指定できます。',
    prevPage: '前のページ',
    nextPage: '次のページ',
    pageOf: (page, total) => `${page} / ${total}ページ`,
    pageWord: () => 'ページ',
    removeZone: 'この範囲を削除',
    zonesOnPage: (onPage, total) =>
      `このページに${onPage}か所 — 合計${total}か所`,
    undoLast: '最後の操作を取り消す',
    clearAll: 'すべて消去',
    redactedFinalTitle: '墨消しは取り消せません',
    allPagesLabel: 'すべてのページを画像に変換',
    allPagesHint: 'ドキュメントが別の場所にテキストを隠している可能性がある場合（白い文字、画像の下のテキスト）に最も安全です。どのページにもテキストが残りません。',
    redactedFinalBody:
      '墨消しした範囲のテキストは、覆うだけでなく、消去されます。書き出されたファイルから復元することはできません。墨消ししたページは画像になり（そのテキストは選択できなくなります）、ほかのページはそのままです。編集できるバージョンがまだ必要なら、元のファイルを保管してください。',
    applyButton: '墨消ししてダウンロード',
    noZonesHint: '書き出しを有効にするには、プレビュー上で、少なくとも1つ範囲を指定してください。',
    sizeSummary: (size, pages) => `${size} — ${pages}ページ`,
    redactErrorPassword: 'このファイルはパスワードで保護されているため、墨消しできません。',
    redactErrorGeneric: 'このドキュメントのテキストを墨消しできませんでした。有効なPDFかどうかご確認ください。',
    resultZones: (n) =>
      `${n}か所を墨消ししました。消去されたテキストは、このファイルにはもう存在しません。`,
    patternPanelTitle: 'パターンで墨消し',
    patternPanelHint:
      '1つまたは複数のパターンを選択します。一致する範囲がプレビューに提案されます。適用する前にご確認ください。',
    detectorLabels: {
      avs: 'AVS番号（スイスの社会保険番号）',
      iban: 'IBAN',
      email: 'メールアドレス',
      telephone: 'スイスの電話番号',
      date: '日付',
      montant: 'CHF/EUR金額',
      texte: 'フリーテキスト',
      regex: '正規表現',
    },
    freeTextLabel: 'フリーテキスト',
    freeTextPlaceholder: '例：山田 太郎',
    wholeWordLabel: '単語全体のみ',
    regexLabel: '正規表現',
    regexPlaceholder: '例：CH-\\d{6}',
    regexInvalid: 'この正規表現は無効です。',
    searchButton: '検索',
    searching: '検索しています…',
    proposedSummary: (n, pages) =>
      `${pages}ページで${n}か所を提案 — 適用する前にご確認ください。`,
    noMatches: 'これらのパターンに一致するものは見つかりませんでした。',
    removeProposed: '提案された範囲を削除',
    proposedOnPage: (n) => `うち${n}か所が提案`,
    ocrHint:
      '一部のページは、文字認識されていないスキャンのようです。パターンによる検索では、それらのページから何も見つかりません。',
    ocrLink: 'このPDFにOCRを実行',
    matchTooltip: (label, texte) => `${label}：「${texte}」`,
  },
  uk: {
    dropLabel: 'Перетягніть сюди PDF, у якому треба приховати дані',
    dropHint: 'або натисніть, щоб вибрати файли',
    displayError: 'Не вдається показати цю сторінку.',
    openErrorPassword: 'Цей файл захищено паролем, і в ньому не можна приховати дані.',
    openErrorGeneric: 'Не вдається відкрити цей PDF. Перевірте, чи це дійсний файл.',
    busyPage: (page, total) => `Сторінка ${page} із ${total}`,
    busyGeneric: 'Триває приховування даних…',
    removeFile: 'Видалити',
    dragHint: 'Натисніть і перетягніть по попередньому перегляду, щоб окреслити ділянку для приховування.',
    prevPage: 'Попередня сторінка',
    nextPage: 'Наступна сторінка',
    pageOf: (page, total) => `Сторінка ${page} / ${total}`,
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    removeZone: 'Видалити цю ділянку',
    zonesOnPage: (onPage, total) =>
      `Ділянок на цій сторінці: ${onPage}; усього: ${total}`,
    undoLast: 'Скасувати останню',
    clearAll: 'Стерти все',
    redactedFinalTitle: 'Приховування остаточне',
    allPagesLabel: 'Конвертувати всі сторінки в зображення',
    allPagesHint: 'Найнадійніше, якщо документ може ховати текст деінде (білий текст, текст під зображенням): жодна сторінка не зберігає текст.',
    redactedFinalBody:
      'Текст кожної приховуваної ділянки знищується, а не просто закривається: його не можна відновити з експортованого файлу. Приховувані сторінки стають зображеннями (їхній текст перестає бути придатним для виділення); інші сторінки залишаються як є. Збережіть оригінал, якщо Вам ще потрібна версія, придатна для редагування.',
    applyButton: 'Приховати й завантажити',
    noZonesHint: 'Окресліть принаймні одну ділянку на попередньому перегляді, щоб увімкнути експорт.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')}`,
    redactErrorPassword: 'Цей файл захищено паролем, і в ньому не можна приховати дані.',
    redactErrorGeneric: 'Не вдається приховати текст у цьому документі. Перевірте, чи це дійсний PDF.',
    resultZones: (n) =>
      `Приховано ділянок: ${n}. Знищеного тексту в цьому файлі більше немає.`,
    patternPanelTitle: 'Приховати за шаблоном',
    patternPanelHint:
      'Виберіть один чи кілька шаблонів: відповідні ділянки пропонуються на попередньому перегляді; перевірте їх перед застосуванням.',
    detectorLabels: {
      avs: 'Номер AVS (швейцарське соціальне страхування)',
      iban: 'IBAN',
      email: 'Адреса електронної пошти',
      telephone: 'Швейцарський телефон',
      date: 'Дата',
      montant: 'Сума в CHF/EUR',
      texte: 'Довільний текст',
      regex: 'Регулярний вираз',
    },
    freeTextLabel: 'Довільний текст',
    freeTextPlaceholder: 'Напр.: Олена Коваленко',
    wholeWordLabel: 'Лише ціле слово',
    regexLabel: 'Регулярний вираз',
    regexPlaceholder: 'Напр.: CH-\\d{6}',
    regexInvalid: 'Цей регулярний вираз недійсний.',
    searchButton: 'Шукати',
    searching: 'Триває пошук…',
    proposedSummary: (n, pages) =>
      `Запропоновано ділянок: ${n} на ${pages} ${formaUk(pages, 'сторінці', 'сторінках', 'сторінках')}: перевірте їх перед застосуванням.`,
    noMatches: 'Для цих шаблонів збігів не знайдено.',
    removeProposed: 'Видалити запропоновані ділянки',
    proposedOnPage: (n) => `з них запропонованих: ${n}`,
    ocrHint:
      'Деякі сторінки схожі на скани без розпізнаного тексту: пошук за шаблоном нічого на них не знаходить.',
    ocrLink: 'Виконати OCR у цьому PDF',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  ko: {
    dropLabel: '가릴 PDF를 여기에 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    displayError: '이 페이지를 표시할 수 없습니다.',
    openErrorPassword: '이 파일은 비밀번호로 보호되어 있어 가릴 수 없습니다.',
    openErrorGeneric: '이 PDF를 열 수 없습니다. 올바른 파일인지 확인해 주세요.',
    busyPage: (page, total) => `${total}페이지 중 ${page}페이지`,
    busyGeneric: '가리는 중…',
    removeFile: '제거',
    dragHint: '미리보기 위에서 클릭한 채로 끌어 가릴 영역을 그리세요.',
    prevPage: '이전 페이지',
    nextPage: '다음 페이지',
    pageOf: (page, total) => `${page} / ${total}페이지`,
    pageWord: () => '페이지',
    removeZone: '이 영역 제거',
    zonesOnPage: (onPage, total) =>
      `이 페이지에 영역 ${onPage}개 — 전체 ${total}개`,
    undoLast: '마지막 영역 취소',
    clearAll: '모두 지우기',
    redactedFinalTitle: '가리기는 되돌릴 수 없습니다',
    allPagesLabel: '모든 페이지를 이미지로 변환',
    allPagesHint: '문서의 다른 곳에 텍스트가 숨어 있을 수 있는 경우(흰색 텍스트, 이미지 아래의 텍스트)에 가장 안전합니다. 어떤 페이지에도 텍스트가 남지 않습니다.',
    redactedFinalBody:
      '가린 영역의 텍스트는 덮어씌워지는 것이 아니라 파기되므로, 내보낸 파일에서 복구할 수 없습니다. 가린 페이지는 이미지가 되어 텍스트를 더 이상 선택할 수 없고, 다른 페이지는 그대로 유지됩니다. 편집 가능한 버전이 아직 필요하다면 원본을 보관하세요.',
    applyButton: '가리고 내려받기',
    noZonesHint: '내보내기를 사용하려면 미리보기에서 영역을 하나 이상 그리세요.',
    sizeSummary: (size, pages) => `${size} — ${pages}페이지`,
    redactErrorPassword: '이 파일은 비밀번호로 보호되어 있어 가릴 수 없습니다.',
    redactErrorGeneric: '이 문서의 텍스트를 가릴 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    resultZones: (n) =>
      `가린 영역 ${n}개. 파기된 텍스트는 이 파일에 더 이상 존재하지 않습니다.`,
    patternPanelTitle: '패턴으로 가리기',
    patternPanelHint:
      '패턴을 하나 또는 여러 개 선택하세요. 일치하는 영역이 미리보기에 제안됩니다. 적용하기 전에 확인하세요.',
    detectorLabels: {
      avs: 'AVS 번호(스위스 사회보장 번호)',
      iban: 'IBAN',
      email: '이메일 주소',
      telephone: '스위스 전화번호',
      date: '날짜',
      montant: 'CHF/EUR 금액',
      texte: '자유 텍스트',
      regex: '정규식',
    },
    freeTextLabel: '자유 텍스트',
    freeTextPlaceholder: '예: 홍길동',
    wholeWordLabel: '단어 전체만',
    regexLabel: '정규식',
    regexPlaceholder: '예: CH-\\d{6}',
    regexInvalid: '올바르지 않은 정규식입니다.',
    searchButton: '검색',
    searching: '검색하는 중…',
    proposedSummary: (n, pages) =>
      `${pages}페이지에서 제안된 영역 ${n}개 — 적용하기 전에 확인하세요.`,
    noMatches: '이 패턴과 일치하는 항목을 찾지 못했습니다.',
    removeProposed: '제안된 영역 제거',
    proposedOnPage: (n) => `그중 제안된 영역 ${n}개`,
    ocrHint:
      '일부 페이지는 텍스트가 인식되지 않은 스캔본으로 보입니다. 패턴 검색으로는 해당 페이지에서 아무것도 찾을 수 없습니다.',
    ocrLink: '이 PDF에 OCR 실행',
    matchTooltip: (label, texte) => `${label}: 「${texte}」`,
  },
  ru: {
    dropLabel: 'Перетащите PDF, в котором нужно скрыть данные',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    displayError: 'Не удалось отобразить эту страницу.',
    openErrorPassword: 'Этот файл защищён паролем, и в нём нельзя скрыть данные.',
    openErrorGeneric: 'Не удалось открыть этот PDF. Убедитесь, что это действительно исправный файл.',
    busyPage: (page, total) => `Страница ${page} из ${total}`,
    busyGeneric: 'Идёт скрытие данных…',
    removeFile: 'Убрать',
    dragHint: 'Нажмите и проведите по предварительному просмотру, чтобы обвести область для скрытия.',
    prevPage: 'Предыдущая страница',
    nextPage: 'Следующая страница',
    pageOf: (page, total) => `Страница ${page} / ${total}`,
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    removeZone: 'Убрать эту область',
    zonesOnPage: (onPage, total) =>
      `На этой странице ${onPage} ${formaRu(onPage, 'область', 'области', 'областей')} — всего ${total}`,
    undoLast: 'Отменить последнюю',
    clearAll: 'Стереть всё',
    redactedFinalTitle: 'Скрытие данных необратимо',
    allPagesLabel: 'Преобразовать все страницы в изображения',
    allPagesHint: 'Самый надёжный вариант, если документ может прятать текст в другом месте (белый текст, текст под изображением): ни на одной странице не останется текста.',
    redactedFinalBody:
      'Скрытые области удаляются из созданного файла — потом их невозможно восстановить. Страницы со скрытыми данными становятся изображениями (их текст больше не выделяется); остальные страницы остаются как есть. Сохраните оригинал, если вам понадобится версия, которую ещё можно редактировать.',
    applyButton: 'Скрыть данные и скачать',
    noZonesHint: 'Обведите хотя бы одну область на предварительном просмотре, чтобы включить экспорт.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')}`,
    redactErrorPassword: 'Этот файл защищён паролем, и в нём нельзя скрыть данные.',
    redactErrorGeneric: 'Не удалось скрыть данные в этом документе. Убедитесь, что это действительно исправный PDF.',
    resultZones: (n) =>
      `Скрыто областей: ${n}. Скрытого текста в этом файле больше нет.`,
    patternPanelTitle: 'Скрыть по шаблону',
    patternPanelHint:
      'Выберите один или несколько шаблонов: подходящие области будут предложены на предварительном просмотре, проверьте их перед применением.',
    detectorLabels: {
      avs: 'Номер AVS',
      iban: 'IBAN',
      email: 'Адрес электронной почты',
      telephone: 'Швейцарский телефон',
      date: 'Дата',
      montant: 'Сумма в CHF/EUR',
      texte: 'Произвольный текст',
      regex: 'Регулярное выражение',
    },
    freeTextLabel: 'Произвольный текст',
    freeTextPlaceholder: 'Напр.: Иван Петров',
    wholeWordLabel: 'Только целое слово',
    regexLabel: 'Регулярное выражение',
    regexPlaceholder: 'Напр.: CH-\\d{6}',
    regexInvalid: 'Это регулярное выражение недопустимо.',
    searchButton: 'Найти',
    searching: 'Идёт поиск…',
    proposedSummary: (n, pages) =>
      `Предложено областей: ${n}, на ${pages} ${formaRu(pages, 'странице', 'страницах', 'страницах')} — проверьте их перед применением.`,
    noMatches: 'Совпадений по этим шаблонам не найдено.',
    removeProposed: 'Убрать предложенные области',
    proposedOnPage: (n) => `из них предложено: ${n}`,
    ocrHint:
      'Некоторые страницы, похоже, — сканы без распознанного текста: поиск по шаблону на них ничего не находит.',
    ocrLink: 'Запустить OCR для этого PDF',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  zh: {
    dropLabel: '请放入要涂黑的 PDF',
    dropHint: '或点击浏览您的文件',
    displayError: '无法显示此页面。',
    openErrorPassword: '此文件受密码保护，无法涂黑。',
    openErrorGeneric: '无法打开此 PDF。请确认它是有效的文件。',
    busyPage: (page, total) => `第 ${page} 页，共 ${total} 页`,
    busyGeneric: '正在涂黑…',
    removeFile: '移除',
    dragHint: '在预览上点击并拖动，划出要涂黑的区域。',
    prevPage: '上一页',
    nextPage: '下一页',
    pageOf: (page, total) => `第 ${page} / ${total} 页`,
    pageWord: () => '页',
    removeZone: '移除此区域',
    zonesOnPage: (onPage, total) =>
      `本页有 ${onPage} 个区域——共 ${total} 个`,
    undoLast: '撤销最后一个',
    clearAll: '全部清除',
    redactedFinalTitle: '涂黑是永久性的',
    allPagesLabel: '将所有页面转换为图片',
    allPagesHint: '如果文档可能在别处藏有文字（白色文字、图片下方的文字），这是最稳妥的做法：没有任何页面会保留文字。',
    redactedFinalBody:
      '被遮盖的区域会从生成的文件中删除——之后无法恢复。被涂黑的页面会变成图片（其中的文字不能再被选中）；其他页面保持原样。如果您还需要一份仍可编辑的版本，请保留原件。',
    applyButton: '涂黑并下载',
    noZonesHint: '请至少在预览上划出一个区域，才能启用导出。',
    sizeSummary: (size, pages) => `${size}——${pages} 页`,
    redactErrorPassword: '此文件受密码保护，无法涂黑。',
    redactErrorGeneric: '无法涂黑此文档。请确认它是有效的 PDF。',
    resultZones: (n) =>
      `已涂黑 ${n} 个区域。被遮盖的文字已不再存在于此文件中。`,
    patternPanelTitle: '按模式涂黑',
    patternPanelHint:
      '选择一个或多个模式：相符的区域会在预览上给出建议，应用之前请先核对。',
    detectorLabels: {
      avs: '瑞士社保号（AVS）',
      iban: 'IBAN',
      email: '电子邮件地址',
      telephone: '瑞士电话号码',
      date: '日期',
      montant: '金额（CHF/EUR）',
      texte: '自由文本',
      regex: '正则表达式',
    },
    freeTextLabel: '自由文本',
    freeTextPlaceholder: '例如：张三',
    wholeWordLabel: '仅匹配整个词',
    regexLabel: '正则表达式',
    regexPlaceholder: '例如：CH-\\d{6}',
    regexInvalid: '此正则表达式无效。',
    searchButton: '搜索',
    searching: '正在搜索…',
    proposedSummary: (n, pages) =>
      `在 ${pages} 页上建议了 ${n} 个区域——应用之前请先核对。`,
    noMatches: '没有找到与这些模式相符的内容。',
    removeProposed: '移除建议的区域',
    proposedOnPage: (n) => `其中 ${n} 个为建议`,
    ocrHint:
      '有些页面似乎是没有识别出文字的扫描件：按模式搜索在这些页面上找不到任何内容。',
    ocrLink: '对此 PDF 运行 OCR',
    matchTooltip: (label, texte) => `${label}：“${texte}”`,
  },
  pl: {
    dropLabel: 'Upuść tutaj plik PDF do zaczernienia',
    dropHint: 'albo kliknij, aby wybrać plik',
    displayError: 'Nie można wyświetlić tej strony.',
    openErrorPassword: 'Ten plik jest zabezpieczony hasłem i nie można go zaczernić.',
    openErrorGeneric: 'Nie można otworzyć tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    busyPage: (page, total) => `Strona ${page} z ${total}`,
    busyGeneric: 'Trwa zaczernianie…',
    removeFile: 'Usuń',
    dragHint: 'Kliknij i przeciągnij po podglądzie, aby zaznaczyć obszar do zaczernienia.',
    prevPage: 'Poprzednia strona',
    nextPage: 'Następna strona',
    pageOf: (page, total) => `Strona ${page} / ${total}`,
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    removeZone: 'Usuń ten obszar',
    zonesOnPage: (onPage, total) =>
      `${onPage} ${onPage === 1 ? 'obszar' : onPage % 10 >= 2 && onPage % 10 <= 4 && !(onPage % 100 >= 12 && onPage % 100 <= 14) ? 'obszary' : 'obszarów'} na tej stronie — łącznie ${total}`,
    undoLast: 'Cofnij ostatni',
    clearAll: 'Wyczyść wszystko',
    redactedFinalTitle: 'Zaczernienie jest ostateczne',
    allPagesLabel: 'Przekonwertuj wszystkie strony na obrazy',
    allPagesHint: 'Najbezpieczniejsze rozwiązanie, jeśli dokument może ukrywać tekst gdzie indziej (biały tekst, tekst pod obrazem): żadna strona nie zachowuje tekstu.',
    redactedFinalBody:
      'Tekst każdego zaczernionego obszaru jest usuwany, a nie tylko zakrywany — nie da się go odzyskać z wyeksportowanego pliku. Zaczernione strony stają się obrazami (ich tekst przestaje być zaznaczalny); pozostałe strony pozostają bez zmian. Zachowaj oryginał, jeśli nadal potrzebujesz wersji edytowalnej.',
    applyButton: 'Zaczernij i pobierz',
    noZonesHint: 'Zaznacz przynajmniej jeden obszar na podglądzie, aby włączyć eksport.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'}`,
    redactErrorPassword: 'Ten plik jest zabezpieczony hasłem i nie można go zaczernić.',
    redactErrorGeneric: 'Nie można zaczernić tekstu w tym dokumencie. Sprawdź, czy to prawidłowy plik PDF.',
    resultZones: (n) =>
      `${n} ${n === 1 ? 'zaczerniony obszar' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'zaczernione obszary' : 'zaczernionych obszarów'}. Usunięty tekst już nie istnieje w tym pliku.`,
    patternPanelTitle: 'Zaczernij według wzorca',
    patternPanelHint:
      'Wybierz jeden lub kilka wzorców: odpowiadające obszary są proponowane na podglądzie — sprawdź je przed zastosowaniem.',
    detectorLabels: {
      avs: 'Numer AVS (szwajcarskie ubezpieczenie społeczne)',
      iban: 'IBAN',
      email: 'Adres e-mail',
      telephone: 'Szwajcarski numer telefonu',
      date: 'Data',
      montant: 'Kwota w CHF/EUR',
      texte: 'Dowolny tekst',
      regex: 'Wyrażenie regularne',
    },
    freeTextLabel: 'Dowolny tekst',
    freeTextPlaceholder: 'Np.: Jan Kowalski',
    wholeWordLabel: 'Tylko całe słowo',
    regexLabel: 'Wyrażenie regularne',
    regexPlaceholder: 'Np.: CH-\\d{6}',
    regexInvalid: 'To wyrażenie regularne jest nieprawidłowe.',
    searchButton: 'Szukaj',
    searching: 'Trwa wyszukiwanie…',
    proposedSummary: (n, pages) =>
      `${n} ${n === 1 ? 'zaproponowany obszar' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'zaproponowane obszary' : 'zaproponowanych obszarów'} na ${pages} ${pages === 1 ? 'stronie' : 'stronach'} — sprawdź je przed zastosowaniem.`,
    noMatches: 'Nie znaleziono żadnego wystąpienia dla tych wzorców.',
    removeProposed: 'Usuń zaproponowane obszary',
    proposedOnPage: (n) => `w tym ${n} ${n === 1 ? 'zaproponowany' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'zaproponowane' : 'zaproponowanych'}`,
    ocrHint:
      'Niektóre strony wyglądają na skany bez rozpoznanego tekstu: wyszukiwanie według wzorca nic w nich nie znajdzie.',
    ocrLink: 'Uruchom OCR na tym pliku PDF',
    matchTooltip: (label, texte) => `${label}: „${texte}”`,
  },
  tr: {
    dropLabel: 'Karartılacak PDF’i buraya bırakın',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    displayError: 'Bu sayfa görüntülenemiyor.',
    openErrorPassword: 'Bu dosya parola korumalı ve karartılamıyor.',
    openErrorGeneric: 'Bu PDF açılamıyor. Geçerli bir dosya olduğundan emin olun.',
    busyPage: (page, total) => `${total} sayfadan ${page}.`,
    busyGeneric: 'Karartma sürüyor…',
    removeFile: 'Kaldır',
    dragHint: 'Karartılacak bir alan çizmek için önizleme üzerinde tıklayıp sürükleyin.',
    prevPage: 'Önceki sayfa',
    nextPage: 'Sonraki sayfa',
    pageOf: (page, total) => `Sayfa ${page} / ${total}`,
    pageWord: (_n) => 'sayfa',
    removeZone: 'Bu alanı kaldır',
    zonesOnPage: (onPage, total) =>
      `bu sayfada ${onPage} alan — toplam ${total}`,
    undoLast: 'Sonuncuyu geri al',
    clearAll: 'Tümünü sil',
    redactedFinalTitle: 'Karartma kalıcıdır',
    allPagesLabel: 'Tüm sayfaları görüntüye dönüştür',
    allPagesHint: 'Belge başka bir yerde metin gizliyorsa (beyaz metin, bir görselin altında metin) en güvenli seçenek: hiçbir sayfa metin tutmaz.',
    redactedFinalBody:
      'Karartılan her alanın metni yalnızca kapatılmaz, yok edilir — dışa aktarılan dosyadan kurtarılamaz. Karartılan sayfalar görüntüye dönüşür (metinleri artık seçilemez); diğer sayfalar olduğu gibi kalır. Düzenlenebilir bir sürüme hâlâ ihtiyacınız varsa orijinali saklayın.',
    applyButton: 'Karart ve indir',
    noZonesHint: 'Dışa aktarmayı etkinleştirmek için önizlemede en az bir alan çizin.',
    sizeSummary: (size, pages) => `${size} — ${pages} sayfa`,
    redactErrorPassword: 'Bu dosya parola korumalı ve karartılamıyor.',
    redactErrorGeneric: 'Bu belgenin metni karartılamıyor. Geçerli bir PDF olduğundan emin olun.',
    resultZones: (n) =>
      `${n} alan karartıldı. Yok edilen metin artık bu dosyada bulunmuyor.`,
    patternPanelTitle: 'Kalıba göre karart',
    patternPanelHint:
      'Bir veya birden çok kalıp seçin: eşleşen alanlar önizlemede önerilir — uygulamadan önce kontrol edin.',
    detectorLabels: {
      avs: 'AVS numarası (İsviçre sosyal güvenlik)',
      iban: 'IBAN',
      email: 'E-posta adresi',
      telephone: 'İsviçre telefon numarası',
      date: 'Tarih',
      montant: 'CHF/EUR tutarı',
      texte: 'Serbest metin',
      regex: 'Düzenli ifade',
    },
    freeTextLabel: 'Serbest metin',
    freeTextPlaceholder: 'Örn.: Ahmet Yılmaz',
    wholeWordLabel: 'Yalnızca tam kelime',
    regexLabel: 'Düzenli ifade',
    regexPlaceholder: 'Örn.: CH-\\d{6}',
    regexInvalid: 'Bu düzenli ifade geçerli değil.',
    searchButton: 'Ara',
    searching: 'Arama sürüyor…',
    proposedSummary: (n, pages) =>
      `${pages} sayfada ${n} alan önerildi — uygulamadan önce kontrol edin.`,
    noMatches: 'Bu kalıplar için eşleşme bulunamadı.',
    removeProposed: 'Önerilen alanları kaldır',
    proposedOnPage: (n) => `bunlardan ${n} tanesi önerildi`,
    ocrHint:
      'Bazı sayfalar tanınan metni olmayan taramalar gibi görünüyor: kalıp araması bunlarda hiçbir şey bulmaz.',
    ocrLink: 'Bu PDF’te OCR çalıştır',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  id: {
    dropLabel: 'Letakkan PDF yang ingin disensor di sini',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    displayError: 'Halaman ini tidak dapat ditampilkan.',
    openErrorPassword: 'Berkas ini dilindungi kata sandi dan tidak dapat disensor.',
    openErrorGeneric: 'PDF ini tidak dapat dibuka. Periksa apakah berkas ini valid.',
    busyPage: (page, total) => `Halaman ${page} dari ${total}`,
    busyGeneric: 'Penyensoran sedang berlangsung…',
    removeFile: 'Hapus',
    dragHint: 'Klik dan seret pada pratinjau untuk menggambar area yang ingin disensor.',
    prevPage: 'Halaman sebelumnya',
    nextPage: 'Halaman berikutnya',
    pageOf: (page, total) => `Halaman ${page} / ${total}`,
    pageWord: () => 'halaman',
    removeZone: 'Hapus area ini',
    zonesOnPage: (onPage, total) =>
      `${onPage} area pada halaman ini — total ${total}`,
    undoLast: 'Batalkan yang terakhir',
    clearAll: 'Hapus semua',
    redactedFinalTitle: 'Penyensoran bersifat final',
    allPagesLabel: 'Ubah semua halaman menjadi gambar',
    allPagesHint: 'Paling aman jika dokumen mungkin menyembunyikan teks di tempat lain (teks putih, teks di bawah gambar): tidak ada halaman yang mempertahankan teks.',
    redactedFinalBody:
      'Teks dari setiap area yang disensor dihancurkan, bukan hanya ditutupi — teks itu tidak dapat dipulihkan dari berkas yang diekspor. Halaman yang disensor menjadi gambar (teksnya tidak lagi dapat dipilih); halaman lain tetap apa adanya. Simpan yang asli jika Anda masih memerlukan versi yang dapat diedit.',
    applyButton: 'Sensor dan unduh',
    noZonesHint: 'Gambar setidaknya satu area pada pratinjau untuk mengaktifkan ekspor.',
    sizeSummary: (size, pages) => `${size} — ${pages} halaman`,
    redactErrorPassword: 'Berkas ini dilindungi kata sandi dan tidak dapat disensor.',
    redactErrorGeneric: 'Teks dokumen ini tidak dapat disensor. Periksa apakah berkas ini PDF yang valid.',
    resultZones: (n) =>
      `${n} area disensor. Teks yang dihancurkan tidak lagi ada dalam berkas ini.`,
    patternPanelTitle: 'Sensor berdasarkan pola',
    patternPanelHint:
      'Pilih satu atau beberapa pola: area yang cocok diusulkan pada pratinjau — periksa sebelum menerapkan.',
    detectorLabels: {
      avs: 'Nomor AVS (jaminan sosial Swiss)',
      iban: 'IBAN',
      email: 'Alamat e-mail',
      telephone: 'Telepon Swiss',
      date: 'Tanggal',
      montant: 'Jumlah dalam CHF/EUR',
      texte: 'Teks bebas',
      regex: 'Ekspresi reguler',
    },
    freeTextLabel: 'Teks bebas',
    freeTextPlaceholder: 'Mis.: Budi Santoso',
    wholeWordLabel: 'Hanya kata utuh',
    regexLabel: 'Ekspresi reguler',
    regexPlaceholder: 'Mis.: CH-\\d{6}',
    regexInvalid: 'Ekspresi reguler ini tidak valid.',
    searchButton: 'Cari',
    searching: 'Pencarian sedang berlangsung…',
    proposedSummary: (n, pages) =>
      `${n} area diusulkan pada ${pages} halaman — periksa sebelum menerapkan.`,
    noMatches: 'Tidak ditemukan kemunculan untuk pola ini.',
    removeProposed: 'Hapus area yang diusulkan',
    proposedOnPage: (n) => `termasuk ${n} yang diusulkan`,
    ocrHint:
      'Beberapa halaman tampaknya hasil pindai tanpa teks yang dikenali: pencarian berdasarkan pola tidak menemukan apa pun di sana.',
    ocrLink: 'Jalankan OCR pada PDF ini',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
  nl: {
    dropLabel: 'Sleep hier de te zwartlakken PDF naartoe',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    displayError: 'Deze pagina kan niet worden weergegeven.',
    openErrorPassword: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden gezwartlakt.',
    openErrorGeneric: 'Deze PDF kan niet worden geopend. Controleer of het een geldig bestand is.',
    busyPage: (page, total) => `Pagina ${page} van ${total}`,
    busyGeneric: 'Zwartlakken bezig…',
    removeFile: 'Verwijderen',
    dragHint: 'Klik en sleep over het voorbeeld om een te zwartlakken gebied te tekenen.',
    prevPage: 'Vorige pagina',
    nextPage: 'Volgende pagina',
    pageOf: (page, total) => `Pagina ${page} / ${total}`,
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    removeZone: 'Dit gebied verwijderen',
    zonesOnPage: (onPage, total) =>
      `${onPage} ${onPage !== 1 ? 'gebieden' : 'gebied'} op deze pagina — ${total} in totaal`,
    undoLast: 'Laatste ongedaan maken',
    clearAll: 'Alles wissen',
    redactedFinalTitle: 'Het zwartlakken is definitief',
    allPagesLabel: 'Alle pagina’s omzetten naar afbeeldingen',
    allPagesHint: 'Het veiligst als het document elders tekst zou kunnen verbergen (witte tekst, tekst onder een afbeelding): dan behoudt geen enkele pagina tekst.',
    redactedFinalBody:
      'De tekst van elk gezwartlakt gebied wordt vernietigd, niet alleen bedekt — hij kan niet worden teruggehaald uit het geëxporteerde bestand. De gezwartlakte pagina’s worden afbeeldingen (hun tekst is niet meer selecteerbaar); de overige pagina’s blijven zoals ze zijn. Bewaar het origineel als u nog een bewerkbare versie nodig hebt.',
    applyButton: 'Zwartlakken en downloaden',
    noZonesHint: 'Teken minstens één gebied op het voorbeeld om de export te activeren.',
    sizeSummary: (size, pages) => `${size} — ${pages} ${pages !== 1 ? 'pagina’s' : 'pagina'}`,
    redactErrorPassword: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden gezwartlakt.',
    redactErrorGeneric: 'De tekst van dit document kan niet worden gezwartlakt. Controleer of het een geldige PDF is.',
    resultZones: (n) =>
      `${n} ${n !== 1 ? 'gebieden gezwartlakt' : 'gebied gezwartlakt'}. De vernietigde tekst bestaat niet meer in dit bestand.`,
    patternPanelTitle: 'Zwartlakken op patroon',
    patternPanelHint:
      'Selecteer één of meerdere patronen: de overeenkomstige gebieden worden voorgesteld in het voorbeeld — controleer ze voordat u ze toepast.',
    detectorLabels: {
      avs: 'AVS-nummer (Zwitserse sociale zekerheid)',
      iban: 'IBAN',
      email: 'E-mailadres',
      telephone: 'Zwitsers telefoonnummer',
      date: 'Datum',
      montant: 'Bedrag in CHF/EUR',
      texte: 'Vrije tekst',
      regex: 'Reguliere expressie',
    },
    freeTextLabel: 'Vrije tekst',
    freeTextPlaceholder: 'Bijv.: Jan Jansen',
    wholeWordLabel: 'Alleen het hele woord',
    regexLabel: 'Reguliere expressie',
    regexPlaceholder: 'Bijv.: CH-\\d{6}',
    regexInvalid: 'Deze reguliere expressie is niet geldig.',
    searchButton: 'Zoeken',
    searching: 'Zoekopdracht bezig…',
    proposedSummary: (n, pages) =>
      `${n} ${n !== 1 ? 'gebieden voorgesteld' : 'gebied voorgesteld'} op ${pages} pagina${pages !== 1 ? '’s' : ''} — controleer ze voordat u ze toepast.`,
    noMatches: 'Geen enkele overeenkomst gevonden voor deze patronen.',
    removeProposed: 'Voorgestelde gebieden verwijderen',
    proposedOnPage: (n) => `waarvan ${n} ${n !== 1 ? 'voorgesteld' : 'voorgesteld'}`,
    ocrHint:
      'Sommige pagina’s lijken scans zonder herkende tekst te zijn: op patroon zoeken vindt daar niets.',
    ocrLink: 'OCR uitvoeren op deze PDF',
    matchTooltip: (label, texte) => `${label}: “${texte}”`,
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần bôi đen vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    displayError: 'Không thể hiển thị trang này.',
    openErrorPassword: 'Tệp này được bảo vệ bằng mật khẩu và không thể bôi đen.',
    openErrorGeneric: 'Không thể mở tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    busyPage: (page, total) => `Trang ${page} trên ${total}`,
    busyGeneric: 'Đang bôi đen…',
    removeFile: 'Xóa',
    dragHint: 'Nhấp và kéo trên bản xem trước để vẽ một vùng cần bôi đen.',
    prevPage: 'Trang trước',
    nextPage: 'Trang sau',
    pageOf: (page, total) => `Trang ${page} / ${total}`,
    pageWord: (_n) => 'trang',
    removeZone: 'Xóa vùng này',
    zonesOnPage: (onPage, total) =>
      `${onPage} vùng trên trang này — tổng cộng ${total}`,
    undoLast: 'Hoàn tác thao tác cuối',
    clearAll: 'Xóa tất cả',
    redactedFinalTitle: 'Việc bôi đen là không thể hoàn tác',
    allPagesLabel: 'Chuyển tất cả các trang thành hình ảnh',
    allPagesHint: 'An toàn nhất nếu tài liệu có thể ẩn văn bản ở nơi khác (văn bản màu trắng, văn bản dưới một hình ảnh): không trang nào còn giữ văn bản.',
    redactedFinalBody:
      'Các vùng đã che bị xóa khỏi tệp tạo ra — không thể khôi phục lại sau đó. Các trang đã bôi đen trở thành hình ảnh (văn bản của chúng không còn chọn được); các trang khác giữ nguyên. Hãy giữ lại bản gốc nếu bạn cần một phiên bản vẫn có thể chỉnh sửa.',
    applyButton: 'Bôi đen và tải xuống',
    noZonesHint: 'Vẽ ít nhất một vùng trên bản xem trước để kích hoạt xuất tệp.',
    sizeSummary: (size, pages) => `${size} — ${pages} trang`,
    redactErrorPassword: 'Tệp này được bảo vệ bằng mật khẩu và không thể bôi đen.',
    redactErrorGeneric: 'Không thể bôi đen tài liệu này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    resultZones: (n) =>
      `${n} vùng đã bôi đen. Văn bản đã che không còn tồn tại trong tệp này.`,
    patternPanelTitle: 'Bôi đen theo mẫu',
    patternPanelHint:
      'Chọn một hoặc nhiều mẫu: các vùng tương ứng sẽ được đề xuất trên bản xem trước — hãy kiểm tra trước khi áp dụng.',
    detectorLabels: {
      avs: 'Số AVS (bảo hiểm xã hội Thụy Sĩ)',
      iban: 'IBAN',
      email: 'Địa chỉ e-mail',
      telephone: 'Số điện thoại Thụy Sĩ',
      date: 'Ngày tháng',
      montant: 'Số tiền CHF/EUR',
      texte: 'Văn bản tự do',
      regex: 'Biểu thức chính quy',
    },
    freeTextLabel: 'Văn bản tự do',
    freeTextPlaceholder: 'Vd.: Nguyễn Văn A',
    wholeWordLabel: 'Chỉ toàn bộ từ',
    regexLabel: 'Biểu thức chính quy',
    regexPlaceholder: 'Vd.: CH-\\d{6}',
    regexInvalid: 'Biểu thức chính quy này không hợp lệ.',
    searchButton: 'Tìm kiếm',
    searching: 'Đang tìm kiếm…',
    proposedSummary: (n, pages) =>
      `${n} vùng được đề xuất trên ${pages} trang — hãy kiểm tra trước khi áp dụng.`,
    noMatches: 'Không tìm thấy kết quả nào khớp với các mẫu này.',
    removeProposed: 'Xóa các vùng được đề xuất',
    proposedOnPage: (n) => `trong đó ${n} được đề xuất`,
    ocrHint:
      'Một số trang có vẻ là bản quét không có văn bản được nhận dạng: tìm kiếm theo mẫu không tìm thấy gì ở đó.',
    ocrLink: 'Chạy OCR trên tệp PDF này',
    matchTooltip: (label, texte) => `${label}: «${texte}»`,
  },
}

export default function RedactPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [pageIndex, setPageIndex] = useState(0)

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [toutesLesPages, setToutesLesPages] = useState(false)
  const [pageLoading, setPageLoading] = useState(false)
  const [progress, setProgress] = useState<{ page: number; total: number } | null>(null)

  const [boxes, setBoxes] = useState<Box[]>([])
  const [draftRect, setDraftRect] = useState<{ x: number; y: number; w: number; h: number } | null>(
    null,
  )

  // Caviardage par motif : sélection des détecteurs et état de la recherche.
  const [motifsSelectionnes, setMotifsSelectionnes] = useState<Set<string>>(new Set())
  const [texteLibre, setTexteLibre] = useState('')
  const [motEntier, setMotEntier] = useState(false)
  const [regexPerso, setRegexPerso] = useState('')
  const [regexErreur, setRegexErreur] = useState('')
  const [rechercheEnCours, setRechercheEnCours] = useState(false)
  const [aucuneCorrespondance, setAucuneCorrespondance] = useState(false)
  const [pagesSansTexte, setPagesSansTexte] = useState<Set<number>>(new Set())

  const canvasHostRef = useRef<HTMLDivElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const draftStartRef = useRef<{ x: number; y: number } | null>(null)

  // Rend la page courante en <canvas> (pdf.js) à chaque changement de page ou de fichier.
  useEffect(() => {
    if (state !== 'ready' || !bytes || pageCount === 0) return
    let cancelled = false
    setPageLoading(true)
    ;(async () => {
      try {
        const doc = await openPdfJsDoc(bytes)
        const page = await doc.getPage(pageIndex + 1)
        const base = page.getViewport({ scale: 1 })
        const dpr = window.devicePixelRatio || 1
        const displayScale = DISPLAY_W / base.width
        const { canvas } = await renderPageToCanvas(doc, pageIndex, displayScale * dpr)
        canvas.style.width = `${displayScale * base.width}px`
        // Hauteur libre : sur un écran étroit, max-w-full réduit la largeur ;
        // une hauteur fixée en pixels écrasait alors la page en largeur.
        canvas.style.height = 'auto'
        canvas.className = 'block h-auto max-w-full'
        await closePdfJsDoc(doc)
        if (cancelled) return
        const host = canvasHostRef.current
        if (host) {
          host.innerHTML = ''
          host.appendChild(canvas)
        }
      } catch {
        if (!cancelled) setError(t.displayError)
      } finally {
        if (!cancelled) setPageLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, bytes, pageIndex, pageCount])

  // Ref-callback simple : l'overlay calque le canvas, tout se positionne en pourcentages.
  const overlayRefCallback = useCallback((node: HTMLDivElement | null) => {
    overlayRef.current = node
  }, [])

  /** Position relative (0–1) du pointeur dans le repère de l'overlay. */
  const relFromEvent = (e: { clientX: number; clientY: number }) => {
    const rect = overlayRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return { x: 0, y: 0 }
    return {
      x: clamp01((e.clientX - rect.left) / rect.width),
      y: clamp01((e.clientY - rect.top) / rect.height),
    }
  }

  const overlayPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const start = relFromEvent(e)
    draftStartRef.current = start
    setDraftRect({ x: start.x, y: start.y, w: 0, h: 0 })
  }

  const overlayPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draftStartRef.current) return
    const cur = relFromEvent(e)
    const s = draftStartRef.current
    setDraftRect({
      x: Math.min(s.x, cur.x),
      y: Math.min(s.y, cur.y),
      w: Math.abs(cur.x - s.x),
      h: Math.abs(cur.y - s.y),
    })
  }

  const overlayPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draftStartRef.current && draftRect) {
      if (draftRect.w * draftRect.h >= MIN_AREA_RATIO) {
        setBoxes((prev) => [
          ...prev,
          { id: nextId++, pageIndex, x: draftRect.x, y: draftRect.y, w: draftRect.w, h: draftRect.h },
        ])
      }
    }
    draftStartRef.current = null
    setDraftRect(null)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const removeBox = (id: number) => {
    setBoxes((prev) => prev.filter((b) => b.id !== id))
  }

  const undoLast = () => {
    setBoxes((prev) => prev.slice(0, -1))
  }

  const clearAll = () => {
    setBoxes([])
  }

  const removeProposed = () => {
    setBoxes((prev) => prev.filter((b) => b.motif === undefined))
  }

  const toggleMotifIntegre = (id: string) => {
    setMotifsSelectionnes((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const rechercherMotifs = async () => {
    if (!bytes) return
    setRegexErreur('')
    setAucuneCorrespondance(false)

    const detecteurs: Detecteur[] = DETECTEURS_INTEGRES.filter((d) =>
      motifsSelectionnes.has(d.id),
    )
    if (texteLibre.trim()) {
      detecteurs.push(creerDetecteurTexteLibre(texteLibre, motEntier))
    }
    if (regexPerso.trim()) {
      try {
        detecteurs.push(creerDetecteurRegex(regexPerso))
      } catch {
        setRegexErreur(t.regexInvalid)
        return
      }
    }
    if (detecteurs.length === 0) return

    setRechercheEnCours(true)
    setPagesSansTexte(new Set())
    try {
      const trouvees = await trouverMotifs(bytes, detecteurs, {
        onPageSansTexte: (idx) => setPagesSansTexte((prev) => new Set(prev).add(idx)),
      })
      setBoxes((prev) => {
        const ajouts: Box[] = []
        for (const b of trouvees) {
          const doublon =
            prev.some((e) => memeBoite(e, b)) || ajouts.some((a) => memeBoite(a, b))
          if (!doublon) ajouts.push({ id: nextId++, ...b })
        }
        return [...prev, ...ajouts]
      })
      setAucuneCorrespondance(trouvees.length === 0)
    } finally {
      setRechercheEnCours(false)
    }
  }

  const onFile = async (files: File[]) => {
    const picked = files[0]
    if (!picked) return
    setError('')
    try {
      const raw = await readFileBytes(picked)
      const doc = await openPdfJsDoc(raw)
      const count = doc.numPages
      await closePdfJsDoc(doc)
      setFile(picked)
      setBytes(raw)
      setPageCount(count)
      setPageIndex(0)
      setBoxes([])
      setResult(null)
      setProgress(null)
      setMotifsSelectionnes(new Set())
      setTexteLibre('')
      setMotEntier(false)
      setRegexPerso('')
      setRegexErreur('')
      setAucuneCorrespondance(false)
      setPagesSansTexte(new Set())
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted|password/i.test(e.message)
          ? t.openErrorPassword
          : t.openErrorGeneric,
      )
    }
  }

  const reset = () => {
    setFile(null)
    setBytes(null)
    setPageCount(0)
    setPageIndex(0)
    setBoxes([])
    setDraftRect(null)
    setResult(null)
    setProgress(null)
    setError('')
    setMotifsSelectionnes(new Set())
    setTexteLibre('')
    setMotEntier(false)
    setRegexPerso('')
    setRegexErreur('')
    setAucuneCorrespondance(false)
    setPagesSansTexte(new Set())
    setState('idle')
  }

  const changePage = (delta: number) => {
    setPageIndex((p) => Math.min(pageCount - 1, Math.max(0, p + delta)))
  }

  const apply = async () => {
    if (!bytes || boxes.length === 0) return
    setState('working')
    setError('')
    setProgress({ page: 1, total: pageCount })
    try {
      const plain: RedactionBox[] = boxes.map(({ id: _id, ...rest }) => rest)
      const out = await redactPdf(bytes, plain, {
        toutesLesPages,
        onProgress: (idx, total) => setProgress({ page: idx + 1, total }),
      })
      setResult(out)
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted|password/i.test(e.message)
          ? t.redactErrorPassword
          : t.redactErrorGeneric,
      )
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel
          message={progress ? t.busyPage(progress.page, progress.total) : t.busyGeneric}
        />
      </ToolShell>
    )
  }

  if (state === 'done' && result && file) {
    const filename = `caviarde-${baseName(file.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <p className="max-w-sm text-sm text-vellum-300">{t.resultZones(boxes.length)}</p>
          }
        />
      </ToolShell>
    )
  }

  const pageBoxes = boxes.filter((b) => b.pageIndex === pageIndex)
  const proposedBoxes = boxes.filter((b) => b.motif !== undefined)
  const proposedPages = new Set(proposedBoxes.map((b) => b.pageIndex)).size
  const proposedOnCurrentPage = pageBoxes.filter((b) => b.motif !== undefined).length

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {state === 'idle' && (
          <FileDropzone
            accept="application/pdf"
            onFiles={onFile}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && <ErrorNote message={error} />}

        {state === 'ready' && bytes && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{file?.name}</p>
                <p className="text-xs text-ink-500">
                  {pageCount} {t.pageWord(pageCount)}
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

            <div className="flex flex-col gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-4">
              <div className="flex items-center gap-2">
                <Filter className="size-4 shrink-0 text-gold-500" />
                <p className="text-sm font-semibold text-ink-900">{t.patternPanelTitle}</p>
              </div>
              <p className="text-xs text-ink-500">{t.patternPanelHint}</p>

              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {IDS_DETECTEURS_INTEGRES.map((id) => (
                  <label
                    key={id}
                    className="flex cursor-pointer items-center gap-1.5 text-sm text-ink-700"
                  >
                    <input
                      type="checkbox"
                      checked={motifsSelectionnes.has(id)}
                      onChange={() => toggleMotifIntegre(id)}
                      className="size-4 accent-gold-500"
                    />
                    {t.detectorLabels[id]}
                  </label>
                ))}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={texteLibre}
                  onChange={(e) => setTexteLibre(e.target.value)}
                  placeholder={t.freeTextPlaceholder}
                  aria-label={t.freeTextLabel}
                  className="flex-1 rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-gold-400"
                />
                <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-xs text-ink-600">
                  <input
                    type="checkbox"
                    checked={motEntier}
                    onChange={(e) => setMotEntier(e.target.checked)}
                    className="size-4 accent-gold-500"
                  />
                  {t.wholeWordLabel}
                </label>
              </div>

              <div className="flex flex-col gap-1">
                <input
                  type="text"
                  value={regexPerso}
                  onChange={(e) => {
                    setRegexPerso(e.target.value)
                    setRegexErreur('')
                  }}
                  placeholder={t.regexPlaceholder}
                  aria-label={t.regexLabel}
                  className="rounded-lg border border-ink-900/15 bg-white px-3 py-2 font-mono text-sm text-ink-900 outline-none focus:border-gold-400"
                />
                {regexErreur && <p className="text-xs text-red-600">{regexErreur}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={rechercherMotifs}
                  disabled={
                    rechercheEnCours ||
                    (motifsSelectionnes.size === 0 && !texteLibre.trim() && !regexPerso.trim())
                  }
                >
                  {rechercheEnCours ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Search className="size-4" />
                  )}
                  {rechercheEnCours ? t.searching : t.searchButton}
                </Button>

                {proposedBoxes.length > 0 && (
                  <button
                    onClick={removeProposed}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                  >
                    <Eraser className="size-3.5" />
                    {t.removeProposed}
                  </button>
                )}
              </div>

              {proposedBoxes.length > 0 && (
                <p className="text-xs font-medium text-ink-700">
                  {t.proposedSummary(proposedBoxes.length, proposedPages)}
                </p>
              )}
              {aucuneCorrespondance && proposedBoxes.length === 0 && (
                <p className="text-xs text-ink-500">{t.noMatches}</p>
              )}
              {pagesSansTexte.size > 0 && (
                <div className="flex items-start gap-2 rounded-lg bg-gold-400/10 px-3 py-2 text-xs text-ink-700">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-gold-600" />
                  <span>
                    {t.ocrHint}{' '}
                    <Link
                      to={withLang('/outils/ocr', lang)}
                      onClick={() => confierDernierDepot(withLang('/outils/ocr', lang))}
                      className="font-semibold text-gold-700 underline decoration-gold-400/50 underline-offset-2 hover:text-gold-600"
                    >
                      {t.ocrLink}
                    </Link>
                  </span>
                </div>
              )}
            </div>

            <p className="text-center text-xs text-ink-500">{t.dragHint}</p>

            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => changePage(-1)}
                  disabled={pageIndex === 0}
                  aria-label={t.prevPage}
                  className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-700">
                  {t.pageOf(pageIndex + 1, pageCount)}
                  {proposedOnCurrentPage > 0 && (
                    <span className="inline-flex items-center rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                      {proposedOnCurrentPage}
                    </span>
                  )}
                </span>
                <button
                  onClick={() => changePage(1)}
                  disabled={pageIndex === pageCount - 1}
                  aria-label={t.nextPage}
                  className="cursor-pointer rounded-full p-2 text-ink-500 transition hover:bg-vellum-100 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>

              <div className="relative mx-auto inline-block max-w-full">
                <div
                  ref={canvasHostRef}
                  className="overflow-hidden rounded-lg border border-ink-900/10 bg-vellum-100 shadow-card"
                />
                {pageLoading && (
                  <div className="absolute right-2 top-2 rounded-full bg-white/85 p-1.5 shadow-card">
                    <Loader2 className="size-4 animate-spin text-gold-500" />
                  </div>
                )}
                <div
                  ref={overlayRefCallback}
                  onPointerDown={overlayPointerDown}
                  onPointerMove={overlayPointerMove}
                  onPointerUp={overlayPointerUp}
                  className="absolute inset-0 touch-none select-none cursor-crosshair"
                >
                  {pageBoxes.map((b) => {
                    const estProposee = b.motif !== undefined
                    const libelleMotif = estProposee
                      ? (t.detectorLabels[b.motif as string] ?? b.motif)
                      : undefined
                    const infobulle =
                      estProposee && libelleMotif
                        ? t.matchTooltip(libelleMotif, b.texte ?? '')
                        : undefined
                    return (
                      <div
                        key={b.id}
                        className={`group absolute ${
                          estProposee
                            ? 'border-2 border-dashed border-blue-600'
                            : 'border border-red-600'
                        }`}
                        title={infobulle}
                        style={{
                          left: `${b.x * 100}%`,
                          top: `${b.y * 100}%`,
                          width: `${b.w * 100}%`,
                          height: `${b.h * 100}%`,
                          backgroundColor: estProposee ? 'rgba(0,0,0,0.35)' : '#000',
                        }}
                      >
                        <button
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation()
                            removeBox(b.id)
                          }}
                          aria-label={infobulle ?? t.removeZone}
                          className="absolute -right-2.5 -top-2.5 z-10 flex size-5 scale-0 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white opacity-0 shadow-card transition group-hover:scale-100 group-hover:opacity-100"
                        >
                          <X className="size-3" />
                        </button>
                      </div>
                    )
                  })}

                  {draftRect && (
                    <div
                      className="pointer-events-none absolute border border-red-600"
                      style={{
                        left: `${draftRect.x * 100}%`,
                        top: `${draftRect.y * 100}%`,
                        width: `${draftRect.w * 100}%`,
                        height: `${draftRect.h * 100}%`,
                        backgroundColor: '#000',
                        opacity: 0.55,
                      }}
                    />
                  )}
                </div>
              </div>

              <p className="text-sm text-ink-500">
                {t.zonesOnPage(pageBoxes.length, boxes.length)}
                {proposedOnCurrentPage > 0 && ` (${t.proposedOnPage(proposedOnCurrentPage)})`}
              </p>

              <div className="flex items-center gap-1">
                <button
                  onClick={undoLast}
                  disabled={boxes.length === 0}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Undo2 className="size-3.5" />
                  {t.undoLast}
                </button>
                <button
                  onClick={clearAll}
                  disabled={boxes.length === 0}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-500 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Eraser className="size-3.5" />
                  {t.clearAll}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-gold-400/40 bg-gold-400/10 px-4 py-3">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-gold-600" />
              <div className="text-sm text-ink-700">
                <p className="font-semibold text-ink-900">{t.redactedFinalTitle}</p>
                <p className="mt-1 text-ink-600">{t.redactedFinalBody}</p>
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3">
              <input
                type="checkbox"
                checked={toutesLesPages}
                onChange={(e) => setToutesLesPages(e.target.checked)}
                className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
              />
              <span>
                <span className="text-sm font-semibold text-ink-900">{t.allPagesLabel}</span>
                <span className="mt-0.5 block text-xs text-ink-500">{t.allPagesHint}</span>
              </span>
            </label>

            <div className="flex flex-col items-center gap-2">
              <Button variant="gold" onClick={apply} disabled={boxes.length === 0}>
                <Download className="size-4" />
                {t.applyButton}
              </Button>
              {boxes.length === 0 && <p className="text-xs text-ink-500">{t.noZonesHint}</p>}
              <p className="text-xs text-ink-500">{t.sizeSummary(formatBytes(bytes.byteLength), pageCount)}</p>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  )
}
