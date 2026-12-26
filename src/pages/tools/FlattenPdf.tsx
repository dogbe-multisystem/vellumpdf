import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import {
  downloadBlob,
  formatBytes,
  readFileBytes,
  loadPdf,
  savePdf,
  baseName,
} from '../../lib/pdf'
import { langFromPath, type Lang } from '../../lib/i18n'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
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

const tool = getTool('aplatir')!

interface Copy {
  dropLabel: string
  replaceLabel: string
  dropHint: string
  pageCountLabel: (n: number) => string
  fieldsDetected: (n: number) => string
  noFieldsWarning: string
  explanation: string
  flattenButton: string
  busyFlattening: string
  errors: {
    encryptedLoad: string
    loadInvalid: string
    encryptedFlatten: string
    flattenFailed: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    replaceLabel: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    fieldsDetected: (n) => `Champs de formulaire détectés : ${n}`,
    noFieldsWarning: 'Aucun champ de formulaire détecté — l’effet sera limité.',
    explanation:
      'L’aplatissement fond les champs de formulaire et annotations dans le contenu de la page : le document devient figé et identique partout.',
    flattenButton: 'Aplatir le document',
    busyFlattening: 'Aplatissement de votre document…',
    errors: {
      encryptedLoad: 'Ce PDF est protégé par mot de passe et ne peut pas être traité.',
      loadInvalid: 'Impossible de charger ce PDF. Vérifiez qu’il est valide.',
      encryptedFlatten: 'Ce PDF est protégé par mot de passe et ne peut pas être aplati.',
      flattenFailed: 'Impossible d’aplatir ce PDF. Vérifiez qu’il est valide.',
    },
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    replaceLabel: 'PDF ersetzen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    fieldsDetected: (n) => `Erkannte Formularfelder: ${n}`,
    noFieldsWarning: 'Keine Formularfelder erkannt — die Wirkung ist begrenzt.',
    explanation:
      'Die Fixierung verschmilzt Formularfelder und Anmerkungen mit dem Seiteninhalt: Das Dokument wird eingefroren und überall identisch.',
    flattenButton: 'Dokument fixieren',
    busyFlattening: 'Ihr Dokument wird fixiert…',
    errors: {
      encryptedLoad: 'Dieses PDF ist passwortgeschützt und kann nicht verarbeitet werden.',
      loadInvalid: 'Dieses PDF kann nicht geladen werden. Prüfen Sie, ob es gültig ist.',
      encryptedFlatten: 'Dieses PDF ist passwortgeschützt und kann nicht fixiert werden.',
      flattenFailed: 'Dieses PDF kann nicht fixiert werden. Prüfen Sie, ob es gültig ist.',
    },
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    replaceLabel: 'Sostituire il PDF',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    fieldsDetected: (n) => `Campi modulo rilevati: ${n}`,
    noFieldsWarning: 'Nessun campo modulo rilevato — l’effetto sarà limitato.',
    explanation:
      'L’appiattimento fonde i campi modulo e le annotazioni nel contenuto della pagina: il documento diventa fisso e identico ovunque.',
    flattenButton: 'Appiattire il documento',
    busyFlattening: 'Appiattimento del Suo documento…',
    errors: {
      encryptedLoad: 'Questo PDF è protetto da password e non può essere elaborato.',
      loadInvalid: 'Impossibile caricare questo PDF. Verifichi che sia valido.',
      encryptedFlatten: 'Questo PDF è protetto da password e non può essere appiattito.',
      flattenFailed: 'Impossibile appiattire questo PDF. Verifichi che sia valido.',
    },
  },
  en: {
    dropLabel: 'Drop your PDF here',
    replaceLabel: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    fieldsDetected: (n) => `Form fields detected: ${n}`,
    noFieldsWarning: 'No form fields detected — the effect will be limited.',
    explanation:
      'Flattening merges form fields and annotations into the page content: the document becomes fixed and identical everywhere.',
    flattenButton: 'Flatten the document',
    busyFlattening: 'Flattening your document…',
    errors: {
      encryptedLoad: 'This PDF is password-protected and cannot be processed.',
      loadInvalid: 'This PDF cannot be loaded. Check that it is valid.',
      encryptedFlatten: 'This PDF is password-protected and cannot be flattened.',
      flattenFailed: 'This PDF cannot be flattened. Check that it is valid.',
    },
  },
  es: {
    dropLabel: 'Suelte su PDF aquí',
    replaceLabel: 'Reemplazar el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'página' : 'páginas'}`,
    fieldsDetected: (n) => `Campos de formulario detectados: ${n}`,
    noFieldsWarning: 'No se detectó ningún campo de formulario — el efecto será limitado.',
    explanation:
      'El aplanado funde los campos de formulario y las anotaciones en el contenido de la página: el documento queda fijo e idéntico en todas partes.',
    flattenButton: 'Aplanar el documento',
    busyFlattening: 'Aplanando su documento…',
    errors: {
      encryptedLoad: 'Este PDF está protegido con contraseña y no puede procesarse.',
      loadInvalid: 'No se puede cargar este PDF. Compruebe que sea válido.',
      encryptedFlatten: 'Este PDF está protegido con contraseña y no puede aplanarse.',
      flattenFailed: 'No se puede aplanar este PDF. Compruebe que sea válido.',
    },
  },
  pt: {
    dropLabel: 'Solte o seu PDF aqui',
    replaceLabel: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'página' : 'páginas'}`,
    fieldsDetected: (n) => `Campos de formulário detectados: ${n}`,
    noFieldsWarning: 'Nenhum campo de formulário detectado — o efeito será limitado.',
    explanation:
      'O achatamento funde os campos de formulário e as anotações ao conteúdo da página: o documento fica fixo e idêntico em qualquer lugar.',
    flattenButton: 'Achatar o documento',
    busyFlattening: 'Achatando o seu documento…',
    errors: {
      encryptedLoad: 'Este PDF está protegido por senha e não pode ser processado.',
      loadInvalid: 'Não foi possível carregar este PDF. Verifique se é válido.',
      encryptedFlatten: 'Este PDF está protegido por senha e não pode ser achatado.',
      flattenFailed: 'Não foi possível achatar este PDF. Verifique se é válido.',
    },
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    replaceLabel: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    fieldsDetected: (n) => `पहचाने गए फ़ॉर्म फ़ील्ड: ${n}`,
    noFieldsWarning: 'कोई फ़ॉर्म फ़ील्ड नहीं मिला — असर सीमित रहेगा।',
    explanation:
      'फ़्लैटन करने से फ़ॉर्म फ़ील्ड और एनोटेशन पृष्ठ की सामग्री में मिल जाते हैं: दस्तावेज़ स्थिर हो जाता है और हर जगह एक जैसा दिखता है।',
    flattenButton: 'दस्तावेज़ फ़्लैटन करें',
    busyFlattening: 'आपका दस्तावेज़ फ़्लैटन हो रहा है…',
    errors: {
      encryptedLoad: 'यह PDF पासवर्ड से सुरक्षित है और प्रोसेस नहीं की जा सकती।',
      loadInvalid: 'यह PDF लोड नहीं की जा सकी। जाँच लें कि वह मान्य है।',
      encryptedFlatten: 'यह PDF पासवर्ड से सुरक्षित है और फ़्लैटन नहीं की जा सकती।',
      flattenFailed: 'यह PDF फ़्लैटन नहीं की जा सकी। जाँच लें कि वह मान्य है।',
    },
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    replaceLabel: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    fieldsDetected: (n) => `حقول النموذج المكتشفة: ${n}`,
    noFieldsWarning: 'لم يُكتشف أي حقل نموذج — سيكون الأثر محدودًا.',
    explanation:
      'يدمج التسطيح حقول النموذج والتعليقات في محتوى الصفحة: يصبح المستند ثابتًا ومتطابقًا في كل مكان.',
    flattenButton: 'تسطيح المستند',
    busyFlattening: 'جارٍ تسطيح مستندك…',
    errors: {
      encryptedLoad: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن معالجته.',
      loadInvalid: 'تعذّر تحميل ملف PDF هذا. تأكد من أنه صالح.',
      encryptedFlatten: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن تسطيحه.',
      flattenFailed: 'تعذّر تسطيح ملف PDF هذا. تأكد من أنه صالح.',
    },
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    replaceLabel: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageCountLabel: (n) => `${n} หน้า`,
    fieldsDetected: (n) => `ตรวจพบช่องแบบฟอร์ม: ${n}`,
    noFieldsWarning: 'ไม่พบช่องแบบฟอร์ม ผลที่ได้จะมีจำกัด',
    explanation:
      'การแฟลตเทนรวมช่องแบบฟอร์มและคำอธิบายประกอบเข้ากับเนื้อหาของหน้า เอกสารจะถูกตรึงและเหมือนกันทุกที่',
    flattenButton: 'แฟลตเทนเอกสาร',
    busyFlattening: 'กำลังแฟลตเทนเอกสารของคุณ…',
    errors: {
      encryptedLoad: 'PDF นี้ป้องกันด้วยรหัสผ่านและประมวลผลไม่ได้',
      loadInvalid: 'โหลด PDF นี้ไม่ได้ โปรดตรวจสอบว่าไฟล์ถูกต้อง',
      encryptedFlatten: 'PDF นี้ป้องกันด้วยรหัสผ่านและแฟลตเทนไม่ได้',
      flattenFailed: 'แฟลตเทน PDF นี้ไม่ได้ โปรดตรวจสอบว่าไฟล์ถูกต้อง',
    },
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    replaceLabel: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageCountLabel: (n) => `${n}ページ`,
    fieldsDetected: (n) => `検出されたフォーム項目：${n}個`,
    noFieldsWarning: 'フォーム項目が検出されませんでした。効果は限定的です。',
    explanation:
      'フラット化は、フォーム項目と注釈をページの内容に統合します。ドキュメントは固定され、どこで開いても同じ見た目になります。',
    flattenButton: 'ドキュメントをフラット化',
    busyFlattening: 'ドキュメントをフラット化しています…',
    errors: {
      encryptedLoad: 'このPDFはパスワードで保護されているため、処理できません。',
      loadInvalid: 'このPDFを読み込めませんでした。有効かどうかご確認ください。',
      encryptedFlatten: 'このPDFはパスワードで保護されているため、フラット化できません。',
      flattenFailed: 'このPDFをフラット化できませんでした。有効かどうかご確認ください。',
    },
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    replaceLabel: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    fieldsDetected: (n) => `Виявлено полів форми: ${n}`,
    noFieldsWarning: 'Полів форми не виявлено: ефект буде обмеженим.',
    explanation:
      'Зведення шарів зливає поля форм і анотації з вмістом сторінки: документ стає фіксованим і однаковим усюди.',
    flattenButton: 'Звести шари документа',
    busyFlattening: 'Зведення шарів документа…',
    errors: {
      encryptedLoad: 'Цей PDF захищено паролем, і його не можна обробити.',
      loadInvalid: 'Не вдалося завантажити цей PDF. Перевірте, чи він дійсний.',
      encryptedFlatten: 'Цей PDF захищено паролем, і шари в ньому не можна звести.',
      flattenFailed: 'Не вдалося звести шари цього PDF. Перевірте, чи він дійсний.',
    },
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    replaceLabel: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageCountLabel: (n) => `${n}페이지`,
    fieldsDetected: (n) => `감지된 양식 필드: ${n}개`,
    noFieldsWarning: '감지된 양식 필드가 없습니다. 효과가 제한적일 수 있습니다.',
    explanation:
      '평면화는 양식 필드와 주석을 페이지 내용에 합쳐, 문서를 어디서나 똑같이 보이는 고정된 상태로 만듭니다.',
    flattenButton: '문서 평면화',
    busyFlattening: '문서를 평면화하는 중…',
    errors: {
      encryptedLoad: '이 PDF는 비밀번호로 보호되어 있어 처리할 수 없습니다.',
      loadInvalid: '이 PDF를 불러올 수 없습니다. 올바른 파일인지 확인해 주세요.',
      encryptedFlatten: '이 PDF는 비밀번호로 보호되어 있어 평면화할 수 없습니다.',
      flattenFailed: '이 PDF를 평면화할 수 없습니다. 올바른 파일인지 확인해 주세요.',
    },
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    replaceLabel: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    fieldsDetected: (n) => `Обнаружено полей формы: ${n}`,
    noFieldsWarning: 'Полей формы не обнаружено — эффект будет ограничен.',
    explanation:
      'Сведение слоёв объединяет поля формы и аннотации с содержимым страницы: документ становится зафиксированным и одинаковым везде.',
    flattenButton: 'Свести слои документа',
    busyFlattening: 'Сведение слоёв вашего документа…',
    errors: {
      encryptedLoad: 'Этот PDF защищён паролем и не может быть обработан.',
      loadInvalid: 'Не удалось загрузить этот PDF. Убедитесь, что он исправен.',
      encryptedFlatten: 'Этот PDF защищён паролем, и слои в нём нельзя свести.',
      flattenFailed: 'Не удалось свести слои этого PDF. Убедитесь, что он исправен.',
    },
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    replaceLabel: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageCountLabel: (n) => `${n} 页`,
    fieldsDetected: (n) => `检测到的表单字段：${n}`,
    noFieldsWarning: '没有检测到表单字段——效果会很有限。',
    explanation:
      '拼合会把表单字段和批注融入页面内容：文档就此定稿，在任何地方看起来都一样。',
    flattenButton: '拼合文档',
    busyFlattening: '正在拼合您的文档…',
    errors: {
      encryptedLoad: '此 PDF 受密码保护，无法处理。',
      loadInvalid: '无法加载此 PDF。请确认它是有效的。',
      encryptedFlatten: '此 PDF 受密码保护，无法拼合。',
      flattenFailed: '无法拼合此 PDF。请确认它是有效的。',
    },
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    replaceLabel: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    fieldsDetected: (n) => `Wykryte pola formularza: ${n}`,
    noFieldsWarning: 'Nie wykryto żadnego pola formularza — efekt będzie ograniczony.',
    explanation:
      'Spłaszczenie scala pola formularza i adnotacje z treścią strony: dokument staje się trwały i wygląda identycznie wszędzie.',
    flattenButton: 'Spłaszcz dokument',
    busyFlattening: 'Spłaszczanie dokumentu…',
    errors: {
      encryptedLoad: 'Ten plik PDF jest zabezpieczony hasłem i nie można go przetworzyć.',
      loadInvalid: 'Nie udało się wczytać tego pliku PDF. Sprawdź, czy jest prawidłowy.',
      encryptedFlatten: 'Ten plik PDF jest zabezpieczony hasłem i nie można go spłaszczyć.',
      flattenFailed: 'Nie udało się spłaszczyć tego pliku PDF. Sprawdź, czy jest prawidłowy.',
    },
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    replaceLabel: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageCountLabel: (n) => `${n} sayfa`,
    fieldsDetected: (n) => `Tespit edilen form alanları: ${n}`,
    noFieldsWarning: 'Form alanı tespit edilmedi — etki sınırlı olacaktır.',
    explanation:
      'Düzleştirme, form alanlarını ve notları sayfa içeriğiyle kaynaştırır: belge sabitlenir ve her yerde aynı görünür.',
    flattenButton: 'Belgeyi düzleştir',
    busyFlattening: 'Belgeniz düzleştiriliyor…',
    errors: {
      encryptedLoad: 'Bu PDF parola korumalı ve işlenemiyor.',
      loadInvalid: 'Bu PDF yüklenemedi. Geçerli olduğundan emin olun.',
      encryptedFlatten: 'Bu PDF parola korumalı ve düzleştirilemiyor.',
      flattenFailed: 'Bu PDF düzleştirilemedi. Geçerli olduğundan emin olun.',
    },
  },
  id: {
    dropLabel: 'Letakkan berkas PDF Anda di sini',
    replaceLabel: 'Ganti berkas PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageCountLabel: (n) => `${n} halaman`,
    fieldsDetected: (n) => `Bidang formulir yang terdeteksi: ${n}`,
    noFieldsWarning: 'Tidak ada bidang formulir yang terdeteksi — efeknya akan terbatas.',
    explanation:
      'Perataan menggabungkan bidang formulir dan anotasi ke dalam konten halaman: dokumen menjadi tetap dan identik di mana saja.',
    flattenButton: 'Ratakan dokumen',
    busyFlattening: 'Meratakan dokumen Anda…',
    errors: {
      encryptedLoad: 'PDF ini dilindungi kata sandi dan tidak dapat diproses.',
      loadInvalid: 'Berkas PDF ini tidak dapat dimuat. Periksa apakah berkas tersebut valid.',
      encryptedFlatten: 'PDF ini dilindungi kata sandi dan tidak dapat diratakan.',
      flattenFailed: 'PDF ini tidak dapat diratakan. Periksa apakah berkas tersebut valid.',
    },
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    replaceLabel: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'pagina' : 'pagina’s'}`,
    fieldsDetected: (n) => `Gedetecteerde formuliervelden: ${n}`,
    noFieldsWarning: 'Geen formulierveld gedetecteerd — het effect zal beperkt zijn.',
    explanation:
      'Afvlakken voegt de formuliervelden en annotaties samen met de inhoud van de pagina: het document wordt vast en overal identiek.',
    flattenButton: 'Document afvlakken',
    busyFlattening: 'Uw document wordt afgevlakt…',
    errors: {
      encryptedLoad: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden verwerkt.',
      loadInvalid: 'Deze PDF kan niet worden geladen. Controleer of hij geldig is.',
      encryptedFlatten: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden afgevlakt.',
      flattenFailed: 'Deze PDF kan niet worden afgevlakt. Controleer of hij geldig is.',
    },
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    replaceLabel: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageCountLabel: (n) => `${n} trang`,
    fieldsDetected: (n) => `Số trường biểu mẫu được phát hiện: ${n}`,
    noFieldsWarning: 'Không phát hiện trường biểu mẫu nào — hiệu quả sẽ hạn chế.',
    explanation:
      'Việc làm phẳng hợp nhất các trường biểu mẫu và chú thích vào nội dung của trang: tài liệu trở nên cố định và giống hệt nhau ở mọi nơi.',
    flattenButton: 'Làm phẳng tài liệu',
    busyFlattening: 'Đang làm phẳng tài liệu của bạn…',
    errors: {
      encryptedLoad: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể xử lý.',
      loadInvalid: 'Không thể tải tệp PDF này. Hãy kiểm tra tệp có hợp lệ không.',
      encryptedFlatten: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể làm phẳng.',
      flattenFailed: 'Không thể làm phẳng tệp PDF này. Hãy kiểm tra tệp có hợp lệ không.',
    },
  },
}

