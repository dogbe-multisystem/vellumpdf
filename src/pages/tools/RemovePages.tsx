import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileMinus2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  baseName,
  downloadBlob,
  formatBytes,
  loadPdf,
  parsePageRanges,
  readFileBytes,
  savePdf,
} from '../../lib/pdf'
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

const tool = getTool('supprimer-pages')!

interface Copy {
  dropLabel: string
  dropHint: string
  pageCountLabel: (n: number) => string
  rangesLabel: string
  rangesHint: string
  statusEmpty: string
  statusNoMatch: string
  statusAll: string
  statusCount: (removed: number, kept: number) => string
  removeButton: string
  busyMessage: string
  errorEncrypted: string
  errorReadFailed: string
  errorRemoveFailed: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    rangesLabel: 'Pages à supprimer',
    rangesHint: 'Ex. « 1, 3, 5-8 ». Les autres pages restent dans leur ordre d’origine.',
    statusEmpty: 'Saisissez une plage valide pour lancer la suppression.',
    statusNoMatch: 'Aucune page ne correspond à cette sélection. Vérifiez la plage saisie.',
    statusAll:
      'Cette sélection supprimerait toutes les pages : au moins une page doit être conservée.',
    statusCount: (removed, kept) =>
      `${removed} page${removed > 1 ? 's' : ''} seront supprimées — ${kept} page${kept > 1 ? 's' : ''} resteront.`,
    removeButton: 'Supprimer les pages',
    busyMessage: 'Suppression des pages…',
    errorEncrypted: 'Ce fichier est protégé par mot de passe et ne peut pas être ouvert.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier PDF valide.',
    errorRemoveFailed: 'Impossible de supprimer ces pages. Vérifiez la plage saisie.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageCountLabel: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    rangesLabel: 'Zu löschende Seiten',
    rangesHint: 'Z. B. «1, 3, 5-8». Die übrigen Seiten behalten ihre ursprüngliche Reihenfolge.',
    statusEmpty: 'Geben Sie einen gültigen Bereich ein, um das Löschen zu starten.',
    statusNoMatch: 'Keine Seite entspricht dieser Auswahl. Prüfen Sie den eingegebenen Bereich.',
    statusAll:
      'Diese Auswahl würde alle Seiten löschen: Mindestens eine Seite muss erhalten bleiben.',
    statusCount: (removed, kept) =>
      `${removed} Seite${removed > 1 ? 'n' : ''} werden gelöscht — ${kept} Seite${kept > 1 ? 'n' : ''} bleiben übrig.`,
    removeButton: 'Seiten löschen',
    busyMessage: 'Seiten werden gelöscht…',
    errorEncrypted: 'Diese Datei ist passwortgeschützt und kann nicht geöffnet werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige PDF-Datei handelt.',
    errorRemoveFailed: 'Diese Seiten können nicht gelöscht werden. Prüfen Sie den eingegebenen Bereich.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageCountLabel: (n) => `${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    rangesLabel: 'Pagine da eliminare',
    rangesHint: 'Es. «1, 3, 5-8». Le altre pagine restano nell’ordine originale.',
    statusEmpty: 'Inserisca un intervallo valido per avviare l’eliminazione.',
    statusNoMatch: 'Nessuna pagina corrisponde a questa selezione. Verifichi l’intervallo inserito.',
    statusAll:
      'Questa selezione eliminerebbe tutte le pagine: almeno una pagina deve essere conservata.',
    statusCount: (removed, kept) =>
      `${removed} ${removed > 1 ? 'pagine saranno eliminate' : 'pagina sarà eliminata'} — ${kept} ${kept > 1 ? 'pagine resteranno' : 'pagina resterà'}.`,
    removeButton: 'Eliminare le pagine',
    busyMessage: 'Eliminazione delle pagine in corso…',
    errorEncrypted: 'Questo file è protetto da password e non può essere aperto.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che si tratti di un file PDF valido.',
    errorRemoveFailed: 'Impossibile eliminare queste pagine. Verifichi l’intervallo inserito.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'or click to browse your files',
    pageCountLabel: (n) => `${n} page${n > 1 ? 's' : ''}`,
    rangesLabel: 'Pages to remove',
    rangesHint: 'E.g. “1, 3, 5-8”. The remaining pages keep their original order.',
    statusEmpty: 'Enter a valid range to start the removal.',
    statusNoMatch: 'No page matches this selection. Check the range you entered.',
    statusAll:
      'This selection would remove every page: at least one page must be kept.',
    statusCount: (removed, kept) =>
      `${removed} page${removed > 1 ? 's' : ''} will be removed — ${kept} page${kept > 1 ? 's' : ''} will remain.`,
    removeButton: 'Remove pages',
    busyMessage: 'Removing pages…',
    errorEncrypted: 'This file is password-protected and cannot be opened.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid PDF file.',
    errorRemoveFailed: 'These pages cannot be removed. Check the range you entered.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    rangesLabel: 'Páginas por eliminar',
    rangesHint: 'Ej. «1, 3, 5-8». Las demás páginas conservan su orden original.',
    statusEmpty: 'Escriba un intervalo válido para iniciar la eliminación.',
    statusNoMatch: 'Ninguna página corresponde a esta selección. Compruebe el intervalo indicado.',
    statusAll:
      'Esta selección eliminaría todas las páginas: debe conservarse al menos una página.',
    statusCount: (removed, kept) =>
      `${removed} página${removed !== 1 ? 's' : ''} se eliminarán — ${kept} página${kept !== 1 ? 's' : ''} permanecerán.`,
    removeButton: 'Eliminar las páginas',
    busyMessage: 'Eliminando páginas…',
    errorEncrypted: 'Este archivo está protegido con contraseña y no puede abrirse.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trata de un archivo PDF válido.',
    errorRemoveFailed: 'No se pueden eliminar estas páginas. Compruebe el intervalo indicado.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageCountLabel: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    rangesLabel: 'Páginas a excluir',
    rangesHint: 'Ex.: «1, 3, 5-8». As demais páginas mantêm a ordem original.',
    statusEmpty: 'Digite um intervalo válido para iniciar a exclusão.',
    statusNoMatch: 'Nenhuma página corresponde a esta seleção. Verifique o intervalo indicado.',
    statusAll:
      'Esta seleção excluiria todas as páginas: é preciso manter pelo menos uma página.',
    statusCount: (removed, kept) =>
      `${removed} página${removed !== 1 ? 's serão excluídas' : ' será excluída'} — ${kept} página${kept !== 1 ? 's permanecerão' : ' permanecerá'}.`,
    removeButton: 'Excluir as páginas',
    busyMessage: 'Excluindo páginas…',
    errorEncrypted: 'Este arquivo está protegido por senha e não pode ser aberto.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo PDF válido.',
    errorRemoveFailed: 'Não foi possível excluir estas páginas. Verifique o intervalo indicado.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageCountLabel: (n) => `${n} पृष्ठ`,
    rangesLabel: 'हटाने वाले पृष्ठ',
    rangesHint: 'जैसे “1, 3, 5-8”। बाकी पृष्ठ अपने मूल क्रम में रहते हैं।',
    statusEmpty: 'हटाना शुरू करने के लिए सही सीमा लिखें।',
    statusNoMatch: 'इस चयन से कोई पृष्ठ मेल नहीं खाता। लिखी गई सीमा जाँचें।',
    statusAll:
      'इस चयन से सभी पृष्ठ हट जाएँगे: कम से कम एक पृष्ठ रखना ज़रूरी है।',
    statusCount: (removed, kept) =>
      `${removed} पृष्ठ हटाए जाएँगे — ${kept} पृष्ठ बचेंगे।`,
    removeButton: 'पृष्ठ हटाएँ',
    busyMessage: 'पृष्ठ हटाए जा रहे हैं…',
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF फ़ाइल है।',
    errorRemoveFailed: 'ये पृष्ठ हटाए नहीं जा सके। लिखी गई सीमा जाँचें।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageCountLabel: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    rangesLabel: 'الصفحات المراد حذفها',
    rangesHint: 'مثال: «1, 3, 5-8». تبقى الصفحات الأخرى بترتيبها الأصلي.',
    statusEmpty: 'أدخل نطاقًا صالحًا لبدء الحذف.',
    statusNoMatch: 'لا توجد صفحة تطابق هذا التحديد. تحقق من النطاق المُدخَل.',
    statusAll:
      'سيحذف هذا التحديد كل الصفحات: يجب الاحتفاظ بصفحة واحدة على الأقل.',
    statusCount: (removed, kept) =>
      `ستُحذف ${formaAr(removed, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} — وستبقى ${formaAr(kept, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}.`,
    removeButton: 'حذف الصفحات',
    busyMessage: 'جارٍ حذف الصفحات…',
    errorEncrypted: 'هذا الملف محمي بكلمة مرور ولا يمكن فتحه.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف PDF صالح.',
    errorRemoveFailed: 'تعذّر حذف هذه الصفحات. تحقق من النطاق المُدخَل.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageCountLabel: (n) => `${n} หน้า`,
    rangesLabel: 'หน้าที่ต้องการลบ',
    rangesHint: 'เช่น “1, 3, 5-8” หน้าที่เหลืออยู่ในลำดับเดิม',
    statusEmpty: 'ป้อนช่วงหน้าที่ถูกต้องเพื่อเริ่มลบ',
    statusNoMatch: 'ไม่มีหน้าใดตรงกับที่เลือก โปรดตรวจสอบช่วงหน้าที่ป้อน',
    statusAll:
      'การเลือกนี้จะลบทุกหน้า ต้องเก็บไว้อย่างน้อยหนึ่งหน้า',
    statusCount: (removed, kept) =>
      `จะลบ ${removed} หน้า — เหลือ ${kept} หน้า`,
    removeButton: 'ลบหน้า',
    busyMessage: 'กำลังลบหน้า…',
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ PDF ที่ถูกต้อง',
    errorRemoveFailed: 'ลบหน้าเหล่านี้ไม่ได้ โปรดตรวจสอบช่วงหน้าที่ป้อน',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropHint: 'またはクリックしてファイルを選択',
    pageCountLabel: (n) => `${n}ページ`,
    rangesLabel: '削除するページ',
    rangesHint: '例：「1, 3, 5-8」。残りのページは、元の順序のままです。',
    statusEmpty: '削除を始めるには、有効な範囲を入力してください。',
    statusNoMatch: 'この指定に該当するページはありません。入力した範囲をご確認ください。',
    statusAll:
      'この指定では、すべてのページが削除されてしまいます。少なくとも1ページは残す必要があります。',
    statusCount: (removed, kept) =>
      `${removed}ページが削除され、${kept}ページが残ります。`,
    removeButton: 'ページを削除',
    busyMessage: 'ページを削除しています…',
    errorEncrypted: 'このファイルはパスワードで保護されているため、開けません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なPDFファイルかどうかご確認ください。',
    errorRemoveFailed: 'これらのページを削除できませんでした。入力した範囲をご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageCountLabel: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    rangesLabel: 'Сторінки для видалення',
    rangesHint: 'Напр.: «1, 3, 5-8». Решта сторінок зберігає початковий порядок.',
    statusEmpty: 'Введіть дійсний діапазон, щоб почати видалення.',
    statusNoMatch: 'Жодна сторінка не відповідає цьому вибору. Перевірте вказаний діапазон.',
    statusAll:
      'Цей вибір видалив би всі сторінки: потрібно залишити принаймні одну сторінку.',
    statusCount: (removed, kept) =>
      `Сторінок буде видалено: ${removed}. Сторінок залишиться: ${kept}.`,
    removeButton: 'Видалити сторінки',
    busyMessage: 'Видалення сторінок…',
    errorEncrypted: 'Цей файл захищено паролем, і його не можна відкрити.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний PDF-файл.',
    errorRemoveFailed: 'Не вдалося видалити ці сторінки. Перевірте вказаний діапазон.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageCountLabel: (n) => `${n}페이지`,
    rangesLabel: '삭제할 페이지',
    rangesHint: '예: 「1, 3, 5-8」. 나머지 페이지는 원래 순서를 유지합니다.',
    statusEmpty: '삭제를 시작하려면 올바른 범위를 입력하세요.',
    statusNoMatch: '이 선택에 해당하는 페이지가 없습니다. 입력한 범위를 확인해 주세요.',
    statusAll:
      '이 선택은 모든 페이지를 삭제하게 됩니다. 최소한 한 페이지는 남겨야 합니다.',
    statusCount: (removed, kept) =>
      `${removed}페이지를 삭제하고 ${kept}페이지가 남습니다.`,
    removeButton: '페이지 삭제',
    busyMessage: '페이지를 삭제하는 중…',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 열 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 PDF 파일인지 확인해 주세요.',
    errorRemoveFailed: '이 페이지들을 삭제할 수 없습니다. 입력한 범위를 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageCountLabel: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    rangesLabel: 'Страницы для удаления',
    rangesHint: 'Напр. «1, 3, 5-8». Остальные страницы остаются в исходном порядке.',
    statusEmpty: 'Введите допустимый диапазон, чтобы запустить удаление.',
    statusNoMatch: 'Ни одна страница не соответствует этому выбору. Проверьте введённый диапазон.',
    statusAll:
      'Этот выбор удалил бы все страницы: нужно сохранить хотя бы одну страницу.',
    statusCount: (removed, kept) =>
      `Будет удалено страниц: ${removed} — останется: ${kept}.`,
    removeButton: 'Удалить страницы',
    busyMessage: 'Удаление страниц…',
    errorEncrypted: 'Этот файл защищён паролем и не может быть открыт.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл PDF.',
    errorRemoveFailed: 'Не удалось удалить эти страницы. Проверьте введённый диапазон.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '或点击浏览您的文件',
    pageCountLabel: (n) => `${n} 页`,
    rangesLabel: '要删除的页面',
    rangesHint: '例如“1, 3, 5-8”。其余页面保持原有的顺序。',
    statusEmpty: '请输入有效的页码范围，以开始删除。',
    statusNoMatch: '没有任何页面符合此选择。请检查输入的页码范围。',
    statusAll:
      '此选择会删除所有页面：至少要保留一页。',
    statusCount: (removed, kept) =>
      `将删除 ${removed} 页——保留 ${kept} 页。`,
    removeButton: '删除页面',
    busyMessage: '正在删除页面…',
    errorEncrypted: '此文件受密码保护，无法打开。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的 PDF 文件。',
    errorRemoveFailed: '无法删除这些页面。请检查输入的页码范围。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageCountLabel: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    rangesLabel: 'Strony do usunięcia',
    rangesHint: 'Np.: „1, 3, 5-8”. Pozostałe strony zachowują pierwotną kolejność.',
    statusEmpty: 'Wpisz prawidłowy zakres, aby rozpocząć usuwanie.',
    statusNoMatch: 'Żadna strona nie pasuje do tego wyboru. Sprawdź podany zakres.',
    statusAll:
      'Ten wybór usunąłby wszystkie strony: trzeba zachować przynajmniej jedną stronę.',
    statusCount: (removed, kept) =>
      `Do usunięcia: ${removed} ${removed === 1 ? 'strona' : removed % 10 >= 2 && removed % 10 <= 4 && !(removed % 100 >= 12 && removed % 100 <= 14) ? 'strony' : 'stron'} — pozostanie: ${kept} ${kept === 1 ? 'strona' : kept % 10 >= 2 && kept % 10 <= 4 && !(kept % 100 >= 12 && kept % 100 <= 14) ? 'strony' : 'stron'}.`,
    removeButton: 'Usuń strony',
    busyMessage: 'Usuwanie stron…',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem i nie można go otworzyć.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik PDF.',
    errorRemoveFailed: 'Nie udało się usunąć tych stron. Sprawdź podany zakres.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageCountLabel: (n) => `${n} sayfa`,
    rangesLabel: 'Silinecek sayfalar',
    rangesHint: 'Örn.: «1, 3, 5-8». Diğer sayfalar orijinal sırayı korur.',
    statusEmpty: 'Silmeyi başlatmak için geçerli bir aralık girin.',
    statusNoMatch: 'Bu seçime uyan sayfa yok. Belirtilen aralığı kontrol edin.',
    statusAll:
      'Bu seçim tüm sayfaları silerdi: en az bir sayfanın kalması gerekir.',
    statusCount: (removed, kept) =>
      `${removed} sayfa silinecek — ${kept} sayfa kalacak.`,
    removeButton: 'Sayfaları sil',
    busyMessage: 'Sayfalar siliniyor…',
    errorEncrypted: 'Bu dosya parola korumalı ve açılamıyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir PDF dosyası olduğundan emin olun.',
    errorRemoveFailed: 'Bu sayfalar silinemedi. Belirtilen aralığı kontrol edin.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageCountLabel: (n) => `${n} halaman`,
    rangesLabel: 'Halaman yang dihapus',
    rangesHint: 'Mis.: «1, 3, 5-8». Halaman lain mempertahankan urutan aslinya.',
    statusEmpty: 'Masukkan rentang yang valid untuk memulai penghapusan.',
    statusNoMatch: 'Tidak ada halaman yang sesuai dengan pilihan ini. Periksa rentang yang dimasukkan.',
    statusAll:
      'Pilihan ini akan menghapus semua halaman: setidaknya satu halaman harus dipertahankan.',
    statusCount: (removed, kept) =>
      `${removed} halaman akan dihapus — ${kept} halaman akan tersisa.`,
    removeButton: 'Hapus halaman',
    busyMessage: 'Menghapus halaman…',
    errorEncrypted: 'Berkas ini dilindungi kata sandi dan tidak dapat dibuka.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini PDF yang valid.',
    errorRemoveFailed: 'Halaman ini tidak dapat dihapus. Periksa rentang yang dimasukkan.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageCountLabel: (n) => `${n} pagina${n !== 1 ? '’s' : ''}`,
    rangesLabel: 'Te verwijderen pagina’s',
    rangesHint: 'Bijv.: “1, 3, 5-8”. De overige pagina’s behouden hun oorspronkelijke volgorde.',
    statusEmpty: 'Voer een geldig bereik in om het verwijderen te starten.',
    statusNoMatch: 'Geen enkele pagina komt overeen met deze selectie. Controleer het opgegeven bereik.',
    statusAll:
      'Met deze selectie zouden alle pagina’s worden verwijderd: er moet minstens één pagina overblijven.',
    statusCount: (removed, kept) =>
      `${removed} pagina${removed !== 1 ? '’s worden verwijderd' : ' wordt verwijderd'} — ${kept} pagina${kept !== 1 ? '’s blijven over' : ' blijft over'}.`,
    removeButton: 'Pagina’s verwijderen',
    busyMessage: 'Pagina’s worden verwijderd…',
    errorEncrypted: 'Dit bestand is met een wachtwoord beveiligd en kan niet worden geopend.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig PDF-bestand is.',
    errorRemoveFailed: 'Deze pagina’s kunnen niet worden verwijderd. Controleer het opgegeven bereik.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageCountLabel: (n) => `${n} trang`,
    rangesLabel: 'Trang cần xóa',
    rangesHint: 'Vd. «1, 3, 5-8». Các trang còn lại giữ nguyên thứ tự ban đầu.',
    statusEmpty: 'Nhập một phạm vi hợp lệ để bắt đầu xóa.',
    statusNoMatch: 'Không có trang nào khớp với lựa chọn này. Hãy kiểm tra phạm vi đã nhập.',
    statusAll:
      'Lựa chọn này sẽ xóa toàn bộ các trang: cần giữ lại ít nhất một trang.',
    statusCount: (removed, kept) =>
      `${removed} trang sẽ bị xóa — ${kept} trang sẽ còn lại.`,
    removeButton: 'Xóa các trang',
    busyMessage: 'Đang xóa trang…',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu và không thể mở.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorRemoveFailed: 'Không thể xóa các trang này. Hãy kiểm tra phạm vi đã nhập.',
  },
}

