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

const tool = getTool('odt-vers-pdf')!

/**
 * OpenDocument d'abord, mais la zone accepte tout ce que le convertisseur
 * lit : une personne qui dépose un .docx ici ne doit pas être renvoyée.
 */
const ACCEPT = TYPES_CONVERTIBLES.join(',')

const COPY: Record<Lang, CopyConversion> = {
  fr: {
    dropLabelInitial: 'Déposez vos fichiers LibreOffice ou OpenOffice ici',
    dropLabelMore: 'Ajouter d’autres fichiers',
    dropHint: '.odt, .ods, .odp (et leurs modèles) — plusieurs fichiers à la fois',
    removeAll: 'Tout retirer',
    remove: 'Retirer',
    fileCount: (n, taille) => `${n} fichier${n > 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Convertir en PDF (${n} fichier${n > 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Conversion de ${nom} (${index}/${total})…`,
    disclaimer:
      'Le PDF contient du vrai texte, sélectionnable et cherchable. Les en-têtes et pieds de page, numéros de page compris, sont repris ; les notes de bas de page sont regroupées à la fin. La mise en page est reconstruite à partir du document : fidèle sur un courrier, un rapport ou un tableau, plus approximative sur une maquette élaborée.',
    warningsHeading: 'Ce qui n’a pas été repris tel quel',
    failuresHeading: (n) => `${n} fichier${n > 1 ? 's' : ''} non converti${n > 1 ? 's' : ''}`,
    successLabel: (n) => `${n} PDF prêt${n > 1 ? 's' : ''}`,
    downloadOne: 'Télécharger',
    bookmarksLabel: 'Signets d’après les titres',
    bookmarksHint: 'Les titres du document deviennent la table des matières cliquable du PDF.',
    errorLegacy:
      'Ancien format Word/Excel/PowerPoint (.doc, .xls, .ppt) : ouvrez le fichier dans LibreOffice, enregistrez-le en .odt, .ods ou .odp, et réessayez.',
    errorUnreadable:
      'Fichier illisible : il est peut-être endommagé, protégé par mot de passe, ou son extension ne correspond pas à son contenu.',
    errorUnknown: 'Conversion impossible pour ce fichier.',
    errorNone: 'Aucun fichier n’a pu être converti.',
  },
  de: {
    dropLabelInitial: 'Legen Sie Ihre LibreOffice- oder OpenOffice-Dateien hier ab',
    dropLabelMore: 'Weitere Dateien hinzufügen',
    dropHint: '.odt, .ods, .odp (und ihre Vorlagen) — mehrere auf einmal',
    removeAll: 'Alle entfernen',
    remove: 'Entfernen',
    fileCount: (n, taille) => `${n} Datei${n > 1 ? 'en' : ''} — ${taille}`,
    convert: (n) => `In PDF umwandeln (${n} Datei${n > 1 ? 'en' : ''})`,
    busy: (index, total, nom) => `${nom} wird umgewandelt (${index}/${total})…`,
    disclaimer:
      'Das PDF enthält echten Text, markierbar und durchsuchbar. Kopf- und Fusszeilen samt Seitenzahlen werden übernommen, Fussnoten am Ende gesammelt. Das Layout wird aus dem Dokument neu aufgebaut: originalgetreu bei Brief, Bericht oder Tabelle, ungenauer bei aufwendiger Gestaltung.',
    warningsHeading: 'Was nicht unverändert übernommen wurde',
    failuresHeading: (n) => `${n} Datei${n > 1 ? 'en' : ''} nicht umgewandelt`,
    successLabel: (n) => `${n} PDF bereit`,
    downloadOne: 'Herunterladen',
    bookmarksLabel: 'Lesezeichen aus den Überschriften',
    bookmarksHint: 'Die Überschriften des Dokuments werden zum anklickbaren Inhaltsverzeichnis des PDF.',
    errorLegacy:
      'Altes Word-/Excel-/PowerPoint-Format (.doc, .xls, .ppt): Öffnen Sie die Datei in LibreOffice, speichern Sie sie als .odt, .ods oder .odp und versuchen Sie es erneut.',
    errorUnreadable:
      'Datei nicht lesbar: Sie ist möglicherweise beschädigt, passwortgeschützt, oder die Endung passt nicht zum Inhalt.',
    errorUnknown: 'Diese Datei lässt sich nicht umwandeln.',
    errorNone: 'Keine Datei konnte umgewandelt werden.',
  },
  it: {
    dropLabelInitial: 'Depositi qui i Suoi file LibreOffice o OpenOffice',
    dropLabelMore: 'Aggiungi altri file',
    dropHint: '.odt, .ods, .odp (e i relativi modelli) — anche più file insieme',
    removeAll: 'Rimuovi tutto',
    remove: 'Rimuovi',
    fileCount: (n, taille) => `${n} file — ${taille}`,
    convert: (n) => `Converti in PDF (${n} file)`,
    busy: (index, total, nom) => `Conversione di ${nom} (${index}/${total})…`,
    disclaimer:
      'Il PDF contiene testo vero, selezionabile e ricercabile. Intestazioni e piè di pagina, numeri di pagina compresi, vengono ripresi; le note a piè di pagina sono raccolte alla fine. L’impaginazione viene ricostruita dal documento: fedele per una lettera, un rapporto o una tabella, più approssimativa per un layout elaborato.',
    warningsHeading: 'Ciò che non è stato ripreso così com’è',
    failuresHeading: (n) => `${n} file non convertit${n > 1 ? 'i' : 'o'}`,
    successLabel: (n) => `${n} PDF pront${n > 1 ? 'i' : 'o'}`,
    downloadOne: 'Scarica',
    bookmarksLabel: 'Segnalibri dai titoli',
    bookmarksHint: 'I titoli del documento diventano l’indice cliccabile del PDF.',
    errorLegacy:
      'Vecchio formato Word/Excel/PowerPoint (.doc, .xls, .ppt): apra il file in LibreOffice, lo salvi in .odt, .ods o .odp e riprovi.',
    errorUnreadable:
      'File illeggibile: potrebbe essere danneggiato, protetto da password, oppure l’estensione non corrisponde al contenuto.',
    errorUnknown: 'Conversione impossibile per questo file.',
    errorNone: 'Nessun file è stato convertito.',
  },
  en: {
    dropLabelInitial: 'Drop your LibreOffice or OpenOffice files here',
    dropLabelMore: 'Add more files',
    dropHint: '.odt, .ods, .odp (and their templates) — several files at once',
    removeAll: 'Remove all',
    remove: 'Remove',
    fileCount: (n, taille) => `${n} file${n > 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Convert to PDF (${n} file${n > 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Converting ${nom} (${index}/${total})…`,
    disclaimer:
      'The PDF holds real text, selectable and searchable. Headers and footers, page numbers included, are carried over; footnotes are gathered at the end. The layout is rebuilt from the document: faithful for a letter, a report or a spreadsheet, looser for an elaborate design.',
    warningsHeading: 'What was not carried over as is',
    failuresHeading: (n) => `${n} file${n > 1 ? 's' : ''} not converted`,
    successLabel: (n) => `${n} PDF${n > 1 ? 's' : ''} ready`,
    downloadOne: 'Download',
    bookmarksLabel: 'Bookmarks from headings',
    bookmarksHint: 'The document’s headings become the PDF’s clickable outline.',
    errorLegacy:
      'Old Word/Excel/PowerPoint format (.doc, .xls, .ppt): open the file in LibreOffice, save it as .odt, .ods or .odp, then try again.',
    errorUnreadable:
      'Unreadable file: it may be damaged, password-protected, or its extension may not match its content.',
    errorUnknown: 'This file could not be converted.',
    errorNone: 'No file could be converted.',
  },
  es: {
    dropLabelInitial: 'Suelte aquí sus archivos de LibreOffice u OpenOffice',
    dropLabelMore: 'Añadir más archivos',
    dropHint: '.odt, .ods, .odp (y sus plantillas) — varios archivos a la vez',
    removeAll: 'Quitar todo',
    remove: 'Quitar',
    fileCount: (n, taille) => `${n} archivo${n !== 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Convertir a PDF (${n} archivo${n !== 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Convirtiendo ${nom} (${index}/${total})…`,
    disclaimer:
      'El PDF contiene texto real, seleccionable y buscable. Los encabezados y pies de página, con los números de página, se conservan; las notas al pie se agrupan al final. El diseño se reconstruye a partir del documento: fiel para una carta, un informe o una hoja de cálculo, más aproximado para una maqueta elaborada.',
    warningsHeading: 'Lo que no se conservó tal cual',
    failuresHeading: (n) => `${n} archivo${n !== 1 ? 's' : ''} no convertido${n !== 1 ? 's' : ''}`,
    successLabel: (n) => `${n} PDF${n !== 1 ? 's' : ''} listo${n !== 1 ? 's' : ''}`,
    downloadOne: 'Descargar',
    bookmarksLabel: 'Marcadores a partir de los títulos',
    bookmarksHint: 'Los títulos del documento se convierten en el índice pulsable del PDF.',
    errorLegacy:
      'Formato antiguo de Word/Excel/PowerPoint (.doc, .xls, .ppt): abra el archivo en LibreOffice, guárdelo como .odt, .ods o .odp, y vuelva a intentarlo.',
    errorUnreadable:
      'Archivo ilegible: puede estar dañado, protegido con contraseña, o su extensión no corresponde a su contenido.',
    errorUnknown: 'No se puede convertir este archivo.',
    errorNone: 'No se pudo convertir ningún archivo.',
  },
  pt: {
    dropLabelInitial: 'Solte aqui os seus arquivos do LibreOffice ou OpenOffice',
    dropLabelMore: 'Adicionar mais arquivos',
    dropHint: '.odt, .ods, .odp (e os seus modelos) — vários arquivos de uma vez',
    removeAll: 'Remover tudo',
    remove: 'Remover',
    fileCount: (n, taille) => `${n} arquivo${n !== 1 ? 's' : ''} — ${taille}`,
    convert: (n) => `Converter para PDF (${n} arquivo${n !== 1 ? 's' : ''})`,
    busy: (index, total, nom) => `Convertendo ${nom} (${index}/${total})…`,
    disclaimer:
      'O PDF contém texto real, selecionável e pesquisável. Os cabeçalhos e rodapés, com os números de página, são mantidos; as notas de rodapé são reunidas no fim. O layout é reconstruído a partir do documento: fiel para uma carta, um relatório ou uma planilha, mais aproximado para uma diagramação elaborada.',
    warningsHeading: 'O que não foi mantido tal como está',
    failuresHeading: (n) => `${n} arquivo${n !== 1 ? 's não convertidos' : ' não convertido'}`,
    successLabel: (n) => `${n} PDF ${n !== 1 ? 'prontos' : 'pronto'}`,
    downloadOne: 'Baixar',
    bookmarksLabel: 'Marcadores a partir dos títulos',
    bookmarksHint: 'Os títulos do documento viram o sumário clicável do PDF.',
    errorLegacy:
      'Formato antigo do Word/Excel/PowerPoint (.doc, .xls, .ppt): abra o arquivo no LibreOffice, salve-o como .odt, .ods ou .odp e tente novamente.',
    errorUnreadable:
      'Arquivo ilegível: pode estar danificado, protegido por senha, ou a extensão não corresponde ao conteúdo.',
    errorUnknown: 'Não foi possível converter este arquivo.',
    errorNone: 'Nenhum arquivo pôde ser convertido.',
  },
  hi: {
    dropLabelInitial: 'अपनी LibreOffice या OpenOffice फ़ाइलें यहाँ छोड़ें',
    dropLabelMore: 'और फ़ाइलें जोड़ें',
    dropHint: '.odt, .ods, .odp (और उनके टेम्पलेट) — एक साथ कई फ़ाइलें',
    removeAll: 'सब हटाएँ',
    remove: 'हटाएँ',
    fileCount: (n, taille) => `${n} फ़ाइल — ${taille}`,
    convert: (n) => `PDF में बदलें (${n} फ़ाइल)`,
    busy: (index, total, nom) => `${nom} बदली जा रही है (${index}/${total})…`,
    disclaimer:
      'PDF में असली टेक्स्ट होता है, जिसे चुना और खोजा जा सकता है। हेडर और फ़ुटर, पृष्ठ संख्या सहित, लिए जाते हैं; फ़ुटनोट अंत में एक साथ रखे जाते हैं। लेआउट दस्तावेज़ से दोबारा बनाया जाता है: पत्र, रिपोर्ट या तालिका में हू-ब-हू, किसी विस्तृत डिज़ाइन पर थोड़ा अनुमानित।',
    warningsHeading: 'जो जस का तस नहीं लिया गया',
    failuresHeading: (n) => `${n} फ़ाइल नहीं बदली जा सकी`,
    successLabel: (n) => `${n} PDF तैयार`,
    downloadOne: 'डाउनलोड करें',
    bookmarksLabel: 'शीर्षकों के आधार पर बुकमार्क',
    bookmarksHint: 'दस्तावेज़ के शीर्षक PDF की क्लिक करने योग्य विषय-सूची बन जाते हैं।',
    errorLegacy:
      'पुराना Word/Excel/PowerPoint फ़ॉर्मेट (.doc, .xls, .ppt): फ़ाइल को LibreOffice में खोलें, उसे .odt, .ods या .odp के रूप में सहेजें, और फिर से कोशिश करें।',
    errorUnreadable:
      'फ़ाइल पढ़ी नहीं जा सकती: हो सकता है वह क्षतिग्रस्त हो, पासवर्ड से सुरक्षित हो, या उसका एक्सटेंशन उसकी सामग्री से मेल न खाता हो।',
    errorUnknown: 'इस फ़ाइल का रूपांतरण संभव नहीं हुआ।',
    errorNone: 'कोई भी फ़ाइल बदली नहीं जा सकी।',
  },
  ar: {
    dropLabelInitial: 'أفلت ملفات LibreOffice أو OpenOffice هنا',
    dropLabelMore: 'إضافة ملفات أخرى',
    dropHint: '.odt و.ods و.odp (وقوالبها) — عدة ملفات في آن واحد',
    removeAll: 'إزالة الكل',
    remove: 'إزالة',
    fileCount: (n, taille) => `${formaAr(n, 'ملف واحد', 'ملفان', 'ملفات', 'ملفًا')} — ${taille}`,
    convert: (n) => `التحويل إلى PDF (${formaAr(n, 'ملف واحد', 'ملفان', 'ملفات', 'ملفًا')})`,
    busy: (index, total, nom) => `جارٍ تحويل ${nom} (${index}/${total})…`,
    disclaimer:
      'يحتوي ملف PDF على نص حقيقي، قابل للتحديد والبحث. تُنقل الترويسات وتذييلات الصفحات، بما فيها أرقام الصفحات؛ أما حواشي أسفل الصفحة فتُجمع في النهاية. يُعاد بناء التنسيق انطلاقًا من المستند: وفيٌّ في الرسائل والتقارير والجداول، وأقل دقة في التصاميم المعقّدة.',
    warningsHeading: 'ما لم يُنقل كما هو',
    failuresHeading: (n) => `ملفات لم تُحوَّل: ${n}`,
    successLabel: (n) => `ملفات PDF الجاهزة: ${n}`,
    downloadOne: 'تنزيل',
    bookmarksLabel: 'إشارات مرجعية بحسب العناوين',
    bookmarksHint: 'تصبح عناوين المستند جدول المحتويات القابل للنقر في ملف PDF.',
    errorLegacy:
      'صيغة قديمة من Word/Excel/PowerPoint (.doc أو .xls أو .ppt): افتح الملف في LibreOffice، واحفظه بصيغة .odt أو .ods أو .odp، ثم أعد المحاولة.',
    errorUnreadable:
      'ملف غير مقروء: ربما يكون تالفًا، أو محميًا بكلمة مرور، أو أن امتداده لا يطابق محتواه.',
    errorUnknown: 'تعذّر تحويل هذا الملف.',
    errorNone: 'تعذّر تحويل أي ملف.',
  },
  th: {
    dropLabelInitial: 'วางไฟล์ LibreOffice หรือ OpenOffice ของคุณที่นี่',
    dropLabelMore: 'เพิ่มไฟล์อีก',
    dropHint: '.odt, .ods, .odp (และแม่แบบของไฟล์เหล่านี้) — หลายไฟล์พร้อมกัน',
    removeAll: 'นำออกทั้งหมด',
    remove: 'นำออก',
    fileCount: (n, taille) => `${n} ไฟล์ — ${taille}`,
    convert: (n) => `แปลงเป็น PDF (${n} ไฟล์)`,
    busy: (index, total, nom) => `กำลังแปลง ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF มีข้อความจริงที่เลือกและค้นหาได้ ส่วนหัวและส่วนท้ายของหน้า รวมถึงเลขหน้า ถูกนำมาด้วย เชิงอรรถถูกรวมไว้ท้ายเอกสาร เลย์เอาต์ถูกสร้างขึ้นใหม่จากเอกสาร ตรงต้นฉบับสำหรับจดหมาย รายงาน หรือตาราง แต่คลาดเคลื่อนมากขึ้นสำหรับแบบที่ซับซ้อน',
    warningsHeading: 'สิ่งที่ไม่ถูกนำมาตามเดิม',
    failuresHeading: (n) => `ไม่ได้แปลง ${n} ไฟล์`,
    successLabel: (n) => `PDF พร้อมแล้ว ${n} ไฟล์`,
    downloadOne: 'ดาวน์โหลด',
    bookmarksLabel: 'บุ๊กมาร์กตามหัวเรื่อง',
    bookmarksHint: 'หัวเรื่องของเอกสารกลายเป็นสารบัญที่คลิกได้ของ PDF',
    errorLegacy:
      'รูปแบบเก่าของ Word/Excel/PowerPoint (.doc, .xls, .ppt) โปรดเปิดไฟล์ใน LibreOffice บันทึกเป็น .odt, .ods หรือ .odp แล้วลองอีกครั้ง',
    errorUnreadable:
      'อ่านไฟล์ไม่ได้ ไฟล์อาจเสียหาย ป้องกันด้วยรหัสผ่าน หรือนามสกุลไม่ตรงกับเนื้อหา',
    errorUnknown: 'แปลงไฟล์นี้ไม่ได้',
    errorNone: 'ไม่มีไฟล์ใดที่แปลงได้',
  },
  ja: {
    dropLabelInitial: 'ここにLibreOfficeまたはOpenOfficeのファイルをドロップ',
    dropLabelMore: 'ファイルを追加',
    dropHint: '.odt、.ods、.odp（およびそれらのテンプレート）— 複数ファイルを一度に',
    removeAll: 'すべて削除',
    remove: '削除',
    fileCount: (n, taille) => `${n}個のファイル — ${taille}`,
    convert: (n) => `PDFに変換（${n}個のファイル）`,
    busy: (index, total, nom) => `${nom}を変換しています（${index}/${total}）…`,
    disclaimer:
      'PDFには、選択でき、検索できる本物のテキストが含まれます。ヘッダーとフッター（ページ番号を含む）は保持されます。脚注は末尾にまとめられます。レイアウトはドキュメントから再構成されます。手紙、報告書、表計算なら忠実ですが、凝ったレイアウトでは近似になります。',
    warningsHeading: 'そのまま保持されなかった内容',
    failuresHeading: (n) => `変換できなかったファイル：${n}個`,
    successLabel: (n) => `完成したPDF：${n}件`,
    downloadOne: 'ダウンロード',
    bookmarksLabel: '見出しからしおりを作成',
    bookmarksHint: 'ドキュメントの見出しが、PDFのクリックできる目次になります。',
    errorLegacy:
      'Word、Excel、PowerPointの旧形式（.doc、.xls、.ppt）です。LibreOfficeでファイルを開き、.odt、.ods、.odpで保存してから、もう一度お試しください。',
    errorUnreadable:
      '読み取れないファイルです。破損している、パスワードで保護されている、または拡張子が内容と一致していない可能性があります。',
    errorUnknown: 'このファイルを変換できませんでした。',
    errorNone: '変換できたファイルはありませんでした。',
  },
  uk: {
    dropLabelInitial: 'Перетягніть сюди Ваші файли LibreOffice чи OpenOffice',
    dropLabelMore: 'Додати ще файли',
    dropHint: '.odt, .ods, .odp (та їхні шаблони): кілька файлів одразу',
    removeAll: 'Видалити все',
    remove: 'Видалити',
    fileCount: (n, taille) => `${n} ${formaUk(n, 'файл', 'файли', 'файлів')} — ${taille}`,
    convert: (n) => `Конвертувати в PDF (${n} ${formaUk(n, 'файл', 'файли', 'файлів')})`,
    busy: (index, total, nom) => `Конвертація ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF містить справжній текст, придатний для виділення й пошуку. Колонтитули з номерами сторінок зберігаються; виноски збираються в кінці. Верстка відтворюється з документа: вірна для листа, звіту чи таблиці, наближеніша для складної верстки.',
    warningsHeading: 'Що не збереглося в тому вигляді, як є',
    failuresHeading: (n) => `Не конвертовано файлів: ${n}`,
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Завантажити',
    bookmarksLabel: 'Закладки із заголовків',
    bookmarksHint: 'Заголовки документа стають клікабельним змістом PDF.',
    errorLegacy:
      'Старий формат Word/Excel/PowerPoint (.doc, .xls, .ppt): відкрийте файл у LibreOffice, збережіть його як .odt, .ods або .odp і спробуйте ще раз.',
    errorUnreadable:
      'Нечитабельний файл: він може бути пошкоджений, захищений паролем, або розширення не відповідає вмісту.',
    errorUnknown: 'Не вдалося конвертувати цей файл.',
    errorNone: 'Жоден файл не вдалося конвертувати.',
  },
  ko: {
    dropLabelInitial: 'LibreOffice 또는 OpenOffice 파일을 여기에 놓으세요',
    dropLabelMore: '파일 더 추가',
    dropHint: '.odt, .ods, .odp(및 해당 서식 파일) — 여러 파일을 한 번에',
    removeAll: '모두 제거',
    remove: '제거',
    fileCount: (n, taille) => `파일 ${n}개 — ${taille}`,
    convert: (n) => `PDF로 변환(파일 ${n}개)`,
    busy: (index, total, nom) => `${nom} 변환 중(${index}/${total})…`,
    disclaimer:
      'PDF에는 선택하고 검색할 수 있는 실제 텍스트가 들어 있습니다. 머리글과 바닥글은 페이지 번호와 함께 유지되며, 각주는 문서 끝에 모아집니다. 레이아웃은 문서에서 다시 구성됩니다: 편지, 보고서, 스프레드시트는 충실하게, 정교한 편집 디자인은 근사하게 재현됩니다.',
    warningsHeading: '그대로 유지되지 않은 것',
    failuresHeading: (n) => `변환되지 않은 파일 ${n}개`,
    successLabel: (n) => `완성된 PDF ${n}개`,
    downloadOne: '내려받기',
    bookmarksLabel: '제목에서 책갈피 만들기',
    bookmarksHint: '문서의 제목이 PDF의 클릭 가능한 목차가 됩니다.',
    errorLegacy:
      '구형 Word/Excel/PowerPoint 형식(.doc, .xls, .ppt)입니다. LibreOffice에서 파일을 열어 .odt, .ods 또는 .odp로 저장한 다음 다시 시도해 주세요.',
    errorUnreadable:
      '읽을 수 없는 파일입니다. 손상되었거나, 비밀번호로 보호되어 있거나, 확장자가 내용과 맞지 않을 수 있습니다.',
    errorUnknown: '이 파일을 변환할 수 없습니다.',
    errorNone: '변환할 수 있는 파일이 없습니다.',
  },
  ru: {
    dropLabelInitial: 'Перетащите сюда ваши файлы LibreOffice или OpenOffice',
    dropLabelMore: 'Добавить ещё файлы',
    dropHint: '.odt, .ods, .odp (и их шаблоны) — сразу несколько файлов',
    removeAll: 'Убрать все',
    remove: 'Убрать',
    fileCount: (n, taille) => `${n} ${formaRu(n, 'файл', 'файла', 'файлов')} — ${taille}`,
    convert: (n) => `Преобразовать в PDF (${n} ${formaRu(n, 'файл', 'файла', 'файлов')})`,
    busy: (index, total, nom) => `Преобразование ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF содержит настоящий текст, который можно выделять и искать. Верхние и нижние колонтитулы, включая номера страниц, переносятся; сноски собираются в конце. Вёрстка воссоздаётся по документу: точно для письма, отчёта или таблицы, приблизительно для сложного макета.',
    warningsHeading: 'Что не было перенесено в точности',
    failuresHeading: (n) => `Не преобразовано файлов: ${n}`,
    successLabel: (n) => `Готово PDF: ${n}`,
    downloadOne: 'Скачать',
    bookmarksLabel: 'Закладки по заголовкам',
    bookmarksHint: 'Заголовки документа становятся кликабельным оглавлением PDF.',
    errorLegacy:
      'Старый формат Word/Excel/PowerPoint (.doc, .xls, .ppt): откройте файл в LibreOffice, сохраните его как .odt, .ods или .odp и повторите попытку.',
    errorUnreadable:
      'Файл нечитаем: возможно, он повреждён, защищён паролем или его расширение не соответствует содержимому.',
    errorUnknown: 'Не удалось преобразовать этот файл.',
    errorNone: 'Ни один файл не удалось преобразовать.',
  },
  zh: {
    dropLabelInitial: '请把您的 LibreOffice 或 OpenOffice 文件放到这里',
    dropLabelMore: '添加更多文件',
    dropHint: '.odt、.ods、.odp（及其模板）——可一次放入多个文件',
    removeAll: '全部移除',
    remove: '移除',
    fileCount: (n, taille) => `${n} 个文件——${taille}`,
    convert: (n) => `转换为 PDF（${n} 个文件）`,
    busy: (index, total, nom) => `正在转换 ${nom}（${index}/${total}）…`,
    disclaimer:
      'PDF 包含真实的文字，可以选中，也可以搜索。页眉和页脚（包括页码）会保留；脚注会集中放在末尾。版式是根据文档重新构建的：信函、报告或表格还原得很忠实，而精心设计的版面则相对近似。',
    warningsHeading: '没有原样保留的内容',
    failuresHeading: (n) => `${n} 个文件未能转换`,
    successLabel: (n) => `${n} 个 PDF 已就绪`,
    downloadOne: '下载',
    bookmarksLabel: '根据标题生成书签',
    bookmarksHint: '文档中的标题会变成 PDF 中可点击的目录。',
    errorLegacy:
      '旧版 Word/Excel/PowerPoint 格式（.doc、.xls、.ppt）：请在 LibreOffice 中打开该文件，另存为 .odt、.ods 或 .odp，然后重试。',
    errorUnreadable:
      '文件无法读取：它可能已损坏、受密码保护，或者扩展名与其内容不符。',
    errorUnknown: '无法转换此文件。',
    errorNone: '没有任何文件被成功转换。',
  },
  pl: {
    dropLabelInitial: 'Upuść tutaj swoje pliki LibreOffice lub OpenOffice',
    dropLabelMore: 'Dodaj więcej plików',
    dropHint: '.odt, .ods, .odp (oraz ich szablony) — kilka plików naraz',
    removeAll: 'Usuń wszystko',
    remove: 'Usuń',
    fileCount: (n, taille) => `${n} ${n === 1 ? 'plik' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki' : 'plików'} — ${taille}`,
    convert: (n) => `Przekonwertuj na PDF (${n} ${n === 1 ? 'plik' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki' : 'plików'})`,
    busy: (index, total, nom) => `Konwertowanie ${nom} (${index}/${total})…`,
    disclaimer:
      'Plik PDF zawiera prawdziwy tekst, zaznaczalny i przeszukiwalny. Nagłówki i stopki, wraz z numerami stron, są zachowane; przypisy dolne są zebrane na końcu. Układ jest odtwarzany na podstawie dokumentu: wierny dla listu, raportu lub arkusza, bardziej przybliżony dla rozbudowanego składu.',
    warningsHeading: 'Co nie zostało zachowane w niezmienionej postaci',
    failuresHeading: (n) => `${n} ${n === 1 ? 'plik nieskonwertowany' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki nieskonwertowane' : 'plików nieskonwertowanych'}`,
    successLabel: (n) => `${n} ${n === 1 ? 'plik PDF gotowy' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'pliki PDF gotowe' : 'plików PDF gotowych'}`,
    downloadOne: 'Pobierz',
    bookmarksLabel: 'Zakładki na podstawie nagłówków',
    bookmarksHint: 'Nagłówki dokumentu stają się klikalnym spisem treści pliku PDF.',
    errorLegacy:
      'Stary format Word/Excel/PowerPoint (.doc, .xls, .ppt): otwórz plik w LibreOffice, zapisz go jako .odt, .ods lub .odp i spróbuj ponownie.',
    errorUnreadable:
      'Plik nieczytelny: może być uszkodzony, zabezpieczony hasłem, albo rozszerzenie nie odpowiada zawartości.',
    errorUnknown: 'Nie udało się przekonwertować tego pliku.',
    errorNone: 'Żaden plik nie mógł zostać przekonwertowany.',
  },
  tr: {
    dropLabelInitial: 'LibreOffice veya OpenOffice dosyalarınızı buraya bırakın',
    dropLabelMore: 'Daha fazla dosya ekle',
    dropHint: '.odt, .ods, .odp (ve şablonları) — tek seferde birden çok dosya',
    removeAll: 'Tümünü kaldır',
    remove: 'Kaldır',
    fileCount: (n, taille) => `${n} dosya — ${taille}`,
    convert: (n) => `PDF’e dönüştür (${n} dosya)`,
    busy: (index, total, nom) => `${nom} dönüştürülüyor (${index}/${total})…`,
    disclaimer:
      'PDF, gerçek, seçilebilir ve aranabilir metin içerir. Sayfa numaralarıyla birlikte üst ve alt bilgiler korunur; dipnotlar sonunda toplanır. Düzen belgeden yeniden oluşturulur: bir mektup, rapor veya elektronik tablo için sadık, ayrıntılı bir sayfa düzeni için daha yaklaşık.',
    warningsHeading: 'Olduğu gibi korunmayanlar',
    failuresHeading: (n) => `${n} dosya dönüştürülemedi`,
    successLabel: (n) => `${n} PDF hazır`,
    downloadOne: 'İndir',
    bookmarksLabel: 'Başlıklardan yer imleri',
    bookmarksHint: 'Belgenin başlıkları, PDF’in tıklanabilir içindekiler dizinine dönüşür.',
    errorLegacy:
      'Eski Word/Excel/PowerPoint biçimi (.doc, .xls, .ppt): dosyayı LibreOffice’te açın, .odt, .ods veya .odp olarak kaydedin ve tekrar deneyin.',
    errorUnreadable:
      'Okunamayan dosya: bozuk olabilir, parola korumalı olabilir veya uzantısı içeriğiyle uyuşmuyor olabilir.',
    errorUnknown: 'Bu dosya dönüştürülemedi.',
    errorNone: 'Hiçbir dosya dönüştürülemedi.',
  },
  id: {
    dropLabelInitial: 'Letakkan berkas LibreOffice atau OpenOffice Anda di sini',
    dropLabelMore: 'Tambahkan berkas lain',
    dropHint: '.odt, .ods, .odp (dan templatnya) — beberapa berkas sekaligus',
    removeAll: 'Hapus semua',
    remove: 'Hapus',
    fileCount: (n, taille) => `${n} berkas — ${taille}`,
    convert: (n) => `Konversi ke PDF (${n} berkas)`,
    busy: (index, total, nom) => `Mengonversi ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF berisi teks asli, yang dapat dipilih dan dicari. Header dan footer, termasuk nomor halaman, dipertahankan; catatan kaki dikumpulkan di akhir. Tata letak dibangun ulang dari dokumen: akurat untuk surat, laporan, atau spreadsheet, kurang presisi untuk desain yang rumit.',
    warningsHeading: 'Yang tidak dipertahankan apa adanya',
    failuresHeading: (n) => `${n} berkas tidak dikonversi`,
    successLabel: (n) => `${n} PDF siap`,
    downloadOne: 'Unduh',
    bookmarksLabel: 'Markah dari judul',
    bookmarksHint: 'Judul dokumen menjadi daftar isi PDF yang dapat diklik.',
    errorLegacy:
      'Format lama Word/Excel/PowerPoint (.doc, .xls, .ppt): buka berkas di LibreOffice, simpan sebagai .odt, .ods, atau .odp, lalu coba lagi.',
    errorUnreadable:
      'Berkas tidak dapat dibaca: mungkin rusak, dilindungi kata sandi, atau ekstensinya tidak sesuai dengan isinya.',
    errorUnknown: 'Berkas ini tidak dapat dikonversi.',
    errorNone: 'Tidak ada berkas yang berhasil dikonversi.',
  },
  nl: {
    dropLabelInitial: 'Sleep hier uw LibreOffice- of OpenOffice-bestanden',
    dropLabelMore: 'Meer bestanden toevoegen',
    dropHint: '.odt, .ods, .odp (en hun sjablonen) — meerdere bestanden tegelijk',
    removeAll: 'Alles verwijderen',
    remove: 'Verwijderen',
    fileCount: (n, taille) => `${n} bestand${n !== 1 ? 'en' : ''} — ${taille}`,
    convert: (n) => `Omzetten naar PDF (${n} bestand${n !== 1 ? 'en' : ''})`,
    busy: (index, total, nom) => `${nom} wordt omgezet (${index}/${total})…`,
    disclaimer:
      'De PDF bevat echte tekst, selecteerbaar en doorzoekbaar. Kop- en voetteksten, inclusief paginanummers, worden overgenomen; voetnoten worden aan het einde verzameld. De opmaak wordt uit het document opnieuw opgebouwd: getrouw voor een brief, een rapport of een rekenblad, minder precies bij een uitgewerkte vormgeving.',
    warningsHeading: 'Wat niet ongewijzigd is overgenomen',
    failuresHeading: (n) => `${n} bestand${n !== 1 ? 'en' : ''} niet omgezet`,
    successLabel: (n) => `${n} PDF${n !== 1 ? '’s' : ''} klaar`,
    downloadOne: 'Downloaden',
    bookmarksLabel: 'Bladwijzers op basis van de titels',
    bookmarksHint: 'De titels van het document worden de klikbare inhoudsopgave van de PDF.',
    errorLegacy:
      'Oud Word-/Excel-/PowerPoint-formaat (.doc, .xls, .ppt): open het bestand in LibreOffice, sla het op als .odt, .ods of .odp, en probeer het opnieuw.',
    errorUnreadable:
      'Onleesbaar bestand: het is mogelijk beschadigd, beveiligd met een wachtwoord, of de extensie komt niet overeen met de inhoud.',
    errorUnknown: 'Dit bestand kan niet worden omgezet.',
    errorNone: 'Geen enkel bestand kon worden omgezet.',
  },
  vi: {
    dropLabelInitial: 'Thả tệp LibreOffice hoặc OpenOffice của bạn vào đây',
    dropLabelMore: 'Thêm tệp khác',
    dropHint: '.odt, .ods, .odp (và các mẫu của chúng) — nhiều tệp cùng lúc',
    removeAll: 'Xóa tất cả',
    remove: 'Xóa',
    fileCount: (n, taille) => `${n} tệp — ${taille}`,
    convert: (n) => `Chuyển đổi sang PDF (${n} tệp)`,
    busy: (index, total, nom) => `Đang chuyển đổi ${nom} (${index}/${total})…`,
    disclaimer:
      'PDF chứa văn bản thật, có thể chọn và tìm kiếm. Đầu trang và chân trang, kể cả số trang, được giữ lại; chú thích cuối trang được gộp về phần cuối. Bố cục được dựng lại từ tài liệu gốc: trung thực với thư từ, báo cáo hay bảng biểu, nhưng gần đúng hơn với một bản thiết kế phức tạp.',
    warningsHeading: 'Những gì không được giữ nguyên',
    failuresHeading: (n) => `${n} tệp không chuyển đổi được`,
    successLabel: (n) => `${n} PDF đã sẵn sàng`,
    downloadOne: 'Tải xuống',
    bookmarksLabel: 'Dấu trang theo tiêu đề',
    bookmarksHint: 'Các tiêu đề trong tài liệu trở thành mục lục có thể nhấp trong PDF.',
    errorLegacy:
      'Định dạng Word/Excel/PowerPoint cũ (.doc, .xls, .ppt): hãy mở tệp trong LibreOffice, lưu lại dưới dạng .odt, .ods hoặc .odp, rồi thử lại.',
    errorUnreadable:
      'Tệp không đọc được: có thể bị hỏng, được bảo vệ bằng mật khẩu, hoặc phần mở rộng không khớp với nội dung.',
    errorUnknown: 'Không thể chuyển đổi tệp này.',
    errorNone: 'Không có tệp nào được chuyển đổi.',
  },
}

export default function OdtToPdf() {
  const lang = langFromPath(useLocation().pathname)
  return <ConversionDocuments tool={tool} t={COPY[lang]} accept={ACCEPT} nomArchive="vellumpdf-odt-pdf.zip" />
}
