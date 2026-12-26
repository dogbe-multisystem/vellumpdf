import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, TriangleAlert } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  downloadBlob,
  formatBytes,
  openPdfJsDoc,
  baseName,
  readFileBytes,
  renderPageToCanvas,
  closePdfJsDoc,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  compresserImagesPdf,
  retirerAnnotationsCommentaires,
  type ImagePixels,
} from '../../lib/compression'
import { viderMetadonnees } from '../../lib/metadonnees'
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
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('compresser')!

type Level = 'recommande' | 'leger' | 'equilibre' | 'maximum'

const levelSettings: Record<Level, { scale: number; quality: number } | null> = {
  recommande: null,
  leger: null,
  equilibre: { scale: 1.5, quality: 0.72 },
  maximum: { scale: 1.1, quality: 0.5 },
}

/** Niveau « Recommandé » : recompresse les images sans rastériser les pages. */
const RECOMMANDE_MAX_SIDE = 2000
const RECOMMANDE_QUALITE = 0.75

type UniteTaille = 'ko' | 'mo'

/**
 * Étapes d'essai pour « Taille visée », dans l'ordre où elles sont tentées.
 * D'abord la recompression des images (le texte reste du texte) : qualité et
 * plus grand côté décroissants, en partant des valeurs du niveau
 * « Recommandé » puis en les durcissant. Seulement si cela ne suffit pas, en
 * dernier recours, la rastérisation des pages (ETAPES_TAILLE_RASTER),
 * décroissant à partir des niveaux « Équilibré »/« Maximum » existants. Le
 * nombre total d'essais est borné par la longueur de ces deux listes.
 */
const ETAPES_TAILLE_IMAGES: { maxSide: number; qualite: number }[] = [
  { maxSide: RECOMMANDE_MAX_SIDE, qualite: RECOMMANDE_QUALITE },
  { maxSide: 1600, qualite: 0.6 },
  { maxSide: 1200, qualite: 0.45 },
  { maxSide: 900, qualite: 0.3 },
]
const ETAPES_TAILLE_RASTER: { scale: number; qualite: number }[] = [
  { scale: 1.5, qualite: 0.72 }, // = niveau « Équilibré »
  { scale: 1.1, qualite: 0.5 }, // = niveau « Maximum »
  { scale: 0.85, qualite: 0.35 },
  { scale: 0.65, qualite: 0.25 },
]

