import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AlertTriangle, Check, Copy, EyeOff, RefreshCw, ShieldCheck } from 'lucide-react'
import { FileDropzone } from '../components/FileDropzone'
import { SoutienEncart } from '../components/SoutienEncart'
import { Button, LinkButton, SectionEyebrow } from '../components/ui'
import { EnBref } from '../components/EnBref'
import { BusyPanel, ErrorNote } from '../components/tool-ui'
import { estErreurMotDePasse, readFileBytes } from '../lib/pdf'
import {
  analyserRectanglesNoirs,
  apercuPageAvecZones,
  type RapportRectangleNoir,
} from '../lib/rectanglenoir'
import { langFromPath, withLang, type Lang } from '../lib/i18n'
import { content } from './rectanglenoir.content.ts'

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

/**
 * Page « Ce que cache votre PDF ».
 *
 * Ce n'est pas un outil de plus dans la liste : c'est la démonstration qui
 * rend le reste du site crédible. Le lecteur dépose SON document, voit son
 * propre texte ressortir de sous les rectangles, et comprend en dix secondes
 * ce qu'aucune page d'explication ne lui aurait fait lire.
 *
 * Deux règles de rédaction gouvernent l'affichage du résultat :
 *  - ne jamais alarmer sans preuve : quand rien n'est trouvé, on distingue le
 *    document correctement caviardé du document sans texte, et on le dit ;
 *  - ne jamais laisser le lecteur sans suite : un résultat alarmant renvoie
 *    immédiatement vers le caviardage réel.
 */

