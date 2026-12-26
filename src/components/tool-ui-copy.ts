import { useLocation } from 'react-router-dom'
import { langFromPath, type Lang } from '../lib/i18n'
import { formatBytes } from '../lib/pdf'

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

/**
 * Pluriel ukrainien à trois formes (1, 21… ; 2-4 sauf 12-14 ; le reste), utilisé
 * par les textes ukrainiens de `TOOL_UI_COPY` ci-dessous.
 */
function formaUk(n: number, odyn: string, kilka: string, bahato: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odyn
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return bahato
}

/** Pluriel russe à trois formes : 1 запрос / 2–4 запроса / 5+ et 11–14 запросов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

/**
 * Pluriel polonais à trois formes (1 ; 2-4 sauf 12-14 ; le reste), utilisé par
 * les textes polonais de `TOOL_UI_COPY` ci-dessous.
 */
function formaPl(n: number, jedna: string, kilka: string, wiele: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (n === 1) return jedna
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return wiele
}

/**
 * Textes des panneaux partagés par les outils, dans les quatre langues.
 *
 * La langue est déduite de l'URL à l'intérieur des composants plutôt que
 * passée en propriété : les pages d'outils n'ont ainsi rien à transmettre, et
 * une page oubliée ne peut pas retomber en français par accident.
 *
 * Fichier séparé de tool-ui.tsx : un module qui exporte un hook en plus de
 * composants casse le Fast Refresh en développement (react-refresh).
 */
export interface ToolUiCopy {
  working: string
  local: string
  ready: string
  download: string
  restart: string
  browse: string
  /** Invitation au don, affichée après un traitement réussi. */
  support: string
  /** Dépôt refusé : l'outil attend un PDF. */
  rejectedPdf: string
  /** Dépôt refusé : l'outil attend une image. */
  rejectedImage: string
  /** Partager la page de l'outil (Web Share, sinon copie du lien). */
  share: string
  /** Texte accompagnant le lien partagé. */
  shareText: string
  /** Confirmation après copie du lien dans le presse-papiers. */
  linkCopied: string
  /**
   * Témoin réseau sous le résultat : ce que le navigateur a mesuré pendant le
   * traitement. Une fonction, pour les pluriels et le format des octets
   * (formatBytes dans la langue de l'entrée).
   */
  witness: (octets: number, autres: number, locaux: number) => string
  /** Lien vers la marche à suivre de la page Confidentialité (onglet Réseau). */
  witnessCheck: string
  /**
   * Ligne séparée, affichée seulement quand un modèle (assistant local, langue
   * d'OCR non incluse) a été téléchargé pendant ce traitement : jamais
   * mélangée aux autres requêtes, jamais cachée (voir `src/lib/temoin.ts`).
   */
  witnessModel: (requetes: number, octets: number, hotes: string[]) => string
  /** Écran de résultat : enchaîner le document dans un autre outil (lib/relais.ts). */
  continueWith: string
  otherTool: string
  continueNote: string
  /** Zone de dépôt : reprendre le résultat de l'outil précédent. */
  reuse: (nom: string) => string
  /** Zone de dépôt, écrans à pointeur fin : coller un fichier copié. */
  paste: string
}

