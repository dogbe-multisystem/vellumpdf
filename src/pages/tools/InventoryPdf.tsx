import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileSpreadsheet, FileText as FileTextIcon, RefreshCw, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { inspecterPourInventaire, feuilleInventaire } from '../../lib/inventory'
import type { InventoryRow } from '../../lib/inventory'
import { blobCsv, versCsv, versXlsx } from '../../lib/office'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

const tool = getTool('inventaire')!

interface Copy {
  dropLabelInitial: string
  dropLabelMore: string
  dropHint: string
  progress: (fait: number, total: number) => string
  rowCount: (n: number) => string
  headers: string[]
  yes: string
  no: string
  unknown: string
  sheetName: string
  removeAria: (name: string) => string
  csvButton: string
  xlsxButton: string
  resetButton: string
  csvFilename: string
  xlsxFilename: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez vos PDF ici',
    dropLabelMore: 'Ajouter d’autres PDF',
    dropHint: 'Analysez plusieurs fichiers d’un coup, sans limite de nombre.',
    progress: (fait, total) => `Analyse ${fait} / ${total}…`,
    rowCount: (n) => (n > 1 ? `${n} fichiers analysés` : `${n} fichier analysé`),
    headers: ['Fichier', 'Pages', 'Taille (o)', 'Format', 'Titre', 'Auteur', 'Création', 'Chiffré', 'Texte', 'Pièces jointes'],
    yes: 'Oui',
    no: 'Non',
    unknown: '?',
    sheetName: 'Inventaire',
    removeAria: (name) => `Retirer ${name} de l’inventaire`,
    csvButton: 'Exporter en CSV',
    xlsxButton: 'Exporter en Excel',
    resetButton: 'Recommencer',
    csvFilename: 'inventaire-pdf.csv',
    xlsxFilename: 'inventaire-pdf.xlsx',
  },
  de: {
    dropLabelInitial: 'PDF-Dateien hier ablegen',
    dropLabelMore: 'Weitere PDF hinzufügen',
    dropHint: 'Analysieren Sie beliebig viele Dateien auf einmal.',
    progress: (fait, total) => `Analyse ${fait} / ${total}…`,
    rowCount: (n) => `${n} Dateien analysiert`,
    headers: ['Datei', 'Seiten', 'Grösse (B)', 'Format', 'Titel', 'Autor', 'Erstellung', 'Verschlüsselt', 'Text', 'Anhänge'],
    yes: 'Ja',
    no: 'Nein',
    unknown: '?',
    sheetName: 'Inventar',
    removeAria: (name) => `${name} aus dem Inventar entfernen`,
    csvButton: 'Als CSV exportieren',
    xlsxButton: 'Als Excel exportieren',
    resetButton: 'Von vorn beginnen',
    csvFilename: 'pdf-inventar.csv',
    xlsxFilename: 'pdf-inventar.xlsx',
  },
  it: {
    dropLabelInitial: 'Depositi qui i Suoi PDF',
    dropLabelMore: 'Aggiungi altri PDF',
    dropHint: 'Analizzi quanti file vuole in una sola volta.',
    progress: (fait, total) => `Analisi ${fait} / ${total}…`,
    rowCount: (n) => (n > 1 ? `${n} file analizzati` : `${n} file analizzato`),
    headers: ['File', 'Pagine', 'Dimensione (B)', 'Formato', 'Titolo', 'Autore', 'Creazione', 'Cifrato', 'Testo', 'Allegati'],
    yes: 'Sì',
    no: 'No',
    unknown: '?',
    sheetName: 'Inventario',
    removeAria: (name) => `Rimuovi ${name} dall’inventario`,
    csvButton: 'Esporta in CSV',
    xlsxButton: 'Esporta in Excel',
    resetButton: 'Ricominciare',
    csvFilename: 'inventario-pdf.csv',
    xlsxFilename: 'inventario-pdf.xlsx',
  },
  en: {
    dropLabelInitial: 'Drop your PDFs here',
    dropLabelMore: 'Add more PDFs',
    dropHint: 'Analyze as many files as you like at once.',
    progress: (fait, total) => `Analyzing ${fait} / ${total}…`,
    rowCount: (n) => (n > 1 ? `${n} files analyzed` : `${n} file analyzed`),
    headers: ['File', 'Pages', 'Size (B)', 'Format', 'Title', 'Author', 'Created', 'Encrypted', 'Text', 'Attachments'],
    yes: 'Yes',
    no: 'No',
    unknown: '?',
    sheetName: 'Inventory',
    removeAria: (name) => `Remove ${name} from the inventory`,
    csvButton: 'Export as CSV',
    xlsxButton: 'Export as Excel',
    resetButton: 'Start over',
    csvFilename: 'pdf-inventory.csv',
    xlsxFilename: 'pdf-inventory.xlsx',
  },
  es: {
    dropLabelInitial: 'Suelte aquí sus PDF',
    dropLabelMore: 'Añadir más PDF',
    dropHint: 'Analice tantos archivos como quiera de una vez.',
    progress: (fait, total) => `Analizando ${fait} / ${total}…`,
    rowCount: (n) => (n !== 1 ? `${n} archivos analizados` : `${n} archivo analizado`),
    headers: ['Archivo', 'Páginas', 'Tamaño (B)', 'Formato', 'Título', 'Autor', 'Creación', 'Cifrado', 'Texto', 'Adjuntos'],
    yes: 'Sí',
    no: 'No',
    unknown: '?',
    sheetName: 'Inventario',
    removeAria: (name) => `Retirar ${name} del inventario`,
    csvButton: 'Exportar como CSV',
    xlsxButton: 'Exportar como Excel',
    resetButton: 'Empezar de nuevo',
    csvFilename: 'inventario-pdf.csv',
    xlsxFilename: 'inventario-pdf.xlsx',
  },
  pt: {
    dropLabelInitial: 'Solte aqui os seus PDF',
    dropLabelMore: 'Adicionar mais PDF',
    dropHint: 'Analise quantos arquivos quiser de uma só vez.',
    progress: (fait, total) => `Analisando ${fait} / ${total}…`,
    rowCount: (n) => (n !== 1 ? `${n} arquivos analisados` : `${n} arquivo analisado`),
    headers: ['Arquivo', 'Páginas', 'Tamanho (B)', 'Formato', 'Título', 'Autor', 'Criação', 'Criptografia', 'Texto', 'Anexos'],
    yes: 'Sim',
    no: 'Não',
    unknown: '?',
    sheetName: 'Inventário',
    removeAria: (name) => `Remover ${name} do inventário`,
    csvButton: 'Exportar como CSV',
    xlsxButton: 'Exportar como Excel',
    resetButton: 'Recomeçar',
    csvFilename: 'inventario-pdf.csv',
    xlsxFilename: 'inventario-pdf.xlsx',
  },
  hi: {
    dropLabelInitial: 'अपनी PDF फ़ाइलें यहाँ छोड़ें',
    dropLabelMore: 'और PDF फ़ाइलें जोड़ें',
    dropHint: 'एक साथ कई फ़ाइलों का विश्लेषण करें, संख्या की कोई सीमा नहीं।',
    progress: (fait, total) => `विश्लेषण ${fait} / ${total}…`,
    rowCount: (n) => (n > 1 ? `${n} फ़ाइलों का विश्लेषण हुआ` : `${n} फ़ाइल का विश्लेषण हुआ`),
    headers: ['फ़ाइल', 'पृष्ठ', 'आकार (बाइट)', 'फ़ॉर्मेट', 'शीर्षक', 'लेखक', 'निर्माण', 'एन्क्रिप्टेड', 'टेक्स्ट', 'संलग्न फ़ाइलें'],
    yes: 'हाँ',
    no: 'नहीं',
    unknown: '?',
    sheetName: 'इन्वेंटरी',
    removeAria: (name) => `${name} को इन्वेंटरी से हटाएँ`,
    csvButton: 'CSV में एक्सपोर्ट करें',
    xlsxButton: 'Excel में एक्सपोर्ट करें',
    resetButton: 'फिर से शुरू करें',
    csvFilename: 'pdf-inventory.csv',
    xlsxFilename: 'pdf-inventory.xlsx',
  },
  ar: {
    dropLabelInitial: 'أفلت ملفات PDF هنا',
    dropLabelMore: 'إضافة ملفات PDF أخرى',
    dropHint: 'حلّل عدة ملفات دفعة واحدة، دون حد للعدد.',
    progress: (fait, total) => `التحليل ${fait} / ${total}…`,
    rowCount: (n) => `الملفات المحلَّلة: ${n}`,
    headers: ['الملف', 'الصفحات', 'الحجم (بايت)', 'المقاس', 'العنوان', 'المؤلف', 'تاريخ الإنشاء', 'مشفّر', 'نص', 'المرفقات'],
    yes: 'نعم',
    no: 'لا',
    unknown: '؟',
    sheetName: 'الجرد',
    removeAria: (name) => `إزالة ${name} من الجرد`,
    csvButton: 'تصدير بصيغة CSV',
    xlsxButton: 'تصدير بصيغة Excel',
    resetButton: 'البدء من جديد',
    csvFilename: 'pdf-inventory.csv',
    xlsxFilename: 'pdf-inventory.xlsx',
  },
  th: {
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelMore: 'เพิ่ม PDF อีก',
    dropHint: 'วิเคราะห์หลายไฟล์พร้อมกัน ไม่จำกัดจำนวน',
    progress: (fait, total) => `กำลังวิเคราะห์ ${fait} / ${total}…`,
    rowCount: (n) => `วิเคราะห์แล้ว ${n} ไฟล์`,
    headers: ['ไฟล์', 'หน้า', 'ขนาด (ไบต์)', 'รูปแบบ', 'ชื่อเรื่อง', 'ผู้เขียน', 'วันที่สร้าง', 'เข้ารหัส', 'ข้อความ', 'ไฟล์แนบ'],
    yes: 'ใช่',
    no: 'ไม่ใช่',
    unknown: '?',
    sheetName: 'สรุปรายการ',
    removeAria: (name) => `นำ ${name} ออกจากรายการสรุป`,
    csvButton: 'ส่งออกเป็น CSV',
    xlsxButton: 'ส่งออกเป็น Excel',
    resetButton: 'เริ่มใหม่',
    csvFilename: 'inventaire-pdf.csv',
    xlsxFilename: 'inventaire-pdf.xlsx',
  },
  ja: {
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelMore: 'PDFを追加',
    dropHint: '何ファイルでも、一度に解析できます。',
    progress: (fait, total) => `解析中 ${fait} / ${total}…`,
    rowCount: (n) => `解析済みのファイル：${n}件`,
    headers: ['ファイル', 'ページ数', 'サイズ（B）', '用紙サイズ', 'タイトル', '作成者', '作成日', '暗号化', 'テキスト', '添付ファイル'],
    yes: 'はい',
    no: 'いいえ',
    unknown: '?',
    sheetName: 'インベントリ',
    removeAria: (name) => `インベントリから${name}を削除`,
    csvButton: 'CSVで書き出す',
    xlsxButton: 'Excelで書き出す',
    resetButton: 'やり直す',
    csvFilename: 'pdf-inventory.csv',
    xlsxFilename: 'pdf-inventory.xlsx',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваші PDF',
    dropLabelMore: 'Додати ще PDF',
    dropHint: 'Аналізуйте скільки завгодно файлів одночасно.',
    progress: (fait, total) => `Аналіз ${fait} / ${total}…`,
    rowCount: (n) => `Проаналізовано файлів: ${n}`,
    headers: ['Файл', 'Сторінки', 'Розмір (Б)', 'Формат', 'Заголовок', 'Автор', 'Створення', 'Шифрування', 'Текст', 'Вкладення'],
    yes: 'Так',
    no: 'Ні',
    unknown: '?',
    sheetName: 'Інвентаризація',
    removeAria: (name) => `Видалити ${name} з інвентаризації`,
    csvButton: 'Експортувати як CSV',
    xlsxButton: 'Експортувати як Excel',
    resetButton: 'Почати спочатку',
    csvFilename: 'inventaryzatsiia-pdf.csv',
    xlsxFilename: 'inventaryzatsiia-pdf.xlsx',
  },
  ko: {
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelMore: 'PDF 더 추가',
    dropHint: '원하는 만큼 많은 파일을 한꺼번에 분석하세요.',
    progress: (fait, total) => `분석 중 ${fait} / ${total}…`,
    rowCount: (n) => `분석한 파일 ${n}개`,
    headers: ['파일', '페이지', '크기(B)', '형식', '제목', '작성자', '생성일', '암호화', '텍스트', '첨부 파일'],
    yes: '예',
    no: '아니요',
    unknown: '?',
    sheetName: '인벤토리',
    removeAria: (name) => `인벤토리에서 ${name} 제거`,
    csvButton: 'CSV로 내보내기',
    xlsxButton: 'Excel로 내보내기',
    resetButton: '다시 시작',
    csvFilename: 'pdf-inventory.csv',
    xlsxFilename: 'pdf-inventory.xlsx',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваши PDF',
    dropLabelMore: 'Добавить ещё PDF',
    dropHint: 'Анализируйте сразу несколько файлов, без ограничения по количеству.',
    progress: (fait, total) => `Анализ ${fait} / ${total}…`,
    rowCount: (n) => `Проанализировано файлов: ${n}`,
    headers: ['Файл', 'Страницы', 'Размер (байт)', 'Формат', 'Название', 'Автор', 'Создан', 'Зашифрован', 'Текст', 'Вложения'],
    yes: 'Да',
    no: 'Нет',
    unknown: '?',
    sheetName: 'Опись',
    removeAria: (name) => `Убрать ${name} из описи`,
    csvButton: 'Экспортировать в CSV',
    xlsxButton: 'Экспортировать в Excel',
    resetButton: 'Начать заново',
    csvFilename: 'opis-pdf.csv',
    xlsxFilename: 'opis-pdf.xlsx',
  },
  zh: {
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelMore: '添加更多 PDF',
    dropHint: '一次分析多个文件，数量不限。',
    progress: (fait, total) => `正在分析 ${fait} / ${total}…`,
    rowCount: (n) => `已分析 ${n} 个文件`,
    headers: ['文件', '页数', '大小（字节）', '页面尺寸', '标题', '作者', '创建日期', '已加密', '文字', '附件'],
    yes: '是',
    no: '否',
    unknown: '?',
    sheetName: '清单',
    removeAria: (name) => `将 ${name} 从清单中移除`,
    csvButton: '导出为 CSV',
    xlsxButton: '导出为 Excel',
    resetButton: '重新开始',
    csvFilename: 'inventaire-pdf.csv',
    xlsxFilename: 'inventaire-pdf.xlsx',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swoje pliki PDF',
    dropLabelMore: 'Dodaj więcej plików PDF',
    dropHint: 'Przeanalizuj dowolną liczbę plików jednocześnie.',
    progress: (fait, total) => `Analizowanie ${fait} / ${total}…`,
    rowCount: (n) => (n === 1 ? `${n} plik przeanalizowany` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} pliki przeanalizowane` : `${n} plików przeanalizowanych`),
    headers: ['Plik', 'Strony', 'Rozmiar (B)', 'Format', 'Tytuł', 'Autor', 'Utworzono', 'Szyfrowanie', 'Tekst', 'Załączniki'],
    yes: 'Tak',
    no: 'Nie',
    unknown: '?',
    sheetName: 'Inwentarz',
    removeAria: (name) => `Usuń ${name} z inwentarza`,
    csvButton: 'Eksportuj jako CSV',
    xlsxButton: 'Eksportuj jako Excel',
    resetButton: 'Zacznij od nowa',
    csvFilename: 'inwentarz-pdf.csv',
    xlsxFilename: 'inwentarz-pdf.xlsx',
  },
  tr: {
    dropLabelInitial: 'PDF’lerinizi buraya bırakın',
    dropLabelMore: 'Daha fazla PDF ekle',
    dropHint: 'İstediğiniz kadar dosyayı tek seferde inceleyin.',
    progress: (fait, total) => `${total} dosyadan ${fait} inceleniyor…`,
    rowCount: (n) => `${n} dosya incelendi`,
    headers: ['Dosya', 'Sayfa', 'Boyut (B)', 'Biçim', 'Başlık', 'Yazar', 'Oluşturma', 'Şifreleme', 'Metin', 'Ekler'],
    yes: 'Evet',
    no: 'Hayır',
    unknown: '?',
    sheetName: 'Envanter',
    removeAria: (name) => `${name} dosyasını envanterden kaldır`,
    csvButton: 'CSV olarak dışa aktar',
    xlsxButton: 'Excel olarak dışa aktar',
    resetButton: 'Yeniden başla',
    csvFilename: 'pdf-envanteri.csv',
    xlsxFilename: 'pdf-envanteri.xlsx',
  },
  id: {
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropLabelMore: 'Tambahkan PDF lagi',
    dropHint: 'Analisis sebanyak berkas yang Anda inginkan sekaligus.',
    progress: (fait, total) => `Menganalisis ${fait} / ${total}…`,
    rowCount: (n) => `${n} berkas dianalisis`,
    headers: ['Berkas', 'Halaman', 'Ukuran (B)', 'Format', 'Judul', 'Penulis', 'Pembuatan', 'Enkripsi', 'Teks', 'Lampiran'],
    yes: 'Ya',
    no: 'Tidak',
    unknown: '?',
    sheetName: 'Inventaris',
    removeAria: (name) => `Hapus ${name} dari inventaris`,
    csvButton: 'Ekspor sebagai CSV',
    xlsxButton: 'Ekspor sebagai Excel',
    resetButton: 'Mulai lagi',
    csvFilename: 'inventaris-pdf.csv',
    xlsxFilename: 'inventaris-pdf.xlsx',
  },
  nl: {
    dropLabelInitial: 'Sleep uw PDF’s hierheen',
    dropLabelMore: 'Meer PDF’s toevoegen',
    dropHint: 'Analyseer zoveel bestanden als u wilt, in één keer.',
    progress: (fait, total) => `Analyseren ${fait} / ${total}…`,
    rowCount: (n) => (n !== 1 ? `${n} bestanden geanalyseerd` : `${n} bestand geanalyseerd`),
    headers: ['Bestand', 'Pagina’s', 'Grootte (B)', 'Formaat', 'Titel', 'Auteur', 'Aangemaakt', 'Versleuteld', 'Tekst', 'Bijlagen'],
    yes: 'Ja',
    no: 'Nee',
    unknown: '?',
    sheetName: 'Inventaris',
    removeAria: (name) => `${name} uit de inventaris verwijderen`,
    csvButton: 'Exporteren als CSV',
    xlsxButton: 'Exporteren als Excel',
    resetButton: 'Opnieuw beginnen',
    csvFilename: 'pdf-inventaris.csv',
    xlsxFilename: 'pdf-inventaris.xlsx',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropLabelMore: 'Thêm PDF khác',
    dropHint: 'Phân tích nhiều tệp cùng lúc, không giới hạn số lượng.',
    progress: (fait, total) => `Đang phân tích ${fait} / ${total}…`,
    rowCount: (n) => `${n} tệp đã phân tích`,
    headers: ['Tệp', 'Số trang', 'Kích thước (byte)', 'Định dạng', 'Tiêu đề', 'Tác giả', 'Ngày tạo', 'Mã hóa', 'Văn bản', 'Tệp đính kèm'],
    yes: 'Có',
    no: 'Không',
    unknown: '?',
    sheetName: 'Kiểm kê',
    removeAria: (name) => `Xóa ${name} khỏi danh sách kiểm kê`,
    csvButton: 'Xuất CSV',
    xlsxButton: 'Xuất Excel',
    resetButton: 'Bắt đầu lại',
    csvFilename: 'kiem-ke-pdf.csv',
    xlsxFilename: 'kiem-ke-pdf.xlsx',
  },
}

const LOCALE_PAR_LANGUE: Record<Lang, string> = { fr: 'fr-CH', de: 'de-CH', it: 'it-CH', en: 'en-US', es: 'es-ES', pt: 'pt-BR', hi: 'hi-IN', ar: 'ar-u-nu-latn', th: 'th-TH', ja: 'ja-JP', uk: 'uk-UA', ko: 'ko-KR', ru: 'ru-RU', zh: 'zh-CN', pl: 'pl-PL', tr: 'tr-TR', id: 'id-ID', nl: 'nl-NL', vi: 'vi-VN' }

export default function InventoryPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [rows, setRows] = useState<InventoryRow[]>([])
  const [progress, setProgress] = useState({ fait: 0, total: 0 })

  const analyser = async (files: File[]) => {
    setError('')
    setState('working')
    setProgress({ fait: 0, total: files.length })
    try {
      const nouvelles: InventoryRow[] = []
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        // eslint-disable-next-line no-await-in-loop
        const bytes = await readFileBytes(file)
        // eslint-disable-next-line no-await-in-loop
        nouvelles.push(await inspecterPourInventaire(bytes, file.name))
        setProgress({ fait: i + 1, total: files.length })
      }
      setRows((courant) => [...courant, ...nouvelles])
      setState(rows.length + nouvelles.length > 0 ? 'done' : 'idle')
    } catch {
      setError(t.dropHint)
      setState(rows.length > 0 ? 'done' : 'idle')
    }
  }

  const retirer = (fileName: string, index: number) => {
    setRows((courant) => courant.filter((r, i) => !(r.fileName === fileName && i === index)))
  }

  const reset = () => {
    setRows([])
    setError('')
    setState('idle')
  }

  const labels = {
    headers: t.headers,
    yes: t.yes,
    no: t.no,
    unknown: t.unknown,
    sheetName: t.sheetName,
    formatDate: (d: Date) => d.toLocaleDateString(LOCALE_PAR_LANGUE[lang]),
  }

  const exporterCsv = () => {
    const feuille = feuilleInventaire(rows, labels)
    downloadBlob(blobCsv(versCsv([feuille], ';')), t.csvFilename, 'text/csv')
  }

  const exporterXlsx = async () => {
    const feuille = feuilleInventaire(rows, labels)
    const blob = await versXlsx([feuille])
    downloadBlob(blob, t.xlsxFilename, blob.type)
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool} wide>
        <BusyPanel message={t.progress(progress.fait, progress.total)} />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool} wide>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          multiple
          onFiles={analyser}
          label={rows.length > 0 ? t.dropLabelMore : t.dropLabelInitial}
          hint={t.dropHint}
          compact={rows.length > 0}
        />

        {error && <ErrorNote message={error} />}

        {rows.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink-900">{t.rowCount(rows.length)}</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="ghost" onClick={exporterCsv}>
                  <FileTextIcon className="size-4" />
                  {t.csvButton}
                </Button>
                <Button variant="ghost" onClick={exporterXlsx}>
                  <FileSpreadsheet className="size-4" />
                  {t.xlsxButton}
                </Button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-ink-500 transition hover:text-ink-900"
                >
                  <RefreshCw className="size-3.5" />
                  {t.resetButton}
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-ink-900/10">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-vellum-100/80 text-xs font-semibold uppercase tracking-wide text-ink-500">
                  <tr>
                    {t.headers.map((h) => (
                      <th key={h} className="whitespace-nowrap px-3 py-2">
                        {h}
                      </th>
                    ))}
                    <th className="px-3 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={`${r.fileName}-${i}`} className="border-t border-ink-900/8">
                      <td className="max-w-[220px] truncate px-3 py-2 font-medium text-ink-900">{r.fileName}</td>
                      <td className="px-3 py-2 text-ink-700">{r.pageCount ?? t.unknown}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-ink-700">{formatBytes(r.size, lang)}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-ink-700">{r.pageFormat}</td>
                      <td className="max-w-[160px] truncate px-3 py-2 text-ink-700">{r.title}</td>
                      <td className="max-w-[140px] truncate px-3 py-2 text-ink-700">{r.author}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-ink-700">
                        {r.creationDate ? r.creationDate.toLocaleDateString(LOCALE_PAR_LANGUE[lang]) : ''}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2 text-ink-700">{r.encrypted ? t.yes : t.no}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-ink-700">{r.hasTextLayer ? t.yes : t.no}</td>
                      <td className="px-3 py-2 text-ink-700">{r.attachmentsCount}</td>
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          aria-label={t.removeAria(r.fileName)}
                          title={t.removeAria(r.fileName)}
                          onClick={() => retirer(r.fileName, i)}
                          className="inline-flex size-7 cursor-pointer items-center justify-center rounded-lg text-ink-400 transition hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  )
}
