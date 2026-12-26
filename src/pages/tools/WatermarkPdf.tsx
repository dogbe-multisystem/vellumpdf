import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, ImagePlus, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  formatBytes,
  loadPdf,
  parsePageRanges,
  readFileBytes,
  savePdf,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  MARGE_FILIGRANE,
  ancreGrille,
  angleBrut,
  dimensionsVisibles,
  estWinAnsi,
  familleDe,
  hexVersRgb01,
  messageCaracteresRemplaces,
  passerSousLeContenu,
  preparerMultiScript,
  tuilesMosaique,
  versRepereBrut,
  type MoteurMultiScript,
  type PositionGrille,
} from '../../lib/filigrane'
import { messageTelechargementPolice, useBesoinsPolicesTexte } from '../../lib/annonce-polices'
import { AnnoncePolices } from '../../components/AnnoncePolices'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  ResultPanel,
  SegmentedControl,
  SelectField,
  TextField,
  NumberField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('filigrane')!

type TypeFiligrane = 'texte' | 'image'
type ModeAngle = 'diagonale' | 'horizontal' | 'vertical' | 'libre'
type CouleurKey = 'gris' | 'or' | 'rouge' | 'libre'
type PoliceKey = 'Helvetica' | 'Times' | 'Courier'
type Calque = 'dessus' | 'dessous'
type Position = PositionGrille | 'mosaique'

/** Neuf cases de la grille, dans l'ordre d'affichage (3 lignes de 3). */
const GRILLE_POSITIONS: PositionGrille[] = [
  'haut-gauche',
  'haut-centre',
  'haut-droite',
  'centre-gauche',
  'centre',
  'centre-droite',
  'bas-gauche',
  'bas-centre',
  'bas-droite',
]

