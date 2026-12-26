import { useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CopyCheck, Loader2 } from 'lucide-react'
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
  SEUIL_DOUBLON_DEFAUT,
  SEUIL_DOUBLON_MAX,
  SEUIL_DOUBLON_MIN,
  empreinterPages,
  estAnnulation,
  grouperDoublons,
  retirerPages,
  type EmpreintePage,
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

const tool = getTool('pages-en-double')!

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  analysing: string
  pageInfo: (current: number, total: number) => string
  cancel: string
  toleranceLabel: string
  toleranceHint: string
  toleranceValue: (n: number) => string
  groupsFound: (groups: number, pages: number) => string
  noGroup: string
  groupTitle: (n: number) => string
  keptBadge: string
  duplicateBadge: string
  pageLabel: (n: number) => string
  pageAlt: (n: number) => string
  selected: (n: number) => string
  keptWarning: string
  removeButton: (n: number) => string
  busyMessage: string
  limitTitle: string
  limitBody: string
  note: string
  errorEncrypted: string
  errorOpen: string
  errorExport: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    analysing: 'Comparaison des pages…',
    pageInfo: (current, total) => `Page ${current} sur ${total}`,
    cancel: 'Annuler l’analyse',
    toleranceLabel: 'Tolérance',
    toleranceHint:
      'Écart admis entre deux empreintes de page. Basse, seules les pages quasi identiques sont réunies ; haute, des pages simplement ressemblantes le sont aussi.',
    toleranceValue: (n) => `${n} bit${n > 1 ? 's' : ''} sur 64`,
    groupsFound: (groups, pages) =>
      `${groups} groupe${groups > 1 ? 's' : ''} de pages identiques — ${pages} doublon${pages > 1 ? 's' : ''} proposé${pages > 1 ? 's' : ''} à la suppression`,
    noGroup: 'Aucune page en double repérée à cette tolérance.',
    groupTitle: (n) => `Groupe ${n}`,
    keptBadge: 'Conservée',
    duplicateBadge: 'Doublon',
    pageLabel: (n) => `Page ${n}`,
    pageAlt: (n) => `Page ${n}`,
    selected: (n) => `${n} page${n > 1 ? 's' : ''} cochée${n > 1 ? 's' : ''}`,
    keptWarning: 'Au moins une page doit rester dans le document.',
    removeButton: (n) => `Supprimer ${n} page${n > 1 ? 's' : ''}`,
    busyMessage: 'Création du PDF sans les doublons…',
    limitTitle: 'Une limite à connaître',
    limitBody:
      'La comparaison porte d’abord sur l’image de la page. Deux exemplaires d’un même formulaire remplis avec des valeurs différentes se ressemblent presque pixel pour pixel : VellumPDF les sépare grâce à la couche texte du document, mais un scan qui n’a jamais été océrisé n’en a pas. Sur ce type de fichier, vérifiez les vignettes avant de supprimer.',
    note: 'Les pages conservées sont recopiées telles quelles : ni rastérisation, ni recompression, ni perte de texte.',
    errorEncrypted: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    errorOpen: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorExport: 'Impossible de produire le document. Réessayez.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken, um Dateien auszuwählen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    analysing: 'Seiten werden verglichen…',
    pageInfo: (current, total) => `Seite ${current} von ${total}`,
    cancel: 'Analyse abbrechen',
    toleranceLabel: 'Toleranz',
    toleranceHint:
      'Zulässiger Abstand zwischen zwei Seitensignaturen. Niedrig werden nur nahezu identische Seiten zusammengefasst, hoch auch bloss ähnliche.',
    toleranceValue: (n) => `${n} von 64 Bit`,
    groupsFound: (groups, pages) =>
      `${groups} Gruppe${groups > 1 ? 'n' : ''} identischer Seiten — ${pages} Duplikat${pages > 1 ? 'e' : ''} zum Löschen vorgeschlagen`,
    noGroup: 'Bei dieser Toleranz wurde keine doppelte Seite gefunden.',
    groupTitle: (n) => `Gruppe ${n}`,
    keptBadge: 'Behalten',
    duplicateBadge: 'Duplikat',
    pageLabel: (n) => `Seite ${n}`,
    pageAlt: (n) => `Seite ${n}`,
    selected: (n) => `${n} Seite${n > 1 ? 'n' : ''} angekreuzt`,
    keptWarning: 'Mindestens eine Seite muss im Dokument bleiben.',
    removeButton: (n) => `${n} Seite${n > 1 ? 'n' : ''} löschen`,
    busyMessage: 'PDF ohne die Duplikate wird erstellt…',
    limitTitle: 'Eine Grenze, die Sie kennen sollten',
    limitBody:
      'Verglichen wird zuerst das Bild der Seite. Zwei Exemplare desselben Formulars mit unterschiedlichen Eintragungen gleichen sich fast Pixel für Pixel: VellumPDF unterscheidet sie anhand der Textebene des Dokuments, doch ein nie mit Texterkennung bearbeiteter Scan hat keine. Prüfen Sie bei solchen Dateien die Vorschaubilder, bevor Sie löschen.',
    note: 'Die erhaltenen Seiten werden unverändert übernommen: keine Rasterung, keine Neukomprimierung, kein Textverlust.',
    errorEncrypted: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    errorOpen: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    errorExport: 'Das Dokument kann nicht erstellt werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabel: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    dropHint: 'oppure clicchi per sfogliare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    analysing: 'Confronto delle pagine in corso…',
    pageInfo: (current, total) => `Pagina ${current} di ${total}`,
    cancel: 'Annullare l’analisi',
    toleranceLabel: 'Tolleranza',
    toleranceHint:
      'Scarto ammesso fra due impronte di pagina. Bassa, vengono riunite solo le pagine quasi identiche; alta, anche quelle semplicemente somiglianti.',
    toleranceValue: (n) => `${n} bit su 64`,
    groupsFound: (groups, pages) =>
      `${groups} ${groups > 1 ? 'gruppi' : 'gruppo'} di pagine identiche — ${pages} ${pages > 1 ? 'doppioni proposti' : 'doppione proposto'} per l’eliminazione`,
    noGroup: 'Nessuna pagina doppia rilevata con questa tolleranza.',
    groupTitle: (n) => `Gruppo ${n}`,
    keptBadge: 'Conservata',
    duplicateBadge: 'Doppione',
    pageLabel: (n) => `Pagina ${n}`,
    pageAlt: (n) => `Pagina ${n}`,
    selected: (n) => `${n} ${n > 1 ? 'pagine selezionate' : 'pagina selezionata'}`,
    keptWarning: 'Almeno una pagina deve restare nel documento.',
    removeButton: (n) => `Eliminare ${n} ${n > 1 ? 'pagine' : 'pagina'}`,
    busyMessage: 'Creazione del PDF senza i doppioni…',
    limitTitle: 'Un limite da conoscere',
    limitBody:
      'Il confronto riguarda anzitutto l’immagine della pagina. Due esemplari dello stesso modulo compilati con valori diversi si somigliano quasi pixel per pixel: VellumPDF li distingue grazie al livello di testo del documento, ma una scansione mai passata all’OCR non ne ha. Con file di questo tipo, verifichi le anteprime prima di eliminare.',
    note: 'Le pagine conservate vengono ricopiate tali e quali: nessuna rasterizzazione, nessuna ricompressione, nessuna perdita di testo.',
    errorEncrypted: 'Questo PDF è protetto da password e non può essere aperto.',
    errorOpen: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    errorExport: 'Impossibile produrre il documento. Riprovi.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    analysing: 'Comparing the pages…',
    pageInfo: (current, total) => `Page ${current} of ${total}`,
    cancel: 'Cancel the analysis',
    toleranceLabel: 'Tolerance',
    toleranceHint:
      'How far two page fingerprints may differ. Low, only near-identical pages are grouped; high, merely similar ones are too.',
    toleranceValue: (n) => `${n} bit${n > 1 ? 's' : ''} out of 64`,
    groupsFound: (groups, pages) =>
      `${groups} group${groups > 1 ? 's' : ''} of identical pages — ${pages} duplicate${pages > 1 ? 's' : ''} proposed for removal`,
    noGroup: 'No duplicate page found at this tolerance.',
    groupTitle: (n) => `Group ${n}`,
    keptBadge: 'Kept',
    duplicateBadge: 'Duplicate',
    pageLabel: (n) => `Page ${n}`,
    pageAlt: (n) => `Page ${n}`,
    selected: (n) => `${n} page${n > 1 ? 's' : ''} ticked`,
    keptWarning: 'At least one page must remain in the document.',
    removeButton: (n) => `Remove ${n} page${n > 1 ? 's' : ''}`,
    busyMessage: 'Building the PDF without the duplicates…',
    limitTitle: 'One limitation to know about',
    limitBody:
      'The comparison starts from the image of the page. Two copies of the same form filled in with different values look almost pixel for pixel alike: VellumPDF tells them apart using the document’s text layer, but a scan that was never run through OCR has none. On that kind of file, check the thumbnails before removing anything.',
    note: 'Kept pages are copied as they are: no rasterisation, no recompression, no text lost.',
    errorEncrypted: 'This PDF is password-protected and cannot be opened.',
    errorOpen: 'This file cannot be opened. Check that it is a valid PDF.',
    errorExport: 'The document cannot be produced. Try again.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropLabelReplace: 'Sustituir el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    analysing: 'Comparando las páginas…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    cancel: 'Cancelar el análisis',
    toleranceLabel: 'Tolerancia',
    toleranceHint:
      'Diferencia admitida entre dos huellas de página. Baja, solo se agrupan las páginas casi idénticas; alta, también las simplemente parecidas.',
    toleranceValue: (n) => `${n} bit${n !== 1 ? 's' : ''} de 64`,
    groupsFound: (groups, pages) =>
      `${groups} grupo${groups !== 1 ? 's' : ''} de páginas idénticas — ${pages} duplicado${pages !== 1 ? 's' : ''} propuesto${pages !== 1 ? 's' : ''} para eliminar`,
    noGroup: 'No se detectó ninguna página duplicada con esta tolerancia.',
    groupTitle: (n) => `Grupo ${n}`,
    keptBadge: 'Conservada',
    duplicateBadge: 'Duplicado',
    pageLabel: (n) => `Página ${n}`,
    pageAlt: (n) => `Página ${n}`,
    selected: (n) => `${n} página${n !== 1 ? 's' : ''} marcada${n !== 1 ? 's' : ''}`,
    keptWarning: 'Al menos una página debe permanecer en el documento.',
    removeButton: (n) => `Eliminar ${n} página${n !== 1 ? 's' : ''}`,
    busyMessage: 'Creando el PDF sin los duplicados…',
    limitTitle: 'Un límite que conviene conocer',
    limitBody:
      'La comparación se basa primero en la imagen de la página. Dos ejemplares de un mismo formulario rellenados con valores distintos se parecen casi píxel a píxel: VellumPDF los distingue gracias a la capa de texto del documento, pero un escaneo que nunca ha pasado por OCR no tiene ninguna. En este tipo de archivo, verifique las miniaturas antes de eliminar.',
    note: 'Las páginas conservadas se copian tal cual: sin rasterización, sin recompresión, sin pérdida de texto.',
    errorEncrypted: 'Este PDF está protegido con contraseña y no puede abrirse.',
    errorOpen: 'No se puede abrir este archivo. Compruebe que se trata de un PDF válido.',
    errorExport: 'No se puede generar el documento. Vuelva a intentarlo.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    analysing: 'Comparando as páginas…',
    pageInfo: (current, total) => `Página ${current} de ${total}`,
    cancel: 'Cancelar a análise',
    toleranceLabel: 'Tolerância',
    toleranceHint:
      'Diferença admitida entre duas impressões digitais de página. Baixa, só são agrupadas as páginas quase idênticas; alta, também as apenas parecidas.',
    toleranceValue: (n) => `${n} bit${n !== 1 ? 's' : ''} de 64`,
    groupsFound: (groups, pages) =>
      `${groups} grupo${groups !== 1 ? 's' : ''} de páginas idênticas — ${pages} ${pages !== 1 ? 'duplicatas propostas' : 'duplicata proposta'} para exclusão`,
    noGroup: 'Nenhuma página duplicada detectada com esta tolerância.',
    groupTitle: (n) => `Grupo ${n}`,
    keptBadge: 'Mantida',
    duplicateBadge: 'Duplicata',
    pageLabel: (n) => `Página ${n}`,
    pageAlt: (n) => `Página ${n}`,
    selected: (n) => `${n} ${n !== 1 ? 'páginas marcadas' : 'página marcada'}`,
    keptWarning: 'Pelo menos uma página deve permanecer no documento.',
    removeButton: (n) => `Excluir ${n} página${n !== 1 ? 's' : ''}`,
    busyMessage: 'Criando o PDF sem as duplicatas…',
    limitTitle: 'Um limite que convém conhecer',
    limitBody:
      'A comparação se baseia primeiro na imagem da página. Dois exemplares do mesmo formulário preenchidos com valores diferentes se parecem quase pixel a pixel: o VellumPDF os distingue graças à camada de texto do documento, mas uma digitalização que nunca passou por OCR não tem nenhuma. Nesse tipo de arquivo, verifique as miniaturas antes de excluir.',
    note: 'As páginas mantidas são copiadas como estão: sem rasterização, sem recompressão, sem perda de texto.',
    errorEncrypted: 'Este PDF está protegido por senha e não pode ser aberto.',
    errorOpen: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    errorExport: 'Não foi possível gerar o documento. Tente novamente.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    analysing: 'पृष्ठों की तुलना हो रही है…',
    pageInfo: (current, total) => `पृष्ठ ${current} / ${total}`,
    cancel: 'विश्लेषण रद्द करें',
    toleranceLabel: 'सहनशीलता',
    toleranceHint:
      'दो पृष्ठ-फ़िंगरप्रिंट के बीच स्वीकार्य अंतर। कम रखने पर सिर्फ़ लगभग एक जैसे पृष्ठ ही एक साथ गिने जाते हैं; ज़्यादा रखने पर सिर्फ़ मिलते-जुलते पृष्ठ भी गिन लिए जाते हैं।',
    toleranceValue: (n) => `64 में से ${n} बिट`,
    groupsFound: (groups, pages) =>
      `एक जैसे पृष्ठों के ${groups} समूह — हटाने के लिए ${pages} डुप्लिकेट सुझाए गए`,
    noGroup: 'इस सहनशीलता पर कोई डुप्लिकेट पृष्ठ नहीं मिला।',
    groupTitle: (n) => `समूह ${n}`,
    keptBadge: 'रखा गया',
    duplicateBadge: 'डुप्लिकेट',
    pageLabel: (n) => `पृष्ठ ${n}`,
    pageAlt: (n) => `पृष्ठ ${n}`,
    selected: (n) => `${n} पृष्ठ चुने गए`,
    keptWarning: 'दस्तावेज़ में कम से कम एक पृष्ठ रहना चाहिए।',
    removeButton: (n) => `${n} पृष्ठ हटाएँ`,
    busyMessage: 'डुप्लिकेट के बिना PDF बन रही है…',
    limitTitle: 'एक सीमा जो जाननी चाहिए',
    limitBody:
      'तुलना सबसे पहले पृष्ठ की इमेज पर होती है। एक ही फ़ॉर्म की दो प्रतियाँ, अलग-अलग मान भरी हुई, लगभग पिक्सेल-दर-पिक्सेल एक जैसी दिखती हैं: VellumPDF दस्तावेज़ की टेक्स्ट परत के सहारे उन्हें अलग करता है, लेकिन जिस स्कैन पर कभी OCR नहीं हुआ उसमें ऐसी परत नहीं होती। इस तरह की फ़ाइल पर, हटाने से पहले थंबनेल जाँच लें।',
    note: 'रखे गए पृष्ठ जस के तस कॉपी किए जाते हैं: न रास्टराइज़ेशन, न दोबारा कंप्रेशन, न टेक्स्ट का नुकसान।',
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    errorOpen: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorExport: 'दस्तावेज़ बनाया नहीं जा सका। फिर से कोशिश करें।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : n === 2 ? 'صفحتان' : 'صفحة'),
    analysing: 'جارٍ مقارنة الصفحات…',
    pageInfo: (current, total) => `الصفحة ${current} من ${total}`,
    cancel: 'إلغاء التحليل',
    toleranceLabel: 'التسامح',
    toleranceHint:
      'الفارق المسموح به بين بصمتي صفحتين. عندما يكون منخفضًا لا تُجمع إلا الصفحات المتطابقة تقريبًا؛ وعندما يكون مرتفعًا تُجمع أيضًا صفحات متشابهة فحسب.',
    toleranceValue: (n) => `${n} من 64 بت`,
    groupsFound: (groups, pages) =>
      `مجموعات الصفحات المتطابقة: ${groups} — والنسخ المكررة المقترح حذفها: ${pages}`,
    noGroup: 'لم تُرصد أي صفحة مكررة بهذا التسامح.',
    groupTitle: (n) => `المجموعة ${n}`,
    keptBadge: 'محتفظ بها',
    duplicateBadge: 'مكررة',
    pageLabel: (n) => `الصفحة ${n}`,
    pageAlt: (n) => `الصفحة ${n}`,
    selected: (n) => `المحدَّد: ${n}`,
    keptWarning: 'يجب أن تبقى صفحة واحدة على الأقل في المستند.',
    removeButton: (n) => `حذف ${formaAr(n, 'صفحة واحدة', 'صفحتين', 'صفحات', 'صفحة')}`,
    busyMessage: 'جارٍ إنشاء ملف PDF بلا النسخ المكررة…',
    limitTitle: 'حدّ ينبغي معرفته',
    limitBody:
      'تقوم المقارنة أولًا على صورة الصفحة. نسختان من النموذج نفسه معبّأتان بقيم مختلفة تتشابهان تقريبًا بكسلًا ببكسل: يفصل VellumPDF بينهما بفضل طبقة النص في المستند، لكن المسح الضوئي الذي لم يُطبَّق عليه OCR لا يملك طبقة كهذه. في هذا النوع من الملفات، تحقق من الصور المصغّرة قبل الحذف.',
    note: 'تُنسَخ الصفحات المحتفظ بها كما هي: دون تحويل إلى نقاط، ودون إعادة ضغط، ودون فقدان للنص.',
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    errorOpen: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    errorExport: 'تعذّر إنتاج المستند. أعد المحاولة.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    analysing: 'กำลังเปรียบเทียบหน้า…',
    pageInfo: (current, total) => `หน้า ${current} จาก ${total}`,
    cancel: 'ยกเลิกการวิเคราะห์',
    toleranceLabel: 'ความคลาดเคลื่อน',
    toleranceHint:
      'ความต่างที่ยอมรับได้ระหว่างลายนิ้วมือของสองหน้า ค่าต่ำจะรวมเฉพาะหน้าที่เกือบเหมือนกันทุกประการ ค่าสูงจะรวมหน้าที่เพียงคล้ายกันด้วย',
    toleranceValue: (n) => `${n} บิต จาก 64`,
    groupsFound: (groups, pages) =>
      `หน้าที่เหมือนกัน ${groups} กลุ่ม — เสนอให้ลบหน้าซ้ำ ${pages} หน้า`,
    noGroup: 'ไม่พบหน้าซ้ำที่ความคลาดเคลื่อนนี้',
    groupTitle: (n) => `กลุ่มที่ ${n}`,
    keptBadge: 'เก็บไว้',
    duplicateBadge: 'ซ้ำ',
    pageLabel: (n) => `หน้า ${n}`,
    pageAlt: (n) => `หน้า ${n}`,
    selected: (n) => `เลือกไว้ ${n} หน้า`,
    keptWarning: 'ต้องเหลืออย่างน้อยหนึ่งหน้าในเอกสาร',
    removeButton: (n) => `ลบ ${n} หน้า`,
    busyMessage: 'กำลังสร้าง PDF โดยไม่มีหน้าซ้ำ…',
    limitTitle: 'ข้อจำกัดที่ควรทราบ',
    limitBody:
      'การเปรียบเทียบอาศัยภาพของหน้าเป็นหลัก แบบฟอร์มเดียวกันสองฉบับที่กรอกค่าต่างกันจะดูคล้ายกันเกือบทุกพิกเซล VellumPDF แยกสองฉบับนี้ออกจากกันด้วยชั้นข้อความของเอกสาร แต่ภาพสแกนที่ไม่เคยทำ OCR จะไม่มีชั้นนี้ สำหรับไฟล์ประเภทนี้ โปรดตรวจดูภาพขนาดย่อก่อนลบ',
    note: 'หน้าที่เก็บไว้ถูกคัดลอกตามเดิม ไม่แรสเตอร์ไรซ์ ไม่บีบอัดซ้ำ และไม่สูญเสียข้อความ',
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    errorOpen: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorExport: 'สร้างเอกสารไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    analysing: 'ページを比較しています…',
    pageInfo: (current, total) => `${total}ページ中${current}ページ目`,
    cancel: '解析をキャンセル',
    toleranceLabel: '許容度',
    toleranceHint:
      '2つのページの指紋の間で許容する差です。低いと、ほぼ同一のページだけがまとめられます。高いと、似ているだけのページも対象になります。',
    toleranceValue: (n) => `64ビット中${n}ビット`,
    groupsFound: (groups, pages) =>
      `同一ページのグループ：${groups}件 — 削除候補の重複ページ：${pages}ページ`,
    noGroup: 'この許容度では、重複ページは検出されませんでした。',
    groupTitle: (n) => `グループ${n}`,
    keptBadge: '残す',
    duplicateBadge: '重複',
    pageLabel: (n) => `${n}ページ`,
    pageAlt: (n) => `${n}ページ`,
    selected: (n) => `選択済みのページ：${n}ページ`,
    keptWarning: 'ドキュメントには、少なくとも1ページを残す必要があります。',
    removeButton: (n) => `${n}ページを削除`,
    busyMessage: '重複を除いたPDFを作成しています…',
    limitTitle: '知っておくべき制限',
    limitBody:
      '比較は、まずページの画像をもとに行います。同じフォームに異なる値を記入した2部は、ほぼピクセル単位で同じに見えます。VellumPDFはドキュメントのテキストレイヤーを使って見分けますが、OCRを一度も通していないスキャンにはテキストレイヤーがありません。そのようなファイルでは、削除する前にサムネイルを確認してください。',
    note: '残すページは、そのままコピーされます。ラスター化も再圧縮もされず、テキストも失われません。',
    errorEncrypted: 'このPDFはパスワードで保護されているため、開けません。',
    errorOpen: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    errorExport: 'ドキュメントを作成できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    analysing: 'Порівняння сторінок…',
    pageInfo: (current, total) => `Сторінка ${current} із ${total}`,
    cancel: 'Скасувати аналіз',
    toleranceLabel: 'Толерантність',
    toleranceHint:
      'Допустима різниця між двома відбитками сторінок. За низької групуються лише майже ідентичні сторінки; за високої також лише схожі.',
    toleranceValue: (n) => `${n} із 64 біт`,
    groupsFound: (groups, pages) =>
      `Груп ідентичних сторінок: ${groups}; дублікатів, запропонованих до видалення: ${pages}`,
    noGroup: 'За такої толерантності дубльованих сторінок не виявлено.',
    groupTitle: (n) => `Група ${n}`,
    keptBadge: 'Залишено',
    duplicateBadge: 'Дублікат',
    pageLabel: (n) => `Сторінка ${n}`,
    pageAlt: (n) => `Сторінка ${n}`,
    selected: (n) => `Позначено сторінок: ${n}`,
    keptWarning: 'У документі має залишитися принаймні одна сторінка.',
    removeButton: (n) => `Видалити ${n} ${formaUk(n, 'сторінку', 'сторінки', 'сторінок')}`,
    busyMessage: 'Створення PDF без дублікатів…',
    limitTitle: 'Обмеження, про яке варто знати',
    limitBody:
      'Порівняння спершу спирається на зображення сторінки. Два примірники однієї форми, заповнені різними значеннями, виглядають майже піксель у піксель: VellumPDF розрізняє їх завдяки текстовому шару документа, але скан, який ніколи не проходив OCR, його не має. Для такого файлу перевірте мініатюри перед видаленням.',
    note: 'Збережені сторінки копіюються як є: без растеризації, без повторного стиснення, без втрати тексту.',
    errorEncrypted: 'Цей PDF захищено паролем, і його не можна відкрити.',
    errorOpen: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    errorExport: 'Не вдалося створити документ. Спробуйте ще раз.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    analysing: '페이지를 비교하는 중…',
    pageInfo: (current, total) => `${total}페이지 중 ${current}페이지`,
    cancel: '분석 취소',
    toleranceLabel: '허용 오차',
    toleranceHint:
      '두 페이지 지문 사이에 허용하는 차이입니다. 낮으면 거의 똑같은 페이지만 묶이고, 높으면 비슷하기만 한 페이지도 묶입니다.',
    toleranceValue: (n) => `64비트 중 ${n}비트`,
    groupsFound: (groups, pages) =>
      `동일한 페이지 그룹 ${groups}개 — 삭제를 제안하는 중복 페이지 ${pages}개`,
    noGroup: '이 허용 오차로는 중복 페이지가 감지되지 않았습니다.',
    groupTitle: (n) => `그룹 ${n}`,
    keptBadge: '유지',
    duplicateBadge: '중복',
    pageLabel: (n) => `${n}페이지`,
    pageAlt: (n) => `${n}페이지`,
    selected: (n) => `선택된 페이지 ${n}개`,
    keptWarning: '문서에는 최소한 한 페이지가 남아 있어야 합니다.',
    removeButton: (n) => `${n}페이지 삭제`,
    busyMessage: '중복을 뺀 PDF를 만드는 중…',
    limitTitle: '알아 두면 좋은 한계',
    limitBody:
      '비교는 우선 페이지 이미지를 기준으로 합니다. 같은 양식에 서로 다른 값을 채운 두 사본은 픽셀 단위로 거의 똑같아 보입니다. VellumPDF는 문서의 텍스트 레이어로 둘을 구별하지만, OCR을 거친 적이 없는 스캔본에는 텍스트 레이어가 없습니다. 이런 파일은 삭제하기 전에 축소판을 확인해 주세요.',
    note: '남겨진 페이지는 그대로 복사됩니다. 래스터화도, 재압축도, 텍스트 손실도 없습니다.',
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    errorOpen: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorExport: '문서를 만들 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    analysing: 'Сравнение страниц…',
    pageInfo: (current, total) => `Страница ${current} из ${total}`,
    cancel: 'Отменить анализ',
    toleranceLabel: 'Допуск',
    toleranceHint:
      'Допустимое расхождение между двумя отпечатками страниц. При низком значении объединяются только почти идентичные страницы; при высоком — и просто похожие.',
    toleranceValue: (n) => `${n} из 64 бит`,
    groupsFound: (groups, pages) =>
      `Групп одинаковых страниц: ${groups} — дубликатов, предложенных к удалению: ${pages}`,
    noGroup: 'При таком допуске повторяющихся страниц не найдено.',
    groupTitle: (n) => `Группа ${n}`,
    keptBadge: 'Сохраняется',
    duplicateBadge: 'Дубликат',
    pageLabel: (n) => `Страница ${n}`,
    pageAlt: (n) => `Страница ${n}`,
    selected: (n) => `Отмечено страниц: ${n}`,
    keptWarning: 'В документе должна остаться хотя бы одна страница.',
    removeButton: (n) => `Удалить ${n} ${formaRu(n, 'страницу', 'страницы', 'страниц')}`,
    busyMessage: 'Создание PDF без дубликатов…',
    limitTitle: 'Ограничение, о котором нужно знать',
    limitBody:
      'Сравнение в первую очередь основано на изображении страницы. Два экземпляра одной и той же формы, заполненные разными значениями, почти пиксель в пиксель похожи: VellumPDF различает их по текстовому слою документа, но у скана, который никогда не распознавали, его нет. На файлах такого типа проверяйте миниатюры перед удалением.',
    note: 'Оставшиеся страницы копируются как есть: без растеризации, без повторного сжатия, без потери текста.',
    errorEncrypted: 'Этот PDF защищён паролем и не может быть открыт.',
    errorOpen: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    errorExport: 'Не удалось создать документ. Повторите попытку.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    analysing: '正在比较页面…',
    pageInfo: (current, total) => `第 ${current} 页，共 ${total} 页`,
    cancel: '取消分析',
    toleranceLabel: '容差',
    toleranceHint:
      '两个页面指纹之间允许的差异。调低时，只合并几乎完全相同的页面；调高时，仅仅相似的页面也会被合并。',
    toleranceValue: (n) => `64 位中的 ${n} 位`,
    groupsFound: (groups, pages) =>
      `${groups} 组相同的页面——建议删除 ${pages} 个重复页`,
    noGroup: '在此容差下，没有发现重复的页面。',
    groupTitle: (n) => `第 ${n} 组`,
    keptBadge: '保留',
    duplicateBadge: '重复',
    pageLabel: (n) => `第 ${n} 页`,
    pageAlt: (n) => `第 ${n} 页`,
    selected: (n) => `已勾选 ${n} 页`,
    keptWarning: '文档中至少要保留一页。',
    removeButton: (n) => `删除 ${n} 页`,
    busyMessage: '正在创建不含重复页的 PDF…',
    limitTitle: '需要了解的一项限制',
    limitBody:
      '比较首先依据的是页面的图像。同一份表格的两份副本，如果填写了不同的内容，几乎逐像素都很相似：VellumPDF 会借助文档的文字层把它们区分开，但从未做过 OCR 的扫描件没有文字层。对这类文件，删除之前请先核对缩略图。',
    note: '保留的页面会原样复制：不栅格化，不重新压缩，文字也不会丢失。',
    errorEncrypted: '此 PDF 受密码保护，无法打开。',
    errorOpen: '无法打开此文件。请确认它是有效的 PDF。',
    errorExport: '无法生成文档。请重试。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    analysing: 'Porównywanie stron…',
    pageInfo: (current, total) => `Strona ${current} z ${total}`,
    cancel: 'Anuluj analizę',
    toleranceLabel: 'Tolerancja',
    toleranceHint:
      'Dopuszczalna różnica między dwoma odciskami cyfrowymi stron. Niska: grupowane są tylko strony niemal identyczne; wysoka: także te jedynie podobne.',
    toleranceValue: (n) => `${n} ${n === 1 ? 'bit' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'bity' : 'bitów'} z 64`,
    groupsFound: (groups, pages) =>
      `${groups} ${groups === 1 ? 'grupa' : groups % 10 >= 2 && groups % 10 <= 4 && !(groups % 100 >= 12 && groups % 100 <= 14) ? 'grupy' : 'grup'} identycznych stron — ${pages} ${pages === 1 ? 'zaproponowany duplikat' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'zaproponowane duplikaty' : 'zaproponowanych duplikatów'} do usunięcia`,
    noGroup: 'Przy tej tolerancji nie wykryto żadnej powtórzonej strony.',
    groupTitle: (n) => `Grupa ${n}`,
    keptBadge: 'Zachowana',
    duplicateBadge: 'Duplikat',
    pageLabel: (n) => `Strona ${n}`,
    pageAlt: (n) => `Strona ${n}`,
    selected: (n) => (n === 1 ? `${n} oznaczona strona` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} oznaczone strony` : `${n} oznaczonych stron`),
    keptWarning: 'Przynajmniej jedna strona musi pozostać w dokumencie.',
    removeButton: (n) => `Usuń ${n} ${n === 1 ? 'stronę' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    busyMessage: 'Tworzenie pliku PDF bez duplikatów…',
    limitTitle: 'Ograniczenie, które warto znać',
    limitBody:
      'Porównanie opiera się przede wszystkim na obrazie strony. Dwa egzemplarze tego samego formularza wypełnione różnymi wartościami wyglądają niemal identycznie piksel w piksel: VellumPDF rozróżnia je dzięki warstwie tekstowej dokumentu, ale skan, który nigdy nie przeszedł przez OCR, jej nie ma. W przypadku takich plików sprawdź miniatury przed usunięciem.',
    note: 'Zachowane strony są kopiowane w niezmienionej postaci: bez rasteryzacji, bez ponownej kompresji, bez utraty tekstu.',
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    errorOpen: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    errorExport: 'Nie udało się utworzyć dokumentu. Spróbuj ponownie.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    analysing: 'Sayfalar karşılaştırılıyor…',
    pageInfo: (current, total) => `${total} sayfadan ${current}.`,
    cancel: 'Analizi iptal et',
    toleranceLabel: 'Tolerans',
    toleranceHint:
      'İki sayfa parmak izi arasında izin verilen fark. Düşükse yalnızca neredeyse aynı sayfalar gruplanır; yüksekse yalnızca benzer olanlar da dahil edilir.',
    toleranceValue: (n) => `64 bitten ${n}`,
    groupsFound: (groups, pages) =>
      `${groups} özdeş sayfa grubu — silinmesi önerilen ${pages} kopya`,
    noGroup: 'Bu toleransla kopya sayfa tespit edilmedi.',
    groupTitle: (n) => `Grup ${n}`,
    keptBadge: 'Tutuldu',
    duplicateBadge: 'Kopya',
    pageLabel: (n) => `Sayfa ${n}`,
    pageAlt: (n) => `Sayfa ${n}`,
    selected: (n) => `${n} sayfa işaretlendi`,
    keptWarning: 'Belgede en az bir sayfa kalmalıdır.',
    removeButton: (n) => `${n} sayfayı sil`,
    busyMessage: 'Kopyalar olmadan PDF oluşturuluyor…',
    limitTitle: 'Bilinmesi gereken bir sınır',
    limitBody:
      'Karşılaştırma önce sayfanın görüntüsüne dayanır. Farklı değerlerle doldurulmuş aynı formun iki nüshası neredeyse piksel piksel birbirine benzer: VellumPDF, belgenin metin katmanı sayesinde bunları ayırt eder, ancak hiç OCR’den geçmemiş bir tarama hiçbir metin katmanına sahip değildir. Bu tür dosyalarda, silmeden önce küçük resimleri kontrol edin.',
    note: 'Tutulan sayfalar oldukları gibi kopyalanır: görüntüye dönüştürme yok, yeniden sıkıştırma yok, metin kaybı yok.',
    errorEncrypted: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    errorOpen: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    errorExport: 'Belge oluşturulamadı. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: () => 'halaman',
    analysing: 'Membandingkan halaman…',
    pageInfo: (current, total) => `Halaman ${current} dari ${total}`,
    cancel: 'Batalkan analisis',
    toleranceLabel: 'Toleransi',
    toleranceHint:
      'Perbedaan yang diizinkan antara dua sidik jari halaman. Rendah, hanya halaman yang hampir identik dikelompokkan; tinggi, halaman yang sekadar mirip juga ikut.',
    toleranceValue: (n) => `${n} bit dari 64`,
    groupsFound: (groups, pages) =>
      `${groups} kelompok halaman identik — ${pages} duplikat diusulkan untuk dihapus`,
    noGroup: 'Tidak ada halaman duplikat yang terdeteksi dengan toleransi ini.',
    groupTitle: (n) => `Kelompok ${n}`,
    keptBadge: 'Dipertahankan',
    duplicateBadge: 'Duplikat',
    pageLabel: (n) => `Halaman ${n}`,
    pageAlt: (n) => `Halaman ${n}`,
    selected: (n) => `${n} halaman ditandai`,
    keptWarning: 'Setidaknya satu halaman harus tetap ada dalam dokumen.',
    removeButton: (n) => `Hapus ${n} halaman`,
    busyMessage: 'Membuat PDF tanpa duplikat…',
    limitTitle: 'Batasan yang perlu diketahui',
    limitBody:
      'Perbandingan pertama-tama didasarkan pada gambar halaman. Dua salinan formulir yang sama diisi dengan nilai berbeda terlihat hampir sama persis piksel demi piksel: VellumPDF membedakannya berkat lapisan teks dokumen, tetapi hasil pindai yang belum pernah di-OCR tidak memilikinya. Pada berkas jenis ini, periksa miniaturnya sebelum menghapus.',
    note: 'Halaman yang dipertahankan disalin apa adanya: tanpa rasterisasi, tanpa kompresi ulang, tanpa kehilangan teks.',
    errorEncrypted: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    errorOpen: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    errorExport: 'Dokumen ini tidak dapat dihasilkan. Coba lagi.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    analysing: 'Pagina’s worden vergeleken…',
    pageInfo: (current, total) => `Pagina ${current} van ${total}`,
    cancel: 'Analyse annuleren',
    toleranceLabel: 'Tolerantie',
    toleranceHint:
      'Toegestaan verschil tussen twee digitale vingerafdrukken van een pagina. Laag: alleen bijna identieke pagina’s worden gegroepeerd; hoog: ook pagina’s die er alleen maar op lijken.',
    toleranceValue: (n) => `${n} bit${n !== 1 ? 's' : ''} van 64`,
    groupsFound: (groups, pages) =>
      `${groups} groep${groups !== 1 ? 'en' : ''} identieke pagina’s — ${pages} voorgestelde ${pages !== 1 ? 'duplicaten' : 'duplicaat'} om te verwijderen`,
    noGroup: 'Met deze tolerantie is geen dubbele pagina gedetecteerd.',
    groupTitle: (n) => `Groep ${n}`,
    keptBadge: 'Behouden',
    duplicateBadge: 'Duplicaat',
    pageLabel: (n) => `Pagina ${n}`,
    pageAlt: (n) => `Pagina ${n}`,
    selected: (n) => `${n} ${n !== 1 ? 'pagina’s gemarkeerd' : 'pagina gemarkeerd'}`,
    keptWarning: 'Er moet minstens één pagina in het document blijven.',
    removeButton: (n) => `${n} pagina${n !== 1 ? '’s' : ''} verwijderen`,
    busyMessage: 'PDF zonder duplicaten wordt gemaakt…',
    limitTitle: 'Een beperking die u moet kennen',
    limitBody:
      'De vergelijking is in de eerste plaats gebaseerd op het beeld van de pagina. Twee exemplaren van hetzelfde formulier, ingevuld met verschillende waarden, lijken bijna pixel voor pixel op elkaar: VellumPDF onderscheidt ze dankzij de tekstlaag van het document, maar een scan die nooit door OCR is gehaald heeft die niet. Controleer bij dit soort bestanden de miniaturen voordat u iets verwijdert.',
    note: 'De behouden pagina’s worden gekopieerd zoals ze zijn: zonder rasterisatie, zonder hercompressie, zonder tekstverlies.',
    errorEncrypted: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden geopend.',
    errorOpen: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    errorExport: 'Het document kan niet worden gegenereerd. Probeer het opnieuw.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay tệp PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: (_n) => 'trang',
    analysing: 'Đang so sánh các trang…',
    pageInfo: (current, total) => `Trang ${current} trên ${total}`,
    cancel: 'Hủy phân tích',
    toleranceLabel: 'Dung sai',
    toleranceHint:
      'Mức chênh lệch cho phép giữa hai dấu vân trang. Thấp, chỉ các trang gần như giống hệt nhau mới được gộp; cao, cả những trang chỉ tương tự cũng được gộp.',
    toleranceValue: (n) => `${n} bit trên 64`,
    groupsFound: (groups, pages) =>
      `${groups} nhóm trang giống hệt nhau — đề xuất xóa ${pages} trang trùng lặp`,
    noGroup: 'Không phát hiện trang trùng lặp nào ở mức dung sai này.',
    groupTitle: (n) => `Nhóm ${n}`,
    keptBadge: 'Giữ lại',
    duplicateBadge: 'Trùng lặp',
    pageLabel: (n) => `Trang ${n}`,
    pageAlt: (n) => `Trang ${n}`,
    selected: (n) => `${n} trang được chọn`,
    keptWarning: 'Phải giữ lại ít nhất một trang trong tài liệu.',
    removeButton: (n) => `Xóa ${n} trang`,
    busyMessage: 'Đang tạo PDF không có bản trùng lặp…',
    limitTitle: 'Một giới hạn cần biết',
    limitBody:
      'Việc so sánh trước tiên dựa trên hình ảnh của trang. Hai bản của cùng một biểu mẫu được điền giá trị khác nhau trông giống nhau gần như từng điểm ảnh: VellumPDF phân biệt chúng nhờ lớp văn bản của tài liệu, nhưng một bản quét chưa từng qua OCR thì không có lớp đó. Với loại tệp này, hãy kiểm tra các hình thu nhỏ trước khi xóa.',
    note: 'Các trang được giữ lại được sao chép nguyên trạng: không chuyển thành ảnh, không nén lại, không mất văn bản.',
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    errorOpen: 'Không thể mở tệp này. Hãy kiểm tra đây có phải là tệp PDF hợp lệ không.',
    errorExport: 'Không thể tạo tài liệu. Hãy thử lại.',
  },
}

