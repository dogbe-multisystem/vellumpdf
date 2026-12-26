import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Check, Eraser, FileText, ImagePlus, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import {
  baseName,
  downloadBlob,
  openPdfJsDoc,
  loadPdf,
  parsePageRanges,
  readFileBytes,
  renderPageToCanvas,
  savePdf,
  closePdfJsDoc,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  extraireParaphe,
  extraireParapheImage,
  parapheDepuisTexte,
  peindreFondCanevas,
  POLICE_MANUSCRITE_CSS,
  type ParapheExtrait,
} from '../../lib/paraphe'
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

const tool = getTool('signer')!

type InkKey = 'noir' | 'bleu'
/** Étape 1 : obtenir la signature (quelle que soit la méthode) ; étape 2 : la placer. */
type Step = 'signature' | 'placer'
/** Comment la signature est obtenue. */
type SignatureSource = 'dessiner' | 'taper' | 'image'
/** Quelles pages reçoivent la signature. */
type WherePages = 'cette' | 'toutes' | 'choisies'

const inkColors: Record<InkKey, string> = {
  noir: '#1a1a1a',
  bleu: '#1a3a8f',
}

const CANVAS_W = 560
const CANVAS_H = 200
const PREVIEW_W = 560

interface Placement {
  /** Position relative (0–1) du centre de la signature sur la page. */
  x: number
  y: number
}

/** jj.mm.aaaa (fr/de/it) ou jj/mm/aaaa (en/es/pt) — jamais l'ordre mois-jour anglo-saxon. */
function formatDateSignature(lang: Lang): string {
  const d = new Date()
  const jj = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const separateur = lang === 'fr' || lang === 'de' || lang === 'it' ? '.' : '/'
  return `${jj}${separateur}${mm}${separateur}${d.getFullYear()}`
}

