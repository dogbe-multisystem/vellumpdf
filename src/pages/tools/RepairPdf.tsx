import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Wrench } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, formatBytes, loadPdf, readFileBytes } from '../../lib/pdf'
import { repairPdf } from '../../lib/qpdf'
import { chargerPdfLib } from '../../lib/bibliotheques'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('reparer')!

/** Nombre de caractères de `stderr` gardés dans le message d'erreur affiché. */
const STDERR_MAX = 320

/** Réduit la sortie qpdf à quelques lignes lisibles, sans jargon superflu. */
function trimStderr(stderr: string): string {
  const lines = stderr
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  const joined = lines.slice(0, 4).join(' ')
  return joined.length > STDERR_MAX ? `${joined.slice(0, STDERR_MAX)}…` : joined
}

interface Copy {
  dropLabel: string
  dropHint: string
  fileInfo: (size: string) => string
  repairButton: string
  busyMessage: string
  pagesRecovered: (n: number) => string
  warningsNote: string
  fallbackNote: string
  errorIntro: string
  errorDetail: (detail: string) => string
  errorHonest: string
  errorGeneric: string
  chooseAnother: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF endommagé ici',
    dropHint: 'Fichier tronqué, mal fermé ou refusé par votre lecteur habituel',
    fileInfo: (size) => `${size} — avant réparation`,
    repairButton: 'Réparer',
    busyMessage: 'Reconstruction du fichier…',
    pagesRecovered: (n) => `${n} page${n > 1 ? 's' : ''} récupérée${n > 1 ? 's' : ''}.`,
    warningsNote:
      'qpdf a signalé quelques anomalies mineures en cours de route, corrigées automatiquement au passage.',
    fallbackNote:
      'Le premier moteur a renoncé ; le second a reconstruit le document à partir des objets encore lisibles. Vérifiez le résultat avant de le diffuser.',
    errorIntro: 'qpdf n’est pas parvenu à reconstruire ce fichier.',
    errorDetail: (detail) => `Message technique : « ${detail} »`,
    errorHonest:
      'Certains PDF sont endommagés au-delà de toute réparation automatique : si les données manquantes sont vraiment perdues, aucun outil ne peut les inventer.',
    errorGeneric: 'La réparation a échoué de façon inattendue. Réessayez, ou avec un autre fichier.',
    chooseAnother: 'Essayer un autre fichier',
  },
  de: {
    dropLabel: 'Beschädigtes PDF hier ablegen',
    dropHint: 'Abgeschnittene, fehlerhaft geschlossene oder vom üblichen Reader abgelehnte Datei',
    fileInfo: (size) => `${size} — vor der Reparatur`,
    repairButton: 'Reparieren',
    busyMessage: 'Datei wird wiederhergestellt…',
    pagesRecovered: (n) => `${n} Seite${n > 1 ? 'n' : ''} gerettet.`,
    warningsNote:
      'qpdf meldete unterwegs einige kleinere Unstimmigkeiten, die dabei automatisch korrigiert wurden.',
    fallbackNote:
      'Der erste Motor gab auf; der zweite hat das Dokument aus den noch lesbaren Objekten wiederaufgebaut. Prüfen Sie das Ergebnis, bevor Sie es weitergeben.',
    errorIntro: 'qpdf konnte diese Datei nicht wiederherstellen.',
    errorDetail: (detail) => `Technische Meldung: «${detail}»`,
    errorHonest:
      'Manche PDF sind über jede automatische Reparatur hinaus beschädigt: Wenn die fehlenden Daten wirklich verloren sind, kann kein Werkzeug sie erfinden.',
    errorGeneric:
      'Die Reparatur ist unerwartet fehlgeschlagen. Versuchen Sie es erneut oder mit einer anderen Datei.',
    chooseAnother: 'Eine andere Datei versuchen',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF danneggiato',
    dropHint: 'File troncato, chiuso in modo scorretto o rifiutato dal Suo lettore abituale',
    fileInfo: (size) => `${size} — prima della riparazione`,
    repairButton: 'Riparare',
    busyMessage: 'Ricostruzione del file in corso…',
    pagesRecovered: (n) => `${n} pagin${n > 1 ? 'e recuperate' : 'a recuperata'}.`,
    warningsNote:
      'qpdf ha segnalato alcune anomalie minori durante il processo, corrette automaticamente.',
    fallbackNote:
      'Il primo motore ha rinunciato; il secondo ha ricostruito il documento a partire dagli oggetti ancora leggibili. Verifichi il risultato prima di diffonderlo.',
    errorIntro: 'qpdf non è riuscito a ricostruire questo file.',
    errorDetail: (detail) => `Messaggio tecnico: «${detail}»`,
    errorHonest:
      'Alcuni PDF sono danneggiati oltre ogni riparazione automatica: se i dati mancanti sono davvero perduti, nessuno strumento può inventarli.',
    errorGeneric:
      'La riparazione è fallita in modo imprevisto. Riprovi, oppure con un altro file.',
    chooseAnother: 'Provare un altro file',
  },
  en: {
    dropLabel: 'Drop your damaged PDF here',
    dropHint: 'A truncated file, one that closed incorrectly, or one your usual reader refuses to open',
    fileInfo: (size) => `${size} — before repair`,
    repairButton: 'Repair',
    busyMessage: 'Rebuilding the file…',
    pagesRecovered: (n) => `${n} page${n > 1 ? 's' : ''} recovered.`,
    warningsNote:
      'qpdf reported a few minor issues along the way, which were corrected automatically.',
    fallbackNote:
      'The first engine gave up; the second rebuilt the document from the objects that were still readable. Check the result before sharing it.',
    errorIntro: 'qpdf could not rebuild this file.',
    errorDetail: (detail) => `Technical message: “${detail}”`,
    errorHonest:
      'Some PDFs are damaged beyond any automatic repair: if the missing data is truly gone, no tool can invent it.',
    errorGeneric: 'The repair failed unexpectedly. Try again, or with a different file.',
    chooseAnother: 'Try a different file',
  },
  es: {
    dropLabel: 'Arrastre aquí su PDF dañado',
    dropHint: 'Archivo truncado, mal cerrado o rechazado por su lector habitual',
    fileInfo: (size) => `${size} — antes de la reparación`,
    repairButton: 'Reparar',
    busyMessage: 'Reconstruyendo el archivo…',
    pagesRecovered: (n) => `${n} página${n !== 1 ? 's' : ''} recuperada${n !== 1 ? 's' : ''}.`,
    warningsNote:
      'qpdf señaló algunas anomalías menores durante el proceso, corregidas automáticamente al vuelo.',
    fallbackNote:
      'El primer motor renunció; el segundo reconstruyó el documento a partir de los objetos que aún se podían leer. Compruebe el resultado antes de difundirlo.',
    errorIntro: 'qpdf no logró reconstruir este archivo.',
    errorDetail: (detail) => `Mensaje técnico: «${detail}»`,
    errorHonest:
      'Algunos PDF están dañados más allá de cualquier reparación automática: si los datos que faltan están realmente perdidos, ninguna herramienta puede inventarlos.',
    errorGeneric: 'La reparación falló de forma inesperada. Vuelva a intentarlo, o con otro archivo.',
    chooseAnother: 'Probar con otro archivo',
  },
  pt: {
    dropLabel: 'Arraste para cá o seu PDF danificado',
    dropHint: 'Arquivo truncado, mal fechado ou recusado pelo seu leitor habitual',
    fileInfo: (size) => `${size} — antes do reparo`,
    repairButton: 'Reparar',
    busyMessage: 'Reconstruindo o arquivo…',
    pagesRecovered: (n) => `${n} ${n !== 1 ? 'páginas recuperadas' : 'página recuperada'}.`,
    warningsNote:
      'O qpdf sinalizou algumas anomalias menores durante o processo, corrigidas automaticamente.',
    fallbackNote:
      'O primeiro motor desistiu; o segundo reconstruiu o documento a partir dos objetos que ainda podiam ser lidos. Verifique o resultado antes de compartilhá-lo.',
    errorIntro: 'O qpdf não conseguiu reconstruir este arquivo.',
    errorDetail: (detail) => `Mensagem técnica: «${detail}»`,
    errorHonest:
      'Alguns PDF estão danificados além de qualquer reparo automático: se os dados que faltam estão realmente perdidos, nenhuma ferramenta pode inventá-los.',
    errorGeneric: 'O reparo falhou de forma inesperada. Tente novamente, ou com outro arquivo.',
    chooseAnother: 'Tentar com outro arquivo',
  },
  hi: {
    dropLabel: 'अपनी क्षतिग्रस्त PDF यहाँ छोड़ें',
    dropHint: 'कटी-फटी, ठीक से बंद न हुई या आपके सामान्य रीडर द्वारा अस्वीकार की गई फ़ाइल',
    fileInfo: (size) => `${size} — मरम्मत से पहले`,
    repairButton: 'रिपेयर करें',
    busyMessage: 'फ़ाइल को फिर से बनाया जा रहा है…',
    pagesRecovered: (n) => `${n} पृष्ठ बचाए गए।`,
    warningsNote:
      'qpdf ने रास्ते में कुछ मामूली गड़बड़ियाँ बताईं, जिन्हें साथ-साथ अपने आप ठीक कर दिया गया।',
    fallbackNote:
      'पहले इंजन ने हार मान ली; दूसरे इंजन ने दस्तावेज़ को उन ऑब्जेक्ट से फिर से बनाया जो अब भी पढ़े जा सकते थे। उसे बाँटने से पहले नतीजा जाँच लें।',
    errorIntro: 'qpdf इस फ़ाइल को फिर से नहीं बना सका।',
    errorDetail: (detail) => `तकनीकी संदेश: “${detail}”`,
    errorHonest:
      'कुछ PDF इतनी क्षतिग्रस्त होती हैं कि किसी भी स्वचालित मरम्मत से ठीक नहीं हो सकतीं: अगर गायब डेटा सचमुच खो गया है, तो कोई टूल उसे गढ़ नहीं सकता।',
    errorGeneric: 'मरम्मत अप्रत्याशित रूप से विफल हो गई। फिर से कोशिश करें, या किसी दूसरी फ़ाइल से।',
    chooseAnother: 'दूसरी फ़ाइल आज़माएँ',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF التالف هنا',
    dropHint: 'ملف مقطوع أو مغلق بشكل خاطئ أو رفضه قارئك المعتاد',
    fileInfo: (size) => `${size} — قبل الإصلاح`,
    repairButton: 'إصلاح',
    busyMessage: 'جارٍ إعادة بناء الملف…',
    pagesRecovered: (n) => `الصفحات المستعادة: ${n}.`,
    warningsNote:
      'أبلغ qpdf عن بعض الشذوذات الطفيفة أثناء العملية، وصُحّحت تلقائيًا في أثنائها.',
    fallbackNote:
      'استسلم المحرك الأول؛ وأعاد الثاني بناء المستند انطلاقًا من الكائنات التي ما زالت مقروءة. تحقق من النتيجة قبل نشرها.',
    errorIntro: 'لم ينجح qpdf في إعادة بناء هذا الملف.',
    errorDetail: (detail) => `رسالة تقنية: «${detail}»`,
    errorHonest:
      'بعض ملفات PDF تالفة إلى حد لا يصلحه أي إصلاح تلقائي: وإذا كانت البيانات الناقصة مفقودة فعلًا، فلا تستطيع أي أداة اختراعها.',
    errorGeneric: 'فشل الإصلاح بشكل غير متوقع. أعد المحاولة، أو جرّب ملفًا آخر.',
    chooseAnother: 'جرّب ملفًا آخر',
  },
  th: {
    dropLabel: 'วาง PDF ที่เสียหายของคุณที่นี่',
    dropHint: 'ไฟล์ที่ขาดหาย ปิดไม่สมบูรณ์ หรือถูกปฏิเสธโดยโปรแกรมอ่านที่คุณใช้อยู่',
    fileInfo: (size) => `${size} — ก่อนซ่อมแซม`,
    repairButton: 'ซ่อมแซม',
    busyMessage: 'กำลังสร้างไฟล์ขึ้นใหม่…',
    pagesRecovered: (n) => `กู้คืนได้ ${n} หน้า`,
    warningsNote:
      'qpdf แจ้งความผิดปกติเล็กน้อยบางอย่างระหว่างทาง ซึ่งแก้ไขอัตโนมัติแล้ว',
    fallbackNote:
      'เอนจินแรกยอมแพ้ เอนจินที่สองจึงสร้างเอกสารขึ้นใหม่จากวัตถุที่ยังอ่านได้ โปรดตรวจสอบผลลัพธ์ก่อนเผยแพร่',
    errorIntro: 'qpdf ไม่สามารถสร้างไฟล์นี้ขึ้นใหม่ได้',
    errorDetail: (detail) => `ข้อความทางเทคนิค: “${detail}”`,
    errorHonest:
      'PDF บางไฟล์เสียหายเกินกว่าจะซ่อมแซมอัตโนมัติได้ หากข้อมูลที่ขาดหายสูญไปจริง ไม่มีเครื่องมือใดสร้างขึ้นมาใหม่ได้',
    errorGeneric: 'การซ่อมแซมล้มเหลวโดยไม่คาดคิด โปรดลองอีกครั้ง หรือลองใช้ไฟล์อื่น',
    chooseAnother: 'ลองไฟล์อื่น',
  },
  ja: {
    dropLabel: 'ここに破損したPDFをドラッグ',
    dropHint: '途中で切れている、閉じ方が不完全、またはいつものビューアーで拒否されるファイル',
    fileInfo: (size) => `${size} — 修復前`,
    repairButton: '修復',
    busyMessage: 'ファイルを再構築しています…',
    pagesRecovered: (n) => `復元されたページ：${n}ページ。`,
    warningsNote:
      '処理の途中で、qpdfがいくつかの軽微な異常を検出し、自動的に修正しました。',
    fallbackNote:
      '1つ目のエンジンは途中で諦め、2つ目のエンジンが、まだ読み取れるオブジェクトからドキュメントを再構築しました。共有する前に、結果をご確認ください。',
    errorIntro: 'qpdfは、このファイルを再構築できませんでした。',
    errorDetail: (detail) => `技術的なメッセージ：「${detail}」`,
    errorHonest:
      '一部のPDFは、自動修復では直せないほど壊れています。失われたデータが本当に消えてしまっている場合、それを作り出せるツールはありません。',
    errorGeneric: '修復が予期せず失敗しました。もう一度、または別のファイルでお試しください。',
    chooseAnother: '別のファイルで試す',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш пошкоджений PDF',
    dropHint: 'Обрізаний файл, неправильно закритий або відхилений Вашим звичайним переглядачем',
    fileInfo: (size) => `${size} — до відновлення`,
    repairButton: 'Відновити',
    busyMessage: 'Відтворення файлу…',
    pagesRecovered: (n) => `Відновлено сторінок: ${n}.`,
    warningsNote:
      'Під час процесу qpdf позначив кілька незначних аномалій, які було виправлено автоматично.',
    fallbackNote:
      'Перший рушій здався; другий відтворив документ із обʼєктів, які ще можна було прочитати. Перевірте результат, перш ніж ним ділитися.',
    errorIntro: 'qpdf не зміг відтворити цей файл.',
    errorDetail: (detail) => `Технічне повідомлення: «${detail}»`,
    errorHonest:
      'Деякі PDF пошкоджені так, що автоматичне відновлення неможливе: якщо відсутні дані справді втрачено, жоден інструмент не може їх вигадати.',
    errorGeneric: 'Відновлення зазнало несподіваної невдачі. Спробуйте ще раз або з іншим файлом.',
    chooseAnother: 'Спробувати з іншим файлом',
  },
  ko: {
    dropLabel: '손상된 PDF를 여기로 끌어다 놓으세요',
    dropHint: '잘렸거나, 제대로 닫히지 않았거나, 평소 사용하는 뷰어가 열지 못하는 파일',
    fileInfo: (size) => `${size} — 복구 전`,
    repairButton: '복구',
    busyMessage: '파일을 다시 만드는 중…',
    pagesRecovered: (n) => `${n}페이지를 복구했습니다.`,
    warningsNote:
      '처리 중에 qpdf가 경미한 이상을 몇 가지 알렸으며, 자동으로 수정되었습니다.',
    fallbackNote:
      '첫 번째 엔진은 포기했고, 두 번째 엔진이 아직 읽을 수 있는 개체에서 문서를 다시 만들었습니다. 공유하기 전에 결과를 확인해 주세요.',
    errorIntro: 'qpdf가 이 파일을 다시 만들지 못했습니다.',
    errorDetail: (detail) => `기술 메시지: 「${detail}」`,
    errorHonest:
      '일부 PDF는 자동 복구로도 어찌할 수 없을 만큼 손상되어 있습니다. 없어진 데이터가 정말로 사라졌다면 어떤 도구도 그것을 만들어 낼 수 없습니다.',
    errorGeneric: '복구가 예기치 않게 실패했습니다. 다시 시도하거나 다른 파일로 시도해 주세요.',
    chooseAnother: '다른 파일로 시도',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш повреждённый PDF',
    dropHint: 'Обрезанный, неправильно закрытый файл или файл, отвергаемый вашей обычной программой просмотра',
    fileInfo: (size) => `${size} — до восстановления`,
    repairButton: 'Восстановить',
    busyMessage: 'Восстановление файла…',
    pagesRecovered: (n) => `Восстановлено страниц: ${n}.`,
    warningsNote:
      'qpdf сообщил о нескольких незначительных аномалиях по ходу работы, которые были автоматически исправлены.',
    fallbackNote:
      'Первый движок отказался; второй собрал документ заново из объектов, которые ещё можно прочитать. Проверьте результат, прежде чем распространять его.',
    errorIntro: 'qpdf не удалось восстановить этот файл.',
    errorDetail: (detail) => `Техническое сообщение: «${detail}»`,
    errorHonest:
      'Некоторые PDF повреждены так, что автоматическое восстановление невозможно: если недостающие данные действительно утрачены, никакой инструмент не сможет их придумать.',
    errorGeneric: 'Восстановление неожиданно завершилось ошибкой. Повторите попытку или попробуйте другой файл.',
    chooseAnother: 'Попробовать другой файл',
  },
  zh: {
    dropLabel: '请把损坏的 PDF 放到这里',
    dropHint: '被截断、未正常关闭，或被您常用的阅读器拒绝的文件',
    fileInfo: (size) => `${size}——修复前`,
    repairButton: '修复',
    busyMessage: '正在重建文件…',
    pagesRecovered: (n) => `已恢复 ${n} 页。`,
    warningsNote:
      'qpdf 在处理过程中报告了一些轻微的异常，并已顺带自动修正。',
    fallbackNote:
      '第一个引擎放弃了；第二个引擎根据仍可读取的对象重建了文档。分发之前，请先检查结果。',
    errorIntro: 'qpdf 未能重建此文件。',
    errorDetail: (detail) => `技术信息：“${detail}”`,
    errorHonest:
      '有些 PDF 的损坏程度已超出任何自动修复的能力：如果缺失的数据确实丢失了，任何工具都无法凭空创造出来。',
    errorGeneric: '修复意外失败。请重试，或换一个文件。',
    chooseAnother: '试试另一个文件',
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój uszkodzony plik PDF',
    dropHint: 'Plik obcięty, źle zamknięty albo odrzucany przez zwykłą przeglądarkę',
    fileInfo: (size) => `${size} — przed naprawą`,
    repairButton: 'Napraw',
    busyMessage: 'Odbudowywanie pliku…',
    pagesRecovered: (n) => (n === 1 ? `Odzyskano 1 stronę.` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `Odzyskano ${n} strony.` : `Odzyskano ${n} stron.`),
    warningsNote:
      'Program qpdf zgłosił kilka drobnych nieprawidłowości w trakcie procesu, poprawionych automatycznie.',
    fallbackNote:
      'Pierwszy silnik poddał się; drugi odbudował dokument na podstawie obiektów, które wciąż dało się odczytać. Sprawdź wynik przed udostępnieniem go.',
    errorIntro: 'Programowi qpdf nie udało się odbudować tego pliku.',
    errorDetail: (detail) => `Komunikat techniczny: „${detail}”`,
    errorHonest:
      'Niektóre pliki PDF są uszkodzone poza możliwością automatycznej naprawy: jeśli brakujące dane są naprawdę utracone, żadne narzędzie nie może ich wymyślić.',
    errorGeneric: 'Naprawa nie powiodła się w nieoczekiwany sposób. Spróbuj ponownie albo z innym plikiem.',
    chooseAnother: 'Spróbuj z innym plikiem',
  },
  tr: {
    dropLabel: 'Bozuk PDF’inizi buraya sürükleyin',
    dropHint: 'Kesilmiş, düzgün kapatılmamış veya olağan okuyucunuz tarafından reddedilen dosya',
    fileInfo: (size) => `${size} — onarımdan önce`,
    repairButton: 'Onar',
    busyMessage: 'Dosya yeniden oluşturuluyor…',
    pagesRecovered: (n) => `${n} sayfa kurtarıldı.`,
    warningsNote:
      'qpdf, işlem sırasında otomatik olarak düzeltilen bazı küçük anormallikler bildirdi.',
    fallbackNote:
      'İlk motor vazgeçti; ikincisi belgeyi hâlâ okunabilen nesnelerden yeniden oluşturdu. Paylaşmadan önce sonucu kontrol edin.',
    errorIntro: 'qpdf bu dosyayı yeniden oluşturamadı.',
    errorDetail: (detail) => `Teknik mesaj: «${detail}»`,
    errorHonest:
      'Bazı PDF’ler her türlü otomatik onarımın ötesinde bozuktur: eksik veriler gerçekten kayıpsa, hiçbir araç bunları icat edemez.',
    errorGeneric: 'Onarım beklenmedik şekilde başarısız oldu. Tekrar deneyin veya başka bir dosyayla deneyin.',
    chooseAnother: 'Başka bir dosyayla dene',
  },
  id: {
    dropLabel: 'Seret PDF Anda yang rusak ke sini',
    dropHint: 'Berkas terpotong, tidak ditutup dengan benar, atau ditolak oleh pembaca biasa Anda',
    fileInfo: (size) => `${size} — sebelum diperbaiki`,
    repairButton: 'Perbaiki',
    busyMessage: 'Membangun ulang berkas…',
    pagesRecovered: (n) => `${n} halaman dipulihkan.`,
    warningsNote:
      'qpdf menandai beberapa anomali kecil selama proses, diperbaiki secara otomatis.',
    fallbackNote:
      'Mesin pertama menyerah; mesin kedua membangun ulang dokumen dari objek yang masih dapat dibaca. Periksa hasilnya sebelum membagikannya.',
    errorIntro: 'qpdf tidak dapat membangun ulang berkas ini.',
    errorDetail: (detail) => `Pesan teknis: «${detail}»`,
    errorHonest:
      'Beberapa PDF rusak di luar batas perbaikan otomatis apa pun: jika data yang hilang benar-benar musnah, tidak ada alat yang dapat menciptakannya.',
    errorGeneric: 'Perbaikan gagal secara tak terduga. Coba lagi, atau dengan berkas lain.',
    chooseAnother: 'Coba dengan berkas lain',
  },
  nl: {
    dropLabel: 'Sleep hier uw beschadigde PDF naartoe',
    dropHint: 'Afgekapt, slecht afgesloten bestand of geweigerd door uw gebruikelijke lezer',
    fileInfo: (size) => `${size} — voor reparatie`,
    repairButton: 'Repareren',
    busyMessage: 'Bestand wordt hersteld…',
    pagesRecovered: (n) => `${n} ${n !== 1 ? 'pagina’s hersteld' : 'pagina hersteld'}.`,
    warningsNote:
      'qpdf heeft tijdens het proces enkele kleine afwijkingen gesignaleerd, die automatisch zijn gecorrigeerd.',
    fallbackNote:
      'De eerste engine gaf het op; de tweede heeft het document opnieuw opgebouwd uit de objecten die nog leesbaar waren. Controleer het resultaat voordat u het deelt.',
    errorIntro: 'qpdf kon dit bestand niet herstellen.',
    errorDetail: (detail) => `Technische melding: “${detail}”`,
    errorHonest:
      'Sommige PDF’s zijn zo beschadigd dat geen enkele automatische reparatie mogelijk is: als de ontbrekende gegevens echt verloren zijn, kan geen enkele tool ze verzinnen.',
    errorGeneric: 'De reparatie is onverwacht mislukt. Probeer het opnieuw, of met een ander bestand.',
    chooseAnother: 'Een ander bestand proberen',
  },
  vi: {
    dropLabel: 'Thả tệp PDF bị hỏng của bạn vào đây',
    dropHint: 'Tệp bị cắt cụt, đóng không đúng cách, hoặc bị trình đọc thường dùng của bạn từ chối',
    fileInfo: (size) => `${size} — trước khi sửa`,
    repairButton: 'Sửa',
    busyMessage: 'Đang dựng lại tệp…',
    pagesRecovered: (n) => `${n} trang đã khôi phục.`,
    warningsNote:
      'qpdf đã báo một vài bất thường nhỏ trong quá trình xử lý, đã được tự động sửa.',
    fallbackNote:
      'Công cụ đầu tiên đã bỏ cuộc; công cụ thứ hai đã dựng lại tài liệu từ các đối tượng vẫn còn đọc được. Hãy kiểm tra kết quả trước khi chia sẻ.',
    errorIntro: 'qpdf không thể dựng lại tệp này.',
    errorDetail: (detail) => `Thông báo kỹ thuật: «${detail}»`,
    errorHonest:
      'Một số tệp PDF bị hỏng vượt quá khả năng sửa chữa tự động: nếu dữ liệu bị thiếu thực sự đã mất, không công cụ nào có thể tạo lại chúng.',
    errorGeneric: 'Việc sửa tệp đã thất bại một cách bất ngờ. Hãy thử lại, hoặc dùng một tệp khác.',
    chooseAnother: 'Thử với một tệp khác',
  },
}

