import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, ImageOff, Images, RefreshCw } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, getPdfJs, openPdfJsDoc, readFileBytes, closePdfJsDoc } from '../../lib/pdf'
import { chargerJszip } from '../../lib/bibliotheques'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('extraire-images')!

/**
 * En dessous de ce nombre de pixels sur un côté, l'objet « image » du PDF
 * est presque toujours un artefact de mise en page (dégradé d'un pixel de
 * large étiré en fond, puce vectorielle rasterisée…) plutôt qu'une vraie
 * image à extraire.
 */
const MIN_IMAGE_SIDE = 16

/** Le résolveur `page.objs.get` peut rester bloqué sur un objet corrompu. */
const OBJECT_RESOLVE_TIMEOUT_MS = 8000

interface FoundImage {
  /** Nom de l'objet PDF (ou clé synthétique pour une image inline). */
  key: string
  width: number
  height: number
  blob: Blob
  previewUrl: string
  filename: string
}

/**
 * Forme des objets image que pdf.js expose via `page.objs.get`, telle que
 * produite par son moteur interne : soit un bitmap déjà décodé par le
 * navigateur, soit des pixels bruts accompagnés d'un code `kind` (voir
 * `pdfjs.ImageKind`) qu'il faut ré-assembler en RGBA nous-mêmes.
 */
interface ResolvedImageObject {
  width?: number
  height?: number
  bitmap?: CanvasImageSource
  data?: Uint8ClampedArray | Uint8Array
  kind?: number
}

interface ImageKindConstants {
  GRAYSCALE_1BPP: number
  RGB_24BPP: number
  RGBA_32BPP: number
}

/**
 * Attend la résolution d'un objet image référencé par un opérateur
 * `paintImageXObject`. `page.objs.get` accepte un callback pour le cas — le
 * plus fréquent — où l'objet n'est pas encore prêt ; un délai de garde évite
 * qu'un objet jamais résolu ne bloque toute l'extraction.
 */
function resolveImageObject(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  page: any,
  objId: string,
): Promise<ResolvedImageObject> {
  return new Promise((resolve, reject) => {
    let settled = false
    const timer = setTimeout(() => {
      if (settled) return
      settled = true
      reject(new Error('object-resolve-timeout'))
    }, OBJECT_RESOLVE_TIMEOUT_MS)
    try {
      page.objs.get(objId, (value: ResolvedImageObject) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        resolve(value)
      })
    } catch (e) {
      if (settled) return
      settled = true
      clearTimeout(timer)
      reject(e instanceof Error ? e : new Error('object-resolve-failed'))
    }
  })
}

/**
 * Convertit les pixels bruts d'une image pdf.js (format `kind`) en RGBA.
 * Ces trois encodages sont les seuls que pdf.js produit lui-même — un code
 * absent (CMYK non converti, palette indexée…) fait échouer l'extraction de
 * cette image précise plutôt que d'en dessiner un rendu erroné.
 */
function toRgba(
  src: Uint8ClampedArray | Uint8Array,
  kind: number | undefined,
  width: number,
  height: number,
  imageKind: ImageKindConstants,
): Uint8ClampedArray<ArrayBuffer> | null {
  const out: Uint8ClampedArray<ArrayBuffer> = new Uint8ClampedArray(width * height * 4)

  if (kind === imageKind.RGBA_32BPP) {
    out.set(src.subarray(0, out.length))
    return out
  }

  if (kind === imageKind.RGB_24BPP) {
    for (let i = 0, j = 0; j < out.length; i += 3, j += 4) {
      out[j] = src[i]
      out[j + 1] = src[i + 1]
      out[j + 2] = src[i + 2]
      out[j + 3] = 255
    }
    return out
  }

  if (kind === imageKind.GRAYSCALE_1BPP) {
    // Chaque octet source encode 8 pixels (1 bit chacun), une ligne étant
    // toujours alignée sur un octet entier. Convention PDF DeviceGray :
    // bit à 0 -> noir, bit à 1 -> blanc.
    const rowBytes = (width + 7) >> 3
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const byte = src[y * rowBytes + (x >> 3)] ?? 0
        const bit = (byte >> (7 - (x & 7))) & 1
        const v = bit ? 255 : 0
        const j = (y * width + x) * 4
        out[j] = v
        out[j + 1] = v
        out[j + 2] = v
        out[j + 3] = 255
      }
    }
    return out
  }

  return null
}

