import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowDown, ArrowUp, FileText, Stamp, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  formatBytes,
  loadPdf,
  readFileBytes,
  savePdf,
} from '../../lib/pdf'
import { chargerJszip, chargerPdfLib } from '../../lib/bibliotheques'
import { estWinAnsi, messageCaracteresRemplaces, preparerMultiScript, type MoteurMultiScript } from '../../lib/filigrane'
import { messageTelechargementPolice, useBesoinsPolicesTexte } from '../../lib/annonce-polices'
import { AnnoncePolices } from '../../components/AnnoncePolices'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  NumberField,
  OptionRow,
  ResultPanel,
  SelectField,
  TextField,
} from '../../components/tool-ui'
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

const tool = getTool('numerotation-bates')!

type Position = 'bas-centre' | 'bas-droite' | 'bas-gauche' | 'haut-centre'

const MARGIN = 28

interface Item {
  id: number
  file: File
  pageCount: number
}

let nextId = 1

type Result =
  | { kind: 'pdf'; data: Uint8Array; filename: string }
  | { kind: 'zip'; blob: Blob; filename: string; count: number }

interface Copy {
  positionOptions: { value: Position; label: string }[]
  dropLabelEmpty: string
  dropLabelMore: string
  moveUpAria: string
  moveDownAria: string
  removeAria: string
  fileMeta: (size: string, pageCount: number) => string
  prefixField: string
  prefixHint: string
  suffixField: string
  startField: string
  digitsField: string
  digitsHint: (example: string) => string
  positionField: string
  sizeField: string
  previewTitle: string
  previewLine: (name: string, first: string, last: string) => string
  applyButton: string
  busyMessage: string
  errorEncrypted: string
  errorGeneric: string
  documentsCreated: (n: number) => string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    positionOptions: [
      { value: 'bas-droite', label: 'Bas droite' },
      { value: 'bas-centre', label: 'Bas centré' },
      { value: 'bas-gauche', label: 'Bas gauche' },
      { value: 'haut-centre', label: 'Haut centré' },
    ],
    dropLabelEmpty: 'Déposez vos pièces (PDF) ici',
    dropLabelMore: 'Ajouter d’autres PDF',
    moveUpAria: 'Monter',
    moveDownAria: 'Descendre',
    removeAria: 'Retirer',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    prefixField: 'Préfixe',
    prefixHint: 'Identifie le lot, ex. « ABC- » ou « PIECE-N-» ',
    suffixField: 'Suffixe',
    startField: 'Numéro de départ',
    digitsField: 'Nombre de chiffres',
    digitsHint: (example) => `Exemple avec ces réglages : ${example}`,
    positionField: 'Position du tampon',
    sizeField: 'Taille du texte',
    previewTitle: 'Aperçu de la numérotation',
    previewLine: (name, first, last) => `${name} : ${first} → ${last}`,
    applyButton: 'Appliquer la numérotation Bates',
    busyMessage: 'Numérotation de vos pièces…',
    errorEncrypted: 'Un des fichiers est protégé par mot de passe et ne peut pas être numéroté.',
    errorGeneric: 'Impossible de numéroter ces PDF. Vérifiez qu’il s’agit bien de fichiers PDF valides.',
    documentsCreated: (n) => `${n} document${n > 1 ? 's' : ''} numéroté${n > 1 ? 's' : ''}`,
  },
  de: {
    positionOptions: [
      { value: 'bas-droite', label: 'Unten rechts' },
      { value: 'bas-centre', label: 'Unten mittig' },
      { value: 'bas-gauche', label: 'Unten links' },
      { value: 'haut-centre', label: 'Oben mittig' },
    ],
    dropLabelEmpty: 'Legen Sie Ihre Unterlagen (PDF) hier ab',
    dropLabelMore: 'Weitere PDF hinzufügen',
    moveUpAria: 'Nach oben verschieben',
    moveDownAria: 'Nach unten verschieben',
    removeAria: 'Entfernen',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} Seite${pageCount > 1 ? 'n' : ''}`,
    prefixField: 'Präfix',
    prefixHint: 'Kennzeichnet die Aktenreihe, z. B. «ABC-» oder «BEILAGE-Nr-»',
    suffixField: 'Suffix',
    startField: 'Startnummer',
    digitsField: 'Anzahl Stellen',
    digitsHint: (example) => `Beispiel mit diesen Einstellungen: ${example}`,
    positionField: 'Position des Stempels',
    sizeField: 'Textgrösse',
    previewTitle: 'Vorschau der Nummerierung',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Bates-Nummerierung anwenden',
    busyMessage: 'Ihre Unterlagen werden nummeriert…',
    errorEncrypted: 'Eine der Dateien ist passwortgeschützt und kann nicht nummeriert werden.',
    errorGeneric:
      'Diese PDF können nicht nummeriert werden. Prüfen Sie, ob es sich tatsächlich um gültige PDF-Dateien handelt.',
    documentsCreated: (n) => `${n} Dokument${n > 1 ? 'e' : ''} nummeriert`,
  },
  it: {
    positionOptions: [
      { value: 'bas-droite', label: 'In basso a destra' },
      { value: 'bas-centre', label: 'In basso al centro' },
      { value: 'bas-gauche', label: 'In basso a sinistra' },
      { value: 'haut-centre', label: 'In alto al centro' },
    ],
    dropLabelEmpty: 'Depositi qui i Suoi atti (PDF)',
    dropLabelMore: 'Aggiungi altri PDF',
    moveUpAria: 'Sposta su',
    moveDownAria: 'Sposta giù',
    removeAria: 'Rimuovi',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagin${pageCount > 1 ? 'e' : 'a'}`,
    prefixField: 'Prefisso',
    prefixHint: 'Identifica il fascicolo, per es. «ABC-» o «DOC-N-»',
    suffixField: 'Suffisso',
    startField: 'Numero di partenza',
    digitsField: 'Numero di cifre',
    digitsHint: (example) => `Esempio con queste impostazioni: ${example}`,
    positionField: 'Posizione del timbro',
    sizeField: 'Dimensione del testo',
    previewTitle: 'Anteprima della numerazione',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Applica la numerazione Bates',
    busyMessage: 'Numerazione dei Suoi atti in corso…',
    errorEncrypted: 'Uno dei file è protetto da password e non può essere numerato.',
    errorGeneric: 'Impossibile numerare questi PDF. Verifichi che siano file PDF validi.',
    documentsCreated: (n) => `${n} document${n > 1 ? 'i' : 'o'} numerat${n > 1 ? 'i' : 'o'}`,
  },
  en: {
    positionOptions: [
      { value: 'bas-droite', label: 'Bottom right' },
      { value: 'bas-centre', label: 'Bottom center' },
      { value: 'bas-gauche', label: 'Bottom left' },
      { value: 'haut-centre', label: 'Top center' },
    ],
    dropLabelEmpty: 'Drop your exhibits (PDF) here',
    dropLabelMore: 'Add more PDFs',
    moveUpAria: 'Move up',
    moveDownAria: 'Move down',
    removeAria: 'Remove',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} page${pageCount > 1 ? 's' : ''}`,
    prefixField: 'Prefix',
    prefixHint: 'Identifies the production, e.g. “ABC-” or “EXHIBIT-N-”',
    suffixField: 'Suffix',
    startField: 'Starting number',
    digitsField: 'Number of digits',
    digitsHint: (example) => `Example with these settings: ${example}`,
    positionField: 'Stamp position',
    sizeField: 'Text size',
    previewTitle: 'Numbering preview',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Apply Bates numbering',
    busyMessage: 'Numbering your exhibits…',
    errorEncrypted: 'One of the files is password-protected and cannot be numbered.',
    errorGeneric: 'These PDFs cannot be numbered. Check that they are valid PDF files.',
    documentsCreated: (n) => `${n} document${n > 1 ? 's' : ''} numbered`,
  },
  es: {
    positionOptions: [
      { value: 'bas-droite', label: 'Abajo derecha' },
      { value: 'bas-centre', label: 'Abajo centrado' },
      { value: 'bas-gauche', label: 'Abajo izquierda' },
      { value: 'haut-centre', label: 'Arriba centrado' },
    ],
    dropLabelEmpty: 'Suelte sus documentos (PDF) aquí',
    dropLabelMore: 'Añadir más PDF',
    moveUpAria: 'Subir',
    moveDownAria: 'Bajar',
    removeAria: 'Quitar',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    prefixField: 'Prefijo',
    prefixHint: 'Identifica el lote, p. ej. «ABC-» o «DOC-N-»',
    suffixField: 'Sufijo',
    startField: 'Número inicial',
    digitsField: 'Número de dígitos',
    digitsHint: (example) => `Ejemplo con estos ajustes: ${example}`,
    positionField: 'Posición del sello',
    sizeField: 'Tamaño del texto',
    previewTitle: 'Vista previa de la numeración',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Aplicar la numeración Bates',
    busyMessage: 'Numerando sus documentos…',
    errorEncrypted: 'Uno de los archivos está protegido con contraseña y no se puede numerar.',
    errorGeneric: 'No se pueden numerar estos PDF. Compruebe que se trate de archivos PDF válidos.',
    documentsCreated: (n) => `${n} documento${n !== 1 ? 's' : ''} numerado${n !== 1 ? 's' : ''}`,
  },
  pt: {
    positionOptions: [
      { value: 'bas-droite', label: 'Embaixo à direita' },
      { value: 'bas-centre', label: 'Embaixo no centro' },
      { value: 'bas-gauche', label: 'Embaixo à esquerda' },
      { value: 'haut-centre', label: 'Em cima no centro' },
    ],
    dropLabelEmpty: 'Solte aqui os seus documentos (PDF)',
    dropLabelMore: 'Adicionar mais PDF',
    moveUpAria: 'Subir',
    moveDownAria: 'Descer',
    removeAria: 'Remover',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} página${pageCount !== 1 ? 's' : ''}`,
    prefixField: 'Prefixo',
    prefixHint: 'Identifica o lote, por ex. «ABC-» ou «DOC-N-»',
    suffixField: 'Sufixo',
    startField: 'Número inicial',
    digitsField: 'Número de dígitos',
    digitsHint: (example) => `Exemplo com estas configurações: ${example}`,
    positionField: 'Posição do carimbo',
    sizeField: 'Tamanho do texto',
    previewTitle: 'Pré-visualização da numeração',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Aplicar a numeração Bates',
    busyMessage: 'Numerando os seus documentos…',
    errorEncrypted: 'Um dos arquivos está protegido por senha e não pode ser numerado.',
    errorGeneric: 'Não foi possível numerar estes PDF. Verifique se são arquivos PDF válidos.',
    documentsCreated: (n) => `${n} ${n !== 1 ? 'documentos numerados' : 'documento numerado'}`,
  },
  hi: {
    positionOptions: [
      { value: 'bas-droite', label: 'नीचे दाएँ' },
      { value: 'bas-centre', label: 'नीचे बीच में' },
      { value: 'bas-gauche', label: 'नीचे बाएँ' },
      { value: 'haut-centre', label: 'ऊपर बीच में' },
    ],
    dropLabelEmpty: 'अपने कागज़ात (PDF) यहाँ छोड़ें',
    dropLabelMore: 'और PDF जोड़ें',
    moveUpAria: 'ऊपर करें',
    moveDownAria: 'नीचे करें',
    removeAria: 'हटाएँ',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} पृष्ठ`,
    prefixField: 'उपसर्ग',
    prefixHint: 'सेट की पहचान कराता है, जैसे “ABC-” या “PIECE-N-”',
    suffixField: 'प्रत्यय',
    startField: 'शुरुआती संख्या',
    digitsField: 'अंकों की संख्या',
    digitsHint: (example) => `इन सेटिंग के साथ उदाहरण: ${example}`,
    positionField: 'मुहर की स्थिति',
    sizeField: 'टेक्स्ट का आकार',
    previewTitle: 'नंबरिंग का प्रीव्यू',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Bates नंबरिंग लागू करें',
    busyMessage: 'आपके कागज़ात पर नंबर डाले जा रहे हैं…',
    errorEncrypted: 'एक फ़ाइल पासवर्ड से सुरक्षित है और उस पर नंबर नहीं डाले जा सकते।',
    errorGeneric: 'इन PDF पर नंबर नहीं डाले जा सके। जाँच लें कि ये सचमुच मान्य PDF फ़ाइलें हैं।',
    documentsCreated: (n) => (n === 1 ? '1 दस्तावेज़ पर नंबर डाला गया' : `${n} दस्तावेज़ों पर नंबर डाले गए`),
  },
  ar: {
    positionOptions: [
      { value: 'bas-droite', label: 'أسفل اليمين' },
      { value: 'bas-centre', label: 'أسفل الوسط' },
      { value: 'bas-gauche', label: 'أسفل اليسار' },
      { value: 'haut-centre', label: 'أعلى الوسط' },
    ],
    dropLabelEmpty: 'أفلت مستنداتك (PDF) هنا',
    dropLabelMore: 'إضافة ملفات PDF أخرى',
    moveUpAria: 'تحريك لأعلى',
    moveDownAria: 'تحريك لأسفل',
    removeAria: 'إزالة',
    fileMeta: (size, pageCount) => `${size} — ${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')}`,
    prefixField: 'البادئة',
    prefixHint: 'تحدد هوية الدفعة، مثل «ABC-» أو «PIECE-N-»',
    suffixField: 'اللاحقة',
    startField: 'رقم البداية',
    digitsField: 'عدد الأرقام',
    digitsHint: (example) => `مثال بهذه الإعدادات: ${example}`,
    positionField: 'موضع الختم',
    sizeField: 'حجم النص',
    previewTitle: 'معاينة الترقيم',
    previewLine: (name, first, last) => `${name}: ${first} ← ${last}`,
    applyButton: 'تطبيق ترقيم Bates',
    busyMessage: 'جارٍ ترقيم مستنداتك…',
    errorEncrypted: 'أحد الملفات محمي بكلمة مرور ولا يمكن ترقيمه.',
    errorGeneric: 'تعذّر ترقيم ملفات PDF هذه. تأكد من أنها ملفات PDF صالحة.',
    documentsCreated: (n) => `تم ترقيم ${formaAr(n, 'مستند واحد', 'مستندين', 'مستندات', 'مستندًا')}`,
  },
  th: {
    positionOptions: [
      { value: 'bas-droite', label: 'ขวาล่าง' },
      { value: 'bas-centre', label: 'กึ่งกลางล่าง' },
      { value: 'bas-gauche', label: 'ซ้ายล่าง' },
      { value: 'haut-centre', label: 'กึ่งกลางบน' },
    ],
    dropLabelEmpty: 'วางเอกสารหลักฐานของคุณ (PDF) ที่นี่',
    dropLabelMore: 'เพิ่ม PDF อีก',
    moveUpAria: 'เลื่อนขึ้น',
    moveDownAria: 'เลื่อนลง',
    removeAria: 'นำออก',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} หน้า`,
    prefixField: 'คำนำหน้า',
    prefixHint: 'ระบุชุดเอกสาร เช่น “ABC-” หรือ “PIECE-N-”',
    suffixField: 'คำต่อท้าย',
    startField: 'เลขเริ่มต้น',
    digitsField: 'จำนวนหลัก',
    digitsHint: (example) => `ตัวอย่างจากการตั้งค่านี้: ${example}`,
    positionField: 'ตำแหน่งของตราประทับ',
    sizeField: 'ขนาดข้อความ',
    previewTitle: 'ตัวอย่างการใส่เลข',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'ใส่เลข Bates',
    busyMessage: 'กำลังใส่เลขให้เอกสารหลักฐานของคุณ…',
    errorEncrypted: 'ไฟล์หนึ่งป้องกันด้วยรหัสผ่านและใส่เลขไม่ได้',
    errorGeneric: 'ใส่เลขให้ PDF เหล่านี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ PDF ที่ถูกต้อง',
    documentsCreated: (n) => `ใส่เลขให้ ${n} เอกสารแล้ว`,
  },
  ja: {
    positionOptions: [
      { value: 'bas-droite', label: '右下' },
      { value: 'bas-centre', label: '下中央' },
      { value: 'bas-gauche', label: '左下' },
      { value: 'haut-centre', label: '上中央' },
    ],
    dropLabelEmpty: 'ここにドキュメント（PDF）をドロップ',
    dropLabelMore: 'PDFを追加',
    moveUpAria: '上へ移動',
    moveDownAria: '下へ移動',
    removeAria: '削除',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}ページ`,
    prefixField: '接頭辞',
    prefixHint: 'バッチを識別するための文字です。例：「ABC-」や「DOC-N-」',
    suffixField: '接尾辞',
    startField: '開始番号',
    digitsField: '桁数',
    digitsHint: (example) => `この設定での例：${example}`,
    positionField: 'スタンプの位置',
    sizeField: '文字サイズ',
    previewTitle: '番号付けのプレビュー',
    previewLine: (name, first, last) => `${name}：${first} → ${last}`,
    applyButton: 'ベイツ番号を適用',
    busyMessage: 'ドキュメントに番号を付けています…',
    errorEncrypted: 'いずれかのファイルがパスワードで保護されているため、番号を付けられません。',
    errorGeneric: 'これらのPDFに番号を付けられませんでした。有効なPDFファイルかどうかご確認ください。',
    documentsCreated: (n) => `番号付きドキュメント：${n}件`,
  },
  uk: {
    positionOptions: [
      { value: 'bas-droite', label: 'Внизу праворуч' },
      { value: 'bas-centre', label: 'Внизу по центру' },
      { value: 'bas-gauche', label: 'Внизу ліворуч' },
      { value: 'haut-centre', label: 'Вгорі по центру' },
    ],
    dropLabelEmpty: 'Перетягніть сюди Ваші документи (PDF)',
    dropLabelMore: 'Додати ще PDF',
    moveUpAria: 'Вгору',
    moveDownAria: 'Вниз',
    removeAria: 'Видалити',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')}`,
    prefixField: 'Префікс',
    prefixHint: 'Позначає пакет, напр. «ABC-» або «DOC-N-»',
    suffixField: 'Суфікс',
    startField: 'Початковий номер',
    digitsField: 'Кількість цифр',
    digitsHint: (example) => `Приклад із цими налаштуваннями: ${example}`,
    positionField: 'Положення штампа',
    sizeField: 'Розмір тексту',
    previewTitle: 'Попередній перегляд нумерації',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Застосувати нумерацію Бейтса',
    busyMessage: 'Нумерація Ваших документів…',
    errorEncrypted: 'Один із файлів захищено паролем, і його не можна пронумерувати.',
    errorGeneric: 'Не вдалося пронумерувати ці PDF. Перевірте, чи це дійсні PDF-файли.',
    documentsCreated: (n) => `Пронумеровано документів: ${n}`,
  },
  ko: {
    positionOptions: [
      { value: 'bas-droite', label: '오른쪽 아래' },
      { value: 'bas-centre', label: '가운데 아래' },
      { value: 'bas-gauche', label: '왼쪽 아래' },
      { value: 'haut-centre', label: '가운데 위' },
    ],
    dropLabelEmpty: '문서(PDF)를 여기에 놓으세요',
    dropLabelMore: 'PDF 더 추가',
    moveUpAria: '위로 이동',
    moveDownAria: '아래로 이동',
    removeAria: '제거',
    fileMeta: (size, pageCount) => `${size} — ${pageCount}페이지`,
    prefixField: '접두어',
    prefixHint: '묶음을 구분하는 용도입니다. 예: 「ABC-」 또는 「DOC-N-」',
    suffixField: '접미어',
    startField: '시작 번호',
    digitsField: '자릿수',
    digitsHint: (example) => `현재 설정의 예: ${example}`,
    positionField: '스탬프 위치',
    sizeField: '텍스트 크기',
    previewTitle: '번호 매기기 미리보기',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: '베이츠 번호 적용',
    busyMessage: '문서에 번호를 매기는 중…',
    errorEncrypted: '파일 중 하나가 비밀번호로 보호되어 있어 번호를 매길 수 없습니다.',
    errorGeneric: '이 PDF에 번호를 매길 수 없습니다. 올바른 PDF 파일인지 확인해 주세요.',
    documentsCreated: (n) => `번호가 매겨진 문서 ${n}개`,
  },
  ru: {
    positionOptions: [
      { value: 'bas-droite', label: 'Внизу справа' },
      { value: 'bas-centre', label: 'Внизу по центру' },
      { value: 'bas-gauche', label: 'Внизу слева' },
      { value: 'haut-centre', label: 'Вверху по центру' },
    ],
    dropLabelEmpty: 'Перетащите сюда ваши документы (PDF)',
    dropLabelMore: 'Добавить ещё PDF',
    moveUpAria: 'Поднять',
    moveDownAria: 'Опустить',
    removeAria: 'Убрать',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')}`,
    prefixField: 'Префикс',
    prefixHint: 'Обозначает партию, напр. «ABC-» или «PIECE-N-» ',
    suffixField: 'Суффикс',
    startField: 'Начальный номер',
    digitsField: 'Число цифр',
    digitsHint: (example) => `Пример с этими настройками: ${example}`,
    positionField: 'Положение штампа',
    sizeField: 'Размер текста',
    previewTitle: 'Предварительный просмотр нумерации',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Применить нумерацию Бейтса',
    busyMessage: 'Нумерация ваших документов…',
    errorEncrypted: 'Один из файлов защищён паролем и не может быть пронумерован.',
    errorGeneric: 'Не удалось пронумеровать эти PDF. Убедитесь, что это действительно исправные файлы PDF.',
    documentsCreated: (n) => `Пронумеровано документов: ${n}`,
  },
  zh: {
    positionOptions: [
      { value: 'bas-droite', label: '右下' },
      { value: 'bas-centre', label: '底部居中' },
      { value: 'bas-gauche', label: '左下' },
      { value: 'haut-centre', label: '顶部居中' },
    ],
    dropLabelEmpty: '请把您的材料（PDF）放到这里',
    dropLabelMore: '添加更多 PDF',
    moveUpAria: '上移',
    moveDownAria: '下移',
    removeAria: '移除',
    fileMeta: (size, pageCount) => `${size}——${pageCount} 页`,
    prefixField: '前缀',
    prefixHint: '用于标识这一批文件，例如“ABC-”或“PIECE-N-”',
    suffixField: '后缀',
    startField: '起始编号',
    digitsField: '位数',
    digitsHint: (example) => `按当前设置的示例：${example}`,
    positionField: '编号章的位置',
    sizeField: '文字大小',
    previewTitle: '编号预览',
    previewLine: (name, first, last) => `${name}：${first} → ${last}`,
    applyButton: '应用 Bates 编号',
    busyMessage: '正在为您的材料编号…',
    errorEncrypted: '其中一个文件受密码保护，无法编号。',
    errorGeneric: '无法为这些 PDF 编号。请确认它们是有效的 PDF 文件。',
    documentsCreated: (n) => `已编号 ${n} 个文档`,
  },
  pl: {
    positionOptions: [
      { value: 'bas-droite', label: 'Na dole po prawej' },
      { value: 'bas-centre', label: 'Na dole na środku' },
      { value: 'bas-gauche', label: 'Na dole po lewej' },
      { value: 'haut-centre', label: 'U góry na środku' },
    ],
    dropLabelEmpty: 'Upuść tutaj swoje dokumenty (PDF)',
    dropLabelMore: 'Dodaj więcej plików PDF',
    moveUpAria: 'W górę',
    moveDownAria: 'W dół',
    removeAria: 'Usuń',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'}`,
    prefixField: 'Prefiks',
    prefixHint: 'Oznacza partię, np. „ABC-” lub „DOC-N-”',
    suffixField: 'Sufiks',
    startField: 'Numer początkowy',
    digitsField: 'Liczba cyfr',
    digitsHint: (example) => `Przykład dla tych ustawień: ${example}`,
    positionField: 'Pozycja pieczątki',
    sizeField: 'Rozmiar tekstu',
    previewTitle: 'Podgląd numeracji',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Zastosuj numerację Bates',
    busyMessage: 'Numerowanie dokumentów…',
    errorEncrypted: 'Jeden z plików jest zabezpieczony hasłem i nie można go ponumerować.',
    errorGeneric: 'Nie udało się ponumerować tych plików PDF. Sprawdź, czy to prawidłowe pliki PDF.',
    documentsCreated: (n) => (n === 1 ? `${n} ponumerowany dokument` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} ponumerowane dokumenty` : `${n} ponumerowanych dokumentów`),
  },
  tr: {
    positionOptions: [
      { value: 'bas-droite', label: 'Sağ alt' },
      { value: 'bas-centre', label: 'Alt orta' },
      { value: 'bas-gauche', label: 'Sol alt' },
      { value: 'haut-centre', label: 'Üst orta' },
    ],
    dropLabelEmpty: 'Belgelerinizi (PDF) buraya bırakın',
    dropLabelMore: 'Daha fazla PDF ekle',
    moveUpAria: 'Yukarı taşı',
    moveDownAria: 'Aşağı taşı',
    removeAria: 'Kaldır',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} sayfa`,
    prefixField: 'Ön ek',
    prefixHint: 'Grubu tanımlar, örn. «ABC-» veya «DOC-N-»',
    suffixField: 'Son ek',
    startField: 'Başlangıç numarası',
    digitsField: 'Basamak sayısı',
    digitsHint: (example) => `Bu ayarlarla örnek: ${example}`,
    positionField: 'Damga konumu',
    sizeField: 'Metin boyutu',
    previewTitle: 'Numaralandırma önizlemesi',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Bates numaralandırmasını uygula',
    busyMessage: 'Belgeleriniz numaralandırılıyor…',
    errorEncrypted: 'Dosyalardan biri parola korumalı ve numaralandırılamıyor.',
    errorGeneric: 'Bu PDF’ler numaralandırılamadı. Geçerli PDF dosyaları olduğundan emin olun.',
    documentsCreated: (n) => `${n} belge numaralandırıldı`,
  },
  id: {
    positionOptions: [
      { value: 'bas-droite', label: 'Kanan bawah' },
      { value: 'bas-centre', label: 'Tengah bawah' },
      { value: 'bas-gauche', label: 'Kiri bawah' },
      { value: 'haut-centre', label: 'Tengah atas' },
    ],
    dropLabelEmpty: 'Letakkan dokumen Anda di sini (PDF)',
    dropLabelMore: 'Tambahkan PDF lagi',
    moveUpAria: 'Naikkan',
    moveDownAria: 'Turunkan',
    removeAria: 'Hapus',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} halaman`,
    prefixField: 'Awalan',
    prefixHint: 'Mengidentifikasi kelompok, mis. «ABC-» atau «DOC-N-»',
    suffixField: 'Akhiran',
    startField: 'Nomor awal',
    digitsField: 'Jumlah digit',
    digitsHint: (example) => `Contoh dengan pengaturan ini: ${example}`,
    positionField: 'Posisi cap',
    sizeField: 'Ukuran teks',
    previewTitle: 'Pratinjau penomoran',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Terapkan penomoran Bates',
    busyMessage: 'Menomori dokumen Anda…',
    errorEncrypted: 'Salah satu berkas dilindungi kata sandi dan tidak dapat dinomori.',
    errorGeneric: 'PDF ini tidak dapat dinomori. Periksa apakah berkas ini PDF yang valid.',
    documentsCreated: (n) => `${n} dokumen dinomori`,
  },
  nl: {
    positionOptions: [
      { value: 'bas-droite', label: 'Rechtsonder' },
      { value: 'bas-centre', label: 'Onder gecentreerd' },
      { value: 'bas-gauche', label: 'Linksonder' },
      { value: 'haut-centre', label: 'Boven gecentreerd' },
    ],
    dropLabelEmpty: 'Sleep uw documenten (PDF) hierheen',
    dropLabelMore: 'Meer PDF’s toevoegen',
    moveUpAria: 'Omhoog',
    moveDownAria: 'Omlaag',
    removeAria: 'Verwijderen',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} pagina${pageCount !== 1 ? '’s' : ''}`,
    prefixField: 'Voorvoegsel',
    prefixHint: 'Identificeert de reeks, bijv. «ABC-» of «DOC-N-»',
    suffixField: 'Achtervoegsel',
    startField: 'Startnummer',
    digitsField: 'Aantal cijfers',
    digitsHint: (example) => `Voorbeeld met deze instellingen: ${example}`,
    positionField: 'Positie van de stempel',
    sizeField: 'Tekstgrootte',
    previewTitle: 'Voorbeeld van de nummering',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Bates-nummering toepassen',
    busyMessage: 'Uw documenten worden genummerd…',
    errorEncrypted: 'Een van de bestanden is beveiligd met een wachtwoord en kan niet worden genummerd.',
    errorGeneric: 'Deze PDF-bestanden kunnen niet worden genummerd. Controleer of het om geldige PDF-bestanden gaat.',
    documentsCreated: (n) => `${n} ${n !== 1 ? 'documenten genummerd' : 'document genummerd'}`,
  },
  vi: {
    positionOptions: [
      { value: 'bas-droite', label: 'Dưới bên phải' },
      { value: 'bas-centre', label: 'Dưới chính giữa' },
      { value: 'bas-gauche', label: 'Dưới bên trái' },
      { value: 'haut-centre', label: 'Trên chính giữa' },
    ],
    dropLabelEmpty: 'Thả các tài liệu (PDF) của bạn vào đây',
    dropLabelMore: 'Thêm tệp PDF khác',
    moveUpAria: 'Di chuyển lên',
    moveDownAria: 'Di chuyển xuống',
    removeAria: 'Xóa',
    fileMeta: (size, pageCount) => `${size} — ${pageCount} trang`,
    prefixField: 'Tiền tố',
    prefixHint: 'Xác định lô tài liệu, ví dụ « ABC- » hoặc « TAILIEU-SO-»',
    suffixField: 'Hậu tố',
    startField: 'Số bắt đầu',
    digitsField: 'Số chữ số',
    digitsHint: (example) => `Ví dụ với các thiết lập này: ${example}`,
    positionField: 'Vị trí con dấu',
    sizeField: 'Cỡ chữ',
    previewTitle: 'Xem trước cách đánh số',
    previewLine: (name, first, last) => `${name}: ${first} → ${last}`,
    applyButton: 'Áp dụng đánh số Bates',
    busyMessage: 'Đang đánh số tài liệu của bạn…',
    errorEncrypted: 'Một trong các tệp được bảo vệ bằng mật khẩu nên không thể đánh số được.',
    errorGeneric: 'Không thể đánh số các tệp PDF này. Hãy kiểm tra xem đây có phải là các tệp PDF hợp lệ không.',
    documentsCreated: (n) => `${n} tài liệu đã đánh số`,
  },
}

