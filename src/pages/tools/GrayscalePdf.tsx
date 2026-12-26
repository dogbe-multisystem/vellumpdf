import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Contrast, FileText, Info, Loader2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import {
  baseName,
  closePdfJsDoc,
  downloadBlob,
  estErreurMotDePasse,
  formatBytes,
  openPdfJsDoc,
  readFileBytes,
  renderPageToCanvas,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { ErrorNote, OptionRow, ResultPanel, SegmentedControl, PanneauRamene } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'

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

const tool = getTool('niveaux-de-gris')!

/** Un PDF mesure ses pages en points typographiques : 72 points = 1 pouce. */
const POINTS_PAR_POUCE = 72
/** Garde-fou : au-delà, le navigateur refuse d'allouer le canvas. */
const COTE_MAX_PX = 6000
/** Largeur des vignettes avant/après. */
const LARGEUR_APERCU = 340
/**
 * 0,85 : au-dessus, le fichier gonfle sans gain visible sur une image sans
 * couleur ; en dessous, les contours de texte se cernent d'un halo.
 */
const QUALITE_JPEG = 0.85

type Dpi = '150' | '220' | '300'

/** Réduit un canvas à une largeur maximale, pour un aperçu léger. */
function downscaleCanvas(source: HTMLCanvasElement, maxWidth: number): HTMLCanvasElement {
  const scale = Math.min(1, maxWidth / source.width)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(source.width * scale))
  canvas.height = Math.max(1, Math.round(source.height * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('NO_CANVAS_CTX')
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height)
  return canvas
}

/**
 * Copie un canvas en niveaux de gris par luminance perçue (Rec. 601 :
 * 0,299 R + 0,587 V + 0,114 B). Une simple moyenne des trois canaux
 * éclaircirait les bleus et noircirait les verts — un logo vert deviendrait
 * presque noir, un ciel presque blanc.
 */
function toGrayscale(source: HTMLCanvasElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = source.width
  canvas.height = source.height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('NO_CANVAS_CTX')
  ctx.drawImage(source, 0, 0)

  const image = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const d = image.data
  for (let i = 0; i < d.length; i += 4) {
    const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]
    d[i] = y
    d[i + 1] = y
    d[i + 2] = y
  }
  ctx.putImageData(image, 0, 0)
  return canvas
}

/** Encode un canvas en JPEG (octets bruts, pour embedJpg). */
function canvasToJpegBytes(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('JPEG_ENCODE_FAILED'))
          return
        }
        blob
          .arrayBuffer()
          .then((buf) => resolve(new Uint8Array(buf)))
          .catch(reject)
      },
      'image/jpeg',
      quality,
    )
  })
}