/** Peint un objet image pdf.js résolu sur un canvas à sa résolution native. */
function paintResolvedImage(
  obj: ResolvedImageObject | null | undefined,
  imageKind: ImageKindConstants,
): HTMLCanvasElement | null {
  const width = obj?.width
  const height = obj?.height
  if (!obj || !width || !height) return null

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  // Cas le plus courant dans un navigateur récent : pdf.js a déjà décodé
  // l'image en ImageBitmap (JPEG, PNG…) — il ne reste qu'à la dessiner.
  if (obj.bitmap) {
    ctx.drawImage(obj.bitmap, 0, 0, width, height)
    return canvas
  }

  // Sinon, ce sont des pixels bruts (masques, images indexées ou en
  // niveaux de gris 1 bit) qu'il faut reconstituer en RGBA nous-mêmes.
  if (obj.data) {
    const rgba = toRgba(obj.data, obj.kind, width, height, imageKind)
    if (!rgba) return null
    ctx.putImageData(new ImageData(rgba, width, height), 0, 0)
    return canvas
  }

  return null
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('png-export-failed'))), 'image/png')
  })
}

interface Copy {
  dropLabel: string
  dropHint: string
  busyPreparing: string
  progressPage: (n: number, total: number) => string
  foundTitle: (n: number) => string
  downloadAll: (n: number) => string
  downloadOne: string
  dimensions: (w: number, h: number) => string
  restart: string
  noImagesTitle: string
  noImagesBody: string
  noImagesLink: string
  errorEncrypted: string
  errorReadFailed: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'Les images réellement intégrées sont détectées automatiquement',
    busyPreparing: 'Analyse du document en cours…',
    progressPage: (n, total) => `Page ${n} sur ${total}`,
    foundTitle: (n) => `${n} image${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''}`,
    downloadAll: (n) => `Télécharger tout (${n}) en ZIP`,
    downloadOne: 'Télécharger cette image',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Recommencer',
    noImagesTitle: 'Aucune image intégrée dans ce PDF',
    noImagesBody:
      'Ce document ne contient aucune image réellement intégrée dans son contenu — soit il ne contient que du texte, soit ses pages sont elles-mêmes de simples images (un scan, par exemple), auquel cas c’est la page entière qui est une image, pas une image posée sur la page. Pour exporter les pages elles-mêmes en image, utilisez plutôt l’outil « PDF vers images ».',
    noImagesLink: 'PDF vers images',
    errorEncrypted: 'Ce PDF est protégé par mot de passe et ne peut pas être analysé.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropHint: 'Die tatsächlich eingebetteten Bilder werden automatisch erkannt',
    busyPreparing: 'Dokument wird analysiert…',
    progressPage: (n, total) => `Seite ${n} von ${total}`,
    foundTitle: (n) => `${n} Bild${n > 1 ? 'er' : ''} gefunden`,
    downloadAll: (n) => `Alle (${n}) als ZIP herunterladen`,
    downloadOne: 'Dieses Bild herunterladen',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Neu starten',
    noImagesTitle: 'Keine eingebetteten Bilder in diesem PDF',
    noImagesBody:
      'Dieses Dokument enthält keine wirklich in den Inhalt eingebetteten Bilder — entweder besteht es nur aus Text, oder seine Seiten sind selbst schlicht Bilder (z. B. ein Scan): Dann ist die ganze Seite ein Bild, nicht ein Bild auf der Seite. Um die Seiten selbst als Bild zu exportieren, verwenden Sie stattdessen das Werkzeug «PDF in Bilder umwandeln».',
    noImagesLink: 'PDF in Bilder umwandeln',
    errorEncrypted: 'Dieses PDF ist passwortgeschützt und kann nicht analysiert werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropHint: 'Le immagini realmente incorporate vengono rilevate automaticamente',
    busyPreparing: 'Analisi del documento in corso…',
    progressPage: (n, total) => `Pagina ${n} di ${total}`,
    foundTitle: (n) => `${n} immagin${n > 1 ? 'i trovate' : 'e trovata'}`,
    downloadAll: (n) => `Scarichi tutto (${n}) in ZIP`,
    downloadOne: 'Scarichi questa immagine',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Ricominci',
    noImagesTitle: 'Nessuna immagine incorporata in questo PDF',
    noImagesBody:
      'Questo documento non contiene alcuna immagine realmente incorporata nel contenuto — o è composto solo da testo, oppure le sue pagine sono esse stesse semplici immagini (una scansione, ad esempio): in tal caso è l’intera pagina a essere un’immagine, non un’immagine posata sulla pagina. Per esportare le pagine stesse come immagine, utilizzi piuttosto lo strumento «Da PDF a immagini».',
    noImagesLink: 'Da PDF a immagini',
    errorEncrypted: 'Questo PDF è protetto da password e non può essere analizzato.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'Images that are actually embedded are detected automatically',
    busyPreparing: 'Analyzing the document…',
    progressPage: (n, total) => `Page ${n} of ${total}`,
    foundTitle: (n) => `${n} image${n > 1 ? 's' : ''} found`,
    downloadAll: (n) => `Download all (${n}) as ZIP`,
    downloadOne: 'Download this image',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Start over',
    noImagesTitle: 'No embedded images in this PDF',
    noImagesBody:
      'This document contains no image that is actually embedded in its content — either it consists only of text, or its pages are themselves plain images (a scan, for example), in which case the entire page is an image rather than an image placed on the page. To export the pages themselves as images, use the “PDF to images” tool instead.',
    noImagesLink: 'PDF to images',
    errorEncrypted: 'This PDF is password-protected and cannot be analyzed.',
    errorReadFailed: 'This PDF could not be read. Make sure it’s a valid file.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropHint: 'Las imágenes realmente incrustadas se detectan automáticamente',
    busyPreparing: 'Analizando el documento…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    foundTitle: (n) => `${n} imagen${n !== 1 ? 'es' : ''} encontrada${n !== 1 ? 's' : ''}`,
    downloadAll: (n) => `Descargar todo (${n}) en ZIP`,
    downloadOne: 'Descargar esta imagen',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Empezar de nuevo',
    noImagesTitle: 'Ninguna imagen incrustada en este PDF',
    noImagesBody:
      'Este documento no contiene ninguna imagen realmente incrustada en su contenido — o bien consta solo de texto, o bien sus páginas son ellas mismas simples imágenes (un escaneo, por ejemplo), en cuyo caso es toda la página la que es una imagen, y no una imagen colocada sobre la página. Para exportar las páginas mismas como imagen, utilice más bien la herramienta «PDF a imágenes».',
    noImagesLink: 'PDF a imágenes',
    errorEncrypted: 'Este PDF está protegido con contraseña y no puede analizarse.',
    errorReadFailed: 'No fue posible leer este PDF. Compruebe que se trate de un archivo válido.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropHint: 'As imagens realmente incorporadas são detectadas automaticamente',
    busyPreparing: 'Analisando o documento…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    foundTitle: (n) => `${n} ${n !== 1 ? 'imagens encontradas' : 'imagem encontrada'}`,
    downloadAll: (n) => `Baixar tudo (${n}) em ZIP`,
    downloadOne: 'Baixar esta imagem',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Recomeçar',
    noImagesTitle: 'Nenhuma imagem incorporada neste PDF',
    noImagesBody:
      'Este documento não contém nenhuma imagem realmente incorporada ao seu conteúdo — ou tem apenas texto, ou suas páginas são elas mesmas simples imagens (uma digitalização, por exemplo), caso em que é a página inteira que é uma imagem, e não uma imagem colocada sobre a página. Para exportar as próprias páginas como imagem, use a ferramenta «PDF para imagem».',
    noImagesLink: 'PDF para imagens',
    errorEncrypted: 'Este PDF está protegido por senha e não pode ser analisado.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'असल में जड़ी हुई इमेज अपने आप पहचान ली जाती हैं',
    busyPreparing: 'दस्तावेज़ का विश्लेषण हो रहा है…',
    progressPage: (n, total) => `पृष्ठ ${n} / ${total}`,
    foundTitle: (n) => (n === 1 ? '1 इमेज मिली' : `${n} इमेज मिलीं`),
    downloadAll: (n) => `सभी (${n}) ZIP में डाउनलोड करें`,
    downloadOne: 'यह इमेज डाउनलोड करें',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'फिर से शुरू करें',
    noImagesTitle: 'इस PDF में कोई जड़ी हुई इमेज नहीं है',
    noImagesBody:
      'इस दस्तावेज़ की सामग्री में असल में जड़ी हुई कोई इमेज नहीं है — या तो उसमें सिर्फ़ टेक्स्ट है, या उसके पृष्ठ खुद ही सादी इमेज हैं (जैसे कोई स्कैन), और तब पूरा पृष्ठ ही एक इमेज होता है, पृष्ठ पर रखी गई कोई इमेज नहीं। पृष्ठों को ही इमेज के रूप में एक्सपोर्ट करने के लिए “PDF से इमेज” टूल इस्तेमाल करें।',
    noImagesLink: 'PDF से इमेज',
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है और इसका विश्लेषण नहीं किया जा सकता।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'تُكتشف الصور المضمّنة فعليًا تلقائيًا',
    busyPreparing: 'جارٍ تحليل المستند…',
    progressPage: (n, total) => `الصفحة ${n} من ${total}`,
    foundTitle: (n) => `الصور التي عُثر عليها: ${n}`,
    downloadAll: (n) => `تنزيل الكل (${n}) في ملف ZIP`,
    downloadOne: 'تنزيل هذه الصورة',
    dimensions: (w, h) => `${w} × ${h} بكسل`,
    restart: 'البدء من جديد',
    noImagesTitle: 'لا توجد صور مضمّنة في ملف PDF هذا',
    noImagesBody:
      'لا يحتوي هذا المستند على أي صورة مضمّنة فعليًا في محتواه — فإما أنه يحتوي على نص فقط، وإما أن صفحاته نفسها مجرد صور (مسح ضوئي مثلًا)، وفي هذه الحالة تكون الصفحة كلها صورة، لا صورة موضوعة على الصفحة. ولتصدير الصفحات نفسها كصور، استخدم بدلًا من ذلك أداة «PDF إلى صور».',
    noImagesLink: 'PDF إلى صور',
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن تحليله.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'ระบบตรวจพบรูปภาพที่ฝังอยู่จริงโดยอัตโนมัติ',
    busyPreparing: 'กำลังวิเคราะห์เอกสาร…',
    progressPage: (n, total) => `หน้า ${n} จาก ${total}`,
    foundTitle: (n) => `พบรูปภาพ ${n} รูป`,
    downloadAll: (n) => `ดาวน์โหลดทั้งหมด (${n}) เป็น ZIP`,
    downloadOne: 'ดาวน์โหลดรูปภาพนี้',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'เริ่มใหม่',
    noImagesTitle: 'ไม่มีรูปภาพที่ฝังอยู่ใน PDF นี้',
    noImagesBody:
      'เอกสารนี้ไม่มีรูปภาพที่ฝังอยู่ในเนื้อหาจริง ๆ อาจเป็นเพราะมีเพียงข้อความ หรือเพราะหน้าของเอกสารเป็นรูปภาพเองทั้งหมด (เช่น ภาพสแกน) ซึ่งในกรณีนั้นทั้งหน้าเป็นรูปภาพ ไม่ใช่รูปภาพที่วางอยู่บนหน้า หากต้องการส่งออกหน้าเป็นรูปภาพ ให้ใช้เครื่องมือ “PDF เป็นรูปภาพ” แทน',
    noImagesLink: 'PDF เป็นรูปภาพ',
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่านและวิเคราะห์ไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropHint: '実際に埋め込まれている画像が、自動的に検出されます',
    busyPreparing: 'ドキュメントを解析しています…',
    progressPage: (n, total) => `${total}ページ中${n}ページ目`,
    foundTitle: (n) => `見つかった画像：${n}枚`,
    downloadAll: (n) => `すべてダウンロード（${n}）— ZIP`,
    downloadOne: 'この画像をダウンロード',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'やり直す',
    noImagesTitle: 'このPDFには、埋め込まれた画像がありません',
    noImagesBody:
      'このドキュメントには、コンテンツに実際に埋め込まれた画像がありません。テキストだけのドキュメントか、ページそのものが画像（たとえばスキャン）であるかのどちらかです。後者の場合、ページ上に置かれた画像ではなく、ページ全体が1枚の画像です。ページそのものを画像として書き出すには、「PDFを画像に変換」ツールを使ってください。',
    noImagesLink: 'PDFを画像に変換',
    errorEncrypted: 'このPDFはパスワードで保護されているため、解析できません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'Справді вбудовані зображення виявляються автоматично',
    busyPreparing: 'Аналіз документа…',
    progressPage: (n, total) => `Сторінка ${n} із ${total}`,
    foundTitle: (n) => `Знайдено зображень: ${n}`,
    downloadAll: (n) => `Завантажити все (${n}) у ZIP`,
    downloadOne: 'Завантажити це зображення',
    dimensions: (w, h) => `${w} × ${h} пікс.`,
    restart: 'Почати спочатку',
    noImagesTitle: 'У цьому PDF немає вбудованих зображень',
    noImagesBody:
      'Цей документ не містить жодного зображення, справді вбудованого в його вміст: або в ньому лише текст, або самі його сторінки є простими зображеннями (наприклад, скан), і тоді зображенням є вся сторінка, а не зображення, розміщене на сторінці. Щоб експортувати самі сторінки як зображення, скористайтеся інструментом «PDF у зображення».',
    noImagesLink: 'PDF у зображення',
    errorEncrypted: 'Цей PDF захищено паролем, і його не можна проаналізувати.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropHint: '실제로 포함된 이미지가 자동으로 감지됩니다',
    busyPreparing: '문서를 분석하는 중…',
    progressPage: (n, total) => `${total}페이지 중 ${n}페이지`,
    foundTitle: (n) => `찾은 이미지 ${n}개`,
    downloadAll: (n) => `모두 내려받기(${n}개), ZIP`,
    downloadOne: '이 이미지 내려받기',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: '다시 시작',
    noImagesTitle: '이 PDF에는 포함된 이미지가 없습니다',
    noImagesBody:
      '이 문서에는 콘텐츠에 실제로 포함된 이미지가 없습니다. 텍스트만 있거나, 페이지 자체가 이미지(예: 스캔본)이어서 페이지 위에 놓인 이미지가 아니라 페이지 전체가 이미지인 경우입니다. 페이지 자체를 이미지로 내보내려면 「PDF를 이미지로」 도구를 사용하세요.',
    noImagesLink: 'PDF를 이미지로',
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있어 분석할 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'Реально встроенные изображения определяются автоматически',
    busyPreparing: 'Идёт анализ документа…',
    progressPage: (n, total) => `Страница ${n} из ${total}`,
    foundTitle: (n) => `Найдено изображений: ${n}`,
    downloadAll: (n) => `Скачать все (${n}) в ZIP`,
    downloadOne: 'Скачать это изображение',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Начать заново',
    noImagesTitle: 'В этом PDF нет встроенных изображений',
    noImagesBody:
      'В этом документе нет изображений, реально встроенных в его содержимое: либо в нём только текст, либо сами его страницы — просто изображения (например, скан), и тогда изображением является вся страница, а не картинка, положенная на страницу. Чтобы экспортировать сами страницы как изображения, воспользуйтесь инструментом «PDF в изображения».',
    noImagesLink: 'PDF в изображения',
    errorEncrypted: 'Этот PDF защищён паролем и не может быть проанализирован.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '真正嵌入的图片会被自动检测出来',
    busyPreparing: '正在分析文档…',
    progressPage: (n, total) => `第 ${n} 页，共 ${total} 页`,
    foundTitle: (n) => `找到 ${n} 张图片`,
    downloadAll: (n) => `全部下载（${n}）为 ZIP`,
    downloadOne: '下载这张图片',
    dimensions: (w, h) => `${w} × ${h} 像素`,
    restart: '重新开始',
    noImagesTitle: '此 PDF 中没有嵌入的图片',
    noImagesBody:
      '此文档的内容中没有真正嵌入的图片——要么只有文字，要么它的页面本身就是图片（例如扫描件），这时整页就是一张图片，而不是放在页面上的图片。如果要把页面本身导出为图片，请改用“PDF 转图片”工具。',
    noImagesLink: 'PDF 转图片',
    errorEncrypted: '此 PDF 受密码保护，无法分析。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropHint: 'Rzeczywiście osadzone obrazy są wykrywane automatycznie',
    busyPreparing: 'Analizowanie dokumentu…',
    progressPage: (n, total) => `Strona ${n} z ${total}`,
    foundTitle: (n) => (n === 1 ? 'Znaleziono 1 obraz' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `Znaleziono ${n} obrazy` : `Znaleziono ${n} obrazów`),
    downloadAll: (n) => `Pobierz wszystko (${n}) jako ZIP`,
    downloadOne: 'Pobierz ten obraz',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Zacznij od nowa',
    noImagesTitle: 'Brak osadzonych obrazów w tym pliku PDF',
    noImagesBody:
      'Ten dokument nie zawiera żadnego obrazu rzeczywiście osadzonego w treści — albo zawiera wyłącznie tekst, albo jego strony same są zwykłymi obrazami (na przykład skan), a wtedy to cała strona jest obrazem, a nie obraz umieszczony na stronie. Aby wyeksportować same strony jako obraz, użyj narzędzia „PDF na obrazy”.',
    noImagesLink: 'PDF na obrazy',
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem i nie można go przeanalizować.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropHint: 'Gerçekten gömülü olan görseller otomatik olarak tespit edilir',
    busyPreparing: 'Belge inceleniyor…',
    progressPage: (n, total) => `${total} sayfadan ${n}.`,
    foundTitle: (n) => `${n} görsel bulundu`,
    downloadAll: (n) => `Tümünü indir (${n}) ZIP olarak`,
    downloadOne: 'Bu görseli indir',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Yeniden başla',
    noImagesTitle: 'Bu PDF’te gömülü görsel yok',
    noImagesBody:
      'Bu belge, içeriğine gerçekten gömülü hiçbir görsel içermiyor — ya yalnızca metin içeriyor ya da sayfaları kendileri birer görüntü (örneğin bir tarama), bu durumda görsel olan sayfanın üzerine yerleştirilmiş bir görsel değil, sayfanın tamamıdır. Sayfaların kendisini görsel olarak dışa aktarmak için «PDF’ten görsele» aracını kullanın.',
    noImagesLink: 'PDF’ten görsele',
    errorEncrypted: 'Bu PDF parola ile korunuyor ve incelenemiyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropHint: 'Gambar yang benar-benar tertanam akan terdeteksi secara otomatis',
    busyPreparing: 'Menganalisis dokumen…',
    progressPage: (n, total) => `Halaman ${n} dari ${total}`,
    foundTitle: (n) => `${n} gambar ditemukan`,
    downloadAll: (n) => `Unduh semua (${n}) dalam ZIP`,
    downloadOne: 'Unduh gambar ini',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Mulai ulang',
    noImagesTitle: 'Tidak ada gambar tertanam dalam PDF ini',
    noImagesBody:
      'Dokumen ini tidak berisi gambar yang benar-benar tertanam dalam kontennya — baik karena hanya berisi teks, atau karena halamannya sendiri berupa gambar biasa (hasil pindaian, misalnya), yang berarti seluruh halaman adalah sebuah gambar, bukan gambar yang ditempatkan di atas halaman. Untuk mengekspor halaman itu sendiri sebagai gambar, gunakan alat «PDF ke gambar».',
    noImagesLink: 'PDF ke gambar',
    errorEncrypted: 'PDF ini dilindungi kata sandi dan tidak dapat dianalisis.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Pastikan berkas ini valid.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'Werkelijk ingesloten afbeeldingen worden automatisch gedetecteerd',
    busyPreparing: 'Document wordt geanalyseerd…',
    progressPage: (n, total) => `Pagina ${n} van ${total}`,
    foundTitle: (n) => `${n} ${n !== 1 ? 'afbeeldingen gevonden' : 'afbeelding gevonden'}`,
    downloadAll: (n) => `Alles downloaden (${n}) als ZIP`,
    downloadOne: 'Deze afbeelding downloaden',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Opnieuw beginnen',
    noImagesTitle: 'Geen ingesloten afbeeldingen in deze PDF',
    noImagesBody:
      'Dit document bevat geen enkele afbeelding die werkelijk in de inhoud is ingesloten — ofwel bevat het alleen tekst, ofwel zijn de pagina’s zelf eenvoudige afbeeldingen (bijvoorbeeld een scan), en in dat geval is de hele pagina een afbeelding, en niet een afbeelding die op de pagina is geplaatst. Gebruik de tool “PDF naar afbeeldingen” om de pagina’s zelf als afbeelding te exporteren.',
    noImagesLink: 'PDF naar afbeeldingen',
    errorEncrypted: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden geanalyseerd.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'Các hình ảnh thực sự được nhúng sẽ được phát hiện tự động',
    busyPreparing: 'Đang phân tích tài liệu…',
    progressPage: (n, total) => `Trang ${n} trên ${total}`,
    foundTitle: (n) => `Tìm thấy ${n} hình ảnh`,
    downloadAll: (n) => `Tải xuống tất cả (${n}) dạng ZIP`,
    downloadOne: 'Tải xuống hình ảnh này',
    dimensions: (w, h) => `${w} × ${h} px`,
    restart: 'Bắt đầu lại',
    noImagesTitle: 'Không có hình ảnh nhúng trong tệp PDF này',
    noImagesBody:
      'Tài liệu này không chứa hình ảnh nào thực sự được nhúng vào nội dung — hoặc nó chỉ gồm văn bản, hoặc các trang của nó tự thân là những hình ảnh đơn thuần (một bản quét, chẳng hạn), trong trường hợp đó toàn bộ trang là một hình ảnh chứ không phải một hình ảnh được đặt trên trang. Để xuất chính các trang dưới dạng hình ảnh, hãy dùng công cụ « PDF sang hình ảnh » thay thế.',
    noImagesLink: 'PDF sang hình ảnh',
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể phân tích.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra đây là tệp hợp lệ.',
  },
}