interface Copy {
  dropLabel: string
  dropHint: string
  removeFileAria: string
  pageCountLabel: (n: number) => string
  stepSignature: string
  stepPlace: string
  stepDownload: string
  sourceLabel: string
  sourceDraw: string
  sourceType: string
  sourceImage: string
  inkBlack: string
  inkBlue: string
  clearButton: string
  validateButton: string
  typePlaceholder: string
  typePreviewPlaceholder: string
  imagePickButton: string
  imagePicked: (nom: string) => string
  imageHint: string
  pageLabel: string
  pageHint: (n: number) => string
  widthLabel: string
  widthHint: (pct: number) => string
  wherePagesLabel: string
  whereCurrentPage: string
  whereAllPages: string
  whereChosenPages: string
  wherePagesHint: string
  rangesLabel: string
  rangesHint: string
  dateLabel: string
  placeInstruction: string
  previewAria: string
  previewAlt: string
  placedAlt: string
  previewLoading: string
  backButton: string
  applyButton: string
  busyApplying: string
  errors: {
    previewFailed: string
    encrypted: string
    openInvalid: string
    emptySignature: string
    emptySignatureImage: string
    readImage: string
    applyFailed: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à signer',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    removeFileAria: 'Retirer',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    stepSignature: '1. Signature',
    stepPlace: '2. Placez',
    stepDownload: '3. Téléchargez',
    sourceLabel: 'Comment obtenir votre signature',
    sourceDraw: 'Dessiner',
    sourceType: 'Taper',
    sourceImage: 'Importer une image',
    inkBlack: 'Noir',
    inkBlue: 'Bleu',
    clearButton: 'Effacer',
    validateButton: 'Valider la signature',
    typePlaceholder: 'Ex. : Jean Dupont',
    typePreviewPlaceholder: 'Votre signature s’affiche ici',
    imagePickButton: 'Choisir le fichier…',
    imagePicked: (nom) => `Fichier choisi : ${nom}`,
    imageHint:
      'PNG ou JPEG d’une signature scannée sur fond clair ; le fond devient transparent automatiquement.',
    pageLabel: 'Page',
    pageHint: (n) => `sur ${n}`,
    widthLabel: 'Largeur de la signature',
    widthHint: (pct) => `${pct}% de la largeur de page`,
    wherePagesLabel: 'Où signer',
    whereCurrentPage: 'Cette page',
    whereAllPages: 'Toutes les pages',
    whereChosenPages: 'Pages choisies',
    wherePagesHint: 'Sur plusieurs pages, la signature est posée au même endroit relatif sur chacune.',
    rangesLabel: 'Pages visées',
    rangesHint: 'Ex. « 1, 3, 5-8 ».',
    dateLabel: 'Ajouter la date',
    placeInstruction: 'Cliquez à l’endroit de la page où poser votre signature.',
    previewAria: 'Aperçu de la page — cliquez pour placer la signature',
    previewAlt: 'Aperçu de la page à signer',
    placedAlt: 'Signature placée',
    previewLoading: 'Chargement de l’aperçu…',
    backButton: 'Recommencer',
    applyButton: 'Appliquer et télécharger',
    busyApplying: 'Apposition de votre signature…',
    errors: {
      previewFailed: 'Impossible d’afficher l’aperçu de cette page.',
      encrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être signé.',
      openInvalid: 'Impossible d’ouvrir ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
      emptySignature: 'Votre signature semble vide. Dessinez-la avant de continuer.',
      emptySignatureImage:
        'Aucun tracé n’a été détecté sur cette image. Choisissez une image avec un fond plus clair que l’encre.',
      readImage: 'Impossible de lire cette image.',
      applyFailed: 'Impossible d’appliquer la signature sur ce document. Réessayez.',
    },
  },
  de: {
    dropLabel: 'PDF zum Signieren ablegen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    removeFileAria: 'Entfernen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    stepSignature: '1. Unterschrift',
    stepPlace: '2. Platzieren',
    stepDownload: '3. Herunterladen',
    sourceLabel: 'Wie möchten Sie Ihre Unterschrift erstellen',
    sourceDraw: 'Zeichnen',
    sourceType: 'Eingeben',
    sourceImage: 'Bild importieren',
    inkBlack: 'Schwarz',
    inkBlue: 'Blau',
    clearButton: 'Löschen',
    validateButton: 'Unterschrift übernehmen',
    typePlaceholder: 'Z. B. Hans Muster',
    typePreviewPlaceholder: 'Ihre Unterschrift erscheint hier',
    imagePickButton: 'Datei wählen…',
    imagePicked: (nom) => `Gewählte Datei: ${nom}`,
    imageHint:
      'PNG oder JPEG einer gescannten Unterschrift auf hellem Grund; der Hintergrund wird automatisch transparent.',
    pageLabel: 'Seite',
    pageHint: (n) => `von ${n}`,
    widthLabel: 'Breite der Unterschrift',
    widthHint: (pct) => `${pct}% der Seitenbreite`,
    wherePagesLabel: 'Wo signieren',
    whereCurrentPage: 'Diese Seite',
    whereAllPages: 'Alle Seiten',
    whereChosenPages: 'Gewählte Seiten',
    wherePagesHint:
      'Auf mehreren Seiten wird die Unterschrift auf jeder an derselben relativen Stelle platziert.',
    rangesLabel: 'Betroffene Seiten',
    rangesHint: 'Z. B. «1, 3, 5-8».',
    dateLabel: 'Datum hinzufügen',
    placeInstruction:
      'Klicken Sie an die Stelle der Seite, an der Ihre Unterschrift platziert werden soll.',
    previewAria: 'Seitenvorschau — klicken, um die Unterschrift zu platzieren',
    previewAlt: 'Vorschau der zu signierenden Seite',
    placedAlt: 'Platzierte Unterschrift',
    previewLoading: 'Vorschau wird geladen…',
    backButton: 'Neu beginnen',
    applyButton: 'Anwenden und herunterladen',
    busyApplying: 'Ihre Unterschrift wird angebracht…',
    errors: {
      previewFailed: 'Die Vorschau dieser Seite kann nicht angezeigt werden.',
      encrypted: 'Diese Datei ist passwortgeschützt und kann nicht signiert werden.',
      openInvalid: 'Dieses PDF kann nicht geöffnet werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
      emptySignature: 'Ihre Unterschrift scheint leer zu sein. Zeichnen Sie sie, bevor Sie fortfahren.',
      emptySignatureImage:
        'Auf diesem Bild wurde keine Zeichnung erkannt. Wählen Sie ein Bild mit einem helleren Hintergrund als die Tinte.',
      readImage: 'Dieses Bild kann nicht gelesen werden.',
      applyFailed: 'Die Unterschrift kann nicht auf dieses Dokument angewendet werden. Versuchen Sie es erneut.',
    },
  },
  it: {
    dropLabel: 'Trascini qui il PDF da firmare',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    removeFileAria: 'Rimuovere',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    stepSignature: '1. Firma',
    stepPlace: '2. Posizioni',
    stepDownload: '3. Scarichi',
    sourceLabel: 'Come vuole ottenere la Sua firma',
    sourceDraw: 'Disegnare',
    sourceType: 'Digitare',
    sourceImage: 'Importare un’immagine',
    inkBlack: 'Nero',
    inkBlue: 'Blu',
    clearButton: 'Cancellare',
    validateButton: 'Confermare la firma',
    typePlaceholder: 'Es.: Mario Rossi',
    typePreviewPlaceholder: 'La Sua firma appare qui',
    imagePickButton: 'Scelga il file…',
    imagePicked: (nom) => `File scelto: ${nom}`,
    imageHint:
      'PNG o JPEG di una firma scansionata su sfondo chiaro; lo sfondo diventa trasparente automaticamente.',
    pageLabel: 'Pagina',
    pageHint: (n) => `su ${n}`,
    widthLabel: 'Larghezza della firma',
    widthHint: (pct) => `${pct}% della larghezza della pagina`,
    wherePagesLabel: 'Dove firmare',
    whereCurrentPage: 'Questa pagina',
    whereAllPages: 'Tutte le pagine',
    whereChosenPages: 'Pagine scelte',
    wherePagesHint: 'Su più pagine, la firma viene collocata nella stessa posizione relativa su ciascuna.',
    rangesLabel: 'Pagine interessate',
    rangesHint: 'Es. «1, 3, 5-8».',
    dateLabel: 'Aggiungere la data',
    placeInstruction: 'Clicchi sul punto della pagina in cui posizionare la Sua firma.',
    previewAria: 'Anteprima della pagina — clicchi per posizionare la firma',
    previewAlt: 'Anteprima della pagina da firmare',
    placedAlt: 'Firma posizionata',
    previewLoading: 'Caricamento dell’anteprima…',
    backButton: 'Ricominciare',
    applyButton: 'Applicare e scaricare',
    busyApplying: 'Applicazione della Sua firma…',
    errors: {
      previewFailed: 'Impossibile visualizzare l’anteprima di questa pagina.',
      encrypted: 'Questo file è protetto da password e non può essere firmato.',
      openInvalid: 'Impossibile aprire questo PDF. Verifichi che si tratti di un file valido.',
      emptySignature: 'La Sua firma sembra vuota. La disegni prima di continuare.',
      emptySignatureImage:
        'Non è stato rilevato alcun tratto su questa immagine. Scelga un’immagine con uno sfondo più chiaro dell’inchiostro.',
      readImage: 'Impossibile leggere questa immagine.',
      applyFailed: 'Impossibile applicare la firma a questo documento. Riprovi.',
    },
  },
  en: {
    dropLabel: 'Drop the PDF you want to sign',
    dropHint: 'or click to browse your files',
    removeFileAria: 'Remove',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    stepSignature: '1. Signature',
    stepPlace: '2. Place',
    stepDownload: '3. Download',
    sourceLabel: 'How to get your signature',
    sourceDraw: 'Draw',
    sourceType: 'Type',
    sourceImage: 'Import an image',
    inkBlack: 'Black',
    inkBlue: 'Blue',
    clearButton: 'Clear',
    validateButton: 'Confirm signature',
    typePlaceholder: 'E.g. John Smith',
    typePreviewPlaceholder: 'Your signature appears here',
    imagePickButton: 'Choose the file…',
    imagePicked: (nom) => `Chosen file: ${nom}`,
    imageHint:
      'PNG or JPEG of a scanned signature on a light background; the background becomes transparent automatically.',
    pageLabel: 'Page',
    pageHint: (n) => `of ${n}`,
    widthLabel: 'Signature width',
    widthHint: (pct) => `${pct}% of page width`,
    wherePagesLabel: 'Where to sign',
    whereCurrentPage: 'This page',
    whereAllPages: 'All pages',
    whereChosenPages: 'Chosen pages',
    wherePagesHint: 'Across several pages, the signature is placed at the same relative spot on each one.',
    rangesLabel: 'Pages to sign',
    rangesHint: 'E.g. “1, 3, 5-8”.',
    dateLabel: 'Add the date',
    placeInstruction: 'Click where on the page you want to place your signature.',
    previewAria: 'Page preview — click to place the signature',
    previewAlt: 'Preview of the page to sign',
    placedAlt: 'Placed signature',
    previewLoading: 'Loading preview…',
    backButton: 'Start over',
    applyButton: 'Apply and download',
    busyApplying: 'Applying your signature…',
    errors: {
      previewFailed: 'This page’s preview can’t be displayed.',
      encrypted: 'This file is password-protected and can’t be signed.',
      openInvalid: 'This PDF can’t be opened. Check that it’s a valid file.',
      emptySignature: 'Your signature appears empty. Draw it before continuing.',
      emptySignatureImage:
        'No stroke was detected on this image. Choose an image with a background lighter than the ink.',
      readImage: 'This image can’t be read.',
      applyFailed: 'The signature can’t be applied to this document. Please try again.',
    },
  },
  es: {
    dropLabel: 'Suelte el PDF que desea firmar',
    dropHint: 'o haga clic para examinar sus archivos',
    removeFileAria: 'Retirar',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    stepSignature: '1. Firma',
    stepPlace: '2. Coloque',
    stepDownload: '3. Descargue',
    sourceLabel: 'Cómo desea obtener su firma',
    sourceDraw: 'Dibujar',
    sourceType: 'Escribir',
    sourceImage: 'Importar una imagen',
    inkBlack: 'Negro',
    inkBlue: 'Azul',
    clearButton: 'Borrar',
    validateButton: 'Confirmar la firma',
    typePlaceholder: 'Ej.: Juan Pérez',
    typePreviewPlaceholder: 'Su firma aparece aquí',
    imagePickButton: 'Elegir el archivo…',
    imagePicked: (nom) => `Archivo elegido: ${nom}`,
    imageHint:
      'PNG o JPEG de una firma escaneada sobre un fondo claro; el fondo se vuelve transparente automáticamente.',
    pageLabel: 'Página',
    pageHint: (n) => `de ${n}`,
    widthLabel: 'Ancho de la firma',
    widthHint: (pct) => `${pct}% del ancho de la página`,
    wherePagesLabel: 'Dónde firmar',
    whereCurrentPage: 'Esta página',
    whereAllPages: 'Todas las páginas',
    whereChosenPages: 'Páginas elegidas',
    wherePagesHint: 'En varias páginas, la firma se coloca en el mismo lugar relativo de cada una.',
    rangesLabel: 'Páginas a firmar',
    rangesHint: 'Ej. «1, 3, 5-8».',
    dateLabel: 'Añadir la fecha',
    placeInstruction: 'Haga clic en el lugar de la página donde desea colocar su firma.',
    previewAria: 'Vista previa de la página — haga clic para colocar la firma',
    previewAlt: 'Vista previa de la página a firmar',
    placedAlt: 'Firma colocada',
    previewLoading: 'Cargando la vista previa…',
    backButton: 'Empezar de nuevo',
    applyButton: 'Aplicar y descargar',
    busyApplying: 'Aplicando su firma…',
    errors: {
      previewFailed: 'No se puede mostrar la vista previa de esta página.',
      encrypted: 'Este archivo está protegido por contraseña y no se puede firmar.',
      openInvalid: 'No se puede abrir este PDF. Compruebe que se trate de un archivo válido.',
      emptySignature: 'Su firma parece estar vacía. Dibújela antes de continuar.',
      emptySignatureImage:
        'No se detectó ningún trazo en esta imagen. Elija una imagen con un fondo más claro que la tinta.',
      readImage: 'No es posible leer esta imagen.',
      applyFailed: 'No se puede aplicar la firma a este documento. Vuelva a intentarlo.',
    },
  },
  pt: {
    dropLabel: 'Solte o PDF que deseja assinar',
    dropHint: 'ou clique para procurar seus arquivos',
    removeFileAria: 'Remover',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    stepSignature: '1. Assinatura',
    stepPlace: '2. Posicione',
    stepDownload: '3. Baixe',
    sourceLabel: 'Como deseja obter a sua assinatura',
    sourceDraw: 'Desenhar',
    sourceType: 'Digitar',
    sourceImage: 'Importar uma imagem',
    inkBlack: 'Preto',
    inkBlue: 'Azul',
    clearButton: 'Apagar',
    validateButton: 'Confirmar a assinatura',
    typePlaceholder: 'Ex.: João Silva',
    typePreviewPlaceholder: 'A sua assinatura aparece aqui',
    imagePickButton: 'Escolher o arquivo…',
    imagePicked: (nom) => `Arquivo escolhido: ${nom}`,
    imageHint:
      'PNG ou JPEG de uma assinatura digitalizada em fundo claro; o fundo torna-se transparente automaticamente.',
    pageLabel: 'Página',
    pageHint: (n) => `de ${n}`,
    widthLabel: 'Largura da assinatura',
    widthHint: (pct) => `${pct}% da largura da página`,
    wherePagesLabel: 'Onde assinar',
    whereCurrentPage: 'Esta página',
    whereAllPages: 'Todas as páginas',
    whereChosenPages: 'Páginas escolhidas',
    wherePagesHint: 'Em várias páginas, a assinatura é colocada no mesmo lugar relativo em cada uma.',
    rangesLabel: 'Páginas visadas',
    rangesHint: 'Ex.: «1, 3, 5-8».',
    dateLabel: 'Adicionar a data',
    placeInstruction: 'Clique no local da página onde deseja colocar a sua assinatura.',
    previewAria: 'Pré-visualização da página — clique para posicionar a assinatura',
    previewAlt: 'Pré-visualização da página a assinar',
    placedAlt: 'Assinatura posicionada',
    previewLoading: 'Carregando a pré-visualização…',
    backButton: 'Recomeçar',
    applyButton: 'Aplicar e baixar',
    busyApplying: 'Aplicando a sua assinatura…',
    errors: {
      previewFailed: 'Não foi possível exibir a pré-visualização desta página.',
      encrypted: 'Este arquivo está protegido por senha e não pode ser assinado.',
      openInvalid: 'Não foi possível abrir este PDF. Verifique se é um arquivo válido.',
      emptySignature: 'A sua assinatura parece vazia. Desenhe-a antes de continuar.',
      emptySignatureImage:
        'Não foi detectado nenhum traço nesta imagem. Escolha uma imagem com um fundo mais claro do que a tinta.',
      readImage: 'Não é possível ler esta imagem.',
      applyFailed: 'Não foi possível aplicar a assinatura a este documento. Tente novamente.',
    },
  },
  hi: {
    dropLabel: 'हस्ताक्षर करने वाली PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    removeFileAria: 'हटाएँ',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    stepSignature: '1. हस्ताक्षर',
    stepPlace: '2. स्थान चुनें',
    stepDownload: '3. डाउनलोड करें',
    sourceLabel: 'अपना हस्ताक्षर कैसे बनाएँ',
    sourceDraw: 'ड्रॉ करें',
    sourceType: 'टाइप करें',
    sourceImage: 'इमेज इंपोर्ट करें',
    inkBlack: 'काला',
    inkBlue: 'नीला',
    clearButton: 'मिटाएँ',
    validateButton: 'हस्ताक्षर की पुष्टि करें',
    typePlaceholder: 'जैसे: राहुल शर्मा',
    typePreviewPlaceholder: 'आपका हस्ताक्षर यहाँ दिखेगा',
    imagePickButton: 'फ़ाइल चुनें…',
    imagePicked: (nom) => `चुनी गई फ़ाइल: ${nom}`,
    imageHint:
      'हल्की पृष्ठभूमि पर स्कैन किए गए हस्ताक्षर की PNG या JPEG; पृष्ठभूमि अपने आप पारदर्शी हो जाती है।',
    pageLabel: 'पृष्ठ',
    pageHint: (n) => `/ ${n}`,
    widthLabel: 'हस्ताक्षर की चौड़ाई',
    widthHint: (pct) => `पृष्ठ की चौड़ाई का ${pct}%`,
    wherePagesLabel: 'कहाँ हस्ताक्षर करें',
    whereCurrentPage: 'यह पृष्ठ',
    whereAllPages: 'सभी पृष्ठ',
    whereChosenPages: 'चुने हुए पृष्ठ',
    wherePagesHint: 'कई पृष्ठों पर, हस्ताक्षर हर पृष्ठ पर एक ही सापेक्ष स्थान पर लगाया जाता है।',
    rangesLabel: 'लक्षित पृष्ठ',
    rangesHint: 'जैसे “1, 3, 5-8”।',
    dateLabel: 'तारीख़ जोड़ें',
    placeInstruction: 'पृष्ठ पर जिस जगह हस्ताक्षर लगाना है, वहाँ क्लिक करें।',
    previewAria: 'पृष्ठ का प्रीव्यू — हस्ताक्षर लगाने के लिए क्लिक करें',
    previewAlt: 'हस्ताक्षर करने वाले पृष्ठ का प्रीव्यू',
    placedAlt: 'लगाया गया हस्ताक्षर',
    previewLoading: 'प्रीव्यू लोड हो रहा है…',
    backButton: 'फिर से शुरू करें',
    applyButton: 'लागू करें और डाउनलोड करें',
    busyApplying: 'आपका हस्ताक्षर लगाया जा रहा है…',
    errors: {
      previewFailed: 'इस पृष्ठ का प्रीव्यू नहीं दिखाया जा सका।',
      encrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और इस पर हस्ताक्षर नहीं किया जा सकता।',
      openInvalid: 'यह PDF खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
      emptySignature: 'आपका हस्ताक्षर खाली लगता है। आगे बढ़ने से पहले उसे ड्रॉ करें।',
      emptySignatureImage:
        'इस इमेज में कोई रेखा नहीं मिली। ऐसी इमेज चुनें जिसकी पृष्ठभूमि स्याही से हल्की हो।',
      readImage: 'यह इमेज पढ़ी नहीं जा सकी।',
      applyFailed: 'इस दस्तावेज़ पर हस्ताक्षर लागू नहीं किया जा सका। फिर से कोशिश करें।',
    },
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد توقيعه',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    removeFileAria: 'إزالة',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    stepSignature: '1. التوقيع',
    stepPlace: '2. حدّد موضعه',
    stepDownload: '3. نزّل الملف',
    sourceLabel: 'كيف تحصل على توقيعك',
    sourceDraw: 'رسم',
    sourceType: 'كتابة',
    sourceImage: 'استيراد صورة',
    inkBlack: 'أسود',
    inkBlue: 'أزرق',
    clearButton: 'مسح',
    validateButton: 'اعتماد التوقيع',
    typePlaceholder: 'مثلًا: Ahmed Salem',
    typePreviewPlaceholder: 'يظهر توقيعك هنا',
    imagePickButton: 'اختيار الملف…',
    imagePicked: (nom) => `الملف المختار: ${nom}`,
    imageHint:
      'صورة PNG أو JPEG لتوقيع ممسوح ضوئيًا على خلفية فاتحة؛ وتصبح الخلفية شفافة تلقائيًا.',
    pageLabel: 'الصفحة',
    pageHint: (n) => `من ${n}`,
    widthLabel: 'عرض التوقيع',
    widthHint: (pct) => `${pct}% من عرض الصفحة`,
    wherePagesLabel: 'أين توقّع',
    whereCurrentPage: 'هذه الصفحة',
    whereAllPages: 'كل الصفحات',
    whereChosenPages: 'صفحات مختارة',
    wherePagesHint: 'عند التوقيع على عدة صفحات، يوضع التوقيع في الموضع النسبي نفسه على كل منها.',
    rangesLabel: 'الصفحات المقصودة',
    rangesHint: 'مثال: «1, 3, 5-8».',
    dateLabel: 'إضافة التاريخ',
    placeInstruction: 'انقر على موضع الصفحة الذي تريد وضع توقيعك فيه.',
    previewAria: 'معاينة الصفحة — انقر لوضع التوقيع',
    previewAlt: 'معاينة الصفحة المراد توقيعها',
    placedAlt: 'التوقيع الموضوع',
    previewLoading: 'جارٍ تحميل المعاينة…',
    backButton: 'البدء من جديد',
    applyButton: 'تطبيق وتنزيل',
    busyApplying: 'جارٍ وضع توقيعك…',
    errors: {
      previewFailed: 'تعذّر عرض معاينة هذه الصفحة.',
      encrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن توقيعه.',
      openInvalid: 'تعذّر فتح ملف PDF هذا. تأكد من أنه ملف صالح.',
      emptySignature: 'يبدو أن توقيعك فارغ. ارسمه قبل المتابعة.',
      emptySignatureImage:
        'لم يُكتشف أي خط في هذه الصورة. اختر صورة خلفيتها أفتح من الحبر.',
      readImage: 'تعذّرت قراءة هذه الصورة.',
      applyFailed: 'تعذّر تطبيق التوقيع على هذا المستند. أعد المحاولة.',
    },
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการลงนาม',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    removeFileAria: 'นำออก',
    pageCountLabel: (n) => `${n} หน้า`,
    stepSignature: '1. ลายเซ็น',
    stepPlace: '2. วางตำแหน่ง',
    stepDownload: '3. ดาวน์โหลด',
    sourceLabel: 'วิธีสร้างลายเซ็นของคุณ',
    sourceDraw: 'วาด',
    sourceType: 'พิมพ์',
    sourceImage: 'นำเข้ารูปภาพ',
    inkBlack: 'ดำ',
    inkBlue: 'น้ำเงิน',
    clearButton: 'ล้าง',
    validateButton: 'ยืนยันลายเซ็น',
    typePlaceholder: 'เช่น: สมชาย ใจดี',
    typePreviewPlaceholder: 'ลายเซ็นของคุณจะแสดงที่นี่',
    imagePickButton: 'เลือกไฟล์…',
    imagePicked: (nom) => `ไฟล์ที่เลือก: ${nom}`,
    imageHint:
      'PNG หรือ JPEG ของลายเซ็นที่สแกนบนพื้นสีอ่อน พื้นหลังจะกลายเป็นโปร่งใสโดยอัตโนมัติ',
    pageLabel: 'หน้า',
    pageHint: (n) => `จาก ${n}`,
    widthLabel: 'ความกว้างของลายเซ็น',
    widthHint: (pct) => `${pct}% ของความกว้างหน้า`,
    wherePagesLabel: 'ลงนามที่ไหน',
    whereCurrentPage: 'หน้านี้',
    whereAllPages: 'ทุกหน้า',
    whereChosenPages: 'หน้าที่เลือก',
    wherePagesHint: 'เมื่อลงนามหลายหน้า ลายเซ็นจะวางที่ตำแหน่งสัมพัทธ์เดียวกันในแต่ละหน้า',
    rangesLabel: 'หน้าที่ต้องการ',
    rangesHint: 'เช่น “1, 3, 5-8”',
    dateLabel: 'เพิ่มวันที่',
    placeInstruction: 'คลิกตรงตำแหน่งบนหน้าที่ต้องการวางลายเซ็น',
    previewAria: 'ตัวอย่างหน้า — คลิกเพื่อวางลายเซ็น',
    previewAlt: 'ตัวอย่างหน้าที่จะลงนาม',
    placedAlt: 'ลายเซ็นที่วางแล้ว',
    previewLoading: 'กำลังโหลดตัวอย่าง…',
    backButton: 'เริ่มใหม่',
    applyButton: 'ใช้และดาวน์โหลด',
    busyApplying: 'กำลังประทับลายเซ็นของคุณ…',
    errors: {
      previewFailed: 'แสดงตัวอย่างของหน้านี้ไม่ได้',
      encrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและลงนามไม่ได้',
      openInvalid: 'เปิด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
      emptySignature: 'ลายเซ็นของคุณดูเหมือนว่างเปล่า โปรดวาดก่อนดำเนินการต่อ',
      emptySignatureImage:
        'ไม่พบเส้นลายเซ็นในรูปภาพนี้ โปรดเลือกรูปภาพที่พื้นหลังสว่างกว่าหมึก',
      readImage: 'อ่านรูปภาพนี้ไม่ได้',
      applyFailed: 'ใส่ลายเซ็นลงในเอกสารนี้ไม่ได้ โปรดลองอีกครั้ง',
    },
  },
  ja: {
    dropLabel: '署名するPDFをここにドロップ',
    dropHint: 'またはクリックしてファイルを選択',
    removeFileAria: '削除',
    pageCountLabel: (n) => `${n}ページ`,
    stepSignature: '1. 署名',
    stepPlace: '2. 配置',
    stepDownload: '3. ダウンロード',
    sourceLabel: '署名の作り方',
    sourceDraw: '手書き',
    sourceType: '入力',
    sourceImage: '画像を読み込む',
    inkBlack: '黒',
    inkBlue: '青',
    clearButton: '消去',
    validateButton: '署名を確定',
    typePlaceholder: '例：山田 太郎',
    typePreviewPlaceholder: 'ここに署名が表示されます',
    imagePickButton: 'ファイルを選択…',
    imagePicked: (nom) => `選択したファイル：${nom}`,
    imageHint:
      '明るい背景で撮影またはスキャンした署名の、PNGまたはJPEG。背景は自動的に透明になります。',
    pageLabel: 'ページ',
    pageHint: (n) => `/ ${n}ページ`,
    widthLabel: '署名の幅',
    widthHint: (pct) => `ページ幅の${pct}％`,
    wherePagesLabel: '署名する場所',
    whereCurrentPage: 'このページ',
    whereAllPages: 'すべてのページ',
    whereChosenPages: '選択したページ',
    wherePagesHint: '複数のページに署名する場合、各ページの同じ相対位置に署名が置かれます。',
    rangesLabel: '対象のページ',
    rangesHint: '例：「1, 3, 5-8」。',
    dateLabel: '日付を追加',
    placeInstruction: '署名を置きたいページ上の位置をクリックしてください。',
    previewAria: 'ページのプレビュー — クリックして署名を配置',
    previewAlt: '署名するページのプレビュー',
    placedAlt: '配置された署名',
    previewLoading: 'プレビューを読み込んでいます…',
    backButton: 'やり直す',
    applyButton: '適用してダウンロード',
    busyApplying: '署名を適用しています…',
    errors: {
      previewFailed: 'このページのプレビューを表示できませんでした。',
      encrypted: 'このファイルはパスワードで保護されているため、署名できません。',
      openInvalid: 'このPDFを開けません。有効なファイルかどうかご確認ください。',
      emptySignature: '署名が空のようです。続ける前に、署名を描いてください。',
      emptySignatureImage:
        'この画像からは線が検出されませんでした。インクより背景が明るい画像を選んでください。',
      readImage: 'この画像を読み取れません。',
      applyFailed: 'このドキュメントに署名を適用できませんでした。もう一度お試しください。',
    },
  },
  uk: {
    dropLabel: 'Перетягніть PDF, який хочете підписати',
    dropHint: 'або натисніть, щоб вибрати файли',
    removeFileAria: 'Видалити',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    stepSignature: '1. Підпис',
    stepPlace: '2. Розмістіть',
    stepDownload: '3. Завантажте',
    sourceLabel: 'Як Ви хочете отримати свій підпис',
    sourceDraw: 'Намалювати',
    sourceType: 'Ввести',
    sourceImage: 'Імпортувати зображення',
    inkBlack: 'Чорний',
    inkBlue: 'Синій',
    clearButton: 'Стерти',
    validateButton: 'Підтвердити підпис',
    typePlaceholder: 'Напр.: Олена Коваленко',
    typePreviewPlaceholder: 'Ваш підпис зʼявляється тут',
    imagePickButton: 'Вибрати файл…',
    imagePicked: (nom) => `Обраний файл: ${nom}`,
    imageHint:
      'PNG або JPEG відсканованого підпису на світлому тлі; тло автоматично стає прозорим.',
    pageLabel: 'Сторінка',
    pageHint: (n) => `із ${n}`,
    widthLabel: 'Ширина підпису',
    widthHint: (pct) => `${pct}% ширини сторінки`,
    wherePagesLabel: 'Де підписати',
    whereCurrentPage: 'Ця сторінка',
    whereAllPages: 'Усі сторінки',
    whereChosenPages: 'Обрані сторінки',
    wherePagesHint: 'На кількох сторінках підпис розміщується в тому самому відносному місці на кожній.',
    rangesLabel: 'Цільові сторінки',
    rangesHint: 'Напр.: «1, 3, 5-8».',
    dateLabel: 'Додати дату',
    placeInstruction: 'Натисніть на місце на сторінці, де хочете розмістити свій підпис.',
    previewAria: 'Попередній перегляд сторінки: натисніть, щоб розмістити підпис',
    previewAlt: 'Попередній перегляд сторінки, яку треба підписати',
    placedAlt: 'Розміщений підпис',
    previewLoading: 'Завантаження попереднього перегляду…',
    backButton: 'Почати спочатку',
    applyButton: 'Застосувати й завантажити',
    busyApplying: 'Застосування Вашого підпису…',
    errors: {
      previewFailed: 'Не вдалося показати попередній перегляд цієї сторінки.',
      encrypted: 'Цей файл захищено паролем, і його не можна підписати.',
      openInvalid: 'Не вдалося відкрити цей PDF. Перевірте, чи це дійсний файл.',
      emptySignature: 'Ваш підпис виглядає порожнім. Намалюйте його, перш ніж продовжити.',
      emptySignatureImage:
        'На цьому зображенні не виявлено жодного штриха. Виберіть зображення, на якому тло світліше за чорнило.',
      readImage: 'Не вдається прочитати це зображення.',
      applyFailed: 'Не вдалося застосувати підпис до цього документа. Спробуйте ще раз.',
    },
  },
  ko: {
    dropLabel: '서명할 PDF를 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    removeFileAria: '제거',
    pageCountLabel: (n) => `${n}페이지`,
    stepSignature: '1. 서명',
    stepPlace: '2. 위치 지정',
    stepDownload: '3. 내려받기',
    sourceLabel: '서명을 어떻게 만드시겠습니까?',
    sourceDraw: '그리기',
    sourceType: '입력하기',
    sourceImage: '이미지 가져오기',
    inkBlack: '검정',
    inkBlue: '파랑',
    clearButton: '지우기',
    validateButton: '서명 확정',
    typePlaceholder: '예: 홍길동',
    typePreviewPlaceholder: '서명이 여기에 표시됩니다',
    imagePickButton: '파일 선택…',
    imagePicked: (nom) => `선택한 파일: ${nom}`,
    imageHint:
      '밝은 배경에 스캔한 서명의 PNG 또는 JPEG입니다. 배경은 자동으로 투명해집니다.',
    pageLabel: '페이지',
    pageHint: (n) => `/ ${n}`,
    widthLabel: '서명 너비',
    widthHint: (pct) => `페이지 너비의 ${pct}%`,
    wherePagesLabel: '서명할 위치',
    whereCurrentPage: '현재 페이지',
    whereAllPages: '모든 페이지',
    whereChosenPages: '선택한 페이지',
    wherePagesHint: '여러 페이지에 서명하면 각 페이지에서 같은 상대 위치에 서명이 놓입니다.',
    rangesLabel: '대상 페이지',
    rangesHint: '예: 「1, 3, 5-8」.',
    dateLabel: '날짜 추가',
    placeInstruction: '서명을 놓을 페이지의 위치를 클릭하세요.',
    previewAria: '페이지 미리보기 — 클릭하여 서명 위치 지정',
    previewAlt: '서명할 페이지 미리보기',
    placedAlt: '배치된 서명',
    previewLoading: '미리보기를 불러오는 중…',
    backButton: '다시 시작',
    applyButton: '적용하고 내려받기',
    busyApplying: '서명을 적용하는 중…',
    errors: {
      previewFailed: '이 페이지의 미리보기를 표시할 수 없습니다.',
      encrypted: '이 파일은 비밀번호로 보호되어 있어 서명할 수 없습니다.',
      openInvalid: '이 PDF를 열 수 없습니다. 올바른 파일인지 확인해 주세요.',
      emptySignature: '서명이 비어 있는 것 같습니다. 계속하기 전에 서명을 그려 주세요.',
      emptySignatureImage:
        '이 이미지에서 획이 감지되지 않았습니다. 잉크보다 배경이 더 밝은 이미지를 선택해 주세요.',
      readImage: '이 이미지를 읽을 수 없습니다.',
      applyFailed: '이 문서에 서명을 적용할 수 없습니다. 다시 시도해 주세요.',
    },
  },
  ru: {
    dropLabel: 'Перетащите PDF, который нужно подписать',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    removeFileAria: 'Убрать',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    stepSignature: '1. Подпись',
    stepPlace: '2. Разместите',
    stepDownload: '3. Скачайте',
    sourceLabel: 'Как получить вашу подпись',
    sourceDraw: 'Нарисовать',
    sourceType: 'Напечатать',
    sourceImage: 'Загрузить изображение',
    inkBlack: 'Чёрный',
    inkBlue: 'Синий',
    clearButton: 'Стереть',
    validateButton: 'Подтвердить подпись',
    typePlaceholder: 'Напр.: Иван Петров',
    typePreviewPlaceholder: 'Здесь появится ваша подпись',
    imagePickButton: 'Выбрать файл…',
    imagePicked: (nom) => `Выбран файл: ${nom}`,
    imageHint:
      'PNG или JPEG с подписью, отсканированной на светлом фоне; фон автоматически становится прозрачным.',
    pageLabel: 'Страница',
    pageHint: (n) => `из ${n}`,
    widthLabel: 'Ширина подписи',
    widthHint: (pct) => `${pct}% ширины страницы`,
    wherePagesLabel: 'Где подписать',
    whereCurrentPage: 'Эта страница',
    whereAllPages: 'Все страницы',
    whereChosenPages: 'Выбранные страницы',
    wherePagesHint: 'На нескольких страницах подпись ставится в одном и том же относительном месте на каждой.',
    rangesLabel: 'Нужные страницы',
    rangesHint: 'Напр. «1, 3, 5-8».',
    dateLabel: 'Добавить дату',
    placeInstruction: 'Нажмите на то место страницы, где нужно поставить подпись.',
    previewAria: 'Предварительный просмотр страницы — нажмите, чтобы разместить подпись',
    previewAlt: 'Предварительный просмотр страницы для подписи',
    placedAlt: 'Подпись размещена',
    previewLoading: 'Загрузка предварительного просмотра…',
    backButton: 'Начать заново',
    applyButton: 'Применить и скачать',
    busyApplying: 'Нанесение вашей подписи…',
    errors: {
      previewFailed: 'Не удалось показать предварительный просмотр этой страницы.',
      encrypted: 'Этот файл защищён паролем и не может быть подписан.',
      openInvalid: 'Не удалось открыть этот PDF. Убедитесь, что это действительно исправный файл.',
      emptySignature: 'ваша подпись, похоже, пуста. Нарисуйте её, прежде чем продолжить.',
      emptySignatureImage:
        'На этом изображении не обнаружено ни одного штриха. Выберите изображение, где фон светлее чернил.',
      readImage: 'Не удалось прочитать это изображение.',
      applyFailed: 'Не удалось нанести подпись на этот документ. Повторите попытку.',
    },
  },
  zh: {
    dropLabel: '请放入要签名的 PDF',
    dropHint: '或点击浏览您的文件',
    removeFileAria: '移除',
    pageCountLabel: (n) => `${n} 页`,
    stepSignature: '1. 签名',
    stepPlace: '2. 放置',
    stepDownload: '3. 下载',
    sourceLabel: '如何获得您的签名',
    sourceDraw: '手绘',
    sourceType: '输入',
    sourceImage: '导入图片',
    inkBlack: '黑色',
    inkBlue: '蓝色',
    clearButton: '清除',
    validateButton: '确认签名',
    typePlaceholder: '例如：张三',
    typePreviewPlaceholder: '您的签名会显示在这里',
    imagePickButton: '选择文件…',
    imagePicked: (nom) => `已选择文件：${nom}`,
    imageHint:
      '在浅色背景上扫描的签名，PNG 或 JPEG 格式；背景会自动变为透明。',
    pageLabel: '页码',
    pageHint: (n) => `共 ${n} 页`,
    widthLabel: '签名宽度',
    widthHint: (pct) => `占页面宽度的 ${pct}%`,
    wherePagesLabel: '在哪里签名',
    whereCurrentPage: '这一页',
    whereAllPages: '所有页面',
    whereChosenPages: '指定的页面',
    wherePagesHint: '在多页上签名时，签名会放在每一页相同的相对位置。',
    rangesLabel: '目标页面',
    rangesHint: '例如“1, 3, 5-8”。',
    dateLabel: '添加日期',
    placeInstruction: '请在页面上要放置签名的位置点击。',
    previewAria: '页面预览——点击以放置签名',
    previewAlt: '要签名的页面预览',
    placedAlt: '已放置的签名',
    previewLoading: '正在加载预览…',
    backButton: '重新开始',
    applyButton: '应用并下载',
    busyApplying: '正在添加您的签名…',
    errors: {
      previewFailed: '无法显示此页面的预览。',
      encrypted: '此文件受密码保护，无法签名。',
      openInvalid: '无法打开此 PDF。请确认它是有效的文件。',
      emptySignature: '您的签名似乎是空的。请先绘制，再继续。',
      emptySignatureImage:
        '在这张图片上没有检测到任何笔迹。请选择背景比墨迹更浅的图片。',
      readImage: '无法读取这张图片。',
      applyFailed: '无法将签名应用到此文档。请重试。',
    },
  },
  pl: {
    dropLabel: 'Upuść plik PDF, który chcesz podpisać',
    dropHint: 'albo kliknij, aby wybrać plik',
    removeFileAria: 'Usuń',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    stepSignature: '1. Podpis',
    stepPlace: '2. Umieść',
    stepDownload: '3. Pobierz',
    sourceLabel: 'Jak chcesz uzyskać swój podpis',
    sourceDraw: 'Narysuj',
    sourceType: 'Wpisz',
    sourceImage: 'Zaimportuj obraz',
    inkBlack: 'Czarny',
    inkBlue: 'Niebieski',
    clearButton: 'Wyczyść',
    validateButton: 'Zatwierdź podpis',
    typePlaceholder: 'Np.: Jan Kowalski',
    typePreviewPlaceholder: 'Twój podpis pojawi się tutaj',
    imagePickButton: 'Wybierz plik…',
    imagePicked: (nom) => `Wybrany plik: ${nom}`,
    imageHint:
      'PNG lub JPEG zeskanowanego podpisu na jasnym tle; tło staje się przezroczyste automatycznie.',
    pageLabel: 'Strona',
    pageHint: (n) => `z ${n}`,
    widthLabel: 'Szerokość podpisu',
    widthHint: (pct) => `${pct}% szerokości strony`,
    wherePagesLabel: 'Gdzie podpisać',
    whereCurrentPage: 'Ta strona',
    whereAllPages: 'Wszystkie strony',
    whereChosenPages: 'Wybrane strony',
    wherePagesHint: 'Na kilku stronach podpis jest umieszczany w tym samym względnym miejscu na każdej z nich.',
    rangesLabel: 'Wybrane strony',
    rangesHint: 'Np.: „1, 3, 5-8”.',
    dateLabel: 'Dodaj datę',
    placeInstruction: 'Kliknij miejsce na stronie, w którym chcesz umieścić swój podpis.',
    previewAria: 'Podgląd strony — kliknij, aby umieścić podpis',
    previewAlt: 'Podgląd strony do podpisania',
    placedAlt: 'Umieszczony podpis',
    previewLoading: 'Wczytywanie podglądu…',
    backButton: 'Zacznij od nowa',
    applyButton: 'Zastosuj i pobierz',
    busyApplying: 'Umieszczanie podpisu…',
    errors: {
      previewFailed: 'Nie udało się wyświetlić podglądu tej strony.',
      encrypted: 'Ten plik jest zabezpieczony hasłem i nie można go podpisać.',
      openInvalid: 'Nie udało się otworzyć tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
      emptySignature: 'Twój podpis wygląda na pusty. Narysuj go przed kontynuowaniem.',
      emptySignatureImage:
        'Na tym obrazie nie wykryto żadnej kreski. Wybierz obraz, na którym tło jest jaśniejsze niż tusz.',
      readImage: 'Nie można odczytać tego obrazu.',
      applyFailed: 'Nie udało się umieścić podpisu w tym dokumencie. Spróbuj ponownie.',
    },
  },
  tr: {
    dropLabel: 'İmzalamak istediğiniz PDF’i bırakın',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    removeFileAria: 'Kaldır',
    pageCountLabel: (n) => `${n} sayfa`,
    stepSignature: '1. İmza',
    stepPlace: '2. Konumlandırın',
    stepDownload: '3. İndirin',
    sourceLabel: 'İmzanızı nasıl elde etmek istiyorsunuz',
    sourceDraw: 'Çiz',
    sourceType: 'Yaz',
    sourceImage: 'Görsel içe aktar',
    inkBlack: 'Siyah',
    inkBlue: 'Mavi',
    clearButton: 'Sil',
    validateButton: 'İmzayı onayla',
    typePlaceholder: 'Örn.: Ahmet Yılmaz',
    typePreviewPlaceholder: 'İmzanız burada görünür',
    imagePickButton: 'Dosya seç…',
    imagePicked: (nom) => `Seçilen dosya: ${nom}`,
    imageHint:
      'Açık zemin üzerine taranmış bir imzanın PNG veya JPEG’i; arka plan otomatik olarak saydam hale gelir.',
    pageLabel: 'Sayfa',
    pageHint: (n) => `/ ${n}`,
    widthLabel: 'İmza genişliği',
    widthHint: (pct) => `sayfa genişliğinin %${pct}’i`,
    wherePagesLabel: 'Nereye imzalanacak',
    whereCurrentPage: 'Bu sayfa',
    whereAllPages: 'Tüm sayfalar',
    whereChosenPages: 'Seçilen sayfalar',
    wherePagesHint: 'Birden çok sayfada, imza her birinde aynı göreli konuma yerleştirilir.',
    rangesLabel: 'Hedef sayfalar',
    rangesHint: 'Örn.: «1, 3, 5-8».',
    dateLabel: 'Tarihi ekle',
    placeInstruction: 'İmzanızı yerleştirmek istediğiniz yere sayfada tıklayın.',
    previewAria: 'Sayfa önizlemesi — imzayı konumlandırmak için tıklayın',
    previewAlt: 'İmzalanacak sayfanın önizlemesi',
    placedAlt: 'Konumlandırılmış imza',
    previewLoading: 'Önizleme yükleniyor…',
    backButton: 'Yeniden başla',
    applyButton: 'Uygula ve indir',
    busyApplying: 'İmzanız uygulanıyor…',
    errors: {
      previewFailed: 'Bu sayfanın önizlemesi görüntülenemedi.',
      encrypted: 'Bu dosya parola korumalı ve imzalanamıyor.',
      openInvalid: 'Bu PDF açılamadı. Geçerli bir dosya olduğundan emin olun.',
      emptySignature: 'İmzanız boş görünüyor. Devam etmeden önce çizin.',
      emptySignatureImage:
        'Bu görselde hiçbir iz tespit edilmedi. Mürekkepten daha açık bir arka plana sahip bir görsel seçin.',
      readImage: 'Bu görsel okunamıyor.',
      applyFailed: 'İmza bu belgeye uygulanamadı. Lütfen tekrar deneyin.',
    },
  },
  id: {
    dropLabel: 'Letakkan PDF yang ingin ditandatangani',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    removeFileAria: 'Hapus',
    pageCountLabel: (n) => `${n} halaman`,
    stepSignature: '1. Tanda tangan',
    stepPlace: '2. Posisikan',
    stepDownload: '3. Unduh',
    sourceLabel: 'Bagaimana Anda ingin mendapatkan tanda tangan Anda',
    sourceDraw: 'Gambar',
    sourceType: 'Ketik',
    sourceImage: 'Impor gambar',
    inkBlack: 'Hitam',
    inkBlue: 'Biru',
    clearButton: 'Hapus',
    validateButton: 'Konfirmasi tanda tangan',
    typePlaceholder: 'Mis.: Budi Santoso',
    typePreviewPlaceholder: 'Tanda tangan Anda muncul di sini',
    imagePickButton: 'Pilih berkas…',
    imagePicked: (nom) => `Berkas terpilih: ${nom}`,
    imageHint:
      'PNG atau JPEG dari tanda tangan hasil pindai dengan latar terang; latar menjadi transparan secara otomatis.',
    pageLabel: 'Halaman',
    pageHint: (n) => `dari ${n}`,
    widthLabel: 'Lebar tanda tangan',
    widthHint: (pct) => `${pct}% dari lebar halaman`,
    wherePagesLabel: 'Di mana menandatangani',
    whereCurrentPage: 'Halaman ini',
    whereAllPages: 'Semua halaman',
    whereChosenPages: 'Halaman terpilih',
    wherePagesHint: 'Pada beberapa halaman, tanda tangan ditempatkan di posisi relatif yang sama pada setiap halaman.',
    rangesLabel: 'Halaman yang dituju',
    rangesHint: 'Mis.: «1, 3, 5-8».',
    dateLabel: 'Tambahkan tanggal',
    placeInstruction: 'Klik lokasi pada halaman tempat Anda ingin meletakkan tanda tangan.',
    previewAria: 'Pratinjau halaman — klik untuk memposisikan tanda tangan',
    previewAlt: 'Pratinjau halaman yang akan ditandatangani',
    placedAlt: 'Tanda tangan yang ditempatkan',
    previewLoading: 'Memuat pratinjau…',
    backButton: 'Mulai lagi',
    applyButton: 'Terapkan dan unduh',
    busyApplying: 'Menerapkan tanda tangan Anda…',
    errors: {
      previewFailed: 'Pratinjau halaman ini tidak dapat ditampilkan.',
      encrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat ditandatangani.',
      openInvalid: 'PDF ini tidak dapat dibuka. Periksa apakah berkas ini valid.',
      emptySignature: 'Tanda tangan Anda tampak kosong. Gambar terlebih dahulu sebelum melanjutkan.',
      emptySignatureImage:
        'Tidak ada goresan yang terdeteksi pada gambar ini. Pilih gambar dengan latar yang lebih terang daripada tintanya.',
      readImage: 'Gambar ini tidak dapat dibaca.',
      applyFailed: 'Tanda tangan ini tidak dapat diterapkan ke dokumen. Coba lagi.',
    },
  },
  nl: {
    dropLabel: 'Sleep hier de te ondertekenen PDF naartoe',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    removeFileAria: 'Verwijderen',
    pageCountLabel: (n) => `${n} pagina${n !== 1 ? "'s" : ''}`,
    stepSignature: '1. Handtekening',
    stepPlace: '2. Plaatsen',
    stepDownload: '3. Downloaden',
    sourceLabel: 'Hoe wilt u uw handtekening verkrijgen',
    sourceDraw: 'Tekenen',
    sourceType: 'Typen',
    sourceImage: 'Een afbeelding importeren',
    inkBlack: 'Zwart',
    inkBlue: 'Blauw',
    clearButton: 'Wissen',
    validateButton: 'Handtekening bevestigen',
    typePlaceholder: 'Bijv.: Jan Jansen',
    typePreviewPlaceholder: 'Uw handtekening verschijnt hier',
    imagePickButton: 'Bestand kiezen…',
    imagePicked: (nom) => `Gekozen bestand: ${nom}`,
    imageHint:
      'PNG of JPEG van een gescande handtekening op een lichte achtergrond; de achtergrond wordt automatisch transparant.',
    pageLabel: 'Pagina',
    pageHint: (n) => `van ${n}`,
    widthLabel: 'Breedte van de handtekening',
    widthHint: (pct) => `${pct}% van de paginabreedte`,
    wherePagesLabel: 'Waar ondertekenen',
    whereCurrentPage: 'Deze pagina',
    whereAllPages: 'Alle pagina’s',
    whereChosenPages: 'Gekozen pagina’s',
    wherePagesHint: 'Bij meerdere pagina’s wordt de handtekening op elke pagina op dezelfde relatieve plek geplaatst.',
    rangesLabel: 'Betrokken pagina’s',
    rangesHint: 'Bijv.: «1, 3, 5-8».',
    dateLabel: 'Datum toevoegen',
    placeInstruction: 'Klik op de plek op de pagina waar u uw handtekening wilt plaatsen.',
    previewAria: 'Voorbeeld van de pagina — klik om de handtekening te plaatsen',
    previewAlt: 'Voorbeeld van de te ondertekenen pagina',
    placedAlt: 'Handtekening geplaatst',
    previewLoading: 'Voorbeeld wordt geladen…',
    backButton: 'Opnieuw beginnen',
    applyButton: 'Toepassen en downloaden',
    busyApplying: 'Uw handtekening wordt toegepast…',
    errors: {
      previewFailed: 'Het voorbeeld van deze pagina kan niet worden weergegeven.',
      encrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden ondertekend.',
      openInvalid: 'Deze PDF kan niet worden geopend. Controleer of het een geldig bestand is.',
      emptySignature: 'Uw handtekening lijkt leeg. Teken deze voordat u verdergaat.',
      emptySignatureImage:
        'Er is geen enkele lijn gedetecteerd in deze afbeelding. Kies een afbeelding met een lichtere achtergrond dan de inkt.',
      readImage: 'Deze afbeelding kan niet worden gelezen.',
      applyFailed: 'De handtekening kan niet op dit document worden toegepast. Probeer het opnieuw.',
    },
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần ký vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    removeFileAria: 'Xóa',
    pageCountLabel: (n) => `${n} trang`,
    stepSignature: '1. Chữ ký',
    stepPlace: '2. Đặt vị trí',
    stepDownload: '3. Tải xuống',
    sourceLabel: 'Cách lấy chữ ký của bạn',
    sourceDraw: 'Vẽ',
    sourceType: 'Gõ chữ',
    sourceImage: 'Nhập một hình ảnh',
    inkBlack: 'Đen',
    inkBlue: 'Xanh dương',
    clearButton: 'Xóa',
    validateButton: 'Xác nhận chữ ký',
    typePlaceholder: 'Vd.: Nguyễn Văn A',
    typePreviewPlaceholder: 'Chữ ký của bạn hiển thị ở đây',
    imagePickButton: 'Chọn tệp…',
    imagePicked: (nom) => `Tệp đã chọn: ${nom}`,
    imageHint:
      'PNG hoặc JPEG của một chữ ký đã quét trên nền sáng; nền sẽ tự động trở nên trong suốt.',
    pageLabel: 'Trang',
    pageHint: (n) => `trên ${n}`,
    widthLabel: 'Chiều rộng của chữ ký',
    widthHint: (pct) => `${pct}% chiều rộng trang`,
    wherePagesLabel: 'Ký ở đâu',
    whereCurrentPage: 'Trang này',
    whereAllPages: 'Tất cả các trang',
    whereChosenPages: 'Trang đã chọn',
    wherePagesHint: 'Trên nhiều trang, chữ ký được đặt ở cùng một vị trí tương đối trên mỗi trang.',
    rangesLabel: 'Trang liên quan',
    rangesHint: 'Vd. «1, 3, 5-8».',
    dateLabel: 'Thêm ngày tháng',
    placeInstruction: 'Nhấp vào vị trí trên trang để đặt chữ ký của bạn.',
    previewAria: 'Xem trước trang — nhấp để đặt chữ ký',
    previewAlt: 'Xem trước trang cần ký',
    placedAlt: 'Chữ ký đã được đặt',
    previewLoading: 'Đang tải bản xem trước…',
    backButton: 'Bắt đầu lại',
    applyButton: 'Áp dụng và tải xuống',
    busyApplying: 'Đang đặt chữ ký của bạn…',
    errors: {
      previewFailed: 'Không thể hiển thị bản xem trước của trang này.',
      encrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể ký.',
      openInvalid: 'Không thể mở tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
      emptySignature: 'Chữ ký của bạn có vẻ trống. Hãy vẽ chữ ký trước khi tiếp tục.',
      emptySignatureImage:
        'Không phát hiện nét vẽ nào trên hình ảnh này. Hãy chọn một hình ảnh có nền sáng hơn màu mực.',
      readImage: 'Không thể đọc hình ảnh này.',
      applyFailed: 'Không thể áp dụng chữ ký vào tài liệu này. Hãy thử lại.',
    },
  },
}

