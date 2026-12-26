import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { PDFDocument, PDFImage } from 'pdf-lib'
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, formatBytes, readFileBytes, savePdf } from '../../lib/pdf'
import { chargerJszip, chargerPdfLib } from '../../lib/bibliotheques'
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

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('images-vers-pdf')!

const A4_WIDTH = 595.28
const A4_HEIGHT = 841.89
/** Marge historique de la mise en page « A4 portrait », conservée comme valeur
 * par défaut tant que le réglage « Marge » n'a pas été touché. */
const MARGIN = 36
/** 1 mm en points (72 pt/pouce ÷ 25.4 mm/pouce). */
const MM_EN_PT = 72 / 25.4

type Format = 'fit' | 'a4' | 'letter' | 'a3' | 'a5' | 'a6' | 'personnalise'
type Orientation = 'auto' | 'portrait' | 'paysage'
type Margin = 'defaut' | 'aucune' | 'petite' | 'grande'

/** Tailles standard en points, portrait (largeur < hauteur). « personnalise »
 * n'y figure pas : ses dimensions viennent des champs largeur/hauteur (mm). */
const TAILLE_FORMAT: Record<Exclude<Format, 'fit' | 'personnalise'>, { width: number; height: number }> = {
  a4: { width: A4_WIDTH, height: A4_HEIGHT },
  letter: { width: 612, height: 792 },
  a3: { width: 841.89, height: 1190.55 },
  a5: { width: 419.53, height: A4_WIDTH },
  a6: { width: 105 * MM_EN_PT, height: 148 * MM_EN_PT },
}

/** `defaut` (« Normale ») reprend les 36 pt historiques de « A4 portrait »,
 * soit 12,7 mm, affichés arrondis à 13 mm (voir MARGIN ci-dessus). */
function margeEnPoints(marge: Margin): number {
  if (marge === 'aucune') return 0
  if (marge === 'petite') return 10 * MM_EN_PT
  if (marge === 'grande') return 20 * MM_EN_PT
  return MARGIN
}

interface Item {
  id: number
  file: File
  url: string
}

let nextId = 1

