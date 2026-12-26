/**
 * Convertit un PDF en PDF/A-2B, au choix en deux modes — voir src/lib/pdfa.ts
 * pour le détail technique et scripts/validate-pdfa.mjs pour la preuve de
 * conformité (veraPDF) du mode « conforme ».
 */
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Archive, TriangleAlert } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  downloadBlob,
  formatBytes,
  loadPdf,
  rasterisePdfForPdfA,
  readFileBytes,
} from '../../lib/pdf'
import { buildConformePdfA, convertToPdfA, type PdfaReport } from '../../lib/pdfa'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, SegmentedControl } from '../../components/tool-ui'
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

const tool = getTool('pdf-a')!

type Mode = 'conforme' | 'fidele'

interface Copy {
  dropLabel: string
  dropHint: string
  fileInfo: (pageCount: number, size: string) => string
  modeField: string
  modeOptions: { value: Mode; label: string }[]
  conformeNotice: string
  fideleNotice: string
  convertButton: string
  busyPreparing: string
  busyRasterising: (page: number, total: number) => string
  busyBuilding: string
  fontsWarningTitle: string
  fontsWarningBody: (names: string[]) => string
  errorEncrypted: string
  errorReadFailed: string
  errorConvertFailed: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'Le document à préparer pour l’archivage long terme',
    fileInfo: (pageCount, size) => `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size}`,
    modeField: 'Mode de conversion',
    modeOptions: [
      { value: 'conforme', label: 'Conforme (recommandé)' },
      { value: 'fidele', label: 'Fidèle' },
    ],
    conformeNotice:
      'PDF/A-2B conforme à la norme ISO 19005-2, validé avec veraPDF : les pages deviennent des images, le texte n’est plus sélectionnable, le fichier est plus lourd. Le choix recommandé pour l’archivage.',
    fideleNotice:
      'Conversion « au mieux », texte et police d’origine préservés : teinte de sortie sRGB déclarée, métadonnées PDF/A-2B ajoutées, polices vérifiées. La conformité ISO 19005 n’est pas garantie — elle dépend du document d’origine (voir le détail plus bas).',
    convertButton: 'Convertir en PDF/A',
    busyPreparing: 'Préparation…',
    busyRasterising: (page, total) => `Rastérisation de la page ${page} sur ${total}…`,
    busyBuilding: 'Assemblage du PDF/A…',
    fontsWarningTitle: 'Polices non embarquées',
    fontsWarningBody: (names) =>
      `Le PDF/A exige que toutes les polices soient embarquées dans le fichier. Celles-ci ne le sont pas et resteront un point de non-conformité : ${names.join(', ')}.`,
    errorEncrypted: 'Ce fichier est protégé par mot de passe. Déverrouillez-le d’abord, puis revenez ici.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorConvertFailed: 'Impossible de convertir ce document.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropHint: 'Das für die Langzeitarchivierung vorzubereitende Dokument',
    fileInfo: (pageCount, size) => `${pageCount} Seite${pageCount > 1 ? 'n' : ''} · ${size}`,
    modeField: 'Umwandlungsmodus',
    modeOptions: [
      { value: 'conforme', label: 'Konform (empfohlen)' },
      { value: 'fidele', label: 'Originalgetreu' },
    ],
    conformeNotice:
      'PDF/A-2B konform zur Norm ISO 19005-2, mit veraPDF geprüft: Die Seiten werden zu Bildern, der Text ist nicht mehr auswählbar, die Datei wird grösser. Die empfohlene Wahl für die Archivierung.',
    fideleNotice:
      'Umwandlung „nach bestem Wissen“, Text und Original-Schriftart bleiben erhalten: sRGB-Ausgabefarbraum deklariert, PDF/A-2B-Metadaten hinzugefügt, Schriften geprüft. Die ISO-19005-Konformität ist nicht garantiert — sie hängt vom Ausgangsdokument ab (Details weiter unten).',
    convertButton: 'In PDF/A umwandeln',
    busyPreparing: 'Wird vorbereitet…',
    busyRasterising: (page, total) => `Seite ${page} von ${total} wird rasterisiert…`,
    busyBuilding: 'PDF/A wird zusammengesetzt…',
    fontsWarningTitle: 'Nicht eingebettete Schriften',
    fontsWarningBody: (names) =>
      `PDF/A verlangt, dass alle Schriften in die Datei eingebettet sind. Diese sind es nicht und bleiben ein Nichtkonformitätspunkt: ${names.join(', ')}.`,
    errorEncrypted: 'Diese Datei ist passwortgeschützt. Entsperren Sie sie zuerst und kommen Sie dann hierher zurück.',
    errorReadFailed: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorConvertFailed: 'Dieses Dokument kann nicht umgewandelt werden.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropHint: 'Il documento da preparare per l’archiviazione a lungo termine',
    fileInfo: (pageCount, size) => `${pageCount} ${pageCount > 1 ? 'pagine' : 'pagina'} · ${size}`,
    modeField: 'Modalità di conversione',
    modeOptions: [
      { value: 'conforme', label: 'Conforme (consigliata)' },
      { value: 'fidele', label: 'Fedele' },
    ],
    conformeNotice:
      'PDF/A-2B conforme alla norma ISO 19005-2, convalidato con veraPDF: le pagine diventano immagini, il testo non è più selezionabile, il file è più pesante. La scelta consigliata per l’archiviazione.',
    fideleNotice:
      'Conversione «al meglio», testo e carattere originali preservati: intento di output sRGB dichiarato, metadati PDF/A-2B aggiunti, caratteri verificati. La conformità ISO 19005 non è garantita — dipende dal documento di origine (dettagli più sotto).',
    convertButton: 'Converti in PDF/A',
    busyPreparing: 'Preparazione…',
    busyRasterising: (page, total) => `Rasterizzazione della pagina ${page} di ${total}…`,
    busyBuilding: 'Assemblaggio del PDF/A…',
    fontsWarningTitle: 'Caratteri non incorporati',
    fontsWarningBody: (names) =>
      `Il PDF/A richiede che tutti i caratteri siano incorporati nel file. Questi non lo sono e restano un punto di non conformità: ${names.join(', ')}.`,
    errorEncrypted: 'Questo file è protetto da password. Lo sblocchi prima, poi ritorni qui.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorConvertFailed: 'Impossibile convertire questo documento.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'The document to prepare for long-term archiving',
    fileInfo: (pageCount, size) => `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size}`,
    modeField: 'Conversion mode',
    modeOptions: [
      { value: 'conforme', label: 'Conforming (recommended)' },
      { value: 'fidele', label: 'Faithful' },
    ],
    conformeNotice:
      'PDF/A-2B conforming to ISO 19005-2, validated with veraPDF: pages become images, text is no longer selectable, and the file is heavier. The recommended choice for archiving.',
    fideleNotice:
      'Best-effort conversion, original text and font preserved: sRGB output intent declared, PDF/A-2B metadata added, fonts checked. ISO 19005 conformance is not guaranteed — it depends on the source document (details below).',
    convertButton: 'Convert to PDF/A',
    busyPreparing: 'Preparing…',
    busyRasterising: (page, total) => `Rasterising page ${page} of ${total}…`,
    busyBuilding: 'Assembling the PDF/A…',
    fontsWarningTitle: 'Fonts not embedded',
    fontsWarningBody: (names) =>
      `PDF/A requires every font to be embedded in the file. These are not, and remain a non-conformance point: ${names.join(', ')}.`,
    errorEncrypted: 'This file is password-protected. Unlock it first, then come back here.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorConvertFailed: 'This document cannot be converted.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropHint: 'El documento a preparar para el archivo a largo plazo',
    fileInfo: (pageCount, size) => `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size}`,
    modeField: 'Modo de conversión',
    modeOptions: [
      { value: 'conforme', label: 'Conforme (recomendado)' },
      { value: 'fidele', label: 'Fiel' },
    ],
    conformeNotice:
      'PDF/A-2B conforme a la norma ISO 19005-2, validado con veraPDF: las páginas se convierten en imágenes, el texto ya no es seleccionable y el archivo pesa más. La opción recomendada para archivar.',
    fideleNotice:
      'Conversión «lo más fiel posible», texto y fuente originales conservados: intención de salida sRGB declarada, metadatos PDF/A-2B añadidos, fuentes verificadas. La conformidad con la ISO 19005 no está garantizada — depende del documento de origen (detalle más abajo).',
    convertButton: 'Convertir a PDF/A',
    busyPreparing: 'Preparando…',
    busyRasterising: (page, total) => `Rasterizando la página ${page} de ${total}…`,
    busyBuilding: 'Ensamblando el PDF/A…',
    fontsWarningTitle: 'Fuentes no incrustadas',
    fontsWarningBody: (names) =>
      `El PDF/A exige que todas las fuentes estén incrustadas en el archivo. Estas no lo están y seguirán siendo un punto de no conformidad: ${names.join(', ')}.`,
    errorEncrypted: 'Este archivo está protegido con contraseña. Desbloquéelo primero y vuelva aquí.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trata de un archivo válido.',
    errorConvertFailed: 'No se puede convertir este documento.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropHint: 'O documento a preparar para o arquivamento de longo prazo',
    fileInfo: (pageCount, size) => `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size}`,
    modeField: 'Modo de conversão',
    modeOptions: [
      { value: 'conforme', label: 'Conforme (recomendado)' },
      { value: 'fidele', label: 'Fiel' },
    ],
    conformeNotice:
      'PDF/A-2B conforme à norma ISO 19005-2, validado com o veraPDF: as páginas são convertidas em imagens, o texto deixa de ser selecionável e o arquivo fica mais pesado. A opção recomendada para arquivar.',
    fideleNotice:
      'Conversão «o mais fiel possível», com texto e fontes originais mantidos: intenção de saída sRGB declarada, metadados PDF/A-2B adicionados, fontes verificadas. A conformidade com a ISO 19005 não é garantida — depende do documento de origem (detalhe abaixo).',
    convertButton: 'Converter para PDF/A',
    busyPreparing: 'Preparando…',
    busyRasterising: (page, total) => `Rasterizando a página ${page} de ${total}…`,
    busyBuilding: 'Montando o PDF/A…',
    fontsWarningTitle: 'Fontes não incorporadas',
    fontsWarningBody: (names) =>
      `O PDF/A exige que todas as fontes estejam incorporadas no arquivo. Estas não estão e continuarão sendo um ponto de não conformidade: ${names.join(', ')}.`,
    errorEncrypted: 'Este arquivo está protegido por senha. Desbloqueie-o primeiro e volte aqui.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorConvertFailed: 'Não foi possível converter este documento.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'दीर्घकालिक संग्रह के लिए तैयार किया जाने वाला दस्तावेज़',
    fileInfo: (pageCount, size) => `${pageCount} पृष्ठ · ${size}`,
    modeField: 'रूपांतरण का तरीका',
    modeOptions: [
      { value: 'conforme', label: 'अनुरूप (अनुशंसित)' },
      { value: 'fidele', label: 'मूल-जैसा' },
    ],
    conformeNotice:
      'ISO 19005-2 मानक के अनुरूप PDF/A-2B, veraPDF से सत्यापित: पृष्ठ इमेज बन जाते हैं, टेक्स्ट चुना नहीं जा सकता, फ़ाइल ज़्यादा भारी होती है। संग्रह के लिए यही अनुशंसित विकल्प है।',
    fideleNotice:
      '“यथासंभव” रूपांतरण, मूल टेक्स्ट और फ़ॉन्ट सुरक्षित: आउटपुट का sRGB रंग-प्रोफ़ाइल घोषित, PDF/A-2B मेटाडेटा जोड़ा गया, फ़ॉन्ट जाँचे गए। ISO 19005 के अनुरूप होने की गारंटी नहीं है — यह मूल दस्तावेज़ पर निर्भर करता है (नीचे ब्यौरा देखें)।',
    convertButton: 'PDF/A में बदलें',
    busyPreparing: 'तैयारी हो रही है…',
    busyRasterising: (page, total) => `पृष्ठ ${page} / ${total} का रास्टराइज़ेशन हो रहा है…`,
    busyBuilding: 'PDF/A जोड़ा जा रहा है…',
    fontsWarningTitle: 'फ़ॉन्ट एम्बेड नहीं किए गए',
    fontsWarningBody: (names) =>
      `PDF/A के लिए ज़रूरी है कि सभी फ़ॉन्ट फ़ाइल में एम्बेड हों। ये एम्बेड नहीं हैं और अनुरूपता की कमी बने रहेंगे: ${names.join(', ')}।`,
    errorEncrypted: 'यह फ़ाइल पासवर्ड से सुरक्षित है। पहले इसे अनलॉक करें, फिर यहाँ लौटें।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorConvertFailed: 'इस दस्तावेज़ को बदला नहीं जा सका।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'المستند المراد تجهيزه للأرشفة طويلة الأمد',
    fileInfo: (pageCount, size) => `${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} · ${size}`,
    modeField: 'وضع التحويل',
    modeOptions: [
      { value: 'conforme', label: 'مطابق (موصى به)' },
      { value: 'fidele', label: 'وفيّ' },
    ],
    conformeNotice:
      'PDF/A-2B مطابق للمعيار ISO 19005-2، ومتحقَّق منه بأداة veraPDF: تتحول الصفحات إلى صور، ولا يبقى النص قابلًا للتحديد، ويصبح الملف أثقل. وهو الخيار الموصى به للأرشفة.',
    fideleNotice:
      'تحويل «بأقصى جهد»، مع الحفاظ على النص والخط الأصليين: تُعلَن درجة لون الإخراج sRGB، وتُضاف بيانات وصفية PDF/A-2B، وتُفحص الخطوط. لا تُضمن المطابقة لمعيار ISO 19005 — فهي تعتمد على المستند الأصلي (انظر التفاصيل أدناه).',
    convertButton: 'التحويل إلى PDF/A',
    busyPreparing: 'جارٍ التحضير…',
    busyRasterising: (page, total) => `جارٍ تحويل الصفحة ${page} من ${total} إلى صورة نقطية…`,
    busyBuilding: 'جارٍ تجميع ملف PDF/A…',
    fontsWarningTitle: 'خطوط غير مضمّنة',
    fontsWarningBody: (names) =>
      `يشترط PDF/A تضمين جميع الخطوط في الملف. وهذه الخطوط غير مضمّنة وستبقى نقطة عدم مطابقة: ${names.join('، ')}.`,
    errorEncrypted: 'هذا الملف محمي بكلمة مرور. أزل الحماية أولًا ثم عُد إلى هنا.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorConvertFailed: 'تعذّر تحويل هذا المستند.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'เอกสารที่ต้องการเตรียมสำหรับการเก็บถาวรระยะยาว',
    fileInfo: (pageCount, size) => `${pageCount} หน้า · ${size}`,
    modeField: 'โหมดการแปลง',
    modeOptions: [
      { value: 'conforme', label: 'สอดคล้องตามมาตรฐาน (แนะนำ)' },
      { value: 'fidele', label: 'คงต้นฉบับ' },
    ],
    conformeNotice:
      'PDF/A-2B สอดคล้องกับมาตรฐาน ISO 19005-2 ตรวจสอบด้วย veraPDF หน้าจะกลายเป็นรูปภาพ ข้อความเลือกไม่ได้อีก และไฟล์มีขนาดใหญ่ขึ้น เป็นตัวเลือกที่แนะนำสำหรับการเก็บถาวร',
    fideleNotice:
      'การแปลงแบบ “ทำเต็มที่” รักษาข้อความและแบบอักษรเดิมไว้ มีการประกาศโปรไฟล์สี sRGB ของเอาต์พุต เพิ่มเมทาดาทา PDF/A-2B และตรวจสอบแบบอักษร ไม่รับประกันความสอดคล้องกับ ISO 19005 ซึ่งขึ้นอยู่กับเอกสารต้นฉบับ (ดูรายละเอียดด้านล่าง)',
    convertButton: 'แปลงเป็น PDF/A',
    busyPreparing: 'กำลังเตรียม…',
    busyRasterising: (page, total) => `กำลังแรสเตอร์ไรซ์หน้า ${page} จาก ${total}…`,
    busyBuilding: 'กำลังประกอบ PDF/A…',
    fontsWarningTitle: 'แบบอักษรที่ไม่ได้ฝัง',
    fontsWarningBody: (names) =>
      `PDF/A กำหนดให้ฝังแบบอักษรทั้งหมดไว้ในไฟล์ แบบอักษรเหล่านี้ไม่ได้ฝังไว้และจะยังเป็นจุดที่ไม่สอดคล้อง: ${names.join(', ')}`,
    errorEncrypted: 'ไฟล์นี้ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อน แล้วกลับมาที่นี่',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorConvertFailed: 'แปลงเอกสารนี้ไม่ได้',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropHint: '長期保存向けに準備するドキュメント',
    fileInfo: (pageCount, size) => `${pageCount}ページ · ${size}`,
    modeField: '変換モード',
    modeOptions: [
      { value: 'conforme', label: '準拠（おすすめ）' },
      { value: 'fidele', label: '忠実' },
    ],
    conformeNotice:
      'ISO 19005-2に準拠したPDF/A-2Bで、veraPDFで検証済みです。ページは画像に変換され、テキストは選択できなくなり、ファイルは重くなります。保存向けにおすすめの選択肢です。',
    fideleNotice:
      '「できるだけ忠実に」変換します。元のテキストとフォントは保持され、sRGBの出力インテントを宣言し、PDF/A-2Bのメタデータを追加し、フォントを検証します。ISO 19005への準拠は保証されません。元のドキュメントによって変わります（詳細は下記）。',
    convertButton: 'PDF/Aに変換',
    busyPreparing: '準備しています…',
    busyRasterising: (page, total) => `${total}ページ中${page}ページ目をラスター化しています…`,
    busyBuilding: 'PDF/Aを組み立てています…',
    fontsWarningTitle: '埋め込まれていないフォント',
    fontsWarningBody: (names) =>
      `PDF/Aでは、すべてのフォントをファイルに埋め込む必要があります。次のフォントは埋め込まれておらず、準拠していない点として残ります：${names.join('、')}。`,
    errorEncrypted: 'このファイルはパスワードで保護されています。先にロックを解除してから、ここに戻ってください。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorConvertFailed: 'このドキュメントを変換できませんでした。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'Документ, який треба підготувати до довготривалого архівування',
    fileInfo: (pageCount, size) => `${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')} · ${size}`,
    modeField: 'Режим конвертації',
    modeOptions: [
      { value: 'conforme', label: 'Відповідний (рекомендовано)' },
      { value: 'fidele', label: 'Вірний' },
    ],
    conformeNotice:
      'PDF/A-2B, що відповідає стандарту ISO 19005-2, перевірений за допомогою veraPDF: сторінки конвертуються в зображення, текст перестає бути придатним для виділення, а файл стає важчим. Рекомендований варіант для архівування.',
    fideleNotice:
      'Конвертація «якомога вірніша», зі збереженим оригінальним текстом і шрифтами: оголошено намір виводу sRGB, додано метадані PDF/A-2B, перевірено шрифти. Відповідність ISO 19005 не гарантується: вона залежить від вихідного документа (подробиці нижче).',
    convertButton: 'Конвертувати в PDF/A',
    busyPreparing: 'Підготовка…',
    busyRasterising: (page, total) => `Растеризація сторінки ${page} із ${total}…`,
    busyBuilding: 'Складання PDF/A…',
    fontsWarningTitle: 'Шрифти не вбудовано',
    fontsWarningBody: (names) =>
      `PDF/A вимагає, щоб усі шрифти були вбудовані у файл. Ці не вбудовані й залишаться причиною невідповідності: ${names.join(', ')}.`,
    errorEncrypted: 'Цей файл захищено паролем. Спершу зніміть захист і поверніться сюди.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorConvertFailed: 'Не вдалося конвертувати цей документ.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropHint: '장기 보관용으로 준비할 문서',
    fileInfo: (pageCount, size) => `${pageCount}페이지 · ${size}`,
    modeField: '변환 모드',
    modeOptions: [
      { value: 'conforme', label: '준수(권장)' },
      { value: 'fidele', label: '충실' },
    ],
    conformeNotice:
      'ISO 19005-2 표준을 준수하는 PDF/A-2B이며 veraPDF로 검증됩니다. 페이지가 이미지로 변환되어 텍스트를 더 이상 선택할 수 없고 파일이 커집니다. 보관용으로 권장하는 옵션입니다.',
    fideleNotice:
      '원본 텍스트와 글꼴을 유지하는 「최대한 충실한」 변환입니다: sRGB 출력 의도 선언, PDF/A-2B 메타데이터 추가, 글꼴 확인이 이루어집니다. ISO 19005 준수는 보장되지 않으며 원본 문서에 따라 달라집니다(아래 세부 사항 참고).',
    convertButton: 'PDF/A로 변환',
    busyPreparing: '준비하는 중…',
    busyRasterising: (page, total) => `${total}페이지 중 ${page}페이지를 래스터화하는 중…`,
    busyBuilding: 'PDF/A를 만드는 중…',
    fontsWarningTitle: '포함되지 않은 글꼴',
    fontsWarningBody: (names) =>
      `PDF/A는 모든 글꼴이 파일에 포함되어 있어야 합니다. 다음 글꼴은 포함되어 있지 않으며 준수하지 못하는 부분으로 남습니다: ${names.join(', ')}.`,
    errorEncrypted: '이 파일은 비밀번호로 보호되어 있습니다. 먼저 잠금을 해제한 뒤 다시 이곳으로 오세요.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorConvertFailed: '이 문서를 변환할 수 없습니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'Документ, который нужно подготовить к долгосрочному хранению',
    fileInfo: (pageCount, size) => `${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')} · ${size}`,
    modeField: 'Режим преобразования',
    modeOptions: [
      { value: 'conforme', label: 'Соответствующий стандарту (рекомендуется)' },
      { value: 'fidele', label: 'Точный' },
    ],
    conformeNotice:
      'PDF/A-2B, соответствующий стандарту ISO 19005-2 и проверенный с помощью veraPDF: страницы становятся изображениями, текст перестаёт выделяться, файл тяжелее. Рекомендуемый выбор для архивирования.',
    fideleNotice:
      'Преобразование «по возможности», с сохранением исходного текста и шрифтов: объявлен выходной цветовой профиль sRGB, добавлены метаданные PDF/A-2B, шрифты проверены. Соответствие ISO 19005 не гарантируется — оно зависит от исходного документа (подробнее ниже).',
    convertButton: 'Преобразовать в PDF/A',
    busyPreparing: 'Подготовка…',
    busyRasterising: (page, total) => `Растеризация страницы ${page} из ${total}…`,
    busyBuilding: 'Сборка PDF/A…',
    fontsWarningTitle: 'Невстроенные шрифты',
    fontsWarningBody: (names) =>
      `PDF/A требует, чтобы все шрифты были встроены в файл. Эти шрифты не встроены и останутся пунктом несоответствия: ${names.join(', ')}.`,
    errorEncrypted: 'Этот файл защищён паролем. Сначала снимите защиту, затем вернитесь сюда.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorConvertFailed: 'Не удалось преобразовать этот документ.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '需要为长期归档做准备的文档',
    fileInfo: (pageCount, size) => `${pageCount} 页 · ${size}`,
    modeField: '转换模式',
    modeOptions: [
      { value: 'conforme', label: '合规（推荐）' },
      { value: 'fidele', label: '保真' },
    ],
    conformeNotice:
      'PDF/A-2B，符合 ISO 19005-2 标准，并经 veraPDF 验证：页面会变成图片，文字不能再被选中，文件也更大。这是归档的推荐选择。',
    fideleNotice:
      '“尽力而为”的转换，保留原有的文字和字体：声明了 sRGB 输出色调，添加了 PDF/A-2B 元数据，并检查了字体。不保证符合 ISO 19005——这取决于原始文档（详见下文）。',
    convertButton: '转换为 PDF/A',
    busyPreparing: '正在准备…',
    busyRasterising: (page, total) => `正在栅格化第 ${page} 页，共 ${total} 页…`,
    busyBuilding: '正在组装 PDF/A…',
    fontsWarningTitle: '未嵌入的字体',
    fontsWarningBody: (names) =>
      `PDF/A 要求所有字体都嵌入文件中。以下字体没有嵌入，仍将是不合规之处：${names.join('、')}。`,
    errorEncrypted: '此文件受密码保护。请先将其解除密码，然后再回到这里。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorConvertFailed: '无法转换此文档。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropHint: 'Dokument do przygotowania pod długoterminową archiwizację',
    fileInfo: (pageCount, size) => `${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'} · ${size}`,
    modeField: 'Tryb konwersji',
    modeOptions: [
      { value: 'conforme', label: 'Zgodny (zalecany)' },
      { value: 'fidele', label: 'Wierny' },
    ],
    conformeNotice:
      'PDF/A-2B zgodny z normą ISO 19005-2, zweryfikowany za pomocą veraPDF: strony są konwertowane na obrazy, tekst przestaje być zaznaczalny, a plik staje się cięższy. Opcja zalecana do archiwizacji.',
    fideleNotice:
      'Konwersja „możliwie najwierniejsza”, z zachowaniem oryginalnego tekstu i czcionek: zadeklarowany zamiar wyjściowy sRGB, dodane metadane PDF/A-2B, sprawdzone czcionki. Zgodność z normą ISO 19005 nie jest gwarantowana — zależy od dokumentu źródłowego (szczegóły poniżej).',
    convertButton: 'Przekonwertuj na PDF/A',
    busyPreparing: 'Przygotowywanie…',
    busyRasterising: (page, total) => `Rasteryzowanie strony ${page} z ${total}…`,
    busyBuilding: 'Tworzenie pliku PDF/A…',
    fontsWarningTitle: 'Czcionki nieosadzone',
    fontsWarningBody: (names) =>
      `Format PDF/A wymaga, aby wszystkie czcionki były osadzone w pliku. Te nie są i pozostaną punktem niezgodności: ${names.join(', ')}.`,
    errorEncrypted: 'Ten plik jest zabezpieczony hasłem. Najpierw go odblokuj, a potem wróć tutaj.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorConvertFailed: 'Nie udało się przekonwertować tego dokumentu.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropHint: 'Uzun vadeli arşivleme için hazırlanacak belge',
    fileInfo: (pageCount, size) => `${pageCount} sayfa · ${size}`,
    modeField: 'Dönüştürme modu',
    modeOptions: [
      { value: 'conforme', label: 'Uyumlu (önerilen)' },
      { value: 'fidele', label: 'Sadık' },
    ],
    conformeNotice:
      'ISO 19005-2 standardına uygun, veraPDF ile doğrulanmış PDF/A-2B: sayfalar görüntüye dönüştürülür, metin artık seçilemez ve dosya daha ağır olur. Arşivleme için önerilen seçenek.',
    fideleNotice:
      '«Mümkün olduğunca sadık» dönüştürme, orijinal metin ve yazı tipleri korunarak: sRGB çıkış amacı belirtilir, PDF/A-2B meta verileri eklenir, yazı tipleri kontrol edilir. ISO 19005 uygunluğu garanti edilmez — kaynak belgeye bağlıdır (ayrıntı aşağıda).',
    convertButton: 'PDF/A’ya dönüştür',
    busyPreparing: 'Hazırlanıyor…',
    busyRasterising: (page, total) => `${total} sayfadan ${page}. rasterize ediliyor…`,
    busyBuilding: 'PDF/A oluşturuluyor…',
    fontsWarningTitle: 'Gömülü olmayan yazı tipleri',
    fontsWarningBody: (names) =>
      `PDF/A, tüm yazı tiplerinin dosyaya gömülü olmasını gerektirir. Şunlar gömülü değil ve bir uygunsuzluk noktası olmaya devam edecek: ${names.join(', ')}.`,
    errorEncrypted: 'Bu dosya parola korumalı. Önce kilidini açın ve buraya geri dönün.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorConvertFailed: 'Bu belge dönüştürülemedi.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropHint: 'Dokumen yang disiapkan untuk pengarsipan jangka panjang',
    fileInfo: (pageCount, size) => `${pageCount} halaman · ${size}`,
    modeField: 'Mode konversi',
    modeOptions: [
      { value: 'conforme', label: 'Sesuai (direkomendasikan)' },
      { value: 'fidele', label: 'Setia' },
    ],
    conformeNotice:
      'PDF/A-2B sesuai standar ISO 19005-2, divalidasi dengan veraPDF: halaman dikonversi menjadi gambar, teks tidak lagi dapat dipilih, dan berkas menjadi lebih berat. Opsi yang direkomendasikan untuk pengarsipan.',
    fideleNotice:
      'Konversi «sedekat mungkin dengan aslinya», dengan teks dan font asli dipertahankan: intent keluaran sRGB dinyatakan, metadata PDF/A-2B ditambahkan, font diperiksa. Kesesuaian dengan ISO 19005 tidak dijamin — bergantung pada dokumen asalnya (rincian di bawah).',
    convertButton: 'Konversi ke PDF/A',
    busyPreparing: 'Menyiapkan…',
    busyRasterising: (page, total) => `Merasterisasi halaman ${page} dari ${total}…`,
    busyBuilding: 'Menyusun PDF/A…',
    fontsWarningTitle: 'Font tidak disematkan',
    fontsWarningBody: (names) =>
      `PDF/A mensyaratkan semua font disematkan dalam berkas. Font berikut tidak disematkan dan akan tetap menjadi titik ketidaksesuaian: ${names.join(', ')}.`,
    errorEncrypted: 'Berkas ini dilindungi kata sandi. Buka kuncinya terlebih dahulu dan kembali ke sini.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorConvertFailed: 'Dokumen ini tidak dapat dikonversi.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'Het document dat u wilt voorbereiden voor langetermijnarchivering',
    fileInfo: (pageCount, size) => `${pageCount} pagina${pageCount !== 1 ? '’s' : ''} · ${size}`,
    modeField: 'Conversiemodus',
    modeOptions: [
      { value: 'conforme', label: 'Conform (aanbevolen)' },
      { value: 'fidele', label: 'Getrouw' },
    ],
    conformeNotice:
      'PDF/A-2B conform de norm ISO 19005-2, gevalideerd met veraPDF: de pagina’s worden omgezet in afbeeldingen, de tekst is niet meer selecteerbaar en het bestand wordt zwaarder. De aanbevolen optie voor archivering.',
    fideleNotice:
      'Conversie “zo getrouw mogelijk”, met behoud van de oorspronkelijke tekst en lettertypen: opgegeven sRGB-uitvoerintentie, toegevoegde PDF/A-2B-metadata, gecontroleerde lettertypen. Conformiteit met ISO 19005 is niet gegarandeerd — dit hangt af van het brondocument (details hieronder).',
    convertButton: 'Naar PDF/A converteren',
    busyPreparing: 'Voorbereiden…',
    busyRasterising: (page, total) => `Pagina ${page} van ${total} wordt gerasterd…`,
    busyBuilding: 'PDF/A wordt opgebouwd…',
    fontsWarningTitle: 'Niet-ingesloten lettertypen',
    fontsWarningBody: (names) =>
      `PDF/A vereist dat alle lettertypen in het bestand zijn ingesloten. Deze zijn dat niet en blijven een punt van non-conformiteit: ${names.join(', ')}.`,
    errorEncrypted: 'Dit bestand is met een wachtwoord beveiligd. Ontgrendel het eerst en kom hierna terug.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorConvertFailed: 'Dit document kan niet worden geconverteerd.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'Tài liệu cần chuẩn bị để lưu trữ lâu dài',
    fileInfo: (pageCount, size) => `${pageCount} trang · ${size}`,
    modeField: 'Chế độ chuyển đổi',
    modeOptions: [
      { value: 'conforme', label: 'Tuân thủ (khuyến nghị)' },
      { value: 'fidele', label: 'Trung thực' },
    ],
    conformeNotice:
      'PDF/A-2B tuân thủ tiêu chuẩn ISO 19005-2, được kiểm chứng bằng veraPDF: các trang trở thành hình ảnh, văn bản không còn chọn được, tệp nặng hơn. Lựa chọn được khuyến nghị cho việc lưu trữ.',
    fideleNotice:
      'Chuyển đổi «tốt nhất có thể», giữ nguyên văn bản và phông chữ gốc: khai báo không gian màu đầu ra sRGB, thêm siêu dữ liệu PDF/A-2B, kiểm tra phông chữ. Không đảm bảo tuân thủ ISO 19005 — điều này phụ thuộc vào tài liệu gốc (chi tiết bên dưới).',
    convertButton: 'Chuyển đổi sang PDF/A',
    busyPreparing: 'Đang chuẩn bị…',
    busyRasterising: (page, total) => `Đang chuyển trang ${page} trên ${total} thành ảnh…`,
    busyBuilding: 'Đang ghép PDF/A…',
    fontsWarningTitle: 'Phông chữ chưa được nhúng',
    fontsWarningBody: (names) =>
      `PDF/A yêu cầu mọi phông chữ phải được nhúng vào tệp. Những phông chữ sau chưa được nhúng và sẽ vẫn là điểm không tuân thủ: ${names.join(', ')}.`,
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu. Hãy mở khóa trước, rồi quay lại đây.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorConvertFailed: 'Không thể chuyển đổi tài liệu này.',
  },
}