interface Copy {
  levelOptions: { value: Level; label: string }[]
  dropLabel: string
  dropLabelReplace: string
  levelField: string
  recommendedHint: string
  rasterWarning: string
  grayscaleLabel: string
  grayscaleHint: string
  removeMetadataLabel: string
  removeMetadataHint: string
  removeAnnotationsLabel: string
  removeAnnotationsHint: string
  targetSizeLabel: string
  targetSizeHint: string
  targetSizeValueLabel: string
  targetUnitOptions: { value: UniteTaille; label: string }[]
  compressButton: string
  busyPreparing: string
  busyDefault: string
  progressPage: (n: number, total: number) => string
  progressAttempt: (n: number, total: number, raster: boolean) => string
  errorJpegFailed: string
  errorEncrypted: string
  errorGeneric: string
  sizeSummary: (initial: string, final: string) => string
  deltaHeavier: (percent: number) => string
  deltaLighter: (percent: number) => string
  keepOriginalButton: string
  targetReachedNote: string
  targetNotReachedNote: (cible: string) => string
  targetRasterUsedNote: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    levelOptions: [
      { value: 'recommande', label: 'Recommandé' },
      { value: 'leger', label: 'Léger (sans perte)' },
      { value: 'equilibre', label: 'Équilibré' },
      { value: 'maximum', label: 'Maximum' },
    ],
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    levelField: 'Niveau de compression',
    recommendedHint: 'Recompresse les images trop lourdes ; le texte reste sélectionnable.',
    rasterWarning:
      'Le texte ne sera plus sélectionnable (pages converties en images) — idéal pour les scans.',
    grayscaleLabel: 'Images en niveaux de gris',
    grayscaleHint: 'Convertit les images recompressées en niveaux de gris.',
    removeMetadataLabel: 'Retirer les métadonnées',
    removeMetadataHint: 'Efface le titre, l’auteur, le sujet, les mots-clés, le créateur, le producteur, les dates et les données XMP.',
    removeAnnotationsLabel: 'Retirer les annotations',
    removeAnnotationsHint:
      'Supprime les commentaires, surlignages et notes ; les liens et les champs de formulaire restent en place.',
    targetSizeLabel: 'Taille visée',
    targetSizeHint:
      'Réessaie avec des réglages plus forts — en dernier recours, convertit les pages en images — pour atteindre cette taille.',
    targetSizeValueLabel: 'Taille maximale',
    targetUnitOptions: [
      { value: 'ko', label: 'Ko' },
      { value: 'mo', label: 'Mo' },
    ],
    compressButton: 'Compresser le PDF',
    busyPreparing: 'Préparation…',
    busyDefault: 'Compression en cours…',
    progressPage: (n, total) => `Page ${n} sur ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Essai ${n} sur ${total} (conversion en images)` : `Essai ${n} sur ${total} (réglages plus forts)`,
    errorJpegFailed: 'Échec de conversion JPEG',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être compressé.',
    errorGeneric: 'Impossible de compresser ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    sizeSummary: (initial, final) => `Taille initiale ${initial} → finale ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, plus lourd que l’original)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Garder l’original',
    targetReachedNote: 'Taille visée atteinte.',
    targetNotReachedNote: (cible) =>
      `Impossible de descendre sous ${cible} sans perte excessive de qualité : voici le meilleur résultat obtenu.`,
    targetRasterUsedNote:
      'Les pages ont dû être converties en images pour y arriver : le texte n’est plus sélectionnable.',
  },
  de: {
    levelOptions: [
      { value: 'recommande', label: 'Empfohlen' },
      { value: 'leger', label: 'Leicht (verlustfrei)' },
      { value: 'equilibre', label: 'Ausgewogen' },
      { value: 'maximum', label: 'Maximal' },
    ],
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    levelField: 'Komprimierungsstufe',
    recommendedHint: 'Komprimiert zu grosse Bilder neu; der Text bleibt auswählbar.',
    rasterWarning:
      'Der Text wird nicht mehr auswählbar sein (Seiten werden in Bilder umgewandelt) — ideal für Scans.',
    grayscaleLabel: 'Bilder in Graustufen',
    grayscaleHint: 'Wandelt die neu komprimierten Bilder in Graustufen um.',
    removeMetadataLabel: 'Metadaten entfernen',
    removeMetadataHint: 'Löscht Titel, Autor, Betreff, Schlagwörter, Ersteller, Hersteller, Datumsangaben und die XMP-Daten.',
    removeAnnotationsLabel: 'Anmerkungen entfernen',
    removeAnnotationsHint:
      'Entfernt Kommentare, Markierungen und Notizen; Links und Formularfelder bleiben erhalten.',
    targetSizeLabel: 'Angestrebte Grösse',
    targetSizeHint:
      'Versucht es mit stärkeren Einstellungen erneut — als letzten Ausweg mit Umwandlung der Seiten in Bilder —, um diese Grösse zu erreichen.',
    targetSizeValueLabel: 'Maximale Grösse',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'PDF komprimieren',
    busyPreparing: 'Wird vorbereitet…',
    busyDefault: 'Komprimierung läuft…',
    progressPage: (n, total) => `Seite ${n} von ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Versuch ${n} von ${total} (Umwandlung in Bilder)` : `Versuch ${n} von ${total} (stärkere Einstellungen)`,
    errorJpegFailed: 'JPEG-Umwandlung fehlgeschlagen',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht komprimiert werden.',
    errorGeneric:
      'Dieses PDF kann nicht komprimiert werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
    sizeSummary: (initial, final) => `Ausgangsgrösse ${initial} → Endgrösse ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, grösser als das Original)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Original behalten',
    targetReachedNote: 'Angestrebte Grösse erreicht.',
    targetNotReachedNote: (cible) =>
      `Unter ${cible} kommt man nicht ohne übermässigen Qualitätsverlust: Hier das beste erzielte Ergebnis.`,
    targetRasterUsedNote:
      'Die Seiten mussten dafür in Bilder umgewandelt werden: Der Text ist nicht mehr auswählbar.',
  },
  it: {
    levelOptions: [
      { value: 'recommande', label: 'Consigliato' },
      { value: 'leger', label: 'Leggero (senza perdita)' },
      { value: 'equilibre', label: 'Bilanciato' },
      { value: 'maximum', label: 'Massimo' },
    ],
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    levelField: 'Livello di compressione',
    recommendedHint: 'Ricomprime le immagini troppo pesanti; il testo resta selezionabile.',
    rasterWarning:
      'Il testo non sarà più selezionabile (le pagine vengono convertite in immagini) — ideale per le scansioni.',
    grayscaleLabel: 'Immagini in scala di grigi',
    grayscaleHint: 'Converte le immagini ricompresse in scala di grigi.',
    removeMetadataLabel: 'Rimuovi i metadati',
    removeMetadataHint: 'Elimina titolo, autore, oggetto, parole chiave, creatore, produttore, date e i dati XMP.',
    removeAnnotationsLabel: 'Rimuovi le annotazioni',
    removeAnnotationsHint:
      'Elimina commenti, evidenziazioni e note; i collegamenti e i campi modulo restano invariati.',
    targetSizeLabel: 'Dimensione desiderata',
    targetSizeHint:
      'Riprova con impostazioni più forti — come ultima risorsa convertendo le pagine in immagini — per raggiungere questa dimensione.',
    targetSizeValueLabel: 'Dimensione massima',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'Comprimi il PDF',
    busyPreparing: 'Preparazione…',
    busyDefault: 'Compressione in corso…',
    progressPage: (n, total) => `Pagina ${n} di ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Tentativo ${n} di ${total} (conversione in immagini)` : `Tentativo ${n} di ${total} (impostazioni più forti)`,
    errorJpegFailed: 'Conversione JPEG non riuscita',
    errorEncrypted: 'Questo file è protetto da password e non può essere compresso.',
    errorGeneric: 'Impossibile comprimere questo PDF. Verifichi che sia un file valido.',
    sizeSummary: (initial, final) => `Dimensione iniziale ${initial} → finale ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, più pesante dell’originale)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Mantieni l’originale',
    targetReachedNote: 'Dimensione desiderata raggiunta.',
    targetNotReachedNote: (cible) =>
      `Impossibile scendere sotto ${cible} senza una perdita di qualità eccessiva: ecco il miglior risultato ottenuto.`,
    targetRasterUsedNote:
      'Le pagine hanno dovuto essere convertite in immagini per raggiungere questo risultato: il testo non è più selezionabile.',
  },
  en: {
    levelOptions: [
      { value: 'recommande', label: 'Recommended' },
      { value: 'leger', label: 'Light (lossless)' },
      { value: 'equilibre', label: 'Balanced' },
      { value: 'maximum', label: 'Maximum' },
    ],
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    levelField: 'Compression level',
    recommendedHint: 'Re-encodes oversized images; text stays selectable.',
    rasterWarning:
      'The text will no longer be selectable (pages are converted to images) — ideal for scans.',
    grayscaleLabel: 'Grayscale images',
    grayscaleHint: 'Converts the recompressed images to grayscale.',
    removeMetadataLabel: 'Remove metadata',
    removeMetadataHint: 'Clears the title, author, subject, keywords, creator, producer, dates, and XMP data.',
    removeAnnotationsLabel: 'Remove annotations',
    removeAnnotationsHint: 'Removes comments, highlights, and notes; links and form fields stay in place.',
    targetSizeLabel: 'Target size',
    targetSizeHint:
      'Retries with stronger settings — converting pages to images as a last resort — to reach this size.',
    targetSizeValueLabel: 'Maximum size',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'Compress the PDF',
    busyPreparing: 'Preparing…',
    busyDefault: 'Compressing…',
    progressPage: (n, total) => `Page ${n} of ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Attempt ${n} of ${total} (converting to images)` : `Attempt ${n} of ${total} (stronger settings)`,
    errorJpegFailed: 'JPEG conversion failed',
    errorEncrypted: 'This file is password-protected and cannot be compressed.',
    errorGeneric: 'This PDF cannot be compressed. Check that it is a valid file.',
    sizeSummary: (initial, final) => `Initial size ${initial} → final ${final}`,
    deltaHeavier: (percent) => ` (+${percent}%, heavier than the original)`,
    deltaLighter: (percent) => ` (−${percent}%)`,
    keepOriginalButton: 'Keep the original',
    targetReachedNote: 'Target size reached.',
    targetNotReachedNote: (cible) =>
      `Cannot get below ${cible} without excessive quality loss: here is the best result obtained.`,
    targetRasterUsedNote: 'The pages had to be converted to images to get there: the text is no longer selectable.',
  },
  es: {
    levelOptions: [
      { value: 'recommande', label: 'Recomendado' },
      { value: 'leger', label: 'Ligero (sin pérdida)' },
      { value: 'equilibre', label: 'Equilibrado' },
      { value: 'maximum', label: 'Máximo' },
    ],
    dropLabel: 'Suelte aquí su PDF',
    dropLabelReplace: 'Sustituir el PDF',
    levelField: 'Nivel de compresión',
    recommendedHint: 'Recomprime las imágenes más pesadas; el texto sigue siendo seleccionable.',
    rasterWarning:
      'El texto ya no será seleccionable (las páginas se convierten en imágenes) — ideal para escaneos.',
    grayscaleLabel: 'Imágenes en escala de grises',
    grayscaleHint: 'Convierte las imágenes recomprimidas a escala de grises.',
    removeMetadataLabel: 'Quitar los metadatos',
    removeMetadataHint: 'Borra el título, el autor, el asunto, las palabras clave, el creador, el productor, las fechas y los datos XMP.',
    removeAnnotationsLabel: 'Quitar las anotaciones',
    removeAnnotationsHint:
      'Elimina los comentarios, resaltados y notas; los enlaces y los campos de formulario permanecen.',
    targetSizeLabel: 'Tamaño deseado',
    targetSizeHint:
      'Reintenta con ajustes más fuertes —como último recurso, convirtiendo las páginas en imágenes— para alcanzar este tamaño.',
    targetSizeValueLabel: 'Tamaño máximo',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'Comprimir el PDF',
    busyPreparing: 'Preparando…',
    busyDefault: 'Comprimiendo…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Intento ${n} de ${total} (conversión en imágenes)` : `Intento ${n} de ${total} (ajustes más fuertes)`,
    errorJpegFailed: 'Error al convertir a JPEG',
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede comprimirse.',
    errorGeneric: 'No se puede comprimir este PDF. Compruebe que se trata de un archivo válido.',
    sizeSummary: (initial, final) => `Tamaño inicial ${initial} → final ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, más pesado que el original)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Conservar el original',
    targetReachedNote: 'Tamaño deseado alcanzado.',
    targetNotReachedNote: (cible) =>
      `No es posible bajar de ${cible} sin una pérdida de calidad excesiva: este es el mejor resultado obtenido.`,
    targetRasterUsedNote: 'Las páginas tuvieron que convertirse en imágenes para lograrlo: el texto ya no es seleccionable.',
  },
  pt: {
    levelOptions: [
      { value: 'recommande', label: 'Recomendado' },
      { value: 'leger', label: 'Leve (sem perda)' },
      { value: 'equilibre', label: 'Equilibrado' },
      { value: 'maximum', label: 'Máximo' },
    ],
    dropLabel: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    levelField: 'Nível de compressão',
    recommendedHint: 'Recomprime as imagens mais pesadas; o texto continua selecionável.',
    rasterWarning:
      'O texto não poderá mais ser selecionado (as páginas são convertidas em imagens) — ideal para digitalizações.',
    grayscaleLabel: 'Imagens em escala de cinza',
    grayscaleHint: 'Converte as imagens recomprimidas para escala de cinza.',
    removeMetadataLabel: 'Remover os metadados',
    removeMetadataHint: 'Apaga o título, o autor, o assunto, as palavras-chave, o criador, o produtor, as datas e os dados XMP.',
    removeAnnotationsLabel: 'Remover as anotações',
    removeAnnotationsHint: 'Remove comentários, realces e notas; os links e os campos de formulário permanecem.',
    targetSizeLabel: 'Tamanho desejado',
    targetSizeHint:
      'Tenta novamente com ajustes mais fortes — em último recurso, convertendo as páginas em imagens — para alcançar este tamanho.',
    targetSizeValueLabel: 'Tamanho máximo',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'Comprimir o PDF',
    busyPreparing: 'Preparando…',
    busyDefault: 'Comprimindo…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Tentativa ${n} de ${total} (conversão em imagens)` : `Tentativa ${n} de ${total} (ajustes mais fortes)`,
    errorJpegFailed: 'Erro ao converter para JPEG',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser comprimido.',
    errorGeneric: 'Não foi possível comprimir este PDF. Verifique se é um arquivo válido.',
    sizeSummary: (initial, final) => `Tamanho inicial ${initial} → final ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, mais pesado que o original)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Manter o original',
    targetReachedNote: 'Tamanho desejado alcançado.',
    targetNotReachedNote: (cible) =>
      `Não é possível ficar abaixo de ${cible} sem perda excessiva de qualidade: eis o melhor resultado obtido.`,
    targetRasterUsedNote:
      'As páginas tiveram que ser convertidas em imagens para chegar a este resultado: o texto não é mais selecionável.',
  },
  hi: {
    levelOptions: [
      { value: 'recommande', label: 'अनुशंसित' },
      { value: 'leger', label: 'हल्का (बिना क्षति)' },
      { value: 'equilibre', label: 'संतुलित' },
      { value: 'maximum', label: 'अधिकतम' },
    ],
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    levelField: 'कंप्रेशन स्तर',
    recommendedHint: 'बहुत भारी इमेज को दोबारा कंप्रेस करता है; टेक्स्ट चुनने योग्य रहता है।',
    rasterWarning:
      'टेक्स्ट अब चुना नहीं जा सकेगा (पृष्ठ इमेज में बदल जाते हैं) — स्कैन के लिए आदर्श।',
    grayscaleLabel: 'इमेज ग्रेस्केल में',
    grayscaleHint: 'दोबारा कंप्रेस की गई इमेज को ग्रेस्केल में बदलता है।',
    removeMetadataLabel: 'मेटाडेटा हटाएँ',
    removeMetadataHint: 'शीर्षक, लेखक, विषय, कीवर्ड, निर्माता, प्रोड्यूसर, तारीख़ें और XMP डेटा मिटा देता है।',
    removeAnnotationsLabel: 'एनोटेशन हटाएँ',
    removeAnnotationsHint:
      'टिप्पणियाँ, हाइलाइट और नोट हटा देता है; लिंक और फ़ॉर्म फ़ील्ड अपनी जगह रहते हैं।',
    targetSizeLabel: 'लक्षित आकार',
    targetSizeHint:
      'इस आकार तक पहुँचने के लिए ज़्यादा कड़ी सेटिंग्स के साथ फिर कोशिश करता है — आख़िरी उपाय के रूप में पृष्ठों को इमेज में बदल देता है।',
    targetSizeValueLabel: 'अधिकतम आकार',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'PDF कंप्रेस करें',
    busyPreparing: 'तैयारी हो रही है…',
    busyDefault: 'कंप्रेशन जारी है…',
    progressPage: (n, total) => `पृष्ठ ${n} / ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `प्रयास ${n} / ${total} (इमेज में रूपांतरण)` : `प्रयास ${n} / ${total} (ज़्यादा कड़ी सेटिंग्स)`,
    errorJpegFailed: 'JPEG रूपांतरण विफल',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और कंप्रेस नहीं की जा सकती।',
    errorGeneric: 'यह PDF कंप्रेस नहीं की जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    sizeSummary: (initial, final) => `शुरुआती आकार ${initial} → अंतिम ${final}`,
    deltaHeavier: (percent) => ` (+${percent}%, मूल से भारी)`,
    deltaLighter: (percent) => ` (−${percent}%)`,
    keepOriginalButton: 'मूल रखें',
    targetReachedNote: 'लक्षित आकार हासिल हो गया।',
    targetNotReachedNote: (cible) =>
      `गुणवत्ता में ज़्यादा नुकसान के बिना ${cible} से नीचे जाना संभव नहीं: यह मिला सबसे अच्छा नतीजा है।`,
    targetRasterUsedNote:
      'वहाँ तक पहुँचने के लिए पृष्ठों को इमेज में बदलना पड़ा: टेक्स्ट अब चुना नहीं जा सकता।',
  },
  ar: {
    levelOptions: [
      { value: 'recommande', label: 'موصى به' },
      { value: 'leger', label: 'خفيف (دون فقدان)' },
      { value: 'equilibre', label: 'متوازن' },
      { value: 'maximum', label: 'الحد الأقصى' },
    ],
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    levelField: 'مستوى الضغط',
    recommendedHint: 'يعيد ضغط الصور الثقيلة جدًا؛ ويبقى النص قابلًا للتحديد.',
    rasterWarning:
      'لن يبقى النص قابلًا للتحديد (تُحوَّل الصفحات إلى صور) — مثالي للمسوحات الضوئية.',
    grayscaleLabel: 'الصور بتدرجات الرمادي',
    grayscaleHint: 'يحوّل الصور المعاد ضغطها إلى تدرجات الرمادي.',
    removeMetadataLabel: 'إزالة البيانات الوصفية',
    removeMetadataHint: 'يمحو العنوان والمؤلف والموضوع والكلمات المفتاحية والمنشئ والمُنتِج والتواريخ وبيانات XMP.',
    removeAnnotationsLabel: 'إزالة التعليقات',
    removeAnnotationsHint:
      'يحذف التعليقات والتظليلات والملاحظات؛ وتبقى الروابط وحقول النماذج في مكانها.',
    targetSizeLabel: 'الحجم المستهدف',
    targetSizeHint:
      'يعيد المحاولة بإعدادات أقوى — وكحل أخير يحوّل الصفحات إلى صور — للوصول إلى هذا الحجم.',
    targetSizeValueLabel: 'الحجم الأقصى',
    targetUnitOptions: [
      { value: 'ko', label: 'ك.ب' },
      { value: 'mo', label: 'م.ب' },
    ],
    compressButton: 'ضغط ملف PDF',
    busyPreparing: 'جارٍ التحضير…',
    busyDefault: 'الضغط جارٍ…',
    progressPage: (n, total) => `الصفحة ${n} من ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `المحاولة ${n} من ${total} (تحويل إلى صور)` : `المحاولة ${n} من ${total} (إعدادات أقوى)`,
    errorJpegFailed: 'فشل التحويل إلى JPEG',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن ضغطه.',
    errorGeneric: 'تعذّر ضغط ملف PDF هذا. تأكد من أنه ملف صالح.',
    sizeSummary: (initial, final) => `الحجم الأولي ${initial} ← النهائي ${final}`,
    deltaHeavier: (percent) => ` (+${percent}%، أثقل من الأصل)`,
    deltaLighter: (percent) => ` (−${percent}%)`,
    keepOriginalButton: 'الاحتفاظ بالأصل',
    targetReachedNote: 'تم بلوغ الحجم المستهدف.',
    targetNotReachedNote: (cible) =>
      `تعذّر النزول دون ${cible} من غير فقدان مفرط للجودة: هذه أفضل نتيجة تم الحصول عليها.`,
    targetRasterUsedNote:
      'اضطُرّ إلى تحويل الصفحات إلى صور للوصول إلى ذلك: لم يعد النص قابلًا للتحديد.',
  },
  th: {
    levelOptions: [
      { value: 'recommande', label: 'แนะนำ' },
      { value: 'leger', label: 'เบา (ไม่สูญเสียคุณภาพ)' },
      { value: 'equilibre', label: 'สมดุล' },
      { value: 'maximum', label: 'สูงสุด' },
    ],
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    levelField: 'ระดับการบีบอัด',
    recommendedHint: 'บีบอัดซ้ำรูปภาพที่ใหญ่เกินไป ข้อความยังเลือกได้',
    rasterWarning:
      'ข้อความจะเลือกไม่ได้อีก (หน้าถูกแปลงเป็นรูปภาพ) เหมาะอย่างยิ่งสำหรับภาพสแกน',
    grayscaleLabel: 'รูปภาพเป็นระดับสีเทา',
    grayscaleHint: 'แปลงรูปภาพที่บีบอัดซ้ำเป็นระดับสีเทา',
    removeMetadataLabel: 'ลบเมทาดาทา',
    removeMetadataHint: 'ล้างชื่อเรื่อง ผู้เขียน หัวข้อ คำสำคัญ ผู้สร้าง ผู้ผลิต วันที่ และข้อมูล XMP',
    removeAnnotationsLabel: 'ลบคำอธิบายประกอบ',
    removeAnnotationsHint:
      'ลบความคิดเห็น ไฮไลต์ และบันทึก ลิงก์และช่องแบบฟอร์มยังคงอยู่',
    targetSizeLabel: 'ขนาดเป้าหมาย',
    targetSizeHint:
      'ลองใหม่ด้วยการตั้งค่าที่แรงขึ้น และเป็นทางเลือกสุดท้ายจะแปลงหน้าเป็นรูปภาพ เพื่อให้ได้ขนาดนี้',
    targetSizeValueLabel: 'ขนาดสูงสุด',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'บีบอัด PDF',
    busyPreparing: 'กำลังเตรียม…',
    busyDefault: 'กำลังบีบอัด…',
    progressPage: (n, total) => `หน้า ${n} จาก ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `ครั้งที่ ${n} จาก ${total} (แปลงเป็นรูปภาพ)` : `ครั้งที่ ${n} จาก ${total} (ตั้งค่าแรงขึ้น)`,
    errorJpegFailed: 'แปลงเป็น JPEG ไม่สำเร็จ',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและบีบอัดไม่ได้',
    errorGeneric: 'บีบอัด PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    sizeSummary: (initial, final) => `ขนาดเดิม ${initial} → ขนาดใหม่ ${final}`,
    deltaHeavier: (percent) => ` (+${percent}% ใหญ่กว่าต้นฉบับ)`,
    deltaLighter: (percent) => ` (−${percent}%)`,
    keepOriginalButton: 'เก็บต้นฉบับ',
    targetReachedNote: 'ได้ขนาดเป้าหมายแล้ว',
    targetNotReachedNote: (cible) =>
      `ลดต่ำกว่า ${cible} ไม่ได้โดยไม่สูญเสียคุณภาพมากเกินไป นี่คือผลลัพธ์ที่ดีที่สุดที่ได้`,
    targetRasterUsedNote:
      'ต้องแปลงหน้าเป็นรูปภาพเพื่อให้ได้ขนาดนี้ ข้อความจึงเลือกไม่ได้อีก',
  },
  ja: {
    levelOptions: [
      { value: 'recommande', label: 'おすすめ' },
      { value: 'leger', label: '軽め（劣化なし）' },
      { value: 'equilibre', label: 'バランス型' },
      { value: 'maximum', label: '最大' },
    ],
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    levelField: '圧縮レベル',
    recommendedHint: '重い画像を再圧縮します。テキストは選択できるままです。',
    rasterWarning:
      'テキストは選択できなくなります（ページが画像に変換されます）。スキャンした書類に最適です。',
    grayscaleLabel: '画像をグレースケールにする',
    grayscaleHint: '再圧縮した画像をグレースケールに変換します。',
    removeMetadataLabel: 'メタデータを削除',
    removeMetadataHint: 'タイトル、作成者、件名、キーワード、作成アプリ、PDF変換ソフト、日付、XMPデータを消去します。',
    removeAnnotationsLabel: '注釈を削除',
    removeAnnotationsHint: 'コメント、ハイライト、メモを削除します。リンクとフォーム項目は残ります。',
    targetSizeLabel: '目標サイズ',
    targetSizeHint:
      'このサイズに達するまで、より強い設定で再試行します。最終手段として、ページを画像に変換します。',
    targetSizeValueLabel: '最大サイズ',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'PDFを圧縮',
    busyPreparing: '準備しています…',
    busyDefault: '圧縮しています…',
    progressPage: (n, total) => `${total}ページ中${n}ページ目`,
    progressAttempt: (n, total, raster) =>
      raster ? `${total}回中${n}回目の試行（画像に変換）` : `${total}回中${n}回目の試行（より強い設定）`,
    errorJpegFailed: 'JPEGへの変換でエラーが発生しました',
    errorEncrypted: 'このファイルはパスワードで保護されているため、圧縮できません。',
    errorGeneric: 'このPDFを圧縮できませんでした。有効なファイルかどうかご確認ください。',
    sizeSummary: (initial, final) => `元のサイズ ${initial} → 圧縮後 ${final}`,
    deltaHeavier: (percent) => `（+${percent}％、元より大きくなりました）`,
    deltaLighter: (percent) => `（−${percent}％）`,
    keepOriginalButton: '元のファイルを保持',
    targetReachedNote: '目標サイズに達しました。',
    targetNotReachedNote: (cible) =>
      `画質を大きく損なわずに ${cible} を下回ることはできません。得られた最良の結果です。`,
    targetRasterUsedNote:
      'この結果にするため、ページを画像に変換する必要がありました。テキストは選択できなくなっています。',
  },
  uk: {
    levelOptions: [
      { value: 'recommande', label: 'Рекомендований' },
      { value: 'leger', label: 'Легкий (без втрат)' },
      { value: 'equilibre', label: 'Збалансований' },
      { value: 'maximum', label: 'Максимальний' },
    ],
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    levelField: 'Рівень стиснення',
    recommendedHint: 'Повторно стискає найважчі зображення; текст залишається придатним для виділення.',
    rasterWarning:
      'Текст уже не можна буде виділяти (сторінки конвертуються в зображення): ідеально для сканів.',
    grayscaleLabel: 'Зображення у відтінках сірого',
    grayscaleHint: 'Конвертує повторно стиснені зображення у відтінки сірого.',
    removeMetadataLabel: 'Видалити метадані',
    removeMetadataHint: 'Стирає заголовок, автора, тему, ключові слова, творця, виробника, дати та дані XMP.',
    removeAnnotationsLabel: 'Видалити анотації',
    removeAnnotationsHint: 'Видаляє коментарі, виділення та нотатки; посилання й поля форм залишаються.',
    targetSizeLabel: 'Бажаний розмір',
    targetSizeHint:
      'Повторює спробу з сильнішими налаштуваннями (в останню чергу конвертуючи сторінки в зображення), щоб досягти цього розміру.',
    targetSizeValueLabel: 'Максимальний розмір',
    targetUnitOptions: [
      { value: 'ko', label: 'КБ' },
      { value: 'mo', label: 'МБ' },
    ],
    compressButton: 'Стиснути PDF',
    busyPreparing: 'Підготовка…',
    busyDefault: 'Стиснення…',
    progressPage: (n, total) => `Сторінка ${n} із ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Спроба ${n} із ${total} (конвертація в зображення)` : `Спроба ${n} із ${total} (сильніші налаштування)`,
    errorJpegFailed: 'Помилка конвертації в JPEG',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна стиснути.',
    errorGeneric: 'Не вдалося стиснути цей PDF. Перевірте, чи це дійсний файл.',
    sizeSummary: (initial, final) => `Початковий розмір ${initial} → остаточний ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, важчий за оригінал)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Залишити оригінал',
    targetReachedNote: 'Бажаного розміру досягнуто.',
    targetNotReachedNote: (cible) =>
      `Не вдається опуститися нижче ${cible} без надмірної втрати якості: ось найкращий отриманий результат.`,
    targetRasterUsedNote:
      'Щоб дійти до цього результату, сторінки довелося конвертувати в зображення: текст більше не придатний для виділення.',
  },
  ko: {
    levelOptions: [
      { value: 'recommande', label: '권장' },
      { value: 'leger', label: '가볍게(무손실)' },
      { value: 'equilibre', label: '균형' },
      { value: 'maximum', label: '최대' },
    ],
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    levelField: '압축 수준',
    recommendedHint: '용량이 큰 이미지를 다시 압축합니다. 텍스트는 계속 선택할 수 있습니다.',
    rasterWarning:
      '텍스트를 더 이상 선택할 수 없습니다(페이지가 이미지로 변환됩니다). 스캔한 문서에 적합합니다.',
    grayscaleLabel: '회색조 이미지',
    grayscaleHint: '다시 압축한 이미지를 회색조로 변환합니다.',
    removeMetadataLabel: '메타데이터 제거',
    removeMetadataHint: '제목, 작성자, 주제, 키워드, 작성 프로그램, 생성 프로그램, 날짜, XMP 데이터를 지웁니다.',
    removeAnnotationsLabel: '주석 제거',
    removeAnnotationsHint: '댓글, 강조 표시, 메모를 제거합니다. 링크와 양식 필드는 유지됩니다.',
    targetSizeLabel: '목표 용량',
    targetSizeHint:
      '더 강한 설정으로 다시 시도하며, 최후의 수단으로 페이지를 이미지로 변환하여 이 용량에 맞춥니다.',
    targetSizeValueLabel: '최대 용량',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'PDF 압축',
    busyPreparing: '준비하는 중…',
    busyDefault: '압축하는 중…',
    progressPage: (n, total) => `${total}페이지 중 ${n}페이지`,
    progressAttempt: (n, total, raster) =>
      raster ? `${total}회 중 ${n}번째 시도(이미지로 변환)` : `${total}회 중 ${n}번째 시도(더 강한 설정)`,
    errorJpegFailed: 'JPEG로 변환하는 중 오류가 발생했습니다',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 압축할 수 없습니다.',
    errorGeneric: '이 PDF를 압축할 수 없습니다. 올바른 파일인지 확인해 주세요.',
    sizeSummary: (initial, final) => `원래 용량 ${initial} → 압축 후 ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, 원본보다 큼)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: '원본 유지',
    targetReachedNote: '목표 용량에 도달했습니다.',
    targetNotReachedNote: (cible) =>
      `화질을 크게 떨어뜨리지 않고는 ${cible} 이하로 줄일 수 없습니다. 얻을 수 있는 가장 좋은 결과입니다.`,
    targetRasterUsedNote:
      '이 결과를 얻으려면 페이지를 이미지로 변환해야 했습니다. 텍스트를 더 이상 선택할 수 없습니다.',
  },
  ru: {
    levelOptions: [
      { value: 'recommande', label: 'Рекомендуемый' },
      { value: 'leger', label: 'Лёгкий (без потерь)' },
      { value: 'equilibre', label: 'Сбалансированный' },
      { value: 'maximum', label: 'Максимальный' },
    ],
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    levelField: 'Уровень сжатия',
    recommendedHint: 'Пересжимает слишком тяжёлые изображения; текст остаётся доступным для выделения.',
    rasterWarning:
      'Текст перестанет выделяться (страницы преобразуются в изображения) — идеально для сканов.',
    grayscaleLabel: 'Изображения в оттенках серого',
    grayscaleHint: 'Преобразует пересжатые изображения в оттенки серого.',
    removeMetadataLabel: 'Удалить метаданные',
    removeMetadataHint: 'Стирает название, автора, тему, ключевые слова, создателя, производителя, даты и данные XMP.',
    removeAnnotationsLabel: 'Удалить аннотации',
    removeAnnotationsHint:
      'Удаляет комментарии, выделения и заметки; ссылки и поля форм остаются на месте.',
    targetSizeLabel: 'Целевой размер',
    targetSizeHint:
      'Повторяет попытку с более сильными настройками — в крайнем случае преобразует страницы в изображения, — чтобы достичь этого размера.',
    targetSizeValueLabel: 'Максимальный размер',
    targetUnitOptions: [
      { value: 'ko', label: 'КБ' },
      { value: 'mo', label: 'МБ' },
    ],
    compressButton: 'Сжать PDF',
    busyPreparing: 'Подготовка…',
    busyDefault: 'Идёт сжатие…',
    progressPage: (n, total) => `Страница ${n} из ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Попытка ${n} из ${total} (преобразование в изображения)` : `Попытка ${n} из ${total} (более сильные настройки)`,
    errorJpegFailed: 'Не удалось выполнить преобразование в JPEG',
    errorEncrypted: 'Этот файл защищён паролем и не может быть сжат.',
    errorGeneric: 'Не удалось сжать этот PDF. Убедитесь, что это действительно исправный файл.',
    sizeSummary: (initial, final) => `Исходный размер ${initial} → итоговый ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, тяжелее оригинала)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Оставить оригинал',
    targetReachedNote: 'Целевой размер достигнут.',
    targetNotReachedNote: (cible) =>
      `Невозможно опуститься ниже ${cible} без чрезмерной потери качества: вот лучший полученный результат.`,
    targetRasterUsedNote:
      'Чтобы этого добиться, страницы пришлось преобразовать в изображения: текст больше не выделяется.',
  },
  zh: {
    levelOptions: [
      { value: 'recommande', label: '推荐' },
      { value: 'leger', label: '轻度（无损）' },
      { value: 'equilibre', label: '均衡' },
      { value: 'maximum', label: '最高' },
    ],
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    levelField: '压缩级别',
    recommendedHint: '重新压缩过大的图片；文字仍可选中。',
    rasterWarning:
      '文字将不能再被选中（页面会被转换为图片）——非常适合扫描件。',
    grayscaleLabel: '图片转为灰度',
    grayscaleHint: '将重新压缩的图片转换为灰度。',
    removeMetadataLabel: '移除元数据',
    removeMetadataHint: '清除标题、作者、主题、关键词、创建程序、生成程序、日期和 XMP 数据。',
    removeAnnotationsLabel: '移除批注',
    removeAnnotationsHint:
      '删除评论、高亮和备注；链接和表单字段保持不变。',
    targetSizeLabel: '目标大小',
    targetSizeHint:
      '用更强的设置重试——万不得已时，把页面转换为图片——直到达到此大小。',
    targetSizeValueLabel: '最大大小',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: '压缩 PDF',
    busyPreparing: '正在准备…',
    busyDefault: '正在压缩…',
    progressPage: (n, total) => `第 ${n} 页，共 ${total} 页`,
    progressAttempt: (n, total, raster) =>
      raster ? `第 ${n} 次尝试，共 ${total} 次（转换为图片）` : `第 ${n} 次尝试，共 ${total} 次（更强的设置）`,
    errorJpegFailed: 'JPEG 转换失败',
    errorEncrypted: '此文件受密码保护，无法压缩。',
    errorGeneric: '无法压缩此 PDF。请确认它是有效的文件。',
    sizeSummary: (initial, final) => `原始大小 ${initial} → 压缩后 ${final}`,
    deltaHeavier: (percent) => `（+${percent}%，比原文件更大）`,
    deltaLighter: (percent) => `（−${percent}%）`,
    keepOriginalButton: '保留原文件',
    targetReachedNote: '已达到目标大小。',
    targetNotReachedNote: (cible) =>
      `若要降到 ${cible} 以下，质量会损失过多：这是所能得到的最佳结果。`,
    targetRasterUsedNote:
      '为达到目标，页面不得不转换为图片：文字已不能再被选中。',
  },
  pl: {
    levelOptions: [
      { value: 'recommande', label: 'Zalecany' },
      { value: 'leger', label: 'Lekki (bez strat)' },
      { value: 'equilibre', label: 'Zrównoważony' },
      { value: 'maximum', label: 'Maksymalny' },
    ],
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    levelField: 'Poziom kompresji',
    recommendedHint: 'Ponownie kompresuje najcięższe obrazy; tekst pozostaje zaznaczalny.',
    rasterWarning:
      'Tekstu nie będzie już można zaznaczyć (strony są konwertowane na obrazy) — idealne dla skanów.',
    grayscaleLabel: 'Obrazy w skali szarości',
    grayscaleHint: 'Konwertuje ponownie skompresowane obrazy na skalę szarości.',
    removeMetadataLabel: 'Usuń metadane',
    removeMetadataHint: 'Usuwa tytuł, autora, temat, słowa kluczowe, twórcę, producenta, daty i dane XMP.',
    removeAnnotationsLabel: 'Usuń adnotacje',
    removeAnnotationsHint: 'Usuwa komentarze, zakreślenia i notatki; linki i pola formularza pozostają.',
    targetSizeLabel: 'Docelowy rozmiar',
    targetSizeHint:
      'Ponawia próbę z mocniejszymi ustawieniami — w ostateczności konwertując strony na obrazy — aby osiągnąć ten rozmiar.',
    targetSizeValueLabel: 'Maksymalny rozmiar',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'Skompresuj plik PDF',
    busyPreparing: 'Przygotowywanie…',
    busyDefault: 'Kompresowanie…',
    progressPage: (n, total) => `Strona ${n} z ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Próba ${n} z ${total} (konwersja na obrazy)` : `Próba ${n} z ${total} (mocniejsze ustawienia)`,
    errorJpegFailed: 'Błąd podczas konwertowania na JPEG',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go skompresować.',
    errorGeneric: 'Nie udało się skompresować tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    sizeSummary: (initial, final) => `Rozmiar początkowy ${initial} → końcowy ${final}`,
    deltaHeavier: (percent) => ` (+${percent}%, cięższy niż oryginał)`,
    deltaLighter: (percent) => ` (−${percent}%)`,
    keepOriginalButton: 'Zachowaj oryginał',
    targetReachedNote: 'Osiągnięto docelowy rozmiar.',
    targetNotReachedNote: (cible) =>
      `Nie da się zejść poniżej ${cible} bez nadmiernej utraty jakości: oto najlepszy uzyskany wynik.`,
    targetRasterUsedNote:
      'Strony musiały zostać przekonwertowane na obrazy, aby osiągnąć ten wynik: tekst nie jest już zaznaczalny.',
  },
  tr: {
    levelOptions: [
      { value: 'recommande', label: 'Önerilen' },
      { value: 'leger', label: 'Hafif (kayıpsız)' },
      { value: 'equilibre', label: 'Dengeli' },
      { value: 'maximum', label: 'Azami' },
    ],
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    levelField: 'Sıkıştırma düzeyi',
    recommendedHint: 'En ağır görüntüleri yeniden sıkıştırır; metin seçilebilir kalır.',
    rasterWarning:
      'Metin artık seçilemez (sayfalar görüntüye dönüştürülür) — taramalar için idealdir.',
    grayscaleLabel: 'Gri tonlamalı görüntüler',
    grayscaleHint: 'Yeniden sıkıştırılan görüntüleri gri tonlamaya dönüştürür.',
    removeMetadataLabel: 'Meta verileri kaldır',
    removeMetadataHint: 'Başlığı, yazarı, konuyu, anahtar kelimeleri, oluşturanı, üreticiyi, tarihleri ve XMP verilerini siler.',
    removeAnnotationsLabel: 'Notları kaldır',
    removeAnnotationsHint: 'Yorumları, vurguları ve notları kaldırır; bağlantılar ve form alanları kalır.',
    targetSizeLabel: 'İstenen boyut',
    targetSizeHint:
      'Bu boyuta ulaşmak için daha güçlü ayarlarla — son çare olarak sayfaları görüntüye dönüştürerek — tekrar dener.',
    targetSizeValueLabel: 'Azami boyut',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'PDF’i sıkıştır',
    busyPreparing: 'Hazırlanıyor…',
    busyDefault: 'Sıkıştırılıyor…',
    progressPage: (n, total) => `${total} sayfadan ${n}.`,
    progressAttempt: (n, total, raster) =>
      raster ? `${total} denemeden ${n}. (görüntüye dönüştürme)` : `${total} denemeden ${n}. (daha güçlü ayarlar)`,
    errorJpegFailed: 'JPEG’e dönüştürme hatası',
    errorEncrypted: 'Bu dosya parola korumalı ve sıkıştırılamıyor.',
    errorGeneric: 'Bu PDF sıkıştırılamadı. Geçerli bir dosya olduğundan emin olun.',
    sizeSummary: (initial, final) => `Başlangıç boyutu ${initial} → son ${final}`,
    deltaHeavier: (percent) => ` (+%${percent}, orijinalden daha ağır)`,
    deltaLighter: (percent) => ` (−%${percent})`,
    keepOriginalButton: 'Orijinali koru',
    targetReachedNote: 'İstenen boyuta ulaşıldı.',
    targetNotReachedNote: (cible) =>
      `Aşırı kalite kaybı olmadan ${cible} altına inilemiyor: elde edilen en iyi sonuç bu.`,
    targetRasterUsedNote:
      'Bu sonuca ulaşmak için sayfaların görüntüye dönüştürülmesi gerekti: metin artık seçilemiyor.',
  },
  id: {
    levelOptions: [
      { value: 'recommande', label: 'Direkomendasikan' },
      { value: 'leger', label: 'Ringan (tanpa kehilangan kualitas)' },
      { value: 'equilibre', label: 'Seimbang' },
      { value: 'maximum', label: 'Maksimum' },
    ],
    dropLabel: 'Letakkan berkas PDF Anda di sini',
    dropLabelReplace: 'Ganti berkas PDF',
    levelField: 'Tingkat kompresi',
    recommendedHint: 'Mengompres ulang gambar-gambar yang paling besar; teks tetap dapat dipilih.',
    rasterWarning:
      'Teks tidak akan lagi dapat dipilih (halaman diubah menjadi gambar) — ideal untuk hasil pindaian.',
    grayscaleLabel: 'Gambar dalam skala abu-abu',
    grayscaleHint: 'Mengubah gambar yang dikompresi ulang menjadi skala abu-abu.',
    removeMetadataLabel: 'Hapus metadata',
    removeMetadataHint: 'Menghapus judul, penulis, subjek, kata kunci, pembuat, produsen, tanggal, dan data XMP.',
    removeAnnotationsLabel: 'Hapus anotasi',
    removeAnnotationsHint:
      'Menghapus komentar, sorotan, dan catatan; tautan dan bidang formulir tetap ada.',
    targetSizeLabel: 'Ukuran yang diinginkan',
    targetSizeHint:
      'Mencoba lagi dengan pengaturan yang lebih kuat — sebagai upaya terakhir, dengan mengubah halaman menjadi gambar — untuk mencapai ukuran ini.',
    targetSizeValueLabel: 'Ukuran maksimum',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'Kompres PDF',
    busyPreparing: 'Menyiapkan…',
    busyDefault: 'Mengompres…',
    progressPage: (n, total) => `Halaman ${n} dari ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Percobaan ${n} dari ${total} (konversi menjadi gambar)` : `Percobaan ${n} dari ${total} (pengaturan lebih kuat)`,
    errorJpegFailed: 'Gagal mengonversi ke JPEG',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat dikompres.',
    errorGeneric: 'PDF ini tidak dapat dikompres. Periksa apakah berkas tersebut valid.',
    sizeSummary: (initial, final) => `Ukuran awal ${initial} → akhir ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, lebih besar daripada aslinya)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Simpan yang asli',
    targetReachedNote: 'Ukuran yang diinginkan tercapai.',
    targetNotReachedNote: (cible) =>
      `Tidak mungkin turun di bawah ${cible} tanpa kehilangan kualitas yang berlebihan: inilah hasil terbaik yang diperoleh.`,
    targetRasterUsedNote:
      'Halaman harus diubah menjadi gambar untuk mencapai hasil ini: teks tidak lagi dapat dipilih.',
  },
  nl: {
    levelOptions: [
      { value: 'recommande', label: 'Aanbevolen' },
      { value: 'leger', label: 'Licht (zonder kwaliteitsverlies)' },
      { value: 'equilibre', label: 'Uitgebalanceerd' },
      { value: 'maximum', label: 'Maximaal' },
    ],
    dropLabel: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'PDF vervangen',
    levelField: 'Compressieniveau',
    recommendedHint: 'Comprimeert te zware afbeeldingen opnieuw; de tekst blijft selecteerbaar.',
    rasterWarning:
      'De tekst kan daarna niet meer worden geselecteerd (pagina’s worden omgezet in afbeeldingen) — ideaal voor scans.',
    grayscaleLabel: 'Afbeeldingen in grijstinten',
    grayscaleHint: 'Zet de opnieuw gecomprimeerde afbeeldingen om naar grijstinten.',
    removeMetadataLabel: 'Metadata verwijderen',
    removeMetadataHint: 'Wist de titel, de auteur, het onderwerp, de trefwoorden, de maker, de producent, de datums en de XMP-gegevens.',
    removeAnnotationsLabel: 'Annotaties verwijderen',
    removeAnnotationsHint: 'Verwijdert opmerkingen, markeringen en notities; links en formuliervelden blijven behouden.',
    targetSizeLabel: 'Gewenste grootte',
    targetSizeHint:
      'Probeert het opnieuw met sterkere instellingen — als laatste redmiddel worden de pagina’s omgezet in afbeeldingen — om deze grootte te bereiken.',
    targetSizeValueLabel: 'Maximale grootte',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'PDF comprimeren',
    busyPreparing: 'Bezig met voorbereiden…',
    busyDefault: 'Bezig met comprimeren…',
    progressPage: (n, total) => `Pagina ${n} van ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Poging ${n} van ${total} (omzetten naar afbeeldingen)` : `Poging ${n} van ${total} (sterkere instellingen)`,
    errorJpegFailed: 'JPEG-conversie mislukt',
    errorEncrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden gecomprimeerd.',
    errorGeneric: 'Deze PDF kan niet worden gecomprimeerd. Controleer of het om een geldig bestand gaat.',
    sizeSummary: (initial, final) => `Beginformaat ${initial} → eindformaat ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, zwaarder dan het origineel)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Origineel behouden',
    targetReachedNote: 'Gewenste grootte bereikt.',
    targetNotReachedNote: (cible) =>
      `Onmogelijk om onder ${cible} te komen zonder overmatig kwaliteitsverlies: hier is het beste behaalde resultaat.`,
    targetRasterUsedNote:
      'De pagina’s moesten worden omgezet in afbeeldingen om dit te bereiken: de tekst is niet meer selecteerbaar.',
  },
  vi: {
    levelOptions: [
      { value: 'recommande', label: 'Khuyến nghị' },
      { value: 'leger', label: 'Nhẹ (không mất chất lượng)' },
      { value: 'equilibre', label: 'Cân bằng' },
      { value: 'maximum', label: 'Tối đa' },
    ],
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    levelField: 'Mức độ nén',
    recommendedHint: 'Nén lại các ảnh quá nặng; văn bản vẫn có thể chọn được.',
    rasterWarning:
      'Văn bản sẽ không còn chọn được nữa (các trang chuyển thành ảnh) — lý tưởng cho bản quét.',
    grayscaleLabel: 'Ảnh thang độ xám',
    grayscaleHint: 'Chuyển các ảnh đã nén lại sang thang độ xám.',
    removeMetadataLabel: 'Xóa siêu dữ liệu',
    removeMetadataHint: 'Xóa tiêu đề, tác giả, chủ đề, từ khóa, người tạo, phần mềm tạo, ngày tháng và dữ liệu XMP.',
    removeAnnotationsLabel: 'Xóa các chú thích',
    removeAnnotationsHint:
      'Xóa bình luận, tô sáng và ghi chú; các liên kết và trường biểu mẫu được giữ nguyên.',
    targetSizeLabel: 'Dung lượng mong muốn',
    targetSizeHint:
      'Thử lại với các thiết lập mạnh hơn — cuối cùng là chuyển các trang thành ảnh — để đạt được dung lượng này.',
    targetSizeValueLabel: 'Dung lượng tối đa',
    targetUnitOptions: [
      { value: 'ko', label: 'KB' },
      { value: 'mo', label: 'MB' },
    ],
    compressButton: 'Nén tệp PDF',
    busyPreparing: 'Đang chuẩn bị…',
    busyDefault: 'Đang nén…',
    progressPage: (n, total) => `Trang ${n} trên ${total}`,
    progressAttempt: (n, total, raster) =>
      raster ? `Lần thử ${n} trên ${total} (chuyển thành ảnh)` : `Lần thử ${n} trên ${total} (thiết lập mạnh hơn)`,
    errorJpegFailed: 'Chuyển đổi JPEG thất bại',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu nên không thể nén được.',
    errorGeneric: 'Không thể nén tệp PDF này. Hãy kiểm tra xem đây có phải là tệp hợp lệ không.',
    sizeSummary: (initial, final) => `Dung lượng ban đầu ${initial} → dung lượng cuối ${final}`,
    deltaHeavier: (percent) => ` (+${percent} %, nặng hơn bản gốc)`,
    deltaLighter: (percent) => ` (−${percent} %)`,
    keepOriginalButton: 'Giữ bản gốc',
    targetReachedNote: 'Đã đạt được dung lượng mong muốn.',
    targetNotReachedNote: (cible) =>
      `Không thể xuống dưới ${cible} mà không mất chất lượng quá nhiều: đây là kết quả tốt nhất đạt được.`,
    targetRasterUsedNote:
      'Các trang đã phải được chuyển thành ảnh để đạt được điều đó: văn bản không còn chọn được nữa.',
  },
}

function canvasToJpegBlob(canvas: HTMLCanvasElement, quality: number, errorMessage: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error(errorMessage))),
      'image/jpeg',
      quality,
    )
  })
}

/** Décode un JPEG en pixels RGBA via createImageBitmap (voir compression.ts). */
async function decoderJpegNavigateur(bytesJpeg: Uint8Array): Promise<ImagePixels> {
  const bitmap = await createImageBitmap(new Blob([bytesJpeg.slice()], { type: 'image/jpeg' }))
  const canvas = document.createElement('canvas')
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(bitmap, 0, 0)
  bitmap.close()
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height)
  return { width: canvas.width, height: canvas.height, data: new Uint8Array(image.data) }
}

/** Encode des pixels RGBA en JPEG via un canvas, en redimensionnant vers `cible` si besoin. */
async function encoderJpegNavigateur(
  pixels: ImagePixels,
  cible: { width: number; height: number },
  qualite: number,
  errorMessage: string,
): Promise<{ bytes: Uint8Array }> {
  const source = document.createElement('canvas')
  source.width = pixels.width
  source.height = pixels.height
  const sctx = source.getContext('2d')!
  sctx.putImageData(new ImageData(new Uint8ClampedArray(pixels.data), pixels.width, pixels.height), 0, 0)

  let finalCanvas = source
  if (cible.width !== pixels.width || cible.height !== pixels.height) {
    finalCanvas = document.createElement('canvas')
    finalCanvas.width = cible.width
    finalCanvas.height = cible.height
    finalCanvas.getContext('2d')!.drawImage(source, 0, 0, cible.width, cible.height)
  }
  const blob = await canvasToJpegBlob(finalCanvas, qualite, errorMessage)
  return { bytes: new Uint8Array(await blob.arrayBuffer()) }
}

interface ResultatTailleCible {
  bytes: Uint8Array
  /** `true` si le résultat rendu passe sous la taille visée. */
  atteint: boolean
  /** `true` si c'est un essai de rastérisation (dernier recours) qui a produit ce résultat. */
  viaRaster: boolean
}

/**
 * Essaie des réglages de compression de plus en plus forts jusqu'à passer
 * sous `cibleOctets` (voir ETAPES_TAILLE_IMAGES / ETAPES_TAILLE_RASTER
 * ci-dessus). Chaque essai repart des octets d'origine — jamais du résultat
 * de l'essai précédent, qui serait déjà recompressé et dégraderait la
 * qualité par recompressions successives (JPEG sur JPEG). Le meilleur
 * résultat obtenu est conservé même si la cible n'est jamais atteinte.
 */
async function compresserVersTailleCible(
  pdfLib: Awaited<ReturnType<typeof chargerPdfLib>>,
  bytes: Uint8Array,
  cibleOctets: number,
  grayscale: boolean,
  removeMetadata: boolean,
  removeAnnotations: boolean,
  onProgress: (label: string) => void,
  t: Copy,
): Promise<ResultatTailleCible> {
  const total = ETAPES_TAILLE_IMAGES.length + ETAPES_TAILLE_RASTER.length
  let tentative = 0
  let meilleur: Uint8Array | null = null
  let meilleurViaRaster = false

  for (const etape of ETAPES_TAILLE_IMAGES) {
    tentative++
    onProgress(t.progressAttempt(tentative, total, false))
    const doc = await pdfLib.PDFDocument.load(bytes, { ignoreEncryption: true })
    await compresserImagesPdf(
      doc,
      pdfLib,
      decoderJpegNavigateur,
      (pixels, cible, qualite) => encoderJpegNavigateur(pixels, cible, qualite, t.errorJpegFailed),
      { maxSide: etape.maxSide, qualite: etape.qualite, grayscale },
    )
    if (removeAnnotations) retirerAnnotationsCommentaires(doc, pdfLib)
    if (removeMetadata) await viderMetadonnees(doc)
    const out = await doc.save({ useObjectStreams: true })
    if (!meilleur || out.byteLength < meilleur.byteLength) {
      meilleur = out
      meilleurViaRaster = false
    }
    if (out.byteLength <= cibleOctets) return { bytes: out, atteint: true, viaRaster: false }
  }

  // Dernier recours, avec avertissement affiché à l'utilisateur (voir
  // targetRasterUsedNote) : les pages deviennent des images, de plus en plus
  // agressivement compressées.
  for (const etape of ETAPES_TAILLE_RASTER) {
    tentative++
    onProgress(t.progressAttempt(tentative, total, true))
    const pdfjsDoc = await openPdfJsDoc(bytes)
    const pageCount = pdfjsDoc.numPages
    const newDoc = await pdfLib.PDFDocument.create()
    for (let i = 0; i < pageCount; i++) {
      const page = await pdfjsDoc.getPage(i + 1)
      const pointsViewport = page.getViewport({ scale: 1 })
      const { canvas } = await renderPageToCanvas(pdfjsDoc, i, etape.scale)
      const jpegBlob = await canvasToJpegBlob(canvas, etape.qualite, t.errorJpegFailed)
      const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer())
      const jpg = await newDoc.embedJpg(jpegBytes)
      const newPage = newDoc.addPage([pointsViewport.width, pointsViewport.height])
      newPage.drawImage(jpg, {
        x: 0,
        y: 0,
        width: pointsViewport.width,
        height: pointsViewport.height,
      })
    }
    await closePdfJsDoc(pdfjsDoc)
    // Le document est entièrement reconstruit : il n'a plus d'annotations
    // d'origine, retirerAnnotationsCommentaires n'aurait rien à faire ici.
    if (removeMetadata) await viderMetadonnees(newDoc)
    const out = await newDoc.save({ useObjectStreams: true })
    if (!meilleur || out.byteLength < meilleur.byteLength) {
      meilleur = out
      meilleurViaRaster = true
    }
    if (out.byteLength <= cibleOctets) return { bytes: out, atteint: true, viaRaster: true }
  }

  return { bytes: meilleur ?? bytes, atteint: false, viaRaster: meilleurViaRaster }
}

export default function CompressPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [level, setLevel] = useState<Level>('recommande')
  const [grayscale, setGrayscale] = useState(false)
  const [removeMetadata, setRemoveMetadata] = useState(false)
  const [removeAnnotations, setRemoveAnnotations] = useState(false)
  // « Taille visée » : décochée par défaut, sans effet tant qu'elle ne l'est pas.
  const [targetSizeEnabled, setTargetSizeEnabled] = useState(false)
  const [targetSizeValue, setTargetSizeValue] = useState(500)
  const [targetSizeUnit, setTargetSizeUnit] = useState<UniteTaille>('ko')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [progress, setProgress] = useState('')
  const [targetOutcome, setTargetOutcome] = useState<
    { atteint: boolean; viaRaster: boolean; cibleTexte: string } | null
  >(null)

  const addFiles = (files: File[]) => {
    if (files.length === 0) return
    setFile(files[0])
    setState('ready')
  }

  const reset = () => {
    setFile(null)
    setResult(null)
    setError('')
    setTargetOutcome(null)
    setState('idle')
  }

  const compress = async () => {
    if (!file) return
    setState('working')
    setError('')
    setTargetOutcome(null)
    setProgress(t.busyPreparing)
    try {
      const pdfLib = await chargerPdfLib()
      const bytes = await readFileBytes(file)

      let out: Uint8Array
      if (targetSizeEnabled && targetSizeValue > 0) {
        // Taille visée : ignore le niveau choisi, essaie des réglages de plus
        // en plus forts (voir compresserVersTailleCible ci-dessus).
        const octetsParUnite = targetSizeUnit === 'mo' ? 1024 * 1024 : 1024
        const cibleOctets = Math.round(targetSizeValue * octetsParUnite)
        const resultat = await compresserVersTailleCible(
          pdfLib,
          bytes,
          cibleOctets,
          grayscale,
          removeMetadata,
          removeAnnotations,
          (label) => setProgress(label),
          t,
        )
        out = resultat.bytes
        setTargetOutcome({
          atteint: resultat.atteint,
          viaRaster: resultat.viaRaster,
          cibleTexte: formatBytes(cibleOctets),
        })
      } else if (level === 'recommande') {
        // Recompresse les images embarquées sans toucher au texte ni aux
        // dessins vectoriels (voir lib/compression.ts) — devient plus léger
        // sans jamais rastériser une page.
        const doc = await pdfLib.PDFDocument.load(bytes, { ignoreEncryption: true })
        await compresserImagesPdf(
          doc,
          pdfLib,
          decoderJpegNavigateur,
          (pixels, cible, qualite) =>
            encoderJpegNavigateur(pixels, cible, qualite, t.errorJpegFailed),
          { maxSide: RECOMMANDE_MAX_SIDE, qualite: RECOMMANDE_QUALITE, grayscale },
        )
        if (removeAnnotations) retirerAnnotationsCommentaires(doc, pdfLib)
        if (removeMetadata) await viderMetadonnees(doc)
        out = await doc.save({ useObjectStreams: true })
      } else if (!levelSettings[level]) {
        // Léger : réenregistrement sans perte (comportement inchangé).
        const doc = await pdfLib.PDFDocument.load(bytes, { ignoreEncryption: true })
        if (removeAnnotations) retirerAnnotationsCommentaires(doc, pdfLib)
        if (removeMetadata) await viderMetadonnees(doc)
        out = await doc.save({ useObjectStreams: true })
      } else {
        // Équilibré / Maximum : chaque page devient une image (comportement inchangé).
        const { scale, quality } = levelSettings[level]!
        const pdfjsDoc = await openPdfJsDoc(bytes)
        const pageCount = pdfjsDoc.numPages
        const newDoc = await pdfLib.PDFDocument.create()

        for (let i = 0; i < pageCount; i++) {
          setProgress(t.progressPage(i + 1, pageCount))
          const page = await pdfjsDoc.getPage(i + 1)
          const pointsViewport = page.getViewport({ scale: 1 })
          const { canvas } = await renderPageToCanvas(pdfjsDoc, i, scale)
          const jpegBlob = await canvasToJpegBlob(canvas, quality, t.errorJpegFailed)
          const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer())
          const jpg = await newDoc.embedJpg(jpegBytes)
          const newPage = newDoc.addPage([pointsViewport.width, pointsViewport.height])
          newPage.drawImage(jpg, {
            x: 0,
            y: 0,
            width: pointsViewport.width,
            height: pointsViewport.height,
          })
        }
        await closePdfJsDoc(pdfjsDoc)
        // Rastérisée : pas d'annotations d'origine à retirer sur ces
        // nouvelles pages-images (retirerAnnotationsCommentaires n'aurait
        // rien à faire), la case reste donc masquée pour ces deux niveaux.
        if (removeMetadata) await viderMetadonnees(newDoc)
        out = await newDoc.save({ useObjectStreams: true })
      }

      setResult(out)
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorGeneric,
      )
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progress || t.busyDefault} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && file) {
    const original = file.size
    const final = result.byteLength
    const delta = original > 0 ? Math.round((1 - final / original) * 100) : 0
    const heavier = final > original
    const filename = `compresse-${baseName(file.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <div className="flex flex-col items-center gap-2">
              <p className="text-sm text-vellum-300">
                {t.sizeSummary(formatBytes(original), formatBytes(final))}
                {heavier ? t.deltaHeavier(Math.abs(delta)) : t.deltaLighter(delta)}
              </p>
              {/* Taille visée : dit honnêtement si la cible a été atteinte ou
                  non, et prévient si l'atteindre a exigé de rastériser les
                  pages (texte devenu non sélectionnable). */}
              {targetOutcome && (
                <p className="text-sm text-vellum-300">
                  {targetOutcome.atteint
                    ? t.targetReachedNote
                    : t.targetNotReachedNote(targetOutcome.cibleTexte)}
                </p>
              )}
              {targetOutcome?.viaRaster && (
                <div className="flex max-w-sm items-start gap-2 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 text-left text-xs text-vellum-100">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0 text-gold-300" />
                  <span>{t.targetRasterUsedNote}</span>
                </div>
              )}
              {/* Le traitement peut ne pas alléger un PDF déjà optimisé : plutôt
                  que d'imposer le résultat, on laisse repartir avec l'original. */}
              {heavier && (
                <button
                  onClick={() => downloadBlob(file, file.name)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-vellum-300 underline decoration-vellum-400/40 underline-offset-4 transition hover:text-gold-300"
                >
                  {t.keepOriginalButton}
                </button>
              )}
            </div>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={addFiles}
          label={file ? t.dropLabelReplace : t.dropLabel}
          compact={!!file}
        />

        {error && <ErrorNote message={error} />}

        {file && (
          <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <FileText className="size-4 shrink-0 text-gold-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
              <p className="text-xs text-ink-500">{formatBytes(file.size)}</p>
            </div>
          </div>
        )}

        {file && (
          <div className="flex flex-col gap-1">
            {/* Le niveau choisi n'a plus d'effet dès que « Taille visée » est
                rempli : l'outil pilote alors lui-même les réglages, du plus
                léger au plus fort (voir compresserVersTailleCible). */}
            {!targetSizeEnabled && (
              <>
                {/* Quatre options, dont un libellé long (« Léger (sans perte) ») :
                    un SelectField évite le débordement horizontal d'un
                    SegmentedControl sur téléphone (voir le brief de ce lot). */}
                <OptionRow label={t.levelField}>
                  <SelectField
                    value={level}
                    onChange={(e) => setLevel(e.target.value as Level)}
                    options={t.levelOptions}
                    className="w-56"
                  />
                </OptionRow>
                {level === 'recommande' && (
                  <p className="text-xs text-ink-500">{t.recommendedHint}</p>
                )}
                {(level === 'equilibre' || level === 'maximum') && (
                  <div className="mt-2 flex items-start gap-3 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 text-sm text-ink-700">
                    <TriangleAlert className="mt-0.5 size-4 shrink-0 text-gold-600" />
                    <span>{t.rasterWarning}</span>
                  </div>
                )}
              </>
            )}
            {(targetSizeEnabled || level === 'recommande') && (
              <OptionRow label={t.grayscaleLabel} hint={t.grayscaleHint}>
                <input
                  type="checkbox"
                  checked={grayscale}
                  onChange={(e) => setGrayscale(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            )}
            {/* Sans effet sur les niveaux Équilibré/Maximum (pages entièrement
                rastérisées, donc sans annotation d'origine) : masquée là, comme
                le réglage « Niveaux de gris » ci-dessus. */}
            {(targetSizeEnabled || (level !== 'equilibre' && level !== 'maximum')) && (
              <OptionRow label={t.removeAnnotationsLabel} hint={t.removeAnnotationsHint}>
                <input
                  type="checkbox"
                  checked={removeAnnotations}
                  onChange={(e) => setRemoveAnnotations(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            )}
            <OptionRow label={t.removeMetadataLabel} hint={t.removeMetadataHint}>
              <input
                type="checkbox"
                checked={removeMetadata}
                onChange={(e) => setRemoveMetadata(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>
            <OptionRow label={t.targetSizeLabel} hint={t.targetSizeHint}>
              <input
                type="checkbox"
                checked={targetSizeEnabled}
                onChange={(e) => setTargetSizeEnabled(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>
            {targetSizeEnabled && (
              <OptionRow label={t.targetSizeValueLabel}>
                <div className="flex items-center gap-2">
                  <NumberField
                    min={1}
                    value={targetSizeValue}
                    onChange={(e) => {
                      const n = Number(e.target.value)
                      setTargetSizeValue(Number.isFinite(n) ? Math.max(1, n) : 1)
                    }}
                  />
                  <SelectField
                    value={targetSizeUnit}
                    onChange={(e) => setTargetSizeUnit(e.target.value as UniteTaille)}
                    options={t.targetUnitOptions}
                    className="w-20"
                  />
                </div>
              </OptionRow>
            )}
          </div>
        )}

        {file && (
          <Button onClick={compress} className="bouton-final self-center">
            {t.compressButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