const TOOL_UI_COPY: Record<Lang, ToolUiCopy> = {
  fr: {
    working: 'Traitement en cours…',
    local: 'Tout se passe dans votre navigateur — rien n’est envoyé en ligne.',
    ready: 'Votre document est prêt',
    download: 'Télécharger',
    restart: 'Recommencer',
    browse: 'ou cliquez pour parcourir vos fichiers',
    support: 'Cet outil vous a fait gagner du temps ? Soutenez VellumPDF',
    rejectedPdf: 'Ce type de fichier n’est pas accepté — un PDF est attendu.',
    rejectedImage: 'Ce type de fichier n’est pas accepté — une image est attendue.',
    share: 'Partager cet outil',
    shareText: 'Un outil PDF gratuit qui travaille dans le navigateur : aucun fichier envoyé, aucun compte.',
    linkCopied: 'Lien copié',
    witness: (octets, autres, locaux) =>
      `Mesuré par votre navigateur pendant ce traitement : ${octets === 0 ? '0 octet envoyé' : `${formatBytes(octets, 'fr')} envoyés`}, ${autres} requête${autres > 1 ? 's' : ''} vers un autre serveur, ${locaux} chargement${locaux > 1 ? 's' : ''} depuis vellumpdf.ch (moteurs, polices).`,
    witnessCheck: 'Vérifiez vous-même',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Modèle ou police téléchargés, comptés à part : ${requetes} téléchargement${requetes > 1 ? 's' : ''}, ${formatBytes(octets, 'fr')}, depuis ${hotes.join(' et ')}.`
        : `Modèle ou police téléchargés, comptés à part : ${requetes} téléchargement${requetes > 1 ? 's' : ''} depuis ${hotes.join(' et ')} (taille non mesurée par le navigateur).`,
    continueWith: 'Continuer avec ce document :',
    otherTool: 'Un autre outil…',
    continueNote:
      'Le fichier passe à l’outil suivant dans la mémoire de cette page, sans être téléchargé ni envoyé.',
    reuse: (nom) => `Reprendre « ${nom} », le résultat de l’outil précédent`,
    paste: 'ou collez un fichier copié',
  },
  de: {
    working: 'Verarbeitung läuft…',
    local: 'Alles geschieht in Ihrem Browser — nichts wird ins Netz gesendet.',
    ready: 'Ihr Dokument ist bereit',
    download: 'Herunterladen',
    restart: 'Von vorn beginnen',
    browse: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    support: 'Hat Ihnen dieses Werkzeug Zeit gespart? Unterstützen Sie VellumPDF',
    rejectedPdf: 'Dieser Dateityp wird nicht akzeptiert — erwartet wird eine PDF-Datei.',
    rejectedImage: 'Dieser Dateityp wird nicht akzeptiert — erwartet wird eine Bilddatei.',
    share: 'Dieses Werkzeug teilen',
    shareText: 'Ein kostenloses PDF-Werkzeug, das im Browser arbeitet: keine Datei wird versendet, kein Konto.',
    linkCopied: 'Link kopiert',
    witness: (octets, autres, locaux) =>
      `Von Ihrem Browser während dieser Verarbeitung gemessen: ${octets === 0 ? '0 Byte' : formatBytes(octets, 'de')} gesendet, ${autres} ${autres === 1 ? 'Anfrage' : 'Anfragen'} an einen anderen Server, ${locaux} ${locaux === 1 ? 'Ladevorgang' : 'Ladevorgänge'} von vellumpdf.ch (Engines, Schriften).`,
    witnessCheck: 'Prüfen Sie es selbst',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Modell oder Schrift geladen, separat gezählt: ${requetes} ${requetes === 1 ? 'Download' : 'Downloads'}, ${formatBytes(octets, 'de')}, von ${hotes.join(' und ')}.`
        : `Modell oder Schrift geladen, separat gezählt: ${requetes} ${requetes === 1 ? 'Download' : 'Downloads'} von ${hotes.join(' und ')} (Grösse vom Browser nicht gemessen).`,
    continueWith: 'Mit diesem Dokument weiterarbeiten:',
    otherTool: 'Ein anderes Werkzeug…',
    continueNote:
      'Die Datei geht im Speicher dieser Seite an das nächste Werkzeug, ohne heruntergeladen oder gesendet zu werden.',
    reuse: (nom) => `„${nom}“ übernehmen, das Ergebnis des vorherigen Werkzeugs`,
    paste: 'oder fügen Sie eine kopierte Datei ein',
  },
  it: {
    working: 'Elaborazione in corso…',
    local: 'Tutto avviene nel Suo browser — nulla viene inviato in rete.',
    ready: 'Il Suo documento è pronto',
    download: 'Scaricare',
    restart: 'Ricominciare',
    browse: 'oppure clicchi per sfogliare i Suoi file',
    support: 'Questo strumento Le ha fatto guadagnare tempo? Sostenga VellumPDF',
    rejectedPdf: 'Questo tipo di file non è accettato — è atteso un PDF.',
    rejectedImage: 'Questo tipo di file non è accettato — è attesa un’immagine.',
    share: 'Condividere questo strumento',
    shareText: 'Uno strumento PDF gratuito che lavora nel browser: nessun file inviato, nessun account.',
    linkCopied: 'Link copiato',
    witness: (octets, autres, locaux) =>
      `Misurato dal Suo browser durante questa elaborazione: ${octets === 0 ? '0 byte' : formatBytes(octets, 'it')} inviati, ${autres} ${autres === 1 ? 'richiesta' : 'richieste'} verso un altro server, ${locaux} ${locaux === 1 ? 'caricamento' : 'caricamenti'} da vellumpdf.ch (motori, caratteri).`,
    witnessCheck: 'Verifichi Lei stesso',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Modello o carattere scaricati, contati a parte: ${requetes} ${requetes === 1 ? 'download' : 'download'}, ${formatBytes(octets, 'it')}, da ${hotes.join(' e ')}.`
        : `Modello o carattere scaricati, contati a parte: ${requetes} ${requetes === 1 ? 'download' : 'download'} da ${hotes.join(' e ')} (dimensione non misurata dal browser).`,
    continueWith: 'Continuare con questo documento:',
    otherTool: 'Un altro strumento…',
    continueNote:
      'Il file passa allo strumento successivo nella memoria di questa pagina, senza essere scaricato né inviato.',
    reuse: (nom) => `Riprendere «${nom}», il risultato dello strumento precedente`,
    paste: 'oppure incolli un file copiato',
  },
  en: {
    working: 'Processing…',
    local: 'Everything happens in your browser — nothing is sent online.',
    ready: 'Your document is ready',
    download: 'Download',
    restart: 'Start over',
    browse: 'or click to browse your files',
    support: 'Did this tool save you time? Support VellumPDF',
    rejectedPdf: 'This file type is not accepted — a PDF is expected.',
    rejectedImage: 'This file type is not accepted — an image is expected.',
    share: 'Share this tool',
    shareText: 'A free PDF tool that runs in your browser: no file uploaded, no account.',
    linkCopied: 'Link copied',
    witness: (octets, autres, locaux) =>
      `Measured by your browser during this job: ${octets === 0 ? '0 bytes' : formatBytes(octets, 'en')} sent, ${autres} ${autres === 1 ? 'request' : 'requests'} to another server, ${locaux} ${locaux === 1 ? 'load' : 'loads'} from vellumpdf.ch (engines, fonts).`,
    witnessCheck: 'Check it yourself',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Model or font downloaded, counted separately: ${requetes} download${requetes > 1 ? 's' : ''}, ${formatBytes(octets, 'en')}, from ${hotes.join(' and ')}.`
        : `Model or font downloaded, counted separately: ${requetes} download${requetes > 1 ? 's' : ''} from ${hotes.join(' and ')} (size not measured by the browser).`,
    continueWith: 'Continue with this document:',
    otherTool: 'Another tool…',
    continueNote:
      'The file moves to the next tool in this page’s memory, without being downloaded or sent anywhere.',
    reuse: (nom) => `Pick up “${nom}”, the result of the previous tool`,
    paste: 'or paste a copied file',
  },
  es: {
    working: 'Procesando…',
    local: 'Todo ocurre en su navegador — nada se envía en línea.',
    ready: 'Su documento está listo',
    download: 'Descargar',
    restart: 'Empezar de nuevo',
    browse: 'o haga clic para examinar sus archivos',
    support: '¿Esta herramienta le ha ahorrado tiempo? Apoye a VellumPDF',
    rejectedPdf: 'Este tipo de archivo no se acepta — se espera un PDF.',
    rejectedImage: 'Este tipo de archivo no se acepta — se espera una imagen.',
    share: 'Compartir esta herramienta',
    shareText: 'Una herramienta de PDF gratuita que funciona en el navegador: ningún archivo enviado, ninguna cuenta.',
    linkCopied: 'Enlace copiado',
    witness: (octets, autres, locaux) =>
      `Medido por su navegador durante este procesamiento: ${octets === 0 ? '0 bytes enviados' : `${formatBytes(octets, 'es')} enviados`}, ${autres} solicitud${autres !== 1 ? 'es' : ''} a otro servidor, ${locaux} carga${locaux !== 1 ? 's' : ''} desde vellumpdf.ch (motores, fuentes).`,
    witnessCheck: 'Compruébelo usted mismo',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Modelo o fuente descargados, contados aparte: ${requetes} descarga${requetes !== 1 ? 's' : ''}, ${formatBytes(octets, 'es')}, desde ${hotes.join(' y ')}.`
        : `Modelo o fuente descargados, contados aparte: ${requetes} descarga${requetes !== 1 ? 's' : ''} desde ${hotes.join(' y ')} (tamaño no medido por el navegador).`,
    continueWith: 'Continuar con este documento:',
    otherTool: 'Otra herramienta…',
    continueNote:
      'El archivo pasa a la herramienta siguiente en la memoria de esta página, sin descargarse ni enviarse.',
    reuse: (nom) => `Retomar «${nom}», el resultado de la herramienta anterior`,
    paste: 'o pegue un archivo copiado',
  },
  pt: {
    working: 'Processando…',
    local: 'Tudo acontece no seu navegador — nada é enviado on-line.',
    ready: 'Seu documento está pronto',
    download: 'Baixar',
    restart: 'Recomeçar',
    browse: 'ou clique para procurar seus arquivos',
    support: 'Esta ferramenta economizou seu tempo? Apoie o VellumPDF',
    rejectedPdf: 'Este tipo de arquivo não é aceito — é esperado um PDF.',
    rejectedImage: 'Este tipo de arquivo não é aceito — é esperada uma imagem.',
    share: 'Compartilhar esta ferramenta',
    shareText: 'Uma ferramenta de PDF gratuita que funciona no navegador: nenhum arquivo enviado, nenhuma conta.',
    linkCopied: 'Link copiado',
    witness: (octets, autres, locaux) =>
      `Medido pelo seu navegador durante este processamento: ${octets === 0 ? '0 bytes enviados' : `${formatBytes(octets, 'pt')} enviados`}, ${autres} ${autres !== 1 ? 'solicitações' : 'solicitação'} a outro servidor, ${locaux} ${locaux !== 1 ? 'carregamentos' : 'carregamento'} a partir de vellumpdf.ch (motores, fontes).`,
    witnessCheck: 'Verifique você mesmo',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Modelo ou fonte baixados, contados à parte: ${requetes} ${requetes !== 1 ? 'downloads' : 'download'}, ${formatBytes(octets, 'pt')}, a partir de ${hotes.join(' e ')}.`
        : `Modelo ou fonte baixados, contados à parte: ${requetes} ${requetes !== 1 ? 'downloads' : 'download'} a partir de ${hotes.join(' e ')} (tamanho não medido pelo navegador).`,
    continueWith: 'Continuar com este documento:',
    otherTool: 'Outra ferramenta…',
    continueNote:
      'O arquivo passa para a ferramenta seguinte na memória desta página, sem ser baixado nem enviado.',
    reuse: (nom) => `Retomar «${nom}», o resultado da ferramenta anterior`,
    paste: 'ou cole um arquivo copiado',
  },
  hi: {
    working: 'प्रोसेसिंग जारी है…',
    local: 'सब कुछ आपके ब्राउज़र में होता है — ऑनलाइन कुछ भी नहीं भेजा जाता।',
    ready: 'आपका दस्तावेज़ तैयार है',
    download: 'डाउनलोड करें',
    restart: 'फिर से शुरू करें',
    browse: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    support: 'इस टूल से आपका समय बचा? VellumPDF का समर्थन करें',
    rejectedPdf: 'इस प्रकार की फ़ाइल स्वीकार नहीं है — PDF चाहिए।',
    rejectedImage: 'इस प्रकार की फ़ाइल स्वीकार नहीं है — इमेज चाहिए।',
    share: 'इस टूल को साझा करें',
    shareText: 'ब्राउज़र में काम करने वाला मुफ़्त PDF टूल: कोई फ़ाइल नहीं भेजी जाती, कोई खाता नहीं।',
    linkCopied: 'लिंक कॉपी हो गया',
    witness: (octets, autres, locaux) =>
      `इस प्रोसेसिंग के दौरान आपके ब्राउज़र ने नापा: ${octets === 0 ? '0 बाइट भेजे गए' : `${formatBytes(octets, 'hi')} भेजे गए`}, किसी दूसरे सर्वर को ${autres} अनुरोध, vellumpdf.ch से ${locaux} लोडिंग (इंजन, फ़ॉन्ट)।`,
    witnessCheck: 'खुद जाँचें',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `डाउनलोड किया गया मॉडल या फ़ॉन्ट, अलग गिना गया: ${requetes} डाउनलोड, ${formatBytes(octets, 'hi')}, ${hotes.join(' और ')} से।`
        : `डाउनलोड किया गया मॉडल या फ़ॉन्ट, अलग गिना गया: ${requetes} डाउनलोड ${hotes.join(' और ')} से (आकार ब्राउज़र ने नहीं नापा)।`,
    continueWith: 'इस दस्तावेज़ के साथ आगे बढ़ें:',
    otherTool: 'कोई और टूल…',
    continueNote:
      'फ़ाइल इस पृष्ठ की मेमोरी में अगले टूल को पहुँचती है, बिना डाउनलोड हुए या भेजे गए।',
    reuse: (nom) => `“${nom}” को दोबारा इस्तेमाल करें, जो पिछले टूल का नतीजा है`,
    paste: 'या कॉपी की हुई फ़ाइल पेस्ट करें',
  },
  ar: {
    working: 'المعالجة جارية…',
    local: 'كل شيء يجري داخل متصفحك — لا يُرسل أي شيء عبر الإنترنت.',
    ready: 'مستندك جاهز',
    download: 'تنزيل',
    restart: 'البدء من جديد',
    browse: 'أو انقر لاستعراض ملفاتك',
    support: 'هل وفّرت عليك هذه الأداة وقتًا؟ ادعم VellumPDF',
    rejectedPdf: 'نوع الملف هذا غير مقبول — المطلوب ملف PDF.',
    rejectedImage: 'نوع الملف هذا غير مقبول — المطلوب صورة.',
    share: 'مشاركة هذه الأداة',
    shareText: 'أداة PDF مجانية تعمل داخل المتصفح: لا ملفات تُرسل، ولا حساب مطلوب.',
    linkCopied: 'تم نسخ الرابط',
    witness: (octets, autres, locaux) =>
      `قاسه متصفحك أثناء هذه المعالجة: ${octets === 0 ? '0 بايت أُرسلت' : `${formatBytes(octets, 'ar')} أُرسلت`}، و${formaAr(autres, 'طلب واحد', 'طلبان', 'طلبات', 'طلبًا')} إلى خادم آخر، و${formaAr(locaux, 'تحميل واحد', 'تحميلان', 'عمليات تحميل', 'عملية تحميل')} من vellumpdf.ch (المحركات والخطوط).`,
    witnessCheck: 'تحقق بنفسك',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `نموذج أو خط جرى تنزيله، ويُحتسب على حدة: ${formaAr(requetes, 'عملية تنزيل واحدة', 'عمليتا تنزيل', 'عمليات تنزيل', 'عملية تنزيل')}، ${formatBytes(octets, 'ar')}، من ${hotes.join(' و ')}.`
        : `نموذج أو خط جرى تنزيله، ويُحتسب على حدة: ${formaAr(requetes, 'عملية تنزيل واحدة', 'عمليتا تنزيل', 'عمليات تنزيل', 'عملية تنزيل')} من ${hotes.join(' و ')} (حجمها غير مقيس في المتصفح).`,
    continueWith: 'تابع بهذا المستند:',
    otherTool: 'أداة أخرى…',
    continueNote:
      'ينتقل الملف إلى الأداة التالية عبر ذاكرة هذه الصفحة، دون تنزيل ودون إرسال.',
    reuse: (nom) => `إعادة استخدام «${nom}»، ناتج الأداة السابقة`,
    paste: 'أو الصق ملفًا منسوخًا',
  },
  th: {
    working: 'กำลังประมวลผล…',
    local: 'ทุกอย่างเกิดขึ้นในเบราว์เซอร์ของคุณ ไม่มีสิ่งใดถูกส่งออนไลน์',
    ready: 'เอกสารของคุณพร้อมแล้ว',
    download: 'ดาวน์โหลด',
    restart: 'เริ่มใหม่',
    browse: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    support: 'เครื่องมือนี้ช่วยประหยัดเวลาให้คุณหรือไม่ สนับสนุน VellumPDF ได้ที่นี่',
    rejectedPdf: 'ไม่รับไฟล์ประเภทนี้ ต้องเป็นไฟล์ PDF',
    rejectedImage: 'ไม่รับไฟล์ประเภทนี้ ต้องเป็นไฟล์รูปภาพ',
    share: 'แชร์เครื่องมือนี้',
    shareText: 'เครื่องมือ PDF ฟรีที่ทำงานในเบราว์เซอร์ ไม่ส่งไฟล์ ไม่ต้องมีบัญชี',
    linkCopied: 'คัดลอกลิงก์แล้ว',
    witness: (octets, autres, locaux) =>
      `วัดโดยเบราว์เซอร์ของคุณระหว่างการประมวลผลนี้: ${octets === 0 ? 'ส่งออก 0 ไบต์' : `ส่งออก ${formatBytes(octets, 'th')}`} มี ${autres} คำขอไปยังเซิร์ฟเวอร์อื่น และมีการโหลด ${locaux} รายการจาก vellumpdf.ch (เอนจินและฟอนต์)`,
    witnessCheck: 'ตรวจสอบด้วยตัวคุณเอง',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `โมเดลหรือฟอนต์ที่ดาวน์โหลด นับแยกต่างหาก: ดาวน์โหลด ${requetes} รายการ ขนาด ${formatBytes(octets, 'th')} จาก ${hotes.join(' และ ')}`
        : `โมเดลหรือฟอนต์ที่ดาวน์โหลด นับแยกต่างหาก: ดาวน์โหลด ${requetes} รายการ จาก ${hotes.join(' และ ')} (เบราว์เซอร์ไม่ได้วัดขนาด)`,
    continueWith: 'ดำเนินการต่อกับเอกสารนี้:',
    otherTool: 'เครื่องมืออื่น…',
    continueNote:
      'ไฟล์จะส่งต่อไปยังเครื่องมือถัดไปในหน่วยความจำของหน้านี้ โดยไม่ถูกดาวน์โหลดหรือส่งออกไป',
    reuse: (nom) => `ใช้ “${nom}” ซึ่งเป็นผลลัพธ์ของเครื่องมือก่อนหน้า`,
    paste: 'หรือวางไฟล์ที่คัดลอกไว้',
  },
  ja: {
    working: '処理中…',
    local: 'すべての処理はお使いのブラウザー内で行われ、オンラインには何も送信されません。',
    ready: 'ドキュメントの準備ができました',
    download: 'ダウンロード',
    restart: 'やり直す',
    browse: 'またはクリックしてファイルを選択',
    support: 'このツールは時間の節約になりましたか？ VellumPDFを応援する',
    rejectedPdf: 'この種類のファイルには対応していません。PDFを指定してください。',
    rejectedImage: 'この種類のファイルには対応していません。画像を指定してください。',
    share: 'このツールを共有',
    shareText: 'ブラウザー上で動く無料のPDFツール。ファイルの送信もアカウントも不要です。',
    linkCopied: 'リンクをコピーしました',
    witness: (octets, autres, locaux) =>
      `今回の処理中にお使いのブラウザーが計測した結果：送信データ ${octets === 0 ? '0バイト' : formatBytes(octets, 'ja')}、他のサーバーへのリクエスト ${autres}件、vellumpdf.chからの読み込み ${locaux}件（エンジン、フォント）。`,
    witnessCheck: 'ご自身で確認する',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `モデルまたはフォントのダウンロード（別集計）：${requetes}件、${formatBytes(octets, 'ja')}、取得元：${hotes.join('、')}。`
        : `モデルまたはフォントのダウンロード（別集計）：${requetes}件、取得元：${hotes.join('、')}（サイズはブラウザーでは計測されませんでした）。`,
    continueWith: 'このドキュメントで続ける：',
    otherTool: '別のツール…',
    continueNote:
      'ファイルは、ダウンロードも送信もされず、このページのメモリ上で次のツールに渡されます。',
    reuse: (nom) => `前のツールの結果「${nom}」を再利用`,
    paste: 'またはコピーしたファイルを貼り付け',
  },
  uk: {
    working: 'Обробка…',
    local: 'Усе відбувається у Вашому браузері: нічого не надсилається в інтернет.',
    ready: 'Ваш документ готовий',
    download: 'Завантажити',
    restart: 'Почати спочатку',
    browse: 'або натисніть, щоб вибрати файли',
    support: 'Цей інструмент заощадив Ваш час? Підтримайте VellumPDF',
    rejectedPdf: 'Цей тип файлу не приймається: потрібен PDF.',
    rejectedImage: 'Цей тип файлу не приймається: потрібне зображення.',
    share: 'Поділитися цим інструментом',
    shareText: 'Безкоштовний PDF-інструмент, що працює в браузері: жодного надісланого файлу, жодного облікового запису.',
    linkCopied: 'Посилання скопійовано',
    witness: (octets, autres, locaux) =>
      `Виміряно Вашим браузером під час цієї обробки: ${octets === 0 ? '0 байтів надіслано' : `${formatBytes(octets, 'uk')} надіслано`}, ${autres} ${formaUk(autres, 'запит', 'запити', 'запитів')} до іншого сервера, ${locaux} ${formaUk(locaux, 'завантаження', 'завантаження', 'завантажень')} з vellumpdf.ch (рушії, шрифти).`,
    witnessCheck: 'Перевірте самі',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Модель або шрифт завантажено, рахується окремо: ${requetes} ${formaUk(requetes, 'завантаження', 'завантаження', 'завантажень')}, ${formatBytes(octets, 'uk')}, з ${hotes.join(' і ')}.`
        : `Модель або шрифт завантажено, рахується окремо: ${requetes} ${formaUk(requetes, 'завантаження', 'завантаження', 'завантажень')} з ${hotes.join(' і ')} (розмір не виміряно браузером).`,
    continueWith: 'Продовжити з цим документом:',
    otherTool: 'Інший інструмент…',
    continueNote:
      'Файл переходить до наступного інструмента в памʼяті цієї сторінки, без завантаження та надсилання.',
    reuse: (nom) => `Продовжити з «${nom}», результатом попереднього інструмента`,
    paste: 'або вставте скопійований файл',
  },
  ko: {
    working: '처리하는 중…',
    local: '모든 처리는 브라우저에서 이루어지며 온라인으로 전송되는 것은 없습니다.',
    ready: '문서가 준비되었습니다',
    download: '내려받기',
    restart: '다시 시작',
    browse: '또는 클릭하여 파일을 찾아보세요',
    support: '이 도구가 시간을 아껴 드렸나요? VellumPDF를 후원해 주세요',
    rejectedPdf: '지원하지 않는 파일 형식입니다. PDF가 필요합니다.',
    rejectedImage: '지원하지 않는 파일 형식입니다. 이미지가 필요합니다.',
    share: '이 도구 공유하기',
    shareText: '브라우저에서 작동하는 무료 PDF 도구입니다. 파일 전송도, 계정도 없습니다.',
    linkCopied: '링크를 복사했습니다',
    witness: (octets, autres, locaux) =>
      `이번 처리 중 브라우저가 측정한 결과: ${octets === 0 ? '전송한 데이터 0바이트' : `전송한 데이터 ${formatBytes(octets, 'ko')}`}, 다른 서버에 대한 요청 ${autres}건, vellumpdf.ch에서 불러온 항목(엔진, 글꼴) ${locaux}건.`,
    witnessCheck: '직접 확인해 보세요',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `내려받은 모델 또는 글꼴(별도로 집계): 내려받기 ${requetes}건, ${formatBytes(octets, 'ko')}, 출처 ${hotes.join(' 및 ')}.`
        : `내려받은 모델 또는 글꼴(별도로 집계): ${hotes.join(' 및 ')}에서 내려받기 ${requetes}건(브라우저에서 용량을 측정하지 못했습니다).`,
    continueWith: '이 문서로 계속하기:',
    otherTool: '다른 도구…',
    continueNote:
      '파일은 내려받거나 전송하지 않고 이 페이지의 메모리에서 다음 도구로 넘어갑니다.',
    reuse: (nom) => `이전 도구의 결과인 「${nom}」 이어서 사용`,
    paste: '또는 복사한 파일 붙여넣기',
  },
  ru: {
    working: 'Идёт обработка…',
    local: 'Всё происходит в вашем браузере — ничего не отправляется в сеть.',
    ready: 'ваш документ готов',
    download: 'Скачать',
    restart: 'Начать заново',
    browse: 'или нажмите, чтобы выбрать файлы',
    support: 'Этот инструмент сэкономил вам время? Поддержите VellumPDF',
    rejectedPdf: 'Этот тип файла не принимается — ожидается PDF.',
    rejectedImage: 'Этот тип файла не принимается — ожидается изображение.',
    share: 'Поделиться этим инструментом',
    shareText: 'Бесплатный инструмент для PDF, который работает в браузере: ни один файл не отправляется, аккаунт не нужен.',
    linkCopied: 'Ссылка скопирована',
    witness: (octets, autres, locaux) =>
      `Измерено вашим браузером во время этой обработки: ${octets === 0 ? 'отправлено 0 байт' : `отправлено ${formatBytes(octets, 'ru')}`}, ${autres} ${formaRu(autres, 'запрос', 'запроса', 'запросов')} к другому серверу, ${locaux} ${formaRu(locaux, 'загрузка', 'загрузки', 'загрузок')} с vellumpdf.ch (движки, шрифты).`,
    witnessCheck: 'Проверьте сами',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Модель или шрифт загружены, считаются отдельно: ${requetes} ${formaRu(requetes, 'загрузка', 'загрузки', 'загрузок')}, ${formatBytes(octets, 'ru')}, с ${hotes.join(' и ')}.`
        : `Модель или шрифт загружены, считаются отдельно: ${requetes} ${formaRu(requetes, 'загрузка', 'загрузки', 'загрузок')} с ${hotes.join(' и ')} (размер браузером не измерен).`,
    continueWith: 'Продолжить с этим документом:',
    otherTool: 'Другой инструмент…',
    continueNote:
      'Файл переходит к следующему инструменту в памяти этой страницы, без скачивания и без отправки.',
    reuse: (nom) => `Продолжить с «${nom}» — результатом предыдущего инструмента`,
    paste: 'или вставьте скопированный файл',
  },
  zh: {
    working: '正在处理…',
    local: '一切都在您的浏览器中完成——不会向网上发送任何内容。',
    ready: '您的文档已准备就绪',
    download: '下载',
    restart: '重新开始',
    browse: '或点击浏览您的文件',
    support: '这个工具帮您节省了时间？支持 VellumPDF',
    rejectedPdf: '不接受此类文件——需要 PDF 文件。',
    rejectedImage: '不接受此类文件——需要图片文件。',
    share: '分享这个工具',
    shareText: '一个在浏览器中运行的免费 PDF 工具：不上传任何文件，无需账号。',
    linkCopied: '链接已复制',
    witness: (octets, autres, locaux) =>
      `本次处理期间，您的浏览器测得：${octets === 0 ? '发送了 0 字节' : `发送了 ${formatBytes(octets, 'zh')}`}，向其他服务器发出 ${autres} 个请求，从 vellumpdf.ch 加载了 ${locaux} 项内容（引擎、字体）。`,
    witnessCheck: '请您亲自验证',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `已下载的模型或字体，单独计算：共 ${requetes} 次下载，${formatBytes(octets, 'zh')}，来自 ${hotes.join('和')}。`
        : `已下载的模型或字体，单独计算：共 ${requetes} 次下载，来自 ${hotes.join('和')}（浏览器未测得大小）。`,
    continueWith: '继续使用此文档：',
    otherTool: '其他工具…',
    continueNote:
      '文件会通过本页的内存传递给下一个工具，不会被下载，也不会被上传。',
    reuse: (nom) => `继续使用“${nom}”，即上一个工具的处理结果`,
    paste: '或粘贴已复制的文件',
  },
  pl: {
    working: 'Przetwarzanie…',
    local: 'Wszystko odbywa się w Państwa przeglądarce — nic nie jest wysyłane do sieci.',
    ready: 'Państwa dokument jest gotowy',
    download: 'Pobierz',
    restart: 'Zacznij od nowa',
    browse: 'lub kliknij, aby przejrzeć swoje pliki',
    support: 'Czy to narzędzie zaoszczędziło Państwu czas? Wesprzyj VellumPDF',
    rejectedPdf: 'Ten typ pliku nie jest akceptowany — oczekiwany jest plik PDF.',
    rejectedImage: 'Ten typ pliku nie jest akceptowany — oczekiwany jest obraz.',
    share: 'Udostępnij to narzędzie',
    shareText: 'Bezpłatne narzędzie PDF działające w przeglądarce: żaden plik nie jest wysyłany, żadnego konta.',
    linkCopied: 'Link skopiowany',
    witness: (octets, autres, locaux) =>
      `Zmierzone przez Państwa przeglądarkę podczas tego przetwarzania: ${octets === 0 ? '0 bajtów wysłanych' : `${formatBytes(octets, 'pl')} wysłane`}, ${autres} ${formaPl(autres, 'zapytanie', 'zapytania', 'zapytań')} do innego serwera, ${locaux} ${formaPl(locaux, 'wczytanie', 'wczytania', 'wczytań')} z vellumpdf.ch (silniki, czcionki).`,
    witnessCheck: 'Sprawdź sam',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Model lub czcionka pobrane, liczone osobno: ${requetes} ${formaPl(requetes, 'pobranie', 'pobrania', 'pobrań')}, ${formatBytes(octets, 'pl')}, z ${hotes.join(' i ')}.`
        : `Model lub czcionka pobrane, liczone osobno: ${requetes} ${formaPl(requetes, 'pobranie', 'pobrania', 'pobrań')} z ${hotes.join(' i ')} (rozmiar niemierzony przez przeglądarkę).`,
    continueWith: 'Kontynuuj z tym dokumentem:',
    otherTool: 'Inne narzędzie…',
    continueNote:
      'Plik przechodzi do kolejnego narzędzia w pamięci tej strony, bez pobierania ani wysyłania.',
    reuse: (nom) => `Kontynuuj z „${nom}”, wynikiem poprzedniego narzędzia`,
    paste: 'lub wklej skopiowany plik',
  },
  tr: {
    working: 'İşleniyor…',
    local: 'Her şey tarayıcınızda gerçekleşir — hiçbir şey çevrimiçi gönderilmez.',
    ready: 'Belgeniz hazır',
    download: 'İndir',
    restart: 'Yeniden başla',
    browse: 'veya dosyalarınıza göz atmak için tıklayın',
    support: 'Bu araç zamanınızı kazandırdı mı? VellumPDF’i destekleyin',
    rejectedPdf: 'Bu dosya türü kabul edilmiyor — bir PDF bekleniyor.',
    rejectedImage: 'Bu dosya türü kabul edilmiyor — bir görsel bekleniyor.',
    share: 'Bu aracı paylaş',
    shareText: 'Tarayıcınızda çalışan ücretsiz bir PDF aracı: dosya yüklenmez, hesap gerekmez.',
    linkCopied: 'Bağlantı kopyalandı',
    witness: (octets, autres, locaux) =>
      `Bu işlem sırasında tarayıcınız tarafından ölçüldü: ${octets === 0 ? '0 bayt' : formatBytes(octets, 'tr')} gönderildi, başka bir sunucuya ${autres} istek, vellumpdf.ch’den (motorlar, yazı tipleri) ${locaux} yükleme.`,
    witnessCheck: 'Kendiniz kontrol edin',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Ayrı sayılan, indirilen model veya yazı tipi: ${hotes.join(' ve ')}’den ${requetes} indirme, ${formatBytes(octets, 'tr')}.`
        : `Ayrı sayılan, indirilen model veya yazı tipi: ${hotes.join(' ve ')}’den ${requetes} indirme (boyut tarayıcı tarafından ölçülmedi).`,
    continueWith: 'Bu belgeyle devam edin:',
    otherTool: 'Başka bir araç…',
    continueNote:
      'Dosya, indirilmeden veya gönderilmeden, bu sayfanın belleğinde bir sonraki araca geçer.',
    reuse: (nom) => `Önceki aracın sonucu olan «${nom}»’i devral`,
    paste: 'veya kopyalanmış bir dosyayı yapıştırın',
  },
  id: {
    working: 'Memproses…',
    local: 'Semuanya terjadi di peramban Anda — tidak ada yang dikirim secara daring.',
    ready: 'Dokumen Anda sudah siap',
    download: 'Unduh',
    restart: 'Mulai lagi',
    browse: 'atau klik untuk menelusuri berkas Anda',
    support: 'Alat ini menghemat waktu Anda? Dukung VellumPDF',
    rejectedPdf: 'Jenis berkas ini tidak diterima — yang diharapkan adalah PDF.',
    rejectedImage: 'Jenis berkas ini tidak diterima — yang diharapkan adalah gambar.',
    share: 'Bagikan alat ini',
    shareText: 'Alat PDF gratis yang bekerja di peramban: tidak ada berkas yang dikirim, tanpa akun.',
    linkCopied: 'Tautan disalin',
    witness: (octets, autres, locaux) =>
      `Diukur oleh peramban Anda selama pemrosesan ini: ${octets === 0 ? '0 byte dikirim' : `${formatBytes(octets, 'id')} dikirim`}, ${autres} permintaan ke server lain, ${locaux} pemuatan dari vellumpdf.ch (mesin, font).`,
    witnessCheck: 'Periksa sendiri',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Model atau font diunduh, dihitung terpisah: ${requetes} unduhan, ${formatBytes(octets, 'id')}, dari ${hotes.join(' dan ')}.`
        : `Model atau font diunduh, dihitung terpisah: ${requetes} unduhan dari ${hotes.join(' dan ')} (ukuran tidak diukur oleh peramban).`,
    continueWith: 'Lanjutkan dengan dokumen ini:',
    otherTool: 'Alat lain…',
    continueNote:
      'Berkas berpindah ke alat berikutnya dalam memori halaman ini, tanpa diunduh atau dikirim ke mana pun.',
    reuse: (nom) => `Lanjutkan «${nom}», hasil dari alat sebelumnya`,
    paste: 'atau tempelkan berkas yang disalin',
  },
  nl: {
    working: 'Bezig met verwerken…',
    local: 'Alles gebeurt in uw browser — er wordt niets online verzonden.',
    ready: 'Uw document is klaar',
    download: 'Downloaden',
    restart: 'Opnieuw beginnen',
    browse: 'of klik om uw bestanden te doorzoeken',
    support: 'Heeft deze tool u tijd bespaard? Steun VellumPDF',
    rejectedPdf: 'Dit bestandstype wordt niet geaccepteerd — er wordt een PDF verwacht.',
    rejectedImage: 'Dit bestandstype wordt niet geaccepteerd — er wordt een afbeelding verwacht.',
    share: 'Deze tool delen',
    shareText: 'Een gratis PDF-tool die in de browser werkt: geen bestand verzonden, geen account.',
    linkCopied: 'Link gekopieerd',
    witness: (octets, autres, locaux) =>
      `Gemeten door uw browser tijdens deze verwerking: ${octets === 0 ? '0 bytes verzonden' : `${formatBytes(octets, 'nl')} verzonden`}, ${autres} ${autres === 1 ? 'aanvraag' : 'aanvragen'} naar een andere server, ${locaux} ${locaux === 1 ? 'laadbeurt' : 'laadbeurten'} vanaf vellumpdf.ch (engines, lettertypen).`,
    witnessCheck: 'Controleer het zelf',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Model of lettertype gedownload, apart geteld: ${requetes} ${requetes === 1 ? 'download' : 'downloads'}, ${formatBytes(octets, 'nl')}, van ${hotes.join(' en ')}.`
        : `Model of lettertype gedownload, apart geteld: ${requetes} ${requetes === 1 ? 'download' : 'downloads'} van ${hotes.join(' en ')} (grootte niet gemeten door de browser).`,
    continueWith: 'Doorgaan met dit document:',
    otherTool: 'Een andere tool…',
    continueNote:
      'Het bestand gaat naar de volgende tool in het geheugen van deze pagina, zonder te worden gedownload of verzonden.',
    reuse: (nom) => `“${nom}” overnemen, het resultaat van de vorige tool`,
    paste: 'of plak een gekopieerd bestand',
  },
  vi: {
    working: 'Đang xử lý…',
    local: 'Mọi thứ diễn ra trong trình duyệt của bạn — không có gì được gửi trực tuyến.',
    ready: 'Tài liệu của bạn đã sẵn sàng',
    download: 'Tải xuống',
    restart: 'Bắt đầu lại',
    browse: 'hoặc nhấp để duyệt tệp của bạn',
    support: 'Công cụ này đã giúp bạn tiết kiệm thời gian? Hãy ủng hộ VellumPDF',
    rejectedPdf: 'Loại tệp này không được chấp nhận — cần một tệp PDF.',
    rejectedImage: 'Loại tệp này không được chấp nhận — cần một hình ảnh.',
    share: 'Chia sẻ công cụ này',
    shareText: 'Một công cụ PDF miễn phí hoạt động ngay trong trình duyệt: không tệp nào được gửi đi, không cần tài khoản.',
    linkCopied: 'Đã sao chép liên kết',
    witness: (octets, autres, locaux) =>
      `Được trình duyệt của bạn đo trong quá trình xử lý này: ${octets === 0 ? '0 byte được gửi' : `${formatBytes(octets, 'vi')} đã gửi`}, ${autres} yêu cầu đến một máy chủ khác, ${locaux} lượt tải từ vellumpdf.ch (bộ máy xử lý, phông chữ).`,
    witnessCheck: 'Tự bạn kiểm chứng',
    witnessModel: (requetes, octets, hotes) =>
      octets > 0
        ? `Mô hình hoặc phông chữ đã tải xuống, tính riêng: ${requetes} lượt tải, ${formatBytes(octets, 'vi')}, từ ${hotes.join(' và ')}.`
        : `Mô hình hoặc phông chữ đã tải xuống, tính riêng: ${requetes} lượt tải từ ${hotes.join(' và ')} (dung lượng không được trình duyệt đo).`,
    continueWith: 'Tiếp tục với tài liệu này:',
    otherTool: 'Một công cụ khác…',
    continueNote:
      'Tệp chuyển sang công cụ tiếp theo trong bộ nhớ của trang này, không hề được tải xuống hay gửi đi.',
    reuse: (nom) => `Tiếp tục với « ${nom} », kết quả của công cụ trước đó`,
    paste: 'hoặc dán một tệp đã sao chép',
  },
}

/** Textes partagés des outils, dans la langue de l'URL courante. */
export function useToolUiCopy(): ToolUiCopy {
  const { pathname } = useLocation()
  return TOOL_UI_COPY[langFromPath(pathname)]
}