interface Loaded {
  file: File
  pageCount: number
  bytes: Uint8Array
  title?: string
}

function ToolBody() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [mode, setMode] = useState<Mode>('conforme')
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [report, setReport] = useState<PdfaReport | null>(null)
  const [progress, setProgress] = useState('')

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    try {
      const bytes = await readFileBytes(file)
      const doc = await loadPdf(bytes)
      setLoaded({ file, bytes, pageCount: doc.getPageCount(), title: doc.getTitle() || undefined })
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
      )
    }
  }

  const reset = () => {
    setLoaded(null)
    setResult(null)
    setReport(null)
    setError('')
    setState('idle')
  }

  const convert = async () => {
    if (!loaded) return
    setState('working')
    setError('')
    setProgress(t.busyPreparing)
    try {
      if (mode === 'conforme') {
        const pages = await rasterisePdfForPdfA(loaded.bytes, {
          onProgress: (page, total) => setProgress(t.busyRasterising(page, total)),
        })
        setProgress(t.busyBuilding)
        const { bytes } = await buildConformePdfA(pages, { title: loaded.title })
        setResult(bytes)
        setReport({ actionsRemoved: 0, nonEmbeddedFonts: [] })
      } else {
        const { bytes, report: r } = await convertToPdfA(loaded.bytes)
        setResult(bytes)
        setReport(r)
      }
      setState('done')
    } catch {
      setError(t.errorConvertFailed)
      setState('ready')
    }
  }

  if (state === 'working') {
    return <BusyPanel message={progress || undefined} />
  }

  if (state === 'done' && result && loaded && report) {
    const filename = `${baseName(loaded.file.name)}-pdfa.pdf`
    return (
      <ResultPanel
        filename={filename}
        size={result.byteLength}
        onDownload={() => downloadBlob(result.slice(), filename)}
        onReset={reset}
        extra={
          report.nonEmbeddedFonts.length > 0 ? (
            <div className="flex max-w-md items-start gap-3 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 text-left text-sm text-vellum-100">
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-gold-300" />
              <span>{t.fontsWarningBody(report.nonEmbeddedFonts)}</span>
            </div>
          ) : undefined
        }
      />
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {!loaded && (
        <FileDropzone accept="application/pdf" onFiles={addFile} label={t.dropLabel} hint={t.dropHint} />
      )}

      {error && <ErrorNote message={error} />}

      {loaded && (
        <>
          <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
              <Archive className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
              <p className="text-xs text-ink-500">
                {t.fileInfo(loaded.pageCount, formatBytes(loaded.bytes.byteLength))}
              </p>
            </div>
          </div>

          <OptionRow label={t.modeField}>
            <SegmentedControl value={mode} onChange={setMode} options={t.modeOptions} />
          </OptionRow>

          <div className="flex items-start gap-3 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 text-sm text-ink-700">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-gold-600" />
            <span>{mode === 'conforme' ? t.conformeNotice : t.fideleNotice}</span>
          </div>

          <Button onClick={convert} className="bouton-final self-center">
            {t.convertButton}
          </Button>
        </>
      )}
    </div>
  )
}

export default function PdfToPdfA() {
  return (
    <ToolShell tool={tool}>
      <ToolBody />
    </ToolShell>
  )
}
