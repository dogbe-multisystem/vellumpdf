import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FormInput } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, loadPdf, readFileBytes, savePdf } from '../../lib/pdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { messageCaracteresRemplaces, preparerPoliceFormulaire } from '../../lib/filigrane'
import { messageTelechargementPolice, useBesoinsPolicesTexte } from '../../lib/annonce-polices'
import { AnnoncePolices } from '../../components/AnnoncePolices'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  ResultPanel,
  SelectField,
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('formulaire')!

/**
 * Types de champs que l'outil sait présenter. Les boutons et les champs de
 * signature existent aussi dans les PDF, mais ils ne se « remplissent » pas au
 * clavier : on les ignore plutôt que d'afficher une case inerte.
 */
type FieldKind = 'text' | 'multiline' | 'checkbox' | 'radio' | 'dropdown' | 'optionlist'

interface FieldDesc {
  name: string
  kind: FieldKind
  readOnly: boolean
  /** Choix proposés, pour les boutons radio et les listes. */
  options?: string[]
  maxLength?: number
}

type FieldValue = string | boolean

interface Copy {
  dropLabel: string
  dropHint: string
  fileInfo: (fields: number) => string
  noFieldsTitle: string
  noFieldsBody: string
  noFieldsLink: string
  xfaError: string
  readOnlyBadge: string
  emptyOption: string
  lockLabel: string
  lockHint: string
  fillButton: string
  busyMessage: string
  ignoredNote: (names: string) => string
  errorEncrypted: string
  errorReadFailed: string
  errorFillFailed: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre formulaire PDF ici',
    dropHint: 'Formulaire administratif, contrat, questionnaire — PDF',
    fileInfo: (fields) => `${fields} champ${fields > 1 ? 's' : ''} détecté${fields > 1 ? 's' : ''}`,
    noFieldsTitle: 'Ce PDF ne contient aucun champ de formulaire',
    noFieldsBody:
      'Le document n’a pas de champs remplissables : c’est une simple page, pas un formulaire interactif. Pour écrire par-dessus, utilisez plutôt l’outil d’annotation.',
    noFieldsLink: 'Annoter ce PDF',
    xfaError:
      'Ce formulaire utilise la technologie XFA d’Adobe LiveCycle, que seul Adobe Acrobat sait remplir. VellumPDF ne peut pas le traiter sans envoyer votre document ailleurs, ce que nous ne ferons pas.',
    readOnlyBadge: 'Lecture seule',
    emptyOption: '— Aucun choix —',
    lockLabel: 'Verrouiller les champs après remplissage',
    lockHint:
      'Le formulaire devient un document figé : plus personne ne pourra modifier les réponses. À cocher avant d’envoyer un formulaire rempli.',
    fillButton: 'Remplir et télécharger',
    busyMessage: 'Remplissage du formulaire…',
    ignoredNote: (names) => `Champs non modifiables, laissés tels quels : ${names}.`,
    errorEncrypted:
      'Ce fichier est protégé par mot de passe. Déverrouillez-le d’abord, puis revenez ici.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorFillFailed: 'Impossible de remplir ce formulaire.',
  },
  de: {
    dropLabel: 'PDF-Formular hier ablegen',
    dropHint: 'Behördenformular, Vertrag, Fragebogen — PDF',
    fileInfo: (fields) => `${fields} Feld${fields > 1 ? 'er' : ''} erkannt`,
    noFieldsTitle: 'Dieses PDF enthält keine Formularfelder',
    noFieldsBody:
      'Das Dokument hat keine ausfüllbaren Felder: Es ist eine gewöhnliche Seite, kein interaktives Formular. Um darüber zu schreiben, verwenden Sie besser das Kommentarwerkzeug.',
    noFieldsLink: 'Dieses PDF kommentieren',
    xfaError:
      'Dieses Formular verwendet die XFA-Technologie von Adobe LiveCycle, die nur Adobe Acrobat ausfüllen kann. VellumPDF könnte es nur verarbeiten, indem es Ihr Dokument weitergibt — und das tun wir nicht.',
    readOnlyBadge: 'Schreibgeschützt',
    emptyOption: '— Keine Auswahl —',
    lockLabel: 'Felder nach dem Ausfüllen sperren',
    lockHint:
      'Das Formular wird zu einem festen Dokument: Niemand kann die Antworten mehr ändern. Vor dem Versand eines ausgefüllten Formulars zu aktivieren.',
    fillButton: 'Ausfüllen und herunterladen',
    busyMessage: 'Formular wird ausgefüllt…',
    ignoredNote: (names) => `Nicht änderbare Felder, unverändert übernommen: ${names}.`,
    errorEncrypted:
      'Diese Datei ist passwortgeschützt. Entsperren Sie sie zuerst und kommen Sie dann hierher zurück.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorFillFailed: 'Dieses Formular kann nicht ausgefüllt werden.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo modulo PDF',
    dropHint: 'Modulo amministrativo, contratto, questionario — PDF',
    fileInfo: (fields) => `${fields} camp${fields > 1 ? 'i rilevati' : 'o rilevato'}`,
    noFieldsTitle: 'Questo PDF non contiene alcun campo modulo',
    noFieldsBody:
      'Il documento non ha campi compilabili: è una semplice pagina, non un modulo interattivo. Per scrivere sopra, utilizzi piuttosto lo strumento di annotazione.',
    noFieldsLink: 'Annotare questo PDF',
    xfaError:
      'Questo modulo utilizza la tecnologia XFA di Adobe LiveCycle, che solo Adobe Acrobat sa compilare. VellumPDF potrebbe trattarlo unicamente inviando il Suo documento altrove, cosa che non faremo.',
    readOnlyBadge: 'Sola lettura',
    emptyOption: '— Nessuna scelta —',
    lockLabel: 'Bloccare i campi dopo la compilazione',
    lockHint:
      'Il modulo diventa un documento fisso: nessuno potrà più modificare le risposte. Da attivare prima di inviare un modulo compilato.',
    fillButton: 'Compilare e scaricare',
    busyMessage: 'Compilazione del modulo in corso…',
    ignoredNote: (names) => `Campi non modificabili, lasciati invariati: ${names}.`,
    errorEncrypted: 'Questo file è protetto da password. Lo sblocchi prima, poi ritorni qui.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorFillFailed: 'Impossibile compilare questo modulo.',
  },
  en: {
    dropLabel: 'Drop your PDF form here',
    dropHint: 'Administrative form, contract, questionnaire — PDF',
    fileInfo: (fields) => `${fields} field${fields > 1 ? 's' : ''} detected`,
    noFieldsTitle: 'This PDF contains no form fields',
    noFieldsBody:
      'The document has no fillable fields: it’s a plain page, not an interactive form. To write over it instead, use the annotation tool.',
    noFieldsLink: 'Annotate this PDF',
    xfaError:
      'This form uses Adobe LiveCycle’s XFA technology, which only Adobe Acrobat can fill in. VellumPDF cannot process it without sending your document elsewhere, which we will not do.',
    readOnlyBadge: 'Read-only',
    emptyOption: '— No selection —',
    lockLabel: 'Lock the fields after filling in',
    lockHint:
      'The form becomes a fixed document: no one will be able to change the answers anymore. Check this before sending a completed form.',
    fillButton: 'Fill in and download',
    busyMessage: 'Filling in the form…',
    ignoredNote: (names) => `Fields that cannot be edited, left as is: ${names}.`,
    errorEncrypted: 'This file is password-protected. Unlock it first, then come back here.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorFillFailed: 'This form cannot be filled in.',
  },
  es: {
    dropLabel: 'Suelte aquí su formulario PDF',
    dropHint: 'Formulario administrativo, contrato, cuestionario — PDF',
    fileInfo: (fields) => `${fields} campo${fields !== 1 ? 's' : ''} detectado${fields !== 1 ? 's' : ''}`,
    noFieldsTitle: 'Este PDF no contiene ningún campo de formulario',
    noFieldsBody:
      'El documento no tiene campos rellenables: es una simple página, no un formulario interactivo. Para escribir encima, utilice más bien la herramienta de anotación.',
    noFieldsLink: 'Anotar este PDF',
    xfaError:
      'Este formulario utiliza la tecnología XFA de Adobe LiveCycle, que solo Adobe Acrobat sabe rellenar. VellumPDF no puede procesarlo sin enviar su documento a otro lugar, algo que no haremos.',
    readOnlyBadge: 'Solo lectura',
    emptyOption: '— Ninguna opción —',
    lockLabel: 'Bloquear los campos después de rellenar',
    lockHint:
      'El formulario se convierte en un documento fijo: nadie podrá modificar ya las respuestas. Actívelo antes de enviar un formulario relleno.',
    fillButton: 'Rellenar y descargar',
    busyMessage: 'Rellenando el formulario…',
    ignoredNote: (names) => `Campos no modificables, dejados tal cual: ${names}.`,
    errorEncrypted:
      'Este archivo está protegido por contraseña. Desbloquéelo primero y vuelva aquí.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trate de un archivo válido.',
    errorFillFailed: 'No se puede rellenar este formulario.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu formulário PDF',
    dropHint: 'Formulário administrativo, contrato, questionário — PDF',
    fileInfo: (fields) => `${fields} ${fields !== 1 ? 'campos detectados' : 'campo detectado'}`,
    noFieldsTitle: 'Este PDF não contém nenhum campo de formulário',
    noFieldsBody:
      'O documento não tem campos preenchíveis: é uma página simples, não um formulário interativo. Para escrever por cima, use a ferramenta de anotação.',
    noFieldsLink: 'Anotar este PDF',
    xfaError:
      'Este formulário usa a tecnologia XFA do Adobe LiveCycle, que somente o Adobe Acrobat consegue preencher. O VellumPDF não pode processá-lo sem enviar o seu documento para outro lugar, algo que não faremos.',
    readOnlyBadge: 'Somente leitura',
    emptyOption: '— Nenhuma opção —',
    lockLabel: 'Bloquear os campos após o preenchimento',
    lockHint:
      'O formulário se torna um documento fixo: ninguém poderá mais modificar as respostas. Ative antes de enviar um formulário preenchido.',
    fillButton: 'Preencher e baixar',
    busyMessage: 'Preenchendo o formulário…',
    ignoredNote: (names) => `Campos não modificáveis, deixados como estão: ${names}.`,
    errorEncrypted:
      'Este arquivo está protegido por senha. Desbloqueie-o primeiro e volte aqui.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorFillFailed: 'Não foi possível preencher este formulário.',
  },
  hi: {
    dropLabel: 'अपना PDF फ़ॉर्म यहाँ छोड़ें',
    dropHint: 'प्रशासनिक फ़ॉर्म, अनुबंध, प्रश्नावली — PDF',
    fileInfo: (fields) => `${fields} फ़ील्ड मिले`,
    noFieldsTitle: 'इस PDF में कोई फ़ॉर्म फ़ील्ड नहीं है',
    noFieldsBody:
      'दस्तावेज़ में भरने योग्य फ़ील्ड नहीं हैं: यह सिर्फ़ एक सादा पृष्ठ है, इंटरैक्टिव फ़ॉर्म नहीं। ऊपर से लिखने के लिए एनोटेशन टूल इस्तेमाल करें।',
    noFieldsLink: 'इस PDF पर एनोटेशन करें',
    xfaError:
      'यह फ़ॉर्म Adobe LiveCycle की XFA तकनीक पर बना है, जिसे सिर्फ़ Adobe Acrobat भर सकता है। VellumPDF आपके दस्तावेज़ को कहीं और भेजे बिना इसे प्रोसेस नहीं कर सकता, और हम ऐसा नहीं करेंगे।',
    readOnlyBadge: 'सिर्फ़ पढ़ने के लिए',
    emptyOption: '— कोई विकल्प नहीं —',
    lockLabel: 'भरने के बाद फ़ील्ड लॉक करें',
    lockHint:
      'फ़ॉर्म एक स्थिर दस्तावेज़ बन जाता है: फिर कोई उत्तर नहीं बदल पाएगा। भरा हुआ फ़ॉर्म भेजने से पहले इसे चुनें।',
    fillButton: 'भरें और डाउनलोड करें',
    busyMessage: 'फ़ॉर्म भरा जा रहा है…',
    ignoredNote: (names) => `जो फ़ील्ड बदले नहीं जा सकते, वे जस के तस छोड़े गए: ${names}।`,
    errorEncrypted:
      'यह फ़ाइल पासवर्ड से सुरक्षित है। पहले इसे अनलॉक करें, फिर यहाँ लौटें।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorFillFailed: 'यह फ़ॉर्म भरा नहीं जा सका।',
  },
  ar: {
    dropLabel: 'أفلت نموذج PDF هنا',
    dropHint: 'نموذج إداري أو عقد أو استبيان — PDF',
    fileInfo: (fields) => `الحقول المكتشفة: ${fields}`,
    noFieldsTitle: 'لا يحتوي ملف PDF هذا على أي حقل نموذج',
    noFieldsBody:
      'لا تحتوي الوثيقة على حقول قابلة للتعبئة: إنها صفحة عادية، وليست نموذجًا تفاعليًا. للكتابة فوقها، استخدم بدلًا من ذلك أداة التعليق.',
    noFieldsLink: 'التعليق على ملف PDF هذا',
    xfaError:
      'يستخدم هذا النموذج تقنية XFA من Adobe LiveCycle، التي لا يستطيع تعبئتها سوى Adobe Acrobat. ولا يستطيع VellumPDF معالجته من دون إرسال مستندك إلى مكان آخر، وهذا ما لن نفعله.',
    readOnlyBadge: 'للقراءة فقط',
    emptyOption: '— لا اختيار —',
    lockLabel: 'قفل الحقول بعد التعبئة',
    lockHint:
      'يصبح النموذج مستندًا مثبّتًا: لن يستطيع أحد تعديل الإجابات بعد ذلك. حدّد هذا الخيار قبل إرسال نموذج معبّأ.',
    fillButton: 'تعبئة وتنزيل',
    busyMessage: 'جارٍ تعبئة النموذج…',
    ignoredNote: (names) => `حقول غير قابلة للتعديل، تُركت كما هي: ${names}.`,
    errorEncrypted:
      'هذا الملف محمي بكلمة مرور. أزل الحماية أولًا ثم عُد إلى هنا.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorFillFailed: 'تعذّرت تعبئة هذا النموذج.',
  },
  th: {
    dropLabel: 'วางแบบฟอร์ม PDF ของคุณที่นี่',
    dropHint: 'แบบฟอร์มราชการ สัญญา แบบสอบถาม — PDF',
    fileInfo: (fields) => `ตรวจพบ ${fields} ช่อง`,
    noFieldsTitle: 'PDF นี้ไม่มีช่องแบบฟอร์ม',
    noFieldsBody:
      'เอกสารนี้ไม่มีช่องที่กรอกได้ เป็นเพียงหน้าธรรมดา ไม่ใช่แบบฟอร์มโต้ตอบ หากต้องการเขียนทับ ให้ใช้เครื่องมือใส่คำอธิบายประกอบแทน',
    noFieldsLink: 'ใส่คำอธิบายประกอบ PDF นี้',
    xfaError:
      'แบบฟอร์มนี้ใช้เทคโนโลยี XFA ของ Adobe LiveCycle ซึ่งมีเพียง Adobe Acrobat เท่านั้นที่กรอกได้ VellumPDF ประมวลผลไม่ได้หากไม่ส่งเอกสารของคุณไปที่อื่น ซึ่งเราจะไม่ทำ',
    readOnlyBadge: 'อ่านอย่างเดียว',
    emptyOption: '— ไม่เลือก —',
    lockLabel: 'ล็อกช่องหลังกรอกเสร็จ',
    lockHint:
      'แบบฟอร์มจะกลายเป็นเอกสารที่ตรึงไว้ ไม่มีใครแก้ไขคำตอบได้อีก ควรเลือกก่อนส่งแบบฟอร์มที่กรอกแล้ว',
    fillButton: 'กรอกและดาวน์โหลด',
    busyMessage: 'กำลังกรอกแบบฟอร์ม…',
    ignoredNote: (names) => `ช่องที่แก้ไขไม่ได้ คงไว้ตามเดิม: ${names}`,
    errorEncrypted:
      'ไฟล์นี้ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อน แล้วกลับมาที่นี่',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorFillFailed: 'กรอกแบบฟอร์มนี้ไม่ได้',
  },
  ja: {
    dropLabel: 'ここにPDFフォームをドロップ',
    dropHint: '行政の書式、契約書、アンケートなど — PDF',
    fileInfo: (fields) => `検出された項目：${fields}個`,
    noFieldsTitle: 'このPDFにはフォーム項目がありません',
    noFieldsBody:
      'このドキュメントには、入力できる項目がありません。インタラクティブなフォームではなく、ふつうのページです。上から文字を書き込むには、注釈ツールを使ってください。',
    noFieldsLink: 'このPDFに注釈を追加',
    xfaError:
      'このフォームは、Adobe LiveCycleのXFA技術を使っており、Adobe Acrobatでしか入力できません。VellumPDFでは、ドキュメントを別の場所に送信しない限り処理できません。それは行いません。',
    readOnlyBadge: '読み取り専用',
    emptyOption: '— 選択なし —',
    lockLabel: '入力後に項目をロックする',
    lockHint:
      'フォームが固定されたドキュメントになり、誰も回答を変更できなくなります。入力済みのフォームを送る前に有効にしてください。',
    fillButton: '入力してダウンロード',
    busyMessage: 'フォームに入力しています…',
    ignoredNote: (names) => `変更できない項目は、そのままにしました：${names}。`,
    errorEncrypted:
      'このファイルはパスワードで保護されています。先にロックを解除してから、ここに戻ってください。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorFillFailed: 'このフォームに入力できませんでした。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Вашу PDF-форму',
    dropHint: 'Адміністративна форма, договір, анкета: PDF',
    fileInfo: (fields) => `Виявлено полів: ${fields}`,
    noFieldsTitle: 'У цьому PDF немає жодного поля форми',
    noFieldsBody:
      'У документі немає полів, які можна заповнити: це проста сторінка, а не інтерактивна форма. Щоб писати поверх, скористайтеся інструментом анотацій.',
    noFieldsLink: 'Зробити примітки в цьому PDF',
    xfaError:
      'Ця форма використовує технологію XFA від Adobe LiveCycle, яку може заповнити лише Adobe Acrobat. VellumPDF не може обробити її, не надіславши Ваш документ кудись в інше місце, а ми цього не робитимемо.',
    readOnlyBadge: 'Лише для читання',
    emptyOption: '— Жодного варіанта —',
    lockLabel: 'Заблокувати поля після заповнення',
    lockHint:
      'Форма стає фіксованим документом: ніхто більше не зможе змінити відповіді. Увімкніть перед надсиланням заповненої форми.',
    fillButton: 'Заповнити й завантажити',
    busyMessage: 'Заповнення форми…',
    ignoredNote: (names) => `Поля, які не можна змінити, залишено як є: ${names}.`,
    errorEncrypted:
      'Цей файл захищено паролем. Спершу зніміть захист і поверніться сюди.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorFillFailed: 'Не вдалося заповнити цю форму.',
  },
  ko: {
    dropLabel: 'PDF 양식을 여기에 놓으세요',
    dropHint: '행정 서식, 계약서, 설문지 — PDF',
    fileInfo: (fields) => `감지된 필드 ${fields}개`,
    noFieldsTitle: '이 PDF에는 양식 필드가 없습니다',
    noFieldsBody:
      '문서에 입력 가능한 필드가 없습니다. 대화형 양식이 아니라 일반 페이지입니다. 위에 글을 쓰려면 주석 도구를 사용하세요.',
    noFieldsLink: '이 PDF에 주석 달기',
    xfaError:
      '이 양식은 Adobe LiveCycle의 XFA 기술을 사용하며, Adobe Acrobat에서만 작성할 수 있습니다. VellumPDF는 문서를 다른 곳으로 보내지 않고는 이를 처리할 수 없으며, 저희는 그렇게 하지 않습니다.',
    readOnlyBadge: '읽기 전용',
    emptyOption: '— 선택 항목 없음 —',
    lockLabel: '작성 후 필드 잠그기',
    lockHint:
      '양식이 고정된 문서가 되어 아무도 답변을 수정할 수 없게 됩니다. 작성한 양식을 보내기 전에 켜세요.',
    fillButton: '작성하고 내려받기',
    busyMessage: '양식을 작성하는 중…',
    ignoredNote: (names) => `수정할 수 없는 필드는 그대로 두었습니다: ${names}.`,
    errorEncrypted:
      '이 파일은 비밀번호로 보호되어 있습니다. 먼저 잠금을 해제한 뒤 다시 이곳으로 오세요.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorFillFailed: '이 양식을 작성할 수 없습니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда вашу PDF-форму',
    dropHint: 'Административная форма, договор, анкета — PDF',
    fileInfo: (fields) => `Обнаружено полей: ${fields}`,
    noFieldsTitle: 'В этом PDF нет полей формы',
    noFieldsBody:
      'В документе нет заполняемых полей: это обычная страница, а не интерактивная форма. Чтобы писать поверх, воспользуйтесь инструментом аннотирования.',
    noFieldsLink: 'Аннотировать этот PDF',
    xfaError:
      'Эта форма использует технологию XFA от Adobe LiveCycle, которую умеет заполнять только Adobe Acrobat. VellumPDF не может обработать её, не отправив ваш документ куда-то ещё, а мы этого не сделаем.',
    readOnlyBadge: 'Только чтение',
    emptyOption: '— Не выбрано —',
    lockLabel: 'Заблокировать поля после заполнения',
    lockHint:
      'Форма становится зафиксированным документом: никто больше не сможет изменить ответы. Отметьте это перед отправкой заполненной формы.',
    fillButton: 'Заполнить и скачать',
    busyMessage: 'Заполнение формы…',
    ignoredNote: (names) => `Неизменяемые поля оставлены как есть: ${names}.`,
    errorEncrypted:
      'Этот файл защищён паролем. Сначала снимите защиту, затем вернитесь сюда.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorFillFailed: 'Не удалось заполнить эту форму.',
  },
  zh: {
    dropLabel: '请把您的 PDF 表单放到这里',
    dropHint: '行政表格、合同、问卷——PDF',
    fileInfo: (fields) => `检测到 ${fields} 个字段`,
    noFieldsTitle: '此 PDF 不包含任何表单字段',
    noFieldsBody:
      '此文档没有可填写的字段：它只是一页普通的页面，而不是交互式表单。如果要在页面上书写，请改用批注工具。',
    noFieldsLink: '批注此 PDF',
    xfaError:
      '此表单使用的是 Adobe LiveCycle 的 XFA 技术，只有 Adobe Acrobat 才能填写。VellumPDF 若要处理它，就必须把您的文档发送到别处，而我们不会这样做。',
    readOnlyBadge: '只读',
    emptyOption: '— 未选择 —',
    lockLabel: '填写后锁定字段',
    lockHint:
      '表单会变成定稿的文档：任何人都无法再修改答案。发送已填写的表单之前，请勾选此项。',
    fillButton: '填写并下载',
    busyMessage: '正在填写表单…',
    ignoredNote: (names) => `以下字段不可修改，已保持原样：${names}。`,
    errorEncrypted:
      '此文件受密码保护。请先将其解除密码，然后再回到这里。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorFillFailed: '无法填写此表单。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój formularz PDF',
    dropHint: 'Formularz urzędowy, umowa, ankieta — PDF',
    fileInfo: (fields) => (fields === 1 ? `${fields} wykryte pole` : fields % 10 >= 2 && fields % 10 <= 4 && !(fields % 100 >= 12 && fields % 100 <= 14) ? `${fields} wykryte pola` : `${fields} wykrytych pól`),
    noFieldsTitle: 'Ten plik PDF nie zawiera żadnego pola formularza',
    noFieldsBody:
      'Dokument nie ma pól do wypełnienia: to zwykła strona, a nie formularz interaktywny. Aby pisać na wierzchu, użyj narzędzia do adnotacji.',
    noFieldsLink: 'Dodaj adnotacje do tego pliku PDF',
    xfaError:
      'Ten formularz wykorzystuje technologię XFA Adobe LiveCycle, którą potrafi wypełnić tylko Adobe Acrobat. VellumPDF nie może go przetworzyć bez wysłania Twojego dokumentu gdzie indziej, a tego nie zrobimy.',
    readOnlyBadge: 'Tylko do odczytu',
    emptyOption: '— Brak opcji —',
    lockLabel: 'Zablokuj pola po wypełnieniu',
    lockHint:
      'Formularz staje się dokumentem trwałym: nikt nie będzie już mógł zmienić odpowiedzi. Włącz to przed wysłaniem wypełnionego formularza.',
    fillButton: 'Wypełnij i pobierz',
    busyMessage: 'Wypełnianie formularza…',
    ignoredNote: (names) => `Pola niemodyfikowalne, pozostawione bez zmian: ${names}.`,
    errorEncrypted:
      'Ten plik jest zabezpieczony hasłem. Najpierw go odblokuj, a potem wróć tutaj.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorFillFailed: 'Nie udało się wypełnić tego formularza.',
  },
  tr: {
    dropLabel: 'PDF formunuzu buraya bırakın',
    dropHint: 'İdari form, sözleşme, anket — PDF',
    fileInfo: (fields) => `${fields} alan tespit edildi`,
    noFieldsTitle: 'Bu PDF hiçbir form alanı içermiyor',
    noFieldsBody:
      'Belgede doldurulabilir alan yok: bu, etkileşimli bir form değil, sade bir sayfa. Üzerine yazmak için not ekleme aracını kullanın.',
    noFieldsLink: 'Bu PDF’e not ekle',
    xfaError:
      'Bu form, yalnızca Adobe Acrobat’ın doldurabildiği Adobe LiveCycle XFA teknolojisini kullanıyor. VellumPDF, belgenizi başka bir yere göndermeden bunu işleyemez — bunu yapmayacağız.',
    readOnlyBadge: 'Salt okunur',
    emptyOption: '— Seçenek yok —',
    lockLabel: 'Doldurduktan sonra alanları kilitle',
    lockHint:
      'Form sabit bir belgeye dönüşür: artık kimse yanıtları değiştiremez. Doldurulmuş bir formu göndermeden önce etkinleştirin.',
    fillButton: 'Doldur ve indir',
    busyMessage: 'Form dolduruluyor…',
    ignoredNote: (names) => `Değiştirilemeyen ve olduğu gibi bırakılan alanlar: ${names}.`,
    errorEncrypted:
      'Bu dosya parola korumalı. Önce kilidini açın ve buraya geri dönün.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorFillFailed: 'Bu form doldurulamadı.',
  },
  id: {
    dropLabel: 'Letakkan formulir PDF Anda di sini',
    dropHint: 'Formulir administratif, kontrak, kuesioner — PDF',
    fileInfo: (fields) => `${fields} bidang terdeteksi`,
    noFieldsTitle: 'PDF ini tidak berisi bidang formulir apa pun',
    noFieldsBody:
      'Dokumen ini tidak memiliki bidang yang dapat diisi: ini hanyalah halaman biasa, bukan formulir interaktif. Untuk menulis di atasnya, gunakan alat anotasi.',
    noFieldsLink: 'Beri anotasi pada PDF ini',
    xfaError:
      'Formulir ini menggunakan teknologi XFA dari Adobe LiveCycle, yang hanya dapat diisi oleh Adobe Acrobat. VellumPDF tidak dapat memprosesnya tanpa mengirim dokumen Anda ke tempat lain, dan itu tidak akan kami lakukan.',
    readOnlyBadge: 'Hanya baca',
    emptyOption: '— Tidak ada pilihan —',
    lockLabel: 'Kunci bidang setelah pengisian',
    lockHint:
      'Formulir akan menjadi dokumen tetap: tidak ada lagi yang dapat mengubah jawabannya. Aktifkan sebelum mengirim formulir yang sudah diisi.',
    fillButton: 'Isi dan unduh',
    busyMessage: 'Mengisi formulir…',
    ignoredNote: (names) => `Bidang yang tidak dapat diubah, dibiarkan apa adanya: ${names}.`,
    errorEncrypted:
      'Berkas ini dilindungi kata sandi. Buka kuncinya terlebih dahulu, lalu kembali ke sini.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas tersebut valid.',
    errorFillFailed: 'Formulir ini tidak dapat diisi.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF-formulier naartoe',
    dropHint: 'Administratief formulier, contract, vragenlijst — PDF',
    fileInfo: (fields) => `${fields} ${fields !== 1 ? 'velden gedetecteerd' : 'veld gedetecteerd'}`,
    noFieldsTitle: 'Deze PDF bevat geen enkel formulierveld',
    noFieldsBody:
      'Het document heeft geen invulbare velden: het is een eenvoudige pagina, geen interactief formulier. Gebruik de annotatietool om erover heen te schrijven.',
    noFieldsLink: 'Deze PDF annoteren',
    xfaError:
      'Dit formulier gebruikt de XFA-technologie van Adobe LiveCycle, die alleen Adobe Acrobat kan invullen. VellumPDF kan het niet verwerken zonder uw document naar elders te sturen, en dat doen wij niet.',
    readOnlyBadge: 'Alleen-lezen',
    emptyOption: '— Geen optie —',
    lockLabel: 'Velden vergrendelen na het invullen',
    lockHint:
      'Het formulier wordt een vast document: niemand kan de antwoorden nog wijzigen. Schakel dit in voordat u een ingevuld formulier verstuurt.',
    fillButton: 'Invullen en downloaden',
    busyMessage: 'Formulier wordt ingevuld…',
    ignoredNote: (names) => `Niet-wijzigbare velden, ongewijzigd gelaten: ${names}.`,
    errorEncrypted:
      'Dit bestand is met een wachtwoord beveiligd. Ontgrendel het eerst en kom hierna terug.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorFillFailed: 'Dit formulier kan niet worden ingevuld.',
  },
  vi: {
    dropLabel: 'Thả biểu mẫu PDF của bạn vào đây',
    dropHint: 'Biểu mẫu hành chính, hợp đồng, bảng câu hỏi — PDF',
    fileInfo: (fields) => `Đã phát hiện ${fields} trường`,
    noFieldsTitle: 'Tệp PDF này không chứa trường biểu mẫu nào',
    noFieldsBody:
      'Tài liệu không có trường nào để điền: đây là một trang thông thường, không phải biểu mẫu tương tác. Để viết đè lên, hãy dùng công cụ chú thích.',
    noFieldsLink: 'Chú thích tệp PDF này',
    xfaError:
      'Biểu mẫu này sử dụng công nghệ XFA của Adobe LiveCycle, mà chỉ Adobe Acrobat mới điền được. VellumPDF không thể xử lý mà không gửi tài liệu của bạn ra bên ngoài, điều mà chúng tôi sẽ không làm.',
    readOnlyBadge: 'Chỉ đọc',
    emptyOption: '— Không có lựa chọn —',
    lockLabel: 'Khóa các trường sau khi điền',
    lockHint:
      'Biểu mẫu trở thành tài liệu cố định: không ai còn có thể sửa các câu trả lời. Hãy chọn mục này trước khi gửi một biểu mẫu đã điền.',
    fillButton: 'Điền và tải xuống',
    busyMessage: 'Đang điền biểu mẫu…',
    ignoredNote: (names) => `Các trường không thể chỉnh sửa, được giữ nguyên: ${names}.`,
    errorEncrypted: 'Tệp này được bảo vệ bằng mật khẩu. Hãy mở khóa trước, rồi quay lại đây.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra đây là tệp hợp lệ.',
    errorFillFailed: 'Không thể điền biểu mẫu này.',
  },
}