interface Copy {
  dropLabel: string
  dropHint: string
  busy: (p: number, t: number) => string
  alerteTitre: (mots: number, zones: number) => string
  alerteCorps: string
  extraitsTitre: string
  page: (n: number) => string
  sainTitre: string
  sainCorps: string
  sansTexteTitre: string
  sansTexteCorps: string
  sansZoneTitre: string
  sansZoneCorps: string
  ctaCaviarder: string
  ctaPartager: string
  copie: string
  recommencer: string
  erreurMotDePasse: string
  erreurGenerique: string
  confidentialite: string
  partage: (mots: number) => string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez ici un PDF que vous croyez caviardé',
    dropHint: 'L’analyse se fait dans votre navigateur : le fichier ne part nulle part',
    busy: (p, t) => `Analyse de la page ${p} sur ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots > 1 ? 'mots sont' : 'mot est'} encore lisible${mots > 1 ? 's' : ''} sous ${zones} ${zones > 1 ? 'rectangles' : 'rectangle'}.`,
    alerteCorps:
      'Ce texte est toujours présent dans le fichier. N’importe qui peut le retrouver en le sélectionnant, en le copiant ou en extrayant le texte du document.',
    extraitsTitre: 'Ce qui se lit sous les rectangles',
    page: (n) => `Page ${n}`,
    sainTitre: 'Rien ne se lit sous les zones masquées.',
    sainCorps:
      'Les zones opaques de ce document ne recouvrent aucun texte extractible. Le masquage tient, du moins pour les pages examinées.',
    sansTexteTitre: 'Ce document ne contient aucun texte extractible.',
    sansTexteCorps:
      'Il s’agit probablement d’un scan composé d’images. L’analyse n’a donc rien à lire, et ce résultat ne prouve pas que le document soit sûr — il dit seulement qu’il n’y a pas de couche de texte à retrouver.',
    sansZoneTitre: 'Aucune zone masquée n’a été trouvée.',
    sansZoneCorps:
      'Ce document ne contient pas de rectangle sombre posé sur son contenu. Si vous vouliez masquer un passage, il reste à le faire — et à le faire réellement.',
    ctaCaviarder: 'Caviarder réellement ce document',
    ctaPartager: 'Copier le résultat',
    copie: 'Copié',
    recommencer: 'Essayer un autre document',
    erreurMotDePasse:
      'Ce PDF est protégé par un mot de passe : son contenu ne peut pas être analysé.',
    erreurGenerique:
      'Impossible d’analyser ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    confidentialite: 'Analyse locale — aucun fichier envoyé sur un serveur',
    partage: (mots) =>
      `J’ai passé mon PDF « caviardé » dans la démonstration de vellumpdf.ch : ${mots} mots étaient encore lisibles sous les rectangles noirs. Le rectangle est un dessin posé par-dessus, il n’efface rien.`,
  },
  de: {
    dropLabel: 'Legen Sie hier ein PDF ab, das Sie für geschwärzt halten',
    dropHint: 'Die Analyse läuft in Ihrem Browser: Die Datei wird nirgendwohin gesendet',
    busy: (p, t) => `Seite ${p} von ${t} wird analysiert…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots > 1 ? 'Wörter sind' : 'Wort ist'} unter ${zones} ${zones > 1 ? 'Rechtecken' : 'Rechteck'} weiterhin lesbar.`,
    alerteCorps:
      'Dieser Text steckt nach wie vor in der Datei. Jede Person kann ihn durch Markieren, Kopieren oder eine Textextraktion zurückholen.',
    extraitsTitre: 'Was unter den Rechtecken zu lesen ist',
    page: (n) => `Seite ${n}`,
    sainTitre: 'Unter den abgedeckten Zonen ist nichts zu lesen.',
    sainCorps:
      'Die undurchsichtigen Zonen dieses Dokuments decken keinen extrahierbaren Text ab. Die Schwärzung hält — jedenfalls auf den geprüften Seiten.',
    sansTexteTitre: 'Dieses Dokument enthält keinen extrahierbaren Text.',
    sansTexteCorps:
      'Es handelt sich wahrscheinlich um einen Scan aus Bildern. Die Analyse hat also nichts zu lesen, und dieses Ergebnis beweist nicht, dass das Dokument sicher ist — es sagt nur, dass es keine Textebene zu finden gibt.',
    sansZoneTitre: 'Es wurde keine abgedeckte Zone gefunden.',
    sansZoneCorps:
      'Dieses Dokument enthält kein dunkles Rechteck über seinem Inhalt. Wollten Sie eine Stelle verbergen, steht das noch aus — und zwar richtig gemacht.',
    ctaCaviarder: 'Dieses Dokument wirklich schwärzen',
    ctaPartager: 'Ergebnis kopieren',
    copie: 'Kopiert',
    recommencer: 'Anderes Dokument prüfen',
    erreurMotDePasse:
      'Dieses PDF ist passwortgeschützt: Sein Inhalt kann nicht analysiert werden.',
    erreurGenerique:
      'Diese Datei konnte nicht analysiert werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    confidentialite: 'Lokale Analyse — keine Datei wird an einen Server gesendet',
    partage: (mots) =>
      `Ich habe mein «geschwärztes» PDF durch die Vorführung von vellumpdf.ch geschickt: ${mots} Wörter waren unter den schwarzen Rechtecken weiterhin lesbar. Das Rechteck ist eine Zeichnung darüber, es löscht nichts.`,
  },
  it: {
    dropLabel: 'Depositi qui un PDF che crede oscurato',
    dropHint: 'L’analisi avviene nel Suo browser: il file non va da nessuna parte',
    busy: (p, t) => `Analisi della pagina ${p} di ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots > 1 ? 'parole sono ancora leggibili' : 'parola è ancora leggibile'} sotto ${zones} ${zones > 1 ? 'rettangoli' : 'rettangolo'}.`,
    alerteCorps:
      'Questo testo è ancora presente nel file. Chiunque può ritrovarlo selezionandolo, copiandolo o estraendo il testo del documento.',
    extraitsTitre: 'Ciò che si legge sotto i rettangoli',
    page: (n) => `Pagina ${n}`,
    sainTitre: 'Sotto le zone mascherate non si legge nulla.',
    sainCorps:
      'Le zone opache di questo documento non coprono alcun testo estraibile. Il mascheramento tiene, almeno per le pagine esaminate.',
    sansTexteTitre: 'Questo documento non contiene testo estraibile.',
    sansTexteCorps:
      'Si tratta probabilmente di una scansione composta da immagini. L’analisi non ha quindi nulla da leggere, e questo risultato non prova che il documento sia sicuro: dice soltanto che non c’è uno strato di testo da ritrovare.',
    sansZoneTitre: 'Non è stata trovata alcuna zona mascherata.',
    sansZoneCorps:
      'Questo documento non contiene rettangoli scuri posati sul contenuto. Se voleva mascherare un passaggio, resta da farlo — e da farlo davvero.',
    ctaCaviarder: 'Oscurare davvero questo documento',
    ctaPartager: 'Copia il risultato',
    copie: 'Copiato',
    recommencer: 'Provare un altro documento',
    erreurMotDePasse:
      'Questo PDF è protetto da password: il suo contenuto non può essere analizzato.',
    erreurGenerique:
      'Impossibile analizzare questo file. Verifichi che si tratti di un PDF valido.',
    confidentialite: 'Analisi locale — nessun file inviato a un server',
    partage: (mots) =>
      `Ho passato il mio PDF «oscurato» nella dimostrazione di vellumpdf.ch: ${mots} parole erano ancora leggibili sotto i rettangoli neri. Il rettangolo è un disegno posato sopra, non cancella nulla.`,
  },
  en: {
    dropLabel: 'Drop a PDF you believe is redacted',
    dropHint: 'The analysis runs in your browser: the file goes nowhere',
    busy: (p, t) => `Analysing page ${p} of ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots > 1 ? 'words are' : 'word is'} still readable under ${zones} ${zones > 1 ? 'boxes' : 'box'}.`,
    alerteCorps:
      'That text is still inside the file. Anyone can bring it back by selecting it, copying it, or extracting the document’s text.',
    extraitsTitre: 'What can be read under the boxes',
    page: (n) => `Page ${n}`,
    sainTitre: 'Nothing can be read under the masked areas.',
    sainCorps:
      'The opaque areas in this document cover no extractable text. The masking holds, at least for the pages examined.',
    sansTexteTitre: 'This document holds no extractable text.',
    sansTexteCorps:
      'It is most likely a scan made of images. The analysis therefore has nothing to read, and this result does not prove the document is safe — it only says there is no text layer to recover.',
    sansZoneTitre: 'No masked area was found.',
    sansZoneCorps:
      'This document carries no dark box over its content. If you meant to hide a passage, that is still to be done — and to be done properly.',
    ctaCaviarder: 'Properly redact this document',
    ctaPartager: 'Copy the result',
    copie: 'Copied',
    recommencer: 'Try another document',
    erreurMotDePasse: 'This PDF is password-protected: its content cannot be analysed.',
    erreurGenerique: 'This file could not be analysed. Check that it is a valid PDF.',
    confidentialite: 'Local analysis — no file sent to any server',
    partage: (mots) =>
      `I ran my “redacted” PDF through the demonstration on vellumpdf.ch: ${mots} words were still readable under the black boxes. The box is a drawing on top, it erases nothing.`,
  },
  es: {
    dropLabel: 'Arrastre aquí un PDF que usted cree censurado',
    dropHint: 'El análisis se hace en su navegador: el archivo no va a ninguna parte',
    busy: (p, t) => `Analizando la página ${p} de ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots !== 1 ? 'palabras siguen siendo legibles' : 'palabra sigue siendo legible'} bajo ${zones} ${zones !== 1 ? 'rectángulos' : 'rectángulo'}.`,
    alerteCorps:
      'Ese texto sigue presente en el archivo. Cualquiera puede recuperarlo seleccionándolo, copiándolo o extrayendo el texto del documento.',
    extraitsTitre: 'Lo que se lee bajo los rectángulos',
    page: (n) => `Página ${n}`,
    sainTitre: 'No se lee nada bajo las zonas ocultadas.',
    sainCorps:
      'Las zonas opacas de este documento no cubren ningún texto extraíble. El enmascarado se sostiene, al menos en las páginas examinadas.',
    sansTexteTitre: 'Este documento no contiene ningún texto extraíble.',
    sansTexteCorps:
      'Probablemente se trate de un escaneo compuesto por imágenes. El análisis no tiene entonces nada que leer, y este resultado no demuestra que el documento sea seguro — solo dice que no hay una capa de texto que recuperar.',
    sansZoneTitre: 'No se encontró ninguna zona ocultada.',
    sansZoneCorps:
      'Este documento no contiene ningún rectángulo oscuro colocado sobre su contenido. Si quería ocultar un pasaje, todavía queda por hacerlo — y hacerlo de verdad.',
    ctaCaviarder: 'Censurar realmente este documento',
    ctaPartager: 'Copiar el resultado',
    copie: 'Copiado',
    recommencer: 'Probar con otro documento',
    erreurMotDePasse:
      'Este PDF está protegido con contraseña: su contenido no se puede analizar.',
    erreurGenerique:
      'No se puede analizar este archivo. Compruebe que se trate de un PDF válido.',
    confidentialite: 'Análisis local — ningún archivo enviado a un servidor',
    partage: (mots) =>
      `Pasé mi PDF «censurado» por la demostración de vellumpdf.ch: ${mots} palabras seguían siendo legibles bajo los rectángulos negros. El rectángulo es un dibujo colocado encima, no borra nada.`,
  },
  pt: {
    dropLabel: 'Arraste para cá um PDF que você acredita estar ocultado',
    dropHint: 'A análise é feita no seu navegador: o arquivo não vai a lugar nenhum',
    busy: (p, t) => `Analisando a página ${p} de ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots !== 1 ? 'palavras continuam legíveis' : 'palavra continua legível'} sob ${zones} ${zones !== 1 ? 'retângulos' : 'retângulo'}.`,
    alerteCorps:
      'Esse texto continua presente no arquivo. Qualquer pessoa pode recuperá-lo selecionando-o, copiando-o ou extraindo o texto do documento.',
    extraitsTitre: 'O que se lê sob os retângulos',
    page: (n) => `Página ${n}`,
    sainTitre: 'Nada se lê sob as áreas ocultadas.',
    sainCorps:
      'As áreas opacas deste documento não cobrem nenhum texto extraível. A ocultação se sustenta, pelo menos nas páginas examinadas.',
    sansTexteTitre: 'Este documento não contém nenhum texto extraível.',
    sansTexteCorps:
      'Provavelmente é uma digitalização composta de imagens. A análise não tem então nada para ler, e este resultado não prova que o documento esteja seguro — apenas diz que não há uma camada de texto a recuperar.',
    sansZoneTitre: 'Nenhuma área ocultada encontrada.',
    sansZoneCorps:
      'Este documento não contém nenhum retângulo escuro colocado sobre o conteúdo. Se você queria esconder um trecho, isso ainda está por fazer — e por fazer de verdade.',
    ctaCaviarder: 'Ocultar de verdade este documento',
    ctaPartager: 'Copiar o resultado',
    copie: 'Copiado',
    recommencer: 'Tentar com outro documento',
    erreurMotDePasse:
      'Este PDF está protegido por senha: o conteúdo não pode ser analisado.',
    erreurGenerique:
      'Não é possível analisar este arquivo. Verifique se é um PDF válido.',
    confidentialite: 'Análise local — nenhum arquivo enviado a um servidor',
    partage: (mots) =>
      `Passei o meu PDF «ocultado» pela demonstração do vellumpdf.ch: ${mots} palavras continuavam legíveis sob os retângulos pretos. O retângulo é um desenho colocado por cima, ele não apaga nada.`,
  },
  hi: {
    dropLabel: 'यहाँ वह PDF छोड़ें जिसे आप रिडैक्टेड मानते हैं',
    dropHint: 'विश्लेषण आपके ब्राउज़र में होता है: फ़ाइल कहीं नहीं जाती',
    busy: (p, t) => `पृष्ठ ${p} / ${t} का विश्लेषण हो रहा है…`,
    alerteTitre: (mots, zones) =>
      `${zones} आयतों के नीचे ${mots} शब्द अब भी पढ़े जा सकते हैं।`,
    alerteCorps:
      'यह टेक्स्ट अब भी फ़ाइल में मौजूद है। कोई भी इसे चुनकर, कॉपी करके या दस्तावेज़ का टेक्स्ट निकालकर पा सकता है।',
    extraitsTitre: 'आयतों के नीचे जो पढ़ा जाता है',
    page: (n) => `पृष्ठ ${n}`,
    sainTitre: 'छिपाए गए हिस्सों के नीचे कुछ भी पढ़ा नहीं जा सकता।',
    sainCorps:
      'इस दस्तावेज़ के अपारदर्शी हिस्से किसी निकाले जा सकने वाले टेक्स्ट को नहीं ढकते। छिपाव टिका हुआ है, कम से कम जाँचे गए पृष्ठों के लिए।',
    sansTexteTitre: 'इस दस्तावेज़ में निकाला जा सकने वाला कोई टेक्स्ट नहीं है।',
    sansTexteCorps:
      'संभवतः यह इमेज से बना स्कैन है। इसलिए विश्लेषण के पास पढ़ने को कुछ नहीं है, और यह नतीजा साबित नहीं करता कि दस्तावेज़ सुरक्षित है — वह सिर्फ़ इतना कहता है कि ढूँढने के लिए कोई टेक्स्ट परत नहीं है।',
    sansZoneTitre: 'कोई छिपाया हुआ हिस्सा नहीं मिला।',
    sansZoneCorps:
      'इस दस्तावेज़ की सामग्री पर कोई गहरा आयत नहीं रखा गया है। अगर आप कोई अंश छिपाना चाहते थे, तो वह अभी करना बाकी है — और उसे सचमुच करना बाकी है।',
    ctaCaviarder: 'इस दस्तावेज़ को सचमुच रिडैक्ट करें',
    ctaPartager: 'नतीजा कॉपी करें',
    copie: 'कॉपी हो गया',
    recommencer: 'कोई दूसरा दस्तावेज़ आज़माएँ',
    erreurMotDePasse:
      'यह PDF पासवर्ड से सुरक्षित है: इसकी सामग्री का विश्लेषण नहीं किया जा सकता।',
    erreurGenerique:
      'इस फ़ाइल का विश्लेषण नहीं किया जा सका। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    confidentialite: 'स्थानीय विश्लेषण — कोई फ़ाइल किसी सर्वर को नहीं भेजी गई',
    partage: (mots) =>
      `मैंने अपनी “रिडैक्टेड” PDF को vellumpdf.ch के डेमो में डाला: काले आयतों के नीचे ${mots} शब्द अब भी पढ़े जा सकते थे। आयत तो ऊपर से रखा गया एक चित्र है, वह कुछ नहीं मिटाता।`,
  },
  ar: {
    dropLabel: 'أفلت هنا ملف PDF تظن أنه مسوَّد',
    dropHint: 'يجري التحليل في متصفحك: لا يذهب الملف إلى أي مكان',
    busy: (p, t) => `جارٍ تحليل الصفحة ${p} من ${t}…`,
    alerteTitre: (mots, zones) =>
      `الكلمات التي ما زالت مقروءة: ${mots}، تحت ${formaAr(zones, 'مستطيل واحد', 'مستطيلين', 'مستطيلات', 'مستطيلًا')}.`,
    alerteCorps:
      'ما زال هذا النص موجودًا في الملف. يستطيع أي شخص استرجاعه بتحديده أو نسخه أو استخراج نص المستند.',
    extraitsTitre: 'ما يُقرأ تحت المستطيلات',
    page: (n) => `الصفحة ${n}`,
    sainTitre: 'لا يُقرأ أي شيء تحت المناطق المخفية.',
    sainCorps:
      'لا تغطي المناطق المعتمة في هذا المستند أي نص يمكن استخراجه. فالإخفاء صامد، على الأقل في الصفحات التي فُحصت.',
    sansTexteTitre: 'لا يحتوي هذا المستند على أي نص يمكن استخراجه.',
    sansTexteCorps:
      'غالبًا ما يكون مسحًا ضوئيًا مكوّنًا من صور. فلا يجد التحليل ما يقرؤه، ولا تثبت هذه النتيجة أن المستند آمن — بل تقول فقط إنه لا توجد طبقة نص يمكن استرجاعها.',
    sansZoneTitre: 'لم يُعثر على أي منطقة مخفية.',
    sansZoneCorps:
      'لا يحتوي هذا المستند على أي مستطيل داكن موضوع فوق محتواه. وإن كنت تريد إخفاء مقطع، فعليك أن تفعل ذلك — وأن تفعله فعلًا.',
    ctaCaviarder: 'تسويد هذا المستند فعليًا',
    ctaPartager: 'نسخ النتيجة',
    copie: 'تم النسخ',
    recommencer: 'جرّب مستندًا آخر',
    erreurMotDePasse:
      'ملف PDF هذا محمي بكلمة مرور: لا يمكن تحليل محتواه.',
    erreurGenerique:
      'تعذّر تحليل هذا الملف. تأكد من أنه ملف PDF صالح.',
    confidentialite: 'تحليل محلي — لا يُرسل أي ملف إلى خادم',
    partage: (mots) =>
      `مررت ملف PDF «المسوَّد» الخاص بي في العرض التوضيحي على vellumpdf.ch: عدد الكلمات التي ظلت مقروءة تحت المستطيلات السوداء ${mots}. المستطيل مجرد رسم موضوع فوق المحتوى، ولا يمحو شيئًا.`,
  },
  th: {
    dropLabel: 'วาง PDF ที่คุณคิดว่าปกปิดข้อมูลแล้วที่นี่',
    dropHint: 'การวิเคราะห์เกิดขึ้นในเบราว์เซอร์ของคุณ ไฟล์ไม่ถูกส่งไปที่ไหน',
    busy: (p, t) => `กำลังวิเคราะห์หน้า ${p} จาก ${t}…`,
    alerteTitre: (mots, zones) =>
      `ยังอ่านข้อความได้ ${mots} คำ ใต้สี่เหลี่ยม ${zones} แห่ง`,
    alerteCorps:
      'ข้อความนี้ยังอยู่ในไฟล์ ใครก็หาพบได้โดยเลือก คัดลอก หรือดึงข้อความจากเอกสาร',
    extraitsTitre: 'สิ่งที่อ่านได้ใต้สี่เหลี่ยม',
    page: (n) => `หน้า ${n}`,
    sainTitre: 'ไม่มีสิ่งใดอ่านได้ใต้พื้นที่ที่ปกปิด',
    sainCorps:
      'พื้นที่ทึบของเอกสารนี้ไม่ได้ปิดทับข้อความที่ดึงได้ การปกปิดใช้ได้ผล อย่างน้อยสำหรับหน้าที่ตรวจสอบ',
    sansTexteTitre: 'เอกสารนี้ไม่มีข้อความที่ดึงได้',
    sansTexteCorps:
      'น่าจะเป็นภาพสแกนที่ประกอบด้วยรูปภาพ การวิเคราะห์จึงไม่มีสิ่งใดให้อ่าน และผลนี้ไม่ได้พิสูจน์ว่าเอกสารปลอดภัย แต่บอกเพียงว่าไม่มีชั้นข้อความให้ค้นพบ',
    sansZoneTitre: 'ไม่พบพื้นที่ที่ปกปิด',
    sansZoneCorps:
      'เอกสารนี้ไม่มีสี่เหลี่ยมสีเข้มวางทับเนื้อหา หากคุณต้องการซ่อนข้อความตอนใด ยังต้องทำ และต้องทำให้จริง',
    ctaCaviarder: 'ปกปิดข้อมูลในเอกสารนี้จริง ๆ',
    ctaPartager: 'คัดลอกผลลัพธ์',
    copie: 'คัดลอกแล้ว',
    recommencer: 'ลองเอกสารอื่น',
    erreurMotDePasse:
      'PDF นี้ป้องกันด้วยรหัสผ่าน จึงวิเคราะห์เนื้อหาไม่ได้',
    erreurGenerique:
      'วิเคราะห์ไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    confidentialite: 'วิเคราะห์ในเครื่อง ไม่มีไฟล์ถูกส่งไปยังเซิร์ฟเวอร์',
    partage: (mots) =>
      `ฉันนำ PDF ที่ “ปกปิดข้อมูล” แล้วไปผ่านการสาธิตของ vellumpdf.ch ปรากฏว่ายังอ่านได้ ${mots} คำ ใต้สี่เหลี่ยมสีดำ สี่เหลี่ยมเป็นเพียงภาพวาดที่วางทับ ไม่ได้ลบสิ่งใดเลย`,
  },
  ja: {
    dropLabel: '墨消しされていると思うPDFを、ここにドラッグ',
    dropHint: '解析はお使いのブラウザー上で行われます。ファイルはどこにも送られません',
    busy: (p, t) => `${t}ページ中${p}ページ目を解析しています…`,
    alerteTitre: (mots, zones) =>
      `${zones}個の黒い四角形の下で、${mots}語が、まだ読める状態です。`,
    alerteCorps:
      'このテキストは、ファイルの中に残っています。選択する、コピーする、ドキュメントからテキストを抽出する、といった方法で、誰でも取り出せます。',
    extraitsTitre: '四角形の下で読み取れるもの',
    page: (n) => `${n}ページ`,
    sainTitre: '墨消しされた範囲の下に、読み取れるものはありません。',
    sainCorps:
      'このドキュメントの不透明な範囲は、抽出できるテキストを覆っていません。少なくとも調べたページでは、墨消しは保たれています。',
    sansTexteTitre: 'このドキュメントには、抽出できるテキストがありません。',
    sansTexteCorps:
      '画像で構成されたスキャン文書の可能性があります。その場合、解析には読むものがなく、この結果は、ドキュメントが安全だという証明にはなりません。取り出せるテキストレイヤーがない、という意味にすぎません。',
    sansZoneTitre: '墨消しされた範囲は見つかりませんでした。',
    sansZoneCorps:
      'このドキュメントには、内容の上に置かれた暗い四角形がありません。ある箇所を隠したかったのであれば、それはまだ済んでいません。しかも、本当の意味で、行う必要があります。',
    ctaCaviarder: 'このドキュメントを本当に墨消しする',
    ctaPartager: '結果をコピー',
    copie: 'コピーしました',
    recommencer: '別のドキュメントで試す',
    erreurMotDePasse:
      'このPDFはパスワードで保護されているため、内容を解析できません。',
    erreurGenerique:
      'このファイルを解析できません。有効なPDFかどうかご確認ください。',
    confidentialite: 'ローカルでの解析 — ファイルはサーバーに送信されません',
    partage: (mots) =>
      `「墨消し済み」のPDFをvellumpdf.chのデモに通したところ、黒い四角形の下で、${mots}語がまだ読めました。四角形は上に置かれた図形にすぎず、何も消してはいません。`,
  },
  uk: {
    dropLabel: 'Перетягніть сюди PDF, який, на Вашу думку, приховано',
    dropHint: 'Аналіз відбувається у Вашому браузері: файл нікуди не потрапляє',
    busy: (p, t) => `Аналіз сторінки ${p} із ${t}…`,
    alerteTitre: (mots, zones) =>
      `Під ${zones} ${formaUk(zones, 'прямокутником', 'прямокутниками', 'прямокутниками')} залишається читабельним текст: ${mots} ${formaUk(mots, 'слово', 'слова', 'слів')}.`,
    alerteCorps:
      'Цей текст досі присутній у файлі. Будь-хто може його відновити: виділивши, скопіювавши або витягнувши текст із документа.',
    extraitsTitre: 'Що читається під прямокутниками',
    page: (n) => `Сторінка ${n}`,
    sainTitre: 'Під приховуваними ділянками нічого не читається.',
    sainCorps:
      'Непрозорі ділянки в цьому документі не закривають жодного тексту, який можна витягнути. Приховування витримує перевірку, принаймні на проаналізованих сторінках.',
    sansTexteTitre: 'У цьому документі немає тексту, який можна витягнути.',
    sansTexteCorps:
      'Імовірно, це скан, складений із зображень. Тоді аналізові нічого читати, і цей результат не доводить, що документ у безпеці: він лише означає, що немає текстового шару, який можна відновити.',
    sansZoneTitre: 'Приховуваних ділянок не знайдено.',
    sansZoneCorps:
      'У цьому документі немає темних прямокутників, накладених на вміст. Якщо Ви хотіли приховати фрагмент, це ще треба зробити, і зробити по-справжньому.',
    ctaCaviarder: 'Справді приховати дані в цьому документі',
    ctaPartager: 'Скопіювати результат',
    copie: 'Скопійовано',
    recommencer: 'Спробувати з іншим документом',
    erreurMotDePasse:
      'Цей PDF захищено паролем: вміст не можна проаналізувати.',
    erreurGenerique:
      'Не вдається проаналізувати цей файл. Перевірте, чи це дійсний PDF.',
    confidentialite: 'Локальний аналіз: жоден файл не надсилається на сервер',
    partage: (mots) =>
      `Я пропустив свій «приховуваний» PDF через демонстрацію на vellumpdf.ch: під чорними прямокутниками залишалося читабельним ${mots} ${formaUk(mots, 'слово', 'слова', 'слів')}. Прямокутник — це малюнок, накладений зверху, він нічого не стирає.`,
  },
  ko: {
    dropLabel: '가려졌다고 생각하는 PDF를 여기로 끌어다 놓으세요',
    dropHint: '분석은 브라우저에서 이루어지며 파일은 어디로도 가지 않습니다',
    busy: (p, t) => `${t}페이지 중 ${p}페이지를 분석하는 중…`,
    alerteTitre: (mots, zones) =>
      `사각형 ${zones}개 아래에서 단어 ${mots}개를 여전히 읽을 수 있습니다.`,
    alerteCorps:
      '이 텍스트는 아직 파일에 남아 있습니다. 누구나 선택하거나 복사하거나 문서에서 텍스트를 추출하여 되찾을 수 있습니다.',
    extraitsTitre: '사각형 아래에서 읽히는 내용',
    page: (n) => `${n}페이지`,
    sainTitre: '가려진 영역 아래에서 읽히는 것이 없습니다.',
    sainCorps:
      '이 문서의 불투명한 영역은 추출할 수 있는 텍스트를 덮고 있지 않습니다. 적어도 검사한 페이지에서는 가리기가 유효합니다.',
    sansTexteTitre: '이 문서에는 추출할 수 있는 텍스트가 없습니다.',
    sansTexteCorps:
      '이미지로 이루어진 스캔본일 가능성이 높습니다. 그러면 분석할 읽을 거리가 없으며, 이 결과는 문서가 안전하다는 증거가 아니라 되찾을 텍스트 레이어가 없다는 뜻일 뿐입니다.',
    sansZoneTitre: '가려진 영역을 찾지 못했습니다.',
    sansZoneCorps:
      '이 문서에는 내용 위에 올려진 어두운 사각형이 없습니다. 어떤 부분을 숨기려 했다면 아직 하지 않은 것이며, 제대로 해야 합니다.',
    ctaCaviarder: '이 문서를 제대로 가리기',
    ctaPartager: '결과 복사',
    copie: '복사됨',
    recommencer: '다른 문서로 해 보기',
    erreurMotDePasse:
      '이 PDF는 비밀번호로 보호되어 있어 내용을 분석할 수 없습니다.',
    erreurGenerique:
      '이 파일을 분석할 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    confidentialite: '로컬 분석 — 어떤 파일도 서버로 전송되지 않습니다',
    partage: (mots) =>
      `「가려진」 제 PDF를 vellumpdf.ch의 데모로 확인해 보았더니, 검은 사각형 아래에서 단어 ${mots}개가 여전히 읽혔습니다. 사각형은 위에 올려 놓은 그림일 뿐이고, 아무것도 지우지 않습니다.`,
  },
  ru: {
    dropLabel: 'Перетащите сюда PDF, который, по-вашему, скрыт',
    dropHint: 'Анализ выполняется в вашем браузере: файл никуда не отправляется',
    busy: (p, t) => `Анализ страницы ${p} из ${t}…`,
    alerteTitre: (mots, zones) =>
      `Под ${zones} ${formaRu(zones, 'прямоугольником', 'прямоугольниками', 'прямоугольниками')} по-прежнему ${formaRu(mots, 'читается', 'читаются', 'читается')} ${mots} ${formaRu(mots, 'слово', 'слова', 'слов')}.`,
    alerteCorps:
      'Этот текст по-прежнему находится в файле. Любой может найти его, выделив его, скопировав или извлёкши текст документа.',
    extraitsTitre: 'Что читается под прямоугольниками',
    page: (n) => `Страница ${n}`,
    sainTitre: 'Под скрытыми областями ничего не читается.',
    sainCorps:
      'Непрозрачные области этого документа не закрывают никакого извлекаемого текста. Скрытие работает — по крайней мере, на проверенных страницах.',
    sansTexteTitre: 'В этом документе нет извлекаемого текста.',
    sansTexteCorps:
      'Скорее всего, это скан, состоящий из изображений. Анализу нечего читать, и этот результат не доказывает, что документ безопасен, — он лишь говорит, что текстового слоя, который можно было бы найти, нет.',
    sansZoneTitre: 'Скрытых областей не найдено.',
    sansZoneCorps:
      'В этом документе нет тёмного прямоугольника, положенного поверх содержимого. Если вы хотели скрыть фрагмент, это ещё предстоит сделать — и сделать по-настоящему.',
    ctaCaviarder: 'По-настоящему скрыть данные в этом документе',
    ctaPartager: 'Скопировать результат',
    copie: 'Скопировано',
    recommencer: 'Попробовать другой документ',
    erreurMotDePasse:
      'Этот PDF защищён паролем: его содержимое невозможно проанализировать.',
    erreurGenerique:
      'Не удалось проанализировать этот файл. Убедитесь, что это действительно исправный PDF.',
    confidentialite: 'Локальный анализ — ни один файл не отправляется на сервер',
    partage: (mots) =>
      `Я проверил свой «скрытый» PDF в демонстрации на vellumpdf.ch: под чёрными прямоугольниками по-прежнему читалось слов: ${mots}. Прямоугольник — это рисунок, положенный поверх, он ничего не стирает.`,
  },
  zh: {
    dropLabel: '请放入一个您以为已经涂黑的 PDF',
    dropHint: '分析在您的浏览器中进行：文件不会被发送到任何地方',
    busy: (p, t) => `正在分析第 ${p} 页，共 ${t} 页…`,
    alerteTitre: (mots, zones) =>
      `在 ${zones} 个矩形之下，仍有 ${mots} 个词可以读到。`,
    alerteCorps:
      '这些文字仍然留在文件中。任何人都可以通过选中、复制，或提取文档中的文字，把它们找回来。',
    extraitsTitre: '矩形之下可以读到的内容',
    page: (n) => `第 ${n} 页`,
    sainTitre: '被遮盖的区域之下，没有任何可读的内容。',
    sainCorps:
      '此文档中的不透明区域没有覆盖任何可提取的文字。遮盖是有效的，至少对已检查的页面而言如此。',
    sansTexteTitre: '此文档中没有任何可提取的文字。',
    sansTexteCorps:
      '它很可能是由图片组成的扫描件。因此分析没有可读取的内容，这个结果并不能证明文档是安全的——它只是说明没有可以找回的文字层。',
    sansZoneTitre: '没有找到任何被遮盖的区域。',
    sansZoneCorps:
      '此文档的内容上没有覆盖深色矩形。如果您想遮盖某一段内容，那还需要去做——而且要真正地做到位。',
    ctaCaviarder: '真正地涂黑此文档',
    ctaPartager: '复制结果',
    copie: '已复制',
    recommencer: '试试另一个文档',
    erreurMotDePasse:
      '此 PDF 受密码保护：无法分析其内容。',
    erreurGenerique:
      '无法分析此文件。请确认它是有效的 PDF。',
    confidentialite: '本地分析——不会向服务器发送任何文件',
    partage: (mots) =>
      `我把自己“涂黑”过的 PDF 放进了 vellumpdf.ch 的演示：黑色矩形之下，仍有 ${mots} 个词可以读到。矩形只是盖在上面的一幅图，它并没有擦除任何东西。`,
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj plik PDF, który Twoim zdaniem został zaczerniony',
    dropHint: 'Analiza odbywa się w Twojej przeglądarce: plik nigdzie nie trafia',
    busy: (p, t) => `Analizowanie strony ${p} z ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots === 1 ? 'słowo pozostaje czytelne' : mots % 10 >= 2 && mots % 10 <= 4 && !(mots % 100 >= 12 && mots % 100 <= 14) ? 'słowa pozostają czytelne' : 'słów pozostaje czytelnych'} pod ${zones} ${zones === 1 ? 'prostokątem' : 'prostokątami'}.`,
    alerteCorps:
      'Ten tekst nadal znajduje się w pliku. Każdy może go odzyskać, zaznaczając go, kopiując lub wyodrębniając tekst dokumentu.',
    extraitsTitre: 'Co można przeczytać pod prostokątami',
    page: (n) => `Strona ${n}`,
    sainTitre: 'Pod zaczernionymi obszarami nic nie widać.',
    sainCorps:
      'Nieprzezroczyste obszary tego dokumentu nie zakrywają żadnego tekstu do wyodrębnienia. Zaczernienie się broni, przynajmniej na sprawdzonych stronach.',
    sansTexteTitre: 'Ten dokument nie zawiera żadnego tekstu do wyodrębnienia.',
    sansTexteCorps:
      'To prawdopodobnie skan złożony z obrazów. Analiza nie ma więc nic do odczytania, a ten wynik nie dowodzi, że dokument jest bezpieczny — mówi tylko, że nie ma warstwy tekstu do odzyskania.',
    sansZoneTitre: 'Nie znaleziono żadnego zaczernionego obszaru.',
    sansZoneCorps:
      'Ten dokument nie zawiera żadnego ciemnego prostokąta umieszczonego na treści. Jeśli chciałeś ukryć fragment, wciąż jest to do zrobienia — i do zrobienia naprawdę.',
    ctaCaviarder: 'Zaczernij ten dokument naprawdę',
    ctaPartager: 'Skopiuj wynik',
    copie: 'Skopiowano',
    recommencer: 'Spróbuj z innym dokumentem',
    erreurMotDePasse:
      'Ten plik PDF jest zabezpieczony hasłem: nie można przeanalizować treści.',
    erreurGenerique:
      'Nie można przeanalizować tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    confidentialite: 'Analiza lokalna — żaden plik nie jest wysyłany na serwer',
    partage: (mots) =>
      `Mój „zaczerniony” plik PDF przeszedł przez demonstrację vellumpdf.ch: ${mots} ${mots === 1 ? 'słowo pozostawało czytelne' : mots % 10 >= 2 && mots % 10 <= 4 && !(mots % 100 >= 12 && mots % 100 <= 14) ? 'słowa pozostawały czytelne' : 'słów pozostawało czytelnych'} pod czarnymi prostokątami. Prostokąt to rysunek nałożony na wierzch, niczego nie usuwa.`,
  },
  tr: {
    dropLabel: 'Karartıldığına inandığınız bir PDF’i buraya sürükleyin',
    dropHint: 'Analiz tarayıcınızda yapılır: dosya hiçbir yere gitmez',
    busy: (p, t) => `${t} sayfadan ${p}. inceleniyor…`,
    alerteTitre: (mots, zones) =>
      `${zones} dikdörtgenin altında ${mots} kelime hâlâ okunabilir durumda.`,
    alerteCorps:
      'Bu metin dosyada hâlâ mevcut. Herkes onu seçerek, kopyalayarak veya belgenin metnini çıkararak elde edebilir.',
    extraitsTitre: 'Dikdörtgenlerin altında ne okunuyor',
    page: (n) => `Sayfa ${n}`,
    sainTitre: 'Karartılan alanların altında hiçbir şey okunmuyor.',
    sainCorps:
      'Bu belgenin opak alanları çıkarılabilir hiçbir metni kaplamıyor. Karartma, en azından incelenen sayfalarda, tutarlı görünüyor.',
    sansTexteTitre: 'Bu belge çıkarılabilir hiçbir metin içermiyor.',
    sansTexteCorps:
      'Muhtemelen görüntülerden oluşan bir tarama. Bu durumda analizin okuyacak hiçbir şeyi yoktur ve bu sonuç belgenin güvenli olduğunu kanıtlamaz — yalnızca kurtarılacak bir metin katmanı olmadığını söyler.',
    sansZoneTitre: 'Karartılmış alan bulunamadı.',
    sansZoneCorps:
      'Bu belge içeriğin üzerine yerleştirilmiş koyu bir dikdörtgen içermiyor. Bir bölümü gizlemek istiyorsanız bu hâlâ yapılması gereken bir iş — hem de gerçekten yapılması gereken.',
    ctaCaviarder: 'Bu belgeyi gerçekten karart',
    ctaPartager: 'Sonucu kopyala',
    copie: 'Kopyalandı',
    recommencer: 'Başka bir belgeyle dene',
    erreurMotDePasse:
      'Bu PDF parola korumalı: içerik incelenemiyor.',
    erreurGenerique:
      'Bu dosya incelenemiyor. Geçerli bir PDF olduğundan emin olun.',
    confidentialite: 'Yerel analiz — hiçbir dosya bir sunucuya gönderilmedi',
    partage: (mots) =>
      `PDF’imi «karartılmış» hâliyle vellumpdf.ch’nin gösterimden geçirdim: siyah dikdörtgenlerin altında ${mots} kelime hâlâ okunabiliyordu. Dikdörtgen üzerine yerleştirilmiş bir çizimdir, hiçbir şeyi silmez.`,
  },
  id: {
    dropLabel: 'Seret PDF yang Anda anggap sudah disensor ke sini',
    dropHint: 'Analisis dilakukan di peramban Anda: berkas tidak dikirim ke mana pun',
    busy: (p, t) => `Menganalisis halaman ${p} dari ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} kata masih dapat dibaca di bawah ${zones} persegi.`,
    alerteCorps:
      'Teks itu masih ada dalam berkas. Siapa pun dapat memulihkannya dengan memilihnya, menyalinnya, atau mengekstrak teks dokumen.',
    extraitsTitre: 'Apa yang terbaca di bawah persegi',
    page: (n) => `Halaman ${n}`,
    sainTitre: 'Tidak ada yang terbaca di bawah area yang disensor.',
    sainCorps:
      'Area gelap dalam dokumen ini tidak menutupi teks yang dapat diekstrak apa pun. Penyensoran ini valid, setidaknya pada halaman yang diperiksa.',
    sansTexteTitre: 'Dokumen ini tidak mengandung teks yang dapat diekstrak sama sekali.',
    sansTexteCorps:
      'Kemungkinan ini adalah hasil pindai yang terdiri dari gambar. Analisis karenanya tidak memiliki apa pun untuk dibaca, dan hasil ini tidak membuktikan bahwa dokumen tersebut aman — hanya menyatakan bahwa tidak ada lapisan teks yang dapat dipulihkan.',
    sansZoneTitre: 'Tidak ditemukan area yang disensor.',
    sansZoneCorps:
      'Dokumen ini tidak mengandung persegi gelap apa pun yang ditempatkan di atas isinya. Jika Anda ingin menyembunyikan suatu bagian, itu belum dilakukan — dan belum dilakukan dengan benar.',
    ctaCaviarder: 'Sensor dokumen ini dengan benar',
    ctaPartager: 'Salin hasilnya',
    copie: 'Tersalin',
    recommencer: 'Coba dengan dokumen lain',
    erreurMotDePasse:
      'PDF ini dilindungi kata sandi: isinya tidak dapat dianalisis.',
    erreurGenerique:
      'Berkas ini tidak dapat dianalisis. Periksa apakah berkas ini PDF yang valid.',
    confidentialite: 'Analisis lokal — tidak ada berkas yang dikirim ke server',
    partage: (mots) =>
      `Saya menjalankan PDF «tersensor» saya melalui demo vellumpdf.ch: ${mots} kata masih dapat dibaca di bawah persegi hitam. Persegi hanyalah gambar yang ditempatkan di atas, tidak menghapus apa pun.`,
  },
  nl: {
    dropLabel: 'Sleep hier een PDF naartoe waarvan u denkt dat die zwartgelakt is',
    dropHint: 'De analyse gebeurt in uw browser: het bestand gaat nergens heen',
    busy: (p, t) => `Pagina ${p} van ${t} wordt geanalyseerd…`,
    alerteTitre: (mots, zones) =>
      `${mots} ${mots !== 1 ? 'woorden zijn' : 'woord is'} nog leesbaar onder ${zones} ${zones !== 1 ? 'rechthoeken' : 'rechthoek'}.`,
    alerteCorps:
      'Die tekst staat nog steeds in het bestand. Iedereen kan hem terugvinden door hem te selecteren, te kopiëren of de tekst van het document te extraheren.',
    extraitsTitre: 'Wat er onder de rechthoeken te lezen is',
    page: (n) => `Pagina ${n}`,
    sainTitre: 'Onder de afgeschermde zones is niets te lezen.',
    sainCorps:
      'De ondoorzichtige zones van dit document dekken geen extraheerbare tekst af. De afscherming houdt stand, althans voor de onderzochte pagina’s.',
    sansTexteTitre: 'Dit document bevat geen extraheerbare tekst.',
    sansTexteCorps:
      'Het gaat waarschijnlijk om een scan die uit afbeeldingen bestaat. De analyse heeft dan ook niets te lezen, en dit resultaat bewijst niet dat het document veilig is — het zegt alleen dat er geen tekstlaag is om terug te vinden.',
    sansZoneTitre: 'Er is geen afgeschermde zone gevonden.',
    sansZoneCorps:
      'Dit document bevat geen donkere rechthoek over de inhoud. Als u een passage wilde verbergen, moet dat nog gebeuren — en wel écht.',
    ctaCaviarder: 'Dit document echt zwartlakken',
    ctaPartager: 'Resultaat kopiëren',
    copie: 'Gekopieerd',
    recommencer: 'Ander document proberen',
    erreurMotDePasse:
      'Deze PDF is beveiligd met een wachtwoord: de inhoud kan niet worden geanalyseerd.',
    erreurGenerique:
      'Dit bestand kan niet worden geanalyseerd. Controleer of het om een geldige PDF gaat.',
    confidentialite: 'Lokale analyse — geen bestand naar een server verzonden',
    partage: (mots) =>
      `Ik heb mijn “zwartgelakte” PDF door de demonstratie van vellumpdf.ch gehaald: ${mots} woorden waren nog leesbaar onder de zwarte rechthoeken. De rechthoek is een tekening erbovenop, hij wist niets.`,
  },
  vi: {
    dropLabel: 'Thả vào đây một tệp PDF mà bạn nghĩ đã được bôi đen',
    dropHint: 'Việc phân tích diễn ra trong trình duyệt của bạn: tệp không đi đâu cả',
    busy: (p, t) => `Đang phân tích trang ${p} trên ${t}…`,
    alerteTitre: (mots, zones) =>
      `${mots} từ vẫn còn có thể đọc được dưới ${zones} hình chữ nhật.`,
    alerteCorps:
      'Văn bản này vẫn còn tồn tại trong tệp. Bất kỳ ai cũng có thể tìm lại nó bằng cách chọn, sao chép hoặc trích xuất văn bản của tài liệu.',
    extraitsTitre: 'Những gì có thể đọc được dưới các hình chữ nhật',
    page: (n) => `Trang ${n}`,
    sainTitre: 'Không đọc được gì dưới các vùng đã che.',
    sainCorps:
      'Các vùng mờ đục của tài liệu này không che phủ bất kỳ văn bản nào có thể trích xuất được. Việc che vẫn giữ vững, ít nhất là ở các trang đã kiểm tra.',
    sansTexteTitre: 'Tài liệu này không chứa văn bản nào có thể trích xuất được.',
    sansTexteCorps:
      'Đây có thể là một bản quét gồm toàn hình ảnh. Vì vậy việc phân tích không có gì để đọc, và kết quả này không chứng minh tài liệu an toàn — nó chỉ cho biết không có lớp văn bản nào để tìm lại.',
    sansZoneTitre: 'Không tìm thấy vùng nào đã bị che.',
    sansZoneCorps:
      'Tài liệu này không chứa hình chữ nhật tối nào đặt lên trên nội dung. Nếu bạn muốn che một đoạn nào đó, việc này vẫn còn phải làm — và phải làm thật sự.',
    ctaCaviarder: 'Bôi đen tài liệu này thật sự',
    ctaPartager: 'Sao chép kết quả',
    copie: 'Đã sao chép',
    recommencer: 'Thử một tài liệu khác',
    erreurMotDePasse:
      'Tệp PDF này được bảo vệ bằng mật khẩu: không thể phân tích nội dung của nó.',
    erreurGenerique:
      'Không thể phân tích tệp này. Hãy kiểm tra xem đó có đúng là một tệp PDF hợp lệ không.',
    confidentialite: 'Phân tích cục bộ — không tệp nào được gửi lên máy chủ',
    partage: (mots) =>
      `Tôi đã thử tệp PDF « đã bôi đen » của mình qua bản demo của vellumpdf.ch: ${mots} từ vẫn còn có thể đọc được dưới các hình chữ nhật đen. Hình chữ nhật chỉ là một hình vẽ đặt lên trên, nó không xóa bất cứ điều gì.`,
  },
}

