import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Gauge } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { estLinearise, linearizePdf, looksEncrypted } from '../../lib/qpdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('optimiser-web')!

interface Copy {
  dropLabel: string
  dejaLinearise: string
  pasLinearise: string
  optimizeButton: string
  busy: string
  bilan: (avant: string, apres: string) => string
  errorEncrypted: string
  errorGeneric: string
  suffixe: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à publier en ligne',
    dejaLinearise: 'Ce fichier est déjà optimisé pour le web. Le refaire reste sans risque : il sera réécrit et compacté.',
    pasLinearise: 'Ce fichier n’est pas optimisé pour le web : un lecteur en ligne doit le télécharger en entier avant d’afficher la première page.',
    optimizeButton: 'Optimiser pour le web',
    busy: 'Optimisation du PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. La première page s’affichera avant la fin du téléchargement. Contenu, texte et signets inchangés.`,
    errorEncrypted: 'Ce PDF est protégé par un mot de passe. Déverrouillez-le d’abord avec l’outil « Déverrouiller PDF ».',
    errorGeneric: 'Impossible d’optimiser ce PDF. Essayez d’abord l’outil « Réparer un PDF ».',
    suffixe: 'web',
  },
  de: {
    dropLabel: 'PDF für die Veröffentlichung im Web ablegen',
    dejaLinearise: 'Diese Datei ist bereits für das Web optimiert. Ein erneuter Durchgang ist unbedenklich: Sie wird neu geschrieben und verdichtet.',
    pasLinearise: 'Diese Datei ist nicht für das Web optimiert: Ein Online-Betrachter muss sie ganz herunterladen, bevor er die erste Seite zeigt.',
    optimizeButton: 'Für das Web optimieren',
    busy: 'PDF wird optimiert…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. Die erste Seite erscheint, bevor der Download abgeschlossen ist. Inhalt, Text und Lesezeichen unverändert.`,
    errorEncrypted: 'Dieses PDF ist passwortgeschützt. Entsperren Sie es zuerst mit dem Werkzeug „PDF-Passwort entfernen“.',
    errorGeneric: 'Dieses PDF kann nicht optimiert werden. Versuchen Sie zuerst das Werkzeug „PDF reparieren“.',
    suffixe: 'web',
  },
  it: {
    dropLabel: 'Depositi il PDF da pubblicare online',
    dejaLinearise: 'Questo file è già ottimizzato per il web. Rifarlo non comporta rischi: sarà riscritto e compattato.',
    pasLinearise: 'Questo file non è ottimizzato per il web: un lettore online deve scaricarlo tutto prima di mostrare la prima pagina.',
    optimizeButton: 'Ottimizzare per il web',
    busy: 'Ottimizzazione del PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. La prima pagina comparirà prima della fine del download. Contenuto, testo e segnalibri invariati.`,
    errorEncrypted: 'Questo PDF è protetto da password. Lo sblocchi prima con lo strumento «Sbloccare PDF».',
    errorGeneric: 'Impossibile ottimizzare questo PDF. Provi prima lo strumento «Riparare PDF».',
    suffixe: 'web',
  },
  en: {
    dropLabel: 'Drop the PDF you will publish online',
    dejaLinearise: 'This file is already optimized for the web. Doing it again is safe: it will be rewritten and compacted.',
    pasLinearise: 'This file is not optimized for the web: an online viewer has to download all of it before showing the first page.',
    optimizeButton: 'Optimize for the web',
    busy: 'Optimizing the PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. The first page will show before the download finishes. Content, text and bookmarks unchanged.`,
    errorEncrypted: 'This PDF is password-protected. Unlock it first with the “Unlock PDF” tool.',
    errorGeneric: 'This PDF cannot be optimized. Try the “Repair a PDF” tool first.',
    suffixe: 'web',
  },
  es: {
    dropLabel: 'Suelte el PDF que va a publicar en línea',
    dejaLinearise: 'Este archivo ya está optimizado para la web. Repetirlo no tiene riesgo: se reescribirá y compactará.',
    pasLinearise: 'Este archivo no está optimizado para la web: un visor en línea debe descargarlo entero antes de mostrar la primera página.',
    optimizeButton: 'Optimizar para la web',
    busy: 'Optimizando el PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. La primera página se mostrará antes de que termine la descarga. Contenido, texto y marcadores sin cambios.`,
    errorEncrypted: 'Este PDF está protegido con contraseña. Desbloquéelo primero con la herramienta «Desbloquear PDF».',
    errorGeneric: 'No se puede optimizar este PDF. Pruebe primero la herramienta «Reparar un PDF».',
    suffixe: 'web',
  },
  pt: {
    dropLabel: 'Solte o PDF que vai publicar online',
    dejaLinearise: 'Este arquivo já está otimizado para a web. Refazer não tem risco: ele será reescrito e compactado.',
    pasLinearise: 'Este arquivo não está otimizado para a web: um visualizador online precisa baixá-lo inteiro antes de mostrar a primeira página.',
    optimizeButton: 'Otimizar para a web',
    busy: 'Otimizando o PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. A primeira página aparecerá antes do fim do download. Conteúdo, texto e marcadores inalterados.`,
    errorEncrypted: 'Este PDF está protegido por senha. Desbloqueie-o primeiro com a ferramenta «Desbloquear PDF».',
    errorGeneric: 'Não foi possível otimizar este PDF. Tente primeiro a ferramenta «Reparar um PDF».',
    suffixe: 'web',
  },
  hi: {
    dropLabel: 'ऑनलाइन प्रकाशित करने वाली PDF यहाँ छोड़ें',
    dejaLinearise: 'यह फ़ाइल पहले से वेब के लिए ऑप्टिमाइज़ है। इसे दोबारा करने में कोई जोखिम नहीं: इसे फिर से लिखा और संक्षिप्त किया जाएगा।',
    pasLinearise: 'यह फ़ाइल वेब के लिए ऑप्टिमाइज़ नहीं है: ऑनलाइन रीडर को पहला पृष्ठ दिखाने से पहले इसे पूरा डाउनलोड करना पड़ता है।',
    optimizeButton: 'वेब के लिए ऑप्टिमाइज़ करें',
    busy: 'PDF ऑप्टिमाइज़ हो रही है…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}। डाउनलोड पूरा होने से पहले ही पहला पृष्ठ दिखने लगेगा। सामग्री, टेक्स्ट और बुकमार्क जस के तस रहते हैं।`,
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है। पहले इसे “PDF अनलॉक करें” टूल से अनलॉक करें।',
    errorGeneric: 'इस PDF को ऑप्टिमाइज़ नहीं किया जा सका। पहले “PDF रिपेयर करें” टूल आज़माएँ।',
    suffixe: 'web',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد نشره على الإنترنت',
    dejaLinearise: 'هذا الملف محسَّن للويب بالفعل. لا ضرر في إعادة ذلك: سيُعاد كتابته وتصغير حجمه.',
    pasLinearise: 'هذا الملف غير محسَّن للويب: يجب على القارئ عبر الإنترنت تنزيله بالكامل قبل عرض الصفحة الأولى.',
    optimizeButton: 'تحسين للويب',
    busy: 'جارٍ تحسين ملف PDF…',
    bilan: (avant, apres) =>
      `${avant} ← ${apres}. ستظهر الصفحة الأولى قبل اكتمال التنزيل. المحتوى والنص والإشارات المرجعية دون تغيير.`,
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور. أزل الحماية أولًا بأداة «إزالة كلمة مرور PDF».',
    errorGeneric: 'تعذّر تحسين ملف PDF هذا. جرّب أولًا أداة «إصلاح PDF».',
    suffixe: 'web',
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการเผยแพร่ออนไลน์',
    dejaLinearise: 'ไฟล์นี้ได้รับการปรับให้เหมาะกับเว็บแล้ว การทำซ้ำไม่มีความเสี่ยง ไฟล์จะถูกเขียนใหม่และทำให้กะทัดรัด',
    pasLinearise: 'ไฟล์นี้ยังไม่ได้ปรับให้เหมาะกับเว็บ โปรแกรมอ่านออนไลน์ต้องดาวน์โหลดทั้งไฟล์ก่อนจึงจะแสดงหน้าแรก',
    optimizeButton: 'ปรับให้เหมาะกับเว็บ',
    busy: 'กำลังปรับ PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres} หน้าแรกจะแสดงก่อนดาวน์โหลดเสร็จ เนื้อหา ข้อความ และบุ๊กมาร์กไม่เปลี่ยนแปลง`,
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อนด้วยเครื่องมือ “ปลดล็อก PDF”',
    errorGeneric: 'ปรับ PDF นี้ไม่ได้ ลองใช้เครื่องมือ “ซ่อมแซม PDF” ก่อน',
    suffixe: 'web',
  },
  ja: {
    dropLabel: 'オンラインで公開するPDFをここにドロップ',
    dejaLinearise: 'このファイルは、すでにWeb向けに最適化されています。やり直しても問題はありません。ファイルは書き直され、圧縮されます。',
    pasLinearise: 'このファイルはWeb向けに最適化されていません。オンラインのビューアーは、最初のページを表示する前にファイル全体をダウンロードする必要があります。',
    optimizeButton: 'Web向けに最適化',
    busy: 'PDFを最適化しています…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}。最初のページが、ダウンロードの完了前に表示されます。内容、テキスト、しおりは変わりません。`,
    errorEncrypted: 'このPDFはパスワードで保護されています。先に「PDFのロックを解除」ツールで解除してください。',
    errorGeneric: 'このPDFを最適化できませんでした。先に「破損したPDFを修復」ツールをお試しください。',
    suffixe: 'web',
  },
  uk: {
    dropLabel: 'Перетягніть PDF, який збираєтеся опублікувати онлайн',
    dejaLinearise: 'Цей файл уже оптимізовано для вебу. Повторити без ризику: його буде перезаписано й ущільнено.',
    pasLinearise: 'Цей файл не оптимізовано для вебу: онлайн-переглядачеві треба завантажити його повністю, перш ніж показати першу сторінку.',
    optimizeButton: 'Оптимізувати для вебу',
    busy: 'Оптимізація PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. Перша сторінка зʼявиться до завершення завантаження. Вміст, текст і закладки без змін.`,
    errorEncrypted: 'Цей PDF захищено паролем. Спершу зніміть захист інструментом «Зняти пароль із PDF».',
    errorGeneric: 'Не вдалося оптимізувати цей PDF. Спершу спробуйте інструмент «Відновити PDF».',
    suffixe: 'web',
  },
  ko: {
    dropLabel: '온라인에 게시할 PDF를 놓으세요',
    dejaLinearise: '이 파일은 이미 웹에 최적화되어 있습니다. 다시 처리해도 위험은 없으며, 파일이 다시 쓰이고 압축됩니다.',
    pasLinearise: '이 파일은 웹에 최적화되어 있지 않습니다. 온라인 뷰어는 첫 페이지를 표시하기 전에 파일 전체를 내려받아야 합니다.',
    optimizeButton: '웹용으로 최적화',
    busy: 'PDF를 최적화하는 중…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. 다운로드가 끝나기 전에 첫 페이지가 표시됩니다. 내용, 텍스트, 책갈피는 그대로입니다.`,
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있습니다. 먼저 「PDF 잠금 해제」 도구로 잠금을 해제해 주세요.',
    errorGeneric: '이 PDF를 최적화할 수 없습니다. 먼저 「PDF 복구」 도구를 사용해 보세요.',
    suffixe: 'web',
  },
  ru: {
    dropLabel: 'Перетащите PDF, который нужно опубликовать в интернете',
    dejaLinearise: 'Этот файл уже оптимизирован для веб. Повторная оптимизация безопасна: файл будет переписан и уплотнён.',
    pasLinearise: 'Этот файл не оптимизирован для веб: онлайн-программе просмотра приходится загрузить его целиком, прежде чем показать первую страницу.',
    optimizeButton: 'Оптимизировать для веб',
    busy: 'Оптимизация PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. Первая страница отобразится ещё до окончания загрузки. Содержимое, текст и закладки без изменений.`,
    errorEncrypted: 'Этот PDF защищён паролем. Сначала снимите защиту инструментом «Снять пароль с PDF».',
    errorGeneric: 'Не удалось оптимизировать этот PDF. Сначала попробуйте инструмент «Восстановить PDF».',
    suffixe: 'web',
  },
  zh: {
    dropLabel: '请放入要发布到网上的 PDF',
    dejaLinearise: '此文件已经为网页优化过。再做一次也没有风险：它会被重新写入并精简。',
    pasLinearise: '此文件尚未为网页优化：在线阅读器必须先下载整个文件，才能显示第一页。',
    optimizeButton: '为网页优化',
    busy: '正在优化 PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}。第一页会在下载完成之前就显示出来。内容、文字和书签保持不变。`,
    errorEncrypted: '此 PDF 受密码保护。请先用“解除 PDF 密码”工具将其解除。',
    errorGeneric: '无法优化此 PDF。请先试试“修复 PDF”工具。',
    suffixe: 'web',
  },
  pl: {
    dropLabel: 'Upuść plik PDF, który chcesz opublikować online',
    dejaLinearise: 'Ten plik jest już zoptymalizowany pod stronę internetową. Ponowna optymalizacja jest bezpieczna: plik zostanie przepisany i skompresowany.',
    pasLinearise: 'Ten plik nie jest zoptymalizowany pod stronę internetową: przeglądarka online musi pobrać go w całości, zanim pokaże pierwszą stronę.',
    optimizeButton: 'Zoptymalizuj pod stronę internetową',
    busy: 'Optymalizowanie pliku PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. Pierwsza strona pojawi się przed zakończeniem pobierania. Treść, tekst i zakładki bez zmian.`,
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem. Najpierw odblokuj go narzędziem „Odblokuj plik PDF”.',
    errorGeneric: 'Nie udało się zoptymalizować tego pliku PDF. Spróbuj najpierw narzędzia „Napraw plik PDF”.',
    suffixe: 'web',
  },
  tr: {
    dropLabel: 'Çevrimiçi yayınlayacağınız PDF’i bırakın',
    dejaLinearise: 'Bu dosya zaten web için optimize edilmiş. Yeniden yapmanın riski yok: yeniden yazılır ve sıkıştırılır.',
    pasLinearise: 'Bu dosya web için optimize edilmemiş: çevrimiçi bir görüntüleyicinin ilk sayfayı göstermeden önce dosyanın tamamını indirmesi gerekir.',
    optimizeButton: 'Web için optimize et',
    busy: 'PDF optimize ediliyor…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. İlk sayfa, indirme tamamlanmadan görünecektir. İçerik, metin ve yer imleri değişmedi.`,
    errorEncrypted: 'Bu PDF parola ile korunuyor. Önce «PDF kilidini aç» aracıyla kilidini açın.',
    errorGeneric: 'Bu PDF optimize edilemedi. Önce «PDF onar» aracını deneyin.',
    suffixe: 'web',
  },
  id: {
    dropLabel: 'Letakkan PDF yang akan Anda terbitkan secara daring',
    dejaLinearise: 'Berkas ini sudah dioptimalkan untuk web. Mengulanginya tidak berisiko: berkas akan ditulis ulang dan dikompres.',
    pasLinearise: 'Berkas ini belum dioptimalkan untuk web: penampil daring perlu mengunduh seluruh berkas sebelum menampilkan halaman pertama.',
    optimizeButton: 'Optimalkan untuk web',
    busy: 'Mengoptimalkan PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. Halaman pertama akan muncul sebelum unduhan selesai. Konten, teks, dan penanda tidak berubah.`,
    errorEncrypted: 'PDF ini dilindungi kata sandi. Buka kuncinya terlebih dahulu dengan alat «Buka Kunci PDF».',
    errorGeneric: 'PDF ini tidak dapat dioptimalkan. Coba dahulu alat «Perbaiki PDF».',
    suffixe: 'web',
  },
  nl: {
    dropLabel: 'Sleep de PDF hierheen die u online gaat publiceren',
    dejaLinearise: 'Dit bestand is al geoptimaliseerd voor het web. Het opnieuw doen is zonder risico: het wordt herschreven en gecomprimeerd.',
    pasLinearise: 'Dit bestand is niet geoptimaliseerd voor het web: een online viewer moet het volledig downloaden voordat de eerste pagina wordt getoond.',
    optimizeButton: 'Optimaliseren voor het web',
    busy: 'PDF wordt geoptimaliseerd…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. De eerste pagina verschijnt al voordat de download klaar is. Inhoud, tekst en bladwijzers ongewijzigd.`,
    errorEncrypted: 'Deze PDF is beveiligd met een wachtwoord. Ontgrendel hem eerst met de tool „PDF ontgrendelen”.',
    errorGeneric: 'Deze PDF kan niet worden geoptimaliseerd. Probeer eerst de tool „PDF herstellen”.',
    suffixe: 'web',
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần xuất bản trực tuyến vào đây',
    dejaLinearise: 'Tệp này đã được tối ưu hóa cho web. Làm lại vẫn không có rủi ro: tệp sẽ được viết lại và nén gọn.',
    pasLinearise: 'Tệp này chưa được tối ưu hóa cho web: trình xem trực tuyến phải tải toàn bộ tệp trước khi hiển thị trang đầu tiên.',
    optimizeButton: 'Tối ưu hóa cho web',
    busy: 'Đang tối ưu hóa PDF…',
    bilan: (avant, apres) =>
      `${avant} → ${apres}. Trang đầu tiên sẽ hiển thị trước khi tải xong. Nội dung, văn bản và dấu trang không thay đổi.`,
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu. Hãy mở khóa trước bằng công cụ «Mở khóa PDF».',
    errorGeneric: 'Không thể tối ưu hóa tệp PDF này. Hãy thử công cụ «Sửa PDF» trước.',
    suffixe: 'web',
  },
}