interface Loaded {
  file: File
  pageCount: number
}

export default function RemovePages() {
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
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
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

  const removeIndices = loaded ? parsePageRanges(ranges, loaded.pageCount) : []
  const removeSet = new Set(removeIndices)
  const keptCount = loaded ? loaded.pageCount - removeIndices.length : 0
  const canRemove = loaded !== null && removeIndices.length > 0 && keptCount > 0

  const remove = async () => {
    if (!loaded || !canRemove) return
    setState('working')
    setError('')
    try {
      const src = await loadPdf(await readFileBytes(loaded.file))
      const keptIndices: number[] = []
      for (let i = 0; i < loaded.pageCount; i++) {
        if (!removeSet.has(i)) keptIndices.push(i)
      }
      const { PDFDocument } = await chargerPdfLib()
      const out = await PDFDocument.create()
      const pages = await out.copyPages(src, keptIndices)
      pages.forEach((p) => out.addPage(p))
      setResult(await savePdf(out))
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errorEncrypted
          : t.errorRemoveFailed,
      )
      setState('ready')
    }
  }

  const filename = loaded ? `${baseName(loaded.file.name)}-pages-supprimees.pdf` : 'vellum.pdf'

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyMessage} />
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
    if (removeIndices.length === 0) status = t.statusNoMatch
    else if (keptCount === 0) status = t.statusAll
    else status = t.statusCount(removeIndices.length, keptCount)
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
              <FileMinus2 className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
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
              selection={removeIndices}
              onSelection={(ix) => setRanges(formaterPlages(ix))}
              ton="retirer"
            />

            <p className="text-center text-sm text-ink-500">{status}</p>

            <Button onClick={remove} disabled={!canRemove} className="bouton-final self-center">
              {t.removeButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