interface Copy {
  dropLabelInitial: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  dpiLabel: string
  dpiHint: string
  dpiOptions: { value: Dpi; label: string }[]
  dpiNotes: Record<Dpi, string>
  beforeLabel: string
  afterLabel: string
  rasterTitle: string
  rasterText: string
  ocrSuggestion: string
  ocrLink: string
  applyLabel: string
  busyProcessing: string
  pageInfo: (current: number, total: number) => string
  weightLine: (avant: string, apres: string) => string
  encryptedError: string
  openError: string
  applyError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    dpiLabel: 'Définition',
    dpiHint: 'Plus la définition est haute, plus le rendu est fin et le fichier lourd.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Fichier le plus léger, lecture à l’écran et impression de brouillon.',
      '220': 'Équilibre recommandé : texte net à l’impression, poids raisonnable.',
      '300': 'Qualité d’impression professionnelle ; comptez un fichier environ deux fois plus lourd qu’à 220 dpi.',
    },
    beforeLabel: 'Avant',
    afterLabel: 'Après',
    rasterTitle: 'Le document produit est une image',
    rasterText:
      'La conversion redessine chaque page en image : le texte n’est donc plus sélectionnable ni cherchable dans le fichier obtenu. Les formulaires, liens et signets ne sont pas conservés.',
    ocrSuggestion: 'Pour retrouver un texte cherchable, passez le résultat par la reconnaissance de texte.',
    ocrLink: 'Aller à l’OCR',
    applyLabel: 'Convertir en niveaux de gris',
    busyProcessing: 'Conversion de vos pages…',
    pageInfo: (c, total) => `Page ${c} sur ${total}`,
    weightLine: (avant, apres) => `${avant} à l’origine, ${apres} après conversion`,
    encryptedError: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    openError: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    applyError: 'Impossible de convertir ce document. Réessayez.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihr PDF hier ab',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    dpiLabel: 'Auflösung',
    dpiHint: 'Je höher die Auflösung, desto feiner die Darstellung und desto grösser die Datei.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Kleinste Datei, geeignet für die Bildschirmlektüre und Entwurfsdrucke.',
      '220': 'Empfohlener Kompromiss: sauberer Text im Druck, vernünftige Grösse.',
      '300': 'Professionelle Druckqualität; die Datei wird rund doppelt so gross wie bei 220 dpi.',
    },
    beforeLabel: 'Vorher',
    afterLabel: 'Nachher',
    rasterTitle: 'Das erzeugte Dokument ist ein Bild',
    rasterText:
      'Bei der Umwandlung wird jede Seite neu als Bild gezeichnet: Der Text lässt sich in der erzeugten Datei weder markieren noch durchsuchen. Formulare, Links und Lesezeichen bleiben nicht erhalten.',
    ocrSuggestion: 'Für durchsuchbaren Text lassen Sie das Ergebnis anschliessend durch die Texterkennung laufen.',
    ocrLink: 'Zur Texterkennung',
    applyLabel: 'In Graustufen umwandeln',
    busyProcessing: 'Ihre Seiten werden umgewandelt…',
    pageInfo: (c, total) => `Seite ${c} von ${total}`,
    weightLine: (avant, apres) => `${avant} ursprünglich, ${apres} nach der Umwandlung`,
    encryptedError: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    openError: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    applyError: 'Dieses Dokument kann nicht umgewandelt werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabelInitial: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    dpiLabel: 'Risoluzione',
    dpiHint: 'Più la risoluzione è alta, più la resa è fine e il file pesante.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'File più leggero, adatto alla lettura a schermo e alle stampe di bozza.',
      '220': 'Equilibrio consigliato: testo nitido in stampa, peso ragionevole.',
      '300': 'Qualità di stampa professionale; il file risulta circa due volte più pesante che a 220 dpi.',
    },
    beforeLabel: 'Prima',
    afterLabel: 'Dopo',
    rasterTitle: 'Il documento prodotto è un’immagine',
    rasterText:
      'La conversione ridisegna ogni pagina come immagine: nel file ottenuto il testo non è più selezionabile né ricercabile. Moduli, collegamenti e segnalibri non vengono conservati.',
    ocrSuggestion: 'Per ritrovare un testo ricercabile, faccia passare il risultato dal riconoscimento del testo.',
    ocrLink: 'Vada all’OCR',
    applyLabel: 'Converti in scala di grigi',
    busyProcessing: 'Conversione delle Sue pagine in corso…',
    pageInfo: (c, total) => `Pagina ${c} di ${total}`,
    weightLine: (avant, apres) => `${avant} all’origine, ${apres} dopo la conversione`,
    encryptedError: 'Questo PDF è protetto da password e non può essere aperto.',
    openError: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    applyError: 'Impossibile convertire questo documento. Riprovi.',
  },
  en: {
    dropLabelInitial: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    dpiLabel: 'Resolution',
    dpiHint: 'The higher the resolution, the finer the rendering and the heavier the file.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Lightest file, suited to on-screen reading and draft printing.',
      '220': 'Recommended balance: crisp text in print, reasonable file size.',
      '300': 'Professional print quality; expect a file about twice as heavy as at 220 dpi.',
    },
    beforeLabel: 'Before',
    afterLabel: 'After',
    rasterTitle: 'The document produced is an image',
    rasterText:
      'The conversion redraws every page as an image: text in the resulting file can no longer be selected or searched. Forms, links and bookmarks are not preserved.',
    ocrSuggestion: 'To get searchable text back, run the result through text recognition.',
    ocrLink: 'Go to OCR',
    applyLabel: 'Convert to grayscale',
    busyProcessing: 'Converting your pages…',
    pageInfo: (c, total) => `Page ${c} of ${total}`,
    weightLine: (avant, apres) => `${avant} originally, ${apres} after conversion`,
    encryptedError: 'This PDF is password-protected and cannot be opened.',
    openError: 'This file cannot be opened. Check that it is a valid PDF.',
    applyError: 'This document cannot be converted. Try again.',
  },
  es: {
    dropLabelInitial: 'Suelte su PDF aquí',
    dropLabelReplace: 'Reemplazar el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageWord: (n) => (n === 1 ? 'página' : 'páginas'),
    dpiLabel: 'Resolución',
    dpiHint: 'Cuanto más alta es la resolución, más fino es el resultado y más pesado el archivo.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Archivo más ligero, adecuado para la lectura en pantalla y las impresiones de borrador.',
      '220': 'Equilibrio recomendado: texto nítido en la impresión, peso razonable.',
      '300': 'Calidad de impresión profesional; cuente con un archivo aproximadamente el doble de pesado que a 220 dpi.',
    },
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    rasterTitle: 'El documento producido es una imagen',
    rasterText:
      'La conversión vuelve a dibujar cada página como imagen: el texto ya no se puede seleccionar ni buscar en el archivo obtenido. Los formularios, enlaces y marcadores no se conservan.',
    ocrSuggestion: 'Para recuperar un texto buscable, pase el resultado por el reconocimiento de texto.',
    ocrLink: 'Ir al OCR',
    applyLabel: 'Convertir a escala de grises',
    busyProcessing: 'Convirtiendo sus páginas…',
    pageInfo: (c, total) => `Página ${c} de ${total}`,
    weightLine: (avant, apres) => `${avant} en origen, ${apres} tras la conversión`,
    encryptedError: 'Este PDF está protegido con contraseña y no puede abrirse.',
    openError: 'No se puede abrir este archivo. Compruebe que se trata de un PDF válido.',
    applyError: 'No se puede convertir este documento. Vuelva a intentarlo.',
  },
  pt: {
    dropLabelInitial: 'Solte o seu PDF aqui',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n === 1 ? 'página' : 'páginas'),
    dpiLabel: 'Resolução',
    dpiHint: 'Quanto maior a resolução, mais fino o resultado e mais pesado o arquivo.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Arquivo mais leve, adequado para leitura na tela e impressões de rascunho.',
      '220': 'Equilíbrio recomendado: texto nítido na impressão, peso razoável.',
      '300': 'Qualidade de impressão profissional; conte com um arquivo cerca de duas vezes mais pesado do que a 220 dpi.',
    },
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
    rasterTitle: 'O documento gerado é uma imagem',
    rasterText:
      'A conversão redesenha cada página como imagem: o texto não pode mais ser selecionado nem pesquisado no arquivo obtido. Formulários, links e marcadores não são mantidos.',
    ocrSuggestion: 'Para recuperar um texto pesquisável, passe o resultado pelo reconhecimento de texto.',
    ocrLink: 'Ir para o OCR',
    applyLabel: 'Converter para tons de cinza',
    busyProcessing: 'Convertendo as suas páginas…',
    pageInfo: (c, total) => `Página ${c} de ${total}`,
    weightLine: (avant, apres) => `${avant} na origem, ${apres} após a conversão`,
    encryptedError: 'Este PDF está protegido por senha e não pode ser aberto.',
    openError: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    applyError: 'Não foi possível converter este documento. Tente novamente.',
  },
  hi: {
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    dpiLabel: 'रिज़ॉल्यूशन',
    dpiHint: 'रिज़ॉल्यूशन जितना ऊँचा, नतीजा उतना महीन और फ़ाइल उतनी भारी।',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'सबसे हल्की फ़ाइल, स्क्रीन पर पढ़ने और ड्राफ़्ट प्रिंट के लिए।',
      '220': 'अनुशंसित संतुलन: प्रिंट में साफ़ टेक्स्ट, ठीक-ठाक आकार।',
      '300': 'पेशेवर प्रिंट की गुणवत्ता; फ़ाइल 220 dpi की तुलना में लगभग दोगुनी भारी समझें।',
    },
    beforeLabel: 'पहले',
    afterLabel: 'बाद में',
    rasterTitle: 'बनने वाला दस्तावेज़ एक इमेज है',
    rasterText:
      'रूपांतरण हर पृष्ठ को इमेज के रूप में दोबारा बनाता है: इसलिए नतीजे में टेक्स्ट को चुना या खोजा नहीं जा सकता। फ़ॉर्म, लिंक और बुकमार्क नहीं रखे जाते।',
    ocrSuggestion: 'खोजने योग्य टेक्स्ट वापस पाने के लिए, नतीजे को टेक्स्ट पहचान से गुज़ारें।',
    ocrLink: 'OCR पर जाएँ',
    applyLabel: 'ग्रेस्केल में बदलें',
    busyProcessing: 'आपके पृष्ठ बदले जा रहे हैं…',
    pageInfo: (c, total) => `पृष्ठ ${c} / ${total}`,
    weightLine: (avant, apres) => `मूल रूप में ${avant}, रूपांतरण के बाद ${apres}`,
    encryptedError: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    openError: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    applyError: 'इस दस्तावेज़ को बदला नहीं जा सका। फिर से कोशिश करें।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    dpiLabel: 'الدقة',
    dpiHint: 'كلما ارتفعت الدقة صار العرض أدق وزاد حجم الملف.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'أخف ملف، للقراءة على الشاشة وطباعة المسودات.',
      '220': 'التوازن الموصى به: نص واضح عند الطباعة، وحجم معقول.',
      '300': 'جودة طباعة احترافية؛ توقّع ملفًا أثقل بنحو مرتين من ملف 220 dpi.',
    },
    beforeLabel: 'قبل',
    afterLabel: 'بعد',
    rasterTitle: 'المستند الناتج صورة',
    rasterText:
      'يعيد التحويل رسم كل صفحة كصورة: لذلك لا يبقى النص قابلًا للتحديد أو البحث في الملف الناتج. ولا تُحفظ النماذج ولا الروابط ولا الإشارات المرجعية.',
    ocrSuggestion: 'لاستعادة نص قابل للبحث، مرّر النتيجة على أداة التعرّف على النص.',
    ocrLink: 'الانتقال إلى OCR',
    applyLabel: 'التحويل إلى تدرجات الرمادي',
    busyProcessing: 'جارٍ تحويل صفحاتك…',
    pageInfo: (c, total) => `الصفحة ${c} من ${total}`,
    weightLine: (avant, apres) => `${avant} في الأصل، و${apres} بعد التحويل`,
    encryptedError: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    openError: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    applyError: 'تعذّر تحويل هذا المستند. أعد المحاولة.',
  },
  th: {
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    dpiLabel: 'ความละเอียด',
    dpiHint: 'ยิ่งความละเอียดสูง ภาพยิ่งละเอียดและไฟล์ยิ่งใหญ่',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'ไฟล์เบาที่สุด เหมาะกับการอ่านบนหน้าจอและพิมพ์ฉบับร่าง',
      '220': 'ความสมดุลที่แนะนำ ข้อความคมชัดเมื่อพิมพ์ ขนาดไฟล์เหมาะสม',
      '300': 'คุณภาพการพิมพ์ระดับมืออาชีพ ไฟล์จะใหญ่กว่าที่ 220 dpi ประมาณสองเท่า',
    },
    beforeLabel: 'ก่อน',
    afterLabel: 'หลัง',
    rasterTitle: 'เอกสารที่สร้างเป็นรูปภาพ',
    rasterText:
      'การแปลงวาดแต่ละหน้าใหม่เป็นรูปภาพ ข้อความในไฟล์ที่ได้จึงเลือกและค้นหาไม่ได้ แบบฟอร์ม ลิงก์ และบุ๊กมาร์กจะไม่ถูกเก็บไว้',
    ocrSuggestion: 'หากต้องการข้อความที่ค้นหาได้อีกครั้ง ให้นำผลลัพธ์ไปผ่านการรู้จำข้อความ',
    ocrLink: 'ไปที่ OCR',
    applyLabel: 'แปลงเป็นระดับสีเทา',
    busyProcessing: 'กำลังแปลงหน้าของคุณ…',
    pageInfo: (c, total) => `หน้า ${c} จาก ${total}`,
    weightLine: (avant, apres) => `ต้นฉบับ ${avant} หลังแปลง ${apres}`,
    encryptedError: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    openError: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    applyError: 'แปลงเอกสารนี้ไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    dpiLabel: '解像度',
    dpiHint: '解像度が高いほど仕上がりは細かくなりますが、ファイルは重くなります。',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'ファイルは軽く、画面での閲覧や下書き印刷に向いています。',
      '220': 'おすすめのバランス：印刷で文字が鮮明で、ファイルサイズも手ごろです。',
      '300': 'プロ品質の印刷向けです。ファイルは220 dpiの約2倍の重さになります。',
    },
    beforeLabel: '変換前',
    afterLabel: '変換後',
    rasterTitle: '作成されるドキュメントは画像です',
    rasterText:
      '変換では、各ページを画像として描き直します。得られたファイルでは、テキストの選択も検索もできなくなります。フォーム、リンク、しおりは保持されません。',
    ocrSuggestion: '検索できるテキストを取り戻すには、結果を文字認識に通してください。',
    ocrLink: 'OCRへ移動',
    applyLabel: 'グレースケールに変換',
    busyProcessing: 'ページを変換しています…',
    pageInfo: (c, total) => `${total}ページ中${c}ページ目`,
    weightLine: (avant, apres) => `元のサイズ ${avant}、変換後 ${apres}`,
    encryptedError: 'このPDFはパスワードで保護されているため、開けません。',
    openError: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    applyError: 'このドキュメントを変換できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    dpiLabel: 'Роздільна здатність',
    dpiHint: 'Що вища роздільна здатність, то тонший результат і важчий файл.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Легший файл, підходить для читання на екрані та чернеткового друку.',
      '220': 'Рекомендований баланс: чіткий текст під час друку, прийнятна вага.',
      '300': 'Якість професійного друку; розраховуйте на файл приблизно вдвічі важчий, ніж за 220 dpi.',
    },
    beforeLabel: 'До',
    afterLabel: 'Після',
    rasterTitle: 'Створений документ — це зображення',
    rasterText:
      'Конвертація перемальовує кожну сторінку як зображення: у створеному файлі текст більше не можна виділяти й шукати в ньому. Форми, посилання та закладки не зберігаються.',
    ocrSuggestion: 'Щоб відновити текст, придатний для пошуку, пропустіть результат через розпізнавання тексту.',
    ocrLink: 'Перейти до OCR',
    applyLabel: 'Конвертувати у відтінки сірого',
    busyProcessing: 'Конвертація Ваших сторінок…',
    pageInfo: (c, total) => `Сторінка ${c} із ${total}`,
    weightLine: (avant, apres) => `${avant} на початку, ${apres} після конвертації`,
    encryptedError: 'Цей PDF захищено паролем, і його не можна відкрити.',
    openError: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    applyError: 'Не вдалося конвертувати цей документ. Спробуйте ще раз.',
  },
  ko: {
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    dpiLabel: '해상도',
    dpiHint: '해상도가 높을수록 결과가 더 섬세해지고 파일은 더 커집니다.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': '파일이 가장 가벼우며 화면으로 읽거나 초안을 인쇄하기에 적합합니다.',
      '220': '권장하는 균형입니다: 인쇄했을 때 텍스트가 선명하고 용량도 적당합니다.',
      '300': '전문 인쇄 품질입니다. 220 dpi보다 파일이 약 두 배 커집니다.',
    },
    beforeLabel: '변환 전',
    afterLabel: '변환 후',
    rasterTitle: '만들어지는 문서는 이미지입니다',
    rasterText:
      '변환하면 각 페이지가 이미지로 다시 그려지므로, 결과 파일에서는 텍스트를 선택하거나 검색할 수 없습니다. 양식, 링크, 책갈피는 유지되지 않습니다.',
    ocrSuggestion: '검색 가능한 텍스트를 되살리려면 결과 파일을 텍스트 인식으로 처리하세요.',
    ocrLink: 'OCR로 이동',
    applyLabel: '회색조로 변환',
    busyProcessing: '페이지를 변환하는 중…',
    pageInfo: (c, total) => `${total}페이지 중 ${c}페이지`,
    weightLine: (avant, apres) => `원본 ${avant}, 변환 후 ${apres}`,
    encryptedError: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    openError: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    applyError: '이 문서를 변환할 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    dpiLabel: 'Разрешение',
    dpiHint: 'Чем выше разрешение, тем тоньше результат и тяжелее файл.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Самый лёгкий файл: чтение с экрана и черновая печать.',
      '220': 'Рекомендуемый баланс: чёткий текст при печати, разумный вес.',
      '300': 'Качество профессиональной печати; файл получается примерно вдвое тяжелее, чем при 220 dpi.',
    },
    beforeLabel: 'До',
    afterLabel: 'После',
    rasterTitle: 'Созданный документ — изображение',
    rasterText:
      'Преобразование перерисовывает каждую страницу как изображение: поэтому в полученном файле текст нельзя ни выделять, ни искать. Формы, ссылки и закладки не сохраняются.',
    ocrSuggestion: 'Чтобы вернуть текст, по которому можно искать, пропустите результат через распознавание текста.',
    ocrLink: 'Перейти к OCR',
    applyLabel: 'Преобразовать в оттенки серого',
    busyProcessing: 'Преобразование ваших страниц…',
    pageInfo: (c, total) => `Страница ${c} из ${total}`,
    weightLine: (avant, apres) => `Исходный размер ${avant}, после преобразования ${apres}`,
    encryptedError: 'Этот PDF защищён паролем и не может быть открыт.',
    openError: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    applyError: 'Не удалось преобразовать этот документ. Повторите попытку.',
  },
  zh: {
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    dpiLabel: '分辨率',
    dpiHint: '分辨率越高，效果越细腻，文件也越大。',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': '文件最小，适合在屏幕上阅读和草稿打印。',
      '220': '推荐的平衡之选：打印时文字清晰，文件大小适中。',
      '300': '专业打印的品质；文件大小大约是 220 dpi 的两倍。',
    },
    beforeLabel: '处理前',
    afterLabel: '处理后',
    rasterTitle: '生成的文档是图像',
    rasterText:
      '转换会把每一页重新绘制成图片：因此在生成的文件中，文字不能再被选中，也不能被搜索。表单、链接和书签不会保留。',
    ocrSuggestion: '若要恢复可搜索的文字，请把结果交给文字识别工具处理。',
    ocrLink: '前往 OCR',
    applyLabel: '转换为灰度',
    busyProcessing: '正在转换您的页面…',
    pageInfo: (c, total) => `第 ${c} 页，共 ${total} 页`,
    weightLine: (avant, apres) => `原始大小 ${avant}，转换后 ${apres}`,
    encryptedError: '此 PDF 受密码保护，无法打开。',
    openError: '无法打开此文件。请确认它是有效的 PDF。',
    applyError: '无法转换此文档。请重试。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    dpiLabel: 'Rozdzielczość',
    dpiHint: 'Im wyższa rozdzielczość, tym dokładniejszy wynik i cięższy plik.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Lżejszy plik, odpowiedni do czytania na ekranie i wydruków roboczych.',
      '220': 'Zalecana równowaga: ostry tekst na wydruku, rozsądna waga.',
      '300': 'Jakość druku profesjonalnego; licz się z plikiem około dwa razy cięższym niż przy 220 dpi.',
    },
    beforeLabel: 'Przed',
    afterLabel: 'Po',
    rasterTitle: 'Wygenerowany dokument jest obrazem',
    rasterText:
      'Konwersja odtwarza każdą stronę jako obraz: tekstu w uzyskanym pliku nie można już zaznaczyć ani wyszukać. Formularze, linki i zakładki nie są zachowane.',
    ocrSuggestion: 'Aby odzyskać przeszukiwalny tekst, przepuść wynik przez rozpoznawanie tekstu.',
    ocrLink: 'Przejdź do OCR',
    applyLabel: 'Przekonwertuj na odcienie szarości',
    busyProcessing: 'Konwertowanie stron…',
    pageInfo: (c, total) => `Strona ${c} z ${total}`,
    weightLine: (avant, apres) => `${avant} przed, ${apres} po konwersji`,
    encryptedError: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    openError: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    applyError: 'Nie udało się przekonwertować tego dokumentu. Spróbuj ponownie.',
  },
  tr: {
    dropLabelInitial: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    dpiLabel: 'Çözünürlük',
    dpiHint: 'Çözünürlük ne kadar yüksekse, sonuç o kadar ince ve dosya o kadar ağır olur.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Daha hafif dosya, ekranda okumaya ve taslak baskılara uygundur.',
      '220': 'Önerilen denge: baskıda net metin, makul ağırlık.',
      '300': 'Profesyonel baskı kalitesi; 220 dpi’ye göre yaklaşık iki kat daha ağır bir dosya bekleyin.',
    },
    beforeLabel: 'Önce',
    afterLabel: 'Sonra',
    rasterTitle: 'Oluşturulan belge bir görüntüdür',
    rasterText:
      'Dönüştürme her sayfayı görüntü olarak yeniden çizer: elde edilen dosyada metin artık seçilemez veya aranamaz. Formlar, bağlantılar ve yer imleri korunmaz.',
    ocrSuggestion: 'Aranabilir bir metin elde etmek için sonucu metin tanımadan geçirin.',
    ocrLink: 'OCR’a git',
    applyLabel: 'Gri tonlamaya dönüştür',
    busyProcessing: 'Sayfalarınız dönüştürülüyor…',
    pageInfo: (c, total) => `${total} sayfadan ${c}.`,
    weightLine: (avant, apres) => `Kaynakta ${avant}, dönüştürmeden sonra ${apres}`,
    encryptedError: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    openError: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    applyError: 'Bu belge dönüştürülemedi. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: (n) => (n === 1 ? 'halaman' : 'halaman'),
    dpiLabel: 'Resolusi',
    dpiHint: 'Semakin tinggi resolusinya, semakin halus hasilnya dan semakin besar ukuran berkas.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Berkas paling ringan, cocok untuk dibaca di layar dan cetakan draf.',
      '220': 'Keseimbangan yang disarankan: teks tajam saat dicetak, ukuran berkas wajar.',
      '300': 'Kualitas cetak profesional; perkirakan ukuran berkas sekitar dua kali lebih besar dibanding 220 dpi.',
    },
    beforeLabel: 'Sebelum',
    afterLabel: 'Sesudah',
    rasterTitle: 'Dokumen yang dihasilkan berupa gambar',
    rasterText:
      'Konversi ini menggambar ulang setiap halaman sebagai gambar: teks pada berkas hasil tidak lagi dapat dipilih maupun dicari. Formulir, tautan, dan markah tidak dipertahankan.',
    ocrSuggestion: 'Untuk mendapatkan kembali teks yang dapat dicari, proses hasilnya melalui pengenalan teks.',
    ocrLink: 'Buka OCR',
    applyLabel: 'Konversi ke skala abu-abu',
    busyProcessing: 'Mengonversi halaman Anda…',
    pageInfo: (c, total) => `Halaman ${c} dari ${total}`,
    weightLine: (avant, apres) => `${avant} semula, ${apres} setelah konversi`,
    encryptedError: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    openError: 'Berkas ini tidak dapat dibuka. Pastikan berkas ini PDF yang valid.',
    applyError: 'Dokumen ini tidak dapat dikonversi. Coba lagi.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n === 1 ? 'pagina' : 'pagina’s'),
    dpiLabel: 'Resolutie',
    dpiHint: 'Hoe hoger de resolutie, hoe fijner het resultaat en hoe zwaarder het bestand.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Lichter bestand, geschikt voor lezen op scherm en klad-afdrukken.',
      '220': 'Aanbevolen balans: scherpe tekst bij het afdrukken, redelijk bestandsformaat.',
      '300': 'Professionele afdrukkwaliteit; reken op een bestand dat ongeveer twee keer zo zwaar is als bij 220 dpi.',
    },
    beforeLabel: 'Voor',
    afterLabel: 'Na',
    rasterTitle: 'Het gegenereerde document is een afbeelding',
    rasterText:
      'De conversie tekent elke pagina opnieuw als afbeelding: de tekst kan in het verkregen bestand niet meer worden geselecteerd of doorzocht. Formulieren, links en bladwijzers blijven niet behouden.',
    ocrSuggestion: 'Gebruik tekstherkenning op het resultaat om een doorzoekbare tekst terug te krijgen.',
    ocrLink: 'Naar OCR',
    applyLabel: 'Naar grijstinten converteren',
    busyProcessing: 'Uw pagina’s worden geconverteerd…',
    pageInfo: (c, total) => `Pagina ${c} van ${total}`,
    weightLine: (avant, apres) => `${avant} oorspronkelijk, ${apres} na conversie`,
    encryptedError: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden geopend.',
    openError: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    applyError: 'Dit document kan niet worden geconverteerd. Probeer het opnieuw.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: (_n) => 'trang',
    dpiLabel: 'Độ phân giải',
    dpiHint: 'Độ phân giải càng cao, kết quả càng nét và tệp càng nặng.',
    dpiOptions: [
      { value: '150', label: '150 dpi' },
      { value: '220', label: '220 dpi' },
      { value: '300', label: '300 dpi' },
    ],
    dpiNotes: {
      '150': 'Tệp nhẹ nhất, phù hợp để đọc trên màn hình và in bản nháp.',
      '220': 'Mức cân bằng khuyến nghị: văn bản sắc nét khi in, dung lượng hợp lý.',
      '300': 'Chất lượng in ấn chuyên nghiệp; tệp sẽ nặng gấp khoảng hai lần so với 220 dpi.',
    },
    beforeLabel: 'Trước',
    afterLabel: 'Sau',
    rasterTitle: 'Tài liệu tạo ra là một hình ảnh',
    rasterText:
      'Quá trình chuyển đổi vẽ lại mỗi trang thành hình ảnh: văn bản trong tệp kết quả không còn thể chọn hay tìm kiếm được nữa. Biểu mẫu, liên kết và dấu trang không được giữ lại.',
    ocrSuggestion: 'Để lấy lại văn bản có thể tìm kiếm, hãy đưa kết quả qua công cụ nhận dạng văn bản.',
    ocrLink: 'Đi tới OCR',
    applyLabel: 'Chuyển sang thang độ xám',
    busyProcessing: 'Đang chuyển đổi các trang của bạn…',
    pageInfo: (c, total) => `Trang ${c} trên ${total}`,
    weightLine: (avant, apres) => `${avant} ban đầu, ${apres} sau khi chuyển đổi`,
    encryptedError: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    openError: 'Không thể mở tệp này. Hãy kiểm tra đây có phải là tệp PDF hợp lệ không.',
    applyError: 'Không thể chuyển đổi tài liệu này. Hãy thử lại.',
  },
}