/** Nombre de chiffres du padding, borné à une plage raisonnable. */
function clampDigits(n: number): number {
  if (!Number.isFinite(n)) return 6
  return Math.min(12, Math.max(1, Math.round(n)))
}

export default function BatesNumbers() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [items, setItems] = useState<Item[]>([])
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [progress, setProgress] = useState('')
  const [avertissementPolice, setAvertissementPolice] = useState('')

  const [prefix, setPrefix] = useState('ABC-')
  const [suffix, setSuffix] = useState('')
  const [startNumber, setStartNumber] = useState(1)
  const [digits, setDigits] = useState(6)
  const [position, setPosition] = useState<Position>('bas-droite')
  const [fontSize, setFontSize] = useState(9)

  const besoinsPrefixe = useBesoinsPolicesTexte(prefix)
  const besoinsSuffixe = useBesoinsPolicesTexte(suffix)

  const encryptedMessage = (e: unknown, fallback: string): string =>
    e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : fallback

  const addFiles = async (files: File[]) => {
    setError('')
    const added: Item[] = []
    for (const file of files) {
      try {
        const doc = await loadPdf(await readFileBytes(file))
        added.push({ id: nextId++, file, pageCount: doc.getPageCount() })
      } catch (e) {
        setError(encryptedMessage(e, t.errorGeneric))
      }
    }
    if (added.length > 0) {
      setItems((prev) => [...prev, ...added])
      setState('ready')
    }
  }

  const move = (index: number, delta: number) => {
    setItems((prev) => {
      const next = [...prev]
      const j = index + delta
      if (j < 0 || j >= next.length) return prev
      ;[next[index], next[j]] = [next[j], next[index]]
      return next
    })
  }

  const remove = (id: number) => {
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== id)
      if (next.length === 0) setState('idle')
      return next
    })
  }

  const reset = () => {
    setItems([])
    setResult(null)
    setError('')
    setState('idle')
  }

  const safeDigits = clampDigits(digits)
  const safeStart = Number.isFinite(startNumber) ? Math.max(0, Math.round(startNumber)) : 1

  const formatLabel = (n: number): string =>
    `${prefix}${String(n).padStart(safeDigits, '0')}${suffix}`

  /** Bornes [premier, dernier] de chaque fichier, le compteur filant sans interruption entre eux. */
  const ranges: { first: number; last: number }[] = (() => {
    let counter = safeStart
    return items.map((it) => {
      const first = counter
      const last = counter + Math.max(0, it.pageCount - 1)
      counter = last + 1
      return { first, last }
    })
  })()

  const apply = async () => {
    if (items.length === 0) return
    setState('working')
    setError('')
    setProgress(t.busyMessage)
    setAvertissementPolice('')
    try {
      const { StandardFonts, rgb } = await chargerPdfLib()
      const stampColor = rgb(0, 0, 0)
      let counter = safeStart
      const outputs: { data: Uint8Array; filename: string }[] = []
      // Le préfixe et le suffixe sont libres : polonais, grec, russe, arabe,
      // hébreu, chinois, japonais, coréen… déclenchent le moteur
      // multi-écriture (lib/filigrane.ts) plutôt qu'Helvetica. L'embed d'une
      // police est propre à chaque PDFDocument (pdf-lib) : refait pour
      // chaque pièce du lot, comme l'était déjà l'embed d'Helvetica.
      const winAnsi = estWinAnsi(formatLabel(safeStart))
      let remplacesTotal = 0

      for (const it of items) {
        const bytes = await readFileBytes(it.file)
        const doc = await loadPdf(bytes)
        let font: Awaited<ReturnType<typeof doc.embedFont>> | null = null
        let moteur: MoteurMultiScript | null = null
        if (winAnsi) {
          font = await doc.embedFont(StandardFonts.Helvetica)
        } else {
          moteur = await preparerMultiScript(
            doc,
            formatLabel(counter),
            { taille: fontSize, couleur: { r: 0, g: 0, b: 0 } },
            { onPolice: (v, recus, tot) => setProgress(recus >= tot ? t.busyMessage : messageTelechargementPolice(lang, v, recus, tot)) },
          )
        }

        doc.getPages().forEach((page) => {
          const label = formatLabel(counter)
          counter += 1
          const { width, height } = page.getSize()
          const textWidth = font ? font.widthOfTextAtSize(label, fontSize) : moteur!.largeurTexte(label)

          let x: number
          let y: number
          switch (position) {
            case 'bas-gauche':
              x = MARGIN
              y = MARGIN
              break
            case 'bas-centre':
              x = width / 2 - textWidth / 2
              y = MARGIN
              break
            case 'haut-centre':
              x = width / 2 - textWidth / 2
              y = height - MARGIN - fontSize
              break
            default:
              x = width - MARGIN - textWidth
              y = MARGIN
          }

          if (font) page.drawText(label, { x, y, size: fontSize, font, color: stampColor })
          else moteur!.dessinerTexte(page, rgb, label, x, y, {})
        })

        if (moteur) remplacesTotal += moteur.remplaces
        outputs.push({ data: await savePdf(doc), filename: `bates-${baseName(it.file.name)}.pdf` })
      }

      if (remplacesTotal > 0) setAvertissementPolice(await messageCaracteresRemplaces(lang))

      if (outputs.length === 1) {
        setResult({ kind: 'pdf', data: outputs[0].data, filename: outputs[0].filename })
      } else {
        const JSZip = await chargerJszip()
        const zip = new JSZip()
        outputs.forEach((o) => zip.file(o.filename, o.data.slice()))
        const blob = await zip.generateAsync({ type: 'blob' })
        setResult({ kind: 'zip', blob, filename: 'vellumpdf-bates.zip', count: outputs.length })
      }
      setState('done')
    } catch (e) {
      setError(encryptedMessage(e, t.errorGeneric))
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progress || t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={result.filename}
          size={result.kind === 'pdf' ? result.data.byteLength : result.blob.size}
          onDownload={() =>
            downloadBlob(
              result.kind === 'pdf' ? result.data.slice() : result.blob,
              result.filename,
            )
          }
          onReset={reset}
          extra={
            result.kind === 'zip' || avertissementPolice ? (
              <div className="flex max-w-md flex-col items-center gap-1.5">
                {result.kind === 'zip' && <p className="text-sm text-vellum-300">{t.documentsCreated(result.count)}</p>}
                {avertissementPolice && <p className="text-xs text-vellum-300">{avertissementPolice}</p>}
              </div>
            ) : undefined
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          multiple
          onFiles={addFiles}
          label={items.length === 0 ? t.dropLabelEmpty : t.dropLabelMore}
          compact={items.length > 0}
        />

        {error && <ErrorNote message={error} />}

        {items.length > 0 && (
          <ul className="flex flex-col gap-2">
            {items.map((it, i) => (
              <li
                key={it.id}
                className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3"
              >
                <FileText className="size-4 shrink-0 text-gold-500" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink-900">{it.file.name}</p>
                  <p className="text-xs text-ink-500">
                    {t.fileMeta(formatBytes(it.file.size), it.pageCount)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    aria-label={t.moveUpAria}
                    className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                  >
                    <ArrowUp className="size-4" />
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === items.length - 1}
                    aria-label={t.moveDownAria}
                    className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-vellum-200 hover:text-ink-900 disabled:opacity-30"
                  >
                    <ArrowDown className="size-4" />
                  </button>
                  <button
                    onClick={() => remove(it.id)}
                    aria-label={t.removeAria}
                    className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <>
            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <OptionRow label={t.prefixField} hint={t.prefixHint}>
                <TextField
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="w-40"
                />
              </OptionRow>
              <AnnoncePolices besoins={besoinsPrefixe} lang={lang} />
              <OptionRow label={t.suffixField}>
                <TextField
                  value={suffix}
                  onChange={(e) => setSuffix(e.target.value)}
                  className="w-40"
                />
              </OptionRow>
              <AnnoncePolices besoins={besoinsSuffixe} lang={lang} />
              <OptionRow label={t.startField}>
                <NumberField
                  min={0}
                  value={startNumber}
                  onChange={(e) => setStartNumber(Number(e.target.value))}
                />
              </OptionRow>
              <OptionRow
                label={t.digitsField}
                hint={t.digitsHint(formatLabel(safeStart))}
              >
                <NumberField
                  min={1}
                  max={12}
                  value={digits}
                  onChange={(e) => setDigits(Number(e.target.value))}
                />
              </OptionRow>
              <OptionRow label={t.positionField}>
                <SelectField
                  options={t.positionOptions}
                  value={position}
                  onChange={(e) => setPosition(e.target.value as Position)}
                />
              </OptionRow>
              <OptionRow label={t.sizeField}>
                <NumberField
                  min={6}
                  max={24}
                  value={fontSize}
                  onChange={(e) => {
                    const n = Number(e.target.value)
                    setFontSize(Number.isFinite(n) ? Math.min(24, Math.max(6, n)) : 9)
                  }}
                />
              </OptionRow>
            </div>

            <div className="rounded-xl border border-ink-900/10 bg-vellum-100/40 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
                {t.previewTitle}
              </p>
              <ul className="flex flex-col gap-1">
                {items.map((it, i) => (
                  <li key={it.id} className="text-sm text-ink-700">
                    {t.previewLine(
                      it.file.name,
                      formatLabel(ranges[i].first),
                      formatLabel(ranges[i].last),
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <Button onClick={apply} className="bouton-final self-center">
              <Stamp className="size-4" />
              {t.applyButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
