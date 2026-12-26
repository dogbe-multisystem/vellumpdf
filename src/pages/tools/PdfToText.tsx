import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Check, Copy, Download, RefreshCw } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, openPdfJsDoc, readFileBytes, closePdfJsDoc } from '../../lib/pdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('pdf-vers-texte')!

interface Copy {
  busy: string
  stats: (chars: number, words: number) => string
  downloadTxt: string
  copy: string
  copied: string
  restart: string
  copyError: string
  dropLabel: string
  dropHint: string
  errorNoText: string
  errorPassword: string
  errorGeneric: string
  pageSeparator: (n: number) => string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    busy: 'Extraction du texte en cours…',
    stats: (chars, words) =>
      `${chars.toLocaleString('fr-CH')} caractères — ${words.toLocaleString('fr-CH')} mots`,
    downloadTxt: 'Télécharger .txt',
    copy: 'Copier',
    copied: 'Copié !',
    restart: 'Recommencer',
    copyError: 'La copie dans le presse-papiers a échoué. Utilisez le téléchargement.',
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'Le texte est extrait automatiquement, dès le dépôt',
    errorNoText:
      'Aucun texte n’a pu être extrait de ce PDF. Il s’agit probablement d’un document scanné (composé d’images) : passez-le par l’outil de reconnaissance de texte (OCR) de VellumPDF, puis revenez ici.',
    errorPassword: 'Ce PDF est protégé par mot de passe : son texte ne peut pas être extrait.',
    errorGeneric:
      'Impossible d’extraire le texte de ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    pageSeparator: (n) => `———— Page ${n} ————`,
  },
  de: {
    busy: 'Text wird extrahiert…',
    stats: (chars, words) =>
      `${chars.toLocaleString('de-CH')} Zeichen — ${words.toLocaleString('de-CH')} Wörter`,
    downloadTxt: '.txt herunterladen',
    copy: 'Kopieren',
    copied: 'Kopiert!',
    restart: 'Neu starten',
    copyError: 'Das Kopieren in die Zwischenablage ist fehlgeschlagen. Nutzen Sie den Download.',
    dropLabel: 'Legen Sie Ihr PDF hier ab',
    dropHint: 'Der Text wird automatisch extrahiert, sobald Sie die Datei ablegen',
    errorNoText:
      'Aus diesem PDF konnte kein Text extrahiert werden. Es handelt sich wahrscheinlich um ein gescanntes Dokument (aus Bildern): Führen Sie es durch das Texterkennungs-Werkzeug (OCR) von VellumPDF und kommen Sie dann hierher zurück.',
    errorPassword: 'Dieses PDF ist passwortgeschützt: Sein Text kann nicht extrahiert werden.',
    errorGeneric:
      'Der Text dieses PDF konnte nicht extrahiert werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    pageSeparator: (n) => `———— Seite ${n} ————`,
  },
  it: {
    busy: 'Estrazione del testo in corso…',
    stats: (chars, words) =>
      `${chars.toLocaleString('it-CH')} caratteri — ${words.toLocaleString('it-CH')} parole`,
    downloadTxt: 'Scarica .txt',
    copy: 'Copia',
    copied: 'Copiato!',
    restart: 'Ricomincia',
    copyError: 'La copia negli appunti non è riuscita. Utilizzi il download.',
    dropLabel: 'Depositi qui il Suo PDF',
    dropHint: 'Il testo viene estratto automaticamente non appena depositato',
    errorNoText:
      'Non è stato possibile estrarre testo da questo PDF. Si tratta probabilmente di un documento scansionato (composto da immagini): lo passi attraverso lo strumento di riconoscimento del testo (OCR) di VellumPDF, poi ritorni qui.',
    errorPassword: 'Questo PDF è protetto da password: il suo testo non può essere estratto.',
    errorGeneric:
      'Impossibile estrarre il testo da questo PDF. Verifichi che si tratti di un file valido.',
    pageSeparator: (n) => `———— Pagina ${n} ————`,
  },
  en: {
    busy: 'Extracting text…',
    stats: (chars, words) =>
      `${chars.toLocaleString('en-US')} characters — ${words.toLocaleString('en-US')} words`,
    downloadTxt: 'Download .txt',
    copy: 'Copy',
    copied: 'Copied!',
    restart: 'Start over',
    copyError: 'Copying to the clipboard failed. Use the download instead.',
    dropLabel: 'Drop your PDF here',
    dropHint: 'The text is extracted automatically as soon as you drop the file',
    errorNoText:
      'No text could be extracted from this PDF. It’s probably a scanned document (made up of images): run it through VellumPDF’s text recognition (OCR) tool, then come back here.',
    errorPassword: 'This PDF is password-protected: its text cannot be extracted.',
    errorGeneric: 'This PDF’s text could not be extracted. Make sure it’s a valid file.',
    pageSeparator: (n) => `———— Page ${n} ————`,
  },
  es: {
    busy: 'Extrayendo el texto…',
    stats: (chars, words) =>
      `${chars.toLocaleString('es-ES')} caracteres — ${words.toLocaleString('es-ES')} palabras`,
    downloadTxt: 'Descargar .txt',
    copy: 'Copiar',
    copied: '¡Copiado!',
    restart: 'Empezar de nuevo',
    copyError: 'La copia al portapapeles falló. Utilice la descarga.',
    dropLabel: 'Arrastre su PDF aquí',
    dropHint: 'El texto se extrae automáticamente al depositar el archivo',
    errorNoText:
      'No fue posible extraer texto de este PDF. Probablemente se trate de un documento escaneado (compuesto de imágenes): páselo por la herramienta de reconocimiento de texto (OCR) de VellumPDF y luego vuelva aquí.',
    errorPassword: 'Este PDF está protegido con contraseña: no es posible extraer su texto.',
    errorGeneric:
      'No fue posible extraer el texto de este PDF. Verifique que se trate de un archivo válido.',
    pageSeparator: (n) => `———— Página ${n} ————`,
  },
  pt: {
    busy: 'Extraindo o texto…',
    stats: (chars, words) =>
      `${chars.toLocaleString('pt-BR')} caracteres — ${words.toLocaleString('pt-BR')} palavras`,
    downloadTxt: 'Baixar .txt',
    copy: 'Copiar',
    copied: 'Copiado!',
    restart: 'Recomeçar',
    copyError: 'A cópia para a área de transferência falhou. Use o download.',
    dropLabel: 'Arraste o seu PDF para cá',
    dropHint: 'O texto é extraído automaticamente ao soltar o arquivo',
    errorNoText:
      'Não foi possível extrair texto deste PDF. Provavelmente é um documento digitalizado (composto de imagens): passe-o pela ferramenta de reconhecimento de texto (OCR) do VellumPDF e depois volte aqui.',
    errorPassword: 'Este PDF está protegido por senha: não é possível extrair o texto.',
    errorGeneric:
      'Não foi possível extrair o texto deste PDF. Verifique se é um arquivo válido.',
    pageSeparator: (n) => `———— Página ${n} ————`,
  },
  hi: {
    busy: 'टेक्स्ट निकाला जा रहा है…',
    stats: (chars, words) =>
      `${chars.toLocaleString('hi-IN')} अक्षर — ${words.toLocaleString('hi-IN')} शब्द`,
    downloadTxt: '.txt डाउनलोड करें',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया!',
    restart: 'फिर से शुरू करें',
    copyError: 'क्लिपबोर्ड में कॉपी नहीं हो सकी। डाउनलोड का इस्तेमाल करें।',
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'फ़ाइल डालते ही टेक्स्ट अपने आप निकाल लिया जाता है',
    errorNoText:
      'इस PDF से कोई टेक्स्ट नहीं निकाला जा सका। संभवतः यह स्कैन किया हुआ दस्तावेज़ है (इमेज से बना): इसे VellumPDF के टेक्स्ट पहचान (OCR) टूल से गुज़ारें, फिर यहाँ लौटें।',
    errorPassword: 'यह PDF पासवर्ड से सुरक्षित है: इसका टेक्स्ट नहीं निकाला जा सकता।',
    errorGeneric:
      'इस PDF का टेक्स्ट नहीं निकाला जा सका। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    pageSeparator: (n) => `———— पृष्ठ ${n} ————`,
  },
  ar: {
    busy: 'جارٍ استخراج النص…',
    stats: (chars, words) =>
      `${chars.toLocaleString('en-US')} حرف — ${words.toLocaleString('en-US')} كلمة`,
    downloadTxt: 'تنزيل .txt',
    copy: 'نسخ',
    copied: 'تم النسخ!',
    restart: 'البدء من جديد',
    copyError: 'فشل النسخ إلى الحافظة. استخدم التنزيل.',
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'يُستخرج النص تلقائيًا بمجرد الإفلات',
    errorNoText:
      'تعذّر استخراج أي نص من ملف PDF هذا. غالبًا ما يكون مستندًا ممسوحًا ضوئيًا (مكوّنًا من صور): مرّره بأداة التعرّف على النص (OCR) في VellumPDF، ثم عُد إلى هنا.',
    errorPassword: 'ملف PDF هذا محمي بكلمة مرور: لا يمكن استخراج نصه.',
    errorGeneric:
      'تعذّر استخراج النص من ملف PDF هذا. تأكد من أنه ملف صالح.',
    pageSeparator: (n) => `———— الصفحة ${n} ————`,
  },
  th: {
    busy: 'กำลังดึงข้อความ…',
    stats: (chars, words) =>
      `${chars.toLocaleString('th-TH')} อักขระ — ${words.toLocaleString('th-TH')} คำ`,
    downloadTxt: 'ดาวน์โหลด .txt',
    copy: 'คัดลอก',
    copied: 'คัดลอกแล้ว',
    restart: 'เริ่มใหม่',
    copyError: 'คัดลอกไปยังคลิปบอร์ดไม่สำเร็จ โปรดใช้การดาวน์โหลดแทน',
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'ระบบดึงข้อความโดยอัตโนมัติทันทีที่วางไฟล์',
    errorNoText:
      'ดึงข้อความจาก PDF นี้ไม่ได้ น่าจะเป็นเอกสารที่สแกนมา (ประกอบด้วยรูปภาพ) โปรดนำไปผ่านเครื่องมือรู้จำข้อความ (OCR) ของ VellumPDF แล้วกลับมาที่นี่',
    errorPassword: 'PDF นี้ป้องกันด้วยรหัสผ่าน จึงดึงข้อความไม่ได้',
    errorGeneric:
      'ดึงข้อความจาก PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    pageSeparator: (n) => `———— หน้า ${n} ————`,
  },
  ja: {
    busy: 'テキストを取り出しています…',
    stats: (chars, words) =>
      `${chars.toLocaleString('ja-JP')}文字 — ${words.toLocaleString('ja-JP')}語`,
    downloadTxt: '.txtをダウンロード',
    copy: 'コピー',
    copied: 'コピーしました',
    restart: 'やり直す',
    copyError: 'クリップボードへのコピーに失敗しました。ダウンロードをご利用ください。',
    dropLabel: 'ここにPDFをドラッグ',
    dropHint: 'ファイルをドロップすると、テキストが自動的に取り出されます',
    errorNoText:
      'このPDFからテキストを取り出せませんでした。画像で構成されたスキャン文書の可能性があります。VellumPDFの文字認識（OCR）ツールに通してから、ここに戻ってください。',
    errorPassword: 'このPDFはパスワードで保護されているため、テキストを取り出せません。',
    errorGeneric:
      'このPDFからテキストを取り出せませんでした。有効なファイルかどうかご確認ください。',
    pageSeparator: (n) => `———— ${n}ページ ————`,
  },
  uk: {
    busy: 'Витягнення тексту…',
    stats: (chars, words) =>
      `Символів: ${chars.toLocaleString('uk-UA')}, слів: ${words.toLocaleString('uk-UA')}`,
    downloadTxt: 'Завантажити .txt',
    copy: 'Копіювати',
    copied: 'Скопійовано!',
    restart: 'Почати спочатку',
    copyError: 'Не вдалося скопіювати в буфер обміну. Скористайтеся завантаженням.',
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'Текст витягується автоматично, щойно Ви перетягнете файл',
    errorNoText:
      'Не вдалося витягти текст із цього PDF. Імовірно, це відсканований документ (складений із зображень): пропустіть його через інструмент розпізнавання тексту (OCR) VellumPDF, а потім поверніться сюди.',
    errorPassword: 'Цей PDF захищено паролем: текст витягти не можна.',
    errorGeneric:
      'Не вдалося витягти текст із цього PDF. Перевірте, чи це дійсний файл.',
    pageSeparator: (n) => `———— Сторінка ${n} ————`,
  },
  ko: {
    busy: '텍스트를 추출하는 중…',
    stats: (chars, words) =>
      `${chars.toLocaleString('ko-KR')}자 — ${words.toLocaleString('ko-KR')}단어`,
    downloadTxt: '.txt 내려받기',
    copy: '복사',
    copied: '복사됨!',
    restart: '다시 시작',
    copyError: '클립보드로 복사하지 못했습니다. 내려받기를 이용해 주세요.',
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropHint: '파일을 놓으면 텍스트가 자동으로 추출됩니다',
    errorNoText:
      '이 PDF에서 텍스트를 추출할 수 없습니다. 이미지로 이루어진 스캔 문서일 가능성이 높습니다. VellumPDF의 텍스트 인식(OCR) 도구로 처리한 다음 다시 이곳으로 오세요.',
    errorPassword: '이 PDF는 비밀번호로 보호되어 있어 텍스트를 추출할 수 없습니다.',
    errorGeneric:
      '이 PDF에서 텍스트를 추출할 수 없습니다. 올바른 파일인지 확인해 주세요.',
    pageSeparator: (n) => `———— ${n}페이지 ————`,
  },
  ru: {
    busy: 'Идёт извлечение текста…',
    stats: (chars, words) =>
      `${chars.toLocaleString('ru-RU')} ${formaRu(chars, 'символ', 'символа', 'символов')} — ${words.toLocaleString('ru-RU')} ${formaRu(words, 'слово', 'слова', 'слов')}`,
    downloadTxt: 'Скачать .txt',
    copy: 'Копировать',
    copied: 'Скопировано!',
    restart: 'Начать заново',
    copyError: 'Не удалось скопировать в буфер обмена. Воспользуйтесь скачиванием.',
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'Текст извлекается автоматически, сразу после загрузки',
    errorNoText:
      'Не удалось извлечь текст из этого PDF. Скорее всего, это отсканированный документ (состоящий из изображений): пропустите его через инструмент распознавания текста (OCR) VellumPDF, затем вернитесь сюда.',
    errorPassword: 'Этот PDF защищён паролем: его текст невозможно извлечь.',
    errorGeneric:
      'Не удалось извлечь текст из этого PDF. Убедитесь, что это действительно исправный файл.',
    pageSeparator: (n) => `———— Страница ${n} ————`,
  },
  zh: {
    busy: '正在提取文字…',
    stats: (chars, words) =>
      `${chars.toLocaleString('zh-CN')} 个字符——${words.toLocaleString('zh-CN')} 个词`,
    downloadTxt: '下载 .txt',
    copy: '复制',
    copied: '已复制！',
    restart: '重新开始',
    copyError: '复制到剪贴板失败。请改用下载。',
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '放入后会自动提取文字',
    errorNoText:
      '无法从此 PDF 中提取任何文字。它很可能是扫描文档（由图片组成）：请先用 VellumPDF 的文字识别（OCR）工具处理，然后再回到这里。',
    errorPassword: '此 PDF 受密码保护：无法提取其中的文字。',
    errorGeneric:
      '无法提取此 PDF 中的文字。请确认它是有效的文件。',
    pageSeparator: (n) => `———— 第 ${n} 页 ————`,
  },
  pl: {
    busy: 'Wyodrębnianie tekstu…',
    stats: (chars, words) =>
      `${chars.toLocaleString('pl-PL')} znaków — ${words.toLocaleString('pl-PL')} słów`,
    downloadTxt: 'Pobierz .txt',
    copy: 'Kopiuj',
    copied: 'Skopiowano!',
    restart: 'Zacznij od nowa',
    copyError: 'Kopiowanie do schowka nie powiodło się. Skorzystaj z pobierania.',
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropHint: 'Tekst jest wyodrębniany automatycznie po upuszczeniu pliku',
    errorNoText:
      'Nie udało się wyodrębnić tekstu z tego pliku PDF. To prawdopodobnie zeskanowany dokument (złożony z obrazów): przepuść go przez narzędzie rozpoznawania tekstu (OCR) VellumPDF i wróć tutaj.',
    errorPassword: 'Ten plik PDF jest zabezpieczony hasłem: nie można wyodrębnić tekstu.',
    errorGeneric:
      'Nie udało się wyodrębnić tekstu z tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    pageSeparator: (n) => `———— Strona ${n} ————`,
  },
  tr: {
    busy: 'Metin çıkarılıyor…',
    stats: (chars, words) =>
      `${chars.toLocaleString('tr-TR')} karakter — ${words.toLocaleString('tr-TR')} kelime`,
    downloadTxt: '.txt indir',
    copy: 'Kopyala',
    copied: 'Kopyalandı!',
    restart: 'Yeniden başla',
    copyError: 'Panoya kopyalama başarısız oldu. İndirmeyi kullanın.',
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropHint: 'Dosyayı bıraktığınızda metin otomatik olarak çıkarılır',
    errorNoText:
      'Bu PDF’ten metin çıkarılamadı. Muhtemelen taranmış (görüntülerden oluşan) bir belge: VellumPDF’in metin tanıma (OCR) aracından geçirin ve buraya geri dönün.',
    errorPassword: 'Bu PDF parola korumalı: metin çıkarılamıyor.',
    errorGeneric:
      'Bu PDF’in metni çıkarılamadı. Geçerli bir dosya olduğundan emin olun.',
    pageSeparator: (n) => `———— Sayfa ${n} ————`,
  },
  id: {
    busy: 'Mengekstrak teks…',
    stats: (chars, words) =>
      `${chars.toLocaleString('id-ID')} karakter — ${words.toLocaleString('id-ID')} kata`,
    downloadTxt: 'Unduh .txt',
    copy: 'Salin',
    copied: 'Tersalin!',
    restart: 'Mulai lagi',
    copyError: 'Penyalinan ke papan klip gagal. Gunakan unduhan.',
    dropLabel: 'Seret PDF Anda ke sini',
    dropHint: 'Teks diekstrak secara otomatis saat berkas diunggah',
    errorNoText:
      'Tidak ada teks yang dapat diekstrak dari PDF ini. Kemungkinan ini dokumen hasil pindai (terdiri dari gambar): jalankan melalui alat pengenalan teks (OCR) VellumPDF, lalu kembali ke sini.',
    errorPassword: 'PDF ini dilindungi kata sandi: teks tidak dapat diekstrak.',
    errorGeneric:
      'Teks dari PDF ini tidak dapat diekstrak. Periksa apakah berkas ini valid.',
    pageSeparator: (n) => `———— Halaman ${n} ————`,
  },
  nl: {
    busy: 'Tekst wordt geëxtraheerd…',
    stats: (chars, words) =>
      `${chars.toLocaleString('nl-NL')} tekens — ${words.toLocaleString('nl-NL')} woorden`,
    downloadTxt: '.txt downloaden',
    copy: 'Kopiëren',
    copied: 'Gekopieerd!',
    restart: 'Opnieuw beginnen',
    copyError: 'Kopiëren naar het klembord is mislukt. Gebruik de download.',
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'De tekst wordt automatisch geëxtraheerd zodra u het bestand loslaat',
    errorNoText:
      'Er kon geen tekst uit deze PDF worden gehaald. Waarschijnlijk gaat het om een gescand document (opgebouwd uit afbeeldingen): gebruik eerst de tekstherkenningstool (OCR) van VellumPDF en kom daarna hier terug.',
    errorPassword: 'Deze PDF is met een wachtwoord beveiligd: de tekst kan niet worden geëxtraheerd.',
    errorGeneric:
      'De tekst van deze PDF kan niet worden geëxtraheerd. Controleer of het een geldig bestand is.',
    pageSeparator: (n) => `———— Pagina ${n} ————`,
  },
  vi: {
    busy: 'Đang trích xuất văn bản…',
    stats: (chars, words) =>
      `${chars.toLocaleString('vi-VN')} ký tự — ${words.toLocaleString('vi-VN')} từ`,
    downloadTxt: 'Tải xuống .txt',
    copy: 'Sao chép',
    copied: 'Đã sao chép!',
    restart: 'Bắt đầu lại',
    copyError: 'Sao chép vào bộ nhớ tạm thất bại. Hãy dùng tính năng tải xuống.',
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'Văn bản được trích xuất tự động ngay khi thả tệp vào',
    errorNoText:
      'Không thể trích xuất văn bản nào từ tệp PDF này. Có lẽ đây là tài liệu đã quét (gồm toàn hình ảnh): hãy xử lý qua công cụ nhận dạng văn bản (OCR) của VellumPDF, rồi quay lại đây.',
    errorPassword: 'Tệp PDF này được bảo vệ bằng mật khẩu: không thể trích xuất văn bản.',
    errorGeneric:
      'Không thể trích xuất văn bản từ tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    pageSeparator: (n) => `———— Trang ${n} ————`,
  },
}