export default function FillForm() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [fields, setFields] = useState<FieldDesc[]>([])
  const [values, setValues] = useState<Record<string, FieldValue>>({})
  const [lock, setLock] = useState(false)
  const [ignored, setIgnored] = useState<string[]>([])
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [progress, setProgress] = useState('')
  const [avertissementPolice, setAvertissementPolice] = useState('')

  const openFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    try {
      const { PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup, PDFTextField } =
        await chargerPdfLib()
      const doc = await loadPdf(await readFileBytes(f))
      const form = doc.getForm()

      // Les formulaires XFA n'ont pas de champs AcroForm exploitables : les
      // détecter tôt évite d'afficher une page vide sans explication.
      if (form.hasXFA()) {
        setError(t.xfaError)
        return
      }

      const descs: FieldDesc[] = []
      const initial: Record<string, FieldValue> = {}

      for (const field of form.getFields()) {
        const name = field.getName()
        const readOnly = field.isReadOnly()

        if (field instanceof PDFTextField) {
          descs.push({
            name,
            kind: field.isMultiline() ? 'multiline' : 'text',
            readOnly,
            maxLength: field.getMaxLength(),
          })
          initial[name] = field.getText() ?? ''
        } else if (field instanceof PDFCheckBox) {
          descs.push({ name, kind: 'checkbox', readOnly })
          initial[name] = field.isChecked()
        } else if (field instanceof PDFRadioGroup) {
          descs.push({ name, kind: 'radio', readOnly, options: field.getOptions() })
          initial[name] = field.getSelected() ?? ''
        } else if (field instanceof PDFDropdown) {
          descs.push({ name, kind: 'dropdown', readOnly, options: field.getOptions() })
          initial[name] = field.getSelected()[0] ?? ''
        } else if (field instanceof PDFOptionList) {
          descs.push({ name, kind: 'optionlist', readOnly, options: field.getOptions() })
          initial[name] = field.getSelected()[0] ?? ''
        }
        // Boutons et signatures : volontairement ignorés.
      }

      setFields(descs)
      setValues(initial)
      setFile(f)
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
      )
    }
  }

  const reset = () => {
    setFile(null)
    setFields([])
    setValues({})
    setIgnored([])
    setResult(null)
    setError('')
    setLock(false)
    setState('idle')
  }

  const fill = async () => {
    if (!file) return
    setState('working')
    setError('')
    setProgress(t.busyMessage)
    setAvertissementPolice('')
    try {
      const doc = await loadPdf(await readFileBytes(file))
      const form = doc.getForm()
      const rejected: string[] = []

      // Polonais, grec, russe, arabe, hébreu, chinois, japonais, coréen… dans
      // une valeur tapée : une police de remplacement pour tout le
      // formulaire (pdf-lib n'en accepte qu'une par apparence), voir
      // lib/filigrane.ts. Sans elle, PDFDocument.save() régénérerait
      // l'apparence des champs modifiés avec Helvetica et échouerait.
      const textesTapes = fields
        .filter((d) => !d.readOnly && (d.kind === 'text' || d.kind === 'multiline'))
        .map((d) => String(values[d.name] ?? ''))
      const moteurTexte = await preparerPoliceFormulaire(doc, textesTapes, {
        onPolice: (v, recus, tot) => setProgress(recus >= tot ? t.busyMessage : messageTelechargementPolice(lang, v, recus, tot)),
      })
      let remplaces = 0

      for (const desc of fields) {
        if (desc.readOnly) continue
        const value = values[desc.name]
        // Un champ récalcitrant (police absente, structure exotique) ne doit pas
        // faire échouer tout le formulaire : on le signale et on continue.
        try {
          if (desc.kind === 'text' || desc.kind === 'multiline') {
            const assaini = moteurTexte.assainir(String(value ?? ''))
            remplaces += assaini.remplaces
            form.getTextField(desc.name).setText(assaini.texte)
          } else if (desc.kind === 'checkbox') {
            const box = form.getCheckBox(desc.name)
            if (value) box.check()
            else box.uncheck()
          } else if (desc.kind === 'radio') {
            const group = form.getRadioGroup(desc.name)
            if (value) group.select(String(value))
            else group.clear()
          } else if (desc.kind === 'dropdown') {
            const dropdown = form.getDropdown(desc.name)
            if (value) dropdown.select(String(value))
            else dropdown.clear()
          } else {
            const list = form.getOptionList(desc.name)
            if (value) list.select(String(value))
            else list.clear()
          }
        } catch {
          rejected.push(desc.name)
        }
      }

      // Redessine l'apparence des champs texte modifiés avec la police
      // adaptée avant que PDFDocument.save() (ci-dessous) ne le fasse
      // lui-même avec Helvetica — trop tard pour un texte hors WinAnsi.
      if (moteurTexte.policeAlternative) form.updateFieldAppearances(moteurTexte.policeAlternative)

      if (lock) {
        try {
          form.flatten()
        } catch {
          // L'aplatissement échoue quand un champ référence une police absente
          // du document. On régénère alors l'apparence avec une police standard
          // avant de réessayer : le rendu change un peu, mais le document reste
          // exploitable au lieu d'être perdu.
          const { StandardFonts } = await chargerPdfLib()
          const helvetica = await doc.embedFont(StandardFonts.Helvetica)
          form.updateFieldAppearances(helvetica)
          form.flatten()
        }
      }

      if (remplaces > 0) setAvertissementPolice(await messageCaracteresRemplaces(lang))
      setIgnored(rejected)
      setResult(await savePdf(doc))
      setState('done')
    } catch {
      setError(t.errorFillFailed)
      setState('ready')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progress || t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && file) {
    const filename = `${baseName(file.name)}-rempli.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            ignored.length > 0 || avertissementPolice ? (
              <div className="flex max-w-md flex-col items-center gap-1.5">
                {ignored.length > 0 && (
                  <p className="text-xs text-vellum-300">{t.ignoredNote(ignored.join(', '))}</p>
                )}
                {avertissementPolice && <p className="text-xs text-vellum-300">{avertissementPolice}</p>}
              </div>
            ) : undefined
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {!file && (
          <FileDropzone
            accept="application/pdf"
            onFiles={openFile}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && <ErrorNote message={error} />}

        {file && fields.length === 0 && (
          <div className="rounded-2xl border border-ink-900/10 bg-vellum-100/60 px-6 py-8 text-center">
            <p className="font-display text-lg font-semibold text-ink-900">{t.noFieldsTitle}</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-500">
              {t.noFieldsBody}
            </p>
            <Link
              to={withLang('/outils/editer', lang)}
              className="mt-4 inline-block text-sm font-semibold text-gold-600 hover:text-gold-500"
            >
              {t.noFieldsLink}
            </Link>
          </div>
        )}

        {file && fields.length > 0 && (
          <>
            <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <FormInput className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
                <p className="text-xs text-ink-500">{t.fileInfo(fields.length)}</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {fields.map((field) => (
                <FieldInput
                  key={field.name}
                  field={field}
                  value={values[field.name]}
                  onChange={(v) => setValues((prev) => ({ ...prev, [field.name]: v }))}
                  t={t}
                  lang={lang}
                />
              ))}
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3">
              <input
                type="checkbox"
                checked={lock}
                onChange={(e) => setLock(e.target.checked)}
                className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
              />
              <span>
                <span className="text-sm font-semibold text-ink-900">{t.lockLabel}</span>
                <span className="mt-0.5 block text-xs text-ink-500">{t.lockHint}</span>
              </span>
            </label>

            <Button onClick={fill} className="bouton-final self-center">
              {t.fillButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}

/** Rend le bon contrôle selon le type de champ trouvé dans le PDF. */
function FieldInput({
  field,
  value,
  onChange,
  t,
  lang,
}: {
  field: FieldDesc
  value: FieldValue | undefined
  onChange: (v: FieldValue) => void
  t: Copy
  lang: Lang
}) {
  // Polonais, grec, russe, arabe, hébreu, chinois, japonais, coréen… tapé
  // dans un champ texte : annonce avant clic du téléchargement d'une police
  // chinoise/japonaise/coréenne (voir lib/annonce-polices.ts).
  const besoinsPolices = useBesoinsPolicesTexte(
    (field.kind === 'text' || field.kind === 'multiline') && typeof value === 'string' ? value : '',
  )
  const label = (
    <span className="flex items-center gap-2">
      <span className="text-sm font-semibold break-all text-ink-900">{field.name}</span>
      {field.readOnly && (
        <span className="shrink-0 rounded-full bg-ink-900/8 px-2 py-0.5 text-[11px] text-ink-500">
          {t.readOnlyBadge}
        </span>
      )}
    </span>
  )

  if (field.kind === 'checkbox') {
    return (
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={Boolean(value)}
          disabled={field.readOnly}
          onChange={(e) => onChange(e.target.checked)}
          className="size-4 rounded border-ink-900/30 accent-gold-500 disabled:opacity-40"
        />
        {label}
      </label>
    )
  }

  if (field.kind === 'radio' || field.kind === 'dropdown' || field.kind === 'optionlist') {
    return (
      <label className="flex flex-col gap-1.5">
        {label}
        <SelectField
          value={String(value ?? '')}
          disabled={field.readOnly}
          onChange={(e) => onChange(e.target.value)}
          className="w-full disabled:opacity-40"
          options={[
            { value: '', label: t.emptyOption },
            ...(field.options ?? []).map((o) => ({ value: o, label: o })),
          ]}
        />
      </label>
    )
  }

  if (field.kind === 'multiline') {
    return (
      <label className="flex flex-col gap-1.5">
        {label}
        <textarea
          value={String(value ?? '')}
          disabled={field.readOnly}
          maxLength={field.maxLength}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none transition focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30 disabled:opacity-40"
        />
        <AnnoncePolices besoins={besoinsPolices} lang={lang} />
      </label>
    )
  }

  return (
    <label className="flex flex-col gap-1.5">
      {label}
      <TextField
        value={String(value ?? '')}
        disabled={field.readOnly}
        maxLength={field.maxLength}
        onChange={(e) => onChange(e.target.value)}
        className="w-full disabled:opacity-40"
      />
      <AnnoncePolices besoins={besoinsPolices} lang={lang} />
    </label>
  )
}
