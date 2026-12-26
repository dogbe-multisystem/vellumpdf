import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Download, Paperclip, Plus, Save, Trash2, Undo2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, formatBytes, loadPdf, readFileBytes } from '../../lib/pdf'
import {
  appliquerPiecesJointes,
  devinerMimeType,
  listAttachments,
  zipAttachments,
} from '../../lib/attachments'
import type { AttachmentInfo } from '../../lib/attachments'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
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

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('pieces-jointes')!

interface Copy {
  dropLabelInitial: string
  dropLabelReplace: string
  dropHint: string
  fileLine: (taille: string) => string
  listTitle: (n: number) => string
  emptyList: string
  removeAria: (name: string) => string
  undoAria: (name: string) => string
  extractAria: (name: string) => string
  extractAllButton: (n: number) => string
  addTitle: string
  addLabel: string
  addHint: string
  stagedTitle: (n: number) => string
  removeStagedAria: (name: string) => string
  saveButton: string
  busyLoading: string
  busySaving: string
  openError: string
  encryptedError: string
  saveError: string
  mimeUnknown: string
  markedForRemoval: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabelInitial: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    fileLine: (taille) => taille,
    listTitle: (n) => (n > 1 ? `${n} pièces jointes` : `${n} pièce jointe`),
    emptyList: 'Ce document ne contient aucune pièce jointe.',
    removeAria: (name) => `Retirer ${name}`,
    undoAria: (name) => `Annuler le retrait de ${name}`,
    extractAria: (name) => `Extraire ${name}`,
    extractAllButton: (n) => `Extraire les ${n} fichiers (ZIP)`,
    addTitle: 'Ajouter des fichiers',
    addLabel: 'Déposez des fichiers à joindre',
    addHint: 'Tous types de fichiers acceptés',
    stagedTitle: (n) => (n > 1 ? `${n} fichiers à ajouter` : `${n} fichier à ajouter`),
    removeStagedAria: (name) => `Ne plus ajouter ${name}`,
    saveButton: 'Enregistrer les modifications',
    busyLoading: 'Lecture des pièces jointes…',
    busySaving: 'Application des modifications…',
    openError: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    encryptedError: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    saveError: 'Impossible d’enregistrer les modifications. Réessayez.',
    mimeUnknown: 'type inconnu',
    markedForRemoval: 'sera retiré',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihr PDF hier ab',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    fileLine: (taille) => taille,
    listTitle: (n) => `${n} Anhänge`,
    emptyList: 'Dieses Dokument enthält keine Anhänge.',
    removeAria: (name) => `${name} entfernen`,
    undoAria: (name) => `Entfernen von ${name} rückgängig machen`,
    extractAria: (name) => `${name} extrahieren`,
    extractAllButton: (n) => `${n} Dateien extrahieren (ZIP)`,
    addTitle: 'Dateien hinzufügen',
    addLabel: 'Anzuhängende Dateien hier ablegen',
    addHint: 'Alle Dateitypen akzeptiert',
    stagedTitle: (n) => `${n} Dateien zum Hinzufügen`,
    removeStagedAria: (name) => `${name} nicht mehr hinzufügen`,
    saveButton: 'Änderungen speichern',
    busyLoading: 'Anhänge werden gelesen…',
    busySaving: 'Änderungen werden angewendet…',
    openError: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    encryptedError: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    saveError: 'Die Änderungen können nicht gespeichert werden. Versuchen Sie es erneut.',
    mimeUnknown: 'Typ unbekannt',
    markedForRemoval: 'wird entfernt',
  },
  it: {
    dropLabelInitial: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    fileLine: (taille) => taille,
    listTitle: (n) => (n > 1 ? `${n} allegati` : `${n} allegato`),
    emptyList: 'Questo documento non contiene alcun allegato.',
    removeAria: (name) => `Rimuovi ${name}`,
    undoAria: (name) => `Annulla la rimozione di ${name}`,
    extractAria: (name) => `Estrai ${name}`,
    extractAllButton: (n) => `Estrai i ${n} file (ZIP)`,
    addTitle: 'Aggiungi file',
    addLabel: 'Depositi qui i file da allegare',
    addHint: 'Tutti i tipi di file sono accettati',
    stagedTitle: (n) => (n > 1 ? `${n} file da aggiungere` : `${n} file da aggiungere`),
    removeStagedAria: (name) => `Non aggiungere più ${name}`,
    saveButton: 'Salva le modifiche',
    busyLoading: 'Lettura degli allegati in corso…',
    busySaving: 'Applicazione delle modifiche in corso…',
    openError: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    encryptedError: 'Questo PDF è protetto da password e non può essere aperto.',
    saveError: 'Impossibile salvare le modifiche. Riprovi.',
    mimeUnknown: 'tipo sconosciuto',
    markedForRemoval: 'sarà rimosso',
  },
  en: {
    dropLabelInitial: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    fileLine: (taille) => taille,
    listTitle: (n) => (n > 1 ? `${n} attachments` : `${n} attachment`),
    emptyList: 'This document has no attachments.',
    removeAria: (name) => `Remove ${name}`,
    undoAria: (name) => `Undo removal of ${name}`,
    extractAria: (name) => `Extract ${name}`,
    extractAllButton: (n) => `Extract all ${n} files (ZIP)`,
    addTitle: 'Add files',
    addLabel: 'Drop files to attach',
    addHint: 'Any file type accepted',
    stagedTitle: (n) => (n > 1 ? `${n} files to add` : `${n} file to add`),
    removeStagedAria: (name) => `Don’t add ${name} anymore`,
    saveButton: 'Save changes',
    busyLoading: 'Reading attachments…',
    busySaving: 'Applying changes…',
    openError: 'This file cannot be opened. Check that it is a valid PDF.',
    encryptedError: 'This PDF is password-protected and cannot be opened.',
    saveError: 'The changes cannot be saved. Try again.',
    mimeUnknown: 'unknown type',
    markedForRemoval: 'will be removed',
  },
  es: {
    dropLabelInitial: 'Suelte aquí su PDF',
    dropLabelReplace: 'Sustituir el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    fileLine: (taille) => taille,
    listTitle: (n) => (n !== 1 ? `${n} archivos adjuntos` : `${n} archivo adjunto`),
    emptyList: 'Este documento no contiene ningún archivo adjunto.',
    removeAria: (name) => `Quitar ${name}`,
    undoAria: (name) => `Deshacer la eliminación de ${name}`,
    extractAria: (name) => `Extraer ${name}`,
    extractAllButton: (n) => `Extraer los ${n} archivos (ZIP)`,
    addTitle: 'Añadir archivos',
    addLabel: 'Suelte aquí los archivos a adjuntar',
    addHint: 'Se acepta cualquier tipo de archivo',
    stagedTitle: (n) => (n !== 1 ? `${n} archivos por añadir` : `${n} archivo por añadir`),
    removeStagedAria: (name) => `Ya no añadir ${name}`,
    saveButton: 'Guardar los cambios',
    busyLoading: 'Leyendo los archivos adjuntos…',
    busySaving: 'Aplicando los cambios…',
    openError: 'No se puede abrir este archivo. Compruebe que se trata de un PDF válido.',
    encryptedError: 'Este PDF está protegido con contraseña y no puede abrirse.',
    saveError: 'No se pueden guardar los cambios. Vuelva a intentarlo.',
    mimeUnknown: 'tipo desconocido',
    markedForRemoval: 'se quitará',
  },
  pt: {
    dropLabelInitial: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    fileLine: (taille) => taille,
    listTitle: (n) => (n !== 1 ? `${n} arquivos anexados` : `${n} arquivo anexado`),
    emptyList: 'Este documento não contém nenhum arquivo anexado.',
    removeAria: (name) => `Remover ${name}`,
    undoAria: (name) => `Desfazer a remoção de ${name}`,
    extractAria: (name) => `Extrair ${name}`,
    extractAllButton: (n) => `Extrair os ${n} arquivos (ZIP)`,
    addTitle: 'Adicionar arquivos',
    addLabel: 'Solte aqui os arquivos a anexar',
    addHint: 'Qualquer tipo de arquivo é aceito',
    stagedTitle: (n) => (n !== 1 ? `${n} arquivos a adicionar` : `${n} arquivo a adicionar`),
    removeStagedAria: (name) => `Não adicionar mais ${name}`,
    saveButton: 'Salvar as alterações',
    busyLoading: 'Lendo os anexos…',
    busySaving: 'Aplicando as alterações…',
    openError: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    encryptedError: 'Este PDF está protegido por senha e não pode ser aberto.',
    saveError: 'Não foi possível salvar as alterações. Tente novamente.',
    mimeUnknown: 'tipo desconhecido',
    markedForRemoval: 'será removido',
  },
  hi: {
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    fileLine: (taille) => taille,
    listTitle: (n) => (n === 1 ? '1 संलग्न फ़ाइल' : `${n} संलग्न फ़ाइलें`),
    emptyList: 'इस दस्तावेज़ में कोई संलग्न फ़ाइल नहीं है।',
    removeAria: (name) => `${name} हटाएँ`,
    undoAria: (name) => `${name} को हटाना रद्द करें`,
    extractAria: (name) => `${name} निकालें`,
    extractAllButton: (n) => `सभी ${n} फ़ाइलें निकालें (ZIP)`,
    addTitle: 'फ़ाइलें जोड़ें',
    addLabel: 'जोड़ने के लिए फ़ाइलें छोड़ें',
    addHint: 'हर प्रकार की फ़ाइल स्वीकार है',
    stagedTitle: (n) => (n === 1 ? '1 फ़ाइल जोड़ी जानी है' : `${n} फ़ाइलें जोड़ी जानी हैं`),
    removeStagedAria: (name) => `${name} को अब न जोड़ें`,
    saveButton: 'बदलाव सहेजें',
    busyLoading: 'संलग्न फ़ाइलें पढ़ी जा रही हैं…',
    busySaving: 'बदलाव लागू हो रहे हैं…',
    openError: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    encryptedError: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    saveError: 'बदलाव सहेजे नहीं जा सके। फिर से कोशिश करें।',
    mimeUnknown: 'अज्ञात प्रकार',
    markedForRemoval: 'हटाई जाएगी',
  },
  ar: {
    dropLabelInitial: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    fileLine: (taille) => taille,
    listTitle: (n) => formaAr(n, 'مرفق واحد', 'مرفقان', 'مرفقات', 'مرفقًا'),
    emptyList: 'لا يحتوي هذا المستند على أي مرفق.',
    removeAria: (name) => `إزالة ${name}`,
    undoAria: (name) => `التراجع عن إزالة ${name}`,
    extractAria: (name) => `استخراج ${name}`,
    extractAllButton: (n) => `استخراج كل الملفات (${n}) في ملف ZIP`,
    addTitle: 'إضافة ملفات',
    addLabel: 'أفلت الملفات المراد إرفاقها',
    addHint: 'جميع أنواع الملفات مقبولة',
    stagedTitle: (n) => `${formaAr(n, 'ملف واحد', 'ملفان', 'ملفات', 'ملفًا')} للإضافة`,
    removeStagedAria: (name) => `عدم إضافة ${name}`,
    saveButton: 'حفظ التعديلات',
    busyLoading: 'جارٍ قراءة المرفقات…',
    busySaving: 'جارٍ تطبيق التعديلات…',
    openError: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    encryptedError: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    saveError: 'تعذّر حفظ التعديلات. أعد المحاولة.',
    mimeUnknown: 'نوع غير معروف',
    markedForRemoval: 'سيُزال',
  },
  th: {
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    fileLine: (taille) => taille,
    listTitle: (n) => `ไฟล์แนบ ${n} รายการ`,
    emptyList: 'เอกสารนี้ไม่มีไฟล์แนบ',
    removeAria: (name) => `นำ ${name} ออก`,
    undoAria: (name) => `ยกเลิกการนำ ${name} ออก`,
    extractAria: (name) => `ดึง ${name}`,
    extractAllButton: (n) => `ดึงทั้ง ${n} ไฟล์ (ZIP)`,
    addTitle: 'เพิ่มไฟล์',
    addLabel: 'วางไฟล์ที่ต้องการแนบ',
    addHint: 'รับไฟล์ทุกประเภท',
    stagedTitle: (n) => `ไฟล์ที่จะเพิ่ม ${n} ไฟล์`,
    removeStagedAria: (name) => `ไม่เพิ่ม ${name} อีก`,
    saveButton: 'บันทึกการเปลี่ยนแปลง',
    busyLoading: 'กำลังอ่านไฟล์แนบ…',
    busySaving: 'กำลังใช้การเปลี่ยนแปลง…',
    openError: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    encryptedError: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    saveError: 'บันทึกการเปลี่ยนแปลงไม่ได้ โปรดลองอีกครั้ง',
    mimeUnknown: 'ไม่ทราบประเภท',
    markedForRemoval: 'จะถูกนำออก',
  },
  ja: {
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    fileLine: (taille) => taille,
    listTitle: (n) => `${n}個の添付ファイル`,
    emptyList: 'このドキュメントには添付ファイルがありません。',
    removeAria: (name) => `${name}を削除`,
    undoAria: (name) => `${name}の削除を取り消す`,
    extractAria: (name) => `${name}を抽出`,
    extractAllButton: (n) => `${n}個のファイルをすべて抽出（ZIP）`,
    addTitle: 'ファイルを追加',
    addLabel: '添付するファイルをここにドロップ',
    addHint: 'どの種類のファイルでも添付できます',
    stagedTitle: (n) => `追加するファイル：${n}個`,
    removeStagedAria: (name) => `${name}を追加しない`,
    saveButton: '変更を保存',
    busyLoading: '添付ファイルを読み取っています…',
    busySaving: '変更を適用しています…',
    openError: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    encryptedError: 'このPDFはパスワードで保護されているため、開けません。',
    saveError: '変更を保存できませんでした。もう一度お試しください。',
    mimeUnknown: '種類不明',
    markedForRemoval: '削除予定',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    fileLine: (taille) => taille,
    listTitle: (n) => `Вкладених файлів: ${n}`,
    emptyList: 'Цей документ не містить жодного вкладеного файлу.',
    removeAria: (name) => `Видалити ${name}`,
    undoAria: (name) => `Скасувати видалення ${name}`,
    extractAria: (name) => `Витягти ${name}`,
    extractAllButton: (n) => `Витягти всі файли (${n}) у ZIP`,
    addTitle: 'Додати файли',
    addLabel: 'Перетягніть сюди файли для вкладення',
    addHint: 'Приймається будь-який тип файлу',
    stagedTitle: (n) => `Файлів для додавання: ${n}`,
    removeStagedAria: (name) => `Більше не додавати ${name}`,
    saveButton: 'Зберегти зміни',
    busyLoading: 'Читання вкладень…',
    busySaving: 'Застосування змін…',
    openError: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    encryptedError: 'Цей PDF захищено паролем, і його не можна відкрити.',
    saveError: 'Не вдалося зберегти зміни. Спробуйте ще раз.',
    mimeUnknown: 'невідомий тип',
    markedForRemoval: 'буде видалено',
  },
  ko: {
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    fileLine: (taille) => taille,
    listTitle: (n) => `첨부 파일 ${n}개`,
    emptyList: '이 문서에는 첨부된 파일이 없습니다.',
    removeAria: (name) => `${name} 제거`,
    undoAria: (name) => `${name} 제거 취소`,
    extractAria: (name) => `${name} 추출`,
    extractAllButton: (n) => `파일 ${n}개 모두 추출(ZIP)`,
    addTitle: '파일 추가',
    addLabel: '첨부할 파일을 여기에 놓으세요',
    addHint: '모든 형식의 파일을 사용할 수 있습니다',
    stagedTitle: (n) => `추가할 파일 ${n}개`,
    removeStagedAria: (name) => `${name} 추가하지 않기`,
    saveButton: '변경 사항 저장',
    busyLoading: '첨부 파일을 읽는 중…',
    busySaving: '변경 사항을 적용하는 중…',
    openError: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    encryptedError: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    saveError: '변경 사항을 저장할 수 없습니다. 다시 시도해 주세요.',
    mimeUnknown: '알 수 없는 형식',
    markedForRemoval: '제거 예정',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    fileLine: (taille) => taille,
    listTitle: (n) => `${n} ${formaRu(n, 'вложение', 'вложения', 'вложений')}`,
    emptyList: 'В этом документе нет вложений.',
    removeAria: (name) => `Убрать ${name}`,
    undoAria: (name) => `Отменить удаление ${name}`,
    extractAria: (name) => `Извлечь ${name}`,
    extractAllButton: (n) => `Извлечь все файлы: ${n} (ZIP)`,
    addTitle: 'Добавить файлы',
    addLabel: 'Перетащите файлы для вложения',
    addHint: 'Принимаются файлы любых типов',
    stagedTitle: (n) => `Файлов для добавления: ${n}`,
    removeStagedAria: (name) => `Больше не добавлять ${name}`,
    saveButton: 'Сохранить изменения',
    busyLoading: 'Чтение вложений…',
    busySaving: 'Применение изменений…',
    openError: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    encryptedError: 'Этот PDF защищён паролем и не может быть открыт.',
    saveError: 'Не удалось сохранить изменения. Повторите попытку.',
    mimeUnknown: 'неизвестный тип',
    markedForRemoval: 'будет удалено',
  },
  zh: {
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    fileLine: (taille) => taille,
    listTitle: (n) => `${n} 个附件`,
    emptyList: '此文档不包含任何附件。',
    removeAria: (name) => `移除 ${name}`,
    undoAria: (name) => `撤销移除 ${name}`,
    extractAria: (name) => `提取 ${name}`,
    extractAllButton: (n) => `提取全部 ${n} 个文件（ZIP）`,
    addTitle: '添加文件',
    addLabel: '请放入要附加的文件',
    addHint: '接受所有类型的文件',
    stagedTitle: (n) => `${n} 个待添加的文件`,
    removeStagedAria: (name) => `不再添加 ${name}`,
    saveButton: '保存修改',
    busyLoading: '正在读取附件…',
    busySaving: '正在应用修改…',
    openError: '无法打开此文件。请确认它是有效的 PDF。',
    encryptedError: '此 PDF 受密码保护，无法打开。',
    saveError: '无法保存修改。请重试。',
    mimeUnknown: '未知类型',
    markedForRemoval: '将被移除',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    fileLine: (taille) => taille,
    listTitle: (n) => (n === 1 ? `${n} załączony plik` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} załączone pliki` : `${n} załączonych plików`),
    emptyList: 'Ten dokument nie zawiera żadnego załączonego pliku.',
    removeAria: (name) => `Usuń ${name}`,
    undoAria: (name) => `Cofnij usunięcie ${name}`,
    extractAria: (name) => `Wyodrębnij ${name}`,
    extractAllButton: (n) => `Wyodrębnij ${n} ${n === 1 ? 'plik' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki' : 'plików'} (ZIP)`,
    addTitle: 'Dodaj pliki',
    addLabel: 'Upuść tutaj pliki do załączenia',
    addHint: 'Akceptowany jest dowolny typ pliku',
    stagedTitle: (n) => (n === 1 ? `${n} plik do dodania` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} pliki do dodania` : `${n} plików do dodania`),
    removeStagedAria: (name) => `Nie dodawaj już ${name}`,
    saveButton: 'Zapisz zmiany',
    busyLoading: 'Odczytywanie załączników…',
    busySaving: 'Zapisywanie zmian…',
    openError: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    encryptedError: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    saveError: 'Nie udało się zapisać zmian. Spróbuj ponownie.',
    mimeUnknown: 'nieznany typ',
    markedForRemoval: 'zostanie usunięty',
  },
  tr: {
    dropLabelInitial: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    fileLine: (taille) => taille,
    listTitle: (n) => `${n} ek dosya`,
    emptyList: 'Bu belgede hiçbir ek dosya bulunmuyor.',
    removeAria: (name) => `${name} dosyasını kaldır`,
    undoAria: (name) => `${name} kaldırmasını geri al`,
    extractAria: (name) => `${name} dosyasını çıkar`,
    extractAllButton: (n) => `${n} dosyayı çıkar (ZIP)`,
    addTitle: 'Dosya ekle',
    addLabel: 'Eklenecek dosyaları buraya bırakın',
    addHint: 'Her türlü dosya kabul edilir',
    stagedTitle: (n) => `${n} eklenecek dosya`,
    removeStagedAria: (name) => `${name} dosyasını artık ekleme`,
    saveButton: 'Değişiklikleri kaydet',
    busyLoading: 'Ekler okunuyor…',
    busySaving: 'Değişiklikler uygulanıyor…',
    openError: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    encryptedError: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    saveError: 'Değişiklikler kaydedilemedi. Lütfen tekrar deneyin.',
    mimeUnknown: 'bilinmeyen tür',
    markedForRemoval: 'kaldırılacak',
  },
  id: {
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    fileLine: (taille) => taille,
    listTitle: (n) => `${n} berkas dilampirkan`,
    emptyList: 'Dokumen ini tidak berisi berkas lampiran apa pun.',
    removeAria: (name) => `Hapus ${name}`,
    undoAria: (name) => `Batalkan penghapusan ${name}`,
    extractAria: (name) => `Ekstrak ${name}`,
    extractAllButton: (n) => `Ekstrak ${n} berkas (ZIP)`,
    addTitle: 'Tambahkan berkas',
    addLabel: 'Letakkan berkas yang ingin dilampirkan di sini',
    addHint: 'Semua jenis berkas diterima',
    stagedTitle: (n) => `${n} berkas akan ditambahkan`,
    removeStagedAria: (name) => `Jangan tambahkan ${name}`,
    saveButton: 'Simpan perubahan',
    busyLoading: 'Membaca lampiran…',
    busySaving: 'Menerapkan perubahan…',
    openError: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    encryptedError: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    saveError: 'Perubahan tidak dapat disimpan. Coba lagi.',
    mimeUnknown: 'tipe tidak diketahui',
    markedForRemoval: 'akan dihapus',
  },
  nl: {
    dropLabelInitial: 'Sleep uw PDF hierheen',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    fileLine: (taille) => taille,
    listTitle: (n) => (n !== 1 ? `${n} bijlagen` : `${n} bijlage`),
    emptyList: 'Dit document bevat geen enkele bijlage.',
    removeAria: (name) => `${name} verwijderen`,
    undoAria: (name) => `Verwijdering van ${name} ongedaan maken`,
    extractAria: (name) => `${name} extraheren`,
    extractAllButton: (n) => `Alle ${n} bestanden extraheren (ZIP)`,
    addTitle: 'Bestanden toevoegen',
    addLabel: 'Sleep hier de toe te voegen bestanden',
    addHint: 'Elk bestandstype wordt geaccepteerd',
    stagedTitle: (n) => (n !== 1 ? `${n} bestanden om toe te voegen` : `${n} bestand om toe te voegen`),
    removeStagedAria: (name) => `${name} niet meer toevoegen`,
    saveButton: 'Wijzigingen opslaan',
    busyLoading: 'Bijlagen worden gelezen…',
    busySaving: 'Wijzigingen worden toegepast…',
    openError: 'Dit bestand kan niet worden geopend. Controleer of het om een geldig PDF-bestand gaat.',
    encryptedError: 'Dit PDF-bestand is beveiligd met een wachtwoord en kan niet worden geopend.',
    saveError: 'De wijzigingen kunnen niet worden opgeslagen. Probeer het opnieuw.',
    mimeUnknown: 'onbekend type',
    markedForRemoval: 'wordt verwijderd',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    fileLine: (taille) => taille,
    listTitle: (n) => `${n} tệp đính kèm`,
    emptyList: 'Tài liệu này không có tệp đính kèm nào.',
    removeAria: (name) => `Gỡ ${name}`,
    undoAria: (name) => `Hoàn tác việc gỡ ${name}`,
    extractAria: (name) => `Trích xuất ${name}`,
    extractAllButton: (n) => `Trích xuất cả ${n} tệp (ZIP)`,
    addTitle: 'Thêm tệp',
    addLabel: 'Thả tệp cần đính kèm vào đây',
    addHint: 'Chấp nhận mọi loại tệp',
    stagedTitle: (n) => `${n} tệp sẽ được thêm`,
    removeStagedAria: (name) => `Không thêm ${name} nữa`,
    saveButton: 'Lưu thay đổi',
    busyLoading: 'Đang đọc các tệp đính kèm…',
    busySaving: 'Đang áp dụng thay đổi…',
    openError: 'Không thể mở tệp này. Hãy kiểm tra xem đây có phải là tệp PDF hợp lệ không.',
    encryptedError: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở được.',
    saveError: 'Không thể lưu thay đổi. Hãy thử lại.',
    mimeUnknown: 'loại không xác định',
    markedForRemoval: 'sẽ bị gỡ',
  },
}

export default function AttachmentsPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [attachments, setAttachments] = useState<AttachmentInfo[]>([])
  const [aRetirer, setARetirer] = useState<Set<string>>(new Set())
  const [aAjouter, setAAjouter] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Uint8Array | null>(null)

  const handleFile = async (file: File) => {
    setError('')
    setLoading(true)
    try {
      const raw = await readFileBytes(file)
      await loadPdf(raw) // valide le fichier (et détecte le chiffrement) avant tout.
      const liste = await listAttachments(raw)

      setBytes(raw)
      setFileMeta({ name: file.name, size: file.size })
      setAttachments(liste)
      setARetirer(new Set())
      setAAjouter([])
      setResult(null)
      setState('ready')
    } catch (e) {
      setError(e instanceof Error && /encrypted/i.test(e.message) ? t.encryptedError : t.openError)
      setState('idle')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setBytes(null)
    setFileMeta(null)
    setAttachments([])
    setARetirer(new Set())
    setAAjouter([])
    setResult(null)
    setError('')
    setState('idle')
  }

  const basculerRetrait = (name: string) => {
    setARetirer((courant) => {
      const suivant = new Set(courant)
      if (suivant.has(name)) suivant.delete(name)
      else suivant.add(name)
      return suivant
    })
  }

  const extraireUn = (piece: AttachmentInfo) => {
    downloadBlob(piece.bytes.slice(), piece.name, piece.mime || 'application/octet-stream')
  }

  const extraireTout = async () => {
    const zip = await zipAttachments(attachments)
    downloadBlob(zip, `pieces-jointes-${baseName(fileMeta?.name ?? 'document')}.zip`, 'application/zip')
  }

  const ajouterFichiers = (files: File[]) => {
    setAAjouter((courant) => [...courant, ...files])
  }

  const retirerFichierAjoute = (index: number) => {
    setAAjouter((courant) => courant.filter((_, i) => i !== index))
  }

  const enregistrer = async () => {
    if (!bytes) return
    setState('working')
    setError('')
    try {
      const ajouts = await Promise.all(
        aAjouter.map(async (f) => ({
          name: f.name,
          data: await readFileBytes(f),
          mimeType: f.type || devinerMimeType(f.name),
        })),
      )
      const sortie = await appliquerPiecesJointes(bytes, aRetirer, ajouts)
      setResult(sortie)
      setState('done')
    } catch {
      setError(t.saveError)
      setState('ready')
    }
  }

  const aDesChangements = aRetirer.size > 0 || aAjouter.length > 0

  if (state === 'working' || loading) {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={loading ? t.busyLoading : t.busySaving} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `${baseName(fileMeta.name)}-pieces-jointes.pdf`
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
              <p className="text-xs text-ink-500">{t.fileLine(formatBytes(fileMeta.size, lang))}</p>
            </div>

            {attachments.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-ink-900/15 bg-vellum-100/50 px-6 py-8 text-center">
                <Paperclip className="mx-auto mb-2 size-5 text-ink-400" />
                <p className="text-sm text-ink-500">{t.emptyList}</p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink-900">{t.listTitle(attachments.length)}</p>
                  <Button variant="ghost" onClick={extraireTout}>
                    <Download className="size-4" />
                    {t.extractAllButton(attachments.length)}
                  </Button>
                </div>
                <ul className="flex flex-col gap-2">
                  {attachments.map((piece) => {
                    const marquee = aRetirer.has(piece.name)
                    return (
                      <li
                        key={piece.name}
                        className={`flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3 ${
                          marquee
                            ? 'border-red-800/20 bg-red-50'
                            : 'border-ink-900/10 bg-vellum-100/40'
                        }`}
                      >
                        <Paperclip className="size-4 shrink-0 text-gold-500" />
                        <div className="min-w-0 flex-1">
                          <p
                            className={`truncate text-sm font-medium ${marquee ? 'text-red-900 line-through' : 'text-ink-900'}`}
                          >
                            {piece.name}
                          </p>
                          <p className="text-xs text-ink-500">
                            {formatBytes(piece.size, lang)} · {piece.mime || t.mimeUnknown}
                            {piece.description && ` · ${piece.description}`}
                            {marquee && ` · ${t.markedForRemoval}`}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {!marquee && (
                            <button
                              type="button"
                              aria-label={t.extractAria(piece.name)}
                              title={t.extractAria(piece.name)}
                              onClick={() => extraireUn(piece)}
                              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink-900/10 bg-white text-ink-500 transition hover:border-ink-900/30 hover:text-ink-900"
                            >
                              <Download className="size-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            aria-label={marquee ? t.undoAria(piece.name) : t.removeAria(piece.name)}
                            title={marquee ? t.undoAria(piece.name) : t.removeAria(piece.name)}
                            onClick={() => basculerRetrait(piece.name)}
                            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink-900/10 bg-white text-ink-500 transition hover:border-ink-900/30 hover:text-ink-900"
                          >
                            {marquee ? <Undo2 className="size-4" /> : <Trash2 className="size-4" />}
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </>
            )}

            <div className="flex flex-col gap-3 border-t border-ink-900/8 pt-4">
              <p className="text-sm font-semibold text-ink-900">{t.addTitle}</p>
              <FileDropzone accept="*" multiple onFiles={ajouterFichiers} label={t.addLabel} hint={t.addHint} compact />
              {aAjouter.length > 0 && (
                <>
                  <p className="text-xs font-medium text-ink-700">{t.stagedTitle(aAjouter.length)}</p>
                  <ul className="flex flex-col gap-2">
                    {aAjouter.map((f, index) => (
                      <li
                        key={`${f.name}-${index}`}
                        className="flex items-center gap-3 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-2.5"
                      >
                        <Plus className="size-4 shrink-0 text-gold-700" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-ink-900">{f.name}</p>
                          <p className="text-xs text-ink-500">{formatBytes(f.size, lang)}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={t.removeStagedAria(f.name)}
                          title={t.removeStagedAria(f.name)}
                          onClick={() => retirerFichierAjoute(index)}
                          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink-900/10 bg-white text-ink-500 transition hover:border-ink-900/30 hover:text-ink-900"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {aDesChangements && (
              <Button onClick={enregistrer} className="bouton-final self-center">
                <Save className="size-4" />
                {t.saveButton}
              </Button>
            )}
          </>
        )}
      </div>
    </ToolShell>
  )
}
