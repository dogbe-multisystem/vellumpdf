import type { Lang } from './i18n'

/**
 * Renvois contextuels des pages d'outil vers les pages de situation.
 *
 * Constat du 11.09.2026 : les quatre pages de situation n'étaient atteignables
 * que par le pied de page. Personne ne descend en bas d'une page d'outil pour
 * découvrir qu'il existe un guide du dossier de bourse. Le renvoi est donc posé
 * là où la difficulté se manifeste — sur l'outil qu'on est en train d'utiliser.
 *
 * Un seul renvoi par outil : deux encarts sur la même page ne sont plus un
 * repère, ils sont du bruit. Les outils absents de cette table n'en portent
 * aucun, ce qui est le cas le plus fréquent.
 */
export type Situation = 'candidature' | 'bourse' | 'memoire' | 'logement'

/** Outil -> situation dans laquelle il est le plus souvent employé. */
export const SITUATION_PAR_OUTIL: Record<string, Situation> = {
  // Le dossier qu'un portail refuse.
  'monter-un-dossier': 'candidature',
  compresser: 'candidature',
  'diviser-par-taille': 'candidature',
  fusionner: 'candidature',
  // Les pièces trop bavardes d'une demande d'aide.
  caviarder: 'bourse',
  inspecter: 'bourse',
  metadonnees: 'bourse',
  // L'assemblage final d'un travail universitaire.
  numeroter: 'memoire',
  'table-des-matieres': 'memoire',
  'pdf-a': 'memoire',
  signets: 'memoire',
  livret: 'memoire',
  // Les pièces photographiées d'un dossier de location.
  scanner: 'logement',
  redresser: 'logement',
  'ameliorer-scan': 'logement',
}

export interface RenvoiSituation {
  /** Ce que vit le lecteur, en une phrase. Jamais une accroche publicitaire. */
  texte: string
  /** Libellé du lien, qui dit où il mène. */
  lien: string
}