interface Copy {
  defaultText: string
  typeField: string
  typeText: string
  typeImage: string
  colorOptions: { value: CouleurKey; label: string }[]
  colorField: string
  colorFreeField: string
  policeField: string
  policeOptions: { value: PoliceKey; label: string }[]
  boldField: string
  italicField: string
  positionField: string
  positionNames: Record<PositionGrille, string>
  positionMosaic: string
  pagesField: string
  pagesHint: string
  layerField: string
  layerOver: string
  layerUnder: string
  dropLabel: string
  dropLabelReplace: string
  removeAria: string
  textField: string
  sizeField: string
  sizeHint: string
  opacityField: string
  angleField: string
  angleDiagonal: string
  angleHorizontal: string
  angleVertical: string
  angleFree: string
  angleCustomField: string
  angleCustomHint: string
  imageChoose: string
  imageReplace: string
  imageHint: string
  imageRemoveAria: string
  imageWidthField: string
  imageWidthHint: string
  applyButton: string
  busyMessage: string
  errorEncrypted: string
  errorGeneric: string
  errorImageRead: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    defaultText: 'CONFIDENTIEL',
    typeField: 'Type',
    typeText: 'Texte',
    typeImage: 'Image',
    colorOptions: [
      { value: 'gris', label: 'Gris' },
      { value: 'or', label: 'Or' },
      { value: 'rouge', label: 'Rouge' },
      { value: 'libre', label: 'Personnalisée' },
    ],
    colorField: 'Couleur',
    colorFreeField: 'Couleur personnalisée',
    policeField: 'Police',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Gras',
    italicField: 'Italique',
    positionField: 'Position',
    positionNames: {
      'haut-gauche': 'Haut gauche',
      'haut-centre': 'Haut centre',
      'haut-droite': 'Haut droite',
      'centre-gauche': 'Centre gauche',
      centre: 'Centre',
      'centre-droite': 'Centre droite',
      'bas-gauche': 'Bas gauche',
      'bas-centre': 'Bas centre',
      'bas-droite': 'Bas droite',
    },
    positionMosaic: 'Mosaïque',
    pagesField: 'Pages',
    pagesHint: 'Vide = toutes les pages',
    layerField: 'Calque',
    layerOver: 'Par-dessus le contenu',
    layerUnder: 'Sous le contenu',
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    removeAria: 'Retirer',
    textField: 'Texte du filigrane',
    sizeField: 'Taille',
    sizeHint: '12 à 144 points',
    opacityField: 'Opacité',
    angleField: 'Angle',
    angleDiagonal: 'Diagonale',
    angleHorizontal: 'Horizontal',
    angleVertical: 'Vertical',
    angleFree: 'Libre',
    angleCustomField: 'Angle personnalisé',
    angleCustomHint: '-180° à 180°',
    imageChoose: 'Choisir une image',
    imageReplace: 'Remplacer l’image',
    imageHint: 'PNG ou JPEG',
    imageRemoveAria: 'Retirer l’image',
    imageWidthField: 'Largeur de l’image',
    imageWidthHint: '10 à 100 % de la largeur de page',
    applyButton: 'Appliquer le filigrane',
    busyMessage: 'Application du filigrane…',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être modifié.',
    errorGeneric: 'Impossible d’appliquer le filigrane. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorImageRead: 'Impossible de lire cette image.',
  },
  de: {
    defaultText: 'VERTRAULICH',
    typeField: 'Typ',
    typeText: 'Text',
    typeImage: 'Bild',
    colorOptions: [
      { value: 'gris', label: 'Grau' },
      { value: 'or', label: 'Gold' },
      { value: 'rouge', label: 'Rot' },
      { value: 'libre', label: 'Frei' },
    ],
    colorField: 'Farbe',
    colorFreeField: 'Freie Farbe',
    policeField: 'Schriftart',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Fett',
    italicField: 'Kursiv',
    positionField: 'Position',
    positionNames: {
      'haut-gauche': 'Oben links',
      'haut-centre': 'Oben mittig',
      'haut-droite': 'Oben rechts',
      'centre-gauche': 'Mitte links',
      centre: 'Mitte',
      'centre-droite': 'Mitte rechts',
      'bas-gauche': 'Unten links',
      'bas-centre': 'Unten mittig',
      'bas-droite': 'Unten rechts',
    },
    positionMosaic: 'Kachelmuster',
    pagesField: 'Seiten',
    pagesHint: 'Leer = alle Seiten',
    layerField: 'Ebene',
    layerOver: 'Über dem Inhalt',
    layerUnder: 'Unter dem Inhalt',
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    removeAria: 'Entfernen',
    textField: 'Text des Wasserzeichens',
    sizeField: 'Grösse',
    sizeHint: '12 bis 144 Punkt',
    opacityField: 'Deckkraft',
    angleField: 'Winkel',
    angleDiagonal: 'Diagonal',
    angleHorizontal: 'Horizontal',
    angleVertical: 'Vertikal',
    angleFree: 'Frei',
    angleCustomField: 'Eigener Winkel',
    angleCustomHint: '-180° bis 180°',
    imageChoose: 'Bild wählen',
    imageReplace: 'Bild ersetzen',
    imageHint: 'PNG oder JPEG',
    imageRemoveAria: 'Bild entfernen',
    imageWidthField: 'Bildbreite',
    imageWidthHint: '10 bis 100 % der Seitenbreite',
    applyButton: 'Wasserzeichen anwenden',
    busyMessage: 'Wasserzeichen wird angewendet…',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht bearbeitet werden.',
    errorGeneric:
      'Das Wasserzeichen kann nicht angewendet werden. Prüfen Sie, ob es sich tatsächlich um ein gültiges PDF handelt.',
    errorImageRead: 'Dieses Bild kann nicht gelesen werden.',
  },
  it: {
    defaultText: 'RISERVATO',
    typeField: 'Tipo',
    typeText: 'Testo',
    typeImage: 'Immagine',
    colorOptions: [
      { value: 'gris', label: 'Grigio' },
      { value: 'or', label: 'Oro' },
      { value: 'rouge', label: 'Rosso' },
      { value: 'libre', label: 'Personalizzata' },
    ],
    colorField: 'Colore',
    colorFreeField: 'Colore personalizzato',
    policeField: 'Carattere',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Grassetto',
    italicField: 'Corsivo',
    positionField: 'Posizione',
    positionNames: {
      'haut-gauche': 'In alto a sinistra',
      'haut-centre': 'In alto al centro',
      'haut-droite': 'In alto a destra',
      'centre-gauche': 'Al centro a sinistra',
      centre: 'Al centro',
      'centre-droite': 'Al centro a destra',
      'bas-gauche': 'In basso a sinistra',
      'bas-centre': 'In basso al centro',
      'bas-droite': 'In basso a destra',
    },
    positionMosaic: 'Mosaico',
    pagesField: 'Pagine',
    pagesHint: 'Vuoto = tutte le pagine',
    layerField: 'Livello',
    layerOver: 'Sopra il contenuto',
    layerUnder: 'Sotto il contenuto',
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    removeAria: 'Rimuovi',
    textField: 'Testo della filigrana',
    sizeField: 'Dimensione',
    sizeHint: 'Da 12 a 144 punti',
    opacityField: 'Opacità',
    angleField: 'Angolo',
    angleDiagonal: 'Diagonale',
    angleHorizontal: 'Orizzontale',
    angleVertical: 'Verticale',
    angleFree: 'Libero',
    angleCustomField: 'Angolo personalizzato',
    angleCustomHint: 'da -180° a 180°',
    imageChoose: 'Scelga un’immagine',
    imageReplace: 'Sostituisca l’immagine',
    imageHint: 'PNG o JPEG',
    imageRemoveAria: 'Rimuovi immagine',
    imageWidthField: 'Larghezza dell’immagine',
    imageWidthHint: 'Dal 10 al 100 % della larghezza della pagina',
    applyButton: 'Applica la filigrana',
    busyMessage: 'Applicazione della filigrana in corso…',
    errorEncrypted: 'Questo file è protetto da password e non può essere modificato.',
    errorGeneric: 'Impossibile applicare la filigrana. Verifichi che sia un PDF valido.',
    errorImageRead: 'Impossibile leggere questa immagine.',
  },
  en: {
    defaultText: 'CONFIDENTIAL',
    typeField: 'Type',
    typeText: 'Text',
    typeImage: 'Image',
    colorOptions: [
      { value: 'gris', label: 'Gray' },
      { value: 'or', label: 'Gold' },
      { value: 'rouge', label: 'Red' },
      { value: 'libre', label: 'Custom' },
    ],
    colorField: 'Color',
    colorFreeField: 'Custom color',
    policeField: 'Font',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Bold',
    italicField: 'Italic',
    positionField: 'Position',
    positionNames: {
      'haut-gauche': 'Top left',
      'haut-centre': 'Top center',
      'haut-droite': 'Top right',
      'centre-gauche': 'Middle left',
      centre: 'Center',
      'centre-droite': 'Middle right',
      'bas-gauche': 'Bottom left',
      'bas-centre': 'Bottom center',
      'bas-droite': 'Bottom right',
    },
    positionMosaic: 'Tiled',
    pagesField: 'Pages',
    pagesHint: 'Empty = all pages',
    layerField: 'Layer',
    layerOver: 'Over the content',
    layerUnder: 'Under the content',
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    removeAria: 'Remove',
    textField: 'Watermark text',
    sizeField: 'Size',
    sizeHint: '12 to 144 points',
    opacityField: 'Opacity',
    angleField: 'Angle',
    angleDiagonal: 'Diagonal',
    angleHorizontal: 'Horizontal',
    angleVertical: 'Vertical',
    angleFree: 'Custom',
    angleCustomField: 'Custom angle',
    angleCustomHint: '-180° to 180°',
    imageChoose: 'Choose an image',
    imageReplace: 'Replace the image',
    imageHint: 'PNG or JPEG',
    imageRemoveAria: 'Remove the image',
    imageWidthField: 'Image width',
    imageWidthHint: '10 to 100% of the page width',
    applyButton: 'Apply watermark',
    busyMessage: 'Applying watermark…',
    errorEncrypted: 'This file is password-protected and cannot be modified.',
    errorGeneric: 'The watermark could not be applied. Make sure it’s a valid PDF.',
    errorImageRead: 'This image could not be read.',
  },
  es: {
    defaultText: 'CONFIDENCIAL',
    typeField: 'Tipo',
    typeText: 'Texto',
    typeImage: 'Imagen',
    colorOptions: [
      { value: 'gris', label: 'Gris' },
      { value: 'or', label: 'Oro' },
      { value: 'rouge', label: 'Rojo' },
      { value: 'libre', label: 'Personalizado' },
    ],
    colorField: 'Color',
    colorFreeField: 'Color personalizado',
    policeField: 'Fuente',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Negrita',
    italicField: 'Cursiva',
    positionField: 'Posición',
    positionNames: {
      'haut-gauche': 'Arriba a la izquierda',
      'haut-centre': 'Arriba al centro',
      'haut-droite': 'Arriba a la derecha',
      'centre-gauche': 'Centro a la izquierda',
      centre: 'Centro',
      'centre-droite': 'Centro a la derecha',
      'bas-gauche': 'Abajo a la izquierda',
      'bas-centre': 'Abajo al centro',
      'bas-droite': 'Abajo a la derecha',
    },
    positionMosaic: 'Mosaico',
    pagesField: 'Páginas',
    pagesHint: 'Vacío = todas las páginas',
    layerField: 'Capa',
    layerOver: 'Sobre el contenido',
    layerUnder: 'Debajo del contenido',
    dropLabel: 'Suelte su PDF aquí',
    dropLabelReplace: 'Reemplazar el PDF',
    removeAria: 'Quitar',
    textField: 'Texto de la marca de agua',
    sizeField: 'Tamaño',
    sizeHint: 'De 12 a 144 puntos',
    opacityField: 'Opacidad',
    angleField: 'Ángulo',
    angleDiagonal: 'Diagonal',
    angleHorizontal: 'Horizontal',
    angleVertical: 'Vertical',
    angleFree: 'Personalizado',
    angleCustomField: 'Ángulo personalizado',
    angleCustomHint: 'de -180° a 180°',
    imageChoose: 'Elegir una imagen',
    imageReplace: 'Reemplazar la imagen',
    imageHint: 'PNG o JPEG',
    imageRemoveAria: 'Quitar la imagen',
    imageWidthField: 'Anchura de la imagen',
    imageWidthHint: 'Del 10 al 100 % del ancho de la página',
    applyButton: 'Aplicar la marca de agua',
    busyMessage: 'Aplicando la marca de agua…',
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede modificarse.',
    errorGeneric: 'No se pudo aplicar la marca de agua. Compruebe que se trata de un PDF válido.',
    errorImageRead: 'No se pudo leer esta imagen.',
  },
  pt: {
    defaultText: 'CONFIDENCIAL',
    typeField: 'Tipo',
    typeText: 'Texto',
    typeImage: 'Imagem',
    colorOptions: [
      { value: 'gris', label: 'Cinza' },
      { value: 'or', label: 'Dourado' },
      { value: 'rouge', label: 'Vermelho' },
      { value: 'libre', label: 'Personalizada' },
    ],
    colorField: 'Cor',
    colorFreeField: 'Cor personalizada',
    policeField: 'Fonte',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Negrito',
    italicField: 'Itálico',
    positionField: 'Posição',
    positionNames: {
      'haut-gauche': 'Em cima à esquerda',
      'haut-centre': 'Em cima ao centro',
      'haut-droite': 'Em cima à direita',
      'centre-gauche': 'Ao centro à esquerda',
      centre: 'Centro',
      'centre-droite': 'Ao centro à direita',
      'bas-gauche': 'Embaixo à esquerda',
      'bas-centre': 'Embaixo ao centro',
      'bas-droite': 'Embaixo à direita',
    },
    positionMosaic: 'Mosaico',
    pagesField: 'Páginas',
    pagesHint: 'Vazio = todas as páginas',
    layerField: 'Camada',
    layerOver: 'Por cima do conteúdo',
    layerUnder: 'Por baixo do conteúdo',
    dropLabel: 'Arraste o seu PDF para cá',
    dropLabelReplace: 'Substituir o PDF',
    removeAria: 'Remover',
    textField: 'Texto da marca d’água',
    sizeField: 'Tamanho',
    sizeHint: 'De 12 a 144 pontos',
    opacityField: 'Opacidade',
    angleField: 'Ângulo',
    angleDiagonal: 'Diagonal',
    angleHorizontal: 'Horizontal',
    angleVertical: 'Vertical',
    angleFree: 'Personalizado',
    angleCustomField: 'Ângulo personalizado',
    angleCustomHint: '-180° a 180°',
    imageChoose: 'Escolher uma imagem',
    imageReplace: 'Substituir a imagem',
    imageHint: 'PNG ou JPEG',
    imageRemoveAria: 'Remover a imagem',
    imageWidthField: 'Largura da imagem',
    imageWidthHint: 'De 10 a 100 % da largura da página',
    applyButton: 'Aplicar a marca d’água',
    busyMessage: 'Aplicando a marca d’água…',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser modificado.',
    errorGeneric: 'Não foi possível aplicar a marca d’água. Verifique se é um PDF válido.',
    errorImageRead: 'Não foi possível ler esta imagem.',
  },
  hi: {
    defaultText: 'गोपनीय',
    typeField: 'प्रकार',
    typeText: 'टेक्स्ट',
    typeImage: 'इमेज',
    colorOptions: [
      { value: 'gris', label: 'ग्रे' },
      { value: 'or', label: 'सुनहरा' },
      { value: 'rouge', label: 'लाल' },
      { value: 'libre', label: 'कस्टम' },
    ],
    colorField: 'रंग',
    colorFreeField: 'कस्टम रंग',
    policeField: 'फ़ॉन्ट',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'बोल्ड',
    italicField: 'इटैलिक',
    positionField: 'स्थिति',
    positionNames: {
      'haut-gauche': 'ऊपर बाएँ',
      'haut-centre': 'ऊपर बीच में',
      'haut-droite': 'ऊपर दाएँ',
      'centre-gauche': 'बीच में बाएँ',
      centre: 'बीच में',
      'centre-droite': 'बीच में दाएँ',
      'bas-gauche': 'नीचे बाएँ',
      'bas-centre': 'नीचे बीच में',
      'bas-droite': 'नीचे दाएँ',
    },
    positionMosaic: 'टाइल पैटर्न',
    pagesField: 'पृष्ठ',
    pagesHint: 'खाली = सभी पृष्ठ',
    layerField: 'परत',
    layerOver: 'सामग्री के ऊपर',
    layerUnder: 'सामग्री के नीचे',
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    removeAria: 'हटाएँ',
    textField: 'वॉटरमार्क का टेक्स्ट',
    sizeField: 'आकार',
    sizeHint: '12 से 144 पॉइंट',
    opacityField: 'अपारदर्शिता',
    angleField: 'कोण',
    angleDiagonal: 'तिरछा',
    angleHorizontal: 'क्षैतिज',
    angleVertical: 'ऊर्ध्वाधर',
    angleFree: 'मनचाहा',
    angleCustomField: 'कस्टम कोण',
    angleCustomHint: '-180° से 180°',
    imageChoose: 'इमेज चुनें',
    imageReplace: 'इमेज बदलें',
    imageHint: 'PNG या JPEG',
    imageRemoveAria: 'इमेज हटाएँ',
    imageWidthField: 'इमेज की चौड़ाई',
    imageWidthHint: 'पृष्ठ की चौड़ाई का 10 से 100%',
    applyButton: 'वॉटरमार्क लगाएँ',
    busyMessage: 'वॉटरमार्क लग रहा है…',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और बदली नहीं जा सकती।',
    errorGeneric: 'वॉटरमार्क नहीं लगाया जा सका। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorImageRead: 'यह इमेज पढ़ी नहीं जा सकी।',
  },
  ar: {
    defaultText: 'سري',
    typeField: 'النوع',
    typeText: 'نص',
    typeImage: 'صورة',
    colorOptions: [
      { value: 'gris', label: 'رمادي' },
      { value: 'or', label: 'ذهبي' },
      { value: 'rouge', label: 'أحمر' },
      { value: 'libre', label: 'مخصّص' },
    ],
    colorField: 'اللون',
    colorFreeField: 'لون مخصّص',
    policeField: 'الخط',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'غامق',
    italicField: 'مائل',
    positionField: 'الموضع',
    positionNames: {
      'haut-gauche': 'أعلى اليسار',
      'haut-centre': 'أعلى الوسط',
      'haut-droite': 'أعلى اليمين',
      'centre-gauche': 'وسط اليسار',
      centre: 'الوسط',
      'centre-droite': 'وسط اليمين',
      'bas-gauche': 'أسفل اليسار',
      'bas-centre': 'أسفل الوسط',
      'bas-droite': 'أسفل اليمين',
    },
    positionMosaic: 'تبليط',
    pagesField: 'الصفحات',
    pagesHint: 'فارغ = كل الصفحات',
    layerField: 'الطبقة',
    layerOver: 'فوق المحتوى',
    layerUnder: 'تحت المحتوى',
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    removeAria: 'إزالة',
    textField: 'نص العلامة المائية',
    sizeField: 'الحجم',
    sizeHint: 'من 12 إلى 144 نقطة',
    opacityField: 'الشفافية',
    angleField: 'الزاوية',
    angleDiagonal: 'قطري',
    angleHorizontal: 'أفقي',
    angleVertical: 'عمودي',
    angleFree: 'حر',
    angleCustomField: 'زاوية مخصّصة',
    angleCustomHint: 'من -180° إلى 180°',
    imageChoose: 'اختيار صورة',
    imageReplace: 'استبدال الصورة',
    imageHint: 'PNG أو JPEG',
    imageRemoveAria: 'إزالة الصورة',
    imageWidthField: 'عرض الصورة',
    imageWidthHint: 'من 10 إلى 100% من عرض الصفحة',
    applyButton: 'تطبيق العلامة المائية',
    busyMessage: 'جارٍ تطبيق العلامة المائية…',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن تعديله.',
    errorGeneric: 'تعذّر تطبيق العلامة المائية. تأكد من أنه ملف PDF صالح.',
    errorImageRead: 'تعذّرت قراءة هذه الصورة.',
  },
  th: {
    defaultText: 'ข้อมูลลับ',
    typeField: 'ประเภท',
    typeText: 'ข้อความ',
    typeImage: 'รูปภาพ',
    colorOptions: [
      { value: 'gris', label: 'เทา' },
      { value: 'or', label: 'ทอง' },
      { value: 'rouge', label: 'แดง' },
      { value: 'libre', label: 'กำหนดเอง' },
    ],
    colorField: 'สี',
    colorFreeField: 'สีที่กำหนดเอง',
    policeField: 'แบบอักษร',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'ตัวหนา',
    italicField: 'ตัวเอียง',
    positionField: 'ตำแหน่ง',
    positionNames: {
      'haut-gauche': 'ซ้ายบน',
      'haut-centre': 'กึ่งกลางบน',
      'haut-droite': 'ขวาบน',
      'centre-gauche': 'ซ้ายกลาง',
      centre: 'กึ่งกลาง',
      'centre-droite': 'ขวากลาง',
      'bas-gauche': 'ซ้ายล่าง',
      'bas-centre': 'กึ่งกลางล่าง',
      'bas-droite': 'ขวาล่าง',
    },
    positionMosaic: 'เรียงซ้ำ',
    pagesField: 'หน้า',
    pagesHint: 'เว้นว่าง = ทุกหน้า',
    layerField: 'เลเยอร์',
    layerOver: 'เหนือเนื้อหา',
    layerUnder: 'ใต้เนื้อหา',
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    removeAria: 'นำออก',
    textField: 'ข้อความของลายน้ำ',
    sizeField: 'ขนาด',
    sizeHint: '12 ถึง 144 พอยต์',
    opacityField: 'ความทึบ',
    angleField: 'มุม',
    angleDiagonal: 'แนวทแยง',
    angleHorizontal: 'แนวนอน',
    angleVertical: 'แนวตั้ง',
    angleFree: 'อิสระ',
    angleCustomField: 'มุมที่กำหนดเอง',
    angleCustomHint: '-180° ถึง 180°',
    imageChoose: 'เลือกรูปภาพ',
    imageReplace: 'เปลี่ยนรูปภาพ',
    imageHint: 'PNG หรือ JPEG',
    imageRemoveAria: 'นำรูปภาพออก',
    imageWidthField: 'ความกว้างของรูปภาพ',
    imageWidthHint: '10 ถึง 100% ของความกว้างหน้า',
    applyButton: 'ใส่ลายน้ำ',
    busyMessage: 'กำลังใส่ลายน้ำ…',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและแก้ไขไม่ได้',
    errorGeneric: 'ใส่ลายน้ำไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorImageRead: 'อ่านรูปภาพนี้ไม่ได้',
  },
  ja: {
    defaultText: '社外秘',
    typeField: '種類',
    typeText: 'テキスト',
    typeImage: '画像',
    colorOptions: [
      { value: 'gris', label: 'グレー' },
      { value: 'or', label: 'ゴールド' },
      { value: 'rouge', label: '赤' },
      { value: 'libre', label: 'カスタム' },
    ],
    colorField: '色',
    colorFreeField: 'カスタムカラー',
    policeField: 'フォント',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: '太字',
    italicField: '斜体',
    positionField: '位置',
    positionNames: {
      'haut-gauche': '左上',
      'haut-centre': '上中央',
      'haut-droite': '右上',
      'centre-gauche': '中央左',
      centre: '中央',
      'centre-droite': '中央右',
      'bas-gauche': '左下',
      'bas-centre': '下中央',
      'bas-droite': '右下',
    },
    positionMosaic: 'タイル状',
    pagesField: 'ページ',
    pagesHint: '空欄の場合はすべてのページ',
    layerField: 'レイヤー',
    layerOver: 'コンテンツの上',
    layerUnder: 'コンテンツの下',
    dropLabel: 'ここにPDFをドラッグ',
    dropLabelReplace: 'PDFを置き換える',
    removeAria: '削除',
    textField: '透かしのテキスト',
    sizeField: 'サイズ',
    sizeHint: '12〜144ポイント',
    opacityField: '不透明度',
    angleField: '角度',
    angleDiagonal: '斜め',
    angleHorizontal: '水平',
    angleVertical: '垂直',
    angleFree: 'カスタム',
    angleCustomField: 'カスタム角度',
    angleCustomHint: '-180°〜180°',
    imageChoose: '画像を選択',
    imageReplace: '画像を置き換える',
    imageHint: 'PNGまたはJPEG',
    imageRemoveAria: '画像を削除',
    imageWidthField: '画像の幅',
    imageWidthHint: 'ページ幅の10〜100％',
    applyButton: '透かしを適用',
    busyMessage: '透かしを適用しています…',
    errorEncrypted: 'このファイルはパスワードで保護されているため、変更できません。',
    errorGeneric: '透かしを適用できませんでした。有効なPDFかどうかご確認ください。',
    errorImageRead: 'この画像を読み取れませんでした。',
  },
  uk: {
    defaultText: 'КОНФІДЕНЦІЙНО',
    typeField: 'Тип',
    typeText: 'Текст',
    typeImage: 'Зображення',
    colorOptions: [
      { value: 'gris', label: 'Сірий' },
      { value: 'or', label: 'Золотистий' },
      { value: 'rouge', label: 'Червоний' },
      { value: 'libre', label: 'Власний' },
    ],
    colorField: 'Колір',
    colorFreeField: 'Власний колір',
    policeField: 'Шрифт',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Напівжирний',
    italicField: 'Курсив',
    positionField: 'Положення',
    positionNames: {
      'haut-gauche': 'Вгорі ліворуч',
      'haut-centre': 'Вгорі по центру',
      'haut-droite': 'Вгорі праворуч',
      'centre-gauche': 'По центру ліворуч',
      centre: 'Центр',
      'centre-droite': 'По центру праворуч',
      'bas-gauche': 'Внизу ліворуч',
      'bas-centre': 'Внизу по центру',
      'bas-droite': 'Внизу праворуч',
    },
    positionMosaic: 'Мозаїка',
    pagesField: 'Сторінки',
    pagesHint: 'Порожнє поле = усі сторінки',
    layerField: 'Шар',
    layerOver: 'Поверх вмісту',
    layerUnder: 'Під вмістом',
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    removeAria: 'Видалити',
    textField: 'Текст водяного знака',
    sizeField: 'Розмір',
    sizeHint: 'Від 12 до 144 пунктів',
    opacityField: 'Прозорість',
    angleField: 'Кут',
    angleDiagonal: 'По діагоналі',
    angleHorizontal: 'Горизонтально',
    angleVertical: 'Вертикально',
    angleFree: 'Власний',
    angleCustomField: 'Власний кут',
    angleCustomHint: 'від -180° до 180°',
    imageChoose: 'Вибрати зображення',
    imageReplace: 'Замінити зображення',
    imageHint: 'PNG або JPEG',
    imageRemoveAria: 'Видалити зображення',
    imageWidthField: 'Ширина зображення',
    imageWidthHint: 'Від 10 до 100 % ширини сторінки',
    applyButton: 'Застосувати водяний знак',
    busyMessage: 'Застосування водяного знака…',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна змінити.',
    errorGeneric: 'Не вдалося застосувати водяний знак. Перевірте, чи це дійсний PDF.',
    errorImageRead: 'Не вдалося прочитати це зображення.',
  },
  ko: {
    defaultText: '대외비',
    typeField: '유형',
    typeText: '텍스트',
    typeImage: '이미지',
    colorOptions: [
      { value: 'gris', label: '회색' },
      { value: 'or', label: '금색' },
      { value: 'rouge', label: '빨강' },
      { value: 'libre', label: '사용자 지정' },
    ],
    colorField: '색상',
    colorFreeField: '사용자 지정 색상',
    policeField: '글꼴',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: '굵게',
    italicField: '기울임',
    positionField: '위치',
    positionNames: {
      'haut-gauche': '왼쪽 위',
      'haut-centre': '가운데 위',
      'haut-droite': '오른쪽 위',
      'centre-gauche': '왼쪽 가운데',
      centre: '가운데',
      'centre-droite': '오른쪽 가운데',
      'bas-gauche': '왼쪽 아래',
      'bas-centre': '가운데 아래',
      'bas-droite': '오른쪽 아래',
    },
    positionMosaic: '타일 배열',
    pagesField: '페이지',
    pagesHint: '비워 두면 모든 페이지',
    layerField: '레이어',
    layerOver: '콘텐츠 위',
    layerUnder: '콘텐츠 아래',
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    removeAria: '제거',
    textField: '워터마크 텍스트',
    sizeField: '크기',
    sizeHint: '12~144포인트',
    opacityField: '불투명도',
    angleField: '각도',
    angleDiagonal: '대각선',
    angleHorizontal: '가로',
    angleVertical: '세로',
    angleFree: '사용자 지정',
    angleCustomField: '사용자 지정 각도',
    angleCustomHint: '-180°~180°',
    imageChoose: '이미지 선택',
    imageReplace: '이미지 바꾸기',
    imageHint: 'PNG 또는 JPEG',
    imageRemoveAria: '이미지 제거',
    imageWidthField: '이미지 너비',
    imageWidthHint: '페이지 너비의 10~100 %',
    applyButton: '워터마크 적용',
    busyMessage: '워터마크를 적용하는 중…',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 수정할 수 없습니다.',
    errorGeneric: '워터마크를 적용할 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorImageRead: '이 이미지를 읽을 수 없습니다.',
  },
  ru: {
    defaultText: 'КОНФИДЕНЦИАЛЬНО',
    typeField: 'Тип',
    typeText: 'Текст',
    typeImage: 'Изображение',
    colorOptions: [
      { value: 'gris', label: 'Серый' },
      { value: 'or', label: 'Золотой' },
      { value: 'rouge', label: 'Красный' },
      { value: 'libre', label: 'Свой цвет' },
    ],
    colorField: 'Цвет',
    colorFreeField: 'Свой цвет',
    policeField: 'Шрифт',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Полужирный',
    italicField: 'Курсив',
    positionField: 'Положение',
    positionNames: {
      'haut-gauche': 'Вверху слева',
      'haut-centre': 'Вверху по центру',
      'haut-droite': 'Вверху справа',
      'centre-gauche': 'По центру слева',
      centre: 'По центру',
      'centre-droite': 'По центру справа',
      'bas-gauche': 'Внизу слева',
      'bas-centre': 'Внизу по центру',
      'bas-droite': 'Внизу справа',
    },
    positionMosaic: 'Мозаика',
    pagesField: 'Страницы',
    pagesHint: 'Пусто = все страницы',
    layerField: 'Слой',
    layerOver: 'Поверх содержимого',
    layerUnder: 'Под содержимым',
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    removeAria: 'Убрать',
    textField: 'Текст водяного знака',
    sizeField: 'Размер',
    sizeHint: 'От 12 до 144 пунктов',
    opacityField: 'Непрозрачность',
    angleField: 'Угол',
    angleDiagonal: 'По диагонали',
    angleHorizontal: 'По горизонтали',
    angleVertical: 'По вертикали',
    angleFree: 'Произвольный',
    angleCustomField: 'Свой угол',
    angleCustomHint: 'От -180° до 180°',
    imageChoose: 'Выбрать изображение',
    imageReplace: 'Заменить изображение',
    imageHint: 'PNG или JPEG',
    imageRemoveAria: 'Убрать изображение',
    imageWidthField: 'Ширина изображения',
    imageWidthHint: 'От 10 до 100 % ширины страницы',
    applyButton: 'Нанести водяной знак',
    busyMessage: 'Нанесение водяного знака…',
    errorEncrypted: 'Этот файл защищён паролем и не может быть изменён.',
    errorGeneric: 'Не удалось нанести водяной знак. Убедитесь, что это действительно исправный PDF.',
    errorImageRead: 'Не удалось прочитать это изображение.',
  },
  zh: {
    defaultText: '机密',
    typeField: '类型',
    typeText: '文字',
    typeImage: '图片',
    colorOptions: [
      { value: 'gris', label: '灰色' },
      { value: 'or', label: '金色' },
      { value: 'rouge', label: '红色' },
      { value: 'libre', label: '自定义' },
    ],
    colorField: '颜色',
    colorFreeField: '自定义颜色',
    policeField: '字体',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: '粗体',
    italicField: '斜体',
    positionField: '位置',
    positionNames: {
      'haut-gauche': '左上',
      'haut-centre': '顶部居中',
      'haut-droite': '右上',
      'centre-gauche': '左侧居中',
      centre: '居中',
      'centre-droite': '右侧居中',
      'bas-gauche': '左下',
      'bas-centre': '底部居中',
      'bas-droite': '右下',
    },
    positionMosaic: '平铺',
    pagesField: '页面',
    pagesHint: '留空表示所有页面',
    layerField: '图层',
    layerOver: '在内容上方',
    layerUnder: '在内容下方',
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    removeAria: '移除',
    textField: '水印文字',
    sizeField: '大小',
    sizeHint: '12 至 144 磅',
    opacityField: '不透明度',
    angleField: '角度',
    angleDiagonal: '对角线',
    angleHorizontal: '水平',
    angleVertical: '垂直',
    angleFree: '自由',
    angleCustomField: '自定义角度',
    angleCustomHint: '-180° 至 180°',
    imageChoose: '选择图片',
    imageReplace: '更换图片',
    imageHint: 'PNG 或 JPEG',
    imageRemoveAria: '移除图片',
    imageWidthField: '图片宽度',
    imageWidthHint: '占页面宽度的 10% 至 100%',
    applyButton: '添加水印',
    busyMessage: '正在添加水印…',
    errorEncrypted: '此文件受密码保护，无法修改。',
    errorGeneric: '无法添加水印。请确认它是有效的 PDF。',
    errorImageRead: '无法读取这张图片。',
  },
  pl: {
    defaultText: 'POUFNE',
    typeField: 'Typ',
    typeText: 'Tekst',
    typeImage: 'Obraz',
    colorOptions: [
      { value: 'gris', label: 'Szary' },
      { value: 'or', label: 'Złoty' },
      { value: 'rouge', label: 'Czerwony' },
      { value: 'libre', label: 'Niestandardowy' },
    ],
    colorField: 'Kolor',
    colorFreeField: 'Kolor niestandardowy',
    policeField: 'Czcionka',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Pogrubienie',
    italicField: 'Kursywa',
    positionField: 'Pozycja',
    positionNames: {
      'haut-gauche': 'U góry po lewej',
      'haut-centre': 'U góry na środku',
      'haut-droite': 'U góry po prawej',
      'centre-gauche': 'Na środku po lewej',
      centre: 'Na środku',
      'centre-droite': 'Na środku po prawej',
      'bas-gauche': 'Na dole po lewej',
      'bas-centre': 'Na dole na środku',
      'bas-droite': 'Na dole po prawej',
    },
    positionMosaic: 'Mozaika',
    pagesField: 'Strony',
    pagesHint: 'Puste = wszystkie strony',
    layerField: 'Warstwa',
    layerOver: 'Na wierzchu treści',
    layerUnder: 'Pod treścią',
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    removeAria: 'Usuń',
    textField: 'Tekst znaku wodnego',
    sizeField: 'Rozmiar',
    sizeHint: 'Od 12 do 144 punktów',
    opacityField: 'Przezroczystość',
    angleField: 'Kąt',
    angleDiagonal: 'Przekątna',
    angleHorizontal: 'Pozioma',
    angleVertical: 'Pionowa',
    angleFree: 'Niestandardowy',
    angleCustomField: 'Niestandardowy kąt',
    angleCustomHint: '-180° do 180°',
    imageChoose: 'Wybierz obraz',
    imageReplace: 'Zastąp obraz',
    imageHint: 'PNG lub JPEG',
    imageRemoveAria: 'Usuń obraz',
    imageWidthField: 'Szerokość obrazu',
    imageWidthHint: 'Od 10 do 100% szerokości strony',
    applyButton: 'Zastosuj znak wodny',
    busyMessage: 'Stosowanie znaku wodnego…',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go zmienić.',
    errorGeneric: 'Nie udało się zastosować znaku wodnego. Sprawdź, czy to prawidłowy plik PDF.',
    errorImageRead: 'Nie udało się odczytać tego obrazu.',
  },
  tr: {
    defaultText: 'GİZLİ',
    typeField: 'Tür',
    typeText: 'Metin',
    typeImage: 'Görsel',
    colorOptions: [
      { value: 'gris', label: 'Gri' },
      { value: 'or', label: 'Altın' },
      { value: 'rouge', label: 'Kırmızı' },
      { value: 'libre', label: 'Özel' },
    ],
    colorField: 'Renk',
    colorFreeField: 'Özel renk',
    policeField: 'Yazı tipi',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Kalın',
    italicField: 'İtalik',
    positionField: 'Konum',
    positionNames: {
      'haut-gauche': 'Üstte solda',
      'haut-centre': 'Üstte ortada',
      'haut-droite': 'Üstte sağda',
      'centre-gauche': 'Ortada solda',
      centre: 'Ortada',
      'centre-droite': 'Ortada sağda',
      'bas-gauche': 'Altta solda',
      'bas-centre': 'Altta ortada',
      'bas-droite': 'Altta sağda',
    },
    positionMosaic: 'Mozaik',
    pagesField: 'Sayfalar',
    pagesHint: 'Boş = tüm sayfalar',
    layerField: 'Katman',
    layerOver: 'İçeriğin üstünde',
    layerUnder: 'İçeriğin altında',
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropLabelReplace: 'PDF’i değiştir',
    removeAria: 'Kaldır',
    textField: 'Filigran metni',
    sizeField: 'Boyut',
    sizeHint: '12 ile 144 punto arasında',
    opacityField: 'Opaklık',
    angleField: 'Açı',
    angleDiagonal: 'Çapraz',
    angleHorizontal: 'Yatay',
    angleVertical: 'Dikey',
    angleFree: 'Özel',
    angleCustomField: 'Özel açı',
    angleCustomHint: '-180° ile 180° arası',
    imageChoose: 'Bir görsel seç',
    imageReplace: 'Görseli değiştir',
    imageHint: 'PNG veya JPEG',
    imageRemoveAria: 'Görseli kaldır',
    imageWidthField: 'Görsel genişliği',
    imageWidthHint: 'Sayfa genişliğinin %10 ile %100’ü arasında',
    applyButton: 'Filigranı uygula',
    busyMessage: 'Filigran uygulanıyor…',
    errorEncrypted: 'Bu dosya parola korumalı ve değiştirilemiyor.',
    errorGeneric: 'Filigran uygulanamadı. Geçerli bir PDF olduğundan emin olun.',
    errorImageRead: 'Bu görsel okunamadı.',
  },
  id: {
    defaultText: 'RAHASIA',
    typeField: 'Jenis',
    typeText: 'Teks',
    typeImage: 'Gambar',
    colorOptions: [
      { value: 'gris', label: 'Abu-abu' },
      { value: 'or', label: 'Emas' },
      { value: 'rouge', label: 'Merah' },
      { value: 'libre', label: 'Kustom' },
    ],
    colorField: 'Warna',
    colorFreeField: 'Warna kustom',
    policeField: 'Font',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Tebal',
    italicField: 'Miring',
    positionField: 'Posisi',
    positionNames: {
      'haut-gauche': 'Kiri atas',
      'haut-centre': 'Tengah atas',
      'haut-droite': 'Kanan atas',
      'centre-gauche': 'Kiri tengah',
      centre: 'Tengah',
      'centre-droite': 'Kanan tengah',
      'bas-gauche': 'Kiri bawah',
      'bas-centre': 'Tengah bawah',
      'bas-droite': 'Kanan bawah',
    },
    positionMosaic: 'Mosaik',
    pagesField: 'Halaman',
    pagesHint: 'Kosong = semua halaman',
    layerField: 'Lapisan',
    layerOver: 'Di atas isi',
    layerUnder: 'Di bawah isi',
    dropLabel: 'Seret PDF Anda ke sini',
    dropLabelReplace: 'Ganti PDF',
    removeAria: 'Hapus',
    textField: 'Teks tanda air',
    sizeField: 'Ukuran',
    sizeHint: 'Dari 12 hingga 144 poin',
    opacityField: 'Opasitas',
    angleField: 'Sudut',
    angleDiagonal: 'Diagonal',
    angleHorizontal: 'Horizontal',
    angleVertical: 'Vertikal',
    angleFree: 'Kustom',
    angleCustomField: 'Sudut kustom',
    angleCustomHint: '-180° hingga 180°',
    imageChoose: 'Pilih gambar',
    imageReplace: 'Ganti gambar',
    imageHint: 'PNG atau JPEG',
    imageRemoveAria: 'Hapus gambar',
    imageWidthField: 'Lebar gambar',
    imageWidthHint: 'Dari 10 hingga 100 % lebar halaman',
    applyButton: 'Terapkan tanda air',
    busyMessage: 'Menerapkan tanda air…',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat diubah.',
    errorGeneric: 'Tanda air tidak dapat diterapkan. Periksa apakah berkas ini PDF yang valid.',
    errorImageRead: 'Gambar ini tidak dapat dibaca.',
  },
  nl: {
    defaultText: 'VERTROUWELIJK',
    typeField: 'Type',
    typeText: 'Tekst',
    typeImage: 'Afbeelding',
    colorOptions: [
      { value: 'gris', label: 'Grijs' },
      { value: 'or', label: 'Goud' },
      { value: 'rouge', label: 'Rood' },
      { value: 'libre', label: 'Aangepast' },
    ],
    colorField: 'Kleur',
    colorFreeField: 'Aangepaste kleur',
    policeField: 'Lettertype',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Vet',
    italicField: 'Cursief',
    positionField: 'Positie',
    positionNames: {
      'haut-gauche': 'Linksboven',
      'haut-centre': 'Boven midden',
      'haut-droite': 'Rechtsboven',
      'centre-gauche': 'Midden links',
      centre: 'Midden',
      'centre-droite': 'Midden rechts',
      'bas-gauche': 'Linksonder',
      'bas-centre': 'Onder midden',
      'bas-droite': 'Rechtsonder',
    },
    positionMosaic: 'Mozaïek',
    pagesField: 'Pagina’s',
    pagesHint: 'Leeg = alle pagina’s',
    layerField: 'Laag',
    layerOver: 'Boven de inhoud',
    layerUnder: 'Onder de inhoud',
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    removeAria: 'Verwijderen',
    textField: 'Tekst van het watermerk',
    sizeField: 'Grootte',
    sizeHint: '12 tot 144 punten',
    opacityField: 'Dekking',
    angleField: 'Hoek',
    angleDiagonal: 'Diagonaal',
    angleHorizontal: 'Horizontaal',
    angleVertical: 'Verticaal',
    angleFree: 'Aangepast',
    angleCustomField: 'Aangepaste hoek',
    angleCustomHint: '-180° tot 180°',
    imageChoose: 'Een afbeelding kiezen',
    imageReplace: 'Afbeelding vervangen',
    imageHint: 'PNG of JPEG',
    imageRemoveAria: 'Afbeelding verwijderen',
    imageWidthField: 'Breedte van de afbeelding',
    imageWidthHint: '10 tot 100% van de paginabreedte',
    applyButton: 'Watermerk toepassen',
    busyMessage: 'Watermerk wordt toegepast…',
    errorEncrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden gewijzigd.',
    errorGeneric: 'Het watermerk kan niet worden toegepast. Controleer of het een geldige PDF is.',
    errorImageRead: 'Deze afbeelding kan niet worden gelezen.',
  },
  vi: {
    defaultText: 'BẢO MẬT',
    typeField: 'Loại',
    typeText: 'Văn bản',
    typeImage: 'Hình ảnh',
    colorOptions: [
      { value: 'gris', label: 'Xám' },
      { value: 'or', label: 'Vàng' },
      { value: 'rouge', label: 'Đỏ' },
      { value: 'libre', label: 'Tùy chỉnh' },
    ],
    colorField: 'Màu sắc',
    colorFreeField: 'Màu tùy chỉnh',
    policeField: 'Phông chữ',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    boldField: 'Đậm',
    italicField: 'Nghiêng',
    positionField: 'Vị trí',
    positionNames: {
      'haut-gauche': 'Trên, trái',
      'haut-centre': 'Trên, giữa',
      'haut-droite': 'Trên, phải',
      'centre-gauche': 'Giữa, trái',
      centre: 'Giữa',
      'centre-droite': 'Giữa, phải',
      'bas-gauche': 'Dưới, trái',
      'bas-centre': 'Dưới, giữa',
      'bas-droite': 'Dưới, phải',
    },
    positionMosaic: 'Lát gạch',
    pagesField: 'Trang',
    pagesHint: 'Để trống = tất cả các trang',
    layerField: 'Lớp',
    layerOver: 'Ở trên nội dung',
    layerUnder: 'Ở dưới nội dung',
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    removeAria: 'Xóa',
    textField: 'Văn bản của hình mờ',
    sizeField: 'Cỡ chữ',
    sizeHint: 'Từ 12 đến 144 điểm',
    opacityField: 'Độ mờ',
    angleField: 'Góc nghiêng',
    angleDiagonal: 'Chéo',
    angleHorizontal: 'Ngang',
    angleVertical: 'Dọc',
    angleFree: 'Tùy chỉnh',
    angleCustomField: 'Góc tùy chỉnh',
    angleCustomHint: '-180° đến 180°',
    imageChoose: 'Chọn một hình ảnh',
    imageReplace: 'Thay thế hình ảnh',
    imageHint: 'PNG hoặc JPEG',
    imageRemoveAria: 'Xóa hình ảnh',
    imageWidthField: 'Chiều rộng của hình ảnh',
    imageWidthHint: 'Từ 10 đến 100 % chiều rộng trang',
    applyButton: 'Áp dụng hình mờ',
    busyMessage: 'Đang áp dụng hình mờ…',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể chỉnh sửa.',
    errorGeneric: 'Không thể áp dụng hình mờ. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorImageRead: 'Không thể đọc hình ảnh này.',
  },
}