export default function ExtractImages() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [images, setImages] = useState<FoundImage[]>([])
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progressText, setProgressText] = useState('')

  // Les images extraites vivent en URL d'objet (évite d'alourdir le DOM avec
  // des dataURL base64) : on les révoque dès qu'elles sont remplacées ou que
  // la page se démonte, pour ne pas fuir la mémoire.
  useEffect(() => {
    return () => {
      for (const img of images) URL.revokeObjectURL(img.previewUrl)
    }
  }, [images])

  const extract = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    setImages([])
    setState('working')
    setProgressText(t.busyPreparing)
    try {
      const bytes = await readFileBytes(f)
      const [doc, pdfjs] = await Promise.all([openPdfJsDoc(bytes), getPdfJs()])
      const total: number = doc.numPages
      const seen = new Set<string>()
      const found: FoundImage[] = []
      let counter = 0

      for (let i = 0; i < total; i++) {
        setProgressText(t.progressPage(i + 1, total))
        // eslint-disable-next-line no-await-in-loop
        const page = await doc.getPage(i + 1)

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let ops: { fnArray: number[]; argsArray: any[] }
        try {
          // eslint-disable-next-line no-await-in-loop
          ops = await page.getOperatorList()
        } catch {
          // Une page corrompue ne doit pas faire échouer tout le document.
          continue
        }

        for (let k = 0; k < ops.fnArray.length; k++) {
          const fn = ops.fnArray[k]
          try {
            if (fn === pdfjs.OPS.paintImageXObject) {
              const [objId, w, h] = ops.argsArray[k] as [string, number, number]
              if (!w || !h || w < MIN_IMAGE_SIDE || h < MIN_IMAGE_SIDE) continue
              // Dédoublonnage : un logo répété sur de nombreuses pages est
              // mis en cache globalement par pdf.js sous le même nom d'objet.
              if (seen.has(objId)) continue
              seen.add(objId)

              // eslint-disable-next-line no-await-in-loop
              const resolved = await resolveImageObject(page, objId)
              const canvas = paintResolvedImage(resolved, pdfjs.ImageKind)
              if (!canvas) continue
              // eslint-disable-next-line no-await-in-loop
              const blob = await canvasToPngBlob(canvas)
              counter += 1
              found.push({
                key: objId,
                width: canvas.width,
                height: canvas.height,
                blob,
                previewUrl: URL.createObjectURL(blob),
                filename: `image-${String(counter).padStart(2, '0')}.png`,
              })
            } else if (fn === pdfjs.OPS.paintInlineImageXObject) {
              // Les images inline sont fournies directement dans l'argument :
              // pas de nom d'objet, donc pas de dédoublonnage possible (et
              // pas nécessaire : une image inline n'est jamais partagée).
              const [imgData] = ops.argsArray[k] as [ResolvedImageObject]
              const w = imgData?.width ?? 0
              const h = imgData?.height ?? 0
              if (w < MIN_IMAGE_SIDE || h < MIN_IMAGE_SIDE) continue
              const canvas = paintResolvedImage(imgData, pdfjs.ImageKind)
              if (!canvas) continue
              // eslint-disable-next-line no-await-in-loop
              const blob = await canvasToPngBlob(canvas)
              counter += 1
              found.push({
                key: `inline-${i}-${k}`,
                width: canvas.width,
                height: canvas.height,
                blob,
                previewUrl: URL.createObjectURL(blob),
                filename: `image-${String(counter).padStart(2, '0')}.png`,
              })
            }
          } catch {
            // Image récalcitrante (jamais résolue, format non reconnu…) :
            // on l'ignore et on continue avec le reste du document.
          }
        }
      }

      await closePdfJsDoc(doc)
      setFile(f)
      setImages(found)
      setState('done')
    } catch (e) {
      const name = e instanceof Error ? e.name : ''
      const message = e instanceof Error ? e.message : ''
      setError(
        name === 'PasswordException' || /password|encrypt/i.test(message)
          ? t.errorEncrypted
          : t.errorReadFailed,
      )
      setState('idle')
    }
  }

  const reset = () => {
    setFile(null)
    setImages([])
    setError('')
    setState('idle')
  }

  const downloadAll = async () => {
    const JSZip = await chargerJszip()
    const zip = new JSZip()
    for (const img of images) zip.file(img.filename, img.blob)
    const blob = await zip.generateAsync({ type: 'blob' })
    downloadBlob(blob, `${baseName(file?.name ?? 'vellum')}-images.zip`)
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progressText || t.busyPreparing} />
      </ToolShell>
    )
  }

  if (state === 'done' && images.length === 0) {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col items-center gap-5">
          <div className="w-full rounded-2xl border border-ink-900/10 bg-vellum-100/60 px-6 py-8 text-center">
            <ImageOff className="mx-auto mb-3 size-8 text-ink-400" />
            <p className="font-display text-lg font-semibold text-ink-900">{t.noImagesTitle}</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-500">
              {t.noImagesBody}
            </p>
            <Link
              to={withLang('/outils/pdf-vers-images', lang)}
              className="mt-4 inline-block text-sm font-semibold text-gold-600 hover:text-gold-500"
            >
              {t.noImagesLink}
            </Link>
          </div>
          <button
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2 self-center rounded-full px-5 py-3 text-sm font-medium text-ink-500 transition hover:text-ink-900"
          >
            <RefreshCw className="size-4" />
            {t.restart}
          </button>
        </div>
      </ToolShell>
    )
  }

  if (state === 'done' && images.length > 0) {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <Images className="size-4" />
              </span>
              <p className="font-display text-lg font-semibold text-ink-900">
                {t.foundTitle(images.length)}
              </p>
            </div>
            <Button variant="gold" onClick={downloadAll}>
              <Download className="size-4" />
              {t.downloadAll(images.length)}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {images.map((img) => (
              <div
                key={img.key}
                className="overflow-hidden rounded-xl border border-ink-900/10 bg-vellum-100/60"
              >
                <div className="flex aspect-square items-center justify-center bg-white p-2">
                  <img
                    src={img.previewUrl}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-ink-900/8 px-3 py-2">
                  <span className="truncate text-xs text-ink-500">
                    {t.dimensions(img.width, img.height)}
                  </span>
                  <button
                    onClick={() => downloadBlob(img.blob, img.filename)}
                    aria-label={t.downloadOne}
                    title={t.downloadOne}
                    className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-500 transition hover:bg-ink-900 hover:text-vellum-50"
                  >
                    <Download className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2 self-center rounded-full px-5 py-3 text-sm font-medium text-ink-500 transition hover:text-ink-900"
          >
            <RefreshCw className="size-4" />
            {t.restart}
          </button>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone accept="application/pdf" onFiles={extract} label={t.dropLabel} hint={t.dropHint} />

        {error && <ErrorNote message={error} />}
      </div>
    </ToolShell>
  )
}
