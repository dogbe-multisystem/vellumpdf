import { useLocation } from 'react-router-dom'
import { getTool } from '../../lib/tools'
import { TYPES_CONVERTIBLES } from '../../lib/officeToPdf'
import { ConversionDocuments, type CopyConversion } from '../../components/ConversionDocuments'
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

const tool = getTool('office-vers-pdf')!

/**
 * Tout ce que le convertisseur lit, doublé des anciens formats binaires :
 * ceux-ci sont acceptés par la zone de dépôt exprès, pour pouvoir expliquer
 * pourquoi ils sont refusés. Un fichier glissé depuis un gestionnaire de
 * fichiers Windows arrive parfois sans type : les extensions servent de repli.
 */
const ACCEPT = [
  ...TYPES_CONVERTIBLES,
  '.doc',
  '.xls',
  '.ppt',
  'application/msword',
  'application/vnd.ms-excel',
  'application/vnd.ms-powerpoint',
].join(',')

const COPY: Record<Lang, CopyConversion> = {
  fr: {
    dropLabelInitial: 'Déposez vos fichiers Word, Excel ou PowerPoint ici',
    dropLabelMore: 'Ajouter d’autres fichiers',
    dropHint: '.docx, .xlsx, .pptx — et aussi .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — plusieurs fichiers à la fois',
    removeAll: 'Tout retirer',
    remove: 'Retirer',
    fileCount: (n, taille) => `${n} fichier${n > 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Convertir en PDF (${n} fichier${n > 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Conversion de ${nom} (${index}/${total})…`,
    disclaimer:
      'Le PDF produit contient du vrai texte, sélectionnable et cherchable : ce n’est pas une image de vos pages. La mise en page est reconstruite à partir du document — fidèle sur un courrier, un rapport, un tableau ou une présentation sobre, plus approximative sur une maquette complexe.',
    warningsHeading: 'Ce qui n’a pas été repris',
    failuresHeading: (n) => `${n} fichier${n > 1 ? 's' : ''} non converti${n > 1 ? 's' : ''}`,
    successLabel: (n) => `${n} PDF prêt${n > 1 ? 's' : ''}`,
    downloadOne: 'Télécharger',
    bookmarksLabel: 'Signets d’après les titres',
    bookmarksHint: 'Les titres du document deviennent la table des matières cliquable du PDF.',
    errorLegacy:
      'Ancien format Word/Excel/PowerPoint (.doc, .xls, .ppt) : ouvrez le fichier puis enregistrez-le en .docx, .xlsx ou .pptx, et réessayez.',
    errorUnreadable:
      'Fichier illisible : il est peut-être endommagé, protégé par mot de passe, ou son extension ne correspond pas à son contenu.',
    errorUnknown: 'Conversion impossible pour ce fichier.',
    errorNone: 'Aucun fichier n’a pu être converti.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihre Word-, Excel- oder PowerPoint-Dateien hier ab',
    dropLabelMore: 'Weitere Dateien hinzufügen',
    dropHint: '.docx, .xlsx, .pptx — auch .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — mehrere auf einmal',
    removeAll: 'Alle entfernen',
    remove: 'Entfernen',
    fileCount: (n, taille) => `${n} Datei${n > 1 ? 'en' : ''} — ${taille}`,
    convert: (n) => `In PDF umwandeln (${n} Datei${n > 1 ? 'en' : ''})`,
    busy: (index, total, nom) => `${nom} wird umgewandelt (${index}/${total})…`,
    disclaimer:
      'Das erzeugte PDF enthält echten Text, markierbar und durchsuchbar: Es ist kein Bild Ihrer Seiten. Das Layout wird aus dem Dokument neu aufgebaut — originalgetreu bei Brief, Bericht, Tabelle oder schlichter Präsentation, ungenauer bei aufwendigen Gestaltungen.',
    warningsHeading: 'Was nicht übernommen wurde',
    failuresHeading: (n) => `${n} Datei${n > 1 ? 'en' : ''} nicht umgewandelt`,
    successLabel: (n) => `${n} PDF bereit`,
    downloadOne: 'Herunterladen',
    bookmarksLabel: 'Lesezeichen aus den Überschriften',
    bookmarksHint: 'Die Überschriften des Dokuments werden zum anklickbaren Inhaltsverzeichnis des PDF.',
    errorLegacy:
      'Altes Word-/Excel-/PowerPoint-Format (.doc, .xls, .ppt): Öffnen Sie die Datei, speichern Sie sie als .docx, .xlsx oder .pptx und versuchen Sie es erneut.',
    errorUnreadable:
      'Datei nicht lesbar: Sie ist möglicherweise beschädigt, passwortgeschützt, oder die Endung passt nicht zum Inhalt.',
    errorUnknown: 'Diese Datei lässt sich nicht umwandeln.',
    errorNone: 'Keine Datei konnte umgewandelt werden.',
  },
  it: {
    dropLabelInitial: 'Depositi qui i Suoi file Word, Excel o PowerPoint',
    dropLabelMore: 'Aggiungi altri file',
    dropHint: '.docx, .xlsx, .pptx — e anche .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — più file insieme',
    removeAll: 'Rimuovi tutto',
    remove: 'Rimuovi',
    fileCount: (n, taille) => `${n} file — ${taille}`,
    convert: (n) => `Converti in PDF (${n} file)`,
    busy: (index, total, nom) => `Conversione di ${nom} (${index}/${total})…`,
    disclaimer:
      'Il PDF prodotto contiene testo vero, selezionabile e ricercabile: non è un’immagine delle Sue pagine. L’impaginazione viene ricostruita dal documento — fedele per una lettera, un rapporto, una tabella o una presentazione sobria, più approssimativa per un layout elaborato.',
    warningsHeading: 'Ciò che non è stato ripreso',
    failuresHeading: (n) => `${n} file non convertit${n > 1 ? 'i' : 'o'}`,
    successLabel: (n) => `${n} PDF pront${n > 1 ? 'i' : 'o'}`,
    downloadOne: 'Scarica',
    bookmarksLabel: 'Segnalibri dai titoli',
    bookmarksHint: 'I titoli del documento diventano l’indice cliccabile del PDF.',
    errorLegacy:
      'Vecchio formato Word/Excel/PowerPoint (.doc, .xls, .ppt): apra il file, lo salvi in .docx, .xlsx o .pptx e riprovi.',
    errorUnreadable:
      'File illeggibile: potrebbe essere danneggiato, protetto da password, oppure l’estensione non corrisponde al contenuto.',
    errorUnknown: 'Conversione impossibile per questo file.',
    errorNone: 'Nessun file è stato convertito.',
  },
  en: {
    dropLabelInitial: 'Drop your Word, Excel or PowerPoint files here',
    dropLabelMore: 'Add more files',
    dropHint: '.docx, .xlsx, .pptx — plus .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — several files at once',
    removeAll: 'Remove all',
    remove: 'Remove',
    fileCount: (n, taille) => `${n} file${n > 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Convert to PDF (${n} file${n > 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Converting ${nom} (${index}/${total})…`,
    disclaimer:
      'The PDF holds real text, selectable and searchable: it is not a picture of your pages. The layout is rebuilt from the document — faithful for a letter, a report, a spreadsheet or a plain deck, looser for an elaborate design.',
    warningsHeading: 'What was not carried over',
    failuresHeading: (n) => `${n} file${n > 1 ? 's' : ''} not converted`,
    successLabel: (n) => `${n} PDF${n > 1 ? 's' : ''} ready`,
    downloadOne: 'Download',
    bookmarksLabel: 'Bookmarks from headings',
    bookmarksHint: 'The document’s headings become the PDF’s clickable outline.',
    errorLegacy:
      'Old Word/Excel/PowerPoint format (.doc, .xls, .ppt): open the file, save it as .docx, .xlsx or .pptx, then try again.',
    errorUnreadable:
      'Unreadable file: it may be damaged, password-protected, or its extension may not match its content.',
    errorUnknown: 'This file could not be converted.',
    errorNone: 'No file could be converted.',
  },
  es: {
    dropLabelInitial: 'Suelte aquí sus archivos de Word, Excel o PowerPoint',
    dropLabelMore: 'Añadir más archivos',
    dropHint: '.docx, .xlsx, .pptx — y también .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — varios archivos a la vez',
    removeAll: 'Quitar todo',
    remove: 'Quitar',
    fileCount: (n, taille) => `${n} archivo${n !== 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Convertir a PDF (${n} archivo${n !== 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Convirtiendo ${nom} (${index}/${total})…`,
    disclaimer:
      'El PDF generado contiene texto real, seleccionable y buscable: no es una imagen de sus páginas. El diseño se reconstruye a partir del documento — fiel para una carta, un informe, una hoja de cálculo o una presentación sobria, más aproximado para una maqueta compleja.',
    warningsHeading: 'Lo que no se conservó',
    failuresHeading: (n) => `${n} archivo${n !== 1 ? 's' : ''} no convertido${n !== 1 ? 's' : ''}`,
    successLabel: (n) => `${n} PDF${n !== 1 ? 's' : ''} listo${n !== 1 ? 's' : ''}`,
    downloadOne: 'Descargar',
    bookmarksLabel: 'Marcadores a partir de los títulos',
    bookmarksHint: 'Los títulos del documento se convierten en el índice pulsable del PDF.',
    errorLegacy:
      'Formato antiguo de Word/Excel/PowerPoint (.doc, .xls, .ppt): abra el archivo y guárdelo como .docx, .xlsx o .pptx, y vuelva a intentarlo.',
    errorUnreadable:
      'Archivo ilegible: puede estar dañado, protegido con contraseña, o su extensión no corresponde a su contenido.',
    errorUnknown: 'No se puede convertir este archivo.',
    errorNone: 'No se pudo convertir ningún archivo.',
  },
  pt: {
    dropLabelInitial: 'Solte aqui os seus arquivos do Word, Excel ou PowerPoint',
    dropLabelMore: 'Adicionar mais arquivos',
    dropHint: '.docx, .xlsx, .pptx — e também .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — vários arquivos de uma vez',
    removeAll: 'Remover tudo',
    remove: 'Remover',
    fileCount: (n, taille) => `${n} arquivo${n !== 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Converter para PDF (${n} arquivo${n !== 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Convertendo ${nom} (${index}/${total})…`,
    disclaimer:
      'O PDF gerado contém texto real, selecionável e pesquisável: não é uma imagem das suas páginas. O layout é reconstruído a partir do documento — fiel para uma carta, um relatório, uma planilha ou uma apresentação sóbria, mais aproximado para uma diagramação complexa.',
    warningsHeading: 'O que não foi mantido',
    failuresHeading: (n) => `${n} arquivo${n !== 1 ? 's não convertidos' : ' não convertido'}`,
    successLabel: (n) => `${n} PDF ${n !== 1 ? 'prontos' : 'pronto'}`,
    downloadOne: 'Baixar',
    bookmarksLabel: 'Marcadores a partir dos títulos',
    bookmarksHint: 'Os títulos do documento viram o sumário clicável do PDF.',
    errorLegacy:
      'Formato antigo do Word/Excel/PowerPoint (.doc, .xls, .ppt): abra o arquivo, salve-o como .docx, .xlsx ou .pptx e tente novamente.',
    errorUnreadable:
      'Arquivo ilegível: pode estar danificado, protegido por senha, ou a extensão não corresponde ao conteúdo.',
    errorUnknown: 'Não foi possível converter este arquivo.',
    errorNone: 'Nenhum arquivo pôde ser convertido.',
  },
  hi: {
    dropLabelInitial: 'अपनी Word, Excel या PowerPoint फ़ाइलें यहाँ छोड़ें',
    dropLabelMore: 'और फ़ाइलें जोड़ें',
    dropHint: '.docx, .xlsx, .pptx — और .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt भी — एक साथ कई फ़ाइलें',
    removeAll: 'सब हटाएँ',
    remove: 'हटाएँ',
    fileCount: (n, taille) => `${n} फ़ाइल — ${taille}`,
    convert: (n) => `PDF में बदलें (${n} फ़ाइल)`,
    busy: (index, total, nom) => `${nom} बदली जा रही है (${index}/${total})…`,
    disclaimer:
      'बनने वाली PDF में असली टेक्स्ट होता है, जिसे चुना और खोजा जा सकता है: यह आपके पृष्ठों की इमेज नहीं है। लेआउट दस्तावेज़ से दोबारा बनाया जाता है — पत्र, रिपोर्ट, तालिका या सादी प्रस्तुति में हू-ब-हू, किसी जटिल डिज़ाइन पर थोड़ा अनुमानित।',
    warningsHeading: 'जो नहीं लिया गया',
    failuresHeading: (n) => `${n} फ़ाइल नहीं बदली जा सकी`,
    successLabel: (n) => `${n} PDF तैयार`,
    downloadOne: 'डाउनलोड करें',
    bookmarksLabel: 'शीर्षकों के आधार पर बुकमार्क',
    bookmarksHint: 'दस्तावेज़ के शीर्षक PDF की क्लिक करने योग्य विषय-सूची बन जाते हैं।',
    errorLegacy:
      'पुराना Word/Excel/PowerPoint फ़ॉर्मेट (.doc, .xls, .ppt): फ़ाइल खोलें और उसे .docx, .xlsx या .pptx के रूप में सहेजें, फिर दोबारा कोशिश करें।',
    errorUnreadable:
      'फ़ाइल पढ़ी नहीं जा सकती: हो सकता है वह क्षतिग्रस्त हो, पासवर्ड से सुरक्षित हो, या उसका एक्सटेंशन उसकी सामग्री से मेल न खाता हो।',
    errorUnknown: 'इस फ़ाइल का रूपांतरण संभव नहीं हुआ।',
    errorNone: 'कोई भी फ़ाइल बदली नहीं जा सकी।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملفات Word أو Excel أو PowerPoint هنا',
    dropLabelMore: 'إضافة ملفات أخرى',
    dropHint: '.docx و.xlsx و.pptx — وأيضًا .odt و.ods و.odp و.rtf و.html و.epub و.md و.txt — عدة ملفات في آن واحد',
    removeAll: 'إزالة الكل',
    remove: 'إزالة',
    fileCount: (n, taille) => `${formaAr(n, 'ملف واحد', 'ملفان', 'ملفات', 'ملفًا')} — ${taille}`,
    convert: (n) => `التحويل إلى PDF (${formaAr(n, 'ملف واحد', 'ملفان', 'ملفات', 'ملفًا')})`,
    busy: (index, total, nom) => `جارٍ تحويل ${nom} (${index}/${total})…`,
    disclaimer:
      'يحتوي ملف PDF الناتج على نص حقيقي، قابل للتحديد والبحث: وليس صورة لصفحاتك. يُعاد بناء التنسيق انطلاقًا من المستند — وفيٌّ في الرسائل والتقارير والجداول والعروض التقديمية البسيطة، وأقل دقة في التصاميم المعقّدة.',
    warningsHeading: 'ما لم يُنقل',
    failuresHeading: (n) => `ملفات لم تُحوَّل: ${n}`,
    successLabel: (n) => `ملفات PDF الجاهزة: ${n}`,
    downloadOne: 'تنزيل',
    bookmarksLabel: 'إشارات مرجعية بحسب العناوين',
    bookmarksHint: 'تصبح عناوين المستند جدول المحتويات القابل للنقر في ملف PDF.',
    errorLegacy:
      'صيغة قديمة من Word/Excel/PowerPoint (.doc أو .xls أو .ppt): افتح الملف ثم احفظه بصيغة .docx أو .xlsx أو .pptx، وأعد المحاولة.',
    errorUnreadable:
      'ملف غير مقروء: ربما يكون تالفًا، أو محميًا بكلمة مرور، أو أن امتداده لا يطابق محتواه.',
    errorUnknown: 'تعذّر تحويل هذا الملف.',
    errorNone: 'تعذّر تحويل أي ملف.',
  },
  th: {
    dropLabelInitial: 'วางไฟล์ Word, Excel หรือ PowerPoint ของคุณที่นี่',
    dropLabelMore: 'เพิ่มไฟล์อีก',
    dropHint: '.docx, .xlsx, .pptx — และ .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt ด้วย — หลายไฟล์พร้อมกัน',
    removeAll: 'นำออกทั้งหมด',
    remove: 'นำออก',
    fileCount: (n, taille) => `${n} ไฟล์ — ${taille}`,
    convert: (n) => `แปลงเป็น PDF (${n} ไฟล์)`,
    busy: (index, total, nom) => `กำลังแปลง ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF ที่สร้างมีข้อความจริงที่เลือกและค้นหาได้ ไม่ใช่ภาพของหน้า เลย์เอาต์ถูกสร้างขึ้นใหม่จากเอกสาร ตรงต้นฉบับสำหรับจดหมาย รายงาน ตาราง หรืองานนำเสนอเรียบ ๆ แต่คลาดเคลื่อนมากขึ้นสำหรับแบบที่ซับซ้อน',
    warningsHeading: 'สิ่งที่ไม่ถูกนำมา',
    failuresHeading: (n) => `ไม่ได้แปลง ${n} ไฟล์`,
    successLabel: (n) => `PDF พร้อมแล้ว ${n} ไฟล์`,
    downloadOne: 'ดาวน์โหลด',
    bookmarksLabel: 'บุ๊กมาร์กตามหัวเรื่อง',
    bookmarksHint: 'หัวเรื่องของเอกสารกลายเป็นสารบัญที่คลิกได้ของ PDF',
    errorLegacy:
      'รูปแบบเก่าของ Word/Excel/PowerPoint (.doc, .xls, .ppt) โปรดเปิดไฟล์แล้วบันทึกเป็น .docx, .xlsx หรือ .pptx จากนั้นลองอีกครั้ง',
    errorUnreadable:
      'อ่านไฟล์ไม่ได้ ไฟล์อาจเสียหาย ป้องกันด้วยรหัสผ่าน หรือนามสกุลไม่ตรงกับเนื้อหา',
    errorUnknown: 'แปลงไฟล์นี้ไม่ได้',
    errorNone: 'ไม่มีไฟล์ใดที่แปลงได้',
  },
  ja: {
    dropLabelInitial: 'ここにWord、Excel、PowerPointのファイルをドロップ',
    dropLabelMore: 'ファイルを追加',
    dropHint: '.docx、.xlsx、.pptx — さらに.odt、.ods、.odp、.rtf、.html、.epub、.md、.txtにも対応 — 複数ファイルを一度に',
    removeAll: 'すべて削除',
    remove: '削除',
    fileCount: (n, taille) => `${n}個のファイル — ${taille}`,
    convert: (n) => `PDFに変換（${n}個のファイル）`,
    busy: (index, total, nom) => `${nom}を変換しています（${index}/${total}）…`,
    disclaimer:
      '作成されるPDFには、選択でき、検索できる本物のテキストが含まれます。ページの画像ではありません。レイアウトはドキュメントから再構成されます。手紙、報告書、表計算、シンプルなプレゼンテーションなら忠実ですが、複雑なレイアウトでは近似になります。',
    warningsHeading: '保持されなかった内容',
    failuresHeading: (n) => `変換できなかったファイル：${n}個`,
    successLabel: (n) => `完成したPDF：${n}件`,
    downloadOne: 'ダウンロード',
    bookmarksLabel: '見出しからしおりを作成',
    bookmarksHint: 'ドキュメントの見出しが、PDFのクリックできる目次になります。',
    errorLegacy:
      'Word、Excel、PowerPointの旧形式（.doc、.xls、.ppt）です。ファイルを開き、.docx、.xlsx、.pptxで保存してから、もう一度お試しください。',
    errorUnreadable:
      '読み取れないファイルです。破損している、パスワードで保護されている、または拡張子が内容と一致していない可能性があります。',
    errorUnknown: 'このファイルを変換できませんでした。',
    errorNone: '変換できたファイルはありませんでした。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваші файли Word, Excel чи PowerPoint',
    dropLabelMore: 'Додати ще файли',
    dropHint: '.docx, .xlsx, .pptx, а також .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt: кілька файлів одразу',
    removeAll: 'Видалити все',
    remove: 'Видалити',
    fileCount: (n, taille) => `${n} ${formaUk(n, 'файл', 'файли', 'файлів')} — ${taille}`,
    convert: (n) => `Конвертувати в PDF (${n} ${formaUk(n, 'файл', 'файли', 'файлів')})`,
    busy: (index, total, nom) => `Конвертація ${nom} (${index}/${total})…`,
    disclaimer:
      'Створений PDF містить справжній текст, придатний для виділення й пошуку: це не зображення Ваших сторінок. Верстка відтворюється з документа: вірна для листа, звіту, таблиці чи стриманої презентації, наближеніша для складної верстки.',
    warningsHeading: 'Що не збереглося',
    failuresHeading: (n) => `Не конвертовано файлів: ${n}`,
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Завантажити',
    bookmarksLabel: 'Закладки із заголовків',
    bookmarksHint: 'Заголовки документа стають клікабельним змістом PDF.',
    errorLegacy:
      'Старий формат Word/Excel/PowerPoint (.doc, .xls, .ppt): відкрийте файл, збережіть його як .docx, .xlsx або .pptx і спробуйте ще раз.',
    errorUnreadable:
      'Нечитабельний файл: він може бути пошкоджений, захищений паролем, або розширення не відповідає вмісту.',
    errorUnknown: 'Не вдалося конвертувати цей файл.',
    errorNone: 'Жоден файл не вдалося конвертувати.',
  },
  ko: {
    dropLabelInitial: 'Word, Excel 또는 PowerPoint 파일을 여기에 놓으세요',
    dropLabelMore: '파일 더 추가',
    dropHint: '.docx, .xlsx, .pptx — 그리고 .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt도 가능 — 여러 파일을 한 번에',
    removeAll: '모두 제거',
    remove: '제거',
    fileCount: (n, taille) => `파일 ${n}개 — ${taille}`,
    convert: (n) => `PDF로 변환(파일 ${n}개)`,
    busy: (index, total, nom) => `${nom} 변환 중(${index}/${total})…`,
    disclaimer:
      '만들어지는 PDF에는 선택하고 검색할 수 있는 실제 텍스트가 들어 있으며, 페이지를 찍은 이미지가 아닙니다. 레이아웃은 문서에서 다시 구성됩니다: 편지, 보고서, 스프레드시트, 단순한 프레젠테이션은 충실하게, 복잡한 편집 디자인은 근사하게 재현됩니다.',
    warningsHeading: '유지되지 않은 것',
    failuresHeading: (n) => `변환되지 않은 파일 ${n}개`,
    successLabel: (n) => `완성된 PDF ${n}개`,
    downloadOne: '내려받기',
    bookmarksLabel: '제목에서 책갈피 만들기',
    bookmarksHint: '문서의 제목이 PDF의 클릭 가능한 목차가 됩니다.',
    errorLegacy:
      '구형 Word/Excel/PowerPoint 형식(.doc, .xls, .ppt)입니다. 파일을 열어 .docx, .xlsx 또는 .pptx로 저장한 다음 다시 시도해 주세요.',
    errorUnreadable:
      '읽을 수 없는 파일입니다. 손상되었거나, 비밀번호로 보호되어 있거나, 확장자가 내용과 맞지 않을 수 있습니다.',
    errorUnknown: '이 파일을 변환할 수 없습니다.',
    errorNone: '변환할 수 있는 파일이 없습니다.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваши файлы Word, Excel или PowerPoint',
    dropLabelMore: 'Добавить ещё файлы',
    dropHint: '.docx, .xlsx, .pptx — а также .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — сразу несколько файлов',
    removeAll: 'Убрать все',
    remove: 'Убрать',
    fileCount: (n, taille) => `${n} ${formaRu(n, 'файл', 'файла', 'файлов')} — ${taille}`,
    convert: (n) => `Преобразовать в PDF (${n} ${formaRu(n, 'файл', 'файла', 'файлов')})`,
    busy: (index, total, nom) => `Преобразование ${nom} (${index}/${total})…`,
    disclaimer:
      'Созданный PDF содержит настоящий текст, который можно выделять и искать: это не изображение ваших страниц. Вёрстка воссоздаётся по документу — точно для письма, отчёта, таблицы или скромной презентации, приблизительно для сложного макета.',
    warningsHeading: 'Что не было перенесено',
    failuresHeading: (n) => `Не преобразовано файлов: ${n}`,
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Скачать',
    bookmarksLabel: 'Закладки по заголовкам',
    bookmarksHint: 'Заголовки документа становятся кликабельным оглавлением PDF.',
    errorLegacy:
      'Старый формат Word/Excel/PowerPoint (.doc, .xls, .ppt): откройте файл, сохраните его как .docx, .xlsx или .pptx и повторите попытку.',
    errorUnreadable:
      'Файл нечитаем: возможно, он повреждён, защищён паролем или его расширение не соответствует содержимому.',
    errorUnknown: 'Не удалось преобразовать этот файл.',
    errorNone: 'Ни один файл не удалось преобразовать.',
  },
  zh: {
    dropLabelInitial: '请把您的 Word、Excel 或 PowerPoint 文件放到这里',
    dropLabelMore: '添加更多文件',
    dropHint: '.docx、.xlsx、.pptx——也支持 .odt、.ods、.odp、.rtf、.html、.epub、.md、.txt——可一次放入多个文件',
    removeAll: '全部移除',
    remove: '移除',
    fileCount: (n, taille) => `${n} 个文件——${taille}`,
    convert: (n) => `转换为 PDF（${n} 个文件）`,
    busy: (index, total, nom) => `正在转换 ${nom}（${index}/${total}）…`,
    disclaimer:
      '生成的 PDF 包含真实的文字，可以选中，也可以搜索：它不是您页面的图片。版式是根据文档重新构建的——信函、报告、表格或朴素的演示文稿还原得很忠实，而复杂的版面则相对近似。',
    warningsHeading: '没有保留的内容',
    failuresHeading: (n) => `${n} 个文件未能转换`,
    successLabel: (n) => `${n} 个 PDF 已就绪`,
    downloadOne: '下载',
    bookmarksLabel: '根据标题生成书签',
    bookmarksHint: '文档中的标题会变成 PDF 中可点击的目录。',
    errorLegacy:
      '旧版 Word/Excel/PowerPoint 格式（.doc、.xls、.ppt）：请先打开该文件，另存为 .docx、.xlsx 或 .pptx，然后重试。',
    errorUnreadable:
      '文件无法读取：它可能已损坏、受密码保护，或者扩展名与其内容不符。',
    errorUnknown: '无法转换此文件。',
    errorNone: '没有任何文件被成功转换。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swoje pliki Word, Excel lub PowerPoint',
    dropLabelMore: 'Dodaj więcej plików',
    dropHint: '.docx, .xlsx, .pptx — a także .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — kilka plików naraz',
    removeAll: 'Usuń wszystko',
    remove: 'Usuń',
    fileCount: (n, taille) => `${n} ${n === 1 ? 'plik' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki' : 'plików'} — ${taille}`,
    convert: (n) => `Przekonwertuj na PDF (${n} ${n === 1 ? 'plik' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki' : 'plików'})`,
    busy: (index, total, nom) => `Konwertowanie ${nom} (${index}/${total})…`,
    disclaimer:
      'Wygenerowany plik PDF zawiera prawdziwy tekst, zaznaczalny i przeszukiwalny: to nie jest obraz Twoich stron. Układ jest odtwarzany na podstawie dokumentu — wierny dla listu, raportu, arkusza lub skromnej prezentacji, bardziej przybliżony dla złożonego składu.',
    warningsHeading: 'Co nie zostało zachowane',
    failuresHeading: (n) => `${n} ${n === 1 ? 'plik nieskonwertowany' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki nieskonwertowane' : 'plików nieskonwertowanych'}`,
    successLabel: (n) => `${n} ${n === 1 ? 'plik PDF gotowy' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki PDF gotowe' : 'plików PDF gotowych'}`,
    downloadOne: 'Pobierz',
    bookmarksLabel: 'Zakładki na podstawie nagłówków',
    bookmarksHint: 'Nagłówki dokumentu stają się klikalnym spisem treści pliku PDF.',
    errorLegacy:
      'Stary format Word/Excel/PowerPoint (.doc, .xls, .ppt): otwórz plik, zapisz go jako .docx, .xlsx lub .pptx i spróbuj ponownie.',
    errorUnreadable:
      'Plik nieczytelny: może być uszkodzony, zabezpieczony hasłem, albo rozszerzenie nie odpowiada zawartości.',
    errorUnknown: 'Nie udało się przekonwertować tego pliku.',
    errorNone: 'Żaden plik nie mógł zostać przekonwertowany.',
  },
  tr: {
    dropLabelInitial: 'Word, Excel veya PowerPoint dosyalarınızı buraya bırakın',
    dropLabelMore: 'Daha fazla dosya ekle',
    dropHint: '.docx, .xlsx, .pptx — ayrıca .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — tek seferde birden çok dosya',
    removeAll: 'Tümünü kaldır',
    remove: 'Kaldır',
    fileCount: (n, taille) => `${n} dosya — ${taille}`,
    convert: (n) => `PDF’e dönüştür (${n} dosya)`,
    busy: (index, total, nom) => `${nom} dönüştürülüyor (${index}/${total})…`,
    disclaimer:
      'Oluşturulan PDF gerçek, seçilebilir ve aranabilir metin içerir: sayfalarınızın bir görüntüsü değildir. Düzen belgeden yeniden oluşturulur — bir mektup, rapor, elektronik tablo veya sade bir sunum için sadık, karmaşık bir sayfa düzeni için daha yaklaşık.',
    warningsHeading: 'Korunmayanlar',
    failuresHeading: (n) => `${n} dosya dönüştürülemedi`,
    successLabel: (n) => `${n} PDF hazır`,
    downloadOne: 'İndir',
    bookmarksLabel: 'Başlıklardan yer imleri',
    bookmarksHint: 'Belgenin başlıkları, PDF’in tıklanabilir içindekiler dizinine dönüşür.',
    errorLegacy:
      'Eski Word/Excel/PowerPoint biçimi (.doc, .xls, .ppt): dosyayı açın, .docx, .xlsx veya .pptx olarak kaydedin ve tekrar deneyin.',
    errorUnreadable:
      'Okunamayan dosya: bozuk olabilir, parola korumalı olabilir veya uzantısı içeriğiyle uyuşmuyor olabilir.',
    errorUnknown: 'Bu dosya dönüştürülemedi.',
    errorNone: 'Hiçbir dosya dönüştürülemedi.',
  },
  id: {
    dropLabelInitial: 'Letakkan berkas Word, Excel, atau PowerPoint Anda di sini',
    dropLabelMore: 'Tambahkan berkas lain',
    dropHint: '.docx, .xlsx, .pptx — serta .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — beberapa berkas sekaligus',
    removeAll: 'Hapus semua',
    remove: 'Hapus',
    fileCount: (n, taille) => `${n} berkas — ${taille}`,
    convert: (n) => `Konversi ke PDF (${n} berkas)`,
    busy: (index, total, nom) => `Mengonversi ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF yang dihasilkan berisi teks asli yang dapat dipilih dan dicari: bukan gambar dari halaman Anda. Tata letak disusun ulang dari dokumen — akurat untuk surat, laporan, spreadsheet, atau presentasi sederhana, dan lebih mendekati untuk tata letak yang kompleks.',
    warningsHeading: 'Yang tidak dipertahankan',
    failuresHeading: (n) => `${n} berkas tidak dikonversi`,
    successLabel: (n) => `${n} PDF siap`,
    downloadOne: 'Unduh',
    bookmarksLabel: 'Penanda dari judul',
    bookmarksHint: 'Judul dalam dokumen menjadi daftar isi PDF yang dapat diklik.',
    errorLegacy:
      'Format lama Word/Excel/PowerPoint (.doc, .xls, .ppt): buka berkas, simpan sebagai .docx, .xlsx, atau .pptx, lalu coba lagi.',
    errorUnreadable:
      'Berkas tidak dapat dibaca: mungkin rusak, dilindungi kata sandi, atau ekstensinya tidak sesuai dengan isinya.',
    errorUnknown: 'Berkas ini tidak dapat dikonversi.',
    errorNone: 'Tidak ada berkas yang berhasil dikonversi.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier uw Word-, Excel- of PowerPoint-bestanden',
    dropLabelMore: 'Meer bestanden toevoegen',
    dropHint: '.docx, .xlsx, .pptx — en ook .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — meerdere bestanden tegelijk',
    removeAll: 'Alles verwijderen',
    remove: 'Verwijderen',
    fileCount: (n, taille) => `${n} bestand${n !== 1 ? 'en' : ''} — ${taille}`,
    convert: (n) => `Omzetten naar PDF (${n} bestand${n !== 1 ? 'en' : ''})`,
    busy: (index, total, nom) => `${nom} wordt omgezet (${index}/${total})…`,
    disclaimer:
      'De gegenereerde PDF bevat echte tekst, selecteerbaar en doorzoekbaar: het is geen afbeelding van uw pagina’s. De opmaak wordt uit het document opnieuw opgebouwd — getrouw voor een brief, een rapport, een rekenblad of een sobere presentatie, minder precies bij een complexe vormgeving.',
    warningsHeading: 'Wat niet is overgenomen',
    failuresHeading: (n) => `${n} bestand${n !== 1 ? 'en' : ''} niet omgezet`,
    successLabel: (n) => `${n} PDF${n !== 1 ? '’s' : ''} klaar`,
    downloadOne: 'Downloaden',
    bookmarksLabel: 'Bladwijzers op basis van de titels',
    bookmarksHint: 'De titels van het document worden de klikbare inhoudsopgave van de PDF.',
    errorLegacy:
      'Oud Word-/Excel-/PowerPoint-formaat (.doc, .xls, .ppt): open het bestand, sla het op als .docx, .xlsx of .pptx, en probeer het opnieuw.',
    errorUnreadable:
      'Onleesbaar bestand: het is mogelijk beschadigd, beveiligd met een wachtwoord, of de extensie komt niet overeen met de inhoud.',
    errorUnknown: 'Dit bestand kan niet worden omgezet.',
    errorNone: 'Geen enkel bestand kon worden omgezet.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp Word, Excel hoặc PowerPoint của bạn vào đây',
    dropLabelMore: 'Thêm tệp khác',
    dropHint: '.docx, .xlsx, .pptx — cũng như .odt, .ods, .odp, .rtf, .html, .epub, .md, .txt — nhiều tệp cùng lúc',
    removeAll: 'Xóa tất cả',
    remove: 'Xóa',
    fileCount: (n, taille) => `${n} tệp — ${taille}`,
    convert: (n) => `Chuyển đổi sang PDF (${n} tệp)`,
    busy: (index, total, nom) => `Đang chuyển đổi ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF tạo ra chứa văn bản thật, có thể chọn và tìm kiếm: đây không phải là ảnh chụp các trang của bạn. Bố cục được dựng lại từ tài liệu gốc — trung thực với thư từ, báo cáo, bảng biểu hay bản trình chiếu đơn giản, nhưng gần đúng hơn với một bản thiết kế phức tạp.',
    warningsHeading: 'Những gì không được giữ lại',
    failuresHeading: (n) => `${n} tệp không chuyển đổi được`,
    successLabel: (n) => `${n} PDF đã sẵn sàng`,
    downloadOne: 'Tải xuống',
    bookmarksLabel: 'Dấu trang theo tiêu đề',
    bookmarksHint: 'Các tiêu đề trong tài liệu trở thành mục lục có thể nhấp trong PDF.',
    errorLegacy:
      'Định dạng Word/Excel/PowerPoint cũ (.doc, .xls, .ppt): hãy mở tệp rồi lưu lại dưới dạng .docx, .xlsx hoặc .pptx, và thử lại.',
    errorUnreadable:
      'Tệp không đọc được: có thể bị hỏng, được bảo vệ bằng mật khẩu, hoặc phần mở rộng không khớp với nội dung.',
    errorUnknown: 'Không thể chuyển đổi tệp này.',
    errorNone: 'Không có tệp nào được chuyển đổi.',
  },
}

export default function OfficeToPdf() {
  const lang = langFromPath(useLocation().pathname)
  return <ConversionDocuments tool={tool} t={COPY[lang]} accept={ACCEPT} nomArchive="vellumpdf-office-pdf.zip" />
}
