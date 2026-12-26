import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { openPdfJsDoc, readFileBytes, formatBytes, closePdfJsDoc, downloadBlob } from '../../lib/pdf'
import {
  extractPagesText,
  comparePagesText,
  compareVisual,
  type PageTextDiff,
  type PageVisualDiff,
} from '../../lib/compare'
import { genererRapportComparaison } from '../../lib/comparer-rapport'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, SegmentedControl } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'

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

const tool = getTool('comparer')!

interface SideFile {
  file: File
  bytes: Uint8Array
  numPages: number
}

interface PageInfo {
  pageIndex: number
  status: 'modifiee' | 'ajoutee' | 'supprimee' | 'identique'
  textDiff: PageTextDiff
  visualDiff: PageVisualDiff
}

interface Copy {
  beforeLabel: string
  afterLabel: string
  beforeSubject: string
  afterSubject: string
  dropReplace: string
  dropInitial: string
  dropHint: string
  pageWord: (n: number) => string
  loadErrorPassword: (label: string) => string
  loadErrorGeneric: (label: string) => string
  compareErrorPassword: string
  compareErrorGeneric: string
  unknownError: string
  busyAnalyzing: string
  busyPage: (i: number, total: number) => string
  statusMeta: Record<PageInfo['status'], string>
  viewText: string
  viewVisual: string
  pageTitle: (n: number) => string
  pctOfPage: (pct: number) => string
  visualAlt: (n: number) => string
  visualNote: string
  noTextOnPage: string
  showIdentical: string
  noPagesToShow: string
  compareOthers: string
  identicalDocs: string
  modifiedSummary: (modified: number, total: number) => string
  addedRemovedSummary: (added: number, removed: number) => string
  pagesAdded: (n: number) => string
  pagesRemoved: (n: number) => string
  compareButton: string
  exportReportButton: string
  exportReportBusy: string
  exportReportError: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    beforeLabel: 'Version d’origine',
    afterLabel: 'Version modifiée',
    beforeSubject: 'La version d’origine',
    afterSubject: 'La version modifiée',
    dropReplace: 'Remplacer ce fichier',
    dropInitial: 'Déposez le PDF ici',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    loadErrorPassword: (label) =>
      `${label} est protégée par mot de passe et ne peut pas être comparée.`,
    loadErrorGeneric: (label) => `${label} n’a pas pu être lue. Vérifiez qu’il s’agit bien d’un PDF valide.`,
    compareErrorPassword: 'Un des documents est protégé par mot de passe et ne peut pas être comparé.',
    compareErrorGeneric: 'Impossible de comparer ces documents. Vérifiez qu’il s’agit bien de PDF valides.',
    unknownError: 'Erreur inconnue.',
    busyAnalyzing: 'Analyse des documents…',
    busyPage: (i, total) => `Page ${i + 1} sur ${total}`,
    statusMeta: {
      modifiee: 'Modifiée',
      ajoutee: 'Ajoutée',
      supprimee: 'Supprimée',
      identique: 'Identique',
    },
    viewText: 'Texte',
    viewVisual: 'Visuel',
    pageTitle: (n) => `Page ${n}`,
    pctOfPage: (pct) => `${pct}% de la page`,
    visualAlt: (n) => `Aperçu de la page ${n}`,
    visualNote: 'Les zones teintées en or ont changé.',
    noTextOnPage: 'Cette page ne contient pas de texte identifiable.',
    showIdentical: 'Afficher aussi les pages identiques',
    noPagesToShow: 'Aucune page modifiée à afficher.',
    compareOthers: 'Comparer deux autres documents',
    identicalDocs: 'Les deux documents sont identiques.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified > 1 ? 'pages modifiées' : 'page modifiée'} sur ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added > 1 ? 'ajouts' : 'ajout'}, ${removed} ${removed > 1 ? 'suppressions' : 'suppression'}`,
    pagesAdded: (n) => `${n} ${n > 1 ? 'pages ajoutées' : 'page ajoutée'}`,
    pagesRemoved: (n) => `${n} ${n > 1 ? 'pages supprimées' : 'page supprimée'}`,
    compareButton: 'Comparer',
    exportReportButton: 'Exporter le rapport',
    exportReportBusy: 'Préparation du rapport…',
    exportReportError: 'Le rapport n’a pas pu être généré.',
  },
  de: {
    beforeLabel: 'Ursprüngliche Version',
    afterLabel: 'Geänderte Version',
    beforeSubject: 'Die ursprüngliche Version',
    afterSubject: 'Die geänderte Version',
    dropReplace: 'Diese Datei ersetzen',
    dropInitial: 'Legen Sie das PDF hier ab',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    loadErrorPassword: (label) =>
      `${label} ist passwortgeschützt und kann nicht verglichen werden.`,
    loadErrorGeneric: (label) =>
      `${label} konnte nicht gelesen werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.`,
    compareErrorPassword: 'Eines der Dokumente ist passwortgeschützt und kann nicht verglichen werden.',
    compareErrorGeneric: 'Diese Dokumente können nicht verglichen werden. Prüfen Sie, ob es sich um gültige PDF handelt.',
    unknownError: 'Unbekannter Fehler.',
    busyAnalyzing: 'Dokumente werden analysiert…',
    busyPage: (i, total) => `Seite ${i + 1} von ${total}`,
    statusMeta: {
      modifiee: 'Geändert',
      ajoutee: 'Hinzugefügt',
      supprimee: 'Entfernt',
      identique: 'Identisch',
    },
    viewText: 'Text',
    viewVisual: 'Visuell',
    pageTitle: (n) => `Seite ${n}`,
    pctOfPage: (pct) => `${pct}% der Seite`,
    visualAlt: (n) => `Vorschau der Seite ${n}`,
    visualNote: 'Die golden eingefärbten Bereiche haben sich geändert.',
    noTextOnPage: 'Diese Seite enthält keinen identifizierbaren Text.',
    showIdentical: 'Auch identische Seiten anzeigen',
    noPagesToShow: 'Keine geänderte Seite anzuzeigen.',
    compareOthers: 'Zwei andere Dokumente vergleichen',
    identicalDocs: 'Die beiden Dokumente sind identisch.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified > 1 ? 'Seiten geändert' : 'Seite geändert'} von ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added > 1 ? 'Ergänzungen' : 'Ergänzung'}, ${removed} ${removed > 1 ? 'Löschungen' : 'Löschung'}`,
    pagesAdded: (n) => `${n} ${n > 1 ? 'Seiten hinzugefügt' : 'Seite hinzugefügt'}`,
    pagesRemoved: (n) => `${n} ${n > 1 ? 'Seiten entfernt' : 'Seite entfernt'}`,
    compareButton: 'Vergleichen',
    exportReportButton: 'Bericht exportieren',
    exportReportBusy: 'Bericht wird vorbereitet…',
    exportReportError: 'Der Bericht konnte nicht erstellt werden.',
  },
  it: {
    beforeLabel: 'Versione originale',
    afterLabel: 'Versione modificata',
    beforeSubject: 'La versione originale',
    afterSubject: 'La versione modificata',
    dropReplace: 'Sostituisca questo file',
    dropInitial: 'Depositi qui il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    loadErrorPassword: (label) =>
      `${label} è protetta da password e non può essere confrontata.`,
    loadErrorGeneric: (label) =>
      `${label} non ha potuto essere letta. Verifichi che si tratti di un PDF valido.`,
    compareErrorPassword: 'Uno dei documenti è protetto da password e non può essere confrontato.',
    compareErrorGeneric: 'Impossibile confrontare questi documenti. Verifichi che si tratti di PDF validi.',
    unknownError: 'Errore sconosciuto.',
    busyAnalyzing: 'Analisi dei documenti in corso…',
    busyPage: (i, total) => `Pagina ${i + 1} di ${total}`,
    statusMeta: {
      modifiee: 'Modificata',
      ajoutee: 'Aggiunta',
      supprimee: 'Eliminata',
      identique: 'Identica',
    },
    viewText: 'Testo',
    viewVisual: 'Visivo',
    pageTitle: (n) => `Pagina ${n}`,
    pctOfPage: (pct) => `${pct}% della pagina`,
    visualAlt: (n) => `Anteprima della pagina ${n}`,
    visualNote: 'Le zone in oro sono cambiate.',
    noTextOnPage: 'Questa pagina non contiene testo identificabile.',
    showIdentical: 'Mostra anche le pagine identiche',
    noPagesToShow: 'Nessuna pagina modificata da visualizzare.',
    compareOthers: 'Confronta altri due documenti',
    identicalDocs: 'I due documenti sono identici.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified > 1 ? 'pagine modificate' : 'pagina modificata'} su ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added > 1 ? 'aggiunte' : 'aggiunta'}, ${removed} ${removed > 1 ? 'eliminazioni' : 'eliminazione'}`,
    pagesAdded: (n) => `${n} ${n > 1 ? 'pagine aggiunte' : 'pagina aggiunta'}`,
    pagesRemoved: (n) => `${n} ${n > 1 ? 'pagine eliminate' : 'pagina eliminata'}`,
    compareButton: 'Confronta',
    exportReportButton: 'Esporti il rapporto',
    exportReportBusy: 'Preparazione del rapporto…',
    exportReportError: 'Non è stato possibile generare il rapporto.',
  },
  en: {
    beforeLabel: 'Original version',
    afterLabel: 'Modified version',
    beforeSubject: 'The original version',
    afterSubject: 'The modified version',
    dropReplace: 'Replace this file',
    dropInitial: 'Drop the PDF here',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    loadErrorPassword: (label) =>
      `${label} is password-protected and cannot be compared.`,
    loadErrorGeneric: (label) => `${label} could not be read. Check that it is a valid PDF.`,
    compareErrorPassword: 'One of the documents is password-protected and cannot be compared.',
    compareErrorGeneric: 'These documents could not be compared. Check that they are valid PDFs.',
    unknownError: 'Unknown error.',
    busyAnalyzing: 'Analyzing documents…',
    busyPage: (i, total) => `Page ${i + 1} of ${total}`,
    statusMeta: {
      modifiee: 'Modified',
      ajoutee: 'Added',
      supprimee: 'Removed',
      identique: 'Identical',
    },
    viewText: 'Text',
    viewVisual: 'Visual',
    pageTitle: (n) => `Page ${n}`,
    pctOfPage: (pct) => `${pct}% of the page`,
    visualAlt: (n) => `Preview of page ${n}`,
    visualNote: 'The areas highlighted in gold have changed.',
    noTextOnPage: 'This page contains no identifiable text.',
    showIdentical: 'Also show identical pages',
    noPagesToShow: 'No modified page to display.',
    compareOthers: 'Compare two other documents',
    identicalDocs: 'The two documents are identical.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified > 1 ? 'pages modified' : 'page modified'} out of ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added > 1 ? 'additions' : 'addition'}, ${removed} ${removed > 1 ? 'deletions' : 'deletion'}`,
    pagesAdded: (n) => `${n} ${n > 1 ? 'pages added' : 'page added'}`,
    pagesRemoved: (n) => `${n} ${n > 1 ? 'pages removed' : 'page removed'}`,
    compareButton: 'Compare',
    exportReportButton: 'Export the report',
    exportReportBusy: 'Preparing the report…',
    exportReportError: 'The report could not be generated.',
  },
  es: {
    beforeLabel: 'Versión original',
    afterLabel: 'Versión modificada',
    beforeSubject: 'La versión original',
    afterSubject: 'La versión modificada',
    dropReplace: 'Reemplazar este archivo',
    dropInitial: 'Suelte el PDF aquí',
    dropHint: 'o haga clic para explorar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    loadErrorPassword: (label) =>
      `${label} está protegida con contraseña y no se puede comparar.`,
    loadErrorGeneric: (label) => `${label} no se pudo leer. Compruebe que se trate de un PDF válido.`,
    compareErrorPassword: 'Uno de los documentos está protegido con contraseña y no se puede comparar.',
    compareErrorGeneric: 'No se pueden comparar estos documentos. Compruebe que se trate de archivos PDF válidos.',
    unknownError: 'Error desconocido.',
    busyAnalyzing: 'Analizando los documentos…',
    busyPage: (i, total) => `Página ${i + 1} de ${total}`,
    statusMeta: {
      modifiee: 'Modificada',
      ajoutee: 'Añadida',
      supprimee: 'Eliminada',
      identique: 'Idéntica',
    },
    viewText: 'Texto',
    viewVisual: 'Visual',
    pageTitle: (n) => `Página ${n}`,
    pctOfPage: (pct) => `${pct}% de la página`,
    visualAlt: (n) => `Vista previa de la página ${n}`,
    visualNote: 'Las zonas resaltadas en dorado han cambiado.',
    noTextOnPage: 'Esta página no contiene texto identificable.',
    showIdentical: 'Mostrar también las páginas idénticas',
    noPagesToShow: 'No hay ninguna página modificada para mostrar.',
    compareOthers: 'Comparar otros dos documentos',
    identicalDocs: 'Los dos documentos son idénticos.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified !== 1 ? 'páginas modificadas' : 'página modificada'} de ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added !== 1 ? 'adiciones' : 'adición'}, ${removed} ${removed !== 1 ? 'eliminaciones' : 'eliminación'}`,
    pagesAdded: (n) => `${n} ${n !== 1 ? 'páginas añadidas' : 'página añadida'}`,
    pagesRemoved: (n) => `${n} ${n !== 1 ? 'páginas eliminadas' : 'página eliminada'}`,
    compareButton: 'Comparar',
    exportReportButton: 'Exportar el informe',
    exportReportBusy: 'Preparando el informe…',
    exportReportError: 'No se pudo generar el informe.',
  },
  pt: {
    beforeLabel: 'Versão original',
    afterLabel: 'Versão modificada',
    beforeSubject: 'A versão original',
    afterSubject: 'A versão modificada',
    dropReplace: 'Substituir este arquivo',
    dropInitial: 'Solte o PDF aqui',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    loadErrorPassword: (label) =>
      `${label} está protegida por senha e não pode ser comparada.`,
    loadErrorGeneric: (label) => `${label} não pôde ser lida. Verifique se é um PDF válido.`,
    compareErrorPassword: 'Um dos documentos está protegido por senha e não pode ser comparado.',
    compareErrorGeneric: 'Não foi possível comparar estes documentos. Verifique se são arquivos PDF válidos.',
    unknownError: 'Erro desconhecido.',
    busyAnalyzing: 'Analisando os documentos…',
    busyPage: (i, total) => `Página ${i + 1} de ${total}`,
    statusMeta: {
      modifiee: 'Modificada',
      ajoutee: 'Adicionada',
      supprimee: 'Excluída',
      identique: 'Idêntica',
    },
    viewText: 'Texto',
    viewVisual: 'Visual',
    pageTitle: (n) => `Página ${n}`,
    pctOfPage: (pct) => `${pct}% da página`,
    visualAlt: (n) => `Pré-visualização da página ${n}`,
    visualNote: 'As áreas destacadas em dourado mudaram.',
    noTextOnPage: 'Esta página não contém texto identificável.',
    showIdentical: 'Mostrar também as páginas idênticas',
    noPagesToShow: 'Nenhuma página modificada para mostrar.',
    compareOthers: 'Comparar outros dois documentos',
    identicalDocs: 'Os dois documentos são idênticos.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified !== 1 ? 'páginas modificadas' : 'página modificada'} de ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added !== 1 ? 'adições' : 'adição'}, ${removed} ${removed !== 1 ? 'exclusões' : 'exclusão'}`,
    pagesAdded: (n) => `${n} ${n !== 1 ? 'páginas adicionadas' : 'página adicionada'}`,
    pagesRemoved: (n) => `${n} ${n !== 1 ? 'páginas excluídas' : 'página excluída'}`,
    compareButton: 'Comparar',
    exportReportButton: 'Exportar o relatório',
    exportReportBusy: 'Preparando o relatório…',
    exportReportError: 'Não foi possível gerar o relatório.',
  },
  hi: {
    beforeLabel: 'मूल संस्करण',
    afterLabel: 'बदला हुआ संस्करण',
    beforeSubject: 'मूल संस्करण',
    afterSubject: 'बदला हुआ संस्करण',
    dropReplace: 'यह फ़ाइल बदलें',
    dropInitial: 'PDF यहाँ छोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    loadErrorPassword: (label) =>
      `${label} पासवर्ड से सुरक्षित है, इसलिए उसकी तुलना नहीं की जा सकती।`,
    loadErrorGeneric: (label) => `${label} को पढ़ा नहीं जा सका। जाँच लें कि यह सचमुच एक मान्य PDF है।`,
    compareErrorPassword: 'एक दस्तावेज़ पासवर्ड से सुरक्षित है और उसकी तुलना नहीं की जा सकती।',
    compareErrorGeneric: 'इन दस्तावेज़ों की तुलना नहीं की जा सकी। जाँच लें कि ये सचमुच मान्य PDF हैं।',
    unknownError: 'अज्ञात त्रुटि।',
    busyAnalyzing: 'दस्तावेज़ों का विश्लेषण हो रहा है…',
    busyPage: (i, total) => `पृष्ठ ${i + 1} / ${total}`,
    statusMeta: {
      modifiee: 'बदला गया',
      ajoutee: 'जोड़ा गया',
      supprimee: 'हटाया गया',
      identique: 'समान',
    },
    viewText: 'टेक्स्ट',
    viewVisual: 'दृश्य',
    pageTitle: (n) => `पृष्ठ ${n}`,
    pctOfPage: (pct) => `पृष्ठ का ${pct}%`,
    visualAlt: (n) => `पृष्ठ ${n} का प्रीव्यू`,
    visualNote: 'सुनहरे रंग में रंगे हिस्से बदल गए हैं।',
    noTextOnPage: 'इस पृष्ठ में पहचानने योग्य टेक्स्ट नहीं है।',
    showIdentical: 'समान पृष्ठ भी दिखाएँ',
    noPagesToShow: 'दिखाने के लिए कोई बदला हुआ पृष्ठ नहीं है।',
    compareOthers: 'दो और दस्तावेज़ों की तुलना करें',
    identicalDocs: 'दोनों दस्तावेज़ एक जैसे हैं।',
    modifiedSummary: (modified, total) =>
      `${total} में से ${modified} पृष्ठ बदले`,
    addedRemovedSummary: (added, removed) =>
      `${added} जोड़े गए, ${removed} हटाए गए`,
    pagesAdded: (n) => `${n} पृष्ठ जोड़े गए`,
    pagesRemoved: (n) => `${n} पृष्ठ हटाए गए`,
    compareButton: 'तुलना करें',
    exportReportButton: 'रिपोर्ट एक्सपोर्ट करें',
    exportReportBusy: 'रिपोर्ट तैयार हो रही है…',
    exportReportError: 'रिपोर्ट नहीं बन सकी।',
  },
  ar: {
    beforeLabel: 'النسخة الأصلية',
    afterLabel: 'النسخة المعدّلة',
    beforeSubject: 'النسخة الأصلية',
    afterSubject: 'النسخة المعدّلة',
    dropReplace: 'استبدال هذا الملف',
    dropInitial: 'أفلت ملف PDF هنا',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : 'صفحة'),
    loadErrorPassword: (label) =>
      `${label} محمية بكلمة مرور ولا يمكن مقارنتها.`,
    loadErrorGeneric: (label) => `تعذّرت قراءة ${label}. تأكد من أنها ملف PDF صالح.`,
    compareErrorPassword: 'أحد المستندين محمي بكلمة مرور ولا يمكن مقارنته.',
    compareErrorGeneric: 'تعذّرت مقارنة هذين المستندين. تأكد من أنهما ملفا PDF صالحان.',
    unknownError: 'خطأ غير معروف.',
    busyAnalyzing: 'جارٍ تحليل المستندين…',
    busyPage: (i, total) => `الصفحة ${i + 1} من ${total}`,
    statusMeta: {
      modifiee: 'معدّلة',
      ajoutee: 'مضافة',
      supprimee: 'محذوفة',
      identique: 'مطابقة',
    },
    viewText: 'النص',
    viewVisual: 'المرئي',
    pageTitle: (n) => `الصفحة ${n}`,
    pctOfPage: (pct) => `${pct}% من الصفحة`,
    visualAlt: (n) => `معاينة الصفحة ${n}`,
    visualNote: 'المناطق الملوّنة بالذهبي هي التي تغيّرت.',
    noTextOnPage: 'لا تحتوي هذه الصفحة على نص يمكن تمييزه.',
    showIdentical: 'عرض الصفحات المتطابقة أيضًا',
    noPagesToShow: 'لا توجد صفحة معدّلة لعرضها.',
    compareOthers: 'مقارنة مستندين آخرين',
    identicalDocs: 'المستندان متطابقان.',
    modifiedSummary: (modified, total) =>
      `الصفحات المعدّلة: ${modified} من ${total}`,
    addedRemovedSummary: (added, removed) =>
      `الإضافات: ${added}، والحذوفات: ${removed}`,
    pagesAdded: (n) => `الصفحات المضافة: ${n}`,
    pagesRemoved: (n) => `الصفحات المحذوفة: ${n}`,
    compareButton: 'مقارنة',
    exportReportButton: 'تصدير التقرير',
    exportReportBusy: 'جارٍ تحضير التقرير…',
    exportReportError: 'تعذّر إنشاء التقرير.',
  },
  th: {
    beforeLabel: 'เวอร์ชันต้นฉบับ',
    afterLabel: 'เวอร์ชันที่แก้ไข',
    beforeSubject: 'เวอร์ชันต้นฉบับ',
    afterSubject: 'เวอร์ชันที่แก้ไข',
    dropReplace: 'เปลี่ยนไฟล์นี้',
    dropInitial: 'วาง PDF ที่นี่',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    loadErrorPassword: (label) =>
      `${label}ป้องกันด้วยรหัสผ่านและเปรียบเทียบไม่ได้`,
    loadErrorGeneric: (label) => `อ่าน${label}ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง`,
    compareErrorPassword: 'เอกสารหนึ่งป้องกันด้วยรหัสผ่านและเปรียบเทียบไม่ได้',
    compareErrorGeneric: 'เปรียบเทียบเอกสารเหล่านี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    unknownError: 'ข้อผิดพลาดที่ไม่ทราบสาเหตุ',
    busyAnalyzing: 'กำลังวิเคราะห์เอกสาร…',
    busyPage: (i, total) => `หน้า ${i + 1} จาก ${total}`,
    statusMeta: {
      modifiee: 'แก้ไขแล้ว',
      ajoutee: 'เพิ่มแล้ว',
      supprimee: 'ลบแล้ว',
      identique: 'เหมือนกัน',
    },
    viewText: 'ข้อความ',
    viewVisual: 'ภาพ',
    pageTitle: (n) => `หน้า ${n}`,
    pctOfPage: (pct) => `${pct}% ของหน้า`,
    visualAlt: (n) => `ตัวอย่างหน้า ${n}`,
    visualNote: 'พื้นที่ที่แต่งสีทองคือส่วนที่เปลี่ยนไป',
    noTextOnPage: 'หน้านี้ไม่มีข้อความที่ระบุได้',
    showIdentical: 'แสดงหน้าที่เหมือนกันด้วย',
    noPagesToShow: 'ไม่มีหน้าที่แก้ไขให้แสดง',
    compareOthers: 'เปรียบเทียบเอกสารอีกสองฉบับ',
    identicalDocs: 'เอกสารทั้งสองฉบับเหมือนกัน',
    modifiedSummary: (modified, total) =>
      `แก้ไข ${modified} หน้า จากทั้งหมด ${total} หน้า`,
    addedRemovedSummary: (added, removed) =>
      `เพิ่ม ${added} รายการ ลบ ${removed} รายการ`,
    pagesAdded: (n) => `เพิ่ม ${n} หน้า`,
    pagesRemoved: (n) => `ลบ ${n} หน้า`,
    compareButton: 'เปรียบเทียบ',
    exportReportButton: 'ส่งออกรายงาน',
    exportReportBusy: 'กำลังเตรียมรายงาน…',
    exportReportError: 'สร้างรายงานไม่ได้',
  },
  ja: {
    beforeLabel: '元のバージョン',
    afterLabel: '変更後のバージョン',
    beforeSubject: '元のバージョン',
    afterSubject: '変更後のバージョン',
    dropReplace: 'このファイルを置き換える',
    dropInitial: 'ここにPDFをドロップ',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    loadErrorPassword: (label) =>
      `${label}はパスワードで保護されているため、比較できません。`,
    loadErrorGeneric: (label) => `${label}を読み取れませんでした。有効なPDFかどうかご確認ください。`,
    compareErrorPassword: 'いずれかのドキュメントがパスワードで保護されているため、比較できません。',
    compareErrorGeneric: 'これらのドキュメントを比較できませんでした。有効なPDFファイルかどうかご確認ください。',
    unknownError: '不明なエラーです。',
    busyAnalyzing: 'ドキュメントを解析しています…',
    busyPage: (i, total) => `${total}ページ中${i + 1}ページ目`,
    statusMeta: {
      modifiee: '変更',
      ajoutee: '追加',
      supprimee: '削除',
      identique: '同一',
    },
    viewText: 'テキスト',
    viewVisual: 'ビジュアル',
    pageTitle: (n) => `${n}ページ`,
    pctOfPage: (pct) => `ページの${pct}％`,
    visualAlt: (n) => `${n}ページのプレビュー`,
    visualNote: '金色で強調された部分が変更された箇所です。',
    noTextOnPage: 'このページには、確認できるテキストがありません。',
    showIdentical: '同一のページも表示する',
    noPagesToShow: '表示する変更ページはありません。',
    compareOthers: '別の2つのドキュメントを比較',
    identicalDocs: '2つのドキュメントは同一です。',
    modifiedSummary: (modified, total) => `${total}ページ中、${modified}ページが変更されました`,
    addedRemovedSummary: (added, removed) => `追加 ${added}件、削除 ${removed}件`,
    pagesAdded: (n) => `追加されたページ：${n}ページ`,
    pagesRemoved: (n) => `削除されたページ：${n}ページ`,
    compareButton: '比較する',
    exportReportButton: 'レポートを書き出す',
    exportReportBusy: 'レポートを準備しています…',
    exportReportError: 'レポートを作成できませんでした。',
  },
  uk: {
    beforeLabel: 'Оригінальна версія',
    afterLabel: 'Змінена версія',
    beforeSubject: 'Оригінальна версія',
    afterSubject: 'Змінена версія',
    dropReplace: 'Замінити цей файл',
    dropInitial: 'Перетягніть сюди PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    loadErrorPassword: (label) =>
      `${label} захищено паролем, і її не можна порівняти.`,
    loadErrorGeneric: (label) => `${label} не вдалося прочитати. Перевірте, чи це дійсний PDF.`,
    compareErrorPassword: 'Один із документів захищено паролем, і його не можна порівняти.',
    compareErrorGeneric: 'Не вдалося порівняти ці документи. Перевірте, чи це дійсні PDF-файли.',
    unknownError: 'Невідома помилка.',
    busyAnalyzing: 'Аналіз документів…',
    busyPage: (i, total) => `Сторінка ${i + 1} із ${total}`,
    statusMeta: {
      modifiee: 'Змінено',
      ajoutee: 'Додано',
      supprimee: 'Видалено',
      identique: 'Ідентична',
    },
    viewText: 'Текст',
    viewVisual: 'Візуально',
    pageTitle: (n) => `Сторінка ${n}`,
    pctOfPage: (pct) => `${pct}% сторінки`,
    visualAlt: (n) => `Попередній перегляд сторінки ${n}`,
    visualNote: 'Ділянки, виділені золотистим, змінилися.',
    noTextOnPage: 'Ця сторінка не містить тексту, який можна визначити.',
    showIdentical: 'Показувати також ідентичні сторінки',
    noPagesToShow: 'Немає змінених сторінок для показу.',
    compareOthers: 'Порівняти інші два документи',
    identicalDocs: 'Обидва документи ідентичні.',
    modifiedSummary: (modified, total) =>
      `${modified} ${formaUk(modified, 'змінена сторінка', 'змінені сторінки', 'змінених сторінок')} із ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${formaUk(added, 'додавання', 'додавання', 'додавань')}, ${removed} ${formaUk(removed, 'видалення', 'видалення', 'видалень')}`,
    pagesAdded: (n) => `${n} ${formaUk(n, 'додана сторінка', 'додані сторінки', 'доданих сторінок')}`,
    pagesRemoved: (n) => `${n} ${formaUk(n, 'видалена сторінка', 'видалені сторінки', 'видалених сторінок')}`,
    compareButton: 'Порівняти',
    exportReportButton: 'Експортувати звіт',
    exportReportBusy: 'Підготовка звіту…',
    exportReportError: 'Не вдалося створити звіт.',
  },
  ko: {
    beforeLabel: '원본 버전',
    afterLabel: '수정된 버전',
    beforeSubject: '원본 버전',
    afterSubject: '수정된 버전',
    dropReplace: '이 파일 바꾸기',
    dropInitial: 'PDF를 여기에 놓으세요',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    loadErrorPassword: (label) =>
      `${label}은(는) 비밀번호로 보호되어 있어 비교할 수 없습니다.`,
    loadErrorGeneric: (label) => `${label}을(를) 읽을 수 없습니다. 올바른 PDF인지 확인해 주세요.`,
    compareErrorPassword: '문서 중 하나가 비밀번호로 보호되어 있어 비교할 수 없습니다.',
    compareErrorGeneric: '이 문서들을 비교할 수 없습니다. 올바른 PDF 파일인지 확인해 주세요.',
    unknownError: '알 수 없는 오류입니다.',
    busyAnalyzing: '문서를 분석하는 중…',
    busyPage: (i, total) => `${total}페이지 중 ${i + 1}페이지`,
    statusMeta: {
      modifiee: '수정됨',
      ajoutee: '추가됨',
      supprimee: '삭제됨',
      identique: '동일',
    },
    viewText: '텍스트',
    viewVisual: '시각',
    pageTitle: (n) => `${n}페이지`,
    pctOfPage: (pct) => `페이지의 ${pct}%`,
    visualAlt: (n) => `${n}페이지 미리보기`,
    visualNote: '금색으로 강조된 영역이 바뀐 부분입니다.',
    noTextOnPage: '이 페이지에는 식별할 수 있는 텍스트가 없습니다.',
    showIdentical: '동일한 페이지도 함께 표시',
    noPagesToShow: '표시할 수정된 페이지가 없습니다.',
    compareOthers: '다른 문서 두 개 비교하기',
    identicalDocs: '두 문서가 동일합니다.',
    modifiedSummary: (modified, total) =>
      `전체 ${total}페이지 중 ${modified}페이지 수정됨`,
    addedRemovedSummary: (added, removed) =>
      `추가 ${added}건, 삭제 ${removed}건`,
    pagesAdded: (n) => `추가된 페이지 ${n}개`,
    pagesRemoved: (n) => `삭제된 페이지 ${n}개`,
    compareButton: '비교',
    exportReportButton: '보고서 내보내기',
    exportReportBusy: '보고서를 준비하는 중…',
    exportReportError: '보고서를 만들 수 없습니다.',
  },
  ru: {
    beforeLabel: 'Исходная версия',
    afterLabel: 'Изменённая версия',
    beforeSubject: 'Исходная версия',
    afterSubject: 'Изменённая версия',
    dropReplace: 'Заменить этот файл',
    dropInitial: 'Перетащите сюда PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    loadErrorPassword: (label) =>
      `${label}: файл защищён паролем и не может быть сравнён.`,
    loadErrorGeneric: (label) => `${label}: не удалось прочитать файл. Убедитесь, что это действительно исправный PDF.`,
    compareErrorPassword: 'Один из документов защищён паролем и не может быть сравнён.',
    compareErrorGeneric: 'Не удалось сравнить эти документы. Убедитесь, что это действительно исправные PDF.',
    unknownError: 'Неизвестная ошибка.',
    busyAnalyzing: 'Анализ документов…',
    busyPage: (i, total) => `Страница ${i + 1} из ${total}`,
    statusMeta: {
      modifiee: 'Изменена',
      ajoutee: 'Добавлена',
      supprimee: 'Удалена',
      identique: 'Идентична',
    },
    viewText: 'Текст',
    viewVisual: 'Изображение',
    pageTitle: (n) => `Страница ${n}`,
    pctOfPage: (pct) => `${pct}% страницы`,
    visualAlt: (n) => `Предварительный просмотр страницы ${n}`,
    visualNote: 'Области, окрашенные золотым цветом, изменились.',
    noTextOnPage: 'На этой странице нет различимого текста.',
    showIdentical: 'Показывать также идентичные страницы',
    noPagesToShow: 'Нет изменённых страниц для показа.',
    compareOthers: 'Сравнить два других документа',
    identicalDocs: 'Оба документа идентичны.',
    modifiedSummary: (modified, total) =>
      `Изменено страниц: ${modified} из ${total}`,
    addedRemovedSummary: (added, removed) =>
      `Добавлено: ${added}, удалено: ${removed}`,
    pagesAdded: (n) => `Добавлено страниц: ${n}`,
    pagesRemoved: (n) => `Удалено страниц: ${n}`,
    compareButton: 'Сравнить',
    exportReportButton: 'Экспортировать отчёт',
    exportReportBusy: 'Подготовка отчёта…',
    exportReportError: 'Не удалось создать отчёт.',
  },
  zh: {
    beforeLabel: '原始版本',
    afterLabel: '修改后的版本',
    beforeSubject: '原始版本',
    afterSubject: '修改后的版本',
    dropReplace: '更换此文件',
    dropInitial: '请把 PDF 放到这里',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    loadErrorPassword: (label) =>
      `${label}受密码保护，无法进行对比。`,
    loadErrorGeneric: (label) => `无法读取${label}。请确认它是有效的 PDF。`,
    compareErrorPassword: '其中一个文档受密码保护，无法进行对比。',
    compareErrorGeneric: '无法对比这些文档。请确认它们是有效的 PDF。',
    unknownError: '未知错误。',
    busyAnalyzing: '正在分析文档…',
    busyPage: (i, total) => `第 ${i + 1} 页，共 ${total} 页`,
    statusMeta: {
      modifiee: '已修改',
      ajoutee: '新增',
      supprimee: '已删除',
      identique: '相同',
    },
    viewText: '文字',
    viewVisual: '图像',
    pageTitle: (n) => `第 ${n} 页`,
    pctOfPage: (pct) => `占页面的 ${pct}%`,
    visualAlt: (n) => `第 ${n} 页的预览`,
    visualNote: '金色标示的区域有变化。',
    noTextOnPage: '这一页不包含可识别的文字。',
    showIdentical: '同时显示相同的页面',
    noPagesToShow: '没有可显示的已修改页面。',
    compareOthers: '对比另外两个文档',
    identicalDocs: '两个文档完全相同。',
    modifiedSummary: (modified, total) =>
      `共 ${total} 页，其中 ${modified} 页有修改`,
    addedRemovedSummary: (added, removed) =>
      `${added} 处新增，${removed} 处删除`,
    pagesAdded: (n) => `新增 ${n} 页`,
    pagesRemoved: (n) => `删除 ${n} 页`,
    compareButton: '开始对比',
    exportReportButton: '导出报告',
    exportReportBusy: '正在准备报告…',
    exportReportError: '无法生成报告。',
  },
  pl: {
    beforeLabel: 'Wersja oryginalna',
    afterLabel: 'Wersja zmieniona',
    beforeSubject: 'Wersja oryginalna',
    afterSubject: 'Wersja zmieniona',
    dropReplace: 'Zastąp ten plik',
    dropInitial: 'Upuść tutaj plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    loadErrorPassword: (label) =>
      `${label} jest zabezpieczona hasłem i nie można jej porównać.`,
    loadErrorGeneric: (label) => `Nie udało się odczytać ${label}. Sprawdź, czy to prawidłowy plik PDF.`,
    compareErrorPassword: 'Jeden z dokumentów jest zabezpieczony hasłem i nie można go porównać.',
    compareErrorGeneric: 'Nie udało się porównać tych dokumentów. Sprawdź, czy to prawidłowe pliki PDF.',
    unknownError: 'Nieznany błąd.',
    busyAnalyzing: 'Analizowanie dokumentów…',
    busyPage: (i, total) => `Strona ${i + 1} z ${total}`,
    statusMeta: {
      modifiee: 'Zmieniona',
      ajoutee: 'Dodana',
      supprimee: 'Usunięta',
      identique: 'Identyczna',
    },
    viewText: 'Tekst',
    viewVisual: 'Wizualnie',
    pageTitle: (n) => `Strona ${n}`,
    pctOfPage: (pct) => `${pct}% strony`,
    visualAlt: (n) => `Podgląd strony ${n}`,
    visualNote: 'Obszary wyróżnione na złoto uległy zmianie.',
    noTextOnPage: 'Ta strona nie zawiera rozpoznawalnego tekstu.',
    showIdentical: 'Pokaż też identyczne strony',
    noPagesToShow: 'Brak zmienionych stron do pokazania.',
    compareOthers: 'Porównaj dwa inne dokumenty',
    identicalDocs: 'Oba dokumenty są identyczne.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified === 1 ? 'zmieniona strona' : modified % 10 >= 2 && modified % 10 <= 4 && !(modified % 100 >= 12 && modified % 100 <= 14) ? 'zmienione strony' : 'zmienionych stron'} z ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added === 1 ? 'dodanie' : added % 10 >= 2 && added % 10 <= 4 && !(added % 100 >= 12 && added % 100 <= 14) ? 'dodania' : 'dodań'}, ${removed} ${removed === 1 ? 'usunięcie' : removed % 10 >= 2 && removed % 10 <= 4 && !(removed % 100 >= 12 && removed % 100 <= 14) ? 'usunięcia' : 'usunięć'}`,
    pagesAdded: (n) => (n === 1 ? `${n} dodana strona` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} dodane strony` : `${n} dodanych stron`),
    pagesRemoved: (n) => (n === 1 ? `${n} usunięta strona` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} usunięte strony` : `${n} usuniętych stron`),
    compareButton: 'Porównaj',
    exportReportButton: 'Eksportuj raport',
    exportReportBusy: 'Przygotowywanie raportu…',
    exportReportError: 'Nie udało się utworzyć raportu.',
  },
  tr: {
    beforeLabel: 'Orijinal sürüm',
    afterLabel: 'Değiştirilmiş sürüm',
    beforeSubject: 'Orijinal sürüm',
    afterSubject: 'Değiştirilmiş sürüm',
    dropReplace: 'Bu dosyayı değiştir',
    dropInitial: 'PDF’i buraya bırakın',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    loadErrorPassword: (label) =>
      `${label} parola korumalı ve karşılaştırılamıyor.`,
    loadErrorGeneric: (label) => `${label} okunamadı. Geçerli bir PDF olduğundan emin olun.`,
    compareErrorPassword: 'Belgelerden biri parola korumalı ve karşılaştırılamıyor.',
    compareErrorGeneric: 'Bu belgeler karşılaştırılamadı. Geçerli PDF dosyaları olduğundan emin olun.',
    unknownError: 'Bilinmeyen hata.',
    busyAnalyzing: 'Belgeler inceleniyor…',
    busyPage: (i, total) => `${total} sayfadan ${i + 1}.`,
    statusMeta: {
      modifiee: 'Değiştirildi',
      ajoutee: 'Eklendi',
      supprimee: 'Silindi',
      identique: 'Aynı',
    },
    viewText: 'Metin',
    viewVisual: 'Görsel',
    pageTitle: (n) => `Sayfa ${n}`,
    pctOfPage: (pct) => `sayfanın %${pct}’i`,
    visualAlt: (n) => `Sayfa ${n} önizlemesi`,
    visualNote: 'Altın renkle vurgulanan alanlar değişti.',
    noTextOnPage: 'Bu sayfada tanınabilir metin bulunmuyor.',
    showIdentical: 'Aynı sayfaları da göster',
    noPagesToShow: 'Gösterilecek değiştirilmiş sayfa yok.',
    compareOthers: 'Başka iki belgeyi karşılaştır',
    identicalDocs: 'İki belge birbirinin aynısı.',
    modifiedSummary: (modified, total) =>
      `${total} sayfadan ${modified} tanesi değiştirildi`,
    addedRemovedSummary: (added, removed) =>
      `${added} ekleme, ${removed} silme`,
    pagesAdded: (n) => `${n} sayfa eklendi`,
    pagesRemoved: (n) => `${n} sayfa silindi`,
    compareButton: 'Karşılaştır',
    exportReportButton: 'Raporu dışa aktar',
    exportReportBusy: 'Rapor hazırlanıyor…',
    exportReportError: 'Rapor oluşturulamadı.',
  },
  id: {
    beforeLabel: 'Versi asli',
    afterLabel: 'Versi yang diubah',
    beforeSubject: 'Versi asli',
    afterSubject: 'Versi yang diubah',
    dropReplace: 'Ganti berkas ini',
    dropInitial: 'Letakkan PDF di sini',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: () => 'halaman',
    loadErrorPassword: (label) =>
      `${label} dilindungi kata sandi dan tidak dapat dibandingkan.`,
    loadErrorGeneric: (label) => `${label} tidak dapat dibaca. Periksa apakah berkas ini PDF yang valid.`,
    compareErrorPassword: 'Salah satu dokumen dilindungi kata sandi dan tidak dapat dibandingkan.',
    compareErrorGeneric: 'Dokumen ini tidak dapat dibandingkan. Periksa apakah berkas ini PDF yang valid.',
    unknownError: 'Kesalahan tidak diketahui.',
    busyAnalyzing: 'Menganalisis dokumen…',
    busyPage: (i, total) => `Halaman ${i + 1} dari ${total}`,
    statusMeta: {
      modifiee: 'Diubah',
      ajoutee: 'Ditambahkan',
      supprimee: 'Dihapus',
      identique: 'Identik',
    },
    viewText: 'Teks',
    viewVisual: 'Visual',
    pageTitle: (n) => `Halaman ${n}`,
    pctOfPage: (pct) => `${pct}% dari halaman`,
    visualAlt: (n) => `Pratinjau halaman ${n}`,
    visualNote: 'Area yang disorot emas telah berubah.',
    noTextOnPage: 'Halaman ini tidak mengandung teks yang dapat dikenali.',
    showIdentical: 'Tampilkan juga halaman yang identik',
    noPagesToShow: 'Tidak ada halaman yang diubah untuk ditampilkan.',
    compareOthers: 'Bandingkan dua dokumen lain',
    identicalDocs: 'Kedua dokumen identik.',
    modifiedSummary: (modified, total) =>
      `${modified} halaman diubah dari ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} penambahan, ${removed} penghapusan`,
    pagesAdded: (n) => `${n} halaman ditambahkan`,
    pagesRemoved: (n) => `${n} halaman dihapus`,
    compareButton: 'Bandingkan',
    exportReportButton: 'Ekspor laporan',
    exportReportBusy: 'Menyiapkan laporan…',
    exportReportError: 'Laporan tidak dapat dihasilkan.',
  },
  nl: {
    beforeLabel: 'Oorspronkelijke versie',
    afterLabel: 'Gewijzigde versie',
    beforeSubject: 'De oorspronkelijke versie',
    afterSubject: 'De gewijzigde versie',
    dropReplace: 'Dit bestand vervangen',
    dropInitial: 'Sleep de PDF hierheen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? 'pagina’s' : 'pagina'),
    loadErrorPassword: (label) =>
      `${label} is beveiligd met een wachtwoord en kan niet worden vergeleken.`,
    loadErrorGeneric: (label) => `${label} kon niet worden gelezen. Controleer of het om een geldig PDF-bestand gaat.`,
    compareErrorPassword: 'Een van de documenten is beveiligd met een wachtwoord en kan niet worden vergeleken.',
    compareErrorGeneric: 'Deze documenten kunnen niet worden vergeleken. Controleer of het om geldige PDF-bestanden gaat.',
    unknownError: 'Onbekende fout.',
    busyAnalyzing: 'Documenten worden geanalyseerd…',
    busyPage: (i, total) => `Pagina ${i + 1} van ${total}`,
    statusMeta: {
      modifiee: 'Gewijzigd',
      ajoutee: 'Toegevoegd',
      supprimee: 'Verwijderd',
      identique: 'Identiek',
    },
    viewText: 'Tekst',
    viewVisual: 'Visueel',
    pageTitle: (n) => `Pagina ${n}`,
    pctOfPage: (pct) => `${pct}% van de pagina`,
    visualAlt: (n) => `Voorbeeld van pagina ${n}`,
    visualNote: 'De goudkleurig gemarkeerde zones zijn gewijzigd.',
    noTextOnPage: 'Deze pagina bevat geen herkenbare tekst.',
    showIdentical: 'Ook de identieke pagina’s tonen',
    noPagesToShow: 'Geen enkele gewijzigde pagina om te tonen.',
    compareOthers: 'Twee andere documenten vergelijken',
    identicalDocs: 'De twee documenten zijn identiek.',
    modifiedSummary: (modified, total) =>
      `${modified} ${modified !== 1 ? 'pagina’s gewijzigd' : 'pagina gewijzigd'} van ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} ${added !== 1 ? 'toevoegingen' : 'toevoeging'}, ${removed} ${removed !== 1 ? 'verwijderingen' : 'verwijdering'}`,
    pagesAdded: (n) => `${n} ${n !== 1 ? 'pagina’s toegevoegd' : 'pagina toegevoegd'}`,
    pagesRemoved: (n) => `${n} ${n !== 1 ? 'pagina’s verwijderd' : 'pagina verwijderd'}`,
    compareButton: 'Vergelijken',
    exportReportButton: 'Rapport exporteren',
    exportReportBusy: 'Rapport wordt voorbereid…',
    exportReportError: 'Het rapport kan niet worden gegenereerd.',
  },
  vi: {
    beforeLabel: 'Phiên bản gốc',
    afterLabel: 'Phiên bản đã sửa',
    beforeSubject: 'Phiên bản gốc',
    afterSubject: 'Phiên bản đã sửa',
    dropReplace: 'Thay tệp này',
    dropInitial: 'Thả tệp PDF vào đây',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: () => 'trang',
    loadErrorPassword: (label) =>
      `${label} được bảo vệ bằng mật khẩu nên không thể so sánh được.`,
    loadErrorGeneric: (label) => `Không thể đọc ${label}. Hãy kiểm tra xem đây có phải là tệp PDF hợp lệ không.`,
    compareErrorPassword: 'Một trong hai tài liệu được bảo vệ bằng mật khẩu nên không thể so sánh được.',
    compareErrorGeneric: 'Không thể so sánh hai tài liệu này. Hãy kiểm tra xem đây có phải là các tệp PDF hợp lệ không.',
    unknownError: 'Lỗi không xác định.',
    busyAnalyzing: 'Đang phân tích các tài liệu…',
    busyPage: (i, total) => `Trang ${i + 1} trên ${total}`,
    statusMeta: {
      modifiee: 'Đã sửa',
      ajoutee: 'Đã thêm',
      supprimee: 'Đã xóa',
      identique: 'Giống nhau',
    },
    viewText: 'Văn bản',
    viewVisual: 'Hình ảnh',
    pageTitle: (n) => `Trang ${n}`,
    pctOfPage: (pct) => `${pct}% của trang`,
    visualAlt: (n) => `Xem trước trang ${n}`,
    visualNote: 'Các vùng tô màu vàng là những phần đã thay đổi.',
    noTextOnPage: 'Trang này không chứa văn bản có thể nhận diện được.',
    showIdentical: 'Hiển thị cả các trang giống nhau',
    noPagesToShow: 'Không có trang nào đã sửa để hiển thị.',
    compareOthers: 'So sánh hai tài liệu khác',
    identicalDocs: 'Hai tài liệu này giống hệt nhau.',
    modifiedSummary: (modified, total) =>
      `${modified} trang đã sửa trên ${total}`,
    addedRemovedSummary: (added, removed) =>
      `${added} phần thêm, ${removed} phần xóa`,
    pagesAdded: (n) => `${n} trang đã thêm`,
    pagesRemoved: (n) => `${n} trang đã xóa`,
    compareButton: 'So sánh',
    exportReportButton: 'Xuất báo cáo',
    exportReportBusy: 'Đang chuẩn bị báo cáo…',
    exportReportError: 'Không thể tạo báo cáo này.',
  },
}

