import { useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileX2, Loader2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  estErreurMotDePasse,
  formatBytes,
  readFileBytes,
  renderThumbnails,
} from '../../lib/pdf'
import {
  SENSIBILITE_BLANCHE_DEFAUT,
  SENSIBILITE_BLANCHE_MAX,
  SENSIBILITE_BLANCHE_MIN,
  estAnnulation,
  estPageBlanche,
  mesurerEncre,
  retirerPages,
  type MesureEncre,
} from '../../lib/scanTools'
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

const tool = getTool('pages-blanches')!

/**
 * Le curseur suit une échelle logarithmique : les seuils utiles s'étagent de
 * 0,01 % à 2 %, et une échelle linéaire écraserait toute la zone intéressante
 * (le bruit d'un scanner) dans les premiers pixels de la glissière.
 */
const RAPPORT_SENSIBILITE = SENSIBILITE_BLANCHE_MAX / SENSIBILITE_BLANCHE_MIN
const curseurVersSensibilite = (v: number): number =>
  SENSIBILITE_BLANCHE_MIN * RAPPORT_SENSIBILITE ** (v / 100)
const sensibiliteVersCurseur = (s: number): number =>
  (100 * Math.log(s / SENSIBILITE_BLANCHE_MIN)) / Math.log(RAPPORT_SENSIBILITE)

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  analysing: string
  pageInfo: (current: number, total: number) => string
  cancel: string
  sensitivityLabel: string
  sensitivityHint: string
  sensitivityValue: (pct: string) => string
  detected: (n: number) => string
  detectedNone: string
  selected: (n: number) => string
  keptWarning: string
  blankBadge: string
  inkLabel: (pct: string) => string
  pageAlt: (n: number) => string
  removeButton: (n: number) => string
  busyMessage: string
  note: string
  errorEncrypted: string
  errorOpen: string
  errorExport: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF scanné ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    analysing: 'Analyse des pages…',
    pageInfo: (current, total) => `Page ${current} sur ${total}`,
    cancel: 'Annuler l’analyse',
    sensitivityLabel: 'Sensibilité',
    sensitivityHint:
      'Part de la page qui peut être encrée sans qu’elle cesse d’être considérée comme blanche. Augmentez-la si des pages presque vides ne sont pas repérées.',
    sensitivityValue: (pct) => `jusqu’à ${pct} % d’encre`,
    detected: (n) => `${n} page${n > 1 ? 's' : ''} repérée${n > 1 ? 's' : ''} comme blanche${n > 1 ? 's' : ''}`,
    detectedNone: 'Aucune page blanche repérée à cette sensibilité.',
    selected: (n) => `${n} cochée${n > 1 ? 's' : ''} pour suppression`,
    keptWarning: 'Au moins une page doit rester dans le document.',
    blankBadge: 'Blanche',
    inkLabel: (pct) => `${pct} % d’encre`,
    pageAlt: (n) => `Page ${n}`,
    removeButton: (n) => `Supprimer ${n} page${n > 1 ? 's' : ''}`,
    busyMessage: 'Création du PDF sans les pages blanches…',
    note: 'Les pages conservées sont recopiées telles quelles : ni rastérisation, ni recompression, ni perte de texte.',
    errorEncrypted: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    errorOpen: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorExport: 'Impossible de produire le document. Réessayez.',
  },
  de: {
    dropLabel: 'Gescanntes PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    analysing: 'Seiten werden analysiert…',
    pageInfo: (current, total) => `Seite ${current} von ${total}`,
    cancel: 'Analyse abbrechen',
    sensitivityLabel: 'Empfindlichkeit',
    sensitivityHint:
      'Anteil der Seite, der bedruckt sein darf, ohne dass sie als leer gilt. Erhöhen Sie ihn, wenn fast leere Seiten nicht erkannt werden.',
    sensitivityValue: (pct) => `bis ${pct} % Farbe`,
    detected: (n) => `${n} Seite${n > 1 ? 'n' : ''} als leer erkannt`,
    detectedNone: 'Bei dieser Empfindlichkeit wurde keine leere Seite erkannt.',
    selected: (n) => `${n} zum Löschen angekreuzt`,
    keptWarning: 'Mindestens eine Seite muss im Dokument bleiben.',
    blankBadge: 'Leer',
    inkLabel: (pct) => `${pct} % Farbe`,
    pageAlt: (n) => `Seite ${n}`,
    removeButton: (n) => `${n} Seite${n > 1 ? 'n' : ''} löschen`,
    busyMessage: 'PDF ohne die leeren Seiten wird erstellt…',
    note: 'Die erhaltenen Seiten werden unverändert übernommen: keine Rasterung, keine Neukomprimierung, kein Textverlust.',
    errorEncrypted: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    errorOpen: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    errorExport: 'Das Dokument kann nicht erstellt werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabel: 'Depositi qui il Suo PDF scansionato',
    dropLabelReplace: 'Sostituisca il PDF',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    analysing: 'Analisi delle pagine in corso…',
    pageInfo: (current, total) => `Pagina ${current} di ${total}`,
    cancel: 'Annullare l’analisi',
    sensitivityLabel: 'Sensibilità',
    sensitivityHint:
      'Quota della pagina che può essere inchiostrata senza che cessi di essere considerata bianca. La aumenti se pagine quasi vuote non vengono rilevate.',
    sensitivityValue: (pct) => `fino al ${pct} % di inchiostro`,
    detected: (n) => `${n} ${n > 1 ? 'pagine rilevate come bianche' : 'pagina rilevata come bianca'}`,
    detectedNone: 'Nessuna pagina bianca rilevata con questa sensibilità.',
    selected: (n) => `${n} ${n > 1 ? 'selezionate' : 'selezionata'} per l’eliminazione`,
    keptWarning: 'Almeno una pagina deve restare nel documento.',
    blankBadge: 'Bianca',
    inkLabel: (pct) => `${pct} % di inchiostro`,
    pageAlt: (n) => `Pagina ${n}`,
    removeButton: (n) => `Eliminare ${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    busyMessage: 'Creazione del PDF senza le pagine bianche…',
    note: 'Le pagine conservate vengono ricopiate tali e quali: nessuna rasterizzazione, nessuna ricompressione, nessuna perdita di testo.',
    errorEncrypted: 'Questo PDF è protetto da password e non può essere aperto.',
    errorOpen: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    errorExport: 'Impossibile produrre il documento. Riprovi.',
  },
  en: {
    dropLabel: 'Drop your scanned PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    analysing: 'Analysing the pages…',
    pageInfo: (current, total) => `Page ${current} of ${total}`,
    cancel: 'Cancel the analysis',
    sensitivityLabel: 'Sensitivity',
    sensitivityHint:
      'How much of a page may carry ink and still count as blank. Raise it if nearly empty pages are not picked up.',
    sensitivityValue: (pct) => `up to ${pct} % ink`,
    detected: (n) => `${n} page${n > 1 ? 's' : ''} detected as blank`,
    detectedNone: 'No blank page found at this sensitivity.',
    selected: (n) => `${n} ticked for removal`,
    keptWarning: 'At least one page must remain in the document.',
    blankBadge: 'Blank',
    inkLabel: (pct) => `${pct} % ink`,
    pageAlt: (n) => `Page ${n}`,
    removeButton: (n) => `Remove ${n} page${n > 1 ? 's' : ''}`,
    busyMessage: 'Building the PDF without the blank pages…',
    note: 'Kept pages are copied as they are: no rasterisation, no recompression, no text lost.',
    errorEncrypted: 'This PDF is password-protected and cannot be opened.',
    errorOpen: 'This file cannot be opened. Check that it is a valid PDF.',
    errorExport: 'The document cannot be produced. Try again.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF escaneado',
    dropLabelReplace: 'Reemplazar el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    analysing: 'Analizando las páginas…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    cancel: 'Cancelar el análisis',
    sensitivityLabel: 'Sensibilidad',
    sensitivityHint:
      'Parte de la página que puede llevar tinta sin dejar de considerarse en blanco. Auméntela si páginas casi vacías no se detectan.',
    sensitivityValue: (pct) => `hasta ${pct} % de tinta`,
    detected: (n) => `${n} página${n !== 1 ? 's' : ''} detectada${n !== 1 ? 's' : ''} como en blanco`,
    detectedNone: 'No se ha detectado ninguna página en blanco con esta sensibilidad.',
    selected: (n) => `${n} marcada${n !== 1 ? 's' : ''} para eliminar`,
    keptWarning: 'Al menos una página debe permanecer en el documento.',
    blankBadge: 'En blanco',
    inkLabel: (pct) => `${pct} % de tinta`,
    pageAlt: (n) => `Página ${n}`,
    removeButton: (n) => `Eliminar ${n} página${n !== 1 ? 's' : ''}`,
    busyMessage: 'Creando el PDF sin las páginas en blanco…',
    note: 'Las páginas conservadas se copian tal cual: sin rasterización, sin recompresión, sin pérdida de texto.',
    errorEncrypted: 'Este PDF está protegido con contraseña y no se puede abrir.',
    errorOpen: 'No se puede abrir este archivo. Compruebe que se trate de un PDF válido.',
    errorExport: 'No se puede generar el documento. Vuelva a intentarlo.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF digitalizado',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    analysing: 'Analisando as páginas…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    cancel: 'Cancelar a análise',
    sensitivityLabel: 'Sensibilidade',
    sensitivityHint:
      'Parte da página que pode conter tinta e ainda ser considerada em branco. Aumente-a se páginas quase vazias não forem detectadas.',
    sensitivityValue: (pct) => `até ${pct} % de tinta`,
    detected: (n) => `${n} ${n !== 1 ? 'páginas detectadas' : 'página detectada'} como em branco`,
    detectedNone: 'Nenhuma página em branco detectada com esta sensibilidade.',
    selected: (n) => `${n} ${n !== 1 ? 'marcadas' : 'marcada'} para exclusão`,
    keptWarning: 'Pelo menos uma página deve permanecer no documento.',
    blankBadge: 'Em branco',
    inkLabel: (pct) => `${pct} % de tinta`,
    pageAlt: (n) => `Página ${n}`,
    removeButton: (n) => `Excluir ${n} página${n !== 1 ? 's' : ''}`,
    busyMessage: 'Criando o PDF sem as páginas em branco…',
    note: 'As páginas mantidas são copiadas como estão: sem rasterização, sem recompressão, sem perda de texto.',
    errorEncrypted: 'Este PDF está protegido por senha e não pode ser aberto.',
    errorOpen: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    errorExport: 'Não foi possível gerar o documento. Tente novamente.',
  },
  hi: {
    dropLabel: 'अपनी स्कैन की हुई PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    analysing: 'पृष्ठों का विश्लेषण हो रहा है…',
    pageInfo: (current, total) => `पृष्ठ ${current} / ${total}`,
    cancel: 'विश्लेषण रद्द करें',
    sensitivityLabel: 'संवेदनशीलता',
    sensitivityHint:
      'पृष्ठ का वह हिस्सा जिस पर स्याही हो सकती है और फिर भी पृष्ठ खाली माना जाए। अगर लगभग खाली पृष्ठ नहीं पकड़े जा रहे, तो इसे बढ़ाएँ।',
    sensitivityValue: (pct) => `${pct}% तक स्याही`,
    detected: (n) => `${n} पृष्ठ खाली पाए गए`,
    detectedNone: 'इस संवेदनशीलता पर कोई खाली पृष्ठ नहीं मिला।',
    selected: (n) => `${n} हटाने के लिए चुने गए`,
    keptWarning: 'दस्तावेज़ में कम से कम एक पृष्ठ रहना चाहिए।',
    blankBadge: 'खाली',
    inkLabel: (pct) => `${pct}% स्याही`,
    pageAlt: (n) => `पृष्ठ ${n}`,
    removeButton: (n) => `${n} पृष्ठ हटाएँ`,
    busyMessage: 'खाली पृष्ठों के बिना PDF बन रही है…',
    note: 'रखे गए पृष्ठ जस के तस कॉपी किए जाते हैं: न रास्टराइज़ेशन, न दोबारा कंप्रेशन, न टेक्स्ट का नुकसान।',
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    errorOpen: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorExport: 'दस्तावेज़ बनाया नहीं जा सका। फिर से कोशिश करें।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF الممسوح ضوئيًا هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    analysing: 'جارٍ تحليل الصفحات…',
    pageInfo: (current, total) => `الصفحة ${current} من ${total}`,
    cancel: 'إلغاء التحليل',
    sensitivityLabel: 'الحساسية',
    sensitivityHint:
      'النسبة التي يمكن أن يغطيها الحبر من الصفحة دون أن تتوقف عن اعتبارها فارغة. ارفعها إذا لم تُكتشف صفحات شبه فارغة.',
    sensitivityValue: (pct) => `حتى ${pct}% من الحبر`,
    detected: (n) => `الصفحات التي اكتُشف أنها فارغة: ${n}`,
    detectedNone: 'لم تُكتشف أي صفحة فارغة بهذه الحساسية.',
    selected: (n) => `المحدَّد للحذف: ${n}`,
    keptWarning: 'يجب أن تبقى صفحة واحدة على الأقل في المستند.',
    blankBadge: 'فارغة',
    inkLabel: (pct) => `${pct}% من الحبر`,
    pageAlt: (n) => `الصفحة ${n}`,
    removeButton: (n) => `حذف ${formaAr(n, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}`,
    busyMessage: 'جارٍ إنشاء ملف PDF بلا الصفحات الفارغة…',
    note: 'تُنسَخ الصفحات المحتفظ بها كما هي: دون تحويل إلى نقاط، ودون إعادة ضغط، ودون فقدان للنص.',
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    errorOpen: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    errorExport: 'تعذّر إنتاج المستند. أعد المحاولة.',
  },
  th: {
    dropLabel: 'วาง PDF ที่สแกนของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    analysing: 'กำลังวิเคราะห์หน้า…',
    pageInfo: (current, total) => `หน้า ${current} จาก ${total}`,
    cancel: 'ยกเลิกการวิเคราะห์',
    sensitivityLabel: 'ความไว',
    sensitivityHint:
      'สัดส่วนของหน้าที่มีหมึกได้โดยยังนับว่าเป็นหน้าว่าง เพิ่มค่านี้หากหน้าที่แทบว่างไม่ถูกตรวจพบ',
    sensitivityValue: (pct) => `มีหมึกได้ถึง ${pct}%`,
    detected: (n) => `ตรวจพบ ${n} หน้าที่ว่าง`,
    detectedNone: 'ไม่พบหน้าว่างที่ความไวนี้',
    selected: (n) => `เลือกไว้เพื่อลบ ${n} หน้า`,
    keptWarning: 'ต้องเหลืออย่างน้อยหนึ่งหน้าในเอกสาร',
    blankBadge: 'ว่าง',
    inkLabel: (pct) => `หมึก ${pct}%`,
    pageAlt: (n) => `หน้า ${n}`,
    removeButton: (n) => `ลบ ${n} หน้า`,
    busyMessage: 'กำลังสร้าง PDF โดยไม่มีหน้าว่าง…',
    note: 'หน้าที่เก็บไว้ถูกคัดลอกตามเดิม ไม่แรสเตอร์ไรซ์ ไม่บีบอัดซ้ำ และไม่สูญเสียข้อความ',
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    errorOpen: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorExport: 'สร้างเอกสารไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabel: 'スキャンしたPDFをここにドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    analysing: 'ページを解析しています…',
    pageInfo: (current, total) => `${total}ページ中${current}ページ目`,
    cancel: '解析をキャンセル',
    sensitivityLabel: '感度',
    sensitivityHint:
      'ページのうち、インクがあっても白紙とみなす割合です。ほぼ空白のページが検出されない場合は、値を上げてください。',
    sensitivityValue: (pct) => `インク ${pct}％まで`,
    detected: (n) => `白紙と検出されたページ：${n}ページ`,
    detectedNone: 'この感度では、白紙のページは検出されませんでした。',
    selected: (n) => `削除対象：${n}ページ`,
    keptWarning: 'ドキュメントには、少なくとも1ページを残す必要があります。',
    blankBadge: '白紙',
    inkLabel: (pct) => `インク ${pct}％`,
    pageAlt: (n) => `${n}ページ`,
    removeButton: (n) => `${n}ページを削除`,
    busyMessage: '白紙を除いたPDFを作成しています…',
    note: '残すページは、そのままコピーされます。ラスター化も再圧縮もされず、テキストも失われません。',
    errorEncrypted: 'このPDFはパスワードで保護されているため、開けません。',
    errorOpen: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    errorExport: 'ドキュメントを作成できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш відсканований PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    analysing: 'Аналіз сторінок…',
    pageInfo: (current, total) => `Сторінка ${current} із ${total}`,
    cancel: 'Скасувати аналіз',
    sensitivityLabel: 'Чутливість',
    sensitivityHint:
      'Частка сторінки, яка може містити фарбу й усе ще вважатися порожньою. Збільшіть її, якщо майже порожні сторінки не виявляються.',
    sensitivityValue: (pct) => `до ${pct} % фарби`,
    detected: (n) => `Виявлено порожніх сторінок: ${n}`,
    detectedNone: 'За такої чутливості порожніх сторінок не виявлено.',
    selected: (n) => `Позначено для видалення: ${n}`,
    keptWarning: 'У документі має залишитися принаймні одна сторінка.',
    blankBadge: 'Порожня',
    inkLabel: (pct) => `${pct} % фарби`,
    pageAlt: (n) => `Сторінка ${n}`,
    removeButton: (n) => `Видалити ${n} ${formaUk(n, 'сторінку', 'сторінки', 'сторінок')}`,
    busyMessage: 'Створення PDF без порожніх сторінок…',
    note: 'Збережені сторінки копіюються як є: без растеризації, без повторного стиснення, без втрати тексту.',
    errorEncrypted: 'Цей PDF захищено паролем, і його не можна відкрити.',
    errorOpen: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    errorExport: 'Не вдалося створити документ. Спробуйте ще раз.',
  },
  ko: {
    dropLabel: '스캔한 PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    analysing: '페이지를 분석하는 중…',
    pageInfo: (current, total) => `${total}페이지 중 ${current}페이지`,
    cancel: '분석 취소',
    sensitivityLabel: '민감도',
    sensitivityHint:
      '잉크가 있어도 빈 페이지로 간주할 페이지 비율입니다. 거의 비어 있는 페이지가 감지되지 않으면 값을 높이세요.',
    sensitivityValue: (pct) => `잉크 최대 ${pct} %`,
    detected: (n) => `빈 페이지로 감지된 페이지 ${n}개`,
    detectedNone: '이 민감도로는 빈 페이지가 감지되지 않았습니다.',
    selected: (n) => `삭제하도록 표시된 페이지 ${n}개`,
    keptWarning: '문서에는 최소한 한 페이지가 남아 있어야 합니다.',
    blankBadge: '빈 페이지',
    inkLabel: (pct) => `잉크 ${pct} %`,
    pageAlt: (n) => `${n}페이지`,
    removeButton: (n) => `${n}페이지 삭제`,
    busyMessage: '빈 페이지를 뺀 PDF를 만드는 중…',
    note: '남겨진 페이지는 그대로 복사됩니다. 래스터화도, 재압축도, 텍스트 손실도 없습니다.',
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    errorOpen: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorExport: '문서를 만들 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш отсканированный PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    analysing: 'Анализ страниц…',
    pageInfo: (current, total) => `Страница ${current} из ${total}`,
    cancel: 'Отменить анализ',
    sensitivityLabel: 'Чувствительность',
    sensitivityHint:
      'Доля страницы, которая может быть покрыта чернилами, чтобы страница всё ещё считалась пустой. Увеличьте её, если почти пустые страницы не находятся.',
    sensitivityValue: (pct) => `до ${pct} % чернил`,
    detected: (n) => `Найдено пустых страниц: ${n}`,
    detectedNone: 'При такой чувствительности пустых страниц не найдено.',
    selected: (n) => `Отмечено для удаления: ${n}`,
    keptWarning: 'В документе должна остаться хотя бы одна страница.',
    blankBadge: 'Пустая',
    inkLabel: (pct) => `${pct} % чернил`,
    pageAlt: (n) => `Страница ${n}`,
    removeButton: (n) => `Удалить ${n} ${formaRu(n, 'страницу', 'страницы', 'страниц')}`,
    busyMessage: 'Создание PDF без пустых страниц…',
    note: 'Оставшиеся страницы копируются как есть: без растеризации, без повторного сжатия, без потери текста.',
    errorEncrypted: 'Этот PDF защищён паролем и не может быть открыт.',
    errorOpen: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    errorExport: 'Не удалось создать документ. Повторите попытку.',
  },
  zh: {
    dropLabel: '请把您扫描的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    analysing: '正在分析页面…',
    pageInfo: (current, total) => `第 ${current} 页，共 ${total} 页`,
    cancel: '取消分析',
    sensitivityLabel: '灵敏度',
    sensitivityHint:
      '页面上允许有多大比例被墨迹覆盖，而仍被视为空白页。如果几乎空白的页面没有被识别出来，请调高此值。',
    sensitivityValue: (pct) => `墨迹最多 ${pct}%`,
    detected: (n) => `已识别出 ${n} 个空白页`,
    detectedNone: '在此灵敏度下，没有识别出任何空白页。',
    selected: (n) => `已勾选 ${n} 页待删除`,
    keptWarning: '文档中至少要保留一页。',
    blankBadge: '空白',
    inkLabel: (pct) => `墨迹 ${pct}%`,
    pageAlt: (n) => `第 ${n} 页`,
    removeButton: (n) => `删除 ${n} 页`,
    busyMessage: '正在创建不含空白页的 PDF…',
    note: '保留的页面会原样复制：不栅格化，不重新压缩，文字也不会丢失。',
    errorEncrypted: '此 PDF 受密码保护，无法打开。',
    errorOpen: '无法打开此文件。请确认它是有效的 PDF。',
    errorExport: '无法生成文档。请重试。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój zeskanowany plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    analysing: 'Analizowanie stron…',
    pageInfo: (current, total) => `Strona ${current} z ${total}`,
    cancel: 'Anuluj analizę',
    sensitivityLabel: 'Czułość',
    sensitivityHint:
      'Część strony, która może zawierać atrament i wciąż być uznana za pustą. Zwiększ ją, jeśli prawie puste strony nie są wykrywane.',
    sensitivityValue: (pct) => `do ${pct}% atramentu`,
    detected: (n) => `${n} ${n === 1 ? 'wykryta strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'wykryte strony' : 'wykrytych stron'} jako puste`,
    detectedNone: 'Przy tej czułości nie wykryto żadnej pustej strony.',
    selected: (n) => `${n} ${n === 1 ? 'oznaczona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'oznaczone' : 'oznaczonych'} do usunięcia`,
    keptWarning: 'Przynajmniej jedna strona musi pozostać w dokumencie.',
    blankBadge: 'Pusta',
    inkLabel: (pct) => `${pct}% atramentu`,
    pageAlt: (n) => `Strona ${n}`,
    removeButton: (n) => `Usuń ${n} ${n === 1 ? 'stronę' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    busyMessage: 'Tworzenie pliku PDF bez pustych stron…',
    note: 'Zachowane strony są kopiowane w niezmienionej postaci: bez rasteryzacji, bez ponownej kompresji, bez utraty tekstu.',
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    errorOpen: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    errorExport: 'Nie udało się utworzyć dokumentu. Spróbuj ponownie.',
  },
  tr: {
    dropLabel: 'Taranmış PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    analysing: 'Sayfalar inceleniyor…',
    pageInfo: (current, total) => `${total} sayfadan ${current}.`,
    cancel: 'Analizi iptal et',
    sensitivityLabel: 'Duyarlılık',
    sensitivityHint:
      'Sayfanın, hâlâ boş sayılabilecek kadar mürekkep içerebilen bölümü. Neredeyse boş sayfalar tespit edilmiyorsa değerini artırın.',
    sensitivityValue: (pct) => `en fazla %${pct} mürekkep`,
    detected: (n) => `${n} sayfa boş olarak tespit edildi`,
    detectedNone: 'Bu duyarlılıkla boş sayfa tespit edilmedi.',
    selected: (n) => `${n} silinmek üzere işaretlendi`,
    keptWarning: 'Belgede en az bir sayfa kalmalıdır.',
    blankBadge: 'Boş',
    inkLabel: (pct) => `%${pct} mürekkep`,
    pageAlt: (n) => `Sayfa ${n}`,
    removeButton: (n) => `${n} sayfayı sil`,
    busyMessage: 'Boş sayfalar olmadan PDF oluşturuluyor…',
    note: 'Tutulan sayfalar oldukları gibi kopyalanır: görüntüye dönüştürme yok, yeniden sıkıştırma yok, metin kaybı yok.',
    errorEncrypted: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    errorOpen: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    errorExport: 'Belge oluşturulamadı. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabel: 'Letakkan PDF hasil pindai Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: () => 'halaman',
    analysing: 'Menganalisis halaman…',
    pageInfo: (current, total) => `Halaman ${current} dari ${total}`,
    cancel: 'Batalkan analisis',
    sensitivityLabel: 'Sensitivitas',
    sensitivityHint:
      'Bagian halaman yang boleh mengandung tinta dan tetap dianggap kosong. Naikkan nilainya jika halaman yang hampir kosong tidak terdeteksi.',
    sensitivityValue: (pct) => `hingga ${pct} % tinta`,
    detected: (n) => `${n} halaman terdeteksi sebagai kosong`,
    detectedNone: 'Tidak ada halaman kosong yang terdeteksi dengan sensitivitas ini.',
    selected: (n) => `${n} ditandai untuk dihapus`,
    keptWarning: 'Setidaknya satu halaman harus tetap ada dalam dokumen.',
    blankBadge: 'Kosong',
    inkLabel: (pct) => `${pct} % tinta`,
    pageAlt: (n) => `Halaman ${n}`,
    removeButton: (n) => `Hapus ${n} halaman`,
    busyMessage: 'Membuat PDF tanpa halaman kosong…',
    note: 'Halaman yang dipertahankan disalin apa adanya: tanpa rasterisasi, tanpa kompresi ulang, tanpa kehilangan teks.',
    errorEncrypted: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    errorOpen: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    errorExport: 'Dokumen ini tidak dapat dihasilkan. Coba lagi.',
  },
  nl: {
    dropLabel: 'Sleep uw gescande PDF hierheen',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    analysing: 'Pagina’s worden geanalyseerd…',
    pageInfo: (current, total) => `Pagina ${current} van ${total}`,
    cancel: 'Analyse annuleren',
    sensitivityLabel: 'Gevoeligheid',
    sensitivityHint:
      'Het deel van de pagina dat inkt mag bevatten en toch als blanco wordt beschouwd. Verhoog dit als bijna lege pagina’s niet worden gevonden.',
    sensitivityValue: (pct) => `tot ${pct} % inkt`,
    detected: (n) => `${n} ${n !== 1 ? 'pagina’s gevonden' : 'pagina gevonden'} als blanco`,
    detectedNone: 'Geen enkele blanco pagina gevonden bij deze gevoeligheid.',
    selected: (n) => `${n} aangevinkt voor verwijdering`,
    keptWarning: 'Er moet minstens één pagina in het document blijven.',
    blankBadge: 'Blanco',
    inkLabel: (pct) => `${pct} % inkt`,
    pageAlt: (n) => `Pagina ${n}`,
    removeButton: (n) => `${n} pagina${n !== 1 ? '’s' : ''} verwijderen`,
    busyMessage: 'PDF zonder de blanco pagina’s wordt aangemaakt…',
    note: 'De behouden pagina’s worden precies zo gekopieerd: geen rasterisatie, geen hercompressie, geen tekstverlies.',
    errorEncrypted: 'Dit PDF-bestand is beveiligd met een wachtwoord en kan niet worden geopend.',
    errorOpen: 'Dit bestand kan niet worden geopend. Controleer of het om een geldig PDF-bestand gaat.',
    errorExport: 'Het document kan niet worden gegenereerd. Probeer het opnieuw.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF đã quét của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: () => 'trang',
    analysing: 'Đang phân tích các trang…',
    pageInfo: (current, total) => `Trang ${current} trên ${total}`,
    cancel: 'Hủy phân tích',
    sensitivityLabel: 'Độ nhạy',
    sensitivityHint:
      'Tỷ lệ phần trang có thể chứa mực mà vẫn được coi là trắng. Hãy tăng lên nếu những trang gần như trống không được phát hiện.',
    sensitivityValue: (pct) => `lên đến ${pct} % mực`,
    detected: (n) => `${n} trang được phát hiện là trắng`,
    detectedNone: 'Không phát hiện trang trắng nào ở độ nhạy này.',
    selected: (n) => `${n} trang được chọn để xóa`,
    keptWarning: 'Phải giữ lại ít nhất một trang trong tài liệu.',
    blankBadge: 'Trắng',
    inkLabel: (pct) => `${pct} % mực`,
    pageAlt: (n) => `Trang ${n}`,
    removeButton: (n) => `Xóa ${n} trang`,
    busyMessage: 'Đang tạo tệp PDF không có các trang trắng…',
    note: 'Các trang được giữ lại được sao chép nguyên trạng: không chuyển thành ảnh, không nén lại, không mất văn bản.',
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở được.',
    errorOpen: 'Không thể mở tệp này. Hãy kiểm tra xem đây có phải là tệp PDF hợp lệ không.',
    errorExport: 'Không thể tạo tài liệu này. Hãy thử lại.',
  },
}

export default function BlankPages() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [mesures, setMesures] = useState<MesureEncre[]>([])
  const [vignettes, setVignettes] = useState<(string | null)[]>([])
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [sensibilite, setSensibilite] = useState(SENSIBILITE_BLANCHE_DEFAUT)
  /** Cases décochées ou cochées à la main : elles priment sur la détection. */
  const [overrides, setOverrides] = useState<Map<number, boolean>>(new Map())
  const [result, setResult] = useState<Uint8Array | null>(null)

  const bytesRef = useRef<Uint8Array | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const formatPct = (x: number): string =>
    (x * 100).toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 3 })

  const aSupprimer = useMemo(() => {
    const set = new Set<number>()
    for (const m of mesures) {
      const auto = estPageBlanche(m, sensibilite)
      if (overrides.get(m.index) ?? auto) set.add(m.index)
    }
    return set
  }, [mesures, sensibilite, overrides])

  const detectees = useMemo(
    () => mesures.filter((m) => estPageBlanche(m, sensibilite)).length,
    [mesures, sensibilite],
  )

  const reset = () => {
    abortRef.current?.abort()
    abortRef.current = null
    bytesRef.current = null
    setFileMeta(null)
    setMesures([])
    setVignettes([])
    setOverrides(new Map())
    setSensibilite(SENSIBILITE_BLANCHE_DEFAUT)
    setResult(null)
    setError('')
    setProgress({ current: 0, total: 0 })
    setState('idle')
  }

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setError('')
    setResult(null)
    setMesures([])
    setVignettes([])
    setOverrides(new Map())
    const controleur = new AbortController()
    abortRef.current = controleur
    setState('working')
    try {
      const bytes = await readFileBytes(file)
      bytesRef.current = bytes
      setFileMeta({ name: file.name, size: file.size })
      const m = await mesurerEncre(bytes, {
        signal: controleur.signal,
        onProgress: (current, total) => setProgress({ current, total }),
      })
      setMesures(m)
      setVignettes(new Array(m.length).fill(null))
      setState('ready')
      // Vignettes après l'analyse : la grille s'affiche tout de suite, les
      // images arrivent ensuite sans bloquer la lecture des résultats.
      void renderThumbnails(bytes, {
        onOne: (index, dataUrl) =>
          setVignettes((prev) => {
            const next = [...prev]
            next[index] = dataUrl
            return next
          }),
      }).catch(() => {
        /* Vignettes indisponibles : la sélection reste utilisable sans elles. */
      })
    } catch (e) {
      if (estAnnulation(e)) {
        reset()
        return
      }
      setError(estErreurMotDePasse(e) ? t.errorEncrypted : t.errorOpen)
      setState('idle')
    }
  }

  const basculer = (index: number) => {
    setOverrides((prev) => {
      const next = new Map(prev)
      next.set(index, !aSupprimer.has(index))
      return next
    })
  }

  const exporter = async () => {
    const bytes = bytesRef.current
    if (!bytes || aSupprimer.size === 0) return
    setState('working')
    setProgress({ current: 0, total: 0 })
    setError('')
    try {
      setResult(await retirerPages(bytes, aSupprimer))
      setState('done')
    } catch (e) {
      setError(estErreurMotDePasse(e) ? t.errorEncrypted : t.errorExport)
      setState('ready')
    }
  }

  const restantes = mesures.length - aSupprimer.size
  const peutExporter = aSupprimer.size > 0 && restantes > 0

  if (state === 'working' && mesures.length === 0 && fileMeta) {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-vellum-100 px-8 py-14 text-center">
          <Loader2 className="size-8 animate-spin text-gold-500" />
          <p className="text-sm font-medium text-ink-700">{t.analysing}</p>
          {progress.total > 0 && (
            <p className="text-xs text-ink-500">{t.pageInfo(progress.current, progress.total)}</p>
          )}
          <button
            onClick={() => abortRef.current?.abort()}
            className="cursor-pointer text-xs font-medium text-ink-500 underline underline-offset-4 transition hover:text-ink-900"
          >
            {t.cancel}
          </button>
        </div>
      </ToolShell>
    )
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `${baseName(fileMeta.name)}-sans-pages-blanches.pdf`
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
    <ToolShell tool={tool} wide={mesures.length > 0}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabel}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && mesures.length > 0 && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileX2 className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{fileMeta.name}</p>
                <p className="text-xs text-ink-500">
                  {formatBytes(fileMeta.size, lang)} — {mesures.length} {t.pageWord(mesures.length)}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="sensibilite-blanche"
                  className="text-sm font-semibold text-ink-900"
                >
                  {t.sensitivityLabel}
                </label>
                <p className="text-xs text-ink-500">{t.sensitivityHint}</p>
                <div className="flex items-center gap-3">
                  <input
                    id="sensibilite-blanche"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={Math.round(sensibiliteVersCurseur(sensibilite))}
                    onChange={(e) =>
                      setSensibilite(curseurVersSensibilite(Number(e.target.value)))
                    }
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink-900/15 accent-gold-500"
                  />
                  <span className="w-44 shrink-0 text-right text-xs tabular-nums text-ink-500">
                    {t.sensitivityValue(formatPct(sensibilite))}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-ink-500">
              <span className="font-semibold text-ink-900">
                {detectees > 0 ? t.detected(detectees) : t.detectedNone}
              </span>
              {aSupprimer.size > 0 && <> — {t.selected(aSupprimer.size)}</>}
            </p>

            <div className="grid max-h-[520px] grid-cols-2 gap-3 overflow-y-auto rounded-xl p-1 sm:grid-cols-3 md:grid-cols-4">
              {mesures.map((m) => {
                const coche = aSupprimer.has(m.index)
                return (
                  <button
                    key={m.index}
                    type="button"
                    onClick={() => basculer(m.index)}
                    aria-pressed={coche}
                    className={`relative flex cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition ${
                      coche
                        ? 'border-gold-400 bg-gold-400/10 ring-2 ring-gold-400/40'
                        : 'border-ink-900/10 bg-vellum-100/60 hover:border-ink-900/25'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full bg-vellum-200">
                      <span className="absolute left-1.5 top-1.5 z-10 rounded-full bg-ink-900/80 px-2 py-0.5 text-[10px] font-semibold text-vellum-50">
                        {m.index + 1}
                      </span>
                      {coche && (
                        <span className="absolute right-1.5 top-1.5 z-10 rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-semibold text-ink-900">
                          {t.blankBadge}
                        </span>
                      )}
                      {vignettes[m.index] ? (
                        <img
                          src={vignettes[m.index]!}
                          alt={t.pageAlt(m.index + 1)}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Loader2 className="size-5 animate-spin text-ink-500/40" />
                        </div>
                      )}
                    </div>
                    <p className="px-2 py-1.5 text-[11px] tabular-nums text-ink-500">
                      {t.inkLabel(formatPct(m.ratioEncre))}
                    </p>
                  </button>
                )
              })}
            </div>

            {!peutExporter && aSupprimer.size > 0 && <ErrorNote message={t.keptWarning} />}

            <p className="text-xs leading-relaxed text-ink-500">{t.note}</p>

            <Button onClick={exporter} disabled={!peutExporter} className="bouton-final self-center">
              {t.removeButton(aSupprimer.size)}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