export default function GrayscalePdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [dpi, setDpi] = useState<Dpi>('220')
  const [beforeUrl, setBeforeUrl] = useState('')
  const [afterUrl, setAfterUrl] = useState('')
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [result, setResult] = useState<Uint8Array | null>(null)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const docRef = useRef<any>(null)

  const closeDoc = async () => {
    if (docRef.current) {
      await closePdfJsDoc(docRef.current)
      docRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      void closeDoc()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleFile = async (file: File) => {
    setError('')
    await closeDoc()
    try {
      const bytes = await readFileBytes(file)
      const doc = await openPdfJsDoc(bytes)
      docRef.current = doc
      setPageCount(doc.numPages)

      // L'aperçu tourne sur une version réduite de la première page : la
      // pleine résolution ne se justifie qu'au moment de la conversion.
      const rendu = await renderPageToCanvas(doc, 0, 150 / POINTS_PAR_POUCE)
      const apercu = downscaleCanvas(rendu.canvas, LARGEUR_APERCU)
      setBeforeUrl(apercu.toDataURL('image/png'))
      setAfterUrl(toGrayscale(apercu).toDataURL('image/png'))

      setFileMeta({ name: file.name, size: file.size })
      setResult(null)
      setState('ready')
    } catch (e) {
      setError(estErreurMotDePasse(e) ? t.encryptedError : t.openError)
      setState('idle')
    }
  }

  const reset = () => {
    void closeDoc()
    setFileMeta(null)
    setPageCount(0)
    setBeforeUrl('')
    setAfterUrl('')
    setResult(null)
    setError('')
    setProgress({ current: 0, total: 0 })
    setState('idle')
  }

  const apply = async () => {
    const doc = docRef.current
    if (!doc) return
    setState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const outDoc = await PDFDocument.create()
      const voulue = parseInt(dpi, 10) / POINTS_PAR_POUCE

      for (let i = 0; i < pageCount; i++) {
        setProgress({ current: i + 1, total: pageCount })
        // Laisse le navigateur peindre la progression avant la page suivante.
        await new Promise<void>((resolve) => setTimeout(resolve, 0))

        const page = await doc.getPage(i + 1)
        const basePt = page.getViewport({ scale: 1 })
        const plafond = COTE_MAX_PX / Math.max(basePt.width, basePt.height)
        const rendu = await renderPageToCanvas(doc, i, Math.min(voulue, plafond))

        const gris = toGrayscale(rendu.canvas)
        const jpeg = await canvasToJpegBytes(gris, QUALITE_JPEG)
        const image = await outDoc.embedJpg(jpeg)
        // La page de sortie garde les dimensions d'origine, en points : c'est
        // le lecteur qui remet l'image à l'échelle.
        const sortie = outDoc.addPage([basePt.width, basePt.height])
        sortie.drawImage(image, { x: 0, y: 0, width: basePt.width, height: basePt.height })
      }

      setResult(await outDoc.save({ useObjectStreams: true }))
      setState('done')
    } catch {
      setError(t.applyError)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <PanneauRamene className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
          <Loader2 className="size-8 animate-spin text-gold-500" />
          <p className="text-sm font-medium text-ink-700">{t.busyProcessing}</p>
          {progress.total > 1 && (
            <p className="text-xs text-ink-500">{t.pageInfo(progress.current, progress.total)}</p>
          )}
        </PanneauRamene>
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `gris-${baseName(fileMeta.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <div className="flex max-w-sm flex-col gap-2 text-sm text-vellum-300">
              <p>
                {t.weightLine(
                  formatBytes(fileMeta.size, lang),
                  formatBytes(result.byteLength, lang),
                )}
              </p>
              <p>
                {t.ocrSuggestion}{' '}
                <Link
                  to={withLang('/outils/ocr', lang)}
                  className="font-semibold text-gold-300 underline decoration-gold-300/40 underline-offset-4 hover:text-gold-200"
                >
                  {t.ocrLink}
                </Link>
              </p>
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
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabelInitial}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{fileMeta.name}</p>
                <p className="text-xs text-ink-500">
                  {formatBytes(fileMeta.size, lang)} — {pageCount} {t.pageWord(pageCount)}
                </p>
              </div>
            </div>

            {(beforeUrl || afterUrl) && (
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-2">
                  <p className="text-center text-xs font-semibold uppercase tracking-wide text-ink-500">
                    {t.beforeLabel}
                  </p>
                  <div className="overflow-hidden rounded-xl border border-ink-900/10 bg-vellum-200">
                    {beforeUrl && <img src={beforeUrl} alt="" className="w-full" />}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-center text-xs font-semibold uppercase tracking-wide text-ink-500">
                    {t.afterLabel}
                  </p>
                  <div className="overflow-hidden rounded-xl border border-gold-400/40 bg-vellum-200">
                    {afterUrl && <img src={afterUrl} alt="" className="w-full" />}
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <OptionRow label={t.dpiLabel} hint={t.dpiHint}>
                <SegmentedControl value={dpi} onChange={setDpi} options={t.dpiOptions} />
              </OptionRow>
              <p className="pt-3 text-xs text-ink-500">{t.dpiNotes[dpi]}</p>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-gold-400/30 bg-gold-400/8 px-4 py-3 text-sm text-ink-700">
              <Info className="mt-0.5 size-4 shrink-0 text-gold-600" />
              <div>
                <p className="font-semibold text-ink-900">{t.rasterTitle}</p>
                <p className="mt-1 text-ink-500">{t.rasterText}</p>
              </div>
            </div>

            <Button onClick={apply} className="bouton-final self-center">
              <Contrast className="size-4" />
              {t.applyLabel}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