interface Loaded {
  file: File
  bytes: Uint8Array
}

export default function RepairPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [warnings, setWarnings] = useState(false)
  const [fallback, setFallback] = useState(false)
  const [pageCount, setPageCount] = useState<number | null>(null)

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    // Volontairement pas de lecture pdf-lib ici : un fichier cassé y échouerait
    // justement, alors que c'est ce que qpdf doit pouvoir traiter tel quel.
    setLoaded({ file, bytes: await readFileBytes(file) })
    setState('ready')
  }

  const reset = () => {
    setLoaded(null)
    setResult(null)
    setError('')
    setWarnings(false)
    setFallback(false)
    setPageCount(null)
    setState('idle')
  }

  const repair = async () => {
    if (!loaded) return
    setState('working')
    setError('')
    try {
      const res = await repairPdf(loaded.bytes.slice())
      if (res.ok && res.output) {
        setResult(res.output)
        setWarnings(res.code === 3)
        // Purement informatif : si pdf-lib n'arrive pas à relire le résultat
        // fraîchement réparé, on affiche simplement le résultat sans ce détail.
        try {
          const doc = await loadPdf(res.output)
          setPageCount(doc.getPageCount())
        } catch {
          setPageCount(null)
        }
        setState('done')
        return
      }
      // Deuxième moteur. qpdf renonce dès que la table des références croisées
      // est absente, alors que le lecteur de pdf-lib sait parfois repartir des
      // objets encore présents — c'est le cas typique du pointeur `startxref`
      // faussé. Les deux échouent sur des flancs différents : les enchaîner
      // récupère des fichiers qu'aucun des deux ne sauverait seul.
      try {
        const { PDFDocument } = await chargerPdfLib()
        const doc = await PDFDocument.load(loaded.bytes.slice(), {
          throwOnInvalidObject: false,
          ignoreEncryption: true,
        })
        setResult(await doc.save())
        setPageCount(doc.getPageCount())
        setFallback(true)
        setState('done')
        return
      } catch {
        // Les deux moteurs ont renoncé : on affiche l'échec de qpdf, plus
        // parlant que celui de pdf-lib.
      }

      setError(res.stderr ? t.errorDetail(trimStderr(res.stderr)) : t.errorGeneric)
      setState('ready')
    } catch {
      setError(t.errorGeneric)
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

  if (state === 'done' && result && loaded) {
    const filename = `${baseName(loaded.file.name)}-repare.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <p className="max-w-md text-xs text-vellum-300">
              {formatBytes(loaded.bytes.byteLength)} → {formatBytes(result.byteLength)}
              {pageCount !== null && ` — ${t.pagesRecovered(pageCount)}`}
              {warnings && ` ${t.warningsNote}`}
              {fallback && ` ${t.fallbackNote}`}
            </p>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {!loaded && (
          <FileDropzone
            accept="application/pdf"
            onFiles={addFile}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && (
          <div className="flex flex-col items-start gap-2">
            <ErrorNote message={`${t.errorIntro} ${error}`} />
            <p className="text-xs text-ink-500">{t.errorHonest}</p>
            {/* Sans ce bouton, le fichier en échec reste seul à l'écran et la
                zone de dépôt n'est plus accessible : impossible d'en essayer un
                autre sans recharger la page. */}
            <button
              onClick={reset}
              className="cursor-pointer text-sm font-semibold text-gold-600 transition hover:text-gold-500"
            >
              {t.chooseAnother}
            </button>
          </div>
        )}

        {loaded && (
          <>
            <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <Wrench className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
                <p className="text-xs text-ink-500">
                  {t.fileInfo(formatBytes(loaded.bytes.byteLength))}
                </p>
              </div>
            </div>

            <Button onClick={repair} className="bouton-final self-center">
              {t.repairButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
