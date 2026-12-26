import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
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
import { langFromPath, type Lang } from '../../lib/i18n'
import { ToolShell } from '../../components/ToolShell'
import { SelecteurPages } from '../../components/SelecteurPages'
import { formaterPlages } from '../../lib/plages'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, TextField } from '../../components/tool-ui'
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

const tool = getTool('extraire-pages')!

interface Loaded {
  file: File
  pageCount: number
}

interface Copy {
  dropLabel: string
  dropHint: string
  pageCountLabel: (n: number) => string
  rangesLabel: string
  rangesHint: string
  statusEmpty: string
  statusNoMatch: string
  statusCount: (n: number) => string
  extractButton: string
  busyExtracting: string
  errors: {
    encrypted: string
    readInvalid: string
    extractFailed: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    rangesLabel: 'Pages à extraire',
    rangesHint: 'Ex. « 1, 3, 5-8 ». Les pages sont conservées dans l’ordre du document.',
    statusEmpty: 'Saisissez une plage valide pour lancer l’extraction.',
    statusNoMatch: 'Aucune page ne correspond à cette sélection. Vérifiez la plage saisie.',
    statusCount: (n) => `${n} page${n > 1 ? 's' : ''} seront extraites.`,
    extractButton: 'Extraire les pages',
    busyExtracting: 'Extraction des pages…',
    errors: {
      encrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être ouvert.',
      readInvalid: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier PDF valide.',
      extractFailed: 'Impossible d’extraire ces pages. Vérifiez la plage saisie.',
    },
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    rangesLabel: 'Zu extrahierende Seiten',
    rangesHint: 'Z. B. «1, 3, 5-8». Die Seiten bleiben in der Reihenfolge des Dokuments erhalten.',
    statusEmpty: 'Geben Sie einen gültigen Bereich ein, um die Extraktion zu starten.',
    statusNoMatch: 'Keine Seite entspricht dieser Auswahl. Prüfen Sie den eingegebenen Bereich.',
    statusCount: (n) => `${n} Seite${n > 1 ? 'n' : ''} werden extrahiert.`,
    extractButton: 'Seiten extrahieren',
    busyExtracting: 'Seiten werden extrahiert…',
    errors: {
      encrypted: 'Diese Datei ist passwortgeschützt und kann nicht geöffnet werden.',
      readInvalid: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige PDF-Datei handelt.',
      extractFailed: 'Diese Seiten können nicht extrahiert werden. Prüfen Sie den eingegebenen Bereich.',
    },
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    rangesLabel: 'Pagine da estrarre',
    rangesHint: 'Es. «1, 3, 5-8». Le pagine vengono mantenute nell’ordine del documento.',
    statusEmpty: 'Inserisca un intervallo valido per avviare l’estrazione.',
    statusNoMatch: 'Nessuna pagina corrisponde a questa selezione. Verifichi l’intervallo inserito.',
    statusCount: (n) =>
      `${n} ${n > 1 ? 'pagine' : 'pagina'} ${n > 1 ? 'saranno estratte' : 'sarà estratta'}.`,
    extractButton: 'Estrarre le pagine',
    busyExtracting: 'Estrazione delle pagine…',
    errors: {
      encrypted: 'Questo file è protetto da password e non può essere aperto.',
      readInvalid: 'Impossibile leggere questo PDF. Verifichi che si tratti di un file PDF valido.',
      extractFailed: 'Impossibile estrarre queste pagine. Verifichi l’intervallo inserito.',
    },
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'or click to browse your files',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    rangesLabel: 'Pages to extract',
    rangesHint: 'E.g. “1, 3, 5-8”. Pages are kept in the document’s original order.',
    statusEmpty: 'Enter a valid range to start the extraction.',
    statusNoMatch: 'No page matches this selection. Check the range you entered.',
    statusCount: (n) => `${n} page${n > 1 ? 's' : ''} will be extracted.`,
    extractButton: 'Extract pages',
    busyExtracting: 'Extracting pages…',
    errors: {
      encrypted: 'This file is password-protected and cannot be opened.',
      readInvalid: 'This PDF cannot be read. Check that it is a valid PDF file.',
      extractFailed: 'These pages cannot be extracted. Check the range you entered.',
    },
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    dropHint: 'o haga clic para explorar sus archivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    rangesLabel: 'Páginas a extraer',
    rangesHint: 'Ej. «1, 3, 5-8». Las páginas se conservan en el orden del documento.',
    statusEmpty: 'Introduzca un intervalo válido para iniciar la extracción.',
    statusNoMatch: 'Ninguna página corresponde a esta selección. Verifique el intervalo introducido.',
    statusCount: (n) => `Se extraerán ${n} página${n !== 1 ? 's' : ''}.`,
    extractButton: 'Extraer las páginas',
    busyExtracting: 'Extrayendo las páginas…',
    errors: {
      encrypted: 'Este archivo está protegido con contraseña y no puede abrirse.',
      readInvalid: 'No fue posible leer este PDF. Verifique que se trate de un archivo PDF válido.',
      extractFailed: 'No fue posible extraer estas páginas. Verifique el intervalo introducido.',
    },
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    dropHint: 'ou clique para procurar seus arquivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    rangesLabel: 'Páginas a extrair',
    rangesHint: 'Ex.: «1, 3, 5-8». As páginas são mantidas na ordem do documento.',
    statusEmpty: 'Digite um intervalo válido para iniciar a extração.',
    statusNoMatch: 'Nenhuma página corresponde a esta seleção. Verifique o intervalo digitado.',
    statusCount: (n) => `${n} página${n !== 1 ? 's serão extraídas' : ' será extraída'}.`,
    extractButton: 'Extrair as páginas',
    busyExtracting: 'Extraindo as páginas…',
    errors: {
      encrypted: 'Este arquivo está protegido por senha e não pode ser aberto.',
      readInvalid: 'Não foi possível ler este PDF. Verifique se é um arquivo PDF válido.',
      extractFailed: 'Não foi possível extrair estas páginas. Verifique o intervalo digitado.',
    },
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    rangesLabel: 'निकालने वाले पृष्ठ',
    rangesHint: 'जैसे “1, 3, 5-8”। पृष्ठ दस्तावेज़ के क्रम में ही रखे जाते हैं।',
    statusEmpty: 'निकालना शुरू करने के लिए सही सीमा लिखें।',
    statusNoMatch: 'इस चयन से कोई पृष्ठ मेल नहीं खाता। लिखी गई सीमा जाँचें।',
    statusCount: (n) => `${n} पृष्ठ निकाले जाएँगे।`,
    extractButton: 'पृष्ठ निकालें',
    busyExtracting: 'पृष्ठ निकाले जा रहे हैं…',
    errors: {
      encrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
      readInvalid: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF फ़ाइल है।',
      extractFailed: 'ये पृष्ठ निकाले नहीं जा सके। लिखी गई सीमा जाँचें।',
    },
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    rangesLabel: 'الصفحات المراد استخراجها',
    rangesHint: 'مثال: «1, 3, 5-8». تُحفظ الصفحات بترتيب المستند.',
    statusEmpty: 'أدخل نطاقًا صالحًا لبدء الاستخراج.',
    statusNoMatch: 'لا توجد صفحة تطابق هذا التحديد. تحقق من النطاق المُدخَل.',
    statusCount: (n) => `ستُستخرج ${formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}.`,
    extractButton: 'استخراج الصفحات',
    busyExtracting: 'جارٍ استخراج الصفحات…',
    errors: {
      encrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن فتحه.',
      readInvalid: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف PDF صالح.',
      extractFailed: 'تعذّر استخراج هذه الصفحات. تحقق من النطاق المُدخَل.',
    },
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageCountLabel: (n) => `${n} หน้า`,
    rangesLabel: 'หน้าที่ต้องการดึง',
    rangesHint: 'เช่น “1, 3, 5-8” หน้าจะถูกเก็บตามลำดับของเอกสาร',
    statusEmpty: 'ป้อนช่วงหน้าที่ถูกต้องเพื่อเริ่มดึงหน้า',
    statusNoMatch: 'ไม่มีหน้าใดตรงกับที่เลือก โปรดตรวจสอบช่วงหน้าที่ป้อน',
    statusCount: (n) => `จะดึง ${n} หน้า`,
    extractButton: 'ดึงหน้า',
    busyExtracting: 'กำลังดึงหน้า…',
    errors: {
      encrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
      readInvalid: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ PDF ที่ถูกต้อง',
      extractFailed: 'ดึงหน้าเหล่านี้ไม่ได้ โปรดตรวจสอบช่วงหน้าที่ป้อน',
    },
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    dropHint: 'またはクリックしてファイルを選択',
    pageCountLabel: (n) => `${n}ページ`,
    rangesLabel: '抽出するページ',
    rangesHint: '例：「1, 3, 5-8」。ページはドキュメントの順序で保たれます。',
    statusEmpty: '抽出を始めるには、有効な範囲を入力してください。',
    statusNoMatch: 'この指定に該当するページはありません。入力した範囲をご確認ください。',
    statusCount: (n) => `${n}ページが抽出されます。`,
    extractButton: 'ページを抽出',
    busyExtracting: 'ページを抽出しています…',
    errors: {
      encrypted: 'このファイルはパスワードで保護されているため、開けません。',
      readInvalid: 'このPDFを読み取れませんでした。有効なPDFファイルかどうかご確認ください。',
      extractFailed: 'これらのページを抽出できませんでした。入力した範囲をご確認ください。',
    },
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    rangesLabel: 'Сторінки для витягнення',
    rangesHint: 'Напр.: «1, 3, 5-8». Сторінки зберігаються в порядку документа.',
    statusEmpty: 'Введіть дійсний діапазон, щоб почати витягнення.',
    statusNoMatch: 'Жодна сторінка не відповідає цьому вибору. Перевірте введений діапазон.',
    statusCount: (n) => `Сторінок буде витягнуто: ${n}.`,
    extractButton: 'Витягти сторінки',
    busyExtracting: 'Витягнення сторінок…',
    errors: {
      encrypted: 'Цей файл захищено паролем, і його не можна відкрити.',
      readInvalid: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний PDF-файл.',
      extractFailed: 'Не вдалося витягти ці сторінки. Перевірте введений діапазон.',
    },
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageCountLabel: (n) => `${n}페이지`,
    rangesLabel: '추출할 페이지',
    rangesHint: '예: 「1, 3, 5-8」. 페이지는 문서의 순서대로 유지됩니다.',
    statusEmpty: '추출을 시작하려면 올바른 범위를 입력하세요.',
    statusNoMatch: '이 선택에 해당하는 페이지가 없습니다. 입력한 범위를 확인해 주세요.',
    statusCount: (n) => `${n}페이지를 추출합니다.`,
    extractButton: '페이지 추출',
    busyExtracting: '페이지를 추출하는 중…',
    errors: {
      encrypted: '이 파일은 비밀번호로 보호되어 있어 열 수 없습니다.',
      readInvalid: '이 PDF를 읽을 수 없습니다. 올바른 PDF 파일인지 확인해 주세요.',
      extractFailed: '이 페이지들을 추출할 수 없습니다. 입력한 범위를 확인해 주세요.',
    },
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    rangesLabel: 'Страницы для извлечения',
    rangesHint: 'Напр. «1, 3, 5-8». Страницы сохраняются в порядке документа.',
    statusEmpty: 'Введите допустимый диапазон, чтобы запустить извлечение.',
    statusNoMatch: 'Ни одна страница не соответствует этому выбору. Проверьте введённый диапазон.',
    statusCount: (n) => `Будет извлечено страниц: ${n}.`,
    extractButton: 'Извлечь страницы',
    busyExtracting: 'Извлечение страниц…',
    errors: {
      encrypted: 'Этот файл защищён паролем и не может быть открыт.',
      readInvalid: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл PDF.',
      extractFailed: 'Не удалось извлечь эти страницы. Проверьте введённый диапазон.',
    },
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '或点击浏览您的文件',
    pageCountLabel: (n) => `${n} 页`,
    rangesLabel: '要提取的页面',
    rangesHint: '例如“1, 3, 5-8”。页面会按文档中的顺序保留。',
    statusEmpty: '请输入有效的页码范围，以开始提取。',
    statusNoMatch: '没有任何页面符合此选择。请检查输入的页码范围。',
    statusCount: (n) => `将提取 ${n} 页。`,
    extractButton: '提取页面',
    busyExtracting: '正在提取页面…',
    errors: {
      encrypted: '此文件受密码保护，无法打开。',
      readInvalid: '无法读取此 PDF。请确认它是有效的 PDF 文件。',
      extractFailed: '无法提取这些页面。请检查输入的页码范围。',
    },
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    rangesLabel: 'Strony do wyodrębnienia',
    rangesHint: 'Np.: „1, 3, 5-8”. Strony zachowują kolejność z dokumentu.',
    statusEmpty: 'Wpisz prawidłowy zakres, aby rozpocząć wyodrębnianie.',
    statusNoMatch: 'Żadna strona nie pasuje do tego wyboru. Sprawdź wpisany zakres.',
    statusCount: (n) => `Do wyodrębnienia: ${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}.`,
    extractButton: 'Wyodrębnij strony',
    busyExtracting: 'Wyodrębnianie stron…',
    errors: {
      encrypted: 'Ten plik jest zabezpieczony hasłem i nie można go otworzyć.',
      readInvalid: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik PDF.',
      extractFailed: 'Nie udało się wyodrębnić tych stron. Sprawdź wpisany zakres.',
    },
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageCountLabel: (n) => `${n} sayfa`,
    rangesLabel: 'Çıkarılacak sayfalar',
    rangesHint: 'Örn.: «1, 3, 5-8». Sayfalar belgedeki sırayla korunur.',
    statusEmpty: 'Çıkarmayı başlatmak için geçerli bir aralık girin.',
    statusNoMatch: 'Bu seçime uyan sayfa yok. Girdiğiniz aralığı kontrol edin.',
    statusCount: (n) => `${n} sayfa çıkarılacak.`,
    extractButton: 'Sayfaları çıkar',
    busyExtracting: 'Sayfalar çıkarılıyor…',
    errors: {
      encrypted: 'Bu dosya parola korumalı ve açılamıyor.',
      readInvalid: 'Bu PDF okunamadı. Geçerli bir PDF dosyası olduğundan emin olun.',
      extractFailed: 'Bu sayfalar çıkarılamadı. Girdiğiniz aralığı kontrol edin.',
    },
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageCountLabel: (n) => `${n} halaman`,
    rangesLabel: 'Halaman yang akan diekstrak',
    rangesHint: 'Contoh: «1, 3, 5-8». Halaman disimpan sesuai urutan dokumen.',
    statusEmpty: 'Masukkan rentang yang valid untuk memulai ekstraksi.',
    statusNoMatch: 'Tidak ada halaman yang sesuai dengan pilihan ini. Periksa kembali rentang yang dimasukkan.',
    statusCount: (n) => `${n} halaman akan diekstrak.`,
    extractButton: 'Ekstrak halaman',
    busyExtracting: 'Mengekstrak halaman…',
    errors: {
      encrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat dibuka.',
      readInvalid: 'PDF ini tidak dapat dibaca. Pastikan berkas ini adalah PDF yang valid.',
      extractFailed: 'Halaman ini tidak dapat diekstrak. Periksa kembali rentang yang dimasukkan.',
    },
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageCountLabel: (n) => `${n} pagina${n !== 1 ? '’s' : ''}`,
    rangesLabel: 'Te extraheren pagina’s',
    rangesHint: 'Bijv.: “1, 3, 5-8”. De pagina’s blijven in de volgorde van het document.',
    statusEmpty: 'Voer een geldig bereik in om de extractie te starten.',
    statusNoMatch: 'Geen enkele pagina komt overeen met deze selectie. Controleer het ingevoerde bereik.',
    statusCount: (n) => `${n} pagina${n !== 1 ? '’s worden geëxtraheerd' : ' wordt geëxtraheerd'}.`,
    extractButton: 'Pagina’s extraheren',
    busyExtracting: 'Pagina’s worden geëxtraheerd…',
    errors: {
      encrypted: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden geopend.',
      readInvalid: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig PDF-bestand is.',
      extractFailed: 'Deze pagina’s kunnen niet worden geëxtraheerd. Controleer het ingevoerde bereik.',
    },
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageCountLabel: (n) => `${n} trang`,
    rangesLabel: 'Các trang cần trích xuất',
    rangesHint: 'Ví dụ: "1, 3, 5-8". Các trang được giữ theo đúng thứ tự của tài liệu.',
    statusEmpty: 'Hãy nhập một phạm vi hợp lệ để bắt đầu trích xuất.',
    statusNoMatch: 'Không có trang nào phù hợp với lựa chọn này. Hãy kiểm tra lại phạm vi đã nhập.',
    statusCount: (n) => `${n} trang sẽ được trích xuất.`,
    extractButton: 'Trích xuất các trang',
    busyExtracting: 'Đang trích xuất các trang…',
    errors: {
      encrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể mở.',
      readInvalid: 'Không thể đọc tệp PDF này. Hãy kiểm tra đây là tệp PDF hợp lệ.',
      extractFailed: 'Không thể trích xuất các trang này. Hãy kiểm tra lại phạm vi đã nhập.',
    },
  },
}

