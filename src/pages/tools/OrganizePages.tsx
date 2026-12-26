import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpDown, FilePlus, FileUp, Loader2, RotateCw, Trash2 } from 'lucide-react'
import type { PDFPage } from 'pdf-lib'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  loadPdf,
  readFileBytes,
  renderThumbnails,
  savePdf,
} from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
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

const tool = getTool('organiser')!

interface PageItem {
  /** Clé stable : « s0p3 » pour la page 3 du document source 0, « b1 » pour une page blanche ajoutée. */
  id: string
  /** Index du document source dans `sources` (plusieurs PDF importés dans la même session) ; -1 pour une page blanche. */
  sourceIndex: number
  /** Index 0-based de la page dans son document source ; -1 pour une page blanche. */
  originalIndex: number
  thumbnail: string | null
  deleted: boolean
  /** Quart(s) de tour ajouté(s) à la rotation d'origine : 0, 90, 180 ou 270. */
  rotation: number
}

let prochaineBlanche = 1

interface Copy {
  errorEncrypted: string
  errorThumbnailFailed: string
  errorOpenFailed: string
  errorReorderFailed: string
  busyMessage: string
  dropLabel: string
  dropLabelReplace: string
  pagesKeptSuffix: (total: number) => string
  pageAlt: (n: number) => string
  restoreOverlay: string
  movePrevAria: string
  moveNextAria: string
  deleteAria: string
  exportButton: (kept: number) => string
  rotateAria: string
  blankAfterAria: string
  blankPage: string
  reverse: string
  dragHint: string
  addPdfLabel: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    errorEncrypted: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    errorThumbnailFailed:
      'L’aperçu des pages n’a pas pu être généré (fichier abîmé ?). Vous pouvez tout de même réorganiser et exporter.',
    errorOpenFailed: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorReorderFailed: 'Impossible de réorganiser ce document. Réessayez.',
    busyMessage: 'Réorganisation de votre document…',
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    pagesKeptSuffix: (total) => ` pages conservées sur ${total}`,
    pageAlt: (n) => `Page ${n}`,
    restoreOverlay: 'Restaurer',
    movePrevAria: 'Déplacer avant',
    moveNextAria: 'Déplacer après',
    deleteAria: 'Supprimer',
    exportButton: (kept) => `Exporter${kept > 0 ? ` ${kept} pages` : ''}`,
    rotateAria: 'Tourner d’un quart de tour',
    blankAfterAria: 'Insérer une page blanche après',
    blankPage: 'Page blanche',
    reverse: 'Inverser l’ordre',
    dragHint: 'Glissez une vignette pour la déplacer ; les flèches font de même au clavier ou au doigt.',
    addPdfLabel: 'Ajouter un PDF',
  },
  de: {
    errorEncrypted: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    errorThumbnailFailed:
      'Die Seitenvorschau konnte nicht erstellt werden (beschädigte Datei?). Sie können trotzdem neu anordnen und exportieren.',
    errorOpenFailed:
      'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich tatsächlich um ein gültiges PDF handelt.',
    errorReorderFailed: 'Dieses Dokument kann nicht neu angeordnet werden. Versuchen Sie es erneut.',
    busyMessage: 'Ihr Dokument wird neu angeordnet…',
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    pagesKeptSuffix: (total) => ` von ${total} Seiten behalten`,
    pageAlt: (n) => `Seite ${n}`,
    restoreOverlay: 'Wiederherstellen',
    movePrevAria: 'Nach vorne verschieben',
    moveNextAria: 'Nach hinten verschieben',
    deleteAria: 'Löschen',
    exportButton: (kept) => `Exportieren${kept > 0 ? ` (${kept} Seiten)` : ''}`,
    rotateAria: 'Um eine Vierteldrehung drehen',
    blankAfterAria: 'Leerseite danach einfügen',
    blankPage: 'Leerseite',
    reverse: 'Reihenfolge umkehren',
    dragHint: 'Ziehen Sie eine Miniatur, um sie zu verschieben; die Pfeile tun dasselbe per Tastatur oder Finger.',
    addPdfLabel: 'PDF hinzufügen',
  },
  it: {
    errorEncrypted: 'Questo PDF è protetto da password e non può essere aperto.',
    errorThumbnailFailed:
      'Non è stato possibile generare l’anteprima delle pagine (file danneggiato?). Può comunque riordinare ed esportare.',
    errorOpenFailed: 'Impossibile aprire questo file. Verifichi che sia un PDF valido.',
    errorReorderFailed: 'Impossibile riordinare questo documento. Riprovi.',
    busyMessage: 'Riordino del Suo documento in corso…',
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    pagesKeptSuffix: (total) => ` pagine conservate su ${total}`,
    pageAlt: (n) => `Pagina ${n}`,
    restoreOverlay: 'Ripristina',
    movePrevAria: 'Sposta prima',
    moveNextAria: 'Sposta dopo',
    deleteAria: 'Elimina',
    exportButton: (kept) => `Esporta${kept > 0 ? ` ${kept} pagine` : ''}`,
    rotateAria: 'Ruotare di un quarto di giro',
    blankAfterAria: 'Inserire una pagina bianca dopo',
    blankPage: 'Pagina bianca',
    reverse: 'Invertire l’ordine',
    dragHint: 'Trascini una miniatura per spostarla; le frecce fanno lo stesso con la tastiera o con il dito.',
    addPdfLabel: 'Aggiungi un PDF',
  },
  en: {
    errorEncrypted: 'This PDF is password-protected and cannot be opened.',
    errorThumbnailFailed:
      'Page previews could not be generated (is the file damaged?). You can still reorder and export the pages.',
    errorOpenFailed: 'This file cannot be opened. Check that it is a valid PDF.',
    errorReorderFailed: 'This document cannot be reordered. Try again.',
    busyMessage: 'Reordering your document…',
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    pagesKeptSuffix: (total) => ` page${total > 1 ? 's' : ''} kept out of ${total}`,
    pageAlt: (n) => `Page ${n}`,
    restoreOverlay: 'Restore',
    movePrevAria: 'Move earlier',
    moveNextAria: 'Move later',
    deleteAria: 'Delete',
    exportButton: (kept) => `Export${kept > 0 ? ` ${kept} page${kept > 1 ? 's' : ''}` : ''}`,
    rotateAria: 'Rotate a quarter turn',
    blankAfterAria: 'Insert a blank page after',
    blankPage: 'Blank page',
    reverse: 'Reverse the order',
    dragHint: 'Drag a thumbnail to move it; the arrows do the same with a keyboard or a finger.',
    addPdfLabel: 'Add a PDF',
  },
  es: {
    errorEncrypted: 'Este PDF está protegido con contraseña y no puede abrirse.',
    errorThumbnailFailed:
      'No se pudo generar la vista previa de las páginas (¿archivo dañado?). Aun así puede reordenar y exportar.',
    errorOpenFailed: 'No se puede abrir este archivo. Compruebe que se trata de un PDF válido.',
    errorReorderFailed: 'No se puede reordenar este documento. Vuelva a intentarlo.',
    busyMessage: 'Reordenando su documento…',
    dropLabel: 'Suelte aquí su PDF',
    dropLabelReplace: 'Reemplazar el PDF',
    pagesKeptSuffix: (total) => ` página${total !== 1 ? 's' : ''} conservada${total !== 1 ? 's' : ''} de ${total}`,
    pageAlt: (n) => `Página ${n}`,
    restoreOverlay: 'Restaurar',
    movePrevAria: 'Mover antes',
    moveNextAria: 'Mover después',
    deleteAria: 'Eliminar',
    exportButton: (kept) => `Exportar${kept > 0 ? ` ${kept} página${kept !== 1 ? 's' : ''}` : ''}`,
    rotateAria: 'Girar un cuarto de vuelta',
    blankAfterAria: 'Insertar una página en blanco después',
    blankPage: 'Página en blanco',
    reverse: 'Invertir el orden',
    dragHint: 'Arrastre una miniatura para moverla; las flechas hacen lo mismo con el teclado o con el dedo.',
    addPdfLabel: 'Añadir un PDF',
  },
  pt: {
    errorEncrypted: 'Este PDF está protegido por senha e não pode ser aberto.',
    errorThumbnailFailed:
      'Não foi possível gerar a pré-visualização das páginas (arquivo danificado?). Mesmo assim, você pode reordenar e exportar.',
    errorOpenFailed: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    errorReorderFailed: 'Não foi possível reordenar este documento. Tente novamente.',
    busyMessage: 'Reordenando o seu documento…',
    dropLabel: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    pagesKeptSuffix: (total) => ` de ${total} página${total !== 1 ? 's' : ''} mantida${total !== 1 ? 's' : ''}`,
    pageAlt: (n) => `Página ${n}`,
    restoreOverlay: 'Restaurar',
    movePrevAria: 'Mover para antes',
    moveNextAria: 'Mover para depois',
    deleteAria: 'Excluir',
    exportButton: (kept) => `Exportar${kept > 0 ? ` ${kept} página${kept !== 1 ? 's' : ''}` : ''}`,
    rotateAria: 'Girar um quarto de volta',
    blankAfterAria: 'Inserir uma página em branco depois',
    blankPage: 'Página em branco',
    reverse: 'Inverter a ordem',
    dragHint: 'Arraste uma miniatura para movê-la; as setas fazem o mesmo com o teclado ou com o dedo.',
    addPdfLabel: 'Adicionar um PDF',
  },
  hi: {
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    errorThumbnailFailed:
      'पृष्ठों का प्रीव्यू नहीं बन सका (फ़ाइल खराब है?)। फिर भी आप सब कुछ फिर से व्यवस्थित और एक्सपोर्ट कर सकते हैं।',
    errorOpenFailed: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorReorderFailed: 'इस दस्तावेज़ का क्रम बदला नहीं जा सका। फिर से कोशिश करें।',
    busyMessage: 'आपके दस्तावेज़ का क्रम बदला जा रहा है…',
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    pagesKeptSuffix: (total) => ` पृष्ठ रखे गए (कुल ${total} में से)`,
    pageAlt: (n) => `पृष्ठ ${n}`,
    restoreOverlay: 'वापस लाएँ',
    movePrevAria: 'पहले ले जाएँ',
    moveNextAria: 'बाद में ले जाएँ',
    deleteAria: 'हटाएँ',
    exportButton: (kept) => `एक्सपोर्ट करें${kept > 0 ? ` (${kept} पृष्ठ)` : ''}`,
    rotateAria: 'चौथाई घुमाव करें',
    blankAfterAria: 'बाद में खाली पृष्ठ जोड़ें',
    blankPage: 'खाली पृष्ठ',
    reverse: 'क्रम उलटें',
    dragHint: 'किसी थंबनेल को खींचकर हिलाएँ; कीबोर्ड या उँगली से तीर वाले बटन यही काम करते हैं।',
    addPdfLabel: 'PDF जोड़ें',
  },
  ar: {
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    errorThumbnailFailed:
      'تعذّر إنشاء معاينة الصفحات (ملف تالف؟). يمكنك مع ذلك إعادة الترتيب والتصدير.',
    errorOpenFailed: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    errorReorderFailed: 'تعذّرت إعادة ترتيب هذا المستند. أعد المحاولة.',
    busyMessage: 'جارٍ إعادة ترتيب مستندك…',
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    pagesKeptSuffix: (total) => ` صفحة محتفظ بها من أصل ${total}`,
    pageAlt: (n) => `الصفحة ${n}`,
    restoreOverlay: 'استعادة',
    movePrevAria: 'تقديم',
    moveNextAria: 'تأخير',
    deleteAria: 'حذف',
    exportButton: (kept) => `تصدير${kept > 0 ? ` ${formaAr(kept, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}` : ''}`,
    rotateAria: 'تدوير ربع دورة',
    blankAfterAria: 'إدراج صفحة فارغة بعدها',
    blankPage: 'صفحة فارغة',
    reverse: 'عكس الترتيب',
    dragHint: 'اسحب صورة مصغّرة لنقلها؛ وتؤدي الأسهم الغرض نفسه بلوحة المفاتيح أو بالإصبع.',
    addPdfLabel: 'إضافة ملف PDF',
  },
  th: {
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    errorThumbnailFailed:
      'สร้างตัวอย่างหน้าไม่ได้ (ไฟล์เสียหายหรือไม่) คุณยังจัดเรียงใหม่และส่งออกได้',
    errorOpenFailed: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorReorderFailed: 'จัดเรียงเอกสารนี้ใหม่ไม่ได้ โปรดลองอีกครั้ง',
    busyMessage: 'กำลังจัดเรียงเอกสารของคุณใหม่…',
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    pagesKeptSuffix: (total) => ` หน้าที่เก็บไว้จากทั้งหมด ${total}`,
    pageAlt: (n) => `หน้า ${n}`,
    restoreOverlay: 'กู้คืน',
    movePrevAria: 'ย้ายไปก่อนหน้า',
    moveNextAria: 'ย้ายไปหลังจากนี้',
    deleteAria: 'ลบ',
    exportButton: (kept) => `ส่งออก${kept > 0 ? ` ${kept} หน้า` : ''}`,
    rotateAria: 'หมุนหนึ่งในสี่รอบ',
    blankAfterAria: 'แทรกหน้าว่างต่อจากนี้',
    blankPage: 'หน้าว่าง',
    reverse: 'กลับลำดับ',
    dragHint: 'ลากภาพขนาดย่อเพื่อย้าย ลูกศรทำหน้าที่เดียวกันด้วยแป้นพิมพ์หรือนิ้ว',
    addPdfLabel: 'เพิ่ม PDF',
  },
  ja: {
    errorEncrypted: 'このPDFはパスワードで保護されているため、開けません。',
    errorThumbnailFailed:
      'ページのプレビューを作成できませんでした（ファイルが破損している可能性があります）。それでも、並べ替えと書き出しはできます。',
    errorOpenFailed: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    errorReorderFailed: 'このドキュメントを並べ替えできませんでした。もう一度お試しください。',
    busyMessage: 'ドキュメントを並べ替えています…',
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    pagesKeptSuffix: (total) => `ページを保持（全${total}ページ中）`,
    pageAlt: (n) => `${n}ページ`,
    restoreOverlay: '戻す',
    movePrevAria: '前へ移動',
    moveNextAria: '後ろへ移動',
    deleteAria: '削除',
    exportButton: (kept) => `書き出す${kept > 0 ? `（${kept}ページ）` : ''}`,
    rotateAria: '90度回転',
    blankAfterAria: 'この後に白紙ページを挿入',
    blankPage: '白紙ページ',
    reverse: '順序を逆にする',
    dragHint: 'サムネイルをドラッグして移動します。矢印でも、キーボードや指で同じ操作ができます。',
    addPdfLabel: 'PDFを追加',
  },
  uk: {
    errorEncrypted: 'Цей PDF захищено паролем, і його не можна відкрити.',
    errorThumbnailFailed:
      'Не вдалося створити попередній перегляд сторінок (пошкоджений файл?). Втім, Ви все одно можете змінити порядок і експортувати.',
    errorOpenFailed: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    errorReorderFailed: 'Не вдалося змінити порядок у цьому документі. Спробуйте ще раз.',
    busyMessage: 'Зміна порядку в документі…',
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    pagesKeptSuffix: (total) => ` збережено із ${total} ${formaUk(total, 'сторінки', 'сторінок', 'сторінок')}`,
    pageAlt: (n) => `Сторінка ${n}`,
    restoreOverlay: 'Відновити',
    movePrevAria: 'Перемістити раніше',
    moveNextAria: 'Перемістити пізніше',
    deleteAria: 'Видалити',
    exportButton: (kept) => `Експортувати${kept > 0 ? ` (сторінок: ${kept})` : ''}`,
    rotateAria: 'Повернути на чверть оберту',
    blankAfterAria: 'Вставити порожню сторінку після',
    blankPage: 'Порожня сторінка',
    reverse: 'Змінити порядок на зворотний',
    dragHint: 'Перетягніть мініатюру, щоб її перемістити; стрілки роблять те саме з клавіатури чи пальцем.',
    addPdfLabel: 'Додати PDF',
  },
  ko: {
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    errorThumbnailFailed:
      '페이지 미리보기를 만들 수 없습니다(파일이 손상되었을 수 있습니다). 그래도 순서를 바꾸고 내보낼 수는 있습니다.',
    errorOpenFailed: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorReorderFailed: '이 문서의 순서를 바꿀 수 없습니다. 다시 시도해 주세요.',
    busyMessage: '문서의 순서를 바꾸는 중…',
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    pagesKeptSuffix: (total) => `페이지 유지됨(전체 ${total}페이지 중)`,
    pageAlt: (n) => `${n}페이지`,
    restoreOverlay: '복원',
    movePrevAria: '앞으로 이동',
    moveNextAria: '뒤로 이동',
    deleteAria: '삭제',
    exportButton: (kept) => `내보내기${kept > 0 ? ` ${kept}페이지` : ''}`,
    rotateAria: '90도 회전',
    blankAfterAria: '뒤에 빈 페이지 삽입',
    blankPage: '빈 페이지',
    reverse: '순서 뒤집기',
    dragHint: '축소판을 끌어서 이동하세요. 화살표 버튼은 키보드나 손가락으로 같은 동작을 합니다.',
    addPdfLabel: 'PDF 추가',
  },
  ru: {
    errorEncrypted: 'Этот PDF защищён паролем и не может быть открыт.',
    errorThumbnailFailed:
      'Не удалось создать предварительный просмотр страниц (файл повреждён?). Вы всё равно можете изменить порядок и экспортировать.',
    errorOpenFailed: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    errorReorderFailed: 'Не удалось изменить порядок страниц в этом документе. Повторите попытку.',
    busyMessage: 'Изменение порядка страниц в вашем документе…',
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    pagesKeptSuffix: (total) => ` страниц сохранено из ${total}`,
    pageAlt: (n) => `Страница ${n}`,
    restoreOverlay: 'Вернуть',
    movePrevAria: 'Переместить вперёд',
    moveNextAria: 'Переместить назад',
    deleteAria: 'Удалить',
    exportButton: (kept) => `Экспортировать${kept > 0 ? ` страниц: ${kept}` : ''}`,
    rotateAria: 'Повернуть на четверть оборота',
    blankAfterAria: 'Вставить пустую страницу после',
    blankPage: 'Пустая страница',
    reverse: 'Обратить порядок',
    dragHint: 'Перетащите миниатюру, чтобы переместить её; стрелки делают то же с клавиатуры или пальцем.',
    addPdfLabel: 'Добавить PDF',
  },
  zh: {
    errorEncrypted: '此 PDF 受密码保护，无法打开。',
    errorThumbnailFailed:
      '无法生成页面预览（文件是否已损坏？）。您仍然可以重新整理并导出。',
    errorOpenFailed: '无法打开此文件。请确认它是有效的 PDF。',
    errorReorderFailed: '无法重新整理此文档。请重试。',
    busyMessage: '正在重新整理您的文档…',
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    pagesKeptSuffix: (total) => ` 页已保留，共 ${total} 页`,
    pageAlt: (n) => `第 ${n} 页`,
    restoreOverlay: '恢复',
    movePrevAria: '前移',
    moveNextAria: '后移',
    deleteAria: '删除',
    exportButton: (kept) => `导出${kept > 0 ? ` ${kept} 页` : ''}`,
    rotateAria: '旋转四分之一圈',
    blankAfterAria: '在其后插入空白页',
    blankPage: '空白页',
    reverse: '反转顺序',
    dragHint: '拖动缩略图可移动它；用键盘或手指点按箭头也能做到。',
    addPdfLabel: '添加 PDF',
  },
  pl: {
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    errorThumbnailFailed:
      'Nie udało się utworzyć podglądu stron (uszkodzony plik?). Mimo to możesz zmienić kolejność i wyeksportować.',
    errorOpenFailed: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    errorReorderFailed: 'Nie udało się zmienić kolejności stron w tym dokumencie. Spróbuj ponownie.',
    busyMessage: 'Zmienianie kolejności stron…',
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    pagesKeptSuffix: (total) => ` z ${total} ${total === 1 ? 'zachowanej strony' : 'zachowanych stron'}`,
    pageAlt: (n) => `Strona ${n}`,
    restoreOverlay: 'Przywróć',
    movePrevAria: 'Przenieś wcześniej',
    moveNextAria: 'Przenieś później',
    deleteAria: 'Usuń',
    exportButton: (kept) => `Eksportuj${kept > 0 ? ` ${kept} ${kept === 1 ? 'stronę' : kept % 10 >= 2 && kept % 10 <= 4 && !(kept % 100 >= 12 && kept % 100 <= 14) ? 'strony' : 'stron'}` : ''}`,
    rotateAria: 'Obróć o ćwierć obrotu',
    blankAfterAria: 'Wstaw pustą stronę po tej',
    blankPage: 'Pusta strona',
    reverse: 'Odwróć kolejność',
    dragHint: 'Przeciągnij miniaturę, aby ją przenieść; strzałki robią to samo z klawiatury lub dotykiem.',
    addPdfLabel: 'Dodaj plik PDF',
  },
  tr: {
    errorEncrypted: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    errorThumbnailFailed:
      'Sayfaların önizlemesi oluşturulamadı (dosya bozuk mu?). Yine de yeniden sıralayıp dışa aktarabilirsiniz.',
    errorOpenFailed: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    errorReorderFailed: 'Bu belge yeniden sıralanamadı. Lütfen tekrar deneyin.',
    busyMessage: 'Belgeniz yeniden sıralanıyor…',
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    pagesKeptSuffix: (total) => ` / ${total} sayfa tutuldu`,
    pageAlt: (n) => `Sayfa ${n}`,
    restoreOverlay: 'Geri getir',
    movePrevAria: 'Öncesine taşı',
    moveNextAria: 'Sonrasına taşı',
    deleteAria: 'Sil',
    exportButton: (kept) => `Dışa aktar${kept > 0 ? ` ${kept} sayfa` : ''}`,
    rotateAria: 'Çeyrek tur döndür',
    blankAfterAria: 'Sonrasına boş bir sayfa ekle',
    blankPage: 'Boş sayfa',
    reverse: 'Sırayı ters çevir',
    dragHint: 'Bir küçük resmi taşımak için sürükleyin; oklar aynısını klavye veya parmakla yapar.',
    addPdfLabel: 'PDF ekle',
  },
  id: {
    errorEncrypted: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    errorThumbnailFailed:
      'Pratinjau halaman tidak dapat dibuat (berkas rusak?). Anda tetap dapat mengatur ulang urutan dan mengekspor.',
    errorOpenFailed: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    errorReorderFailed: 'Dokumen ini tidak dapat diatur ulang. Coba lagi.',
    busyMessage: 'Mengatur ulang dokumen Anda…',
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    pagesKeptSuffix: (total) => ` dari ${total} halaman dipertahankan`,
    pageAlt: (n) => `Halaman ${n}`,
    restoreOverlay: 'Pulihkan',
    movePrevAria: 'Pindahkan ke sebelum',
    moveNextAria: 'Pindahkan ke sesudah',
    deleteAria: 'Hapus',
    exportButton: (kept) => `Ekspor${kept > 0 ? ` ${kept} halaman` : ''}`,
    rotateAria: 'Putar seperempat putaran',
    blankAfterAria: 'Sisipkan halaman kosong setelah ini',
    blankPage: 'Halaman kosong',
    reverse: 'Balik urutan',
    dragHint: 'Seret miniatur untuk memindahkannya; panah melakukan hal yang sama dengan keyboard atau jari.',
    addPdfLabel: 'Tambahkan PDF',
  },
  nl: {
    errorEncrypted: 'Deze PDF is beveiligd met een wachtwoord en kan niet worden geopend.',
    errorThumbnailFailed:
      'De paginavoorbeelden konden niet worden gemaakt (is het bestand beschadigd?). U kunt de pagina’s wel nog herschikken en exporteren.',
    errorOpenFailed: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    errorReorderFailed: 'Dit document kan niet worden herschikt. Probeer het opnieuw.',
    busyMessage: 'Uw document wordt herschikt…',
    dropLabel: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'De PDF vervangen',
    pagesKeptSuffix: (total) => ` pagina${total !== 1 ? '’s' : ''} behouden van ${total}`,
    pageAlt: (n) => `Pagina ${n}`,
    restoreOverlay: 'Herstellen',
    movePrevAria: 'Naar voren verplaatsen',
    moveNextAria: 'Naar achteren verplaatsen',
    deleteAria: 'Verwijderen',
    exportButton: (kept) => `Exporteren${kept > 0 ? ` ${kept} pagina${kept !== 1 ? '’s' : ''}` : ''}`,
    rotateAria: 'Een kwartslag draaien',
    blankAfterAria: 'Een lege pagina hierna invoegen',
    blankPage: 'Lege pagina',
    reverse: 'Volgorde omkeren',
    dragHint: 'Sleep een miniatuur om ze te verplaatsen; de pijltjes doen hetzelfde via toetsenbord of vinger.',
    addPdfLabel: 'Een PDF toevoegen',
  },
  vi: {
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    errorThumbnailFailed:
      'Không thể tạo hình xem trước của các trang (tệp có thể bị hỏng?). Bạn vẫn có thể sắp xếp lại và xuất tệp.',
    errorOpenFailed: 'Không thể mở tệp này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorReorderFailed: 'Không thể sắp xếp lại tài liệu này. Hãy thử lại.',
    busyMessage: 'Đang sắp xếp lại tài liệu của bạn…',
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    pagesKeptSuffix: (total) => ` trang được giữ lại trên tổng số ${total}`,
    pageAlt: (n) => `Trang ${n}`,
    restoreOverlay: 'Khôi phục',
    movePrevAria: 'Di chuyển lên trước',
    moveNextAria: 'Di chuyển xuống sau',
    deleteAria: 'Xóa',
    exportButton: (kept) => `Xuất${kept > 0 ? ` ${kept} trang` : ''}`,
    rotateAria: 'Xoay một phần tư vòng',
    blankAfterAria: 'Chèn một trang trắng sau',
    blankPage: 'Trang trắng',
    reverse: 'Đảo ngược thứ tự',
    dragHint: 'Kéo một hình thu nhỏ để di chuyển; các mũi tên cũng làm được điều này bằng bàn phím hoặc ngón tay.',
    addPdfLabel: 'Thêm một PDF',
  },
}