export const RENVOIS: Record<Situation, Record<Lang, RenvoiSituation>> = {
  candidature: {
    fr: {
      texte:
        'Si vous faites ce geste parce qu’un portail a refusé votre dossier, sachez que trois refus reviennent sans cesse : le fichier trop lourd, le « un seul PDF accepté », et les informations à masquer. Les trois se règlent ici.',
      lien: 'Déposer un dossier de candidature',
    },
    de: {
      texte:
        'Wenn Sie das tun, weil ein Portal Ihr Dossier abgewiesen hat: Drei Ablehnungen kehren immer wieder — die zu grosse Datei, «nur ein einziges PDF», und die Angaben, die zu schwärzen sind. Alle drei lassen sich hier lösen.',
      lien: 'Ein Bewerbungsdossier einreichen',
    },
    it: {
      texte:
        'Se compie questo gesto perché un portale ha rifiutato il Suo dossier, sappia che tre rifiuti tornano di continuo: il file troppo pesante, «è accettato un solo PDF», e le informazioni da oscurare. Tutti e tre si risolvono qui.',
      lien: 'Depositare un dossier di candidatura',
    },
    en: {
      texte:
        'If you are doing this because a portal rejected your application, three rejections come back again and again: the file is too large, only one PDF is accepted, and information has to be redacted. All three are settled here.',
      lien: 'Filing an application',
    },
    es: {
      texte:
        'Si hace este gesto porque un portal ha rechazado su expediente, sepa que tres rechazos se repiten sin cesar: el archivo demasiado pesado, «solo se acepta un PDF», y la información que hay que ocultar. Los tres se resuelven aquí.',
      lien: 'Presentar un expediente de candidatura',
    },
    pt: {
      texte:
        'Se você está fazendo isto porque um portal recusou o seu dossiê, saiba que três recusas se repetem sem parar: o arquivo pesado demais, «só um PDF é aceito» e as informações que é preciso ocultar. As três se resolvem aqui.',
      lien: 'Enviar um dossiê de candidatura',
    },
    hi: {
      texte:
        'अगर आप यह काम इसलिए कर रहे हैं कि किसी पोर्टल ने आपकी फ़ाइल अस्वीकार कर दी, तो जान लें कि तीन अस्वीकृतियाँ बार-बार आती हैं: फ़ाइल का बहुत भारी होना, “सिर्फ़ एक PDF स्वीकार है”, और वह जानकारी जिसे छिपाना ज़रूरी है। तीनों यहीं हल हो जाती हैं।',
      lien: 'आवेदन फ़ाइल जमा करें',
    },
    ar: {
      texte:
        'إذا كنت تقوم بهذه العملية لأن بوابة رفضت ملفك، فاعلم أن ثلاثة أسباب للرفض تتكرر دائمًا: الملف الثقيل جدًا، و«يُقبل ملف PDF واحد فقط»، والمعلومات الواجب إخفاؤها. وتُحلّ الثلاثة هنا.',
      lien: 'إيداع ملف طلب التحاق',
    },
    th: {
      texte:
        'หากคุณทำขั้นตอนนี้เพราะพอร์ทัลปฏิเสธแฟ้มของคุณ ควรรู้ว่ามีการปฏิเสธสามอย่างที่เกิดซ้ำอยู่เสมอ คือไฟล์ใหญ่เกินไป “รับ PDF เพียงไฟล์เดียว” และข้อมูลที่ต้องปกปิด ทั้งสามอย่างจัดการได้ที่นี่',
      lien: 'ยื่นแฟ้มสมัครงาน',
    },
    ja: {
      texte:
        'ポータルに書類一式を受け付けてもらえず、この作業をしているのでしたら、拒否される理由は決まって3つです。ファイルが重すぎる、「PDFしか受け付けない」、そして隠さなければならない情報があることです。この3つは、ここですべて解決できます。',
      lien: '応募書類一式を送る',
    },
    uk: {
      texte:
        'Якщо Ви робите це, бо портал відхилив Ваше досьє, знайте, що три відмови повторюються знову й знову: надто важкий файл, «приймається лише один PDF» та інформація, яку треба приховати. Усі три вирішуються тут.',
      lien: 'Надіслати досьє кандидата',
    },
    ko: {
      texte:
        '포털이 지원 서류를 거부해서 이 글을 보고 계신다면, 거부 사유가 세 가지로 반복된다는 점을 알아 두세요: 용량이 너무 큰 파일, “PDF만 허용”, 그리고 가려야 하는 정보입니다. 세 가지 모두 여기서 해결할 수 있습니다.',
      lien: '지원 서류 제출하기',
    },
    ru: {
      texte:
        'Если вы делаете это потому, что портал отклонил ваше досье, знайте: три причины отказа повторяются снова и снова — слишком тяжёлый файл, «принимается только один PDF» и сведения, которые нужно скрыть. Все три решаются здесь.',
      lien: 'Подать досье кандидата',
    },
    zh: {
      texte:
        '如果您是因为某个门户拒收了您的材料才来做这一步，请注意，有三种拒收原因反复出现：文件太大、“只接受一个 PDF”，以及需要遮盖的信息。这三个问题，在这里都能解决。',
      lien: '提交申请材料',
    },
    pl: {
      texte:
        'Jeśli robi Pan/Pani to dlatego, że portal odrzucił dokumenty, warto wiedzieć, że powtarzają się wciąż trzy odmowy: plik zbyt duży, „akceptowany jest tylko jeden PDF” oraz informacje, które trzeba zaczernić. Wszystkie trzy rozwiązuje się tutaj.',
      lien: 'Złożenie dokumentów aplikacyjnych',
    },
    tr: {
      texte:
        'Bunu bir portal dosyanızı reddettiği için yapıyorsanız, şunu bilin: üç ret nedeni sürekli tekrarlanır: dosyanın çok ağır olması, «yalnızca tek bir PDF kabul edilir» kuralı ve gizlenmesi gereken bilgiler. Üçü de burada çözülür.',
      lien: 'Bir başvuru dosyası gönder',
    },
    id: {
      texte:
        'Jika Anda melakukan ini karena sebuah portal menolak dosir Anda, ketahuilah bahwa ada tiga penolakan yang terus berulang: berkas yang terlalu besar, aturan «hanya satu PDF yang diterima», dan informasi yang harus disensor. Ketiganya dapat diatasi di sini.',
      lien: 'Mengirim dosir lamaran',
    },
    nl: {
      texte:
        'Als u dit doet omdat een portaal uw dossier heeft afgewezen: drie afwijzingen komen steeds terug — het bestand dat te zwaar is, «er wordt maar één PDF geaccepteerd» en de gegevens die u moet afschermen. Alle drie worden hier opgelost.',
      lien: 'Een sollicitatiedossier indienen',
    },
    vi: {
      texte:
        'Nếu bạn làm việc này vì một cổng thông tin đã từ chối hồ sơ của bạn, thì nên biết rằng có ba lý do từ chối lặp đi lặp lại: tệp quá nặng, yêu cầu « chỉ chấp nhận một PDF duy nhất », và những thông tin cần che đi. Cả ba đều được giải quyết ở đây.',
      lien: 'Nộp hồ sơ ứng tuyển',
    },
  },
  bourse: {
    fr: {
      texte:
        'Une demande de bourse réclame un relevé bancaire complet pour prouver un seul solde, et un avis de taxation des parents pour une seule ligne. Ce qu’il faut retirer avant d’envoyer, et comment le retirer vraiment.',
      lien: 'Monter un dossier de bourse',
    },
    de: {
      texte:
        'Ein Stipendiengesuch verlangt einen vollständigen Kontoauszug für einen einzigen Saldo und den Steuerausweis der Eltern für eine einzige Zeile. Was vor dem Absenden weg muss — und wie es wirklich verschwindet.',
      lien: 'Ein Stipendiendossier zusammenstellen',
    },
    it: {
      texte:
        'Una domanda di borsa di studio richiede un estratto conto completo per provare un solo saldo, e l’avviso di tassazione dei genitori per una sola riga. Cosa togliere prima di inviare, e come toglierlo davvero.',
      lien: 'Preparare un dossier per borsa di studio',
    },
    en: {
      texte:
        'A grant application asks for a full bank statement to prove a single balance, and a parent’s tax assessment for a single line. What to take out before sending, and how to take it out for real.',
      lien: 'Putting together a scholarship file',
    },
    es: {
      texte:
        'Una solicitud de beca exige un extracto bancario completo para probar un solo saldo, y el aviso de tributación de los padres para una sola línea. Lo que hay que retirar antes de enviar, y cómo retirarlo de verdad.',
      lien: 'Montar un expediente de beca',
    },
    pt: {
      texte:
        'Um pedido de bolsa exige um extrato bancário completo para comprovar um único saldo, e a declaração de imposto dos pais para uma única linha. O que retirar antes de enviar, e como retirá-lo de verdade.',
      lien: 'Montar um dossiê de bolsa de estudos',
    },
    hi: {
      texte:
        'छात्रवृत्ति के आवेदन में सिर्फ़ एक बैलेंस साबित करने के लिए पूरा बैंक स्टेटमेंट माँगा जाता है, और सिर्फ़ एक पंक्ति के लिए माता-पिता का कर निर्धारण नोटिस। भेजने से पहले क्या हटाना चाहिए, और उसे सचमुच कैसे हटाएँ।',
      lien: 'छात्रवृत्ति की फ़ाइल तैयार करें',
    },
    ar: {
      texte:
        'يطلب طلب المنحة كشف حساب مصرفيًا كاملًا لإثبات رصيد واحد، وإشعار تقدير ضريبي للوالدين من أجل سطر واحد. ما يجب حذفه قبل الإرسال، وكيف يُحذف فعلًا.',
      lien: 'تجميع ملف منحة',
    },
    th: {
      texte:
        'คำขอทุนการศึกษาเรียกร้องรายการเดินบัญชีธนาคารฉบับเต็มเพื่อพิสูจน์ยอดเงินเพียงยอดเดียว และใบแจ้งการประเมินภาษีของผู้ปกครองเพื่อบรรทัดเดียว สิ่งที่ต้องนำออกก่อนส่ง และวิธีนำออกให้หมดจริง ๆ',
      lien: 'จัดทำแฟ้มสมัครทุนการศึกษา',
    },
    ja: {
      texte:
        '奨学金の申請では、たった1つの残高を示すために銀行の取引明細書を丸ごと、たった1行のために両親の納税申告書を求められます。送信前に何を取り除くか、そして取り除いたものを本当に消す方法をご案内します。',
      lien: '奨学金の申請書類を作成する',
    },
    uk: {
      texte:
        'Заявка на стипендію вимагає повної банківської виписки, щоб підтвердити один-єдиний залишок, і податкової декларації батьків заради одного рядка. Що видалити перед надсиланням і як видалити це по-справжньому.',
      lien: 'Зібрати досьє на стипендію',
    },
    ko: {
      texte:
        '장학금 신청에서는 잔액 하나를 증명하기 위해 은행 거래 내역서 전체를, 한 줄을 위해 부모님의 세금 신고서 전체를 요구합니다. 제출하기 전에 무엇을 빼야 하는지, 그리고 어떻게 완전히 지우는지 안내합니다.',
      lien: '장학금 서류 묶음 만들기',
    },
    ru: {
      texte:
        'Для заявки на стипендию требуют полную банковскую выписку, чтобы подтвердить один-единственный остаток, и налоговое уведомление родителей ради одной строки. Что нужно убрать перед отправкой и как убрать это по-настоящему.',
      lien: 'Собрать досье для стипендии',
    },
    zh: {
      texte:
        '奖学金申请为了证明一个余额，要求提供完整的银行对账单；为了一行数据，要求提供父母的税务评估通知。发送之前应该去掉什么，以及如何真正地去掉。',
      lien: '整理奖学金材料',
    },
    pl: {
      texte:
        'Wniosek o stypendium wymaga pełnego wyciągu bankowego, by udowodnić jedno saldo, oraz decyzji podatkowej rodziców dla jednej linijki. Co usunąć przed wysłaniem i jak zrobić to naprawdę.',
      lien: 'Przygotowanie dokumentów o stypendium',
    },
    tr: {
      texte:
        'Bir burs başvurusu, tek bir bakiyeyi kanıtlamak için tam bir banka ekstresi, tek bir satır için de ebeveynlerin vergi beyanını ister. Göndermeden önce çıkarılması gereken ve bunun gerçekten nasıl yapılacağı.',
      lien: 'Bir burs dosyası hazırla',
    },
    id: {
      texte:
        'Permohonan beasiswa meminta rekening koran lengkap hanya untuk membuktikan satu saldo, dan surat ketetapan pajak orang tua hanya untuk satu baris. Apa yang perlu dihapus sebelum mengirim, dan cara menghapusnya secara nyata.',
      lien: 'Menyusun dosir beasiswa',
    },
    nl: {
      texte:
        'Een beursaanvraag vraagt een volledig bankafschrift om één enkel saldo aan te tonen, en de belastingaangifte van de ouders om één enkele regel. Wat u vóór het verzenden moet verwijderen, en hoe u dat écht doet.',
      lien: 'Een dossier voor een studiebeurs samenstellen',
    },
    vi: {
      texte:
        'Một đơn xin học bổng đòi hỏi sao kê ngân hàng đầy đủ chỉ để chứng minh một số dư duy nhất, và thông báo thuế của cha mẹ chỉ để lấy một dòng thông tin. Những gì cần loại bỏ trước khi gửi, và cách loại bỏ thật sự.',
      lien: 'Chuẩn bị hồ sơ xin học bổng',
    },
  },
  memoire: {
    fr: {
      texte:
        'Un mémoire se dépose en un seul fichier, avec une pagination continue, une table des matières qui correspond aux pages réelles et, très souvent, au format d’archivage PDF/A. L’ordre des opérations compte.',
      lien: 'Déposer son mémoire',
    },
    de: {
      texte:
        'Eine Abschlussarbeit wird als eine einzige Datei abgegeben, mit durchgehender Paginierung, einem Inhaltsverzeichnis, das den echten Seiten entspricht, und sehr oft im Archivformat PDF/A. Die Reihenfolge der Schritte zählt.',
      lien: 'Die Abschlussarbeit abgeben',
    },
    it: {
      texte:
        'Una tesi si deposita in un solo file, con una paginazione continua, un indice che corrisponde alle pagine reali e, molto spesso, nel formato di archiviazione PDF/A. L’ordine delle operazioni conta.',
      lien: 'Depositare la tesi',
    },
    en: {
      texte:
        'A thesis is submitted as a single file, with continuous pagination, a table of contents that matches the real pages and, very often, in the PDF/A archiving format. The order of operations matters.',
      lien: 'Submitting a thesis',
    },
    es: {
      texte:
        'Una tesina se presenta en un solo archivo, con una paginación continua, un índice que corresponde a las páginas reales y, muy a menudo, en el formato de archivo PDF/A. El orden de las operaciones importa.',
      lien: 'Presentar la tesina',
    },
    pt: {
      texte:
        'Um TCC ou uma dissertação é entregue em um único arquivo, com paginação contínua, um sumário que corresponde às páginas reais e, muitas vezes, no formato de arquivamento PDF/A. A ordem das operações importa.',
      lien: 'Entregar o TCC ou a dissertação',
    },
    hi: {
      texte:
        'शोध-प्रबंध एक ही फ़ाइल के रूप में जमा होता है, जिसमें लगातार पृष्ठ संख्या, असली पृष्ठों से मेल खाती विषय-सूची और अक्सर PDF/A आर्काइव फ़ॉर्मेट होता है। क्रियाओं का क्रम मायने रखता है।',
      lien: 'अपना शोध-प्रबंध जमा करें',
    },
    ar: {
      texte:
        'تُودَع الرسالة في ملف واحد، بترقيم متصل للصفحات، وجدول محتويات يطابق الصفحات الفعلية، وفي كثير من الأحيان بصيغة الأرشفة PDF/A. وترتيب العمليات مهم.',
      lien: 'إيداع الرسالة',
    },
    th: {
      texte:
        'วิทยานิพนธ์ต้องยื่นเป็นไฟล์เดียว มีเลขหน้าต่อเนื่อง สารบัญที่ตรงกับหน้าจริง และมักต้องเป็นรูปแบบเก็บถาวร PDF/A ลำดับของการดำเนินการมีความสำคัญ',
      lien: 'ยื่นวิทยานิพนธ์',
    },
    ja: {
      texte:
        '卒業論文や学位論文は、通しのページ番号と、実際のページに対応する目次を備えた1つのファイルで提出し、多くの場合はPDF/Aという保存用の形式が求められます。作業の順序が重要です。',
      lien: '卒業論文・学位論文を提出する',
    },
    uk: {
      texte:
        'Дипломну чи магістерську роботу здають в одному файлі, з наскрізною нумерацією, змістом, що відповідає справжнім сторінкам, і часто у форматі архівування PDF/A. Порядок операцій має значення.',
      lien: 'Здати дипломну чи магістерську роботу',
    },
    ko: {
      texte:
        '학위 논문은 연속된 페이지 번호, 실제 페이지와 일치하는 목차를 갖춘 하나의 파일로 제출하며, 보관용 PDF/A 형식을 요구하는 경우도 많습니다. 작업 순서가 중요합니다.',
      lien: '학위 논문 제출하기',
    },
    ru: {
      texte:
        'Дипломная работа сдаётся одним файлом, со сквозной нумерацией страниц, оглавлением, которое соответствует реальным страницам, и очень часто в архивном формате PDF/A. Порядок операций имеет значение.',
      lien: 'Сдать дипломную работу',
    },
    zh: {
      texte:
        '毕业论文要以单个文件提交，页码连续，目录要与实际页码一致，而且往往还要求采用 PDF/A 归档格式。操作的先后顺序很重要。',
      lien: '提交毕业论文',
    },
    pl: {
      texte:
        'Pracę dyplomową składa się w jednym pliku, z ciągłą numeracją stron, spisem treści zgodnym z rzeczywistymi stronami i bardzo często w formacie archiwizacji PDF/A. Kolejność czynności ma znaczenie.',
      lien: 'Złożenie pracy dyplomowej',
    },
    tr: {
      texte:
        'Bir tez, sürekli sayfa numaralandırmasıyla, gerçek sayfalara karşılık gelen bir içindekiler dizinine sahip ve çoğu zaman PDF/A arşiv biçiminde, tek bir dosya olarak teslim edilir. İşlemlerin sırası önemlidir.',
      lien: 'Tezi teslim et',
    },
    id: {
      texte:
        'Skripsi atau tesis dikirim sebagai satu berkas tunggal, dengan penomoran halaman berkelanjutan, daftar isi yang sesuai dengan halaman sebenarnya, dan, sangat sering, dalam format arsip PDF/A. Urutan langkahnya penting.',
      lien: 'Mengirim skripsi atau tesis',
    },
    nl: {
      texte:
        'Een scriptie wordt in één enkel bestand ingeleverd, met doorlopende paginering, een inhoudsopgave die overeenkomt met de werkelijke pagina’s en, heel vaak, in het archiefformaat PDF/A. De volgorde van de bewerkingen is belangrijk.',
      lien: 'De scriptie inleveren',
    },
    vi: {
      texte:
        'Một luận văn được nộp dưới dạng một tệp duy nhất, với cách đánh số trang liên tục, một mục lục khớp với các trang thực tế và, rất thường xuyên, theo định dạng lưu trữ PDF/A. Thứ tự các bước rất quan trọng.',
      lien: 'Nộp luận văn',
    },
  },
  logement: {
    fr: {
      texte:
        'Un dossier de location part à dix régies en quelques jours. Il vaut donc la peine de le préparer une bonne fois : pièces redressées et lisibles, un seul fichier, et rien de plus que ce qui est demandé.',
      lien: 'Préparer un dossier de location',
    },
    de: {
      texte:
        'Ein Wohnungsdossier geht in wenigen Tagen an zehn Verwaltungen. Es lohnt sich also, es einmal richtig vorzubereiten: geradegerichtete, lesbare Unterlagen, eine einzige Datei, und nicht mehr als verlangt.',
      lien: 'Ein Wohnungsdossier vorbereiten',
    },
    it: {
      texte:
        'Un dossier di locazione parte verso dieci agenzie in pochi giorni. Vale quindi la pena prepararlo una volta per tutte: documenti raddrizzati e leggibili, un solo file, e nulla più di quanto richiesto.',
      lien: 'Preparare un dossier di locazione',
    },
    en: {
      texte:
        'A rental application goes out to ten agencies within days. It is worth preparing properly once: documents straightened and readable, a single file, and nothing beyond what was asked for.',
      lien: 'Preparing a rental application',
    },
    es: {
      texte:
        'Un expediente de alquiler se envía a diez agencias en pocos días. Vale la pena prepararlo bien de una vez: documentos enderezados y legibles, un solo archivo, y nada más que lo solicitado.',
      lien: 'Preparar un expediente de alquiler',
    },
    pt: {
      texte:
        'Um dossiê de aluguel é enviado a dez imobiliárias em poucos dias. Vale a pena prepará-lo bem de uma vez: documentos endireitados e legíveis, um único arquivo e nada além do que foi solicitado.',
      lien: 'Preparar um dossiê de aluguel',
    },
    hi: {
      texte:
        'किराये की फ़ाइल कुछ ही दिनों में दस एजेंसियों को जाती है। इसलिए उसे एक बार अच्छी तरह तैयार करना सार्थक है: सीधे और पढ़ने योग्य कागज़ात, एक ही फ़ाइल, और माँगी गई चीज़ों से ज़्यादा कुछ नहीं।',
      lien: 'किराये की फ़ाइल तैयार करें',
    },
    ar: {
      texte:
        'يُرسل ملف الإيجار إلى عشر وكالات عقارية في أيام قليلة. ولذلك يستحق أن يُعدّ مرة واحدة وإلى الأبد: مستندات مصحَّحة الاتجاه ومقروءة، وملف واحد، ولا شيء أكثر مما هو مطلوب.',
      lien: 'إعداد ملف إيجار',
    },
    th: {
      texte:
        'แฟ้มสมัครเช่าถูกส่งไปยังบริษัทจัดการอสังหาริมทรัพย์สิบแห่งภายในไม่กี่วัน จึงคุ้มค่าที่จะเตรียมให้เรียบร้อยในครั้งเดียว คือเอกสารที่ปรับให้ตรงและอ่านได้ ไฟล์เดียว และไม่มีอะไรมากกว่าที่ถูกขอ',
      lien: 'เตรียมแฟ้มสมัครเช่า',
    },
    ja: {
      texte:
        '賃貸の申込書類は、数日のうちに10社の不動産会社に送ることになります。最初にきちんと準備しておく価値があります。傾きを直して読みやすくした書類、1つのファイル、求められたもの以外は何も含めないことです。',
      lien: '賃貸の申込書類を準備する',
    },
    uk: {
      texte:
        'Досьє на оренду надсилають десяти агентствам нерухомості за кілька днів. Його варто один раз добре підготувати: вирівняні й читабельні документи, один файл і нічого понад запитане.',
      lien: 'Підготувати досьє на оренду',
    },
    ko: {
      texte:
        '임대 신청 서류는 며칠 사이에 부동산 업체 열 곳에 보내게 됩니다. 한 번에 잘 준비해 두는 편이 좋습니다: 바르게 정렬되어 읽기 쉬운 서류, 하나의 파일, 요청받은 것 이외에는 아무것도 넣지 않는 구성입니다.',
      lien: '임대 신청 서류 준비하기',
    },
    ru: {
      texte:
        'Досье для аренды жилья уходит в десять агентств за несколько дней. Поэтому его стоит подготовить один раз как следует: выровненные и читаемые документы, один файл и ничего сверх запрошенного.',
      lien: 'Подготовить досье для аренды жилья',
    },
    zh: {
      texte:
        '一套租房材料几天之内就会发给十家房产中介。因此值得一次把它准备好：材料摆正、清晰可读，合成一个文件，除了所要求的内容之外，什么都不多放。',
      lien: '准备租房材料',
    },
    pl: {
      texte:
        'Dokumenty najmu trafiają w ciągu kilku dni do dziesięciu biur nieruchomości. Warto więc przygotować je porządnie raz na zawsze: wyprostowane i czytelne dokumenty, jeden plik i nic ponad to, o co poproszono.',
      lien: 'Przygotowanie dokumentów najmu',
    },
    tr: {
      texte:
        'Bir kira dosyası birkaç gün içinde on emlakçıya gönderilir. Bu yüzden bir kere iyi hazırlamaya değer: düzeltilmiş ve okunaklı belgeler, tek bir dosya, istenenden fazlası değil.',
      lien: 'Bir kira dosyası hazırla',
    },
    id: {
      texte:
        'Dosir sewa dikirim ke sepuluh agen properti dalam hitungan hari. Karena itu, layak menyiapkannya dengan baik sekali saja: berkas yang sudah diluruskan dan terbaca, satu berkas tunggal, dan tidak lebih dari yang diminta.',
      lien: 'Menyiapkan dosir sewa',
    },
    nl: {
      texte:
        'Een huurdossier gaat binnen enkele dagen naar tien verhuurkantoren. Het loont dus de moeite om het in één keer goed voor te bereiden: rechtgezette en leesbare documenten, één enkel bestand, en niets meer dan wat gevraagd wordt.',
      lien: 'Een huurdossier voorbereiden',
    },
    vi: {
      texte:
        'Một hồ sơ thuê nhà được gửi đến mười văn phòng quản lý bất động sản chỉ trong vài ngày. Vì vậy, đáng để chuẩn bị thật kỹ một lần cho xong: giấy tờ đã được làm thẳng và dễ đọc, một tệp duy nhất, và không gì thừa ngoài những gì được yêu cầu.',
      lien: 'Chuẩn bị hồ sơ thuê nhà',
    },
  },
}

/** Renvoi d'un outil, ou `null` s'il n'en porte pas. */
export function renvoiPourOutil(
  slug: string,
  lang: Lang,
): { chemin: string; texte: string; lien: string } | null {
  const situation = SITUATION_PAR_OUTIL[slug]
  if (!situation) return null
  const r = RENVOIS[situation][lang]
  return { chemin: `/${situation}`, texte: r.texte, lien: r.lien }
}