export default function ExtractPages() {
  const t = COPY[langFromPath(useLocation().pathname)]

  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [ranges, setRanges] = useState('')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    try {
      const doc = await loadPdf(await readFileBytes(file))
      setLoaded({ file, pageCount: doc.getPageCount() })
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encrypted
          : t.errors.readInvalid,
      )
    }
  }

  const reset = () => {
    setLoaded(null)
    setRanges('')
    setResult(null)
    setError('')
    setState('idle')
  }

  const indices = loaded ? parsePageRanges(ranges, loaded.pageCount) : []

  const extract = async () => {
    if (!loaded || indices.length === 0) return
    setState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const src = await loadPdf(await readFileBytes(loaded.file))
      const out = await PDFDocument.create()
      const pages = await out.copyPages(src, indices)
      pages.forEach((p) => out.addPage(p))
      setResult(await savePdf(out))
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encrypted
          : t.errors.extractFailed,
      )
      setState('ready')
    }
  }

  const filename = loaded ? `extrait-${baseName(loaded.file.name)}.pdf` : 'extrait.pdf'

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyExtracting} />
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

  let status = t.statusEmpty
  if (loaded && ranges.trim() !== '') {
    status = indices.length === 0 ? t.statusNoMatch : t.statusCount(indices.length)
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {!loaded && (
          <FileDropzone
            accept="application/pdf"
            onFiles={addFile}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && <ErrorNote message={error} />}

        {loaded && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">
                  {loaded.file.name}
                </p>
                <p className="text-xs text-ink-500">
                  {formatBytes(loaded.file.size)} — {t.pageCountLabel(loaded.pageCount)}
                </p>
              </div>
            </div>

            <OptionRow label={t.rangesLabel} hint={t.rangesHint}>
              <TextField
                value={ranges}
                onChange={(e) => setRanges(e.target.value)}
                placeholder="1, 3, 5-8"
                className="w-64"
              />
            </OptionRow>

            <SelecteurPages
              file={loaded.file}
              pageCount={loaded.pageCount}
              selection={indices}
              onSelection={(ix) => setRanges(formaterPlages(ix))}
            />

            <p className="text-center text-sm text-ink-500">{status}</p>

            <Button onClick={extract} disabled={indices.length === 0} className="bouton-final self-center">
              {t.extractButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