export default function PdfToText() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [text, setText] = useState('')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const addFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    setState('working')
    try {
      const bytes = await readFileBytes(f)
      const doc = await openPdfJsDoc(bytes)

      const pages: string[] = []
      for (let i = 0; i < doc.numPages; i++) {
        const page = await doc.getPage(i + 1)
        const content = await page.getTextContent()
        let pageText = ''
        for (const item of content.items) {
          if ('str' in item) {
            // pdf.js fournit lui-même les espaces ; une ligature « fi » arrive
            // en fragment séparé au milieu d'un mot : coller sans espace.
            pageText += item.str
            if (item.hasEOL) pageText += '\n'
          }
        }
        pages.push(pageText.trim())
      }
      await closePdfJsDoc(doc)

      let full = pages[0] ?? ''
      for (let i = 1; i < pages.length; i++) {
        full += `\n\n${t.pageSeparator(i + 1)}\n\n${pages[i]}`
      }

      if (full.trim() === '') {
        setError(t.errorNoText)
        setState('idle')
        return
      }

      setFile(f)
      setText(full)
      setState('done')
    } catch (e) {
      const name = e instanceof Error ? e.name : ''
      const message = e instanceof Error ? e.message : ''
      setError(
        name === 'PasswordException' || /password|encrypt/i.test(message)
          ? t.errorPassword
          : t.errorGeneric,
      )
      setState('idle')
    }
  }

  const reset = () => {
    setFile(null)
    setText('')
    setError('')
    setCopied(false)
    setState('idle')
  }

  const handleDownload = () => {
    if (!file) return
    downloadBlob(text, `${baseName(file.name)}.txt`, 'text/plain;charset=utf-8')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      window.dispatchEvent(new Event('vellum:usage'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError(t.copyError)
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busy} />
      </ToolShell>
    )
  }

  if (state === 'done' && file) {
    const charCount = text.length
    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0

    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-semibold text-ink-900">
                {file.name}
              </p>
              <p className="text-xs text-ink-500">{t.stats(charCount, wordCount)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="gold" onClick={handleDownload}>
                <Download className="size-4" />
                {t.downloadTxt}
              </Button>
              <Button variant="ghost" onClick={handleCopy}>
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? t.copied : t.copy}
              </Button>
            </div>
          </div>

          <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-5 font-mono text-xs leading-relaxed text-ink-800">
            {text}
          </pre>

          {error && <ErrorNote message={error} />}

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
        <FileDropzone
          accept="application/pdf"
          onFiles={addFile}
          label={t.dropLabel}
          hint={t.dropHint}
        />

        {error && <ErrorNote message={error} />}
      </div>
    </ToolShell>
  )
}
