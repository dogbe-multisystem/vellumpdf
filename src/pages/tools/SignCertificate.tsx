/**
 * Signature cryptographique avec le certificat de l'utilisateur (PAdES).
 *
 * Le fichier .p12 et son mot de passe sont lus dans la page, jamais envoyés :
 * la clé privée est importée dans WebCrypto en mode non exportable, et tout
 * est relâché dès la signature produite (voir `effacerSecrets`). Le module de
 * cryptographie est chargé à la demande — il pèse trop lourd pour être dans
 * le lot commun.
 *
 * Le vocabulaire juridique est volontairement prudent : ce que produit cet
 * outil est une signature électronique AVANCÉE. Jamais qualifiée.
 */
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Check, Eraser, FileKey2, FileText, Info, ShieldAlert, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import {
  baseName,
  closePdfJsDoc,
  downloadBlob,
  loadPdf,
  openPdfJsDoc,
  readFileBytes,
  renderPageToCanvas,
} from '../../lib/pdf'
import { pdfDejaSigne } from '../../lib/pdfsig'
import { extraireParaphe, peindreFondCanevas, type ParapheExtrait } from '../../lib/paraphe'
import type { CertificatCharge } from '../../lib/pades'
import { langFromPath, type Lang } from '../../lib/i18n'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  NumberField,
  OptionRow,
  ResultPanel,
  SegmentedControl,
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

const tool = getTool('signer-certificat')!

const CANEVAS_L = 460
const CANEVAS_H = 170
const APERCU_L = 520
const ENCRE = '#1a3a8f'

