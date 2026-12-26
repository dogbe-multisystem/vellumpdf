import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Plus, Save, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, formatBytes, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import { ecrireOutline, lireOutline, niveauMax, normaliserNiveaux } from '../../lib/outline'
import type { OutlineEntry } from '../../lib/outline'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  NumberField,
  ResultPanel,
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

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

const tool = getTool('signets')!

/** Décalage visuel d'un niveau d'indentation, en pixels. */
const INDENT_PX = 22

interface Copy {
  dropLabelInitial: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  fileLine: (taille: string, pages: number, motPage: string) => string
  countLine: (n: number) => string
  emptyTitle: string
  emptyText: string
  titlePlaceholder: string
  titleLabel: (n: number) => string
  pageFieldLabel: (n: number) => string
  indentLabel: string
  outdentLabel: string
  upLabel: string
  downLabel: string
  deleteLabel: string
  addLabel: string
  newEntryTitle: string
  saveLabel: string
  busySaving: string
  openError: string
  encryptedError: string
  saveError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n > 1 ? `${n} signets` : `${n} signet`),
    emptyTitle: 'Ce document n’a pas encore de signets',
    emptyText:
      'Ajoutez un premier signet pour composer votre table des matières : un titre, la page vers laquelle il pointe, et autant de niveaux que nécessaire.',
    titlePlaceholder: 'Titre du signet',
    titleLabel: (n) => `Titre du signet ${n}`,
    pageFieldLabel: (n) => `Page cible du signet ${n}`,
    indentLabel: 'Abaisser d’un niveau',
    outdentLabel: 'Remonter d’un niveau',
    upLabel: 'Déplacer vers le haut',
    downLabel: 'Déplacer vers le bas',
    deleteLabel: 'Supprimer ce signet',
    addLabel: 'Ajouter un signet',
    newEntryTitle: 'Nouveau signet',
    saveLabel: 'Enregistrer les signets',
    busySaving: 'Écriture de votre table des matières…',
    openError: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    encryptedError: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    saveError: 'Impossible d’enregistrer les signets. Réessayez.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihr PDF hier ab',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} Lesezeichen`,
    emptyTitle: 'Dieses Dokument hat noch keine Lesezeichen',
    emptyText:
      'Legen Sie ein erstes Lesezeichen an, um Ihr Inhaltsverzeichnis aufzubauen: ein Titel, die Zielseite und so viele Ebenen, wie Sie benötigen.',
    titlePlaceholder: 'Titel des Lesezeichens',
    titleLabel: (n) => `Titel des Lesezeichens ${n}`,
    pageFieldLabel: (n) => `Zielseite des Lesezeichens ${n}`,
    indentLabel: 'Eine Ebene tiefer',
    outdentLabel: 'Eine Ebene höher',
    upLabel: 'Nach oben verschieben',
    downLabel: 'Nach unten verschieben',
    deleteLabel: 'Dieses Lesezeichen löschen',
    addLabel: 'Lesezeichen hinzufügen',
    newEntryTitle: 'Neues Lesezeichen',
    saveLabel: 'Lesezeichen speichern',
    busySaving: 'Ihr Inhaltsverzeichnis wird geschrieben…',
    openError: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    encryptedError: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    saveError: 'Die Lesezeichen können nicht gespeichert werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabelInitial: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n > 1 ? `${n} segnalibri` : `${n} segnalibro`),
    emptyTitle: 'Questo documento non ha ancora segnalibri',
    emptyText:
      'Aggiunga un primo segnalibro per comporre il Suo sommario: un titolo, la pagina di destinazione e tutti i livelli che desidera.',
    titlePlaceholder: 'Titolo del segnalibro',
    titleLabel: (n) => `Titolo del segnalibro ${n}`,
    pageFieldLabel: (n) => `Pagina di destinazione del segnalibro ${n}`,
    indentLabel: 'Abbassa di un livello',
    outdentLabel: 'Alza di un livello',
    upLabel: 'Sposta in alto',
    downLabel: 'Sposta in basso',
    deleteLabel: 'Elimina questo segnalibro',
    addLabel: 'Aggiungi un segnalibro',
    newEntryTitle: 'Nuovo segnalibro',
    saveLabel: 'Salva i segnalibri',
    busySaving: 'Scrittura del Suo sommario in corso…',
    openError: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    encryptedError: 'Questo PDF è protetto da password e non può essere aperto.',
    saveError: 'Impossibile salvare i segnalibri. Riprovi.',
  },
  en: {
    dropLabelInitial: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n > 1 ? `${n} bookmarks` : `${n} bookmark`),
    emptyTitle: 'This document has no bookmarks yet',
    emptyText:
      'Add a first bookmark to build your table of contents: a title, the page it points to, and as many levels as you need.',
    titlePlaceholder: 'Bookmark title',
    titleLabel: (n) => `Title of bookmark ${n}`,
    pageFieldLabel: (n) => `Target page of bookmark ${n}`,
    indentLabel: 'Move one level down',
    outdentLabel: 'Move one level up',
    upLabel: 'Move up',
    downLabel: 'Move down',
    deleteLabel: 'Delete this bookmark',
    addLabel: 'Add a bookmark',
    newEntryTitle: 'New bookmark',
    saveLabel: 'Save bookmarks',
    busySaving: 'Writing your table of contents…',
    openError: 'This file cannot be opened. Check that it is a valid PDF.',
    encryptedError: 'This PDF is password-protected and cannot be opened.',
    saveError: 'The bookmarks cannot be saved. Try again.',
  },
  es: {
    dropLabelInitial: 'Suelte aquí su PDF',
    dropLabelReplace: 'Reemplazar el PDF',
    dropHint: 'o haga clic para examinar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n !== 1 ? `${n} marcadores` : `${n} marcador`),
    emptyTitle: 'Este documento todavía no tiene marcadores',
    emptyText:
      'Añada un primer marcador para componer su tabla de contenido: un título, la página a la que apunta, y tantos niveles como necesite.',
    titlePlaceholder: 'Título del marcador',
    titleLabel: (n) => `Título del marcador ${n}`,
    pageFieldLabel: (n) => `Página de destino del marcador ${n}`,
    indentLabel: 'Bajar un nivel',
    outdentLabel: 'Subir un nivel',
    upLabel: 'Mover hacia arriba',
    downLabel: 'Mover hacia abajo',
    deleteLabel: 'Eliminar este marcador',
    addLabel: 'Añadir un marcador',
    newEntryTitle: 'Nuevo marcador',
    saveLabel: 'Guardar los marcadores',
    busySaving: 'Escribiendo su tabla de contenido…',
    openError: 'No se puede abrir este archivo. Compruebe que se trate de un PDF válido.',
    encryptedError: 'Este PDF está protegido por contraseña y no se puede abrir.',
    saveError: 'No se pueden guardar los marcadores. Vuelva a intentarlo.',
  },
  pt: {
    dropLabelInitial: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n !== 1 ? `${n} marcadores` : `${n} marcador`),
    emptyTitle: 'Este documento ainda não tem marcadores',
    emptyText:
      'Adicione um primeiro marcador para montar o seu sumário: um título, a página para a qual ele aponta e quantos níveis forem necessários.',
    titlePlaceholder: 'Título do marcador',
    titleLabel: (n) => `Título do marcador ${n}`,
    pageFieldLabel: (n) => `Página de destino do marcador ${n}`,
    indentLabel: 'Descer um nível',
    outdentLabel: 'Subir um nível',
    upLabel: 'Mover para cima',
    downLabel: 'Mover para baixo',
    deleteLabel: 'Excluir este marcador',
    addLabel: 'Adicionar um marcador',
    newEntryTitle: 'Novo marcador',
    saveLabel: 'Salvar os marcadores',
    busySaving: 'Gravando o seu sumário…',
    openError: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    encryptedError: 'Este PDF está protegido por senha e não pode ser aberto.',
    saveError: 'Não foi possível salvar os marcadores. Tente novamente.',
  },
  hi: {
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} बुकमार्क`,
    emptyTitle: 'इस दस्तावेज़ में अभी तक कोई बुकमार्क नहीं है',
    emptyText:
      'अपनी विषय-सूची बनाने के लिए पहला बुकमार्क जोड़ें: एक शीर्षक, वह पृष्ठ जिस पर वह ले जाता है, और ज़रूरत के मुताबिक़ जितने स्तर चाहें।',
    titlePlaceholder: 'बुकमार्क का शीर्षक',
    titleLabel: (n) => `बुकमार्क ${n} का शीर्षक`,
    pageFieldLabel: (n) => `बुकमार्क ${n} का लक्ष्य पृष्ठ`,
    indentLabel: 'एक स्तर नीचे करें',
    outdentLabel: 'एक स्तर ऊपर करें',
    upLabel: 'ऊपर ले जाएँ',
    downLabel: 'नीचे ले जाएँ',
    deleteLabel: 'यह बुकमार्क हटाएँ',
    addLabel: 'बुकमार्क जोड़ें',
    newEntryTitle: 'नया बुकमार्क',
    saveLabel: 'बुकमार्क सहेजें',
    busySaving: 'आपकी विषय-सूची लिखी जा रही है…',
    openError: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    encryptedError: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    saveError: 'बुकमार्क सहेजे नहीं जा सके। फिर से कोशिश करें।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : 'صفحة'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => formaAr(n, 'إشارة مرجعية واحدة', 'إشارتان مرجعيتان', 'إشارات مرجعية', 'إشارة مرجعية'),
    emptyTitle: 'لا يحتوي هذا المستند على إشارات مرجعية بعد',
    emptyText:
      'أضف أول إشارة مرجعية لتكوين جدول المحتويات: عنوانًا، والصفحة التي يشير إليها، وبقدر ما تحتاج من المستويات.',
    titlePlaceholder: 'عنوان الإشارة المرجعية',
    titleLabel: (n) => `عنوان الإشارة المرجعية ${n}`,
    pageFieldLabel: (n) => `الصفحة المستهدفة للإشارة المرجعية ${n}`,
    indentLabel: 'خفض مستوى واحد',
    outdentLabel: 'رفع مستوى واحد',
    upLabel: 'نقل لأعلى',
    downLabel: 'نقل لأسفل',
    deleteLabel: 'حذف هذه الإشارة المرجعية',
    addLabel: 'إضافة إشارة مرجعية',
    newEntryTitle: 'إشارة مرجعية جديدة',
    saveLabel: 'حفظ الإشارات المرجعية',
    busySaving: 'جارٍ كتابة جدول المحتويات…',
    openError: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    encryptedError: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    saveError: 'تعذّر حفظ الإشارات المرجعية. أعد المحاولة.',
  },
  th: {
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `บุ๊กมาร์ก ${n} รายการ`,
    emptyTitle: 'เอกสารนี้ยังไม่มีบุ๊กมาร์ก',
    emptyText:
      'เพิ่มบุ๊กมาร์กแรกเพื่อสร้างสารบัญของคุณ ประกอบด้วยชื่อเรื่อง หน้าที่บุ๊กมาร์กชี้ไป และจำนวนระดับตามที่ต้องการ',
    titlePlaceholder: 'ชื่อบุ๊กมาร์ก',
    titleLabel: (n) => `ชื่อบุ๊กมาร์กที่ ${n}`,
    pageFieldLabel: (n) => `หน้าปลายทางของบุ๊กมาร์กที่ ${n}`,
    indentLabel: 'ลดลงหนึ่งระดับ',
    outdentLabel: 'เลื่อนขึ้นหนึ่งระดับ',
    upLabel: 'เลื่อนขึ้น',
    downLabel: 'เลื่อนลง',
    deleteLabel: 'ลบบุ๊กมาร์กนี้',
    addLabel: 'เพิ่มบุ๊กมาร์ก',
    newEntryTitle: 'บุ๊กมาร์กใหม่',
    saveLabel: 'บันทึกบุ๊กมาร์ก',
    busySaving: 'กำลังเขียนสารบัญของคุณ…',
    openError: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    encryptedError: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    saveError: 'บันทึกบุ๊กมาร์กไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages}${motPage}`,
    countLine: (n) => `${n}件のしおり`,
    emptyTitle: 'このドキュメントには、まだしおりがありません',
    emptyText:
      '最初のしおりを追加して、目次を作りましょう。タイトル、移動先のページ、必要な数の階層を設定できます。',
    titlePlaceholder: 'しおりのタイトル',
    titleLabel: (n) => `しおり${n}のタイトル`,
    pageFieldLabel: (n) => `しおり${n}の移動先ページ`,
    indentLabel: '階層を下げる',
    outdentLabel: '階層を上げる',
    upLabel: '上へ移動',
    downLabel: '下へ移動',
    deleteLabel: 'このしおりを削除',
    addLabel: 'しおりを追加',
    newEntryTitle: '新しいしおり',
    saveLabel: 'しおりを保存',
    busySaving: '目次を書き込んでいます…',
    openError: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    encryptedError: 'このPDFはパスワードで保護されているため、開けません。',
    saveError: 'しおりを保存できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `Закладок: ${n}`,
    emptyTitle: 'У цьому документі ще немає закладок',
    emptyText:
      'Додайте першу закладку, щоб скласти зміст: заголовок, сторінку, на яку вона вказує, і стільки рівнів, скільки потрібно.',
    titlePlaceholder: 'Заголовок закладки',
    titleLabel: (n) => `Заголовок закладки ${n}`,
    pageFieldLabel: (n) => `Цільова сторінка закладки ${n}`,
    indentLabel: 'Опустити на рівень',
    outdentLabel: 'Підняти на рівень',
    upLabel: 'Перемістити вгору',
    downLabel: 'Перемістити вниз',
    deleteLabel: 'Видалити цю закладку',
    addLabel: 'Додати закладку',
    newEntryTitle: 'Нова закладка',
    saveLabel: 'Зберегти закладки',
    busySaving: 'Запис Вашого змісту…',
    openError: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    encryptedError: 'Цей PDF захищено паролем, і його не можна відкрити.',
    saveError: 'Не вдалося зберегти закладки. Спробуйте ще раз.',
  },
  ko: {
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages}${motPage}`,
    countLine: (n) => `책갈피 ${n}개`,
    emptyTitle: '이 문서에는 아직 책갈피가 없습니다',
    emptyText:
      '첫 번째 책갈피를 추가하여 목차를 만드세요: 제목, 이동할 페이지, 그리고 필요한 만큼의 단계를 지정할 수 있습니다.',
    titlePlaceholder: '책갈피 제목',
    titleLabel: (n) => `책갈피 ${n}의 제목`,
    pageFieldLabel: (n) => `책갈피 ${n}의 이동할 페이지`,
    indentLabel: '한 단계 내리기',
    outdentLabel: '한 단계 올리기',
    upLabel: '위로 이동',
    downLabel: '아래로 이동',
    deleteLabel: '이 책갈피 삭제',
    addLabel: '책갈피 추가',
    newEntryTitle: '새 책갈피',
    saveLabel: '책갈피 저장',
    busySaving: '목차를 기록하는 중…',
    openError: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    encryptedError: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    saveError: '책갈피를 저장할 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} ${formaRu(n, 'закладка', 'закладки', 'закладок')}`,
    emptyTitle: 'В этом документе пока нет закладок',
    emptyText:
      'Добавьте первую закладку, чтобы составить оглавление: название, страница, на которую она указывает, и столько уровней, сколько нужно.',
    titlePlaceholder: 'Название закладки',
    titleLabel: (n) => `Название закладки ${n}`,
    pageFieldLabel: (n) => `Целевая страница закладки ${n}`,
    indentLabel: 'Понизить на один уровень',
    outdentLabel: 'Повысить на один уровень',
    upLabel: 'Переместить вверх',
    downLabel: 'Переместить вниз',
    deleteLabel: 'Удалить эту закладку',
    addLabel: 'Добавить закладку',
    newEntryTitle: 'Новая закладка',
    saveLabel: 'Сохранить закладки',
    busySaving: 'Запись вашего оглавления…',
    openError: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    encryptedError: 'Этот PDF защищён паролем и не может быть открыт.',
    saveError: 'Не удалось сохранить закладки. Повторите попытку.',
  },
  zh: {
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    fileLine: (taille, pages, motPage) => `${taille}——${pages} ${motPage}`,
    countLine: (n) => `${n} 个书签`,
    emptyTitle: '此文档还没有书签',
    emptyText:
      '添加第一个书签，来组成您的目录：一个标题、它指向的页面，以及任意多的层级。',
    titlePlaceholder: '书签标题',
    titleLabel: (n) => `书签 ${n} 的标题`,
    pageFieldLabel: (n) => `书签 ${n} 的目标页`,
    indentLabel: '降低一级',
    outdentLabel: '提升一级',
    upLabel: '上移',
    downLabel: '下移',
    deleteLabel: '删除此书签',
    addLabel: '添加书签',
    newEntryTitle: '新书签',
    saveLabel: '保存书签',
    busySaving: '正在写入您的目录…',
    openError: '无法打开此文件。请确认它是有效的 PDF。',
    encryptedError: '此 PDF 受密码保护，无法打开。',
    saveError: '无法保存书签。请重试。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n === 1 ? `${n} zakładka` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} zakładki` : `${n} zakładek`),
    emptyTitle: 'Ten dokument nie ma jeszcze zakładek',
    emptyText:
      'Dodaj pierwszą zakładkę, aby zbudować spis treści: tytuł, stronę, do której prowadzi, oraz tyle poziomów, ile potrzeba.',
    titlePlaceholder: 'Tytuł zakładki',
    titleLabel: (n) => `Tytuł zakładki ${n}`,
    pageFieldLabel: (n) => `Strona docelowa zakładki ${n}`,
    indentLabel: 'Obniż o poziom',
    outdentLabel: 'Podnieś o poziom',
    upLabel: 'Przenieś w górę',
    downLabel: 'Przenieś w dół',
    deleteLabel: 'Usuń tę zakładkę',
    addLabel: 'Dodaj zakładkę',
    newEntryTitle: 'Nowa zakładka',
    saveLabel: 'Zapisz zakładki',
    busySaving: 'Zapisywanie spisu treści…',
    openError: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    encryptedError: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    saveError: 'Nie udało się zapisać zakładek. Spróbuj ponownie.',
  },
  tr: {
    dropLabelInitial: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} yer imi`,
    emptyTitle: 'Bu belgede henüz yer imi yok',
    emptyText:
      'İçindekiler dizininizi oluşturmak için ilk yer imini ekleyin: bir başlık, işaret ettiği sayfa ve gereken kadar düzey.',
    titlePlaceholder: 'Yer imi başlığı',
    titleLabel: (n) => `${n}. yer iminin başlığı`,
    pageFieldLabel: (n) => `${n}. yer iminin hedef sayfası`,
    indentLabel: 'Bir düzey aşağı in',
    outdentLabel: 'Bir düzey yukarı çık',
    upLabel: 'Yukarı taşı',
    downLabel: 'Aşağı taşı',
    deleteLabel: 'Bu yer imini sil',
    addLabel: 'Yer imi ekle',
    newEntryTitle: 'Yeni yer imi',
    saveLabel: 'Yer imlerini kaydet',
    busySaving: 'İçindekiler diziniz kaydediliyor…',
    openError: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    encryptedError: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    saveError: 'Yer imleri kaydedilemedi. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabelInitial: 'Letakkan berkas PDF Anda di sini',
    dropLabelReplace: 'Ganti berkas PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: (n) => (n !== 1 ? 'halaman' : 'halaman'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n !== 1 ? `${n} markah` : `${n} markah`),
    emptyTitle: 'Dokumen ini belum memiliki markah',
    emptyText:
      'Tambahkan markah pertama untuk menyusun daftar isi Anda: sebuah judul, halaman yang dituju, dan sebanyak apa pun tingkat yang diperlukan.',
    titlePlaceholder: 'Judul markah',
    titleLabel: (n) => `Judul markah ${n}`,
    pageFieldLabel: (n) => `Halaman tujuan markah ${n}`,
    indentLabel: 'Turunkan satu tingkat',
    outdentLabel: 'Naikkan satu tingkat',
    upLabel: 'Pindahkan ke atas',
    downLabel: 'Pindahkan ke bawah',
    deleteLabel: 'Hapus markah ini',
    addLabel: 'Tambahkan markah',
    newEntryTitle: 'Markah baru',
    saveLabel: 'Simpan markah',
    busySaving: 'Menulis daftar isi Anda…',
    openError: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas tersebut PDF yang valid.',
    encryptedError: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    saveError: 'Markah tidak dapat disimpan. Coba lagi.',
  },
  nl: {
    dropLabelInitial: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n !== 1 ? `${n} bladwijzers` : `${n} bladwijzer`),
    emptyTitle: 'Dit document heeft nog geen bladwijzers',
    emptyText:
      'Voeg een eerste bladwijzer toe om uw inhoudsopgave samen te stellen: een titel, de pagina waarnaar deze verwijst, en zo veel niveaus als nodig.',
    titlePlaceholder: 'Titel van de bladwijzer',
    titleLabel: (n) => `Titel van bladwijzer ${n}`,
    pageFieldLabel: (n) => `Doelpagina van bladwijzer ${n}`,
    indentLabel: 'Eén niveau dieper',
    outdentLabel: 'Eén niveau hoger',
    upLabel: 'Omhoog verplaatsen',
    downLabel: 'Omlaag verplaatsen',
    deleteLabel: 'Deze bladwijzer verwijderen',
    addLabel: 'Een bladwijzer toevoegen',
    newEntryTitle: 'Nieuwe bladwijzer',
    saveLabel: 'Bladwijzers opslaan',
    busySaving: 'Uw inhoudsopgave wordt opgeslagen…',
    openError: 'Dit bestand kan niet worden geopend. Controleer of het om een geldig PDF-bestand gaat.',
    encryptedError: 'Dit PDF-bestand is beveiligd met een wachtwoord en kan niet worden geopend.',
    saveError: 'De bladwijzers kunnen niet worden opgeslagen. Probeer het opnieuw.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: () => 'trang',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} dấu trang`,
    emptyTitle: 'Tài liệu này chưa có dấu trang nào',
    emptyText:
      'Hãy thêm một dấu trang đầu tiên để tạo mục lục: một tiêu đề, trang mà nó trỏ tới, và bao nhiêu cấp tùy ý.',
    titlePlaceholder: 'Tiêu đề dấu trang',
    titleLabel: (n) => `Tiêu đề của dấu trang ${n}`,
    pageFieldLabel: (n) => `Trang đích của dấu trang ${n}`,
    indentLabel: 'Hạ xuống một cấp',
    outdentLabel: 'Nâng lên một cấp',
    upLabel: 'Di chuyển lên',
    downLabel: 'Di chuyển xuống',
    deleteLabel: 'Xóa dấu trang này',
    addLabel: 'Thêm một dấu trang',
    newEntryTitle: 'Dấu trang mới',
    saveLabel: 'Lưu các dấu trang',
    busySaving: 'Đang ghi mục lục của bạn…',
    openError: 'Không thể mở tệp này. Hãy kiểm tra xem đây có phải là tệp PDF hợp lệ không.',
    encryptedError: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở được.',
    saveError: 'Không thể lưu các dấu trang. Hãy thử lại.',
  },
}