export default function DuplicatePages() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [empreintes, setEmpreintes] = useState<EmpreintePage[]>([])
  const [vignettes, setVignettes] = useState<(string | null)[]>([])
  const [progress, setProgress] = useState({ current: 0, total: 0 })
  const [seuil, setSeuil] = useState(SEUIL_DOUBLON_DEFAUT)
  /** Cases modifiées à la main : elles priment sur la proposition. */
  const [overrides, setOverrides] = useState<Map<number, boolean>>(new Map())
  const [result, setResult] = useState<Uint8Array | null>(null)

  const bytesRef = useRef<Uint8Array | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const groupes = useMemo(() => grouperDoublons(empreintes, seuil), [empreintes, seuil])

  const aSupprimer = useMemo(() => {
    const set = new Set<number>()
    for (const g of groupes) {
      for (const d of g.doublons) if (overrides.get(d) ?? true) set.add(d)
    }
    return set
  }, [groupes, overrides])

  const doublonsProposes = useMemo(
    () => groupes.reduce((n, g) => n + g.doublons.length, 0),
    [groupes],
  )

  const reset = () => {
    abortRef.current?.abort()
    abortRef.current = null
    bytesRef.current = null
    setFileMeta(null)
    setEmpreintes([])
    setVignettes([])
    setOverrides(new Map())
    setSeuil(SEUIL_DOUBLON_DEFAUT)
    setResult(null)
    setError('')
    setProgress({ current: 0, total: 0 })
    setState('idle')
  }

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setError('')
    setResult(null)
    setEmpreintes([])
    setVignettes([])
    setOverrides(new Map())
    const controleur = new AbortController()
    abortRef.current = controleur
    setState('working')
    try {
      const bytes = await readFileBytes(file)
      bytesRef.current = bytes
      setFileMeta({ name: file.name, size: file.size })
      const e = await empreinterPages(bytes, {
        signal: controleur.signal,
        onProgress: (current, total) => setProgress({ current, total }),
      })
      setEmpreintes(e)
      setVignettes(new Array(e.length).fill(null))
      setState('ready')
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
    } catch (err) {
      if (estAnnulation(err)) {
        reset()
        return
      }
      setError(estErreurMotDePasse(err) ? t.errorEncrypted : t.errorOpen)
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

  const restantes = empreintes.length - aSupprimer.size
  const peutExporter = aSupprimer.size > 0 && restantes > 0

  /** Vignette d'une page, avec son numéro et son état. */
  const Vignette = ({
    index,
    coche,
    onClick,
  }: {
    index: number
    coche: boolean
    onClick?: () => void
  }) => {
    const contenu = (
      <>
        <div className="relative aspect-[3/4] w-full bg-vellum-200">
          <span className="absolute left-1.5 top-1.5 z-10 rounded-full bg-ink-900/80 px-2 py-0.5 text-[10px] font-semibold text-vellum-50">
            {index + 1}
          </span>
          {vignettes[index] ? (
            <img
              src={vignettes[index]!}
              alt={t.pageAlt(index + 1)}
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Loader2 className="size-5 animate-spin text-ink-500/40" />
            </div>
          )}
        </div>
        <p className="px-2 py-1.5 text-[11px] font-medium text-ink-500">
          {onClick ? (coche ? t.duplicateBadge : t.pageLabel(index + 1)) : t.keptBadge}
        </p>
      </>
    )
    if (!onClick) {
      return (
        <div className="w-28 shrink-0 overflow-hidden rounded-xl border border-ink-900/10 bg-vellum-100/60">
          {contenu}
        </div>
      )
    }
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={coche}
        className={`w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border text-left transition ${
          coche
            ? 'border-gold-400 bg-gold-400/10 ring-2 ring-gold-400/40'
            : 'border-ink-900/10 bg-vellum-100/60 hover:border-ink-900/25'
        }`}
      >
        {contenu}
      </button>
    )
  }

  if (state === 'working' && empreintes.length === 0 && fileMeta) {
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
    const filename = `${baseName(fileMeta.name)}-sans-doublons.pdf`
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
    <ToolShell tool={tool} wide={empreintes.length > 0}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabel}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && empreintes.length > 0 && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <CopyCheck className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{fileMeta.name}</p>
                <p className="text-xs text-ink-500">
                  {formatBytes(fileMeta.size, lang)} — {empreintes.length}{' '}
                  {t.pageWord(empreintes.length)}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="tolerance-doublons" className="text-sm font-semibold text-ink-900">
                  {t.toleranceLabel}
                </label>
                <p className="text-xs text-ink-500">{t.toleranceHint}</p>
                <div className="flex items-center gap-3">
                  <input
                    id="tolerance-doublons"
                    type="range"
                    min={SEUIL_DOUBLON_MIN}
                    max={SEUIL_DOUBLON_MAX}
                    step={1}
                    value={seuil}
                    onChange={(e) => setSeuil(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink-900/15 accent-gold-500"
                  />
                  <span className="w-32 shrink-0 text-right text-xs tabular-nums text-ink-500">
                    {t.toleranceValue(seuil)}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm">
              <span className="font-semibold text-ink-900">
                {groupes.length > 0 ? t.groupsFound(groupes.length, doublonsProposes) : t.noGroup}
              </span>
              {aSupprimer.size > 0 && (
                <span className="text-ink-500"> — {t.selected(aSupprimer.size)}</span>
              )}
            </p>

            {groupes.length > 0 && (
              <div className="flex max-h-[520px] flex-col gap-4 overflow-y-auto rounded-xl p-1">
                {groupes.map((g, i) => (
                  <div
                    key={g.original}
                    className="rounded-2xl border border-ink-900/8 bg-vellum-100/40 p-3"
                  >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
                      {t.groupTitle(i + 1)}
                    </p>
                    <div className="flex gap-3 overflow-x-auto pb-1">
                      <Vignette index={g.original} coche={false} />
                      {g.doublons.map((d) => (
                        <Vignette
                          key={d}
                          index={d}
                          coche={aSupprimer.has(d)}
                          onClick={() => basculer(d)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <p className="text-sm font-semibold text-ink-900">{t.limitTitle}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-500">{t.limitBody}</p>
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