/** Étiquettes de langue pour la date du cartouche, variantes suisses. */
const LOCALES: Record<Lang, string> = {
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

const DATE_LABEL: Record<Lang, string> = {
  fr: 'Date',
  de: 'Datum',
  it: 'Data',
  en: 'Date',
  es: 'Fecha',
  pt: 'Data',
  hi: 'तारीख़',
  ar: 'التاريخ',
  th: 'วันที่',
  ja: '日付',
  uk: 'Дата',
  ko: '날짜',
  ru: 'Дата',
  zh: '日期',
  pl: 'Data',
  tr: 'Tarih',
  id: 'Tanggal',
  nl: 'Datum',
  vi: 'Ngày',
}

type Apparence = 'visible' | 'invisible'

interface Placement {
  x: number
  y: number
}

interface Copy {
  dropLabel: string
  dropHint: string
  pageCountLabel: (n: number) => string
  removeFileAria: string
  alreadySignedTitle: string
  alreadySignedBody: string
  certSection: string
  certHint: string
  certPick: string
  certPicked: (nom: string) => string
  certPassword: string
  certPasswordPlaceholder: string
  certOpen: string
  certOpening: string
  certIdentity: string
  certIssuer: string
  certValidity: string
  certSerial: string
  certChain: (n: number) => string
  certChange: string
  legalTitle: string
  legalBody: string
  privacyNote: string
  detailsSection: string
  fieldName: string
  fieldReason: string
  fieldReasonPlaceholder: string
  fieldPlace: string
  fieldContact: string
  appearanceSection: string
  appearanceVisible: string
  appearanceInvisible: string
  appearanceHint: string
  drawLabel: string
  drawHint: string
  clearButton: string
  useDrawing: string
  drawingKept: string
  drawingDrop: string
  pageLabel: string
  pageHint: (n: number) => string
  widthLabel: string
  widthHint: (pct: number) => string
  placeInstruction: string
  previewAria: string
  previewAlt: string
  previewLoading: string
  boxAlt: string
  timestampSection: string
  timestampLabel: string
  timestampHint: string
  signButton: string
  busySigning: string
  resultTimestamped: (autorite: string) => string
  resultNoTimestamp: string
  resultAdvanced: string
  errors: {
    encrypted: string
    openInvalid: string
    certPassword: string
    certFormat: string
    certNoKey: string
    certNotRsa: string
    signFailed: string
    tooLarge: string
    noPlacement: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à signer',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    removeFileAria: 'Retirer',
    alreadySignedTitle: 'Ce document porte déjà une signature.',
    alreadySignedBody:
      'Ajouter une deuxième signature suppose une mise à jour incrémentale du fichier, que cette version ne réalise pas : elle invaliderait la première signature. Le document est laissé intact.',
    certSection: 'Votre certificat',
    certHint: 'Fichier .p12 ou .pfx. Il ne quitte pas cette page.',
    certPick: 'Choisir le fichier…',
    certPicked: (nom) => `Fichier choisi : ${nom}`,
    certPassword: 'Mot de passe du certificat',
    certPasswordPlaceholder: 'Le mot de passe du fichier .p12',
    certOpen: 'Ouvrir le certificat',
    certOpening: 'Ouverture du certificat…',
    certIdentity: 'Titulaire',
    certIssuer: 'Délivré par',
    certValidity: 'Valable du',
    certSerial: 'Numéro de série',
    certChain: (n) => `${n} certificat${n > 1 ? 's' : ''} dans la chaîne`,
    certChange: 'Choisir un autre certificat',
    legalTitle: 'Signature électronique avancée',
    legalBody:
      'Avec votre propre certificat, cet outil produit une signature électronique avancée. Une signature qualifiée au sens de la SCSE suisse (ZertES) ou du règlement eIDAS exige un certificat qualifié détenu sur un dispositif sécurisé — carte à puce, HSM — ou un service de confiance qualifié (Swisscom, SwissSign, QuoVadis) ; aucun navigateur, avec un fichier .p12, ne peut la produire. Convient aux documents internes, à la correspondance et aux contrats sans exigence de forme ; pas aux actes soumis à la forme écrite en droit suisse.',
    privacyNote:
      'Le PDF, le fichier .p12 et son mot de passe sont traités par votre appareil. Rien n’est enregistré, et tout est relâché dès la signature produite.',
    detailsSection: 'Mentions de la signature',
    fieldName: 'Nom affiché',
    fieldReason: 'Motif',
    fieldReasonPlaceholder: 'Ex. : approbation du contrat',
    fieldPlace: 'Lieu',
    fieldContact: 'Contact',
    appearanceSection: 'Apparence',
    appearanceVisible: 'Cartouche visible',
    appearanceInvisible: 'Signature invisible',
    appearanceHint:
      'Une signature invisible est tout aussi valable : elle scelle le document sans rien afficher sur la page.',
    drawLabel: 'Paraphe manuscrit (facultatif)',
    drawHint: 'Dessinez à la souris, au doigt ou au stylet ; il sera repris dans le cartouche.',
    clearButton: 'Effacer',
    useDrawing: 'Utiliser ce paraphe',
    drawingKept: 'Paraphe repris dans le cartouche.',
    drawingDrop: 'Retirer le paraphe',
    pageLabel: 'Page',
    pageHint: (n) => `sur ${n}`,
    widthLabel: 'Largeur du cartouche',
    widthHint: (pct) => `${pct}% de la largeur de page`,
    placeInstruction: 'Cliquez à l’endroit de la page où poser le cartouche.',
    previewAria: 'Aperçu de la page — cliquez pour placer le cartouche',
    previewAlt: 'Aperçu de la page à signer',
    previewLoading: 'Chargement de l’aperçu…',
    boxAlt: 'Emplacement du cartouche',
    timestampSection: 'Horodatage',
    timestampLabel: 'Ajouter un horodatage certifié (facultatif)',
    timestampHint:
      'Seuls 32 octets — l’empreinte de la signature — transitent par vellumpdf.ch vers une autorité d’horodatage. Jamais le document, jamais une page. Désactivé par défaut.',
    signButton: 'Signer et télécharger',
    busySigning: 'Signature du document…',
    resultTimestamped: (autorite) => `Signature horodatée${autorite ? ` par ${autorite}` : ''}.`,
    resultNoTimestamp:
      'L’autorité d’horodatage n’a pas répondu : le document est signé, mais sans horodatage.',
    resultAdvanced: 'Signature électronique avancée, au format PAdES.',
    errors: {
      encrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être signé.',
      openInvalid: 'Impossible d’ouvrir ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
      certPassword: 'Mot de passe refusé par le fichier de certificat.',
      certFormat: 'Ce fichier n’est pas un conteneur PKCS#12 (.p12 / .pfx) lisible.',
      certNoKey: 'Ce fichier ne contient pas de clé privée : il ne permet pas de signer.',
      certNotRsa: 'Seules les clés RSA sont prises en charge dans cette version.',
      signFailed: 'Impossible de signer ce document. Réessayez.',
      tooLarge: 'La signature dépasse la place réservée dans le document.',
      noPlacement: 'Cliquez d’abord sur la page pour placer le cartouche.',
    },
  },
  de: {
    dropLabel: 'PDF zum Signieren ablegen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    removeFileAria: 'Entfernen',
    alreadySignedTitle: 'Dieses Dokument trägt bereits eine Signatur.',
    alreadySignedBody:
      'Eine zweite Signatur setzt eine inkrementelle Aktualisierung der Datei voraus, die diese Version nicht vornimmt: Sie würde die erste Signatur ungültig machen. Das Dokument bleibt unverändert.',
    certSection: 'Ihr Zertifikat',
    certHint: 'Datei .p12 oder .pfx. Sie verlässt diese Seite nicht.',
    certPick: 'Datei wählen…',
    certPicked: (nom) => `Gewählte Datei: ${nom}`,
    certPassword: 'Passwort des Zertifikats',
    certPasswordPlaceholder: 'Das Passwort der .p12-Datei',
    certOpen: 'Zertifikat öffnen',
    certOpening: 'Zertifikat wird geöffnet…',
    certIdentity: 'Inhaber',
    certIssuer: 'Ausgestellt von',
    certValidity: 'Gültig ab',
    certSerial: 'Seriennummer',
    certChain: (n) => `${n} Zertifikat${n > 1 ? 'e' : ''} in der Kette`,
    certChange: 'Anderes Zertifikat wählen',
    legalTitle: 'Fortgeschrittene elektronische Signatur',
    legalBody:
      'Mit Ihrem eigenen Zertifikat erzeugt dieses Werkzeug eine fortgeschrittene elektronische Signatur. Eine qualifizierte Signatur nach dem Schweizer ZertES oder der eIDAS-Verordnung verlangt ein qualifiziertes Zertifikat auf einem sicheren Träger — Chipkarte, HSM — oder einen qualifizierten Vertrauensdienst (Swisscom, SwissSign, QuoVadis); kein Browser kann sie aus einer .p12-Datei erzeugen. Geeignet für interne Dokumente, Korrespondenz und Verträge ohne Formvorschrift; nicht für Rechtsgeschäfte, die nach schweizerischem Recht der Schriftform bedürfen.',
    privacyNote:
      'Das PDF, die .p12-Datei und ihr Passwort werden auf Ihrem Gerät verarbeitet. Nichts wird gespeichert, und alles wird nach der Signatur freigegeben.',
    detailsSection: 'Angaben zur Signatur',
    fieldName: 'Angezeigter Name',
    fieldReason: 'Grund',
    fieldReasonPlaceholder: 'z. B. Genehmigung des Vertrags',
    fieldPlace: 'Ort',
    fieldContact: 'Kontakt',
    appearanceSection: 'Darstellung',
    appearanceVisible: 'Sichtbares Feld',
    appearanceInvisible: 'Unsichtbare Signatur',
    appearanceHint:
      'Eine unsichtbare Signatur ist ebenso gültig: Sie versiegelt das Dokument, ohne etwas auf der Seite anzuzeigen.',
    drawLabel: 'Handschriftliches Kürzel (optional)',
    drawHint: 'Zeichnen Sie mit Maus, Finger oder Stift; es erscheint im Signaturfeld.',
    clearButton: 'Löschen',
    useDrawing: 'Dieses Kürzel verwenden',
    drawingKept: 'Kürzel wird im Signaturfeld angezeigt.',
    drawingDrop: 'Kürzel entfernen',
    pageLabel: 'Seite',
    pageHint: (n) => `von ${n}`,
    widthLabel: 'Breite des Feldes',
    widthHint: (pct) => `${pct}% der Seitenbreite`,
    placeInstruction: 'Klicken Sie an die Stelle der Seite, an der das Feld stehen soll.',
    previewAria: 'Seitenvorschau — klicken, um das Feld zu platzieren',
    previewAlt: 'Vorschau der zu signierenden Seite',
    previewLoading: 'Vorschau wird geladen…',
    boxAlt: 'Position des Signaturfeldes',
    timestampSection: 'Zeitstempel',
    timestampLabel: 'Zertifizierten Zeitstempel hinzufügen (optional)',
    timestampHint:
      'Nur 32 Bytes — der Hashwert der Signatur — laufen über vellumpdf.ch zu einer Zeitstempelbehörde. Nie das Dokument, nie eine Seite. Standardmässig ausgeschaltet.',
    signButton: 'Signieren und herunterladen',
    busySigning: 'Dokument wird signiert…',
    resultTimestamped: (autorite) =>
      `Signatur mit Zeitstempel${autorite ? ` von ${autorite}` : ''}.`,
    resultNoTimestamp:
      'Die Zeitstempelbehörde hat nicht geantwortet: Das Dokument ist signiert, aber ohne Zeitstempel.',
    resultAdvanced: 'Fortgeschrittene elektronische Signatur im PAdES-Format.',
    errors: {
      encrypted: 'Diese Datei ist passwortgeschützt und kann nicht signiert werden.',
      openInvalid:
        'Dieses PDF kann nicht geöffnet werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
      certPassword: 'Das Passwort wurde von der Zertifikatsdatei abgelehnt.',
      certFormat: 'Diese Datei ist kein lesbarer PKCS#12-Container (.p12 / .pfx).',
      certNoKey: 'Diese Datei enthält keinen privaten Schlüssel und erlaubt kein Signieren.',
      certNotRsa: 'In dieser Version werden nur RSA-Schlüssel unterstützt.',
      signFailed: 'Dieses Dokument kann nicht signiert werden. Versuchen Sie es erneut.',
      tooLarge: 'Die Signatur überschreitet den im Dokument reservierten Platz.',
      noPlacement: 'Klicken Sie zuerst auf die Seite, um das Feld zu platzieren.',
    },
  },
  it: {
    dropLabel: 'Trascini qui il PDF da firmare',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    removeFileAria: 'Rimuovere',
    alreadySignedTitle: 'Questo documento contiene già una firma.',
    alreadySignedBody:
      'Aggiungere una seconda firma richiede un aggiornamento incrementale del file, che questa versione non esegue: invaliderebbe la prima firma. Il documento resta intatto.',
    certSection: 'Il Suo certificato',
    certHint: 'File .p12 o .pfx. Non lascia questa pagina.',
    certPick: 'Scegliere il file…',
    certPicked: (nom) => `File scelto: ${nom}`,
    certPassword: 'Password del certificato',
    certPasswordPlaceholder: 'La password del file .p12',
    certOpen: 'Aprire il certificato',
    certOpening: 'Apertura del certificato…',
    certIdentity: 'Titolare',
    certIssuer: 'Rilasciato da',
    certValidity: 'Valido dal',
    certSerial: 'Numero di serie',
    certChain: (n) => `${n} certificat${n > 1 ? 'i' : 'o'} nella catena`,
    certChange: 'Scegliere un altro certificato',
    legalTitle: 'Firma elettronica avanzata',
    legalBody:
      'Con il Suo certificato personale questo strumento produce una firma elettronica avanzata. Una firma qualificata ai sensi della legge svizzera sulla firma elettronica (ZertES) o del regolamento eIDAS richiede un certificato qualificato custodito su un dispositivo sicuro — smart card, HSM — oppure un servizio fiduciario qualificato (Swisscom, SwissSign, QuoVadis); nessun browser può produrla a partire da un file .p12. Adatta a documenti interni, corrispondenza e contratti senza requisiti di forma; non ad atti soggetti alla forma scritta nel diritto svizzero.',
    privacyNote:
      'Il PDF, il file .p12 e la sua password sono elaborati dal Suo dispositivo. Nulla viene conservato e tutto viene rilasciato una volta prodotta la firma.',
    detailsSection: 'Indicazioni della firma',
    fieldName: 'Nome visualizzato',
    fieldReason: 'Motivo',
    fieldReasonPlaceholder: 'Es.: approvazione del contratto',
    fieldPlace: 'Luogo',
    fieldContact: 'Contatto',
    appearanceSection: 'Aspetto',
    appearanceVisible: 'Riquadro visibile',
    appearanceInvisible: 'Firma invisibile',
    appearanceHint:
      'Una firma invisibile è altrettanto valida: sigilla il documento senza mostrare nulla sulla pagina.',
    drawLabel: 'Sigla autografa (facoltativa)',
    drawHint: 'Disegni con il mouse, il dito o la penna; comparirà nel riquadro.',
    clearButton: 'Cancellare',
    useDrawing: 'Usare questa sigla',
    drawingKept: 'Sigla ripresa nel riquadro.',
    drawingDrop: 'Rimuovere la sigla',
    pageLabel: 'Pagina',
    pageHint: (n) => `su ${n}`,
    widthLabel: 'Larghezza del riquadro',
    widthHint: (pct) => `${pct}% della larghezza della pagina`,
    placeInstruction: 'Clicchi sul punto della pagina in cui collocare il riquadro.',
    previewAria: 'Anteprima della pagina — clicchi per collocare il riquadro',
    previewAlt: 'Anteprima della pagina da firmare',
    previewLoading: 'Caricamento dell’anteprima…',
    boxAlt: 'Posizione del riquadro',
    timestampSection: 'Marca temporale',
    timestampLabel: 'Aggiungere una marca temporale certificata (facoltativa)',
    timestampHint:
      'Solo 32 byte — l’impronta della firma — transitano da vellumpdf.ch verso un’autorità di marcatura temporale. Mai il documento, mai una pagina. Disattivata per impostazione predefinita.',
    signButton: 'Firmare e scaricare',
    busySigning: 'Firma del documento…',
    resultTimestamped: (autorite) =>
      `Firma con marca temporale${autorite ? ` di ${autorite}` : ''}.`,
    resultNoTimestamp:
      'L’autorità di marcatura temporale non ha risposto: il documento è firmato, ma senza marca temporale.',
    resultAdvanced: 'Firma elettronica avanzata, in formato PAdES.',
    errors: {
      encrypted: 'Questo file è protetto da password e non può essere firmato.',
      openInvalid: 'Impossibile aprire questo PDF. Verifichi che si tratti di un file valido.',
      certPassword: 'Password rifiutata dal file del certificato.',
      certFormat: 'Questo file non è un contenitore PKCS#12 (.p12 / .pfx) leggibile.',
      certNoKey: 'Questo file non contiene una chiave privata: non permette di firmare.',
      certNotRsa: 'In questa versione sono supportate soltanto le chiavi RSA.',
      signFailed: 'Impossibile firmare questo documento. Riprovi.',
      tooLarge: 'La firma supera lo spazio riservato nel documento.',
      noPlacement: 'Clicchi prima sulla pagina per collocare il riquadro.',
    },
  },
  en: {
    dropLabel: 'Drop the PDF you want to sign',
    dropHint: 'or click to browse your files',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    removeFileAria: 'Remove',
    alreadySignedTitle: 'This document already carries a signature.',
    alreadySignedBody:
      'Adding a second signature requires an incremental update of the file, which this version does not perform: it would invalidate the first signature. The document is left untouched.',
    certSection: 'Your certificate',
    certHint: 'A .p12 or .pfx file. It does not leave this page.',
    certPick: 'Choose the file…',
    certPicked: (nom) => `Chosen file: ${nom}`,
    certPassword: 'Certificate password',
    certPasswordPlaceholder: 'The password of the .p12 file',
    certOpen: 'Open the certificate',
    certOpening: 'Opening the certificate…',
    certIdentity: 'Holder',
    certIssuer: 'Issued by',
    certValidity: 'Valid from',
    certSerial: 'Serial number',
    certChain: (n) => `${n} certificate${n > 1 ? 's' : ''} in the chain`,
    certChange: 'Choose another certificate',
    legalTitle: 'Advanced electronic signature',
    legalBody:
      'With your own certificate, this tool produces an advanced electronic signature. A qualified signature under the Swiss ZertES or the EU eIDAS regulation requires a qualified certificate held on a secure device — smart card, HSM — or a qualified trust service (Swisscom, SwissSign, QuoVadis); no browser can produce one from a .p12 file. Suitable for internal documents, correspondence and contracts with no formal requirement; not for acts that require the written form under Swiss law.',
    privacyNote:
      'The PDF, the .p12 file and its password are processed by your device. Nothing is stored, and everything is released once the signature is produced.',
    detailsSection: 'Signature details',
    fieldName: 'Displayed name',
    fieldReason: 'Reason',
    fieldReasonPlaceholder: 'e.g. approval of the contract',
    fieldPlace: 'Place',
    fieldContact: 'Contact',
    appearanceSection: 'Appearance',
    appearanceVisible: 'Visible box',
    appearanceInvisible: 'Invisible signature',
    appearanceHint:
      'An invisible signature is just as valid: it seals the document without showing anything on the page.',
    drawLabel: 'Handwritten initials (optional)',
    drawHint: 'Draw with a mouse, a finger or a stylus; they appear inside the box.',
    clearButton: 'Clear',
    useDrawing: 'Use these initials',
    drawingKept: 'Initials carried into the box.',
    drawingDrop: 'Remove the initials',
    pageLabel: 'Page',
    pageHint: (n) => `of ${n}`,
    widthLabel: 'Box width',
    widthHint: (pct) => `${pct}% of page width`,
    placeInstruction: 'Click where on the page you want to place the box.',
    previewAria: 'Page preview — click to place the box',
    previewAlt: 'Preview of the page to sign',
    previewLoading: 'Loading preview…',
    boxAlt: 'Position of the signature box',
    timestampSection: 'Timestamp',
    timestampLabel: 'Add a certified timestamp (optional)',
    timestampHint:
      'Only 32 bytes — the hash of the signature — travel through vellumpdf.ch to a timestamp authority. Never the document, never a page. Off by default.',
    signButton: 'Sign and download',
    busySigning: 'Signing the document…',
    resultTimestamped: (autorite) => `Signature timestamped${autorite ? ` by ${autorite}` : ''}.`,
    resultNoTimestamp:
      'The timestamp authority did not answer: the document is signed, but without a timestamp.',
    resultAdvanced: 'Advanced electronic signature, in PAdES format.',
    errors: {
      encrypted: 'This file is password-protected and can’t be signed.',
      openInvalid: 'This PDF can’t be opened. Check that it’s a valid file.',
      certPassword: 'The password was refused by the certificate file.',
      certFormat: 'This file is not a readable PKCS#12 container (.p12 / .pfx).',
      certNoKey: 'This file holds no private key: it cannot sign.',
      certNotRsa: 'Only RSA keys are supported in this version.',
      signFailed: 'This document can’t be signed. Please try again.',
      tooLarge: 'The signature exceeds the space reserved in the document.',
      noPlacement: 'Click on the page first to place the box.',
    },
  },
  es: {
    dropLabel: 'Arrastre aquí el PDF que desea firmar',
    dropHint: 'o haga clic para explorar sus archivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    removeFileAria: 'Quitar',
    alreadySignedTitle: 'Este documento ya contiene una firma.',
    alreadySignedBody:
      'Añadir una segunda firma requiere una actualización incremental del archivo, que esta versión no realiza: invalidaría la primera firma. El documento se deja intacto.',
    certSection: 'Su certificado',
    certHint: 'Archivo .p12 o .pfx. No sale de esta página.',
    certPick: 'Elegir el archivo…',
    certPicked: (nom) => `Archivo elegido: ${nom}`,
    certPassword: 'Contraseña del certificado',
    certPasswordPlaceholder: 'La contraseña del archivo .p12',
    certOpen: 'Abrir el certificado',
    certOpening: 'Abriendo el certificado…',
    certIdentity: 'Titular',
    certIssuer: 'Emitido por',
    certValidity: 'Válido desde',
    certSerial: 'Número de serie',
    certChain: (n) => `${n} certificado${n !== 1 ? 's' : ''} en la cadena`,
    certChange: 'Elegir otro certificado',
    legalTitle: 'Firma electrónica avanzada',
    legalBody:
      'Con su propio certificado, esta herramienta produce una firma electrónica avanzada. Una firma cualificada en el sentido de la ley suiza de firma electrónica (ZertES) o del reglamento eIDAS exige un certificado cualificado guardado en un dispositivo seguro — tarjeta chip, HSM — o un servicio de confianza cualificado (Swisscom, SwissSign, QuoVadis); ningún navegador, con un archivo .p12, puede producirla. Adecuada para documentos internos, correspondencia y contratos sin exigencia de forma; no para actos sujetos a la forma escrita en el derecho suizo.',
    privacyNote:
      'El PDF, el archivo .p12 y su contraseña se procesan en su equipo. Nada se guarda, y todo se libera en cuanto se produce la firma.',
    detailsSection: 'Datos de la firma',
    fieldName: 'Nombre mostrado',
    fieldReason: 'Motivo',
    fieldReasonPlaceholder: 'Ej.: aprobación del contrato',
    fieldPlace: 'Lugar',
    fieldContact: 'Contacto',
    appearanceSection: 'Aspecto',
    appearanceVisible: 'Recuadro visible',
    appearanceInvisible: 'Firma invisible',
    appearanceHint:
      'Una firma invisible es igualmente válida: sella el documento sin mostrar nada en la página.',
    drawLabel: 'Rúbrica manuscrita (opcional)',
    drawHint: 'Dibuje con el mouse, el dedo o un lápiz óptico; se incluirá en el recuadro.',
    clearButton: 'Borrar',
    useDrawing: 'Usar esta rúbrica',
    drawingKept: 'Rúbrica incluida en el recuadro.',
    drawingDrop: 'Quitar la rúbrica',
    pageLabel: 'Página',
    pageHint: (n) => `de ${n}`,
    widthLabel: 'Ancho del recuadro',
    widthHint: (pct) => `${pct}% del ancho de página`,
    placeInstruction: 'Haga clic en el lugar de la página donde desea colocar el recuadro.',
    previewAria: 'Vista previa de la página — haga clic para colocar el recuadro',
    previewAlt: 'Vista previa de la página que se va a firmar',
    previewLoading: 'Cargando la vista previa…',
    boxAlt: 'Ubicación del recuadro',
    timestampSection: 'Sellado de tiempo',
    timestampLabel: 'Añadir un sellado de tiempo certificado (opcional)',
    timestampHint:
      'Solo 32 bytes — la huella de la firma — pasan por vellumpdf.ch hacia una autoridad de sellado de tiempo. Nunca el documento, nunca una página. Desactivado de forma predeterminada.',
    signButton: 'Firmar y descargar',
    busySigning: 'Firmando el documento…',
    resultTimestamped: (autorite) => `Firma con sello de tiempo${autorite ? ` de ${autorite}` : ''}.`,
    resultNoTimestamp:
      'La autoridad de sellado de tiempo no respondió: el documento está firmado, pero sin sello de tiempo.',
    resultAdvanced: 'Firma electrónica avanzada, en formato PAdES.',
    errors: {
      encrypted: 'Este archivo está protegido con contraseña y no se puede firmar.',
      openInvalid: 'No se puede abrir este PDF. Compruebe que se trata de un archivo válido.',
      certPassword: 'Contraseña rechazada por el archivo de certificado.',
      certFormat: 'Este archivo no es un contenedor PKCS#12 (.p12 / .pfx) legible.',
      certNoKey: 'Este archivo no contiene una clave privada: no permite firmar.',
      certNotRsa: 'En esta versión solo se admiten claves RSA.',
      signFailed: 'No se puede firmar este documento. Vuelva a intentarlo.',
      tooLarge: 'La firma supera el espacio reservado en el documento.',
      noPlacement: 'Haga clic primero en la página para colocar el recuadro.',
    },
  },
  pt: {
    dropLabel: 'Arraste para cá o PDF que deseja assinar',
    dropHint: 'ou clique para procurar seus arquivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    removeFileAria: 'Remover',
    alreadySignedTitle: 'Este documento já contém uma assinatura.',
    alreadySignedBody:
      'Adicionar uma segunda assinatura exige uma atualização incremental do arquivo, que esta versão não realiza: ela invalidaria a primeira assinatura. O documento é deixado intacto.',
    certSection: 'O seu certificado',
    certHint: 'Arquivo .p12 ou .pfx. Ele não sai desta página.',
    certPick: 'Escolher o arquivo…',
    certPicked: (nom) => `Arquivo escolhido: ${nom}`,
    certPassword: 'Senha do certificado',
    certPasswordPlaceholder: 'A senha do arquivo .p12',
    certOpen: 'Abrir o certificado',
    certOpening: 'Abrindo o certificado…',
    certIdentity: 'Titular',
    certIssuer: 'Emitido por',
    certValidity: 'Válido desde',
    certSerial: 'Número de série',
    certChain: (n) => `${n} certificado${n !== 1 ? 's' : ''} na cadeia`,
    certChange: 'Escolher outro certificado',
    legalTitle: 'Assinatura eletrônica avançada',
    legalBody:
      'Com o seu próprio certificado, esta ferramenta produz uma assinatura eletrônica avançada. Uma assinatura qualificada no sentido da lei suíça sobre a assinatura eletrônica (ZertES) ou do regulamento europeu eIDAS exige um certificado qualificado guardado em um dispositivo seguro — cartão com chip, HSM — ou um serviço de confiança qualificado (Swisscom, SwissSign, QuoVadis); nenhum navegador consegue produzi-la a partir de um arquivo .p12. Adequada para documentos internos, correspondência e contratos sem exigência de forma; não para atos sujeitos à forma escrita no direito suíço.',
    privacyNote:
      'O PDF, o arquivo .p12 e a sua senha são processados no seu computador. Nada é guardado, e tudo é liberado assim que a assinatura é produzida.',
    detailsSection: 'Dados da assinatura',
    fieldName: 'Nome exibido',
    fieldReason: 'Motivo',
    fieldReasonPlaceholder: 'Ex.: aprovação do contrato',
    fieldPlace: 'Local',
    fieldContact: 'Contato',
    appearanceSection: 'Aparência',
    appearanceVisible: 'Quadro visível',
    appearanceInvisible: 'Assinatura invisível',
    appearanceHint:
      'Uma assinatura invisível é igualmente válida: ela sela o documento sem exibir nada na página.',
    drawLabel: 'Rubrica manuscrita (opcional)',
    drawHint: 'Desenhe com o mouse, o dedo ou uma caneta; ela será incluída no quadro.',
    clearButton: 'Apagar',
    useDrawing: 'Usar esta rubrica',
    drawingKept: 'Rubrica incluída no quadro.',
    drawingDrop: 'Remover a rubrica',
    pageLabel: 'Página',
    pageHint: (n) => `de ${n}`,
    widthLabel: 'Largura do quadro',
    widthHint: (pct) => `${pct}% da largura da página`,
    placeInstruction: 'Clique no local da página onde deseja colocar o quadro.',
    previewAria: 'Pré-visualização da página — clique para posicionar o quadro',
    previewAlt: 'Pré-visualização da página a assinar',
    previewLoading: 'Carregando a pré-visualização…',
    boxAlt: 'Posição do quadro',
    timestampSection: 'Carimbo de tempo',
    timestampLabel: 'Adicionar um carimbo de tempo certificado (opcional)',
    timestampHint:
      'Somente 32 bytes — a impressão digital da assinatura — passam por vellumpdf.ch até uma autoridade de carimbo de tempo. Nunca o documento, nunca uma página. Desativado por padrão.',
    signButton: 'Assinar e baixar',
    busySigning: 'Assinando o documento…',
    resultTimestamped: (autorite) => `Assinatura com carimbo de tempo${autorite ? ` de ${autorite}` : ''}.`,
    resultNoTimestamp:
      'A autoridade de carimbo de tempo não respondeu: o documento está assinado, mas sem carimbo de tempo.',
    resultAdvanced: 'Assinatura eletrônica avançada, no formato PAdES.',
    errors: {
      encrypted: 'Este arquivo está protegido por senha e não pode ser assinado.',
      openInvalid: 'Não é possível abrir este PDF. Verifique se é um arquivo válido.',
      certPassword: 'Senha recusada pelo arquivo do certificado.',
      certFormat: 'Este arquivo não é um contêiner PKCS#12 (.p12 / .pfx) legível.',
      certNoKey: 'Este arquivo não contém uma chave privada: ele não permite assinar.',
      certNotRsa: 'Nesta versão, somente chaves RSA são aceitas.',
      signFailed: 'Não foi possível assinar este documento. Tente novamente.',
      tooLarge: 'A assinatura excede o espaço reservado no documento.',
      noPlacement: 'Clique primeiro na página para posicionar o quadro.',
    },
  },
  hi: {
    dropLabel: 'हस्ताक्षर करने वाली PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    removeFileAria: 'हटाएँ',
    alreadySignedTitle: 'इस दस्तावेज़ पर पहले से एक हस्ताक्षर है।',
    alreadySignedBody:
      'दूसरा हस्ताक्षर जोड़ने के लिए फ़ाइल का क्रमिक अपडेट करना पड़ेगा, जो यह संस्करण नहीं करता: वह पहले हस्ताक्षर को अमान्य कर देगा। दस्तावेज़ को जस का तस छोड़ा गया है।',
    certSection: 'आपका प्रमाणपत्र',
    certHint: '.p12 या .pfx फ़ाइल। वह इस पृष्ठ से बाहर नहीं जाती।',
    certPick: 'फ़ाइल चुनें…',
    certPicked: (nom) => `चुनी गई फ़ाइल: ${nom}`,
    certPassword: 'प्रमाणपत्र का पासवर्ड',
    certPasswordPlaceholder: '.p12 फ़ाइल का पासवर्ड',
    certOpen: 'प्रमाणपत्र खोलें',
    certOpening: 'प्रमाणपत्र खुल रहा है…',
    certIdentity: 'धारक',
    certIssuer: 'जारीकर्ता',
    certValidity: 'इस अवधि के लिए मान्य',
    certSerial: 'क्रम संख्या',
    certChain: (n) => `श्रृंखला में ${n} प्रमाणपत्र`,
    certChange: 'दूसरा प्रमाणपत्र चुनें',
    legalTitle: 'उन्नत इलेक्ट्रॉनिक हस्ताक्षर',
    legalBody:
      'आपके अपने प्रमाणपत्र के साथ, यह टूल एक उन्नत इलेक्ट्रॉनिक हस्ताक्षर बनाता है। स्विस SCSE (ZertES) या eIDAS विनियम के अर्थ में योग्य हस्ताक्षर के लिए किसी सुरक्षित उपकरण — स्मार्ट कार्ड, HSM — पर रखा योग्य प्रमाणपत्र, या कोई योग्य विश्वास सेवा (Swisscom, SwissSign, QuoVadis) चाहिए; .p12 फ़ाइल के साथ कोई भी ब्राउज़र उसे नहीं बना सकता। आंतरिक दस्तावेज़ों, पत्राचार और बिना रूप-विशेष की ज़रूरत वाले अनुबंधों के लिए उपयुक्त; स्विस क़ानून में लिखित रूप की ज़रूरत वाले कृत्यों के लिए नहीं।',
    privacyNote:
      'PDF, .p12 फ़ाइल और उसका पासवर्ड आपके डिवाइस पर प्रोसेस होते हैं। कुछ भी सहेजा नहीं जाता, और हस्ताक्षर बनते ही सब कुछ छोड़ दिया जाता है।',
    detailsSection: 'हस्ताक्षर का विवरण',
    fieldName: 'दिखाया जाने वाला नाम',
    fieldReason: 'कारण',
    fieldReasonPlaceholder: 'जैसे: अनुबंध की स्वीकृति',
    fieldPlace: 'स्थान',
    fieldContact: 'संपर्क',
    appearanceSection: 'रूप',
    appearanceVisible: 'दिखने वाला बॉक्स',
    appearanceInvisible: 'अदृश्य हस्ताक्षर',
    appearanceHint:
      'अदृश्य हस्ताक्षर उतना ही मान्य है: वह पृष्ठ पर कुछ दिखाए बिना दस्तावेज़ को सील करता है।',
    drawLabel: 'हाथ के आद्याक्षर (वैकल्पिक)',
    drawHint: 'माउस, उँगली या स्टाइलस से ड्रॉ करें; वह बॉक्स में ले लिया जाएगा।',
    clearButton: 'मिटाएँ',
    useDrawing: 'इन आद्याक्षरों का इस्तेमाल करें',
    drawingKept: 'आद्याक्षर बॉक्स में ले लिए गए।',
    drawingDrop: 'आद्याक्षर हटाएँ',
    pageLabel: 'पृष्ठ',
    pageHint: (n) => `/ ${n}`,
    widthLabel: 'बॉक्स की चौड़ाई',
    widthHint: (pct) => `पृष्ठ की चौड़ाई का ${pct}%`,
    placeInstruction: 'पृष्ठ पर जिस जगह बॉक्स रखना है, वहाँ क्लिक करें।',
    previewAria: 'पृष्ठ का प्रीव्यू — बॉक्स रखने के लिए क्लिक करें',
    previewAlt: 'हस्ताक्षर करने वाले पृष्ठ का प्रीव्यू',
    previewLoading: 'प्रीव्यू लोड हो रहा है…',
    boxAlt: 'बॉक्स की जगह',
    timestampSection: 'टाइमस्टैंप',
    timestampLabel: 'प्रमाणित टाइमस्टैंप जोड़ें (वैकल्पिक)',
    timestampHint:
      'सिर्फ़ 32 बाइट — हस्ताक्षर का फ़िंगरप्रिंट — vellumpdf.ch से होकर किसी टाइमस्टैंप प्राधिकरण तक जाते हैं। दस्तावेज़ कभी नहीं, कोई पृष्ठ कभी नहीं। डिफ़ॉल्ट रूप से बंद।',
    signButton: 'हस्ताक्षर करें और डाउनलोड करें',
    busySigning: 'दस्तावेज़ पर हस्ताक्षर हो रहा है…',
    resultTimestamped: (autorite) => `हस्ताक्षर पर टाइमस्टैंप लगा${autorite ? ` (${autorite} द्वारा)` : ''}।`,
    resultNoTimestamp:
      'टाइमस्टैंप प्राधिकरण ने जवाब नहीं दिया: दस्तावेज़ पर हस्ताक्षर हो गया है, पर बिना टाइमस्टैंप के।',
    resultAdvanced: 'उन्नत इलेक्ट्रॉनिक हस्ताक्षर, PAdES फ़ॉर्मेट में।',
    errors: {
      encrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और इस पर हस्ताक्षर नहीं किया जा सकता।',
      openInvalid: 'यह PDF खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
      certPassword: 'प्रमाणपत्र फ़ाइल ने पासवर्ड अस्वीकार कर दिया।',
      certFormat: 'यह फ़ाइल पढ़ने योग्य PKCS#12 (.p12 / .pfx) कंटेनर नहीं है।',
      certNoKey: 'इस फ़ाइल में निजी कुंजी नहीं है: इससे हस्ताक्षर नहीं किया जा सकता।',
      certNotRsa: 'इस संस्करण में सिर्फ़ RSA कुंजियाँ समर्थित हैं।',
      signFailed: 'इस दस्तावेज़ पर हस्ताक्षर नहीं किया जा सका। फिर से कोशिश करें।',
      tooLarge: 'हस्ताक्षर दस्तावेज़ में आरक्षित जगह से बड़ा है।',
      noPlacement: 'पहले पृष्ठ पर क्लिक करके बॉक्स की जगह चुनें।',
    },
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد توقيعه',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    removeFileAria: 'إزالة',
    alreadySignedTitle: 'يحمل هذا المستند توقيعًا بالفعل.',
    alreadySignedBody:
      'تتطلب إضافة توقيع ثانٍ تحديثًا تزايديًا للملف، وهو ما لا يجريه هذا الإصدار: فهو سيُبطل التوقيع الأول. يُترك المستند كما هو.',
    certSection: 'شهادتك',
    certHint: 'ملف .p12 أو .pfx. لا يغادر هذه الصفحة.',
    certPick: 'اختيار الملف…',
    certPicked: (nom) => `الملف المختار: ${nom}`,
    certPassword: 'كلمة مرور الشهادة',
    certPasswordPlaceholder: 'كلمة مرور ملف .p12',
    certOpen: 'فتح الشهادة',
    certOpening: 'جارٍ فتح الشهادة…',
    certIdentity: 'صاحب الشهادة',
    certIssuer: 'صادرة عن',
    certValidity: 'صالحة من',
    certSerial: 'الرقم التسلسلي',
    certChain: (n) => `الشهادات في السلسلة: ${n}`,
    certChange: 'اختيار شهادة أخرى',
    legalTitle: 'التوقيع الإلكتروني المتقدم',
    legalBody:
      'بشهادتك الخاصة، تنتج هذه الأداة توقيعًا إلكترونيًا متقدمًا. أما التوقيع المؤهَّل بمفهوم قانون التوقيع الإلكتروني السويسري (ZertES) أو لائحة eIDAS فيتطلب شهادة مؤهَّلة محفوظة على جهاز آمن — بطاقة ذكية أو HSM — أو خدمة ثقة مؤهَّلة (Swisscom وSwissSign وQuoVadis)؛ ولا يستطيع أي متصفح، مع ملف .p12، إنتاجه. يناسب المستندات الداخلية والمراسلات والعقود التي لا تشترط شكلًا معينًا؛ ولا يناسب الأعمال الخاضعة لشرط الكتابة في القانون السويسري.',
    privacyNote:
      'يُعالَج كل من ملف PDF وملف .p12 وكلمة مروره على جهازك. لا يُحفظ شيء، ويُحرَّر كل شيء بمجرد إنتاج التوقيع.',
    detailsSection: 'بيانات التوقيع',
    fieldName: 'الاسم المعروض',
    fieldReason: 'السبب',
    fieldReasonPlaceholder: 'مثلًا: الموافقة على العقد',
    fieldPlace: 'المكان',
    fieldContact: 'جهة الاتصال',
    appearanceSection: 'المظهر',
    appearanceVisible: 'إطار مرئي',
    appearanceInvisible: 'توقيع غير مرئي',
    appearanceHint:
      'التوقيع غير المرئي صالح بالقدر نفسه: يختم المستند دون عرض أي شيء على الصفحة.',
    drawLabel: 'توقيع مختصر بخط اليد (اختياري)',
    drawHint: 'ارسم بالفأرة أو بالإصبع أو بالقلم؛ وسيُدرج في الإطار.',
    clearButton: 'مسح',
    useDrawing: 'استخدام هذا التوقيع المختصر',
    drawingKept: 'أُدرج التوقيع المختصر في الإطار.',
    drawingDrop: 'إزالة التوقيع المختصر',
    pageLabel: 'الصفحة',
    pageHint: (n) => `من ${n}`,
    widthLabel: 'عرض الإطار',
    widthHint: (pct) => `${pct}% من عرض الصفحة`,
    placeInstruction: 'انقر على موضع الصفحة الذي تريد وضع الإطار فيه.',
    previewAria: 'معاينة الصفحة — انقر لوضع الإطار',
    previewAlt: 'معاينة الصفحة المراد توقيعها',
    previewLoading: 'جارٍ تحميل المعاينة…',
    boxAlt: 'موضع الإطار',
    timestampSection: 'الختم الزمني',
    timestampLabel: 'إضافة ختم زمني موثَّق (اختياري)',
    timestampHint:
      'لا يمر عبر vellumpdf.ch إلى جهة الختم الزمني سوى 32 بايتًا — بصمة التوقيع. ولا يمر المستند أبدًا، ولا أي صفحة. معطّل افتراضيًا.',
    signButton: 'توقيع وتنزيل',
    busySigning: 'جارٍ توقيع المستند…',
    resultTimestamped: (autorite) => `توقيع مختوم زمنيًا${autorite ? ` لدى ${autorite}` : ''}.`,
    resultNoTimestamp:
      'لم ترد جهة الختم الزمني: المستند موقَّع، لكن بلا ختم زمني.',
    resultAdvanced: 'توقيع إلكتروني متقدم، بصيغة PAdES.',
    errors: {
      encrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن توقيعه.',
      openInvalid: 'تعذّر فتح ملف PDF هذا. تأكد من أنه ملف صالح.',
      certPassword: 'رفض ملف الشهادة كلمة المرور.',
      certFormat: 'هذا الملف ليس حاوية PKCS#12 (.p12 / .pfx) قابلة للقراءة.',
      certNoKey: 'لا يحتوي هذا الملف على مفتاح خاص: ولا يتيح التوقيع.',
      certNotRsa: 'لا تُدعم في هذا الإصدار سوى مفاتيح RSA.',
      signFailed: 'تعذّر توقيع هذا المستند. أعد المحاولة.',
      tooLarge: 'يتجاوز التوقيع المساحة المحجوزة في المستند.',
      noPlacement: 'انقر أولًا على الصفحة لوضع الإطار.',
    },
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการลงนาม',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageCountLabel: (n) => `${n} หน้า`,
    removeFileAria: 'นำออก',
    alreadySignedTitle: 'เอกสารนี้มีลายมือชื่ออยู่แล้ว',
    alreadySignedBody:
      'การเพิ่มลายมือชื่อที่สองต้องอัปเดตไฟล์แบบเพิ่มเติม ซึ่งเวอร์ชันนี้ทำไม่ได้ เพราะจะทำให้ลายมือชื่อแรกใช้ไม่ได้ เอกสารจึงถูกปล่อยไว้ตามเดิม',
    certSection: 'ใบรับรองของคุณ',
    certHint: 'ไฟล์ .p12 หรือ .pfx ไฟล์นี้ไม่ออกจากหน้านี้',
    certPick: 'เลือกไฟล์…',
    certPicked: (nom) => `ไฟล์ที่เลือก: ${nom}`,
    certPassword: 'รหัสผ่านของใบรับรอง',
    certPasswordPlaceholder: 'รหัสผ่านของไฟล์ .p12',
    certOpen: 'เปิดใบรับรอง',
    certOpening: 'กำลังเปิดใบรับรอง…',
    certIdentity: 'ผู้ถือใบรับรอง',
    certIssuer: 'ออกโดย',
    certValidity: 'มีผลตั้งแต่',
    certSerial: 'เลขที่ซีเรียล',
    certChain: (n) => `มี ${n} ใบรับรองในสายใบรับรอง`,
    certChange: 'เลือกใบรับรองอื่น',
    legalTitle: 'ลายมือชื่ออิเล็กทรอนิกส์ขั้นสูง',
    legalBody:
      'เมื่อใช้ใบรับรองของคุณเอง เครื่องมือนี้จะสร้างลายมือชื่ออิเล็กทรอนิกส์ขั้นสูง ลายมือชื่อที่ผ่านการรับรองตามความหมายของกฎหมายสวิส ZertES หรือข้อบังคับ eIDAS ต้องใช้ใบรับรองที่ผ่านการรับรองซึ่งเก็บไว้บนอุปกรณ์ที่ปลอดภัย เช่น สมาร์ตการ์ดหรือ HSM หรือบริการที่เชื่อถือได้ซึ่งผ่านการรับรอง (Swisscom, SwissSign, QuoVadis) ไม่มีเบราว์เซอร์ใดสร้างได้จากไฟล์ .p12 เหมาะกับเอกสารภายใน จดหมายโต้ตอบ และสัญญาที่ไม่มีข้อกำหนดเรื่องแบบ ไม่เหมาะกับนิติกรรมที่ต้องทำเป็นหนังสือตามกฎหมายสวิส',
    privacyNote:
      'PDF ไฟล์ .p12 และรหัสผ่านถูกประมวลผลโดยอุปกรณ์ของคุณ ไม่มีสิ่งใดถูกบันทึก และทุกอย่างจะถูกปล่อยทันทีที่สร้างลายมือชื่อเสร็จ',
    detailsSection: 'รายละเอียดของลายมือชื่อ',
    fieldName: 'ชื่อที่แสดง',
    fieldReason: 'เหตุผล',
    fieldReasonPlaceholder: 'เช่น: อนุมัติสัญญา',
    fieldPlace: 'สถานที่',
    fieldContact: 'ผู้ติดต่อ',
    appearanceSection: 'รูปลักษณ์',
    appearanceVisible: 'กรอบที่มองเห็นได้',
    appearanceInvisible: 'ลายมือชื่อที่มองไม่เห็น',
    appearanceHint:
      'ลายมือชื่อที่มองไม่เห็นมีผลเท่ากันทุกประการ โดยผนึกเอกสารโดยไม่แสดงอะไรบนหน้า',
    drawLabel: 'ลายเซ็นย่อที่เขียนด้วยมือ (ไม่บังคับ)',
    drawHint: 'วาดด้วยเมาส์ นิ้ว หรือปากกาสไตลัส ลายเซ็นย่อจะถูกนำไปใส่ในกรอบ',
    clearButton: 'ล้าง',
    useDrawing: 'ใช้ลายเซ็นย่อนี้',
    drawingKept: 'นำลายเซ็นย่อไปใส่ในกรอบแล้ว',
    drawingDrop: 'นำลายเซ็นย่อออก',
    pageLabel: 'หน้า',
    pageHint: (n) => `จาก ${n}`,
    widthLabel: 'ความกว้างของกรอบ',
    widthHint: (pct) => `${pct}% ของความกว้างหน้า`,
    placeInstruction: 'คลิกตรงตำแหน่งบนหน้าที่ต้องการวางกรอบ',
    previewAria: 'ตัวอย่างหน้า — คลิกเพื่อวางกรอบ',
    previewAlt: 'ตัวอย่างหน้าที่จะลงนาม',
    previewLoading: 'กำลังโหลดตัวอย่าง…',
    boxAlt: 'ตำแหน่งของกรอบ',
    timestampSection: 'การประทับเวลา',
    timestampLabel: 'เพิ่มการประทับเวลาที่ได้รับการรับรอง (ไม่บังคับ)',
    timestampHint:
      'มีเพียง 32 ไบต์ คือค่าสรุปของลายมือชื่อ ที่ผ่าน vellumpdf.ch ไปยังหน่วยงานประทับเวลา ไม่เคยส่งตัวเอกสารหรือหน้าใด ปิดไว้เป็นค่าเริ่มต้น',
    signButton: 'ลงนามและดาวน์โหลด',
    busySigning: 'กำลังลงนามเอกสาร…',
    resultTimestamped: (autorite) => `ลงนามพร้อมประทับเวลา${autorite ? ` โดย ${autorite}` : ''}`,
    resultNoTimestamp:
      'หน่วยงานประทับเวลาไม่ตอบสนอง เอกสารถูกลงนามแล้ว แต่ไม่มีการประทับเวลา',
    resultAdvanced: 'ลายมือชื่ออิเล็กทรอนิกส์ขั้นสูง ในรูปแบบ PAdES',
    errors: {
      encrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและลงนามไม่ได้',
      openInvalid: 'เปิด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
      certPassword: 'ไฟล์ใบรับรองปฏิเสธรหัสผ่าน',
      certFormat: 'ไฟล์นี้ไม่ใช่คอนเทนเนอร์ PKCS#12 (.p12 / .pfx) ที่อ่านได้',
      certNoKey: 'ไฟล์นี้ไม่มีกุญแจส่วนตัว จึงใช้ลงนามไม่ได้',
      certNotRsa: 'เวอร์ชันนี้รองรับเฉพาะกุญแจ RSA',
      signFailed: 'ลงนามเอกสารนี้ไม่ได้ โปรดลองอีกครั้ง',
      tooLarge: 'ลายมือชื่อใหญ่เกินพื้นที่ที่สำรองไว้ในเอกสาร',
      noPlacement: 'โปรดคลิกบนหน้าก่อนเพื่อวางกรอบ',
    },
  },
  ja: {
    dropLabel: '署名するPDFをここにドラッグ',
    dropHint: 'またはクリックしてファイルを選択',
    pageCountLabel: (n) => `${n}ページ`,
    removeFileAria: '削除',
    alreadySignedTitle: 'このドキュメントには、すでに署名があります。',
    alreadySignedBody:
      '2つ目の署名を追加するには、ファイルの増分更新が必要ですが、このバージョンでは対応していません。1つ目の署名が無効になってしまうためです。ドキュメントには手を加えません。',
    certSection: 'あなたの証明書',
    certHint: '.p12または.pfxファイルです。このページの外には出ません。',
    certPick: 'ファイルを選択…',
    certPicked: (nom) => `選択したファイル：${nom}`,
    certPassword: '証明書のパスワード',
    certPasswordPlaceholder: '.p12ファイルのパスワード',
    certOpen: '証明書を開く',
    certOpening: '証明書を開いています…',
    certIdentity: '所有者',
    certIssuer: '発行者',
    certValidity: '有効期間の開始',
    certSerial: 'シリアル番号',
    certChain: (n) => `チェーン内の証明書：${n}件`,
    certChange: '別の証明書を選択',
    legalTitle: '高度電子署名',
    legalBody:
      'ご自身の証明書を使って、このツールは高度電子署名を作成します。スイスの電子署名法（ZertES）やEUのeIDAS規則でいう適格電子署名には、安全なデバイス（ICカード、HSM）に保管された適格証明書、または適格なトラストサービス（Swisscom、SwissSign、QuoVadis）が必要です。ブラウザーが、.p12ファイルからそれを作ることはできません。社内文書、通信文、方式の定めのない契約に適しています。スイス法で書面が要求される行為には適しません。',
    privacyNote:
      'PDF、.p12ファイル、そのパスワードは、お使いのパソコン上で処理されます。何も保存されず、署名が完成したらすべて解放されます。',
    detailsSection: '署名の詳細',
    fieldName: '表示名',
    fieldReason: '理由',
    fieldReasonPlaceholder: '例：契約の承認',
    fieldPlace: '場所',
    fieldContact: '連絡先',
    appearanceSection: '見た目',
    appearanceVisible: '枠を表示',
    appearanceInvisible: '署名を非表示',
    appearanceHint:
      '非表示の署名も、同じように有効です。ページには何も表示せずに、ドキュメントを封印します。',
    drawLabel: '手書きのイニシャル（任意）',
    drawHint: 'マウス、指、ペンで描きます。枠の中に含まれます。',
    clearButton: '消去',
    useDrawing: 'このイニシャルを使う',
    drawingKept: 'イニシャルを枠に含めました。',
    drawingDrop: 'イニシャルを削除',
    pageLabel: 'ページ',
    pageHint: (n) => `/ ${n}ページ`,
    widthLabel: '枠の幅',
    widthHint: (pct) => `ページ幅の${pct}％`,
    placeInstruction: '枠を置きたいページ上の位置をクリックしてください。',
    previewAria: 'ページのプレビュー — クリックして枠を配置',
    previewAlt: '署名するページのプレビュー',
    previewLoading: 'プレビューを読み込んでいます…',
    boxAlt: '枠の位置',
    timestampSection: 'タイムスタンプ',
    timestampLabel: '認証済みのタイムスタンプを追加（任意）',
    timestampHint:
      'vellumpdf.chを経由してタイムスタンプ局に送られるのは、署名のフィンガープリントである32バイトだけです。ドキュメントやページが送られることはありません。既定ではオフです。',
    signButton: '署名してダウンロード',
    busySigning: 'ドキュメントに署名しています…',
    resultTimestamped: (autorite) => `タイムスタンプ付きの署名です${autorite ? `（${autorite}）` : ''}。`,
    resultNoTimestamp:
      'タイムスタンプ局が応答しませんでした。ドキュメントには署名しましたが、タイムスタンプはありません。',
    resultAdvanced: '高度電子署名（PAdES形式）。',
    errors: {
      encrypted: 'このファイルはパスワードで保護されているため、署名できません。',
      openInvalid: 'このPDFを開けません。有効なファイルかどうかご確認ください。',
      certPassword: '証明書ファイルに、パスワードを拒否されました。',
      certFormat: 'このファイルは、読み取れるPKCS#12（.p12 / .pfx）コンテナではありません。',
      certNoKey: 'このファイルには秘密鍵が含まれていないため、署名できません。',
      certNotRsa: 'このバージョンでは、RSA鍵のみに対応しています。',
      signFailed: 'このドキュメントに署名できませんでした。もう一度お試しください。',
      tooLarge: '署名が、ドキュメント内で確保された領域を超えています。',
      noPlacement: '先にページをクリックして、枠を配置してください。',
    },
  },
  uk: {
    dropLabel: 'Перетягніть сюди PDF, який хочете підписати',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    removeFileAria: 'Видалити',
    alreadySignedTitle: 'Цей документ уже містить підпис.',
    alreadySignedBody:
      'Додавання другого підпису вимагає інкрементного оновлення файлу, чого ця версія не виконує: воно зробило б перший підпис недійсним. Документ залишається недоторканим.',
    certSection: 'Ваш сертифікат',
    certHint: 'Файл .p12 або .pfx. Він не залишає цієї сторінки.',
    certPick: 'Вибрати файл…',
    certPicked: (nom) => `Обраний файл: ${nom}`,
    certPassword: 'Пароль сертифіката',
    certPasswordPlaceholder: 'Пароль файлу .p12',
    certOpen: 'Відкрити сертифікат',
    certOpening: 'Відкриття сертифіката…',
    certIdentity: 'Власник',
    certIssuer: 'Видав',
    certValidity: 'Дійсний від',
    certSerial: 'Серійний номер',
    certChain: (n) => `Сертифікатів у ланцюгу: ${n}`,
    certChange: 'Вибрати інший сертифікат',
    legalTitle: 'Розширений електронний підпис',
    legalBody:
      'З Вашим власним сертифікатом цей інструмент створює розширений електронний підпис. Кваліфікований підпис у розумінні швейцарського закону про електронний підпис (ZertES) чи європейського регламенту eIDAS вимагає кваліфікованого сертифіката, збереженого на захищеному пристрої (картці з чипом, HSM), або кваліфікованої довірчої служби (Swisscom, SwissSign, QuoVadis); жоден браузер не може створити його з файлу .p12. Підходить для внутрішніх документів, листування та договорів без вимоги особливої форми; не для актів, що підпадають під письмову форму за швейцарським правом.',
    privacyNote:
      'PDF, файл .p12 і Ваш пароль обробляються на Вашому компʼютері. Нічого не зберігається, і все звільняється, щойно підпис створено.',
    detailsSection: 'Дані підпису',
    fieldName: 'Імʼя, що відображається',
    fieldReason: 'Причина',
    fieldReasonPlaceholder: 'Напр.: затвердження договору',
    fieldPlace: 'Місце',
    fieldContact: 'Контакт',
    appearanceSection: 'Вигляд',
    appearanceVisible: 'Видима рамка',
    appearanceInvisible: 'Невидимий підпис',
    appearanceHint:
      'Невидимий підпис так само дійсний: він скріплює документ, нічого не показуючи на сторінці.',
    drawLabel: 'Рукописний підпис-ініціали (необовʼязково)',
    drawHint: 'Малюйте мишею, пальцем чи стилусом; його буде включено в рамку.',
    clearButton: 'Стерти',
    useDrawing: 'Використати цей підпис-ініціали',
    drawingKept: 'Підпис-ініціали включено в рамку.',
    drawingDrop: 'Видалити підпис-ініціали',
    pageLabel: 'Сторінка',
    pageHint: (n) => `із ${n}`,
    widthLabel: 'Ширина рамки',
    widthHint: (pct) => `${pct}% ширини сторінки`,
    placeInstruction: 'Натисніть на місце на сторінці, де хочете розмістити рамку.',
    previewAria: 'Попередній перегляд сторінки: натисніть, щоб розмістити рамку',
    previewAlt: 'Попередній перегляд сторінки, яку треба підписати',
    previewLoading: 'Завантаження попереднього перегляду…',
    boxAlt: 'Положення рамки',
    timestampSection: 'Позначка часу',
    timestampLabel: 'Додати засвідчену позначку часу (необовʼязково)',
    timestampHint:
      'Лише 32 байти, тобто відбиток підпису, проходять через vellumpdf.ch до органу позначок часу. Ніколи не документ, ніколи не сторінка. За замовчуванням вимкнено.',
    signButton: 'Підписати й завантажити',
    busySigning: 'Підписання документа…',
    resultTimestamped: (autorite) => `Підпис із позначкою часу${autorite ? ` від ${autorite}` : ''}.`,
    resultNoTimestamp:
      'Орган позначок часу не відповів: документ підписано, але без позначки часу.',
    resultAdvanced: 'Розширений електронний підпис у форматі PAdES.',
    errors: {
      encrypted: 'Цей файл захищено паролем, і його не можна підписати.',
      openInvalid: 'Не вдається відкрити цей PDF. Перевірте, чи це дійсний файл.',
      certPassword: 'Пароль відхилено файлом сертифіката.',
      certFormat: 'Цей файл не є читабельним контейнером PKCS#12 (.p12 / .pfx).',
      certNoKey: 'Цей файл не містить приватного ключа: підписати ним неможливо.',
      certNotRsa: 'У цій версії приймаються лише ключі RSA.',
      signFailed: 'Не вдалося підписати цей документ. Спробуйте ще раз.',
      tooLarge: 'Підпис перевищує місце, зарезервоване в документі.',
      noPlacement: 'Спершу натисніть на сторінку, щоб розмістити рамку.',
    },
  },
  ko: {
    dropLabel: '서명할 PDF를 여기로 끌어다 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageCountLabel: (n) => `${n}페이지`,
    removeFileAria: '제거',
    alreadySignedTitle: '이 문서에는 이미 서명이 있습니다.',
    alreadySignedBody:
      '두 번째 서명을 추가하려면 파일을 증분 갱신해야 하는데, 이 버전은 이를 지원하지 않습니다. 첫 번째 서명이 무효가 되기 때문입니다. 문서는 그대로 둡니다.',
    certSection: '내 인증서',
    certHint: '.p12 또는 .pfx 파일입니다. 이 페이지 밖으로 나가지 않습니다.',
    certPick: '파일 선택…',
    certPicked: (nom) => `선택한 파일: ${nom}`,
    certPassword: '인증서 비밀번호',
    certPasswordPlaceholder: '.p12 파일의 비밀번호',
    certOpen: '인증서 열기',
    certOpening: '인증서를 여는 중…',
    certIdentity: '소유자',
    certIssuer: '발급 기관',
    certValidity: '유효 시작일',
    certSerial: '일련번호',
    certChain: (n) => `체인에 인증서 ${n}개`,
    certChange: '다른 인증서 선택',
    legalTitle: '고급 전자서명',
    legalBody:
      '본인의 인증서로 이 도구는 고급 전자서명을 만듭니다. 스위스 전자서명법(ZertES) 또는 유럽 eIDAS 규정의 의미에서 적격 서명이 되려면, 보안 장치(IC 카드, HSM)에 보관된 적격 인증서나 적격 신뢰 서비스(Swisscom, SwissSign, QuoVadis)가 필요합니다. 어떤 브라우저도 .p12 파일만으로는 적격 서명을 만들 수 없습니다. 내부 문서, 서신, 형식 요건이 없는 계약에는 적합하지만, 스위스 법상 서면 방식이 요구되는 행위에는 적합하지 않습니다.',
    privacyNote:
      'PDF, .p12 파일, 비밀번호는 사용자의 컴퓨터에서 처리됩니다. 아무것도 저장되지 않으며, 서명이 만들어지는 즉시 모두 해제됩니다.',
    detailsSection: '서명 정보',
    fieldName: '표시할 이름',
    fieldReason: '사유',
    fieldReasonPlaceholder: '예: 계약 승인',
    fieldPlace: '장소',
    fieldContact: '연락처',
    appearanceSection: '모양',
    appearanceVisible: '보이는 서명란',
    appearanceInvisible: '보이지 않는 서명',
    appearanceHint:
      '보이지 않는 서명도 똑같이 유효합니다. 페이지에 아무것도 표시하지 않고 문서를 봉인합니다.',
    drawLabel: '손글씨 서명(선택 사항)',
    drawHint: '마우스, 손가락 또는 펜으로 그리세요. 서명란에 포함됩니다.',
    clearButton: '지우기',
    useDrawing: '이 서명 사용',
    drawingKept: '서명이 서명란에 포함되었습니다.',
    drawingDrop: '서명 제거',
    pageLabel: '페이지',
    pageHint: (n) => `/ ${n}`,
    widthLabel: '서명란 너비',
    widthHint: (pct) => `페이지 너비의 ${pct}%`,
    placeInstruction: '서명란을 놓을 페이지의 위치를 클릭하세요.',
    previewAria: '페이지 미리보기 — 클릭하여 서명란 위치 지정',
    previewAlt: '서명할 페이지 미리보기',
    previewLoading: '미리보기를 불러오는 중…',
    boxAlt: '서명란 위치',
    timestampSection: '타임스탬프',
    timestampLabel: '인증된 타임스탬프 추가(선택 사항)',
    timestampHint:
      '서명의 지문인 32바이트만 vellumpdf.ch를 거쳐 타임스탬프 기관으로 전달됩니다. 문서나 페이지는 절대 전달되지 않습니다. 기본값은 꺼짐입니다.',
    signButton: '서명하고 내려받기',
    busySigning: '문서에 서명하는 중…',
    resultTimestamped: (autorite) => `${autorite ? `${autorite}의 ` : ''}타임스탬프가 포함된 서명입니다.`,
    resultNoTimestamp:
      '타임스탬프 기관이 응답하지 않았습니다. 문서는 서명되었지만 타임스탬프는 없습니다.',
    resultAdvanced: 'PAdES 형식의 고급 전자서명입니다.',
    errors: {
      encrypted: '이 파일은 비밀번호로 보호되어 있어 서명할 수 없습니다.',
      openInvalid: '이 PDF를 열 수 없습니다. 올바른 파일인지 확인해 주세요.',
      certPassword: '인증서 파일이 비밀번호를 거부했습니다.',
      certFormat: '이 파일은 읽을 수 있는 PKCS#12(.p12 / .pfx) 컨테이너가 아닙니다.',
      certNoKey: '이 파일에는 개인 키가 없어 서명에 사용할 수 없습니다.',
      certNotRsa: '이 버전에서는 RSA 키만 지원합니다.',
      signFailed: '이 문서에 서명할 수 없습니다. 다시 시도해 주세요.',
      tooLarge: '서명이 문서에 예약된 공간을 초과합니다.',
      noPlacement: '먼저 페이지를 클릭하여 서명란 위치를 지정하세요.',
    },
  },
  ru: {
    dropLabel: 'Перетащите PDF, который нужно подписать',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    removeFileAria: 'Убрать',
    alreadySignedTitle: 'Этот документ уже содержит подпись.',
    alreadySignedBody:
      'Добавление второй подписи требует инкрементального обновления файла, которого эта версия не выполняет: оно сделало бы недействительной первую подпись. Документ оставлен нетронутым.',
    certSection: 'ваш сертификат',
    certHint: 'Файл .p12 или .pfx. Он не покидает эту страницу.',
    certPick: 'Выбрать файл…',
    certPicked: (nom) => `Выбран файл: ${nom}`,
    certPassword: 'Пароль сертификата',
    certPasswordPlaceholder: 'Пароль файла .p12',
    certOpen: 'Открыть сертификат',
    certOpening: 'Открытие сертификата…',
    certIdentity: 'Владелец',
    certIssuer: 'Выдан',
    certValidity: 'Действителен с',
    certSerial: 'Серийный номер',
    certChain: (n) => `Сертификатов в цепочке: ${n}`,
    certChange: 'Выбрать другой сертификат',
    legalTitle: 'Усовершенствованная электронная подпись',
    legalBody:
      'С вашим собственным сертификатом этот инструмент создаёт усовершенствованную электронную подпись. Квалифицированная подпись в смысле швейцарского закона об электронной подписи (ZertES, по-французски SCSE) или регламента eIDAS требует квалифицированного сертификата, хранящегося на защищённом устройстве — смарт-карте, HSM — либо квалифицированной доверенной службы (Swisscom, SwissSign, QuoVadis); ни один браузер с файлом .p12 создать её не может. Подходит для внутренних документов, переписки и договоров, к форме которых нет требований; не подходит для актов, подчинённых письменной форме по швейцарскому праву.',
    privacyNote:
      'PDF, файл .p12 и его пароль обрабатываются вашим устройством. Ничего не сохраняется, а всё освобождается сразу после создания подписи.',
    detailsSection: 'Сведения о подписи',
    fieldName: 'Отображаемое имя',
    fieldReason: 'Причина',
    fieldReasonPlaceholder: 'Напр.: утверждение договора',
    fieldPlace: 'Место',
    fieldContact: 'Контакт',
    appearanceSection: 'Вид',
    appearanceVisible: 'Видимая рамка подписи',
    appearanceInvisible: 'Невидимая подпись',
    appearanceHint:
      'Невидимая подпись не менее действительна: она скрепляет документ, ничего не показывая на странице.',
    drawLabel: 'Рукописная виза (необязательно)',
    drawHint: 'Нарисуйте мышью, пальцем или стилусом; она будет перенесена в рамку подписи.',
    clearButton: 'Стереть',
    useDrawing: 'Использовать эту визу',
    drawingKept: 'Виза перенесена в рамку подписи.',
    drawingDrop: 'Убрать визу',
    pageLabel: 'Страница',
    pageHint: (n) => `из ${n}`,
    widthLabel: 'Ширина рамки подписи',
    widthHint: (pct) => `${pct}% ширины страницы`,
    placeInstruction: 'Нажмите на то место страницы, где нужно поставить рамку подписи.',
    previewAria: 'Предварительный просмотр страницы — нажмите, чтобы разместить рамку подписи',
    previewAlt: 'Предварительный просмотр страницы для подписи',
    previewLoading: 'Загрузка предварительного просмотра…',
    boxAlt: 'Место рамки подписи',
    timestampSection: 'Отметка времени',
    timestampLabel: 'Добавить заверенную отметку времени (необязательно)',
    timestampHint:
      'Через vellumpdf.ch в службу отметок времени уходят только 32 байта — хэш подписи. Никогда не документ и не страница. По умолчанию отключено.',
    signButton: 'Подписать и скачать',
    busySigning: 'Подписание документа…',
    resultTimestamped: (autorite) => `Подпись с отметкой времени${autorite ? `, выданной: ${autorite}` : ''}.`,
    resultNoTimestamp:
      'Служба отметок времени не ответила: документ подписан, но без отметки времени.',
    resultAdvanced: 'Усовершенствованная электронная подпись в формате PAdES.',
    errors: {
      encrypted: 'Этот файл защищён паролем и не может быть подписан.',
      openInvalid: 'Не удалось открыть этот PDF. Убедитесь, что это действительно исправный файл.',
      certPassword: 'Файл сертификата не принял пароль.',
      certFormat: 'Этот файл не является читаемым контейнером PKCS#12 (.p12 / .pfx).',
      certNoKey: 'В этом файле нет закрытого ключа: подписывать с его помощью нельзя.',
      certNotRsa: 'В этой версии поддерживаются только ключи RSA.',
      signFailed: 'Не удалось подписать этот документ. Повторите попытку.',
      tooLarge: 'Подпись превышает место, зарезервированное в документе.',
      noPlacement: 'Сначала нажмите на страницу, чтобы разместить рамку подписи.',
    },
  },
  zh: {
    dropLabel: '请放入要签名的 PDF',
    dropHint: '或点击浏览您的文件',
    pageCountLabel: (n) => `${n} 页`,
    removeFileAria: '移除',
    alreadySignedTitle: '此文档已经带有签名。',
    alreadySignedBody:
      '添加第二个签名需要对文件进行增量更新，而此版本不支持：这会使第一个签名失效。文档保持原样。',
    certSection: '您的证书',
    certHint: '.p12 或 .pfx 文件。它不会离开此页面。',
    certPick: '选择文件…',
    certPicked: (nom) => `已选择文件：${nom}`,
    certPassword: '证书密码',
    certPasswordPlaceholder: '.p12 文件的密码',
    certOpen: '打开证书',
    certOpening: '正在打开证书…',
    certIdentity: '持有人',
    certIssuer: '颁发者',
    certValidity: '有效期自',
    certSerial: '序列号',
    certChain: (n) => `证书链中有 ${n} 个证书`,
    certChange: '选择其他证书',
    legalTitle: '高级电子签名',
    legalBody:
      '使用您自己的证书，此工具会生成高级电子签名。按照瑞士《电子签名法》（SCSE/ZertES）或欧盟 eIDAS 条例所定义的合格签名，需要保存在安全设备（智能卡、HSM）上的合格证书，或合格的信任服务（Swisscom、SwissSign、QuoVadis）；任何浏览器配合 .p12 文件都无法生成。适用于内部文档、往来信函以及没有形式要求的合同；不适用于瑞士法律规定必须采用书面形式的文件。',
    privacyNote:
      'PDF、.p12 文件及其密码都由您的设备处理。不会保存任何内容，签名生成后，一切都会被释放。',
    detailsSection: '签名信息',
    fieldName: '显示的姓名',
    fieldReason: '签署原因',
    fieldReasonPlaceholder: '例如：批准合同',
    fieldPlace: '地点',
    fieldContact: '联系方式',
    appearanceSection: '外观',
    appearanceVisible: '可见的签名框',
    appearanceInvisible: '不可见的签名',
    appearanceHint:
      '不可见的签名同样有效：它会为文档加封，而不在页面上显示任何内容。',
    drawLabel: '手写签名（可选）',
    drawHint: '可用鼠标、手指或触控笔绘制；它会被放入签名框。',
    clearButton: '清除',
    useDrawing: '使用此签名',
    drawingKept: '签名框中已使用该手写签名。',
    drawingDrop: '移除手写签名',
    pageLabel: '页码',
    pageHint: (n) => `共 ${n} 页`,
    widthLabel: '签名框宽度',
    widthHint: (pct) => `占页面宽度的 ${pct}%`,
    placeInstruction: '请在页面上要放置签名框的位置点击。',
    previewAria: '页面预览——点击以放置签名框',
    previewAlt: '要签名的页面预览',
    previewLoading: '正在加载预览…',
    boxAlt: '签名框的位置',
    timestampSection: '时间戳',
    timestampLabel: '添加认证时间戳（可选）',
    timestampHint:
      '只有 32 个字节——即签名的指纹——会经由 vellumpdf.ch 发送给时间戳机构。绝不会发送文档，也绝不会发送任何一页。默认关闭。',
    signButton: '签名并下载',
    busySigning: '正在为文档签名…',
    resultTimestamped: (autorite) => `签名已加盖时间戳${autorite ? `，由 ${autorite} 出具` : ''}。`,
    resultNoTimestamp:
      '时间戳机构没有响应：文档已签名，但没有时间戳。',
    resultAdvanced: '高级电子签名，PAdES 格式。',
    errors: {
      encrypted: '此文件受密码保护，无法签名。',
      openInvalid: '无法打开此 PDF。请确认它是有效的文件。',
      certPassword: '证书文件拒绝了此密码。',
      certFormat: '此文件不是可读取的 PKCS#12 容器（.p12 / .pfx）。',
      certNoKey: '此文件不包含私钥：无法用它签名。',
      certNotRsa: '此版本仅支持 RSA 密钥。',
      signFailed: '无法为此文档签名。请重试。',
      tooLarge: '签名超出了文档中预留的空间。',
      noPlacement: '请先在页面上点击，以放置签名框。',
    },
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj plik PDF, który chcesz podpisać',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    removeFileAria: 'Usuń',
    alreadySignedTitle: 'Ten dokument zawiera już podpis.',
    alreadySignedBody:
      'Dodanie drugiego podpisu wymaga przyrostowej aktualizacji pliku, której ta wersja nie wykonuje: unieważniłaby ona pierwszy podpis. Dokument pozostaje nietknięty.',
    certSection: 'Twój certyfikat',
    certHint: 'Plik .p12 lub .pfx. Nie opuszcza on tej strony.',
    certPick: 'Wybierz plik…',
    certPicked: (nom) => `Wybrany plik: ${nom}`,
    certPassword: 'Hasło certyfikatu',
    certPasswordPlaceholder: 'Hasło pliku .p12',
    certOpen: 'Otwórz certyfikat',
    certOpening: 'Otwieranie certyfikatu…',
    certIdentity: 'Posiadacz',
    certIssuer: 'Wydany przez',
    certValidity: 'Ważny od',
    certSerial: 'Numer seryjny',
    certChain: (n) => `${n} ${n === 1 ? 'certyfikat' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'certyfikaty' : 'certyfikatów'} w łańcuchu`,
    certChange: 'Wybierz inny certyfikat',
    legalTitle: 'Zaawansowany podpis elektroniczny',
    legalBody:
      'Za pomocą własnego certyfikatu to narzędzie tworzy zaawansowany podpis elektroniczny. Podpis kwalifikowany w rozumieniu szwajcarskiej ustawy o podpisie elektronicznym (ZertES) lub europejskiego rozporządzenia eIDAS wymaga certyfikatu kwalifikowanego przechowywanego na bezpiecznym urządzeniu — karcie z chipem, HSM — lub kwalifikowanej usługi zaufania (Swisscom, SwissSign, QuoVadis); żadna przeglądarka nie potrafi go stworzyć na podstawie pliku .p12. Odpowiedni dla dokumentów wewnętrznych, korespondencji i umów bez wymogu formy; nie dla czynności wymagających formy pisemnej w prawie szwajcarskim.',
    privacyNote:
      'Plik PDF, plik .p12 i Twoje hasło są przetwarzane na Twoim komputerze. Nic nie jest zapisywane, a wszystko jest zwalniane z pamięci zaraz po utworzeniu podpisu.',
    detailsSection: 'Dane podpisu',
    fieldName: 'Wyświetlana nazwa',
    fieldReason: 'Powód',
    fieldReasonPlaceholder: 'Np.: zatwierdzenie umowy',
    fieldPlace: 'Miejsce',
    fieldContact: 'Kontakt',
    appearanceSection: 'Wygląd',
    appearanceVisible: 'Widoczna ramka',
    appearanceInvisible: 'Niewidoczny podpis',
    appearanceHint:
      'Niewidoczny podpis jest równie ważny: pieczętuje dokument, nic nie pokazując na stronie.',
    drawLabel: 'Parafka odręczna (opcjonalnie)',
    drawHint: 'Narysuj myszą, palcem lub piórem; zostanie dołączona do ramki.',
    clearButton: 'Wyczyść',
    useDrawing: 'Użyj tej parafki',
    drawingKept: 'Parafka dołączona do ramki.',
    drawingDrop: 'Usuń parafkę',
    pageLabel: 'Strona',
    pageHint: (n) => `z ${n}`,
    widthLabel: 'Szerokość ramki',
    widthHint: (pct) => `${pct}% szerokości strony`,
    placeInstruction: 'Kliknij miejsce na stronie, w którym chcesz umieścić ramkę.',
    previewAria: 'Podgląd strony — kliknij, aby umieścić ramkę',
    previewAlt: 'Podgląd strony do podpisania',
    previewLoading: 'Wczytywanie podglądu…',
    boxAlt: 'Pozycja ramki',
    timestampSection: 'Znacznik czasu',
    timestampLabel: 'Dodaj certyfikowany znacznik czasu (opcjonalnie)',
    timestampHint:
      'Tylko 32 bajty — odcisk cyfrowy podpisu — przechodzą przez vellumpdf.ch do urzędu znacznika czasu. Nigdy dokument, nigdy strona. Domyślnie wyłączone.',
    signButton: 'Podpisz i pobierz',
    busySigning: 'Podpisywanie dokumentu…',
    resultTimestamped: (autorite) => `Podpis ze znacznikiem czasu${autorite ? ` od ${autorite}` : ''}.`,
    resultNoTimestamp:
      'Urząd znacznika czasu nie odpowiedział: dokument jest podpisany, ale bez znacznika czasu.',
    resultAdvanced: 'Zaawansowany podpis elektroniczny, w formacie PAdES.',
    errors: {
      encrypted: 'Ten plik jest zabezpieczony hasłem i nie można go podpisać.',
      openInvalid: 'Nie można otworzyć tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
      certPassword: 'Hasło odrzucone przez plik certyfikatu.',
      certFormat: 'Ten plik nie jest czytelnym kontenerem PKCS#12 (.p12 / .pfx).',
      certNoKey: 'Ten plik nie zawiera klucza prywatnego: nie pozwala na podpisanie.',
      certNotRsa: 'W tej wersji akceptowane są tylko klucze RSA.',
      signFailed: 'Nie udało się podpisać tego dokumentu. Spróbuj ponownie.',
      tooLarge: 'Podpis przekracza zarezerwowane miejsce w dokumencie.',
      noPlacement: 'Najpierw kliknij stronę, aby umieścić ramkę.',
    },
  },
  tr: {
    dropLabel: 'İmzalamak istediğiniz PDF’i buraya sürükleyin',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageCountLabel: (n) => `${n} sayfa`,
    removeFileAria: 'Kaldır',
    alreadySignedTitle: 'Bu belge zaten bir imza içeriyor.',
    alreadySignedBody:
      'İkinci bir imza eklemek, bu sürümün yapmadığı artımlı bir dosya güncellemesi gerektirir: bu, ilk imzayı geçersiz kılardı. Belge olduğu gibi bırakıldı.',
    certSection: 'Sertifikanız',
    certHint: '.p12 veya .pfx dosyası. Bu sayfadan dışarı çıkmaz.',
    certPick: 'Dosya seç…',
    certPicked: (nom) => `Seçilen dosya: ${nom}`,
    certPassword: 'Sertifika parolası',
    certPasswordPlaceholder: '.p12 dosyasının parolası',
    certOpen: 'Sertifikayı aç',
    certOpening: 'Sertifika açılıyor…',
    certIdentity: 'Sahip',
    certIssuer: 'Veren',
    certValidity: 'Şu tarihten beri geçerli',
    certSerial: 'Seri numarası',
    certChain: (n) => `zincirde ${n} sertifika`,
    certChange: 'Başka bir sertifika seç',
    legalTitle: 'Gelişmiş elektronik imza',
    legalBody:
      'Kendi sertifikanızla bu araç, gelişmiş bir elektronik imza üretir. İsviçre elektronik imza yasası (ZertES) veya Avrupa eIDAS yönetmeliği anlamında nitelikli bir imza, güvenli bir cihazda — çipli kart, HSM — saklanan nitelikli bir sertifika veya nitelikli bir güven hizmeti (Swisscom, SwissSign, QuoVadis) gerektirir; hiçbir tarayıcı bunu bir .p12 dosyasından üretemez. Dahili belgeler, yazışmalar ve şekil şartı olmayan sözleşmeler için uygundur; İsviçre hukukunda yazılı şekil şartına tabi işlemler için değil.',
    privacyNote:
      'PDF, .p12 dosyası ve parolanız bilgisayarınızda işlenir. Hiçbir şey saklanmaz, imza üretilir üretilmez her şey serbest bırakılır.',
    detailsSection: 'İmza verileri',
    fieldName: 'Görüntülenen ad',
    fieldReason: 'Neden',
    fieldReasonPlaceholder: 'Örn.: sözleşme onayı',
    fieldPlace: 'Yer',
    fieldContact: 'İletişim',
    appearanceSection: 'Görünüm',
    appearanceVisible: 'Görünür çerçeve',
    appearanceInvisible: 'Görünmez imza',
    appearanceHint:
      'Görünmez bir imza da aynı derecede geçerlidir: sayfada hiçbir şey göstermeden belgeyi mühürler.',
    drawLabel: 'El yazısı paraf (isteğe bağlı)',
    drawHint: 'Fare, parmak veya kalemle çizin; çerçeveye dahil edilecektir.',
    clearButton: 'Sil',
    useDrawing: 'Bu parafı kullan',
    drawingKept: 'Paraf çerçeveye dahil edildi.',
    drawingDrop: 'Parafı kaldır',
    pageLabel: 'Sayfa',
    pageHint: (n) => `/ ${n}`,
    widthLabel: 'Çerçeve genişliği',
    widthHint: (pct) => `sayfa genişliğinin %${pct}’i`,
    placeInstruction: 'Çerçeveyi yerleştirmek istediğiniz yere sayfada tıklayın.',
    previewAria: 'Sayfa önizlemesi — çerçeveyi konumlandırmak için tıklayın',
    previewAlt: 'İmzalanacak sayfanın önizlemesi',
    previewLoading: 'Önizleme yükleniyor…',
    boxAlt: 'Çerçeve konumu',
    timestampSection: 'Zaman damgası',
    timestampLabel: 'Onaylı bir zaman damgası ekle (isteğe bağlı)',
    timestampHint:
      'Yalnızca 32 bayt — imzanın parmak izi — vellumpdf.ch üzerinden bir zaman damgası otoritesine gönderilir. Belge asla, bir sayfa bile asla gönderilmez. Varsayılan olarak kapalı.',
    signButton: 'İmzala ve indir',
    busySigning: 'Belge imzalanıyor…',
    resultTimestamped: (autorite) => `Zaman damgalı imza${autorite ? ` (${autorite})` : ''}.`,
    resultNoTimestamp:
      'Zaman damgası otoritesi yanıt vermedi: belge imzalandı, ancak zaman damgası olmadan.',
    resultAdvanced: 'Gelişmiş elektronik imza, PAdES biçiminde.',
    errors: {
      encrypted: 'Bu dosya parola korumalı ve imzalanamıyor.',
      openInvalid: 'Bu PDF açılamıyor. Geçerli bir dosya olduğundan emin olun.',
      certPassword: 'Parola sertifika dosyası tarafından reddedildi.',
      certFormat: 'Bu dosya okunabilir bir PKCS#12 (.p12 / .pfx) kabı değil.',
      certNoKey: 'Bu dosya özel bir anahtar içermiyor: imzalamaya izin vermiyor.',
      certNotRsa: 'Bu sürümde yalnızca RSA anahtarları kabul edilir.',
      signFailed: 'Bu belge imzalanamadı. Lütfen tekrar deneyin.',
      tooLarge: 'İmza, belgede ayrılan alanı aşıyor.',
      noPlacement: 'Çerçeveyi konumlandırmak için önce sayfaya tıklayın.',
    },
  },
  id: {
    dropLabel: 'Seret PDF yang ingin ditandatangani ke sini',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageCountLabel: (n) => `${n} halaman`,
    removeFileAria: 'Hapus',
    alreadySignedTitle: 'Dokumen ini sudah memiliki tanda tangan.',
    alreadySignedBody:
      'Menambahkan tanda tangan kedua memerlukan pembaruan inkremental pada berkas, yang tidak dilakukan versi ini: ini akan membatalkan tanda tangan pertama. Dokumen dibiarkan utuh.',
    certSection: 'Sertifikat Anda',
    certHint: 'Berkas .p12 atau .pfx. Berkas ini tidak meninggalkan halaman ini.',
    certPick: 'Pilih berkas…',
    certPicked: (nom) => `Berkas terpilih: ${nom}`,
    certPassword: 'Kata sandi sertifikat',
    certPasswordPlaceholder: 'Kata sandi berkas .p12',
    certOpen: 'Buka sertifikat',
    certOpening: 'Membuka sertifikat…',
    certIdentity: 'Pemegang',
    certIssuer: 'Diterbitkan oleh',
    certValidity: 'Berlaku sejak',
    certSerial: 'Nomor seri',
    certChain: (n) => `${n} sertifikat dalam rantai`,
    certChange: 'Pilih sertifikat lain',
    legalTitle: 'Tanda tangan elektronik tingkat lanjut',
    legalBody:
      'Dengan sertifikat Anda sendiri, alat ini menghasilkan tanda tangan elektronik tingkat lanjut. Tanda tangan yang memenuhi syarat menurut hukum tanda tangan elektronik Swiss (ZertES) atau regulasi Eropa eIDAS memerlukan sertifikat yang memenuhi syarat yang disimpan pada perangkat aman — kartu chip, HSM — atau layanan kepercayaan yang memenuhi syarat (Swisscom, SwissSign, QuoVadis); tidak ada peramban yang dapat menghasilkannya dari berkas .p12. Cocok untuk dokumen internal, korespondensi, dan kontrak tanpa persyaratan bentuk; bukan untuk dokumen yang tunduk pada bentuk tertulis dalam hukum Swiss.',
    privacyNote:
      'PDF, berkas .p12, dan kata sandi Anda diproses di komputer Anda. Tidak ada yang disimpan, dan semuanya dihapus segera setelah tanda tangan dihasilkan.',
    detailsSection: 'Data tanda tangan',
    fieldName: 'Nama yang ditampilkan',
    fieldReason: 'Alasan',
    fieldReasonPlaceholder: 'Mis.: persetujuan kontrak',
    fieldPlace: 'Lokasi',
    fieldContact: 'Kontak',
    appearanceSection: 'Tampilan',
    appearanceVisible: 'Kartu terlihat',
    appearanceInvisible: 'Tanda tangan tak terlihat',
    appearanceHint:
      'Tanda tangan tak terlihat sama sahnya: tanda tangan itu menyegel dokumen tanpa menampilkan apa pun pada halaman.',
    drawLabel: 'Paraf tulisan tangan (opsional)',
    drawHint: 'Gambar dengan mouse, jari, atau pena; paraf ini akan disertakan dalam kartu.',
    clearButton: 'Hapus',
    useDrawing: 'Gunakan paraf ini',
    drawingKept: 'Paraf disertakan dalam kartu.',
    drawingDrop: 'Hapus paraf',
    pageLabel: 'Halaman',
    pageHint: (n) => `dari ${n}`,
    widthLabel: 'Lebar kartu',
    widthHint: (pct) => `${pct}% dari lebar halaman`,
    placeInstruction: 'Klik lokasi pada halaman tempat Anda ingin meletakkan kartu.',
    previewAria: 'Pratinjau halaman — klik untuk memposisikan kartu',
    previewAlt: 'Pratinjau halaman yang akan ditandatangani',
    previewLoading: 'Memuat pratinjau…',
    boxAlt: 'Posisi kartu',
    timestampSection: 'Stempel waktu',
    timestampLabel: 'Tambahkan stempel waktu yang disertifikasi (opsional)',
    timestampHint:
      'Hanya 32 byte — sidik jari tanda tangan — yang melewati vellumpdf.ch menuju otoritas stempel waktu. Tidak pernah dokumennya, tidak pernah satu halaman pun. Dinonaktifkan secara baku.',
    signButton: 'Tandatangani dan unduh',
    busySigning: 'Menandatangani dokumen…',
    resultTimestamped: (autorite) => `Tanda tangan dengan stempel waktu${autorite ? ` dari ${autorite}` : ''}.`,
    resultNoTimestamp:
      'Otoritas stempel waktu tidak merespons: dokumen sudah ditandatangani, tetapi tanpa stempel waktu.',
    resultAdvanced: 'Tanda tangan elektronik tingkat lanjut, format PAdES.',
    errors: {
      encrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat ditandatangani.',
      openInvalid: 'PDF ini tidak dapat dibuka. Periksa apakah berkas ini valid.',
      certPassword: 'Kata sandi ditolak oleh berkas sertifikat.',
      certFormat: 'Berkas ini bukan kontainer PKCS#12 (.p12 / .pfx) yang dapat dibaca.',
      certNoKey: 'Berkas ini tidak mengandung kunci privat: tidak dapat digunakan untuk menandatangani.',
      certNotRsa: 'Pada versi ini, hanya kunci RSA yang diterima.',
      signFailed: 'Dokumen ini tidak dapat ditandatangani. Coba lagi.',
      tooLarge: 'Tanda tangan melebihi ruang yang disediakan dalam dokumen.',
      noPlacement: 'Klik pada halaman terlebih dahulu untuk memposisikan kartu.',
    },
  },
  nl: {
    dropLabel: 'Sleep hier de te ondertekenen PDF naartoe',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageCountLabel: (n) => `${n} pagina${n !== 1 ? "'s" : ''}`,
    removeFileAria: 'Verwijderen',
    alreadySignedTitle: 'Dit document bevat al een handtekening.',
    alreadySignedBody:
      'Het toevoegen van een tweede handtekening vereist een incrementele update van het bestand, die deze versie niet uitvoert: dat zou de eerste handtekening ongeldig maken. Het document wordt ongewijzigd gelaten.',
    certSection: 'Uw certificaat',
    certHint: 'Bestand .p12 of .pfx. Het verlaat deze pagina niet.',
    certPick: 'Bestand kiezen…',
    certPicked: (nom) => `Gekozen bestand: ${nom}`,
    certPassword: 'Wachtwoord van het certificaat',
    certPasswordPlaceholder: 'Het wachtwoord van het .p12-bestand',
    certOpen: 'Certificaat openen',
    certOpening: 'Certificaat wordt geopend…',
    certIdentity: 'Houder',
    certIssuer: 'Afgegeven door',
    certValidity: 'Geldig vanaf',
    certSerial: 'Serienummer',
    certChain: (n) => `${n} certifica${n !== 1 ? 'ten' : 'at'} in de keten`,
    certChange: 'Een ander certificaat kiezen',
    legalTitle: 'Geavanceerde elektronische handtekening',
    legalBody:
      'Met uw eigen certificaat levert dit hulpmiddel een geavanceerde elektronische handtekening. Een gekwalificeerde handtekening in de zin van de Zwitserse wet op de elektronische handtekening (ZertES) of de Europese eIDAS-verordening vereist een gekwalificeerd certificaat op een beveiligd apparaat — chipkaart, HSM — of een gekwalificeerde vertrouwensdienst (Swisscom, SwissSign, QuoVadis); geen enkele browser kan die uit een .p12-bestand produceren. Geschikt voor interne documenten, correspondentie en overeenkomsten zonder vormvereiste; niet voor rechtshandelingen die naar Zwitsers recht een schriftelijke vorm vereisen.',
    privacyNote:
      'De PDF, het .p12-bestand en het bijbehorende wachtwoord worden op uw eigen apparaat verwerkt. Er wordt niets opgeslagen, en alles wordt vrijgegeven zodra de handtekening is geproduceerd.',
    detailsSection: 'Gegevens van de handtekening',
    fieldName: 'Weergegeven naam',
    fieldReason: 'Reden',
    fieldReasonPlaceholder: 'Bijv.: goedkeuring van het contract',
    fieldPlace: 'Plaats',
    fieldContact: 'Contact',
    appearanceSection: 'Weergave',
    appearanceVisible: 'Zichtbaar kader',
    appearanceInvisible: 'Onzichtbare handtekening',
    appearanceHint:
      'Een onzichtbare handtekening is even geldig: ze verzegelt het document zonder iets op de pagina te tonen.',
    drawLabel: 'Handgeschreven paraaf (optioneel)',
    drawHint: 'Teken met de muis, uw vinger of een stylus; deze wordt in het kader opgenomen.',
    clearButton: 'Wissen',
    useDrawing: 'Deze paraaf gebruiken',
    drawingKept: 'Paraaf opgenomen in het kader.',
    drawingDrop: 'Paraaf verwijderen',
    pageLabel: 'Pagina',
    pageHint: (n) => `van ${n}`,
    widthLabel: 'Breedte van het kader',
    widthHint: (pct) => `${pct}% van de paginabreedte`,
    placeInstruction: 'Klik op de plek op de pagina waar het kader moet komen.',
    previewAria: 'Voorbeeld van de pagina — klik om het kader te plaatsen',
    previewAlt: 'Voorbeeld van de te ondertekenen pagina',
    previewLoading: 'Voorbeeld wordt geladen…',
    boxAlt: 'Positie van het kader',
    timestampSection: 'Tijdstempel',
    timestampLabel: 'Een gecertificeerde tijdstempel toevoegen (optioneel)',
    timestampHint:
      'Alleen 32 bytes — de vingerafdruk van de handtekening — gaan via vellumpdf.ch naar een tijdstempelautoriteit. Nooit het document, nooit een pagina. Standaard uitgeschakeld.',
    signButton: 'Ondertekenen en downloaden',
    busySigning: 'Document wordt ondertekend…',
    resultTimestamped: (autorite) => `Handtekening met tijdstempel${autorite ? ` door ${autorite}` : ''}.`,
    resultNoTimestamp:
      'De tijdstempelautoriteit heeft niet geantwoord: het document is ondertekend, maar zonder tijdstempel.',
    resultAdvanced: 'Geavanceerde elektronische handtekening, in het formaat PAdES.',
    errors: {
      encrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden ondertekend.',
      openInvalid: 'Deze PDF kan niet worden geopend. Controleer of het een geldig bestand is.',
      certPassword: 'Wachtwoord geweigerd door het certificaatbestand.',
      certFormat: 'Dit bestand is geen leesbare PKCS#12-container (.p12 / .pfx).',
      certNoKey: 'Dit bestand bevat geen privésleutel: ondertekenen is hiermee niet mogelijk.',
      certNotRsa: 'In deze versie worden alleen RSA-sleutels ondersteund.',
      signFailed: 'Dit document kan niet worden ondertekend. Probeer het opnieuw.',
      tooLarge: 'De handtekening overschrijdt de gereserveerde ruimte in het document.',
      noPlacement: 'Klik eerst op de pagina om het kader te plaatsen.',
    },
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần ký vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageCountLabel: (n) => `${n} trang`,
    removeFileAria: 'Xóa',
    alreadySignedTitle: 'Tài liệu này đã có sẵn một chữ ký.',
    alreadySignedBody:
      'Thêm chữ ký thứ hai đòi hỏi phải cập nhật tệp theo kiểu tăng dần, điều mà phiên bản này không thực hiện: việc đó sẽ làm mất hiệu lực chữ ký đầu tiên. Tài liệu được giữ nguyên không thay đổi.',
    certSection: 'Chứng chỉ của bạn',
    certHint: 'Tệp .p12 hoặc .pfx. Tệp này không rời khỏi trang này.',
    certPick: 'Chọn tệp…',
    certPicked: (nom) => `Tệp đã chọn: ${nom}`,
    certPassword: 'Mật khẩu của chứng chỉ',
    certPasswordPlaceholder: 'Mật khẩu của tệp .p12',
    certOpen: 'Mở chứng chỉ',
    certOpening: 'Đang mở chứng chỉ…',
    certIdentity: 'Chủ sở hữu',
    certIssuer: 'Cấp bởi',
    certValidity: 'Có hiệu lực từ',
    certSerial: 'Số sê-ri',
    certChain: (n) => `${n} chứng chỉ trong chuỗi`,
    certChange: 'Chọn chứng chỉ khác',
    legalTitle: 'Chữ ký điện tử nâng cao',
    legalBody:
      'Với chứng chỉ của riêng bạn, công cụ này tạo ra một chữ ký điện tử nâng cao. Một chữ ký đủ tiêu chuẩn theo luật Thụy Sĩ về chữ ký điện tử (ZertES) hoặc quy định eIDAS của châu Âu đòi hỏi một chứng chỉ đủ tiêu chuẩn được lưu trên thiết bị an toàn — thẻ chip, HSM — hoặc một dịch vụ tin cậy đủ tiêu chuẩn (Swisscom, SwissSign, QuoVadis); không trình duyệt nào có thể tạo ra chữ ký đó từ một tệp .p12. Phù hợp cho tài liệu nội bộ, thư từ và hợp đồng không yêu cầu hình thức bắt buộc; không phù hợp cho các văn bản yêu cầu hình thức viết theo luật Thụy Sĩ.',
    privacyNote:
      'Tệp PDF, tệp .p12 và mật khẩu của nó được xử lý trên thiết bị của bạn. Không có gì được lưu lại, và mọi thứ được giải phóng ngay khi chữ ký được tạo ra.',
    detailsSection: 'Thông tin chữ ký',
    fieldName: 'Tên hiển thị',
    fieldReason: 'Lý do',
    fieldReasonPlaceholder: 'Vd.: phê duyệt hợp đồng',
    fieldPlace: 'Địa điểm',
    fieldContact: 'Liên hệ',
    appearanceSection: 'Hình thức',
    appearanceVisible: 'Khung hiển thị',
    appearanceInvisible: 'Chữ ký vô hình',
    appearanceHint:
      'Chữ ký vô hình vẫn có giá trị như thường: nó niêm phong tài liệu mà không hiển thị gì trên trang.',
    drawLabel: 'Chữ ký viết tay (không bắt buộc)',
    drawHint: 'Vẽ bằng chuột, ngón tay hoặc bút cảm ứng; chữ ký sẽ được đưa vào khung.',
    clearButton: 'Xóa',
    useDrawing: 'Dùng chữ ký này',
    drawingKept: 'Chữ ký đã được đưa vào khung.',
    drawingDrop: 'Xóa chữ ký',
    pageLabel: 'Trang',
    pageHint: (n) => `trên ${n}`,
    widthLabel: 'Chiều rộng của khung',
    widthHint: (pct) => `${pct}% chiều rộng trang`,
    placeInstruction: 'Nhấp vào vị trí trên trang để đặt khung.',
    previewAria: 'Xem trước trang — nhấp để đặt khung',
    previewAlt: 'Xem trước trang cần ký',
    previewLoading: 'Đang tải bản xem trước…',
    boxAlt: 'Vị trí của khung',
    timestampSection: 'Đóng dấu thời gian',
    timestampLabel: 'Thêm dấu thời gian được chứng thực (không bắt buộc)',
    timestampHint:
      'Chỉ 32 byte — dấu vân tay của chữ ký — được gửi qua vellumpdf.ch đến một cơ quan đóng dấu thời gian. Không bao giờ là tài liệu, không bao giờ là một trang. Mặc định tắt.',
    signButton: 'Ký và tải xuống',
    busySigning: 'Đang ký tài liệu…',
    resultTimestamped: (autorite) => `Chữ ký có đóng dấu thời gian${autorite ? ` bởi ${autorite}` : ''}.`,
    resultNoTimestamp:
      'Cơ quan đóng dấu thời gian không phản hồi: tài liệu đã được ký, nhưng không có dấu thời gian.',
    resultAdvanced: 'Chữ ký điện tử nâng cao, theo định dạng PAdES.',
    errors: {
      encrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể ký.',
      openInvalid: 'Không thể mở tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
      certPassword: 'Mật khẩu bị tệp chứng chỉ từ chối.',
      certFormat: 'Tệp này không phải là một vùng chứa PKCS#12 (.p12 / .pfx) đọc được.',
      certNoKey: 'Tệp này không chứa khóa riêng: không thể dùng để ký.',
      certNotRsa: 'Phiên bản này chỉ hỗ trợ khóa RSA.',
      signFailed: 'Không thể ký tài liệu này. Hãy thử lại.',
      tooLarge: 'Chữ ký vượt quá không gian dành riêng trong tài liệu.',
      noPlacement: 'Hãy nhấp vào trang trước để đặt khung.',
    },
  },
}

/** Efface un tableau d'octets sur place : le .p12 ne doit pas traîner en mémoire. */
function effacerOctets(bytes: Uint8Array | null): void {
  bytes?.fill(0)
}

export default function SignCertificate() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [file, setFile] = useState<File | null>(null)
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [dejaSigne, setDejaSigne] = useState(false)

  const [p12, setP12] = useState<Uint8Array | null>(null)
  const [nomP12, setNomP12] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [certificat, setCertificat] = useState<CertificatCharge | null>(null)
  const [ouvertureEnCours, setOuvertureEnCours] = useState(false)

  const [nom, setNom] = useState('')
  const [motif, setMotif] = useState('')
  const [lieu, setLieu] = useState('')
  const [contact, setContact] = useState('')

  const [apparence, setApparence] = useState<Apparence>('visible')
  const [pageIndex, setPageIndex] = useState(0)
  const [placement, setPlacement] = useState<Placement | null>(null)
  const [largeurPct, setLargeurPct] = useState(32)
  const [paraphe, setParaphe] = useState<ParapheExtrait | null>(null)
  const [aTrace, setATrace] = useState(false)

  const [horodatage, setHorodatage] = useState(false)

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [resultat, setResultat] = useState<Uint8Array | null>(null)
  const [horodate, setHorodate] = useState(false)
  const [horodatageManque, setHorodatageManque] = useState(false)
  const [autoriteHorodatage, setAutoriteHorodatage] = useState('')

  const [apercu, setApercu] = useState<string | null>(null)
  const [apercuEnCours, setApercuEnCours] = useState(false)

  const canevasRef = useRef<HTMLCanvasElement | null>(null)
  const traceEnCours = useRef(false)
  const entreeP12 = useRef<HTMLInputElement | null>(null)

  const nomFichier = file ? `signe-${baseName(file.name)}.pdf` : 'signe.pdf'
  const pret = !!certificat && !!pdfBytes && !dejaSigne

  // Canevas de paraphe : repeint à chaque apparition de la zone de dessin.
  useEffect(() => {
    if (state !== 'ready' || apparence !== 'visible' || paraphe) return
    const canvas = canevasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = CANEVAS_L * dpr
    canvas.height = CANEVAS_H * dpr
    canvas.style.width = `${CANEVAS_L}px`
    canvas.style.height = `${CANEVAS_H}px`
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    peindreFondCanevas(ctx, CANEVAS_L, CANEVAS_H)
    setATrace(false)
  }, [state, apparence, paraphe, certificat])

  // Aperçu de la page choisie, pour placer le cartouche.
  useEffect(() => {
    if (state !== 'ready' || apparence !== 'visible' || !pdfBytes || !certificat) return
    let annule = false
    setApercuEnCours(true)
    ;(async () => {
      try {
        const doc = await openPdfJsDoc(pdfBytes)
        const page = await doc.getPage(pageIndex + 1)
        const echelle = APERCU_L / page.getViewport({ scale: 1 }).width
        const { canvas } = await renderPageToCanvas(doc, pageIndex, echelle)
        await closePdfJsDoc(doc)
        if (!annule) setApercu(canvas.toDataURL('image/png'))
      } catch {
        if (!annule) setApercu(null)
      } finally {
        if (!annule) setApercuEnCours(false)
      }
    })()
    return () => {
      annule = true
    }
  }, [state, apparence, pdfBytes, pageIndex, certificat])

  const reinitialiser = () => {
    effacerOctets(p12)
    setFile(null)
    setPdfBytes(null)
    setPageCount(0)
    setDejaSigne(false)
    setP12(null)
    setNomP12('')
    setMotDePasse('')
    setCertificat(null)
    setNom('')
    setMotif('')
    setLieu('')
    setContact('')
    setApparence('visible')
    setPageIndex(0)
    setPlacement(null)
    setLargeurPct(32)
    setParaphe(null)
    setHorodatage(false)
    setResultat(null)
    setError('')
    setApercu(null)
    setState('idle')
  }

  const surPdf = async (fichiers: File[]) => {
    const choisi = fichiers[0]
    if (!choisi) return
    setError('')
    try {
      const bytes = await readFileBytes(choisi)
      const signe = pdfDejaSigne(bytes)
      const doc = await loadPdf(bytes.slice())
      setFile(choisi)
      setPdfBytes(bytes)
      setPageCount(doc.getPageCount())
      setPageIndex(0)
      setPlacement(null)
      setDejaSigne(signe)
      setState('ready')
    } catch (e) {
      const message = e instanceof Error ? e.message : ''
      setError(/encrypted/i.test(message) ? t.errors.encrypted : t.errors.openInvalid)
    }
  }

  const surCertificat = async (fichiers: FileList | null) => {
    const choisi = fichiers?.[0]
    if (!choisi) return
    setError('')
    setCertificat(null)
    effacerOctets(p12)
    setP12(await readFileBytes(choisi))
    setNomP12(choisi.name)
  }

  const ouvrirCertificat = async () => {
    if (!p12) return
    setOuvertureEnCours(true)
    setError('')
    try {
      const { chargerCertificat } = await import('../../lib/pades')
      const charge = await chargerCertificat(p12, motDePasse)
      setCertificat(charge)
      if (!nom) setNom(charge.nomCommun || charge.organisation)
    } catch (e) {
      const motifEchec = (e as { motif?: string }).motif
      setError(
        motifEchec === 'mot-de-passe'
          ? t.errors.certPassword
          : motifEchec === 'sans-cle'
            ? t.errors.certNoKey
            : motifEchec === 'cle-non-rsa'
              ? t.errors.certNotRsa
              : t.errors.certFormat,
      )
    } finally {
      setOuvertureEnCours(false)
    }
  }

  const pointDepuis = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const surPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    traceEnCours.current = true
    const ctx = canevasRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = pointDepuis(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const surPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!traceEnCours.current) return
    const ctx = canevasRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = pointDepuis(e)
    ctx.strokeStyle = ENCRE
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineTo(x, y)
    ctx.stroke()
    setATrace(true)
  }

  const surPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    traceEnCours.current = false
    if (canevasRef.current?.hasPointerCapture(e.pointerId)) {
      canevasRef.current.releasePointerCapture(e.pointerId)
    }
  }

  const effacerCanevas = () => {
    const ctx = canevasRef.current?.getContext('2d')
    if (!ctx) return
    peindreFondCanevas(ctx, CANEVAS_L, CANEVAS_H)
    setATrace(false)
  }

  const validerParaphe = () => {
    const canvas = canevasRef.current
    if (!canvas) return
    const extrait = extraireParaphe(canvas, ENCRE)
    if (extrait) setParaphe(extrait)
  }

  const surClicApercu = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPlacement({
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    })
  }

  const signer = async () => {
    if (!pdfBytes || !certificat) return
    if (apparence === 'visible' && !placement) {
      setError(t.errors.noPlacement)
      return
    }
    setState('working')
    setError('')
    try {
      const { signerPades } = await import('../../lib/pades')
      const sortie = await signerPades({
        pdf: pdfBytes,
        certificat,
        nom,
        motif,
        lieu,
        contact,
        horodatage,
        locale: LOCALES[lang],
        libelles: {
          signePar: t.certIdentity,
          date: DATE_LABEL[lang],
          motif: t.fieldReason,
          // Seul le français met une espace avant le deux-points.
          separateur: lang === 'fr' ? ' : ' : ': ',
        },
        apparence:
          apparence === 'visible' && placement
            ? {
                page: pageIndex,
                x: placement.x,
                y: placement.y,
                largeur: largeurPct / 100,
                image: paraphe?.dataUrl,
                ratioImage: paraphe ? paraphe.height / paraphe.width : undefined,
              }
            : undefined,
      })
      setResultat(sortie.pdf)
      setHorodate(sortie.horodate)
      setAutoriteHorodatage(sortie.autoriteHorodatage ?? '')
      setHorodatageManque(!!sortie.erreurHorodatage)
      setState('done')
      // Le travail est fait : plus rien de secret n'a de raison de rester.
      effacerSecrets()
    } catch (e) {
      const motifEchec = (e as { motif?: string }).motif
      setError(
        motifEchec === 'deja-signe'
          ? t.alreadySignedBody
          : motifEchec === 'chiffre'
            ? t.errors.encrypted
            : motifEchec === 'trop-grand'
              ? t.errors.tooLarge
              : t.errors.signFailed,
      )
      setState('ready')
    }
  }

  /** Relâche le certificat, son mot de passe et le conteneur .p12. */
  function effacerSecrets() {
    effacerOctets(p12)
    setP12(null)
    setNomP12('')
    setMotDePasse('')
    setCertificat(null)
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busySigning} />
      </ToolShell>
    )
  }

  if (state === 'done' && resultat) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={nomFichier}
          size={resultat.byteLength}
          onDownload={() => downloadBlob(resultat.slice(), nomFichier)}
          onReset={reinitialiser}
          extra={
            <div className="max-w-md text-xs text-vellum-300">
              <p>{t.resultAdvanced}</p>
              {horodate && <p className="mt-1">{t.resultTimestamped(autoriteHorodatage)}</p>}
              {horodatageManque && <p className="mt-1">{t.resultNoTimestamp}</p>}
            </div>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-6">
        {state === 'idle' && (
          <FileDropzone
            accept="application/pdf"
            onFiles={surPdf}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && <ErrorNote message={error} />}

        {state === 'ready' && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{file?.name}</p>
                <p className="text-xs text-ink-500">{t.pageCountLabel(pageCount)}</p>
              </div>
              <button
                onClick={reinitialiser}
                aria-label={t.removeFileAria}
                className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            {dejaSigne && (
              <div className="flex items-start gap-3 rounded-xl border border-gold-400/40 bg-gold-50/60 px-4 py-3 text-sm text-ink-900">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-gold-600" />
                <div>
                  <p className="font-semibold">{t.alreadySignedTitle}</p>
                  <p className="mt-1 text-ink-500">{t.alreadySignedBody}</p>
                </div>
              </div>
            )}

            {!dejaSigne && (
              <>
                {/* --- Certificat --- */}
                <section>
                  <h2 className="mb-1 font-display text-lg font-semibold text-ink-900">
                    {t.certSection}
                  </h2>
                  <p className="mb-3 text-xs text-ink-500">{t.certHint}</p>

                  {!certificat ? (
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <input
                          ref={entreeP12}
                          type="file"
                          accept=".p12,.pfx,application/x-pkcs12"
                          className="hidden"
                          onChange={(e) => surCertificat(e.target.files)}
                        />
                        <Button variant="ghost" onClick={() => entreeP12.current?.click()}>
                          <FileKey2 className="size-4" />
                          {t.certPick}
                        </Button>
                        {nomP12 && <span className="text-xs text-ink-500">{t.certPicked(nomP12)}</span>}
                      </div>
                      <OptionRow label={t.certPassword}>
                        <input
                          type="password"
                          autoComplete="off"
                          value={motDePasse}
                          onChange={(e) => setMotDePasse(e.target.value)}
                          placeholder={t.certPasswordPlaceholder}
                          className="w-64 rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
                        />
                      </OptionRow>
                      <div>
                        <Button
                          variant="gold"
                          onClick={ouvrirCertificat}
                          disabled={!p12 || ouvertureEnCours}
                        >
                          {ouvertureEnCours ? t.certOpening : t.certOpen}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3 text-sm">
                      <dl className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-ink-500">{t.certIdentity}</dt>
                          <dd className="font-medium text-ink-900">
                            {certificat.nomCommun}
                            {certificat.organisation && ` — ${certificat.organisation}`}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-ink-500">{t.certIssuer}</dt>
                          <dd className="text-ink-900">{certificat.emetteur || '—'}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-ink-500">{t.certValidity}</dt>
                          <dd className="text-ink-900">
                            {certificat.valideDu?.toLocaleDateString(lang) ?? '—'} →{' '}
                            {certificat.valideAu?.toLocaleDateString(lang) ?? '—'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-ink-500">{t.certSerial}</dt>
                          <dd className="font-mono text-xs text-ink-900">{certificat.numeroSerie}</dd>
                        </div>
                      </dl>
                      <p className="mt-2 text-xs text-ink-500">
                        {t.certChain(certificat.chaine.length)}
                      </p>
                      <button
                        onClick={() => {
                          effacerSecrets()
                        }}
                        className="mt-2 cursor-pointer text-xs text-ink-500 underline underline-offset-4 transition hover:text-ink-900"
                      >
                        {t.certChange}
                      </button>
                    </div>
                  )}

                  <div className="mt-3 flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-xs text-ink-500">
                    <Info className="mt-0.5 size-4 shrink-0 text-gold-500" />
                    <div>
                      <p className="font-semibold text-ink-900">{t.legalTitle}</p>
                      <p className="mt-1">{t.legalBody}</p>
                      <p className="mt-2">{t.privacyNote}</p>
                    </div>
                  </div>
                </section>

                {pret && (
                  <>
                    {/* --- Mentions --- */}
                    <section>
                      <h2 className="mb-2 font-display text-lg font-semibold text-ink-900">
                        {t.detailsSection}
                      </h2>
                      <OptionRow label={t.fieldName}>
                        <TextField value={nom} onChange={(e) => setNom(e.target.value)} />
                      </OptionRow>
                      <OptionRow label={t.fieldReason}>
                        <TextField
                          value={motif}
                          placeholder={t.fieldReasonPlaceholder}
                          onChange={(e) => setMotif(e.target.value)}
                        />
                      </OptionRow>
                      <OptionRow label={t.fieldPlace}>
                        <TextField value={lieu} onChange={(e) => setLieu(e.target.value)} />
                      </OptionRow>
                      <OptionRow label={t.fieldContact}>
                        <TextField value={contact} onChange={(e) => setContact(e.target.value)} />
                      </OptionRow>
                    </section>

                    {/* --- Apparence --- */}
                    <section>
                      <h2 className="mb-2 font-display text-lg font-semibold text-ink-900">
                        {t.appearanceSection}
                      </h2>
                      <OptionRow label={t.appearanceSection} hint={t.appearanceHint}>
                        <SegmentedControl
                          value={apparence}
                          onChange={setApparence}
                          options={[
                            { value: 'visible', label: t.appearanceVisible },
                            { value: 'invisible', label: t.appearanceInvisible },
                          ]}
                        />
                      </OptionRow>

                      {apparence === 'visible' && (
                        <div className="mt-4 flex flex-col items-center gap-4">
                          <div className="w-full">
                            <p className="text-sm font-semibold text-ink-900">{t.drawLabel}</p>
                            <p className="mb-2 text-xs text-ink-500">{t.drawHint}</p>
                          </div>
                          {paraphe ? (
                            <div className="flex flex-col items-center gap-2">
                              <img
                                src={paraphe.dataUrl}
                                alt={t.drawLabel}
                                className="max-h-24 rounded-lg border border-ink-900/10 bg-white p-2"
                              />
                              <p className="text-xs text-ink-500">{t.drawingKept}</p>
                              <Button variant="ghost" onClick={() => setParaphe(null)}>
                                <Trash2 className="size-4" />
                                {t.drawingDrop}
                              </Button>
                            </div>
                          ) : (
                            <>
                              <canvas
                                ref={canevasRef}
                                onPointerDown={surPointerDown}
                                onPointerMove={surPointerMove}
                                onPointerUp={surPointerUp}
                                onPointerLeave={surPointerUp}
                                className="touch-none rounded-2xl border border-ink-900/10 shadow-card"
                                style={{ width: CANEVAS_L, height: CANEVAS_H, maxWidth: '100%' }}
                              />
                              <div className="flex items-center gap-3">
                                <Button variant="ghost" onClick={effacerCanevas}>
                                  <Eraser className="size-4" />
                                  {t.clearButton}
                                </Button>
                                <Button
                                  variant="ghost"
                                  onClick={validerParaphe}
                                  disabled={!aTrace}
                                >
                                  <Check className="size-4" />
                                  {t.useDrawing}
                                </Button>
                              </div>
                            </>
                          )}

                          <div className="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-3">
                            <OptionRow label={t.pageLabel} hint={t.pageHint(pageCount)}>
                              <NumberField
                                min={1}
                                max={pageCount}
                                value={pageIndex + 1}
                                onChange={(e) => {
                                  const valeur = Number(e.target.value)
                                  if (valeur < 1 || valeur > pageCount) return
                                  setPageIndex(valeur - 1)
                                  setPlacement(null)
                                }}
                              />
                            </OptionRow>
                            <OptionRow label={t.widthLabel} hint={t.widthHint(largeurPct)}>
                              <input
                                type="range"
                                min={15}
                                max={60}
                                value={largeurPct}
                                onChange={(e) => setLargeurPct(Number(e.target.value))}
                                className="w-44 accent-gold-400"
                              />
                            </OptionRow>
                          </div>

                          <p className="text-xs text-ink-500">{t.placeInstruction}</p>

                          {apercu && (
                            <div
                              role="button"
                              tabIndex={0}
                              aria-label={t.previewAria}
                              onClick={surClicApercu}
                              className="relative mx-auto w-full max-w-[520px] cursor-crosshair overflow-hidden rounded-xl border border-ink-900/10 shadow-card select-none"
                            >
                              <img
                                src={apercu}
                                alt={t.previewAlt}
                                className="block w-full"
                                draggable={false}
                              />
                              {placement && (
                                <span
                                  aria-label={t.boxAlt}
                                  className="pointer-events-none absolute rounded border-2 border-gold-500/80 bg-gold-100/40"
                                  style={{
                                    left: `${placement.x * 100}%`,
                                    top: `${placement.y * 100}%`,
                                    width: `${largeurPct}%`,
                                    height: `${largeurPct * 0.32}%`,
                                    transform: 'translate(-50%, -50%)',
                                  }}
                                />
                              )}
                            </div>
                          )}
                          {apercuEnCours && <p className="text-sm text-ink-500">{t.previewLoading}</p>}
                        </div>
                      )}
                    </section>

                    {/* --- Horodatage --- */}
                    <section>
                      <h2 className="mb-2 font-display text-lg font-semibold text-ink-900">
                        {t.timestampSection}
                      </h2>
                      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3">
                        <input
                          type="checkbox"
                          checked={horodatage}
                          onChange={(e) => setHorodatage(e.target.checked)}
                          className="mt-0.5 size-4 accent-gold-500"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-ink-900">
                            {t.timestampLabel}
                          </span>
                          <span className="mt-0.5 block text-xs text-ink-500">
                            {t.timestampHint}
                          </span>
                        </span>
                      </label>
                    </section>

                    <div className="flex justify-center">
                      <Button variant="gold" onClick={signer}>
                        {t.signButton}
                      </Button>
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    </ToolShell>
  )
}