/** Petit bouton carré à icône, toujours nommé pour les lecteurs d'écran. */
function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink-900/10 bg-white text-ink-500 transition hover:border-ink-900/30 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-25"
    >
      {children}
    </button>
  )
}

export default function BookmarksPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [entries, setEntries] = useState<OutlineEntry[]>([])
  const [result, setResult] = useState<Uint8Array | null>(null)

  const handleFile = async (file: File) => {
    setError('')
    try {
      const raw = await readFileBytes(file)
      const doc = await loadPdf(raw)
      const count = doc.getPageCount()
      // Les signets sont lus par pdf.js, seul capable de résoudre les
      // destinations nommées en numéros de page.
      const lus = await lireOutline(raw)

      setBytes(raw)
      setFileMeta({ name: file.name, size: file.size })
      setPageCount(count)
      setEntries(
        normaliserNiveaux(
          lus.map((e) => ({ ...e, pageIndex: Math.min(e.pageIndex, Math.max(0, count - 1)) })),
        ),
      )
      setResult(null)
      setState('ready')
    } catch (e) {
      setError(e instanceof Error && /encrypted/i.test(e.message) ? t.encryptedError : t.openError)
      setState('idle')
    }
  }

  const reset = () => {
    setBytes(null)
    setFileMeta(null)
    setPageCount(0)
    setEntries([])
    setResult(null)
    setError('')
    setState('idle')
  }

  /** Toute modification repasse par la normalisation : un niveau ne doit
   *  jamais devenir orphelin après une suppression ou un déplacement. */
  const majEntries = (calcul: (courant: OutlineEntry[]) => OutlineEntry[]) => {
    setEntries((courant) => normaliserNiveaux(calcul(courant)))
  }

  const modifier = (index: number, champs: Partial<OutlineEntry>) => {
    majEntries((courant) => courant.map((e, i) => (i === index ? { ...e, ...champs } : e)))
  }

  const deplacer = (index: number, delta: number) => {
    majEntries((courant) => {
      const cible = index + delta
      if (cible < 0 || cible >= courant.length) return courant
      const suivant = [...courant]
      ;[suivant[index], suivant[cible]] = [suivant[cible], suivant[index]]
      return suivant
    })
  }

  const supprimer = (index: number) => {
    majEntries((courant) => courant.filter((_, i) => i !== index))
  }

  const ajouter = () => {
    majEntries((courant) => [
      ...courant,
      {
        title: t.newEntryTitle,
        pageIndex: courant.length > 0 ? courant[courant.length - 1].pageIndex : 0,
        level: courant.length > 0 ? courant[courant.length - 1].level : 0,
      },
    ])
  }

  const enregistrer = async () => {
    if (!bytes) return
    setState('working')
    setError('')
    try {
      const doc = await loadPdf(bytes)
      await ecrireOutline(
        doc,
        // Un titre vide donnerait une ligne invisible dans le volet des signets.
        entries.map((e) => ({ ...e, title: e.title.trim() || t.newEntryTitle })),
      )
      setResult(await savePdf(doc))
      setState('done')
    } catch {
      setError(t.saveError)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busySaving} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `signets-${baseName(fileMeta.name)}.pdf`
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
          label={fileMeta ? t.dropLabelReplace : t.dropLabelInitial}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="min-w-0 truncate text-sm font-medium text-ink-900">{fileMeta.name}</p>
              <p className="text-xs text-ink-500">
                {t.fileLine(formatBytes(fileMeta.size, lang), pageCount, t.pageWord(pageCount))}
                {entries.length > 0 && ` — ${t.countLine(entries.length)}`}
              </p>
            </div>

            {entries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-ink-900/15 bg-vellum-100/50 px-6 py-8 text-center">
                <p className="text-sm font-semibold text-ink-900">{t.emptyTitle}</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">{t.emptyText}</p>
              </div>
            ) : (
              <ul className="flex max-h-[440px] flex-col gap-2 overflow-y-auto rounded-xl p-1">
                {entries.map((entree, index) => (
                  <li
                    key={index}
                    className="flex flex-wrap items-center gap-2 rounded-xl border border-ink-900/10 bg-vellum-100/40 p-2"
                    style={{ marginLeft: entree.level * INDENT_PX }}
                  >
                    <TextField
                      value={entree.title}
                      onChange={(e) => modifier(index, { title: e.target.value })}
                      placeholder={t.titlePlaceholder}
                      aria-label={t.titleLabel(index + 1)}
                      className="min-w-40 flex-1"
                    />
                    <NumberField
                      value={entree.pageIndex + 1}
                      min={1}
                      max={pageCount}
                      aria-label={t.pageFieldLabel(index + 1)}
                      onChange={(e) => {
                        const page = parseInt(e.target.value, 10)
                        if (Number.isNaN(page)) return
                        modifier(index, {
                          pageIndex: Math.min(Math.max(1, page), pageCount) - 1,
                        })
                      }}
                      className="w-20"
                    />
                    <div className="flex items-center gap-1">
                      <IconButton
                        label={t.outdentLabel}
                        onClick={() => modifier(index, { level: entree.level - 1 })}
                        disabled={entree.level === 0}
                      >
                        <ChevronLeft className="size-4" />
                      </IconButton>
                      <IconButton
                        label={t.indentLabel}
                        onClick={() => modifier(index, { level: entree.level + 1 })}
                        disabled={entree.level >= niveauMax(entries, index)}
                      >
                        <ChevronRight className="size-4" />
                      </IconButton>
                      <IconButton
                        label={t.upLabel}
                        onClick={() => deplacer(index, -1)}
                        disabled={index === 0}
                      >
                        <ArrowUp className="size-4" />
                      </IconButton>
                      <IconButton
                        label={t.downLabel}
                        onClick={() => deplacer(index, 1)}
                        disabled={index === entries.length - 1}
                      >
                        <ArrowDown className="size-4" />
                      </IconButton>
                      <IconButton label={t.deleteLabel} onClick={() => supprimer(index)}>
                        <Trash2 className="size-4" />
                      </IconButton>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="ghost" onClick={ajouter}>
                <Plus className="size-4" />
                {t.addLabel}
              </Button>
              <Button onClick={enregistrer} disabled={!bytes}>
                <Save className="size-4" />
                {t.saveLabel}
              </Button>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  )
}
