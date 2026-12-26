import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileCog } from 'lucide-react'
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
import {
  LANGUES_PROPOSEES,
  ecrireAffichageDuTitre,
  ecrireLangueDuDocument,
  effacerMetadonnees,
  lireAffichageDuTitre,
  lireLangueDuDocument,
} from '../../lib/metadonnees'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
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

const tool = getTool('metadonnees')!

interface Meta {
  title: string
  author: string
  subject: string
  keywords: string
  creator: string
  /** Étiquette BCP 47 écrite dans /Lang ; vide = aucune langue déclarée. */
  lang: string
  /** /ViewerPreferences /DisplayDocTitle. */
  displayDocTitle: boolean
}

interface Info {
  pageCount: number
  size: number
  producer: string
}

const emptyMeta: Meta = {
  title: '',
  author: '',
  subject: '',
  keywords: '',
  creator: '',
  lang: '',
  displayDocTitle: false,
}

interface Copy {
  dropLabel: string
  fileInfo: (pageCount: number, size: string, producer: string) => string
  producerUnknown: string
  titleField: string
  titlePlaceholder: string
  authorField: string
  authorPlaceholder: string
  subjectField: string
  subjectPlaceholder: string
  keywordsField: string
  keywordsPlaceholder: string
  keywordsHint: string
  creatorField: string
  creatorPlaceholder: string
  langField: string
  langHint: string
  langNone: string
  displayTitleField: string
  displayTitleHint: string
  clearAllButton: string
  clearAllProducerNote: string
  saveButton: string
  busyMessage: string
  errorEncrypted: string
  errorReadFailed: string
  errorSaveFailed: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size} · produit par ${producer}`,
    producerUnknown: '—',
    titleField: 'Titre',
    titlePlaceholder: 'Titre du document',
    authorField: 'Auteur',
    authorPlaceholder: 'Nom de l’auteur',
    subjectField: 'Sujet',
    subjectPlaceholder: 'Sujet du document',
    keywordsField: 'Mots-clés',
    keywordsPlaceholder: 'mot-clé, autre mot-clé',
    keywordsHint: 'Séparez chaque mot-clé par une virgule.',
    creatorField: 'Créateur',
    creatorPlaceholder: 'Application d’origine',
    langField: 'Langue du document',
    langHint:
      'Lue par les lecteurs d’écran pour choisir la prononciation. Exigée par PDF/UA et par le critère WCAG 1.4.3 des marchés publics suisses.',
    langNone: 'Non déclarée',
    displayTitleField: 'Afficher le titre plutôt que le nom du fichier',
    displayTitleHint:
      'Le lecteur de PDF affiche alors le titre ci-dessus dans sa barre de titre. Sans cette option, un titre renseigné reste invisible.',
    clearAllButton: 'Tout effacer',
    clearAllProducerNote:
      'Efface le titre, l’auteur, le sujet, les mots-clés et le créateur. À l’enregistrement, le producteur, les dates de création et de modification, les autres entrées et le flux de métadonnées XMP sont aussi retirés du document.',
    saveButton: 'Enregistrer les métadonnées',
    busyMessage: 'Enregistrement des métadonnées…',
    errorEncrypted:
      'Ce fichier est protégé par mot de passe : ses métadonnées ne peuvent pas être lues.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorSaveFailed: 'Impossible d’enregistrer les métadonnées de ce document.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} Seite${pageCount > 1 ? 'n' : ''} · ${size} · erstellt mit ${producer}`,
    producerUnknown: '—',
    titleField: 'Titel',
    titlePlaceholder: 'Titel des Dokuments',
    authorField: 'Autor',
    authorPlaceholder: 'Name des Autors',
    subjectField: 'Betreff',
    subjectPlaceholder: 'Betreff des Dokuments',
    keywordsField: 'Schlagwörter',
    keywordsPlaceholder: 'Schlagwort, weiteres Schlagwort',
    keywordsHint: 'Trennen Sie jedes Schlagwort mit einem Komma.',
    creatorField: 'Ersteller',
    creatorPlaceholder: 'Ursprüngliche Anwendung',
    langField: 'Sprache des Dokuments',
    langHint:
      'Screenreader wählen danach ihre Aussprache. Von PDF/UA und vom WCAG-Kriterium 1.4.3 für öffentliche Aufträge verlangt.',
    langNone: 'Nicht angegeben',
    displayTitleField: 'Titel statt Dateiname anzeigen',
    displayTitleHint:
      'Der PDF-Betrachter zeigt dann den obigen Titel in seiner Titelleiste. Ohne diese Option bleibt ein erfasster Titel unsichtbar.',
    clearAllButton: 'Alles löschen',
    clearAllProducerNote:
      'Löscht Titel, Autor, Betreff, Schlagwörter und Ersteller. Beim Speichern werden zudem Hersteller, Erstellungs- und Änderungsdatum, weitere Einträge und der XMP-Metadaten-Stream aus dem Dokument entfernt.',
    saveButton: 'Metadaten speichern',
    busyMessage: 'Metadaten werden gespeichert…',
    errorEncrypted:
      'Diese Datei ist passwortgeschützt: Ihre Metadaten können nicht gelesen werden.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich tatsächlich um eine gültige Datei handelt.',
    errorSaveFailed: 'Die Metadaten dieses Dokuments können nicht gespeichert werden.',
  },
  it: {
    dropLabel: 'Trascini qui il PDF',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} pagin${pageCount > 1 ? 'e' : 'a'} · ${size} · prodotto con ${producer}`,
    producerUnknown: '—',
    titleField: 'Titolo',
    titlePlaceholder: 'Titolo del documento',
    authorField: 'Autore',
    authorPlaceholder: 'Nome dell’autore',
    subjectField: 'Oggetto',
    subjectPlaceholder: 'Oggetto del documento',
    keywordsField: 'Parole chiave',
    keywordsPlaceholder: 'parola chiave, altra parola chiave',
    keywordsHint: 'Separi ogni parola chiave con una virgola.',
    creatorField: 'Creatore',
    creatorPlaceholder: 'Applicazione di origine',
    langField: 'Lingua del documento',
    langHint:
      'I lettori di schermo la usano per scegliere la pronuncia. Richiesta da PDF/UA e dal criterio WCAG 1.4.3 per gli appalti pubblici.',
    langNone: 'Non dichiarata',
    displayTitleField: 'Mostrare il titolo anziché il nome del file',
    displayTitleHint:
      'Il lettore PDF mostra allora il titolo qui sopra nella barra del titolo. Senza questa opzione un titolo compilato resta invisibile.',
    clearAllButton: 'Cancella tutto',
    clearAllProducerNote:
      'Cancella titolo, autore, oggetto, parole chiave e creatore. Al salvataggio vengono rimossi dal documento anche il produttore, le date di creazione e di modifica, le altre voci e il flusso di metadati XMP.',
    saveButton: 'Salva i metadati',
    busyMessage: 'Salvataggio dei metadati in corso…',
    errorEncrypted: 'Questo file è protetto da password: i suoi metadati non possono essere letti.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorSaveFailed: 'Impossibile salvare i metadati di questo documento.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size} · produced by ${producer}`,
    producerUnknown: '—',
    titleField: 'Title',
    titlePlaceholder: 'Document title',
    authorField: 'Author',
    authorPlaceholder: 'Author’s name',
    subjectField: 'Subject',
    subjectPlaceholder: 'Document subject',
    keywordsField: 'Keywords',
    keywordsPlaceholder: 'keyword, another keyword',
    keywordsHint: 'Separate each keyword with a comma.',
    creatorField: 'Creator',
    creatorPlaceholder: 'Originating application',
    langField: 'Document language',
    langHint:
      'Screen readers use it to choose pronunciation. Required by PDF/UA and by WCAG criterion 1.4.3 for public-sector documents.',
    langNone: 'Not declared',
    displayTitleField: 'Show the title instead of the file name',
    displayTitleHint:
      'The PDF reader then shows the title above in its title bar. Without this option, a title that has been filled in stays invisible.',
    clearAllButton: 'Clear all',
    clearAllProducerNote:
      'Clears the title, author, subject, keywords, and creator. On save, the producer, the creation and modification dates, any other entries and the XMP metadata stream are also removed from the document.',
    saveButton: 'Save metadata',
    busyMessage: 'Saving metadata…',
    errorEncrypted: 'This file is password-protected: its metadata cannot be read.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorSaveFailed: 'This document’s metadata cannot be saved.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size} · producido por ${producer}`,
    producerUnknown: '—',
    titleField: 'Título',
    titlePlaceholder: 'Título del documento',
    authorField: 'Autor',
    authorPlaceholder: 'Nombre del autor',
    subjectField: 'Asunto',
    subjectPlaceholder: 'Asunto del documento',
    keywordsField: 'Palabras clave',
    keywordsPlaceholder: 'palabra clave, otra palabra clave',
    keywordsHint: 'Separe cada palabra clave con una coma.',
    creatorField: 'Creador',
    creatorPlaceholder: 'Aplicación de origen',
    langField: 'Idioma del documento',
    langHint:
      'Los lectores de pantalla la usan para elegir la pronunciación. Exigida por PDF/UA y por el criterio WCAG 1.4.3 de la contratación pública.',
    langNone: 'No declarado',
    displayTitleField: 'Mostrar el título en lugar del nombre del archivo',
    displayTitleHint:
      'El lector de PDF muestra entonces el título anterior en su barra de título. Sin esta opción, un título indicado permanece invisible.',
    clearAllButton: 'Borrar todo',
    clearAllProducerNote:
      'Borra el título, el autor, el asunto, las palabras clave y el creador. Al guardar, también se retiran del documento el productor, las fechas de creación y de modificación, las demás entradas y el flujo de metadatos XMP.',
    saveButton: 'Guardar los metadatos',
    busyMessage: 'Guardando los metadatos…',
    errorEncrypted: 'Este archivo está protegido por contraseña: sus metadatos no se pueden leer.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trate de un archivo válido.',
    errorSaveFailed: 'No se pueden guardar los metadatos de este documento.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size} · produzido por ${producer}`,
    producerUnknown: '—',
    titleField: 'Título',
    titlePlaceholder: 'Título do documento',
    authorField: 'Autor',
    authorPlaceholder: 'Nome do autor',
    subjectField: 'Assunto',
    subjectPlaceholder: 'Assunto do documento',
    keywordsField: 'Palavras-chave',
    keywordsPlaceholder: 'palavra-chave, outra palavra-chave',
    keywordsHint: 'Separe cada palavra-chave com uma vírgula.',
    creatorField: 'Criador',
    creatorPlaceholder: 'Aplicativo de origem',
    langField: 'Idioma do documento',
    langHint:
      'Os leitores de tela o usam para escolher a pronúncia. Exigido pelo PDF/UA e pelo critério WCAG 1.4.3 das compras públicas.',
    langNone: 'Não declarado',
    displayTitleField: 'Exibir o título em vez do nome do arquivo',
    displayTitleHint:
      'O leitor de PDF passa então a exibir o título acima na barra de título. Sem esta opção, um título informado permanece invisível.',
    clearAllButton: 'Apagar tudo',
    clearAllProducerNote:
      'Apaga o título, o autor, o assunto, as palavras-chave e o criador. Ao salvar, o produtor, as datas de criação e de modificação, as demais entradas e o fluxo de metadados XMP também são removidos do documento.',
    saveButton: 'Salvar os metadados',
    busyMessage: 'Salvando os metadados…',
    errorEncrypted: 'Este arquivo está protegido por senha: os metadados não podem ser lidos.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorSaveFailed: 'Não foi possível salvar os metadados deste documento.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} पृष्ठ · ${size} · ${producer} द्वारा बनाई गई`,
    producerUnknown: '—',
    titleField: 'शीर्षक',
    titlePlaceholder: 'दस्तावेज़ का शीर्षक',
    authorField: 'लेखक',
    authorPlaceholder: 'लेखक का नाम',
    subjectField: 'विषय',
    subjectPlaceholder: 'दस्तावेज़ का विषय',
    keywordsField: 'कीवर्ड',
    keywordsPlaceholder: 'कीवर्ड, दूसरा कीवर्ड',
    keywordsHint: 'हर कीवर्ड को अल्पविराम से अलग करें।',
    creatorField: 'निर्माता',
    creatorPlaceholder: 'मूल एप्लिकेशन',
    langField: 'दस्तावेज़ की भाषा',
    langHint:
      'स्क्रीन रीडर इसे उच्चारण चुनने के लिए पढ़ते हैं। PDF/UA और स्विस सार्वजनिक खरीद के WCAG मानदंड 1.4.3 के लिए ज़रूरी।',
    langNone: 'घोषित नहीं',
    displayTitleField: 'फ़ाइल के नाम के बजाय शीर्षक दिखाएँ',
    displayTitleHint:
      'तब PDF रीडर अपनी टाइटल बार में ऊपर दिया गया शीर्षक दिखाता है। इस विकल्प के बिना, भरा हुआ शीर्षक अदृश्य रहता है।',
    clearAllButton: 'सब मिटाएँ',
    clearAllProducerNote:
      'शीर्षक, लेखक, विषय, कीवर्ड और निर्माता मिटा देता है। सहेजते समय निर्माता (producer), बनाने और बदलने की तारीख़ें, बाकी प्रविष्टियाँ और XMP मेटाडेटा स्ट्रीम भी दस्तावेज़ से हटा दी जाती हैं।',
    saveButton: 'मेटाडेटा सहेजें',
    busyMessage: 'मेटाडेटा सहेजा जा रहा है…',
    errorEncrypted:
      'यह फ़ाइल पासवर्ड से सुरक्षित है: इसका मेटाडेटा पढ़ा नहीं जा सकता।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorSaveFailed: 'इस दस्तावेज़ का मेटाडेटा सहेजा नहीं जा सका।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    fileInfo: (pageCount, size, producer) =>
      `${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} · ${size} · أنتجه ${producer}`,
    producerUnknown: '—',
    titleField: 'العنوان',
    titlePlaceholder: 'عنوان المستند',
    authorField: 'المؤلف',
    authorPlaceholder: 'اسم المؤلف',
    subjectField: 'الموضوع',
    subjectPlaceholder: 'موضوع المستند',
    keywordsField: 'الكلمات المفتاحية',
    keywordsPlaceholder: 'كلمة مفتاحية, كلمة مفتاحية أخرى',
    keywordsHint: 'افصل بين الكلمات المفتاحية بفاصلة لاتينية (,).',
    creatorField: 'المنشئ',
    creatorPlaceholder: 'التطبيق الأصلي',
    langField: 'لغة المستند',
    langHint:
      'يقرؤها قارئ الشاشة لاختيار النطق. يشترطها PDF/UA ومعيار WCAG 1.4.3 في المشتريات العامة السويسرية.',
    langNone: 'غير معلنة',
    displayTitleField: 'عرض العنوان بدل اسم الملف',
    displayTitleHint:
      'يعرض قارئ PDF عندئذٍ العنوان أعلاه في شريط العنوان. وبدون هذا الخيار يبقى العنوان المُدخَل غير مرئي.',
    clearAllButton: 'مسح الكل',
    clearAllProducerNote:
      'يمسح العنوان والمؤلف والموضوع والكلمات المفتاحية والمنشئ. وعند الحفظ، تُزال أيضًا من المستند جهة الإنتاج وتواريخ الإنشاء والتعديل والإدخالات الأخرى وتدفق البيانات الوصفية XMP.',
    saveButton: 'حفظ البيانات الوصفية',
    busyMessage: 'جارٍ حفظ البيانات الوصفية…',
    errorEncrypted:
      'هذا الملف محمي بكلمة مرور: تتعذّر قراءة بياناته الوصفية.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorSaveFailed: 'تعذّر حفظ البيانات الوصفية لهذا المستند.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} หน้า · ${size} · สร้างโดย ${producer}`,
    producerUnknown: '—',
    titleField: 'ชื่อเรื่อง',
    titlePlaceholder: 'ชื่อเรื่องของเอกสาร',
    authorField: 'ผู้เขียน',
    authorPlaceholder: 'ชื่อผู้เขียน',
    subjectField: 'หัวข้อ',
    subjectPlaceholder: 'หัวข้อของเอกสาร',
    keywordsField: 'คำสำคัญ',
    keywordsPlaceholder: 'คำสำคัญ, คำสำคัญอื่น',
    keywordsHint: 'คั่นแต่ละคำสำคัญด้วยเครื่องหมายจุลภาค',
    creatorField: 'ผู้สร้าง',
    creatorPlaceholder: 'แอปพลิเคชันต้นทาง',
    langField: 'ภาษาของเอกสาร',
    langHint:
      'โปรแกรมอ่านหน้าจออ่านค่านี้เพื่อเลือกการออกเสียง จำเป็นตามมาตรฐาน PDF/UA และเกณฑ์ WCAG 1.4.3 ของการจัดซื้อจัดจ้างภาครัฐของสวิตเซอร์แลนด์',
    langNone: 'ไม่ระบุ',
    displayTitleField: 'แสดงชื่อเรื่องแทนชื่อไฟล์',
    displayTitleHint:
      'โปรแกรมอ่าน PDF จะแสดงชื่อเรื่องข้างต้นในแถบชื่อเรื่อง หากไม่เลือกตัวเลือกนี้ ชื่อเรื่องที่ใส่ไว้จะไม่ปรากฏ',
    clearAllButton: 'ล้างทั้งหมด',
    clearAllProducerNote:
      'ล้างชื่อเรื่อง ผู้เขียน หัวข้อ คำสำคัญ และผู้สร้าง เมื่อบันทึก ผู้ผลิต วันที่สร้างและแก้ไข รายการอื่น ๆ และสตรีมเมทาดาทา XMP จะถูกลบออกจากเอกสารด้วย',
    saveButton: 'บันทึกเมทาดาทา',
    busyMessage: 'กำลังบันทึกเมทาดาทา…',
    errorEncrypted:
      'ไฟล์นี้ป้องกันด้วยรหัสผ่าน จึงอ่านเมทาดาทาไม่ได้',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorSaveFailed: 'บันทึกเมทาดาทาของเอกสารนี้ไม่ได้',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount}ページ · ${size} · 作成：${producer}`,
    producerUnknown: '—',
    titleField: 'タイトル',
    titlePlaceholder: 'ドキュメントのタイトル',
    authorField: '作成者',
    authorPlaceholder: '作成者の名前',
    subjectField: '件名',
    subjectPlaceholder: 'ドキュメントの件名',
    keywordsField: 'キーワード',
    keywordsPlaceholder: 'キーワード1, キーワード2',
    keywordsHint: 'キーワードは、カンマ（,）で区切ってください。',
    creatorField: '作成アプリ',
    creatorPlaceholder: '作成元のアプリケーション',
    langField: 'ドキュメントの言語',
    langHint:
      'スクリーンリーダーが発音を選ぶために使用します。PDF/UAと、公共調達のWCAG 1.4.3基準で必須です。',
    langNone: '未設定',
    displayTitleField: 'ファイル名の代わりにタイトルを表示',
    displayTitleHint:
      'PDFビューアーのタイトルバーに、上のタイトルが表示されるようになります。このオプションがないと、入力したタイトルは表示されません。',
    clearAllButton: 'すべて消去',
    clearAllProducerNote:
      'タイトル、作成者、件名、キーワード、作成アプリを消去します。保存すると、PDF変換ソフト、作成日と更新日、その他の項目、およびXMPメタデータストリームもドキュメントから削除されます。',
    saveButton: 'メタデータを保存',
    busyMessage: 'メタデータを保存しています…',
    errorEncrypted: 'このファイルはパスワードで保護されているため、メタデータを読み取れません。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorSaveFailed: 'このドキュメントのメタデータを保存できませんでした。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')} · ${size} · створено в ${producer}`,
    producerUnknown: '—',
    titleField: 'Заголовок',
    titlePlaceholder: 'Заголовок документа',
    authorField: 'Автор',
    authorPlaceholder: 'Імʼя автора',
    subjectField: 'Тема',
    subjectPlaceholder: 'Тема документа',
    keywordsField: 'Ключові слова',
    keywordsPlaceholder: 'ключове слово, інше ключове слово',
    keywordsHint: 'Відокремлюйте кожне ключове слово комою.',
    creatorField: 'Творець',
    creatorPlaceholder: 'Застосунок походження',
    langField: 'Мова документа',
    langHint:
      'Програми екранного читання використовують її для вибору вимови. Вимагається PDF/UA і критерієм WCAG 1.4.3 державних закупівель.',
    langNone: 'Не оголошено',
    displayTitleField: 'Показувати заголовок замість імені файлу',
    displayTitleHint:
      'Тоді переглядач PDF показує наведений вище заголовок у рядку заголовка. Без цієї опції вказаний заголовок залишається невидимим.',
    clearAllButton: 'Стерти все',
    clearAllProducerNote:
      'Стирає заголовок, автора, тему, ключові слова та творця. Під час збереження з документа також видаляються виробник, дати створення й зміни, інші записи та потік метаданих XMP.',
    saveButton: 'Зберегти метадані',
    busyMessage: 'Збереження метаданих…',
    errorEncrypted: 'Цей файл захищено паролем: метадані прочитати не можна.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorSaveFailed: 'Не вдалося зберегти метадані цього документа.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount}페이지 · ${size} · 생성 프로그램: ${producer}`,
    producerUnknown: '—',
    titleField: '제목',
    titlePlaceholder: '문서 제목',
    authorField: '작성자',
    authorPlaceholder: '작성자 이름',
    subjectField: '주제',
    subjectPlaceholder: '문서의 주제',
    keywordsField: '키워드',
    keywordsPlaceholder: '키워드, 다른 키워드',
    keywordsHint: '키워드는 쉼표로 구분하세요.',
    creatorField: '작성 프로그램',
    creatorPlaceholder: '원본 응용 프로그램',
    langField: '문서 언어',
    langHint:
      '화면 낭독기가 발음을 고르는 데 사용합니다. PDF/UA와 공공 조달의 WCAG 1.4.3 기준에서 요구됩니다.',
    langNone: '선언하지 않음',
    displayTitleField: '파일 이름 대신 제목 표시',
    displayTitleHint:
      '이렇게 하면 PDF 뷰어가 위의 제목을 제목 표시줄에 표시합니다. 이 옵션이 없으면 입력한 제목이 보이지 않습니다.',
    clearAllButton: '모두 지우기',
    clearAllProducerNote:
      '제목, 작성자, 주제, 키워드, 작성 프로그램을 지웁니다. 저장할 때 생성 프로그램, 생성 및 수정 날짜, 나머지 항목, XMP 메타데이터 스트림도 문서에서 제거됩니다.',
    saveButton: '메타데이터 저장',
    busyMessage: '메타데이터를 저장하는 중…',
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있어 메타데이터를 읽을 수 없습니다.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorSaveFailed: '이 문서의 메타데이터를 저장할 수 없습니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')} · ${size} · создан в ${producer}`,
    producerUnknown: '—',
    titleField: 'Название',
    titlePlaceholder: 'Название документа',
    authorField: 'Автор',
    authorPlaceholder: 'Имя автора',
    subjectField: 'Тема',
    subjectPlaceholder: 'Тема документа',
    keywordsField: 'Ключевые слова',
    keywordsPlaceholder: 'ключевое слово, другое ключевое слово',
    keywordsHint: 'Разделяйте ключевые слова запятой.',
    creatorField: 'Создатель',
    creatorPlaceholder: 'Исходное приложение',
    langField: 'Язык документа',
    langHint:
      'Программы чтения с экрана используют его, чтобы выбрать произношение. Требуется для PDF/UA и критерием WCAG 1.4.3 в швейцарских государственных закупках.',
    langNone: 'Не указан',
    displayTitleField: 'Показывать название вместо имени файла',
    displayTitleHint:
      'Тогда программа просмотра PDF показывает указанное выше название в строке заголовка. Без этого параметра заданное название остаётся невидимым.',
    clearAllButton: 'Стереть всё',
    clearAllProducerNote:
      'Стирает название, автора, тему, ключевые слова и создателя. При сохранении из документа также удаляются производитель, даты создания и изменения, прочие записи и поток метаданных XMP.',
    saveButton: 'Сохранить метаданные',
    busyMessage: 'Сохранение метаданных…',
    errorEncrypted:
      'Этот файл защищён паролем: его метаданные невозможно прочитать.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorSaveFailed: 'Не удалось сохранить метаданные этого документа.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} 页 · ${size} · 由 ${producer} 生成`,
    producerUnknown: '—',
    titleField: '标题',
    titlePlaceholder: '文档标题',
    authorField: '作者',
    authorPlaceholder: '作者姓名',
    subjectField: '主题',
    subjectPlaceholder: '文档主题',
    keywordsField: '关键词',
    keywordsPlaceholder: '关键词，另一个关键词',
    keywordsHint: '请用逗号分隔每个关键词。',
    creatorField: '创建程序',
    creatorPlaceholder: '原始应用程序',
    langField: '文档语言',
    langHint:
      '屏幕阅读器据此选择发音。PDF/UA 和瑞士公共采购所依据的 WCAG 1.4.3 准则均要求声明语言。',
    langNone: '未声明',
    displayTitleField: '显示标题，而不是文件名',
    displayTitleHint:
      '启用后，PDF 阅读器会在标题栏中显示上面的标题。不启用此选项，填写的标题不会显示出来。',
    clearAllButton: '全部清除',
    clearAllProducerNote:
      '清除标题、作者、主题、关键词和创建程序。保存时，文档中的生成程序、创建和修改日期、其他条目以及 XMP 元数据流也会一并移除。',
    saveButton: '保存元数据',
    busyMessage: '正在保存元数据…',
    errorEncrypted:
      '此文件受密码保护：无法读取其元数据。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorSaveFailed: '无法保存此文档的元数据。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'} · ${size} · wygenerowano przez ${producer}`,
    producerUnknown: '—',
    titleField: 'Tytuł',
    titlePlaceholder: 'Tytuł dokumentu',
    authorField: 'Autor',
    authorPlaceholder: 'Imię i nazwisko autora',
    subjectField: 'Temat',
    subjectPlaceholder: 'Temat dokumentu',
    keywordsField: 'Słowa kluczowe',
    keywordsPlaceholder: 'słowo kluczowe, inne słowo kluczowe',
    keywordsHint: 'Oddziel poszczególne słowa kluczowe przecinkiem.',
    creatorField: 'Twórca',
    creatorPlaceholder: 'Aplikacja źródłowa',
    langField: 'Język dokumentu',
    langHint:
      'Czytniki ekranu używają go do wyboru wymowy. Wymagane przez PDF/UA oraz kryterium WCAG 1.4.3 dotyczące szwajcarskich zamówień publicznych.',
    langNone: 'Niezadeklarowany',
    displayTitleField: 'Wyświetlaj tytuł zamiast nazwy pliku',
    displayTitleHint:
      'Czytnik PDF zacznie wtedy wyświetlać tytuł na pasku tytułu. Bez tej opcji podany tytuł pozostaje niewidoczny.',
    clearAllButton: 'Wyczyść wszystko',
    clearAllProducerNote:
      'Usuwa tytuł, autora, temat, słowa kluczowe i twórcę. Po zapisaniu z dokumentu zostaną też usunięte: producent, daty utworzenia i modyfikacji, pozostałe wpisy oraz strumień metadanych XMP.',
    saveButton: 'Zapisz metadane',
    busyMessage: 'Zapisywanie metadanych…',
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem: nie można odczytać metadanych.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorSaveFailed: 'Nie udało się zapisać metadanych tego dokumentu.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} sayfa · ${size} · ${producer} tarafından üretildi`,
    producerUnknown: '—',
    titleField: 'Başlık',
    titlePlaceholder: 'Belge başlığı',
    authorField: 'Yazar',
    authorPlaceholder: 'Yazar adı',
    subjectField: 'Konu',
    subjectPlaceholder: 'Belgenin konusu',
    keywordsField: 'Anahtar kelimeler',
    keywordsPlaceholder: 'anahtar kelime, başka anahtar kelime',
    keywordsHint: 'Her anahtar kelimeyi virgülle ayırın.',
    creatorField: 'Oluşturan',
    creatorPlaceholder: 'Kaynak uygulama',
    langField: 'Belge dili',
    langHint:
      'Ekran okuyucular bunu telaffuzu seçmek için kullanır. PDF/UA ve kamu alımlarının WCAG 1.4.3 kriteri tarafından zorunlu kılınır.',
    langNone: 'Belirtilmemiş',
    displayTitleField: 'Dosya adı yerine başlığı göster',
    displayTitleHint:
      'PDF okuyucu, başlığı pencere başlık çubuğunda gösterir. Bu seçenek olmadan, girilen bir başlık görünmez kalır.',
    clearAllButton: 'Tümünü sil',
    clearAllProducerNote:
      'Başlığı, yazarı, konuyu, anahtar kelimeleri ve oluşturanı siler. Kaydedildiğinde, üretici, oluşturma ve değiştirme tarihleri, diğer girişler ve XMP meta veri akışı da belgeden kaldırılır.',
    saveButton: 'Meta verileri kaydet',
    busyMessage: 'Meta veriler kaydediliyor…',
    errorEncrypted: 'Bu dosya parola korumalı: meta veriler okunamıyor.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorSaveFailed: 'Bu belgenin meta verileri kaydedilemedi.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} halaman · ${size} · dibuat oleh ${producer}`,
    producerUnknown: '—',
    titleField: 'Judul',
    titlePlaceholder: 'Judul dokumen',
    authorField: 'Penulis',
    authorPlaceholder: 'Nama penulis',
    subjectField: 'Subjek',
    subjectPlaceholder: 'Subjek dokumen',
    keywordsField: 'Kata kunci',
    keywordsPlaceholder: 'kata kunci, kata kunci lain',
    keywordsHint: 'Pisahkan setiap kata kunci dengan koma.',
    creatorField: 'Pembuat',
    creatorPlaceholder: 'Aplikasi asal',
    langField: 'Bahasa dokumen',
    langHint:
      'Digunakan oleh pembaca layar untuk memilih pelafalan. Diwajibkan oleh PDF/UA dan kriteria WCAG 1.4.3 untuk pengadaan publik.',
    langNone: 'Tidak dinyatakan',
    displayTitleField: 'Tampilkan judul, bukan nama berkas',
    displayTitleHint:
      'Pembaca PDF kemudian menampilkan judul di atas pada bilah judulnya. Tanpa opsi ini, judul yang diisi tetap tidak terlihat.',
    clearAllButton: 'Hapus semua',
    clearAllProducerNote:
      'Menghapus judul, penulis, subjek, kata kunci, dan pembuat. Saat disimpan, produsen, tanggal pembuatan dan modifikasi, entri lainnya, serta aliran metadata XMP juga dihapus dari dokumen.',
    saveButton: 'Simpan metadata',
    busyMessage: 'Menyimpan metadata…',
    errorEncrypted: 'Berkas ini dilindungi kata sandi: metadatanya tidak dapat dibaca.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Pastikan berkas ini valid.',
    errorSaveFailed: 'Metadata dokumen ini tidak dapat disimpan.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} pagina${pageCount !== 1 ? '’s' : ''} · ${size} · gemaakt door ${producer}`,
    producerUnknown: '—',
    titleField: 'Titel',
    titlePlaceholder: 'Titel van het document',
    authorField: 'Auteur',
    authorPlaceholder: 'Naam van de auteur',
    subjectField: 'Onderwerp',
    subjectPlaceholder: 'Onderwerp van het document',
    keywordsField: 'Trefwoorden',
    keywordsPlaceholder: 'trefwoord, ander trefwoord',
    keywordsHint: 'Scheid elk trefwoord met een komma.',
    creatorField: 'Maker',
    creatorPlaceholder: 'Bronapplicatie',
    langField: 'Taal van het document',
    langHint:
      'Schermlezers gebruiken dit om de juiste uitspraak te kiezen. Vereist door PDF/UA en criterium WCAG 1.4.3 bij overheidsopdrachten.',
    langNone: 'Niet opgegeven',
    displayTitleField: 'Titel tonen in plaats van de bestandsnaam',
    displayTitleHint:
      'De PDF-lezer toont de titel dan boven in de titelbalk. Zonder deze optie blijft een ingevulde titel onzichtbaar.',
    clearAllButton: 'Alles wissen',
    clearAllProducerNote:
      'Wist de titel, de auteur, het onderwerp, de trefwoorden en de maker. Bij het opslaan worden ook de producent, de aanmaak- en wijzigingsdatum, de overige velden en de XMP-metadatastroom uit het document verwijderd.',
    saveButton: 'Metadata opslaan',
    busyMessage: 'Metadata worden opgeslagen…',
    errorEncrypted: 'Dit bestand is met een wachtwoord beveiligd: de metadata kunnen niet worden gelezen.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorSaveFailed: 'De metadata van dit document kunnen niet worden opgeslagen.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    fileInfo: (pageCount, size, producer) =>
      `${pageCount} trang · ${size} · được tạo bởi ${producer}`,
    producerUnknown: '—',
    titleField: 'Tiêu đề',
    titlePlaceholder: 'Tiêu đề tài liệu',
    authorField: 'Tác giả',
    authorPlaceholder: 'Tên tác giả',
    subjectField: 'Chủ đề',
    subjectPlaceholder: 'Chủ đề tài liệu',
    keywordsField: 'Từ khóa',
    keywordsPlaceholder: 'từ khóa, từ khóa khác',
    keywordsHint: 'Phân tách mỗi từ khóa bằng dấu phẩy.',
    creatorField: 'Người tạo',
    creatorPlaceholder: 'Ứng dụng gốc',
    langField: 'Ngôn ngữ của tài liệu',
    langHint:
      'Được trình đọc màn hình dùng để chọn cách phát âm. Yêu cầu bởi PDF/UA và tiêu chí WCAG 1.4.3 trong mua sắm công.',
    langNone: 'Chưa khai báo',
    displayTitleField: 'Hiển thị tiêu đề thay vì tên tệp',
    displayTitleHint:
      'Trình đọc PDF khi đó sẽ hiển thị tiêu đề ở trên trong thanh tiêu đề của nó. Nếu không bật tùy chọn này, tiêu đề đã nhập sẽ vẫn ẩn.',
    clearAllButton: 'Xóa tất cả',
    clearAllProducerNote:
      'Xóa tiêu đề, tác giả, chủ đề, từ khóa và người tạo. Khi lưu, nhà sản xuất, ngày tạo và ngày sửa đổi, các mục khác và luồng siêu dữ liệu XMP cũng bị xóa khỏi tài liệu.',
    saveButton: 'Lưu siêu dữ liệu',
    busyMessage: 'Đang lưu siêu dữ liệu…',
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu: không thể đọc siêu dữ liệu của tệp.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra đây là tệp hợp lệ.',
    errorSaveFailed: 'Không thể lưu siêu dữ liệu của tài liệu này.',
  },
}