export default function SignPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [file, setFile] = useState<File | null>(null)
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [pageIndex, setPageIndex] = useState(0)

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const [step, setStep] = useState<Step>('signature')
  const [source, setSource] = useState<SignatureSource>('dessiner')
  const [ink, setInk] = useState<InkKey>('noir')
  const [hasStroke, setHasStroke] = useState(false)
  const [texteSignature, setTexteSignature] = useState('')
  const [imageNom, setImageNom] = useState('')
  const [signature, setSignature] = useState<ParapheExtrait | null>(null)

  const [preview, setPreview] = useState<{ dataUrl: string } | null>(null)
  const [previewLoading, setPreviewLoading] = useState(false)
  const [placement, setPlacement] = useState<Placement | null>(null)
  const [widthPct, setWidthPct] = useState(28)
  const [wherePages, setWherePages] = useState<WherePages>('cette')
  const [plagesTexte, setPlagesTexte] = useState('')
  const [avecDate, setAvecDate] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawing = useRef(false)
  const imageInputRef = useRef<HTMLInputElement | null>(null)

  const filename = file ? `signe-${baseName(file.name)}.pdf` : 'signe.pdf'

  // Pages effectivement visées par la signature, selon « Où signer ».
  const targetPages =
    wherePages === 'cette'
      ? [pageIndex]
      : wherePages === 'toutes'
        ? Array.from({ length: pageCount }, (_, i) => i)
        : parsePageRanges(plagesTexte, pageCount)

  // Initialise (fond + ligne de base) le canvas de dessin à chaque entrée dans le mode « Dessiner ».
  useEffect(() => {
    if (state !== 'ready' || step !== 'signature' || source !== 'dessiner') return
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = CANVAS_W * dpr
    canvas.height = CANVAS_H * dpr
    canvas.style.width = `${CANVAS_W}px`
    canvas.style.height = `${CANVAS_H}px`
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    peindreFondCanevas(ctx, CANVAS_W, CANVAS_H)
    // Le canevas repart vierge : un tracé fait avant de changer de méthode
    // puis d'y revenir ne doit pas laisser croire qu'il est toujours là.
    setHasStroke(false)
  }, [state, step, source])

  // Rend la page choisie en aperçu à chaque changement de page (étape 2).
  useEffect(() => {
    if (state !== 'ready' || step !== 'placer' || !pdfBytes) return
    let cancelled = false
    setPreviewLoading(true)
    setError('')
    ;(async () => {
      try {
        const doc = await openPdfJsDoc(pdfBytes)
        const page = await doc.getPage(pageIndex + 1)
        const base = page.getViewport({ scale: 1 })
        const scale = PREVIEW_W / base.width
        const { canvas } = await renderPageToCanvas(doc, pageIndex, scale)
        if (!cancelled) setPreview({ dataUrl: canvas.toDataURL('image/png') })
        await closePdfJsDoc(doc)
      } catch {
        if (!cancelled) setError(t.errors.previewFailed)
      } finally {
        if (!cancelled) setPreviewLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [state, step, pdfBytes, pageIndex, t])

  /** Position (en pixels CSS) du pointeur dans le repère du canvas. */
  const pointFromEvent = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drawing.current = true
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = pointFromEvent(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = pointFromEvent(e)
    ctx.strokeStyle = inkColors[ink]
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineTo(x, y)
    ctx.stroke()
    setHasStroke(true)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = false
    if (canvasRef.current?.hasPointerCapture(e.pointerId)) {
      canvasRef.current.releasePointerCapture(e.pointerId)
    }
  }

  const clearCanvas = () => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    peindreFondCanevas(ctx, CANVAS_W, CANVAS_H)
    setHasStroke(false)
  }

  /** Mode « Dessiner » : rogne le tracé du canevas. */
  const validateSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const cropped = extraireParaphe(canvas, inkColors[ink])
    if (!cropped) {
      setError(t.errors.emptySignature)
      return
    }
    setError('')
    setSignature(cropped)
    setPlacement(null)
    setStep('placer')
  }

  /** Mode « Taper » : dessine le nom saisi avec la police manuscrite du système. */
  const validateTypedSignature = () => {
    const cropped = parapheDepuisTexte(texteSignature, inkColors[ink])
    if (!cropped) {
      setError(t.errors.emptySignature)
      return
    }
    setError('')
    setSignature(cropped)
    setPlacement(null)
    setStep('placer')
  }

  /** Mode « Importer une image » : rend le fond clair transparent et rogne sur le tracé. */
  const onImageSignatureChosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (!picked) return
    setImageNom(picked.name)
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      if (typeof dataUrl !== 'string') return
      const img = new Image()
      img.onload = () => {
        const cropped = extraireParapheImage(img)
        if (!cropped) {
          setError(t.errors.emptySignatureImage)
          return
        }
        setError('')
        setSignature(cropped)
        setPlacement(null)
        setStep('placer')
      }
      img.onerror = () => setError(t.errors.readImage)
      img.src = dataUrl
    }
    reader.onerror = () => setError(t.errors.readImage)
    reader.readAsDataURL(picked)
  }

  const backToSignature = () => {
    setStep('signature')
    setPlacement(null)
  }

  const onFile = async (files: File[]) => {
    const picked = files[0]
    if (!picked) return
    setError('')
    try {
      const bytes = await readFileBytes(picked)
      const doc = await loadPdf(bytes.slice())
      const count = doc.getPageCount()
      setFile(picked)
      setPdfBytes(bytes)
      setPageCount(count)
      setPageIndex(Math.max(0, count - 1))
      setSignature(null)
      setPlacement(null)
      setPreview(null)
      setStep('signature')
      setSource('dessiner')
      setTexteSignature('')
      setImageNom('')
      setWherePages('cette')
      setPlagesTexte('')
      setAvecDate(false)
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encrypted
          : t.errors.openInvalid,
      )
    }
  }

  const changePage = (value: number) => {
    if (value < 1 || value > pageCount) return
    setPageIndex(value - 1)
    setPlacement(null)
  }

  const handlePreviewClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
    setPlacement({ x, y })
  }

  const reset = () => {
    setFile(null)
    setPdfBytes(null)
    setPageCount(0)
    setPageIndex(0)
    setResult(null)
    setError('')
    setState('idle')
    setStep('signature')
    setSource('dessiner')
    setInk('noir')
    setHasStroke(false)
    setTexteSignature('')
    setImageNom('')
    setSignature(null)
    setPreview(null)
    setPlacement(null)
    setWidthPct(28)
    setWherePages('cette')
    setPlagesTexte('')
    setAvecDate(false)
  }

  const apply = async () => {
    if (!signature || !placement || !pdfBytes || targetPages.length === 0) return
    setState('working')
    setError('')
    try {
      const { StandardFonts, rgb } = await chargerPdfLib()
      const doc = await loadPdf(pdfBytes.slice())
      const pngImage = await doc.embedPng(signature.dataUrl)
      // La police n'est embarquée que si la date est demandée : pas de coût
      // pour le cas par défaut, qui n'en a pas besoin.
      const police = avecDate ? await doc.embedFont(StandardFonts.Helvetica) : null
      const dateTexte = avecDate ? formatDateSignature(lang) : ''

      for (const index of targetPages) {
        const page = doc.getPage(index)
        const { width: pw, height: ph } = page.getSize()
        const wPt = (widthPct / 100) * pw
        const hPt = wPt * (signature.height / signature.width)
        const xPt = placement.x * pw
        const yPt = ph - placement.y * ph
        page.drawImage(pngImage, {
          x: xPt - wPt / 2,
          y: yPt - hPt / 2,
          width: wPt,
          height: hPt,
        })
        if (avecDate && police) {
          const taille = Math.max(7, Math.min(11, wPt * 0.07))
          const largeurTexte = police.widthOfTextAtSize(dateTexte, taille)
          page.drawText(dateTexte, {
            x: xPt - largeurTexte / 2,
            y: yPt - hPt / 2 - taille - 3,
            size: taille,
            font: police,
            color: rgb(0.35, 0.35, 0.35),
          })
        }
      }

      setResult(await savePdf(doc))
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encrypted
          : t.errors.applyFailed,
      )
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyApplying} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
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
            onFiles={onFile}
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
                onClick={reset}
                aria-label={t.removeFileAria}
                className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            <ol className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide">
              <li className={step === 'signature' ? 'text-gold-600' : 'text-ink-500'}>
                {t.stepSignature}
              </li>
              <span className="text-ink-900/15">—</span>
              <li className={step === 'placer' ? 'text-gold-600' : 'text-ink-500'}>
                {t.stepPlace}
              </li>
              <span className="text-ink-900/15">—</span>
              <li className="text-ink-500">{t.stepDownload}</li>
            </ol>

            {step === 'signature' && (
              <div className="flex flex-col items-center gap-4">
                <div className="w-full max-w-xs">
                  <OptionRow label={t.sourceLabel}>
                    <SelectField
                      value={source}
                      onChange={(e) => setSource(e.target.value as SignatureSource)}
                      options={[
                        { value: 'dessiner', label: t.sourceDraw },
                        { value: 'taper', label: t.sourceType },
                        { value: 'image', label: t.sourceImage },
                      ]}
                      className="w-full"
                    />
                  </OptionRow>
                </div>

                {source === 'dessiner' && (
                  <>
                    <SegmentedControl
                      value={ink}
                      onChange={setInk}
                      options={[
                        { value: 'noir', label: t.inkBlack },
                        { value: 'bleu', label: t.inkBlue },
                      ]}
                    />
                    <canvas
                      ref={canvasRef}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerLeave={handlePointerUp}
                      className="touch-none rounded-2xl border border-ink-900/10 shadow-card"
                      style={{ width: CANVAS_W, height: CANVAS_H, maxWidth: '100%' }}
                    />
                    <div className="flex items-center gap-3">
                      <Button variant="ghost" onClick={clearCanvas}>
                        <Eraser className="size-4" />
                        {t.clearButton}
                      </Button>
                      <Button variant="gold" onClick={validateSignature} disabled={!hasStroke}>
                        <Check className="size-4" />
                        {t.validateButton}
                      </Button>
                    </div>
                  </>
                )}

                {source === 'taper' && (
                  <>
                    <SegmentedControl
                      value={ink}
                      onChange={setInk}
                      options={[
                        { value: 'noir', label: t.inkBlack },
                        { value: 'bleu', label: t.inkBlue },
                      ]}
                    />
                    <TextField
                      value={texteSignature}
                      onChange={(e) => setTexteSignature(e.target.value)}
                      placeholder={t.typePlaceholder}
                      className="w-full max-w-sm"
                    />
                    <div className="flex min-h-24 w-full max-w-sm items-center justify-center rounded-2xl border border-ink-900/10 bg-white px-4 shadow-card">
                      {texteSignature.trim() ? (
                        <span
                          style={{
                            fontFamily: POLICE_MANUSCRITE_CSS,
                            fontSize: '2.25rem',
                            color: inkColors[ink],
                          }}
                        >
                          {texteSignature}
                        </span>
                      ) : (
                        <span className="text-sm text-ink-400">{t.typePreviewPlaceholder}</span>
                      )}
                    </div>
                    <Button
                      variant="gold"
                      onClick={validateTypedSignature}
                      disabled={!texteSignature.trim()}
                    >
                      <Check className="size-4" />
                      {t.validateButton}
                    </Button>
                  </>
                )}

                {source === 'image' && (
                  <>
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/png,image/jpeg"
                      className="hidden"
                      onChange={onImageSignatureChosen}
                    />
                    <Button variant="ghost" onClick={() => imageInputRef.current?.click()}>
                      <ImagePlus className="size-4" />
                      {t.imagePickButton}
                    </Button>
                    {imageNom && <p className="text-xs text-ink-500">{t.imagePicked(imageNom)}</p>}
                    <p className="max-w-sm text-center text-xs text-ink-500">{t.imageHint}</p>
                  </>
                )}
              </div>
            )}

            {step === 'placer' && signature && (
              <div className="flex flex-col items-center gap-5">
                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                  <OptionRow label={t.wherePagesLabel} hint={t.wherePagesHint}>
                    <SelectField
                      value={wherePages}
                      onChange={(e) => setWherePages(e.target.value as WherePages)}
                      options={[
                        { value: 'cette', label: t.whereCurrentPage },
                        { value: 'toutes', label: t.whereAllPages },
                        { value: 'choisies', label: t.whereChosenPages },
                      ]}
                    />
                  </OptionRow>

                  <OptionRow label={t.pageLabel} hint={t.pageHint(pageCount)}>
                    <NumberField
                      min={1}
                      max={pageCount}
                      value={pageIndex + 1}
                      onChange={(e) => changePage(Number(e.target.value))}
                    />
                  </OptionRow>

                  <OptionRow label={t.widthLabel} hint={t.widthHint(widthPct)}>
                    <input
                      type="range"
                      min={10}
                      max={60}
                      value={widthPct}
                      onChange={(e) => setWidthPct(Number(e.target.value))}
                      className="w-48 accent-gold-400"
                    />
                  </OptionRow>
                </div>

                {wherePages === 'choisies' && (
                  <div className="w-full max-w-xs">
                    <OptionRow label={t.rangesLabel} hint={t.rangesHint}>
                      <TextField
                        value={plagesTexte}
                        onChange={(e) => setPlagesTexte(e.target.value)}
                        className="w-full"
                      />
                    </OptionRow>
                  </div>
                )}

                <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
                  <input
                    type="checkbox"
                    checked={avecDate}
                    onChange={(e) => setAvecDate(e.target.checked)}
                    className="size-4 accent-gold-500"
                  />
                  {t.dateLabel}
                </label>

                <p className="text-xs text-ink-500">{t.placeInstruction}</p>

                {preview && (
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={t.previewAria}
                    onClick={handlePreviewClick}
                    className="relative mx-auto w-full max-w-[560px] cursor-crosshair overflow-hidden rounded-xl border border-ink-900/10 shadow-card select-none"
                  >
                    <img
                      src={preview.dataUrl}
                      alt={t.previewAlt}
                      className="block w-full"
                      draggable={false}
                    />
                    {placement && (
                      <img
                        src={signature.dataUrl}
                        alt={t.placedAlt}
                        className="pointer-events-none absolute drop-shadow-sm"
                        style={{
                          left: `${placement.x * 100}%`,
                          top: `${placement.y * 100}%`,
                          width: `${widthPct}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      />
                    )}
                  </div>
                )}
                {previewLoading && (
                  <p className="text-sm text-ink-500">{t.previewLoading}</p>
                )}

                <div className="flex items-center gap-3">
                  <Button variant="ghost" onClick={backToSignature}>
                    {t.backButton}
                  </Button>
                  <Button
                    variant="gold"
                    onClick={apply}
                    disabled={!placement || targetPages.length === 0}
                  >
                    {t.applyButton}
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </ToolShell>
  )
}