interface Copy {
  dropLabelInitial: string
  dropLabelMore: string
  dropHint: string
  formatLabel: string
  formatHint: string
  formatOptions: { value: Format; label: string }[]
  orientationLabel: string
  orientationHint: string
  orientationOptions: { value: Orientation; label: string }[]
  marginLabel: string
  marginOptions: { value: Margin; label: string }[]
  customSizeLabel: string
  customSizeHint: string
  customWidthAria: string
  customHeightAria: string
  onePerImageLabel: string
  onePerImageHint: string
  moveUp: string
  moveDown: string
  remove: string
  generate: (n: number, zip: boolean) => string
  busyConverting: string
  convertError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez vos images ici',
    dropLabelMore: 'Ajouter d’autres images',
    dropHint: 'JPEG, PNG ou WEBP',
    formatLabel: 'Format',
    formatHint: 'Une page par image, dans l’ordre ci-dessous.',
    formatOptions: [
      { value: 'fit', label: 'Page ajustée à l’image' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Personnalisé' },
    ],
    orientationLabel: 'Orientation',
    orientationHint: 'Automatique suit le sens de chaque image.',
    orientationOptions: [
      { value: 'auto', label: 'Automatique' },
      { value: 'portrait', label: 'Portrait' },
      { value: 'paysage', label: 'Paysage' },
    ],
    marginLabel: 'Marge',
    marginOptions: [
      { value: 'aucune', label: 'Aucune' },
      { value: 'petite', label: 'Petite (10 mm)' },
      { value: 'defaut', label: 'Normale (13 mm)' },
      { value: 'grande', label: 'Grande (20 mm)' },
    ],
    customSizeLabel: 'Dimensions personnalisées',
    customSizeHint: 'Largeur × hauteur, en millimètres',
    customWidthAria: 'Largeur en millimètres',
    customHeightAria: 'Hauteur en millimètres',
    onePerImageLabel: 'Un PDF par image',
    onePerImageHint: 'Produit une archive ZIP avec un PDF par image, au lieu d’un seul PDF.',
    moveUp: 'Monter',
    moveDown: 'Descendre',
    remove: 'Retirer',
    generate: (n, zip) =>
      zip
        ? `Générer l’archive ZIP (${n} PDF)`
        : `Générer le PDF (${n} image${n > 1 ? 's' : ''})`,
    busyConverting: 'Conversion de vos images…',
    convertError:
      'Impossible de convertir ces images. Vérifiez qu’il s’agit bien de fichiers JPEG, PNG ou WEBP valides.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihre Bilder hier ab',
    dropLabelMore: 'Weitere Bilder hinzufügen',
    dropHint: 'JPEG, PNG oder WEBP',
    formatLabel: 'Format',
    formatHint: 'Eine Seite pro Bild, in der unten stehenden Reihenfolge.',
    formatOptions: [
      { value: 'fit', label: 'Seite an Bild angepasst' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Benutzerdefiniert' },
    ],
    orientationLabel: 'Ausrichtung',
    orientationHint: 'Automatisch folgt der Ausrichtung jedes Bildes.',
    orientationOptions: [
      { value: 'auto', label: 'Automatisch' },
      { value: 'portrait', label: 'Hochformat' },
      { value: 'paysage', label: 'Querformat' },
    ],
    marginLabel: 'Rand',
    marginOptions: [
      { value: 'aucune', label: 'Kein Rand' },
      { value: 'petite', label: 'Klein (10 mm)' },
      { value: 'defaut', label: 'Normal (13 mm)' },
      { value: 'grande', label: 'Gross (20 mm)' },
    ],
    customSizeLabel: 'Benutzerdefinierte Grösse',
    customSizeHint: 'Breite × Höhe, in Millimetern',
    customWidthAria: 'Breite in Millimetern',
    customHeightAria: 'Höhe in Millimetern',
    onePerImageLabel: 'Ein PDF pro Bild',
    onePerImageHint: 'Erstellt ein ZIP-Archiv mit einem PDF pro Bild, statt einem einzigen PDF.',
    moveUp: 'Nach oben',
    moveDown: 'Nach unten',
    remove: 'Entfernen',
    generate: (n, zip) =>
      zip
        ? `ZIP-Archiv erstellen (${n} PDF${n > 1 ? 's' : ''})`
        : `PDF erstellen (${n} Bild${n > 1 ? 'er' : ''})`,
    busyConverting: 'Ihre Bilder werden konvertiert…',
    convertError:
      'Diese Bilder können nicht konvertiert werden. Prüfen Sie, ob es sich um gültige JPEG-, PNG- oder WEBP-Dateien handelt.',
  },
  it: {
    dropLabelInitial: 'Depositi qui le Sue immagini',
    dropLabelMore: 'Aggiungi altre immagini',
    dropHint: 'JPEG, PNG o WEBP',
    formatLabel: 'Formato',
    formatHint: 'Una pagina per immagine, nell’ordine indicato qui sotto.',
    formatOptions: [
      { value: 'fit', label: 'Pagina adattata all’immagine' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Personalizzato' },
    ],
    orientationLabel: 'Orientamento',
    orientationHint: 'Automatico segue il verso di ogni immagine.',
    orientationOptions: [
      { value: 'auto', label: 'Automatico' },
      { value: 'portrait', label: 'Verticale' },
      { value: 'paysage', label: 'Orizzontale' },
    ],
    marginLabel: 'Margine',
    marginOptions: [
      { value: 'aucune', label: 'Nessuno' },
      { value: 'petite', label: 'Piccolo (10 mm)' },
      { value: 'defaut', label: 'Normale (13 mm)' },
      { value: 'grande', label: 'Grande (20 mm)' },
    ],
    customSizeLabel: 'Dimensioni personalizzate',
    customSizeHint: 'Larghezza × altezza, in millimetri',
    customWidthAria: 'Larghezza in millimetri',
    customHeightAria: 'Altezza in millimetri',
    onePerImageLabel: 'Un PDF per immagine',
    onePerImageHint: 'Produce un archivio ZIP con un PDF per immagine, invece di un unico PDF.',
    moveUp: 'Sposta su',
    moveDown: 'Sposta giù',
    remove: 'Rimuovi',
    generate: (n, zip) =>
      zip
        ? `Genera l’archivio ZIP (${n} PDF)`
        : `Genera il PDF (${n} immagin${n > 1 ? 'i' : 'e'})`,
    busyConverting: 'Conversione delle Sue immagini in corso…',
    convertError:
      'Impossibile convertire queste immagini. Verifichi che si tratti di file JPEG, PNG o WEBP validi.',
  },
  en: {
    dropLabelInitial: 'Drop your images here',
    dropLabelMore: 'Add more images',
    dropHint: 'JPEG, PNG, or WEBP',
    formatLabel: 'Format',
    formatHint: 'One page per image, in the order shown below.',
    formatOptions: [
      { value: 'fit', label: 'Page fitted to image' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Custom' },
    ],
    orientationLabel: 'Orientation',
    orientationHint: 'Automatic follows the direction of each image.',
    orientationOptions: [
      { value: 'auto', label: 'Automatic' },
      { value: 'portrait', label: 'Portrait' },
      { value: 'paysage', label: 'Landscape' },
    ],
    marginLabel: 'Margin',
    marginOptions: [
      { value: 'aucune', label: 'None' },
      { value: 'petite', label: 'Small (10 mm)' },
      { value: 'defaut', label: 'Normal (13 mm)' },
      { value: 'grande', label: 'Large (20 mm)' },
    ],
    customSizeLabel: 'Custom dimensions',
    customSizeHint: 'Width × height, in millimeters',
    customWidthAria: 'Width in millimeters',
    customHeightAria: 'Height in millimeters',
    onePerImageLabel: 'One PDF per image',
    onePerImageHint: 'Produces a ZIP archive with one PDF per image, instead of a single PDF.',
    moveUp: 'Move up',
    moveDown: 'Move down',
    remove: 'Remove',
    generate: (n, zip) =>
      zip ? `Generate ZIP archive (${n} PDF${n > 1 ? 's' : ''})` : `Generate PDF (${n} image${n > 1 ? 's' : ''})`,
    busyConverting: 'Converting your images…',
    convertError:
      'These images could not be converted. Make sure they’re valid JPEG, PNG, or WEBP files.',
  },
  es: {
    dropLabelInitial: 'Suelte aquí sus imágenes',
    dropLabelMore: 'Añadir más imágenes',
    dropHint: 'JPEG, PNG o WEBP',
    formatLabel: 'Formato',
    formatHint: 'Una página por imagen, en el orden mostrado a continuación.',
    formatOptions: [
      { value: 'fit', label: 'Página ajustada a la imagen' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Personalizado' },
    ],
    orientationLabel: 'Orientación',
    orientationHint: 'Automática sigue el sentido de cada imagen.',
    orientationOptions: [
      { value: 'auto', label: 'Automática' },
      { value: 'portrait', label: 'Vertical' },
      { value: 'paysage', label: 'Horizontal' },
    ],
    marginLabel: 'Margen',
    marginOptions: [
      { value: 'aucune', label: 'Ninguno' },
      { value: 'petite', label: 'Pequeño (10 mm)' },
      { value: 'defaut', label: 'Normal (13 mm)' },
      { value: 'grande', label: 'Grande (20 mm)' },
    ],
    customSizeLabel: 'Dimensiones personalizadas',
    customSizeHint: 'Ancho × alto, en milímetros',
    customWidthAria: 'Ancho en milímetros',
    customHeightAria: 'Alto en milímetros',
    onePerImageLabel: 'Un PDF por imagen',
    onePerImageHint: 'Genera un archivo ZIP con un PDF por imagen, en lugar de un único PDF.',
    moveUp: 'Subir',
    moveDown: 'Bajar',
    remove: 'Quitar',
    generate: (n, zip) =>
      zip
        ? `Generar el archivo ZIP (${n} PDF${n !== 1 ? 's' : ''})`
        : `Generar el PDF (${n} imagen${n !== 1 ? 'es' : ''})`,
    busyConverting: 'Convirtiendo sus imágenes…',
    convertError:
      'No se pueden convertir estas imágenes. Compruebe que sean archivos JPEG, PNG o WEBP válidos.',
  },
  pt: {
    dropLabelInitial: 'Solte aqui as suas imagens',
    dropLabelMore: 'Adicionar mais imagens',
    dropHint: 'JPEG, PNG ou WEBP',
    formatLabel: 'Formato',
    formatHint: 'Uma página por imagem, na ordem mostrada abaixo.',
    formatOptions: [
      { value: 'fit', label: 'Página ajustada à imagem' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Personalizado' },
    ],
    orientationLabel: 'Orientação',
    orientationHint: 'Automática segue o sentido de cada imagem.',
    orientationOptions: [
      { value: 'auto', label: 'Automática' },
      { value: 'portrait', label: 'Retrato' },
      { value: 'paysage', label: 'Paisagem' },
    ],
    marginLabel: 'Margem',
    marginOptions: [
      { value: 'aucune', label: 'Nenhuma' },
      { value: 'petite', label: 'Pequena (10 mm)' },
      { value: 'defaut', label: 'Normal (13 mm)' },
      { value: 'grande', label: 'Grande (20 mm)' },
    ],
    customSizeLabel: 'Dimensões personalizadas',
    customSizeHint: 'Largura × altura, em milímetros',
    customWidthAria: 'Largura em milímetros',
    customHeightAria: 'Altura em milímetros',
    onePerImageLabel: 'Um PDF por imagem',
    onePerImageHint: 'Gera um arquivo ZIP com um PDF por imagem, em vez de um único PDF.',
    moveUp: 'Subir',
    moveDown: 'Descer',
    remove: 'Remover',
    generate: (n, zip) =>
      zip
        ? `Gerar o arquivo ZIP (${n} PDF${n !== 1 ? 's' : ''})`
        : `Gerar o PDF (${n} ${n !== 1 ? 'imagens' : 'imagem'})`,
    busyConverting: 'Convertendo as suas imagens…',
    convertError:
      'Não foi possível converter estas imagens. Verifique se são arquivos JPEG, PNG ou WEBP válidos.',
  },
  hi: {
    dropLabelInitial: 'अपनी इमेज यहाँ छोड़ें',
    dropLabelMore: 'और इमेज जोड़ें',
    dropHint: 'JPEG, PNG या WEBP',
    formatLabel: 'आकार',
    formatHint: 'हर इमेज का एक पृष्ठ, नीचे दिए क्रम में।',
    formatOptions: [
      { value: 'fit', label: 'इमेज के आकार का पृष्ठ' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'कस्टम' },
    ],
    orientationLabel: 'ओरिएंटेशन',
    orientationHint: 'ऑटो हर इमेज की दिशा के अनुसार चलता है।',
    orientationOptions: [
      { value: 'auto', label: 'ऑटो' },
      { value: 'portrait', label: 'पोर्ट्रेट' },
      { value: 'paysage', label: 'लैंडस्केप' },
    ],
    marginLabel: 'हाशिया',
    marginOptions: [
      { value: 'aucune', label: 'कोई नहीं' },
      { value: 'petite', label: 'छोटा (10 मिमी)' },
      { value: 'defaut', label: 'सामान्य (13 मिमी)' },
      { value: 'grande', label: 'बड़ा (20 मिमी)' },
    ],
    customSizeLabel: 'कस्टम आयाम',
    customSizeHint: 'चौड़ाई × ऊँचाई, मिलीमीटर में',
    customWidthAria: 'चौड़ाई मिलीमीटर में',
    customHeightAria: 'ऊँचाई मिलीमीटर में',
    onePerImageLabel: 'हर इमेज की एक PDF',
    onePerImageHint: 'एक ही PDF के बजाय ZIP आर्काइव बनाता है, जिसमें हर इमेज की एक PDF होती है।',
    moveUp: 'ऊपर करें',
    moveDown: 'नीचे करें',
    remove: 'हटाएँ',
    generate: (n, zip) =>
      zip
        ? `ZIP आर्काइव बनाएँ (${n} PDF)`
        : `PDF बनाएँ (${n} इमेज)`,
    busyConverting: 'आपकी इमेज बदली जा रही हैं…',
    convertError:
      'इन इमेज को बदला नहीं जा सका। जाँच लें कि ये सचमुच मान्य JPEG, PNG या WEBP फ़ाइलें हैं।',
  },
  ar: {
    dropLabelInitial: 'أفلت صورك هنا',
    dropLabelMore: 'إضافة صور أخرى',
    dropHint: 'JPEG أو PNG أو WEBP',
    formatLabel: 'المقاس',
    formatHint: 'صفحة لكل صورة، بالترتيب الموضّح أدناه.',
    formatOptions: [
      { value: 'fit', label: 'صفحة مطابقة للصورة' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'مخصّص' },
    ],
    orientationLabel: 'الاتجاه',
    orientationHint: 'يتبع الخيار التلقائي اتجاه كل صورة.',
    orientationOptions: [
      { value: 'auto', label: 'تلقائي' },
      { value: 'portrait', label: 'عمودي' },
      { value: 'paysage', label: 'أفقي' },
    ],
    marginLabel: 'الهامش',
    marginOptions: [
      { value: 'aucune', label: 'بلا' },
      { value: 'petite', label: 'صغير (10 مم)' },
      { value: 'defaut', label: 'عادي (13 مم)' },
      { value: 'grande', label: 'كبير (20 مم)' },
    ],
    customSizeLabel: 'أبعاد مخصّصة',
    customSizeHint: 'العرض × الارتفاع، بالمليمتر',
    customWidthAria: 'العرض بالمليمتر',
    customHeightAria: 'الارتفاع بالمليمتر',
    onePerImageLabel: 'ملف PDF لكل صورة',
    onePerImageHint: 'ينتج أرشيف ZIP يحوي ملف PDF لكل صورة، بدل ملف PDF واحد.',
    moveUp: 'تحريك لأعلى',
    moveDown: 'تحريك لأسفل',
    remove: 'إزالة',
    generate: (n, zip) =>
      zip
        ? `إنشاء أرشيف ZIP (${n} PDF)`
        : `إنشاء ملف PDF (${formaAr(n, 'صورة واحدة', 'صورتان', 'صور', 'صورة')})`,
    busyConverting: 'جارٍ تحويل صورك…',
    convertError:
      'تعذّر تحويل هذه الصور. تأكد من أنها ملفات JPEG أو PNG أو WEBP صالحة.',
  },
  th: {
    dropLabelInitial: 'วางรูปภาพของคุณที่นี่',
    dropLabelMore: 'เพิ่มรูปภาพอีก',
    dropHint: 'JPEG, PNG หรือ WEBP',
    formatLabel: 'ขนาดหน้า',
    formatHint: 'หนึ่งหน้าต่อหนึ่งรูปภาพ ตามลำดับด้านล่าง',
    formatOptions: [
      { value: 'fit', label: 'ปรับหน้าตามรูปภาพ' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'กำหนดเอง' },
    ],
    orientationLabel: 'ทิศทาง',
    orientationHint: 'อัตโนมัติจะตามทิศทางของแต่ละรูปภาพ',
    orientationOptions: [
      { value: 'auto', label: 'อัตโนมัติ' },
      { value: 'portrait', label: 'แนวตั้ง' },
      { value: 'paysage', label: 'แนวนอน' },
    ],
    marginLabel: 'ระยะขอบ',
    marginOptions: [
      { value: 'aucune', label: 'ไม่มี' },
      { value: 'petite', label: 'เล็ก (10 มม.)' },
      { value: 'defaut', label: 'ปกติ (13 มม.)' },
      { value: 'grande', label: 'ใหญ่ (20 มม.)' },
    ],
    customSizeLabel: 'ขนาดที่กำหนดเอง',
    customSizeHint: 'กว้าง × สูง เป็นมิลลิเมตร',
    customWidthAria: 'ความกว้างเป็นมิลลิเมตร',
    customHeightAria: 'ความสูงเป็นมิลลิเมตร',
    onePerImageLabel: 'หนึ่ง PDF ต่อหนึ่งรูปภาพ',
    onePerImageHint: 'สร้างไฟล์ ZIP ที่มีหนึ่ง PDF ต่อหนึ่งรูปภาพ แทนที่จะเป็น PDF ไฟล์เดียว',
    moveUp: 'เลื่อนขึ้น',
    moveDown: 'เลื่อนลง',
    remove: 'นำออก',
    generate: (n, zip) =>
      zip
        ? `สร้างไฟล์ ZIP (${n} PDF)`
        : `สร้าง PDF (${n} รูปภาพ)`,
    busyConverting: 'กำลังแปลงรูปภาพของคุณ…',
    convertError:
      'แปลงรูปภาพเหล่านี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ JPEG, PNG หรือ WEBP ที่ถูกต้อง',
  },
  ja: {
    dropLabelInitial: 'ここに画像をドロップ',
    dropLabelMore: '画像を追加',
    dropHint: 'JPEG、PNG、WEBP',
    formatLabel: '用紙サイズ',
    formatHint: '1画像につき1ページ。下に表示された順序で並びます。',
    formatOptions: [
      { value: 'fit', label: '画像に合わせたページ' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'カスタム' },
    ],
    orientationLabel: '向き',
    orientationHint: '「自動」は、各画像の向きに合わせます。',
    orientationOptions: [
      { value: 'auto', label: '自動' },
      { value: 'portrait', label: '縦' },
      { value: 'paysage', label: '横' },
    ],
    marginLabel: '余白',
    marginOptions: [
      { value: 'aucune', label: 'なし' },
      { value: 'petite', label: '小（10 mm）' },
      { value: 'defaut', label: '標準（13 mm）' },
      { value: 'grande', label: '大（20 mm）' },
    ],
    customSizeLabel: 'カスタムサイズ',
    customSizeHint: '幅 × 高さ（ミリメートル）',
    customWidthAria: '幅（ミリメートル）',
    customHeightAria: '高さ（ミリメートル）',
    onePerImageLabel: '画像ごとに1つのPDF',
    onePerImageHint: '1つのPDFではなく、画像1枚につき1つのPDFを含むZIPファイルを作成します。',
    moveUp: '上へ移動',
    moveDown: '下へ移動',
    remove: '削除',
    generate: (n, zip) =>
      zip
        ? `ZIPファイルを作成（PDF ${n}件）`
        : `PDFを作成（画像${n}枚）`,
    busyConverting: '画像を変換しています…',
    convertError:
      'これらの画像を変換できませんでした。有効なJPEG、PNG、WEBPファイルかどうかご確認ください。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваші зображення',
    dropLabelMore: 'Додати ще зображення',
    dropHint: 'JPEG, PNG або WEBP',
    formatLabel: 'Формат',
    formatHint: 'Одна сторінка на зображення, у порядку, показаному нижче.',
    formatOptions: [
      { value: 'fit', label: 'Сторінка за розміром зображення' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Довільний' },
    ],
    orientationLabel: 'Орієнтація',
    orientationHint: 'Автоматична відповідає напряму кожного зображення.',
    orientationOptions: [
      { value: 'auto', label: 'Автоматична' },
      { value: 'portrait', label: 'Книжкова' },
      { value: 'paysage', label: 'Альбомна' },
    ],
    marginLabel: 'Поле',
    marginOptions: [
      { value: 'aucune', label: 'Немає' },
      { value: 'petite', label: 'Мале (10 мм)' },
      { value: 'defaut', label: 'Звичайне (13 мм)' },
      { value: 'grande', label: 'Велике (20 мм)' },
    ],
    customSizeLabel: 'Довільні розміри',
    customSizeHint: 'Ширина × висота, у міліметрах',
    customWidthAria: 'Ширина в міліметрах',
    customHeightAria: 'Висота в міліметрах',
    onePerImageLabel: 'Один PDF на зображення',
    onePerImageHint: 'Створює архів ZIP з одним PDF на кожне зображення, замість одного PDF.',
    moveUp: 'Вгору',
    moveDown: 'Вниз',
    remove: 'Видалити',
    generate: (n, zip) =>
      zip
        ? `Створити архів ZIP (PDF: ${n})`
        : `Створити PDF (зображень: ${n})`,
    busyConverting: 'Конвертація Ваших зображень…',
    convertError:
      'Не вдалося конвертувати ці зображення. Перевірте, чи це дійсні файли JPEG, PNG або WEBP.',
  },
  ko: {
    dropLabelInitial: '이미지를 여기에 놓으세요',
    dropLabelMore: '이미지 더 추가',
    dropHint: 'JPEG, PNG 또는 WEBP',
    formatLabel: '용지 크기',
    formatHint: '이미지 한 장당 한 페이지이며, 아래에 표시된 순서대로 들어갑니다.',
    formatOptions: [
      { value: 'fit', label: '이미지에 맞춘 페이지' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: '사용자 지정' },
    ],
    orientationLabel: '방향',
    orientationHint: '자동은 각 이미지의 방향을 따릅니다.',
    orientationOptions: [
      { value: 'auto', label: '자동' },
      { value: 'portrait', label: '세로' },
      { value: 'paysage', label: '가로' },
    ],
    marginLabel: '여백',
    marginOptions: [
      { value: 'aucune', label: '없음' },
      { value: 'petite', label: '작게(10 mm)' },
      { value: 'defaut', label: '보통(13 mm)' },
      { value: 'grande', label: '크게(20 mm)' },
    ],
    customSizeLabel: '사용자 지정 크기',
    customSizeHint: '가로 × 세로, 밀리미터 단위',
    customWidthAria: '가로(밀리미터)',
    customHeightAria: '세로(밀리미터)',
    onePerImageLabel: '이미지마다 PDF 하나',
    onePerImageHint: 'PDF 하나가 아니라, 이미지마다 PDF 하나씩 담긴 ZIP 파일을 만듭니다.',
    moveUp: '위로 이동',
    moveDown: '아래로 이동',
    remove: '제거',
    generate: (n, zip) =>
      zip
        ? `ZIP 파일 만들기(PDF ${n}개)`
        : `PDF 만들기(이미지 ${n}장)`,
    busyConverting: '이미지를 변환하는 중…',
    convertError:
      '이 이미지를 변환할 수 없습니다. 올바른 JPEG, PNG 또는 WEBP 파일인지 확인해 주세요.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваши изображения',
    dropLabelMore: 'Добавить ещё изображения',
    dropHint: 'JPEG, PNG или WEBP',
    formatLabel: 'Формат',
    formatHint: 'Одна страница на изображение, в порядке, указанном ниже.',
    formatOptions: [
      { value: 'fit', label: 'Страница по размеру изображения' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Свой' },
    ],
    orientationLabel: 'Ориентация',
    orientationHint: 'Автоматически — по ориентации каждого изображения.',
    orientationOptions: [
      { value: 'auto', label: 'Автоматически' },
      { value: 'portrait', label: 'Книжная' },
      { value: 'paysage', label: 'Альбомная' },
    ],
    marginLabel: 'Поле',
    marginOptions: [
      { value: 'aucune', label: 'Без поля' },
      { value: 'petite', label: 'Малое (10 мм)' },
      { value: 'defaut', label: 'Обычное (13 мм)' },
      { value: 'grande', label: 'Большое (20 мм)' },
    ],
    customSizeLabel: 'Свои размеры',
    customSizeHint: 'Ширина × высота, в миллиметрах',
    customWidthAria: 'Ширина в миллиметрах',
    customHeightAria: 'Высота в миллиметрах',
    onePerImageLabel: 'Один PDF на изображение',
    onePerImageHint: 'Создаёт ZIP-архив с одним PDF на каждое изображение вместо одного общего PDF.',
    moveUp: 'Поднять',
    moveDown: 'Опустить',
    remove: 'Убрать',
    generate: (n, zip) =>
      zip
        ? `Создать ZIP-архив (PDF: ${n})`
        : `Создать PDF (${n} ${formaRu(n, 'изображение', 'изображения', 'изображений')})`,
    busyConverting: 'Преобразование ваших изображений…',
    convertError:
      'Не удалось преобразовать эти изображения. Убедитесь, что это действительно исправные файлы JPEG, PNG или WEBP.',
  },
  zh: {
    dropLabelInitial: '请把您的图片放到这里',
    dropLabelMore: '添加更多图片',
    dropHint: 'JPEG、PNG 或 WEBP',
    formatLabel: '页面尺寸',
    formatHint: '每张图片一页，按下方的顺序排列。',
    formatOptions: [
      { value: 'fit', label: '页面贴合图片' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: '自定义' },
    ],
    orientationLabel: '方向',
    orientationHint: '“自动”会跟随每张图片自身的方向。',
    orientationOptions: [
      { value: 'auto', label: '自动' },
      { value: 'portrait', label: '纵向' },
      { value: 'paysage', label: '横向' },
    ],
    marginLabel: '页边距',
    marginOptions: [
      { value: 'aucune', label: '无' },
      { value: 'petite', label: '小（10 mm）' },
      { value: 'defaut', label: '标准（13 mm）' },
      { value: 'grande', label: '大（20 mm）' },
    ],
    customSizeLabel: '自定义尺寸',
    customSizeHint: '宽 × 高，单位为毫米',
    customWidthAria: '宽度（毫米）',
    customHeightAria: '高度（毫米）',
    onePerImageLabel: '每张图片生成一个 PDF',
    onePerImageHint: '生成一个 ZIP 压缩包，每张图片对应一个 PDF，而不是只生成一个 PDF。',
    moveUp: '上移',
    moveDown: '下移',
    remove: '移除',
    generate: (n, zip) =>
      zip
        ? `生成 ZIP 压缩包（${n} 个 PDF）`
        : `生成 PDF（${n} 张图片）`,
    busyConverting: '正在转换您的图片…',
    convertError:
      '无法转换这些图片。请确认它们是有效的 JPEG、PNG 或 WEBP 文件。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swoje obrazy',
    dropLabelMore: 'Dodaj więcej obrazów',
    dropHint: 'JPEG, PNG lub WEBP',
    formatLabel: 'Format',
    formatHint: 'Jedna strona na obraz, w kolejności pokazanej poniżej.',
    formatOptions: [
      { value: 'fit', label: 'Strona dopasowana do obrazu' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Niestandardowy' },
    ],
    orientationLabel: 'Orientacja',
    orientationHint: 'Automatyczna podąża za kierunkiem każdego obrazu.',
    orientationOptions: [
      { value: 'auto', label: 'Automatyczna' },
      { value: 'portrait', label: 'Pionowa' },
      { value: 'paysage', label: 'Pozioma' },
    ],
    marginLabel: 'Margines',
    marginOptions: [
      { value: 'aucune', label: 'Brak' },
      { value: 'petite', label: 'Mały (10 mm)' },
      { value: 'defaut', label: 'Normalny (13 mm)' },
      { value: 'grande', label: 'Duży (20 mm)' },
    ],
    customSizeLabel: 'Niestandardowe wymiary',
    customSizeHint: 'Szerokość × wysokość, w milimetrach',
    customWidthAria: 'Szerokość w milimetrach',
    customHeightAria: 'Wysokość w milimetrach',
    onePerImageLabel: 'Jeden plik PDF na obraz',
    onePerImageHint: 'Tworzy plik ZIP z jednym plikiem PDF na obraz, zamiast jednego wspólnego pliku PDF.',
    moveUp: 'W górę',
    moveDown: 'W dół',
    remove: 'Usuń',
    generate: (n, zip) =>
      zip
        ? `Utwórz plik ZIP (${n} PDF)`
        : `Utwórz plik PDF (${n} ${n === 1 ? 'obraz' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'obrazy' : 'obrazów'})`,
    busyConverting: 'Konwertowanie obrazów…',
    convertError:
      'Nie udało się przekonwertować tych obrazów. Sprawdź, czy to prawidłowe pliki JPEG, PNG lub WEBP.',
  },
  tr: {
    dropLabelInitial: 'Görsellerinizi buraya bırakın',
    dropLabelMore: 'Daha fazla görsel ekle',
    dropHint: 'JPEG, PNG veya WEBP',
    formatLabel: 'Biçim',
    formatHint: 'Aşağıda gösterilen sırayla, görsel başına bir sayfa.',
    formatOptions: [
      { value: 'fit', label: 'Görsele uyan sayfa' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Özel' },
    ],
    orientationLabel: 'Yönlendirme',
    orientationHint: 'Otomatik, her görselin yönünü izler.',
    orientationOptions: [
      { value: 'auto', label: 'Otomatik' },
      { value: 'portrait', label: 'Dikey' },
      { value: 'paysage', label: 'Yatay' },
    ],
    marginLabel: 'Kenar boşluğu',
    marginOptions: [
      { value: 'aucune', label: 'Yok' },
      { value: 'petite', label: 'Küçük (10 mm)' },
      { value: 'defaut', label: 'Normal (13 mm)' },
      { value: 'grande', label: 'Büyük (20 mm)' },
    ],
    customSizeLabel: 'Özel boyutlar',
    customSizeHint: 'Genişlik × yükseklik, milimetre olarak',
    customWidthAria: 'Milimetre olarak genişlik',
    customHeightAria: 'Milimetre olarak yükseklik',
    onePerImageLabel: 'Görsel başına bir PDF',
    onePerImageHint: 'Tek bir PDF yerine, görsel başına bir PDF içeren bir ZIP dosyası oluşturur.',
    moveUp: 'Yukarı taşı',
    moveDown: 'Aşağı taşı',
    remove: 'Kaldır',
    generate: (n, zip) =>
      zip
        ? `ZIP dosyasını oluştur (${n} PDF)`
        : `PDF’i oluştur (${n} görsel)`,
    busyConverting: 'Görselleriniz dönüştürülüyor…',
    convertError:
      'Bu görseller dönüştürülemedi. Geçerli JPEG, PNG veya WEBP dosyaları olduğundan emin olun.',
  },
  id: {
    dropLabelInitial: 'Letakkan gambar Anda di sini',
    dropLabelMore: 'Tambahkan gambar lagi',
    dropHint: 'JPEG, PNG, atau WEBP',
    formatLabel: 'Format',
    formatHint: 'Satu halaman per gambar, sesuai urutan yang ditampilkan di bawah.',
    formatOptions: [
      { value: 'fit', label: 'Halaman menyesuaikan gambar' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Kustom' },
    ],
    orientationLabel: 'Orientasi',
    orientationHint: 'Otomatis mengikuti arah setiap gambar.',
    orientationOptions: [
      { value: 'auto', label: 'Otomatis' },
      { value: 'portrait', label: 'Potret' },
      { value: 'paysage', label: 'Lanskap' },
    ],
    marginLabel: 'Margin',
    marginOptions: [
      { value: 'aucune', label: 'Tidak ada' },
      { value: 'petite', label: 'Kecil (10 mm)' },
      { value: 'defaut', label: 'Normal (13 mm)' },
      { value: 'grande', label: 'Besar (20 mm)' },
    ],
    customSizeLabel: 'Dimensi kustom',
    customSizeHint: 'Lebar × tinggi, dalam milimeter',
    customWidthAria: 'Lebar dalam milimeter',
    customHeightAria: 'Tinggi dalam milimeter',
    onePerImageLabel: 'Satu PDF per gambar',
    onePerImageHint: 'Menghasilkan arsip ZIP dengan satu PDF per gambar, alih-alih satu PDF tunggal.',
    moveUp: 'Naikkan',
    moveDown: 'Turunkan',
    remove: 'Hapus',
    generate: (n, zip) =>
      zip
        ? `Buat arsip ZIP (${n} PDF)`
        : `Buat PDF (${n} gambar)`,
    busyConverting: 'Mengonversi gambar Anda…',
    convertError:
      'Gambar ini tidak dapat dikonversi. Periksa apakah berkas ini JPEG, PNG, atau WEBP yang valid.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier uw afbeeldingen naartoe',
    dropLabelMore: 'Meer afbeeldingen toevoegen',
    dropHint: 'JPEG, PNG of WEBP',
    formatLabel: 'Formaat',
    formatHint: 'Eén pagina per afbeelding, in de volgorde die hieronder wordt getoond.',
    formatOptions: [
      { value: 'fit', label: 'Pagina aangepast aan afbeelding' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Aangepast' },
    ],
    orientationLabel: 'Oriëntatie',
    orientationHint: 'Automatisch volgt de richting van elke afbeelding.',
    orientationOptions: [
      { value: 'auto', label: 'Automatisch' },
      { value: 'portrait', label: 'Staand' },
      { value: 'paysage', label: 'Liggend' },
    ],
    marginLabel: 'Marge',
    marginOptions: [
      { value: 'aucune', label: 'Geen' },
      { value: 'petite', label: 'Klein (10 mm)' },
      { value: 'defaut', label: 'Normaal (13 mm)' },
      { value: 'grande', label: 'Groot (20 mm)' },
    ],
    customSizeLabel: 'Aangepaste afmetingen',
    customSizeHint: 'Breedte × hoogte, in millimeter',
    customWidthAria: 'Breedte in millimeter',
    customHeightAria: 'Hoogte in millimeter',
    onePerImageLabel: 'Eén PDF per afbeelding',
    onePerImageHint: 'Genereert een ZIP-bestand met één PDF per afbeelding, in plaats van één enkele PDF.',
    moveUp: 'Omhoog',
    moveDown: 'Omlaag',
    remove: 'Verwijderen',
    generate: (n, zip) =>
      zip
        ? `ZIP-bestand genereren (${n} PDF${n !== 1 ? '’s' : ''})`
        : `PDF genereren (${n} ${n !== 1 ? 'afbeeldingen' : 'afbeelding'})`,
    busyConverting: 'Uw afbeeldingen worden geconverteerd…',
    convertError:
      'Deze afbeeldingen kunnen niet worden geconverteerd. Controleer of het geldige JPEG-, PNG- of WEBP-bestanden zijn.',
  },
  vi: {
    dropLabelInitial: 'Thả hình ảnh của bạn vào đây',
    dropLabelMore: 'Thêm hình ảnh khác',
    dropHint: 'JPEG, PNG hoặc WEBP',
    formatLabel: 'Định dạng',
    formatHint: 'Mỗi hình ảnh một trang, theo thứ tự bên dưới.',
    formatOptions: [
      { value: 'fit', label: 'Trang vừa khít hình ảnh' },
      { value: 'a4', label: 'A4' },
      { value: 'letter', label: 'Letter' },
      { value: 'a3', label: 'A3' },
      { value: 'a5', label: 'A5' },
      { value: 'a6', label: 'A6' },
      { value: 'personnalise', label: 'Tùy chỉnh' },
    ],
    orientationLabel: 'Hướng trang',
    orientationHint: 'Tự động theo hướng của từng hình ảnh.',
    orientationOptions: [
      { value: 'auto', label: 'Tự động' },
      { value: 'portrait', label: 'Dọc' },
      { value: 'paysage', label: 'Ngang' },
    ],
    marginLabel: 'Lề',
    marginOptions: [
      { value: 'aucune', label: 'Không có' },
      { value: 'petite', label: 'Nhỏ (10 mm)' },
      { value: 'defaut', label: 'Bình thường (13 mm)' },
      { value: 'grande', label: 'Lớn (20 mm)' },
    ],
    customSizeLabel: 'Kích thước tùy chỉnh',
    customSizeHint: 'Chiều rộng × chiều cao, tính bằng milimét',
    customWidthAria: 'Chiều rộng tính bằng milimét',
    customHeightAria: 'Chiều cao tính bằng milimét',
    onePerImageLabel: 'Mỗi hình ảnh một PDF',
    onePerImageHint: 'Tạo ra một tệp lưu trữ ZIP với một PDF cho mỗi hình ảnh, thay vì một PDF duy nhất.',
    moveUp: 'Di chuyển lên',
    moveDown: 'Di chuyển xuống',
    remove: 'Xóa',
    generate: (n, zip) =>
      zip
        ? `Tạo tệp ZIP (${n} PDF)`
        : `Tạo PDF (${n} hình ảnh)`,
    busyConverting: 'Đang chuyển đổi hình ảnh của bạn…',
    convertError:
      'Không thể chuyển đổi các hình ảnh này. Hãy kiểm tra đây là các tệp JPEG, PNG hoặc WEBP hợp lệ.',
  },
}

/** Convertit un WEBP en PNG via un canvas (pdf-lib n'embarque pas le WEBP nativement). */
async function webpToPngBytes(file: File): Promise<Uint8Array> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve()
      img.onerror = () => reject(new Error('Image illisible'))
    })
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Contexte canvas indisponible')
    ctx.drawImage(img, 0, 0)
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Conversion WEBP impossible'))),
        'image/png',
      )
    })
    return new Uint8Array(await blob.arrayBuffer())
  } finally {
    URL.revokeObjectURL(url)
  }
}

async function embedImage(doc: PDFDocument, file: File): Promise<PDFImage> {
  const type = file.type
  if (type === 'image/jpeg' || type === 'image/jpg') {
    return doc.embedJpg(await readFileBytes(file))
  }
  if (type === 'image/png') {
    return doc.embedPng(await readFileBytes(file))
  }
  return doc.embedPng(await webpToPngBytes(file))
}

interface ResultData {
  blob: Blob
  filename: string
}

export default function ImagesToPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [items, setItems] = useState<Item[]>([])
  const [format, setFormat] = useState<Format>('fit')
  const [orientation, setOrientation] = useState<Orientation>('portrait')
  const [margin, setMargin] = useState<Margin>('defaut')
  // Dimensions du format « Personnalisé », en millimètres (A4 par défaut,
  // sans effet tant que ce format n'est pas choisi).
  const [customWidthMm, setCustomWidthMm] = useState(210)
  const [customHeightMm, setCustomHeightMm] = useState(297)
  const [unPdfParImage, setUnPdfParImage] = useState(false)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<ResultData | null>(null)
  const itemsRef = useRef<Item[]>([])
  itemsRef.current = items

  // Révoque toutes les URL de vignettes restantes au démontage.
  useEffect(() => {
    return () => {
      itemsRef.current.forEach((it) => URL.revokeObjectURL(it.url))
    }
  }, [])

  const addFiles = (files: File[]) => {
    setItems((prev) => [
      ...prev,
      ...files.map((file) => ({ id: nextId++, file, url: URL.createObjectURL(file) })),
    ])
    setState('ready')
    setError('')
  }

  const move = (index: number, delta: number) => {
    setItems((prev) => {
      const next = [...prev]
      const j = index + delta
      if (j < 0 || j >= next.length) return prev
      ;[next[index], next[j]] = [next[j], next[index]]
      return next
    })
  }

  const remove = (id: number) => {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id)
      if (target) URL.revokeObjectURL(target.url)
      const next = prev.filter((it) => it.id !== id)
      if (next.length === 0) setState('idle')
      return next
    })
  }