/**
 * Les langues proposées, plus celle déjà écrite dans le fichier si elle sort
 * de la liste : sans cela, ouvrir un PDF en espagnol puis enregistrer
 * effacerait silencieusement sa langue.
 */
function langueOptions(actuelle: string): string[] {
  const codes: string[] = [...LANGUES_PROPOSEES]
  if (actuelle && !codes.includes(actuelle)) codes.unshift(actuelle)
  return codes
}

export default function EditMetadata() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [meta, setMeta] = useState<Meta>(emptyMeta)
  const [info, setInfo] = useState<Info | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  // Posé par « Tout effacer », consommé à l'enregistrement (voir save()) :
  // le retrait du XMP n'a lieu qu'en cliquant « Enregistrer les métadonnées »,
  // pas au clic sur « Tout effacer » lui-même.
  const [xmpEffacer, setXmpEffacer] = useState(false)

  const openFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    try {
      const bytes = await readFileBytes(f)
      const doc = await loadPdf(bytes)
      setMeta({
        title: doc.getTitle() ?? '',
        author: doc.getAuthor() ?? '',
        subject: doc.getSubject() ?? '',
        keywords: doc.getKeywords() ?? '',
        creator: doc.getCreator() ?? '',
        lang: await lireLangueDuDocument(doc),
        displayDocTitle: await lireAffichageDuTitre(doc),
      })
      setInfo({
        pageCount: doc.getPageCount(),
        size: bytes.byteLength,
        producer: doc.getProducer() || t.producerUnknown,
      })
      setFile(f)
      setXmpEffacer(false)
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
      )
    }
  }

  const reset = () => {
    setFile(null)
    setMeta(emptyMeta)
    setInfo(null)
    setXmpEffacer(false)
    setResult(null)
    setError('')
    setState('idle')
  }

  /** Bouton « Tout effacer » : vide les cinq champs d'un coup et programme le
   * retrait du XMP pour le prochain enregistrement (voir save()). */
  const viderTout = () => {
    setMeta((m) => ({ ...m, title: '', author: '', subject: '', keywords: '', creator: '' }))
    setXmpEffacer(true)
  }

  const save = async () => {
    if (!file) return
    setState('working')
    setError('')
    try {
      const bytes = await readFileBytes(file)
      const doc = await loadPdf(bytes)
      doc.setTitle(meta.title)
      doc.setAuthor(meta.author)
      doc.setSubject(meta.subject)
      doc.setKeywords(
        meta.keywords
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean),
      )
      doc.setCreator(meta.creator)
      await ecrireLangueDuDocument(doc, meta.lang)
      await ecrireAffichageDuTitre(doc, meta.displayDocTitle)
      if (xmpEffacer) await effacerMetadonnees(doc)
      setResult(await savePdf(doc))
      setState('done')
    } catch {
      setError(t.errorSaveFailed)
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

  if (state === 'done' && result && file) {
    const filename = `${baseName(file.name)}-vellumpdf.pdf`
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
        {!file && (
          <FileDropzone accept="application/pdf" onFiles={openFile} label={t.dropLabel} />
        )}

        {error && <ErrorNote message={error} />}

        {file && info && (
          <>
            <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <FileCog className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
                <p className="text-xs text-ink-500">
                  {t.fileInfo(info.pageCount, formatBytes(info.size), info.producer)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="max-w-md text-xs text-ink-500">{t.clearAllProducerNote}</p>
              <Button variant="ghost" onClick={viderTout} className="shrink-0">
                {t.clearAllButton}
              </Button>
            </div>

            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-ink-900">{t.titleField}</span>
                <TextField
                  value={meta.title}
                  onChange={(e) => setMeta((m) => ({ ...m, title: e.target.value }))}
                  className="w-full"
                  placeholder={t.titlePlaceholder}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-ink-900">{t.authorField}</span>
                <TextField
                  value={meta.author}
                  onChange={(e) => setMeta((m) => ({ ...m, author: e.target.value }))}
                  className="w-full"
                  placeholder={t.authorPlaceholder}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-ink-900">{t.subjectField}</span>
                <TextField
                  value={meta.subject}
                  onChange={(e) => setMeta((m) => ({ ...m, subject: e.target.value }))}
                  className="w-full"
                  placeholder={t.subjectPlaceholder}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-ink-900">{t.keywordsField}</span>
                <TextField
                  value={meta.keywords}
                  onChange={(e) => setMeta((m) => ({ ...m, keywords: e.target.value }))}
                  className="w-full"
                  placeholder={t.keywordsPlaceholder}
                />
                <span className="text-xs text-ink-500">{t.keywordsHint}</span>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-ink-900">{t.creatorField}</span>
                <TextField
                  value={meta.creator}
                  onChange={(e) => setMeta((m) => ({ ...m, creator: e.target.value }))}
                  className="w-full"
                  placeholder={t.creatorPlaceholder}
                />
              </label>
            </div>

            <div className="rounded-xl border border-ink-900/10 px-5">
              <OptionRow label={t.langField} hint={t.langHint}>
                <SelectField
                  value={meta.lang}
                  onChange={(e) => setMeta((m) => ({ ...m, lang: e.target.value }))}
                  options={[
                    { value: '', label: t.langNone },
                    ...langueOptions(meta.lang).map((code) => ({ value: code, label: code })),
                  ]}
                />
              </OptionRow>
              <OptionRow label={t.displayTitleField} hint={t.displayTitleHint}>
                <input
                  type="checkbox"
                  checked={meta.displayDocTitle}
                  onChange={(e) => setMeta((m) => ({ ...m, displayDocTitle: e.target.checked }))}
                  className="size-5 accent-ink-900"
                />
              </OptionRow>
            </div>

            <Button onClick={save} className="bouton-final self-center">
              {t.saveButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