export default function OptimiserWeb() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [loaded, setLoaded] = useState<{ file: File; bytes: Uint8Array } | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    setLoaded({ file, bytes: await readFileBytes(file) })
    setState('ready')
  }

  const reset = () => {
    setLoaded(null)
    setResult(null)
    setError('')
    setState('idle')
  }

  const optimiser = async () => {
    if (!loaded) return
    if (looksEncrypted(loaded.bytes)) {
      setError(t.errorEncrypted)
      return
    }
    setState('working')
    setError('')
    try {
      const r = await linearizePdf(loaded.bytes.slice())
      if (!r.ok || !r.output) throw new Error(r.stderr)
      setResult(r.output)
      setState('done')
    } catch {
      setError(t.errorGeneric)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busy} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && loaded) {
    const filename = `${baseName(loaded.file.name)}-${t.suffixe}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <p className="max-w-md text-sm text-vellum-300">
              {t.bilan(formatBytes(loaded.bytes.byteLength), formatBytes(result.byteLength))}
            </p>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {!loaded && <FileDropzone accept="application/pdf" onFiles={addFile} label={t.dropLabel} />}

        {error && <ErrorNote message={error} />}

        {loaded && (
          <>
            <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <Gauge className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
                <p className="text-xs text-ink-500">{formatBytes(loaded.bytes.byteLength)}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ink-700">
              {estLinearise(loaded.bytes) ? t.dejaLinearise : t.pasLinearise}
            </p>
            <Button onClick={optimiser} className="bouton-final self-center">
              {t.optimizeButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