/** Charge un côté (bytes + nombre de pages), avec messages d'erreur dédiés. */
async function loadSide(file: File, label: string, t: Copy): Promise<SideFile> {
  let bytes: Uint8Array
  try {
    bytes = await readFileBytes(file)
    const doc = await openPdfJsDoc(bytes)
    const numPages = doc.numPages
    await closePdfJsDoc(doc)
    return { file, bytes, numPages }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e)
    if (/password|encrypted/i.test(msg)) {
      throw new Error(t.loadErrorPassword(label))
    }
    throw new Error(t.loadErrorGeneric(label))
  }
}

function compareErrorMessage(e: unknown, t: Copy): string {
  const msg = e instanceof Error ? e.message : String(e)
  if (/password|encrypted/i.test(msg)) {
    return t.compareErrorPassword
  }
  return t.compareErrorGeneric
}

/** Colonne de dépôt d'un côté de la comparaison. */
function SideColumn({
  title,
  side,
  onFiles,
  t,
}: {
  title: string
  side: SideFile | null
  onFiles: (files: File[]) => void
  t: Copy
}) {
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
          <FileText className="size-4 shrink-0 text-gold-500" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink-900">{side.file.name}</p>
            <p className="text-xs text-ink-500">
              {side.numPages} {t.pageWord(side.numPages)} — {formatBytes(side.file.size)}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

/** Une entrée de la liste des pages, avec bascule Texte / Visuel locale. */
function PageDiffCard({ info, t }: { info: PageInfo; t: Copy }) {
  const [view, setView] = useState<'texte' | 'visuel'>('texte')
  const statusClass: Record<PageInfo['status'], string> = {
    modifiee: 'border border-gold-400/40 bg-gold-400/15 text-gold-700',
    ajoutee: 'border border-green-200 bg-green-100 text-green-800',
    supprimee: 'border border-red-200 bg-red-100 text-red-800',
    identique: 'border border-ink-900/10 bg-ink-900/5 text-ink-500',
  }

  return (
    <div className="rounded-2xl border border-ink-900/10 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-display text-lg font-semibold text-ink-900">
            {t.pageTitle(info.pageIndex + 1)}
          </p>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusClass[info.status]}`}
          >
            {t.statusMeta[info.status]}
          </span>
          {info.visualDiff.pourcentModifie >= 0.1 && (
            <span className="text-xs text-ink-500">{t.pctOfPage(info.visualDiff.pourcentModifie)}</span>
          )}
        </div>
        <SegmentedControl
          value={view}
          onChange={setView}
          options={[
            { value: 'texte', label: t.viewText },
            { value: 'visuel', label: t.viewVisual },
          ]}
        />
      </div>

      {view === 'visuel' ? (
        <div>
          <img
            src={info.visualDiff.dataUrl}
            alt={t.visualAlt(info.pageIndex + 1)}
            className="w-full rounded-xl border border-ink-900/10"
          />
          <p className="mt-2 text-xs text-ink-500">{t.visualNote}</p>
        </div>
      ) : info.textDiff.tokens.length === 0 ? (
        <p className="text-sm text-ink-500">{t.noTextOnPage}</p>
      ) : (
        <p className="leading-relaxed">
          {info.textDiff.tokens.map((tok, idx) => {
            if (tok.op === 'egal') {
              return (
                <span key={idx} className="text-ink-800">
                  {tok.text}{' '}
                </span>
              )
            }
            if (tok.op === 'ajout') {
              return (
                <span key={idx} className="rounded bg-green-100 px-0.5 text-green-900 underline">
                  {tok.text}{' '}
                </span>
              )
            }
            return (
              <span key={idx} className="rounded bg-red-100 px-0.5 text-red-900 line-through">
                {tok.text}{' '}
              </span>
            )
          })}
        </p>
      )}
    </div>
  )
}

export default function ComparePdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [avant, setAvant] = useState<SideFile | null>(null)
  const [apres, setApres] = useState<SideFile | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progress, setProgress] = useState<{ i: number; total: number } | null>(null)
  const [result, setResult] = useState<{
    textDiffs: PageTextDiff[]
    visualDiffs: PageVisualDiff[]
  } | null>(null)
  const [showIdentical, setShowIdentical] = useState(false)
  const [reportBusy, setReportBusy] = useState(false)
  const [reportError, setReportError] = useState('')

  const onAvantFiles = async ([file]: File[]) => {
    if (!file) return
    try {
      setAvant(await loadSide(file, t.beforeSubject, t))
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : t.unknownError)
    }
  }

  const onApresFiles = async ([file]: File[]) => {
    if (!file) return
    try {
      setApres(await loadSide(file, t.afterSubject, t))
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : t.unknownError)
    }
  }

  const reset = () => {
    setAvant(null)
    setApres(null)
    setResult(null)
    setError('')
    setProgress(null)
    setShowIdentical(false)
    setState('idle')
  }

  const compare = async () => {
    if (!avant || !apres) return
    setState('working')
    setError('')
    setProgress(null)
    try {
      const [textAvant, textApres] = await Promise.all([
        extractPagesText(avant.bytes),
        extractPagesText(apres.bytes),
      ])
      const textDiffs = comparePagesText(textAvant, textApres)
      const visualDiffs = await compareVisual(avant.bytes, apres.bytes, {
        onProgress: (i, total) => setProgress({ i, total }),
      })
      setResult({ textDiffs, visualDiffs })
      setState('done')
    } catch (e) {
      setError(compareErrorMessage(e, t))
      setState('idle')
    }
  }

  const exportReport = async () => {
    if (!avant || !apres || !result) return
    setReportBusy(true)
    setReportError('')
    try {
      const pdf = await genererRapportComparaison({
        avantNom: avant.file.name,
        apresNom: apres.file.name,
        avantBytes: avant.bytes,
        apresBytes: apres.bytes,
        textDiffs: result.textDiffs,
        visualDiffs: result.visualDiffs,
        lang,
      })
      const nomBase = (n: string) => n.replace(/\.pdf$/i, '')
      downloadBlob(pdf.slice(), `rapport-comparaison-${nomBase(avant.file.name)}-${nomBase(apres.file.name)}.pdf`)
    } catch {
      setReportError(t.exportReportError)
    } finally {
      setReportBusy(false)
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel
          message={progress ? t.busyPage(progress.i, progress.total) : t.busyAnalyzing}
        />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    const pages: PageInfo[] = result.textDiffs.map((textDiff, i) => {
      const visualDiff = result.visualDiffs[i]
      let status: PageInfo['status'] = 'identique'
      if (visualDiff.seulementDans === 'apres') status = 'ajoutee'
      else if (visualDiff.seulementDans === 'avant') status = 'supprimee'
      else if (visualDiff.modifiee) status = 'modifiee'
      return { pageIndex: i, status, textDiff, visualDiff }
    })

    const totalPages = pages.length
    const modifieesCount = pages.filter((p) => p.status === 'modifiee').length
    const ajouteesCount = pages.filter((p) => p.status === 'ajoutee').length
    const supprimeesCount = pages.filter((p) => p.status === 'supprimee').length
    const totalAjouts = result.textDiffs.reduce((s, d) => s + d.ajouts, 0)
    const totalSuppressions = result.textDiffs.reduce((s, d) => s + d.suppressions, 0)
    const identique = modifieesCount === 0 && ajouteesCount === 0 && supprimeesCount === 0

    const visiblePages = showIdentical ? pages : pages.filter((p) => p.status !== 'identique')

    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl bg-ink-900 px-6 py-8 text-center ink-texture">
            {identique ? (
              <p className="font-display text-xl font-semibold text-vellum-50">
                {t.identicalDocs}
              </p>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <p className="font-display text-xl font-semibold text-vellum-50">
                  {t.modifiedSummary(modifieesCount, totalPages)}
                </p>
                <p className="text-sm text-vellum-300">
                  {t.addedRemovedSummary(totalAjouts, totalSuppressions)}
                </p>
                {ajouteesCount > 0 && (
                  <p className="text-sm text-gold-300">{t.pagesAdded(ajouteesCount)}</p>
                )}
                {supprimeesCount > 0 && (
                  <p className="text-sm text-gold-300">{t.pagesRemoved(supprimeesCount)}</p>
                )}
              </div>
            )}
          </div>

          <label className="flex items-center gap-2 text-sm text-ink-700">
            <input
              type="checkbox"
              checked={showIdentical}
              onChange={(e) => setShowIdentical(e.target.checked)}
              className="size-4 rounded border-ink-900/30 accent-gold-500"
            />
            {t.showIdentical}
          </label>

          <div className="flex flex-col gap-4">
            {visiblePages.length === 0 ? (
              <p className="py-6 text-center text-sm text-ink-500">{t.noPagesToShow}</p>
            ) : (
              visiblePages.map((p) => <PageDiffCard key={p.pageIndex} info={p} t={t} />)
            )}
          </div>

          {reportError && <ErrorNote message={reportError} />}

          <div className="flex flex-wrap justify-center gap-3">
            {!identique && (
              <Button variant="gold" onClick={exportReport} disabled={reportBusy}>
                {reportBusy ? t.exportReportBusy : t.exportReportButton}
              </Button>
            )}
            <Button variant="ghost" onClick={reset}>
              {t.compareOthers}
            </Button>
          </div>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-6">
        {error && <ErrorNote message={error} />}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SideColumn title={t.beforeLabel} side={avant} onFiles={onAvantFiles} t={t} />
          <SideColumn title={t.afterLabel} side={apres} onFiles={onApresFiles} t={t} />
        </div>

        <div className="flex justify-center">
          <Button onClick={compare} disabled={!avant || !apres}>
            {t.compareButton}
          </Button>
        </div>
      </div>
    </ToolShell>
  )
}
