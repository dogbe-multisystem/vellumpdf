import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { PDFPage } from 'pdf-lib'
import { FileText, Layers } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { baseName, downloadBlob, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  ResultPanel,
  SegmentedControl,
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

const tool = getTool('superposer')!

type Position = 'dessus' | 'dessous'
type LayerMode = 'repeter' | 'page-a-page'

interface SideInfo {
  file: File
  pageCount: number
}

interface Copy {
  baseLabel: string
  layerLabel: string
  baseSubject: string
  layerSubject: string
  dropInitial: string
  dropReplace: string
  dropHint: string
  fileInfo: (pages: number) => string
  positionField: string
  positionAbove: string
  positionBelow: string
  positionHint: string
  layerModeField: string
  layerModeRepeat: string
  layerModePageByPage: string
  layerModeHint: string
  applyButton: string
  busyMessage: string
  errorEncrypted: (label: string) => string
  errorReadFailed: (label: string) => string
  errorApplyGeneric: string
  unknownError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    baseLabel: 'Document de base',
    layerLabel: 'Calque à superposer',
    baseSubject: 'Le document de base',
    layerSubject: 'Le calque',
    dropInitial: 'Déposez le PDF ici',
    dropReplace: 'Remplacer ce fichier',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'}`,
    positionField: 'Position du calque',
    positionAbove: 'Par-dessus',
    positionBelow: 'En dessous',
    positionHint:
      '« En dessous » convient à un papier à en-tête ; « par-dessus » à un cadre ou un tampon.',
    layerModeField: 'Pages du calque',
    layerModeRepeat: 'Répéter la première page',
    layerModePageByPage: 'Page à page',
    layerModeHint:
      'Avec « page à page », les pages du document au-delà du nombre de pages du calque restent inchangées.',
    applyButton: 'Superposer',
    busyMessage: 'Superposition en cours…',
    errorEncrypted: (label) => `${label} est protégé par mot de passe et ne peut pas être utilisé.`,
    errorReadFailed: (label) =>
      `${label} n’a pas pu être lu. Vérifiez qu’il s’agit bien d’un PDF valide.`,
    errorApplyGeneric: 'Impossible de superposer ces documents.',
    unknownError: 'Erreur inconnue.',
  },
  de: {
    baseLabel: 'Basisdokument',
    layerLabel: 'Zu überlagernde Ebene',
    baseSubject: 'Das Basisdokument',
    layerSubject: 'Die Ebene',
    dropInitial: 'PDF hier ablegen',
    dropReplace: 'Diese Datei ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'Seiten' : 'Seite'}`,
    positionField: 'Position der Ebene',
    positionAbove: 'Darüber',
    positionBelow: 'Darunter',
    positionHint:
      '«Darunter» eignet sich für Briefpapier; «darüber» für einen Rahmen oder einen Stempel.',
    layerModeField: 'Seiten der Ebene',
    layerModeRepeat: 'Erste Seite wiederholen',
    layerModePageByPage: 'Seite für Seite',
    layerModeHint:
      'Bei «Seite für Seite» bleiben Dokumentseiten, die über die Seitenzahl der Ebene hinausgehen, unverändert.',
    applyButton: 'Überlagern',
    busyMessage: 'Überlagerung läuft…',
    errorEncrypted: (label) => `${label} ist passwortgeschützt und kann nicht verwendet werden.`,
    errorReadFailed: (label) =>
      `${label} konnte nicht gelesen werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.`,
    errorApplyGeneric: 'Diese Dokumente können nicht überlagert werden.',
    unknownError: 'Unbekannter Fehler.',
  },
  it: {
    baseLabel: 'Documento di base',
    layerLabel: 'Livello da sovrapporre',
    baseSubject: 'Il documento di base',
    layerSubject: 'Il livello',
    dropInitial: 'Depositi qui il PDF',
    dropReplace: 'Sostituisca questo file',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pagine' : 'pagina'}`,
    positionField: 'Posizione del livello',
    positionAbove: 'Sopra',
    positionBelow: 'Sotto',
    positionHint: '«Sotto» è adatto a una carta intestata; «sopra» a una cornice o a un timbro.',
    layerModeField: 'Pagine del livello',
    layerModeRepeat: 'Ripeti la prima pagina',
    layerModePageByPage: 'Pagina per pagina',
    layerModeHint:
      'Con «pagina per pagina», le pagine del documento oltre il numero di pagine del livello restano invariate.',
    applyButton: 'Sovrapponga',
    busyMessage: 'Sovrapposizione in corso…',
    errorEncrypted: (label) => `${label} è protetto da password e non può essere utilizzato.`,
    errorReadFailed: (label) =>
      `${label} non ha potuto essere letto. Verifichi che sia un PDF valido.`,
    errorApplyGeneric: 'Impossibile sovrapporre questi documenti.',
    unknownError: 'Errore sconosciuto.',
  },
  en: {
    baseLabel: 'Base document',
    layerLabel: 'Layer to overlay',
    baseSubject: 'The base document',
    layerSubject: 'The layer',
    dropInitial: 'Drop the PDF here',
    dropReplace: 'Replace this file',
    dropHint: 'or click to browse your files',
    fileInfo: (pages) => `${pages} ${pages > 1 ? 'pages' : 'page'}`,
    positionField: 'Layer position',
    positionAbove: 'On top',
    positionBelow: 'Underneath',
    positionHint: '“Underneath” suits letterhead; “on top” suits a frame or a stamp.',
    layerModeField: 'Layer pages',
    layerModeRepeat: 'Repeat the first page',
    layerModePageByPage: 'Page by page',
    layerModeHint:
      'With “page by page”, document pages beyond the layer’s page count are left unchanged.',
    applyButton: 'Overlay',
    busyMessage: 'Overlaying…',
    errorEncrypted: (label) => `${label} is password-protected and cannot be used.`,
    errorReadFailed: (label) => `${label} could not be read. Make sure it’s a valid PDF.`,
    errorApplyGeneric: 'These documents could not be overlaid.',
    unknownError: 'Unknown error.',
  },
  es: {
    baseLabel: 'Documento base',
    layerLabel: 'Capa para superponer',
    baseSubject: 'El documento base',
    layerSubject: 'La capa',
    dropInitial: 'Suelte el PDF aquí',
    dropReplace: 'Reemplazar este archivo',
    dropHint: 'o haga clic para explorar sus archivos',
    fileInfo: (pages) => `${pages} ${pages !== 1 ? 'páginas' : 'página'}`,
    positionField: 'Posición de la capa',
    positionAbove: 'Encima',
    positionBelow: 'Debajo',
    positionHint:
      '«Debajo» es adecuado para un papel con membrete; «encima» para un marco o un sello.',
    layerModeField: 'Páginas de la capa',
    layerModeRepeat: 'Repetir la primera página',
    layerModePageByPage: 'Página por página',
    layerModeHint:
      'Con «página por página», las páginas del documento que superan el número de páginas de la capa permanecen sin cambios.',
    applyButton: 'Superponer',
    busyMessage: 'Superponiendo…',
    errorEncrypted: (label) => `${label} está protegido con contraseña y no se puede utilizar.`,
    errorReadFailed: (label) =>
      `${label} no se pudo leer. Compruebe que se trate de un PDF válido.`,
    errorApplyGeneric: 'No se pueden superponer estos documentos.',
    unknownError: 'Error desconocido.',
  },
  pt: {
    baseLabel: 'Documento base',
    layerLabel: 'Camada a sobrepor',
    baseSubject: 'Documento base',
    layerSubject: 'Camada',
    dropInitial: 'Solte o PDF aqui',
    dropReplace: 'Substituir este arquivo',
    dropHint: 'ou clique para procurar seus arquivos',
    fileInfo: (pages) => `${pages} ${pages !== 1 ? 'páginas' : 'página'}`,
    positionField: 'Posição da camada',
    positionAbove: 'Por cima',
    positionBelow: 'Por baixo',
    positionHint:
      '«Por baixo» serve para um papel timbrado; «por cima», para uma moldura ou um carimbo.',
    layerModeField: 'Páginas da camada',
    layerModeRepeat: 'Repetir a primeira página',
    layerModePageByPage: 'Página por página',
    layerModeHint:
      'Com «página por página», as páginas do documento que ultrapassam o número de páginas da camada permanecem inalteradas.',
    applyButton: 'Sobrepor',
    busyMessage: 'Sobrepondo…',
    errorEncrypted: (label) => `${label}: arquivo protegido por senha, não pode ser usado.`,
    errorReadFailed: (label) =>
      `${label}: não foi possível ler o arquivo. Verifique se é um PDF válido.`,
    errorApplyGeneric: 'Não foi possível sobrepor estes documentos.',
    unknownError: 'Erro desconhecido.',
  },
  hi: {
    baseLabel: 'मूल दस्तावेज़',
    layerLabel: 'ऊपर लगाने वाली परत',
    baseSubject: 'मूल दस्तावेज़',
    layerSubject: 'परत',
    dropInitial: 'PDF यहाँ छोड़ें',
    dropReplace: 'यह फ़ाइल बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    fileInfo: (pages) => `${pages} पृष्ठ`,
    positionField: 'परत की स्थिति',
    positionAbove: 'ऊपर',
    positionBelow: 'नीचे',
    positionHint:
      '“नीचे” लेटरहेड के लिए ठीक है; “ऊपर” फ़्रेम या मुहर के लिए।',
    layerModeField: 'परत के पृष्ठ',
    layerModeRepeat: 'पहला पृष्ठ दोहराएँ',
    layerModePageByPage: 'पृष्ठ-दर-पृष्ठ',
    layerModeHint:
      '“पृष्ठ-दर-पृष्ठ” में, परत के पृष्ठों की संख्या से आगे के दस्तावेज़ी पृष्ठ जस के तस रहते हैं।',
    applyButton: 'ओवरले करें',
    busyMessage: 'ओवरले हो रहा है…',
    errorEncrypted: (label) => `${label} को इस्तेमाल नहीं किया जा सकता, क्योंकि वह पासवर्ड से सुरक्षित है।`,
    errorReadFailed: (label) =>
      `${label} को पढ़ा नहीं जा सका। जाँच लें कि यह सचमुच एक मान्य PDF है।`,
    errorApplyGeneric: 'इन दस्तावेज़ों को ओवरले नहीं किया जा सका।',
    unknownError: 'अज्ञात त्रुटि।',
  },
  ar: {
    baseLabel: 'المستند الأساسي',
    layerLabel: 'الطبقة المراد تراكبها',
    baseSubject: 'المستند الأساسي',
    layerSubject: 'الطبقة',
    dropInitial: 'أفلت ملف PDF هنا',
    dropReplace: 'استبدال هذا الملف',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    fileInfo: (pages) => formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    positionField: 'موضع الطبقة',
    positionAbove: 'فوق',
    positionBelow: 'تحت',
    positionHint:
      '«تحت» يناسب الورق ذا الترويسة؛ و«فوق» يناسب الإطار أو الختم.',
    layerModeField: 'صفحات الطبقة',
    layerModeRepeat: 'تكرار الصفحة الأولى',
    layerModePageByPage: 'صفحة بصفحة',
    layerModeHint:
      'مع «صفحة بصفحة»، تبقى صفحات المستند التي يتجاوز ترتيبها عدد صفحات الطبقة دون تغيير.',
    applyButton: 'تراكب',
    busyMessage: 'جارٍ التراكب…',
    errorEncrypted: (label) => `${label}: ملف محمي بكلمة مرور ولا يمكن استخدامه.`,
    errorReadFailed: (label) =>
      `${label}: تعذّرت قراءة الملف. تأكد من أنه ملف PDF صالح.`,
    errorApplyGeneric: 'تعذّر تراكب هذين المستندين.',
    unknownError: 'خطأ غير معروف.',
  },
  th: {
    baseLabel: 'เอกสารหลัก',
    layerLabel: 'เลเยอร์ที่ต้องการซ้อน',
    baseSubject: 'เอกสารหลัก',
    layerSubject: 'เลเยอร์',
    dropInitial: 'วาง PDF ที่นี่',
    dropReplace: 'เปลี่ยนไฟล์นี้',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    fileInfo: (pages) => `${pages} หน้า`,
    positionField: 'ตำแหน่งของเลเยอร์',
    positionAbove: 'ทับด้านบน',
    positionBelow: 'รองด้านล่าง',
    positionHint:
      '“รองด้านล่าง” เหมาะกับกระดาษหัวจดหมาย ส่วน “ทับด้านบน” เหมาะกับกรอบหรือตราประทับ',
    layerModeField: 'หน้าของเลเยอร์',
    layerModeRepeat: 'ใช้หน้าแรกซ้ำ',
    layerModePageByPage: 'ทีละหน้า',
    layerModeHint:
      'เมื่อเลือก “ทีละหน้า” หน้าของเอกสารที่เกินจำนวนหน้าของเลเยอร์จะไม่เปลี่ยนแปลง',
    applyButton: 'ซ้อน',
    busyMessage: 'กำลังซ้อนไฟล์…',
    errorEncrypted: (label) => `${label} ป้องกันด้วยรหัสผ่านและใช้งานไม่ได้`,
    errorReadFailed: (label) =>
      `อ่าน${label}ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง`,
    errorApplyGeneric: 'ซ้อนเอกสารเหล่านี้ไม่ได้',
    unknownError: 'ข้อผิดพลาดที่ไม่ทราบสาเหตุ',
  },
  ja: {
    baseLabel: '元のドキュメント',
    layerLabel: '重ねるレイヤー',
    baseSubject: '元のドキュメント',
    layerSubject: 'レイヤー',
    dropInitial: 'ここにPDFをドロップ',
    dropReplace: 'このファイルを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    fileInfo: (pages) => `${pages}ページ`,
    positionField: 'レイヤーの位置',
    positionAbove: '上に重ねる',
    positionBelow: '下に敷く',
    positionHint:
      '「下に敷く」はレターヘッド向け、「上に重ねる」は枠やスタンプ向けです。',
    layerModeField: 'レイヤーのページ',
    layerModeRepeat: '最初のページを繰り返す',
    layerModePageByPage: 'ページごとに対応',
    layerModeHint:
      '「ページごとに対応」では、レイヤーのページ数を超えるドキュメントのページは、そのまま残ります。',
    applyButton: '重ねる',
    busyMessage: '重ねています…',
    errorEncrypted: (label) => `${label}：パスワードで保護されたファイルは使用できません。`,
    errorReadFailed: (label) =>
      `${label}：ファイルを読み取れませんでした。有効なPDFかどうかご確認ください。`,
    errorApplyGeneric: 'これらのドキュメントを重ねられませんでした。',
    unknownError: '不明なエラーです。',
  },
  uk: {
    baseLabel: 'Базовий документ',
    layerLabel: 'Шар для накладання',
    baseSubject: 'Базовий документ',
    layerSubject: 'Шар',
    dropInitial: 'Перетягніть сюди PDF',
    dropReplace: 'Замінити цей файл',
    dropHint: 'або натисніть, щоб вибрати файли',
    fileInfo: (pages) => `${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')}`,
    positionField: 'Положення шару',
    positionAbove: 'Поверх',
    positionBelow: 'Під',
    positionHint:
      '«Під» підходить для фірмового бланка; «поверх» — для рамки чи штампа.',
    layerModeField: 'Сторінки шару',
    layerModeRepeat: 'Повторювати першу сторінку',
    layerModePageByPage: 'Сторінка за сторінкою',
    layerModeHint:
      'У режимі «сторінка за сторінкою» сторінки документа, що виходять за кількість сторінок шару, залишаються без змін.',
    applyButton: 'Накласти',
    busyMessage: 'Накладання…',
    errorEncrypted: (label) => `${label}: файл захищено паролем, його не можна використати.`,
    errorReadFailed: (label) =>
      `${label}: не вдалося прочитати файл. Перевірте, чи це дійсний PDF.`,
    errorApplyGeneric: 'Не вдалося накласти ці документи.',
    unknownError: 'Невідома помилка.',
  },
  ko: {
    baseLabel: '기본 문서',
    layerLabel: '겹칠 레이어',
    baseSubject: '기본 문서',
    layerSubject: '레이어',
    dropInitial: 'PDF를 여기에 놓으세요',
    dropReplace: '이 파일 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    fileInfo: (pages) => `${pages}페이지`,
    positionField: '레이어 위치',
    positionAbove: '위에',
    positionBelow: '아래에',
    positionHint:
      '「아래에」는 레터헤드에, 「위에」는 테두리나 스탬프에 알맞습니다.',
    layerModeField: '레이어의 페이지',
    layerModeRepeat: '첫 페이지 반복',
    layerModePageByPage: '페이지별로',
    layerModeHint:
      '「페이지별로」를 선택하면, 레이어의 페이지 수를 넘는 문서의 페이지는 그대로 유지됩니다.',
    applyButton: '겹치기',
    busyMessage: '겹치는 중…',
    errorEncrypted: (label) => `${label}: 비밀번호로 보호된 파일이라 사용할 수 없습니다.`,
    errorReadFailed: (label) =>
      `${label}: 파일을 읽을 수 없습니다. 올바른 PDF인지 확인해 주세요.`,
    errorApplyGeneric: '이 문서들을 겹칠 수 없습니다.',
    unknownError: '알 수 없는 오류입니다.',
  },
  ru: {
    baseLabel: 'Основной документ',
    layerLabel: 'Накладываемый слой',
    baseSubject: 'Основной документ',
    layerSubject: 'Слой',
    dropInitial: 'Перетащите сюда PDF',
    dropReplace: 'Заменить этот файл',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    fileInfo: (pages) => `${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')}`,
    positionField: 'Положение слоя',
    positionAbove: 'Поверх',
    positionBelow: 'Под',
    positionHint:
      '«Под» подходит для фирменного бланка; «поверх» — для рамки или штампа.',
    layerModeField: 'Страницы слоя',
    layerModeRepeat: 'Повторять первую страницу',
    layerModePageByPage: 'Страница за страницей',
    layerModeHint:
      'В режиме «страница за страницей» страницы документа сверх числа страниц слоя остаются без изменений.',
    applyButton: 'Наложить',
    busyMessage: 'Идёт наложение…',
    errorEncrypted: (label) => `${label}: файл защищён паролем и не может быть использован.`,
    errorReadFailed: (label) =>
      `${label}: не удалось прочитать файл. Убедитесь, что это действительно исправный PDF.`,
    errorApplyGeneric: 'Не удалось наложить эти документы.',
    unknownError: 'Неизвестная ошибка.',
  },
  zh: {
    baseLabel: '基础文档',
    layerLabel: '要叠加的图层',
    baseSubject: '基础文档',
    layerSubject: '图层文档',
    dropInitial: '请把 PDF 放到这里',
    dropReplace: '更换此文件',
    dropHint: '或点击浏览您的文件',
    fileInfo: (pages) => `${pages} 页`,
    positionField: '图层位置',
    positionAbove: '在上方',
    positionBelow: '在下方',
    positionHint:
      '“在下方”适合信笺抬头；“在上方”适合边框或印章。',
    layerModeField: '图层的页面',
    layerModeRepeat: '重复第一页',
    layerModePageByPage: '逐页对应',
    layerModeHint:
      '选择“逐页对应”时，文档中超出图层页数的页面保持不变。',
    applyButton: '叠加',
    busyMessage: '正在叠加…',
    errorEncrypted: (label) => `${label}受密码保护，无法使用。`,
    errorReadFailed: (label) =>
      `无法读取${label}。请确认它是有效的 PDF。`,
    errorApplyGeneric: '无法叠加这些文档。',
    unknownError: '未知错误。',
  },
  pl: {
    baseLabel: 'Dokument bazowy',
    layerLabel: 'Warstwa do nałożenia',
    baseSubject: 'Dokument bazowy',
    layerSubject: 'Warstwa',
    dropInitial: 'Upuść tutaj plik PDF',
    dropReplace: 'Zastąp ten plik',
    dropHint: 'albo kliknij, aby wybrać plik',
    fileInfo: (pages) => `${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'}`,
    positionField: 'Pozycja warstwy',
    positionAbove: 'Na wierzchu',
    positionBelow: 'Pod spodem',
    positionHint:
      '„Pod spodem” nadaje się do papieru firmowego; „na wierzchu” — do ramki lub pieczątki.',
    layerModeField: 'Strony warstwy',
    layerModeRepeat: 'Powtarzaj pierwszą stronę',
    layerModePageByPage: 'Strona po stronie',
    layerModeHint:
      'Przy opcji „strona po stronie” strony dokumentu wykraczające poza liczbę stron warstwy pozostają bez zmian.',
    applyButton: 'Nałóż',
    busyMessage: 'Nakładanie…',
    errorEncrypted: (label) => `${label}: plik zabezpieczony hasłem, nie można go użyć.`,
    errorReadFailed: (label) =>
      `${label}: nie udało się odczytać pliku. Sprawdź, czy to prawidłowy plik PDF.`,
    errorApplyGeneric: 'Nie udało się nałożyć tych dokumentów.',
    unknownError: 'Nieznany błąd.',
  },
  tr: {
    baseLabel: 'Temel belge',
    layerLabel: 'Bindirilecek katman',
    baseSubject: 'Temel belge',
    layerSubject: 'Katman',
    dropInitial: 'PDF’i buraya bırakın',
    dropReplace: 'Bu dosyayı değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    fileInfo: (pages) => `${pages} sayfa`,
    positionField: 'Katmanın konumu',
    positionAbove: 'Üstte',
    positionBelow: 'Altta',
    positionHint:
      '«Altta», antetli kağıt için kullanışlıdır; «üstte», bir çerçeve veya damga için.',
    layerModeField: 'Katmanın sayfaları',
    layerModeRepeat: 'İlk sayfayı tekrarla',
    layerModePageByPage: 'Sayfa sayfa',
    layerModeHint:
      '«Sayfa sayfa» ile, belgenin katmanın sayfa sayısını aşan sayfaları değişmeden kalır.',
    applyButton: 'Bindir',
    busyMessage: 'Bindiriliyor…',
    errorEncrypted: (label) => `${label}: dosya parola korumalı, kullanılamıyor.`,
    errorReadFailed: (label) =>
      `${label}: dosya okunamadı. Geçerli bir PDF olduğundan emin olun.`,
    errorApplyGeneric: 'Bu belgeler bindirilemedi.',
    unknownError: 'Bilinmeyen hata.',
  },
  id: {
    baseLabel: 'Dokumen dasar',
    layerLabel: 'Lapisan yang ditumpangkan',
    baseSubject: 'Dokumen dasar',
    layerSubject: 'Lapisan',
    dropInitial: 'Letakkan PDF di sini',
    dropReplace: 'Ganti berkas ini',
    dropHint: 'atau klik untuk mencari berkas Anda',
    fileInfo: (pages) => `${pages} halaman`,
    positionField: 'Posisi lapisan',
    positionAbove: 'Di atas',
    positionBelow: 'Di bawah',
    positionHint:
      '«Di bawah» cocok untuk kop surat; «di atas», untuk bingkai atau stempel.',
    layerModeField: 'Halaman lapisan',
    layerModeRepeat: 'Ulangi halaman pertama',
    layerModePageByPage: 'Halaman demi halaman',
    layerModeHint:
      'Dengan «halaman demi halaman», halaman dokumen yang melebihi jumlah halaman lapisan tetap tidak berubah.',
    applyButton: 'Tumpangkan',
    busyMessage: 'Menumpangkan…',
    errorEncrypted: (label) => `${label}: berkas dilindungi kata sandi, tidak dapat digunakan.`,
    errorReadFailed: (label) =>
      `${label}: berkas tidak dapat dibaca. Periksa apakah berkas ini PDF yang valid.`,
    errorApplyGeneric: 'Dokumen-dokumen ini tidak dapat ditumpangkan.',
    unknownError: 'Kesalahan tidak diketahui.',
  },
  nl: {
    baseLabel: 'Basisdocument',
    layerLabel: 'Laag om over te leggen',
    baseSubject: 'Het basisdocument',
    layerSubject: 'De laag',
    dropInitial: 'Sleep de PDF hierheen',
    dropReplace: 'Dit bestand vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    fileInfo: (pages) => `${pages} pagina${pages !== 1 ? '’s' : ''}`,
    positionField: 'Positie van de laag',
    positionAbove: 'Erboven',
    positionBelow: 'Eronder',
    positionHint:
      '„Eronder” is geschikt voor briefpapier; „erboven” voor een kader of een stempel.',
    layerModeField: 'Pagina’s van de laag',
    layerModeRepeat: 'Eerste pagina herhalen',
    layerModePageByPage: 'Pagina voor pagina',
    layerModeHint:
      'Bij „pagina voor pagina” blijven documentpagina’s die het aantal pagina’s van de laag overschrijden ongewijzigd.',
    applyButton: 'Over elkaar leggen',
    busyMessage: 'Bezig met over elkaar leggen…',
    errorEncrypted: (label) => `${label} is beveiligd met een wachtwoord en kan niet worden gebruikt.`,
    errorReadFailed: (label) =>
      `${label} kon niet worden gelezen. Controleer of het een geldige PDF is.`,
    errorApplyGeneric: 'Deze documenten konden niet over elkaar worden gelegd.',
    unknownError: 'Onbekende fout.',
  },
  vi: {
    baseLabel: 'Tài liệu gốc',
    layerLabel: 'Lớp cần chồng lên',
    baseSubject: 'Tài liệu gốc',
    layerSubject: 'Lớp phủ',
    dropInitial: 'Thả tệp PDF vào đây',
    dropReplace: 'Thay thế tệp này',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    fileInfo: (pages) => `${pages} trang`,
    positionField: 'Vị trí của lớp phủ',
    positionAbove: 'Ở trên',
    positionBelow: 'Ở dưới',
    positionHint:
      '«Ở dưới» phù hợp cho giấy tiêu đề; «ở trên» phù hợp cho khung hoặc con dấu.',
    layerModeField: 'Trang của lớp phủ',
    layerModeRepeat: 'Lặp lại trang đầu tiên',
    layerModePageByPage: 'Từng trang một',
    layerModeHint:
      'Với «từng trang một», các trang của tài liệu vượt quá số trang của lớp phủ sẽ giữ nguyên không đổi.',
    applyButton: 'Chồng lớp',
    busyMessage: 'Đang chồng lớp…',
    errorEncrypted: (label) => `${label} được bảo vệ bằng mật khẩu và không thể sử dụng.`,
    errorReadFailed: (label) =>
      `${label} không đọc được. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.`,
    errorApplyGeneric: 'Không thể chồng lớp các tài liệu này.',
    unknownError: 'Lỗi không xác định.',
  },
}