/**
 * Grille 3×3 de position + bouton « Mosaïque ». Composant local (pas dans
 * tool-ui.tsx, hors de mon lot) : neuf boutons représentant la page en
 * miniature, chacun avec un point à l'emplacement choisi.
 */
function SelecteurPosition({
  value,
  onChange,
  labels,
  mosaicLabel,
}: {
  value: Position
  onChange: (p: Position) => void
  labels: Record<PositionGrille, string>
  mosaicLabel: string
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        role="group"
        aria-label={mosaicLabel}
        className="grid aspect-square w-28 grid-cols-3 grid-rows-3 gap-1 rounded-xl border border-ink-900/15 bg-white p-1.5"
      >
        {GRILLE_POSITIONS.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={value === p}
            aria-label={labels[p]}
            title={labels[p]}
            onClick={() => onChange(p)}
            className={`flex cursor-pointer items-center justify-center rounded-md transition ${
              value === p ? 'bg-ink-900 text-gold-300' : 'text-ink-400 hover:bg-vellum-100'
            }`}
          >
            <span className="size-1.5 rounded-full bg-current" aria-hidden />
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-pressed={value === 'mosaique'}
        onClick={() => onChange('mosaique')}
        className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
          value === 'mosaique'
            ? 'bg-ink-900 text-vellum-50'
            : 'border border-ink-900/15 text-ink-500 hover:text-ink-900'
        }`}
      >
        {mosaicLabel}
      </button>
    </div>
  )
}

export default function WatermarkPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [filename, setFilename] = useState('')
  const [progress, setProgress] = useState('')
  const [avertissementPolice, setAvertissementPolice] = useState('')

  const [type, setType] = useState<TypeFiligrane>('texte')
  const [text, setText] = useState(t.defaultText)
  const [size, setSize] = useState(56)
  const [opacity, setOpacity] = useState(18)
  const [angleMode, setAngleMode] = useState<ModeAngle>('diagonale')
  const [angleLibre, setAngleLibre] = useState(0)
  const [color, setColor] = useState<CouleurKey>('gris')
  const [colorLibre, setColorLibre] = useState('#8a8a8a')
  const [police, setPolice] = useState<PoliceKey>('Helvetica')
  const [gras, setGras] = useState(false)
  const [italique, setItalique] = useState(false)
  const [position, setPosition] = useState<Position>('centre')
  const [pagesTexte, setPagesTexte] = useState('')
  const [calque, setCalque] = useState<Calque>('dessus')

  // Filigrane image : la donnée est lue une seule fois en URL de données
  // (comme dans EditPdf), ce qui sert à la fois d'aperçu <img> et de source
  // pour embedPng/embedJpg — pdf-lib accepte directement une URL de données.
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null)
  const [imageName, setImageName] = useState('')
  const [imageLargeurPct, setImageLargeurPct] = useState(40)
  const imageInputRef = useRef<HTMLInputElement | null>(null)

  const besoinsPolices = useBesoinsPolicesTexte(type === 'texte' ? text : '')

  const addFiles = (files: File[]) => {
    if (files.length === 0) return
    setFile(files[0])
    setState('ready')
  }

  const reset = () => {
    setFile(null)
    setResult(null)
    setError('')
    setState('idle')
  }

  const onImageFileChosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (!picked) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      if (typeof dataUrl !== 'string') return
      const img = new Image()
      img.onload = () => {
        setImageDataUrl(dataUrl)
        setImageName(picked.name)
      }
      img.onerror = () => setError(t.errorImageRead)
      img.src = dataUrl
    }
    reader.onerror = () => setError(t.errorImageRead)
    reader.readAsDataURL(picked)
  }

  const apply = async () => {
    if (!file) return
    if (type === 'image' && !imageDataUrl) return
    setState('working')
    setError('')
    setProgress(t.busyMessage)
    setAvertissementPolice('')
    try {
      const { rgb, degrees, StandardFonts, PDFArray } = await chargerPdfLib()
      const colorTuples: Record<'gris' | 'or' | 'rouge', [number, number, number]> = {
        gris: [0.45, 0.43, 0.4],
        or: [0.69, 0.55, 0.31],
        rouge: [0.72, 0.18, 0.15],
      }
      const colorTuple = color === 'libre' ? hexVersRgb01(colorLibre) : colorTuples[color]
      const colorValue = rgb(...colorTuple)

      const doc = await loadPdf(await readFileBytes(file))
      const pages = doc.getPages()
      const total = pages.length
      const indices = pagesTexte.trim() ? new Set(parsePageRanges(pagesTexte, total)) : null

      const opacityValue = Math.min(1, Math.max(0.05, opacity / 100))
      const angleVisible =
        angleMode === 'diagonale' ? -45 : angleMode === 'horizontal' ? 0 : angleMode === 'vertical' ? 90 : angleLibre
      const label = text.trim() || t.defaultText

      // Police + graisse : un seul embed, réutilisé sur toutes les pages —
      // seulement pour un texte que WinAnsi sait écrire (français, allemand,
      // italien, anglais, espagnol, portugais). Sinon, moteur multi-écriture
      // (polonais, grec, russe, arabe, hébreu, chinois, japonais, coréen…),
      // voir lib/filigrane.ts.
      let texteFont: Awaited<ReturnType<typeof doc.embedFont>> | null = null
      let moteur: MoteurMultiScript | null = null
      if (type === 'texte') {
        if (estWinAnsi(label)) {
          // Les quatre graisses/styles standard de chaque police PostScript de
          // base, combinables (Gras + Italique = Bold+Oblique/BoldItalic).
          const polices: Record<PoliceKey, { normal: string; gras: string; italique: string; grasItalique: string }> = {
            Helvetica: {
              normal: StandardFonts.Helvetica,
              gras: StandardFonts.HelveticaBold,
              italique: StandardFonts.HelveticaOblique,
              grasItalique: StandardFonts.HelveticaBoldOblique,
            },
            Times: {
              normal: StandardFonts.TimesRoman,
              gras: StandardFonts.TimesRomanBold,
              italique: StandardFonts.TimesRomanItalic,
              grasItalique: StandardFonts.TimesRomanBoldItalic,
            },
            Courier: {
              normal: StandardFonts.Courier,
              gras: StandardFonts.CourierBold,
              italique: StandardFonts.CourierOblique,
              grasItalique: StandardFonts.CourierBoldOblique,
            },
          }
          const style = gras && italique ? 'grasItalique' : gras ? 'gras' : italique ? 'italique' : 'normal'
          texteFont = await doc.embedFont(polices[police][style])
        } else {
          moteur = await preparerMultiScript(
            doc,
            label,
            { taille: size, couleur: { r: colorTuple[0], g: colorTuple[1], b: colorTuple[2] }, famille: familleDe(police), gras, italique },
            { onPolice: (v, recus, tot) => setProgress(recus >= tot ? t.busyMessage : messageTelechargementPolice(lang, v, recus, tot)) },
          )
        }
      }

      // Image : un seul embed aussi, réutilisée sur toutes les pages.
      let image: Awaited<ReturnType<typeof doc.embedPng>> | null = null
      let ratioImage = 1
      if (type === 'image' && imageDataUrl) {
        image = imageDataUrl.startsWith('data:image/png')
          ? await doc.embedPng(imageDataUrl)
          : await doc.embedJpg(imageDataUrl)
        ratioImage = image.width / image.height
      }

      for (let i = 0; i < total; i++) {
        if (indices && !indices.has(i)) continue
        const page = pages[i]
        const { largeur, hauteur, rotation } = dimensionsVisibles(page)

        const boiteW =
          type === 'texte'
            ? (texteFont ? texteFont.widthOfTextAtSize(label, size) : moteur!.largeurTexte(label))
            : (imageLargeurPct / 100) * largeur
        const boiteH = type === 'texte' ? size : boiteW / ratioImage

        // Dessine une occurrence du filigrane dont le point (xVisible, yVisible)
        // — bas-gauche de la boîte, avant rotation — est exprimé dans le repère
        // visible (tel qu'affiché par le lecteur, /Rotate compris).
        const dessinerA = (xVisible: number, yVisible: number) => {
          const raw = versRepereBrut(xVisible, yVisible, page.getWidth(), page.getHeight(), rotation)
          if (type === 'texte' && texteFont) {
            page.drawText(label, {
              x: raw.x,
              y: raw.y,
              size,
              font: texteFont,
              color: colorValue,
              opacity: opacityValue,
              rotate: degrees(angleBrut(angleVisible, rotation)),
            })
          } else if (type === 'texte' && moteur) {
            moteur.dessinerTexte(page, rgb, label, raw.x, raw.y, {
              rotation: angleBrut(angleVisible, rotation),
              opacite: opacityValue,
            })
          } else if (image) {
            page.drawImage(image, {
              x: raw.x,
              y: raw.y,
              width: boiteW,
              height: boiteH,
              opacity: opacityValue,
              rotate: degrees(angleBrut(angleVisible, rotation)),
            })
          }
        }

        if (position === 'mosaique') {
          const pasX = type === 'texte' ? Math.max(boiteW, size) * 2.2 : boiteW * 1.7
          const pasY = type === 'texte' ? size * 5 : boiteH * 2.4
          for (const tuile of tuilesMosaique(largeur, hauteur, pasX, pasY)) {
            dessinerA(tuile.x - boiteW / 2, tuile.y - boiteH / 2)
          }
        } else {
          const ancre = ancreGrille(position, largeur, hauteur, boiteW, boiteH, MARGE_FILIGRANE)
          dessinerA(ancre.x, ancre.y)
        }

        if (calque === 'dessous') passerSousLeContenu(page, PDFArray)
      }

      if (moteur && moteur.remplaces > 0) setAvertissementPolice(await messageCaracteresRemplaces(lang))

      setResult(await savePdf(doc))
      setFilename(`filigrane-${baseName(file.name)}.pdf`)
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
        <BusyPanel message={progress || t.busyMessage} />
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
          extra={avertissementPolice ? <p className="max-w-md text-xs text-vellum-300">{avertissementPolice}</p> : undefined}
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
            <button
              onClick={reset}
              aria-label={t.removeAria}
              className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        )}

        {file && (
          <div className="flex flex-col">
            <OptionRow label={t.typeField}>
              <SegmentedControl
                value={type}
                onChange={setType}
                options={[
                  { value: 'texte', label: t.typeText },
                  { value: 'image', label: t.typeImage },
                ]}
              />
            </OptionRow>

            {type === 'texte' && (
              <OptionRow label={t.textField}>
                <TextField value={text} onChange={(e) => setText(e.target.value)} className="w-56" />
              </OptionRow>
            )}

            {type === 'texte' && <AnnoncePolices besoins={besoinsPolices} lang={lang} />}

            {type === 'texte' && (
              <OptionRow label={t.sizeField} hint={t.sizeHint}>
                <NumberField
                  min={12}
                  max={144}
                  value={size}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setSize(Number.isFinite(n) ? Math.min(144, Math.max(12, n)) : 12)
                  }}
                />
              </OptionRow>
            )}

            {type === 'image' && (
              <OptionRow label={t.imageChoose} hint={t.imageHint}>
                <div className="flex flex-wrap items-center gap-3">
                  {imageDataUrl && (
                    <img
                      src={imageDataUrl}
                      alt=""
                      className="h-10 w-14 shrink-0 rounded border border-ink-900/10 object-contain"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink-900/15 px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-gold-400/60 hover:text-ink-900"
                  >
                    <ImagePlus className="size-4" />
                    {imageDataUrl ? t.imageReplace : t.imageChoose}
                  </button>
                  {imageDataUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageDataUrl(null)
                        setImageName('')
                      }}
                      aria-label={t.imageRemoveAria}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              </OptionRow>
            )}
            {type === 'image' && imageDataUrl && (
              <p className="-mt-2 pb-2 text-right text-xs text-ink-500">{imageName}</p>
            )}

            {type === 'image' && (
              <OptionRow label={t.imageWidthField} hint={t.imageWidthHint}>
                <NumberField
                  min={10}
                  max={100}
                  value={imageLargeurPct}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setImageLargeurPct(Number.isFinite(n) ? Math.min(100, Math.max(10, n)) : 40)
                  }}
                />
              </OptionRow>
            )}

            <OptionRow label={t.opacityField} hint={`${opacity}%`}>
              <input
                type="range"
                min={5}
                max={100}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-48 accent-gold-400"
              />
            </OptionRow>

            <OptionRow label={t.angleField}>
              <SelectField
                options={[
                  { value: 'diagonale', label: t.angleDiagonal },
                  { value: 'horizontal', label: t.angleHorizontal },
                  { value: 'vertical', label: t.angleVertical },
                  { value: 'libre', label: t.angleFree },
                ]}
                value={angleMode}
                onChange={(e) => setAngleMode(e.target.value as ModeAngle)}
              />
            </OptionRow>

            {angleMode === 'libre' && (
              <OptionRow label={t.angleCustomField} hint={t.angleCustomHint}>
                <NumberField
                  min={-180}
                  max={180}
                  value={angleLibre}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setAngleLibre(Number.isFinite(n) ? Math.min(180, Math.max(-180, n)) : 0)
                  }}
                />
              </OptionRow>
            )}

            {type === 'texte' && (
              <OptionRow label={t.policeField}>
                <SelectField
                  options={t.policeOptions}
                  value={police}
                  onChange={(e) => setPolice(e.target.value as PoliceKey)}
                />
              </OptionRow>
            )}

            {type === 'texte' && (
              <OptionRow label={t.boldField}>
                <input
                  type="checkbox"
                  checked={gras}
                  onChange={(e) => setGras(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            )}

            {type === 'texte' && (
              <OptionRow label={t.italicField}>
                <input
                  type="checkbox"
                  checked={italique}
                  onChange={(e) => setItalique(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            )}

            {type === 'texte' && (
              <OptionRow label={t.colorField}>
                <SelectField
                  options={t.colorOptions}
                  value={color}
                  onChange={(e) => setColor(e.target.value as CouleurKey)}
                />
              </OptionRow>
            )}

            {type === 'texte' && color === 'libre' && (
              <OptionRow label={t.colorFreeField}>
                <input
                  type="color"
                  value={colorLibre}
                  onChange={(e) => setColorLibre(e.target.value)}
                  className="h-9 w-16 cursor-pointer rounded border border-ink-900/15"
                />
              </OptionRow>
            )}

            <OptionRow label={t.positionField}>
              <SelecteurPosition
                value={position}
                onChange={setPosition}
                labels={t.positionNames}
                mosaicLabel={t.positionMosaic}
              />
            </OptionRow>

            <OptionRow label={t.pagesField} hint={t.pagesHint}>
              <TextField
                value={pagesTexte}
                onChange={(e) => setPagesTexte(e.target.value)}
                placeholder="1, 3, 5-8"
                className="w-40"
              />
            </OptionRow>

            <OptionRow label={t.layerField}>
              {/* SelectField et non SegmentedControl : « Par-dessus le contenu »
                  et ses équivalents (DE/IT/PT) sont trop longs pour deux
                  pastilles côte à côte sur un écran de 375 px. */}
              <SelectField
                options={[
                  { value: 'dessus', label: t.layerOver },
                  { value: 'dessous', label: t.layerUnder },
                ]}
                value={calque}
                onChange={(e) => setCalque(e.target.value as Calque)}
              />
            </OptionRow>
          </div>
        )}

        {file && (
          <Button
            onClick={apply}
            disabled={type === 'image' && !imageDataUrl}
            className="bouton-final self-center"
          >
            {t.applyButton}
          </Button>
        )}

        <input
          ref={imageInputRef}
          type="file"
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={onImageFileChosen}
        />
      </div>
    </ToolShell>
  )
}
