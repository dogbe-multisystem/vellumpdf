import { useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Loader2, RotateCcwSquare } from 'lucide-react'
import type { Worker } from 'tesseract.js'
import { getTool } from '../../lib/tools'
import { LANGS, langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  estErreurMotDePasse,
  formatBytes,
  readFileBytes,
  renderThumbnails,
} from '../../lib/pdf'
import { createOcrWorker, ocrLangParDefaut } from '../../lib/ocr'
import {
  analyserOrientations,
  appliquerRotations,
  corrigerInclinaisons,
  estAnnulation,
  type Orientation,
  type PropositionOrientation,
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

const tool = getTool('redresser')!

/** Rotations proposées dans l'ordre du cycle déclenché par un clic. */
const CYCLE: Orientation[] = [0, 90, 180, 270]

/**
 * Facteur d'échelle appliqué aux aperçus tournés d'un quart de tour : la
 * vignette occupe un cadre au format 3/4, et une rotation de 90° y ferait
 * déborder la page si on ne la réduisait pas d'autant.
 */
const ECHELLE_QUART = 0.75

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  analysing: string
  pageInfo: (current: number, total: number) => string
  cancel: string
  summary: (aRedresser: number, total: number) => string
  summaryNone: string
  clickHint: string
  sourceStructure: string
  sourceOcr: string
  sourceNone: string
  angleLabel: (deg: number) => string
  upright: string
  pageAlt: (n: number) => string
  applyButton: (n: number) => string
  applyNothing: string
  busyMessage: string
  note: string
  skewToggle: string
  noteSkew: string
  honesty: string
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
    analysing: 'Recherche du bon sens de lecture…',
    pageInfo: (current, total) => `Page ${current} sur ${total}`,
    cancel: 'Annuler l’analyse',
    summary: (aRedresser, total) =>
      `${aRedresser} page${aRedresser > 1 ? 's' : ''} à redresser sur ${total}`,
    summaryNone: 'Toutes les pages semblent déjà dans le bon sens.',
    clickHint: 'Cliquez sur une vignette pour faire tourner la page d’un quart de tour.',
    sourceStructure: 'Lignes de texte',
    sourceOcr: 'Reconnaissance de texte',
    sourceNone: 'Pas de texte repéré',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Inchangée',
    pageAlt: (n) => `Page ${n}`,
    applyButton: (n) => `Redresser ${n} page${n > 1 ? 's' : ''}`,
    applyNothing: 'Aucune page à redresser',
    busyMessage: 'Application des rotations…',
    note: 'La rotation est une consigne d’affichage inscrite dans le PDF : le contenu n’est ni rastérisé ni recompressé, et l’opération reste réversible.',
    skewToggle: 'Corriger aussi l’inclinaison des pages penchées',
    noteSkew: 'La correction d’inclinaison fait pivoter le contenu de la page de quelques degrés dans le PDF lui-même : rien n’est rastérisé, le texte reste sélectionnable, et les coins du scan qui dépassent sont rognés.',
    honesty:
      'Une page sans texte — photo, illustration, page vierge — n’offre aucune ligne à mesurer : VellumPDF la laisse telle quelle plutôt que de deviner. Vous pouvez toujours la tourner à la main.',
    errorEncrypted: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    errorOpen: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorExport: 'Impossible de produire le document. Réessayez.',
  },
  de: {
    dropLabel: 'Gescanntes PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    analysing: 'Die richtige Leserichtung wird gesucht…',
    pageInfo: (current, total) => `Seite ${current} von ${total}`,
    cancel: 'Analyse abbrechen',
    summary: (aRedresser, total) =>
      `${aRedresser} von ${total} Seite${total > 1 ? 'n' : ''} auszurichten`,
    summaryNone: 'Alle Seiten scheinen bereits richtig ausgerichtet zu sein.',
    clickHint: 'Klicken Sie auf ein Vorschaubild, um die Seite um eine Vierteldrehung zu drehen.',
    sourceStructure: 'Textzeilen',
    sourceOcr: 'Texterkennung',
    sourceNone: 'Kein Text erkannt',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Unverändert',
    pageAlt: (n) => `Seite ${n}`,
    applyButton: (n) => `${n} Seite${n > 1 ? 'n' : ''} ausrichten`,
    applyNothing: 'Keine Seite auszurichten',
    busyMessage: 'Drehungen werden angewendet…',
    note: 'Die Drehung ist eine im PDF hinterlegte Anzeigeanweisung: Der Inhalt wird weder gerastert noch neu komprimiert, und der Vorgang bleibt umkehrbar.',
    skewToggle: 'Auch die Schräglage schiefer Seiten korrigieren',
    noteSkew: 'Die Schräglagenkorrektur dreht den Seiteninhalt im PDF selbst um einige Grad: Nichts wird gerastert, der Text bleibt markierbar, und überstehende Ecken des Scans werden beschnitten.',
    honesty:
      'Eine Seite ohne Text — Foto, Illustration, leere Seite — bietet keine Zeilen zum Messen: VellumPDF lässt sie unverändert, statt zu raten. Von Hand drehen können Sie sie weiterhin.',
    errorEncrypted: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    errorOpen: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    errorExport: 'Das Dokument kann nicht erstellt werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabel: 'Depositi qui il Suo PDF scansionato',
    dropLabelReplace: 'Sostituisca il PDF',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    analysing: 'Ricerca del giusto senso di lettura…',
    pageInfo: (current, total) => `Pagina ${current} di ${total}`,
    cancel: 'Annullare l’analisi',
    summary: (aRedresser, total) =>
      `${aRedresser} ${aRedresser > 1 ? 'pagine da raddrizzare' : 'pagina da raddrizzare'} su ${total}`,
    summaryNone: 'Tutte le pagine sembrano già orientate correttamente.',
    clickHint: 'Clicchi su un’anteprima per ruotare la pagina di un quarto di giro.',
    sourceStructure: 'Righe di testo',
    sourceOcr: 'Riconoscimento del testo',
    sourceNone: 'Nessun testo rilevato',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Invariata',
    pageAlt: (n) => `Pagina ${n}`,
    applyButton: (n) => `Raddrizzare ${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    applyNothing: 'Nessuna pagina da raddrizzare',
    busyMessage: 'Applicazione delle rotazioni in corso…',
    note: 'La rotazione è un’istruzione di visualizzazione iscritta nel PDF: il contenuto non viene né rasterizzato né ricompresso, e l’operazione resta reversibile.',
    skewToggle: 'Correggere anche l’inclinazione delle pagine storte',
    noteSkew: 'La correzione dell’inclinazione ruota il contenuto della pagina di qualche grado direttamente nel PDF: nulla viene rasterizzato, il testo resta selezionabile e gli angoli della scansione che sporgono vengono ritagliati.',
    honesty:
      'Una pagina senza testo — foto, illustrazione, pagina bianca — non offre righe da misurare: VellumPDF la lascia invariata invece di tirare a indovinare. Può sempre ruotarla a mano.',
    errorEncrypted: 'Questo PDF è protetto da password e non può essere aperto.',
    errorOpen: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    errorExport: 'Impossibile produrre il documento. Riprovi.',
  },
  en: {
    dropLabel: 'Drop your scanned PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    analysing: 'Working out the reading direction…',
    pageInfo: (current, total) => `Page ${current} of ${total}`,
    cancel: 'Cancel the analysis',
    summary: (aRedresser, total) =>
      `${aRedresser} of ${total} page${total > 1 ? 's' : ''} to straighten`,
    summaryNone: 'Every page already looks the right way up.',
    clickHint: 'Click a thumbnail to turn that page a quarter turn.',
    sourceStructure: 'Text lines',
    sourceOcr: 'Text recognition',
    sourceNone: 'No text found',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Unchanged',
    pageAlt: (n) => `Page ${n}`,
    applyButton: (n) => `Straighten ${n} page${n > 1 ? 's' : ''}`,
    applyNothing: 'No page to straighten',
    busyMessage: 'Applying the rotations…',
    note: 'The rotation is a display instruction written into the PDF: the content is neither rasterised nor recompressed, and the change stays reversible.',
    skewToggle: 'Also correct the tilt of skewed pages',
    noteSkew: 'Tilt correction turns the page content by a few degrees inside the PDF itself: nothing is rasterised, text stays selectable, and scan corners that stick out are trimmed.',
    honesty:
      'A page without text — a photo, an illustration, a blank sheet — offers no lines to measure: VellumPDF leaves it untouched rather than guessing. You can still turn it by hand.',
    errorEncrypted: 'This PDF is password-protected and cannot be opened.',
    errorOpen: 'This file cannot be opened. Check that it is a valid PDF.',
    errorExport: 'The document cannot be produced. Try again.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF escaneado',
    dropLabelReplace: 'Reemplazar el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    analysing: 'Buscando el sentido de lectura correcto…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    cancel: 'Cancelar el análisis',
    summary: (aRedresser, total) =>
      `${aRedresser} página${aRedresser !== 1 ? 's' : ''} por enderezar de ${total}`,
    summaryNone: 'Todas las páginas ya parecen estar en el sentido correcto.',
    clickHint: 'Haga clic en una miniatura para girar esa página un cuarto de vuelta.',
    sourceStructure: 'Líneas de texto',
    sourceOcr: 'Reconocimiento de texto',
    sourceNone: 'No se detectó texto',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Sin cambios',
    pageAlt: (n) => `Página ${n}`,
    applyButton: (n) => `Enderezar ${n} página${n !== 1 ? 's' : ''}`,
    applyNothing: 'Ninguna página por enderezar',
    busyMessage: 'Aplicando las rotaciones…',
    note: 'La rotación es una instrucción de visualización inscrita en el PDF: el contenido no se rasteriza ni se recomprime, y la operación sigue siendo reversible.',
    skewToggle: 'Corregir también la inclinación de las páginas torcidas',
    noteSkew: 'La corrección de la inclinación gira el contenido de la página unos grados dentro del propio PDF: nada se rasteriza, el texto sigue siendo seleccionable y las esquinas del escaneo que sobresalen se recortan.',
    honesty:
      'Una página sin texto — foto, ilustración, página en blanco — no ofrece ninguna línea que medir: VellumPDF la deja tal cual en lugar de adivinar. Usted siempre puede girarla a mano.',
    errorEncrypted: 'Este PDF está protegido con contraseña y no puede abrirse.',
    errorOpen: 'No se puede abrir este archivo. Compruebe que se trata de un PDF válido.',
    errorExport: 'No se puede generar el documento. Vuelva a intentarlo.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF digitalizado',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    analysing: 'Procurando o sentido de leitura correto…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    cancel: 'Cancelar a análise',
    summary: (aRedresser, total) =>
      `${aRedresser} página${aRedresser !== 1 ? 's' : ''} a endireitar de ${total}`,
    summaryNone: 'Todas as páginas já parecem estar no sentido correto.',
    clickHint: 'Clique em uma miniatura para girar essa página um quarto de volta.',
    sourceStructure: 'Linhas de texto',
    sourceOcr: 'Reconhecimento de texto',
    sourceNone: 'Nenhum texto detectado',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Sem alteração',
    pageAlt: (n) => `Página ${n}`,
    applyButton: (n) => `Endireitar ${n} página${n !== 1 ? 's' : ''}`,
    applyNothing: 'Nenhuma página a endireitar',
    busyMessage: 'Aplicando as rotações…',
    note: 'A rotação é uma instrução de exibição registrada no PDF: o conteúdo não é rasterizado nem recomprimido, e a operação continua reversível.',
    skewToggle: 'Corrigir também a inclinação das páginas tortas',
    noteSkew: 'A correção da inclinação gira o conteúdo da página alguns graus dentro do próprio PDF: nada é rasterizado, o texto continua selecionável e os cantos da digitalização que sobram são cortados.',
    honesty:
      'Uma página sem texto — foto, ilustração, página em branco — não oferece nenhuma linha para medir: o VellumPDF a deixa como está em vez de adivinhar. Você sempre pode girá-la manualmente.',
    errorEncrypted: 'Este PDF está protegido por senha e não pode ser aberto.',
    errorOpen: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    errorExport: 'Não foi possível gerar o documento. Tente novamente.',
  },
  hi: {
    dropLabel: 'अपनी स्कैन की हुई PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    analysing: 'पढ़ने की सही दिशा खोजी जा रही है…',
    pageInfo: (current, total) => `पृष्ठ ${current} / ${total}`,
    cancel: 'विश्लेषण रद्द करें',
    summary: (aRedresser, total) =>
      `${total} में से ${aRedresser} पृष्ठ सीधे करने हैं`,
    summaryNone: 'सभी पृष्ठ पहले से सही दिशा में लगते हैं।',
    clickHint: 'किसी थंबनेल पर क्लिक करके पृष्ठ को चौथाई घुमाव दें।',
    sourceStructure: 'टेक्स्ट की पंक्तियाँ',
    sourceOcr: 'टेक्स्ट पहचान',
    sourceNone: 'कोई टेक्स्ट नहीं मिला',
    angleLabel: (deg) => `${deg}°`,
    upright: 'अपरिवर्तित',
    pageAlt: (n) => `पृष्ठ ${n}`,
    applyButton: (n) => `${n} पृष्ठ सीधे करें`,
    applyNothing: 'सीधा करने के लिए कोई पृष्ठ नहीं',
    busyMessage: 'घुमाव लागू किए जा रहे हैं…',
    note: 'घुमाव PDF में लिखा गया एक डिस्प्ले-निर्देश है: सामग्री न रास्टराइज़ होती है न दोबारा कंप्रेस, और यह क्रिया उलटी जा सकती है।',
    skewToggle: 'तिरछे पृष्ठों का झुकाव भी ठीक करें',
    noteSkew: 'झुकाव-सुधार पृष्ठ की सामग्री को PDF के भीतर ही कुछ डिग्री घुमा देता है: कुछ भी रास्टराइज़ नहीं होता, पाठ चयन योग्य रहता है, और स्कैन के बाहर निकले कोने काट दिए जाते हैं।',
    honesty:
      'जिस पृष्ठ में टेक्स्ट नहीं है — फ़ोटो, चित्र, खाली पृष्ठ — उसमें नापने के लिए कोई पंक्ति नहीं होती: VellumPDF अंदाज़ा लगाने के बजाय उसे जैसा है वैसा छोड़ देता है। आप उसे हमेशा हाथ से घुमा सकते हैं।',
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    errorOpen: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorExport: 'दस्तावेज़ बनाया नहीं जा सका। फिर से कोशिश करें।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF الممسوح ضوئيًا هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    analysing: 'جارٍ البحث عن اتجاه القراءة الصحيح…',
    pageInfo: (current, total) => `الصفحة ${current} من ${total}`,
    cancel: 'إلغاء التحليل',
    summary: (aRedresser, total) =>
      `الصفحات التي تحتاج إلى تصحيح: ${aRedresser} من ${total}`,
    summaryNone: 'يبدو أن جميع الصفحات في الاتجاه الصحيح بالفعل.',
    clickHint: 'انقر على صورة مصغّرة لتدوير الصفحة ربع دورة.',
    sourceStructure: 'أسطر النص',
    sourceOcr: 'التعرّف على النص',
    sourceNone: 'لم يُرصد نص',
    angleLabel: (deg) => `${deg}°`,
    upright: 'دون تغيير',
    pageAlt: (n) => `الصفحة ${n}`,
    applyButton: (n) => `تصحيح ${formaAr(n, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}`,
    applyNothing: 'لا توجد صفحة تحتاج إلى تصحيح',
    busyMessage: 'جارٍ تطبيق التدوير…',
    note: 'التدوير تعليمة عرض مكتوبة في ملف PDF: لا يُحوَّل المحتوى إلى نقاط ولا يُعاد ضغطه، وتبقى العملية قابلة للتراجع.',
    skewToggle: 'تصحيح ميل الصفحات المائلة أيضًا',
    noteSkew: 'يدير تصحيح الميل محتوى الصفحة بضع درجات داخل ملف PDF نفسه: لا يُحوَّل شيء إلى نقاط، ويبقى النص قابلًا للتحديد، وتُقصّ زوايا المسح التي تتجاوز الصفحة.',
    honesty:
      'الصفحة التي لا نص فيها — صورة أو رسم أو صفحة فارغة — لا توفّر أي سطر للقياس: يتركها VellumPDF كما هي بدل التخمين. ويمكنك دائمًا تدويرها يدويًا.',
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    errorOpen: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    errorExport: 'تعذّر إنتاج المستند. أعد المحاولة.',
  },
  th: {
    dropLabel: 'วาง PDF ที่สแกนของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    analysing: 'กำลังค้นหาทิศทางการอ่านที่ถูกต้อง…',
    pageInfo: (current, total) => `หน้า ${current} จาก ${total}`,
    cancel: 'ยกเลิกการวิเคราะห์',
    summary: (aRedresser, total) =>
      `ต้องปรับให้ตรง ${aRedresser} หน้า จากทั้งหมด ${total} หน้า`,
    summaryNone: 'ทุกหน้าดูเหมือนอยู่ในทิศทางที่ถูกต้องแล้ว',
    clickHint: 'คลิกที่ภาพขนาดย่อเพื่อหมุนหน้าหนึ่งในสี่รอบ',
    sourceStructure: 'บรรทัดข้อความ',
    sourceOcr: 'การรู้จำข้อความ',
    sourceNone: 'ไม่พบข้อความ',
    angleLabel: (deg) => `${deg}°`,
    upright: 'ไม่เปลี่ยนแปลง',
    pageAlt: (n) => `หน้า ${n}`,
    applyButton: (n) => `ปรับ ${n} หน้าให้ตรง`,
    applyNothing: 'ไม่มีหน้าที่ต้องปรับให้ตรง',
    busyMessage: 'กำลังใช้การหมุน…',
    note: 'การหมุนเป็นคำสั่งการแสดงผลที่เขียนลงใน PDF เนื้อหาไม่ถูกแรสเตอร์ไรซ์หรือบีบอัดซ้ำ และการดำเนินการนี้ย้อนกลับได้',
    skewToggle: 'แก้ความเอียงของหน้าที่เอียงด้วย',
    noteSkew: 'การแก้ความเอียงจะหมุนเนื้อหาของหน้าไม่กี่องศาภายในไฟล์ PDF เอง ไม่มีการแปลงเป็นภาพ ข้อความยังเลือกได้ และมุมของภาพสแกนที่ล้นออกมาจะถูกตัด',
    honesty:
      'หน้าที่ไม่มีข้อความ เช่น ภาพถ่าย ภาพประกอบ หรือหน้าว่าง ไม่มีบรรทัดให้วัด VellumPDF จึงคงไว้ตามเดิมแทนที่จะเดา คุณยังหมุนด้วยมือได้เสมอ',
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    errorOpen: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorExport: 'สร้างเอกสารไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabel: 'スキャンしたPDFをここにドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    analysing: '正しい読み取りの向きを調べています…',
    pageInfo: (current, total) => `${total}ページ中${current}ページ目`,
    cancel: '解析をキャンセル',
    summary: (aRedresser, total) => `${total}ページ中、${aRedresser}ページの向きを補正`,
    summaryNone: 'すべてのページが、すでに正しい向きのようです。',
    clickHint: 'サムネイルをクリックすると、そのページが90度回転します。',
    sourceStructure: 'テキスト行',
    sourceOcr: '文字認識',
    sourceNone: 'テキストは検出されませんでした',
    angleLabel: (deg) => `${deg}°`,
    upright: '変更なし',
    pageAlt: (n) => `${n}ページ`,
    applyButton: (n) => `${n}ページの向きを補正`,
    applyNothing: '補正するページはありません',
    busyMessage: '回転を適用しています…',
    note: '回転は、PDFに記録される表示上の指示です。内容はラスター化も再圧縮もされず、操作は元に戻せます。',
    skewToggle: '傾いたページの傾きも補正する',
    noteSkew: '傾き補正は、PDFの中でページの内容を数度回転させます。ラスター化はされず、テキストは選択可能なまま残り、はみ出したスキャンの角は切り取られます。',
    honesty:
      'テキストのないページ（写真、イラスト、白紙のページ）には、測る行がありません。VellumPDFは推測せず、そのままにします。手動で回転することはいつでもできます。',
    errorEncrypted: 'このPDFはパスワードで保護されているため、開けません。',
    errorOpen: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    errorExport: 'ドキュメントを作成できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш відсканований PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    analysing: 'Пошук правильного напряму читання…',
    pageInfo: (current, total) => `Сторінка ${current} із ${total}`,
    cancel: 'Скасувати аналіз',
    summary: (aRedresser, total) =>
      `Сторінок для вирівнювання: ${aRedresser} із ${total}`,
    summaryNone: 'Усі сторінки, схоже, уже в правильному напрямі.',
    clickHint: 'Натисніть на мініатюру, щоб повернути цю сторінку на чверть оберту.',
    sourceStructure: 'Рядки тексту',
    sourceOcr: 'Розпізнавання тексту',
    sourceNone: 'Текст не виявлено',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Без змін',
    pageAlt: (n) => `Сторінка ${n}`,
    applyButton: (n) => `Вирівняти ${n} ${formaUk(n, 'сторінку', 'сторінки', 'сторінок')}`,
    applyNothing: 'Немає сторінок для вирівнювання',
    busyMessage: 'Застосування поворотів…',
    note: 'Поворот — це інструкція відображення, записана в PDF: вміст не растеризується й не стискається повторно, а операція залишається оборотною.',
    skewToggle: 'Також виправити нахил перекошених сторінок',
    noteSkew: 'Виправлення нахилу повертає вміст сторінки на кілька градусів у самому PDF: нічого не растеризується, текст лишається виділюваним, а кути скану, що виступають, обрізаються.',
    honesty:
      'Сторінка без тексту (фото, ілюстрація, порожня сторінка) не має жодного рядка для вимірювання: VellumPDF залишає її як є, замість того щоб вгадувати. Ви завжди можете повернути її вручну.',
    errorEncrypted: 'Цей PDF захищено паролем, і його не можна відкрити.',
    errorOpen: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    errorExport: 'Не вдалося створити документ. Спробуйте ще раз.',
  },
  ko: {
    dropLabel: '스캔한 PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    analysing: '올바른 읽기 방향을 찾는 중…',
    pageInfo: (current, total) => `${total}페이지 중 ${current}페이지`,
    cancel: '분석 취소',
    summary: (aRedresser, total) =>
      `${total}페이지 중 ${aRedresser}페이지를 바로잡아야 합니다`,
    summaryNone: '모든 페이지가 이미 올바른 방향인 것 같습니다.',
    clickHint: '축소판을 클릭하면 해당 페이지가 90도 회전합니다.',
    sourceStructure: '텍스트 줄',
    sourceOcr: '텍스트 인식',
    sourceNone: '텍스트가 감지되지 않음',
    angleLabel: (deg) => `${deg}°`,
    upright: '변경 없음',
    pageAlt: (n) => `${n}페이지`,
    applyButton: (n) => `${n}페이지 바로잡기`,
    applyNothing: '바로잡을 페이지가 없습니다',
    busyMessage: '회전을 적용하는 중…',
    note: '회전은 PDF에 기록되는 표시 지침입니다. 내용은 래스터화되거나 다시 압축되지 않으며, 이 작업은 되돌릴 수 있습니다.',
    skewToggle: '기울어진 페이지의 기울기도 바로잡기',
    noteSkew: '기울기 보정은 PDF 안에서 페이지 내용을 몇 도 회전합니다. 래스터화되지 않으며 텍스트는 그대로 선택할 수 있고, 밖으로 튀어나온 스캔 모서리는 잘립니다.',
    honesty:
      '사진, 일러스트, 빈 페이지처럼 텍스트가 없는 페이지는 방향을 판단할 줄이 없습니다. VellumPDF는 추측하지 않고 그대로 둡니다. 직접 회전하실 수는 언제든지 있습니다.',
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    errorOpen: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorExport: '문서를 만들 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш отсканированный PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    analysing: 'Определение правильного направления чтения…',
    pageInfo: (current, total) => `Страница ${current} из ${total}`,
    cancel: 'Отменить анализ',
    summary: (aRedresser, total) =>
      `Страниц, которые нужно выровнять: ${aRedresser} из ${total}`,
    summaryNone: 'Похоже, все страницы уже расположены правильно.',
    clickHint: 'Нажмите на миниатюру, чтобы повернуть страницу на четверть оборота.',
    sourceStructure: 'Строки текста',
    sourceOcr: 'Распознавание текста',
    sourceNone: 'Текст не найден',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Без изменений',
    pageAlt: (n) => `Страница ${n}`,
    applyButton: (n) => `Выровнять ${n} ${formaRu(n, 'страницу', 'страницы', 'страниц')}`,
    applyNothing: 'Нет страниц для выравнивания',
    busyMessage: 'Применение поворотов…',
    note: 'Поворот — это указание для отображения, записанное в PDF: содержимое не растеризуется и не сжимается повторно, а операция остаётся обратимой.',
    skewToggle: 'Также исправить наклон перекошенных страниц',
    noteSkew: 'Исправление наклона поворачивает содержимое страницы на несколько градусов внутри самого PDF: ничего не растеризуется, текст остаётся выделяемым, а выступающие углы скана обрезаются.',
    honesty:
      'На странице без текста — фотографии, иллюстрации, пустой странице — нет строк, которые можно измерить: VellumPDF оставляет её как есть, а не гадает. Вы всё равно можете повернуть её вручную.',
    errorEncrypted: 'Этот PDF защищён паролем и не может быть открыт.',
    errorOpen: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    errorExport: 'Не удалось создать документ. Повторите попытку.',
  },
  zh: {
    dropLabel: '请把您扫描的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    analysing: '正在查找正确的阅读方向…',
    pageInfo: (current, total) => `第 ${current} 页，共 ${total} 页`,
    cancel: '取消分析',
    summary: (aRedresser, total) =>
      `共 ${total} 页，其中 ${aRedresser} 页需要校正`,
    summaryNone: '所有页面看起来方向都已正确。',
    clickHint: '点击缩略图，可将该页旋转四分之一圈。',
    sourceStructure: '文字行',
    sourceOcr: '文字识别',
    sourceNone: '未发现文字',
    angleLabel: (deg) => `${deg}°`,
    upright: '保持不变',
    pageAlt: (n) => `第 ${n} 页`,
    applyButton: (n) => `校正 ${n} 页`,
    applyNothing: '没有需要校正的页面',
    busyMessage: '正在应用旋转…',
    note: '旋转只是写入 PDF 的一条显示指令：内容不会被栅格化，也不会被重新压缩，而且这一操作可以撤回。',
    skewToggle: '同时校正歪斜页面的倾斜',
    noteSkew: '倾斜校正会在 PDF 内部将页面内容旋转几度：不会栅格化，文字仍可选中，超出页面的扫描边角会被裁掉。',
    honesty:
      '没有文字的页面——照片、插图、空白页——没有可测量的文字行：VellumPDF 会保持原样，而不是去猜测。您仍然可以手动旋转它。',
    errorEncrypted: '此 PDF 受密码保护，无法打开。',
    errorOpen: '无法打开此文件。请确认它是有效的 PDF。',
    errorExport: '无法生成文档。请重试。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój zeskanowany plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    analysing: 'Wyszukiwanie prawidłowego kierunku czytania…',
    pageInfo: (current, total) => `Strona ${current} z ${total}`,
    cancel: 'Anuluj analizę',
    summary: (aRedresser, total) =>
      `${aRedresser} ${aRedresser === 1 ? 'strona' : aRedresser % 10 >= 2 && aRedresser % 10 <= 4 && !(aRedresser % 100 >= 12 && aRedresser % 100 <= 14) ? 'strony' : 'stron'} do wyprostowania z ${total}`,
    summaryNone: 'Wszystkie strony wyglądają już na ustawione we właściwym kierunku.',
    clickHint: 'Kliknij miniaturę, aby obrócić tę stronę o ćwierć obrotu.',
    sourceStructure: 'Linie tekstu',
    sourceOcr: 'Rozpoznawanie tekstu',
    sourceNone: 'Nie wykryto tekstu',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Bez zmian',
    pageAlt: (n) => `Strona ${n}`,
    applyButton: (n) => `Wyprostuj ${n} ${n === 1 ? 'stronę' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    applyNothing: 'Brak stron do wyprostowania',
    busyMessage: 'Stosowanie obrotów…',
    note: 'Obrót to instrukcja wyświetlania zapisana w pliku PDF: treść nie jest rasteryzowana ani ponownie kompresowana, a operacja pozostaje odwracalna.',
    skewToggle: 'Popraw także nachylenie przekrzywionych stron',
    noteSkew: 'Korekta nachylenia obraca treść strony o kilka stopni w samym pliku PDF: nic nie jest rasteryzowane, tekst pozostaje zaznaczalny, a wystające rogi skanu są przycinane.',
    honesty:
      'Strona bez tekstu — zdjęcie, ilustracja, pusta strona — nie daje żadnej linii do zmierzenia: VellumPDF zostawia ją bez zmian zamiast zgadywać. Zawsze możesz obrócić ją ręcznie.',
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    errorOpen: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    errorExport: 'Nie udało się utworzyć dokumentu. Spróbuj ponownie.',
  },
  tr: {
    dropLabel: 'Taranmış PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    analysing: 'Doğru okuma yönü aranıyor…',
    pageInfo: (current, total) => `${total} sayfadan ${current}.`,
    cancel: 'Analizi iptal et',
    summary: (aRedresser, total) => `${total} sayfadan ${aRedresser} tanesi düzeltilecek`,
    summaryNone: 'Tüm sayfalar zaten doğru yönde görünüyor.',
    clickHint: 'Bir sayfayı çeyrek tur döndürmek için küçük resmine tıklayın.',
    sourceStructure: 'Metin satırları',
    sourceOcr: 'Metin tanıma',
    sourceNone: 'Metin tespit edilmedi',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Değişiklik yok',
    pageAlt: (n) => `Sayfa ${n}`,
    applyButton: (n) => `${n} sayfayı düzelt`,
    applyNothing: 'Düzeltilecek sayfa yok',
    busyMessage: 'Döndürmeler uygulanıyor…',
    note: 'Döndürme, PDF’e kaydedilen bir görüntüleme talimatıdır: içerik ne görüntüye dönüştürülür ne de yeniden sıkıştırılır ve işlem geri alınabilir kalır.',
    skewToggle: 'Eğik sayfaların eğimini de düzelt',
    noteSkew: 'Eğim düzeltme, sayfa içeriğini PDF’in içinde birkaç derece döndürür: hiçbir şey görüntüye dönüştürülmez, metin seçilebilir kalır ve taşan tarama köşeleri kırpılır.',
    honesty:
      'Metin içermeyen bir sayfa — fotoğraf, çizim, boş sayfa — ölçülecek hiçbir satır sunmaz: VellumPDF tahmin etmek yerine olduğu gibi bırakır. Sayfayı her zaman elle döndürebilirsiniz.',
    errorEncrypted: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    errorOpen: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    errorExport: 'Belge oluşturulamadı. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabel: 'Letakkan PDF hasil pindaian Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: () => 'halaman',
    analysing: 'Mencari arah baca yang benar…',
    pageInfo: (current, total) => `Halaman ${current} dari ${total}`,
    cancel: 'Batalkan analisis',
    summary: (aRedresser, total) => `${aRedresser} halaman perlu diluruskan dari ${total}`,
    summaryNone: 'Semua halaman tampaknya sudah berada dalam arah yang benar.',
    clickHint: 'Klik miniatur untuk memutar halaman tersebut seperempat putaran.',
    sourceStructure: 'Baris teks',
    sourceOcr: 'Pengenalan teks',
    sourceNone: 'Tidak ada teks terdeteksi',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Tanpa perubahan',
    pageAlt: (n) => `Halaman ${n}`,
    applyButton: (n) => `Luruskan ${n} halaman`,
    applyNothing: 'Tidak ada halaman yang perlu diluruskan',
    busyMessage: 'Menerapkan rotasi…',
    note: 'Rotasi adalah instruksi tampilan yang tercatat dalam PDF: konten tidak dirasterisasi maupun dikompresi ulang, sehingga operasi ini tetap dapat dibatalkan.',
    skewToggle: 'Perbaiki juga kemiringan halaman yang miring',
    noteSkew: 'Koreksi kemiringan memutar isi halaman beberapa derajat di dalam PDF itu sendiri: tidak ada yang dirasterisasi, teks tetap dapat dipilih, dan sudut pindaian yang menonjol dipotong.',
    honesty:
      'Halaman tanpa teks — foto, ilustrasi, halaman kosong — tidak memberikan satu pun baris untuk diukur: VellumPDF membiarkannya apa adanya, bukan menebak-nebak. Anda selalu dapat memutarnya secara manual.',
    errorEncrypted: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    errorOpen: 'Berkas ini tidak dapat dibuka. Pastikan berkas ini adalah PDF yang valid.',
    errorExport: 'Dokumen ini tidak dapat dibuat. Silakan coba lagi.',
  },
  nl: {
    dropLabel: 'Sleep uw gescande PDF hierheen',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    analysing: 'Bezig met bepalen van de juiste leesrichting…',
    pageInfo: (current, total) => `Pagina ${current} van ${total}`,
    cancel: 'Analyse annuleren',
    summary: (aRedresser, total) =>
      `${aRedresser} van ${total} pagina${total !== 1 ? '’s' : ''} recht te zetten`,
    summaryNone: 'Alle pagina’s lijken al goed gericht te staan.',
    clickHint: 'Klik op een miniatuur om die pagina een kwartslag te draaien.',
    sourceStructure: 'Tekstregels',
    sourceOcr: 'Tekstherkenning',
    sourceNone: 'Geen tekst gevonden',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Ongewijzigd',
    pageAlt: (n) => `Pagina ${n}`,
    applyButton: (n) => `${n} pagina${n !== 1 ? '’s' : ''} rechtzetten`,
    applyNothing: 'Geen pagina om recht te zetten',
    busyMessage: 'Rotaties worden toegepast…',
    note: 'De rotatie is een weergave-instructie die in de PDF wordt vastgelegd: de inhoud wordt niet gerasteriseerd of opnieuw gecomprimeerd, en de bewerking blijft omkeerbaar.',
    skewToggle: 'Ook de scheefstand van scheve pagina’s corrigeren',
    noteSkew: 'De scheefstandcorrectie draait de pagina-inhoud enkele graden binnen de PDF zelf: niets wordt gerasteriseerd, tekst blijft selecteerbaar en uitstekende hoeken van de scan worden bijgesneden.',
    honesty:
      'Een pagina zonder tekst — foto, illustratie, blanco pagina — biedt geen regels om te meten: VellumPDF laat deze ongewijzigd in plaats van te gokken. U kunt haar altijd handmatig draaien.',
    errorEncrypted: 'Dit PDF-bestand is beveiligd met een wachtwoord en kan niet worden geopend.',
    errorOpen: 'Dit bestand kan niet worden geopend. Controleer of het om een geldig PDF-bestand gaat.',
    errorExport: 'Het document kan niet worden gegenereerd. Probeer het opnieuw.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF đã quét của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: () => 'trang',
    analysing: 'Đang tìm hướng đọc đúng…',
    pageInfo: (current, total) => `Trang ${current} trên ${total}`,
    cancel: 'Hủy phân tích',
    summary: (aRedresser, total) =>
      `${aRedresser} trên ${total} trang cần chỉnh thẳng`,
    summaryNone: 'Tất cả các trang có vẻ đã đúng hướng.',
    clickHint: 'Nhấp vào một hình thu nhỏ để xoay trang đó một phần tư vòng.',
    sourceStructure: 'Dòng văn bản',
    sourceOcr: 'Nhận dạng văn bản',
    sourceNone: 'Không tìm thấy văn bản',
    angleLabel: (deg) => `${deg}°`,
    upright: 'Không đổi',
    pageAlt: (n) => `Trang ${n}`,
    applyButton: (n) => `Chỉnh thẳng ${n} trang`,
    applyNothing: 'Không có trang nào cần chỉnh thẳng',
    busyMessage: 'Đang áp dụng các phép xoay…',
    note: 'Việc xoay là một chỉ dẫn hiển thị được ghi vào tệp PDF: nội dung không bị chuyển thành ảnh hay nén lại, và thao tác vẫn có thể hoàn tác.',
    skewToggle: 'Chỉnh luôn độ nghiêng của các trang bị lệch',
    noteSkew: 'Việc chỉnh nghiêng xoay nội dung trang vài độ ngay trong tệp PDF: không có gì bị chuyển thành ảnh, văn bản vẫn chọn được, và các góc bản quét bị lòi ra sẽ được cắt bỏ.',
    honesty:
      'Một trang không có văn bản — ảnh, hình minh họa, trang trắng — không có dòng chữ nào để đo: VellumPDF giữ nguyên trang đó thay vì đoán mò. Bạn vẫn có thể tự tay xoay nó.',
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở được.',
    errorOpen: 'Không thể mở tệp này. Hãy kiểm tra xem đây có phải là tệp PDF hợp lệ không.',
    errorExport: 'Không thể tạo tài liệu này. Hãy thử lại.',
  },
}

export default function AutoRotatePdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [propositions, setPropositions] = useState<PropositionOrientation[]>([])
  const [rotations, setRotations] = useState<Orientation[]>([])
  // Correction de la pente résiduelle (scan penché de quelques degrés),
  // proposée en plus du quart de tour et activée par défaut.
  const [corrigerPente, setCorrigerPente] = useState(true)
  const [vignettes, setVignettes] = useState<(string | null)[]>([])
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [result, setResult] = useState<Uint8Array | null>(null)

  const bytesRef = useRef<Uint8Array | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const penchees = useMemo(() => propositions.filter((p) => p.inclinaison !== 0).length, [propositions])
  const aRedresser = useMemo(
    () =>
      rotations.filter((r, i) => r !== 0 || (corrigerPente && propositions[i]?.inclinaison !== 0))
        .length,
    [rotations, propositions, corrigerPente],
  )
  const htmlLang = LANGS.find((l) => l.code === lang)?.htmlLang ?? lang
  const degres = (d: number) =>
    `${Math.abs(d).toLocaleString(htmlLang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°`

  const reset = () => {
    abortRef.current?.abort()
    abortRef.current = null
    bytesRef.current = null
    setFileMeta(null)
    setPropositions([])
    setRotations([])
    setVignettes([])
    setResult(null)
    setError('')
    setProgress({ current: 0, total: 0 })
    setState('idle')
  }

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setError('')
    setResult(null)
    setPropositions([])
    setRotations([])
    setVignettes([])
    const controleur = new AbortController()
    abortRef.current = controleur
    setState('working')

    // Le moteur de reconnaissance n'est créé qu'au premier appel : sur un
    // document dont les lignes de texte suffisent à décider — le cas courant —
    // tesseract n'est jamais chargé, donc ni téléchargement ni attente.
    // Porté par un objet plutôt que par une variable : l'affectation a lieu
    // dans la fermeture ci-dessous, et le `finally` doit encore voir un
    // worker possible pour le terminer.
    const ocr: { worker: Worker | null } = { worker: null }
    const reconnaitre = async (canvas: HTMLCanvasElement): Promise<number> => {
      ocr.worker ??= await createOcrWorker(ocrLangParDefaut[lang])
      const { data } = await ocr.worker.recognize(canvas)
      return data.confidence ?? 0
    }

    try {
      const bytes = await readFileBytes(file)
      bytesRef.current = bytes
      setFileMeta({ name: file.name, size: file.size })
      const props = await analyserOrientations(bytes, {
        reconnaitre,
        signal: controleur.signal,
        onProgress: (current, total) => setProgress({ current, total }),
      })
      setPropositions(props)
      setRotations(props.map((p) => p.rotation))
      setVignettes(new Array(props.length).fill(null))
      setState('ready')
      void renderThumbnails(bytes, {
        onOne: (index, dataUrl) =>
          setVignettes((prev) => {
            const next = [...prev]
            next[index] = dataUrl
            return next
          }),
      }).catch(() => {
        /* Vignettes indisponibles : les rotations restent modifiables sans elles. */
      })
    } catch (e) {
      if (estAnnulation(e)) {
        reset()
        return
      }
      setError(estErreurMotDePasse(e) ? t.errorEncrypted : t.errorOpen)
      setState('idle')
    } finally {
      await ocr.worker?.terminate()
    }
  }

  const tourner = (index: number) => {
    setRotations((prev) => {
      const next = [...prev]
      next[index] = CYCLE[(CYCLE.indexOf(prev[index]) + 1) % CYCLE.length]
      return next
    })
  }

  const appliquer = async () => {
    const bytes = bytesRef.current
    if (!bytes || aRedresser === 0) return
    setState('working')
    setProgress({ current: 0, total: 0 })
    setError('')
    try {
      const carte = new Map<number, Orientation>()
      rotations.forEach((r, i) => {
        if (r !== 0) carte.set(i, r)
      })
      let sortie = carte.size > 0 ? await appliquerRotations(bytes, carte) : bytes
      if (corrigerPente) {
        const pentes = new Map<number, number>()
        propositions.forEach((p) => {
          if (p.inclinaison !== 0) pentes.set(p.index, p.inclinaison)
        })
        if (pentes.size > 0) sortie = await corrigerInclinaisons(sortie, pentes)
      }
      setResult(sortie)
      setState('done')
    } catch (e) {
      setError(estErreurMotDePasse(e) ? t.errorEncrypted : t.errorExport)
      setState('ready')
    }
  }

  const libelleSource = (p: PropositionOrientation): string =>
    p.source === 'ocr' ? t.sourceOcr : p.source === 'aucune' ? t.sourceNone : t.sourceStructure

  if (state === 'working' && propositions.length === 0 && fileMeta) {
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
    const filename = `${baseName(fileMeta.name)}-redresse.pdf`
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
    <ToolShell tool={tool} wide={propositions.length > 0}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabel}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && propositions.length > 0 && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <RotateCcwSquare className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{fileMeta.name}</p>
                <p className="text-xs text-ink-500">
                  {formatBytes(fileMeta.size, lang)} — {propositions.length}{' '}
                  {t.pageWord(propositions.length)}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink-900">
                {aRedresser > 0 ? t.summary(aRedresser, propositions.length) : t.summaryNone}
              </p>
              <p className="mt-0.5 text-xs text-ink-500">{t.clickHint}</p>
            </div>

            <div className="grid max-h-[520px] grid-cols-2 gap-3 overflow-y-auto rounded-xl p-1 sm:grid-cols-3 md:grid-cols-4">
              {propositions.map((p) => {
                const rot = rotations[p.index]
                const pente = corrigerPente ? p.inclinaison : 0
                const modifiee = rot !== 0 || pente !== 0
                return (
                  <button
                    key={p.index}
                    type="button"
                    onClick={() => tourner(p.index)}
                    className={`flex cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition ${
                      !modifiee
                        ? 'border-ink-900/10 bg-vellum-100/60 hover:border-ink-900/25'
                        : 'border-gold-400 bg-gold-400/10 ring-2 ring-gold-400/40'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-vellum-200">
                      <span className="absolute left-1.5 top-1.5 z-10 rounded-full bg-ink-900/80 px-2 py-0.5 text-[10px] font-semibold text-vellum-50">
                        {p.index + 1}
                      </span>
                      <span className="absolute right-1.5 top-1.5 z-10 rounded-full bg-ink-900/80 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-vellum-50">
                        {rot === 0 ? t.upright : t.angleLabel(rot)}
                      </span>
                      {pente !== 0 && (
                        <span
                          dir="ltr"
                          className="absolute bottom-1.5 right-1.5 z-10 rounded-full bg-gold-500/90 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-ink-900"
                        >
                          {pente > 0 ? '↺' : '↻'} {degres(pente)}
                        </span>
                      )}
                      {vignettes[p.index] ? (
                        <img
                          src={vignettes[p.index]!}
                          alt={t.pageAlt(p.index + 1)}
                          style={{
                            // La pente se corrige en sens inverse de la
                            // mesure (positive = penchée dans le sens horaire).
                            transform:
                              rot % 180 === 0
                                ? `rotate(${rot - pente}deg)`
                                : `rotate(${rot - pente}deg) scale(${ECHELLE_QUART})`,
                          }}
                          className="h-full w-full object-contain p-1 transition-transform duration-200"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Loader2 className="size-5 animate-spin text-ink-500/40" />
                        </div>
                      )}
                    </div>
                    <p className="px-2 py-1.5 text-[11px] text-ink-500">{libelleSource(p)}</p>
                  </button>
                )
              })}
            </div>

            {penchees > 0 && (
              <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-800">
                <input
                  type="checkbox"
                  checked={corrigerPente}
                  onChange={(e) => setCorrigerPente(e.target.checked)}
                  className="size-4 accent-gold-500"
                />
                {t.skewToggle} ({penchees})
              </label>
            )}

            <p className="text-xs leading-relaxed text-ink-500">{t.honesty}</p>
            <p className="text-xs leading-relaxed text-ink-500">{t.note}</p>
            {penchees > 0 && corrigerPente && (
              <p className="text-xs leading-relaxed text-ink-500">{t.noteSkew}</p>
            )}

            <Button onClick={appliquer} disabled={aRedresser === 0} className="bouton-final self-center">
              {aRedresser > 0 ? t.applyButton(aRedresser) : t.applyNothing}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
