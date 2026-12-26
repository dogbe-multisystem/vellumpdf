import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FileType } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, loadPdf, parsePageRanges, readFileBytes } from '../../lib/pdf'
import { construireDocx, extrairePages, sansTexte } from '../../lib/office'
import { confierDernierDepot } from '../../lib/relais'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  ResultPanel,
  TextField,
} from '../../components/tool-ui'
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

const tool = getTool('pdf-vers-word')!

interface Copy {
  dropLabelInitial: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  inFile: string
  rangeLabel: string
  rangeHint: string
  rangePlaceholder: string
  rangeInvalid: string
  convertLabel: string
  busyOpening: string
  busyPage: (n: number, total: number) => string
  busyBuilding: string
  disclaimer: string
  errorNoText: string
  errorNoTextLink: string
  errorPassword: string
  errorOpen: string
  errorConvert: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    inFile: 'dans',
    rangeLabel: 'Pages à convertir',
    rangeHint: 'Vide = tout le document. Exemple : 1-3, 5, 8-10',
    rangePlaceholder: 'Toutes les pages',
    rangeInvalid: 'Cette plage ne correspond à aucune page du document.',
    convertLabel: 'Convertir en Word',
    busyOpening: 'Lecture de votre PDF…',
    busyPage: (n, total) => `Page ${n} sur ${total}`,
    busyBuilding: 'Composition du document Word…',
    disclaimer:
      'VellumPDF exporte le texte et la structure déduite du document — titres, paragraphes, gras et italique. Ce n’est pas une copie de la mise en page : colonnes, tableaux, images et positionnement précis ne sont pas reproduits.',
    errorNoText:
      'Aucun texte n’a pu être extrait de ce PDF. Il s’agit probablement d’un document scanné, composé d’images : passez-le d’abord par la reconnaissance de texte, puis revenez ici.',
    errorNoTextLink: 'Rendre ce PDF lisible (OCR)',
    errorPassword: 'Ce PDF est protégé par mot de passe : son texte ne peut pas être extrait.',
    errorOpen: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorConvert: 'Impossible de convertir ce PDF en document Word. Réessayez.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihr PDF hier ab',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    inFile: 'in',
    rangeLabel: 'Zu konvertierende Seiten',
    rangeHint: 'Leer = ganzes Dokument. Beispiel: 1-3, 5, 8-10',
    rangePlaceholder: 'Alle Seiten',
    rangeInvalid: 'Dieser Bereich entspricht keiner Seite des Dokuments.',
    convertLabel: 'In Word umwandeln',
    busyOpening: 'Ihr PDF wird gelesen…',
    busyPage: (n, total) => `Seite ${n} von ${total}`,
    busyBuilding: 'Das Word-Dokument wird zusammengestellt…',
    disclaimer:
      'VellumPDF exportiert den Text und die abgeleitete Struktur des Dokuments — Überschriften, Absätze, Fett und Kursiv. Es ist keine Kopie des Layouts: Spalten, Tabellen, Bilder und die genaue Positionierung werden nicht übernommen.',
    errorNoText:
      'Aus diesem PDF konnte kein Text extrahiert werden. Es handelt sich wahrscheinlich um ein gescanntes Dokument aus Bildern: Führen Sie es zuerst durch die Texterkennung und kehren Sie dann hierher zurück.',
    errorNoTextLink: 'Dieses PDF lesbar machen (OCR)',
    errorPassword: 'Dieses PDF ist passwortgeschützt: Sein Text kann nicht extrahiert werden.',
    errorOpen:
      'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    errorConvert:
      'Dieses PDF konnte nicht in ein Word-Dokument umgewandelt werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabelInitial: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    inFile: 'in',
    rangeLabel: 'Pagine da convertire',
    rangeHint: 'Vuoto = tutto il documento. Esempio: 1-3, 5, 8-10',
    rangePlaceholder: 'Tutte le pagine',
    rangeInvalid: 'Questo intervallo non corrisponde a nessuna pagina del documento.',
    convertLabel: 'Converti in Word',
    busyOpening: 'Lettura del Suo PDF in corso…',
    busyPage: (n, total) => `Pagina ${n} di ${total}`,
    busyBuilding: 'Composizione del documento Word…',
    disclaimer:
      'VellumPDF esporta il testo e la struttura dedotta dal documento — titoli, paragrafi, grassetto e corsivo. Non è una copia dell’impaginazione: colonne, tabelle, immagini e posizionamento preciso non vengono riprodotti.',
    errorNoText:
      'Non è stato possibile estrarre testo da questo PDF. Si tratta probabilmente di un documento scansionato, composto da immagini: lo passi prima dal riconoscimento del testo, poi ritorni qui.',
    errorNoTextLink: 'Renda leggibile questo PDF (OCR)',
    errorPassword: 'Questo PDF è protetto da password: il suo testo non può essere estratto.',
    errorOpen: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    errorConvert: 'Impossibile convertire questo PDF in documento Word. Riprovi.',
  },
  en: {
    dropLabelInitial: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    inFile: 'in',
    rangeLabel: 'Pages to convert',
    rangeHint: 'Empty = the whole document. Example: 1-3, 5, 8-10',
    rangePlaceholder: 'All pages',
    rangeInvalid: 'This range does not match any page in the document.',
    convertLabel: 'Convert to Word',
    busyOpening: 'Reading your PDF…',
    busyPage: (n, total) => `Page ${n} of ${total}`,
    busyBuilding: 'Composing the Word document…',
    disclaimer:
      'VellumPDF exports the text and the structure inferred from the document — headings, paragraphs, bold and italic. It is not a copy of the layout: columns, tables, images and exact positioning are not reproduced.',
    errorNoText:
      'No text could be extracted from this PDF. It’s probably a scanned document made of images: run it through text recognition first, then come back here.',
    errorNoTextLink: 'Make this PDF readable (OCR)',
    errorPassword: 'This PDF is password-protected: its text cannot be extracted.',
    errorOpen: 'This file cannot be opened. Check that it is a valid PDF.',
    errorConvert: 'This PDF could not be converted to a Word document. Try again.',
  },
  es: {
    dropLabelInitial: 'Suelte aquí su PDF',
    dropLabelReplace: 'Reemplazar el PDF',
    dropHint: 'o haga clic para examinar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    inFile: 'en',
    rangeLabel: 'Páginas a convertir',
    rangeHint: 'Vacío = todo el documento. Ejemplo: 1-3, 5, 8-10',
    rangePlaceholder: 'Todas las páginas',
    rangeInvalid: 'Este rango no corresponde a ninguna página del documento.',
    convertLabel: 'Convertir a Word',
    busyOpening: 'Leyendo su PDF…',
    busyPage: (n, total) => `Página ${n} de ${total}`,
    busyBuilding: 'Componiendo el documento Word…',
    disclaimer:
      'VellumPDF exporta el texto y la estructura deducida del documento — títulos, párrafos, negrita y cursiva. No es una copia de la maquetación: columnas, tablas, imágenes y posicionamiento preciso no se reproducen.',
    errorNoText:
      'No se pudo extraer ningún texto de este PDF. Probablemente se trate de un documento escaneado, compuesto por imágenes: páselo primero por el reconocimiento de texto y vuelva aquí después.',
    errorNoTextLink: 'Hacer legible este PDF (OCR)',
    errorPassword: 'Este PDF está protegido por contraseña: su texto no se puede extraer.',
    errorOpen: 'No se puede abrir este archivo. Compruebe que se trate de un PDF válido.',
    errorConvert: 'No se pudo convertir este PDF en un documento Word. Vuelva a intentarlo.',
  },
  pt: {
    dropLabelInitial: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    inFile: 'em',
    rangeLabel: 'Páginas a converter',
    rangeHint: 'Vazio = o documento inteiro. Exemplo: 1-3, 5, 8-10',
    rangePlaceholder: 'Todas as páginas',
    rangeInvalid: 'Este intervalo não corresponde a nenhuma página do documento.',
    convertLabel: 'Converter para Word',
    busyOpening: 'Lendo o seu PDF…',
    busyPage: (n, total) => `Página ${n} de ${total}`,
    busyBuilding: 'Montando o documento Word…',
    disclaimer:
      'O VellumPDF exporta o texto e a estrutura deduzida do documento — títulos, parágrafos, negrito e itálico. Não é uma cópia do layout: colunas, tabelas, imagens e posicionamento preciso não são reproduzidos.',
    errorNoText:
      'Não foi possível extrair nenhum texto deste PDF. Provavelmente é um documento digitalizado, composto de imagens: passe-o primeiro pelo reconhecimento de texto e depois volte aqui.',
    errorNoTextLink: 'Tornar este PDF legível (OCR)',
    errorPassword: 'Este PDF está protegido por senha: o texto não pode ser extraído.',
    errorOpen: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    errorConvert: 'Não foi possível converter este PDF em um documento Word. Tente novamente.',
  },
  hi: {
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    inFile: '— फ़ाइल:',
    rangeLabel: 'बदलने वाले पृष्ठ',
    rangeHint: 'खाली = पूरा दस्तावेज़। उदाहरण: 1-3, 5, 8-10',
    rangePlaceholder: 'सभी पृष्ठ',
    rangeInvalid: 'यह सीमा दस्तावेज़ के किसी भी पृष्ठ से मेल नहीं खाती।',
    convertLabel: 'Word में बदलें',
    busyOpening: 'आपकी PDF पढ़ी जा रही है…',
    busyPage: (n, total) => `पृष्ठ ${n} / ${total}`,
    busyBuilding: 'Word दस्तावेज़ बन रहा है…',
    disclaimer:
      'VellumPDF टेक्स्ट और दस्तावेज़ से अनुमानित संरचना एक्सपोर्ट करता है — शीर्षक, अनुच्छेद, बोल्ड और इटैलिक। यह लेआउट की नकल नहीं है: कॉलम, तालिकाएँ, इमेज और सटीक स्थिति दोबारा नहीं बनाई जातीं।',
    errorNoText:
      'इस PDF से कोई टेक्स्ट नहीं निकाला जा सका। संभवतः यह स्कैन किया हुआ दस्तावेज़ है, जो इमेज से बना है: पहले इसे टेक्स्ट पहचान से गुज़ारें, फिर यहाँ लौटें।',
    errorNoTextLink: 'इस PDF को पढ़ने योग्य बनाएँ (OCR)',
    errorPassword: 'यह PDF पासवर्ड से सुरक्षित है: इसका टेक्स्ट नहीं निकाला जा सकता।',
    errorOpen: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorConvert: 'इस PDF को Word दस्तावेज़ में नहीं बदला जा सका। फिर से कोशिश करें।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    inFile: 'في',
    rangeLabel: 'الصفحات المراد تحويلها',
    rangeHint: 'فارغ = المستند كله. مثال: 1-3, 5, 8-10',
    rangePlaceholder: 'كل الصفحات',
    rangeInvalid: 'لا يطابق هذا النطاق أي صفحة من المستند.',
    convertLabel: 'التحويل إلى Word',
    busyOpening: 'جارٍ قراءة ملف PDF…',
    busyPage: (n, total) => `الصفحة ${n} من ${total}`,
    busyBuilding: 'جارٍ تركيب مستند Word…',
    disclaimer:
      'يصدّر VellumPDF النص والبنية المستنتجة من المستند — العناوين والفقرات والخط الغامق والمائل. وليست هذه نسخة من التنسيق: فلا تُستنسخ الأعمدة والجداول والصور والمواضع الدقيقة.',
    errorNoText:
      'تعذّر استخراج أي نص من ملف PDF هذا. غالبًا ما يكون مستندًا ممسوحًا ضوئيًا، مكوّنًا من صور: مرّره أولًا بأداة التعرّف على النص، ثم عُد إلى هنا.',
    errorNoTextLink: 'اجعل هذا الملف قابلًا للقراءة (OCR)',
    errorPassword: 'ملف PDF هذا محمي بكلمة مرور: لا يمكن استخراج نصه.',
    errorOpen: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    errorConvert: 'تعذّر تحويل ملف PDF هذا إلى مستند Word. أعد المحاولة.',
  },
  th: {
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    inFile: 'ใน',
    rangeLabel: 'หน้าที่ต้องการแปลง',
    rangeHint: 'เว้นว่าง = ทั้งเอกสาร ตัวอย่าง: 1-3, 5, 8-10',
    rangePlaceholder: 'ทุกหน้า',
    rangeInvalid: 'ช่วงนี้ไม่ตรงกับหน้าใดของเอกสาร',
    convertLabel: 'แปลงเป็น Word',
    busyOpening: 'กำลังอ่าน PDF ของคุณ…',
    busyPage: (n, total) => `หน้า ${n} จาก ${total}`,
    busyBuilding: 'กำลังสร้างเอกสาร Word…',
    disclaimer:
      'VellumPDF ส่งออกข้อความและโครงสร้างที่อนุมานจากเอกสาร ได้แก่ หัวเรื่อง ย่อหน้า ตัวหนา และตัวเอียง นี่ไม่ใช่การคัดลอกเลย์เอาต์ คอลัมน์ ตาราง รูปภาพ และตำแหน่งที่แน่นอนจะไม่ถูกทำซ้ำ',
    errorNoText:
      'ดึงข้อความจาก PDF นี้ไม่ได้ น่าจะเป็นเอกสารที่สแกนมาและประกอบด้วยรูปภาพ โปรดนำไปผ่านการรู้จำข้อความก่อน แล้วกลับมาที่นี่',
    errorNoTextLink: 'ทำให้ PDF นี้อ่านได้ (OCR)',
    errorPassword: 'PDF นี้ป้องกันด้วยรหัสผ่าน จึงดึงข้อความไม่ได้',
    errorOpen: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorConvert: 'แปลง PDF นี้เป็นเอกสาร Word ไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    inFile: '—',
    rangeLabel: '変換するページ',
    rangeHint: '空欄の場合はドキュメント全体です。例：1-3, 5, 8-10',
    rangePlaceholder: 'すべてのページ',
    rangeInvalid: 'この範囲に該当するページは、ドキュメントにありません。',
    convertLabel: 'Wordに変換',
    busyOpening: 'PDFを読み取っています…',
    busyPage: (n, total) => `${total}ページ中${n}ページ目`,
    busyBuilding: 'Wordドキュメントを組み立てています…',
    disclaimer:
      'VellumPDFは、テキストと、ドキュメントから推定した構造（見出し、段落、太字、斜体）を書き出します。レイアウトのコピーではありません。段組み、表、画像、正確な配置は再現されません。',
    errorNoText:
      'このPDFからテキストを取り出せませんでした。画像で構成されたスキャン文書の可能性があります。先に文字認識に通してから、ここに戻ってください。',
    errorNoTextLink: 'このPDFを読み取れる状態にする（OCR）',
    errorPassword: 'このPDFはパスワードで保護されているため、テキストを取り出せません。',
    errorOpen: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    errorConvert: 'このPDFをWordドキュメントに変換できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    inFile: 'у',
    rangeLabel: 'Сторінки для конвертації',
    rangeHint: 'Порожнє поле = весь документ. Приклад: 1-3, 5, 8-10',
    rangePlaceholder: 'Усі сторінки',
    rangeInvalid: 'Цей діапазон не відповідає жодній сторінці документа.',
    convertLabel: 'Конвертувати у Word',
    busyOpening: 'Читання Вашого PDF…',
    busyPage: (n, total) => `Сторінка ${n} із ${total}`,
    busyBuilding: 'Складання документа Word…',
    disclaimer:
      'VellumPDF експортує текст і виведену структуру документа: заголовки, абзаци, напівжирний і курсив. Це не копія верстки: колонки, таблиці, зображення та точне розташування не відтворюються.',
    errorNoText:
      'Не вдалося витягти жодного тексту з цього PDF. Імовірно, це відсканований документ, складений із зображень: спершу пропустіть його через розпізнавання тексту, а потім поверніться сюди.',
    errorNoTextLink: 'Зробити цей PDF читабельним (OCR)',
    errorPassword: 'Цей PDF захищено паролем: текст витягти не можна.',
    errorOpen: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    errorConvert: 'Не вдалося конвертувати цей PDF у документ Word. Спробуйте ще раз.',
  },
  ko: {
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    inFile: '파일 내',
    rangeLabel: '변환할 페이지',
    rangeHint: '비워 두면 문서 전체입니다. 예: 1-3, 5, 8-10',
    rangePlaceholder: '모든 페이지',
    rangeInvalid: '이 범위에 해당하는 페이지가 문서에 없습니다.',
    convertLabel: 'Word로 변환',
    busyOpening: 'PDF를 읽는 중…',
    busyPage: (n, total) => `${total}페이지 중 ${n}페이지`,
    busyBuilding: 'Word 문서를 만드는 중…',
    disclaimer:
      'VellumPDF는 텍스트와 문서에서 추정한 구조(제목, 문단, 굵게, 기울임)를 내보냅니다. 레이아웃을 그대로 복사하지는 않습니다. 단, 표, 이미지, 정확한 위치 지정은 재현되지 않습니다.',
    errorNoText:
      '이 PDF에서 텍스트를 추출할 수 없습니다. 이미지로 이루어진 스캔 문서일 가능성이 높습니다. 먼저 텍스트 인식으로 처리한 다음 다시 이곳으로 오세요.',
    errorNoTextLink: '이 PDF를 읽을 수 있게 만들기(OCR)',
    errorPassword: '이 PDF는 비밀번호로 보호되어 있어 텍스트를 추출할 수 없습니다.',
    errorOpen: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorConvert: '이 PDF를 Word 문서로 변환할 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    inFile: 'в',
    rangeLabel: 'Страницы для преобразования',
    rangeHint: 'Пусто = весь документ. Пример: 1-3, 5, 8-10',
    rangePlaceholder: 'Все страницы',
    rangeInvalid: 'Этот диапазон не соответствует ни одной странице документа.',
    convertLabel: 'Преобразовать в Word',
    busyOpening: 'Чтение вашего PDF…',
    busyPage: (n, total) => `Страница ${n} из ${total}`,
    busyBuilding: 'Сборка документа Word…',
    disclaimer:
      'VellumPDF экспортирует текст и структуру, определённую по документу, — заголовки, абзацы, полужирное начертание и курсив. Это не копия вёрстки: колонки, таблицы, изображения и точное расположение не воспроизводятся.',
    errorNoText:
      'Не удалось извлечь текст из этого PDF. Скорее всего, это отсканированный документ, состоящий из изображений: сначала пропустите его через распознавание текста, затем вернитесь сюда.',
    errorNoTextLink: 'Сделать этот PDF читаемым (OCR)',
    errorPassword: 'Этот PDF защищён паролем: его текст невозможно извлечь.',
    errorOpen: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    errorConvert: 'Не удалось преобразовать этот PDF в документ Word. Повторите попытку.',
  },
  zh: {
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    inFile: '于',
    rangeLabel: '要转换的页面',
    rangeHint: '留空表示整个文档。例如：1-3, 5, 8-10',
    rangePlaceholder: '所有页面',
    rangeInvalid: '此范围与文档中的任何页面都不对应。',
    convertLabel: '转换为 Word',
    busyOpening: '正在读取您的 PDF…',
    busyPage: (n, total) => `第 ${n} 页，共 ${total} 页`,
    busyBuilding: '正在生成 Word 文档…',
    disclaimer:
      'VellumPDF 导出的是文字，以及根据文档推断出的结构——标题、段落、粗体和斜体。这并不是版式的复制品：分栏、表格、图片和精确的定位都不会被还原。',
    errorNoText:
      '无法从此 PDF 中提取任何文字。它很可能是由图片组成的扫描文档：请先进行文字识别，然后再回到这里。',
    errorNoTextLink: '让此 PDF 可读（OCR）',
    errorPassword: '此 PDF 受密码保护：无法提取其中的文字。',
    errorOpen: '无法打开此文件。请确认它是有效的 PDF。',
    errorConvert: '无法将此 PDF 转换为 Word 文档。请重试。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    inFile: 'w',
    rangeLabel: 'Strony do przekonwertowania',
    rangeHint: 'Puste = cały dokument. Przykład: 1-3, 5, 8-10',
    rangePlaceholder: 'Wszystkie strony',
    rangeInvalid: 'Ten zakres nie odpowiada żadnej stronie dokumentu.',
    convertLabel: 'Przekonwertuj na Word',
    busyOpening: 'Odczytywanie pliku PDF…',
    busyPage: (n, total) => `Strona ${n} z ${total}`,
    busyBuilding: 'Tworzenie dokumentu Word…',
    disclaimer:
      'VellumPDF eksportuje tekst i strukturę wywnioskowaną z dokumentu — nagłówki, akapity, pogrubienie i kursywę. To nie jest kopia układu graficznego: kolumny, tabele, obrazy i dokładne pozycjonowanie nie są odtwarzane.',
    errorNoText:
      'Nie udało się wyodrębnić żadnego tekstu z tego pliku PDF. To prawdopodobnie zeskanowany dokument, złożony z obrazów: przepuść go najpierw przez rozpoznawanie tekstu i wróć tutaj.',
    errorNoTextLink: 'Uczyń ten plik PDF czytelnym (OCR)',
    errorPassword: 'Ten plik PDF jest zabezpieczony hasłem: nie można wyodrębnić tekstu.',
    errorOpen: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    errorConvert: 'Nie udało się przekonwertować tego pliku PDF na dokument Word. Spróbuj ponownie.',
  },
  tr: {
    dropLabelInitial: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    inFile: 'içinde',
    rangeLabel: 'Dönüştürülecek sayfalar',
    rangeHint: 'Boş = belgenin tamamı. Örnek: 1-3, 5, 8-10',
    rangePlaceholder: 'Tüm sayfalar',
    rangeInvalid: 'Bu aralık belgenin hiçbir sayfasına uymuyor.',
    convertLabel: 'Word’e dönüştür',
    busyOpening: 'PDF’iniz okunuyor…',
    busyPage: (n, total) => `${total} sayfadan ${n}.`,
    busyBuilding: 'Word belgesi oluşturuluyor…',
    disclaimer:
      'VellumPDF, belgeden çıkarılan metni ve yapıyı dışa aktarır — başlıklar, paragraflar, kalın ve italik. Düzenin bir kopyası değildir: sütunlar, tablolar, görseller ve hassas konumlandırma yeniden üretilmez.',
    errorNoText:
      'Bu PDF’ten hiç metin çıkarılamadı. Muhtemelen görüntülerden oluşan, taranmış bir belge: önce metin tanımadan geçirin, ardından buraya geri dönün.',
    errorNoTextLink: 'Bu PDF’i okunabilir yap (OCR)',
    errorPassword: 'Bu PDF parola korumalı: metin çıkarılamıyor.',
    errorOpen: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    errorConvert: 'Bu PDF bir Word belgesine dönüştürülemedi. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: () => 'halaman',
    inFile: 'di',
    rangeLabel: 'Halaman yang dikonversi',
    rangeHint: 'Kosong = seluruh dokumen. Contoh: 1-3, 5, 8-10',
    rangePlaceholder: 'Semua halaman',
    rangeInvalid: 'Rentang ini tidak sesuai dengan halaman mana pun dalam dokumen.',
    convertLabel: 'Konversi ke Word',
    busyOpening: 'Membaca PDF Anda…',
    busyPage: (n, total) => `Halaman ${n} dari ${total}`,
    busyBuilding: 'Menyusun dokumen Word…',
    disclaimer:
      'VellumPDF mengekspor teks dan struktur yang disimpulkan dari dokumen — judul, paragraf, tebal, dan miring. Ini bukan salinan tata letak: kolom, tabel, gambar, dan posisi presisi tidak direproduksi.',
    errorNoText:
      'Tidak ada teks yang dapat diekstrak dari PDF ini. Kemungkinan ini dokumen hasil pindai, terdiri dari gambar: jalankan terlebih dahulu melalui pengenalan teks, lalu kembali ke sini.',
    errorNoTextLink: 'Buat PDF ini dapat dibaca (OCR)',
    errorPassword: 'PDF ini dilindungi kata sandi: teks tidak dapat diekstrak.',
    errorOpen: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    errorConvert: 'PDF ini tidak dapat dikonversi menjadi dokumen Word. Coba lagi.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    inFile: 'in',
    rangeLabel: 'Te converteren pagina’s',
    rangeHint: 'Leeg = het volledige document. Voorbeeld: 1-3, 5, 8-10',
    rangePlaceholder: 'Alle pagina’s',
    rangeInvalid: 'Dit bereik komt met geen enkele pagina van het document overeen.',
    convertLabel: 'Naar Word converteren',
    busyOpening: 'Uw PDF wordt gelezen…',
    busyPage: (n, total) => `Pagina ${n} van ${total}`,
    busyBuilding: 'Word-document wordt opgebouwd…',
    disclaimer:
      'VellumPDF exporteert de tekst en de afgeleide structuur van het document — titels, alinea’s, vet en cursief. Het is geen kopie van de opmaak: kolommen, tabellen, afbeeldingen en de precieze plaatsing worden niet gereproduceerd.',
    errorNoText:
      'Er kon geen tekst uit deze PDF worden gehaald. Waarschijnlijk gaat het om een gescand document, opgebouwd uit afbeeldingen: gebruik eerst tekstherkenning en kom daarna hier terug.',
    errorNoTextLink: 'Deze PDF leesbaar maken (OCR)',
    errorPassword: 'Deze PDF is met een wachtwoord beveiligd: de tekst kan niet worden geëxtraheerd.',
    errorOpen: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    errorConvert: 'Deze PDF kan niet worden omgezet naar een Word-document. Probeer het opnieuw.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: (_n) => 'trang',
    inFile: 'trong',
    rangeLabel: 'Trang cần chuyển đổi',
    rangeHint: 'Để trống = toàn bộ tài liệu. Ví dụ: 1-3, 5, 8-10',
    rangePlaceholder: 'Tất cả các trang',
    rangeInvalid: 'Phạm vi này không khớp với trang nào trong tài liệu.',
    convertLabel: 'Chuyển đổi sang Word',
    busyOpening: 'Đang đọc tệp PDF của bạn…',
    busyPage: (n, total) => `Trang ${n} trên ${total}`,
    busyBuilding: 'Đang soạn tài liệu Word…',
    disclaimer:
      'VellumPDF xuất văn bản và cấu trúc được suy ra từ tài liệu — tiêu đề, đoạn văn, chữ đậm và chữ nghiêng. Đây không phải là bản sao của bố cục: cột, bảng, hình ảnh và vị trí chính xác không được tái tạo.',
    errorNoText:
      'Không thể trích xuất văn bản nào từ tệp PDF này. Có lẽ đây là tài liệu đã quét, gồm toàn hình ảnh: hãy xử lý qua nhận dạng văn bản trước, rồi quay lại đây.',
    errorNoTextLink: 'Làm cho PDF này đọc được (OCR)',
    errorPassword: 'Tệp PDF này được bảo vệ bằng mật khẩu: không thể trích xuất văn bản.',
    errorOpen: 'Không thể mở tệp này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorConvert: 'Không thể chuyển đổi tệp PDF này sang tài liệu Word. Hãy thử lại.',
  },
}

