import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  formatBytes,
  loadPdf,
  readFileBytes,
  savePdf,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  PT_PAR_MM,
  estWinAnsi,
  familleDe,
  hexVersRgb01,
  messageCaracteresRemplaces,
  preparerMultiScript,
  type MoteurMultiScript,
} from '../../lib/filigrane'
import { messageTelechargementPolice, useBesoinsPolicesTexte } from '../../lib/annonce-polices'
import { AnnoncePolices } from '../../components/AnnoncePolices'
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
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('numeroter')!

type Position = 'bas-centre' | 'bas-droite' | 'bas-gauche' | 'haut-centre' | 'haut-gauche' | 'haut-droite'
type Format = 'numero' | 'fraction' | 'page-sur' | 'personnalise'
type PoliceKey = 'Helvetica' | 'Times' | 'Courier'

/** Marge historique (28 pt) : gardée telle quelle par défaut, voir marginPt. */
const MARGIN_DEFAUT = 28
/** Couleur historique (gris ardoise), en hexadécimal pour le sélecteur libre. */
const COULEUR_DEFAUT = '#403b33'

interface Copy {
  positionOptions: { value: Position; label: string }[]
  formatOptions: { value: Format; label: string }[]
  formatLabel: (n: number, total: number, format: Format) => string
  customFormatField: string
  customFormatHint: string
  customFormatPlaceholder: string
  policeField: string
  policeOptions: { value: PoliceKey; label: string }[]
  colorField: string
  marginField: string
  marginHint: string
  endPageField: string
  endPageHint: string
  facingField: string
  facingHint: string
  coverField: string
  coverHint: string
  dropLabel: string
  dropLabelReplace: string
  removeAria: string
  positionField: string
  formatField: string
  sizeField: string
  startPageField: string
  startPageHint: string
  firstNumberField: string
  applyButton: string
  busyMessage: string
  errorEncrypted: string
  errorGeneric: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    positionOptions: [
      { value: 'bas-centre', label: 'Bas centré' },
      { value: 'bas-droite', label: 'Bas droite' },
      { value: 'bas-gauche', label: 'Bas gauche' },
      { value: 'haut-centre', label: 'Haut centré' },
      { value: 'haut-gauche', label: 'Haut gauche' },
      { value: 'haut-droite', label: 'Haut droite' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Page 1 sur N' },
      { value: 'personnalise', label: 'Personnalisé' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Page ${n} sur ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Format personnalisé',
    customFormatHint: '{n} = numéro de la page, {total} = nombre de pages du document',
    customFormatPlaceholder: 'Page {n} sur {total}',
    policeField: 'Police',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Couleur',
    marginField: 'Marge',
    marginHint: 'Distance depuis le bord, en millimètres',
    endPageField: 'Terminer à la page',
    endPageHint: 'Vide = jusqu’à la dernière page',
    facingField: 'Pages en vis-à-vis',
    facingHint: 'Les pages paires reprennent la position en miroir (impression recto verso)',
    coverField: 'Première page = couverture',
    coverHint:
      'Décale l’alternance d’une page : la page 2 garde la position choisie, la page 1 (et les pages impaires) prend sa position en miroir.',
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    removeAria: 'Retirer',
    positionField: 'Position',
    formatField: 'Format',
    sizeField: 'Taille',
    startPageField: 'Commencer à la page',
    startPageHint: 'Les pages précédentes ne sont pas numérotées',
    firstNumberField: 'Premier numéro',
    applyButton: 'Numéroter les pages',
    busyMessage: 'Numérotation des pages…',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être modifié.',
    errorGeneric: 'Impossible de numéroter ce PDF. Vérifiez qu’il s’agit bien d’un PDF valide.',
  },
  de: {
    positionOptions: [
      { value: 'bas-centre', label: 'Unten mittig' },
      { value: 'bas-droite', label: 'Unten rechts' },
      { value: 'bas-gauche', label: 'Unten links' },
      { value: 'haut-centre', label: 'Oben mittig' },
      { value: 'haut-gauche', label: 'Oben links' },
      { value: 'haut-droite', label: 'Oben rechts' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Seite 1 von N' },
      { value: 'personnalise', label: 'Benutzerdefiniert' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Seite ${n} von ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Benutzerdefiniertes Format',
    customFormatHint: '{n} = Nummer der Seite, {total} = Seitenzahl des Dokuments',
    customFormatPlaceholder: 'Seite {n} von {total}',
    policeField: 'Schriftart',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Farbe',
    marginField: 'Rand',
    marginHint: 'Abstand zum Rand, in Millimetern',
    endPageField: 'Enden bei Seite',
    endPageHint: 'Leer = bis zur letzten Seite',
    facingField: 'Gegenüberliegende Seiten',
    facingHint: 'Gerade Seiten erhalten die gespiegelte Position (doppelseitiger Druck)',
    coverField: 'Erste Seite = Umschlag',
    coverHint:
      'Verschiebt die Abwechslung um eine Seite: Seite 2 behält die gewählte Position, Seite 1 (und die ungeraden Seiten) erhält die gespiegelte Position.',
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    removeAria: 'Entfernen',
    positionField: 'Position',
    formatField: 'Format',
    sizeField: 'Grösse',
    startPageField: 'Beginnen ab Seite',
    startPageHint: 'Vorherige Seiten werden nicht nummeriert',
    firstNumberField: 'Erste Nummer',
    applyButton: 'Seiten nummerieren',
    busyMessage: 'Seiten werden nummeriert…',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht bearbeitet werden.',
    errorGeneric:
      'Dieses PDF kann nicht nummeriert werden. Prüfen Sie, ob es sich tatsächlich um ein gültiges PDF handelt.',
  },
  it: {
    positionOptions: [
      { value: 'bas-centre', label: 'In basso al centro' },
      { value: 'bas-droite', label: 'In basso a destra' },
      { value: 'bas-gauche', label: 'In basso a sinistra' },
      { value: 'haut-centre', label: 'In alto al centro' },
      { value: 'haut-gauche', label: 'In alto a sinistra' },
      { value: 'haut-droite', label: 'In alto a destra' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Pagina 1 di N' },
      { value: 'personnalise', label: 'Personalizzato' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Pagina ${n} di ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Formato personalizzato',
    customFormatHint: '{n} = numero di pagina, {total} = numero di pagine del documento',
    customFormatPlaceholder: 'Pagina {n} di {total}',
    policeField: 'Carattere',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Colore',
    marginField: 'Margine',
    marginHint: 'Distanza dal bordo, in millimetri',
    endPageField: 'Termini alla pagina',
    endPageHint: 'Vuoto = fino all’ultima pagina',
    facingField: 'Pagine affiancate',
    facingHint: 'Le pagine pari riprendono la posizione speculare (stampa fronte-retro)',
    coverField: 'Prima pagina = copertina',
    coverHint:
      'Sposta l’alternanza di una pagina: la pagina 2 mantiene la posizione scelta, la pagina 1 (e le pagine dispari) riceve la posizione speculare.',
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    removeAria: 'Rimuovi',
    positionField: 'Posizione',
    formatField: 'Formato',
    sizeField: 'Dimensione',
    startPageField: 'Inizia dalla pagina',
    startPageHint: 'Le pagine precedenti non vengono numerate',
    firstNumberField: 'Primo numero',
    applyButton: 'Numera le pagine',
    busyMessage: 'Numerazione delle pagine in corso…',
    errorEncrypted: 'Questo file è protetto da password e non può essere modificato.',
    errorGeneric: 'Impossibile numerare questo PDF. Verifichi che sia un PDF valido.',
  },
  en: {
    positionOptions: [
      { value: 'bas-centre', label: 'Bottom center' },
      { value: 'bas-droite', label: 'Bottom right' },
      { value: 'bas-gauche', label: 'Bottom left' },
      { value: 'haut-centre', label: 'Top center' },
      { value: 'haut-gauche', label: 'Top left' },
      { value: 'haut-droite', label: 'Top right' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Page 1 of N' },
      { value: 'personnalise', label: 'Custom' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Page ${n} of ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Custom format',
    customFormatHint: '{n} = page number, {total} = number of pages in the document',
    customFormatPlaceholder: 'Page {n} of {total}',
    policeField: 'Font',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Color',
    marginField: 'Margin',
    marginHint: 'Distance from the edge, in millimeters',
    endPageField: 'End at page',
    endPageHint: 'Empty = up to the last page',
    facingField: 'Facing pages',
    facingHint: 'Even pages use the mirrored position (double-sided printing)',
    coverField: 'First page = cover',
    coverHint:
      'Shifts the alternation by one page: page 2 keeps the chosen position, page 1 (and odd pages) gets the mirrored position.',
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    removeAria: 'Remove',
    positionField: 'Position',
    formatField: 'Format',
    sizeField: 'Size',
    startPageField: 'Start at page',
    startPageHint: 'Earlier pages are not numbered',
    firstNumberField: 'First number',
    applyButton: 'Number the pages',
    busyMessage: 'Numbering pages…',
    errorEncrypted: 'This file is password-protected and cannot be modified.',
    errorGeneric: 'This PDF could not be numbered. Make sure it’s a valid PDF.',
  },
  es: {
    positionOptions: [
      { value: 'bas-centre', label: 'Abajo al centro' },
      { value: 'bas-droite', label: 'Abajo a la derecha' },
      { value: 'bas-gauche', label: 'Abajo a la izquierda' },
      { value: 'haut-centre', label: 'Arriba al centro' },
      { value: 'haut-gauche', label: 'Arriba a la izquierda' },
      { value: 'haut-droite', label: 'Arriba a la derecha' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Página 1 de N' },
      { value: 'personnalise', label: 'Personalizado' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Página ${n} de ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Formato personalizado',
    customFormatHint: '{n} = número de página, {total} = número de páginas del documento',
    customFormatPlaceholder: 'Página {n} de {total}',
    policeField: 'Fuente',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Color',
    marginField: 'Margen',
    marginHint: 'Distancia desde el borde, en milímetros',
    endPageField: 'Terminar en la página',
    endPageHint: 'Vacío = hasta la última página',
    facingField: 'Páginas enfrentadas',
    facingHint: 'Las páginas pares usan la posición reflejada (impresión a doble cara)',
    coverField: 'Primera página = portada',
    coverHint:
      'Desplaza la alternancia una página: la página 2 mantiene la posición elegida, la página 1 (y las páginas impares) recibe la posición reflejada.',
    dropLabel: 'Suelte su PDF aquí',
    dropLabelReplace: 'Reemplazar el PDF',
    removeAria: 'Quitar',
    positionField: 'Posición',
    formatField: 'Formato',
    sizeField: 'Tamaño',
    startPageField: 'Comenzar en la página',
    startPageHint: 'Las páginas anteriores no se numeran',
    firstNumberField: 'Primer número',
    applyButton: 'Numerar las páginas',
    busyMessage: 'Numerando las páginas…',
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede modificarse.',
    errorGeneric: 'No fue posible numerar este PDF. Verifique que se trate de un PDF válido.',
  },
  pt: {
    positionOptions: [
      { value: 'bas-centre', label: 'Embaixo, no centro' },
      { value: 'bas-droite', label: 'Embaixo, à direita' },
      { value: 'bas-gauche', label: 'Embaixo, à esquerda' },
      { value: 'haut-centre', label: 'Em cima, no centro' },
      { value: 'haut-gauche', label: 'Em cima, à esquerda' },
      { value: 'haut-droite', label: 'Em cima, à direita' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Página 1 de N' },
      { value: 'personnalise', label: 'Personalizado' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Página ${n} de ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Formato personalizado',
    customFormatHint: '{n} = número da página, {total} = número de páginas do documento',
    customFormatPlaceholder: 'Página {n} de {total}',
    policeField: 'Fonte',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Cor',
    marginField: 'Margem',
    marginHint: 'Distância até a borda, em milímetros',
    endPageField: 'Terminar na página',
    endPageHint: 'Vazio = até a última página',
    facingField: 'Páginas frente a frente',
    facingHint: 'As páginas pares usam a posição espelhada (impressão frente e verso)',
    coverField: 'Primeira página = capa',
    coverHint:
      'Desloca a alternância em uma página: a página 2 mantém a posição escolhida, a página 1 (e as páginas ímpares) recebe a posição espelhada.',
    dropLabel: 'Arraste o seu PDF para cá',
    dropLabelReplace: 'Substituir o PDF',
    removeAria: 'Remover',
    positionField: 'Posição',
    formatField: 'Formato',
    sizeField: 'Tamanho',
    startPageField: 'Começar na página',
    startPageHint: 'As páginas anteriores não são numeradas',
    firstNumberField: 'Primeiro número',
    applyButton: 'Numerar as páginas',
    busyMessage: 'Numerando as páginas…',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser modificado.',
    errorGeneric: 'Não foi possível numerar este PDF. Verifique se é um PDF válido.',
  },
  hi: {
    positionOptions: [
      { value: 'bas-centre', label: 'नीचे बीच में' },
      { value: 'bas-droite', label: 'नीचे दाएँ' },
      { value: 'bas-gauche', label: 'नीचे बाएँ' },
      { value: 'haut-centre', label: 'ऊपर बीच में' },
      { value: 'haut-gauche', label: 'ऊपर बाएँ' },
      { value: 'haut-droite', label: 'ऊपर दाएँ' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'पृष्ठ 1 / N' },
      { value: 'personnalise', label: 'कस्टम' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `पृष्ठ ${n} / ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'कस्टम फ़ॉर्मेट',
    customFormatHint: '{n} = पृष्ठ की संख्या, {total} = दस्तावेज़ के कुल पृष्ठ',
    customFormatPlaceholder: 'पृष्ठ {n} / {total}',
    policeField: 'फ़ॉन्ट',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'रंग',
    marginField: 'हाशिया',
    marginHint: 'किनारे से दूरी, मिलीमीटर में',
    endPageField: 'इस पृष्ठ पर समाप्त करें',
    endPageHint: 'खाली = आख़िरी पृष्ठ तक',
    facingField: 'आमने-सामने के पृष्ठ',
    facingHint: 'सम पृष्ठ स्थिति को प्रतिबिंबित रूप में लेते हैं (दोनों तरफ़ प्रिंट के लिए)',
    coverField: 'पहला पृष्ठ = कवर',
    coverHint:
      'बारी-बारी का क्रम एक पृष्ठ खिसका देता है: पृष्ठ 2 चुनी हुई स्थिति रखता है, पृष्ठ 1 (और विषम पृष्ठ) उसकी प्रतिबिंबित स्थिति लेते हैं।',
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    removeAria: 'हटाएँ',
    positionField: 'स्थिति',
    formatField: 'फ़ॉर्मेट',
    sizeField: 'आकार',
    startPageField: 'इस पृष्ठ से शुरू करें',
    startPageHint: 'इससे पहले के पृष्ठों पर नंबर नहीं डाले जाते',
    firstNumberField: 'पहला नंबर',
    applyButton: 'पृष्ठ संख्या डालें',
    busyMessage: 'पृष्ठों पर नंबर डाले जा रहे हैं…',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और बदली नहीं जा सकती।',
    errorGeneric: 'इस PDF पर नंबर नहीं डाले जा सके। जाँच लें कि यह सचमुच एक मान्य PDF है।',
  },
  ar: {
    positionOptions: [
      { value: 'bas-centre', label: 'أسفل الوسط' },
      { value: 'bas-droite', label: 'أسفل اليمين' },
      { value: 'bas-gauche', label: 'أسفل اليسار' },
      { value: 'haut-centre', label: 'أعلى الوسط' },
      { value: 'haut-gauche', label: 'أعلى اليسار' },
      { value: 'haut-droite', label: 'أعلى اليمين' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'الصفحة 1 من N' },
      { value: 'personnalise', label: 'مخصّص' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `الصفحة ${n} من ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'صيغة مخصّصة',
    customFormatHint: '{n} = رقم الصفحة، {total} = عدد صفحات المستند',
    customFormatPlaceholder: 'الصفحة {n} من {total}',
    policeField: 'الخط',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'اللون',
    marginField: 'الهامش',
    marginHint: 'المسافة من الحافة، بالمليمتر',
    endPageField: 'الانتهاء عند الصفحة',
    endPageHint: 'فارغ = حتى الصفحة الأخيرة',
    facingField: 'صفحات متقابلة',
    facingHint: 'تأخذ الصفحات الزوجية الموضع المعكوس (للطباعة على الوجهين)',
    coverField: 'الصفحة الأولى = غلاف',
    coverHint:
      'يزيح التناوب صفحة واحدة: تحتفظ الصفحة 2 بالموضع المختار، وتأخذ الصفحة 1 (والصفحات الفردية) موضعها المعكوس.',
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    removeAria: 'إزالة',
    positionField: 'الموضع',
    formatField: 'الصيغة',
    sizeField: 'الحجم',
    startPageField: 'البدء من الصفحة',
    startPageHint: 'لا تُرقَّم الصفحات السابقة',
    firstNumberField: 'الرقم الأول',
    applyButton: 'ترقيم الصفحات',
    busyMessage: 'جارٍ ترقيم الصفحات…',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن تعديله.',
    errorGeneric: 'تعذّر ترقيم ملف PDF هذا. تأكد من أنه ملف صالح.',
  },
  th: {
    positionOptions: [
      { value: 'bas-centre', label: 'กึ่งกลางล่าง' },
      { value: 'bas-droite', label: 'ขวาล่าง' },
      { value: 'bas-gauche', label: 'ซ้ายล่าง' },
      { value: 'haut-centre', label: 'กึ่งกลางบน' },
      { value: 'haut-gauche', label: 'ซ้ายบน' },
      { value: 'haut-droite', label: 'ขวาบน' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'หน้า 1 จาก N' },
      { value: 'personnalise', label: 'กำหนดเอง' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `หน้า ${n} จาก ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'รูปแบบที่กำหนดเอง',
    customFormatHint: '{n} = เลขหน้า, {total} = จำนวนหน้าของเอกสาร',
    customFormatPlaceholder: 'หน้า {n} จาก {total}',
    policeField: 'แบบอักษร',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'สี',
    marginField: 'ระยะขอบ',
    marginHint: 'ระยะห่างจากขอบ เป็นมิลลิเมตร',
    endPageField: 'สิ้นสุดที่หน้า',
    endPageHint: 'เว้นว่าง = ถึงหน้าสุดท้าย',
    facingField: 'หน้าคู่ตรงข้าม',
    facingHint: 'หน้าคู่จะใช้ตำแหน่งสะท้อนกลับ (การพิมพ์สองหน้า)',
    coverField: 'หน้าแรก = ปก',
    coverHint:
      'เลื่อนการสลับไปหนึ่งหน้า หน้า 2 คงตำแหน่งที่เลือก ส่วนหน้า 1 (และหน้าคี่) ใช้ตำแหน่งสะท้อนกลับ',
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    removeAria: 'นำออก',
    positionField: 'ตำแหน่ง',
    formatField: 'รูปแบบ',
    sizeField: 'ขนาด',
    startPageField: 'เริ่มที่หน้า',
    startPageHint: 'หน้าก่อนหน้านั้นจะไม่ถูกใส่เลข',
    firstNumberField: 'เลขแรก',
    applyButton: 'ใส่เลขหน้า',
    busyMessage: 'กำลังใส่เลขหน้า…',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและแก้ไขไม่ได้',
    errorGeneric: 'ใส่เลขหน้าให้ PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
  },
  ja: {
    positionOptions: [
      { value: 'bas-centre', label: '下・中央' },
      { value: 'bas-droite', label: '下・右' },
      { value: 'bas-gauche', label: '下・左' },
      { value: 'haut-centre', label: '上・中央' },
      { value: 'haut-gauche', label: '上・左' },
      { value: 'haut-droite', label: '上・右' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: '1/Nページ' },
      { value: 'personnalise', label: 'カスタム' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `${n}/${total}ページ`
        default:
          return `${n}`
      }
    },
    customFormatField: 'カスタム書式',
    customFormatHint: '{n} = ページ番号、{total} = ドキュメントの総ページ数',
    customFormatPlaceholder: '{n}/{total}ページ',
    policeField: 'フォント',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: '色',
    marginField: '余白',
    marginHint: '端からの距離（ミリメートル）',
    endPageField: '終了ページ',
    endPageHint: '空欄の場合は最後のページまで',
    facingField: '見開きページ',
    facingHint: '偶数ページは、左右を反転した位置を使います（両面印刷用）',
    coverField: '1ページ目は表紙',
    coverHint:
      '切り替えを1ページずらします。2ページ目は指定した位置のまま、1ページ目（と奇数ページ）は反転した位置になります。',
    dropLabel: 'ここにPDFをドラッグ',
    dropLabelReplace: 'PDFを置き換える',
    removeAria: '削除',
    positionField: '位置',
    formatField: '書式',
    sizeField: 'サイズ',
    startPageField: '開始ページ',
    startPageHint: 'それより前のページには番号を付けません',
    firstNumberField: '最初の番号',
    applyButton: 'ページ番号を付ける',
    busyMessage: 'ページ番号を付けています…',
    errorEncrypted: 'このファイルはパスワードで保護されているため、変更できません。',
    errorGeneric: 'このPDFにページ番号を付けられませんでした。有効なPDFかどうかご確認ください。',
  },
  uk: {
    positionOptions: [
      { value: 'bas-centre', label: 'Внизу, по центру' },
      { value: 'bas-droite', label: 'Внизу, праворуч' },
      { value: 'bas-gauche', label: 'Внизу, ліворуч' },
      { value: 'haut-centre', label: 'Вгорі, по центру' },
      { value: 'haut-gauche', label: 'Вгорі, ліворуч' },
      { value: 'haut-droite', label: 'Вгорі, праворуч' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Сторінка 1 із N' },
      { value: 'personnalise', label: 'Власний' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Сторінка ${n} із ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Власний формат',
    customFormatHint: '{n} = номер сторінки, {total} = кількість сторінок документа',
    customFormatPlaceholder: 'Сторінка {n} із {total}',
    policeField: 'Шрифт',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Колір',
    marginField: 'Поле',
    marginHint: 'Відстань до краю, у міліметрах',
    endPageField: 'Завершити на сторінці',
    endPageHint: 'Порожнє поле = до останньої сторінки',
    facingField: 'Розвороти',
    facingHint: 'Парні сторінки використовують дзеркальне положення (двосторонній друк)',
    coverField: 'Перша сторінка = обкладинка',
    coverHint:
      'Зсуває чергування на одну сторінку: сторінка 2 зберігає обране положення, сторінка 1 (і непарні сторінки) отримує дзеркальне положення.',
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    removeAria: 'Видалити',
    positionField: 'Положення',
    formatField: 'Формат',
    sizeField: 'Розмір',
    startPageField: 'Почати зі сторінки',
    startPageHint: 'Попередні сторінки не нумеруються',
    firstNumberField: 'Перший номер',
    applyButton: 'Пронумерувати сторінки',
    busyMessage: 'Нумерація сторінок…',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна змінити.',
    errorGeneric: 'Не вдалося пронумерувати цей PDF. Перевірте, чи це дійсний PDF.',
  },
  ko: {
    positionOptions: [
      { value: 'bas-centre', label: '가운데 아래' },
      { value: 'bas-droite', label: '오른쪽 아래' },
      { value: 'bas-gauche', label: '왼쪽 아래' },
      { value: 'haut-centre', label: '가운데 위' },
      { value: 'haut-gauche', label: '왼쪽 위' },
      { value: 'haut-droite', label: '오른쪽 위' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'N페이지 중 1페이지' },
      { value: 'personnalise', label: '사용자 지정' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `${total}페이지 중 ${n}페이지`
        default:
          return `${n}`
      }
    },
    customFormatField: '사용자 지정 형식',
    customFormatHint: '{n} = 페이지 번호, {total} = 문서의 전체 페이지 수',
    customFormatPlaceholder: '{total}페이지 중 {n}페이지',
    policeField: '글꼴',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: '색상',
    marginField: '여백',
    marginHint: '가장자리까지의 거리(밀리미터)',
    endPageField: '끝낼 페이지',
    endPageHint: '비워 두면 마지막 페이지까지입니다',
    facingField: '마주 보는 페이지',
    facingHint: '짝수 페이지는 좌우 대칭 위치를 사용합니다(양면 인쇄)',
    coverField: '첫 페이지는 표지',
    coverHint:
      '교대 순서를 한 페이지 옮깁니다. 2페이지는 선택한 위치를 유지하고, 1페이지(및 홀수 페이지)는 좌우 대칭 위치를 사용합니다.',
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    removeAria: '제거',
    positionField: '위치',
    formatField: '형식',
    sizeField: '크기',
    startPageField: '시작할 페이지',
    startPageHint: '이전 페이지에는 번호를 매기지 않습니다',
    firstNumberField: '첫 번호',
    applyButton: '페이지 번호 매기기',
    busyMessage: '페이지 번호를 매기는 중…',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 수정할 수 없습니다.',
    errorGeneric: '이 PDF에 번호를 매길 수 없습니다. 올바른 PDF인지 확인해 주세요.',
  },
  ru: {
    positionOptions: [
      { value: 'bas-centre', label: 'Внизу по центру' },
      { value: 'bas-droite', label: 'Внизу справа' },
      { value: 'bas-gauche', label: 'Внизу слева' },
      { value: 'haut-centre', label: 'Вверху по центру' },
      { value: 'haut-gauche', label: 'Вверху слева' },
      { value: 'haut-droite', label: 'Вверху справа' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Страница 1 из N' },
      { value: 'personnalise', label: 'Свой формат' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Страница ${n} из ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Свой формат',
    customFormatHint: '{n} = номер страницы, {total} = число страниц документа',
    customFormatPlaceholder: 'Страница {n} из {total}',
    policeField: 'Шрифт',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Цвет',
    marginField: 'Отступ',
    marginHint: 'Расстояние от края, в миллиметрах',
    endPageField: 'Закончить на странице',
    endPageHint: 'Пусто = до последней страницы',
    facingField: 'Разворот',
    facingHint: 'На чётных страницах положение зеркально отражается (двусторонняя печать)',
    coverField: 'Первая страница — обложка',
    coverHint:
      'Сдвигает чередование на одну страницу: страница 2 сохраняет выбранное положение, а страница 1 (и нечётные страницы) получает зеркальное положение.',
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    removeAria: 'Убрать',
    positionField: 'Положение',
    formatField: 'Формат',
    sizeField: 'Размер',
    startPageField: 'Начать со страницы',
    startPageHint: 'Предыдущие страницы не нумеруются',
    firstNumberField: 'Первый номер',
    applyButton: 'Пронумеровать страницы',
    busyMessage: 'Нумерация страниц…',
    errorEncrypted: 'Этот файл защищён паролем и не может быть изменён.',
    errorGeneric: 'Не удалось пронумеровать этот PDF. Убедитесь, что это действительно исправный PDF.',
  },
  zh: {
    positionOptions: [
      { value: 'bas-centre', label: '底部居中' },
      { value: 'bas-droite', label: '右下' },
      { value: 'bas-gauche', label: '左下' },
      { value: 'haut-centre', label: '顶部居中' },
      { value: 'haut-gauche', label: '左上' },
      { value: 'haut-droite', label: '右上' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: '第 1 页，共 N 页' },
      { value: 'personnalise', label: '自定义' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `第 ${n} 页，共 ${total} 页`
        default:
          return `${n}`
      }
    },
    customFormatField: '自定义格式',
    customFormatHint: '{n} = 页码，{total} = 文档的总页数',
    customFormatPlaceholder: '第 {n} 页，共 {total} 页',
    policeField: '字体',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: '颜色',
    marginField: '边距',
    marginHint: '距页面边缘的距离，单位为毫米',
    endPageField: '结束于第几页',
    endPageHint: '留空表示直到最后一页',
    facingField: '对页排版',
    facingHint: '偶数页的页码位置镜像对称（用于双面打印）',
    coverField: '第一页为封面',
    coverHint:
      '把交替顺序错开一页：第 2 页保持所选的位置，第 1 页（以及奇数页）则取其镜像位置。',
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    removeAria: '移除',
    positionField: '位置',
    formatField: '格式',
    sizeField: '大小',
    startPageField: '从第几页开始',
    startPageHint: '之前的页面不加页码',
    firstNumberField: '起始页码',
    applyButton: '添加页码',
    busyMessage: '正在添加页码…',
    errorEncrypted: '此文件受密码保护，无法修改。',
    errorGeneric: '无法为此 PDF 添加页码。请确认它是有效的 PDF。',
  },
  pl: {
    positionOptions: [
      { value: 'bas-centre', label: 'Na dole, na środku' },
      { value: 'bas-droite', label: 'Na dole, po prawej' },
      { value: 'bas-gauche', label: 'Na dole, po lewej' },
      { value: 'haut-centre', label: 'U góry, na środku' },
      { value: 'haut-gauche', label: 'U góry, po lewej' },
      { value: 'haut-droite', label: 'U góry, po prawej' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Strona 1 z N' },
      { value: 'personnalise', label: 'Niestandardowy' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Strona ${n} z ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Format niestandardowy',
    customFormatHint: '{n} = numer strony, {total} = liczba stron dokumentu',
    customFormatPlaceholder: 'Strona {n} z {total}',
    policeField: 'Czcionka',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Kolor',
    marginField: 'Margines',
    marginHint: 'Odległość od krawędzi, w milimetrach',
    endPageField: 'Zakończ na stronie',
    endPageHint: 'Puste = do ostatniej strony',
    facingField: 'Strony naprzeciwległe',
    facingHint: 'Strony parzyste używają pozycji lustrzanej (druk dwustronny)',
    coverField: 'Pierwsza strona = okładka',
    coverHint:
      'Przesuwa naprzemienność o jedną stronę: strona 2 zachowuje wybraną pozycję, strona 1 (i strony nieparzyste) otrzymują pozycję lustrzaną.',
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    removeAria: 'Usuń',
    positionField: 'Pozycja',
    formatField: 'Format',
    sizeField: 'Rozmiar',
    startPageField: 'Zacznij od strony',
    startPageHint: 'Wcześniejsze strony nie są numerowane',
    firstNumberField: 'Pierwszy numer',
    applyButton: 'Numeruj strony',
    busyMessage: 'Numerowanie stron…',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go zmienić.',
    errorGeneric: 'Nie udało się ponumerować tego pliku PDF. Sprawdź, czy to prawidłowy plik PDF.',
  },
  tr: {
    positionOptions: [
      { value: 'bas-centre', label: 'Altta, ortada' },
      { value: 'bas-droite', label: 'Altta, sağda' },
      { value: 'bas-gauche', label: 'Altta, solda' },
      { value: 'haut-centre', label: 'Üstte, ortada' },
      { value: 'haut-gauche', label: 'Üstte, solda' },
      { value: 'haut-droite', label: 'Üstte, sağda' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'N’den sayfa 1' },
      { value: 'personnalise', label: 'Özel' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `${total}’den sayfa ${n}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Özel biçim',
    customFormatHint: '{n} = sayfa numarası, {total} = belgenin sayfa sayısı',
    customFormatPlaceholder: '{total}’den sayfa {n}',
    policeField: 'Yazı tipi',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Renk',
    marginField: 'Kenar boşluğu',
    marginHint: 'Kenara olan mesafe, milimetre olarak',
    endPageField: 'Şu sayfada bitir',
    endPageHint: 'Boş = son sayfaya kadar',
    facingField: 'Karşılıklı sayfalar',
    facingHint: 'Çift sayfalar aynalanmış konumu kullanır (çift taraflı baskı)',
    coverField: 'İlk sayfa = kapak',
    coverHint:
      'Dönüşümü bir sayfa kaydırır: sayfa 2 seçilen konumu korur, sayfa 1 (ve tek sayfalar) aynalanmış konumu alır.',
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropLabelReplace: 'PDF’i değiştir',
    removeAria: 'Kaldır',
    positionField: 'Konum',
    formatField: 'Biçim',
    sizeField: 'Boyut',
    startPageField: 'Şu sayfada başla',
    startPageHint: 'Önceki sayfalar numaralandırılmaz',
    firstNumberField: 'İlk numara',
    applyButton: 'Sayfaları numaralandır',
    busyMessage: 'Sayfalar numaralandırılıyor…',
    errorEncrypted: 'Bu dosya parola korumalı ve değiştirilemiyor.',
    errorGeneric: 'Bu PDF numaralandırılamadı. Geçerli bir PDF olduğundan emin olun.',
  },
  id: {
    positionOptions: [
      { value: 'bas-centre', label: 'Di bawah, tengah' },
      { value: 'bas-droite', label: 'Di bawah, kanan' },
      { value: 'bas-gauche', label: 'Di bawah, kiri' },
      { value: 'haut-centre', label: 'Di atas, tengah' },
      { value: 'haut-gauche', label: 'Di atas, kiri' },
      { value: 'haut-droite', label: 'Di atas, kanan' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Halaman 1 dari N' },
      { value: 'personnalise', label: 'Kustom' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Halaman ${n} dari ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Format kustom',
    customFormatHint: '{n} = nomor halaman, {total} = jumlah halaman dokumen',
    customFormatPlaceholder: 'Halaman {n} dari {total}',
    policeField: 'Font',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Warna',
    marginField: 'Margin',
    marginHint: 'Jarak ke tepi, dalam milimeter',
    endPageField: 'Berakhir di halaman',
    endPageHint: 'Kosong = sampai halaman terakhir',
    facingField: 'Halaman berhadapan',
    facingHint: 'Halaman genap menggunakan posisi cermin (cetak bolak-balik)',
    coverField: 'Halaman pertama = sampul',
    coverHint:
      'Menggeser pergantian satu halaman: halaman 2 mempertahankan posisi yang dipilih, halaman 1 (dan halaman ganjil) menerima posisi cermin.',
    dropLabel: 'Seret PDF Anda ke sini',
    dropLabelReplace: 'Ganti PDF',
    removeAria: 'Hapus',
    positionField: 'Posisi',
    formatField: 'Format',
    sizeField: 'Ukuran',
    startPageField: 'Mulai di halaman',
    startPageHint: 'Halaman sebelumnya tidak diberi nomor',
    firstNumberField: 'Nomor pertama',
    applyButton: 'Beri nomor halaman',
    busyMessage: 'Memberi nomor halaman…',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat diubah.',
    errorGeneric: 'PDF ini tidak dapat diberi nomor. Periksa apakah berkas ini PDF yang valid.',
  },
  nl: {
    positionOptions: [
      { value: 'bas-centre', label: 'Onder, gecentreerd' },
      { value: 'bas-droite', label: 'Onder, rechts' },
      { value: 'bas-gauche', label: 'Onder, links' },
      { value: 'haut-centre', label: 'Boven, gecentreerd' },
      { value: 'haut-gauche', label: 'Boven, links' },
      { value: 'haut-droite', label: 'Boven, rechts' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Pagina 1 van N' },
      { value: 'personnalise', label: 'Aangepast' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Pagina ${n} van ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Aangepast formaat',
    customFormatHint: '{n} = paginanummer, {total} = aantal pagina’s van het document',
    customFormatPlaceholder: 'Pagina {n} van {total}',
    policeField: 'Lettertype',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Kleur',
    marginField: 'Marge',
    marginHint: 'Afstand tot de rand, in millimeter',
    endPageField: 'Eindigen bij pagina',
    endPageHint: 'Leeg = tot de laatste pagina',
    facingField: 'Tegenoverliggende pagina’s',
    facingHint: 'Even pagina’s gebruiken de gespiegelde positie (dubbelzijdig afdrukken)',
    coverField: 'Eerste pagina = omslag',
    coverHint:
      'Verschuift de afwisseling met één pagina: pagina 2 behoudt de gekozen positie, pagina 1 (en de oneven pagina’s) krijgt de gespiegelde positie.',
    dropLabel: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'De PDF vervangen',
    removeAria: 'Verwijderen',
    positionField: 'Positie',
    formatField: 'Formaat',
    sizeField: 'Grootte',
    startPageField: 'Beginnen bij pagina',
    startPageHint: 'Eerdere pagina’s worden niet genummerd',
    firstNumberField: 'Eerste nummer',
    applyButton: 'Pagina’s nummeren',
    busyMessage: 'Pagina’s worden genummerd…',
    errorEncrypted: 'Dit bestand is beveiligd met een wachtwoord en kan niet worden gewijzigd.',
    errorGeneric: 'Deze PDF kon niet worden genummerd. Controleer of het een geldige PDF is.',
  },
  vi: {
    positionOptions: [
      { value: 'bas-centre', label: 'Dưới, giữa' },
      { value: 'bas-droite', label: 'Dưới, phải' },
      { value: 'bas-gauche', label: 'Dưới, trái' },
      { value: 'haut-centre', label: 'Trên, giữa' },
      { value: 'haut-gauche', label: 'Trên, trái' },
      { value: 'haut-droite', label: 'Trên, phải' },
    ],
    formatOptions: [
      { value: 'numero', label: '1' },
      { value: 'fraction', label: '1 / N' },
      { value: 'page-sur', label: 'Trang 1 trên N' },
      { value: 'personnalise', label: 'Tùy chỉnh' },
    ],
    formatLabel: (n, total, format) => {
      switch (format) {
        case 'fraction':
          return `${n} / ${total}`
        case 'page-sur':
          return `Trang ${n} trên ${total}`
        default:
          return `${n}`
      }
    },
    customFormatField: 'Định dạng tùy chỉnh',
    customFormatHint: '{n} = số trang, {total} = tổng số trang của tài liệu',
    customFormatPlaceholder: 'Trang {n} trên {total}',
    policeField: 'Phông chữ',
    policeOptions: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Times', label: 'Times' },
      { value: 'Courier', label: 'Courier' },
    ],
    colorField: 'Màu sắc',
    marginField: 'Lề',
    marginHint: 'Khoảng cách từ cạnh giấy, tính bằng milimét',
    endPageField: 'Kết thúc ở trang',
    endPageHint: 'Để trống = cho đến trang cuối cùng',
    facingField: 'Trang đối xứng',
    facingHint: 'Các trang chẵn dùng vị trí đối xứng gương (in hai mặt)',
    coverField: 'Trang đầu tiên = trang bìa',
    coverHint:
      'Dịch chuyển sự luân phiên đi một trang: trang 2 giữ vị trí đã chọn, trang 1 (và các trang lẻ) nhận vị trí đối xứng gương.',
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    removeAria: 'Xóa',
    positionField: 'Vị trí',
    formatField: 'Định dạng',
    sizeField: 'Cỡ chữ',
    startPageField: 'Bắt đầu từ trang',
    startPageHint: 'Các trang trước đó không được đánh số',
    firstNumberField: 'Số đầu tiên',
    applyButton: 'Đánh số trang',
    busyMessage: 'Đang đánh số trang…',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể chỉnh sửa.',
    errorGeneric: 'Không thể đánh số trang cho tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
  },
}

/**
 * Position en miroir pour l'impression recto verso : gauche ↔ droite, centre
 * inchangé.
 *
 * Sans couverture (comportement historique) : la page 1 (impaire) garde la
 * position choisie, la page 2 (paire) reçoit son miroir. Avec « Première
 * page = couverture », la page 1 est une page de garde qui ne fait pas
 * partie de l'alternance : c'est la page 2 qui garde la position choisie, et
 * les pages impaires (1, 3, 5…) reçoivent le miroir — l'alternance est
 * décalée d'une page.
 */
function positionEffective(
  position: Position,
  pageNumber: number,
  faceAFace: boolean,
  couverture: boolean,
): Position {
  if (!faceAFace) return position
  const miroir = couverture ? pageNumber % 2 !== 0 : pageNumber % 2 === 0
  if (!miroir) return position
  switch (position) {
    case 'haut-gauche':
      return 'haut-droite'
    case 'haut-droite':
      return 'haut-gauche'
    case 'bas-gauche':
      return 'bas-droite'
    case 'bas-droite':
      return 'bas-gauche'
    default:
      return position
  }
}

export default function PageNumbers() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [filename, setFilename] = useState('')
  const [progress, setProgress] = useState('')
  const [avertissementPolice, setAvertissementPolice] = useState('')

  const [position, setPosition] = useState<Position>('bas-centre')
  const [format, setFormat] = useState<Format>('numero')
  const [customFormat, setCustomFormat] = useState(t.customFormatPlaceholder)
  const [size, setSize] = useState(11)
  const [startPage, setStartPage] = useState(1)
  const [endPage, setEndPage] = useState<number | ''>('')
  const [firstNumber, setFirstNumber] = useState(1)
  const [police, setPolice] = useState<PoliceKey>('Helvetica')
  const [colorHex, setColorHex] = useState(COULEUR_DEFAUT)
  const [marginPt, setMarginPt] = useState(MARGIN_DEFAUT)
  const [faceAFace, setFaceAFace] = useState(false)
  const [couverture, setCouverture] = useState(false)

  const besoinsPolices = useBesoinsPolicesTexte(format === 'personnalise' ? customFormat : '')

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

  const apply = async () => {
    if (!file) return
    setState('working')
    setError('')
    setProgress(t.busyMessage)
    setAvertissementPolice('')
    try {
      const { rgb, StandardFonts } = await chargerPdfLib()
      const colorTuple = hexVersRgb01(colorHex)
      const numberColor = rgb(...colorTuple)
      const doc = await loadPdf(await readFileBytes(file))
      const pages = doc.getPages()
      const total = pages.length
      const from = Math.min(Math.max(1, Math.round(startPage)), total)
      const to = endPage === '' ? total : Math.min(Math.max(from, Math.round(Number(endPage))), total)
      const first = Math.max(1, Math.round(firstNumber))

      const calculerLabel = (pageNumber: number) => {
        const n = first + (pageNumber - from)
        return format === 'personnalise'
          ? customFormat.replace(/\{n\}/g, String(n)).replace(/\{total\}/g, String(total))
          : t.formatLabel(n, total, format)
      }

      // Police : un seul embed, réutilisé sur toutes les pages — seulement
      // pour un format que WinAnsi sait écrire. Un format personnalisé peut
      // contenir n'importe quelle écriture (polonais, grec, russe, arabe,
      // hébreu, chinois, japonais, coréen…) : moteur multi-écriture dans ce
      // cas, voir lib/filigrane.ts. Les chiffres substitués à {n}/{total}
      // restent WinAnsi quelle que soit la page, donc un seul examen suffit.
      let font: Awaited<ReturnType<typeof doc.embedFont>> | null = null
      let moteur: MoteurMultiScript | null = null
      if (estWinAnsi(calculerLabel(from))) {
        const polices: Record<PoliceKey, string> = {
          Helvetica: StandardFonts.Helvetica,
          Times: StandardFonts.TimesRoman,
          Courier: StandardFonts.Courier,
        }
        font = await doc.embedFont(polices[police])
      } else {
        moteur = await preparerMultiScript(
          doc,
          calculerLabel(from),
          { taille: size, couleur: { r: colorTuple[0], g: colorTuple[1], b: colorTuple[2] }, famille: familleDe(police) },
          { onPolice: (v, recus, tot) => setProgress(recus >= tot ? t.busyMessage : messageTelechargementPolice(lang, v, recus, tot)) },
        )
      }

      pages.forEach((page, idx) => {
        const pageNumber = idx + 1
        if (pageNumber < from || pageNumber > to) return
        const label = calculerLabel(pageNumber)
        const { width, height } = page.getSize()
        const textWidth = font ? font.widthOfTextAtSize(label, size) : moteur!.largeurTexte(label)
        const pos = positionEffective(position, pageNumber, faceAFace, couverture)

        let x: number
        let y: number
        switch (pos) {
          case 'bas-droite':
            x = width - marginPt - textWidth
            y = marginPt
            break
          case 'bas-gauche':
            x = marginPt
            y = marginPt
            break
          case 'haut-centre':
            x = width / 2 - textWidth / 2
            y = height - marginPt - size
            break
          case 'haut-gauche':
            x = marginPt
            y = height - marginPt - size
            break
          case 'haut-droite':
            x = width - marginPt - textWidth
            y = height - marginPt - size
            break
          default:
            x = width / 2 - textWidth / 2
            y = marginPt
        }

        if (font) page.drawText(label, { x, y, size, font, color: numberColor })
        else moteur!.dessinerTexte(page, rgb, label, x, y, {})
      })

      if (moteur && moteur.remplaces > 0) setAvertissementPolice(await messageCaracteresRemplaces(lang))

      setResult(await savePdf(doc))
      setFilename(`numerote-${baseName(file.name)}.pdf`)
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
            <OptionRow label={t.positionField}>
              <SelectField
                options={t.positionOptions}
                value={position}
                onChange={(e) => setPosition(e.target.value as Position)}
              />
            </OptionRow>

            <OptionRow label={t.facingField} hint={t.facingHint}>
              <input
                type="checkbox"
                checked={faceAFace}
                onChange={(e) => setFaceAFace(e.target.checked)}
                className="size-4 rounded border-ink-900/30 accent-gold-500"
              />
            </OptionRow>

            {faceAFace && (
              <OptionRow label={t.coverField} hint={t.coverHint}>
                <input
                  type="checkbox"
                  checked={couverture}
                  onChange={(e) => setCouverture(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            )}

            <OptionRow label={t.formatField}>
              <SelectField
                options={t.formatOptions}
                value={format}
                onChange={(e) => setFormat(e.target.value as Format)}
              />
            </OptionRow>

            {format === 'personnalise' && (
              <OptionRow label={t.customFormatField} hint={t.customFormatHint}>
                <TextField
                  value={customFormat}
                  onChange={(e) => setCustomFormat(e.target.value)}
                  placeholder={t.customFormatPlaceholder}
                  className="w-56"
                />
              </OptionRow>
            )}

            {format === 'personnalise' && <AnnoncePolices besoins={besoinsPolices} lang={lang} />}

            <OptionRow label={t.policeField}>
              <SelectField
                options={t.policeOptions}
                value={police}
                onChange={(e) => setPolice(e.target.value as PoliceKey)}
              />
            </OptionRow>

            <OptionRow label={t.colorField}>
              <input
                type="color"
                value={colorHex}
                onChange={(e) => setColorHex(e.target.value)}
                className="h-9 w-16 cursor-pointer rounded border border-ink-900/15"
              />
            </OptionRow>

            <OptionRow label={t.sizeField}>
              <NumberField
                min={6}
                max={48}
                value={size}
                onChange={(e) => {
                  const n = Number(e.target.value)
                  setSize(Number.isFinite(n) ? Math.min(48, Math.max(6, n)) : 6)
                }}
              />
            </OptionRow>

            <OptionRow label={t.marginField} hint={t.marginHint}>
              <NumberField
                min={0}
                step={0.1}
                value={Math.round((marginPt / PT_PAR_MM) * 10) / 10}
                onChange={(e) => {
                  const mm = Number(e.target.value)
                  setMarginPt(Number.isFinite(mm) ? Math.max(0, mm) * PT_PAR_MM : MARGIN_DEFAUT)
                }}
              />
            </OptionRow>

            <OptionRow label={t.startPageField} hint={t.startPageHint}>
              <NumberField
                min={1}
                value={startPage}
                onChange={(e) => setStartPage(Number(e.target.value))}
              />
            </OptionRow>

            <OptionRow label={t.endPageField} hint={t.endPageHint}>
              <NumberField
                min={1}
                value={endPage}
                onChange={(e) => {
                  const v = e.target.value
                  setEndPage(v === '' ? '' : Number(v))
                }}
              />
            </OptionRow>

            <OptionRow label={t.firstNumberField}>
              <NumberField
                min={0}
                value={firstNumber}
                onChange={(e) => setFirstNumber(Number(e.target.value))}
              />
            </OptionRow>
          </div>
        )}

        {file && (
          <Button onClick={apply} className="bouton-final self-center">
            {t.applyButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
