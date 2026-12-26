import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Plus, Save, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, downloadBlob, formatBytes, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import { ecrireOutline, niveauMax, normaliserNiveaux } from '../../lib/outline'
import type { OutlineEntry } from '../../lib/outline'
import { detecterTitres, insererPagesSommaire } from '../../lib/docTools'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  NumberField,
  ResultPanel,
  SegmentedControl,
  TextField,
} from '../../components/tool-ui'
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

const tool = getTool('table-des-matieres')!

const INDENT_PX = 22

type Insertion = 'oui' | 'non'

interface Copy {
  dropLabelInitial: string
  dropLabelReplace: string
  dropHint: string
  pageWord: (n: number) => string
  fileLine: (taille: string, pages: number, motPage: string) => string
  countLine: (n: number) => string
  detectedTitle: string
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
  insertionField: string
  insertionHint: string
  insertionYes: string
  insertionNo: string
  printedPageTitle: string
  saveLabel: string
  busyDetecting: string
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
    countLine: (n) => (n > 1 ? `${n} titres détectés` : `${n} titre détecté`),
    detectedTitle: 'Hiérarchie proposée — modifiez-la avant d’enregistrer',
    emptyTitle: 'Aucun titre détecté automatiquement',
    emptyText:
      'La détection se fie à la taille des polices et à la numérotation des titres : sur ce document, aucun signal net n’est ressorti. Ajoutez vos entrées à la main pour composer la table des matières.',
    titlePlaceholder: 'Titre de l’entrée',
    titleLabel: (n) => `Titre de l’entrée ${n}`,
    pageFieldLabel: (n) => `Page cible de l’entrée ${n}`,
    indentLabel: 'Abaisser d’un niveau',
    outdentLabel: 'Remonter d’un niveau',
    upLabel: 'Déplacer vers le haut',
    downLabel: 'Déplacer vers le bas',
    deleteLabel: 'Supprimer cette entrée',
    addLabel: 'Ajouter une entrée',
    newEntryTitle: 'Nouvelle entrée',
    insertionField: 'Page de sommaire imprimée',
    insertionHint:
      'Ajoute au début du document une page listant chaque titre avec son numéro de page, en plus des signets cliquables.',
    insertionYes: 'Oui, l’insérer',
    insertionNo: 'Non, signets seuls',
    printedPageTitle: 'Table des matières',
    saveLabel: 'Créer la table des matières',
    busyDetecting: 'Analyse des titres du document…',
    busySaving: 'Écriture de la table des matières…',
    openError: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    encryptedError: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    saveError: 'Impossible d’enregistrer la table des matières. Réessayez.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihr PDF hier ab',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    pageWord: (n) => (n > 1 ? 'Seiten' : 'Seite'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} erkannte Titel`,
    detectedTitle: 'Vorgeschlagene Hierarchie — passen Sie sie vor dem Speichern an',
    emptyTitle: 'Keine Titel automatisch erkannt',
    emptyText:
      'Die Erkennung stützt sich auf Schriftgrösse und Titelnummerierung: In diesem Dokument ergab sich kein klares Signal. Fügen Sie Ihre Einträge von Hand hinzu.',
    titlePlaceholder: 'Titel des Eintrags',
    titleLabel: (n) => `Titel des Eintrags ${n}`,
    pageFieldLabel: (n) => `Zielseite des Eintrags ${n}`,
    indentLabel: 'Eine Ebene tiefer',
    outdentLabel: 'Eine Ebene höher',
    upLabel: 'Nach oben verschieben',
    downLabel: 'Nach unten verschieben',
    deleteLabel: 'Diesen Eintrag löschen',
    addLabel: 'Eintrag hinzufügen',
    newEntryTitle: 'Neuer Eintrag',
    insertionField: 'Gedruckte Inhaltsverzeichnisseite',
    insertionHint:
      'Fügt am Dokumentanfang eine Seite mit jedem Titel und seiner Seitenzahl ein, zusätzlich zu den klickbaren Lesezeichen.',
    insertionYes: 'Ja, einfügen',
    insertionNo: 'Nein, nur Lesezeichen',
    printedPageTitle: 'Inhaltsverzeichnis',
    saveLabel: 'Inhaltsverzeichnis erstellen',
    busyDetecting: 'Titel des Dokuments werden analysiert…',
    busySaving: 'Inhaltsverzeichnis wird geschrieben…',
    openError: 'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    encryptedError: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    saveError: 'Das Inhaltsverzeichnis kann nicht gespeichert werden. Versuchen Sie es erneut.',
  },
  it: {
    dropLabelInitial: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    pageWord: (n) => (n > 1 ? 'pagine' : 'pagina'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n > 1 ? `${n} titoli rilevati` : `${n} titolo rilevato`),
    detectedTitle: 'Gerarchia proposta — la modifichi prima di salvare',
    emptyTitle: 'Nessun titolo rilevato automaticamente',
    emptyText:
      'Il rilevamento si basa sulla dimensione dei caratteri e sulla numerazione dei titoli: su questo documento non è emerso alcun segnale netto. Aggiunga le voci a mano.',
    titlePlaceholder: 'Titolo della voce',
    titleLabel: (n) => `Titolo della voce ${n}`,
    pageFieldLabel: (n) => `Pagina di destinazione della voce ${n}`,
    indentLabel: 'Abbassa di un livello',
    outdentLabel: 'Alza di un livello',
    upLabel: 'Sposta in alto',
    downLabel: 'Sposta in basso',
    deleteLabel: 'Elimina questa voce',
    addLabel: 'Aggiungi una voce',
    newEntryTitle: 'Nuova voce',
    insertionField: 'Pagina di sommario stampata',
    insertionHint:
      'Aggiunge all’inizio del documento una pagina che elenca ogni titolo con il relativo numero di pagina, oltre ai segnalibri cliccabili.',
    insertionYes: 'Sì, la inserisca',
    insertionNo: 'No, solo segnalibri',
    printedPageTitle: 'Sommario',
    saveLabel: 'Crea il sommario',
    busyDetecting: 'Analisi dei titoli del documento…',
    busySaving: 'Scrittura del sommario in corso…',
    openError: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    encryptedError: 'Questo PDF è protetto da password e non può essere aperto.',
    saveError: 'Impossibile salvare il sommario. Riprovi.',
  },
  en: {
    dropLabelInitial: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    pageWord: (n) => (n > 1 ? 'pages' : 'page'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n > 1 ? `${n} headings detected` : `${n} heading detected`),
    detectedTitle: 'Suggested hierarchy — edit it before saving',
    emptyTitle: 'No heading detected automatically',
    emptyText:
      'Detection relies on font size and heading numbering: no clear signal came out of this document. Add your entries by hand to build the table of contents.',
    titlePlaceholder: 'Entry title',
    titleLabel: (n) => `Title of entry ${n}`,
    pageFieldLabel: (n) => `Target page of entry ${n}`,
    indentLabel: 'Move one level down',
    outdentLabel: 'Move one level up',
    upLabel: 'Move up',
    downLabel: 'Move down',
    deleteLabel: 'Delete this entry',
    addLabel: 'Add an entry',
    newEntryTitle: 'New entry',
    insertionField: 'Printed table-of-contents page',
    insertionHint:
      'Adds a page at the start of the document listing each title with its page number, on top of the clickable bookmarks.',
    insertionYes: 'Yes, insert it',
    insertionNo: 'No, bookmarks only',
    printedPageTitle: 'Table of contents',
    saveLabel: 'Create the table of contents',
    busyDetecting: 'Analyzing the document’s headings…',
    busySaving: 'Writing the table of contents…',
    openError: 'This file cannot be opened. Check that it is a valid PDF.',
    encryptedError: 'This PDF is password-protected and cannot be opened.',
    saveError: 'The table of contents cannot be saved. Try again.',
  },
  es: {
    dropLabelInitial: 'Suelte su PDF aquí',
    dropLabelReplace: 'Reemplazar el PDF',
    dropHint: 'o haga clic para explorar sus archivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n !== 1 ? `${n} títulos detectados` : `${n} título detectado`),
    detectedTitle: 'Jerarquía propuesta — modifíquela antes de guardar',
    emptyTitle: 'Ningún título detectado automáticamente',
    emptyText:
      'La detección se basa en el tamaño de las fuentes y en la numeración de los títulos: en este documento no se detectó ninguna señal clara. Añada sus entradas manualmente para componer la tabla de contenido.',
    titlePlaceholder: 'Título de la entrada',
    titleLabel: (n) => `Título de la entrada ${n}`,
    pageFieldLabel: (n) => `Página de destino de la entrada ${n}`,
    indentLabel: 'Bajar un nivel',
    outdentLabel: 'Subir un nivel',
    upLabel: 'Mover hacia arriba',
    downLabel: 'Mover hacia abajo',
    deleteLabel: 'Eliminar esta entrada',
    addLabel: 'Añadir una entrada',
    newEntryTitle: 'Nueva entrada',
    insertionField: 'Página de tabla de contenido impresa',
    insertionHint:
      'Añade al principio del documento una página que enumera cada título con su número de página, además de los marcadores en los que se puede hacer clic.',
    insertionYes: 'Sí, insertarla',
    insertionNo: 'No, solo marcadores',
    printedPageTitle: 'Tabla de contenido',
    saveLabel: 'Crear la tabla de contenido',
    busyDetecting: 'Analizando los títulos del documento…',
    busySaving: 'Escribiendo la tabla de contenido…',
    openError: 'No se puede abrir este archivo. Compruebe que se trate de un PDF válido.',
    encryptedError: 'Este PDF está protegido con contraseña y no se puede abrir.',
    saveError: 'No se puede guardar la tabla de contenido. Inténtelo de nuevo.',
  },
  pt: {
    dropLabelInitial: 'Solte o seu PDF aqui',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    pageWord: (n) => (n !== 1 ? 'páginas' : 'página'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n !== 1 ? `${n} títulos detectados` : `${n} título detectado`),
    detectedTitle: 'Hierarquia proposta — ajuste-a antes de salvar',
    emptyTitle: 'Nenhum título detectado automaticamente',
    emptyText:
      'A detecção se baseia no tamanho das fontes e na numeração dos títulos: neste documento não foi detectado nenhum sinal claro. Adicione as entradas manualmente para montar o sumário.',
    titlePlaceholder: 'Título da entrada',
    titleLabel: (n) => `Título da entrada ${n}`,
    pageFieldLabel: (n) => `Página de destino da entrada ${n}`,
    indentLabel: 'Descer um nível',
    outdentLabel: 'Subir um nível',
    upLabel: 'Mover para cima',
    downLabel: 'Mover para baixo',
    deleteLabel: 'Excluir esta entrada',
    addLabel: 'Adicionar uma entrada',
    newEntryTitle: 'Nova entrada',
    insertionField: 'Página de sumário impressa',
    insertionHint:
      'Adiciona no início do documento uma página que lista cada título com o seu número de página, além dos marcadores clicáveis.',
    insertionYes: 'Sim, inseri-la',
    insertionNo: 'Não, apenas marcadores',
    printedPageTitle: 'Sumário',
    saveLabel: 'Criar o sumário',
    busyDetecting: 'Analisando os títulos do documento…',
    busySaving: 'Gravando o sumário…',
    openError: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    encryptedError: 'Este PDF está protegido por senha e não pode ser aberto.',
    saveError: 'Não foi possível salvar o sumário. Tente novamente.',
  },
  hi: {
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    pageWord: () => 'पृष्ठ',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} शीर्षक मिले`,
    detectedTitle: 'सुझाया गया पदानुक्रम — सहेजने से पहले उसे बदलें',
    emptyTitle: 'कोई शीर्षक अपने आप नहीं मिला',
    emptyText:
      'पहचान फ़ॉन्ट के आकार और शीर्षकों की क्रमांक-व्यवस्था पर टिकी है: इस दस्तावेज़ में कोई साफ़ संकेत नहीं मिला। विषय-सूची बनाने के लिए अपनी प्रविष्टियाँ हाथ से जोड़ें।',
    titlePlaceholder: 'प्रविष्टि का शीर्षक',
    titleLabel: (n) => `प्रविष्टि ${n} का शीर्षक`,
    pageFieldLabel: (n) => `प्रविष्टि ${n} का लक्ष्य पृष्ठ`,
    indentLabel: 'एक स्तर नीचे करें',
    outdentLabel: 'एक स्तर ऊपर करें',
    upLabel: 'ऊपर ले जाएँ',
    downLabel: 'नीचे ले जाएँ',
    deleteLabel: 'यह प्रविष्टि हटाएँ',
    addLabel: 'प्रविष्टि जोड़ें',
    newEntryTitle: 'नई प्रविष्टि',
    insertionField: 'छपा हुआ विषय-सूची पृष्ठ',
    insertionHint:
      'क्लिक करने योग्य बुकमार्क के अलावा, दस्तावेज़ की शुरुआत में एक पृष्ठ जोड़ता है जिसमें हर शीर्षक अपने पृष्ठ संख्या के साथ सूचीबद्ध होता है।',
    insertionYes: 'हाँ, उसे जोड़ें',
    insertionNo: 'नहीं, सिर्फ़ बुकमार्क',
    printedPageTitle: 'विषय-सूची',
    saveLabel: 'विषय-सूची बनाएँ',
    busyDetecting: 'दस्तावेज़ के शीर्षकों का विश्लेषण हो रहा है…',
    busySaving: 'विषय-सूची लिखी जा रही है…',
    openError: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    encryptedError: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    saveError: 'विषय-सूची सहेजी नहीं जा सकी। फिर से कोशिश करें।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    pageWord: (n) => (n >= 3 && n <= 10 ? 'صفحات' : 'صفحة'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `العناوين المكتشفة: ${n}`,
    detectedTitle: 'التسلسل الهرمي المقترح — عدّله قبل الحفظ',
    emptyTitle: 'لم يُكتشف أي عنوان تلقائيًا',
    emptyText:
      'يعتمد الاكتشاف على حجم الخطوط وعلى ترقيم العناوين: ولم تظهر في هذا المستند أي إشارة واضحة. أضف مداخلك يدويًا لتكوين جدول المحتويات.',
    titlePlaceholder: 'عنوان المدخل',
    titleLabel: (n) => `عنوان المدخل ${n}`,
    pageFieldLabel: (n) => `الصفحة المستهدفة للمدخل ${n}`,
    indentLabel: 'خفض مستوى واحد',
    outdentLabel: 'رفع مستوى واحد',
    upLabel: 'نقل لأعلى',
    downLabel: 'نقل لأسفل',
    deleteLabel: 'حذف هذا المدخل',
    addLabel: 'إضافة مدخل',
    newEntryTitle: 'مدخل جديد',
    insertionField: 'صفحة فهرس مطبوعة',
    insertionHint:
      'تضيف في بداية المستند صفحة تسرد كل عنوان مع رقم صفحته، إضافة إلى الإشارات المرجعية القابلة للنقر.',
    insertionYes: 'نعم، أدرجها',
    insertionNo: 'لا، الإشارات المرجعية فقط',
    printedPageTitle: 'جدول المحتويات',
    saveLabel: 'إنشاء جدول المحتويات',
    busyDetecting: 'جارٍ تحليل عناوين المستند…',
    busySaving: 'جارٍ كتابة جدول المحتويات…',
    openError: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    encryptedError: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    saveError: 'تعذّر حفظ جدول المحتويات. أعد المحاولة.',
  },
  th: {
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    pageWord: () => 'หน้า',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `ตรวจพบหัวเรื่อง ${n} รายการ`,
    detectedTitle: 'ลำดับชั้นที่เสนอ — แก้ไขก่อนบันทึก',
    emptyTitle: 'ไม่พบหัวเรื่องโดยอัตโนมัติ',
    emptyText:
      'การตรวจจับอาศัยขนาดแบบอักษรและเลขลำดับของหัวเรื่อง ในเอกสารนี้ไม่พบสัญญาณที่ชัดเจน โปรดเพิ่มรายการด้วยมือเพื่อสร้างสารบัญ',
    titlePlaceholder: 'ชื่อรายการ',
    titleLabel: (n) => `ชื่อรายการที่ ${n}`,
    pageFieldLabel: (n) => `หน้าปลายทางของรายการที่ ${n}`,
    indentLabel: 'ลดลงหนึ่งระดับ',
    outdentLabel: 'เลื่อนขึ้นหนึ่งระดับ',
    upLabel: 'เลื่อนขึ้น',
    downLabel: 'เลื่อนลง',
    deleteLabel: 'ลบรายการนี้',
    addLabel: 'เพิ่มรายการ',
    newEntryTitle: 'รายการใหม่',
    insertionField: 'หน้าสารบัญที่พิมพ์ได้',
    insertionHint:
      'เพิ่มหน้าไว้ต้นเอกสารที่แสดงทุกหัวเรื่องพร้อมเลขหน้า นอกเหนือจากบุ๊กมาร์กที่คลิกได้',
    insertionYes: 'ใช่ แทรกหน้าสารบัญ',
    insertionNo: 'ไม่ เฉพาะบุ๊กมาร์ก',
    printedPageTitle: 'สารบัญ',
    saveLabel: 'สร้างสารบัญ',
    busyDetecting: 'กำลังวิเคราะห์หัวเรื่องของเอกสาร…',
    busySaving: 'กำลังเขียนสารบัญ…',
    openError: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    encryptedError: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    saveError: 'บันทึกสารบัญไม่ได้ โปรดลองอีกครั้ง',
  },
  ja: {
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    pageWord: () => 'ページ',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages}${motPage}`,
    countLine: (n) => `検出された見出し：${n}件`,
    detectedTitle: '提案された階層 — 保存する前に調整してください',
    emptyTitle: '見出しは自動検出されませんでした',
    emptyText:
      '検出は、フォントの大きさと見出しの番号づけにもとづいています。このドキュメントでは、はっきりした手がかりが検出されませんでした。目次を作るには、項目を手動で追加してください。',
    titlePlaceholder: '項目のタイトル',
    titleLabel: (n) => `項目${n}のタイトル`,
    pageFieldLabel: (n) => `項目${n}の移動先ページ`,
    indentLabel: '階層を下げる',
    outdentLabel: '階層を上げる',
    upLabel: '上へ移動',
    downLabel: '下へ移動',
    deleteLabel: 'この項目を削除',
    addLabel: '項目を追加',
    newEntryTitle: '新しい項目',
    insertionField: '印刷用の目次ページ',
    insertionHint:
      'ドキュメントの先頭に、各見出しとそのページ番号を一覧にしたページを追加します。クリックできるしおりも付きます。',
    insertionYes: 'はい、追加する',
    insertionNo: 'いいえ、しおりだけ',
    printedPageTitle: '目次',
    saveLabel: '目次を作成',
    busyDetecting: 'ドキュメントの見出しを解析しています…',
    busySaving: '目次を書き込んでいます…',
    openError: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    encryptedError: 'このPDFはパスワードで保護されているため、開けません。',
    saveError: '目次を保存できませんでした。もう一度お試しください。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    pageWord: (n) => formaUk(n, 'сторінка', 'сторінки', 'сторінок'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `Виявлено заголовків: ${n}`,
    detectedTitle: 'Запропонована ієрархія: підкоригуйте її перед збереженням',
    emptyTitle: 'Жодного заголовка автоматично не виявлено',
    emptyText:
      'Виявлення спирається на розмір шрифтів і нумерацію заголовків: у цьому документі не виявлено жодної чіткої ознаки. Додайте записи вручну, щоб скласти зміст.',
    titlePlaceholder: 'Заголовок запису',
    titleLabel: (n) => `Заголовок запису ${n}`,
    pageFieldLabel: (n) => `Цільова сторінка запису ${n}`,
    indentLabel: 'Опустити на рівень',
    outdentLabel: 'Підняти на рівень',
    upLabel: 'Перемістити вгору',
    downLabel: 'Перемістити вниз',
    deleteLabel: 'Видалити цей запис',
    addLabel: 'Додати запис',
    newEntryTitle: 'Новий запис',
    insertionField: 'Друкована сторінка змісту',
    insertionHint:
      'Додає на початку документа сторінку, що перелічує кожен заголовок із номером сторінки, на додачу до клікабельних закладок.',
    insertionYes: 'Так, вставити її',
    insertionNo: 'Ні, лише закладки',
    printedPageTitle: 'Зміст',
    saveLabel: 'Створити зміст',
    busyDetecting: 'Аналіз заголовків документа…',
    busySaving: 'Запис змісту…',
    openError: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    encryptedError: 'Цей PDF захищено паролем, і його не можна відкрити.',
    saveError: 'Не вдалося зберегти зміст. Спробуйте ще раз.',
  },
  ko: {
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    pageWord: () => '페이지',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages}${motPage}`,
    countLine: (n) => `감지된 제목 ${n}개`,
    detectedTitle: '제안된 계층 구조 — 저장하기 전에 조정하세요',
    emptyTitle: '자동으로 감지된 제목이 없습니다',
    emptyText:
      '감지는 글꼴 크기와 제목 번호를 바탕으로 합니다. 이 문서에서는 분명한 단서를 찾지 못했습니다. 항목을 직접 추가하여 목차를 만드세요.',
    titlePlaceholder: '항목 제목',
    titleLabel: (n) => `항목 ${n}의 제목`,
    pageFieldLabel: (n) => `항목 ${n}의 이동할 페이지`,
    indentLabel: '한 단계 내리기',
    outdentLabel: '한 단계 올리기',
    upLabel: '위로 이동',
    downLabel: '아래로 이동',
    deleteLabel: '이 항목 삭제',
    addLabel: '항목 추가',
    newEntryTitle: '새 항목',
    insertionField: '인쇄용 목차 페이지',
    insertionHint:
      '문서 앞부분에 각 제목과 페이지 번호를 나열한 페이지를 추가합니다. 클릭할 수 있는 책갈피도 함께 만들어집니다.',
    insertionYes: '예, 삽입',
    insertionNo: '아니요, 책갈피만',
    printedPageTitle: '목차',
    saveLabel: '목차 만들기',
    busyDetecting: '문서의 제목을 분석하는 중…',
    busySaving: '목차를 기록하는 중…',
    openError: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    encryptedError: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    saveError: '목차를 저장할 수 없습니다. 다시 시도해 주세요.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    pageWord: (n) => formaRu(n, 'страница', 'страницы', 'страниц'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `Найдено заголовков: ${n}`,
    detectedTitle: 'Предложенная иерархия — отредактируйте её перед сохранением',
    emptyTitle: 'Заголовки не найдены автоматически',
    emptyText:
      'Поиск опирается на размер шрифтов и нумерацию заголовков: в этом документе чёткого признака не нашлось. Добавьте пункты вручную, чтобы составить оглавление.',
    titlePlaceholder: 'Название пункта',
    titleLabel: (n) => `Название пункта ${n}`,
    pageFieldLabel: (n) => `Целевая страница пункта ${n}`,
    indentLabel: 'Понизить на один уровень',
    outdentLabel: 'Повысить на один уровень',
    upLabel: 'Переместить вверх',
    downLabel: 'Переместить вниз',
    deleteLabel: 'Удалить этот пункт',
    addLabel: 'Добавить пункт',
    newEntryTitle: 'Новый пункт',
    insertionField: 'Печатная страница оглавления',
    insertionHint:
      'Добавляет в начало документа страницу со списком каждого заголовка и номера его страницы — в дополнение к кликабельным закладкам.',
    insertionYes: 'Да, вставить',
    insertionNo: 'Нет, только закладки',
    printedPageTitle: 'Оглавление',
    saveLabel: 'Создать оглавление',
    busyDetecting: 'Анализ заголовков документа…',
    busySaving: 'Запись оглавления…',
    openError: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    encryptedError: 'Этот PDF защищён паролем и не может быть открыт.',
    saveError: 'Не удалось сохранить оглавление. Повторите попытку.',
  },
  zh: {
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    pageWord: () => '页',
    fileLine: (taille, pages, motPage) => `${taille}——${pages} ${motPage}`,
    countLine: (n) => `检测到 ${n} 个标题`,
    detectedTitle: '建议的层级——保存之前，请先修改',
    emptyTitle: '没有自动检测到任何标题',
    emptyText:
      '检测依据的是字号和标题的编号：在这份文档中，没有出现明确的信号。请手动添加条目，来组成目录。',
    titlePlaceholder: '条目标题',
    titleLabel: (n) => `条目 ${n} 的标题`,
    pageFieldLabel: (n) => `条目 ${n} 的目标页`,
    indentLabel: '降低一级',
    outdentLabel: '提升一级',
    upLabel: '上移',
    downLabel: '下移',
    deleteLabel: '删除此条目',
    addLabel: '添加条目',
    newEntryTitle: '新条目',
    insertionField: '印出的目录页',
    insertionHint:
      '在文档开头添加一页，列出每个标题及其页码，同时保留可点击的书签。',
    insertionYes: '是，插入目录页',
    insertionNo: '否，仅生成书签',
    printedPageTitle: '目录',
    saveLabel: '创建目录',
    busyDetecting: '正在分析文档中的标题…',
    busySaving: '正在写入目录…',
    openError: '无法打开此文件。请确认它是有效的 PDF。',
    encryptedError: '此 PDF 受密码保护，无法打开。',
    saveError: '无法保存目录。请重试。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    pageWord: (n) => (n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n === 1 ? `${n} wykryty nagłówek` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} wykryte nagłówki` : `${n} wykrytych nagłówków`),
    detectedTitle: 'Zaproponowana hierarchia — dostosuj ją przed zapisaniem',
    emptyTitle: 'Nie wykryto automatycznie żadnego nagłówka',
    emptyText:
      'Wykrywanie opiera się na rozmiarze czcionek i numeracji nagłówków: w tym dokumencie nie wykryto żadnego wyraźnego sygnału. Dodaj pozycje ręcznie, aby zbudować spis treści.',
    titlePlaceholder: 'Tytuł pozycji',
    titleLabel: (n) => `Tytuł pozycji ${n}`,
    pageFieldLabel: (n) => `Strona docelowa pozycji ${n}`,
    indentLabel: 'Obniż o poziom',
    outdentLabel: 'Podnieś o poziom',
    upLabel: 'Przenieś w górę',
    downLabel: 'Przenieś w dół',
    deleteLabel: 'Usuń tę pozycję',
    addLabel: 'Dodaj pozycję',
    newEntryTitle: 'Nowa pozycja',
    insertionField: 'Drukowana strona spisu treści',
    insertionHint:
      'Dodaje na początku dokumentu stronę wymieniającą każdy nagłówek z numerem strony, oprócz klikalnych zakładek.',
    insertionYes: 'Tak, wstaw ją',
    insertionNo: 'Nie, tylko zakładki',
    printedPageTitle: 'Spis treści',
    saveLabel: 'Utwórz spis treści',
    busyDetecting: 'Analizowanie nagłówków dokumentu…',
    busySaving: 'Zapisywanie spisu treści…',
    openError: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    encryptedError: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    saveError: 'Nie udało się zapisać spisu treści. Spróbuj ponownie.',
  },
  tr: {
    dropLabelInitial: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    pageWord: (_n) => 'sayfa',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} başlık tespit edildi`,
    detectedTitle: 'Önerilen hiyerarşi — kaydetmeden önce ayarlayın',
    emptyTitle: 'Otomatik olarak başlık tespit edilmedi',
    emptyText:
      'Tespit, yazı tipi boyutuna ve başlık numaralandırmasına dayanır: bu belgede net bir işaret bulunamadı. İçindekiler dizinini oluşturmak için girişleri elle ekleyin.',
    titlePlaceholder: 'Giriş başlığı',
    titleLabel: (n) => `${n}. girişin başlığı`,
    pageFieldLabel: (n) => `${n}. girişin hedef sayfası`,
    indentLabel: 'Bir düzey aşağı in',
    outdentLabel: 'Bir düzey yukarı çık',
    upLabel: 'Yukarı taşı',
    downLabel: 'Aşağı taşı',
    deleteLabel: 'Bu girişi sil',
    addLabel: 'Giriş ekle',
    newEntryTitle: 'Yeni giriş',
    insertionField: 'Basılı içindekiler sayfası',
    insertionHint:
      'Belgenin başına, her başlığı sayfa numarasıyla listeleyen bir sayfa ekler; tıklanabilir yer imlerine ek olarak.',
    insertionYes: 'Evet, ekle',
    insertionNo: 'Hayır, yalnızca yer imleri',
    printedPageTitle: 'İçindekiler',
    saveLabel: 'İçindekiler dizinini oluştur',
    busyDetecting: 'Belgenin başlıkları inceleniyor…',
    busySaving: 'İçindekiler dizini kaydediliyor…',
    openError: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    encryptedError: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    saveError: 'İçindekiler dizini kaydedilemedi. Lütfen tekrar deneyin.',
  },
  id: {
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    pageWord: () => 'halaman',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `${n} judul terdeteksi`,
    detectedTitle: 'Hierarki yang diusulkan — sesuaikan sebelum menyimpan',
    emptyTitle: 'Tidak ada judul yang terdeteksi secara otomatis',
    emptyText:
      'Deteksi didasarkan pada ukuran font dan penomoran judul: pada dokumen ini tidak ada sinyal yang jelas terdeteksi. Tambahkan entri secara manual untuk menyusun daftar isi.',
    titlePlaceholder: 'Judul entri',
    titleLabel: (n) => `Judul entri ${n}`,
    pageFieldLabel: (n) => `Halaman tujuan entri ${n}`,
    indentLabel: 'Turunkan satu tingkat',
    outdentLabel: 'Naikkan satu tingkat',
    upLabel: 'Pindahkan ke atas',
    downLabel: 'Pindahkan ke bawah',
    deleteLabel: 'Hapus entri ini',
    addLabel: 'Tambahkan entri',
    newEntryTitle: 'Entri baru',
    insertionField: 'Halaman ringkasan tercetak',
    insertionHint:
      'Menambahkan di awal dokumen sebuah halaman yang mencantumkan setiap judul beserta nomor halamannya, selain markah yang dapat diklik.',
    insertionYes: 'Ya, sisipkan',
    insertionNo: 'Tidak, hanya markah',
    printedPageTitle: 'Daftar isi',
    saveLabel: 'Buat daftar isi',
    busyDetecting: 'Menganalisis judul dokumen…',
    busySaving: 'Menyimpan daftar isi…',
    openError: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    encryptedError: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    saveError: 'Daftar isi tidak dapat disimpan. Coba lagi.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    pageWord: (n) => (n !== 1 ? "pagina's" : 'pagina'),
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => (n !== 1 ? `${n} titels gedetecteerd` : `${n} titel gedetecteerd`),
    detectedTitle: 'Voorgestelde hiërarchie — pas deze aan voordat u opslaat',
    emptyTitle: 'Geen titel automatisch gedetecteerd',
    emptyText:
      'De detectie steunt op de lettergrootte en de nummering van de titels: in dit document kwam geen duidelijk signaal naar voren. Voeg uw items handmatig toe om de inhoudsopgave samen te stellen.',
    titlePlaceholder: 'Titel van het item',
    titleLabel: (n) => `Titel van item ${n}`,
    pageFieldLabel: (n) => `Doelpagina van item ${n}`,
    indentLabel: 'Eén niveau omlaag',
    outdentLabel: 'Eén niveau omhoog',
    upLabel: 'Omhoog verplaatsen',
    downLabel: 'Omlaag verplaatsen',
    deleteLabel: 'Dit item verwijderen',
    addLabel: 'Een item toevoegen',
    newEntryTitle: 'Nieuw item',
    insertionField: 'Afgedrukte inhoudsopgavepagina',
    insertionHint:
      'Voegt aan het begin van het document een pagina toe met elke titel en het bijbehorende paginanummer, naast de klikbare bladwijzers.',
    insertionYes: 'Ja, invoegen',
    insertionNo: 'Nee, alleen bladwijzers',
    printedPageTitle: 'Inhoudsopgave',
    saveLabel: 'Inhoudsopgave maken',
    busyDetecting: 'Titels van het document worden geanalyseerd…',
    busySaving: 'Inhoudsopgave wordt geschreven…',
    openError: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    encryptedError: 'Deze PDF is beveiligd met een wachtwoord en kan niet worden geopend.',
    saveError: 'De inhoudsopgave kan niet worden opgeslagen. Probeer het opnieuw.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    pageWord: (_n) => 'trang',
    fileLine: (taille, pages, motPage) => `${taille} — ${pages} ${motPage}`,
    countLine: (n) => `Đã phát hiện ${n} tiêu đề`,
    detectedTitle: 'Cấu trúc được đề xuất — hãy chỉnh sửa trước khi lưu',
    emptyTitle: 'Không phát hiện tiêu đề nào tự động',
    emptyText:
      'Việc phát hiện dựa vào cỡ chữ và cách đánh số tiêu đề: ở tài liệu này, không có tín hiệu rõ ràng nào được tìm thấy. Hãy thêm các mục theo cách thủ công để tạo mục lục.',
    titlePlaceholder: 'Tiêu đề của mục',
    titleLabel: (n) => `Tiêu đề của mục ${n}`,
    pageFieldLabel: (n) => `Trang đích của mục ${n}`,
    indentLabel: 'Hạ xuống một cấp',
    outdentLabel: 'Nâng lên một cấp',
    upLabel: 'Di chuyển lên trên',
    downLabel: 'Di chuyển xuống dưới',
    deleteLabel: 'Xóa mục này',
    addLabel: 'Thêm một mục',
    newEntryTitle: 'Mục mới',
    insertionField: 'Trang mục lục in ra',
    insertionHint:
      'Thêm vào đầu tài liệu một trang liệt kê từng tiêu đề cùng số trang tương ứng, bên cạnh các dấu trang có thể nhấp.',
    insertionYes: 'Có, chèn trang này',
    insertionNo: 'Không, chỉ dùng dấu trang',
    printedPageTitle: 'Mục lục',
    saveLabel: 'Tạo mục lục',
    busyDetecting: 'Đang phân tích tiêu đề của tài liệu…',
    busySaving: 'Đang ghi mục lục…',
    openError: 'Không thể mở tệp này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    encryptedError: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    saveError: 'Không thể lưu mục lục. Hãy thử lại.',
  },
}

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

export default function TocPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [pageCount, setPageCount] = useState(0)
  const [entries, setEntries] = useState<OutlineEntry[]>([])
  const [insertion, setInsertion] = useState<Insertion>('oui')
  const [detecting, setDetecting] = useState(false)
  const [result, setResult] = useState<Uint8Array | null>(null)

  const handleFile = async (file: File) => {
    setError('')
    setDetecting(true)
    try {
      const raw = await readFileBytes(file)
      const doc = await loadPdf(raw)
      const count = doc.getPageCount()
      const detectees = await detecterTitres(raw)

      setBytes(raw)
      setFileMeta({ name: file.name, size: file.size })
      setPageCount(count)
      setEntries(detectees)
      setResult(null)
      setState('ready')
    } catch (e) {
      setError(e instanceof Error && /encrypted/i.test(e.message) ? t.encryptedError : t.openError)
      setState('idle')
    } finally {
      setDetecting(false)
    }
  }

  const reset = () => {
    setBytes(null)
    setFileMeta(null)
    setPageCount(0)
    setEntries([])
    setInsertion('oui')
    setResult(null)
    setError('')
    setState('idle')
  }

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
      const propres = entries.map((e) => ({ ...e, title: e.title.trim() || t.newEntryTitle }))

      let pourSignets = propres
      if (insertion === 'oui') {
        const nbPages = await insererPagesSommaire(doc, propres, t.printedPageTitle)
        pourSignets = propres.map((e) => ({ ...e, pageIndex: e.pageIndex + nbPages }))
      }
      await ecrireOutline(doc, pourSignets)

      setResult(await savePdf(doc))
      setState('done')
    } catch {
      setError(t.saveError)
      setState('ready')
    }
  }

  if (state === 'working' || detecting) {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={detecting ? t.busyDetecting : t.busySaving} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `sommaire-${baseName(fileMeta.name)}.pdf`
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
              <>
                <p className="text-sm font-semibold text-ink-900">{t.detectedTitle}</p>
                <ul className="flex max-h-[400px] flex-col gap-2 overflow-y-auto rounded-xl p-1">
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
              </>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="ghost" onClick={ajouter}>
                <Plus className="size-4" />
                {t.addLabel}
              </Button>
            </div>

            <div className="flex flex-col gap-3 border-t border-ink-900/8 pt-4">
              <div>
                <p className="text-sm font-semibold text-ink-900">{t.insertionField}</p>
                <p className="mt-0.5 text-xs text-ink-500">{t.insertionHint}</p>
              </div>
              <SegmentedControl<Insertion>
                value={insertion}
                onChange={setInsertion}
                options={[
                  { value: 'oui', label: t.insertionYes },
                  { value: 'non', label: t.insertionNo },
                ]}
              />
            </div>

            <Button onClick={enregistrer} disabled={!bytes} className="bouton-final self-center">
              <Save className="size-4" />
              {t.saveLabel}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