type Etat = 'idle' | 'working' | 'done' | 'error'

export default function RectangleNoir() {
  const lang = langFromPath(useLocation().pathname)
  const t = content[lang]
  const c = COPY[lang]

  const [etat, setEtat] = useState<Etat>('idle')
  const [progres, setProgres] = useState<[number, number]>([0, 0])
  const [rapport, setRapport] = useState<RapportRectangleNoir | null>(null)
  const [apercu, setApercu] = useState<string | null>(null)
  const [erreur, setErreur] = useState('')
  const [copie, setCopie] = useState(false)

  async function analyser(files: File[]) {
    const file = files[0]
    if (!file) return
    setEtat('working')
    setErreur('')
    setRapport(null)
    setApercu(null)
    setCopie(false)
    try {
      const bytes = await readFileBytes(file)
      const res = await analyserRectanglesNoirs(bytes, {
        onProgress: (p, total) => setProgres([p, total]),
      })
      setRapport(res)
      // Mesure d'usage : l'outil a servi (lib/mesure.ts). Rien n'est envoyé ici.
      window.dispatchEvent(new Event('vellum:usage'))
      // L'aperçu n'a de sens que s'il y a quelque chose à montrer ; il coûte
      // un rendu de page supplémentaire, on ne le paie donc qu'à ce moment-là.
      if (res.fragments.length > 0) {
        try {
          setApercu(await apercuPageAvecZones(bytes, res.pagesConcernees[0], res.fragments))
        } catch {
          setApercu(null)
        }
      }
      setEtat('done')
    } catch (e) {
      setErreur(estErreurMotDePasse(e) ? c.erreurMotDePasse : c.erreurGenerique)
      setEtat('error')
    }
  }

  async function copier() {
    if (!rapport) return
    try {
      await navigator.clipboard.writeText(c.partage(rapport.mots))
      setCopie(true)
      window.setTimeout(() => setCopie(false), 2500)
    } catch {
      setCopie(false)
    }
  }

  const fuite = rapport !== null && rapport.fragments.length > 0

  return (
    <>
      <section className="mx-auto w-full max-w-4xl px-4 py-12 md:py-16">
        <header className="mb-10 max-w-2xl">
          <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
          <h1 className="font-display text-4xl font-semibold text-ink-900 md:text-5xl">
            {t.title}
          </h1>
          <EnBref lang={lang} className="mt-5" />
          <p className="mt-4 text-lg leading-relaxed text-ink-500">{t.intro}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-vellum-100 px-4 py-1.5 text-xs font-medium text-ink-800">
            <ShieldCheck className="size-3.5 text-gold-500" />
            {c.confidentialite}
          </p>
        </header>

        {etat === 'working' && <BusyPanel message={c.busy(progres[0], progres[1] || 1)} />}

        {etat === 'error' && (
          <div className="space-y-4">
            <ErrorNote message={erreur} />
            <Button variant="ghost" onClick={() => setEtat('idle')}>
              <RefreshCw className="size-4" />
              {c.recommencer}
            </Button>
          </div>
        )}

        {(etat === 'idle' || (etat === 'done' && !rapport)) && (
          <FileDropzone
            accept="application/pdf"
            onFiles={analyser}
            label={c.dropLabel}
            hint={c.dropHint}
          />
        )}

        {etat === 'done' && rapport && (
          <div className="space-y-6">
            {fuite ? (
              <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6 md:p-8">
                <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-red-600 text-white">
                  <AlertTriangle className="size-5" />
                </span>
                <h2 className="font-display text-2xl font-semibold leading-snug text-ink-900 md:text-3xl">
                  {c.alerteTitre(rapport.mots, rapport.zones)}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-500">{c.alerteCorps}</p>
              </div>
            ) : (
              <div className="rounded-3xl bg-white p-6 shadow-card md:p-8">
                <h2 className="font-display text-2xl font-semibold leading-snug text-ink-900">
                  {!rapport.aDuTexte
                    ? c.sansTexteTitre
                    : rapport.zones === 0
                      ? c.sansZoneTitre
                      : c.sainTitre}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-500">
                  {!rapport.aDuTexte
                    ? c.sansTexteCorps
                    : rapport.zones === 0
                      ? c.sansZoneCorps
                      : c.sainCorps}
                </p>
              </div>
            )}

            {fuite && (
              <div className="rounded-3xl bg-white p-6 shadow-card md:p-8">
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {c.extraitsTitre}
                </h3>
                <ul className="mt-4 space-y-3">
                  {rapport.fragments.map((f, i) => (
                    <li
                      key={`${f.pageIndex}-${i}`}
                      className="rounded-2xl bg-vellum-100/70 px-4 py-3"
                    >
                      <span className="text-xs font-medium text-ink-500">
                        {c.page(f.pageIndex + 1)}
                      </span>
                      <p className="mt-1 font-mono text-sm leading-relaxed text-ink-900">
                        {f.texte}
                      </p>
                    </li>
                  ))}
                </ul>
                {apercu && (
                  <img
                    src={apercu}
                    alt=""
                    className="mt-6 w-full rounded-2xl border border-ink-900/10"
                  />
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <LinkButton to={withLang('/outils/caviarder', lang)} variant="gold">
                <EyeOff className="size-4" />
                {c.ctaCaviarder}
              </LinkButton>
              {fuite && (
                <Button variant="ghost" onClick={copier}>
                  {copie ? <Check className="size-4" /> : <Copy className="size-4" />}
                  {copie ? c.copie : c.ctaPartager}
                </Button>
              )}
              <Button
                variant="ghost"
                onClick={() => {
                  setEtat('idle')
                  setRapport(null)
                  setApercu(null)
                }}
              >
                <RefreshCw className="size-4" />
                {c.recommencer}
              </Button>
            </div>
          </div>
        )}
      </section>

      <section className="border-y border-ink-900/8 bg-vellum-100/60">
        <div className="mx-auto w-full max-w-4xl px-4 py-16 md:py-20">
          <div className="space-y-10">
            {t.sections.map((s) => (
              <article key={s.heading}>
                <h2 className="font-display text-2xl font-semibold text-ink-900">{s.heading}</h2>
                <p className="mt-3 leading-relaxed text-ink-500">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4 py-16 md:py-20">
        <div className="space-y-8">
          {t.questions.map((q) => (
            <article key={q.heading}>
              <h2 className="font-display text-xl font-semibold text-ink-900">{q.heading}</h2>
              <p className="mt-2 leading-relaxed text-ink-500">{q.body}</p>
            </article>
          ))}
        </div>
      </section>

      <SoutienEncart />
    </>
  )
}