/** Reconnaît les rejets liés au chiffrement, quel qu'en soit l'émetteur. */
function estProtege(e: unknown): boolean {
  const nom = e instanceof Error ? e.name : ''
  const message = e instanceof Error ? e.message : ''
  return nom === 'PasswordException' || /password|encrypt/i.test(message)
}

export default function PdfToWord() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [range, setRange] = useState('')
  const [progress, setProgress] = useState('')
  const [result, setResult] = useState<Blob | null>(null)

  const trimmedRange = range.trim()
  const targetIndices = trimmedRange
    ? parsePageRanges(trimmedRange, pageCount)
    : Array.from({ length: pageCount }, (_, i) => i)
  const rangeInvalid = trimmedRange.length > 0 && targetIndices.length === 0

  const handleFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    setResult(null)
    try {
      const raw = await readFileBytes(f)
      // Une première ouverture donne le nombre de pages, nécessaire pour
      // valider la plage saisie avant de lancer la conversion — et refuse
      // d'emblée les documents chiffrés, dont rien ne sera extractible.
      const count = (await loadPdf(raw)).getPageCount()

      setBytes(raw)
      setFileMeta({ name: f.name, size: f.size })
      setPageCount(count)
      setRange('')
      setState('ready')
    } catch (e) {
      setError(estProtege(e) ? t.errorPassword : t.errorOpen)
      setState('idle')
    }
  }

  const reset = () => {
    setBytes(null)
    setFileMeta(null)
    setPageCount(0)
    setRange('')
    setProgress('')
    setResult(null)
    setError('')
    setState('idle')
  }

  const convert = async () => {
    if (!bytes || targetIndices.length === 0) return
    setState('working')
    setError('')
    setProgress(t.busyOpening)
    try {
      const pages = await extrairePages(bytes, {
        pages: targetIndices,
        onPage: (fait, total) => setProgress(t.busyPage(fait, total)),
      })

      if (sansTexte(pages)) {
        setError(t.errorNoText)
        setState('ready')
        return
      }

      setProgress(t.busyBuilding)
      setResult(await construireDocx(pages))
      setState('done')
    } catch (e) {
      setError(estProtege(e) ? t.errorPassword : t.errorConvert)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progress || t.busyOpening} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `${baseName(fileMeta.name)}.docx`
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <ResultPanel
            filename={filename}
            size={result.size}
            onDownload={() => downloadBlob(result, filename)}
            onReset={reset}
          />
          <p className="text-xs leading-relaxed text-ink-500">{t.disclaimer}</p>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={handleFile}
          label={fileMeta ? t.dropLabelReplace : t.dropLabelInitial}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && (
          <div className="flex flex-col gap-2">
            <ErrorNote message={error} />
            {error === t.errorNoText && (
              <Link
                to={withLang('/outils/ocr', lang)}
                onClick={() => confierDernierDepot(withLang('/outils/ocr', lang))}
                className="self-start text-sm font-semibold text-gold-600 hover:text-gold-500"
              >
                {t.errorNoTextLink}
              </Link>
            )}
          </div>
        )}

        {fileMeta && (
          <>
            <p className="text-sm text-ink-500">
              <span className="font-semibold text-ink-900">{pageCount}</span>{' '}
              {t.pageWord(pageCount)} {t.inFile} {fileMeta.name}
            </p>

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <OptionRow label={t.rangeLabel} hint={t.rangeHint}>
                <TextField
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                  placeholder={t.rangePlaceholder}
                  className="w-56"
                />
              </OptionRow>
            </div>

            {rangeInvalid && <ErrorNote message={t.rangeInvalid} />}

            <p className="text-xs leading-relaxed text-ink-500">{t.disclaimer}</p>

            <Button
              onClick={convert}
              disabled={targetIndices.length === 0}
              className="bouton-final self-center"
            >
              <FileType className="size-4" />
              {t.convertLabel}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