  const reset = () => {
    items.forEach((it) => URL.revokeObjectURL(it.url))
    setItems([])
    setResult(null)
    setError('')
    setState('idle')
  }

  /** Ajoute une page pour `image`, selon le format/orientation/marge choisis. */
  const ajouterPage = (doc: PDFDocument, image: PDFImage) => {
    if (format === 'fit') {
      const page = doc.addPage([image.width, image.height])
      page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height })
      return
    }
    if (format === 'personnalise') {
      // Dimensions saisies directement par l'utilisateur : contrairement aux
      // formats standard, elles ne suivent pas le réglage « Orientation »
      // (déjà masqué pour ce format), pour rester exactement ce qui a été tapé.
      const pageWidth = Math.max(1, customWidthMm) * MM_EN_PT
      const pageHeight = Math.max(1, customHeightMm) * MM_EN_PT
      const margePt = margeEnPoints(margin)
      const page = doc.addPage([pageWidth, pageHeight])
      const { width, height } = image.scaleToFit(
        Math.max(1, pageWidth - margePt * 2),
        Math.max(1, pageHeight - margePt * 2),
      )
      page.drawImage(image, { x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height })
      return
    }
    const base = TAILLE_FORMAT[format]
    // Paysage si demandé explicitement, ou en mode Automatique quand l'image
    // elle-même est plus large que haute.
    const paysage = orientation === 'paysage' || (orientation === 'auto' && image.width > image.height)
    const pageWidth = paysage ? base.height : base.width
    const pageHeight = paysage ? base.width : base.height
    const margePt = margeEnPoints(margin)
    const page = doc.addPage([pageWidth, pageHeight])
    const { width, height } = image.scaleToFit(
      Math.max(1, pageWidth - margePt * 2),
      Math.max(1, pageHeight - margePt * 2),
    )
    page.drawImage(image, {
      x: (pageWidth - width) / 2,
      y: (pageHeight - height) / 2,
      width,
      height,
    })
  }

  const convert = async () => {
    setState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()

      if (unPdfParImage) {
        // Un PDF distinct par image, réunis dans une archive ZIP.
        const JSZip = await chargerJszip()
        const zip = new JSZip()
        for (const it of items) {
          const doc = await PDFDocument.create()
          const image = await embedImage(doc, it.file)
          ajouterPage(doc, image)
          zip.file(`${baseName(it.file.name)}.pdf`, await savePdf(doc))
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' })
        setResult({ blob: zipBlob, filename: 'vellumpdf-images.zip' })
      } else {
        const doc = await PDFDocument.create()
        for (const it of items) {
          const image = await embedImage(doc, it.file)
          ajouterPage(doc, image)
        }
        const bytes = await savePdf(doc)
        setResult({ blob: new Blob([bytes.slice()], { type: 'application/pdf' }), filename: 'vellumpdf-images.pdf' })
      }
      setState('done')
    } catch {
      setError(t.convertError)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyConverting} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={result.filename}
          size={result.blob.size}
          onDownload={() => downloadBlob(result.blob, result.filename)}
          onReset={reset}
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="image/jpeg,image/png,image/webp"
          multiple
          onFiles={addFiles}
          label={items.length === 0 ? t.dropLabelInitial : t.dropLabelMore}
          hint={t.dropHint}
          compact={items.length > 0}
        />

        {error && <ErrorNote message={error} />}

        {items.length > 0 && (
          <>
            {/* Cinq options, dont un libellé long (« Page ajustée à l'image ») :
                un SelectField évite le débordement horizontal d'un
                SegmentedControl sur téléphone (voir le brief de ce lot). */}
            <OptionRow label={t.formatLabel} hint={t.formatHint}>
              <SelectField
                value={format}
                onChange={(e) => setFormat(e.target.value as Format)}
                options={t.formatOptions}
                className="w-56"
              />
            </OptionRow>
            {format !== 'fit' && format !== 'personnalise' && (
              <OptionRow label={t.orientationLabel} hint={t.orientationHint}>
                <SegmentedControl
                  value={orientation}
                  onChange={setOrientation}
                  options={t.orientationOptions}
                />
              </OptionRow>
            )}
            {format === 'personnalise' && (
              <OptionRow label={t.customSizeLabel} hint={t.customSizeHint}>
                <div className="flex items-center gap-2">
                  <NumberField
                    min={1}
                    value={customWidthMm}
                    onChange={(e) => setCustomWidthMm(Number(e.target.value))}
                    aria-label={t.customWidthAria}
                    className="w-20"
                  />
                  <span className="text-ink-400" aria-hidden>
                    ×
                  </span>
                  <NumberField
                    min={1}
                    value={customHeightMm}
                    onChange={(e) => setCustomHeightMm(Number(e.target.value))}
                    aria-label={t.customHeightAria}
                    className="w-20"
                  />
                  <span className="text-xs text-ink-500">mm</span>
                </div>
              </OptionRow>
            )}
            {format !== 'fit' && (
              <OptionRow label={t.marginLabel}>
                {/* Quatre marges dont trois libellés longs : une liste
                    plutôt qu'un SegmentedControl, qui déborderait sur téléphone. */}
                <SelectField
                  value={margin}
                  onChange={(e) => setMargin(e.target.value as Margin)}
                  options={t.marginOptions}
                  className="w-56"
                />
              </OptionRow>
            )}
            <OptionRow label={t.onePerImageLabel} hint={t.onePerImageHint}>
              <input
                type="checkbox"
                checked={unPdfParImage}
                onChange={(e) => setUnPdfParImage(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>

            <ul className="flex flex-col gap-2">
              {items.map((it, i) => (
                <li
                  key={it.id}
                  className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3"
                >
                  <img
                    src={it.url}
                    alt=""
                    className="size-10 shrink-0 rounded-lg border border-ink-900/10 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink-900">{it.file.name}</p>
                    <p className="text-xs text-ink-500">{formatBytes(it.file.size)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => move(i, -1)}
                      disabled={i === 0}
                      aria-label={t.moveUp}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                    >
                      <ArrowUp className="size-4" />
                    </button>
                    <button
                      onClick={() => move(i, 1)}
                      disabled={i === items.length - 1}
                      aria-label={t.moveDown}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                    >
                      <ArrowDown className="size-4" />
                    </button>
                    <button
                      onClick={() => remove(it.id)}
                      aria-label={t.remove}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <Button onClick={convert} className="bouton-final self-center">
              {t.generate(items.length, unPdfParImage)}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