/** Charge un côté (fichier + nombre de pages), avec messages d'erreur dédiés à ce côté. */
async function loadSide(file: File, label: string, t: Copy): Promise<SideInfo> {
  try {
    const doc = await loadPdf(await readFileBytes(file))
    return { file, pageCount: doc.getPageCount() }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e)
    if (/encrypted/i.test(msg)) throw new Error(t.errorEncrypted(label))
    throw new Error(t.errorReadFailed(label))
  }
}

/** Colonne de dépôt d'un côté (base ou calque). */
function SideColumn({
  title,
  side,
  icon,
  onFiles,
  t,
}: {
  title: string
  side: SideInfo | null
  icon: 'file' | 'layers'
  onFiles: (files: File[]) => void
  t: Copy
}) {
  const Icon = icon === 'layers' ? Layers : FileText
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold text-ink-900">{title}</p>
      <FileDropzone
        accept="application/pdf"
        onFiles={onFiles}
        label={side ? t.dropReplace : t.dropInitial}
        hint={t.dropHint}
        compact={!!side}
      />
      {side && (
        <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
          <Icon className="size-4 shrink-0 text-gold-500" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink-900">{side.file.name}</p>
            <p className="text-xs text-ink-500">{t.fileInfo(side.pageCount)}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default function OverlayPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [base, setBase] = useState<SideInfo | null>(null)
  const [layer, setLayer] = useState<SideInfo | null>(null)
  const [position, setPosition] = useState<Position>('dessus')
  const [layerMode, setLayerMode] = useState<LayerMode>('repeter')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  const onBaseFiles = async ([file]: File[]) => {
    if (!file) return
    try {
      setBase(await loadSide(file, t.baseSubject, t))
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : t.unknownError)
    }
  }

  const onLayerFiles = async ([file]: File[]) => {
    if (!file) return
    try {
      const info = await loadSide(file, t.layerSubject, t)
      setLayer(info)
      if (info.pageCount <= 1) setLayerMode('repeter')
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : t.unknownError)
    }
  }

  const reset = () => {
    setBase(null)
    setLayer(null)
    setPosition('dessus')
    setLayerMode('repeter')
    setResult(null)
    setError('')
    setState('idle')
  }

  const apply = async () => {
    if (!base || !layer) return
    setState('working')
    setError('')
    try {
      const { PDFDocument } = await chargerPdfLib()
      const layerDoc = await loadPdf(await readFileBytes(layer.file))
      const layerPages = layerDoc.getPages()

      const pickLayerPage = (i: number): PDFPage | null => {
        if (layerMode === 'repeter' || layerPages.length <= 1) return layerPages[0] ?? null
        return layerPages[i] ?? null
      }

      let out: Uint8Array

      if (position === 'dessus') {
        // Le calque se dessine directement par-dessus le contenu déjà présent
        // sur chaque page : les commandes de dessin ajoutées en dernier se
        // peignent au-dessus des précédentes.
        const baseDoc = await loadPdf(await readFileBytes(base.file))
        const basePages = baseDoc.getPages()
        for (let i = 0; i < basePages.length; i++) {
          const layerPage = pickLayerPage(i)
          if (!layerPage) continue
          const embedded = await baseDoc.embedPage(layerPage)
          const { width, height } = basePages[i].getSize()
          const { width: lw, height: lh } = layerPage.getSize()
          const scale = Math.min(width / lw, height / lh)
          const dw = lw * scale
          const dh = lh * scale
          basePages[i].drawPage(embedded, {
            x: (width - dw) / 2,
            y: (height - dh) / 2,
            xScale: scale,
            yScale: scale,
          })
        }
        out = await savePdf(baseDoc)
      } else {
        // « En dessous » : pdf-lib ne sait pas insérer un dessin sous le
        // contenu déjà présent sur une page existante. On reconstruit donc
        // chaque page dans un nouveau document, dans l'ordre calque puis
        // contenu — les deux pages étant embarquées via embedPage — pour que
        // le calque apparaisse visuellement en dessous du contenu d'origine.
        const baseDoc = await loadPdf(await readFileBytes(base.file))
        const basePages = baseDoc.getPages()
        const newDoc = await PDFDocument.create()
        for (let i = 0; i < basePages.length; i++) {
          const { width, height } = basePages[i].getSize()
          const newPage = newDoc.addPage([width, height])

          const layerPage = pickLayerPage(i)
          if (layerPage) {
            const embeddedLayer = await newDoc.embedPage(layerPage)
            const { width: lw, height: lh } = layerPage.getSize()
            const scale = Math.min(width / lw, height / lh)
            const dw = lw * scale
            const dh = lh * scale
            newPage.drawPage(embeddedLayer, {
              x: (width - dw) / 2,
              y: (height - dh) / 2,
              xScale: scale,
              yScale: scale,
            })
          }

          // Contenu d'origine réintégré tel quel, par-dessus le calque.
          const embeddedContent = await newDoc.embedPage(basePages[i])
          newPage.drawPage(embeddedContent, { x: 0, y: 0, xScale: 1, yScale: 1 })
        }
        out = await newDoc.save({ useObjectStreams: true })
      }

      setResult(out)
      setState('done')
    } catch (e) {
      const msg = e instanceof Error ? e.message : ''
      setError(/encrypted/i.test(msg) ? t.errorEncrypted(t.baseSubject) : t.errorApplyGeneric)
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

  if (state === 'done' && result && base) {
    const filename = `superpose-${baseName(base.file.name)}.pdf`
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
        <div className="flex flex-col gap-6 sm:flex-row">
          <div className="flex-1">
            <SideColumn title={t.baseLabel} side={base} icon="file" onFiles={onBaseFiles} t={t} />
          </div>
          <div className="flex-1">
            <SideColumn
              title={t.layerLabel}
              side={layer}
              icon="layers"
              onFiles={onLayerFiles}
              t={t}
            />
          </div>
        </div>

        {error && <ErrorNote message={error} />}

        {base && layer && (
          <div className="flex flex-col">
            <OptionRow label={t.positionField} hint={t.positionHint}>
              <SegmentedControl
                value={position}
                onChange={setPosition}
                options={[
                  { value: 'dessus', label: t.positionAbove },
                  { value: 'dessous', label: t.positionBelow },
                ]}
              />
            </OptionRow>

            {layer.pageCount > 1 && (
              <OptionRow label={t.layerModeField} hint={t.layerModeHint}>
                <SegmentedControl
                  value={layerMode}
                  onChange={setLayerMode}
                  options={[
                    { value: 'repeter', label: t.layerModeRepeat },
                    { value: 'page-a-page', label: t.layerModePageByPage },
                  ]}
                />
              </OptionRow>
            )}
          </div>
        )}

        {base && layer && (
          <Button onClick={apply} className="bouton-final self-center">
            {t.applyButton}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
