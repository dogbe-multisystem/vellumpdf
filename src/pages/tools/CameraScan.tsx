import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowDown, ArrowUp, Camera, Loader2, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { downloadBlob } from '../../lib/pdf'
import { ameliorerScan } from '../../lib/scan'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { ToolShell } from '../../components/ToolShell'
import { Button } from '../../components/ui'
import { ErrorNote, OptionRow, ResultPanel, PanneauRamene } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'
import { marquerDepot } from '../../lib/temoin'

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

const tool = getTool('scanner')!

// Format A4 en points typographiques (72 points = 1 pouce), marges fines
// pour laisser le maximum de place à l'image tout en évitant un bord coupé
// à l'impression.
const A4_WIDTH = 595.28
const A4_HEIGHT = 841.89
const MARGIN = 24
const QUALITE_JPEG = 0.85
/** Largeur des vignettes affichées dans la liste des pages capturées. */
const LARGEUR_VIGNETTE = 200

type CameraState = 'insecure' | 'unsupported' | 'not-started' | 'starting' | 'active' | 'denied'

interface CapturedPage {
  id: number
  canvas: HTMLCanvasElement
  thumb: string
}

let nextId = 1

/** Réduit un canvas à une largeur maximale (vignette de liste). */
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

/** Charge un fichier image dans un canvas à sa résolution native (repli sans caméra). */
async function loadImageToCanvas(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error('IMAGE_LOAD_FAILED'))
      el.src = url
    })
    const canvas = document.createElement('canvas')
    canvas.width = img.naturalWidth
    canvas.height = img.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('NO_CANVAS_CTX')
    ctx.drawImage(img, 0, 0)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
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
  startHint: string
  startButton: string
  startingLabel: string
  insecureMessage: string
  unsupportedMessage: string
  deniedMessage: string
  fallbackLabel: string
  fallbackHint: string
  captureButton: string
  pagesTitle: (n: number) => string
  moveUp: string
  moveDown: string
  remove: string
  enhanceLabel: string
  enhanceHint: string
  generateButton: (n: number) => string
  busyGenerating: string
  generateError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    startHint: 'Autorisez l’accès à la caméra arrière pour photographier vos pages.',
    startButton: 'Activer la caméra',
    startingLabel: 'Activation de la caméra…',
    insecureMessage:
      'La caméra nécessite une connexion sécurisée (HTTPS). Utilisez plutôt l’import de photo ci-dessous.',
    unsupportedMessage:
      'Votre navigateur ne permet pas d’accéder directement à la caméra. Utilisez plutôt l’import de photo ci-dessous.',
    deniedMessage:
      'L’accès à la caméra a été refusé ou a échoué. Utilisez plutôt l’import de photo ci-dessous.',
    fallbackLabel: 'Prendre une photo',
    fallbackHint: 'Ouvre l’appareil photo de votre téléphone — ajoutez une page à la fois.',
    captureButton: 'Photographier cette page',
    pagesTitle: (n) => `${n} page${n > 1 ? 's' : ''} capturée${n > 1 ? 's' : ''}`,
    moveUp: 'Monter',
    moveDown: 'Descendre',
    remove: 'Retirer',
    enhanceLabel: 'Améliorer le scan',
    enhanceHint: 'Nettoie le fond et le contraste avant de générer le PDF (niveaux de gris).',
    generateButton: (n) => `Générer le PDF (${n} page${n > 1 ? 's' : ''})`,
    busyGenerating: 'Génération de votre PDF…',
    generateError: 'Impossible de générer le PDF. Réessayez.',
  },
  de: {
    startHint: 'Erlauben Sie den Zugriff auf die Rückkamera, um Ihre Seiten zu fotografieren.',
    startButton: 'Kamera aktivieren',
    startingLabel: 'Kamera wird aktiviert…',
    insecureMessage:
      'Die Kamera erfordert eine sichere Verbindung (HTTPS). Nutzen Sie stattdessen den Fotoimport unten.',
    unsupportedMessage:
      'Ihr Browser erlaubt keinen direkten Kamerazugriff. Nutzen Sie stattdessen den Fotoimport unten.',
    deniedMessage:
      'Der Kamerazugriff wurde verweigert oder ist fehlgeschlagen. Nutzen Sie stattdessen den Fotoimport unten.',
    fallbackLabel: 'Foto aufnehmen',
    fallbackHint: 'Öffnet die Kamera-App Ihres Telefons — fügen Sie jeweils eine Seite hinzu.',
    captureButton: 'Diese Seite fotografieren',
    pagesTitle: (n) => `${n} Seite${n > 1 ? 'n' : ''} erfasst`,
    moveUp: 'Nach oben',
    moveDown: 'Nach unten',
    remove: 'Entfernen',
    enhanceLabel: 'Scan verbessern',
    enhanceHint: 'Bereinigt Hintergrund und Kontrast vor der PDF-Erstellung (Graustufen).',
    generateButton: (n) => `PDF erstellen (${n} Seite${n > 1 ? 'n' : ''})`,
    busyGenerating: 'Ihr PDF wird erstellt…',
    generateError: 'Das PDF kann nicht erstellt werden. Versuchen Sie es erneut.',
  },
  it: {
    startHint: 'Autorizzi l’accesso alla fotocamera posteriore per fotografare le Sue pagine.',
    startButton: 'Attivare la fotocamera',
    startingLabel: 'Attivazione della fotocamera…',
    insecureMessage:
      'La fotocamera richiede una connessione sicura (HTTPS). Utilizzi invece l’importazione di foto qui sotto.',
    unsupportedMessage:
      'Il Suo browser non consente l’accesso diretto alla fotocamera. Utilizzi invece l’importazione di foto qui sotto.',
    deniedMessage:
      'L’accesso alla fotocamera è stato rifiutato o non è riuscito. Utilizzi invece l’importazione di foto qui sotto.',
    fallbackLabel: 'Scattare una foto',
    fallbackHint: 'Apre la fotocamera del Suo telefono — aggiunga una pagina alla volta.',
    captureButton: 'Fotografare questa pagina',
    pagesTitle: (n) => (n > 1 ? `${n} pagine catturate` : `${n} pagina catturata`),
    moveUp: 'Sposta su',
    moveDown: 'Sposta giù',
    remove: 'Rimuovi',
    enhanceLabel: 'Migliorare lo scan',
    enhanceHint: 'Ripulisce sfondo e contrasto prima di generare il PDF (scala di grigi).',
    generateButton: (n) => `Genera il PDF (${n} pagin${n > 1 ? 'e' : 'a'})`,
    busyGenerating: 'Generazione del Suo PDF in corso…',
    generateError: 'Impossibile generare il PDF. Riprovi.',
  },
  en: {
    startHint: 'Allow access to the rear camera to photograph your pages.',
    startButton: 'Activate camera',
    startingLabel: 'Activating camera…',
    insecureMessage: 'The camera requires a secure connection (HTTPS). Use the photo import below instead.',
    unsupportedMessage:
      'Your browser does not allow direct camera access. Use the photo import below instead.',
    deniedMessage: 'Camera access was denied or failed. Use the photo import below instead.',
    fallbackLabel: 'Take a photo',
    fallbackHint: "Opens your phone's camera app — add one page at a time.",
    captureButton: 'Photograph this page',
    pagesTitle: (n) => `${n} page${n > 1 ? 's' : ''} captured`,
    moveUp: 'Move up',
    moveDown: 'Move down',
    remove: 'Remove',
    enhanceLabel: 'Enhance the scan',
    enhanceHint: 'Cleans up the background and contrast before generating the PDF (grayscale).',
    generateButton: (n) => `Generate PDF (${n} page${n > 1 ? 's' : ''})`,
    busyGenerating: 'Generating your PDF…',
    generateError: 'The PDF could not be generated. Try again.',
  },
  es: {
    startHint: 'Autorice el acceso a la cámara trasera para fotografiar sus páginas.',
    startButton: 'Activar la cámara',
    startingLabel: 'Activando la cámara…',
    insecureMessage:
      'La cámara requiere una conexión segura (HTTPS). Utilice en su lugar la importación de fotos más abajo.',
    unsupportedMessage:
      'Su navegador no permite acceder directamente a la cámara. Utilice en su lugar la importación de fotos más abajo.',
    deniedMessage:
      'El acceso a la cámara se ha denegado o ha fallado. Utilice en su lugar la importación de fotos más abajo.',
    fallbackLabel: 'Hacer una foto',
    fallbackHint: 'Abre la cámara de su teléfono: añada una página cada vez.',
    captureButton: 'Fotografiar esta página',
    pagesTitle: (n) => `${n} página${n !== 1 ? 's' : ''} capturada${n !== 1 ? 's' : ''}`,
    moveUp: 'Subir',
    moveDown: 'Bajar',
    remove: 'Quitar',
    enhanceLabel: 'Mejorar el escaneo',
    enhanceHint: 'Limpia el fondo y el contraste antes de generar el PDF (escala de grises).',
    generateButton: (n) => `Generar el PDF (${n} página${n !== 1 ? 's' : ''})`,
    busyGenerating: 'Generando su PDF…',
    generateError: 'No se ha podido generar el PDF. Inténtelo de nuevo.',
  },
  pt: {
    startHint: 'Autorize o acesso à câmera traseira para fotografar as suas páginas.',
    startButton: 'Ativar a câmera',
    startingLabel: 'Ativando a câmera…',
    insecureMessage:
      'A câmera exige uma conexão segura (HTTPS). Use a importação de fotos abaixo.',
    unsupportedMessage:
      'O seu navegador não permite acessar a câmera diretamente. Use a importação de fotos abaixo.',
    deniedMessage:
      'O acesso à câmera foi negado ou falhou. Use a importação de fotos abaixo.',
    fallbackLabel: 'Tirar uma foto',
    fallbackHint: 'Abre a câmera do seu celular — adicione uma página de cada vez.',
    captureButton: 'Fotografar esta página',
    pagesTitle: (n) => `${n} ${n !== 1 ? 'páginas capturadas' : 'página capturada'}`,
    moveUp: 'Subir',
    moveDown: 'Descer',
    remove: 'Remover',
    enhanceLabel: 'Melhorar a digitalização',
    enhanceHint: 'Limpa o fundo e o contraste antes de gerar o PDF (tons de cinza).',
    generateButton: (n) => `Gerar o PDF (${n} página${n !== 1 ? 's' : ''})`,
    busyGenerating: 'Gerando o seu PDF…',
    generateError: 'Não foi possível gerar o PDF. Tente novamente.',
  },
  hi: {
    startHint: 'अपने पृष्ठों की फ़ोटो लेने के लिए पिछले कैमरे की अनुमति दें।',
    startButton: 'कैमरा चालू करें',
    startingLabel: 'कैमरा चालू हो रहा है…',
    insecureMessage:
      'कैमरे के लिए सुरक्षित कनेक्शन (HTTPS) चाहिए। इसके बजाय नीचे दिया गया फ़ोटो इंपोर्ट इस्तेमाल करें।',
    unsupportedMessage:
      'आपका ब्राउज़र कैमरे तक सीधी पहुँच की अनुमति नहीं देता। इसके बजाय नीचे दिया गया फ़ोटो इंपोर्ट इस्तेमाल करें।',
    deniedMessage:
      'कैमरे की अनुमति अस्वीकार कर दी गई या विफल रही। इसके बजाय नीचे दिया गया फ़ोटो इंपोर्ट इस्तेमाल करें।',
    fallbackLabel: 'फ़ोटो लें',
    fallbackHint: 'आपके फ़ोन का कैमरा खोलता है — एक बार में एक पृष्ठ जोड़ें।',
    captureButton: 'इस पृष्ठ की फ़ोटो लें',
    pagesTitle: (n) => `${n} पृष्ठ कैप्चर हुए`,
    moveUp: 'ऊपर करें',
    moveDown: 'नीचे करें',
    remove: 'हटाएँ',
    enhanceLabel: 'स्कैन बेहतर बनाएँ',
    enhanceHint: 'PDF बनाने से पहले बैकग्राउंड और कंट्रास्ट साफ़ करता है (ग्रेस्केल)।',
    generateButton: (n) => `PDF बनाएँ (${n} पृष्ठ)`,
    busyGenerating: 'आपकी PDF बन रही है…',
    generateError: 'PDF नहीं बनाई जा सकी। फिर से कोशिश करें।',
  },
  ar: {
    startHint: 'اسمح بالوصول إلى الكاميرا الخلفية لتصوير صفحاتك.',
    startButton: 'تفعيل الكاميرا',
    startingLabel: 'جارٍ تفعيل الكاميرا…',
    insecureMessage:
      'تتطلب الكاميرا اتصالًا آمنًا (HTTPS). استخدم استيراد الصور أدناه بدلًا من ذلك.',
    unsupportedMessage:
      'لا يتيح متصفحك الوصول المباشر إلى الكاميرا. استخدم استيراد الصور أدناه بدلًا من ذلك.',
    deniedMessage:
      'رُفض الوصول إلى الكاميرا أو فشل. استخدم استيراد الصور أدناه بدلًا من ذلك.',
    fallbackLabel: 'التقاط صورة',
    fallbackHint: 'يفتح كاميرا هاتفك — أضف صفحة واحدة في كل مرة.',
    captureButton: 'صوّر هذه الصفحة',
    pagesTitle: (n) => `الصفحات الملتقطة: ${n}`,
    moveUp: 'تحريك لأعلى',
    moveDown: 'تحريك لأسفل',
    remove: 'إزالة',
    enhanceLabel: 'تحسين المسح الضوئي',
    enhanceHint: 'ينظّف الخلفية ويحسّن التباين قبل إنشاء ملف PDF (تدرجات الرمادي).',
    generateButton: (n) => `إنشاء ملف PDF (${formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')})`,
    busyGenerating: 'جارٍ إنشاء ملف PDF…',
    generateError: 'تعذّر إنشاء ملف PDF. أعد المحاولة.',
  },
  th: {
    startHint: 'อนุญาตให้เข้าถึงกล้องหลังเพื่อถ่ายภาพหน้ากระดาษของคุณ',
    startButton: 'เปิดกล้อง',
    startingLabel: 'กำลังเปิดกล้อง…',
    insecureMessage:
      'กล้องต้องใช้การเชื่อมต่อที่ปลอดภัย (HTTPS) โปรดใช้การนำเข้ารูปถ่ายด้านล่างแทน',
    unsupportedMessage:
      'เบราว์เซอร์ของคุณไม่อนุญาตให้เข้าถึงกล้องโดยตรง โปรดใช้การนำเข้ารูปถ่ายด้านล่างแทน',
    deniedMessage:
      'การเข้าถึงกล้องถูกปฏิเสธหรือล้มเหลว โปรดใช้การนำเข้ารูปถ่ายด้านล่างแทน',
    fallbackLabel: 'ถ่ายรูป',
    fallbackHint: 'เปิดกล้องของโทรศัพท์ เพิ่มทีละหนึ่งหน้า',
    captureButton: 'ถ่ายภาพหน้านี้',
    pagesTitle: (n) => `ถ่ายแล้ว ${n} หน้า`,
    moveUp: 'เลื่อนขึ้น',
    moveDown: 'เลื่อนลง',
    remove: 'นำออก',
    enhanceLabel: 'ปรับปรุงภาพสแกน',
    enhanceHint: 'ทำความสะอาดพื้นหลังและคอนทราสต์ก่อนสร้าง PDF (ระดับสีเทา)',
    generateButton: (n) => `สร้าง PDF (${n} หน้า)`,
    busyGenerating: 'กำลังสร้าง PDF ของคุณ…',
    generateError: 'สร้าง PDF ไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    startHint: 'ページを撮影するため、背面カメラへのアクセスを許可してください。',
    startButton: 'カメラを起動',
    startingLabel: 'カメラを起動しています…',
    insecureMessage:
      'カメラの利用には、安全な接続（HTTPS）が必要です。下の写真の読み込みをご利用ください。',
    unsupportedMessage:
      'お使いのブラウザーでは、カメラに直接アクセスできません。下の写真の読み込みをご利用ください。',
    deniedMessage:
      'カメラへのアクセスが拒否されたか、失敗しました。下の写真の読み込みをご利用ください。',
    fallbackLabel: '写真を撮る',
    fallbackHint: 'スマートフォンのカメラが開きます。1ページずつ追加してください。',
    captureButton: 'このページを撮影',
    pagesTitle: (n) => `撮影済みのページ：${n}ページ`,
    moveUp: '上へ移動',
    moveDown: '下へ移動',
    remove: '削除',
    enhanceLabel: 'スキャンを補正',
    enhanceHint: 'PDFを作成する前に、背景とコントラストを整えます（グレースケール）。',
    generateButton: (n) => `PDFを作成（${n}ページ）`,
    busyGenerating: 'PDFを作成しています…',
    generateError: 'PDFを作成できませんでした。もう一度お試しください。',
  },
  uk: {
    startHint: 'Дозвольте доступ до задньої камери, щоб фотографувати сторінки.',
    startButton: 'Увімкнути камеру',
    startingLabel: 'Увімкнення камери…',
    insecureMessage:
      'Камера вимагає безпечного зʼєднання (HTTPS). Скористайтеся імпортом фото нижче.',
    unsupportedMessage:
      'Ваш браузер не дозволяє звертатися до камери безпосередньо. Скористайтеся імпортом фото нижче.',
    deniedMessage:
      'У доступі до камери відмовлено, або він не вдався. Скористайтеся імпортом фото нижче.',
    fallbackLabel: 'Зробити фото',
    fallbackHint: 'Відкриває камеру Вашого телефона: додавайте по одній сторінці.',
    captureButton: 'Сфотографувати цю сторінку',
    pagesTitle: (n) => `Знято сторінок: ${n}`,
    moveUp: 'Вгору',
    moveDown: 'Вниз',
    remove: 'Видалити',
    enhanceLabel: 'Покращити скан',
    enhanceHint: 'Очищає тло й контраст перед створенням PDF (відтінки сірого).',
    generateButton: (n) => `Створити PDF (сторінок: ${n})`,
    busyGenerating: 'Створення Вашого PDF…',
    generateError: 'Не вдалося створити PDF. Спробуйте ще раз.',
  },
  ko: {
    startHint: '페이지를 촬영하려면 후면 카메라 접근을 허용해 주세요.',
    startButton: '카메라 켜기',
    startingLabel: '카메라를 켜는 중…',
    insecureMessage:
      '카메라를 사용하려면 보안 연결(HTTPS)이 필요합니다. 아래의 사진 가져오기를 이용해 주세요.',
    unsupportedMessage:
      '이 브라우저에서는 카메라에 직접 접근할 수 없습니다. 아래의 사진 가져오기를 이용해 주세요.',
    deniedMessage:
      '카메라 접근이 거부되었거나 실패했습니다. 아래의 사진 가져오기를 이용해 주세요.',
    fallbackLabel: '사진 찍기',
    fallbackHint: '휴대폰 카메라가 열립니다. 한 번에 한 페이지씩 추가하세요.',
    captureButton: '이 페이지 촬영',
    pagesTitle: (n) => `촬영한 페이지 ${n}개`,
    moveUp: '위로 이동',
    moveDown: '아래로 이동',
    remove: '제거',
    enhanceLabel: '스캔 개선',
    enhanceHint: 'PDF를 만들기 전에 배경과 대비를 정리합니다(회색조).',
    generateButton: (n) => `PDF 만들기(${n}페이지)`,
    busyGenerating: 'PDF를 만드는 중…',
    generateError: 'PDF를 만들 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    startHint: 'Разрешите доступ к задней камере, чтобы фотографировать страницы.',
    startButton: 'Включить камеру',
    startingLabel: 'Включение камеры…',
    insecureMessage:
      'Для камеры нужно защищённое соединение (HTTPS). Воспользуйтесь ниже загрузкой фотографии.',
    unsupportedMessage:
      'ваш браузер не позволяет напрямую обращаться к камере. Воспользуйтесь ниже загрузкой фотографии.',
    deniedMessage:
      'Доступ к камере был отклонён или не удался. Воспользуйтесь ниже загрузкой фотографии.',
    fallbackLabel: 'Сделать фото',
    fallbackHint: 'Открывает камеру вашего телефона — добавляйте по одной странице.',
    captureButton: 'Сфотографировать эту страницу',
    pagesTitle: (n) => `Снято страниц: ${n}`,
    moveUp: 'Поднять',
    moveDown: 'Опустить',
    remove: 'Убрать',
    enhanceLabel: 'Улучшить скан',
    enhanceHint: 'Очищает фон и контраст перед созданием PDF (оттенки серого).',
    generateButton: (n) => `Создать PDF (${n} ${formaRu(n, 'страница', 'страницы', 'страниц')})`,
    busyGenerating: 'Создание вашего PDF…',
    generateError: 'Не удалось создать PDF. Повторите попытку.',
  },
  zh: {
    startHint: '请允许访问后置摄像头，以便拍摄您的页面。',
    startButton: '开启摄像头',
    startingLabel: '正在开启摄像头…',
    insecureMessage:
      '使用摄像头需要安全连接（HTTPS）。请改用下方的照片导入功能。',
    unsupportedMessage:
      '您的浏览器无法直接访问摄像头。请改用下方的照片导入功能。',
    deniedMessage:
      '摄像头访问被拒绝或失败。请改用下方的照片导入功能。',
    fallbackLabel: '拍一张照片',
    fallbackHint: '打开您手机的相机——每次添加一页。',
    captureButton: '拍摄这一页',
    pagesTitle: (n) => `已拍摄 ${n} 页`,
    moveUp: '上移',
    moveDown: '下移',
    remove: '移除',
    enhanceLabel: '优化扫描效果',
    enhanceHint: '在生成 PDF 之前，清理背景并调整对比度（灰度）。',
    generateButton: (n) => `生成 PDF（${n} 页）`,
    busyGenerating: '正在生成您的 PDF…',
    generateError: '无法生成 PDF。请重试。',
  },
  pl: {
    startHint: 'Zezwól na dostęp do tylnej kamery, aby sfotografować swoje strony.',
    startButton: 'Włącz kamerę',
    startingLabel: 'Włączanie kamery…',
    insecureMessage:
      'Kamera wymaga bezpiecznego połączenia (HTTPS). Skorzystaj z importu zdjęć poniżej.',
    unsupportedMessage:
      'Twoja przeglądarka nie pozwala na bezpośredni dostęp do kamery. Skorzystaj z importu zdjęć poniżej.',
    deniedMessage:
      'Dostęp do kamery został odrzucony albo się nie powiódł. Skorzystaj z importu zdjęć poniżej.',
    fallbackLabel: 'Zrób zdjęcie',
    fallbackHint: 'Otwiera kamerę Twojego telefonu — dodawaj po jednej stronie naraz.',
    captureButton: 'Sfotografuj tę stronę',
    pagesTitle: (n) => (n === 1 ? `${n} strona uchwycona` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} strony uchwycone` : `${n} stron uchwyconych`),
    moveUp: 'W górę',
    moveDown: 'W dół',
    remove: 'Usuń',
    enhanceLabel: 'Popraw jakość skanu',
    enhanceHint: 'Czyści tło i kontrast przed utworzeniem pliku PDF (odcienie szarości).',
    generateButton: (n) => `Utwórz plik PDF (${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'})`,
    busyGenerating: 'Tworzenie pliku PDF…',
    generateError: 'Nie udało się utworzyć pliku PDF. Spróbuj ponownie.',
  },
  tr: {
    startHint: 'Sayfalarınızı fotoğraflamak için arka kameraya erişime izin verin.',
    startButton: 'Kamerayı etkinleştir',
    startingLabel: 'Kamera etkinleştiriliyor…',
    insecureMessage:
      'Kamera güvenli bir bağlantı (HTTPS) gerektirir. Aşağıdaki fotoğraf yükleme seçeneğini kullanın.',
    unsupportedMessage:
      'Tarayıcınız kameraya doğrudan erişime izin vermiyor. Aşağıdaki fotoğraf yükleme seçeneğini kullanın.',
    deniedMessage:
      'Kamera erişimi reddedildi veya başarısız oldu. Aşağıdaki fotoğraf yükleme seçeneğini kullanın.',
    fallbackLabel: 'Fotoğraf çek',
    fallbackHint: 'Telefonunuzun kamerasını açar — her seferinde bir sayfa ekleyin.',
    captureButton: 'Bu sayfayı fotoğrafla',
    pagesTitle: (n) => `${n} sayfa yakalandı`,
    moveUp: 'Yukarı taşı',
    moveDown: 'Aşağı taşı',
    remove: 'Kaldır',
    enhanceLabel: 'Taramayı iyileştir',
    enhanceHint: 'PDF oluşturulmadan önce arka planı ve kontrastı temizler (gri tonlama).',
    generateButton: (n) => `PDF’i oluştur (${n} sayfa)`,
    busyGenerating: 'PDF’iniz oluşturuluyor…',
    generateError: 'PDF oluşturulamadı. Lütfen tekrar deneyin.',
  },
  id: {
    startHint: 'Izinkan akses ke kamera belakang untuk memotret halaman Anda.',
    startButton: 'Aktifkan kamera',
    startingLabel: 'Mengaktifkan kamera…',
    insecureMessage:
      'Kamera memerlukan koneksi yang aman (HTTPS). Gunakan impor foto di bawah ini.',
    unsupportedMessage:
      'Peramban Anda tidak mengizinkan akses langsung ke kamera. Gunakan impor foto di bawah ini.',
    deniedMessage:
      'Akses ke kamera ditolak atau gagal. Gunakan impor foto di bawah ini.',
    fallbackLabel: 'Ambil foto',
    fallbackHint: 'Membuka aplikasi kamera ponsel Anda — tambahkan satu halaman setiap kali.',
    captureButton: 'Foto halaman ini',
    pagesTitle: (n) => `${n} halaman diambil`,
    moveUp: 'Naikkan',
    moveDown: 'Turunkan',
    remove: 'Hapus',
    enhanceLabel: 'Tingkatkan hasil pindaian',
    enhanceHint: 'Membersihkan latar belakang dan kontras sebelum membuat PDF (skala abu-abu).',
    generateButton: (n) => `Buat PDF (${n} halaman)`,
    busyGenerating: 'Membuat PDF Anda…',
    generateError: 'PDF tidak dapat dibuat. Coba lagi.',
  },
  nl: {
    startHint: 'Geef toegang tot de achtercamera om uw pagina’s te fotograferen.',
    startButton: 'Camera activeren',
    startingLabel: 'Camera wordt geactiveerd…',
    insecureMessage:
      'De camera vereist een beveiligde verbinding (HTTPS). Gebruik in plaats daarvan de foto-import hieronder.',
    unsupportedMessage:
      'Uw browser staat geen rechtstreekse toegang tot de camera toe. Gebruik in plaats daarvan de foto-import hieronder.',
    deniedMessage:
      'De toegang tot de camera is geweigerd of mislukt. Gebruik in plaats daarvan de foto-import hieronder.',
    fallbackLabel: 'Een foto maken',
    fallbackHint: 'Opent de camera-app van uw telefoon — voeg telkens één pagina toe.',
    captureButton: 'Deze pagina fotograferen',
    pagesTitle: (n) => `${n} ${n !== 1 ? 'pagina’s vastgelegd' : 'pagina vastgelegd'}`,
    moveUp: 'Omhoog',
    moveDown: 'Omlaag',
    remove: 'Verwijderen',
    enhanceLabel: 'Scan verbeteren',
    enhanceHint: 'Maakt de achtergrond en het contrast schoner voordat de PDF wordt gegenereerd (grijstinten).',
    generateButton: (n) => `PDF genereren (${n} pagina${n !== 1 ? '’s' : ''})`,
    busyGenerating: 'Uw PDF wordt gegenereerd…',
    generateError: 'De PDF kan niet worden gegenereerd. Probeer het opnieuw.',
  },
  vi: {
    startHint: 'Hãy cho phép truy cập camera sau để chụp lại các trang của bạn.',
    startButton: 'Kích hoạt camera',
    startingLabel: 'Đang kích hoạt camera…',
    insecureMessage:
      'Camera cần có kết nối an toàn (HTTPS). Hãy dùng cách nhập ảnh bên dưới thay thế.',
    unsupportedMessage:
      'Trình duyệt của bạn không cho phép truy cập trực tiếp vào camera. Hãy dùng cách nhập ảnh bên dưới thay thế.',
    deniedMessage:
      'Quyền truy cập camera đã bị từ chối hoặc thất bại. Hãy dùng cách nhập ảnh bên dưới thay thế.',
    fallbackLabel: 'Chụp một tấm ảnh',
    fallbackHint: 'Mở ứng dụng camera của điện thoại bạn — thêm từng trang một.',
    captureButton: 'Chụp trang này',
    pagesTitle: (n) => `${n} trang đã chụp`,
    moveUp: 'Di chuyển lên',
    moveDown: 'Di chuyển xuống',
    remove: 'Xóa',
    enhanceLabel: 'Cải thiện bản quét',
    enhanceHint: 'Làm sạch nền và độ tương phản trước khi tạo tệp PDF (thang độ xám).',
    generateButton: (n) => `Tạo tệp PDF (${n} trang)`,
    busyGenerating: 'Đang tạo tệp PDF của bạn…',
    generateError: 'Không thể tạo tệp PDF. Hãy thử lại.',
  },
}

export default function CameraScan() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [cameraState, setCameraState] = useState<CameraState>('not-started')
  const [pages, setPages] = useState<CapturedPage[]>([])
  const [enhance, setEnhance] = useState(true)
  const [jobState, setJobState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }

  // Détecte d'emblée les cas où la caméra ne peut de toute façon pas
  // fonctionner (contexte non sécurisé, API absente) pour proposer le repli
  // sans même tenter — et faire disparaître ainsi une demande de permission
  // vouée à échouer.
  useEffect(() => {
    if (!window.isSecureContext) {
      setCameraState('insecure')
    } else if (!navigator.mediaDevices?.getUserMedia) {
      setCameraState('unsupported')
    }
    return () => stopCamera()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const startCamera = async () => {
    setError('')
    setCameraState('starting')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setCameraState('active')
    } catch {
      setCameraState('denied')
    }
  }

  const capture = () => {
    const video = videoRef.current
    if (!video || !video.videoWidth) return
    // Pas de zone de dépôt ici : la première prise de vue tient lieu de dépôt
    // pour le témoin réseau affiché sous le résultat.
    marquerDepot()
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(video, 0, 0)
    const thumb = downscaleCanvas(canvas, LARGEUR_VIGNETTE).toDataURL('image/jpeg', 0.85)
    setPages((prev) => [...prev, { id: nextId++, canvas, thumb }])
  }

  const handleFallbackFiles = async (list: FileList | null) => {
    if (!list || list.length === 0) return
    setError('')
    const files = [...list]
    const loaded = await Promise.all(
      files.map(async (file) => {
        const canvas = await loadImageToCanvas(file)
        const thumb = downscaleCanvas(canvas, LARGEUR_VIGNETTE).toDataURL('image/jpeg', 0.85)
        return { id: nextId++, canvas, thumb }
      }),
    )
    setPages((prev) => [...prev, ...loaded])
  }

  const move = (index: number, delta: number) => {
    setPages((prev) => {
      const next = [...prev]
      const j = index + delta
      if (j < 0 || j >= next.length) return prev
      ;[next[index], next[j]] = [next[j], next[index]]
      return next
    })
  }

  const remove = (id: number) => {
    setPages((prev) => prev.filter((p) => p.id !== id))
  }

  const reset = () => {
    setPages([])
    setResult(null)
    setError('')
    setJobState('idle')
  }

  const generate = async () => {
    setJobState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const doc = await PDFDocument.create()
      for (const p of pages) {
        const source = enhance
          ? ameliorerScan(p.canvas, { mode: 'gris', intensite: 'normal', nettete: true })
          : p.canvas
        const jpegBytes = await canvasToJpegBytes(source, QUALITE_JPEG)
        const image = await doc.embedJpg(jpegBytes)
        const { width, height } = image.scaleToFit(A4_WIDTH - MARGIN * 2, A4_HEIGHT - MARGIN * 2)
        const page = doc.addPage([A4_WIDTH, A4_HEIGHT])
        page.drawImage(image, {
          x: (A4_WIDTH - width) / 2,
          y: (A4_HEIGHT - height) / 2,
          width,
          height,
        })
      }
      setResult(await doc.save({ useObjectStreams: true }))
      setJobState('done')
      // La prise de vue est terminée : plus besoin de garder la caméra allumée.
      stopCamera()
    } catch {
      setError(t.generateError)
      setJobState('ready')
    }
  }

  if (jobState === 'working') {
    return (
      <ToolShell tool={tool}>
        <PanneauRamene className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
          <Loader2 className="size-8 animate-spin text-gold-500" />
          <p className="text-sm font-medium text-ink-700">{t.busyGenerating}</p>
        </PanneauRamene>
      </ToolShell>
    )
  }

  if (jobState === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename="vellumpdf-scan.pdf"
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), 'vellumpdf-scan.pdf')}
          onReset={reset}
        />
      </ToolShell>
    )
  }

  const showFallback = cameraState === 'insecure' || cameraState === 'unsupported' || cameraState === 'denied'

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {error && <ErrorNote message={error} />}

        {cameraState === 'not-started' && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-ink-900/15 bg-vellum-100/60 px-8 py-14 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-ink-900 text-vellum-50">
              <Camera className="size-6" />
            </span>
            <p className="max-w-sm text-sm text-ink-500">{t.startHint}</p>
            <Button onClick={startCamera}>
              <Camera className="size-4" />
              {t.startButton}
            </Button>
          </div>
        )}

        {cameraState === 'starting' && (
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
            <Loader2 className="size-8 animate-spin text-gold-500" />
            <p className="text-sm font-medium text-ink-700">{t.startingLabel}</p>
          </div>
        )}

        {cameraState === 'active' && (
          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900">
              {/* muted + playsInline : requis par Safari iOS pour un aperçu en ligne, sans passer en plein écran. */}
              <video
                ref={videoRef}
                muted
                autoPlay
                playsInline
                className="max-h-[60vh] w-full object-contain"
              />
            </div>
            <Button onClick={capture} className="self-center">
              <Camera className="size-4" />
              {t.captureButton}
            </Button>
          </div>
        )}

        {showFallback && (
          <div className="flex flex-col gap-3">
            <ErrorNote
              message={
                cameraState === 'insecure'
                  ? t.insecureMessage
                  : cameraState === 'unsupported'
                    ? t.unsupportedMessage
                    : t.deniedMessage
              }
            />
            <label className="group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-ink-900/15 bg-vellum-100/60 px-8 py-14 text-center transition-all duration-200 hover:border-gold-400/60 hover:bg-vellum-100">
              <span className="flex size-16 items-center justify-center rounded-full bg-ink-900 text-vellum-50 transition-transform duration-200 group-hover:scale-105">
                <Camera className="size-6" />
              </span>
              <div>
                <p className="text-lg font-semibold text-ink-900">{t.fallbackLabel}</p>
                <p className="mt-1 text-sm text-ink-500">{t.fallbackHint}</p>
              </div>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                multiple
                className="hidden"
                onChange={(e) => {
                  void handleFallbackFiles(e.target.files)
                  e.target.value = ''
                }}
              />
            </label>
          </div>
        )}

        {pages.length > 0 && (
          <>
            <p className="text-sm text-ink-500">
              <span className="font-semibold text-ink-900">{t.pagesTitle(pages.length)}</span>
            </p>

            <ul className="flex flex-col gap-2">
              {pages.map((p, i) => (
                <li
                  key={p.id}
                  className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3"
                >
                  <img
                    src={p.thumb}
                    alt=""
                    className="size-10 shrink-0 rounded-lg border border-ink-900/10 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink-900">{i + 1}</p>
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
                      disabled={i === pages.length - 1}
                      aria-label={t.moveDown}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                    >
                      <ArrowDown className="size-4" />
                    </button>
                    <button
                      onClick={() => remove(p.id)}
                      aria-label={t.remove}
                      className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <OptionRow label={t.enhanceLabel} hint={t.enhanceHint}>
                <input
                  type="checkbox"
                  checked={enhance}
                  onChange={(e) => setEnhance(e.target.checked)}
                  className="size-4 rounded border-ink-900/30 accent-gold-500"
                />
              </OptionRow>
            </div>

            <Button onClick={generate} className="self-center">
              {t.generateButton(pages.length)}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