export default function FlattenPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]

  const [file, setFile] = useState<File | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [fieldCount, setFieldCount] = useState(0)
  const [filename, setFilename] = useState('')

  const addFile = async (files: File[]) => {
    if (files.length === 0) return
    const f = files[0]
    setFile(f)
    setFilename(f.name)
    setError('')
    setState('ready')

    // Charger les métadonnées
    try {
      const bytes = await readFileBytes(f)
      const doc = await loadPdf(bytes)
      setPageCount(doc.getPageCount())
      try {
        const formFields = doc.getForm().getFields()
        setFieldCount(formFields.length)
      } catch {
        setFieldCount(0)
      }
    } catch (e) {
      const msg =
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encryptedLoad
          : t.errors.loadInvalid
      setError(msg)
      setState('idle')
      setFile(null)
    }
  }

  const flatten = async () => {
    if (!file) return
    setState('working')
    setError('')
    try {
      const bytes = await readFileBytes(file)
      const doc = await loadPdf(bytes)
      try {
        doc.getForm().flatten()
      } catch {
        // Pas de formulaire à aplatir, on continue
      }
      const output = await savePdf(doc)
      setResult(output)
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errors.encryptedFlatten
          : t.errors.flattenFailed,
      )
      setState('ready')
    }
  }

  const reset = () => {
    setFile(null)
    setResult(null)
    setError('')
    setState('idle')
    setPageCount(0)
    setFieldCount(0)
    setFilename('')
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyFlattening} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={`aplati-${baseName(filename)}.pdf`}
          size={result.byteLength}
          onDownload={() =>
            downloadBlob(result.slice(), `aplati-${baseName(filename)}.pdf`)
          }
          onReset={reset}
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={addFile}
          label={file ? t.replaceLabel : t.dropLabel}
          hint={t.dropHint}
          compact={file !== null}
        />

        {error && <ErrorNote message={error} />}

        {file && (
          <div className="flex flex-col gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <div className="flex items-center gap-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">
                  {file.name}
                </p>
                <p className="text-xs text-ink-500">
                  {formatBytes(file.size)} — {t.pageCountLabel(pageCount)}
                </p>
              </div>
            </div>

            <div className="border-t border-ink-900/10 pt-3">
              <p className="mb-2 text-xs font-medium text-ink-700">
                {t.fieldsDetected(fieldCount)}
              </p>
              {fieldCount === 0 && (
                <p className="text-xs italic text-ink-500">{t.noFieldsWarning}</p>
              )}
            </div>

            <p className="text-xs leading-relaxed text-ink-500">{t.explanation}</p>

            <Button onClick={flatten} className="bouton-final self-center">
              {t.flattenButton}
            </Button>
          </div>
        )}
      </div>
    </ToolShell>
  )
}