export default function OrganizePages() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  // Un document par PDF importé (le premier, puis chaque « Ajouter un PDF ») ;
  // chaque PageItem garde l'index de son document source pour que l'export
  // aille copier la page au bon endroit.
  const [sources, setSources] = useState<Uint8Array[]>([])
  const [pages, setPages] = useState<PageItem[]>([])
  const [result, setResult] = useState<Uint8Array | null>(null)
  const addInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setError('')
    try {
      const raw = await readFileBytes(file)
      const doc = await loadPdf(raw)
      const count = doc.getPageCount()
      setSources([raw])
      setFileMeta({ name: file.name, size: file.size })
      setPages(
        Array.from({ length: count }, (_, i) => ({
          id: `s0p${i}`,
          sourceIndex: 0,
          originalIndex: i,
          thumbnail: null,
          deleted: false,
          rotation: 0,
        })),
      )
      setResult(null)
      setState('ready')

      renderThumbnails(raw, {
        width: 160,
        onOne: (index, dataUrl) => {
          setPages((prev) => {
            const i = prev.findIndex((p) => p.sourceIndex === 0 && p.originalIndex === index)
            if (i === -1) return prev
            const next = [...prev]
            next[i] = { ...next[i], thumbnail: dataUrl }
            return next
          })
        },
      }).catch(() => {
        setError(t.errorThumbnailFailed)
      })
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errorEncrypted
          : t.errorOpenFailed,
      )
    }
  }

  /** « Ajouter un PDF » : ses pages s'ajoutent à la fin, comme un document source de plus. */
  const handleAddPdf = async (file: File) => {
    setError('')
    try {
      const raw = await readFileBytes(file)
      const doc = await loadPdf(raw)
      const count = doc.getPageCount()
      const sourceIndex = sources.length
      setSources((prev) => [...prev, raw])
      setPages((prev) => [
        ...prev,
        ...Array.from({ length: count }, (_, i) => ({
          id: `s${sourceIndex}p${i}`,
          sourceIndex,
          originalIndex: i,
          thumbnail: null,
          deleted: false,
          rotation: 0,
        })),
      ])

      renderThumbnails(raw, {
        width: 160,
        onOne: (index, dataUrl) => {
          setPages((prev) => {
            const i = prev.findIndex((p) => p.sourceIndex === sourceIndex && p.originalIndex === index)
            if (i === -1) return prev
            const next = [...prev]
            next[i] = { ...next[i], thumbnail: dataUrl }
            return next
          })
        },
      }).catch(() => {
        setError(t.errorThumbnailFailed)
      })
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errorEncrypted
          : t.errorOpenFailed,
      )
    }
  }

  const move = (id: string, delta: number) => {
    setPages((prev) => {
      const i = prev.findIndex((p) => p.id === id)
      const j = i + delta
      if (i === -1 || j < 0 || j >= prev.length) return prev
      const next = [...prev]
      ;[next[i], next[j]] = [next[j], next[i]]
      return next
    })
  }

  /** Glisser-déposer : la page saisie prend la place de celle survolée. */
  const [saisie, setSaisie] = useState<string | null>(null)
  const deposerSur = (cible: string) => {
    setPages((prev) => {
      const i = prev.findIndex((p) => p.id === saisie)
      const j = prev.findIndex((p) => p.id === cible)
      if (i === -1 || j === -1 || i === j) return prev
      const next = [...prev]
      const [page] = next.splice(i, 1)
      next.splice(j, 0, page)
      return next
    })
    setSaisie(null)
  }

  const toggleDelete = (id: string) => {
    setPages((prev) => prev.map((p) => (p.id === id ? { ...p, deleted: !p.deleted } : p)))
  }

  const tourner = (id: string) => {
    setPages((prev) => prev.map((p) => (p.id === id ? { ...p, rotation: (p.rotation + 90) % 360 } : p)))
  }

  const blancheApres = (id: string) => {
    setPages((prev) => {
      const i = prev.findIndex((p) => p.id === id)
      if (i === -1) return prev
      const next = [...prev]
      next.splice(i + 1, 0, {
        id: `b${prochaineBlanche++}`,
        sourceIndex: -1,
        originalIndex: -1,
        thumbnail: null,
        deleted: false,
        rotation: 0,
      })
      return next
    })
  }

  const reset = () => {
    setSources([])
    setFileMeta(null)
    setPages([])
    setResult(null)
    setError('')
    setState('idle')
  }

  const keptCount = pages.filter((p) => !p.deleted).length

  const exportPdf = async () => {
    if (sources.length === 0 || keptCount === 0) return
    setState('working')
    setError('')
    try {
      const { PDFDocument, degrees } = await chargerPdfLib()
      const kept = pages.filter((p) => !p.deleted)
      const out = await PDFDocument.create()
      // Une copie par document source (plusieurs PDF ont pu être importés via
      // « Ajouter un PDF ») : pdf-lib copie plus vite un lot de pages qu'une à
      // la fois, et chaque page copiée est retrouvée ensuite par l'id de sa
      // vignette pour respecter l'ordre final, même entrelacé entre sources.
      const copieesParId = new Map<string, PDFPage>()
      for (let s = 0; s < sources.length; s++) {
        const items = kept.filter((p) => p.sourceIndex === s && p.originalIndex >= 0)
        if (items.length === 0) continue
        const src = await loadPdf(sources[s])
        const copiees = await out.copyPages(src, items.map((p) => p.originalIndex))
        items.forEach((p, i) => copieesParId.set(p.id, copiees[i]))
      }
      for (const p of kept) {
        if (p.originalIndex < 0) {
          // Page blanche : au format de la page qui la précède, A4 en tête.
          const n = out.getPageCount()
          const { width, height } = n > 0 ? out.getPage(n - 1).getSize() : { width: 595.28, height: 841.89 }
          const vide = out.addPage([width, height])
          if (p.rotation) vide.setRotation(degrees(p.rotation))
          continue
        }
        const copiee = copieesParId.get(p.id)
        if (!copiee) continue
        const page = out.addPage(copiee)
        if (p.rotation) page.setRotation(degrees((page.getRotation().angle + p.rotation) % 360))
      }
      setResult(await savePdf(out))
      setState('done')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message)
          ? t.errorEncrypted
          : t.errorReorderFailed,
      )
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `organise-${baseName(fileMeta.name)}.pdf`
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

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabel}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {pages.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-500">
                <span className="font-semibold text-ink-900">{keptCount}</span>
                {t.pagesKeptSuffix(pages.length)}
              </p>
              <button
                onClick={() => setPages((prev) => [...prev].reverse())}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-900/15 px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:border-ink-900/40"
              >
                <ArrowUpDown className="size-3.5" />
                {t.reverse}
              </button>
            </div>
            <p className="text-xs text-ink-500">{t.dragHint}</p>

            <div className="grid max-h-[520px] grid-cols-2 gap-3 overflow-y-auto rounded-xl p-1 sm:grid-cols-3 md:grid-cols-4">
              {pages.map((p, i) => (
                <div
                  key={p.id}
                  draggable={!p.deleted}
                  onDragStart={() => setSaisie(p.id)}
                  onDragOver={(e) => {
                    if (saisie) e.preventDefault()
                  }}
                  onDrop={(e) => {
                    e.preventDefault()
                    deposerSur(p.id)
                  }}
                  onDragEnd={() => setSaisie(null)}
                  onClick={p.deleted ? () => toggleDelete(p.id) : undefined}
                  className={`relative flex flex-col overflow-hidden rounded-xl border transition ${
                    p.deleted
                      ? 'cursor-pointer border-ink-900/10 bg-vellum-100/40 opacity-45 grayscale hover:opacity-70'
                      : `cursor-grab border-ink-900/10 bg-vellum-100/60 ${saisie === p.id ? 'opacity-50' : ''}`
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full bg-vellum-200">
                    <span className="absolute left-1.5 top-1.5 z-10 rounded-full bg-ink-900/80 px-2 py-0.5 text-[10px] font-semibold text-vellum-50">
                      {i + 1}
                    </span>
                    {p.originalIndex < 0 ? (
                      <div
                        className="flex h-full w-full items-center justify-center p-3"
                        style={{ transform: `rotate(${p.rotation}deg)` }}
                      >
                        <div className="flex aspect-[3/4] h-full items-center justify-center rounded-sm border border-dashed border-ink-900/20 bg-white text-center text-[10px] text-ink-500">
                          {t.blankPage}
                        </div>
                      </div>
                    ) : p.thumbnail ? (
                      <img
                        src={p.thumbnail}
                        alt={t.pageAlt(i + 1)}
                        draggable={false}
                        className="h-full w-full object-contain p-1 transition-transform"
                        style={{ transform: `rotate(${p.rotation}deg)` }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Loader2 className="size-5 animate-spin text-ink-500/40" />
                      </div>
                    )}
                    {p.deleted && (
                      <div className="absolute inset-0 flex items-center justify-center bg-ink-900/50 text-xs font-medium text-vellum-50">
                        {t.restoreOverlay}
                      </div>
                    )}
                  </div>
                  {!p.deleted && (
                    <div className="flex items-center justify-end gap-0.5 px-1.5 py-1">
                      <button
                        onClick={() => tourner(p.id)}
                        aria-label={t.rotateAria}
                        className="mr-auto cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900"
                      >
                        <RotateCw className="size-3.5" />
                      </button>
                      <button
                        onClick={() => blancheApres(p.id)}
                        aria-label={t.blankAfterAria}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900"
                      >
                        <FilePlus className="size-3.5" />
                      </button>
                      <button
                        onClick={() => move(p.id, -1)}
                        disabled={i === 0}
                        aria-label={t.movePrevAria}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                      >
                        <ArrowLeft className="size-3.5" />
                      </button>
                      <button
                        onClick={() => move(p.id, 1)}
                        disabled={i === pages.length - 1}
                        aria-label={t.moveNextAria}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                      >
                        <ArrowRight className="size-3.5" />
                      </button>
                      <button
                        onClick={() => toggleDelete(p.id)}
                        aria-label={t.deleteAria}
                        className="cursor-pointer rounded-lg p-1.5 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addInputRef.current?.click()}
                className="flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-900/15 text-ink-500 transition hover:border-gold-400/60 hover:text-ink-900"
              >
                <FileUp className="size-5" />
                <span className="text-center text-xs font-medium">{t.addPdfLabel}</span>
              </button>
            </div>
            <input
              ref={addInputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0]
                e.target.value = ''
                if (f) handleAddPdf(f)
              }}
            />

            <Button onClick={exportPdf} disabled={keptCount === 0} className="bouton-final self-center">
              {t.exportButton(keptCount)}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
